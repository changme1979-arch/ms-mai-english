import base64
import copy
import hashlib
import hmac
import http.client
import html as html_lib
import ipaddress
import json
import math
import mimetypes
import os
import posixpath
import random
import re
import secrets
import shutil
import socket
import sqlite3
import ssl
import tempfile
import threading
import time
import unicodedata
import urllib.error
import urllib.request
from datetime import datetime, timedelta, timezone
from email.parser import BytesParser
from email.policy import default as email_policy
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, quote, unquote, urljoin, urlparse

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_DIR = os.path.join(BASE_DIR, "data")
DB_FILE = os.path.join(DATA_DIR, "db.json")
UPLOADS_DIR = os.path.join(BASE_DIR, "uploads")
APPS_UPLOADS_DIR = os.path.join(UPLOADS_DIR, "apps")
PORT = int(os.environ.get("PORT", "8080"))

DB_LOCK = threading.RLock()
VISITS_LOCK = threading.RLock()
_VISITS_DB_READY_PATHS = set()
SESSIONS = {}
SOCIAL_CLAIM_TOKENS = {}

ANALYTICS_BOT_UA_RE = re.compile(
    r"googlebot|bingbot|yandexbot|baiduspider|duckduckbot|slurp|facebookexternalhit|semrush|ahrefs|mj12bot|bytespider|gptbot|claudebot|curl/|wget/|python-requests",
    re.IGNORECASE,
)
ANALYTICS_DEDUPE_MS = 15 * 1000
ANALYTICS_ONLINE_WINDOW_MS = 5 * 60 * 1000
ANALYTICS_RETENTION_MS = 90 * 24 * 60 * 60 * 1000
ANALYTICS_MAX_BODY_BYTES = 16384
ANALYTICS_VN_TZ = timezone(timedelta(hours=7))
ANALYTICS_PAGE_LABELS = {
    "/": "Trang chủ",
    "/tai-lieu": "Tự học · Kho Trò chơi",
    "/tai-lieu.html": "Tự học · Kho Trò chơi",
    "/lop-hoc": "Cổng lớp học",
    "/lop-hoc/": "Cổng lớp học",
    "/khoa-hoc": "Khóa học",
    "/khoa-hoc.html": "Khóa học",
    "/tu-hoc": "Tài liệu (PDF · Word · Ảnh)",
    "/tu-hoc.html": "Tài liệu (PDF · Word · Ảnh)",
    "/kham-pha": "Khám phá",
    "/kham-pha.html": "Khám phá",
    "/bo-suu-tap": "Bộ sưu tập ưa thích",
    "/bo-suu-tap.html": "Bộ sưu tập ưa thích",
}

SESSION_TTL_SEC = 14 * 24 * 60 * 60  # 14 days
CLAIM_TOKEN_TTL_SEC = 15 * 60  # 15 minutes
PENDING_CLAIM_TOKEN_TTL_SEC = 30 * 60  # 30 minutes
MAX_POST_BODY_BYTES = 25 * 1024 * 1024  # 25 MB
MAX_AVATAR_BYTES = 5 * 1024 * 1024
MAX_UPLOAD_BYTES = 15 * 1024 * 1024
MAX_HTML_APP_FILE_BYTES = 10 * 1024 * 1024
MAX_HTML_APP_BATCH_BYTES = 20 * 1024 * 1024
MAX_COURSE_PROGRESS_COURSES = 200
MAX_COURSE_PROGRESS_ITEMS = 500
MAX_OCR_IMAGES = 10
MAX_OCR_IMAGE_BYTES = 5 * 1024 * 1024
MAX_EXAM_REMINDERS = 200
MAX_LOGIN_REMINDERS = 100
PBKDF2_ITERATIONS = 100000
ADMIN_TEACHER_EMAIL = "huynhmai.edu@gmail.com"
JOIN_CODE_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"

GEMINI_OCR_PROMPT = (
    "You are an accurate OCR engine for Vietnamese and English THPT English exam papers. "
    "Transcribe ALL text from the attached exam image(s) verbatim in reading order. "
    'Preserve reading passages (e.g., "Read the following passage...", "PASSAGE 1"), '
    'question numbering ("Question 1:", "Câu 1:"), answer options ("A.", "B.", "C.", "D."), '
    'fill-in-the-blank underscores ("_____"), and any trailing answer key tables ("ĐÁP ÁN"). '
    "If an entire option label/choice is clearly circled or highlighted as an answer key "
    '(do not mark short phonetic underlines inside words), prefix it with "*". '
    "Output ONLY the extracted plain text without markdown code fences or extra commentary."
)

APP_KEY_RE = re.compile(r"^[a-zA-Z0-9_-]{4,100}\Z")
FORBIDDEN_KEYS = {
    "__proto__",
    "constructor",
    "prototype",
    "toString",
    "valueOf",
    "hasOwnProperty",
}
ALLOWED_AVATAR_EXTS = {".jpg", ".jpeg", ".png", ".webp"}
HTML_APP_SANDBOX_CSP = (
    "sandbox allow-scripts allow-forms allow-modals allow-popups allow-popups-to-escape-sandbox allow-downloads allow-presentation allow-pointer-lock"
)
PAGE_CSP = (
    "default-src 'self'; "
    "script-src 'self' 'unsafe-inline' https://accounts.google.com https://static.cloudflareinsights.com https://unpkg.com https://cdn.jsdelivr.net; "
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://accounts.google.com; "
    "font-src 'self' https://fonts.gstatic.com data:; "
    "img-src 'self' data: blob: https:; "
    "media-src 'self' data: blob: https:; "
    "connect-src 'self' blob: https://accounts.google.com https://oauth2.googleapis.com https://www.googleapis.com https://cloudflareinsights.com https://cdn.jsdelivr.net; "
    "worker-src 'self' blob:; "
    "frame-src 'self' blob: https:; "
    "frame-ancestors 'none'; "
    "object-src 'none'; "
    "base-uri 'self'; "
    "form-action 'self'"
)
HTML_DOCS_CSP = (
    "default-src 'self' 'unsafe-inline' 'unsafe-eval' data: blob: https:; "
    "frame-ancestors 'self'; "
    "object-src 'none'; "
    "base-uri 'self'"
)
ATTACHMENT_SANDBOX_CSP = "default-src 'none'; sandbox"
ATTACHMENT_EXTS = {".svg", ".xml", ".xhtml", ".xht", ".mhtml", ".mht", ".swf"}

ALLOWED_UPLOAD_EXTENSIONS = {
    ".pdf",
    ".doc",
    ".docx",
    ".ppt",
    ".pptx",
    ".xls",
    ".xlsx",
    ".rtf",
    ".odt",
    ".ods",
    ".odp",
    ".txt",
    ".md",
    ".csv",
    ".json",
    ".vtt",
    ".srt",
    ".html",
    ".htm",
    ".png",
    ".jpg",
    ".jpeg",
    ".webp",
    ".gif",
    ".bmp",
    ".ico",
    ".avif",
    ".svg",
    ".mp3",
    ".wav",
    ".ogg",
    ".opus",
    ".flac",
    ".m4a",
    ".aac",
    ".mp4",
    ".webm",
    ".mov",
    ".zip",
    ".rar",
    ".7z",
    ".woff",
    ".woff2",
    ".ttf",
    ".otf",
}

BLOCKED_APP_EXTENSIONS = {
    ".exe",
    ".dll",
    ".bat",
    ".cmd",
    ".ps1",
    ".sh",
    ".msi",
    ".vbs",
    ".php",
    ".phtml",
    ".jsp",
    ".jspx",
    ".asp",
    ".aspx",
    ".py",
    ".rb",
    ".pl",
    ".jar",
    ".com",
    ".scr",
    ".xhtml",
    ".xht",
    ".hta",
    ".cpl",
    ".reg",
    ".wsf",
    ".wsh",
    ".lnk",
    ".swf",
}

MIME_TYPES = {
    ".html": "text/html; charset=utf-8",
    ".htm": "text/html; charset=utf-8",
    ".js": "application/javascript; charset=utf-8",
    ".mjs": "application/javascript; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".map": "application/json; charset=utf-8",
    ".svg": "image/svg+xml; charset=utf-8",
    ".txt": "text/plain; charset=utf-8",
    ".md": "text/markdown; charset=utf-8",
    ".csv": "text/csv; charset=utf-8",
    ".xml": "application/xml; charset=utf-8",
    ".vtt": "text/vtt; charset=utf-8",
    ".srt": "text/plain; charset=utf-8",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".webp": "image/webp",
    ".gif": "image/gif",
    ".ico": "image/x-icon",
    ".bmp": "image/bmp",
    ".avif": "image/avif",
    ".mp3": "audio/mpeg",
    ".wav": "audio/wav",
    ".ogg": "audio/ogg",
    ".opus": "audio/ogg",
    ".flac": "audio/flac",
    ".m4a": "audio/mp4",
    ".aac": "audio/aac",
    ".mp4": "video/mp4",
    ".webm": "video/webm",
    ".mov": "video/quicktime",
    ".woff": "font/woff",
    ".woff2": "font/woff2",
    ".ttf": "font/ttf",
    ".otf": "font/otf",
    ".eot": "application/vnd.ms-fontobject",
    ".wasm": "application/wasm",
    ".webmanifest": "application/manifest+json; charset=utf-8",
    ".gltf": "model/gltf+json; charset=utf-8",
    ".glb": "model/gltf-binary",
    ".docx": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ".doc": "application/msword",
    ".xlsx": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    ".xls": "application/vnd.ms-excel",
    ".pptx": "application/vnd.openxmlformats-officedocument.presentationml.presentation",
    ".ppt": "application/vnd.ms-powerpoint",
    ".pdf": "application/pdf",
    ".rtf": "application/rtf",
    ".odt": "application/vnd.oasis.opendocument.text",
    ".ods": "application/vnd.oasis.opendocument.spreadsheet",
    ".odp": "application/vnd.oasis.opendocument.presentation",
    ".zip": "application/zip",
    ".rar": "application/vnd.rar",
    ".7z": "application/x-7z-compressed",
}

ALLOWED_STATIC_DIRS = {"assets", "css", "js", "html-docs", "lop-hoc"}
ALLOWED_STATIC_ROOT_FILES = {
    "index.html",
    "404.html",
    "favicon.ico",
    "robots.txt",
    "sitemap.xml",
    "manifest.json",
    "tai-lieu.html",
    "bo-suu-tap.html",
    "kham-pha.html",
    "khoa-hoc.html",
    "tu-hoc.html",
}
CLEAN_HTML_ROUTES = {
    "/tai-lieu": "/tai-lieu.html",
    "/bo-suu-tap": "/bo-suu-tap.html",
    "/kham-pha": "/kham-pha.html",
    "/khoa-hoc": "/khoa-hoc.html",
    "/tu-hoc": "/tu-hoc.html",
}

HTML_APP_BRIDGE_SCRIPT = (
    '<script data-msmai-bridge="1">'
    "(function(){"
    "'use strict';"
    "var PREFIX='__MSMAI_APP__:';"
    "var currentAppId='';"
    "var storeMap=Object.create(null);"
    "var hydratedFromName=false;"
    "var dirtyKeys=Object.create(null);"
    "var clearedBeforeHydrate=false;"
    "var inRunnerIframe=false;"
    "try{inRunnerIframe=Boolean(window.parent&&window.parent!==window);}catch(_){inRunnerIframe=true;}"
    "try{"
    "var rawName=String(window.name||'');"
    "if(rawName.indexOf(PREFIX)===0){"
    "var rawJson=rawName.slice(PREFIX.length);"
    "var parsed=JSON.parse(rawJson);"
    "if(parsed&&typeof parsed==='object'){"
    "if(parsed.appId!=null)currentAppId=String(parsed.appId);"
    "if(parsed.storage&&typeof parsed.storage==='object'){"
    "hydratedFromName=true;"
    "var ks=Object.keys(parsed.storage);"
    "for(var i=0;i<ks.length;i++){"
    "var k=ks[i];"
    "if(parsed.storage[k]!==undefined&&parsed.storage[k]!==null){"
    "storeMap[k]=String(parsed.storage[k]);"
    "}"
    "}"
    "}"
    "}"
    "}"
    "}catch(_){try{window.name='';}catch(__){}}"
    "var needsShim=false;"
    "try{"
    "var t='__t';"
    "window.localStorage.setItem(t,t);"
    "window.localStorage.removeItem(t);"
    "}catch(e){needsShim=true;}"
    "function snapshotStore(){"
    "var out={};"
    "var ks=Object.keys(storeMap);"
    "for(var i=0;i<ks.length;i++){"
    "Object.defineProperty(out,ks[i],{value:String(storeMap[ks[i]]),enumerable:true,configurable:true,writable:true});"
    "}"
    "return out;"
    "}"
    "function syncWindowName(){"
    "try{"
    "if(inRunnerIframe){"
    "window.name=PREFIX+JSON.stringify({appId:currentAppId,storage:snapshotStore()});"
    "}"
    "}catch(_){}"
    "}"
    "syncWindowName();"
    "function emitSync(){"
    "syncWindowName();"
    "try{"
    "if(window.parent&&window.parent!==window){"
    "window.parent.postMessage({type:'msmai-app-storage-sync',appId:currentAppId,data:snapshotStore()},'*');"
    "}"
    "}catch(_){}"
    "}"
    "function makeStorageProxy(backingMap,syncOnWrite){"
    "var RESERVED={getItem:1,setItem:1,removeItem:1,clear:1,key:1,length:1};"
    "var api={"
    "getItem:function(key){var k=String(key);return Object.prototype.hasOwnProperty.call(backingMap,k)?backingMap[k]:null;},"
    "setItem:function(key,val){var k=String(key);backingMap[k]=String(val);if(syncOnWrite){dirtyKeys[k]=true;emitSync();}},"
    "removeItem:function(key){var k=String(key);if(Object.prototype.hasOwnProperty.call(backingMap,k))delete backingMap[k];if(syncOnWrite){dirtyKeys[k]=true;emitSync();}},"
    "clear:function(){var ks=Object.keys(backingMap);for(var i=0;i<ks.length;i++)delete backingMap[ks[i]];if(syncOnWrite){clearedBeforeHydrate=true;emitSync();}},"
    "key:function(index){var idx=Number(index);if(!(idx>=0))return null;var ks=Object.keys(backingMap);return idx<ks.length?ks[idx]:null;}"
    "};"
    "return new Proxy({},{"
    "get:function(t,prop){"
    "if(prop===Symbol.toStringTag)return'Storage';"
    "if(typeof prop==='symbol')return Reflect.get(t,prop);"
    "if(prop==='length')return Object.keys(backingMap).length;"
    "if(Object.prototype.hasOwnProperty.call(api,prop))return api[prop];"
    "if(Object.prototype.hasOwnProperty.call(backingMap,prop))return backingMap[prop];"
    "if(prop in t)return t[prop];"
    "return undefined;"
    "},"
    "set:function(t,prop,val){"
    "if(typeof prop==='symbol'||Object.prototype.hasOwnProperty.call(RESERVED,prop))return true;"
    "api.setItem(prop,val);"
    "return true;"
    "},"
    "deleteProperty:function(t,prop){"
    "if(typeof prop==='symbol'||Object.prototype.hasOwnProperty.call(RESERVED,prop))return true;"
    "if(Object.prototype.hasOwnProperty.call(backingMap,prop))api.removeItem(prop);"
    "return true;"
    "},"
    "has:function(t,prop){"
    "if(typeof prop==='symbol')return prop in t;"
    "return Object.prototype.hasOwnProperty.call(backingMap,prop)||prop in api||prop in t;"
    "},"
    "ownKeys:function(){return Object.keys(backingMap);},"
    "getOwnPropertyDescriptor:function(t,prop){"
    "if(typeof prop==='string'&&Object.prototype.hasOwnProperty.call(backingMap,prop)){"
    "return{enumerable:true,configurable:true,writable:true,value:backingMap[prop]};"
    "}"
    "return undefined;"
    "}"
    "});"
    "}"
    "if(inRunnerIframe||needsShim){"
    "var localShim=makeStorageProxy(storeMap,true);"
    "var sessionShim=makeStorageProxy(Object.create(null),false);"
    "var defWinProp=function(name,val){"
    "try{Object.defineProperty(window,name,{configurable:true,enumerable:true,get:function(){return val;}});}catch(_){}"
    "try{if(window[name]===val)return;}catch(_){}"
    "try{if(typeof Window!=='undefined'&&Window.prototype){Object.defineProperty(Window.prototype,name,{configurable:true,enumerable:true,get:function(){return val;}});}}catch(_){}"
    "};"
    "defWinProp('localStorage',localShim);"
    "defWinProp('sessionStorage',sessionShim);"
    "}"
    "var cookieNeedsShim=false;"
    "try{void document.cookie;}catch(_){cookieNeedsShim=true;}"
    "if(cookieNeedsShim){"
    "var cookieJar=Object.create(null);"
    "var cookieDesc={"
    "configurable:true,enumerable:true,"
    "get:function(){var out=[];var ks=Object.keys(cookieJar);for(var i=0;i<ks.length;i++){out.push(ks[i]+'='+cookieJar[ks[i]]);}return out.join('; ');},"
    "set:function(raw){"
    "var s=String(raw||'');var parts=s.split(';');var kv=parts[0]||'';var eq=kv.indexOf('=');"
    "if(eq<=0)return;"
    "var cname=kv.slice(0,eq).trim();var cval=kv.slice(eq+1).trim();"
    "if(!cname)return;"
    "var expired=false;"
    "for(var i=1;i<parts.length;i++){"
    "var attr=parts[i].trim().toLowerCase();"
    "if(attr.indexOf('max-age=')===0){var ma=parseFloat(attr.slice(8));if(!isNaN(ma)&&ma<=0)expired=true;}"
    "else if(attr.indexOf('expires=')===0){var dt=Date.parse(parts[i].trim().slice(8));if(!isNaN(dt)&&dt<=Date.now())expired=true;}"
    "}"
    "if(expired){delete cookieJar[cname];}else{cookieJar[cname]=cval;}"
    "}"
    "};"
    "try{Object.defineProperty(document,'cookie',cookieDesc);}catch(_){}"
    "try{void document.cookie;}catch(_){try{if(typeof Document!=='undefined'&&Document.prototype){Object.defineProperty(Document.prototype,'cookie',cookieDesc);}}catch(__){}}"
    "}"
    "try{"
    "var makeFailIdbReq=function(err){"
    "var listeners={};"
    "var req={result:undefined,error:err,source:null,transaction:null,readyState:'done',onupgradeneeded:null,onsuccess:null,onerror:null,onblocked:null,"
    "addEventListener:function(t,fn){(listeners[t]=listeners[t]||[]).push(fn);},"
    "removeEventListener:function(t,fn){var a=listeners[t];if(a){listeners[t]=a.filter(function(f){return f!==fn;});}},"
    "dispatchEvent:function(){return true;}};"
    "setTimeout(function(){"
    "var ev={type:'error',target:req,currentTarget:req,preventDefault:function(){},stopPropagation:function(){}};"
    "if(typeof req.onerror==='function'){try{req.onerror(ev);}catch(_){}}"
    "var a=listeners.error||[];for(var i=0;i<a.length;i++){try{a[i].call(req,ev);}catch(_){}}"
    "},0);"
    "return req;"
    "};"
    "var origIdb=null;var idbReadThrew=false;"
    "try{origIdb=window.indexedDB;}catch(_){idbReadThrew=true;}"
    "if(idbReadThrew||needsShim||(origIdb&&typeof origIdb.open==='function')){"
    "var idbProxy={"
    "open:function(){try{if(!origIdb)throw new Error('indexedDB unavailable');return origIdb.open.apply(origIdb,arguments);}catch(e){return makeFailIdbReq(e);}},"
    "deleteDatabase:function(){try{if(!origIdb)throw new Error('indexedDB unavailable');return origIdb.deleteDatabase.apply(origIdb,arguments);}catch(e){return makeFailIdbReq(e);}},"
    "databases:function(){try{if(!origIdb)return Promise.resolve([]);return origIdb.databases.apply(origIdb,arguments);}catch(_){return Promise.resolve([]);}},"
    "cmp:function(a,b){return origIdb&&origIdb.cmp?origIdb.cmp(a,b):(a<b?-1:a>b?1:0);}"
    "};"
    "try{Object.defineProperty(window,'indexedDB',{configurable:true,enumerable:true,get:function(){return idbProxy;}});}catch(_){}"
    "}"
    "}catch(_){}"
    "try{"
    "if(needsShim&&typeof window.BroadcastChannel==='function'){"
    "var OrigBC=window.BroadcastChannel;"
    "var bcMap=Object.create(null);"
    "window.BroadcastChannel=function(name){"
    "try{return new OrigBC(name);}catch(_){}"
    "var key=String(name||'');"
    "var list=bcMap[key]||(bcMap[key]=[]);"
    "var listeners=[];"
    "var ch={name:key,onmessage:null,onmessageerror:null,_closed:false,"
    "postMessage:function(data){var peers=list.slice();setTimeout(function(){for(var i=0;i<peers.length;i++){if(peers[i]!==ch&&!peers[i]._closed){peers[i]._emit(data);}}},0);},"
    "close:function(){ch._closed=true;var idx=list.indexOf(ch);if(idx>=0)list.splice(idx,1);},"
    "addEventListener:function(t,fn){if(t==='message'&&typeof fn==='function')listeners.push(fn);},"
    "removeEventListener:function(t,fn){if(t==='message'){listeners=listeners.filter(function(f){return f!==fn;});}},"
    "_emit:function(data){var ev={type:'message',data:data,origin:'null',source:null,target:ch};if(typeof ch.onmessage==='function'){try{ch.onmessage(ev);}catch(_){}}for(var i=0;i<listeners.length;i++){try{listeners[i].call(ch,ev);}catch(_){}}}"
    "};"
    "list.push(ch);return ch;"
    "};"
    "}"
    "}catch(_){}"
    "try{"
    "var memCaches=Object.create(null);"
    "var fakeCaches={"
    "open:function(k){var name=String(k);if(!memCaches[name]){var store=Object.create(null);memCaches[name]={match:function(r){var u=String(typeof r==='string'?r:(r&&r.url)||'');return Promise.resolve(store[u]);},put:function(r,res){var u=String(typeof r==='string'?r:(r&&r.url)||'');store[u]=res;return Promise.resolve();},delete:function(r){var u=String(typeof r==='string'?r:(r&&r.url)||'');var had=u in store;delete store[u];return Promise.resolve(had);},keys:function(){return Promise.resolve([]);},add:function(){return Promise.resolve();},addAll:function(){return Promise.resolve();}};}return Promise.resolve(memCaches[name]);},"
    "has:function(k){return Promise.resolve(String(k) in memCaches);},"
    "delete:function(k){var had=String(k) in memCaches;delete memCaches[String(k)];return Promise.resolve(had);},"
    "keys:function(){return Promise.resolve(Object.keys(memCaches));},"
    "match:function(){return Promise.resolve(undefined);}"
    "};"
    "var origCaches=null;try{origCaches=window.caches;}catch(_){origCaches=null;}"
    "var wrappedCaches=(!origCaches||typeof origCaches.open!=='function')?fakeCaches:{"
    "open:function(k){try{return Promise.resolve(origCaches.open(k)).catch(function(){return fakeCaches.open(k);});}catch(_){return fakeCaches.open(k);}},"
    "has:function(k){try{return Promise.resolve(origCaches.has(k)).catch(function(){return fakeCaches.has(k);});}catch(_){return fakeCaches.has(k);}},"
    "delete:function(k){try{return Promise.resolve(origCaches.delete(k)).catch(function(){return fakeCaches.delete(k);});}catch(_){return fakeCaches.delete(k);}},"
    "keys:function(){try{return Promise.resolve(origCaches.keys()).catch(function(){return fakeCaches.keys();});}catch(_){return fakeCaches.keys();}},"
    "match:function(r,o){try{return Promise.resolve(origCaches.match(r,o)).catch(function(){return fakeCaches.match(r,o);});}catch(_){return fakeCaches.match(r,o);}}"
    "};"
    "try{Object.defineProperty(window,'caches',{configurable:true,enumerable:true,get:function(){return wrappedCaches;}});}catch(_){}"
    "}catch(_){}"
    "try{"
    "if(typeof CanvasRenderingContext2D!=='undefined'&&CanvasRenderingContext2D.prototype&&typeof CanvasRenderingContext2D.prototype.roundRect!=='function'){"
    "CanvasRenderingContext2D.prototype.roundRect=function(x,y,w,h,radii){"
    "if(w<0){x+=w;w=-w;}if(h<0){y+=h;h=-h;}"
    "var r=0;"
    "if(typeof radii==='number'){r=radii;}"
    "else if(Array.isArray(radii)&&radii.length>0){var f=radii[0];r=typeof f==='number'?f:(f&&typeof f.x==='number'?f.x:0);}"
    "else if(radii&&typeof radii==='object'&&typeof radii.x==='number'){r=radii.x;}"
    "if(!(r>0)){this.rect(x,y,w,h);return;}"
    "r=Math.min(r,w/2,h/2);"
    "this.moveTo(x+r,y);"
    "this.arcTo(x+w,y,x+w,y+h,r);"
    "this.arcTo(x+w,y+h,x,y+h,r);"
    "this.arcTo(x,y+h,x,y,r);"
    "this.arcTo(x,y,x+w,y,r);"
    "this.closePath();"
    "};"
    "}"
    "}catch(_){}"
    "window.addEventListener('pagehide',syncWindowName);"
    "window.addEventListener('message',function(event){"
    "try{"
    "if(window.parent&&event.source&&event.source!==window.parent)return;"
    "var msg=event.data;"
    "if(!msg||typeof msg!=='object')return;"
    "if(msg.type==='msmai-app-hydrate'){"
    "if(msg.appId!=null)currentAppId=String(msg.appId);"
    "if(msg.data&&typeof msg.data==='object'&&!clearedBeforeHydrate){"
    "var ks=Object.keys(msg.data);"
    "for(var i=0;i<ks.length;i++){"
    "var k=ks[i];"
    "if(!dirtyKeys[k]&&msg.data[k]!==undefined&&msg.data[k]!==null){"
    "if(!hydratedFromName||!Object.prototype.hasOwnProperty.call(storeMap,k)){"
    "storeMap[k]=String(msg.data[k]);"
    "}"
    "}"
    "}"
    "}"
    "syncWindowName();"
    "}else if(msg.type==='msmai-app-key'){"
    "var evType=msg.eventType==='keyup'?'keyup':'keydown';"
    "var evInit={key:String(msg.key||''),code:String(msg.code||''),keyCode:Number(msg.keyCode||0),which:Number(msg.keyCode||0),bubbles:true,cancelable:true};"
    "var kev=new KeyboardEvent(evType,evInit);"
    "var target=(document.activeElement&&document.activeElement!==document.body&&document.activeElement!==document.documentElement)?document.activeElement:(document.body||document.documentElement||document);"
    "if(target&&typeof target.dispatchEvent==='function'){target.dispatchEvent(kev);}else{window.dispatchEvent(kev);}"
    "}"
    "}catch(_){}"
    "});"
    "try{"
    "if(window.history){"
    "var origPush=window.history.pushState;"
    "var origReplace=window.history.replaceState;"
    "if(typeof origPush==='function'){"
    "window.history.pushState=function(state,title){"
    "try{return origPush.apply(this,arguments);}"
    "catch(_){try{return origPush.call(this,state,title);}catch(__){return undefined;}}"
    "};"
    "}"
    "if(typeof origReplace==='function'){"
    "window.history.replaceState=function(state,title){"
    "try{return origReplace.apply(this,arguments);}"
    "catch(_){try{return origReplace.call(this,state,title);}catch(__){return undefined;}}"
    "};"
    "}"
    "}"
    "}catch(_){}"
    "function fireResize(){"
    "try{window.dispatchEvent(new Event('resize'));}catch(_){}"
    "}"
    "function emitReady(){"
    "fireResize();"
    "try{if(typeof requestAnimationFrame==='function')requestAnimationFrame(fireResize);}catch(_){}"
    "setTimeout(fireResize,80);"
    "try{"
    "if(window.parent&&window.parent!==window){"
    "window.parent.postMessage({type:'msmai-app-ready',appId:currentAppId},'*');"
    "}"
    "}catch(_){}"
    "}"
    "if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',emitReady);}else{emitReady();}"
    "window.addEventListener('load',emitReady);"
    "})();"
    "</script>"
)


def ensure_dirs():
    os.makedirs(DATA_DIR, exist_ok=True)
    os.makedirs(UPLOADS_DIR, exist_ok=True)
    os.makedirs(APPS_UPLOADS_DIR, exist_ok=True)


def round_half_up_1(val: float) -> float:
    return math.floor(float(val) * 10.0 + 0.5 + 1e-12) / 10.0


def round_half_up_int(val: float) -> int:
    return int(math.floor(float(val) + 0.5 + 1e-12))


def hash_password_pbkdf2(password: str, iterations: int = PBKDF2_ITERATIONS) -> str:
    salt = secrets.token_bytes(16)
    dk = hashlib.pbkdf2_hmac("sha256", str(password).encode("utf-8"), salt, iterations, dklen=32)
    return f"pbkdf2_sha256${iterations}${salt.hex()}${dk.hex()}"


def verify_password(candidate: str, stored: str) -> bool:
    cand = str(candidate or "")
    ref = str(stored or "")
    if not cand or not ref:
        return False
    if ref.startswith("pbkdf2_sha256$"):
        parts = ref.split("$")
        if len(parts) != 4:
            return False
        try:
            iterations = int(parts[1])
            if iterations < 10000 or iterations > 500000:
                return False
            salt = bytes.fromhex(parts[2])
            expected = bytes.fromhex(parts[3])
        except ValueError:
            return False
        if len(expected) != 32:
            return False
        dk = hashlib.pbkdf2_hmac("sha256", cand.encode("utf-8"), salt, iterations, dklen=32)
        return hmac.compare_digest(dk, expected)
    cand_hash = hashlib.sha256(cand.encode("utf-8")).digest()
    ref_hash = hashlib.sha256(ref.encode("utf-8")).digest()
    return hmac.compare_digest(cand_hash, ref_hash)


def constant_time_equal_strings(a: str, b: str) -> bool:
    hash_a = hashlib.sha256(str(a if a is not None else "").encode("utf-8")).digest()
    hash_b = hashlib.sha256(str(b if b is not None else "").encode("utf-8")).digest()
    return hmac.compare_digest(hash_a, hash_b)


def sanitize_avatar_url(raw) -> str | None:
    val = str(raw or "").strip()
    if not val:
        return ""
    if len(val) > 2048 or re.search(r"[\s\x00-\x1f\x7f]", val):
        return None
    if val.startswith("https://") or val.startswith("/uploads/"):
        return val
    return None


def get_file_ext(filename: str) -> str:
    base = posixpath.basename(str(filename or "").replace("\\", "/").strip().lower())
    dot_idx = base.rfind(".")
    return base[dot_idx:] if dot_idx >= 0 else ""


def sanitize_filename(name: str) -> str:
    base = os.path.basename(str(name or "file").replace("\\", "/"))
    cleaned = re.sub(r"[^a-zA-Z0-9._-]", "_", base)
    cleaned = re.sub(r"\.{2,}", ".", cleaned).lstrip(".").rstrip(".")
    if len(cleaned) > 140:
        ext = get_file_ext(cleaned)
        stem = cleaned[: len(cleaned) - len(ext)] if ext else cleaned
        cleaned = stem[: max(1, 140 - len(ext))] + ext
    return cleaned or f"upload_{int(time.time() * 1000)}.bin"


def safe_disposition_filename(file_name: str) -> str:
    return re.sub(r'["\\\r\n]', "_", str(file_name or "download"))[:180]


def is_valid_app_key(app_key) -> bool:
    if not isinstance(app_key, str):
        return False
    return bool(APP_KEY_RE.fullmatch(app_key))


PUBLIC_HTML_ALLOWED_TONES = {"crimson", "cobalt", "emerald"}
PUBLIC_HTML_ALLOWED_COVERS = {
    "/assets/cover-speak-english.webp",
    "/assets/cover-french.webp",
    "/assets/cover-cambridge-cefr.webp",
    "/assets/cover-deutsch.webp",
    "/assets/cover-ielts.webp",
    "/assets/cover-toeic.webp",
    "/assets/cover-global-success.webp",
    "/assets/cover-students-class.webp",
    "/assets/card-html-game.svg",
    "/assets/card-sky-emerald-pattern.svg",
    "/assets/card-gold-orange-pattern.svg",
    "/assets/card-pink-plum-pattern.svg",
    "/assets/card-vocab-flashcard.svg",
    "/assets/card-grammar-notebook.svg",
    "/assets/card-listening-audio.svg",
    "/assets/card-exam-reading.svg",
}
PUBLIC_HTML_UPLOAD_COVER_RE = re.compile(r"^/uploads/[A-Za-z0-9._-]+\.(?:png|jpe?g|webp|gif)$", re.IGNORECASE)
PUBLIC_HTML_CATEGORY_ID_RE = re.compile(r"^[a-z0-9][a-z0-9_-]{0,47}$")
PUBLIC_HTML_RESERVED_CATEGORIES = {"all", "soon"}
DEFAULT_PUBLIC_HTML_CATEGORIES = [
    {"id": "game", "label": "Game vui"},
    {"id": "doc", "label": "Tài liệu"},
]


def clean_legacy_public_html_label(label) -> str:
    s = str(label or "").strip()[:60]
    if re.fullmatch(r"game\s+vui\s+html5?", s, flags=re.IGNORECASE):
        return "Game vui"
    if re.fullmatch(r"tài\s+liệu\s+html5?", s, flags=re.IGNORECASE):
        return "Tài liệu"
    return s


def clean_legacy_public_html_tag(tag) -> str:
    s = str(tag or "").strip()[:40]
    if re.fullmatch(r"html5?\s+tương\s+tác", s, flags=re.IGNORECASE):
        return "Tương tác"
    return s


def create_default_public_html_categories() -> list[dict]:
    return [{"id": c["id"], "label": c["label"]} for c in DEFAULT_PUBLIC_HTML_CATEGORIES]


def format_public_html_created_at_vn(ts_ms: int | float | None = None) -> str:
    ts_sec = time.time() if ts_ms is None else (float(ts_ms) / 1000.0)
    return time.strftime("%d/%m/%Y %H:%M", time.gmtime(ts_sec + 7 * 3600))


def extract_app_key_from_url(raw_url) -> str:
    if not isinstance(raw_url, str):
        return ""
    clean = raw_url.strip()
    if not clean.startswith("/html-apps/"):
        return ""
    rest = clean[len("/html-apps/"):]
    first_seg = re.split(r"[/?#]", rest, maxsplit=1)[0]
    decoded = unquote(first_seg).strip()
    return decoded if is_valid_app_key(decoded) else ""


def extract_item_app_key(obj) -> str:
    if not isinstance(obj, dict):
        return ""
    direct = obj.get("appKey")
    if isinstance(direct, str):
        direct_clean = direct.strip()
        if is_valid_app_key(direct_clean):
            return direct_clean
    for field in ("file", "fileUrl", "url"):
        found = extract_app_key_from_url(obj.get(field))
        if found:
            return found
    return ""


def _record_references_app_key(rec, target_app_key: str) -> bool:
    if not isinstance(rec, dict):
        return False
    if extract_item_app_key(rec) == target_app_key:
        return True
    att = rec.get("attachment")
    if isinstance(att, dict) and extract_item_app_key(att) == target_app_key:
        return True
    return False


def is_app_key_referenced_in_db(db: dict, target_app_key: str, exclude_public_html_id: str = "") -> bool:
    if not is_valid_app_key(target_app_key) or not isinstance(db, dict):
        return False
    for m in (db.get("materials") if isinstance(db.get("materials"), list) else []):
        if _record_references_app_key(m, target_app_key):
            return True
    for c in (db.get("courses") if isinstance(db.get("courses"), list) else []):
        if not isinstance(c, dict):
            continue
        for u in (c.get("units") if isinstance(c.get("units"), list) else []):
            if not isinstance(u, dict):
                continue
            for it in (u.get("items") if isinstance(u.get("items"), list) else []):
                if _record_references_app_key(it, target_app_key):
                    return True
        for l in (c.get("lessons") if isinstance(c.get("lessons"), list) else []):
            if _record_references_app_key(l, target_app_key):
                return True
    for p in (db.get("publicHtmlItems") if isinstance(db.get("publicHtmlItems"), list) else []):
        if not isinstance(p, dict):
            continue
        if exclude_public_html_id and str(p.get("id") or "").strip() == exclude_public_html_id:
            continue
        if extract_item_app_key(p) == target_app_key:
            return True
    return False


def delete_html_app_bundle(app_key: str):
    if not is_valid_app_key(app_key):
        return
    app_dir = resolve_app_dir(app_key)
    if app_dir and os.path.exists(app_dir):
        shutil.rmtree(app_dir)


DEFAULT_PUBLIC_DOC_CATEGORIES = [
    {"id": "tai-lieu-hoc-tap", "label": "Tài liệu học tập"},
    {"id": "de-on-tap", "label": "Đề ôn tập"},
    {"id": "ngu-phap-tu-vung", "label": "Ngữ pháp & Từ vựng"},
]
PUBLIC_DOC_UPLOAD_URL_RE = re.compile(
    r"^/uploads/[a-zA-Z0-9._-]+\.(?:pdf|docx?|pptx?|xlsx?|png|jpe?g|webp|gif)$", re.IGNORECASE
)


def create_default_public_doc_categories() -> list:
    return [dict(c) for c in DEFAULT_PUBLIC_DOC_CATEGORIES]


def normalize_public_doc_categories(raw_list) -> list:
    return normalize_collection_categories(raw_list)


def ensure_public_doc_categories(raw_list) -> list:
    norm = normalize_public_doc_categories(raw_list)
    return norm if norm else create_default_public_doc_categories()


def normalize_public_doc_url(raw_url) -> str:
    clean = str(raw_url or "").strip()
    if not clean:
        return ""
    if clean.startswith("uploads/"):
        clean = "/" + clean
    if ".." in clean or "\\" in clean:
        return ""
    return clean if PUBLIC_DOC_UPLOAD_URL_RE.match(clean) else ""


def detect_public_doc_file_kind(file_url: str, file_name: str = "") -> tuple:
    probe = f"{file_name or ''} {file_url or ''}".lower()
    m = re.search(r"\.(pdf|docx|doc|pptx|ppt|xlsx|xls|png|jpeg|jpg|webp|gif)\b", probe)
    ext = f".{m.group(1)}" if m else ""
    if ext == ".pdf":
        return ("PDF", ".pdf")
    if ext in (".doc", ".docx"):
        return ("WORD", ext)
    if ext in (".png", ".jpg", ".jpeg", ".webp", ".gif"):
        return ("IMAGE", ext)
    return ("OTHER", ext or ".bin")


def sanitize_public_doc_item(raw_item, category_map=None):
    if not isinstance(raw_item, dict):
        return None
    iid = str(raw_item.get("id") or "").strip()
    title = str(raw_item.get("title") or "").strip()[:160]
    file_url = normalize_public_doc_url(raw_item.get("fileUrl"))
    if not iid or not title or not file_url:
        return None
    file_name = str(raw_item.get("fileName") or "").strip()[:160] or file_url.split("/")[-1] or "tai-lieu"
    file_type, file_ext = detect_public_doc_file_kind(file_url, file_name)
    cat_id = normalize_collection_category_id(raw_item.get("category")) or "tai-lieu-hoc-tap"
    mapped = category_map.get(cat_id, "") if isinstance(category_map, dict) else ""
    cat_label = str(mapped or raw_item.get("categoryLabel") or "").strip()[:60] or "Tài liệu học tập"
    now_ms = int(time.time() * 1000)
    raw_cms = raw_item.get("createdAtMs")
    created_at_ms = int(raw_cms) if isinstance(raw_cms, (int, float)) and raw_cms > 0 else now_ms
    raw_ums = raw_item.get("updatedAtMs")
    updated_at_ms = int(raw_ums) if isinstance(raw_ums, (int, float)) and raw_ums > 0 else created_at_ms
    created_at = str(raw_item.get("createdAt") or "").strip()[:40] or format_datetime_vn(created_at_ms / 1000.0)
    return {
        "id": iid[:120],
        "title": title,
        "category": cat_id,
        "categoryLabel": cat_label,
        "summary": str(raw_item.get("summary") or "").strip()[:320],
        "fileUrl": file_url,
        "fileName": file_name,
        "fileType": file_type,
        "fileExt": file_ext,
        "fileSize": str(raw_item.get("fileSize") or "").strip()[:40],
        "createdAt": created_at,
        "createdAtMs": created_at_ms,
        "updatedAtMs": updated_at_ms,
    }


def sort_public_doc_items_desc(items: list) -> list:
    return sorted(
        [it for it in (items or []) if isinstance(it, dict)],
        key=lambda it: (int(it.get("createdAtMs") or 0), str(it.get("id") or "")),
        reverse=True,
    )


def build_public_doc_categories_with_counts(db_categories, items: list) -> list:
    base = ensure_public_doc_categories(db_categories)
    counts = {}
    label_map = {c["id"]: c["label"] for c in base}
    for it in items or []:
        if not isinstance(it, dict):
            continue
        cid = normalize_collection_category_id(it.get("category")) or "tai-lieu-hoc-tap"
        counts[cid] = counts.get(cid, 0) + 1
        if cid not in label_map:
            label_map[cid] = str(it.get("categoryLabel") or "").strip()[:60] or cid
    out = [{"id": cid, "label": lbl, "count": counts.get(cid, 0)} for cid, lbl in label_map.items()]
    out.sort(key=lambda c: _col_vn_sort_key(c["label"]))
    return out


DEFAULT_COLLECTION_CATEGORIES = [{"id": "dong-ho-co", "label": "Đồng hồ cổ"}]
COLLECTION_CATEGORY_ID_RE = re.compile(r"^[a-z0-9-]{1,48}$")
COLLECTION_RESERVED_CATEGORIES = {"all", "tat-ca", "featured", "noi-bat"}
COLLECTION_UPLOAD_IMAGE_RE = re.compile(r"^/uploads/[a-zA-Z0-9._-]+\.(?:png|jpe?g|webp|gif)$", re.IGNORECASE)
COLLECTION_ASSET_IMAGE_RE = re.compile(r"^/assets/[a-zA-Z0-9._/-]+\.(?:png|jpe?g|webp|gif|svg)$", re.IGNORECASE)


def create_default_collection_categories() -> list:
    return [dict(c) for c in DEFAULT_COLLECTION_CATEGORIES]


def normalize_collection_category_id(raw_cat) -> str:
    clean = str(raw_cat or "").strip().lower()
    if not clean or clean in COLLECTION_RESERVED_CATEGORIES:
        return ""
    return clean if COLLECTION_CATEGORY_ID_RE.match(clean) else ""


def normalize_collection_categories(raw_list) -> list:
    if not isinstance(raw_list, list):
        return []
    out = []
    seen_ids = set()
    seen_labels = set()
    for entry in raw_list:
        if not isinstance(entry, dict):
            continue
        cid = normalize_collection_category_id(entry.get("id"))
        label = str(entry.get("label") or "").strip()[:60]
        if not cid or not label:
            continue
        lk = label.lower()
        if cid in seen_ids or lk in seen_labels:
            continue
        seen_ids.add(cid)
        seen_labels.add(lk)
        out.append({"id": cid, "label": label})
    return out


def ensure_collection_categories(raw_list) -> list:
    norm = normalize_collection_categories(raw_list)
    return norm if norm else create_default_collection_categories()


def generate_collection_category_slug(label: str, used_ids=None) -> str:
    txt = str(label or "").strip().replace("đ", "d").replace("Đ", "D")
    nfkd = unicodedata.normalize("NFD", txt)
    no_marks = "".join(ch for ch in nfkd if unicodedata.category(ch) != "Mn")
    ascii_slug = re.sub(r"[^a-z0-9]+", "-", no_marks.lower()).strip("-")
    base = ascii_slug[:48].rstrip("-")
    if not base or base in COLLECTION_RESERVED_CATEGORIES or not COLLECTION_CATEGORY_ID_RE.match(base):
        base = "bo-suu-tap"
    taken = used_ids if isinstance(used_ids, set) else set()
    candidate = base
    counter = 2
    while candidate in taken or candidate in COLLECTION_RESERVED_CATEGORIES:
        suffix = f"-{counter}"
        head = base[: 48 - len(suffix)].rstrip("-") or "bo"
        candidate = f"{head}{suffix}"
        counter += 1
    return candidate


def normalize_collection_image_path(raw_img) -> str:
    clean = str(raw_img or "").strip()
    if not clean:
        return ""
    if clean.startswith("uploads/") or clean.startswith("assets/"):
        clean = "/" + clean
    if ".." in clean or "\\" in clean:
        return ""
    if COLLECTION_UPLOAD_IMAGE_RE.match(clean) or COLLECTION_ASSET_IMAGE_RE.match(clean):
        return clean
    return ""


def normalize_collection_images_list(raw_images, fallback_cover="") -> list:
    lst = raw_images if isinstance(raw_images, list) else []
    out = []
    seen = set()
    for entry in lst:
        img = normalize_collection_image_path(entry)
        if not img or img in seen:
            continue
        seen.add(img)
        out.append(img)
        if len(out) >= 6:
            break
    fb = normalize_collection_image_path(fallback_cover)
    if not out and fb:
        out.append(fb)
    return out


def _col_vn_sort_key(text: str) -> str:
    s = str(text or "").strip().replace("đ", "dz").replace("Đ", "Dz")
    nfkd = unicodedata.normalize("NFD", s)
    return "".join(ch for ch in nfkd if unicodedata.category(ch) != "Mn").lower()


def sanitize_collection_item(raw_item, category_map=None):
    if not isinstance(raw_item, dict):
        return None
    iid = str(raw_item.get("id") or "").strip()
    title = str(raw_item.get("title") or "").strip()[:160]
    if not iid or not title:
        return None
    images = normalize_collection_images_list(raw_item.get("images"), raw_item.get("cover") or "")
    if not images:
        return None
    cat_id = normalize_collection_category_id(raw_item.get("category")) or "dong-ho-co"
    mapped_label = category_map.get(cat_id, "") if isinstance(category_map, dict) else ""
    cat_label = str(mapped_label or raw_item.get("categoryLabel") or "").strip()[:60]
    if not cat_label:
        cat_label = "Đồng hồ cổ" if cat_id == "dong-ho-co" else cat_id
    now_ms = int(time.time() * 1000)
    raw_cms = raw_item.get("createdAtMs")
    created_at_ms = int(raw_cms) if isinstance(raw_cms, (int, float)) and raw_cms > 0 else now_ms
    raw_ums = raw_item.get("updatedAtMs")
    updated_at_ms = int(raw_ums) if isinstance(raw_ums, (int, float)) and raw_ums > 0 else created_at_ms
    created_at = str(raw_item.get("createdAt") or "").strip()[:40] or format_datetime_vn(created_at_ms / 1000.0)
    return {
        "id": iid[:120],
        "title": title,
        "category": cat_id,
        "categoryLabel": cat_label,
        "origin": str(raw_item.get("origin") or "").strip()[:120],
        "era": str(raw_item.get("era") or "").strip()[:80],
        "material": str(raw_item.get("material") or "").strip()[:160],
        "summary": str(raw_item.get("summary") or "").strip()[:320],
        "story": str(raw_item.get("story") or "").strip()[:8000],
        "images": images,
        "cover": images[0],
        "featured": bool(raw_item.get("featured")),
        "createdAt": created_at,
        "createdAtMs": created_at_ms,
        "updatedAtMs": updated_at_ms,
    }


def sort_collection_items_desc(items: list) -> list:
    return sorted(
        [it for it in (items or []) if isinstance(it, dict)],
        key=lambda it: (1 if it.get("featured") else 0, int(it.get("createdAtMs") or 0), str(it.get("id") or "")),
        reverse=True,
    )


def build_collection_categories_with_counts(db_categories, items: list) -> list:
    base = ensure_collection_categories(db_categories)
    counts = {}
    label_map = {c["id"]: c["label"] for c in base}
    for it in items or []:
        if not isinstance(it, dict):
            continue
        cid = normalize_collection_category_id(it.get("category")) or "dong-ho-co"
        counts[cid] = counts.get(cid, 0) + 1
        if cid not in label_map:
            lbl = str(it.get("categoryLabel") or "").strip()[:60]
            label_map[cid] = lbl or ("Đồng hồ cổ" if cid == "dong-ho-co" else cid)
    out = [{"id": cid, "label": lbl, "count": counts.get(cid, 0)} for cid, lbl in label_map.items()]
    out.sort(key=lambda c: _col_vn_sort_key(c["label"]))
    return out


def sanitize_course_for_public_catalog(course, now_ms=None):
    if not isinstance(course, dict):
        return None
    if str(course.get("status") or "").strip().lower() == "draft":
        return None
    ps = course.get("publishSettings") if isinstance(course.get("publishSettings"), dict) else {}
    if ps.get("showInCatalog") is False:
        return None
    if now_ms is None:
        now_ms = int(time.time() * 1000)
    if ps.get("mode") == "scheduled":
        close_ms = parse_datetime_vn_ms(ps.get("closeAt"), "end")
        if close_ms is not None and now_ms > close_ms:
            return None
    cid = str(course.get("id") or "").strip()
    title = str(course.get("title") or "").strip()[:180]
    if not cid or not title:
        return None

    raw_units = course.get("units") if isinstance(course.get("units"), list) else []
    raw_lessons = course.get("lessons") if isinstance(course.get("lessons"), list) else []
    item_counts = {"lecture": 0, "document": 0, "exam": 0, "link": 0}
    units = []
    lesson_count = 0

    def norm_type(it):
        t = str(it.get("type") or "").strip().lower()
        if t == "material":
            return "document"
        if t in ("document", "lecture", "exam", "link"):
            return t
        if it.get("examId"):
            return "exam"
        if it.get("url"):
            return "link"
        return "lecture"

    if raw_units:
        for u_idx, u in enumerate(raw_units):
            if not isinstance(u, dict) or u.get("visible") is False:
                continue
            vis_items = []
            for it in (u.get("items") if isinstance(u.get("items"), list) else []):
                if not isinstance(it, dict) or it.get("visible") is False:
                    continue
                t = norm_type(it)
                item_counts[t] = item_counts.get(t, 0) + 1
                lesson_count += 1
                vis_items.append(
                    {
                        "id": str(it.get("id") or f"item-{lesson_count}")[:80],
                        "title": str(it.get("title") or "Bài học").strip()[:160],
                        "type": t,
                        "duration": str(it.get("duration") or "").strip()[:40],
                    }
                )
            units.append(
                {
                    "id": str(u.get("id") or f"unit-{u_idx + 1}")[:80],
                    "title": str(u.get("title") or f"Chương {u_idx + 1}").strip()[:160],
                    "items": vis_items,
                }
            )
    elif raw_lessons:
        vis_items = []
        for les in raw_lessons:
            if not isinstance(les, dict) or les.get("visible") is False:
                continue
            t = norm_type(les)
            item_counts[t] = item_counts.get(t, 0) + 1
            lesson_count += 1
            vis_items.append(
                {
                    "id": str(les.get("id") or f"les-{lesson_count}")[:80],
                    "title": str(les.get("title") or "Bài học").strip()[:160],
                    "type": t,
                    "duration": str(les.get("duration") or "").strip()[:40],
                }
            )
        if vis_items:
            units.append({"id": "unit-1", "title": "Nội dung khóa học", "items": vis_items})

    cover_image = normalize_collection_image_path(course.get("coverImage") or "")
    schedule = []
    for s in (course.get("schedule") if isinstance(course.get("schedule"), list) else []):
        if not isinstance(s, dict) or not str(s.get("title") or "").strip():
            continue
        schedule.append(
            {
                "dayLabel": str(s.get("dayLabel") or "").strip()[:40],
                "dayNumber": str(s.get("dayNumber") or "").strip()[:20],
                "time": str(s.get("time") or "").strip()[:30],
                "title": str(s.get("title") or "").strip()[:120],
                "subtitle": str(s.get("subtitle") or "").strip()[:160],
            }
        )
        if len(schedule) >= 6:
            break

    raw_rc = course.get("ratingCount")
    rating_count = int(raw_rc) if isinstance(raw_rc, (int, float)) and raw_rc >= 0 else 0

    return {
        "id": cid[:120],
        "title": title,
        "subtitle": str(course.get("subtitle") or "").strip()[:320],
        "targetClass": str(course.get("targetClass") or "").strip()[:160] or "Tất cả lớp",
        "coverImage": cover_image,
        "gradient": str(course.get("gradient") or "from-emerald-600 to-teal-700").strip()[:80],
        "instructorName": str(course.get("instructorName") or "Cô Mai Huỳnh").strip()[:80],
        "weeklySchedule": str(course.get("weeklySchedule") or "").strip()[:120],
        "weekLabel": str(course.get("weekLabel") or "").strip()[:80],
        "rating": str(course.get("rating") or "4,9").strip()[:16],
        "ratingCount": rating_count,
        "unitCount": len(units),
        "lessonCount": lesson_count,
        "itemCounts": item_counts,
        "units": units,
        "schedule": schedule,
    }


def normalize_public_html_category_id(raw_cat) -> str:
    clean = str(raw_cat or "").strip().lower()
    if not clean or clean in PUBLIC_HTML_RESERVED_CATEGORIES:
        return ""
    return clean if PUBLIC_HTML_CATEGORY_ID_RE.fullmatch(clean) else ""


def normalize_public_html_category(raw_cat, fallback: str = "doc") -> str:
    clean = normalize_public_html_category_id(raw_cat)
    return clean or fallback


def get_default_public_html_category_label(category: str) -> str:
    if category == "game":
        return "Game vui"
    if category == "doc":
        return "Tài liệu"
    return str(category or "doc")


def normalize_public_html_categories(raw_list) -> list[dict]:
    if not isinstance(raw_list, list):
        return []
    out = []
    seen_ids = set()
    seen_labels = set()
    for entry in raw_list:
        if not isinstance(entry, dict):
            continue
        cat_id = normalize_public_html_category_id(entry.get("id"))
        label = clean_legacy_public_html_label(entry.get("label"))
        if not cat_id or not label:
            continue
        label_key = label.lower()
        if cat_id in seen_ids or label_key in seen_labels:
            continue
        seen_ids.add(cat_id)
        seen_labels.add(label_key)
        out.append({"id": cat_id, "label": label})
    return out


def ensure_public_html_categories(raw_list) -> list[dict]:
    normalized = normalize_public_html_categories(raw_list)
    return normalized if normalized else create_default_public_html_categories()


def generate_public_html_category_slug(label: str, used_ids: set[str] | None = None) -> str:
    raw = str(label or "").strip().replace("đ", "d").replace("Đ", "d")
    nfd = unicodedata.normalize("NFD", raw)
    ascii_only = "".join(ch for ch in nfd if unicodedata.category(ch) != "Mn").lower()
    slug = re.sub(r"[^a-z0-9]+", "-", ascii_only).strip("-")
    base = slug[:48].rstrip("-")
    if not base or base in PUBLIC_HTML_RESERVED_CATEGORIES or not PUBLIC_HTML_CATEGORY_ID_RE.fullmatch(base):
        base = "category"
    taken = used_ids if isinstance(used_ids, set) else set()
    candidate = base
    counter = 2
    while candidate in taken or candidate in PUBLIC_HTML_RESERVED_CATEGORIES:
        suffix = f"-{counter}"
        head = base[: 48 - len(suffix)].rstrip("-") or "cat"
        candidate = f"{head}{suffix}"
        counter += 1
    return candidate


def get_public_html_category_label(category: str, categories=None, fallback_label: str = "") -> str:
    cat_id = normalize_public_html_category(category)
    if isinstance(categories, list):
        for c in categories:
            if isinstance(c, dict) and normalize_public_html_category_id(c.get("id")) == cat_id:
                lbl = clean_legacy_public_html_label(c.get("label"))
                if lbl:
                    return lbl
    fb = clean_legacy_public_html_label(fallback_label)
    if fb:
        return fb
    return get_default_public_html_category_label(cat_id)


def build_public_html_categories_from_db(db_categories, items: list) -> list[dict]:
    base = ensure_public_html_categories(db_categories)
    out = [{"id": c["id"], "label": c["label"]} for c in base]
    seen_ids = {c["id"] for c in out}
    for it in (items if isinstance(items, list) else []):
        if not isinstance(it, dict):
            continue
        cat_id = normalize_public_html_category(it.get("category"))
        if cat_id in seen_ids:
            continue
        seen_ids.add(cat_id)
        label = str(it.get("categoryLabel") or "").strip()[:60] or get_default_public_html_category_label(cat_id)
        out.append({"id": cat_id, "label": label})
    return out


def normalize_public_html_tone(raw_tone, category: str) -> str:
    tone = str(raw_tone or "").strip().lower()
    if tone in PUBLIC_HTML_ALLOWED_TONES:
        return tone
    return "crimson" if category == "game" else "cobalt"


def normalize_public_html_cover(raw_cover, category: str) -> str:
    cover = str(raw_cover or "").strip()
    if cover and not cover.startswith("/"):
        cover = "/" + cover.lstrip("/")
    if cover in PUBLIC_HTML_ALLOWED_COVERS or (".." not in cover and PUBLIC_HTML_UPLOAD_COVER_RE.match(cover)):
        return cover
    return "/assets/cover-speak-english.webp"


def normalize_public_html_tags(raw_tags) -> list[str]:
    if not isinstance(raw_tags, list):
        return []
    out = []
    for t in raw_tags:
        if not isinstance(t, (str, int, float)) or isinstance(t, bool):
            continue
        clean = clean_legacy_public_html_tag(t)
        if clean:
            out.append(clean)
            if len(out) >= 5:
                break
    return out


def validate_public_html_file_and_app_key(raw_file, raw_app_key) -> tuple[bool, str, str, str]:
    if not isinstance(raw_file, str):
        return False, "", "", "Thiếu đường dẫn file HTML."
    clean_file = raw_file.strip()
    if not clean_file or len(clean_file) > 1024:
        return False, "", "", "Đường dẫn file HTML không hợp lệ."
    if any(ord(ch) < 32 or ord(ch) == 127 or ch in {"\\", '"', "'", "<", ">"} for ch in clean_file):
        return False, "", "", "Đường dẫn file HTML chứa ký tự không hợp lệ."
    path_only = re.split(r"[?#]", clean_file, maxsplit=1)[0]
    segments = [seg for seg in path_only.split("/") if seg != ""]
    if any(seg in {".", ".."} for seg in segments):
        return False, "", "", "Đường dẫn file HTML không hợp lệ."

    provided_key = ""
    if raw_app_key is not None:
        if not isinstance(raw_app_key, str):
            return False, "", "", "appKey không hợp lệ."
        provided_key = raw_app_key.strip()
        if provided_key and not is_valid_app_key(provided_key):
            return False, "", "", "appKey không hợp lệ."

    if clean_file.startswith("/html-apps/"):
        rest = path_only[len("/html-apps/"):]
        first_seg = rest.split("/", 1)[0]
        extracted_key = unquote(first_seg).strip()
        if not is_valid_app_key(extracted_key):
            return False, "", "", "appKey trong đường dẫn file không hợp lệ."
        if provided_key and provided_key != extracted_key:
            return False, "", "", "appKey không khớp với đường dẫn file."
        return True, clean_file, extracted_key, ""

    if clean_file.startswith("/html-docs/"):
        rest = path_only[len("/html-docs/"):]
        if not rest or rest.endswith("/"):
            return False, "", "", "Đường dẫn tài liệu HTML không hợp lệ."
        return True, clean_file, provided_key, ""

    return False, "", "", "Đường dẫn file phải bắt đầu bằng /html-apps/ hoặc /html-docs/."


def derive_public_html_file_name(raw_file_name, file_url: str) -> str:
    explicit = str(raw_file_name or "").strip()[:180]
    if explicit:
        return explicit
    tail = unquote(re.split(r"[?#]", file_url, maxsplit=1)[0].rstrip("/").split("/")[-1]).strip()
    return tail[:180] or "index.html"


def sanitize_public_html_item(raw_item, category_map: dict | None = None) -> dict | None:
    if not isinstance(raw_item, dict):
        return None
    item_id = str(raw_item.get("id") or "").strip()
    title = str(raw_item.get("title") or "").strip()[:160]
    file_url = str(raw_item.get("file") or "").strip()
    if not item_id or not title or not (file_url.startswith("/html-apps/") or file_url.startswith("/html-docs/")):
        return None
    category = normalize_public_html_category(raw_item.get("category"))
    mapped_label = category_map.get(category, "") if isinstance(category_map, dict) else ""
    raw_label = str(raw_item.get("categoryLabel") or "").strip()[:60]
    category_label = mapped_label or raw_label or get_default_public_html_category_label(category)
    tone = normalize_public_html_tone(raw_item.get("tone"), category)
    cover = normalize_public_html_cover(raw_item.get("cover"), category)
    summary = str(raw_item.get("summary") or "").strip()[:320]
    tags = normalize_public_html_tags(raw_item.get("tags"))
    raw_ms = raw_item.get("createdAtMs")
    created_at_ms = 0
    if isinstance(raw_ms, (int, float)) and not isinstance(raw_ms, bool) and math.isfinite(raw_ms):
        created_at_ms = int(raw_ms)
    created_at = str(raw_item.get("createdAt") or "").strip()
    if not created_at and created_at_ms > 0:
        created_at = format_public_html_created_at_vn(created_at_ms)
    file_name = derive_public_html_file_name(raw_item.get("fileName"), file_url)
    file_size = str(raw_item.get("fileSize") or "").strip()[:40]
    return {
        "id": item_id,
        "title": title,
        "category": category,
        "categoryLabel": category_label,
        "status": "live",
        "tone": tone,
        "file": file_url,
        "fileName": file_name,
        "fileSize": file_size,
        "cover": cover,
        "summary": summary,
        "tags": tags,
        "createdAt": created_at,
        "createdAtMs": created_at_ms,
    }


def sort_public_html_items_desc(items: list) -> list:
    def _sort_key(it):
        if not isinstance(it, dict):
            return 0
        ms = it.get("createdAtMs")
        if isinstance(ms, (int, float)) and not isinstance(ms, bool) and math.isfinite(ms):
            return int(ms)
        return 0

    return sorted([it for it in items if isinstance(it, dict)], key=_sort_key, reverse=True)


def normalize_bundle_path(raw_path) -> str | None:
    if not isinstance(raw_path, str):
        return None
    if not raw_path or len(raw_path) > 1024:
        return None
    if "#" in raw_path or ":" in raw_path:
        return None
    if any(ord(ch) < 32 or ord(ch) == 127 for ch in raw_path):
        return None
    s = raw_path.replace("\\", "/")
    s = re.sub(r"/+", "/", s)
    while s.startswith("/") or s.startswith("./"):
        if s.startswith("/"):
            s = s[1:]
        elif s.startswith("./"):
            s = s[2:]
    if not s or s == "." or s.endswith("/"):
        return None
    parts = s.split("/")
    for part in parts:
        if not part or part in {".", ".."}:
            return None
    normalized = "/".join(parts)
    if len(normalized) > 240:
        return None
    return normalized


def is_blocked_app_extension(rel_path: str) -> bool:
    return get_file_ext(rel_path) in BLOCKED_APP_EXTENSIONS


def is_allowed_upload_extension(filename: str) -> bool:
    ext = get_file_ext(filename)
    return bool(ext and ext in ALLOWED_UPLOAD_EXTENSIONS)


def guess_content_type(filename: str) -> str:
    ext = get_file_ext(filename)
    if ext in MIME_TYPES:
        return MIME_TYPES[ext]
    return "application/octet-stream"


def resolve_app_dir(app_key: str) -> str | None:
    if not is_valid_app_key(app_key):
        return None
    apps_root = os.path.realpath(APPS_UPLOADS_DIR)
    app_dir = os.path.realpath(os.path.join(apps_root, app_key))
    try:
        if os.path.commonpath([apps_root, app_dir]) != apps_root or app_dir == apps_root:
            return None
    except ValueError:
        return None
    return app_dir


def resolve_app_file(app_key: str, rel_path: str) -> str | None:
    app_dir = resolve_app_dir(app_key)
    norm = normalize_bundle_path(rel_path)
    if not app_dir or not norm:
        return None
    target = os.path.realpath(os.path.join(app_dir, *norm.split("/")))
    try:
        if os.path.commonpath([app_dir, target]) != app_dir or target == app_dir:
            return None
    except ValueError:
        return None
    return target


def decode_html_bytes(raw_bytes: bytes) -> str:
    if raw_bytes.startswith(b"\xff\xfe"):
        return raw_bytes[2:].decode("utf-16-le", errors="replace")
    if raw_bytes.startswith(b"\xfe\xff"):
        return raw_bytes[2:].decode("utf-16-be", errors="replace")
    return raw_bytes.decode("utf-8", errors="replace")


def inject_html_app_bridge(html: str) -> str:
    if html.startswith("\ufeff"):
        html = html[1:]
    if re.search(r"<script\b[^>]*data-msmai-bridge\s*=", html, re.IGNORECASE):
        return html
    html = re.sub(
        r'<base\b([^>]*?)\bhref\s*=\s*(?:"/"|\'/\')([^>]*)>',
        r'<base\1href="./"\2>',
        html,
        flags=re.IGNORECASE,
    )
    has_viewport = bool(
        re.search(
            r'<meta\b[^>]*\bname\s*=\s*(?:"viewport"|\'viewport\'|viewport\b)',
            html,
            re.IGNORECASE,
        )
    )
    injection = (
        ("" if has_viewport else '<meta name="viewport" content="width=device-width, initial-scale=1.0">')
        + HTML_APP_BRIDGE_SCRIPT
    )
    masked = re.sub(r"<!--[\s\S]*?-->", lambda m: " " * len(m.group(0)), html)
    masked = re.sub(
        r"<(script|style)\b[^>]*>[\s\S]*?</\1>",
        lambda m: " " * len(m.group(0)),
        masked,
        flags=re.IGNORECASE,
    )
    insert_at = 0
    for pattern in (
        r"<head(?:\s[^>]*)?>",
        r"<html(?:\s[^>]*)?>",
        r"<!doctype[^>]*>",
    ):
        m = re.search(pattern, masked, re.IGNORECASE)
        if m:
            insert_at = m.end()
            break
    return html[:insert_at] + injection + html[insert_at:]


def create_default_db() -> dict:
    return {
        "version": 1,
        "classInfo": {
            "teacherName": "Ms. Mai Huynh",
            "brandName": "Ms. Mai Huynh English",
            "tagline": "Tri thức là chìa khóa mở ra tương lai",
            "classes": [],
            "classGroups": [],
            "defaultTheme": "cobalt",
        },
        "teacherAccount": {
            "code": "COMAI",
            "name": "Cô Mai Huỳnh (Giáo viên)",
            "email": ADMIN_TEACHER_EMAIL,
            "role": "teacher",
        },
        "students": [],
        "classJoinCodes": {},
        "joinRequests": [],
        "loginReminders": [],
        "courses": [],
        "courseReminders": [],
        "examReminders": [],
        "materials": [],
        "publicHtmlItems": [],
        "publicHtmlCategories": create_default_public_html_categories(),
        "collectionItems": [],
        "collectionCategories": create_default_collection_categories(),
        "publicDocItems": [],
        "publicDocCategories": create_default_public_doc_categories(),
        "exams": [],
        "submissions": [],
    }


def format_datetime_vn(ts: float | None = None) -> str:
    now_ts = time.time() if ts is None else ts
    return time.strftime("%Y-%m-%d %H:%M", time.gmtime(now_ts + 7 * 3600))


def parse_datetime_vn_ms(raw, edge: str = "start") -> int | None:
    clean = str(raw or "").strip()
    if not clean:
        return None

    m = re.match(r"^(\d{4})-(\d{2})-(\d{2})[T ](\d{1,2}):(\d{2})(?::(\d{2}))?$", clean)
    if m:
        try:
            y, mo, d = int(m.group(1)), int(m.group(2)), int(m.group(3))
            hh, mi = int(m.group(4)), int(m.group(5))
            ss = int(m.group(6)) if m.group(6) is not None else (59 if edge == "end" else 0)
            dt = datetime(y, mo, d, hh, mi, ss, tzinfo=timezone.utc)
            return int(dt.timestamp() * 1000) - 7 * 3600 * 1000
        except ValueError:
            return None

    m_date = re.match(r"^(\d{4})-(\d{2})-(\d{2})$", clean)
    if m_date:
        try:
            y, mo, d = int(m_date.group(1)), int(m_date.group(2)), int(m_date.group(3))
            hh, mi, ss = (23, 59, 59) if edge == "end" else (0, 0, 0)
            dt = datetime(y, mo, d, hh, mi, ss, tzinfo=timezone.utc)
            return int(dt.timestamp() * 1000) - 7 * 3600 * 1000
        except ValueError:
            return None

    m_vn = re.match(r"^(\d{1,2})/(\d{1,2})/(\d{4})(?:[^\d]+(\d{1,2}):(\d{2}))?", clean)
    if m_vn:
        try:
            d, mo, y = int(m_vn.group(1)), int(m_vn.group(2)), int(m_vn.group(3))
            hh = int(m_vn.group(4)) if m_vn.group(4) is not None else (23 if edge == "end" else 0)
            mi = int(m_vn.group(5)) if m_vn.group(5) is not None else (59 if edge == "end" else 0)
            ss = 59 if edge == "end" else 0
            dt = datetime(y, mo, d, hh, mi, ss, tzinfo=timezone.utc)
            return int(dt.timestamp() * 1000) - 7 * 3600 * 1000
        except ValueError:
            return None

    try:
        iso_str = clean[:-1] + "+00:00" if clean.endswith("Z") else clean
        dt = datetime.fromisoformat(iso_str)
        if dt.tzinfo is None:
            dt = dt.replace(tzinfo=timezone.utc)
            return int(dt.timestamp() * 1000) - 7 * 3600 * 1000
        return int(dt.timestamp() * 1000)
    except ValueError:
        return None


def load_db() -> dict:
    ensure_dirs()
    with DB_LOCK:
        if not os.path.exists(DB_FILE):
            default_db = create_default_db()
            save_db(default_db)
            return default_db
        with open(DB_FILE, "r", encoding="utf-8") as f:
            data = json.load(f)
        if not isinstance(data, dict):
            raise ValueError("Corrupt database root object")
        if not isinstance(data.get("courseReminders"), list):
            data["courseReminders"] = []
        if not isinstance(data.get("examReminders"), list):
            data["examReminders"] = []
        if not isinstance(data.get("classJoinCodes"), dict):
            data["classJoinCodes"] = {}
        if not isinstance(data.get("joinRequests"), list):
            data["joinRequests"] = []
        if not isinstance(data.get("loginReminders"), list):
            data["loginReminders"] = []
        if not isinstance(data.get("publicHtmlItems"), list):
            data["publicHtmlItems"] = []
        data["publicHtmlCategories"] = ensure_public_html_categories(data.get("publicHtmlCategories"))
        return data


def save_db(data: dict):
    ensure_dirs()
    with DB_LOCK:
        tmp_path = None
        try:
            with tempfile.NamedTemporaryFile(
                mode="w",
                encoding="utf-8",
                dir=DATA_DIR,
                prefix="db.",
                suffix=".tmp",
                delete=False,
            ) as tmp:
                tmp_path = tmp.name
                json.dump(data, tmp, ensure_ascii=False, indent=2)
                tmp.flush()
                os.fsync(tmp.fileno())
            os.replace(tmp_path, DB_FILE)
            tmp_path = None
        finally:
            if tmp_path and os.path.exists(tmp_path):
                try:
                    os.unlink(tmp_path)
                except OSError:
                    pass


def parse_json_dict(raw_body: bytes):
    if not raw_body:
        return {}, True
    try:
        parsed = json.loads(raw_body.decode("utf-8"))
    except Exception:
        return None, False
    if not isinstance(parsed, dict):
        return None, False
    return parsed, True


def extract_token_from_headers(headers) -> str:
    if not headers:
        return ""
    auth_header = headers.get("Authorization") or headers.get("authorization") or ""
    if auth_header.lower().startswith("bearer "):
        return auth_header[7:].strip()
    custom_token = headers.get("X-Session-Token") or headers.get("x-session-token") or ""
    return custom_token.strip()


def prune_expired_sessions():
    now = time.time()
    with DB_LOCK:
        expired = [
            tok
            for tok, sess in SESSIONS.items()
            if not isinstance(sess, dict) or (now - float(sess.get("createdAt") or 0)) > SESSION_TTL_SEC
        ]
        for tok in expired:
            SESSIONS.pop(tok, None)


def get_session_from_headers(headers):
    token = extract_token_from_headers(headers)
    if not token:
        return None
    now = time.time()
    with DB_LOCK:
        sess = SESSIONS.get(token)
        if not isinstance(sess, dict):
            return None
        created_at = float(sess.get("createdAt") or 0)
        if not created_at or (now - created_at) > SESSION_TTL_SEC:
            SESSIONS.pop(token, None)
            return None
        return sess


def revoke_user_sessions(role: str, code_upper: str, keep_token: str = ""):
    with DB_LOCK:
        to_remove = [
            tok
            for tok, sess in SESSIONS.items()
            if tok != keep_token
            and isinstance(sess, dict)
            and sess.get("role") == role
            and str(sess.get("code") or "").strip().upper() == code_upper
        ]
        for tok in to_remove:
            SESSIONS.pop(tok, None)


def prune_claim_tokens():
    now = time.time()
    with DB_LOCK:
        expired = [tok for tok, entry in SOCIAL_CLAIM_TOKENS.items() if entry.get("expires_at", 0) <= now]
        for tok in expired:
            SOCIAL_CLAIM_TOKENS.pop(tok, None)


def create_claim_token(profile_data: dict, ttl_sec: float = CLAIM_TOKEN_TTL_SEC) -> str:
    prune_claim_tokens()
    token = secrets.token_hex(24)
    effective_ttl = float(ttl_sec) if (isinstance(ttl_sec, (int, float)) and ttl_sec > 0) else CLAIM_TOKEN_TTL_SEC
    with DB_LOCK:
        SOCIAL_CLAIM_TOKENS[token] = {
            "data": copy.deepcopy(profile_data),
            "expires_at": time.time() + effective_ttl,
        }
    return token


def refresh_claim_token(
    token: str, profile_data: dict | None = None, ttl_sec: float = PENDING_CLAIM_TOKEN_TTL_SEC
) -> str:
    clean = str(token or "").strip()
    effective_ttl = (
        float(ttl_sec) if (isinstance(ttl_sec, (int, float)) and ttl_sec > 0) else PENDING_CLAIM_TOKEN_TTL_SEC
    )
    now = time.time()
    if clean and len(clean) <= 128:
        with DB_LOCK:
            entry = SOCIAL_CLAIM_TOKENS.get(clean)
            if entry and entry.get("expires_at", 0) > now:
                if isinstance(profile_data, dict):
                    entry["data"] = copy.deepcopy(profile_data)
                entry["expires_at"] = now + effective_ttl
                return clean
    if isinstance(profile_data, dict):
        return create_claim_token(profile_data, effective_ttl)
    return clean


def peek_claim_token(token: str) -> dict | None:
    clean = str(token or "").strip()
    if not clean or len(clean) > 128:
        return None
    with DB_LOCK:
        entry = SOCIAL_CLAIM_TOKENS.get(clean)
        if not entry:
            return None
        if entry.get("expires_at", 0) <= time.time():
            SOCIAL_CLAIM_TOKENS.pop(clean, None)
            return None
        return copy.deepcopy(entry.get("data"))


def consume_claim_token(token: str) -> bool:
    clean = str(token or "").strip()
    if not clean:
        return False
    with DB_LOCK:
        entry = SOCIAL_CLAIM_TOKENS.pop(clean, None)
        if not entry or entry.get("expires_at", 0) <= time.time():
            return False
        return True


def is_teacher_email(db: dict, email_lower: str) -> bool:
    clean = str(email_lower or "").strip().lower()
    if not clean:
        return False
    if clean == ADMIN_TEACHER_EMAIL:
        return True
    ta = db.get("teacherAccount") if isinstance(db.get("teacherAccount"), dict) else {}
    ta_email = str(ta.get("email") or "").strip().lower()
    if ta_email and ta_email == clean:
        return True
    allowed = ta.get("allowedEmails")
    if isinstance(allowed, list):
        for item in allowed:
            if str(item or "").strip().lower() == clean:
                return True
    return False


def find_student_by_email(students, email_lower: str):
    clean = str(email_lower or "").strip().lower()
    if not clean or not isinstance(students, list):
        return None
    for s in students:
        if not isinstance(s, dict):
            continue
        stu_email = str(s.get("email") or "").strip().lower()
        cb = s.get("claimedBy") if isinstance(s.get("claimedBy"), dict) else {}
        cb_id = str(cb.get("socialId") or "").strip().lower()
        if (stu_email and stu_email == clean) or (cb_id and cb_id == clean):
            return s
    return None


def find_pending_join_request_by_email(join_requests, email_lower: str):
    clean = str(email_lower or "").strip().lower()
    if not clean or not isinstance(join_requests, list):
        return None
    for req in join_requests:
        if not isinstance(req, dict):
            continue
        r_email = str(req.get("email") or "").strip().lower()
        r_status = str(req.get("status") or "pending").strip().lower()
        if r_email and r_email == clean and r_status == "pending":
            return req
    return None


def normalize_join_code(raw) -> str:
    return re.sub(r"[\s-]+", "", str(raw or "").strip().upper())


def build_join_code_prefix(class_name: str) -> str:
    raw = re.sub(r"^lớp\s+", "", str(class_name or "").strip(), flags=re.IGNORECASE).strip()
    raw = raw.replace("đ", "D").replace("Đ", "D")
    nfd = unicodedata.normalize("NFD", raw)
    ascii_only = "".join(ch for ch in nfd if unicodedata.category(ch) != "Mn")
    alnum = re.sub(r"[^A-Z0-9]", "", ascii_only.upper())
    if not alnum:
        return "CLAS"
    return alnum[:4].ljust(4, "X")


def generate_class_join_code(class_name: str, existing_map=None) -> str:
    prefix = build_join_code_prefix(class_name)
    used_norm = set()
    if isinstance(existing_map, dict):
        for k, v in existing_map.items():
            if k == class_name or not isinstance(v, dict) or not v.get("code"):
                continue
            used_norm.add(normalize_join_code(v.get("code")))
    for _ in range(30):
        suffix = "".join(secrets.choice(JOIN_CODE_CHARS) for _ in range(6))
        candidate = f"{prefix}-{suffix}"
        if normalize_join_code(candidate) not in used_norm:
            return candidate
    return f"{prefix}-{secrets.token_hex(3).upper()}"


def is_join_code_expired(entry, now_ms: int | None = None) -> bool:
    if not isinstance(entry, dict):
        return False
    raw = entry.get("expiresAt")
    if raw is None or raw == "":
        return False
    cur_ms = int(time.time() * 1000) if now_ms is None else now_ms
    if isinstance(raw, (int, float)) and not isinstance(raw, bool) and math.isfinite(raw):
        return cur_ms > raw
    exp_ms = parse_datetime_vn_ms(raw, "end")
    return exp_ms is not None and cur_ms > exp_ms


def generate_student_code(students) -> str:
    used = set()
    max_num = 0
    for s in (students if isinstance(students, list) else []):
        if not isinstance(s, dict):
            continue
        c = str(s.get("code") or "").strip().upper()
        if not c:
            continue
        used.add(c)
        m = re.fullmatch(r"HS(\d+)", c)
        if m:
            n = int(m.group(1))
            if n > max_num:
                max_num = n
    next_num = max_num + 1
    while True:
        cand = f"HS{next_num:03d}"
        if cand not in used:
            return cand
        next_num += 1


def resolve_allowed_static_file(unquoted_path: str) -> str | None:
    if "\0" in unquoted_path or "\\" in unquoted_path or ":" in unquoted_path:
        return None
    if unquoted_path in ("", "/"):
        rel = "index.html"
    elif unquoted_path in ("/lop-hoc/", "/lop-hoc/index.html"):
        rel = "lop-hoc/index.html"
    elif unquoted_path.rstrip("/") in CLEAN_HTML_ROUTES:
        rel = CLEAN_HTML_ROUTES[unquoted_path.rstrip("/")].lstrip("/")
    else:
        raw = unquoted_path.lstrip("/")
        if raw.endswith("/"):
            return None
        parts = raw.split("/")
        if any(not p or p in {".", ".."} or p.startswith(".") for p in parts):
            return None
        if len(parts) == 1:
            if parts[0].lower() not in ALLOWED_STATIC_ROOT_FILES:
                return None
            rel = parts[0]
        else:
            if parts[0].lower() not in ALLOWED_STATIC_DIRS:
                return None
            rel = "/".join(parts)

    base_real = os.path.realpath(BASE_DIR)
    target = os.path.realpath(os.path.join(base_real, *rel.split("/")))
    try:
        if os.path.commonpath([base_real, target]) != base_real:
            return None
    except ValueError:
        return None
    if not os.path.isfile(target):
        return None
    return target


def normalize_class_token(raw) -> str:
    return re.sub(r"^lớp\s+", "", str(raw or "").strip(), flags=re.IGNORECASE).strip().upper()


def parse_target_classes(target_class) -> list[str]:
    raw = str(target_class or "").strip()
    if not raw:
        return []
    low = raw.lower()
    if low in {"all", "tất cả", "tất cả lớp", "tat ca", "tat ca lop"}:
        return []
    result = []
    seen = set()
    for part in raw.split(","):
        cleaned = re.sub(r"^lớp\s+", "", part.strip(), flags=re.IGNORECASE).strip()
        if not cleaned:
            continue
        p_low = cleaned.lower()
        if p_low in {"all", "tất cả", "tất cả lớp", "tat ca", "tat ca lop"}:
            return []
        upper = cleaned.upper()
        if upper not in seen:
            seen.add(upper)
            result.append(upper)
    return result


def matches_target_class(target_class, student_class_name) -> bool:
    targets = parse_target_classes(target_class)
    if not targets:
        return True
    stu_norm = normalize_class_token(student_class_name)
    if not stu_norm:
        return False
    return stu_norm in targets


IGNORED_CLASS_TOKENS = {"", "all", "tất cả", "tất cả lớp", "tat ca", "tat ca lop"}


def matches_exam_target_classes(exam: dict, student_class_name: str) -> bool:
    raw_list = exam.get("targetClasses")
    if isinstance(raw_list, list) and len(raw_list) > 0:
        targets = []
        seen = set()
        for raw_item in raw_list:
            cleaned = re.sub(r"^lớp\s+", "", str(raw_item or "").strip(), flags=re.IGNORECASE).strip()
            low = cleaned.lower()
            if not cleaned or low in IGNORED_CLASS_TOKENS:
                continue
            upper = cleaned.upper()
            if upper not in seen:
                seen.add(upper)
                targets.append(upper)
        if not targets:
            return True
        stu_norm = normalize_class_token(student_class_name)
        if not stu_norm:
            return False
        return stu_norm in targets
    return matches_target_class(exam.get("targetClass"), student_class_name)


def get_exam_status(exam: dict) -> str:
    raw = str(exam.get("status") or "published").strip().lower()
    return raw or "published"


def is_exam_closed_now(exam: dict, now_ms: int) -> bool:
    ex_status = get_exam_status(exam)
    if ex_status == "closed" or exam.get("isClosed") is True:
        return True
    close_ms = parse_datetime_vn_ms(exam.get("closeAt"), "end")
    if close_ms is not None and now_ms > close_ms:
        return True
    return False


def can_reveal_exam_score(exam: dict, now_ms: int) -> bool:
    mode = str(exam.get("revealScoreMode") or "immediate").strip().lower()
    if mode == "never":
        return False
    if mode == "after_close":
        return is_exam_closed_now(exam, now_ms)
    return True


def can_reveal_exam_answers(exam: dict, now_ms: int) -> bool:
    mode = str(exam.get("revealAnswersMode") or "").strip().lower()
    if mode == "never":
        return False
    if mode == "after_close":
        return is_exam_closed_now(exam, now_ms)
    if mode == "immediate":
        return True
    return bool(exam.get("revealAnswers"))


def matches_exam_access(exam: dict, stu_code_upper: str, student_class_name: str):
    mode = str(exam.get("accessMode") or "").strip().lower()
    if mode == "all":
        return True, ""
    if mode == "students":
        raw_allowed = exam.get("allowedStudentCodes")
        allowed = [
            str(c or "").strip().upper()
            for c in (raw_allowed if isinstance(raw_allowed, list) else [])
            if str(c or "").strip()
        ]
        if not stu_code_upper or stu_code_upper not in allowed:
            return False, "Em không nằm trong danh sách học sinh được phép làm đề thi này."
        return True, ""
    if not matches_exam_target_classes(exam, student_class_name):
        return False, "Đề thi này không thuộc lớp của em."
    return True, ""


def matches_exam_reminder_for_student(reminder, stu_code_upper: str, student_class_name: str) -> bool:
    if not isinstance(reminder, dict):
        return False
    raw_codes = reminder.get("studentCodes")
    if isinstance(raw_codes, list):
        code_src = raw_codes
    elif reminder.get("studentCode"):
        code_src = [reminder.get("studentCode")]
    else:
        code_src = []
    codes = [str(c or "").strip().upper() for c in code_src if str(c or "").strip()]
    if codes:
        return bool(stu_code_upper and stu_code_upper in codes)
    if "targetClass" in reminder and reminder.get("targetClass") is not None:
        return matches_target_class(reminder.get("targetClass"), student_class_name)
    return False


def normalize_question_type(q_obj: dict) -> str:
    raw = str(q_obj.get("type") or "mcq").strip().lower()
    if raw in {"tf_group", "true_false_group", "tf4", "tf_multi"}:
        return "tf_group"
    if raw in {"tf", "true_false", "truefalse"}:
        return "tf"
    if raw in {"fill", "fill_blank", "short", "short_answer"}:
        return "fill"
    return "mcq"


def normalize_tf_token(raw) -> str:
    if raw is True:
        return "TRUE"
    if raw is False:
        return "FALSE"
    s = str("" if raw is None else raw).strip().upper()
    if not s:
        return ""
    if s in {"A", "TRUE", "T", "ĐÚNG", "DUNG", "Đ"}:
        return "TRUE"
    if s in {"B", "FALSE", "F", "SAI", "S"}:
        return "FALSE"
    return ""


def normalize_fill_text(raw) -> str:
    return re.sub(r"\s+", " ", str("" if raw is None else raw).strip()).lower()


def get_question_points(q_obj: dict) -> float:
    raw = q_obj.get("points")
    if isinstance(raw, (int, float)) and not isinstance(raw, bool):
        return float(raw) if (math.isfinite(raw) and raw > 0) else 0.0
    if isinstance(raw, str) and raw.strip():
        try:
            parsed = float(raw.strip())
            return parsed if (math.isfinite(parsed) and parsed > 0) else 0.0
        except ValueError:
            return 0.0
    return 0.0


def get_tf_group_earned_ratio(correct_subs: int, total_subs: int) -> float:
    if total_subs == 4:
        return {4: 1.0, 3: 0.5, 2: 0.25, 1: 0.1}.get(correct_subs, 0.0)
    return (correct_subs / total_subs) if total_subs > 0 else 0.0


def grade_exam_question(q_obj: dict, raw_picked):
    q_type = normalize_question_type(q_obj)
    points = get_question_points(q_obj)

    if q_type == "tf_group":
        statements = q_obj.get("statements") if isinstance(q_obj.get("statements"), list) else []
        picked_map = raw_picked if isinstance(raw_picked, dict) else {}
        correct_sub_count = 0
        total_sub_count = len(statements)
        picked_parts = []
        correct_parts = []
        statement_details = []
        for idx, st in enumerate(statements):
            s_obj = st if isinstance(st, dict) else {}
            key = str(s_obj.get("key") or chr(97 + idx)).strip().lower()
            raw_val = picked_map[key] if key in picked_map else picked_map.get(key.upper())
            norm_picked = normalize_tf_token(raw_val)
            norm_correct = normalize_tf_token(s_obj.get("correct"))
            sub_correct = bool(norm_picked and norm_correct and norm_picked == norm_correct)
            if sub_correct:
                correct_sub_count += 1
            if norm_picked:
                picked_parts.append(f"{key}:{'Đ' if norm_picked == 'TRUE' else 'S'}")
            if norm_correct:
                correct_parts.append(f"{key}:{'Đ' if norm_correct == 'TRUE' else 'S'}")
            statement_details.append(
                {
                    "key": key,
                    "text": str(s_obj.get("text") or ""),
                    "picked": norm_picked,
                    "correct": norm_correct,
                    "isCorrect": sub_correct,
                }
            )
        earned_ratio = get_tf_group_earned_ratio(correct_sub_count, total_sub_count)
        earned_points = round(points * earned_ratio, 4)
        is_correct = bool(total_sub_count > 0 and correct_sub_count == total_sub_count)
        return {
            "qType": q_type,
            "pickedDisplay": ", ".join(picked_parts),
            "correctDisplay": ", ".join(correct_parts),
            "isCorrect": is_correct,
            "points": points,
            "earnedRatio": earned_ratio,
            "earnedPoints": earned_points,
            "correctSubCount": correct_sub_count,
            "totalSubCount": total_sub_count,
            "statementDetails": statement_details,
        }

    if q_type == "fill":
        picked_display = str(raw_picked).strip() if raw_picked is not None else ""
        picked_norm = normalize_fill_text(picked_display)
        accepted_raw = q_obj.get("acceptedAnswers") if isinstance(q_obj.get("acceptedAnswers"), list) else []
        accepted_norms = [normalize_fill_text(a) for a in accepted_raw if normalize_fill_text(a)]
        if not accepted_norms and q_obj.get("correct") is not None:
            accepted_norms = [
                normalize_fill_text(a)
                for a in str(q_obj.get("correct")).split("|")
                if normalize_fill_text(a)
            ]
        is_correct = bool(picked_norm and picked_norm in accepted_norms)
        raw_correct_str = str(q_obj.get("correct")).strip() if q_obj.get("correct") is not None else ""
        correct_display = raw_correct_str or " | ".join(
            str(a if a is not None else "").strip()
            for a in accepted_raw
            if str(a if a is not None else "").strip()
        )
        return {
            "qType": q_type,
            "pickedDisplay": picked_display,
            "correctDisplay": correct_display,
            "isCorrect": is_correct,
            "points": points,
            "earnedRatio": 1.0 if is_correct else 0.0,
            "earnedPoints": points if is_correct else 0.0,
        }

    if q_type == "tf":
        picked_display = str(raw_picked).strip().upper() if raw_picked is not None else ""
        norm_picked = normalize_tf_token(raw_picked)
        norm_correct = normalize_tf_token(q_obj.get("correct"))
        is_correct = bool(norm_picked and norm_correct and norm_picked == norm_correct)
        correct_display = str(q_obj.get("correct")).strip() if q_obj.get("correct") is not None else ""
        return {
            "qType": q_type,
            "pickedDisplay": picked_display,
            "correctDisplay": correct_display,
            "isCorrect": is_correct,
            "points": points,
            "earnedRatio": 1.0 if is_correct else 0.0,
            "earnedPoints": points if is_correct else 0.0,
        }

    picked_display = str(raw_picked).strip().upper() if raw_picked is not None else ""
    correct_norm = str(q_obj.get("correct") if q_obj.get("correct") is not None else "").strip().upper()
    is_correct = bool(picked_display and re.fullmatch(r"[A-F]", picked_display) and picked_display == correct_norm)
    correct_display = str(q_obj.get("correct")).strip() if q_obj.get("correct") is not None else ""
    return {
        "qType": q_type,
        "pickedDisplay": picked_display,
        "correctDisplay": correct_display,
        "isCorrect": is_correct,
        "points": points,
        "earnedRatio": 1.0 if is_correct else 0.0,
        "earnedPoints": points if is_correct else 0.0,
    }


def call_gemini_ocr(api_key: str, prepared_images: list) -> str | None:
    if not api_key or not prepared_images:
        return None
    parts = [{"text": GEMINI_OCR_PROMPT}]
    for img in prepared_images:
        parts.append({"inlineData": {"mimeType": img["mimeType"], "data": img["data"]}})
    req_body = json.dumps(
        {
            "contents": [{"role": "user", "parts": parts}],
            "generationConfig": {"temperature": 0.1},
        }
    ).encode("utf-8")
    req = urllib.request.Request(
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent",
        data=req_body,
        headers={
            "Content-Type": "application/json",
            "x-goog-api-key": api_key,
        },
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, context=_OAUTH_SSL_CTX, timeout=25.0) as resp:
            if resp.status != 200:
                return None
            payload = json.loads(resp.read().decode("utf-8"))
        cand_parts = (((payload.get("candidates") or [{}])[0]).get("content") or {}).get("parts") or []
        raw_text = "\n".join(
            p.get("text") for p in cand_parts if isinstance(p, dict) and isinstance(p.get("text"), str)
        ).strip()
        raw_text = re.sub(r"^```[a-zA-Z]*\r?\n", "", raw_text)
        raw_text = re.sub(r"\r?\n```$", "", raw_text).strip()
        return raw_text or None
    except Exception:
        return None


def evaluate_course_access_for_student(course, student_class_name: str, now_ms: int | None = None):
    if not isinstance(course, dict):
        return False, False
    if str(course.get("status") or "").strip().lower() == "draft":
        return False, False
    if not matches_target_class(course.get("targetClass"), student_class_name):
        return False, False
    ps = course.get("publishSettings") if isinstance(course.get("publishSettings"), dict) else {}
    if ps.get("showInCatalog") is False:
        return False, False
    if ps.get("mode") == "scheduled":
        cur_ms = int(time.time() * 1000) if now_ms is None else now_ms
        open_ms = parse_datetime_vn_ms(ps.get("openAt"), "start")
        close_ms = parse_datetime_vn_ms(ps.get("closeAt"), "end")
        if close_ms is not None and cur_ms > close_ms:
            return False, False
        if open_ms is not None and cur_ms < open_ms:
            if ps.get("allowPreviewBeforeOpen") is True:
                return True, True
            return False, False
    return True, False


def strip_course_item_for_preview(item: dict) -> dict:
    nxt = dict(item)
    nxt["rawContent"] = ""
    nxt["content"] = ""
    nxt["attachment"] = None
    nxt["url"] = ""
    nxt["examId"] = ""
    return nxt


def build_lesson_from_item(item: dict, preview_only: bool) -> dict:
    if preview_only:
        return {
            "id": item.get("id"),
            "title": item.get("title"),
            "duration": item.get("duration") or "15 phút",
            "rawContent": "",
            "content": "",
            "attachment": None,
            "type": item.get("type"),
            "examId": "",
            "url": "",
        }
    att = None
    if isinstance(item.get("attachment"), dict):
        att = dict(item["attachment"])
    elif item.get("url"):
        url_str = str(item.get("url"))
        att = {
            "type": "drive" if re.match(r"^https?://(drive|docs)\.google\.com/", url_str, re.I) else "link",
            "name": item.get("title") or "Liên kết học tập",
            "url": url_str,
        }
    return {
        "id": item.get("id"),
        "title": item.get("title"),
        "duration": item.get("duration") or "15 phút",
        "rawContent": item.get("rawContent") or "",
        "content": item.get("content") or "",
        "attachment": att,
        "type": item.get("type"),
        "examId": item.get("examId") or "",
        "url": item.get("url") or "",
    }


def sanitize_course_for_student(course: dict, preview_only: bool) -> dict:
    nxt = dict(course)
    if preview_only:
        nxt["previewOnly"] = True
    if isinstance(course.get("units"), list):
        visible_units = []
        rebuilt_lessons = []
        for u in course["units"]:
            if not isinstance(u, dict) or u.get("visible") is False:
                continue
            unit_items = []
            for it in (u.get("items") if isinstance(u.get("items"), list) else []):
                if not isinstance(it, dict) or it.get("visible") is False:
                    continue
                clean_it = strip_course_item_for_preview(it) if preview_only else dict(it)
                unit_items.append(clean_it)
                rebuilt_lessons.append(build_lesson_from_item(clean_it, preview_only))
            u_copy = dict(u)
            u_copy["items"] = unit_items
            visible_units.append(u_copy)
        nxt["units"] = visible_units
        nxt["lessons"] = rebuilt_lessons
    elif isinstance(course.get("lessons"), list):
        nxt["lessons"] = [
            strip_course_item_for_preview(l) if preview_only else dict(l)
            for l in course["lessons"]
            if isinstance(l, dict) and l.get("visible") is not False
        ]
    return nxt


def find_course_item(course: dict, item_id: str, visible_only: bool):
    if not isinstance(course, dict):
        return None
    if isinstance(course.get("units"), list):
        for u in course["units"]:
            if not isinstance(u, dict):
                continue
            if visible_only and u.get("visible") is False:
                continue
            for it in (u.get("items") if isinstance(u.get("items"), list) else []):
                if not isinstance(it, dict):
                    continue
                if visible_only and it.get("visible") is False:
                    continue
                if str(it.get("id") or "").strip() == item_id:
                    return it
        return None
    if isinstance(course.get("lessons"), list):
        for l in course["lessons"]:
            if not isinstance(l, dict):
                continue
            if visible_only and l.get("visible") is False:
                continue
            if str(l.get("id") or "").strip() == item_id:
                return l
    return None


def compute_class_leaderboard(data: dict, current_student_code: str = None, excluded_exam_ids: set | None = None) -> list:
    students = data.get("students") or []
    submissions = data.get("submissions") or []
    current_upper = str(current_student_code or "").strip().upper()

    subs_by_code = {}
    for sub in submissions:
        if not isinstance(sub, dict):
            continue
        ex_id = str(sub.get("examId") or "").strip()
        if excluded_exam_ids and ex_id and ex_id in excluded_exam_ids:
            continue
        sc = str(sub.get("studentCode") or "").strip().upper()
        if sc:
            subs_by_code.setdefault(sc, []).append(sub)

    entries = []
    for stu in students:
        if not isinstance(stu, dict):
            continue
        code = str(stu.get("code") or "").strip()
        code_upper = code.upper()
        stu_subs = subs_by_code.get(code_upper, [])

        # Best submission per examId prevents repeated-submit XP farming
        best_by_exam = {}
        for idx, s in enumerate(stu_subs):
            ex_key = str(s.get("examId") or "").strip() or f"__sub_{s.get('id') or idx}"
            score_val = float(s.get("score") or 0)
            prev = best_by_exam.get(ex_key)
            if prev is None or score_val > float(prev.get("score") or 0):
                best_by_exam[ex_key] = s

        best_subs = list(best_by_exam.values())
        exam_count = len(best_subs)
        avg_score = (
            round_half_up_1(sum(float(s.get("score") or 0) for s in best_subs) / exam_count)
            if exam_count > 0
            else 0.0
        )
        xp = sum(100 + round_half_up_int(float(s.get("score") or 0) * 10.0) for s in best_subs)
        display_name = stu.get("name", "Học sinh")
        entries.append(
            {
                "displayName": display_name,
                "name": display_name,
                "code": code,
                "className": stu.get("className") or "",
                "examCount": exam_count,
                "avgScore": avg_score,
                "xp": xp,
                "isCurrentUser": bool(current_upper and code_upper == current_upper),
            }
        )

    entries.sort(key=lambda r: (-r["xp"], -r["avgScore"], -r["examCount"], r["code"]))
    for idx, row in enumerate(entries):
        row["rank"] = idx + 1

    top = entries[:8]
    if current_upper and not any(r["code"].upper() == current_upper for r in top):
        current_row = next((r for r in entries if r["code"].upper() == current_upper), None)
        if current_row:
            top.append(current_row)
    return top


def compute_exam_stats(data: dict, current_student_code: str = None):
    students_by_code = {
        str(s.get("code") or "").strip().upper(): s
        for s in (data.get("students") or [])
        if isinstance(s, dict) and s.get("code")
    }
    submissions = data.get("submissions") or []
    current_upper = str(current_student_code or "").strip().upper()

    attempt_counts = {}
    best_by_exam_stu = {}
    for sub in submissions:
        if not isinstance(sub, dict):
            continue
        ex_id = str(sub.get("examId") or "").strip()
        sc = str(sub.get("studentCode") or "").strip().upper()
        if not ex_id or not sc:
            continue
        attempt_counts[ex_id] = attempt_counts.get(ex_id, 0) + 1
        score_val = float(sub.get("score") or 0)
        key = (ex_id, sc)
        prev = best_by_exam_stu.get(key)
        if prev is None or score_val > prev["bestScore"]:
            stu = students_by_code.get(sc, {})
            best_by_exam_stu[key] = {
                "examId": ex_id,
                "code": stu.get("code") or sub.get("studentCode") or sc,
                "name": stu.get("name") or sub.get("studentCode") or "Học sinh",
                "className": stu.get("className") or "",
                "bestScore": round_half_up_1(score_val),
                "correctCount": int(sub.get("correctCount") or 0),
                "total": int(sub.get("total") or 0),
                "submittedAt": str(sub.get("submittedAt") or ""),
                "isCurrentUser": bool(current_upper and sc == current_upper),
            }

    leaderboards = {}
    for (ex_id, _), entry in best_by_exam_stu.items():
        leaderboards.setdefault(ex_id, []).append(entry)

    for ex_id, rows in leaderboards.items():
        rows.sort(key=lambda r: (-r["bestScore"], -r["correctCount"], r["submittedAt"], r["code"]))
        for idx, row in enumerate(rows):
            row["rank"] = idx + 1

    return leaderboards, attempt_counts


def build_social_roster(data: dict) -> dict:
    classes = []
    seen_cls = set()
    class_info_classes = (data.get("classInfo") or {}).get("classes") or []
    top_classes = data.get("classes") or []
    for c in list(class_info_classes) + list(top_classes):
        raw_name = c.get("name") if isinstance(c, dict) else c
        cls_name = str(raw_name or "").strip()
        if cls_name and cls_name not in seen_cls:
            seen_cls.add(cls_name)
            classes.append(cls_name)
    for s in (data.get("students") or []):
        if not isinstance(s, dict):
            continue
        cls_name = str(s.get("className") or "").strip()
        if cls_name and cls_name not in seen_cls:
            seen_cls.add(cls_name)
            classes.append(cls_name)

    roster_students = []
    for s in (data.get("students") or []):
        if not isinstance(s, dict):
            continue
        claimed_by = s.get("claimedBy") or {}
        claimed_id = str(claimed_by.get("socialId") or "").strip()
        roster_students.append(
            {
                "id": s.get("id"),
                "code": s.get("code"),
                "name": s.get("name", "Học sinh"),
                "className": s.get("className") or "",
                "claimed": bool(claimed_id),
                "claimedProvider": str(claimed_by.get("provider") or ""),
                "claimedDisplayName": str(claimed_by.get("displayName") or ""),
            }
        )
    return {"classes": classes, "students": roster_students}


_OAUTH_SSL_CTX = ssl.create_default_context()


def oauth_get_json(url: str, headers: dict | None = None, timeout: float = 5.0) -> dict | None:
    """Fetch JSON over HTTPS preferring IPv4 first to avoid slow IPv6 timeouts."""
    parsed = urlparse(url)
    host = parsed.hostname or ""
    port = parsed.port or 443
    path = parsed.path or "/"
    if parsed.query:
        path = f"{path}?{parsed.query}"
    if not host:
        return None
    req_headers = {"Host": host, "Accept": "application/json", **(headers or {})}

    sock = None
    try:
        ipv4_infos = socket.getaddrinfo(host, port, socket.AF_INET, socket.SOCK_STREAM)
        for info in ipv4_infos[:2]:
            ip = info[4][0]
            raw_sock = None
            try:
                raw_sock = socket.create_connection((ip, port), timeout=timeout)
                sock = _OAUTH_SSL_CTX.wrap_socket(raw_sock, server_hostname=host)
                break
            except Exception:
                if raw_sock is not None:
                    try:
                        raw_sock.close()
                    except Exception:
                        pass
                sock = None
        if sock is not None:
            conn = http.client.HTTPSConnection(host, port=port, timeout=timeout)
            conn.sock = sock
            sock = None
            try:
                conn.request("GET", path, headers=req_headers)
                resp = conn.getresponse()
                body = resp.read()
                return json.loads(body.decode("utf-8")) if resp.status == 200 else None
            finally:
                conn.close()
    except Exception:
        if sock is not None:
            try:
                sock.close()
            except Exception:
                pass
        return None

    try:
        req = urllib.request.Request(url, headers=headers or {})
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            if resp.status == 200:
                return json.loads(resp.read().decode("utf-8"))
    except Exception:
        return None
    return None


def verify_oauth_profile(provider: str, access_token: str = "", credential: str = "") -> dict | None:
    """Verify Google OAuth token and return normalized profile."""
    prov = (provider or "google").strip().lower()
    if prov != "google":
        return None
    token = (access_token or "").strip()
    cred = (credential or "").strip()

    # Localhost-only E2E test hook (NEVER enabled by default, NEVER in Cloudflare Functions)
    if os.environ.get("MS_MAI_E2E_TEST_AUTH") == "1" and token.startswith("E2E_GOOGLE:"):
        rest = token[len("E2E_GOOGLE:"):]
        email_part, _, name_part = rest.partition("|")
        email = email_part.strip().lower()
        if not email or "@" not in email:
            return None
        display_name = (name_part.strip() or email.split("@")[0])[:120]
        return {
            "provider": "google",
            "socialId": email,
            "socialEmail": email,
            "displayName": display_name,
            "avatarUrl": "",
        }

    expected_google_client_id = os.environ.get("GOOGLE_CLIENT_ID", "").strip()

    if token:
        if expected_google_client_id:
            ti = oauth_get_json(
                "https://oauth2.googleapis.com/tokeninfo?access_token=" + quote(token, safe=""),
                timeout=5.0,
            )
            if not ti:
                return None
            aud = str(ti.get("aud") or ti.get("azp") or "").strip()
            if aud != expected_google_client_id:
                return None
        g_data = oauth_get_json(
            "https://www.googleapis.com/oauth2/v3/userinfo",
            headers={"Authorization": f"Bearer {token}"},
            timeout=5.0,
        )
        if g_data:
            email = str(g_data.get("email") or "").strip()
            sub = str(g_data.get("sub") or "").strip()
            email_verified = g_data.get("email_verified")
            if email and email_verified is not True and str(email_verified).lower() != "true":
                return None
            social_id = (email or (f"google_{sub}" if sub else "")).lower()
            if social_id:
                fallback_name = email.split("@")[0] if "@" in email else "Học sinh"
                return {
                    "provider": "google",
                    "socialId": social_id,
                    "socialEmail": email.lower(),
                    "displayName": str(g_data.get("name") or fallback_name).strip()[:120],
                    "avatarUrl": sanitize_avatar_url(g_data.get("picture")) or "",
                }

    if cred:
        token_url = "https://oauth2.googleapis.com/tokeninfo?id_token=" + quote(cred, safe="")
        t_data = oauth_get_json(token_url, timeout=5.0)
        if t_data:
            if expected_google_client_id and str(t_data.get("aud") or "").strip() != expected_google_client_id:
                return None
            try:
                if t_data.get("exp") and float(t_data.get("exp")) <= time.time():
                    return None
            except (TypeError, ValueError):
                return None
            email = str(t_data.get("email") or "").strip()
            sub = str(t_data.get("sub") or "").strip()
            email_verified = t_data.get("email_verified")
            if email and email_verified is not True and str(email_verified).lower() != "true":
                return None
            social_id = (email or (f"google_{sub}" if sub else "")).lower()
            if social_id:
                fallback_name = email.split("@")[0] if "@" in email else "Học sinh"
                return {
                    "provider": "google",
                    "socialId": social_id,
                    "socialEmail": email.lower(),
                    "displayName": str(t_data.get("name") or fallback_name).strip()[:120],
                    "avatarUrl": sanitize_avatar_url(t_data.get("picture")) or "",
                }

    return None


def extract_user_profile(record: dict | None, fallback_avatar: str = "") -> dict:
    rec = record if isinstance(record, dict) else {}
    cb = rec.get("claimedBy") if isinstance(rec.get("claimedBy"), dict) else {}
    social_id = str(cb.get("socialId") or "").strip()
    avatar = str(rec.get("avatarUrl") or cb.get("avatarUrl") or fallback_avatar or "").strip()
    email = str(rec.get("email") or (social_id if "@" in social_id else "")).strip()
    return {
        "avatarUrl": avatar,
        "email": email,
        "dob": str(rec.get("dob") or "").strip(),
        "gender": str(rec.get("gender") or "").strip(),
        "province": str(rec.get("province") or "").strip(),
        "phone": str(rec.get("phone") or "").strip(),
        "facebook": str(rec.get("facebook") or "").strip(),
        "school": str(rec.get("school") or "").strip(),
        "bio": str(rec.get("bio") or "").strip(),
    }


def validate_avatar_bytes(file_bytes: bytes, orig_name: str):
    if not file_bytes:
        return 400, "Tệp ảnh trống hoặc không đọc được."
    if len(file_bytes) > MAX_AVATAR_BYTES:
        return 413, "Ảnh đại diện vượt quá giới hạn tối đa 5MB."
    ext = get_file_ext(orig_name)
    if ext not in ALLOWED_AVATAR_EXTS:
        return 400, "Chỉ hỗ trợ ảnh JPG, PNG hoặc WEBP."
    is_jpeg = ext in {".jpg", ".jpeg"} and file_bytes.startswith(b"\xff\xd8\xff")
    is_png = ext == ".png" and file_bytes.startswith(b"\x89PNG\r\n\x1a\n")
    is_webp = ext == ".webp" and len(file_bytes) >= 12 and file_bytes[:4] == b"RIFF" and file_bytes[8:12] == b"WEBP"
    if not (is_jpeg or is_png or is_webp):
        return 400, "Chỉ hỗ trợ ảnh JPG, PNG hoặc WEBP."
    return 0, ""


def normalize_profile_payload(payload: dict):
    updates = {}
    if "email" in payload:
        val = str(payload.get("email") or "").strip()
        if len(val) > 120:
            return None, "Địa chỉ email quá dài (tối đa 120 ký tự)."
        if val and not re.match(r"^[^\s@]+@[^\s@]+\.[^\s@]+$", val):
            return None, "Địa chỉ email chưa đúng định dạng."
        updates["email"] = val
    if "dob" in payload:
        val = str(payload.get("dob") or "").strip()
        if val and not re.match(r"^\d{4}-\d{2}-\d{2}$", val):
            return None, "Ngày sinh chưa đúng định dạng."
        updates["dob"] = val
    if "gender" in payload:
        raw_g = str(payload.get("gender") or "").strip().lower()
        gender_map = {"": "", "male": "male", "nam": "male", "female": "female", "nữ": "female", "nu": "female"}
        if raw_g not in gender_map:
            return None, "Giới tính không hợp lệ."
        updates["gender"] = gender_map[raw_g]
    if "province" in payload:
        updates["province"] = str(payload.get("province") or "").strip()[:80]
    if "phone" in payload:
        val = str(payload.get("phone") or "").strip()
        if len(val) > 25 or (val and not re.match(r"^[0-9+\-.\s()]{6,25}$", val)):
            return None, "Số điện thoại chưa hợp lệ."
        updates["phone"] = val
    if "facebook" in payload:
        updates["facebook"] = str(payload.get("facebook") or "").strip()[:200]
    if "school" in payload:
        updates["school"] = str(payload.get("school") or "").strip()[:150]
    if "bio" in payload:
        updates["bio"] = str(payload.get("bio") or "").strip()[:500]
    if "avatarUrl" in payload:
        safe_url = sanitize_avatar_url(payload.get("avatarUrl"))
        if safe_url is None:
            return None, "Đường dẫn ảnh đại diện không hợp lệ."
        updates["avatarUrl"] = safe_url
    return updates, ""


def merge_course_progress(existing_cp, incoming_cp) -> dict:
    e_map = existing_cp if isinstance(existing_cp, dict) else {}
    i_map = incoming_cp if isinstance(incoming_cp, dict) else {}
    out = {}
    for cid in set(e_map.keys()) | set(i_map.keys()):
        if not isinstance(cid, str) or not cid or cid in FORBIDDEN_KEYS:
            continue
        e_c = e_map.get(cid) if isinstance(e_map.get(cid), dict) else None
        i_c = i_map.get(cid) if isinstance(i_map.get(cid), dict) else None
        if not e_c and not i_c:
            continue
        e_items = e_c.get("items") if (e_c and isinstance(e_c.get("items"), dict)) else {}
        i_items = i_c.get("items") if (i_c and isinstance(i_c.get("items"), dict)) else {}
        merged_items = {}
        max_e_ts = -1
        max_i_ts = -1
        for iid in set(e_items.keys()) | set(i_items.keys()):
            if not isinstance(iid, str) or not iid or iid in FORBIDDEN_KEYS:
                continue
            e_it = e_items.get(iid) if isinstance(e_items.get(iid), dict) else None
            i_it = i_items.get(iid) if isinstance(i_items.get(iid), dict) else None
            e_ts = float(e_it.get("updatedAt") or 0) if e_it else -1
            i_ts = float(i_it.get("updatedAt") or 0) if i_it else -1
            if e_ts > max_e_ts:
                max_e_ts = e_ts
            if i_ts > max_i_ts:
                max_i_ts = i_ts
            if e_it and i_it:
                merged_items[iid] = copy.deepcopy(e_it if e_ts > i_ts else i_it)
            elif e_it:
                merged_items[iid] = copy.deepcopy(e_it)
            elif i_it:
                merged_items[iid] = copy.deepcopy(i_it)
        bookmarked = (
            i_c["bookmarked"]
            if (i_c and isinstance(i_c.get("bookmarked"), bool))
            else bool((e_c or {}).get("bookmarked", False))
        )
        e_last = e_c.get("lastItemId") if (e_c and isinstance(e_c.get("lastItemId"), str)) else ""
        i_last = i_c.get("lastItemId") if (i_c and isinstance(i_c.get("lastItemId"), str)) else ""
        last_item_id = e_last if (max_e_ts > max_i_ts and e_last) else (i_last or e_last)
        out[cid] = {
            "items": merged_items,
            "lastItemId": last_item_id,
            "bookmarked": bookmarked,
        }
    return out


def merge_array_by_id(existing_arr, incoming_arr) -> list:
    e_list = existing_arr if isinstance(existing_arr, list) else []
    i_list = incoming_arr if isinstance(incoming_arr, list) else []
    seen = set()
    merged = []
    for item in i_list:
        if not isinstance(item, dict):
            continue
        item_id = str(item.get("id") or "").strip()
        if item_id:
            seen.add(item_id)
        merged.append(item)
    for item in e_list:
        if not isinstance(item, dict):
            continue
        item_id = str(item.get("id") or "").strip()
        if item_id and item_id in seen:
            continue
        if item_id:
            seen.add(item_id)
        merged.append(copy.deepcopy(item))
    return merged


def cap_latest_exam_reminders(items: list, limit: int = MAX_EXAM_REMINDERS) -> list:
    if not isinstance(items, list) or len(items) <= limit:
        return items if isinstance(items, list) else []
    indexed = list(enumerate(items))
    indexed.sort(key=lambda pair: (float((pair[1] or {}).get("createdAt") or 0), pair[0]))
    return [pair[1] for pair in indexed[-limit:]]


def check_student_exam_policies(db: dict, exam: dict, student_rec: dict, payload: dict | None = None, now_ms: int | None = None):
    cur_ms = int(time.time() * 1000) if now_ms is None else now_ms
    stu_code_upper = str(student_rec.get("code") or "").strip().upper()
    stu_class = str(student_rec.get("className") or "").strip()
    exam_id = str(exam.get("id") or "").strip()

    ex_status = get_exam_status(exam)
    if ex_status in {"draft", "closed"} or exam.get("isClosed") is True:
        return 403, "Đề thi này hiện đang đóng hoặc chưa được phát hành."

    open_ms = parse_datetime_vn_ms(exam.get("openAt"), "start")
    if open_ms is not None and cur_ms < open_ms:
        return 403, "Đề thi chưa đến thời gian mở."

    close_ms = parse_datetime_vn_ms(exam.get("closeAt"), "end")
    if close_ms is not None and cur_ms > close_ms:
        return 403, "Đề thi đã hết thời gian mở."

    ok_access, access_err = matches_exam_access(exam, stu_code_upper, stu_class)
    if not ok_access:
        return 403, access_err

    expected_pw = str(exam.get("password") or "").strip()
    if expected_pw:
        provided_pw = str((payload or {}).get("examPassword") if (payload or {}).get("examPassword") is not None else "").strip()
        if not provided_pw or not constant_time_equal_strings(provided_pw, expected_pw):
            return 403, "Mật khẩu đề thi không chính xác."

    effective_max_attempts = 0
    try:
        raw_ex_max = exam.get("maxAttempts")
        ex_max = int(float(str(raw_ex_max or "0").strip())) if not isinstance(raw_ex_max, bool) else 0
        if ex_max > 0:
            effective_max_attempts = ex_max
    except (ValueError, TypeError):
        pass

    blocked_by_late_due = False
    ex_due_ms = parse_datetime_vn_ms(exam.get("dueDate"), "end")
    if ex_due_ms is not None and cur_ms > ex_due_ms and str(exam.get("latePolicy") or "") == "block":
        blocked_by_late_due = True

    for c in (db.get("courses") if isinstance(db.get("courses"), list) else []):
        visible, preview_only = evaluate_course_access_for_student(c, stu_class, cur_ms)
        if not visible or preview_only:
            continue
        for u in (c.get("units") if isinstance(c.get("units"), list) else []):
            if not isinstance(u, dict) or u.get("visible") is False:
                continue
            for it in (u.get("items") if isinstance(u.get("items"), list) else []):
                if not isinstance(it, dict) or it.get("visible") is False:
                    continue
                if str(it.get("examId") or "").strip() != exam_id:
                    continue
                try:
                    it_max = int(str(it.get("maxAttempts") or "0").strip())
                    if it_max > 0:
                        effective_max_attempts = (
                            min(effective_max_attempts, it_max) if effective_max_attempts > 0 else it_max
                        )
                except ValueError:
                    pass
                due_ms = parse_datetime_vn_ms(it.get("dueDate"), "end")
                gp = c.get("gradingPolicy") if isinstance(c.get("gradingPolicy"), dict) else {}
                late_policy = str(it.get("latePolicy") or gp.get("latePolicy") or "").strip()
                if due_ms is not None and cur_ms > due_ms and late_policy == "block":
                    blocked_by_late_due = True

    if blocked_by_late_due:
        return 403, "Đã quá hạn nộp bài cho đề thi này."

    if effective_max_attempts > 0:
        attempt_count = sum(
            1
            for s in (db.get("submissions") if isinstance(db.get("submissions"), list) else [])
            if isinstance(s, dict)
            and str(s.get("examId") or "").strip() == exam_id
            and str(s.get("studentCode") or "").strip().upper() == stu_code_upper
        )
        if attempt_count >= effective_max_attempts:
            return 403, "Em đã hết lượt làm bài cho đề thi này."

    return 0, ""


def sanitize_state_for_student(data: dict, session: dict) -> dict:
    sanitized = copy.deepcopy(data)
    stu_code_upper = str(session.get("code", "")).strip().upper()

    teacher_orig = data.get("teacherAccount") if isinstance(data.get("teacherAccount"), dict) else {}
    sanitized["teacherAccount"] = {
        "code": teacher_orig.get("code", "COMAI"),
        "name": teacher_orig.get("name", "Cô Mai Huỳnh (Giáo viên)"),
        "role": "teacher",
        "avatarUrl": str(teacher_orig.get("avatarUrl") or "").strip(),
    }

    student_class_name = str(session.get("className") or "").strip()
    student_list = []
    for s in sanitized.get("students", []):
        if isinstance(s, dict) and str(s.get("code", "")).strip().upper() == stu_code_upper:
            student_class_name = str(s.get("className") or student_class_name or "").strip()
            s_copy = copy.deepcopy(s)
            s_copy.pop("password", None)
            student_list.append(s_copy)
    sanitized["students"] = student_list

    sanitized["classmates"] = [
        {
            "code": s.get("code"),
            "name": s.get("name") or "Học sinh",
            "className": s.get("className") or "",
        }
        for s in (data.get("students") or [])
        if isinstance(s, dict)
    ]

    now_ms = int(time.time() * 1000)
    exam_by_id = {}
    hidden_score_exam_ids = set()
    for ex in (data.get("exams") if isinstance(data.get("exams"), list) else []):
        if not isinstance(ex, dict) or not ex.get("id"):
            continue
        ex_id = str(ex["id"]).strip()
        exam_by_id[ex_id] = ex
        if not can_reveal_exam_score(ex, now_ms):
            hidden_score_exam_ids.add(ex_id)

    submitted_exam_ids = set()
    filtered_subs = []
    for sub in sanitized.get("submissions", []):
        if not isinstance(sub, dict) or str(sub.get("studentCode", "")).strip().upper() != stu_code_upper:
            continue
        ex_id = str(sub.get("examId") or "").strip()
        if ex_id:
            submitted_exam_ids.add(ex_id)
        if ex_id and ex_id in hidden_score_exam_ids:
            sub_copy = dict(sub)
            sub_copy["score"] = None
            sub_copy["correctCount"] = None
            sub_copy["scoreHidden"] = True
            filtered_subs.append(sub_copy)
        else:
            filtered_subs.append(sub)
    sanitized["submissions"] = filtered_subs

    raw_reminders = sanitized.get("courseReminders")
    sanitized["courseReminders"] = [
        r
        for r in (raw_reminders if isinstance(raw_reminders, list) else [])
        if isinstance(r, dict) and str(r.get("studentCode") or "").strip().upper() == stu_code_upper
    ]

    raw_exam_reminders = data.get("examReminders") if isinstance(data.get("examReminders"), list) else []
    matching_exam_reminders = [
        (idx, r)
        for idx, r in enumerate(raw_exam_reminders)
        if matches_exam_reminder_for_student(r, stu_code_upper, student_class_name)
    ]
    matching_exam_reminders.sort(
        key=lambda pair: (float((pair[1] or {}).get("createdAt") or 0), pair[0]),
        reverse=True,
    )
    sanitized["examReminders"] = [copy.deepcopy(r) for _, r in matching_exam_reminders]

    raw_courses = sanitized.get("courses")
    filtered_courses = []
    for c in (raw_courses if isinstance(raw_courses, list) else []):
        visible, preview_only = evaluate_course_access_for_student(c, student_class_name, now_ms)
        if not visible:
            continue
        filtered_courses.append(sanitize_course_for_student(c, preview_only))
    sanitized["courses"] = filtered_courses

    raw_materials = sanitized.get("materials")
    sanitized["materials"] = [
        m
        for m in (raw_materials if isinstance(raw_materials, list) else [])
        if isinstance(m, dict) and matches_target_class(m.get("targetClass"), student_class_name)
    ]

    visible_exam_ids = set()
    filtered_exams = []
    for exam in (sanitized.get("exams") if isinstance(sanitized.get("exams"), list) else []):
        if not isinstance(exam, dict):
            continue
        ex_status = get_exam_status(exam)
        if ex_status == "draft":
            continue
        ex_id = str(exam.get("id") or "").strip()
        if ex_status == "closed" and ex_id not in submitted_exam_ids and exam.get("isClosed") is not True:
            continue
        ok_access, _ = matches_exam_access(exam, stu_code_upper, student_class_name)
        if not ok_access:
            continue
        if ex_id:
            visible_exam_ids.add(ex_id)
        has_password = bool(str(exam.get("password") or "").strip())
        exam.pop("password", None)
        exam["hasPassword"] = has_password
        for q in (exam.get("questions") if isinstance(exam.get("questions"), list) else []):
            if isinstance(q, dict):
                q.pop("correct", None)
                q.pop("acceptedAnswers", None)
                q.pop("explanation", None)
                if isinstance(q.get("statements"), list):
                    for st in q["statements"]:
                        if isinstance(st, dict):
                            st.pop("correct", None)
        filtered_exams.append(exam)
    sanitized["exams"] = filtered_exams

    sanitized["classLeaderboard"] = compute_class_leaderboard(data, session.get("code"), hidden_score_exam_ids)
    exam_lbs, exam_counts = compute_exam_stats(data, session.get("code"))
    sanitized["examLeaderboards"] = {
        k: v
        for k, v in exam_lbs.items()
        if k in visible_exam_ids
        and k not in hidden_score_exam_ids
        and (exam_by_id.get(k) or {}).get("showLeaderboard") is not False
    }
    sanitized["examAttemptCounts"] = {k: v for k, v in exam_counts.items() if k in visible_exam_ids}
    sanitized.pop("joinRequests", None)
    sanitized.pop("classJoinCodes", None)
    sanitized.pop("loginReminders", None)
    sanitized.pop("publicHtmlItems", None)
    sanitized.pop("publicHtmlCategories", None)
    return sanitized


def is_allowed_api_origin(origin: str, host_header: str = "") -> bool:
    if not origin:
        return False
    try:
        parsed = urlparse(origin)
        host = (parsed.hostname or "").lower()
        if parsed.scheme in {"http", "https"} and host in {"localhost", "127.0.0.1"}:
            return True
        if parsed.scheme == "https" and (
            host == "ms-mai-english.pages.dev" or host.endswith(".ms-mai-english.pages.dev")
        ):
            return True
        if host_header and parsed.netloc.lower() == host_header.strip().lower():
            return True
    except Exception:
        pass
    return False


def is_allowed_analytics_origin(origin: str, host_header: str = "") -> bool:
    if not origin:
        return True
    if is_allowed_api_origin(origin, host_header):
        return True
    try:
        parsed = urlparse(origin)
        host = (parsed.hostname or "").lower()
        if parsed.scheme == "https" and (
            host == "msmaihuynhenglish.com" or host.endswith(".msmaihuynhenglish.com")
        ):
            return True
    except Exception:
        pass
    return False


def get_visits_db_path() -> str:
    return str(Path(DB_FILE).with_suffix(".visits.sqlite"))


def open_visits_db() -> sqlite3.Connection:
    db_path = get_visits_db_path()
    parent = os.path.dirname(db_path)
    if parent:
        os.makedirs(parent, exist_ok=True)
    conn = sqlite3.connect(db_path, timeout=10.0)
    conn.row_factory = sqlite3.Row
    if db_path not in _VISITS_DB_READY_PATHS:
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS site_visits (
              id INTEGER PRIMARY KEY AUTOINCREMENT,
              visited_at INTEGER NOT NULL,
              day_key TEXT NOT NULL,
              visitor_hash TEXT NOT NULL,
              event_type TEXT NOT NULL DEFAULT 'pageview',
              path TEXT NOT NULL,
              page_title TEXT DEFAULT '',
              item_id TEXT DEFAULT '',
              item_title TEXT DEFAULT '',
              referrer TEXT DEFAULT '',
              device_type TEXT DEFAULT 'desktop',
              browser TEXT DEFAULT '',
              country TEXT DEFAULT '',
              city TEXT DEFAULT '',
              user_role TEXT DEFAULT 'guest',
              user_name TEXT DEFAULT '',
              user_class TEXT DEFAULT ''
            )
            """
        )
        conn.execute(
            "CREATE INDEX IF NOT EXISTS idx_site_visits_time ON site_visits(visited_at DESC)"
        )
        conn.execute(
            "CREATE INDEX IF NOT EXISTS idx_site_visits_day ON site_visits(day_key)"
        )
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS public_item_reactions (
              item_id TEXT NOT NULL,
              reactor_hash TEXT NOT NULL,
              reaction TEXT NOT NULL,
              updated_at INTEGER NOT NULL,
              PRIMARY KEY (item_id, reactor_hash)
            )
            """
        )
        conn.execute(
            "CREATE INDEX IF NOT EXISTS idx_public_item_reactions_item ON public_item_reactions(item_id)"
        )
        conn.commit()
        _VISITS_DB_READY_PATHS.add(db_path)
    return conn


PUBLIC_REACTION_TYPES = ("like", "love", "haha", "wow", "sad", "angry", "dislike")
PUBLIC_REACTION_SET = set(PUBLIC_REACTION_TYPES)
_SAFE_REACTION_ITEM_RE = re.compile(r"^[a-zA-Z0-9._-]{1,120}$")
_SAFE_REACTOR_CID_RE = re.compile(r"^[a-zA-Z0-9_-]{8,64}$")


def empty_reaction_counts() -> dict:
    out = {"total": 0}
    for k in PUBLIC_REACTION_TYPES:
        out[k] = 0
    return out


def compute_reactor_hash(headers, client_ip: str, client_reactor_id: str = "") -> str:
    try:
        sess = get_session_from_headers(headers)
        if isinstance(sess, dict) and sess.get("code"):
            code = str(sess.get("code") or "").strip().upper()
            if code:
                return hashlib.sha256(f"user:{code}|msmai-react-v1".encode("utf-8")).hexdigest()[:20]
    except Exception:
        pass
    clean_cid = str(client_reactor_id or "").strip()
    if _SAFE_REACTOR_CID_RE.match(clean_cid):
        return hashlib.sha256(f"cid:{clean_cid}|msmai-react-v1".encode("utf-8")).hexdigest()[:20]
    xff = str(headers.get("X-Forwarded-For") or "").split(",")[0].strip()
    ip = str(headers.get("CF-Connecting-IP") or xff or client_ip or "unknown").strip()
    ua = str(headers.get("User-Agent") or "")[:250]
    return hashlib.sha256(f"ip:{ip}|{ua}|msmai-react-v1".encode("utf-8")).hexdigest()[:20]


def load_public_reactions_summary(reactor_hash: str = "", target_item_id: str = "") -> dict:
    counts: dict[str, dict] = {}
    mine: dict[str, str] = {}
    conn = open_visits_db()
    try:
        if target_item_id:
            rows = conn.execute(
                "SELECT item_id, reaction, COUNT(*) AS cnt FROM public_item_reactions WHERE item_id = ? GROUP BY item_id, reaction",
                (target_item_id,),
            ).fetchall()
        else:
            rows = conn.execute(
                "SELECT item_id, reaction, COUNT(*) AS cnt FROM public_item_reactions GROUP BY item_id, reaction"
            ).fetchall()
        for row in rows:
            iid = str(row["item_id"] or "").strip()
            rx = str(row["reaction"] or "").strip().lower()
            cnt = int(row["cnt"] or 0)
            if not iid or rx not in PUBLIC_REACTION_SET or cnt <= 0:
                continue
            if iid not in counts:
                counts[iid] = empty_reaction_counts()
            counts[iid][rx] = cnt
            counts[iid]["total"] += cnt

        if reactor_hash:
            if target_item_id:
                mrows = conn.execute(
                    "SELECT item_id, reaction FROM public_item_reactions WHERE reactor_hash = ? AND item_id = ?",
                    (reactor_hash, target_item_id),
                ).fetchall()
            else:
                mrows = conn.execute(
                    "SELECT item_id, reaction FROM public_item_reactions WHERE reactor_hash = ?",
                    (reactor_hash,),
                ).fetchall()
            for row in mrows:
                iid = str(row["item_id"] or "").strip()
                rx = str(row["reaction"] or "").strip().lower()
                if iid and rx in PUBLIC_REACTION_SET:
                    mine[iid] = rx
    finally:
        conn.close()
    return {"counts": counts, "mine": mine}


def toggle_public_reaction(item_id: str, reaction: str, reactor_hash: str) -> dict:
    conn = open_visits_db()
    try:
        row = conn.execute(
            "SELECT reaction FROM public_item_reactions WHERE item_id = ? AND reactor_hash = ? LIMIT 1",
            (item_id, reactor_hash),
        ).fetchone()
        prev_rx = str(row["reaction"] or "").strip().lower() if row else ""
        if not reaction or prev_rx == reaction:
            conn.execute(
                "DELETE FROM public_item_reactions WHERE item_id = ? AND reactor_hash = ?",
                (item_id, reactor_hash),
            )
            next_rx = ""
        else:
            now_ms = int(time.time() * 1000)
            conn.execute(
                """
                INSERT INTO public_item_reactions (item_id, reactor_hash, reaction, updated_at)
                VALUES (?, ?, ?, ?)
                ON CONFLICT(item_id, reactor_hash) DO UPDATE SET reaction = excluded.reaction, updated_at = excluded.updated_at
                """,
                (item_id, reactor_hash, reaction, now_ms),
            )
            next_rx = reaction
        conn.commit()
    finally:
        conn.close()
    summary = load_public_reactions_summary("", item_id)
    return {
        "ok": True,
        "itemId": item_id,
        "myReaction": next_rx,
        "counts": summary["counts"].get(item_id) or empty_reaction_counts(),
    }


def get_vn_day_key(ts_ms: int | float | None = None) -> str:
    ms = time.time() * 1000.0 if ts_ms is None else float(ts_ms)
    dt = datetime.fromtimestamp(ms / 1000.0, tz=ANALYTICS_VN_TZ)
    return dt.strftime("%Y-%m-%d")


def build_vn_day_range(range_key: str, now_ms: int | float | None = None) -> list[dict]:
    days_count = 1 if range_key == "today" else (30 if range_key == "30d" else 7)
    ms = time.time() * 1000.0 if now_ms is None else float(now_ms)
    today_date = datetime.fromtimestamp(ms / 1000.0, tz=ANALYTICS_VN_TZ).date()
    out = []
    for i in range(days_count - 1, -1, -1):
        d = today_date - timedelta(days=i)
        out.append({"day": d.strftime("%Y-%m-%d"), "label": d.strftime("%d/%m")})
    return out


def normalize_analytics_path(raw_path) -> str:
    s = str(raw_path or "/").strip()
    if not s:
        return "/"
    if re.match(r"^https?://", s, re.IGNORECASE):
        try:
            s = urlparse(s).path or "/"
        except Exception:
            s = "/"
    s = re.split(r"[?#]", s, maxsplit=1)[0].strip()
    if not s:
        return "/"
    if not s.startswith("/"):
        s = "/" + s
    s = re.sub(r"/{2,}", "/", s)
    lower = s.lower()
    if lower in ("/index.html", "/index"):
        return "/"
    if lower in ("/lop-hoc", "/lop-hoc/index.html"):
        return "/lop-hoc/"
    if len(s) > 1 and s != "/lop-hoc/" and s.endswith("/"):
        s = s[:-1]
    return s[:200] or "/"


def get_analytics_page_label(path: str) -> str:
    norm = normalize_analytics_path(path)
    return ANALYTICS_PAGE_LABELS.get(norm) or ANALYTICS_PAGE_LABELS.get(norm.lower()) or norm


def detect_analytics_device(ua: str) -> str:
    s = str(ua or "")
    if not s:
        return "desktop"
    if re.search(r"ipad|tablet|playbook|silk|(android(?!.*mobi))", s, re.IGNORECASE):
        return "tablet"
    if re.search(
        r"mobile|iphone|ipod|android.*mobi|windows phone|blackberry|opera mini|iemobile",
        s,
        re.IGNORECASE,
    ):
        return "mobile"
    return "desktop"


def detect_analytics_browser(ua: str) -> str:
    s = str(ua or "")
    if not s:
        return "Khác"
    if re.search(r"zalo", s, re.IGNORECASE):
        return "Zalo"
    if re.search(r"coc_coc_browser|coccoc", s, re.IGNORECASE):
        return "Cốc Cốc"
    if re.search(r"edg/|edga/|edgios/|edge/", s, re.IGNORECASE):
        return "Edge"
    if re.search(r"firefox/|fxios/", s, re.IGNORECASE):
        return "Firefox"
    if re.search(r"chrome/|crios/", s, re.IGNORECASE) and not re.search(r"opr/|opera", s, re.IGNORECASE):
        return "Chrome"
    if re.search(r"safari/", s, re.IGNORECASE) and not re.search(
        r"chrome/|crios/|edg/|opr/|opera", s, re.IGNORECASE
    ):
        return "Safari"
    return "Khác"


def normalize_analytics_referrer(raw_ref, host_header: str = "") -> str:
    clean = str(raw_ref or "").strip()
    if not clean:
        return "Trực tiếp"
    try:
        parsed = urlparse(clean)
        if parsed.scheme not in ("http", "https"):
            return "Trực tiếp"
        host = (parsed.hostname or "").lower()
    except Exception:
        return "Trực tiếp"
    if not host:
        return "Trực tiếp"
    req_host = host_header.split(":")[0].strip().lower() if host_header else ""
    if (
        host == req_host
        or host in ("localhost", "127.0.0.1", "msmaihuynhenglish.com", "ms-mai-english.pages.dev")
        or host.endswith(".msmaihuynhenglish.com")
        or host.endswith(".ms-mai-english.pages.dev")
    ):
        return "Trực tiếp"
    if host in ("zalo.me", "zalo.vn") or host.endswith(".zalo.me") or host.endswith(".zalo.vn") or "zalo" in host:
        return "Zalo"
    if (
        host in ("facebook.com", "fb.com", "fb.me", "messenger.com")
        or host.endswith(".facebook.com")
        or host.endswith(".fb.com")
        or host.endswith(".messenger.com")
    ):
        return "Facebook"
    if re.search(r"(^|\.)google\.[a-z.]+$", host, re.IGNORECASE):
        return "Google"
    if host in ("youtube.com", "youtu.be") or host.endswith(".youtube.com"):
        return "YouTube"
    if host == "tiktok.com" or host.endswith(".tiktok.com"):
        return "TikTok"
    if host.startswith("www."):
        host = host[4:]
    return host[:80] or "Trực tiếp"


def record_analytics_visit(
    payload: dict,
    headers,
    client_ip: str = "127.0.0.1",
):
    ua = str(headers.get("User-Agent") or "")[:512]
    if ua and ANALYTICS_BOT_UA_RE.search(ua):
        return

    event_type = "item_open" if payload.get("eventType") == "item_open" else "pageview"
    path = normalize_analytics_path(payload.get("path"))
    page_title = str(payload.get("pageTitle") or "").strip()[:200]
    item_id = str(payload.get("itemId") or "").strip()[:120]
    item_title = str(payload.get("itemTitle") or "").strip()[:200]
    host_header = str(headers.get("Host") or "")
    referrer = normalize_analytics_referrer(payload.get("referrer"), host_header)

    now = int(time.time() * 1000)
    day_key = get_vn_day_key(now)
    forwarded_for = str(headers.get("X-Forwarded-For") or "").split(",")[0].strip()
    ip = str(headers.get("CF-Connecting-IP") or forwarded_for or client_ip or "127.0.0.1").strip()
    visitor_hash = hashlib.sha256(f"{ip}|{ua}|{day_key}|msmai-v1".encode("utf-8")).hexdigest()[:16]

    device_type = detect_analytics_device(ua)
    browser = detect_analytics_browser(ua)
    country = str(headers.get("CF-IPCountry") or headers.get("X-Analytics-Country") or "").strip()[:16]
    city = str(headers.get("X-Analytics-City") or "").strip()[:80]

    user_role = "guest"
    user_name = ""
    user_class = ""
    try:
        sess = get_session_from_headers(headers)
        if isinstance(sess, dict):
            user_role = "teacher" if sess.get("role") == "teacher" else "student"
            user_name = str(sess.get("name") or "").strip()[:120]
            user_class = str(sess.get("className") or "").strip()[:80]
    except Exception:
        pass

    with VISITS_LOCK:
        conn = open_visits_db()
        try:
            dup = conn.execute(
                """
                SELECT id FROM site_visits
                WHERE visitor_hash = ? AND event_type = ? AND path = ? AND item_id = ? AND visited_at > ?
                LIMIT 1
                """,
                (visitor_hash, event_type, path, item_id, now - ANALYTICS_DEDUPE_MS),
            ).fetchone()
            if dup is not None:
                return

            conn.execute(
                """
                INSERT INTO site_visits (
                  visited_at, day_key, visitor_hash, event_type, path, page_title,
                  item_id, item_title, referrer, device_type, browser, country, city,
                  user_role, user_name, user_class
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                """,
                (
                    now,
                    day_key,
                    visitor_hash,
                    event_type,
                    path,
                    page_title,
                    item_id,
                    item_title,
                    referrer,
                    device_type,
                    browser,
                    country,
                    city,
                    user_role,
                    user_name,
                    user_class,
                ),
            )
            if random.random() < 0.02:
                try:
                    conn.execute(
                        "DELETE FROM site_visits WHERE visited_at < ?",
                        (now - ANALYTICS_RETENTION_MS,),
                    )
                except Exception:
                    pass
            conn.commit()
        finally:
            conn.close()


def query_analytics_summary(range_key: str, include_teacher: bool) -> dict:
    now = int(time.time() * 1000)
    day_range = build_vn_day_range(range_key, now)
    start_day_key = day_range[0]["day"]
    today_key = day_range[-1]["day"]
    online_since = now - ANALYTICS_ONLINE_WINDOW_MS

    teacher_clause = "" if include_teacher else " AND user_role != 'teacher'"
    teacher_where = "" if include_teacher else " WHERE user_role != 'teacher'"

    with VISITS_LOCK:
        conn = open_visits_db()
        try:
            online_row = conn.execute(
                f"SELECT COUNT(DISTINCT visitor_hash) AS cnt FROM site_visits WHERE visited_at >= ?{teacher_clause}",
                (online_since,),
            ).fetchone()

            today_row = conn.execute(
                f"""
                SELECT
                  COALESCE(SUM(CASE WHEN event_type = 'pageview' THEN 1 ELSE 0 END), 0) AS views,
                  COUNT(DISTINCT visitor_hash) AS uniq
                FROM site_visits WHERE day_key = ?{teacher_clause}
                """,
                (today_key,),
            ).fetchone()

            range_row = conn.execute(
                f"""
                SELECT
                  COALESCE(SUM(CASE WHEN event_type = 'pageview' THEN 1 ELSE 0 END), 0) AS range_views,
                  COUNT(DISTINCT visitor_hash) AS range_uniq,
                  COALESCE(SUM(CASE WHEN event_type = 'pageview' AND user_role = 'student' THEN 1 ELSE 0 END), 0) AS student_views,
                  COALESCE(SUM(CASE WHEN event_type = 'pageview' AND user_role = 'guest' THEN 1 ELSE 0 END), 0) AS guest_views,
                  COALESCE(SUM(CASE WHEN event_type = 'item_open' THEN 1 ELSE 0 END), 0) AS item_opens
                FROM site_visits WHERE day_key >= ?{teacher_clause}
                """,
                (start_day_key,),
            ).fetchone()

            total_row = conn.execute(
                f"""
                SELECT
                  COALESCE(SUM(CASE WHEN event_type = 'pageview' THEN 1 ELSE 0 END), 0) AS total_views,
                  COUNT(DISTINCT visitor_hash) AS total_uniq
                FROM site_visits{teacher_where}
                """
            ).fetchone()

            daily_rows = conn.execute(
                f"""
                SELECT
                  day_key,
                  COALESCE(SUM(CASE WHEN event_type = 'pageview' THEN 1 ELSE 0 END), 0) AS views,
                  COUNT(DISTINCT visitor_hash) AS uniq
                FROM site_visits
                WHERE day_key >= ?{teacher_clause}
                GROUP BY day_key
                ORDER BY day_key ASC
                """,
                (start_day_key,),
            ).fetchall()

            top_page_rows = conn.execute(
                f"""
                SELECT path, COUNT(*) AS views, COUNT(DISTINCT visitor_hash) AS uniq
                FROM site_visits
                WHERE day_key >= ? AND event_type = 'pageview'{teacher_clause}
                GROUP BY path
                ORDER BY views DESC, uniq DESC, path ASC
                LIMIT 10
                """,
                (start_day_key,),
            ).fetchall()

            top_item_rows = conn.execute(
                f"""
                SELECT
                  CASE WHEN item_id != '' THEN item_id ELSE item_title END AS item_key,
                  MAX(item_title) AS title,
                  COUNT(*) AS opens,
                  COUNT(DISTINCT visitor_hash) AS uniq
                FROM site_visits
                WHERE day_key >= ? AND event_type = 'item_open' AND (item_id != '' OR item_title != ''){teacher_clause}
                GROUP BY item_key
                ORDER BY opens DESC, uniq DESC
                LIMIT 10
                """,
                (start_day_key,),
            ).fetchall()

            device_rows = conn.execute(
                f"""
                SELECT device_type, COUNT(*) AS views
                FROM site_visits
                WHERE day_key >= ? AND event_type = 'pageview'{teacher_clause}
                GROUP BY device_type
                """,
                (start_day_key,),
            ).fetchall()

            referrer_rows = conn.execute(
                f"""
                SELECT
                  CASE WHEN referrer = '' THEN 'Trực tiếp' ELSE referrer END AS source,
                  COUNT(*) AS views
                FROM site_visits
                WHERE day_key >= ? AND event_type = 'pageview'{teacher_clause}
                GROUP BY source
                ORDER BY views DESC, source ASC
                LIMIT 8
                """,
                (start_day_key,),
            ).fetchall()

            location_rows = conn.execute(
                f"""
                SELECT city, country, COUNT(*) AS views
                FROM site_visits
                WHERE day_key >= ? AND event_type = 'pageview' AND (city != '' OR country != ''){teacher_clause}
                GROUP BY city, country
                ORDER BY views DESC
                LIMIT 8
                """,
                (start_day_key,),
            ).fetchall()

            recent_rows = conn.execute(
                f"""
                SELECT
                  visited_at, day_key, event_type, path, page_title, item_id, item_title,
                  device_type, browser, referrer, country, city, user_role, user_name, user_class
                FROM site_visits
                WHERE day_key >= ?{teacher_clause}
                ORDER BY visited_at DESC, id DESC
                LIMIT 50
                """,
                (start_day_key,),
            ).fetchall()
        finally:
            conn.close()

    daily_map = {
        str(r["day_key"] or ""): {"views": int(r["views"] or 0), "unique": int(r["uniq"] or 0)}
        for r in daily_rows
    }
    daily_series = [
        {
            "day": d["day"],
            "label": d["label"],
            "views": daily_map.get(d["day"], {}).get("views", 0),
            "unique": daily_map.get(d["day"], {}).get("unique", 0),
        }
        for d in day_range
    ]

    top_pages = [
        {
            "path": str(r["path"] or "/"),
            "label": get_analytics_page_label(str(r["path"] or "/")),
            "views": int(r["views"] or 0),
            "unique": int(r["uniq"] or 0),
        }
        for r in top_page_rows
    ]

    top_items = [
        {
            "itemId": str(r["item_key"] or ""),
            "title": str(r["title"] or "").strip() or str(r["item_key"] or ""),
            "opens": int(r["opens"] or 0),
            "unique": int(r["uniq"] or 0),
        }
        for r in top_item_rows
    ]

    devices = {"mobile": 0, "desktop": 0, "tablet": 0}
    for r in device_rows:
        dt = str(r["device_type"] or "desktop").lower()
        cnt = int(r["views"] or 0)
        if dt == "mobile":
            devices["mobile"] += cnt
        elif dt == "tablet":
            devices["tablet"] += cnt
        else:
            devices["desktop"] += cnt

    referrers = [
        {"source": str(r["source"] or "Trực tiếp"), "views": int(r["views"] or 0)}
        for r in referrer_rows
    ]

    locations = []
    for r in location_rows:
        city = str(r["city"] or "").strip()
        country = str(r["country"] or "").strip()
        label = f"{city}, {country}" if (city and country) else (city or country)
        locations.append({"label": label, "views": int(r["views"] or 0)})

    recent_visits = [
        {
            "visitedAt": int(r["visited_at"] or 0),
            "dayKey": str(r["day_key"] or ""),
            "eventType": str(r["event_type"] or "pageview"),
            "path": str(r["path"] or "/"),
            "pageTitle": str(r["page_title"] or ""),
            "itemId": str(r["item_id"] or ""),
            "itemTitle": str(r["item_title"] or ""),
            "deviceType": str(r["device_type"] or "desktop"),
            "browser": str(r["browser"] or ""),
            "referrer": str(r["referrer"] or "Trực tiếp") or "Trực tiếp",
            "country": str(r["country"] or ""),
            "city": str(r["city"] or ""),
            "userRole": str(r["user_role"] or "guest"),
            "userName": str(r["user_name"] or ""),
            "userClass": str(r["user_class"] or ""),
        }
        for r in recent_rows
    ]

    return {
        "ok": True,
        "range": range_key,
        "includeTeacher": include_teacher,
        "generatedAt": now,
        "summary": {
            "onlineNow": int(online_row["cnt"] or 0) if online_row else 0,
            "todayViews": int(today_row["views"] or 0) if today_row else 0,
            "todayUnique": int(today_row["uniq"] or 0) if today_row else 0,
            "rangeViews": int(range_row["range_views"] or 0) if range_row else 0,
            "rangeUnique": int(range_row["range_uniq"] or 0) if range_row else 0,
            "totalViews": int(total_row["total_views"] or 0) if total_row else 0,
            "totalUnique": int(total_row["total_uniq"] or 0) if total_row else 0,
            "studentViews": int(range_row["student_views"] or 0) if range_row else 0,
            "guestViews": int(range_row["guest_views"] or 0) if range_row else 0,
            "itemOpens": int(range_row["item_opens"] or 0) if range_row else 0,
        },
        "dailySeries": daily_series,
        "topPages": top_pages,
        "topItems": top_items,
        "devices": devices,
        "referrers": referrers,
        "locations": locations,
        "recentVisits": recent_visits,
    }


class MsMaiHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        self._skip_default_headers = False
        self._is_static_html = False
        self._frame_policy = None
        super().__init__(*args, directory=BASE_DIR, **kwargs)

    def guess_type(self, path):
        ext = get_file_ext(str(path or "").split("?")[0])
        if ext in MIME_TYPES:
            return MIME_TYPES[ext]
        return "application/octet-stream"

    def list_directory(self, path):
        self.send_html_not_found(is_head=(self.command == "HEAD"))
        return None

    def _send_api_cors_headers(self):
        origin = self.headers.get("Origin") or ""
        host_header = self.headers.get("Host") or ""
        if origin and is_allowed_api_origin(origin, host_header):
            self.send_header("Access-Control-Allow-Origin", origin)
            self.send_header("Vary", "Origin")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header(
            "Access-Control-Allow-Headers",
            "Content-Type, Authorization, X-Session-Token, X-Claim-Token",
        )

    def end_headers(self):
        if getattr(self, "_skip_default_headers", False):
            return super().end_headers()
        self.send_header("Cache-Control", "no-store, no-cache, must-revalidate")
        self.send_header("Content-Language", "vi, en")
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Referrer-Policy", "strict-origin-when-cross-origin")
        if getattr(self, "_is_static_html", False):
            if getattr(self, "_frame_policy", None) == "sameorigin":
                self.send_header("X-Frame-Options", "SAMEORIGIN")
                self.send_header("Content-Security-Policy", HTML_DOCS_CSP)
            else:
                self.send_header("X-Frame-Options", "DENY")
                self.send_header("Content-Security-Policy", PAGE_CSP)
        super().end_headers()

    def do_OPTIONS(self):
        parsed = urlparse(self.path)
        self._skip_default_headers = True
        try:
            self.send_response(204)
            if parsed.path.startswith("/html-apps/") or parsed.path.startswith("/uploads/"):
                self.send_header("Access-Control-Allow-Origin", "*")
                self.send_header("Access-Control-Allow-Methods", "GET, HEAD, OPTIONS")
                self.send_header(
                    "Access-Control-Allow-Headers",
                    "Content-Type, Authorization, X-Session-Token",
                )
                self.send_header("Cross-Origin-Resource-Policy", "cross-origin")
                self.send_header("Access-Control-Max-Age", "86400")
            else:
                self._send_api_cors_headers()
            self.end_headers()
        finally:
            self._skip_default_headers = False

    def send_json(self, status: int, payload: dict):
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self._skip_default_headers = True
        try:
            self.send_response(status)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Content-Length", str(len(body)))
            self.send_header("Cache-Control", "no-store, no-cache, must-revalidate")
            self.send_header("X-Content-Type-Options", "nosniff")
            self.send_header("Referrer-Policy", "strict-origin-when-cross-origin")
            self._send_api_cors_headers()
            self.end_headers()
        finally:
            self._skip_default_headers = False
        self.wfile.write(body)

    def send_html_not_found(self, is_head: bool = False):
        not_found_file = os.path.join(BASE_DIR, "404.html")
        body = b"Not found"
        content_type = "text/plain; charset=utf-8"
        if os.path.isfile(not_found_file):
            try:
                with open(not_found_file, "rb") as f:
                    body = f.read()
                content_type = "text/html; charset=utf-8"
            except OSError:
                body = b"Not found"
                content_type = "text/plain; charset=utf-8"
        self._skip_default_headers = True
        try:
            self.send_response(404)
            self.send_header("Content-Type", content_type)
            self.send_header("Content-Length", str(len(body)))
            self.send_header("Cache-Control", "no-store, no-cache, must-revalidate")
            self.send_header("Content-Language", "vi, en")
            self.send_header("X-Content-Type-Options", "nosniff")
            self.send_header("Referrer-Policy", "strict-origin-when-cross-origin")
            if content_type.startswith("text/html"):
                self.send_header("X-Frame-Options", "DENY")
                self.send_header("Content-Security-Policy", PAGE_CSP)
            self.end_headers()
        finally:
            self._skip_default_headers = False
        if not is_head:
            self.wfile.write(body)

    def send_plain_not_found(self, is_head: bool = False, cross_origin: bool = False):
        body = b"Not found"
        self._skip_default_headers = True
        try:
            self.send_response(404)
            self.send_header("Content-Type", "text/plain; charset=utf-8")
            self.send_header("Content-Length", str(len(body)))
            self.send_header("Cache-Control", "no-store")
            self.send_header("X-Content-Type-Options", "nosniff")
            if cross_origin:
                self.send_header("Access-Control-Allow-Origin", "*")
                self.send_header("Access-Control-Allow-Methods", "GET, HEAD, OPTIONS")
                self.send_header("Cross-Origin-Resource-Policy", "cross-origin")
            self.end_headers()
        finally:
            self._skip_default_headers = False
        if not is_head:
            self.wfile.write(body)

    def handle_html_app_request(self, parsed, is_head: bool = False):
        rest = parsed.path[len("/html-apps/"):]
        if not rest:
            return self.send_plain_not_found(is_head, cross_origin=True)

        if "/" not in rest:
            app_key = unquote(rest)
            if not is_valid_app_key(app_key):
                return self.send_plain_not_found(is_head, cross_origin=True)
            location = f"/html-apps/{app_key}/"
            if parsed.query:
                location = f"{location}?{parsed.query}"
            self._skip_default_headers = True
            try:
                self.send_response(302)
                self.send_header("Location", location)
                self.send_header("Content-Length", "0")
                self.send_header("Cache-Control", "no-store")
                self.send_header("Access-Control-Allow-Origin", "*")
                self.send_header("Access-Control-Allow-Methods", "GET, HEAD, OPTIONS")
                self.send_header("Cross-Origin-Resource-Policy", "cross-origin")
                self.send_header("X-Content-Type-Options", "nosniff")
                self.end_headers()
            finally:
                self._skip_default_headers = False
            return

        raw_app_key, raw_rel = rest.split("/", 1)
        app_key = unquote(raw_app_key)
        if not is_valid_app_key(app_key):
            return self.send_plain_not_found(is_head, cross_origin=True)

        decoded_rel = unquote(raw_rel)
        candidates = []
        if decoded_rel == "":
            candidates = ["index.html", "index.htm"]
        elif decoded_rel.endswith("/"):
            dir_norm = normalize_bundle_path(decoded_rel.rstrip("/"))
            if dir_norm:
                candidates = [f"{dir_norm}/index.html", f"{dir_norm}/index.htm"]
        else:
            rel_norm = normalize_bundle_path(decoded_rel)
            if rel_norm and not is_blocked_app_extension(rel_norm):
                candidates = [rel_norm]

        if not candidates:
            return self.send_plain_not_found(is_head, cross_origin=True)

        rel_path = ""
        target_file = None
        for cand in candidates:
            cand_file = resolve_app_file(app_key, cand)
            if cand_file and os.path.isfile(cand_file):
                rel_path = cand
                target_file = cand_file
                break

        if not target_file:
            return self.send_plain_not_found(is_head, cross_origin=True)

        content_type = guess_content_type(rel_path)
        ext = get_file_ext(rel_path)
        is_html = ext in {".html", ".htm"}
        is_active_non_html = not is_html and (ext in ATTACHMENT_EXTS or content_type == "application/octet-stream")

        body_bytes = None
        content_length = None
        if is_head:
            if not is_html:
                content_length = os.path.getsize(target_file)
        else:
            with open(target_file, "rb") as f:
                raw_bytes = f.read()
            if is_html:
                html_text = decode_html_bytes(raw_bytes)
                body_bytes = inject_html_app_bridge(html_text).encode("utf-8")
            else:
                body_bytes = raw_bytes
            content_length = len(body_bytes)

        self._skip_default_headers = True
        try:
            self.send_response(200)
            self.send_header("Content-Type", content_type)
            if content_length is not None:
                self.send_header("Content-Length", str(content_length))
            self.send_header(
                "Cache-Control",
                "no-store, no-cache, must-revalidate" if is_html else "public, max-age=86400",
            )
            if is_html:
                self.send_header("Pragma", "no-cache")
                self.send_header("Expires", "0")
            self.send_header("Access-Control-Allow-Origin", "*")
            self.send_header("Access-Control-Allow-Methods", "GET, HEAD, OPTIONS")
            self.send_header("Cross-Origin-Resource-Policy", "cross-origin")
            self.send_header("X-Content-Type-Options", "nosniff")
            if is_html:
                self.send_header("Content-Security-Policy", HTML_APP_SANDBOX_CSP)
            elif is_active_non_html:
                self.send_header("Content-Security-Policy", ATTACHMENT_SANDBOX_CSP)
            self.end_headers()
        finally:
            self._skip_default_headers = False
        if not is_head and body_bytes is not None:
            self.wfile.write(body_bytes)

    def handle_upload_request(self, unquoted_path: str, is_head: bool = False):
        file_name = unquoted_path[len("/uploads/"):]
        if (
            not file_name
            or ".." in file_name
            or "/" in file_name
            or "\\" in file_name
            or "\0" in file_name
            or "#" in file_name
            or ":" in file_name
        ):
            return self.send_plain_not_found(is_head, cross_origin=True)

        uploads_root = os.path.realpath(UPLOADS_DIR)
        target_file = os.path.realpath(os.path.join(uploads_root, file_name))
        try:
            if os.path.commonpath([uploads_root, target_file]) != uploads_root or not os.path.isfile(target_file):
                return self.send_plain_not_found(is_head, cross_origin=True)
        except ValueError:
            return self.send_plain_not_found(is_head, cross_origin=True)

        ext = get_file_ext(file_name)
        is_html = ext in {".html", ".htm"}
        content_type = guess_content_type(file_name)
        force_attachment = not is_html and (ext in ATTACHMENT_EXTS or content_type == "application/octet-stream")

        body_bytes = None
        content_length = None
        if is_head:
            if not is_html:
                content_length = os.path.getsize(target_file)
        else:
            with open(target_file, "rb") as f:
                raw_bytes = f.read()
            if is_html:
                html_text = decode_html_bytes(raw_bytes)
                body_bytes = inject_html_app_bridge(html_text).encode("utf-8")
            else:
                body_bytes = raw_bytes
            content_length = len(body_bytes)

        self._skip_default_headers = True
        try:
            self.send_response(200)
            self.send_header("Content-Type", content_type)
            if content_length is not None:
                self.send_header("Content-Length", str(content_length))
            self.send_header(
                "Cache-Control",
                "no-store, no-cache, must-revalidate" if is_html else "public, max-age=86400",
            )
            if is_html:
                self.send_header("Pragma", "no-cache")
                self.send_header("Expires", "0")
            self.send_header("Access-Control-Allow-Origin", "*")
            self.send_header("Access-Control-Allow-Methods", "GET, HEAD, OPTIONS")
            self.send_header("Cross-Origin-Resource-Policy", "cross-origin")
            self.send_header("X-Content-Type-Options", "nosniff")
            if is_html:
                self.send_header("Content-Security-Policy", HTML_APP_SANDBOX_CSP)
            elif force_attachment:
                self.send_header("Content-Security-Policy", ATTACHMENT_SANDBOX_CSP)
                self.send_header(
                    "Content-Disposition",
                    f'attachment; filename="{safe_disposition_filename(file_name)}"',
                )
            self.end_headers()
        finally:
            self._skip_default_headers = False
        if not is_head and body_bytes is not None:
            self.wfile.write(body_bytes)

    def send_redirect_location(self, location: str, status: int = 302, is_head: bool = False):
        self.send_response(status)
        self.send_header("Location", location)
        self.send_header("Content-Length", "0")
        self.end_headers()

    def serve_static_allowlisted(self, unquoted_path: str, is_head: bool = False):
        if unquoted_path.startswith("/uploads/") or unquoted_path == "/uploads":
            return self.handle_upload_request(unquoted_path, is_head=is_head)

        target_file = resolve_allowed_static_file(unquoted_path)
        if not target_file:
            return self.send_html_not_found(is_head=is_head)

        rel_norm = "/" if unquoted_path in ("", "/") else unquoted_path
        clean_key = rel_norm.rstrip("/")
        if rel_norm == "/":
            self.path = "/index.html"
        elif rel_norm in ("/lop-hoc/", "/lop-hoc/index.html"):
            self.path = "/lop-hoc/index.html"
        elif clean_key in CLEAN_HTML_ROUTES:
            self.path = CLEAN_HTML_ROUTES[clean_key]
        else:
            self.path = rel_norm

        low_path = self.path.lower()
        self._is_static_html = low_path.endswith((".html", ".htm"))
        if self._is_static_html and low_path.startswith("/html-docs/"):
            self._frame_policy = "sameorigin"
        elif self._is_static_html:
            self._frame_policy = "deny"
        else:
            self._frame_policy = None
        try:
            return super().do_HEAD() if is_head else super().do_GET()
        finally:
            self._is_static_html = False
            self._frame_policy = None

    def do_HEAD(self):
        parsed = urlparse(self.path)
        if parsed.path in ("/", "/index.html") and parsed.query:
            qs = parse_qs(parsed.query)
            if any(k in qs for k in ("exam", "legal", "lt", "error")):
                return self.send_redirect_location(f"/lop-hoc/?{parsed.query}", 302, is_head=True)
        if parsed.path == "/lop-hoc":
            suffix = f"?{parsed.query}" if parsed.query else ""
            return self.send_redirect_location(f"/lop-hoc/{suffix}", 302, is_head=True)
        if parsed.path.startswith("/html-apps/"):
            return self.handle_html_app_request(parsed, is_head=True)
        unquoted_path = unquote(parsed.path)
        return self.serve_static_allowlisted(unquoted_path, is_head=True)

    def do_GET(self):
        parsed = urlparse(self.path)
        if parsed.path in ("/", "/index.html") and parsed.query:
            qs = parse_qs(parsed.query)
            if any(k in qs for k in ("exam", "legal", "lt", "error")):
                return self.send_redirect_location(f"/lop-hoc/?{parsed.query}", 302)
        if parsed.path == "/lop-hoc":
            suffix = f"?{parsed.query}" if parsed.query else ""
            return self.send_redirect_location(f"/lop-hoc/{suffix}", 302)
        if parsed.path.startswith("/html-apps/"):
            return self.handle_html_app_request(parsed, is_head=False)

        if parsed.path == "/api/health":
            return self.send_json(
                200, {"ok": True, "app": "Ms. Mai Huynh English", "runtime": "local-python"}
            )

        if parsed.path == "/api/social/roster":
            session = get_session_from_headers(self.headers)
            if not session:
                return self.send_json(401, {"ok": False, "error": "Unauthorized"})
            if session.get("role") != "teacher":
                return self.send_json(403, {"ok": False, "error": "Forbidden"})
            try:
                with DB_LOCK:
                    db = load_db()
                    return self.send_json(200, {"ok": True, **build_social_roster(db)})
            except Exception:
                return self.send_json(500, {"ok": False, "error": "Lỗi máy chủ nội bộ. Vui lòng thử lại sau."})

        if parsed.path == "/api/analytics/summary":
            session = get_session_from_headers(self.headers)
            if not session:
                return self.send_json(401, {"ok": False, "error": "Unauthorized"})
            if session.get("role") != "teacher":
                return self.send_json(403, {"ok": False, "error": "Forbidden"})
            qs = parse_qs(parsed.query)
            raw_range = (qs.get("range") or ["7d"])[0].strip().lower()
            range_key = raw_range if raw_range in ("today", "30d") else "7d"
            include_teacher = ((qs.get("includeTeacher") or ["0"])[0].strip() == "1")
            try:
                return self.send_json(200, query_analytics_summary(range_key, include_teacher))
            except Exception:
                return self.send_json(500, {"ok": False, "error": "Lỗi máy chủ nội bộ. Vui lòng thử lại sau."})

        if parsed.path == "/api/public/html-library":
            try:
                with DB_LOCK:
                    db = load_db()
                    base_categories = ensure_public_html_categories(db.get("publicHtmlCategories"))
                    cat_map = {c["id"]: c["label"] for c in base_categories}
                    raw_items = db.get("publicHtmlItems") if isinstance(db.get("publicHtmlItems"), list) else []
                    sanitized_items = []
                    for it in raw_items:
                        clean = sanitize_public_html_item(it, cat_map)
                        if clean is not None:
                            sanitized_items.append(clean)
                    categories = build_public_html_categories_from_db(base_categories, sanitized_items)
                    qs = parse_qs(parsed.query)
                    cid = str((qs.get("reactorId") or [""])[0] or "").strip()
                    sess = None
                    try:
                        sess = get_session_from_headers(self.headers)
                    except Exception:
                        sess = None
                    client_ip = self.client_address[0] if self.client_address else "127.0.0.1"
                    rhash = (
                        compute_reactor_hash(self.headers, client_ip, cid)
                        if (isinstance(sess, dict) and sess.get("code")) or _SAFE_REACTOR_CID_RE.match(cid)
                        else ""
                    )
                    try:
                        rsummary = load_public_reactions_summary(rhash)
                    except Exception:
                        rsummary = {"counts": {}, "mine": {}}
                    return self.send_json(
                        200,
                        {
                            "ok": True,
                            "items": sort_public_html_items_desc(sanitized_items),
                            "categories": categories,
                            "reactions": rsummary["counts"],
                            "myReactions": rsummary["mine"],
                        },
                    )
            except Exception:
                return self.send_json(500, {"ok": False, "error": "Lỗi máy chủ nội bộ. Vui lòng thử lại sau."})

        if parsed.path == "/api/public/collections":
            try:
                with DB_LOCK:
                    db = load_db()
                    base_categories = ensure_collection_categories(db.get("collectionCategories"))
                    cat_map = {c["id"]: c["label"] for c in base_categories}
                    raw_items = db.get("collectionItems") if isinstance(db.get("collectionItems"), list) else []
                    sanitized_items = []
                    for it in raw_items:
                        clean = sanitize_collection_item(it, cat_map)
                        if clean is not None:
                            sanitized_items.append(clean)
                    sorted_items = sort_collection_items_desc(sanitized_items)
                    categories = build_collection_categories_with_counts(base_categories, sorted_items)
                    item_id_set = {it["id"] for it in sorted_items}
                    qs = parse_qs(parsed.query)
                    cid = str((qs.get("reactorId") or [""])[0] or "").strip()
                    sess = None
                    try:
                        sess = get_session_from_headers(self.headers)
                    except Exception:
                        sess = None
                    client_ip = self.client_address[0] if self.client_address else "127.0.0.1"
                    rhash = (
                        compute_reactor_hash(self.headers, client_ip, cid)
                        if (isinstance(sess, dict) and sess.get("code")) or _SAFE_REACTOR_CID_RE.match(cid)
                        else ""
                    )
                    try:
                        rsummary = load_public_reactions_summary(rhash)
                    except Exception:
                        rsummary = {"counts": {}, "mine": {}}
                    reactions = {k: v for k, v in (rsummary.get("counts") or {}).items() if k in item_id_set}
                    my_reactions = {k: v for k, v in (rsummary.get("mine") or {}).items() if k in item_id_set}
                    return self.send_json(
                        200,
                        {
                            "ok": True,
                            "categories": categories,
                            "items": sorted_items,
                            "reactions": reactions,
                            "myReactions": my_reactions,
                        },
                    )
            except Exception:
                return self.send_json(500, {"ok": False, "error": "Lỗi máy chủ nội bộ. Vui lòng thử lại sau."})

        if parsed.path == "/api/public/courses":
            try:
                with DB_LOCK:
                    db = load_db()
                    raw_courses = db.get("courses") if isinstance(db.get("courses"), list) else []
                    now_ms = int(time.time() * 1000)
                    courses = []
                    class_set = set()
                    for c in raw_courses:
                        clean = sanitize_course_for_public_catalog(c, now_ms)
                        if clean is None:
                            continue
                        courses.append(clean)
                        tc = str(clean.get("targetClass") or "").strip()
                        if tc and tc.lower() != "tất cả lớp" and tc.upper() != "ALL":
                            for part in tc.split(","):
                                p = part.strip()
                                if p:
                                    class_set.add(p)
                    classes = sorted(class_set, key=_col_vn_sort_key)
                    return self.send_json(200, {"ok": True, "courses": courses, "classes": classes})
            except Exception:
                return self.send_json(500, {"ok": False, "error": "Lỗi máy chủ nội bộ. Vui lòng thử lại sau."})

        if parsed.path == "/api/public/docs":
            try:
                with DB_LOCK:
                    db = load_db()
                    base_categories = ensure_public_doc_categories(db.get("publicDocCategories"))
                    cat_map = {c["id"]: c["label"] for c in base_categories}
                    raw_items = db.get("publicDocItems") if isinstance(db.get("publicDocItems"), list) else []
                    sanitized_items = []
                    for it in raw_items:
                        clean = sanitize_public_doc_item(it, cat_map)
                        if clean is not None:
                            sanitized_items.append(clean)
                    sorted_items = sort_public_doc_items_desc(sanitized_items)
                    categories = build_public_doc_categories_with_counts(base_categories, sorted_items)
                    item_id_set = {it["id"] for it in sorted_items}
                    qs = parse_qs(parsed.query)
                    cid = str((qs.get("reactorId") or [""])[0] or "").strip()
                    sess = None
                    try:
                        sess = get_session_from_headers(self.headers)
                    except Exception:
                        sess = None
                    client_ip = self.client_address[0] if self.client_address else "127.0.0.1"
                    rhash = (
                        compute_reactor_hash(self.headers, client_ip, cid)
                        if (isinstance(sess, dict) and sess.get("code")) or _SAFE_REACTOR_CID_RE.match(cid)
                        else ""
                    )
                    try:
                        rsummary = load_public_reactions_summary(rhash)
                    except Exception:
                        rsummary = {"counts": {}, "mine": {}}
                    reactions = {k: v for k, v in (rsummary.get("counts") or {}).items() if k in item_id_set}
                    my_reactions = {k: v for k, v in (rsummary.get("mine") or {}).items() if k in item_id_set}
                    return self.send_json(
                        200,
                        {
                            "ok": True,
                            "categories": categories,
                            "items": sorted_items,
                            "reactions": reactions,
                            "myReactions": my_reactions,
                        },
                    )
            except Exception:
                return self.send_json(500, {"ok": False, "error": "Lỗi máy chủ nội bộ. Vui lòng thử lại sau."})

        if parsed.path == "/api/state":
            session = get_session_from_headers(self.headers)
            if not session:
                return self.send_json(401, {"ok": False, "error": "Unauthorized"})

            ensure_dirs()
            try:
                with DB_LOCK:
                    data = load_db()
                if session.get("role") == "teacher":
                    teacher_state = copy.deepcopy(data)
                    if isinstance(teacher_state.get("teacherAccount"), dict):
                        teacher_state["teacherAccount"].pop("password", None)
                    if isinstance(teacher_state.get("students"), list):
                        for stu in teacher_state["students"]:
                            if isinstance(stu, dict):
                                stu.pop("password", None)
                    if not isinstance(teacher_state.get("courseReminders"), list):
                        teacher_state["courseReminders"] = []
                    if not isinstance(teacher_state.get("examReminders"), list):
                        teacher_state["examReminders"] = []
                    if not isinstance(teacher_state.get("classJoinCodes"), dict):
                        teacher_state["classJoinCodes"] = {}
                    if not isinstance(teacher_state.get("joinRequests"), list):
                        teacher_state["joinRequests"] = []
                    if not isinstance(teacher_state.get("loginReminders"), list):
                        teacher_state["loginReminders"] = []
                    if not isinstance(teacher_state.get("publicHtmlItems"), list):
                        teacher_state["publicHtmlItems"] = []
                    teacher_state["publicHtmlCategories"] = ensure_public_html_categories(
                        teacher_state.get("publicHtmlCategories")
                    )
                    try:
                        teacher_state["publicHtmlReactions"] = load_public_reactions_summary("")["counts"]
                    except Exception:
                        teacher_state["publicHtmlReactions"] = {}
                    teacher_state["classLeaderboard"] = compute_class_leaderboard(data, None)
                    exam_lbs, exam_counts = compute_exam_stats(data, None)
                    teacher_state["examLeaderboards"] = exam_lbs
                    teacher_state["examAttemptCounts"] = exam_counts
                    return self.send_json(200, {"exists": True, "state": teacher_state})
                sanitized = sanitize_state_for_student(data, session)
                return self.send_json(200, {"exists": True, "state": sanitized})
            except Exception:
                return self.send_json(500, {"ok": False, "error": "Lỗi máy chủ nội bộ. Vui lòng thử lại sau."})

        if parsed.path.startswith("/api/"):
            return self.send_json(404, {"ok": False, "error": "Endpoint not found"})

        unquoted_path = unquote(parsed.path)
        return self.serve_static_allowlisted(unquoted_path, is_head=False)

    def do_POST(self):
        parsed = urlparse(self.path)
        ensure_dirs()

        raw_len = self.headers.get("Content-Length")
        try:
            length = int(raw_len) if (raw_len is not None and str(raw_len).strip() != "") else 0
        except (ValueError, TypeError):
            return self.send_json(400, {"ok": False, "error": "Invalid Content-Length header"})
        if length < 0:
            return self.send_json(400, {"ok": False, "error": "Invalid Content-Length header"})
        if length > MAX_POST_BODY_BYTES:
            return self.send_json(413, {"ok": False, "error": "Payload too large (max 25 MB)"})

        raw_body = self.rfile.read(length) if length > 0 else b""

        if parsed.path == "/api/login":
            return self.send_json(
                403,
                {
                    "ok": False,
                    "error": "Hệ thống đã chuyển sang đăng nhập bằng Google. Vui lòng dùng tài khoản Google.",
                },
            )

        if parsed.path == "/api/logout":
            token = extract_token_from_headers(self.headers)
            if token:
                with DB_LOCK:
                    SESSIONS.pop(token, None)
            return self.send_json(200, {"ok": True})

        if parsed.path == "/api/analytics/track":
            origin = self.headers.get("Origin") or ""
            host_header = self.headers.get("Host") or ""
            if origin and not is_allowed_analytics_origin(origin, host_header):
                return self.send_json(403, {"ok": False, "error": "Forbidden origin"})
            if len(raw_body) > ANALYTICS_MAX_BODY_BYTES:
                return self.send_json(413, {"ok": False, "error": "Payload too large"})
            payload, ok = parse_json_dict(raw_body)
            if not ok:
                return self.send_json(400, {"ok": False, "error": "Invalid JSON payload"})
            try:
                client_ip = self.client_address[0] if self.client_address else "127.0.0.1"
                record_analytics_visit(payload, self.headers, client_ip)
                return self.send_json(200, {"ok": True})
            except Exception:
                return self.send_json(500, {"ok": False, "error": "Failed to record visit"})

        if parsed.path == "/api/public/reactions":
            origin = self.headers.get("Origin") or ""
            host_header = self.headers.get("Host") or ""
            if origin and not is_allowed_analytics_origin(origin, host_header):
                return self.send_json(403, {"ok": False, "error": "Forbidden origin"})
            payload, ok = parse_json_dict(raw_body)
            if not ok:
                return self.send_json(400, {"ok": False, "error": "Invalid JSON payload"})
            item_id = str(payload.get("itemId") or "").strip()
            if not _SAFE_REACTION_ITEM_RE.match(item_id):
                return self.send_json(400, {"ok": False, "error": "Invalid itemId"})
            reaction = str(payload.get("reaction") or "").strip().lower()
            if reaction and reaction not in PUBLIC_REACTION_SET:
                return self.send_json(400, {"ok": False, "error": "Invalid reaction type"})
            cid = str(payload.get("reactorId") or "").strip()
            try:
                client_ip = self.client_address[0] if self.client_address else "127.0.0.1"
                rhash = compute_reactor_hash(self.headers, client_ip, cid)
                res_obj = toggle_public_reaction(item_id, reaction, rhash)
                return self.send_json(200, res_obj)
            except Exception:
                return self.send_json(500, {"ok": False, "error": "Không thể lưu cảm xúc."})

        if parsed.path == "/api/social/auth":
            payload, ok = parse_json_dict(raw_body)
            if not ok:
                return self.send_json(400, {"ok": False, "error": "Dữ liệu đăng nhập không hợp lệ."})

            raw_provider = str(payload.get("provider") if payload.get("provider") is not None else "google").strip().lower()
            provider = raw_provider or "google"
            if provider != "google":
                return self.send_json(
                    400,
                    {"ok": False, "error": "Hệ thống chỉ hỗ trợ đăng nhập bằng Google."},
                )
            access_token = str(payload.get("accessToken") or "").strip()
            credential = str(payload.get("credential") or "").strip()

            if not access_token and not credential:
                return self.send_json(
                    400,
                    {"ok": False, "error": "Thiếu token xác thực Google. Vui lòng đăng nhập lại."},
                )

            profile = verify_oauth_profile("google", access_token, credential)
            if not profile or not profile.get("socialId"):
                return self.send_json(
                    401,
                    {"ok": False, "error": "Không thể xác thực tài khoản Google. Vui lòng thử lại."},
                )

            social_email = str(profile.get("socialEmail") or profile.get("socialId") or "").strip().lower()
            fallback_name = social_email.split("@")[0] if "@" in social_email else "Học sinh"
            display_name = str(profile.get("displayName") or fallback_name).strip()[:120]
            avatar_url = sanitize_avatar_url(profile.get("avatarUrl")) or ""

            try:
                with DB_LOCK:
                    db = load_db()

                    # 1. Admin / Teacher Match
                    if is_teacher_email(db, social_email):
                        teacher = db.get("teacherAccount")
                        if not isinstance(teacher, dict):
                            teacher = create_default_db()["teacherAccount"]
                            db["teacherAccount"] = teacher
                        teacher["email"] = social_email
                        if not str(teacher.get("avatarUrl") or "").strip() and avatar_url:
                            teacher["avatarUrl"] = avatar_url
                        save_db(db)

                        prune_expired_sessions()
                        token = secrets.token_hex(24)
                        user_session = {
                            "role": "teacher",
                            "code": teacher.get("code") or "COMAI",
                            "name": teacher.get("name") or "Cô Mai Huỳnh",
                            "className": "Quản trị",
                            "socialProvider": "google",
                            "socialDisplayName": display_name,
                            **extract_user_profile(teacher, avatar_url),
                            "createdAt": time.time(),
                        }
                        SESSIONS[token] = user_session
                        return self.send_json(
                            200,
                            {
                                "ok": True,
                                "status": "logged_in",
                                "token": token,
                                "user": user_session,
                            },
                        )

                    # 2. Student Roster Match (non-pending)
                    stu = find_student_by_email(db.get("students"), social_email)
                    if stu and str(stu.get("status") or "").strip().lower() != "pending":
                        now_str = format_datetime_vn()
                        prev_cb = stu.get("claimedBy") if isinstance(stu.get("claimedBy"), dict) else {}
                        stu["status"] = "active"
                        stu["lastLoginAt"] = now_str
                        stu["email"] = social_email
                        stu["claimedBy"] = {
                            "provider": "google",
                            "socialId": social_email,
                            "displayName": display_name,
                            "avatarUrl": avatar_url or str(prev_cb.get("avatarUrl") or "").strip(),
                            "claimedAt": str(prev_cb.get("claimedAt") or "").strip() or now_str,
                        }
                        save_db(db)

                        prune_expired_sessions()
                        token = secrets.token_hex(24)
                        user_session = {
                            "role": "student",
                            "code": stu.get("code"),
                            "name": stu.get("name") or "Học sinh",
                            "className": stu.get("className") or "",
                            "socialProvider": "google",
                            "socialDisplayName": stu["claimedBy"].get("displayName") or display_name,
                            **extract_user_profile(stu, avatar_url),
                            "createdAt": time.time(),
                        }
                        SESSIONS[token] = user_session
                        return self.send_json(
                            200,
                            {
                                "ok": True,
                                "status": "logged_in",
                                "token": token,
                                "user": user_session,
                            },
                        )

                    # 3. Pending Join Request Check
                    pending_req = find_pending_join_request_by_email(db.get("joinRequests"), social_email)
                    claim_payload = {
                        "provider": "google",
                        "socialId": social_email,
                        "socialEmail": social_email,
                        "socialName": display_name,
                        "displayName": display_name,
                        "avatarUrl": avatar_url,
                    }
                    if pending_req:
                        claim_token = create_claim_token(claim_payload, PENDING_CLAIM_TOKEN_TTL_SEC)
                        return self.send_json(
                            200,
                            {
                                "ok": True,
                                "status": "pending_approval",
                                "claimToken": claim_token,
                                "pendingToken": claim_token,
                                "email": social_email,
                                "displayName": display_name,
                                "avatarUrl": avatar_url,
                                "request": copy.deepcopy(pending_req),
                            },
                        )

                    # 4. Not Enrolled
                    claim_token = create_claim_token(claim_payload, CLAIM_TOKEN_TTL_SEC)
                    return self.send_json(
                        200,
                        {
                            "ok": True,
                            "status": "not_enrolled",
                            "claimToken": claim_token,
                            "email": social_email,
                            "displayName": display_name,
                            "avatarUrl": avatar_url,
                        },
                    )
            except Exception:
                return self.send_json(500, {"ok": False, "error": "Lỗi máy chủ nội bộ. Vui lòng thử lại sau."})

        if parsed.path == "/api/social/claim":
            return self.send_json(
                403,
                {
                    "ok": False,
                    "error": "Hệ thống đã chuyển sang đăng nhập bằng email lớp hoặc mã tham gia lớp.",
                },
            )

        if parsed.path == "/api/social/unclaim":
            session = get_session_from_headers(self.headers)
            if not session:
                return self.send_json(401, {"ok": False, "error": "Unauthorized"})
            if session.get("role") != "teacher":
                return self.send_json(403, {"ok": False, "error": "Chỉ Cô Mai mới có quyền mở khóa chọn tên học sinh."})

            payload, ok = parse_json_dict(raw_body)
            if not ok:
                return self.send_json(400, {"ok": False, "error": "Dữ liệu không hợp lệ."})

            stu_id = str(payload.get("studentId") or "").strip()
            stu_code = str(payload.get("studentCode") or "").strip().upper()
            if not stu_id and not stu_code:
                return self.send_json(400, {"ok": False, "error": "Thiếu thông tin học sinh cần mở khóa."})

            try:
                with DB_LOCK:
                    db = load_db()
                    stu = next(
                        (
                            s
                            for s in (db.get("students") or [])
                            if isinstance(s, dict)
                            and (
                                (stu_id and str(s.get("id") or "") == stu_id)
                                or (stu_code and str(s.get("code") or "").strip().upper() == stu_code)
                            )
                        ),
                        None,
                    )
                    if not stu:
                        return self.send_json(404, {"ok": False, "error": "Không tìm thấy học sinh."})
                    target_code_upper = str(stu.get("code") or "").strip().upper()
                    stu.pop("claimedBy", None)
                    save_db(db)
                    if target_code_upper:
                        revoke_user_sessions("student", target_code_upper)
                    return self.send_json(200, {"ok": True})
            except Exception:
                return self.send_json(500, {"ok": False, "error": "Lỗi máy chủ nội bộ. Vui lòng thử lại sau."})

        if parsed.path == "/api/join/request":
            payload, ok = parse_json_dict(raw_body)
            if not ok:
                return self.send_json(400, {"ok": False, "error": "Dữ liệu yêu cầu tham gia lớp không hợp lệ."})

            claim_token = (
                str(payload.get("claimToken") or "").strip()
                or (self.headers.get("X-Claim-Token") or self.headers.get("x-claim-token") or "").strip()
            )
            if not claim_token:
                return self.send_json(
                    401,
                    {
                        "ok": False,
                        "error": "Phiên đăng nhập Google không hợp lệ hoặc đã hết hạn. Vui lòng đăng nhập lại.",
                    },
                )

            verified = peek_claim_token(claim_token)
            if not verified or not verified.get("socialId"):
                return self.send_json(
                    401,
                    {
                        "ok": False,
                        "error": "Phiên đăng nhập Google không hợp lệ hoặc đã hết hạn. Vui lòng đăng nhập lại.",
                    },
                )

            social_email = str(verified.get("socialEmail") or verified.get("socialId") or "").strip().lower()
            verified_avatar = sanitize_avatar_url(verified.get("avatarUrl")) or ""
            norm_input_code = normalize_join_code(payload.get("joinCode"))
            if not norm_input_code or len(norm_input_code) > 32:
                return self.send_json(400, {"ok": False, "error": "Vui lòng nhập mã tham gia lớp hợp lệ."})

            google_display_name = str(
                verified.get("displayName") or verified.get("socialName") or ""
            ).strip()[:100]
            req_name = str(payload.get("name") or "").strip()[:100]
            if len(req_name) < 2:
                return self.send_json(
                    400,
                    {
                        "ok": False,
                        "error": "Vui lòng nhập họ và tên đầy đủ của em để cô Mai biết và duyệt vào lớp.",
                    },
                )

            try:
                with DB_LOCK:
                    db = load_db()
                    now_ms = int(time.time() * 1000)
                    now_str = format_datetime_vn()

                    if is_teacher_email(db, social_email):
                        teacher = db.get("teacherAccount")
                        if not isinstance(teacher, dict):
                            teacher = create_default_db()["teacherAccount"]
                            db["teacherAccount"] = teacher
                        teacher["email"] = social_email
                        if not str(teacher.get("avatarUrl") or "").strip() and verified_avatar:
                            teacher["avatarUrl"] = verified_avatar
                        save_db(db)
                        consume_claim_token(claim_token)
                        prune_expired_sessions()
                        token = secrets.token_hex(24)
                        user_session = {
                            "role": "teacher",
                            "code": teacher.get("code") or "COMAI",
                            "name": teacher.get("name") or "Cô Mai Huỳnh",
                            "className": "Quản trị",
                            "socialProvider": "google",
                            "socialDisplayName": req_name,
                            **extract_user_profile(teacher, verified_avatar),
                            "createdAt": time.time(),
                        }
                        SESSIONS[token] = user_session
                        return self.send_json(
                            200, {"ok": True, "status": "logged_in", "token": token, "user": user_session}
                        )

                    if not isinstance(db.get("students"), list):
                        db["students"] = []
                    if not isinstance(db.get("joinRequests"), list):
                        db["joinRequests"] = []
                    if not isinstance(db.get("classJoinCodes"), dict):
                        db["classJoinCodes"] = {}

                    existing_stu = find_student_by_email(db["students"], social_email)
                    if existing_stu and str(existing_stu.get("status") or "").strip().lower() != "pending":
                        prev_cb = existing_stu.get("claimedBy") if isinstance(existing_stu.get("claimedBy"), dict) else {}
                        existing_stu["status"] = "active"
                        existing_stu["lastLoginAt"] = now_str
                        existing_stu["email"] = social_email
                        existing_stu["claimedBy"] = {
                            "provider": "google",
                            "socialId": social_email,
                            "displayName": req_name,
                            "avatarUrl": verified_avatar or str(prev_cb.get("avatarUrl") or "").strip(),
                            "claimedAt": str(prev_cb.get("claimedAt") or "").strip() or now_str,
                        }
                        db["joinRequests"] = [
                            r
                            for r in db["joinRequests"]
                            if not isinstance(r, dict) or str(r.get("email") or "").strip().lower() != social_email
                        ]
                        save_db(db)
                        consume_claim_token(claim_token)
                        prune_expired_sessions()
                        token = secrets.token_hex(24)
                        user_session = {
                            "role": "student",
                            "code": existing_stu.get("code"),
                            "name": existing_stu.get("name") or "Học sinh",
                            "className": existing_stu.get("className") or "",
                            "socialProvider": "google",
                            "socialDisplayName": req_name,
                            **extract_user_profile(existing_stu, verified_avatar),
                            "createdAt": time.time(),
                        }
                        SESSIONS[token] = user_session
                        return self.send_json(
                            200, {"ok": True, "status": "logged_in", "token": token, "user": user_session}
                        )

                    matched_class_name = ""
                    matched_entry = None
                    for cls_name, entry in db["classJoinCodes"].items():
                        if not isinstance(entry, dict) or not entry.get("code"):
                            continue
                        if normalize_join_code(entry.get("code")) == norm_input_code:
                            matched_class_name = cls_name
                            matched_entry = entry
                            break

                    if not matched_entry:
                        return self.send_json(
                            404,
                            {"ok": False, "error": "Mã tham gia lớp không tồn tại. Vui lòng kiểm tra lại với Cô Mai."},
                        )
                    if matched_entry.get("active") is False:
                        return self.send_json(
                            403,
                            {"ok": False, "error": "Mã tham gia lớp hiện đang tạm tắt. Vui lòng liên hệ Cô Mai."},
                        )
                    if is_join_code_expired(matched_entry, now_ms):
                        return self.send_json(
                            403,
                            {"ok": False, "error": "Mã tham gia lớp đã hết hạn. Vui lòng xin Cô Mai mã mới."},
                        )

                    max_uses = int(matched_entry.get("maxUses") or 0)
                    used_count = int(matched_entry.get("usedCount") or 0)

                    if matched_entry.get("requireApproval") is False:
                        if max_uses > 0 and used_count >= max_uses:
                            return self.send_json(
                                403, {"ok": False, "error": "Mã tham gia lớp đã đạt giới hạn lượt sử dụng."}
                            )
                        if existing_stu:
                            existing_stu["name"] = existing_stu.get("name") or req_name
                            existing_stu["email"] = social_email
                            existing_stu["className"] = matched_class_name
                            existing_stu["status"] = "active"
                            existing_stu["lastLoginAt"] = now_str
                            existing_stu["claimedBy"] = {
                                "provider": "google",
                                "socialId": social_email,
                                "displayName": req_name,
                                "avatarUrl": verified_avatar,
                                "claimedAt": now_str,
                            }
                            stu_obj = existing_stu
                        else:
                            stu_obj = {
                                "id": f"stu-{now_ms}-{secrets.token_hex(3)}",
                                "code": generate_student_code(db["students"]),
                                "name": req_name,
                                "email": social_email,
                                "className": matched_class_name,
                                "sbd": "",
                                "status": "active",
                                "lastLoginAt": now_str,
                                "createdAt": now_str,
                                "claimedBy": {
                                    "provider": "google",
                                    "socialId": social_email,
                                    "displayName": req_name,
                                    "avatarUrl": verified_avatar,
                                    "claimedAt": now_str,
                                },
                            }
                            db["students"].append(stu_obj)
                        db["joinRequests"] = [
                            r
                            for r in db["joinRequests"]
                            if not isinstance(r, dict) or str(r.get("email") or "").strip().lower() != social_email
                        ]
                        matched_entry["usedCount"] = used_count + 1
                        save_db(db)
                        consume_claim_token(claim_token)
                        prune_expired_sessions()
                        token = secrets.token_hex(24)
                        user_session = {
                            "role": "student",
                            "code": stu_obj.get("code"),
                            "name": stu_obj.get("name") or "Học sinh",
                            "className": stu_obj.get("className") or "",
                            "socialProvider": "google",
                            "socialDisplayName": req_name,
                            **extract_user_profile(stu_obj, verified_avatar),
                            "createdAt": time.time(),
                        }
                        SESSIONS[token] = user_session
                        return self.send_json(
                            200, {"ok": True, "status": "logged_in", "token": token, "user": user_session}
                        )

                    existing_req = find_pending_join_request_by_email(db["joinRequests"], social_email)
                    if existing_req:
                        existing_req["name"] = req_name
                        existing_req["googleDisplayName"] = google_display_name or str(
                            existing_req.get("googleDisplayName") or ""
                        )
                        existing_req["avatarUrl"] = verified_avatar or str(existing_req.get("avatarUrl") or "")
                        existing_req["className"] = matched_class_name
                        existing_req["joinCode"] = matched_entry.get("code")
                        existing_req["status"] = "pending"
                        req_obj = copy.deepcopy(existing_req)
                    else:
                        if max_uses > 0 and used_count >= max_uses:
                            return self.send_json(
                                403, {"ok": False, "error": "Mã tham gia lớp đã đạt giới hạn lượt sử dụng."}
                            )
                        req_obj = {
                            "id": f"jreq-{now_ms}-{secrets.token_hex(3)}",
                            "email": social_email,
                            "name": req_name,
                            "googleDisplayName": google_display_name,
                            "avatarUrl": verified_avatar,
                            "className": matched_class_name,
                            "joinCode": matched_entry.get("code"),
                            "status": "pending",
                            "createdAt": now_str,
                            "createdAtMs": now_ms,
                        }
                        db["joinRequests"].append(req_obj)
                        matched_entry["usedCount"] = used_count + 1
                    save_db(db)

                    refreshed_token = refresh_claim_token(
                        claim_token,
                        {
                            "provider": "google",
                            "socialId": social_email,
                            "socialEmail": social_email,
                            "socialName": req_name,
                            "displayName": req_name,
                            "avatarUrl": verified_avatar,
                        },
                        PENDING_CLAIM_TOKEN_TTL_SEC,
                    )
                    return self.send_json(
                        200,
                        {
                            "ok": True,
                            "status": "pending_approval",
                            "claimToken": refreshed_token,
                            "pendingToken": refreshed_token,
                            "request": copy.deepcopy(req_obj),
                        },
                    )
            except Exception:
                return self.send_json(500, {"ok": False, "error": "Lỗi máy chủ nội bộ. Vui lòng thử lại sau."})

        if parsed.path == "/api/join/check":
            payload, ok = parse_json_dict(raw_body)
            if not ok:
                return self.send_json(400, {"ok": False, "error": "Dữ liệu kiểm tra trạng thái không hợp lệ."})

            claim_token = (
                str(payload.get("claimToken") or "").strip()
                or (self.headers.get("X-Claim-Token") or self.headers.get("x-claim-token") or "").strip()
            )
            if not claim_token:
                return self.send_json(
                    401,
                    {
                        "ok": False,
                        "error": "Phiên chờ duyệt không hợp lệ hoặc đã hết hạn. Vui lòng đăng nhập lại bằng Google.",
                    },
                )

            verified = peek_claim_token(claim_token)
            if not verified or not verified.get("socialId"):
                return self.send_json(
                    401,
                    {
                        "ok": False,
                        "error": "Phiên chờ duyệt không hợp lệ hoặc đã hết hạn. Vui lòng đăng nhập lại bằng Google.",
                    },
                )

            social_email = str(verified.get("socialEmail") or verified.get("socialId") or "").strip().lower()
            fallback_name = social_email.split("@")[0] if "@" in social_email else "Học sinh"
            display_name = str(verified.get("displayName") or verified.get("socialName") or fallback_name).strip()[:120]
            avatar_url = sanitize_avatar_url(verified.get("avatarUrl")) or ""

            try:
                with DB_LOCK:
                    db = load_db()

                    if is_teacher_email(db, social_email):
                        teacher = db.get("teacherAccount")
                        if not isinstance(teacher, dict):
                            teacher = create_default_db()["teacherAccount"]
                            db["teacherAccount"] = teacher
                        teacher["email"] = social_email
                        if not str(teacher.get("avatarUrl") or "").strip() and avatar_url:
                            teacher["avatarUrl"] = avatar_url
                        save_db(db)
                        consume_claim_token(claim_token)
                        prune_expired_sessions()
                        token = secrets.token_hex(24)
                        user_session = {
                            "role": "teacher",
                            "code": teacher.get("code") or "COMAI",
                            "name": teacher.get("name") or "Cô Mai Huỳnh",
                            "className": "Quản trị",
                            "socialProvider": "google",
                            "socialDisplayName": display_name,
                            **extract_user_profile(teacher, avatar_url),
                            "createdAt": time.time(),
                        }
                        SESSIONS[token] = user_session
                        return self.send_json(
                            200, {"ok": True, "status": "logged_in", "token": token, "user": user_session}
                        )

                    stu = find_student_by_email(db.get("students"), social_email)
                    if stu and str(stu.get("status") or "").strip().lower() != "pending":
                        now_str = format_datetime_vn()
                        prev_cb = stu.get("claimedBy") if isinstance(stu.get("claimedBy"), dict) else {}
                        stu["status"] = "active"
                        stu["lastLoginAt"] = now_str
                        stu["email"] = social_email
                        stu["claimedBy"] = {
                            "provider": "google",
                            "socialId": social_email,
                            "displayName": display_name or str(stu.get("name") or "").strip(),
                            "avatarUrl": avatar_url or str(prev_cb.get("avatarUrl") or "").strip(),
                            "claimedAt": str(prev_cb.get("claimedAt") or "").strip() or now_str,
                        }
                        save_db(db)
                        consume_claim_token(claim_token)
                        prune_expired_sessions()
                        token = secrets.token_hex(24)
                        user_session = {
                            "role": "student",
                            "code": stu.get("code"),
                            "name": stu.get("name") or "Học sinh",
                            "className": stu.get("className") or "",
                            "socialProvider": "google",
                            "socialDisplayName": stu["claimedBy"].get("displayName") or display_name,
                            **extract_user_profile(stu, avatar_url),
                            "createdAt": time.time(),
                        }
                        SESSIONS[token] = user_session
                        return self.send_json(
                            200, {"ok": True, "status": "logged_in", "token": token, "user": user_session}
                        )

                    pending_req = find_pending_join_request_by_email(db.get("joinRequests"), social_email)
                    if pending_req:
                        refreshed_token = refresh_claim_token(claim_token, None, PENDING_CLAIM_TOKEN_TTL_SEC)
                        return self.send_json(
                            200,
                            {
                                "ok": True,
                                "status": "pending_approval",
                                "claimToken": refreshed_token,
                                "request": copy.deepcopy(pending_req),
                            },
                        )

                    return self.send_json(
                        200,
                        {
                            "ok": True,
                            "status": "rejected",
                            "error": "Yêu cầu của em chưa được duyệt hoặc đã bị từ chối.",
                        },
                    )
            except Exception:
                return self.send_json(500, {"ok": False, "error": "Lỗi máy chủ nội bộ. Vui lòng thử lại sau."})

        if parsed.path == "/api/join/approve":
            session = get_session_from_headers(self.headers)
            if not session:
                return self.send_json(401, {"ok": False, "error": "Unauthorized"})
            if session.get("role") != "teacher":
                return self.send_json(403, {"ok": False, "error": "Forbidden"})

            payload, ok = parse_json_dict(raw_body)
            if not ok:
                return self.send_json(400, {"ok": False, "error": "Dữ liệu duyệt yêu cầu không hợp lệ."})

            approve_all = payload.get("approveAll") is True
            request_id = str(payload.get("requestId") or "").strip()
            filter_class = str(payload.get("className") or "").strip()
            filter_class_norm = (
                normalize_class_token(filter_class)
                if (filter_class and filter_class.lower() not in IGNORED_CLASS_TOKENS)
                else ""
            )

            if not approve_all and not request_id:
                return self.send_json(400, {"ok": False, "error": "Thiếu requestId hoặc approveAll."})

            try:
                with DB_LOCK:
                    db = load_db()
                    if not isinstance(db.get("joinRequests"), list):
                        db["joinRequests"] = []
                    if not isinstance(db.get("students"), list):
                        db["students"] = []

                    to_approve = []
                    remaining = []
                    for req in db["joinRequests"]:
                        if not isinstance(req, dict):
                            continue
                        matches = (
                            (not filter_class_norm or normalize_class_token(req.get("className")) == filter_class_norm)
                            if approve_all
                            else (str(req.get("id") or "") == request_id)
                        )
                        if matches:
                            to_approve.append(req)
                        else:
                            remaining.append(req)

                    if not approve_all and not to_approve:
                        return self.send_json(404, {"ok": False, "error": "Không tìm thấy yêu cầu chờ duyệt."})

                    now_ms = int(time.time() * 1000)
                    now_str = format_datetime_vn()
                    students_added = []
                    for idx, req in enumerate(to_approve):
                        req_email = str(req.get("email") or "").strip().lower()
                        if not req_email:
                            continue
                        fallback_nm = req_email.split("@")[0] if "@" in req_email else "Học sinh"
                        req_name = str(req.get("name") or "").strip() or fallback_nm
                        req_avatar = sanitize_avatar_url(req.get("avatarUrl")) or ""
                        req_class = str(req.get("className") or "").strip()

                        existing_stu = find_student_by_email(db["students"], req_email)
                        if existing_stu:
                            if existing_stu.get("status") == "pending" or not existing_stu.get("name"):
                                existing_stu["name"] = req_name or existing_stu.get("name")
                            existing_stu["email"] = req_email
                            if req_class and not existing_stu.get("className"):
                                existing_stu["className"] = req_class
                            if not existing_stu.get("status") or existing_stu.get("status") == "pending":
                                existing_stu["status"] = "never_logged_in"
                            prev_cb = existing_stu.get("claimedBy") if isinstance(existing_stu.get("claimedBy"), dict) else {}
                            existing_stu["claimedBy"] = {
                                "provider": "google",
                                "socialId": req_email,
                                "displayName": req_name,
                                "avatarUrl": req_avatar or str(prev_cb.get("avatarUrl") or "").strip(),
                                "claimedAt": str(prev_cb.get("claimedAt") or "").strip() or now_str,
                            }
                            clean_stu = copy.deepcopy(existing_stu)
                            clean_stu.pop("password", None)
                            students_added.append(clean_stu)
                        else:
                            new_stu = {
                                "id": f"stu-{now_ms + idx}-{secrets.token_hex(3)}",
                                "code": generate_student_code(db["students"]),
                                "name": req_name,
                                "email": req_email,
                                "className": req_class,
                                "sbd": "",
                                "status": "never_logged_in",
                                "claimedBy": {
                                    "provider": "google",
                                    "socialId": req_email,
                                    "displayName": req_name,
                                    "avatarUrl": req_avatar,
                                    "claimedAt": now_str,
                                },
                                "createdAt": now_str,
                            }
                            db["students"].append(new_stu)
                            students_added.append(copy.deepcopy(new_stu))

                    db["joinRequests"] = remaining
                    save_db(db)
                    return self.send_json(
                        200,
                        {
                            "ok": True,
                            "approvedCount": len(students_added),
                            "studentsAdded": students_added,
                            "joinRequests": copy.deepcopy(db["joinRequests"]),
                        },
                    )
            except Exception:
                return self.send_json(500, {"ok": False, "error": "Lỗi máy chủ nội bộ. Vui lòng thử lại sau."})

        if parsed.path == "/api/join/reject":
            session = get_session_from_headers(self.headers)
            if not session:
                return self.send_json(401, {"ok": False, "error": "Unauthorized"})
            if session.get("role") != "teacher":
                return self.send_json(403, {"ok": False, "error": "Forbidden"})

            payload, ok = parse_json_dict(raw_body)
            if not ok:
                return self.send_json(400, {"ok": False, "error": "Dữ liệu từ chối yêu cầu không hợp lệ."})

            request_id = str(payload.get("requestId") or "").strip()
            if not request_id:
                return self.send_json(400, {"ok": False, "error": "Thiếu mã yêu cầu (requestId)."})

            try:
                with DB_LOCK:
                    db = load_db()
                    if not isinstance(db.get("joinRequests"), list):
                        db["joinRequests"] = []
                    before_len = len(db["joinRequests"])
                    db["joinRequests"] = [
                        r
                        for r in db["joinRequests"]
                        if not isinstance(r, dict) or str(r.get("id") or "") != request_id
                    ]
                    if len(db["joinRequests"]) == before_len:
                        return self.send_json(404, {"ok": False, "error": "Không tìm thấy yêu cầu chờ duyệt."})
                    save_db(db)
                    return self.send_json(200, {"ok": True, "joinRequests": copy.deepcopy(db["joinRequests"])})
            except Exception:
                return self.send_json(500, {"ok": False, "error": "Lỗi máy chủ nội bộ. Vui lòng thử lại sau."})

        if parsed.path == "/api/class/join-code":
            session = get_session_from_headers(self.headers)
            if not session:
                return self.send_json(401, {"ok": False, "error": "Unauthorized"})
            if session.get("role") != "teacher":
                return self.send_json(403, {"ok": False, "error": "Forbidden"})

            payload, ok = parse_json_dict(raw_body)
            if not ok:
                return self.send_json(400, {"ok": False, "error": "Dữ liệu JSON không hợp lệ."})

            class_name = str(payload.get("className") or "").strip()
            if not class_name or len(class_name) > 80 or class_name in FORBIDDEN_KEYS:
                return self.send_json(400, {"ok": False, "error": "Tên lớp (className) không hợp lệ."})

            action = str(payload.get("action") or "ensure").strip().lower()
            if action not in {"regenerate", "update", "ensure"}:
                return self.send_json(400, {"ok": False, "error": "Hành động (action) không hợp lệ."})

            has_max_uses = "maxUses" in payload
            parsed_max_uses = None
            if has_max_uses:
                raw_max = payload.get("maxUses")
                if raw_max is None or raw_max == "":
                    parsed_max_uses = 0
                elif isinstance(raw_max, bool):
                    return self.send_json(400, {"ok": False, "error": "Giới hạn lượt sử dụng (maxUses) không hợp lệ."})
                else:
                    try:
                        n_float = float(raw_max)
                        if not math.isfinite(n_float) or not n_float.is_integer() or n_float < 0 or n_float > 10000:
                            return self.send_json(
                                400, {"ok": False, "error": "Giới hạn lượt sử dụng (maxUses) không hợp lệ."}
                            )
                        parsed_max_uses = int(n_float)
                    except (ValueError, TypeError):
                        return self.send_json(
                            400, {"ok": False, "error": "Giới hạn lượt sử dụng (maxUses) không hợp lệ."}
                        )

            has_expires_update = False
            computed_expires_at = None
            if "expiresInDays" in payload:
                has_expires_update = True
                raw_days = payload.get("expiresInDays")
                if raw_days is None or raw_days == "" or raw_days == 0 or raw_days == "0":
                    computed_expires_at = None
                elif isinstance(raw_days, bool):
                    return self.send_json(400, {"ok": False, "error": "Số ngày hết hạn (expiresInDays) không hợp lệ."})
                else:
                    try:
                        d_val = float(raw_days)
                        if not math.isfinite(d_val) or d_val < 0 or d_val > 3650:
                            return self.send_json(
                                400, {"ok": False, "error": "Số ngày hết hạn (expiresInDays) không hợp lệ."}
                            )
                        computed_expires_at = None if d_val == 0 else format_datetime_vn(time.time() + d_val * 86400.0)
                    except (ValueError, TypeError):
                        return self.send_json(
                            400, {"ok": False, "error": "Số ngày hết hạn (expiresInDays) không hợp lệ."}
                        )
            elif "expiresAt" in payload:
                has_expires_update = True
                raw_exp = payload.get("expiresAt")
                computed_expires_at = None if (raw_exp is None or raw_exp == "") else str(raw_exp).strip()[:64]

            try:
                with DB_LOCK:
                    db = load_db()
                    if not isinstance(db.get("classJoinCodes"), dict):
                        db["classJoinCodes"] = {}
                    existing = (
                        db["classJoinCodes"].get(class_name)
                        if isinstance(db["classJoinCodes"].get(class_name), dict)
                        else None
                    )
                    now_str = format_datetime_vn()

                    def _existing_int(obj, key, default):
                        v = obj.get(key) if isinstance(obj, dict) else None
                        if isinstance(v, int) and not isinstance(v, bool):
                            return v
                        return default

                    if action == "ensure" and existing and existing.get("code"):
                        entry = {
                            "code": str(existing["code"]),
                            "active": existing.get("active") is not False,
                            "requireApproval": existing.get("requireApproval") is not False,
                            "maxUses": _existing_int(existing, "maxUses", 100),
                            "usedCount": _existing_int(existing, "usedCount", 0),
                            "expiresAt": existing.get("expiresAt", None),
                            "createdAt": str(existing.get("createdAt") or now_str),
                        }
                    elif action == "regenerate" or not existing or not existing.get("code"):
                        base_active = (
                            payload["active"]
                            if isinstance(payload.get("active"), bool)
                            else (existing.get("active") is not False if existing else True)
                        )
                        base_req_app = (
                            payload["requireApproval"]
                            if isinstance(payload.get("requireApproval"), bool)
                            else (existing.get("requireApproval") is not False if existing else True)
                        )
                        base_max_uses = (
                            parsed_max_uses
                            if has_max_uses
                            else _existing_int(existing, "maxUses", 100)
                        )
                        base_expires = (
                            computed_expires_at
                            if has_expires_update
                            else (existing.get("expiresAt", None) if existing else None)
                        )
                        entry = {
                            "code": generate_class_join_code(class_name, db["classJoinCodes"]),
                            "active": base_active,
                            "requireApproval": base_req_app,
                            "maxUses": base_max_uses,
                            "usedCount": 0,
                            "expiresAt": base_expires,
                            "createdAt": now_str,
                        }
                    else:
                        entry = {
                            "code": str(existing["code"]),
                            "active": (
                                payload["active"]
                                if isinstance(payload.get("active"), bool)
                                else existing.get("active") is not False
                            ),
                            "requireApproval": (
                                payload["requireApproval"]
                                if isinstance(payload.get("requireApproval"), bool)
                                else existing.get("requireApproval") is not False
                            ),
                            "maxUses": parsed_max_uses if has_max_uses else _existing_int(existing, "maxUses", 100),
                            "usedCount": _existing_int(existing, "usedCount", 0),
                            "expiresAt": computed_expires_at if has_expires_update else existing.get("expiresAt", None),
                            "createdAt": str(existing.get("createdAt") or now_str),
                        }

                    db["classJoinCodes"][class_name] = entry
                    save_db(db)
                    return self.send_json(
                        200,
                        {
                            "ok": True,
                            "className": class_name,
                            "joinCode": copy.deepcopy(entry),
                            "classJoinCodes": copy.deepcopy(db["classJoinCodes"]),
                        },
                    )
            except Exception:
                return self.send_json(500, {"ok": False, "error": "Lỗi máy chủ nội bộ. Vui lòng thử lại sau."})

        if parsed.path == "/api/students/remind-login":
            session = get_session_from_headers(self.headers)
            if not session:
                return self.send_json(401, {"ok": False, "error": "Unauthorized"})
            if session.get("role") != "teacher":
                return self.send_json(403, {"ok": False, "error": "Forbidden"})

            payload, ok = parse_json_dict(raw_body)
            if not ok:
                return self.send_json(400, {"ok": False, "error": "Dữ liệu JSON không hợp lệ."})

            raw_cls = payload.get("className")
            class_name = raw_cls.strip()[:80] if isinstance(raw_cls, str) else ""
            filter_class_norm = (
                normalize_class_token(class_name)
                if (class_name and class_name.lower() not in IGNORED_CLASS_TOKENS)
                else ""
            )

            explicit_emails = None
            if "studentEmails" in payload and payload.get("studentEmails") is not None:
                raw_emails = payload.get("studentEmails")
                if (
                    not isinstance(raw_emails, list)
                    or len(raw_emails) > 500
                    or not all(isinstance(e, str) and len(e.strip()) <= 160 for e in raw_emails)
                ):
                    return self.send_json(
                        400, {"ok": False, "error": "Danh sách email học sinh (studentEmails) không hợp lệ."}
                    )
                seen_em = set()
                explicit_emails = []
                for e in raw_emails:
                    clean_e = e.strip().lower()
                    if not clean_e or clean_e in seen_em:
                        continue
                    seen_em.add(clean_e)
                    explicit_emails.append(clean_e)

            try:
                with DB_LOCK:
                    db = load_db()
                    if not isinstance(db.get("loginReminders"), list):
                        db["loginReminders"] = []

                    target_emails = explicit_emails
                    if not target_emails:
                        seen_em = set()
                        target_emails = []
                        for s in (db.get("students") if isinstance(db.get("students"), list) else []):
                            if not isinstance(s, dict):
                                continue
                            if filter_class_norm and normalize_class_token(s.get("className")) != filter_class_norm:
                                continue
                            st = str(s.get("status") or "").strip().lower()
                            is_never_logged_in = st == "never_logged_in" or (not s.get("lastLoginAt") and st != "active")
                            if not is_never_logged_in:
                                continue
                            cb = s.get("claimedBy") if isinstance(s.get("claimedBy"), dict) else {}
                            em = str(s.get("email") or cb.get("socialId") or "").strip().lower()
                            if em and em not in seen_em:
                                seen_em.add(em)
                                target_emails.append(em)

                    now_ms = int(time.time() * 1000)
                    reminder = {
                        "id": f"lrem-{now_ms}-{secrets.token_hex(3)}",
                        "className": class_name or "ALL",
                        "studentEmails": target_emails,
                        "count": len(target_emails),
                        "sentBy": str(session.get("code") or "").strip() or "COMAI",
                        "sentAt": format_datetime_vn(),
                        "createdAtMs": now_ms,
                    }
                    db["loginReminders"].append(reminder)
                    if len(db["loginReminders"]) > MAX_LOGIN_REMINDERS:
                        db["loginReminders"] = db["loginReminders"][-MAX_LOGIN_REMINDERS:]
                    save_db(db)
                    return self.send_json(200, {"ok": True, "count": len(target_emails), "reminder": reminder})
            except Exception:
                return self.send_json(500, {"ok": False, "error": "Lỗi máy chủ nội bộ. Vui lòng thử lại sau."})

        if parsed.path == "/api/account/avatar":
            session = get_session_from_headers(self.headers)
            if not session:
                return self.send_json(401, {"ok": False, "error": "Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại."})

            content_type = self.headers.get("Content-Type", "")
            try:
                if "application/json" in content_type:
                    payload, ok = parse_json_dict(raw_body)
                    if not ok:
                        return self.send_json(400, {"ok": False, "error": "Dữ liệu ảnh JSON không hợp lệ."})
                    orig_name = str(payload.get("filename") or "avatar.png").strip()
                    raw_val = payload.get("dataUrl") or payload.get("base64") or ""
                    if not isinstance(raw_val, str) or not raw_val.strip():
                        return self.send_json(400, {"ok": False, "error": "Dữ liệu ảnh trống."})
                    b64_data = raw_val
                    if "," in b64_data and b64_data.startswith("data:"):
                        b64_data = b64_data.split(",", 1)[1]
                    b64_data = re.sub(r"\s+", "", b64_data)
                    if not b64_data:
                        return self.send_json(400, {"ok": False, "error": "Dữ liệu ảnh trống."})
                    if len(b64_data) % 4 in (2, 3):
                        b64_data += "=" * (4 - (len(b64_data) % 4))
                    file_bytes = base64.b64decode(b64_data, validate=True)
                elif "multipart/form-data" in content_type:
                    header_bytes = (
                        f"Content-Type: {content_type}\r\nMIME-Version: 1.0\r\n\r\n"
                    ).encode("utf-8")
                    msg = BytesParser(policy=email_policy).parsebytes(header_bytes + raw_body)
                    orig_name = "avatar.png"
                    file_bytes = b""
                    for part in msg.iter_parts():
                        if part.get_filename():
                            orig_name = part.get_filename()
                            file_bytes = part.get_payload(decode=True) or b""
                            break
                    if not file_bytes:
                        return self.send_json(400, {"ok": False, "error": "Không tìm thấy tệp ảnh tải lên."})
                else:
                    return self.send_json(400, {"ok": False, "error": "Định dạng tải lên không được hỗ trợ."})
            except Exception:
                return self.send_json(400, {"ok": False, "error": "Không thể đọc dữ liệu ảnh đại diện."})

            err_status, err_msg = validate_avatar_bytes(file_bytes, orig_name)
            if err_status:
                return self.send_json(err_status, {"ok": False, "error": err_msg})

            try:
                with DB_LOCK:
                    db = load_db()
                    role = session.get("role")
                    code_upper = str(session.get("code") or "").strip().upper()
                    if role == "teacher":
                        target_rec = db.get("teacherAccount")
                        if not isinstance(target_rec, dict):
                            target_rec = create_default_db()["teacherAccount"]
                            db["teacherAccount"] = target_rec
                    else:
                        target_rec = next(
                            (
                                s
                                for s in (db.get("students") or [])
                                if isinstance(s, dict) and str(s.get("code") or "").strip().upper() == code_upper
                            ),
                            None,
                        )
                        if not target_rec:
                            return self.send_json(404, {"ok": False, "error": "Không tìm thấy hồ sơ học sinh."})

                    safe_name = sanitize_filename(orig_name)
                    stored_name = f"avatar_{int(time.time() * 1000)}_{secrets.token_hex(4)}_{safe_name}"
                    dest_path = os.path.join(UPLOADS_DIR, stored_name)
                    with open(dest_path, "wb") as f:
                        f.write(file_bytes)

                    prev_avatar_url = str(target_rec.get("avatarUrl") or "").strip()
                    avatar_url = f"/uploads/{stored_name}"
                    target_rec["avatarUrl"] = avatar_url
                    save_db(db)

                    if (
                        prev_avatar_url
                        and prev_avatar_url != avatar_url
                        and prev_avatar_url.startswith("/uploads/avatar_")
                    ):
                        old_name = prev_avatar_url[len("/uploads/"):]
                        if old_name and "/" not in old_name and ".." not in old_name and "\\" not in old_name:
                            old_path = os.path.join(UPLOADS_DIR, old_name)
                            if os.path.isfile(old_path):
                                try:
                                    os.unlink(old_path)
                                except OSError:
                                    pass

                    prof = extract_user_profile(target_rec)
                    for sess_val in SESSIONS.values():
                        if (
                            isinstance(sess_val, dict)
                            and sess_val.get("role") == role
                            and str(sess_val.get("code") or "").strip().upper() == code_upper
                        ):
                            sess_val.update(prof)
                    updated_user = dict(session)
                    updated_user.update(prof)
                    return self.send_json(200, {"ok": True, "url": avatar_url, "user": updated_user})
            except Exception:
                return self.send_json(500, {"ok": False, "error": "Lỗi máy chủ nội bộ. Vui lòng thử lại sau."})

        if parsed.path == "/api/account/update":
            session = get_session_from_headers(self.headers)
            if not session:
                return self.send_json(401, {"ok": False, "error": "Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại."})

            payload, ok = parse_json_dict(raw_body)
            if not ok:
                return self.send_json(400, {"ok": False, "error": "Dữ liệu gửi lên không hợp lệ."})

            new_name = str(payload.get("name") or "").strip()
            current_pw = str(payload.get("currentPassword") or "").strip()
            new_pw = str(payload.get("newPassword") or "").strip()
            if "name" in payload and not new_name:
                return self.send_json(400, {"ok": False, "error": "Vui lòng nhập họ và tên hiển thị."})
            if len(new_name) > 100:
                return self.send_json(400, {"ok": False, "error": "Họ và tên quá dài (tối đa 100 ký tự)."})
            if len(current_pw) > 128:
                return self.send_json(403, {"ok": False, "error": "Mật khẩu hiện tại chưa chính xác."})

            profile_updates, prof_err = normalize_profile_payload(payload)
            if prof_err:
                return self.send_json(400, {"ok": False, "error": prof_err})

            if not new_name and not new_pw and not profile_updates:
                return self.send_json(400, {"ok": False, "error": "Không có thông tin mới để cập nhật."})
            if new_pw and (len(new_pw) < 4 or len(new_pw) > 128):
                return self.send_json(400, {"ok": False, "error": "Mật khẩu mới cần có từ 4 đến 128 ký tự."})

            caller_token = extract_token_from_headers(self.headers)
            try:
                with DB_LOCK:
                    db = load_db()
                    role = session.get("role")
                    code_upper = str(session.get("code") or "").strip().upper()
                    updated_name = session.get("name") or ""

                    if role == "teacher":
                        target_rec = db.get("teacherAccount")
                        if not isinstance(target_rec, dict):
                            target_rec = create_default_db()["teacherAccount"]
                            db["teacherAccount"] = target_rec
                        if new_pw:
                            if not verify_password(current_pw, str(target_rec.get("password") or "").strip()):
                                return self.send_json(403, {"ok": False, "error": "Mật khẩu hiện tại chưa chính xác."})
                            target_rec["password"] = hash_password_pbkdf2(new_pw)
                        if new_name:
                            target_rec["name"] = new_name
                        target_rec.update(profile_updates)
                        updated_name = target_rec.get("name") or updated_name
                    else:
                        target_rec = next(
                            (
                                s
                                for s in (db.get("students") or [])
                                if isinstance(s, dict) and str(s.get("code") or "").strip().upper() == code_upper
                            ),
                            None,
                        )
                        if not target_rec:
                            return self.send_json(404, {"ok": False, "error": "Không tìm thấy hồ sơ học sinh."})
                        if new_pw:
                            if not verify_password(current_pw, str(target_rec.get("password") or "").strip()):
                                return self.send_json(403, {"ok": False, "error": "Mật khẩu hiện tại chưa chính xác."})
                            target_rec["password"] = hash_password_pbkdf2(new_pw)
                        if new_name:
                            target_rec["name"] = new_name
                        target_rec.update(profile_updates)
                        updated_name = target_rec.get("name") or updated_name

                    save_db(db)
                    if new_pw:
                        revoke_user_sessions(role, code_upper, keep_token=caller_token)
                    prof = extract_user_profile(target_rec)
                    for sess_val in SESSIONS.values():
                        if (
                            isinstance(sess_val, dict)
                            and sess_val.get("role") == role
                            and str(sess_val.get("code") or "").strip().upper() == code_upper
                        ):
                            sess_val["name"] = updated_name
                            sess_val.update(prof)
                    updated_user = dict(session)
                    updated_user["name"] = updated_name
                    updated_user.update(prof)
                    return self.send_json(200, {"ok": True, "user": updated_user})
            except Exception:
                return self.send_json(500, {"ok": False, "error": "Lỗi máy chủ nội bộ. Vui lòng thử lại sau."})

        if parsed.path == "/api/submit":
            session = get_session_from_headers(self.headers)
            if not session:
                return self.send_json(401, {"ok": False, "error": "Unauthorized"})

            payload, ok = parse_json_dict(raw_body)
            if not ok:
                return self.send_json(400, {"ok": False, "error": "Dữ liệu nộp bài không hợp lệ."})

            exam_id = str(payload.get("examId") or "").strip()
            raw_answers = payload.get("answers")
            answers = raw_answers if isinstance(raw_answers, dict) else {}

            try:
                with DB_LOCK:
                    db = load_db()
                    exams = db.get("exams") or []
                    exam = next((ex for ex in exams if isinstance(ex, dict) and ex.get("id") == exam_id), None)
                    if not exam:
                        return self.send_json(404, {"ok": False, "error": "Không tìm thấy đề thi."})

                    now_ms = int(time.time() * 1000)
                    if session.get("role") == "teacher":
                        target_student_code = (
                            str(payload.get("studentCode") or "").strip()
                            or str(session.get("code") or "").strip()
                            or "COMAI"
                        )
                    else:
                        stu_code_upper = str(session.get("code") or "").strip().upper()
                        stu_rec = next(
                            (
                                s
                                for s in (db.get("students") or [])
                                if isinstance(s, dict) and str(s.get("code") or "").strip().upper() == stu_code_upper
                            ),
                            None,
                        )
                        if not stu_rec:
                            return self.send_json(404, {"ok": False, "error": "Không tìm thấy hồ sơ học sinh."})
                        pol_status, pol_err = check_student_exam_policies(db, exam, stu_rec, payload, now_ms)
                        if pol_status:
                            return self.send_json(pol_status, {"ok": False, "error": pol_err})
                        target_student_code = stu_rec.get("code")

                    questions = exam.get("questions") if isinstance(exam.get("questions"), list) else []
                    total = len(questions)
                    correct_count = 0
                    total_points = 0.0
                    earned_points = 0.0
                    earned_ratio_sum = 0.0

                    is_teacher = session.get("role") == "teacher"
                    can_reveal_score = is_teacher or can_reveal_exam_score(exam, now_ms)
                    can_reveal = is_teacher or (can_reveal_score and can_reveal_exam_answers(exam, now_ms))
                    show_explanations = is_teacher or (exam.get("showExplanations") is not False)
                    details = []

                    for idx, q in enumerate(questions):
                        q_obj = q if isinstance(q, dict) else {}
                        raw_picked = answers.get(str(idx))
                        graded = grade_exam_question(q_obj, raw_picked)
                        q_type = graded["qType"]
                        picked_display = graded["pickedDisplay"]
                        correct_display = graded["correctDisplay"]
                        is_correct = graded["isCorrect"]
                        q_points = graded["points"]
                        if is_correct:
                            correct_count += 1
                        earned_ratio_sum += float(graded.get("earnedRatio") or 0.0)
                        if q_points > 0:
                            total_points += q_points
                            earned_points += float(graded.get("earnedPoints") or 0.0)

                        if can_reveal:
                            q_text = q_obj.get("q") if "q" in q_obj else q_obj.get("question", "")
                            detail_item = {
                                "id": q_obj.get("id", idx + 1),
                                "type": q_type,
                                "points": q_points,
                                "q": q_text,
                                "question": q_text,
                                "picked": picked_display,
                                "chosen": picked_display,
                                "correct": correct_display,
                                "explanation": q_obj.get("explanation", "") if show_explanations else "",
                                "isCorrect": is_correct,
                                "isRight": is_correct,
                            }
                            if q_type == "tf_group":
                                detail_item["earnedPoints"] = graded.get("earnedPoints", 0.0)
                                detail_item["correctSubCount"] = graded.get("correctSubCount", 0)
                                detail_item["totalSubCount"] = graded.get("totalSubCount", 0)
                                detail_item["statementDetails"] = graded.get("statementDetails", [])
                            details.append(detail_item)

                    if total_points > 0:
                        raw_score = (earned_points / total_points) * 10.0
                    elif total > 0:
                        raw_score = (earned_ratio_sum / total) * 10.0
                    else:
                        raw_score = 0.0
                    score = round_half_up_1(raw_score)

                    proctor_warnings = 0
                    raw_pw = payload.get("proctorWarnings")
                    if isinstance(raw_pw, (int, float)) and not isinstance(raw_pw, bool) and math.isfinite(raw_pw):
                        proctor_warnings = max(0, min(999, int(raw_pw)))
                    elif isinstance(raw_pw, str) and raw_pw.strip():
                        try:
                            parsed_pw = float(raw_pw.strip())
                            if math.isfinite(parsed_pw):
                                proctor_warnings = max(0, min(999, int(parsed_pw)))
                        except ValueError:
                            pass

                    duration_seconds = 0
                    raw_dur = payload.get("durationSeconds")
                    if isinstance(raw_dur, (int, float)) and not isinstance(raw_dur, bool) and math.isfinite(raw_dur):
                        duration_seconds = max(0, min(86400, round_half_up_int(raw_dur) if raw_dur >= 0 else 0))
                    elif isinstance(raw_dur, str) and raw_dur.strip():
                        try:
                            parsed_dur = float(raw_dur.strip())
                            if math.isfinite(parsed_dur):
                                duration_seconds = max(0, min(86400, round_half_up_int(parsed_dur) if parsed_dur >= 0 else 0))
                        except ValueError:
                            pass

                    submission = {
                        "id": f"sub-{now_ms}-{secrets.token_hex(4)}",
                        "studentCode": target_student_code,
                        "examId": exam["id"],
                        "examTitle": exam.get("title", ""),
                        "score": score,
                        "correctCount": correct_count,
                        "total": total,
                        "proctorWarnings": proctor_warnings,
                        "durationSeconds": duration_seconds,
                        "submittedAt": format_datetime_vn(),
                    }

                    db.setdefault("submissions", []).append(submission)
                    save_db(db)

                client_submission = (
                    submission
                    if can_reveal_score
                    else {
                        **submission,
                        "score": None,
                        "correctCount": None,
                        "scoreHidden": True,
                    }
                )
                return self.send_json(
                    200,
                    {
                        "ok": True,
                        "submission": client_submission,
                        "result": {
                            "score": score if can_reveal_score else None,
                            "correctCount": correct_count if can_reveal_score else None,
                            "total": total,
                            "revealScore": can_reveal_score,
                            "scoreHidden": not can_reveal_score,
                            "revealAnswers": can_reveal,
                            "details": details,
                            "proctorWarnings": proctor_warnings,
                            "durationSeconds": duration_seconds,
                        },
                    },
                )
            except Exception:
                return self.send_json(500, {"ok": False, "error": "Lỗi máy chủ nội bộ. Vui lòng thử lại sau."})

        if parsed.path == "/api/course/progress":
            session = get_session_from_headers(self.headers)
            if not session:
                return self.send_json(401, {"ok": False, "error": "Unauthorized"})

            payload, ok = parse_json_dict(raw_body)
            if not ok:
                return self.send_json(400, {"ok": False, "error": "Dữ liệu JSON không hợp lệ."})

            raw_course_id = payload.get("courseId")
            course_id = raw_course_id.strip() if isinstance(raw_course_id, str) else ""
            if not course_id or len(course_id) > 120 or course_id in FORBIDDEN_KEYS:
                return self.send_json(400, {"ok": False, "error": "Thiếu hoặc sai mã khóa học (courseId)."})

            raw_item_id = payload.get("itemId")
            item_id = ""
            if raw_item_id is not None:
                if not isinstance(raw_item_id, str):
                    return self.send_json(400, {"ok": False, "error": "itemId không hợp lệ."})
                item_id = raw_item_id.strip()
                if len(item_id) > 120 or (item_id and item_id in FORBIDDEN_KEYS):
                    return self.send_json(400, {"ok": False, "error": "itemId không hợp lệ."})

            if not item_id and not isinstance(payload.get("bookmarked"), bool):
                return self.send_json(400, {"ok": False, "error": "Thiếu thông tin cập nhật tiến độ."})

            pct_val = 0
            completed_val = False
            has_validated_score = False
            validated_score = None
            if item_id:
                raw_pct = payload.get("pct")
                has_numeric_pct = False
                numeric_pct = 0
                if isinstance(raw_pct, (int, float)) and not isinstance(raw_pct, bool):
                    if math.isfinite(raw_pct):
                        has_numeric_pct = True
                        numeric_pct = raw_pct
                elif isinstance(raw_pct, str) and raw_pct.strip():
                    try:
                        parsed_pct = float(raw_pct.strip())
                        if math.isfinite(parsed_pct):
                            has_numeric_pct = True
                            numeric_pct = (
                                int(parsed_pct)
                                if parsed_pct.is_integer() and "." not in raw_pct
                                else parsed_pct
                            )
                    except ValueError:
                        pass

                if has_numeric_pct:
                    pct_val = max(0, min(100, numeric_pct))
                else:
                    pct_val = 0 if payload.get("completed") is False else 100

                has_completed = "completed" in payload and payload["completed"] is not None
                completed_val = bool(payload["completed"]) if has_completed else (pct_val >= 100)

                if "score" in payload:
                    raw_score = payload["score"]
                    if raw_score is None:
                        has_validated_score = True
                        validated_score = None
                    elif (
                        isinstance(raw_score, (int, float))
                        and not isinstance(raw_score, bool)
                        and math.isfinite(raw_score)
                        and 0 <= raw_score <= 100
                    ):
                        has_validated_score = True
                        validated_score = raw_score
                    else:
                        return self.send_json(400, {"ok": False, "error": "Giá trị điểm số (score) không hợp lệ."})

            try:
                with DB_LOCK:
                    db = load_db()
                    role = session.get("role")
                    code_upper = str(session.get("code") or "").strip().upper()
                    if role == "teacher":
                        target_rec = db.get("teacherAccount")
                        if not isinstance(target_rec, dict):
                            target_rec = create_default_db()["teacherAccount"]
                            db["teacherAccount"] = target_rec
                    else:
                        target_rec = next(
                            (
                                s
                                for s in (db.get("students") or [])
                                if isinstance(s, dict)
                                and code_upper
                                and str(s.get("code") or "").strip().upper() == code_upper
                            ),
                            None,
                        )
                        if not target_rec:
                            return self.send_json(404, {"ok": False, "error": "Không tìm thấy hồ sơ học sinh."})

                    courses_list = db.get("courses") if isinstance(db.get("courses"), list) else []
                    course = next(
                        (
                            c
                            for c in courses_list
                            if isinstance(c, dict) and str(c.get("id") or "").strip() == course_id
                        ),
                        None,
                    )
                    if not course:
                        return self.send_json(404, {"ok": False, "error": "Không tìm thấy khóa học."})

                    if role != "teacher":
                        visible, preview_only = evaluate_course_access_for_student(
                            course, str(target_rec.get("className") or "")
                        )
                        if not visible:
                            return self.send_json(404, {"ok": False, "error": "Không tìm thấy khóa học."})
                        if preview_only and item_id:
                            return self.send_json(403, {"ok": False, "error": "Khóa học chưa đến thời gian mở."})

                    matched_item = None
                    if item_id:
                        matched_item = find_course_item(course, item_id, visible_only=(role != "teacher"))
                        if not matched_item:
                            return self.send_json(
                                404, {"ok": False, "error": "Không tìm thấy bài học trong khóa học."}
                            )

                    course_progress = target_rec.get("courseProgress")
                    if not isinstance(course_progress, dict):
                        course_progress = {}
                        target_rec["courseProgress"] = course_progress

                    if course_id not in course_progress and len(course_progress) >= MAX_COURSE_PROGRESS_COURSES:
                        return self.send_json(
                            400, {"ok": False, "error": "Đã đạt giới hạn lưu trữ tiến độ khóa học."}
                        )

                    cp = course_progress.get(course_id)
                    if not isinstance(cp, dict):
                        cp = {"items": {}, "lastItemId": "", "bookmarked": False}
                        course_progress[course_id] = cp
                    if not isinstance(cp.get("items"), dict):
                        cp["items"] = {}
                    if not isinstance(cp.get("lastItemId"), str):
                        cp["lastItemId"] = ""
                    if not isinstance(cp.get("bookmarked"), bool):
                        cp["bookmarked"] = bool(cp.get("bookmarked", False))

                    if isinstance(payload.get("bookmarked"), bool):
                        cp["bookmarked"] = payload["bookmarked"]

                    if item_id:
                        if item_id not in cp["items"] and len(cp["items"]) >= MAX_COURSE_PROGRESS_ITEMS:
                            return self.send_json(400, {"ok": False, "error": "Đã đạt giới hạn mục tiến độ."})
                        prev_item = cp["items"].get(item_id)
                        prev_score = prev_item.get("score") if isinstance(prev_item, dict) else None
                        final_score = validated_score if has_validated_score else prev_score

                        if role != "teacher" and matched_item and matched_item.get("type") == "exam" and matched_item.get("examId"):
                            linked_exam_id = str(matched_item.get("examId") or "").strip()
                            linked_exam = next(
                                (
                                    ex
                                    for ex in (db.get("exams") if isinstance(db.get("exams"), list) else [])
                                    if isinstance(ex, dict) and str(ex.get("id") or "").strip() == linked_exam_id
                                ),
                                None,
                            )
                            stu_exam_subs = [
                                s
                                for s in (db.get("submissions") if isinstance(db.get("submissions"), list) else [])
                                if isinstance(s, dict)
                                and str(s.get("examId") or "").strip() == linked_exam_id
                                and str(s.get("studentCode") or "").strip().upper() == code_upper
                            ]
                            if linked_exam and not can_reveal_exam_score(linked_exam, int(time.time() * 1000)):
                                final_score = None
                            elif stu_exam_subs:
                                policy = str((linked_exam or {}).get("scorePolicy") or "latest").strip().lower()
                                if policy in {"highest", "best"}:
                                    final_score = max(float(s.get("score") or 0) for s in stu_exam_subs)
                                elif policy == "first":
                                    final_score = float(stu_exam_subs[0].get("score") or 0)
                                elif policy == "average":
                                    final_score = round_half_up_1(
                                        sum(float(s.get("score") or 0) for s in stu_exam_subs) / len(stu_exam_subs)
                                    )
                                else:
                                    final_score = float(stu_exam_subs[-1].get("score") or 0)
                            else:
                                final_score = prev_score

                        cp["items"][item_id] = {
                            "pct": pct_val,
                            "completed": completed_val,
                            "score": final_score,
                            "updatedAt": int(time.time() * 1000),
                        }
                        cp["lastItemId"] = item_id

                    save_db(db)
                    return self.send_json(200, {"ok": True, "courseProgress": target_rec["courseProgress"]})
            except Exception:
                return self.send_json(500, {"ok": False, "error": "Lỗi máy chủ nội bộ. Vui lòng thử lại sau."})

        if parsed.path == "/api/course/remind":
            session = get_session_from_headers(self.headers)
            if not session:
                return self.send_json(401, {"ok": False, "error": "Unauthorized"})
            if session.get("role") != "teacher":
                return self.send_json(403, {"ok": False, "error": "Forbidden"})

            payload, ok = parse_json_dict(raw_body)
            if not ok:
                return self.send_json(400, {"ok": False, "error": "Dữ liệu JSON không hợp lệ."})

            raw_course_id = payload.get("courseId")
            course_id = raw_course_id.strip() if isinstance(raw_course_id, str) else ""
            if not course_id or len(course_id) > 120:
                return self.send_json(400, {"ok": False, "error": "Thiếu hoặc sai mã khóa học (courseId)."})

            raw_student_codes = payload.get("studentCodes")
            if (
                not isinstance(raw_student_codes, list)
                or len(raw_student_codes) == 0
                or len(raw_student_codes) > 500
                or not all(isinstance(c, str) and len(c.strip()) <= 80 for c in raw_student_codes)
            ):
                return self.send_json(
                    400,
                    {"ok": False, "error": "Danh sách mã học sinh (studentCodes) không hợp lệ."},
                )

            unique_codes = []
            seen_codes = set()
            for raw_code in raw_student_codes:
                trimmed = raw_code.strip()
                upper = trimmed.upper()
                if not trimmed or upper in seen_codes:
                    continue
                seen_codes.add(upper)
                unique_codes.append((trimmed, upper))
            if not unique_codes:
                return self.send_json(
                    400,
                    {"ok": False, "error": "Cần chọn ít nhất một học sinh để gửi nhắc nhở."},
                )

            raw_message = payload.get("message")
            message_clean = raw_message.strip() if isinstance(raw_message, str) else ""
            if len(message_clean) > 1000:
                return self.send_json(400, {"ok": False, "error": "Nội dung nhắc nhở quá dài (tối đa 1000 ký tự)."})
            message_text = message_clean or "Cô Mai nhắc em tiếp tục hoàn thành bài học trong khóa học nhé!"

            raw_reason = payload.get("reason")
            reason_text = raw_reason.strip() if isinstance(raw_reason, str) else ""
            if len(reason_text) > 200:
                return self.send_json(400, {"ok": False, "error": "Lý do nhắc nhở quá dài (tối đa 200 ký tự)."})

            try:
                with DB_LOCK:
                    db = load_db()
                    courses_list = db.get("courses") if isinstance(db.get("courses"), list) else []
                    course = next(
                        (
                            c
                            for c in courses_list
                            if isinstance(c, dict) and str(c.get("id") or "").strip() == course_id
                        ),
                        None,
                    )
                    if not course:
                        return self.send_json(404, {"ok": False, "error": "Không tìm thấy khóa học."})

                    students_by_code = {}
                    for s in (db.get("students") if isinstance(db.get("students"), list) else []):
                        if not isinstance(s, dict):
                            continue
                        k = str(s.get("code") or "").strip().upper()
                        if k:
                            students_by_code[k] = s

                    if not isinstance(db.get("courseReminders"), list):
                        db["courseReminders"] = []

                    ts = int(time.time() * 1000)
                    rand_tag = secrets.token_hex(3)
                    sent_at = format_datetime_vn()
                    sent_by = str(session.get("code") or "").strip() or "COMAI"
                    course_title = str(course.get("title") or "")

                    created_list = []
                    for idx, (trimmed, upper) in enumerate(unique_codes):
                        stu = students_by_code.get(upper)
                        student_code = (
                            str(stu.get("code")).strip()
                            if stu and stu.get("code")
                            else trimmed
                        )
                        student_name = (
                            str(stu.get("name")).strip()
                            if stu and stu.get("name")
                            else student_code
                        )
                        created_list.append(
                            {
                                "id": f"rem-{ts}-{idx}-{rand_tag}",
                                "courseId": course_id,
                                "courseTitle": course_title,
                                "studentCode": student_code,
                                "studentName": student_name,
                                "reason": reason_text or "",
                                "message": message_text,
                                "sentBy": sent_by,
                                "sentAt": sent_at,
                                "readAt": None,
                            }
                        )

                    db["courseReminders"].extend(created_list)
                    if len(db["courseReminders"]) > 1000:
                        db["courseReminders"] = db["courseReminders"][-1000:]

                    save_db(db)
                    return self.send_json(
                        200,
                        {
                            "ok": True,
                            "sentCount": len(created_list),
                            "reminders": created_list,
                            "courseReminders": db["courseReminders"],
                        },
                    )
            except Exception:
                return self.send_json(500, {"ok": False, "error": "Lỗi máy chủ nội bộ. Vui lòng thử lại sau."})

        if parsed.path == "/api/exam/ocr":
            session = get_session_from_headers(self.headers)
            if not session:
                return self.send_json(401, {"ok": False, "error": "Unauthorized"})
            if session.get("role") != "teacher":
                return self.send_json(403, {"ok": False, "error": "Forbidden"})

            payload, ok = parse_json_dict(raw_body)
            if not ok:
                return self.send_json(400, {"ok": False, "error": "Dữ liệu JSON không hợp lệ."})

            raw_images = payload.get("images")
            if not isinstance(raw_images, list) or len(raw_images) == 0 or len(raw_images) > MAX_OCR_IMAGES:
                return self.send_json(
                    400,
                    {"ok": False, "error": f"Danh sách ảnh OCR phải có từ 1 đến {MAX_OCR_IMAGES} ảnh."},
                )

            prepared_images = []
            for item in raw_images:
                if not isinstance(item, dict) or not isinstance(item.get("dataUrl"), str) or not item["dataUrl"].strip():
                    return self.send_json(400, {"ok": False, "error": "Mục ảnh OCR không hợp lệ."})
                raw_url = item["dataUrl"].strip()
                mime_type = "image/png"
                b64_part = raw_url
                if raw_url.startswith("data:"):
                    m = re.match(r"^data:(image/(?:png|jpeg|jpg|webp|gif));base64,([\s\S]+)$", raw_url, re.IGNORECASE)
                    if not m:
                        return self.send_json(
                            400,
                            {"ok": False, "error": "Định dạng ảnh OCR không hợp lệ (chỉ hỗ trợ PNG, JPEG, WEBP, GIF)."},
                        )
                    mime_type = "image/jpeg" if m.group(1).lower() == "image/jpg" else m.group(1).lower()
                    b64_part = m.group(2)

                b64_clean = re.sub(r"\s+", "", b64_part)
                if not b64_clean or len(b64_clean) % 4 == 1:
                    return self.send_json(400, {"ok": False, "error": "Dữ liệu base64 ảnh OCR không hợp lệ."})
                if len(b64_clean) % 4 in (2, 3):
                    b64_clean += "=" * (4 - (len(b64_clean) % 4))
                try:
                    img_bytes = base64.b64decode(b64_clean, validate=True)
                except Exception:
                    return self.send_json(400, {"ok": False, "error": "Dữ liệu base64 ảnh OCR không hợp lệ."})
                if len(img_bytes) == 0:
                    return self.send_json(400, {"ok": False, "error": "Dữ liệu base64 ảnh OCR không hợp lệ."})
                if len(img_bytes) > MAX_OCR_IMAGE_BYTES:
                    return self.send_json(413, {"ok": False, "error": "Mỗi ảnh OCR không được vượt quá 5MB."})

                prepared_images.append(
                    {
                        "name": str(item.get("name") or f"page_{len(prepared_images) + 1}.png").strip()[:140],
                        "mimeType": mime_type,
                        "data": b64_clean,
                    }
                )

            api_key = os.environ.get("GEMINI_API_KEY", "").strip()
            if not api_key:
                return self.send_json(
                    200,
                    {"ok": False, "fallbackToClient": True, "reason": "no_server_ocr_key"},
                )

            raw_text = call_gemini_ocr(api_key, prepared_images)
            if not raw_text:
                return self.send_json(
                    200,
                    {"ok": False, "fallbackToClient": True, "reason": "upstream_ocr_failed"},
                )
            return self.send_json(200, {"ok": True, "engine": "gemini-vision", "rawText": raw_text})

        if parsed.path == "/api/exam/remind":
            session = get_session_from_headers(self.headers)
            if not session:
                return self.send_json(401, {"ok": False, "error": "Unauthorized"})
            if session.get("role") != "teacher":
                return self.send_json(403, {"ok": False, "error": "Forbidden"})

            payload, ok = parse_json_dict(raw_body)
            if not ok:
                return self.send_json(400, {"ok": False, "error": "Dữ liệu JSON không hợp lệ."})

            raw_exam_id = payload.get("examId")
            exam_id = raw_exam_id.strip() if isinstance(raw_exam_id, str) else ""
            if not exam_id or len(exam_id) > 120:
                return self.send_json(400, {"ok": False, "error": "Thiếu hoặc sai mã đề thi (examId)."})

            has_target_class = "targetClass" in payload and payload.get("targetClass") is not None
            target_class_clean = ""
            if has_target_class:
                raw_tc = payload.get("targetClass")
                if not isinstance(raw_tc, str) or len(raw_tc.strip()) > 200:
                    return self.send_json(400, {"ok": False, "error": "Lớp nhận thông báo (targetClass) không hợp lệ."})
                target_class_clean = raw_tc.strip()
            elif isinstance(payload.get("targetClasses"), list) and len(payload.get("targetClasses")) > 0:
                raw_tcs = payload.get("targetClasses")
                if not all(isinstance(c, str) and len(c.strip()) <= 80 for c in raw_tcs):
                    return self.send_json(400, {"ok": False, "error": "Danh sách lớp nhận thông báo không hợp lệ."})
                target_class_clean = ", ".join(c.strip() for c in raw_tcs if c.strip())
                if len(target_class_clean) > 200:
                    return self.send_json(400, {"ok": False, "error": "Lớp nhận thông báo (targetClass) quá dài."})
                if target_class_clean:
                    has_target_class = True

            unique_student_codes = []
            if "studentCodes" in payload and payload.get("studentCodes") is not None:
                raw_sc = payload.get("studentCodes")
                if (
                    not isinstance(raw_sc, list)
                    or len(raw_sc) > 500
                    or not all(isinstance(c, str) and len(c.strip()) <= 80 for c in raw_sc)
                ):
                    return self.send_json(400, {"ok": False, "error": "Danh sách mã học sinh (studentCodes) không hợp lệ."})
                seen_codes = set()
                for c in raw_sc:
                    upper = c.strip().upper()
                    if not upper or upper in seen_codes:
                        continue
                    seen_codes.add(upper)
                    unique_student_codes.append(upper)

            if not has_target_class and not unique_student_codes:
                return self.send_json(
                    400,
                    {"ok": False, "error": "Vui lòng chọn lớp (targetClass) hoặc danh sách học sinh (studentCodes)."},
                )

            if "message" in payload and payload.get("message") is not None and not isinstance(payload.get("message"), str):
                return self.send_json(400, {"ok": False, "error": "Nội dung thông báo (message) không hợp lệ."})
            raw_msg = payload.get("message").strip() if isinstance(payload.get("message"), str) else ""
            if len(raw_msg) > 1000:
                return self.send_json(400, {"ok": False, "error": "Nội dung nhắc nhở quá dài (tối đa 1000 ký tự)."})
            message_text = raw_msg or "Cô Mai nhắc em vào làm bài thi đúng hạn nhé!"

            try:
                with DB_LOCK:
                    db = load_db()
                    exam = next(
                        (
                            ex
                            for ex in (db.get("exams") if isinstance(db.get("exams"), list) else [])
                            if isinstance(ex, dict) and str(ex.get("id") or "").strip() == exam_id
                        ),
                        None,
                    )
                    if not exam:
                        return self.send_json(404, {"ok": False, "error": "Không tìm thấy đề thi."})
                    if not isinstance(db.get("examReminders"), list):
                        db["examReminders"] = []
                    ts = int(time.time() * 1000)
                    reminder = {
                        "id": f"exrem-{ts}-{secrets.token_hex(3)}",
                        "examId": exam_id,
                        "examTitle": str(exam.get("title") or ""),
                        "targetClass": target_class_clean,
                        "studentCodes": unique_student_codes,
                        "message": message_text,
                        "sentBy": str(session.get("code") or "").strip() or "COMAI",
                        "sentAt": format_datetime_vn(),
                        "createdAt": ts,
                    }
                    db["examReminders"].append(reminder)
                    db["examReminders"] = cap_latest_exam_reminders(db["examReminders"], MAX_EXAM_REMINDERS)
                    save_db(db)
                    return self.send_json(
                        200,
                        {
                            "ok": True,
                            "reminder": reminder,
                            "examReminders": db["examReminders"],
                        },
                    )
            except Exception:
                return self.send_json(500, {"ok": False, "error": "Lỗi máy chủ nội bộ. Vui lòng thử lại sau."})

        if parsed.path == "/api/state":
            session = get_session_from_headers(self.headers)
            if not session:
                return self.send_json(401, {"ok": False, "error": "Unauthorized"})
            if session.get("role") != "teacher":
                return self.send_json(403, {"ok": False, "error": "Forbidden"})

            payload, ok = parse_json_dict(raw_body)
            if not ok:
                return self.send_json(400, {"ok": False, "error": "Invalid state"})
            raw_state = payload.get("state") if "state" in payload else payload
            if not isinstance(raw_state, dict):
                return self.send_json(400, {"ok": False, "error": "Invalid state"})

            try:
                with DB_LOCK:
                    existing_db = load_db()
                    state = copy.deepcopy(raw_state)
                    existing_teacher = (
                        existing_db.get("teacherAccount")
                        if isinstance(existing_db.get("teacherAccount"), dict)
                        else create_default_db()["teacherAccount"]
                    )
                    existing_pw = str(existing_teacher.get("password") or "").strip()

                    if not isinstance(state.get("teacherAccount"), dict):
                        state["teacherAccount"] = copy.deepcopy(existing_teacher)
                    else:
                        if not state["teacherAccount"].get("password") and existing_pw:
                            state["teacherAccount"]["password"] = existing_pw
                        if not state["teacherAccount"].get("email") and existing_teacher.get("email"):
                            state["teacherAccount"]["email"] = existing_teacher["email"]
                        if not state["teacherAccount"].get("allowedEmails") and isinstance(
                            existing_teacher.get("allowedEmails"), list
                        ):
                            state["teacherAccount"]["allowedEmails"] = copy.deepcopy(existing_teacher["allowedEmails"])
                        if isinstance(existing_teacher.get("courseProgress"), dict) or isinstance(
                            state["teacherAccount"].get("courseProgress"), dict
                        ):
                            state["teacherAccount"]["courseProgress"] = merge_course_progress(
                                existing_teacher.get("courseProgress"),
                                state["teacherAccount"].get("courseProgress"),
                            )

                    existing_stu_passwords = {}
                    existing_stu_claims = {}
                    existing_stu_progress = {}
                    existing_stu_meta = {}
                    existing_student_codes = set()
                    for s in (existing_db.get("students") or []):
                        if not isinstance(s, dict):
                            continue
                        k = str(s.get("code", "")).strip().upper()
                        if not k:
                            continue
                        existing_student_codes.add(k)
                        if s.get("password"):
                            existing_stu_passwords[k] = s.get("password")
                        if s.get("claimedBy"):
                            existing_stu_claims[k] = copy.deepcopy(s.get("claimedBy"))
                        if isinstance(s.get("courseProgress"), dict):
                            existing_stu_progress[k] = copy.deepcopy(s.get("courseProgress"))
                        existing_stu_meta[k] = {
                            "status": s.get("status") or "",
                            "lastLoginAt": s.get("lastLoginAt") or "",
                            "email": s.get("email") or "",
                        }

                    surviving_codes = set()
                    active_student_emails = set()
                    for s in (state.get("students") if isinstance(state.get("students"), list) else []):
                        if not isinstance(s, dict):
                            continue
                        code_key = str(s.get("code", "")).strip().upper()
                        if code_key:
                            surviving_codes.add(code_key)
                        if not s.get("password") and code_key in existing_stu_passwords:
                            s["password"] = existing_stu_passwords[code_key]
                        if not s.get("claimedBy") and code_key in existing_stu_claims:
                            s["claimedBy"] = existing_stu_claims[code_key]
                        meta = existing_stu_meta.get(code_key)
                        if meta:
                            if not s.get("status") and meta["status"]:
                                s["status"] = meta["status"]
                            if not s.get("lastLoginAt") and meta["lastLoginAt"]:
                                s["lastLoginAt"] = meta["lastLoginAt"]
                            if "email" not in s and meta["email"]:
                                s["email"] = meta["email"]
                        if code_key in existing_stu_progress or isinstance(s.get("courseProgress"), dict):
                            s["courseProgress"] = merge_course_progress(
                                existing_stu_progress.get(code_key), s.get("courseProgress")
                            )
                        cb = s.get("claimedBy") if isinstance(s.get("claimedBy"), dict) else {}
                        stu_em = str(s.get("email") or cb.get("socialId") or "").strip().lower()
                        if stu_em and str(s.get("status") or "").strip().lower() != "pending":
                            active_student_emails.add(stu_em)

                    state["submissions"] = merge_array_by_id(
                        existing_db.get("submissions"), state.get("submissions")
                    )
                    merged_reminders = merge_array_by_id(
                        existing_db.get("courseReminders"), state.get("courseReminders")
                    )
                    state["courseReminders"] = merged_reminders[-1000:]
                    merged_exam_reminders = merge_array_by_id(
                        existing_db.get("examReminders"), state.get("examReminders")
                    )
                    state["examReminders"] = cap_latest_exam_reminders(
                        merged_exam_reminders, MAX_EXAM_REMINDERS
                    )

                    existing_join_reqs = (
                        existing_db.get("joinRequests") if isinstance(existing_db.get("joinRequests"), list) else []
                    )
                    state["joinRequests"] = [
                        copy.deepcopy(r)
                        for r in existing_join_reqs
                        if isinstance(r, dict)
                        and (
                            not str(r.get("email") or "").strip().lower()
                            or str(r.get("email") or "").strip().lower() not in active_student_emails
                        )
                    ]

                    merged_join_codes = {}
                    if isinstance(state.get("classJoinCodes"), dict):
                        for k, v in state["classJoinCodes"].items():
                            if k and k not in FORBIDDEN_KEYS and isinstance(v, dict):
                                merged_join_codes[k] = copy.deepcopy(v)
                    if isinstance(existing_db.get("classJoinCodes"), dict):
                        for k, v in existing_db["classJoinCodes"].items():
                            if k and k not in FORBIDDEN_KEYS and isinstance(v, dict):
                                merged_join_codes[k] = copy.deepcopy(v)
                    state["classJoinCodes"] = merged_join_codes

                    merged_login_reminders = merge_array_by_id(
                        existing_db.get("loginReminders"), state.get("loginReminders")
                    )
                    state["loginReminders"] = merged_login_reminders[-MAX_LOGIN_REMINDERS:]

                    if "publicHtmlItems" not in raw_state or not isinstance(state.get("publicHtmlItems"), list):
                        state["publicHtmlItems"] = copy.deepcopy(
                            existing_db.get("publicHtmlItems")
                            if isinstance(existing_db.get("publicHtmlItems"), list)
                            else []
                        )
                    incoming_categories = (
                        normalize_public_html_categories(state.get("publicHtmlCategories"))
                        if "publicHtmlCategories" in raw_state and isinstance(state.get("publicHtmlCategories"), list)
                        else []
                    )
                    state["publicHtmlCategories"] = (
                        incoming_categories
                        if incoming_categories
                        else ensure_public_html_categories(existing_db.get("publicHtmlCategories"))
                    )
                    if "collectionItems" not in raw_state or not isinstance(state.get("collectionItems"), list):
                        state["collectionItems"] = copy.deepcopy(
                            existing_db.get("collectionItems")
                            if isinstance(existing_db.get("collectionItems"), list)
                            else []
                        )
                    incoming_col_cats = (
                        normalize_collection_categories(state.get("collectionCategories"))
                        if "collectionCategories" in raw_state and isinstance(state.get("collectionCategories"), list)
                        else []
                    )
                    state["collectionCategories"] = (
                        incoming_col_cats
                        if incoming_col_cats
                        else ensure_collection_categories(existing_db.get("collectionCategories"))
                    )
                    if "publicDocItems" not in raw_state or not isinstance(state.get("publicDocItems"), list):
                        state["publicDocItems"] = copy.deepcopy(
                            existing_db.get("publicDocItems")
                            if isinstance(existing_db.get("publicDocItems"), list)
                            else []
                        )
                    incoming_doc_cats = (
                        normalize_public_doc_categories(state.get("publicDocCategories"))
                        if "publicDocCategories" in raw_state and isinstance(state.get("publicDocCategories"), list)
                        else []
                    )
                    state["publicDocCategories"] = (
                        incoming_doc_cats
                        if incoming_doc_cats
                        else ensure_public_doc_categories(existing_db.get("publicDocCategories"))
                    )

                    # Time-shortening guard on exams that already have >= 1 student submission
                    teacher_code_upper = str(existing_teacher.get("code") or "COMAI").strip().upper()
                    exams_with_student_subs = set()
                    for sub in (existing_db.get("submissions") if isinstance(existing_db.get("submissions"), list) else []):
                        if not isinstance(sub, dict):
                            continue
                        ex_id = str(sub.get("examId") or "").strip()
                        sc = str(sub.get("studentCode") or "").strip().upper()
                        if ex_id and sc != teacher_code_upper:
                            exams_with_student_subs.add(ex_id)
                    existing_exams_by_id = {}
                    for ex in (existing_db.get("exams") if isinstance(existing_db.get("exams"), list) else []):
                        if isinstance(ex, dict) and ex.get("id"):
                            existing_exams_by_id[str(ex["id"]).strip()] = ex
                    if isinstance(state.get("exams"), list):
                        for ex in state["exams"]:
                            if not isinstance(ex, dict) or not ex.get("id"):
                                continue
                            ex_id = str(ex["id"]).strip()
                            if ex_id not in exams_with_student_subs or ex_id not in existing_exams_by_id:
                                continue
                            prev_ex = existing_exams_by_id[ex_id]
                            prev_dur = prev_ex.get("durationMinutes")
                            next_dur = ex.get("durationMinutes")
                            prev_dur_num = None
                            if isinstance(prev_dur, (int, float)) and not isinstance(prev_dur, bool) and math.isfinite(prev_dur):
                                prev_dur_num = float(prev_dur)
                            elif isinstance(prev_dur, str) and prev_dur.strip():
                                try:
                                    v = float(prev_dur.strip())
                                    if math.isfinite(v):
                                        prev_dur_num = v
                                except ValueError:
                                    pass
                            next_dur_num = None
                            if isinstance(next_dur, (int, float)) and not isinstance(next_dur, bool) and math.isfinite(next_dur):
                                next_dur_num = float(next_dur)
                            elif isinstance(next_dur, str) and next_dur.strip():
                                try:
                                    v = float(next_dur.strip())
                                    if math.isfinite(v):
                                        next_dur_num = v
                                except ValueError:
                                    pass
                            if prev_dur_num is not None and prev_dur_num > 0 and (next_dur_num is None or next_dur_num < prev_dur_num):
                                ex["durationMinutes"] = prev_ex.get("durationMinutes")
                            prev_close_ms = parse_datetime_vn_ms(prev_ex.get("closeAt"), "end")
                            next_close_ms = parse_datetime_vn_ms(ex.get("closeAt"), "end")
                            if prev_close_ms is not None and next_close_ms is not None and next_close_ms < prev_close_ms:
                                ex["closeAt"] = prev_ex.get("closeAt")

                    state.pop("classLeaderboard", None)
                    state.pop("examLeaderboards", None)
                    state.pop("examAttemptCounts", None)
                    save_db(state)

                    for deleted_code in existing_student_codes - surviving_codes:
                        revoke_user_sessions("student", deleted_code)

                return self.send_json(200, {"ok": True})
            except Exception:
                return self.send_json(500, {"ok": False, "error": "Lỗi máy chủ nội bộ. Vui lòng thử lại sau."})

        if parsed.path == "/api/upload":
            session = get_session_from_headers(self.headers)
            if not session:
                return self.send_json(401, {"ok": False, "error": "Unauthorized"})
            if session.get("role") != "teacher":
                return self.send_json(403, {"ok": False, "error": "Forbidden"})

            content_type = self.headers.get("Content-Type", "")
            try:
                if "application/json" in content_type:
                    payload, ok = parse_json_dict(raw_body)
                    if not ok:
                        return self.send_json(400, {"ok": False, "error": "Invalid JSON payload"})
                    orig_name = str(payload.get("filename") or "document.bin").strip()
                    raw_val = payload.get("dataUrl") or payload.get("base64") or ""
                    if not isinstance(raw_val, str):
                        return self.send_json(400, {"ok": False, "error": "Invalid file payload"})
                    b64_data = raw_val
                    if "," in b64_data and b64_data.startswith("data:"):
                        b64_data = b64_data.split(",", 1)[1]
                    b64_data = re.sub(r"\s+", "", b64_data)
                    if not b64_data:
                        return self.send_json(400, {"ok": False, "error": "Empty file data"})
                    if len(b64_data) % 4 in (2, 3):
                        b64_data += "=" * (4 - (len(b64_data) % 4))
                    try:
                        file_bytes = base64.b64decode(b64_data, validate=True)
                    except Exception:
                        return self.send_json(400, {"ok": False, "error": "Invalid base64 payload"})
                    if len(file_bytes) == 0:
                        return self.send_json(400, {"ok": False, "error": "Empty file data"})
                elif "multipart/form-data" in content_type:
                    try:
                        header_bytes = (
                            f"Content-Type: {content_type}\r\nMIME-Version: 1.0\r\n\r\n"
                        ).encode("utf-8")
                        msg = BytesParser(policy=email_policy).parsebytes(header_bytes + raw_body)
                    except Exception:
                        return self.send_json(400, {"ok": False, "error": "Invalid multipart form data"})
                    orig_name = "upload.bin"
                    file_bytes = None
                    for part in msg.iter_parts():
                        if part.get_filename():
                            orig_name = part.get_filename()
                            file_bytes = part.get_payload(decode=True) or b""
                            break
                    if file_bytes is None:
                        return self.send_json(400, {"ok": False, "error": "No file part found"})
                    if len(file_bytes) == 0:
                        return self.send_json(400, {"ok": False, "error": "Empty file data"})
                else:
                    return self.send_json(400, {"ok": False, "error": "Unsupported Content-Type"})

                if len(file_bytes) > MAX_UPLOAD_BYTES:
                    return self.send_json(413, {"ok": False, "error": "File too large (max 15 MB)"})
                if not is_allowed_upload_extension(orig_name):
                    return self.send_json(400, {"ok": False, "error": "Định dạng tệp không được hỗ trợ tải lên."})

                safe_name = sanitize_filename(orig_name)
                stored_name = f"{int(time.time() * 1000)}_{secrets.token_hex(4)}_{safe_name}"
                dest_path = os.path.join(UPLOADS_DIR, stored_name)
                with open(dest_path, "wb") as f:
                    f.write(file_bytes)

                return self.send_json(
                    200,
                    {
                        "ok": True,
                        "url": f"/uploads/{stored_name}",
                        "filename": orig_name,
                        "storedName": stored_name,
                        "size": len(file_bytes),
                    },
                )
            except Exception:
                return self.send_json(500, {"ok": False, "error": "Lỗi máy chủ khi tải tệp lên. Vui lòng thử lại."})

        if parsed.path == "/api/html-apps/upload-batch":
            session = get_session_from_headers(self.headers)
            if not session:
                return self.send_json(401, {"ok": False, "error": "Unauthorized"})
            if session.get("role") != "teacher":
                return self.send_json(403, {"ok": False, "error": "Forbidden"})

            payload, ok = parse_json_dict(raw_body)
            if not ok:
                return self.send_json(400, {"ok": False, "error": "Dữ liệu JSON không hợp lệ."})

            app_key = payload.get("appKey")
            if not is_valid_app_key(app_key):
                return self.send_json(400, {"ok": False, "error": "appKey không hợp lệ."})

            files = payload.get("files")
            if not isinstance(files, list) or not (1 <= len(files) <= 25):
                return self.send_json(400, {"ok": False, "error": "Danh sách files phải có từ 1 đến 25 mục."})

            app_dir = resolve_app_dir(app_key)
            if not app_dir:
                return self.send_json(400, {"ok": False, "error": "appKey không hợp lệ."})

            prepared_map = {}
            total_batch_bytes = 0
            for item in files:
                if not isinstance(item, dict):
                    return self.send_json(400, {"ok": False, "error": "Mục file không hợp lệ."})
                rel_path = normalize_bundle_path(item.get("path"))
                if not rel_path:
                    return self.send_json(400, {"ok": False, "error": "Đường dẫn file trong gói không hợp lệ."})
                if is_blocked_app_extension(rel_path):
                    return self.send_json(
                        400, {"ok": False, "error": "Loại file không được phép trong gói ứng dụng"}
                    )
                raw_b64 = item.get("base64")
                if not isinstance(raw_b64, str):
                    return self.send_json(400, {"ok": False, "error": "Thiếu dữ liệu base64."})
                stripped = re.sub(
                    r"^data:[^,]*;base64,", "", raw_b64.lstrip(), count=1, flags=re.IGNORECASE
                )
                clean_b64 = re.sub(r"\s+", "", stripped)
                if not clean_b64:
                    file_bytes = b""
                else:
                    if len(clean_b64) % 4 in (2, 3):
                        clean_b64 += "=" * (4 - (len(clean_b64) % 4))
                    try:
                        file_bytes = base64.b64decode(clean_b64, validate=True)
                    except Exception:
                        return self.send_json(400, {"ok": False, "error": "Dữ liệu base64 không hợp lệ."})

                if len(file_bytes) > MAX_HTML_APP_FILE_BYTES:
                    return self.send_json(413, {"ok": False, "error": "File vượt quá giới hạn 10 MB."})
                total_batch_bytes += len(file_bytes)
                if total_batch_bytes > MAX_HTML_APP_BATCH_BYTES:
                    return self.send_json(
                        413, {"ok": False, "error": "Tổng dung lượng gói tải lên vượt quá giới hạn 20 MB."}
                    )

                dest_path = resolve_app_file(app_key, rel_path)
                if not dest_path:
                    return self.send_json(400, {"ok": False, "error": "Đường dẫn lưu file không hợp lệ."})
                prepared_map[rel_path] = (dest_path, file_bytes)

            try:
                with DB_LOCK:
                    if payload.get("reset") is True and os.path.exists(app_dir):
                        shutil.rmtree(app_dir)
                    os.makedirs(app_dir, exist_ok=True)
                    for dest_path, file_bytes in prepared_map.values():
                        os.makedirs(os.path.dirname(dest_path), exist_ok=True)
                        with open(dest_path, "wb") as f:
                            f.write(file_bytes)
                return self.send_json(
                    200,
                    {
                        "ok": True,
                        "appKey": app_key,
                        "savedCount": len(prepared_map),
                        "baseUrl": f"/html-apps/{app_key}/",
                    },
                )
            except Exception:
                return self.send_json(500, {"ok": False, "error": "Lỗi máy chủ khi lưu gói ứng dụng."})

        if parsed.path == "/api/public-html/save":
            session = get_session_from_headers(self.headers)
            if not session:
                return self.send_json(401, {"ok": False, "error": "Unauthorized"})
            if session.get("role") != "teacher":
                return self.send_json(403, {"ok": False, "error": "Forbidden"})

            payload, ok = parse_json_dict(raw_body)
            if not ok:
                return self.send_json(400, {"ok": False, "error": "Dữ liệu JSON không hợp lệ."})

            raw_title = payload.get("title")
            if not isinstance(raw_title, str):
                return self.send_json(400, {"ok": False, "error": "Tiêu đề không được để trống."})
            title = raw_title.strip()[:160]
            if not title:
                return self.send_json(400, {"ok": False, "error": "Tiêu đề không được để trống."})

            file_ok, file_url, app_key, file_err = validate_public_html_file_and_app_key(
                payload.get("file"), payload.get("appKey")
            )
            if not file_ok:
                return self.send_json(400, {"ok": False, "error": file_err})

            raw_category = payload.get("category")
            raw_category_label = str(payload.get("categoryLabel") or "").strip()[:60]
            tone_hint = normalize_public_html_category(raw_category)
            tone = normalize_public_html_tone(payload.get("tone"), tone_hint)
            cover = normalize_public_html_cover(payload.get("cover"), tone_hint)
            summary = str(payload.get("summary") or "").strip()[:320]
            tags = normalize_public_html_tags(payload.get("tags"))
            file_name = derive_public_html_file_name(payload.get("fileName"), file_url)
            file_size = str(payload.get("fileSize") or "").strip()[:40]
            req_id = str(payload.get("id") or "").strip()

            try:
                with DB_LOCK:
                    db = load_db()
                    categories = ensure_public_html_categories(db.get("publicHtmlCategories"))
                    category = normalize_public_html_category_id(raw_category)
                    if not category:
                        has_doc = any(c["id"] == "doc" for c in categories)
                        category = "doc" if has_doc else categories[0]["id"]
                    found_cat = next((c for c in categories if c["id"] == category), None)
                    if found_cat is not None:
                        category_label = found_cat["label"]
                    elif raw_category_label:
                        category_label = raw_category_label
                        label_lower = raw_category_label.lower()
                        if not any(c["label"].lower() == label_lower for c in categories):
                            categories.append({"id": category, "label": raw_category_label})
                    else:
                        category_label = get_default_public_html_category_label(category)
                    db["publicHtmlCategories"] = categories

                    items = db.get("publicHtmlItems") if isinstance(db.get("publicHtmlItems"), list) else []
                    existing_idx = -1
                    if req_id:
                        for idx, existing in enumerate(items):
                            if isinstance(existing, dict) and str(existing.get("id") or "").strip() == req_id:
                                existing_idx = idx
                                break

                    now_ms = int(time.time() * 1000)
                    old_app_key = ""
                    if existing_idx >= 0:
                        existing_item = items[existing_idx]
                        old_app_key = extract_item_app_key(existing_item)
                        item_id = str(existing_item.get("id") or "").strip()
                        raw_ms = existing_item.get("createdAtMs")
                        created_at_ms = (
                            int(raw_ms)
                            if isinstance(raw_ms, (int, float))
                            and not isinstance(raw_ms, bool)
                            and math.isfinite(raw_ms)
                            and raw_ms > 0
                            else now_ms
                        )
                        created_at = str(existing_item.get("createdAt") or "").strip() or format_public_html_created_at_vn(
                            created_at_ms
                        )
                    else:
                        item_id = f"pub-html-{now_ms}-{secrets.token_hex(3)}"
                        created_at_ms = now_ms
                        created_at = format_public_html_created_at_vn(now_ms)

                    saved_item = {
                        "id": item_id,
                        "title": title,
                        "category": category,
                        "categoryLabel": category_label,
                        "status": "live",
                        "tone": tone,
                        "file": file_url,
                        "appKey": app_key,
                        "fileName": file_name,
                        "fileSize": file_size,
                        "cover": cover,
                        "summary": summary,
                        "tags": tags,
                        "createdAt": created_at,
                        "createdAtMs": created_at_ms,
                    }

                    if existing_idx >= 0:
                        items[existing_idx] = saved_item
                    else:
                        items.append(saved_item)

                    sorted_items = sort_public_html_items_desc(items)
                    db["publicHtmlItems"] = sorted_items
                    save_db(db)

                    if old_app_key and old_app_key != app_key and not is_app_key_referenced_in_db(db, old_app_key):
                        try:
                            delete_html_app_bundle(old_app_key)
                        except OSError:
                            pass

                    return self.send_json(
                        200,
                        {
                            "ok": True,
                            "item": copy.deepcopy(saved_item),
                            "items": copy.deepcopy(sorted_items),
                            "categories": copy.deepcopy(categories),
                        },
                    )
            except Exception:
                return self.send_json(500, {"ok": False, "error": "Lỗi máy chủ nội bộ. Vui lòng thử lại sau."})

        if parsed.path == "/api/public-html/categories/save":
            session = get_session_from_headers(self.headers)
            if not session:
                return self.send_json(401, {"ok": False, "error": "Unauthorized"})
            if session.get("role") != "teacher":
                return self.send_json(403, {"ok": False, "error": "Forbidden"})

            payload, ok = parse_json_dict(raw_body)
            if not ok:
                return self.send_json(400, {"ok": False, "error": "Dữ liệu JSON không hợp lệ."})

            raw_label = payload.get("label")
            if not isinstance(raw_label, str):
                return self.send_json(400, {"ok": False, "error": "Tên phân loại không được để trống."})
            label = raw_label.strip()[:60]
            if not label:
                return self.send_json(400, {"ok": False, "error": "Tên phân loại không được để trống."})

            raw_id_val = payload.get("id")
            raw_id_str = str(raw_id_val).strip() if raw_id_val is not None else ""
            req_id = normalize_public_html_category_id(raw_id_str) if raw_id_str else ""
            if raw_id_str and not req_id:
                return self.send_json(400, {"ok": False, "error": "Mã phân loại không hợp lệ."})

            try:
                with DB_LOCK:
                    db = load_db()
                    categories = ensure_public_html_categories(db.get("publicHtmlCategories"))
                    items = db.get("publicHtmlItems") if isinstance(db.get("publicHtmlItems"), list) else []
                    next_items = [copy.deepcopy(it) for it in items if isinstance(it, dict)]
                    label_lower = label.lower()

                    if req_id:
                        existing_idx = next((idx for idx, c in enumerate(categories) if c["id"] == req_id), -1)
                        if existing_idx < 0:
                            return self.send_json(404, {"ok": False, "error": "Không tìm thấy phân loại."})
                        if any(
                            idx != existing_idx and c["label"].strip().lower() == label_lower
                            for idx, c in enumerate(categories)
                        ):
                            return self.send_json(400, {"ok": False, "error": "Tên phân loại đã tồn tại."})
                        saved_category = {"id": req_id, "label": label}
                        categories[existing_idx] = saved_category
                        for it in next_items:
                            if normalize_public_html_category(it.get("category")) == req_id:
                                it["category"] = req_id
                                it["categoryLabel"] = label
                    else:
                        if any(c["label"].strip().lower() == label_lower for c in categories):
                            return self.send_json(400, {"ok": False, "error": "Tên phân loại đã tồn tại."})
                        used_ids = {c["id"] for c in categories}
                        for it in next_items:
                            item_cat = normalize_public_html_category_id(it.get("category"))
                            if item_cat:
                                used_ids.add(item_cat)
                        new_id = generate_public_html_category_slug(label, used_ids)
                        saved_category = {"id": new_id, "label": label}
                        categories.append(saved_category)

                    sorted_items = sort_public_html_items_desc(next_items)
                    db["publicHtmlCategories"] = categories
                    db["publicHtmlItems"] = sorted_items
                    save_db(db)
                    return self.send_json(
                        200,
                        {
                            "ok": True,
                            "category": copy.deepcopy(saved_category),
                            "categories": copy.deepcopy(categories),
                            "items": copy.deepcopy(sorted_items),
                        },
                    )
            except Exception:
                return self.send_json(500, {"ok": False, "error": "Lỗi máy chủ nội bộ. Vui lòng thử lại sau."})

        if parsed.path == "/api/public-html/categories/delete":
            session = get_session_from_headers(self.headers)
            if not session:
                return self.send_json(401, {"ok": False, "error": "Unauthorized"})
            if session.get("role") != "teacher":
                return self.send_json(403, {"ok": False, "error": "Forbidden"})

            payload, ok = parse_json_dict(raw_body)
            if not ok:
                return self.send_json(400, {"ok": False, "error": "Dữ liệu JSON không hợp lệ."})

            target_id = normalize_public_html_category_id(payload.get("id"))
            if not target_id:
                return self.send_json(400, {"ok": False, "error": "Thiếu mã phân loại (id)."})

            try:
                with DB_LOCK:
                    db = load_db()
                    categories = ensure_public_html_categories(db.get("publicHtmlCategories"))
                    target_idx = next((idx for idx, c in enumerate(categories) if c["id"] == target_id), -1)
                    if target_idx < 0:
                        return self.send_json(404, {"ok": False, "error": "Không tìm thấy phân loại."})
                    if len(categories) <= 1:
                        return self.send_json(
                            400,
                            {"ok": False, "error": "Cần giữ lại ít nhất 1 mục phân loại."},
                        )

                    remaining_categories = [c for c in categories if c["id"] != target_id]
                    fallback_cat = remaining_categories[0]
                    items = db.get("publicHtmlItems") if isinstance(db.get("publicHtmlItems"), list) else []
                    next_items = []
                    for it in items:
                        if not isinstance(it, dict):
                            continue
                        copy_it = copy.deepcopy(it)
                        if normalize_public_html_category(copy_it.get("category")) == target_id:
                            copy_it["category"] = fallback_cat["id"]
                            copy_it["categoryLabel"] = fallback_cat["label"]
                        next_items.append(copy_it)

                    sorted_items = sort_public_html_items_desc(next_items)
                    db["publicHtmlCategories"] = remaining_categories
                    db["publicHtmlItems"] = sorted_items
                    save_db(db)
                    return self.send_json(
                        200,
                        {
                            "ok": True,
                            "categories": copy.deepcopy(remaining_categories),
                            "items": copy.deepcopy(sorted_items),
                        },
                    )
            except Exception:
                return self.send_json(500, {"ok": False, "error": "Lỗi máy chủ nội bộ. Vui lòng thử lại sau."})

        if parsed.path == "/api/public-html/delete":
            session = get_session_from_headers(self.headers)
            if not session:
                return self.send_json(401, {"ok": False, "error": "Unauthorized"})
            if session.get("role") != "teacher":
                return self.send_json(403, {"ok": False, "error": "Forbidden"})

            payload, ok = parse_json_dict(raw_body)
            if not ok:
                return self.send_json(400, {"ok": False, "error": "Dữ liệu JSON không hợp lệ."})

            target_id = str(payload.get("id") or "").strip()
            if not target_id:
                return self.send_json(400, {"ok": False, "error": "Thiếu mã mục HTML (id)."})

            try:
                with DB_LOCK:
                    db = load_db()
                    items = db.get("publicHtmlItems") if isinstance(db.get("publicHtmlItems"), list) else []
                    target_item = None
                    next_items = []
                    for it in items:
                        if target_item is None and isinstance(it, dict) and str(it.get("id") or "").strip() == target_id:
                            target_item = it
                            continue
                        if isinstance(it, dict):
                            next_items.append(it)

                    if target_item is None:
                        return self.send_json(404, {"ok": False, "error": "Không tìm thấy mục HTML."})

                    old_app_key = extract_item_app_key(target_item)
                    sorted_items = sort_public_html_items_desc(next_items)
                    db["publicHtmlItems"] = sorted_items
                    save_db(db)

                    if old_app_key and not is_app_key_referenced_in_db(db, old_app_key):
                        try:
                            delete_html_app_bundle(old_app_key)
                        except OSError:
                            pass

                    return self.send_json(
                        200,
                        {
                            "ok": True,
                            "deletedId": target_id,
                            "items": copy.deepcopy(sorted_items),
                        },
                    )
            except Exception:
                return self.send_json(500, {"ok": False, "error": "Lỗi máy chủ nội bộ. Vui lòng thử lại sau."})

        if parsed.path == "/api/html-apps/delete":
            session = get_session_from_headers(self.headers)
            if not session:
                return self.send_json(401, {"ok": False, "error": "Unauthorized"})
            if session.get("role") != "teacher":
                return self.send_json(403, {"ok": False, "error": "Forbidden"})

            payload, ok = parse_json_dict(raw_body)
            if not ok:
                return self.send_json(400, {"ok": False, "error": "Dữ liệu JSON không hợp lệ."})

            app_key = payload.get("appKey")
            if not is_valid_app_key(app_key):
                return self.send_json(400, {"ok": False, "error": "appKey không hợp lệ."})

            try:
                with DB_LOCK:
                    delete_html_app_bundle(app_key)
                return self.send_json(200, {"ok": True})
            except Exception:
                return self.send_json(500, {"ok": False, "error": "Lỗi máy chủ khi xóa gói ứng dụng."})

        if parsed.path == "/api/link-preview":
            session = get_session_from_headers(self.headers)
            if not session:
                return self.send_json(401, {"ok": False, "error": "Unauthorized"})
            if session.get("role") != "teacher":
                return self.send_json(403, {"ok": False, "error": "Forbidden"})

            payload, ok = parse_json_dict(raw_body)
            if not ok:
                return self.send_json(400, {"ok": False, "error": "Dữ liệu JSON không hợp lệ."})

            target_check = validate_link_preview_url(payload.get("url"))
            if not target_check["ok"]:
                return self.send_json(400, {"ok": False, "error": target_check["error"]})

            result = inspect_link_preview(target_check["url"])
            return self.send_json(200, result)

        if parsed.path == "/api/collections/save":
            session = get_session_from_headers(self.headers)
            if not session:
                return self.send_json(401, {"ok": False, "error": "Unauthorized"})
            if session.get("role") != "teacher":
                return self.send_json(403, {"ok": False, "error": "Forbidden"})

            payload, ok = parse_json_dict(raw_body)
            if not ok:
                return self.send_json(400, {"ok": False, "error": "Dữ liệu JSON không hợp lệ."})

            title = str(payload.get("title") or "").strip()[:160] if isinstance(payload.get("title"), str) else ""
            if not title:
                return self.send_json(400, {"ok": False, "error": "Vui lòng nhập tên món đồ sưu tập."})
            images = normalize_collection_images_list(payload.get("images"), payload.get("cover") or "")
            if not images:
                return self.send_json(400, {"ok": False, "error": "Vui lòng tải ít nhất 1 ảnh cho món đồ sưu tập."})
            origin = str(payload.get("origin") or "").strip()[:120]
            era = str(payload.get("era") or "").strip()[:80]
            material = str(payload.get("material") or "").strip()[:160]
            summary = str(payload.get("summary") or "").strip()[:320]
            story = str(payload.get("story") or "").strip()[:8000]
            featured = bool(payload.get("featured"))
            raw_cat = payload.get("category")
            raw_cat_label = str(payload.get("categoryLabel") or "").strip()[:60]
            req_id = str(payload.get("id") or "").strip()

            try:
                with DB_LOCK:
                    db = load_db()
                    categories = ensure_collection_categories(db.get("collectionCategories"))
                    cat_id = normalize_collection_category_id(raw_cat) or categories[0]["id"]
                    found_cat = next((c for c in categories if c["id"] == cat_id), None)
                    if found_cat:
                        cat_label = found_cat["label"]
                    elif raw_cat_label:
                        cat_label = raw_cat_label
                        if not any(c["label"].lower() == raw_cat_label.lower() for c in categories):
                            categories.append({"id": cat_id, "label": raw_cat_label})
                    else:
                        cat_id = categories[0]["id"]
                        cat_label = categories[0]["label"]

                    items = [
                        dict(it)
                        for it in (db.get("collectionItems") if isinstance(db.get("collectionItems"), list) else [])
                        if isinstance(it, dict)
                    ]
                    existing_idx = next(
                        (i for i, it in enumerate(items) if req_id and str(it.get("id") or "").strip() == req_id),
                        -1,
                    )
                    now_ms = int(time.time() * 1000)
                    item_id = f"col-{now_ms}-{secrets.token_hex(3)}"
                    created_at_ms = now_ms
                    created_at = format_datetime_vn(now_ms / 1000.0)
                    if existing_idx >= 0:
                        item_id = str(items[existing_idx].get("id") or item_id).strip()
                        raw_ms = items[existing_idx].get("createdAtMs")
                        if isinstance(raw_ms, (int, float)) and raw_ms > 0:
                            created_at_ms = int(raw_ms)
                        created_at = str(items[existing_idx].get("createdAt") or "").strip() or format_datetime_vn(
                            created_at_ms / 1000.0
                        )

                    saved_item = {
                        "id": item_id,
                        "title": title,
                        "category": cat_id,
                        "categoryLabel": cat_label,
                        "origin": origin,
                        "era": era,
                        "material": material,
                        "summary": summary,
                        "story": story,
                        "images": images,
                        "cover": images[0],
                        "featured": featured,
                        "createdAt": created_at,
                        "createdAtMs": created_at_ms,
                        "updatedAtMs": now_ms,
                    }
                    if existing_idx >= 0:
                        items[existing_idx] = saved_item
                    else:
                        items.insert(0, saved_item)
                    sorted_items = sort_collection_items_desc(items)
                    db["collectionCategories"] = categories
                    db["collectionItems"] = sorted_items
                    save_db(db)
                    return self.send_json(
                        200,
                        {
                            "ok": True,
                            "item": saved_item,
                            "categories": build_collection_categories_with_counts(categories, sorted_items),
                            "items": sorted_items,
                        },
                    )
            except Exception:
                return self.send_json(500, {"ok": False, "error": "Lỗi máy chủ khi lưu bộ sưu tập."})

        if parsed.path == "/api/collections/delete":
            session = get_session_from_headers(self.headers)
            if not session:
                return self.send_json(401, {"ok": False, "error": "Unauthorized"})
            if session.get("role") != "teacher":
                return self.send_json(403, {"ok": False, "error": "Forbidden"})

            payload, ok = parse_json_dict(raw_body)
            if not ok:
                return self.send_json(400, {"ok": False, "error": "Dữ liệu JSON không hợp lệ."})
            target_id = str(payload.get("id") or "").strip()
            if not target_id:
                return self.send_json(400, {"ok": False, "error": "Thiếu mã mục sưu tập (id)."})

            try:
                with DB_LOCK:
                    db = load_db()
                    categories = ensure_collection_categories(db.get("collectionCategories"))
                    items = db.get("collectionItems") if isinstance(db.get("collectionItems"), list) else []
                    found = False
                    next_items = []
                    for it in items:
                        if not found and isinstance(it, dict) and str(it.get("id") or "").strip() == target_id:
                            found = True
                            continue
                        if isinstance(it, dict):
                            next_items.append(dict(it))
                    if not found:
                        return self.send_json(404, {"ok": False, "error": "Không tìm thấy mục sưu tập."})
                    sorted_items = sort_collection_items_desc(next_items)
                    db["collectionCategories"] = categories
                    db["collectionItems"] = sorted_items
                    save_db(db)
                try:
                    conn = open_visits_db()
                    conn.execute("DELETE FROM public_item_reactions WHERE item_id = ?", (target_id,))
                    conn.commit()
                    conn.close()
                except Exception:
                    pass
                return self.send_json(
                    200,
                    {
                        "ok": True,
                        "deletedId": target_id,
                        "categories": build_collection_categories_with_counts(categories, sorted_items),
                        "items": sorted_items,
                    },
                )
            except Exception:
                return self.send_json(500, {"ok": False, "error": "Lỗi máy chủ khi xóa mục sưu tập."})

        if parsed.path == "/api/collections/categories/save":
            session = get_session_from_headers(self.headers)
            if not session:
                return self.send_json(401, {"ok": False, "error": "Unauthorized"})
            if session.get("role") != "teacher":
                return self.send_json(403, {"ok": False, "error": "Forbidden"})

            payload, ok = parse_json_dict(raw_body)
            if not ok:
                return self.send_json(400, {"ok": False, "error": "Dữ liệu JSON không hợp lệ."})
            label = str(payload.get("label") or "").strip()[:60] if isinstance(payload.get("label"), str) else ""
            if not label:
                return self.send_json(400, {"ok": False, "error": "Tên chủ đề sưu tập không được để trống."})
            raw_id_str = str(payload.get("id") or "").strip() if payload.get("id") is not None else ""
            req_id = normalize_collection_category_id(raw_id_str) if raw_id_str else ""
            if raw_id_str and not req_id:
                return self.send_json(400, {"ok": False, "error": "Mã chủ đề không hợp lệ."})

            try:
                with DB_LOCK:
                    db = load_db()
                    categories = ensure_collection_categories(db.get("collectionCategories"))
                    items = [
                        dict(it)
                        for it in (db.get("collectionItems") if isinstance(db.get("collectionItems"), list) else [])
                        if isinstance(it, dict)
                    ]
                    label_lower = label.lower()
                    if req_id:
                        idx = next((i for i, c in enumerate(categories) if c["id"] == req_id), -1)
                        if idx < 0:
                            return self.send_json(404, {"ok": False, "error": "Không tìm thấy chủ đề."})
                        if any(i != idx and c["label"].strip().lower() == label_lower for i, c in enumerate(categories)):
                            return self.send_json(400, {"ok": False, "error": "Tên chủ đề đã tồn tại."})
                        saved_cat = {"id": req_id, "label": label}
                        categories[idx] = saved_cat
                        for it in items:
                            if normalize_collection_category_id(it.get("category")) == req_id:
                                it["category"] = req_id
                                it["categoryLabel"] = label
                    else:
                        if any(c["label"].strip().lower() == label_lower for c in categories):
                            return self.send_json(400, {"ok": False, "error": "Tên chủ đề đã tồn tại."})
                        used_ids = {c["id"] for c in categories}
                        for it in items:
                            cid = normalize_collection_category_id(it.get("category"))
                            if cid:
                                used_ids.add(cid)
                        saved_cat = {"id": generate_collection_category_slug(label, used_ids), "label": label}
                        categories.append(saved_cat)

                    sorted_items = sort_collection_items_desc(items)
                    db["collectionCategories"] = categories
                    db["collectionItems"] = sorted_items
                    save_db(db)
                    return self.send_json(
                        200,
                        {
                            "ok": True,
                            "category": saved_cat,
                            "categories": build_collection_categories_with_counts(categories, sorted_items),
                            "items": sorted_items,
                        },
                    )
            except Exception:
                return self.send_json(500, {"ok": False, "error": "Lỗi máy chủ khi lưu chủ đề."})

        if parsed.path == "/api/collections/categories/delete":
            session = get_session_from_headers(self.headers)
            if not session:
                return self.send_json(401, {"ok": False, "error": "Unauthorized"})
            if session.get("role") != "teacher":
                return self.send_json(403, {"ok": False, "error": "Forbidden"})

            payload, ok = parse_json_dict(raw_body)
            if not ok:
                return self.send_json(400, {"ok": False, "error": "Dữ liệu JSON không hợp lệ."})
            target_id = normalize_collection_category_id(payload.get("id"))
            if not target_id:
                return self.send_json(400, {"ok": False, "error": "Thiếu mã chủ đề (id)."})

            try:
                with DB_LOCK:
                    db = load_db()
                    categories = ensure_collection_categories(db.get("collectionCategories"))
                    if not any(c["id"] == target_id for c in categories):
                        return self.send_json(404, {"ok": False, "error": "Không tìm thấy chủ đề."})
                    if len(categories) <= 1:
                        return self.send_json(400, {"ok": False, "error": "Cần giữ lại ít nhất 1 chủ đề sưu tập."})
                    remaining = [c for c in categories if c["id"] != target_id]
                    fallback_cat = remaining[0]
                    items = []
                    for it in (db.get("collectionItems") if isinstance(db.get("collectionItems"), list) else []):
                        if not isinstance(it, dict):
                            continue
                        copy_it = dict(it)
                        if normalize_collection_category_id(copy_it.get("category")) == target_id:
                            copy_it["category"] = fallback_cat["id"]
                            copy_it["categoryLabel"] = fallback_cat["label"]
                        items.append(copy_it)
                    sorted_items = sort_collection_items_desc(items)
                    db["collectionCategories"] = remaining
                    db["collectionItems"] = sorted_items
                    save_db(db)
                    return self.send_json(
                        200,
                        {
                            "ok": True,
                            "deletedId": target_id,
                            "fallbackId": fallback_cat["id"],
                            "categories": build_collection_categories_with_counts(remaining, sorted_items),
                            "items": sorted_items,
                        },
                    )
            except Exception:
                return self.send_json(500, {"ok": False, "error": "Lỗi máy chủ khi xóa chủ đề."})

        if parsed.path == "/api/public-docs/save":
            session = get_session_from_headers(self.headers)
            if not session:
                return self.send_json(401, {"ok": False, "error": "Unauthorized"})
            if session.get("role") != "teacher":
                return self.send_json(403, {"ok": False, "error": "Forbidden"})

            payload, ok = parse_json_dict(raw_body)
            if not ok:
                return self.send_json(400, {"ok": False, "error": "Dữ liệu JSON không hợp lệ."})
            title = str(payload.get("title") or "").strip()[:160] if isinstance(payload.get("title"), str) else ""
            if not title:
                return self.send_json(400, {"ok": False, "error": "Vui lòng nhập tên tài liệu."})
            file_url = normalize_public_doc_url(payload.get("fileUrl"))
            if not file_url:
                return self.send_json(
                    400,
                    {"ok": False, "error": "Vui lòng tải file PDF, Word (.doc/.docx) hoặc hình ảnh hợp lệ lên."},
                )
            file_name = str(payload.get("fileName") or "").strip()[:160] or file_url.split("/")[-1] or "tai-lieu"
            file_size = str(payload.get("fileSize") or "").strip()[:40]
            file_type, file_ext = detect_public_doc_file_kind(file_url, file_name)
            summary = str(payload.get("summary") or "").strip()[:320]
            raw_cat = payload.get("category")
            raw_cat_label = str(payload.get("categoryLabel") or "").strip()[:60]
            req_id = str(payload.get("id") or "").strip()

            try:
                with DB_LOCK:
                    db = load_db()
                    categories = ensure_public_doc_categories(db.get("publicDocCategories"))
                    cat_id = normalize_collection_category_id(raw_cat) or categories[0]["id"]
                    found_cat = next((c for c in categories if c["id"] == cat_id), None)
                    if found_cat:
                        cat_label = found_cat["label"]
                    elif raw_cat_label:
                        cat_label = raw_cat_label
                        if not any(c["label"].lower() == raw_cat_label.lower() for c in categories):
                            categories.append({"id": cat_id, "label": raw_cat_label})
                    else:
                        cat_id = categories[0]["id"]
                        cat_label = categories[0]["label"]

                    items = [
                        dict(it)
                        for it in (db.get("publicDocItems") if isinstance(db.get("publicDocItems"), list) else [])
                        if isinstance(it, dict)
                    ]
                    existing_idx = next(
                        (i for i, it in enumerate(items) if req_id and str(it.get("id") or "").strip() == req_id),
                        -1,
                    )
                    now_ms = int(time.time() * 1000)
                    item_id = f"pdoc-{now_ms}-{secrets.token_hex(3)}"
                    created_at_ms = now_ms
                    created_at = format_datetime_vn(now_ms / 1000.0)
                    if existing_idx >= 0:
                        item_id = str(items[existing_idx].get("id") or item_id).strip()
                        raw_ms = items[existing_idx].get("createdAtMs")
                        if isinstance(raw_ms, (int, float)) and raw_ms > 0:
                            created_at_ms = int(raw_ms)
                        created_at = str(items[existing_idx].get("createdAt") or "").strip() or format_datetime_vn(
                            created_at_ms / 1000.0
                        )

                    saved_item = {
                        "id": item_id,
                        "title": title,
                        "category": cat_id,
                        "categoryLabel": cat_label,
                        "summary": summary,
                        "fileUrl": file_url,
                        "fileName": file_name,
                        "fileType": file_type,
                        "fileExt": file_ext,
                        "fileSize": file_size,
                        "createdAt": created_at,
                        "createdAtMs": created_at_ms,
                        "updatedAtMs": now_ms,
                    }
                    if existing_idx >= 0:
                        items[existing_idx] = saved_item
                    else:
                        items.insert(0, saved_item)
                    sorted_items = sort_public_doc_items_desc(items)
                    db["publicDocCategories"] = categories
                    db["publicDocItems"] = sorted_items
                    save_db(db)
                    return self.send_json(
                        200,
                        {
                            "ok": True,
                            "item": saved_item,
                            "categories": build_public_doc_categories_with_counts(categories, sorted_items),
                            "items": sorted_items,
                        },
                    )
            except Exception:
                return self.send_json(500, {"ok": False, "error": "Lỗi máy chủ khi lưu tài liệu."})

        if parsed.path == "/api/public-docs/delete":
            session = get_session_from_headers(self.headers)
            if not session:
                return self.send_json(401, {"ok": False, "error": "Unauthorized"})
            if session.get("role") != "teacher":
                return self.send_json(403, {"ok": False, "error": "Forbidden"})

            payload, ok = parse_json_dict(raw_body)
            if not ok:
                return self.send_json(400, {"ok": False, "error": "Dữ liệu JSON không hợp lệ."})
            target_id = str(payload.get("id") or "").strip()
            if not target_id:
                return self.send_json(400, {"ok": False, "error": "Thiếu mã tài liệu (id)."})

            try:
                with DB_LOCK:
                    db = load_db()
                    categories = ensure_public_doc_categories(db.get("publicDocCategories"))
                    items = db.get("publicDocItems") if isinstance(db.get("publicDocItems"), list) else []
                    found = False
                    next_items = []
                    for it in items:
                        if not found and isinstance(it, dict) and str(it.get("id") or "").strip() == target_id:
                            found = True
                            continue
                        if isinstance(it, dict):
                            next_items.append(dict(it))
                    if not found:
                        return self.send_json(404, {"ok": False, "error": "Không tìm thấy tài liệu."})
                    sorted_items = sort_public_doc_items_desc(next_items)
                    db["publicDocCategories"] = categories
                    db["publicDocItems"] = sorted_items
                    save_db(db)
                try:
                    conn = open_visits_db()
                    conn.execute("DELETE FROM public_item_reactions WHERE item_id = ?", (target_id,))
                    conn.commit()
                    conn.close()
                except Exception:
                    pass
                return self.send_json(
                    200,
                    {
                        "ok": True,
                        "deletedId": target_id,
                        "categories": build_public_doc_categories_with_counts(categories, sorted_items),
                        "items": sorted_items,
                    },
                )
            except Exception:
                return self.send_json(500, {"ok": False, "error": "Lỗi máy chủ khi xóa tài liệu."})

        if parsed.path == "/api/public-docs/categories/save":
            session = get_session_from_headers(self.headers)
            if not session:
                return self.send_json(401, {"ok": False, "error": "Unauthorized"})
            if session.get("role") != "teacher":
                return self.send_json(403, {"ok": False, "error": "Forbidden"})

            payload, ok = parse_json_dict(raw_body)
            if not ok:
                return self.send_json(400, {"ok": False, "error": "Dữ liệu JSON không hợp lệ."})
            label = str(payload.get("label") or "").strip()[:60] if isinstance(payload.get("label"), str) else ""
            if not label:
                return self.send_json(400, {"ok": False, "error": "Tên phân loại tài liệu không được để trống."})
            raw_id_str = str(payload.get("id") or "").strip() if payload.get("id") is not None else ""
            req_id = normalize_collection_category_id(raw_id_str) if raw_id_str else ""
            if raw_id_str and not req_id:
                return self.send_json(400, {"ok": False, "error": "Mã phân loại không hợp lệ."})

            try:
                with DB_LOCK:
                    db = load_db()
                    categories = ensure_public_doc_categories(db.get("publicDocCategories"))
                    items = [
                        dict(it)
                        for it in (db.get("publicDocItems") if isinstance(db.get("publicDocItems"), list) else [])
                        if isinstance(it, dict)
                    ]
                    label_lower = label.lower()
                    if req_id:
                        idx = next((i for i, c in enumerate(categories) if c["id"] == req_id), -1)
                        if idx < 0:
                            return self.send_json(404, {"ok": False, "error": "Không tìm thấy phân loại."})
                        if any(i != idx and c["label"].strip().lower() == label_lower for i, c in enumerate(categories)):
                            return self.send_json(400, {"ok": False, "error": "Tên phân loại đã tồn tại."})
                        saved_cat = {"id": req_id, "label": label}
                        categories[idx] = saved_cat
                        for it in items:
                            if normalize_collection_category_id(it.get("category")) == req_id:
                                it["category"] = req_id
                                it["categoryLabel"] = label
                    else:
                        if any(c["label"].strip().lower() == label_lower for c in categories):
                            return self.send_json(400, {"ok": False, "error": "Tên phân loại đã tồn tại."})
                        used_ids = {c["id"] for c in categories}
                        for it in items:
                            cid = normalize_collection_category_id(it.get("category"))
                            if cid:
                                used_ids.add(cid)
                        saved_cat = {"id": generate_collection_category_slug(label, used_ids), "label": label}
                        categories.append(saved_cat)

                    sorted_items = sort_public_doc_items_desc(items)
                    db["publicDocCategories"] = categories
                    db["publicDocItems"] = sorted_items
                    save_db(db)
                    return self.send_json(
                        200,
                        {
                            "ok": True,
                            "category": saved_cat,
                            "categories": build_public_doc_categories_with_counts(categories, sorted_items),
                            "items": sorted_items,
                        },
                    )
            except Exception:
                return self.send_json(500, {"ok": False, "error": "Lỗi máy chủ khi lưu phân loại."})

        if parsed.path == "/api/public-docs/categories/delete":
            session = get_session_from_headers(self.headers)
            if not session:
                return self.send_json(401, {"ok": False, "error": "Unauthorized"})
            if session.get("role") != "teacher":
                return self.send_json(403, {"ok": False, "error": "Forbidden"})

            payload, ok = parse_json_dict(raw_body)
            if not ok:
                return self.send_json(400, {"ok": False, "error": "Dữ liệu JSON không hợp lệ."})
            target_id = normalize_collection_category_id(payload.get("id"))
            if not target_id:
                return self.send_json(400, {"ok": False, "error": "Thiếu mã phân loại (id)."})

            try:
                with DB_LOCK:
                    db = load_db()
                    categories = ensure_public_doc_categories(db.get("publicDocCategories"))
                    if not any(c["id"] == target_id for c in categories):
                        return self.send_json(404, {"ok": False, "error": "Không tìm thấy phân loại."})
                    if len(categories) <= 1:
                        return self.send_json(400, {"ok": False, "error": "Cần giữ lại ít nhất 1 phân loại tài liệu."})
                    remaining = [c for c in categories if c["id"] != target_id]
                    fallback_cat = remaining[0]
                    items = []
                    for it in (db.get("publicDocItems") if isinstance(db.get("publicDocItems"), list) else []):
                        if not isinstance(it, dict):
                            continue
                        copy_it = dict(it)
                        if normalize_collection_category_id(copy_it.get("category")) == target_id:
                            copy_it["category"] = fallback_cat["id"]
                            copy_it["categoryLabel"] = fallback_cat["label"]
                        items.append(copy_it)
                    sorted_items = sort_public_doc_items_desc(items)
                    db["publicDocCategories"] = remaining
                    db["publicDocItems"] = sorted_items
                    save_db(db)
                    return self.send_json(
                        200,
                        {
                            "ok": True,
                            "deletedId": target_id,
                            "fallbackId": fallback_cat["id"],
                            "categories": build_public_doc_categories_with_counts(remaining, sorted_items),
                            "items": sorted_items,
                        },
                    )
            except Exception:
                return self.send_json(500, {"ok": False, "error": "Lỗi máy chủ khi xóa phân loại."})

        return self.send_json(404, {"ok": False, "error": "Endpoint not found"})


KNOWN_NON_EMBEDDABLE_DOMAINS = (
    "blooket.com",
    "kahoot.it",
    "kahoot.com",
    "quizizz.com",
    "wayground.com",
    "facebook.com",
    "instagram.com",
    "tiktok.com",
    "twitter.com",
    "x.com",
    "notion.so",
    "notion.site",
    "canva.com",
    "forms.gle",
    "github.com",
    "zalo.me",
    "docs.google.com",
    "drive.google.com",
)


def is_known_non_embeddable_domain(hostname):
    h = str(hostname or "").strip().lower().rstrip(".")
    if not h:
        return False
    return any(h == d or h.endswith("." + d) for d in KNOWN_NON_EMBEDDABLE_DOMAINS)


def is_blocked_link_preview_host(hostname):
    h = str(hostname or "").strip().lower().rstrip(".")
    if not h or "." not in h:
        return True
    if h == "localhost" or h.endswith(".localhost") or h.endswith(".local") or h.endswith(".internal"):
        return True
    if ":" in h or h.startswith("[") or h.endswith("]"):
        return True
    if re.match(r"^\d{1,3}(\.\d{1,3}){3}$", h):
        return True
    try:
        ip = ipaddress.ip_address(h)
        if ip.is_private or ip.is_loopback or ip.is_link_local or ip.is_reserved or ip.is_multicast:
            return True
    except ValueError:
        pass
    return False


def validate_link_preview_url(raw_url):
    raw = str(raw_url or "").strip()
    if not raw or len(raw) > 2000:
        return {"ok": False, "error": "URL không hợp lệ."}
    try:
        parsed = urlparse(raw)
    except Exception:
        return {"ok": False, "error": "URL không hợp lệ."}
    if parsed.scheme.lower() not in ("http", "https"):
        return {"ok": False, "error": "Chỉ hỗ trợ liên kết http:// hoặc https://."}
    if parsed.username or parsed.password:
        return {"ok": False, "error": "URL không được chứa thông tin đăng nhập."}
    try:
        port = parsed.port
    except ValueError:
        return {"ok": False, "error": "URL không hợp lệ."}
    if port is not None and port not in (80, 443):
        return {"ok": False, "error": "Cổng mạng của URL không được hỗ trợ."}
    hostname = parsed.hostname or ""
    if is_blocked_link_preview_host(hostname):
        return {"ok": False, "error": "Không thể xem trước địa chỉ mạng nội bộ hoặc IP trực tiếp."}
    return {"ok": True, "url": parsed, "raw": raw}


def get_smart_link_embed_url(parsed_url):
    if not parsed_url:
        return ""
    host = (parsed_url.hostname or "").lower()
    path_str = parsed_url.path or ""
    video_id = ""
    if host == "youtu.be":
        video_id = path_str.lstrip("/").split("/")[0]
    elif host == "youtube.com" or host.endswith(".youtube.com"):
        if path_str == "/watch":
            qs = parse_qs(parsed_url.query or "")
            video_id = (qs.get("v") or [""])[0]
        elif path_str.startswith("/shorts/") or path_str.startswith("/embed/"):
            parts = path_str.split("/")
            video_id = parts[2] if len(parts) > 2 else ""
    if video_id and re.match(r"^[a-zA-Z0-9_-]{6,20}$", video_id):
        return f"https://www.youtube.com/embed/{video_id}"
    return ""


def format_default_link_site_name(hostname):
    h = str(hostname or "").strip().lower()
    if not h:
        return ""
    if h == "blooket.com" or h.endswith(".blooket.com"):
        return "Blooket"
    if h in ("kahoot.it", "kahoot.com") or h.endswith(".kahoot.com"):
        return "Kahoot!"
    if h == "quizizz.com" or h.endswith(".quizizz.com"):
        return "Quizizz"
    if h == "canva.com" or h.endswith(".canva.com"):
        return "Canva"
    if h == "youtube.com" or h.endswith(".youtube.com") or h == "youtu.be":
        return "YouTube"
    stripped = re.sub(r"^(www|dashboard|app|play|create)\.", "", h, flags=re.IGNORECASE)
    root_label = stripped.split(".")[0] or h
    return root_label[:1].upper() + root_label[1:]


def header_blocks_framing(headers):
    if not headers:
        return False
    xfo = str(headers.get("x-frame-options") or "").strip()
    if xfo and re.search(r"(deny|sameorigin|allow-from)", xfo, re.IGNORECASE):
        return True
    csp = str(headers.get("content-security-policy") or "")
    m = re.search(r"frame-ancestors\s+([^;]+)", csp, re.IGNORECASE)
    if m:
        directive = m.group(1).lower()
        if "'none'" in directive:
            return True
        tokens = directive.strip().split()
        allows_ms_mai = any(t == "*" or t == "https:" or "msmaihuynhenglish.com" in t for t in tokens)
        if not allows_ms_mai:
            return True
    return False


def _read_meta_tag_content(head_html, attr_name, attr_value):
    escaped = re.escape(attr_value)
    p1 = re.compile(
        rf"<meta[^>]*\b{attr_name}\s*=\s*[\"']{escaped}[\"'][^>]*\bcontent\s*=\s*([\"'])([\s\S]*?)\1[^>]*>",
        re.IGNORECASE,
    )
    m1 = p1.search(head_html)
    if m1 and m1.group(2):
        return re.sub(r"\s+", " ", html_lib.unescape(m1.group(2))).strip()
    p2 = re.compile(
        rf"<meta[^>]*\bcontent\s*=\s*([\"'])([\s\S]*?)\1[^>]*\b{attr_name}\s*=\s*[\"']{escaped}[\"'][^>]*>",
        re.IGNORECASE,
    )
    m2 = p2.search(head_html)
    if m2 and m2.group(2):
        return re.sub(r"\s+", " ", html_lib.unescape(m2.group(2))).strip()
    return ""


def extract_link_html_metadata(head_html, final_url):
    snippet = str(head_html or "")[:65536]
    title = _read_meta_tag_content(snippet, "property", "og:title") or _read_meta_tag_content(
        snippet, "name", "twitter:title"
    )
    if not title:
        tm = re.search(r"<title[^>]*>([\s\S]*?)</title>", snippet, re.IGNORECASE)
        if tm and tm.group(1):
            title = re.sub(r"\s+", " ", html_lib.unescape(tm.group(1))).strip()
    if re.match(
        r"^(just a moment|attention required|access denied|403 forbidden|cloudflare|security check)",
        title,
        re.IGNORECASE,
    ):
        title = ""

    description = (
        _read_meta_tag_content(snippet, "property", "og:description")
        or _read_meta_tag_content(snippet, "name", "twitter:description")
        or _read_meta_tag_content(snippet, "name", "description")
    )
    if re.search(r"enable javascript and cookies|attention required", description, re.IGNORECASE):
        description = ""

    image = _read_meta_tag_content(snippet, "property", "og:image") or _read_meta_tag_content(
        snippet, "name", "twitter:image"
    )
    if image:
        try:
            resolved_img = urljoin(final_url, image)
            img_parsed = urlparse(resolved_img)
            image = resolved_img[:500] if img_parsed.scheme.lower() == "https" else ""
        except Exception:
            image = ""

    site_name = _read_meta_tag_content(snippet, "property", "og:site_name")
    return {
        "title": title[:160],
        "description": description[:240],
        "image": image[:500],
        "siteName": site_name[:80],
    }


class _NoRedirectHandler(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


def inspect_link_preview(parsed_url):
    final_url = parsed_url.geturl()
    final_host = (parsed_url.hostname or "").lower()
    smart_embed = get_smart_link_embed_url(parsed_url)
    known_blocked = is_known_non_embeddable_domain(final_host)
    default_site_name = format_default_link_site_name(final_host)
    extracted = {"title": "", "description": "", "image": "", "siteName": ""}
    embeddable = True if smart_embed else (not known_blocked)
    reason = "smart_embed" if smart_embed else ("known_blocked" if known_blocked else "embeddable")

    opener = urllib.request.build_opener(_NoRedirectHandler())
    current_url = final_url
    status_code = 0
    resp_headers = None
    body_text = ""

    for hop in range(4):
        hop_check = validate_link_preview_url(current_url)
        if not hop_check["ok"]:
            status_code = 0
            resp_headers = None
            break
        hop_parsed = hop_check["url"]
        final_url = hop_parsed.geturl()
        final_host = (hop_parsed.hostname or "").lower()
        smart_embed = smart_embed or get_smart_link_embed_url(hop_parsed)
        if is_known_non_embeddable_domain(final_host):
            known_blocked = True

        req = urllib.request.Request(
            final_url,
            method="GET",
            headers={
                "User-Agent": "Mozilla/5.0 (compatible; MsMaiEnglishBot/1.0)",
                "Accept": "text/html,application/xhtml+xml;q=0.9,*/*;q=0.8",
                "Accept-Language": "vi,en-US;q=0.9,en;q=0.8",
            },
        )
        try:
            with opener.open(req, timeout=4.5) as resp:
                status_code = getattr(resp, "status", 200) or 200
                resp_headers = resp.headers
                ctype = str(resp_headers.get("content-type") or "").lower()
                if status_code < 400 and (
                    not ctype or "text/html" in ctype or "application/xhtml+xml" in ctype
                ):
                    raw_chunk = resp.read(65536)
                    body_text = raw_chunk.decode("utf-8", errors="replace")
                break
        except urllib.error.HTTPError as he:
            status_code = he.code
            resp_headers = he.headers
            if 300 <= status_code < 400 and resp_headers and resp_headers.get("location") and hop < 3:
                current_url = urljoin(final_url, resp_headers.get("location"))
                continue
            break
        except Exception:
            status_code = 0
            resp_headers = None
            break

    if not status_code:
        if not smart_embed:
            embeddable = False
            reason = "known_blocked" if known_blocked else "protected"
    else:
        header_blocked = header_blocks_framing(resp_headers)
        if smart_embed:
            embeddable = True
            reason = "smart_embed"
        elif known_blocked:
            embeddable = False
            reason = "known_blocked"
        elif header_blocked:
            embeddable = False
            reason = "frame_blocked"
        elif status_code >= 400:
            embeddable = False
            reason = "protected"
        else:
            embeddable = True
            reason = "embeddable"
        if body_text and status_code < 400:
            extracted = extract_link_html_metadata(body_text, final_url)

    return {
        "ok": True,
        "url": final_url,
        "embedUrl": smart_embed or "",
        "host": final_host,
        "title": extracted.get("title") or "",
        "description": extracted.get("description") or "",
        "image": extracted.get("image") or "",
        "siteName": extracted.get("siteName") or format_default_link_site_name(final_host) or default_site_name,
        "favicon": f"https://www.google.com/s2/favicons?domain={quote(final_host)}&sz=64",
        "embeddable": bool(embeddable),
        "reason": reason,
    }


if __name__ == "__main__":
    ensure_dirs()
    mimetypes.add_type("application/vnd.openxmlformats-officedocument.wordprocessingml.document", ".docx")
    mimetypes.add_type("audio/mpeg", ".mp3")
    mimetypes.add_type("application/pdf", ".pdf")
    mimetypes.add_type("image/webp", ".webp")
    mimetypes.add_type("image/x-icon", ".ico")
    mimetypes.add_type("application/json", ".json")
    mimetypes.add_type("application/xml", ".xml")
    mimetypes.add_type("text/plain", ".txt")
    mimetypes.add_type("text/css", ".css")
    mimetypes.add_type("application/javascript", ".js")
    server = ThreadingHTTPServer(("0.0.0.0", PORT), MsMaiHandler)
    print(f"Ms. Mai Huynh English server running at http://localhost:{PORT}")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        server.server_close()
