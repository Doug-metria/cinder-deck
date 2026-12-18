// Backup automático de saves após fechar cada jogo (mantém até 5 versões compactadas por jogo).
// Se o usuário tiver uma pasta OneDrive ativa, também espelha nela; senão grava em Documentos\Cinder Deck - Backups de Saves.
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { safeExtractZipWin } from './zip.mjs';

const exec = promisify(execFile);

export function defaultBackupRoot() {
  const home = os.homedir();
  const oneDrive = process.env.OneDrive || process.env.OneDriveConsumer || path.join(home, 'OneDrive');
  const base = (oneDrive && fs.existsSync(oneDrive)) ? oneDrive : path.join(home, 'Documents');
  const legacy = path.join(base, 'Aguiar Launcher - Backups de Saves');
  if (fs.existsSync(legacy)) return legacy;
  return path.join(base, 'Cinder Deck - Backups de Saves');
}

// Localiza pastas de save prováveis dentro da pasta do jogo (ex.: ports como Bloodborne/The Order/TotK, ou saves locais)
// e em %APPDATA% / %LOCALAPPDATA% modificadas durante a sessão do jogo.
export function findGameSavePaths(game, sessionStartedMs = 0) {
  const found = [];
  const addIfValid = dir => {
    try {
      if (!dir || !fs.existsSync(dir)) return;
      const st = fs.statSync(dir);
      if (!st.isDirectory()) return;
      // Verifica tamanho total (só faz backup se tiver arquivos e menos de 150 MB para ser instantâneo)
      let total = 0, count = 0, newest = 0;
      const walk = (d, depth = 0) => {
        if (depth > 4 || total > 150 * 1024 * 1024) return;
        for (const e of fs.readdirSync(d, { withFileTypes: true })) {
          const full = path.join(d, e.name);
          if (e.isDirectory()) walk(full, depth + 1);
          else if (e.isFile()) {
            const s = fs.statSync(full);
            total += s.size;
            count++;
            if (s.mtimeMs > newest) newest = s.mtimeMs;
          }
        }
      };
      walk(dir, 0);
      if (count > 0 && total <= 150 * 1024 * 1024) {
        if (!sessionStartedMs || newest >= sessionStartedMs - 60000) {
          found.push(dir);
        }
      }
    } catch {}
  };

  // 1. Subpastas de save dentro da pasta raiz do jogo (comum em ports como Bloodborne, NX2navi, shadPS4, etc.)
  const root = game.gameRoot || (game.path ? path.dirname(game.path) : '');
  if (root && fs.existsSync(root)) {
    for (const sub of ['saves', 'save', 'savedata', 'user/savedata', 'user/data', 'profile', 'Profile', 'SaveGames']) {
      addIfValid(path.join(root, sub));
    }
  }

  // 2. Pastas comuns de emuladores da Steam (GSE Saves / Goldberg / RUNE) se o jogo tiver steamAppId
  const appId = String(game.steamAppId || game.metadataSteamAppId || '');
  if (appId && /^\d+$/.test(appId)) {
    const appData = process.env.APPDATA || '';
    if (appData) {
      addIfValid(path.join(appData, 'GSE Saves', appId));
      addIfValid(path.join(appData, 'Goldberg SteamEmu Saves', appId));
    }
  }

  return [...new Set(found)];
}

export async function backupGameSaves(game, { sessionStartedMs = 0, backupRoot = defaultBackupRoot() } = {}) {
  if (process.platform !== 'win32') return null;
  const dirs = findGameSavePaths(game, sessionStartedMs);
  if (!dirs.length) return null;

  const safeTitle = String(game.title || 'Jogo').replace(/[<>:"/\\|?*\x00-\x1f]/g, '_').trim().slice(0, 60) || 'Jogo';
  const gameBackupDir = path.join(backupRoot, safeTitle);
  fs.mkdirSync(gameBackupDir, { recursive: true });

  const stamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
  const zipFile = path.join(gameBackupDir, `save-${stamp}.zip`);

  const q = s => "'" + String(s).replace(/'/g, "''") + "'";
  const pathsArray = dirs.map(q).join(',');
  const psCode = `$ErrorActionPreference='Stop'; Compress-Archive -LiteralPath @(${pathsArray}) -DestinationPath ${q(zipFile)} -Force`;

  try {
    await exec('powershell.exe', [
      '-NoProfile',
      '-NonInteractive',
      '-EncodedCommand',
      Buffer.from(psCode, 'utf16le').toString('base64'),
    ], { windowsHide: true, timeout: 45000 });

    // Rotação: mantém apenas os 5 backups mais recentes por jogo
    const allZips = fs.readdirSync(gameBackupDir)
      .filter(n => /^save-.*\.zip$/i.test(n))
      .map(n => ({ name: n, full: path.join(gameBackupDir, n), mtime: fs.statSync(path.join(gameBackupDir, n)).mtimeMs }))
      .sort((a, b) => b.mtime - a.mtime);

    for (const old of allZips.slice(5)) {
      try { fs.unlinkSync(old.full); } catch {}
    }

    return { zipFile, count: allZips.slice(0, 5).length, dirs };
  } catch {
    return null;
  }
}

export function gameBackupFolder(game, backupRoot = defaultBackupRoot()) {
  const safeTitle = String(game.title || 'Jogo').replace(/[<>:"/\\|?*\x00-\x1f]/g, '_').trim().slice(0, 60) || 'Jogo';
  return path.join(backupRoot, safeTitle);
}

export function listGameBackups(game, backupRoot = defaultBackupRoot()) {
  const dir = gameBackupFolder(game, backupRoot);
  const saveDirs = findGameSavePaths(game, 0);
  if (!fs.existsSync(dir)) return { folder: dir, saveDirs, items: [] };
  const items = fs.readdirSync(dir)
    .filter(n => /^save-.*\.zip$/i.test(n))
    .map(name => {
      const full = path.join(dir, name);
      const st = fs.statSync(full);
      return { name, size: st.size, at: new Date(st.mtimeMs).toISOString(), mtime: st.mtimeMs };
    })
    .sort((a, b) => b.mtime - a.mtime);
  return { folder: dir, saveDirs, items };
}

export async function restoreGameBackup(game, zipName, backupRoot = defaultBackupRoot()) {
  if (process.platform !== 'win32') throw Error('Restauração disponível apenas no Windows.');
  if (!/^save-[\w.-]+\.zip$/i.test(String(zipName || ''))) throw Error('Arquivo de backup inválido.');
  const dir = gameBackupFolder(game, backupRoot);
  const zipFile = path.join(dir, zipName);
  if (!fs.existsSync(zipFile)) throw Error('Backup não encontrado.');
  const saveDirs = findGameSavePaths(game, 0);
  const targetParent = saveDirs.length ? path.dirname(saveDirs[0]) : (game.gameRoot || (game.path ? path.dirname(game.path) : ''));
  if (!targetParent || !fs.existsSync(targetParent)) throw Error('Pasta de destino do save não encontrada.');

  // Faz um backup de segurança antes de sobrescrever
  try { await backupGameSaves(game, { sessionStartedMs: 0, backupRoot }); } catch {}

  await safeExtractZipWin(zipFile, targetParent, { maxFiles: 4000, maxTotalBytes: 300 * 1024 * 1024 });
  return { restored: zipName, targetParent };
}
