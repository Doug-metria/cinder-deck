import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
const isLockErr=e=>/^(EPERM|EBUSY|EACCES)$/.test(String(e?.code||''));
const sleepSync=ms=>{try{Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,ms);}catch{const end=Date.now()+ms;while(Date.now()<end){}}};
export function atomic(file, bytes) {
 fs.mkdirSync(path.dirname(file),{recursive:true});
 const tmp=file+'.'+crypto.randomBytes(6).toString('hex')+'.tmp';
 const delays=[15,30,50,80,120,160,200,250];
 try {
  fs.writeFileSync(tmp,bytes,{mode:0o600});
  for(let i=0;;i++){
   try{fs.renameSync(tmp,file);return;}
   catch(e){
    if(!isLockErr(e))throw e;
    if(i<delays.length){sleepSync(delays[i]);continue;}
    try{fs.writeFileSync(file,bytes,{mode:0o600});return;}
    catch(e2){if(!isLockErr(e2))throw e2;sleepSync(50);fs.writeFileSync(file,bytes,{mode:0o600});return;}
   }
  }
 }
 finally { try{if(fs.existsSync(tmp))fs.unlinkSync(tmp);}catch{} }
}
export function json(file,fallback){
 if(!fs.existsSync(file))return fallback;
 for(let i=0;;i++){
  try{return JSON.parse(fs.readFileSync(file,'utf8').replace(/^\uFEFF/,''));}
  catch(e){
   if(i<3&&(isLockErr(e)||e instanceof SyntaxError)){sleepSync(20);continue;}
   throw e;
  }
 }
}
export function save(file,value){atomic(file,JSON.stringify(value,null,2));}
export const normalize=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
export const digest=s=>crypto.createHash('sha256').update(s).digest('hex');
