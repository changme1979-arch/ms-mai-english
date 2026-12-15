import { isS3Configured, s3GetObject, s3HeadObject } from '../../lib/s3-storage.js';

const APP_KEY_RE = /^[a-zA-Z0-9_-]{4,100}$/;
const SANDBOX_CSP =
  'sandbox allow-scripts allow-forms allow-modals allow-popups allow-popups-to-escape-sandbox allow-downloads allow-presentation allow-pointer-lock';
const ACTIVE_NON_HTML_CSP = "default-src 'none'; sandbox";
const CHUNK_READ_BATCH = 4;
const MAX_CHUNK_COUNT = 64;
const BLOCKED_APP_EXTENSIONS = new Set([
  '.exe',
  '.dll',
  '.bat',
  '.cmd',
  '.ps1',
  '.sh',
  '.msi',
  '.vbs',
  '.php',
  '.phtml',
  '.jsp',
  '.jspx',
  '.asp',
  '.aspx',
  '.py',
  '.rb',
  '.pl',
  '.jar',
  '.com',
  '.scr',
  '.xhtml',
  '.xht',
  '.hta',
  '.cpl',
  '.reg',
  '.wsf',
  '.wsh',
  '.lnk',
  '.swf',
]);
const SANDBOXED_NON_HTML_EXTS = new Set(['.svg', '.xml', '.xhtml', '.xht', '.mhtml', '.mht', '.swf']);
const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.htm': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.map': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.csv': 'text/csv; charset=utf-8',
  '.xml': 'text/xml; charset=utf-8',
  '.vtt': 'text/vtt; charset=utf-8',
  '.srt': 'text/plain; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.bmp': 'image/bmp',
  '.avif': 'image/avif',
  '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav',
  '.ogg': 'audio/ogg',
  '.opus': 'audio/ogg',
  '.flac': 'audio/flac',
  '.m4a': 'audio/mp4',
  '.aac': 'audio/aac',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.otf': 'font/otf',
  '.eot': 'application/vnd.ms-fontobject',
  '.wasm': 'application/wasm',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.gltf': 'model/gltf+json; charset=utf-8',
  '.glb': 'model/gltf-binary',
  '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  '.doc': 'application/msword',
  '.xlsx': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  '.xls': 'application/vnd.ms-excel',
  '.pptx': 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  '.ppt': 'application/vnd.ms-powerpoint',
  '.pdf': 'application/pdf',
};

const HTML_APP_BRIDGE_SCRIPT =
  '<script data-msmai-bridge="1">' +
  '(function(){' +
  "'use strict';" +
  "var PREFIX='__MSMAI_APP__:';" +
  "var currentAppId='';" +
  'var storeMap=Object.create(null);' +
  'var hydratedFromName=false;' +
  'var dirtyKeys=Object.create(null);' +
  'var clearedBeforeHydrate=false;' +
  'var inRunnerIframe=false;' +
  'try{inRunnerIframe=Boolean(window.parent&&window.parent!==window);}catch(_){inRunnerIframe=true;}' +
  'try{' +
  "var rawName=String(window.name||'');" +
  'if(rawName.indexOf(PREFIX)===0){' +
  'var rawJson=rawName.slice(PREFIX.length);' +
  'var parsed=JSON.parse(rawJson);' +
  "if(parsed&&typeof parsed==='object'){" +
  'if(parsed.appId!=null)currentAppId=String(parsed.appId);' +
  "if(parsed.storage&&typeof parsed.storage==='object'){" +
  'hydratedFromName=true;' +
  'var ks=Object.keys(parsed.storage);' +
  'for(var i=0;i<ks.length;i++){' +
  'var k=ks[i];' +
  'if(parsed.storage[k]!==undefined&&parsed.storage[k]!==null){' +
  'storeMap[k]=String(parsed.storage[k]);' +
  '}' +
  '}' +
  '}' +
  '}' +
  '}' +
  "}catch(_){try{window.name='';}catch(__){}}" +
  'var needsShim=false;' +
  'try{' +
  "var t='__t';" +
  'window.localStorage.setItem(t,t);' +
  'window.localStorage.removeItem(t);' +
  '}catch(e){needsShim=true;}' +
  'function snapshotStore(){' +
  'var out={};' +
  'var ks=Object.keys(storeMap);' +
  'for(var i=0;i<ks.length;i++){' +
  'Object.defineProperty(out,ks[i],{value:String(storeMap[ks[i]]),enumerable:true,configurable:true,writable:true});' +
  '}' +
  'return out;' +
  '}' +
  'function syncWindowName(){' +
  'try{' +
  'if(inRunnerIframe){' +
  'window.name=PREFIX+JSON.stringify({appId:currentAppId,storage:snapshotStore()});' +
  '}' +
  '}catch(_){}' +
  '}' +
  'syncWindowName();' +
  'function emitSync(){' +
  'syncWindowName();' +
  'try{' +
  'if(window.parent&&window.parent!==window){' +
  "window.parent.postMessage({type:'msmai-app-storage-sync',appId:currentAppId,data:snapshotStore()},'*');" +
  '}' +
  '}catch(_){}' +
  '}' +
  'function makeStorageProxy(backingMap,syncOnWrite){' +
  'var RESERVED={getItem:1,setItem:1,removeItem:1,clear:1,key:1,length:1};' +
  'var api={' +
  'getItem:function(key){var k=String(key);return Object.prototype.hasOwnProperty.call(backingMap,k)?backingMap[k]:null;},' +
  'setItem:function(key,val){var k=String(key);backingMap[k]=String(val);if(syncOnWrite){dirtyKeys[k]=true;emitSync();}},' +
  'removeItem:function(key){var k=String(key);if(Object.prototype.hasOwnProperty.call(backingMap,k))delete backingMap[k];if(syncOnWrite){dirtyKeys[k]=true;emitSync();}},' +
  'clear:function(){var ks=Object.keys(backingMap);for(var i=0;i<ks.length;i++)delete backingMap[ks[i]];if(syncOnWrite){clearedBeforeHydrate=true;emitSync();}},' +
  'key:function(index){var idx=Number(index);if(!(idx>=0))return null;var ks=Object.keys(backingMap);return idx<ks.length?ks[idx]:null;}' +
  '};' +
  'return new Proxy({},{' +
  'get:function(t,prop){' +
  "if(prop===Symbol.toStringTag)return'Storage';" +
  "if(typeof prop==='symbol')return Reflect.get(t,prop);" +
  "if(prop==='length')return Object.keys(backingMap).length;" +
  'if(Object.prototype.hasOwnProperty.call(api,prop))return api[prop];' +
  'if(Object.prototype.hasOwnProperty.call(backingMap,prop))return backingMap[prop];' +
  'if(prop in t)return t[prop];' +
  'return undefined;' +
  '},' +
  'set:function(t,prop,val){' +
  "if(typeof prop==='symbol'||Object.prototype.hasOwnProperty.call(RESERVED,prop))return true;" +
  'api.setItem(prop,val);' +
  'return true;' +
  '},' +
  'deleteProperty:function(t,prop){' +
  "if(typeof prop==='symbol'||Object.prototype.hasOwnProperty.call(RESERVED,prop))return true;" +
  'if(Object.prototype.hasOwnProperty.call(backingMap,prop))api.removeItem(prop);' +
  'return true;' +
  '},' +
  'has:function(t,prop){' +
  "if(typeof prop==='symbol')return prop in t;" +
  'return Object.prototype.hasOwnProperty.call(backingMap,prop)||prop in api||prop in t;' +
  '},' +
  'ownKeys:function(){return Object.keys(backingMap);},' +
  'getOwnPropertyDescriptor:function(t,prop){' +
  "if(typeof prop==='string'&&Object.prototype.hasOwnProperty.call(backingMap,prop)){" +
  'return{enumerable:true,configurable:true,writable:true,value:backingMap[prop]};' +
  '}' +
  'return undefined;' +
  '}' +
  '});' +
  '}' +
  'if(inRunnerIframe||needsShim){' +
  'var localShim=makeStorageProxy(storeMap,true);' +
  'var sessionShim=makeStorageProxy(Object.create(null),false);' +
  'var defWinProp=function(name,val){' +
  'try{Object.defineProperty(window,name,{configurable:true,enumerable:true,get:function(){return val;}});}catch(_){}' +
  'try{if(window[name]===val)return;}catch(_){}' +
  "try{if(typeof Window!=='undefined'&&Window.prototype){Object.defineProperty(Window.prototype,name,{configurable:true,enumerable:true,get:function(){return val;}});}}catch(_){}" +
  '};' +
  "defWinProp('localStorage',localShim);" +
  "defWinProp('sessionStorage',sessionShim);" +
  '}' +
  'var cookieNeedsShim=false;' +
  'try{void document.cookie;}catch(_){cookieNeedsShim=true;}' +
  'if(cookieNeedsShim){' +
  'var cookieJar=Object.create(null);' +
  'var cookieDesc={' +
  'configurable:true,enumerable:true,' +
  'get:function(){var out=[];var ks=Object.keys(cookieJar);for(var i=0;i<ks.length;i++){out.push(ks[i]+\'=\'+cookieJar[ks[i]]);}return out.join(\'; \');},' +
  'set:function(raw){' +
  "var s=String(raw||'');var parts=s.split(';');var kv=parts[0]||'';var eq=kv.indexOf('=');" +
  'if(eq<=0)return;' +
  'var cname=kv.slice(0,eq).trim();var cval=kv.slice(eq+1).trim();' +
  'if(!cname)return;' +
  'var expired=false;' +
  'for(var i=1;i<parts.length;i++){' +
  'var attr=parts[i].trim().toLowerCase();' +
  "if(attr.indexOf('max-age=')===0){var ma=parseFloat(attr.slice(8));if(!isNaN(ma)&&ma<=0)expired=true;}" +
  "else if(attr.indexOf('expires=')===0){var dt=Date.parse(parts[i].trim().slice(8));if(!isNaN(dt)&&dt<=Date.now())expired=true;}" +
  '}' +
  'if(expired){delete cookieJar[cname];}else{cookieJar[cname]=cval;}' +
  '}' +
  '};' +
  "try{Object.defineProperty(document,'cookie',cookieDesc);}catch(_){}" +
  "try{void document.cookie;}catch(_){try{if(typeof Document!=='undefined'&&Document.prototype){Object.defineProperty(Document.prototype,'cookie',cookieDesc);}}catch(__){}}" +
  '}' +
  'try{' +
  'var makeFailIdbReq=function(err){' +
  'var listeners={};' +
  'var req={result:undefined,error:err,source:null,transaction:null,readyState:\'done\',onupgradeneeded:null,onsuccess:null,onerror:null,onblocked:null,' +
  'addEventListener:function(t,fn){(listeners[t]=listeners[t]||[]).push(fn);},' +
  'removeEventListener:function(t,fn){var a=listeners[t];if(a){listeners[t]=a.filter(function(f){return f!==fn;});}},' +
  'dispatchEvent:function(){return true;}};' +
  'setTimeout(function(){' +
  "var ev={type:'error',target:req,currentTarget:req,preventDefault:function(){},stopPropagation:function(){}};" +
  "if(typeof req.onerror==='function'){try{req.onerror(ev);}catch(_){}}" +
  'var a=listeners.error||[];for(var i=0;i<a.length;i++){try{a[i].call(req,ev);}catch(_){}}' +
  '},0);' +
  'return req;' +
  '};' +
  'var origIdb=null;var idbReadThrew=false;' +
  'try{origIdb=window.indexedDB;}catch(_){idbReadThrew=true;}' +
  "if(idbReadThrew||needsShim||(origIdb&&typeof origIdb.open==='function')){" +
  'var idbProxy={' +
  "open:function(){try{if(!origIdb)throw new Error('indexedDB unavailable');return origIdb.open.apply(origIdb,arguments);}catch(e){return makeFailIdbReq(e);}}," +
  "deleteDatabase:function(){try{if(!origIdb)throw new Error('indexedDB unavailable');return origIdb.deleteDatabase.apply(origIdb,arguments);}catch(e){return makeFailIdbReq(e);}}," +
  'databases:function(){try{if(!origIdb)return Promise.resolve([]);return origIdb.databases.apply(origIdb,arguments);}catch(_){return Promise.resolve([]);}},' +
  'cmp:function(a,b){return origIdb&&origIdb.cmp?origIdb.cmp(a,b):(a<b?-1:a>b?1:0);}' +
  '};' +
  "try{Object.defineProperty(window,'indexedDB',{configurable:true,enumerable:true,get:function(){return idbProxy;}});}catch(_){}" +
  '}' +
  '}catch(_){}' +
  'try{' +
  "if(needsShim&&typeof window.BroadcastChannel==='function'){" +
  'var OrigBC=window.BroadcastChannel;' +
  'var bcMap=Object.create(null);' +
  'window.BroadcastChannel=function(name){' +
  'try{return new OrigBC(name);}catch(_){}' +
  "var key=String(name||'');" +
  'var list=bcMap[key]||(bcMap[key]=[]);' +
  'var listeners=[];' +
  'var ch={name:key,onmessage:null,onmessageerror:null,_closed:false,' +
  'postMessage:function(data){var peers=list.slice();setTimeout(function(){for(var i=0;i<peers.length;i++){if(peers[i]!==ch&&!peers[i]._closed){peers[i]._emit(data);}}},0);},' +
  'close:function(){ch._closed=true;var idx=list.indexOf(ch);if(idx>=0)list.splice(idx,1);},' +
  "addEventListener:function(t,fn){if(t==='message'&&typeof fn==='function')listeners.push(fn);}," +
  "removeEventListener:function(t,fn){if(t==='message'){listeners=listeners.filter(function(f){return f!==fn;});}}," +
  '_emit:function(data){var ev={type:\'message\',data:data,origin:\'null\',source:null,target:ch};if(typeof ch.onmessage===\'function\'){try{ch.onmessage(ev);}catch(_){}}for(var i=0;i<listeners.length;i++){try{listeners[i].call(ch,ev);}catch(_){}}}' +
  '};' +
  'list.push(ch);return ch;' +
  '};' +
  '}' +
  '}catch(_){}' +
  'try{' +
  'var memCaches=Object.create(null);' +
  'var fakeCaches={' +
  'open:function(k){var name=String(k);if(!memCaches[name]){var store=Object.create(null);memCaches[name]={match:function(r){var u=String(typeof r===\'string\'?r:(r&&r.url)||\'\');return Promise.resolve(store[u]);},put:function(r,res){var u=String(typeof r===\'string\'?r:(r&&r.url)||\'\');store[u]=res;return Promise.resolve();},delete:function(r){var u=String(typeof r===\'string\'?r:(r&&r.url)||\'\');var had=u in store;delete store[u];return Promise.resolve(had);},keys:function(){return Promise.resolve([]);},add:function(){return Promise.resolve();},addAll:function(){return Promise.resolve();}};}return Promise.resolve(memCaches[name]);},' +
  'has:function(k){return Promise.resolve(String(k) in memCaches);},' +
  'delete:function(k){var had=String(k) in memCaches;delete memCaches[String(k)];return Promise.resolve(had);},' +
  'keys:function(){return Promise.resolve(Object.keys(memCaches));},' +
  'match:function(){return Promise.resolve(undefined);}' +
  '};' +
  'var origCaches=null;try{origCaches=window.caches;}catch(_){origCaches=null;}' +
  "var wrappedCaches=(!origCaches||typeof origCaches.open!=='function')?fakeCaches:{" +
  'open:function(k){try{return Promise.resolve(origCaches.open(k)).catch(function(){return fakeCaches.open(k);});}catch(_){return fakeCaches.open(k);}},' +
  'has:function(k){try{return Promise.resolve(origCaches.has(k)).catch(function(){return fakeCaches.has(k);});}catch(_){return fakeCaches.has(k);}},' +
  'delete:function(k){try{return Promise.resolve(origCaches.delete(k)).catch(function(){return fakeCaches.delete(k);});}catch(_){return fakeCaches.delete(k);}},' +
  'keys:function(){try{return Promise.resolve(origCaches.keys()).catch(function(){return fakeCaches.keys();});}catch(_){return fakeCaches.keys();}},' +
  'match:function(r,o){try{return Promise.resolve(origCaches.match(r,o)).catch(function(){return fakeCaches.match(r,o);});}catch(_){return fakeCaches.match(r,o);}}' +
  '};' +
  "try{Object.defineProperty(window,'caches',{configurable:true,enumerable:true,get:function(){return wrappedCaches;}});}catch(_){}" +
  '}catch(_){}' +
  'try{' +
  "if(typeof CanvasRenderingContext2D!=='undefined'&&CanvasRenderingContext2D.prototype&&typeof CanvasRenderingContext2D.prototype.roundRect!=='function'){" +
  'CanvasRenderingContext2D.prototype.roundRect=function(x,y,w,h,radii){' +
  'if(w<0){x+=w;w=-w;}if(h<0){y+=h;h=-h;}' +
  'var r=0;' +
  "if(typeof radii==='number'){r=radii;}" +
  "else if(Array.isArray(radii)&&radii.length>0){var f=radii[0];r=typeof f==='number'?f:(f&&typeof f.x==='number'?f.x:0);}" +
  "else if(radii&&typeof radii==='object'&&typeof radii.x==='number'){r=radii.x;}" +
  'if(!(r>0)){this.rect(x,y,w,h);return;}' +
  'r=Math.min(r,w/2,h/2);' +
  'this.moveTo(x+r,y);' +
  'this.arcTo(x+w,y,x+w,y+h,r);' +
  'this.arcTo(x+w,y+h,x,y+h,r);' +
  'this.arcTo(x,y+h,x,y,r);' +
  'this.arcTo(x,y,x+w,y,r);' +
  'this.closePath();' +
  '};' +
  '}' +
  '}catch(_){}' +
  "window.addEventListener('pagehide',syncWindowName);" +
  "window.addEventListener('message',function(event){" +
  'try{' +
  'if(window.parent&&event.source&&event.source!==window.parent)return;' +
  'var msg=event.data;' +
  "if(!msg||typeof msg!=='object')return;" +
  "if(msg.type==='msmai-app-hydrate'){" +
  'if(msg.appId!=null)currentAppId=String(msg.appId);' +
  "if(msg.data&&typeof msg.data==='object'&&!clearedBeforeHydrate){" +
  'var ks=Object.keys(msg.data);' +
  'for(var i=0;i<ks.length;i++){' +
  'var k=ks[i];' +
  'if(!dirtyKeys[k]&&msg.data[k]!==undefined&&msg.data[k]!==null){' +
  'if(!hydratedFromName||!Object.prototype.hasOwnProperty.call(storeMap,k)){' +
  'storeMap[k]=String(msg.data[k]);' +
  '}' +
  '}' +
  '}' +
  '}' +
  'syncWindowName();' +
  "}else if(msg.type==='msmai-app-key'){" +
  "var evType=msg.eventType==='keyup'?'keyup':'keydown';" +
  "var evInit={key:String(msg.key||''),code:String(msg.code||''),keyCode:Number(msg.keyCode||0),which:Number(msg.keyCode||0),bubbles:true,cancelable:true};" +
  'var kev=new KeyboardEvent(evType,evInit);' +
  'var target=(document.activeElement&&document.activeElement!==document.body&&document.activeElement!==document.documentElement)?document.activeElement:(document.body||document.documentElement||document);' +
  "if(target&&typeof target.dispatchEvent==='function'){target.dispatchEvent(kev);}else{window.dispatchEvent(kev);}" +
  '}' +
  '}catch(_){}' +
  '});' +
  'try{' +
  'if(window.history){' +
  'var origPush=window.history.pushState;' +
  'var origReplace=window.history.replaceState;' +
  "if(typeof origPush==='function'){" +
  'window.history.pushState=function(state,title){' +
  'try{return origPush.apply(this,arguments);}' +
  'catch(_){try{return origPush.call(this,state,title);}catch(__){return undefined;}}' +
  '};' +
  '}' +
  "if(typeof origReplace==='function'){" +
  'window.history.replaceState=function(state,title){' +
  'try{return origReplace.apply(this,arguments);}' +
  'catch(_){try{return origReplace.call(this,state,title);}catch(__){return undefined;}}' +
  '};' +
  '}' +
  '}' +
  '}catch(_){}' +
  'function fireResize(){' +
  "try{window.dispatchEvent(new Event('resize'));}catch(_){}" +
  '}' +
  'function emitReady(){' +
  'fireResize();' +
  "try{if(typeof requestAnimationFrame==='function')requestAnimationFrame(fireResize);}catch(_){}" +
  'setTimeout(fireResize,80);' +
  'try{' +
  'if(window.parent&&window.parent!==window){' +
  "window.parent.postMessage({type:'msmai-app-ready',appId:currentAppId},'*');" +
  '}' +
  '}catch(_){}' +
  '}' +
  "if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',emitReady);}else{emitReady();}" +
  "window.addEventListener('load',emitReady);" +
  '})();' +
  '</script>';

function prefixUpperBound(prefix) {
  return prefix.slice(0, -1) + String.fromCharCode(prefix.charCodeAt(prefix.length - 1) + 1);
}

function getFileExt(filename) {
  const base = String(filename || '').trim().toLowerCase().split(/[\\/]/).pop() || '';
  const dotIdx = base.lastIndexOf('.');
  return dotIdx >= 0 ? base.slice(dotIdx) : '';
}

function normalizeBundlePath(rawPath) {
  if (typeof rawPath !== 'string' || !rawPath || rawPath.length > 1024) return null;
  if (rawPath.includes('#') || rawPath.includes(':')) return null;
  for (let i = 0; i < rawPath.length; i += 1) {
    const code = rawPath.charCodeAt(i);
    if (code < 32 || code === 127) return null;
  }
  let s = rawPath.replace(/\\/g, '/').replace(/\/+/g, '/');
  while (s.startsWith('/') || s.startsWith('./')) {
    s = s.startsWith('/') ? s.slice(1) : s.slice(2);
  }
  if (!s || s === '.' || s.endsWith('/')) return null;
  const parts = s.split('/');
  for (const part of parts) {
    if (!part || part === '.' || part === '..') return null;
  }
  const normalized = parts.join('/');
  if (normalized.length > 240) return null;
  return normalized;
}

function isBlockedAppExtension(relPath) {
  return BLOCKED_APP_EXTENSIONS.has(getFileExt(relPath));
}

function guessContentType(filename) {
  const ext = getFileExt(filename);
  if (ext && MIME_TYPES[ext]) {
    return MIME_TYPES[ext];
  }
  return 'application/octet-stream';
}

function base64ToUint8Array(base64) {
  const binary = atob(base64);
  const len = binary.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

function decodeBase64Chunks(parts) {
  if (parts.length === 1) {
    const clean = /\s/.test(parts[0]) ? parts[0].replace(/\s+/g, '') : parts[0];
    return base64ToUint8Array(clean);
  }

  const decoded = [];
  let totalLength = 0;
  let carry = '';

  for (let i = 0; i < parts.length; i += 1) {
    const rawPart = parts[i];
    const cleanPart = /\s/.test(rawPart) ? rawPart.replace(/\s+/g, '') : rawPart;
    const isLast = i === parts.length - 1;
    const combined = carry + cleanPart;

    if (isLast) {
      if (combined.length > 0) {
        const chunkBytes = base64ToUint8Array(combined);
        decoded.push(chunkBytes);
        totalLength += chunkBytes.byteLength;
      }
      carry = '';
    } else {
      const usableLen = combined.length - (combined.length % 4);
      carry = combined.slice(usableLen);
      if (usableLen > 0) {
        const chunkBytes = base64ToUint8Array(combined.slice(0, usableLen));
        decoded.push(chunkBytes);
        totalLength += chunkBytes.byteLength;
      }
    }
  }

  const output = new Uint8Array(totalLength);
  let offset = 0;
  for (let i = 0; i < decoded.length; i += 1) {
    output.set(decoded[i], offset);
    offset += decoded[i].byteLength;
    decoded[i] = null;
  }
  return output;
}

async function gunzipBytes(bytes) {
  const ds = new DecompressionStream('gzip');
  const stream = new Blob([bytes]).stream().pipeThrough(ds);
  const buf = await new Response(stream).arrayBuffer();
  return new Uint8Array(buf);
}

function decodeHtmlBytes(bytes) {
  if (bytes.byteLength >= 2) {
    if (bytes[0] === 0xff && bytes[1] === 0xfe) {
      return new TextDecoder('utf-16le', { fatal: false }).decode(bytes.subarray(2));
    }
    if (bytes[0] === 0xfe && bytes[1] === 0xff) {
      return new TextDecoder('utf-16be', { fatal: false }).decode(bytes.subarray(2));
    }
  }
  return new TextDecoder('utf-8', { fatal: false }).decode(bytes);
}

function injectHtmlAppBridge(htmlText) {
  let html = htmlText.startsWith('\uFEFF') ? htmlText.slice(1) : htmlText;
  if (/<script\b[^>]*data-msmai-bridge\s*=/i.test(html)) {
    return html;
  }
  html = html.replace(/<base\b([^>]*?)\bhref\s*=\s*(?:"\/"|'\/')([^>]*)>/gi, '<base$1href="./"$2>');
  const hasViewport = /<meta\b[^>]*\bname\s*=\s*(?:"viewport"|'viewport'|viewport\b)/i.test(html);
  const injection =
    (hasViewport ? '' : '<meta name="viewport" content="width=device-width, initial-scale=1.0">') +
    HTML_APP_BRIDGE_SCRIPT;

  const masked = html
    .replace(/<!--[\s\S]*?-->/g, (m) => ' '.repeat(m.length))
    .replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, (m) => ' '.repeat(m.length));

  let insertAt = 0;
  const patterns = [/<head(?:\s[^>]*)?>/i, /<html(?:\s[^>]*)?>/i, /<!doctype[^>]*>/i];
  for (const re of patterns) {
    const m = re.exec(masked);
    if (m) {
      insertAt = m.index + m[0].length;
      break;
    }
  }
  return html.slice(0, insertAt) + injection + html.slice(insertAt);
}

function notFoundResponse() {
  return new Response('Not found', {
    status: 404,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'no-store',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, HEAD, OPTIONS',
      'Cross-Origin-Resource-Policy': 'cross-origin',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}

function parseHtmlAppRequest(url) {
  if (!url.pathname.startsWith('/html-apps/')) {
    return { kind: 'not_found' };
  }

  const rest = url.pathname.slice('/html-apps/'.length);
  if (!rest) return { kind: 'not_found' };

  const slashIdx = rest.indexOf('/');
  if (slashIdx === -1) {
    let appKey = '';
    try {
      appKey = decodeURIComponent(rest);
    } catch {
      return { kind: 'not_found' };
    }
    if (!APP_KEY_RE.test(appKey)) {
      return { kind: 'not_found' };
    }
    return { kind: 'redirect', location: `/html-apps/${appKey}/${url.search}` };
  }

  let appKey = '';
  let decodedRel = '';
  try {
    appKey = decodeURIComponent(rest.slice(0, slashIdx));
    decodedRel = decodeURIComponent(rest.slice(slashIdx + 1));
  } catch {
    return { kind: 'not_found' };
  }

  if (!APP_KEY_RE.test(appKey)) {
    return { kind: 'not_found' };
  }

  let candidates = [];
  if (decodedRel === '') {
    candidates = ['index.html', 'index.htm'];
  } else if (decodedRel.endsWith('/')) {
    const dirNorm = normalizeBundlePath(decodedRel.replace(/\/+$/, ''));
    if (dirNorm) {
      candidates = [`${dirNorm}/index.html`, `${dirNorm}/index.htm`];
    }
  } else {
    const relNorm = normalizeBundlePath(decodedRel);
    if (relNorm && !isBlockedAppExtension(relNorm)) {
      candidates = [relNorm];
    }
  }

  if (candidates.length === 0) {
    return { kind: 'not_found' };
  }

  return { kind: 'file', appKey, candidates };
}

function buildHtmlAppHeaders(matchedRelPath, resolvedType, contentLength = null) {
  const ext = getFileExt(matchedRelPath);
  const isHtml = ext === '.html' || ext === '.htm';
  const isActiveNonHtml =
    !isHtml && (SANDBOXED_NON_HTML_EXTS.has(ext) || resolvedType === 'application/octet-stream');

  const headers = {
    'Content-Type': resolvedType,
    'Cache-Control': isHtml ? 'no-store, no-cache, must-revalidate' : 'public, max-age=86400',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, HEAD, OPTIONS',
    'Cross-Origin-Resource-Policy': 'cross-origin',
    'X-Content-Type-Options': 'nosniff',
  };
  if (contentLength !== null && contentLength !== undefined) {
    headers['Content-Length'] = String(contentLength);
  }
  if (isHtml) {
    headers['Pragma'] = 'no-cache';
    headers['Expires'] = '0';
    headers['Content-Security-Policy'] = SANDBOX_CSP;
  } else if (isActiveNonHtml) {
    headers['Content-Security-Policy'] = ACTIVE_NON_HTML_CSP;
  }
  return headers;
}

async function lookupHtmlAppRow(env, appKey, candidates, includeData) {
  const appPrefix = `app/${appKey}/`;
  const appUpper = prefixUpperBound(appPrefix);
  const cols = includeData ? 'name, content_type, data_base64, size' : 'name, content_type, size';

  for (const candidate of candidates) {
    const dbName = `${appPrefix}${candidate}`;
    let found = await env.DB.prepare(`SELECT ${cols} FROM uploads WHERE name = ?`)
      .bind(dbName)
      .first();
    if (!found) {
      found = await env.DB.prepare(
        `SELECT ${cols} FROM uploads WHERE name >= ? AND name < ? AND substr(name, 1, ?) = ? AND lower(name) = lower(?) LIMIT 1`
      )
        .bind(appPrefix, appUpper, appPrefix.length, appPrefix, dbName)
        .first();
    }
    if (found) {
      return {
        row: found,
        matchedRelPath: candidate,
        matchedDbName: typeof found.name === 'string' && found.name ? found.name : dbName,
      };
    }
  }
  return null;
}

async function fetchChunkedBase64Parts(env, baseDbName, count) {
  if (!Number.isInteger(count) || count <= 0 || count > MAX_CHUNK_COUNT) {
    return null;
  }
  const parts = [];
  for (let start = 0; start < count; start += CHUNK_READ_BATCH) {
    const end = Math.min(count, start + CHUNK_READ_BATCH);
    const names = [];
    for (let i = start; i < end; i += 1) {
      names.push(`${baseDbName}#chunk_${i}`);
    }
    const placeholders = names.map(() => '?').join(', ');
    const chunksRes = await env.DB.prepare(
      `SELECT name, data_base64 FROM uploads WHERE name IN (${placeholders})`
    )
      .bind(...names)
      .all();
    const chunkMap = new Map();
    for (const c of chunksRes?.results || []) {
      if (c && typeof c.name === 'string' && typeof c.data_base64 === 'string') {
        chunkMap.set(c.name, c.data_base64);
      }
    }
    for (let i = start; i < end; i += 1) {
      const part = chunkMap.get(`${baseDbName}#chunk_${i}`);
      if (typeof part !== 'string' || !part) {
        return null;
      }
      parts.push(part);
    }
  }
  return parts;
}

export async function onRequestOptions() {
  return new Response(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, HEAD, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Session-Token',
      'Cross-Origin-Resource-Policy': 'cross-origin',
      'Access-Control-Max-Age': '86400',
    },
  });
}

export async function onRequestGet(context) {
  const { request, env } = context;
  const url = new URL(request.url);
  const parsed = parseHtmlAppRequest(url);
  if (parsed.kind === 'not_found') {
    return notFoundResponse();
  }
  if (parsed.kind === 'redirect') {
    return new Response(null, {
      status: 302,
      headers: {
        Location: parsed.location,
        'Cache-Control': 'no-store',
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, HEAD, OPTIONS',
        'Cross-Origin-Resource-Policy': 'cross-origin',
        'X-Content-Type-Options': 'nosniff',
      },
    });
  }

  if (!env || !env.DB) {
    return notFoundResponse();
  }

  try {
    const found = await lookupHtmlAppRow(env, parsed.appKey, parsed.candidates, true);
    if (found && typeof found.row.data_base64 === 'string') {
      const { row, matchedRelPath, matchedDbName } = found;
      let base64Parts = null;
      let isGzipped = false;
      if (row.data_base64.startsWith('__CHUNKED_GZIP__:')) {
        const countRaw = row.data_base64.slice('__CHUNKED_GZIP__:'.length).trim();
        const count = /^\d+$/.test(countRaw) ? parseInt(countRaw, 10) : 0;
        base64Parts = await fetchChunkedBase64Parts(env, matchedDbName, count);
        isGzipped = true;
      } else if (row.data_base64.startsWith('__GZIP__:')) {
        base64Parts = [row.data_base64.slice('__GZIP__:'.length)];
        isGzipped = true;
      } else if (row.data_base64.startsWith('__CHUNKED__:')) {
        const countRaw = row.data_base64.slice('__CHUNKED__:'.length).trim();
        const count = /^\d+$/.test(countRaw) ? parseInt(countRaw, 10) : 0;
        base64Parts = await fetchChunkedBase64Parts(env, matchedDbName, count);
      } else {
        base64Parts = [row.data_base64];
      }

      if (base64Parts) {
        let bodyBytes = decodeBase64Chunks(base64Parts);
        if (isGzipped) {
          bodyBytes = await gunzipBytes(bodyBytes);
        }
        const resolvedType = guessContentType(matchedRelPath);
        const isHtml = /\.html?$/i.test(matchedRelPath);

        if (isHtml) {
          const htmlText = decodeHtmlBytes(bodyBytes);
          const injected = injectHtmlAppBridge(htmlText);
          bodyBytes = new TextEncoder().encode(injected);
        }

        const headers = buildHtmlAppHeaders(matchedRelPath, resolvedType, bodyBytes.byteLength);
        return new Response(bodyBytes, { status: 200, headers });
      }
    }

    if (isS3Configured(env)) {
      const appPrefix = `app/${parsed.appKey}/`;
      for (const candidate of parsed.candidates) {
        const s3Res = await s3GetObject(env, `${appPrefix}${candidate}`);
        if (s3Res.ok) {
          let bodyBytes = s3Res.bytes;
          const resolvedType = guessContentType(candidate);
          const isHtml = /\.html?$/i.test(candidate);
          if (isHtml) {
            const htmlText = decodeHtmlBytes(bodyBytes);
            bodyBytes = new TextEncoder().encode(injectHtmlAppBridge(htmlText));
          }
          const headers = buildHtmlAppHeaders(candidate, resolvedType, bodyBytes.byteLength);
          return new Response(bodyBytes, { status: 200, headers });
        }
      }
    }

    return notFoundResponse();
  } catch {
    return notFoundResponse();
  }
}

export async function onRequestHead(context) {
  const { request, env } = context;
  const url = new URL(request.url);
  const parsed = parseHtmlAppRequest(url);
  if (parsed.kind === 'not_found') {
    return new Response(null, { status: 404, headers: notFoundResponse().headers });
  }
  if (parsed.kind === 'redirect') {
    return new Response(null, {
      status: 302,
      headers: {
        Location: parsed.location,
        'Cache-Control': 'no-store',
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, HEAD, OPTIONS',
        'Cross-Origin-Resource-Policy': 'cross-origin',
        'X-Content-Type-Options': 'nosniff',
      },
    });
  }

  if (!env || !env.DB) {
    return new Response(null, { status: 404, headers: notFoundResponse().headers });
  }

  try {
    const found = await lookupHtmlAppRow(env, parsed.appKey, parsed.candidates, false);
    if (found) {
      const { row, matchedRelPath } = found;
      const resolvedType = guessContentType(matchedRelPath);
      const isHtml = /\.html?$/i.test(matchedRelPath);
      const contentLength = !isHtml && typeof row.size === 'number' ? row.size : null;
      const headers = buildHtmlAppHeaders(matchedRelPath, resolvedType, contentLength);
      return new Response(null, { status: 200, headers });
    }
    if (isS3Configured(env)) {
      const appPrefix = `app/${parsed.appKey}/`;
      for (const candidate of parsed.candidates) {
        const s3Res = await s3HeadObject(env, `${appPrefix}${candidate}`);
        if (s3Res.ok) {
          const resolvedType = guessContentType(candidate);
          const isHtml = /\.html?$/i.test(candidate);
          const contentLength = !isHtml && typeof s3Res.contentLength === 'number' ? s3Res.contentLength : null;
          const headers = buildHtmlAppHeaders(candidate, resolvedType, contentLength);
          return new Response(null, { status: 200, headers });
        }
      }
    }
    return new Response(null, { status: 404, headers: notFoundResponse().headers });
  } catch {
    return new Response(null, { status: 404, headers: notFoundResponse().headers });
  }
}
