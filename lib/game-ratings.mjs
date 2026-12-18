// Notas do Metacritic + tempos do HowLongToBeat, com cache local de 7 dias por jogo.
// Metacritic: loja da Steam (jogos com AppID) e, se não houver, a busca pública do próprio Metacritic.
// HowLongToBeat: mesma busca usada pelo site (token de segurança pedido a cada consulta).
import fs from 'node:fs';
import path from 'node:path';
import { fetchSteamReviewSummary } from './community-reviews.mjs';

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36';
const TTL = 7 * 86400000;
const memCache = new Map();

const ratingKey = game => String(game?.id || game?.title || '').replace(/[^\w.-]+/g, '_').slice(0, 80);
const ratingFile = (game, dataDir) => path.join(dataDir, 'cache', 'ratings', ratingKey(game) + '.json');

export function cachedGameRating(game, dataDir) {
  if (!dataDir || !game) return null;
  const file = ratingFile(game, dataDir);
  if (memCache.has(file)) return memCache.get(file);
  try {
    const parsed = JSON.parse(fs.readFileSync(file, 'utf8'));
    memCache.set(file, parsed);
    return parsed;
  } catch {
    memCache.set(file, null);
    return null;
  }
}

const norm = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
  .replace(/[™®©]/g, '').replace(/\b(pc|edition|remastered|definitive|goty|game of the year|complete|deluxe)\b/g, '')
  .replace(/[^a-z0-9]+/g, ' ').trim();

function score(a, b) {
  const x = norm(a), y = norm(b);
  if (!x || !y) return 0;
  if (x === y) return 1;
  const wa = new Set(x.split(' ')), wb = new Set(y.split(' '));
  const inter = [...wa].filter(w => wb.has(w)).length;
  const base = inter / Math.max(wa.size, wb.size);
  return (y.startsWith(x) || x.startsWith(y)) ? Math.max(base, 0.8) : base;
}

const timed = (url, opts = {}) => fetch(url, { ...opts, signal: AbortSignal.timeout(12000) });

async function metacriticFromSteam(appId) {
  if (!appId) return null;
  try {
    const r = await timed(`https://store.steampowered.com/api/appdetails?appids=${Number(appId)}&filters=metacritic`).then(x => x.json());
    const mc = r?.[appId]?.data?.metacritic;
    if (mc?.score) return { score: Number(mc.score), url: String(mc.url || '').split('?')[0], source: 'Steam' };
  } catch {}
  return null;
}

async function metacriticSearch(title) {
  try {
    const r = await timed(`https://backend.metacritic.com/finder/metacritic/search/${encodeURIComponent(title)}/web?offset=0&limit=8&mcoTypeId=13`, { headers: { 'User-Agent': UA } }).then(x => x.json());
    const items = (r?.data?.items || []).filter(i => i?.title);
    let best = null;
    for (const i of items) {
      const s = score(title, i.title);
      if (s >= 0.75 && (!best || s > best.s || (s === best.s && i.criticScoreSummary?.score && !best.i.criticScoreSummary?.score))) best = { s, i };
    }
    const it = best?.i;
    if (!it) return null;
    return {
      score: it.criticScoreSummary?.score ?? null,
      userScore: it.userScore?.score ?? null,
      slug: it.slug ? String(it.slug) : '',
      url: it.slug ? `https://www.metacritic.com/game/${it.slug}/` : '',
      title: it.title,
      source: 'Metacritic'
    };
  } catch { return null; }
}

async function getHltbInit() {
  try {
    const init = await timed(`https://howlongtobeat.com/api/search/site/init?t=${Date.now()}`, { headers: { 'User-Agent': UA, Referer: 'https://howlongtobeat.com/' } }).then(x => x.json());
    if (!init?.token) return null;
    return { token: init.token, hpKey: init.hpKey || '', hpVal: init.hpVal || '' };
  } catch { return null; }
}

async function hltbSearch(title, initObj = null) {
  try {
    const init = initObj || await getHltbInit();
    if (!init?.token) return null;
    const extra = init.hpKey && init.hpVal ? { [init.hpKey]: init.hpVal } : {};
    const clean = String(title).replace(/[™®©:]/g, ' ').replace(/\s+/g, ' ').trim();
    const res = await timed('https://howlongtobeat.com/api/search/site', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'User-Agent': UA, Referer: 'https://howlongtobeat.com/', Origin: 'https://howlongtobeat.com', 'x-auth-token': init.token, ...extra },
      body: JSON.stringify({
        searchType: 'games', searchTerms: clean.split(' '), searchPage: 1, size: 8,
        searchOptions: {
          games: { userId: 0, platform: '', sortCategory: 'popular', rangeCategory: 'main', rangeTime: { min: null, max: null }, gameplay: { perspective: '', flow: '', genre: '', difficulty: '' }, rangeYear: { min: '', max: '' }, modifier: '' },
          users: { sortCategory: 'postcount' }, lists: { sortCategory: 'follows' }, filter: '', sort: 0, randomizer: 0
        },
        useCache: true, ...extra
      })
    });
    if (!res.ok) return { _httpError: res.status };
    const data = await res.json();
    const list = data?.data || [];
    let best = null;
    for (const g of list) {
      const s = Math.max(score(title, g.game_name), score(title, g.game_alias || ''));
      if (s >= 0.7 && (!best || s > best.s)) best = { s, g };
    }
    const g = best?.g;
    if (!g) return null;
    const h = v => v ? Math.round((v / 3600) * 10) / 10 : null;
    return { id: g.game_id, title: g.game_name, main: h(g.comp_main), plus: h(g.comp_plus), full: h(g.comp_100), url: `https://howlongtobeat.com/game/${g.game_id}` };
  } catch { return null; }
}

function writeRatingCache(file, data) {
  try {
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, JSON.stringify(data));
    memCache.set(file, data);
  } catch {}
}

export function clearGameRating(game, dataDir) {
  if (!dataDir || !game) return;
  const file = ratingFile(game, dataDir);
  memCache.delete(file);
  try {
    fs.rmSync(file, { force: true });
  } catch {}
}

export function seedGameRating(game, { dataDir, title = '', metacritic = null, hltb = null, hltbOnly = false } = {}) {
  if (!dataDir || !game) return null;
  const data = {
    at: Date.now(),
    title: String(title || game?.steamLink?.name || game?.canonicalName || game?.title || '').trim(),
    metacritic: metacritic || null,
    hltb: hltb || null,
    ...(hltbOnly ? { hltbOnly: true } : {}),
  };
  writeRatingCache(ratingFile(game, dataDir), data);
  return data;
}

export async function gameRatings(game, { dataDir, steamAppId = null, force = false } = {}) {
  const file = ratingFile(game, dataDir);
  if (!force) {
    try {
      const c = JSON.parse(fs.readFileSync(file, 'utf8'));
      if (Date.now() - c.at < TTL) {
        if (!c.hltbOnly) {
          if (c.steamSummary !== undefined || !steamAppId) {
            memCache.set(file, c);
            return c;
          }
          const steamSummary = await fetchSteamReviewSummary(steamAppId);
          const merged = { ...c, steamSummary: steamSummary || null };
          writeRatingCache(file, merged);
          return merged;
        }
        const title = String(game.steamLink?.name || game.canonicalName || game.title || '').trim();
        const [steamMc, steamSummary] = await Promise.all([
          metacriticFromSteam(steamAppId),
          steamAppId ? fetchSteamReviewSummary(steamAppId) : Promise.resolve(null),
        ]);
        const metacritic = steamMc || await metacriticSearch(title);
        const out = { at: Date.now(), title: c.title || title, metacritic, hltb: c.hltb, steamSummary: steamSummary || null };
        writeRatingCache(file, out);
        return out;
      }
    } catch {}
  }
  const title = String(game.steamLink?.name || game.canonicalName || game.title || '').trim();
  const [steamMc, hltbRaw, steamSummary] = await Promise.all([
    metacriticFromSteam(steamAppId),
    hltbSearch(title),
    steamAppId ? fetchSteamReviewSummary(steamAppId) : Promise.resolve(null),
  ]);
  const hltb = hltbRaw?._httpError ? null : hltbRaw;
  const metacritic = steamMc || await metacriticSearch(title);
  const out = { at: Date.now(), title, metacritic, hltb, steamSummary: steamSummary || null };
  writeRatingCache(file, out);
  return out;
}

export async function syncHltbBatch(games, { dataDir, concurrency = 2, delayMs = 140, isCancelled = () => false, onProgress = () => {} } = {}) {
  const priority = g => {
    const st = g.userReview?.status;
    if (st === 'backlog') return 0;
    if (st === 'playing') return 1;
    if (!(Number(g.playtime?.seconds || 0) > 0) && !g.notInstalled) return 2;
    return 3;
  };
  const todo = (Array.isArray(games) ? games : [])
    .filter(g => g && !cachedGameRating(g, dataDir))
    .sort((a, b) => priority(a) - priority(b));
  const total = todo.length;
  let done = 0, found = 0, shortCount = 0;
  if (!total) return { done: 0, total: 0, found: 0, shortCount: 0, cancelled: false };

  let initObj = await getHltbInit();
  let idx = 0;
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const worker = async () => {
    while (idx < todo.length && !isCancelled()) {
      const g = todo[idx++];
      const title = String(g.steamLink?.name || g.canonicalName || g.title || '').trim();
      let hltb = null;
      if (title) {
        if (!initObj) initObj = await getHltbInit();
        let res = await hltbSearch(title, initObj);
        if (res?._httpError) {
          initObj = await getHltbInit();
          res = initObj ? await hltbSearch(title, initObj) : null;
        }
        hltb = res && !res._httpError ? res : null;
      }
      const out = { at: Date.now(), hltbOnly: true, title, metacritic: null, hltb };
      writeRatingCache(ratingFile(g, dataDir), out);
      done++;
      if (hltb && Number(hltb.main) > 0) {
        found++;
        if (Number(hltb.main) <= 10) shortCount++;
      }
      onProgress({ done, total, found, shortCount });
      if (delayMs > 0 && idx < todo.length && !isCancelled()) await sleep(delayMs);
    }
  };
  await Promise.all(Array.from({ length: Math.max(1, concurrency) }, worker));
  return { done, total, found, shortCount, cancelled: !!isCancelled() };
}
