// Conta PlayStation (opcional): nomes oficiais dos troféus no idioma do programa e troféus já ganhos no console.
// Mesmo caminho do aplicativo PlayStation para celular e da biblioteca psn-api (MIT): o login acontece na página
// oficial da Sony, numa janela do programa; dela sai o "npsso", trocado por um token de acesso que só lê troféus.
const AUTH = 'https://ca.account.sony.com/api/authz/v3/oauth';
const CLIENT = '09515159-7237-4370-9b40-3806e67c0891';
const BASIC = 'Basic MDk1MTUxNTktNzIzNy00MzcwLTliNDAtMzgwNmU2N2MwODkxOnVjUGprYTV0bnRCMktxc1A=';
const REDIRECT = 'com.scee.psxandroid.scecompcall://redirect';
const SCOPE = 'psn:mobile.v2.core psn:clientapp';
const TROPHY = 'https://m.np.playstation.com/api/trophy';
export const PSN_LOGIN_URL = 'https://my.account.sony.com/';
const LANG = {'pt-BR': 'pt-BR', en: 'en-US', es: 'es-419', fr: 'fr-FR', de: 'de-DE'};
export const NPSSO_RE = /^[A-Za-z0-9_-]{40,128}$/;
export const isValidNpsso = v => NPSSO_RE.test(String(v || '').trim());

export function extractNpsso(input) {
 const s = String(input || '').trim();
 if (!s) return '';
 if (s.startsWith('{')) {
  try {
   const parsed = JSON.parse(s);
   if (isValidNpsso(parsed?.npsso)) return String(parsed.npsso).trim();
  } catch {}
 }
 const m = s.match(/"?npsso"?\s*[:=]\s*["']?([A-Za-z0-9_-]{40,128})["']?/i);
 if (m && isValidNpsso(m[1])) return m[1];
 const stripped = s.replace(/^["'{}\s]+|["'{}\s]+$/g, '');
 return isValidNpsso(stripped) ? stripped : '';
}

export function extractCodeFromLocation(location) {
 const raw = String(location || '').trim();
 if (!raw) return '';
 try {
  const u = new URL(raw);
  if (u.searchParams.get('error')) return '';
  return u.searchParams.get('code') || '';
 } catch {}
 if (/[?&]error=/i.test(raw)) return '';
 const m = raw.match(/[?&]code=([^&#]+)/i);
 if (!m) return '';
 try { return decodeURIComponent(m[1]); } catch { return m[1]; }
}

async function parseJson(res) {
 try {
  const txt = await res.text();
  return txt ? JSON.parse(txt) : null;
 } catch { return null; }
}

function describeAuthRedirect(loc) {
 try {
  const u = new URL(loc);
  const parts = [];
  for (const k of ['error', 'error_code', 'error_description']) {
   const v = u.searchParams.get(k);
   if (v) parts.push(`${k}=${v}`);
  }
  return parts.join(', ');
 } catch { return ''; }
}

const tokens = raw => {
 if (!raw?.access_token) throw Error('A PlayStation não aceitou o login. Entre de novo.');
 const now = Date.now();
 return {access: raw.access_token, refresh: raw.refresh_token || '', expiresAt: now + (Number(raw.expires_in) || 3600) * 1000 - 60000, refreshExpiresAt: now + (Number(raw.refresh_token_expires_in) || 5184000) * 1000 - 60000};
};

export async function psnCodeFromNpsso(npsso, {fetchImpl = (...a) => fetch(...a), log = null} = {}) {
 const clean = String(npsso || '').trim();
 if (!isValidNpsso(clean)) return '';
 const q = new URLSearchParams({access_type: 'offline', client_id: CLIENT, redirect_uri: REDIRECT, response_type: 'code', scope: SCOPE});
 const res = await fetchImpl(`${AUTH}/authorize?${q}`, {headers: {Cookie: 'npsso=' + clean}, redirect: 'manual', signal: AbortSignal.timeout(20000)});
 const loc = String(res.headers.get('location') || '');
 const code = extractCodeFromLocation(loc);
 if (!code) {
  const desc = describeAuthRedirect(loc);
  log?.('authorize HTTP ' + res.status + (desc ? ' (' + desc + ')' : ''));
  return '';
 }
 return code;
}

export async function psnFromCode(code, {fetchImpl = (...a) => fetch(...a), log = null} = {}) {
 const t = await fetchImpl(`${AUTH}/token`, {method: 'POST', headers: {'Content-Type': 'application/x-www-form-urlencoded', Authorization: BASIC}, body: new URLSearchParams({code, redirect_uri: REDIRECT, grant_type: 'authorization_code', token_format: 'jwt'}), signal: AbortSignal.timeout(20000)});
 const raw = await parseJson(t);
 if (!raw?.access_token) {
  log?.('token HTTP ' + t.status + (raw?.error ? ' (' + raw.error + (raw.error_code ? ' #' + raw.error_code : '') + ')' : ''));
  throw Error('A PlayStation não aceitou o login. Entre de novo.');
 }
 return tokens(raw);
}

export async function psnFromNpsso(input, {fetchImpl = (...a) => fetch(...a), log = null} = {}) {
 const rawNpsso = typeof input === 'object' && input ? input.npsso : input;
 const npsso = extractNpsso(rawNpsso);
 const preCode = typeof input === 'object' && input ? String(input.code || '').trim() : '';
 if (preCode) {
  try {
   return await psnFromCode(preCode, {fetchImpl, log});
  } catch (e) {
   if (!isValidNpsso(npsso)) throw e;
  }
 }
 if (!isValidNpsso(npsso)) throw Error('Login da PlayStation incompleto. Tente de novo.');
 const code = await psnCodeFromNpsso(npsso, {fetchImpl, log});
 if (!code) throw Error('A PlayStation não aceitou o login. Entre de novo.');
 return psnFromCode(code, {fetchImpl, log});
}

// Token válido (renova com o refresh token quando vence). save(next) grava o novo token.
export async function validPsn(auth, {save = () => {}, fetchImpl = (...a) => fetch(...a)} = {}) {
 if (!auth?.access) return null;
 if (Date.now() < auth.expiresAt) return auth;
 if (!auth.refresh || Date.now() > auth.refreshExpiresAt) return null;
 const t = await fetchImpl(`${AUTH}/token`, {method: 'POST', headers: {'Content-Type': 'application/x-www-form-urlencoded', Authorization: BASIC}, body: new URLSearchParams({refresh_token: auth.refresh, grant_type: 'refresh_token', token_format: 'jwt', scope: SCOPE}), signal: AbortSignal.timeout(20000)});
 const next = {...auth, ...tokens(await parseJson(t))}; save(next); return next;
}

async function call(url, auth, {language = 'pt-BR', fetchImpl = (...a) => fetch(...a)} = {}) {
 const res = await fetchImpl(url, {headers: {Authorization: 'Bearer ' + auth.access, 'Accept-Language': LANG[language] || 'en-US'}, signal: AbortSignal.timeout(20000)});
 if (res.status === 404) return null;
 if (!res.ok) throw Error('PlayStation respondeu HTTP ' + res.status + '.');
 return res.json();
}

export async function psnProfile(auth, opts = {}) {
 try { const r = await call('https://dms.api.playstation.com/api/v1/devices/accounts/me', auth, opts); if (r?.accountId) return {accountId: String(r.accountId)}; } catch {}
 return {};
}

// Lista oficial de troféus de um conjunto (NPWR…) + os ganhos pela conta. PS4/PS3/Vita = "trophy", PS5 = "trophy2".
export async function psnTrophies(npwr, auth, {language = 'pt-BR', fetchImpl} = {}) {
 if (!/^NPWR\d{5}_\d{2}$/.test(String(npwr))) return null;
 for (const service of ['trophy', 'trophy2']) {
  const defs = await call(`${TROPHY}/v1/npCommunicationIds/${npwr}/trophyGroups/all/trophies?npServiceName=${service}`, auth, {language, fetchImpl});
  if (!defs?.trophies?.length) continue;
  let earned = null; try { earned = await call(`${TROPHY}/v1/users/me/npCommunicationIds/${npwr}/trophyGroups/all/trophies?npServiceName=${service}`, auth, {language, fetchImpl}); } catch {}
  const got = new Map((earned?.trophies || []).filter(t => t.earned).map(t => [Number(t.trophyId), t.earnedDateTime ? Math.floor(Date.parse(t.earnedDateTime) / 1000) : Math.floor(Date.now() / 1000)]));
  return {service, achievements: defs.trophies.map(t => ({id: String(t.trophyId), title: String(t.trophyName || ''), description: String(t.trophyDetail || ''), grade: {platinum: 'P', gold: 'G', silver: 'S', bronze: 'B'}[String(t.trophyType || '').toLowerCase()] || '', hidden: !!t.trophyHidden, iconUrl: /^https:\/\//.test(t.trophyIconUrl || '') ? t.trophyIconUrl : '', earnedAt: got.get(Number(t.trophyId)) || null}))};
 }
 return null;
}

// Lista de títulos de troféus jogados na conta PSN para busca manual e vinculação por nome.
export async function psnTitles(auth, {language = 'pt-BR', fetchImpl} = {}) {
 const items = [];
 let offset = 0;
 for (let page = 0; page < 2; page++) {
  const data = await call(`${TROPHY}/v1/users/me/trophyTitles?limit=800${offset ? `&offset=${offset}` : ''}`, auth, {language, fetchImpl});
  const list = data?.trophyTitles;
  if (!Array.isArray(list) || !list.length) break;
  for (const t of list) {
   const def = t.definedTrophies || {}, ern = t.earnedTrophies || {};
   items.push({
    id: String(t.npCommunicationId || ''),
    npwr: String(t.npCommunicationId || ''),
    title: String(t.trophyTitleName || ''),
    platform: String(t.trophyTitlePlatform || ''),
    icon: /^https:\/\//.test(t.trophyTitleIconUrl || '') ? t.trophyTitleIconUrl : '',
    progress: Number(t.progress) || 0,
    defined: (Number(def.bronze) || 0) + (Number(def.silver) || 0) + (Number(def.gold) || 0) + (Number(def.platinum) || 0),
    earned: (Number(ern.bronze) || 0) + (Number(ern.silver) || 0) + (Number(ern.gold) || 0) + (Number(ern.platinum) || 0),
   });
  }
  if (!data?.nextOffset || items.length >= Number(data.totalItemCount || 0)) break;
  offset = Number(data.nextOffset) || 0;
 }
 return items.filter(x => /^NPWR\d+_\d+$/.test(x.npwr));
}
