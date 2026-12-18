import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { atomic, json, save, digest } from './files.mjs';

const ART_FILE_RE = /^[a-f0-9]{16,64}\.(?:png|jpe?g|webp|ico)$/i;
const VALID_PLATFORMS = new Set(['pc', 'ps', 'xbox', 'nintendo', 'retro']);

export function defaultGamerProfile() {
  return {
    displayName: '',
    badge: 'Colecionador',
    bio: '',
    avatarArt: '',
    bannerArt: '',
    bannerTitle: '',
    bannerPosition: 30,
    platforms: ['pc'],
    favorites: [],
    gallery: [],
    updatedAt: '',
  };
}

export function sanitizeArtFile(name, dataDir) {
  const s = String(name || '').trim();
  if (!s) return '';
  const base = path.basename(s);
  if (base !== s || !ART_FILE_RE.test(base)) return '';
  if (dataDir && !fs.existsSync(path.join(dataDir, 'art', base))) return '';
  return base;
}

function detectImageExt(bytes) {
  if (!Buffer.isBuffer(bytes) || bytes.length < 12) throw Error('Imagem inválida ou corrompida.');
  if (bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))) {
    if (bytes.length < 24 || !bytes.readUInt32BE(16) || !bytes.readUInt32BE(20)) {
      throw Error('PNG inválido.');
    }
    return 'png';
  }
  if (bytes[0] === 255 && bytes[1] === 216) return 'jpg';
  if (bytes.subarray(0, 4).toString('ascii') === 'RIFF' && bytes.subarray(8, 12).toString('ascii') === 'WEBP') {
    return 'webp';
  }
  if (bytes.subarray(0, 4).equals(Buffer.from([0, 0, 1, 0]))) return 'ico';
  throw Error('Formato de imagem inválido. Use PNG, JPG, WEBP ou ICO.');
}

export async function importImageToArt(dataDir, filePath, { imageValidate = null, imageCompress = null } = {}) {
  const stat = fs.statSync(filePath);
  if (!stat.isFile() || stat.size > 16 * 1024 * 1024) {
    throw Error('Use uma imagem de até 16 MB.');
  }
  let bytes = fs.readFileSync(filePath);
  let ext = detectImageExt(bytes);
  if (imageValidate && ext !== 'webp') await imageValidate(bytes);
  if (imageCompress && ext === 'png') {
    try {
      const compressed = await imageCompress(bytes);
      if (Buffer.isBuffer(compressed) && compressed.length > 12) {
        bytes = compressed;
        ext = detectImageExt(bytes);
      }
    } catch {}
  }
  const name = `${digest(bytes)}.${ext}`;
  const artDir = path.join(dataDir, 'art');
  fs.mkdirSync(artDir, { recursive: true });
  atomic(path.join(artDir, name), bytes);
  return name;
}

function sanitizeFavorite(item, dataDir) {
  if (!item || typeof item !== 'object') return null;
  const kind = ['library', 'external', 'custom'].includes(item.kind) ? item.kind : 'custom';
  const refId = String(item.refId || '').trim().slice(0, 80);
  const title = String(item.title || '').trim().slice(0, 140);
  if (!title) return null;
  const platform = String(item.platform || '').trim().slice(0, 50);
  const year = String(item.year || '').trim().slice(0, 12);
  const coverArt = sanitizeArtFile(item.coverArt, dataDir);
  const rawUrl = String(item.coverUrl || '').trim().slice(0, 300);
  const coverUrl = /^https:\/\/shared\.fastly\.steamstatic\.com\/[^\s"'<>]+$/i.test(rawUrl) ? rawUrl : '';
  const id = String(item.id || `fav-${crypto.randomUUID()}`).trim().slice(0, 64);
  return { id, kind, refId, title, platform, year, coverArt, coverUrl };
}

function sanitizeGalleryItem(item, dataDir) {
  if (!item || typeof item !== 'object') return null;
  const art = sanitizeArtFile(item.art, dataDir);
  if (!art) return null;
  const caption = String(item.caption || '').trim().slice(0, 140);
  const gameTitle = String(item.gameTitle || '').trim().slice(0, 120);
  const id = String(item.id || `gal-${crypto.randomUUID()}`).trim().slice(0, 64);
  const addedAt = String(item.addedAt || new Date().toISOString()).slice(0, 40);
  return { id, art, caption, gameTitle, addedAt };
}

export function normalizeGamerProfile(raw, dataDir) {
  const base = defaultGamerProfile();
  const src = raw && typeof raw === 'object' ? raw : {};
  const displayName = String(src.displayName ?? base.displayName).trim().slice(0, 60);
  const badge = String(src.badge ?? base.badge).trim().slice(0, 32) || 'Colecionador';
  const bio = String(src.bio ?? base.bio).trim().slice(0, 220);
  const avatarArt = sanitizeArtFile(src.avatarArt, dataDir);
  const bannerArt = sanitizeArtFile(src.bannerArt, dataDir);
  const bannerTitle = bannerArt ? String(src.bannerTitle || '').trim().slice(0, 100) : '';
  const posNum = Math.round(Number(src.bannerPosition ?? base.bannerPosition));
  const bannerPosition = Number.isFinite(posNum) ? Math.max(0, Math.min(100, posNum)) : 30;
  const rawPlats = Array.isArray(src.platforms) ? src.platforms : base.platforms;
  const platforms = [...new Set(rawPlats.map(x => String(x || '').trim().toLowerCase()).filter(x => VALID_PLATFORMS.has(x)))];
  if (!platforms.length) platforms.push('pc');

  const favorites = (Array.isArray(src.favorites) ? src.favorites : [])
    .map(f => sanitizeFavorite(f, dataDir))
    .filter(Boolean)
    .slice(0, 5);

  const seenGallery = new Set();
  const gallery = [];
  for (const g of (Array.isArray(src.gallery) ? src.gallery : [])) {
    const clean = sanitizeGalleryItem(g, dataDir);
    if (!clean || seenGallery.has(clean.id)) continue;
    seenGallery.add(clean.id);
    gallery.push(clean);
    if (gallery.length >= 24) break;
  }

  return {
    displayName,
    badge,
    bio,
    avatarArt,
    bannerArt,
    bannerTitle,
    bannerPosition,
    platforms,
    favorites,
    gallery,
    updatedAt: String(src.updatedAt || '').slice(0, 40),
  };
}

export function loadGamerProfile(dataDir) {
  const file = path.join(dataDir, 'profile.json');
  const raw = json(file, null);
  return normalizeGamerProfile(raw, dataDir);
}

export function saveGamerProfile(dataDir, payload = {}) {
  const current = loadGamerProfile(dataDir);
  const merged = normalizeGamerProfile({
    ...current,
    ...(payload && typeof payload === 'object' ? payload : {}),
    updatedAt: new Date().toISOString(),
  }, dataDir);
  merged.updatedAt = new Date().toISOString();
  save(path.join(dataDir, 'profile.json'), merged);
  return merged;
}
