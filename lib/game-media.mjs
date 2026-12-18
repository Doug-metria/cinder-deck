// Trailers da Steam, Últimas Notícias & Patch Notes oficiais e Trilha Sonora (Deezer / iTunes).
// Tudo carregado sob demanda com cache local leve em JSON.
import fs from 'node:fs';
import path from 'node:path';

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36';
const TRAILER_TTL = 7 * 86400000;
const NEWS_TTL = 6 * 3600000;
const OST_TTL = 14 * 86400000;
const MEM_MAX = 60;
const memCache = new Map();

const RETRO_PROFILES = new Set([
  'nes', 'snes', 'n64', 'gb', 'gbc', 'gba', 'nds', '3ds', 'gc', 'wii', 'wiiu', 'switch',
  'ps1', 'ps2', 'psp', 'vita', 'saturn', 'dreamcast', 'genesis', 'megadrive', 'sms', 'pce',
]);

const ALLOWED_AUDIO_HOSTS = ['audio-ssl.itunes.apple.com', 'mzstatic.com', 'dzcdn.net'];
const PATCH_RE = /\b(patch|update|hotfix|changelog|release notes|patch notes|vers[ãa]o|atualiza[çc][ãa]o|v?\d+\.\d+(?:\.\d+)?)\b/i;

export function isAllowedRemoteAudioUrl(raw) {
  try {
    const u = new URL(String(raw || '').trim());
    if (u.protocol !== 'https:') return false;
    const h = u.hostname.toLowerCase();
    return ALLOWED_AUDIO_HOSTS.some(allowed => h === allowed || h.endsWith('.' + allowed));
  } catch {
    return false;
  }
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
const cacheDir = dataDir => path.join(dataDir, 'cache', 'game-media');

async function timedJson(url, opts = {}, ms = 9000) {
  const res = await fetch(url, { ...opts, signal: AbortSignal.timeout(ms) });
  if (!res.ok) return null;
  const txt = await res.text();
  if (!txt || txt.trimStart().startsWith('<')) return null;
  try { return JSON.parse(txt); } catch { return null; }
}

function setMemCache(key, val) {
  if (memCache.has(key)) memCache.delete(key);
  memCache.set(key, val);
  while (memCache.size > MEM_MAX) {
    const oldest = memCache.keys().next().value;
    memCache.delete(oldest);
  }
}

function readCache(file, ttl) {
  const hit = memCache.get(file);
  if (hit && Date.now() - hit.at < ttl) return hit.data;
  try {
    const parsed = JSON.parse(fs.readFileSync(file, 'utf8'));
    if (parsed && Date.now() - parsed.at < ttl && parsed.data) {
      setMemCache(file, parsed);
      return parsed.data;
    }
  } catch {}
  return null;
}

function writeCache(file, data) {
  if (!file) return;
  const record = { at: Date.now(), data };
  setMemCache(file, record);
  try {
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, JSON.stringify(record));
  } catch {}
}

async function resolveSteamAppId(game, steamAppId, dataDir, force = false) {
  const direct = Number(steamAppId || 0);
  if (direct > 0) return direct;
  const idFile = dataDir ? path.join(cacheDir(dataDir), `${gameKey(game)}_appid.json`) : '';
  const cached = !force && idFile ? readCache(idFile, TRAILER_TTL) : null;
  if (cached && cached.checked) return cached.appId || null;

  const title = gameTitle(game);
  if (!title) return null;
  const profile = String(game?.profile || '').toLowerCase();
  const minScore = RETRO_PROFILES.has(profile) ? 0.96 : 0.88;
  let foundId = null;
  try {
    const data = await timedJson(
      `https://store.steampowered.com/api/storesearch/?term=${encodeURIComponent(title)}&l=brazilian&cc=BR`,
      { headers: { 'User-Agent': UA, Accept: 'application/json' } }
    );
    let best = null;
    for (const it of Array.isArray(data?.items) ? data.items : []) {
      const s = titleScore(title, it?.name);
      if (s >= minScore && (!best || s > best.s)) best = { s, id: Number(it.id) };
    }
    foundId = best?.id || null;
  } catch {}
  if (idFile) writeCache(idFile, { checked: true, appId: foundId });
  return foundId;
}

const httpsOnly = u => (/^https:\/\//i.test(String(u || '').trim()) ? String(u).trim() : '');

export async function fetchGameTrailers(game, { dataDir = '', steamAppId = null, force = false } = {}) {
  const title = gameTitle(game);
  const youtubeSearchUrl = title
    ? `https://www.youtube.com/results?search_query=${encodeURIComponent(title + ' official trailer')}`
    : '';
  const appId = await resolveSteamAppId(game, steamAppId, dataDir, force);
  if (!appId) return { appId: null, items: [], youtubeSearchUrl };

  const file = dataDir ? path.join(cacheDir(dataDir), `${gameKey(game)}_trailers.json`) : '';
  if (!force && file) {
    const cached = readCache(file, TRAILER_TTL);
    if (cached && cached.appId === appId) return cached;
  }

  let items = [];
  try {
    const data = await timedJson(
      `https://store.steampowered.com/api/appdetails?appids=${Number(appId)}&filters=movies&l=brazilian`,
      { headers: { 'User-Agent': UA, Accept: 'application/json' } }
    );
    const raw = Array.isArray(data?.[String(appId)]?.data?.movies) ? data[String(appId)].data.movies : [];
    const sorted = [...raw].sort((a, b) => Number(!!b?.highlight) - Number(!!a?.highlight));
    for (const mv of sorted.slice(0, 6)) {
      const mid = Number(mv?.id || 0);
      if (!mid) continue;
      const base = `https://video.akamai.steamstatic.com/store_trailers/${mid}`;
      items.push({
        id: mid,
        name: String(mv?.name || 'Trailer'),
        thumbnail: httpsOnly(mv?.thumbnail) || `https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/${mid}/movie.293x165.jpg`,
        highlight: !!mv?.highlight,
        mp4Max: httpsOnly(mv?.mp4?.max) || `${base}/movie_max.mp4`,
        webmMax: httpsOnly(mv?.webm?.max) || `${base}/movie_max_vp9.webm`,
        mp4Sd: httpsOnly(mv?.mp4?.['480']) || `${base}/movie480.mp4`,
        webmSd: httpsOnly(mv?.webm?.['480']) || `${base}/movie480_vp9.webm`,
      });
    }
  } catch {}

  const out = { appId, items, youtubeSearchUrl };
  if (file) writeCache(file, out);
  return out;
}

function cleanSteamNewsText(raw) {
  let s = String(raw || '')
    .replace(/\{STEAM_CLAN_IMAGE\}[^\s"'<>]*/gi, ' ')
    .replace(/\[img\][\s\S]*?\[\/img\]/gi, ' ')
    .replace(/\[previewyoutube=[^\]]*\][\s\S]*?\[\/previewyoutube\]/gi, ' ')
    .replace(/\[url=[^\]]*\]([\s\S]*?)\[\/url\]/gi, '$1')
    .replace(/\[\/?(?:b|i|u|strike|code|quote|spoiler|h1|h2|h3|list|olist|table|tr|th|td|url)[^\]]*\]/gi, ' ')
    .replace(/\[\*\]/g, '• ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/\s+/g, ' ')
    .trim();
  if (s.length > 480) s = s.slice(0, 477).replace(/\s+\S*$/, '') + '…';
  return s;
}

const isMostlyNonLatin = s => {
  const txt = String(s || '');
  const nonLatin = (txt.match(/[\u0400-\u04FF\u4E00-\u9FFF\u3040-\u30FF\uAC00-\uD7AF]/g) || []).length;
  return nonLatin > Math.max(4, txt.length * 0.2);
};

export async function fetchGameNews(game, { dataDir = '', steamAppId = null, force = false } = {}) {
  const appId = await resolveSteamAppId(game, steamAppId, dataDir, force);
  if (!appId) return { appId: null, items: [] };

  const file = dataDir ? path.join(cacheDir(dataDir), `${gameKey(game)}_news.json`) : '';
  if (!force && file) {
    const cached = readCache(file, NEWS_TTL);
    if (cached && cached.appId === appId) return cached;
  }

  let items = [];
  try {
    let data = await timedJson(
      `https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=${Number(appId)}&count=8&maxlength=700&feeds=steam_community_announcements&format=json`,
      { headers: { 'User-Agent': UA, Accept: 'application/json' } }
    );
    let raw = Array.isArray(data?.appnews?.newsitems) ? data.appnews.newsitems : [];
    if (!raw.length) {
      data = await timedJson(
        `https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=${Number(appId)}&count=10&maxlength=700&format=json`,
        { headers: { 'User-Agent': UA, Accept: 'application/json' } }
      );
      raw = (Array.isArray(data?.appnews?.newsitems) ? data.appnews.newsitems : [])
        .filter(it => Number(it?.feed_type) === 1 || !isMostlyNonLatin(it?.title));
    }
    for (const it of raw.slice(0, 6)) {
      const title = String(it?.title || '').trim();
      const url = httpsOnly(it?.url);
      if (!title) continue;
      items.push({
        id: String(it?.gid || url || title),
        title,
        url,
        author: String(it?.author || '').trim(),
        feedLabel: String(it?.feedlabel || 'Steam').trim(),
        date: Number(it?.date || 0),
        isPatch: PATCH_RE.test(title),
        snippet: cleanSteamNewsText(it?.contents),
      });
    }
  } catch {}

  const out = { appId, items };
  if (file) writeCache(file, out);
  return out;
}

const OST_KW_RE = /\b(soundtrack|ost|original\s+(?:game\s+)?soundtrack|main\s+theme|score|theme)\b/i;

export async function searchGameThemes(query, { limit = 8 } = {}) {
  const q = String(query || '').trim();
  if (q.length < 2) return [];
  const baseTitle = q.replace(/\b(soundtrack|ost|theme|music)\b/gi, '').trim() || q;
  const max = Math.max(1, Math.min(16, Number(limit) || 8));

  const [dz, it] = await Promise.all([
    timedJson(`https://api.deezer.com/search?${new URLSearchParams({ q, limit: '8' })}`, { headers: { 'User-Agent': UA } }).catch(() => null),
    timedJson(`https://itunes.apple.com/search?${new URLSearchParams({ term: q, media: 'music', entity: 'song', limit: '8' })}`, { headers: { 'User-Agent': UA } }).catch(() => null),
  ]);

  const raw = [];
  for (const d of Array.isArray(dz?.data) ? dz.data : []) {
    const previewUrl = String(d?.preview || '').trim();
    if (!isAllowedRemoteAudioUrl(previewUrl)) continue;
    raw.push({
      id: `dz_${d.id}`,
      source: 'Deezer',
      title: String(d?.title || '').trim(),
      artist: String(d?.artist?.name || '').trim(),
      album: String(d?.album?.title || '').trim(),
      cover: httpsOnly(d?.album?.cover_medium || d?.album?.cover),
      previewUrl,
      duration: Number(d?.duration || 30),
    });
  }
  for (const r of Array.isArray(it?.results) ? it.results : []) {
    const previewUrl = String(r?.previewUrl || '').trim();
    if (!isAllowedRemoteAudioUrl(previewUrl)) continue;
    raw.push({
      id: `it_${r.trackId || Math.random().toString(36).slice(2, 8)}`,
      source: 'Apple Music',
      title: String(r?.trackName || '').trim(),
      artist: String(r?.artistName || '').trim(),
      album: String(r?.collectionName || '').trim(),
      cover: httpsOnly(r?.artworkUrl100),
      previewUrl,
      duration: 30,
    });
  }

  const seen = new Set();
  const scored = [];
  for (const t of raw) {
    if (!t.title) continue;
    const dedup = `${norm(t.title)}|${norm(t.artist)}`;
    if (seen.has(dedup)) continue;
    seen.add(dedup);
    let score = Math.max(titleScore(baseTitle, t.album), titleScore(baseTitle, t.title));
    if (OST_KW_RE.test(t.album) || OST_KW_RE.test(t.title)) score += 0.45;
    if (t.source === 'Apple Music') score += 0.05; // AAC preview geralmente mais nítido que MP3 128k
    scored.push({ t, score });
  }
  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, max).map(x => x.t);
}

/**
 * Busca trailers, notícias/patch notes e trilhas sugeridas sob demanda para a página do jogo.
 */
export async function fetchGameMediaBundle(game, { dataDir = '', steamAppId = null, force = false } = {}) {
  if (!game) throw Error('Jogo inválido.');
  const title = gameTitle(game);
  const ostFile = dataDir ? path.join(cacheDir(dataDir), `${gameKey(game)}_ost.json`) : '';

  const loadOst = async () => {
    if (!title) return [];
    if (!force && ostFile) {
      const cached = readCache(ostFile, OST_TTL);
      if (Array.isArray(cached)) return cached;
    }
    const list = await searchGameThemes(`${title} soundtrack`, { limit: 6 }).catch(() => []);
    if (ostFile && list.length) writeCache(ostFile, list);
    return list;
  };

  const [trailers, news, ostTracks] = await Promise.all([
    fetchGameTrailers(game, { dataDir, steamAppId, force }),
    fetchGameNews(game, { dataDir, steamAppId, force }),
    loadOst(),
  ]);

  return { ok: true, trailers, news, ostTracks };
}

export function clearGameMediaCache(game, dataDir) {
  if (!dataDir || !game) return;
  const prefix = `${gameKey(game)}_`;
  const dir = cacheDir(dataDir);
  for (const key of [...memCache.keys()]) {
    if (path.basename(key).startsWith(prefix)) memCache.delete(key);
  }
  try {
    if (!fs.existsSync(dir)) return;
    for (const name of fs.readdirSync(dir)) {
      if (name.startsWith(prefix)) fs.rmSync(path.join(dir, name), { force: true });
    }
  } catch {}
}
