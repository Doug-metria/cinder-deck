import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
const CACHE_TTL = 14 * 86400000;
const MAX_FAST_HASH_BYTES = 64 * 1024 * 1024;
const MAX_PATCH_BYTES = 32 * 1024 * 1024;
const MAX_ROM_PATCH_BYTES = 128 * 1024 * 1024;
const memCache = new Map();

const CRC_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
    t[i] = c >>> 0;
  }
  return t;
})();

export function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return ((c ^ 0xffffffff) >>> 0);
}

export function hexCrc(n) {
  return (Number(n) >>> 0).toString(16).toUpperCase().padStart(8, '0');
}

export function isConsoleRomGame(game) {
  if (!game || game.native) return false;
  const prof = String(game.profile || '').toLowerCase();
  if (prof && !['pc', 'store', 'custom'].includes(prof)) return true;
  const p = String(game.platformName || '').toLowerCase();
  if (!p || /\bpc\b|windows|steam/.test(p)) return false;
  return /playstation|psp|vita|xbox|nintendo|switch|wii|gamecube|snes|nes|gba|nds|3ds|sega|mega drive|genesis|dreamcast|saturn|game boy|n64|arcade/.test(p);
}

export function inspectRomHash(filePath) {
  try {
    if (!filePath || !fs.existsSync(filePath)) return null;
    const st = fs.statSync(filePath);
    if (!st.isFile()) return null;
    if (st.size > MAX_FAST_HASH_BYTES) {
      return { size: st.size, tooLargeForFastHash: true, crc32: null, sha1: null };
    }
    const buf = fs.readFileSync(filePath);
    return {
      size: st.size,
      tooLargeForFastHash: false,
      crc32: hexCrc(crc32(buf)),
      sha1: crypto.createHash('sha1').update(buf).digest('hex').toUpperCase(),
    };
  } catch {
    return null;
  }
}

export function extractPatchFromZip(zipBuf) {
  if (!Buffer.isBuffer(zipBuf) || zipBuf.length < 22) throw Error('Arquivo ZIP inválido.');
  let eocd = -1;
  const minPos = Math.max(0, zipBuf.length - 65557);
  for (let i = zipBuf.length - 22; i >= minPos; i--) {
    if (zipBuf.readUInt32LE(i) === 0x06054b50) { eocd = i; break; }
  }
  if (eocd < 0) throw Error('Cabeçalho ZIP não encontrado.');
  const cdOffset = zipBuf.readUInt32LE(eocd + 16);
  const cdCount = zipBuf.readUInt16LE(eocd + 10);

  const candidates = [];
  let pos = cdOffset;
  for (let i = 0; i < cdCount && pos + 46 <= zipBuf.length; i++) {
    if (zipBuf.readUInt32LE(pos) !== 0x02014b50) break;
    const method = zipBuf.readUInt16LE(pos + 10);
    const compSize = zipBuf.readUInt32LE(pos + 20);
    const uncompSize = zipBuf.readUInt32LE(pos + 24);
    const nameLen = zipBuf.readUInt16LE(pos + 28);
    const extraLen = zipBuf.readUInt16LE(pos + 30);
    const commLen = zipBuf.readUInt16LE(pos + 32);
    const localOff = zipBuf.readUInt32LE(pos + 42);
    const name = zipBuf.subarray(pos + 46, pos + 46 + nameLen).toString('utf8');
    pos += 46 + nameLen + extraLen + commLen;
    if (name.endsWith('/')) continue;
    const ext = path.extname(name).toLowerCase();
    if (!['.bps', '.ips', '.ups', '.xdelta', '.xdelta3', '.vcdiff'].includes(ext)) continue;
    if (uncompSize > MAX_PATCH_BYTES) continue;
    const rank = (ext === '.bps' ? 40 : ext === '.ips' ? 30 : ext === '.xdelta' || ext === '.xdelta3' ? 20 : 10)
      + (/pt[-_ ]?br|trad|portugu/i.test(name) ? 5 : 0);
    candidates.push({ name, ext, method, compSize, uncompSize, localOff, rank });
  }

  if (!candidates.length) {
    throw Error('Nenhum arquivo de patch (.bps, .ips, .xdelta) foi encontrado dentro do .zip.');
  }
  candidates.sort((a, b) => b.rank - a.rank);
  const pick = candidates[0];
  if (pick.localOff + 30 > zipBuf.length || zipBuf.readUInt32LE(pick.localOff) !== 0x04034b50) {
    throw Error('Entrada ZIP corrompida.');
  }
  const lNameLen = zipBuf.readUInt16LE(pick.localOff + 26);
  const lExtraLen = zipBuf.readUInt16LE(pick.localOff + 28);
  const dataStart = pick.localOff + 30 + lNameLen + lExtraLen;
  const raw = zipBuf.subarray(dataStart, dataStart + pick.compSize);
  let data;
  if (pick.method === 0) data = Buffer.from(raw);
  else if (pick.method === 8) data = zlib.inflateRawSync(raw);
  else throw Error(`Método de compressão ZIP (${pick.method}) não suportado. Extraia o .bps/.ips antes.`);
  return { name: path.basename(pick.name), ext: pick.ext, data };
}

export function applyIpsPatch(romBuf, patchBuf) {
  const sig = patchBuf.subarray(0, 5).toString('ascii');
  const is32 = sig === 'IPS32';
  if (sig !== 'PATCH' && !is32) throw Error('Arquivo IPS inválido (cabeçalho ausente).');

  let pos = 5;
  const eofSig = is32 ? 'EEOF' : 'EOF';
  const eofLen = is32 ? 4 : 3;
  const records = [];
  let maxLen = romBuf.length;

  while (pos + eofLen <= patchBuf.length) {
    if (patchBuf.subarray(pos, pos + eofLen).toString('ascii') === eofSig) {
      pos += eofLen;
      break;
    }
    const offset = is32
      ? patchBuf.readUInt32BE(pos)
      : (patchBuf[pos] << 16) | (patchBuf[pos + 1] << 8) | patchBuf[pos + 2];
    pos += is32 ? 4 : 3;
    if (pos + 2 > patchBuf.length) throw Error('Patch IPS truncado.');
    const size = patchBuf.readUInt16BE(pos);
    pos += 2;
    if (size === 0) {
      if (pos + 3 > patchBuf.length) throw Error('Registro RLE IPS truncado.');
      const rleLen = patchBuf.readUInt16BE(pos);
      const val = patchBuf[pos + 2];
      pos += 3;
      records.push({ offset, rleLen, val });
      if (offset + rleLen > maxLen) maxLen = offset + rleLen;
    } else {
      if (pos + size > patchBuf.length) throw Error('Dados do patch IPS truncados.');
      const chunk = patchBuf.subarray(pos, pos + size);
      pos += size;
      records.push({ offset, chunk });
      if (offset + size > maxLen) maxLen = offset + size;
    }
  }

  let targetLen = maxLen;
  if (!is32 && pos + 3 === patchBuf.length) {
    targetLen = (patchBuf[pos] << 16) | (patchBuf[pos + 1] << 8) | patchBuf[pos + 2];
  }
  if (targetLen > MAX_ROM_PATCH_BYTES) throw Error('ROM resultante excede o limite de segurança (128 MB).');

  const out = Buffer.alloc(targetLen);
  romBuf.copy(out, 0, 0, Math.min(romBuf.length, targetLen));
  for (const r of records) {
    if (r.chunk) {
      r.chunk.copy(out, r.offset, 0, Math.min(r.chunk.length, Math.max(0, targetLen - r.offset)));
    } else {
      out.fill(r.val, r.offset, Math.min(targetLen, r.offset + r.rleLen));
    }
  }
  return { output: out, expectedSourceCrc32: null };
}

export function applyBpsPatch(romBuf, patchBuf, { forceHash = false } = {}) {
  if (patchBuf.length < 16 || patchBuf.subarray(0, 4).toString('ascii') !== 'BPS1') {
    throw Error('Arquivo BPS inválido (cabeçalho BPS1 ausente).');
  }
  const footerStart = patchBuf.length - 12;
  const expectedSourceCrc = patchBuf.readUInt32LE(footerStart);
  const expectedTargetCrc = patchBuf.readUInt32LE(footerStart + 4);
  const expectedPatchCrc = patchBuf.readUInt32LE(footerStart + 8);

  const actualPatchCrc = crc32(patchBuf.subarray(0, patchBuf.length - 4));
  if (actualPatchCrc !== expectedPatchCrc) {
    throw Error('O arquivo de patch .bps está corrompido (CRC32 interno não confere).');
  }

  const actualSourceCrc = crc32(romBuf);
  if (!forceHash && actualSourceCrc !== expectedSourceCrc) {
    throw Error(`A ROM não corresponde ao patch .bps (CRC32 da sua ROM: ${hexCrc(actualSourceCrc)} · esperado pelo patch: ${hexCrc(expectedSourceCrc)}). Verifique se é a revisão correta (ex.: USA v1.0).`);
  }

  let pos = 4;
  const readNum = () => {
    let data = 0, shift = 1;
    while (pos < footerStart) {
      const x = patchBuf[pos++];
      data += (x & 0x7f) * shift;
      if (x & 0x80) break;
      shift <<= 7;
      data += shift;
    }
    return data;
  };

  const sourceSize = readNum();
  const targetSize = readNum();
  const metaSize = readNum();
  pos += metaSize;

  if (!forceHash && sourceSize !== romBuf.length) {
    throw Error(`Tamanho da ROM (${romBuf.length} bytes) difere do esperado pelo patch (${sourceSize} bytes).`);
  }
  if (targetSize <= 0 || targetSize > MAX_ROM_PATCH_BYTES) {
    throw Error('Tamanho final do patch BPS fora do limite suportado (128 MB).');
  }

  const out = Buffer.alloc(targetSize);
  let outOff = 0;
  let srcRel = 0;
  let dstRel = 0;

  while (pos < footerStart && outOff < targetSize) {
    const data = readNum();
    const cmd = data & 3;
    const len = (data >>> 2) + 1;

    if (cmd === 0) {
      // SourceRead
      for (let i = 0; i < len && outOff < targetSize; i++) {
        out[outOff] = outOff < romBuf.length ? romBuf[outOff] : 0;
        outOff++;
      }
    } else if (cmd === 1) {
      // TargetRead
      for (let i = 0; i < len && outOff < targetSize; i++) {
        out[outOff++] = pos < footerStart ? patchBuf[pos++] : 0;
      }
    } else if (cmd === 2) {
      // SourceCopy
      const rel = readNum();
      srcRel += (rel & 1 ? -1 : 1) * (rel >>> 1);
      for (let i = 0; i < len && outOff < targetSize; i++) {
        out[outOff++] = (srcRel >= 0 && srcRel < romBuf.length) ? romBuf[srcRel] : 0;
        srcRel++;
      }
    } else {
      // TargetCopy
      const rel = readNum();
      dstRel += (rel & 1 ? -1 : 1) * (rel >>> 1);
      for (let i = 0; i < len && outOff < targetSize; i++) {
        out[outOff++] = (dstRel >= 0 && dstRel < outOff) ? out[dstRel] : 0;
        dstRel++;
      }
    }
  }

  const actualTargetCrc = crc32(out);
  if (!forceHash && actualTargetCrc !== expectedTargetCrc) {
    throw Error(`Validação final do patch BPS falhou (CRC32 gerado ${hexCrc(actualTargetCrc)} ≠ esperado ${hexCrc(expectedTargetCrc)}).`);
  }
  return { output: out, expectedSourceCrc32: hexCrc(expectedSourceCrc) };
}

export function buildTranslationLinks(game) {
  const cleanTitle = String(game?.title || '')
    .replace(/\s*\([^)]*\)\s*/g, ' ')
    .replace(/\s*\[[^\]]*\]\s*/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const q = encodeURIComponent(cleanTitle || String(game?.title || ''));
  const rom = isConsoleRomGame(game);

  if (rom) {
    return [
      { id: 'pobre', label: 'PO.B.R.E. (Romhackers)', url: `https://www.romhackers.org/?s=${q}` },
      { id: 'central', label: 'Central de Traduções', url: `https://centraldetraducoes.net.br/?s=${q}` },
      { id: 'romhacking', label: 'ROMhacking (PT-BR)', url: `https://www.romhacking.net/?page=translations&languageid=10&title=${q}` },
      { id: 'github', label: 'GitHub (Patches PT-BR)', url: `https://github.com/search?q=${encodeURIComponent(cleanTitle + ' traducao pt-br')}&type=repositories` },
    ];
  }

  return [
    { id: 'central', label: 'Central de Traduções', url: `https://centraldetraducoes.net.br/?s=${q}` },
    { id: 'tribo', label: 'Tribo Gamer', url: `https://tribogamer.com/busca/?q=${q}` },
    { id: 'nexus', label: 'Nexus Mods', url: `https://www.nexusmods.com/games?keyword=${q}` },
    { id: 'github', label: 'GitHub (Traduções)', url: `https://github.com/search?q=${encodeURIComponent(cleanTitle + ' traducao pt-br')}&type=repositories` },
  ];
}

async function fetchSteamLanguageInfo(steamAppId) {
  if (!steamAppId || process.env.CINDER_PCGW_OFFLINE === '1') return null;
  try {
    const r = await fetch(`https://store.steampowered.com/api/appdetails?appids=${Number(steamAppId)}&l=english&filters=basic,supported_languages`, {
      headers: { 'User-Agent': UA },
      signal: AbortSignal.timeout(7000),
    });
    if (!r.ok) return null;
    const j = await r.json();
    const raw = String(j?.[steamAppId]?.data?.supported_languages || '');
    if (!raw) return null;
    const hasPtBr = /Portuguese\s*-\s*Brazil/i.test(raw);
    const hasAudioPtBr = /Portuguese\s*-\s*Brazil\s*<strong>\s*\*\s*<\/strong>/i.test(raw);
    const hasPtPt = /Portuguese\s*-\s*Portugal/i.test(raw) || (!hasPtBr && /\bPortuguese\b/i.test(raw));
    return { hasOfficialPtBr: hasPtBr, hasAudioPtBr, hasPtPt, source: 'Steam' };
  } catch {
    return null;
  }
}

export async function detectPtBrSupport(game, { dataDir, steamAppId, force = false } = {}) {
  const rom = isConsoleRomGame(game);
  let resolvedSteamId = Number(steamAppId || game?.steamAppId || game?.steamLink?.appId || game?.achievementSettings?.steamAppId || 0) || null;
  if (!resolvedSteamId && game?.native && !game?.shortcut && Number(game?.appId) > 0) {
    resolvedSteamId = Number(game.appId);
  }

  const key = crypto.createHash('sha1').update(`${game?.id || game?.title}:${resolvedSteamId || ''}:${game?.path || ''}`).digest('hex').slice(0, 16);
  const cacheDir = dataDir ? path.join(dataDir, 'cache', 'ptbr') : '';
  const cacheFile = cacheDir ? path.join(cacheDir, `${key}.json`) : '';

  let langInfo = null;
  if (!rom && resolvedSteamId) {
    if (!force) {
      const mem = memCache.get(key);
      if (mem && Date.now() - mem.at < CACHE_TTL) langInfo = mem.data;
      else if (cacheFile) {
        try {
          const parsed = JSON.parse(fs.readFileSync(cacheFile, 'utf8'));
          if (parsed?.fetchedAt && Date.now() - Date.parse(parsed.fetchedAt) < CACHE_TTL) {
            langInfo = parsed;
            memCache.set(key, { at: Date.now(), data: parsed });
          }
        } catch {}
      }
    }
    if (!langInfo) {
      const fetched = await fetchSteamLanguageInfo(resolvedSteamId);
      if (fetched) {
        langInfo = { ...fetched, fetchedAt: new Date().toISOString() };
        memCache.set(key, { at: Date.now(), data: langInfo });
        if (cacheFile) {
          try {
            fs.mkdirSync(cacheDir, { recursive: true });
            fs.writeFileSync(cacheFile, JSON.stringify(langInfo), 'utf8');
          } catch {}
        }
      }
    }
  }

  const nameBlob = [game?.title, game?.fileTitle, path.basename(String(game?.path || ''))].filter(Boolean).join(' ');
  const langsArr = Array.isArray(game?.languages) ? game.languages.map(x => String(x || '').toLowerCase()) : [];
  const regionsArr = Array.isArray(game?.region) ? game.region.map(x => String(x || '').toLowerCase()) : [];

  const fanPatchedByName = /[\[(]\s*(pt[-_ ]?br|traduzido|tradu[cç][aã]o|br)\s*[\])]/i.test(nameBlob);
  const officialRomPt = langsArr.some(l => l === 'pt' || l === 'pt-br' || l.includes('portug'))
    || regionsArr.some(r => r === 'brazil' || r === 'br')
    || /\((?:brazil|br)\)/i.test(nameBlob)
    || /\([^)]*\bpt\b[^)]*\)/i.test(nameBlob);

  let hasOfficialPtBr = false;
  let hasAudioPtBr = false;
  let hasPtPt = false;
  let source = rom ? 'ROM / Região' : 'Indeterminado';

  if (langInfo) {
    hasOfficialPtBr = !!langInfo.hasOfficialPtBr;
    hasAudioPtBr = !!langInfo.hasAudioPtBr;
    hasPtPt = !!langInfo.hasPtPt;
    source = langInfo.source || 'Steam';
  } else if (rom) {
    hasOfficialPtBr = officialRomPt && !fanPatchedByName;
  }

  const applied = game?.translationPtBr || null;
  const fanPatched = Boolean(applied || fanPatchedByName);
  const romHash = rom && !game?.demo && game?.path ? inspectRomHash(game.path) : null;
  const canPatchRom = Boolean(rom && !game?.demo && game?.path && fs.existsSync(game.path));
  const hasRa = Boolean(game?.raId || (rom && !['ps3', 'vita3k', 'shadps4', 'switch', 'wiiu'].includes(String(game?.profile || ''))));

  return {
    ok: true,
    isRom: rom,
    hasOfficialPtBr,
    hasAudioPtBr,
    hasPtPt,
    fanPatched,
    source,
    canPatchRom,
    hasRa,
    romHash,
    applied,
    searchLinks: buildTranslationLinks(game),
  };
}

export function applyRomTranslationPatch(game, { patchPath, mode = 'copy', forceHash = false } = {}) {
  if (!game || game.native || game.demo) throw Error('A aplicação automática de patch está disponível apenas para ROMs locais.');
  if (!game.path || !fs.existsSync(game.path)) throw Error('Arquivo da ROM não encontrado no disco.');
  if (!patchPath || !fs.existsSync(patchPath)) throw Error('Arquivo de patch não encontrado.');

  const patchStat = fs.statSync(patchPath);
  if (!patchStat.isFile() || patchStat.size > MAX_PATCH_BYTES) {
    throw Error('O arquivo de patch excede o tamanho máximo permitido (32 MB).');
  }

  let patchName = path.basename(patchPath);
  let patchExt = path.extname(patchPath).toLowerCase();
  let patchBytes = fs.readFileSync(patchPath);

  if (patchExt === '.zip') {
    const extracted = extractPatchFromZip(patchBytes);
    patchName = extracted.name;
    patchExt = extracted.ext;
    patchBytes = extracted.data;
  }

  if (!['.ips', '.bps', '.ups', '.xdelta', '.xdelta3', '.vcdiff'].includes(patchExt)) {
    throw Error(`Formato de patch não suportado (${patchExt || 'desconhecido'}). Use .bps, .ips ou .zip.`);
  }

  const romDir = path.dirname(game.path);
  const romExt = path.extname(game.path);
  const romBase = path.basename(game.path, romExt);

  if (mode === 'soft') {
    if (!['.ips', '.bps', '.ups'].includes(patchExt)) {
      throw Error('Soft-Patch (RetroArch) suporta apenas .bps, .ips ou .ups.');
    }
    const targetPatchPath = path.join(romDir, romBase + patchExt);
    fs.writeFileSync(targetPatchPath, patchBytes);
    const info = inspectRomHash(game.path);
    return {
      mode: 'soft',
      format: patchExt.slice(1).toUpperCase(),
      patchName,
      softPatchPath: targetPatchPath,
      outputPath: game.path,
      originalPath: game.path,
      sourceCrc32: info?.crc32 || null,
      outputCrc32: info?.crc32 || null,
      appliedAt: new Date().toISOString(),
    };
  }

  if (!['.ips', '.bps'].includes(patchExt)) {
    throw Error(`O aplicador embutido suporta .bps e .ips (para ${patchExt}, use o xdeltaUI ou extraia um patch .bps/.ips).`);
  }

  const romStat = fs.statSync(game.path);
  if (!romStat.isFile() || romStat.size > MAX_ROM_PATCH_BYTES) {
    throw Error('ROM acima de 128 MB: para ISOs grandes (PS2/PSP/GC), aplique com xdeltaUI para manter a velocidade.');
  }

  const romBuf = fs.readFileSync(game.path);
  const sourceCrc32 = hexCrc(crc32(romBuf));

  const applied = patchExt === '.bps'
    ? applyBpsPatch(romBuf, patchBytes, { forceHash })
    : applyIpsPatch(romBuf, patchBytes);

  const cleanBase = romBase.replace(/\s*\[PT-BR\]$/i, '');
  const outputPath = path.join(romDir, `${cleanBase} [PT-BR]${romExt}`);
  fs.writeFileSync(outputPath, applied.output);

  return {
    mode: 'copy',
    format: patchExt.slice(1).toUpperCase(),
    patchName,
    outputPath,
    originalPath: game.originalRomPath || game.path,
    sourceCrc32,
    expectedSourceCrc32: applied.expectedSourceCrc32,
    outputCrc32: hexCrc(crc32(applied.output)),
    outputBytes: applied.output.length,
    appliedAt: new Date().toISOString(),
  };
}
