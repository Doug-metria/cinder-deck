'use strict';
const L=globalThis.TaigaLocales?.create('pt-BR'),T=(key,params)=>L?.t(key,params)??key,TX=text=>L?.text(String(text??''))??String(text??'');
const I = {
  key:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="7.5" cy="15.5" r="4.5"/><path d="m10.7 12.3 9.3-9.3M17 6l3 3M14 9l2 2"/></svg>',
  pen:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>',
  plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
  x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>',
  left:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>',
  right:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>',
  search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  folder:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/></svg>',
  link:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/></svg>',
  pad:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 11h4M8 9v4M15 12h.01M18 10h.01"/><path d="M17.3 5H6.7a4 4 0 0 0-4 3.6L2 15a3 3 0 0 0 5.4 2l1.1-1.5h7l1.1 1.5A3 3 0 0 0 22 15l-.7-6.4A4 4 0 0 0 17.3 5Z"/></svg>',
  lib:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/></svg>',
  gear:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z"/></svg>',
  upload:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/></svg>',
  trophy:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0Z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/></svg>',
  globe:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>',
  warn:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 9v4M12 17h.01"/><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"/></svg>',
  trash:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/></svg>',
  file:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9Z"/><path d="M14 3v6h6"/></svg>',
  download:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/></svg>',
  info:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>'
};
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const token=(window.taigaDesktop?.getToken?.())||$('meta[name=taiga-token]')?.content||'';
let state={games:[],settings:{roots:[],accounts:[],credentials:{},readiness:{},preferences:{}}},S={games:[],hiddenGames:[],nativeGames:[],reviews:[],tierLists:[],profile:null},working=false,dirty=false,E=null,draft=null;
let searchTimer;
const DESCRIPTION_LIMIT=554;
const shortDescription=value=>{const chars=Array.from(String(value||''));if(chars.length<=DESCRIPTION_LIMIT)return chars.join('');return chars.slice(0,DESCRIPTION_LIMIT-3).join('').replace(/\s+\S*$/,'').trimEnd()+'...';};
let IM=null,achievementTicket=0,achievementView=null,achievementTimer=null,shotCarouselTimer=null;
function stopShotCarousel(){if(shotCarouselTimer){clearInterval(shotCarouselTimer);shotCarouselTimer=null;}}
const selection=new Set();
const UI={view:'stats',_startApplied:false,uiMode:(()=>{try{const m=localStorage.getItem('cd-ui-mode');return m==='classic'||m==='prism'||m==='ember'?m:'ember';}catch{return 'ember';}})(),prismIdx:0,cfIdx:0,prismEditNote:false,emberGameId:null,viewHistory:[],forwardHistory:[],statusFilter:'all',tagFilter:'',smartFilter:'',shortMaxH:10,shortHideDone:false,hltbScan:null,statsSource:'all',statsPlat:'',statsTopAll:false,statsChartTab:'14d',reviewsFilter:'all',reviewsStatus:'all',reviewsQ:'',reviewsStar:'all',reviewsSort:'recent',reviewsTab:'diary',tl:null,reviewStudio:null,poster:null,gameLink:null,profileMod:null,focusId:null,settingsTab:'appearance',settingsQ:'',libLimit:40,ownedLimit:60,groupDups:(()=>{try{return localStorage.getItem('cd-group-dups')!=='0';}catch{return true;}})(),groupBy:(()=>{try{const v=localStorage.getItem('cd-group-by')||'none';return ['none','status','platform','store','year','rating','genre'].includes(v)?v:'none';}catch{return 'none';}})(),groupOpen:false,collapsedGroups:(()=>{try{const raw=JSON.parse(localStorage.getItem('cd-collapsed-groups')||'{}');return raw&&typeof raw==='object'?raw:{};}catch{return {};}})(),ostAutoplay:(()=>{try{return localStorage.getItem('cd-ost-autoplay')==='1';}catch{return false;}})(),ostVol:(()=>{try{const v=Number(localStorage.getItem('cd-ost-vol'));return Number.isFinite(v)?Math.max(0,Math.min(1,v)):0.35;}catch{return 0.35;}})(),_mediaCache:{},_pcgwCache:{},_ptbrCache:{},_trailerIdx:0,_trailerPlaying:false,viewMode:(()=>{try{return localStorage.getItem('cd-view')||'grid';}catch{return 'grid';}})(),cardZoom:(()=>{try{return localStorage.getItem('cd-zoom')||'m';}catch{return 'm';}})(),shotsView:(()=>{try{return localStorage.getItem('cd-shots-view')||'carousel';}catch{return 'carousel';}})(),shotsAutoplay:(()=>{try{return localStorage.getItem('cd-shots-autoplay')!=='0';}catch{return true;}})(),shotsIdx:0,gameId:null,gameTab:'overview',comm:{gameId:null,source:'auto',lang:'brazilian',sort:'helpful',reviewType:'all',items:[],cursor:'',offset:0,data:null,loading:false,loadingMore:false,error:'',expanded:{}},prevView:'library',prevScroll:0,shotsFilter:'all',q:'',steamQ:'',steamTab:'mine',platform:'',plats:[],platQ:'',platOpen:false,selectMode:false,ob:null,modalKey:null,_extPlaytime:null,_extLoading:false};
const isPrism=()=>UI.uiMode==='prism';
const isEmber=()=>UI.uiMode==='ember';
const clampHalfRating=v=>{const n=Number(v);return Number.isFinite(n)?Math.round(Math.max(0,Math.min(5,n))*2)/2:0;};
const fmtRating=v=>{const r=clampHalfRating(v);return Number.isInteger(r)?`${r}.0`:r.toFixed(1);};
const fmtRating10=v=>{const d=Math.round(clampHalfRating(v)*20)/10;return Number.isInteger(d)?String(d):d.toFixed(1);};
const RATING_VERDICTS={0:'Sem nota','0.5':'0.5 · Terrível',1:'1.0 · Ruim','1.5':'1.5 · Fraco',2:'2.0 · Regular','2.5':'2.5 · Mediano',3:'3.0 · Bom','3.5':'3.5 · Muito bom',4:'4.0 · Ótimo','4.5':'4.5 · Excelente',5:'5.0 · Obra-prima'};
const ratingVerdict=v=>{const r=clampHalfRating(v);return r?(RATING_VERDICTS[String(r)]||`${fmtRating(r)} ★`):'Sem nota';};
function renderStarsHtml(v,{interactive=false,act='rv-star',id='',big=false}={}){
  const r=clampHalfRating(v);
  if(!interactive){
    return `<span class="cd-stars-ro" aria-label="${fmtRating(r)} de 5 estrelas">${[1,2,3,4,5].map(n=>{
      const cls=r>=n?'full':(r>=n-0.5?'half':'empty');
      return `<span class="cd-st ${cls}" aria-hidden="true">★</span>`;
    }).join('')}</span>`;
  }
  const idAttr=id?` data-id="${esc(id)}"`:'';
  return `<div class="ag-stars ${big?'rv-big-stars':''}" role="radiogroup" aria-label="Nota de 0.5 a 5 estrelas">${[1,2,3,4,5].map(n=>{
    const vHalf=n-0.5,clsHalf=r>=vHalf?'on':'',clsFull=r>=n?'on':'';
    return `<span class="cd-st-pick ${clsFull?'full':(clsHalf?'half':'')}">
      <span class="cd-st-glyph" aria-hidden="true">★</span>
      <button type="button" class="cd-st-half left" data-act="${act}"${idAttr} data-n="${vHalf}" title="${vHalf} ★ (${fmtRating10(vHalf)}/10)" aria-label="${vHalf} estrelas"></button>
      <button type="button" class="cd-st-half right" data-act="${act}"${idAttr} data-n="${n}" title="${n} ★ (${fmtRating10(n)}/10)" aria-label="${n} estrelas"></button>
    </span>`;
  }).join('')}${r>0?`<button type="button" class="ag-star-clear" data-act="${act}"${idAttr} data-n="0" title="Limpar nota">×</button>`:''}</div>`;
}
const CD_FONT_DISPLAY='"Chakra Petch", "Plus Jakarta Sans", "Segoe UI", sans-serif';
const CD_FONT_UI='"Plus Jakarta Sans", "Segoe UI", sans-serif';
const CD_FONT_MONO='"JetBrains Mono", Consolas, monospace';
function drawCanvasStars(ctx,rx,y,rating,fontPx=28,stepPx=30){
  const r=clampHalfRating(rating);
  if(!r)return rx;
  ctx.font=`700 ${fontPx}px ${CD_FONT_UI}`;
  let sx=rx;
  const gw=Math.ceil(ctx.measureText('★').width)+2;
  for(let i=1;i<=5;i++){
    ctx.fillStyle='rgba(255,255,255,0.18)';
    ctx.fillText('★',sx,y);
    if(r>=i){
      ctx.fillStyle='#FBBF24';
      ctx.fillText('★',sx,y);
    }else if(r>=i-0.5){
      ctx.save();
      ctx.beginPath();
      ctx.rect(sx,y-fontPx,gw*0.5,fontPx*1.35);
      ctx.clip();
      ctx.fillStyle='#FBBF24';
      ctx.fillText('★',sx,y);
      ctx.restore();
    }
    sx+=stepPx;
  }
  return sx;
}
const SMART_PRESETS=[
 {id:'weekend-short',label:'⚡ Curtos (Fim de semana)',fn:g=>{const h=Number(g.hltb?.main||0);if(!(h>0&&h<=(UI.shortMaxH||10)))return false;if(UI.shortHideDone&&['finished','completed'].includes(g.userReview?.status))return false;return true;}},
 {id:'top-rated',label:'⭐ 4.5★+ / Favoritos',fn:g=>(Number(g.userReview?.rating)||0)>=4.5},
 {id:'with-ach',label:'🏆 Com conquistas',fn:g=>(g.cachedAchievements?.total||0)>0},
 {id:'played-2h',label:'⏱ 2h+ jogadas',fn:g=>Number(g.playtime?.seconds||0)>=7200},
 {id:'pending-steam',label:'⏳ Pendentes Steam',fn:g=>!g.inSteam||g.syncNeeded},
];
const sortLabel=k=>k==='hltb'?'Menor campanha (HLTB)':T('sort.'+k);
const isLiteMode=()=>{try{return localStorage.getItem('cd-lite-mode')==='1';}catch{return false;}};
function applyLiteMode(on){try{localStorage.setItem('cd-lite-mode',on?'1':'0');}catch{}document.documentElement.classList.toggle('cd-lite',!!on);}
applyLiteMode(isLiteMode());
function loadSmartCols(){try{const arr=JSON.parse(localStorage.getItem('cd-smart-cols')||'[]');return Array.isArray(arr)?arr:[];}catch{return [];}}
function saveSmartCols(arr){try{localStorage.setItem('cd-smart-cols',JSON.stringify(arr));}catch{}}
const G=id=>[...S.games,...S.hiddenGames,...S.nativeGames].find(g=>g.id===id),collection=()=>S.games;
const fmtSize=n=>!Number(n)?T("ui.0cd27ebeee66"):n>=1024**3?(n/1024**3).toLocaleString(L?.language||'pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2})+' GB':Math.max(1,Math.round(n/1024**2))+' MB';
const emulatorName=g=>g.emulatorName||(g.platformName==='PlayStation 3'?'RPCS3':(!g.platformName||g.platformName==='PlayStation Portable')?'PPSSPP':g.platformName==='PC (Microsoft Windows)'?T('emu.notNeeded'):T('emu.notSet'));
const fmtPlaytime=seconds=>!seconds?T('playtime.notPlayed'):seconds<60?T('playtime.minutes',{minutes:1}):seconds<3600?T('playtime.minutes',{minutes:Math.floor(seconds/60)}):T('playtime.duration',{hours:Math.floor(seconds/3600),minutes:Math.floor(seconds%3600/60)});
const hasEmulator=g=>!g.demo&&!['pc','custom','store'].includes(g.profile)&&!!emulatorName(g)&&!['Windows',T('emu.notSet'),T('emu.notNeeded')].includes(emulatorName(g));
const ready=()=>{const r=state.settings.readiness;return r.steam&&r.account;};
const artURL=(name,thumb=false)=>name.startsWith('url:')?name.slice(4):'/art/'+encodeURIComponent(name)+(thumb&&!/\.ico$/i.test(name)?(thumb==='hero'?'?thumb=hero':thumb==='gallery'?'?thumb=gallery':'?thumb=1'):'');
function hueOf(t){let h=0;for(const c of String(t||''))h=(h*31+c.charCodeAt(0))%360;return h;}
function art(g,kind,thumb=false){const name=g.art[kind]||(kind==='hero'?(g.art.wide||g.art.cover):kind==='wide'?(g.art.hero||g.art.cover):'');if(name)return `<img src="${artURL(name,thumb)}" alt="${kind==='cover'||kind==='wide'?esc(g.title):''}" decoding="async" ${kind==='cover'||kind==='wide'?'loading="lazy"':''}>`;
 const plat=g.storeLabel||(g.platformName?platShort(g.platformName):'PSP');
 // Sem capa: capa gerada com o nome e a cor da plataforma, e o atalho para escolher uma de verdade.
 if(kind==='cover'||kind==='wide')return `<div class="art-gen" style="--h:${hueOf(g.storeLabel||g.platformName||'PSP')}"><span class="ag-p">${esc(plat)}</span><b class="ag-t">${esc(g.title)}</b>${g.id&&!g.native?`<span class="ag-pick" data-act="edit" data-id="${g.id}">${I.pen}${T('card.pickCover')}</span>`:''}${g.storeCover?`<img class="art-remote" src="/store-art/${encodeURIComponent(g.id)}" alt="" loading="lazy" decoding="async">`:''}</div>`;
 return `<div class="art-empty">${I.pad}<span>${T("ui.01c119dc9e1b")}</span></div>`;}
async function api(route,body){const r=await fetch('/api/'+route,{method:body===undefined?'GET':'POST',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body:body===undefined?undefined:JSON.stringify(body)});const data=await r.json();if(!r.ok||data.error)throw Error(TX(data.error||T("ui.7b68257c7a2f")));return data;}
function toast(text,error=false){const el=document.createElement('div');el.className='toast'+(error?' error':'');el.setAttribute('role',error?'alert':'status');el.innerHTML=(error?I.warn:I.check)+`<span>${esc(TX(text))}</span>`;const toasts=$('#toasts');while(toasts.children.length>=3)toasts.firstElementChild.remove();toasts.append(el);setTimeout(()=>el.remove(),error?15000:6000);}
function progress(text){$('#operation').hidden=false;$('#operation-text').textContent=TX(text);}
async function task(fn,text=T("ui.7b3339c2de03")){if(working)return;working=true;progress(text);document.body.classList.add('busy');try{await fn();}catch(e){toast(e.message,true);}finally{working=false;document.body.classList.remove('busy');$('#operation').hidden=true;if(UI.pendingDemo){const id=UI.pendingDemo;UI.pendingDemo=null;if(G(id))openDetail(id);}}}
const EMBER_CREST_SVG=`<svg class="cd-crest-logo" width="24" height="24" viewBox="0 0 36 36" fill="none" aria-hidden="true"><defs><linearGradient id="cd-ec" x1="6" y1="3" x2="30" y2="33" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#FFB870"/><stop offset="0.55" stop-color="#F05A14"/><stop offset="1" stop-color="#9A260A"/></linearGradient></defs><path d="M26.5 9.8A10.2 10.2 0 1 0 26.5 26.2" stroke="url(#cd-ec)" stroke-width="3.2" stroke-linecap="round"/><path d="M18 2.5L20.3 13.8L18 33.5L15.7 13.8L18 2.5Z" fill="url(#cd-ec)"/><path d="M12 13.8H24" stroke="#FFE0C2" stroke-width="2" stroke-linecap="round"/></svg>`;
const CINDER_WORDMARK_HTML=`<span class="cd-em-brand-word"><span class="w1">CINDER</span> <span class="w2">DECK</span></span>`;
function drawCinderCrestCanvas(ctx,x,y,size=16,color='#F05A14'){
 ctx.save();ctx.translate(x,y);const s=size/36;ctx.scale(s,s);
 const g=ctx.createLinearGradient(6,3,30,33);g.addColorStop(0,'#FFB870');g.addColorStop(0.55,color||'#F05A14');g.addColorStop(1,'#9A260A');
 ctx.beginPath();ctx.arc(18,18,10.2,0.58*Math.PI,1.42*Math.PI,false);ctx.strokeStyle=g;ctx.lineWidth=3.4;ctx.lineCap='round';ctx.stroke();
 ctx.beginPath();ctx.moveTo(18,2.5);ctx.lineTo(20.6,13.8);ctx.lineTo(18,33.5);ctx.lineTo(15.4,13.8);ctx.closePath();ctx.fillStyle=g;ctx.fill();
 ctx.beginPath();ctx.moveTo(12,13.8);ctx.lineTo(24,13.8);ctx.strokeStyle='#FFE0C2';ctx.lineWidth=2.2;ctx.lineCap='round';ctx.stroke();
 ctx.restore();
}
function getSkin(){return 'obsidian';}
function applySkin(){document.documentElement.dataset.skin='obsidian';try{localStorage.removeItem('cinder-skin');}catch{}}
function setTheme(){
 const theme=state.settings.preferences?.theme||'system';
 if(theme==='system')document.documentElement.removeAttribute('data-theme');else document.documentElement.dataset.theme=theme;
 document.documentElement.dataset.uiMode=UI.uiMode||'classic';
 document.documentElement.classList.toggle('cd-desktop-win',!!globalThis.taigaDesktop?.isDesktop);
 globalThis.taigaDesktop?.setTitlebarTheme?.(isDark());
 applySkin(getSkin());
}
function setUiMode(mode,{persistPref=true}={}){
 const next=['prism','ember'].includes(mode)?mode:'classic';
 UI.uiMode=next;
 UI.prismEditNote=false;
 try{localStorage.setItem('cd-ui-mode',next);}catch{}
 document.documentElement.dataset.uiMode=next;
 if(next==='prism'&&['stats','profile','ember-home'].includes(UI.view))UI.view='prism-home';
 else if(next==='ember'&&['stats','profile','prism-home'].includes(UI.view))UI.view='ember-home';
 else if(next==='classic'){
  if(['prism-home','ember-home','profile'].includes(UI.view)){const sv=state.settings?.preferences?.startView||'stats';UI.view=sv==='profile'?'stats':sv;}
  if(UI.viewMode==='coverflow')UI.viewMode='grid';
 }
 if(state.settings?.preferences)state.settings.preferences.uiMode=next;
 if(draft?.preferences)draft.preferences.uiMode=next;
 if(persistPref&&!dirty){
  api('settings',{preferences:{...(state.settings?.preferences||{}),uiMode:next}}).catch(()=>{});
 }
 render();
 toast(next==='prism'?'✨ Modo PRISM (Console OS) ativado!':next==='ember'?'🔥 Modo EMBER (Obsidiana & Brasas) ativado!':'Visual Clássico restaurado.');
}
// Contas para conquistas (Epic, GOG, RetroAchievements): avisa logo depois que um jogo novo entra na coleção.
const ACC_KEY='taiga-account-dismissed';let knownIds=null,accQueue=new Set(),accTimer=null;
function accDismissed(){try{return JSON.parse(localStorage.getItem(ACC_KEY)||'[]');}catch{return [];}}
function accDismiss(items){try{localStorage.setItem(ACC_KEY,JSON.stringify([...new Set([...accDismissed(),...items])]));}catch{}}
function accountNeeds(){const out={};for(const g of state.games||[])if(g.accountNeed&&!g.hidden)(out[g.accountNeed]||=[]).push(g.title);return out;}
function queueAccountPrompt(kinds){for(const k of kinds)accQueue.add(k);if(accTimer)return;let tries=0;const tick=()=>{accTimer=null;if(!accQueue.size)return;if(working||UI.modalKey||UI.ob||UI.languagePicker){if(++tries<400)accTimer=setTimeout(tick,900);return;}const kinds=[...accQueue];accQueue.clear();accountPrompt(kinds);};accTimer=setTimeout(tick,900);}
const ACC_KINDS=['epic','xbox','psn','gog','ra'],ACC_NAMES={epic:'Epic Games',xbox:'Xbox',psn:'PlayStation',gog:'GOG',ra:'RetroAchievements'};
function accountInfo(kind){const st=state.settings||{},games=(state.games||[]).filter(g=>g.accountKind===kind&&!g.hidden),need=games.filter(g=>g.accountNeed===kind);let connected=false,who='',logout=null,via='';
 if(kind==='epic'){connected=!!st.epicLogin;who=st.epicLogin?.name||'';if(connected)logout='epic-logout';}
 if(kind==='gog'){who=String(st.gogUser||'').trim();connected=!!who;}
 if(kind==='xbox'){connected=!!st.xboxLogin;who=st.xboxLogin?.name||'';if(connected)logout='xbox-logout';}
 if(kind==='psn'){connected=!!st.psnLogin;who=st.psnLogin?.name||'';if(connected)logout='psn-logout';}
 if(kind==='ra'){const ra=st.ra||{};connected=!!ra.connected;who=ra.user||'';if(ra.source==='taiga')logout='ra-logout';if(ra.source==='emulator')via=ra.emulator||'';}
 return {kind,games,need,connected,who,logout,via};}
// Linha de uma conta (tela Contas e aviso depois de adicionar jogos).
function accountRow(kind,{prompt=false}={}){const a=accountInfo(kind),names=esc(a.games.map(g=>g.title).join(', '));
 const status=a.connected?(a.via?T('acc.connectedVia',{name:esc(a.who),emulator:esc(a.via)}):a.who?T('acc.connectedAs',{name:esc(a.who)}):T('acc.connected')):T('set.notConnected');
 const games=prompt?a.need:a.games,count=!games.length?T('acc.noGames'):games.length===1?T('acc.gameOne'):T('acc.games',{count:games.length});
 const gogForm=`<form class="acc-gog-form"><input class="inp" name="gog" autocomplete="off" spellcheck="false" placeholder="${T('account.gogPlaceholder')}" value="${esc(a.who)}" aria-label="${T('account.gogPlaceholder')}"><button type="button" class="btn btn-sm acc-cta" data-act="account-gog-save">${T('account.save')}</button></form>`;
 const action=kind==='gog'?(a.connected&&!UI.gogEdit&&!prompt?`<button class="btn btn-ghost btn-sm" data-act="gog-edit">${T('acc.change')}</button>`:gogForm):a.connected?(a.logout?`<button class="btn btn-ghost btn-sm" data-act="${a.logout}">${T('acc.signOut')}</button>`:''):`<button class="btn btn-sm acc-cta" data-act="account-connect" data-kind="${kind}">${T('account.connect.'+kind)}</button>`;
 return `<div class="acc-row ${a.connected?'on':'off'} ${a.need.length?'wants':''}" data-kind="${kind}"><span class="acc-mark m-${kind}" aria-hidden="true"><i>${{epic:'E',xbox:'X',psn:'PS',gog:'G',ra:'RA'}[kind]}</i><img src="/brand/${kind}" alt=""></span><div class="acc-main"><b>${ACC_NAMES[kind]}</b><span class="acc-status">${a.connected?I.check:''}${status}</span>${!a.connected||prompt?`<p>${T('account.why.'+kind)}</p>`:''}${kind==='ra'&&!a.connected?`<a class="acc-link" href="https://retroachievements.org/createaccount.php" target="_blank" rel="noreferrer">${T('account.raCreate')}</a>`:''}</div><div class="acc-games" title="${names}"><small>${count}</small></div><div class="acc-act">${action}</div></div>`;}
function accNeedCount(){return Object.keys(accountNeeds()).filter(k=>!accDismissed().includes('banner:'+k)).length;}
function accountPrompt(kinds){const needs=accountNeeds();kinds=(kinds||Object.keys(needs)).filter(k=>needs[k]);if(!kinds.length)return;
 modal(`<div class="sheet dlg acc-dlg" role="dialog" aria-modal="true" aria-label="${T('acc.promptTitle')}"><button class="icon-btn close" data-act="close" aria-label="${T('ui.7b2006fd7af8')}">${I.x}</button><h2>${T('acc.promptTitle')}</h2><p class="acc-lead">${T('acc.promptLead')}</p><div class="acc-list">${kinds.map(k=>accountRow(k,{prompt:true})).join('')}</div><div class="dlg-foot"><button class="ob-link" data-act="account-never" data-kinds="${kinds.join(',')}">${T('account.never')}</button><button class="btn btn-ghost" data-act="close">${T('account.later')}</button></div></div>`,'account');}
// Tela Contas: tudo que libera conquistas, num lugar só.
// Tela Contas: um cartão por conta, com logo, estado, quem está conectado e uma ação só.
const INTRO={};function introSeen(k){try{return localStorage.getItem('taiga-intro-'+k)==='1';}catch{return !!INTRO[k];}}
function introDone(k){INTRO[k]=true;try{localStorage.setItem('taiga-intro-'+k,'1');}catch{}}
// Primeira visita à tela Contas: explica por que conectar as contas.
function accountsIntro(){modal(`<div class="sheet intro" role="dialog" aria-modal="true" aria-labelledby="intro-t"><div class="intro-art ps-ach">${ILL.accounts}</div><div class="intro-body"><span class="ps-kick">${T('accIntro.kick')}</span><h2 id="intro-t">${T('accIntro.title')}</h2><p>${T('accIntro.text')}</p><ul class="intro-list"><li>${I.check}<span>${T('accIntro.l1')}</span></li><li>${I.check}<span>${T('accIntro.l4')}</span></li><li>${I.check}<span>${T('accIntro.l2')}</span></li><li>${I.check}<span>${T('accIntro.l3')}</span></li></ul><div class="intro-act"><button class="btn btn-primary btn-lg" data-act="intro-ok" data-k="accounts">${T('accIntro.ok')}</button></div></div></div>`,'intro');}
function accountCard(kind){const a=accountInfo(kind),on=a.connected;
 const status=on?(a.via?T('acc.connectedVia',{name:esc(a.who),emulator:esc(a.via)}):a.who?T('acc.connectedAs',{name:esc(a.who)}):T('acc.connected')):T('account.why.'+kind);
 const gogForm=`<form class="acc-gog-form"><input class="inp" name="gog" autocomplete="off" spellcheck="false" placeholder="${T('account.gogPlaceholder')}" value="${esc(a.who)}" aria-label="${T('account.gogPlaceholder')}"><button type="button" class="btn btn-primary" data-act="account-gog-save">${T('account.save')}</button></form>`;
 const action=kind==='gog'?(on&&!UI.gogEdit?`<button class="btn btn-ghost" data-act="gog-edit">${T('acc.change')}</button>`:gogForm):on?(a.logout?`<button class="btn btn-ghost" data-act="${a.logout}">${T('acc.signOut')}</button>`:`<span class="acc-auto">${I.check}${T('acc.auto')}</span>`):`<button class="btn btn-primary" data-act="account-connect" data-kind="${kind}">${T('account.connect.'+kind)}</button>`;
 return `<article class="acc-card ${on?'on':'off'} ${a.need.length?'wants':''}" data-kind="${kind}"><div class="acc-head"><span class="acc-logo acc-mark m-${kind}" aria-hidden="true"><i>${{epic:'E',xbox:'X',psn:'PS',gog:'G',ra:'RA'}[kind]}</i><img src="/brand/${kind}" alt=""></span><span class="acc-state"><i></i>${on?T('acc.connected'):T('set.notConnected')}</span></div>
  <h3>${ACC_NAMES[kind]}</h3><p class="acc-desc">${status}</p>${kind==='ra'&&!on?`<a class="acc-link" href="https://retroachievements.org/createaccount.php" target="_blank" rel="noreferrer">${T('account.raCreate')}</a>`:''}<div class="acc-foot">${action}</div></article>`;}
// Contas: opções das lojas na Steam (jogos não instalados e coleções), recolhidas atrás de uma seta.
function accStoreOptions(){const p=state.settings?.preferences||{},row=(k,label,hint)=>`<label class="acc-opt"><span><b>${label}</b><small>${hint}</small></span><span class="sw"><input type="checkbox" data-act="acc-pref" data-k="${k}" ${p[k]?'checked':''}><span></span></span></label>`;
 return `<details class="acc-store-opts" ${UI.accOptsOpen?'open':''}><summary data-act="acc-opts-toggle">${T('acc.storeOpts')}<small>${T('acc.storeOptsHint')}</small></summary><div class="acc-opt-list">${row('showUninstalled',T('ob3.optUninstalled'),T('acc.optUninstalledHint'))}${row('storeCollections',T('ob3.optStores'),T('ob3.optStoresHint'))}${row('emuCollection',T('ob3.optEmus'),T('ob3.optEmusHint'))}</div></details>`;}
function accountsContentHtml(){const order=[...ACC_KINDS].sort((a,b)=>(accountInfo(b).need.length>0)-(accountInfo(a).need.length>0));
 return `<div class="acc-cards">${order.map(accountCard).join('')}</div>${accStoreOptions()}`;}
function accountsView(){return `<main class="page acc-page2"><div class="page-h"><div><h1>${T('acc.tab')}</h1><p>${T('acc.lead')}</p></div></div>${accountsContentHtml()}</main>`;}
async function reload(){state=await api('state');{const ids=new Set(state.games.map(g=>g.id));if(knownIds){const off=accDismissed(),kinds=[...new Set(state.games.filter(g=>!knownIds.has(g.id)&&g.accountNeed).map(g=>g.accountNeed))].filter(k=>!off.includes('prompt:'+k));if(kinds.length)queueAccountPrompt(kinds);}knownIds=ids;}L?.setLanguage(state.settings.language||'pt-BR');if(typeof document.documentElement.setAttribute==='function')document.documentElement.setAttribute('lang',state.settings.language||'pt-BR');const present=g=>({...g,plat:'psp',native:false,inSteam:!!g.appId&&g.steamFound!==false,year:g.metadata.release?.slice(0,4)||'',size:g.sizeKind==='executable'?'':(g.sizeSynthetic?T("ui.26779735c778"):g.sizeApproximate?'≈ ':'')+fmtSize(g.bytes),desc:g.metadata.summary||'',noData:!g.metadata.summary});S.games=state.games.map(present);S.hiddenGames=(state.hiddenGames||[]).map(present);S.reviews=Array.isArray(state.standaloneReviews)?state.standaloneReviews:[];S.tierLists=Array.isArray(state.tierLists)?state.tierLists:[];S.profile=state.gamerProfile||null;if(!UI._startApplied){UI._startApplied=true;const cfgMode=state.settings?.preferences?.uiMode||'ember';if(cfgMode==='prism'||cfgMode==='ember'||cfgMode==='classic'){UI.uiMode=cfgMode;try{localStorage.setItem('cd-ui-mode',cfgMode);}catch{}}const rawSv=state.settings?.preferences?.startView||'stats';const sv=rawSv==='profile'?'stats':rawSv;if(isPrism()&&sv==='stats')UI.view='prism-home';else if(isEmber()&&sv==='stats')UI.view='ember-home';else if(sv==='library')UI.view='library';else UI.view='stats';}setTheme();if(!dirty)draft=structuredClone(state.settings);render();}
// Busca da ajuda: filtra na hora, sem redesenhar a página (o cursor fica na caixa).
document.addEventListener('input',e=>{const box=e.target;if(!box?.matches?.('[data-help-search]'))return;UI.helpQ=box.value;const q=box.value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');for(const d of document.querySelectorAll('.help-it'))d.hidden=!!q&&!d.textContent.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').includes(q);});
// Central de ajuda: perguntas comuns, cada uma com o atalho para resolver.
const HELP=[['ach',{v:'accounts',label:'help.openAccounts'}],['port',null],['notSteam',{v:'emulators',label:'help.openEmulators'}],['retroarch',{v:'emulators',label:'help.openEmulators'}],['pc',{act:'help-installed',label:'help.openInstalled'}],['stores',{v:'accounts',label:'help.openAccounts'}],['remove',null]];
function helpView(){const q=String(UI.helpQ||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');const match=k=>!q||(T('help.q.'+k)+' '+T('help.a.'+k)).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').includes(q);
 const items=HELP.filter(([k])=>match(k)).map(([k,go])=>`<details class="help-it" ${UI.helpOpen===k?'open':''} data-k="${k}"><summary>${esc(T('help.q.'+k))}</summary><div class="help-a"><p>${esc(T('help.a.'+k))}</p>${go?`<button class="btn btn-sm acc-cta" ${go.v?`data-act="go" data-v="${go.v}"`:`data-act="${go.act}"`}>${T(go.label)}</button>`:''}</div></details>`).join('');
 return `<main class="page help-page"><div class="page-h"><div><h1>${T('help.title')}</h1><p>${T('help.lead')}</p></div></div><input class="inp help-search" type="search" data-help-search placeholder="${T('help.search')}" value="${esc(UI.helpQ||'')}" aria-label="${T('help.search')}"><div class="help-list">${items||`<p class="muted">${T('help.none')}</p>`}</div><p class="help-foot">${T('help.more')} <button class="link-btn" data-act="bug-report">${T('bug.title')}</button></p></main>`;}
// Novidades: depois de atualizar, cartões curtos com o que mudou (uma vez por versão).
const NEWS={'3.2.0':[{k:'ports',icon:'M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3'},{k:'covers',icon:'M4 5h16v14H4zM4 15l4-4 4 4 3-3 5 5M15 9h.01'},{k:'fixes2',icon:'M9 12l2 2 4-4M12 3l7 3v5c0 4.5-3 8.4-7 10-4-1.6-7-5.5-7-10V6z'}],'3.1.1':[{k:'epic',img:'/img/news-epic.jpg'},{k:'page',img:'/img/news-page.jpg'},{k:'light',icon:'M13 2 4 14h7l-1 8 9-12h-7z'},{k:'fixes',icon:'M9 12l2 2 4-4M12 3l7 3v5c0 4.5-3 8.4-7 10-4-1.6-7-5.5-7-10V6z'}]};
// Novidades: um slide por novidade (imagem, título e texto), com setas e pontos; uma vez por versão.
// Novidades: as da versão mais recente que tem novidades (uma correção pequena não repete a janela para quem já viu).
const verNum=v=>String(v||'').split('.').map(n=>parseInt(n,10)||0),verLess=(a,b)=>{const x=verNum(a),y=verNum(b);for(let i=0;i<3;i++)if((x[i]||0)!==(y[i]||0))return (x[i]||0)<(y[i]||0);return false;};
function newsKey(){const v=state.settings.version;return Object.keys(NEWS).filter(k=>!verLess(v,k)).sort((a,b)=>verLess(a,b)?-1:1).pop()||'';}
function newsDialog(){const k=newsKey(),list=NEWS[k];if(!list||(state.settings.seenVersion&&!verLess(state.settings.seenVersion,k)))return false;UI.newsIdx=0;renderNews();return true;}
function renderNews(){const v=state.settings.version,list=NEWS[newsKey()]||[],i=Math.max(0,Math.min(list.length-1,UI.newsIdx||0)),it=list[i],last=i===list.length-1;
 const media=it.img?`<img src="${it.img}" alt="">`:`<span class="news-big-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${it.icon}"/></svg></span>`;
 modal(`<div class="sheet news2" role="dialog" aria-modal="true" aria-labelledby="news-t"><button class="icon-btn close" data-act="news-close" aria-label="${T('ui.7b2006fd7af8')}">${I.x}</button><div class="news2-media ${it.img?'':'is-icon'}">${media}</div><div class="news2-body"><span class="ps-kick">${T('news.kick',{version:esc(v)})} · ${i+1}/${list.length}</span><h2 id="news-t">${T('news2.'+it.k+'.t')}</h2><p>${T('news2.'+it.k+'.d')}</p></div><div class="news2-foot"><span class="news2-dots">${list.map((_,j)=>`<button class="${j===i?'on':''}" data-act="news-go" data-i="${j}" aria-label="${j+1}"></button>`).join('')}</span><span class="news2-btns">${i?`<button class="btn btn-ghost" data-act="news-go" data-i="${i-1}">${T('ob.back')}</button>`:''}${last?`<button class="btn btn-primary" data-act="news-close">${T('news.ok')}</button>`:`<button class="btn btn-primary" data-act="news-go" data-i="${i+1}">${T('news.next')}</button>`}</span></div></div>`,'news');}
function render(){if(UI.languagePicker){stopShotCarousel();renderLanguagePicker();return;}if(UI.ob){stopShotCarousel();renderOnboarding();return;}stopShotCarousel();if(!(UI.view==='game'&&UI.gameTab==='achievements')&&UI.modalKey!=='ach'){achievementView?.destroy();achievementView=null;clearTimeout(achievementTimer);}const y=window.scrollY;const body=UI.view==='prism-home'?prismHomeView():UI.view==='ember-home'?emberHomeView():UI.view==='game'?gameDetailView():UI.view==='settings'?settingsView():UI.view==='stats'?statsView():UI.view==='reviews'?reviewsView():UI.view==='emulators'?emulatorsView():UI.view==='accounts'?accountsView():UI.view==='steam'?steamView():UI.view==='owned'?ownedView():UI.view==='support'?supportView():UI.view==='help'?helpView():libraryView();$('#app').innerHTML=shell(body);for(const box of $$('.main-col .page-h .search'))box.remove();window.scrollTo(0,y);if(UI._focusQ){const input=$('#q')||$('#sq')||$('#reviews-q')||$('#settings-q');input?.focus();input?.setSelectionRange(input.value.length,input.value.length);UI._focusQ=false;}onScroll();if(UI.view==='settings')injectorStatus();if(UI.view==='stats'){loadStatsAnalytics();loadExternalPlaytime(false);}if(UI.view==='game'&&UI.gameId)hydrateGamePage(UI.gameId);wirePrismHolo();syncEmberCanvas();}
let _moreLock=0;
function onScroll(){
 $('#nav')?.classList.toggle('solid',window.scrollY>40||UI.view!=='library'||!!UI.q);
 if(UI.view==='library'&&!UI.modalKey){
   const btn=$('#cd-load-more');
   if(btn&&Date.now()-_moreLock>250&&btn.getBoundingClientRect().top<window.innerHeight+550){
     _moreLock=Date.now();UI.libLimit=(UI.libLimit||40)+60;render();
   }
 }else if(UI.view==='owned'&&!UI.modalKey){
   const btn=$('#cd-owned-more');
   if(btn&&Date.now()-_moreLock>250&&btn.getBoundingClientRect().top<window.innerHeight+550){
     _moreLock=Date.now();UI.ownedLimit=(UI.ownedLimit||60)+60;render();
   }
 }
}
let lastFocus;
function modal(html,key){achievementView?.destroy();achievementView=null;clearTimeout(achievementTimer);if(key!=='editor'&&E)E=null;if(!UI.modalKey)lastFocus=document.activeElement;$('#layer').innerHTML=`<div class="scrim" data-act="scrim">${html}</div>`;UI.modalKey=key;document.body.style.overflow='hidden';const sheet=$('#layer [role=dialog]');sheet?.setAttribute('tabindex','-1');sheet?.focus();}
function closeModal(force=false){if(working&&!force)return;try{OST._modalStop?.();OST._modalStop=null;}catch{}achievementTicket++;achievementView?.destroy();achievementView=null;clearTimeout(achievementTimer);UI.gameLink=null;UI.poster=null;$('#layer').innerHTML='';UI.modalKey=null;document.body.style.overflow='';lastFocus?.isConnected&&lastFocus.focus();}
function issues(list){return list?.length?`<details class="note warning"><summary>${list.length} ${T("ui.0afdd205f2ff")}</summary><ul>${list.map(e=>`<li>${esc(typeof e==='string'?TX(e):e.file+': '+TX(e.message))}</li>`).join('')}</ul></details>`:'';}
// Capas e dados em segundo plano: o programa continua livre enquanto eles chegam.
UI.bg={search:'',art:''};
function bgChip(){const t=UI.bg.search||UI.bg.art;const c=$('#bgchip');if(c){c.hidden=!t;const s=c.querySelector('span');if(s)s.textContent=t;}}
function setBg(key,text){UI.bg[key]=text||'';bgChip();}
// Depois de adicionar: artes, dados e envio à Steam acontecem em segundo plano.
const finishQ=[];let finishing=false;
function bgFinish(ids){if(!ids?.length)return;finishQ.push(...ids);if(!finishing)runFinish();}
async function runFinish(){finishing=true;try{while(finishQ.length){const ids=finishQ.splice(0,finishQ.length);setBg('art',T('bg.finish',{count:ids.length}));try{const r=await api('import-finish',{ids});if(r.merged?.length)toast(T('bg.merged',{title:r.merged.join(', ')}));if(r.steam?.message)toast(TX(r.steam.message),!!r.steam.error);}catch(e){toast(e.message,true);}if(!dirty)await reload().catch(()=>{});}}finally{finishing=false;setBg('art','');}}
// Busca sem travar: rápida primeiro (pastas dos emuladores, pastas comuns e lojas), completa no PC depois.
async function bgSearch(opts={}){if(UI.bg.search){toast(T('bg.busy'));return;}const sum={added:0,pending:0};
 const step=async(label,o)=>{setBg('search',label);try{const r=await importGames('discover',null,{...o,background:true,quiet:true});if(r){sum.added+=r.added.length;sum.pending=Math.max(sum.pending,r.pending);}}catch(e){toast(e.message,true);}};
 try{if(UI.discoverPromise){setBg('search',T('bg.quick'));await UI.discoverPromise.catch(()=>{});}if(!opts.deepOnly)await step(T('bg.quick'),{...opts,sweep:'home'});if(opts.deep!==false)await step(T('bg.deep'),{...opts,sweep:true,stores:false});
  // 2.2.9: também os jogos de PC instalados (pastas com prova de motor de jogo), não só ROMs e lojas. Ficam para revisão.
  if(opts.pc!==false){setBg('search',T('bg.pc'));try{const r=await api('installed-scan',{stores:false});portToast(r);const items=(r.items||[]).filter(x=>x.source!=='store');if(items.length){UI.pcPending=items;sum.pending+=items.length;}}catch{}}}
 finally{setBg('search','');}
 if(opts.quiet&&!sum.added&&!sum.pending)return;toast(sum.added||sum.pending?T('bg.done',{added:sum.added})+(sum.pending?' '+T('bg.review',{count:sum.pending}):''):T('discover.none'),!(sum.added||sum.pending));if(!dirty)await reload().catch(()=>{});}
function accountsHTML(accounts,chosen){return '<option value="">'+T('cli.selectAccount')+'</option>'+accounts.map(a=>`<option value="${esc(a.id)}" ${a.id===chosen?'selected':''}>${esc(a.name)} · ${esc(a.id)}</option>`).join('');}
function markDirty(){dirty=true;const s=$('#save-state');if(s)s.textContent=T("ui.2dc981a4e9b1");$('.settings-save')?.classList.add('on');}
function draftFromForm(){const f=$('#config');if(!f)return draft;const b={...draft,preferences:{...draft.preferences}};for(const key of ['emulator','steamDir','scriptDir','account','raUser','sgdbKey','igdbId','igdbSecret','raKey','steamKey','language','achievementRoot','rpcs3Root','rpcs3User','vita3kRoot','shadps4Root','ps4TrophyKey','epicAccount','gogUser','profileServer','discordClientId','autoBackupDir','autoBackupInterval','updateRepo']){if(f.elements[key])b[key]=f.elements[key].value;}if(f.elements.autoBackupKeep)b.autoBackupKeep=Math.max(1,Math.min(50,Number(f.elements.autoBackupKeep.value)||5));if(f.elements.raUseEmulatorAccounts)b.raUseEmulatorAccounts=f.elements.raUseEmulatorAccounts.checked;if(f.elements.injectSteam)b.injectSteam=f.elements.injectSteam.checked;if(f.elements.autoRestartSteam)b.autoRestartSteam=f.elements.autoRestartSteam.checked;if(f.elements.roots)b.roots=f.elements.roots.value.split('\n').map(s=>s.trim()).filter(Boolean);for(const key of ['autoLookup','closeSteam','scanOnStart','autoCollection','watchFolders','autoDiscover','autoSync','autoScreenshots','discordPresence','startWithWindows','showUninstalled','storeCollections','retroarchFirst','emuCollection'])if(f.elements[key])b.preferences[key]=f.elements[key].checked;if(f.elements.theme)b.preferences.theme=f.elements.theme.value;if(f.elements.startView)b.preferences.startView=f.elements.startView.value;if(f.elements.epicInstaller)b.preferences.epicInstaller=f.elements.epicInstaller.value;return b;}
// Estado do injetor próprio (CEF DevTools da Steam): conectado, aguardando ou precisando reiniciar.
function fmtBytes(n){n=Number(n)||0;const u=['B','KB','MB','GB'];let i=0;while(n>=1024&&i<u.length-1){n/=1024;i++;}return (i>1?n.toFixed(n<10?1:0):Math.round(n))+' '+u[i];}
async function injectorStatus(){
 clearTimeout(injectorStatus.t);
 if(UI.view!=='settings')return;
 if($('#cd-storage-hint')&&!UI.storage&&!UI.storageLoading){
  UI.storageLoading=true;
  api('storage').then(r=>{UI.storage=r;const sh=$('#cd-storage-hint');if(sh)sh.textContent=T('stor.hint',{size:fmtBytes(r.total)});}).catch(()=>{}).finally(()=>{UI.storageLoading=false;});
 }
 const box=$('#inj-status');if(!box)return;
 let st;try{st=await api('steam-integration',{});}catch(e){box.querySelector('p').textContent=e.message;return;}
 if(!$('#inj-status')||UI.view!=='settings')return;
 const names=[...new Set(st.windows||[])].map(k=>T('inj.windows.'+k)).join(', ');const ok=st.enabled&&st.connected&&(st.windows||[]).length;
 const line=!st.enabled?T('inj.off'):ok&&st.ngl==='error'?T('inj.nglError'):ok&&(st.ngl==='waiting'||st.ngl==='starting')?T('inj.nglWaiting'):ok?T('inj.on',{windows:st.ngl==='ready'?T('inj.ngl'):names}):!st.steamRunning?T('inj.waiting'):st.debugFlag===false?T('inj.needRestart'):T('inj.connecting');
 box.classList.toggle('ok',!!ok);box.querySelector('.ok-dot').innerHTML=ok?I.check:'';box.querySelector('p').textContent=line;
 const auto=$('#inj-autostart'),hint=$('#inj-auto-hint');if(auto){auto.checked=!!st.autostart?.enabled;auto.disabled=!st.autostart?.available&&!st.autostart?.enabled;if(auto.disabled&&hint)hint.textContent=T('inj.autostartOff');}
 if(UI.view==='settings'&&$('#inj-status'))injectorStatus.t=setTimeout(injectorStatus,ok?15000:4000);
}
async function saveSettings(){draft=draftFromForm();await api('settings',draft);dirty=false;await reload();}
const NI={
 help:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9.6 9.3a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2.1-2.4 3.6"/><path d="M12 17h.01"/></svg>',
 bug:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="8" width="10" height="12" rx="5"/><path d="M9.5 8V6.5a2.5 2.5 0 0 1 5 0V8M12 12v8M3.5 13H7M17 13h3.5M4.5 8.5 7.5 10M19.5 8.5 16.5 10M4.5 18.5 7.5 17M19.5 18.5 16.5 17"/></svg>',
 support:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20s-7.5-4.6-7.5-10.3A4.2 4.2 0 0 1 12 7.1a4.2 4.2 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20z"/></svg>',
 library:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="3.5" width="7" height="7" rx="1.6"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.6"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.6"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.6"/></svg>',
 steam:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4.5" width="18" height="12" rx="2"/><path d="M8 20.5h8M12 16.5v4"/><path d="m9 10.5 2 2 4-4"/></svg>',
 owned:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4v16M10 4v16M15 5l4.5 15"/></svg>',
 emulators:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7.5 7h9a5 5 0 0 1 5 5v1.5a4 4 0 0 1-7.2 2.4L13.5 15h-3l-.8.9A4 4 0 0 1 2.5 13.5V12a5 5 0 0 1 5-5z"/><path d="M7.5 10v4M5.5 12h4M16 11h.01M18 13h.01"/></svg>',
 accounts:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18.5 14.5a6.5 6.5 0 0 1 3 5.5"/></svg>',
 settings:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>',
 sun:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
 moon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>',
 stats:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 20V10M12 20V4M6 20v-6"/></svg>',
 reviews:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/><path d="m15 5 3 3"/></svg>',
 dice:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.2" fill="currentColor"/><circle cx="15.5" cy="8.5" r="1.2" fill="currentColor"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/><circle cx="8.5" cy="15.5" r="1.2" fill="currentColor"/><circle cx="15.5" cy="15.5" r="1.2" fill="currentColor"/></svg>'
};
function isDark(){const t=state.settings?.preferences?.theme||'system';return t==='dark'||t==='system'&&!!globalThis.matchMedia?.('(prefers-color-scheme: dark)').matches;}
function topbar(){const q=UI.view==='steam'?{id:'sq',v:UI.steamQ,p:T("ui.b4be6bb1a14e")}:UI.view==='owned'?{id:'owned-q',v:UI.ownedQ||'',p:T("ui.f7f7da027408")}:UI.view==='reviews'?{id:'reviews-q',v:UI.reviewsQ||'',p:'Filtrar suas reviews por jogo, plataforma ou nota…'}:{id:'q',v:UI.q,p:T("ui.33466574de33")};const dark=isDark();
 const libActive=['library','steam','owned'].includes(UI.view),setActive=['settings','accounts','emulators'].includes(UI.view);
 const navItems=[['library',T("ui.46fe3188dac1"),libActive],['reviews','Reviews',UI.view==='reviews'],['stats','Estatísticas',UI.view==='stats'],['settings',T("ui.871f24c4cdaf"),setActive]];
 const navPills=`<button type="button" class="top-nav-brand" data-act="go" data-v="stats" title="Ir para Estatísticas & Perfil">${EMBER_CREST_SVG.replaceAll('cd-ec','cd-ec-cls')}${CINDER_WORDMARK_HTML}</button><nav class="top-nav-pills">${navItems.map(([v,l,on])=>`<button type="button" class="${on?'on':''}" data-act="go" data-v="${v}">${esc(l)}</button>`).join('')}</nav>`;
 return `<header class="topbar" id="nav">${navPills}<label class="tsearch">${I.search}<input id="${q.id}" placeholder="${esc(q.p)}" aria-label="${esc(q.p)}" value="${esc(q.v)}" autocomplete="off"><button type="button" class="tsearch-kbd" data-act="spotlight" title="Busca rápida global (Ctrl+K)" aria-label="Busca rápida global">Ctrl K</button></label><div class="grow"></div>
  <span class="bgchip" id="bgchip" role="status" ${UI.bg?.search||UI.bg?.art?'':'hidden'}><i></i><span>${esc(UI.bg?.search||UI.bg?.art||'')}</span></span><div class="top-icons"><button class="ticon cd-prism-switch-btn" data-act="ui-mode-set" data-mode="prism" title="Alternar para modo PRISM (Console OS)" aria-label="Alternar para modo PRISM">✨</button><button class="ticon cd-ember-switch-btn" data-act="ui-mode-set" data-mode="ember" title="Alternar para modo EMBER (Obsidiana & Brasas)" aria-label="Alternar para modo EMBER">🔥</button><button class="ticon" data-act="add-game" title="${T("ui.94ba220f7ea8")}" aria-label="${T("ui.94ba220f7ea8")}">${I.plus}</button><button class="ticon" data-act="theme-toggle" title="${T('top.theme')}" aria-label="${T('top.theme')}">${dark?NI.sun:NI.moon}</button></div></header>`;}
function winDragBar(){
  if(!globalThis.taigaDesktop?.isDesktop)return '';
  const icon=EMBER_CREST_SVG.replaceAll('cd-ec','cd-ec-win');
  const tag=isEmber()?'EMBER':isPrism()?'PRISM':'CLÁSSICO';
  return `<div class="cd-win-dragbar" data-act="win-dragbar">
    <div class="cd-win-drag-l" aria-hidden="true">${icon}<span class="cd-win-brand"><span class="w1">CINDER</span> <span class="w2">DECK</span><em> // ${tag}</em></span></div>
    <div class="cd-win-dots" role="group" aria-label="Controles da janela">
      <button type="button" class="cd-win-dot cd-win-dot-min" data-act="win-min" title="Minimizar" aria-label="Minimizar janela"><span>−</span></button>
      <button type="button" class="cd-win-dot cd-win-dot-max" data-act="win-max" title="Tela inteira / Maximizar" aria-label="Maximizar ou restaurar janela"><span>⤢</span></button>
      <button type="button" class="cd-win-dot cd-win-dot-close" data-act="win-close" title="Fechar" aria-label="Fechar janela"><span>×</span></button>
    </div>
  </div>`;
}
function shell(body){if(isPrism())return prismShell(body);if(isEmber())return emberShell(body);return `<div class="shell shell-lay-obsidian shell-topnav">${winDragBar()}<div class="main-col">${topbar()}${nav()}${body}</div></div>`;}
// Aba Emuladores: um cartão por emulador, com os jogos dele e as pastas que ele usa.
function loadEmulators(force){if(UI.emuLoading||(UI.emuList&&!force))return;UI.emuLoading=true;api('emulators',{}).then(r=>{UI.emuList=r.items;}).catch(()=>{UI.emuList=UI.emuList||[];}).finally(()=>{UI.emuLoading=false;if(UI.view==='emulators'||(UI.view==='settings'&&UI.settingsTab==='emulators'))render();});if(!UI.emuDownloads&&!UI.emuDlLoading){UI.emuDlLoading=true;api('emulator-downloads',{}).then(r=>{UI.emuDownloads=r.items;if(UI.view==='emulators'||(UI.view==='settings'&&UI.settingsTab==='emulators'))render();}).catch(()=>{});}}
function emulatorsContentHtml(){loadEmulators();const list=UI.emuList||[],short=n=>platformLabel(n).split(' · ')[0],base=f=>String(f).split(/[\\/]/).filter(Boolean).pop()||f;
 const card=e=>{const all=[...new Set(e.platforms.map(short))],plats=all.slice(0,3).join(' · ')+(all.length>3?` +${all.length-3}`:''),armed=UI.emuArm===e.profile;return `<article class="emu-card ${e.found?'':'missing'}"><div class="emu-top"><span class="emu-ic" style="--h:${hueOf(e.name)}"><i>${esc(e.name.replace(/[^A-Za-z0-9]/g,'').slice(0,2).toUpperCase()||'?')}</i>${e.found?`<img src="/emu-icon/${esc(e.profile)}" alt="">`:''}</span><div class="emu-n"><b>${esc(e.name)}</b><small>${e.found?`<i class="ok"></i>${T('emu.ready')}`:`<i></i>${T('emu.missing')}`}</small></div><button class="icon-btn emu-more" data-act="emu-change" data-profile="${esc(e.profile)}" title="${T('emu.change')}" aria-label="${T('emu.change')}">${I.pen}</button><button class="icon-btn emu-more emu-del${armed?' armed':''}" data-act="emu-remove" data-profile="${esc(e.profile)}" title="${armed?T('emu.removeConfirm'):T('emu.remove')}" aria-label="${T('emu.remove')}">${armed?`<span>${T('emu.removeConfirm')}</span>`:I.trash}</button></div>
  <dl class="emu-info"><div><dt>${T('emu.platforms')}</dt><dd>${esc(plats)}</dd></div><div><dt>${T('emu.inCollection')}</dt><dd>${e.games}</dd></div><div class="wide"><dt>${T('emu.folders')}</dt><dd title="${esc(e.folders.join('\n'))}">${e.folders.length?esc(e.folders.slice(0,2).map(base).join(', '))+(e.folders.length>2?` <em>+${e.folders.length-2}</em>`:''):`<span class="muted">${T('emu.noFolderShort')}</span>`}</dd></div></dl>
  ${e.profile==='retroarch'?`<label class="emu-ra-first" title="${T('set.raFirstHint')}"><span class="sw"><input type="checkbox" data-act="ra-first" ${state.settings?.preferences?.retroarchFirst?'checked':''}><span></span></span><span>${T('set.raFirst')}</span></label>`:''}
  <div class="emu-act"><button class="btn btn-primary btn-sm" data-act="emu-scan" data-profile="${esc(e.profile)}" title="${T('emu.scanHint',{platforms:plats})}">${I.search}${T('emu.scan')}</button><button class="btn btn-ghost btn-sm" data-act="emu-games" data-profile="${esc(e.profile)}" ${e.games?'':'disabled'}>${T('emu.viewGames')}</button></div></article>`;};
 const dl=(UI.emuDownloads||[]).filter(d=>!d.configured);
 const menu=UI.emuMenu?`<div class="emu-menu" role="menu"><button data-act="emu-add-file" role="menuitem">${I.file}<span><b>${T('emu.addFile')}</b><small>${T('emu.addFileHint')}</small></span></button><button data-act="emu-add-folder" role="menuitem">${I.folder}<span><b>${T('emu.addFolder')}</b><small>${T('emu.addFolderHint')}</small></span></button><button data-act="emulators-discover" role="menuitem">${I.search}<span><b>${T('emulators.discover')}</b><small>${T('emu.discoverHint')}</small></span></button></div>`:'';
 return `<div class="emu-head cd-emu-subhead"><div><p>${T('emu.lead')}</p></div><div class="emu-add-wrap"><button class="btn btn-primary btn-sm" data-act="emu-add-menu" aria-expanded="${!!UI.emuMenu}" aria-haspopup="menu">${I.plus}${T('set.emuAdd')}<svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m7 10 5 5 5-5"/></svg></button>${menu}</div></div>
  ${UI.emuList?(list.length?`<div class="emu-grid">${list.map(card).join('')}</div>`:`<div class="emu-empty"><b>${T('set.noEmus')}</b><p>${T('emu.emptyHint')}</p><div><button class="btn btn-primary" data-act="emu-add-file">${I.plus}${T('set.emuAdd')}</button><button class="btn btn-ghost" data-act="emulators-discover">${I.search}${T('emulators.discover')}</button></div></div>`):`<div class="emu-grid">${'<article class="emu-card skel"></article>'.repeat(3)}</div>`}
  ${dl.length?`<section class="emu-dl"><div><b>${T('emuDl.label')}</b><small>${T('set.emuDlHint')}</small></div><select class="inp" id="emu-dl">${dl.map(d=>`<option value="${d.profile}">${esc(d.name)}</option>`).join('')}</select><button class="btn btn-ghost" data-act="emulator-download">${T('emuDl.button')}</button></section>`:''}`;}
function emulatorsView(){return `<main class="page emu-page"><div class="page-h"><div><h1>${T('emulators.title')}</h1></div></div>${emulatorsContentHtml()}</main>`;}
async function addEmulator(kind){const picked=await api('pick',{kind});const target=picked.paths?.[0];if(!target)return;const r=await api('emulator-add',{path:target});toast(TX(r.message));UI.emuList=null;await reload();loadEmulators(true);if(r.folders?.length){toast(T('emu.foldersFound',{count:r.folders.length,name:r.name}));await importGames('game',r.folders);UI.emuList=null;loadEmulators(true);}}
function nav(){return `<nav class="mnav">
    <button class="${['library','steam','owned'].includes(UI.view)?'on':''}" data-act="go" data-v="library">${I.pad}${T("ui.46fe3188dac1")}</button>
    <button class="${UI.view==='reviews'?'on':''}" data-act="go" data-v="reviews">${NI.reviews}Reviews</button>
    <button class="${UI.view==='stats'?'on':''}" data-act="go" data-v="stats">${NI.stats}Estatísticas</button>
    <button class="${['settings','accounts','emulators'].includes(UI.view)?'on':''}" data-act="go" data-v="settings">${I.gear}${T('nav.settingsShort')}</button>
  </nav>${state.settings?.steamNeedsRestart&&!UI.injBannerHidden?`<div class="inj-banner" role="status"><span>${T('inj.banner')}</span><button class="btn btn-primary btn-sm" data-act="inj-restart">${T('inj.restart')}</button><button class="icon-btn" data-act="inj-banner-hide" aria-label="${T("ui.7b2006fd7af8")}">${I.x}</button></div>`:''}`;
}
// Jogo de loja não instalado: Instalar, progresso e Cancelar (mesmo estado da página do jogo na Steam).
function installBox(g,st){st=st||{state:'none'};const store=g.storeLabel||'';
 const errText=st=>st.errorCode&&['disk','path','uplay','auth','notfound'].includes(st.errorCode)?T('sinst.err.'+st.errorCode,{free:String(Number(st.errorValues?.free||0).toFixed(1)),need:String(Number(st.errorValues?.need||0).toFixed(1))}):esc(st.error||'');
 if(st.state==='installing'||st.state==='paused'){const pct=Math.max(0,Math.min(100,Number(st.percent)||0)),mb=v=>v>=1024?(v/1024).toFixed(1)+' GB':Math.round(v)+' MB';
  const label=st.state==='paused'?T('sinst.paused'):st.phase==='tool'?T('sinst.tool'):st.phase==='preparing'?T('sinst.preparing'):st.phase==='finishing'?T('sinst.finishing'):T('sinst.downloading');
  return `${I.download||I.plus}<div class="inst-main"><b>${label}</b><div class="inst-bar"><span style="width:${pct}%"></span></div><small>${T('sinst.progress',{percent:pct.toFixed(pct<10?1:0)})}${st.totalMiB?' · '+mb(st.downloadedMiB||0)+' / '+mb(st.totalMiB):''}${st.eta&&st.phase==='downloading'?' · '+T('sinst.eta',{eta:st.eta}):''}</small></div>${st.state==='paused'?`<button class="btn btn-primary btn-sm" data-act="store-install" data-id="${g.id}">${T('sinst.resume')}</button>`:`<button class="btn btn-white btn-sm" data-act="store-install-pause" data-id="${g.id}">${T('sinst.pause')}</button>`}<button class="btn btn-ghost btn-sm" data-act="store-install-cancel" data-id="${g.id}">${T('sinst.cancel')}</button>`;}
 if(st.state==='external')return `${I.info||I.check}<span>${T(st.store==='xbox'?'sinst.externalXbox':'sinst.externalEpic')}</span><button class="btn btn-white btn-sm" data-act="store-install-cancel" data-id="${g.id}">${T('sinst.stopWatching')}</button>`;
 if(st.state==='error')return `${I.warn}<span>${T('sinst.error')} ${errText(st)}</span><button class="btn btn-white btn-sm" data-act="store-install" data-id="${g.id}">${T('sinst.retry')}</button>`;
 return `${I.info||I.check}<span>${T(st.store==='xbox'?'sinst.notInstalledXbox':st.method==='launcher'?'sinst.notInstalledLauncher':'sinst.notInstalled',{store:esc(store)})}</span><button class="btn btn-primary btn-sm" data-act="store-install" data-id="${g.id}">${T('sinst.install')}</button>`;}
let installPoll=null;
function watchInstall(){if(installPoll)return;installPoll=setInterval(async()=>{const box=$('#inst-box');if(!box){clearInterval(installPoll);installPoll=null;return;}const id=box.dataset.id;let st;try{st=await api('store-install-state',{id});}catch{return;}
 if(st.state==='installed'){clearInterval(installPoll);installPoll=null;toast(T('sinst.done'));await reload();if($('#inst-box'))openDetail(id);return;}
 const g=G(id);if(g){g.install=st;box.innerHTML=installBox(g,st);}if(!['installing','external'].includes(st.state)){clearInterval(installPoll);installPoll=null;}},1500);}
const normDupTitle=t=>String(t||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[™®©]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
function dupClusters(list){
  const byTitle=new Map(),bySteam=new Map(),parent=list.map((_,i)=>i);
  const find=i=>{while(parent[i]!==i){parent[i]=parent[parent[i]];i=parent[i];}return i;};
  const unite=(a,b)=>{const ra=find(a),rb=find(b);if(ra!==rb)parent[Math.max(ra,rb)]=Math.min(ra,rb);};
  list.forEach((g,i)=>{
    const nt=normDupTitle(g.canonicalName||g.title);
    if(nt){if(byTitle.has(nt))unite(i,byTitle.get(nt));else byTitle.set(nt,i);}
    const sid=!g.native?Number(g.steamLink?.appId||g.metadataSteamAppId||0):(!g.shortcut?Number(g.appId||0):0);
    if(sid>0){if(bySteam.has(sid))unite(i,bySteam.get(sid));else bySteam.set(sid,i);}
  });
  const clusters=new Map();
  list.forEach((g,i)=>{const r=find(i);if(!clusters.has(r))clusters.set(r,[]);clusters.get(r).push(g);});
  return {clusters,find};
}
function dupCopyRank(g){
  return (!g.notInstalled&&g.available&&g.launchReady?1000:0)+(g.inSteam&&!g.syncNeeded?100:0)+(Number(g.playtime?.seconds||0)>0?10:0);
}
function gameDuplicates(g){
  if(!g)return [];
  const all=S.games.filter(x=>!x.hidden&&!x.demo);
  const idx=all.findIndex(x=>x.id===g.id);
  if(idx<0)return [];
  const {clusters,find}=dupClusters(all);
  const grp=clusters.get(find(idx))||[];
  return [...grp].sort((a,b)=>dupCopyRank(b)-dupCopyRank(a)||Number(b.playtime?.seconds||0)-Number(a.playtime?.seconds||0));
}
function groupDuplicateGames(list){
  if(!UI.groupDups||UI.selectMode)return {items:list,hiddenCount:0};
  const {clusters}=dupClusters(list);
  const items=[];
  for(const grp of clusters.values()){
    if(grp.length===1){items.push(grp[0]);continue;}
    const sorted=[...grp].sort((a,b)=>dupCopyRank(b)-dupCopyRank(a)||Number(b.playtime?.seconds||0)-Number(a.playtime?.seconds||0));
    items.push({...sorted[0],_dups:sorted});
  }
  return {items,hiddenCount:list.length-items.length};
}
function cardIssue(g){const list=(g.problems||[]).filter(p=>['FILE_MISSING','EMULATOR_MISSING','NEEDS_REVIEW','NOT_INSTALLED'].includes(p)).map(p=>T('status.'+p));if(g.accountNeed)list.push(T('card.needAccount',{name:ACC_NAMES?.[g.accountNeed]||g.accountNeed}));return list;}
function card(g){const on=g.inSteam&&!g.syncNeeded,issues=cardIssue(g);
  const plat=gamePlat(g);
  const secs=Number(g.playtime?.seconds||0);
  const hrs=secs>=3600?(secs/3600).toFixed(1)+'h':secs>=60?Math.round(secs/60)+'m':'';
  const rv=g.userReview||{};
  const stars=rv.rating?`<span class="ygp-stars" title="Sua nota: ${fmtRating(rv.rating)}/5 (${fmtRating10(rv.rating)}/10)">${renderStarsHtml(rv.rating)}</span>`:'';
  const hltbMain=Number(g.hltb?.main||0);
  const hltbBadge=hltbMain>0?`<span class="cd-hltb-pill ${hltbMain<=10?'short':''}" title="HowLongToBeat: História Principal (~${hltbMain}h)">⚡ ${hltbMain}h</span>`:'';
  const dupBadge=g._dups&&g._dups.length>1?`<span class="cd-dup-pill" title="${esc('Versões agrupadas: '+g._dups.map(x=>x.storeLabel||gamePlat(x)).join(' · '))}">⧉ ${g._dups.length} versões</span>`:'';
  const coverArt=art(g,'cover',true);
  const metaHtml=`${stars}${hltbBadge}${dupBadge}${hrs?`<span>◷ ${hrs}</span>`:''}<span class="${on?'ygp-ok':'ygp-pend'}">${on?'● Steam':'• Local'}</span>`;
  return `<div class="card ${isPrism()&&UI.viewMode==='grid'?'cd-prism-holo':''} ${UI.selectMode?'selectable':''} ${selection.has(g.id)?'selected':''}" role="button" tabindex="0" data-act="open" data-id="${g.id}" aria-label="${esc(g.title)}">
    <div class="cover">${coverArt}${plat?`<span class="ygp-plat">${esc(plat)}</span>`:''}${issues.length?`<span class="cv-issue" title="${esc(issues.join(' · '))}" aria-label="${esc(issues.join(' · '))}"></span>`:''}
      ${UI.selectMode?`<span class="selection-mark ${selection.has(g.id)?'on':''}" aria-hidden="true">${selection.has(g.id)?I.check:''}</span>`:''}
      ${on?'':`<button class="qa" data-act="toggle-steam" data-id="${g.id}" aria-label="${T('cli.addNamed',{title:esc(g.title)})}" title="${T("ui.e04fb2ae829a")}">${I.plus}</button>`}
      <button class="pen" data-act="edit" data-id="${g.id}" aria-label="${T("ui.ea1c35769b70")}" title="${T("ui.ea1c35769b70")}">${I.pen}</button>
      <div class="ygp-cov-foot"><span class="ygp-cov-t">${esc(g.title)}</span><div class="ygp-cov-m">${metaHtml}</div></div>
    </div>
  </div>`;
}
function listRow(g){
  const on=g.inSteam&&!g.syncNeeded,secs=Number(g.playtime?.seconds||0);
  const hrs=secs>=3600?(secs/3600).toFixed(1)+'h':secs>=60?Math.round(secs/60)+'m':'—';
  const rv=g.userReview||{};
  const canPlay=!g.hidden&&!g.notInstalled&&g.available&&g.launchReady;
  const tags=(g.userTags||[]).slice(0,3).map(t=>`<span class="cd-list-tag">#${esc(t)}</span>`).join('');
  const hltbMain=Number(g.hltb?.main||0);
  const hltbPill=hltbMain>0?`<span class="cd-hltb-pill ${hltbMain<=10?'short':''}" title="HowLongToBeat: História Principal (~${hltbMain}h)">⚡ ${hltbMain}h</span>`:'';
  const dupPill=g._dups&&g._dups.length>1?`<span class="cd-dup-pill" title="${esc('Versões agrupadas: '+g._dups.map(x=>x.storeLabel||gamePlat(x)).join(' · '))}">⧉ ${g._dups.length} versões</span>`:'';
  return `<div class="cd-list-row ${selection.has(g.id)?'sel':''}">
    ${UI.selectMode?`<input type="checkbox" data-select-id="${g.id}" aria-label="${T('aria.select',{title:esc(g.title)})}" ${selection.has(g.id)?'checked':''}>`:''}
    <div class="cd-list-cv">${art(g,'cover',true)}</div>
    <button type="button" class="cd-list-main" data-act="open" data-id="${g.id}">
      <b>${esc(g.title)}</b>
      <span class="cd-list-sub"><i>${esc(gamePlat(g))}</i>${hasEmulator(g)?`<i>${esc(emulatorName(g))}</i>`:''}${dupPill}${hltbPill}${tags}</span>
    </button>
    <span class="cd-list-stat">${rv.status?(RV_LABELS[rv.status]||rv.status):''}${rv.rating?` <em>${renderStarsHtml(rv.rating)}</em>`:''}</span>
    <span class="cd-list-hrs">${hrs}</span>
    <div class="cd-list-act">
      ${canPlay?`<button type="button" class="btn btn-primary btn-sm" data-act="play-game" data-id="${g.id}" title="Jogar">▶</button>`:''}
      <button type="button" class="btn btn-ghost btn-sm" data-act="edit" data-id="${g.id}" title="Editar artes">${I.pen}</button>
      <span class="${on?'ygp-ok':'ygp-pend'}" title="${on?'Na Steam':'Local'}">${on?'●':'•'}</span>
    </div>
  </div>`;
}
const PLATS=()=>state?.settings?.platforms||[];
function platformInfo(key,name){return PLATS().find(p=>key&&p.key===key)||PLATS().find(p=>name&&p.name===name)||null;}
const platShortName=name=>{const p=platformInfo(null,name);return p?p.short:name;};
function platformLabel(name){const legacy={'PlayStation Portable':T("ui.145a8305efe0"),'PlayStation 3':T("ui.63f1a39928a1"),'PlayStation 2':T("ui.4b5baad22a7b"),'PlayStation':T("ui.3e12e25c7f4a"),'PC (Microsoft Windows)':T("ui.f835e8bc3ed0")}[name];if(legacy)return legacy;const p=platformInfo(null,name);return p&&p.short&&p.short!==p.name?p.short+' · '+p.name:(name&&name!=='Não informada'?name:T('cli.unknown'));}
function visibleCollection(){const games=collection(),q=UI.q.trim().toLowerCase(),sf=UI.statusFilter||'all';if(UI.tagFilter&&!games.some(g=>(g.userTags||[]).some(t=>t.toLowerCase()===UI.tagFilter.toLowerCase())))UI.tagFilter='';const tf=UI.tagFilter||'',sm=UI.smartFilter?SMART_PRESETS.find(p=>p.id===UI.smartFilter):null;return games.filter(g=>(!UI.emu||(g.profile||'psp')===UI.emu)&&(!(UI.plats&&UI.plats.length)||UI.plats.includes(g.platformName))&&(!UI.onlyAux||g.suspectedAuxiliary)&&(sf==='all'||(sf==='unplayed'?!(Number(g.playtime?.seconds||0)>0):g.userReview?.status===sf))&&(!tf||(g.userTags||[]).some(t=>t.toLowerCase()===tf.toLowerCase()))&&(!sm||sm.fn(g))&&(!q||g.title.toLowerCase().includes(q)||(g.platformName||'').toLowerCase().includes(q)||(g.userTags||[]).some(t=>t.toLowerCase().includes(q))));}
function batchBar(list){const n=selection.size;return `<div class="batch-bar" role="region" aria-label="${T("ui.6b7ecc8fcaca")}"><label class="check-row"><input type="checkbox" data-batch-all ${list.length&&list.every(g=>selection.has(g.id))?'checked':''}><span>${T("ui.fb734b373909")}${list.length})</span></label><span class="bcount">${T(n===1?'sel.one':'sel.many',{count:`<b>${n}</b>`})}</span><div class="bact"><button class="btn btn-ghost btn-sm" data-act="batch-edit" ${n?'':'disabled'}>${I.pen}Editar em lote</button><button class="btn btn-primary btn-sm" data-act="batch-apply" ${n?'':'disabled'}>${I.plus}${T("ui.28b543e157eb")}</button><button class="btn btn-danger btn-sm" data-act="batch-hide" ${n?'':'disabled'}>${I.trash}${T('detail.remove')}</button><button class="bclose" data-act="select-exit" title="${T('sel.exit')}" aria-label="${T('sel.exit')}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div></div>`;}
const PF_ORDER=['Nintendo','Sony','Sega','Microsoft',T("ui.31080caac3bd"),T("ui.29a9c542c135"),T("ui.abd5386b4180")];
function platFamily(n){n=(n||'').toLowerCase();if(/pc engine|turbografx|atari|neo.?geo|arcade|3do|commodore|amiga/.test(n))return T("ui.29a9c542c135");if(/nintendo|game ?boy|gamecube|wii|switch|famicom|snes|\bnes\b|3ds|\bds\b/.test(n))return 'Nintendo';if(/playstation|psp|vita|\bps[0-9]/.test(n))return 'Sony';if(/sega|genesis|mega drive|saturn|dreamcast|master system|game gear/.test(n))return 'Sega';if(/xbox/.test(n))return 'Microsoft';if(/\bpc\b|windows|dos|linux|mac/.test(n))return T("ui.31080caac3bd");return T("ui.abd5386b4180");}
function platShort(p){return platformLabel(p).split(' · ')[0];}
function gamePlat(g){return g.storeLabel||platShort(g.platformName);}
function platformSearch(games,p){return [platformLabel(p),...new Set(games.filter(g=>g.platformName===p).map(emulatorName))].join(' ').toLowerCase();}
function platPop(games){
 const q=(UI.platQ||'').trim().toLowerCase(),sel=UI.plats||[],cnt={};games.forEach(g=>{if(g.platformName)cnt[g.platformName]=(cnt[g.platformName]||0)+1;});
 const fam={};Object.keys(cnt).sort((a,b)=>platShort(a).localeCompare(platShort(b))).forEach(p=>{(fam[platFamily(p)]??=[]).push(p);});
 const matches=p=>!q||platformSearch(games,p).includes(q);
 const body=PF_ORDER.filter(f=>fam[f]).map(f=>`<div class="pp-fam" ${fam[f].some(matches)?'':'hidden'}>${f}</div>${fam[f].map(p=>`<label class="pl-item" data-n="${esc(platformSearch(games,p))}" ${matches(p)?'':'hidden'}><input type="checkbox" data-plat="${esc(p)}" ${sel.includes(p)?'checked':''}><span>${esc(platformLabel(p))}</span><em>${cnt[p]}</em></label>`).join('')}`).join('');

 return `<div class="plat-pop" role="dialog" aria-label="${T("ui.bce71e9a9f06")}"><div class="pp-search">${I.search}<input class="inp" id="plat-q" placeholder="${T("ui.f9a3f3ddfa0a")}" autocomplete="off" value="${esc(UI.platQ||'')}"></div><div class="pp-list">${body}<p class="pp-empty" ${Object.keys(cnt).some(matches)?'hidden':''}>${T("ui.7b25dcd7be5b")}</p></div><div class="pp-foot"><button class="link-btn" data-act="plat-clear" ${sel.length?'':'disabled'}>${T("ui.1c593aeac6ff")}</button><button class="btn btn-primary btn-sm" data-act="plat-menu">${T("ui.13e7b0545de4")}</button></div></div>`;
}
const GROUP_OPTIONS=[['none','Sem agrupamento'],['status','Status'],['platform','Plataforma'],['store','Loja'],['year','Ano'],['rating','Nota'],['genre','Gênero']];
const groupLabel=k=>(GROUP_OPTIONS.find(x=>x[0]===k)||['none','Sem agrupamento'])[1];
function groupCollectionItems(items,mode){
  const buckets=new Map();
  const push=(key,label,sortRank,g)=>{
    if(!buckets.has(key))buckets.set(key,{key,label,sortRank,items:[]});
    buckets.get(key).items.push(g);
  };
  const stOrder={playing:1,backlog:2,finished:3,completed:4,nostalgia:5,dropped:6,'':99};
  for(const g of items){
    if(mode==='status'){
      const st=String(g.userReview?.status||'');
      const lbl=st?(RV_LABELS[st]||st):'⏳ Sem status';
      push(`status:${st||'none'}`,lbl,stOrder[st]??50,g);
    }else if(mode==='platform'){
      const p=gamePlat(g)||platShort(g.platformName)||'Sem plataforma';
      push(`plat:${p}`,p,p==='Sem plataforma'?999:0,g);
    }else if(mode==='store'){
      const st=g.storeLabel||(g.inSteam?'Steam (Atalho)':(g.demo?'Demonstração':'Local / Emulador'));
      push(`store:${st}`,st,0,g);
    }else if(mode==='year'){
      const yRaw=String(g.year||String(g.metadata?.release||'').slice(0,4)||'').trim();
      const yNum=/^\d{4}$/.test(yRaw)?Number(yRaw):0;
      push(`year:${yNum||'none'}`,yNum?String(yNum):'📅 Sem ano',yNum?(10000-yNum):99999,g);
    }else if(mode==='rating'){
      const r=clampHalfRating(g.userReview?.rating||0);
      if(!r){push('rating:0','☆ Sem nota',99,g);}
      else{
        const b=r>=4.75?5:r>=4?4:r>=3?3:r>=2?2:1;
        const lbl={5:'★ 5.0 · Obra-prima',4:'★ 4.0 – 4.5 · Ótimo',3:'★ 3.0 – 3.5 · Bom',2:'★ 2.0 – 2.5 · Regular',1:'★ 0.5 – 1.5 · Fraco'}[b];
        push(`rating:${b}`,lbl,10-b,g);
      }
    }else if(mode==='genre'){
      const gen=(Array.isArray(g.metadata?.genres)&&g.metadata.genres[0])||String(g.metadata?.genre||'').split(',')[0].trim()||'Sem gênero';
      push(`genre:${gen}`,gen,gen==='Sem gênero'?999:0,g);
    }
  }
  return [...buckets.values()].sort((a,b)=>(a.sortRank-b.sortRank)||a.label.localeCompare(b.label,'pt-BR'));
}
function libHead(games){
 const sel=UI.plats||[],aux=games.filter(g=>g.suspectedAuxiliary).length,nPlat=new Set(games.map(g=>g.platformName).filter(Boolean)).size;
 // 2.2.5: filtros como ícones na linha das abas (menos botões grandes no topo).
 const platTitle=sel.length===0?T("ui.7a46b4a54a43"):sel.length===1?platShort(sel[0]):T('cli.platforms',{count:sel.length});
 const trig=nPlat>1||sel.length||UI.platOpen?`<div class="plat-wrap"><button class="ibtn ${sel.length?'on':''}" data-act="plat-menu" aria-expanded="${!!UI.platOpen}" aria-haspopup="dialog" title="${esc(platTitle)}" aria-label="${esc(platTitle)}">${I.pad}${sel.length?`<b>${sel.length}</b>`:''}</button>${UI.platOpen?platPop(games):''}</div>`:'';
 const auxChip=aux||UI.onlyAux?`<button class="fchip aux ${UI.onlyAux?'on':''}" data-act="aux-toggle" aria-pressed="${!!UI.onlyAux}" title="${T("ui.0e61a26dfbf2")}">${I.warn}${T("ui.3344fca6cc76")}<em>${aux}</em></button>`:'';
 const note=UI.onlyAux?`<div class="aux-note">${I.info}<p><b>${T("ui.509d945daea4")}</b>${T("ui.f67fd805010c")}</p><button class="btn btn-ghost btn-sm" data-act="aux-select-all">${T("ui.a54c2fdb6516")}</button></div>`:'';
 const add=games.filter(g=>!g.inSteam||g.syncNeeded).length,tab=UI.libTab||'all',pend=state.games.filter(g=>g.steamLinkPending).length;
 const tabs=`<nav class="ltabs" role="tablist" aria-label="${T('lib.title')}">${[['all',T('lib.tabAll'),games.length],['add',T('lib.tabAdd'),add],['in',T('lib.tabIn'),games.length-add]].map(([k,l,n])=>`<button role="tab" aria-selected="${tab===k}" class="${tab===k?'on':''}" data-act="lib-tab" data-t="${k}">${l}<em>${n}</em></button>`).join('')}${pend?`<button class="ltab-x" data-act="steam-confirm" title="${T('steamConfirm.banner',{count:pend})}"><i></i>${T('lib.confirm',{count:pend})}</button>`:''}</nav>`;
 const extra=[UI.pcPending?.length?`<button class="pill" data-act="pc-review">${T('discover.pcPending',{count:UI.pcPending.length})}</button>`:'',UI.pendingImport?`<button class="pill" data-act="review-pending">${T('discover.pending',{count:UI.pendingImport.IM.items.length})}</button>`:'',UI.discovering?`<span class="pill busy">${T('discover.searching')}…</span>`:'',UI.newCandidates?`<button class="pill" data-act="rescan">${T("ui.dded1e28c28a")} ${UI.newCandidates} ${T("ui.320bd3d92aca")}</button>`:''].join('');
 const SEL='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="m8.5 12 2.5 2.5 4.5-5"/></svg>';
 // 2.2.6: ordenar com menu do próprio programa (o select nativo abria no estilo do Windows).
 const sortKeys=['recent','name','platform','played','hltb'],cur=UI.sort||'recent';
 const grpCur=UI.groupBy||'none';
 const grpIcon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 3 7.5 12 12l9-4.5Z"/><path d="m3 12 9 4.5 9-4.5"/><path d="m3 16.5 9 4.5 9-4.5"/></svg>';
 const groupSel=`<div class="group-wrap"><button class="ibtn ${grpCur!=='none'||UI.groupOpen?'on':''}" data-act="group-menu" aria-haspopup="menu" aria-expanded="${!!UI.groupOpen}" title="${esc('Agrupar por: '+groupLabel(grpCur))}" aria-label="${esc('Agrupar por: '+groupLabel(grpCur))}">${grpIcon}${grpCur!=='none'?'<i class="cd-grp-dot" aria-hidden="true"></i>':''}</button>${UI.groupOpen?`<div class="sort-pop group-pop" role="menu"><small>Agrupar por</small>${GROUP_OPTIONS.map(([k,l])=>`<button role="menuitemradio" aria-checked="${grpCur===k}" class="${grpCur===k?'on':''}" data-act="group-set" data-g="${k}"><span>${l}</span>${grpCur===k?I.check:''}</button>`).join('')}</div>`:''}</div>`;
 const sortSel=`<div class="sort-wrap"><button class="ibtn ${UI.sortOpen?'on':''}" data-act="sort-menu" aria-haspopup="menu" aria-expanded="${!!UI.sortOpen}" title="${esc(T('sort.label')+': '+sortLabel(cur))}" aria-label="${esc(T('sort.label')+': '+sortLabel(cur))}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 4v16M3.5 16.5 7 20l3.5-3.5M14 6h7M14 12h5M14 18h3"/></svg></button>${UI.sortOpen?`<div class="sort-pop" role="menu"><small>${T('sort.label')}</small>${sortKeys.map(k=>`<button role="menuitemradio" aria-checked="${cur===k}" class="${cur===k?'on':''}" data-act="sort-set" data-s="${k}"><span>${sortLabel(k)}</span>${cur===k?I.check:''}</button>`).join('')}</div>`:''}</div>`;
 const emuChip=UI.emu?`<button class="fbtn on" data-act="emu-clear" title="${T('emu.clearFilter')}">${esc((state.settings.profiles||{})[UI.emu]?.name||UI.emu)}<svg class="x" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button>`:'';
 const selBtn=`<button class="ibtn ${UI.selectMode?'on':''}" data-act="select-mode" title="${UI.selectMode?T("ui.7ca3718e7857"):T("ui.7afd78e8bd3b")}" aria-label="${UI.selectMode?T("ui.7ca3718e7857"):T("ui.7afd78e8bd3b")}" aria-pressed="${!!UI.selectMode}">${SEL}</button>`;
 const isList=UI.viewMode==='list',isCf=UI.viewMode==='coverflow';
 const cfBtn=(isPrism()||isEmber())?`<button class="ibtn ${isCf?'on':''}" data-act="view-mode-cf" title="Visualizar em CoverFlow 3D" aria-label="CoverFlow 3D">◈</button>`:'';
 const viewBtn=`<button class="ibtn ${isList?'on':''}" data-act="view-mode" title="${isList?'Alternar para Grade':'Alternar para Lista detalhada'}" aria-label="Alternar Grade/Lista">${isList?I.lib:'☰'}</button>`;
 const dupTotal=games.length-dupClusters(games).clusters.size;
 const dupBtn=dupTotal>0?`<button type="button" class="cd-dup-toggle ${UI.groupDups?'on':''}" data-act="toggle-group-dups" title="Agrupar cópias duplicadas do mesmo jogo em 1 card">${UI.groupDups?`⧉ Agrupados (-${dupTotal})`:`⧉ Agrupar (${dupTotal})`}</button>`:'';
 const zoomPills=!isList&&!isCf?`<div class="cd-zoom-pills" role="group" aria-label="Tamanho das capas">${[['s','P'],['m','M'],['l','G']].map(([z,l])=>`<button type="button" class="${UI.cardZoom===z?'on':''}" data-act="card-zoom" data-z="${z}" title="Tamanho ${l}">${l}</button>`).join('')}</div>`:'';
 const sf=UI.statusFilter||'all',tf=UI.tagFilter||'',smf=UI.smartFilter||'';
 const allTags=[...new Set(games.flatMap(g=>g.userTags||[]))].sort((a,b)=>a.localeCompare(b));
 const statusChips=[['all','Todos'],['playing','🎮 Jogando'],['backlog','📚 Backlog'],['finished','🏁 Finalizados'],['completed','🏆 100%'],['unplayed','✨ Não jogados']].map(([k,l])=>`<button type="button" class="cd-fchip ${sf===k?'on':''}" data-act="status-filter" data-sf="${k}">${l}</button>`).join('');
 const tagChips=allTags.map(tag=>`<button type="button" class="cd-fchip tag ${tf.toLowerCase()===tag.toLowerCase()?'on':''}" data-act="tag-filter" data-tag="${esc(tag)}">#${esc(tag)}</button>`).join('');
 const smartChips=SMART_PRESETS.map(p=>`<button type="button" class="cd-fchip smart ${smf===p.id?'on':''}" data-act="smart-filter" data-sm="${p.id}">${p.label}</button>`).join('');
 const savedCols=loadSmartCols();
 const isSavedOn=sc=>sf===(sc.status||'all')&&tf===(sc.tag||'')&&smf===(sc.smart||'')&&JSON.stringify(sel)===JSON.stringify(sc.plats||[])&&(UI.libTab||'all')===(sc.libTab||'all');
 const savedChips=savedCols.map(sc=>`<span class="cd-fchip saved ${isSavedOn(sc)?'on':''}" data-act="smart-apply" data-sc-id="${esc(sc.id)}" role="button" tabindex="0">📌 ${esc(sc.name)}<button type="button" data-act="smart-del" data-sc-id="${esc(sc.id)}" title="Remover coleção" aria-label="Remover coleção">×</button></span>`).join('');
 const canSaveCol=sf!=='all'||!!tf||!!smf||sel.length>0||(UI.libTab&&UI.libTab!=='all');
 const saveColBtn=canSaveCol?`<button type="button" class="cd-fchip smart" data-act="smart-save">＋ Salvar coleção</button>`:'';
 const smartStrip=`<div class="cd-smart-strip">${smartChips}${savedChips}${saveColBtn}</div>`;
 let shortBar='';
 if(smf==='weekend-short'){
  const maxH=UI.shortMaxH||10;
  const withHltb=games.filter(g=>Number(g.hltb?.main||0)>0).length;
  const scan=UI.hltbScan;
  const scanCtrl=scan?.running
   ?`<span class="cd-short-meta">⏳ Buscando HLTB… ${scan.done}/${scan.total} (${scan.found} encontrados)</span><button type="button" class="cd-fchip" data-act="hltb-scan-stop">Parar</button>`
   :`<span class="cd-short-meta">${withHltb} de ${games.length} jogos com duração HLTB</span><button type="button" class="cd-fchip smart" data-act="hltb-scan" title="Consulta em segundo plano a duração média no HowLongToBeat dos jogos que ainda não têm esse dado">🔄 Buscar durações HLTB</button>`;
  shortBar=`<div class="cd-short-bar"><span class="cd-short-lbl">⚡ Campanha:</span>${[5,8,10,15].map(h=>`<button type="button" class="cd-fchip ${maxH===h?'on':''}" data-act="short-max" data-h="${h}">≤ ${h}h</button>`).join('')}<button type="button" class="cd-fchip ${UI.shortHideDone?'on':''}" data-act="short-hide-done">🙈 Ocultar zerados</button>${scanCtrl}</div>`;
 }
 return `<div class="lh2"><div class="lh2-row"><h2>${T('lib.title')}</h2><div class="grow"></div>${emuChip}<button class="btn btn-ghost" data-act="auto-art-all" title="Pesquisa e baixa automaticamente Capas, Banners, Logos e Ícones de todos os jogos e aplica na Steam">✨ Buscar artes automaticamente</button><button class="btn btn-primary" data-act="add-game">${I.plus}<span>${T("ui.94ba220f7ea8")}</span></button></div><div class="lbar">${tabs}<div class="ltools">${sel.length?`<button class="link-btn" data-act="plat-clear">${T("ui.765fbe39a2a7")}</button>`:''}${auxChip}${dupBtn}${trig}${groupSel}${sortSel}${zoomPills}${cfBtn}${viewBtn}${selBtn}</div></div><div class="cd-filter-strip">${statusChips}${tagChips}</div>${smartStrip}${shortBar}${extra?`<div class="lh2-extra">${extra}</div>`:''}</div>${note}${UI.selectMode?batchBar(visibleCollection()):''}`;
}
// Faixa de cima: divulgação do programa (comunidade, enviar tudo, conquistas), trocando sozinha.
// Links de apoio: preencha os que existirem; botões sem link aparecem como "em breve".
const LINKS={discord:'',donate:''};
const PIX={name:'CINDER DECK',city:'BRASIL'};
function supportList(){return [];}
function supportDue(){return false;}
function supportDialog(){return false;}

function pixCode(key,{name=PIX.name,city=PIX.city}={}){const f=(id,v)=>id+String(v.length).padStart(2,'0')+v;const clean=(v,n)=>String(v).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^A-Za-z0-9 ]/g,'').toUpperCase().slice(0,n).trim();
 const body=f('00','01')+f('26',f('00','br.gov.bcb.pix')+f('01',key))+f('52','0000')+f('53','986')+f('58','BR')+f('59',clean(name,25))+f('60',clean(city,15))+f('62',f('05','***'))+'6304';
 let crc=0xFFFF;for(let i=0;i<body.length;i++){crc^=body.charCodeAt(i)<<8;for(let b=0;b<8;b++)crc=crc&0x8000?((crc<<1)^0x1021)&0xFFFF:(crc<<1)&0xFFFF;}return body+crc.toString(16).toUpperCase().padStart(4,'0');}
function pixDialog(key){const code=pixCode(key);let svg='';try{const qr=globalThis.qrcode(0,'M');qr.addData(code);qr.make();svg=qr.createSvgTag({cellSize:6,margin:2,scalable:true});}catch{}
 modal(`<div class="sheet dlg pix-dlg" role="dialog" aria-modal="true" aria-labelledby="pix-t"><button class="icon-btn close" data-act="close" aria-label="${T('ui.7b2006fd7af8')}">${I.x}</button><div class="pix-head"><img src="/img/pay/pix.png" alt=""><h2 id="pix-t">${T('pix.title')}</h2></div><p>${T('pix.lead')}</p>${svg?`<div class="pix-qr">${svg}</div>`:''}<div class="pix-key"><small>${T('pix.key')}</small><code>${esc(key)}</code></div><div class="dlg-foot"><button class="btn btn-ghost" data-act="sup-copy" data-text="${esc(key)}">${T('pix.copyKey')}</button><button class="btn btn-primary" data-act="sup-copy" data-text="${esc(code)}">${T('pix.copyCode')}</button></div></div>`,'pix');}
const PROMO_ART={
 add:`<svg viewBox="0 0 420 280" fill="none" aria-hidden="true"><defs><linearGradient id="pa-c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF7A84"/><stop offset="1" stop-color="#B3101E"/></linearGradient></defs>
  <g transform="rotate(-13 150 150)"><rect x="78" y="70" width="112" height="164" rx="14" fill="#fff" fill-opacity=".1" stroke="#fff" stroke-opacity=".3" stroke-width="1.5"/><rect x="92" y="190" width="60" height="7" rx="3.5" fill="#fff" fill-opacity=".35"/><rect x="92" y="204" width="40" height="7" rx="3.5" fill="#fff" fill-opacity=".22"/></g>
  <g transform="rotate(11 300 150)"><rect x="246" y="68" width="112" height="164" rx="14" fill="#fff" fill-opacity=".1" stroke="#fff" stroke-opacity=".3" stroke-width="1.5"/><rect x="260" y="188" width="60" height="7" rx="3.5" fill="#fff" fill-opacity=".35"/><rect x="260" y="202" width="40" height="7" rx="3.5" fill="#fff" fill-opacity=".22"/></g>
  <rect x="150" y="34" width="124" height="182" rx="16" fill="#fff"/><rect x="160" y="44" width="104" height="112" rx="10" fill="url(#pa-c)"/>
  <path d="M185 112c0-10 7-17 16-17h22c9 0 16 7 16 17 0 9-5 15-11 15-4 0-6-3-9-6h-14c-3 3-5 6-9 6-6 0-11-6-11-15z" fill="#fff" fill-opacity=".92"/><path d="M197 106v10M192 111h10" stroke="#C81424" stroke-width="3" stroke-linecap="round"/><circle cx="224" cy="108" r="3" fill="#C81424"/><circle cx="231" cy="114" r="3" fill="#C81424"/>
  <rect x="160" y="168" width="78" height="9" rx="4.5" fill="#1B1B1F" fill-opacity=".85"/><rect x="160" y="184" width="52" height="8" rx="4" fill="#1B1B1F" fill-opacity=".3"/>
  <circle cx="268" cy="214" r="30" fill="#121212"/><path d="M268 201v26M255 214h26" stroke="#fff" stroke-width="4.5" stroke-linecap="round"/>
  <circle cx="330" cy="52" r="5" fill="#fff" fill-opacity=".5"/><circle cx="96" cy="250" r="4" fill="#fff" fill-opacity=".45"/></svg>`,
 ach:`<div class="ach-orb"><img src="/img/trophy-steam.webp" alt="" draggable="false"></div>`,
 donate:`<svg viewBox="0 0 420 280" fill="none" aria-hidden="true"><defs><linearGradient id="pd-c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#E9F7EF"/></linearGradient><linearGradient id="pd-h" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FF7AA2"/><stop offset="1" stop-color="#E5195E"/></linearGradient><linearGradient id="pd-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE48A"/><stop offset="1" stop-color="#F2A900"/></linearGradient></defs>
  <ellipse cx="214" cy="236" rx="120" ry="14" fill="#000" fill-opacity=".18"/>
  <path d="M138 104h150v70c0 34-28 62-62 62h-26c-34 0-62-28-62-62z" fill="url(#pd-c)"/><path d="M288 124h16c16 0 26 12 26 26s-10 26-26 26h-18" stroke="#fff" stroke-width="12" stroke-linecap="round"/>
  <rect x="130" y="94" width="166" height="20" rx="10" fill="#fff"/>
  <path d="M213 196c-22-14-36-26-36-42 0-11 8-19 18-19 8 0 14 5 18 11 4-6 10-11 18-11 10 0 18 8 18 19 0 16-14 28-36 42z" fill="url(#pd-h)"/>
  <path d="M178 76c-6-10 6-16 0-28M212 72c-6-10 6-16 0-28M246 76c-6-10 6-16 0-28" stroke="#fff" stroke-opacity=".7" stroke-width="5" stroke-linecap="round"/>
  <g transform="translate(330 196)"><ellipse cx="0" cy="10" rx="26" ry="9" fill="#B07800"/><rect x="-26" y="-2" width="52" height="12" fill="#D99400"/><ellipse cx="0" cy="-2" rx="26" ry="9" fill="url(#pd-g)"/><ellipse cx="0" cy="-16" rx="26" ry="9" fill="#D99400"/><rect x="-26" y="-28" width="52" height="12" fill="#E5A300"/><ellipse cx="0" cy="-28" rx="26" ry="9" fill="url(#pd-g)"/><path d="M-5-28h10" stroke="#B07800" stroke-width="3" stroke-linecap="round"/></g>
  <circle cx="96" cy="70" r="6" fill="#fff" fill-opacity=".5"/><circle cx="352" cy="62" r="4" fill="#fff" fill-opacity=".45"/><circle cx="84" cy="200" r="4" fill="#fff" fill-opacity=".35"/></svg>`};
// Ilustrações próprias do primeiro uso, da tela Contas e de Adicionar jogos (SVG, sem imagens externas).
const ILL={
 globe:`<svg viewBox="0 0 420 300" fill="none" aria-hidden="true"><circle cx="196" cy="156" r="96" fill="#fff" fill-opacity=".14" stroke="#fff" stroke-opacity=".5" stroke-width="3"/><ellipse cx="196" cy="156" rx="42" ry="96" stroke="#fff" stroke-opacity=".5" stroke-width="3"/><path d="M100 156h192M114 108h164M114 204h164" stroke="#fff" stroke-opacity=".5" stroke-width="3"/>
  <path d="M262 52h96a16 16 0 0 1 16 16v34a16 16 0 0 1-16 16h-58l-18 14v-14h-20a16 16 0 0 1-16-16V68a16 16 0 0 1 16-16z" fill="#fff"/><text x="310" y="94" text-anchor="middle" font-family="Chakra Petch,Plus Jakarta Sans,sans-serif" font-weight="700" font-size="26" fill="#3A44D8">Olá</text>
  <path d="M60 210h78a16 16 0 0 1 16 16v28a16 16 0 0 1-16 16H92l-16 12v-12H60a16 16 0 0 1-16-16v-28a16 16 0 0 1 16-16z" fill="#fff" fill-opacity=".92"/><text x="99" y="248" text-anchor="middle" font-family="Chakra Petch,Plus Jakarta Sans,sans-serif" font-weight="700" font-size="22" fill="#E11D2E">Hi!</text>
  <circle cx="70" cy="70" r="6" fill="#fff" fill-opacity=".5"/></svg>`,
 steam:`<svg viewBox="0 0 420 300" fill="none" aria-hidden="true"><rect x="70" y="60" width="280" height="172" rx="16" fill="#121212"/><rect x="82" y="72" width="256" height="148" rx="8" fill="#26262B"/>
  <rect x="96" y="88" width="50" height="72" rx="6" fill="#E11D2E"/><rect x="156" y="88" width="50" height="72" rx="6" fill="#4C57EC"/><rect x="216" y="88" width="50" height="72" rx="6" fill="#F2B705"/><rect x="276" y="88" width="50" height="72" rx="6" fill="#3CCB7F"/>
  <rect x="96" y="172" width="120" height="10" rx="5" fill="#fff" fill-opacity=".5"/><rect x="96" y="190" width="80" height="10" rx="5" fill="#fff" fill-opacity=".25"/><path d="M180 232h60l10 30h-80z" fill="#121212"/><rect x="150" y="258" width="120" height="10" rx="5" fill="#121212"/>
  <g transform="translate(300 176)"><circle r="34" fill="#fff"/><path d="M-14-16h28v12c0 10-6 17-14 17s-14-7-14-17z" fill="#F2B705"/><rect x="-4" y="12" width="8" height="8" fill="#F2B705"/><rect x="-11" y="19" width="22" height="6" rx="3" fill="#B87900"/></g>
  <circle cx="372" cy="70" r="6" fill="#fff" fill-opacity=".5"/></svg>`,
 folder:`<svg viewBox="0 0 420 300" fill="none" aria-hidden="true"><g transform="rotate(-10 150 120)"><rect x="118" y="40" width="76" height="108" rx="8" fill="#fff" fill-opacity=".95"/><rect x="126" y="48" width="60" height="60" rx="5" fill="#4C57EC"/></g><g transform="rotate(8 260 110)"><rect x="226" y="34" width="76" height="108" rx="8" fill="#fff" fill-opacity=".95"/><rect x="234" y="42" width="60" height="60" rx="5" fill="#E11D2E"/></g><circle cx="210" cy="96" r="40" fill="#fff" fill-opacity=".9"/><circle cx="210" cy="96" r="12" fill="#E8E8EC"/><circle cx="210" cy="96" r="4" fill="#B5B5BD"/>
  <path d="M70 124h92l18 20h170a14 14 0 0 1 14 14v96a14 14 0 0 1-14 14H70a14 14 0 0 1-14-14V138a14 14 0 0 1 14-14z" fill="#FFC83D"/><path d="M56 164h308v90a14 14 0 0 1-14 14H70a14 14 0 0 1-14-14z" fill="#FFD866"/><rect x="170" y="196" width="80" height="10" rx="5" fill="#B87900" fill-opacity=".5"/>
  <circle cx="52" cy="80" r="6" fill="#fff" fill-opacity=".5"/></svg>`,
 emus:`<svg viewBox="0 0 420 300" fill="none" aria-hidden="true"><path d="M128 96h164c40 0 70 32 70 74v12c0 34-24 58-52 58-20 0-30-12-42-26h-112c-12 14-22 26-42 26-28 0-52-24-52-58v-12c0-42 30-74 66-74z" fill="#fff"/>
  <path d="M124 150v40M104 170h40" stroke="#121212" stroke-width="12" stroke-linecap="round"/><circle cx="286" cy="156" r="11" fill="#E11D2E"/><circle cx="312" cy="180" r="11" fill="#3CCB7F"/><circle cx="260" cy="180" r="11" fill="#4C57EC"/><circle cx="286" cy="204" r="11" fill="#F2B705"/>
  <rect x="190" y="166" width="40" height="10" rx="5" fill="#121212" fill-opacity=".25"/><rect x="74" y="40" width="54" height="34" rx="8" fill="#fff" fill-opacity=".25" stroke="#fff" stroke-opacity=".6"/><rect x="292" y="34" width="54" height="34" rx="8" fill="#fff" fill-opacity=".25" stroke="#fff" stroke-opacity=".6"/>
  <text x="101" y="62" text-anchor="middle" font-family="JetBrains Mono,monospace" font-weight="700" font-size="14" fill="#fff">PS2</text><text x="319" y="56" text-anchor="middle" font-family="JetBrains Mono,monospace" font-weight="700" font-size="14" fill="#fff">PSP</text>
  </svg>`,
 accounts:`<svg viewBox="0 0 420 300" fill="none" aria-hidden="true"><path d="M110 92 210 150M310 92 210 150M210 250V150" stroke="#fff" stroke-opacity=".55" stroke-width="4" stroke-dasharray="2 10" stroke-linecap="round"/>
  <rect x="70" y="52" width="80" height="80" rx="22" fill="#fff"/><text x="110" y="102" text-anchor="middle" font-family="Chakra Petch,Plus Jakarta Sans,sans-serif" font-weight="700" font-size="22" fill="#121212">EPIC</text>
  <rect x="270" y="52" width="80" height="80" rx="22" fill="#fff"/><text x="310" y="102" text-anchor="middle" font-family="Chakra Petch,Plus Jakarta Sans,sans-serif" font-weight="700" font-size="22" fill="#6B2D8A">GOG</text>
  <rect x="170" y="212" width="80" height="80" rx="22" fill="#fff"/><text x="210" y="262" text-anchor="middle" font-family="Chakra Petch,Plus Jakarta Sans,sans-serif" font-weight="700" font-size="24" fill="#E59A00">RA</text>
  <circle cx="210" cy="150" r="44" fill="#121212"/><path d="M194 132h32v14c0 11-7 19-16 19s-16-8-16-19z" fill="#F2B705"/><path d="M194 136h-8c0 9 4 14 10 15M226 136h8c0 9-4 14-10 15" stroke="#F2B705" stroke-width="4" stroke-linecap="round"/><rect x="206" y="164" width="8" height="8" fill="#F2B705"/><rect x="198" y="171" width="24" height="6" rx="3" fill="#F2B705"/>
  <circle cx="50" cy="200" r="6" fill="#fff" fill-opacity=".5"/></svg>`};
function promoSlides(games){const n=games.filter(g=>!g.inSteam||g.syncNeeded).length,need=typeof accNeedCount==='function'?accNeedCount():0;
 return [
  ...(n?[{k:'add',kick:T('promo.aKick'),title:T('promo.aTitle',{count:n}),text:T('promo.aText'),btn:`<button class="btn pbtn" data-act="add-all">${I.plus}${T('promo.aBtn')}</button>`}]:[]),
  {k:'ach',kick:T('promo.cKick'),title:T('promo.cTitle'),text:need?T(need===1?'promo.cNeed1':'promo.cNeed',{count:need}):T('promo.cText'),btn:`<button class="btn pbtn" data-act="go" data-v="accounts">${I.trophy}${T('promo.cBtn')}</button>`}];}
function updateBar(){const u=UI.update;if(!u)return '';return `<div class="upd-bar" role="status"><span>${I.download||''}<b>${T('upd.available',{version:esc(u.version)})}</b>${u.downloading?` <small>${T('upd.downloading',{pct:u.progress})}</small>`:''}</span>${u.downloading?'':`<button class="btn btn-primary btn-sm" data-act="update-apply">${T('upd.now')}</button>`}</div>`;}
function supportView(){
 const repo=state.settings?.githubRepo||'',gh=repo?'https://github.com/'+repo:'';
 // Formas já ativas primeiro; as que ainda não existem ficam como "em breve" no fim.
 const br=(state.settings?.language||'pt-BR')==='pt-BR',logo=m=>['pix','sponsors','kofi'].includes(m.id)?`<img class="sup-pay-logo" src="/img/pay/${m.id}.png" alt="" aria-hidden="true">`:`<span class="sup-pay-ic sup-${m.id}" aria-hidden="true">${m.label.slice(0,1)}</span>`;
 const methods=supportList().sort((a,b)=>Number(!!(b.url||b.key))-Number(!!(a.url||a.key))).map(m=>{const ready=!!(m.url||m.key);const inner=`${logo(m)}<span><b>${esc(m.label)}</b><small>${T(ready?'sup.pay.'+m.id:'sup.soon')}</small></span>`;
  return m.url?`<a class="sup-pay" href="${esc(m.url)}" target="_blank" rel="noreferrer">${inner}</a>`:m.key?`<button type="button" class="sup-pay" data-act="${m.id==='pix'?'pix-open':'sup-copy'}" data-text="${esc(m.key)}">${inner}</button>`:`<span class="sup-pay off" aria-disabled="true">${inner}</span>`;}).join('');
 // Cartões grandes de doação (embaixo das metas): cada forma com o porquê de escolher ela.
 const give=supportList().filter(m=>m.url||m.key).map(m=>{const attrs=m.url?`href="${esc(m.url)}" target="_blank" rel="noreferrer"`:`data-act="${m.id==='pix'?'pix-open':'sup-copy'}" data-text="${esc(m.key)}"`,tag=m.url?'a':'button';return `<${tag} class="sup-give-it sg-pay-${m.id}" ${attrs}>${logo(m)}<span class="sup-give-t"><b>${esc(m.label)}</b><small>${T('sup.why.'+m.id)}</small></span><span class="sup-give-cta">${T('sup.giveBtn')}</span></${tag}>`;}).join('');
 const goal=(k,n)=>`<li class="sg-${k}"><details class="sup-g-d"><summary class="sup-g"><div><b>${T('sup.'+k+'.title2')}</b><p>${T('sup.'+k+'.short2')}</p></div><span class="sup-g-n">${T('sup.goalN',{n})}</span><svg class="sup-g-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></summary><div class="sup-g-more"><ul>${[1,2,3].map(i=>`<li>${I.check}<span>${T('sup.'+k+'.d'+i)}</span></li>`).join('')}</ul>${k==='trophies'?`<p class="sup-g-note">${T('sup.trophies.note')}</p>`:''}</div></details></li>`;
 const also=[gh?`<a class="link-btn" href="${esc(gh)}" target="_blank" rel="noreferrer">${T('sup.also.star')}</a>`:'',gh?`<button class="link-btn" data-act="sup-copy" data-text="${esc(gh)}">${T('sup.also.share')}</button>`:'',`<button class="link-btn" data-act="bug-report">${T('sup.also.bug')}</button>`,LINKS.discord?`<a class="link-btn" href="${esc(LINKS.discord)}" target="_blank" rel="noreferrer">Discord</a>`:''].filter(Boolean).join('<i aria-hidden="true">·</i>');
 return `<main class="page sup sup-lite">
  <section class="sup-hero"><div class="sup-hero-in"><h1>${T('sup.title2')}</h1><p>${T('sup.lead2')}</p></div><div class="sup-hero-art" aria-hidden="true">${PROMO_ART.donate||''}</div></section>
  <section class="sup-give"><div class="sup-give-h"><h2>${T('sup.giveTitle')}</h2><p>${T('sup.giveLead')}</p></div><div class="sup-give-grid">${give}</div></section>
  <section class="sup-next"><h2>${T('sup.nextTitle2')}</h2><p class="sup-next-sub">${T('sup.nextSub')}</p><ol class="sup-goals-l">${goal('friends',1)}${goal('trophies',2)}${goal('editor',3)}${goal('discord',4)}</ol></section>
  <p class="sup-also"><b>${T('sup.alsoTitle')}:</b> ${also}</p>
 </main>`;}
function promo(games){const slides=promoSlides(games),cur=(UI.promo||0)%slides.length;
 return updateBar()+`<section class="promo" aria-roledescription="carousel" aria-label="${T('promo.label')}">
  ${slides.map((s,i)=>`<div class="ps ps-${s.k} ${i===cur?'on':''}" ${i===cur?'':'aria-hidden="true"'}><div class="ps-art">${PROMO_ART[s.k]}</div><span class="ps-kick">${s.kick}</span><h1>${s.title}</h1><p>${s.text}</p><div class="ps-act">${s.btn}</div></div>`).join('')}
  <div class="promo-dots">${slides.map((s,i)=>`<button class="${i===cur?'on':''}" data-act="promo" data-i="${i}" aria-label="${esc(s.kick)}"></button>`).join('')}</div></section>`;}
function showPromo(i){const box=$('.promo');if(!box)return;const ps=$$('.promo .ps');if(!ps.length)return;UI.promo=(i+ps.length)%ps.length;ps.forEach((e,j)=>{e.classList.toggle('on',j===UI.promo);e.toggleAttribute('aria-hidden',j!==UI.promo);});$$('.promo-dots button').forEach((b,j)=>b.classList.toggle('on',j===UI.promo));}
function ygpHeroBanner(games){
  const accounts=state.settings?.accounts||[],active=accounts.find(a=>a.id===state.settings?.account);
  const name=active?.name||'Cinder Deck';
  const avatar=active?.avatar?`<img class="ygp-av" src="${esc(active.avatar)}" alt="">`:`<span class="ygp-av ygp-av-init">${esc(name.slice(0,1).toUpperCase())}</span>`;
  const inSteam=games.filter(g=>g.inSteam&&!g.syncNeeded).length;
  const toAdd=games.length-inSteam;
  const totalSec=games.reduce((s,g)=>s+(Number(g.playtime?.seconds)||0),0);
  const totalHrs=totalSec>=3600?Math.round(totalSec/3600)+'h':Math.round(totalSec/60)+'m';
  const platCount=new Set(games.map(g=>g.platformName).filter(Boolean)).size;
  return `<section class="ygp-hero">
    <div class="ygp-hero-top">
      <div class="ygp-hero-id">${avatar}<div><div class="ygp-hero-name"><h1>${esc(name)}</h1><span class="ygp-pill">Cinder Deck</span><span class="ygp-badge">Steam</span></div><p class="ygp-hero-sub">Seu santuário local de jogos · Integração Steam nativa, avaliações &amp; backup automático de saves</p></div></div>
    </div>
    <div class="ygp-stats">
      <div><b>${games.length}</b><span>Jogos</span></div>
      <div><b>${inSteam}</b><span>Na Steam</span></div>
      <div><b>${toAdd}</b><span>Para adicionar</span></div>
      <div><b>${totalHrs}</b><span>Horas</span></div>
      <div><b class="ygp-ok">${platCount||1}</b><span>Plataformas</span></div>
    </div>
  </section>`;
}
function focusedGame(list,games){
  const pick=UI.focusId?games.find(x=>x.id===UI.focusId):null;
  if(pick)return pick;
  const lp=g=>{const v=g.playtime?.lastPlayed;const t=v?new Date(v).getTime():0;return Number.isFinite(t)?t:0;};
  const played=[...games].filter(g=>lp(g)>0||Number(g.playtime?.seconds||0)>0).sort((a,b)=>lp(b)-lp(a)||Number(b.playtime?.seconds||0)-Number(a.playtime?.seconds||0));
  return played[0]||list[0]||games[0]||null;
}
function libSubNav(){
  const libCnt=collection().length,stmCnt=steamList().length,pend=steamList().filter(g=>g.syncNeeded).length;
  return `<div class="cd-lib-subnav">
    <div class="cd-lib-tabs" role="tablist" aria-label="Subseções da Biblioteca">
      <button type="button" class="${UI.view==='library'?'on':''}" data-act="go" data-v="library">Minha Coleção <em>${libCnt}</em></button>
      <button type="button" class="${UI.view==='steam'?'on':''}" data-act="go" data-v="steam">Na Steam <em>${stmCnt}</em>${pend?`<i class="cd-sub-dot" title="${pend} pendente(s)"></i>`:''}</button>
      <button type="button" class="${UI.view==='owned'?'on':''}" data-act="go" data-v="owned">Biblioteca Steam</button>
    </div>
    <button type="button" class="btn btn-ghost btn-sm cd-lib-roulette" data-act="roulette" title="Sortear um jogo da coleção">${NI.dice}<span>Sortear jogo</span></button>
  </div>`;
}
function libraryView(){
  const games=collection(),tab=UI.libTab||'all',base=visibleCollection(),filtering=!!(UI.q.trim()||(UI.plats&&UI.plats.length)||UI.onlyAux||UI.selectMode||UI.emu||(UI.statusFilter&&UI.statusFilter!=='all')||UI.tagFilter||UI.smartFilter);
  if(!games.length)return `<main class="lib">${libSubNav()}${ygpHeroBanner(games)}${libHead(games)}<div class="empty"><b>${T("ui.37f20fb90e1e")}</b>${T("ui.4dab7442a441")}<p><button class="btn btn-primary" data-act="add-game">${T("ui.94ba220f7ea8")}</button></p></div></main>`;
  const list=tab==='add'?base.filter(g=>!g.inSteam||g.syncNeeded):tab==='in'?base.filter(g=>g.inSteam&&!g.syncNeeded):[...base.filter(g=>!g.inSteam||g.syncNeeded),...base.filter(g=>g.inSteam&&!g.syncNeeded)];
  const lp=g=>{const v=g.playtime?.lastPlayed;const t=v?new Date(v).getTime():0;return Number.isFinite(t)?t:0;};
  const by={name:(a,b)=>a.title.localeCompare(b.title),platform:(a,b)=>gamePlat(a).localeCompare(gamePlat(b))||a.title.localeCompare(b.title),played:(a,b)=>lp(b)-lp(a)||a.title.localeCompare(b.title),recent:(a,b)=>String(b.addedAt||'').localeCompare(String(a.addedAt||'')),hltb:(a,b)=>{const ha=Number(a.hltb?.main)>0?Number(a.hltb.main):99999;const hb=Number(b.hltb?.main)>0?Number(b.hltb.main):99999;return ha-hb||a.title.localeCompare(b.title);}}[UI.sort||'recent'];
  if(UI.sort&&UI.sort!=='recent')list.sort(by);
  else if(UI.smartFilter==='weekend-short')list.sort((a,b)=>(Number(a.hltb?.main)||99999)-(Number(b.hltb?.main)||99999)||a.title.localeCompare(b.title));

  const fg=focusedGame(list,games);
  const hrsOf=g=>fmtPlaytime(Number(g?.playtime?.seconds||0));
  const canPlay=g=>g&&!g.hidden&&!g.notInstalled&&g.available&&g.launchReady;
  const playedDock=[...games].filter(g=>lp(g)>0||Number(g.playtime?.seconds||0)>0).sort((a,b)=>lp(b)-lp(a)||Number(b.playtime?.seconds||0)-Number(a.playtime?.seconds||0));
  const dockPool=list.length?list:games;
  const dockList=playedDock.length>=5?playedDock.slice(0,12):[...playedDock,...dockPool.filter(g=>!playedDock.some(p=>p.id===g.id))].slice(0,10);

  const heroDesc=s=>{const t=String(s||'').trim();return t.length>190?t.slice(0,190).replace(/\s+\S*$/,'')+'…':t;};
  const grouped=groupDuplicateGames(list);
  const shown=grouped.items.slice(0,UI.libLimit||40);
  const moreBtn=grouped.items.length>shown.length?`<div class="cd-load-more" id="cd-load-more"><button type="button" class="btn btn-ghost" data-act="lib-more">Carregar mais (${grouped.items.length-shown.length} restantes)</button></div>`:'';

  const skin=getSkin();
  const heroBodyInner=`<div class="oc-hero-body">
      <div class="oc-kicker"><span>${esc(gamePlat(fg))}</span>${fg.year?`<span>·</span><span>${esc(fg.year)}</span>`:''}${fg.userReview?.status?`<span>·</span><span>${esc(RV_LABELS[fg.userReview.status]||fg.userReview.status)}</span>`:''}</div>
      ${fg.art?.logo?`<img class="gp-logo-img" src="${artURL(fg.art.logo)}" alt="${esc(fg.title)}">`:`<h1>${esc(fg.title)}</h1>`}
      <p>${esc(heroDesc(fg.desc))}</p>
      <div class="oc-cta-row">
        ${canPlay(fg)?`<button type="button" class="oc-play" data-act="play-game" data-id="${esc(fg.id)}">▶ Jogar agora</button>`:''}
        <button type="button" class="oc-glass-btn" data-act="open" data-id="${esc(fg.id)}">Abrir ficha &amp; Screenshots</button>
        <span class="oc-stat-pill">◷ ${esc(hrsOf(fg))}</span>
        ${fg.userReview?.rating?`<span class="oc-stat-pill">${renderStarsHtml(fg.userReview.rating)} ${fmtRating(fg.userReview.rating)}</span>`:''}
      </div>
    </div>`;
  const splitHero=skin==='obsidian-showcase'||skin==='obsidian-compact';
  const heroMain=fg?(splitHero?`<div class="oc-hero-row"><div class="oc-hero-poster">${art(fg,'cover',true)}</div>${heroBodyInner}</div>`:heroBodyInner):'';
  const heroSec=fg?`<section class="oc-backdrop">
    <div class="oc-bg-art">${art(fg,'hero','hero')}</div>
    <div class="oc-bg-fade"></div>
    ${heroMain}
    <span class="oc-dock-lbl">${playedDock.length?'Recém jogados':'Em destaque'}</span>
    <div class="oc-dock">${dockList.map(x=>`<button type="button" class="oc-tile ${x.id===fg.id?'on':''}" data-act="focus-game" data-id="${esc(x.id)}">${skin==='obsidian-cinema'?art(x,'wide','hero'):art(x,'cover',true)}<b>${esc(x.title)}</b></button>`).join('')}</div>
  </section>`:'';
  UI._cfItems=grouped.items;
  UI._groupIds={};
  let gridHtml='';
  if(UI.viewMode==='coverflow'){
    gridHtml=prismCoverFlowHtml(grouped.items);
  }else if(UI.groupBy&&UI.groupBy!=='none'){
    const sections=groupCollectionItems(grouped.items,UI.groupBy);
    gridHtml=`<div class="cd-lib-groups">${sections.map(sec=>{
      const gk=sec.key;
      const collapsed=!!UI.collapsedGroups?.[gk];
      const ids=sec.items.map(x=>x.id);
      UI._groupIds[gk]=ids;
      const allSel=UI.selectMode&&ids.length&&ids.every(id=>selection.has(id));
      const inner=collapsed?'':`<div class="cd-lib-group-body">${UI.viewMode==='list'?`<div class="cd-list">${sec.items.map(listRow).join('')}</div>`:`<div class="grid zoom-${UI.cardZoom||'m'}">${sec.items.map(card).join('')}</div>`}</div>`;
      return `<section class="cd-lib-group ${collapsed?'collapsed':''}" data-gk="${esc(gk)}">
        <div class="cd-lib-group-h">
          <button type="button" class="cd-lib-group-toggle" data-act="group-toggle" data-gk="${esc(gk)}" aria-expanded="${!collapsed}">
            <span class="cd-lib-group-chev" aria-hidden="true">▾</span>
            <b>${esc(sec.label)}</b>
            <span class="cd-lib-group-cnt">${sec.items.length}</span>
          </button>
          ${UI.selectMode?`<button type="button" class="btn btn-ghost btn-sm cd-lib-group-sel" data-act="group-select" data-gk="${esc(gk)}">${allSel?'Desmarcar grupo':'Selecionar grupo'}</button>`:''}
        </div>${inner}</section>`;
    }).join('')}</div>`;
  }else{
    gridHtml=(UI.viewMode==='list'?`<div class="cd-list">${shown.map(listRow).join('')}</div>`:`<div class="grid zoom-${UI.cardZoom||'m'}">${shown.map(card).join('')}</div>`)+moreBtn;
  }
  return `<main class="lib lib-oc">${libSubNav()}${(filtering||UI.viewMode==='coverflow'||isPrism()||isEmber())?'':heroSec}${libHead(games)}${list.length?gridHtml:`<div class="empty"><b>${T("ui.59641fbd9fae")}</b>${filtering?T("ui.e77c1f94fb21"):''}</div>`}</main>`;
}

async function loadOwned(){const r=await api('steam-library');UI.ownedMessage=r.message;UI.ownedComplete=r.complete;S.nativeGames=r.games.map(g=>({...g,native:true,edited:Object.keys(g.art||{}).length,art:{...(!g.shortcut?{cover:'url:https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/'+g.appId+'/library_600x900.jpg'}:{}),...Object.fromEntries(Object.entries(g.localArt||{}).map(([k,v])=>[k,'url:'+v])),...g.art}}));render();probeOwnedCovers().catch(()=>{});}
// Biblioteca Steam: confere em segundo plano quais capas existem; as que a Steam não tem vão para o fim da lista
// (um único redesenho no final, mantendo a rolagem).
async function probeOwnedCovers(){const list=S.nativeGames.filter(g=>g.art?.cover&&!UI.ownedNoCover?.has(g.id)),bad=UI.ownedNoCover||=new Set(),token=UI.ownedProbe=Symbol();let i=0,changed=false;
 const one=g=>new Promise(r=>{const im=new Image();let done=false;const end=()=>{done=true;clearTimeout(t);r();},t=setTimeout(end,15000);im.onload=()=>{if(!done)end();};im.onerror=()=>{if(done)return;bad.add(g.id);changed=true;end();};im.src=artURL(g.art.cover);});
 await Promise.all(Array.from({length:8},async()=>{while(i<list.length&&UI.ownedProbe===token)await one(list[i++]);}));
 if(changed&&UI.ownedProbe===token&&UI.view==='owned'){const sc=document.scrollingElement,el=$('.main')||$('#app'),y=sc?.scrollTop||0,y2=el?.scrollTop||0;render();if(sc)sc.scrollTop=y;const el2=$('.main')||$('#app');if(el2)el2.scrollTop=y2;}}
function ownedView(){
 const q=(UI.ownedQ||'').toLowerCase(),F=UI.ownedF||'all',all=S.nativeGames,kind=g=>g.shortcut?'shortcut':g.installed?'installed':'account',cnt=k=>all.filter(g=>kind(g)===k).length;
 const noCover=g=>!g.art?.cover||UI.ownedNoCover?.has(g.id),list=all.filter(g=>g.title.toLowerCase().includes(q)&&(F==='all'||kind(g)===F)).map((g,i)=>[g,i]).sort((a,b)=>noCover(a[0])-noCover(b[0])||a[1]-b[1]).map(x=>x[0]),chip=(k,l,n)=>k==='all'||n?`<button class="fchip ${F===k?'on':''}" data-act="owned-f" data-f="${k}">${l}<em>${n}</em></button>`:'';
 const shownOwned=list.slice(0,UI.ownedLimit||60);
 const moreOwned=list.length>shownOwned.length?`<div class="cd-load-more" id="cd-owned-more"><button type="button" class="btn btn-ghost" data-act="owned-more">Carregar mais (${list.length-shownOwned.length} restantes)</button></div>`:'';
 return `<main class="page">${libSubNav()}<div class="page-h"><div><h1>${T("ui.918465db5466")}</h1><p>${all.length} ${T('common.games')} · ${UI.ownedComplete?T("ui.cba871a19b6e"):T("ui.19008238e56d")}</p></div><div class="grow"></div><label class="search">${I.search}<input id="owned-q" placeholder="${T("ui.f7f7da027408")}" aria-label="${T("ui.f7f7da027408")}" value="${esc(UI.ownedQ||'')}"></label><button class="btn btn-ghost" data-act="owned-refresh">${T("ui.2d803bc715d9")}</button></div>${UI.ownedMessage?`<p class="note" style="margin-bottom:16px">${esc(UI.ownedMessage)}</p>`:''}<div class="filters">${chip('all',T("ui.a4114a83f4c6"),all.length)}${chip('installed',T("ui.242117296c2c"),cnt('installed'))}${chip('account',T("ui.649ddd8f2ad9"),cnt('account'))}${chip('shortcut',T("ui.ed5e25fd4b0a"),cnt('shortcut'))}</div>${list.length?`<div class="owned-grid">${shownOwned.map(g=>`<button class="owned-card" data-act="open" data-id="${g.id}"><div class="owned-cover">${art(g,'cover',true)}<span class="owned-edit">${I.pen}${T("ui.fa2bb19684f7")}</span></div><b>${esc(g.title)}</b><small>${{shortcut:T("ui.32647bfd5549"),installed:T("ui.256806d208ad"),account:T("ui.103ac76da86b")}[kind(g)]}</small></button>`).join('')}</div>${moreOwned}`:`<div class="empty"><b>${T("ui.59641fbd9fae")}</b>${all.length?T("ui.91a4fa508f60"):T("ui.f53444694897")}</div>`}</main>`;}
function backFromGame(){
 stopShotCarousel();ostStop(false);achievementTicket++;achievementView?.destroy();achievementView=null;clearTimeout(achievementTimer);
 UI.view=UI.prevView||'library';UI.gameId=null;render();window.scrollTo(0,UI.prevScroll||0);
}
function nativeDetail(id){openDetail(id);}
function steamList(){return [...S.games,...S.hiddenGames].filter(g=>g.inSteam&&g.title.toLowerCase().includes(UI.steamQ.toLowerCase()));}
function steamView(){const list=steamList(),pend=list.filter(g=>g.syncNeeded).length;
 return `<main class="page">${libSubNav()}<div class="page-h"><div><h1>${T("ui.4ea06a4021da")}</h1><p>${T('games.steam',{count:list.length})}${pend?` · <span class="warn-t">${pend} ${T("ui.2b2103132122")}</span>`:''}</p></div><div class="grow"></div>${pend?`<button class="btn btn-primary" data-act="sync-pending">${I.upload}${T('steam.updateAll',{count:pend})}</button>`:''}<label class="search">${I.search}<input id="sq" aria-label="${T("ui.40b3471d7b60")}" placeholder="${T("ui.b4be6bb1a14e")}" value="${esc(UI.steamQ)}"></label></div>${list.length?`<div class="lst-head"><label class="check-row"><input type="checkbox" data-batch-all ${list.every(g=>selection.has(g.id))?'checked':''}><span>${T("ui.a54c2fdb6516")}</span></label></div><div class="lst">${list.map(g=>`<div class="li ${selection.has(g.id)?'sel':''}"><input type="checkbox" data-select-id="${g.id}" aria-label="${T('aria.select',{title:esc(g.title)})}" ${selection.has(g.id)?'checked':''}><div class="li-cv">${art(g,'cover',true)}${g.syncNeeded?`<span class="cv-issue" title="${T("ui.4668d961d719")}" aria-label="${T("ui.4668d961d719")}"></span>`:''}</div><button class="li-t" data-act="open" data-id="${g.id}"><b>${esc(g.title)}</b><span class="li-m">${g.platformName||g.storeLabel?`<i class="pill-s">${esc(gamePlat(g))}</i>`:''}${hasEmulator(g)?`<i>${esc(emulatorName(g))}</i>`:''}</span></button><div class="li-a"><button class="btn btn-ghost btn-sm" data-act="edit" data-id="${g.id}">${I.pen}${T("ui.d5bded45148e")}</button><button class="btn btn-danger btn-sm" data-act="remove" data-id="${g.id}" aria-label="${T('aria.removeSteam',{title:esc(g.title)})}">${I.trash}${T("ui.4bd4ea834263")}</button></div></div>`).join('')}</div>`:("<div class=\"empty\"><b>"+T("ui.0459a6ed3b98")+"</b>"+T("ui.79005a71573f")+"</div>")}${selection.size?batchBar(list):''}</main>`;}
function openDetail(id){
 let g=G(id);if(!g)return;
 if(g.native&&g.shortcut){const linked=S.games.find(x=>Number(x.appId)===Number(g.appId)||x.title.toLowerCase()===g.title.toLowerCase());if(linked){id=linked.id;g=linked;}}
 const sameGame=UI.view==='game'&&UI.gameId===id;
 if(UI.view!=='game'){UI.prevView=UI.view||'library';UI.prevScroll=window.scrollY||0;UI.forwardHistory=[];}
 if(!sameGame){ostStop(false);UI.gameTab='overview';UI.shotsFilter='all';UI.shotsIdx=0;UI._trailerIdx=0;UI._trailerPlaying=false;}
 UI.gameId=id;UI.view='game';
 if(UI.modalKey)closeModal(true);
 render();
 if(!sameGame)window.scrollTo(0,0);
}
function gameDetailView(){
 const g=G(UI.gameId);if(!g)return libraryView();
 const id=g.id,tab=UI.gameTab||'overview',ach=g.cachedAchievements;
 const opt=(act,label,icon='',extra='')=>`<button class="btn btn-ghost btn-sm ${extra}" data-act="${act}" data-id="${esc(id)}">${icon}${label}</button>`;
 const prevLabel={library:T("ui.46fe3188dac1"),steam:T("ui.4ea06a4021da"),owned:T("ui.918465db5466"),stats:'Estatísticas & Notas'}[UI.prevView]||T("ui.46fe3188dac1");
 const platTxt=g.native?'PC (Steam)':gamePlat(g);
 const yearTxt=g.native?'':(g.year||'');
 const playedText=g.native?(g.playtime!==undefined||g.lastPlayed?fmtPlaytime((g.playtime||0)*60):'-'):fmtPlaytime(g.playtime?.seconds||0);
 const achText=ach?.total?`${ach.unlocked} / ${ach.total}`:(g.native&&!g.shortcut?'Steam':'—');
 const fourthKpi=g.native?(!g.shortcut&&g.appId?['AppID Steam',String(g.appId)]:['Origem',g.shortcut?'Atalho na Steam':'Biblioteca Steam']):(hasEmulator(g)?['Emulador',emulatorName(g)]:(g.steamLink?.appId||g.metadataSteamAppId)?['AppID Steam',String(g.steamLink?.appId||g.metadataSteamAppId)]:g.metadata?.developer?['Desenvolvedora',g.metadata.developer]:['Plataforma',platTxt]);
 const heroBg=g.native?(g.art.hero?`<img src="${artURL(g.art.hero)}" alt="">`:!g.shortcut?`<img src="https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/${g.appId}/library_hero.jpg" alt="">`:art(g,'cover')):art(g,'hero');
 const subText=g.native?(g.shortcut?'Atalho externo gerenciado pela sua conta Steam.':`Jogo da sua conta Steam${g.installed?' instalado neste PC':''}.`):(g.noData?'Metadados ainda não identificados.':shortDescription(g.desc).slice(0,180));
 const tagsHtml=g.native
   ?`<span class="gp-tag">Steam</span><span class="gp-tag ${g.installed?'ok':''}">${esc(g.shortcut?T("ui.32647bfd5549"):g.installed?T("ui.256806d208ad"):T("ui.103ac76da86b"))}</span>${!g.shortcut&&g.appId?`<span class="gp-tag">AppID ${esc(g.appId)}</span>`:''}`
   :`<span class="gp-tag ${g.inSteam&&!g.syncNeeded?'ok':''}">${g.inSteam?(g.syncNeeded?'Pendente na Steam':'✓ Na Steam'):'Fora da Steam'}</span><span class="gp-tag">${esc(platTxt)}</span>${hasEmulator(g)?`<span class="gp-tag">${esc(emulatorName(g))}</span>`:''}${yearTxt?`<span class="gp-tag">${esc(yearTxt)}</span>`:''}`;
 const canPlay=!g.native&&!g.hidden&&!g.notInstalled&&g.available&&g.launchReady;
 const actionsHtml=g.native
   ?`<button class="btn btn-primary" data-act="auto-art-one" data-id="${esc(id)}" title="Busca Capa, Banner, Logo e Ícone automaticamente">✨ Buscar artes</button><button class="btn btn-ghost" data-act="game-card" data-id="${esc(id)}" title="Gerar Card PNG 1280×720 do jogo para Discord / Instagram">📸 Card PNG</button><button class="btn btn-ghost" data-act="edit" data-id="${esc(id)}">${I.pen}${T("ui.d5bded45148e")}</button><button class="btn btn-ghost" data-act="invisible-logo" data-id="${esc(id)}" title="Aplica logo transparente 1x1">✨ Logo invisível (1x1)</button>${g.edited?`<button class="btn btn-primary" data-act="native-apply" data-id="${esc(id)}">${I.check}${T("ui.e0f0f5f4ae39")}</button>`:''}`
   :`${canPlay?`<button class="btn btn-primary" data-act="play-game" data-id="${esc(id)}">▶ Jogar</button>`:''}${g.hidden?`<button class="btn btn-primary" data-act="collection-restore" data-id="${esc(id)}">${I.plus}${T("ui.49ffbedc8022")}</button>`:!g.inSteam?`<button class="btn ${canPlay?'btn-ghost':'btn-primary'}" data-act="sync" data-id="${esc(id)}">${I.plus}${T("ui.e04fb2ae829a")}</button>`:g.syncNeeded?`<button class="btn btn-primary" data-act="sync" data-id="${esc(id)}">${T("ui.293aa1fe7b74")}</button>`:''}<button class="btn ${g.noData?'btn-primary':'btn-ghost'}" data-act="game-link" data-id="${esc(id)}" title="Pesquisar e vincular este jogo a um jogo real para puxar capa, banner, sinopse, HLTB, Metacritic e Steam">🔗 Vincular jogo</button><button class="btn btn-ghost" data-act="auto-art-one" data-id="${esc(id)}" title="Busca Capa, Banner, Logo e Ícone automaticamente e aplica na Steam">✨ Buscar artes</button><button class="btn btn-ghost" data-act="game-card" data-id="${esc(id)}" title="Gerar Card PNG 1280×720 do jogo para Discord / Instagram">📸 Card PNG</button><button class="btn btn-ghost" data-act="edit" data-id="${esc(id)}">${I.pen}${T("ui.d5bded45148e")}</button><button class="btn btn-ghost" data-act="game-tab" data-tab="saves">💾 Saves</button><div class="game-options"><button class="btn btn-ghost" data-act="game-options" aria-label="${T('detail.more')}" title="${T('detail.more')}" aria-expanded="false" aria-controls="game-options-menu">${I.gear} Opções</button><div id="game-options-menu" class="game-options-menu" hidden>${opt('launch-extras','Pré-configuração (Admin / Prioridade / App auxiliar)')}${opt('invisible-logo','Remover texto do banner (Logo 1x1)')}${opt('game-link','🔗 Vincular / Identificar jogo')}${opt('data',T('detail.fixGame'))}${opt('steam-link',T('steamLink.title'))}${opt('launch',T("ui.2bba61aa0b77"))}${opt('achievement-source',T("ui.dd1a73364b97"))}${g.inSteam&&!g.syncNeeded?opt('sync',T("ui.93b9941e1e84")):''}${g.hidden?'':opt('collection-hide',T('detail.remove'),I.trash,'danger-t')}</div></div>`;

 const rv=g.userReview||{rating:0,status:'',notes:'',headline:'',cardSummary:'',isDraft:false};
 const rvStatuses=[['','Sem status'],['playing','🎮 Jogando'],['finished','🏁 Finalizado'],['completed','🏆 100% / Platinado'],['nostalgia','🕰️ Clássico / Nostalgia'],['backlog','📚 Backlog'],['dropped','✖ Dropado']];
 const checkLines=String(rv.notes||'').split('\n').map((line,li)=>({line,li,m:line.match(/^\s*-\s*\[([ xX])\]\s+(.+)$/)})).filter(x=>x.m);
 const checklistHtml=checkLines.length?`<div class="cd-checklist">${checkLines.map(x=>`<label class="cd-check-item ${x.m[1].toLowerCase()==='x'?'done':''}"><input type="checkbox" data-act="rv-check" data-id="${esc(id)}" data-line="${x.li}" ${x.m[1].toLowerCase()==='x'?'checked':''}><span>${esc(x.m[2])}</span></label>`).join('')}</div>`:'';
 const rvMetaPill=rv.rating?`<span class="cd-rv-inline-pill" title="${fmtRating10(rv.rating)}/10">${fmtRating(rv.rating)} ★ (${fmtRating10(rv.rating)}/10)</span>`:'';
 const rvBox=`<section class="ag-review-box" data-review-id="${esc(id)}">
   <div class="ag-rv-head"><b>Sua Avaliação &amp; Status${rv.isDraft?' <span class="cd-src-badge cd-rv-draft-b">📝 Rascunho</span>':''}</b><div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">${rvMetaPill}${renderStarsHtml(rv.rating,{interactive:true,act:'rv-star',id})}</div></div>
   ${rv.headline?`<p class="cd-rv-inline-hl">“${esc(rv.headline)}”</p>`:''}
   <div class="ag-rv-row"><select class="inp ag-rv-status" id="rv-status">${rvStatuses.map(([k,l])=>`<option value="${k}" ${rv.status===k?'selected':''}>${l}</option>`).join('')}</select><button type="button" class="btn btn-ghost btn-sm" data-act="review-edit-lib" data-id="${esc(id)}" title="Abrir no Estúdio Completo (Frase de destaque, Resumo pro Card, Rascunho, 10 mil caracteres)">✍️ Estúdio</button><button type="button" class="btn btn-ghost btn-sm" data-act="rv-add-task" title="Adicionar item de checklist nas notas">+ Tarefa</button><button type="button" class="btn btn-ghost btn-sm" data-act="game-card" data-id="${esc(id)}" title="Gerar Card PNG com sua review e nota">📸 Card</button><button type="button" class="btn btn-primary btn-sm" data-act="rv-save" data-id="${esc(id)}">Salvar</button></div>
   <textarea class="inp ag-rv-notes" id="rv-notes" rows="3" maxlength="10000" placeholder="Escreva sua review ou use '- [ ] Objetivo' para criar uma checklist...">${esc(rv.notes||'')}</textarea>
   ${checklistHtml}
 </section>`;

 const uTags=Array.isArray(g.userTags)?g.userTags:[];
 const tagsBox=`<div class="cd-tags-card">
   <div class="cd-tags-list">${uTags.length?uTags.map(t=>`<span class="cd-tag-chip">#${esc(t)}<button type="button" data-act="tag-del" data-id="${esc(id)}" data-tag="${esc(t)}" title="Remover tag">×</button></span>`).join(''):`<span class="muted" style="font-size:.78rem">Sem tags ainda</span>`}</div>
   <div class="cd-tag-form"><input class="inp" id="tag-inp" placeholder="Nova tag (ex.: Soulslike, 2026)..." maxlength="28" data-id="${esc(id)}"><button type="button" class="btn btn-ghost btn-sm" data-act="tag-add" data-id="${esc(id)}">+ Tag</button></div>
 </div>`;

 const uLinks=Array.isArray(g.userLinks)?g.userLinks:[];
 const linksBox=`<div class="cd-links-box">
   ${uLinks.length?`<div class="cd-links-list">${uLinks.map((lnk,i)=>`<div class="cd-link-row"><button type="button" class="cd-link-btn" data-act="open-url" data-url="${esc(lnk.url)}" title="${esc(lnk.url)}">🔗 ${esc(lnk.label)}</button><button type="button" class="cd-link-del" data-act="link-del" data-id="${esc(id)}" data-idx="${i}" title="Remover link">×</button></div>`).join('')}</div>`:`<p class="muted" style="font-size:.78rem;margin:0 0 8px">Adicione guias de troféus, wiki, mod loader ou PCGamingWiki.</p>`}
   <div class="cd-link-form"><input class="inp" id="lnk-label" placeholder="Nome (ex.: Guia)" maxlength="40"><input class="inp" id="lnk-url" placeholder="https://..." maxlength="500" data-id="${esc(id)}"><button type="button" class="btn btn-ghost btn-sm" data-act="link-add" data-id="${esc(id)}">+ Link</button></div>
 </div>`;

 const titleHeroHtml=g.art?.logo
   ?`<img class="gp-logo-img" src="${artURL(g.art.logo)}" alt="${esc(g.title)}"><h1 class="sr-only">${esc(g.title)}</h1>`
   :`<h1 class="gp-title">${esc(g.title)}</h1>`;

 const need=!g.native&&g.accountNeed&&!g.hidden?`<div class="d-need">${I.trophy}<span>${T('account.short.'+g.accountNeed)}</span><button class="btn btn-white btn-sm" data-act="account-connect" data-kind="${g.accountNeed}">${T('account.connect.'+g.accountNeed)}</button></div>`:'';
 const notices=!g.native?`${need}${g.consoleTwin?`<div class="d-need twin">${I.info||I.check}<span>${T('twin.note',{platform:esc(platShort(g.consoleTwin.platformName||'')||g.consoleTwin.platformName||''),code:esc(g.consoleTwin.serial||'')})}</span><button class="btn btn-white btn-sm" data-act="twin-separate" data-id="${esc(id)}">${T('twin.separate')}</button></div>`:''}${g.notInstalled?`<div id="inst-box" class="d-need inst" data-id="${esc(id)}">${installBox(g,g.install)}</div>`:''}${!g.demo&&!g.available&&!g.notInstalled?`<div class="d-need warn">${I.warn}<span>${T('detail.missingFile')}</span><button class="btn btn-white btn-sm" data-act="relocate" data-id="${esc(id)}">${T("ui.1c09641f9a82")}</button></div>`:''}${issues((g.lookup?.warnings||[]).filter(w=>!/nenhum resultado|resultados encontrados|nenhuma opção disponível/i.test(w)))}`:'';

 let tabContent='';
 if(tab==='overview'){
   const aboutHtml=g.native
     ?`<p class="gp-desc">Jogo gerenciado via integração Steam${g.shortcut?' (Atalho externo)':''}. Use a aba <b>Conquistas</b> para acompanhar seus troféus ou <b>Screenshots</b> para gerenciar suas capturas.</p>`
     :(g.noData?`<p class="gp-desc">${T('detail.noData')} <button class="ob-link" data-act="game-link" data-id="${esc(id)}">${T('detail.identify')}</button></p>`:`<p class="gp-desc">${esc(g.desc||'')}</p>${g.metadata.sources?.summary==='Wikipedia'?`<small class="d-src">${T('detail.srcWiki')}</small>`:''}`);
   tabContent=`<div class="gp-ov-grid">
     <div class="gp-col">
       <article class="gp-card"><h2>Sobre o jogo</h2>${aboutHtml}</article>
       <article class="gp-card cd-pcgw-card" id="ag-pcgw-card">
         <div class="cd-pcgw-head">
           <h2>🛠️ Ficha Técnica &amp; Atalhos</h2>
           <div class="cd-pcgw-head-r">
             <span class="cd-pcgw-src" id="ag-pcgw-src">PCGamingWiki</span>
             <button type="button" class="btn btn-ghost btn-sm" id="ag-pcgw-ref" data-act="pcgw-refresh" data-id="${esc(id)}" title="Atualizar ficha técnica">↻</button>
           </div>
         </div>
         <div id="ag-pcgw-slot" data-pcgw-id="${esc(id)}">
           <div class="cd-pcgw-loading"><span class="cd-spinner-sm"></span> Consultando PCGamingWiki &amp; Steam…</div>
         </div>
       </article>
       <article class="gp-card cd-ptbr-card" id="ag-ptbr-card">
         <div class="cd-pcgw-head">
           <h2>🌐 Tradução PT-BR</h2>
           <div class="cd-pcgw-head-r">
             <span class="cd-pcgw-src" id="ag-ptbr-badge">Verificando…</span>
             <button type="button" class="btn btn-ghost btn-sm" id="ag-ptbr-ref" data-act="ptbr-refresh" data-id="${esc(id)}" title="Reverificar idioma PT-BR">↻</button>
           </div>
         </div>
         <div id="ag-ptbr-slot" data-ptbr-id="${esc(id)}">
           <div class="cd-pcgw-loading"><span class="cd-spinner-sm"></span> Verificando suporte a Português (BR)…</div>
         </div>
       </article>
       <article class="gp-card" id="ag-trailers-card" hidden><div id="ag-trailers-slot" data-media-id="${esc(id)}"></div></article>
       <article class="gp-card"><section id="ag-shots-slot" class="ag-shots-box" data-shots-id="${esc(id)}" data-shots-mode="overview"><span class="muted" style="font-size:.78rem">Carregando screenshots…</span></section></article>
       <article class="gp-card" id="ag-news-card" hidden><div id="ag-news-slot" data-media-id="${esc(id)}"></div></article>
     </div>
     <div class="gp-col">
       <article class="gp-card cd-gp-note-card"><h2>📌 Onde parei</h2><div class="cd-gp-note-row"><input class="inp" id="cd-gp-note-inp" value="${esc(g.checkpointNote||'')}" maxlength="320" placeholder="Ex.: Antes da Malenia, falta pegar item X…"><button type="button" class="btn btn-primary btn-sm" data-act="game-note-save" data-id="${esc(id)}">Salvar</button></div></article>
       <article class="gp-card">${rvBox}</article>
       <article class="gp-card"><h2>Coleções &amp; Tags</h2>${tagsBox}</article>
       <article class="gp-card"><h2>Links úteis</h2>${linksBox}</article>
       ${!g.native?`<article class="gp-card"><h2>Últimas sessões</h2><div id="ag-game-sessions-slot" data-sessions-id="${esc(id)}"><span class="muted" style="font-size:.8rem">Carregando sessões…</span></div></article>`:''}
     </div>
   </div>`;
 } else if(tab==='achievements'){
   tabContent=`<article class="gp-card gp-ach-wrap"><div id="ag-game-ach-slot" data-ach-id="${esc(id)}"><span class="muted" style="font-size:.85rem">Carregando conquistas…</span></div></article>`;
 } else if(tab==='screenshots'){
   tabContent=`<article class="gp-card"><section id="ag-shots-slot" class="ag-shots-box" data-shots-id="${esc(id)}" data-shots-mode="full"><span class="muted" style="font-size:.85rem">Carregando galeria de screenshots…</span></section></article>`;
 } else if(tab==='saves'){
   const techRows=g.native
     ?`<div class="gp-tech-row"><span>Tipo</span><b>${g.shortcut?'Atalho Steam':'Jogo Steam'}</b></div>${g.appId?`<div class="gp-tech-row"><span>AppID Steam</span><b>${esc(g.appId)}</b></div>`:''}${g.path?`<div class="gp-tech-row"><span>Pasta</span><b>${esc(g.path)}</b></div>`:''}`
     :`<div class="gp-tech-row"><span>Plataforma</span><b>${esc(platTxt)}</b></div>${hasEmulator(g)?`<div class="gp-tech-row"><span>Emulador</span><b>${esc(emulatorName(g))}</b></div>`:''}${g.appId?`<div class="gp-tech-row"><span>AppID Steam</span><b>${esc(g.appId)}</b></div>`:''}${g.path?`<div class="gp-tech-row"><span>Arquivo / Executável</span><b>${esc(g.path)}</b></div>`:''}`;
   tabContent=`<div class="gp-ov-grid">
     ${!g.native?`<article class="gp-card"><div id="ag-game-backups-slot" data-bk-id="${esc(id)}"><span class="muted" style="font-size:.85rem">Carregando backups de save…</span></div></article>`:''}
     <article class="gp-card"><h2>Ficha técnica &amp; Inicialização</h2><div class="gp-tech-list">${techRows}</div>${!g.native?`<div style="margin-top:14px;display:flex;gap:8px;flex-wrap:wrap">${!g.demo?`<button class="btn btn-ghost btn-sm" data-act="relocate" data-id="${esc(id)}">📂 Trocar executável</button>`:''}<button class="btn btn-ghost btn-sm" data-act="launch-extras" data-id="${esc(id)}">⚡ Pré-configuração</button><button class="btn btn-ghost btn-sm" data-act="launch" data-id="${esc(id)}">⚙ Parâmetros de execução</button><button class="btn btn-ghost btn-sm" data-act="achievement-source" data-id="${esc(id)}">🏆 Fonte de conquistas</button></div>`:''}</article>
   </div>`;
 } else if(tab==='community'){
   tabContent=`<article class="gp-card cd-comm-wrap"><div id="ag-game-comm-slot" data-comm-id="${esc(id)}"><div class="cd-comm-loading"><span class="cd-comm-spin"></span><span>Carregando análises da comunidade e da crítica…</span></div></div></article>`;
 }

 return `<main class="page gp-page" data-gp-id="${esc(id)}">
   <div class="gp-topbar">
     <button type="button" class="gp-back" data-act="game-back">${I.left}<span>Voltar para ${esc(prevLabel)}</span></button>
     <span class="gp-crumb">${esc(prevLabel)} / ${esc(platTxt)} / <b>${esc(g.title)}</b></span>
   </div>
   <section class="gp-hero">
     <div class="gp-hero-bg" aria-hidden="true">${heroBg}</div>
     <div class="gp-hero-fade" aria-hidden="true"></div>
     <div class="gp-hero-inner">
       <div class="gp-cover">${art(g,'cover')}<button class="pen" data-act="edit" data-id="${esc(id)}" aria-label="${T("ui.d5bded45148e")}">${I.pen}</button></div>
       <div class="gp-hero-info">
         <div class="gp-tags">${tagsHtml}</div>
         ${titleHeroHtml}
         <p class="gp-sub">${esc(subText)}</p>
         <div class="gp-actions">${actionsHtml}</div>
         <div id="ag-ost-slot" class="gp-ost-slot" data-ost-id="${esc(id)}"></div>
       </div>
     </div>
   </section>
   ${(()=>{const dups=!g.native?gameDuplicates(g):[];if(dups.length<=1)return '';return `<div class="gp-dups-bar"><span class="gp-dups-lbl">⧉ ${dups.length} versões na coleção:</span><div class="gp-dups-list">${dups.map(d=>`<span class="gp-dup-item ${d.id===id?'on':''}"><button type="button" class="gp-dup-btn" data-act="open" data-id="${esc(d.id)}"><b>${esc(d.storeLabel||gamePlat(d))}</b><small>${d.notInstalled?'Não instalado':d.launchReady?'Pronto':'Local'}</small></button>${!d.notInstalled&&d.available&&d.launchReady?`<button type="button" class="gp-dup-play" data-act="play-game" data-id="${esc(d.id)}" title="Jogar esta versão">▶</button>`:''}</span>`).join('')}</div></div>`;})()}
   <div class="gp-kpis">
     <div class="gp-kpi"><small>${T('playtime.label')}</small><b data-detail-playtime>${esc(playedText)}</b></div>
     <div class="gp-kpi"><small>${T('detail.platform')}</small><b>${esc(platTxt)}</b></div>
     <div class="gp-kpi"><small>${T("ui.fe4111435168")}</small><b>${esc(achText)}</b></div>
     <div class="gp-kpi"><small>${esc(fourthKpi[0])}</small><b>${esc(fourthKpi[1])}</b></div>
   </div>
   <div id="ag-ratings-slot" class="ag-ratings-slot" style="margin-top:14px" data-ratings-id="${esc(id)}"><span class="muted" style="font-size:.78rem">Buscando Metacritic &amp; HowLongToBeat…</span></div>
   ${notices}
   <nav class="gp-tabs" role="tablist">
     <button type="button" class="gp-tab ${tab==='overview'?'on':''}" data-act="game-tab" data-tab="overview">1. Visão Geral</button>
     <button type="button" class="gp-tab ${tab==='achievements'?'on':''}" data-act="game-tab" data-tab="achievements">2. Conquistas</button>
     <button type="button" class="gp-tab ${tab==='screenshots'?'on':''}" data-act="game-tab" data-tab="screenshots">3. Screenshots</button>
     <button type="button" class="gp-tab ${tab==='saves'?'on':''}" data-act="game-tab" data-tab="saves">4. Saves &amp; Info</button>
     <button type="button" class="gp-tab ${tab==='community'?'on':''}" data-act="game-tab" data-tab="community">5. Comunidade</button>
   </nav>
   <div class="gp-body">${tabContent}</div>
 </main>`;
}
function applyAmbientGlow(){
 const page=document.querySelector('.gp-page');
 const img=document.querySelector('.gp-cover img')||document.querySelector('.gp-hero-bg img');
 if(!page||!img)return;
 const sample=()=>{
   try{
     if(!img.naturalWidth)return;
     const cv=document.createElement('canvas');cv.width=16;cv.height=16;
     const ctx=cv.getContext('2d');ctx.drawImage(img,0,0,16,16);
     const d=ctx.getImageData(0,0,16,16).data;
     let rSum=0,gSum=0,bSum=0,wSum=0;
     for(let i=0;i<d.length;i+=4){
       const r=d[i],g=d[i+1],b=d[i+2],max=Math.max(r,g,b),min=Math.min(r,g,b),sat=max-min;
       if(max<25||min>235)continue;
       const w=1+sat/40;
       rSum+=r*w;gSum+=g*w;bSum+=b*w;wSum+=w;
     }
     if(wSum>0){
       page.style.setProperty('--gp-glow',`${Math.round(rSum/wSum)}, ${Math.round(gSum/wSum)}, ${Math.round(bSum/wSum)}`);
       page.dataset.glow='1';
     }
   }catch{}
 };
 if(img.complete&&img.naturalWidth)sample();
 else img.addEventListener('load',sample,{once:true});
}
function hydrateGamePage(id){
 const g=G(id);if(!g)return;
 applyAmbientGlow();
 loadGameRatings(id);
 loadGameMedia(id);
 const tab=UI.gameTab||'overview';
 if(tab==='overview'){
   loadGamePcgw(id);
   loadGamePtBr(id);
   loadGameScreenshots(id);
   if(!g.native)loadGameSessions(id);
 }else if(tab==='achievements'){
   loadInlineAchievements(id);
 }else if(tab==='screenshots'){
   loadGameScreenshots(id);
 }else if(tab==='saves'&&!g.native){
   loadInlineBackups(id);
 }else if(tab==='community'){
   loadGameCommunityReviews(id);
 }
 if(g.notInstalled&&['installing','external'].includes(g.install?.state))watchInstall();
}
async function loadGameSessions(id){
 const slot=$('#ag-game-sessions-slot');if(!slot||slot.dataset.sessionsId!==String(id))return;
 try{
   const feed=await api('game-feed?id='+encodeURIComponent(id));
   const cur=$('#ag-game-sessions-slot');if(!cur||cur.dataset.sessionsId!==String(id))return;
   const rows=Array.isArray(feed.sessions)?feed.sessions:[];
   if(!rows.length){cur.innerHTML='<p class="muted" style="font-size:.82rem;margin:0">Nenhuma sessão registrada para este jogo ainda.</p>';return;}
   cur.innerHTML=`<div class="ag-sess-list">${rows.slice(0,8).map(s=>{
     const dt=s.startedAt?new Date(s.startedAt).toLocaleString('pt-BR',{day:'2-digit',month:'2-digit',year:'2-digit',hour:'2-digit',minute:'2-digit'}):'';
     return `<div class="ag-sess-row"><span>${esc(dt)}</span><span class="muted">${s.running?'Em andamento':''}</span><b>${esc(fmtPlaytime(s.seconds||0))}</b></div>`;
   }).join('')}</div>`;
 }catch{
   const cur=$('#ag-game-sessions-slot');if(cur&&cur.dataset.sessionsId===String(id))cur.innerHTML='<p class="muted" style="font-size:.8rem;margin:0">Sem histórico de sessões disponível.</p>';
 }
}
async function loadInlineAchievements(id){
 const slot=$('#ag-game-ach-slot'),g=G(id);if(!slot||!g||slot.dataset.achId!==String(id))return;
 const ticket=++achievementTicket;
 try{
   const data=await api('achievements?id='+encodeURIComponent(id));
   const cur=$('#ag-game-ach-slot');if(!cur||cur.dataset.achId!==String(id)||ticket!==achievementTicket)return;
   cur.innerHTML='<div data-ach-view></div>';
   const host=cur.querySelector('[data-ach-view]');
   achievementView=globalThis.TaigaAchievementView.mount(host,{game:g,data,T,language:L?.language||'pt-BR',image:value=>globalThis.TaigaAchievementView.safeImage(value.startsWith('url:')?value.slice(4):value.startsWith('/art/')?value:artURL(value)),onToggle:async(trophy,on)=>api('port-trophy',{id,trophy:Number(trophy),unlocked:on}),settingsHTML:`<button data-act="achievement-source" data-id="${esc(id)}">${T('ui.dd1a73364b97')}</button>${!g.native?` <button data-act="steam-link" data-id="${esc(id)}">${T('steamLink.title')}</button>`:''}`});
   let attempts=0;
   const poll=async()=>{if(UI.view!=='game'||UI.gameId!==id||UI.gameTab!=='achievements'||achievementTicket!==ticket||++attempts>180)return;try{const next=await api('achievements?id='+encodeURIComponent(id));if(UI.view!=='game'||UI.gameId!==id||UI.gameTab!=='achievements'||achievementTicket!==ticket)return;achievementView?.update(next);}catch{}achievementTimer=setTimeout(poll,5000);};
   achievementTimer=setTimeout(poll,5000);
 }catch{
   const cur=$('#ag-game-ach-slot');if(cur&&cur.dataset.achId===String(id))cur.innerHTML='<p class="muted" style="font-size:.84rem;margin:0">Não foi possível carregar as conquistas deste jogo.</p>';
 }
}
async function loadInlineBackups(id){
 const slot=$('#ag-game-backups-slot');if(!slot||slot.dataset.bkId!==String(id))return;
 try{
   const data=await api('backups-list',{id});
   const cur=$('#ag-game-backups-slot');if(!cur||cur.dataset.bkId!==String(id))return;
   const list=data.items||[];
   cur.innerHTML=`<h2>💾 Backups de Saves</h2>
     <p class="muted" style="font-size:.8rem;margin:0 0 10px">Os 5 backups mais recentes em .zip são mantidos automaticamente ao fechar o jogo.</p>
     <div class="ag-bk-actions">
       <button class="btn btn-primary btn-sm" id="bk-now">+ Fazer backup agora</button>
       <button class="btn btn-ghost btn-sm" id="bk-open-zip">Abrir pasta de backups</button>
       ${data.saveDirs?.length?`<button class="btn btn-ghost btn-sm" id="bk-open-save">Abrir pasta do save</button>`:''}
     </div>
     ${list.length?`<div class="ag-bk-list">${list.map(it=>`<div class="ag-bk-row"><div><b>${esc(it.name)}</b><small>${new Date(it.at).toLocaleString('pt-BR')} · ${fmtBytes(it.size)}</small></div><button class="btn btn-ghost btn-sm" data-bk-restore="${esc(it.name)}">Restaurar</button></div>`).join('')}</div>`:`<p class="note" style="margin-top:12px">Nenhum backup criado ainda.${data.saveDirs?.length?' Clique em "Fazer backup agora" para criar o primeiro.':' Nenhuma pasta de save local detectada automaticamente.'}</p>`}`;
   $('#bk-now').onclick=()=>task(async()=>{const r=await api('backups-create',{id});toast(r.message);await loadInlineBackups(id);},'Criando backup…');
   $('#bk-open-zip').onclick=()=>task(async()=>{const r=await api('backups-open',{id,kind:'backup'});toast(r.message);},'Abrindo pasta…');
   $('#bk-open-save')?.addEventListener('click',()=>task(async()=>{const r=await api('backups-open',{id,kind:'save'});toast(r.message);},'Abrindo save…'));
   for(const b of $$('[data-bk-restore]'))b.onclick=()=>{if(!confirm('Restaurar este backup? Um backup de segurança do estado atual será feito antes.'))return;task(async()=>{const r=await api('backups-restore',{id,zipName:b.dataset.bkRestore});toast(r.message);await loadInlineBackups(id);},'Restaurando save…');};
 }catch{
   const cur=$('#ag-game-backups-slot');if(cur&&cur.dataset.bkId===String(id))cur.innerHTML='<p class="muted" style="font-size:.82rem;margin:0">Não foi possível listar os backups deste jogo.</p>';
 }
}
function settingsView(){
 const s=draft||state.settings,p=s.preferences||{},r=state.settings.readiness,st=state.settings;
 const qRaw=String(UI.settingsQ||'').trim();
 const norm=v=>String(v||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 const qNorm=norm(qRaw);
 const activeTab=UI.settingsTab||'appearance';
 const field=(label,hint,body,cls='')=>`<div class="field${cls?' '+cls:''}"><label>${label}${hint?`<small>${hint}</small>`:''}</label><div class="field-in">${body}</div></div>`;
 const input=(key,label,hint='',type='text')=>`<div class="field"><label for="cfg-${key}">${label}${hint?`<small>${hint}</small>`:''}</label><div class="field-in"><input id="cfg-${key}" class="inp" name="${key}" type="${type}" value="${esc(s[key]||'')}" placeholder="${st.credentials?.[key]?T("ui.756b6200ea9e"):''}">${['steamDir','scriptDir'].includes(key)?`<button type="button" class="btn btn-ghost btn-sm" data-act="pick-setting" data-k="${key}">${T("ui.b7863d569e92")}</button>`:''}</div></div>`;
 const sw=(k,label,hint,on=p[k]!==false,name=k)=>`<div class="field field-sw"><label>${label}${hint?`<small>${hint}</small>`:''}</label><div class="field-in"><span class="sw"><input name="${name}" type="checkbox" ${on?'checked':''}><span></span></span></div></div>`;
 const row=(label,hint,body)=>field(label,hint,body);
 const rowWide=(label,hint,body)=>field(label,hint,body,'field-wide');
 const btn=(act,label,cls='btn-ghost',extra='')=>`<button type="button" class="btn ${cls} btn-sm" data-act="${act}" ${extra}>${label}</button>`;
 const mk=(kw,html)=>({kw,html});
 const roots=s.roots||[],ra=st.ra||{},brokenCount=collection().filter(g=>!g.demo&&!g.notInstalled&&g.available===false).length;
 const raLine=ra.connected?(ra.source==='emulator'?T('ra.status.emulator',{user:esc(ra.user),emulator:esc(ra.emulator||'')}):T('ra.status.taiga',{user:esc(ra.user)})):T('set.notConnected');
 const subOpen=qNorm?'open':'';
 const navNeed=typeof accNeedCount==='function'?accNeedCount():0;
 const SI={
  appearance:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>',
  steam:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg>',
  library:NI.library,
  accounts:NI.accounts,
  emulators:NI.emulators,
  backup:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
  achievements:I.trophy,
  advanced:I.gear,
 };

 const cats=[
  {
   id:'appearance',icon:SI.appearance,label:'Aparência & Geral',desc:'Modos Clássico / PRISM / EMBER, página inicial, idioma, tema visual e modo leve.',
   groups:[{title:'Interface & Desempenho',items:[
    mk('interface visual prism ember console os obsidiana classico layout modo',row('Interface do Cinder Deck','Escolha entre EMBER (Obsidiana, Cinzel & Brasas — Padrão), PRISM (Console OS) ou Clássico',`<div class="skin-pills"><button type="button" class="btn btn-sm ${isEmber()?'btn-primary':'btn-ghost'}" data-act="ui-mode-set" data-mode="ember" data-noform>🔥 EMBER (Padrão)</button><button type="button" class="btn btn-sm ${isPrism()?'btn-primary':'btn-ghost'}" data-act="ui-mode-set" data-mode="prism" data-noform>✨ PRISM</button><button type="button" class="btn btn-sm ${!isPrism()&&!isEmber()?'btn-primary':'btn-ghost'}" data-act="ui-mode-set" data-mode="classic" data-noform>Clássico</button></div>`)),
    mk('pagina inicial abrir estatisticas perfil colecao startview inicio',row('Página inicial ao abrir','Escolha abrir o Cinder Deck direto na tela inicial ou na Coleção de jogos',(()=>{const curSv=(!p.startView||p.startView==='profile')?'stats':p.startView;return `<select class="inp" name="startView">${[['stats','Estatísticas & Perfil (Padrão)'],['library','Coleção de Jogos']].map(([v,l])=>`<option value="${v}" ${curSv===v?'selected':''}>${l}</option>`).join('')}</select>`;})())),
    mk(`idioma linguagem language ${T("ui.3a1a64c8768f")}`,row(T("ui.3a1a64c8768f"),'',`<select class="inp" name="language">${(globalThis.TaigaLocales?.languages||[]).map(l=>`<option value="${l.id}" ${l.id===s.language?'selected':''}>${l.flag} ${l.name}</option>`).join('')}</select>`)),
    mk(`tema claro escuro sistema theme ${T("ui.6ae1bcaff690")}`,row(T("ui.6ae1bcaff690"),'',`<select class="inp" name="theme">${[['system',T("ui.50b45f6a89ed")],['light',T("ui.21f72c3cc4b9")],['dark',T("ui.0d7f97c38367")]].map(([v,l])=>`<option value="${v}" ${(p.theme||'system')===v?'selected':''}>${l}</option>`).join('')}</select>`)),
    mk('screenshots ficha carrossel grade imagens capturas',row('Screenshots na ficha do jogo','Escolha exibir capturas em carrossel grande com passagem automática ou em grade compacta',`<div class="skin-pills"><button type="button" class="btn btn-sm ${UI.shotsView==='carousel'?'btn-primary':'btn-ghost'}" data-act="shots-view" data-mode="carousel">Carrossel grande</button><button type="button" class="btn btn-sm ${UI.shotsView==='grid'?'btn-primary':'btn-ghost'}" data-act="shots-view" data-mode="grid">Grade</button></div>`)),
    mk('avanco automatico carrossel screenshots pausa',field('Avanço automático do carrossel','Troca automaticamente de screenshot a cada 4,5 segundos (pausa ao passar o mouse)',`<span class="sw"><input type="checkbox" data-act="shots-autoplay-toggle" data-noform ${UI.shotsAutoplay?'checked':''}><span></span></span>`,'field-sw')),
    mk('modo leve gpu ram memoria desempenho desfoque backdrop sombra rapido pesado',field('Modo leve (GPU/RAM reduzidos)','Desativa desfoques (backdrop-filter) e sombras pesadas com o app aberto.',`<span class="sw"><input type="checkbox" data-act="lite-toggle" data-noform ${isLiteMode()?'checked':''}><span></span></span>`,'field-sw')),
   ]}]
  },
  {
   id:'steam',icon:SI.steam,label:'Steam & Artes',desc:'Pasta da Steam, conta ativa, SteamGridDB e integração em segundo plano.',
   groups:[
    {title:'Steam & SteamGridDB (Artes Automáticas)',items:[
     mk(`pasta steam diretorio ${T("ui.0b198d775df7")}`,input('steamDir',T("ui.0b198d775df7"),r.steam?T("ui.9b81ef66b50d"):T("ui.d013e615d19a"))),
     mk(`conta steam usuario perfil ${T("ui.4d07517575be")}`,row(T("ui.4d07517575be"),'',`<select class="inp" name="account">${accountsHTML(st.accounts,s.account)}</select>`)),
     mk('chave api steamgriddb artes automaticas capas logos banners icones',`${input('sgdbKey','Chave API do SteamGridDB (Gratuita)','Opcional, mas recomendada para Ícones, Logos e Banners fora da Steam.','password')}<p class="note cd-set-note-link"><a href="https://www.steamgriddb.com/profile/preferences/api" target="_blank" rel="noreferrer">🔑 Gerar chave gratuita no SteamGridDB (leva 10 segundos)</a></p>`),
     mk(`sincronizacao automatica autosync ${T('autoSync.label')}`,sw('autoSync',T('autoSync.label'),T('set.autoSyncHint'))),
     mk(`fechar reiniciar steam ${T("ui.87b61004a214")}`,sw('closeSteam',T("ui.87b61004a214"),'')),
     mk(`colecao automatica categorias steam ${T("ui.be78d97da195")}`,sw('autoCollection',T("ui.be78d97da195"),'')),
     mk(`detectar pasta steam ${T("ui.aaaf58967c06")}`,`<p class="set-links">${btn('detect',T("ui.aaaf58967c06"),'btn-link')}</p>`),
    ]},
    {title:T('inj.title'),items:[
     mk(`integracao injetor injector cef steam devtools script autostart ${T('inj.title')} ${T('inj.restart')} ${T('inj.reload')} ${T('inj.diagnostics')} ${T('inj.autostart')} ${T("ui.9fda6b6257f2")}`,`<div id="inj-status" class="ra-status"><span class="ok-dot"></span><p>${T('inj.connecting')}</p></div><div class="root-actions">${btn('inj-restart',T('inj.restart'),'btn-primary')}</div>${sw('autoRestartSteam',T('inj.autoRestart'),T('inj.autoRestartHint'),s.autoRestartSteam===true,'autoRestartSteam')}<details class="set-sub" ${subOpen}><summary>${T('set.advanced')}</summary>${sw('injectSteam',T('inj.enable'),T('inj.enableHint'),s.injectSteam!==false,'injectSteam')}<div class="field field-sw"><label>${T('inj.autostart')}<small id="inj-auto-hint">${T('inj.autostartHint')}</small></label><div class="field-in"><span class="sw"><input id="inj-autostart" type="checkbox" data-noform><span></span></span></div></div><div class="root-actions">${btn('inj-reload',T('inj.reload'))}${btn('integration-test',T('itest.button'),'btn-primary')}${btn('diagnostics',T('inj.diagnostics'))}</div><h3>${T("ui.d012145e77b1")}</h3><p class="note">${T("ui.ba1d18906522")}</p>${input('scriptDir',T("ui.9fda6b6257f2"),T("ui.2966f277235e"))}<div class="root-actions">${btn('install',T("ui.c78f36ba5f09"))}<span class="ok-dot">${r.integration?T("ui.87bb3d80c6ca"):T("ui.4a7551726444")}</span></div></details>`),
    ]}
   ]
  },
  {
   id:'library',icon:SI.library,label:'Jogos & Lojas',desc:'Pastas de ROMs/PC, atalhos, capturas automáticas e bibliotecas Epic/GOG/Xbox.',
   groups:[
    {title:T('set.games'),items:[
     mk(`pastas jogos roms diretorios escanear ${T('set.romFolders')} ${T('set.romFoldersHint')}`,rowWide(T('set.romFolders'),T('set.romFoldersHint'),`<div class="root-list">${roots.length?roots.map((f,i)=>`<div class="root-row"><code class="path-code" title="${esc(f)}">${esc(f)}</code><button type="button" class="icon-btn" data-act="root-del" data-i="${i}" aria-label="${T('cli.removeFilter',{name:esc(f)})}">${I.x}</button></div>`).join(''):`<span class="note-inline">${T('set.noRoots')}</span>`}<div class="root-actions">${btn('add-root',I.plus+T("ui.47fc2b642df7"))}${btn('import-discover',I.search+T('set.searchNow'))}</div></div><input type="hidden" name="roots" value="${esc(roots.join('\n'))}">`)),
     mk(`atalhos desktop pasta shortcuts ${T('add.shortcuts')}`,rowWide(T('add.shortcuts'),T('set.shortcutsHint'),s.shortcutFolder?`<div class="root-actions"><code class="path-code" title="${esc(s.shortcutFolder)}">${esc(s.shortcutFolder)}</code>${btn('shortcut-folder',T('shortcuts.open'))}${btn('shortcut-folder-sync',T('shortcuts.sync'))}${btn('shortcut-folder-off',T('shortcuts.off'),'btn-link')}</div>`:`${btn('shortcut-guide',T('shortcuts.create'),'btn-primary')}`)),
     mk(`busca automatica descobrir novos jogos ${T('set.autoDiscover')}`,sw('autoDiscover',T('set.autoDiscover'),T('set.autoDiscoverHint'))),
     mk('captura automatica screenshots windows game bar prtsc',sw('autoScreenshots','Captura automática de screenshots','Importa automaticamente capturas tiradas no Windows (Win+PrtSc / Game Bar) enquanto um jogo está aberto.')),
     mk('pasta extra screenshots capturas monitoramento',row('Pasta extra de screenshots (opcional)','Monitorada junto às pastas padrão de capturas do Windows durante o jogo.',`<code class="path-code" title="${esc(s.screenshotsWatchDir||'')}">${esc(s.screenshotsWatchDir||'Padrão do Windows (Capturas / Screenshots)')}</code>${btn('pick-shot-watch',T("ui.b7863d569e92"))}${s.screenshotsWatchDir?btn('clear-shot-watch','Limpar','btn-link'):''}`)),
     mk(`retroarch emuladores prioridade ${T('set.raFirst')}`,sw('retroarchFirst',T('set.raFirst'),T('set.raFirstHint'),p.retroarchFirst===true)),
    ]},
    {title:T('slib.title'),items:[
     mk(`nao instalados lojas epic xbox gog ${T('slib.show')}`,sw('showUninstalled',T('slib.show'),T('slib.showHint'),p.showUninstalled===true)),
     mk(`colecoes lojas epic gog xbox ${T('slib.collections')}`,sw('storeCollections',T('slib.collections'),T('slib.collectionsHint'),p.storeCollections===true)),
     mk(`colecoes emuladores plataforma ${T('set.emuCollection')}`,sw('emuCollection',T('set.emuCollection'),T('set.emuCollectionHint'),p.emuCollection===true)),
     mk(`epic instalacao legendary launcher ${T('slib.epicMethod')}`,row(T('slib.epicMethod'),T('slib.epicMethodHint'),`<select class="inp" name="epicInstaller">${[['legendary',T('slib.methodLegendary')],['launcher',T('slib.methodLauncher')]].map(([v,l])=>`<option value="${v}" ${(p.epicInstaller||'legendary')===v?'selected':''}>${l}</option>`).join('')}</select>`)),
     mk(`pasta instalar epic ${T('slib.epicDir')}`,row(T('slib.epicDir'),T('slib.epicDirHint'),`<code class="path-code" title="${esc(s.epicInstallDir||st.epicInstallDefault||'')}">${esc(s.epicInstallDir||st.epicInstallDefault||'')}</code>${btn('pick-epic-dir',T("ui.b7863d569e92"))}`)),
     mk(`atualizar bibliotecas lojas ${T('slib.refresh')}`,row(T('slib.refresh'),st.storeLogins&&(st.storeLogins.epic||st.storeLogins.xbox)?T('slib.refreshHint'):T('slib.needLogin'),btn('store-library',T('slib.refreshBtn')))),
    ]}
   ]
  },
  {
   id:'accounts',icon:SI.accounts,label:T('acc.tab'),desc:T('acc.lead'),badge:navNeed||0,badgeWarn:true,standalone:true,
   renderStandalone:()=>`<div class="cd-set-panel-head"><h2>${SI.accounts} ${esc(T('acc.tab'))}</h2><p>${esc(T('acc.lead'))}</p></div>${accountsContentHtml()}`,
   groups:[{title:T('acc.tab'),items:[mk(`contas epic xbox psn gog retroachievements lojas ${T('acc.tab')}`,`<p class="set-note cd-set-acc-bar"><span>Gerencie Epic, Xbox, PSN, GOG e RetroAchievements em um só lugar.</span><button type="button" class="btn btn-primary btn-sm" data-act="set-tab" data-tab="accounts">Abrir Contas</button></p>`)]}]
  },
  {
   id:'emulators',icon:SI.emulators,label:T('emulators.title'),desc:T('emu.lead'),standalone:true,
   renderStandalone:()=>`<div class="cd-set-panel-head"><h2>${SI.emulators} ${esc(T('emulators.title'))}</h2><p>${esc(T('emu.lead'))}</p></div>${emulatorsContentHtml()}`,
   groups:[{title:T('emulators.title'),items:[mk(`emuladores retroarch ppsspp pcsx2 rpcs3 yuzu dolphin ${T('emulators.title')}`,`<p class="set-note cd-set-acc-bar"><span>Configure pastas, núcleos e escaneamento de emuladores.</span><button type="button" class="btn btn-primary btn-sm" data-act="set-tab" data-tab="emulators">Abrir Emuladores</button></p>`)]}]
  },
  {
   id:'backup',icon:SI.backup,label:'Backup & Sistema',desc:'Backup automático na nuvem, exportação .zip, tempo de jogo, armazenamento e Windows.',badge:brokenCount||0,badgeWarn:true,
   groups:[
    {title:'Backup & Nuvem (OneDrive / Google Drive)',items:[
     mk('backup automatico nuvem onedrive google drive zip reviews notas sincronizado',rowWide('☁️ Backup automático na nuvem (OneDrive / Google Drive / pasta)','Salva automaticamente o .zip na sua pasta sincronizada para nunca perder reviews, notas ou dados.',`<div class="cd-cloud-bk-box"><div class="root-actions"><code class="path-code" title="${esc(s.autoBackupDir||'')}">${esc(s.autoBackupDir||'Nenhuma pasta automática configurada')}</code>${btn('pick-backup-dir','Escolher pasta')}${s.autoBackupDir?btn('clear-backup-dir','Limpar','btn-link'):''}${btn('auto-backup-now','☁️ Backup agora','btn-primary')}</div>${(st.cloudBackupHints||[]).length?`<div class="cd-bk-hints"><span>Pastas de nuvem detectadas:</span>${st.cloudBackupHints.map(h=>`<button type="button" class="btn btn-ghost btn-sm" data-act="set-backup-hint" data-path="${esc(h.path)}">☁️ ${esc(h.label)}</button>`).join('')}</div>`:''}<div class="cd-bk-opts"><select class="inp" name="autoBackupInterval" aria-label="Frequência do backup automático">${[['off','Manual (só ao clicar)'],['daily','Diário (ao abrir / 24h)'],['weekly','Semanal (a cada 7 dias)'],['on-exit','Ao fechar o Cinder Deck']].map(([v,l])=>`<option value="${v}" ${(s.autoBackupInterval||'off')===v?'selected':''}>${l}</option>`).join('')}</select><select class="inp" name="autoBackupKeep" aria-label="Quantos backups manter">${[3,5,10,20].map(n=>`<option value="${n}" ${Number(s.autoBackupKeep||5)===n?'selected':''}>Manter últimos ${n} .zip</option>`).join('')}</select>${s.lastAutoBackupAt?`<small class="muted">Último auto-backup: ${esc(new Date(s.lastAutoBackupAt).toLocaleString('pt-BR'))}</small>`:''}</div><input type="hidden" name="autoBackupDir" value="${esc(s.autoBackupDir||'')}"></div>`)),
     mk('exportar backup completo zip reviews capas screenshots',row('Backup completo do Cinder Deck','Exporta jogos, reviews longas, tempo jogado, screenshots manuais, capas e preferências em .zip.',btn('cinder-export','📦 Exportar Backup (.zip)'))),
     mk('restaurar importar backup zip',row('Restaurar backup do Cinder Deck','Importa um .zip exportado anteriormente e cria uma cópia de segurança antes de aplicar.',btn('cinder-import','📥 Restaurar Backup (.zip)'))),
    ]},
    {title:'Sistema & Manutenção',items:[
     mk(`iniciar windows startup ${T('boot.label')}`,sw('startWithWindows',T('boot.label'),T('boot.hint'))),
     mk(`discord rich presence atividade ${T('dc.label')}`,sw('discordPresence',T('dc.label'),s.discordReady===false&&!s.discordClientId?T('dc.hintNoApp'):T('dc.hint'))),
     mk(`versao atualizacao update ${T('upd.check')}`,row(T('upd.version',{version:esc(state.settings.version||'')}),T('upd.hint'),btn('update-check',T('upd.check')))),
     mk(`importar tempo jogado horas playtime epic gog xbox ${T('pt.label')}`,row(T('pt.label'),T('pt.hint2'),btn('playtime-import',T('pt.button')))),
     mk('verificador executaveis links quebrados ausentes roms',row('Verificador de executáveis / links quebrados',brokenCount?`${brokenCount} jogo(s) com arquivo ausente no disco.`:'Todos os executáveis e ROMs verificados.',btn('broken-links','🔍 Verificar agora'))),
     mk(`armazenamento cache espaco disco limpar ${T('stor.title')}`,`<div class="field"><label>${T('stor.title')}<small id="cd-storage-hint">${UI.storage?T('stor.hint',{size:fmtBytes(UI.storage.total)}):T('stor.hintLoading')}</small></label><div class="field-in">${btn('storage-clean',T('stor.button'))}</div></div>`),
     mk(`pacote portatil backup ${T('pkg.title')}`,row(T('pkg.title'),T('pkg.hint2'),btn('build-package',T('pkg.button')))),
     mk(`relatar problema bug suporte log ${T('bug.title')}`,row(T('bug.title'),T('bug.hint'),btn('bug-report',T('bug.button')))),
    ]},
    {title:'Ações Críticas',danger:true,items:[
     mk(`remover tudo steam apagar atalhos perigo ${T('rmall.label')}`,row(T('rmall.label'),T('rmall.hint2'),btn('steam-remove-all',T('rmall.button'),'btn-danger'))),
    ]}
   ]
  },
  {
   id:'achievements',icon:SI.achievements,label:'Conquistas',desc:'RetroAchievements, Epic, PlayStation, RPCS3, Vita3K e shadPS4.',
   groups:[
    {title:T('ui.fe4111435168'),items:[
     mk(`contas retroachievements steam epic gog psn xbox ${raLine}`,`<p class="set-note cd-set-acc-bar"><span><b>RetroAchievements:</b> ${raLine}</span><button type="button" class="btn btn-ghost btn-sm" data-act="set-tab" data-tab="accounts">${T('acc.open')}</button></p>`),
     mk(`contas emuladores retroachievements ${T('ra.useEmulators')}`,sw('raUseEmulatorAccounts',T('ra.useEmulators'),T('ra.useEmulatorsHint'),s.raUseEmulatorAccounts!==false,'raUseEmulatorAccounts')),
     mk(`usuario chave api retroachievements ${T("ui.1943dfdece05")} ${T('ra.webApiKey')}`,`${input('raUser',T("ui.1943dfdece05"))}${input('raKey',T('ra.webApiKey'),T('ra.webApiHint'),'password')}`),
     mk(`emuladores trofeus rpcs3 vita3k shadps4 ps4 epic achievement watcher ${T('storeAch.epic')} ${T("ui.699836cfb9bb")}`,`<details class="set-sub" ${subOpen}><summary>${T('set.advanced')}</summary>${input('epicAccount',T('storeAch.epic'),T('storeAch.epicHint'))}${input('achievementRoot',T("ui.699836cfb9bb"),T("ui.566adc732e2f"))}${input('rpcs3Root',T("ui.cf4b7a83529f"),T("ui.c020fa3f1545"))}${input('rpcs3User',T("ui.723cd37b2eb3"),'00000001')}${input('vita3kRoot',T('ach.vita3kRoot'),T('ach.autoHint'))}${input('shadps4Root',T('ach.shadps4Root'),T('ach.autoHint'))}${input('ps4TrophyKey',T('ach.trophyKey'),T('ach.trophyKeyHint'),'password')}</details>`),
    ]}
   ]
  },
  {
   id:'advanced',icon:SI.advanced,label:'Avançado',desc:'Perfil público, chaves de API extras, auto-update GitHub, diagnósticos e jogos removidos.',badge:S.hiddenGames.length||0,
   groups:[
    {title:T("ui.c66af86874d8"),items:[
     mk(`servidor perfil publico discord client id metadata autolookup ${T('server.label')} ${T('dc.appId')}`,`<p class="note ok-note">${T('art.free')}</p>${input('profileServer',T('server.label'),T('server.hint'))}${input('discordClientId',T('dc.appId'),T('dc.appIdHint'))}${sw('autoLookup',T("ui.34e089eaa2aa"),T("ui.6c92354f451f"))}<div class="root-actions">${btn('refresh-presentation',T("ui.ee3dae6839e1"))}${btn('test-apis',T("ui.5c0e93661af6"))}</div><div id="api-results"></div>`),
     mk(`chave steam web api amigos ${T("ui.69fa4ab56b03")} ${T('friends.title')}`,`<h3>${T("ui.69fa4ab56b03")}</h3><p class="note">${T("ui.bae7c33430ac")}</p>${input('steamKey',T("ui.2d69be3ffde9"),T("ui.70af63849a3c"),'password')}<p class="note cd-set-note-link"><a href="https://steamcommunity.com/dev/apikey" target="_blank" rel="noreferrer">${T("ui.a907d9361069")}</a></p><h3>${T('friends.title')}</h3><p class="note">${T('friends.help')} ${T('friends.serverNote')}</p>`),
     mk('github repositorio auto update updaterepo releases',input('updateRepo','Repositório GitHub para Auto-Update (opcional)','Se quiser distribuir atualizações pelo seu próprio GitHub Releases, informe usuario/repositorio')),
    ]},
    {title:'Diagnóstico & Reset',items:[
     mk(`tarefas reparo restaurar configurar onboarding ${T('jobs.title')} ${T('repair.title')} ${T("ui.b91dd391c1bb")}`,`<div class="root-actions">${btn('background-jobs',T('jobs.title'))}${btn('repair-check',T('repair.title'))}${btn('restore-original',T("ui.b91dd391c1bb"))}${btn('redo-setup',T("ui.e400fb47953c"))}</div>${issues(UI.scanErrors||[])}`),
    ]},
    {title:T('set.removed',{count:S.hiddenGames.length}),items:[
     mk(`jogos removidos ocultos restaurar lixeira ${S.hiddenGames.map(g=>g.title).join(' ')}`,S.hiddenGames.length?S.hiddenGames.map(g=>row(esc(g.title),esc(gamePlat(g)),btn('collection-restore',T("ui.49ffbedc8022"),'btn-ghost',`data-id="${g.id}"`))).join(''):`<p class="note-inline">${T("ui.93eadb97904b")}</p>`),
    ]}
   ]
  }
 ];

 const renderGroup=(g,catLabel='')=>`<section class="cd-set-group${g.danger?' cd-set-danger':''}">${catLabel?`<span class="cd-set-q-cat">${catLabel}</span>`:''}<h3 class="cd-set-group-h">${g.title}</h3>${g.items.map(it=>it.html).join('')}</section>`;

 const curCat=cats.find(c=>c.id===activeTab)||cats[0];
 const isStandalone=!qNorm&&!!curCat.standalone;
 let bodyHtml='';
 if(qNorm){
  const hits=[];
  for(const cat of cats){
   for(const g of cat.groups){
    const matched=g.items.filter(it=>norm(it.kw+' '+g.title+' '+cat.label).includes(qNorm));
    if(matched.length)hits.push(renderGroup({...g,items:matched},`${cat.icon} ${esc(cat.label)}`));
   }
  }
  bodyHtml=`<div class="cd-set-panel-head"><h2>Resultados para "${esc(qRaw)}"</h2><p>${hits.length?`${hits.length} grupo(s) encontrado(s) em todas as categorias.`:'Tente termos como "backup", "steam", "modo leve" ou "tema".'}</p></div>${hits.length?hits.join(''):`<section class="cd-set-group cd-set-empty"><p>Nenhuma configuração encontrada para <b>"${esc(qRaw)}"</b>.</p>${btn('settings-clear-q','Limpar busca','btn-primary')}</section>`}`;
 }else if(isStandalone){
  bodyHtml=curCat.renderStandalone();
 }else{
  bodyHtml=`<div class="cd-set-panel-head"><h2>${curCat.icon} ${esc(curCat.label)}</h2><p>${esc(curCat.desc)}</p></div>${curCat.groups.map(g=>renderGroup(g)).join('')}`;
 }

 const saveBarHtml=`<div class="settings-save ${dirty?'on':''}"><span id="save-state">${dirty?T("ui.2dc981a4e9b1"):T("ui.3e77e9b3943a")}</span><div class="cd-set-save-acts"><button type="button" class="btn btn-ghost btn-sm" data-act="settings-discard">Descartar</button><button type="button" class="btn btn-primary btn-sm" data-act="settings-save-now">${I.check}${T("ui.27f6e4a6c8e2")}</button></div></div>`;

 return `<main class="page cd-set-page">
  <header class="cd-set-head">
   <div><h1>${T("ui.871f24c4cdaf")}</h1><p class="cd-set-sub">Tudo reunido em um só lugar com visual limpo.</p></div>
   <div class="cd-set-search">${I.search}<input id="settings-q" class="inp" type="search" placeholder="Buscar configuração..." value="${esc(UI.settingsQ||'')}" autocomplete="off" aria-label="Buscar configuração">${UI.settingsQ?`<button type="button" class="icon-btn cd-set-q-clear" data-act="settings-clear-q" aria-label="Limpar busca">${I.x}</button>`:''}</div>
  </header>
  <div class="cd-set-shell">
   <aside class="cd-set-nav" aria-label="Categorias de configuração">
    ${cats.map(c=>`<button type="button" class="cd-set-tab${!qNorm&&c.id===activeTab?' on':''}" data-act="set-tab" data-tab="${c.id}"><span class="cd-set-t-ic">${c.icon}</span><span class="cd-set-t-lbl">${esc(c.label)}</span>${c.badge?`<em class="cd-set-badge${c.badgeWarn?' warn':''}">${c.badge}</em>`:''}</button>`).join('')}
   </aside>
   ${isStandalone?`<div class="cd-set-body">${bodyHtml}${saveBarHtml}</div>`:`<form id="config" class="cd-set-body">${bodyHtml}${saveBarHtml}</form>`}
  </div>
 </main>`;
}
// Emuladores configurados, com as plataformas que cada um abre (nomes curtos).
function emulatorRows(){const st=state.settings,profiles=st.profiles||{},launchers={...(st.launchers||{})};if(st.emulator&&!launchers.psp?.exe)launchers.psp={exe:st.emulator};const short=name=>platformLabel(name).split(' · ')[0];return Object.entries(launchers).filter(([k,l])=>l?.exe&&profiles[k]?.files).map(([k,l])=>({profile:k,exe:l.exe,name:emuDisplay(k,l.exe),platforms:[...new Set((profiles[k].platforms||[]).map(short))].slice(0,6).join(' · ')||profiles[k].platform})).sort((a,b)=>a.name.localeCompare(b.name));}
function emuDisplay(profile,exe){const base=String(exe||'').split(/[\\/]/).pop().toLowerCase(),known={'epsxe.exe':'ePSXe','visualboyadvance-m.exe':'VBA-M','desmume.exe':'DeSmuME','desmume_x64.exe':'DeSmuME','rasnes9x.exe':'RASnes9x','rap64.exe':'RAP64','rmg.exe':"Rosalie's Mupen GUI",'simple64-gui.exe':'simple64','yuzu.exe':'yuzu','citron.exe':'Citron','eden.exe':'Eden','sudachi.exe':'Sudachi','citra-qt.exe':'Citra','lime3ds.exe':'Lime3DS','xenia_canary.exe':'Xenia Canary'};return known[base]||state.settings.profiles?.[profile]?.name||profile;}
function raLoginDialog(){modal(`<div class="sheet dlg" role="dialog" aria-modal="true" aria-label="RetroAchievements"><button class="icon-btn close" data-act="close" aria-label="${T("ui.7b2006fd7af8")}">${I.x}</button><h2>RetroAchievements</h2><p>${T('ra.loginIntro')}</p><form id="ra-login-form" class="dlg-form"><label>${T('ra.username')}<input class="inp" name="user" autocomplete="username" required maxlength="32" value="${esc(state.settings.raUser||'')}"></label><label>${T('ra.password')}<input class="inp" name="password" type="password" autocomplete="current-password" required></label><p class="note">${T('ra.passwordNote')}</p><div class="dlg-foot"><button type="button" class="btn btn-ghost" data-act="close">${T("ui.c111e0ab9ddb")}</button><button class="btn btn-primary">${T('ra.loginButton')}</button></div></form></div>`,'ra-login');$('#ra-login-form').onsubmit=e=>{e.preventDefault();const f=e.target;task(async()=>{const r=await api('ra-login',{user:f.elements.user.value,password:f.elements.password.value});f.elements.password.value='';closeModal(true);await reload();toast(r.message);},T('ra.connecting'));};}
function psnLoginDialog(){
 modal(`<div class="sheet dlg sg-dlg" role="dialog" aria-modal="true" aria-labelledby="psn-dlg-t"><button class="icon-btn close" data-act="close" aria-label="${T("ui.7b2006fd7af8")}">${I.x}</button><h2 id="psn-dlg-t">Conectar PlayStation (PSN)</h2><p>A Sony bloqueia o login dentro de janelas embutidas. Pelo navegador padrão leva menos de 1 minuto em 3 passos:</p><form id="psn-login-form" class="dlg-form"><ol class="sg-steps"><li><b>Entre na sua conta PlayStation pelo navegador</b><span>Faça login normalmente em seu navegador padrão e mantenha a sessão conectada.</span><div><button type="button" class="btn btn-ghost btn-sm" style="margin-top:8px" data-act="open-url" data-url="https://www.playstation.com/pt-br/">Abrir PlayStation.com</button></div></li><li><b>Abra o link do código NPSSO (no mesmo navegador)</b><span>Uma página curta mostrará algo como <code>{"npsso":"..."}</code>. Copie tudo (<code>Ctrl+A</code>, <code>Ctrl+C</code>).</span><div><button type="button" class="btn btn-ghost btn-sm" style="margin-top:8px" data-act="open-url" data-url="https://ca.account.sony.com/api/v1/ssocookie">Abrir código NPSSO</button></div></li><li><b>Cole o resultado abaixo</b><span>Você pode colar o texto inteiro da página ou apenas o código de 64 caracteres.</span><input class="inp" id="psn-npsso-input" name="npsso" autocomplete="off" spellcheck="false" required style="width:100%;height:40px;box-sizing:border-box;margin-top:8px" placeholder='Cole {"npsso":"..."} ou o código de 64 caracteres'></li></ol><p class="note">O Cinder Deck troca o NPSSO por um token somente de leitura de troféus (criptografado pelo Windows DPAPI) e nunca vê sua senha.</p><div class="dlg-foot">${state.settings.psnLoginAvailable?`<button type="button" class="ob-link" id="psn-try-window" style="margin-right:auto">Tentar janela interna</button>`:''}<button type="button" class="btn btn-ghost" data-act="close">${T("ui.c111e0ab9ddb")}</button><button type="submit" class="btn btn-primary">Conectar PlayStation</button></div></form></div>`,'psn-login');
 $('#psn-login-form').onsubmit=e=>{e.preventDefault();const f=e.target;task(async()=>{const r=await api('psn-login',{npsso:f.elements.npsso.value});f.elements.npsso.value='';closeModal(true);await reload();render();toast(TX(r.message));},'Entrando na PlayStation…');};
 const tryBtn=$('#psn-try-window');
 if(tryBtn)tryBtn.onclick=()=>task(async()=>{const r=await api('psn-login',{});if(r.cancelled)return;closeModal(true);await reload();render();toast(TX(r.message));},'Entrando na PlayStation…');
}
// Por que um jogo não pode ir para a Steam agora: mensagem clara com o motivo e o lugar para resolver.
function syncBlocker(games){const st=state.settings;if(!st.readiness.steam)return {text:T('sync.noSteam'),view:'settings',tab:'steam'};if(!st.readiness.account)return {text:T('sync.noAccount'),view:'settings',tab:'steam'};
 const g=games.find(g=>!g.demo&&!g.launchReady);if(!g)return null;const p=g.problems||[];
 if(p.includes('FILE_MISSING'))return {text:T('sync.noFile',{title:g.title}),open:()=>{}};
 if(p.includes('EMULATOR_MISSING')){const emu=st.profiles?.[g.profile]?.name||g.platformName||'';if(Array.isArray(st.retroarchPlatforms)&&g.platformName&&!st.retroarchPlatforms.includes(g.platformName))return {text:T('sync.noCore',{title:g.title,platform:platformLabel(g.platformName),emu}),open:()=>{closeModal?.(true);UI.view='settings';UI.settingsTab='emulators';render();}};return {text:T('sync.noEmu',{title:g.title,emu}),open:()=>{closeModal?.(true);UI.view='settings';UI.settingsTab='emulators';render();}};}
 if(p.includes('NEEDS_REVIEW'))return {text:T('sync.review',{title:g.title}),open:()=>{}};
 return {text:g.launchError&&g.launchError!=='FILE_MISSING'?T('sync.cantRunWhy',{title:g.title,reason:TX(g.launchError)}):T('sync.cantRun',{title:g.title}),open:()=>{}};}
function syncDialog(ids,remove=false){const games=ids.map(G).filter(Boolean);if(!games.length)return;if(!remove){const why=syncBlocker(games);if(why){toast(why.text,true);if(why.view){UI.view=why.view;if(why.tab)UI.settingsTab=why.tab;render();}else if(why.open)why.open();return;}}modal(`<div class="sheet dlg" role="dialog" aria-modal="true" aria-label="${T("ui.28b543e157eb")}"><button class="icon-btn close" data-act="close" aria-label="${T("ui.7b2006fd7af8")}">${I.x}</button><h2>${remove?T("ui.d938ec6f7f43"):T("ui.28b543e157eb")}</h2><p>${games.length} ${T("ui.0ba8e53a0694")} ${esc(state.settings.accounts.find(a=>a.id===state.settings.account)?.name||state.settings.account)}.</p>${games.map(g=>`<div class="note"><b>${esc(g.title)}</b>${g.demo?("<p>"+T("ui.7bec668a83e8")+"</p>"):''}${!remove&&g.steamCandidates?.length&&!g.appId?`<label>${T("ui.31d1b7c2fabc")}<select class="inp" data-adopt="${g.id}"><option value="">${T("ui.b72c7af1bf03")}</option>${g.steamCandidates.map(c=>`<option value="${c.appId}">${esc(c.title)} · ${c.appId}</option>`).join('')}</select></label>`:''}</div>`).join('')}<p class="note">${remove?T("ui.9b07244f89f5"):T("ui.a81926e51839")}</p><label class="check-row"><input type="checkbox" id="sync-restart" ${state.settings.preferences?.closeSteam!==false?'checked':''}>${T("ui.87b61004a214")}</label>${state.settings.injectSteam===false?`<label class="check-row"><input type="checkbox" id="sync-integration" checked>${T("ui.d7b6a1fa9aca")}</label>`:''}<div class="dlg-foot"><button class="btn btn-ghost" data-act="close">${T("ui.c111e0ab9ddb")}</button><button id="sync-confirm" class="btn ${remove?'btn-danger':'btn-primary'}">${remove?T("ui.a497f5acf36a"):T("ui.ab4a343ad66e")}</button></div></div>`,'sync');$('#sync-confirm').onclick=()=>task(async()=>{const adopt={};$$('[data-adopt]').forEach(s=>{if(s.value)adopt[s.dataset.adopt]=s.value;});const result=await api('sync',{ids:games.map(g=>g.id),remove,restart:$('#sync-restart').checked,openSteam:$('#sync-restart').checked,installIntegration:($('#sync-integration')?.checked??false),adopt});closeModal(true);await reload();toast(result.message);(result.warnings||[]).forEach(w=>toast(w,true));},T("ui.7bac4e2357e7"));}
function addGameDialog(){if(!UI.discovering)IM=null;const sf=state.settings.shortcutFolder,pc=(state.games||[]).filter(g=>g.fromShortcut).length;
 const mini=(act,ic,label,hint)=>`<button class="add-mini" data-act="${act}" title="${esc(hint)}"><span>${ic}</span><b>${label}</b><small>${hint}</small></button>`;
 modal(`<div class="sheet add3s" role="dialog" aria-modal="true" aria-label="${T('add.title')}"><button class="icon-btn close" data-act="close" aria-label="${T("ui.7b2006fd7af8")}">${I.x}</button><h2 class="add3s-h">${T('add.title')}</h2>
 <button class="add-auto" data-act="import-discover"><span class="add-auto-ic">${I.search}</span><span><b>${T('add.autoTitle')}</b><small>${T('add.autoHint')}</small></span>${I.right}</button>
 <p class="add-or">${T('add.or')}</p><div class="add-minis">${mini('import-folder',I.folder,T('add.folderShort'),T('add.romFolderHint'))}${mini('installed',I.lib,T('inst.short'),T('inst.shortHint'))}${mini('import-files',I.file,T('add.filesShort'),T('add.filesHint'))}</div>
 <p class="add2-drop">${I.upload}<span>${T('add.dropTip')}</span></p><p class="add-sc"><button class="link-btn" data-act="shortcut-guide">${T('add.shortcuts')}${sf?' · '+T('add.shortcutsOnCount',{count:pc}):''}</button></p></div>`,'import');}
// Jogos instalados no PC: lista com caixinhas (os com prova forte já vêm marcados). Nada entra sozinho.
const EVID={unity:'Unity',unreal:'Unreal',godot:'Godot',gamemaker:'GameMaker',renpy:"Ren'Py",rpgmaker:'RPG Maker',steamworks:'Steam',eos:'Epic Online',bink:'Bink',fmod:'FMOD'};
// Port para PC encontrado: entrou no lugar da versão do emulador do mesmo jogo.
function portToast(r){if(r?.adopted?.length){toast(T('port.adopted',{names:r.adopted.map(a=>a.title).join(', ')}));reload().catch(()=>{});}}
async function installedDialog(after){const r=await api('installed-scan',{});portToast(r);UI.inst={items:r.items||[],sel:new Set((r.items||[]).filter(x=>x.confidence==='high').map(x=>x.path)),after};renderInstalled();}
function renderInstalled(){const st=UI.inst,items=st.items;const row=x=>`<label class="inst-row"><input type="checkbox" data-inst="${esc(x.path)}" ${st.sel.has(x.path)?'checked':''}><span class="inst-ic emu-ic" style="--h:${hueOf(x.title)}"><i>${esc(x.title.replace(/[^A-Za-z0-9]/g,'').slice(0,2).toUpperCase()||'?')}</i><img src="/exe-icon?p=${encodeURIComponent(x.path)}" alt=""></span><span class="inst-t"><b>${esc(x.title)}</b><small title="${esc(x.path)}">${esc(x.root)}</small></span><span class="inst-tags">${x.storeName&&x.store!=='windows'?`<em>${esc(x.storeName)}</em>`:''}${(x.evidence||[]).slice(0,2).map(e=>`<em>${esc(EVID[e]||e)}</em>`).join('')}</span></label>`;
 modal(`<div class="sheet dlg inst" role="dialog" aria-modal="true" aria-labelledby="inst-t"><button class="icon-btn close" data-act="close" aria-label="${T("ui.7b2006fd7af8")}">${I.x}</button><h2 id="inst-t">${T('inst.title')}</h2><p class="sa-lead">${items.length?T('inst.lead'):T('inst.none')} ${T('inst.inCollection')}</p>
 ${items.length?`<div class="inst-selbar"><label class="check-row"><input type="checkbox" data-inst-all ${items.every(x=>st.sel.has(x.path))?'checked':''}><span>${T("ui.a54c2fdb6516")}</span></label><span>${T('inst.selected',{count:st.sel.size})}</span></div><div class="inst-list">${items.map(row).join('')}</div>`:''}
 <div class="dlg-foot">${items.length?`<button class="btn btn-ghost" data-act="close">${T('account.later')}</button><button class="btn btn-primary" data-act="inst-add" ${st.sel.size?'':'disabled'}>${I.plus}${T('inst.add',{count:st.sel.size})}</button>`:`<button class="btn btn-primary" data-act="close">OK</button>`}</div></div>`,'installed');}
async function importInstalled(list){const res=await api('scan',{paths:list.map(x=>x.path),preview:true});const byPath=new Map(list.map(x=>[x.path.toLowerCase(),x]));let resolved=[];for(let i=0;i<res.items.length;i+=25){const r=await api('import-resolve',{scanId:res.scanId,paths:res.items.slice(i,i+25).map(g=>g.path)});resolved.push(...r.items);}
 const items=resolved.map(g=>{const x=byPath.get(g.path.toLowerCase());return x?{...g,title:x.title,gameRoot:x.root}:g;}),added=[];
 for(let i=0;i<items.length;i+=200){const r=await api('import-confirm',{scanId:res.scanId,deferred:true,items:items.slice(i,i+200).map(importItem)});added.push(...r.addedIds);}
 bgFinish(added);await reload();return added.length+(res.existing||[]).length;}

// Pasta de atalhos: 3 passos curtos; recomenda atalhos (um .exe copiado sozinho normalmente não abre o jogo).
function shortcutErrors(r){const list=r?.errors||[];if(!list.length)return;const name=f=>String(f||'').split(/[\\/]/).pop();toast(T('shortcuts.errors',{count:list.length,file:name(list[0].file),reason:TX(list[0].message)}),true);}
function shortcutGuide(){const sf=state.settings.shortcutFolder;modal(`<div class="sheet dlg sg-dlg" role="dialog" aria-modal="true" aria-label="${T('add.shortcuts')}"><button class="icon-btn close" data-act="close" aria-label="${T("ui.7b2006fd7af8")}">${I.x}</button><h2>${T('add.shortcuts')}</h2><p>${T('sg.lead')}</p><ol class="sg-steps"><li><b>${T('sg.s1')}</b><span>${sf?`<code class="path-code">${esc(sf)}</code>`:T('sg.s1h')}</span></li><li><b>${T('sg.s2')}</b><span>${T('sg.s2h')}</span></li><li><b>${T('sg.s3')}</b><span>${T('sg.s3h')}</span></li></ol><p class="note">${T('sg.tip')}</p><div class="dlg-foot">${sf?`<button class="ob-link" data-act="shortcut-folder-pick">${T('sg.other')}</button><button class="btn btn-ghost" data-act="shortcut-folder-sync">${T('shortcuts.sync')}</button><button class="btn btn-primary" data-act="shortcut-folder">${I.folder}${T('shortcuts.open')}</button>`:`<button class="ob-link" data-act="shortcut-folder-pick">${T('sg.other')}</button><button class="btn btn-primary" data-act="shortcut-folder">${I.folder}${T('sg.create')}</button>`}</div></div>`,'shortcut-guide');}
function importItem(g){return {path:g.path,title:g.title,profile:g.profile,platformName:g.platformName,choice:g.choice,gameRoot:g.gameRoot??g.suggestedRoot??''};}
// Tela inicial: procura jogos sozinho (primeira vez: tudo, incluindo varredura do PC; depois: rápida, a cada 12 h).
async function backgroundDiscover(){if(UI.discovering)return;const last=Date.parse(state.settings.discoveredAt||'')||0;if(last&&Date.now()-last<12*3600000)return;UI.discovering=true;render();const run=importGames('discover',null,{background:true,sweep:!last}).catch(()=>{});UI.discoverPromise=run;try{await run;}finally{UI.discovering=false;UI.discoverPromise=null;if(!working){const o=$('#operation');if(o)o.hidden=true;}render();}}
// Andamento da busca de jogos na barra de progresso (emuladores, pastas, leitura e identificação, com contagem).
function watchDiscover(){let on=true;const tick=async()=>{if(!on)return;try{const p=await api('discover-progress');if(on&&p.phase&&Date.now()-p.at<120000)progress(T('disc.p.'+p.phase,{done:p.done,total:p.total}));}catch{}if(on)setTimeout(tick,900);};setTimeout(tick,400);return ()=>{on=false;};}
async function importGames(kind,paths,opts={}){
 const auto=kind==='stores'||kind==='discover',bg=!!opts.background;
 // Uma importação por vez: espera a busca da tela inicial terminar antes de começar outra.
 if(!bg&&UI.discoverPromise){progress(T('discover.searching'));await UI.discoverPromise;}
 if(!auto&&!paths){const r=await api('pick',{kind});paths=r.paths;}if(!auto&&!paths?.length)return;
 const stopWatch=kind==='discover'&&(!bg||UI.ob)?watchDiscover():null;try{
 const result=kind==='stores'?await api('stores-scan',{}):kind==='discover'?await api('discover',{sweep:opts.sweep===undefined?true:opts.sweep,...(opts.stores===false?{stores:false}:{}),...(opts.profile?{profile:opts.profile}:{})}):await api('scan',{paths,preview:true});await reload();
 if(kind==='discover'){if(!(result.items||[]).length){if(!bg)toast((result.existing||[]).length?T('discover.nothingNew',{count:result.existing.length}):T('discover.none'),!(result.existing||[]).length);return {added:[],pending:0,existing:(result.existing||[]).length};}if(!bg)toast(T('discover.found',{count:result.items.length,folders:(result.folders||[]).length}));}if(kind==='stores'&&!(result.items||[]).length&&!(result.existing||[]).length){toast(T('stores.none'),true);return;}if(kind==='stores'&&result.stores?.length)toast(T('stores.found',{count:(result.items||[]).length,stores:result.stores.join(', ')}));
 IM={scanId:result.scanId,items:result.items||[],existing:result.existing||[],errors:result.errors||[],roots:kind==='folder'?paths:[],queue:[],index:0};
 if(kind==='game'&&paths.length===1&&!IM.errors.length&&!IM.items.length&&IM.existing.length===1){const g=IM.existing[0];if(g.hidden){await api('collection-restore',{id:g.id});await reload();}openDetail(g.id);toast(T("ui.bc2c6ce35328"));return;}
 // Resolve in bounded chunks so large folders do not monopolize a single request.
 const resolved=[];for(let i=0;i<IM.items.length;i+=25){if(!bg)progress(T('cli.identifying',{current:Math.min(i+25,IM.items.length),total:IM.items.length}));const r=await api('import-resolve',{scanId:IM.scanId,paths:IM.items.slice(i,i+25).map(g=>g.path)});resolved.push(...r.items);}
 IM.items=resolved;IM.addedIds=[];}finally{stopWatch?.();}
 // Lojas: o usuário escolhe quais jogos importar; arquivos e pastas entram sozinhos quando identificados.
 // Busca automática: entra sozinho só o que é certamente um jogo, ROM/ISO identificada ou jogo de PC com prova (loja, AppID, Steam).
 const ready=kind==='stores'?[]:IM.items.filter(g=>!g.auxiliary&&(g.automatic&&(kind!=='discover'||g.profile!=='pc'||g.store||g.steamAppId||/steam|loja|store/i.test(g.identificationReason||''))||kind==='discover'&&g.profile!=='pc'&&g.platformSource==='header'));IM.items=IM.items.filter(g=>!ready.includes(g));
 if(ready.length){for(let i=0;i<ready.length;i+=500){const r=await api('import-confirm',{scanId:IM.scanId,deferred:true,items:ready.slice(i,i+500).map(importItem)});IM.addedIds.push(...r.addedIds);IM.errors.push(...r.errors);if(r.steam?.message&&!opts.quiet)toast(TX(r.steam.message),!!r.steam.error);}bgFinish(IM.addedIds);await reload();}
 // Busca em segundo plano (tela inicial): o que é certo já entrou; o resto espera numa faixa para revisar depois.
 if(bg){if(IM.addedIds.length&&!opts.quiet)toast(T('discover.added',{count:IM.addedIds.length}));if(IM.items.length){UI.pendingImport={kind,IM:{...IM}};if(!UI.ob)render();}return {added:[...IM.addedIds],pending:IM.items.length,existing:IM.existing.length};}
 if(!IM.items.length&&IM.addedIds.length){IM.queue=[];await finishImport();return;}
 if(IM.addedIds.length)toast(T('games.review',{count:IM.addedIds.length}));
 if(kind==='game'&&IM.items.length===1){IM.queue=IM.items;await showIdentification();return;}
 showImportReview(kind);
}
function showImportReview(kind){
 const groups=new Map();for(const item of IM.items){const key=kind!=='game'&&item.profile==='pc'&&item.suggestedRoot?item.suggestedRoot:item.path;if(!groups.has(key))groups.set(key,[]);groups.get(key).push(item);}IM.groups=[...groups.values()];
   modal(`<div class="sheet dlg import-review" role="dialog" aria-modal="true" aria-label="${T("ui.ed3e75f55642")}"><button class="icon-btn close" data-act="close" aria-label="${T("ui.7b2006fd7af8")}">${I.x}</button><h2>${T("ui.acf94757b385")}</h2><p>${IM.addedIds?.length?IM.addedIds.length+' jogo(s) já adicionado(s) automaticamente. ':''}Selecione os jogos restantes; executáveis auxiliares não são importados automaticamente.</p>${IM.groups.length?`<div class="rv-bar"><label class="check-row"><input type="checkbox" id="import-all"><span>${T("ui.a54c2fdb6516")}</span></label><span class="rv-count" id="rv-count"></span></div><div class="import-candidates">${IM.groups.map((group,i)=>`<div class="import-candidate" data-group="${i}"><label class="ic-main"><input type="checkbox" data-include ${kind==='game'||kind==='stores'||(kind==='discover'&&group[0].profile!=='pc'&&!group[0].auxiliary)?'checked':''}><span class="ic-t"><b>${esc(group[0].title)}${group[0].platformShort?` <span class="id-plat-chip mini">${esc(group[0].platformShort)}</span>`:''}</b><small class="import-path">${esc(group[0].suggestedRoot||group[0].path)}</small></span></label>${group.length>1?`<div class="ic-exe"><label>${T("ui.c44c1c88fbb7")}<select class="inp" data-file>${group.map((g,j)=>`<option value="${j}">${esc(g.path)}</option>`).join('')}</select></label><small>${group.length} ${T("ui.567e86eda076")}</small></div>`:''}</div>`).join('')}</div>`:("<p class=\"note\">"+T("ui.c2fc3f7018b8")+"</p>")}${IM.existing.length?`<details class="note"><summary>${T("ui.1fc6eab0bd55")}${IM.existing.length})</summary>${IM.existing.map(g=>`<p>${esc(g.title)} <button class="btn btn-ghost btn-sm" data-act="${g.hidden?'collection-restore':'open'}" data-id="${g.id}">${g.hidden?T("ui.49ffbedc8022"):T("ui.5360be17fec9")}</button></p>`).join('')}</details>`:''}${issues(IM.errors)}<div class="dlg-foot"><button class="btn btn-ghost" data-act="close">${T("ui.c111e0ab9ddb")}</button><button class="btn btn-primary" id="import-review-next" disabled>${T("ui.c0ef46c81a23")}</button></div></div>`,'import-review');
 const update=()=>{const n=$$('[data-group]').filter(r=>r.querySelector('[data-include]').checked).length;$('#import-review-next').disabled=!n;$('#import-review-next').textContent=n?T('cli.identifySelected',{count:n}):T("ui.38b327964211");const rc=$('#rv-count');if(rc)rc.textContent=T('cli.selectedOf',{count:n,total:$$('[data-group]').length});};
 $('#import-all')?.addEventListener('change',e=>{$$('[data-include]').forEach(c=>c.checked=e.target.checked);update();});$$('[data-include]').forEach(c=>c.addEventListener('change',update));update();
 $('#import-review-next').onclick=()=>task(async()=>{IM.queue=$$('[data-group]').filter(r=>r.querySelector('[data-include]').checked).map(r=>IM.groups[Number(r.dataset.group)][Number(r.querySelector('[data-file]')?.value||0)]);if(IM.queue.length>500)throw Error(T("ui.d8d7f25c59c8"));IM.index=0;if(IM.queue.every(g=>g.automatic)){await finishImport();return;}await showIdentification();},T("ui.40a8370af6e3"));
}
async function showIdentification(){
 const g=IM.queue[IM.index];g.gameRoot??=g.suggestedRoot||'';g.title=String(g.title).replace(/^(play|launch|start|run|iniciar|jogar|executar)\s+/i,'')||g.title;
 const fname=g.path.split(/[\\/]/).pop(),dir=g.path.slice(0,g.path.length-fname.length).replace(/[\\/]$/,''),total=IM.queue.length;
 const p=platformInfo(g.platformKey,g.platformName),source={folder:T('id.detectedFolder'),header:T('id.detectedHeader'),extension:T('id.detectedExtension')}[g.platformSource]||'';
 const platformRow=`<div class="id-plat"><span class="id-plat-chip ${p?'':'unknown'}">${I.pad}<b>${esc(p?p.short:T('id.unknownPlatform'))}</b>${p&&p.short!==p.name?`<span>${esc(p.name)}</span>`:''}</span>${source&&p?`<small>${esc(source)}</small>`:''}<label class="id-plat-change"><span>${T('ui.b7863d569e92')}</span><select class="inp" id="identify-platform-key" aria-label="${T('ui.ccafacf05139')}"><option value="">${T('id.unknownPlatform')}</option>${PLATS().filter(x=>x.key!=='pc'||g.profile==='pc').map(x=>`<option value="${x.key}" ${x.key===g.platformKey?'selected':''}>${esc(x.short===x.name?x.name:x.short+' · '+x.name)}</option>`).join('')}</select></label></div>`;
 const datRow=g.dat?`<div class="id-dat">${I.check}<span>${T('id.datHint',{title:esc(g.dat.title)})}</span>${g.title!==g.dat.title?`<button type="button" class="btn btn-ghost btn-sm" id="identify-use-dat">${T('id.useDat')}</button>`:''}</div>`:'';
 modal(`<div class="sheet dlg import-identify" role="dialog" aria-modal="true" aria-label="${T("ui.cff3c5f0cc40")}"><button class="icon-btn close" data-act="close" aria-label="${T("ui.7b2006fd7af8")}">${I.x}</button><div class="id-head"><h2>${T('id.selectTitle')}</h2>${total>1?`<span class="id-count">${T("ui.4cc92d6eb5a5")} ${IM.index+1} ${T("ui.600ccd1b7156")} ${total}</span>`:''}</div>${total>1?`<div class="idprog"><i style="width:${(IM.index/total)*100}%"></i></div>`:''}<p class="id-file" title="${esc(g.path)}">${I.file}<span>${esc(fname)}</span></p><form id="identify-search"><div class="idsearch">${I.search}<input class="inp" id="identify-query" value="${esc(String(g.title).replace(/^(play|launch|start|run|iniciar|jogar|executar)\s+/i,''))}" placeholder="${T("ui.fdde1aa24da4")}" aria-label="${T("ui.041cf140ad96")}" maxlength="200" required minlength="2"><button class="btn btn-primary btn-sm">${T("ui.119b32e0ef93")}</button></div></form><div id="identify-steam"></div><div id="identify-results" aria-live="polite"></div><div id="identify-platform-choice"></div><details class="id-more" ${g.needsReview?'open':''}><summary>${T('id.more')}</summary><div class="id-more-in"><div class="idfile1" hidden>${I.file}<b title="${esc(g.path)}">${esc(fname)}</b><span title="${esc(dir)}">${esc(dir)}</span></div>${platformRow}${datRow}${['pc','ps3','vita3k','shadps4'].includes(g.profile)?`<details class="identify-execution"><summary>${T("ui.d2336ce31072")}</summary><div class="idroot1"><span>${T("ui.8386ff7384a5")}</span><input class="inp" id="identify-root" value="${esc(g.gameRoot)}" readonly placeholder="${T("ui.c73d8d8952e4")}" title="${T("ui.e54bbb72e492")}"><button class="btn btn-ghost btn-sm" type="button" id="identify-pick-root">${T("ui.b7863d569e92")}</button><button class="btn btn-ghost btn-sm" type="button" id="identify-clear-root">${T("ui.7f2f1292ecb6")}</button></div></details>`:''}<details class="identify-execution" open><summary>${T("ui.52a6ac7f2feb")} ${g.needsReview?T("ui.30180aa16db3"):''}</summary><label>${T("ui.0da6ee7b2a69")}<select class="inp" id="identify-profile">${Object.entries(state.settings.profiles).map(([key,pr])=>`<option value="${key}" ${key===g.profile?'selected':''}>${esc(pr.name)}</option>`).join('')}</select></label></details></div></details><p class="id-status" id="identify-status"></p><div class="dlg-foot"><button class="btn btn-ghost" id="identify-skip">${IM.queue.length>1?T("ui.6e086ccd1708"):T("ui.c111e0ab9ddb")}</button><button class="btn btn-primary" id="identify-next">${IM.index+1<IM.queue.length?T("ui.6b812128ff3d"):T("ui.6fbe8193b423")}</button></div></div>`,'import-identify');
 $('#identify-search').onsubmit=e=>{e.preventDefault();task(searchIdentification,T("ui.af37079552c7"));};
 $('#identify-pick-root')?.addEventListener('click',()=>task(async()=>{const r=await api('pick',{kind:'folder'});if(r.paths[0]){g.gameRoot=r.paths[0];$('#identify-root').value=g.gameRoot;}},T("ui.5672adbec478")));
 $('#identify-clear-root')?.addEventListener('click',()=>{g.gameRoot='';$('#identify-root').value='';});
 $('#identify-query').addEventListener('input',()=>{delete g.choice;$('#identify-platform-choice').innerHTML='';$('#identify-status').textContent=T("ui.915bca8a141f");});
 $('#identify-platform-key')?.addEventListener('change',e=>{const x=PLATS().find(pl=>pl.key===e.target.value);g.platformKey=x?.key||null;g.platformName=x?.name||'Não informada';g.platformSource=x?'manual':null;if(x?.profiles?.length&&!x.profiles.includes(g.profile)){g.profile=x.profiles.find(k=>state.settings.profiles[k])||g.profile;const sel=$('#identify-profile');if(sel)sel.value=g.profile;}delete g.choice;$('#identify-platform-choice').innerHTML='';task(searchIdentification,T("ui.af37079552c7"));});
 $('#identify-use-dat')?.addEventListener('click',()=>{$('#identify-query').value=g.dat.title;g.title=g.dat.title;delete g.choice;task(searchIdentification,T("ui.af37079552c7"));});
 $('#identify-next').onclick=()=>task(async()=>{g.title=$('#identify-query').value.trim()||g.title;const profile=$('#identify-profile').value;if(profile!==g.profile){g.profile=profile;if(!g.platformKey)g.platformName=state.settings.profiles[profile].platform;}const chosen=$('#identity-platform')?.value;if(chosen){g.platformName=chosen;g.platformKey=platformInfo(null,chosen)?.key||null;}g.gameRoot=$('#identify-root')?.value||'';IM.index++;if(IM.index<IM.queue.length)await showIdentification();else await finishImport();},T("ui.93e5561fbbeb"));
 $('#identify-skip').onclick=()=>task(async()=>{IM.queue.splice(IM.index,1);if(IM.index<IM.queue.length)await showIdentification();else if(IM.queue.length||IM.addedIds?.length)await finishImport();else closeModal(true);},T("ui.79ed272e9d33"));
 const isPC=['pc','custom','store'].includes(g.profile)&&!g.store;
 if(isPC&&g.guess===undefined){$('#identify-results').innerHTML=`<div class="sa-loading"><i></i></div>`;try{g.guess=await api('guess-game',{path:g.path});}catch{g.guess=null;}if(g.guess?.query&&IM.queue[IM.index]===g){g.title=g.guess.query;const qi=$('#identify-query');if(qi)qi.value=g.guess.query;}}
 if(isPC)renderSteamStrip(g);
 await searchIdentification();
 // Port de console: o dump do jogo traz o nome oficial (PARAM.SFO). Resultado com o mesmo nome = certeza; entra sem perguntar.
 const port=g.guess?.port,key=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[™®©]/g,'').replace(/[^a-z0-9]+/g,'');
 if(port&&!g.portAuto&&IM.queue[IM.index]===g&&UI.modalKey){const it=(IM.matches||[]).find(m=>key(m.name)===key(port.title));if(it){g.portAuto=true;g.choice=it.key;g.title=it.name;g.steamAsk=false;toast(T('id.autoPort',{title:it.name,platform:platShort(port.platform)}));await nextIdentification();}}
}
// Jogos da Steam com o mesmo nome aparecem no topo da mesma tela; os outros resultados ficam logo abaixo.
function renderSteamStrip(g){const box=$('#identify-steam');if(!box)return;const list=(g.guess?.candidates||[]).filter(c=>c.score>=.7).slice(0,3);
 box.innerHTML=list.length?`<h4 class="id-group">${T('id.onSteam')}</h4><div class="id-steam-row">${list.map(c=>`<button type="button" class="sa-item" data-steam-app="${Number(c.appId)}" data-name="${esc(c.name)}"><img src="https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/${Number(c.appId)}/header.jpg" alt="" loading="lazy" referrerpolicy="no-referrer"><span><b>${esc(c.name)}</b><small>Steam · AppID ${Number(c.appId)}</small></span>${I.right}</button>`).join('')}</div>${g.guess?.port?`<p class="note">${T('id.portFound',{title:esc(g.guess.port.title),platform:esc(platShort(g.guess.port.platform))})}</p>`:''}`:(g.guess?.port?`<p class="note">${T('id.portFound',{title:esc(g.guess.port.title),platform:esc(platShort(g.guess.port.platform))})}</p>`:'');
 for(const b of $$('[data-steam-app]'))b.onclick=()=>task(async()=>{g.steamPick={appId:Number(b.dataset.steamApp),name:b.dataset.name};g.title=b.dataset.name;g.steamAsk=true;await nextIdentification();},T('steamLink.title'));}
// Antes de identificar um jogo de PC: é um jogo da Steam? Se for, a ficha, as capas e as conquistas vêm de lá.
async function nextIdentification(){IM.index++;if(IM.index<IM.queue.length)await showIdentification();else await finishImport();}
function steamAsk(g){
 const head=`<button class="icon-btn close" data-act="close" aria-label="${T("ui.7b2006fd7af8")}">${I.x}</button>`,file=`<p class="id-file">${I.file}<span>${esc(g.path.split(/[\\/]/).pop())}</span></p>`;
 modal(`<div class="sheet dlg steam-ask" role="dialog" aria-modal="true" aria-labelledby="sa-t">${head}<h2 id="sa-t">${T('guess.looking')}</h2>${file}<div class="sa-loading"><i></i></div></div>`,'steam-ask');
 const notSteam=names=>{g.steamAsk=false;if(names?.[0])g.title=names[0];task(showIdentification,T("ui.af37079552c7"));};
 const pick=(appId,name)=>task(async()=>{g.steamPick={appId:Number(appId),name};g.title=name;g.steamAsk=true;await nextIdentification();},T('steamLink.title'));
 const listView=(r,query)=>{modal(`<div class="sheet dlg steam-ask" role="dialog" aria-modal="true" aria-labelledby="sa-t">${head}<h2 id="sa-t">${T('steamAsk.title')}</h2><p class="sa-lead">${T('steamAsk.lead')}</p>${file}
  <form id="sa-form" class="idsearch">${I.search}<input class="inp" name="q" value="${esc(query)}" maxlength="160" required><button class="btn btn-primary btn-sm">${T('ui.119b32e0ef93')}</button></form><div id="sa-results" class="sa-results" aria-live="polite"></div>
  <div class="dlg-foot"><button class="btn btn-ghost" id="sa-none">${T('steamLink.notOnSteam')}</button></div></div>`,'steam-ask');
  const show=items=>{const box=$('#sa-results');if(!box)return;box.innerHTML=items.length?items.slice(0,6).map(it=>`<button type="button" class="sa-item" data-app="${Number(it.appId)}" data-name="${esc(it.name)}"><img src="https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/${Number(it.appId)}/header.jpg" alt="" loading="lazy" referrerpolicy="no-referrer"><span><b>${esc(it.name)}</b><small>AppID ${Number(it.appId)}</small></span>${I.right}</button>`).join(''):`<p class="note">${T('steamAsk.none')}</p>`;for(const b of $$('.sa-item'))b.onclick=()=>pick(b.dataset.app,b.dataset.name);};
  const search=async q=>{const box=$('#sa-results');if(box)box.innerHTML=`<p class="note">${T('steamLink.detecting')}</p>`;let items=[];try{items=(await api('steam-link-search',{query:q})).items||[];}catch{}show(items);};
  $('#sa-form').onsubmit=e=>{e.preventDefault();search(e.target.elements.q.value.trim());};$('#sa-none').onclick=()=>notSteam(r.names);
  if(r.candidates?.length)show(r.candidates);else search(query);};
 api('guess-game',{path:g.path}).then(r=>{if(UI.modalKey!=='steam-ask')return;const query=r.names?.[0]||String(g.title).replace(/^(play|launch|start|run|iniciar|jogar|executar)\s+/i,'');
  if(!r.best){listView(r,query);return;}const b=r.best;
  modal(`<div class="sheet dlg steam-ask guess" role="dialog" aria-modal="true" aria-labelledby="sa-t">${head}<h2 id="sa-t">${T('guess.isThis')}</h2>${file}
   <div class="guess-card"><img src="https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/${Number(b.appId)}/library_600x900.jpg" alt="" referrerpolicy="no-referrer"><div><span class="ps-kick">Steam</span><b>${esc(b.name)}</b><small>${T('guess.from',{names:esc((r.names||[]).slice(0,2).join(' · '))})}</small></div></div>
   <div class="guess-act"><button class="btn btn-primary btn-lg" id="g-ok">${I.check}${T('guess.confirm')}</button><button class="btn btn-ghost btn-lg" id="g-other">${T('guess.other')}</button></div><p class="guess-none"><button class="link-btn" id="g-none">${T('steamLink.notOnSteam')}</button></p></div>`,'steam-ask');
  $('#g-ok').onclick=()=>pick(b.appId,b.name);$('#g-other').onclick=()=>listView(r,query);$('#g-none').onclick=()=>notSteam(r.names);
 }).catch(()=>listView({names:[]},String(g.title)));}
// Um cartão por jogo; resultados da plataforma detectada primeiro, demais plataformas recolhidas.
function identityCards(items,p,attr){const card=it=>{const i=items.indexOf(it),plats=p?.key==='pc'&&it.source==='IGDB'?(it.platforms||[]).map(x=>platShortName(x.name)).slice(0,3).join(' · '):it.platformMatch===false?(it.platforms||[]).map(x=>platShortName(x.name)).slice(0,3).join(' · '):p?p.short:it.source==='IGDB'?(it.platforms||[]).map(x=>platShortName(x.name)).slice(0,2).join(' · '):'SteamGridDB';return `<button type="button" class="idcard ${it.best?'best':''}" ${attr}="${i}"><span class="idcv">${it.preview?`<img src="${esc(it.preview)}" alt="" loading="lazy" referrerpolicy="no-referrer">`:`<span class="identity-placeholder">${I.pad}</span>`}<span class="idchk">${I.check}</span>${it.best?`<span class="idbest">${T('id.best')}</span>`:''}</span><b>${esc(it.name)}</b><small>${esc([it.year,plats].filter(Boolean).join(' · '))}</small></button>`;};
 const pcMode=p?.key==='pc',q=($('#identify-query')?.value||'').toLowerCase().replace(/[^a-z0-9]/g,''),near=it=>{const n=String(it.name).toLowerCase().replace(/[^a-z0-9]/g,'');return n===q?0:n.startsWith(q)||q.startsWith(n)?1:2;};let mine=p&&!pcMode?items.filter(it=>it.platformMatch!==false):items,others=p&&!pcMode?items.filter(it=>it.platformMatch===false):[];if(pcMode)mine=[...items].sort((a,b)=>near(a)-near(b));
 return (mine.length?`${p&&!pcMode?`<h4 class="id-group">${T('id.forPlatform',{platform:esc(p.short)})}</h4>`:pcMode?`<h4 class="id-group">${T('id.allResults')}</h4>`:''}<div class="idgrid">${mine.slice(0,12).map(card).join('')}</div>`:others.length?`<p class="note">${T('id.noPlatformResults',{platform:esc(p?.short||'')})}</p>`:`<div class="id-empty">${I.search}<b>${T("ui.0fff457eec19")}</b><p>${T("ui.fd61fed52ba7")}</p></div>`)+(others.length?`<details class="id-others" ${mine.length?'':'open'}><summary>${T('id.otherPlatforms',{count:others.length})}</summary><div class="idgrid">${others.slice(0,12).map(card).join('')}</div></details>`:'');}
async function searchIdentification(){
 const g=IM.queue[IM.index],query=$('#identify-query').value.trim();if(query.length<2)return;
 const box=$('#identify-results');box.textContent=T("ui.af37079552c7");const p=platformInfo(g.platformKey,g.platformName);
 try{const r=g.suggestions&&query===g.suggestionQuery&&(g.suggestionPlatform??g.platformKey??null)===(g.platformKey||null)?{items:g.suggestions,warnings:[]}:await api('external-search',{query,preserveChoices:true,...(g.platformKey?{platformKey:g.platformKey}:{})});g.suggestionPlatform=g.platformKey||null;IM.matches=r.items;box.innerHTML=identityCards(r.items,p,'data-identity')+issues(r.warnings);
  $$('[data-identity]').forEach(button=>button.onclick=()=>{const it=IM.matches[Number(button.dataset.identity)];g.choice=it.key;g.title=it.name;$('#identify-query').value=it.name;$$('[data-identity]').forEach(b=>b.classList.toggle('selected',b===button));const platforms=it.platforms||[];
   // Mesmo jogo em outra plataforma: pede confirmação da plataforma em vez de avançar sozinho.
   if(p?.key==='pc')g.steamAsk=false;if(p&&p.key!=='pc'&&it.platformMatch===false&&it.source==='IGDB'&&platforms.length){$('#identify-platform-choice').innerHTML='<label>'+T('ui.ccafacf05139')+'<select class="inp" id="identity-platform">'+platforms.map(x=>'<option value="'+esc(x.name)+'">'+esc(platformLabel(x.name))+'</option>').join('')+'</select></label>';$('#identify-status').textContent=T('id.confirmPlatform',{title:it.name});$('#identify-next').focus();return;}
   $('#identify-platform-choice').innerHTML=!p&&it.source==='IGDB'&&platforms.length?'<label>'+T('ui.ccafacf05139')+'<select class="inp" id="identity-platform">'+platforms.map(x=>'<option value="'+esc(x.name)+'" '+(x.name===g.platformName?'selected':'')+'>'+esc(platformLabel(x.name))+'</option>').join('')+'</select></label>':'';$('#identify-status').textContent=T('id.selected',{title:it.name});if(p||!platforms.length||it.source!=='IGDB')$('#identify-next').click();});
 }catch(e){box.innerHTML='<p class="note">'+esc(TX(e.message))+' '+T('cli.continueLater')+'</p>';}
}
async function finishImport(){
 const result=IM.queue.length?await api('import-confirm',{scanId:IM.scanId,deferred:true,items:IM.queue.map(importItem)}):{addedIds:[],errors:[]};
 if(IM.roots.length)await api('settings',{roots:[...new Set([...state.settings.roots,...IM.roots])]});
 if(result.steam?.message)toast(TX(result.steam.message),!!result.steam.error);
 const fresh=result.addedIds||[];if(IM.queue.some(q=>q.steamPick||q.steamAsk===false)){await reload();for(const q of IM.queue){const gg=S.games.find(x=>x.path&&q.path&&x.path.toLowerCase()===q.path.toLowerCase());if(!gg)continue;try{if(q.steamPick)await api('steam-link',{id:gg.id,appId:q.steamPick.appId});else if(q.steamAsk===false)await api('steam-unlink',{id:gg.id});}catch{}}}bgFinish(fresh);const ids=[...new Set([...(IM.addedIds||[]),...fresh])];await reload();selection.clear();UI.view='library';UI.selectMode=false;UI.platform='';UI.plats=[];UI.q='';UI.newCandidates=0;render();
 // Jogo de PC que o Cinder Deck não associou sozinho a um jogo da Steam: a escolha é feita aqui, na hora de adicionar
 // (a Steam não pergunta nada depois). "Não está na Steam" também é uma resposta válida.
 const inQueue=g=>IM.queue.some(q=>q.path&&g.path&&q.path.toLowerCase()===g.path.toLowerCase()),needsSteam=id=>{const g=G(id);return g&&!g.native&&['pc','store','custom'].includes(g.profile)&&!g.steamAppId&&!g.steamLinkDisabled&&!inQueue(g);};
 if(ids.length===1){openDetail(ids[0]);if(needsSteam(ids[0]))steamLinkDialog(ids[0]);if(result.errors?.length||IM.errors?.length)toast(T("ui.4f5af10ae47a"),true);return;}
 const showDone=()=>{
   modal(`<div class="sheet dlg import-review import-done" role="dialog" aria-modal="true" aria-label="${T("ui.814188822d0b")}"><button class="icon-btn close" data-act="close" aria-label="${T("ui.7b2006fd7af8")}">${I.x}</button><div class="done-h"><span class="done-ic">${I.check}</span><div><h2>${T('games.added',{count:ids.length})}</h2><p>${T("ui.bd2bd448fa80")}</p></div></div><div class="done-list">${ids.map(id=>`<button class="import-added" data-act="open" data-id="${id}"><span class="li-cv">${art(G(id),'cover')}</span><span class="ia-t">${esc(G(id)?.title)}</span>${I.right}</button>`).join('')}</div>${issues([...(IM.errors||[]),...(result.errors||[])])}<div class="dlg-foot"><button class="btn btn-ghost" id="import-undo">${T("ui.423817835632")}</button><button class="btn btn-ghost" data-act="close">${T("ui.456d95c6cc53")}</button><button class="btn btn-primary" id="import-sync" ${ids.length?'':'disabled'}>${T("ui.e04fb2ae829a")}</button></div></div>`,'import-result');$('#import-sync').onclick=()=>syncDialog(ids);$('#import-undo').onclick=()=>task(async()=>{await api('collection-hide-many',{ids});closeModal(true);await reload();toast(T("ui.dc49420fa4f1"));},T("ui.40dae7a651d5"));};
 // Primeiro a confirmação dos jogos da Steam (fora da tarefa de importação, para os botões responderem), depois o resumo.
 if(ids.some(needsSteam)){const list=ids.filter(needsSteam);setTimeout(()=>steamConfirmDialog(list).then(showDone,showDone),0);return;}
 showDone();
}
function hideCollection(ids){ids=ids.filter(id=>G(id)&&!G(id).native);if(!ids.length)return;const games=ids.map(G),one=games.length===1;modal(`<div class="sheet dlg" role="dialog" aria-modal="true" aria-label="${T('detail.remove')}"><button class="icon-btn close" data-act="close" aria-label="${T("ui.7b2006fd7af8")}">${I.x}</button><h2>${one?T('remove.titleOne',{title:esc(games[0].title)}):T('remove.titleMany',{count:games.length})}</h2><p>${T('remove.body')}</p>${games.some(g=>g.inSteam)?`<p class="note">${T('remove.steam')}</p>`:''}<div class="dlg-foot"><button class="btn btn-ghost" data-act="close">${T("ui.c111e0ab9ddb")}</button><button class="btn btn-danger" id="hide-confirm">${I.trash}${T('detail.remove')}</button></div></div>`,'hide-collection');$('#hide-confirm').onclick=()=>task(async()=>{const r=await api('remove-games',{ids});selection.clear();UI.featured=null;closeModal(true);await reload();toast(r.message);},T('detail.remove'));}
function launchDialog(id){const g=G(id),profiles=state.settings.profiles||{},profile=g.profile||'psp';modal(`<div class="sheet dlg" role="dialog" aria-modal="true" aria-label="${T("ui.2bba61aa0b77")}"><button class="icon-btn close" data-act="close" aria-label="${T("ui.7b2006fd7af8")}">${I.x}</button><h2>${T("ui.2bba61aa0b77")}</h2><p>${esc(g.title)}</p>${g.demo?'':`<label>${T('launch.file')}<div class="field-in"><input class="inp" value="${esc(g.path||'')}" readonly><button type="button" class="btn btn-ghost" data-act="relocate" data-id="${g.id}">${T('launch.change')}</button></div></label>`}<form id="launch-form"><label>${T('launch.profile')}<select class="inp" name="profile">${Object.entries(profiles).map(([k,p])=>`<option value="${k}" ${k===profile?'selected':''}>${esc(p.name)}</option>`).join('')}</select></label><label>${T("ui.ccafacf05139")}<input class="inp" name="platformName" value="${esc(g.platformName)}"></label><label>${T("ui.d97babadfef0")}<div class="field-in"><input class="inp" name="exe"><button type="button" class="btn btn-ghost" data-launch-pick="exe">${T('launch.pick')}</button></div></label><label>${T('launch.args')}<input class="inp" name="args"></label><p class="note">{game} será substituído pelo caminho do jogo. No perfil Windows, o próprio .exe selecionado é iniciado.</p><label>${T("ui.1e11c5a38372")}<div class="field-in"><input class="inp" name="core"><button type="button" class="btn btn-ghost" data-launch-pick="core">Escolher</button></div></label><label class="check-row"><input name="saveDefault" type="checkbox" checked>${T("ui.39b72bb9d957")}</label><div class="dlg-foot"><button class="btn btn-primary">${T("ui.a0d93ff2e37f")}</button></div></form></div>`,'launch:'+id);const form=$('#launch-form'),fill=key=>{const config=key===profile?{...state.settings.launchers?.[key],...g.launch}:state.settings.launchers?.[key]||{};form.elements.exe.value=config.exe||(key==='psp'?state.settings.emulator:'');form.elements.args.value=config.args??profiles[key].args;form.elements.core.value=config.core||'';};fill(profile);form.elements.profile.onchange=e=>{fill(e.target.value);form.elements.platformName.value=profiles[e.target.value].platform;};for(const b of $$('[data-launch-pick]'))b.onclick=()=>task(async()=>{const key=b.dataset.launchPick,r=await api('pick',{kind:key==='core'?'core':'launcher'});if(r.paths[0])form.elements[key].value=r.paths[0];},T("ui.2b69cecb24f8"));form.onsubmit=e=>{e.preventDefault();const b={id};for(const k of ['profile','platformName','exe','args','core'])b[k]=form.elements[k].value;b.saveDefault=form.elements.saveDefault.checked;task(async()=>{const r=await api('launch',b);await reload();openDetail(id);toast(r.message);},T("ui.4f6f9030bd71"));};}
function dataDialog(id){const g=G(id),p=platformInfo(g.platformKey,g.platformName);modal(`<div class="sheet dlg data-dlg" role="dialog" aria-modal="true" aria-label="${T("ui.5f1e2c693185")}"><button class="icon-btn close" data-act="close" aria-label="${T("ui.7b2006fd7af8")}">${I.x}</button><h2>${T("ui.e4b812306c59")}</h2><p>${T("ui.881deb3c11e6")}</p><p>${esc(g.title)}${p?` · <span class="id-plat-chip mini">${esc(p.short)}</span>`:''}</p>${!g.native?`<div class="gl-data-tip"><span>Não tem chaves de API? Pesquise em Steam, HLTB e Wikipédia de uma vez:</span><button type="button" class="btn btn-primary btn-sm" data-act="game-link" data-id="${esc(id)}">🔗 Busca universal</button></div>`:''}<form id="lookup"><div class="field-in"><input class="inp" name="query" value="${esc(g.dat?.title||g.title)}" required><button class="btn btn-primary">${T("ui.119b32e0ef93")}</button></div></form><div id="matches"></div><form id="meta"><label>${T("ui.13030dd962f4")}<input class="inp" name="title" value="${esc(g.title)}" required maxlength="200"></label><label>${T("ui.469768598e0f")}<textarea class="inp" name="summary" rows="4">${esc(g.metadata.summary||'')}</textarea></label><div class="row-f"><label>${T("ui.3feb9f4e53b5")}<input class="inp" name="developer" value="${esc(g.metadata.developer||'')}"></label><label>${T("ui.7dc57f7a359e")}<input class="inp" name="publisher" value="${esc(g.metadata.publisher||'')}"></label></div><label>${T("ui.04c60fd2a859")}<input class="inp" type="date" name="release" value="${esc(g.metadata.release||'')}"></label><div class="dlg-foot"><button class="btn btn-primary">${T("ui.b5a861958933")}</button></div></form></div>`,'data:'+id);
 $('#meta').onsubmit=e=>{e.preventDefault();const f=e.target,b={id};for(const k of ['summary','developer','publisher','release'])b[k]=f.elements[k].value;const title=f.elements.title.value;task(async()=>{await api('edit',{id,title});await api('metadata',b);await reload();openDetail(id);toast(T("ui.7785bf87af11"));},T("ui.2ef8b4a9297c"));};
 $('#lookup').onsubmit=e=>{e.preventDefault();const query=e.target.elements.query.value;task(async()=>{const result=await api('recognize',{id,query}),grouped=result.grouped||[];
  const advanced=['sgdb','igdb','ra'].map(k=>`<label>${{sgdb:T("ui.0cbfa7bd6e31"),igdb:T("ui.b342d974c66a"),ra:T("ui.6c64a4b06128")}[k]}<select class="inp" id="match-${k}"><option value="">${T("ui.6c66d3821dfa")}</option>${result[k].map(a=>`<option value="${a.id}">${esc(a.name)}${a.platforms?' · '+esc(a.platforms.map(x=>platShortName(x.name)).join(', ')):''}${a.first_release_date?' · '+new Date(a.first_release_date*1000).getUTCFullYear():''} · #${a.id}</option>`).join('')}</select></label>`).join('');
  $('#matches').innerHTML=identityCards(grouped,p,'data-choice')+issues(result.errors)+'<label class="check-row"><input type="checkbox" id="replace-identity" checked>'+T('cli.replaceIdentity')+'</label>'+`<details class="id-advanced"><summary>${T('data.advanced')}</summary>${advanced}<button class="btn btn-primary" id="choose-data">${T('cli.applyMatches')}</button></details>`;
  $$('[data-choice]').forEach(button=>button.onclick=()=>{const it=grouped[Number(button.dataset.choice)];task(async()=>{await api('select-choice',{id,choice:it.key,replaceIdentity:$('#replace-identity').checked});await reload();dataDialog(id);toast(T("ui.25a9b9417923"));},T("ui.d35e1ec486a0"));});
  $('#choose-data').onclick=()=>{const b={id};for(const k of ['sgdb','igdb','ra'])b[k]=$('#match-'+k).value;if(!b.sgdb&&!b.igdb&&!b.ra){toast(T("ui.05212981ba82"),true);return;}task(async()=>{b.replaceIdentity=$('#replace-identity').checked;const r=await api('select',b);await reload();dataDialog(id);toast(T("ui.25a9b9417923"));},T("ui.d35e1ec486a0"));};},T("ui.e0c2e8d999f9"));};}
async function achDialog(id){const ticket=++achievementTicket,g=G(id),data=await api('achievements?id='+encodeURIComponent(id));if(ticket!==achievementTicket)return;UI.achievementGame=id;modal(`<div class="sheet ts-ach-dialog" role="dialog" aria-modal="true" aria-label="${T('ui.fe4111435168')}"><button class="ts-ach-close" data-act="close" aria-label="${T('ui.7b2006fd7af8')}">×</button><div data-ach-view></div></div>`,'ach');achievementView=globalThis.TaigaAchievementView.mount($('#layer [data-ach-view]'),{game:g,data,T,language:L?.language||'pt-BR',image:value=>globalThis.TaigaAchievementView.safeImage(value.startsWith('url:')?value.slice(4):value.startsWith('/art/')?value:artURL(value)),onToggle:async(trophy,on)=>{const next=await api('port-trophy',{id,trophy:Number(trophy),unlocked:on});return next;},settingsHTML:`<button data-act="achievement-source" data-id="${id}">${T('ui.dd1a73364b97')}</button>${!g.native?` <button data-act="steam-link" data-id="${id}">${T('steamLink.title')}</button>`:''}`});let attempts=0;const poll=async()=>{if(UI.modalKey!=='ach'||achievementTicket!==ticket||++attempts>180)return;try{const next=await api('achievements?id='+encodeURIComponent(id));if(UI.modalKey!=='ach'||achievementTicket!==ticket)return;achievementView?.update(next);}catch{}achievementTimer=setTimeout(poll,5000);};achievementTimer=setTimeout(poll,5000);}

const KINDS=[['cover',T("ui.be00c454b280")],['hero',T("ui.159a83451e2a")],['logo',T("ui.83fce8327410")],['icon',T("ui.5f019bb4f857")],['wide',T("ui.4f57a1ce99e6")]];
const SLIDE={cover:[250,375,215],hero:[600,200,470],logo:[480,170,380],icon:[200,200,180],wide:[460,215,380]};
async function openEditor(id){const g=G(id);E={id,kind:'cover',sel:{...g.art},items:{},pages:{},back:UI.view==='game'?'detail:'+UI.gameId:UI.modalKey,warning:''};await loadEditorPage(0);}
async function loadEditorPage(page){const k=E.kind,g=G(E.id);if(page===0&&E.items[k]){renderEditor();return;}if(!E.items[k])E.items[k]=g.art[k]?[{choice:g.art[k],preview:artURL(g.art[k]),author:T("ui.8c71d837807f")}]:[];try{const r=await api('art-list',{id:g.id,kind:k,page});const known=new Set(E.items[k].map(item=>item.url||item.preview));const cap=page===0?5:(E.items[k].length+5);for(const item of r.items){if(E.items[k].length>=cap)break;const key=item.url||item.preview;if(known.has(key))continue;known.add(key);E.items[k].push(item);}E.pages[k]=page;E.warning=r.items.length?'':T("ui.5a08d230b3de");}catch(e){E.warning=e.message;}if(!E.sel[k]&&E.items[k].length)E.sel[k]=E.items[k][0].choice;renderEditor();}
function edItems(){return E.items[E.kind].map(a=>a.choice);}
function edArt(g,k,v){const item=E.items[k]?.find(a=>a.choice===v);return item?`<img src="${esc(item.preview)}" alt="${esc(item.author||T("ui.c6c377f57bac"))}" referrerpolicy="no-referrer">`:("<div class=\"art-empty\">"+T("ui.01c119dc9e1b")+"</div>");}
async function edSave(){const id=E.id,back=E.back,native=!!G(id).native,selections={};for(const [k] of KINDS)if(E.sel[k]&&E.sel[k]!==G(id).art[k])selections[k]=E.sel[k];await api('art-save',{id,selections});E=null;closeModal(true);await reload();if(native){await loadOwned();nativeDetail(id);toast(T("ui.b5d479955c48"));return;}toast(T("ui.a6febbcc22be"));if(back?.startsWith('detail:'))openDetail(id);}
function renderEditor(){
  const mounted=$('.sheet.ed');if(mounted&&E.renderedKind===E.kind&&E.renderedChoices===JSON.stringify(edItems())){updateEditorSelection();return;}
  const g = G(E.id); const k = E.kind; const items = edItems();
  const cur = Math.max(0, items.indexOf(E.sel[k]));
  const [w,h,gap] = SLIDE[k];
  const slides = items.map((v,i)=>{
    const o = i-cur;
    const sc = o===0?1:(Math.abs(o)===1?.8:.64);
    return `<div class="slide ${k==='logo'?'logo':''} ${o===0?'cur':''}" data-act="ed-pick" data-v="${esc(v)}" style="width:${w}px;height:${h}px;margin:${-h/2}px 0 0 ${-w/2}px;transform:translateX(${o*gap}px) scale(${sc});opacity:${o===0?1:Math.abs(o)===1?.55:.25};z-index:${10-Math.abs(o)};filter:${o?'saturate(.7)':'none'};visibility:${Math.abs(o)>2?'hidden':'visible'}">${edArt(g,k,v)}</div>`;
  }).join('');
  const label = {cover:'capa',hero:'fundo',logo:'logo',icon:T("ui.368a73df0d1c"),wide:T("ui.e18647c5e6ed")}[k];
  const thumbs = items.map((v,i)=>`<button class="thumb ${i===cur?'on':''}" data-act="ed-pick" data-v="${esc(v)}" aria-label="${T('aria.choose',{label,n:i+1})}" aria-pressed="${i===cur}">${edArt(g,k,v)}${v.startsWith('local:')?("<span class=\"tag\">"+T("ui.7dae4f777326")+"</span>"):''}</button>`).join('');
  const dirty = kk => E.sel[kk] !== g.art[kk] || false;
  editorShell(`<div class="sheet ed" role="dialog" aria-modal="true" aria-label="${T("ui.d5bded45148e")}">
    <button class="icon-btn close" data-act="ed-cancel" aria-label="${T("ui.7b2006fd7af8")}">${I.x}</button>
    <div class="ed-head"><h2>${T("ui.d5bded45148e")} <span>${esc(g.title)}</span></h2><span style="flex:1"></span>
      <div class="ed-tabs" role="tablist">${KINDS.map(([kk,l])=>`<button role="tab" aria-selected="${kk===k}" class="ed-tab ${kk===k?'on':''} ${dirty(kk)?'dirty':''}" data-act="ed-kind" data-k="${kk}">${l}<i title="Alterado"></i></button>`).join('')}</div></div>
    <div class="ed-main">
      <div class="stage" id="stage">
        <button class="stage-nav p" data-act="ed-step" data-d="-1" aria-label="${T("ui.d97f1097b8f3")}">${I.left}</button>
        <div class="stage-track" style="height:${Math.max(h+60, 260)}px">${slides}</div>
        <button class="stage-nav n" data-act="ed-step" data-d="1" aria-label="${T("ui.e5f52d40e3a5")}">${I.right}</button>
        <div class="stage-meta"><div class="dots">${items.map((_,i)=>`<i class="${i===cur?'on':''}"></i>`).join('')}</div></div>
      </div>
      <aside class="ed-side"><div class="ed-side-h"><b>${T("ui.73332a9ac591")}</b><span>${items.length} ${label==='ícone'?T("ui.dbc999af1e4c"):label==='logo'?'logos':label==='fundo'?'fundos':'capas'}</span></div>
        <div class="thumbs art-${k}" role="group" aria-label="${T('cli.allOptions',{label})}">${thumbs}</div>
        <button class="upload" data-act="ed-upload">${I.upload}${T("ui.f0e98365ec9c")}</button>${k==='logo'?`<button class="btn btn-ghost btn-sm" data-act="invisible-logo" data-id="${g.id}" title="Aplica um PNG transparente 1x1 para esconder o texto gigante no banner da Steam">✨ Logo invisível (1x1)</button>`:''}<button class="btn btn-ghost btn-sm" data-act="ed-more">${T("ui.8f453e63fe4d")}</button>
      </aside>
    </div>
    <div class="ed-foot"><span class="src">${T("ui.af8b174e9bcb")}</span><span class="grow"></span>
      <button class="btn btn-ghost" data-act="ed-reset">${T("ui.64adcd0c18fb")}</button>
      <button class="btn btn-ghost" data-act="ed-cancel">${T("ui.c111e0ab9ddb")}</button>
      <button class="btn btn-primary" data-act="ed-save">${I.check}${T("ui.3bbd538880d0")}</button></div>
  </div>`, 'editor');
  E.renderedKind=k;E.renderedChoices=JSON.stringify(items);bindStage();updateEditorSelection();if(E.warning){const note=document.createElement('p');note.className='note';note.textContent=E.warning;$('.ed-side').prepend(note);}
}
function editorShell(html){const existing=$('.sheet.ed');if(!existing){modal(html,'editor');return;}const t=document.createElement('template');t.innerHTML=html;const next=t.content.firstElementChild;for(const selector of ['.ed-head','.ed-main','.ed-foot'])existing.querySelector(selector).innerHTML=next.querySelector(selector).innerHTML;}
function updateEditorSelection(){const items=edItems(),cur=Math.max(0,items.indexOf(E.sel[E.kind])),gap=SLIDE[E.kind][2];$$('.stage-track .slide').forEach((slide,i)=>{const o=i-cur;slide.classList.toggle('cur',o===0);slide.style.transform=`translateX(${o*gap}px) scale(${o===0?1:Math.abs(o)===1?.8:.64})`;slide.style.opacity=Math.abs(o)>2?'0':o===0?'1':Math.abs(o)===1?'.55':'.25';slide.style.zIndex=String(10-Math.abs(o));slide.style.filter=o?'saturate(.7)':'none';slide.style.visibility=Math.abs(o)>2?'hidden':'visible';});$$('.thumb').forEach((thumb,i)=>{thumb.classList.toggle('on',i===cur);thumb.setAttribute('aria-pressed',String(i===cur));});$$('.stage-meta .dots i').forEach((dot,i)=>dot.classList.toggle('on',i===cur));$$('.ed-tab').forEach(tab=>tab.classList.toggle('dirty',E.sel[tab.dataset.k]!==G(E.id).art[tab.dataset.k]));$('.stage-nav.p').disabled=cur===0;$('.stage-nav.n').disabled=cur===items.length-1||!items.length;}
function edStep(d){ const items=edItems(); const i=items.indexOf(E.sel[E.kind]); const n=Math.min(items.length-1,Math.max(0,(i<0?0:i)+d)); if(!items.length)return;E.sel[E.kind]=items[n]; renderEditor(); }
function bindStage(){
  const st = $('#stage'); if(!st) return; let x0=null, moved=false;
  st.addEventListener('pointerdown',e=>{ if(e.target.closest('.stage-nav')){x0=null;moved=false;return;} x0=e.clientX; moved=false; });
  st.addEventListener('pointermove',e=>{ if(x0!==null && Math.abs(e.clientX-x0)>8) moved=true; });
  st.addEventListener('pointerup',e=>{ if(e.target.closest('.stage-nav')){x0=null;moved=false;return;}if(x0===null) return; const dx=e.clientX-x0; x0=null; if(Math.abs(dx)>40){ edStep(dx<0?1:-1); } });
  st.addEventListener('click',e=>{ if(moved){ e.stopPropagation(); e.preventDefault(); moved=false; } }, true);
  st.addEventListener('pointercancel',()=>{x0=null;moved=false;});
  st.addEventListener('wheel',e=>{ if(Math.abs(e.deltaX)>Math.abs(e.deltaY) && Math.abs(e.deltaX)>25){ e.preventDefault(); if(!st._lock){ st._lock=1; edStep(e.deltaX>0?1:-1); setTimeout(()=>st._lock=0,280);} } },{passive:false});
}
function startOnboarding(){UI.ob={step:'steam'};renderOnboarding();task(async()=>{await api('detect',{});await reload();},T("ui.053080ab12f1"));}
// Primeiro uso: idioma → Steam e conta → jogos → emuladores, cada passo com uma ilustração.
function obShell(art,artCls,content,step){const dots=['steam','games','pc','accounts','stores','collections'],idx=step==='found'?1:dots.indexOf(step);
 return `<div class="ob2"><div class="ob2-card" role="dialog" aria-label="${T("ui.816f9946ae0e")}"><div class="ob2-art ${artCls}">${art}</div><div class="ob2-body"><div class="ob2-top"><span class="ob2-brand"><img class="sb-logo-img" src="/img/brand.png?v=400" alt="" aria-hidden="true">${CINDER_WORDMARK_HTML}</span>${idx>=0?`<span class="ob2-dots" aria-label="${idx+1}/${dots.length}">${dots.map((_,i)=>`<i class="${i<=idx?'on':''}"></i>`).join('')}</span>`:''}</div>${content}</div></div></div>`;}
// Conta no primeiro uso: logo, para que serve e um botão (ou "Conectado").
function obAccRow(kind){const a=accountInfo(kind);return `<div class="ob3-acc ${a.connected?'on':''}"><span class="acc-mark m-${kind}" aria-hidden="true"><i>${{epic:'E',xbox:'X',psn:'PS',gog:'G',ra:'RA'}[kind]}</i><img src="/brand/${kind}" alt=""></span><span class="ob3-acc-t"><b>${ACC_NAMES[kind]}</b><small>${a.connected?(a.who?T('acc.connectedAs',{name:esc(a.who)}):T('acc.connected')):T('ob3.why.'+kind)}</small></span>${a.connected?`<span class="ob3-on">${I.check}${T('acc.connected')}</span>`:`<button class="btn btn-sm acc-cta" data-act="account-connect" data-kind="${kind}">${T('ob3.connect')}</button>`}</div>`;}
async function obSummary(){try{UI.ob.summary=await api('setup-summary',{});}catch{UI.ob.summary=null;}}
function renderOnboarding(){const st=UI.ob.step,s=state.settings,found=!!s.readiness.steam,accounts=s.accounts||[];let content,art=ILL.steam,cls='ps-add';
 if(st==='steam'){const has=id=>accounts.some(a=>a.id===id);const chosen=[UI.ob.account,s.account,accounts.find(a=>a.recent)?.id,accounts[0]?.id].find(id=>id&&has(id))||'';UI.ob.account=chosen;
  const avatar=a=>a.avatar?`<img src="${esc(a.avatar)}" alt="">`:`<span class="ob-avatar-letter">${esc((a.name||'?').slice(0,1).toUpperCase())}</span>`;
  content=`<h1>${T('ob2.title')}</h1><p class="ob2-lead">${T('ob2.lead')}</p>
  ${found?`<div class="ob2-found">${I.check}<span>${T('ob.steamFound')}<small class="ob2-path" title="${esc(s.steamDir||'')}">${esc(s.steamDir||'')}</small></span><button class="link-btn" data-act="ob-steam-pick" title="${esc(s.steamDir||'')}">${T('ob.change')}</button></div>`:`<div class="ob2-found miss">${I.folder}<span><b>${T('ob.steamMissing')}</b><small>${T('ob.steamMissingHint')}</small></span></div>`}
  ${found&&accounts.length?`<h2 class="ob2-h2">${T('ob.whichAccount')}</h2><div class="ob2-accounts" role="radiogroup">${(UI.ob.allAcc?accounts:accounts.filter(a=>a.id===chosen)).map(a=>`<button type="button" role="radio" aria-checked="${a.id===chosen}" class="ob2-acc ${a.id===chosen?'on':''}" data-act="ob-account" data-id="${esc(a.id)}"><span class="ob2-av">${avatar(a)}</span><span class="ob2-acc-t"><b>${esc(a.name)}</b>${a.recent?`<small>${T('ob.lastUsed')}</small>`:''}</span><span class="ob2-check">${I.check}</span></button>`).join('')}</div>${accounts.length>1&&!UI.ob.allAcc?`<button class="link-btn ob2-more" data-act="ob-all-acc">${T('ob2.otherAccounts',{count:accounts.length-1})}</button>`:''}`:''}
  <div class="ob2-actions">${found?`<button class="btn btn-primary btn-lg" data-act="ob-next" ${chosen?'':'disabled'}>${T('ob.continue')}</button>`:`<button class="btn btn-primary btn-lg" data-act="ob-steam-pick">${T('ob.pickSteam')}</button><button class="btn btn-ghost btn-lg" data-act="ob-skip">${T('ob.later')}</button>`}</div>`;}
 else if(st==='games'){art=ILL.folder;cls='ps-ach';
  content=`<h1>${T('ob2.gamesTitle')}</h1><p class="ob2-lead">${T('ob2.gamesLead')}</p>
  <div class="ob2-opts"><button class="ob2-opt main" data-act="ob2-auto"><span class="ob2-oi">${I.search}</span><span><b>${T('ob2.auto')}</b><small>${T('ob2.autoHint')}</small></span></button><button class="ob2-opt" data-act="ob2-folder"><span class="ob2-oi">${I.folder}</span><span><b>${T('ob2.pickFolder')}</b><small>${T('ob2.pickFolderHint')}</small></span></button></div>
  <p class="ob2-note">${I.info}<span>${T('ob2.autoNote')}</span></p>
  <div class="ob2-foot"><button class="link-btn" data-act="ob-back">${T('ob.back')}</button><button class="link-btn" data-act="ob2-pc">${T('ob2.skipGames')}</button></div>`;}
 else if(st==='found'){art=PROMO_ART.add;cls='ps-add';const sm=UI.ob.summary||{total:0,ready:0,review:0,missing:[],retroarch:{}},need=sm.missing.reduce((n,m)=>n+m.count,0),ra=sm.retroarch||{};
  // Enxuta: quantos já vão para a Steam e, por plataforma, o que falta (com o botão que resolve).
  const rows=sm.missing.slice(0,4).map(m=>`<div class="ob3-miss"><span><b title="${esc(m.platform)}">${esc(m.short||m.platform)}</b><small>${m.count===1?T('ob3.gameOne'):T('ob3.games',{count:m.count})}</small></span><em class="ob3-need">${esc(m.retroarchOption&&m.need!=='RetroArch'?T('ob3.needEmuOrRa',{name:m.need}):T('ob3.needEmu',{name:m.need}))}</em></div>`).join('');
  const raAsk=ra.found&&!ra.asked&&!ra.on&&ra.retro>0?`<div class="ob3-ask"><span>${I.info}<span><b>${T('ob3.raTitle')}</b><small>${T('ob3.raText')}</small></span></span><span class="ob3-ask-b"><button class="btn btn-sm acc-cta" data-act="ob3-ra" data-on="1">${T('ob3.yes')}</button><button class="btn btn-ghost btn-sm" data-act="ob3-ra" data-on="0">${T('ob3.no')}</button></span></div>`:'';
  content=`<h1>${sm.total?(sm.ready===1?T('ob3.readyOne'):T('ob3.ready',{count:sm.ready})):T('ob2.foundNone')}</h1><p class="ob2-lead">${!sm.total?T('ob2.foundNoneLead'):need?(need===1?T('ob3.needOne'):T('ob3.need',{count:need})):T('ob3.allReady')}</p>
  ${raAsk}${rows?`<div class="ob3-list">${rows}${sm.missing.length>4?`<small class="ob3-more">${T('ob3.more',{count:sm.missing.length-4})}</small>`:''}</div>`:''}
  ${rows?`<p class="ob2-note">${I.info}<span>${T('ob3.needHint')}</span></p>`:''}${sm.review?`<p class="ob2-note">${I.info}<span>${sm.review===1?T('ob3.reviewOne'):T('ob3.review',{count:sm.review})}</span></p>`:''}
  <div class="ob2-actions"><button class="btn btn-primary btn-lg" data-act="ob2-pc">${T('ob.continue')}</button>${sm.total?'':`<button class="btn btn-ghost btn-lg" data-act="ob2-retry">${T('ob2.tryAgain')}</button>`}</div>`;}
 else if(st==='pc'){art=ILL.steam;cls='ps-add';const sf=s.shortcutFolder,pcN=(state.games||[]).filter(g=>g.fromShortcut).length;
  content=`<h1>${T('ob2.pcTitle')}</h1><p class="ob2-lead">${T('ob2.pcLead2')}</p>
  <div class="ob2-opts"><button class="ob2-opt main" data-act="ob2-installed"><span class="ob2-oi">${I.search}</span><span><b>${T('inst.title')}</b><small>${T('ob2.instHint')}</small></span></button>
  <button class="ob2-opt" data-act="ob2-pc-pick"><span class="ob2-oi">${I.folder}</span><span><b>${sf?T('ob2.pcReady',{count:pcN}):T('ob2.pcPick')}</b><small>${sf?esc(sf):T('ob2.pcPickHint2')}</small></span></button></div>
  ${UI.ob.instCount!=null?`<div class="ob2-found">${I.check}<span>${T('inst.done',{count:UI.ob.instCount})}</span></div>`:''}
  <div class="ob2-foot"><button class="link-btn" data-act="ob2-back-games">${T('ob.back')}</button><button class="btn btn-primary" data-act="ob3-accounts">${T('ob.continue')}</button></div>`;}
 else if(st==='accounts'){art=ILL.accounts||ILL.steam;cls='ps-ach';const kinds=['ra'];
  content=`<h1>${T('ob3.accTitle')}</h1><p class="ob2-lead">${T('ob3.accLead')}</p>
  <div class="ob3-accs">${kinds.map(obAccRow).join('')}</div>
  <p class="ob2-note">${I.check}<span>${T('ob3.accSafe')}</span></p>
  <div class="ob2-foot"><button class="link-btn" data-act="ob2-pc">${T('ob.back')}</button><button class="btn btn-primary" data-act="ob3-stores">${T('ob.continue')}</button></div>`;}
 else{const o=UI.ob.opts||(UI.ob.opts={showUninstalled:!!(state.settings.preferences||{}).showUninstalled,storeCollections:!!(state.settings.preferences||{}).storeCollections,emuCollection:!!(state.settings.preferences||{}).emuCollection});
  const check=(k,label,hint)=>`<label class="ob3-check"><input type="checkbox" data-act="ob3-opt" data-k="${k}" ${o[k]?'checked':''}><span><b>${label}</b>${hint?`<small>${hint}</small>`:''}</span></label>`;
  if(st==='stores'){art=`<figure class="ob3-shot"><img src="/img/ob-store.jpg" alt=""><figcaption>${T('ob3.storeShot')}</figcaption></figure>`;cls='ps-add';
   content=`<h1>${T('ob3.storesTitle')}</h1><p class="ob2-lead">${T('ob3.storesLead')}</p>
   <div class="ob3-accs">${['epic','xbox'].map(obAccRow).join('')}</div>
   ${check('showUninstalled',T('ob3.optUninstalled'),T('ob3.optUninstalledHint'))}
   <div class="ob2-foot"><button class="link-btn" data-act="ob3-accounts">${T('ob.back')}</button><button class="btn btn-primary" data-act="ob3-collections">${T('ob.continue')}</button></div>`;}
  else{art=`<figure class="ob3-shot tall"><img src="/img/ob-collections.jpg" alt=""><figcaption>${T('ob3.colShot')}</figcaption></figure>`;cls='ps-ach';
   content=`<h1>${T('ob3.orgTitle')}</h1><p class="ob2-lead">${T('ob3.orgLead')}</p>
   ${check('storeCollections',T('ob3.optStores'),T('ob3.optStoresHint'))}${check('emuCollection',T('ob3.optEmus'),T('ob3.optEmusHint'))}
   <p class="ob2-note">${I.info}<span>${T('ob3.orgNote')}</span></p>
   <div class="ob2-foot"><button class="link-btn" data-act="ob3-stores">${T('ob.back')}</button><button class="btn btn-primary btn-lg" data-act="ob3-finish">${T('ob2.done')}</button></div>`;}}
 $('#app').innerHTML=obShell(art,cls,content,st);}
// Escolher a Steam: janela do próprio programa (pasta ou programa/atalho), em vez da caixa do Windows.
function steamPickDialog(onboard){modal(`<div class="sheet pick2" role="dialog" aria-modal="true" aria-labelledby="pick2-t"><button class="icon-btn close" data-act="close" aria-label="${T("ui.7b2006fd7af8")}">${I.x}</button><h2 id="pick2-t">${T('steamPick.title')}</h2><p>${T('steamPick.lead')}</p><div class="pick2-opts"><button class="pick2-opt" data-act="steam-pick-mode" data-mode="folder" data-ob="${onboard?1:0}"><span>${I.folder}</span><b>${T('steamPick.folder')}</b><small>${T('steamPick.folderHint')}</small></button><button class="pick2-opt" data-act="steam-pick-mode" data-mode="file" data-ob="${onboard?1:0}"><span>${I.file}</span><b>${T('steamPick.file')}</b><small>${T('steamPick.fileHint')}</small></button></div></div>`,'steam-pick');}
async function pickSteam(mode,onboard){const r=await api('pick',{kind:mode==='file'?'steam-file':'steam-folder'});if(!r.paths.length)return;if(onboard){await api('settings',{steamDir:r.paths[0]});await reload();if(UI.ob)renderOnboarding();}else{draft=draftFromForm();draft.steamDir=r.paths[0];const a=await api('accounts',{steamDir:r.paths[0]});state.settings.accounts=a.accounts;draft.account=a.accounts.find(a=>a.recent)?.id||a.accounts[0]?.id||'';dirty=true;render();}}
async function pickSetting(key,onboard=false){if(!onboard){draft=draftFromForm();}if(key==='steamDir'){steamPickDialog(onboard);return;}const kind={steamDir:'steam',emulator:'emulator',scriptDir:'scripts',achievementRoot:'folder',rpcs3Root:'folder'}[key],r=await api('pick',{kind});if(!r.paths.length)return;if(onboard){await api('settings',{[key]:r.paths[0]});await reload();}else {draft[key]=r.paths[0];if(key==='steamDir'){const a=await api('accounts',{steamDir:r.paths[0]});state.settings.accounts=a.accounts;draft.account=a.accounts.find(a=>a.recent)?.id||a.accounts[0]?.id||'';}dirty=true;render();}}
function edCancel(){const back=E?.back;E=null;closeModal();if(back?.startsWith('detail:'))openDetail(back.slice(7));}
document.addEventListener('click',e=>{const t=e.target.closest('[data-act]');if(!t)return;if(working){e.preventDefault();e.stopPropagation();return;}const a=t.dataset.act,id=t.dataset.id;if(a==='scrim'){if(e.target===t){if(E)edCancel();else if(UI.modalKey==='review-studio'&&UI.reviewStudio)tryCloseReviewStudio();else closeModal();}return;}e.stopPropagation();switch(a){
case 'play-game':ostStop(false);task(async()=>{await api('play',{id});},T('launch.starting'));break;
case 'store-install':task(async()=>{const st=await api('store-install',{id});const g=G(id);if(g)g.install=st;const box=$('#inst-box');if(box&&g)box.innerHTML=installBox(g,st);if(st.state==='error')toast(st.error||T('sinst.error'),true);watchInstall();},T('sinst.starting'));break;
case 'store-install-pause':task(async()=>{const st=await api('store-install-pause',{id});const g=G(id);if(g)g.install=st;const box=$('#inst-box');if(box&&g)box.innerHTML=installBox(g,st);},T('sinst.pausing'));break;
case 'store-install-cancel':task(async()=>{const st=await api('store-install-cancel',{id});const g=G(id);if(g)g.install=st;const box=$('#inst-box');if(box&&g)box.innerHTML=installBox(g,st);},T('sinst.cancelling'));break;
case 'store-library':task(async()=>{const r=await api('store-library',{});await reload();const errs=(r.errors||[]).map(e=>e.file+': '+TX(e.message)).join(' · ');toast(r.added||r.installed||r.removed?T('slib.result',{added:r.added||0,installed:r.installed||0,removed:r.removed||0}):errs||T('slib.none'),!!errs&&!(r.added||r.installed));},T('slib.refreshing'));break;
case 'pick-epic-dir':task(async()=>{draft=draftFromForm();const r=await api('pick',{kind:'folder'});if(!r.paths.length)return;draft.epicInstallDir=r.paths[0];dirty=true;render();},T("ui.43cc3ff3ebd8"));break;
case 'emulators-discover':UI.emuMenu=false;if((UI.view==='settings'||UI.view==='emulators')&&!UI.ob)task(async()=>{if(dirty)await saveSettings();const before=new Set(emulatorRows().map(e=>e.profile));await api('emulators-discover',{});UI.emuList=null;await reload();loadEmulators(true);render();const now=emulatorRows(),fresh=now.filter(e=>!before.has(e.profile));toast(fresh.length?T('set.emusFound',{names:fresh.map(e=>e.name).join(', ')}):now.length?T('set.emusNone'):T('set.noEmus'));},T('emulators.searching'));else task(discoverEmulatorDialog,T('emulators.searching'));break;
case 'background-jobs':task(backgroundJobsDialog,T('jobs.title'));break;
case 'repair-check':task(repairDialog,T('repair.checking'));break;
case 'steam-link':steamLinkDialog(id);break;
case 'ra-login':if(dirty){task(async()=>{await saveSettings();raLoginDialog();});}else raLoginDialog();break;
case 'ra-logout':task(async()=>{if(dirty)await saveSettings();const r=await api('ra-logout',{});await reload();toast(r.message);},T('ra.connecting'));break;
case 'achievement-source':achievementSourceDialog(id);break;
case 'go':{if(dirty){toast(T("ui.20b6464335cb"),true);return;}ostStop(false);const nextV=t.dataset.v==='profile'?'stats':t.dataset.v;if(UI.view&&UI.view!==nextV&&UI.view!=='game'){UI.viewHistory=UI.viewHistory||[];UI.viewHistory.push({view:UI.view,scroll:window.scrollY||0});if(UI.viewHistory.length>20)UI.viewHistory.shift();UI.forwardHistory=[];}achievementTicket++;achievementView?.destroy();achievementView=null;clearTimeout(achievementTimer);if(nextV==='accounts'||nextV==='emulators'){UI.view='settings';UI.settingsTab=nextV;UI.settingsQ='';if(nextV==='emulators')loadEmulators();}else{UI.view=nextV;}UI.gameId=null;UI.platOpen=false;UI.platQ='';selection.clear();UI.selectMode=false;closeModal();window.scrollTo(0,0);render();if(nextV==='accounts'&&!introSeen('accounts'))accountsIntro();if(UI.view==='owned')task(loadOwned,T("ui.434d051484a6"));break;}
case 'owned-refresh':task(loadOwned,T("ui.b88d949c6ff9"));break;
case 'native-apply':task(async()=>{const r=await api('native-art-apply',{id,restart:state.settings.preferences.closeSteam!==false});toast(r.message);},T("ui.591ee8a3e0a0"));break;
case 'feat':UI.featured=id;render();break;
case 'sync-pending':syncDialog(S.games.filter(g=>g.inSteam&&g.syncNeeded).map(g=>g.id));break;
case 'intro-ok':introDone(t.dataset.k);closeModal();break;
case 'psn-logout':task(async()=>{const r=await api('psn-logout',{});await reload();render();toast(TX(r.message));},T('acc.signOut'));break;
case 'xbox-logout':task(async()=>{const r=await api('xbox-logout',{});await reload();render();toast(TX(r.message));},T('acc.signOut'));break;
case 'installed':closeModal(true);task(()=>installedDialog(),T('inst.searching'));break;
case 'inst-add':{const list=UI.inst.items.filter(x=>UI.inst.sel.has(x.path)),after=UI.inst.after;closeModal(true);task(async()=>{const n=await importInstalled(list);toast(T('inst.done',{count:n}));if(after)after();},T('inst.adding'));break;}
case 'emu-add-menu':UI.emuMenu=!UI.emuMenu;render();break;
case 'emu-add-file':UI.emuMenu=false;task(()=>addEmulator('emulator'),T('set.emuAdd'));break;
case 'emu-add-folder':UI.emuMenu=false;task(()=>addEmulator('folder'),T('set.emuAdd'));break;
case 'emu-scan':{const profile=t.dataset.profile;bgSearch({stores:false,profile}).then(()=>{UI.emuList=null;loadEmulators(true);});break;}
case 'emu-games':UI.emu=t.dataset.profile;UI.view='library';UI.libTab='all';window.scrollTo(0,0);render();break;
case 'emu-clear':UI.emu=null;UI.libLimit=60;render();break;
case 'lib-tab':UI.libTab=t.dataset.t;UI.libLimit=60;render();break;
case 'promo':showPromo(Number(t.dataset.i));break;
case 'spotlight':openSpotlight();break;
case 'roulette':openRoulette();break;
case 'rv-star':{const g=G(id);if(!g)break;const n=clampHalfRating(t.dataset.n);const status=$('#rv-status')?.value??(g.userReview?.status||'');const notes=$('#rv-notes')?.value??(g.userReview?.notes||'');task(async()=>{const r=await api('game-review',{id,rating:n,status,notes});g.userReview=r.userReview;openDetail(id);toast(n?`Nota ${fmtRating(n)}/5 (${fmtRating10(n)}/10) salva!`:'Nota removida.');},'Salvando avaliação…');break;}
case 'rv-save':{const g=G(id);if(!g)break;const rating=g.userReview?.rating||0;const status=$('#rv-status')?.value||'';const notes=$('#rv-notes')?.value||'';task(async()=>{const r=await api('game-review',{id,rating,status,notes,isDraft:false});g.userReview=r.userReview;toast('Avaliação e anotação salvas!');openDetail(id);},'Salvando avaliação…');break;}
case 'review-edit-lib':openLibraryReviewStudio(id);break;
case 'launch-extras':openLaunchExtrasDialog(id);break;
case 'invisible-logo':task(async()=>{const r=await api('game-invisible-logo',{id});await reload();if(E){E=null;closeModal(true);}openDetail(id);toast(r.message);},'Aplicando logo invisível…');break;
case 'auto-art-one':task(async()=>{const r=await api('auto-artwork',{id,force:true});await reload();if(id.startsWith('steam-'))await loadOwned();openDetail(id);toast(r.message);},'Buscando Capa, Banner, Logo e Ícone automaticamente…');break;
case 'auto-art-all':task(async()=>{const r=await api('auto-artwork',{force:false});await reload();render();toast(r.message);},'Buscando e instalando artes de toda a coleção…');break;
case 'settings-save-now':task(async()=>{await saveSettings();toast(T("ui.ed342677ed79"));},T("ui.afe51a284965"));break;
case 'poster-open':task(()=>openPosterStudio(t.dataset.mode||'grid3x3'),'Preparando Poster Studio…');break;
case 'poster-mode':if(UI.poster){UI.poster.mode=t.dataset.mode||'grid3x3';if(!UI.poster.titleTouched){UI.poster.title=posterAutoTitle(UI.poster);}renderPosterStudioModal();}break;
case 'poster-focus':if(UI.poster){UI.poster.yearFocus=t.dataset.focus||'both';if(!UI.poster.titleTouched){UI.poster.title=posterAutoTitle(UI.poster);}renderPosterStudioModal();}break;
case 'poster-preset':if(UI.poster){UI.poster.preset=t.dataset.preset||'top';applyPosterPreset(UI.poster.preset);if(!UI.poster.titleTouched){UI.poster.title=posterAutoTitle(UI.poster);}renderPosterStudioModal();}break;
case 'poster-theme':if(UI.poster){UI.poster.theme=t.dataset.thm||'ember';renderPosterStudioModal();}break;
case 'poster-dl':downloadPosterPNG();break;
case 'poster-copy':copyPosterPNG();break;
case 'pick-backup-dir':task(async()=>{draft=draftFromForm();const r=await api('pick',{kind:'folder'});if(!r.paths.length)return;draft.autoBackupDir=r.paths[0];if(!draft.autoBackupInterval||draft.autoBackupInterval==='off')draft.autoBackupInterval='weekly';dirty=true;render();},'Selecionando pasta de backup…');break;
case 'set-backup-hint':draft=draftFromForm();draft.autoBackupDir=t.dataset.path||'';if(!draft.autoBackupInterval||draft.autoBackupInterval==='off')draft.autoBackupInterval='weekly';dirty=true;render();toast('Pasta selecionada — clique em Salvar ou Backup agora.');break;
case 'clear-backup-dir':draft=draftFromForm();draft.autoBackupDir='';dirty=true;render();break;
case 'set-tab':if($('#config'))draft=draftFromForm();UI.settingsTab=t.dataset.tab||'appearance';UI.settingsQ='';window.scrollTo(0,0);render();break;
case 'settings-discard':draft=structuredClone(state.settings);dirty=false;render();toast('Alterações descartadas.');break;
case 'settings-clear-q':if($('#config'))draft=draftFromForm();UI.settingsQ='';render();break;
case 'auto-backup-now':task(async()=>{draft=draftFromForm();if(dirty){await api('settings',draft);dirty=false;}const r=await api('auto-backup-run',{dir:draft.autoBackupDir});await reload();render();toast(r.message||'Backup sincronizado salvo!');},'Salvando backup na pasta sincronizada…');break;
case 'game-card':task(()=>exportGameCardPNG(id),'Gerando Card PNG do jogo…');break;
case 'review-new':openReviewStudio();break;
case 'prof-edit-open':openProfileEditModal();break;
case 'prof-banner-open':openProfileBannerModal();break;
case 'prof-avatar-pick':task(async()=>{const p=await api('pick',{kind:'art'});if(!p.paths[0])return;const up=await api('art-upload',{path:p.paths[0]});const r=await api('profile-save',{avatarArt:up.name});S.profile=r.profile;if(UI.profileMod?.type==='edit')UI.profileMod.draft.avatarArt=up.name;render();if(UI.profileMod?.type==='edit')renderProfileModal();toast('Avatar atualizado!');},'Enviando avatar…');break;
case 'prof-avatar-clear':if(UI.profileMod?.type==='edit'){UI.profileMod.draft.avatarArt='';renderProfileModal();}break;
case 'prof-edit-plat':if(UI.profileMod?.type==='edit'){const pl=t.dataset.p;const arr=UI.profileMod.draft.platforms||[];const idx=arr.indexOf(pl);if(idx>=0)arr.splice(idx,1);else arr.push(pl);if(!arr.length)arr.push('pc');renderProfileModal();}break;
case 'prof-edit-save':task(saveProfileEditModal,'Salvando perfil…');break;
case 'prof-ban-tab':if(UI.profileMod?.type==='banner'){UI.profileMod.tab=t.dataset.tab||'library';renderProfileModal();}break;
case 'prof-ban-pick-lib':if(UI.profileMod?.type==='banner'){UI.profileMod.bannerArt=t.dataset.art||'';UI.profileMod.bannerTitle=t.dataset.title||'';renderProfileModal();}break;
case 'prof-ban-search':runProfileOnlineSearch('banner');break;
case 'prof-ban-pick-online':task(()=>pickProfileOnlineBanner(t.dataset.key||''),'Baixando banner em HD…');break;
case 'prof-ban-upload':task(async()=>{const p=await api('pick',{kind:'art'});if(!p.paths[0])return;const up=await api('art-upload',{path:p.paths[0]});if(UI.profileMod?.type==='banner'){UI.profileMod.bannerArt=up.name;UI.profileMod.bannerTitle='Imagem personalizada';renderProfileModal();}},'Enviando banner…');break;
case 'prof-ban-clear':if(UI.profileMod?.type==='banner'){UI.profileMod.bannerArt='';UI.profileMod.bannerTitle='';renderProfileModal();}break;
case 'prof-ban-save':task(async()=>{const m=UI.profileMod;if(!m)return;const r=await api('profile-save',{bannerArt:m.bannerArt||'',bannerTitle:m.bannerTitle||'',bannerPosition:Number(m.bannerPosition??30)});S.profile=r.profile;UI.profileMod=null;closeModal(true);render();toast('Fundo do perfil atualizado!');},'Aplicando fundo…');break;
case 'prof-fav-pick':openProfileFavPicker(Number(t.dataset.i||0));break;
case 'prof-fav-tab':if(UI.profileMod?.type==='fav'){UI.profileMod.tab=t.dataset.tab||'library';renderProfileModal();}break;
case 'prof-fav-slot':if(UI.profileMod?.type==='fav'){UI.profileMod.slot=Number(t.dataset.i||0);renderProfileModal();}break;
case 'prof-fav-search':runProfileOnlineSearch('fav');break;
case 'prof-fav-pick-local':task(()=>applyProfileFavLocal(t.dataset.kind||'library',t.dataset.id||''),'Atualizando Top 5…');break;
case 'prof-fav-pick-online':task(()=>applyProfileFavOnline(t.dataset.key||''),'Baixando capa e salvando favorito…');break;
case 'prof-fav-move':task(()=>moveProfileFav(Number(t.dataset.i||0),Number(t.dataset.d||0)),'Reordenando Top 5…');break;
case 'prof-fav-clear':task(()=>clearProfileFav(Number(t.dataset.i||0)),'Removendo favorito…');break;
case 'prof-fav-open':{const fav=(getGamerProfile().favorites||[])[Number(t.dataset.i||0)];if(!fav)break;if(fav.kind==='library'&&fav.refId&&G(fav.refId))openDetail(fav.refId);else if(fav.kind==='external'&&fav.refId&&S.reviews.some(x=>x.id===fav.refId))openReviewReader('external',fav.refId);else openProfileFavPicker(Number(t.dataset.i||0));break;}
case 'prof-card-export':task(()=>exportGamerProfileCardPNG(),'Gerando Card do Perfil PNG…');break;
case 'review-quick':openReviewStudio(null,{autoQuery:t.dataset.q||''});break;
case 'review-read':openReviewReader(t.dataset.kind||'external',id);break;
case 'review-copy-text':{const it=reviewsCombinedList().find(x=>x.kind===(t.dataset.kind||'external')&&x.id===id);if(!it)break;const txt=[it.title,it.rating?`Nota: ${fmtRating(it.rating)}/5 (${fmtRating10(it.rating)}/10)`:'',it.headline?`"${it.headline}"`:'',it.notes||it.cardSummary||''].filter(Boolean).join('\n\n');copyPlainText(txt).then(ok=>toast(ok?'Texto da review copiado!':'Não foi possível copiar automaticamente.',!ok));break;}
case 'review-edit':{const rev=S.reviews.find(x=>x.id===id);if(rev)openReviewStudio(rev);break;}
case 'review-del':{const rev=S.reviews.find(x=>x.id===id);if(!rev||!confirm(`Excluir a review de "${rev.title}"?`))break;task(async()=>{const r=await api('reviews-delete',{id});S.reviews=r.items||[];render();toast(r.message||'Review removida.');},'Excluindo review…');break;}
case 'review-card':task(()=>exportReviewCardByRef(t.dataset.kind||'external',id),'Gerando Card PNG…');break;
case 'reviews-filter':UI.reviewsFilter=t.dataset.f||'all';render();break;
case 'reviews-bento-drafts':UI.reviewsFilter=(UI.reviewsFilter==='drafts'?'all':'drafts');render();break;
case 'reviews-star':UI.reviewsStar=(UI.reviewsStar===t.dataset.star?'all':(t.dataset.star||'all'));render();break;
case 'reviews-tab':UI.reviewsTab=t.dataset.tab==='tierlist'?'tierlist':'diary';if(UI.reviewsTab==='tierlist')ensureTierState();render();break;
case 'reviews-bento-tierlist':UI.reviewsTab='tierlist';ensureTierState();render();break;
case 'tl-new':createNewTierList();break;
case 'tl-del':deleteActiveTierList();break;
case 'tl-save':task(()=>saveActiveTierList({quiet:false}),'Salvando Tier List…');break;
case 'tl-export-png':task(()=>openTierListExportModal(),'Gerando Tier List PNG…');break;
case 'tl-autofill':tierAutoFill(t.dataset.mode||'rating');break;
case 'tl-clear':tierClearAll();break;
case 'tl-theme':if(UI.tl){UI.tl.draft.theme=t.dataset.thm||'ember';UI.tl.dirty=true;scheduleTierAutoSave();render();}break;
case 'tl-select':{if(!UI.tl)break;const k=t.dataset.key||t.dataset.tlKey||'';if(!k)break;UI.tl.selectedKey=(UI.tl.selectedKey===k?'':k);render();break;}
case 'tl-deselect':if(UI.tl){UI.tl.selectedKey='';render();}break;
case 'tl-place':{if(!UI.tl||!UI.tl.selectedKey)break;const rIdx=t.dataset.row==='pool'?-1:Number(t.dataset.row);tierMoveItem(UI.tl.selectedKey,Number.isInteger(rIdx)?rIdx:-1);break;}
case 'tl-unrank':{const k=t.dataset.key||'';if(k)tierMoveItem(k,-1);break;}
case 'tl-row-add':tierAddRow();break;
case 'tl-row-edit':{if(!UI.tl)break;const idx=Number(t.dataset.row);UI.tl.editingRowIdx=(UI.tl.editingRowIdx===idx?-1:idx);render();break;}
case 'tl-row-edit-done':if(UI.tl){UI.tl.editingRowIdx=-1;render();}break;
case 'tl-row-color':{if(!UI.tl)break;const idx=Number(t.dataset.row);if(UI.tl.draft.rows[idx]){UI.tl.draft.rows[idx].color=t.dataset.c||'#ef4444';UI.tl.dirty=true;scheduleTierAutoSave();render();}break;}
case 'tl-row-up':tierMoveRow(Number(t.dataset.row),-1);break;
case 'tl-row-down':tierMoveRow(Number(t.dataset.row),1);break;
case 'tl-row-del':tierDeleteRow(Number(t.dataset.row));break;
case 'tl-pool-filter':if(UI.tl){UI.tl.poolFilter=t.dataset.f||'all';UI.tl.poolLimit=60;render();}break;
case 'tl-pool-more':if(UI.tl){UI.tl.poolLimit=(UI.tl.poolLimit||60)+60;render();}break;
case 'tl-png-theme':if(UI.tlPng){UI.tlPng.theme=t.dataset.thm||'ember';task(()=>refreshTierPngPreview(),'Atualizando prévia…');}break;
case 'tl-png-dl':downloadTierListPNG();break;
case 'tl-png-copy':copyTierListPNG();break;
case 'rv-search-go':runReviewGameSearch();break;
case 'rv-search-toggle':syncReviewStudioDraft();if(UI.reviewStudio){UI.reviewStudio.searchOpen=!UI.reviewStudio.searchOpen;renderReviewStudio();}break;
case 'rv-manual':syncReviewStudioDraft();if(UI.reviewStudio){UI.reviewStudio.searchOpen=false;UI.reviewStudio.manual=true;renderReviewStudio();setTimeout(()=>$('#rv-st-title')?.focus(),40);}break;
case 'rv-pick-result':pickReviewSearchResult(t.dataset.key||'');break;
case 'rv-pick-art':pickReviewStudioArt(t.dataset.kind||'cover');break;
case 'rv-clear-art':syncReviewStudioDraft();if(UI.reviewStudio){UI.reviewStudio.draft[t.dataset.kind==='hero'?'heroArt':'coverArt']='';renderReviewStudio();}break;
case 'rv-studio-star':syncReviewStudioDraft();if(UI.reviewStudio){UI.reviewStudio.draft.rating=clampHalfRating(t.dataset.n);renderReviewStudio();}break;
case 'rv-studio-status':syncReviewStudioDraft();if(UI.reviewStudio){const next=t.dataset.st||'';UI.reviewStudio.draft.status=(UI.reviewStudio.draft.status===next?'':next);renderReviewStudio();}break;
case 'rv-studio-draft':task(()=>saveReviewStudio({isDraft:true,exportCard:false}),'Salvando rascunho…');break;
case 'rv-studio-save':task(()=>saveReviewStudio({isDraft:false,exportCard:false}),'Salvando review…');break;
case 'rv-studio-save-card':task(()=>saveReviewStudio({isDraft:false,exportCard:true}),'Salvando e gerando Card PNG…');break;
case 'rv-studio-close':tryCloseReviewStudio();break;
case 'rv-studio-discard':clearReviewAutosave();UI.reviewStudio=null;closeModal(true);break;
case 'rv-studio-keep-editing':if(UI.reviewStudio){UI.reviewStudio.unsavedConfirm=false;renderReviewStudio();}break;
case 'rv-recover-apply':if(UI.reviewStudio?.recoveredDraft){const rec=UI.reviewStudio.recoveredDraft;UI.reviewStudio.draft={...emptyReviewDraft(),...rec};UI.reviewStudio.recoveredDraft=null;UI.reviewStudio.searchOpen=false;renderReviewStudio();toast('Rascunho recuperado!');}break;
case 'rv-recover-dismiss':clearReviewAutosave();if(UI.reviewStudio){UI.reviewStudio.recoveredDraft=null;renderReviewStudio();}break;
case 'cinder-export':task(async()=>{const r=await api('cinder-export',{});toast(r.message||'Backup exportado!');},'Gerando arquivo .zip de backup…');break;
case 'cinder-import':task(async()=>{const p=await api('pick',{kind:'backup-zip'});if(!p.paths?.length)return;if(!confirm('Restaurar este backup substituirá sua biblioteca, tempo jogado e notas atuais (uma cópia de segurança será salva antes). Continuar?'))return;const r=await api('cinder-import',{zipPath:p.paths[0]});await reload();render();toast(r.message||'Backup restaurado!');},'Restaurando backup…');break;
case 'shots-add':task(async()=>{const p=await api('pick',{kind:'screenshots'});if(!p.paths?.length)return;const r=await api('screenshots-add',{id,paths:p.paths});renderScreenshotsSlot(id,r.gallery);toast(r.message);},'Adicionando capturas…');break;
case 'shots-dir':task(async()=>{const p=await api('pick',{kind:'folder'});if(!p.paths?.length)return;const r=await api('screenshots-dir',{id,dir:p.paths[0]});const g=G(id);if(g)g.screenshotsDir=r.screenshotsDir;renderScreenshotsSlot(id,r.gallery);toast('Pasta de screenshots vinculada!');},'Vinculando pasta de screenshots…');break;
case 'shots-dir-clear':task(async()=>{const r=await api('screenshots-dir',{id,dir:''});const g=G(id);if(g)g.screenshotsDir=null;renderScreenshotsSlot(id,r.gallery);toast('Pasta personalizada removida.');},'Desvinculando pasta…');break;
case 'shots-open':api('screenshots-open',{id,target:t.dataset.target||'manual'}).catch(e=>toast(e.message,1));break;
case 'shots-del':if(!confirm('Remover esta captura adicionada manualmente?'))break;task(async()=>{const r=await api('screenshots-del',{id,name:t.dataset.name});renderScreenshotsSlot(id,r.gallery);toast(r.message);},'Removendo captura…');break;
case 'shot-open':{const idx=Number(t.dataset.idx||0);if(Array.isArray(UI._shotsItems)&&UI._shotsItems.length)openShotLightbox(id,UI._shotsItems,idx);}break;
case 'shots-view':{UI.shotsView=t.dataset.mode==='grid'?'grid':'carousel';try{localStorage.setItem('cd-shots-view',UI.shotsView);}catch{}if(UI.view==='game'&&UI._shotsRaw)renderScreenshotsSlot(UI.gameId,UI._shotsRaw);else render();}break;
case 'shots-autoplay-toggle':{UI.shotsAutoplay=t.type==='checkbox'?!!t.checked:!UI.shotsAutoplay;try{localStorage.setItem('cd-shots-autoplay',UI.shotsAutoplay?'1':'0');}catch{}if(UI.view==='game'&&UI._shotsRaw)renderScreenshotsSlot(UI.gameId,UI._shotsRaw);}break;
case 'shot-step':{const dir=Number(t.dataset.dir||1);goShotSlide((UI.shotsIdx||0)+dir,true);}break;
case 'shot-select':{const idx=Number(t.dataset.idx||0);goShotSlide(idx,true);}break;
case 'game-link':openGameLinkDialog(id);break;
case 'gl-search':runGameLinkSearch();break;
case 'gl-pick':task(()=>applyGameUniversalLink(t.dataset.key||''),'Vinculando jogo e baixando informações e artes…');break;
case 'game-back':backFromGame();break;
case 'game-tab':UI.gameTab=t.dataset.tab||'overview';if(t.dataset.commSrc&&UI.comm){UI.comm.source=t.dataset.commSrc;UI.comm.items=[];UI.comm.cursor='';UI.comm.offset=0;UI.comm.data=null;}render();break;
case 'comm-source':{const gid=id||UI.gameId,s=t.dataset.src||'steam';if(!gid||t.disabled||s===UI.comm.source)break;UI.comm.source=s;UI.comm.items=[];UI.comm.cursor='';UI.comm.offset=0;UI.comm.data=null;loadGameCommunityReviews(gid);break;}
case 'comm-lang':{const gid=id||UI.gameId,l=t.dataset.lang||'brazilian';if(!gid||(l===UI.comm.lang&&!UI.comm.data?.fallbackFromLang))break;UI.comm.lang=l;UI.comm.items=[];UI.comm.cursor='';UI.comm.offset=0;UI.comm.data=null;loadGameCommunityReviews(gid);break;}
case 'comm-sort':{const gid=id||UI.gameId,s=t.dataset.sort||'helpful';if(!gid||s===UI.comm.sort)break;UI.comm.sort=s;UI.comm.items=[];UI.comm.cursor='';UI.comm.offset=0;UI.comm.data=null;loadGameCommunityReviews(gid);break;}
case 'comm-type':{const gid=id||UI.gameId,rt=t.dataset.rtype||'all';if(!gid||rt===UI.comm.reviewType)break;UI.comm.reviewType=rt;UI.comm.items=[];UI.comm.cursor='';UI.comm.offset=0;UI.comm.data=null;loadGameCommunityReviews(gid);break;}
case 'comm-refresh':{const gid=id||UI.gameId;if(!gid)break;UI.comm.items=[];UI.comm.cursor='';UI.comm.offset=0;UI.comm.data=null;loadGameCommunityReviews(gid,{force:true});break;}
case 'comm-more':{const gid=id||UI.gameId;if(gid)loadGameCommunityReviews(gid,{append:true});break;}
case 'comm-expand':{const gid=id||UI.gameId,k=t.dataset.rkey||'';if(gid&&k){UI.comm.expanded[k]=!UI.comm.expanded[k];renderCommunityReviews(gid);}break;}
case 'comm-spoiler':t.classList.toggle('revealed');break;
case 'toggle-group-dups':UI.groupDups=!UI.groupDups;try{localStorage.setItem('cd-group-dups',UI.groupDups?'1':'0');}catch{}render();break;
case 'ost-toggle':{const gid=id||UI.gameId,g=gid?G(gid):null,bundle=gid?UI._mediaCache[gid]:null;const tr=ostResolveTrack(g,bundle);if(!tr){if(gid)openThemeAudioDialog(gid);break;}if(OST.playing&&OST.gameId===String(gid)&&OST.track?.src===tr.src){ostStop(true);}else{ostPlay(tr,gid);}break;}
case 'ost-auto':UI.ostAutoplay=!UI.ostAutoplay;try{localStorage.setItem('cd-ost-autoplay',UI.ostAutoplay?'1':'0');}catch{}if(UI.gameId)renderGameOstBar(UI.gameId,G(UI.gameId),UI._mediaCache[UI.gameId]);toast(UI.ostAutoplay?'Auto-play da trilha ativado ao abrir jogos.':'Auto-play da trilha desativado.');break;
case 'ost-picker':{const gid=id||UI.gameId;if(gid)openThemeAudioDialog(gid);break;}
case 'trailer-pick':{const gid=id||UI.gameId;UI._trailerIdx=Number(t.dataset.idx||0);UI._trailerPlaying=false;if(gid)renderTrailersCard(gid,UI._mediaCache[gid]?.trailers);break;}
case 'trailer-play':{const gid=id||UI.gameId;UI._trailerPlaying=true;ostStop(true);if(gid)renderTrailersCard(gid,UI._mediaCache[gid]?.trailers);break;}
case 'media-refresh':{const gid=id||UI.gameId;if(gid)loadGameMedia(gid,true);break;}
case 'shots-filter':UI.shotsFilter=t.dataset.src||'all';if(UI._shotsRaw)renderScreenshotsSlot(UI.gameId,UI._shotsRaw);break;
case 'view-mode':UI.viewMode=UI.viewMode==='list'?'grid':'list';try{localStorage.setItem('cd-view',UI.viewMode);}catch{}render();break;
case 'view-mode-cf':UI.viewMode=UI.viewMode==='coverflow'?'grid':'coverflow';try{localStorage.setItem('cd-view',UI.viewMode);}catch{}render();break;
case 'ui-mode-set':setUiMode(t.dataset.mode||'classic');break;
case 'win-min':globalThis.taigaDesktop?.winMinimize?.();break;
case 'win-max':globalThis.taigaDesktop?.winMaximize?.();break;
case 'win-close':globalThis.taigaDesktop?.winClose?.();break;
case 'ember-pick':{UI.emberGameId=id;UI.view='ember-home';render();break;}
case 'ember-step':{const list=prismFeaturedGames();if(list.length){const i=Math.max(0,list.findIndex(x=>x.id===UI.emberGameId));const nxt=list[(i+Number(t.dataset.d||1)+list.length)%list.length];if(nxt){UI.emberGameId=nxt.id;UI.view='ember-home';render();}}break;}
case 'ember-hltb-refresh':{const gid=id||UI.emberGameId;if(!gid)break;task(async()=>{await api('refresh-presentation',{id:gid});await reload();toast('Dados do jogo atualizados!');},'Atualizando dados…');break;}
case 'ember-shortcut':{
  UI.view='library';
  if(t.dataset.filter){UI.statusFilter=t.dataset.filter;UI.libTab='all';}
  if(t.dataset.tab){UI.libTab=t.dataset.tab;UI.statusFilter='all';}
  render();
  break;
}
case 'ember-note-save':{const gid=id||UI.emberGameId;const note=$('#ember-note-inp')?.value||'';saveCheckpointNote(gid,note);break;}
case 'ember-add-todo':{const ta=$('#ember-rv-text');if(!ta)break;const cur=ta.value;ta.value=(cur&&!cur.endsWith('\n')?cur+'\n':cur)+'- [ ] ';ta.focus();ta.setSelectionRange(ta.value.length,ta.value.length);break;}
case 'ember-star':{const gid=id||UI.emberGameId,g=G(gid);if(!g)break;const n=clampHalfRating(t.dataset.n);const status=$('#ember-status-sel')?.value??(g.userReview?.status||'');const notes=$('#ember-rv-text')?.value??(g.userReview?.notes||'');task(async()=>{const r=await api('game-review',{id:gid,rating:n,status,notes});g.userReview=r.userReview;render();toast(n?`Nota ${fmtRating(n)}/5 (${fmtRating10(n)}/10) salva!`:'Nota removida.');},'Salvando avaliação…');break;}
case 'ember-review-save':{const gid=id||UI.emberGameId,g=G(gid);if(!g)break;const rating=g.userReview?.rating||0;const status=$('#ember-status-sel')?.value||'';const notes=$('#ember-rv-text')?.value||'';task(async()=>{const r=await api('game-review',{id:gid,rating,status,notes,isDraft:false});g.userReview=r.userReview;render();toast('Avaliação salva com sucesso!');},'Salvando avaliação…');break;}
case 'prism-pick':UI.prismIdx=Number(t.dataset.i||0);UI.prismEditNote=false;render();break;
case 'prism-note-edit':{UI.prismEditNote=(UI.prismEditNote===id?false:id);render();setTimeout(()=>{const el=$('#prism-note-inp');el?.focus();el?.select?.();},20);break;}
case 'prism-note-cancel':UI.prismEditNote=false;render();break;
case 'prism-note-save':{const gid=id||UI.prismEditNote;const note=$('#prism-note-inp')?.value||'';saveCheckpointNote(gid,note);break;}
case 'game-note-save':{const gid=id||UI.gameId;const note=$('#cd-gp-note-inp')?.value||'';saveCheckpointNote(gid,note);break;}
case 'prism-ost-toggle':{const gid=id||'';if(gid)togglePrismOst(gid);else if(OST.playing)ostStop(true);else{const fg=prismFeaturedGames()[UI.prismIdx]||prismFeaturedGames()[0];if(fg)togglePrismOst(fg.id);}break;}
case 'prism-trailer':{const gid=id;if(gid){UI._trailerPlaying=true;openDetail(gid);}break;}
case 'cf-pick':UI.cfIdx=Number(t.dataset.i||0);render();break;
case 'cf-step':{const len=(UI._cfItems||collection()).length;if(len){UI.cfIdx=(Number(UI.cfIdx||0)+Number(t.dataset.d||1)+len)%len;render();}break;}
case 'card-zoom':UI.cardZoom=t.dataset.z||'m';try{localStorage.setItem('cd-zoom',UI.cardZoom);}catch{}render();break;
case 'focus-game':UI.focusId=id;render();break;
case 'lib-more':UI.libLimit=(UI.libLimit||40)+60;render();break;
case 'owned-more':UI.ownedLimit=(UI.ownedLimit||60)+60;render();break;
case 'lite-toggle':{const on=!!t.checked;applyLiteMode(on);toast(on?'Modo leve ativado (GPU/RAM reduzidos).':'Modo leve desativado.');break;}
case 'pick-shot-watch':task(async()=>{draft=draftFromForm();const r=await api('pick',{kind:'folder'});if(!r.paths.length)return;draft.screenshotsWatchDir=r.paths[0];dirty=true;render();},'Selecionando pasta…');break;
case 'clear-shot-watch':draft=draftFromForm();draft.screenshotsWatchDir='';dirty=true;render();break;
case 'broken-links':brokenLinksDialog();break;
case 'smart-filter':UI.smartFilter=UI.smartFilter===t.dataset.sm?'':(t.dataset.sm||'');UI.libLimit=40;render();break;
case 'short-max':UI.shortMaxH=Number(t.dataset.h)||10;UI.libLimit=40;render();break;
case 'short-hide-done':UI.shortHideDone=!UI.shortHideDone;UI.libLimit=40;render();break;
case 'hltb-scan':startHltbScan();break;
case 'hltb-scan-stop':api('hltb-scan',{stop:true}).then(r=>{UI.hltbScan=r;render();}).catch(e=>toast(e.message,1));break;
case 'smart-apply':{const sc=loadSmartCols().find(x=>x.id===t.dataset.scId);if(!sc)break;UI.statusFilter=sc.status||'all';UI.tagFilter=sc.tag||'';UI.smartFilter=sc.smart||'';UI.plats=[...(sc.plats||[])];UI.libTab=sc.libTab||'all';UI.libLimit=40;render();break;}
case 'smart-del':{saveSmartCols(loadSmartCols().filter(x=>x.id!==t.dataset.scId));render();toast('Coleção removida.');break;}
case 'smart-save':smartSaveDialog();break;
case 'goal-step':{const y=new Date().getFullYear(),next=Math.max(1,Math.min(500,loadAnnualGoal(y)+(Number(t.dataset.d)||0)));try{localStorage.setItem('cd-annual-goal-'+y,String(next));}catch{}render();break;}
case 'roulette-backlog':openRoulette('backlog');break;
case 'stats-plat':UI.statsPlat=t.dataset.p||'';render();break;
case 'stats-source':UI.statsSource=t.dataset.src||'all';if(UI.statsSource!=='cinder')UI.statsPlat='';render();break;
case 'stats-ext-refresh':loadExternalPlaytime(true);break;
case 'stats-top-toggle':UI.statsTopAll=!UI.statsTopAll;render();break;
case 'stats-chart-tab':UI.statsChartTab=t.dataset.ct||'14d';renderStatsAnalyticsSlot();break;
case 'stats-jump-status':UI.statusFilter=t.dataset.sf||'all';UI.view='library';UI.libLimit=40;window.scrollTo(0,0);render();break;
case 'status-filter':UI.statusFilter=t.dataset.sf||'all';if(UI.statusFilter==='all')UI.tagFilter='';UI.libLimit=40;render();break;
case 'tag-filter':UI.tagFilter=UI.tagFilter===t.dataset.tag?'':(t.dataset.tag||'');if(UI.view!=='library'){UI.view='library';UI.gameId=null;}UI.libLimit=40;render();break;
case 'tag-add':{const g=G(id),inp=$('#tag-inp'),val=String(inp?.value||'').trim();if(!g||!val)break;const cur=Array.isArray(g.userTags)?[...g.userTags]:[];if(!cur.some(x=>x.toLowerCase()===val.toLowerCase()))cur.push(val);task(async()=>{const r=await api('game-tags',{id,tags:cur});g.userTags=r.userTags;render();toast('Tag adicionada!');},'Salvando tag…');break;}
case 'tag-del':{const g=G(id),tag=t.dataset.tag;if(!g||!tag)break;const cur=(g.userTags||[]).filter(x=>x!==tag);task(async()=>{const r=await api('game-tags',{id,tags:cur});g.userTags=r.userTags;if(UI.tagFilter&&!collection().some(x=>(x.userTags||[]).some(y=>y.toLowerCase()===UI.tagFilter.toLowerCase())))UI.tagFilter='';render();},'Removendo tag…');break;}
case 'link-add':{const g=G(id),lbl=String($('#lnk-label')?.value||'').trim(),urlVal=String($('#lnk-url')?.value||'').trim();if(!g||!urlVal){toast('Informe a URL (https://...)',true);break;}const cur=Array.isArray(g.userLinks)?[...g.userLinks]:[];cur.push({label:lbl,url:urlVal});task(async()=>{const r=await api('game-links',{id,links:cur});g.userLinks=r.userLinks;render();toast('Link salvo!');},'Salvando link…');break;}
case 'link-del':{const g=G(id),idx=Number(t.dataset.idx);if(!g||!Number.isInteger(idx))break;const cur=(g.userLinks||[]).filter((_,i)=>i!==idx);task(async()=>{const r=await api('game-links',{id,links:cur});g.userLinks=r.userLinks;render();},'Removendo link…');break;}
case 'open-url':api('open-url',{url:t.dataset.url}).catch(e=>toast(e.message,1));break;
case 'rv-add-task':{const ta=$('#rv-notes');if(!ta)break;const cur=ta.value;ta.value=(cur&&!cur.endsWith('\n')?cur+'\n':cur)+'- [ ] ';ta.focus();ta.setSelectionRange(ta.value.length,ta.value.length);break;}
case 'rv-check':{const g=G(id),li=Number(t.dataset.line);if(!g||!Number.isInteger(li))break;const lines=String($('#rv-notes')?.value??(g.userReview?.notes||'')).split('\n');if(lines[li]!==undefined){lines[li]=lines[li].replace(/^(\s*-\s*\[)[ xX](\]\s+)/,`$1${t.checked?'x':' '}$2`);const notes=lines.join('\n');if($('#rv-notes'))$('#rv-notes').value=notes;api('game-review',{id,rating:g.userReview?.rating||0,status:$('#rv-status')?.value??(g.userReview?.status||''),notes}).then(r=>{g.userReview=r.userReview;openDetail(id);}).catch(e=>toast(e.message,1));}break;}
case 'theme-toggle':if(dirty){toast(T("ui.20b6464335cb"),true);break;}task(async()=>{const b=structuredClone(state.settings);b.preferences={...b.preferences,theme:isDark()?'light':'dark'};await api('settings',b);await reload();},T('top.theme'));break;
case 'scroll':t.parentElement.querySelector('.track').scrollBy({left:+t.dataset.d*t.parentElement.clientWidth*.8,behavior:'smooth'});break;
case 'open':if(UI.selectMode&&UI.view==='library'){selection.has(id)?selection.delete(id):selection.add(id);render();}else{if(UI.modalKey)closeModal(true);openDetail(id);}break;
case 'close':E?edCancel():closeModal();break;
case 'edit':task(()=>openEditor(id),T("ui.f1bac86f2895"));break;
case 'game-options':{const menu=$('#game-options-menu'),open=menu.hidden;menu.hidden=!open;t.setAttribute('aria-expanded',String(open));if(open){menu.classList.remove('opens-up');const bounds=menu.getBoundingClientRect(),hostEl=menu.closest('.sheet');if(hostEl){const sheet=hostEl.getBoundingClientRect();menu.classList.toggle('opens-up',bounds.bottom>Math.min(innerHeight-16,sheet.bottom-8));}else{menu.classList.toggle('opens-up',bounds.bottom>innerHeight-16);}menu.querySelector('button')?.focus();}break;}
case 'data':dataDialog(id);break;
case 'launch':launchDialog(id);break;
case 'ach':task(()=>achDialog(id),T("ui.06e51e4aa0a0"));break;
case 'toggle-steam':case 'sync':syncDialog([id]);break;
case 'remove':hideCollection([id]);break;
case 'plat-menu':UI.platOpen=!UI.platOpen;UI.groupOpen=false;UI.sortOpen=false;if(!UI.platOpen)UI.platQ='';render();break;
case 'group-menu':UI.groupOpen=!UI.groupOpen;UI.sortOpen=false;UI.platOpen=false;render();break;
case 'group-set':{UI.groupBy=t.dataset.g||'none';UI.groupOpen=false;UI.libLimit=40;try{localStorage.setItem('cd-group-by',UI.groupBy);}catch{}render();$('[data-act=group-menu]')?.focus();break;}
case 'group-toggle':{const gk=t.dataset.gk||'';if(gk){UI.collapsedGroups[gk]=!UI.collapsedGroups[gk];try{localStorage.setItem('cd-collapsed-groups',JSON.stringify(UI.collapsedGroups));}catch{}render();}break;}
case 'group-select':{const gk=t.dataset.gk||'';const ids=UI._groupIds?.[gk]||[];if(ids.length){const allIn=ids.every(gid=>selection.has(gid));for(const gid of ids)allIn?selection.delete(gid):selection.add(gid);render();}break;}
case 'sort-menu':UI.sortOpen=!UI.sortOpen;UI.groupOpen=false;UI.platOpen=false;render();break;
case 'sort-set':UI.sort=t.dataset.s;UI.sortOpen=false;UI.libLimit=40;render();$('[data-act=sort-menu]')?.focus();break;
case 'plat-clear':UI.plats=[];UI.libLimit=40;render();break;
case 'platform':UI.platform=t.dataset.p;render();break;
case 'aux-toggle':UI.onlyAux=!UI.onlyAux;UI.selectMode=!!UI.onlyAux;selection.clear();render();break;
case 'aux-select-all':visibleCollection().forEach(g=>selection.add(g.id));UI.selectMode=true;render();break;
case 'owned-f':UI.ownedF=t.dataset.f;UI.ownedLimit=60;render();break;
case 'select-mode':UI.selectMode=!UI.selectMode;selection.clear();render();break;
case 'select-exit':UI.selectMode=false;UI.onlyAux=false;selection.clear();render();break;
case 'batch-edit':if(selection.size)openBatchEditModal();break;
case 'pcgw-refresh':if(id||t.dataset.id)loadGamePcgw(t.dataset.id||id,true);break;
case 'ptbr-refresh':if(id||t.dataset.id)loadGamePtBr(t.dataset.id||id,true);break;
case 'ptbr-open-folder':api('game-open-folder',{id:t.dataset.id||id}).catch(e=>toast(e.message,true));break;
case 'ptbr-apply':{
  const gid=t.dataset.id||id;
  const mode=$('#ptbr-patch-mode')?.value||'copy';
  const forceHash=!!$('#ptbr-force-hash')?.checked;
  if(!gid)break;
  task(async()=>{
    const picked=await api('pick',{kind:'patch'});
    if(!picked.paths?.length)return;
    const r=await api('game-ptbr-apply',{id:gid,patchPath:picked.paths[0],mode,forceHash,switchToPatched:mode==='copy'});
    if(r.status)UI._ptbrCache[gid]=r.status;
    await reload();
    if(UI.view==='game'&&UI.gameId===gid)loadGamePtBr(gid,true);
    toast(r.message||'Tradução PT-BR aplicada!');
  },'Aplicando patch de tradução PT-BR…');
  break;
}
case 'ptbr-restore':{
  const gid=t.dataset.id||id;
  if(!gid)break;
  task(async()=>{
    const r=await api('game-ptbr-restore',{id:gid});
    if(r.status)UI._ptbrCache[gid]=r.status;
    await reload();
    if(UI.view==='game'&&UI.gameId===gid)loadGamePtBr(gid,true);
    toast(r.message||'ROM original restaurada.');
  },'Restaurando ROM original…');
  break;
}
case 'batch-hide':hideCollection([...selection]);break;
case 'batch-apply':syncDialog([...selection]);break;
case 'add-all':syncDialog(S.games.filter(g=>!g.inSteam||g.syncNeeded).map(g=>g.id));break;
case 'collection-hide':hideCollection([id]);break;
case 'collection-restore':task(async()=>{const r=await api('collection-restore',{id});closeModal(true);await reload();toast(r.message);},T("ui.52d4b52bfd45"));break;
case 'add-game':addGameDialog();break;

case 'import-files':task(()=>importGames('game'),T("ui.bdb62f55a61f"));break;
case 'import-folder':task(()=>importGames('folder'),T("ui.9475b15638b6"));break;
case 'inj-restart':task(async()=>{if(dirty)await saveSettings();const r=await api('steam-integration/restart',{});toast(TX(r.message));setTimeout(injectorStatus,5000);},T('inj.restart'));break;
case 'inj-reload':task(async()=>{const r=await api('steam-integration/reload',{});toast(TX(r.message));injectorStatus();},T('inj.reload'));break;
case 'inj-banner-hide':UI.injBannerHidden=true;render();break;
case 'shortcut-guide':shortcutGuide();break;
case 'shortcut-folder':task(async()=>{const r=await api('shortcut-folder',{action:state.settings.shortcutFolder?'open':'create'});await reload();closeModal(true);render();toast(r.added?T('shortcuts.added',{count:r.added}):T('shortcuts.opened'));shortcutErrors(r);},T('add.shortcuts'));break;
case 'shortcut-folder-pick':task(async()=>{const r=await api('pick',{kind:'folder'});if(!r.paths.length)return;const x=await api('shortcut-folder',{action:'set',path:r.paths[0]});await reload();if(UI.modalKey==='shortcut-guide')closeModal(true);render();toast(x.added?T('shortcuts.added',{count:x.added}):T('shortcuts.saved'));shortcutErrors(x);},T('add.shortcuts'));break;
case 'shortcut-folder-sync':task(async()=>{const x=await api('shortcut-folder',{action:'sync'});await reload();if(UI.modalKey==='shortcut-guide')closeModal(true);render();toast(x.added||x.removed?T('shortcuts.synced',{added:x.added,removed:x.removed}):T('shortcuts.nothing'));shortcutErrors(x);},T('add.shortcuts'));break;
case 'shortcut-folder-off':task(async()=>{await api('shortcut-folder',{action:'disable'});await reload();},T('add.shortcuts'));break;
case 'steam-confirm':steamConfirmDialog(state.games.filter(g=>g.steamLinkPending).map(g=>g.id)).catch(e=>toast(e.message,true));break;
case 'epic-login':task(async()=>{const r=await api('epic-login',{});if(r.cancelled)return;await reload();toast(r.message);},T('storeAch.login'));break;
case 'account-never':accDismiss(String(t.dataset.kinds||'').split(',').filter(Boolean).flatMap(k=>['prompt:'+k,'banner:'+k]));closeModal();render();break;
case 'account-connect':{const kind=t.dataset.kind;if(kind==='ra'){closeModal();raLoginDialog();}else if(kind==='gog'){closeModal();UI.view='accounts';render();setTimeout(()=>$('.acc-row[data-kind=gog] input')?.focus(),0);}else if(kind==='psn'){closeModal();psnLoginDialog();}else if(kind==='xbox'){if(!state.settings.xboxLoginAvailable){toast(T('account.epicDesktop'),true);break;}task(async()=>{const r=await api('xbox-login',{});if(r.cancelled)return;closeModal(true);await reload();render();toast(TX(r.message));},'Entrando na conta Xbox…');}else if(kind==='epic'){if(!state.settings.epicLoginAvailable){toast(T('account.epicDesktop'),true);break;}task(async()=>{const r=await api('epic-login',{});if(r.cancelled)return;closeModal(true);await reload();render();toast(r.message);},T('storeAch.login'));}break;}
case 'account-gog-save':{const input=t.closest('.acc-row,.acc-card')?.querySelector('input[name=gog]'),v=input?.value.trim();if(!v){input?.focus();break;}task(async()=>{await api('settings',{gogUser:v});UI.gogEdit=false;if(UI.modalKey==='account')closeModal(true);await reload();render();toast(T('account.saved'));},T('account.save'));break;}
case 'gog-edit':UI.gogEdit=true;render();setTimeout(()=>$('.acc-row[data-kind=gog] input')?.focus(),0);break;
case 'epic-logout':task(async()=>{const r=await api('epic-logout',{});await reload();toast(r.message);},T('storeAch.logout'));break;
case 'build-package':task(async()=>{const r=await api('build-package',{});toast(T('pkg.done',{file:r.file}));},T('pkg.working'));break;
case 'steam-remove-all':modal(`<div class="sheet dlg" role="dialog" aria-modal="true" aria-labelledby="rm-t"><button class="icon-btn close" data-act="close" aria-label="${T("ui.7b2006fd7af8")}">${I.x}</button><h2 id="rm-t">${T('rmall.confirmTitle')}</h2><p>${T('rmall.confirmText')}</p><label class="check-row"><input type="checkbox" id="rm-integration">${T('rmall.integration')}</label><div class="dlg-foot"><button class="btn btn-ghost" data-act="close">${T('ui.c111e0ab9ddb')}</button><button class="btn btn-danger" id="rm-go">${T('rmall.button')}</button></div></div>`,'rmall');$('#rm-go').onclick=()=>task(async()=>{const r=await api('steam-remove-all',{integration:$('#rm-integration').checked});closeModal(true);await reload();render();toast(T('rmall.done',{count:r.removed}));},T('rmall.working'));break;
case 'update-apply':updateDialog();break;
case 'pix-open':pixDialog(t.dataset.text||'');break;
case 'storage-clean':task(async()=>{const r=await api('storage-clean',{});UI.storage={...(UI.storage||{}),total:r.total};render();toast(r.freed>1048576?T('stor.freed',{size:fmtBytes(r.freed)}):T('stor.nothing'));},T('stor.working'));break;
case 'sup-copy':{const text=t.dataset.text||'';copyPlainText(text).then(ok=>ok?toast(T('sup.copied')):toast(text));break;}
case 'bug-report':bugDialog();break;
case 'twin-separate':task(async()=>{const r=await api('port-twin-separate',{id:t.dataset.id});toast(TX(r.message));closeModal(true);await reload();render();});break;
case 'playtime-import':task(async()=>{const r=await api('playtime-import',{});await reload();render();toast(T('pt.done',{count:r.matched}));},T('pt.working'));break;
case 'update-check':task(async()=>{const r=await api('update-check',{});if(!r.enabled){toast(T('upd.disabled'));return;}if(r.available){UI.update={version:r.available.version};render();toast(T('upd.available',{version:r.available.version}));}else toast(r.error?TX(r.error):T('upd.none',{version:r.version}));},T('upd.checking'));break;
case 'integration-test':task(async()=>{const r=await api('integration-test',{});const rows=r.checks.map(c=>{const st=c.skip?'skip':c.ok?'ok':c.warn?'warn':'fail';return `<li class="it-row it-${st}"><span class="it-dot" aria-hidden="true">${st==='ok'?I.check:st==='skip'?'–':'!'}</span><div><b>${T('itest.'+c.key)}${c.value&&st==='ok'?` <small>${esc(c.value)}</small>`:''}</b>${st==='ok'||st==='skip'?'':`<p>${T('itest.'+c.key+'Fix')}</p>`}</div></li>`;}).join('');const bad=r.checks.filter(c=>!c.ok&&!c.skip&&!c.warn).length;
 modal(`<div class="sheet dlg itest" role="dialog" aria-modal="true" aria-labelledby="it-t"><button class="icon-btn close" data-act="close" aria-label="${T("ui.7b2006fd7af8")}">${I.x}</button><h2 id="it-t">${T('itest.title')}</h2><p>${bad?T('itest.bad',{count:bad}):T('itest.good')}</p><ul class="it-list">${rows}</ul><div class="dlg-foot"><button class="btn btn-primary" data-act="close">${T('ui.13e7b0545de4')}</button></div></div>`,'itest');},T('itest.running'));break;
case 'diagnostics':task(async()=>{const r=await api('diagnostics',{});toast(T('inj.diagnosticsSaved',{file:r.file}));},T('inj.diagnostics'));break;
case 'pc-review':{const items=UI.pcPending||[];UI.pcPending=null;UI.inst={items,sel:new Set(items.filter(x=>x.confidence==='high').map(x=>x.path)),after:null};renderInstalled();break;}
case 'review-pending':{const p=UI.pendingImport;UI.pendingImport=null;if(p){IM=p.IM;showImportReview(p.kind);}break;}
case 'emulator-download':{const profile=t.dataset.profile||$('#emu-dl')?.value;if(!profile)break;task(async()=>{const r=await api('emulator-download',{profile});toast(TX(r.message));UI.emuList=null;await reload();UI.emuDownloads=(await api('emulator-downloads',{})).items;loadEmulators(true);render();},T('emuDl.working'));break;}
case 'import-discover':closeModal(true);bgSearch();break;
case 'rescan':task(async()=>{if(dirty)await saveSettings();if(!state.settings.roots.length){addGameDialog();return;}await importGames('saved',state.settings.roots);},T("ui.965d466ffb56"));break;
case 'relocate':task(async()=>{const r=await api('pick',{kind:'game'});if(r.paths[0]){const res=await api('edit',{id,path:r.paths[0]});await reload();openDetail(id);if(res?.message)toast(res.message);}},T("ui.ae26ac10b7b0"));break;
case 'pick-setting':task(()=>pickSetting(t.dataset.k),T("ui.43cc3ff3ebd8"));break;
case 'root-del':{draft=draftFromForm();const i=Number(t.dataset.i);draft.roots=(draft.roots||[]).filter((_,k)=>k!==i);dirty=true;render();break;}
case 'emu-remove':{const prof=t.dataset.profile;if(UI.emuArm!==prof){UI.emuArm=prof;render();setTimeout(()=>{if(UI.emuArm===prof){UI.emuArm=null;if(UI.view==='emulators')render();}},4000);break;}UI.emuArm=null;task(async()=>{const r=await api('emulator-remove',{profile:prof});UI.emuList=null;await reload();loadEmulators(true);render();toast(TX(r.message)+(r.moved?' '+T('emu.moved',{count:r.moved}):''));},T('emu.removing'));break;}
case 'ra-first':{const on=!!t.checked;task(async()=>{await api('settings',{preferences:{retroarchFirst:on}});await reload();UI.emuList=null;loadEmulators(true);toast(on?T('set.raFirstOn'):T('set.raFirstOff'));},T('emu.applying'));break;}
case 'emu-change':task(async()=>{const picked=await api('pick',{kind:'launcher'});if(!picked.paths[0])return;const r=await api('emulator-select',{profile:t.dataset.profile,exe:picked.paths[0]});UI.emuList=null;await reload();loadEmulators(true);render();toast(r.message);},T("ui.b7863d569e92"));break;
case 'emu-add':task(async()=>{const picked=await api('pick',{kind:'launcher'});if(!picked.paths[0])return;const r=await api('emulator-select',{exe:picked.paths[0]});await reload();render();toast(r.message);},T('set.emuAdd'));break;
case 'add-root':task(async()=>{draft=draftFromForm();const r=await api('pick',{kind:'folder'});if(r.paths[0]){draft.roots=[...new Set([...draft.roots,r.paths[0]])];dirty=true;render();}},T("ui.9dfd1f31a273"));break;
case 'restore-original':modal(`<div class="sheet dlg" role="dialog" aria-modal="true" aria-label="${T("ui.68be58a8929b")}"><button class="icon-btn close" data-act="close" aria-label="${T("ui.7b2006fd7af8")}">${I.x}</button><h2>${T("ui.0be0e4120d2d")}</h2><p>${T("ui.ba03d80367c1")}</p><div class="dlg-foot"><button class="btn btn-ghost" data-act="close">${T("ui.c111e0ab9ddb")}</button><button class="btn btn-primary" id="confirm-original">Restaurar</button></div></div>`,'restore');$('#confirm-original').onclick=()=>task(async()=>{const r=await api('restore-original-script',{});closeModal(true);await reload();toast(r.message);},T("ui.b8157470dc2a"));break;
case 'detect':task(async()=>{if(dirty)await saveSettings();await api('detect',{});await reload();toast(T("ui.2f2ea4904cbe"));},T("ui.682056aa51ed"));break;
case 'refresh-presentation':task(async()=>{for(const g of S.games){progress(T('cli.refreshing',{title:g.title}));const r=await api('refresh-presentation',{id:g.id});}await reload();toast(T("ui.9cb838459b37"));},T("ui.b38906ac6415"));break;
case 'test-apis':task(async()=>{await saveSettings();const r=await api('test-apis',{});$('#api-results').textContent=Object.entries(r.results).map(([k,v])=>k+' · '+v).join('\n');},T("ui.ac60fa740dd3"));break;
case 'install':task(async()=>{await saveSettings();const r=await api('install-script',{});await reload();toast(r.message);},T("ui.da399006b5c5"));break;
case 'redo-setup':if(dirty){toast(T("ui.35abdd18e74e"),true);break;}startOnboarding();break;
case 'ob-steam-pick':steamPickDialog(true);break;
case 'steam-pick-mode':{const onboard=t.dataset.ob==='1',mode=t.dataset.mode;closeModal(true);task(()=>pickSteam(mode,onboard),T("ui.35f5cff00cb7"));break;}
case 'ob-emu':task(()=>pickSetting('emulator',true),T("ui.f6d1ccb5c0ca"));break;
case 'ob-folder':task(async()=>{const r=await api('pick',{kind:'folder'});if(r.paths.length){await api('settings',{roots:[...new Set([...state.settings.roots,...r.paths])]});await reload();}},T("ui.7501bec854a1"));break;
case 'ob-account':UI.ob.account=id;UI.ob.allAcc=false;renderOnboarding();break;
case 'ob-all-acc':UI.ob.allAcc=true;renderOnboarding();break;
case 'ob-next':if(!state.settings.readiness.steam||!UI.ob.account){toast(T("ui.58c84162a75d"),true);break;}task(async()=>{await api('settings',{account:UI.ob.account});
 // Emuladores primeiro, sem perguntar: assim cada jogo encontrado já cai no emulador certo.
 try{await api('emulators-discover',{});}catch{}UI.ob.step='games';await reload();},T('ob3.preparing'));break;
case 'ob2-folder':task(async()=>{const r=await api('pick',{kind:'folder'});if(!r.paths.length)return;await api('settings',{roots:[...new Set([...state.settings.roots,...r.paths])]});const res=await importGames('folder',r.paths,{background:true,quiet:true});UI.ob.result=res||{added:[],pending:0};await obSummary();UI.ob.step='found';await reload();},T('ob2.searching'));break;
case 'ob2-auto':case 'ob2-retry':task(async()=>{if(UI.discoverPromise)await UI.discoverPromise.catch(()=>{});const res=await importGames('discover',null,{background:true,stores:false,quiet:true,sweep:'home'});UI.ob.result=res||{added:[],pending:0};await obSummary();UI.ob.step='found';UI.ob2Searched=true;await reload();},T('ob2.searching'));break;
case 'ob2-pc':UI.ob.step='pc';renderOnboarding();break;
case 'help-installed':task(()=>installedDialog(()=>reload().then(render)),T('inst.searching'));break;
case 'news-go':UI.newsIdx=Number(t.dataset.i)||0;renderNews();break;
case 'news-close':closeModal(true);api('settings',{seenVersion:state.settings.version}).catch(()=>{});state.settings.seenVersion=state.settings.version;break;
case 'ob3-accounts':UI.ob.step='accounts';renderOnboarding();break;
case 'ob3-stores':UI.ob.step='stores';renderOnboarding();break;
case 'ob3-collections':UI.ob.step='collections';renderOnboarding();break;
case 'acc-opts-toggle':UI.accOptsOpen=!t.closest('details')?.open;break;
case 'acc-pref':{const k=t.dataset.k,on=!!t.checked;task(async()=>{await api('settings',{preferences:{[k]:on}});await reload();render();toast(on?T('acc.optOn'):T('acc.optOff'));},T('emu.applying'));break;}
case 'ob3-opt':if(UI.ob?.opts){UI.ob.opts[t.dataset.k]=!!t.checked;}break;
case 'ob3-ra':{const on=t.dataset.on==='1';task(async()=>{await api('settings',{retroarchAsked:true,...(on?{preferences:{retroarchFirst:true}}:{})});if(on)await new Promise(r=>setTimeout(r,900));await obSummary();await reload();},T('emu.applying'));break;}
case 'ob3-dl':{const profile=t.dataset.profile;task(async()=>{const r=await api('emulator-download',{profile});toast(TX(r.message));await obSummary();await reload();},T('emuDl.working'));break;}
case 'ob3-add-emu':task(async()=>{await addEmulator('emulator');await obSummary();await reload();},T('set.emuAdd'));break;
case 'ob3-finish':{const o=UI.ob.opts||{};task(async()=>{await api('settings',{setupDone:true,preferences:{showUninstalled:!!o.showUninstalled,storeCollections:!!o.storeCollections,emuCollection:!!o.emuCollection}});const pend=UI.pendingImport;UI.ob=null;UI.view='library';await reload();render();if(pend)toast(T('ob2.reviewLater'));setTimeout(()=>{if(!UI.modalKey&&state.settings.seenVersion!==state.settings.version&&!newsDialog())api('settings',{seenVersion:state.settings.version}).catch(()=>{});},600);if(UI.ob2Searched)bgSearch({stores:false,deepOnly:true,quiet:true});if(o.showUninstalled)api('store-library',{}).then(()=>reload()).catch(()=>{});},T('ob3.finishing'));break;}
case 'ob2-back-games':UI.ob.step='games';renderOnboarding();break;
case 'ob2-installed':task(()=>installedDialog(()=>{if(UI.ob){UI.ob.instCount=(state.games||[]).filter(g=>!g.demo&&['pc','custom','store'].includes(g.profile)).length;renderOnboarding();}}),T('inst.searching'));break;
case 'ob2-pc-pick':task(async()=>{const r=await api('pick',{kind:'folder'});if(!r.paths.length)return;const x=await api('shortcut-folder',{action:'set',path:r.paths[0]});await reload();renderOnboarding();toast(x.added?T('shortcuts.added',{count:x.added}):T('shortcuts.saved'));shortcutErrors(x);},T('add.shortcuts'));break;
case 'ob2-list':UI.ob.list=!UI.ob.list;renderOnboarding();break;
case 'ob2-emus':task(async()=>{try{await api('emulators-discover',{});}catch{}UI.ob.step='emus';await reload();},T('emulators.searching'));break;
case 'ob2-emu-add':task(async()=>{await addEmulator('emulator');renderOnboarding();},T('set.emuAdd'));break;
case 'ob2-done':{const pend=UI.pendingImport;UI.ob=null;UI.view='library';render();if(pend)toast(T('ob2.reviewLater'));if(UI.ob2Searched)bgSearch({stores:false,deepOnly:true,quiet:true});break;}
case 'ob-scan':UI.ob=null;render();task(()=>importGames('discover'),T('discover.searching'));break;
case 'ob-pick-folder':task(async()=>{const r=await api('pick',{kind:'folder'});if(!r.paths.length)return;await api('settings',{roots:[...new Set([...state.settings.roots,...r.paths])]});UI.ob=null;render();await importGames('folder',r.paths);},T("ui.9475b15638b6"));break;
case 'ob-shortcuts':UI.ob=null;render();shortcutGuide();break;
case 'ob-pick-files':task(async()=>{const r=await api('pick',{kind:'game'});if(!r.paths.length)return;UI.ob=null;render();await importGames('game',r.paths);},T("ui.bdb62f55a61f"));break;
case 'ob-back':UI.ob.step=UI.ob.step==='found'?'games':'steam';renderOnboarding();break;
case 'ob-skip':UI.ob=null;render();break;
case 'ob-finish':task(async()=>{UI.ob=null;render();await importGames('discover');if(state.settings.roots.length)await importGames('saved',state.settings.roots);},T('discover.searching'));break;
case 'ed-kind':task(async()=>{E.kind=t.dataset.k;await loadEditorPage(0);},T("ui.691955d8f4ec"));break;
case 'ed-step':edStep(+t.dataset.d);break;
case 'ed-pick':E.sel[E.kind]=t.dataset.v;renderEditor();break;
case 'ed-cancel':edCancel();break;
case 'ed-reset':E.sel[E.kind]=G(E.id).art[E.kind]||'';renderEditor();break;
case 'ed-save':task(edSave,T("ui.eef2cc945ba8"));break;
case 'ed-more':task(()=>loadEditorPage((E.pages[E.kind]||0)+1),T("ui.da3ee7b7c1e0"));break;
case 'ed-upload':task(async()=>{const r=await api('pick',{kind:'art'});if(!r.paths[0])return;const result=await api('art-upload',{path:r.paths[0]});E.items[E.kind].push({choice:result.name,preview:artURL(result.name),author:T("ui.7dae4f777326"),width:0,height:0});E.sel[E.kind]=result.name;renderEditor();},T("ui.5559341e2c47"));break;
}});
document.addEventListener('submit',e=>{if(e.target.classList?.contains('acc-gog-form')){e.preventDefault();e.target.querySelector('[data-act=account-gog-save]')?.click();return;}if(e.target.id==='config'){e.preventDefault();task(async()=>{await saveSettings();toast(T("ui.ed342677ed79"));},T("ui.afe51a284965"));}});
document.addEventListener('input',e=>{if(e.target.id==='owned-q'){UI.ownedQ=e.target.value;UI.ownedLimit=60;clearTimeout(searchTimer);searchTimer=setTimeout(()=>{const pos=e.target.selectionStart;render();const input=$('#owned-q');input?.focus();input?.setSelectionRange(pos,pos);},120);}else if(e.target.id==='reviews-q'){UI.reviewsQ=e.target.value;clearTimeout(searchTimer);const input=e.target;searchTimer=setTimeout(()=>{UI._focusQ=document.activeElement===input;render();},120);}else if(e.target.id==='tl-title'&&UI.tl){UI.tl.draft.title=e.target.value;UI.tl.dirty=true;updateTierSaveBadge();scheduleTierAutoSave();}else if(e.target.id==='tl-pool-q'&&UI.tl){UI.tl.poolQ=e.target.value;UI.tl.poolLimit=60;refreshTierPoolDom();}else if(e.target.id==='tl-edit-label'&&UI.tl){const r=UI.tl.draft.rows[UI.tl.editingRowIdx];if(r){r.label=e.target.value;UI.tl.dirty=true;const b=$(`.cd-tl-row[data-tl-row="${UI.tl.editingRowIdx}"] .cd-tl-badge b`);if(b)b.textContent=r.label||'?';scheduleTierAutoSave();}}else if(e.target.id==='tl-edit-sub'&&UI.tl){const r=UI.tl.draft.rows[UI.tl.editingRowIdx];if(r){r.subtitle=e.target.value;UI.tl.dirty=true;const sm=$(`.cd-tl-row[data-tl-row="${UI.tl.editingRowIdx}"] .cd-tl-badge small`);if(sm)sm.textContent=r.subtitle||'';scheduleTierAutoSave();}}else if(e.target.id==='rv-st-notes'){const c=$('#rv-st-count');if(c)c.textContent=`${e.target.value.length} / 10000`;if(UI.reviewStudio){syncReviewStudioDraft();saveReviewAutosave(UI.reviewStudio.draft);}}else if(e.target.id==='rv-st-card-summary'){const c=$('#rv-st-summary-count');if(c)c.textContent=`${e.target.value.length} / 600`;if(UI.reviewStudio){syncReviewStudioDraft();saveReviewAutosave(UI.reviewStudio.draft);}}else if(['rv-st-title','rv-st-year','rv-st-platform','rv-st-dev','rv-st-hours','rv-st-played','rv-st-headline'].includes(e.target.id)){const ht=$('#rv-hero-title'),hs=$('#rv-hero-sub');if(ht)ht.textContent=$('#rv-st-title')?.value.trim()||'Nova Review';if(hs)hs.textContent=[$('#rv-st-platform')?.value.trim(),$('#rv-st-year')?.value.trim(),$('#rv-st-dev')?.value.trim()].filter(Boolean).join(' · ')||'Pesquise qualquer jogo online para preencher capa e dados automaticamente';if(UI.reviewStudio){syncReviewStudioDraft();saveReviewAutosave(UI.reviewStudio.draft);}}else if(e.target.id==='q'||e.target.id==='sq'){UI[e.target.id==='q'?'q':'steamQ']=e.target.value;if(e.target.id==='q'){UI.libLimit=40;}clearTimeout(searchTimer);const input=e.target;searchTimer=setTimeout(()=>{UI._focusQ=document.activeElement===input;render();},120);}else if(e.target.id==='settings-q'){if($('#config'))draft=draftFromForm();UI.settingsQ=e.target.value;clearTimeout(searchTimer);const input=e.target;searchTimer=setTimeout(()=>{UI._focusQ=document.activeElement===input;render();},120);}else if(e.target.closest('#config')){draft=draftFromForm();markDirty();}});
document.addEventListener('change',e=>{if(e.target.id==='tl-list-sel'&&UI.tl){selectTierListById(e.target.value);return;}if(e.target.id==='tl-show-titles'&&UI.tl){UI.tl.draft.showTitles=!!e.target.checked;UI.tl.dirty=true;scheduleTierAutoSave();render();return;}if(e.target.id==='tl-pool-year'&&UI.tl){UI.tl.poolYear=e.target.value||'all';UI.tl.poolLimit=60;render();return;}if(e.target.id==='tl-edit-color'&&UI.tl){const r=UI.tl.draft.rows[UI.tl.editingRowIdx];if(r){r.color=e.target.value||'#ef4444';UI.tl.dirty=true;scheduleTierAutoSave();render();}return;}if(e.target.id==='tl-png-hide-empty'&&UI.tlPng){UI.tlPng.hideEmpty=!!e.target.checked;task(()=>refreshTierPngPreview(),'Atualizando prévia…');return;}if(e.target.id==='tl-png-show-titles'&&UI.tlPng){UI.tlPng.showTitles=!!e.target.checked;task(()=>refreshTierPngPreview(),'Atualizando prévia…');return;}if(e.target.id==='gl-opt-id'&&UI.gameLink){UI.gameLink.replaceIdentity=!!e.target.checked;return;}if(e.target.id==='gl-opt-art'&&UI.gameLink){UI.gameLink.replaceArt=!!e.target.checked;return;}if(e.target.matches('[data-poster-slot]')&&UI.poster){const idx=Number(e.target.dataset.posterSlot);if(Number.isInteger(idx)&&idx>=0&&idx<9){UI.poster.slots[idx]=e.target.value||'';refreshPosterCanvasPreview();return;}}if(e.target.id==='cd-poster-year'&&UI.poster){UI.poster.year=e.target.value||'all';if(!UI.poster.titleTouched)UI.poster.title=posterAutoTitle(UI.poster);renderPosterStudioModal();return;}if(e.target.id==='cd-poster-limit'&&UI.poster){UI.poster.yearLimit=e.target.value||'all';renderPosterStudioModal();return;}if(e.target.id==='cd-poster-grid-year'&&UI.poster){UI.poster.gridYear=e.target.value||'all';applyPosterPreset(UI.poster.preset);if(!UI.poster.titleTouched)UI.poster.title=posterAutoTitle(UI.poster);renderPosterStudioModal();return;}if(e.target.id==='cd-poster-strict'&&UI.poster){UI.poster.strictMarked=!!e.target.checked;if(UI.poster.mode==='grid3x3')applyPosterPreset(UI.poster.preset);renderPosterStudioModal();return;}if(e.target.matches('[data-select-id]')){const id=e.target.dataset.selectId;e.target.checked?selection.add(id):selection.delete(id);render();return;}if(e.target.matches('[data-batch-all]')){const list=UI.view==='steam'?steamList():visibleCollection();for(const g of list)e.target.checked?selection.add(g.id):selection.delete(g.id);render();return;}if(e.target.id==='platform-filter'){UI.platform=e.target.value;render();return;}if(e.target.id==='reviews-status-filter'){UI.reviewsStatus=e.target.value;render();return;}if(e.target.id==='reviews-sort-filter'){UI.reviewsSort=e.target.value||'recent';render();return;}if(e.target.id==='aux-filter'){UI.onlyAux=e.target.checked;UI.selectMode=true;selection.clear();render();return;}if(e.target.id==='inj-autostart'){const on=e.target.checked;task(async()=>{const r=await api('steam-integration/autostart',{enable:on});toast(TX(r.message));injectorStatus();},T('inj.autostart'));return;}if(e.target.matches('[data-noform]'))return;if(e.target.closest('#config')){draft=draftFromForm();markDirty();if(e.target.name==='steamDir')task(async()=>{const r=await api('accounts',{steamDir:e.target.value});state.settings.accounts=r.accounts;draft.account=r.accounts.find(a=>a.recent)?.id||r.accounts[0]?.id||'';render();},T("ui.47e411038ed6"));}});
document.addEventListener('keydown',e=>{const typing=/^(INPUT|SELECT|TEXTAREA)$/.test(document.activeElement?.tagName||'');if(typing&&e.key==='Enter'){if(document.activeElement.id==='tag-inp'){e.preventDefault();$('[data-act=tag-add]')?.click();return;}if(document.activeElement.id==='lnk-url'){e.preventDefault();$('[data-act=link-add]')?.click();return;}if(document.activeElement.id==='rv-search-q'){e.preventDefault();runReviewGameSearch();return;}if(document.activeElement.id==='gl-search-q'){e.preventDefault();runGameLinkSearch();return;}if(document.activeElement.id==='prof-ban-q'){e.preventDefault();runProfileOnlineSearch('banner');return;}if(document.activeElement.id==='prof-fav-q'){e.preventDefault();runProfileOnlineSearch('fav');return;}if(document.activeElement.id==='prism-note-inp'){e.preventDefault();$('[data-act=prism-note-save]')?.click();return;}if(document.activeElement.id==='ember-note-inp'){e.preventDefault();$('[data-act=ember-note-save]')?.click();return;}if(document.activeElement.id==='cd-gp-note-inp'){e.preventDefault();$('[data-act=game-note-save]')?.click();return;}}if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();if(!working)openSpotlight();return;}if(working){if(e.key==='Escape')e.preventDefault();return;}if(!typing&&!UI.modalKey&&!e.ctrlKey&&!e.metaKey&&!e.altKey){if(e.key.toLowerCase()==='f'){const inp=$('#q')||$('#sq')||$('#owned-q')||$('#reviews-q')||$('#settings-q');if(inp){e.preventDefault();inp.focus();inp.select();return;}}if(UI.view==='game'&&['1','2','3','4'].includes(e.key)){const tabs=['overview','achievements','screenshots','saves'];e.preventDefault();UI.gameTab=tabs[Number(e.key)-1];render();return;}if(UI.view==='prism-home'&&['ArrowLeft','ArrowRight','Enter'].includes(e.key)){const list=prismFeaturedGames();if(list.length){e.preventDefault();if(e.key==='ArrowLeft'){UI.prismIdx=(UI.prismIdx-1+list.length)%list.length;UI.prismEditNote=false;render();}else if(e.key==='ArrowRight'){UI.prismIdx=(UI.prismIdx+1)%list.length;UI.prismEditNote=false;render();}else{const fg=list[Math.max(0,Math.min(list.length-1,UI.prismIdx))];if(fg)openDetail(fg.id);}return;}}if(UI.view==='ember-home'&&['ArrowLeft','ArrowRight'].includes(e.key)){const list=prismFeaturedGames();if(list.length){e.preventDefault();const i=Math.max(0,list.findIndex(x=>x.id===UI.emberGameId));const nxt=list[(i+(e.key==='ArrowRight'?1:-1)+list.length)%list.length];if(nxt){UI.emberGameId=nxt.id;render();}return;}}if(UI.view==='library'&&UI.viewMode==='coverflow'&&['ArrowLeft','ArrowRight','Enter'].includes(e.key)){const list=UI._cfItems||[];if(list.length){e.preventDefault();if(e.key==='ArrowLeft'){UI.cfIdx=(Number(UI.cfIdx||0)-1+list.length)%list.length;render();}else if(e.key==='ArrowRight'){UI.cfIdx=(Number(UI.cfIdx||0)+1)%list.length;render();}else{const cg=list[Math.max(0,Math.min(list.length-1,UI.cfIdx||0))];if(cg)openDetail(cg.id);}return;}}}if(e.key==='Escape'&&UI.groupOpen){UI.groupOpen=false;render();$('[data-act=group-menu]')?.focus();return;}if(e.key==='Escape'&&UI.sortOpen){UI.sortOpen=false;render();$('[data-act=sort-menu]')?.focus();return;}if(e.key==='Escape'&&UI.platOpen){UI.platOpen=false;UI.platQ='';render();$('[data-act=plat-menu]')?.focus();return;}if(e.key==='Escape'&&$('#game-options-menu')&&!$('#game-options-menu').hidden){$('#game-options-menu').hidden=true;const button=$('[data-act=game-options]');button.setAttribute('aria-expanded','false');button.focus();return;}if(e.key==='Escape'&&UI.modalKey){if(E)edCancel();else if(UI.modalKey==='review-studio'&&UI.reviewStudio)tryCloseReviewStudio();else closeModal();return;}if(e.key==='Escape'&&UI.view==='game'&&!UI.modalKey){backFromGame();return;}if(UI.modalKey&&e.key==='Tab'){const sheet=$('#layer [role=dialog]'),items=[...sheet.querySelectorAll('button,input,select,textarea,[tabindex="0"]')].filter(n=>!n.disabled&&n.offsetParent!==null);const first=items[0],last=items.at(-1);if(e.shiftKey&&(document.activeElement===first||document.activeElement===sheet)){e.preventDefault();last?.focus();}else if(!e.shiftKey&&(document.activeElement===last||document.activeElement===sheet)){e.preventDefault();first?.focus();}}if(E&&!/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();edStep(e.key==='ArrowRight'?1:-1);}if((e.key==='Enter'||e.key===' ')&&document.activeElement.classList.contains('card')){e.preventDefault();if(UI.selectMode&&UI.view==='library'){const id=document.activeElement.dataset.id;selection.has(id)?selection.delete(id):selection.add(id);render();}else openDetail(document.activeElement.dataset.id);}else if((e.key==='Enter'||e.key===' ')&&document.activeElement.classList.contains('cd-rv-card')){e.preventDefault();openReviewReader(document.activeElement.dataset.kind||'external',document.activeElement.dataset.id);}});
window.addEventListener('scroll',onScroll,{passive:true});
window.addEventListener('beforeunload',e=>{if(dirty||working||E&&KINDS.some(([k])=>E.sel[k]!==G(E.id).art[k])){e.preventDefault();e.returnValue='';}});
window.taigaUI={canUnload(){try{return !(dirty||working||E&&KINDS.some(([k])=>E.sel[k]!==G(E.id).art[k]));}catch{return !working;}},openDemo(id){if(working){UI.pendingDemo=id;return;}task(async()=>{await reload();if(!state.settings.languageChosen&&globalThis.TaigaLocales){UI.languagePicker=true;renderLanguagePicker();return;}if(G(id)){openDetail(id);}},T("ui.81e963ef1b4c"));},addGame(){if(!working)addGameDialog();},settings(){if(working)return;UI.ob=null;UI.view='settings';closeModal();render();}};
(async()=>{await reload();if(!state.settings.languageChosen&&globalThis.TaigaLocales){UI.languagePicker=true;renderLanguagePicker();return;}if(!ready()&&!state.games.some(g=>!g.demo||g.external)){startOnboarding();return;}setTimeout(()=>{if(state.settings.updateFailure){const f=state.settings.updateFailure;toast(T('upd.failedApply',{version:f.version}),true);state.settings.updateFailure=null;}if(UI.ob||UI.modalKey)return;if(state.settings.version&&state.settings.seenVersion!==state.settings.version){if(newsDialog())return;api('settings',{seenVersion:state.settings.version}).catch(()=>{});}if(supportDue())supportDialog();},1200);if(state.settings.preferences.autoDiscover!==false)backgroundDiscover();if(state.settings.preferences.scanOnStart&&state.settings.roots.length)await task(async()=>{try{const result=await api('scan',{paths:state.settings.roots,preview:true});UI.newCandidates=result.items?.length||0;UI.scanErrors=result.errors||[];await reload();}catch(e){UI.scanErrors=[e.message];}},T("ui.cf068e38b891"));})().catch(e=>{toast(e.message,true);$('#app').innerHTML=("<main class=\"page\"><h1>"+T("ui.2f90ea9e4770")+"</h1><p>"+T("ui.168ede9ed2fc")+"</p></main>");});

document.addEventListener('pointerdown',e=>{const menu=$('#game-options-menu');if(menu&&!menu.hidden&&!e.target.closest('.game-options')){menu.hidden=true;$('[data-act=game-options]')?.setAttribute('aria-expanded','false');}});

document.addEventListener('pointerdown',e=>{if(UI.emuMenu&&!e.target.closest('.emu-add-wrap')){UI.emuMenu=false;render();}});

document.addEventListener('change',e=>{if(e.target.matches('[data-inst]')){const p=e.target.dataset.inst;e.target.checked?UI.inst.sel.add(p):UI.inst.sel.delete(p);renderInstalled();return;}if(e.target.matches('[data-inst-all]')){UI.inst.sel=e.target.checked?new Set(UI.inst.items.map(x=>x.path)):new Set();renderInstalled();}});
document.addEventListener('change',e=>{if(e.target.matches('[data-sort]')){UI.sort=e.target.value;render();}});
document.addEventListener('change',e=>{if(!e.target.matches('[data-plat]'))return;const p=e.target.dataset.plat,a=UI.plats=UI.plats||[],i=a.indexOf(p);i>=0?a.splice(i,1):a.push(p);const sc=document.querySelector('.pp-list')?.scrollTop||0;render();const l=document.querySelector('.pp-list');if(l)l.scrollTop=sc;$$('[data-plat]').find(n=>n.dataset.plat===p)?.focus();});
document.addEventListener('input',e=>{if(e.target.id!=='plat-q')return;UI.platQ=e.target.value;const q=UI.platQ.trim().toLowerCase();document.querySelectorAll('.pl-item').forEach(el=>el.hidden=!!q&&!el.dataset.n.includes(q));document.querySelectorAll('.pp-fam').forEach(h=>{let n=h.nextElementSibling,any=false;while(n&&n.classList.contains('pl-item')){if(!n.hidden)any=true;n=n.nextElementSibling;}h.hidden=!any;});const empty=$('.pp-empty');if(empty)empty.hidden=$$('.pl-item').some(n=>!n.hidden);});
document.addEventListener('click',e=>{if(UI.platOpen&&!e.target.closest('.plat-wrap')){UI.platOpen=false;UI.platQ='';setTimeout(render,0);}},true);
document.addEventListener('click',e=>{if(UI.groupOpen&&!e.target.closest('.group-wrap')){UI.groupOpen=false;setTimeout(render,0);}},true);
document.addEventListener('click',e=>{if(UI.sortOpen&&!e.target.closest('.sort-wrap')){UI.sortOpen=false;setTimeout(render,0);}},true);


function renderLanguagePicker(){const cur=state.settings?.language,languages=[...(globalThis.TaigaLocales?.languages||[])].sort((a,b)=>(b.id===cur)-(a.id===cur));$('#app').innerHTML=obShell(ILL.globe,'ps-discord',`<p class="ob2-kick">${T('ob2.hello')}</p><h1>${T('language.choose')}</h1><p class="ob2-lead">${T('language.changeLater')}</p><div class="ob2-langs">${languages.map(l=>`<button class="ob2-lang${l.id===cur?' on':''}" data-language="${l.id}"><img src="/flags/${l.id}.svg" width="36" height="24" alt=""><b>${l.name}</b>${I.right}</button>`).join('')}</div>`,'lang');$$('[data-language]').forEach(b=>b.onclick=()=>task(async()=>{await api('settings',{language:b.dataset.language});await reload();if(!ready()){await api('detect',{});await reload();UI.languagePicker=false;UI.ob={step:'steam'};renderOnboarding();}else{UI.languagePicker=false;render();}},T('language.saving')));}
function achievementSourceDialog(id){
 const g=G(id),settings=g.achievementSettings||{};
 const providers=[['auto',T("ui.c9c992be184b")],['local',T("ui.c056b72a9f20")],['retroachievements','RetroAchievements'],['rpcs3','RPCS3'],['vita3k',T('ach.vita3k')],['shadps4',T('ach.shadps4')],['psn','PlayStation (PSN)'],['catalog','Catálogo PlayStation (Público)'],['xbox','Xbox Live'],['epic','Epic Games'],['gog','GOG'],...(g.native&&!g.shortcut?[['steam','Steam']]:[]),['none',T("ui.8809a6227cfb")]];
 const linkedTitle=settings.catalogTitle||settings.catalogSlug||'';
 modal(`<div class="sheet dlg" role="dialog" aria-modal="true"><button class="icon-btn close" data-act="close" aria-label="${T("ui.7b2006fd7af8")}">${I.x}</button><h2>${T("ui.dd1a73364b97")}</h2><p>${esc(g.title)}</p>
 <div class="ach-ext-search">
   <b>Buscar conquistas (Catálogo Público, PSN ou Xbox)</b>
   <div class="field-in"><input class="inp" id="ach-ext-q" value="${esc(g.title)}" placeholder="Digite o nome do jogo…"><button class="btn btn-primary btn-sm" type="button" id="ach-find-catalog">🌐 Catálogo PlayStation</button><button class="btn btn-ghost btn-sm" type="button" id="ach-find-psn">🎮 Minha PSN</button><button class="btn btn-ghost btn-sm" type="button" id="ach-find-xbox">🟩 Meu Xbox</button></div>
   <div id="ach-ext-results" class="ach-ext-results"></div>
 </div>
 <form id="achievement-config">
   <input type="hidden" name="catalogSlug" value="${esc(settings.catalogSlug||'')}">
   <input type="hidden" name="catalogTitle" value="${esc(settings.catalogTitle||'')}">
   <input type="hidden" name="catalogTotal" value="${esc(settings.catalogTotal||'')}">
   <div id="ach-cat-badge" class="ach-cat-linked" ${settings.catalogSlug?'':'hidden'}><span>🌐 Catálogo vinculado: <b id="ach-cat-badge-txt">${esc(linkedTitle)}</b></span><button type="button" class="icon-btn" id="ach-cat-clear" title="Remover vínculo do catálogo">×</button></div>
   <label>${T("ui.d8ecad83a185")}<select class="inp" name="provider">${providers.map(([value,label])=>`<option value="${value}" ${value===(settings.provider||'auto')?'selected':''}>${label}</option>`).join('')}</select></label>
   <label>${T("ui.aa61b608d026")}<div class="field-in"><input class="inp" name="path" value="${esc(settings.path||'')}" placeholder="${T("ui.ee692c059a88")}"><button class="btn btn-ghost" type="button" id="achievement-pick">${T("ui.7753c119fe72")}</button></div></label>
   <label>${T("ui.33f252fa12b1")}<input class="inp" name="steamAppId" inputmode="numeric" value="${esc(settings.steamAppId||g.metadataSteamAppId||'')}" placeholder="${T("ui.7a5984b0d823")}"></label>
   <label>Código NPWR (PSN / RPCS3)<input class="inp" name="trophySet" value="${esc(settings.trophySet||'')}" placeholder="NPWR01234_00"></label>
   <label>Xbox TitleID (opcional)<input class="inp" name="xboxTitleId" inputmode="numeric" value="${esc(settings.xboxTitleId||'')}" placeholder="Ex.: 1717113201"></label>
   <p class="note">${T("ui.e8205a4d6c71")}</p>
   <div class="dlg-foot"><button class="btn btn-primary">${T("ui.93bf2d32ec33")}</button></div>
 </form></div>`,'achievement-settings');
 const form=$('#achievement-config'),resBox=$('#ach-ext-results'),catBadge=$('#ach-cat-badge'),catTxt=$('#ach-cat-badge-txt');
 const syncCatBadge=(slug,title)=>{
   if(!catBadge)return;
   catBadge.hidden=!slug;
   if(catTxt)catTxt.textContent=title||slug||'';
 };
 $('#ach-cat-clear')?.addEventListener('click',()=>{
   form.elements.catalogSlug.value='';
   form.elements.catalogTitle.value='';
   form.elements.catalogTotal.value='';
   syncCatBadge('','');
 });
 const runExtSearch=async prov=>{
   const loadingMsg=prov==='catalog'
     ?'Buscando no catálogo público PlayStation (sem precisar ter na conta)…'
     :`Buscando seus jogos na ${prov==='psn'?'PlayStation Network':'Xbox Live'}…`;
   resBox.innerHTML=`<p class="muted" style="font-size:.78rem;margin:6px 0 0">${loadingMsg}</p>`;
   try{
     const r=await api('achievement-search-titles',{provider:prov,query:$('#ach-ext-q')?.value||''});
     if(!r.connected){
       resBox.innerHTML=`<p class="note" style="margin:6px 0 0">Conta ${prov==='psn'?'PlayStation':'Xbox'} não conectada. <button type="button" class="ob-link" data-act="account-connect" data-kind="${prov}">Conectar agora</button></p>`;
       return;
     }
     const list=r.items||[];
     if(!list.length){
       resBox.innerHTML=prov==='psn'
         ?`<p class="muted" style="font-size:.78rem;margin:6px 0 0">Nenhum jogo correspondente encontrado no histórico da sua conta. <button type="button" class="ob-link" id="ach-try-catalog">Buscar no Catálogo Público PlayStation (sem precisar ter na conta)</button></p>`
         :'<p class="muted" style="font-size:.78rem;margin:6px 0 0">Nenhum jogo encontrado (tente encurtar ou digitar em inglês).</p>';
       $('#ach-try-catalog')?.addEventListener('click',()=>runExtSearch('catalog'));
       return;
     }
     resBox.innerHTML=list.map((it,idx)=>{
       let sub='';
       if(prov==='catalog'){
         const parts=[it.platinum?`${it.platinum}P`:'',it.gold?`${it.gold}O`:'',it.silver?`${it.silver}Pr`:'',it.bronze?`${it.bronze}B`:''].filter(Boolean).join(' · ');
         sub=[it.platform||'PlayStation',it.region,it.total?`🏆 ${it.total}${parts?` (${parts})`:''}`:'',it.npwr].filter(Boolean).join(' · ');
       }else if(prov==='psn'){
         sub=`${esc(it.platform||'PSN')} · ${esc(it.npwr)} · ${it.earned}/${it.defined}`;
       }else{
         sub=`TitleID ${esc(it.titleId)} · ${it.earned}/${it.total}`;
       }
       return `<button type="button" class="ach-ext-row" data-ext-i="${idx}">${it.icon?`<img src="${esc(it.icon)}" alt="" loading="lazy">`:'<span class="ach-ext-ph">🏆</span>'}<span><b>${esc(it.title)}</b><small>${esc(sub)}</small></span></button>`;
     }).join('');
     for(const b of resBox.querySelectorAll('[data-ext-i]'))b.onclick=()=>{
       const it=list[Number(b.dataset.extI)];if(!it)return;
       form.elements.provider.value=prov;
       if(prov==='catalog'){
         form.elements.catalogSlug.value=it.slug||'';
         form.elements.catalogTitle.value=it.title||'';
         form.elements.catalogTotal.value=it.total?String(it.total):'';
         if(it.npwr)form.elements.trophySet.value=it.npwr;
         syncCatBadge(it.slug,`${it.title} (${it.platform||'PS'})`);
       }else if(prov==='psn'){
         form.elements.trophySet.value=it.npwr;
       }else{
         form.elements.xboxTitleId.value=it.titleId;
       }
       toast(`Selecionado: ${it.title}. Clique em Salvar para aplicar.`);
     };
   }catch(e){resBox.innerHTML=`<p class="note" style="margin:6px 0 0">${esc(e.message)}</p>`;}
 };
 $('#ach-find-catalog').onclick=()=>runExtSearch('catalog');
 $('#ach-find-psn').onclick=()=>runExtSearch('psn');
 $('#ach-find-xbox').onclick=()=>runExtSearch('xbox');
 $('#ach-ext-q').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();runExtSearch('catalog');}};
 $('#achievement-pick').onclick=()=>task(async()=>{const r=await api('pick',{kind:'folder'});if(r.paths[0])form.elements.path.value=r.paths[0];},T("ui.9dfd1f31a273"));
 form.onsubmit=e=>{e.preventDefault();task(async()=>{await api('achievement-settings',{id,provider:form.elements.provider.value,path:form.elements.path.value,steamAppId:form.elements.steamAppId.value,trophySet:form.elements.trophySet.value,xboxTitleId:form.elements.xboxTitleId.value,catalogSlug:form.elements.catalogSlug.value,catalogTitle:form.elements.catalogTitle.value,catalogTotal:Number(form.elements.catalogTotal.value||0)});await reload();openDetail(id);},T("ui.2ef8b4a9297c"));};
}

async function discoverEmulatorDialog(){if(dirty)await saveSettings();const result=await api('emulators-discover',{});await reload();const profiles=Object.entries(result.profiles||{});modal(`<div class="sheet dlg" role="dialog" aria-modal="true"><button class="icon-btn close" data-act="close" aria-label="${T('ui.7b2006fd7af8')}">${I.x}</button><h2>${T('emulators.title')}</h2><p>${T('emulators.help')}</p><div class="emulator-results">${profiles.filter(([,e])=>e.candidates.length).map(([profile,entry])=>`<div class="emulator-result"><b>${esc(emuDisplay(profile,entry.candidates[0]))}</b>${entry.candidates.length>1?`<select class="inp" data-emulator-candidate="${profile}">${entry.candidates.map(exe=>`<option value="${esc(exe)}" ${exe===state.settings.launchers?.[profile]?.exe?'selected':''}>${esc(exe)}</option>`).join('')}</select><button class="btn btn-ghost btn-sm" data-use-emulator="${profile}">${T('emulators.use')}</button>`:`<span class="emu-ok">${I.check}</span>`}</div>`).join('')||`<p class="note">${T('set.noEmus')}</p>`}</div><div class="dlg-foot"><button class="btn btn-ghost" data-act="emu-add">${I.plus}${T('set.emuAdd')}</button><button class="btn btn-primary" data-act="close">${T('ui.13e7b0545de4')}</button></div></div>`,'emulators');for(const button of $$('[data-use-emulator]'))button.onclick=()=>task(async()=>{const profile=button.dataset.useEmulator,select=$$('[data-emulator-candidate]').find(s=>s.dataset.emulatorCandidate===profile);await api('emulator-select',{profile,exe:select.value});await reload();toast(T('emulators.applied'));},T('emulators.searching'));for(const button of $$('[data-pick-emulator]'))button.onclick=()=>task(async()=>{const picked=await api('pick',{kind:'launcher'});if(!picked.paths[0])return;await api('emulator-select',{profile:button.dataset.pickEmulator,exe:picked.paths[0]});await reload();toast(T('emulators.applied'));},T('emulators.choose'));}
async function backgroundJobsDialog(){const result=await api('jobs');modal(`<div class="sheet dlg" role="dialog" aria-modal="true"><button class="icon-btn close" data-act="close" aria-label="${T('ui.7b2006fd7af8')}">${I.x}</button><h2>${T('jobs.title')}</h2>${result.jobs.length?`<div class="job-list">${result.jobs.slice().reverse().map(job=>`<div class="job-row"><div><b>${esc(T('jobs.'+job.type))}</b><small>${esc(T('jobs.'+job.status))}</small>${job.error?`<p class="note">${esc(TX(job.error))}</p>`:''}</div>${job.status==='failed'?`<button class="btn btn-ghost btn-sm" data-retry-job="${job.id}">${T('jobs.retry')}</button>`:''}</div>`).join('')}</div>`:`<p>${T('jobs.empty')}</p>`}</div>`,'jobs');for(const button of $$('[data-retry-job]'))button.onclick=()=>task(async()=>{await api('job-retry',{id:button.dataset.retryJob});await backgroundJobsDialog();},T('jobs.title'));}
async function repairDialog(){const result=await api('repair-check',{}),list=result.games.filter(g=>g.problems.some(p=>['FILE_MISSING','EMULATOR_MISSING','NEEDS_REVIEW'].includes(p)));modal(`<div class="sheet dlg" role="dialog" aria-modal="true"><button class="icon-btn close" data-act="close" aria-label="${T('ui.7b2006fd7af8')}">${I.x}</button><h2>${T('repair.title')}</h2>${list.length?list.map(g=>`<div class="job-row"><div><b>${esc(g.title)}</b><p class="note">${g.problems.filter(p=>['FILE_MISSING','EMULATOR_MISSING','NEEDS_REVIEW'].includes(p)).map(p=>esc(T('status.'+p))).join(' · ')}</p></div><button class="btn btn-ghost btn-sm" data-act="open" data-id="${g.id}">${T('ui.5360be17fec9')}</button></div>`).join(''):`<p>${T('repair.ok')}</p>`}<div class="dlg-foot"><button class="btn btn-ghost" data-act="emulators-discover">${T('emulators.discover')}</button></div></div>`,'repair');}

let playtimePolling=false;
const playtimeTimer=globalThis.setInterval?.(async()=>{if(playtimePolling||working||!document.querySelector('[data-detail-playtime]'))return;const id=UI.modalKey?.startsWith('detail:')?UI.modalKey.slice(7):(UI.view==='game'?UI.gameId:null);if(!id)return;playtimePolling=true;try{const value=await api('playtime?id='+encodeURIComponent(id));const game=G(id);if(game)game.playtime=value;if(UI.modalKey==='detail:'+id||(UI.view==='game'&&UI.gameId===id)){const target=document.querySelector('[data-detail-playtime]');if(target)target.textContent=fmtPlaytime(value.seconds);}}catch{}finally{playtimePolling=false;}},15000);
document.addEventListener('error',e=>{if(e.target?.matches?.('.nd-hero img,.guess-card img,.sa-item img,.rv-res-img img'))e.target.style.visibility='hidden';else if(e.target?.matches?.('.acc-mark img'))e.target.closest('.acc-mark').classList.add('no-img');else if(e.target?.matches?.('.emu-ic img'))e.target.remove();},true);document.addEventListener('load',e=>{if(e.target?.matches?.('.acc-mark img'))e.target.closest('.acc-mark').classList.add('has-img');else if(e.target?.matches?.('.emu-ic img'))e.target.closest('.emu-ic').classList.add('has-img');},true);
const promoTimer=globalThis.setInterval?.(()=>{if(UI.view!=='library'||UI.modalKey||document.hidden||$('.promo:hover'))return;showPromo((UI.promo||0)+1);},8000);
// Arrastar e soltar ROMs, ISOs e .exe na janela adiciona os jogos (programa desktop).
const GAME_EXT=/\.(exe|lnk|iso|cso|pbp|chd|cue|bin|m3u|gcm|rvz|wbfs|ciso|nes|sfc|smc|gb|gbc|gba|nds|3ds|z64|n64|v64|gen|md|sms|gg|wud|wux|wua|rpx|xex|cci|zip|7z|xci|nsp|nsz|xcz|xiso|cia|cxi|3dsx|gdi|cdi|pce|a26|a78|lnx|ws|wsc|ngp|ngc|smd|32x|sg|dsk|vpk|rom)$/i;
let dragDepth=0;const dropHint=on=>{document.body.dataset.drop=T('drop.hint');document.body.classList.toggle('dropping',on);};
document.addEventListener('dragenter',e=>{if(!e.dataTransfer?.types?.includes('Files'))return;e.preventDefault();dragDepth++;if(!UI.modalKey&&!UI.ob)dropHint(true);});
document.addEventListener('dragleave',()=>{if(--dragDepth<=0){dragDepth=0;dropHint(false);}});
document.addEventListener('dragover',e=>{if(e.dataTransfer?.types?.includes('Files'))e.preventDefault();});
document.addEventListener('drop',e=>{e.preventDefault();dragDepth=0;dropHint(false);if(working||UI.modalKey||UI.ob)return;const files=[...(e.dataTransfer?.files||[])],bridge=globalThis.taigaDesktop;if(!files.length)return;if(!bridge?.pathForFile){toast(T('drop.desktopOnly'),true);return;}const paths=files.map(f=>bridge.pathForFile(f)).filter(Boolean),ok=paths.filter(p=>GAME_EXT.test(p)||!/\.[a-z0-9]{1,5}$/i.test(p));if(!ok.length){toast(T('drop.none'),true);return;}if(UI.view!=='library'){UI.view='library';render();}task(()=>importGames('game',ok),T('drop.adding',{count:ok.length}));});

// Drag & Drop interno da Tier List Interativa
function clearTierDragMarks(){
  for(const el of $$('.cd-tl-drop.is-over'))el.classList.remove('is-over');
  for(const el of $$('.cd-tl-tile.is-before,.cd-tl-tile.is-after'))el.classList.remove('is-before','is-after');
}
document.addEventListener('dragstart',e=>{
  const tile=e.target?.closest?.('.cd-tl-tile');
  if(!tile||UI.view!=='reviews'||UI.reviewsTab!=='tierlist'||!UI.tl)return;
  const key=tile.dataset.tlKey||'';
  if(!key)return;
  UI.tl.dragKey=key;
  tile.classList.add('is-dragging');
  if(e.dataTransfer){e.dataTransfer.effectAllowed='move';try{e.dataTransfer.setData('text/plain',key);}catch{}}
});
document.addEventListener('dragover',e=>{
  if(UI.view!=='reviews'||UI.reviewsTab!=='tierlist'||!UI.tl?.dragKey)return;
  const drop=e.target?.closest?.('.cd-tl-drop');
  if(!drop)return;
  e.preventDefault();
  if(e.dataTransfer)e.dataTransfer.dropEffect='move';
  for(const el of $$('.cd-tl-drop.is-over'))if(el!==drop)el.classList.remove('is-over');
  drop.classList.add('is-over');
  for(const el of $$('.cd-tl-tile.is-before,.cd-tl-tile.is-after'))el.classList.remove('is-before','is-after');
  const overTile=e.target?.closest?.('.cd-tl-tile');
  if(overTile&&drop.contains(overTile)&&overTile.dataset.tlKey!==UI.tl.dragKey){
    const rect=overTile.getBoundingClientRect();
    overTile.classList.add(e.clientX<rect.left+rect.width/2?'is-before':'is-after');
  }
});
document.addEventListener('dragleave',e=>{
  if(!UI.tl?.dragKey)return;
  const drop=e.target?.closest?.('.cd-tl-drop');
  if(drop&&(!e.relatedTarget||!drop.contains(e.relatedTarget)))drop.classList.remove('is-over');
});
document.addEventListener('drop',e=>{
  if(UI.view!=='reviews'||UI.reviewsTab!=='tierlist'||!UI.tl?.dragKey)return;
  const drop=e.target?.closest?.('.cd-tl-drop');
  const key=UI.tl.dragKey||(e.dataTransfer?e.dataTransfer.getData('text/plain'):'');
  UI.tl.dragKey='';
  clearTierDragMarks();
  for(const el of $$('.cd-tl-tile.is-dragging'))el.classList.remove('is-dragging');
  if(!drop||!key)return;
  e.preventDefault();
  e.stopPropagation();
  const target=drop.dataset.tlDrop==='pool'?-1:Number(drop.dataset.tlDrop);
  let refKey=null,after=false;
  const overTile=e.target?.closest?.('.cd-tl-tile');
  if(overTile&&drop.contains(overTile)&&overTile.dataset.tlKey&&overTile.dataset.tlKey!==key){
    const rect=overTile.getBoundingClientRect();
    refKey=overTile.dataset.tlKey;
    after=e.clientX>=rect.left+rect.width/2;
  }
  tierMoveItem(key,Number.isInteger(target)?target:-1,refKey,after);
});
document.addEventListener('dragend',()=>{
  if(UI.tl)UI.tl.dragKey='';
  clearTierDragMarks();
  for(const el of $$('.cd-tl-tile.is-dragging'))el.classList.remove('is-dragging');
});
window.addEventListener('pagehide',()=>globalThis.clearInterval?.(playtimeTimer));

let libraryPolling=false,lastLibraryCheck='',lastDataVersion=0;
// Capas, descrições e AppIDs chegam em segundo plano depois da importação: quando os dados mudam no servidor,
// a tela é atualizada sozinha (antes só aparecia ao abrir "Editar dados").
const libraryTimer=globalThis.setInterval?.(async()=>{if(libraryPolling||working||dirty||UI.modalKey||UI.ob||UI.languagePicker||document.hidden)return;libraryPolling=true;try{const result=await api('library-status'),scan=result.scanStatus;
 if(result.dataVersion&&lastDataVersion&&result.dataVersion!==lastDataVersion){const typing=document.activeElement&&/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName);if(!typing&&!UI.modalKey&&!dirty){await reload();render();}}if(result.dataVersion)lastDataVersion=result.dataVersion;{const u=result.update||null,was=JSON.stringify(UI.update||null);UI.update=u;if(JSON.stringify(u)!==was&&UI.view==='library'&&!UI.modalKey)render();if(u&&!u.downloading&&!UI.updatePrompted&&!UI.ob&&!UI.languagePicker&&!UI.modalKey){UI.updatePrompted=true;updateDialog();}}if(state.settings&&!!result.steamNeedsRestart!==!!state.settings.steamNeedsRestart){state.settings.steamNeedsRestart=!!result.steamNeedsRestart;if(!UI.modalKey)render();}if(scan?.at&&scan.at!==lastLibraryCheck){lastLibraryCheck=scan.at;UI.newCandidates=scan.newCandidates||0;UI.scanErrors=scan.errors||[];if(UI.view==='library')render();}}catch{}finally{libraryPolling=false;}},2500);
window.addEventListener('pagehide',()=>{globalThis.clearInterval?.(libraryTimer);});

// Jogos de PC sem certeza de qual é o jogo na Steam: escolha rápida aqui, logo depois de adicionar (a Steam não pergunta nada).
// Relatar um problema: descrição + registros técnicos (sem senhas), salvo em Downloads; com o repositório
// configurado, abre o relato no GitHub já preenchido.
function bugDialog(){modal(`<div class="sheet dlg bug-dlg" role="dialog" aria-modal="true" aria-label="${T('bug.title')}"><button class="icon-btn close" data-act="close" aria-label="${T('ui.7b2006fd7af8')}">${I.x}</button><h2>${T('bug.title')}</h2><p>${T('bug.lead')}</p><label class="bug-l"><span>${T('bug.what')}</span><textarea class="inp" id="bug-text" rows="5" maxlength="4000" placeholder="${esc(T('bug.placeholder'))}"></textarea></label><label class="check-row"><input type="checkbox" id="bug-logs" checked><span>${T('bug.logs')}</span></label><div class="dlg-foot"><button class="btn btn-ghost" data-act="close">${T('ui.c111e0ab9ddb')}</button><button class="btn btn-primary" id="bug-ok">${T('bug.make')}</button></div></div>`,'bug');$('#bug-text')?.focus();
 $('#bug-ok').onclick=()=>task(async()=>{const r=await api('bug-report',{text:$('#bug-text').value,logs:$('#bug-logs').checked});closeModal(true);
  modal(`<div class="sheet dlg bug-dlg" role="dialog" aria-modal="true" aria-label="${T('bug.readyTitle')}"><button class="icon-btn close" data-act="close" aria-label="${T('ui.7b2006fd7af8')}">${I.x}</button><h2>${T('bug.readyTitle')}</h2><p>${r.fileName?T('bug.saved',{file:`<b>${esc(r.fileName)}</b>`}):T('bug.notSaved')}</p><p class="muted">${r.issueUrl?T('bug.sendGithub'):LINKS.discord?T('bug.sendDiscord'):T('bug.sendOther')}</p><div class="dlg-foot"><button class="btn btn-ghost" data-act="sup-copy" data-text="${esc(r.text)}">${T('bug.copy')}</button>${r.issueUrl?`<a class="btn btn-primary" href="${esc(r.issueUrl)}" target="_blank" rel="noreferrer">${T('bug.github')}</a>`:LINKS.discord?`<a class="btn btn-primary" href="${esc(LINKS.discord)}" target="_blank" rel="noreferrer">${T('promo.dBtn')}</a>`:`<button class="btn btn-primary" data-act="close">${T('ui.13e7b0545de4')}</button>`}</div></div>`,'bug');},T('bug.title'));}
async function steamConfirmDialog(ids){
 const games=ids.map(G).filter(g=>g&&!g.native&&['pc','store','custom'].includes(g.profile)&&!g.steamAppId&&!g.steamLinkDisabled&&!g.consolePort);if(!games.length)return;
 progress(T('steamConfirm.loading'));const found=[];for(const g of games){try{found.push([g,(await api('steam-link-detect',{id:g.id})).candidates||[]]);}catch{found.push([g,[]]);}}$('#operation').hidden=true;
 return new Promise(resolve=>{
  modal(`<div class="sheet dlg steam-confirm" role="dialog" aria-modal="true" aria-label="${T('steamConfirm.title')}"><button class="icon-btn close" data-act="close" aria-label="${T("ui.7b2006fd7af8")}">${I.x}</button><h2>${T('steamConfirm.title')}</h2><p>${T('steamConfirm.help')}</p><div class="sc-list">${found.map(([g,c],i)=>`<div class="sc-row"><span class="sc-cv">${art(g,'cover')}</span><span class="sc-t"><b>${esc(g.title)}</b><select class="inp" data-sc="${i}"><option value="" ${!c.length||c[0].confidence<.6?'selected':''}>${T('steamLink.notOnSteam')}</option>${c.map((x,j)=>`<option value="${x.appId}" ${j===0&&x.confidence>=.6?'selected':''}>${esc(x.name)} · ${x.appId}</option>`).join('')}</select></span></div>`).join('')}</div><div class="dlg-foot"><button class="btn btn-ghost" data-act="close">${T('steamConfirm.later')}</button><button class="btn btn-primary" id="sc-ok">${T('steamConfirm.ok')}</button></div></div>`,'steam-confirm');
  const done=()=>{resolve();};
  $('#sc-ok').onclick=()=>task(async()=>{for(const sel of $$('[data-sc]')){const g=found[Number(sel.dataset.sc)][0];if(sel.value)await api('steam-link',{id:g.id,appId:sel.value});else await api('steam-unlink',{id:g.id});}await reload();closeModal(true);toast(T('steamConfirm.saved'));done();},T('steamConfirm.title'));
  const obs=new MutationObserver(()=>{if(!document.querySelector('.steam-confirm')){obs.disconnect();done();}});obs.observe($('#layer'),{childList:true,subtree:true});
 });
}
function steamLinkDialog(id){const game=G(id);if(!game)return;modal(`<div class="sheet dlg" role="dialog" aria-modal="true"><button class="icon-btn close" data-act="close" aria-label="${T('ui.7b2006fd7af8')}">${I.x}</button><h2>${T('steamLink.title')}</h2><p>${T('steamLink.help')}</p>${!['pc','custom','store'].includes(game.profile)?`<p class="note">${T('steamLink.emulator')}</p>`:''}${game.steamLink?`<p>${esc(T('steamLink.current',{name:game.steamLink.name,id:game.steamLink.appId}))}</p><div class="field-in"><button class="btn btn-ghost" id="steam-link-refresh">${T('steamLink.refresh')}</button><button class="btn btn-ghost" id="steam-link-remove">${T('steamLink.remove')}</button></div>`:''}<form id="steam-link-form"><label>${T('steamLink.search')}<div class="field-in"><input class="inp" name="query" value="${esc(game.title)}" maxlength="160" required><button class="btn btn-primary">${I.search}${T('steamLink.search')}</button></div></label></form><div id="steam-link-detected" aria-live="polite"><p class="note">${T('steamLink.detecting')}</p></div><div id="steam-link-results" class="steam-link-results" aria-live="polite"></div>${!game.steamLink?`<div class="dlg-foot"><button type="button" class="btn btn-ghost" id="steam-link-none">${T('steamLink.notOnSteam')}</button></div>`:''}</div>`,'steam-link');$('#steam-link-none')?.addEventListener('click',()=>task(async()=>{await api('steam-unlink',{id});await reload();closeModal(true);openDetail(id);},T('steamLink.title')));const apply=appId=>task(async()=>{const result=await api('steam-link',{id,appId});await reload();openDetail(id);toast(T('steamLink.saved'));},T('steamLink.title'));if(game.steamLink){$('#steam-link-refresh').onclick=()=>apply(game.steamLink.appId);$('#steam-link-remove').onclick=()=>task(async()=>{await api('steam-unlink',{id});await reload();steamLinkDialog(id);},T('steamLink.title'));}const reason={evidence:T('steamLink.evidence'),name:T('steamLink.sameName'),similar:T('steamLink.similar')};api('steam-link-detect',{id}).then(r=>{const box=$('#steam-link-detected');if(!box)return;box.innerHTML=r.candidates.length?`<h4 class="id-group">${T('steamLink.detected')}</h4><div class="steam-link-results">${r.candidates.map(c=>`<div class="steam-link-result"><img class="steam-link-cover" src="${esc(c.image)}" alt="" loading="lazy" referrerpolicy="no-referrer"><div><b>${esc(c.name)}</b><small>AppID ${c.appId} · ${esc(reason[c.reason]||'')} · ${T('steamLink.confidence',{percent:Math.round(c.confidence*100)})}</small></div><button class="btn ${c.confidence>=.95?'btn-primary':'btn-ghost'}" data-steam-detected="${c.appId}">${T('steamLink.apply')}</button></div>`).join('')}</div>`:'';for(const button of $$('[data-steam-detected]'))button.onclick=()=>apply(Number(button.dataset.steamDetected));}).catch(()=>{const box=$('#steam-link-detected');if(box)box.innerHTML='';});
 $('#steam-link-form').onsubmit=e=>{e.preventDefault();const query=e.target.elements.query.value;task(async()=>{const result=await api('steam-link-search',{query});$('#steam-link-results').innerHTML=result.items.length?result.items.map(item=>`<div class="steam-link-result"><img class="steam-link-cover" src="https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/${Number(item.appId)}/header.jpg" alt="" loading="lazy" referrerpolicy="no-referrer"><div><b>${esc(item.name)}</b><small>AppID ${item.appId}</small></div><button class="btn btn-ghost" data-steam-match="${item.appId}">${T('steamLink.apply')}</button></div>`).join(''):`<p class="note">${T('steamLink.empty')}</p>`;for(const button of $$('[data-steam-match]'))button.onclick=()=>apply(Number(button.dataset.steamMatch));},T('steamLink.search'));};}


/* ========== AGUIAR HUB: ESTATÍSTICAS, REVIEWS, BACKUPS, ROLETA, CTRL+K E GAMEPAD ========== */
const RV_LABELS={playing:'🎮 Jogando',finished:'🏁 Finalizado',completed:'🏆 100%',nostalgia:'🕰️ Clássico',backlog:'📚 Backlog',dropped:'✖ Dropado'};

function normExtTitle(s){return String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[™®©:]/g,'').replace(/[^a-z0-9]+/g,'');}
async function loadExternalPlaytime(force=false){
  if(UI._extLoading)return;
  if(!force&&UI._extPlaytime)return;
  UI._extLoading=true;
  if(force&&UI.view==='stats')render();
  try{
    UI._extPlaytime=await api('external-playtime'+(force?'?force=1':''));
  }catch(e){
    if(force)toast(e.message,true);
  }finally{
    UI._extLoading=false;
    if(UI.view==='stats')render();
  }
}

function buildStatsEntries(source='all'){
  const ext=UI._extPlaytime||{};
  const allGames=collection();
  const toCinderEntry=g=>({
    id:g.id,isCinder:true,rawGame:g,source:'cinder',
    sourceKind:g.store?.name==='xbox'?'xbox':(g.store?.name==='epic'?'epic':'cinder'),
    sourceLabel:g.store?.name==='xbox'?'Xbox PC':(gamePlat(g)||'PC'),
    title:g.title,
    appId:Number(g.steamAppId||g.steamLink?.appId||(!g.native?0:g.appId)||0)||0,
    pfn:String(g.store?.pfn||'').toLowerCase(),
    seconds:Number(g.playtime?.seconds||0),
    lastPlayed:g.playtime?.lastPlayed||null,
    rating:g.userReview?.rating||0,
    status:g.userReview?.status||'',
    achievements:g.cachedAchievements||null,
    coverSrc:g.art?.cover?artURL(g.art.cover,true):'',
    coverFullSrc:g.art?.cover?artURL(g.art.cover):'',
    heroSrc:(g.art?.hero||g.art?.wide||g.art?.cover)?artURL(g.art.hero||g.art.wide||g.art.cover,'hero'):'',
  });
  const toExtEntry=it=>({
    id:it.id,isCinder:false,rawGame:null,source:it.source,
    sourceKind:it.source,
    sourceLabel:it.sourceLabel||(it.source==='steam'?'Steam':'Xbox PC'),
    title:it.title,
    appId:Number(it.appId||0)||0,
    pfn:String(it.pfn||'').toLowerCase(),
    seconds:Number(it.seconds||0),
    lastPlayed:it.lastPlayed||null,
    rating:0,status:'',
    achievements:it.achievements||null,
    coverSrc:it.coverUrl||'',coverFullSrc:it.coverUrl||'',heroSrc:it.heroUrl||it.coverUrl||'',
  });

  if(source==='cinder'){
    const filtered=UI.statsPlat?allGames.filter(g=>(gamePlat(g)||'PC')===UI.statsPlat):allGames;
    const entries=filtered.map(toCinderEntry);
    const totalSeconds=entries.reduce((s,e)=>s+e.seconds,0);
    return {entries,totalSeconds,totalGamesCount:entries.length,tailSteamSeconds:0};
  }
  if(source==='steam'){
    const raw=(ext.steam?.items||[]).map(toExtEntry);
    return {entries:raw,totalSeconds:Number(ext.steam?.totalSeconds||raw.reduce((s,e)=>s+e.seconds,0)),totalGamesCount:Number(ext.steam?.totalGames||raw.length),tailSteamSeconds:0};
  }
  if(source==='xbox'){
    const map=new Map(),byKey=new Map();
    const put=(e)=>{
      const keys=[e.pfn?'xbox:'+e.pfn:'',normExtTitle(e.title)?'t:'+normExtTitle(e.title):''].filter(Boolean);
      const hit=keys.map(k=>byKey.get(k)).find(Boolean);
      if(hit){
        if(e.seconds>hit.seconds){
          hit.seconds=e.seconds;
          if(hit.seconds>0&&(e.source==='steam'||e.source==='xbox')){
            hit.sourceKind=e.sourceKind;
            hit.sourceLabel=e.sourceLabel;
          }
        }
        if(e.lastPlayed&&(!hit.lastPlayed||new Date(e.lastPlayed)>new Date(hit.lastPlayed)))hit.lastPlayed=e.lastPlayed;
        if(!hit.coverSrc&&e.coverSrc){hit.coverSrc=e.coverSrc;hit.coverFullSrc=e.coverFullSrc;}
        if(!hit.heroSrc&&e.heroSrc)hit.heroSrc=e.heroSrc;
        if((e.achievements?.total||0)>(hit.achievements?.total||0))hit.achievements=e.achievements;
        return;
      }
      map.set(e.id,e);
      keys.forEach(k=>byKey.set(k,e));
    };
    allGames.filter(g=>g.store?.name==='xbox').forEach(g=>put(toCinderEntry(g)));
    (ext.xbox?.items||[]).forEach(it=>put(toExtEntry(it)));
    const entries=[...map.values()];
    return {entries,totalSeconds:entries.reduce((s,e)=>s+e.seconds,0),totalGamesCount:Math.max(entries.length,Number(ext.xbox?.totalGames||0)),tailSteamSeconds:0};
  }

  // Modo 'all': tudo unificado sem duplicar
  const unified=[],byKey=new Map();
  const addUnified=(e)=>{
    const keys=[e.appId?'app:'+e.appId:'',e.pfn?'xbox:'+e.pfn:'',normExtTitle(e.title)?'t:'+normExtTitle(e.title):''].filter(Boolean);
    const hit=keys.map(k=>byKey.get(k)).find(Boolean);
    if(hit){
      if(e.seconds>hit.seconds){
        hit.seconds=e.seconds;
        if(e.source==='steam'||e.source==='xbox'){
          hit.sourceKind=e.sourceKind;
          hit.sourceLabel=e.sourceLabel;
        }
      }
      if(e.lastPlayed&&(!hit.lastPlayed||new Date(e.lastPlayed)>new Date(hit.lastPlayed)))hit.lastPlayed=e.lastPlayed;
      if(!hit.coverSrc&&e.coverSrc){hit.coverSrc=e.coverSrc;hit.coverFullSrc=e.coverFullSrc;}
      if(!hit.heroSrc&&e.heroSrc)hit.heroSrc=e.heroSrc;
      if((e.achievements?.total||0)>(hit.achievements?.total||0))hit.achievements=e.achievements;
      return true;
    }
    unified.push(e);
    keys.forEach(k=>byKey.set(k,e));
    return false;
  };
  allGames.forEach(g=>addUnified(toCinderEntry(g)));
  let topSteamSum=0;
  for(const it of (ext.steam?.items||[])){
    topSteamSum+=Number(it.seconds||0);
    addUnified(toExtEntry(it));
  }
  for(const it of (ext.xbox?.items||[]))addUnified(toExtEntry(it));
  const tailSteamSeconds=Math.max(0,Number(ext.steam?.totalSeconds||0)-topSteamSum);
  const totalSeconds=unified.reduce((s,e)=>s+e.seconds,0)+tailSteamSeconds;
  const totalGamesCount=unified.length+Math.max(0,Number(ext.steam?.totalGames||0)-(ext.steam?.items?.length||0));
  return {entries:unified,totalSeconds,totalGamesCount,tailSteamSeconds};
}

function loadAnnualGoal(y=new Date().getFullYear()){try{const v=Number(localStorage.getItem('cd-annual-goal-'+y));return Number.isFinite(v)&&v>=1&&v<=500?Math.round(v):12;}catch{return 12;}}
function statsView(){
  const allGames=collection();
  const accounts=state.settings?.accounts||[],active=accounts.find(a=>a.id===state.settings?.account);
  const prof=typeof getGamerProfile==='function'?getGamerProfile():{};
  const userName=prof.displayName||active?.name||'Jogador';
  const avSrc=prof.avatarArt?artURL(prof.avatarArt):(active?.avatar||'');
  const avatar=avSrc?`<img src="${esc(avSrc)}" alt="">`:esc((userName||'C').slice(0,1).toUpperCase());

  const ext=UI._extPlaytime;
  const src=UI.statsSource||'all';
  const built=buildStatsEntries(src);
  const entries=built.entries;

  const allPlatCnt=new Map();
  for(const g of allGames){const k=gamePlat(g)||'PC';allPlatCnt.set(k,(allPlatCnt.get(k)||0)+1);}
  const topFilterPlats=[...allPlatCnt.entries()].sort((a,b)=>b[1]-a[1]).slice(0,6);
  if(UI.statsPlat&&!allPlatCnt.has(UI.statsPlat))UI.statsPlat='';
  const games=UI.statsPlat&&src==='cinder'?allGames.filter(g=>(gamePlat(g)||'PC')===UI.statsPlat):allGames;

  const totalSec=built.totalSeconds;
  const totalHrsNum=totalSec/3600;
  const totalHrs=totalHrsNum.toFixed(1);
  const playedEntries=entries.filter(e=>e.seconds>0);
  const playedCount=src==='steam'&&ext?.steam?.playedGames?ext.steam.playedGames:(src==='all'&&ext?.steam?.playedGames?playedEntries.length+Math.max(0,ext.steam.playedGames-(ext.steam.items||[]).filter(x=>x.seconds>0).length):playedEntries.length);
  const inSteam=games.filter(g=>g.inSteam&&!g.syncNeeded).length;
  const rated=games.filter(g=>(g.userReview?.rating||0)>0);
  const finished=games.filter(g=>['finished','completed'].includes(g.userReview?.status));
  const completed=games.filter(g=>g.userReview?.status==='completed');
  const avgRating=rated.length?(rated.reduce((s,g)=>s+g.userReview.rating,0)/rated.length).toFixed(1):'-';
  const avgPerPlayed=playedCount?(totalHrsNum/playedCount).toFixed(1):'0.0';

  const curYear=new Date().getFullYear();
  const goalTarget=loadAnnualGoal(curYear);
  const finYear=finished.filter(g=>!g.userReview?.updatedAt||String(g.userReview.updatedAt).startsWith(String(curYear))).sort((a,b)=>String(b.userReview?.updatedAt||'').localeCompare(String(a.userReview?.updatedAt||'')));
  const goalPct=Math.min(100,Math.round((finYear.length/Math.max(1,goalTarget))*100));
  const explicitBacklog=games.filter(g=>g.userReview?.status==='backlog'&&!g.notInstalled&&g.available!==false);
  const backlogPool=(explicitBacklog.length?explicitBacklog:games.filter(g=>!g.notInstalled&&g.available!==false&&!(g.playtime?.seconds>0)&&g.art?.cover)).slice(0,5);

  const rank=totalHrsNum>=500||finished.length>=25?'🏆 Lenda da Coleção':totalHrsNum>=150||finished.length>=10?'🔥 Mestre Gamer':totalHrsNum>=40||finished.length>=3?'⚡ Veterano':totalHrsNum>=5||playedCount>=2?'🧭 Explorador':'✨ Iniciante';

  // Conquistas agregadas + mais próximos de 100%
  let totalAch=0,totalUnlocked=0,perfectAch=0;
  const near100=[];
  for(const e of (src==='all'||src==='xbox'?entries:games.map(g=>({isCinder:true,rawGame:g,achievements:g.cachedAchievements,title:g.title})))){
    const ca=e.achievements;
    if(!ca||!(ca.total>0))continue;
    totalAch+=ca.total;
    totalUnlocked+=ca.unlocked||0;
    if((ca.unlocked||0)>=ca.total)perfectAch++;
    else if((ca.unlocked||0)>0&&e.isCinder&&e.rawGame)near100.push({g:e.rawGame,u:ca.unlocked,t:ca.total,pct:Math.round((ca.unlocked/ca.total)*100)});
  }
  near100.sort((a,b)=>b.pct-a.pct||b.u-a.u);
  const achPct=totalAch?Math.round((totalUnlocked/totalAch)*100):0;

  // Distribuição por status
  const statusDefs=[
    ['playing','Jogando','#3B82F6'],
    ['finished','Finalizados','#22C55E'],
    ['completed','100% / Platinados','#F59E0B'],
    ['backlog','Backlog','#A855F7'],
    ['dropped','Dropados','#EF4444'],
    ['','Sem status','#64748B'],
  ];
  const stCounts=statusDefs.map(([k,label,color])=>({
    k,label,color,
    count:games.filter(g=>(g.userReview?.status||'')===k).length
  })).filter(x=>x.count>0);

  // Distribuição por plataforma (contagem + horas)
  const platMap=new Map(),platSecMap=new Map();
  for(const e of entries){
    const k=e.sourceLabel||'PC';
    platMap.set(k,(platMap.get(k)||0)+1);
    platSecMap.set(k,(platSecMap.get(k)||0)+e.seconds);
  }
  const plats=[...platMap.entries()].sort((a,b)=>b[1]-a[1]);
  const topPlats=plats.slice(0,5);
  const otherCount=plats.slice(5).reduce((s,[,n])=>s+n,0);
  if(otherCount)topPlats.push(['Outros',otherCount]);
  const palette=['#2D6BFF','#22C55E','#F59E0B','#A855F7','#EC4899','#64748B'];
  const C=2*Math.PI*44;
  let offset=0;
  const donutSegs=topPlats.map(([label,count],i)=>{
    const frac=entries.length?count/entries.length:0;
    const len=Math.max(2,frac*C);
    const seg=`<circle cx="60" cy="60" r="44" fill="none" stroke="${palette[i%palette.length]}" stroke-width="16" stroke-dasharray="${len.toFixed(1)} ${C.toFixed(1)}" stroke-dashoffset="${(-offset).toFixed(1)}" transform="rotate(-90 60 60)"/>`;
    offset+=len+1.5;
    return {label,count,color:palette[i%palette.length],seg};
  });
  const topPlatHours=[...platSecMap.entries()].filter(([,s])=>s>0).sort((a,b)=>b[1]-a[1]).slice(0,4);

  // Top 5 / Top 10 mais jogados + Último jogo jogado para o banner
  const lpTs=e=>{const v=e.lastPlayed;const t=v?new Date(v).getTime():0;return Number.isFinite(t)?t:0;};
  const recentPlayed=[...playedEntries].sort((a,b)=>lpTs(b)-lpTs(a)||b.seconds-a.seconds);
  const sortedPlayed=[...playedEntries].sort((a,b)=>b.seconds-a.seconds);
  const topLimit=UI.statsTopAll?10:5;
  const topPlayed=sortedPlayed.slice(0,topLimit);
  const maxSec=Math.max(1,topPlayed[0]?.seconds||1);
  const heroEntry=recentPlayed.find(e=>e.heroSrc||e.coverSrc)||sortedPlayed.find(e=>e.heroSrc||e.coverSrc)||entries.find(e=>e.heroSrc||e.coverSrc)||null;

  // Reviews recentes / jogos avaliados
  const reviewed=[...games].filter(g=>g.userReview&&(g.userReview.rating||g.userReview.status||g.userReview.notes)).sort((a,b)=>String(b.userReview?.updatedAt||'').localeCompare(String(a.userReview?.updatedAt||'')));

  const steamHint=ext?.steam?.available?` (${ext.steam.playedGames})`:(UI._extLoading?' (…)':'');
  const xboxHint=ext?.xbox?.connected?` (${ext.xbox.totalGames})`:(ext?' (Desconectado)':(UI._extLoading?' (…)':''));
  const srcSub={all:'unificados (Cinder + Steam + Xbox PC)',cinder:UI.statsPlat?`em ${UI.statsPlat}`:'na coleção Cinder',steam:'na sua conta Steam',xbox:'na sua conta Xbox PC'}[src]||'';

  const heroBgSrc=prof.bannerArt?artURL(prof.bannerArt,'hero'):(heroEntry?(heroEntry.heroSrc||heroEntry.coverSrc):'');
  const top5Favs=Array.isArray(prof.favorites)?prof.favorites.slice(0,5):[];
  const top5Slots=Array.from({length:5},(_,i)=>{
    const fav=top5Favs[i];
    const rankLbl=i===0?'👑 #1':`#${i+1}`;
    const rankCls=`r${i+1}`;
    if(!fav){
      return `<button type="button" class="cd-stats-t5-slot is-empty${i===0?' is-top1':''}" data-act="prof-fav-pick" data-i="${i}" title="Escolher jogo favorito #${i+1}">
        <span class="cd-stats-t5-rank ${rankCls}">${rankLbl}</span>
        <span class="cd-stats-t5-plus">${I.plus}</span>
        <span class="cd-stats-t5-empty-lbl">Escolher #${i+1}</span>
      </button>`;
    }
    const cov=typeof favCoverSrc==='function'?favCoverSrc(fav):'';
    const lg=fav.kind==='library'&&fav.refId?G(fav.refId):null;
    const extRv=fav.kind==='external'&&fav.refId?S.reviews.find(r=>r.id===fav.refId):null;
    const ratingVal=lg?.userReview?.rating||extRv?.rating||0;
    const subParts=[];
    if(ratingVal>0)subParts.push(`★ ${fmtRating(ratingVal)}`);
    if(fav.year)subParts.push(fav.year);
    else if(fav.platform||lg)subParts.push(fav.platform||gamePlat(lg));
    const subLine=subParts.join(' · ');
    return `<div class="cd-stats-t5-slot${i===0?' is-top1':''}">
      <button type="button" class="cd-stats-t5-hit" data-act="prof-fav-open" data-i="${i}" title="${esc(fav.title)}">
        ${cov?`<img src="${esc(cov)}" alt="${esc(fav.title)}" loading="lazy">`:`<div class="cd-stats-t5-fb"><span>${esc(fav.title)}</span></div>`}
        <div class="cd-stats-t5-shade"></div>
        <span class="cd-stats-t5-rank ${rankCls}">${rankLbl}</span>
        <div class="cd-stats-t5-meta">
          <b>${esc(fav.title)}</b>
          ${subLine?`<small>${esc(subLine)}</small>`:''}
        </div>
      </button>
      <button type="button" class="cd-stats-t5-ed" data-act="prof-fav-pick" data-i="${i}" title="Trocar ou reordenar #${i+1}" aria-label="Alterar favorito #${i+1}">${I.pen}</button>
    </div>`;
  }).join('');

  return `<main class="page ag-stats-page">
    <div class="cd-src-strip">
      <button type="button" class="cd-fchip ${src==='all'?'on':''}" data-act="stats-source" data-src="all">🌐 Tudo unificado</button>
      <button type="button" class="cd-fchip ${src==='cinder'?'on':''}" data-act="stats-source" data-src="cinder">🔥 Coleção Cinder (${allGames.length})</button>
      <button type="button" class="cd-fchip ${src==='steam'?'on':''}" data-act="stats-source" data-src="steam">🎮 Steam${steamHint}</button>
      <button type="button" class="cd-fchip ${src==='xbox'?'on':''}" data-act="stats-source" data-src="xbox">🟩 Xbox PC${xboxHint}</button>
      <button type="button" class="cd-fchip" data-act="stats-ext-refresh" title="Atualizar horas da Steam e Xbox PC">${UI._extLoading?'⏳ Carregando…':'↻ Atualizar Steam/Xbox'}</button>
    </div>

    ${src==='cinder'&&topFilterPlats.length>1?`<div class="cd-stats-pills">
      <button type="button" class="cd-fchip ${!UI.statsPlat?'on':''}" data-act="stats-plat" data-p="">Todas (${allGames.length})</button>
      ${topFilterPlats.map(([p,n])=>`<button type="button" class="cd-fchip ${UI.statsPlat===p?'on':''}" data-act="stats-plat" data-p="${esc(p)}">${esc(p)} (${n})</button>`).join('')}
    </div>`:''}

    <section class="cd-stats-hero">
      ${heroBgSrc?`<div class="cd-stats-hero-bg"${prof.bannerArt?` style="opacity:.55"`:''}><img src="${esc(heroBgSrc)}" alt=""${prof.bannerArt?` style="object-position:center ${prof.bannerPosition??30}%"`:''}></div>`:''}
      <div class="cd-stats-hero-fade"></div>
      <div class="cd-stats-hero-in">
        <div class="cd-stats-id">
          <div class="cd-stats-av">${avatar}</div>
          <div>
            <div class="cd-stats-title"><h1>${esc(userName)}</h1><span class="cd-stats-rank">${rank}</span></div>
            <p class="cd-stats-sub">${built.totalGamesCount} jogos ${esc(srcSub)} · ${playedCount} jogados · ${inSteam} na Steam</p>
            ${prof.bio?`<p class="cd-stats-bio">${esc(prof.bio)}</p>`:''}
          </div>
        </div>
        <div class="cd-stats-hero-r">
          <div class="cd-stats-big-hrs"><b>${totalHrs}h</b><small>Tempo total registrado</small></div>
          <div class="cd-stats-acts">
            <button type="button" class="btn btn-ghost btn-sm" data-act="prof-edit-open">${I.pen}<span>Editar Perfil</span></button>
            <button type="button" class="btn btn-primary" data-act="prof-card-export">${I.download}<span>Card do Perfil</span></button>
          </div>
        </div>
      </div>
    </section>

    <section class="cd-stats-top5" aria-label="Meus Top 5 Jogos">
      <div class="cd-stats-top5-head">
        <div class="cd-stats-top5-hl">
          <h2 class="cd-stats-top5-title">🏆 Meus Top 5 Jogos</h2>
          <span class="cd-stats-top5-sub">Seus 5 favoritos de todos os tempos</span>
        </div>
        <button type="button" class="btn btn-ghost btn-sm" data-act="prof-fav-pick" data-i="0">${I.pen}<span>Editar Top 5</span></button>
      </div>
      <div class="cd-stats-top5-grid">${top5Slots}</div>
    </section>

    <div class="ag-kpi-grid">
      <div class="ag-kpi"><b>${totalHrs}h</b><span>Horas (média ${avgPerPlayed}h/jogo)</span></div>
      <div class="ag-kpi"><b>${built.totalGamesCount}</b><span>Jogos · ${playedCount} jogados</span></div>
      <div class="ag-kpi"><b>${totalAch?totalUnlocked:'—'}</b><span>${totalAch?`Conquistas (${achPct}% de ${totalAch})`:'Sem conquistas em cache'}</span></div>
      <div class="ag-kpi"><b>${finished.length}</b><span>Finalizados · ${completed.length} 100%</span></div>
      <div class="ag-kpi"><b class="ag-gold">${avgRating} ★</b><span>Nota média (${rated.length})</span></div>
      <div class="ag-kpi"><b id="cd-kpi-streak">—</b><span id="cd-kpi-streak-sub">Sequência diária</span></div>
    </div>

    ${stCounts.length?`<section class="set-card ag-panel cd-status-dist">
      <div class="cd-goal-head" style="margin-bottom:2px"><h2 class="ag-sec-h" style="margin:0">Status da Coleção</h2><small class="muted">Clique em um status para filtrar na biblioteca</small></div>
      <div class="cd-status-bar">${stCounts.map(s=>`<span style="width:${Math.max(2,(s.count/Math.max(1,games.length))*100).toFixed(2)}%;background:${s.color}" title="${esc(s.label)}: ${s.count}"></span>`).join('')}</div>
      <div class="cd-status-legend">${stCounts.map(s=>`<button type="button" class="cd-status-chip" data-act="stats-jump-status" data-sf="${esc(s.k||'all')}"><i style="background:${s.color}"></i><span>${esc(s.label)}</span><b>${s.count}</b></button>`).join('')}</div>
    </section>`:''}

    <div class="ag-stats-cols" style="margin-bottom:18px">
      <section class="set-card ag-panel">
        <div class="cd-goal-head">
          <h2 class="ag-sec-h" style="margin:0">Desafio ${curYear} · Meta de Zerados</h2>
          <div class="cd-goal-ctrl">
            <button type="button" class="btn btn-ghost btn-sm" data-act="goal-step" data-d="-1" title="Reduzir meta">−</button>
            <span><b>${finYear.length}</b> / ${goalTarget} (${goalPct}%)</span>
            <button type="button" class="btn btn-ghost btn-sm" data-act="goal-step" data-d="1" title="Aumentar meta">+</button>
          </div>
        </div>
        <div class="cd-goal-bar"><i style="width:${goalPct}%"></i></div>
        ${finYear.length?`<div class="cd-goal-strip">${finYear.slice(0,10).map(g=>`<button type="button" class="cd-goal-mini" data-act="open" data-id="${g.id}" title="${esc(g.title)}">${art(g,'cover',true)}</button>`).join('')}</div>`:`<p class="note" style="margin:6px 0 0">Marque jogos como <b>Finalizado</b> ou <b>100%</b> na ficha deles para preencher sua meta anual.</p>`}
      </section>

      <section class="set-card ag-panel">
        <div class="cd-goal-head">
          <h2 class="ag-sec-h" style="margin:0">${explicitBacklog.length?'Próximos do Backlog':'Sugestões não jogadas'}</h2>
          <button type="button" class="btn btn-ghost btn-sm" data-act="roulette-backlog">${NI.dice} Sortear</button>
        </div>
        ${backlogPool.length?`<div class="cd-backlog-list">${backlogPool.map(g=>`<button type="button" class="cd-backlog-row" data-act="open" data-id="${g.id}">
          <div class="cd-backlog-cv">${art(g,'cover',true)}</div>
          <div class="cd-backlog-txt"><b>${esc(g.title)}</b><small>${esc(gamePlat(g))}${g.userReview?.status==='backlog'?' · Backlog':''}</small></div>
        </button>`).join('')}</div>`:`<p class="note" style="margin:6px 0 0">Marque jogos como <b>Backlog</b> para montar sua fila aqui.</p>`}
      </section>
    </div>

    <div class="ag-stats-cols">
      <section class="set-card ag-panel">
        <div class="cd-goal-head">
          <h2 class="ag-sec-h" style="margin:0">Top ${topPlayed.length||5} Mais Jogados</h2>
          ${sortedPlayed.length>5?`<button type="button" class="btn btn-ghost btn-sm" data-act="stats-top-toggle">${UI.statsTopAll?'Ver Top 5':'Ver Top 10'}</button>`:''}
        </div>
        ${topPlayed.length?`<div class="ag-top-list">${topPlayed.map((e,idx)=>{
          const sec=e.seconds||0;
          const pct=Math.max(4,Math.round((sec/maxSec)*100));
          const hrs=sec>=3600?(sec/3600).toFixed(1)+'h':Math.round(sec/60)+'m';
          const covHtml=e.coverSrc?`<img src="${esc(e.coverSrc)}" alt="" loading="lazy">`:(e.rawGame?art(e.rawGame,'cover',true):'');
          const rowInner=`<span class="cd-rank-badge ${idx<3?'r'+(idx+1):''}">${idx+1}</span>
            <div class="ag-top-cv">${covHtml}</div>
            <div class="ag-top-info">
              <div class="ag-top-line"><b>${esc(e.title)}</b><span>${hrs}</span></div>
              <div class="ag-bar"><i style="width:${pct}%"></i></div>
              <small><span class="cd-src-badge ${esc(e.sourceKind)}">${esc(e.sourceLabel)}</span>${e.rating?` · ${renderStarsHtml(e.rating)}`:''}</small>
            </div>`;
          return e.isCinder
            ?`<button class="ag-top-row" data-act="open" data-id="${e.id}">${rowInner}</button>`
            :`<div class="ag-top-row ext-only" title="Jogo da sua conta ${esc(e.sourceLabel)}">${rowInner}</div>`;
        }).join('')}</div>`:`<p class="note">${src==='xbox'&&!ext?.xbox?.connected?'Conecte sua conta Microsoft em Contas para ver seus jogos mais jogados do Xbox PC.':'Inicie seus jogos pela Steam, Xbox PC ou Cinder Deck para registrar suas horas aqui.'}</p>`}
      </section>

      <section class="set-card ag-panel">
        <h2 class="ag-sec-h">Biblioteca por Plataforma</h2>
        <div class="ag-donut-wrap">
          <svg width="150" height="150" viewBox="0 0 120 120">
            <circle cx="60" cy="60" r="44" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="16"/>
            ${donutSegs.map(s=>s.seg).join('')}
            <text x="60" y="65" text-anchor="middle" fill="currentColor" font-size="18" font-weight="800">${entries.length}</text>
          </svg>
          <div class="ag-legend">${donutSegs.map(s=>`<div><span><i style="background:${s.color}"></i>${esc(s.label)}</span><b>${s.count}</b></div>`).join('')}</div>
        </div>
        ${topPlatHours.length?`<div class="cd-plat-hrs">${topPlatHours.map(([p,s])=>`<div class="cd-plat-hr-row"><span>◷ ${esc(p)}</span><b>${s>=3600?(s/3600).toFixed(1)+'h':Math.round(s/60)+'m'}</b></div>`).join('')}</div>`:''}
      </section>
    </div>

    ${totalAch>0?`<section class="set-card ag-panel" style="margin-top:18px">
      <div class="cd-goal-head">
        <h2 class="ag-sec-h" style="margin:0">🏆 Caçador de Conquistas · ${totalUnlocked} / ${totalAch} (${achPct}%)</h2>
        <small class="muted">${perfectAch} jogo(s) em 100%</small>
      </div>
      <div class="cd-goal-bar"><i style="width:${achPct}%"></i></div>
      ${near100.length?`<div class="cd-ach-near-grid">${near100.slice(0,6).map(x=>`<button type="button" class="cd-ach-near-card" data-act="open" data-id="${x.g.id}">
        <div class="cd-ach-near-cv">${art(x.g,'cover',true)}</div>
        <div class="cd-ach-near-info">
          <b>${esc(x.g.title)}</b>
          <div class="ag-bar"><i style="width:${x.pct}%"></i></div>
          <small>${x.u} / ${x.t} conquistas · ${x.pct}%</small>
        </div>
      </button>`).join('')}</div>`:''}
    </section>`:''}

    <section class="set-card ag-panel" id="ag-analytics-slot" style="margin-top:18px">
      <h2 class="ag-sec-h">Central de Atividade &amp; Sessões</h2>
      <p class="muted" style="font-size:.82rem">Carregando histórico de sessões…</p>
    </section>

    <section class="set-card ag-panel" style="margin-top:18px">
      <div class="ag-sec-row"><h2 class="ag-sec-h">Suas Avaliações &amp; Notas (${reviewed.length})</h2><div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap"><small class="muted">Clique em qualquer jogo para editar sua nota ou status</small><button type="button" class="btn btn-primary btn-sm" data-act="review-new">✍️ Nova Review (Qualquer Jogo)</button></div></div>
      ${reviewed.length?`<div class="ag-rv-feed">${reviewed.map(g=>{
        const r=g.userReview||{};
        return `<article class="ag-rv-item" role="button" tabindex="0" data-act="open" data-id="${g.id}">
          <div class="ag-rv-cv">${art(g,'cover',true)}</div>
          <div class="ag-rv-body">
            <div class="ag-rv-top"><b>${esc(g.title)}</b>${r.status?`<span class="ag-rv-tag">${RV_LABELS[r.status]||r.status}</span>`:''}${r.rating?`<span class="ag-rv-stars">${renderStarsHtml(r.rating)} <small>${fmtRating(r.rating)}</small></span>`:''}</div>
            ${r.notes?`<p class="ag-rv-txt">${esc(r.notes)}</p>`:`<p class="ag-rv-txt muted">Sem anotação escrita — clique para escrever sua review.</p>`}
            <small class="muted">${esc(gamePlat(g))}${g.playtime?.seconds?` · ${(g.playtime.seconds/3600).toFixed(1)}h jogadas`:''}</small>
          </div>
        </article>`;
      }).join('')}</div>`:`<div class="empty"><b>Nenhum jogo avaliado ainda</b>Clique em qualquer jogo da sua coleção para dar estrelas (1 a 5), marcar como Jogando/Finalizado/100% e escrever suas anotações.</div>`}
    </section>
  </main>`;
}

async function copyCanvasImage(cv,dataUrl=''){
  try{
    const url=dataUrl||(cv?cv.toDataURL('image/png'):'');
    if(url&&typeof window.taigaDesktop?.copyImage==='function'){
      if(await window.taigaDesktop.copyImage(url))return true;
    }
  }catch{}
  try{
    if(!cv||!navigator.clipboard?.write||typeof ClipboardItem==='undefined')return false;
    const blob=await new Promise(r=>cv.toBlob(r,'image/png'));
    if(!blob)return false;
    await navigator.clipboard.write([new ClipboardItem({'image/png':blob})]);
    return true;
  }catch{return false;}
}
async function copyPlainText(text){
  const str=String(text??'');
  try{
    if(typeof window.taigaDesktop?.copyText==='function'){
      if(await window.taigaDesktop.copyText(str))return true;
    }
  }catch{}
  try{
    if(!navigator.clipboard?.writeText)return false;
    await navigator.clipboard.writeText(str);
    return true;
  }catch{return false;}
}

let hltbPollTimer=null,lastHltbReloadDone=0;
async function startHltbScan(){
  try{
    const r=await api('hltb-scan',{});
    if(r.alreadyComplete){toast('Todos os jogos já foram consultados no HowLongToBeat!');return;}
    UI.hltbScan=r;lastHltbReloadDone=0;render();
    pollHltbScan();
  }catch(e){toast(e.message,true);}
}
function pollHltbScan(){
  clearTimeout(hltbPollTimer);
  hltbPollTimer=setTimeout(async()=>{
    try{
      const st=await api('hltb-scan');
      UI.hltbScan=st;
      if(st.done-lastHltbReloadDone>=10||!st.running){
        lastHltbReloadDone=st.done;
        await reload();
      }else{
        render();
      }
      if(st.running)pollHltbScan();
      else toast(`HowLongToBeat atualizado: ${st.found} jogo(s) com duração (${st.shortCount} curtos ≤ 10h)!`);
    }catch{}
  },1800);
}

async function exportGameCardPNG(id){
  const g=G(id);if(!g)return;
  const livePage=UI.view==='game'&&UI.gameId===id;
  const norm=normalizeLibraryGameForCard(g,{livePage});
  await exportReviewCardPNG(norm);
}

const fmtCardHours=v=>{const s=String(v||'').trim();return /^\d+(?:[.,]\d+)?$/.test(s)?s+'h':s;};
function normalizeLibraryGameForCard(g,{livePage=false}={}){
  const rv={
    rating:clampHalfRating(g.userReview?.rating||0),
    status:(livePage&&$('#rv-status')?$('#rv-status').value:g.userReview?.status)||'',
    notes:(livePage&&$('#rv-notes')?$('#rv-notes').value:g.userReview?.notes)||'',
    headline:g.userReview?.headline||'',
    cardSummary:g.userReview?.cardSummary||'',
    hoursPlayed:g.userReview?.hoursPlayed||'',
    playedYear:g.userReview?.playedYear||'',
  };
  const heroSrc=g.art?.hero?artURL(g.art.hero,'hero')
    :(g.art?.wide?artURL(g.art.wide,'hero')
    :(g.native&&!g.shortcut&&g.appId?`https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/${g.appId}/library_hero.jpg`
    :(g.art?.cover?artURL(g.art.cover,'hero'):'')));
  const coverSrc=g.art?.cover?artURL(g.art.cover)
    :(g.native&&!g.shortcut&&g.appId?`https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/${g.appId}/library_600x900_2x.jpg`:'');
  const playedSec=g.native?(Number(g.playtime)||0)*60:Number(g.playtime?.seconds||0);
  const playedVal=fmtCardHours(rv.hoursPlayed)||(playedSec>=3600?(playedSec/3600).toFixed(1)+'h':playedSec>=60?Math.round(playedSec/60)+'m':'Recente');
  const lastLp=g.native?(g.lastPlayed?new Date(g.lastPlayed*1000):null):(g.playtime?.lastPlayed?new Date(g.playtime.lastPlayed):null);
  const platTxt=(g.native?'PC (Steam)':gamePlat(g))+(g.year?` · ${g.year}`:'');
  const lpSub=rv.playedYear?`Jogado em ${rv.playedYear}`:(lastLp&&Number.isFinite(lastLp.getTime())?'Última sessão em '+lastLp.toLocaleDateString('pt-BR'):(g.hltb?.main?`Campanha média: ${g.hltb.main}h`:platTxt));
  const ach=g.cachedAchievements;
  const achTotal=Number(ach?.total||0),achUnl=Number(ach?.unlocked||0);
  const achPct=achTotal?Math.round((achUnl/achTotal)*100):0;
  return {
    id:g.id,
    kind:'library',
    title:g.title,
    platform:g.native?'PC (Steam)':gamePlat(g),
    year:g.year||'',
    developer:g.metadata?.developer||'',
    genres:Array.isArray(g.metadata?.genres)?g.metadata.genres:[],
    summary:g.desc||'',
    rating:rv.rating,
    status:rv.status,
    headline:rv.headline,
    notes:rv.notes,
    cardSummary:rv.cardSummary,
    coverSrc,
    heroSrc,
    metacritic:g.metacritic?.score!=null?{score:Number(g.metacritic.score)}:null,
    hltbMain:g.hltb?.main?Number(g.hltb.main):null,
    kpi1Label:'TEMPO JOGADO',
    kpi1Val:playedVal,
    kpi1Sub:lpSub,
    kpi2Label:achTotal?'CONQUISTAS':(g.hltb?.main?'HOWLONGTOBEAT':'CONQUISTAS'),
    kpi2Val:achTotal?`${achUnl} / ${achTotal}`:(g.hltb?.main?`${g.hltb.main}h`:'—'),
    kpi2Sub:achTotal?`${achPct}% desbloqueadas`:(g.hltb?.main?'História principal (HLTB)':'Sem conquistas registradas'),
    kpi2Pct:achTotal?achPct:null,
  };
}

function normalizeStandaloneReviewForCard(r){
  const platTxt=[r.platform||'PC',r.year].filter(Boolean).join(' · ');
  const kpi1Val=r.hoursPlayed?fmtCardHours(r.hoursPlayed):(r.hltbMain?`~${r.hltbMain}h`:'Memória');
  const kpi1Sub=r.playedYear?`Jogado em ${r.playedYear}`:(r.hltbMain&&r.hoursPlayed?`Média HLTB: ${r.hltbMain}h`:platTxt||'Diário de Reviews');
  const kpi2Label=r.metacritic?.score?'METACRITIC':(r.hltbMain?'HOWLONGTOBEAT':'LANÇAMENTO');
  const kpi2Val=r.metacritic?.score?`${r.metacritic.score}/100`:(r.hltbMain?`${r.hltbMain}h`:(r.year||'Clássico'));
  const kpi2Sub=r.developer||(Array.isArray(r.genres)&&r.genres.length?r.genres.slice(0,2).join(', '):'Fora do Launcher');
  return {
    id:r.id,
    kind:'external',
    title:r.title,
    platform:r.platform||'',
    year:r.year||'',
    developer:r.developer||'',
    genres:Array.isArray(r.genres)?r.genres:[],
    summary:r.summary||'',
    rating:Number(r.rating)||0,
    status:r.status||'',
    headline:r.headline||'',
    notes:r.notes||'',
    cardSummary:r.cardSummary||'',
    coverSrc:r.coverArt?artURL(r.coverArt):'',
    heroSrc:r.heroArt?artURL(r.heroArt,'hero'):(r.coverArt?artURL(r.coverArt,'hero'):''),
    metacritic:r.metacritic||null,
    hltbMain:r.hltbMain||null,
    kpi1Label:'TEMPO JOGADO',
    kpi1Val,
    kpi1Sub,
    kpi2Label,
    kpi2Val,
    kpi2Sub,
    kpi2Pct:null,
  };
}

async function exportReviewCardByRef(kind,id){
  if(kind==='library'){
    const g=G(id);if(!g)return;
    return exportReviewCardPNG(normalizeLibraryGameForCard(g));
  }
  const r=S.reviews.find(x=>x.id===id);
  if(!r)return toast('Review não encontrada.',true);
  return exportReviewCardPNG(normalizeStandaloneReviewForCard(r));
}

async function exportReviewCardPNG(item,opts={}){
  if(!item)return;
  const format=opts.format||( ()=>{try{return localStorage.getItem('cd-card-format')||'wide';}catch{return 'wide';}} )();
  const cardTheme=opts.theme||( ()=>{try{return localStorage.getItem('cd-card-theme')||'ember';}catch{return 'ember';}} )();
  const accounts=state.settings?.accounts||[],active=accounts.find(a=>a.id===state.settings?.account);
  const playerName=active?.name||'Jogador';

  const THEME_PALETTES={
    ember:{primary:'#FF6A1A',secondary:'#2D6BFF',soft:'rgba(255,106,26,0.22)',border:'rgba(255,106,26,0.55)',label:'Cinder Ember'},
    obsidian:{primary:'#38BDF8',secondary:'#6366F1',soft:'rgba(56,189,248,0.22)',border:'rgba(56,189,248,0.55)',label:'Obsidian Ice'},
    gold:{primary:'#F59E0B',secondary:'#EA580C',soft:'rgba(245,158,11,0.22)',border:'rgba(245,158,11,0.55)',label:'Gold Edition'},
  };
  const pal=THEME_PALETTES[cardTheme]||THEME_PALETTES.ember;

  const statusMap={
    completed:{badge:'🏆 100% PLATINADO',label:'100% / Platinado',accent:'#F59E0B',bg:'rgba(245,158,11,0.22)',border:'rgba(245,158,11,0.55)'},
    finished:{badge:'🏁 ZEREI!',label:'Zerado / Finalizado',accent:'#22C55E',bg:'rgba(34,197,94,0.20)',border:'rgba(34,197,94,0.52)'},
    nostalgia:{badge:'🕰️ CLÁSSICO INESQUECÍVEL',label:'Clássico / Nostalgia',accent:'#A855F7',bg:'rgba(168,85,247,0.22)',border:'rgba(168,85,247,0.55)'},
    playing:{badge:'🎮 JOGANDO AGORA',label:'Jogando atualmente',accent:pal.primary,bg:pal.soft,border:pal.border},
    backlog:{badge:'📚 NO BACKLOG',label:'Na fila para jogar',accent:'#38BDF8',bg:'rgba(56,189,248,0.22)',border:'rgba(56,189,248,0.52)'},
    dropped:{badge:'✖ DROPADO',label:'Pausado / Dropado',accent:'#EF4444',bg:'rgba(239,68,68,0.20)',border:'rgba(239,68,68,0.50)'},
  };
  const stMeta=statusMap[item.status]||{badge:'★ REVIEW · CINDER DECK',label:'Coleção Cinder Deck',accent:pal.primary,bg:pal.soft,border:pal.border};

  const loadImg=src=>new Promise(resolve=>{
    if(!src)return resolve(null);
    const im=new Image();
    let done=false;
    const end=v=>{if(done)return;done=true;clearTimeout(tm);resolve(v);};
    const tm=setTimeout(()=>end(null),4500);
    if(/^https?:/i.test(src)&&!src.startsWith(location.origin))im.crossOrigin='anonymous';
    im.onload=()=>end(im.naturalWidth>0?im:null);
    im.onerror=()=>end(null);
    im.src=src;
  });

  try{await document.fonts?.ready;}catch{}
  const [heroImg,coverImg,avatarImg]=await Promise.all([
    loadImg(item.heroSrc||''),
    loadImg(item.coverSrc||''),
    loadImg(active?.avatar||'')
  ]);

  const portrait=format==='portrait';
  const W=portrait?1080:1280,H=portrait?1350:720;
  const cv=document.createElement('canvas');cv.width=W;cv.height=H;
  const ctx=cv.getContext('2d');
  const rr=(x,y,w,h,r)=>{
    ctx.beginPath();
    if(typeof ctx.roundRect==='function'){ctx.roundRect(x,y,w,h,r);return;}
    const k=Math.min(r,w/2,h/2);
    ctx.moveTo(x+k,y);ctx.arcTo(x+w,y,x+w,y+h,k);ctx.arcTo(x+w,y+h,x,y+h,k);
    ctx.arcTo(x,y+h,x,y,k);ctx.arcTo(x,y,x+w,y,k);ctx.closePath();
  };
  const drawCover=(im,x,y,w,h)=>{
    const s=Math.max(w/im.naturalWidth,h/im.naturalHeight);
    const dw=im.naturalWidth*s,dh=im.naturalHeight*s;
    ctx.drawImage(im,x+(w-dw)/2,y+(h-dh)/2,dw,dh);
  };
  const fit=(txt,maxW)=>{
    let s=String(txt||'');
    if(ctx.measureText(s).width<=maxW)return s;
    while(s.length>1&&ctx.measureText(s+'…').width>maxW)s=s.slice(0,-1);
    return s+'…';
  };
  const wrapText=(txt,maxW,maxLines)=>{
    const raw=String(txt||'').replace(/\r/g,'').replace(/\n+/g,' · ').replace(/\s+/g,' ').trim();
    if(!raw)return [];
    const words=raw.split(' '),lines=[];
    let cur='';
    for(const w of words){
      const next=cur?cur+' '+w:w;
      if(ctx.measureText(next).width<=maxW){cur=next;}
      else{
        if(cur){
          lines.push(cur);
          cur=w;
          if(lines.length>=maxLines){
            lines[maxLines-1]=fit(lines[maxLines-1]+' '+cur,maxW);
            return lines;
          }
        }else{
          lines.push(fit(w,maxW));
          if(lines.length>=maxLines)return lines;
          cur='';
        }
      }
    }
    if(cur&&lines.length<maxLines)lines.push(fit(cur,maxW));
    return lines;
  };
  const wrapTextFull=(txt,maxW)=>{
    const raw=String(txt||'').replace(/\r/g,'').replace(/\n+/g,' · ').replace(/\s+/g,' ').trim();
    if(!raw)return [];
    const words=raw.split(' '),lines=[];
    let cur='';
    for(const w of words){
      const next=cur?cur+' '+w:w;
      if(ctx.measureText(next).width<=maxW){cur=next;}
      else{
        if(cur){lines.push(cur);cur=w;}
        else{lines.push(fit(w,maxW));cur='';}
      }
    }
    if(cur)lines.push(cur);
    return lines;
  };
  const drawPill=(x,y,txt,bg,border,fg)=>{
    ctx.font=`700 12px ${CD_FONT_MONO}`;
    const pw=ctx.measureText(txt).width+26;
    ctx.save();rr(x,y,pw,30,15);ctx.fillStyle=bg;ctx.fill();ctx.strokeStyle=border;ctx.lineWidth=1;ctx.stroke();ctx.restore();
    ctx.fillStyle=fg;ctx.fillText(txt,x+13,y+19.5);
    return pw+10;
  };
  const drawAvatarBlock=(ux,uy,uw,uh)=>{
    ctx.save();rr(ux,uy,uw,uh,16);ctx.fillStyle='rgba(14,17,26,0.82)';ctx.fill();ctx.strokeStyle='rgba(255,255,255,0.12)';ctx.lineWidth=1;ctx.stroke();ctx.restore();
    ctx.save();rr(ux+14,uy+13,48,48,12);ctx.clip();
    if(avatarImg){drawCover(avatarImg,ux+14,uy+13,48,48);}
    else{
      const avG=ctx.createLinearGradient(ux+14,uy+13,ux+62,uy+61);avG.addColorStop(0,pal.secondary);avG.addColorStop(1,pal.primary);
      ctx.fillStyle=avG;ctx.fillRect(ux+14,uy+13,48,48);
      ctx.fillStyle='#FFFFFF';ctx.font=`700 22px ${CD_FONT_DISPLAY}`;ctx.textAlign='center';ctx.textBaseline='middle';
      ctx.fillText(playerName.slice(0,1).toUpperCase(),ux+38,uy+38);
      ctx.textAlign='left';ctx.textBaseline='alphabetic';
    }
    ctx.restore();
    ctx.fillStyle=pal.primary;ctx.font=`700 10px ${CD_FONT_MONO}`;ctx.fillText('REVIEW POR',ux+74,uy+29);
    ctx.fillStyle='#FFFFFF';ctx.font=`700 18px ${CD_FONT_DISPLAY}`;ctx.fillText(fit(playerName,uw-90),ux+74,uy+52);
  };
  const drawCoverCard=(cx,cy,cw,ch)=>{
    ctx.save();
    ctx.shadowColor='rgba(0,0,0,0.65)';ctx.shadowBlur=32;ctx.shadowOffsetY=14;
    rr(cx,cy,cw,ch,20);ctx.fillStyle='#141824';ctx.fill();
    ctx.restore();
    ctx.save();rr(cx,cy,cw,ch,20);ctx.clip();
    if(coverImg){drawCover(coverImg,cx,cy,cw,ch);}
    else{
      const cg=ctx.createLinearGradient(cx,cy,cx+cw,cy+ch);cg.addColorStop(0,'#1E2538');cg.addColorStop(1,'#0F131D');
      ctx.fillStyle=cg;ctx.fillRect(cx,cy,cw,ch);
      ctx.fillStyle='#E2E8F0';ctx.font=`700 26px ${CD_FONT_DISPLAY}`;
      const fbLines=wrapText(item.title,cw-48,4);
      fbLines.forEach((l,i)=>ctx.fillText(l,cx+24,cy+150+i*34));
    }
    ctx.restore();
    ctx.save();rr(cx,cy,cw,ch,20);ctx.strokeStyle=stMeta.border;ctx.lineWidth=2;ctx.stroke();ctx.restore();
  };

  // Fundo base + Hero Banner
  ctx.fillStyle='#090B11';ctx.fillRect(0,0,W,H);
  if(heroImg){
    ctx.save();ctx.globalAlpha=0.52;drawCover(heroImg,0,0,W,H);ctx.restore();
  }else if(coverImg){
    ctx.save();ctx.globalAlpha=0.34;drawCover(coverImg,0,0,W,H);ctx.restore();
  }
  const hg=ctx.createLinearGradient(0,0,W,0);
  hg.addColorStop(0,'rgba(8,10,16,0.93)');hg.addColorStop(0.55,'rgba(8,10,16,0.82)');hg.addColorStop(1,'rgba(8,10,16,0.72)');
  ctx.fillStyle=hg;ctx.fillRect(0,0,W,H);
  const vg=ctx.createLinearGradient(0,0,0,H);
  vg.addColorStop(0,'rgba(8,10,16,0.54)');vg.addColorStop(0.45,'rgba(8,10,16,0.40)');vg.addColorStop(1,'rgba(8,10,16,0.96)');
  ctx.fillStyle=vg;ctx.fillRect(0,0,W,H);

  const glow1=ctx.createRadialGradient(portrait?260:210,220,10,portrait?260:210,220,480);
  glow1.addColorStop(0,pal.soft);glow1.addColorStop(1,'rgba(0,0,0,0)');
  ctx.fillStyle=glow1;ctx.fillRect(0,0,W,H);
  const glow2=ctx.createRadialGradient(W-180,H-160,10,W-180,H-160,460);
  glow2.addColorStop(0,'rgba(56,189,248,0.16)');glow2.addColorStop(1,'rgba(0,0,0,0)');
  ctx.fillStyle=glow2;ctx.fillRect(0,0,W,H);

  ctx.save();rr(18,18,W-36,H-36,22);ctx.strokeStyle='rgba(255,255,255,0.10)';ctx.lineWidth=1.5;ctx.stroke();ctx.restore();

  const platTxt=[item.platform||'PC',item.year].filter(Boolean).join(' · ');
  const rateVal=item.rating>0?`${item.rating}/5 ★`:stMeta.label;
  const rateSub=item.rating>0?stMeta.label:(item.metacritic?.score!=null?`Metacritic: ${item.metacritic.score}`:'Cinder Deck');
  const kpiCards=[
    [item.kpi1Label||'TEMPO JOGADO',item.kpi1Val||'—',item.kpi1Sub||platTxt,pal.primary,null],
    [item.kpi2Label||'LANÇAMENTO',item.kpi2Val||'—',item.kpi2Sub||'Coleção Cinder Deck',pal.secondary,item.kpi2Pct??null],
    [item.rating>0?'MINHA NOTA':'STATUS',rateVal,rateSub,stMeta.accent,null],
  ];

  const drawKpiRow=(rx,py,rw,kh)=>{
    const kgap=16,kw=(rw-kgap*2)/3;
    kpiCards.forEach(([lbl,val,sub,col,barPct],i)=>{
      const kx=rx+i*(kw+kgap);
      ctx.save();rr(kx,py,kw,kh,16);ctx.fillStyle='rgba(14,17,26,0.82)';ctx.fill();ctx.strokeStyle='rgba(255,255,255,0.12)';ctx.lineWidth=1;ctx.stroke();ctx.restore();
      ctx.save();rr(kx+18,py+14,34,3.5,2);ctx.fillStyle=col;ctx.fill();ctx.restore();
      ctx.fillStyle='#96A0B5';ctx.font=`700 11px ${CD_FONT_MONO}`;ctx.fillText(fit(lbl,kw-36),kx+18,py+35);
      ctx.fillStyle='#FFFFFF';ctx.font=`700 26px ${CD_FONT_DISPLAY}`;ctx.fillText(fit(val,kw-36),kx+18,py+65);
      ctx.fillStyle='#9AA4B8';ctx.font=`500 12px ${CD_FONT_UI}`;ctx.fillText(fit(sub,kw-36),kx+18,py+85);
      if(barPct!==null){
        ctx.save();rr(kx+18,py+kh-6,kw-36,3,1.5);ctx.fillStyle='rgba(255,255,255,0.10)';ctx.fill();
        if(barPct>0){rr(kx+18,py+kh-6,Math.max(6,((kw-36)*barPct)/100),3,1.5);ctx.fillStyle=col;ctx.fill();}
        ctx.restore();
      }
    });
  };

  const drawReviewBlock=(rx,py,rw,boxH)=>{
    const cardOverride=String(item.cardSummary||'').trim();
    const rawNotes=cardOverride||String(item.notes||'').trim();
    const proseLines=rawNotes.split('\n').map(l=>l.trim()).filter(l=>l&&!/^-\s*\[[ xX]\]\s+/.test(l));
    const checkClean=rawNotes.split('\n').map(l=>l.trim().match(/^-\s*\[([ xX])\]\s+(.+)$/)).filter(Boolean).map(m=>(m[1].toLowerCase()==='x'?'✓ ':'• ')+m[2]);
    const hasReview=rawNotes.length>0||!!item.headline;
    const quoteSrc=proseLines.length?proseLines.join(' '):(checkClean.length?checkClean.join('  ·  '):(item.summary||'Registrado no meu diário gamer no Cinder Deck.'));
    const quoteKicker=hasReview?'● MINHA REVIEW':'● SOBRE O JOGO';
    const quoteBody=proseLines.length||checkClean.length?`"${quoteSrc}"`:quoteSrc;

    ctx.save();rr(rx,py,rw,boxH,18);ctx.fillStyle='rgba(14,17,26,0.84)';ctx.fill();ctx.strokeStyle='rgba(255,255,255,0.12)';ctx.lineWidth=1;ctx.stroke();ctx.restore();
    ctx.save();rr(rx+16,py+18,4,boxH-36,2);ctx.fillStyle=stMeta.accent;ctx.fill();ctx.restore();

    let innerY=py+28;
    ctx.fillStyle=stMeta.accent;ctx.font=`700 11px ${CD_FONT_MONO}`;ctx.fillText(quoteKicker,rx+34,innerY);
    innerY+=22;

    if(item.headline){
      ctx.fillStyle='#FFFFFF';ctx.font=portrait?`700 25px ${CD_FONT_DISPLAY}`:`700 22px ${CD_FONT_DISPLAY}`;
      ctx.fillText(fit(`“${item.headline}”`,rw-54),rx+34,innerY+6);
      innerY+=portrait?36:30;
    }

    const textW=rw-54;
    const availH=Math.max(40,py+boxH-14-innerY);
    const maxLinesFor=(sz,lh)=>Math.max(2,Math.floor((availH-sz)/lh)+1);
    const weightPrefix=szWeight=>`${hasReview?'italic ':''}${szWeight}`;
    let qLines=[],qLH=27,chosenSz=19;

    if(cardOverride){
      const steps=portrait
        ?[{sz:23,lh:33,w:'600',capMax:4},{sz:20,lh:29,w:'500'},{sz:18.5,lh:26,w:'500'},{sz:17,lh:24,w:'500'},{sz:16,lh:22,w:'500'},{sz:15,lh:20.5,w:'500'},{sz:14,lh:19,w:'500'}]
        :[{sz:22,lh:31,w:'600',capMax:2},{sz:19,lh:26.5,w:'500'},{sz:17.5,lh:24,w:'500'},{sz:16.5,lh:22.5,w:'500'},{sz:15.5,lh:21,w:'500'},{sz:14.5,lh:19.5,w:'500'},{sz:13.5,lh:18,w:'500'}];
      let matched=false;
      for(const stp of steps){
        ctx.font=`${weightPrefix(stp.w)} ${stp.sz}px ${CD_FONT_UI}`;
        const full=wrapTextFull(quoteBody,textW);
        const cap=maxLinesFor(stp.sz,stp.lh);
        if(full.length<=cap&&(!stp.capMax||full.length<=stp.capMax)){
          qLines=full;qLH=stp.lh;chosenSz=stp.sz;matched=true;break;
        }
      }
      if(!matched){
        const last=steps[steps.length-1];
        ctx.font=`${weightPrefix(last.w)} ${last.sz}px ${CD_FONT_UI}`;
        qLH=last.lh;chosenSz=last.sz;
        qLines=wrapText(quoteBody,textW,maxLinesFor(last.sz,last.lh));
      }
    }else{
      ctx.font=`${weightPrefix('500')} 19px ${CD_FONT_UI}`;
      const cap19=maxLinesFor(19,27);
      qLines=wrapText(quoteBody,textW,cap19);
      qLH=27;chosenSz=19;
      if(!portrait&&qLines.length<=2){
        ctx.font=`${hasReview?'italic 600 ':'500 '}22px ${CD_FONT_UI}`;
        qLines=wrapText(quoteBody,textW,maxLinesFor(22,31));
        qLH=31;chosenSz=22;
      }else if(portrait&&qLines.length<=4){
        ctx.font=`${hasReview?'italic 600 ':'500 '}22px ${CD_FONT_UI}`;
        qLines=wrapText(quoteBody,textW,maxLinesFor(22,33));
        qLH=33;chosenSz=22;
      }
    }
    ctx.fillStyle='#E8ECF5';
    const topOff=Math.round(chosenSz*0.45);
    qLines.forEach((l,i)=>ctx.fillText(l,rx+34,innerY+topOff+i*qLH));
  };

  if(portrait){
    // Layout Vertical 1080x1350 (Instagram / Status)
    const pad=56,topY=56;
    drawCoverCard(pad,topY,330,495);
    const rx=pad+330+34,rw=W-pad-rx;
    let py=topY+4;
    drawPill(rx,py,stMeta.badge,stMeta.bg,stMeta.border,stMeta.accent);
    py+=42;
    if(platTxt){drawPill(rx,py,fit(platTxt,rw-32),'rgba(255,255,255,0.08)','rgba(255,255,255,0.16)','#E2E8F0');py+=42;}
    let extraPx=rx;
    if(item.metacritic?.score!=null){const ms=Number(item.metacritic.score);extraPx+=drawPill(extraPx,py,`MC ${ms}`,'rgba(15,18,28,0.82)','rgba(255,255,255,0.16)',ms>=75?'#22C55E':ms>=50?'#F59E0B':'#EF4444');}
    if(item.hltbMain){drawPill(extraPx,py,`⏱ HLTB ${item.hltbMain}h`,'rgba(15,18,28,0.82)','rgba(255,255,255,0.16)','#93C5FD');}
    if(item.metacritic?.score!=null||item.hltbMain)py+=42;

    py+=6;
    ctx.font=`700 42px ${CD_FONT_DISPLAY}`;
    let tLines=wrapText(item.title,rw,3),tLH=50;
    if(tLines.length>2){ctx.font=`700 34px ${CD_FONT_DISPLAY}`;tLines=wrapText(item.title,rw,3);tLH=42;}
    ctx.fillStyle='#FFFFFF';
    tLines.forEach((l,i)=>ctx.fillText(l,rx,py+34+i*tLH));
    py+=tLines.length*tLH+16;

    if(item.developer){
      ctx.fillStyle='#9AA4B8';ctx.font=`600 16px ${CD_FONT_UI}`;
      ctx.fillText(fit(item.developer,rw),rx,py+12);
      py+=34;
    }
    if(item.rating>0){
      const sx=drawCanvasStars(ctx,rx,py+28,item.rating,32,34);
      ctx.fillStyle='#FDE68A';ctx.font=`700 17px ${CD_FONT_DISPLAY}`;ctx.fillText(`${fmtRating(item.rating)} / 5 (${fmtRating10(item.rating)}/10)`,sx+8,py+26);
    }

    let cy2=topY+495+28;
    drawKpiRow(pad,cy2,W-pad*2,96);
    cy2+=116;
    const revBottom=H-152;
    drawReviewBlock(pad,cy2,W-pad*2,Math.max(180,revBottom-cy2));
    drawAvatarBlock(pad,H-130,W-pad*2,74);
  }else{
    // Layout Widescreen 1280x720 (Discord / X)
    const cx=56,cy=56,cw=324,ch=486;
    drawCoverCard(cx,cy,cw,ch);
    drawAvatarBlock(56,564,324,74);

    const rx=416,rw=808;
    let py=58;
    let pxOff=rx;
    pxOff+=drawPill(pxOff,py,stMeta.badge,stMeta.bg,stMeta.border,stMeta.accent);
    if(platTxt)pxOff+=drawPill(pxOff,py,platTxt,'rgba(255,255,255,0.08)','rgba(255,255,255,0.16)','#E2E8F0');
    if(item.metacritic?.score!=null){
      const ms=Number(item.metacritic.score);
      pxOff+=drawPill(pxOff,py,`MC ${ms}`,'rgba(15,18,28,0.82)','rgba(255,255,255,0.16)',ms>=75?'#22C55E':ms>=50?'#F59E0B':'#EF4444');
    }
    if(item.hltbMain){
      drawPill(pxOff,py,`⏱ HLTB ${item.hltbMain}h`,'rgba(15,18,28,0.82)','rgba(255,255,255,0.16)','#93C5FD');
    }

    py+=48;
    ctx.font=`700 40px ${CD_FONT_DISPLAY}`;
    let titleLines=wrapText(item.title,rw,2),titleLH=48;
    if(titleLines.length>1&&ctx.measureText(titleLines[0]).width>rw*0.92){
      ctx.font=`700 34px ${CD_FONT_DISPLAY}`;
      titleLines=wrapText(item.title,rw,2);titleLH=42;
    }
    ctx.fillStyle='#FFFFFF';
    titleLines.forEach((l,i)=>ctx.fillText(l,rx,py+34+i*titleLH));
    py+=titleLines.length*titleLH+14;

    if(item.rating>0){
      const sx=drawCanvasStars(ctx,rx,py+24,item.rating,28,30);
      ctx.fillStyle='#FDE68A';ctx.font=`700 15px ${CD_FONT_DISPLAY}`;ctx.fillText(`${fmtRating(item.rating)} / 5 (${fmtRating10(item.rating)}/10)`,sx+8,py+22);
      py+=42;
    }else{
      py+=6;
    }

    drawKpiRow(rx,py,rw,96);
    py+=96+18;
    drawReviewBlock(rx,py,rw,Math.max(110,638-py));
  }

  // Rodapé
  drawCinderCrestCanvas(ctx,56,H-50,18,pal.primary);
  ctx.fillStyle='#A8998E';ctx.font=`500 12px ${CD_FONT_MONO}`;
  ctx.fillText('Cinder Deck · Diário de Reviews',80,H-38);
  ctx.textAlign='right';
  ctx.fillText('Gerado em '+new Date().toLocaleDateString('pt-BR'),W-56,H-38);
  ctx.textAlign='left';

  const dataUrl=cv.toDataURL('image/png');
  const slug=String(item.title||'jogo').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'jogo';
  const fileName=`cinder-review-${slug}-${format}.png`;
  modal(`<div class="sheet dlg cd-card-prev-sheet ${portrait?'is-portrait':''}" role="dialog" aria-modal="true" aria-label="Prévia do Card PNG da Review">
    <button class="icon-btn close" data-act="close" aria-label="Fechar">${I.x}</button>
    <h2>📸 Card PNG — ${esc(item.title)}</h2>
    <p class="muted" style="font-size:.82rem;margin:2px 0 0">${W}×${H} · Pronto para compartilhar no Discord, Instagram, WhatsApp ou X${item.cardSummary?.trim()?' · Usando "Resumo para o Card"':''}</p>
    <div class="cd-card-opts">
      <div class="cd-card-opt-grp">
        <span>Formato:</span>
        <button type="button" class="btn btn-sm ${!portrait?'btn-primary':'btn-ghost'}" data-card-fmt="wide">🖥️ Widescreen 16:9</button>
        <button type="button" class="btn btn-sm ${portrait?'btn-primary':'btn-ghost'}" data-card-fmt="portrait">📱 Vertical 4:5 (Instagram)</button>
      </div>
      <div class="cd-card-opt-grp">
        <span>Estilo:</span>
        ${Object.entries(THEME_PALETTES).map(([tk,tv])=>`<button type="button" class="btn btn-sm ${cardTheme===tk?'btn-primary':'btn-ghost'}" data-card-thm="${tk}">${tv.label}</button>`).join('')}
      </div>
    </div>
    <img class="cd-card-prev-img ${portrait?'portrait':''}" src="${dataUrl}" alt="Card PNG da review">
    <div class="dlg-foot">
      <button type="button" class="btn btn-ghost" data-act="close">Fechar</button>
      <button type="button" class="btn btn-ghost" id="cd-game-card-copy">📋 Copiar imagem</button>
      <button type="button" class="btn btn-primary" id="cd-game-card-dl">⬇ Baixar PNG</button>
    </div>
  </div>`,'game-card-preview');

  for(const b of $$('[data-card-fmt]'))b.onclick=()=>{
    const nextFmt=b.dataset.cardFmt||'wide';
    try{localStorage.setItem('cd-card-format',nextFmt);}catch{}
    exportReviewCardPNG(item,{format:nextFmt,theme:cardTheme});
  };
  for(const b of $$('[data-card-thm]'))b.onclick=()=>{
    const nextThm=b.dataset.cardThm||'ember';
    try{localStorage.setItem('cd-card-theme',nextThm);}catch{}
    exportReviewCardPNG(item,{format,theme:nextThm});
  };
  $('#cd-game-card-dl').onclick=()=>{
    const a=document.createElement('a');a.download=fileName;a.href=dataUrl;a.click();
    toast('Card PNG baixado!');
  };
  $('#cd-game-card-copy').onclick=async()=>{
    const ok=await copyCanvasImage(cv,dataUrl);
    toast(ok?'Imagem copiada! Cole no Discord, WhatsApp ou Instagram com Ctrl+V.':'Não foi possível copiar automaticamente — use Baixar PNG.',!ok);
  };
}

/* ========== ESTÚDIO & DIÁRIO DE REVIEWS (QUALQUER JOGO) ========== */
function reviewsCombinedList(){
  const ext=(S.reviews||[]).map(r=>({
    kind:'external',
    id:r.id,
    title:r.title,
    platform:r.platform||'PC',
    year:r.year||'',
    developer:r.developer||'',
    rating:Number(r.rating)||0,
    status:r.status||'',
    headline:r.headline||'',
    notes:r.notes||'',
    cardSummary:r.cardSummary||'',
    isDraft:!!r.isDraft,
    hoursPlayed:r.hoursPlayed||'',
    playedYear:r.playedYear||'',
    coverArt:r.coverArt||'',
    heroArt:r.heroArt||'',
    hltbMain:r.hltbMain||null,
    metacritic:r.metacritic||null,
    updatedAt:r.updatedAt||r.createdAt||'',
    raw:r,
  }));
  const lib=collection().filter(g=>(g.userReview?.rating>0)||(g.userReview?.notes?.trim())||(g.userReview?.status)||(g.userReview?.headline?.trim())||(g.userReview?.cardSummary?.trim())||g.userReview?.isDraft).map(g=>({
    kind:'library',
    id:g.id,
    title:g.title,
    platform:g.native?'PC (Steam)':gamePlat(g),
    year:g.year||'',
    developer:g.metadata?.developer||'',
    rating:clampHalfRating(g.userReview?.rating||0),
    status:g.userReview?.status||'',
    headline:g.userReview?.headline||'',
    notes:g.userReview?.notes||'',
    cardSummary:g.userReview?.cardSummary||'',
    isDraft:!!g.userReview?.isDraft,
    hoursPlayed:g.userReview?.hoursPlayed||(g.playtime?.seconds?((g.playtime.seconds/3600).toFixed(1)+'h'):''),
    playedYear:g.userReview?.playedYear||'',
    coverArt:g.art?.cover||'',
    heroArt:g.art?.hero||g.art?.wide||'',
    hltbMain:g.hltb?.main||null,
    metacritic:g.metacritic||null,
    updatedAt:g.userReview?.updatedAt||'',
    raw:g,
  }));
  return [...ext,...lib].sort((a,b)=>String(b.updatedAt||'').localeCompare(String(a.updatedAt||'')));
}

function openReviewReader(kind,id){
  const it=reviewsCombinedList().find(x=>x.kind===kind&&x.id===id);
  if(!it)return;
  const g=it.kind==='library'?it.raw:null;
  const bgUrl=it.heroArt
    ?artURL(it.heroArt,'hero')
    :(it.coverArt
      ?artURL(it.coverArt,'hero')
      :(g?.native&&!g?.shortcut&&g?.appId?`https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/${g.appId}/library_hero.jpg`:''));
  const coverHtml=it.coverArt
    ?`<img src="${artURL(it.coverArt)}" alt="${esc(it.title)}">`
    :(g?art(g,'cover'):`<div class="art-gen" style="--h:${hueOf(it.title)}"><span class="ag-p">${esc(it.platform||'Jogo')}</span><b class="ag-t">${esc(it.title)}</b></div>`);

  const stLbl=it.status?(RV_LABELS[it.status]||it.status):'';
  const rawNotes=String(it.notes||'').trim();
  const paragraphs=rawNotes
    ?rawNotes.split(/\r?\n\s*\r?\n/).map(p=>p.trim()).filter(Boolean).map(p=>`<p>${esc(p).replace(/\r?\n/g,'<br>')}</p>`).join('')
    :'';
  const words=rawNotes?rawNotes.split(/\s+/).filter(Boolean).length:0;
  const readMins=words?Math.max(1,Math.round(words/200)):0;
  const updatedDate=it.updatedAt?(()=>{const dt=new Date(it.updatedAt);return Number.isFinite(dt.getTime())?dt.toLocaleDateString('pt-BR'):'';})():'';

  const metaChips=[
    it.hoursPlayed?`⏱ ${it.hoursPlayed} jogadas`:'',
    it.playedYear?`📅 Jogado em ${it.playedYear}`:'',
    updatedDate?`🗓️ Atualizada em ${updatedDate}`:'',
    rawNotes?`📖 ~${readMins} min de leitura · ${rawNotes.length.toLocaleString('pt-BR')} caracteres`:''
  ].filter(Boolean);

  const showSummaryBox=!!(it.cardSummary&&it.cardSummary.trim()&&it.cardSummary.trim()!==rawNotes);

  const html=`<div class="sheet dlg cd-rv-reader" role="dialog" aria-modal="true" aria-label="Leitura da Review — ${esc(it.title)}">
    <button class="icon-btn close" data-act="close" aria-label="Fechar">${I.x}</button>

    <header class="rv-read-hero">
      ${bgUrl?`<img class="rv-hero-bg" src="${esc(bgUrl)}" alt="" aria-hidden="true">`:''}
      <div class="rv-hero-vignette" aria-hidden="true"></div>
      <div class="rv-read-hero-in">
        <div class="rv-read-cover">${coverHtml}</div>
        <div class="rv-read-info">
          <div class="rv-read-badges">
            ${it.isDraft?`<span class="cd-src-badge cd-rv-draft-b">📝 Rascunho</span>`:''}
            <span class="cd-src-badge ${it.kind==='external'?'cd-rv-ext-b':'steam'}">${it.kind==='external'?'Fora do Launcher':'Biblioteca'}</span>
            ${stLbl?`<span class="ag-rv-tag">${esc(stLbl)}</span>`:''}
            ${it.hltbMain?`<span class="cd-hltb-pill">⏱ HLTB ${it.hltbMain}h</span>`:''}
            ${it.metacritic?.score?`<span class="cd-src-badge">MC ${it.metacritic.score}</span>`:''}
          </div>
          <h2>${esc(it.title)}</h2>
          <p class="rv-read-sub">${esc([it.platform,it.year,it.developer].filter(Boolean).join(' · ')||'Diário de Reviews')}</p>
          ${it.rating?`<div class="rv-read-rating">${renderStarsHtml(it.rating)}<span class="rv-score-tag on">${fmtRating(it.rating)} / 5 (${fmtRating10(it.rating)}/10) · ${ratingVerdict(it.rating)}</span></div>`:''}
        </div>
      </div>
    </header>

    ${metaChips.length?`<div class="rv-read-meta">${metaChips.map(m=>`<span>${esc(m)}</span>`).join('')}</div>`:''}

    <article class="rv-read-body">
      ${it.headline?`<blockquote class="rv-read-headline">“${esc(it.headline)}”</blockquote>`:''}
      ${paragraphs?`<div class="rv-read-prose">${paragraphs}</div>`:`<p class="muted" style="font-size:.94rem;margin:8px 0">Nenhum texto escrito ainda para este jogo. Clique em <strong>Editar</strong> abaixo para escrever sua análise completa.</p>`}
      ${showSummaryBox?`<aside class="rv-read-summary-box"><b>📸 Resumo configurado para o Card PNG</b><p>${esc(it.cardSummary)}</p></aside>`:''}
    </article>

    <div class="rv-read-foot">
      <button type="button" class="btn btn-ghost" data-act="close">Fechar</button>
      <div class="rv-foot-right">
        ${rawNotes||it.cardSummary?`<button type="button" class="btn btn-ghost" data-act="review-copy-text" data-kind="${it.kind}" data-id="${esc(it.id)}">📋 Copiar texto</button>`:''}
        ${it.kind==='library'?`<button type="button" class="btn btn-ghost" data-act="open" data-id="${esc(it.id)}">🎮 Página do jogo</button>`:''}
        <button type="button" class="btn btn-ghost" data-act="${it.kind==='external'?'review-edit':'review-edit-lib'}" data-id="${esc(it.id)}">${I.pen} ${it.isDraft?'Continuar escrevendo':'Editar'}</button>
        <button type="button" class="btn btn-primary" data-act="review-card" data-kind="${it.kind}" data-id="${esc(it.id)}">📸 Card PNG</button>
      </div>
    </div>
  </div>`;

  modal(html,'review-reader');
}

function reviewsView(){
  const all=reviewsCombinedList();
  const extCount=all.filter(x=>x.kind==='external').length;
  const draftCount=all.filter(x=>x.isDraft).length;
  const rated=all.filter(x=>!x.isDraft&&x.rating>0);
  const avgNum=rated.length?rated.reduce((s,x)=>s+x.rating,0)/rated.length:0;
  const avg=rated.length?avgNum.toFixed(1):'—';
  const avg10=rated.length?(avgNum*2).toFixed(1).replace(/\.0$/,''):'—';
  const starBuckets=[
    {k:'5',label:'★ 5.0',count:rated.filter(x=>x.rating>=5).length},
    {k:'4.5',label:'★ 4.5',count:rated.filter(x=>x.rating>=4.5&&x.rating<5).length},
    {k:'4',label:'★ 4.0',count:rated.filter(x=>x.rating>=4&&x.rating<4.5).length},
    {k:'low',label:'≤ 3.5',count:rated.filter(x=>x.rating>0&&x.rating<4).length},
  ];
  const maxBucket=Math.max(1,...starBuckets.map(b=>b.count));

  const spotPool=all.filter(x=>!x.isDraft);
  const spot=[...spotPool].sort((a,b)=>(b.rating-a.rating)||((b.heroArt||b.coverArt?1:0)-(a.heroArt||a.coverArt?1:0))||((b.headline||b.notes?1:0)-(a.headline||a.notes?1:0)))[0]||all[0]||null;
  const spotG=spot?.kind==='library'?spot.raw:null;
  const spotBg=spot?(spot.heroArt?artURL(spot.heroArt,'hero'):(spot.coverArt?artURL(spot.coverArt,'hero'):(spotG?.native&&!spotG?.shortcut&&spotG?.appId?`https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/${spotG.appId}/library_hero.jpg`:''))):'';
  const spotCover=spot?(spot.coverArt?`<img src="${artURL(spot.coverArt,true)}" alt="${esc(spot.title)}">`:(spotG?art(spotG,'cover',true):`<div class="art-gen" style="--h:${hueOf(spot.title)}"><span class="ag-p">${esc(spot.platform||'Jogo')}</span><b class="ag-t">${esc(spot.title)}</b></div>`)):'';

  const q=String(UI.reviewsQ||'').trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  let filtered=all.filter(it=>{
    if(UI.reviewsFilter==='drafts'&&!it.isDraft)return false;
    if(UI.reviewsFilter==='external'&&it.kind!=='external')return false;
    if(UI.reviewsFilter==='library'&&it.kind!=='library')return false;
    if(UI.reviewsStatus!=='all'&&it.status!==UI.reviewsStatus)return false;
    if(UI.reviewsStar==='5'&&!(it.rating>=5))return false;
    if(UI.reviewsStar==='4.5'&&!(it.rating>=4.5&&it.rating<5))return false;
    if(UI.reviewsStar==='4'&&!(it.rating>=4&&it.rating<4.5))return false;
    if(UI.reviewsStar==='low'&&!(it.rating>0&&it.rating<4))return false;
    if(q){
      const hay=`${it.title} ${it.platform} ${it.developer} ${it.headline} ${it.notes}`.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
      if(!hay.includes(q))return false;
    }
    return true;
  });

  if(UI.reviewsSort==='rating'){
    filtered=[...filtered].sort((a,b)=>(b.rating-a.rating)||String(b.updatedAt||'').localeCompare(String(a.updatedAt||'')));
  }else if(UI.reviewsSort==='title'){
    filtered=[...filtered].sort((a,b)=>String(a.title||'').localeCompare(String(b.title||''),'pt-BR'));
  }

  const starLabels={5:'★ 5.0',4.5:'★ 4.5',4:'★ 4.0',low:'≤ 3.5★'};

  const renderCard=it=>{
    const stLbl=it.status?(RV_LABELS[it.status]||it.status):'';
    const coverHtml=it.coverArt
      ?`<img src="${artURL(it.coverArt,true)}" alt="${esc(it.title)}" loading="lazy">`
      :(it.kind==='library'?art(it.raw,'cover',true):`<div class="art-gen" style="--h:${hueOf(it.title)}"><span class="ag-p">${esc(it.platform||'Jogo')}</span><b class="ag-t">${esc(it.title)}</b></div>`);
    const metaParts=[it.platform,it.year,it.hoursPlayed?`${it.hoursPlayed} jogadas`:(it.hltbMain?`HLTB ${it.hltbMain}h`:''),it.playedYear?`Em ${it.playedYear}`:''].filter(Boolean);
    const quoteText=it.cardSummary||it.notes;
    return `<article class="cd-rv-card ${it.isDraft?'is-draft':''} ${!it.isDraft&&it.rating>=4.5?'is-masterpiece':''}" data-act="review-read" data-kind="${it.kind}" data-id="${esc(it.id)}" role="button" tabindex="0" title="Clique para ler a review completa">
      <div class="cd-rv-card-top">
        <div class="cd-rv-cover">
          ${coverHtml}
        </div>
        <div class="cd-rv-main">
          <div class="cd-rv-top-row">
            <div class="cd-rv-badges">
              ${it.isDraft?`<span class="cd-src-badge cd-rv-draft-b">📝 Rascunho</span>`:''}
              <span class="cd-src-badge ${it.kind==='external'?'cd-rv-ext-b':'steam'}">${it.kind==='external'?'Fora do Launcher':'Biblioteca'}</span>
            </div>
            ${it.rating?`<span class="cd-rv-grade">★ ${fmtRating(it.rating)}</span>`:''}
          </div>
          <h3 class="cd-rv-title">${esc(it.title)}</h3>
          ${it.rating?`<div class="ag-rv-stars">${renderStarsHtml(it.rating)}</div>`:''}
          <div class="cd-rv-chips">
            ${stLbl?`<span class="ag-rv-tag">${esc(stLbl)}</span>`:''}
            ${it.platform?`<span class="cd-rv-chip">${esc(it.platform)}</span>`:''}
            ${it.hoursPlayed?`<span class="cd-rv-chip mono">⏱ ${esc(it.hoursPlayed)}</span>`:(it.hltbMain?`<span class="cd-rv-chip mono">⏱ HLTB ${it.hltbMain}h</span>`:'')}
          </div>
        </div>
      </div>

      <div class="cd-rv-quote">
        ${it.headline?`<p class="cd-rv-headline">“${esc(it.headline)}”</p>`:''}
        <p class="cd-rv-notes ${quoteText?'':'muted'}">${esc(quoteText||'Sem texto escrito ainda — clique em Editar para escrever sua análise e exportar em card.')}</p>
      </div>

      <div class="cd-rv-card-foot">
        <div class="cd-rv-meta">${metaParts.slice(0,3).map(m=>`<span>${esc(m)}</span>`).join('')}</div>
        <div class="cd-rv-actions">
          ${it.isDraft
            ?`<button type="button" class="btn btn-primary btn-sm" data-act="${it.kind==='external'?'review-edit':'review-edit-lib'}" data-id="${esc(it.id)}">✏️ Continuar</button><button type="button" class="btn btn-ghost btn-sm" data-act="review-card" data-kind="${it.kind}" data-id="${esc(it.id)}">📸 Card PNG</button>`
            :`<button type="button" class="btn btn-primary btn-sm" data-act="review-card" data-kind="${it.kind}" data-id="${esc(it.id)}">📸 Card PNG</button><button type="button" class="btn btn-ghost btn-sm" data-act="${it.kind==='external'?'review-edit':'review-edit-lib'}" data-id="${esc(it.id)}">${I.pen} Editar</button>`}
          ${it.kind==='external'?`<button type="button" class="btn btn-ghost btn-sm cd-rv-del-btn" data-act="review-del" data-id="${esc(it.id)}" title="Excluir review">${I.trash}</button>`:''}
        </div>
      </div>
    </article>`;
  };

  const isTier=UI.reviewsTab==='tierlist';
  if(isTier)ensureTierState();

  return `<main class="page ag-stats-page">
    <div class="page-h cd-rv-head">
      <div>
        <h1>${isTier?'🏆 Criador de Tier List':'✍️ Estúdio de Reviews'}</h1>
        <p>${isTier?'Monte rankings dos seus jogos arrastando capas ou preenchendo automaticamente por nota, e exporte em PNG de alta resolução.':'Avalie jogos da sua coleção ou pesquise <strong>qualquer jogo do mundo</strong> — até clássicos de console e games descontinuados — e exporte cards prontos em PNG.'}</p>
      </div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center">
        <button type="button" class="btn btn-ghost" data-act="poster-open" data-mode="grid3x3">🖼️ Poster 3×3 / Ano</button>
        <button type="button" class="btn btn-primary" data-act="review-new">${I.plus} Nova Review (Pesquisar qualquer jogo)</button>
      </div>
    </div>

    <div class="cd-rv-mode-tabs" role="tablist" aria-label="Modo da página de Reviews">
      <button type="button" role="tab" aria-selected="${!isTier?'true':'false'}" class="${!isTier?'on':''}" data-act="reviews-tab" data-tab="diary">✍️ Diário de Reviews <span>(${all.length})</span></button>
      <button type="button" role="tab" aria-selected="${isTier?'true':'false'}" class="${isTier?'on':''}" data-act="reviews-tab" data-tab="tierlist">🏆 Tier List Interativa <span>(${(S.tierLists||[]).length})</span></button>
    </div>

    ${isTier?tierListView():`
    <section class="cd-rv-bento" aria-label="Resumo do Diário de Reviews">
      <article class="cd-rv-bento-card cd-rv-bento-score">
        <div class="cd-rv-bento-score-h">
          <div>
            <span class="cd-rv-bento-k">MÉDIA DO SEU DIÁRIO</span>
            <div class="cd-rv-bento-avg">
              <b>${avg} ★</b>
              ${rated.length?`<small>(${avg10} / 10)</small>`:''}
            </div>
          </div>
          <span class="cd-rv-bento-pill">${all.length} ${all.length===1?'review':'reviews'}</span>
        </div>
        <div class="cd-rv-hist" role="group" aria-label="Filtrar por faixa de nota">
          ${starBuckets.map(b=>{
            const pct=b.count?Math.max(10,Math.round((b.count/maxBucket)*100)):4;
            const on=UI.reviewsStar===b.k;
            return `<button type="button" class="cd-rv-hist-row ${on?'on':''}" data-act="reviews-star" data-star="${b.k}" title="Filtrar reviews ${b.label}">
              <span class="cd-rv-hist-lbl">${b.label}</span>
              <span class="cd-rv-hist-track"><i style="width:${pct}%"></i></span>
              <span class="cd-rv-hist-cnt">${b.count}</span>
            </button>`;
          }).join('')}
        </div>
      </article>

      ${spot?`<article class="cd-rv-bento-spot" data-act="review-read" data-kind="${spot.kind}" data-id="${esc(spot.id)}" role="button" tabindex="0" title="Abrir review em destaque: ${esc(spot.title)}">
        ${spotBg?`<img class="cd-rv-spot-bg" src="${esc(spotBg)}" alt="" aria-hidden="true">`:''}
        <div class="cd-rv-spot-fade" aria-hidden="true"></div>
        <div class="cd-rv-spot-in">
          <div class="cd-rv-spot-cov">${spotCover}</div>
          <div class="cd-rv-spot-txt">
            <span class="cd-rv-spot-kick">🏆 DESTAQUE · ${spot.rating?`★ ${fmtRating(spot.rating)}`:'DIÁRIO'}${spot.hoursPlayed?` · ${esc(spot.hoursPlayed)}`:''}</span>
            <h3>${esc(spot.title)}</h3>
            <p>${esc(spot.headline?`“${spot.headline}”`:(spot.cardSummary||spot.notes||spot.platform||'Clique para ler sua análise completa'))}</p>
          </div>
        </div>
      </article>`:`<article class="cd-rv-bento-card cd-rv-bento-spot-empty" data-act="review-new" role="button" tabindex="0">
        <span class="cd-rv-bento-k">DESTAQUE DO DIÁRIO</span>
        <h3>Avalie seu primeiro jogo</h3>
        <p class="muted">Sua melhor review aparece aqui com arte em destaque e acesso instantâneo.</p>
      </article>`}

      <div class="cd-rv-bento-acts">
        <button type="button" class="cd-rv-bento-tile" data-act="review-new">
          <span class="cd-rv-tile-ic">✍️</span>
          <b>Nova Review</b>
          <small>Qualquer jogo</small>
        </button>
        <button type="button" class="cd-rv-bento-tile" data-act="reviews-bento-tierlist" data-tab="tierlist">
          <span class="cd-rv-tile-ic">🏆</span>
          <b>Tier List</b>
          <small>${(S.tierLists||[]).length} salva(s)</small>
        </button>
        <button type="button" class="cd-rv-bento-tile" data-act="poster-open" data-mode="grid3x3">
          <span class="cd-rv-tile-ic">🖼️</span>
          <b>Poster 3×3</b>
          <small>Top 9 &amp; Ano</small>
        </button>
        <button type="button" class="cd-rv-bento-tile ${UI.reviewsFilter==='drafts'?'on':''}" data-act="reviews-bento-drafts">
          <span class="cd-rv-tile-ic">📝</span>
          <b>Rascunhos</b>
          <small>${draftCount} pendente(s)</small>
        </button>
      </div>
    </section>

    <div class="cd-rv-toolbar">
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
        <div class="cd-rv-tabs">
          ${[['all',`Todas (${all.length})`],['drafts',`📝 Rascunhos (${draftCount})`],['external',`Fora do Launcher (${extCount})`],['library',`Biblioteca (${all.length-extCount})`]].map(([k,l])=>`<button type="button" class="${UI.reviewsFilter===k?'on':''}" data-act="reviews-filter" data-f="${k}">${l}</button>`).join('')}
        </div>
        ${UI.reviewsStar!=='all'?`<button type="button" class="btn btn-ghost btn-sm cd-rv-star-clear" data-act="reviews-star" data-star="${esc(UI.reviewsStar)}">Nota: ${starLabels[UI.reviewsStar]||UI.reviewsStar} ×</button>`:''}
      </div>
      <div class="cd-rv-toolbar-r">
        <select class="inp cd-rv-st-sel" id="reviews-status-filter" aria-label="Filtrar por status">
          <option value="all" ${UI.reviewsStatus==='all'?'selected':''}>Todos os status</option>
          ${Object.entries(RV_LABELS).map(([k,v])=>`<option value="${k}" ${UI.reviewsStatus===k?'selected':''}>${v}</option>`).join('')}
        </select>
        <select class="inp cd-rv-sort-sel" id="reviews-sort-filter" aria-label="Ordenar reviews">
          <option value="recent" ${UI.reviewsSort==='recent'?'selected':''}>Mais recentes</option>
          <option value="rating" ${UI.reviewsSort==='rating'?'selected':''}>Maior nota ★</option>
          <option value="title" ${UI.reviewsSort==='title'?'selected':''}>Ordem A–Z</option>
        </select>
      </div>
    </div>

    ${filtered.length?`<div class="cd-rv-grid">${filtered.map(renderCard).join('')}</div>`:`<section class="set-card ag-panel cd-rv-empty">
      <h3>${all.length?'Nenhuma review encontrada com esses filtros':'Comece seu diário de reviews agora'}</h3>
      <p class="muted">Pesquise jogos antigos, jogos de browser que fecharam, exclusivos de console ou qualquer título que você já zerou na vida. O Cinder Deck busca a capa e os dados sozinho e gera um Card PNG pronto para postar.</p>
      <div class="cd-rv-examples">
        <span>Testar com:</span>
        ${['Need for Speed: Underground 2','Club Penguin','Grand Chase','Chrono Trigger'].map(name=>`<button type="button" class="btn btn-ghost btn-sm" data-act="review-quick" data-q="${esc(name)}">🔍 ${esc(name)}</button>`).join('')}
      </div>
      <div style="margin-top:14px"><button type="button" class="btn btn-primary" data-act="review-new">${I.plus} Pesquisar e criar primeira review</button></div>
    </section>`}`}
  </main>`;
}

const RV_AUTOSAVE_KEY='cd-rv-autosave';
function saveReviewAutosave(d){try{if(!d||d.id)return;const meaningful=String(d.title||d.notes||d.headline||d.cardSummary||'').trim();if(!meaningful)return;localStorage.setItem(RV_AUTOSAVE_KEY,JSON.stringify({draft:d,savedAt:Date.now()}));}catch{}}
function loadReviewAutosave(){try{const raw=JSON.parse(localStorage.getItem(RV_AUTOSAVE_KEY)||'null');if(!raw?.draft||Date.now()-(raw.savedAt||0)>7*864e5)return null;const d=raw.draft;return String(d.title||d.notes||d.headline||d.cardSummary||'').trim()?d:null;}catch{return null;}}
function clearReviewAutosave(){try{localStorage.removeItem(RV_AUTOSAVE_KEY);}catch{}}
function reviewStudioSnapshot(d){return JSON.stringify([d?.title||'',d?.platform||'',d?.year||'',d?.developer||'',Number(d?.rating)||0,d?.status||'',d?.hoursPlayed||'',d?.playedYear||'',d?.headline||'',d?.notes||'',d?.cardSummary||'',d?.coverArt||'',d?.heroArt||'']);}
function hasReviewStudioDirty(){const st=UI.reviewStudio;if(!st)return false;syncReviewStudioDraft();return reviewStudioSnapshot(st.draft)!==st.initialSnap;}
function tryCloseReviewStudio(){const st=UI.reviewStudio;if(!st)return closeModal(true);if(hasReviewStudioDirty()){st.unsavedConfirm=true;renderReviewStudio();return;}clearReviewAutosave();UI.reviewStudio=null;closeModal(true);}

function openGameLinkDialog(id){
  const g=G(id);if(!g||g.native)return;
  const initQ=String(g.dat?.title||g.title||'').trim();
  UI.gameLink={
    gameId:id,
    query:initQ,
    searching:false,
    searchSeq:0,
    linkingKey:'',
    results:[],
    error:'',
    replaceIdentity:true,
    replaceArt:true,
  };
  renderGameLinkDialog();
  if(initQ.length>=2)runGameLinkSearch(initQ);
}

function gameLinkResultsHtml(st){
  if(st.searching){
    return `<div class="rv-search-state"><span class="spin" aria-hidden="true"></span><span>Buscando na Steam, HowLongToBeat e Wikipédia…</span></div>`;
  }
  if(st.error){
    return `<p class="muted" style="margin:10px 0 0;font-size:.82rem">${esc(st.error)}</p>`;
  }
  if(st.results.length){
    return `<div class="gl-results-grid">${st.results.map(it=>{
      const busyThis=st.linkingKey===it.key;
      const meta=[it.year,it.platforms?.slice(0,2).join(', '),it.developer,it.hltbMain?`⏱ ${it.hltbMain}h`:''].filter(Boolean).join(' · ');
      return `<button type="button" class="rv-res-card ${busyThis?'is-loading':''}" data-act="gl-pick" data-key="${esc(it.key)}" ${st.linkingKey?'disabled':''}>
        <div class="rv-res-img">${it.previewUrl?`<img src="${esc(it.previewUrl)}" alt="" loading="lazy">`:`<span class="rv-res-no">${esc((it.title||'?')[0])}</span>`}</div>
        <div class="rv-res-body">
          <b>${esc(it.title)}</b>
          ${meta?`<small>${esc(meta)}</small>`:''}
          <div class="rv-res-srcs">${(it.sources||[]).map(s=>`<span>${esc(s)}</span>`).join('')}</div>
          ${busyThis?`<span class="rv-res-loading">Vinculando e baixando artes…</span>`:''}
        </div>
      </button>`;
    }).join('')}</div>`;
  }
  return `<p class="note gl-search-tip">Pesquise o nome real do jogo acima e clique no resultado certo para preencher nome, sinopse, capa, banner, logo, screenshots, HLTB, Metacritic e link Steam.</p>`;
}

function updateGameLinkResultsDom(){
  const st=UI.gameLink,slot=$('#gl-results-slot');
  if(!st||!slot){renderGameLinkDialog();return;}
  slot.innerHTML=gameLinkResultsHtml(st);
}

async function runGameLinkSearch(overrideQuery=''){
  const st=UI.gameLink;if(!st)return;
  const q=(overrideQuery||$('#gl-search-q')?.value||st.query||'').trim();
  st.query=q;
  if(q.length<2){toast('Digite pelo menos 2 caracteres para pesquisar.',true);$('#gl-search-q')?.focus();return;}
  const seq=++st.searchSeq;
  st.searching=true;st.error='';
  updateGameLinkResultsDom();
  try{
    const r=await api('reviews-search',{query:q});
    if(!UI.gameLink||UI.gameLink.gameId!==st.gameId||UI.gameLink.searchSeq!==seq)return;
    UI.gameLink.results=r.items||[];
    if(!UI.gameLink.results.length){
      UI.gameLink.error=(r.warnings?.[0])||'Nenhum jogo encontrado com esse nome. Tente pesquisar em inglês ou simplificar o título.';
    }
  }catch(e){
    if(UI.gameLink&&UI.gameLink.gameId===st.gameId&&UI.gameLink.searchSeq===seq)UI.gameLink.error=e.message;
  }finally{
    if(UI.gameLink&&UI.gameLink.gameId===st.gameId&&UI.gameLink.searchSeq===seq){
      UI.gameLink.searching=false;
      updateGameLinkResultsDom();
    }
  }
}

async function applyGameUniversalLink(key){
  const st=UI.gameLink;if(!st||!key)return;
  const gameId=st.gameId;
  st.linkingKey=key;
  st.replaceIdentity=$('#gl-opt-id')?$('#gl-opt-id').checked:st.replaceIdentity;
  st.replaceArt=$('#gl-opt-art')?$('#gl-opt-art').checked:st.replaceArt;
  updateGameLinkResultsDom();
  try{
    const r=await api('game-universal-link',{
      id:gameId,
      choice:key,
      replaceIdentity:!!st.replaceIdentity,
      replaceArt:!!st.replaceArt,
    });
    UI.gameLink=null;
    closeModal(true);
    await reload();
    openDetail(gameId);
    const details=Array.isArray(r.filled)&&r.filled.length?` (${r.filled.join(', ')})`:'';
    toast((r.message||'Jogo vinculado!')+details);
  }catch(e){
    if(UI.gameLink&&UI.gameLink.gameId===gameId){
      UI.gameLink.linkingKey='';
      updateGameLinkResultsDom();
    }
    throw e;
  }
}

function renderGameLinkDialog(){
  const st=UI.gameLink;if(!st)return;
  const g=G(st.gameId);if(!g)return;
  const fileBase=g.path?String(g.path).split(/[\\/]/).pop():'';
  const platTxt=gamePlat(g)||'PC';
  modal(`<div class="sheet dlg cd-gl-modal" role="dialog" aria-modal="true" aria-label="Vincular jogo a uma ficha completa">
    <button class="icon-btn close" data-act="close" aria-label="${T("ui.7b2006fd7af8")}">${I.x}</button>
    <div class="gl-head">
      <h2>🔗 Vincular jogo</h2>
      <p>Pesquise o jogo real em Steam, HowLongToBeat e Wikipédia (sem precisar de chave de API) para puxar todas as informações, capa, banner hero, logo, screenshots e tempos.</p>
    </div>
    <div class="gl-detected-card">
      <div class="gl-detected-ic">🎯</div>
      <div class="gl-detected-info">
        <small>Jogo detectado na biblioteca</small>
        <b>${esc(g.title)}</b>
        <span>${esc(platTxt)}${fileBase?` · ${esc(fileBase)}`:''}</span>
      </div>
    </div>
    <div class="rv-search-bar gl-search-bar">
      <input class="inp" id="gl-search-q" value="${esc(st.query||'')}" placeholder="Digite o nome real do jogo (ex.: Hollow Knight, God of War, Clair Obscur)..." maxlength="160">
      <button type="button" class="btn btn-primary" data-act="gl-search">${I.search} Pesquisar</button>
    </div>
    <div class="gl-opts">
      <label class="check-row"><input type="checkbox" id="gl-opt-id" ${st.replaceIdentity?'checked':''}><span>Atualizar nome, sinopse, desenvolvedora, gêneros, ano, HLTB, Metacritic e link Steam</span></label>
      <label class="check-row"><input type="checkbox" id="gl-opt-art" ${st.replaceArt?'checked':''}><span>Substituir Capa, Banner Hero, Arte Horizontal, Logo e Screenshots</span></label>
    </div>
    <div id="gl-results-slot">${gameLinkResultsHtml(st)}</div>
    <div class="dlg-foot gl-foot">
      <button type="button" class="btn btn-ghost btn-sm" data-act="data" data-id="${esc(g.id)}">✎ Editar manualmente</button>
      <button type="button" class="btn btn-ghost" data-act="close">Cancelar</button>
    </div>
  </div>`,'game-link:'+g.id);
  setTimeout(()=>{const inp=$('#gl-search-q');if(inp){inp.focus();inp.select();}},30);
}

function emptyReviewDraft(existing=null){
  if(existing)return structuredClone(existing);
  return {id:'',title:'',platform:'PC',year:'',developer:'',genres:[],summary:'',coverArt:'',heroArt:'',rating:5,status:'finished',hoursPlayed:'',playedYear:'',headline:'',notes:'',cardSummary:'',isDraft:false,metacritic:null,hltbMain:null,source:'manual',externalIds:{}};
}

function syncReviewStudioDraft(){
  const st=UI.reviewStudio;if(!st||!$('#rv-st-title'))return;
  const d=st.draft;
  d.title=$('#rv-st-title')?.value??d.title;
  d.platform=$('#rv-st-platform')?.value??d.platform;
  d.year=$('#rv-st-year')?.value??d.year;
  d.developer=$('#rv-st-dev')?.value??d.developer;
  d.hoursPlayed=$('#rv-st-hours')?.value??d.hoursPlayed;
  d.playedYear=$('#rv-st-played')?.value??d.playedYear;
  d.headline=$('#rv-st-headline')?.value??d.headline;
  d.notes=$('#rv-st-notes')?.value??d.notes;
  d.cardSummary=$('#rv-st-card-summary')?.value??d.cardSummary;
}

function openReviewStudio(existing=null,{autoQuery=''}={}){
  const draftObj=emptyReviewDraft(existing);
  UI.reviewStudio={
    mode:'external',
    libraryGameId:'',
    draft:draftObj,
    initialSnap:reviewStudioSnapshot(draftObj),
    unsavedConfirm:false,
    recoveredDraft:(!existing&&!autoQuery)?loadReviewAutosave():null,
    query:autoQuery||existing?.title||'',
    results:[],
    searching:false,
    fetchingKey:'',
    searchError:'',
    searchOpen:!existing,
    manual:false,
  };
  renderReviewStudio();
  if(autoQuery)runReviewGameSearch(autoQuery);
}

function openLibraryReviewStudio(gameId){
  const g=G(gameId);if(!g)return;
  const rv=g.userReview||{};
  const secs=g.native?(Number(g.playtime)||0)*60:Number(g.playtime?.seconds||0);
  const autoHours=secs>=3600?(secs/3600).toFixed(1)+'h':secs>=60?Math.round(secs/60)+'m':'';
  const draftObj={
    id:g.id,
    title:g.title||'',
    platform:g.native?'PC (Steam)':gamePlat(g),
    year:g.year||'',
    developer:g.metadata?.developer||'',
    genres:Array.isArray(g.metadata?.genres)?g.metadata.genres:[],
    summary:g.desc||'',
    coverArt:g.art?.cover||'',
    heroArt:g.art?.hero||g.art?.wide||'',
    rating:clampHalfRating(rv.rating||0),
    status:rv.status||'',
    hoursPlayed:rv.hoursPlayed||autoHours,
    playedYear:rv.playedYear||'',
    headline:rv.headline||'',
    notes:rv.notes||'',
    cardSummary:rv.cardSummary||'',
    isDraft:!!rv.isDraft,
    metacritic:g.metacritic?.score!=null?{score:Number(g.metacritic.score)}:null,
    hltbMain:g.hltb?.main||null,
    source:'library',
    externalIds:{},
  };
  UI.reviewStudio={
    mode:'library',
    libraryGameId:g.id,
    draft:draftObj,
    initialSnap:reviewStudioSnapshot(draftObj),
    unsavedConfirm:false,
    recoveredDraft:null,
    query:g.title||'',
    results:[],
    searching:false,
    fetchingKey:'',
    searchError:'',
    searchOpen:false,
    manual:true,
  };
  renderReviewStudio();
}

async function runReviewGameSearch(overrideQuery=''){
  const st=UI.reviewStudio;if(!st)return;
  syncReviewStudioDraft();
  const q=(overrideQuery||$('#rv-search-q')?.value||st.query||'').trim();
  st.query=q;
  if(q.length<2){toast('Digite pelo menos 2 letras do nome do jogo.',true);$('#rv-search-q')?.focus();return;}
  st.searching=true;st.searchError='';st.searchOpen=true;
  renderReviewStudio();
  try{
    const r=await api('reviews-search',{query:q});
    if(!UI.reviewStudio)return;
    UI.reviewStudio.results=r.items||[];
    if(!UI.reviewStudio.results.length)UI.reviewStudio.searchError=(r.warnings?.[0])||'Nenhum jogo encontrado na busca automática — você pode preencher os dados manualmente abaixo.';
  }catch(e){
    if(UI.reviewStudio)UI.reviewStudio.searchError=e.message;
  }finally{
    if(UI.reviewStudio){UI.reviewStudio.searching=false;renderReviewStudio();}
  }
}

async function pickReviewSearchResult(key){
  const st=UI.reviewStudio;if(!st||!key)return;
  syncReviewStudioDraft();
  st.fetchingKey=key;
  renderReviewStudio();
  try{
    const r=await api('reviews-fetch',{choice:key});
    if(!UI.reviewStudio)return;
    const f=r.draft||{};
    const prev=UI.reviewStudio.draft;
    UI.reviewStudio.draft={
      ...prev,
      title:f.title||prev.title,
      platform:f.platform||prev.platform,
      year:f.year||prev.year,
      developer:f.developer||prev.developer,
      genres:f.genres||prev.genres,
      summary:f.summary||prev.summary,
      coverArt:f.coverArt||prev.coverArt,
      heroArt:f.heroArt||prev.heroArt,
      metacritic:f.metacritic||null,
      hltbMain:f.hltbMain||null,
      source:f.source||'Busca Online',
      externalIds:f.externalIds||{},
    };
    UI.reviewStudio.searchOpen=false;
    toast(`Dados e capa carregados para "${UI.reviewStudio.draft.title}"!`);
  }catch(e){
    toast(e.message,true);
  }finally{
    if(UI.reviewStudio){UI.reviewStudio.fetchingKey='';renderReviewStudio();}
  }
}

async function pickReviewStudioArt(kind){
  syncReviewStudioDraft();
  try{
    const picked=await api('pick',{kind:'art'});
    if(!picked.paths?.[0])return;
    const up=await api('art-upload',{path:picked.paths[0]});
    if(!UI.reviewStudio)return;
    UI.reviewStudio.draft[kind==='hero'?'heroArt':'coverArt']=up.name;
    renderReviewStudio();
    toast(kind==='hero'?'Banner atualizado!':'Capa atualizada!');
  }catch(e){
    toast(e.message,true);
  }
}

async function saveReviewStudio({isDraft=false,exportCard=false}={}){
  const st=UI.reviewStudio;if(!st)return;
  syncReviewStudioDraft();
  const d=st.draft;
  if(st.mode==='library'&&st.libraryGameId){
    const g=G(st.libraryGameId);if(!g)return;
    const r=await api('game-review',{
      id:st.libraryGameId,
      rating:clampHalfRating(d.rating||0),
      status:d.status||'',
      headline:d.headline||'',
      notes:d.notes||'',
      cardSummary:d.cardSummary||'',
      hoursPlayed:d.hoursPlayed||'',
      playedYear:d.playedYear||'',
      isDraft:!!isDraft,
    });
    g.userReview=r.userReview;
    UI.reviewStudio=null;
    closeModal(true);
    if(UI.view==='game'&&UI.gameId===g.id)openDetail(g.id);
    else render();
    toast(r.message||(isDraft?'Rascunho salvo na ficha do jogo!':'Review salva!'));
    if(exportCard){
      await exportReviewCardPNG(normalizeLibraryGameForCard(g));
    }
    return;
  }
  if(!isDraft&&!String(d.title||'').trim()){
    toast('Digite o nome do jogo antes de salvar.',true);
    setTimeout(()=>$('#rv-st-title')?.focus(),40);
    return;
  }
  const payload={...d,isDraft:!!isDraft};
  const r=await api('reviews-save',payload);
  S.reviews=r.items||[];
  const saved=r.review;
  clearReviewAutosave();
  UI.reviewStudio=null;
  closeModal(true);
  if(UI.view!=='reviews'&&UI.view!=='stats')UI.view='reviews';
  render();
  toast(r.message||(isDraft?'Rascunho salvo!':'Review salva!'));
  if(exportCard&&saved){
    await exportReviewCardPNG(normalizeStandaloneReviewForCard(saved));
  }
}

function renderReviewStudio(){
  const st=UI.reviewStudio;if(!st)return;
  const d=st.draft;
  const isLib=st.mode==='library'&&!!st.libraryGameId;
  const libGame=isLib?G(st.libraryGameId):null;
  const rvStatuses=[
    ['finished','🏁 Zerei'],
    ['completed','🏆 100%'],
    ['nostalgia','🕰️ Clássico'],
    ['playing','🎮 Jogando'],
    ['backlog','📚 Backlog'],
    ['dropped','✖ Dropado'],
  ];
  const ratingVal=clampHalfRating(d.rating||0);
  const bgUrl=d.heroArt?artURL(d.heroArt,'hero'):(d.coverArt?artURL(d.coverArt,'hero'):(libGame?.native&&!libGame?.shortcut&&libGame?.appId?`https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/${libGame.appId}/library_hero.jpg`:''));
  const coverSrcUrl=d.coverArt?artURL(d.coverArt):(libGame?.native&&!libGame?.shortcut&&libGame?.appId?`https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/${libGame.appId}/library_600x900_2x.jpg`:'');
  const heroSub=[d.platform,d.year,d.developer].filter(Boolean).join(' · ')||'Pesquise qualquer jogo online para preencher capa e dados automaticamente';

  const resultsHtml=st.searching
    ?`<div class="rv-search-state"><span class="spinner" style="width:16px;height:16px"></span> Pesquisando em HowLongToBeat, Steam, Wikidata &amp; Wikipedia…</div>`
    :st.results.length
      ?`<div class="rv-search-grid">${st.results.map(it=>`<button type="button" class="rv-res-card ${st.fetchingKey===it.key?'loading':''}" data-act="rv-pick-result" data-key="${esc(it.key)}" ${st.fetchingKey?'disabled':''}>
          <div class="rv-res-img">${it.previewUrl?`<img src="${esc(it.previewUrl)}" alt="" loading="lazy">`:`<span class="rv-res-no">${esc((it.title||'?').slice(0,2).toUpperCase())}</span>`}</div>
          <div class="rv-res-body">
            <b>${esc(it.title)}</b>
            <small>${[it.year,(it.platforms||[]).slice(0,2).join(', '),it.hltbMain?`~${it.hltbMain}h`:''].filter(Boolean).join(' · ')||'Jogo'}</small>
            <div class="rv-res-srcs">${(it.sources||[]).map(s=>`<span>${esc(s)}</span>`).join('')}</div>
          </div>
          <span class="rv-res-cta">${st.fetchingKey===it.key?'Baixando…':'Usar este'}</span>
        </button>`).join('')}</div>`
      :(st.searchError?`<p class="note" style="margin:10px 0 0">${esc(st.searchError)}</p>`:`<p class="muted rv-search-tip">Busque qualquer jogo — até jogos fechados ou de consoles antigos (ex.: <em>Need for Speed Underground 2</em>, <em>Club Penguin</em>, <em>Grand Chase</em>, <em>Shadow of the Colossus</em>).</p>`);

  const modalHtml=`<div class="sheet dlg cd-rv-studio" role="dialog" aria-modal="true" aria-label="Estúdio de Review">
    <button class="icon-btn close" data-act="rv-studio-close" aria-label="Fechar">${I.x}</button>

    <header class="rv-hero-band">
      ${bgUrl?`<img class="rv-hero-bg" src="${bgUrl}" alt="" aria-hidden="true">`:''}
      <div class="rv-hero-vignette" aria-hidden="true"></div>
      <div class="rv-hero-top-actions">
        ${isLib
          ?`<button type="button" class="btn btn-ghost btn-sm rv-hero-pill-btn" data-act="open" data-id="${esc(st.libraryGameId)}">🎮 Página do jogo</button>`
          :`<button type="button" class="btn btn-ghost btn-sm rv-hero-pill-btn" data-act="rv-search-toggle">🔍 ${st.searchOpen?'Recolher busca':'Trocar jogo'}</button>
        <div class="rv-banner-act">
          <button type="button" class="btn btn-ghost btn-sm rv-hero-pill-btn" data-act="rv-pick-art" data-kind="hero" title="Escolher banner do computador">🌄 Banner</button>
          ${d.heroArt?`<button type="button" class="btn btn-ghost btn-sm rv-hero-pill-btn rv-hero-clr" data-act="rv-clear-art" data-kind="hero" title="Remover banner">×</button>`:''}
        </div>`}
      </div>

      <div class="rv-hero-inner">
        <div class="rv-hero-cover">
          ${coverSrcUrl?`<img src="${coverSrcUrl}" alt="Capa">`:`<div class="rv-hero-cover-empty"><span>2:3</span><small>Sem capa</small></div>`}
          ${isLib?'':`<div class="rv-cover-overlay">
            <button type="button" class="rv-ov-btn" data-act="rv-pick-art" data-kind="cover" title="Escolher capa do computador">🖼️ Capa</button>
            ${d.coverArt?`<button type="button" class="rv-ov-btn rv-ov-clr" data-act="rv-clear-art" data-kind="cover" title="Remover capa">×</button>`:''}
          </div>`}
        </div>
        <div class="rv-hero-info">
          <div class="rv-hero-kicker">
            <span class="rv-kick-tag">${isLib?'📚 REVIEW DA BIBLIOTECA':'✍️ ESTÚDIO DE REVIEW'}</span>
            ${d.isDraft?`<span class="rv-draft-pill">📝 RASCUNHO EM ANDAMENTO</span>`:''}
            ${d.hltbMain?`<span class="cd-hltb-pill">⏱ HLTB ${d.hltbMain}h</span>`:''}
            ${d.metacritic?.score?`<span class="cd-src-badge">MC ${d.metacritic.score}</span>`:''}
          </div>
          <h2 id="rv-hero-title">${esc(d.title||(d.id?'Editar Review':'Nova Review'))}</h2>
          <p id="rv-hero-sub">${esc(heroSub)}</p>
        </div>
      </div>
    </header>

    <div class="rv-studio-body">
      ${st.recoveredDraft?`<div class="rv-recover-bar"><span>💾 Encontramos um rascunho não salvo de <strong>${esc(st.recoveredDraft.title||'review anterior')}</strong>. Deseja recuperar?</span><div class="rv-recover-acts"><button type="button" class="btn btn-primary btn-sm" data-act="rv-recover-apply">Recuperar</button><button type="button" class="btn btn-ghost btn-sm" data-act="rv-recover-dismiss">Descartar</button></div></div>`:''}
      ${!isLib&&st.searchOpen?`<section class="rv-studio-search">
        <div class="rv-search-bar">
          <input class="inp" id="rv-search-q" type="search" placeholder="Nome do jogo (ex.: Club Penguin, Silent Hill 2, NFS Underground 2...)" value="${esc(st.query||'')}" maxlength="160">
          <button type="button" class="btn btn-primary" data-act="rv-search-go" ${st.searching?'disabled':''}>${I.search} Pesquisar</button>
          <button type="button" class="btn btn-ghost" data-act="rv-manual">Preencher manual</button>
        </div>
        ${resultsHtml}
      </section>`:''}

      <section class="rv-section-card rv-verdict-grid">
        <div class="rv-verdict-col">
          <span class="rv-sec-lbl">Sua Nota <small style="font-weight:600;text-transform:none;letter-spacing:0;opacity:.8">(clique na metade esquerda/direita para meia estrela)</small></span>
          <div class="rv-stars-wrap">
            ${renderStarsHtml(ratingVal,{interactive:true,act:'rv-studio-star',big:true})}
            <span class="rv-score-tag ${ratingVal?'on':''}">${ratingVal?`${fmtRating(ratingVal)} / 5 (${fmtRating10(ratingVal)}/10) · ${ratingVerdict(ratingVal).split(' · ')[1]||''}`:'Sem nota'}</span>
          </div>
        </div>
        <div class="rv-verdict-col">
          <span class="rv-sec-lbl">Status da Jogatina</span>
          <div class="rv-status-pills" role="group" aria-label="Status do jogo">
            ${rvStatuses.map(([k,l])=>`<button type="button" class="rv-st-pill st-${k} ${d.status===k?'on':''}" data-act="rv-studio-status" data-st="${k}" aria-pressed="${d.status===k}">${l}</button>`).join('')}
          </div>
        </div>
      </section>

      <section class="rv-section-card rv-write-card">
        <label class="rv-field">
          <span class="rv-field-head"><span>Frase de destaque</span><small>Aparece em destaque no Card PNG</small></span>
          <input class="inp rv-headline-inp" id="rv-st-headline" value="${esc(d.headline||'')}" placeholder="Ex.: Um jogo lindo, mas carece de carisma" maxlength="140">
        </label>
        <label class="rv-field" style="margin-top:12px">
          <span class="rv-field-head"><span>Sua Review Completa</span><small id="rv-st-count">${(d.notes||'').length} / 10000</small></span>
          <textarea class="inp" id="rv-st-notes" rows="6" maxlength="10000" placeholder="Conte tudo o que achou do combate, história, trilha sonora, personagens, chefes...">${esc(d.notes||'')}</textarea>
        </label>
        <label class="rv-field rv-summary-field" style="margin-top:12px">
          <span class="rv-field-head"><span>📸 Resumo para o Card PNG <em class="rv-opt-tag">opcional</em></span><small id="rv-st-summary-count">${(d.cardSummary||'').length} / 600</small></span>
          <textarea class="inp rv-summary-ta" id="rv-st-card-summary" rows="3" maxlength="600" placeholder="Se preencher, só este resumo enxuto aparece no Card PNG (ideal para postar). Se deixar vazio, o Card usa o início da review completa.">${esc(d.cardSummary||'')}</textarea>
        </label>
      </section>

      <section class="rv-section-card rv-meta-card">
        <span class="rv-sec-lbl" style="margin-bottom:10px">Ficha do Jogo &amp; Sessão</span>
        <div class="rv-meta-grid-top">
          <label class="rv-field"><span>Nome do Jogo *</span><input class="inp" id="rv-st-title" value="${esc(d.title||'')}" placeholder="Ex.: Need for Speed: Underground 2" maxlength="200" ${isLib?'readonly':''}></label>
          <label class="rv-field"><span>Ano</span><input class="inp" id="rv-st-year" value="${esc(d.year||'')}" placeholder="2004" maxlength="20" ${isLib?'readonly':''}></label>
          <label class="rv-field"><span>Plataforma</span><input class="inp" id="rv-st-platform" list="cd-plat-hints" value="${esc(d.platform||'')}" placeholder="Ex.: PC, PS2, Browser..." maxlength="100" ${isLib?'readonly':''}></label>
        </div>
        <div class="rv-meta-grid-bot">
          <label class="rv-field"><span>Desenvolvedora</span><input class="inp" id="rv-st-dev" value="${esc(d.developer||'')}" placeholder="Ex.: EA Black Box" maxlength="160" ${isLib?'readonly':''}></label>
          <label class="rv-field"><span>Tempo jogado (opcional)</span><input class="inp" id="rv-st-hours" value="${esc(d.hoursPlayed||'')}" placeholder="Ex.: 63 horas" maxlength="40"></label>
          <label class="rv-field"><span>Quando jogou?</span><input class="inp" id="rv-st-played" value="${esc(d.playedYear||'')}" placeholder="Ex.: 2026 ou Infância" maxlength="30"></label>
        </div>
        <datalist id="cd-plat-hints"><option value="PC"><option value="PlayStation 5"><option value="PlayStation 4"><option value="PlayStation 3"><option value="PlayStation 2"><option value="PlayStation 1"><option value="PSP"><option value="Nintendo Switch"><option value="Nintendo DS"><option value="Game Boy Advance"><option value="Super Nintendo"><option value="Browser / Web"><option value="MMO / Online Descontinuado"><option value="Mobile"><option value="Xbox Series X|S"><option value="Xbox 360"></datalist>
      </section>
    </div>

    <div class="rv-studio-foot">
      ${st.unsavedConfirm?`<div class="rv-unsaved-bar"><span>⚠️ Você tem alterações não salvas. Deseja salvar como rascunho antes de sair?</span><div class="rv-foot-right"><button type="button" class="btn btn-ghost btn-sm" data-act="rv-studio-keep-editing">Continuar editando</button><button type="button" class="btn btn-ghost btn-sm rv-discard-btn" data-act="rv-studio-discard">Descartar e sair</button><button type="button" class="btn btn-primary btn-sm" data-act="rv-studio-draft">📝 Salvar como Rascunho</button></div></div>`:`<button type="button" class="btn btn-ghost" data-act="rv-studio-close">Cancelar</button>
      <div class="rv-foot-right">
        <button type="button" class="btn btn-ghost" data-act="rv-studio-draft" title="Salva para terminar depois sem finalizar ainda">📝 Salvar Rascunho</button>
        <button type="button" class="btn btn-ghost" data-act="rv-studio-save">💾 Salvar Review</button>
        <button type="button" class="btn btn-primary" data-act="rv-studio-save-card">📸 Salvar &amp; Exportar Card PNG</button>
      </div>`}
    </div>
  </div>`;

  modal(modalHtml,'review-studio');
  if(!isLib&&st.searchOpen&&!st.searching&&!st.results.length){setTimeout(()=>$('#rv-search-q')?.focus(),40);}
}

/* ========== GERADOR DE POSTER 3x3 & RETROSPECTIVA DO ANO (PNG) ========== */
function parseHoursNum(val){
  const s=String(val||'').trim().replace(',','.');
  if(!s)return 0;
  const mm=s.match(/^(\d+(?:\.\d+)?)\s*m(?:in)?\b/i);
  if(mm)return Math.max(0,Math.round((Number(mm[1])/60)*10)/10);
  const hm=s.match(/(\d+(?:\.\d+)?)/);
  return hm?Math.max(0,Number(hm[1])||0):0;
}

function buildPosterPool(){
  const rev=reviewsCombinedList().filter(x=>!x.isDraft);
  const seen=new Set();
  const out=[];
  const norm=s=>String(s||'').toLowerCase().replace(/[^a-z0-9]+/g,'');
  const extractYear=s=>{const m=String(s||'').match(/\b(19[89]\d|20[0-4]\d)\b/);return m?m[1]:'';};

  for(const it of rev){
    const k=`${it.kind}:${it.id}`;
    const g=it.kind==='library'?it.raw:null;
    const cov=it.coverArt?artURL(it.coverArt):(g?.native&&!g?.shortcut&&g?.appId?`https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/${g.appId}/library_600x900_2x.jpg`:'');
    const trackedHrs=g?(g.native?(Number(g.playtime)||0)/60:Number(g.playtime?.seconds||0)/3600):0;
    const manualHrs=parseHoursNum(it.hoursPlayed);
    const hrsNum=Math.max(0,trackedHrs,manualHrs);
    const markedYear=extractYear(it.playedYear);
    const lastTs=g?(g.native?(g.lastPlayed?g.lastPlayed*1000:0):(g.playtime?.lastPlayed?Date.parse(g.playtime.lastPlayed):0)):0;
    const fallbackYear=markedYear||(lastTs>0?String(new Date(lastTs).getFullYear()):'')||extractYear(it.updatedAt)||'';
    out.push({
      key:k,id:it.id,kind:it.kind,title:it.title,platform:it.platform||'PC',
      rating:clampHalfRating(it.rating||0),status:it.status||'',hours:hrsNum,
      markedYear,fallbackYear,year:markedYear||fallbackYear,coverSrc:cov,updatedAt:it.updatedAt||'',
    });
    if(norm(it.title))seen.add(norm(it.title));
  }

  for(const g of collection()){
    const k=`library:${g.id}`;
    if(out.some(x=>x.key===k))continue;
    if(norm(g.title)&&seen.has(norm(g.title)))continue;
    const cov=g.art?.cover?artURL(g.art.cover):(g.native&&!g.shortcut&&g.appId?`https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/${g.appId}/library_600x900_2x.jpg`:'');
    const trackedHrs=g.native?(Number(g.playtime)||0)/60:Number(g.playtime?.seconds||0)/3600;
    const manualHrs=parseHoursNum(g.userReview?.hoursPlayed);
    const hrsNum=Math.max(0,trackedHrs,manualHrs);
    const markedYear=extractYear(g.userReview?.playedYear);
    const lastTs=g.native?(g.lastPlayed?g.lastPlayed*1000:0):(g.playtime?.lastPlayed?Date.parse(g.playtime.lastPlayed):0);
    const fallbackYear=markedYear||(lastTs>0?String(new Date(lastTs).getFullYear()):'')||extractYear(g.userReview?.updatedAt)||'';
    out.push({
      key:k,id:g.id,kind:'library',title:g.title,platform:g.native?'PC (Steam)':gamePlat(g),
      rating:clampHalfRating(g.userReview?.rating||0),status:g.userReview?.status||'',
      hours:hrsNum,markedYear,fallbackYear,year:markedYear||fallbackYear,coverSrc:cov,updatedAt:g.userReview?.updatedAt||'',
    });
    if(norm(g.title))seen.add(norm(g.title));
  }
  return out;
}

function filterPosterItems(pool,year='all',strictMarked=true){
  if(!year||year==='all')return pool;
  if(strictMarked)return pool.filter(x=>x.markedYear===year);
  return pool.filter(x=>(x.markedYear||x.fallbackYear)===year);
}

function posterAutoTitle(st){
  if(!st)return 'Cinder Deck Poster';
  if(st.mode==='year'){
    const yrLbl=st.year==='all'?'Geral':st.year;
    if(st.yearFocus==='hours')return `Mais Jogados em ${yrLbl}`;
    if(st.yearFocus==='rating')return `Melhores Notas de ${yrLbl}`;
    if(st.yearFocus==='finished')return `Zerados em ${yrLbl}`;
    return `Retrospectiva Gamer ${yrLbl}`;
  }
  const yrSuffix=st.gridYear&&st.gridYear!=='all'?` · ${st.gridYear}`:'';
  if(st.preset==='hours')return `Mais Jogados${yrSuffix} · 3×3`;
  if(st.preset==='finished')return `Zerados${yrSuffix} · 3×3`;
  return `Melhores Notas${yrSuffix} · 3×3`;
}

function applyPosterPreset(preset='top'){
  const st=UI.poster;if(!st)return;
  const filtered=filterPosterItems(st.pool,st.gridYear||'all',!!st.strictMarked);
  const pool=[...filtered];
  if(preset==='hours'){
    pool.sort((a,b)=>(b.hours-a.hours)||(b.rating-a.rating)||((b.coverSrc?1:0)-(a.coverSrc?1:0)));
  }else if(preset==='finished'){
    pool.sort((a,b)=>{
      const fa=['finished','completed'].includes(a.status)?1:0,fb=['finished','completed'].includes(b.status)?1:0;
      return (fb-fa)||(b.rating-a.rating)||(b.hours-a.hours);
    });
  }else if(preset==='random'){
    for(let i=pool.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]];}
  }else{
    pool.sort((a,b)=>(b.rating-a.rating)||(b.hours-a.hours)||((b.coverSrc?1:0)-(a.coverSrc?1:0)));
  }
  st.slots=Array.from({length:9},(_,i)=>pool[i]?.key||'');
}

async function openPosterStudio(initialMode='grid3x3'){
  const pool=buildPosterPool();
  const curYear=String(new Date().getFullYear());
  const years=[...new Set([curYear,...pool.map(x=>x.markedYear||x.fallbackYear).filter(Boolean)])].sort((a,b)=>b.localeCompare(a));
  const hasMarkedCur=pool.some(x=>x.markedYear===curYear);
  const hasAnyMarked=pool.some(x=>!!x.markedYear);
  const defaultYear=hasMarkedCur?curYear:(years[0]||'all');
  const strictMarked=hasMarkedCur||hasAnyMarked;
  const savedTheme=(()=>{try{return localStorage.getItem('cd-card-theme')||'ember';}catch{return 'ember';}})();
  UI.poster={
    mode:initialMode==='year'?'year':'grid3x3',
    theme:savedTheme,
    preset:'top',
    year:defaultYear,
    gridYear:'all',
    strictMarked,
    yearFocus:'all',
    yearLimit:'all',
    years,
    title:'',
    titleTouched:false,
    pool,
    slots:[],
    lastCanvas:null,
    lastDataUrl:'',
  };
  UI.poster.title=posterAutoTitle(UI.poster);
  applyPosterPreset('top');
  await renderPosterStudioModal();
}

async function renderPosterCanvas(){
  const st=UI.poster;if(!st)return {canvas:null,dataUrl:''};
  try{await document.fonts?.ready;}catch{}
  const PALETTES={
    ember:{primary:'#FF6B2B',secondary:'#7C3AED',bg1:'#140B09',bg2:'#080A10'},
    obsidian:{primary:'#38BDF8',secondary:'#6366F1',bg1:'#09111E',bg2:'#070A0F'},
    gold:{primary:'#FBBF24',secondary:'#B45309',bg1:'#161108',bg2:'#090A0F'},
  };
  const pal=PALETTES[st.theme]||PALETTES.ember;
  const loadImg=srcUrl=>new Promise(resolve=>{
    if(!srcUrl)return resolve(null);
    const im=new Image();
    let done=false;
    const end=v=>{if(done)return;done=true;clearTimeout(tm);resolve(v);};
    const tm=setTimeout(()=>end(null),4000);
    if(/^https?:/i.test(srcUrl)&&!srcUrl.startsWith(location.origin))im.crossOrigin='anonymous';
    im.onload=()=>end(im.naturalWidth>0?im:null);
    im.onerror=()=>end(null);
    im.src=srcUrl;
  });

  const computeAdaptivePosterGrid=(count,innerW)=>{
    if(count<=1)return {cols:1,gap:20,tileW:Math.min(400,innerW),tileH:570};
    if(count===2)return {cols:2,gap:24,tileW:Math.min(440,Math.floor((innerW-24)/2)),tileH:600};
    if(count===3)return {cols:3,gap:20,tileW:Math.floor((innerW-40)/3),tileH:445};
    if(count===4)return {cols:2,gap:22,tileW:Math.floor((innerW-22)/2),tileH:480};
    if(count<=6)return {cols:3,gap:20,tileW:Math.floor((innerW-40)/3),tileH:440};
    if(count<=8)return {cols:4,gap:18,tileW:Math.floor((innerW-54)/4),tileH:342};
    if(count===9)return {cols:3,gap:20,tileW:Math.floor((innerW-40)/3),tileH:390};
    if(count<=12)return {cols:4,gap:18,tileW:Math.floor((innerW-54)/4),tileH:342};
    if(count<=16)return {cols:4,gap:16,tileW:Math.floor((innerW-48)/4),tileH:332};
    if(count<=25)return {cols:5,gap:14,tileW:Math.floor((innerW-56)/5),tileH:266};
    return {cols:6,gap:12,tileW:Math.floor((innerW-60)/6),tileH:222};
  };

  const isYear=st.mode==='year';
  const W=isYear?1080:1200,pad=56,innerW=W-pad*2;
  let H=isYear?1350:1420;
  let yearItems=[],yearShown=[],yearGrid=null,yearOverflow=0;

  if(isYear){
    yearItems=filterPosterItems(st.pool,st.year,!!st.strictMarked);
    if(!yearItems.length){
      H=720;
    }else if(st.yearFocus==='both'){
      H=1350;
    }else{
      let sorted=[...yearItems];
      if(st.yearFocus==='hours'){
        sorted.sort((a,b)=>(b.hours-a.hours)||(b.rating-a.rating)||((b.coverSrc?1:0)-(a.coverSrc?1:0)));
      }else if(st.yearFocus==='finished'){
        sorted=sorted.filter(x=>['finished','completed'].includes(x.status));
        sorted.sort((a,b)=>(b.rating-a.rating)||(b.hours-a.hours)||((b.coverSrc?1:0)-(a.coverSrc?1:0)));
      }else{
        sorted.sort((a,b)=>(b.rating-a.rating)||(b.hours-a.hours)||((b.coverSrc?1:0)-(a.coverSrc?1:0)));
      }
      const limRaw=st.yearLimit&&st.yearLimit!=='all'?Number(st.yearLimit):36;
      const cap=Math.min(36,Math.max(1,Number.isFinite(limRaw)?limRaw:36));
      yearShown=sorted.slice(0,cap);
      yearOverflow=Math.max(0,sorted.length-yearShown.length);
      if(!yearShown.length){
        H=720;
      }else{
        yearGrid=computeAdaptivePosterGrid(yearShown.length,innerW);
        const rows=Math.ceil(yearShown.length/yearGrid.cols);
        const gridH=rows*yearGrid.tileH+Math.max(0,rows-1)*yearGrid.gap;
        const extraFoot=yearOverflow>0?34:0;
        H=Math.max(760,318+gridH+extraFoot+78);
      }
    }
  }

  const cv=document.createElement('canvas');cv.width=W;cv.height=H;
  const ctx=cv.getContext('2d');

  const rr=(x,y,w,h,r)=>{ctx.beginPath();if(typeof ctx.roundRect==='function'){ctx.roundRect(x,y,w,h,r);return;}const k=Math.min(r,w/2,h/2);ctx.moveTo(x+k,y);ctx.arcTo(x+w,y,x+w,y+h,k);ctx.arcTo(x+w,y+h,x,y+h,k);ctx.arcTo(x,y+h,x,y,k);ctx.arcTo(x,y,x+w,y,k);ctx.closePath();};
  const drawCover=(im,x,y,w,h)=>{const s=Math.max(w/im.naturalWidth,h/im.naturalHeight);const dw=im.naturalWidth*s,dh=im.naturalHeight*s;ctx.drawImage(im,x+(w-dw)/2,y+(h-dh)/2,dw,dh);};
  const fit=(txt,maxW)=>{let s=String(txt||'');if(ctx.measureText(s).width<=maxW)return s;while(s.length>1&&ctx.measureText(s+'…').width>maxW)s=s.slice(0,-1);return s+'…';};
  const fmtHrsShort=h=>{const n=Number(h)||0;return n>=10?`${Math.round(n)}h`:(n>=1?`${n.toFixed(1).replace(/\.0$/,'')}h`:(n>0?`${Math.round(n*60)}m`:''));};
  const drawTile=(it,im,tx,ty,tileW,tileH,{badgeMode='rating',emptyTxt=''}={})=>{
    const rad=tileW<180?12:16;
    const tPx=tileW>=260?18:(tileW>=210?15.5:(tileW>=170?13.5:12));
    const sPx=tileW>=210?12:10.5;
    const pPx=tileW>=210?13:11;
    const pillH=tileW>=210?28:24;
    const pillPadX=tileW>=210?12:8;
    const txtPad=tileW>=210?14:10;
    const shadeH=Math.min(115,Math.round(tileH*0.42));

    ctx.save();rr(tx,ty,tileW,tileH,rad);ctx.fillStyle='#121622';ctx.fill();ctx.clip();
    if(im){drawCover(im,tx,ty,tileW,tileH);}
    else if(it){
      const cg=ctx.createLinearGradient(tx,ty,tx+tileW,ty+tileH);cg.addColorStop(0,'#1D2336');cg.addColorStop(1,'#0D1019');
      ctx.fillStyle=cg;ctx.fillRect(tx,ty,tileW,tileH);
      ctx.fillStyle='#94A3B8';ctx.font=`700 ${tPx+1}px ${CD_FONT_DISPLAY}`;ctx.textAlign='center';
      ctx.fillText(fit(it.title,tileW-txtPad*2),tx+tileW/2,ty+tileH/2);ctx.textAlign='left';
    }else{
      ctx.fillStyle='rgba(255,255,255,0.03)';ctx.fillRect(tx,ty,tileW,tileH);
      ctx.fillStyle='#64748B';ctx.font=`700 15px ${CD_FONT_MONO}`;ctx.textAlign='center';
      ctx.fillText(emptyTxt||'Vazio',tx+tileW/2,ty+tileH/2);ctx.textAlign='left';
    }
    const shade=ctx.createLinearGradient(0,ty+tileH-shadeH,0,ty+tileH);shade.addColorStop(0,'rgba(7,9,14,0)');shade.addColorStop(1,'rgba(7,9,14,0.95)');
    ctx.fillStyle=shade;ctx.fillRect(tx,ty+tileH-shadeH,tileW,shadeH);
    ctx.restore();
    ctx.save();rr(tx,ty,tileW,tileH,rad);ctx.strokeStyle='rgba(255,255,255,0.16)';ctx.lineWidth=1.5;ctx.stroke();ctx.restore();
    if(it){
      const hrsStr=fmtHrsShort(it.hours);
      const drawBadge=(bx,by,bTxt,strokeCol,fillCol,txtCenter=false)=>{
        ctx.font=`700 ${pPx}px ${CD_FONT_MONO}`;
        const bw=ctx.measureText(bTxt).width+pillPadX*1.6;
        const rx=txtCenter?bx:bx-bw;
        ctx.save();rr(rx,by,bw,pillH,pillH/2);ctx.fillStyle='rgba(8,10,16,0.88)';ctx.fill();
        ctx.strokeStyle=strokeCol;ctx.lineWidth=1;ctx.stroke();ctx.restore();
        ctx.fillStyle=fillCol;ctx.fillText(bTxt,rx+pillPadX*0.8,by+Math.round(pillH*0.68));
        return bw;
      };

      let dualShownTopLeft=false;
      if(badgeMode==='dual'){
        const hasR=it.rating>0;
        let rwBadge=0;
        if(hasR)rwBadge=drawBadge(tx+tileW-txtPad+2,ty+txtPad-2,`★ ${fmtRating(it.rating)}`,'#FBBF2466','#FDE68A',false);
        if(hrsStr){
          ctx.font=`700 ${pPx}px ${CD_FONT_MONO}`;
          const lwEst=ctx.measureText(`⏱ ${hrsStr}`).width+pillPadX*1.6;
          if(!hasR){
            drawBadge(tx+tileW-txtPad+2,ty+txtPad-2,`⏱ ${hrsStr}`,'#38BDF877','#7DD3FC',false);
          }else if(tileW>=200&&(lwEst+rwBadge+txtPad*2+8)<=tileW){
            drawBadge(tx+txtPad-2,ty+txtPad-2,`⏱ ${hrsStr}`,'#38BDF877','#7DD3FC',true);
            dualShownTopLeft=true;
          }
        }
      }else{
        const showHrs=(badgeMode==='hours'&&hrsStr);
        const pillTxt=showHrs?`⏱ ${hrsStr}`:(it.rating>0?`★ ${fmtRating(it.rating)}`:(hrsStr?`⏱ ${hrsStr}`:''));
        if(pillTxt)drawBadge(tx+tileW-txtPad+2,ty+txtPad-2,pillTxt,showHrs?'#38BDF877':'#FBBF2466',showHrs?'#7DD3FC':'#FDE68A',false);
      }

      const subRight=(badgeMode==='dual'?(dualShownTopLeft?'':hrsStr):(badgeMode==='hours'?(it.rating>0?`★ ${fmtRating(it.rating)}`:''):hrsStr));
      const subParts=[it.platform,subRight].filter(Boolean).join(' · ');
      ctx.fillStyle='#FFFFFF';ctx.font=`700 ${tPx}px ${CD_FONT_DISPLAY}`;
      ctx.fillText(fit(it.title,tileW-txtPad*2),tx+txtPad,ty+tileH-(subParts?(sPx+18):Math.round(txtPad*1.2)));
      if(subParts){
        ctx.fillStyle='#9AA4B8';ctx.font=`600 ${sPx}px ${CD_FONT_UI}`;
        ctx.fillText(fit(subParts,tileW-txtPad*2),tx+txtPad,ty+tileH-Math.round(txtPad*0.95));
      }
    }
  };

  const bgG=ctx.createLinearGradient(0,0,W,H);bgG.addColorStop(0,pal.bg1);bgG.addColorStop(0.55,pal.bg2);bgG.addColorStop(1,'#05070B');
  ctx.fillStyle=bgG;ctx.fillRect(0,0,W,H);
  const glow1=ctx.createRadialGradient(W*0.18,H*0.12,10,W*0.18,H*0.12,680);glow1.addColorStop(0,pal.primary+'30');glow1.addColorStop(1,'rgba(0,0,0,0)');
  ctx.fillStyle=glow1;ctx.fillRect(0,0,W,H);
  const glow2=ctx.createRadialGradient(W*0.86,H*0.82,10,W*0.86,H*0.82,620);glow2.addColorStop(0,pal.secondary+'28');glow2.addColorStop(1,'rgba(0,0,0,0)');
  ctx.fillStyle=glow2;ctx.fillRect(0,0,W,H);

  const accounts=state.settings?.accounts||[],active=accounts.find(a=>a.id===state.settings?.account);
  const playerName=active?.name||'Jogador';
  drawCinderCrestCanvas(ctx,56,49,18,pal.primary);
  ctx.fillStyle=pal.primary;ctx.font=`700 13px ${CD_FONT_MONO}`;
  const scopeTag=isYear&&st.year!=='all'?(st.strictMarked?` · MARCADOS EM ${st.year}`:` · ${st.year}`):(!isYear&&st.gridYear!=='all'?` · ${st.gridYear}`:'');
  ctx.fillText(`CINDER DECK · ${playerName.toUpperCase()}${scopeTag}`,80,64);
  ctx.fillStyle='#FFFFFF';ctx.font=`700 44px ${CD_FONT_DISPLAY}`;
  ctx.fillText(fit(st.title||posterAutoTitle(st),W-112),56,118);

  const byKey=new Map(st.pool.map(it=>[it.key,it]));
  if(!isYear){
    const picks=st.slots.map(k=>byKey.get(k)||null);
    const imgs=await Promise.all(picks.map(it=>loadImg(it?.coverSrc||'')));
    const pad=56,gap=20,startY=154;
    const tileW=Math.floor((W-pad*2-gap*2)/3),tileH=382;
    const bMode=st.preset==='hours'?'hours':'rating';
    for(let i=0;i<9;i++){
      const row=Math.floor(i/3),col=i%3;
      drawTile(picks[i],imgs[i],pad+col*(tileW+gap),startY+row*(tileH+gap),tileW,tileH,{badgeMode:bMode,emptyTxt:`Slot #${i+1} vazio`});
    }
  }else{
    const items=yearItems;
    const finCnt=items.filter(x=>['finished','completed'].includes(x.status)).length;
    const rated=items.filter(x=>x.rating>0);
    const avg=rated.length?(rated.reduce((s,x)=>s+x.rating,0)/rated.length).toFixed(1):'—';
    const hrsTot=Math.round(items.reduce((s,x)=>s+x.hours,0)*10)/10;
    const favCnt=rated.filter(x=>x.rating>=4.5).length;
    const yrTag=st.year==='all'?'GERAL':st.year;

    const kpis=[
      [`JOGOS DE ${yrTag}`,String(items.length),finCnt?`${finCnt} finalizado(s)`:'Marcados neste ano'],
      ['HORAS NO PERÍODO',hrsTot?`${hrsTot}h`:'—',`${items.filter(x=>x.hours>0).length} jogo(s) com horas`],
      ['NOTA MÉDIA',avg==='—'?'—':`${avg} ★`,`${rated.length} avaliação(ões)`],
      ['DESTAQUES (4.5★+)',String(favCnt),'Notas de elite'],
    ];
    const kGap=16,kW=Math.floor((innerW-kGap*3)/4),kY=150,kH=104;
    kpis.forEach(([lbl,val,sub],i)=>{
      const kx=pad+i*(kW+kGap);
      ctx.save();rr(kx,kY,kW,kH,16);ctx.fillStyle='rgba(255,255,255,0.045)';ctx.fill();ctx.strokeStyle='rgba(255,255,255,0.12)';ctx.lineWidth=1;ctx.stroke();ctx.restore();
      ctx.fillStyle=pal.primary;ctx.font=`700 10px ${CD_FONT_MONO}`;ctx.fillText(fit(lbl,kW-28),kx+16,kY+26);
      ctx.fillStyle='#FFFFFF';ctx.font=`700 28px ${CD_FONT_DISPLAY}`;ctx.fillText(fit(val,kW-28),kx+16,kY+62);
      ctx.fillStyle='#9AA4B8';ctx.font=`600 12px ${CD_FONT_UI}`;ctx.fillText(fit(sub,kW-28),kx+16,kY+86);
    });

    if(!items.length){
      ctx.save();rr(pad,294,innerW,260,20);ctx.fillStyle='rgba(255,255,255,0.03)';ctx.fill();ctx.strokeStyle='rgba(255,255,255,0.12)';ctx.lineWidth=1;ctx.stroke();ctx.restore();
      ctx.fillStyle='#E2E8F0';ctx.font=`700 22px ${CD_FONT_DISPLAY}`;ctx.textAlign='center';
      ctx.fillText(`Nenhum jogo marcado com ${st.year} em "Quando jogou?".`,W/2,405);
      ctx.fillStyle='#94A3B8';ctx.font=`500 15px ${CD_FONT_UI}`;
      ctx.fillText('Edite suas reviews colocando o ano no campo "Quando jogou?" ou desmarque o filtro estrito.',W/2,442);
      ctx.textAlign='left';
    }else if(st.yearFocus==='both'){
      const topRated=[...items].sort((a,b)=>(b.rating-a.rating)||(b.hours-a.hours)||((b.coverSrc?1:0)-(a.coverSrc?1:0))).slice(0,3);
      const topPlayed=[...items].sort((a,b)=>(b.hours-a.hours)||(b.rating-a.rating)||((b.coverSrc?1:0)-(a.coverSrc?1:0))).slice(0,3);
      const [imgsR,imgsH]=await Promise.all([
        Promise.all(topRated.map(it=>loadImg(it.coverSrc||''))),
        Promise.all(topPlayed.map(it=>loadImg(it.coverSrc||''))),
      ]);
      const cGap=20,colW=Math.floor((innerW-cGap*2)/3),colH=430;
      const yrText=st.year==='all'?'':` DE ${st.year}`;
      ctx.fillStyle='#FDE68A';ctx.font=`700 14px ${CD_FONT_MONO}`;
      ctx.fillText(`⭐ MELHORES NOTAS${yrText}`,pad,292);
      const rRowW=topRated.length*colW+Math.max(0,topRated.length-1)*cGap;
      const rRowX=pad+Math.round((innerW-rRowW)/2);
      for(let i=0;i<topRated.length;i++)drawTile(topRated[i],imgsR[i],rRowX+i*(colW+cGap),308,colW,colH,{badgeMode:'rating'});

      ctx.fillStyle='#7DD3FC';ctx.font=`700 14px ${CD_FONT_MONO}`;
      ctx.fillText(`⏱ MAIS JOGADOS${yrText}`,pad,776);
      const hRowW=topPlayed.length*colW+Math.max(0,topPlayed.length-1)*cGap;
      const hRowX=pad+Math.round((innerW-hRowW)/2);
      for(let i=0;i<topPlayed.length;i++)drawTile(topPlayed[i],imgsH[i],hRowX+i*(colW+cGap),792,colW,colH,{badgeMode:'hours'});
    }else if(!yearShown.length){
      ctx.save();rr(pad,294,innerW,260,20);ctx.fillStyle='rgba(255,255,255,0.03)';ctx.fill();ctx.strokeStyle='rgba(255,255,255,0.12)';ctx.lineWidth=1;ctx.stroke();ctx.restore();
      ctx.fillStyle='#E2E8F0';ctx.font=`700 22px ${CD_FONT_DISPLAY}`;ctx.textAlign='center';
      ctx.fillText('Nenhum jogo zerado encontrado neste filtro.',W/2,405);
      ctx.fillStyle='#94A3B8';ctx.font=`500 15px ${CD_FONT_UI}`;
      ctx.fillText('Escolha "Todos do Ano" ou marque o status Zerei / 100% nas suas reviews.',W/2,442);
      ctx.textAlign='left';
    }else{
      const yrText=st.year==='all'?'':(st.yearFocus==='finished'?` EM ${st.year}`:` DE ${st.year}`);
      const headLabel=st.yearFocus==='hours'?`⏱ MAIS JOGADOS${yrText} (${yearShown.length})`:(st.yearFocus==='finished'?`🏁 ZERADOS${yrText} (${yearShown.length})`:(st.yearFocus==='rating'?`⭐ MELHORES NOTAS${yrText} (${yearShown.length})`:`🎮 JOGADOS${yrText||' NO PERÍODO'} (${yearShown.length})`));
      ctx.fillStyle=st.yearFocus==='hours'?'#7DD3FC':'#E2E8F0';ctx.font=`700 15px ${CD_FONT_MONO}`;
      ctx.fillText(headLabel,pad,298);

      const imgs=await Promise.all(yearShown.map(it=>loadImg(it.coverSrc||'')));
      const {cols,gap,tileW,tileH}=yearGrid;
      const startY=318;
      const bMode=st.yearFocus==='hours'?'hours':(st.yearFocus==='all'?'dual':'rating');
      const totalRows=Math.ceil(yearShown.length/cols);
      for(let r=0;r<totalRows;r++){
        const rowCount=Math.min(cols,yearShown.length-r*cols);
        const rowW=rowCount*tileW+Math.max(0,rowCount-1)*gap;
        const rowX=pad+Math.round((innerW-rowW)/2);
        const rowY=startY+r*(tileH+gap);
        for(let c=0;c<rowCount;c++){
          const idx=r*cols+c;
          drawTile(yearShown[idx],imgs[idx],rowX+c*(tileW+gap),rowY,tileW,tileH,{badgeMode:bMode});
        }
      }
      if(yearOverflow>0){
        ctx.fillStyle='#94A3B8';ctx.font=`600 13px ${CD_FONT_UI}`;ctx.textAlign='center';
        ctx.fillText(`+ ${yearOverflow} outro(s) jogo(s) em ${st.year==='all'?'sua coleção':st.year}`,W/2,H-64);
        ctx.textAlign='left';
      }
    }
  }

  drawCinderCrestCanvas(ctx,56,H-48,18,pal.primary);
  ctx.fillStyle='#A8998E';ctx.font=`500 12px ${CD_FONT_MONO}`;
  ctx.fillText('Cinder Deck · Poster Studio',80,H-36);
  ctx.textAlign='right';ctx.fillText('Gerado em '+new Date().toLocaleDateString('pt-BR'),W-56,H-36);ctx.textAlign='left';

  let dataUrl='';try{dataUrl=cv.toDataURL('image/png');}catch{}
  st.lastCanvas=cv;st.lastDataUrl=dataUrl;
  return {canvas:cv,dataUrl};
}

async function refreshPosterCanvasPreview(){
  const st=UI.poster;if(!st)return;
  const img=$('#cd-poster-preview-img');
  if(img)img.style.opacity='0.5';
  const {dataUrl}=await renderPosterCanvas();
  if(!UI.poster||UI.poster!==st)return;
  const curImg=$('#cd-poster-preview-img');
  if(curImg&&dataUrl){curImg.src=dataUrl;curImg.style.opacity='1';}
}

async function renderPosterStudioModal(){
  const st=UI.poster;if(!st)return;
  const {dataUrl}=await renderPosterCanvas();
  if(!UI.poster||UI.poster!==st)return;
  const isYear=st.mode==='year';
  const activeYear=isYear?st.year:(st.gridYear||'all');
  const poolForSlots=isYear?st.pool:filterPosterItems(st.pool,st.gridYear||'all',!!st.strictMarked);
  const slotPool=poolForSlots.length?poolForSlots:st.pool;
  const optsHtml=selected=>`<option value="">— Slot vazio —</option>`+slotPool.map(it=>`<option value="${esc(it.key)}" ${it.key===selected?'selected':''}>${esc(it.title)}${it.rating?` (★ ${fmtRating(it.rating)})`:''}${it.hours>=1?` · ${Math.round(it.hours)}h`:''}</option>`).join('');
  const markedCount=st.pool.filter(x=>activeYear==='all'||x.markedYear===activeYear).length;
  const strictBox=activeYear!=='all'?`<label class="check-row cd-poster-strict"><input type="checkbox" id="cd-poster-strict" ${st.strictMarked?'checked':''}><span>Só jogos onde coloquei <b>${esc(activeYear)}</b> em "Quando jogou?" (${markedCount})</span></label>`:'';

  const yearMatchedCount=filterPosterItems(st.pool,st.year,!!st.strictMarked).length;
  const controlsHtml=isYear
    ?`<div class="cd-poster-ctrl-row"><label class="rv-field"><span>Ano da Retrospectiva</span><select class="inp" id="cd-poster-year"><option value="all" ${st.year==='all'?'selected':''}>Todos os anos</option>${st.years.map(y=>`<option value="${esc(y)}" ${st.year===y?'selected':''}>${esc(y)}</option>`).join('')}</select></label>${strictBox}</div>
      <div class="cd-poster-presets"><span>Mostrar no card:</span>${[['all','🎮 Todos do Ano'],['hours','⏱ Mais Jogados'],['rating','⭐ Melhores Notas'],['finished','🏁 Zerados'],['both','🏆 Top 3 + Top 3']].map(([k,l])=>`<button type="button" class="btn btn-sm ${st.yearFocus===k?'btn-primary':'btn-ghost'}" data-act="poster-focus" data-focus="${k}">${l}</button>`).join('')}</div>
      ${st.yearFocus!=='both'?`<label class="rv-field"><span>Quantidade no card</span><select class="inp" id="cd-poster-limit"><option value="all" ${st.yearLimit==='all'?'selected':''}>Automático (todos os ${yearMatchedCount} jogos)</option><option value="6" ${st.yearLimit==='6'?'selected':''}>Top 6</option><option value="9" ${st.yearLimit==='9'?'selected':''}>Top 9</option><option value="12" ${st.yearLimit==='12'?'selected':''}>Top 12</option><option value="16" ${st.yearLimit==='16'?'selected':''}>Top 16</option></select></label>`:''}`
    :`<div class="cd-poster-ctrl-row"><label class="rv-field"><span>Filtrar por Ano</span><select class="inp" id="cd-poster-grid-year"><option value="all" ${st.gridYear==='all'?'selected':''}>Todos os anos</option>${st.years.map(y=>`<option value="${esc(y)}" ${st.gridYear===y?'selected':''}>Somente ${esc(y)}</option>`).join('')}</select></label>${strictBox}</div>
      <div class="cd-poster-presets"><span>Preencher 3×3:</span>${[['top','⭐ Melhores Notas'],['hours','⏱ Mais Jogados'],['finished','🏁 Zerados'],['random','🎲 Aleatório']].map(([k,l])=>`<button type="button" class="btn btn-sm ${st.preset===k?'btn-primary':'btn-ghost'}" data-act="poster-preset" data-preset="${k}">${l}</button>`).join('')}</div>
      <div class="cd-poster-slots">${st.slots.map((val,i)=>`<label class="cd-poster-slot"><small>#${i+1}</small><select class="inp" data-poster-slot="${i}">${optsHtml(val)}</select></label>`).join('')}</div>`;

  modal(`<div class="sheet dlg cd-poster-modal" role="dialog" aria-modal="true" aria-label="Gerador de Poster PNG">
    <button class="icon-btn close" data-act="close" aria-label="Fechar">${I.x}</button>
    <div class="cd-poster-head">
      <div>
        <h2>🖼️ Gerador de Poster 3×3 &amp; Retrospectiva</h2>
        <p class="muted" style="font-size:.82rem;margin:2px 0 0">Monte seu quadro com os melhores e mais jogados de cada ano e baixe em PNG pronto para postar.</p>
      </div>
      <div class="cd-card-opt-grp">
        <button type="button" class="btn btn-sm ${!isYear?'btn-primary':'btn-ghost'}" data-act="poster-mode" data-mode="grid3x3">🏆 Grade 3×3 (9 Jogos)</button>
        <button type="button" class="btn btn-sm ${isYear?'btn-primary':'btn-ghost'}" data-act="poster-mode" data-mode="year">📅 Retrospectiva do Ano</button>
      </div>
    </div>
    <div class="cd-poster-grid">
      <div class="cd-poster-side">
        <label class="rv-field"><span>Título do Poster</span><input class="inp" id="cd-poster-title" value="${esc(st.title)}" maxlength="60"></label>
        <div class="cd-card-opt-grp" style="flex-wrap:wrap">
          <span>Estilo:</span>
          ${[['ember','🔥 Cinder Ember'],['obsidian','❄️ Obsidian Ice'],['gold','🏆 Gold Edition']].map(([tk,tl])=>`<button type="button" class="btn btn-sm ${st.theme===tk?'btn-primary':'btn-ghost'}" data-act="poster-theme" data-thm="${tk}">${tl}</button>`).join('')}
        </div>
        ${controlsHtml}
      </div>
      <div class="cd-poster-prev">
        ${dataUrl?`<img id="cd-poster-preview-img" src="${dataUrl}" alt="Prévia do Poster PNG">`:`<p class="note">Sem prévia disponível.</p>`}
      </div>
    </div>
    <div class="dlg-foot">
      <button type="button" class="btn btn-ghost" data-act="close">Fechar</button>
      <button type="button" class="btn btn-ghost" data-act="poster-copy">📋 Copiar PNG</button>
      <button type="button" class="btn btn-primary" data-act="poster-dl">⬇ Baixar PNG</button>
    </div>
  </div>`,'poster-studio');

  $('#cd-poster-title')?.addEventListener('input',e=>{
    if(!UI.poster)return;
    UI.poster.title=e.target.value;
    UI.poster.titleTouched=true;
    clearTimeout(UI.poster._t);
    UI.poster._t=setTimeout(()=>refreshPosterCanvasPreview(),180);
  });
}

function downloadPosterPNG(){
  const st=UI.poster;if(!st?.lastDataUrl)return toast('Aguarde a prévia carregar.',true);
  const name=st.mode==='year'?`cinder-retrospectiva-${st.year||'geral'}.png`:'cinder-top9-3x3.png';
  const a=document.createElement('a');a.download=name;a.href=st.lastDataUrl;a.click();
  toast('Poster PNG baixado!');
}

async function copyPosterPNG(){
  const cv=UI.poster?.lastCanvas;if(!cv)return;
  const ok=await copyCanvasImage(cv,UI.poster?.lastDataUrl||'');
  toast(ok?'Poster copiado! Cole no Discord, Instagram ou WhatsApp com Ctrl+V.':'Não foi possível copiar automaticamente — use Baixar PNG.',!ok);
}

/* ========== CRIADOR DE TIER LIST INTERATIVA ========== */
const TL_DEFAULT_ROWS=[
  {id:'S',label:'S',subtitle:'Obra-Prima',color:'#ef4444',items:[]},
  {id:'A',label:'A',subtitle:'Excelente',color:'#f97316',items:[]},
  {id:'B',label:'B',subtitle:'Muito Bom',color:'#eab308',items:[]},
  {id:'C',label:'C',subtitle:'Legal',color:'#22c55e',items:[]},
  {id:'D',label:'D',subtitle:'Esquecível',color:'#3b82f6',items:[]},
];
const TL_COLOR_PRESETS=['#ef4444','#f97316','#eab308','#22c55e','#3b82f6','#8b5cf6','#ec4899','#14b8a6','#64748b','#f43f5e'];
let _tlSaveTimer=null;

function tierContrastColor(hex){
  const m=String(hex||'').match(/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i);
  if(!m)return '#ffffff';
  const r=parseInt(m[1],16),g=parseInt(m[2],16),b=parseInt(m[3],16);
  const lum=(0.299*r+0.587*g+0.114*b)/255;
  return lum>0.62?'#0b0d12':'#ffffff';
}

function tierDefaultDraft(){
  const savedTheme=(()=>{try{return localStorage.getItem('cd-card-theme')||'ember';}catch{return 'ember';}})();
  return {
    id:'',
    title:'Minha Tier List Gamer',
    theme:savedTheme,
    showTitles:true,
    rows:TL_DEFAULT_ROWS.map(r=>({...r,items:[]})),
  };
}

function cloneTierItem(it){
  return {
    id:it.id||'',
    title:it.title||'Minha Tier List',
    theme:it.theme||'ember',
    showTitles:it.showTitles!==false,
    rows:(Array.isArray(it.rows)&&it.rows.length?it.rows:TL_DEFAULT_ROWS).map((r,i)=>({
      id:r.id||('tier_'+i),
      label:r.label||'?',
      subtitle:r.subtitle||'',
      color:r.color||TL_DEFAULT_ROWS[i%TL_DEFAULT_ROWS.length].color,
      items:Array.isArray(r.items)?[...r.items]:[],
    })),
  };
}

function ensureTierState(){
  const lists=S.tierLists||[];
  if(!UI.tl){
    const first=lists[0];
    UI.tl={
      draft:first?cloneTierItem(first):tierDefaultDraft(),
      poolQ:'',
      poolFilter:'all',
      poolYear:'all',
      poolLimit:60,
      selectedKey:'',
      dragKey:'',
      editingRowIdx:-1,
      dirty:false,
      saving:false,
      savedAt:first?Date.now():0,
      hideEmptyPng:true,
    };
    return UI.tl;
  }
  if(UI.tl.draft?.id&&!lists.some(x=>x.id===UI.tl.draft.id)){
    const next=lists[0];
    UI.tl.draft=next?cloneTierItem(next):tierDefaultDraft();
    UI.tl.dirty=false;
    UI.tl.editingRowIdx=-1;
    UI.tl.selectedKey='';
  }
  return UI.tl;
}

function selectTierListById(id){
  ensureTierState();
  if(!id){
    UI.tl.draft=tierDefaultDraft();
    UI.tl.dirty=false;
    UI.tl.editingRowIdx=-1;
    UI.tl.selectedKey='';
    render();
    return;
  }
  const found=(S.tierLists||[]).find(x=>x.id===id);
  if(!found)return;
  UI.tl.draft=cloneTierItem(found);
  UI.tl.dirty=false;
  UI.tl.editingRowIdx=-1;
  UI.tl.selectedKey='';
  render();
}

function createNewTierList(){
  ensureTierState();
  clearTimeout(_tlSaveTimer);
  const count=(S.tierLists||[]).length+1;
  const d=tierDefaultDraft();
  d.title=count>1?`Minha Tier List #${count}`:'Minha Tier List Gamer';
  UI.tl.draft=d;
  UI.tl.dirty=true;
  UI.tl.editingRowIdx=-1;
  UI.tl.selectedKey='';
  UI.tl.savedAt=0;
  render();
  setTimeout(()=>{const inp=$('#tl-title');inp?.focus();inp?.select();},20);
}

async function saveActiveTierList({quiet=true}={}){
  const st=ensureTierState();
  clearTimeout(_tlSaveTimer);
  st.saving=true;
  updateTierSaveBadge();
  try{
    const wasNew=!st.draft.id;
    const r=await api('tier-lists-save',st.draft);
    if(r?.item){
      st.draft.id=r.item.id;
      st.draft.title=r.item.title;
    }
    if(Array.isArray(r?.items))S.tierLists=r.items;
    st.dirty=false;
    st.savedAt=Date.now();
    if(!quiet)toast(r?.message||'Tier List salva!');
    if(wasNew&&UI.view==='reviews'&&UI.reviewsTab==='tierlist')render();
  }catch(e){
    toast(e.message||'Erro ao salvar Tier List.',true);
  }finally{
    st.saving=false;
    updateTierSaveBadge();
  }
}

function scheduleTierAutoSave(){
  clearTimeout(_tlSaveTimer);
  updateTierSaveBadge();
  _tlSaveTimer=setTimeout(()=>{saveActiveTierList({quiet:true});},750);
}

function updateTierSaveBadge(){
  const el=$('#tl-save-status');
  if(!el||!UI.tl)return;
  if(UI.tl.saving){el.textContent='Salvando…';el.className='cd-tl-status saving';}
  else if(UI.tl.dirty){el.textContent='Alterações pendentes';el.className='cd-tl-status dirty';}
  else if(UI.tl.draft?.id){el.textContent='✓ Salva';el.className='cd-tl-status saved';}
  else{el.textContent='Rascunho local';el.className='cd-tl-status';}
}

function deleteActiveTierList(){
  const st=ensureTierState();
  const id=st.draft?.id;
  if(!id)return;
  if(!confirm(`Excluir a Tier List "${st.draft.title}"?`))return;
  task(async()=>{
    const r=await api('tier-lists-delete',{id});
    S.tierLists=Array.isArray(r?.items)?r.items:[];
    const next=S.tierLists[0];
    st.draft=next?cloneTierItem(next):tierDefaultDraft();
    st.dirty=false;
    st.editingRowIdx=-1;
    st.selectedKey='';
    render();
    toast(r?.message||'Tier List removida.');
  },'Excluindo Tier List…');
}

function tierPoolData(){
  const list=buildPosterPool();
  const byKey=new Map(list.map(it=>[it.key,it]));
  const years=[...new Set(list.map(x=>x.markedYear||x.fallbackYear).filter(Boolean))].sort((a,b)=>b.localeCompare(a));
  return {list,byKey,years};
}

function tierFilteredPool(poolList,rankedSet){
  const st=ensureTierState();
  const normQ=String(st.poolQ||'').trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  return poolList.filter(it=>{
    if(rankedSet.has(it.key))return false;
    if(st.poolFilter==='rated'&&!(it.rating>0))return false;
    if(st.poolFilter==='finished'&&!['finished','completed'].includes(it.status))return false;
    if(st.poolFilter==='playing'&&it.status!=='playing')return false;
    if(st.poolFilter==='external'&&it.kind!=='external')return false;
    if(st.poolYear&&st.poolYear!=='all'&&(it.year||it.fallbackYear)!==st.poolYear)return false;
    if(normQ){
      const hay=`${it.title} ${it.platform} ${it.year}`.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
      if(!hay.includes(normQ))return false;
    }
    return true;
  });
}

function tierMoveItem(key,targetRowIdx,insertBeforeKey=null,insertAfter=false){
  const st=ensureTierState();
  if(!key)return;
  for(const r of st.draft.rows){
    r.items=r.items.filter(k=>k!==key);
  }
  if(targetRowIdx>=0&&targetRowIdx<st.draft.rows.length){
    const arr=st.draft.rows[targetRowIdx].items;
    if(insertBeforeKey){
      const pos=arr.indexOf(insertBeforeKey);
      if(pos>=0)arr.splice(insertAfter?pos+1:pos,0,key);
      else arr.push(key);
    }else{
      arr.push(key);
    }
  }
  st.selectedKey='';
  st.dirty=true;
  scheduleTierAutoSave();
  render();
}

function tierAutoFill(mode='rating'){
  const st=ensureTierState();
  const {list}=tierPoolData();
  const onlyFin=mode==='finished';
  const candidates=list.filter(it=>onlyFin?['finished','completed'].includes(it.status):(it.rating>0));
  if(!candidates.length){
    toast(onlyFin?'Nenhum jogo marcado como Finalizado ou 100% ainda.':'Avalie alguns jogos com estrelas primeiro para preencher automaticamente.',true);
    return;
  }
  candidates.sort((a,b)=>(b.rating-a.rating)||(b.hours-a.hours)||a.title.localeCompare(b.title));
  const rows=st.draft.rows;
  for(const r of rows)r.items=[];
  const maxRow=rows.length-1;
  for(const it of candidates){
    let idx=maxRow;
    if(it.rating>=4.5)idx=0;
    else if(it.rating>=4.0)idx=1;
    else if(it.rating>=3.0)idx=2;
    else if(it.rating>=2.0)idx=3;
    else idx=maxRow;
    rows[Math.min(idx,maxRow)].items.push(it.key);
  }
  st.selectedKey='';
  st.dirty=true;
  scheduleTierAutoSave();
  render();
  toast(`${candidates.length} jogo(s) distribuído(s) na Tier List!`);
}

function tierClearAll(){
  const st=ensureTierState();
  const total=st.draft.rows.reduce((s,r)=>s+r.items.length,0);
  if(!total)return;
  if(!confirm('Mover todos os jogos de volta para os disponíveis?'))return;
  for(const r of st.draft.rows)r.items=[];
  st.selectedKey='';
  st.dirty=true;
  scheduleTierAutoSave();
  render();
}

function tierAddRow(){
  const st=ensureTierState();
  if(st.draft.rows.length>=10)return toast('Limite de 10 tiers atingido.',true);
  const idx=st.draft.rows.length;
  const labels=['S','A','B','C','D','E','F','G','H','I'];
  const lbl=labels[idx]||`T${idx+1}`;
  st.draft.rows.push({
    id:'tier_'+Date.now().toString(36),
    label:lbl,
    subtitle:'',
    color:TL_COLOR_PRESETS[idx%TL_COLOR_PRESETS.length],
    items:[],
  });
  st.editingRowIdx=idx;
  st.dirty=true;
  scheduleTierAutoSave();
  render();
}

function tierMoveRow(idx,dir){
  const st=ensureTierState();
  const to=idx+dir;
  if(idx<0||to<0||to>=st.draft.rows.length)return;
  const rows=st.draft.rows;
  [rows[idx],rows[to]]=[rows[to],rows[idx]];
  if(st.editingRowIdx===idx)st.editingRowIdx=to;
  else if(st.editingRowIdx===to)st.editingRowIdx=idx;
  st.dirty=true;
  scheduleTierAutoSave();
  render();
}

function tierDeleteRow(idx){
  const st=ensureTierState();
  if(st.draft.rows.length<=1)return toast('A Tier List precisa ter pelo menos 1 tier.',true);
  const row=st.draft.rows[idx];
  if(!row)return;
  if(row.items.length&&!confirm(`Remover o tier "${row.label}"? Os ${row.items.length} jogos voltarão para os disponíveis.`))return;
  st.draft.rows.splice(idx,1);
  if(st.editingRowIdx===idx)st.editingRowIdx=-1;
  else if(st.editingRowIdx>idx)st.editingRowIdx--;
  st.dirty=true;
  scheduleTierAutoSave();
  render();
}

function renderTierTile(it,rowLoc){
  const st=ensureTierState();
  const sel=st.selectedKey===it.key;
  const covHtml=it.coverSrc
    ?`<img src="${esc(it.coverSrc)}" alt="${esc(it.title)}" loading="lazy" draggable="false">`
    :`<div class="art-gen cd-tl-artgen" style="--h:${hueOf(it.title)}"><span class="ag-p">${esc(it.platform||'Jogo')}</span><b class="ag-t">${esc(it.title)}</b></div>`;
  const inRow=rowLoc!=='pool';
  const showCap=st.draft.showTitles!==false||!it.coverSrc;
  return `<div class="cd-tl-tile ${sel?'is-selected':''}" draggable="true" data-act="tl-select" data-key="${esc(it.key)}" data-tl-key="${esc(it.key)}" data-tl-row="${esc(rowLoc)}" title="${esc(it.title)}${it.rating?` · ★ ${fmtRating(it.rating)}`:''}">
    ${covHtml}
    ${it.rating>0?`<span class="cd-tl-tile-star">★ ${fmtRating(it.rating)}</span>`:''}
    ${inRow?`<button type="button" class="cd-tl-tile-rm" data-act="tl-unrank" data-key="${esc(it.key)}" title="Tirar deste tier" aria-label="Remover ${esc(it.title)}">×</button>`:''}
    ${showCap?`<span class="cd-tl-tile-cap">${esc(it.title)}</span>`:''}
  </div>`;
}

function tierPoolBodyHtml(filtered,limit){
  const shown=filtered.slice(0,limit);
  if(!shown.length)return `<p class="cd-tl-empty-hint">Nenhum jogo disponível neste filtro.</p>`;
  const more=filtered.length>shown.length?`<div class="cd-tl-pool-more"><button type="button" class="btn btn-ghost btn-sm" data-act="tl-pool-more">Mostrar mais (${filtered.length-shown.length} restantes)</button></div>`:'';
  return shown.map(it=>renderTierTile(it,'pool')).join('')+more;
}

function refreshTierPoolDom(){
  const st=ensureTierState();
  const {list}=tierPoolData();
  const rankedSet=new Set(st.draft.rows.flatMap(r=>r.items));
  const filtered=tierFilteredPool(list,rankedSet);
  const grid=$('#cd-tl-pool-grid');
  if(grid)grid.innerHTML=tierPoolBodyHtml(filtered,st.poolLimit||60);
  const cnt=$('#cd-tl-pool-count');
  if(cnt)cnt.textContent=`(${filtered.length})`;
}

function tierListView(){
  const st=ensureTierState();
  const d=st.draft;
  const lists=S.tierLists||[];
  const {list:poolList,byKey,years}=tierPoolData();
  const rankedSet=new Set();
  for(const r of d.rows)for(const k of r.items)if(byKey.has(k))rankedSet.add(k);
  const filteredPool=tierFilteredPool(poolList,rankedSet);
  const totalRanked=rankedSet.size;
  const selectedItem=st.selectedKey?byKey.get(st.selectedKey):null;
  const selectedInBoard=selectedItem?d.rows.some(r=>r.items.includes(st.selectedKey)):false;
  const statusText=st.saving?'Salvando…':(st.dirty?'Alterações pendentes':(d.id?'✓ Salva':'Rascunho local'));
  const statusCls=st.saving?'saving':(st.dirty?'dirty':(d.id?'saved':''));

  const listOpts=(!d.id?[`<option value="" selected>✨ Nova Tier List (não salva)</option>`]:[])
    .concat(lists.map(x=>`<option value="${esc(x.id)}" ${x.id===d.id?'selected':''}>${esc(x.title)} (${x.rows.reduce((s,r)=>s+r.items.length,0)} jogos)</option>`))
    .join('');

  return `<div class="cd-tl-wrap">
    <div class="cd-tl-topbar">
      <div class="cd-tl-top-l">
        <select class="inp cd-tl-sel" id="tl-list-sel" aria-label="Selecionar Tier List salva">${listOpts}</select>
        <input class="inp cd-tl-title-inp" id="tl-title" value="${esc(d.title)}" maxlength="80" placeholder="Título da Tier List…" aria-label="Título da Tier List">
        <button type="button" class="btn btn-ghost btn-sm" data-act="tl-new" title="Criar nova Tier List">${I.plus} Nova</button>
        ${d.id?`<button type="button" class="btn btn-ghost btn-sm" data-act="tl-del" title="Excluir esta Tier List">${I.trash}</button>`:''}
      </div>
      <div class="cd-tl-top-r">
        <span id="tl-save-status" class="cd-tl-status ${statusCls}">${statusText}</span>
        <button type="button" class="btn btn-ghost btn-sm" data-act="tl-save">💾 Salvar</button>
        <button type="button" class="btn btn-primary btn-sm" data-act="tl-export-png">📸 Exportar PNG</button>
      </div>
    </div>

    <div class="cd-tl-tools">
      <div class="cd-tl-tool-grp">
        <span class="cd-tl-tool-lbl">Preencher rápido:</span>
        <button type="button" class="btn btn-ghost btn-sm" data-act="tl-autofill" data-mode="rating">★ Por Nota</button>
        <button type="button" class="btn btn-ghost btn-sm" data-act="tl-autofill" data-mode="finished">🏁 Zerados</button>
        ${totalRanked?`<button type="button" class="btn btn-ghost btn-sm" data-act="tl-clear">🧹 Limpar</button>`:''}
      </div>
      <div class="cd-tl-tool-grp">
        <span class="cd-tl-tool-lbl">Estilo:</span>
        ${[['ember','🔥 Ember'],['obsidian','❄️ Obsidian'],['gold','🏆 Gold']].map(([tk,tl])=>`<button type="button" class="btn btn-sm ${d.theme===tk?'btn-primary':'btn-ghost'}" data-act="tl-theme" data-thm="${tk}">${tl}</button>`).join('')}
        <label class="cd-tl-chk"><input type="checkbox" id="tl-show-titles" ${d.showTitles!==false?'checked':''}><span>Nomes nas capas</span></label>
      </div>
    </div>

    ${selectedItem?`<div class="cd-tl-quickbar" role="region" aria-label="Mover jogo selecionado">
      <span class="cd-tl-quick-lbl">Selecionado: <b>${esc(selectedItem.title)}</b> — clique no tier de destino:</span>
      <div class="cd-tl-quick-btns">
        ${d.rows.map((r,idx)=>`<button type="button" class="cd-tl-qbtn" data-act="tl-place" data-row="${idx}" style="background:${esc(r.color)};color:${tierContrastColor(r.color)}">${esc(r.label)}</button>`).join('')}
        ${selectedInBoard?`<button type="button" class="btn btn-ghost btn-sm" data-act="tl-place" data-row="pool">↩ Tirar do quadro</button>`:''}
        <button type="button" class="btn btn-ghost btn-sm" data-act="tl-deselect" aria-label="Cancelar seleção">✕</button>
      </div>
    </div>`:''}

    <section class="cd-tl-board cd-tl-theme-${esc(d.theme||'ember')}" aria-label="Quadro da Tier List">
      ${d.rows.map((row,idx)=>{
        const rowTiles=row.items.map(k=>byKey.get(k)).filter(Boolean);
        const fg=tierContrastColor(row.color);
        const isEditing=st.editingRowIdx===idx;
        return `<div class="cd-tl-row-wrap">
          <div class="cd-tl-row" data-tl-row="${idx}">
            <div class="cd-tl-badge ${st.selectedKey?'is-pickable':''}" style="background:${esc(row.color)};color:${fg}" ${st.selectedKey?`data-act="tl-place" data-row="${idx}" title="Mover ${esc(selectedItem?.title||'')} para ${esc(row.label)}"`:''}>
              <b>${esc(row.label)}</b>
              <small>${esc(row.subtitle)}</small>
              <div class="cd-tl-row-tools">
                <button type="button" data-act="tl-row-edit" data-row="${idx}" title="Editar nome/cor">✎</button>
                <button type="button" data-act="tl-row-up" data-row="${idx}" title="Subir tier" ${idx===0?'disabled':''}>↑</button>
                <button type="button" data-act="tl-row-down" data-row="${idx}" title="Descer tier" ${idx===d.rows.length-1?'disabled':''}>↓</button>
                <button type="button" data-act="tl-row-del" data-row="${idx}" title="Remover tier" ${d.rows.length<=1?'disabled':''}>×</button>
              </div>
            </div>
            <div class="cd-tl-drop" data-tl-drop="${idx}">
              ${rowTiles.length?rowTiles.map(it=>renderTierTile(it,String(idx))).join(''):`<span class="cd-tl-empty-hint">${st.selectedKey?'Clique no bloco colorido à esquerda para colocar aqui':'Arraste capas para este tier ou clique em um jogo abaixo'}</span>`}
            </div>
          </div>
          ${isEditing?`<div class="cd-tl-row-editor">
            <label>Rótulo <input class="inp" id="tl-edit-label" value="${esc(row.label)}" maxlength="16"></label>
            <label>Subtítulo <input class="inp" id="tl-edit-sub" value="${esc(row.subtitle)}" maxlength="32" placeholder="Opcional"></label>
            <div class="cd-tl-swatches">
              ${TL_COLOR_PRESETS.map(c=>`<button type="button" class="cd-tl-swatch ${row.color.toLowerCase()===c?'on':''}" style="background:${c}" data-act="tl-row-color" data-row="${idx}" data-c="${c}" aria-label="Cor ${c}"></button>`).join('')}
              <input type="color" id="tl-edit-color" value="${esc(row.color)}" title="Cor personalizada">
            </div>
            <button type="button" class="btn btn-primary btn-sm" data-act="tl-row-edit-done">Concluir</button>
          </div>`:''}
        </div>`;
      }).join('')}
      ${d.rows.length<10?`<div class="cd-tl-board-foot"><button type="button" class="btn btn-ghost btn-sm" data-act="tl-row-add">${I.plus} Adicionar Tier</button><small class="muted">${totalRanked} jogo(s) no quadro</small></div>`:''}
    </section>

    <section class="set-card ag-panel cd-tl-pool-card" aria-label="Jogos disponíveis para classificar">
      <div class="cd-tl-pool-head">
        <div>
          <h2>🎮 Jogos disponíveis <span id="cd-tl-pool-count">(${filteredPool.length})</span></h2>
          <p class="muted">Arraste as capas para os tiers acima, ou clique em um jogo e escolha o tier.</p>
        </div>
        <div class="cd-tl-pool-ctrl">
          <input class="inp cd-tl-pool-search" id="tl-pool-q" type="search" value="${esc(st.poolQ||'')}" placeholder="Buscar jogo…">
          <select class="inp cd-tl-pool-yr" id="tl-pool-year" aria-label="Filtrar por ano">
            <option value="all" ${st.poolYear==='all'?'selected':''}>Todos os anos</option>
            ${years.map(y=>`<option value="${esc(y)}" ${st.poolYear===y?'selected':''}>${esc(y)}</option>`).join('')}
          </select>
        </div>
      </div>
      <div class="cd-tl-pool-filters">
        ${[['all','Todos'],['rated','★ Avaliados'],['finished','🏁 Zerados / 100%'],['playing','🎮 Jogando'],['external','Fora do Launcher']].map(([k,l])=>`<button type="button" class="cd-fchip ${st.poolFilter===k?'on':''}" data-act="tl-pool-filter" data-f="${k}">${l}</button>`).join('')}
      </div>
      <div class="cd-tl-drop cd-tl-pool" id="cd-tl-pool-grid" data-tl-drop="pool">
        ${tierPoolBodyHtml(filteredPool,st.poolLimit||60)}
      </div>
    </section>
  </div>`;
}

async function renderTierListCanvas(){
  const st=ensureTierState();
  const cfg=UI.tlPng||{theme:st.draft.theme||'ember',hideEmpty:st.hideEmptyPng!==false,showTitles:st.draft.showTitles!==false};
  const d=st.draft;
  const {byKey}=tierPoolData();
  try{await document.fonts?.ready;}catch{}

  const PALETTES={
    ember:{primary:'#FF6B2B',secondary:'#7C3AED',bg1:'#140B09',bg2:'#080A10'},
    obsidian:{primary:'#38BDF8',secondary:'#6366F1',bg1:'#09111E',bg2:'#070A0F'},
    gold:{primary:'#FBBF24',secondary:'#B45309',bg1:'#161108',bg2:'#090A0F'},
  };
  const pal=PALETTES[cfg.theme]||PALETTES.ember;

  const nonEmpty=d.rows.filter(r=>r.items.some(k=>byKey.has(k)));
  const rowsToDraw=(cfg.hideEmpty&&nonEmpty.length)?nonEmpty:d.rows;
  const rowItems=rowsToDraw.map(r=>r.items.map(k=>byKey.get(k)).filter(Boolean));

  const W=1400,pad=48,badgeW=148,gap=12,tileW=112,tileH=168,cols=9,rowPad=14;
  const headerH=164,footerH=64,rowGap=14;
  const rowHeights=rowItems.map(items=>{
    const lines=Math.max(1,Math.ceil(Math.max(1,items.length)/cols));
    return Math.max(188,lines*tileH+(lines-1)*gap+rowPad*2);
  });
  const totalBoardH=rowHeights.reduce((s,h)=>s+h,0)+Math.max(0,rowHeights.length-1)*rowGap;
  const H=Math.max(460,headerH+totalBoardH+footerH);

  const loadImg=srcUrl=>new Promise(resolve=>{
    if(!srcUrl)return resolve(null);
    const im=new Image();
    let done=false;
    const end=v=>{if(done)return;done=true;clearTimeout(tm);resolve(v);};
    const tm=setTimeout(()=>end(null),4000);
    if(/^https?:/i.test(srcUrl)&&!srcUrl.startsWith(location.origin))im.crossOrigin='anonymous';
    im.onload=()=>end(im.naturalWidth>0?im:null);
    im.onerror=()=>end(null);
    im.src=srcUrl;
  });

  const uniqueItems=[];
  const seenKeys=new Set();
  for(const arr of rowItems)for(const it of arr)if(!seenKeys.has(it.key)){seenKeys.add(it.key);uniqueItems.push(it);}
  const prof=getGamerProfile();
  const playerName=String(prof.displayName||'Jogador').trim()||'Jogador';
  const avatarSrc=prof.avatarArt?artURL(prof.avatarArt):'';
  const [avatarImg,...loadedCovers]=await Promise.all([
    loadImg(avatarSrc),
    ...uniqueItems.map(it=>loadImg(it.coverSrc||'')),
  ]);
  const coverImgs=new Map(uniqueItems.map((it,i)=>[it.key,loadedCovers[i]]));

  const cv=document.createElement('canvas');
  cv.width=W;cv.height=H;
  const ctx=cv.getContext('2d');

  const rr=(x,y,w,h,r)=>{ctx.beginPath();if(typeof ctx.roundRect==='function'){ctx.roundRect(x,y,w,h,r);return;}const k=Math.min(r,w/2,h/2);ctx.moveTo(x+k,y);ctx.arcTo(x+w,y,x+w,y+h,k);ctx.arcTo(x+w,y+h,x,y+h,k);ctx.arcTo(x,y+h,x,y,k);ctx.arcTo(x,y,x+w,y,k);ctx.closePath();};
  const drawCover=(im,x,y,w,h)=>{const s=Math.max(w/im.naturalWidth,h/im.naturalHeight);const dw=im.naturalWidth*s,dh=im.naturalHeight*s;ctx.drawImage(im,x+(w-dw)/2,y+(h-dh)/2,dw,dh);};
  const fit=(txt,maxW)=>{let s=String(txt||'');if(ctx.measureText(s).width<=maxW)return s;while(s.length>1&&ctx.measureText(s+'…').width>maxW)s=s.slice(0,-1);return s+'…';};

  // Background
  const bg=ctx.createLinearGradient(0,0,0,H);
  bg.addColorStop(0,pal.bg1);bg.addColorStop(1,pal.bg2);
  ctx.fillStyle=bg;ctx.fillRect(0,0,W,H);
  const g1=ctx.createRadialGradient(220,120,20,220,120,620);
  g1.addColorStop(0,pal.primary+'2b');g1.addColorStop(1,'rgba(0,0,0,0)');
  ctx.fillStyle=g1;ctx.fillRect(0,0,W,H);
  const g2=ctx.createRadialGradient(W-180,H-140,20,W-180,H-140,580);
  g2.addColorStop(0,pal.secondary+'24');g2.addColorStop(1,'rgba(0,0,0,0)');
  ctx.fillStyle=g2;ctx.fillRect(0,0,W,H);

  ctx.save();rr(16,16,W-32,H-32,20);ctx.strokeStyle='rgba(255,255,255,0.10)';ctx.lineWidth=1.5;ctx.stroke();ctx.restore();

  // Header
  ctx.save();rr(pad,40,60,60,14);ctx.clip();
  if(avatarImg)drawCover(avatarImg,pad,40,60,60);
  else{
    const ag=ctx.createLinearGradient(pad,40,pad+60,100);ag.addColorStop(0,pal.primary);ag.addColorStop(1,pal.secondary);
    ctx.fillStyle=ag;ctx.fillRect(pad,40,60,60);
    ctx.fillStyle='#fff';ctx.font=`700 24px ${CD_FONT_DISPLAY}`;ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.fillText(playerName.slice(0,1).toUpperCase(),pad+30,71);
    ctx.textAlign='left';ctx.textBaseline='alphabetic';
  }
  ctx.restore();

  drawCinderCrestCanvas(ctx,pad+78,45,18,pal.primary);
  ctx.fillStyle=pal.primary;ctx.font=`700 12px ${CD_FONT_MONO}`;
  ctx.fillText(`CINDER DECK · TIER LIST DE ${playerName.toUpperCase()}`,pad+102,60);
  ctx.fillStyle='#FFFFFF';ctx.font=`700 34px ${CD_FONT_DISPLAY}`;
  ctx.fillText(fit(d.title||'Minha Tier List',W-pad*2-300),pad+78,99);

  const rankedCount=rowItems.reduce((s,arr)=>s+arr.length,0);
  const pillTxt=`${rankedCount} JOGO${rankedCount===1?'':'S'} NO RANK`;
  ctx.font=`700 12px ${CD_FONT_MONO}`;
  const pw=ctx.measureText(pillTxt).width+32;
  ctx.save();rr(W-pad-pw,50,pw,34,17);ctx.fillStyle='rgba(255,255,255,0.06)';ctx.fill();ctx.strokeStyle=pal.primary+'77';ctx.lineWidth=1;ctx.stroke();ctx.restore();
  ctx.fillStyle='#F8FAFC';ctx.fillText(pillTxt,W-pad-pw+16,71.5);

  ctx.fillStyle='rgba(255,255,255,0.08)';
  ctx.fillRect(pad,132,W-pad*2,1);

  // Rows
  let cy=headerH;
  for(let rIdx=0;rIdx<rowsToDraw.length;rIdx++){
    const row=rowsToDraw[rIdx],items=rowItems[rIdx],rh=rowHeights[rIdx];
    const rowW=W-pad*2;

    ctx.save();rr(pad,cy,rowW,rh,16);ctx.fillStyle='rgba(14,18,28,0.86)';ctx.fill();ctx.strokeStyle='rgba(255,255,255,0.09)';ctx.lineWidth=1;ctx.stroke();ctx.restore();

    // Badge
    ctx.save();rr(pad,cy,badgeW,rh,16);ctx.clip();
    ctx.fillStyle=row.color||'#ef4444';ctx.fillRect(pad,cy,badgeW,rh);
    const fg=tierContrastColor(row.color);
    ctx.fillStyle=fg;
    ctx.textAlign='center';ctx.textBaseline='middle';
    const lbl=row.label||'?';
    ctx.font=`700 ${lbl.length>4?24:(lbl.length>2?32:42)}px ${CD_FONT_DISPLAY}`;
    const hasSub=!!String(row.subtitle||'').trim();
    ctx.fillText(fit(lbl,badgeW-18),pad+badgeW/2,cy+rh/2-(hasSub?11:0));
    if(hasSub){
      ctx.font=`700 12px ${CD_FONT_UI}`;
      ctx.globalAlpha=0.88;
      ctx.fillText(fit(row.subtitle,badgeW-18),pad+badgeW/2,cy+rh/2+19);
      ctx.globalAlpha=1;
    }
    ctx.textAlign='left';ctx.textBaseline='alphabetic';
    ctx.restore();

    // Tiles
    const gridX=pad+badgeW+14;
    for(let i=0;i<items.length;i++){
      const it=items[i],im=coverImgs.get(it.key);
      const col=i%cols,line=Math.floor(i/cols);
      const tx=gridX+col*(tileW+gap),ty=cy+rowPad+line*(tileH+gap);

      ctx.save();rr(tx,ty,tileW,tileH,10);ctx.clip();
      if(im){drawCover(im,tx,ty,tileW,tileH);}
      else{
        const cg=ctx.createLinearGradient(tx,ty,tx+tileW,ty+tileH);cg.addColorStop(0,'#232B42');cg.addColorStop(1,'#111624');
        ctx.fillStyle=cg;ctx.fillRect(tx,ty,tileW,tileH);
        ctx.fillStyle='#E2E8F0';ctx.font=`700 12px ${CD_FONT_UI}`;
        ctx.fillText(fit(it.title,tileW-14),tx+7,ty+tileH/2);
      }

      if(cfg.showTitles||!im){
        const tg=ctx.createLinearGradient(tx,ty+tileH-58,tx,ty+tileH);
        tg.addColorStop(0,'rgba(7,9,14,0)');tg.addColorStop(1,'rgba(7,9,14,0.94)');
        ctx.fillStyle=tg;ctx.fillRect(tx,ty+tileH-58,tileW,58);
        ctx.fillStyle='#FFFFFF';ctx.font=`700 10.5px ${CD_FONT_UI}`;
        ctx.fillText(fit(it.title,tileW-12),tx+6,ty+tileH-9);
      }
      ctx.restore();

      if(it.rating>0){
        const stTxt=`★${fmtRating(it.rating)}`;
        ctx.font=`700 9.5px ${CD_FONT_MONO}`;
        const sw=ctx.measureText(stTxt).width+10;
        ctx.save();rr(tx+tileW-sw-5,ty+5,sw,17,6);ctx.fillStyle='rgba(8,10,16,0.84)';ctx.fill();ctx.restore();
        ctx.fillStyle='#FDE68A';ctx.fillText(stTxt,tx+tileW-sw,ty+16.5);
      }

      ctx.save();rr(tx,ty,tileW,tileH,10);ctx.strokeStyle='rgba(255,255,255,0.14)';ctx.lineWidth=1;ctx.stroke();ctx.restore();
    }
    cy+=rh+rowGap;
  }

  drawCinderCrestCanvas(ctx,pad,H-38,18,pal.primary);
  ctx.fillStyle='#A8998E';ctx.font=`500 12px ${CD_FONT_MONO}`;
  ctx.fillText('Cinder Deck · Tier List Interativa',pad+24,H-26);
  ctx.textAlign='right';ctx.fillText('Gerado em '+new Date().toLocaleDateString('pt-BR'),W-pad,H-26);ctx.textAlign='left';

  let dataUrl='';try{dataUrl=cv.toDataURL('image/png');}catch{}
  return {canvas:cv,dataUrl,width:W,height:H};
}

async function refreshTierPngPreview(){
  const cfg=UI.tlPng;if(!cfg)return;
  const img=$('#cd-tl-png-img');if(img)img.style.opacity='0.5';
  const res=await renderTierListCanvas();
  if(!UI.tlPng)return;
  UI.tlPng.lastCanvas=res.canvas;
  UI.tlPng.lastDataUrl=res.dataUrl;
  const cur=$('#cd-tl-png-img');
  if(cur&&res.dataUrl){cur.src=res.dataUrl;cur.style.opacity='1';}
}

async function openTierListExportModal(){
  const st=ensureTierState();
  UI.tlPng={
    theme:st.draft.theme||'ember',
    hideEmpty:st.hideEmptyPng!==false,
    showTitles:st.draft.showTitles!==false,
    lastCanvas:null,
    lastDataUrl:'',
  };
  const res=await renderTierListCanvas();
  UI.tlPng.lastCanvas=res.canvas;
  UI.tlPng.lastDataUrl=res.dataUrl;
  modal(`<div class="sheet dlg cd-tl-png-modal" role="dialog" aria-modal="true" aria-label="Exportar Tier List PNG">
    <button class="icon-btn close" data-act="close" aria-label="Fechar">${I.x}</button>
    <h2>📸 Exportar Tier List — ${esc(st.draft.title)}</h2>
    <p class="muted" style="font-size:.82rem;margin:2px 0 0">${res.width}×${res.height} · Pronto para Discord, Instagram, WhatsApp ou X</p>
    <div class="cd-card-opts">
      <div class="cd-card-opt-grp">
        <span>Estilo:</span>
        ${[['ember','🔥 Ember'],['obsidian','❄️ Obsidian'],['gold','🏆 Gold']].map(([tk,tl])=>`<button type="button" class="btn btn-sm ${UI.tlPng.theme===tk?'btn-primary':'btn-ghost'}" data-act="tl-png-theme" data-thm="${tk}">${tl}</button>`).join('')}
      </div>
      <div class="cd-card-opt-grp">
        <label class="cd-tl-chk"><input type="checkbox" id="tl-png-hide-empty" ${UI.tlPng.hideEmpty?'checked':''}><span>Ocultar tiers vazios</span></label>
        <label class="cd-tl-chk"><input type="checkbox" id="tl-png-show-titles" ${UI.tlPng.showTitles?'checked':''}><span>Nomes nas capas</span></label>
      </div>
    </div>
    <div class="cd-tl-png-prev">
      ${res.dataUrl?`<img id="cd-tl-png-img" src="${res.dataUrl}" alt="Prévia da Tier List PNG">`:`<p class="note">Não foi possível gerar a prévia.</p>`}
    </div>
    <div class="dlg-foot">
      <button type="button" class="btn btn-ghost" data-act="close">Fechar</button>
      <button type="button" class="btn btn-ghost" data-act="tl-png-copy">📋 Copiar PNG</button>
      <button type="button" class="btn btn-primary" data-act="tl-png-dl">⬇ Baixar PNG</button>
    </div>
  </div>`,'tier-png-preview');
}

function downloadTierListPNG(){
  const cfg=UI.tlPng;if(!cfg?.lastDataUrl)return toast('Aguarde a prévia carregar.',true);
  const slug=String(UI.tl?.draft?.title||'tier-list').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'tier-list';
  const a=document.createElement('a');a.download=`cinder-tierlist-${slug}.png`;a.href=cfg.lastDataUrl;a.click();
  toast('Tier List PNG baixada!');
}

async function copyTierListPNG(){
  const cv=UI.tlPng?.lastCanvas;if(!cv)return;
  const ok=await copyCanvasImage(cv,UI.tlPng?.lastDataUrl||'');
  toast(ok?'Tier List copiada! Cole com Ctrl+V no Discord ou WhatsApp.':'Não foi possível copiar automaticamente — use Baixar PNG.',!ok);
}

function openLaunchExtrasDialog(id){
  const g=G(id);if(!g)return;
  const ex=g.launchExtras||{};
  modal(`<div class="sheet dlg" role="dialog" aria-modal="true" aria-label="Pré-configuração do jogo">
    <button class="icon-btn close" data-act="close" aria-label="Fechar">${I.x}</button>
    <h2>🔧 Pré-configuração — ${esc(g.title)}</h2>
    <p class="muted" style="font-size:.82rem">Opções aplicadas automaticamente quando este jogo é iniciado pela Steam.</p>
    <form id="ag-extras-form" class="dlg-form">
      <label class="check-row" style="flex-direction:row;align-items:center;gap:10px"><input type="checkbox" name="highPriority" ${ex.highPriority?'checked':''}><span>Prioridade Alta na CPU (Modo Desempenho)</span></label>
      <label class="check-row" style="flex-direction:row;align-items:center;gap:10px"><input type="checkbox" name="runAsAdmin" ${ex.runAsAdmin?'checked':''}><span>Executar como Administrador (UAC)</span></label>
      <label>App auxiliar junto com o jogo (ex.: Lossless Scaling, DS4Windows, Special K)<div class="field-in"><input class="inp" name="helperExe" value="${esc(ex.helperExe||'')}" placeholder="C:\\Caminho\\AppAuxiliar.exe"><button type="button" class="btn btn-ghost btn-sm" id="ag-helper-pick">Escolher</button></div></label>
      <label class="check-row" style="flex-direction:row;align-items:center;gap:10px"><input type="checkbox" name="closeHelperOnExit" ${ex.closeHelperOnExit?'checked':''}><span>Fechar o app auxiliar automaticamente ao sair do jogo</span></label>
      <div class="dlg-foot"><button type="button" class="btn btn-ghost" data-act="close">Cancelar</button><button class="btn btn-primary">Salvar</button></div>
    </form>
  </div>`,'extras:'+id);
  const f=$('#ag-extras-form');
  $('#ag-helper-pick').onclick=()=>task(async()=>{const r=await api('pick',{kind:'launcher'});if(r.paths?.[0])f.elements.helperExe.value=r.paths[0];},'Selecionando executável…');
  f.onsubmit=e=>{e.preventDefault();task(async()=>{const r=await api('game-launch-extras',{id,highPriority:f.elements.highPriority.checked,runAsAdmin:f.elements.runAsAdmin.checked,helperExe:f.elements.helperExe.value,closeHelperOnExit:f.elements.closeHelperOnExit.checked});g.launchExtras=r.launchExtras;toast(r.message);openDetail(id);},'Salvando…');};
}

function smartSaveDialog(){
  modal(`<div class="sheet dlg" role="dialog" aria-modal="true" aria-label="Salvar coleção inteligente">
    <button class="icon-btn close" data-act="close" aria-label="Fechar">${I.x}</button>
    <h2>📌 Salvar coleção inteligente</h2>
    <p class="muted" style="font-size:.82rem">Os filtros ativos serão salvos como um atalho rápido no topo da coleção.</p>
    <form id="cd-sc-form" class="dlg-form">
      <label>Nome da coleção<input id="cd-sc-name" class="inp" placeholder="Ex.: Backlog 5★, Nintendo, Pendentes Steam…" required maxlength="36" autocomplete="off"></label>
      <div class="dlg-foot"><button type="button" class="btn btn-ghost" data-act="close">Cancelar</button><button class="btn btn-primary">Salvar coleção</button></div>
    </form>
  </div>`,'smart-save');
  $('#cd-sc-name')?.focus();
  $('#cd-sc-form').onsubmit=e=>{
    e.preventDefault();
    const name=String($('#cd-sc-name')?.value||'').trim();
    if(!name)return;
    const cols=loadSmartCols().filter(x=>x.name.toLowerCase()!==name.toLowerCase());
    cols.push({id:'sc-'+Date.now(),name,status:UI.statusFilter||'all',tag:UI.tagFilter||'',smart:UI.smartFilter||'',plats:[...(UI.plats||[])],libTab:UI.libTab||'all'});
    saveSmartCols(cols);closeModal(true);render();toast(`Coleção "${name}" salva!`);
  };
}

function brokenLinksDialog(){
  const broken=collection().filter(g=>!g.demo&&!g.notInstalled&&g.available===false);
  modal(`<div class="sheet dlg" role="dialog" aria-modal="true" aria-label="Verificador de links quebrados">
    <button class="icon-btn close" data-act="close" aria-label="Fechar">${I.x}</button>
    <h2>🔍 Verificador de executáveis &amp; ROMs</h2>
    ${broken.length?`<p class="muted" style="font-size:.84rem">${broken.length} jogo(s) não encontrado(s) no caminho cadastrado (movido ou apagado do disco):</p>
      <div class="cd-broken-list">${broken.map(g=>`<div class="cd-broken-item">
        <div class="cd-broken-info"><b>${esc(g.title)}</b><code title="${esc(g.path||'')}">${esc(g.path||'Sem caminho')}</code></div>
        <div class="cd-broken-acts">
          <button type="button" class="btn btn-primary btn-sm" data-act="relocate" data-id="${esc(g.id)}">📂 Trocar</button>
          <button type="button" class="btn btn-ghost btn-sm" data-act="collection-hide" data-id="${esc(g.id)}" title="Remover da coleção">${I.trash}</button>
        </div>
      </div>`).join('')}</div>`
    :`<p class="note ok-note" style="margin:14px 0">✅ Nenhum link quebrado! Todos os executáveis e ROMs da coleção foram encontrados no disco.</p>`}
    <div class="dlg-foot"><button type="button" class="btn btn-primary" data-act="close">Fechar</button></div>
  </div>`,'broken-links');
}

function openRoulette(initialFilter='all'){
  const games=collection().filter(g=>!g.notInstalled&&g.available!==false);
  if(!games.length){toast('Nenhum jogo disponível para sortear.',true);return;}
  const hasBacklog=games.some(g=>g.userReview?.status==='backlog');
  let filter=initialFilter==='backlog'&&!hasBacklog?'unplayed':initialFilter;
  const draw=(picked)=>{
    const pool=filter==='unplayed'?games.filter(g=>!(g.playtime?.seconds>0)):filter==='backlog'?games.filter(g=>g.userReview?.status==='backlog'):filter==='steam'?games.filter(g=>g.inSteam):games;
    const g=picked||pool[Math.floor(Math.random()*pool.length)]||games[0];
    modal(`<div class="sheet dlg ag-roulette" role="dialog" aria-modal="true" aria-label="O que jogar hoje?">
      <button class="icon-btn close" data-act="close" aria-label="Fechar">${I.x}</button>
      <h2>🎲 O que jogar hoje?</h2>
      <div class="ag-r-filters">
        <button type="button" class="btn btn-sm ${filter==='all'?'btn-primary':'btn-ghost'}" data-rf="all">Todos (${games.length})</button>
        ${hasBacklog?`<button type="button" class="btn btn-sm ${filter==='backlog'?'btn-primary':'btn-ghost'}" data-rf="backlog">Backlog</button>`:''}
        <button type="button" class="btn btn-sm ${filter==='unplayed'?'btn-primary':'btn-ghost'}" data-rf="unplayed">Nunca jogados</button>
        <button type="button" class="btn btn-sm ${filter==='steam'?'btn-primary':'btn-ghost'}" data-rf="steam">Na Steam</button>
      </div>
      <div class="ag-r-card">
        <div class="ag-r-cv">${art(g,'cover')}</div>
        <div class="ag-r-info">
          <small>${esc(gamePlat(g))}</small>
          <h3>${esc(g.title)}</h3>
          <p class="muted">${g.playtime?.seconds?`Tempo jogado: ${(g.playtime.seconds/3600).toFixed(1)}h`:'Ainda não jogado'}</p>
          <div class="ag-r-acts">
            <button type="button" class="btn btn-primary" id="ag-r-play">▶ Jogar agora</button>
            <button type="button" class="btn btn-ghost" id="ag-r-open">Ver ficha</button>
            <button type="button" class="btn btn-ghost" id="ag-r-spin">🎲 Sortear outro</button>
          </div>
        </div>
      </div>
    </div>`,'roulette');
    for(const b of $$('[data-rf]'))b.onclick=()=>{filter=b.dataset.rf;draw();};
    $('#ag-r-spin').onclick=()=>draw();
    $('#ag-r-open').onclick=()=>openDetail(g.id);
    $('#ag-r-play').onclick=()=>task(async()=>{const r=await api('play',{id:g.id});closeModal(true);toast(r.message||'Iniciando '+g.title);},'Iniciando '+g.title+'…');
  };
  draw();
}

function openSpotlight(){
  const games=collection();
  modal(`<div class="sheet dlg ag-spot" role="dialog" aria-modal="true" aria-label="Busca rápida">
    <div class="ag-spot-in"><span class="muted">⌘K</span><input id="ag-spot-q" class="inp" placeholder="Digite o nome de qualquer jogo e aperte Enter…" autocomplete="off"><button class="icon-btn" data-act="close" aria-label="Fechar">${I.x}</button></div>
    <div id="ag-spot-res" class="ag-spot-res"></div>
  </div>`,'spotlight');
  const inp=$('#ag-spot-q'),res=$('#ag-spot-res');
  let idx=0,matches=[];
  const paint=()=>{
    const q=inp.value.trim().toLowerCase();
    matches=(q?games.filter(g=>g.title.toLowerCase().includes(q)||(gamePlat(g)||'').toLowerCase().includes(q)):games.slice(0,12)).slice(0,10);
    idx=Math.min(idx,Math.max(0,matches.length-1));
    res.innerHTML=matches.length?matches.map((g,i)=>`<button type="button" class="ag-spot-row ${i===idx?'on':''}" data-spot-i="${i}"><span class="ag-spot-cv">${art(g,'cover')}</span><span class="ag-spot-t"><b>${esc(g.title)}</b><small>${esc(gamePlat(g))}${g.userReview?.rating?` · ★ ${fmtRating(g.userReview.rating)}`:''}</small></span><span class="ag-spot-k">${i===idx?'Enter ↵':''}</span></button>`).join(''):`<p class="note" style="padding:16px">Nenhum jogo encontrado.</p>`;
    for(const b of $$('[data-spot-i]'))b.onclick=()=>{const g=matches[Number(b.dataset.spotI)];if(g)openDetail(g.id);};
  };
  inp.oninput=()=>{idx=0;paint();};
  inp.onkeydown=e=>{
    if(e.key==='ArrowDown'){e.preventDefault();idx=(idx+1)%Math.max(1,matches.length);paint();}
    else if(e.key==='ArrowUp'){e.preventDefault();idx=(idx-1+Math.max(1,matches.length))%Math.max(1,matches.length);paint();}
    else if(e.key==='Enter'&&matches[idx]){e.preventDefault();openDetail(matches[idx].id);}
  };
  paint();inp.focus();
}

// Suporte nativo a Controle 2D espacial (Gamepad API — só roda quando há controle conectado)
(()=>{
  let lastMove=0,lastBtn=0,rafId=0;
  const hasPad=()=>{try{const p=navigator.getGamepads?.();return !!(p&&[...p].some(x=>x&&x.connected));}catch{return false;}};
  const markGp=()=>{document.body?.classList?.add('cd-gp-active');};
  const findDirectional=(list,cur,dx,dy)=>{
    if(!cur||!list.includes(cur))return list[0];
    const cr=cur.getBoundingClientRect();
    const cx=cr.left+cr.width/2,cy=cr.top+cr.height/2;
    let best=null,bestScore=Infinity;
    for(const el of list){
      if(el===cur)continue;
      const r=el.getBoundingClientRect();
      const ex=r.left+r.width/2,ey=r.top+r.height/2;
      const vx=ex-cx,vy=ey-cy;
      if(dx>0&&vx<=6)continue;if(dx<0&&vx>=-6)continue;
      if(dy>0&&vy<=6)continue;if(dy<0&&vy>=-6)continue;
      const primary=dx!==0?Math.abs(vx):Math.abs(vy);
      const cross=dx!==0?Math.abs(vy):Math.abs(vx);
      const score=primary+cross*2.4;
      if(score<bestScore){bestScore=score;best=el;}
    }
    return best||list[Math.max(0,Math.min(list.length-1,list.indexOf(cur)+(dx||dy)))];
  };
  const step=ts=>{
    const pads=navigator.getGamepads?navigator.getGamepads():[];
    const gp=pads&&[...pads].find(p=>p&&p.connected);
    if(!gp){rafId=0;return;}
    if(!document.hidden&&!working){
      const ax=gp.axes[0]||0,ay=gp.axes[1]||0;
      const up=gp.buttons[12]?.pressed||ay<-0.65,down=gp.buttons[13]?.pressed||ay>0.65;
      const left=gp.buttons[14]?.pressed||ax<-0.65,right=gp.buttons[15]?.pressed||ax>0.65;
      const ok=gp.buttons[0]?.pressed,back=gp.buttons[1]?.pressed,yBtn=gp.buttons[3]?.pressed;
      const lb=gp.buttons[4]?.pressed,rb=gp.buttons[5]?.pressed;
      if((up||down||left||right)&&ts-lastMove>170){
        lastMove=ts;markGp();
        const scope=UI.modalKey?$('#layer'):$('#app');
        const list=[...(scope?.querySelectorAll('.card,.cd-rv-card,.rv-res-card,.gp-tab,button:not([disabled]),a[href],[tabindex="0"]')||[])].filter(el=>el.offsetParent!==null);
        if(list.length){
          const dx=right?1:left?-1:0,dy=down?1:up?-1:0;
          const next=findDirectional(list,document.activeElement,dx,dy);
          next?.focus();next?.scrollIntoView({block:'nearest',behavior:'smooth'});
        }
      }
      if((lb||rb)&&ts-lastBtn>280){
        lastBtn=ts;markGp();
        const dir=rb?1:-1;
        if(!UI.modalKey&&UI.view==='game'){
          const tabs=['overview','achievements','screenshots','saves'];
          const i=tabs.indexOf(UI.gameTab||'overview');
          UI.gameTab=tabs[(i+dir+tabs.length)%tabs.length];render();
        }else if(!UI.modalKey){
          const nav=['library','stats','reviews','emulators','settings'];
          const i=Math.max(0,nav.indexOf(UI.view));
          UI.view=nav[(i+dir+nav.length)%nav.length];UI.gameId=null;render();
        }
      }
      if(yBtn&&!UI.modalKey&&ts-lastBtn>340){lastBtn=ts;markGp();openSpotlight();}
      if(ok&&ts-lastBtn>300){lastBtn=ts;markGp();document.activeElement?.click?.();}
      if(back&&ts-lastBtn>300){
        lastBtn=ts;markGp();
        const lbBox=document.querySelector('.ag-lightbox');
        if(lbBox){lbBox.querySelector('.ag-lb-close')?.click()||lbBox.remove();}
        else if(UI.modalKey){E?edCancel():(UI.modalKey==='review-studio'&&UI.reviewStudio?tryCloseReviewStudio():closeModal());}
        else if(UI.view==='game'){backFromGame();}
      }
    }
    rafId=requestAnimationFrame(step);
  };
  const start=()=>{if(!rafId&&hasPad())rafId=requestAnimationFrame(step);};
  window.addEventListener('pointerdown',()=>document.body?.classList?.remove('cd-gp-active'),{passive:true});
  window.addEventListener('gamepadconnected',start);
  window.addEventListener('gamepaddisconnected',()=>{if(!hasPad()&&rafId){cancelAnimationFrame(rafId);rafId=0;}});
  start();
})();


async function loadGameRatings(id, force = false) {
  const slot = $('#ag-ratings-slot');
  if (!slot || slot.dataset.ratingsId !== String(id)) return;
  if (force) slot.innerHTML = '<span class="muted" style="font-size:.78rem">Atualizando Metacritic, Steam &amp; HowLongToBeat…</span>';
  try {
    const d = await api('game-ratings', { id, force });
    const cur = $('#ag-ratings-slot');
    if (!cur || cur.dataset.ratingsId !== String(id)) return;
    const mc = d.metacritic, hl = d.hltb, st = d.steamSummary;
    const gm = G(id); if (gm) { gm.hltb = hl || null; gm.metacritic = mc || null; gm.steamSummary = st || null; }
    const refreshBtn = `<button type="button" class="ag-ratings-refresh" id="ag-ratings-ref" title="Atualizar Metacritic, Steam e HowLongToBeat">↻</button>`;
    if (!mc && !hl && (!st || !st.totalReviews)) {
      cur.innerHTML = `<div class="ag-ratings-bar"><span class="muted" style="font-size:.78rem">Sem dados no Metacritic / HowLongToBeat</span>${refreshBtn}</div>`;
      $('#ag-ratings-ref')?.addEventListener('click', () => loadGameRatings(id, true));
      return;
    }
    const mcScore = mc && mc.score !== null && mc.score !== undefined ? Number(mc.score) : null;
    const mcCls = mcScore === null ? '' : mcScore >= 75 ? 'mc-green' : mcScore >= 50 ? 'mc-yellow' : 'mc-red';
    const mcTag = mc && (mcScore !== null || mc.userScore != null) ? (mc.url
      ? `<a class="ag-mc-card" href="${esc(mc.url)}" target="_blank" rel="noreferrer" title="Abrir no Metacritic">
           <span class="ag-mc-badge ${mcCls}">${mcScore !== null ? mcScore : '-'}</span>
           <span class="ag-mc-txt"><b>Metacritic</b><small>${mc.userScore != null ? 'Usuários: ' + esc(mc.userScore) : 'Crítica especializada'}</small></span>
         </a>`
      : `<div class="ag-mc-card">
           <span class="ag-mc-badge ${mcCls}">${mcScore !== null ? mcScore : '-'}</span>
           <span class="ag-mc-txt"><b>Metacritic</b><small>${mc.userScore != null ? 'Usuários: ' + esc(mc.userScore) : 'Crítica especializada'}</small></span>
         </div>`) : '';
    let stCard = '';
    if (st && Number(st.totalReviews) > 0) {
      const pct = Number(st.pct ?? Math.round((Number(st.totalPositive || 0) / Number(st.totalReviews)) * 100));
      const stCls = pct >= 70 ? 'st-pos' : pct >= 40 ? 'st-mix' : 'st-neg';
      stCard = `<button type="button" class="ag-steam-card" data-act="game-tab" data-tab="community" data-comm-src="steam" title="Ver análises da comunidade Steam">
        <span class="ag-st-badge ${stCls}">${pct}%</span>
        <span class="ag-mc-txt"><b>Steam</b><small>${esc(st.scoreDescPt || st.scoreDesc || 'Análises')} · ${Number(st.totalReviews).toLocaleString('pt-BR')}</small></span>
      </button>`;
    }
    const g = G(id);
    const playedSec = g ? (typeof g.playtime === 'number' ? g.playtime * 60 : Number(g.playtime?.seconds) || 0) : 0;
    const playedHrs = playedSec / 3600;
    let progHtml = '';
    if (hl && Number(hl.main) > 0) {
      const targetH = Number(hl.main);
      const pct = Math.min(100, Math.round((playedHrs / targetH) * 100));
      const rem = Math.max(0, targetH - playedHrs);
      const isDone = rem <= 0.1;
      const progTxt = playedHrs <= 0.05
        ? `Faltam ~${targetH.toFixed(1)}h para zerar a história principal`
        : isDone
          ? `🎉 Média da história principal atingida (${playedHrs.toFixed(1)}h / ${targetH}h)`
          : `⏱ ${playedHrs.toFixed(1)}h de ${targetH}h (${pct}%) · faltam ~${rem.toFixed(1)}h para zerar`;
      progHtml = `<div class="ag-hltb-prog"><div class="ag-hltb-prog-track"><div class="ag-hltb-prog-fill ${isDone ? 'done' : ''}" style="width:${pct}%"></div></div><small>${progTxt}</small></div>`;
    }
    const fmtH = v => v ? v + 'h' : '—';
    const hlInner = `
           <div class="ag-hltb-h"><b>HowLongToBeat</b><span>⏱ Duração média</span></div>
           <div class="ag-hltb-grid">
             <div><small>História Principal</small><b>${fmtH(hl?.main)}</b></div>
             <div><small>História + Extras</small><b>${fmtH(hl?.plus)}</b></div>
             <div><small>Complecionista 100%</small><b>${fmtH(hl?.full)}</b></div>
           </div>${progHtml}`;
    const hlCard = hl ? (hl.url
      ? `<a class="ag-hltb-card" href="${esc(hl.url)}" target="_blank" rel="noreferrer" title="Abrir no HowLongToBeat">${hlInner}</a>`
      : `<div class="ag-hltb-card">${hlInner}</div>`) : '';
    cur.innerHTML = `<div class="ag-ratings-bar">${mcTag}${stCard}${hlCard}${refreshBtn}</div>`;
    $('#ag-ratings-ref')?.addEventListener('click', () => loadGameRatings(id, true));
  } catch {
    const cur = $('#ag-ratings-slot');
    if (cur && cur.dataset.ratingsId === String(id)) {
      cur.innerHTML = '<div class="ag-ratings-bar"><span class="muted" style="font-size:.78rem">Não foi possível consultar Metacritic / HowLongToBeat</span><button type="button" class="ag-ratings-refresh" id="ag-ratings-ref" title="Tentar novamente">↻</button></div>';
      $('#ag-ratings-ref')?.addEventListener('click', () => loadGameRatings(id, true));
    }
  }
}

function openBatchEditModal() {
  const ids = [...selection].filter(id => { const g = G(id); return g && !g.native; });
  if (!ids.length) { toast('Selecione jogos da coleção para editar.', true); return; }
  const games = ids.map(G).filter(Boolean);
  const preview = games.slice(0, 4).map(g => `<span>${esc(g.title)}</span>`).join('')
    + (games.length > 4 ? `<span class="more">+${games.length - 4}</span>` : '');
  const existingTags = [...new Set(collection().flatMap(g => g.userTags || []))].sort((a, b) => a.localeCompare(b, 'pt-BR')).slice(0, 12);
  const defaultPlats = ['PC (Microsoft Windows)', 'PlayStation 5', 'PlayStation 4', 'PlayStation 3', 'PlayStation 2', 'PlayStation', 'PlayStation Portable', 'Xbox Series X/S', 'Xbox One', 'Xbox 360', 'Nintendo Switch', 'Nintendo Wii U', 'Nintendo Wii', 'GameCube', 'Nintendo 64', 'Super Nintendo', 'Nintendo 3DS', 'Game Boy Advance', 'Mega Drive / Genesis'];
  const libPlats = collection().map(g => g.platformName).filter(Boolean);
  const platOptions = [...new Set([...defaultPlats, ...libPlats])];

  modal(`<div class="sheet dlg cd-batch-dlg" role="dialog" aria-modal="true" aria-labelledby="batch-edit-t">
    <button class="icon-btn close" data-act="close" aria-label="${T('ui.7b2006fd7af8')}">${I.x}</button>
    <h2 id="batch-edit-t">✏️ Editar ${games.length} ${games.length === 1 ? 'jogo' : 'jogos'} em lote</h2>
    <p class="muted" style="margin:-4px 0 10px">As alterações selecionadas serão aplicadas a todos os jogos marcados abaixo.</p>
    <div class="cd-batch-preview">${preview}</div>
    <form id="batch-edit-form" class="dlg-form">
      <div class="field">
        <span>Status da coleção</span>
        <select class="inp" name="statusAction" id="batch-status-sel">
          <option value="keep">Manter atual (não alterar)</option>
          ${Object.entries(RV_LABELS).map(([k, v]) => `<option value="set:${esc(k)}">${esc(v)}</option>`).join('')}
          <option value="clear">Limpar status</option>
        </select>
      </div>
      <div class="field">
        <span>Adicionar tags <small>(separadas por vírgula)</small></span>
        <input class="inp" name="addTags" id="batch-add-tags" placeholder="Ex.: Prioridade, Souls-like, Co-op" autocomplete="off">
        ${existingTags.length ? `<div class="cd-batch-tag-chips">${existingTags.map(tag => `<button type="button" class="cd-fchip tag" data-batch-tag="${esc(tag)}">#${esc(tag)}</button>`).join('')}</div>` : ''}
      </div>
      <div class="field">
        <span>Remover tags <small>(opcional)</small></span>
        <input class="inp" name="removeTags" placeholder="Ex.: Backlog antigo" autocomplete="off">
      </div>
      <div class="field">
        <span>Definir plataforma</span>
        <select class="inp" name="platformName">
          <option value="">Manter atual (não alterar)</option>
          ${platOptions.map(p => `<option value="${esc(p)}">${esc(p)}</option>`).join('')}
        </select>
      </div>
      <label class="check-row"><input type="checkbox" name="hide"><span>Ocultar jogos selecionados da coleção</span></label>
      <div class="dlg-foot">
        <button type="button" class="btn btn-ghost" data-act="close">${T('ui.c111e0ab9ddb')}</button>
        <button type="submit" class="btn btn-primary">Aplicar a ${games.length} ${games.length === 1 ? 'jogo' : 'jogos'}</button>
      </div>
    </form>
  </div>`, 'batch-edit');

  const form = $('#batch-edit-form');
  const addInp = $('#batch-add-tags');
  for (const btn of $$('[data-batch-tag]', form)) {
    btn.onclick = () => {
      const tag = btn.dataset.batchTag || '';
      if (!tag || !addInp) return;
      const cur = addInp.value.split(',').map(x => x.trim()).filter(Boolean);
      if (!cur.some(x => x.toLowerCase() === tag.toLowerCase())) cur.push(tag);
      addInp.value = cur.join(', ');
    };
  }
  form.onsubmit = e => {
    e.preventDefault();
    const rawSt = form.elements.statusAction.value || 'keep';
    let statusAction = 'keep', status = '';
    if (rawSt === 'clear') statusAction = 'clear';
    else if (rawSt.startsWith('set:')) { statusAction = 'set'; status = rawSt.slice(4); }

    const payload = {
      ids,
      statusAction,
      status,
      addTags: form.elements.addTags.value.trim(),
      removeTags: form.elements.removeTags.value.trim(),
      platformName: form.elements.platformName.value.trim(),
      hide: !!form.elements.hide.checked,
    };
    const changed = statusAction !== 'keep' || payload.addTags || payload.removeTags || payload.platformName || payload.hide;
    if (!changed) { toast('Escolha ao menos uma alteração para aplicar.', true); return; }

    task(async () => {
      const r = await api('games-batch-edit', payload);
      closeModal(true);
      selection.clear();
      UI.selectMode = false;
      await reload();
      toast(r.message || 'Edição em lote concluída.');
    }, 'Aplicando edição em lote…');
  };
}

function renderGamePcgw(slot, d) {
  const srcEl = $('#ag-pcgw-src');
  if (srcEl) {
    srcEl.textContent = (d?.sources && d.sources.length) ? d.sources.join(' · ') : 'PCGamingWiki & Atalhos';
  }
  const sp = d?.specs || {};
  const ctrlBadge = sp.controller === 'full'
    ? { cls: 'ok', icon: '🎮', title: 'Controle total', sub: sp.steamInput ? 'Inclui Steam Input' : 'Suporte nativo completo' }
    : sp.controller === 'partial'
      ? { cls: 'warn', icon: '🎮', title: 'Controle parcial', sub: 'Pode exigir teclado/mouse' }
      : { cls: 'unk', icon: '🎮', title: 'Controle', sub: 'Conferir na PCGamingWiki' };

  const dsBadge = sp.dualsense === 'full'
    ? { cls: 'ok', icon: '🔷', title: 'DualSense nativo', sub: sp.dualsenseHaptics ? 'Háptico / Gatilhos adaptáveis' : 'Botões PlayStation no PC' }
    : sp.dualsense === 'dualshock'
      ? { cls: 'ok', icon: '🔵', title: 'DualShock nativo', sub: 'Ícones PlayStation suportados' }
      : { cls: 'unk', icon: '🔷', title: 'DualSense / PS', sub: 'Sem selo nativo confirmado' };

  const uwBadge = sp.ultrawide === 'yes'
    ? { cls: 'ok', icon: '🖥️', title: 'Ultrawide (21:9+)', sub: 'Suporte oficial confirmado' }
    : sp.ultrawide === 'no'
      ? { cls: 'no', icon: '🖥️', title: 'Sem Ultrawide', sub: 'Veja correções na Wiki' }
      : { cls: 'unk', icon: '🖥️', title: 'Ultrawide', sub: 'Ver detalhes na Wiki' };

  const extraBadge = sp.hdr === 'yes'
    ? { cls: 'ok', icon: '✨', title: 'HDR disponível', sub: sp.steamCloud ? 'Steam Cloud ativo' : 'High Dynamic Range' }
    : sp.steamCloud
      ? { cls: 'ok', icon: '☁️', title: 'Steam Cloud', sub: 'Sincronização em nuvem' }
      : { cls: 'unk', icon: '⚙️', title: 'HDR / Nuvem', sub: 'Conferir na página da Wiki' };

  const badges = [ctrlBadge, dsBadge, uwBadge, extraBadge].map(b => `
    <div class="cd-pcgw-spec is-${b.cls}">
      <span class="cd-pcgw-ic" aria-hidden="true">${b.icon}</span>
      <div><b>${esc(b.title)}</b><small>${esc(b.sub)}</small></div>
    </div>`).join('');

  const saves = Array.isArray(d?.savePaths) ? d.savePaths : [];
  const savesHtml = saves.length
    ? `<div class="cd-pcgw-saves">
        <div class="cd-pcgw-subh">💾 Caminho dos saves no Windows</div>
        ${saves.map(p => `<div class="cd-pcgw-save-row"><code>${esc(p)}</code><button type="button" class="btn btn-ghost btn-sm" data-act="sup-copy" data-text="${esc(p)}" title="Copiar caminho">Copiar</button></div>`).join('')}
      </div>`
    : `<div class="cd-pcgw-saves-empty">💾 Caminho automático dos saves não catalogado — confira os diretórios na PCGamingWiki abaixo.</div>`;

  const linkIcons = { pcgw: '🛠️', nexus: '🧩', steamdb: '📊', guide100: '🏆' };
  const links = Array.isArray(d?.quickLinks) ? d.quickLinks : [];
  const linksHtml = `<div class="cd-pcgw-links">${links.map(l => `<button type="button" class="cd-pcgw-qbtn" data-act="open-url" data-url="${esc(l.url)}" title="${esc(l.url)}"><span>${linkIcons[l.id] || '🔗'}</span><b>${esc(l.label)}</b><i>↗</i></button>`).join('')}</div>`;

  slot.innerHTML = `<div class="cd-pcgw-specs">${badges}</div>${savesHtml}${linksHtml}`;
}

async function loadGamePcgw(id, force = false) {
  const slot = $('#ag-pcgw-slot');
  if (!slot || slot.dataset.pcgwId !== String(id)) return;
  if (!force && UI._pcgwCache?.[id]) {
    renderGamePcgw(slot, UI._pcgwCache[id]);
    return;
  }
  if (force) {
    slot.innerHTML = '<div class="cd-pcgw-loading"><span class="cd-spinner-sm"></span> Atualizando ficha técnica…</div>';
  }
  try {
    const d = await api('game-pcgw', { id, force });
    const cur = $('#ag-pcgw-slot');
    if (!cur || cur.dataset.pcgwId !== String(id)) return;
    UI._pcgwCache[id] = d;
    renderGamePcgw(cur, d);
  } catch {
    const cur = $('#ag-pcgw-slot');
    if (cur && cur.dataset.pcgwId === String(id)) {
      cur.innerHTML = '<div class="cd-pcgw-saves-empty">Não foi possível consultar a ficha técnica agora. Tente atualizar (↻).</div>';
    }
  }
}

function renderGamePtBr(slot, d, id) {
  const badge = $('#ag-ptbr-badge');
  if (badge) {
    badge.className = 'cd-pcgw-src cd-ptbr-pill';
    if (d.applied) {
      badge.classList.add('is-patched');
      badge.textContent = '✨ Tradução aplicada';
    } else if (d.hasOfficialPtBr) {
      badge.classList.add('is-ok');
      badge.textContent = d.hasAudioPtBr ? '✅ PT-BR oficial + Dublado' : '✅ PT-BR oficial';
    } else if (d.fanPatched) {
      badge.classList.add('is-patched');
      badge.textContent = '✨ ROM traduzida (PT-BR)';
    } else {
      badge.classList.add('is-missing');
      badge.textContent = '🌐 Sem PT-BR oficial';
    }
  }

  let statusMsg = '';
  if (d.applied) {
    const modeLbl = d.applied.mode === 'soft' ? 'Soft-Patch (RetroArch)' : 'Cópia traduzida (original preservada)';
    statusMsg = `<div class="cd-ptbr-banner is-patched">
      <div><b>✨ Patch aplicado: ${esc(d.applied.patchName || 'PT-BR')}</b><small>${esc(modeLbl)}${d.applied.outputCrc32 ? ` · CRC32: ${esc(d.applied.outputCrc32)}` : ''}</small></div>
      <button type="button" class="btn btn-ghost btn-sm" data-act="ptbr-restore" data-id="${esc(id)}">↩ Restaurar original</button>
    </div>`;
  } else if (d.hasOfficialPtBr) {
    statusMsg = `<div class="cd-ptbr-banner is-ok">
      <div><b>✅ Português do Brasil oficial detectado</b><small>Fonte: ${esc(d.source || 'Steam')}${d.hasAudioPtBr ? ' · Inclui áudio/dublagem PT-BR' : ' · Interface/legendas em PT-BR'}</small></div>
    </div>`;
  } else {
    statusMsg = `<div class="cd-ptbr-banner is-missing">
      <div><b>🌐 Nenhuma tradução PT-BR oficial detectada</b><small>${d.isRom ? 'Use os sites abaixo para baixar o patch (.bps / .ips / .zip) e aplique com segurança aqui.' : 'Use os sites abaixo para encontrar traduções de fãs em Português e instalar na pasta do jogo.'}</small></div>
    </div>`;
  }

  const linkIcons = { pobre: '🇧🇷', central: '🌐', romhacking: '🧩', tribo: '🔥', nexus: '⚙️', github: '📦' };
  const links = Array.isArray(d?.searchLinks) ? d.searchLinks : [];
  const linksHtml = `<div class="cd-pcgw-links">${links.map(l => `<button type="button" class="cd-pcgw-qbtn" data-act="open-url" data-url="${esc(l.url)}" title="${esc(l.url)}"><span>${linkIcons[l.id] || '🔗'}</span><b>${esc(l.label)}</b><i>↗</i></button>`).join('')}</div>`;

  let patcherHtml = '';
  if (d.isRom && d.canPatchRom) {
    const crcRow = d.romHash?.crc32
      ? `<div class="cd-ptbr-hash"><span>CRC32 da ROM:</span><code>${esc(d.romHash.crc32)}</code><button type="button" class="btn btn-ghost btn-sm" data-act="sup-copy" data-text="${esc(d.romHash.crc32)}" title="Copiar CRC32 para conferir compatibilidade do patch">Copiar</button></div>`
      : '';
    const raNote = d.hasRa
      ? `<div class="cd-ptbr-note">🏆 <b>RetroAchievements:</b> aplicar patch altera o hash da ROM (só conta conquistas se a tradução for suportada no RA). Sua ROM original continua intacta.</div>`
      : '';
    patcherHtml = `<div class="cd-ptbr-patcher">
      <div class="cd-pcgw-subh">🧩 Aplicador seguro de patch (.bps / .ips / .zip)</div>
      ${crcRow}
      <div class="cd-ptbr-controls">
        <select class="inp" id="ptbr-patch-mode" aria-label="Modo de aplicação do patch">
          <option value="copy">Criar cópia [PT-BR] (Recomendado)</option>
          <option value="soft">Soft-Patch ao lado da ROM (RetroArch)</option>
        </select>
        <button type="button" class="btn btn-primary btn-sm" data-act="ptbr-apply" data-id="${esc(id)}">📂 Escolher patch &amp; aplicar</button>
      </div>
      <label class="cd-ptbr-force"><input type="checkbox" id="ptbr-force-hash"><span>Ignorar verificação estrita de CRC32 (somente se tiver certeza da versão da ROM)</span></label>
      ${raNote}
    </div>`;
  } else if (!d.isRom) {
    patcherHtml = `<div class="cd-ptbr-pc-foot"><button type="button" class="btn btn-ghost btn-sm" data-act="ptbr-open-folder" data-id="${esc(id)}">📂 Abrir pasta do jogo</button><span>Traduções de PC costumam vir com instalador próprio — abra a pasta para aplicar.</span></div>`;
  }

  slot.innerHTML = `${statusMsg}${linksHtml}${patcherHtml}`;
}

async function loadGamePtBr(id, force = false) {
  const slot = $('#ag-ptbr-slot');
  if (!slot || slot.dataset.ptbrId !== String(id)) return;
  if (!force && UI._ptbrCache?.[id]) {
    renderGamePtBr(slot, UI._ptbrCache[id], id);
    return;
  }
  if (force) {
    slot.innerHTML = '<div class="cd-pcgw-loading"><span class="cd-spinner-sm"></span> Verificando suporte a Português (BR)…</div>';
  }
  try {
    const d = await api('game-ptbr', { id, force });
    const cur = $('#ag-ptbr-slot');
    if (!cur || cur.dataset.ptbrId !== String(id)) return;
    UI._ptbrCache[id] = d;
    renderGamePtBr(cur, d, id);
  } catch {
    const cur = $('#ag-ptbr-slot');
    if (cur && cur.dataset.ptbrId === String(id)) {
      cur.innerHTML = '<div class="cd-pcgw-saves-empty">Não foi possível verificar o idioma agora. Tente atualizar (↻).</div>';
    }
  }
}

function formatSteamBBCode(raw) {
  let s = esc(String(raw || '').trim());
  if (!s) return '<span class="muted">Sem comentário escrito.</span>';
  s = s.replace(/\[noparse\]([\s\S]*?)\[\/noparse\]/gi, '$1');
  s = s.replace(/\[img\][\s\S]*?\[\/img\]/gi, '');
  s = s.replace(/\[hr\]\s*(?:\[\/hr\])?/gi, '<div class="cd-bb-hr"></div>');
  s = s.replace(/\[h1\]([\s\S]*?)\[\/h1\]/gi, '<strong class="cd-bb-h">$1</strong>');
  s = s.replace(/\[h2\]([\s\S]*?)\[\/h2\]/gi, '<strong class="cd-bb-h">$1</strong>');
  s = s.replace(/\[h3\]([\s\S]*?)\[\/h3\]/gi, '<strong class="cd-bb-h">$1</strong>');
  s = s.replace(/\[b\]([\s\S]*?)\[\/b\]/gi, '<b>$1</b>');
  s = s.replace(/\[i\]([\s\S]*?)\[\/i\]/gi, '<em>$1</em>');
  s = s.replace(/\[u\]([\s\S]*?)\[\/u\]/gi, '<u>$1</u>');
  s = s.replace(/\[strike\]([\s\S]*?)\[\/strike\]/gi, '<s>$1</s>');
  s = s.replace(/\[code\]([\s\S]*?)\[\/code\]/gi, '<code>$1</code>');
  s = s.replace(/\[quote(?:=[^\]]*)?\]([\s\S]*?)\[\/quote\]/gi, '<blockquote class="cd-bb-q">$1</blockquote>');
  s = s.replace(/\[spoiler\]([\s\S]*?)\[\/spoiler\]/gi, '<span class="cd-bb-spoil" data-act="comm-spoiler" title="Clique para revelar spoiler">$1</span>');
  s = s.replace(/\[url=[^\]]*\]([\s\S]*?)\[\/url\]/gi, '<span class="cd-bb-url">$1</span>');
  s = s.replace(/\[url\]([\s\S]*?)\[\/url\]/gi, '<span class="cd-bb-url">$1</span>');
  s = s.replace(/\[\/?(?:list|olist|table|tr|th|td|previewyoutube)[^\]]*\]/gi, '');
  s = s.replace(/\[\*\]/g, '• ');
  s = s.replace(/\r?\n{3,}/g, '\n\n');
  return s.replace(/\r?\n/g, '<br>');
}

function resetCommState(id) {
  UI.comm = {
    gameId: String(id),
    source: 'auto',
    lang: 'brazilian',
    sort: 'helpful',
    reviewType: 'all',
    items: [],
    cursor: '',
    offset: 0,
    data: null,
    loading: false,
    loadingMore: false,
    error: '',
    expanded: {},
  };
}

async function loadGameCommunityReviews(id, { append = false, force = false } = {}) {
  const sid = String(id);
  if (UI.comm.gameId !== sid) resetCommState(sid);
  const slot = $('#ag-game-comm-slot');
  if (!slot || slot.dataset.commId !== sid) return;

  if (!append && !force && UI.comm.data && !UI.comm.error) {
    renderCommunityReviews(id);
    return;
  }

  if (append) UI.comm.loadingMore = true;
  else {
    UI.comm.loading = true;
    UI.comm.error = '';
  }
  renderCommunityReviews(id);

  try {
    const res = await api('game-community-reviews', {
      id,
      source: UI.comm.source || 'auto',
      lang: UI.comm.lang || 'brazilian',
      sort: UI.comm.sort || 'helpful',
      reviewType: UI.comm.reviewType || 'all',
      cursor: append ? UI.comm.cursor : '',
      offset: append ? UI.comm.offset : 0,
      limit: 12,
      force,
    });
    const cur = $('#ag-game-comm-slot');
    if (!cur || cur.dataset.commId !== sid) return;

    UI.comm.source = res.activeSource || UI.comm.source;
    if (res.effectiveLang && UI.comm.source === 'steam') UI.comm.lang = res.effectiveLang;
    UI.comm.data = res;
    UI.comm.items = append ? [...UI.comm.items, ...(res.items || [])] : [...(res.items || [])];
    UI.comm.cursor = res.nextCursor || '';
    UI.comm.offset = Number(res.nextOffset || UI.comm.items.length || 0);
    UI.comm.loading = false;
    UI.comm.loadingMore = false;
    UI.comm.error = '';
    renderCommunityReviews(id);
  } catch (e) {
    const cur = $('#ag-game-comm-slot');
    if (!cur || cur.dataset.commId !== sid) return;
    UI.comm.loading = false;
    UI.comm.loadingMore = false;
    UI.comm.error = e?.message || 'Não foi possível carregar as análises agora.';
    renderCommunityReviews(id);
  }
}

function fmtCommDate(v) {
  if (!v) return '';
  try {
    const dt = typeof v === 'number' ? new Date(v * 1000) : new Date(v);
    if (Number.isNaN(dt.getTime())) return String(v);
    return dt.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' });
  } catch {
    return String(v || '');
  }
}

function renderCommunityReviews(id) {
  const slot = $('#ag-game-comm-slot');
  if (!slot || slot.dataset.commId !== String(id)) return;
  const st = UI.comm;
  const d = st.data;
  const active = d?.activeSource || (st.source === 'auto' ? 'steam' : st.source);
  const steamAvail = d ? !!d.steamAvailable : true;
  const steamCls = active === 'steam' ? 'on' : '';
  const mcCriticCls = active === 'mc-critic' ? 'on' : '';
  const mcUserCls = active === 'mc-user' ? 'on' : '';

  const extBtn = d?.externalUrl
    ? `<button type="button" class="btn btn-ghost btn-sm" data-act="open-url" data-url="${esc(d.externalUrl)}" title="Abrir página original no navegador">Abrir fonte ↗</button>`
    : '';
  const refBtn = `<button type="button" class="btn btn-ghost btn-sm" data-act="comm-refresh" ${st.loading ? 'disabled' : ''} title="Atualizar análises agora">↻ Atualizar</button>`;

  const headHtml = `<div class="cd-comm-head">
    <div class="cd-comm-sources" role="tablist" aria-label="Fonte de análises">
      <button type="button" class="cd-comm-src-btn ${steamCls}" data-act="comm-source" data-src="steam" ${!steamAvail ? 'disabled title="Este jogo não possui AppID Steam vinculado"' : ''}>🎮 Steam</button>
      <button type="button" class="cd-comm-src-btn ${mcCriticCls}" data-act="comm-source" data-src="mc-critic">🏛 Crítica · Metacritic</button>
      <button type="button" class="cd-comm-src-btn ${mcUserCls}" data-act="comm-source" data-src="mc-user">💬 Jogadores · Metacritic</button>
    </div>
    <div class="cd-comm-head-acts">${extBtn}${refBtn}</div>
  </div>`;

  if (st.loading && !d) {
    slot.innerHTML = `${headHtml}<div class="cd-comm-loading"><span class="cd-comm-spin"></span><span>Buscando análises de ${active === 'steam' ? 'jogadores na Steam' : 'crítica e jogadores no Metacritic'}…</span></div>`;
    return;
  }

  if (st.error) {
    slot.innerHTML = `${headHtml}<div class="cd-comm-empty"><p>${esc(st.error)}</p><button type="button" class="btn btn-primary btn-sm" data-act="comm-refresh">Tentar novamente</button></div>`;
    return;
  }

  let summaryHtml = '';
  if (active === 'steam' && d?.summary) {
    const sm = d.summary;
    const pct = Number(sm.pct ?? 0);
    const tone = pct >= 70 ? 'pos' : pct >= 40 ? 'mix' : 'neg';
    const langTag = d.fallbackFromLang === 'brazilian'
      ? `<span class="cd-comm-note">Sem reviews suficientes em PT-BR — exibindo em todos os idiomas</span>`
      : '';
    summaryHtml = `<div class="cd-comm-summary is-${tone}">
      <div class="cd-comm-sum-score"><b>${pct}%</b><span>${esc(sm.scoreDescPt || sm.scoreDesc || 'Análises')}</span></div>
      <div class="cd-comm-sum-mid">
        <div class="cd-comm-gauge"><span class="pos" style="width:${pct}%"></span></div>
        <div class="cd-comm-sum-counts">
          <span>👍 ${Number(sm.totalPositive || 0).toLocaleString('pt-BR')} positivas</span>
          <span>👎 ${Number(sm.totalNegative || 0).toLocaleString('pt-BR')} negativas</span>
          <span>· ${Number(sm.totalReviews || 0).toLocaleString('pt-BR')} no total</span>
        </div>
      </div>
      ${langTag}
    </div>`;
  } else if ((active === 'mc-critic' || active === 'mc-user') && d?.summary) {
    const sm = d.summary;
    const isUser = active === 'mc-user';
    const rawVal = isUser ? sm.userScore : sm.score;
    const numVal = rawVal !== null && rawVal !== undefined && rawVal !== '' ? Number(rawVal) : null;
    const thresholdHigh = isUser ? 7.5 : 75;
    const thresholdMid = isUser ? 5.0 : 50;
    const mcCls = numVal === null ? '' : numVal >= thresholdHigh ? 'mc-green' : numVal >= thresholdMid ? 'mc-yellow' : 'mc-red';
    const disp = numVal === null ? '—' : (isUser && !Number.isInteger(numVal) ? numVal.toFixed(1) : String(numVal));
    summaryHtml = `<div class="cd-comm-summary is-mc">
      <div class="cd-comm-mc-box ${mcCls}">${esc(disp)}</div>
      <div class="cd-comm-sum-mid">
        <b>${isUser ? 'Média dos Jogadores no Metacritic' : 'Metascore · Crítica Especializada'}</b>
        <div class="cd-comm-sum-counts">
          <span>${Number(sm.totalResults || st.items.length || 0).toLocaleString('pt-BR')} análises publicadas</span>
          ${sm.title ? `<span>· ${esc(sm.title)}</span>` : ''}
        </div>
      </div>
    </div>`;
  }

  let filtersHtml = '';
  if (active === 'steam') {
    const langChip = (k, lbl) => `<button type="button" class="cd-comm-chip ${st.lang === k ? 'on' : ''}" data-act="comm-lang" data-lang="${k}">${lbl}</button>`;
    const sortChip = (k, lbl) => `<button type="button" class="cd-comm-chip ${st.sort === k ? 'on' : ''}" data-act="comm-sort" data-sort="${k}">${lbl}</button>`;
    const typeChip = (k, lbl) => `<button type="button" class="cd-comm-chip ${st.reviewType === k ? 'on' : ''}" data-act="comm-type" data-rtype="${k}">${lbl}</button>`;
    filtersHtml = `<div class="cd-comm-filters">
      <div class="cd-comm-fgrp"><span>Idioma:</span>${langChip('brazilian', 'Português (BR)')}${langChip('english', 'Inglês')}${langChip('all', 'Todos')}</div>
      <div class="cd-comm-fgrp"><span>Ordem:</span>${sortChip('helpful', 'Mais úteis')}${sortChip('top', 'Top histórico')}${sortChip('recent', 'Mais recentes')}</div>
      <div class="cd-comm-fgrp"><span>Filtro:</span>${typeChip('all', 'Todas')}${typeChip('positive', 'Positivas')}${typeChip('negative', 'Negativas')}</div>
    </div>`;
  }

  let bodyHtml = '';
  if (st.loading) {
    bodyHtml = `<div class="cd-comm-loading"><span class="cd-comm-spin"></span><span>Atualizando lista de análises…</span></div>`;
  } else if (!st.items.length) {
    const fallbackBtn = active === 'steam' && st.lang !== 'all'
      ? `<button type="button" class="btn btn-primary btn-sm" data-act="comm-lang" data-lang="all">Ver em Todos os idiomas</button>`
      : active === 'steam'
        ? `<button type="button" class="btn btn-primary btn-sm" data-act="comm-source" data-src="mc-critic">Ver Crítica no Metacritic</button>`
        : `<button type="button" class="btn btn-ghost btn-sm" data-act="comm-source" data-src="${active === 'mc-critic' ? 'mc-user' : 'mc-critic'}">Alternar para ${active === 'mc-critic' ? 'Jogadores' : 'Crítica'}</button>`;
    bodyHtml = `<div class="cd-comm-empty"><p>Nenhuma análise encontrada com estes filtros.</p>${fallbackBtn}</div>`;
  } else if (active === 'steam') {
    bodyHtml = `<div class="cd-comm-grid">${st.items.map((rv, idx) => {
      const rKey = 'st_' + (rv.id || idx);
      const isLong = String(rv.text || '').length > 520;
      const expanded = !!st.expanded[rKey];
      const badges = [
        rv.steamDeck ? '<span class="cd-comm-tag">Steam Deck</span>' : '',
        rv.earlyAccess ? '<span class="cd-comm-tag">Acesso Antecipado</span>' : '',
        rv.receivedForFree ? '<span class="cd-comm-tag">Recebido grátis</span>' : '',
      ].filter(Boolean).join('');
      const hrs = rv.playtimeHours ? `${rv.playtimeHours}h registradas` : '';
      const atRev = rv.playtimeAtReviewHours ? ` (${rv.playtimeAtReviewHours}h na análise)` : '';
      return `<article class="cd-comm-card ${rv.votedUp ? 'is-pos' : 'is-neg'}">
        <header class="cd-comm-card-h">
          <span class="cd-comm-verdict ${rv.votedUp ? 'pos' : 'neg'}">${rv.votedUp ? '👍 Recomenda' : '👎 Não recomenda'}</span>
          <div class="cd-comm-meta">
            ${hrs ? `<span>⏱ ${esc(hrs + atRev)}</span>` : ''}
            ${rv.createdAt ? `<span>${esc(fmtCommDate(rv.createdAt))}</span>` : ''}
          </div>
        </header>
        ${badges ? `<div class="cd-comm-tags">${badges}</div>` : ''}
        <div class="cd-comm-body ${isLong && !expanded ? 'is-clamped' : ''}">${formatSteamBBCode(rv.text)}</div>
        ${isLong ? `<button type="button" class="cd-comm-more-txt" data-act="comm-expand" data-rkey="${esc(rKey)}">${expanded ? 'Recolher texto' : 'Ler análise completa'}</button>` : ''}
        <footer class="cd-comm-card-f">
          <span>👍 ${Number(rv.votesUp || 0).toLocaleString('pt-BR')} útil${rv.votesFunny ? ` · 😂 ${Number(rv.votesFunny).toLocaleString('pt-BR')}` : ''}</span>
          ${rv.url ? `<button type="button" class="cd-comm-link" data-act="open-url" data-url="${esc(rv.url)}">Ver na Steam ↗</button>` : ''}
        </footer>
      </article>`;
    }).join('')}</div>`;
  } else if (active === 'mc-critic') {
    bodyHtml = `<div class="cd-comm-grid">${st.items.map((rv, idx) => {
      const rKey = 'mcc_' + idx;
      const isLong = String(rv.quote || '').length > 420;
      const expanded = !!st.expanded[rKey];
      const sc = rv.score !== null && rv.score !== undefined ? Number(rv.score) : null;
      const scCls = sc === null ? '' : sc >= 75 ? 'mc-green' : sc >= 50 ? 'mc-yellow' : 'mc-red';
      return `<article class="cd-comm-card is-mc">
        <header class="cd-comm-card-h">
          <div class="cd-comm-outlet">
            <b>${esc(rv.publication || 'Crítica')}</b>
            <small>${[rv.platform, fmtCommDate(rv.date), rv.author].filter(Boolean).map(esc).join(' · ')}</small>
          </div>
          <span class="cd-comm-sc ${scCls}">${sc !== null ? sc : '—'}</span>
        </header>
        <div class="cd-comm-body ${isLong && !expanded ? 'is-clamped' : ''}">${esc(rv.quote || 'Sem resumo disponível.')}</div>
        ${isLong ? `<button type="button" class="cd-comm-more-txt" data-act="comm-expand" data-rkey="${esc(rKey)}">${expanded ? 'Recolher' : 'Ler mais'}</button>` : ''}
        ${rv.url ? `<footer class="cd-comm-card-f"><span>Crítica especializada</span><button type="button" class="cd-comm-link" data-act="open-url" data-url="${esc(rv.url)}">Matéria completa ↗</button></footer>` : ''}
      </article>`;
    }).join('')}</div>`;
  } else {
    bodyHtml = `<div class="cd-comm-grid">${st.items.map((rv, idx) => {
      const rKey = 'mcu_' + (rv.id || idx);
      const isLong = String(rv.quote || '').length > 460;
      const expanded = !!st.expanded[rKey];
      const sc = rv.score !== null && rv.score !== undefined ? Number(rv.score) : null;
      const scCls = sc === null ? '' : sc >= 7 ? 'mc-green' : sc >= 5 ? 'mc-yellow' : 'mc-red';
      return `<article class="cd-comm-card is-mc">
        <header class="cd-comm-card-h">
          <div class="cd-comm-outlet">
            <b>${esc(rv.author || 'Jogador')}</b>
            <small>${[rv.platform, fmtCommDate(rv.date)].filter(Boolean).map(esc).join(' · ')}</small>
          </div>
          <span class="cd-comm-sc ${scCls}">${sc !== null ? sc : '—'}</span>
        </header>
        <div class="cd-comm-body ${isLong && !expanded ? 'is-clamped' : ''} ${rv.spoiler ? 'cd-bb-spoil-card' : ''}" ${rv.spoiler ? 'data-act="comm-spoiler" title="Marcado como spoiler — clique para revelar"' : ''}>${esc(rv.quote || '')}</div>
        ${rv.spoiler ? '<span class="cd-comm-spoil-hint">⚠ Contém spoiler — clique no texto para revelar</span>' : ''}
        ${isLong ? `<button type="button" class="cd-comm-more-txt" data-act="comm-expand" data-rkey="${esc(rKey)}">${expanded ? 'Recolher' : 'Ler análise completa'}</button>` : ''}
      </article>`;
    }).join('')}</div>`;
  }

  const moreHtml = d?.hasMore && st.items.length
    ? `<div class="cd-comm-foot"><button type="button" class="btn btn-ghost" data-act="comm-more" ${st.loadingMore ? 'disabled' : ''}>${st.loadingMore ? 'Carregando mais…' : 'Carregar mais análises'}</button></div>`
    : '';

  slot.innerHTML = `${headHtml}${summaryHtml}${filtersHtml}${bodyHtml}${moreHtml}`;
}

const OST = { el: null, gameId: null, track: null, playing: false, fadeTimer: null };

function ostEnsureAudio() {
  if (!OST.el) {
    OST.el = new Audio();
    OST.el.preload = 'none';
    OST.el.loop = true;
    OST.el.addEventListener('ended', () => { OST.playing = false; ostSyncUi(); });
    OST.el.addEventListener('error', () => {
      if (OST.playing) toast('Não foi possível reproduzir este áudio no momento.', true);
      OST.playing = false;
      ostSyncUi();
    });
  }
  return OST.el;
}

function ostSyncUi() {
  const bar = $('#ag-ost-bar');
  if (!bar) return;
  const active = OST.playing && OST.gameId === String(bar.dataset.ostGame || '');
  bar.classList.toggle('is-playing', active);
  const btn = $('#ag-ost-play-btn');
  if (btn) btn.textContent = active ? '⏸ Pausar tema' : '▶ Tocar tema';
}

function ostStop(fade = true) {
  if (OST.fadeTimer) { clearInterval(OST.fadeTimer); OST.fadeTimer = null; }
  const el = OST.el;
  if (!el) { OST.playing = false; ostSyncUi(); return; }
  if (!fade || el.paused || el.volume <= 0.02) {
    try { el.pause(); } catch {}
    OST.playing = false;
    ostSyncUi();
    return;
  }
  const step = Math.max(0.03, el.volume / 6);
  OST.fadeTimer = setInterval(() => {
    if (!OST.el || OST.el.volume <= step) {
      clearInterval(OST.fadeTimer); OST.fadeTimer = null;
      try { el.pause(); } catch {}
      OST.playing = false;
      ostSyncUi();
    } else {
      el.volume = Math.max(0, el.volume - step);
    }
  }, 45);
}

function ostPlay(track, gameId) {
  if (!track?.src) return;
  const el = ostEnsureAudio();
  if (OST.fadeTimer) { clearInterval(OST.fadeTimer); OST.fadeTimer = null; }
  const sameSrc = OST.track?.src === track.src && OST.gameId === String(gameId);
  if (!sameSrc) {
    el.pause();
    el.src = track.src;
    el.loop = true;
  }
  OST.gameId = String(gameId);
  OST.track = track;
  const targetVol = Math.max(0, Math.min(1, Number(UI.ostVol ?? 0.35)));
  el.volume = 0.02;
  const p = el.play();
  OST.playing = true;
  ostSyncUi();
  OST.fadeTimer = setInterval(() => {
    if (!OST.playing || !OST.el) { clearInterval(OST.fadeTimer); OST.fadeTimer = null; return; }
    if (el.volume + 0.05 >= targetVol) {
      el.volume = targetVol;
      clearInterval(OST.fadeTimer); OST.fadeTimer = null;
    } else {
      el.volume = Math.min(targetVol, el.volume + 0.05);
    }
  }, 45);
  if (p && typeof p.catch === 'function') {
    p.catch(() => {
      if (OST.fadeTimer) { clearInterval(OST.fadeTimer); OST.fadeTimer = null; }
      OST.playing = false;
      ostSyncUi();
    });
  }
}

function ostResolveTrack(g, bundle) {
  const th = g?.themeAudio;
  if (th?.kind === 'none') return null;
  if (th?.kind === 'local') {
    return {
      kind: 'local',
      title: th.title || 'Música local',
      artist: 'Arquivo do PC',
      src: `/game-theme-audio/${encodeURIComponent(g.id)}?t=${encodeURIComponent(th.updatedAt || '1')}`,
    };
  }
  if (th?.kind === 'remote' && th.previewUrl) {
    return {
      kind: 'remote',
      title: th.title || 'Tema selecionado',
      artist: th.artist || '',
      album: th.album || '',
      cover: th.cover || '',
      src: th.previewUrl,
    };
  }
  const first = bundle?.ostTracks?.[0];
  if (first?.previewUrl) {
    return {
      kind: 'auto',
      title: first.title,
      artist: first.artist,
      album: first.album,
      cover: first.cover || '',
      src: first.previewUrl,
    };
  }
  return null;
}

function renderGameOstBar(id, g, bundle) {
  const slot = $('#ag-ost-slot');
  if (!slot || slot.dataset.ostId !== String(id) || !g) return;
  const muted = g.themeAudio?.kind === 'none';
  const track = ostResolveTrack(g, bundle);
  const playingHere = OST.playing && OST.gameId === String(id) && track && OST.track?.src === track.src;
  const volPct = Math.round((UI.ostVol ?? 0.35) * 100);

  if (muted || !track) {
    slot.innerHTML = `<div class="gp-ost-bar is-idle" id="ag-ost-bar" data-ost-game="${esc(id)}">
      <span class="gp-ost-label">🎵 ${muted ? 'Trilha silenciada neste jogo' : 'Sem tema automático'}</span>
      <button type="button" class="btn btn-ghost btn-sm" data-act="ost-picker" data-id="${esc(id)}">🎵 Escolher trilha</button>
    </div>`;
    return;
  }

  slot.innerHTML = `<div class="gp-ost-bar ${playingHere ? 'is-playing' : ''}" id="ag-ost-bar" data-ost-game="${esc(id)}">
    <span class="cd-eq" aria-hidden="true"><i></i><i></i><i></i></span>
    <button type="button" class="gp-ost-play" id="ag-ost-play-btn" data-act="ost-toggle" data-id="${esc(id)}">${playingHere ? '⏸ Pausar tema' : '▶ Tocar tema'}</button>
    <span class="gp-ost-meta" title="${esc([track.title, track.artist, track.album].filter(Boolean).join(' — '))}">
      <b>${esc(track.title)}</b>${track.artist ? ` <small>· ${esc(track.artist)}</small>` : ''}
    </span>
    <input type="range" class="gp-ost-vol" id="ag-ost-vol" min="0" max="100" value="${volPct}" aria-label="Volume do tema" title="Volume: ${volPct}%">
    <button type="button" class="gp-ost-auto ${UI.ostAutoplay ? 'on' : ''}" data-act="ost-auto" data-id="${esc(id)}" title="Tocar trilha automaticamente ao abrir páginas de jogos">Auto</button>
    <button type="button" class="gp-ost-edit" data-act="ost-picker" data-id="${esc(id)}" title="Trocar ou escolher música local">Trocar</button>
  </div>`;

  $('#ag-ost-vol')?.addEventListener('input', e => {
    const v = Math.max(0, Math.min(1, Number(e.target.value || 0) / 100));
    UI.ostVol = v;
    try { localStorage.setItem('cd-ost-vol', String(v)); } catch {}
    if (OST.el) OST.el.volume = v;
    e.target.title = `Volume: ${Math.round(v * 100)}%`;
  });
}

function renderTrailersCard(id, tr) {
  const cardEl = $('#ag-trailers-card');
  const slot = $('#ag-trailers-slot');
  if (!cardEl || !slot || slot.dataset.mediaId !== String(id)) return;
  const items = Array.isArray(tr?.items) ? tr.items : [];
  if (!items.length) {
    if (!tr?.youtubeSearchUrl) { cardEl.hidden = true; return; }
    cardEl.hidden = false;
    slot.innerHTML = `<div class="cd-tr-empty">
      <div><h2>🎬 Trailers</h2><span class="muted" style="font-size:.82rem">Nenhum trailer hospedado na Steam para este título.</span></div>
      <button type="button" class="btn btn-ghost btn-sm" data-act="open-url" data-url="${esc(tr.youtubeSearchUrl)}">Buscar trailer no YouTube ↗</button>
    </div>`;
    return;
  }

  cardEl.hidden = false;
  const idx = Math.max(0, Math.min(items.length - 1, Number(UI._trailerIdx) || 0));
  const cur = items[idx];
  const stageHtml = UI._trailerPlaying
    ? `<video class="cd-tr-video" id="ag-tr-video" controls autoplay playsinline poster="${esc(cur.thumbnail || '')}">
        ${cur.mp4Max ? `<source src="${esc(cur.mp4Max)}" type="video/mp4">` : ''}
        ${cur.webmMax ? `<source src="${esc(cur.webmMax)}" type="video/webm">` : ''}
        ${cur.mp4Sd ? `<source src="${esc(cur.mp4Sd)}" type="video/mp4">` : ''}
        ${cur.webmSd ? `<source src="${esc(cur.webmSd)}" type="video/webm">` : ''}
      </video>`
    : `<button type="button" class="cd-tr-poster" data-act="trailer-play" data-id="${esc(id)}" aria-label="Reproduzir ${esc(cur.name)}">
        ${cur.thumbnail ? `<img src="${esc(cur.thumbnail)}" alt="${esc(cur.name)}" loading="lazy">` : ''}
        <span class="cd-tr-play-btn"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></span>
        <span class="cd-tr-cap">${esc(cur.name)}</span>
      </button>`;

  const thumbsHtml = items.length > 1
    ? `<div class="cd-tr-thumbs">${items.map((it, i) => `<button type="button" class="cd-tr-thumb ${i === idx ? 'on' : ''}" data-act="trailer-pick" data-id="${esc(id)}" data-idx="${i}" title="${esc(it.name)}">
        ${it.thumbnail ? `<img src="${esc(it.thumbnail)}" alt="" loading="lazy">` : ''}
        <span>${esc(it.name)}</span>
      </button>`).join('')}</div>`
    : '';

  slot.innerHTML = `<div class="cd-tr-head">
      <h2>🎬 Trailers</h2>
      <div class="cd-tr-acts">
        ${tr.youtubeSearchUrl ? `<button type="button" class="btn btn-ghost btn-sm" data-act="open-url" data-url="${esc(tr.youtubeSearchUrl)}">YouTube ↗</button>` : ''}
      </div>
    </div>
    <div class="cd-tr-stage">${stageHtml}</div>
    ${thumbsHtml}`;

  $('#ag-tr-video')?.addEventListener('play', () => ostStop(true));
}

function renderNewsCard(id, nw) {
  const cardEl = $('#ag-news-card');
  const slot = $('#ag-news-slot');
  if (!cardEl || !slot || slot.dataset.mediaId !== String(id)) return;
  const items = Array.isArray(nw?.items) ? nw.items : [];
  if (!items.length) { cardEl.hidden = true; return; }
  cardEl.hidden = false;
  slot.innerHTML = `<div class="cd-tr-head">
      <h2>📰 Últimas Notícias &amp; Patch Notes</h2>
      <button type="button" class="btn btn-ghost btn-sm" data-act="media-refresh" data-id="${esc(id)}" title="Atualizar notícias e mídia">↻</button>
    </div>
    <div class="cd-news-list">${items.slice(0, 6).map(it => `<article class="cd-news-item">
      <div class="cd-news-top">
        ${it.isPatch ? '<span class="cd-news-patch">PATCH</span>' : ''}
        <b>${esc(it.title)}</b>
      </div>
      <div class="cd-news-meta">
        <span>${esc(it.feedLabel || 'Steam')}</span>
        ${it.date ? `<span>· ${esc(fmtCommDate(it.date))}</span>` : ''}
      </div>
      ${it.snippet ? `<p class="cd-news-snip">${esc(it.snippet)}</p>` : ''}
      ${it.url ? `<button type="button" class="cd-comm-link" data-act="open-url" data-url="${esc(it.url)}">Ler comunicado completo ↗</button>` : ''}
    </article>`).join('')}</div>`;
}

async function loadGameMedia(id, force = false) {
  const sid = String(id), g = G(id);
  if (!g) return;
  try {
    const bundle = (!force && UI._mediaCache[sid])
      ? UI._mediaCache[sid]
      : await api('game-media', { id, force });
    UI._mediaCache[sid] = bundle;
    if (UI.view !== 'game' || String(UI.gameId) !== sid) return;

    renderGameOstBar(id, g, bundle);
    if (UI.gameTab === 'overview') {
      renderTrailersCard(id, bundle.trailers);
      renderNewsCard(id, bundle.news);
    }
    const track = ostResolveTrack(g, bundle);
    if (UI.ostAutoplay && track && OST.gameId !== sid && !OST.playing) {
      ostPlay(track, id);
    }
  } catch {}
}

function openThemeAudioDialog(id) {
  const g = G(id); if (!g) return;
  const cachedTracks = UI._mediaCache[String(id)]?.ostTracks || [];
  let tracks = [...cachedTracks];
  let previewAudio = null;
  let previewIdx = -1;

  const stopModalPreview = () => {
    if (previewAudio) { try { previewAudio.pause(); previewAudio.src = ''; } catch {} previewAudio = null; }
    previewIdx = -1;
  };
  OST._modalStop = stopModalPreview;

  modal(`<div class="sheet dlg" role="dialog" aria-modal="true"><button class="icon-btn close" id="cd-ost-dlg-x" aria-label="Fechar">${I.x}</button>
    <h2>🎵 Trilha Sonora do Jogo</h2>
    <p>${esc(g.title)}</p>
    <div class="ach-ext-search">
      <b>Pesquisar tema online (Apple Music &amp; Deezer)</b>
      <div class="field-in"><input class="inp" id="cd-ost-q" value="${esc(g.title + ' soundtrack')}" placeholder="Nome do jogo ou música…"><button type="button" class="btn btn-primary btn-sm" id="cd-ost-find">Buscar</button></div>
      <div id="cd-ost-list" class="ach-ext-results"></div>
    </div>
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">
      <button type="button" class="btn btn-ghost btn-sm" id="cd-ost-local">📂 Escolher arquivo local (.mp3 / .ogg / .wav)</button>
      <button type="button" class="btn btn-ghost btn-sm" id="cd-ost-mute">🔇 Silenciar neste jogo</button>
      <button type="button" class="btn btn-ghost btn-sm" id="cd-ost-default">↺ Restaurar automático</button>
    </div>
  </div>`, 'game-ost');

  const listEl = $('#cd-ost-list');
  const renderList = () => {
    if (!listEl) return;
    if (!tracks.length) {
      listEl.innerHTML = '<p class="muted" style="font-size:.8rem;margin:6px 0 0">Nenhuma prévia encontrada ainda. Digite o nome em inglês ou escolha um arquivo do seu PC.</p>';
      return;
    }
    listEl.innerHTML = tracks.map((tr, idx) => `<div class="ach-ext-row cd-ost-row">
      ${tr.cover ? `<img src="${esc(tr.cover)}" alt="" loading="lazy">` : '<span class="ach-ext-ph">🎵</span>'}
      <span><b>${esc(tr.title)}</b><small>${esc([tr.artist, tr.album, tr.source].filter(Boolean).join(' · '))}</small></span>
      <button type="button" class="btn btn-ghost btn-sm" data-ost-audition="${idx}">${previewIdx === idx ? '⏹' : '▶'}</button>
      <button type="button" class="btn btn-primary btn-sm" data-ost-pick="${idx}">Usar</button>
    </div>`).join('');

    for (const b of listEl.querySelectorAll('[data-ost-audition]')) {
      b.onclick = () => {
        const idx = Number(b.dataset.ostAudition), tr = tracks[idx];
        if (!tr) return;
        if (previewIdx === idx) { stopModalPreview(); renderList(); return; }
        stopModalPreview();
        ostStop(false);
        previewIdx = idx;
        previewAudio = new Audio(tr.previewUrl);
        previewAudio.volume = Math.max(0.15, UI.ostVol ?? 0.35);
        previewAudio.onended = () => { previewIdx = -1; renderList(); };
        previewAudio.play().catch(() => { previewIdx = -1; renderList(); toast('Não foi possível ouvir a prévia.', true); });
        renderList();
      };
    }
    for (const b of listEl.querySelectorAll('[data-ost-pick]')) {
      b.onclick = () => {
        const tr = tracks[Number(b.dataset.ostPick)]; if (!tr) return;
        stopModalPreview();
        task(async () => {
          const r = await api('game-theme-audio', { id, theme: { kind: 'remote', previewUrl: tr.previewUrl, title: tr.title, artist: tr.artist, album: tr.album, cover: tr.cover } });
          g.themeAudio = r.themeAudio;
          closeModal(true);
          renderGameOstBar(id, g, UI._mediaCache[String(id)]);
          const resolved = ostResolveTrack(g, UI._mediaCache[String(id)]);
          if (resolved) ostPlay(resolved, id);
          toast('Trilha sonora vinculada!');
        }, 'Salvando tema…');
      };
    }
  };

  renderList();
  $('#cd-ost-dlg-x').onclick = () => { stopModalPreview(); closeModal(true); };
  $('#cd-ost-find').onclick = async () => {
    const q = $('#cd-ost-q')?.value?.trim() || '';
    if (q.length < 2) return;
    stopModalPreview();
    listEl.innerHTML = '<p class="muted" style="font-size:.8rem;margin:6px 0 0">Pesquisando trilhas…</p>';
    try {
      const r = await api('game-theme-search', { query: q });
      tracks = r.items || [];
      renderList();
    } catch (e) { listEl.innerHTML = `<p class="note">${esc(e.message)}</p>`; }
  };
  $('#cd-ost-q').onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); $('#cd-ost-find').click(); } };
  $('#cd-ost-local').onclick = () => {
    stopModalPreview();
    task(async () => {
      const picked = await api('pick', { kind: 'audio' });
      const filePath = picked?.paths?.[0];
      if (!filePath) return;
      const r = await api('game-theme-audio', { id, theme: { kind: 'local', path: filePath } });
      g.themeAudio = r.themeAudio;
      closeModal(true);
      renderGameOstBar(id, g, UI._mediaCache[String(id)]);
      const resolved = ostResolveTrack(g, UI._mediaCache[String(id)]);
      if (resolved) ostPlay(resolved, id);
      toast('Música local vinculada ao jogo!');
    }, 'Vinculando áudio local…');
  };
  $('#cd-ost-mute').onclick = () => {
    stopModalPreview(); ostStop(false);
    task(async () => {
      const r = await api('game-theme-audio', { id, theme: { kind: 'none' } });
      g.themeAudio = r.themeAudio;
      closeModal(true);
      renderGameOstBar(id, g, UI._mediaCache[String(id)]);
      toast('Trilha sonora silenciada para este jogo.');
    }, 'Salvando…');
  };
  $('#cd-ost-default').onclick = () => {
    stopModalPreview();
    task(async () => {
      const r = await api('game-theme-audio', { id, theme: { kind: 'default' } });
      g.themeAudio = r.themeAudio;
      closeModal(true);
      loadGameMedia(id, true);
      toast('Tema restaurado para busca automática.');
    }, 'Restaurando…');
  };
}

function shotImgUrl(id, item, thumb = false) {
  const qs = new URLSearchParams({ id: String(id), source: item.source, name: item.name });
  if (item.sid) qs.set('sid', item.sid);
  if (thumb) qs.set('thumb', '1');
  return '/api/screenshot-img?' + qs.toString();
}

function goShotSlide(nextIdx, resetTimer = false) {
  const carousel = $('#ag-shots-carousel');
  const items = Array.isArray(UI._shotsItems) ? UI._shotsItems : [];
  if (!carousel || !items.length) return;
  const id = carousel.dataset.shotsId;
  const idx = ((nextIdx % items.length) + items.length) % items.length;
  UI.shotsIdx = idx;
  const cur = items[idx];
  const srcLabel = { steam: 'Steam', custom: 'Pasta', manual: 'Manual' };
  const img = carousel.querySelector('.ag-sc-img');
  if (img) {
    img.src = shotImgUrl(id, cur, false);
    img.alt = cur.name || '';
    img.dataset.idx = String(idx);
    img.classList.remove('anim');
    void img.offsetWidth;
    img.classList.add('anim');
  }
  const badge = carousel.querySelector('.ag-sc-badge');
  if (badge) {
    badge.className = 'ag-shot-badge ag-sc-badge ' + (cur.source || '');
    badge.textContent = srcLabel[cur.source] || cur.source || '';
  }
  const meta = carousel.querySelector('.ag-sc-meta');
  if (meta) {
    const dt = cur.at ? ' · ' + new Date(cur.at).toLocaleDateString('pt-BR') : '';
    meta.textContent = `${idx + 1} / ${items.length} · ${cur.name || ''}${dt}`;
  }
  const fsBtn = carousel.querySelector('.ag-sc-fs');
  if (fsBtn) fsBtn.dataset.idx = String(idx);
  const delBtn = carousel.querySelector('.ag-sc-del');
  if (delBtn) {
    delBtn.hidden = cur.source !== 'manual';
    delBtn.dataset.name = cur.name || '';
  }
  const thumbs = carousel.querySelectorAll('.ag-sc-thumb');
  let activeThumb = null;
  thumbs.forEach((b, i) => {
    const on = i === idx;
    b.classList.toggle('on', on);
    if (on) activeThumb = b;
  });
  const strip = carousel.querySelector('.ag-sc-strip');
  if (strip && activeThumb) {
    const targetLeft = activeThumb.offsetLeft - (strip.clientWidth - activeThumb.clientWidth) / 2;
    strip.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
  }
  const bar = carousel.querySelector('.ag-sc-prog > i');
  if (bar) {
    bar.style.animation = 'none';
    void bar.offsetWidth;
    bar.style.animation = '';
  }
  if (resetTimer) startShotCarousel(id);
}

function startShotCarousel(id) {
  stopShotCarousel();
  const items = Array.isArray(UI._shotsItems) ? UI._shotsItems : [];
  if (UI.shotsView !== 'carousel' || !UI.shotsAutoplay || items.length <= 1) return;
  shotCarouselTimer = setInterval(() => {
    const carousel = $('#ag-shots-carousel');
    if (!carousel || carousel.dataset.shotsId !== String(id)) { stopShotCarousel(); return; }
    if (document.querySelector('.ag-lightbox') || carousel.dataset.hover === '1' || UI.modalKey) return;
    goShotSlide((UI.shotsIdx || 0) + 1, false);
  }, 4500);
}

function renderScreenshotsSlot(id, data) {
  stopShotCarousel();
  const slot = $('#ag-shots-slot');
  if (!slot || slot.dataset.shotsId !== String(id)) return;
  UI._shotsRaw = data;
  const allItems = Array.isArray(data?.items) ? data.items : [];
  const fullMode = slot.dataset.shotsMode === 'full';
  const f = fullMode ? (UI.shotsFilter || 'all') : 'all';
  const items = f === 'all' ? allItems : allItems.filter(x => x.source === f);
  UI._shotsItems = items;
  const viewMode = UI.shotsView === 'grid' ? 'grid' : 'carousel';
  const customDir = data?.customDir || '';
  const hasSteam = (data?.steamDirs || []).length > 0;
  const hasManual = allItems.some(x => x.source === 'manual');
  const srcLabel = { steam: 'Steam', custom: 'Pasta', manual: 'Manual' };
  const limit = viewMode === 'carousel' ? (fullMode ? 60 : 24) : (fullMode ? 60 : 6);
  const cnt = s => allItems.filter(x => x.source === s).length;

  const filterBar = fullMode ? `<div class="gp-chips">
    <button type="button" class="gp-chip ${f === 'all' ? 'on' : ''}" data-act="shots-filter" data-src="all">Todas (${allItems.length})</button>
    <button type="button" class="gp-chip ${f === 'steam' ? 'on' : ''}" data-act="shots-filter" data-src="steam">Steam (${cnt('steam')})</button>
    <button type="button" class="gp-chip ${f === 'custom' ? 'on' : ''}" data-act="shots-filter" data-src="custom">Pasta (${cnt('custom')})</button>
    <button type="button" class="gp-chip ${f === 'manual' ? 'on' : ''}" data-act="shots-filter" data-src="manual">Manual (${cnt('manual')})</button>
  </div>` : '';

  const modePills = `<div class="cd-zoom-pills cd-shots-mode-pills" role="group" aria-label="Modo de exibição das screenshots">
    <button type="button" class="${viewMode === 'carousel' ? 'on' : ''}" data-act="shots-view" data-mode="carousel" title="Carrossel grande">🎞 Carrossel</button>
    <button type="button" class="${viewMode === 'grid' ? 'on' : ''}" data-act="shots-view" data-mode="grid" title="Grade de miniaturas">⊞ Grade</button>
  </div>`;

  let bodyHtml = '';
  if (!items.length) {
    bodyHtml = `<p class="muted" style="font-size:.8rem;margin:8px 0 0">Nenhuma captura encontrada ainda. Adicione imagens do seu PC ou vincule a pasta de screenshots deste jogo.</p>`;
  } else if (viewMode === 'carousel') {
    const shown = items.slice(0, limit);
    const idx = Math.max(0, Math.min(shown.length - 1, UI.shotsIdx || 0));
    UI.shotsIdx = idx;
    const cur = shown[idx];
    const dt = cur.at ? ' · ' + new Date(cur.at).toLocaleDateString('pt-BR') : '';
    const strip = shown.length > 1 ? `<div class="ag-sc-strip">${shown.map((it, i) => `
      <button type="button" class="ag-sc-thumb ${i === idx ? 'on' : ''}" data-act="shot-select" data-id="${esc(id)}" data-idx="${i}" title="${esc(it.name)}">
        <img src="${shotImgUrl(id, it, true)}" alt="${esc(it.name)}" loading="lazy">
      </button>`).join('')}</div>` : '';

    bodyHtml = `<div id="ag-shots-carousel" class="ag-shot-carousel ${fullMode ? 'full' : 'overview'} ${UI.shotsAutoplay ? '' : 'paused'}" data-shots-id="${esc(id)}">
      <div class="ag-sc-stage">
        <img class="ag-sc-img anim" src="${shotImgUrl(id, cur, false)}" alt="${esc(cur.name)}" data-act="shot-open" data-id="${esc(id)}" data-idx="${idx}" title="Clique para ampliar em tela cheia">
        ${shown.length > 1 ? `<button type="button" class="ag-sc-nav prev" data-act="shot-step" data-id="${esc(id)}" data-dir="-1" aria-label="Screenshot anterior">‹</button><button type="button" class="ag-sc-nav next" data-act="shot-step" data-id="${esc(id)}" data-dir="1" aria-label="Próxima screenshot">›</button>` : ''}
        <div class="ag-sc-bar">
          <div class="ag-sc-info">
            <span class="ag-shot-badge ag-sc-badge ${esc(cur.source)}">${srcLabel[cur.source] || cur.source}</span>
            <span class="ag-sc-meta">${idx + 1} / ${shown.length} · ${esc(cur.name)}${esc(dt)}</span>
          </div>
          <div class="ag-sc-ctrls">
            ${shown.length > 1 ? `<button type="button" class="ag-sc-btn" data-act="shots-autoplay-toggle" data-id="${esc(id)}" title="${UI.shotsAutoplay ? 'Pausar passagem automática' : 'Retomar passagem automática'}">${UI.shotsAutoplay ? '⏸ Pausar' : '▶ Auto'}</button>` : ''}
            <button type="button" class="ag-sc-btn ag-sc-fs" data-act="shot-open" data-id="${esc(id)}" data-idx="${idx}" title="Abrir em tela cheia">⤢ Tela cheia</button>
            <button type="button" class="ag-sc-btn danger ag-sc-del" data-act="shots-del" data-id="${esc(id)}" data-name="${esc(cur.name)}" title="Remover captura" ${cur.source === 'manual' ? '' : 'hidden'}>×</button>
          </div>
        </div>
        ${shown.length > 1 && UI.shotsAutoplay ? '<div class="ag-sc-prog"><i></i></div>' : ''}
      </div>
      ${strip}
    </div>`;
  } else {
    const thumbs = items.slice(0, limit).map((it, idx) => `
      <div class="ag-shot-card">
        <button type="button" class="ag-shot-thumb" data-act="shot-open" data-id="${esc(id)}" data-idx="${idx}" title="${esc(it.name)}">
          <img src="${shotImgUrl(id, it, true)}" alt="${esc(it.name)}" loading="lazy">
          <span class="ag-shot-badge ${esc(it.source)}">${srcLabel[it.source] || it.source}</span>
        </button>
        ${it.source === 'manual' ? `<button type="button" class="ag-shot-del" data-act="shots-del" data-id="${esc(id)}" data-name="${esc(it.name)}" title="Remover captura">×</button>` : ''}
      </div>`).join('');
    bodyHtml = `<div class="ag-shots-grid" style="${fullMode ? 'max-height:none' : ''}">${thumbs}</div>`;
  }

  slot.innerHTML = `
    <div class="ag-shots-head">
      <div><b>Screenshots (${data?.total || 0})</b>${state.settings?.preferences?.autoScreenshots !== false ? '<span class="cd-shot-auto-pill" title="Capturas tiradas no Windows (Win+PrtSc / Game Bar) enquanto o jogo estiver aberto entram automaticamente aqui">🟢 Captura automática ativa</span>' : ''}${customDir ? `<small class="ag-shots-dir" title="${esc(customDir)}">📁 ${esc(customDir)}</small>` : ''}</div>
      <div class="ag-shots-acts">
        ${modePills}
        <button type="button" class="btn btn-ghost btn-sm" data-act="shots-add" data-id="${esc(id)}">＋ Adicionar fotos</button>
        <button type="button" class="btn btn-ghost btn-sm" data-act="shots-dir" data-id="${esc(id)}">📁 Vincular pasta</button>
        ${customDir ? `<button type="button" class="btn btn-ghost btn-sm" data-act="shots-open" data-id="${esc(id)}" data-target="custom" title="Abrir pasta vinculada">Abrir pasta</button><button type="button" class="btn btn-ghost btn-sm" data-act="shots-dir-clear" data-id="${esc(id)}" title="Desvincular pasta">×</button>` : ''}
        ${hasSteam ? `<button type="button" class="btn btn-ghost btn-sm" data-act="shots-open" data-id="${esc(id)}" data-target="steam" title="Abrir screenshots da Steam">Steam</button>` : ''}
        ${hasManual && !customDir ? `<button type="button" class="btn btn-ghost btn-sm" data-act="shots-open" data-id="${esc(id)}" data-target="manual" title="Abrir pasta de capturas manuais">Manuais</button>` : ''}
        ${!fullMode && allItems.length > (viewMode === 'carousel' ? 1 : limit) ? `<button type="button" class="btn btn-primary btn-sm" data-act="game-tab" data-tab="screenshots">Ver todas (${allItems.length})</button>` : ''}
      </div>
    </div>
    ${filterBar}
    ${bodyHtml}`;

  const carousel = $('#ag-shots-carousel');
  if (carousel) {
    carousel.addEventListener('mouseenter', () => { carousel.dataset.hover = '1'; });
    carousel.addEventListener('mouseleave', () => { carousel.dataset.hover = ''; });
    startShotCarousel(id);
  }
}

async function loadGameScreenshots(id) {
  const slot = $('#ag-shots-slot');
  if (!slot || slot.dataset.shotsId !== String(id)) return;
  try {
    const data = await api('screenshots-list', { id });
    renderScreenshotsSlot(id, data);
  } catch {
    const cur = $('#ag-shots-slot');
    if (cur && cur.dataset.shotsId === String(id)) {
      cur.innerHTML = '<span class="muted" style="font-size:.78rem">Não foi possível carregar as screenshots.</span>';
    }
  }
}

function openShotLightbox(id, items, startIdx = 0) {
  document.querySelectorAll('.ag-lightbox').forEach(n => n.remove());
  let idx = Math.max(0, Math.min(items.length - 1, startIdx));
  const box = document.createElement('div');
  box.className = 'ag-lightbox';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  const draw = () => {
    const it = items[idx];
    if (!it) return;
    const dt = it.at ? new Date(it.at).toLocaleString('pt-BR') : '';
    box.innerHTML = `
      <div class="ag-lb-top">
        <span>${idx + 1} / ${items.length} · ${esc(it.name)}${dt ? ` · ${esc(dt)}` : ''}</span>
        <button type="button" class="icon-btn ag-lb-close" aria-label="Fechar">${I.x}</button>
      </div>
      <div class="ag-lb-stage">
        ${items.length > 1 ? '<button type="button" class="ag-lb-nav prev" aria-label="Anterior">‹</button>' : ''}
        <img src="${shotImgUrl(id, it)}" alt="${esc(it.name)}">
        ${items.length > 1 ? '<button type="button" class="ag-lb-nav next" aria-label="Próxima">›</button>' : ''}
      </div>`;
    box.querySelector('.ag-lb-close')?.addEventListener('click', close);
    box.querySelector('.ag-lb-nav.prev')?.addEventListener('click', e => { e.stopPropagation(); idx = (idx - 1 + items.length) % items.length; draw(); });
    box.querySelector('.ag-lb-nav.next')?.addEventListener('click', e => { e.stopPropagation(); idx = (idx + 1) % items.length; draw(); });
  };
  const onKey = e => {
    if (e.key === 'Escape') { e.stopImmediatePropagation(); close(); }
    else if (e.key === 'ArrowLeft' && items.length > 1) { idx = (idx - 1 + items.length) % items.length; draw(); }
    else if (e.key === 'ArrowRight' && items.length > 1) { idx = (idx + 1) % items.length; draw(); }
  };
  function close() {
    window.removeEventListener('keydown', onKey, true);
    box.remove();
  }
  box.addEventListener('click', e => { if (e.target === box || e.target.classList.contains('ag-lb-stage')) close(); });
  window.addEventListener('keydown', onKey, true);
  draw();
  document.body.appendChild(box);
}

function renderStatsAnalyticsSlot() {
  const cur = $('#ag-analytics-slot');
  const d = UI._statsAnalytics;
  if (!cur || !d) return;
  const fmtDur = sec => sec >= 3600 ? (sec / 3600).toFixed(1) + 'h' : Math.max(1, Math.round(sec / 60)) + 'm';
  const streak = d.streak || { current: 0, best: 0 };
  const skEl = $('#cd-kpi-streak'), skSub = $('#cd-kpi-streak-sub');
  if (skEl) skEl.textContent = streak.current > 0 ? `${streak.current}d` : '0d';
  if (skSub) skSub.textContent = `Sequência · Recorde ${streak.best || 0}d`;

  const wds = Array.isArray(d.weekdaySeconds) ? d.weekdaySeconds : [];
  const topDay = wds.reduce((b, x) => (x.seconds > (b?.seconds || 0) ? x : b), null);
  const pers = Array.isArray(d.periodSeconds) ? d.periodSeconds : [];
  const topPer = pers.reduce((b, x) => (x.seconds > (b?.seconds || 0) ? x : b), null);
  const longS = d.longestSession;
  const habitsHtml = `<div class="cd-habits-grid">
    <div class="cd-habit-card"><small>🔥 Sequência</small><b>${streak.current} dia(s)</b><span>Recorde histórico: ${streak.best || 0} dia(s)</span></div>
    <div class="cd-habit-card"><small>📅 Dia favorito</small><b>${topDay && topDay.seconds > 0 ? esc(topDay.label) : '—'}</b><span>${topDay && topDay.seconds > 0 ? fmtDur(topDay.seconds) + ' acumulados' : 'Sem sessões ainda'}</span></div>
    <div class="cd-habit-card"><small>🕒 Horário preferido</small><b>${topPer && topPer.seconds > 0 ? `${esc(topPer.icon)} ${esc(topPer.label)}` : '—'}</b><span>${topPer && topPer.seconds > 0 ? fmtDur(topPer.seconds) + ' neste turno' : 'Sem dados'}</span></div>
    <div class="cd-habit-card"><small>⏱ Média por sessão</small><b>${d.avgSessionSeconds >= 60 ? fmtDur(d.avgSessionSeconds) : '—'}</b><span title="${esc(longS?.title || '')}">${longS ? `Recorde: ${fmtDur(longS.seconds)} · ${esc(longS.title)}` : `${d.totalSessions || 0} sessões`}</span></div>
  </div>`;

  const tab = UI.statsChartTab || '14d';
  const tabsHtml = `<div class="cd-chart-tabs" role="tablist">
    <button type="button" class="${tab === '14d' ? 'on' : ''}" data-act="stats-chart-tab" data-ct="14d">14 dias</button>
    <button type="button" class="${tab === 'heatmap' ? 'on' : ''}" data-act="stats-chart-tab" data-ct="heatmap">12 semanas</button>
    <button type="button" class="${tab === '6m' ? 'on' : ''}" data-act="stats-chart-tab" data-ct="6m">6 meses</button>
  </div>`;

  let chartHtml = '';
  if (tab === 'heatmap' && Array.isArray(d.heatmap) && d.heatmap.length) {
    const cells = d.heatmap.map(c => `<span class="cd-hm-cell lvl-${c.level}" title="${esc(c.label)}: ${c.seconds > 0 ? fmtDur(c.seconds) : '0m'}"></span>`).join('');
    chartHtml = `<div class="cd-heatmap-wrap"><div class="cd-heatmap">${cells}</div><div class="cd-hm-legend"><span>Menos</span>${[0,1,2,3,4].map(l => `<span class="cd-hm-cell lvl-${l}"></span>`).join('')}<span>Mais</span></div></div>`;
  } else if (tab === '6m' && Array.isArray(d.months) && d.months.length) {
    const maxM = Math.max(60, ...d.months.map(x => Number(x.seconds) || 0));
    chartHtml = `<div class="cd-month-bars">${d.months.map(m => {
      const sec = Number(m.seconds) || 0, hPct = sec > 0 ? Math.max(6, Math.round((sec / maxM) * 100)) : 2;
      return `<div class="ag-chart-col" title="${esc(m.label)}: ${sec > 0 ? fmtDur(sec) : '0m'}"><span class="ag-chart-val">${sec >= 60 ? fmtDur(sec) : ''}</span><div class="ag-chart-track"><div class="ag-chart-bar ${sec > 0 ? 'has' : ''}" style="height:${hPct}%"></div></div><small>${esc(m.label)}</small></div>`;
    }).join('')}</div>`;
  } else {
    const days = Array.isArray(d.days) ? d.days : [];
    const maxSec = Math.max(60, ...days.map(x => Number(x.seconds) || 0));
    chartHtml = `<div class="ag-chart-bars">${days.map(day => {
      const sec = Number(day.seconds) || 0, hPct = sec > 0 ? Math.max(6, Math.round((sec / maxSec) * 100)) : 2;
      return `<div class="ag-chart-col" title="${esc(day.label)}: ${sec > 0 ? fmtDur(sec) : '0m'}"><span class="ag-chart-val">${sec >= 60 ? fmtDur(sec) : ''}</span><div class="ag-chart-track"><div class="ag-chart-bar ${sec > 0 ? 'has' : ''}" style="height:${hPct}%"></div></div><small>${esc(day.label)}</small></div>`;
    }).join('')}</div>`;
  }

  const sess = Array.isArray(d.recentSessions) ? d.recentSessions : [];
  const sessHtml = sess.length ? `<div class="ag-sess-list">${sess.map(s => {
    const dt = s.startedAt ? new Date(s.startedAt).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }) : '';
    const gObj = s.gameId ? G(s.gameId) : null;
    const cvHtml = gObj ? `<div class="ag-sess-row-cv">${art(gObj, 'cover', true)}</div>` : '<div class="ag-sess-row-cv"></div>';
    return `<div class="ag-sess-row ag-sess-row-rich">${cvHtml}${gObj ? `<button type="button" class="ag-sess-title" data-act="open" data-id="${esc(s.gameId)}">${esc(s.title)}</button>` : `<span class="ag-sess-title">${esc(s.title)}</span>`}<span class="muted">${esc(dt)}</span><b>${s.running ? '▶ Jogando' : fmtDur(s.seconds)}</b></div>`;
  }).join('')}</div>` : '<p class="muted" style="font-size:.82rem;margin:10px 0 0">Nenhuma sessão recente registrada pelo launcher ainda.</p>';

  const summary = d.total14dSeconds > 0
    ? `Últimos 14 dias: <b>${fmtDur(d.total14dSeconds)}</b> em <b>${d.activeDays}</b> dia(s)${d.bestDay ? ` · Pico em ${esc(d.bestDay.label)} (${fmtDur(d.bestDay.seconds)})` : ''}`
    : 'Jogue pelo Cinder Deck ou Steam para alimentar seus gráficos diários.';
  cur.innerHTML = `<div class="ag-analytics-head"><div><h2 class="ag-sec-h" style="margin:0">Central de Atividade &amp; Sessões</h2><span class="muted" style="font-size:.8rem">${summary}</span></div>${tabsHtml}</div>${habitsHtml}${chartHtml}<h3 class="ag-sub-h">Últimas sessões</h3>${sessHtml}`;
}

async function loadStatsAnalytics() {
  const slot = $('#ag-analytics-slot');
  if (!slot) return;
  try {
    UI._statsAnalytics = await api('stats-analytics');
    renderStatsAnalyticsSlot();
  } catch {
    const cur = $('#ag-analytics-slot');
    if (cur) cur.innerHTML = '<h2 class="ag-sec-h">Central de Atividade &amp; Sessões</h2><p class="muted" style="font-size:.82rem">Não foi possível carregar o histórico de sessões.</p>';
  }
}

(() => {
  let lastBackTs = 0, lastFwdTs = 0;
  window.__cinderNavBack = () => {
    const now = Date.now();
    if (now - lastBackTs < 220) return;
    lastBackTs = now;
    const lb = document.querySelector('.ag-lightbox');
    if (lb) {
      const closeBtn = lb.querySelector('.ag-lb-close');
      if (closeBtn) closeBtn.click();
      else lb.remove();
      return;
    }
    if (working) return;
    if (UI.modalKey) {
      E ? edCancel() : closeModal();
      return;
    }
    if (UI.view === 'game') {
      UI.forwardHistory = UI.forwardHistory || [];
      UI.forwardHistory.push({ view: 'game', gameId: UI.gameId, gameTab: UI.gameTab, scroll: window.scrollY || 0 });
      backFromGame();
      return;
    }
    if (dirty) {
      toast(T("ui.20b6464335cb"), true);
      return;
    }
    if (Array.isArray(UI.viewHistory) && UI.viewHistory.length) {
      const prev = UI.viewHistory.pop();
      UI.forwardHistory = UI.forwardHistory || [];
      UI.forwardHistory.push({ view: UI.view, scroll: window.scrollY || 0 });
      UI.view = prev.view || 'library';
      render();
      window.scrollTo(0, prev.scroll || 0);
      if (UI.view === 'owned') task(loadOwned, T("ui.434d051484a6"));
      return;
    }
    if (UI.view !== 'library') {
      UI.forwardHistory = UI.forwardHistory || [];
      UI.forwardHistory.push({ view: UI.view, scroll: window.scrollY || 0 });
      UI.view = 'library';
      render();
      window.scrollTo(0, 0);
    }
  };
  window.__cinderNavForward = () => {
    const now = Date.now();
    if (now - lastFwdTs < 220) return;
    lastFwdTs = now;
    if (working || UI.modalKey || dirty || document.querySelector('.ag-lightbox')) return;
    if (!Array.isArray(UI.forwardHistory) || !UI.forwardHistory.length) return;
    const next = UI.forwardHistory.pop();
    if (next.view === 'game' && next.gameId && G(next.gameId)) {
      UI.prevView = UI.view || 'library';
      UI.prevScroll = window.scrollY || 0;
      UI.gameId = next.gameId;
      UI.gameTab = next.gameTab || 'overview';
      UI.view = 'game';
      render();
      window.scrollTo(0, next.scroll || 0);
      return;
    }
    if (UI.view && UI.view !== next.view && UI.view !== 'game') {
      UI.viewHistory = UI.viewHistory || [];
      UI.viewHistory.push({ view: UI.view, scroll: window.scrollY || 0 });
    }
    UI.view = next.view || 'library';
    UI.gameId = null;
    render();
    window.scrollTo(0, next.scroll || 0);
    if (UI.view === 'owned') task(loadOwned, T("ui.434d051484a6"));
  };
  window.addEventListener('mousedown', e => { if (e.button === 3 || e.button === 4) e.preventDefault(); });
  window.addEventListener('mouseup', e => {
    if (e.button === 3) { e.preventDefault(); window.__cinderNavBack(); }
    else if (e.button === 4) { e.preventDefault(); window.__cinderNavForward(); }
  });
  window.addEventListener('auxclick', e => { if (e.button === 3 || e.button === 4) e.preventDefault(); });
  document.addEventListener('wheel', e => {
    const dock = e.target.closest?.('.oc-dock');
    if (dock && Math.abs(e.deltaY) > Math.abs(e.deltaX) && dock.scrollWidth > dock.clientWidth) {
      e.preventDefault();
      dock.scrollLeft += e.deltaY;
    }
  }, { passive: false });
})();

/* ========== PERFIL GAMER (HOME) ========== */
function getGamerProfile(){
  const raw=S.profile||{};
  const accounts=state.settings?.accounts||[],active=accounts.find(a=>a.id===state.settings?.account)||accounts[0];
  return {
    displayName:raw.displayName||active?.name||'Jogador',
    badge:raw.badge||'Colecionador',
    bio:raw.bio||'',
    avatarArt:raw.avatarArt||'',
    steamAvatar:active?.avatar||'',
    bannerArt:raw.bannerArt||'',
    bannerTitle:raw.bannerTitle||'',
    bannerPosition:Number.isFinite(Number(raw.bannerPosition))?Number(raw.bannerPosition):30,
    platforms:Array.isArray(raw.platforms)&&raw.platforms.length?raw.platforms:['pc'],
    favorites:Array.isArray(raw.favorites)?raw.favorites:[],
    gallery:Array.isArray(raw.gallery)?raw.gallery:[],
  };
}

function favCoverSrc(fav){
  if(!fav)return '';
  if(fav.coverArt)return artURL(fav.coverArt);
  if(fav.kind==='library'&&fav.refId){
    const g=G(fav.refId);
    if(g?.art?.cover)return artURL(g.art.cover);
    if(g?.native&&!g?.shortcut&&g?.appId)return `https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/${g.appId}/library_600x900_2x.jpg`;
  }
  return fav.coverUrl||'';
}

function defaultProfileHeroSrc(prof){
  if(prof.bannerArt)return artURL(prof.bannerArt,'hero');
  const f0=prof.favorites?.[0];
  if(f0?.kind==='library'&&f0.refId){
    const g=G(f0.refId);
    if(g?.art?.hero)return artURL(g.art.hero,'hero');
    if(g?.art?.wide)return artURL(g.art.wide,'hero');
    if(g?.native&&!g?.shortcut&&g?.appId)return `https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/${g.appId}/library_hero.jpg`;
  }
  if(f0?.kind==='external'&&f0.refId){
    const rv=S.reviews.find(r=>r.id===f0.refId);
    if(rv?.heroArt)return artURL(rv.heroArt,'hero');
  }
  return '';
}

function shortenGenreLabel(g){
  const s=String(g||'').trim();
  if(/role-playing|\brpg\b/i.test(s))return 'RPG';
  if(/hack and slash|beat 'em up/i.test(s))return 'Ação';
  if(/real time strategy|\brts\b|strategy/i.test(s))return 'Estratégia';
  if(/adventure/i.test(s))return 'Aventura';
  if(/shooter/i.test(s))return 'Shooter';
  if(/platform/i.test(s))return 'Plataforma';
  if(/racing/i.test(s))return 'Corrida';
  if(/fighting/i.test(s))return 'Luta';
  if(/simul/i.test(s))return 'Simulação';
  if(/puzzle/i.test(s))return 'Puzzle';
  if(/indie/i.test(s))return 'Indie';
  if(/action/i.test(s))return 'Ação';
  return s.length>14?s.slice(0,13)+'…':s;
}

function computeProfileMetrics(){
  const pool=buildPosterPool();
  const totalGames=pool.length;
  const finishedCount=pool.filter(x=>['finished','completed'].includes(x.status)).length;
  const completedCount=pool.filter(x=>x.status==='completed').length;
  const publishedReviews=reviewsCombinedList().filter(x=>!x.isDraft);
  const reviewsCount=publishedReviews.length;
  const totalHours=Math.round(pool.reduce((s,x)=>s+(Number(x.hours)||0),0)*10)/10;

  const curYear=String(new Date().getFullYear());
  const hasMarkedYear=pool.some(x=>x.markedYear===curYear);
  const yearItems=filterPosterItems(pool,curYear,hasMarkedYear);
  const yearGames=yearItems.length;
  const yearFinished=yearItems.filter(x=>['finished','completed'].includes(x.status)).length;
  const yearHours=Math.round(yearItems.reduce((s,x)=>s+(Number(x.hours)||0),0)*10)/10;

  const starKeys=[0.5,1,1.5,2,2.5,3,3.5,4,4.5,5];
  const counts=Object.fromEntries(starKeys.map(k=>[String(k),0]));
  const rated=pool.filter(x=>x.rating>0);
  for(const it of rated){
    const r=clampHalfRating(it.rating);
    if(r>=0.5)counts[String(r)]=(counts[String(r)]||0)+1;
  }
  const avgRating=rated.length?Math.round((rated.reduce((s,x)=>s+x.rating,0)/rated.length)*10)/10:0;
  const buckets=starKeys.map(k=>[k,counts[String(k)]||0]);
  const maxBucket=Math.max(1,...buckets.map(b=>b[1]));

  const gCounts=new Map();
  const addGenre=raw=>{
    const lbl=shortenGenreLabel(raw);
    if(!lbl)return;
    gCounts.set(lbl,(gCounts.get(lbl)||0)+1);
  };
  for(const g of collection())for(const gn of (g.metadata?.genres||[]))addGenre(gn);
  for(const r of S.reviews)if(!r.isDraft)for(const gn of (r.genres||[]))addGenre(gn);
  const sortedGenres=[...gCounts.entries()].sort((a,b)=>b[1]-a[1]).slice(0,5);
  const maxGenre=sortedGenres.length?Math.max(1,sortedGenres[0][1]):1;
  const topGenres=sortedGenres.map(([label,count])=>({label,count,ratio:Math.max(0.28,count/maxGenre)}));

  return {
    totalGames,finishedCount,completedCount,reviewsCount,totalHours,
    curYear,yearGames,yearFinished,yearHours,
    buckets,maxBucket,avgRating,ratedCount:rated.length,
    topGenres,
  };
}

function openProfileEditModal(){
  const p=getGamerProfile();
  UI.profileMod={
    type:'edit',
    draft:{
      displayName:p.displayName,
      badge:p.badge,
      bio:p.bio,
      avatarArt:p.avatarArt,
      bannerArt:p.bannerArt,
      bannerTitle:p.bannerTitle,
      bannerPosition:p.bannerPosition,
      platforms:[...p.platforms],
    },
  };
  renderProfileModal();
}

function openProfileBannerModal(){
  const p=getGamerProfile();
  UI.profileMod={
    type:'banner',
    tab:'library',
    libQ:'',
    onlineQ:'',
    results:[],
    searching:false,
    fetchingKey:'',
    bannerArt:p.bannerArt,
    bannerTitle:p.bannerTitle,
    bannerPosition:p.bannerPosition,
  };
  renderProfileModal();
}

function openProfileFavPicker(slotIdx=0){
  UI.profileMod={
    type:'fav',
    slot:Math.max(0,Math.min(4,Number(slotIdx)||0)),
    tab:'library',
    libQ:'',
    onlineQ:'',
    results:[],
    searching:false,
    fetchingKey:'',
  };
  renderProfileModal();
}

async function runProfileOnlineSearch(target='banner'){
  const m=UI.profileMod;if(!m)return;
  const qEl=target==='banner'?$('#prof-ban-q'):$('#prof-fav-q');
  const query=String(qEl?.value??m.onlineQ??'').trim();
  if(query.length<2)return toast('Digite pelo menos 2 letras para pesquisar.',true);
  m.onlineQ=query;m.searching=true;m.results=[];
  renderProfileModal();
  try{
    const r=await api('reviews-search',{query});
    if(!UI.profileMod||UI.profileMod.type!==m.type)return;
    UI.profileMod.results=r.items||[];
  }catch(e){toast(e.message,true);}
  finally{
    if(UI.profileMod&&UI.profileMod.type===m.type){UI.profileMod.searching=false;renderProfileModal();}
  }
}

async function pickProfileOnlineBanner(choice){
  const m=UI.profileMod;if(!m||m.type!=='banner'||!choice)return;
  m.fetchingKey=choice;renderProfileModal();
  try{
    const r=await api('reviews-fetch',{choice});
    const d=r.draft||{};
    const art=d.heroArt||d.coverArt||'';
    if(!art)throw Error('Esse jogo não retornou imagem de fundo.');
    if(UI.profileMod?.type==='banner'){
      UI.profileMod.bannerArt=art;
      UI.profileMod.bannerTitle=d.title||'Jogo selecionado';
    }
  }finally{
    if(UI.profileMod?.type==='banner'){UI.profileMod.fetchingKey='';renderProfileModal();}
  }
}

async function applyProfileFavLocal(kind,refId){
  const m=UI.profileMod;if(!m||m.type!=='fav')return;
  const prof=getGamerProfile();
  const favs=[...prof.favorites];
  let entry=null;
  if(kind==='library'){
    const g=G(refId);if(!g)return;
    entry={
      id:'fav-'+Date.now(),kind:'library',refId:g.id,title:g.title,
      platform:g.native?'PC (Steam)':gamePlat(g),year:g.year||'',
      coverArt:g.art?.cover||'',
      coverUrl:(!g.art?.cover&&g.native&&!g.shortcut&&g.appId)?`https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/${g.appId}/library_600x900_2x.jpg`:'',
    };
  }else{
    const r=S.reviews.find(x=>x.id===refId);if(!r)return;
    entry={id:'fav-'+Date.now(),kind:'external',refId:r.id,title:r.title,platform:r.platform||'',year:r.year||'',coverArt:r.coverArt||'',coverUrl:''};
  }
  const existingIdx=favs.findIndex(x=>x&&(x.refId&&x.refId===entry.refId||x.title.toLowerCase()===entry.title.toLowerCase()));
  if(existingIdx>=0&&existingIdx!==m.slot)favs.splice(existingIdx,1);
  while(favs.length<=m.slot)favs.push(null);
  favs[m.slot]=entry;
  const clean=favs.filter(Boolean).slice(0,5);
  const res=await api('profile-save',{favorites:clean});
  S.profile=res.profile;
  UI.profileMod=null;closeModal(true);render();
  toast(`#${Math.min(m.slot+1,clean.length)} Favorito definido: ${entry.title}`);
}

async function applyProfileFavOnline(choice){
  const m=UI.profileMod;if(!m||m.type!=='fav'||!choice)return;
  m.fetchingKey=choice;renderProfileModal();
  try{
    const r=await api('reviews-fetch',{choice});
    const d=r.draft||{};
    const entry={
      id:'fav-'+Date.now(),kind:'custom',refId:'',title:d.title||'Jogo',
      platform:(d.platform||'PC').slice(0,50),year:d.year||'',
      coverArt:d.coverArt||d.heroArt||'',coverUrl:'',
    };
    const favs=[...getGamerProfile().favorites];
    while(favs.length<=m.slot)favs.push(null);
    favs[m.slot]=entry;
    const clean=favs.filter(Boolean).slice(0,5);
    const saved=await api('profile-save',{favorites:clean});
    S.profile=saved.profile;
    UI.profileMod=null;closeModal(true);render();
    toast(`#${Math.min(m.slot+1,clean.length)} Favorito definido: ${entry.title}`);
  }finally{
    if(UI.profileMod?.type==='fav'){UI.profileMod.fetchingKey='';}
  }
}

async function moveProfileFav(idx,delta){
  const favs=[...getGamerProfile().favorites];
  const target=idx+delta;
  if(idx<0||target<0||idx>=favs.length||target>=favs.length)return;
  [favs[idx],favs[target]]=[favs[target],favs[idx]];
  const res=await api('profile-save',{favorites:favs});
  S.profile=res.profile;
  if(UI.profileMod?.type==='fav')UI.profileMod.slot=target;
  render();renderProfileModal();
}

async function clearProfileFav(idx){
  const favs=[...getGamerProfile().favorites];
  if(idx<0||idx>=favs.length)return;
  favs.splice(idx,1);
  const res=await api('profile-save',{favorites:favs});
  S.profile=res.profile;
  if(UI.profileMod?.type==='fav')UI.profileMod.slot=Math.max(0,Math.min(4,idx));
  render();renderProfileModal();
}

async function saveProfileEditModal(){
  const m=UI.profileMod;if(!m||m.type!=='edit')return;
  const d=m.draft;
  d.displayName=$('#prof-ed-name')?.value??d.displayName;
  d.badge=$('#prof-ed-badge')?.value??d.badge;
  d.bio=$('#prof-ed-bio')?.value??d.bio;
  d.bannerPosition=Number($('#prof-ed-bpos')?.value??d.bannerPosition);
  const res=await api('profile-save',{
    displayName:d.displayName,
    badge:d.badge,
    bio:d.bio,
    avatarArt:d.avatarArt,
    bannerPosition:d.bannerPosition,
    platforms:d.platforms,
  });
  S.profile=res.profile;
  UI.profileMod=null;closeModal(true);render();
  toast('Perfil atualizado!');
}

function renderProfileModal(){
  const m=UI.profileMod;if(!m)return;
  if(m.type==='edit'){
    const d=m.draft;
    const steamAv=getGamerProfile().steamAvatar;
    const avSrc=d.avatarArt?artURL(d.avatarArt):steamAv;
    const plats=[['pc','🖥️ PC'],['ps','🎮 PlayStation'],['xbox','🟩 Xbox'],['nintendo','🕹️ Nintendo'],['retro','👾 Retrô']];
    modal(`<div class="sheet dlg cd-prof-modal" role="dialog" aria-modal="true" aria-label="Editar Perfil">
      <button class="icon-btn close" data-act="close" aria-label="Fechar">${I.x}</button>
      <h2>✏️ Editar Perfil Gamer</h2>
      <div class="cd-prof-ed-top">
        <div class="cd-prof-ed-av">
          <div class="cd-prof-avatar sm">${avSrc?`<img src="${esc(avSrc)}" alt="">`:`<span>${esc((d.displayName||'J').slice(0,1).toUpperCase())}</span>`}</div>
          <div class="root-actions">
            <button type="button" class="btn btn-ghost btn-sm" data-act="prof-avatar-pick">🖼️ Trocar Avatar</button>
            ${d.avatarArt?`<button type="button" class="btn btn-ghost btn-sm" data-act="prof-avatar-clear">Usar da Steam</button>`:''}
            <button type="button" class="btn btn-ghost btn-sm" data-act="prof-banner-open">🌄 Trocar Fundo</button>
          </div>
        </div>
        <div class="cd-prof-ed-fields">
          <label class="rv-field"><span>Nome de exibição</span><input class="inp" id="prof-ed-name" value="${esc(d.displayName||'')}" maxlength="60" placeholder="Seu nick gamer"></label>
          <label class="rv-field"><span>Título / Selo</span><input class="inp" id="prof-ed-badge" value="${esc(d.badge||'')}" maxlength="32" placeholder="Ex.: Colecionador, Caçador de Platinas"></label>
          <label class="rv-field"><span>Bio curta (opcional)</span><input class="inp" id="prof-ed-bio" value="${esc(d.bio||'')}" maxlength="220" placeholder="Fale um pouco sobre seus gostos nos games..."></label>
          <div class="rv-field"><span>Plataformas exibidas</span><div class="cd-prof-plat-picks">${plats.map(([k,lbl])=>`<button type="button" class="btn btn-sm ${(d.platforms||[]).includes(k)?'btn-primary':'btn-ghost'}" data-act="prof-edit-plat" data-p="${k}">${lbl}</button>`).join('')}</div></div>
          <label class="rv-field"><span>Enquadramento vertical do fundo (${d.bannerPosition}%)</span><input type="range" id="prof-ed-bpos" min="0" max="100" value="${Number(d.bannerPosition||30)}"></label>
        </div>
      </div>
      <div class="dlg-foot">
        <button type="button" class="btn btn-ghost" data-act="close">Cancelar</button>
        <button type="button" class="btn btn-primary" data-act="prof-edit-save">${I.check} Salvar Perfil</button>
      </div>
    </div>`,'profile-edit');
    $('#prof-ed-name')?.addEventListener('input',e=>{if(UI.profileMod?.type==='edit')UI.profileMod.draft.displayName=e.target.value;});
    $('#prof-ed-badge')?.addEventListener('input',e=>{if(UI.profileMod?.type==='edit')UI.profileMod.draft.badge=e.target.value;});
    $('#prof-ed-bio')?.addEventListener('input',e=>{if(UI.profileMod?.type==='edit')UI.profileMod.draft.bio=e.target.value;});
    $('#prof-ed-bpos')?.addEventListener('input',e=>{if(UI.profileMod?.type==='edit')UI.profileMod.draft.bannerPosition=Number(e.target.value);});
    return;
  }

  if(m.type==='banner'){
    const q=String(m.libQ||'').trim().toLowerCase();
    const libSources=[
      ...collection().filter(g=>g.art?.hero||g.art?.wide||g.art?.cover).map(g=>({title:g.title,art:g.art?.hero||g.art?.wide||g.art?.cover,sub:gamePlat(g)})),
      ...S.reviews.filter(r=>r.heroArt||r.coverArt).map(r=>({title:r.title,art:r.heroArt||r.coverArt,sub:r.platform||'Review'})),
    ].filter(x=>!q||x.title.toLowerCase().includes(q)).slice(0,24);
    const prevSrc=m.bannerArt?artURL(m.bannerArt,'hero'):'';
    const tabBody=m.tab==='online'
      ?`<div class="rv-search-bar"><input class="inp" id="prof-ban-q" value="${esc(m.onlineQ||'')}" placeholder="Ex.: Dark Souls III, Zelda Tears of the Kingdom, Bloodborne..." maxlength="140"><button type="button" class="btn btn-primary" data-act="prof-ban-search" ${m.searching?'disabled':''}>${I.search} Pesquisar</button></div>
        ${m.searching?`<p class="note">Buscando banners em HD…</p>`:(m.results.length?`<div class="rv-search-grid">${m.results.map(it=>`<button type="button" class="rv-res-card ${m.fetchingKey===it.key?'loading':''}" data-act="prof-ban-pick-online" data-key="${esc(it.key)}"><div class="rv-res-img">${it.previewUrl?`<img src="${esc(it.previewUrl)}" alt="">`:`<span>🎮</span>`}</div><div class="rv-res-body"><b>${esc(it.title)}</b><small>${esc(it.year||'Jogo')}</small></div><span class="rv-res-cta">${m.fetchingKey===it.key?'Baixando…':'Usar fundo'}</span></button>`).join('')}</div>`:`<p class="muted" style="font-size:.84rem">Pesquise qualquer jogo (Dark Souls, Zelda, Hollow Knight, etc.) para usar como fundo do seu Perfil.</p>`)}`
      :m.tab==='pc'
        ?`<div class="cd-prof-upload-box"><p class="muted">Escolha qualquer imagem wide/wallpaper em PNG, JPG ou WEBP do seu computador (até 16 MB).</p><button type="button" class="btn btn-primary" data-act="prof-ban-upload">📁 Escolher imagem do PC</button></div>`
        :`<input class="inp" id="prof-ban-lib-q" value="${esc(m.libQ||'')}" placeholder="Filtrar jogos da sua biblioteca…" style="margin-bottom:10px">
          <div class="cd-prof-ban-grid">${libSources.map(it=>`<button type="button" class="cd-prof-ban-card ${m.bannerArt===it.art?'on':''}" data-act="prof-ban-pick-lib" data-art="${esc(it.art)}" data-title="${esc(it.title)}"><img src="${artURL(it.art,'gallery')}" alt="" loading="lazy"><span><b>${esc(it.title)}</b><small>${esc(it.sub)}</small></span></button>`).join('')}</div>`;

    modal(`<div class="sheet dlg cd-prof-modal lg" role="dialog" aria-modal="true" aria-label="Escolher Fundo do Perfil">
      <button class="icon-btn close" data-act="close" aria-label="Fechar">${I.x}</button>
      <h2>🖼️ Escolher Fundo do Perfil</h2>
      <div class="cd-prof-ban-prev">
        ${prevSrc?`<img src="${prevSrc}" alt="" style="object-position:center ${m.bannerPosition}%">`:`<div class="cd-prof-hero-grad"><span>Sem imagem de fundo personalizada (usando padrão do favorito #1)</span></div>`}
        <div class="cd-prof-ban-prev-info"><span>${m.bannerTitle?`Fundo: <b>${esc(m.bannerTitle)}</b>`:'Fundo padrão'}</span>${m.bannerArt?`<button type="button" class="btn btn-ghost btn-sm" data-act="prof-ban-clear">Remover fundo</button>`:''}</div>
      </div>
      <label class="rv-field" style="margin-bottom:10px"><span>Posição vertical do fundo (${m.bannerPosition}%)</span><input type="range" id="prof-ban-pos" min="0" max="100" value="${m.bannerPosition}"></label>
      <div class="cd-card-opt-grp" style="margin-bottom:10px">
        <button type="button" class="btn btn-sm ${m.tab==='library'?'btn-primary':'btn-ghost'}" data-act="prof-ban-tab" data-tab="library">📚 Meus Jogos</button>
        <button type="button" class="btn btn-sm ${m.tab==='online'?'btn-primary':'btn-ghost'}" data-act="prof-ban-tab" data-tab="online">🌐 Pesquisar Qualquer Jogo</button>
        <button type="button" class="btn btn-sm ${m.tab==='pc'?'btn-primary':'btn-ghost'}" data-act="prof-ban-tab" data-tab="pc">📁 Imagem do PC</button>
      </div>
      ${tabBody}
      <div class="dlg-foot">
        <button type="button" class="btn btn-ghost" data-act="close">Cancelar</button>
        <button type="button" class="btn btn-primary" data-act="prof-ban-save">${I.check} Aplicar Fundo</button>
      </div>
    </div>`,'profile-banner');

    $('#prof-ban-pos')?.addEventListener('input',e=>{
      if(UI.profileMod?.type!=='banner')return;
      UI.profileMod.bannerPosition=Number(e.target.value);
      const im=$('.cd-prof-ban-prev img');if(im)im.style.objectPosition=`center ${UI.profileMod.bannerPosition}%`;
    });
    $('#prof-ban-lib-q')?.addEventListener('input',e=>{
      if(UI.profileMod?.type!=='banner')return;
      UI.profileMod.libQ=e.target.value;
      clearTimeout(UI.profileMod._qt);
      UI.profileMod._qt=setTimeout(()=>{renderProfileModal();const el=$('#prof-ban-lib-q');el?.focus();el?.setSelectionRange(el.value.length,el.value.length);},120);
    });
    $('#prof-ban-q')?.addEventListener('input',e=>{if(UI.profileMod?.type==='banner')UI.profileMod.onlineQ=e.target.value;});
    return;
  }

  if(m.type==='fav'){
    const prof=getGamerProfile();
    const q=String(m.libQ||'').trim().toLowerCase();
    const localPool=[
      ...collection().map(g=>({kind:'library',id:g.id,title:g.title,sub:gamePlat(g),cov:g.art?.cover?artURL(g.art.cover,'thumb'):(g.native&&!g.shortcut&&g.appId?`https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/${g.appId}/library_600x900.jpg`:'')})),
      ...S.reviews.filter(r=>!r.isDraft).map(r=>({kind:'external',id:r.id,title:r.title,sub:r.platform||'Review',cov:r.coverArt?artURL(r.coverArt,'thumb'):''})),
    ].filter(x=>!q||x.title.toLowerCase().includes(q)).slice(0,30);

    const slotsBar=Array.from({length:5},(_,i)=>{
      const it=prof.favorites[i];
      return `<div class="cd-prof-slot-chip ${m.slot===i?'on':''}">
        <button type="button" class="cd-prof-slot-btn" data-act="prof-fav-slot" data-i="${i}">${i===0?'👑 ':'#'}${i===0?'1':i+1}: ${it?esc(it.title):'Vazio'}</button>
        ${it?`${i>0?`<button type="button" class="icon-btn sm" data-act="prof-fav-move" data-i="${i}" data-d="-1" title="Mover esquerda">←</button>`:''}${i<prof.favorites.length-1?`<button type="button" class="icon-btn sm" data-act="prof-fav-move" data-i="${i}" data-d="1" title="Mover direita">→</button>`:''}<button type="button" class="icon-btn sm" data-act="prof-fav-clear" data-i="${i}" title="Remover">${I.x}</button>`:''}
      </div>`;
    }).join('');

    const body=m.tab==='online'
      ?`<div class="rv-search-bar"><input class="inp" id="prof-fav-q" value="${esc(m.onlineQ||'')}" placeholder="Ex.: Persona 3 Reload, Elden Ring, Alan Wake II..." maxlength="140"><button type="button" class="btn btn-primary" data-act="prof-fav-search" ${m.searching?'disabled':''}>${I.search} Pesquisar</button></div>
        ${m.searching?`<p class="note">Pesquisando jogo…</p>`:(m.results.length?`<div class="rv-search-grid">${m.results.map(it=>`<button type="button" class="rv-res-card ${m.fetchingKey===it.key?'loading':''}" data-act="prof-fav-pick-online" data-key="${esc(it.key)}"><div class="rv-res-img">${it.previewUrl?`<img src="${esc(it.previewUrl)}" alt="">`:`<span>🎮</span>`}</div><div class="rv-res-body"><b>${esc(it.title)}</b><small>${esc(it.year||'Jogo')}</small></div><span class="rv-res-cta">${m.fetchingKey===it.key?'Salvando…':`Usar no #${m.slot+1}`}</span></button>`).join('')}</div>`:`<p class="muted" style="font-size:.84rem">Pesquise qualquer jogo mesmo que não esteja instalado no seu PC.</p>`)}`
      :`<input class="inp" id="prof-fav-lib-q" value="${esc(m.libQ||'')}" placeholder="Filtrar meus jogos e reviews…" style="margin-bottom:10px">
        <div class="cd-prof-fav-pick-grid">${localPool.map(it=>`<button type="button" class="cd-prof-fav-pick" data-act="prof-fav-pick-local" data-kind="${it.kind}" data-id="${esc(it.id)}">${it.cov?`<img src="${esc(it.cov)}" alt="" loading="lazy">`:`<span>${esc(it.title.slice(0,2).toUpperCase())}</span>`}<div><b>${esc(it.title)}</b><small>${esc(it.sub)}</small></div></button>`).join('')}</div>`;

    modal(`<div class="sheet dlg cd-prof-modal lg" role="dialog" aria-modal="true" aria-label="Jogos Favoritos">
      <button class="icon-btn close" data-act="close" aria-label="Fechar">${I.x}</button>
      <h2>👑 Top 5 Jogos Favoritos · Editando Slot #${m.slot+1}</h2>
      <div class="cd-prof-slots-bar">${slotsBar}</div>
      <div class="cd-card-opt-grp" style="margin:10px 0">
        <button type="button" class="btn btn-sm ${m.tab==='library'?'btn-primary':'btn-ghost'}" data-act="prof-fav-tab" data-tab="library">📚 Meus Jogos &amp; Reviews</button>
        <button type="button" class="btn btn-sm ${m.tab==='online'?'btn-primary':'btn-ghost'}" data-act="prof-fav-tab" data-tab="online">🌐 Pesquisar Qualquer Jogo</button>
      </div>
      ${body}
      <div class="dlg-foot"><button type="button" class="btn btn-ghost" data-act="close">Fechar</button></div>
    </div>`,'profile-favs');

    $('#prof-fav-lib-q')?.addEventListener('input',e=>{
      if(UI.profileMod?.type!=='fav')return;
      UI.profileMod.libQ=e.target.value;
      clearTimeout(UI.profileMod._qt);
      UI.profileMod._qt=setTimeout(()=>{renderProfileModal();const el=$('#prof-fav-lib-q');el?.focus();el?.setSelectionRange(el.value.length,el.value.length);},120);
    });
    $('#prof-fav-q')?.addEventListener('input',e=>{if(UI.profileMod?.type==='fav')UI.profileMod.onlineQ=e.target.value;});
    return;
  }
}

async function exportGamerProfileCardPNG(opts={}){
  try{await document.fonts?.ready;}catch{}
  const cardTheme=opts.theme||(()=>{try{return localStorage.getItem('cd-card-theme')||'ember';}catch{return 'ember';}})();
  const PALETTES={
    ember:{primary:'#FF6B2B',secondary:'#7C3AED',bg1:'#140B09',bg2:'#080A10'},
    obsidian:{primary:'#38BDF8',secondary:'#6366F1',bg1:'#09111E',bg2:'#070A0F'},
    gold:{primary:'#FBBF24',secondary:'#B45309',bg1:'#161108',bg2:'#090A0F'},
  };
  const pal=PALETTES[cardTheme]||PALETTES.ember;
  const prof=getGamerProfile();
  const m=computeProfileMetrics();

  const loadImg=srcUrl=>new Promise(resolve=>{
    if(!srcUrl)return resolve(null);
    const im=new Image();let done=false;
    const end=v=>{if(done)return;done=true;clearTimeout(tm);resolve(v);};
    const tm=setTimeout(()=>end(null),4000);
    if(/^https?:/i.test(srcUrl)&&!srcUrl.startsWith(location.origin))im.crossOrigin='anonymous';
    im.onload=()=>end(im.naturalWidth>0?im:null);
    im.onerror=()=>end(null);
    im.src=srcUrl;
  });

  const bannerSrc=defaultProfileHeroSrc(prof);
  const avSrc=prof.avatarArt?artURL(prof.avatarArt):prof.steamAvatar;
  const favCovers=prof.favorites.slice(0,5).map(favCoverSrc);
  const [banImg,avImg,...covImgs]=await Promise.all([loadImg(bannerSrc),loadImg(avSrc),...favCovers.map(loadImg)]);

  const W=1400,H=920,pad=56;
  const cv=document.createElement('canvas');cv.width=W;cv.height=H;
  const ctx=cv.getContext('2d');
  const rr=(x,y,w,h,r)=>{ctx.beginPath();if(typeof ctx.roundRect==='function'){ctx.roundRect(x,y,w,h,r);return;}const k=Math.min(r,w/2,h/2);ctx.moveTo(x+k,y);ctx.arcTo(x+w,y,x+w,y+h,k);ctx.arcTo(x+w,y+h,x,y+h,k);ctx.arcTo(x,y+h,x,y,k);ctx.arcTo(x,y,x+w,y,k);ctx.closePath();};
  const drawCover=(im,x,y,w,h,posPct=50)=>{const s=Math.max(w/im.naturalWidth,h/im.naturalHeight);const dw=im.naturalWidth*s,dh=im.naturalHeight*s;const dy=(h-dh)*(posPct/100);ctx.drawImage(im,x+(w-dw)/2,y+dy,dw,dh);};
  const fit=(txt,maxW)=>{let s=String(txt||'');if(ctx.measureText(s).width<=maxW)return s;while(s.length>1&&ctx.measureText(s+'…').width>maxW)s=s.slice(0,-1);return s+'…';};

  const bgG=ctx.createLinearGradient(0,0,W,H);bgG.addColorStop(0,pal.bg1);bgG.addColorStop(0.5,pal.bg2);bgG.addColorStop(1,'#05070B');
  ctx.fillStyle=bgG;ctx.fillRect(0,0,W,H);

  // Hero band (0..300)
  ctx.save();
  if(banImg){ctx.globalAlpha=0.72;drawCover(banImg,0,0,W,300,prof.bannerPosition);}
  ctx.restore();
  const hFade=ctx.createLinearGradient(0,0,0,305);
  hFade.addColorStop(0,'rgba(8,10,16,0.28)');hFade.addColorStop(0.65,'rgba(8,10,16,0.72)');hFade.addColorStop(1,pal.bg2);
  ctx.fillStyle=hFade;ctx.fillRect(0,0,W,305);

  // Avatar & Identity
  ctx.save();rr(pad,162,96,96,24);ctx.clip();
  if(avImg){drawCover(avImg,pad,162,96,96,50);}
  else{const ag=ctx.createLinearGradient(pad,162,pad+96,258);ag.addColorStop(0,pal.secondary);ag.addColorStop(1,pal.primary);ctx.fillStyle=ag;ctx.fillRect(pad,162,96,96);ctx.fillStyle='#FFF';ctx.font=`700 42px ${CD_FONT_DISPLAY}`;ctx.textAlign='center';ctx.fillText(prof.displayName.slice(0,1).toUpperCase(),pad+48,225);ctx.textAlign='left';}
  ctx.restore();
  ctx.save();rr(pad,162,96,96,24);ctx.strokeStyle='rgba(255,255,255,0.28)';ctx.lineWidth=2;ctx.stroke();ctx.restore();

  ctx.fillStyle='#FFFFFF';ctx.font=`700 40px ${CD_FONT_DISPLAY}`;
  const nameText=fit(prof.displayName,460);
  ctx.fillText(nameText,pad+118,205);
  const nameW=ctx.measureText(nameText).width;
  if(prof.badge){
    ctx.font=`700 12px ${CD_FONT_MONO}`;
    const bw=ctx.measureText(prof.badge).width+24;
    ctx.save();rr(pad+118+nameW+14,178,bw,28,14);ctx.globalAlpha=0.18;ctx.fillStyle=pal.primary;ctx.fill();ctx.globalAlpha=0.55;ctx.strokeStyle=pal.primary;ctx.lineWidth=1;ctx.stroke();ctx.restore();
    ctx.fillStyle='#FDBA74';ctx.fillText(prof.badge,pad+118+nameW+26,196);
  }
  ctx.fillStyle='#CBD5E1';ctx.font=`500 15px ${CD_FONT_UI}`;
  ctx.fillText(fit(prof.bio||'Cinder Deck · Perfil Gamer',520),pad+118,236);

  // 5 KPI counters on hero right
  const hStats=[[String(m.totalGames),'Jogos'],[String(m.finishedCount),'Finalizados'],[String(m.completedCount),'100%'],[String(m.reviewsCount),'Reviews'],[m.totalHours>=10?`${Math.round(m.totalHours)}h`:`${m.totalHours}h`,'Horas']];
  hStats.forEach(([v,l],i)=>{
    const sx=W-pad-(4-i)*114;
    ctx.textAlign='center';
    ctx.fillStyle='#FFFFFF';ctx.font=`700 28px ${CD_FONT_DISPLAY}`;ctx.fillText(v,sx-34,205);
    ctx.fillStyle='#9AA4B8';ctx.font=`500 11px ${CD_FONT_MONO}`;ctx.fillText(l.toUpperCase(),sx-34,226);
  });
  ctx.textAlign='left';

  // Top 5 Favorite Games
  ctx.fillStyle='#FFFFFF';ctx.font=`700 18px ${CD_FONT_DISPLAY}`;
  ctx.fillText('👑 JOGOS FAVORITOS',pad,316);
  const fGap=18,fW=Math.floor((W-pad*2-fGap*4)/5),fH=318,fY=332;
  for(let i=0;i<5;i++){
    const fav=prof.favorites[i]||null,fx=pad+i*(fW+fGap);
    ctx.save();rr(fx,fY,fW,fH,16);ctx.fillStyle='#111521';ctx.fill();ctx.clip();
    if(covImgs[i]){drawCover(covImgs[i],fx,fY,fW,fH,50);}
    else if(fav){ctx.fillStyle='#1B2235';ctx.fillRect(fx,fY,fW,fH);ctx.fillStyle='#CBD5E1';ctx.font=`700 18px ${CD_FONT_DISPLAY}`;ctx.textAlign='center';ctx.fillText(fit(fav.title,fW-24),fx+fW/2,fY+fH/2);ctx.textAlign='left';}
    else{ctx.fillStyle='rgba(255,255,255,0.03)';ctx.fillRect(fx,fY,fW,fH);ctx.fillStyle='#64748B';ctx.font=`700 14px ${CD_FONT_MONO}`;ctx.textAlign='center';ctx.fillText(`#${i+1} Vazio`,fx+fW/2,fY+fH/2);ctx.textAlign='left';}
    const sh=ctx.createLinearGradient(0,fY+fH-95,0,fY+fH);sh.addColorStop(0,'rgba(7,9,14,0)');sh.addColorStop(1,'rgba(7,9,14,0.94)');
    ctx.fillStyle=sh;ctx.fillRect(fx,fY+fH-95,fW,95);
    ctx.restore();
    ctx.save();rr(fx,fY,fW,fH,16);ctx.strokeStyle=i===0?'#FBBF24':'rgba(255,255,255,0.16)';ctx.lineWidth=i===0?3:1.5;ctx.stroke();ctx.restore();
    if(fav){
      ctx.fillStyle='#FFFFFF';ctx.font=`700 15px ${CD_FONT_DISPLAY}`;ctx.fillText(fit(fav.title,fW-22),fx+12,fY+fH-16);
    }
  }

  // Bottom 3 summary cards (y=678..858)
  const bGap=20,bW=Math.floor((W-pad*2-bGap*2)/3),bY=678,bH=178;
  for(let i=0;i<3;i++){
    const bx=pad+i*(bW+bGap);
    ctx.save();rr(bx,bY,bW,bH,16);ctx.fillStyle='rgba(255,255,255,0.04)';ctx.fill();ctx.strokeStyle='rgba(255,255,255,0.12)';ctx.lineWidth=1;ctx.stroke();ctx.restore();
  }
  // Box 1: Year Summary
  ctx.fillStyle=pal.primary;ctx.font=`700 12px ${CD_FONT_MONO}`;ctx.fillText(`📅 TEMPORADA ${m.curYear}`,pad+20,bY+32);
  ctx.textAlign='center';
  [[String(m.yearGames),'Jogos'],[String(m.yearFinished),'Finalizados'],[m.yearHours>=10?`${Math.round(m.yearHours)}h`:`${m.yearHours}h`,'Horas']].forEach(([v,l],i)=>{
    const kx=pad+Math.round((i+0.5)*(bW/3));
    ctx.fillStyle='#FFF';ctx.font=`700 32px ${CD_FONT_DISPLAY}`;ctx.fillText(v,kx,bY+96);
    ctx.fillStyle='#9AA4B8';ctx.font=`600 13px ${CD_FONT_UI}`;ctx.fillText(l,kx,bY+122);
  });
  ctx.textAlign='left';

  // Box 2: Ratings Histogram
  const b2x=pad+(bW+bGap);
  ctx.fillStyle='#FDE68A';ctx.font=`700 12px ${CD_FONT_MONO}`;ctx.fillText('⭐ AVALIAÇÕES',b2x+20,bY+32);
  ctx.fillStyle='#FFF';ctx.font=`700 22px ${CD_FONT_DISPLAY}`;ctx.textAlign='right';ctx.fillText(m.avgRating?`★ ${fmtRating(m.avgRating)} (${m.ratedCount})`:'Sem notas',b2x+bW-20,bY+34);ctx.textAlign='left';
  const barW=Math.floor((bW-60-9*6)/10),barBaseY=bY+140,barMaxH=72;
  m.buckets.forEach(([,cnt],i)=>{
    const bh=cnt?Math.max(8,Math.round((cnt/m.maxBucket)*barMaxH)):4;
    const x=b2x+30+i*(barW+6);
    ctx.save();rr(x,barBaseY-bh,barW,bh,4);ctx.fillStyle=cnt?pal.primary:'rgba(255,255,255,0.12)';ctx.fill();ctx.restore();
  });
  ctx.fillStyle='#9AA4B8';ctx.font=`500 11px ${CD_FONT_MONO}`;ctx.fillText('0.5★',b2x+30,bY+162);ctx.textAlign='right';ctx.fillText('5★',b2x+bW-30,bY+162);ctx.textAlign='left';

  // Box 3: Top Genres
  const b3x=pad+2*(bW+bGap);
  ctx.fillStyle='#A7F3D0';ctx.font=`700 12px ${CD_FONT_MONO}`;ctx.fillText('🎯 DNA GAMER',b3x+20,bY+32);
  if(m.topGenres.length){
    m.topGenres.slice(0,4).forEach((g,i)=>{
      const gy=bY+60+i*27,gw=bW-44;
      ctx.fillStyle='#E2E8F0';ctx.font=`700 13px ${CD_FONT_UI}`;ctx.fillText(fit(g.label,120),b3x+20,gy+12);
      ctx.save();rr(b3x+148,gy+2,gw-130,10,5);ctx.fillStyle='rgba(255,255,255,0.08)';ctx.fill();
      rr(b3x+148,gy+2,Math.max(14,Math.round((gw-130)*g.ratio)),10,5);ctx.fillStyle=pal.primary;ctx.fill();ctx.restore();
    });
  }else{
    ctx.fillStyle='#9AA4B8';ctx.font=`500 14px ${CD_FONT_UI}`;ctx.fillText('Adicione gêneros para gerar seu ranking.',b3x+20,bY+96);
  }

  drawCinderCrestCanvas(ctx,pad,H-40,18,pal.primary);
  ctx.fillStyle='#A8998E';ctx.font=`500 12px ${CD_FONT_MONO}`;ctx.fillText('CINDER DECK · EMBER EDITION',pad+24,H-28);
  ctx.textAlign='right';ctx.fillText('Gerado em '+new Date().toLocaleDateString('pt-BR'),W-pad,H-28);ctx.textAlign='left';

  const dataUrl=cv.toDataURL('image/png');
  modal(`<div class="sheet dlg cd-card-prev-sheet" role="dialog" aria-modal="true" aria-label="Card PNG do Perfil Gamer">
    <button class="icon-btn close" data-act="close" aria-label="Fechar">${I.x}</button>
    <h2>📸 Perfil Gamer — ${esc(prof.displayName)}</h2>
    <p class="muted" style="font-size:.82rem;margin:2px 0 0">${W}×${H} · Pronto para compartilhar no Discord, Instagram, WhatsApp ou X</p>
    <div class="cd-card-opts">
      <div class="cd-card-opt-grp">
        <span>Estilo:</span>
        ${Object.entries({ember:'🔥 Cinder Ember',obsidian:'❄️ Obsidian Ice',gold:'🏆 Gold Edition'}).map(([tk,tl])=>`<button type="button" class="btn btn-sm ${cardTheme===tk?'btn-primary':'btn-ghost'}" data-prof-thm="${tk}">${tl}</button>`).join('')}
      </div>
    </div>
    <img class="cd-card-prev-img" src="${dataUrl}" alt="Card PNG do Perfil Gamer">
    <div class="dlg-foot">
      <button type="button" class="btn btn-ghost" data-act="close">Fechar</button>
      <button type="button" class="btn btn-ghost" id="cd-prof-card-copy">📋 Copiar PNG</button>
      <button type="button" class="btn btn-primary" id="cd-prof-card-dl">⬇ Baixar PNG</button>
    </div>
  </div>`,'prof-card-preview');

  for(const b of $$('[data-prof-thm]'))b.onclick=()=>{
    const next=b.dataset.profThm||'ember';
    try{localStorage.setItem('cd-card-theme',next);}catch{}
    exportGamerProfileCardPNG({theme:next});
  };
  $('#cd-prof-card-dl').onclick=()=>{
    const a=document.createElement('a');a.download='cinder-perfil-gamer.png';a.href=dataUrl;a.click();
    toast('Card do Perfil baixado!');
  };
  $('#cd-prof-card-copy').onclick=async()=>{
    const ok=await copyCanvasImage(cv,dataUrl);
    toast(ok?'Perfil copiado! Cole no Discord, Instagram ou WhatsApp com Ctrl+V.':'Não foi possível copiar automaticamente — use Baixar PNG.',!ok);
  };
}

/* ========== MODO PRISM (CONSOLE OS · COVERFLOW 3D · LIQUID GLASS) ========== */
const PRISM_PALETTES=[
  {accent:'#F05A14',grad:'linear-gradient(135deg,#FF9933,#D43606)'},
  {accent:'#38bdf8',grad:'linear-gradient(135deg,#7dd3fc,#2563eb)'},
  {accent:'#ef4444',grad:'linear-gradient(135deg,#f87171,#dc2626)'},
  {accent:'#10b981',grad:'linear-gradient(135deg,#6ee7b7,#059669)'},
  {accent:'#a855f7',grad:'linear-gradient(135deg,#c084fc,#7e22ce)'},
  {accent:'#fb7185',grad:'linear-gradient(135deg,#fda4af,#e11d48)'},
];
function prismPaletteFor(g){
  if(!g)return PRISM_PALETTES[0];
  const h=hueOf(g.title||'');
  return PRISM_PALETTES[Math.abs(Math.round(h))%PRISM_PALETTES.length];
}
function prismHeroArtUrl(g){
  if(!g)return '';
  if(g.art?.hero)return artURL(g.art.hero,'hero');
  if(g.art?.wide)return artURL(g.art.wide,'hero');
  if(g.art?.cover)return artURL(g.art.cover);
  const sid=!g.native?Number(g.steamLink?.appId||g.metadataSteamAppId||g.steamAppId||0):(!g.shortcut?Number(g.appId||0):0);
  if(sid>0)return `https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/${sid}/library_hero.jpg`;
  return '';
}
function prismFeaturedGames(){
  const raw=collection().filter(g=>!g.demo&&!g.hidden);
  const grouped=groupDuplicateGames(raw).items;
  const lp=g=>{const v=g.playtime?.lastPlayed;const t=v?new Date(v).getTime():0;return Number.isFinite(t)?t:0;};
  return [...grouped].sort((a,b)=>(lp(b)-lp(a))||(Number(b.playtime?.seconds||0)-Number(a.playtime?.seconds||0))||((Number(b.userReview?.rating)||0)-(Number(a.userReview?.rating)||0))||a.title.localeCompare(b.title));
}
async function saveCheckpointNote(id,note){
  const g=G(id);if(!g)return;
  try{
    const r=await api('game-note',{id,note});
    g.checkpointNote=r.checkpointNote||'';
    UI.prismEditNote=false;
    render();
    toast(g.checkpointNote?'Nota "Onde parei" salva!':'Nota removida.');
  }catch(e){toast(e.message||'Erro ao salvar nota.',true);}
}
async function togglePrismOst(id){
  const g=G(id);if(!g)return;
  if(OST.playing&&OST.gameId===String(id)){ostStop(true);render();return;}
  let bundle=UI._mediaCache[id];
  if(!bundle){
    try{
      bundle=await api('game-media',{id});
      UI._mediaCache[id]=bundle;
    }catch{bundle=null;}
  }
  const track=ostResolveTrack(g,bundle);
  if(track?.src){
    ostPlay(track,id);
    render();
    toast(`♪ Tocando: ${track.title}`);
  }else{
    openThemeAudioDialog(id);
  }
}
function prismShell(body){
  const feat=prismFeaturedGames();
  const safeIdx=feat.length?Math.max(0,Math.min(feat.length-1,UI.prismIdx||0)):0;
  let ambientGame=feat[safeIdx]||null;
  if(UI.view==='game'&&UI.gameId)ambientGame=G(UI.gameId)||ambientGame;
  else if(UI.view==='library'&&UI.viewMode==='coverflow'&&(UI._cfItems||[]).length){
    const ci=Math.max(0,Math.min(UI._cfItems.length-1,UI.cfIdx||0));
    ambientGame=UI._cfItems[ci]||ambientGame;
  }
  const pal=prismPaletteFor(ambientGame);
  const bgUrl=prismHeroArtUrl(ambientGame);
  const dark=isDark();
  const ostGame=OST.playing&&OST.gameId?G(OST.gameId):null;
  const hasGp=(()=>{try{const p=navigator.getGamepads?.();return !!(p&&[...p].some(x=>x&&x.connected));}catch{return false;}})();
  const libActive=['library','steam','owned'].includes(UI.view),setActive=['settings','accounts','emulators'].includes(UI.view);
  const navItems=[
    ['prism-home','Início',UI.view==='prism-home'],
    ['library','Coleção',libActive],
    ['reviews','Reviews',UI.view==='reviews'],
    ['stats','Estatísticas',UI.view==='stats'],
    ['settings','Config',setActive],
  ];
  const activeOst=!!OST.playing;
  const footHints=UI.view==='prism-home'||(UI.view==='library'&&UI.viewMode==='coverflow')
    ?`<footer class="cd-prism-foot"><div><span><b>← →</b> Navegar</span><span><b>Enter</b> Abrir</span><span><b>Ctrl+K</b> Busca Global</span></div><span>Cinder Deck // PRISM · Console OS</span></footer>`:'';

  return `<div class="shell shell-prism" style="--prism-accent:${pal.accent};--prism-grad:${pal.grad}">
    ${winDragBar()}
    <div class="cd-prism-bg" aria-hidden="true">
      ${bgUrl?`<img src="${esc(bgUrl)}" alt="">`:''}
      <div class="cd-prism-glow"></div>
    </div>
    <header class="cd-prism-nav" id="nav">
      <div class="cd-prism-nav-l">
        <button type="button" class="cd-prism-brand" data-act="go" data-v="prism-home" title="Cinder Deck PRISM">${EMBER_CREST_SVG.replaceAll('cd-ec','cd-ec-prm')}${CINDER_WORDMARK_HTML}</button>
        <nav class="cd-prism-pills" aria-label="Navegação PRISM">${navItems.map(([v,l,on])=>`<button type="button" class="${on?'on':''}" data-act="go" data-v="${v}">${esc(l)}</button>`).join('')}</nav>
      </div>
      <div class="cd-prism-nav-r">
        <span class="bgchip" id="bgchip" role="status" ${UI.bg?.search||UI.bg?.art?'':'hidden'}><i></i><span>${esc(UI.bg?.search||UI.bg?.art||'')}</span></span>
        <button type="button" class="cd-prism-pill-btn ${activeOst?'on':''}" data-act="prism-ost-toggle" data-id="${esc(ostGame?.id||ambientGame?.id||'')}" title="Tocar/Pausar Trilha Sonora">
          <span class="cd-eq ${activeOst?'':'paused'}" aria-hidden="true"><i></i><i></i><i></i></span>
          <span>${activeOst&&ostGame?esc(ostGame.title.split(':')[0].slice(0,16)):'OST'}</span>
        </button>
        <button type="button" class="cd-prism-pill-btn" data-act="spotlight" title="Busca Global (Ctrl+K)">🔍 Ctrl K</button>
        ${hasGp?`<span class="cd-prism-gp-pill">🎮 Controle</span>`:''}
        <button type="button" class="cd-prism-pill-btn" data-act="ui-mode-set" data-mode="ember" title="Alternar para modo EMBER (Obsidiana & Brasas)">🔥 Ember</button>
        <button type="button" class="cd-prism-pill-btn" data-act="ui-mode-set" data-mode="classic" title="Voltar para o visual Clássico">Clássico</button>
        <button type="button" class="cd-prism-ic-btn" data-act="add-game" title="${T("ui.94ba220f7ea8")}">${I.plus}</button>
        <button type="button" class="cd-prism-ic-btn" data-act="theme-toggle" title="${T('top.theme')}">${dark?NI.sun:NI.moon}</button>
      </div>
    </header>
    <div class="cd-prism-stage">${body}</div>
    ${footHints}
  </div>`;
}
function prismHomeView(){
  const list=prismFeaturedGames();
  if(!list.length){
    return `<main class="page cd-prism-home"><div class="cd-prism-empty"><h1>Bem-vindo ao Cinder Deck // PRISM</h1><p>Adicione seus jogos de PC, Steam ou emuladores para liberar o palco cinematográfico.</p><button type="button" class="btn btn-primary" data-act="add-game">${I.plus} Adicionar primeiro jogo</button></div></main>`;
  }
  const idx=Math.max(0,Math.min(list.length-1,UI.prismIdx||0));
  UI.prismIdx=idx;
  const g=list[idx],pal=prismPaletteFor(g);
  const dock=list.slice(0,10);
  const canPlay=!g.native&&!g.hidden&&!g.notInstalled&&g.available&&g.launchReady;
  const secs=Number(g.playtime?.seconds||0);
  const playTxt=secs>0?fmtPlaytime(secs):'Sem registro';
  const hrsNum=secs/3600;
  const hltbMain=Number(g.hltb?.main||0),hltbFull=Number(g.hltb?.full||0);
  const hltbMax=Math.max(hltbFull||hltbMain||50,hrsNum,1);
  const hltbPct=hltbMain?Math.min(100,Math.round((hrsNum/hltbMax)*100)):0;
  const ach=g.cachedAchievements;
  const isOstHere=OST.playing&&OST.gameId===String(g.id);
  const editingNote=UI.prismEditNote===g.id;
  const noteBlock=editingNote
    ?`<div class="cd-prism-note-edit"><input class="inp" id="prism-note-inp" value="${esc(g.checkpointNote||'')}" maxlength="320" placeholder="Ex.: Antes do chefe X, falta pegar tal item…"><button type="button" class="btn btn-primary btn-sm" data-act="prism-note-save" data-id="${esc(g.id)}">Salvar</button><button type="button" class="btn btn-ghost btn-sm" data-act="prism-note-cancel">✕</button></div>`
    :`<button type="button" class="cd-prism-note-box" data-act="prism-note-edit" data-id="${esc(g.id)}" title="Clique para editar onde você parou"><b>📌 ONDE PAREI:</b><span>${esc(g.checkpointNote||'Clique para anotar exatamente onde parou neste jogo…')}</span></button>`;

  return `<main class="page cd-prism-home" style="--prism-accent:${pal.accent};--prism-grad:${pal.grad}">
    <section class="cd-prism-ribbon" aria-label="Jogos recentes">${dock.map((it,i)=>{
      const on=i===idx;
      const artHtml=on?(art(it,'hero','hero')):(art(it,'cover',true));
      return `<button type="button" class="cd-prism-tile ${on?'on':''}" data-act="prism-pick" data-i="${i}" title="${esc(it.title)}">
        ${artHtml}
        <span class="cd-prism-tile-fade"></span>
        ${on?`<span class="cd-prism-tile-meta"><small>${esc(gamePlat(it))}</small><b>${esc(it.title)}</b></span>`:''}
      </button>`;
    }).join('')}</section>

    <section class="cd-prism-hero">
      <div class="cd-prism-badges">
        ${g.userReview?.rating?`<span class="cd-prism-grade">★ ${fmtRating(g.userReview.rating)}</span>`:''}
        <span class="cd-prism-chip">${esc(gamePlat(g))}</span>
        ${g._dups&&g._dups.length>1?`<span class="cd-prism-chip">⧉ ${g._dups.length} versões</span>`:''}
        <span class="cd-prism-chip mono">◷ ${esc(playTxt)}</span>
        ${hltbMain?`<span class="cd-prism-chip mono">⚡ HLTB ${hltbMain}h</span>`:''}
        ${g.metacritic?.score?`<span class="cd-prism-chip mono">MC ${g.metacritic.score}</span>`:''}
      </div>

      ${g.art?.logo?`<img class="cd-prism-logo" src="${artURL(g.art.logo)}" alt="${esc(g.title)}"><h1 class="sr-only">${esc(g.title)}</h1>`:`<h1 class="cd-prism-title">${esc(g.title)}</h1>`}
      <p class="cd-prism-sub">${esc([g.metadata?.developer,g.year,g.userReview?.status?(RV_LABELS[g.userReview.status]||''):''].filter(Boolean).join(' · ')||shortDescription(g.desc).slice(0,130))}</p>

      ${noteBlock}

      <div class="cd-prism-ctas">
        ${canPlay?`<button type="button" class="cd-prism-play" data-act="play-game" data-id="${esc(g.id)}">▶ JOGAR</button><button type="button" class="cd-prism-gbtn" data-act="open" data-id="${esc(g.id)}">Hub do Jogo</button>`:`<button type="button" class="cd-prism-play" data-act="open" data-id="${esc(g.id)}">Abrir Jogo</button>`}
        <button type="button" class="cd-prism-gbtn" data-act="prism-trailer" data-id="${esc(g.id)}">🎬 Trailer</button>
        <button type="button" class="cd-prism-gbtn ${isOstHere?'on':''}" data-act="prism-ost-toggle" data-id="${esc(g.id)}">${isOstHere?'⏸ Pausar Tema':'♪ Tema'}</button>
      </div>
    </section>

    <section class="cd-prism-acts" aria-label="Cartões de Atividade">
      <button type="button" class="cd-prism-act" data-act="open" data-id="${esc(g.id)}">
        <div class="cd-prism-act-h"><span>CONQUISTAS</span><b>${ach?.total?`${ach.unlocked} / ${ach.total}`:(g.inSteam?'Steam':'Local')}</b></div>
        <div class="cd-prism-act-b"><i>🏆</i><div><b>${ach?.total?`${Math.round((ach.unlocked/ach.total)*100)}% concluído`:'Ver troféus e conquistas'}</b><small>${ach?.total?`${ach.total-ach.unlocked} restante(s)`:'Acompanhe o progresso na ficha'}</small></div></div>
      </button>

      <button type="button" class="cd-prism-act" data-act="open" data-id="${esc(g.id)}">
        <div class="cd-prism-act-h"><span>JORNADA &amp; HLTB</span><b>${hltbMain?`${hrsNum.toFixed(1).replace(/\.0$/,'')}h / ${hltbMain}h`:esc(playTxt)}</b></div>
        ${hltbMain?`<div class="cd-prism-bar"><span style="width:${hltbPct}%"></span></div><small>${hltbFull?`100% estimado em ~${hltbFull}h`:`Campanha principal ~${hltbMain}h`}</small>`:`<small>Tempo total registrado no Cinder Deck</small>`}
      </button>

      <button type="button" class="cd-prism-act" data-act="game-card" data-id="${esc(g.id)}">
        <div class="cd-prism-act-h"><span>SEU DIÁRIO · PNG</span><b>${g.userReview?.rating?`★ ${fmtRating(g.userReview.rating)}`:'Avaliar'}</b></div>
        <p>${esc(g.userReview?.headline?`“${g.userReview.headline}”`:(g.userReview?.cardSummary||g.userReview?.notes||'Clique para gerar e copiar o Card PNG deste jogo.'))}</p>
      </button>
    </section>
  </main>`;
}
function prismCoverFlowHtml(items){
  if(!items.length)return '';
  const idx=Math.max(0,Math.min(items.length-1,UI.cfIdx||0));
  UI.cfIdx=idx;
  const center=items[idx],pal=prismPaletteFor(center);
  const canPlay=!center.native&&!center.hidden&&!center.notInstalled&&center.available&&center.launchReady;
  const visible=[];
  for(let off=-3;off<=3;off++){
    const i=idx+off;
    if(i<0||i>=items.length)continue;
    const it=items[i],abs=Math.abs(off),tx=off*170,tz=-abs*125,ry=off===0?0:(off<0?30:-30),sc=off===0?1.08:Math.max(0.72,1-abs*0.12);
    visible.push(`<button type="button" class="cd-cf-item ${off===0?'on':''}" data-act="cf-pick" data-i="${i}" style="z-index:${30-abs};opacity:${off===0?1:Math.max(0.4,1-abs*0.2)};transform:translate3d(${tx}px,0,${tz}px) rotateY(${ry}deg) scale(${sc})" title="${esc(it.title)}">${art(it,'cover',true)}</button>`);
  }
  return `<section class="cd-cf-wrap" style="--prism-accent:${pal.accent};--prism-grad:${pal.grad}">
    <div class="cd-cf-stage">${visible.join('')}</div>
    <div class="cd-cf-bar">
      <div><small>${esc(gamePlat(center))}${center.userReview?.rating?` · ★ ${fmtRating(center.userReview.rating)}`:''}</small><b>${esc(center.title)}</b></div>
      <div class="cd-cf-ctrls">
        <button type="button" class="btn btn-ghost btn-sm" data-act="cf-step" data-d="-1" aria-label="Jogo anterior">◀</button>
        ${canPlay?`<button type="button" class="cd-prism-play sm" data-act="play-game" data-id="${esc(center.id)}">▶ Jogar</button>`:''}
        <button type="button" class="btn btn-ghost btn-sm" data-act="open" data-id="${esc(center.id)}">Abrir Ficha</button>
        <button type="button" class="btn btn-ghost btn-sm" data-act="cf-step" data-d="1" aria-label="Próximo jogo">▶</button>
      </div>
    </div>
  </section>`;
}
function wirePrismHolo(){
  if(!isPrism()||isLiteMode())return;
  for(const cardEl of $$('.cd-prism-holo')){
    if(cardEl.dataset.holoWired)continue;
    cardEl.dataset.holoWired='1';
    cardEl.addEventListener('mousemove',ev=>{
      const r=cardEl.getBoundingClientRect();
      if(!r.width||!r.height)return;
      const x=(ev.clientX-r.left)/r.width,y=(ev.clientY-r.top)/r.height;
      const rx=((0.5-y)*11).toFixed(2),ry=((x-0.5)*13).toFixed(2);
      cardEl.style.transform=`perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
      cardEl.style.setProperty('--hx',Math.round(x*100)+'%');
      cardEl.style.setProperty('--hy',Math.round(y*100)+'%');
    });
    cardEl.addEventListener('mouseleave',()=>{cardEl.style.transform='';});
  }
}


/* ========== MODO EMBER (OBSIDIANA · BRASAS · CINZEL) ========== */
let _emberRaf=null,_emberPts=null;
function syncEmberCanvas(){
  const cv=$('#cd-ember-canvas');
  if(!cv||!isEmber()||isLiteMode()){
    if(_emberRaf){cancelAnimationFrame(_emberRaf);_emberRaf=null;}
    return;
  }
  const ctx=cv.getContext('2d');
  if(!ctx)return;
  const resize=()=>{cv.width=window.innerWidth;cv.height=window.innerHeight;};
  resize();
  if(!cv.dataset.emberBound){cv.dataset.emberBound='1';window.addEventListener('resize',resize,{passive:true});}
  if(!_emberPts){
    _emberPts=Array.from({length:36},()=>({
      x:Math.random()*window.innerWidth,
      y:Math.random()*window.innerHeight,
      r:0.8+Math.random()*2.0,
      vy:0.26+Math.random()*0.62,
      vx:(Math.random()-0.5)*0.32,
      a:0.22+Math.random()*0.5
    }));
  }
  if(_emberRaf)return;
  const tick=()=>{
    const canvas=$('#cd-ember-canvas');
    if(!canvas||!isEmber()||isLiteMode()){_emberRaf=null;return;}
    const w=canvas.width,h=canvas.height,c=canvas.getContext('2d');
    if(!c){_emberRaf=null;return;}
    c.clearRect(0,0,w,h);
    for(const p of _emberPts){
      p.y-=p.vy;
      p.x+=p.vx+Math.sin(p.y*0.014)*0.16;
      if(p.y<-10){p.y=h+10;p.x=Math.random()*w;}
      c.beginPath();
      c.arc(p.x,p.y,p.r,0,Math.PI*2);
      c.fillStyle=`rgba(255, 118, 40, ${p.a})`;
      c.fill();
    }
    _emberRaf=requestAnimationFrame(tick);
  };
  _emberRaf=requestAnimationFrame(tick);
}

function emberShell(body){
  const list=prismFeaturedGames();
  const activeG=(UI.view==='game'&&UI.gameId?G(UI.gameId):null)||(UI.emberGameId?G(UI.emberGameId):null)||list[0]||null;
  const railGames=list.slice(0,5);
  const dark=isDark();
  const libActive=['library','steam','owned'].includes(UI.view),setActive=['settings','accounts','emulators'].includes(UI.view);
  const homeIc='<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3 3 10.5V21h6v-6h6v6h6V10.5L12 3z"/></svg>';
  const navItems=[
    ['ember-home','Início',UI.view==='ember-home',homeIc],
    ['library','Coleção',libActive,''],
    ['reviews','Reviews',UI.view==='reviews',''],
    ['stats','Estatísticas',UI.view==='stats',''],
  ];
  const ostGame=OST.playing&&OST.gameId?G(OST.gameId):null;
  const activeOst=!!OST.playing;
  const prof=typeof getGamerProfile==='function'?getGamerProfile():{};
  const avSrc=prof.avatarArt?artURL(prof.avatarArt):(prof.steamAvatar||(activeG?.art?.cover?artURL(activeG.art.cover,true):''));
  const avInit=esc((prof.displayName||'D').slice(0,1).toUpperCase());
  const allGames=collection();
  const doneCnt=allGames.filter(x=>x.userReview?.status==='completed'||(x.cachedAchievements?.total>0&&x.cachedAchievements.unlocked===x.cachedAchievements.total)).length;
  const backlogCnt=allGames.filter(x=>x.userReview?.status==='backlog').length;
  const steamCnt=allGames.filter(x=>x.inSteam&&!x.syncNeeded).length;

  return `<div class="shell shell-ember">
    ${winDragBar()}
    <canvas id="cd-ember-canvas" class="cd-ember-canvas" aria-hidden="true"></canvas>
    <header class="cd-ember-nav" id="nav">
      <div class="cd-ember-nav-l">
        <button type="button" class="cd-ember-brand" data-act="go" data-v="ember-home" title="Cinder Deck EMBER">${EMBER_CREST_SVG.replaceAll('cd-ec','cd-ec-nav')}<span class="cd-em-brand-word"><span class="w1">CINDER</span> <span class="w2">DECK</span></span></button>
        <nav class="cd-ember-pills" aria-label="Navegação EMBER">${navItems.map(([v,l,on,ic])=>`<button type="button" class="${on?'on':''}" data-act="go" data-v="${v}">${ic}${esc(l)}</button>`).join('')}</nav>
      </div>
      <div class="cd-ember-nav-r">
        <span class="bgchip" id="bgchip" role="status" ${UI.bg?.search||UI.bg?.art?'':'hidden'}><i></i><span>${esc(UI.bg?.search||UI.bg?.art||'')}</span></span>
        <button type="button" class="cd-ember-ic-btn" data-act="spotlight" title="Busca Global (Ctrl+K)" aria-label="Busca Global">${I.search}</button>
        <button type="button" class="cd-ember-ic-btn ${activeOst?'on':''}" data-act="prism-ost-toggle" data-id="${esc(ostGame?.id||activeG?.id||'')}" title="Tocar/Pausar Trilha Sonora" aria-label="Trilha Sonora"><span class="cd-eq ${activeOst?'':'paused'}" aria-hidden="true"><i></i><i></i><i></i></span></button>
        <button type="button" class="cd-ember-ic-btn" data-act="add-game" title="${T("ui.94ba220f7ea8")}" aria-label="${T("ui.94ba220f7ea8")}">${I.plus}</button>
        <button type="button" class="cd-ember-ic-btn" data-act="ui-mode-set" data-mode="prism" title="Alternar para modo PRISM" aria-label="Modo PRISM">✨</button>
        <button type="button" class="cd-ember-ic-btn" data-act="ui-mode-set" data-mode="classic" title="Voltar para o visual Clássico" aria-label="Modo Clássico">◫</button>
        <button type="button" class="cd-ember-ic-btn" data-act="theme-toggle" title="${T('top.theme')}" aria-label="${T('top.theme')}">${dark?NI.sun:NI.moon}</button>
        <button type="button" class="cd-ember-ic-btn ${setActive?'on':''}" data-act="go" data-v="settings" title="Configurações" aria-label="Configurações">${I.gear}</button>
        <button type="button" class="cd-ember-av" data-act="go" data-v="stats" title="Estatísticas &amp; Perfil — ${esc(prof.displayName||'Jogador')}">${avSrc?`<img src="${esc(avSrc)}" alt="">`:avInit}</button>
      </div>
    </header>

    <div class="cd-ember-work">
      <aside class="cd-ember-rail" aria-label="Sua jornada continua">
        <div class="cd-ember-rail-top">
          <div class="cd-ember-rail-kicker">Sua Jornada Continua</div>
          <div class="cd-em-rail-games">${railGames.length?railGames.map(it=>{
            const on=activeG&&it.id===activeG.id&&UI.view==='ember-home';
            const sub=[it.userReview?.status?(RV_LABELS[it.userReview.status]||''):'',it.userReview?.rating?`★ ${fmtRating(it.userReview.rating)}`:''].filter(Boolean).join(' · ')||gamePlat(it);
            return `<button type="button" class="cd-em-rail-game ${on?'on':''}" data-act="ember-pick" data-id="${esc(it.id)}" title="${esc(it.title)}">
              ${art(it,'cover',true)}
              <div class="cd-em-rail-meta"><b>${esc(it.title)}</b><span><i class="cd-em-dot ${it.inSteam?'steam':''}"></i>${esc(sub)}</span></div>
            </button>`;
          }).join(''):`<p class="muted" style="font-size:.78rem;padding:6px">Nenhum jogo ainda.</p>`}</div>

          <div class="cd-em-rail-links">
            <button type="button" class="cd-em-rail-link" data-act="ember-shortcut" data-filter="completed"><span>🏆 Conquistas &amp; 100%</span><em>${doneCnt}</em></button>
            <button type="button" class="cd-em-rail-link" data-act="ember-shortcut" data-filter="backlog"><span>🕯️ Backlog</span><em>${backlogCnt}</em></button>
            <button type="button" class="cd-em-rail-link" data-act="ember-shortcut" data-tab="in"><span>🎮 Na Steam</span><em>${steamCnt}</em></button>
          </div>
        </div>

        <div class="cd-ember-citadel">
          <img src="/img/ember-citadel.jpg" alt="" loading="lazy">
          <div class="cd-ember-citadel-cap">
            <small>EXPLORE · JOGUE · COMPARTILHE</small>
            <b>Sua Jornada Continua</b>
          </div>
        </div>
      </aside>

      <div class="cd-ember-stage">${body}</div>
    </div>
  </div>`;
}

function emberHomeView(){
  const list=prismFeaturedGames();
  if(!list.length){
    return `<main class="page cd-em-home"><div class="cd-em-card cd-em-empty"><h1>BEM-VINDO AO CINDER DECK // EMBER</h1><p>Adicione seus jogos de PC, Steam ou emuladores para forjar sua biblioteca em Obsidiana &amp; Brasas.</p><button type="button" class="cd-em-molten" data-act="add-game">${I.plus} Adicionar primeiro jogo</button></div></main>`;
  }
  const curIdx=Math.max(0,list.findIndex(x=>x.id===UI.emberGameId));
  const g=list[curIdx]||list[0];
  UI.emberGameId=g.id;
  const heroSrc=prismHeroArtUrl(g)||'/img/ember-citadel.jpg';
  const canPlay=!g.native&&!g.hidden&&!g.notInstalled&&g.available&&g.launchReady;
  const secs=Number(g.playtime?.seconds||0);
  const playTxt=secs>0?fmtPlaytime(secs):'Sem registro';
  const hrsNum=secs/3600;
  const totalDeckSec=collection().reduce((s,x)=>s+Number(x.playtime?.seconds||0),0);
  const totalDeckTxt=totalDeckSec>0?fmtPlaytime(totalDeckSec):'0m';
  const hltbMain=Number(g.hltb?.main||0),hltbExtra=Number(g.hltb?.plusExtra||0),hltbFull=Number(g.hltb?.full||0);
  const hltbPct=hltbMain?Math.min(100,Math.round((hrsNum/hltbMain)*100)):0;
  const remH=hltbMain?Math.max(0,hltbMain-hrsNum).toFixed(1).replace(/\.0$/,''):0;
  const ach=g.cachedAchievements;
  const rv=g.userReview||{};
  const isOstHere=OST.playing&&OST.gameId===String(g.id);
  const rvStatuses=[['','Sem status'],['playing','Jogando'],['backlog','Backlog'],['finished','Finalizado'],['completed','100%'],['dropped','Dropado']];
  const miniStars=[1,2,3,4,5].map(n=>(rv.rating||0)>=n?'★':'☆').join(' ');

  return `<main class="page cd-em-home">
    <article class="cd-em-hero">
      <img class="cd-em-hero-bg" src="${esc(heroSrc)}" alt="">
      <div class="cd-em-hero-vig"></div>
      ${list.length>1?`<div class="cd-em-hero-nav" aria-label="Alternar jogo em destaque">
        <button type="button" data-act="ember-step" data-d="-1" title="Jogo anterior (←)">◀</button>
        <span>${curIdx+1} / ${list.length}</span>
        <button type="button" data-act="ember-step" data-d="1" title="Próximo jogo (→)">▶</button>
      </div>`:''}
      <div class="cd-em-hero-body">
        <div class="cd-em-hero-stars" aria-hidden="true">${miniStars}</div>
        <div class="cd-em-badges">
          ${g.inSteam?'<span class="cd-em-b-steam">Na Steam</span>':''}
          <span class="cd-em-b-metal">${esc(gamePlat(g))}</span>
          ${g.year?`<span class="cd-em-b-metal">⚙ ${esc(g.year)}</span>`:''}
          ${rv.rating?`<span class="cd-em-b-ember">★ ${fmtRating(rv.rating)}</span>`:''}
        </div>
        <h1 class="cd-em-title">${esc(g.title)}</h1>
        <p class="cd-em-desc">${esc(shortDescription(g.desc).slice(0,220)||'Clique em Ficha Completa para enriquecer capa, sinopse, HLTB e conquistas deste jogo.')}</p>
        <div class="cd-em-ctas">
          ${canPlay?`<button type="button" class="cd-em-molten" data-act="play-game" data-id="${esc(g.id)}">▶ Jogar</button>`:''}
          <button type="button" class="${canPlay?'cd-em-forged':'cd-em-molten'}" data-act="open" data-id="${esc(g.id)}">${canPlay?'+ Ficha Completa':'▶ Abrir Ficha'}</button>
          <button type="button" class="cd-em-forged ${isOstHere?'on':''}" data-act="prism-ost-toggle" data-id="${esc(g.id)}">${isOstHere?'⏸ Pausar Tema':'♪ Tema'}</button>
          <button type="button" class="cd-em-forged" data-act="game-card" data-id="${esc(g.id)}">📸 Card PNG</button>
        </div>
      </div>
    </article>

    <section class="cd-em-stats" aria-label="Estatísticas do jogo">
      <div class="cd-em-card cd-em-stat"><div class="cd-em-ic"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg></div><div><small>Tempo de jogo</small><b>${esc(playTxt)}</b></div></div>
      <div class="cd-em-card cd-em-stat"><div class="cd-em-ic"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg></div><div><small>Plataforma</small><b>${esc(gamePlat(g))}</b></div></div>
      <div class="cd-em-card cd-em-stat"><div class="cd-em-ic trophy"><svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor"><path d="M7 4h10v5a5 5 0 0 1-10 0V4zm-3 2h2v3a3 3 0 0 1-2-3zm14 0h2a3 3 0 0 1-2 3V6zm-7 9h2v4h3v2H8v-2h3v-4z"/></svg></div><div><small>Conquistas</small><b>${ach?.total?`${ach.unlocked} / ${ach.total}`:(g.inSteam?'Steam':'Local')}</b></div></div>
      <div class="cd-em-card cd-em-stat"><div class="cd-em-ic"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 20v-4M12 20V9M18 20V4"/></svg></div><div><small>Total de horas</small><b>${esc(totalDeckTxt)}</b></div></div>
    </section>

    <section class="cd-em-hltb-row" aria-label="HowLongToBeat">
      <div class="cd-em-card cd-em-hltb">
        <div class="cd-em-hltb-h"><b>HowLongToBeat</b><span>◷ Duração média</span></div>
        ${hltbMain?`<div class="cd-em-hltb-cols">
          <div><small>História Principal</small><strong>${hltbMain}h</strong></div>
          <div><small>História + Extras</small><strong>${hltbExtra?hltbExtra+'h':'—'}</strong></div>
          <div><small>Completacionista 100%</small><strong>${hltbFull?hltbFull+'h':'—'}</strong></div>
        </div>
        <div class="cd-em-track"><span style="width:${hltbPct}%"></span></div>
        <div class="cd-em-hltb-f"><span><i></i>${hrsNum.toFixed(1).replace(/\.0$/,'')}h de ${hltbMain}h (${hltbPct}%) · ${Number(remH)>0?`faltam ~${remH}h para zerar`:'campanha principal superada!'}</span><span>${esc(RV_LABELS[rv.status]||'')}</span></div>`
        :`<div class="cd-em-hltb-f"><span>Ainda sem dados HLTB salvos para este jogo (${esc(playTxt)} registrados).</span></div>`}
      </div>
      <button type="button" class="cd-em-card cd-em-hltb-refresh" data-act="ember-hltb-refresh" data-id="${esc(g.id)}" title="Atualizar dados e HLTB">↻</button>
    </section>

    <section class="cd-em-grid">
      <div class="cd-em-col">
        <article class="cd-em-card cd-em-sec">
          <div class="cd-em-sec-h"><h3>🗡️ Sobre o jogo</h3><button type="button" class="link-btn" data-act="open" data-id="${esc(g.id)}">Leia mais ⌄</button></div>
          <p>${esc(shortDescription(g.desc).slice(0,220)||'Sem descrição salva ainda.')}</p>
        </article>

        <article class="cd-em-card cd-em-sec">
          <div class="cd-em-sec-h"><h3>📌 Onde parei</h3><span class="cd-em-kicker">Salvo no Deck</span></div>
          <div class="cd-em-note-box">
            <input id="ember-note-inp" value="${esc(g.checkpointNote||'')}" maxlength="320" placeholder="Ex.: Antes do chefe das cinzas, falta forjar item X…">
            <button type="button" class="cd-em-molten sm" data-act="ember-note-save" data-id="${esc(g.id)}">Salvar</button>
          </div>
        </article>
      </div>

      <article class="cd-em-card cd-em-sec">
        <div class="cd-em-sec-h">
          <h3>Sua Avaliação &amp; Status</h3>
          <div>${renderStarsHtml(rv.rating||0,{interactive:true,act:'ember-star',id:g.id})}</div>
        </div>
        <div class="cd-em-rv-bar">
          <select class="inp" id="ember-status-sel">${rvStatuses.map(([k,l])=>`<option value="${k}" ${rv.status===k?'selected':''}>${l}</option>`).join('')}</select>
          <div class="cd-em-rv-pills">
            <button type="button" class="btn btn-ghost btn-sm" data-act="review-edit-lib" data-id="${esc(g.id)}">✍️ Estúdio</button>
            <button type="button" class="btn btn-ghost btn-sm" data-act="ember-add-todo">+ Tarefa</button>
            <button type="button" class="btn btn-ghost btn-sm" data-act="game-card" data-id="${esc(g.id)}">📸 Card</button>
            <button type="button" class="cd-em-molten sm" data-act="ember-review-save" data-id="${esc(g.id)}">Salvar</button>
          </div>
        </div>
        <textarea class="inp cd-em-rv-ta" id="ember-rv-text" rows="4" maxlength="10000" placeholder="Escreva sua review ou use '- [ ] Objetivo' para criar uma checklist...">${esc(rv.notes||'')}</textarea>
      </article>
    </section>
  </main>`;
}
