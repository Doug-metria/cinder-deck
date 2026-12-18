// Análises da comunidade (Steam Web API IUserReviewsService) e da crítica/jogadores (Metacritic).
// Carregadas sob demanda ao abrir o jogo ou a aba Comunidade, com cache local leve em JSON (24h).
import fs from 'node:fs';
import path from 'node:path';

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36';
const TTL = 24 * 3600 * 1000;
const MEM_MAX = 60;
const memCache = new Map();

const STEAM_API_URL = 'https://api.steampowered.com/IUserReviewsService/GetAppReviews/v1/';
const MC_SEARCH_URL = 'https://backend.metacritic.com/finder/metacritic/search/';
const MC_REVIEWS_BASE = 'https://backend.metacritic.com/reviews/metacritic';

const RETRO_PROFILES = new Set([
  'nes', 'snes', 'n64', 'gb', 'gbc', 'gba', 'nds', '3ds', 'gc', 'wii', 'wiiu', 'switch',
  'ps1', 'ps2', 'psp', 'vita', 'saturn', 'dreamcast', 'genesis', 'megadrive', 'sms', 'pce',
]);

const SCORE_DESC_PT = {
  'Overwhelmingly Positive': 'Extremamente positivas',
  'Very Positive': 'Muito positivas',
  'Mostly Positive': 'Ligeiramente positivas',
  Positive: 'Positivas',
  Mixed: 'Neutras',
  'Mostly Negative': 'Ligeiramente negativas',
  Negative: 'Negativas',
  'Very Negative': 'Muito negativas',
  'Overwhelmingly Negative': 'Extremamente negativas',
  'No user reviews': 'Sem análises',
};

const VALID_SOURCES = new Set(['auto', 'steam', 'mc-critic', 'mc-user']);
const VALID_LANGS = new Set(['brazilian', 'english', 'all']);
const VALID_SORTS = new Set(['helpful', 'top', 'recent']);
const VALID_TYPES = new Set(['all', 'positive', 'negative']);

export function translateSteamScoreDesc(desc) {
  const raw = String(desc || '').trim();
  if (!raw) return 'Sem análises';
  return SCORE_DESC_PT[raw] || raw;
}

const norm = s => String(s || '')
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .toLowerCase()
  .replace(/[™®©]/g, '')
  .replace(/\b(pc|edition|remastered|definitive|goty|game of the year|complete|deluxe)\b/g, '')
  .replace(/[^a-z0-9]+/g, ' ')
  .trim();

function titleScore(a, b) {
  const x = norm(a);
  const y = norm(b);
  if (!x || !y) return 0;
  if (x === y) return 1;
  const wa = new Set(x.split(' '));
  const wb = new Set(y.split(' '));
  const inter = [...wa].filter(w => wb.has(w)).length;
  const base = inter / Math.max(wa.size, wb.size);
  return (y.startsWith(x) || x.startsWith(y)) ? Math.max(base, 0.8) : base;
}

const gameTitle = game => String(game?.steamLink?.name || game?.canonicalName || game?.title || '').trim();
const gameKey = game => String(game?.id || game?.title || 'game').replace(/[^\w.-]+/g, '_').slice(0, 72) || 'game';
const cacheDir = dataDir => path.join(dataDir, 'cache', 'community-reviews');
const timedJson = async (url, opts = {}) => {
  const res = await fetch(url, { ...opts, signal: AbortSignal.timeout(10000) });
  if (!res.ok) return null;
  const txt = await res.text();
  if (!txt || txt.trimStart().startsWith('<')) return null;
  try { return JSON.parse(txt); } catch { return null; }
};

function setMemCache(key, val) {
  if (memCache.has(key)) memCache.delete(key);
  memCache.set(key, val);
  while (memCache.size > MEM_MAX) {
    const oldest = memCache.keys().next().value;
    memCache.delete(oldest);
  }
}

function readCacheFile(file) {
  const hit = memCache.get(file);
  if (hit && Date.now() - hit.at < TTL) return hit.data;
  try {
    const parsed = JSON.parse(fs.readFileSync(file, 'utf8'));
    if (parsed && Date.now() - parsed.at < TTL && parsed.data) {
      setMemCache(file, parsed);
      return parsed.data;
    }
  } catch {}
  return null;
}

function writeCacheFile(file, data) {
  const record = { at: Date.now(), data };
  setMemCache(file, record);
  try {
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, JSON.stringify(record));
  } catch {}
}

function buildSteamSummary(appId, q) {
  if (!q) return null;
  const pos = Number(q.total_positive || 0);
  const neg = Number(q.total_negative || 0);
  const total = Number(q.total_reviews || (pos + neg) || 0);
  if (total <= 0) return null;
  const scoreDesc = String(q.review_score_desc || '').trim();
  return {
    appId: Number(appId),
    score: Number(q.review_score || 0),
    scoreDesc,
    scoreDescPt: translateSteamScoreDesc(scoreDesc),
    totalPositive: pos,
    totalNegative: neg,
    totalReviews: total,
    pct: Math.round((pos / total) * 100),
  };
}

/**
 * Busca apenas o termômetro resumido de análises da Steam (sem baixar textos).
 */
export async function fetchSteamReviewSummary(appId) {
  const id = Number(appId);
  if (!Number.isFinite(id) || id <= 0) return null;
  try {
    const payload = { appid: id, languages: ['all'], filter: 0, review_type: 0, num_per_page: 0 };
    const data = await timedJson(`${STEAM_API_URL}?input_json=${encodeURIComponent(JSON.stringify(payload))}`, {
      headers: { 'User-Agent': UA, Accept: 'application/json' },
    });
    return buildSteamSummary(id, data?.response?.query_summary);
  } catch {
    return null;
  }
}

async function resolveSteamAppIdFallback(game) {
  const title = gameTitle(game);
  if (!title) return null;
  const profile = String(game?.profile || '').toLowerCase();
  const minScore = RETRO_PROFILES.has(profile) ? 0.96 : 0.88;
  try {
    const data = await timedJson(
      `https://store.steampowered.com/api/storesearch/?term=${encodeURIComponent(title)}&l=brazilian&cc=BR`,
      { headers: { 'User-Agent': UA, Accept: 'application/json' } }
    );
    const items = Array.isArray(data?.items) ? data.items : [];
    let best = null;
    for (const it of items) {
      const s = titleScore(title, it?.name);
      if (s >= minScore && (!best || s > best.s)) best = { s, id: Number(it.id) };
    }
    return best?.id || null;
  } catch {
    return null;
  }
}

export function extractMetacriticSlug(url) {
  const raw = String(url || '').trim();
  if (!raw) return '';
  try {
    const pathname = new URL(raw).pathname;
    const parts = pathname
      .split('/')
      .map(s => s.trim())
      .filter(Boolean)
      .filter(s => !['game', 'critic-reviews', 'user-reviews', 'details', 'trailers', 'credits'].includes(s.toLowerCase()));
    return parts.length ? parts[parts.length - 1] : '';
  } catch {
    return '';
  }
}

async function metacriticSearchMeta(title) {
  if (!title) return null;
  try {
    const data = await timedJson(
      `${MC_SEARCH_URL}${encodeURIComponent(title)}/web?offset=0&limit=8&mcoTypeId=13`,
      { headers: { 'User-Agent': UA, Accept: 'application/json', Referer: 'https://www.metacritic.com/' } }
    );
    const items = (data?.data?.items || []).filter(i => i?.title && i?.slug);
    let best = null;
    for (const i of items) {
      const s = titleScore(title, i.title);
      const hasScore = i.criticScoreSummary?.score != null;
      const bestScore = best?.i?.criticScoreSummary?.score != null;
      if (s >= 0.75 && (!best || s > best.s || (s === best.s && hasScore && !bestScore))) {
        best = { s, i };
      }
    }
    const it = best?.i;
    if (!it) return null;
    return {
      slug: String(it.slug),
      score: it.criticScoreSummary?.score ?? null,
      userScore: it.userScore?.score ?? null,
      url: `https://www.metacritic.com/game/${it.slug}/`,
      title: String(it.title),
    };
  } catch {
    return null;
  }
}

function readCachedRatingMeta(game, dataDir) {
  if (!dataDir || !game) return null;
  try {
    const rKey = String(game?.id || game?.title || '').replace(/[^\w.-]+/g, '_').slice(0, 80);
    const rFile = path.join(dataDir, 'cache', 'ratings', `${rKey}.json`);
    const parsed = JSON.parse(fs.readFileSync(rFile, 'utf8'));
    return parsed?.metacritic || null;
  } catch {
    return null;
  }
}

async function resolveMetacriticMeta(game, dataDir, passedMc = null) {
  const mc = passedMc || readCachedRatingMeta(game, dataDir);
  if (mc) {
    const slug = String(mc.slug || extractMetacriticSlug(mc.url) || '').trim();
    if (slug) {
      return {
        slug,
        score: mc.score ?? null,
        userScore: mc.userScore ?? null,
        url: mc.url ? String(mc.url).split('?')[0] : `https://www.metacritic.com/game/${slug}/`,
        title: String(mc.title || gameTitle(game)),
      };
    }
  }
  return metacriticSearchMeta(gameTitle(game));
}

async function fetchSteamReviewsRaw({ appId, lang, sort, reviewType, cursor, limit }) {
  const filterMap = { helpful: 0, recent: 1, top: 3 };
  const typeMap = { all: 0, positive: 1, negative: 2 };
  const filter = filterMap[sort] ?? 0;
  const rt = typeMap[reviewType] ?? 0;
  const payload = {
    appid: Number(appId),
    languages: [lang],
    filter,
    review_type: rt,
    num_per_page: limit,
    purchase_type: 0,
  };
  if (filter === 0) payload.day_range = 365;
  if (cursor) payload.cursor = cursor;
  const data = await timedJson(`${STEAM_API_URL}?input_json=${encodeURIComponent(JSON.stringify(payload))}`, {
    headers: { 'User-Agent': UA, Accept: 'application/json' },
  });
  return data?.response || null;
}

function normalizeSteamReview(r, appId) {
  const author = r?.author || {};
  const steamId = String(author.steamid || '').trim();
  const minForever = Number(author.playtime_forever || 0);
  const minAtReview = Number(author.playtime_at_review || 0);
  return {
    id: String(r?.recommendationid || ''),
    authorSteamId: steamId,
    language: String(r?.language || ''),
    text: String(r?.review || '').slice(0, 6000),
    votedUp: !!r?.voted_up,
    votesUp: Number(r?.votes_up || 0),
    votesFunny: Number(r?.votes_funny || 0),
    commentCount: Number(r?.comment_count || 0),
    playtimeHours: minForever > 0 ? Math.round((minForever / 60) * 10) / 10 : 0,
    playtimeAtReviewHours: minAtReview > 0 ? Math.round((minAtReview / 60) * 10) / 10 : 0,
    createdAt: Number(r?.timestamp_created || 0),
    updatedAt: Number(r?.timestamp_updated || 0),
    steamPurchase: !!r?.steam_purchase,
    receivedForFree: !!r?.received_for_free,
    earlyAccess: !!r?.written_during_early_access,
    steamDeck: !!r?.primarily_steam_deck,
    url: steamId ? `https://steamcommunity.com/profiles/${steamId}/recommended/${Number(appId)}/` : `https://steamcommunity.com/app/${Number(appId)}/reviews/`,
  };
}

async function fetchSteamReviewsSection({ game, dataDir, appId, lang, sort, reviewType, cursor, limit, force, mcMeta }) {
  const steamUrl = `https://store.steampowered.com/app/${Number(appId)}/#app_reviews_hash`;
  const allFile = dataDir
    ? path.join(cacheDir(dataDir), `${gameKey(game)}_steam_${lang}_${sort}_all.json`)
    : '';
  const cachedAll = !force && allFile ? readCacheFile(allFile) : null;

  let effectiveLang = lang;
  let fallbackFromLang = '';
  let resp = await fetchSteamReviewsRaw({ appId, lang, sort, reviewType, cursor, limit });

  // Se não houver análises em PT-BR na primeira página com filtro "Todas", busca automaticamente em todos os idiomas
  if (!cursor && lang === 'brazilian' && reviewType === 'all' && (!resp?.reviews || !resp.reviews.length)) {
    const allResp = await fetchSteamReviewsRaw({ appId, lang: 'all', sort, reviewType, cursor, limit });
    if (allResp?.reviews?.length) {
      resp = allResp;
      effectiveLang = 'all';
      fallbackFromLang = 'brazilian';
    }
  }

  let summary = buildSteamSummary(appId, resp?.query_summary) || cachedAll?.summary || null;

  // Quando review_type != all, a Steam omite total_reviews/scoreDesc; busca resumo sem baixar textos
  if (reviewType !== 'all' && (!summary || !summary.scoreDesc)) {
    const sumResp = await fetchSteamReviewsRaw({ appId, lang: effectiveLang, sort: 'helpful', reviewType: 'all', cursor: '', limit: 0 });
    summary = buildSteamSummary(appId, sumResp?.query_summary) || summary;
  }

  // Fallback final para resumo global se a língua específica não trouxe contagem
  if (!summary) summary = await fetchSteamReviewSummary(appId);

  const items = (Array.isArray(resp?.reviews) ? resp.reviews : []).map(r => normalizeSteamReview(r, appId));
  const nextCursor = String(resp?.cursor || '');
  const hasMore = Boolean(nextCursor && nextCursor !== cursor && items.length >= limit);

  return {
    ok: true,
    activeSource: 'steam',
    steamAvailable: true,
    mcAvailable: Boolean(mcMeta?.slug),
    appId: Number(appId),
    lang,
    effectiveLang,
    fallbackFromLang,
    sort,
    reviewType,
    externalUrl: steamUrl,
    mcMeta: mcMeta || null,
    summary,
    items,
    hasMore,
    nextCursor: hasMore ? nextCursor : '',
    nextOffset: 0,
  };
}

async function fetchMcReviewsEndpoint(kind, slug, offset, limit) {
  const seg = kind === 'mc-user' ? 'user' : 'critic';
  const extra = kind === 'mc-user' ? '' : '&filterByConsolidation=false';
  const url = `${MC_REVIEWS_BASE}/${seg}/games/${encodeURIComponent(slug)}/web?offset=${offset}&limit=${limit}${extra}`;
  return timedJson(url, {
    headers: { 'User-Agent': UA, Accept: 'application/json', Referer: 'https://www.metacritic.com/' },
  });
}

async function fetchMetacriticSection({ game, kind, mcMeta, steamAppId, offset, limit }) {
  let meta = mcMeta;
  if (!meta?.slug) meta = await metacriticSearchMeta(gameTitle(game));
  if (!meta?.slug) {
    return {
      ok: true,
      activeSource: kind,
      steamAvailable: Boolean(steamAppId),
      mcAvailable: false,
      appId: steamAppId || null,
      externalUrl: '',
      mcMeta: null,
      summary: null,
      items: [],
      hasMore: false,
      nextCursor: '',
      nextOffset: 0,
    };
  }

  let data = await fetchMcReviewsEndpoint(kind, meta.slug, offset, limit);
  // Se a URL antiga da Steam tiver slug desatualizado, tenta o buscador oficial do Metacritic
  if (!data?.data) {
    const freshMeta = await metacriticSearchMeta(gameTitle(game));
    if (freshMeta?.slug && freshMeta.slug !== meta.slug) {
      meta = { ...meta, ...freshMeta };
      data = await fetchMcReviewsEndpoint(kind, meta.slug, offset, limit);
    }
  }

  const rawItems = Array.isArray(data?.data?.items) ? data.data.items : [];
  const totalResults = Number(data?.data?.totalResults || rawItems.length || 0);
  const items = kind === 'mc-user'
    ? rawItems.map(it => ({
      id: String(it?.id || ''),
      author: String(it?.author || 'Usuário Metacritic'),
      score: it?.score != null ? Number(it.score) : null,
      quote: String(it?.quote || '').trim().slice(0, 6000),
      date: String(it?.date || ''),
      platform: String(it?.platform || it?.reviewedProduct?.platform?.name || ''),
      spoiler: !!it?.spoiler,
    }))
    : rawItems.map(it => ({
      publication: String(it?.publicationName || 'Crítica'),
      author: String(it?.author || '').trim(),
      score: it?.score != null ? Number(it.score) : null,
      quote: String(it?.quote || '').trim().slice(0, 4000),
      date: String(it?.date || ''),
      platform: String(it?.platform || it?.reviewedProduct?.platform?.name || ''),
      url: /^https?:\/\//i.test(String(it?.url || '')) ? String(it.url) : '',
    }));

  const nextOffset = offset + items.length;
  const hasMore = nextOffset < totalResults && items.length > 0;
  const suffix = kind === 'mc-user' ? 'user-reviews/' : 'critic-reviews/';

  return {
    ok: true,
    activeSource: kind,
    steamAvailable: Boolean(steamAppId),
    mcAvailable: true,
    appId: steamAppId || null,
    externalUrl: `https://www.metacritic.com/game/${meta.slug}/${suffix}`,
    mcMeta: meta,
    summary: {
      score: meta.score ?? null,
      userScore: meta.userScore ?? null,
      totalResults,
      url: meta.url || `https://www.metacritic.com/game/${meta.slug}/`,
      slug: meta.slug,
      title: meta.title || gameTitle(game),
    },
    items,
    hasMore,
    nextCursor: '',
    nextOffset: hasMore ? nextOffset : nextOffset,
  };
}

/**
 * Carrega análises da Steam ou do Metacritic para a aba 5. Comunidade da página do jogo.
 */
export async function getCommunityReviews(game, {
  dataDir = '',
  steamAppId = null,
  metacritic = null,
  source = 'auto',
  lang = 'brazilian',
  sort = 'helpful',
  reviewType = 'all',
  cursor = '',
  offset = 0,
  limit = 12,
  force = false,
} = {}) {
  if (!game) throw Error('Jogo inválido.');
  const reqSource = VALID_SOURCES.has(source) ? source : 'auto';
  const reqLang = VALID_LANGS.has(lang) ? lang : 'brazilian';
  const reqSort = VALID_SORTS.has(sort) ? sort : 'helpful';
  const reqType = VALID_TYPES.has(reviewType) ? reviewType : 'all';
  const reqLimit = Math.max(1, Math.min(25, Number(limit) || 12));
  const reqOffset = Math.max(0, Number(offset) || 0);
  const reqCursor = String(cursor || '').trim();

  const metaCacheFile = dataDir ? path.join(cacheDir(dataDir), `${gameKey(game)}_ids.json`) : '';
  const cachedIds = !force && metaCacheFile ? readCacheFile(metaCacheFile) : null;

  let appId = Number(steamAppId || cachedIds?.appId || 0) || null;
  if (!appId && cachedIds?.appIdChecked !== true) {
    appId = await resolveSteamAppIdFallback(game);
  }

  let mcMeta = metacritic ? await resolveMetacriticMeta(game, dataDir, metacritic) : (cachedIds?.mcMeta || null);
  if (!mcMeta && (reqSource === 'mc-critic' || reqSource === 'mc-user' || !appId)) {
    mcMeta = await resolveMetacriticMeta(game, dataDir, null);
  }

  if (metaCacheFile && (!cachedIds || cachedIds.appId !== appId || (!cachedIds.mcMeta && mcMeta))) {
    writeCacheFile(metaCacheFile, { appId, appIdChecked: true, mcMeta });
  }

  const effectiveSource = reqSource === 'auto'
    ? (appId ? 'steam' : 'mc-critic')
    : reqSource;

  const isFirstPage = !reqCursor && reqOffset === 0;
  const pageCacheFile = (dataDir && isFirstPage)
    ? path.join(
      cacheDir(dataDir),
      effectiveSource === 'steam'
        ? `${gameKey(game)}_steam_${reqLang}_${reqSort}_${reqType}.json`
        : `${gameKey(game)}_${effectiveSource}.json`
    )
    : '';

  if (!force && pageCacheFile) {
    const cached = readCacheFile(pageCacheFile);
    if (cached) {
      return {
        ...cached,
        steamAvailable: Boolean(appId),
        mcAvailable: Boolean(cached.mcAvailable || mcMeta?.slug),
        mcMeta: cached.mcMeta || mcMeta || null,
        cached: true,
      };
    }
  }

  let result;
  if (effectiveSource === 'steam') {
    if (!appId) {
      result = {
        ok: true,
        activeSource: 'steam',
        steamAvailable: false,
        mcAvailable: Boolean(mcMeta?.slug),
        appId: null,
        lang: reqLang,
        effectiveLang: reqLang,
        fallbackFromLang: '',
        sort: reqSort,
        reviewType: reqType,
        externalUrl: '',
        mcMeta: mcMeta || null,
        summary: null,
        items: [],
        hasMore: false,
        nextCursor: '',
        nextOffset: 0,
      };
    } else {
      result = await fetchSteamReviewsSection({
        game,
        dataDir,
        appId,
        lang: reqLang,
        sort: reqSort,
        reviewType: reqType,
        cursor: reqCursor,
        limit: reqLimit,
        force,
        mcMeta,
      });
    }
  } else {
    result = await fetchMetacriticSection({
      game,
      kind: effectiveSource,
      mcMeta,
      steamAppId: appId,
      offset: reqOffset,
      limit: reqLimit,
    });
    if (metaCacheFile && result.mcMeta) {
      writeCacheFile(metaCacheFile, { appId, appIdChecked: true, mcMeta: result.mcMeta });
    }
  }

  if (pageCacheFile && result?.ok && (result.items?.length || result.summary)) {
    writeCacheFile(pageCacheFile, result);
  }
  return { ...result, cached: false };
}

/**
 * Limpa os arquivos de cache de reviews da comunidade para um jogo.
 */
export function clearCommunityReviewCache(game, dataDir) {
  if (!dataDir || !game) return;
  const prefix = `${gameKey(game)}_`;
  const dir = cacheDir(dataDir);
  for (const key of [...memCache.keys()]) {
    if (path.basename(key).startsWith(prefix)) memCache.delete(key);
  }
  try {
    if (!fs.existsSync(dir)) return;
    for (const name of fs.readdirSync(dir)) {
      if (name.startsWith(prefix)) {
        fs.rmSync(path.join(dir, name), { force: true });
      }
    }
  } catch {}
}
