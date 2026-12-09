(function(U){"use strict";const S={users:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z"/></svg>',hourglass:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M6.75 3h10.5M6.75 21h10.5M8.25 3v3.25c0 1.48.72 2.86 1.93 3.71L12 11.25l1.82-1.29a4.53 4.53 0 0 0 1.93-3.71V3M8.25 21v-3.25c0-1.48.72-2.86 1.93-3.71L12 12.75l1.82 1.29a4.53 4.53 0 0 1 1.93 3.71V21"/></svg>',folder:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M2.25 12.75V12A2.25 2.25 0 0 1 4.5 9.75h15A2.25 2.25 0 0 1 21.75 12v.75m-8.69-6.44-2.12-2.12a1.5 1.5 0 0 0-1.061-.44H4.5A2.25 2.25 0 0 0 2.25 6v12a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9a2.25 2.25 0 0 0-2.25-2.25h-5.379a1.5 1.5 0 0 1-1.06-.44Z"/></svg>',excel:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="2.5"/><path stroke-linecap="round" stroke-linejoin="round" d="M9.5 9.5 14.5 14.5M14.5 9.5 9.5 14.5"/></svg>',excelBig:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-6 h-6 shrink-0" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="2.5"/><path stroke-linecap="round" stroke-linejoin="round" d="M9.5 9.5 14.5 14.5M14.5 9.5 9.5 14.5"/></svg>',plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15"/></svg>',search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"/></svg>',more:'<svg viewBox="0 0 24 24" fill="currentColor" class="w-4 h-4 shrink-0" aria-hidden="true"><circle cx="5" cy="12" r="1.75"/><circle cx="12" cy="12" r="1.75"/><circle cx="19" cy="12" r="1.75"/></svg>',copy:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path stroke-linecap="round" stroke-linejoin="round" d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',download:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3"/></svg>',upload:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-6 h-6 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5m-13.5-9L12 3m0 0 4.5 4.5M12 3v13.5"/></svg>',check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m4.5 12.75 6 6 9-13.5"/></svg>',chevronLeft:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5"/></svg>',chevronRight:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5"/></svg>',chevronDown:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5"/></svg>',edit:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L6.832 19.82a4.5 4.5 0 0 1-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 0 1 1.13-1.897L16.863 4.487Z"/></svg>',trash:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"/></svg>',switchClass:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M7.5 21 3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5"/></svg>',key:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25a3 3 0 0 1 3 3m3 0a6 6 0 0 1-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1 1 21.75 8.25Z"/></svg>'};let G=null;const se=new Set;function _(){return{step:1,fileName:"",sheetCount:1,rawRows:[],headers:[],hasHeaderRow:!0,targetClass:"",updateExisting:!0,sendLoginReminder:!1,columnMap:{},resolvedRows:[],skippedRows:{}}}function ce(){return{view:"main",tab:"students",selectedClass:"ALL",search:"",page:1,selectedIds:[],openMenuStudentId:null,pendingCodeClass:"",collapsedGroups:{},importState:_()}}function H(e){(!e.appState.accountsStudio||typeof e.appState.accountsStudio!="object")&&(e.appState.accountsStudio=ce());const a=e.appState.accountsStudio;return["main","import"].includes(a.view)||(a.view="main"),["students","pending","classes"].includes(a.tab)||(a.tab="students"),Array.isArray(a.selectedIds)||(a.selectedIds=[]),(!a.importState||typeof a.importState!="object")&&(a.importState=_()),(!a.importState.skippedRows||typeof a.importState.skippedRows!="object")&&(a.importState.skippedRows={}),(!a.importState.columnMap||typeof a.importState.columnMap!="object")&&(a.importState.columnMap={}),(!a.collapsedGroups||typeof a.collapsedGroups!="object")&&(a.collapsedGroups={}),a}function f(e,a){return e&&typeof e.escapeHtml=="function"?e.escapeHtml(a):String(a??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function F(e){return String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d").replace(/Đ/g,"D").toLowerCase().trim()}function q(e){return String(e||"").trim().toLowerCase()}function ie(e){const a=q(e);return!a||a.length>254?!1:/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(a)}function oe(e=new Date){const a=e instanceof Date?e:new Date(e);if(Number.isNaN(a.getTime()))return"";const t=s=>String(s).padStart(2,"0");return`${t(a.getDate())}/${t(a.getMonth()+1)}/${a.getFullYear()} ${t(a.getHours())}:${t(a.getMinutes())}`}function Ee(e,a){let t=Number(e||0);if(!t&&a){const i=String(a).match(/(\d{1,2})\/(\d{1,2})\/(\d{4})(?:\s+(\d{1,2}):(\d{2}))?/);if(i)t=new Date(Number(i[3]),Number(i[2])-1,Number(i[1]),Number(i[4]||0),Number(i[5]||0)).getTime();else{const d=Date.parse(a);Number.isNaN(d)||(t=d)}}if(!t)return"V\u1EEBa xong";const s=Math.max(0,Date.now()-t),p=Math.floor(s/6e4);if(p<1)return"V\u1EEBa xong";if(p<60)return`${p} ph\xFAt tr\u01B0\u1EDBc`;const l=Math.floor(p/60);if(l<24)return`${l} gi\u1EDD tr\u01B0\u1EDBc`;const c=Math.floor(l/24);return c===1?"H\xF4m qua":`${c} ng\xE0y tr\u01B0\u1EDBc`}function Y(e){const a=String(e||"").trim().split(/\s+/).filter(Boolean);if(!a.length)return"HS";if(a.length===1)return a[0].slice(0,2).toUpperCase();const t=a[a.length-1],s=a[0];return`${t[0]||""}${s[0]||""}`.toUpperCase()}function x(e){const a=String(e||"hs");let t=0;for(let s=0;s<a.length;s+=1)t=t*31+a.charCodeAt(s)>>>0;return`is-tone-${t%8}`}function I(e){const a=new Set,t=[],s=c=>{const i=String(c||"").trim();if(!i)return;const d=i.toUpperCase();a.has(d)||(a.add(d),t.push(i))},p=Array.isArray(e?.classInfo?.classes)?e.classInfo.classes:[],l=Array.isArray(e?.classes)?e.classes:[];return p.forEach(s),l.forEach(s),(Array.isArray(e?.students)?e.students:[]).forEach(c=>s(c?.className)),(Array.isArray(e?.joinRequests)?e.joinRequests:[]).forEach(c=>s(c?.className)),e?.classJoinCodes&&typeof e.classJoinCodes=="object"&&Object.keys(e.classJoinCodes).forEach(s),t}function O(e,a){const t=String(a||"").trim();return!t||!e?"":((!e.classInfo||typeof e.classInfo!="object")&&(e.classInfo={classes:[]}),Array.isArray(e.classInfo.classes)||(e.classInfo.classes=[]),e.classInfo.classes.some(p=>String(p||"").trim().toUpperCase()===t.toUpperCase())||e.classInfo.classes.push(t),Array.isArray(e.classes)&&(e.classes.some(l=>String(l||"").trim().toUpperCase()===t.toUpperCase())||e.classes.push(t)),t)}function ee(e){return!e||typeof e!="object"?[]:((!e.classInfo||typeof e.classInfo!="object")&&(e.classInfo={classes:[],classGroups:[]}),Array.isArray(e.classInfo.classGroups)||(e.classInfo.classGroups=[]),e.classInfo.classGroups)}function L(e){const a=Array.isArray(e?.classInfo?.classGroups)?e.classInfo.classGroups:[],t=new Set,s=new Set,p=[];return a.forEach((l,c)=>{if(!l||typeof l!="object")return;const i=String(l.name||"").trim();if(!i)return;const d=i.toUpperCase();if(t.has(d))return;t.add(d);const o=String(l.id||`grp_${c+1}`).trim()||`grp_${c+1}`,r=[];(Array.isArray(l.classes)?l.classes:[]).forEach(u=>{const h=String(u||"").trim();if(!h)return;const v=h.toUpperCase();s.has(v)||(s.add(v),r.push(h))}),p.push({id:o,name:i,classes:r})}),p}function le(e,a){const t=String(a||"").trim().toUpperCase();if(!t)return null;const s=L(e);for(const p of s)if(p.classes.some(l=>l.toUpperCase()===t))return p;return null}function ae(e,a,t){const s=String(a||"").trim();if(!s||!e)return;const p=s.toUpperCase(),l=ee(e);if(l.forEach(c=>{if(!c||typeof c!="object")return;const i=Array.isArray(c.classes)?c.classes:[];c.classes=i.filter(d=>String(d||"").trim().toUpperCase()!==p)}),t){const c=l.find(i=>i&&String(i.id||"").trim()===String(t).trim());c&&(Array.isArray(c.classes)||(c.classes=[]),c.classes.some(i=>String(i||"").trim().toUpperCase()===p)||c.classes.push(s))}}function te(e){const a=I(e),t=new Map;a.forEach(i=>{t.set(i.toUpperCase(),i)});const s=L(e),p=new Set,l=s.map(i=>{const d=[];return i.classes.forEach(o=>{const r=String(o||"").trim().toUpperCase(),u=t.get(r);u&&!p.has(r)&&(p.add(r),d.push(u))}),{id:i.id,name:i.name,classes:d}}),c=a.filter(i=>!p.has(i.toUpperCase()));return{groups:l,ungrouped:c}}function Ae(e,a,t,s={}){const p=s&&typeof s.prefixLabel=="string"?s.prefixLabel:"",l=String(t||"").trim().toUpperCase(),{groups:c,ungrouped:i}=te(a),d=r=>`<option value="${f(e,r)}" ${r.toUpperCase()===l?"selected":""}>${f(e,`${p}${r}`)}</option>`;if(c.length===0)return i.map(d).join("");const o=[];return c.forEach(r=>{r.classes.length&&o.push(`<optgroup label="${f(e,r.name)}">${r.classes.map(d).join("")}</optgroup>`)}),i.length>0&&o.push(`<optgroup label="Ch\u01B0a ph\xE2n nh\xF3m">${i.map(d).join("")}</optgroup>`),o.join("")}function X(e){return e?e.status==="pending"?"pending":e.status==="active"||e.lastLoginAt||e.claimedBy&&e.claimedBy.claimedAt?"active":"never":"never"}function M(e){return q(e?.email||e?.claimedBy?.socialId||"")}function V(e){return(Array.isArray(e?.joinRequests)?e.joinRequests:[]).filter(t=>t&&t.status!=="approved"&&t.status!=="rejected")}function j(e,a){if(!e?.classJoinCodes||typeof e.classJoinCodes!="object"||!a)return null;if(e.classJoinCodes[a])return e.classJoinCodes[a];const t=String(a).trim().toUpperCase(),s=Object.keys(e.classJoinCodes).find(p=>String(p).trim().toUpperCase()===t);return s?e.classJoinCodes[s]:null}function de(){return`stu-${Date.now()}-${Math.random().toString(36).slice(2,6)}`}function re(e){const a=new Set((Array.isArray(e)?e:[]).map(s=>String(s?.code||"").trim().toUpperCase()));let t=(Array.isArray(e)?e.length:0)+1;for(;t<1e5;){const s=`HS${String(t).padStart(4,"0")}`;if(!a.has(s))return s;t+=1}return`HS${Date.now().toString().slice(-5)}`}function pe(e){const a=new Set((Array.isArray(e)?e:[]).map(s=>String(s?.sbd||"").trim()));let t=(Array.isArray(e)?e.length:0)+1;for(;t<1e5;){const s=String(t).padStart(8,"0");if(!a.has(s))return s;t+=1}return String(Date.now()).slice(-8)}async function ne(e){if(e&&typeof e.loadState=="function")return e.loadState();if(e&&typeof e.apiFetch=="function"){const a=await e.apiFetch("/api/state");if(a&&a.exists&&a.state)return e.appState.data=a.state,!0}return!1}async function Ie(e){const a=String(e||"");if(!a)return!1;try{if(navigator.clipboard&&typeof navigator.clipboard.writeText=="function")return await navigator.clipboard.writeText(a),!0}catch{}try{const t=document.createElement("textarea");t.value=a,t.style.position="fixed",t.style.opacity="0",document.body.appendChild(t),t.focus(),t.select();const s=document.execCommand("copy");return document.body.removeChild(t),!!s}catch{return!1}}function J(e){let a=Number(e)||0,t="";for(;a>=0;)t=String.fromCharCode(a%26+65)+t,a=Math.floor(a/26)-1;return t}function Te(e){const a=String(e||"").toUpperCase().replace(/[^A-Z]/g,"");let t=0;for(let s=0;s<a.length;s+=1)t=t*26+(a.charCodeAt(s)-64);return Math.max(0,t-1)}function me(e){return String(e??"").replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g,"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&apos;")}function Be(e){const a=Number(e);if(!Number.isFinite(a)||a<1e4||a>9e4)return String(e);const t=Date.UTC(1899,11,30)+Math.round(a)*864e5,s=new Date(t);return Number.isNaN(s.getTime())?String(e):`${s.getUTCDate()}/${s.getUTCMonth()+1}/${s.getUTCFullYear()}`}function Me(e){const a=String(e||"").replace(/^\uFEFF/,""),t=a.split(/\r?\n/).find(n=>n.trim().length>0)||"",s=n=>{let m=!1,g=0;for(let y=0;y<t.length;y+=1){const b=t[y];b==='"'?m=!m:!m&&b===n&&(g+=1)}return g},p=s("	"),l=s(";"),c=s(",");let i=",";p>c&&p>=l?i="	":l>c&&(i=";");const d=[];let o=[],r="",u=!1;for(let n=0;n<a.length;n+=1){const m=a[n];u?m==='"'?a[n+1]==='"'?(r+='"',n+=1):u=!1:r+=m:m==='"'?u=!0:m===i?(o.push(r.trim()),r=""):m==="\r"?(a[n+1]===`
`&&(n+=1),o.push(r.trim()),d.push(o),o=[],r=""):m===`
`?(o.push(r.trim()),d.push(o),o=[],r=""):r+=m}(r.length>0||o.length>0)&&(o.push(r.trim()),d.push(o));const h=d.filter(n=>n.some(m=>String(m||"").trim()!=="")),v=h.reduce((n,m)=>Math.max(n,m.length),0);return h.map(n=>{const m=n.slice();for(;m.length<v;)m.push("");return m})}function Ne(e){const a=new Set;if(!e)return a;try{const s=new DOMParser().parseFromString(e,"application/xml"),p=new Set,l=s.getElementsByTagName("numFmt");for(let d=0;d<l.length;d+=1){const o=Number(l[d].getAttribute("numFmtId")||0),r=String(l[d].getAttribute("formatCode")||"").toLowerCase();/[dmy]/.test(r)&&!/[#0]\.[0#]/.test(r)&&p.add(o)}const c=new Set([14,15,16,17,18,19,20,21,22,27,30,36,45,46,47,50,57]),i=s.getElementsByTagName("cellXfs")[0];if(i){const d=i.getElementsByTagName("xf");for(let o=0;o<d.length;o+=1){const r=Number(d[o].getAttribute("numFmtId")||0);(c.has(r)||p.has(r))&&a.add(o)}}}catch{}return a}async function Le(e){if(!U.JSZip)throw new Error("Kh\xF4ng t\xECm th\u1EA5y th\u01B0 vi\u1EC7n \u0111\u1ECDc Excel (JSZip). Vui l\xF2ng t\u1EA3i l\u1EA1i trang ho\u1EB7c d\xF9ng file CSV.");const a=await U.JSZip.loadAsync(e),t=Object.keys(a.files).filter(n=>/^xl\/worksheets\/sheet\d+\.xml$/i.test(n)).sort((n,m)=>{const g=Number((n.match(/sheet(\d+)/i)||[])[1]||0),y=Number((m.match(/sheet(\d+)/i)||[])[1]||0);return g-y});if(!t.length)throw new Error("File Excel kh\xF4ng c\xF3 trang t\xEDnh h\u1EE3p l\u1EC7.");const s=new DOMParser,p=[],l=a.file("xl/sharedStrings.xml")||a.file(Object.keys(a.files).find(n=>n.toLowerCase()==="xl/sharedstrings.xml")||"");if(l){const n=await l.async("text"),g=s.parseFromString(n,"application/xml").getElementsByTagName("si");for(let y=0;y<g.length;y+=1){const b=g[y].getElementsByTagName("t");let w="";for(let C=0;C<b.length;C+=1)w+=b[C].textContent||"";p.push(w)}}let c=new Set;const i=a.file("xl/styles.xml")||a.file(Object.keys(a.files).find(n=>n.toLowerCase()==="xl/styles.xml")||"");if(i){const n=await i.async("text");c=Ne(n)}const d=await a.file(t[0]).async("text"),r=s.parseFromString(d,"application/xml").getElementsByTagName("row"),u=[];let h=0;for(let n=0;n<r.length;n+=1){const m=r[n].getElementsByTagName("c"),g=[];let y=0;for(let b=0;b<m.length;b+=1){const w=m[b],k=(w.getAttribute("r")||"").match(/^([A-Z]+)/i),E=k?Te(k[1]):y;y=E+1;const $=w.getAttribute("t")||"",D=w.getAttribute("s");let N="";if($==="s"){const A=w.getElementsByTagName("v")[0],B=A?Number(A.textContent):-1;N=B>=0&&B<p.length?p[B]:""}else if($==="inlineStr"){const A=w.getElementsByTagName("t");for(let B=0;B<A.length;B+=1)N+=A[B].textContent||""}else if($==="b"){const A=w.getElementsByTagName("v")[0];N=A&&A.textContent==="1"?"TRUE":"FALSE"}else if($==="str"||$==="e"){const A=w.getElementsByTagName("v")[0];N=A&&A.textContent||""}else{const A=w.getElementsByTagName("v")[0],B=A?(A.textContent||"").trim():"";B&&D!==null&&c.has(Number(D))?N=Be(B):N=B}g[E]=String(N||"").trim(),E+1>h&&(h=E+1)}g.some(b=>b&&String(b).trim()!=="")&&u.push(g)}const v=u.map(n=>{const m=[];for(let g=0;g<h;g+=1)m.push(n[g]!==void 0?String(n[g]):"");return m});return{sheetCount:t.length,rawRows:v}}async function ue(e){if(!e)throw new Error("Ch\u01B0a ch\u1ECDn file.");const a=String(e.name||"danh-sach.xlsx"),t=a.toLowerCase();if(t.endsWith(".csv")||t.endsWith(".tsv")||t.endsWith(".txt")){const s=await e.text(),p=Me(s);if(!p.length)throw new Error("File tr\u1ED1ng, kh\xF4ng c\xF3 d\u1EEF li\u1EC7u h\u1ECDc sinh.");return{fileName:a,sheetCount:1,rawRows:p}}if(t.endsWith(".xlsx")){const s=await e.arrayBuffer(),p=await Le(s);if(!p.rawRows.length)throw new Error("File Excel tr\u1ED1ng, kh\xF4ng c\xF3 d\u1EEF li\u1EC7u h\u1ECDc sinh.");return{fileName:a,sheetCount:p.sheetCount||1,rawRows:p.rawRows}}throw new Error("\u0110\u1ECBnh d\u1EA1ng ch\u01B0a h\u1ED7 tr\u1EE3. Vui l\xF2ng ch\u1ECDn file Excel (.xlsx) ho\u1EB7c CSV (.csv).")}function he(e,a){const t=URL.createObjectURL(e),s=document.createElement("a");s.href=t,s.download=a,s.style.display="none",document.body.appendChild(s),s.click(),setTimeout(()=>{try{document.body.removeChild(s)}catch{}URL.revokeObjectURL(t)},300)}async function ge(e,a,t){const s=me(String(a||"DanhSach").slice(0,31));if(!U.JSZip){const d="\uFEFF"+t.map(o=>o.map(r=>`"${String(r??"").replace(/"/g,'""')}"`).join(",")).join(`\r
`);he(new Blob([d],{type:"text/csv;charset=utf-8"}),e.replace(/\.xlsx$/i,".csv"));return}const p=t.map((d,o)=>{const r=o+1,u=o===0?"1":"0",h=d.map((v,n)=>`<c r="${`${J(n)}${r}`}" t="inlineStr" s="${u}"><is><t xml:space="preserve">${me(v)}</t></is></c>`).join("");return`<row r="${r}">${h}</row>`}).join(""),l=(t[0]||[]).map((d,o)=>{const r=t.reduce((h,v)=>Math.max(h,String(v[o]??"").length),10),u=Math.min(38,Math.max(12,r+4));return`<col min="${o+1}" max="${o+1}" width="${u}" customWidth="1"/>`}).join(""),c=new U.JSZip;c.file("[Content_Types].xml",`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>
  <Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>
  <Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>
</Types>`),c.file("_rels/.rels",`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>
</Relationships>`),c.file("xl/workbook.xml",`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <sheets>
    <sheet name="${s}" sheetId="1" r:id="rId1"/>
  </sheets>
</workbook>`),c.file("xl/_rels/workbook.xml.rels",`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
</Relationships>`),c.file("xl/styles.xml",`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  <fonts count="2">
    <font><sz val="11"/><name val="Calibri"/></font>
    <font><b/><sz val="11"/><name val="Calibri"/></font>
  </fonts>
  <fills count="2">
    <fill><patternFill patternType="none"/></fill>
    <fill><patternFill patternType="gray125"/></fill>
  </fills>
  <borders count="1">
    <border><left/><right/><top/><bottom/><diagonal/></border>
  </borders>
  <cellStyleXfs count="1">
    <xf numFmtId="0" fontId="0" fillId="0" borderId="0"/>
  </cellStyleXfs>
  <cellXfs count="2">
    <xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>
    <xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1"/>
  </cellXfs>
</styleSheet>`),c.file("xl/worksheets/sheet1.xml",`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  <cols>${l}</cols>
  <sheetData>${p}</sheetData>
</worksheet>`);const i=await c.generateAsync({type:"blob",mimeType:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"});he(i,e)}async function fe(){await ge("Mau-Danh-Sach-Hoc-Sinh.xlsx","DanhSachHocSinh",[["H\u1ECD v\xE0 t\xEAn","Email Google","Ng\xE0y sinh","Gi\u1EDBi t\xEDnh","S\u1ED1 b\xE1o danh","L\u1EDBp"],["Nguy\u1EC5n Minh An","minhan.2009@gmail.com","16/06/2009","Nam","00000001","12A1"],["Tr\u1EA7n Gia B\u1EA3o","giabao0309@gmail.com","01/12/2009","Nam","00000002","12A1"],["L\xEA Ng\u1ECDc Ch\xE2u","ngocchau.le@gmail.com","17/11/2009","N\u1EEF","00000003","12A1"]])}async function be(e){const a=[["D\xF2ng","H\u1ECD v\xE0 t\xEAn","Email","L\xFD do l\u1ED7i"]];(Array.isArray(e)?e:[]).forEach(t=>{a.push([String(t?.rowNum??""),String(t?.name??""),String(t?.email??""),String(t?.errorText??"")])}),await ge("Danh-Sach-Loi-Nhap-Excel.xlsx","DanhSachLoi",a)}function ve(e){const a=F(e).replace(/[()_\-./]+/g," ").replace(/\s+/g," ").trim();return a?/\b(phone|sdt|so dien thoai|dien thoai|tel|telephone|mobile|cell|zalo)\b/.test(a)||/\b(mat khau|password|pass|pwd|mk|passcode)\b/.test(a)||a==="dt"||a==="sdt":!1}function Re(e){const a=F(e).replace(/[()_\-./]+/g," ").replace(/\s+/g," ").trim();return a?/\b(stt|so thu tu|no|index|username|user name|tai khoan|ten dang nhap|login)\b/.test(a)||a==="#":!1}function He(e){const a={},t=new Set,s=(p,l)=>t.has(l)?!1:(t.add(l),a[String(p)]=l,!0);return e.forEach((p,l)=>{const c=F(p).replace(/[()_\-./]+/g," ").replace(/\s+/g," ").trim();if(!c||ve(p)||Re(p)){a[String(l)]="ignore";return}/\b(email|gmail|e mail|mail)\b/.test(c)?s(l,"email")||(a[String(l)]="ignore"):/\b(ho va ten|ho ten|full name|fullname|ten hoc sinh|hoc sinh|name|ten)\b/.test(c)?s(l,"name")||(a[String(l)]="ignore"):/\b(ngay sinh|sinh nhat|nam sinh|dob|birth|birthday|date of birth)\b/.test(c)?s(l,"dob")||(a[String(l)]="ignore"):c==="gt"||/\b(gioi tinh|gender|sex)\b/.test(c)?s(l,"gender")||(a[String(l)]="ignore"):/\b(so bao danh|sbd|ma hs|ma hoc sinh|student id|student code|code|id)\b/.test(c)?s(l,"sbd")||(a[String(l)]="ignore"):/\b(lop|lop hoc|ten lop|class|classname|grade)\b/.test(c)&&s(l,"className")||(a[String(l)]="ignore")}),a}function z(e){const a=Array.isArray(e?.rawRows)?e.rawRows:[];return a.length?e.hasHeaderRow?a.slice(1):a:[]}function K(e,a=!1){const t=Array.isArray(e.rawRows)?e.rawRows:[];if(!t.length){e.headers=[],e.columnMap={};return}const s=t.reduce((p,l)=>Math.max(p,l.length),0);e.hasHeaderRow?e.headers=Array.from({length:s},(p,l)=>String(t[0][l]||"").trim()||`C\u1ED9t ${J(l)}`):e.headers=Array.from({length:s},(p,l)=>`C\u1ED9t ${J(l)}`),(a||Object.keys(e.columnMap||{}).length!==s)&&(e.columnMap=He(e.headers))}function T(e,a){const t=Object.keys(e||{});for(let s=0;s<t.length;s+=1)if(e[t[s]]===a)return Number(t[s]);return-1}function je(e){const a=z(e),t=T(e.columnMap,"name"),s=T(e.columnMap,"email"),p=T(e.columnMap,"dob"),l=T(e.columnMap,"gender"),c=T(e.columnMap,"sbd"),i=T(e.columnMap,"className"),d=e.hasHeaderRow?2:1;e.skippedRows={},e.resolvedRows=a.map((o,r)=>({rowNum:d+r,rawIndex:r,name:t>=0?String(o[t]||"").trim():"",email:s>=0?String(o[s]||"").trim():"",dob:p>=0?String(o[p]||"").trim():"",gender:l>=0?String(o[l]||"").trim():"",sbd:c>=0?String(o[c]||"").trim():"",className:i>=0?String(o[i]||"").trim():""}))}function Z(e){const t=H(e).importState,s=new Set((Array.isArray(e.appState.data?.students)?e.appState.data.students:[]).map(o=>M(o)).filter(Boolean)),p=new Map,l=[],c=[],i=[];let d=0;return(t.resolvedRows||[]).forEach(o=>{if(t.skippedRows&&t.skippedRows[o.rowNum]){d+=1;return}const r=String(o.name||"").trim(),u=String(o.email||"").trim(),h=q(u);let v="",n="",m="email";if(!r)v="err",n="Thi\u1EBFu h\u1ECD v\xE0 t\xEAn",m="name";else if(!h)v="err",n="Email tr\u1ED1ng",m="email";else if(!ie(h))v="warn",n=h.includes("@")?"Email kh\xF4ng \u0111\xFAng \u0111\u1ECBnh d\u1EA1ng":"Email kh\xF4ng \u0111\xFAng \u0111\u1ECBnh d\u1EA1ng (thi\u1EBFu @)",m="email";else if(p.has(h))v="err",n=`Email tr\xF9ng v\u1EDBi d\xF2ng ${p.get(h)}`,m="email";else{p.set(h,o.rowNum);const g=s.has(h);g&&!t.updateExisting?(v="warn",n="Email \u0111\xE3 c\xF3 trong h\u1EC7 th\u1ED1ng",m="email"):g?c.push({...o,name:r,email:h,isExisting:!0}):l.push({...o,name:r,email:h,isExisting:!1})}v&&i.push({...o,name:r,email:u,errorType:v,errorText:n,editField:m})}),{totalRows:(t.resolvedRows||[]).length,activeRows:(t.resolvedRows||[]).length-d,skippedCount:d,validNewRows:l,validUpdateRows:c,validRows:[...l,...c],issueRows:i}}function De(e,a,t,s,p){let l="H\u1ECDc sinh \u0111\u0103ng nh\u1EADp b\u1EB1ng Google. Th\xEAm email \u0111\u1EC3 cho ph\xE9p v\xE0o l\u1EDBp.",c=`
      <button type="button" id="btn-acc-open-import" class="accadmin-btn-outline">
        ${S.excel}
        <span>Nh\u1EADp t\u1EEB Excel</span>
      </button>
      <button type="button" id="btn-acc-add-student" class="accadmin-btn-primary">
        ${S.plus}
        <span>Th\xEAm h\u1ECDc sinh</span>
      </button>
    `;if(a.tab==="pending"){l="Duy\u1EC7t h\u1ECDc sinh xin v\xE0o l\u1EDBp b\u1EB1ng m\xE3 tham gia.";const i=p.length;c=`
        <button type="button" id="btn-acc-approve-all" class="accadmin-btn-primary" ${i===0?"disabled":""}>
          <span>Duy\u1EC7t t\u1EA5t c\u1EA3 (${i})</span>
        </button>
      `}else a.tab==="classes"&&(l="T\u1ED5 ch\u1EE9c l\u1EDBp h\u1ECDc theo th\u01B0 m\u1EE5c m\u1EB9 (VD: HIGH SCHOOL, CAMBRIDGE EXAMS) v\xE0 qu\u1EA3n l\xFD m\xE3 tham gia.",c=`
        <button type="button" id="btn-acc-add-group" class="accadmin-btn-outline">
          ${S.folder}
          <span>Th\xEAm th\u01B0 m\u1EE5c</span>
        </button>
        <button type="button" id="btn-acc-add-class" class="accadmin-btn-primary">
          ${S.plus}
          <span>Th\xEAm l\u1EDBp m\u1EDBi</span>
        </button>
      `);return`
      <div class="accadmin-header">
        <div class="accadmin-header-copy mob-hide">
          <h2 class="accadmin-title">Qu\u1EA3n l\xFD t\xE0i kho\u1EA3n</h2>
          <p class="accadmin-subtitle">${f(e,l)}</p>
        </div>
        <div class="accadmin-header-actions">${c}</div>
      </div>

      <div class="accadmin-tabs mob-chip-rail" role="tablist" aria-label="Ph\xE2n m\u1EE5c qu\u1EA3n l\xFD t\xE0i kho\u1EA3n">
        <button type="button" role="tab" aria-selected="${a.tab==="students"}" data-acc-tab="students" class="accadmin-tab ${a.tab==="students"?"is-active":""}">
          ${S.users}
          <span>H\u1ECDc sinh</span>
          <span class="accadmin-tab-badge">${s.length}</span>
        </button>
        <button type="button" role="tab" aria-selected="${a.tab==="pending"}" data-acc-tab="pending" class="accadmin-tab ${a.tab==="pending"?"is-active":""}">
          ${S.hourglass}
          <span>Ch\u1EDD duy\u1EC7t</span>
          <span class="accadmin-tab-badge">${p.length}</span>
        </button>
        <button type="button" role="tab" aria-selected="${a.tab==="classes"}" data-acc-tab="classes" class="accadmin-tab ${a.tab==="classes"?"is-active":""}">
          ${S.folder}
          <span>L\u1EDBp</span>
          <span class="accadmin-tab-badge">${t.length}</span>
        </button>
      </div>
    `}function W(e,a){const t=e.appState.data||{},s=Array.isArray(t.students)?t.students:[],p=V(t),l=I(t);a.selectedClass&&a.selectedClass!=="ALL"&&!l.some(b=>b.toUpperCase()===String(a.selectedClass).toUpperCase())&&(a.selectedClass="ALL");const c=a.selectedClass==="ALL"?s:s.filter(b=>String(b?.className||"").trim().toUpperCase()===String(a.selectedClass).toUpperCase()),i=a.selectedClass==="ALL"?p:p.filter(b=>String(b?.className||"").trim().toUpperCase()===String(a.selectedClass).toUpperCase());let d=0,o=0,r=0;const u=[];c.forEach(b=>{const w=X(b);if(w==="active")d+=1;else if(w==="pending")r+=1;else{o+=1;const C=M(b);C&&u.push(C)}});const h=r+i.length,v=F(a.search),n=v?c.filter(b=>F(`${b?.name||""} ${M(b)} ${b?.sbd||""} ${b?.code||""} ${b?.className||""}`).includes(v)):c,m=Math.max(1,Math.ceil(n.length/8));a.page>m&&(a.page=m),a.page<1&&(a.page=1);const g=(a.page-1)*8,y=n.slice(g,g+8);return{allStudents:s,classes:l,pendingRequests:p,inScopeStudents:c,activeCount:d,neverCount:o,neverEmails:u,totalPendingInScope:h,filteredStudents:n,pageStudents:y,totalPages:m,startIdx:g}}function ye(e){return e==="active"?'<span class="accadmin-st-pill is-active">\u0110\xE3 v\xE0o l\u1EDBp</span>':e==="pending"?'<span class="accadmin-st-pill is-pending">Ch\u1EDD duy\u1EC7t</span>':'<span class="accadmin-st-pill is-never">Ch\u01B0a \u0111\u0103ng nh\u1EADp</span>'}function we(e,a,t){const{filteredStudents:s,pageStudents:p,totalPages:l,startIdx:c}=t,i=new Set(a.selectedIds||[]),d=p.length>0&&p.every(n=>i.has(n.id)),o=i.size>0?`
        <div class="accadmin-bulk-bar">
          <div>\u0110\xE3 ch\u1ECDn <strong>${i.size}</strong> h\u1ECDc sinh</div>
          <div class="accadmin-bulk-actions">
            <button type="button" id="btn-acc-bulk-move" class="accadmin-btn-outline accadmin-btn-sm">
              ${S.switchClass}
              <span>\u0110\u1ED5i l\u1EDBp</span>
            </button>
            <button type="button" id="btn-acc-bulk-delete" class="accadmin-btn-danger accadmin-btn-sm">
              ${S.trash}
              <span>X\xF3a \u0111\xE3 ch\u1ECDn</span>
            </button>
            <button type="button" id="btn-acc-bulk-clear" class="accadmin-btn-ghost accadmin-btn-sm">B\u1ECF ch\u1ECDn</button>
          </div>
        </div>
      `:"";if(!s.length){const n=a.search?`Kh\xF4ng t\xECm th\u1EA5y h\u1ECDc sinh n\xE0o kh\u1EDBp v\u1EDBi "${f(e,a.search)}".`:a.selectedClass!=="ALL"?`L\u1EDBp ${f(e,a.selectedClass)} ch\u01B0a c\xF3 h\u1ECDc sinh n\xE0o. B\u1EA5m "+ Th\xEAm h\u1ECDc sinh" ho\u1EB7c "Nh\u1EADp t\u1EEB Excel" \u0111\u1EC3 th\xEAm.`:'Ch\u01B0a c\xF3 h\u1ECDc sinh n\xE0o trong h\u1EC7 th\u1ED1ng. B\u1EA5m "+ Th\xEAm h\u1ECDc sinh" ho\u1EB7c "Nh\u1EADp t\u1EEB Excel" \u0111\u1EC3 b\u1EAFt \u0111\u1EA7u.';return`
        ${o}
        <div class="accadmin-empty">
          <p>${n}</p>
        </div>
      `}const r=p.map((n,m)=>{const g=c+m+1,y=M(n),b=String(n.sbd||n.code||"\u2014"),w=X(n),C=i.has(n.id),k=Y(n.name),E=x(n.name||y||n.id),$=a.openMenuStudentId===n.id;return`
          <tr data-student-row="${f(e,n.id)}">
            <td>
              <input type="checkbox" class="accadmin-check" data-acc-select-id="${f(e,n.id)}" ${C?"checked":""} aria-label="Ch\u1ECDn ${f(e,n.name)}" />
            </td>
            <td>${g}</td>
            <td>
              <div class="accadmin-student-cell">
                <span class="accadmin-avatar ${E}">${f(e,k)}</span>
                <span class="accadmin-student-name">${f(e,n.name||"Ch\u01B0a c\xF3 t\xEAn")}</span>
              </div>
            </td>
            <td>
              <span class="accadmin-student-email">${y?f(e,y):"Ch\u01B0a c\xF3 email"}</span>
            </td>
            <td><span class="accadmin-sbd">${f(e,b)}</span></td>
            <td>
              <span class="accadmin-cls-pill">${f(e,n.className||"Ch\u01B0a x\u1EBFp l\u1EDBp")}</span>
            </td>
            <td>${ye(w)}</td>
            <td style="text-align:right;">
              <div class="accadmin-menu-wrap">
                <button type="button" class="accadmin-menu-btn" data-acc-menu-toggle="${f(e,n.id)}" aria-label="T\xE1c v\u1EE5 cho ${f(e,n.name)}" aria-expanded="${$}">
                  ${S.more}
                </button>
                ${$?`
                  <div class="accadmin-menu-pop" role="menu">
                    <button type="button" class="accadmin-menu-item" data-acc-edit-id="${f(e,n.id)}">
                      ${S.edit}
                      <span>Ch\u1EC9nh s\u1EEDa</span>
                    </button>
                    <button type="button" class="accadmin-menu-item" data-acc-move-id="${f(e,n.id)}">
                      ${S.switchClass}
                      <span>\u0110\u1ED5i l\u1EDBp</span>
                    </button>
                    <button type="button" class="accadmin-menu-item is-danger" data-acc-delete-id="${f(e,n.id)}">
                      ${S.trash}
                      <span>X\xF3a h\u1ECDc sinh</span>
                    </button>
                  </div>
                `:""}
              </div>
            </td>
          </tr>
        `}).join(""),u=p.map((n,m)=>{const g=c+m+1,y=M(n),b=String(n.sbd||n.code||"\u2014"),w=X(n),C=i.has(n.id),k=Y(n.name),E=x(n.name||y||n.id);return`
          <div class="accadmin-mobile-card" data-student-card="${f(e,n.id)}">
            <div class="accadmin-mcard-row1">
              <input type="checkbox" class="accadmin-check" data-acc-select-id="${f(e,n.id)}" ${C?"checked":""} aria-label="Ch\u1ECDn ${f(e,n.name)}" />
              <span class="accadmin-avatar ${E}">${f(e,k)}</span>
              <span class="accadmin-student-name" style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${f(e,n.name||"Ch\u01B0a c\xF3 t\xEAn")}</span>
              <span class="accadmin-cls-pill">${f(e,n.className||"Ch\u01B0a x\u1EBFp l\u1EDBp")}</span>
              ${ye(w)}
            </div>
            <div class="accadmin-mcard-row2">
              <div class="accadmin-mcard-sub" style="min-width:0;flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">#${g} \xB7 ${f(e,b)}${y?` \xB7 ${f(e,y)}`:""}</div>
              <div class="accadmin-mcard-actions">
                <button type="button" class="accadmin-btn-outline accadmin-btn-sm" data-acc-edit-id="${f(e,n.id)}">S\u1EEDa</button>
                <button type="button" class="accadmin-btn-outline accadmin-btn-sm" data-acc-move-id="${f(e,n.id)}">L\u1EDBp</button>
                <button type="button" class="accadmin-btn-danger accadmin-btn-sm" data-acc-delete-id="${f(e,n.id)}">X\xF3a</button>
              </div>
            </div>
          </div>
        `}).join(""),h=[];for(let n=1;n<=l;n+=1)l<=7||n===1||n===l||Math.abs(n-a.page)<=1?h.push(`<button type="button" class="accadmin-page-btn ${n===a.page?"is-active":""}" data-acc-page="${n}" aria-label="Trang ${n}">${n}</button>`):h[h.length-1]!=='<span style="padding:0 4px;">\u2026</span>'&&h.push('<span style="padding:0 4px;">\u2026</span>');const v=a.page===1?`Hi\u1EC3n th\u1ECB ${p.length} / ${s.length} h\u1ECDc sinh`:`Hi\u1EC3n th\u1ECB ${c+1}\u2013${c+p.length} / ${s.length} h\u1ECDc sinh`;return`
      ${o}
      <div class="accadmin-table-wrap">
        <table class="accadmin-table">
          <thead>
            <tr>
              <th style="width:36px;">
                <input type="checkbox" id="acc-select-all-page" class="accadmin-check" ${d?"checked":""} aria-label="Ch\u1ECDn t\u1EA5t c\u1EA3 trang n\xE0y" />
              </th>
              <th style="width:52px;">STT</th>
              <th>H\u1ECCC SINH</th>
              <th>EMAIL GOOGLE</th>
              <th>S\u1ED0 B\xC1O DANH</th>
              <th>L\u1EDAP</th>
              <th>TR\u1EA0NG TH\xC1I</th>
              <th style="width:44px;" aria-label="T\xE1c v\u1EE5"></th>
            </tr>
          </thead>
          <tbody>${r}</tbody>
        </table>
      </div>

      <div class="accadmin-mobile-cards">${u}</div>

      <div class="accadmin-pager">
        <div>${v}</div>
        <div class="accadmin-page-btns">${h.join("")}</div>
      </div>
    `}function Ue(e,a){const t=W(e,a),{allStudents:s,classes:p,inScopeStudents:l,activeCount:c,neverCount:i,totalPendingInScope:d}=t,o=a.selectedClass&&a.selectedClass!=="ALL"?`T\u1ED5ng h\u1ECDc sinh l\u1EDBp ${a.selectedClass}`:"T\u1ED5ng h\u1ECDc sinh",r={};s.forEach(v=>{const n=String(v?.className||"").trim().toUpperCase();n&&(r[n]=(r[n]||0)+1)});const u=[...p.map(v=>{const n=r[v.toUpperCase()]||0;return`
          <button type="button" class="accadmin-class-pill ${a.selectedClass!=="ALL"&&String(a.selectedClass).toUpperCase()===v.toUpperCase()?"is-active":""}" data-acc-class-filter="${f(e,v)}">
            ${f(e,v)} \xB7 ${n}
          </button>
        `}),`
        <button type="button" class="accadmin-class-pill ${a.selectedClass==="ALL"?"is-active":""}" data-acc-class-filter="ALL">
          T\u1EA5t c\u1EA3${p.length>0?` \xB7 ${s.length}`:""}
        </button>
      `].join(""),h=i>0?`
        <div class="accadmin-remind-banner">
          <div class="accadmin-remind-text">
            <span class="mob-hide"><strong>${i} h\u1ECDc sinh ch\u01B0a \u0111\u0103ng nh\u1EADp l\u1EA7n n\xE0o.</strong>
            G\u1EEDi l\u1EDDi nh\u1EAFc cho c\xE1c em \u0111\u1EC3 v\xE0o l\u1EDBp s\u1EDBm.</span>
            <span class="mob-only"><strong>${i} HS</strong> ch\u01B0a v\xE0o l\u1EDBp</span>
          </div>
          <button type="button" id="btn-acc-send-reminder" class="accadmin-btn-amber">
            <span class="mob-hide">G\u1EEDi l\u1EDDi nh\u1EAFc (${i})</span>
            <span class="mob-only">Nh\u1EAFc (${i})</span>
          </button>
        </div>
      `:"";return`
      <div class="accadmin-kpi-grid">
        <div class="accadmin-kpi-card">
          <div class="accadmin-kpi-val">${l.length}</div>
          <div class="accadmin-kpi-label"><span class="mob-hide">${f(e,o)}</span><span class="mob-only">T\u1ED5ng HS</span></div>
        </div>
        <div class="accadmin-kpi-card">
          <div class="accadmin-kpi-val">${c}</div>
          <div class="accadmin-kpi-label"><span class="mob-hide">\u0110\xE3 v\xE0o l\u1EDBp</span><span class="mob-only">\u0110\xE3 v\xE0o</span></div>
        </div>
        <div class="accadmin-kpi-card">
          <div class="accadmin-kpi-val">${i}</div>
          <div class="accadmin-kpi-label"><span class="mob-hide">Ch\u01B0a \u0111\u0103ng nh\u1EADp l\u1EA7n n\xE0o</span><span class="mob-only">Ch\u01B0a v\xE0o</span></div>
        </div>
        <div class="accadmin-kpi-card">
          <div class="accadmin-kpi-val">${d}</div>
          <div class="accadmin-kpi-label"><span class="mob-hide">Ch\u1EDD c\xF4 duy\u1EC7t</span><span class="mob-only">Ch\u1EDD duy\u1EC7t</span></div>
        </div>
      </div>

      <div class="accadmin-table-card">
        <div class="accadmin-toolbar">
          <div class="accadmin-search-wrap">
            <span class="accadmin-search-icon">${S.search}</span>
            <input
              type="text"
              id="acc-search-input"
              class="accadmin-search-input"
              value="${f(e,a.search||"")}"
              placeholder="T\xECm theo t\xEAn ho\u1EB7c email..."
              autocomplete="off"
            />
          </div>
          <div class="accadmin-class-pills mob-chip-rail">${u}</div>
        </div>

        ${h}

        <div id="acc-students-list-zone">
          ${we(e,a,t)}
        </div>
      </div>
    `}function Ge(e){const a=String(e||"").trim().toUpperCase();let t="",s="";if(a.includes("-")){const c=a.split("-");t=(c[0]||"").slice(0,4),s=(c.slice(1).join("")||"").slice(0,6)}else t=a.slice(0,4),s=a.slice(4,10);const p=t.padEnd(4,"\xB7").split(""),l=s.padEnd(6,"\xB7").split("");return`
      <div class="accadmin-code-digits" aria-label="M\xE3 tham gia ${a}">
        ${p.map(c=>`<span class="accadmin-code-box">${c}</span>`).join("")}
        <span class="accadmin-code-dash" aria-hidden="true">-</span>
        ${l.map(c=>`<span class="accadmin-code-box">${c}</span>`).join("")}
      </div>
    `}function Fe(e,a){const t=e.appState.data||{},s=I(t),p=V(t);let l=a.pendingCodeClass;(!l||!s.some(u=>u.toUpperCase()===String(l).toUpperCase()))&&(a.selectedClass&&a.selectedClass!=="ALL"?l=a.selectedClass:l=s[0]||"",a.pendingCodeClass=l);const c=l?j(t,l):null;let i="\u0110ang kh\u1EDFi t\u1EA1o m\xE3 tham gia...";if(c){const u=Number(c.usedCount||0),h=Number(c.maxUses||45);let v="Kh\xF4ng gi\u1EDBi h\u1EA1n ng\xE0y";if(c.expiresAt){const n=typeof c.expiresAt=="number"?c.expiresAt:Date.parse(c.expiresAt);if(!Number.isNaN(n)){const m=Math.ceil((n-Date.now())/864e5);v=m>0?`H\u1EBFt h\u1EA1n sau ${m} ng\xE0y`:"\u0110\xE3 h\u1EBFt h\u1EA1n"}}i=c.active===!1?`\u0110ang t\u1EA1m t\u1EAFt \xB7 \u0111\xE3 d\xF9ng ${u}/${h} l\u01B0\u1EE3t`:`${v} \xB7 \u0111\xE3 d\xF9ng ${u}/${h} l\u01B0\u1EE3t`}const d=p.length?p.map(u=>{const h=String(u.name||u.email||"H\u1ECDc sinh").trim(),v=Y(h),n=x(h||u.id),m=Ee(u.createdAtMs,u.createdAt),g=String(u.googleDisplayName||"").trim(),y=g&&g.toLowerCase()!==h.toLowerCase(),b=u.avatarUrl?`<img src="${f(e,u.avatarUrl)}" alt="${f(e,h)}" class="accadmin-pending-avatar-img" referrerpolicy="no-referrer" />`:`<span class="accadmin-avatar is-lg ${n}">${f(e,v)}</span>`;return`
              <div class="accadmin-pending-card" data-pending-id="${f(e,u.id)}">
                <div class="accadmin-pending-card-top">
                  <div class="accadmin-pending-info">
                    ${b}
                    <div class="accadmin-pending-meta">
                      <div class="accadmin-pending-name-row">
                        <span class="accadmin-student-name">${f(e,h)}</span>
                        ${u.className?`<span class="accadmin-class-pill">L\u1EDBp ${f(e,u.className)}</span>`:""}
                      </div>
                      <div class="accadmin-pending-sub">
                        <span>${f(e,u.email||"")}</span>
                        ${y?`<span class="accadmin-pending-gnick">\xB7 T\xEAn Google: ${f(e,g)}</span>`:""}
                      </div>
                      <div class="accadmin-pending-card-tags">
                        ${u.joinCode?`<span class="accadmin-pending-code-chip">M\xE3 ${f(e,u.joinCode)}</span>`:""}
                        <span class="accadmin-pending-time">${f(e,m)}</span>
                      </div>
                    </div>
                  </div>
                  <div class="accadmin-pending-actions">
                    <button type="button" class="accadmin-btn-approve" data-acc-approve-id="${f(e,u.id)}">
                      ${S.check}
                      <span>Duy\u1EC7t v\xE0o l\u1EDBp</span>
                    </button>
                    <button type="button" class="accadmin-btn-reject" data-acc-reject-id="${f(e,u.id)}">T\u1EEB ch\u1ED1i</button>
                  </div>
                </div>
              </div>
            `}).join(""):`
        <div class="accadmin-empty">
          <p style="font-weight:700;">Ch\u01B0a c\xF3 y\xEAu c\u1EA7u n\xE0o \u0111ang ch\u1EDD duy\u1EC7t.</p>
          <p class="mob-hide" style="font-size:0.84rem;">Khi h\u1ECDc sinh nh\u1EADp m\xE3 l\u1EDBp v\xE0 h\u1ECD t\xEAn th\u1EADt, y\xEAu c\u1EA7u s\u1EBD hi\u1EC7n r\xF5 t\u1EA1i \u0111\xE2y \u0111\u1EC3 c\xF4 duy\u1EC7t.</p>
        </div>
      `,o=s.length>1?`
        <select id="acc-pending-class-select" class="accadmin-select" style="width:auto;min-width:120px;min-height:36px;padding:4px 12px;" aria-label="Ch\u1ECDn l\u1EDBp cho m\xE3 tham gia">
          ${Ae(e,t,l,{prefixLabel:"L\u1EDBp "})}
        </select>
      `:"",r=l?`
        ${Ge(c?c.code:"")}
        <div class="accadmin-code-actions">
          <button type="button" id="btn-acc-copy-code" class="accadmin-btn-primary" ${c?.code?"":"disabled"}>
            ${S.copy}
            <span>Sao ch\xE9p</span>
          </button>
          <button type="button" id="btn-acc-regen-code" class="accadmin-btn-outline">
            T\u1EA1o m\xE3 m\u1EDBi
          </button>
        </div>

        <div>
          <div class="accadmin-toggle-row">
            <div class="accadmin-toggle-copy">
              <div class="accadmin-toggle-title">M\xE3 c\xF2n d\xF9ng \u0111\u01B0\u1EE3c</div>
              <div class="accadmin-toggle-desc">${f(e,i)}</div>
            </div>
            <button
              type="button"
              role="switch"
              id="btn-acc-toggle-code-active"
              aria-checked="${c?c.active!==!1:!0}"
              class="accadmin-switch ${c&&c.active===!1?"":"is-on"}"
              aria-label="B\u1EADt ho\u1EB7c t\u1EAFt m\xE3 tham gia"
            ></button>
          </div>

          <div class="accadmin-toggle-row">
            <div class="accadmin-toggle-copy">
              <div class="accadmin-toggle-title">C\u1EA7n c\xF4 duy\u1EC7t tr\u01B0\u1EDBc khi v\xE0o l\u1EDBp</div>
              <div class="accadmin-toggle-desc mob-hide">Khuy\u1EBFn ngh\u1ECB b\u1EADt \u0111\u1EC3 tr\xE1nh ng\u01B0\u1EDDi l\u1EA1 v\xE0o</div>
            </div>
            <button
              type="button"
              role="switch"
              id="btn-acc-toggle-require-approval"
              aria-checked="${c?c.requireApproval!==!1:!0}"
              class="accadmin-switch ${c&&c.requireApproval===!1?"":"is-on"}"
              aria-label="Y\xEAu c\u1EA7u c\xF4 duy\u1EC7t tr\u01B0\u1EDBc khi v\xE0o l\u1EDBp"
            ></button>
          </div>
        </div>
      `:`
        <div class="accadmin-empty">
          <p style="font-weight:700;">Ch\u01B0a c\xF3 l\u1EDBp h\u1ECDc n\xE0o.</p>
          <p style="font-size:0.84rem;">T\u1EA1o l\u1EDBp \u0111\u1EA7u ti\xEAn \u0111\u1EC3 sinh m\xE3 tham gia l\u1EDBp cho h\u1ECDc sinh.</p>
          <button type="button" id="btn-acc-pending-add-class" class="accadmin-btn-primary accadmin-btn-sm" style="margin-top:6px;">
            ${S.plus}
            <span>Th\xEAm l\u1EDBp m\u1EDBi</span>
          </button>
        </div>
      `;return`
      <div class="accadmin-pending-grid">
        <div class="accadmin-card">
          <div class="accadmin-card-head">
            <div>
              <h3 class="accadmin-card-title">\u0110ang ch\u1EDD c\xF4 duy\u1EC7t</h3>
              <p class="accadmin-card-sub mob-hide">Xem h\u1ECD t\xEAn th\u1EADt h\u1ECDc sinh t\u1EF1 \u0111i\u1EC1n tr\u01B0\u1EDBc khi duy\u1EC7t v\xE0o l\u1EDBp.</p>
            </div>
            <span class="accadmin-pending-count-pill">${p.length} ch\u1EDD duy\u1EC7t</span>
          </div>
          <div class="accadmin-pending-list">${d}</div>
          <div class="accadmin-pending-foot mob-hide">
            H\u1ECDc sinh \u0111\u01B0\u1EE3c duy\u1EC7t s\u1EBD t\u1EF1 \u0111\u1ED9ng nh\u1EADn t\xEAn v\xE0 v\xE0o l\u1EDBp ${f(e,l||"h\u1ECDc")} ngay l\u1EA7n \u0111\u0103ng nh\u1EADp ti\u1EBFp theo.
          </div>
        </div>

        <div class="accadmin-card">
          <div class="accadmin-card-head">
            <div>
              <h3 class="accadmin-card-title">M\xE3 tham gia l\u1EDBp ${f(e,l||"")}</h3>
              <p class="accadmin-card-sub mob-hide">G\u1EEDi m\xE3 n\xE0y cho h\u1ECDc sinh ch\u01B0a c\xF3 t\xEAn trong danh s\xE1ch.</p>
            </div>
            ${o}
          </div>
          ${r}
        </div>
      </div>
    `}function Se(e,a,t,s,p,l){const c=t.toUpperCase(),i=s.filter(u=>String(u?.className||"").trim().toUpperCase()===c),d=i.filter(u=>X(u)==="active").length,o=p.filter(u=>String(u?.className||"").trim().toUpperCase()===c).length,r=j(a,t);return`
      <div class="accadmin-class-card">
        <div class="accadmin-class-card-head">
          <div>
            <h3 class="accadmin-class-card-name">${f(e,t)}</h3>
            <div class="accadmin-class-card-stats">
              <span>${i.length} <span class="mob-hide">h\u1ECDc sinh</span><span class="mob-only">HS</span></span>
              <span>\xB7</span>
              <span>${d} <span class="mob-hide">\u0111\xE3 v\xE0o l\u1EDBp</span><span class="mob-only">\u0111\xE3 v\xE0o</span></span>
            </div>
          </div>
          ${o>0?`<span class="accadmin-st-pill is-pending">${o} ch\u1EDD duy\u1EC7t</span>`:`<span class="accadmin-cls-pill">${f(e,t)}</span>`}
        </div>

        <div class="accadmin-class-card-code">
          ${S.key}
          <span>${f(e,r?.code||"Ch\u01B0a t\u1EA1o m\xE3")}</span>
        </div>

        <div class="accadmin-class-card-actions">
          <button type="button" class="accadmin-btn-outline accadmin-btn-sm" data-acc-class-view="${f(e,t)}"><span class="mob-hide">Xem h\u1ECDc sinh</span><span class="mob-only">H\u1ECDc sinh</span></button>
          <button type="button" class="accadmin-btn-outline accadmin-btn-sm" data-acc-class-code="${f(e,t)}"><span class="mob-hide">M\xE3 tham gia</span><span class="mob-only">M\xE3 l\u1EDBp</span></button>
          ${l?`<button type="button" class="accadmin-btn-outline accadmin-btn-sm" data-acc-class-group="${f(e,t)}"><span class="mob-hide">X\u1EBFp nh\xF3m</span><span class="mob-only">Nh\xF3m</span></button>`:""}
          <button type="button" class="accadmin-btn-outline accadmin-btn-sm" data-acc-class-rename="${f(e,t)}">\u0110\u1ED5i t\xEAn</button>
          <button type="button" class="accadmin-btn-danger accadmin-btn-sm" data-acc-class-delete="${f(e,t)}"><span class="mob-hide">X\xF3a l\u1EDBp</span><span class="mob-only">X\xF3a</span></button>
        </div>
      </div>
    `}function qe(e,a){const t=e.appState.data||{},s=a||H(e),p=I(t),l=Array.isArray(t.students)?t.students:[],c=V(t),{groups:i,ungrouped:d}=te(t);if(!(i.length>0)){const h=`
        <div class="accadmin-folder-banner">
          <div class="accadmin-folder-banner-copy">
            <strong>Gom c\xE1c l\u1EDBp v\xE0o th\u01B0 m\u1EE5c m\u1EB9 (VD: HIGH SCHOOL, CAMBRIDGE EXAMS)</strong>
            <span>T\u1EA1o th\u01B0 m\u1EE5c m\u1EB9 \u0111\u1EC3 x\u1EBFp g\u1ECDn c\xE1c l\u1EDBp 1\u201312 v\xE0o HIGH SCHOOL, ho\u1EB7c FCE, IELTS, MOVERS v\xE0o CAMBRIDGE EXAMS.</span>
          </div>
          <div class="accadmin-folder-banner-actions">
            <button type="button" class="accadmin-btn-outline accadmin-btn-sm" data-acc-quick-group="HIGH SCHOOL">+ HIGH SCHOOL</button>
            <button type="button" class="accadmin-btn-outline accadmin-btn-sm" data-acc-quick-group="CAMBRIDGE EXAMS">+ CAMBRIDGE EXAMS</button>
            <button type="button" id="btn-acc-banner-add-group" class="accadmin-btn-primary accadmin-btn-sm">+ T\u1EF1 \u0111\u1EB7t t\xEAn th\u01B0 m\u1EE5c</button>
          </div>
        </div>
      `;if(!p.length)return`
          ${h}
          <div class="accadmin-card">
            <div class="accadmin-empty">
              <p style="font-weight:700;">Ch\u01B0a c\xF3 l\u1EDBp h\u1ECDc n\xE0o.</p>
              <p class="mob-hide" style="font-size:0.86rem;">T\u1EA1o l\u1EDBp \u0111\u1EA7u ti\xEAn (v\xED d\u1EE5: 12A1, 12A2, 11B3) \u0111\u1EC3 qu\u1EA3n l\xFD danh s\xE1ch h\u1ECDc sinh v\xE0 m\xE3 tham gia.</p>
              <button type="button" id="btn-acc-empty-add-class" class="accadmin-btn-primary" style="margin-top:8px;">
                ${S.plus}
                <span>Th\xEAm l\u1EDBp m\u1EDBi</span>
              </button>
            </div>
          </div>
        `;const v=p.map(n=>Se(e,t,n,l,c,!1)).join("");return`${h}<div class="accadmin-class-grid">${v}</div>`}const r=(h,v)=>{const n=v?"__ungrouped__":h.id,m=v?"Ch\u01B0a ph\xE2n nh\xF3m":h.name,g=h.classes||[],y=!!s.collapsedGroups?.[n],b=new Set(g.map(E=>E.toUpperCase())),w=l.filter(E=>b.has(String(E?.className||"").trim().toUpperCase())).length,C=g.length?`<div class="accadmin-class-grid">${g.map(E=>Se(e,t,E,l,c,!0)).join("")}</div>`:'<div class="accadmin-folder-empty">Ch\u01B0a c\xF3 l\u1EDBp n\xE0o trong th\u01B0 m\u1EE5c n\xE0y. B\u1EA5m <strong>+ Th\xEAm l\u1EDBp</strong> ho\u1EB7c <strong>Ch\u1ECDn l\u1EDBp / S\u1EEDa</strong> \u0111\u1EC3 x\u1EBFp l\u1EDBp v\xE0o.</div>',k=v?`
          <div class="accadmin-folder-actions">
            <button type="button" class="accadmin-btn-outline accadmin-btn-sm" data-acc-group-add-class="">+ Th\xEAm l\u1EDBp</button>
          </div>
        `:`
          <div class="accadmin-folder-actions">
            <button type="button" class="accadmin-btn-outline accadmin-btn-sm" data-acc-group-add-class="${f(e,n)}">+ Th\xEAm l\u1EDBp</button>
            <button type="button" class="accadmin-btn-outline accadmin-btn-sm" data-acc-group-edit="${f(e,n)}"><span class="mob-hide">Ch\u1ECDn l\u1EDBp / S\u1EEDa</span><span class="mob-only">S\u1EEDa</span></button>
            <button type="button" class="accadmin-btn-danger accadmin-btn-sm" data-acc-group-delete="${f(e,n)}">X\xF3a</button>
          </div>
        `;return`
        <section class="accadmin-folder-section ${v?"is-ungrouped":""} ${y?"is-collapsed":""}" data-acc-group-id="${f(e,n)}">
          <div class="accadmin-folder-head" role="button" tabindex="0" aria-expanded="${!y}" data-acc-group-toggle="${f(e,n)}">
            <div class="accadmin-folder-head-left">
              <span class="accadmin-folder-chevron">${S.chevronDown}</span>
              <span class="accadmin-folder-icon">${S.folder}</span>
              <h3 class="accadmin-folder-title">${f(e,m)}</h3>
              <span class="accadmin-folder-badge">${g.length} l\u1EDBp \xB7 ${w} HS</span>
            </div>
            ${k}
          </div>
          <div class="accadmin-folder-body">${C}</div>
        </section>
      `},u=i.map(h=>r(h,!1));return d.length>0&&u.push(r({id:"__ungrouped__",name:"Ch\u01B0a ph\xE2n nh\xF3m",classes:d},!0)),`<div class="accadmin-folder-stack">${u.join("")}</div>`}function Oe(e){const a=(t,s)=>{const p=e>t?"is-done":e===t?"is-active":"",l=e>t?S.check:String(t);return`
        <div class="accadmin-step ${p}">
          <span class="accadmin-step-dot">${l}</span>
          <span>${s}</span>
        </div>
      `};return`
      <div class="accadmin-stepper" role="list" aria-label="Ti\u1EBFn tr\xECnh nh\u1EADp Excel">
        ${a(1,"T\u1EA3i file l\xEAn")}
        <span class="accadmin-step-line ${e>1?"is-done":""}" aria-hidden="true"></span>
        ${a(2,"Gh\xE9p c\u1ED9t d\u1EEF li\u1EC7u")}
        <span class="accadmin-step-line ${e>2?"is-done":""}" aria-hidden="true"></span>
        ${a(3,"Ki\u1EC3m tra & n\u1EA1p h\u1ECDc sinh")}
      </div>
    `}function Ve(e,a){const t=a.importState,s=I(e.appState.data||{});!t.targetClass&&s.length&&(t.targetClass=a.selectedClass!=="ALL"?a.selectedClass:s[0]);const p=z(t).length,l=(t.headers||[]).length,c=!!(t.fileName&&t.rawRows&&t.rawRows.length>0),i=c?`
        <div class="accadmin-file-done-card">
          <div class="accadmin-file-meta">
            <div class="accadmin-file-icon">${S.excelBig}</div>
            <div style="min-width:0;">
              <div class="accadmin-file-name">${f(e,t.fileName)}</div>
              <div class="accadmin-file-sub">
                \u0110\xE3 \u0111\u1ECDc xong \xB7 ${p} d\xF2ng \xB7 ${l} c\u1ED9t \xB7 ${t.sheetCount||1} trang t\xEDnh
              </div>
            </div>
          </div>
          <button type="button" id="btn-acc-change-file" class="accadmin-btn-outline accadmin-btn-sm">\u0110\u1ED5i file</button>
        </div>
      `:`
        <div id="acc-excel-dropzone" class="accadmin-dropzone" role="button" tabindex="0">
          <div class="accadmin-dropzone-icon">${S.upload}</div>
          <div class="accadmin-dropzone-title">Ch\u1ECDn ho\u1EB7c k\xE9o th\u1EA3 file Excel (.xlsx, .csv) v\xE0o \u0111\xE2y</div>
          <div class="accadmin-dropzone-sub">H\u1ED7 tr\u1EE3 danh s\xE1ch h\u1ECDc sinh ti\u1EBFng Vi\u1EC7t chu\u1EA9n UTF-8, t\u1EF1 b\u1ECF qua c\u1ED9t S\u0110T & M\u1EADt kh\u1EA9u.</div>
        </div>
      `,d=[...s.map(o=>`
          <button type="button" class="accadmin-class-pill ${String(t.targetClass||"").toUpperCase()===o.toUpperCase()?"is-active":""}" data-acc-imp-class="${f(e,o)}">
            ${f(e,o)}
          </button>
        `),'<button type="button" id="btn-acc-imp-add-class" class="accadmin-class-pill is-dashed">+ L\u1EDBp m\u1EDBi</button>'].join("");return`
      <div class="accadmin-import-grid">
        <div class="accadmin-card">
          <h3 class="accadmin-card-title">File danh s\xE1ch</h3>
          <input type="file" id="acc-excel-file-input" accept=".xlsx,.csv,.tsv" style="display:none;" />
          ${i}

          <div style="display:flex;flex-direction:column;gap:8px;">
            <div class="accadmin-label">N\u1EA1p v\xE0o l\u1EDBp</div>
            <div class="accadmin-class-pills">${d}</div>
          </div>

          <div>
            <div class="accadmin-toggle-row">
              <div class="accadmin-toggle-copy">
                <div class="accadmin-toggle-title">D\xF2ng \u0111\u1EA7u ti\xEAn l\xE0 ti\xEAu \u0111\u1EC1 c\u1ED9t</div>
                <div class="accadmin-toggle-desc">B\u1ECF qua d\xF2ng ti\xEAu \u0111\u1EC1 khi n\u1EA1p</div>
              </div>
              <button type="button" role="switch" id="btn-acc-imp-header-row" aria-checked="${t.hasHeaderRow}" class="accadmin-switch ${t.hasHeaderRow?"is-on":""}"></button>
            </div>

            <div class="accadmin-toggle-row">
              <div class="accadmin-toggle-copy">
                <div class="accadmin-toggle-title">C\u1EADp nh\u1EADt n\u1EBFu email \u0111\xE3 c\xF3 trong h\u1EC7 th\u1ED1ng</div>
                <div class="accadmin-toggle-desc">Kh\xF4ng t\u1EA1o tr\xF9ng h\u1ECDc sinh c\u0169</div>
              </div>
              <button type="button" role="switch" id="btn-acc-imp-update-existing" aria-checked="${t.updateExisting}" class="accadmin-switch ${t.updateExisting?"is-on":""}"></button>
            </div>

            <div class="accadmin-toggle-row">
              <div class="accadmin-toggle-copy">
                <div class="accadmin-toggle-title">G\u1EEDi l\u1EDDi nh\u1EAFc \u0111\u0103ng nh\u1EADp sau khi n\u1EA1p</div>
                <div class="accadmin-toggle-desc">G\u1EEDi qua th\xF4ng b\xE1o tr\xEAn web, kh\xF4ng g\u1EEDi tin nh\u1EAFn ri\xEAng</div>
              </div>
              <button type="button" role="switch" id="btn-acc-imp-send-reminder" aria-checked="${t.sendLoginReminder}" class="accadmin-switch ${t.sendLoginReminder?"is-on":""}"></button>
            </div>
          </div>
        </div>

        <div class="accadmin-import-col">
          <div class="accadmin-sample-card">
            <div>
              <h3 class="accadmin-card-title">File m\u1EABu</h3>
              <p class="accadmin-card-sub">C\xE1c c\u1ED9t h\u1EC7 th\u1ED1ng nh\u1EADn. Kh\xF4ng c\u1EA7n \u0111\xFAng th\u1EE9 t\u1EF1.</p>
            </div>
            <div class="accadmin-sample-list">
              <div class="accadmin-sample-row">
                <span class="accadmin-sample-badge is-req">B\u1EAFt bu\u1ED9c</span>
                <span>H\u1ECD v\xE0 t\xEAn</span>
              </div>
              <div class="accadmin-sample-row">
                <span class="accadmin-sample-badge is-req">B\u1EAFt bu\u1ED9c</span>
                <span>Email Google</span>
              </div>
              <div class="accadmin-sample-row">
                <span class="accadmin-sample-badge is-opt">T\xF9y ch\u1ECDn</span>
                <span>Ng\xE0y sinh, gi\u1EDBi t\xEDnh</span>
              </div>
              <div class="accadmin-sample-row">
                <span class="accadmin-sample-badge is-opt">T\xF9y ch\u1ECDn</span>
                <span>S\u1ED1 b\xE1o danh</span>
              </div>
              <div class="accadmin-sample-row">
                <span class="accadmin-sample-badge is-opt">T\xF9y ch\u1ECDn</span>
                <span>L\u1EDBp (n\u1EBFu file c\xF3 nhi\u1EC1u l\u1EDBp)</span>
              </div>
            </div>
            <button type="button" id="btn-acc-download-sample" class="accadmin-btn-outline" style="width:100%;">
              ${S.download}
              <span>T\u1EA3i file Excel m\u1EABu</span>
            </button>
          </div>

          <div class="accadmin-privacy-callout">
            <strong>B\u1EA3o v\u1EC7 th\xF4ng tin h\u1ECDc sinh.</strong> Web kh\xF4ng c\u1EA7n s\u1ED1 \u0111i\u1EC7n tho\u1EA1i v\xE0 m\u1EADt kh\u1EA9u. H\u1EC7 th\u1ED1ng s\u1EBD b\u1ECF qua hai c\u1ED9t n\xE0y khi n\u1EA1p. N\xEAn x\xF3a ch\xFAng kh\u1ECFi file tr\u01B0\u1EDBc khi l\u01B0u tr\u1EEF.
          </div>
        </div>
      </div>

      <div class="accadmin-footer-bar">
        <div class="accadmin-footer-right">
          <button type="button" id="btn-acc-imp-cancel" class="accadmin-btn-outline">H\u1EE7y</button>
          <button type="button" id="btn-acc-imp-to-step2" class="accadmin-btn-primary" ${!c||p===0?"disabled":""}>
            <span>Ti\u1EBFp t\u1EE5c: Gh\xE9p c\u1ED9t</span>
            ${S.chevronRight}
          </button>
        </div>
      </div>
    `}function Pe(e,a){const t=a.importState;K(t,!1);const s=t.headers||[],l=z(t).slice(0,4);let c=0;const i=[],d=[{value:"ignore",label:"Kh\xF4ng nh\u1EADp"},{value:"name",label:"H\u1ECD v\xE0 t\xEAn"},{value:"email",label:"Email Google"},{value:"dob",label:"Ng\xE0y sinh"},{value:"gender",label:"Gi\u1EDBi t\xEDnh"},{value:"sbd",label:"S\u1ED1 b\xE1o danh"},{value:"className",label:"L\u1EDBp"}],o=s.map((m,g)=>{const y=t.columnMap[String(g)]||"ignore",b=ve(m);y!=="ignore"?c+=1:i.push(m);let w='<span class="accadmin-map-tag is-skip">Kh\xF4ng d\xF9ng</span>';y==="name"||y==="email"?w='<span class="accadmin-map-tag is-req">B\u1EAFt bu\u1ED9c</span>':y!=="ignore"?w='<span class="accadmin-map-tag is-auto">T\u1EF1 nh\u1EADn</span>':b&&(w='<span class="accadmin-map-tag is-sec">B\u1ECF qua \u0111\u1EC3 b\u1EA3o m\u1EADt</span>');const C=d.map(k=>`<option value="${k.value}" ${y===k.value?"selected":""}>${k.label}</option>`).join("");return`
          <div class="accadmin-map-row">
            <span class="accadmin-col-badge">${J(g)}</span>
            <span class="accadmin-map-src">${f(e,m)}</span>
            <span class="accadmin-map-arrow" aria-hidden="true">\u2192</span>
            <select class="accadmin-map-select ${y==="ignore"?"is-skip":""}" data-acc-map-col="${g}" aria-label="Gh\xE9p c\u1ED9t ${f(e,m)}">
              ${C}
            </select>
            ${w}
          </div>
        `}).join(""),r=T(t.columnMap,"name"),u=T(t.columnMap,"email"),h=T(t.columnMap,"dob"),v=l.length?l.map(m=>{const g=r>=0&&m[r]||"\u2014",y=u>=0&&m[u]||"\u2014",b=h>=0&&m[h]||"\u2014";return`
              <tr>
                <td style="font-weight:700;">${f(e,g)}</td>
                <td>${f(e,y)}</td>
                <td>${f(e,b)}</td>
              </tr>
            `}).join(""):'<tr><td colspan="3" style="text-align:center;">Kh\xF4ng c\xF3 d\xF2ng d\u1EEF li\u1EC7u \u0111\u1EC3 xem tr\u01B0\u1EDBc.</td></tr>',n=i.length?`<strong>H\u1EC7 th\u1ED1ng b\u1ECF qua ${i.length} c\u1ED9t:</strong> ${f(e,i.slice(0,5).join(", "))}${i.length>5?"...":""}. H\u1ECDc sinh kh\xF4ng c\xF2n d\xF9ng m\u1EADt kh\u1EA9u ri\xEAng. C\xE1c em \u0111\u0103ng nh\u1EADp b\u1EB1ng Google.`:"T\u1EA5t c\u1EA3 c\xE1c c\u1ED9t \u0111\xE3 \u0111\u01B0\u1EE3c gh\xE9p. H\u1ECDc sinh s\u1EBD \u0111\u0103ng nh\u1EADp b\u1EB1ng Google, kh\xF4ng c\u1EA7n m\u1EADt kh\u1EA9u ri\xEAng.";return`
      <div class="accadmin-import-grid">
        <div class="accadmin-card">
          <div class="accadmin-card-head">
            <h3 class="accadmin-card-title">Gh\xE9p c\u1ED9t trong file v\u1EDBi th\xF4ng tin tr\xEAn web</h3>
            <span class="accadmin-auto-badge">T\u1EF1 nh\u1EADn ${c}/${s.length} c\u1ED9t</span>
          </div>

          <div class="accadmin-map-table">
            <div class="accadmin-map-head">
              <span>C\u1ED8T</span>
              <span>TI\xCAU \u0110\u1EC0 TRONG FILE</span>
              <span></span>
              <span>TH\xD4NG TIN TR\xCAN WEB</span>
              <span></span>
            </div>
            ${o}
          </div>
        </div>

        <div class="accadmin-import-col">
          <div class="accadmin-card">
            <h3 class="accadmin-card-title">Xem tr\u01B0\u1EDBc 4 d\xF2ng \u0111\u1EA7u</h3>
            <div class="accadmin-preview-wrap">
              <table class="accadmin-preview-table">
                <thead>
                  <tr>
                    <th>H\u1ECC V\xC0 T\xCAN</th>
                    <th>EMAIL</th>
                    <th>NG\xC0Y SINH</th>
                  </tr>
                </thead>
                <tbody>${v}</tbody>
              </table>
            </div>
          </div>

          <div class="accadmin-warn-note">${n}</div>
        </div>
      </div>

      <div class="accadmin-footer-bar">
        <button type="button" id="btn-acc-imp-back-step1" class="accadmin-btn-outline">
          ${S.chevronLeft}
          <span>Quay l\u1EA1i</span>
        </button>
        <div class="accadmin-footer-right">
          <button type="button" id="btn-acc-imp-to-step3" class="accadmin-btn-primary">
            <span>Ti\u1EBFp t\u1EE5c: Ki\u1EC3m tra</span>
            ${S.chevronRight}
          </button>
        </div>
      </div>
    `}function _e(e,a){const t=a.importState,s=Z(e),p=t.targetClass||"h\u1ECDc",l=s.issueRows.length>0?`
        <div class="accadmin-card">
          <div class="accadmin-card-head">
            <h3 class="accadmin-card-title">${s.issueRows.length} d\xF2ng c\u1EA7n xem l\u1EA1i</h3>
            <button type="button" id="btn-acc-download-errors" class="accadmin-btn-outline accadmin-btn-sm">
              ${S.download}
              <span>T\u1EA3i danh s\xE1ch l\u1ED7i</span>
            </button>
          </div>
          <div class="accadmin-error-list">
            ${s.issueRows.map(i=>{const d=i.errorType==="warn"?"is-warn":"is-err",o=i.editField==="name"?i.name:i.email,r=i.editField==="name"?"Nh\u1EADp h\u1ECD v\xE0 t\xEAn...":"Nh\u1EADp email...";return`
                  <div class="accadmin-error-row" data-error-row="${i.rowNum}">
                    <span class="accadmin-row-num">D\xF2ng ${i.rowNum}</span>
                    <span class="accadmin-error-name">${f(e,i.name||"(Ch\u01B0a c\xF3 t\xEAn)")}</span>
                    <span class="accadmin-error-pill ${d}">${f(e,i.errorText)}</span>
                    <div class="accadmin-error-fix">
                      <input
                        type="text"
                        class="accadmin-input"
                        data-acc-fix-input="${i.rowNum}"
                        data-acc-fix-field="${i.editField}"
                        value="${f(e,o)}"
                        placeholder="${r}"
                        aria-label="S\u1EEDa ${i.editField==="name"?"h\u1ECD t\xEAn":"email"} d\xF2ng ${i.rowNum}"
                      />
                      <button type="button" class="accadmin-btn-outline accadmin-btn-sm" data-acc-apply-fix="${i.rowNum}">S\u1EEDa</button>
                      <button type="button" class="accadmin-btn-outline accadmin-btn-sm" data-acc-skip-row="${i.rowNum}">B\u1ECF qua d\xF2ng</button>
                    </div>
                  </div>
                `}).join("")}
          </div>
        </div>
      `:`
        <div class="accadmin-file-done-card">
          <div class="accadmin-file-meta">
            <div class="accadmin-file-icon">${S.check}</div>
            <div>
              <div class="accadmin-file-name">T\u1EA5t c\u1EA3 ${s.validRows.length} d\xF2ng \u0111\u1EC1u h\u1EE3p l\u1EC7!</div>
              <div class="accadmin-file-sub">B\u1EA5m n\xFAt b\xEAn d\u01B0\u1EDBi \u0111\u1EC3 n\u1EA1p danh s\xE1ch v\xE0o l\u1EDBp ${f(e,p)}.</div>
            </div>
          </div>
        </div>
      `,c=s.issueRows.length>0?`
          <button type="button" id="btn-acc-fix-all-hint" class="accadmin-btn-outline">
            S\u1EEDa h\u1EBFt r\u1ED3i n\u1EA1p ${s.activeRows} h\u1ECDc sinh
          </button>
          <button type="button" id="btn-acc-commit-import" class="accadmin-btn-primary" ${s.validRows.length===0?"disabled":""}>
            B\u1ECF qua d\xF2ng l\u1ED7i v\xE0 n\u1EA1p ${s.validRows.length} h\u1ECDc sinh
          </button>
        `:`
          <button type="button" id="btn-acc-commit-import" class="accadmin-btn-primary" ${s.validRows.length===0?"disabled":""}>
            N\u1EA1p ${s.validRows.length} h\u1ECDc sinh v\xE0o l\u1EDBp
          </button>
        `;return`
      <div class="accadmin-kpi-grid">
        <div class="accadmin-kpi-card is-green">
          <div class="accadmin-kpi-val">${s.validNewRows.length}</div>
          <div class="accadmin-kpi-label">S\u1EB5n s\xE0ng n\u1EA1p m\u1EDBi</div>
        </div>
        <div class="accadmin-kpi-card is-neutral">
          <div class="accadmin-kpi-val">${s.validUpdateRows.length}</div>
          <div class="accadmin-kpi-label">\u0110\xE3 c\xF3, s\u1EBD c\u1EADp nh\u1EADt</div>
        </div>
        <div class="accadmin-kpi-card is-amber">
          <div class="accadmin-kpi-val">${s.issueRows.length}</div>
          <div class="accadmin-kpi-label">C\u1EA7n xem l\u1EA1i</div>
        </div>
        <div class="accadmin-kpi-card is-neutral">
          <div class="accadmin-kpi-val">${s.totalRows}</div>
          <div class="accadmin-kpi-label">T\u1ED5ng s\u1ED1 d\xF2ng trong file</div>
        </div>
      </div>

      ${l}

      <div class="accadmin-privacy-callout">
        N\u1EA1p xong, h\u1ECDc sinh n\xE0o c\xF3 email trong danh s\xE1ch s\u1EBD v\xE0o \u0111\u01B0\u1EE3c l\u1EDBp <strong>${f(e,p)}</strong> khi \u0111\u0103ng nh\u1EADp Google. H\u1ECDc sinh ch\u01B0a c\xF3 t\xEAn trong danh s\xE1ch s\u1EBD b\u1ECB ch\u1EB7n.
      </div>

      <div class="accadmin-footer-bar">
        <button type="button" id="btn-acc-imp-back-step2" class="accadmin-btn-outline">
          ${S.chevronLeft}
          <span>Quay l\u1EA1i</span>
        </button>
        <div class="accadmin-footer-right">${c}</div>
      </div>
    `}function Xe(e,a){const t=a.importState,s=Number(t.step||1),p=(t.resolvedRows||[]).length||z(t).length;let l="T\u1EA3i file danh s\xE1ch l\u1EDBp c\u1EE7a c\xF4 Mai, h\u1EC7 th\u1ED1ng t\u1EF1 \u0111\u1ECDc v\xE0 n\u1EA1p v\xE0o l\u1EDBp.";s===2?l="H\u1EC7 th\u1ED1ng \u0111\xE3 t\u1EF1 nh\u1EADn c\u1ED9t. Ki\u1EC3m tra l\u1EA1i tr\u01B0\u1EDBc khi ti\u1EBFp t\u1EE5c.":s===3&&(l=`\u0110\xE3 ki\u1EC3m tra xong ${p} d\xF2ng. S\u1EEDa c\xE1c d\xF2ng c\xF3 v\u1EA5n \u0111\u1EC1 ho\u1EB7c b\u1ECF qua \u0111\u1EC3 n\u1EA1p ph\u1EA7n c\xF2n l\u1EA1i.`);let c="";return s===1?c=Ve(e,a):s===2?c=Pe(e,a):c=_e(e,a),`
      <div class="accadmin-shell">
        <div class="accadmin-header">
          <div class="accadmin-header-copy">
            <h2 class="accadmin-title">Nh\u1EADp h\u1ECDc sinh t\u1EEB Excel</h2>
            <p class="accadmin-subtitle">${f(e,l)}</p>
          </div>
        </div>
        ${Oe(s)}
        ${c}
      </div>
    `}function Je(e){const a=H(e);if(a.view==="import")return Xe(e,a);const t=e.appState.data||{},s=I(t),p=Array.isArray(t.students)?t.students:[],l=V(t);let c="";return a.tab==="pending"?c=Fe(e,a):a.tab==="classes"?c=qe(e,a):c=Ue(e,a),`
      <div class="accadmin-shell">
        ${De(e,a,s,p,l)}
        ${c}
      </div>
    `}function Ce(e,a=null){const t=H(e),s=e.appState.data||{},p=I(s),l=!!a,c=a?.className||(t.selectedClass!=="ALL"?t.selectedClass:p[0]||""),i=`
      <div class="accadmin-modal-scope">
        <form id="acc-student-form" style="display:flex;flex-direction:column;gap:14px;">
          <div class="accadmin-form-grid">
            <div class="accadmin-field">
              <label class="accadmin-label" for="acc-stu-name">H\u1ECD v\xE0 t\xEAn *</label>
              <input type="text" id="acc-stu-name" class="accadmin-input" value="${f(e,a?.name||"")}" placeholder="VD: Nguy\u1EC5n Minh An" required />
            </div>
            <div class="accadmin-field">
              <label class="accadmin-label" for="acc-stu-email">Email Google *</label>
              <input type="email" id="acc-stu-email" class="accadmin-input" value="${f(e,M(a))}" placeholder="VD: minhan.2009@gmail.com" required />
            </div>
            <div class="accadmin-field">
              <label class="accadmin-label" for="acc-stu-class">L\u1EDBp</label>
              <input type="text" id="acc-stu-class" list="acc-stu-class-list" class="accadmin-input" value="${f(e,c)}" placeholder="VD: 12A1" />
              <datalist id="acc-stu-class-list">
                ${p.map(r=>`<option value="${f(e,r)}"></option>`).join("")}
              </datalist>
            </div>
            <div class="accadmin-field">
              <label class="accadmin-label" for="acc-stu-sbd">S\u1ED1 b\xE1o danh</label>
              <input type="text" id="acc-stu-sbd" class="accadmin-input" value="${f(e,a?.sbd||a?.code||"")}" placeholder="T\u1EF1 t\u1EA1o n\u1EBFu b\u1ECF tr\u1ED1ng" />
            </div>
            <div class="accadmin-field">
              <label class="accadmin-label" for="acc-stu-dob">Ng\xE0y sinh</label>
              <input type="text" id="acc-stu-dob" class="accadmin-input" value="${f(e,a?.dob||"")}" placeholder="VD: 16/06/2009" />
            </div>
            <div class="accadmin-field">
              <label class="accadmin-label" for="acc-stu-gender">Gi\u1EDBi t\xEDnh</label>
              <select id="acc-stu-gender" class="accadmin-select">
                <option value="">-- Ch\u1ECDn --</option>
                <option value="Nam" ${a?.gender==="Nam"?"selected":""}>Nam</option>
                <option value="N\u1EEF" ${a?.gender==="N\u1EEF"?"selected":""}>N\u1EEF</option>
                <option value="Kh\xE1c" ${a?.gender==="Kh\xE1c"?"selected":""}>Kh\xE1c</option>
              </select>
            </div>
          </div>

          <div class="accadmin-privacy-callout">
            H\u1ECDc sinh \u0111\u0103ng nh\u1EADp tr\u1EF1c ti\u1EBFp b\u1EB1ng <strong>t\xE0i kho\u1EA3n Google</strong> n\xE0y, kh\xF4ng c\u1EA7n m\u1EADt kh\u1EA9u ri\xEAng.
          </div>

          <div class="accadmin-footer-bar">
            <div class="accadmin-footer-right">
              <button type="button" id="btn-acc-stu-cancel" class="accadmin-btn-outline">H\u1EE7y</button>
              <button type="submit" id="btn-acc-stu-save" class="accadmin-btn-primary">
                ${l?"L\u01B0u thay \u0111\u1ED5i":"Th\xEAm h\u1ECDc sinh"}
              </button>
            </div>
          </div>
        </form>
      </div>
    `;e.openModal(l?"Ch\u1EC9nh s\u1EEDa h\u1ECDc sinh":"Th\xEAm h\u1ECDc sinh m\u1EDBi",i,"max-w-lg");const d=document.getElementById("btn-acc-stu-cancel");d&&(d.onclick=()=>e.closeModal());const o=document.getElementById("acc-student-form");o&&(o.onsubmit=async r=>{r.preventDefault();const u=String(document.getElementById("acc-stu-name")?.value||"").trim(),h=q(document.getElementById("acc-stu-email")?.value||""),v=String(document.getElementById("acc-stu-class")?.value||"").trim(),n=String(document.getElementById("acc-stu-sbd")?.value||"").trim(),m=String(document.getElementById("acc-stu-dob")?.value||"").trim(),g=String(document.getElementById("acc-stu-gender")?.value||"").trim();if(!u){e.showToast("Vui l\xF2ng nh\u1EADp h\u1ECD v\xE0 t\xEAn h\u1ECDc sinh.","warning");return}if(!ie(h)){e.showToast("Vui l\xF2ng nh\u1EADp \u0111\u1ECBa ch\u1EC9 Email Google h\u1EE3p l\u1EC7.","warning");return}Array.isArray(e.appState.data.students)||(e.appState.data.students=[]);const y=e.appState.data.students.find(C=>C.id!==a?.id&&M(C)===h);if(y){e.showToast(`Email ${h} \u0111\xE3 thu\u1ED9c v\u1EC1 h\u1ECDc sinh "${y.name}".`,"warning");return}if(v&&O(e.appState.data,v),l)a.name=u,a.email=h,a.className=v||a.className||"",a.sbd=n||a.sbd||"",a.dob=m,a.gender=g;else{const C=v||p[0]||"12A1",k=n||pe(e.appState.data.students);e.appState.data.students.push({id:de(),code:re(e.appState.data.students),sbd:k,name:u,email:h,dob:m,gender:g,className:C,status:"never_logged_in",createdAt:oe(new Date)}),O(e.appState.data,C)}const b=document.getElementById("btn-acc-stu-save");b&&(b.disabled=!0);const w=await e.saveState();e.closeModal(),w&&e.showToast(l?`\u0110\xE3 c\u1EADp nh\u1EADt th\xF4ng tin ${u}.`:`\u0110\xE3 th\xEAm h\u1ECDc sinh ${u} v\xE0o l\u1EDBp!`,"success"),e.render()})}function $e(e,a){const t=Array.isArray(a)?a:[a],s=e.appState.data||{},p=I(s);if(!t.length)return;const l=`
      <div class="accadmin-modal-scope">
        <form id="acc-move-class-form" style="display:flex;flex-direction:column;gap:14px;">
          <p class="accadmin-card-sub">Ch\u1ECDn l\u1EDBp m\u1EDBi cho <strong>${t.length}</strong> h\u1ECDc sinh \u0111\xE3 ch\u1ECDn:</p>
          <div class="accadmin-field">
            <label class="accadmin-label" for="acc-move-target-class">L\u1EDBp \u0111\xEDch *</label>
            <input type="text" id="acc-move-target-class" list="acc-move-class-list" class="accadmin-input" value="${f(e,p[0]||"")}" placeholder="VD: 12A2" required />
            <datalist id="acc-move-class-list">
              ${p.map(d=>`<option value="${f(e,d)}"></option>`).join("")}
            </datalist>
          </div>
          <div class="accadmin-footer-bar">
            <div class="accadmin-footer-right">
              <button type="button" id="btn-acc-move-cancel" class="accadmin-btn-outline">H\u1EE7y</button>
              <button type="submit" class="accadmin-btn-primary">Chuy\u1EC3n l\u1EDBp</button>
            </div>
          </div>
        </form>
      </div>
    `;e.openModal("\u0110\u1ED5i l\u1EDBp h\u1ECDc sinh",l,"max-w-md");const c=document.getElementById("btn-acc-move-cancel");c&&(c.onclick=()=>e.closeModal());const i=document.getElementById("acc-move-class-form");i&&(i.onsubmit=async d=>{d.preventDefault();const o=String(document.getElementById("acc-move-target-class")?.value||"").trim();if(!o){e.showToast("Vui l\xF2ng nh\u1EADp t\xEAn l\u1EDBp \u0111\xEDch.","warning");return}O(e.appState.data,o);const r=new Set(t);(e.appState.data.students||[]).forEach(v=>{r.has(v.id)&&(v.className=o)});const u=H(e);u.selectedIds=[];const h=await e.saveState();e.closeModal(),h&&e.showToast(`\u0110\xE3 chuy\u1EC3n ${t.length} h\u1ECDc sinh sang l\u1EDBp ${o}.`,"success"),e.render()})}function Q(e,a=null,t=""){const s=e.appState.data||{},p=I(s),l=L(s),c=!!(a&&a.id),i=new Set((a&&Array.isArray(a.classes)?a.classes:[]).map(g=>g.toUpperCase())),d=new Map;l.forEach(g=>{c&&g.id===a.id||g.classes.forEach(y=>d.set(y.toUpperCase(),g.name))});const o=p.length?`
        <div class="accadmin-field">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <label class="accadmin-label" style="margin:0;">Ch\u1ECDn c\xE1c l\u1EDBp thu\u1ED9c th\u01B0 m\u1EE5c n\xE0y (${p.length} l\u1EDBp)</label>
            <div style="display:flex;gap:6px;">
              <button type="button" id="btn-acc-grp-pick-all" class="accadmin-btn-outline accadmin-btn-sm">Ch\u1ECDn t\u1EA5t c\u1EA3</button>
              <button type="button" id="btn-acc-grp-clear-all" class="accadmin-btn-outline accadmin-btn-sm">B\u1ECF ch\u1ECDn</button>
            </div>
          </div>
          ${p.length>6?'<input type="text" id="acc-grp-filter-input" class="accadmin-input" placeholder="T\xECm nhanh t\xEAn l\u1EDBp (VD: ENGLISH, IELTS...)..." style="min-height:36px;font-size:0.84rem;" />':""}
          <div id="acc-group-checklist" class="accadmin-group-checklist">
            ${p.map(g=>{const y=g.toUpperCase(),b=i.has(y),w=d.get(y);return`
                  <label class="accadmin-group-check-item" data-grp-cls-label="${f(e,g.toLowerCase())}">
                    <input type="checkbox" class="acc-grp-cls-cb" value="${f(e,g)}" ${b?"checked":""} />
                    <span class="accadmin-group-check-name">${f(e,g)}</span>
                    ${w?`<span class="accadmin-group-check-meta">\u0111ang \u1EDF: ${f(e,w)}</span>`:""}
                  </label>
                `}).join("")}
          </div>
        </div>
      `:`
        <p style="font-size:0.84rem;color:var(--accadmin-muted);margin:0;">
          Ch\u01B0a c\xF3 l\u1EDBp n\xE0o. Sau khi t\u1EA1o th\u01B0 m\u1EE5c, c\xF4 c\xF3 th\u1EC3 b\u1EA5m <strong>+ Th\xEAm l\u1EDBp</strong> ngay trong th\u01B0 m\u1EE5c n\xE0y.
        </p>
      `,r=`
      <div class="accadmin-modal-scope">
        <form id="acc-group-form" style="display:flex;flex-direction:column;gap:14px;">
          <div class="accadmin-field">
            <label class="accadmin-label" for="acc-group-name">T\xEAn th\u01B0 m\u1EE5c m\u1EB9 *</label>
            <input type="text" id="acc-group-name" class="accadmin-input" value="${f(e,a?.name||t||"")}" placeholder="VD: HIGH SCHOOL, CAMBRIDGE EXAMS..." required />
          </div>
          ${o}
          <div class="accadmin-footer-bar">
            <div class="accadmin-footer-right">
              <button type="button" id="btn-acc-grp-cancel" class="accadmin-btn-outline">H\u1EE7y</button>
              <button type="submit" class="accadmin-btn-primary">${c?"L\u01B0u th\u01B0 m\u1EE5c":"T\u1EA1o th\u01B0 m\u1EE5c"}</button>
            </div>
          </div>
        </form>
      </div>
    `;e.openModal(c?`Ch\u1EC9nh s\u1EEDa th\u01B0 m\u1EE5c ${a.name}`:"T\u1EA1o th\u01B0 m\u1EE5c m\u1EB9 m\u1EDBi",r,"max-w-lg");const u=document.getElementById("btn-acc-grp-cancel");u&&(u.onclick=()=>e.closeModal());const h=document.getElementById("btn-acc-grp-pick-all");h&&(h.onclick=()=>{document.querySelectorAll("#acc-group-checklist .accadmin-group-check-item").forEach(g=>{if(g.style.display==="none")return;const y=g.querySelector(".acc-grp-cls-cb");y&&(y.checked=!0)})});const v=document.getElementById("btn-acc-grp-clear-all");v&&(v.onclick=()=>{document.querySelectorAll("#acc-group-checklist .acc-grp-cls-cb").forEach(g=>{g.checked=!1})});const n=document.getElementById("acc-grp-filter-input");n&&(n.oninput=()=>{const g=String(n.value||"").trim().toLowerCase();document.querySelectorAll("#acc-group-checklist .accadmin-group-check-item").forEach(y=>{const b=y.getAttribute("data-grp-cls-label")||"";y.style.display=!g||b.includes(g)?"":"none"})});const m=document.getElementById("acc-group-form");m&&(m.onsubmit=async g=>{g.preventDefault();const y=String(document.getElementById("acc-group-name")?.value||"").trim();if(!y){e.showToast("Vui l\xF2ng nh\u1EADp t\xEAn th\u01B0 m\u1EE5c m\u1EB9.","warning");return}const b=ee(e.appState.data);if(b.find($=>$&&String($.name||"").trim().toUpperCase()===y.toUpperCase()&&(!c||String($.id||"").trim()!==String(a.id||"").trim()))){e.showToast(`Th\u01B0 m\u1EE5c "${y}" \u0111\xE3 t\u1ED3n t\u1EA1i.`,"warning");return}const C=Array.from(document.querySelectorAll("#acc-group-checklist .acc-grp-cls-cb:checked")).map($=>String($.value||"").trim()).filter(Boolean),k=new Set(C.map($=>$.toUpperCase()));if(b.forEach($=>{if(!$||typeof $!="object"||c&&String($.id||"").trim()===String(a.id||"").trim())return;const D=Array.isArray($.classes)?$.classes:[];$.classes=D.filter(N=>!k.has(String(N||"").trim().toUpperCase()))}),c){const $=b.find(D=>D&&String(D.id||"").trim()===String(a.id||"").trim());$&&($.name=y,$.classes=C)}else b.push({id:`grp_${Date.now()}_${Math.random().toString(36).slice(2,7)}`,name:y,classes:C});const E=await e.saveState();e.closeModal(),E&&e.showToast(c?`\u0110\xE3 c\u1EADp nh\u1EADt th\u01B0 m\u1EE5c ${y}.`:`\u0110\xE3 t\u1EA1o th\u01B0 m\u1EE5c ${y}!`,"success"),e.render()})}function ze(e,a){const t=e.appState.data||{},s=L(t),p=le(t,a),l=`
      <div class="accadmin-modal-scope">
        <form id="acc-move-cls-group-form" style="display:flex;flex-direction:column;gap:14px;">
          <div class="accadmin-field">
            <label class="accadmin-label" for="acc-move-cls-group-select">Ch\u1ECDn th\u01B0 m\u1EE5c m\u1EB9 cho l\u1EDBp ${f(e,a)}</label>
            <select id="acc-move-cls-group-select" class="accadmin-select">
              <option value="" ${p?"":"selected"}>Ch\u01B0a ph\xE2n nh\xF3m</option>
              ${s.map(d=>`<option value="${f(e,d.id)}" ${p&&p.id===d.id?"selected":""}>${f(e,d.name)}</option>`).join("")}
            </select>
          </div>
          <div class="accadmin-footer-bar">
            <div class="accadmin-footer-right">
              <button type="button" id="btn-acc-move-grp-cancel" class="accadmin-btn-outline">H\u1EE7y</button>
              <button type="submit" class="accadmin-btn-primary">L\u01B0u x\u1EBFp nh\xF3m</button>
            </div>
          </div>
        </form>
      </div>
    `;e.openModal(`X\u1EBFp nh\xF3m cho ${a}`,l,"max-w-md");const c=document.getElementById("btn-acc-move-grp-cancel");c&&(c.onclick=()=>e.closeModal());const i=document.getElementById("acc-move-cls-group-form");i&&(i.onsubmit=async d=>{d.preventDefault();const o=String(document.getElementById("acc-move-cls-group-select")?.value||"").trim();ae(e.appState.data,a,o);const r=await e.saveState();if(e.closeModal(),r){const u=s.find(h=>h.id===o);e.showToast(u?`\u0110\xE3 x\u1EBFp ${a} v\xE0o th\u01B0 m\u1EE5c ${u.name}.`:`\u0110\xE3 chuy\u1EC3n ${a} v\u1EC1 Ch\u01B0a ph\xE2n nh\xF3m.`,"success")}e.render()})}function P(e,a=null,t=""){const s=L(e.appState.data||{}),l=`
      <div class="accadmin-modal-scope">
        <form id="acc-add-class-form" style="display:flex;flex-direction:column;gap:14px;">
          <div class="accadmin-field">
            <label class="accadmin-label" for="acc-new-class-name">T\xEAn l\u1EDBp m\u1EDBi *</label>
            <input type="text" id="acc-new-class-name" class="accadmin-input" placeholder="VD: 12A1, 12A2, 11B3..." required />
          </div>
          ${s.length?`
        <div class="accadmin-field">
          <label class="accadmin-label" for="acc-new-class-group">Thu\u1ED9c th\u01B0 m\u1EE5c m\u1EB9</label>
          <select id="acc-new-class-group" class="accadmin-select">
            <option value="" ${t?"":"selected"}>Ch\u01B0a ph\xE2n nh\xF3m</option>
            ${s.map(d=>`<option value="${f(e,d.id)}" ${t===d.id?"selected":""}>${f(e,d.name)}</option>`).join("")}
          </select>
        </div>
      `:""}
          <div class="accadmin-footer-bar">
            <div class="accadmin-footer-right">
              <button type="button" id="btn-acc-cls-cancel" class="accadmin-btn-outline">H\u1EE7y</button>
              <button type="submit" class="accadmin-btn-primary">T\u1EA1o l\u1EDBp</button>
            </div>
          </div>
        </form>
      </div>
    `;e.openModal("Th\xEAm l\u1EDBp h\u1ECDc m\u1EDBi",l,"max-w-md");const c=document.getElementById("btn-acc-cls-cancel");c&&(c.onclick=()=>e.closeModal());const i=document.getElementById("acc-add-class-form");i&&(i.onsubmit=async d=>{d.preventDefault();const o=String(document.getElementById("acc-new-class-name")?.value||"").trim();if(!o){e.showToast("Vui l\xF2ng nh\u1EADp t\xEAn l\u1EDBp.","warning");return}if(I(e.appState.data||{}).some(v=>v.toUpperCase()===o.toUpperCase())){e.showToast(`L\u1EDBp "${o}" \u0111\xE3 t\u1ED3n t\u1EA1i.`,"warning");return}O(e.appState.data,o);const u=String(document.getElementById("acc-new-class-group")?.value||t||"").trim();u&&ae(e.appState.data,o,u);const h=await e.saveState();e.closeModal(),h&&e.showToast(`\u0110\xE3 th\xEAm l\u1EDBp ${o}!`,"success"),typeof a=="function"&&a(o),e.render()})}function Ke(e,a){const t=L(e.appState.data||{}),s=le(e.appState.data||{},a),p=t.length?`
        <div class="accadmin-field">
          <label class="accadmin-label" for="acc-rename-class-group">Thu\u1ED9c th\u01B0 m\u1EE5c m\u1EB9</label>
          <select id="acc-rename-class-group" class="accadmin-select">
            <option value="" ${s?"":"selected"}>Ch\u01B0a ph\xE2n nh\xF3m</option>
            ${t.map(d=>`<option value="${f(e,d.id)}" ${s&&s.id===d.id?"selected":""}>${f(e,d.name)}</option>`).join("")}
          </select>
        </div>
      `:"",l=`
      <div class="accadmin-modal-scope">
        <form id="acc-rename-class-form" style="display:flex;flex-direction:column;gap:14px;">
          <div class="accadmin-field">
            <label class="accadmin-label" for="acc-rename-class-input">T\xEAn m\u1EDBi cho l\u1EDBp ${f(e,a)}</label>
            <input type="text" id="acc-rename-class-input" class="accadmin-input" value="${f(e,a)}" required />
          </div>
          ${p}
          <div class="accadmin-footer-bar">
            <div class="accadmin-footer-right">
              <button type="button" id="btn-acc-rename-cancel" class="accadmin-btn-outline">H\u1EE7y</button>
              <button type="submit" class="accadmin-btn-primary">L\u01B0u thay \u0111\u1ED5i</button>
            </div>
          </div>
        </form>
      </div>
    `;e.openModal("\u0110\u1ED5i t\xEAn l\u1EDBp",l,"max-w-md");const c=document.getElementById("btn-acc-rename-cancel");c&&(c.onclick=()=>e.closeModal());const i=document.getElementById("acc-rename-class-form");i&&(i.onsubmit=async d=>{d.preventDefault();const r=String(document.getElementById("acc-rename-class-input")?.value||"").trim()||a,u=document.getElementById("acc-rename-class-group"),h=u?String(u.value||"").trim():s?.id||"",v=s?.id||"";if(r===a&&h===v){e.closeModal();return}const n=e.appState.data,m=a.toUpperCase();r!==a&&(Array.isArray(n.classInfo?.classes)&&(n.classInfo.classes=n.classInfo.classes.map(b=>String(b||"").trim().toUpperCase()===m?r:b)),Array.isArray(n.classInfo?.classGroups)&&n.classInfo.classGroups.forEach(b=>{!b||!Array.isArray(b.classes)||(b.classes=b.classes.map(w=>String(w||"").trim().toUpperCase()===m?r:w))}),Array.isArray(n.classes)&&(n.classes=n.classes.map(b=>String(b||"").trim().toUpperCase()===m?r:b)),(n.students||[]).forEach(b=>{String(b?.className||"").trim().toUpperCase()===m&&(b.className=r)}),(n.joinRequests||[]).forEach(b=>{String(b?.className||"").trim().toUpperCase()===m&&(b.className=r)}),n.classJoinCodes&&n.classJoinCodes[a]&&(n.classJoinCodes[r]=n.classJoinCodes[a],delete n.classJoinCodes[a])),u&&h!==v&&ae(n,r,h);const g=H(e);g.selectedClass.toUpperCase()===m&&(g.selectedClass=r),g.pendingCodeClass.toUpperCase()===m&&(g.pendingCodeClass=r);const y=await e.saveState();e.closeModal(),y&&e.showToast(r!==a?`\u0110\xE3 \u0111\u1ED5i t\xEAn l\u1EDBp ${a} \u2192 ${r}.`:`\u0110\xE3 c\u1EADp nh\u1EADt nh\xF3m cho l\u1EDBp ${r}.`,"success"),e.render()})}function ke(e,a){const t=document.getElementById("acc-students-list-zone");if(!t)return;const s=document.getElementById("acc-select-all-page");s&&(s.onchange=()=>{const i=W(e,a),d=new Set(a.selectedIds||[]);i.pageStudents.forEach(o=>{s.checked?d.add(o.id):d.delete(o.id)}),a.selectedIds=Array.from(d),R(e,a)}),t.querySelectorAll("[data-acc-select-id]").forEach(i=>{i.onchange=()=>{const d=i.getAttribute("data-acc-select-id"),o=new Set(a.selectedIds||[]);i.checked?o.add(d):o.delete(d),a.selectedIds=Array.from(o),R(e,a)}});const p=document.getElementById("btn-acc-bulk-move");p&&(p.onclick=()=>$e(e,a.selectedIds));const l=document.getElementById("btn-acc-bulk-delete");l&&(l.onclick=()=>{const i=(a.selectedIds||[]).length;i&&e.openConfirmModal({title:`X\xF3a ${i} h\u1ECDc sinh?`,message:`B\u1EA1n c\xF3 ch\u1EAFc mu\u1ED1n x\xF3a ${i} h\u1ECDc sinh \u0111\xE3 ch\u1ECDn kh\u1ECFi danh s\xE1ch? C\xE1c em s\u1EBD kh\xF4ng th\u1EC3 \u0111\u0103ng nh\u1EADp b\u1EB1ng Google cho \u0111\u1EBFn khi \u0111\u01B0\u1EE3c th\xEAm l\u1EA1i.`,confirmLabel:"X\xF3a \u0111\xE3 ch\u1ECDn",danger:!0,onConfirm:async()=>{const d=new Set(a.selectedIds||[]);e.appState.data.students=(e.appState.data.students||[]).filter(r=>!d.has(r.id)),a.selectedIds=[],await e.saveState()&&e.showToast(`\u0110\xE3 x\xF3a ${i} h\u1ECDc sinh.`,"success"),e.render()}})});const c=document.getElementById("btn-acc-bulk-clear");c&&(c.onclick=()=>{a.selectedIds=[],R(e,a)}),t.querySelectorAll("[data-acc-menu-toggle]").forEach(i=>{i.onclick=d=>{d.stopPropagation();const o=i.getAttribute("data-acc-menu-toggle");a.openMenuStudentId=a.openMenuStudentId===o?null:o,R(e,a)}}),t.querySelectorAll("[data-acc-edit-id]").forEach(i=>{i.onclick=d=>{d.stopPropagation();const o=i.getAttribute("data-acc-edit-id");a.openMenuStudentId=null;const r=(e.appState.data.students||[]).find(u=>u.id===o);r&&Ce(e,r)}}),t.querySelectorAll("[data-acc-move-id]").forEach(i=>{i.onclick=d=>{d.stopPropagation();const o=i.getAttribute("data-acc-move-id");a.openMenuStudentId=null,$e(e,[o])}}),t.querySelectorAll("[data-acc-delete-id]").forEach(i=>{i.onclick=d=>{d.stopPropagation();const o=i.getAttribute("data-acc-delete-id");a.openMenuStudentId=null;const r=(e.appState.data.students||[]).find(u=>u.id===o);r&&e.openConfirmModal({title:"X\xF3a h\u1ECDc sinh kh\u1ECFi l\u1EDBp?",message:`X\xF3a "${r.name}" (${M(r)||"kh\xF4ng c\xF3 email"}) kh\u1ECFi l\u1EDBp ${r.className||""}?`,confirmLabel:"X\xF3a h\u1ECDc sinh",danger:!0,onConfirm:async()=>{e.appState.data.students=(e.appState.data.students||[]).filter(h=>h.id!==o),a.selectedIds=(a.selectedIds||[]).filter(h=>h!==o),await e.saveState()&&e.showToast(`\u0110\xE3 x\xF3a h\u1ECDc sinh ${r.name}.`,"success"),e.render()}})}}),t.querySelectorAll("[data-acc-page]").forEach(i=>{i.onclick=()=>{a.page=Number(i.getAttribute("data-acc-page")||1),a.openMenuStudentId=null,R(e,a)}})}function R(e,a){const t=document.getElementById("acc-students-list-zone");if(!t){e.render();return}const s=W(e,a);t.innerHTML=we(e,a,s),ke(e,a)}async function Ze(e,a){if(!a||!e.apiFetch)return;const t=a.toUpperCase();if(se.has(t))return;se.add(t);const s=await e.apiFetch("/api/class/join-code",{method:"POST",body:{className:a,action:"ensure"}});s&&s.ok&&s.joinCode&&((!e.appState.data.classJoinCodes||typeof e.appState.data.classJoinCodes!="object")&&(e.appState.data.classJoinCodes={}),e.appState.data.classJoinCodes[a]=s.joinCode,e.render())}function We(e,a){const t=a.importState,s=Number(t.step||1);if(s===1){const p=document.getElementById("acc-excel-file-input"),l=async m=>{if(m)try{const g=await ue(m);t.fileName=g.fileName,t.sheetCount=g.sheetCount,t.rawRows=g.rawRows,t.columnMap={},t.resolvedRows=[],t.skippedRows={},K(t,!0),e.showToast(`\u0110\xE3 \u0111\u1ECDc xong file ${g.fileName}!`,"success"),e.render()}catch(g){e.showToast(g?.message||"Kh\xF4ng th\u1EC3 \u0111\u1ECDc file Excel n\xE0y.","error")}};p&&(p.onchange=()=>{const m=p.files&&p.files[0];m&&l(m),p.value=""});const c=document.getElementById("acc-excel-dropzone");c&&(c.onclick=()=>p&&p.click(),c.onkeydown=m=>{(m.key==="Enter"||m.key===" ")&&(m.preventDefault(),p&&p.click())},c.ondragover=m=>{m.preventDefault(),c.classList.add("is-dragover")},c.ondragleave=()=>c.classList.remove("is-dragover"),c.ondrop=m=>{m.preventDefault(),c.classList.remove("is-dragover");const g=m.dataTransfer&&m.dataTransfer.files&&m.dataTransfer.files[0];g&&l(g)});const i=document.getElementById("btn-acc-change-file");i&&(i.onclick=()=>p&&p.click()),document.querySelectorAll("[data-acc-imp-class]").forEach(m=>{m.onclick=()=>{t.targetClass=m.getAttribute("data-acc-imp-class")||"",e.render()}});const d=document.getElementById("btn-acc-imp-add-class");d&&(d.onclick=()=>{P(e,m=>{t.targetClass=m})});const o=document.getElementById("btn-acc-imp-header-row");o&&(o.onclick=()=>{t.hasHeaderRow=!t.hasHeaderRow,K(t,!0),e.render()});const r=document.getElementById("btn-acc-imp-update-existing");r&&(r.onclick=()=>{t.updateExisting=!t.updateExisting,e.render()});const u=document.getElementById("btn-acc-imp-send-reminder");u&&(u.onclick=()=>{t.sendLoginReminder=!t.sendLoginReminder,e.render()});const h=document.getElementById("btn-acc-download-sample");h&&(h.onclick=async()=>{await fe(),e.showToast("\u0110\xE3 t\u1EA3i file Excel m\u1EABu (Mau-Danh-Sach-Hoc-Sinh.xlsx).","success")});const v=document.getElementById("btn-acc-imp-cancel");v&&(v.onclick=()=>{a.view="main",e.render()});const n=document.getElementById("btn-acc-imp-to-step2");n&&(n.onclick=()=>{if(!t.rawRows.length){e.showToast("Vui l\xF2ng t\u1EA3i file Excel l\xEAn tr\u01B0\u1EDBc.","warning");return}K(t,!1),t.step=2,e.render()});return}if(s===2){document.querySelectorAll("[data-acc-map-col]").forEach(c=>{c.onchange=()=>{const i=String(c.getAttribute("data-acc-map-col")),d=c.value;d!=="ignore"&&Object.keys(t.columnMap).forEach(o=>{o!==i&&t.columnMap[o]===d&&(t.columnMap[o]="ignore")}),t.columnMap[i]=d,e.render()}});const p=document.getElementById("btn-acc-imp-back-step1");p&&(p.onclick=()=>{t.step=1,e.render()});const l=document.getElementById("btn-acc-imp-to-step3");l&&(l.onclick=()=>{if(T(t.columnMap,"name")<0){e.showToast("Vui l\xF2ng gh\xE9p c\u1ED9t b\u1EAFt bu\u1ED9c: H\u1ECD v\xE0 t\xEAn.","warning");return}if(T(t.columnMap,"email")<0){e.showToast("Vui l\xF2ng gh\xE9p c\u1ED9t b\u1EAFt bu\u1ED9c: Email Google.","warning");return}je(t),t.step=3,e.render()});return}if(s===3){const p=document.getElementById("btn-acc-download-errors");p&&(p.onclick=async()=>{const o=Z(e);await be(o.issueRows),e.showToast("\u0110\xE3 t\u1EA3i danh s\xE1ch l\u1ED7i (Danh-Sach-Loi-Nhap-Excel.xlsx).","success")});const l=o=>{const r=document.querySelector(`[data-acc-fix-input="${o}"]`);if(!r)return;const u=r.getAttribute("data-acc-fix-field")||"email",h=String(r.value||"").trim(),v=(t.resolvedRows||[]).find(g=>g.rowNum===o);if(!v)return;u==="name"?v.name=h:v.email=h;const m=Z(e).issueRows.find(g=>g.rowNum===o);m?e.showToast(`D\xF2ng ${o}: ${m.errorText}`,"warning"):e.showToast(`\u0110\xE3 s\u1EEDa xong d\xF2ng ${o}!`,"success"),e.render()};document.querySelectorAll("[data-acc-apply-fix]").forEach(o=>{o.onclick=()=>l(Number(o.getAttribute("data-acc-apply-fix")))}),document.querySelectorAll("[data-acc-fix-input]").forEach(o=>{o.onkeydown=r=>{r.key==="Enter"&&(r.preventDefault(),l(Number(o.getAttribute("data-acc-fix-input"))))}}),document.querySelectorAll("[data-acc-skip-row]").forEach(o=>{o.onclick=()=>{const r=Number(o.getAttribute("data-acc-skip-row"));t.skippedRows[r]=!0,e.render()}});const c=document.getElementById("btn-acc-imp-back-step2");c&&(c.onclick=()=>{t.step=2,e.render()});const i=document.getElementById("btn-acc-fix-all-hint");i&&(i.onclick=()=>{const o=document.querySelector("[data-acc-fix-input]");o&&(o.focus(),o.select()),e.showToast('H\xE3y nh\u1EADp gi\xE1 tr\u1ECB \u0111\xFAng v\xE0 b\u1EA5m "S\u1EEDa" cho t\u1EEBng d\xF2ng l\u1ED7i b\xEAn tr\xEAn.',"info")});const d=document.getElementById("btn-acc-commit-import");d&&(d.onclick=async()=>{const o=Z(e);if(!o.validRows.length){e.showToast("Kh\xF4ng c\xF3 d\xF2ng h\u1EE3p l\u1EC7 n\xE0o \u0111\u1EC3 n\u1EA1p.","warning");return}d.disabled=!0,Array.isArray(e.appState.data.students)||(e.appState.data.students=[]);const r=new Map;e.appState.data.students.forEach(b=>{const w=M(b);w&&r.set(w,b)});const u=I(e.appState.data),h=t.targetClass||u[0]||"12A1",v=[];let n=0,m=0;o.validRows.forEach(b=>{const w=String(b.className||h).trim()||h;O(e.appState.data,w);const C=q(b.email),k=r.get(C);if(k)k.name=b.name||k.name,k.className=w,b.dob&&(k.dob=b.dob),b.gender&&(k.gender=b.gender),b.sbd&&(k.sbd=b.sbd),m+=1;else{const E={id:de(),code:re(e.appState.data.students),sbd:b.sbd||pe(e.appState.data.students),name:b.name,email:C,dob:b.dob||"",gender:b.gender||"",className:w,status:"never_logged_in",createdAt:oe(new Date)};e.appState.data.students.push(E),r.set(C,E),n+=1,v.push(C)}});const g=await e.saveState();g&&t.sendLoginReminder&&v.length>0&&e.apiFetch&&e.apiFetch("/api/students/remind-login",{method:"POST",body:{className:t.targetClass||"",studentEmails:v}}).catch(()=>{});const y=t.targetClass||"ALL";if(a.importState=_(),a.view="main",a.tab="students",a.selectedClass=y,a.page=1,e.render(),g){const b=[];n>0&&b.push(`th\xEAm m\u1EDBi ${n}`),m>0&&b.push(`c\u1EADp nh\u1EADt ${m}`),e.showToast(`\u0110\xE3 n\u1EA1p danh s\xE1ch th\xE0nh c\xF4ng (${b.join(", ")} h\u1ECDc sinh)!`,"success")}})}}function Qe(e){const a=H(e);if(G&&(document.removeEventListener("click",G),G=null),a.view==="import"){We(e,a);return}document.querySelectorAll("[data-acc-tab]").forEach(l=>{l.onclick=()=>{const c=l.getAttribute("data-acc-tab");["students","pending","classes"].includes(c)&&a.tab!==c&&(a.tab=c,a.openMenuStudentId=null,e.render())}});const t=document.getElementById("btn-acc-open-import");t&&(t.onclick=()=>{const l=I(e.appState.data||{});a.importState=_(),a.importState.targetClass=a.selectedClass!=="ALL"?a.selectedClass:l[0]||"",a.view="import",e.render()});const s=document.getElementById("btn-acc-add-student");s&&(s.onclick=()=>Ce(e,null));const p=document.getElementById("btn-acc-add-class");if(p&&(p.onclick=()=>P(e)),a.tab==="students"){const l=document.getElementById("acc-search-input");if(l){let i=!1;l.addEventListener("compositionstart",()=>{i=!0}),l.addEventListener("compositionend",()=>{i=!1,a.search=l.value,a.page=1,R(e,a)}),l.addEventListener("input",()=>{i||(a.search=l.value,a.page=1,R(e,a))})}document.querySelectorAll("[data-acc-class-filter]").forEach(i=>{i.onclick=()=>{a.selectedClass=i.getAttribute("data-acc-class-filter")||"ALL",a.page=1,a.selectedIds=[],a.openMenuStudentId=null,e.render()}});const c=document.getElementById("btn-acc-send-reminder");c&&(c.onclick=async()=>{const i=W(e,a);if(!i.neverCount)return;c.disabled=!0;const d=await e.apiFetch("/api/students/remind-login",{method:"POST",body:{className:a.selectedClass==="ALL"?"":a.selectedClass,studentEmails:i.neverEmails}});c.disabled=!1,d&&d.ok?e.showToast(`\u0110\xE3 ghi nh\u1EADn l\u1EDDi nh\u1EAFc \u0111\u0103ng nh\u1EADp cho ${d.count||i.neverCount} h\u1ECDc sinh!`,"success"):e.showToast(d?.error||"Kh\xF4ng th\u1EC3 g\u1EEDi l\u1EDDi nh\u1EAFc l\xFAc n\xE0y.","error")}),ke(e,a),G=i=>{a.openMenuStudentId&&(i.target.closest(".accadmin-menu-wrap")||(a.openMenuStudentId=null,R(e,a)))},document.addEventListener("click",G);return}if(a.tab==="pending"){const l=e.appState.data||{},c=a.pendingCodeClass;c&&!j(l,c)&&Ze(e,c);const i=document.getElementById("btn-acc-approve-all");i&&(i.onclick=async()=>{const n=V(e.appState.data||{});if(!n.length)return;i.disabled=!0;const m=await e.apiFetch("/api/join/approve",{method:"POST",body:{approveAll:!0}});m&&m.ok?(await ne(e),e.showToast(`\u0110\xE3 duy\u1EC7t t\u1EA5t c\u1EA3 ${m.approvedCount||n.length} h\u1ECDc sinh v\xE0o l\u1EDBp!`,"success"),e.render()):(i.disabled=!1,e.showToast(m?.error||"Kh\xF4ng th\u1EC3 duy\u1EC7t y\xEAu c\u1EA7u l\xFAc n\xE0y.","error"))}),document.querySelectorAll("[data-acc-approve-id]").forEach(n=>{n.onclick=async()=>{const m=n.getAttribute("data-acc-approve-id");n.disabled=!0;const g=await e.apiFetch("/api/join/approve",{method:"POST",body:{requestId:m}});g&&g.ok?(await ne(e),e.showToast("\u0110\xE3 duy\u1EC7t h\u1ECDc sinh v\xE0o l\u1EDBp!","success"),e.render()):(n.disabled=!1,e.showToast(g?.error||"Kh\xF4ng th\u1EC3 duy\u1EC7t y\xEAu c\u1EA7u.","error"))}}),document.querySelectorAll("[data-acc-reject-id]").forEach(n=>{n.onclick=async()=>{const m=n.getAttribute("data-acc-reject-id");n.disabled=!0;const g=await e.apiFetch("/api/join/reject",{method:"POST",body:{requestId:m}});g&&g.ok?(await ne(e),e.showToast("\u0110\xE3 t\u1EEB ch\u1ED1i y\xEAu c\u1EA7u tham gia l\u1EDBp.","info"),e.render()):(n.disabled=!1,e.showToast(g?.error||"Kh\xF4ng th\u1EC3 t\u1EEB ch\u1ED1i y\xEAu c\u1EA7u.","error"))}});const d=document.getElementById("acc-pending-class-select");d&&(d.onchange=()=>{a.pendingCodeClass=d.value,e.render()});const o=document.getElementById("btn-acc-pending-add-class");o&&(o.onclick=()=>{P(e,n=>{a.pendingCodeClass=n})});const r=document.getElementById("btn-acc-copy-code");r&&(r.onclick=async()=>{const n=j(e.appState.data||{},a.pendingCodeClass);if(!n?.code)return;const m=await Ie(n.code);e.showToast(m?`\u0110\xE3 sao ch\xE9p m\xE3 tham gia ${n.code}!`:`M\xE3 tham gia l\u1EDBp: ${n.code}`,"success")});const u=document.getElementById("btn-acc-regen-code");u&&(u.onclick=()=>{if(!a.pendingCodeClass)return;const n=a.pendingCodeClass,m=j(e.appState.data||{},n),g=m?.code?` M\xE3 c\u0169 (${m.code}) s\u1EBD ng\u1EEBng ho\u1EA1t \u0111\u1ED9ng ngay.`:"";e.openConfirmModal({title:`T\u1EA1o m\xE3 tham gia m\u1EDBi cho l\u1EDBp ${n}?`,message:`H\u1EC7 th\u1ED1ng s\u1EBD sinh m\u1ED9t m\xE3 m\u1EDDi ng\u1EABu nhi\xEAn m\u1EDBi cho l\u1EDBp ${n}.${g} H\u1ECDc sinh c\u1EA7n nh\u1EADp m\xE3 m\u1EDBi n\u1EBFu ch\u01B0a v\xE0o l\u1EDBp.`,confirmLabel:"T\u1EA1o m\xE3 m\u1EDBi",danger:!0,onConfirm:async()=>{u.disabled=!0;const y=await e.apiFetch("/api/class/join-code",{method:"POST",body:{className:n,action:"regenerate"}});u.disabled=!1,y&&y.ok&&y.joinCode?(e.appState.data.classJoinCodes||(e.appState.data.classJoinCodes={}),e.appState.data.classJoinCodes[n]=y.joinCode,e.showToast(`\u0110\xE3 t\u1EA1o m\xE3 m\u1EDBi cho l\u1EDBp ${n}: ${y.joinCode.code}`,"success"),e.render()):e.showToast(y?.error||"Kh\xF4ng th\u1EC3 t\u1EA1o m\xE3 m\u1EDBi.","error")}})});const h=document.getElementById("btn-acc-toggle-code-active");h&&(h.onclick=async()=>{if(!a.pendingCodeClass)return;const n=j(e.appState.data||{},a.pendingCodeClass),m=n?n.active===!1:!1,g=await e.apiFetch("/api/class/join-code",{method:"POST",body:{className:a.pendingCodeClass,action:"update",active:m}});g&&g.ok&&g.joinCode?(e.appState.data.classJoinCodes||(e.appState.data.classJoinCodes={}),e.appState.data.classJoinCodes[a.pendingCodeClass]=g.joinCode,e.showToast(m?"\u0110\xE3 b\u1EADt m\xE3 tham gia l\u1EDBp.":"\u0110\xE3 t\u1EA1m t\u1EAFt m\xE3 tham gia l\u1EDBp.","info"),e.render()):e.showToast(g?.error||"Kh\xF4ng th\u1EC3 c\u1EADp nh\u1EADt tr\u1EA1ng th\xE1i m\xE3.","error")});const v=document.getElementById("btn-acc-toggle-require-approval");v&&(v.onclick=async()=>{if(!a.pendingCodeClass)return;const n=j(e.appState.data||{},a.pendingCodeClass),m=n?n.requireApproval===!1:!1,g=await e.apiFetch("/api/class/join-code",{method:"POST",body:{className:a.pendingCodeClass,action:"update",requireApproval:m}});g&&g.ok&&g.joinCode?(e.appState.data.classJoinCodes||(e.appState.data.classJoinCodes={}),e.appState.data.classJoinCodes[a.pendingCodeClass]=g.joinCode,e.showToast(m?"\u0110\xE3 b\u1EADt ch\u1EBF \u0111\u1ED9 c\u1EA7n c\xF4 duy\u1EC7t tr\u01B0\u1EDBc khi v\xE0o l\u1EDBp.":"\u0110\xE3 t\u1EAFt duy\u1EC7t tr\u01B0\u1EDBc \u2014 h\u1ECDc sinh c\xF3 m\xE3 s\u1EBD v\xE0o l\u1EDBp ngay.","info"),e.render()):e.showToast(g?.error||"Kh\xF4ng th\u1EC3 c\u1EADp nh\u1EADt c\xE0i \u0111\u1EB7t duy\u1EC7t.","error")});return}if(a.tab==="classes"){const l=document.getElementById("btn-acc-add-group");l&&(l.onclick=()=>Q(e));const c=document.getElementById("btn-acc-banner-add-group");c&&(c.onclick=()=>Q(e)),document.querySelectorAll("[data-acc-quick-group]").forEach(d=>{d.onclick=()=>{const o=d.getAttribute("data-acc-quick-group")||"";Q(e,null,o)}}),document.querySelectorAll("[data-acc-group-toggle]").forEach(d=>{const o=r=>{if(r.target.closest(".accadmin-folder-actions"))return;const u=d.getAttribute("data-acc-group-toggle");u&&((!a.collapsedGroups||typeof a.collapsedGroups!="object")&&(a.collapsedGroups={}),a.collapsedGroups[u]=!a.collapsedGroups[u],e.render())};d.onclick=o,d.onkeydown=r=>{if(r.key==="Enter"||r.key===" "){if(r.target.closest(".accadmin-folder-actions"))return;r.preventDefault(),o(r)}}}),document.querySelectorAll("[data-acc-group-add-class]").forEach(d=>{d.onclick=o=>{o.stopPropagation();const r=d.getAttribute("data-acc-group-add-class")||"";P(e,null,r)}}),document.querySelectorAll("[data-acc-group-edit]").forEach(d=>{d.onclick=o=>{o.stopPropagation();const r=d.getAttribute("data-acc-group-edit")||"",u=L(e.appState.data||{}).find(h=>h.id===r);u&&Q(e,u)}}),document.querySelectorAll("[data-acc-group-delete]").forEach(d=>{d.onclick=o=>{o.stopPropagation();const r=d.getAttribute("data-acc-group-delete")||"",u=L(e.appState.data||{}).find(h=>h.id===r);u&&e.openConfirmModal({title:`X\xF3a th\u01B0 m\u1EE5c "${u.name}"?`,message:u.classes.length>0?`Th\u01B0 m\u1EE5c "${u.name}" \u0111ang ch\u1EE9a ${u.classes.length} l\u1EDBp con. X\xF3a th\u01B0 m\u1EE5c KH\xD4NG x\xF3a l\u1EDBp hay h\u1ECDc sinh \u2014 c\xE1c l\u1EDBp con s\u1EBD chuy\u1EC3n v\u1EC1 "Ch\u01B0a ph\xE2n nh\xF3m". Ti\u1EBFp t\u1EE5c?`:`B\u1EA1n c\xF3 ch\u1EAFc mu\u1ED1n x\xF3a th\u01B0 m\u1EE5c "${u.name}"?`,confirmLabel:"X\xF3a th\u01B0 m\u1EE5c",danger:!0,onConfirm:async()=>{const h=ee(e.appState.data);e.appState.data.classInfo.classGroups=h.filter(n=>n&&String(n.id||"").trim()!==r),a.collapsedGroups&&delete a.collapsedGroups[r],await e.saveState()&&e.showToast(`\u0110\xE3 x\xF3a th\u01B0 m\u1EE5c ${u.name}.`,"success"),e.render()}})}});const i=document.getElementById("btn-acc-empty-add-class");i&&(i.onclick=()=>P(e)),document.querySelectorAll("[data-acc-class-view]").forEach(d=>{d.onclick=()=>{a.selectedClass=d.getAttribute("data-acc-class-view")||"ALL",a.tab="students",a.page=1,e.render()}}),document.querySelectorAll("[data-acc-class-code]").forEach(d=>{d.onclick=()=>{a.pendingCodeClass=d.getAttribute("data-acc-class-code")||"",a.tab="pending",e.render()}}),document.querySelectorAll("[data-acc-class-group]").forEach(d=>{d.onclick=()=>{const o=d.getAttribute("data-acc-class-group");o&&ze(e,o)}}),document.querySelectorAll("[data-acc-class-rename]").forEach(d=>{d.onclick=()=>{const o=d.getAttribute("data-acc-class-rename");o&&Ke(e,o)}}),document.querySelectorAll("[data-acc-class-delete]").forEach(d=>{d.onclick=()=>{const o=d.getAttribute("data-acc-class-delete");if(!o)return;const r=o.toUpperCase(),u=(e.appState.data.students||[]).filter(h=>String(h?.className||"").trim().toUpperCase()===r).length;e.openConfirmModal({title:`X\xF3a l\u1EDBp ${o}?`,message:u>0?`L\u1EDBp ${o} \u0111ang c\xF3 ${u} h\u1ECDc sinh. X\xF3a l\u1EDBp s\u1EBD g\u1EE1 nh\xE3n l\u1EDBp kh\u1ECFi danh s\xE1ch l\u1EDBp (h\u1ECDc sinh v\u1EABn \u0111\u01B0\u1EE3c gi\u1EEF trong danh s\xE1ch chung). Ti\u1EBFp t\u1EE5c?`:`B\u1EA1n c\xF3 ch\u1EAFc mu\u1ED1n x\xF3a l\u1EDBp ${o} v\xE0 m\xE3 tham gia c\u1EE7a l\u1EDBp n\xE0y?`,confirmLabel:"X\xF3a l\u1EDBp",danger:!0,onConfirm:async()=>{const h=e.appState.data;Array.isArray(h.classInfo?.classes)&&(h.classInfo.classes=h.classInfo.classes.filter(n=>String(n||"").trim().toUpperCase()!==r)),Array.isArray(h.classInfo?.classGroups)&&h.classInfo.classGroups.forEach(n=>{!n||!Array.isArray(n.classes)||(n.classes=n.classes.filter(m=>String(m||"").trim().toUpperCase()!==r))}),Array.isArray(h.classes)&&(h.classes=h.classes.filter(n=>String(n||"").trim().toUpperCase()!==r)),h.classJoinCodes&&Object.keys(h.classJoinCodes).forEach(n=>{n.toUpperCase()===r&&delete h.classJoinCodes[n]}),a.selectedClass.toUpperCase()===r&&(a.selectedClass="ALL"),a.pendingCodeClass.toUpperCase()===r&&(a.pendingCodeClass=""),await e.saveState()&&e.showToast(`\u0110\xE3 x\xF3a l\u1EDBp ${o}.`,"success"),e.render()}})}})}}U.MS_MAI_ACCOUNTS_STUDIO={createInitialState:ce,render:Je,bind:Qe,buildGroupedClassBuckets:te,parseSpreadsheetFile:ue,downloadSampleStudentExcel:fe,downloadImportErrorsExcel:be}})(window);
