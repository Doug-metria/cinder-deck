// Ponte mínima para a página: token de sessão exclusivo da janela principal e caminho de arquivos soltos.
const {contextBridge,ipcRenderer,webUtils}=require('electron');
contextBridge.exposeInMainWorld('taigaDesktop',{
 isDesktop:true,
 pathForFile:file=>{try{return webUtils.getPathForFile(file)||'';}catch{return '';}},
 getToken:()=>{try{return ipcRenderer.sendSync('cinder:get-token')||'';}catch{return '';}},
 copyImage:dataUrl=>{try{return ipcRenderer.invoke('cinder:copy-image',String(dataUrl||''));}catch{return Promise.resolve(false);}},
 copyText:text=>{try{return ipcRenderer.invoke('cinder:copy-text',String(text??''));}catch{return Promise.resolve(false);}},
 setTitlebarTheme:dark=>{try{return ipcRenderer.invoke('cinder:titlebar-theme',!!dark);}catch{return Promise.resolve(false);}},
 winMinimize:()=>{try{return ipcRenderer.invoke('cinder:win-minimize');}catch{return Promise.resolve(false);}},
 winMaximize:()=>{try{return ipcRenderer.invoke('cinder:win-maximize');}catch{return Promise.resolve(false);}},
 winClose:()=>{try{return ipcRenderer.invoke('cinder:win-close');}catch{return Promise.resolve(false);}}
});
