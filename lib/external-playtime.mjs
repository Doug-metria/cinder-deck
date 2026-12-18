import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import {json, save} from './files.mjs';
import {installedGames, localArt, localPlaytime, ownedGames} from './steam-library.mjs';

const EXT_ART_HOSTS = new Set([
 'shared.fastly.steamstatic.com',
 'shared.steamstatic.com',
 'cdn.akamai.steamstatic.com',
 'steamcdn-a.akamaihd.net',
 'store-images.s-microsoft.com',
 'images-eds-ssl.xboxlive.com',
 'dlassets-ssl.xboxlive.com',
 'store-images.microsoft.com',
]);

// Ferramentas/utilitários comuns na Steam que não devem entrar no ranking de jogos mais jogados.
export const NON_GAME_APPIDS = new Set([
 431960, // Wallpaper Engine
 388080, // Borderless Gaming
 993090, // Lossless Scaling
 629520, // Soundpad
 1366800, // Crosshair X
 223850, // 3DMark
 1325860, // VTube Studio
 431730, // Aseprite
 966610, // FPS Monitor
 1068820, // OVR Toolkit
 250820, // SteamVR
 228980, // Steamworks Common Redistributables
 1070560, // Steam Linux Runtime
 1493710, // Proton Experimental
 1391110, // Steam Linux Runtime 2.0
 1887720, // Proton 7.0
 2348590, // Proton 8.0
 1628350, // Steam Linux Runtime 3.0
 2040700, // Crosshair V2
 367540, // Controller Companion
]);

const NON_GAME_RE = /\b(benchmark|dedicated server|sdk|soundtrack|wallpaper engine|borderless gaming|lossless scaling|redistributables?|proton|steamvr|playtest|server tool)\b/i;

export function isAllowedExtArtUrl(rawUrl) {
 try {
  const u = new URL(String(rawUrl || '').trim());
  return u.protocol === 'https:' && EXT_ART_HOSTS.has(u.hostname.toLowerCase());
 } catch {
  return false;
 }
}

function sniffImageType(buf) {
 if (!buf || buf.length < 12) return 'image/jpeg';
 if (buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4E && buf[3] === 0x47) return 'image/png';
 if (buf[0] === 0x47 && buf[1] === 0x49 && buf[2] === 0x46) return 'image/gif';
 if (buf.subarray(0, 4).toString('ascii') === 'RIFF' && buf.subarray(8, 12).toString('ascii') === 'WEBP') return 'image/webp';
 return 'image/jpeg';
}

export async function proxyExtCover({url, fallbackUrl = '', dataDir = '', fetchImpl = (...a) => fetch(...a)} = {}) {
 const MAX_COVER_BYTES = 10 * 1024 * 1024;
 const candidates = [url, fallbackUrl].filter(u => u && isAllowedExtArtUrl(u));
 if (!candidates.length) return null;
 const cacheDir = dataDir ? path.join(dataDir, 'cache', 'ext-art') : '';
 const fetchChecked = async startUrl => {
  let cur = startUrl;
  for (let hop = 0; hop <= 3; hop++) {
   if (!isAllowedExtArtUrl(cur)) return null;
   const res = await fetchImpl(cur, {redirect: 'manual', signal: AbortSignal.timeout(10000)});
   if (res.status >= 300 && res.status < 400) {
    const loc = res.headers?.get?.('location') || '';
    if (!loc) return null;
    cur = new URL(loc, cur).href;
    continue;
   }
   return res;
  }
  return null;
 };
 for (const target of candidates) {
  const hash = crypto.createHash('sha1').update(target).digest('hex');
  const binPath = cacheDir ? path.join(cacheDir, hash + '.bin') : '';
  const metaPath = cacheDir ? path.join(cacheDir, hash + '.meta') : '';
  if (binPath && fs.existsSync(binPath)) {
   try {
    const bytes = fs.readFileSync(binPath);
    if (bytes.length > 64 && bytes.length <= MAX_COVER_BYTES) {
     const contentType = fs.existsSync(metaPath) ? fs.readFileSync(metaPath, 'utf8').trim() : sniffImageType(bytes);
     return {bytes, contentType: contentType || 'image/jpeg'};
    }
   } catch {}
  }
  try {
   const res = await fetchChecked(target);
   if (!res || !res.ok) continue;
   const cl = Number(res.headers?.get?.('content-length') || 0);
   if (Number.isFinite(cl) && cl > MAX_COVER_BYTES) continue;
   let bytes;
   if (res.body && typeof res.body.getReader === 'function') {
    const reader = res.body.getReader();
    const chunks = [];
    let got = 0;
    while (true) {
     const {done, value} = await reader.read();
     if (done) break;
     got += value.length;
     if (got > MAX_COVER_BYTES) { try { await reader.cancel(); } catch {} got = -1; break; }
     chunks.push(Buffer.from(value));
    }
    if (got < 64) continue;
    bytes = Buffer.concat(chunks);
   } else {
    const arr = await res.arrayBuffer();
    bytes = Buffer.from(arr);
    if (bytes.length < 64 || bytes.length > MAX_COVER_BYTES) continue;
   }
   const hdrCt = String(res.headers?.get?.('content-type') || '').split(';')[0].trim().toLowerCase();
   const contentType = hdrCt.startsWith('image/') ? hdrCt : sniffImageType(bytes);
   if (cacheDir) {
    try {
     fs.mkdirSync(cacheDir, {recursive: true});
     fs.writeFileSync(binPath, bytes);
     fs.writeFileSync(metaPath, contentType);
    } catch {}
   }
   return {bytes, contentType};
  } catch {}
 }
 return null;
}

const extCoverProxyUrl = (primary, fallback = '') => '/api/ext-cover?url=' + encodeURIComponent(primary) + (fallback ? '&fb=' + encodeURIComponent(fallback) : '');

export async function fetchSteamExternalPlaytime({steamDir = '', account = '', steamKey = '', providers = null, dataDir = '', force = false} = {}) {
 if (!steamDir || !account) {
  return {available: false, totalGames: 0, playedGames: 0, totalSeconds: 0, items: [], error: ''};
 }
 const lp = localPlaytime(steamDir, account);
 const installed = installedGames(steamDir);
 const ownedCacheFile = dataDir ? path.join(dataDir, 'cache', `steam-owned-${account}.json`) : '';
 const cachedOwned = ownedCacheFile ? json(ownedCacheFile, null) : null;
 let owned = Array.isArray(cachedOwned?.games) ? cachedOwned.games : [];

 if (steamKey && providers && (force || !cachedOwned || Date.now() - Number(cachedOwned.at || 0) > 6 * 3600000)) {
  try {
   owned = await ownedGames(providers, {steamKey, account});
   if (ownedCacheFile) save(ownedCacheFile, {at: Date.now(), games: owned});
  } catch {}
 }

 const merged = new Map();
 const put = (appId, patch) => {
  const id = Number(appId);
  if (!Number.isInteger(id) || id <= 0 || NON_GAME_APPIDS.has(id)) return;
  const prev = merged.get(id) || {appId: id, title: '', playtime: 0, lastPlayed: 0};
  merged.set(id, {
   appId: id,
   title: patch.title || prev.title,
   playtime: Math.max(prev.playtime, Number(patch.playtime || 0)),
   lastPlayed: Math.max(prev.lastPlayed, Number(patch.lastPlayed || 0)),
  });
 };

 for (const g of owned) put(g.appId, g);
 for (const g of installed) put(g.appId, {title: g.title});
 for (const [id, v] of lp.entries()) put(id, v);

 const metaFile = dataDir ? path.join(dataDir, 'cache', 'steam-app-meta.json') : '';
 const meta = (metaFile && json(metaFile, {})) || {};

 const byPlay = [...merged.values()].filter(x => x.playtime > 0).sort((a, b) => b.playtime - a.playtime);
 const byRec = [...merged.values()].filter(x => x.lastPlayed > 0).sort((a, b) => b.lastPlayed - a.lastPlayed);
 const candIds = [...new Set([...byPlay.slice(0, 35), ...byRec.slice(0, 12)].map(x => x.appId))];
 const needMeta = candIds.filter(id => {
  const m = meta[id];
  if (!m) return true;
  if (force && Date.now() - Number(m.at || 0) > 7 * 86400000) return true;
  return false;
 });

 if (needMeta.length) {
  let idx = 0, changed = false;
  const worker = async () => {
   while (idx < needMeta.length) {
    const id = needMeta[idx++];
    try {
     const res = await fetch(`https://store.steampowered.com/api/appdetails?appids=${id}&filters=basic`, {signal: AbortSignal.timeout(8000)});
     if (res.ok) {
      const data = await res.json();
      const d = data?.[id]?.data;
      if (d?.name) {
       meta[id] = {name: String(d.name).trim(), type: String(d.type || 'game'), at: Date.now()};
       changed = true;
       continue;
      }
     }
     meta[id] = {missing: true, at: Date.now()};
     changed = true;
    } catch {}
   }
  };
  await Promise.all(Array.from({length: 3}, worker));
  if (changed && metaFile) save(metaFile, meta);
 }

 const validEntries = [];
 let totalSeconds = 0, playedGames = 0;
 for (const raw of merged.values()) {
  const m = meta[raw.appId];
  if (m?.type && m.type !== 'game') continue;
  const title = String(raw.title || m?.name || '').trim();
  if (title && NON_GAME_RE.test(title)) continue;
  const secs = Math.max(0, Math.round(raw.playtime * 60));
  if (secs > 0) {
   totalSeconds += secs;
   playedGames++;
  }
  validEntries.push({...raw, title: title || `Steam App ${raw.appId}`, seconds: secs});
 }

 const topByPlay = [...validEntries].filter(x => x.seconds > 0).sort((a, b) => b.seconds - a.seconds).slice(0, 60);
 const topByRec = [...validEntries].filter(x => x.lastPlayed > 0).sort((a, b) => b.lastPlayed - a.lastPlayed).slice(0, 10);
 const chosenMap = new Map();
 for (const x of [...topByPlay, ...topByRec]) chosenMap.set(x.appId, x);

 const items = [...chosenMap.values()].map(x => {
  const art = localArt(steamDir, account, x.appId);
  const hdrUrl = `https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/${x.appId}/header.jpg`;
  const covRemote = `https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/${x.appId}/library_600x900_2x.jpg`;
  const heroRemote = `https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/${x.appId}/library_hero.jpg`;
  return {
   id: 'steam-ext-' + x.appId,
   source: 'steam',
   sourceLabel: 'Steam',
   appId: x.appId,
   title: x.title,
   seconds: x.seconds,
   lastPlayed: x.lastPlayed > 0 ? new Date(x.lastPlayed * 1000).toISOString() : null,
   coverUrl: art.cover?.url || extCoverProxyUrl(covRemote, hdrUrl),
   heroUrl: art.hero?.url || extCoverProxyUrl(heroRemote, hdrUrl),
  };
 }).sort((a, b) => b.seconds - a.seconds);

 return {
  available: true,
  totalGames: validEntries.length,
  playedGames,
  totalSeconds,
  items,
  error: '',
 };
}

export async function fetchXboxPcPlaytime({session = null, dataDir = '', language = 'pt-BR', force = false, fetchImpl = (...a) => fetch(...a)} = {}) {
 if (!session?.xsts?.token || !session?.xsts?.xuid) {
  return {connected: false, gamertag: '', totalGames: 0, playedGames: 0, totalSeconds: 0, items: [], error: ''};
 }
 const xuid = String(session.xsts.xuid);
 const cacheFile = dataDir ? path.join(dataDir, 'cache', 'xbox-pc-playtime.json') : '';
 const cached = cacheFile ? json(cacheFile, null) : null;
 if (!force && cached && cached.xuid === xuid && Date.now() - Number(cached.at || 0) < 15 * 60000) {
  return cached.data;
 }

 const lang = {'pt-BR': 'pt-BR', en: 'en-US', es: 'es-ES', fr: 'fr-FR', de: 'de-DE'}[language] || 'en-US';
 const authHeader = 'XBL3.0 x=' + session.xsts.uhs + ';' + session.xsts.token;
 const thUrl = `https://titlehub.xboxlive.com/users/xuid(${xuid})/titles/titlehistory/decoration/achievement,detail`;
 const thRes = await fetchImpl(thUrl, {
  headers: {Authorization: authHeader, 'x-xbl-contract-version': '2', 'Accept-Language': lang, Accept: 'application/json'},
  signal: AbortSignal.timeout(20000),
 });
 if (!thRes.ok) throw Error('Xbox TitleHub respondeu HTTP ' + thRes.status + '.');
 const thData = await thRes.json();

 const pcTitles = [];
 const seen = new Set();
 for (const t of Array.isArray(thData?.titles) ? thData.titles : []) {
  const devices = (t?.devices || []).map(String);
  if (!devices.some(d => /^(pc|win32)$/i.test(d))) continue;
  if (t.type && t.type !== 'Game') continue;
  const titleId = String(t.titleId || '').trim();
  const pfn = String(t.pfn || '').trim();
  const dedupeKey = titleId || pfn.toLowerCase();
  if (!dedupeKey || !t.name || seen.has(dedupeKey)) continue;
  seen.add(dedupeKey);
  pcTitles.push(t);
 }

 const minutesMap = new Map();
 const withId = pcTitles.filter(t => /^\d+$/.test(String(t.titleId || '')));
 for (let i = 0; i < withId.length; i += 40) {
  const chunk = withId.slice(i, i + 40);
  try {
   const stRes = await fetchImpl('https://userstats.xboxlive.com/batch', {
    method: 'POST',
    headers: {
     Authorization: authHeader,
     'x-xbl-contract-version': '2',
     'Content-Type': 'application/json',
     Accept: 'application/json',
    },
    body: JSON.stringify({
     arrangebyfield: 'xuid',
     xuids: [xuid],
     stats: chunk.map(t => ({name: 'MinutesPlayed', titleid: String(t.titleId)})),
    }),
    signal: AbortSignal.timeout(20000),
   });
   if (stRes.ok) {
    const stData = await stRes.json();
    const statsList = stData?.statlistscollection?.[0]?.stats || stData?.groups?.[0]?.statlistscollection?.[0]?.stats || [];
    for (const st of statsList) {
     const tid = String(st?.titleid || '');
     const mins = Number(st?.value);
     if (tid && Number.isFinite(mins) && mins > 0) minutesMap.set(tid, mins);
    }
   }
  } catch {}
 }

 const items = pcTitles.map(t => {
  const tid = String(t.titleId || '');
  const mins = minutesMap.get(tid) || 0;
  const secs = Math.max(0, Math.round(mins * 60));
  const rawLp = t.titleHistory?.lastTimePlayed;
  const lastPlayed = rawLp && !/^0001/.test(String(rawLp)) && Number.isFinite(Date.parse(rawLp)) ? new Date(rawLp).toISOString() : null;
  const rawImg = /^https:\/\//.test(String(t.displayImage || '')) ? String(t.displayImage) : '';
  const imgUrl = rawImg ? (isAllowedExtArtUrl(rawImg) ? extCoverProxyUrl(rawImg) : rawImg) : '';
  return {
   id: 'xbox-ext-' + (tid || t.pfn),
   source: 'xbox',
   sourceLabel: 'Xbox PC',
   titleId: tid,
   pfn: String(t.pfn || ''),
   title: String(t.name || '').trim(),
   seconds: secs,
   lastPlayed,
   achievements: {
    unlocked: Number(t.achievement?.currentAchievements || 0),
    total: Number(t.achievement?.totalAchievements || 0),
   },
   coverUrl: imgUrl,
   heroUrl: imgUrl,
  };
 }).sort((a, b) => b.seconds - a.seconds || String(b.lastPlayed || '').localeCompare(String(a.lastPlayed || '')));

 const totalSeconds = items.reduce((s, it) => s + it.seconds, 0);
 const playedGames = items.filter(it => it.seconds > 0 || it.lastPlayed).length;
 const out = {
  connected: true,
  gamertag: session.gamertag || session.xsts?.gamertag || '',
  totalGames: items.length,
  playedGames,
  totalSeconds,
  items,
  error: '',
 };
 if (cacheFile) save(cacheFile, {at: Date.now(), xuid, data: out});
 return out;
}

export async function fetchExternalPlaytime({config = {}, providers = null, dataDir = '', xboxSession = null, force = false} = {}) {
 const [steam, xbox] = await Promise.all([
  fetchSteamExternalPlaytime({
   steamDir: config.steamDir || '',
   account: config.account || '',
   steamKey: config.steamKey || '',
   providers,
   dataDir,
   force,
  }).catch(e => ({available: false, totalGames: 0, playedGames: 0, totalSeconds: 0, items: [], error: e.message})),
  fetchXboxPcPlaytime({
   session: xboxSession,
   dataDir,
   language: config.language || 'pt-BR',
   force,
  }).catch(e => ({connected: !!xboxSession?.xsts?.token, gamertag: xboxSession?.gamertag || '', totalGames: 0, playedGames: 0, totalSeconds: 0, items: [], error: e.message})),
 ]);
 return {steam, xbox, at: new Date().toISOString()};
}
