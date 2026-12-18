import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
const GAME_TTL = 14 * 86400000;
const MANIFEST_TTL = 30 * 86400000;
const MANIFEST_URL = 'https://raw.githubusercontent.com/mtkennerly/ludusavi-manifest/master/data/manifest.yaml';

const memGameCache = new Map();
let manifestIndexCache = null;
let manifestLoadPromise = null;

const norm = s => String(s || '')
  .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .toLowerCase()
  .replace(/[™®©]/g, '')
  .replace(/[^a-z0-9]+/g, ' ')
  .trim();

function cacheKey(game, steamAppId) {
  const raw = String(steamAppId || game?.id || game?.title || 'unknown');
  return crypto.createHash('sha1').update(raw).digest('hex').slice(0, 16);
}

function unquoteYaml(s) {
  const t = String(s || '').trim();
  if (t.length >= 2 && t.startsWith('"') && t.endsWith('"')) {
    try { return JSON.parse(t); } catch { return t.slice(1, -1).replace(/\\"/g, '"').replace(/\\\\/g, '\\'); }
  }
  if (t.length >= 2 && t.startsWith("'") && t.endsWith("'")) {
    return t.slice(1, -1).replace(/''/g, "'");
  }
  return t;
}

function expandSavePath(raw) {
  let p = String(raw || '').trim();
  if (!p) return '';
  const map = [
    [/^<winAppData>/i, '%APPDATA%'],
    [/^<winLocalAppDataLow>/i, '%USERPROFILE%\\AppData\\LocalLow'],
    [/^<winLocalAppData>/i, '%LOCALAPPDATA%'],
    [/^<winDocuments>/i, '%USERPROFILE%\\Documents'],
    [/^<winPublic>/i, 'C:\\Users\\Public'],
    [/^<winProgramData>/i, '%PROGRAMDATA%'],
    [/^<winDir>/i, '%WINDIR%'],
    [/^<home>/i, '%USERPROFILE%'],
    [/^<(?:base|game)>/i, '<Pasta do Jogo>'],
    [/^<root>/i, '<Steam>'],
    [/^<storeUserId>/i, '<ID-Usuario>'],
    [/^<osUserName>/i, '%USERNAME%'],
  ];
  for (const [rx, rep] of map) p = p.replace(rx, rep);
  p = p
    .replace(/<storeUserId>/gi, '<ID-Usuario>')
    .replace(/<osUserName>/gi, '%USERNAME%')
    .replace(/\//g, '\\')
    .replace(/\\{2,}/g, '\\');
  if (p.includes('<xdg') || p.startsWith('~') || /\/(?:home|\.local|\.config|Library\/Application Support)\//i.test(raw)) {
    return '';
  }
  return p;
}

function parseLudusaviManifest(text) {
  const bySteamId = new Map();
  const byTitle = new Map();
  const lines = text.split(/\r?\n/);

  let curTitle = '';
  let steamId = 0;
  let cloudSteam = false;
  let section = '';
  let filePath = '';
  let fileTags = [];
  let fileOses = [];
  let candidates = [];

  const flushFile = () => {
    if (!filePath) return;
    const osOk = fileOses.length === 0 || fileOses.includes('windows');
    const isSave = fileTags.length === 0 || fileTags.includes('save');
    if (osOk && isSave) {
      const expanded = expandSavePath(filePath);
      if (expanded) candidates.push({ path: expanded, taggedSave: fileTags.includes('save') });
    }
    filePath = '';
    fileTags = [];
    fileOses = [];
  };

  const flushGame = () => {
    flushFile();
    if (!curTitle || (!steamId && !candidates.length && !cloudSteam)) {
      curTitle = '';
      steamId = 0;
      cloudSteam = false;
      section = '';
      candidates = [];
      return;
    }
    const preferred = candidates.some(c => c.taggedSave) ? candidates.filter(c => c.taggedSave) : candidates;
    const saves = [...new Set(preferred.map(c => c.path))].slice(0, 6);
    const entry = { title: curTitle, steamId: steamId || null, cloudSteam, saves };
    if (steamId && !bySteamId.has(steamId)) bySteamId.set(steamId, entry);
    const k = norm(curTitle);
    if (k && !byTitle.has(k)) byTitle.set(k, entry);
    curTitle = '';
    steamId = 0;
    cloudSteam = false;
    section = '';
    candidates = [];
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (!line || line === '---' || line[0] === '#') continue;

    if (line[0] !== ' ') {
      flushGame();
      if (line.endsWith(':')) curTitle = unquoteYaml(line.slice(0, -1));
      continue;
    }
    if (!curTitle) continue;

    if (line.startsWith('  ') && line[2] !== ' ') {
      flushFile();
      const t = line.trim();
      if (t === 'files:') section = 'files';
      else if (t === 'steam:') section = 'steam';
      else if (t === 'cloud:') section = 'cloud';
      else section = '';
      continue;
    }

    if (section === 'steam') {
      const m = /^\s+id:\s*(\d+)/.exec(line);
      if (m) steamId = Number(m[1]) || 0;
      continue;
    }

    if (section === 'cloud') {
      if (/^\s+steam:\s*true\b/.test(line)) cloudSteam = true;
      continue;
    }

    if (section === 'files') {
      if (line.startsWith('    ') && line[4] !== ' ' && line.trimEnd().endsWith(':')) {
        flushFile();
        filePath = unquoteYaml(line.trim().slice(0, -1));
        continue;
      }
      if (!filePath) continue;
      const tm = /^\s+- os:\s*([a-z0-9_-]+)/i.exec(line);
      if (tm) { fileOses.push(tm[1].toLowerCase()); continue; }
      const tagM = /^\s+- (save|config)\s*$/i.exec(line);
      if (tagM) { fileTags.push(tagM[1].toLowerCase()); }
    }
  }
  flushGame();
  return { bySteamId, byTitle };
}

async function getLudusaviIndex(dataDir) {
  if (manifestIndexCache) return manifestIndexCache;
  if (manifestLoadPromise) return manifestLoadPromise;
  manifestLoadPromise = (async () => {
    const cacheDir = dataDir ? path.join(dataDir, 'cache', 'pcgw') : '';
    const file = cacheDir ? path.join(cacheDir, 'ludusavi-manifest.yaml') : '';
    let yamlText = '';

    if (file) {
      try {
        const st = fs.statSync(file);
        if (st.size > 100000 && Date.now() - st.mtimeMs < MANIFEST_TTL) {
          yamlText = fs.readFileSync(file, 'utf8');
        }
      } catch {}
    }

    if (!yamlText && process.env.CINDER_PCGW_OFFLINE !== '1') {
      try {
        const r = await fetch(MANIFEST_URL, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(12000) });
        if (r.ok) {
          yamlText = await r.text();
          if (file && yamlText.length > 100000) {
            try {
              fs.mkdirSync(cacheDir, { recursive: true });
              fs.writeFileSync(file, yamlText, 'utf8');
            } catch {}
          }
        }
      } catch {}
    }

    if (!yamlText && file) {
      try { yamlText = fs.readFileSync(file, 'utf8'); } catch {}
    }

    manifestIndexCache = yamlText ? parseLudusaviManifest(yamlText) : { bySteamId: new Map(), byTitle: new Map() };
    return manifestIndexCache;
  })().finally(() => { manifestLoadPromise = null; });
  return manifestLoadPromise;
}

function isConsolePlatform(game) {
  const p = String(game?.platformName || '').toLowerCase();
  if (!p || /\bpc\b|windows|steam|store|custom/.test(p)) return false;
  return /playstation|psp|vita|xbox|nintendo|switch|wii|gamecube|snes|nes|gba|nds|3ds|sega|mega drive|dreamcast|saturn|arcade/.test(p);
}

async function searchSteamAppId(title) {
  if (!title || process.env.CINDER_PCGW_OFFLINE === '1') return null;
  try {
    const r = await fetch(`https://store.steampowered.com/api/storesearch/?term=${encodeURIComponent(title)}&l=english&cc=US`, {
      headers: { 'User-Agent': UA },
      signal: AbortSignal.timeout(5000),
    });
    if (!r.ok) return null;
    const j = await r.json();
    const want = norm(title);
    const items = Array.isArray(j?.items) ? j.items : [];
    const exact = items.find(it => norm(it.name) === want);
    if (exact?.id) return Number(exact.id) || null;
    const close = items.find(it => norm(it.name).startsWith(want) || want.startsWith(norm(it.name)));
    return close?.id ? (Number(close.id) || null) : null;
  } catch {
    return null;
  }
}

async function fetchSteamSpecs(appId) {
  if (!appId || process.env.CINDER_PCGW_OFFLINE === '1') return null;
  try {
    const r = await fetch(`https://store.steampowered.com/api/appdetails?appids=${Number(appId)}&l=english`, {
      headers: { 'User-Agent': UA },
      signal: AbortSignal.timeout(7000),
    });
    if (!r.ok) return null;
    const j = await r.json();
    const d = j?.[appId]?.data;
    if (!d) return null;
    const cats = new Set((d.categories || []).map(c => Number(c.id)));
    const text = `${d.detailed_description || ''} ${d.about_the_game || ''} ${d.short_description || ''}`;

    let controller = 'unknown';
    if (cats.has(28) || d.controller_support === 'full') controller = 'full';
    else if (cats.has(18) || d.controller_support === 'partial') controller = 'partial';

    let dualsense = 'unknown';
    if (cats.has(57) || cats.has(58) || /dualsense/i.test(text)) dualsense = 'full';
    else if (cats.has(55) || cats.has(56) || /dualshock/i.test(text)) dualsense = 'dualshock';

    const dualsenseHaptics = /adaptive trigger|haptic feedback|gatilhos adapt[aá]veis/i.test(text);
    const ultrawide = /ultrawide|21:9|32:9|super[- ]?ultrawide/i.test(text) ? 'yes' : 'unknown';
    const hdr = (cats.has(61) || /\bHDR\b|High Dynamic Range/i.test(text)) ? 'yes' : 'unknown';

    return {
      name: d.name || '',
      controller,
      steamInput: cats.has(59),
      dualsense,
      dualsenseHaptics,
      ultrawide,
      hdr,
      steamCloud: cats.has(23),
    };
  } catch {
    return null;
  }
}

async function fetchPcgwCargo(appId, title) {
  if (process.env.CINDER_PCGW_OFFLINE === '1') return null;
  try {
    const fields = [
      'Infobox_game._pageName=Page',
      'Input.Controller_support=Controller',
      'Input.Full_controller_support=FullController',
      'Input.PlayStation_controllers=PSControllers',
      'Input.DualSense_haptic_feedback=DualSenseHaptics',
      'Input.DualSense_adaptive_trigger=DualSenseTriggers',
      'Video.Ultrawide_screen=Ultrawide',
      'Video.High_frame_rate=HighFPS',
      'Video.HDR=HDR',
    ].join(',');
    const where = appId
      ? `Infobox_game.Steam_AppID HOLDS '${Number(appId)}'`
      : `Infobox_game._pageName="${String(title || '').replace(/"/g, '\\"')}"`;
    const q = new URLSearchParams({
      action: 'cargoquery',
      format: 'json',
      tables: 'Infobox_game,Input,Video',
      join_on: 'Infobox_game._pageID=Input._pageID,Infobox_game._pageID=Video._pageID',
      fields,
      where,
      limit: '1',
    });
    const r = await fetch(`https://www.pcgamingwiki.com/w/api.php?${q}`, {
      headers: { 'User-Agent': 'CinderDeck/4.0', Accept: 'application/json' },
      signal: AbortSignal.timeout(4000),
    });
    const ct = String(r.headers.get('content-type') || '');
    if (!r.ok || !ct.includes('json')) return null;
    const j = await r.json();
    const row = j?.cargoquery?.[0]?.title;
    if (!row?.Page) return null;
    const yn = v => /^true$/i.test(String(v || '')) ? 'yes' : /^false$/i.test(String(v || '')) ? 'no' : 'unknown';
    return {
      wikiUrl: `https://www.pcgamingwiki.com/wiki/${encodeURIComponent(String(row.Page).replace(/ /g, '_'))}`,
      controller: yn(row.FullController) === 'yes' ? 'full' : (yn(row.Controller) === 'yes' ? 'partial' : 'unknown'),
      dualsense: yn(row.DualSenseHaptics) === 'yes' || yn(row.DualSenseTriggers) === 'yes'
        ? 'full'
        : (/dualsense/i.test(String(row.PSControllers || '')) ? 'full' : (/dualshock/i.test(String(row.PSControllers || '')) ? 'dualshock' : 'unknown')),
      dualsenseHaptics: yn(row.DualSenseHaptics) === 'yes' || yn(row.DualSenseTriggers) === 'yes',
      ultrawide: yn(row.Ultrawide),
      hdr: yn(row.HDR),
      highFps: yn(row.HighFPS),
    };
  } catch {
    return null;
  }
}

function buildQuickLinks(game, resolvedSteamId, wikiUrl) {
  const title = String(game?.title || '').trim();
  const q = encodeURIComponent(title);
  const plat = String(game?.platformName || '').toLowerCase();

  const pcgw = wikiUrl
    || (resolvedSteamId ? `https://www.pcgamingwiki.com/api/appid.php?appid=${resolvedSteamId}` : `https://www.pcgamingwiki.com/w/index.php?search=${q}`);
  const nexus = `https://www.nexusmods.com/games?keyword=${q}`;
  const steamdb = resolvedSteamId
    ? `https://steamdb.info/app/${resolvedSteamId}/`
    : `https://steamdb.info/search/?a=all&q=${q}`;

  let guide100 = `https://www.trueachievements.com/searchresults.aspx?search=${q}`;
  if (/playstation|psp|vita|\bps[1-5]/i.test(plat)) {
    guide100 = `https://psnprofiles.com/search/games?q=${q}`;
  } else if (/xbox/i.test(plat)) {
    guide100 = `https://www.trueachievements.com/searchresults.aspx?search=${q}`;
  } else if (resolvedSteamId) {
    guide100 = `https://steamcommunity.com/app/${resolvedSteamId}/guides/?searchText=100%25`;
  }

  return [
    { id: 'pcgw', label: 'PCGamingWiki', url: pcgw },
    { id: 'nexus', label: 'Nexus Mods', url: nexus },
    { id: 'steamdb', label: 'SteamDB', url: steamdb },
    { id: 'guide100', label: 'Guia 100%', url: guide100 },
  ];
}

export async function fetchGamePcgw(game, { dataDir, steamAppId, force = false } = {}) {
  const title = String(game?.title || '').trim();
  const consoleOnly = isConsolePlatform(game);
  let resolvedSteamId = Number(steamAppId || game?.steamAppId || game?.steamLink?.appId || game?.achievementSettings?.steamAppId || 0) || null;
  if (!resolvedSteamId && game?.native && !game?.shortcut && Number(game?.appId) > 0) {
    resolvedSteamId = Number(game.appId);
  }

  const key = cacheKey(game, resolvedSteamId);
  const cacheDir = dataDir ? path.join(dataDir, 'cache', 'pcgw') : '';
  const cacheFile = cacheDir ? path.join(cacheDir, `${key}.json`) : '';

  if (!force) {
    const mem = memGameCache.get(key);
    if (mem && Date.now() - mem.at < GAME_TTL) return mem.data;
    if (cacheFile) {
      try {
        const parsed = JSON.parse(fs.readFileSync(cacheFile, 'utf8'));
        if (parsed?.ok && parsed.fetchedAt && Date.now() - Date.parse(parsed.fetchedAt) < GAME_TTL) {
          memGameCache.set(key, { at: Date.now(), data: parsed });
          return parsed;
        }
      } catch {}
    }
  }

  const ludoIndex = !consoleOnly ? await getLudusaviIndex(dataDir) : null;
  let ludoEntry = null;
  if (ludoIndex) {
    if (resolvedSteamId) ludoEntry = ludoIndex.bySteamId.get(resolvedSteamId) || null;
    if (!ludoEntry && title) ludoEntry = ludoIndex.byTitle.get(norm(title)) || null;
    if (!resolvedSteamId && ludoEntry?.steamId) resolvedSteamId = Number(ludoEntry.steamId) || null;
  }

  if (!resolvedSteamId && !consoleOnly && title) {
    resolvedSteamId = await searchSteamAppId(title);
    if (resolvedSteamId && ludoIndex && !ludoEntry) {
      ludoEntry = ludoIndex.bySteamId.get(resolvedSteamId) || null;
    }
  }

  const [steamSpecs, cargoSpecs] = await Promise.all([
    resolvedSteamId ? fetchSteamSpecs(resolvedSteamId) : Promise.resolve(null),
    !consoleOnly ? fetchPcgwCargo(resolvedSteamId, title) : Promise.resolve(null),
  ]);

  const wikiUrl = cargoSpecs?.wikiUrl || (resolvedSteamId ? `https://www.pcgamingwiki.com/api/appid.php?appid=${resolvedSteamId}` : '');
  const specs = {
    controller: cargoSpecs?.controller !== 'unknown' && cargoSpecs?.controller ? cargoSpecs.controller : (steamSpecs?.controller || 'unknown'),
    steamInput: Boolean(steamSpecs?.steamInput),
    dualsense: cargoSpecs?.dualsense !== 'unknown' && cargoSpecs?.dualsense ? cargoSpecs.dualsense : (steamSpecs?.dualsense || 'unknown'),
    dualsenseHaptics: Boolean(cargoSpecs?.dualsenseHaptics || steamSpecs?.dualsenseHaptics),
    ultrawide: cargoSpecs?.ultrawide && cargoSpecs.ultrawide !== 'unknown' ? cargoSpecs.ultrawide : (steamSpecs?.ultrawide || 'unknown'),
    hdr: cargoSpecs?.hdr && cargoSpecs.hdr !== 'unknown' ? cargoSpecs.hdr : (steamSpecs?.hdr || 'unknown'),
    highFps: cargoSpecs?.highFps || 'unknown',
    steamCloud: Boolean(steamSpecs?.steamCloud || ludoEntry?.cloudSteam),
  };

  const sources = [];
  if (cargoSpecs) sources.push('PCGamingWiki');
  if (ludoEntry?.saves?.length) sources.push('PCGamingWiki (Saves)');
  if (steamSpecs) sources.push('Steam');

  const result = {
    ok: true,
    found: Boolean(steamSpecs || cargoSpecs || ludoEntry),
    steamAppId: resolvedSteamId,
    wikiUrl,
    sources,
    specs,
    savePaths: ludoEntry?.saves || [],
    quickLinks: buildQuickLinks(game, resolvedSteamId, wikiUrl),
    fetchedAt: new Date().toISOString(),
  };

  memGameCache.set(key, { at: Date.now(), data: result });
  if (cacheFile) {
    try {
      fs.mkdirSync(cacheDir, { recursive: true });
      fs.writeFileSync(cacheFile, JSON.stringify(result), 'utf8');
    } catch {}
  }
  return result;
}
