// Catálogo público de troféus PlayStation (PS3, PS4, PS5, PS Vita) via PSNTrophyLeaders.
// Funciona sem precisar ter o jogo na conta PSN e sem login obrigatório.
import path from 'node:path';
import { digest, json, save } from './files.mjs';

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36';
const SEARCH_URL = 'https://psntrophyleaders.com/game/autocomplete';
const GAME_BASE = 'https://psntrophyleaders.com/game/view/';
const CACHE_TTL = 30 * 86400000;
const SLUG_RE = /^[A-Za-z0-9_.%~-]{1,180}$/;

const NAMED_ENTITIES = {
  amp: '&',
  quot: '"',
  apos: "'",
  '#39': "'",
  lt: '<',
  gt: '>',
  nbsp: ' ',
  rsquo: '’',
  lsquo: '‘',
  rdquo: '”',
  ldquo: '“',
  mdash: '—',
  ndash: '–',
  hellip: '…',
  trade: '™',
  reg: '®',
  copy: '©',
};

export function isValidCatalogSlug(slug) {
  const s = String(slug || '').trim();
  return Boolean(s && SLUG_RE.test(s) && !s.includes('..'));
}

function decodeHtml(str) {
  return String(str || '')
    .replace(/<[^>]*>/g, '')
    .replace(/&#(\d+);/g, (_, n) => {
      const cp = Number(n);
      return Number.isFinite(cp) && cp <= 0x10ffff ? String.fromCodePoint(cp) : '';
    })
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => {
      const cp = parseInt(h, 16);
      return Number.isFinite(cp) && cp <= 0x10ffff ? String.fromCodePoint(cp) : '';
    })
    .replace(/&([a-z0-9#]+);/gi, (m, k) => {
      const low = String(k).toLowerCase();
      return Object.prototype.hasOwnProperty.call(NAMED_ENTITIES, low) ? NAMED_ENTITIES[low] : m;
    })
    .replace(/\s+/g, ' ')
    .trim();
}

function platformLabel(item) {
  const slug = String(item?.sort_title || '').toLowerCase();
  if (slug.endsWith('-ps5')) return 'PS5';
  if (slug.endsWith('-ps4')) return 'PS4';
  if (slug.endsWith('-ps3')) return 'PS3';
  if (slug.endsWith('-psvita') || slug.endsWith('-vita')) return 'PS Vita';
  const p = Number(item?.platform || 0);
  if ((p & 8) || (p & 16)) return 'PS5';
  if (p & 4) return 'PS4';
  if (p & 2) return 'PS Vita';
  if (p & 1) return 'PS3';
  return 'PlayStation';
}

function deriveNpwr(id) {
  const s = String(id || '').trim();
  return /^1(\d{5})$/.test(s) ? `NPWR${s.slice(1)}_00` : '';
}

/**
 * Pesquisa jogos de PlayStation no catálogo público (sem login ou conta).
 */
export async function searchTrophyCatalog(query, { limit = 25, fetchImpl = (...a) => fetch(...a) } = {}) {
  const q = String(query || '').trim();
  if (q.length < 2) return [];
  const res = await fetchImpl(SEARCH_URL, {
    method: 'POST',
    headers: {
      'User-Agent': UA,
      'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
      'X-Requested-With': 'XMLHttpRequest',
      Referer: 'https://psntrophyleaders.com/games',
    },
    body: new URLSearchParams({ search_char: q }),
    signal: AbortSignal.timeout(12000),
  });
  if (!res.ok) throw Error(`Catálogo público respondeu HTTP ${res.status}.`);
  const txt = await res.text();
  if (!txt || txt.trimStart().startsWith('<')) {
    throw Error('O catálogo público não retornou JSON válido.');
  }
  let data = null;
  try { data = JSON.parse(txt); } catch { data = null; }
  if (!data || !Array.isArray(data.data)) return [];

  const max = Math.max(1, Math.min(50, Number(limit) || 25));
  const out = [];
  for (const it of data.data) {
    const slug = String(it?.sort_title || '').trim();
    if (!isValidCatalogSlug(slug)) continue;
    const plat = Number(it?.platinum || 0);
    const gold = Number(it?.gold || 0);
    const silver = Number(it?.silver || 0);
    const bronze = Number(it?.bronze || 0);
    const imgRaw = String(it?.image || '').trim();
    const icon = /^https:\/\/(np\.sentl\.com|psntrophyleaders\.com)\//i.test(imgRaw) ? imgRaw : '';
    out.push({
      slug,
      title: decodeHtml(it?.display_title || slug),
      platform: platformLabel(it),
      region: String(it?.region_text || '').trim(),
      icon,
      npwr: deriveNpwr(it?.id),
      platinum: plat,
      gold,
      silver,
      bronze,
      total: plat + gold + silver + bronze,
    });
    if (out.length >= max) break;
  }
  return out;
}

/**
 * Extrai a lista de troféus do HTML da página de um jogo no catálogo público.
 */
export function parseTrophyCatalogHtml(html) {
  const text = String(html || '');
  const out = [];
  const seen = new Set();
  for (const m of text.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi)) {
    const row = m[1];
    const idMatch = row.match(/id="trophytitle(\d+)"/i);
    if (!idMatch) continue;
    const id = String(idMatch[1]);
    if (seen.has(id)) continue;

    const titleRaw = row.match(/id="trophytitle\d+"[^>]*>([\s\S]*?)<\/a>/i)?.[1] || '';
    const title = decodeHtml(titleRaw);
    if (!title) continue;
    seen.add(id);

    const descRaw = row.match(/id="trophydescription\d+"[^>]*>([\s\S]*?)<\/div>/i)?.[1] || '';
    const description = decodeHtml(descRaw);
    const iconRaw = row.match(/<img\b[^>]*\bsrc="([^"]+)"[^>]*class="[^"]*trophy-image standard/i)?.[1]
      || row.match(/<img\b[^>]*class="[^"]*trophy-image standard[^"]*"[^>]*\bsrc="([^"]+)"/i)?.[1]
      || '';
    const icon = /^https:\/\/(np\.sentl\.com|psntrophyleaders\.com)\//i.test(iconRaw) ? iconRaw : '';
    const gradeRaw = row.match(/class="[^"]*\bgametitle\s+(platinum|gold|silver|bronze)\b/i)?.[1]?.toLowerCase() || '';
    const grade = { platinum: 'P', gold: 'G', silver: 'S', bronze: 'B' }[gradeRaw] || '';
    const pctStr = row.match(/class="[^"]*\bpercent_earned\b[^"]*"[^>]*>[\s\S]*?(\d+(?:\.\d+)?)%/i)?.[1]
      || row.match(/title="[^"]*?(\d+(?:\.\d+)?)%"/i)?.[1]
      || '';
    const pctNum = pctStr ? Number(pctStr) : null;
    const globalPercent = Number.isFinite(pctNum) && pctNum >= 0 && pctNum <= 100 ? pctNum : null;

    out.push({
      id,
      title,
      description,
      icon,
      lockedIcon: icon,
      grade,
      hidden: false,
      globalPercent,
      unlocked: false,
      date: null,
    });
  }
  return out;
}

/**
 * Baixa (com cache de 30 dias) os troféus completos de um jogo no catálogo público.
 */
export async function fetchTrophyCatalogList(slug, { cacheDir = '', force = false, fetchImpl = (...a) => fetch(...a) } = {}) {
  const s = String(slug || '').trim();
  if (!isValidCatalogSlug(s)) return null;
  const cacheFile = cacheDir ? path.join(cacheDir, 'trophy-catalog-' + digest(s) + '.json') : '';
  const cached = cacheFile && !force ? json(cacheFile, null) : null;
  if (cached && Date.now() - Number(cached.at || 0) < CACHE_TTL && Array.isArray(cached.achievements) && cached.achievements.length) {
    return { slug: s, achievements: cached.achievements, total: cached.achievements.length, cached: true };
  }

  const res = await fetchImpl(GAME_BASE + s, {
    headers: { 'User-Agent': UA, Accept: 'text/html' },
    signal: AbortSignal.timeout(15000),
  });
  if (!res.ok) {
    if (cached?.achievements?.length) return { slug: s, achievements: cached.achievements, total: cached.achievements.length, cached: true };
    throw Error(`Catálogo público respondeu HTTP ${res.status}.`);
  }
  const html = await res.text();
  const achievements = parseTrophyCatalogHtml(html);
  if (achievements.length && cacheFile) {
    save(cacheFile, { at: Date.now(), slug: s, achievements });
  }
  return { slug: s, achievements, total: achievements.length, cached: false };
}
