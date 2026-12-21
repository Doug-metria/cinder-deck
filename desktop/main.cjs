const {app,BrowserWindow,Menu,dialog,session,shell,nativeTheme,nativeImage,Tray,Notification,safeStorage,ipcMain,clipboard,screen}=require('electron');
// Logins e chaves do config.json protegidos pelo Windows (DPAPI): só este usuário, neste PC, consegue ler.
const secretBox={available:()=>{try{return safeStorage.isEncryptionAvailable();}catch{return false;}},encrypt:s=>safeStorage.encryptString(s).toString('base64'),decrypt:b=>safeStorage.decryptString(Buffer.from(b,'base64'))};
const path=require('node:path');
const fs=require('node:fs');
const {conversionScript}=require('./image-conversion.cjs');
const desktopLocale=require('../locales/runtime.cjs').create('pt-BR'),T=(key,params)=>desktopLocale.t(key,params);
const BASE='http://127.0.0.1:48767';
let mainWindow,service,tray,quitting=false,openMainWindow=null,lastBounds=null,wasMaximized=false,unloadTimer=null;
// Abrir junto com o Windows (minimizado na bandeja). Regravado a cada abertura: vale mesmo se a pasta do programa mudar.
const toastQueue=[];let toastShowing=false,toastWin=null;
function escToast(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function safeToastIcon(u){const s=String(u||'');if(/^http:\/\/127\.0\.0\.1:48767\/art\/[a-f0-9]+\.(png|jpe?g|ico|webp)$/i.test(s))return s;try{const p=new URL(s);if(p.protocol==='https:'&&(['media.retroachievements.org','shared.fastly.steamstatic.com','shared.steamstatic.com','cdn.akamai.steamstatic.com','media.steampowered.com','image.api.playstation.com','psnobj.prod.dl.playstation.net','store-images.s-microsoft.com'].includes(p.hostname)||/\.(xboxlive\.com|playstation\.net|playstation\.com)$/i.test(p.hostname)))return p.href;}catch{}return '';}
function showNextToast(){
 if(toastShowing||!toastQueue.length)return;
 const item=toastQueue.shift();toastShowing=true;
 const fallback=()=>{try{if(Notification.isSupported())new Notification({title:item.heading,body:item.title+(item.source?' · '+item.source:''),silent:false}).show();}catch{}};
 try{
  const disp=screen.getPrimaryDisplay(),area=disp.workArea||disp.bounds;
  const W=396,H=108,x=Math.round(area.x+area.width-W-18),y=Math.round(area.y+area.height-H-18);
  const iconUrl=safeToastIcon(item.icon);
  const rare=Number.isFinite(Number(item.globalPercent))&&item.globalPercent!==null&&Number(item.globalPercent)<=10;
  const html=`<!doctype html><html><head><meta charset="utf-8"><style>
   *{box-sizing:border-box;margin:0;padding:0}
   html,body{width:${W}px;height:${H}px;overflow:hidden;background:transparent;font-family:"Segoe UI",system-ui,sans-serif;-webkit-font-smoothing:antialiased;user-select:none}
   .t{position:absolute;inset:6px;display:flex;align-items:center;gap:13px;padding:12px 15px;border-radius:10px;background:linear-gradient(135deg,rgba(20,24,33,.96),rgba(13,16,22,.96));border:1px solid ${rare?'rgba(249,168,37,.65)':'rgba(249,115,22,.48)'};box-shadow:0 12px 32px rgba(0,0,0,.62),0 0 18px ${rare?'rgba(249,168,37,.18)':'rgba(249,115,22,.14)'};color:#f1f5f9;opacity:0;transform:translateY(16px) scale(.97);animation:in .32s cubic-bezier(.2,.9,.2,1) forwards,out .42s ease 5.1s forwards}
   @keyframes in{to{opacity:1;transform:translateY(0) scale(1)}}
   @keyframes out{to{opacity:0;transform:translateY(10px) scale(.98)}}
   .ic{width:60px;height:60px;border-radius:8px;flex:none;background:rgba(255,255,255,.06);border:1px solid ${rare?'rgba(249,168,37,.55)':'rgba(255,255,255,.12)'};overflow:hidden;display:grid;place-items:center;font-size:26px}
   .ic img{width:100%;height:100%;object-fit:cover;display:block}
   .c{min-width:0;flex:1;display:flex;flex-direction:column;gap:3px}
   .k{font-size:10.5px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:${rare?'#fbbf24':'#fb923c'};white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
   .h{font-size:14.5px;font-weight:700;color:#fff;line-height:1.2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
   .d{font-size:11.5px;color:#94a3b8;line-height:1.25;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
  </style></head><body><div class="t"><div class="ic">${iconUrl?`<img src="${escToast(iconUrl)}" alt="" onerror="this.remove()">`:'🏆'}</div><div class="c"><div class="k">${escToast(item.heading)}</div><div class="h">${escToast(item.title)}</div>${item.desc?`<div class="d">${escToast(item.desc)}</div>`:''}</div></div><script>
   try{const a=new (window.AudioContext||window.webkitAudioContext)();const play=(f,t,d)=>{const o=a.createOscillator(),g=a.createGain();o.type='triangle';o.frequency.setValueAtTime(f,t);g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(0.09,t+0.02);g.gain.exponentialRampToValueAtTime(0.0001,t+d);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+d);};const n=a.currentTime;play(587.33,n,0.22);play(880,n+0.11,0.34);}catch{}
  </script></body></html>`;
  if(toastWin&&!toastWin.isDestroyed()){try{toastWin.destroy();}catch{}}
  toastWin=new BrowserWindow({width:W,height:H,x,y,frame:false,transparent:true,alwaysOnTop:true,focusable:false,skipTaskbar:true,resizable:false,movable:false,hasShadow:false,show:false,backgroundColor:'#00000000',webPreferences:{sandbox:true,contextIsolation:true,nodeIntegration:false,javascript:true}});
  toastWin.setIgnoreMouseEvents(true,{forward:true});
  try{toastWin.setAlwaysOnTop(true,'screen-saver');}catch{}
  toastWin.once('ready-to-show',()=>{try{if(toastWin&&!toastWin.isDestroyed())toastWin.showInactive();}catch{}});
  toastWin.loadURL('data:text/html;charset=utf-8,'+encodeURIComponent(html)).catch(()=>fallback());
  setTimeout(()=>{try{if(toastWin&&!toastWin.isDestroyed()){toastWin.destroy();toastWin=null;}}catch{}toastShowing=false;showNextToast();},5650);
 }catch{fallback();toastShowing=false;showNextToast();}
}
function enqueueAchievementToast(game,achievement,source){
 const heading=desktopLocale.t('achievement.unlocked')+' · '+(source||game.title||'Cinder Deck');
 toastQueue.push({heading,title:String(achievement?.title||''),desc:String(achievement?.description||''),icon:String(achievement?.icon||'').startsWith('/art/')?BASE+achievement.icon:String(achievement?.icon||''),source:String(source||''),globalPercent:achievement?.globalPercent??null});
 if(toastQueue.length>8)toastQueue.splice(0,toastQueue.length-8);
 showNextToast();
}
function applyStartup(on){if(process.platform!=='win32'||process.defaultApp)return;try{app.setLoginItemSettings({openAtLogin:!!on,path:process.execPath,args:['--hidden']});}catch{}}
const demoArg=args=>{const i=args.indexOf('--taiga-demo');return i>=0&&/^(?:demo|external)-[a-z0-9-]+$/.test(args[i+1]||'')?args[i+1]:null;};
let pendingDemo=demoArg(process.argv);
function showDemo(){if(!pendingDemo||!mainWindow||mainWindow.isDestroyed()||mainWindow.webContents.isLoading()||!mainWindow.webContents.getURL().startsWith(BASE))return;const id=pendingDemo;pendingDemo=null;mainWindow.webContents.executeJavaScript('window.taigaUI?.openDemo('+JSON.stringify(id)+')').catch(()=>{});}

app.setName('Cinder Deck');
const launchIndex=process.argv.indexOf('--taiga-launch');
if(launchIndex>=0){
 app.disableHardwareAcceleration();const temporary=fs.mkdtempSync(path.join(app.getPath('temp'),'taigasteam-launch-'));app.setPath('userData',temporary);
 app.whenReady().then(async()=>{const {standaloneLaunch}=await import('../lib/launch-engine.mjs');await standaloneLaunch(process.argv[launchIndex+1],{secretBox});}).catch(error=>dialog.showErrorBox('Cinder Deck',error.message)).finally(()=>app.quit());
 app.on('will-quit',()=>{try{fs.rmSync(temporary,{recursive:true,force:true});}catch{}});
}else if(!app.requestSingleInstanceLock()){app.quit();}else{
 app.on('second-instance',(_event,args)=>{pendingDemo=demoArg(args)||pendingDemo;openMainWindow?.();});
 app.whenReady().then(async()=>{
  // Ícone novo do programa: o Windows guarda o antigo em cache; depois de uma atualização, pede para ele recarregar.
  try{const fsx=require('fs'),px=require('path'),mark=px.join(app.getPath('userData'),'icon-version.txt'),ver=app.getVersion()+':'+fsx.statSync(px.join(__dirname,'icon.ico')).size;if(process.platform==='win32'&&(()=>{try{return fsx.readFileSync(mark,'utf8')!==ver;}catch{return true;}})()){require('child_process').spawn('ie4uinit.exe',['-show'],{detached:true,stdio:'ignore',windowsHide:true}).on('error',()=>{}).unref();fsx.writeFileSync(mark,ver);}}catch{}
  nativeTheme.themeSource='system';
  if(process.platform==='win32')app.setAppUserModelId('com.cinderdeck.launcher');
  const isMainLocal=wc=>!!(mainWindow&&!mainWindow.isDestroyed()&&wc===mainWindow.webContents&&String(wc.getURL()||'').startsWith(BASE));
  session.defaultSession.setPermissionRequestHandler((wc,permission,callback)=>callback(permission==='clipboard-sanitized-write'&&isMainLocal(wc)));
  session.defaultSession.setPermissionCheckHandler((wc,permission,origin)=>permission==='clipboard-sanitized-write'&&isMainLocal(wc)&&String(origin||'').startsWith(BASE));
  const activeWin=()=>mainWindow&&!mainWindow.isDestroyed()?mainWindow:undefined;
  const {createApp}=await import('../server.mjs');
  const picker=async kind=>{
   if(!['game','folder','steam','steam-folder','steam-file','scripts','emulator','launcher','core','art','screenshots','backup-zip','audio','patch'].includes(kind))throw Error('Seleção inválida.');
   let folder=['folder','steam','steam-folder','scripts'].includes(kind);
   const win=activeWin();
   if(kind==='steam'){const opts={type:'question',message:T("ui.0440bdcb45cf"),buttons:[T("ui.0b198d775df7"),T("ui.8eb27b4800cb"),T("ui.c111e0ab9ddb")],defaultId:0,cancelId:2};const result=await (win?dialog.showMessageBox(win,opts):dialog.showMessageBox(opts));if(result.response===2)return [];folder=result.response===0;}
   const options={title:folder?T("ui.7b13e3c76969"):/^steam/.test(kind)?T("ui.3a2e0774511a"):kind==='art'?T("ui.8ca64363dbe0"):kind==='screenshots'?'Escolher screenshots':kind==='backup-zip'?'Selecionar arquivo de backup (.zip)':kind==='patch'?'Escolher patch de tradução (.bps / .ips / .zip)':kind==='audio'?'Escolher trilha sonora (MP3 / OGG / WAV / M4A / FLAC)':kind==='emulator'?T("ui.45f6dc5af547"):T("ui.69c95504c015"),properties:folder?['openDirectory']:(kind==='game'||kind==='screenshots')?['openFile','multiSelections']:['openFile']};
   if(!folder)options.filters=/^steam/.test(kind)?[{name:'Steam',extensions:['exe','lnk']}]:kind==='art'?[{name:'Artes',extensions:['png','jpg','jpeg','webp','ico']}]:kind==='screenshots'?[{name:'Imagens',extensions:['png','jpg','jpeg','webp']}]:kind==='backup-zip'?[{name:'Backup Cinder Deck',extensions:['zip']}]:kind==='patch'?[{name:'Patches de Tradução',extensions:['bps','ips','ups','xdelta','xdelta3','zip']}]:kind==='audio'?[{name:'Áudio',extensions:['mp3','ogg','wav','m4a','flac','aac','opus']}]:kind==='game'?[{name:'Jogos',extensions:['exe','iso','cso','pbp','chd','cue','bin','m3u','gcm','rvz','wbfs','ciso','nes','sfc','smc','gb','gbc','gba','nds','3ds','z64','n64','v64','gen','md','sms','gg','wud','wux','wua','rpx','xex','cci','xci','nsp','nsz','xcz','xiso','cia','cxi','3dsx','gdi','cdi','zip','7z','pce','a26','a78','lnx','ws','wsc','ngp','ngc','smd','32x','sg','dsk','vpk','rom']}]:kind==='core'?[{name:'Núcleo RetroArch',extensions:['dll']}]:kind==='emulator'?[{name:T("ui.24915949cc88"),extensions:['exe','lnk']}]:[{name:T("ui.24915949cc88"),extensions:['exe']}];
   // Jogos no Windows: seletor que não abre o destino dos atalhos. Atalho do Xbox aponta para shell:AppsFolder e o
   // seletor padrão falha nele ("Falha catastrófica"); o Cinder Deck resolve o atalho depois.
   if(kind==='game'&&process.platform==='win32')try{const {execFile}=require('child_process');const out=await new Promise((ok,no)=>execFile('powershell.exe',['-NoProfile','-STA','-ExecutionPolicy','Bypass','-File',path.join(__dirname,'..','windows','pick.ps1'),'game'],{windowsHide:true,maxBuffer:4*1024*1024},(e,so)=>e?no(e):ok(String(so||''))));const list=JSON.parse(out.trim()||'[]');return Array.isArray(list)?list.filter(x=>typeof x==='string'):[];}catch{}
   const result=await (win?dialog.showOpenDialog(win,options):dialog.showOpenDialog(options));return result.canceled?[]:result.filePaths;
  };
  // Login da Epic (como o SuccessStory/Heroic): página oficial numa janela separada; o código de autorização é lido
  // na página de retorno da própria Epic e a janela fecha sozinha.
  const epicLogin=async()=>{const {EPIC_LOGIN_URL,EPIC_REDIRECT,authorizationCode}=await import('../lib/epic-auth.mjs');return new Promise(resolve=>{
   const win=new BrowserWindow({width:520,height:760,parent:activeWin(),modal:false,autoHideMenuBar:true,title:'Epic Games',webPreferences:{partition:'persist:epic-login',contextIsolation:true,nodeIntegration:false,sandbox:true}});
   win.webContents.setUserAgent(win.webContents.getUserAgent().replace(/\s*(Electron|Aguiar Launcher|Taiga Launcher|Cinder Deck|taigasteam)\/\S+/gi,''));
   let done=false;const finish=code=>{if(done)return;done=true;resolve(code);if(!win.isDestroyed())win.close();};
   const check=async()=>{try{const url=win.webContents.getURL();if(!EPIC_REDIRECT.test(url))return;const text=await win.webContents.executeJavaScript('document.body?document.body.innerText:""');const code=authorizationCode(text);if(code)finish(code);}catch{}};
   win.webContents.on('did-finish-load',check);win.webContents.on('did-navigate',check);
   win.webContents.setWindowOpenHandler(({url})=>{if(/^https:\/\/([a-z0-9-]+\.)*epicgames\.com\//i.test(url))win.loadURL(url);return {action:'deny'};});
   // Já logado de uma vez anterior: a Epic pula direto para o retorno.
   win.on('closed',()=>finish(null));win.loadURL(EPIC_LOGIN_URL);
  });};
  // Login da Microsoft/Xbox (como o Playnite): página oficial; o token volta no endereço de retorno.
  // Página pública carregada numa janela invisível (sites que recusam pedidos fora de um navegador, ex.: Exophase).
  const pageFetch=(url,expect='trophies')=>new Promise((resolve,reject)=>{if(!/^https:\/\/(www|api)\.exophase\.com\//.test(String(url)))return reject(Error('Endereço não permitido.'));const w=new BrowserWindow({show:false,width:1200,height:900,webPreferences:{offscreen:true,javascript:true,images:false,backgroundThrottling:false,partition:'persist:taiga-pages'}});try{w.webContents.setUserAgent(w.webContents.getUserAgent().replace(/\s*(Electron|Aguiar Launcher|Taiga Launcher|Cinder Deck|CinderDeck|taiga[\w-]*|TaigaLauncher)\/\S+/gi,''));}catch{}let done=false;const finish=(v,e)=>{if(done)return;done=true;clearTimeout(t);try{w.destroy();}catch{}e?reject(e):resolve(v);};const t=setTimeout(()=>finish(null,Error('Tempo esgotado.')),60000);
   let grabbing=false;const grab=async()=>{if(grabbing)return;grabbing=true;for(let i=0;i<50&&!done;i++){try{if(expect==='json'){const text=await w.webContents.executeJavaScript('document.body?document.body.innerText:""');if(/^\s*\{/.test(text))return finish(text);}else{const html=await w.webContents.executeJavaScript('document.documentElement.outerHTML');if(/<li\b[^>]*\bdata-average=|<ul\b[^>]*class="[^"]*\b(trophy|achievement)\b/i.test(html))return finish(html);}}catch{}await new Promise(r=>setTimeout(r,1000));}finish('');};
   w.webContents.on('did-finish-load',grab);w.webContents.setWindowOpenHandler(()=>({action:'deny'}));w.loadURL(url).catch(e=>finish(null,e));});
  // Conta PlayStation: login na página oficial da Sony; o cookie "npsso" da sessão é validado antes de concluir.
  const psnLogin=async()=>{
   const {psnCodeFromNpsso,isValidNpsso}=await import('../lib/psn.mjs');
   const part=session.fromPartition('persist:psn-login');
   try{
    const existing=await part.cookies.get({name:'npsso'});
    for(const c of existing){
     if(/sony\.com$/i.test(String(c.domain||'').replace(/^\./,''))&&isValidNpsso(c.value)){
      const code=await psnCodeFromNpsso(c.value).catch(()=>'');
      if(code)return {npsso:c.value.trim(),code};
     }
    }
    if(existing.length>0){await part.clearStorageData();await part.clearCache();}
   }catch{}
   return new Promise(resolve=>{
    const win=new BrowserWindow({width:960,height:780,parent:activeWin(),autoHideMenuBar:true,title:'PlayStation',webPreferences:{partition:'persist:psn-login',contextIsolation:true,nodeIntegration:false,sandbox:true}});
    try{win.webContents.setUserAgent(win.webContents.getUserAgent().replace(/\s*(Electron|Aguiar Launcher|Taiga Launcher|Cinder Deck|CinderDeck|taiga[\w-]*|TaigaLauncher)\/\S+/gi,''));}catch{}
    let done=false,checking=false,lastNetCheck=0;const rejected=new Map();
    const finish=v=>{if(done)return;done=true;clearInterval(timer);resolve(v);if(!win.isDestroyed())win.close();};
    const tryCandidate=async val=>{
     const clean=String(val||'').trim();
     if(!isValidNpsso(clean))return false;
     if(Date.now()-(rejected.get(clean)||0)<8000)return false;
     const code=await psnCodeFromNpsso(clean).catch(()=>'');
     if(code&&!done){finish({npsso:clean,code});return true;}
     rejected.set(clean,Date.now());
     return false;
    };
    const check=async(allowNetwork=false)=>{
     if(done||checking)return;checking=true;
     try{
      const list=await part.cookies.get({name:'npsso'});
      for(const c of list){
       if(/sony\.com$/i.test(String(c.domain||'').replace(/^\./,''))&&await tryCandidate(c.value))return;
      }
      if(allowNetwork&&typeof part.fetch==='function'&&Date.now()-lastNetCheck>=2500){
       lastNetCheck=Date.now();
       const res=await part.fetch('https://ca.account.sony.com/api/v1/ssocookie',{credentials:'include'}).catch(()=>null);
       if(res?.ok){const txt=await res.text().catch(()=>'');let j=null;try{j=txt?JSON.parse(txt):null;}catch{}if(j?.npsso)await tryCandidate(j.npsso);}
      }
     }catch{}finally{checking=false;}
    };
    const timer=setInterval(()=>check(Date.now()-lastNetCheck>=8000),1500);
    const onNav=()=>{try{const u=win.webContents.getURL();if(/^https:\/\/([a-z0-9-]+\.)*(playstation\.com|account\.sony\.com)\//i.test(u))check(true);}catch{}};
    win.webContents.on('did-navigate',onNav);win.webContents.on('did-finish-load',onNav);
    win.on('closed',()=>finish(null));
    win.webContents.setWindowOpenHandler(({url})=>{if(/^https:\/\/([a-z0-9-]+\.)*(sony\.com|playstation\.com|playstation\.net|sonyentertainmentnetwork\.com)\//i.test(url))win.loadURL(url);return {action:'deny'};});
    win.loadURL('https://www.playstation.com/pt-br/');
   });
  };
  const xboxLogin=async()=>{const {XBOX_LOGIN_URL,XBOX_REDIRECT_RE,tokenFromRedirect}=await import('../lib/xbox-auth.mjs');return new Promise(resolve=>{
   const win=new BrowserWindow({width:520,height:720,parent:activeWin(),modal:false,autoHideMenuBar:true,title:'Microsoft',webPreferences:{partition:'persist:xbox-login',contextIsolation:true,nodeIntegration:false,sandbox:true}});
   let done=false;const finish=v=>{if(done)return;done=true;resolve(v);if(!win.isDestroyed())win.close();};
   const check=url=>{if(XBOX_REDIRECT_RE.test(url||'')){const t=tokenFromRedirect(url);finish(t);}};
   win.webContents.on('will-redirect',(_e,url)=>check(url));win.webContents.on('did-navigate',(_e,url)=>check(url));win.webContents.on('did-redirect-navigation',(_e,url)=>check(url));
   win.webContents.setWindowOpenHandler(({url})=>{if(/^https:\/\/([a-z0-9-]+\.)*(live|microsoft|microsoftonline|xbox)\.com\//i.test(url))win.loadURL(url);return {action:'deny'};});
   win.on('closed',()=>finish(null));win.loadURL(XBOX_LOGIN_URL);
  });};
  // Miniaturas para a página da Comunidade (cartões e conquistas): JPEG reduzido, nunca maior que o original.
  const imageThumb=async(bytes,{width=460,quality=88}={})=>{const img=nativeImage.createFromBuffer(bytes);if(img.isEmpty())return null;const size=img.getSize();const out=size.width>width?img.resize({width,quality:'best'}):img;return width<=128?out.toPNG():out.toJPEG(quality);};
  // Fundo sem SteamGridDB: a capa reduzida a poucos pixels e ampliada de novo vira um degradê desfocado com as cores
  // do jogo (1920x620, no formato do fundo da Steam).
  // PNG grande e sem transparência (capa, fundo, banner) vira JPEG 90; largura máxima de 2560 px. Logos e ícones
  // (com transparência) continuam PNG. Só troca se ficar pelo menos 10% menor.
  const imageCompress=async bytes=>{if(!bytes||bytes.length<400*1024||!bytes.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10])))return bytes;const img=nativeImage.createFromBuffer(bytes);if(img.isEmpty())return bytes;const bmp=img.toBitmap();for(let i=3;i<bmp.length;i+=4)if(bmp[i]<250)return bytes;const {width}=img.getSize();const out=(width>2560?img.resize({width:2560,quality:'best'}):img).toJPEG(90);return out.length&&out.length<bytes.length*0.9?out:bytes;};
  const heroFromCover=async bytes=>{const img=nativeImage.createFromBuffer(bytes);if(img.isEmpty())return null;const s=img.getSize();const tiny=img.resize({width:10,height:Math.max(4,Math.round(10*s.height/s.width)),quality:'good'});const big=tiny.resize({width:1920,height:Math.round(1920*s.height/s.width),quality:'best'});const h=big.getSize().height;const crop=big.crop({x:0,y:Math.max(0,Math.round((h-620)/2)),width:1920,height:Math.min(620,h)});return crop.toJPEG(88);};
  const clearLoginSession=async kind=>{const map={epic:'persist:epic-login',xbox:'persist:xbox-login',psn:'persist:psn-login'};const name=map[kind];if(!name)return;try{const part=session.fromPartition(name);await part.clearStorageData();await part.clearCache();}catch{}};
  service=createApp({desktopMode:true,openExternal:target=>/^https?:\/\//i.test(String(target||''))?shell.openExternal(String(target)):shell.openPath(String(target)),clearLoginSession,systemLanguages:(()=>{try{const l=app.getPreferredSystemLanguages();if(l&&l.length)return l;}catch{}try{return [app.getLocale()];}catch{return [];}})(),onStartupChange:on=>applyStartup(on),psnLogin,onApplyUpdate:script=>{const {spawn}=require('child_process');spawn('powershell.exe',['-NoProfile','-ExecutionPolicy','Bypass','-WindowStyle','Hidden','-File',script],{detached:true,stdio:'ignore',windowsHide:true}).unref();setTimeout(()=>{quitting=true;app.quit();},300);},secretBox,epicLogin,xboxLogin,pageFetch,imageThumb,imageCompress,heroFromCover,picker,fileIcon:async file=>{try{const img=await app.getFileIcon(file,{size:'large'});return img.isEmpty()?null:img.toPNG();}catch{return null;}},readShortcut:file=>{try{return process.platform==='win32'?shell.readShortcutLink(file).target:'';}catch{return '';}},startInjector:true,launcherExecutable:process.execPath,onLanguageChange:language=>{desktopLocale.setLanguage(language);buildMenu();},onAchievementUnlocked:(game,achievement,source)=>{enqueueAchievementToast(game,achievement,source);},imageConvert:async bytes=>{if(!mainWindow||mainWindow.isDestroyed())throw Error('Abra o programa para converter a logo.');const encoded=await mainWindow.webContents.executeJavaScript(conversionScript(bytes.toString('base64')));const png=Buffer.from(encoded,'base64');if(png.length>12000000)throw Error('Logo convertida muito grande. Escolha outra imagem.');return png;},imageValidate:async bytes=>{if(nativeImage.createFromBuffer(bytes).isEmpty())throw Error('A imagem não pôde ser aberta. Use PNG, JPG ou ICO válido.');},iconResize:async bytes=>{const img=nativeImage.createFromBuffer(bytes);if(img.isEmpty())throw Error('Ícone inválido.');return img.resize({width:256,height:256,quality:'best'}).toPNG();},onOpenManager:()=>openMainWindow?.(),onSteamNeedsIntegration:()=>{if(!Notification.isSupported())return;const n=new Notification({title:desktopLocale.t('inj.notifyTitle'),body:desktopLocale.t('inj.notifyBody')});n.on('click',()=>openMainWindow?.());n.show();}});
  ipcMain.removeAllListeners('cinder:get-token');
  ipcMain.on('cinder:get-token',event=>{event.returnValue=(mainWindow&&!mainWindow.isDestroyed()&&event.sender===mainWindow.webContents)?(service.getAdminToken?.()||''):'';});
  ipcMain.removeHandler('cinder:copy-image');
  ipcMain.handle('cinder:copy-image',(event,dataUrl)=>{
   if(!isMainLocal(event.sender))return false;
   if(typeof dataUrl!=='string'||dataUrl.length>28*1024*1024||!/^data:image\/png;base64,[A-Za-z0-9+/=\s]+$/i.test(dataUrl))return false;
   try{
    const img=nativeImage.createFromDataURL(dataUrl);
    if(!img||img.isEmpty())return false;
    clipboard.writeImage(img);
    return true;
   }catch{return false;}
  });
  ipcMain.removeHandler('cinder:copy-text');
  ipcMain.handle('cinder:copy-text',(event,text)=>{
   if(!isMainLocal(event.sender)||typeof text!=='string'||text.length>200000)return false;
   try{clipboard.writeText(text);return true;}catch{return false;}
  });
  ipcMain.removeHandler('cinder:titlebar-theme');
  ipcMain.handle('cinder:titlebar-theme',(event,dark)=>{
   if(!isMainLocal(event.sender)||!mainWindow||mainWindow.isDestroyed())return false;
   try{
    mainWindow.setBackgroundColor(dark?'#080707':'#f4f6fa');
    return true;
   }catch{return false;}
  });
  ipcMain.removeHandler('cinder:win-minimize');
  ipcMain.handle('cinder:win-minimize',event=>{
   if(!isMainLocal(event.sender)||!mainWindow||mainWindow.isDestroyed())return false;
   try{mainWindow.minimize();return true;}catch{return false;}
  });
  ipcMain.removeHandler('cinder:win-maximize');
  ipcMain.handle('cinder:win-maximize',event=>{
   if(!isMainLocal(event.sender)||!mainWindow||mainWindow.isDestroyed())return false;
   try{
    if(mainWindow.isFullScreen())mainWindow.setFullScreen(false);
    else if(mainWindow.isMaximized())mainWindow.unmaximize();
    else mainWindow.maximize();
    return true;
   }catch{return false;}
  });
  ipcMain.removeHandler('cinder:win-close');
  ipcMain.handle('cinder:win-close',event=>{
   if(!isMainLocal(event.sender)||!mainWindow||mainWindow.isDestroyed())return false;
   try{mainWindow.close();return true;}catch{return false;}
  });
  await new Promise((resolve,reject)=>{service.server.once('error',reject);service.server.listen(48767,'127.0.0.1',resolve);});
  desktopLocale.setLanguage(service.getLanguage());
  function buildMenu(){const aboutOpts={type:'info',title:'Cinder Deck',message:'Cinder Deck · '+require('../package.json').version,detail:T('about.detail')};const openReadme=()=>{const doc=path.join(__dirname,'..','README.md');shell.openPath(fs.existsSync(doc)?doc:service.dataDir);};const menu=Menu.buildFromTemplate([{label:T("ui.aaf3890f825b"),submenu:[{label:T("ui.6d241c1d8918"),accelerator:'CmdOrCtrl+O',click:()=>activeWin()?.webContents.executeJavaScript("window.taigaUI?.addGame()")},{label:T("ui.871f24c4cdaf"),accelerator:'CmdOrCtrl+,',click:()=>activeWin()?.webContents.executeJavaScript("window.taigaUI?.settings()")},{type:'separator'},{label:T("ui.3ffa2a9e9b4d"),role:'quit'}]},{label:T("ui.2b5f23437f58"),submenu:[{label:T("ui.95d2c5ee416c"),role:'undo'},{label:T("ui.274ae2147e50"),role:'redo'},{type:'separator'},{label:T("ui.5f33afb1fada"),role:'cut'},{label:T("ui.885410773340"),role:'copy'},{label:T("ui.0b05605e06b1"),role:'paste'},{label:T("ui.3f15201e6326"),role:'selectAll'}]},{label:T("ui.7177004af80d"),submenu:[{label:T("ui.29bd1ffce463"),role:'minimize'},{label:T("ui.e8011276d020"),role:'togglefullscreen'},{type:'separator'},{label:T("ui.920e9ae504c0"),role:'resetZoom'},{label:T("ui.3db2c9b3d1fb"),role:'zoomIn'},{label:T("ui.5a8d8b8afc6b"),role:'zoomOut'}]},{label:T("ui.0085ce04a077"),submenu:[{label:T("ui.00e12234ed13"),click:openReadme},{label:T("ui.015b15b58807"),click:()=>shell.openPath(service.dataDir)},{label:T("ui.d901a843b555"),click:()=>{const w=activeWin();return w?dialog.showMessageBox(w,aboutOpts):dialog.showMessageBox(aboutOpts);}}]}]);
  Menu.setApplicationMenu(menu);}buildMenu();
  // Janela oculta na bandeja: após 15 segundos a BrowserWindow é destruída (encerrando os processos Renderer e GPU
  // para liberar a RAM). O servidor local, a Steam e as conquistas seguem ativos; ao abrir de novo, ela é recriada.
  const unload=async()=>{
   if(!mainWindow||mainWindow.isDestroyed()||mainWindow.isVisible())return;
   let ok=true;try{ok=await mainWindow.webContents.executeJavaScript('window.taigaUI?.canUnload?.()!==false');}catch{}
   if(!ok){unloadTimer=setTimeout(unload,15000);return;}
   if(!mainWindow||mainWindow.isDestroyed()||mainWindow.isVisible())return;
   wasMaximized=mainWindow.isMaximized();
   if(!wasMaximized)lastBounds=mainWindow.getBounds();
   session.defaultSession.clearCache().catch(()=>{});
   const w=mainWindow;mainWindow=null;w.destroy();
  };
  const resolveAppIcon=()=>{
   try{
    const dir=path.dirname(process.execPath);
    const hits=fs.readdirSync(dir).filter(n=>/^cinder-icon-[a-f0-9]+\.ico$/i.test(n)).map(n=>({p:path.join(dir,n),t:fs.statSync(path.join(dir,n)).mtimeMs})).sort((a,b)=>b.t-a.t);
    if(hits[0]?.p)return hits[0].p;
   }catch{}
   return path.join(__dirname,'icon.ico');
  };
  const createMainWindow=(showWhenReady=true)=>{
   const appIco=resolveAppIcon();
   const win=new BrowserWindow({width:lastBounds?.width||1360,height:lastBounds?.height||910,...(lastBounds?{x:lastBounds.x,y:lastBounds.y}:{}),minWidth:900,minHeight:650,show:false,title:'Cinder Deck',backgroundColor:'#080707',icon:appIco,autoHideMenuBar:true,titleBarStyle:'hidden',webPreferences:{nodeIntegration:false,contextIsolation:true,sandbox:true,webSecurity:true,spellcheck:false,preload:path.join(__dirname,'preload.cjs')}});
   mainWindow=win;
   if(process.platform==='win32'){
    try{
     win.setIcon(appIco);
     win.setAppDetails({appId:'com.cinderdeck.launcher',appIconPath:appIco,appIconIndex:0});
    }catch{}
   }
   win.setMenuBarVisibility(false);
   win.on('app-command',(e,cmd)=>{if(cmd==='browser-backward'){e.preventDefault();win.webContents.executeJavaScript('window.__cinderNavBack?.()').catch(()=>{});}else if(cmd==='browser-forward'){e.preventDefault();win.webContents.executeJavaScript('window.__cinderNavForward?.()').catch(()=>{});}});
   // Links do programa (Discord, perfis, cadastro) abrem no navegador; só https e só destes sites.
   win.webContents.setWindowOpenHandler(({url})=>{try{const u=new URL(url);if(u.protocol==='https:'&&/(^|\.)(discord\.gg|discord\.com|github\.com|steamcommunity\.com|store\.steampowered\.com|retroachievements\.org|gog\.com|steamgriddb\.com|metacritic\.com|howlongtobeat\.com|pcgamingwiki\.com|nexusmods\.com|steamdb\.info|psnprofiles\.com|trueachievements\.com|romhackers\.org|centraldetraducoes\.net\.br|tribogamer\.com|romhacking\.net)$/i.test(u.hostname))shell.openExternal(u.href);}catch{}return {action:'deny'};});
   win.webContents.on('will-navigate',(event,url)=>{if(url!==BASE&&url!==BASE+'/')event.preventDefault();});
   win.webContents.on('will-attach-webview',event=>event.preventDefault());
   win.webContents.on('page-title-updated',event=>event.preventDefault());
   win.webContents.on('will-prevent-unload',event=>{const response=dialog.showMessageBoxSync(win,{type:'question',buttons:[T("ui.8f6e4a6fa10c"),T("ui.1cba6871468a")],defaultId:0,cancelId:0,message:T("ui.e5ae7049a850"),detail:T("ui.5a785c8a4ac1")});if(response===1)event.preventDefault();});
   win.on('close',event=>{if(!quitting){event.preventDefault();wasMaximized=win.isMaximized();if(!wasMaximized)lastBounds=win.getBounds();win.hide();}});
   win.on('closed',()=>{if(mainWindow===win)mainWindow=null;});
   win.on('hide',()=>{clearTimeout(unloadTimer);unloadTimer=setTimeout(unload,15000);});
   win.on('show',()=>{clearTimeout(unloadTimer);unloadTimer=null;});
   win.once('ready-to-show',()=>{if(!showWhenReady)return;if(wasMaximized)win.maximize();win.show();win.focus();});
   win.loadURL(BASE).then(showDemo).catch(()=>{});
   return win;
  };
  const showMainWindow=()=>{
   clearTimeout(unloadTimer);unloadTimer=null;
   if(mainWindow&&!mainWindow.isDestroyed()){
    if(mainWindow.isMinimized())mainWindow.restore();
    mainWindow.show();mainWindow.focus();showDemo();
    return;
   }
   createMainWindow(true);
  };
  openMainWindow=showMainWindow;
  // Aberto pelo Windows ao ligar o PC: fica só na bandeja (a Steam já recebe as páginas do jogo); o usuário abre pelo ícone.
  const atLogin=process.argv.includes('--hidden')||(()=>{try{return app.getLoginItemSettings().wasOpenedAtLogin;}catch{return false;}})();
  applyStartup(service.startWithWindows());
  tray=new Tray(resolveAppIcon());tray.setToolTip('Cinder Deck · '+T('tray.active'));tray.on('double-click',showMainWindow);tray.setContextMenu(Menu.buildFromTemplate([{label:T("ui.f6c1d76ee2f7"),click:showMainWindow},{type:'separator'},{label:T("ui.8c80cf084687"),click:()=>{quitting=true;app.quit();}}]));
  if(!atLogin||pendingDemo)createMainWindow(true);
 }).catch(error=>{dialog.showErrorBox(T('start.failed'),error.code==='EADDRINUSE'?T('start.portInUse'):error.message);app.quit();});
 let exitBackupDone=false,exitBackupBusy=false;
 app.on('before-quit',e=>{quitting=true;clearTimeout(unloadTimer);if(!exitBackupDone&&!exitBackupBusy&&service?.hasExitBackup?.()){e.preventDefault();exitBackupBusy=true;Promise.race([service.runExitBackup(),new Promise(r=>setTimeout(r,4500))]).finally(()=>{exitBackupDone=true;exitBackupBusy=false;app.quit();});}});
 app.on('window-all-closed',()=>{if(quitting)app.quit();});
 app.on('will-quit',()=>{service?.server.close();service?.server.closeAllConnections();});
}
