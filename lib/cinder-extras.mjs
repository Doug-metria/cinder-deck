import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import crypto from 'node:crypto';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { atomic, json, save } from './files.mjs';
import { SECRET_FIELDS } from './secret-box.mjs';
import { safeExtractZipWin } from './zip.mjs';

const exec = promisify(execFile);
const IMG_EXT_RE = /\.(png|jpe?g|webp)$/i;
const UUID_RE = /^[a-f0-9-]{36}\.json$/i;

export function safeShotId(id) {
  return String(id || 'game').replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 80) || 'game';
}

export function manualShotsDir(dataDir, gameId) {
  return path.join(dataDir, 'screenshots', safeShotId(gameId));
}

function steamShortcut64(appId) {
  const n = Number(appId);
  if (!Number.isSafeInteger(n) || n <= 0) return null;
  try {
    return String((BigInt(n) << 32n) | 0x02000000n);
  } catch {
    return null;
  }
}

export function steamShotDirs(steamDir, account, game) {
  if (!steamDir || !account || !game) return [];
  const candidates = new Set();
  const addId = val => {
    const s = String(val || '').trim();
    if (/^\d+$/.test(s) && s !== '0') candidates.add(s);
  };
  if (game.native) {
    addId(game.appId);
    if (game.shortcut) addId(steamShortcut64(game.appId));
  } else {
    addId(game.steamAppId);
    addId(game.metadataSteamAppId);
    const bound = game.bindings?.[account];
    addId(bound);
    if (bound) addId(steamShortcut64(bound));
  }
  const found = [];
  for (const sid of candidates) {
    const dir = path.join(steamDir, 'userdata', String(account), '760', 'remote', sid, 'screenshots');
    try {
      if (fs.existsSync(dir) && fs.statSync(dir).isDirectory()) {
        found.push({ sid, dir });
      }
    } catch {}
  }
  return found;
}

function readImagesFromDir(dir, source, sid = '') {
  const out = [];
  if (!dir) return out;
  try {
    if (!fs.existsSync(dir) || !fs.statSync(dir).isDirectory()) return out;
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (!entry.isFile() || !IMG_EXT_RE.test(entry.name)) continue;
      const full = path.join(dir, entry.name);
      try {
        const st = fs.statSync(full);
        if (st.size <= 0 || st.size > 40 * 1024 * 1024) continue;
        out.push({
          name: entry.name,
          source,
          sid,
          size: st.size,
          mtimeMs: st.mtimeMs,
          at: new Date(st.mtimeMs).toISOString(),
        });
      } catch {}
    }
  } catch {}
  return out;
}

export function listGameScreenshots(game, { dataDir, steamDir = '', account = '' } = {}) {
  const manualDir = manualShotsDir(dataDir, game.id);
  const customDir = String(game.screenshotsDir || '').trim();
  const steamDirs = steamShotDirs(steamDir, account, game);

  const items = [
    ...readImagesFromDir(manualDir, 'manual'),
    ...(customDir ? readImagesFromDir(customDir, 'custom') : []),
    ...steamDirs.flatMap(s => readImagesFromDir(s.dir, 'steam', s.sid)),
  ].sort((a, b) => b.mtimeMs - a.mtimeMs);

  return {
    customDir,
    manualDir,
    steamDirs: steamDirs.map(s => s.dir),
    items: items.slice(0, 120),
    total: items.length,
  };
}

export function resolveScreenshotFile(game, { dataDir, steamDir = '', account = '', source = '', name = '', sid = '' } = {}) {
  const base = path.basename(String(name || ''));
  if (!base || base !== name || !IMG_EXT_RE.test(base)) return null;

  let dir = '';
  if (source === 'manual') {
    dir = manualShotsDir(dataDir, game.id);
  } else if (source === 'custom') {
    dir = String(game.screenshotsDir || '').trim();
  } else if (source === 'steam') {
    if (!/^\d+$/.test(String(sid || ''))) return null;
    const match = steamShotDirs(steamDir, account, game).find(s => s.sid === String(sid));
    dir = match ? match.dir : '';
  }
  if (!dir) return null;

  const resolvedDir = path.resolve(dir);
  const full = path.resolve(dir, base);
  if (path.dirname(full) !== resolvedDir) return null;
  try {
    if (!fs.existsSync(full) || !fs.statSync(full).isFile()) return null;
    return full;
  } catch {
    return null;
  }
}

export function addManualScreenshots(dataDir, gameId, filePaths = []) {
  const destDir = manualShotsDir(dataDir, gameId);
  fs.mkdirSync(destDir, { recursive: true });
  let added = 0;
  for (const src of filePaths) {
    if (!src || !IMG_EXT_RE.test(src)) continue;
    try {
      if (!fs.existsSync(src) || !fs.statSync(src).isFile()) continue;
      const ext = path.extname(src).toLowerCase();
      const rawBase = path.basename(src, path.extname(src)).replace(/[^\w.-]+/g, '_').slice(0, 60) || 'shot';
      let target = path.join(destDir, rawBase + ext);
      if (fs.existsSync(target)) {
        target = path.join(destDir, `${rawBase}-${Date.now()}-${crypto.randomBytes(2).toString('hex')}${ext}`);
      }
      fs.copyFileSync(src, target);
      added++;
    } catch {}
  }
  return { added, dir: destDir };
}

export function deleteManualScreenshot(dataDir, gameId, name) {
  const base = path.basename(String(name || ''));
  if (!base || base !== name || !IMG_EXT_RE.test(base)) throw Error('Arquivo de screenshot inválido.');
  const dir = path.resolve(manualShotsDir(dataDir, gameId));
  const full = path.resolve(dir, base);
  if (path.dirname(full) !== dir || !fs.existsSync(full)) throw Error('Screenshot não encontrada.');
  fs.unlinkSync(full);
  return { deleted: base };
}

export function defaultCaptureWatchDirs() {
  const home = os.homedir();
  const candidates = [
    path.join(home, 'Pictures', 'Screenshots'),
    path.join(home, 'Imagens', 'Capturas de tela'),
    path.join(home, 'Videos', 'Captures'),
    path.join(home, 'Vídeos', 'Capturas'),
    path.join(home, 'OneDrive', 'Pictures', 'Screenshots'),
    path.join(home, 'OneDrive', 'Imagens', 'Capturas de tela'),
  ];
  const out = [], seen = new Set();
  for (const dir of candidates) {
    const key = path.resolve(dir).toLowerCase();
    if (seen.has(key)) continue;
    try {
      if (fs.existsSync(dir) && fs.statSync(dir).isDirectory()) {
        seen.add(key);
        out.push(dir);
      }
    } catch {}
  }
  return out;
}

export function captureNewScreenshotsDuringSession(dataDir, gameId, { startedMs = 0, extraDirs = [], seenKeys = null } = {}) {
  const dirs = [], seenDirs = new Set();
  const addDir = d => {
    const clean = String(d || '').trim();
    if (!clean) return;
    const key = path.resolve(clean).toLowerCase();
    if (seenDirs.has(key)) return;
    try {
      if (fs.existsSync(clean) && fs.statSync(clean).isDirectory()) {
        seenDirs.add(key);
        dirs.push(clean);
      }
    } catch {}
  };
  for (const d of defaultCaptureWatchDirs()) addDir(d);
  for (const d of extraDirs) addDir(d);
  if (!dirs.length) return { added: 0, files: [] };

  const destDir = manualShotsDir(dataDir, gameId);
  const cutoff = Math.max(0, Number(startedMs) || 0) - 1500;
  const addedFiles = [];

  for (const dir of dirs) {
    let entries = [];
    try { entries = fs.readdirSync(dir, { withFileTypes: true }); } catch { continue; }
    for (const entry of entries) {
      if (!entry.isFile() || !IMG_EXT_RE.test(entry.name)) continue;
      const full = path.join(dir, entry.name);
      let st;
      try { st = fs.statSync(full); } catch { continue; }
      if (st.size < 1024 || st.size > 40 * 1024 * 1024) continue;
      if (st.mtimeMs < cutoff) continue;

      const key = `${full.toLowerCase()}|${st.size}|${Math.floor(st.mtimeMs)}`;
      if (seenKeys?.has(key)) continue;
      seenKeys?.add(key);

      const ext = path.extname(entry.name).toLowerCase();
      const rawBase = path.basename(entry.name, path.extname(entry.name)).replace(/[^\w.-]+/g, '_').slice(0, 48) || 'shot';
      const targetName = `auto-${Math.floor(st.mtimeMs)}-${rawBase}${ext}`;
      const target = path.join(destDir, targetName);
      if (fs.existsSync(target)) continue;

      try {
        fs.mkdirSync(destDir, { recursive: true });
        fs.copyFileSync(full, target);
        addedFiles.push(targetName);
      } catch {}
    }
  }
  return { added: addedFiles.length, files: addedFiles };
}

function localDayKey(dateInput) {
  const d = dateInput instanceof Date ? dateInput : new Date(dateInput);
  if (Number.isNaN(d.getTime())) return '';
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function collectSessionAnalytics(dataDir, games = [], account = '') {
  const byUuid = new Map();
  for (const g of games) {
    if (g?.uuid) byUuid.set(g.uuid, g);
  }

  const days = [];
  const dayMap = new Map();
  const now = new Date();
  for (let i = 13; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
    const key = localDayKey(d);
    const label = `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}`;
    const bucket = { date: key, label, seconds: 0 };
    days.push(bucket);
    dayMap.set(key, bucket);
  }

  const monthNames = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
  const months = [];
  const monthMap = new Map();
  for (let i = 5; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
    const bucket = { key, label: `${monthNames[d.getMonth()]}/${String(d.getFullYear()).slice(2)}`, seconds: 0 };
    months.push(bucket);
    monthMap.set(key, bucket);
  }

  const weekdayLabels = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
  const weekdaySeconds = weekdayLabels.map(label => ({ label, seconds: 0 }));
  const periodSeconds = [
    { key: 'dawn', label: 'Madrugada (0–5h)', icon: '🌌', seconds: 0 },
    { key: 'morning', label: 'Manhã (6–11h)', icon: '🌅', seconds: 0 },
    { key: 'afternoon', label: 'Tarde (12–17h)', icon: '☀️', seconds: 0 },
    { key: 'night', label: 'Noite (18–23h)', icon: '🌙', seconds: 0 },
  ];

  const dayTotals = {};
  const seen = new Set();
  const recent = [];
  let totalSessions = 0;
  let totalAllSeconds = 0;
  let longestSession = null;

  for (const folder of [path.join(dataDir, 'session-history'), path.join(dataDir, 'sessions')]) {
    let entries = [];
    try { entries = fs.readdirSync(folder); } catch { continue; }
    for (const name of entries) {
      if (!UUID_RE.test(name)) continue;
      if (seen.has(name)) continue;
      try {
        const rec = json(path.join(folder, name), null);
        if (!rec || !rec.startedAt || !Number.isFinite(rec.seconds) || rec.seconds < 0) continue;
        if (account && rec.account && rec.account !== account) continue;
        seen.add(name);
        const sec = Math.round(rec.seconds);
        const key = localDayKey(rec.startedAt);
        const bucket = dayMap.get(key);
        if (bucket) bucket.seconds += sec;
        if (key) dayTotals[key] = (dayTotals[key] || 0) + sec;

        const dt = new Date(rec.startedAt);
        if (!Number.isNaN(dt.getTime()) && sec > 0) {
          weekdaySeconds[dt.getDay()].seconds += sec;
          const hr = dt.getHours();
          const pIdx = hr < 6 ? 0 : hr < 12 ? 1 : hr < 18 ? 2 : 3;
          periodSeconds[pIdx].seconds += sec;
          const mKey = `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}`;
          const mBucket = monthMap.get(mKey);
          if (mBucket) mBucket.seconds += sec;
        }

        if (sec >= 60) {
          totalSessions++;
          totalAllSeconds += sec;
          const game = byUuid.get(rec.uuid);
          const item = {
            id: rec.id || name.slice(0, -5),
            gameId: game?.id || '',
            title: game?.title || 'Jogo removido ou externo',
            startedAt: rec.startedAt,
            endedAt: rec.endedAt || null,
            seconds: sec,
            running: rec.status === 'running',
          };
          recent.push(item);
          if (!longestSession || sec > longestSession.seconds) longestSession = item;
        }
      } catch {}
    }
  }

  const heatmap = [];
  for (let i = 83; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
    const key = localDayKey(d);
    const label = `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}`;
    const seconds = dayTotals[key] || 0;
    const level = seconds <= 0 ? 0 : seconds < 1800 ? 1 : seconds < 5400 ? 2 : seconds < 10800 ? 3 : 4;
    heatmap.push({ date: key, label, seconds, level });
  }

  // Sequência atual (conta a partir de hoje ou ontem se ativo) e recorde histórico
  const activeDates = Object.keys(dayTotals).filter(k => dayTotals[k] >= 60).sort();
  let bestStreak = 0, run = 0, prevMs = null;
  for (const k of activeDates) {
    const [y, m, d] = k.split('-').map(Number);
    const ms = Date.UTC(y, m - 1, d);
    run = prevMs !== null && Math.round((ms - prevMs) / 86400000) === 1 ? run + 1 : 1;
    if (run > bestStreak) bestStreak = run;
    prevMs = ms;
  }
  const todayKey = localDayKey(now);
  const yestKey = localDayKey(new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1));
  let currentStreak = 0;
  let anchorOffset = (dayTotals[todayKey] || 0) >= 60 ? 0 : (dayTotals[yestKey] || 0) >= 60 ? 1 : -1;
  if (anchorOffset >= 0) {
    for (let i = anchorOffset; ; i++) {
      const k = localDayKey(new Date(now.getFullYear(), now.getMonth(), now.getDate() - i));
      if ((dayTotals[k] || 0) >= 60) currentStreak++;
      else break;
    }
  }

  recent.sort((a, b) => String(b.startedAt).localeCompare(String(a.startedAt)));
  const total14dSeconds = days.reduce((s, d) => s + d.seconds, 0);
  const activeDays = days.filter(d => d.seconds > 0).length;
  const bestDay = days.reduce((best, d) => (d.seconds > (best?.seconds || 0) ? d : best), null);
  const avgSessionSeconds = totalSessions > 0 ? Math.round(totalAllSeconds / totalSessions) : 0;

  return {
    days,
    total14dSeconds,
    activeDays,
    bestDay: bestDay && bestDay.seconds > 0 ? bestDay : null,
    recentSessions: recent.slice(0, 15),
    dayTotals,
    heatmap,
    streak: { current: currentStreak, best: bestStreak },
    weekdaySeconds,
    periodSeconds,
    months,
    totalSessions,
    avgSessionSeconds,
    longestSession,
  };
}

export function sanitizeConfigForBackup(config = {}) {
  const safe = JSON.parse(JSON.stringify(config));
  for (const field of [...SECRET_FIELDS, 'adminToken', 'readToken', 'sessionToken', 'sgdbKey', 'igdbId', 'igdbSecret', 'raKey', 'raUser']) {
    delete safe[field];
  }
  return safe;
}

export function defaultExportFolder() {
  const home = os.homedir();
  for (const dir of [
    path.join(home, 'OneDrive', 'Desktop'),
    path.join(home, 'OneDrive', 'Área de Trabalho'),
    path.join(home, 'Desktop'),
    path.join(home, 'Documents'),
  ]) {
    try {
      if (fs.existsSync(dir) && fs.statSync(dir).isDirectory()) return dir;
    } catch {}
  }
  return home;
}

function copyDirRecursive(src, dest, maxBytes = 150 * 1024 * 1024) {
  if (!fs.existsSync(src)) return { files: 0, bytes: 0 };
  let totalFiles = 0, totalBytes = 0;
  const walk = (s, d) => {
    fs.mkdirSync(d, { recursive: true });
    for (const e of fs.readdirSync(s, { withFileTypes: true })) {
      const from = path.join(s, e.name);
      const to = path.join(d, e.name);
      if (e.isDirectory()) {
        walk(from, to);
      } else if (e.isFile()) {
        const st = fs.statSync(from);
        if (totalBytes + st.size > maxBytes) continue;
        fs.copyFileSync(from, to);
        totalFiles++;
        totalBytes += st.size;
      }
    }
  };
  walk(src, dest);
  return { files: totalFiles, bytes: totalBytes };
}

async function runPs(psCode, timeout = 90000) {
  await exec('powershell.exe', [
    '-NoProfile',
    '-NonInteractive',
    '-EncodedCommand',
    Buffer.from(psCode, 'utf16le').toString('base64'),
  ], { windowsHide: true, timeout });
}

export async function exportCinderBackup({ dataDir, config, destDir = '' } = {}) {
  if (process.platform !== 'win32') throw Error('Exportação ZIP disponível apenas no Windows.');
  const targetDir = destDir || defaultExportFolder();
  fs.mkdirSync(targetDir, { recursive: true });

  const stamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
  const fileName = `CinderDeck-Backup-${stamp}.zip`;
  const zipPath = path.join(targetDir, fileName);

  const stage = path.join(os.tmpdir(), `cinder-export-${crypto.randomBytes(6).toString('hex')}`);
  fs.mkdirSync(stage, { recursive: true });

  try {
    const coreFiles = ['games.json', 'reviews.json', 'tier-lists.json', 'profile.json', 'playtime.json', 'playtime-imported.json', 'steam-art-edits.json', 'activity.json'];
    const includedFiles = [];
    for (const f of coreFiles) {
      const src = path.join(dataDir, f);
      if (fs.existsSync(src)) {
        fs.copyFileSync(src, path.join(stage, f));
        includedFiles.push(f);
      }
    }
    save(path.join(stage, 'config-safe.json'), sanitizeConfigForBackup(config));

    const sessStats = copyDirRecursive(path.join(dataDir, 'session-history'), path.join(stage, 'session-history'), 80 * 1024 * 1024);
    const shotsStats = copyDirRecursive(path.join(dataDir, 'screenshots'), path.join(stage, 'screenshots'), 120 * 1024 * 1024);
    const artStats = copyDirRecursive(path.join(dataDir, 'art'), path.join(stage, 'art'), 120 * 1024 * 1024);

    const dbObj = json(path.join(dataDir, 'games.json'), { games: [] });
    save(path.join(stage, 'manifest.json'), {
      app: 'Cinder Deck',
      version: 1,
      exportedAt: new Date().toISOString(),
      includedFiles,
      counts: {
        games: Array.isArray(dbObj.games) ? dbObj.games.length : 0,
        sessions: sessStats.files,
        screenshots: shotsStats.files,
        artFiles: artStats.files,
      },
    });

    const q = s => "'" + String(s).replace(/'/g, "''") + "'";
    await runPs(`$ErrorActionPreference='Stop'; Compress-Archive -Path ${q(path.join(stage, '*'))} -DestinationPath ${q(zipPath)} -Force`);
    const st = fs.statSync(zipPath);
    return {
      zipPath,
      fileName,
      destDir: targetDir,
      size: st.size,
      counts: {
        games: Array.isArray(dbObj.games) ? dbObj.games.length : 0,
        sessions: sessStats.files,
        screenshots: shotsStats.files,
      },
    };
  } finally {
    try { fs.rmSync(stage, { recursive: true, force: true }); } catch {}
  }
}

export async function importCinderBackup({ dataDir, zipPath, config } = {}) {
  if (process.platform !== 'win32') throw Error('Restauração disponível apenas no Windows.');
  if (!zipPath || !/\.zip$/i.test(zipPath) || !fs.existsSync(zipPath)) {
    throw Error('Arquivo de backup (.zip) inválido ou não encontrado.');
  }

  const stage = path.join(os.tmpdir(), `cinder-import-${crypto.randomBytes(6).toString('hex')}`);
  fs.mkdirSync(stage, { recursive: true });

  try {
    await safeExtractZipWin(zipPath, stage, { maxFiles: 8000, maxTotalBytes: 600 * 1024 * 1024 });

    const gamesStage = path.join(stage, 'games.json');
    if (!fs.existsSync(gamesStage)) throw Error('Backup inválido: games.json não encontrado no arquivo.');
    const nextDb = json(gamesStage, null);
    if (!nextDb || nextDb.version !== 1 || !Array.isArray(nextDb.games)) {
      throw Error('Backup inválido ou incompatível.');
    }
    for (const g of nextDb.games) {
      if (g && typeof g === 'object' && g.launchExtras && typeof g.launchExtras === 'object') {
        g.launchExtras.helperExe = '';
        g.launchExtras.runAsAdmin = false;
      }
    }

    // Cópia de segurança antes de sobrescrever os dados atuais
    const safetyDir = path.join(dataDir, 'backups', `pre-restore-${Date.now()}`);
    fs.mkdirSync(safetyDir, { recursive: true });
    for (const f of ['games.json', 'reviews.json', 'tier-lists.json', 'profile.json', 'config.json', 'playtime.json', 'playtime-imported.json', 'steam-art-edits.json', 'activity.json']) {
      const cur = path.join(dataDir, f);
      if (fs.existsSync(cur)) fs.copyFileSync(cur, path.join(safetyDir, f));
    }

    save(path.join(dataDir, 'games.json'), nextDb);
    for (const f of ['reviews.json', 'tier-lists.json', 'profile.json', 'playtime.json', 'playtime-imported.json', 'steam-art-edits.json', 'activity.json']) {
      const src = path.join(stage, f);
      if (fs.existsSync(src)) atomic(path.join(dataDir, f), fs.readFileSync(src));
    }
    for (const dirName of ['session-history', 'screenshots', 'art']) {
      const srcDir = path.join(stage, dirName);
      if (fs.existsSync(srcDir)) copyDirRecursive(srcDir, path.join(dataDir, dirName), 200 * 1024 * 1024);
    }

    const safeCfgPath = path.join(stage, 'config-safe.json');
    if (config && fs.existsSync(safeCfgPath)) {
      const importedCfg = json(safeCfgPath, {});
      const isSafeAbsPath = v => typeof v === 'string' && v.length > 0 && v.length < 500 && !/[\r\n\0]/.test(v) && path.isAbsolute(v);
      for (const k of ['account', 'language']) {
        if (typeof importedCfg[k] === 'string' && importedCfg[k].length < 80 && !/[\r\n\0]/.test(importedCfg[k])) config[k] = importedCfg[k];
      }
      for (const k of ['discordPresence', 'startWithWindows']) {
        if (typeof importedCfg[k] === 'boolean') config[k] = importedCfg[k];
      }
      if (importedCfg.preferences && typeof importedCfg.preferences === 'object' && !Array.isArray(importedCfg.preferences)) {
        config.preferences = { ...(config.preferences || {}), ...importedCfg.preferences };
      }
      for (const k of ['steamDir', 'shortcutFolder', 'emulator']) {
        if (isSafeAbsPath(importedCfg[k])) config[k] = importedCfg[k];
      }
      if (Array.isArray(importedCfg.roots)) {
        config.roots = importedCfg.roots.filter(isSafeAbsPath).slice(0, 100);
      }
      if (importedCfg.launchers && typeof importedCfg.launchers === 'object' && !Array.isArray(importedCfg.launchers)) {
        const cleanLaunchers = {};
        for (const [pk, pv] of Object.entries(importedCfg.launchers)) {
          if (!/^[a-z0-9_-]{1,32}$/i.test(pk) || !pv || typeof pv !== 'object') continue;
          if (pv.exe && !isSafeAbsPath(pv.exe)) continue;
          cleanLaunchers[pk] = {
            ...(pv.exe ? { exe: pv.exe } : {}),
            ...(typeof pv.args === 'string' ? { args: pv.args.slice(0, 1000) } : {}),
            ...(typeof pv.core === 'string' ? { core: pv.core.slice(0, 300) } : {}),
          };
        }
        config.launchers = cleanLaunchers;
      }
    }

    return { gamesCount: nextDb.games.length, safetyDir };
  } finally {
    try { fs.rmSync(stage, { recursive: true, force: true }); } catch {}
  }
}

export function detectCloudBackupFolders() {
  const home = os.homedir();
  const rawRoots = [
    process.env.OneDrive ? { label: 'OneDrive', root: process.env.OneDrive } : null,
    { label: 'OneDrive', root: path.join(home, 'OneDrive') },
    { label: 'OneDrive Pessoal', root: path.join(home, 'OneDrive - Personal') },
    { label: 'Google Drive', root: path.join(home, 'Google Drive') },
    { label: 'Google Drive (Meu Drive)', root: path.join(home, 'Meu Drive') },
    { label: 'Google Drive (My Drive)', root: path.join(home, 'My Drive') },
    { label: 'Dropbox', root: path.join(home, 'Dropbox') },
  ].filter(Boolean);

  const out = [];
  const seen = new Set();
  for (const item of rawRoots) {
    try {
      const resolved = path.resolve(item.root);
      const key = resolved.toLowerCase();
      if (seen.has(key)) continue;
      if (fs.existsSync(resolved) && fs.statSync(resolved).isDirectory()) {
        seen.add(key);
        out.push({
          label: item.label,
          path: path.join(resolved, 'Cinder Deck Backups'),
        });
        if (out.length >= 4) break;
      }
    } catch {}
  }
  return out;
}

export function pruneOldBackups(dir, keep = 5) {
  const maxKeep = Math.max(1, Math.min(50, Math.round(Number(keep) || 5)));
  try {
    if (!dir || !fs.existsSync(dir)) return 0;
    const files = fs.readdirSync(dir)
      .filter(n => /^CinderDeck-Backup-.*\.zip$/i.test(n))
      .map(n => {
        const full = path.join(dir, n);
        try {
          const st = fs.statSync(full);
          return st.isFile() ? { full, mtimeMs: st.mtimeMs } : null;
        } catch {
          return null;
        }
      })
      .filter(Boolean)
      .sort((a, b) => b.mtimeMs - a.mtimeMs);
    let removed = 0;
    for (const old of files.slice(maxKeep)) {
      try {
        fs.unlinkSync(old.full);
        removed++;
      } catch {}
    }
    return removed;
  } catch {
    return 0;
  }
}

export async function runAutoBackup({ dataDir, config, force = false } = {}) {
  const dir = String(config?.autoBackupDir || '').trim();
  if (!dir || !path.isAbsolute(dir)) {
    return { skipped: true, reason: 'no-dir' };
  }
  const interval = String(config?.autoBackupInterval || 'off');
  if (!force) {
    if (!['daily', 'weekly'].includes(interval)) return { skipped: true, reason: 'interval' };
    const lastMs = Date.parse(String(config?.lastAutoBackupAt || '')) || 0;
    const minWait = interval === 'daily' ? 23 * 3600000 : 6.5 * 86400000;
    if (lastMs && Date.now() - lastMs < minWait) {
      return { skipped: true, reason: 'recent' };
    }
  }
  const exported = await exportCinderBackup({ dataDir, config, destDir: dir });
  const pruned = pruneOldBackups(dir, config?.autoBackupKeep || 5);
  if (config) config.lastAutoBackupAt = new Date().toISOString();
  return { ok: true, ...exported, pruned };
}
