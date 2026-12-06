(function(j){"use strict";const C={users:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z"/></svg>',hourglass:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M6.75 3h10.5M6.75 21h10.5M8.25 3v3.25c0 1.48.72 2.86 1.93 3.71L12 11.25l1.82-1.29a4.53 4.53 0 0 0 1.93-3.71V3M8.25 21v-3.25c0-1.48.72-2.86 1.93-3.71L12 12.75l1.82 1.29a4.53 4.53 0 0 1 1.93 3.71V21"/></svg>',folder:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M2.25 12.75V12A2.25 2.25 0 0 1 4.5 9.75h15A2.25 2.25 0 0 1 21.75 12v.75m-8.69-6.44-2.12-2.12a1.5 1.5 0 0 0-1.061-.44H4.5A2.25 2.25 0 0 0 2.25 6v12a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9a2.25 2.25 0 0 0-2.25-2.25h-5.379a1.5 1.5 0 0 1-1.06-.44Z"/></svg>',excel:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="2.5"/><path stroke-linecap="round" stroke-linejoin="round" d="M9.5 9.5 14.5 14.5M14.5 9.5 9.5 14.5"/></svg>',excelBig:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-6 h-6 shrink-0" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="2.5"/><path stroke-linecap="round" stroke-linejoin="round" d="M9.5 9.5 14.5 14.5M14.5 9.5 9.5 14.5"/></svg>',plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15"/></svg>',search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"/></svg>',more:'<svg viewBox="0 0 24 24" fill="currentColor" class="w-4 h-4 shrink-0" aria-hidden="true"><circle cx="5" cy="12" r="1.75"/><circle cx="12" cy="12" r="1.75"/><circle cx="19" cy="12" r="1.75"/></svg>',copy:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path stroke-linecap="round" stroke-linejoin="round" d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',download:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3"/></svg>',upload:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-6 h-6 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5m-13.5-9L12 3m0 0 4.5 4.5M12 3v13.5"/></svg>',check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m4.5 12.75 6 6 9-13.5"/></svg>',chevronLeft:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5"/></svg>',chevronRight:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5"/></svg>',edit:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L6.832 19.82a4.5 4.5 0 0 1-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 0 1 1.13-1.897L16.863 4.487Z"/></svg>',trash:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"/></svg>',switchClass:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M7.5 21 3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5"/></svg>',key:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25a3 3 0 0 1 3 3m3 0a6 6 0 0 1-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1 1 21.75 8.25Z"/></svg>'};let D=null;const Q=new Set;function P(){return{step:1,fileName:"",sheetCount:1,rawRows:[],headers:[],hasHeaderRow:!0,targetClass:"",updateExisting:!0,sendLoginReminder:!1,columnMap:{},resolvedRows:[],skippedRows:{}}}function Y(){return{view:"main",tab:"students",selectedClass:"ALL",search:"",page:1,selectedIds:[],openMenuStudentId:null,pendingCodeClass:"",importState:P()}}function H(e){(!e.appState.accountsStudio||typeof e.appState.accountsStudio!="object")&&(e.appState.accountsStudio=Y());const a=e.appState.accountsStudio;return["main","import"].includes(a.view)||(a.view="main"),["students","pending","classes"].includes(a.tab)||(a.tab="students"),Array.isArray(a.selectedIds)||(a.selectedIds=[]),(!a.importState||typeof a.importState!="object")&&(a.importState=P()),(!a.importState.skippedRows||typeof a.importState.skippedRows!="object")&&(a.importState.skippedRows={}),(!a.importState.columnMap||typeof a.importState.columnMap!="object")&&(a.importState.columnMap={}),a}function h(e,a){return e&&typeof e.escapeHtml=="function"?e.escapeHtml(a):String(a??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function U(e){return String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d").replace(/Đ/g,"D").toLowerCase().trim()}function F(e){return String(e||"").trim().toLowerCase()}function ee(e){const a=F(e);return!a||a.length>254?!1:/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(a)}function ae(e=new Date){const a=e instanceof Date?e:new Date(e);if(Number.isNaN(a.getTime()))return"";const t=s=>String(s).padStart(2,"0");return`${t(a.getDate())}/${t(a.getMonth()+1)}/${a.getFullYear()} ${t(a.getHours())}:${t(a.getMinutes())}`}function be(e,a){let t=Number(e||0);if(!t&&a){const c=String(a).match(/(\d{1,2})\/(\d{1,2})\/(\d{4})(?:\s+(\d{1,2}):(\d{2}))?/);if(c)t=new Date(Number(c[3]),Number(c[2])-1,Number(c[1]),Number(c[4]||0),Number(c[5]||0)).getTime();else{const p=Date.parse(a);Number.isNaN(p)||(t=p)}}if(!t)return"V\u1EEBa xong";const s=Math.max(0,Date.now()-t),d=Math.floor(s/6e4);if(d<1)return"V\u1EEBa xong";if(d<60)return`${d} ph\xFAt tr\u01B0\u1EDBc`;const o=Math.floor(d/60);if(o<24)return`${o} gi\u1EDD tr\u01B0\u1EDBc`;const n=Math.floor(o/24);return n===1?"H\xF4m qua":`${n} ng\xE0y tr\u01B0\u1EDBc`}function x(e){const a=String(e||"").trim().split(/\s+/).filter(Boolean);if(!a.length)return"HS";if(a.length===1)return a[0].slice(0,2).toUpperCase();const t=a[a.length-1],s=a[0];return`${t[0]||""}${s[0]||""}`.toUpperCase()}function Z(e){const a=String(e||"hs");let t=0;for(let s=0;s<a.length;s+=1)t=t*31+a.charCodeAt(s)>>>0;return`is-tone-${t%8}`}function I(e){const a=new Set,t=[],s=n=>{const c=String(n||"").trim();if(!c)return;const p=c.toUpperCase();a.has(p)||(a.add(p),t.push(c))},d=Array.isArray(e?.classInfo?.classes)?e.classInfo.classes:[],o=Array.isArray(e?.classes)?e.classes:[];return d.forEach(s),o.forEach(s),(Array.isArray(e?.students)?e.students:[]).forEach(n=>s(n?.className)),(Array.isArray(e?.joinRequests)?e.joinRequests:[]).forEach(n=>s(n?.className)),e?.classJoinCodes&&typeof e.classJoinCodes=="object"&&Object.keys(e.classJoinCodes).forEach(s),t}function q(e,a){const t=String(a||"").trim();return!t||!e?"":((!e.classInfo||typeof e.classInfo!="object")&&(e.classInfo={classes:[]}),Array.isArray(e.classInfo.classes)||(e.classInfo.classes=[]),e.classInfo.classes.some(d=>String(d||"").trim().toUpperCase()===t.toUpperCase())||e.classInfo.classes.push(t),Array.isArray(e.classes)&&(e.classes.some(o=>String(o||"").trim().toUpperCase()===t.toUpperCase())||e.classes.push(t)),t)}function G(e){return e?e.status==="pending"?"pending":e.status==="active"||e.lastLoginAt||e.claimedBy&&e.claimedBy.claimedAt?"active":"never":"never"}function N(e){return F(e?.email||e?.claimedBy?.socialId||"")}function O(e){return(Array.isArray(e?.joinRequests)?e.joinRequests:[]).filter(t=>t&&t.status!=="approved"&&t.status!=="rejected")}function L(e,a){if(!e?.classJoinCodes||typeof e.classJoinCodes!="object"||!a)return null;if(e.classJoinCodes[a])return e.classJoinCodes[a];const t=String(a).trim().toUpperCase(),s=Object.keys(e.classJoinCodes).find(d=>String(d).trim().toUpperCase()===t);return s?e.classJoinCodes[s]:null}function te(){return`stu-${Date.now()}-${Math.random().toString(36).slice(2,6)}`}function ne(e){const a=new Set((Array.isArray(e)?e:[]).map(s=>String(s?.code||"").trim().toUpperCase()));let t=(Array.isArray(e)?e.length:0)+1;for(;t<1e5;){const s=`HS${String(t).padStart(4,"0")}`;if(!a.has(s))return s;t+=1}return`HS${Date.now().toString().slice(-5)}`}function se(e){const a=new Set((Array.isArray(e)?e:[]).map(s=>String(s?.sbd||"").trim()));let t=(Array.isArray(e)?e.length:0)+1;for(;t<1e5;){const s=String(t).padStart(8,"0");if(!a.has(s))return s;t+=1}return String(Date.now()).slice(-8)}async function W(e){if(e&&typeof e.loadState=="function")return e.loadState();if(e&&typeof e.apiFetch=="function"){const a=await e.apiFetch("/api/state");if(a&&a.exists&&a.state)return e.appState.data=a.state,!0}return!1}async function ye(e){const a=String(e||"");if(!a)return!1;try{if(navigator.clipboard&&typeof navigator.clipboard.writeText=="function")return await navigator.clipboard.writeText(a),!0}catch{}try{const t=document.createElement("textarea");t.value=a,t.style.position="fixed",t.style.opacity="0",document.body.appendChild(t),t.focus(),t.select();const s=document.execCommand("copy");return document.body.removeChild(t),!!s}catch{return!1}}function J(e){let a=Number(e)||0,t="";for(;a>=0;)t=String.fromCharCode(a%26+65)+t,a=Math.floor(a/26)-1;return t}function we(e){const a=String(e||"").toUpperCase().replace(/[^A-Z]/g,"");let t=0;for(let s=0;s<a.length;s+=1)t=t*26+(a.charCodeAt(s)-64);return Math.max(0,t-1)}function ce(e){return String(e??"").replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g,"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&apos;")}function Ce(e){const a=Number(e);if(!Number.isFinite(a)||a<1e4||a>9e4)return String(e);const t=Date.UTC(1899,11,30)+Math.round(a)*864e5,s=new Date(t);return Number.isNaN(s.getTime())?String(e):`${s.getUTCDate()}/${s.getUTCMonth()+1}/${s.getUTCFullYear()}`}function Se(e){const a=String(e||"").replace(/^\uFEFF/,""),t=a.split(/\r?\n/).find(i=>i.trim().length>0)||"",s=i=>{let r=!1,f=0;for(let y=0;y<t.length;y+=1){const v=t[y];v==='"'?r=!r:!r&&v===i&&(f+=1)}return f},d=s("	"),o=s(";"),n=s(",");let c=",";d>n&&d>=o?c="	":o>n&&(c=";");const p=[];let l=[],m="",u=!1;for(let i=0;i<a.length;i+=1){const r=a[i];u?r==='"'?a[i+1]==='"'?(m+='"',i+=1):u=!1:m+=r:r==='"'?u=!0:r===c?(l.push(m.trim()),m=""):r==="\r"?(a[i+1]===`
`&&(i+=1),l.push(m.trim()),p.push(l),l=[],m=""):r===`
`?(l.push(m.trim()),p.push(l),l=[],m=""):m+=r}(m.length>0||l.length>0)&&(l.push(m.trim()),p.push(l));const g=p.filter(i=>i.some(r=>String(r||"").trim()!=="")),b=g.reduce((i,r)=>Math.max(i,r.length),0);return g.map(i=>{const r=i.slice();for(;r.length<b;)r.push("");return r})}function $e(e){const a=new Set;if(!e)return a;try{const s=new DOMParser().parseFromString(e,"application/xml"),d=new Set,o=s.getElementsByTagName("numFmt");for(let p=0;p<o.length;p+=1){const l=Number(o[p].getAttribute("numFmtId")||0),m=String(o[p].getAttribute("formatCode")||"").toLowerCase();/[dmy]/.test(m)&&!/[#0]\.[0#]/.test(m)&&d.add(l)}const n=new Set([14,15,16,17,18,19,20,21,22,27,30,36,45,46,47,50,57]),c=s.getElementsByTagName("cellXfs")[0];if(c){const p=c.getElementsByTagName("xf");for(let l=0;l<p.length;l+=1){const m=Number(p[l].getAttribute("numFmtId")||0);(n.has(m)||d.has(m))&&a.add(l)}}}catch{}return a}async function ke(e){if(!j.JSZip)throw new Error("Kh\xF4ng t\xECm th\u1EA5y th\u01B0 vi\u1EC7n \u0111\u1ECDc Excel (JSZip). Vui l\xF2ng t\u1EA3i l\u1EA1i trang ho\u1EB7c d\xF9ng file CSV.");const a=await j.JSZip.loadAsync(e),t=Object.keys(a.files).filter(i=>/^xl\/worksheets\/sheet\d+\.xml$/i.test(i)).sort((i,r)=>{const f=Number((i.match(/sheet(\d+)/i)||[])[1]||0),y=Number((r.match(/sheet(\d+)/i)||[])[1]||0);return f-y});if(!t.length)throw new Error("File Excel kh\xF4ng c\xF3 trang t\xEDnh h\u1EE3p l\u1EC7.");const s=new DOMParser,d=[],o=a.file("xl/sharedStrings.xml")||a.file(Object.keys(a.files).find(i=>i.toLowerCase()==="xl/sharedstrings.xml")||"");if(o){const i=await o.async("text"),f=s.parseFromString(i,"application/xml").getElementsByTagName("si");for(let y=0;y<f.length;y+=1){const v=f[y].getElementsByTagName("t");let w="";for(let S=0;S<v.length;S+=1)w+=v[S].textContent||"";d.push(w)}}let n=new Set;const c=a.file("xl/styles.xml")||a.file(Object.keys(a.files).find(i=>i.toLowerCase()==="xl/styles.xml")||"");if(c){const i=await c.async("text");n=$e(i)}const p=await a.file(t[0]).async("text"),m=s.parseFromString(p,"application/xml").getElementsByTagName("row"),u=[];let g=0;for(let i=0;i<m.length;i+=1){const r=m[i].getElementsByTagName("c"),f=[];let y=0;for(let v=0;v<r.length;v+=1){const w=r[v],$=(w.getAttribute("r")||"").match(/^([A-Z]+)/i),T=$?we($[1]):y;y=T+1;const M=w.getAttribute("t")||"",ve=w.getAttribute("s");let R="";if(M==="s"){const k=w.getElementsByTagName("v")[0],A=k?Number(k.textContent):-1;R=A>=0&&A<d.length?d[A]:""}else if(M==="inlineStr"){const k=w.getElementsByTagName("t");for(let A=0;A<k.length;A+=1)R+=k[A].textContent||""}else if(M==="b"){const k=w.getElementsByTagName("v")[0];R=k&&k.textContent==="1"?"TRUE":"FALSE"}else if(M==="str"||M==="e"){const k=w.getElementsByTagName("v")[0];R=k&&k.textContent||""}else{const k=w.getElementsByTagName("v")[0],A=k?(k.textContent||"").trim():"";A&&ve!==null&&n.has(Number(ve))?R=Ce(A):R=A}f[T]=String(R||"").trim(),T+1>g&&(g=T+1)}f.some(v=>v&&String(v).trim()!=="")&&u.push(f)}const b=u.map(i=>{const r=[];for(let f=0;f<g;f+=1)r.push(i[f]!==void 0?String(i[f]):"");return r});return{sheetCount:t.length,rawRows:b}}async function ie(e){if(!e)throw new Error("Ch\u01B0a ch\u1ECDn file.");const a=String(e.name||"danh-sach.xlsx"),t=a.toLowerCase();if(t.endsWith(".csv")||t.endsWith(".tsv")||t.endsWith(".txt")){const s=await e.text(),d=Se(s);if(!d.length)throw new Error("File tr\u1ED1ng, kh\xF4ng c\xF3 d\u1EEF li\u1EC7u h\u1ECDc sinh.");return{fileName:a,sheetCount:1,rawRows:d}}if(t.endsWith(".xlsx")){const s=await e.arrayBuffer(),d=await ke(s);if(!d.rawRows.length)throw new Error("File Excel tr\u1ED1ng, kh\xF4ng c\xF3 d\u1EEF li\u1EC7u h\u1ECDc sinh.");return{fileName:a,sheetCount:d.sheetCount||1,rawRows:d.rawRows}}throw new Error("\u0110\u1ECBnh d\u1EA1ng ch\u01B0a h\u1ED7 tr\u1EE3. Vui l\xF2ng ch\u1ECDn file Excel (.xlsx) ho\u1EB7c CSV (.csv).")}function oe(e,a){const t=URL.createObjectURL(e),s=document.createElement("a");s.href=t,s.download=a,s.style.display="none",document.body.appendChild(s),s.click(),setTimeout(()=>{try{document.body.removeChild(s)}catch{}URL.revokeObjectURL(t)},300)}async function le(e,a,t){const s=ce(String(a||"DanhSach").slice(0,31));if(!j.JSZip){const p="\uFEFF"+t.map(l=>l.map(m=>`"${String(m??"").replace(/"/g,'""')}"`).join(",")).join(`\r
`);oe(new Blob([p],{type:"text/csv;charset=utf-8"}),e.replace(/\.xlsx$/i,".csv"));return}const d=t.map((p,l)=>{const m=l+1,u=l===0?"1":"0",g=p.map((b,i)=>`<c r="${`${J(i)}${m}`}" t="inlineStr" s="${u}"><is><t xml:space="preserve">${ce(b)}</t></is></c>`).join("");return`<row r="${m}">${g}</row>`}).join(""),o=(t[0]||[]).map((p,l)=>{const m=t.reduce((g,b)=>Math.max(g,String(b[l]??"").length),10),u=Math.min(38,Math.max(12,m+4));return`<col min="${l+1}" max="${l+1}" width="${u}" customWidth="1"/>`}).join(""),n=new j.JSZip;n.file("[Content_Types].xml",`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>
  <Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>
  <Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>
</Types>`),n.file("_rels/.rels",`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>
</Relationships>`),n.file("xl/workbook.xml",`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <sheets>
    <sheet name="${s}" sheetId="1" r:id="rId1"/>
  </sheets>
</workbook>`),n.file("xl/_rels/workbook.xml.rels",`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
</Relationships>`),n.file("xl/styles.xml",`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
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
</styleSheet>`),n.file("xl/worksheets/sheet1.xml",`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  <cols>${o}</cols>
  <sheetData>${d}</sheetData>
</worksheet>`);const c=await n.generateAsync({type:"blob",mimeType:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"});oe(c,e)}async function de(){await le("Mau-Danh-Sach-Hoc-Sinh.xlsx","DanhSachHocSinh",[["H\u1ECD v\xE0 t\xEAn","Email Google","Ng\xE0y sinh","Gi\u1EDBi t\xEDnh","S\u1ED1 b\xE1o danh","L\u1EDBp"],["Nguy\u1EC5n Minh An","minhan.2009@gmail.com","16/06/2009","Nam","00000001","12A1"],["Tr\u1EA7n Gia B\u1EA3o","giabao0309@gmail.com","01/12/2009","Nam","00000002","12A1"],["L\xEA Ng\u1ECDc Ch\xE2u","ngocchau.le@gmail.com","17/11/2009","N\u1EEF","00000003","12A1"]])}async function re(e){const a=[["D\xF2ng","H\u1ECD v\xE0 t\xEAn","Email","L\xFD do l\u1ED7i"]];(Array.isArray(e)?e:[]).forEach(t=>{a.push([String(t?.rowNum??""),String(t?.name??""),String(t?.email??""),String(t?.errorText??"")])}),await le("Danh-Sach-Loi-Nhap-Excel.xlsx","DanhSachLoi",a)}function pe(e){const a=U(e).replace(/[()_\-./]+/g," ").replace(/\s+/g," ").trim();return a?/\b(phone|sdt|so dien thoai|dien thoai|tel|telephone|mobile|cell|zalo)\b/.test(a)||/\b(mat khau|password|pass|pwd|mk|passcode)\b/.test(a)||a==="dt"||a==="sdt":!1}function Ee(e){const a=U(e).replace(/[()_\-./]+/g," ").replace(/\s+/g," ").trim();return a?/\b(stt|so thu tu|no|index|username|user name|tai khoan|ten dang nhap|login)\b/.test(a)||a==="#":!1}function Te(e){const a={},t=new Set,s=(d,o)=>t.has(o)?!1:(t.add(o),a[String(d)]=o,!0);return e.forEach((d,o)=>{const n=U(d).replace(/[()_\-./]+/g," ").replace(/\s+/g," ").trim();if(!n||pe(d)||Ee(d)){a[String(o)]="ignore";return}/\b(email|gmail|e mail|mail)\b/.test(n)?s(o,"email")||(a[String(o)]="ignore"):/\b(ho va ten|ho ten|full name|fullname|ten hoc sinh|hoc sinh|name|ten)\b/.test(n)?s(o,"name")||(a[String(o)]="ignore"):/\b(ngay sinh|sinh nhat|nam sinh|dob|birth|birthday|date of birth)\b/.test(n)?s(o,"dob")||(a[String(o)]="ignore"):n==="gt"||/\b(gioi tinh|gender|sex)\b/.test(n)?s(o,"gender")||(a[String(o)]="ignore"):/\b(so bao danh|sbd|ma hs|ma hoc sinh|student id|student code|code|id)\b/.test(n)?s(o,"sbd")||(a[String(o)]="ignore"):/\b(lop|lop hoc|ten lop|class|classname|grade)\b/.test(n)&&s(o,"className")||(a[String(o)]="ignore")}),a}function V(e){const a=Array.isArray(e?.rawRows)?e.rawRows:[];return a.length?e.hasHeaderRow?a.slice(1):a:[]}function _(e,a=!1){const t=Array.isArray(e.rawRows)?e.rawRows:[];if(!t.length){e.headers=[],e.columnMap={};return}const s=t.reduce((d,o)=>Math.max(d,o.length),0);e.hasHeaderRow?e.headers=Array.from({length:s},(d,o)=>String(t[0][o]||"").trim()||`C\u1ED9t ${J(o)}`):e.headers=Array.from({length:s},(d,o)=>`C\u1ED9t ${J(o)}`),(a||Object.keys(e.columnMap||{}).length!==s)&&(e.columnMap=Te(e.headers))}function E(e,a){const t=Object.keys(e||{});for(let s=0;s<t.length;s+=1)if(e[t[s]]===a)return Number(t[s]);return-1}function Ae(e){const a=V(e),t=E(e.columnMap,"name"),s=E(e.columnMap,"email"),d=E(e.columnMap,"dob"),o=E(e.columnMap,"gender"),n=E(e.columnMap,"sbd"),c=E(e.columnMap,"className"),p=e.hasHeaderRow?2:1;e.skippedRows={},e.resolvedRows=a.map((l,m)=>({rowNum:p+m,rawIndex:m,name:t>=0?String(l[t]||"").trim():"",email:s>=0?String(l[s]||"").trim():"",dob:d>=0?String(l[d]||"").trim():"",gender:o>=0?String(l[o]||"").trim():"",sbd:n>=0?String(l[n]||"").trim():"",className:c>=0?String(l[c]||"").trim():""}))}function z(e){const t=H(e).importState,s=new Set((Array.isArray(e.appState.data?.students)?e.appState.data.students:[]).map(l=>N(l)).filter(Boolean)),d=new Map,o=[],n=[],c=[];let p=0;return(t.resolvedRows||[]).forEach(l=>{if(t.skippedRows&&t.skippedRows[l.rowNum]){p+=1;return}const m=String(l.name||"").trim(),u=String(l.email||"").trim(),g=F(u);let b="",i="",r="email";if(!m)b="err",i="Thi\u1EBFu h\u1ECD v\xE0 t\xEAn",r="name";else if(!g)b="err",i="Email tr\u1ED1ng",r="email";else if(!ee(g))b="warn",i=g.includes("@")?"Email kh\xF4ng \u0111\xFAng \u0111\u1ECBnh d\u1EA1ng":"Email kh\xF4ng \u0111\xFAng \u0111\u1ECBnh d\u1EA1ng (thi\u1EBFu @)",r="email";else if(d.has(g))b="err",i=`Email tr\xF9ng v\u1EDBi d\xF2ng ${d.get(g)}`,r="email";else{d.set(g,l.rowNum);const f=s.has(g);f&&!t.updateExisting?(b="warn",i="Email \u0111\xE3 c\xF3 trong h\u1EC7 th\u1ED1ng",r="email"):f?n.push({...l,name:m,email:g,isExisting:!0}):o.push({...l,name:m,email:g,isExisting:!1})}b&&c.push({...l,name:m,email:u,errorType:b,errorText:i,editField:r})}),{totalRows:(t.resolvedRows||[]).length,activeRows:(t.resolvedRows||[]).length-p,skippedCount:p,validNewRows:o,validUpdateRows:n,validRows:[...o,...n],issueRows:c}}function Ie(e,a,t,s,d){let o="H\u1ECDc sinh \u0111\u0103ng nh\u1EADp b\u1EB1ng Google. Th\xEAm email \u0111\u1EC3 cho ph\xE9p v\xE0o l\u1EDBp.",n=`
      <button type="button" id="btn-acc-open-import" class="accadmin-btn-outline">
        ${C.excel}
        <span>Nh\u1EADp t\u1EEB Excel</span>
      </button>
      <button type="button" id="btn-acc-add-student" class="accadmin-btn-primary">
        ${C.plus}
        <span>Th\xEAm h\u1ECDc sinh</span>
      </button>
    `;if(a.tab==="pending"){o="Duy\u1EC7t h\u1ECDc sinh xin v\xE0o l\u1EDBp b\u1EB1ng m\xE3 tham gia.";const c=d.length;n=`
        <button type="button" id="btn-acc-approve-all" class="accadmin-btn-primary" ${c===0?"disabled":""}>
          <span>Duy\u1EC7t t\u1EA5t c\u1EA3 (${c})</span>
        </button>
      `}else a.tab==="classes"&&(o="Qu\u1EA3n l\xFD danh s\xE1ch l\u1EDBp h\u1ECDc v\xE0 m\xE3 tham gia c\u1EE7a t\u1EEBng l\u1EDBp.",n=`
        <button type="button" id="btn-acc-add-class" class="accadmin-btn-primary">
          ${C.plus}
          <span>Th\xEAm l\u1EDBp m\u1EDBi</span>
        </button>
      `);return`
      <div class="accadmin-header">
        <div class="accadmin-header-copy mob-hide">
          <h2 class="accadmin-title">Qu\u1EA3n l\xFD t\xE0i kho\u1EA3n</h2>
          <p class="accadmin-subtitle">${h(e,o)}</p>
        </div>
        <div class="accadmin-header-actions">${n}</div>
      </div>

      <div class="accadmin-tabs mob-chip-rail" role="tablist" aria-label="Ph\xE2n m\u1EE5c qu\u1EA3n l\xFD t\xE0i kho\u1EA3n">
        <button type="button" role="tab" aria-selected="${a.tab==="students"}" data-acc-tab="students" class="accadmin-tab ${a.tab==="students"?"is-active":""}">
          ${C.users}
          <span>H\u1ECDc sinh</span>
          <span class="accadmin-tab-badge">${s.length}</span>
        </button>
        <button type="button" role="tab" aria-selected="${a.tab==="pending"}" data-acc-tab="pending" class="accadmin-tab ${a.tab==="pending"?"is-active":""}">
          ${C.hourglass}
          <span>Ch\u1EDD duy\u1EC7t</span>
          <span class="accadmin-tab-badge">${d.length}</span>
        </button>
        <button type="button" role="tab" aria-selected="${a.tab==="classes"}" data-acc-tab="classes" class="accadmin-tab ${a.tab==="classes"?"is-active":""}">
          ${C.folder}
          <span>L\u1EDBp</span>
          <span class="accadmin-tab-badge">${t.length}</span>
        </button>
      </div>
    `}function X(e,a){const t=e.appState.data||{},s=Array.isArray(t.students)?t.students:[],d=O(t),o=I(t);a.selectedClass&&a.selectedClass!=="ALL"&&!o.some(v=>v.toUpperCase()===String(a.selectedClass).toUpperCase())&&(a.selectedClass="ALL");const n=a.selectedClass==="ALL"?s:s.filter(v=>String(v?.className||"").trim().toUpperCase()===String(a.selectedClass).toUpperCase()),c=a.selectedClass==="ALL"?d:d.filter(v=>String(v?.className||"").trim().toUpperCase()===String(a.selectedClass).toUpperCase());let p=0,l=0,m=0;const u=[];n.forEach(v=>{const w=G(v);if(w==="active")p+=1;else if(w==="pending")m+=1;else{l+=1;const S=N(v);S&&u.push(S)}});const g=m+c.length,b=U(a.search),i=b?n.filter(v=>U(`${v?.name||""} ${N(v)} ${v?.sbd||""} ${v?.code||""} ${v?.className||""}`).includes(b)):n,r=Math.max(1,Math.ceil(i.length/8));a.page>r&&(a.page=r),a.page<1&&(a.page=1);const f=(a.page-1)*8,y=i.slice(f,f+8);return{allStudents:s,classes:o,pendingRequests:d,inScopeStudents:n,activeCount:p,neverCount:l,neverEmails:u,totalPendingInScope:g,filteredStudents:i,pageStudents:y,totalPages:r,startIdx:f}}function me(e){return e==="active"?'<span class="accadmin-st-pill is-active">\u0110\xE3 v\xE0o l\u1EDBp</span>':e==="pending"?'<span class="accadmin-st-pill is-pending">Ch\u1EDD duy\u1EC7t</span>':'<span class="accadmin-st-pill is-never">Ch\u01B0a \u0111\u0103ng nh\u1EADp</span>'}function ue(e,a,t){const{filteredStudents:s,pageStudents:d,totalPages:o,startIdx:n}=t,c=new Set(a.selectedIds||[]),p=d.length>0&&d.every(i=>c.has(i.id)),l=c.size>0?`
        <div class="accadmin-bulk-bar">
          <div>\u0110\xE3 ch\u1ECDn <strong>${c.size}</strong> h\u1ECDc sinh</div>
          <div class="accadmin-bulk-actions">
            <button type="button" id="btn-acc-bulk-move" class="accadmin-btn-outline accadmin-btn-sm">
              ${C.switchClass}
              <span>\u0110\u1ED5i l\u1EDBp</span>
            </button>
            <button type="button" id="btn-acc-bulk-delete" class="accadmin-btn-danger accadmin-btn-sm">
              ${C.trash}
              <span>X\xF3a \u0111\xE3 ch\u1ECDn</span>
            </button>
            <button type="button" id="btn-acc-bulk-clear" class="accadmin-btn-ghost accadmin-btn-sm">B\u1ECF ch\u1ECDn</button>
          </div>
        </div>
      `:"";if(!s.length){const i=a.search?`Kh\xF4ng t\xECm th\u1EA5y h\u1ECDc sinh n\xE0o kh\u1EDBp v\u1EDBi "${h(e,a.search)}".`:a.selectedClass!=="ALL"?`L\u1EDBp ${h(e,a.selectedClass)} ch\u01B0a c\xF3 h\u1ECDc sinh n\xE0o. B\u1EA5m "+ Th\xEAm h\u1ECDc sinh" ho\u1EB7c "Nh\u1EADp t\u1EEB Excel" \u0111\u1EC3 th\xEAm.`:'Ch\u01B0a c\xF3 h\u1ECDc sinh n\xE0o trong h\u1EC7 th\u1ED1ng. B\u1EA5m "+ Th\xEAm h\u1ECDc sinh" ho\u1EB7c "Nh\u1EADp t\u1EEB Excel" \u0111\u1EC3 b\u1EAFt \u0111\u1EA7u.';return`
        ${l}
        <div class="accadmin-empty">
          <p>${i}</p>
        </div>
      `}const m=d.map((i,r)=>{const f=n+r+1,y=N(i),v=String(i.sbd||i.code||"\u2014"),w=G(i),S=c.has(i.id),$=x(i.name),T=Z(i.name||y||i.id),M=a.openMenuStudentId===i.id;return`
          <tr data-student-row="${h(e,i.id)}">
            <td>
              <input type="checkbox" class="accadmin-check" data-acc-select-id="${h(e,i.id)}" ${S?"checked":""} aria-label="Ch\u1ECDn ${h(e,i.name)}" />
            </td>
            <td>${f}</td>
            <td>
              <div class="accadmin-student-cell">
                <span class="accadmin-avatar ${T}">${h(e,$)}</span>
                <span class="accadmin-student-name">${h(e,i.name||"Ch\u01B0a c\xF3 t\xEAn")}</span>
              </div>
            </td>
            <td>
              <span class="accadmin-student-email">${y?h(e,y):"Ch\u01B0a c\xF3 email"}</span>
            </td>
            <td><span class="accadmin-sbd">${h(e,v)}</span></td>
            <td>
              <span class="accadmin-cls-pill">${h(e,i.className||"Ch\u01B0a x\u1EBFp l\u1EDBp")}</span>
            </td>
            <td>${me(w)}</td>
            <td style="text-align:right;">
              <div class="accadmin-menu-wrap">
                <button type="button" class="accadmin-menu-btn" data-acc-menu-toggle="${h(e,i.id)}" aria-label="T\xE1c v\u1EE5 cho ${h(e,i.name)}" aria-expanded="${M}">
                  ${C.more}
                </button>
                ${M?`
                  <div class="accadmin-menu-pop" role="menu">
                    <button type="button" class="accadmin-menu-item" data-acc-edit-id="${h(e,i.id)}">
                      ${C.edit}
                      <span>Ch\u1EC9nh s\u1EEDa</span>
                    </button>
                    <button type="button" class="accadmin-menu-item" data-acc-move-id="${h(e,i.id)}">
                      ${C.switchClass}
                      <span>\u0110\u1ED5i l\u1EDBp</span>
                    </button>
                    <button type="button" class="accadmin-menu-item is-danger" data-acc-delete-id="${h(e,i.id)}">
                      ${C.trash}
                      <span>X\xF3a h\u1ECDc sinh</span>
                    </button>
                  </div>
                `:""}
              </div>
            </td>
          </tr>
        `}).join(""),u=d.map((i,r)=>{const f=n+r+1,y=N(i),v=String(i.sbd||i.code||"\u2014"),w=G(i),S=c.has(i.id),$=x(i.name),T=Z(i.name||y||i.id);return`
          <div class="accadmin-mobile-card" data-student-card="${h(e,i.id)}">
            <div class="accadmin-mcard-row1">
              <input type="checkbox" class="accadmin-check" data-acc-select-id="${h(e,i.id)}" ${S?"checked":""} aria-label="Ch\u1ECDn ${h(e,i.name)}" />
              <span class="accadmin-avatar ${T}">${h(e,$)}</span>
              <span class="accadmin-student-name" style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${h(e,i.name||"Ch\u01B0a c\xF3 t\xEAn")}</span>
              <span class="accadmin-cls-pill">${h(e,i.className||"Ch\u01B0a x\u1EBFp l\u1EDBp")}</span>
              ${me(w)}
            </div>
            <div class="accadmin-mcard-row2">
              <div class="accadmin-mcard-sub" style="min-width:0;flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">#${f} \xB7 ${h(e,v)}${y?` \xB7 ${h(e,y)}`:""}</div>
              <div class="accadmin-mcard-actions">
                <button type="button" class="accadmin-btn-outline accadmin-btn-sm" data-acc-edit-id="${h(e,i.id)}">S\u1EEDa</button>
                <button type="button" class="accadmin-btn-outline accadmin-btn-sm" data-acc-move-id="${h(e,i.id)}">L\u1EDBp</button>
                <button type="button" class="accadmin-btn-danger accadmin-btn-sm" data-acc-delete-id="${h(e,i.id)}">X\xF3a</button>
              </div>
            </div>
          </div>
        `}).join(""),g=[];for(let i=1;i<=o;i+=1)o<=7||i===1||i===o||Math.abs(i-a.page)<=1?g.push(`<button type="button" class="accadmin-page-btn ${i===a.page?"is-active":""}" data-acc-page="${i}" aria-label="Trang ${i}">${i}</button>`):g[g.length-1]!=='<span style="padding:0 4px;">\u2026</span>'&&g.push('<span style="padding:0 4px;">\u2026</span>');const b=a.page===1?`Hi\u1EC3n th\u1ECB ${d.length} / ${s.length} h\u1ECDc sinh`:`Hi\u1EC3n th\u1ECB ${n+1}\u2013${n+d.length} / ${s.length} h\u1ECDc sinh`;return`
      ${l}
      <div class="accadmin-table-wrap">
        <table class="accadmin-table">
          <thead>
            <tr>
              <th style="width:36px;">
                <input type="checkbox" id="acc-select-all-page" class="accadmin-check" ${p?"checked":""} aria-label="Ch\u1ECDn t\u1EA5t c\u1EA3 trang n\xE0y" />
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
          <tbody>${m}</tbody>
        </table>
      </div>

      <div class="accadmin-mobile-cards">${u}</div>

      <div class="accadmin-pager">
        <div>${b}</div>
        <div class="accadmin-page-btns">${g.join("")}</div>
      </div>
    `}function Ne(e,a){const t=X(e,a),{allStudents:s,classes:d,inScopeStudents:o,activeCount:n,neverCount:c,totalPendingInScope:p}=t,l=a.selectedClass&&a.selectedClass!=="ALL"?`T\u1ED5ng h\u1ECDc sinh l\u1EDBp ${a.selectedClass}`:"T\u1ED5ng h\u1ECDc sinh",m={};s.forEach(b=>{const i=String(b?.className||"").trim().toUpperCase();i&&(m[i]=(m[i]||0)+1)});const u=[...d.map(b=>{const i=m[b.toUpperCase()]||0;return`
          <button type="button" class="accadmin-class-pill ${a.selectedClass!=="ALL"&&String(a.selectedClass).toUpperCase()===b.toUpperCase()?"is-active":""}" data-acc-class-filter="${h(e,b)}">
            ${h(e,b)} \xB7 ${i}
          </button>
        `}),`
        <button type="button" class="accadmin-class-pill ${a.selectedClass==="ALL"?"is-active":""}" data-acc-class-filter="ALL">
          T\u1EA5t c\u1EA3${d.length>0?` \xB7 ${s.length}`:""}
        </button>
      `].join(""),g=c>0?`
        <div class="accadmin-remind-banner">
          <div class="accadmin-remind-text">
            <span class="mob-hide"><strong>${c} h\u1ECDc sinh ch\u01B0a \u0111\u0103ng nh\u1EADp l\u1EA7n n\xE0o.</strong>
            G\u1EEDi l\u1EDDi nh\u1EAFc cho c\xE1c em \u0111\u1EC3 v\xE0o l\u1EDBp s\u1EDBm.</span>
            <span class="mob-only"><strong>${c} HS</strong> ch\u01B0a v\xE0o l\u1EDBp</span>
          </div>
          <button type="button" id="btn-acc-send-reminder" class="accadmin-btn-amber">
            <span class="mob-hide">G\u1EEDi l\u1EDDi nh\u1EAFc (${c})</span>
            <span class="mob-only">Nh\u1EAFc (${c})</span>
          </button>
        </div>
      `:"";return`
      <div class="accadmin-kpi-grid">
        <div class="accadmin-kpi-card">
          <div class="accadmin-kpi-val">${o.length}</div>
          <div class="accadmin-kpi-label"><span class="mob-hide">${h(e,l)}</span><span class="mob-only">T\u1ED5ng HS</span></div>
        </div>
        <div class="accadmin-kpi-card">
          <div class="accadmin-kpi-val">${n}</div>
          <div class="accadmin-kpi-label"><span class="mob-hide">\u0110\xE3 v\xE0o l\u1EDBp</span><span class="mob-only">\u0110\xE3 v\xE0o</span></div>
        </div>
        <div class="accadmin-kpi-card">
          <div class="accadmin-kpi-val">${c}</div>
          <div class="accadmin-kpi-label"><span class="mob-hide">Ch\u01B0a \u0111\u0103ng nh\u1EADp l\u1EA7n n\xE0o</span><span class="mob-only">Ch\u01B0a v\xE0o</span></div>
        </div>
        <div class="accadmin-kpi-card">
          <div class="accadmin-kpi-val">${p}</div>
          <div class="accadmin-kpi-label"><span class="mob-hide">Ch\u1EDD c\xF4 duy\u1EC7t</span><span class="mob-only">Ch\u1EDD duy\u1EC7t</span></div>
        </div>
      </div>

      <div class="accadmin-table-card">
        <div class="accadmin-toolbar">
          <div class="accadmin-search-wrap">
            <span class="accadmin-search-icon">${C.search}</span>
            <input
              type="text"
              id="acc-search-input"
              class="accadmin-search-input"
              value="${h(e,a.search||"")}"
              placeholder="T\xECm theo t\xEAn ho\u1EB7c email..."
              autocomplete="off"
            />
          </div>
          <div class="accadmin-class-pills mob-chip-rail">${u}</div>
        </div>

        ${g}

        <div id="acc-students-list-zone">
          ${ue(e,a,t)}
        </div>
      </div>
    `}function Be(e){const a=String(e||"").trim().toUpperCase();let t="",s="";if(a.includes("-")){const n=a.split("-");t=(n[0]||"").slice(0,4),s=(n.slice(1).join("")||"").slice(0,6)}else t=a.slice(0,4),s=a.slice(4,10);const d=t.padEnd(4,"\xB7").split(""),o=s.padEnd(6,"\xB7").split("");return`
      <div class="accadmin-code-digits" aria-label="M\xE3 tham gia ${a}">
        ${d.map(n=>`<span class="accadmin-code-box">${n}</span>`).join("")}
        <span class="accadmin-code-dash" aria-hidden="true">-</span>
        ${o.map(n=>`<span class="accadmin-code-box">${n}</span>`).join("")}
      </div>
    `}function Me(e,a){const t=e.appState.data||{},s=I(t),d=O(t);let o=a.pendingCodeClass;(!o||!s.some(u=>u.toUpperCase()===String(o).toUpperCase()))&&(a.selectedClass&&a.selectedClass!=="ALL"?o=a.selectedClass:o=s[0]||"",a.pendingCodeClass=o);const n=o?L(t,o):null;let c="\u0110ang kh\u1EDFi t\u1EA1o m\xE3 tham gia...";if(n){const u=Number(n.usedCount||0),g=Number(n.maxUses||45);let b="Kh\xF4ng gi\u1EDBi h\u1EA1n ng\xE0y";if(n.expiresAt){const i=typeof n.expiresAt=="number"?n.expiresAt:Date.parse(n.expiresAt);if(!Number.isNaN(i)){const r=Math.ceil((i-Date.now())/864e5);b=r>0?`H\u1EBFt h\u1EA1n sau ${r} ng\xE0y`:"\u0110\xE3 h\u1EBFt h\u1EA1n"}}c=n.active===!1?`\u0110ang t\u1EA1m t\u1EAFt \xB7 \u0111\xE3 d\xF9ng ${u}/${g} l\u01B0\u1EE3t`:`${b} \xB7 \u0111\xE3 d\xF9ng ${u}/${g} l\u01B0\u1EE3t`}const p=d.length?d.map(u=>{const g=String(u.name||u.email||"H\u1ECDc sinh").trim(),b=x(g),i=Z(g||u.id),r=be(u.createdAtMs,u.createdAt),f=String(u.googleDisplayName||"").trim(),y=f&&f.toLowerCase()!==g.toLowerCase(),v=u.avatarUrl?`<img src="${h(e,u.avatarUrl)}" alt="${h(e,g)}" class="accadmin-pending-avatar-img" referrerpolicy="no-referrer" />`:`<span class="accadmin-avatar is-lg ${i}">${h(e,b)}</span>`;return`
              <div class="accadmin-pending-card" data-pending-id="${h(e,u.id)}">
                <div class="accadmin-pending-card-top">
                  <div class="accadmin-pending-info">
                    ${v}
                    <div class="accadmin-pending-meta">
                      <div class="accadmin-pending-name-row">
                        <span class="accadmin-student-name">${h(e,g)}</span>
                        ${u.className?`<span class="accadmin-class-pill">L\u1EDBp ${h(e,u.className)}</span>`:""}
                      </div>
                      <div class="accadmin-pending-sub">
                        <span>${h(e,u.email||"")}</span>
                        ${y?`<span class="accadmin-pending-gnick">\xB7 T\xEAn Google: ${h(e,f)}</span>`:""}
                      </div>
                      <div class="accadmin-pending-card-tags">
                        ${u.joinCode?`<span class="accadmin-pending-code-chip">M\xE3 ${h(e,u.joinCode)}</span>`:""}
                        <span class="accadmin-pending-time">${h(e,r)}</span>
                      </div>
                    </div>
                  </div>
                  <div class="accadmin-pending-actions">
                    <button type="button" class="accadmin-btn-approve" data-acc-approve-id="${h(e,u.id)}">
                      ${C.check}
                      <span>Duy\u1EC7t v\xE0o l\u1EDBp</span>
                    </button>
                    <button type="button" class="accadmin-btn-reject" data-acc-reject-id="${h(e,u.id)}">T\u1EEB ch\u1ED1i</button>
                  </div>
                </div>
              </div>
            `}).join(""):`
        <div class="accadmin-empty">
          <p style="font-weight:700;">Ch\u01B0a c\xF3 y\xEAu c\u1EA7u n\xE0o \u0111ang ch\u1EDD duy\u1EC7t.</p>
          <p class="mob-hide" style="font-size:0.84rem;">Khi h\u1ECDc sinh nh\u1EADp m\xE3 l\u1EDBp v\xE0 h\u1ECD t\xEAn th\u1EADt, y\xEAu c\u1EA7u s\u1EBD hi\u1EC7n r\xF5 t\u1EA1i \u0111\xE2y \u0111\u1EC3 c\xF4 duy\u1EC7t.</p>
        </div>
      `,l=s.length>1?`
        <select id="acc-pending-class-select" class="accadmin-select" style="width:auto;min-width:120px;min-height:36px;padding:4px 12px;" aria-label="Ch\u1ECDn l\u1EDBp cho m\xE3 tham gia">
          ${s.map(u=>`<option value="${h(e,u)}" ${u.toUpperCase()===o.toUpperCase()?"selected":""}>L\u1EDBp ${h(e,u)}</option>`).join("")}
        </select>
      `:"",m=o?`
        ${Be(n?n.code:"")}
        <div class="accadmin-code-actions">
          <button type="button" id="btn-acc-copy-code" class="accadmin-btn-primary" ${n?.code?"":"disabled"}>
            ${C.copy}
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
              <div class="accadmin-toggle-desc">${h(e,c)}</div>
            </div>
            <button
              type="button"
              role="switch"
              id="btn-acc-toggle-code-active"
              aria-checked="${n?n.active!==!1:!0}"
              class="accadmin-switch ${n&&n.active===!1?"":"is-on"}"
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
              aria-checked="${n?n.requireApproval!==!1:!0}"
              class="accadmin-switch ${n&&n.requireApproval===!1?"":"is-on"}"
              aria-label="Y\xEAu c\u1EA7u c\xF4 duy\u1EC7t tr\u01B0\u1EDBc khi v\xE0o l\u1EDBp"
            ></button>
          </div>
        </div>
      `:`
        <div class="accadmin-empty">
          <p style="font-weight:700;">Ch\u01B0a c\xF3 l\u1EDBp h\u1ECDc n\xE0o.</p>
          <p style="font-size:0.84rem;">T\u1EA1o l\u1EDBp \u0111\u1EA7u ti\xEAn \u0111\u1EC3 sinh m\xE3 tham gia l\u1EDBp cho h\u1ECDc sinh.</p>
          <button type="button" id="btn-acc-pending-add-class" class="accadmin-btn-primary accadmin-btn-sm" style="margin-top:6px;">
            ${C.plus}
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
            <span class="accadmin-pending-count-pill">${d.length} ch\u1EDD duy\u1EC7t</span>
          </div>
          <div class="accadmin-pending-list">${p}</div>
          <div class="accadmin-pending-foot mob-hide">
            H\u1ECDc sinh \u0111\u01B0\u1EE3c duy\u1EC7t s\u1EBD t\u1EF1 \u0111\u1ED9ng nh\u1EADn t\xEAn v\xE0 v\xE0o l\u1EDBp ${h(e,o||"h\u1ECDc")} ngay l\u1EA7n \u0111\u0103ng nh\u1EADp ti\u1EBFp theo.
          </div>
        </div>

        <div class="accadmin-card">
          <div class="accadmin-card-head">
            <div>
              <h3 class="accadmin-card-title">M\xE3 tham gia l\u1EDBp ${h(e,o||"")}</h3>
              <p class="accadmin-card-sub mob-hide">G\u1EEDi m\xE3 n\xE0y cho h\u1ECDc sinh ch\u01B0a c\xF3 t\xEAn trong danh s\xE1ch.</p>
            </div>
            ${l}
          </div>
          ${m}
        </div>
      </div>
    `}function Le(e){const a=e.appState.data||{},t=I(a),s=Array.isArray(a.students)?a.students:[],d=O(a);return t.length?`<div class="accadmin-class-grid">${t.map(n=>{const c=n.toUpperCase(),p=s.filter(g=>String(g?.className||"").trim().toUpperCase()===c),l=p.filter(g=>G(g)==="active").length,m=d.filter(g=>String(g?.className||"").trim().toUpperCase()===c).length,u=L(a,n);return`
          <div class="accadmin-class-card">
            <div class="accadmin-class-card-head">
              <div>
                <h3 class="accadmin-class-card-name">L\u1EDBp ${h(e,n)}</h3>
                <div class="accadmin-class-card-stats">
                  <span>${p.length} <span class="mob-hide">h\u1ECDc sinh</span><span class="mob-only">HS</span></span>
                  <span>\xB7</span>
                  <span>${l} <span class="mob-hide">\u0111\xE3 v\xE0o l\u1EDBp</span><span class="mob-only">\u0111\xE3 v\xE0o</span></span>
                </div>
              </div>
              ${m>0?`<span class="accadmin-st-pill is-pending">${m} ch\u1EDD duy\u1EC7t</span>`:`<span class="accadmin-cls-pill">${h(e,n)}</span>`}
            </div>

            <div class="accadmin-class-card-code">
              ${C.key}
              <span>${h(e,u?.code||"Ch\u01B0a t\u1EA1o m\xE3")}</span>
            </div>

            <div class="accadmin-class-card-actions">
              <button type="button" class="accadmin-btn-outline accadmin-btn-sm" data-acc-class-view="${h(e,n)}"><span class="mob-hide">Xem h\u1ECDc sinh</span><span class="mob-only">H\u1ECDc sinh</span></button>
              <button type="button" class="accadmin-btn-outline accadmin-btn-sm" data-acc-class-code="${h(e,n)}"><span class="mob-hide">M\xE3 tham gia</span><span class="mob-only">M\xE3 l\u1EDBp</span></button>
              <button type="button" class="accadmin-btn-outline accadmin-btn-sm" data-acc-class-rename="${h(e,n)}">\u0110\u1ED5i t\xEAn</button>
              <button type="button" class="accadmin-btn-danger accadmin-btn-sm" data-acc-class-delete="${h(e,n)}"><span class="mob-hide">X\xF3a l\u1EDBp</span><span class="mob-only">X\xF3a</span></button>
            </div>
          </div>
        `}).join("")}</div>`:`
        <div class="accadmin-card">
          <div class="accadmin-empty">
            <p style="font-weight:700;">Ch\u01B0a c\xF3 l\u1EDBp h\u1ECDc n\xE0o.</p>
            <p class="mob-hide" style="font-size:0.86rem;">T\u1EA1o l\u1EDBp \u0111\u1EA7u ti\xEAn (v\xED d\u1EE5: 12A1, 12A2, 11B3) \u0111\u1EC3 qu\u1EA3n l\xFD danh s\xE1ch h\u1ECDc sinh v\xE0 m\xE3 tham gia.</p>
            <button type="button" id="btn-acc-empty-add-class" class="accadmin-btn-primary" style="margin-top:8px;">
              ${C.plus}
              <span>Th\xEAm l\u1EDBp m\u1EDBi</span>
            </button>
          </div>
        </div>
      `}function Re(e){const a=(t,s)=>{const d=e>t?"is-done":e===t?"is-active":"",o=e>t?C.check:String(t);return`
        <div class="accadmin-step ${d}">
          <span class="accadmin-step-dot">${o}</span>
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
    `}function He(e,a){const t=a.importState,s=I(e.appState.data||{});!t.targetClass&&s.length&&(t.targetClass=a.selectedClass!=="ALL"?a.selectedClass:s[0]);const d=V(t).length,o=(t.headers||[]).length,n=!!(t.fileName&&t.rawRows&&t.rawRows.length>0),c=n?`
        <div class="accadmin-file-done-card">
          <div class="accadmin-file-meta">
            <div class="accadmin-file-icon">${C.excelBig}</div>
            <div style="min-width:0;">
              <div class="accadmin-file-name">${h(e,t.fileName)}</div>
              <div class="accadmin-file-sub">
                \u0110\xE3 \u0111\u1ECDc xong \xB7 ${d} d\xF2ng \xB7 ${o} c\u1ED9t \xB7 ${t.sheetCount||1} trang t\xEDnh
              </div>
            </div>
          </div>
          <button type="button" id="btn-acc-change-file" class="accadmin-btn-outline accadmin-btn-sm">\u0110\u1ED5i file</button>
        </div>
      `:`
        <div id="acc-excel-dropzone" class="accadmin-dropzone" role="button" tabindex="0">
          <div class="accadmin-dropzone-icon">${C.upload}</div>
          <div class="accadmin-dropzone-title">Ch\u1ECDn ho\u1EB7c k\xE9o th\u1EA3 file Excel (.xlsx, .csv) v\xE0o \u0111\xE2y</div>
          <div class="accadmin-dropzone-sub">H\u1ED7 tr\u1EE3 danh s\xE1ch h\u1ECDc sinh ti\u1EBFng Vi\u1EC7t chu\u1EA9n UTF-8, t\u1EF1 b\u1ECF qua c\u1ED9t S\u0110T & M\u1EADt kh\u1EA9u.</div>
        </div>
      `,p=[...s.map(l=>`
          <button type="button" class="accadmin-class-pill ${String(t.targetClass||"").toUpperCase()===l.toUpperCase()?"is-active":""}" data-acc-imp-class="${h(e,l)}">
            ${h(e,l)}
          </button>
        `),'<button type="button" id="btn-acc-imp-add-class" class="accadmin-class-pill is-dashed">+ L\u1EDBp m\u1EDBi</button>'].join("");return`
      <div class="accadmin-import-grid">
        <div class="accadmin-card">
          <h3 class="accadmin-card-title">File danh s\xE1ch</h3>
          <input type="file" id="acc-excel-file-input" accept=".xlsx,.csv,.tsv" style="display:none;" />
          ${c}

          <div style="display:flex;flex-direction:column;gap:8px;">
            <div class="accadmin-label">N\u1EA1p v\xE0o l\u1EDBp</div>
            <div class="accadmin-class-pills">${p}</div>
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
              ${C.download}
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
          <button type="button" id="btn-acc-imp-to-step2" class="accadmin-btn-primary" ${!n||d===0?"disabled":""}>
            <span>Ti\u1EBFp t\u1EE5c: Gh\xE9p c\u1ED9t</span>
            ${C.chevronRight}
          </button>
        </div>
      </div>
    `}function je(e,a){const t=a.importState;_(t,!1);const s=t.headers||[],o=V(t).slice(0,4);let n=0;const c=[],p=[{value:"ignore",label:"Kh\xF4ng nh\u1EADp"},{value:"name",label:"H\u1ECD v\xE0 t\xEAn"},{value:"email",label:"Email Google"},{value:"dob",label:"Ng\xE0y sinh"},{value:"gender",label:"Gi\u1EDBi t\xEDnh"},{value:"sbd",label:"S\u1ED1 b\xE1o danh"},{value:"className",label:"L\u1EDBp"}],l=s.map((r,f)=>{const y=t.columnMap[String(f)]||"ignore",v=pe(r);y!=="ignore"?n+=1:c.push(r);let w='<span class="accadmin-map-tag is-skip">Kh\xF4ng d\xF9ng</span>';y==="name"||y==="email"?w='<span class="accadmin-map-tag is-req">B\u1EAFt bu\u1ED9c</span>':y!=="ignore"?w='<span class="accadmin-map-tag is-auto">T\u1EF1 nh\u1EADn</span>':v&&(w='<span class="accadmin-map-tag is-sec">B\u1ECF qua \u0111\u1EC3 b\u1EA3o m\u1EADt</span>');const S=p.map($=>`<option value="${$.value}" ${y===$.value?"selected":""}>${$.label}</option>`).join("");return`
          <div class="accadmin-map-row">
            <span class="accadmin-col-badge">${J(f)}</span>
            <span class="accadmin-map-src">${h(e,r)}</span>
            <span class="accadmin-map-arrow" aria-hidden="true">\u2192</span>
            <select class="accadmin-map-select ${y==="ignore"?"is-skip":""}" data-acc-map-col="${f}" aria-label="Gh\xE9p c\u1ED9t ${h(e,r)}">
              ${S}
            </select>
            ${w}
          </div>
        `}).join(""),m=E(t.columnMap,"name"),u=E(t.columnMap,"email"),g=E(t.columnMap,"dob"),b=o.length?o.map(r=>{const f=m>=0&&r[m]||"\u2014",y=u>=0&&r[u]||"\u2014",v=g>=0&&r[g]||"\u2014";return`
              <tr>
                <td style="font-weight:700;">${h(e,f)}</td>
                <td>${h(e,y)}</td>
                <td>${h(e,v)}</td>
              </tr>
            `}).join(""):'<tr><td colspan="3" style="text-align:center;">Kh\xF4ng c\xF3 d\xF2ng d\u1EEF li\u1EC7u \u0111\u1EC3 xem tr\u01B0\u1EDBc.</td></tr>',i=c.length?`<strong>H\u1EC7 th\u1ED1ng b\u1ECF qua ${c.length} c\u1ED9t:</strong> ${h(e,c.slice(0,5).join(", "))}${c.length>5?"...":""}. H\u1ECDc sinh kh\xF4ng c\xF2n d\xF9ng m\u1EADt kh\u1EA9u ri\xEAng. C\xE1c em \u0111\u0103ng nh\u1EADp b\u1EB1ng Google.`:"T\u1EA5t c\u1EA3 c\xE1c c\u1ED9t \u0111\xE3 \u0111\u01B0\u1EE3c gh\xE9p. H\u1ECDc sinh s\u1EBD \u0111\u0103ng nh\u1EADp b\u1EB1ng Google, kh\xF4ng c\u1EA7n m\u1EADt kh\u1EA9u ri\xEAng.";return`
      <div class="accadmin-import-grid">
        <div class="accadmin-card">
          <div class="accadmin-card-head">
            <h3 class="accadmin-card-title">Gh\xE9p c\u1ED9t trong file v\u1EDBi th\xF4ng tin tr\xEAn web</h3>
            <span class="accadmin-auto-badge">T\u1EF1 nh\u1EADn ${n}/${s.length} c\u1ED9t</span>
          </div>

          <div class="accadmin-map-table">
            <div class="accadmin-map-head">
              <span>C\u1ED8T</span>
              <span>TI\xCAU \u0110\u1EC0 TRONG FILE</span>
              <span></span>
              <span>TH\xD4NG TIN TR\xCAN WEB</span>
              <span></span>
            </div>
            ${l}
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
                <tbody>${b}</tbody>
              </table>
            </div>
          </div>

          <div class="accadmin-warn-note">${i}</div>
        </div>
      </div>

      <div class="accadmin-footer-bar">
        <button type="button" id="btn-acc-imp-back-step1" class="accadmin-btn-outline">
          ${C.chevronLeft}
          <span>Quay l\u1EA1i</span>
        </button>
        <div class="accadmin-footer-right">
          <button type="button" id="btn-acc-imp-to-step3" class="accadmin-btn-primary">
            <span>Ti\u1EBFp t\u1EE5c: Ki\u1EC3m tra</span>
            ${C.chevronRight}
          </button>
        </div>
      </div>
    `}function De(e,a){const t=a.importState,s=z(e),d=t.targetClass||"h\u1ECDc",o=s.issueRows.length>0?`
        <div class="accadmin-card">
          <div class="accadmin-card-head">
            <h3 class="accadmin-card-title">${s.issueRows.length} d\xF2ng c\u1EA7n xem l\u1EA1i</h3>
            <button type="button" id="btn-acc-download-errors" class="accadmin-btn-outline accadmin-btn-sm">
              ${C.download}
              <span>T\u1EA3i danh s\xE1ch l\u1ED7i</span>
            </button>
          </div>
          <div class="accadmin-error-list">
            ${s.issueRows.map(c=>{const p=c.errorType==="warn"?"is-warn":"is-err",l=c.editField==="name"?c.name:c.email,m=c.editField==="name"?"Nh\u1EADp h\u1ECD v\xE0 t\xEAn...":"Nh\u1EADp email...";return`
                  <div class="accadmin-error-row" data-error-row="${c.rowNum}">
                    <span class="accadmin-row-num">D\xF2ng ${c.rowNum}</span>
                    <span class="accadmin-error-name">${h(e,c.name||"(Ch\u01B0a c\xF3 t\xEAn)")}</span>
                    <span class="accadmin-error-pill ${p}">${h(e,c.errorText)}</span>
                    <div class="accadmin-error-fix">
                      <input
                        type="text"
                        class="accadmin-input"
                        data-acc-fix-input="${c.rowNum}"
                        data-acc-fix-field="${c.editField}"
                        value="${h(e,l)}"
                        placeholder="${m}"
                        aria-label="S\u1EEDa ${c.editField==="name"?"h\u1ECD t\xEAn":"email"} d\xF2ng ${c.rowNum}"
                      />
                      <button type="button" class="accadmin-btn-outline accadmin-btn-sm" data-acc-apply-fix="${c.rowNum}">S\u1EEDa</button>
                      <button type="button" class="accadmin-btn-outline accadmin-btn-sm" data-acc-skip-row="${c.rowNum}">B\u1ECF qua d\xF2ng</button>
                    </div>
                  </div>
                `}).join("")}
          </div>
        </div>
      `:`
        <div class="accadmin-file-done-card">
          <div class="accadmin-file-meta">
            <div class="accadmin-file-icon">${C.check}</div>
            <div>
              <div class="accadmin-file-name">T\u1EA5t c\u1EA3 ${s.validRows.length} d\xF2ng \u0111\u1EC1u h\u1EE3p l\u1EC7!</div>
              <div class="accadmin-file-sub">B\u1EA5m n\xFAt b\xEAn d\u01B0\u1EDBi \u0111\u1EC3 n\u1EA1p danh s\xE1ch v\xE0o l\u1EDBp ${h(e,d)}.</div>
            </div>
          </div>
        </div>
      `,n=s.issueRows.length>0?`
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

      ${o}

      <div class="accadmin-privacy-callout">
        N\u1EA1p xong, h\u1ECDc sinh n\xE0o c\xF3 email trong danh s\xE1ch s\u1EBD v\xE0o \u0111\u01B0\u1EE3c l\u1EDBp <strong>${h(e,d)}</strong> khi \u0111\u0103ng nh\u1EADp Google. H\u1ECDc sinh ch\u01B0a c\xF3 t\xEAn trong danh s\xE1ch s\u1EBD b\u1ECB ch\u1EB7n.
      </div>

      <div class="accadmin-footer-bar">
        <button type="button" id="btn-acc-imp-back-step2" class="accadmin-btn-outline">
          ${C.chevronLeft}
          <span>Quay l\u1EA1i</span>
        </button>
        <div class="accadmin-footer-right">${n}</div>
      </div>
    `}function Ue(e,a){const t=a.importState,s=Number(t.step||1),d=(t.resolvedRows||[]).length||V(t).length;let o="T\u1EA3i file danh s\xE1ch l\u1EDBp c\u1EE7a c\xF4 Mai, h\u1EC7 th\u1ED1ng t\u1EF1 \u0111\u1ECDc v\xE0 n\u1EA1p v\xE0o l\u1EDBp.";s===2?o="H\u1EC7 th\u1ED1ng \u0111\xE3 t\u1EF1 nh\u1EADn c\u1ED9t. Ki\u1EC3m tra l\u1EA1i tr\u01B0\u1EDBc khi ti\u1EBFp t\u1EE5c.":s===3&&(o=`\u0110\xE3 ki\u1EC3m tra xong ${d} d\xF2ng. S\u1EEDa c\xE1c d\xF2ng c\xF3 v\u1EA5n \u0111\u1EC1 ho\u1EB7c b\u1ECF qua \u0111\u1EC3 n\u1EA1p ph\u1EA7n c\xF2n l\u1EA1i.`);let n="";return s===1?n=He(e,a):s===2?n=je(e,a):n=De(e,a),`
      <div class="accadmin-shell">
        <div class="accadmin-header">
          <div class="accadmin-header-copy">
            <h2 class="accadmin-title">Nh\u1EADp h\u1ECDc sinh t\u1EEB Excel</h2>
            <p class="accadmin-subtitle">${h(e,o)}</p>
          </div>
        </div>
        ${Re(s)}
        ${n}
      </div>
    `}function Fe(e){const a=H(e);if(a.view==="import")return Ue(e,a);const t=e.appState.data||{},s=I(t),d=Array.isArray(t.students)?t.students:[],o=O(t);let n="";return a.tab==="pending"?n=Me(e,a):a.tab==="classes"?n=Le(e,a):n=Ne(e,a),`
      <div class="accadmin-shell">
        ${Ie(e,a,s,d,o)}
        ${n}
      </div>
    `}function he(e,a=null){const t=H(e),s=e.appState.data||{},d=I(s),o=!!a,n=a?.className||(t.selectedClass!=="ALL"?t.selectedClass:d[0]||""),c=`
      <div class="accadmin-modal-scope">
        <form id="acc-student-form" style="display:flex;flex-direction:column;gap:14px;">
          <div class="accadmin-form-grid">
            <div class="accadmin-field">
              <label class="accadmin-label" for="acc-stu-name">H\u1ECD v\xE0 t\xEAn *</label>
              <input type="text" id="acc-stu-name" class="accadmin-input" value="${h(e,a?.name||"")}" placeholder="VD: Nguy\u1EC5n Minh An" required />
            </div>
            <div class="accadmin-field">
              <label class="accadmin-label" for="acc-stu-email">Email Google *</label>
              <input type="email" id="acc-stu-email" class="accadmin-input" value="${h(e,N(a))}" placeholder="VD: minhan.2009@gmail.com" required />
            </div>
            <div class="accadmin-field">
              <label class="accadmin-label" for="acc-stu-class">L\u1EDBp</label>
              <input type="text" id="acc-stu-class" list="acc-stu-class-list" class="accadmin-input" value="${h(e,n)}" placeholder="VD: 12A1" />
              <datalist id="acc-stu-class-list">
                ${d.map(m=>`<option value="${h(e,m)}"></option>`).join("")}
              </datalist>
            </div>
            <div class="accadmin-field">
              <label class="accadmin-label" for="acc-stu-sbd">S\u1ED1 b\xE1o danh</label>
              <input type="text" id="acc-stu-sbd" class="accadmin-input" value="${h(e,a?.sbd||a?.code||"")}" placeholder="T\u1EF1 t\u1EA1o n\u1EBFu b\u1ECF tr\u1ED1ng" />
            </div>
            <div class="accadmin-field">
              <label class="accadmin-label" for="acc-stu-dob">Ng\xE0y sinh</label>
              <input type="text" id="acc-stu-dob" class="accadmin-input" value="${h(e,a?.dob||"")}" placeholder="VD: 16/06/2009" />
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
                ${o?"L\u01B0u thay \u0111\u1ED5i":"Th\xEAm h\u1ECDc sinh"}
              </button>
            </div>
          </div>
        </form>
      </div>
    `;e.openModal(o?"Ch\u1EC9nh s\u1EEDa h\u1ECDc sinh":"Th\xEAm h\u1ECDc sinh m\u1EDBi",c,"max-w-lg");const p=document.getElementById("btn-acc-stu-cancel");p&&(p.onclick=()=>e.closeModal());const l=document.getElementById("acc-student-form");l&&(l.onsubmit=async m=>{m.preventDefault();const u=String(document.getElementById("acc-stu-name")?.value||"").trim(),g=F(document.getElementById("acc-stu-email")?.value||""),b=String(document.getElementById("acc-stu-class")?.value||"").trim(),i=String(document.getElementById("acc-stu-sbd")?.value||"").trim(),r=String(document.getElementById("acc-stu-dob")?.value||"").trim(),f=String(document.getElementById("acc-stu-gender")?.value||"").trim();if(!u){e.showToast("Vui l\xF2ng nh\u1EADp h\u1ECD v\xE0 t\xEAn h\u1ECDc sinh.","warning");return}if(!ee(g)){e.showToast("Vui l\xF2ng nh\u1EADp \u0111\u1ECBa ch\u1EC9 Email Google h\u1EE3p l\u1EC7.","warning");return}Array.isArray(e.appState.data.students)||(e.appState.data.students=[]);const y=e.appState.data.students.find(S=>S.id!==a?.id&&N(S)===g);if(y){e.showToast(`Email ${g} \u0111\xE3 thu\u1ED9c v\u1EC1 h\u1ECDc sinh "${y.name}".`,"warning");return}if(b&&q(e.appState.data,b),o)a.name=u,a.email=g,a.className=b||a.className||"",a.sbd=i||a.sbd||"",a.dob=r,a.gender=f;else{const S=b||d[0]||"12A1",$=i||se(e.appState.data.students);e.appState.data.students.push({id:te(),code:ne(e.appState.data.students),sbd:$,name:u,email:g,dob:r,gender:f,className:S,status:"never_logged_in",createdAt:ae(new Date)}),q(e.appState.data,S)}const v=document.getElementById("btn-acc-stu-save");v&&(v.disabled=!0);const w=await e.saveState();e.closeModal(),w&&e.showToast(o?`\u0110\xE3 c\u1EADp nh\u1EADt th\xF4ng tin ${u}.`:`\u0110\xE3 th\xEAm h\u1ECDc sinh ${u} v\xE0o l\u1EDBp!`,"success"),e.render()})}function ge(e,a){const t=Array.isArray(a)?a:[a],s=e.appState.data||{},d=I(s);if(!t.length)return;const o=`
      <div class="accadmin-modal-scope">
        <form id="acc-move-class-form" style="display:flex;flex-direction:column;gap:14px;">
          <p class="accadmin-card-sub">Ch\u1ECDn l\u1EDBp m\u1EDBi cho <strong>${t.length}</strong> h\u1ECDc sinh \u0111\xE3 ch\u1ECDn:</p>
          <div class="accadmin-field">
            <label class="accadmin-label" for="acc-move-target-class">L\u1EDBp \u0111\xEDch *</label>
            <input type="text" id="acc-move-target-class" list="acc-move-class-list" class="accadmin-input" value="${h(e,d[0]||"")}" placeholder="VD: 12A2" required />
            <datalist id="acc-move-class-list">
              ${d.map(p=>`<option value="${h(e,p)}"></option>`).join("")}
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
    `;e.openModal("\u0110\u1ED5i l\u1EDBp h\u1ECDc sinh",o,"max-w-md");const n=document.getElementById("btn-acc-move-cancel");n&&(n.onclick=()=>e.closeModal());const c=document.getElementById("acc-move-class-form");c&&(c.onsubmit=async p=>{p.preventDefault();const l=String(document.getElementById("acc-move-target-class")?.value||"").trim();if(!l){e.showToast("Vui l\xF2ng nh\u1EADp t\xEAn l\u1EDBp \u0111\xEDch.","warning");return}q(e.appState.data,l);const m=new Set(t);(e.appState.data.students||[]).forEach(b=>{m.has(b.id)&&(b.className=l)});const u=H(e);u.selectedIds=[];const g=await e.saveState();e.closeModal(),g&&e.showToast(`\u0110\xE3 chuy\u1EC3n ${t.length} h\u1ECDc sinh sang l\u1EDBp ${l}.`,"success"),e.render()})}function K(e,a=null){e.openModal("Th\xEAm l\u1EDBp h\u1ECDc m\u1EDBi",`
      <div class="accadmin-modal-scope">
        <form id="acc-add-class-form" style="display:flex;flex-direction:column;gap:14px;">
          <div class="accadmin-field">
            <label class="accadmin-label" for="acc-new-class-name">T\xEAn l\u1EDBp m\u1EDBi *</label>
            <input type="text" id="acc-new-class-name" class="accadmin-input" placeholder="VD: 12A1, 12A2, 11B3..." required />
          </div>
          <div class="accadmin-footer-bar">
            <div class="accadmin-footer-right">
              <button type="button" id="btn-acc-cls-cancel" class="accadmin-btn-outline">H\u1EE7y</button>
              <button type="submit" class="accadmin-btn-primary">T\u1EA1o l\u1EDBp</button>
            </div>
          </div>
        </form>
      </div>
    `,"max-w-md");const s=document.getElementById("btn-acc-cls-cancel");s&&(s.onclick=()=>e.closeModal());const d=document.getElementById("acc-add-class-form");d&&(d.onsubmit=async o=>{o.preventDefault();const n=String(document.getElementById("acc-new-class-name")?.value||"").trim();if(!n){e.showToast("Vui l\xF2ng nh\u1EADp t\xEAn l\u1EDBp.","warning");return}if(I(e.appState.data||{}).some(l=>l.toUpperCase()===n.toUpperCase())){e.showToast(`L\u1EDBp "${n}" \u0111\xE3 t\u1ED3n t\u1EA1i.`,"warning");return}q(e.appState.data,n);const p=await e.saveState();e.closeModal(),p&&e.showToast(`\u0110\xE3 th\xEAm l\u1EDBp ${n}!`,"success"),typeof a=="function"&&a(n),e.render()})}function qe(e,a){const t=`
      <div class="accadmin-modal-scope">
        <form id="acc-rename-class-form" style="display:flex;flex-direction:column;gap:14px;">
          <div class="accadmin-field">
            <label class="accadmin-label" for="acc-rename-class-input">T\xEAn m\u1EDBi cho l\u1EDBp ${h(e,a)}</label>
            <input type="text" id="acc-rename-class-input" class="accadmin-input" value="${h(e,a)}" required />
          </div>
          <div class="accadmin-footer-bar">
            <div class="accadmin-footer-right">
              <button type="button" id="btn-acc-rename-cancel" class="accadmin-btn-outline">H\u1EE7y</button>
              <button type="submit" class="accadmin-btn-primary">L\u01B0u t\xEAn m\u1EDBi</button>
            </div>
          </div>
        </form>
      </div>
    `;e.openModal("\u0110\u1ED5i t\xEAn l\u1EDBp",t,"max-w-md");const s=document.getElementById("btn-acc-rename-cancel");s&&(s.onclick=()=>e.closeModal());const d=document.getElementById("acc-rename-class-form");d&&(d.onsubmit=async o=>{o.preventDefault();const n=String(document.getElementById("acc-rename-class-input")?.value||"").trim();if(!n||n===a){e.closeModal();return}const c=e.appState.data,p=a.toUpperCase();Array.isArray(c.classInfo?.classes)&&(c.classInfo.classes=c.classInfo.classes.map(u=>String(u||"").trim().toUpperCase()===p?n:u)),Array.isArray(c.classes)&&(c.classes=c.classes.map(u=>String(u||"").trim().toUpperCase()===p?n:u)),(c.students||[]).forEach(u=>{String(u?.className||"").trim().toUpperCase()===p&&(u.className=n)}),(c.joinRequests||[]).forEach(u=>{String(u?.className||"").trim().toUpperCase()===p&&(u.className=n)}),c.classJoinCodes&&c.classJoinCodes[a]&&(c.classJoinCodes[n]=c.classJoinCodes[a],delete c.classJoinCodes[a]);const l=H(e);l.selectedClass.toUpperCase()===p&&(l.selectedClass=n),l.pendingCodeClass.toUpperCase()===p&&(l.pendingCodeClass=n);const m=await e.saveState();e.closeModal(),m&&e.showToast(`\u0110\xE3 \u0111\u1ED5i t\xEAn l\u1EDBp ${a} \u2192 ${n}.`,"success"),e.render()})}function fe(e,a){const t=document.getElementById("acc-students-list-zone");if(!t)return;const s=document.getElementById("acc-select-all-page");s&&(s.onchange=()=>{const c=X(e,a),p=new Set(a.selectedIds||[]);c.pageStudents.forEach(l=>{s.checked?p.add(l.id):p.delete(l.id)}),a.selectedIds=Array.from(p),B(e,a)}),t.querySelectorAll("[data-acc-select-id]").forEach(c=>{c.onchange=()=>{const p=c.getAttribute("data-acc-select-id"),l=new Set(a.selectedIds||[]);c.checked?l.add(p):l.delete(p),a.selectedIds=Array.from(l),B(e,a)}});const d=document.getElementById("btn-acc-bulk-move");d&&(d.onclick=()=>ge(e,a.selectedIds));const o=document.getElementById("btn-acc-bulk-delete");o&&(o.onclick=()=>{const c=(a.selectedIds||[]).length;c&&e.openConfirmModal({title:`X\xF3a ${c} h\u1ECDc sinh?`,message:`B\u1EA1n c\xF3 ch\u1EAFc mu\u1ED1n x\xF3a ${c} h\u1ECDc sinh \u0111\xE3 ch\u1ECDn kh\u1ECFi danh s\xE1ch? C\xE1c em s\u1EBD kh\xF4ng th\u1EC3 \u0111\u0103ng nh\u1EADp b\u1EB1ng Google cho \u0111\u1EBFn khi \u0111\u01B0\u1EE3c th\xEAm l\u1EA1i.`,confirmLabel:"X\xF3a \u0111\xE3 ch\u1ECDn",danger:!0,onConfirm:async()=>{const p=new Set(a.selectedIds||[]);e.appState.data.students=(e.appState.data.students||[]).filter(m=>!p.has(m.id)),a.selectedIds=[],await e.saveState()&&e.showToast(`\u0110\xE3 x\xF3a ${c} h\u1ECDc sinh.`,"success"),e.render()}})});const n=document.getElementById("btn-acc-bulk-clear");n&&(n.onclick=()=>{a.selectedIds=[],B(e,a)}),t.querySelectorAll("[data-acc-menu-toggle]").forEach(c=>{c.onclick=p=>{p.stopPropagation();const l=c.getAttribute("data-acc-menu-toggle");a.openMenuStudentId=a.openMenuStudentId===l?null:l,B(e,a)}}),t.querySelectorAll("[data-acc-edit-id]").forEach(c=>{c.onclick=p=>{p.stopPropagation();const l=c.getAttribute("data-acc-edit-id");a.openMenuStudentId=null;const m=(e.appState.data.students||[]).find(u=>u.id===l);m&&he(e,m)}}),t.querySelectorAll("[data-acc-move-id]").forEach(c=>{c.onclick=p=>{p.stopPropagation();const l=c.getAttribute("data-acc-move-id");a.openMenuStudentId=null,ge(e,[l])}}),t.querySelectorAll("[data-acc-delete-id]").forEach(c=>{c.onclick=p=>{p.stopPropagation();const l=c.getAttribute("data-acc-delete-id");a.openMenuStudentId=null;const m=(e.appState.data.students||[]).find(u=>u.id===l);m&&e.openConfirmModal({title:"X\xF3a h\u1ECDc sinh kh\u1ECFi l\u1EDBp?",message:`X\xF3a "${m.name}" (${N(m)||"kh\xF4ng c\xF3 email"}) kh\u1ECFi l\u1EDBp ${m.className||""}?`,confirmLabel:"X\xF3a h\u1ECDc sinh",danger:!0,onConfirm:async()=>{e.appState.data.students=(e.appState.data.students||[]).filter(g=>g.id!==l),a.selectedIds=(a.selectedIds||[]).filter(g=>g!==l),await e.saveState()&&e.showToast(`\u0110\xE3 x\xF3a h\u1ECDc sinh ${m.name}.`,"success"),e.render()}})}}),t.querySelectorAll("[data-acc-page]").forEach(c=>{c.onclick=()=>{a.page=Number(c.getAttribute("data-acc-page")||1),a.openMenuStudentId=null,B(e,a)}})}function B(e,a){const t=document.getElementById("acc-students-list-zone");if(!t){e.render();return}const s=X(e,a);t.innerHTML=ue(e,a,s),fe(e,a)}async function Oe(e,a){if(!a||!e.apiFetch)return;const t=a.toUpperCase();if(Q.has(t))return;Q.add(t);const s=await e.apiFetch("/api/class/join-code",{method:"POST",body:{className:a,action:"ensure"}});s&&s.ok&&s.joinCode&&((!e.appState.data.classJoinCodes||typeof e.appState.data.classJoinCodes!="object")&&(e.appState.data.classJoinCodes={}),e.appState.data.classJoinCodes[a]=s.joinCode,e.render())}function Pe(e,a){const t=a.importState,s=Number(t.step||1);if(s===1){const d=document.getElementById("acc-excel-file-input"),o=async r=>{if(r)try{const f=await ie(r);t.fileName=f.fileName,t.sheetCount=f.sheetCount,t.rawRows=f.rawRows,t.columnMap={},t.resolvedRows=[],t.skippedRows={},_(t,!0),e.showToast(`\u0110\xE3 \u0111\u1ECDc xong file ${f.fileName}!`,"success"),e.render()}catch(f){e.showToast(f?.message||"Kh\xF4ng th\u1EC3 \u0111\u1ECDc file Excel n\xE0y.","error")}};d&&(d.onchange=()=>{const r=d.files&&d.files[0];r&&o(r),d.value=""});const n=document.getElementById("acc-excel-dropzone");n&&(n.onclick=()=>d&&d.click(),n.onkeydown=r=>{(r.key==="Enter"||r.key===" ")&&(r.preventDefault(),d&&d.click())},n.ondragover=r=>{r.preventDefault(),n.classList.add("is-dragover")},n.ondragleave=()=>n.classList.remove("is-dragover"),n.ondrop=r=>{r.preventDefault(),n.classList.remove("is-dragover");const f=r.dataTransfer&&r.dataTransfer.files&&r.dataTransfer.files[0];f&&o(f)});const c=document.getElementById("btn-acc-change-file");c&&(c.onclick=()=>d&&d.click()),document.querySelectorAll("[data-acc-imp-class]").forEach(r=>{r.onclick=()=>{t.targetClass=r.getAttribute("data-acc-imp-class")||"",e.render()}});const p=document.getElementById("btn-acc-imp-add-class");p&&(p.onclick=()=>{K(e,r=>{t.targetClass=r})});const l=document.getElementById("btn-acc-imp-header-row");l&&(l.onclick=()=>{t.hasHeaderRow=!t.hasHeaderRow,_(t,!0),e.render()});const m=document.getElementById("btn-acc-imp-update-existing");m&&(m.onclick=()=>{t.updateExisting=!t.updateExisting,e.render()});const u=document.getElementById("btn-acc-imp-send-reminder");u&&(u.onclick=()=>{t.sendLoginReminder=!t.sendLoginReminder,e.render()});const g=document.getElementById("btn-acc-download-sample");g&&(g.onclick=async()=>{await de(),e.showToast("\u0110\xE3 t\u1EA3i file Excel m\u1EABu (Mau-Danh-Sach-Hoc-Sinh.xlsx).","success")});const b=document.getElementById("btn-acc-imp-cancel");b&&(b.onclick=()=>{a.view="main",e.render()});const i=document.getElementById("btn-acc-imp-to-step2");i&&(i.onclick=()=>{if(!t.rawRows.length){e.showToast("Vui l\xF2ng t\u1EA3i file Excel l\xEAn tr\u01B0\u1EDBc.","warning");return}_(t,!1),t.step=2,e.render()});return}if(s===2){document.querySelectorAll("[data-acc-map-col]").forEach(n=>{n.onchange=()=>{const c=String(n.getAttribute("data-acc-map-col")),p=n.value;p!=="ignore"&&Object.keys(t.columnMap).forEach(l=>{l!==c&&t.columnMap[l]===p&&(t.columnMap[l]="ignore")}),t.columnMap[c]=p,e.render()}});const d=document.getElementById("btn-acc-imp-back-step1");d&&(d.onclick=()=>{t.step=1,e.render()});const o=document.getElementById("btn-acc-imp-to-step3");o&&(o.onclick=()=>{if(E(t.columnMap,"name")<0){e.showToast("Vui l\xF2ng gh\xE9p c\u1ED9t b\u1EAFt bu\u1ED9c: H\u1ECD v\xE0 t\xEAn.","warning");return}if(E(t.columnMap,"email")<0){e.showToast("Vui l\xF2ng gh\xE9p c\u1ED9t b\u1EAFt bu\u1ED9c: Email Google.","warning");return}Ae(t),t.step=3,e.render()});return}if(s===3){const d=document.getElementById("btn-acc-download-errors");d&&(d.onclick=async()=>{const l=z(e);await re(l.issueRows),e.showToast("\u0110\xE3 t\u1EA3i danh s\xE1ch l\u1ED7i (Danh-Sach-Loi-Nhap-Excel.xlsx).","success")});const o=l=>{const m=document.querySelector(`[data-acc-fix-input="${l}"]`);if(!m)return;const u=m.getAttribute("data-acc-fix-field")||"email",g=String(m.value||"").trim(),b=(t.resolvedRows||[]).find(f=>f.rowNum===l);if(!b)return;u==="name"?b.name=g:b.email=g;const r=z(e).issueRows.find(f=>f.rowNum===l);r?e.showToast(`D\xF2ng ${l}: ${r.errorText}`,"warning"):e.showToast(`\u0110\xE3 s\u1EEDa xong d\xF2ng ${l}!`,"success"),e.render()};document.querySelectorAll("[data-acc-apply-fix]").forEach(l=>{l.onclick=()=>o(Number(l.getAttribute("data-acc-apply-fix")))}),document.querySelectorAll("[data-acc-fix-input]").forEach(l=>{l.onkeydown=m=>{m.key==="Enter"&&(m.preventDefault(),o(Number(l.getAttribute("data-acc-fix-input"))))}}),document.querySelectorAll("[data-acc-skip-row]").forEach(l=>{l.onclick=()=>{const m=Number(l.getAttribute("data-acc-skip-row"));t.skippedRows[m]=!0,e.render()}});const n=document.getElementById("btn-acc-imp-back-step2");n&&(n.onclick=()=>{t.step=2,e.render()});const c=document.getElementById("btn-acc-fix-all-hint");c&&(c.onclick=()=>{const l=document.querySelector("[data-acc-fix-input]");l&&(l.focus(),l.select()),e.showToast('H\xE3y nh\u1EADp gi\xE1 tr\u1ECB \u0111\xFAng v\xE0 b\u1EA5m "S\u1EEDa" cho t\u1EEBng d\xF2ng l\u1ED7i b\xEAn tr\xEAn.',"info")});const p=document.getElementById("btn-acc-commit-import");p&&(p.onclick=async()=>{const l=z(e);if(!l.validRows.length){e.showToast("Kh\xF4ng c\xF3 d\xF2ng h\u1EE3p l\u1EC7 n\xE0o \u0111\u1EC3 n\u1EA1p.","warning");return}p.disabled=!0,Array.isArray(e.appState.data.students)||(e.appState.data.students=[]);const m=new Map;e.appState.data.students.forEach(v=>{const w=N(v);w&&m.set(w,v)});const u=I(e.appState.data),g=t.targetClass||u[0]||"12A1",b=[];let i=0,r=0;l.validRows.forEach(v=>{const w=String(v.className||g).trim()||g;q(e.appState.data,w);const S=F(v.email),$=m.get(S);if($)$.name=v.name||$.name,$.className=w,v.dob&&($.dob=v.dob),v.gender&&($.gender=v.gender),v.sbd&&($.sbd=v.sbd),r+=1;else{const T={id:te(),code:ne(e.appState.data.students),sbd:v.sbd||se(e.appState.data.students),name:v.name,email:S,dob:v.dob||"",gender:v.gender||"",className:w,status:"never_logged_in",createdAt:ae(new Date)};e.appState.data.students.push(T),m.set(S,T),i+=1,b.push(S)}});const f=await e.saveState();f&&t.sendLoginReminder&&b.length>0&&e.apiFetch&&e.apiFetch("/api/students/remind-login",{method:"POST",body:{className:t.targetClass||"",studentEmails:b}}).catch(()=>{});const y=t.targetClass||"ALL";if(a.importState=P(),a.view="main",a.tab="students",a.selectedClass=y,a.page=1,e.render(),f){const v=[];i>0&&v.push(`th\xEAm m\u1EDBi ${i}`),r>0&&v.push(`c\u1EADp nh\u1EADt ${r}`),e.showToast(`\u0110\xE3 n\u1EA1p danh s\xE1ch th\xE0nh c\xF4ng (${v.join(", ")} h\u1ECDc sinh)!`,"success")}})}}function Ge(e){const a=H(e);if(D&&(document.removeEventListener("click",D),D=null),a.view==="import"){Pe(e,a);return}document.querySelectorAll("[data-acc-tab]").forEach(o=>{o.onclick=()=>{const n=o.getAttribute("data-acc-tab");["students","pending","classes"].includes(n)&&a.tab!==n&&(a.tab=n,a.openMenuStudentId=null,e.render())}});const t=document.getElementById("btn-acc-open-import");t&&(t.onclick=()=>{const o=I(e.appState.data||{});a.importState=P(),a.importState.targetClass=a.selectedClass!=="ALL"?a.selectedClass:o[0]||"",a.view="import",e.render()});const s=document.getElementById("btn-acc-add-student");s&&(s.onclick=()=>he(e,null));const d=document.getElementById("btn-acc-add-class");if(d&&(d.onclick=()=>K(e)),a.tab==="students"){const o=document.getElementById("acc-search-input");if(o){let c=!1;o.addEventListener("compositionstart",()=>{c=!0}),o.addEventListener("compositionend",()=>{c=!1,a.search=o.value,a.page=1,B(e,a)}),o.addEventListener("input",()=>{c||(a.search=o.value,a.page=1,B(e,a))})}document.querySelectorAll("[data-acc-class-filter]").forEach(c=>{c.onclick=()=>{a.selectedClass=c.getAttribute("data-acc-class-filter")||"ALL",a.page=1,a.selectedIds=[],a.openMenuStudentId=null,e.render()}});const n=document.getElementById("btn-acc-send-reminder");n&&(n.onclick=async()=>{const c=X(e,a);if(!c.neverCount)return;n.disabled=!0;const p=await e.apiFetch("/api/students/remind-login",{method:"POST",body:{className:a.selectedClass==="ALL"?"":a.selectedClass,studentEmails:c.neverEmails}});n.disabled=!1,p&&p.ok?e.showToast(`\u0110\xE3 ghi nh\u1EADn l\u1EDDi nh\u1EAFc \u0111\u0103ng nh\u1EADp cho ${p.count||c.neverCount} h\u1ECDc sinh!`,"success"):e.showToast(p?.error||"Kh\xF4ng th\u1EC3 g\u1EEDi l\u1EDDi nh\u1EAFc l\xFAc n\xE0y.","error")}),fe(e,a),D=c=>{a.openMenuStudentId&&(c.target.closest(".accadmin-menu-wrap")||(a.openMenuStudentId=null,B(e,a)))},document.addEventListener("click",D);return}if(a.tab==="pending"){const o=e.appState.data||{},n=a.pendingCodeClass;n&&!L(o,n)&&Oe(e,n);const c=document.getElementById("btn-acc-approve-all");c&&(c.onclick=async()=>{const i=O(e.appState.data||{});if(!i.length)return;c.disabled=!0;const r=await e.apiFetch("/api/join/approve",{method:"POST",body:{approveAll:!0}});r&&r.ok?(await W(e),e.showToast(`\u0110\xE3 duy\u1EC7t t\u1EA5t c\u1EA3 ${r.approvedCount||i.length} h\u1ECDc sinh v\xE0o l\u1EDBp!`,"success"),e.render()):(c.disabled=!1,e.showToast(r?.error||"Kh\xF4ng th\u1EC3 duy\u1EC7t y\xEAu c\u1EA7u l\xFAc n\xE0y.","error"))}),document.querySelectorAll("[data-acc-approve-id]").forEach(i=>{i.onclick=async()=>{const r=i.getAttribute("data-acc-approve-id");i.disabled=!0;const f=await e.apiFetch("/api/join/approve",{method:"POST",body:{requestId:r}});f&&f.ok?(await W(e),e.showToast("\u0110\xE3 duy\u1EC7t h\u1ECDc sinh v\xE0o l\u1EDBp!","success"),e.render()):(i.disabled=!1,e.showToast(f?.error||"Kh\xF4ng th\u1EC3 duy\u1EC7t y\xEAu c\u1EA7u.","error"))}}),document.querySelectorAll("[data-acc-reject-id]").forEach(i=>{i.onclick=async()=>{const r=i.getAttribute("data-acc-reject-id");i.disabled=!0;const f=await e.apiFetch("/api/join/reject",{method:"POST",body:{requestId:r}});f&&f.ok?(await W(e),e.showToast("\u0110\xE3 t\u1EEB ch\u1ED1i y\xEAu c\u1EA7u tham gia l\u1EDBp.","info"),e.render()):(i.disabled=!1,e.showToast(f?.error||"Kh\xF4ng th\u1EC3 t\u1EEB ch\u1ED1i y\xEAu c\u1EA7u.","error"))}});const p=document.getElementById("acc-pending-class-select");p&&(p.onchange=()=>{a.pendingCodeClass=p.value,e.render()});const l=document.getElementById("btn-acc-pending-add-class");l&&(l.onclick=()=>{K(e,i=>{a.pendingCodeClass=i})});const m=document.getElementById("btn-acc-copy-code");m&&(m.onclick=async()=>{const i=L(e.appState.data||{},a.pendingCodeClass);if(!i?.code)return;const r=await ye(i.code);e.showToast(r?`\u0110\xE3 sao ch\xE9p m\xE3 tham gia ${i.code}!`:`M\xE3 tham gia l\u1EDBp: ${i.code}`,"success")});const u=document.getElementById("btn-acc-regen-code");u&&(u.onclick=()=>{if(!a.pendingCodeClass)return;const i=a.pendingCodeClass,r=L(e.appState.data||{},i),f=r?.code?` M\xE3 c\u0169 (${r.code}) s\u1EBD ng\u1EEBng ho\u1EA1t \u0111\u1ED9ng ngay.`:"";e.openConfirmModal({title:`T\u1EA1o m\xE3 tham gia m\u1EDBi cho l\u1EDBp ${i}?`,message:`H\u1EC7 th\u1ED1ng s\u1EBD sinh m\u1ED9t m\xE3 m\u1EDDi ng\u1EABu nhi\xEAn m\u1EDBi cho l\u1EDBp ${i}.${f} H\u1ECDc sinh c\u1EA7n nh\u1EADp m\xE3 m\u1EDBi n\u1EBFu ch\u01B0a v\xE0o l\u1EDBp.`,confirmLabel:"T\u1EA1o m\xE3 m\u1EDBi",danger:!0,onConfirm:async()=>{u.disabled=!0;const y=await e.apiFetch("/api/class/join-code",{method:"POST",body:{className:i,action:"regenerate"}});u.disabled=!1,y&&y.ok&&y.joinCode?(e.appState.data.classJoinCodes||(e.appState.data.classJoinCodes={}),e.appState.data.classJoinCodes[i]=y.joinCode,e.showToast(`\u0110\xE3 t\u1EA1o m\xE3 m\u1EDBi cho l\u1EDBp ${i}: ${y.joinCode.code}`,"success"),e.render()):e.showToast(y?.error||"Kh\xF4ng th\u1EC3 t\u1EA1o m\xE3 m\u1EDBi.","error")}})});const g=document.getElementById("btn-acc-toggle-code-active");g&&(g.onclick=async()=>{if(!a.pendingCodeClass)return;const i=L(e.appState.data||{},a.pendingCodeClass),r=i?i.active===!1:!1,f=await e.apiFetch("/api/class/join-code",{method:"POST",body:{className:a.pendingCodeClass,action:"update",active:r}});f&&f.ok&&f.joinCode?(e.appState.data.classJoinCodes||(e.appState.data.classJoinCodes={}),e.appState.data.classJoinCodes[a.pendingCodeClass]=f.joinCode,e.showToast(r?"\u0110\xE3 b\u1EADt m\xE3 tham gia l\u1EDBp.":"\u0110\xE3 t\u1EA1m t\u1EAFt m\xE3 tham gia l\u1EDBp.","info"),e.render()):e.showToast(f?.error||"Kh\xF4ng th\u1EC3 c\u1EADp nh\u1EADt tr\u1EA1ng th\xE1i m\xE3.","error")});const b=document.getElementById("btn-acc-toggle-require-approval");b&&(b.onclick=async()=>{if(!a.pendingCodeClass)return;const i=L(e.appState.data||{},a.pendingCodeClass),r=i?i.requireApproval===!1:!1,f=await e.apiFetch("/api/class/join-code",{method:"POST",body:{className:a.pendingCodeClass,action:"update",requireApproval:r}});f&&f.ok&&f.joinCode?(e.appState.data.classJoinCodes||(e.appState.data.classJoinCodes={}),e.appState.data.classJoinCodes[a.pendingCodeClass]=f.joinCode,e.showToast(r?"\u0110\xE3 b\u1EADt ch\u1EBF \u0111\u1ED9 c\u1EA7n c\xF4 duy\u1EC7t tr\u01B0\u1EDBc khi v\xE0o l\u1EDBp.":"\u0110\xE3 t\u1EAFt duy\u1EC7t tr\u01B0\u1EDBc \u2014 h\u1ECDc sinh c\xF3 m\xE3 s\u1EBD v\xE0o l\u1EDBp ngay.","info"),e.render()):e.showToast(f?.error||"Kh\xF4ng th\u1EC3 c\u1EADp nh\u1EADt c\xE0i \u0111\u1EB7t duy\u1EC7t.","error")});return}if(a.tab==="classes"){const o=document.getElementById("btn-acc-empty-add-class");o&&(o.onclick=()=>K(e)),document.querySelectorAll("[data-acc-class-view]").forEach(n=>{n.onclick=()=>{a.selectedClass=n.getAttribute("data-acc-class-view")||"ALL",a.tab="students",a.page=1,e.render()}}),document.querySelectorAll("[data-acc-class-code]").forEach(n=>{n.onclick=()=>{a.pendingCodeClass=n.getAttribute("data-acc-class-code")||"",a.tab="pending",e.render()}}),document.querySelectorAll("[data-acc-class-rename]").forEach(n=>{n.onclick=()=>{const c=n.getAttribute("data-acc-class-rename");c&&qe(e,c)}}),document.querySelectorAll("[data-acc-class-delete]").forEach(n=>{n.onclick=()=>{const c=n.getAttribute("data-acc-class-delete");if(!c)return;const p=c.toUpperCase(),l=(e.appState.data.students||[]).filter(m=>String(m?.className||"").trim().toUpperCase()===p).length;e.openConfirmModal({title:`X\xF3a l\u1EDBp ${c}?`,message:l>0?`L\u1EDBp ${c} \u0111ang c\xF3 ${l} h\u1ECDc sinh. X\xF3a l\u1EDBp s\u1EBD g\u1EE1 nh\xE3n l\u1EDBp kh\u1ECFi danh s\xE1ch l\u1EDBp (h\u1ECDc sinh v\u1EABn \u0111\u01B0\u1EE3c gi\u1EEF trong danh s\xE1ch chung). Ti\u1EBFp t\u1EE5c?`:`B\u1EA1n c\xF3 ch\u1EAFc mu\u1ED1n x\xF3a l\u1EDBp ${c} v\xE0 m\xE3 tham gia c\u1EE7a l\u1EDBp n\xE0y?`,confirmLabel:"X\xF3a l\u1EDBp",danger:!0,onConfirm:async()=>{const m=e.appState.data;Array.isArray(m.classInfo?.classes)&&(m.classInfo.classes=m.classInfo.classes.filter(g=>String(g||"").trim().toUpperCase()!==p)),Array.isArray(m.classes)&&(m.classes=m.classes.filter(g=>String(g||"").trim().toUpperCase()!==p)),m.classJoinCodes&&Object.keys(m.classJoinCodes).forEach(g=>{g.toUpperCase()===p&&delete m.classJoinCodes[g]}),a.selectedClass.toUpperCase()===p&&(a.selectedClass="ALL"),a.pendingCodeClass.toUpperCase()===p&&(a.pendingCodeClass=""),await e.saveState()&&e.showToast(`\u0110\xE3 x\xF3a l\u1EDBp ${c}.`,"success"),e.render()}})}})}}j.MS_MAI_ACCOUNTS_STUDIO={createInitialState:Y,render:Fe,bind:Ge,parseSpreadsheetFile:ie,downloadSampleStudentExcel:de,downloadImportErrorsExcel:re}})(window);
