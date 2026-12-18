import path from 'node:path';
import crypto from 'node:crypto';
import { json, save } from './files.mjs';

export const DEFAULT_TIERS = [
  { id: 'S', label: 'S', subtitle: 'Obra-Prima', color: '#ef4444', items: [] },
  { id: 'A', label: 'A', subtitle: 'Excelente', color: '#f97316', items: [] },
  { id: 'B', label: 'B', subtitle: 'Muito Bom', color: '#eab308', items: [] },
  { id: 'C', label: 'C', subtitle: 'Legal', color: '#22c55e', items: [] },
  { id: 'D', label: 'D', subtitle: 'Esquecível', color: '#3b82f6', items: [] },
];

const TIER_FILE = 'tier-lists.json';
const THEMES = new Set(['ember', 'obsidian', 'gold']);
const HEX_RE = /^#[0-9a-f]{6}$/i;
const KEY_RE = /^(library|external):[a-zA-Z0-9._-]{1,120}$/;

/** Sanitizes a single Tier List payload before saving or returning. */
export function sanitizeTierList(payload = {}, existing = null) {
  const src = payload && typeof payload === 'object' ? payload : {};
  const nowIso = new Date().toISOString();

  let id = '';
  if (existing && typeof existing.id === 'string' && /^tl_[a-z0-9_-]{4,40}$/i.test(existing.id)) {
    id = existing.id;
  } else if (typeof src.id === 'string' && /^tl_[a-z0-9_-]{4,40}$/i.test(src.id.trim())) {
    id = src.id.trim();
  } else {
    id = 'tl_' + crypto.randomBytes(8).toString('hex');
  }

  const title = String(src.title || 'Minha Tier List').trim().slice(0, 80) || 'Minha Tier List';
  const theme = THEMES.has(src.theme) ? src.theme : 'ember';
  const showTitles = src.showTitles !== false;

  const rawRows = Array.isArray(src.rows) && src.rows.length ? src.rows : DEFAULT_TIERS;
  const seenKeys = new Set();
  let totalItems = 0;

  const rows = rawRows.slice(0, 10).map((r, idx) => {
    const row = r && typeof r === 'object' ? r : {};
    const rawId = String(row.id || '').trim().replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 24);
    const fallbackRow = DEFAULT_TIERS[idx % DEFAULT_TIERS.length];
    const label = String(row.label ?? fallbackRow.label ?? '?').trim().slice(0, 16) || '?';
    const subtitle = String(row.subtitle ?? '').trim().slice(0, 32);
    const rawColor = String(row.color || '').trim();
    const color = HEX_RE.test(rawColor) ? rawColor.toLowerCase() : fallbackRow.color;

    const items = [];
    if (Array.isArray(row.items)) {
      for (const k of row.items) {
        if (totalItems >= 250) break;
        const key = String(k || '').trim();
        if (!KEY_RE.test(key) || seenKeys.has(key)) continue;
        seenKeys.add(key);
        items.push(key);
        totalItems++;
      }
    }

    return {
      id: rawId || ('tier_' + idx),
      label,
      subtitle,
      color,
      items,
    };
  });

  return {
    id,
    title,
    theme,
    showTitles,
    rows,
    createdAt: typeof existing?.createdAt === 'string' && existing.createdAt ? existing.createdAt : (typeof src.createdAt === 'string' && src.createdAt ? src.createdAt : nowIso),
    updatedAt: nowIso,
  };
}

/** Loads all saved Tier Lists from dataDir/tier-lists.json. */
export function loadTierLists(dataDir) {
  const file = path.join(dataDir, TIER_FILE);
  const raw = json(file, []);
  if (!Array.isArray(raw)) return [];
  const seenIds = new Set();
  const out = [];
  for (const item of raw) {
    if (!item || typeof item !== 'object') continue;
    const clean = sanitizeTierList(item, item);
    if (seenIds.has(clean.id)) continue;
    seenIds.add(clean.id);
    out.push(clean);
    if (out.length >= 40) break;
  }
  return out;
}

/** Persists Tier Lists array cleanly to dataDir/tier-lists.json. */
export function saveTierLists(dataDir, list) {
  const arr = Array.isArray(list) ? list : [];
  const seenIds = new Set();
  const clean = [];
  for (const item of arr) {
    if (!item || typeof item !== 'object') continue;
    const s = sanitizeTierList(item, item);
    if (seenIds.has(s.id)) continue;
    seenIds.add(s.id);
    clean.push(s);
    if (clean.length >= 40) break;
  }
  save(path.join(dataDir, TIER_FILE), clean);
  return clean;
}
