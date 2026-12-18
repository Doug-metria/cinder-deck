import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { atomic, digest, json, normalize, save } from './files.mjs';
import { scoreCandidate, titleTokens } from './title-match.mjs';

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36';
const WIKI_UA = 'CinderDeck/3.2 (https://localhost)';

export const REVIEW_STATUSES = ['', 'finished', 'completed', 'nostalgia', 'playing', 'backlog', 'dropped'];

const ALLOWED_ART_HOSTS = new Set([
  'howlongtobeat.com',
  'www.howlongtobeat.com',
  'shared.fastly.steamstatic.com',
  'shared.steamstatic.com',
  'shared.akamai.steamstatic.com',
  'shared.cloudflare.steamstatic.com',
  'cdn.akamai.steamstatic.com',
  'cdn.cloudflare.steamstatic.com',
  'cdn.fastly.steamstatic.com',
  'steamcdn-a.akamaihd.net',
  'store.steampowered.com',
  'images.igdb.com',
  'cdn2.steamgriddb.com',
  'cdn.steamgriddb.com',
  'upload.wikimedia.org',
  'thumbnails.libretro.com',
]);

const ART_FILE_RE = /^[a-f0-9]{16,64}\.(png|jpg|webp)$/i;
const REVIEWS_FILE = 'reviews.json';

function isAllowedArtUrl(rawUrl) {
  try {
    const u = new URL(String(rawUrl || ''));
    return u.protocol === 'https:' && ALLOWED_ART_HOSTS.has(u.hostname.toLowerCase());
  } catch {
    return false;
  }
}

function detectImageType(buf) {
  if (!Buffer.isBuffer(buf) || buf.length < 12) return null;
  if (buf.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))) return 'png';
  if (buf[0] === 0xff && buf[1] === 0xd8) return 'jpg';
  if (buf.toString('ascii', 0, 4) === 'RIFF' && buf.toString('ascii', 8, 12) === 'WEBP') return 'webp';
  return null;
}

async function fetchAllowedBytes(rawUrl, { maxBytes = 16 * 1024 * 1024, timeoutMs = 15000 } = {}) {
  let cur = String(rawUrl || '');
  for (let hop = 0; hop <= 3; hop++) {
    if (!isAllowedArtUrl(cur)) throw Error('Host de imagem não permitido.');
    const u = new URL(cur);
    const headers = { 'User-Agent': u.hostname.includes('wikimedia.org') ? WIKI_UA : UA };
    if (u.hostname.endsWith('howlongtobeat.com')) {
      headers.Referer = 'https://howlongtobeat.com/';
      headers.Origin = 'https://howlongtobeat.com';
    }
    const res = await fetch(u, { headers, redirect: 'manual', signal: AbortSignal.timeout(timeoutMs) });
    if (res.status >= 300 && res.status < 400) {
      const loc = res.headers.get('location');
      await res.body?.cancel();
      if (!loc || hop === 3) throw Error('Redirecionamento inválido na imagem.');
      cur = new URL(loc, u).href;
      continue;
    }
    if (!res.ok) throw Error(`HTTP ${res.status}`);
    const cl = Number(res.headers.get('content-length') || 0);
    if (cl > maxBytes) {
      await res.body?.cancel();
      throw Error('Imagem muito grande.');
    }
    const chunks = [];
    let total = 0;
    for await (const chunk of res.body) {
      total += chunk.length;
      if (total > maxBytes) throw Error('Imagem muito grande.');
      chunks.push(chunk);
    }
    return { bytes: Buffer.concat(chunks), finalUrl: cur };
  }
  throw Error('Falha ao baixar imagem.');
}

export async function fetchPreviewImage(rawUrl) {
  const { bytes } = await fetchAllowedBytes(rawUrl, { maxBytes: 8 * 1024 * 1024, timeoutMs: 10000 });
  const ext = detectImageType(bytes);
  if (!ext) throw Error('Formato de imagem inválido.');
  const contentType = ext === 'png' ? 'image/png' : ext === 'webp' ? 'image/webp' : 'image/jpeg';
  return { bytes, contentType };
}

export async function downloadReviewArt(rawUrl, dataDir, { convertImage = null, compressImage = null } = {}) {
  if (!rawUrl || !isAllowedArtUrl(rawUrl)) return '';
  const prefix = digest(String(rawUrl)).slice(0, 24);
  for (const ext of ['jpg', 'png', 'webp']) {
    const candidate = `${prefix}.${ext}`;
    const full = path.join(dataDir, 'art', candidate);
    try {
      const st = fs.statSync(full);
      if (st.isFile() && st.size > 0 && Date.now() - st.mtimeMs < 30 * 86400000) return candidate;
    } catch {}
  }
  let { bytes } = await fetchAllowedBytes(rawUrl, { maxBytes: 16 * 1024 * 1024, timeoutMs: 15000 });
  let ext = detectImageType(bytes);
  if (!ext) throw Error('Arquivo baixado não é uma imagem válida.');
  if (ext === 'webp' && convertImage) {
    try {
      const converted = await convertImage(bytes);
      const nextExt = detectImageType(converted);
      if (nextExt) { bytes = converted; ext = nextExt; }
    } catch {}
  }
  if ((ext === 'png' || ext === 'jpg') && compressImage) {
    try {
      const compressed = await compressImage(bytes);
      const nextExt = detectImageType(compressed);
      if (compressed?.length && nextExt) { bytes = compressed; ext = nextExt; }
    } catch {}
  }
  const name = `${prefix}.${ext}`;
  atomic(path.join(dataDir, 'art', name), bytes);
  return name;
}

export function loadStandaloneReviews(dataDir) {
  const file = path.join(dataDir, REVIEWS_FILE);
  try {
    const raw = json(file, []);
    if (Array.isArray(raw)) return raw;
    if (Array.isArray(raw?.items)) return raw.items;
    return [];
  } catch {
    return [];
  }
}

export function saveStandaloneReviews(dataDir, items) {
  const clean = (Array.isArray(items) ? items : [])
    .slice()
    .sort((a, b) => String(b.updatedAt || '').localeCompare(String(a.updatedAt || '')));
  save(path.join(dataDir, REVIEWS_FILE), clean);
  return clean;
}

export function sanitizeArtName(name, dataDir) {
  const base = path.basename(String(name || '').trim());
  if (!base || base !== String(name || '').trim() || !ART_FILE_RE.test(base)) return '';
  if (dataDir) {
    try {
      if (!fs.existsSync(path.join(dataDir, 'art', base))) return '';
    } catch {
      return '';
    }
  }
  return base;
}

export function sanitizeReviewPayload(body = {}, { existing = null, dataDir = '' } = {}) {
  const isDraft = body.isDraft !== undefined ? !!body.isDraft : !!existing?.isDraft;
  let title = String(body.title ?? existing?.title ?? '').trim().slice(0, 200);
  if (!title) {
    if (isDraft) title = 'Rascunho sem título';
    else throw Error('Informe o nome do jogo para salvar a review.');
  }
  const ratingRaw = Number(body.rating ?? existing?.rating ?? 0);
  const rating = Number.isFinite(ratingRaw) ? Math.round(Math.max(0, Math.min(5, ratingRaw)) * 2) / 2 : 0;
  const statusRaw = String(body.status ?? existing?.status ?? '').trim();
  const status = REVIEW_STATUSES.includes(statusRaw) ? statusRaw : '';
  const platform = String(body.platform ?? existing?.platform ?? '').trim().slice(0, 100);
  const year = String(body.year ?? existing?.year ?? '').trim().slice(0, 20);
  const developer = String(body.developer ?? existing?.developer ?? '').trim().slice(0, 160);
  const genresRaw = Array.isArray(body.genres) ? body.genres : (existing?.genres || []);
  const genres = [...new Set(genresRaw.map(x => String(x || '').trim().slice(0, 40)).filter(Boolean))].slice(0, 6);
  const summary = String(body.summary ?? existing?.summary ?? '').trim().slice(0, 2000);
  const coverArt = body.coverArt === '' ? '' : (sanitizeArtName(body.coverArt, dataDir) || (existing?.coverArt && sanitizeArtName(existing.coverArt, dataDir)) || '');
  const heroArt = body.heroArt === '' ? '' : (sanitizeArtName(body.heroArt, dataDir) || (existing?.heroArt && sanitizeArtName(existing.heroArt, dataDir)) || '');
  const hoursPlayed = String(body.hoursPlayed ?? existing?.hoursPlayed ?? '').trim().slice(0, 40);
  const playedYear = String(body.playedYear ?? existing?.playedYear ?? '').trim().slice(0, 30);
  const headline = String(body.headline ?? existing?.headline ?? '').trim().slice(0, 140);
  const notes = String(body.notes ?? existing?.notes ?? '').slice(0, 10000).trim();
  const cardSummary = String(body.cardSummary ?? existing?.cardSummary ?? '').slice(0, 600).trim();

  const mcScoreRaw = body.metacritic?.score ?? existing?.metacritic?.score ?? null;
  const mcScore = Number.isFinite(Number(mcScoreRaw)) && Number(mcScoreRaw) > 0 && Number(mcScoreRaw) <= 100 ? Math.round(Number(mcScoreRaw)) : null;
  const metacritic = mcScore ? { score: mcScore } : null;

  const hltbRaw = Number(body.hltbMain ?? existing?.hltbMain ?? 0);
  const hltbMain = Number.isFinite(hltbRaw) && hltbRaw > 0 && hltbRaw < 10000 ? Math.round(hltbRaw * 10) / 10 : null;

  const source = String(body.source ?? existing?.source ?? 'manual').trim().slice(0, 60) || 'manual';
  const extIn = body.externalIds && typeof body.externalIds === 'object' ? body.externalIds : (existing?.externalIds || {});
  const externalIds = {};
  if (extIn.steamAppId && Number.isSafeInteger(Number(extIn.steamAppId))) externalIds.steamAppId = Number(extIn.steamAppId);
  if (extIn.hltbId && Number.isSafeInteger(Number(extIn.hltbId))) externalIds.hltbId = Number(extIn.hltbId);
  if (extIn.wikidataId && /^Q\d+$/.test(String(extIn.wikidataId))) externalIds.wikidataId = String(extIn.wikidataId);
  if (extIn.igdbId && Number.isSafeInteger(Number(extIn.igdbId))) externalIds.igdbId = Number(extIn.igdbId);
  if (extIn.sgdbId && Number.isSafeInteger(Number(extIn.sgdbId))) externalIds.sgdbId = Number(extIn.sgdbId);
  if (typeof extIn.wikiSite === 'string' && /^(en|pt)wiki$/.test(extIn.wikiSite)) externalIds.wikiSite = extIn.wikiSite;
  if (typeof extIn.wikiTitle === 'string' && extIn.wikiTitle.trim()) externalIds.wikiTitle = extIn.wikiTitle.trim().slice(0, 200);

  const now = new Date().toISOString();
  return {
    id: existing?.id || `rev-${crypto.randomUUID()}`,
    title,
    platform,
    year,
    developer,
    genres,
    summary,
    coverArt,
    heroArt,
    rating,
    status,
    hoursPlayed,
    playedYear,
    headline,
    notes,
    cardSummary,
    isDraft,
    metacritic,
    hltbMain,
    source,
    externalIds,
    createdAt: existing?.createdAt || now,
    updatedAt: now,
  };
}

async function searchHLTB(query) {
  const initRes = await fetch(`https://howlongtobeat.com/api/search/site/init?t=${Date.now()}`, {
    headers: { 'User-Agent': UA, Referer: 'https://howlongtobeat.com/' },
    signal: AbortSignal.timeout(9000),
  });
  if (!initRes.ok) throw Error(`HLTB init HTTP ${initRes.status}`);
  const init = await initRes.json();
  if (!init?.token) throw Error('HLTB token indisponível');
  const extra = init.hpKey && init.hpVal ? { [init.hpKey]: init.hpVal } : {};
  const clean = query.replace(/[™®©:]/g, ' ').replace(/\s+/g, ' ').trim();
  const res = await fetch('https://howlongtobeat.com/api/search/site', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'User-Agent': UA,
      Referer: 'https://howlongtobeat.com/',
      Origin: 'https://howlongtobeat.com',
      'x-auth-token': init.token,
      ...extra,
    },
    body: JSON.stringify({
      searchType: 'games',
      searchTerms: clean.split(' ').filter(Boolean),
      searchPage: 1,
      size: 12,
      searchOptions: {
        games: { userId: 0, platform: '', sortCategory: 'popular', rangeCategory: 'main', rangeTime: { min: null, max: null }, gameplay: { perspective: '', flow: '', genre: '', difficulty: '' }, rangeYear: { min: '', max: '' }, modifier: '' },
        users: { sortCategory: 'postcount' },
        lists: { sortCategory: 'follows' },
        filter: '',
        sort: 0,
        randomizer: 0,
      },
      useCache: true,
      ...extra,
    }),
    signal: AbortSignal.timeout(10000),
  });
  if (!res.ok) throw Error(`HLTB HTTP ${res.status}`);
  const data = await res.json();
  return (data?.data || []).filter(g => g?.game_name).map(g => ({
    title: String(g.game_name).trim(),
    year: g.release_world ? String(g.release_world) : '',
    platforms: String(g.profile_platform || '').split(',').map(s => s.trim()).filter(Boolean).slice(0, 6),
    developer: String(g.profile_dev || '').trim(),
    genres: [],
    coverUrl: g.game_image ? `https://howlongtobeat.com/games/${encodeURIComponent(String(g.game_image).trim()).replace(/%2F/g, '/')}` : '',
    fallbackCoverUrl: '',
    heroUrl: '',
    wideUrl: '',
    logoUrl: '',
    hltbMain: Number(g.comp_main) > 0 ? Math.round((Number(g.comp_main) / 3600) * 10) / 10 : null,
    hltbPlus: Number(g.comp_plus) > 0 ? Math.round((Number(g.comp_plus) / 3600) * 10) / 10 : null,
    hltbFull: Number(g.comp_100) > 0 ? Math.round((Number(g.comp_100) / 3600) * 10) / 10 : null,
    hltbUrl: Number(g.game_id) ? `https://howlongtobeat.com/game/${Number(g.game_id)}` : '',
    hltbId: Number(g.game_id) || null,
    steamAppId: Number(g.profile_steam) > 0 ? Number(g.profile_steam) : null,
    sources: ['HLTB'],
  }));
}

async function searchSteamStore(query) {
  const res = await fetch(`https://store.steampowered.com/api/storesearch/?term=${encodeURIComponent(query)}&l=portuguese&cc=BR`, {
    headers: { 'User-Agent': UA },
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw Error(`Steam HTTP ${res.status}`);
  const data = await res.json();
  return (data?.items || []).slice(0, 10).filter(it => it?.id && it?.name).map(it => {
    const id = Number(it.id);
    const platforms = [];
    if (it.platforms?.windows) platforms.push('PC');
    if (it.platforms?.mac) platforms.push('macOS');
    if (it.platforms?.linux) platforms.push('Linux');
    return {
      title: String(it.name).trim(),
      year: '',
      platforms: platforms.length ? platforms : ['PC'],
      developer: '',
      genres: [],
      coverUrl: `https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/${id}/library_600x900_2x.jpg`,
      fallbackCoverUrl: `https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/${id}/header.jpg`,
      heroUrl: `https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/${id}/library_hero.jpg`,
      wideUrl: `https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/${id}/header.jpg`,
      logoUrl: `https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/${id}/logo.png`,
      steamAppId: id,
      metacritic: it.metascore ? { score: Number(it.metascore) } : null,
      sources: ['Steam'],
    };
  });
}

async function fetchWikipediaSummary(site, title) {
  if (!site || !title) return null;
  const lang = site.startsWith('pt') ? 'pt' : 'en';
  try {
    const res = await fetch(`https://${lang}.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(String(title).replace(/ /g, '_'))}`, {
      headers: { 'User-Agent': WIKI_UA },
      signal: AbortSignal.timeout(7000),
    });
    if (!res.ok) return null;
    const data = await res.json();
    const img = data?.originalimage?.source || data?.thumbnail?.source || '';
    const coverUrl = /^https:\/\/upload\.wikimedia\.org\//i.test(img) ? img : '';
    return {
      summary: String(data?.extract || '').trim().slice(0, 2000),
      coverUrl,
    };
  } catch {
    return null;
  }
}

async function searchWikidata(query) {
  const wdUrl = 'https://www.wikidata.org/w/api.php?' + new URLSearchParams({
    format: 'json', origin: '*', action: 'wbsearchentities', search: query, language: 'en', uselang: 'pt', type: 'item', limit: '8',
  });
  const searchRes = await fetch(wdUrl, { headers: { 'User-Agent': WIKI_UA }, signal: AbortSignal.timeout(8000) });
  if (!searchRes.ok) throw Error(`Wikidata HTTP ${searchRes.status}`);
  const found = await searchRes.json();
  const ids = (found?.search || []).map(x => x.id).filter(id => /^Q\d+$/.test(id));
  if (!ids.length) return [];

  const entsRes = await fetch('https://www.wikidata.org/w/api.php?' + new URLSearchParams({
    format: 'json', origin: '*', action: 'wbgetentities', ids: ids.join('|'), props: 'claims|sitelinks|labels|descriptions', languages: 'pt|en',
  }), { headers: { 'User-Agent': WIKI_UA }, signal: AbortSignal.timeout(9000) });
  if (!entsRes.ok) return [];
  const ents = (await entsRes.json())?.entities || {};

  const claim = (e, prop) => (e?.claims?.[prop] || []).map(c => c?.mainsnak?.datavalue?.value).filter(Boolean);
  const gameItems = ids.map(id => ents[id]).filter(e => {
    if (!e) return false;
    const isGame = claim(e, 'P31').some(v => v?.id === 'Q7889');
    if (isGame) return true;
    const desc = `${e.descriptions?.pt?.value || ''} ${e.descriptions?.en?.value || ''}`.toLowerCase();
    return /video\s?game|jogo eletr[oô]nico|browser game|mmorpg/.test(desc);
  }).slice(0, 6);
  if (!gameItems.length) return [];

  const refIds = new Set();
  for (const e of gameItems) {
    for (const p of ['P178', 'P123', 'P400', 'P136']) {
      for (const v of claim(e, p).slice(0, 4)) if (v?.id) refIds.add(v.id);
    }
  }
  let labels = {};
  if (refIds.size) {
    try {
      const lblRes = await fetch('https://www.wikidata.org/w/api.php?' + new URLSearchParams({
        format: 'json', origin: '*', action: 'wbgetentities', ids: [...refIds].slice(0, 40).join('|'), props: 'labels', languages: 'pt|en',
      }), { headers: { 'User-Agent': WIKI_UA }, signal: AbortSignal.timeout(8000) });
      if (lblRes.ok) labels = (await lblRes.json())?.entities || {};
    } catch {}
  }
  const lbl = id => labels[id]?.labels?.pt?.value || labels[id]?.labels?.en?.value || '';

  const out = [];
  for (const e of gameItems) {
    const title = e.labels?.pt?.value || e.labels?.en?.value || '';
    if (!title) continue;
    const rawDates = claim(e, 'P577').map(v => String(v?.time || '')).filter(t => /^\+\d{4}/.test(t)).sort();
    const dates = rawDates.map(t => t.slice(1, 5));
    const exactDate = rawDates.map(t => {
      const m = t.match(/^\+(\d{4})-(\d{2})-(\d{2})/);
      if (!m || m[2] === '00' || m[3] === '00') return '';
      return `${m[1]}-${m[2]}-${m[3]}`;
    }).find(Boolean) || '';
    const developer = claim(e, 'P178').map(v => lbl(v.id)).filter(Boolean).slice(0, 2).join(', ');
    const publisher = claim(e, 'P123').map(v => lbl(v.id)).filter(Boolean).slice(0, 2).join(', ');
    const platforms = claim(e, 'P400').map(v => lbl(v.id)).filter(Boolean).slice(0, 6);
    const genres = claim(e, 'P136').map(v => lbl(v.id)).filter(Boolean).slice(0, 4);
    const steamIds = claim(e, 'P1733').map(v => Number(v)).filter(n => Number.isSafeInteger(n) && n > 0);
    const wikiSite = e.sitelinks?.ptwiki ? 'ptwiki' : (e.sitelinks?.enwiki ? 'enwiki' : '');
    const wikiTitle = wikiSite ? e.sitelinks[wikiSite]?.title || '' : '';
    const steamAppId = steamIds[0] || null;

    out.push({
      title,
      year: dates[0] || '',
      release: exactDate,
      platforms,
      developer,
      publisher,
      genres,
      coverUrl: steamAppId ? `https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/${steamAppId}/library_600x900_2x.jpg` : '',
      fallbackCoverUrl: steamAppId ? `https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/${steamAppId}/header.jpg` : '',
      heroUrl: steamAppId ? `https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/${steamAppId}/library_hero.jpg` : '',
      wideUrl: steamAppId ? `https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/${steamAppId}/header.jpg` : '',
      logoUrl: steamAppId ? `https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/${steamAppId}/logo.png` : '',
      steamAppId,
      wikidataId: e.id,
      wikiSite,
      wikiTitle,
      sources: ['Wikidata'],
    });
  }

  // Para os 3 principais resultados sem capa da Steam, busca capa/resumo na Wikipedia
  await Promise.all(out.filter(x => !x.coverUrl && x.wikiSite && x.wikiTitle).slice(0, 3).map(async item => {
    const wp = await fetchWikipediaSummary(item.wikiSite, item.wikiTitle);
    if (wp?.coverUrl) item.coverUrl = wp.coverUrl;
    if (wp?.summary) item.summary = wp.summary;
  }));

  return out;
}

async function searchProviderOptional(query, providers) {
  if (!providers || (!providers.igAvailable?.() && !providers.sgAvailable?.())) return [];
  const found = await providers.candidates(query, { allPlatforms: true, includeRA: false });
  const out = [];
  for (const g of found.igdb || []) {
    if (!g?.id || !g?.name) continue;
    const year = g.first_release_date ? String(new Date(g.first_release_date * 1000).getUTCFullYear()) : '';
    const release = g.first_release_date ? new Date(g.first_release_date * 1000).toISOString().slice(0, 10) : '';
    const rawCover = g.cover?.url || '';
    const coverUrl = rawCover ? (rawCover.startsWith('//') ? 'https:' + rawCover : rawCover).replace(/\/t_[a-z0-9_]+\//, '/t_cover_big_2x/') : '';
    const rawHero = g.artworks?.[0]?.url || g.screenshots?.[0]?.url || '';
    const heroUrl = rawHero ? (rawHero.startsWith('//') ? 'https:' + rawHero : rawHero).replace(/\/t_[a-z0-9_]+\//, '/t_screenshot_big/') : '';
    const screenshotUrls = (g.screenshots || []).slice(0, 6)
      .map(s => s?.url ? (s.url.startsWith('//') ? 'https:' + s.url : s.url).replace(/\/t_[a-z0-9_]+\//, '/t_screenshot_big/') : '')
      .filter(Boolean);
    const dev = (g.involved_companies || []).filter(c => c?.developer && c?.company?.name).map(c => c.company.name).slice(0, 2).join(', ');
    const pub = (g.involved_companies || []).filter(c => c?.publisher && c?.company?.name).map(c => c.company.name).slice(0, 2).join(', ');
    const steamRow = (g.external_games || []).find(e => Number(e.category) === 1 && /^\d{1,9}$/.test(String(e.uid || '')));
    out.push({
      title: String(g.name).trim(),
      year,
      release,
      platforms: (g.platforms || []).map(p => p?.name).filter(Boolean).slice(0, 6),
      developer: dev,
      publisher: pub,
      genres: (g.genres || []).map(x => x?.name).filter(Boolean).slice(0, 4),
      summary: String(g.summary || '').trim().slice(0, 2000),
      coverUrl,
      fallbackCoverUrl: '',
      heroUrl,
      screenshotUrls,
      igdbId: Number(g.id),
      steamAppId: steamRow ? Number(steamRow.uid) : null,
      sources: ['IGDB'],
    });
  }
  for (const s of found.sgdb || []) {
    if (!s?.id || !s?.name) continue;
    out.push({
      title: String(s.name).trim(),
      year: s.release_date ? String(new Date(s.release_date * 1000).getUTCFullYear()) : '',
      platforms: [],
      developer: '',
      genres: [],
      coverUrl: '',
      fallbackCoverUrl: '',
      heroUrl: '',
      sgdbId: Number(s.id),
      sources: ['SGDB'],
    });
  }
  return out;
}

function mergeCandidateInto(target, incoming) {
  if (!target.year && incoming.year) target.year = incoming.year;
  if (!target.release && incoming.release) target.release = incoming.release;
  if (!target.developer && incoming.developer) target.developer = incoming.developer;
  if (!target.publisher && incoming.publisher) target.publisher = incoming.publisher;
  if (!target.summary && incoming.summary) target.summary = incoming.summary;
  if (!target.hltbMain && incoming.hltbMain) target.hltbMain = incoming.hltbMain;
  if (!target.hltbPlus && incoming.hltbPlus) target.hltbPlus = incoming.hltbPlus;
  if (!target.hltbFull && incoming.hltbFull) target.hltbFull = incoming.hltbFull;
  if (!target.hltbUrl && incoming.hltbUrl) target.hltbUrl = incoming.hltbUrl;
  if (!target.hltbId && incoming.hltbId) target.hltbId = incoming.hltbId;
  if (!target.steamAppId && incoming.steamAppId) target.steamAppId = incoming.steamAppId;
  if (!target.wikidataId && incoming.wikidataId) target.wikidataId = incoming.wikidataId;
  if (!target.wikiSite && incoming.wikiSite) {
    target.wikiSite = incoming.wikiSite;
    target.wikiTitle = incoming.wikiTitle;
  }
  if (!target.igdbId && incoming.igdbId) target.igdbId = incoming.igdbId;
  if (!target.sgdbId && incoming.sgdbId) target.sgdbId = incoming.sgdbId;
  if (!target.metacritic && incoming.metacritic) target.metacritic = incoming.metacritic;
  if (!target.coverUrl && incoming.coverUrl) target.coverUrl = incoming.coverUrl;
  if (!target.fallbackCoverUrl && incoming.fallbackCoverUrl) target.fallbackCoverUrl = incoming.fallbackCoverUrl;
  if (!target.heroUrl && incoming.heroUrl) target.heroUrl = incoming.heroUrl;
  if (!target.wideUrl && incoming.wideUrl) target.wideUrl = incoming.wideUrl;
  if (!target.logoUrl && incoming.logoUrl) target.logoUrl = incoming.logoUrl;

  target.screenshotUrls = [...new Set([...(target.screenshotUrls || []), ...(incoming.screenshotUrls || [])])].slice(0, 6);
  target.platforms = [...new Set([...(target.platforms || []), ...(incoming.platforms || [])])].slice(0, 8);
  target.genres = [...new Set([...(target.genres || []), ...(incoming.genres || [])])].slice(0, 5);
  target.sources = [...new Set([...(target.sources || []), ...(incoming.sources || [])])];
}

export async function searchAnyGame(rawQuery, { providers = null } = {}) {
  const query = String(rawQuery || '').replace(/[™®©]/g, '').replace(/\s+/g, ' ').trim();
  if (query.length < 2 || query.length > 160) {
    throw Error('Digite entre 2 e 160 caracteres para pesquisar o jogo.');
  }

  const [hltbRes, steamRes, wikiRes, optRes] = await Promise.allSettled([
    searchHLTB(query),
    searchSteamStore(query),
    searchWikidata(query),
    searchProviderOptional(query, providers),
  ]);

  const warnings = [];
  const all = [];
  if (hltbRes.status === 'fulfilled') all.push(...hltbRes.value);
  else warnings.push(`HLTB: ${hltbRes.reason?.message || 'indisponível'}`);

  if (steamRes.status === 'fulfilled') all.push(...steamRes.value);
  else warnings.push(`Steam: ${steamRes.reason?.message || 'indisponível'}`);

  if (wikiRes.status === 'fulfilled') all.push(...wikiRes.value);
  else warnings.push(`Wikidata: ${wikiRes.reason?.message || 'indisponível'}`);

  if (optRes.status === 'fulfilled') all.push(...optRes.value);

  const merged = [];
  for (const item of all) {
    const key = titleTokens(item.title).join(' ') || normalize(item.title);
    const existing = merged.find(m => {
      const mk = titleTokens(m.title).join(' ') || normalize(m.title);
      if (mk !== key) return false;
      if (m.year && item.year && Math.abs(Number(m.year) - Number(item.year)) > 2) return false;
      return true;
    });
    if (existing) mergeCandidateInto(existing, item);
    else merged.push({ ...item });
  }

  merged.sort((a, b) => {
    const sa = scoreCandidate(query, a.title, {});
    const sb = scoreCandidate(query, b.title, {});
    const covA = a.coverUrl ? 0.14 : 0;
    const covB = b.coverUrl ? 0.14 : 0;
    return (sb.exact - sa.exact) || ((sb.score + covB) - (sa.score + covA)) || (b.sources.length - a.sources.length);
  });

  return {
    items: merged.slice(0, 16),
    warnings: merged.length ? [] : warnings,
  };
}

export async function fetchReviewGameDetails(candidate, { providers = null, dataDir = '', convertImage = null, compressImage = null, includeExtraArt = false } = {}) {
  const item = structuredClone(candidate || {});
  const tasks = [];

  if (item.steamAppId) {
    tasks.push((async () => {
      try {
        const res = await fetch(`https://store.steampowered.com/api/appdetails?appids=${Number(item.steamAppId)}&l=portuguese`, {
          headers: { 'User-Agent': UA },
          signal: AbortSignal.timeout(7000),
        });
        if (!res.ok) return;
        const jsonRes = await res.json();
        const d = jsonRes?.[item.steamAppId]?.data;
        if (!d) return;
        if (!item.summary && d.short_description) item.summary = String(d.short_description).trim().slice(0, 2000);
        if (!item.developer && Array.isArray(d.developers) && d.developers.length) item.developer = d.developers.slice(0, 2).join(', ');
        if (!item.publisher && Array.isArray(d.publishers) && d.publishers.length) item.publisher = d.publishers.slice(0, 2).join(', ');
        if ((!item.genres || !item.genres.length) && Array.isArray(d.genres)) item.genres = d.genres.map(g => g.description).filter(Boolean).slice(0, 5);
        if (!item.year && d.release_date?.date) {
          const ym = String(d.release_date.date).match(/\b(19[7-9]\d|20[0-4]\d)\b/);
          if (ym) item.year = ym[1];
        }
        if (!item.release && d.release_date?.date) {
          const rm = String(d.release_date.date).match(/^(?:(\d{1,2})\s+([A-Za-zÀ-ÿ]+)|([A-Za-zÀ-ÿ]+)\s+(\d{1,2})),?\s+(\d{4})$/);
          if (rm) {
            const monMap = { jan: 1, fev: 2, feb: 2, mar: 3, abr: 4, apr: 4, mai: 5, may: 5, jun: 6, jul: 7, ago: 8, aug: 8, set: 9, sep: 9, out: 10, oct: 10, nov: 11, dez: 12, dec: 12 };
            const mon = monMap[String(rm[2] || rm[3] || '').slice(0, 3).toLowerCase()];
            const day = Number(rm[1] || rm[4]);
            const yr = Number(rm[5]);
            if (mon && day >= 1 && day <= 31 && yr >= 1970) {
              item.release = `${yr}-${String(mon).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
            }
          }
        }
        if (d.metacritic?.score) {
          item.metacritic = {
            score: Number(d.metacritic.score),
            ...(d.metacritic.url ? { url: String(d.metacritic.url).split('?')[0] } : {}),
          };
        }
        if (!item.wideUrl && d.header_image) item.wideUrl = String(d.header_image).split('?')[0];
        if (!item.heroUrl && Array.isArray(d.screenshots) && d.screenshots[0]?.path_full) {
          item.heroUrl = String(d.screenshots[0].path_full).split('?')[0];
        }
        if (Array.isArray(d.screenshots) && d.screenshots.length) {
          const shotList = d.screenshots.slice(0, 6).map(s => String(s?.path_full || '').split('?')[0]).filter(Boolean);
          item.screenshotUrls = [...new Set([...(item.screenshotUrls || []), ...shotList])].slice(0, 6);
        }
      } catch {}
    })());
  }

  if ((!item.summary || !item.coverUrl) && item.wikiSite && item.wikiTitle) {
    tasks.push((async () => {
      const wp = await fetchWikipediaSummary(item.wikiSite, item.wikiTitle);
      if (wp?.summary && !item.summary) item.summary = wp.summary;
      if (wp?.coverUrl && !item.coverUrl) item.coverUrl = wp.coverUrl;
    })());
  }

  if (item.sgdbId && providers?.sgAvailable?.() && (!item.coverUrl || !item.heroUrl || (includeExtraArt && (!item.wideUrl || !item.logoUrl)))) {
    tasks.push((async () => {
      try {
        if (!item.coverUrl) {
          const grids = await providers.sg(`grids/game/${Number(item.sgdbId)}?dimensions=600x900&types=static`);
          const g = (grids || []).find(x => !x.nsfw && !x.humor && x.url);
          if (g?.url) item.coverUrl = g.url;
        }
        if (!item.heroUrl) {
          const heroes = await providers.sg(`heroes/game/${Number(item.sgdbId)}?types=static`);
          const h = (heroes || []).find(x => !x.nsfw && !x.humor && x.url);
          if (h?.url) item.heroUrl = h.url;
        }
        if (includeExtraArt && !item.logoUrl) {
          const logos = await providers.sg(`logos/game/${Number(item.sgdbId)}?types=static`);
          const l = (logos || []).find(x => !x.nsfw && !x.humor && x.url);
          if (l?.url) item.logoUrl = l.url;
        }
      } catch {}
    })());
  }

  await Promise.allSettled(tasks);

  let coverArt = '';
  const coverCandidates = [item.coverUrl, item.fallbackCoverUrl].filter(Boolean);
  for (const url of coverCandidates) {
    try {
      coverArt = await downloadReviewArt(url, dataDir, { convertImage, compressImage });
      if (coverArt) break;
    } catch {}
  }

  let heroArt = '';
  const heroCandidates = [item.heroUrl, item.fallbackCoverUrl && item.fallbackCoverUrl !== coverCandidates[0] ? item.fallbackCoverUrl : ''].filter(Boolean);
  for (const url of heroCandidates) {
    try {
      heroArt = await downloadReviewArt(url, dataDir, { convertImage, compressImage });
      if (heroArt) break;
    } catch {}
  }

  let wideArt = '';
  let logoArt = '';
  const screenshots = [];
  if (includeExtraArt) {
    const wideCandidates = [...new Set([item.wideUrl, item.fallbackCoverUrl, item.heroUrl].filter(Boolean))];
    for (const url of wideCandidates) {
      try {
        wideArt = await downloadReviewArt(url, dataDir, { convertImage, compressImage });
        if (wideArt) break;
      } catch {}
    }
    if (item.logoUrl) {
      try {
        logoArt = await downloadReviewArt(item.logoUrl, dataDir, { convertImage, compressImage });
      } catch {}
    }
    const shotUrls = [...new Set(item.screenshotUrls || [])].slice(0, 4);
    for (const url of shotUrls) {
      try {
        const imgName = await downloadReviewArt(url, dataDir, { convertImage, compressImage });
        if (imgName) screenshots.push(imgName);
      } catch {}
    }
  }

  const prefOrder = [
    /^pc\b/i, /^playstation 5$/i, /^playstation 4$/i, /^playstation 3$/i, /^playstation 2$/i, /^playstation$/i,
    /^xbox series/i, /^xbox one$/i, /^xbox 360$/i, /^xbox$/i, /^nintendo switch/i, /^browser/i,
  ];
  const pickPrimaryPlatform = list => {
    const arr = Array.isArray(list) ? list.filter(Boolean) : [];
    for (const rx of prefOrder) {
      const m = arr.find(p => rx.test(String(p).trim()));
      if (m) return m;
    }
    return arr[0] || 'PC';
  };

  return {
    title: String(item.title || '').slice(0, 200),
    platform: pickPrimaryPlatform(item.platforms),
    year: String(item.year || '').slice(0, 20),
    release: String(item.release || '').slice(0, 20),
    developer: String(item.developer || '').slice(0, 160),
    publisher: String(item.publisher || '').slice(0, 160),
    genres: (item.genres || []).slice(0, 5),
    summary: String(item.summary || '').slice(0, 2000),
    coverArt,
    heroArt,
    wideArt,
    logoArt,
    screenshots,
    metacritic: item.metacritic || null,
    hltbMain: item.hltbMain || null,
    hltbPlus: item.hltbPlus || null,
    hltbFull: item.hltbFull || null,
    hltbUrl: item.hltbUrl || '',
    source: (item.sources || []).join(' + ') || 'Busca Online',
    externalIds: {
      ...(item.steamAppId ? { steamAppId: item.steamAppId } : {}),
      ...(item.hltbId ? { hltbId: item.hltbId } : {}),
      ...(item.wikidataId ? { wikidataId: item.wikidataId } : {}),
      ...(item.igdbId ? { igdbId: item.igdbId } : {}),
      ...(item.sgdbId ? { sgdbId: item.sgdbId } : {}),
      ...(item.wikiSite ? { wikiSite: item.wikiSite } : {}),
      ...(item.wikiTitle ? { wikiTitle: item.wikiTitle } : {}),
    },
  };
}
