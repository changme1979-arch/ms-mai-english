(function(N){"use strict";const P={plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15"/></svg>',search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"/></svg>',clipboard:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 0 0 2.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 0 0-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75 2.25 2.25 0 0 0-.1-.664m-5.8 0A2.251 2.251 0 0 1 13.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25Z"/></svg>',headphones:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 14v-2a9 9 0 0 1 18 0v2"/><path stroke-linecap="round" stroke-linejoin="round" d="M3 15a2 2 0 0 0 2 2h1.5a1.5 1.5 0 0 0 1.5-1.5v-3A1.5 1.5 0 0 0 6.5 11H5a2 2 0 0 0-2 2v2Zm18 0a2 2 0 0 1-2 2h-1.5a1.5 1.5 0 0 1-1.5-1.5v-3a1.5 1.5 0 0 1 1.5-1.5H19a2 2 0 0 1 2 2v2Z"/></svg>',copy:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path stroke-linecap="round" stroke-linejoin="round" d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',more:'<svg viewBox="0 0 24 24" fill="currentColor" class="w-4 h-4 shrink-0" aria-hidden="true"><circle cx="5" cy="12" r="1.75"/><circle cx="12" cy="12" r="1.75"/><circle cx="19" cy="12" r="1.75"/></svg>',upload:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5m-13.5-9L12 3m0 0 4.5 4.5M12 3v13.5"/></svg>',download:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3"/></svg>',lines:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25H12"/></svg>',pen:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L6.832 19.82a4.5 4.5 0 0 1-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 0 1 1.13-1.897L16.863 4.487Z"/></svg>',check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m4.5 12.75 6 6 9-13.5"/></svg>',warn:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z"/></svg>',image:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"/></svg>',trash:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"/></svg>',eye:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"/></svg>',link:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M13.19 8.688a4.5 4.5 0 0 1 1.242 7.244l-4.5 4.5a4.5 4.5 0 0 1-6.364-6.364l1.757-1.757m13.35-.622 1.757-1.757a4.5 4.5 0 0 0-6.364-6.364l-4.5 4.5a4.5 4.5 0 0 0 1.242 7.244"/></svg>',book:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25"/></svg>',printer:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M6.72 13.829c-.24.03-.48.062-.72.096m.72-.096a42.415 42.415 0 0 1 10.56 0m-10.56 0L6.34 18m10.94-4.171c.24.03.48.062.72.096m-.72-.096L17.66 18m0 0 .229 2.523a1.125 1.125 0 0 1-1.12 1.227H7.231c-.662 0-1.18-.568-1.12-1.227L6.34 18m11.318 0h1.091A2.25 2.25 0 0 0 21 15.75V9.456c0-1.081-.768-2.015-1.837-2.175a48.055 48.055 0 0 0-1.913-.247M6.34 18H5.25A2.25 2.25 0 0 1 3 15.75V9.456c0-1.081.768-2.015 1.837-2.175a48.041 48.041 0 0 1 1.913-.247m10.5 0a48.536 48.536 0 0 0-10.5 0m10.5 0V3.375c0-.621-.504-1.125-1.125-1.125h-8.25c-.621 0-1.125.504-1.125 1.125v3.659M18 10.5h.008v.008H18V10.5Z"/></svg>',bell:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0"/></svg>',chevronLeft:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5"/></svg>',chevronRight:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5"/></svg>',list:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M8.25 6.75h12M8.25 12h12m-12 5.25h12M3.75 6.75h.007v.008H3.75V6.75Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0ZM3.75 12h.007v.008H3.75V12Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm-.375 5.25h.007v.008H3.75v-.008Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"/></svg>'},V=["A","B","C","D","E","F"];let ie=null;function _e(){return{view:"list",step:1,inputMode:"file",settingsGroup:"general",selectedQIdx:0,showAllOverview:!1,search:"",statusFilter:"all",classFilter:"ALL",openMenuExamId:null,ocrProgress:null,ocrPreviews:[],ocrRawText:"",attachKeyName:"",attachKeyMap:{},pdfSheetMode:!1,autoDetectAnswers:!0,autoDetectPassages:!0,editingExamId:null,draft:null}}function Le(e){return(!e.appState.examStudio||typeof e.appState.examStudio!="object")&&(e.appState.examStudio=_e()),e.appState.examStudio}function f(e,t){return e&&typeof e.escapeHtml=="function"?e.escapeHtml(t):String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function xe(e,t){if(e&&typeof e.formatScore=="function")return String(e.formatScore(t)).replace(".",",");const n=Number(t);return(Number.isFinite(n)?n:0).toFixed(1).replace(".",",")}function te(e){return Math.round((Number(e)||0)*100)/100}function ke(e="exam"){return`${e}-${Date.now()}-${Math.random().toString(36).slice(2,6)}`}function le(e){const t=Array.isArray(e?.classInfo?.classes)?e.classInfo.classes:[],n=new Set,a=[],i=s=>{const d=String(s||"").trim();if(!d)return;const h=d.toUpperCase();n.has(h)||(n.add(h),a.push(d))};return t.forEach(i),(e?.students||[]).forEach(s=>i(s?.className)),a}function We(e){const t={};return(Array.isArray(e?.students)?e.students:[]).forEach(a=>{const i=String(a?.className||"").trim().toUpperCase();i&&(t[i]=(t[i]||0)+1)}),t}function Ne(e,t){const n=String(e||"").trim();if(!n||n.toUpperCase()==="ALL"||n.toLowerCase()==="t\u1EA5t c\u1EA3"||n.toLowerCase()==="t\u1EA5t c\u1EA3 l\u1EDBp")return[];const a=new Set,i=[];return n.split(",").map(s=>s.trim().replace(/^lớp\s+/i,"")).filter(s=>s&&s.toUpperCase()!=="ALL"&&s.toLowerCase()!=="t\u1EA5t c\u1EA3 l\u1EDBp").forEach(s=>{const d=t.find(r=>r.toUpperCase()===s.toUpperCase())||s,h=d.toUpperCase();a.has(h)||(a.add(h),i.push(d))}),i}function ce(e){const t=String(e||"").trim();if(!t)return null;const n=t.match(/^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2}))?/);if(n){const i=Number(n[1]),s=Number(n[2])-1,d=Number(n[3]),h=Number(n[4]||0),r=Number(n[5]||0);return new Date(i,s,d,h,r,0,0).getTime()}const a=Date.parse(t);return Number.isFinite(a)?a:null}function Pe(e){const t=String(e||"").trim();if(!t)return"";const n=t.match(/^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2}))?/);if(n){const a=n[4]&&n[5]?` ${n[4]}:${n[5]}`:"";return`${n[3]}/${n[2]}${a}`}return t}function Ue(e,t="start"){const n=String(e||"").trim();if(!n)return null;if(/(Z|[+-]\d{2}:?\d{2})$/i.test(n)){const d=Date.parse(n);return Number.isFinite(d)?d:null}const a=n.match(/^(\d{4})-(\d{2})-(\d{2})[T ](\d{1,2}):(\d{2})(?::(\d{2}))?$/);if(a){const d=Number(a[1]),h=Number(a[2])-1,r=Number(a[3]),l=Number(a[4]),m=Number(a[5]),u=a[6]!==void 0?Number(a[6]):t==="end"?59:0,p=Date.UTC(d,h,r,l,m,u,t==="end"?999:0)-7*3600*1e3;return Number.isFinite(p)?p:null}const i=n.match(/^(\d{4})-(\d{2})-(\d{2})$/);if(i){const d=Number(i[1]),h=Number(i[2])-1,r=Number(i[3]),l=t==="end"?23:0,m=t==="end"?59:0,u=t==="end"?59:0,p=Date.UTC(d,h,r,l,m,u,t==="end"?999:0)-7*3600*1e3;return Number.isFinite(p)?p:null}const s=n.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})(?:[^\d]+(\d{1,2}):(\d{2}))?/);if(s){const d=Number(s[1]),h=Number(s[2])-1,r=Number(s[3]),l=s[4]!==void 0?Number(s[4]):t==="end"?23:0,m=s[5]!==void 0?Number(s[5]):t==="end"?59:0,u=t==="end"?59:0,p=Date.UTC(r,h,d,l,m,u,t==="end"?999:0)-7*3600*1e3;return Number.isFinite(p)?p:null}return ce(n)}function W(e){const t=String(e?.status||"").toLowerCase();return t==="draft"||t==="closed"||t==="published"?t:"published"}function pe(e,t=Date.now()){const n=W(e);if(n==="draft")return"draft";if(n==="closed"||e?.isClosed===!0)return"closed";const a=Ue(e?.closeAt||e?.endAt||e?.deadline,"end");if(a!==null&&t>a)return"expired";const i=Ue(e?.openAt||e?.startAt,"start");return i!==null&&t<i?"upcoming":"published"}function he(e,t=Date.now()){const n=pe(e,t);return n==="draft"?"draft":n==="closed"||n==="expired"?"closed":"published"}function Ct(e){return pe(e)==="published"}function Ze(){return new Date(Date.now()+252e5).toISOString().slice(0,10)}function Je(e,t){const n=String(e?.submittedAt||"").trim();if(!n)return!1;if(n.startsWith(t))return!0;const[a,i,s]=t.split("-");return n.includes(`${s}/${i}/${a}`)}function Se(e,t){return e?.accessMode==="students"?[]:Array.isArray(e?.targetClasses)&&e.targetClasses.length>0?e.targetClasses.map(n=>String(n||"").trim()).filter(Boolean):e?.accessMode==="class"?[]:Ne(e?.targetClass,t||[])}function ue(e,t){const n=t?.accessMode;if(n==="students"){const s=Array.isArray(t?.allowedStudentCodes)?t.allowedStudentCodes:[];return s.length>0?`${s.length} h\u1ECDc sinh`:"ch\u01B0a ch\u1ECDn h\u1ECDc sinh"}const a=le(e.appState?.data),i=Se(t,a);return n==="class"?i.length===0?"ch\u01B0a ch\u1ECDn l\u1EDBp":i.length===1?`L\u1EDBp ${i[0]}`:`L\u1EDBp ${i.join(", ")}`:!n&&i.length>0?i.length===1?`L\u1EDBp ${i[0]}`:`L\u1EDBp ${i.join(", ")}`:"T\u1EA5t c\u1EA3 l\u1EDBp"}function Ye(e,t,n){const a=Array.isArray(t)?t:[],i=e?.accessMode;if(i==="students"){const d=new Set((e?.allowedStudentCodes||[]).map(h=>String(h||"").trim().toUpperCase()));return a.filter(h=>d.has(String(h?.code||"").trim().toUpperCase())).length}const s=Se(e,n);if(i==="class"||s.length>0){if(s.length===0)return 0;const d=new Set(s.map(h=>h.toUpperCase()));return a.filter(h=>d.has(String(h?.className||"").trim().toUpperCase())).length}return a.length}const oe=["a","b","c","d","e","f"];function ge(e){if(e===!0)return"TRUE";if(e===!1)return"FALSE";const t=String(e||"").trim().toUpperCase();return t==="TRUE"||t==="T"||t==="\u0110\xDANG"||t==="DUNG"||t==="\u0110"||t==="A"?"TRUE":t==="FALSE"||t==="F"||t==="SAI"||t==="S"||t==="B"?"FALSE":""}function ne(e){const t=Array.isArray(e)?e.slice(0,6):[],n=t.map((a,i)=>{const s=a&&typeof a=="object"?a:{text:String(a||"")};return{key:oe[i]||String.fromCharCode(97+i),text:String(s.text??""),correct:ge(s.correct)}});for(;n.length<2;){const a=n.length;n.push({key:oe[a]||"b",text:"",correct:""})}return t.length===0?oe.slice(0,4).map(a=>({key:a,text:"",correct:""})):n}function re(e,t,n){const a=e&&typeof e=="object"?e:{};let i=String(a.type||"mcq").toLowerCase();["mcq","fill","tf","tf_group"].includes(i)||(i="mcq");let s=Array.isArray(a.options)?a.options.map(u=>String(u??"")):[],d=[];i==="tf_group"?(d=ne(a.statements),s=[]):i==="tf"?s=s.length>=2?s.slice(0,2):["A. \u0110\xFAng","B. Sai"]:i==="mcq"?s.length<2?s=["A. ","B. ","C. ","D. "]:s.length>6&&(s=s.slice(0,6)):s=[];let h=Array.isArray(a.acceptedAnswers)?a.acceptedAnswers.map(u=>String(u||"").trim()).filter(Boolean):[],r=String(a.correct||"").trim();i==="tf_group"?(r="",h=[]):i==="fill"?(h.length===0&&r&&(h=r.split("|").map(u=>u.trim()).filter(Boolean)),r=h[0]||r||""):(r=r.toUpperCase(),i==="tf"&&(r==="TRUE"||r==="\u0110\xDANG")&&(r="A"),i==="tf"&&(r==="FALSE"||r==="SAI")&&(r="B"));const l=Number(a.points),m=Number.isFinite(l)&&l>=0?te(l):te(n);return{id:t+1,type:i,question:String(a.question||""),options:s,statements:d,correct:r,acceptedAnswers:h,points:m,passageId:String(a.passageId||""),imageUrl:String(a.imageUrl||""),audioUrl:String(a.audioUrl||""),explanation:String(a.explanation||"")}}function fe(e=0,t=1){return{id:e+1,type:"mcq",question:e===0?"She ____ to school every day.":"",options:e===0?["A. go","B. goes","C. going","D. gone"]:["A. ","B. ","C. ","D. "],correct:e===0?"B":"",acceptedAnswers:[],points:te(t),passageId:"",imageUrl:"",audioUrl:"",explanation:""}}function z(){return{id:ke("exam"),title:"",grade:"12",subject:"Ti\u1EBFng Anh",description:"",audioUrl:"",mode:"standard",fileUrl:"",fileType:"",status:"draft",createdAt:new Date().toISOString().slice(0,10),durationMinutes:45,openAt:"",closeAt:"",accessMode:"all",targetClasses:[],targetClass:"T\u1EA5t c\u1EA3 l\u1EDBp",allowedStudentCodes:[],computerLabAutoLogout:!1,maxAttempts:0,password:"",proctorMode:"off",requireStudentVerify:!1,appOnly:!1,shuffleQuestions:!1,hideGroupTitles:!1,revealScoreMode:"immediate",revealAnswersMode:"immediate",revealAnswers:!0,showExplanations:!0,showLeaderboard:!0,autoSyncCourseProgress:!0,scorePolicy:"highest",passages:[],questions:[],_sourceFileName:""}}function De(e,t){const n=z();if(!e||typeof e!="object")return n;const a=le(t.appState?.data),i=Ne(e.targetClass,a);let s=e.accessMode,d=Array.isArray(e.targetClasses)?e.targetClasses.map(v=>String(v||"").trim()).filter(Boolean):[];["all","class","students"].includes(s)?s==="class"&&d.length===0&&i.length>0&&(d=i):Array.isArray(e.allowedStudentCodes)&&e.allowedStudentCodes.length>0?s="students":d.length>0||i.length>0?(s="class",d.length===0&&(d=i)):s="all";const h=Array.isArray(e.questions)?e.questions:[],r=h.length>0?te(10/h.length):1,l=h.map((v,o)=>re(v,o,r)),m=Array.isArray(e.passages)?e.passages.map((v,o)=>({id:String(v?.id||`p-${o+1}`),title:String(v?.title||`\u0110o\u1EA1n v\u0103n ${o+1}`),content:String(v?.content||""),audioUrl:String(v?.audioUrl||""),imageUrl:String(v?.imageUrl||"")})):[],u=["immediate","after_close","never"].includes(e.revealAnswersMode)?e.revealAnswersMode:e.revealAnswers===!1?"never":"immediate",p=["immediate","after_close","never"].includes(e.revealScoreMode)?e.revealScoreMode:"immediate";return{...n,id:String(e.id||n.id),title:String(e.title||""),grade:String(e.grade||"12"),subject:String(e.subject||"Ti\u1EBFng Anh"),description:String(e.description||""),audioUrl:String(e.audioUrl||""),mode:e.mode==="pdf_sheet"?"pdf_sheet":"standard",fileUrl:String(e.fileUrl||""),fileType:String(e.fileType||""),status:W(e),createdAt:String(e.createdAt||n.createdAt),durationMinutes:Number.isFinite(Number(e.durationMinutes))?Number(e.durationMinutes):45,openAt:String(e.openAt||""),closeAt:String(e.closeAt||""),accessMode:s,targetClasses:d,targetClass:String(e.targetClass||""),allowedStudentCodes:Array.isArray(e.allowedStudentCodes)?e.allowedStudentCodes.map(v=>String(v||"").trim()).filter(Boolean):[],computerLabAutoLogout:!!e.computerLabAutoLogout,maxAttempts:Number.isFinite(Number(e.maxAttempts))?Math.max(0,Number(e.maxAttempts)):0,password:String(e.password||""),proctorMode:e.proctorMode==="fullscreen"?"fullscreen":"off",requireStudentVerify:!!e.requireStudentVerify,appOnly:!!e.appOnly,shuffleQuestions:!!e.shuffleQuestions,hideGroupTitles:!!e.hideGroupTitles,revealScoreMode:p,revealAnswersMode:u,revealAnswers:u==="immediate",showExplanations:e.showExplanations!==!1,showLeaderboard:e.showLeaderboard!==!1,autoSyncCourseProgress:e.autoSyncCourseProgress!==!1,scorePolicy:["highest","latest","average","first"].includes(e.scorePolicy)?e.scorePolicy:"highest",passages:m,questions:l,_sourceFileName:String(e._sourceFileName||e.title||"")}}function ve(e){e&&(e.accessMode==="all"?e.targetClass="T\u1EA5t c\u1EA3 l\u1EDBp":e.accessMode==="class"?e.targetClass=e.targetClasses.length>0?e.targetClasses.join(", "):"":e.targetClass=e.allowedStudentCodes.length>0?`${e.allowedStudentCodes.length} h\u1ECDc sinh`:"")}function $e(e,t){const n=t||W(e),a={id:String(e.id||ke("exam")),title:String(e.title||"").trim()||"\u0110\u1EC1 ki\u1EC3m tra Ti\u1EBFng Anh m\u1EDBi",grade:String(e.grade||"12"),subject:String(e.subject||"Ti\u1EBFng Anh").trim()||"Ti\u1EBFng Anh",description:String(e.description||"").trim(),audioUrl:String(e.audioUrl||"").trim(),mode:e.mode==="pdf_sheet"?"pdf_sheet":"standard",fileUrl:String(e.fileUrl||""),fileType:String(e.fileType||""),status:n,createdAt:String(e.createdAt||new Date().toISOString().slice(0,10)),durationMinutes:Math.max(0,parseInt(e.durationMinutes??45,10)||0),openAt:String(e.openAt||""),closeAt:String(e.closeAt||""),accessMode:["all","class","students"].includes(e.accessMode)?e.accessMode:"all",targetClasses:Array.isArray(e.targetClasses)?[...e.targetClasses]:[],targetClass:"",allowedStudentCodes:Array.isArray(e.allowedStudentCodes)?[...e.allowedStudentCodes]:[],computerLabAutoLogout:!!e.computerLabAutoLogout,maxAttempts:Math.max(0,parseInt(e.maxAttempts??0,10)||0),password:String(e.password||""),proctorMode:e.proctorMode==="fullscreen"?"fullscreen":"off",requireStudentVerify:!!e.requireStudentVerify,appOnly:!!e.appOnly,shuffleQuestions:!!e.shuffleQuestions,hideGroupTitles:!!e.hideGroupTitles,revealScoreMode:e.revealScoreMode||"immediate",revealAnswersMode:e.revealAnswersMode||"immediate",revealAnswers:(e.revealAnswersMode||"immediate")==="immediate",showExplanations:e.showExplanations!==!1,showLeaderboard:e.showLeaderboard!==!1,autoSyncCourseProgress:e.autoSyncCourseProgress!==!1,scorePolicy:e.scorePolicy||"highest",passages:(e.passages||[]).map((i,s)=>({id:String(i.id||`p-${s+1}`),title:String(i.title||`\u0110o\u1EA1n v\u0103n ${s+1}`),content:String(i.content||""),audioUrl:String(i.audioUrl||""),imageUrl:String(i.imageUrl||"")})),questions:(e.questions||[]).map((i,s)=>re(i,s,i?.points??.25))};return ve(a),a.description||(a.description=a.mode==="pdf_sheet"?`\u0110\u1EC1 PDF/\u1EA2nh (${a.questions.length} c\xE2u): Nh\xECn \u0111\u1EC1 v\xE0 t\xF4 \u0111\xE1p \xE1n.`:`\u0110\u1EC1 g\u1ED3m ${a.questions.length} c\xE2u h\u1ECFi.`),a}function me(e){if(!e)return!1;const t=String(e.type||"mcq").toLowerCase();if(t==="tf_group")return Array.isArray(e.statements)&&e.statements.length>=2&&e.statements.every(s=>s.correct==="TRUE"||s.correct==="FALSE");if(t==="fill")return Array.isArray(e.acceptedAnswers)&&e.acceptedAnswers.some(d=>String(d||"").trim())||!!String(e.correct||"").trim();if(t==="tf")return["A","B","TRUE","FALSE","\u0110\xDANG","SAI"].includes(String(e.correct||"").trim().toUpperCase());const n=String(e.correct||"").trim().toUpperCase();if(!n)return!1;const a=Math.max(3,(e.options||[]).length-1),i=V.indexOf(n);return i>=0&&i<=a}function Fe(e){const t=Array.isArray(e?.questions)?e.questions:[],n=Array.isArray(e?.passages)?e.passages:[];let a=0,i=0,s=0,d=0,h=0;const r=[],l=[];return t.forEach((m,u)=>{const p=String(m?.type||"mcq").toLowerCase();p==="fill"?i+=1:p==="tf"?s+=1:p==="tf_group"?d+=1:a+=1,me(m)?h+=1:(r.push(u),l.push(u+1))}),{total:t.length,mcqCount:a,fillCount:i,tfCount:s,tfGroupCount:d,passageCount:n.length,answeredCount:h,missingIndices:r,missingNumbers:l}}function Y(e,t){const n=String(e??"").trim(),a=V[t]||"A",i=new RegExp(`^${a}(?:[.):\\-]\\s*|$)`,"i");return i.test(n)?n.replace(i,"").trim():n.replace(/^[A-F][.):\-]\s*/i,"").trim()}function Qe(e,t,n){const a=String(t||"").trim();return n&&!a?e:`${e}. ${a}`}function Ae(e){return`${N.location?.origin||""}/lop-hoc/?exam=${encodeURIComponent(e||"")}`}function Ce(e,t){return t.editingExamId&&(e.appState?.data?.exams||[]).find(n=>n.id===t.editingExamId)||null}function Ee(e,t){return t?(e.appState?.data?.submissions||[]).filter(n=>n.examId===t).length:0}async function et(e,t,n){if(e&&typeof e.apiFetch=="function")return await e.apiFetch(t,{method:"POST",body:n});const a={"Content-Type":"application/json"},i=e?.appState?.sessionToken;i&&(a.Authorization=`Bearer ${i}`);const s=await fetch(t,{method:"POST",headers:a,body:JSON.stringify(n||{})}),d=await s.json().catch(()=>({}));return!s.ok&&!d.error?{ok:!1,status:s.status,error:`HTTP ${s.status}`}:d}function Te(e,t,n="\u0110\xE3 sao ch\xE9p link l\xE0m b\xE0i!"){const a=String(t||"");a&&(navigator.clipboard&&typeof navigator.clipboard.writeText=="function"?navigator.clipboard.writeText(a).then(()=>e.showToast(n,"success")).catch(()=>Re(e,a,n)):Re(e,a,n))}function Re(e,t,n){try{const a=document.createElement("textarea");a.value=t,a.style.position="fixed",a.style.opacity="0",document.body.appendChild(a),a.select(),document.execCommand("copy"),a.remove(),e.showToast(n,"success")}catch{e.showToast("Kh\xF4ng th\u1EC3 sao ch\xE9p t\u1EF1 \u0111\u1ED9ng, vui l\xF2ng copy th\u1EE7 c\xF4ng.","warning")}}function de(e,t,n){if(!e.appState.data)return null;Array.isArray(e.appState.data.exams)||(e.appState.data.exams=[]);const a=t.draft||z(),i=Ce(e,t),s=i?Ee(e,i.id):0;if(i&&s>0){const r=Number(i.durationMinutes||0);r>0&&Number(a.durationMinutes||0)<r&&(a.durationMinutes=r);const l=ce(i.closeAt),m=ce(a.closeAt);l!==null&&m!==null&&m<l&&(a.closeAt=i.closeAt)}const d=$e(a,n),h=e.appState.data.exams.findIndex(r=>r.id===d.id);return h>=0?e.appState.data.exams[h]=d:e.appState.data.exams.unshift(d),t.editingExamId=d.id,t.draft=De(d,e),d}async function Ie(e,t,n,a,i=!1){if(t._isSaving)return!1;t._isSaving=!0;try{if(!de(e,t,n))return!1;const d=await e.saveState();return d&&(i&&(t.view="list",t.editingExamId=null,t.draft=null),typeof e.persistSession=="function"&&e.persistSession(),e.render(),a&&e.showToast(a,"success")),d}finally{t._isSaving=!1}}function je(e,t,n){const a=t.draft;if(!a||!Array.isArray(a.questions)||a.questions.length===0)return 0;const i=a.questions.length,s={};N.MS_MAI_PARSER&&typeof N.MS_MAI_PARSER.parseQuickAnswerKey=="function"&&Object.assign(s,N.MS_MAI_PARSER.parseQuickAnswerKey(n,i)||{});const d=String(n||"").split(/\r?\n/);for(const r of d){const l=r.trim();if(!l)continue;const m=l.match(/^(?:Câu\s*)?(\d{1,3})\s*[:.\-]\s*(.+)$/i);if(m){const p=parseInt(m[1],10),v=m[2].trim();if(p>=1&&p<=i){const o=a.questions[p-1];if(o&&o.type==="fill"){s[p]=v;continue}if(o&&o.type==="tf_group"){s[p]=v;continue}if(o&&o.type==="tf"){const T=v.toUpperCase();T==="\u0110\xDANG"||T==="TRUE"||T==="T"||T==="A"?s[p]="A":(T==="SAI"||T==="FALSE"||T==="F"||T==="B")&&(s[p]="B");continue}if(/^[A-F]$/i.test(v)){s[p]=v.toUpperCase();continue}}}const u=l.matchAll(/(?:^|[^\p{L}\p{N}_])(\d{1,3})\s*[.):\-]?\s*([EF])(?![\p{L}\p{N}_])/giu);for(const p of u){const v=parseInt(p[1],10);v>=1&&v<=i&&(s[v]=p[2].toUpperCase())}}let h=0;return Object.keys(s).forEach(r=>{const l=parseInt(r,10),m=a.questions[l-1],u=String(s[r]||"").trim();if(!(!m||!u))if(m.type==="fill")m.acceptedAnswers=u.split("|").map(p=>p.trim()).filter(Boolean),m.correct=m.acceptedAnswers[0]||"",h+=1;else if(m.type==="tf"){const p=u.toUpperCase();m.correct=p==="B"||p==="FALSE"||p==="SAI"?"B":"A",h+=1}else if(m.type==="tf_group"){const p=ne(m.statements);let v=!1;const o=u.matchAll(/(?:^|[^\p{L}\p{N}_])([a-f])\s*(?:[.):\-=>]+|\s+)\s*(Đúng|Sai|Đ|S|True|False|T|F)(?![\p{L}\p{N}_])/giu);for(const T of o){const k=T[1].toLowerCase(),c=ge(T[2]),w=p.find(y=>y.key===k);w&&c&&(w.correct=c,v=!0)}if(!v){const T=u.split(/[\s,;|\-–—/]+/).map(k=>ge(k)).filter(Boolean);if(T.length>=2)T.forEach((k,c)=>{c<p.length&&(p[c].correct=k,v=!0)});else{const k=u.replace(/\s+/g,"");/^[ĐSđsTFtf]{2,6}$/u.test(k)&&Array.from(k).forEach((c,w)=>{const y=ge(c);y&&w<p.length&&(p[w].correct=y,v=!0)})}}v&&(m.statements=p,h+=1)}else{const p=u.toUpperCase(),v=Math.max(3,(m.options||[]).length-1),o=V.indexOf(p);o>=0&&o<=v&&(m.correct=p,h+=1)}}),h}function Me(e,t,n,a=""){t.draft||(t.draft=z());const i=N.MS_MAI_PARSER;let s=null;i&&typeof i.parseExamDocument=="function"?s=i.parseExamDocument(n,{autoDetectAnswers:t.autoDetectAnswers!==!1,autoDetectPassages:t.autoDetectPassages!==!1,totalScore:10,keyMap:t.attachKeyMap&&Object.keys(t.attachKeyMap).length?t.attachKeyMap:null}):i&&typeof i.parseExamText=="function"&&(s={questions:i.parseExamText(n)||[],passages:[]});const d=Array.isArray(s?.questions)?s.questions:[];if(d.length===0)return 0;const h=te(10/d.length);return t.draft.mode="standard",t.draft.fileUrl="",t.draft.fileType="",t.draft.passages=Array.isArray(s?.passages)?s.passages.map((r,l)=>({id:String(r?.id||`p-${l+1}`),title:String(r?.title||`\u0110o\u1EA1n v\u0103n ${l+1}`),content:String(r?.content||""),audioUrl:String(r?.audioUrl||""),imageUrl:String(r?.imageUrl||"")})):[],t.draft.questions=d.map((r,l)=>re(r,l,h)),t.attachKeyMap&&Object.keys(t.attachKeyMap).length>0&&Object.keys(t.attachKeyMap).forEach(r=>{const l=parseInt(r,10),m=t.draft.questions[l-1],u=String(t.attachKeyMap[r]||"").trim();!m||!u||(m.type==="fill"?(m.acceptedAnswers=u.split("|").map(p=>p.trim()).filter(Boolean),m.correct=m.acceptedAnswers[0]||""):m.correct=u.toUpperCase())}),a&&a.trim()&&je(e,t,a),t.draft.questions.length}function tt(e,t=10){const n=Array.isArray(e)?e.length:0;if(n===0)return;const a=Math.round(t*100),i=Math.floor(a/n),s=a-i*n;for(let d=0;d<n;d+=1){const h=i+(d>=n-s?1:0);e[d].points=Number((h/100).toFixed(2))}}function nt(e){if(!Array.isArray(e)||e.length===0)return!0;let t=0,n=1/0,a=-1/0;for(let i=0;i<e.length;i+=1){const s=Number(e[i]?.points);if(!Number.isFinite(s)||s<0)return!1;t+=s,s<n&&(n=s),s>a&&(a=s)}return Math.abs(t-10)<=.15&&a-n<=.05}function be(e,t,n,a="end"){if(!e)return 0;Array.isArray(e.questions)||(e.questions=[]);const i=Array.isArray(n)?n.filter(Boolean):[];if(i.length===0)return 0;const s=nt(e.questions),d=Number(e.questions[t.selectedQIdx]?.points),h=Number.isFinite(d)&&d>0?te(d):.25,r=a==="after"?Math.min(e.questions.length,Math.max(0,(t.selectedQIdx??0)+1)):e.questions.length,l=i.map((m,u)=>re(m,r+u,h));return e.questions.splice(r,0,...l),e.questions.forEach((m,u)=>{m.id=u+1}),s&&tt(e.questions,10),t.selectedQIdx=r,t.showAllOverview=!1,l.length}function He(e){const t=String(e||"").trim();return t?!!(/(?:^|[\s\n])\*?A[.):]\s*\S[\s\S]*?(?:\s|\n)\*?B[.):]\s*\S/i.test(t)||/(?:^|[.?!:\s\n])\*?A(?:\s+[A-Za-z0-9"'(\u00C0-\u1EF9]|\s*[.):]\s*\S)[\s\S]*?\s+\*?B[.)]\s+\S[\s\S]*?\s+\*?C[.)]\s+\S/.test(t)||/(?:^|[.?!:\s\n])\*?A[.)]\s+\S[\s\S]*?\s+\*?B\s+\S[\s\S]*?\s+\*?C[.)]\s+\S/.test(t)):!1}function at(e){return!Array.isArray(e)||e.length===0?!0:e.every((t,n)=>{const a=Y(t,n);return!a||/^\(Đáp án [A-F]\)$/i.test(a)})}function ye(e,t){const n=String(e||"").replace(/\r\n/g,`
`).replace(/\r/g,`
`).split(`
`).map(m=>m.trim()).filter(Boolean),a=/^\[(?:Adapted|Source|Nguồn)[^\]]*\]_?$/i;let i="";const s=[];n.forEach(m=>{a.test(m)?i=m.replace(/_+$/,""):s.push(m)});const d=s.some(m=>/(?:^|\s)[a-f][.)]\s+\S/i.test(m));let h=s;if(!d&&s.length>0){let m=0;const u=[];s.length>=3&&/^(?:Mark\s+the\s+letter|Rearrange|Put\s+the\s+following|Arrange|Sắp\s+xếp|Question\s*\d+|Câu\s*\d+)/i.test(s[0])&&(u.push(s[0]),m=1);const p=["a","b","c","d","e","f","g","h"],v=s.slice(m).map((o,T)=>{const k=o.replace(/^(?:[-•*]|\d{1,2}[.)])\s+/,"").trim();return`${p[T]||String.fromCharCode(97+T)}. ${k}`});h=[...u,...v]}const r=String(t||"").trim();let l=i;return r&&(l=/^\[.*\]$/.test(r)?r:`[Adapted from ${r}]`),l&&h.push(l),h.join(`
`)}function we(e,t,n){const a=String(e||""),i=a.match(/(?:from\s+|từ\s+(?:câu\s+)?|questions?\s+|câu\s+)(\d{1,3})\s*(?:[-–—~]|to|đến)\s*(\d{1,3})/i);if(i){const r=Math.max(1,Math.min(n,parseInt(i[1],10)||t)),l=Math.max(r,Math.min(n,parseInt(i[2],10)||r));return{start:r,end:l}}const s=[],d=/(?:\((\d{1,2})\)\s*(?:_{2,}|\.{4,}|…{2,})|\[\s*(\d{1,2})\s*\]\s*(?:_{2,}|\.{4,}|…{2,}))/g;let h;for(;(h=d.exec(a))!==null;){const r=parseInt(h[1]||h[2],10);r>=1&&r<=n&&s.push(r)}if(s.length>=2){const r=Math.min(...s),l=Math.max(...s);return{start:r,end:Math.max(r,Math.min(n,l))}}return null}function Oe(e){const t=String(e||"").replace(/\r\n/g,`
`).replace(/\r/g,`
`).split(`
`).map(r=>r.trim()),n=/^\s*(?:Question|Câu|Q)\s*\d{1,3}\s*[:.\-)]*\s*/i,a=/^(?:Exercise\s*\d+|Task\s*\d+|Part\s*[IVXLCDM\d]+|Bài\s*\d+)\s*[:.\-]?\s*(?:Mark\s+the\s+letter|Read\s+the\s+following|Choose|Complete|Đọc)/i,i=/^(?:Read\s+the\s+following\s+(?:passage|text|article|advertisement|announcement|leaflet|notice|email|letter|dialogue|extract|brochure)|Đọc\s+(?:đoạn\s+văn|bài\s+đọc|văn\s+bản))/i,s=[];let d="";for(let r=0;r<t.length;r+=1){const l=t[r];if(n.test(l))break;if(!l){s.length>0&&s[s.length-1]!==""&&s.push("");continue}s.length===0&&(a.test(l)||i.test(l))||(!d&&s.length===0&&l.length<=75&&!/[.?!]$/.test(l)&&!/_{2,}/.test(l)&&(d=l.replace(/^["“']|["”']$/g,"").trim()),s.push(l))}const h=s.join(`
`).replace(/\n{3,}/g,`

`).trim();return{title:d,content:h}}function it(e,t,n,a,i,s,d=Date.now()){const h=W(n),r=pe(n,d),l=!!(n.audioUrl||n.ttsAudioScript),m=Array.isArray(n.questions)?n.questions.length:0,u=Number(n.durationMinutes||0),p=ue(e,n),v=n.closeAt?` \xB7 h\u1EA1n ${Pe(n.closeAt)}`:"",o=l?" \xB7 c\xF3 file nghe":"",T=n.mode==="pdf_sheet"?" \xB7 PDF/\u1EA2nh":"",k=i.filter(g=>g.examId===n.id),c=new Set(k.map(g=>String(g.studentCode||"").toUpperCase()).filter(Boolean)),w=Ye(n,s,a),y=k.length>0?k.reduce((g,b)=>g+(Number(b.score)||0),0)/k.length:0,S=r==="upcoming"?'<span class="eadmin-status-pill is-upcoming">S\u1EAFp m\u1EDF</span>':r==="expired"?'<span class="eadmin-status-pill is-closed is-expired">H\u1EBFt h\u1EA1n</span>':r==="draft"?'<span class="eadmin-status-pill is-draft">B\u1EA3n nh\xE1p</span>':r==="closed"?'<span class="eadmin-status-pill is-closed">\u0110\xE3 \u0111\xF3ng</span>':'<span class="eadmin-status-pill is-published">\u0110\xE3 xu\u1EA5t b\u1EA3n</span>',I=l?'<span class="eadmin-status-pill is-audio">Audio</span>':"",U=r==="draft"&&k.length===0?`<div class="eadmin-row-stats">
           <div class="eadmin-row-stat-main">Ch\u01B0a giao</div>
           <div class="eadmin-row-stat-sub">cho h\u1ECDc sinh</div>
         </div>`:`<div class="eadmin-row-stats">
           <div class="eadmin-row-stat-main"><strong class="tabular-nums">${c.size}/${w}</strong> \u0111\xE3 l\xE0m</div>
           <div class="eadmin-row-stat-sub">${k.length>0?`\u0110i\u1EC3m TB <span class="tabular-nums">${xe(e,y)}</span>`:"Ch\u01B0a c\xF3 b\xE0i n\u1ED9p"}</div>
         </div>`,$=t.openMenuExamId===n.id,D=h==="published"?"\u0110\xF3ng \u0111\u1EC1":"M\u1EDF \u0111\u1EC1";return`
      <div class="eadmin-exam-row" data-eadmin-row="${f(e,n.id)}">
        <div class="eadmin-icon-box ${l?"is-audio":"is-doc"}" aria-hidden="true">
          ${l?P.headphones:P.clipboard}
        </div>

        <div class="eadmin-row-main" data-eadmin-open-row="${f(e,n.id)}" role="button" tabindex="0">
          <div class="eadmin-row-title">${f(e,n.title||"\u0110\u1EC1 thi ch\u01B0a \u0111\u1EB7t t\xEAn")}</div>
          <div class="eadmin-row-meta tabular-nums">
            ${m} c\xE2u \xB7 ${u>0?`${u} ph\xFAt`:"Kh\xF4ng gi\u1EDBi h\u1EA1n"} \xB7 ${f(e,p)}${f(e,v)}${f(e,o)}${f(e,T)}
          </div>
        </div>

        <div class="eadmin-row-pills">
          ${S}
          ${I}
        </div>

        ${U}

        <div class="eadmin-row-actions">
          <button type="button" class="eadmin-link-btn" data-eadmin-copy-link="${f(e,n.id)}" title="Sao ch\xE9p link l\xE0m b\xE0i">
            ${P.copy}
            <span>Link</span>
          </button>
          <div class="eadmin-more-wrap">
            <button
              type="button"
              class="eadmin-more-btn"
              data-eadmin-menu-toggle="${f(e,n.id)}"
              aria-label="Thao t\xE1c kh\xE1c cho ${f(e,n.title)}"
              aria-expanded="${$?"true":"false"}"
              aria-haspopup="menu"
            >
              ${P.more}
            </button>
            ${$?`
              <div class="eadmin-dropdown-menu" role="menu">
                <button type="button" class="eadmin-dropdown-item" role="menuitem" data-eadmin-menu-action="edit" data-exam-id="${f(e,n.id)}">Ch\u1EC9nh s\u1EEDa \u0111\u1EC1</button>
                <button type="button" class="eadmin-dropdown-item" role="menuitem" data-eadmin-menu-action="duplicate" data-exam-id="${f(e,n.id)}">Nh\xE2n b\u1EA3n \u0111\u1EC1</button>
                <button type="button" class="eadmin-dropdown-item" role="menuitem" data-eadmin-menu-action="preview" data-exam-id="${f(e,n.id)}">Xem th\u1EED nh\u01B0 h\u1ECDc sinh</button>
                <button type="button" class="eadmin-dropdown-item" role="menuitem" data-eadmin-menu-action="grades" data-exam-id="${f(e,n.id)}">Xem b\u1EA3ng \u0111i\u1EC3m</button>
                <div class="eadmin-dropdown-sep" aria-hidden="true"></div>
                <button type="button" class="eadmin-dropdown-item" role="menuitem" data-eadmin-menu-action="toggle_status" data-exam-id="${f(e,n.id)}">${D}</button>
                <button type="button" class="eadmin-dropdown-item is-danger" role="menuitem" data-eadmin-menu-action="delete" data-exam-id="${f(e,n.id)}">X\xF3a \u0111\u1EC1</button>
              </div>
            `:""}
          </div>
        </div>
      </div>
    `}function Ke(e,t){const n=e.appState?.data||{},a=Array.isArray(n.exams)?n.exams:[],i=Array.isArray(n.submissions)?n.submissions:[],s=Array.isArray(n.students)?n.students:[],d=le(n),h=String(t.search||"").trim().toLowerCase(),r=t.statusFilter||"all",l=t.classFilter||"ALL",m=Date.now(),u=a.filter(p=>{if(r!=="all"&&he(p,m)!==r)return!1;if(l!=="ALL"){const v=Se(p,d);if(p.accessMode==="students"||v.length>0&&!v.some(o=>o.toUpperCase()===l.toUpperCase()))return!1}return!(h&&!`${p.title||""} ${p.subject||""} ${ue(e,p)}`.toLowerCase().includes(h))});return u.length===0?`
        <div class="eadmin-empty">
          <div aria-hidden="true">${P.clipboard}</div>
          <div class="eadmin-card-title">${a.length===0?"Ch\u01B0a c\xF3 \u0111\u1EC1 thi n\xE0o":"Kh\xF4ng t\xECm th\u1EA5y \u0111\u1EC1 thi ph\xF9 h\u1EE3p"}</div>
          <div class="eadmin-card-sub">${a.length===0?'B\u1EA5m "+ T\u1EA1o \u0111\u1EC1 thi m\u1EDBi" \u0111\u1EC3 t\u1EA3i file Word, PDF, \u1EA3nh ch\u1EE5p \u0111\u1EC1 ho\u1EB7c so\u1EA1n \u0111\u1EC1 m\u1EDBi.':"Th\u1EED thay \u0111\u1ED5i t\u1EEB kh\xF3a t\xECm ki\u1EBFm ho\u1EB7c b\u1ED9 l\u1ECDc tr\u1EA1ng th\xE1i / l\u1EDBp."}</div>
        </div>
      `:u.map(p=>it(e,t,p,d,i,s,m)).join("")}function st(e,t){const n=e.appState?.data||{},a=Array.isArray(n.exams)?n.exams:[],i=Array.isArray(n.submissions)?n.submissions:[],s=le(n),d=Date.now(),h=a.length,r=a.filter(c=>pe(c,d)==="published").length,l=Ze(),m=i.filter(c=>Je(c,l)).length,u=i.length>0?i.reduce((c,w)=>c+(Number(w.score)||0),0)/i.length:0,p=a.length,v=a.filter(c=>he(c,d)==="published").length,o=a.filter(c=>he(c,d)==="draft").length,T=a.filter(c=>he(c,d)==="closed").length,k=[{key:"all",label:"T\u1EA5t c\u1EA3",count:p},{key:"published",label:"\u0110\xE3 xu\u1EA5t b\u1EA3n",count:v},{key:"draft",label:"B\u1EA3n nh\xE1p",count:o},{key:"closed",label:"\u0110\xE3 \u0111\xF3ng",count:T}];return`
      <div class="eadmin-shell">
        <header class="eadmin-header">
          <div class="eadmin-header-text mob-hide">
            <h1 class="eadmin-title">\u0110\u1EC1 thi</h1>
            <p class="eadmin-subtitle">T\u1EA1o, giao v\xE0 theo d\xF5i k\u1EBFt qu\u1EA3 l\xE0m b\xE0i c\u1EE7a h\u1ECDc sinh</p>
          </div>
          <div class="eadmin-header-actions">
            <button type="button" id="eadmin-btn-create" class="eadmin-btn-primary">
              ${P.plus}
              <span>T\u1EA1o \u0111\u1EC1 thi m\u1EDBi</span>
            </button>
          </div>
        </header>

        <section class="eadmin-kpi-grid" aria-label="Th\u1ED1ng k\xEA nhanh \u0111\u1EC1 thi">
          <div class="eadmin-kpi-card">
            <div class="eadmin-kpi-val tabular-nums">${h}</div>
            <div class="eadmin-kpi-label"><span class="mob-hide">T\u1ED5ng s\u1ED1 \u0111\u1EC1</span><span class="mob-only">T\u1ED5ng \u0111\u1EC1</span></div>
          </div>
          <div class="eadmin-kpi-card">
            <div class="eadmin-kpi-val tabular-nums">${r}</div>
            <div class="eadmin-kpi-label"><span class="mob-hide">\u0110ang m\u1EDF cho h\u1ECDc sinh</span><span class="mob-only">\u0110ang m\u1EDF</span></div>
          </div>
          <div class="eadmin-kpi-card">
            <div class="eadmin-kpi-val tabular-nums">${m}</div>
            <div class="eadmin-kpi-label"><span class="mob-hide">B\xE0i l\xE0m h\xF4m nay</span><span class="mob-only">H\xF4m nay</span></div>
          </div>
          <div class="eadmin-kpi-card">
            <div class="eadmin-kpi-val tabular-nums">${i.length>0?xe(e,u):"0,0"}</div>
            <div class="eadmin-kpi-label"><span class="mob-hide">\u0110i\u1EC3m trung b\xECnh</span><span class="mob-only">\u0110i\u1EC3m TB</span></div>
          </div>
        </section>

        <section class="eadmin-filter-bar" aria-label="T\xECm ki\u1EBFm v\xE0 l\u1ECDc \u0111\u1EC1 thi">
          <div class="eadmin-search-class-row">
            <div class="eadmin-search-wrap">
              <span class="eadmin-search-icon" aria-hidden="true">${P.search}</span>
              <input
                id="eadmin-search-input"
                type="search"
                class="eadmin-search-input"
                placeholder="T\xECm theo t\xEAn \u0111\u1EC1 thi..."
                value="${f(e,t.search||"")}"
              />
            </div>

            <select id="eadmin-class-filter" class="eadmin-select eadmin-filter-select" aria-label="L\u1ECDc theo l\u1EDBp">
              <option value="ALL" ${t.classFilter==="ALL"?"selected":""}>L\u1EDBp</option>
              ${s.map(c=>`
                <option value="${f(e,c)}" ${t.classFilter===c?"selected":""}>L\u1EDBp ${f(e,c)}</option>
              `).join("")}
            </select>
          </div>

          <div class="eadmin-filter-pills mob-chip-rail" role="tablist" aria-label="L\u1ECDc theo tr\u1EA1ng th\xE1i">
            ${k.map(c=>`
              <button
                type="button"
                role="tab"
                aria-selected="${t.statusFilter===c.key?"true":"false"}"
                data-eadmin-status="${c.key}"
                class="eadmin-filter-pill ${t.statusFilter===c.key?"is-active":""}"
              >
                <span>${c.label}</span>
                <span class="tabular-nums">${c.count}</span>
              </button>
            `).join("")}
          </div>
        </section>

        <section id="eadmin-exam-list" class="eadmin-exam-list" aria-label="Danh s\xE1ch \u0111\u1EC1 thi">
          ${Ke(e,t)}
        </section>
      </div>
    `}function ot(e){const t=[{num:1,label:"T\u1EA3i \u0111\u1EC1 l\xEAn"},{num:2,label:"Ki\u1EC3m tra & nh\u1EADp \u0111\xE1p \xE1n"},{num:3,label:"C\xE0i \u0111\u1EB7t \u0111\u1EC1 thi"},{num:4,label:"Ho\xE0n t\u1EA5t & giao b\xE0i"}],n=!!e.draft?.questions?.length;return`
      <nav class="eadmin-stepper" aria-label="C\xE1c b\u01B0\u1EDBc t\u1EA1o \u0111\u1EC1 thi">
        ${t.map(a=>{const i=a.num<e.step,s=a.num===e.step,d=i?"is-done":s?"is-active":"is-upcoming",h=a.num===1||n||a.num<=e.step;return`
              <button
                type="button"
                data-eadmin-goto-step="${a.num}"
                ${h?"":"disabled"}
                class="eadmin-step-item ${d}"
                aria-current="${s?"step":"false"}"
              >
                <span class="eadmin-step-num" aria-hidden="true">${i?P.check:a.num}</span>
                <span>${a.label}</span>
              </button>
            `}).join("")}
      </nav>
    `}function Z(e,t,n,a){return`
      <div class="eadmin-toggle-row">
        <div class="eadmin-toggle-text">
          <div class="eadmin-toggle-title">${t}</div>
          ${n?`<div class="eadmin-toggle-sub">${n}</div>`:""}
        </div>
        <button
          type="button"
          id="${e}"
          role="switch"
          aria-checked="${a?"true":"false"}"
          class="eadmin-switch ${a?"is-on":""}"
        >
          <span class="eadmin-switch-knob"></span>
        </button>
      </div>
    `}function rt(e,t){const n=t.inputMode||"file",a=[{key:"file",icon:P.upload,title:"T\u1EA3i file \u0111\u1EC1",sub:"Word, PDF ho\u1EB7c \u1EA3nh ch\u1EE5p \u0111\u1EC1",tone:"is-rose"},{key:"paste",icon:P.lines,title:"D\xE1n v\u0103n b\u1EA3n",sub:"Copy \u0111\u1EC1 t\u1EEB Word ho\u1EB7c web r\u1ED3i d\xE1n",tone:"is-sky"},{key:"manual",icon:P.pen,title:"So\u1EA1n t\u1EEBng c\xE2u",sub:"Nh\u1EADp tr\u1EF1c ti\u1EBFp ho\u1EB7c l\u1EA5y t\u1EEB ng\xE2n h\xE0ng \u0111\u1EC1",tone:"is-mint"}],i=t.ocrProgress,s=Array.isArray(t.ocrPreviews)?t.ocrPreviews:[],d=!!String(t.ocrRawText||"").trim();let h="";if(n==="file"){const r=t.pdfSheetMode?`
          <div class="space-y-3 p-4 rounded-2xl border" style="border-color:var(--eadmin-border-strong);background:var(--eadmin-surface-2)">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div class="eadmin-toggle-title">Ch\u1EBF \u0111\u1ED9 PDF / \u1EA2nh + Phi\u1EBFu t\xF4 nhanh</div>
                <div class="eadmin-toggle-sub">H\u1ECDc sinh xem file \u0111\u1EC1 PDF/\u1EA2nh g\u1ED1c v\xE0 t\xF4 \u0111\xE1p \xE1n nhanh b\xEAn c\u1EA1nh.</div>
              </div>
              <button type="button" id="eadmin-toggle-pdf-sheet" class="text-xs font-bold underline cursor-pointer" style="color:var(--eadmin-primary)">
                \u2190 T\xE1ch c\xE2u t\u1EF1 \u0111\u1ED9ng
              </button>
            </div>
            <div class="eadmin-field-grid">
              <div class="eadmin-field">
                <label for="eadmin-pdf-sheet-file" class="eadmin-field-label">File PDF ho\u1EB7c \u1EA3nh ch\u1EE5p \u0111\u1EC1</label>
                <input id="eadmin-pdf-sheet-file" type="file" accept=".pdf,.png,.jpg,.jpeg,.webp" class="text-xs w-full" />
                ${t.draft?.fileUrl?`<p class="eadmin-field-hint">\u0110\xE3 t\u1EA3i s\u1EB5n: ${f(e,t.draft._sourceFileName||t.draft.fileUrl)}</p>`:""}
              </div>
              <div class="eadmin-field">
                <label for="eadmin-pdf-sheet-count" class="eadmin-field-label">S\u1ED1 c\xE2u h\u1ECFi</label>
                <input id="eadmin-pdf-sheet-count" type="number" min="1" max="120" value="${f(e,String(t.draft?.questions?.length||40))}" class="eadmin-input tabular-nums" />
              </div>
            </div>
            <div class="eadmin-field">
              <label for="eadmin-pdf-sheet-key" class="eadmin-field-label">Chu\u1ED7i \u0111\xE1p \xE1n nhanh (kh\xF4ng b\u1EAFt bu\u1ED9c)</label>
              <input id="eadmin-pdf-sheet-key" type="text" placeholder="VD: 1A 2B 3C 4D 5A..." value="${f(e,t._pdfQuickKey||"")}" class="eadmin-input" />
            </div>
            <div>
              <button type="button" id="eadmin-btn-create-pdf-sheet" class="eadmin-btn-primary">T\u1EA1o phi\u1EBFu t\xF4 &amp; ti\u1EBFp t\u1EE5c \u2192</button>
            </div>
          </div>
        `:`
          <div id="eadmin-dropzone" class="eadmin-dropzone" tabindex="0">
            <input id="eadmin-file-input" type="file" multiple accept=".docx,.pdf,.jpg,.jpeg,.png,.webp,.txt" class="hidden" />
            <div class="eadmin-dropzone-icon" aria-hidden="true">${P.upload}</div>
            <div class="eadmin-dropzone-title">K\xE9o th\u1EA3 file v\xE0o \u0111\xE2y ho\u1EB7c ch\u1ECDn file</div>
            <div class="eadmin-dropzone-sub">H\u1ED7 tr\u1EE3 .docx, .pdf, .jpg, .png. T\u1ED1i \u0111a 20 MB</div>
            <button type="button" id="eadmin-btn-pick-files" class="eadmin-btn-primary mt-1">
              ${P.upload}
              <span>Ch\u1ECDn file t\u1EEB m\xE1y</span>
            </button>
            <button type="button" id="eadmin-toggle-pdf-sheet" class="text-xs font-bold underline cursor-pointer mt-1" style="color:var(--eadmin-primary)">
              Ho\u1EB7c d\xF9ng ch\u1EBF \u0111\u1ED9 PDF/\u1EA2nh + Phi\u1EBFu t\xF4
            </button>
          </div>
        `,l=i||s.length>0||d?`
            <div class="eadmin-ocr-box">
              ${i?`
                <div class="eadmin-ocr-head">
                  <span id="eadmin-ocr-progress-msg">${f(e,i.message||"\u0110ang nh\u1EADn di\u1EC7n...")}</span>
                  <span id="eadmin-ocr-progress-pct" class="tabular-nums">${Math.round(i.pct||0)}%</span>
                </div>
                <div class="eadmin-ocr-progress-bar">
                  <div id="eadmin-ocr-progress-fill" class="eadmin-ocr-progress-fill" style="width:${Math.max(4,Math.min(100,Math.round(i.pct||0)))}%"></div>
                </div>
              `:""}
              ${s.length>0?`
                <div class="eadmin-thumb-strip">
                  ${s.map(p=>`
                    <div class="eadmin-thumb-item" title="${f(e,p.name||"Trang \u0111\u1EC1")}">
                      ${p.previewUrl?`<img src="${f(e,p.previewUrl)}" alt="${f(e,p.name||"Trang \u0111\u1EC1")}" />`:""}
                    </div>
                  `).join("")}
                </div>
              `:""}
              ${d&&!i?`
                <div class="eadmin-field">
                  <div class="flex flex-wrap items-center justify-between gap-2">
                    <label for="eadmin-ocr-raw-preview" class="eadmin-field-label">V\u0103n b\u1EA3n tr\xEDch xu\u1EA5t (c\xF3 th\u1EC3 ch\u1EC9nh tr\u01B0\u1EDBc khi ph\xE2n t\xEDch)</label>
                    <button type="button" id="eadmin-btn-analyze-ocr" class="eadmin-btn-primary eadmin-btn-sm">Ph\xE2n t\xEDch &amp; ti\u1EBFp t\u1EE5c \u2192</button>
                  </div>
                  <textarea id="eadmin-ocr-raw-preview" class="eadmin-textarea font-mono text-xs" rows="5">${f(e,t.ocrRawText||"")}</textarea>
                </div>
              `:""}
            </div>
          `:"",m=Object.keys(t.attachKeyMap||{}).length,u=`
        <div>
          <input id="eadmin-key-file-input" type="file" accept=".xlsx,.csv,.txt,.docx" class="hidden" />
          <div id="eadmin-btn-attach-key" class="eadmin-answer-attach-row" role="button" tabindex="0">
            <span class="truncate">
              ${t.attachKeyName?`\u0110\xE3 k\xE8m: <strong>${f(e,t.attachKeyName)}</strong> (${m} \u0111\xE1p \xE1n)`:"K\xE8m file \u0111\xE1p \xE1n (kh\xF4ng b\u1EAFt bu\u1ED9c)"}
            </span>
            <span class="inline-flex items-center gap-1 shrink-0">
              ${t.attachKeyName?'<button type="button" id="eadmin-btn-clear-key" class="eadmin-icon-btn" title="G\u1EE1 file \u0111\xE1p \xE1n" aria-label="G\u1EE1 file \u0111\xE1p \xE1n">\xD7</button>':`<span aria-hidden="true">${P.plus}</span>`}
            </span>
          </div>
        </div>
      `;h=`
        <div class="eadmin-upload-grid">
          <div class="eadmin-card">
            ${r}
            ${l}
            ${u}
            <div class="mt-3">
              ${Z("eadmin-sw-auto-answers","T\u1EF1 nh\u1EADn \u0111\xE1p \xE1n t\u1EEB file \u0111\u1EC1","Nh\u1EADn d\u1EA5u * ho\u1EB7c ch\u1EEF g\u1EA1ch ch\xE2n \u1EDF ph\u01B0\u01A1ng \xE1n \u0111\xFAng",t.autoDetectAnswers!==!1)}
              ${Z("eadmin-sw-auto-passages","T\u1EF1 \u0111\u1ED9ng nh\u1EADn d\u1EA1ng \u0111o\u1EA1n v\u0103n v\xE0 nh\xF3m c\xE2u","D\xF9ng cho b\xE0i \u0111\u1ECDc hi\u1EC3u, \u0111i\u1EC1n t\u1EEB v\xE0o \u0111o\u1EA1n v\u0103n",t.autoDetectPassages!==!1)}
            </div>
          </div>

          <aside class="eadmin-format-card">
            <div>
              <div class="eadmin-card-title">\u0110\u1ECBnh d\u1EA1ng \u0111\u1EC1 chu\u1EA9n</div>
              <div class="eadmin-card-sub">So\u1EA1n \u0111\u1EC1 theo m\u1EABu n\xE0y \u0111\u1EC3 t\xE1ch c\xE2u ch\xEDnh x\xE1c nh\u1EA5t</div>
            </div>
            <div class="eadmin-format-code-box">Question 1: She ____ to school every day.
A. go  <strong style="color:var(--eadmin-ok-ink)">*B. goes</strong>  C. going  D. gone

Question 2: Choose the odd one out.
A. apple  B. banana
C. <u>carrot</u>  D. orange</div>
            <div class="flex flex-col gap-2.5 mt-1">
              <button type="button" id="eadmin-btn-dl-word-tpl" class="eadmin-template-btn">
                ${P.download}
                <span>T\u1EA3i \u0111\u1EC1 Word m\u1EABu</span>
              </button>
              <button type="button" id="eadmin-btn-dl-excel-tpl" class="eadmin-template-btn">
                ${P.download}
                <span>T\u1EA3i file \u0111\xE1p \xE1n m\u1EABu (Excel)</span>
              </button>
            </div>
          </aside>
        </div>
      `}else if(n==="paste")h=`
        <div class="eadmin-card space-y-4">
          <div class="eadmin-field-grid">
            <div class="eadmin-field">
              <label for="eadmin-paste-title" class="eadmin-field-label">T\xEAn \u0111\u1EC1 thi (kh\xF4ng b\u1EAFt bu\u1ED9c)</label>
              <input id="eadmin-paste-title" type="text" class="eadmin-input" placeholder="VD: \u0110\u1EC1 \xF4n t\u1EADp gi\u1EEFa k\u1EF3 1 - Ti\u1EBFng Anh 12" value="${f(e,t.draft?.title||"")}" />
            </div>
            <div class="eadmin-field">
              <label for="eadmin-paste-quick-key" class="eadmin-field-label">Chu\u1ED7i \u0111\xE1p \xE1n \u0111i k\xE8m (kh\xF4ng b\u1EAFt bu\u1ED9c)</label>
              <input id="eadmin-paste-quick-key" type="text" class="eadmin-input" placeholder="VD: 1B 2C 3A 4D..." value="${f(e,t._pasteQuickKey||"")}" />
            </div>
          </div>
          <div class="eadmin-field">
            <label for="eadmin-paste-textarea" class="eadmin-field-label">D\xE1n n\u1ED9i dung \u0111\u1EC1 thi v\xE0o \u0111\xE2y</label>
            <textarea
              id="eadmin-paste-textarea"
              class="eadmin-textarea font-mono text-xs"
              rows="10"
              placeholder="Question 1: She ____ to school every day.&#10;A. go   *B. goes   C. going   D. gone&#10;&#10;PASSAGE 1: Read the following passage...&#10;Question 2: ..."
            >${f(e,t.ocrRawText||"")}</textarea>
          </div>
          <div>
            ${Z("eadmin-sw-auto-answers","T\u1EF1 nh\u1EADn \u0111\xE1p \xE1n t\u1EEB v\u0103n b\u1EA3n","Nh\u1EADn d\u1EA5u * ho\u1EB7c b\u1EA3ng \u0111\xE1p \xE1n cu\u1ED1i \u0111\u1EC1",t.autoDetectAnswers!==!1)}
            ${Z("eadmin-sw-auto-passages","T\u1EF1 \u0111\u1ED9ng nh\u1EADn d\u1EA1ng \u0111o\u1EA1n v\u0103n v\xE0 nh\xF3m c\xE2u","T\u1EA1o ng\u1EEF c\u1EA3nh \u0111o\u1EA1n v\u0103n cho b\xE0i \u0111\u1ECDc hi\u1EC3u / \u0111i\u1EC1n t\u1EEB",t.autoDetectPassages!==!1)}
          </div>
          <div class="flex justify-end">
            <button type="button" id="eadmin-btn-parse-paste" class="eadmin-btn-primary">
              Ph\xE2n t\xEDch &amp; ti\u1EBFp t\u1EE5c \u2192
            </button>
          </div>
        </div>
      `;else{const r=Array.isArray(e.appState?.data?.exams)?e.appState.data.exams:[],l=r.reduce((m,u)=>m+(u.questions?.length||0),0);h=`
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div class="eadmin-card flex flex-col justify-between gap-4">
            <div>
              <div class="eadmin-card-title">T\u1EA1o \u0111\u1EC1 tr\u1ED1ng (1 c\xE2u m\u1EABu)</div>
              <div class="eadmin-card-sub">B\u1EAFt \u0111\u1EA7u nhanh v\u1EDBi 1 c\xE2u tr\u1EAFc nghi\u1EC7m m\u1EABu \u0111\u1EC3 s\u1EEDa v\xE0 th\xEAm c\xE2u m\u1EDBi.</div>
            </div>
            <button type="button" id="eadmin-btn-manual-blank" class="eadmin-btn-primary eadmin-btn-block">T\u1EA1o \u0111\u1EC1 tr\u1ED1ng (1 c\xE2u m\u1EABu)</button>
          </div>

          <div class="eadmin-card flex flex-col justify-between gap-4">
            <div>
              <div class="eadmin-card-title">T\u1EA1o nhanh N c\xE2u</div>
              <div class="eadmin-card-sub">Kh\u1EDFi t\u1EA1o s\u1EB5n s\u1ED1 l\u01B0\u1EE3ng c\xE2u tr\u1EAFc nghi\u1EC7m tr\u1ED1ng v\xE0 t\u1EF1 chia \u0111\u1EC1u thang \u0111i\u1EC3m 10.</div>
            </div>
            <div class="flex items-center gap-2">
              <input id="eadmin-manual-count" type="number" min="1" max="100" value="${f(e,String(t._manualCount||10))}" class="eadmin-input max-w-[96px] text-center tabular-nums" aria-label="S\u1ED1 c\xE2u mu\u1ED1n t\u1EA1o" />
              <button type="button" id="eadmin-btn-manual-batch" class="eadmin-btn-primary flex-1">T\u1EA1o nhanh N c\xE2u</button>
            </div>
          </div>

          <div class="eadmin-card flex flex-col justify-between gap-4">
            <div>
              <div class="eadmin-card-title">L\u1EA5y c\xE2u h\u1ECFi t\u1EEB ng\xE2n h\xE0ng \u0111\u1EC1</div>
              <div class="eadmin-card-sub">Ch\u1ECDn l\u1ECDc c\xE2u h\u1ECFi t\u1EEB ${r.length} \u0111\u1EC1 hi\u1EC7n c\xF3 (${l} c\xE2u h\u1ECFi).</div>
            </div>
            <button type="button" id="eadmin-btn-open-qbank" class="eadmin-btn-outline eadmin-btn-block">L\u1EA5y c\xE2u h\u1ECFi t\u1EEB ng\xE2n h\xE0ng \u0111\u1EC1</button>
          </div>
        </div>
      `}return`
      <div class="eadmin-mode-grid">
        ${a.map(r=>`
          <button
            type="button"
            data-eadmin-mode="${r.key}"
            class="eadmin-mode-card ${n===r.key?"is-active":""}"
          >
            <div class="eadmin-mode-icon ${r.tone}" aria-hidden="true">${r.icon}</div>
            <div>
              <div class="eadmin-mode-title">${r.title}</div>
              <div class="eadmin-mode-sub">${r.sub}</div>
            </div>
          </button>
        `).join("")}
      </div>
      ${h}
    `}function dt(e,t){const n=t.questions||[],a=t.passages||[];let i=null;return`<div class="eadmin-all-questions-list">${n.map((d,h)=>{let r="";if(d.passageId&&d.passageId!==i){const T=a.find(k=>k.id===d.passageId);T&&(r=`
              <div class="exam-passage-box">
                <div class="exam-passage-head">
                  <span class="exam-passage-badge">${f(e,T.title||"\u0110o\u1EA1n v\u0103n")}</span>
                </div>
                <div class="exam-passage-body">${typeof e.formatExamPassageHtml=="function"?e.formatExamPassageHtml(T.content||""):f(e,T.content||"")}</div>
              </div>
            `)}i=d.passageId||null;const l=String(d.type||"mcq").toLowerCase(),m=me(d),u=l==="fill"?"\u0110i\u1EC1n t\u1EEB":l==="tf"?"\u0110\xFAng / Sai":l==="tf_group"?"\u0110\xFAng / Sai nhi\u1EC1u \xFD":"Tr\u1EAFc nghi\u1EC7m",p=String(d.question||""),v=p?typeof e.formatExamQuestionHtml=="function"?e.formatExamQuestionHtml(p):f(e,p).replace(/\n/g,"<br>"):f(e,"(Ch\u01B0a nh\u1EADp n\u1ED9i dung c\xE2u h\u1ECFi)"),o=l==="fill"?`<div class="text-xs font-bold" style="color:var(--eadmin-ok-ink)">\u0110\xE1p \xE1n ch\u1EA5p nh\u1EADn: ${f(e,(d.acceptedAnswers||[]).join(" | ")||d.correct||"(Ch\u01B0a nh\u1EADp)")}</div>`:l==="tf_group"?`<div class="eadmin-tfg-list">
                ${(d.statements||[]).map(T=>{const k=T.correct==="TRUE",c=T.correct==="FALSE",w=k?'<span class="eadmin-tfg-pill is-true">\u0110\xFAng</span>':c?'<span class="eadmin-tfg-pill is-false">Sai</span>':'<span class="eadmin-tfg-pill is-missing">Ch\u01B0a ch\u1ECDn</span>';return`
                      <div class="eadmin-tfg-overview-row">
                        <span class="eadmin-tfg-key">${f(e,T.key||"a")})</span>
                        <span class="flex-1 text-sm font-semibold break-words">${f(e,T.text||"(Ch\u01B0a nh\u1EADp \xFD)")}</span>
                        ${w}
                      </div>
                    `}).join("")}
              </div>`:`<div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                ${(d.options||[]).map((T,k)=>{const c=V[k]||String(k+1),w=String(d.correct||"").toUpperCase()===c,y=Y(T,k);return`
                      <button
                        type="button"
                        data-eadmin-overview-pick="${h}"
                        data-letter="${c}"
                        class="eadmin-opt-card text-left cursor-pointer ${w?"is-correct":""}"
                      >
                        <span class="eadmin-opt-badge">${c}</span>
                        <span class="flex-1 text-sm font-semibold">${f(e,y||T)}</span>
                      </button>
                    `}).join("")}
              </div>`;return`
          ${r}
          <div class="eadmin-all-q-card">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="flex flex-wrap items-center gap-2">
                <span class="eadmin-qnum-pill">C\xE2u ${h+1}</span>
                <span class="eadmin-meta-pill">${u}</span>
                <span class="eadmin-meta-pill tabular-nums">${d.points??.25} \u0111i\u1EC3m</span>
                ${m?'<span class="eadmin-status-pill is-published">C\xF3 \u0111\xE1p \xE1n</span>':'<span class="eadmin-status-pill" style="background:var(--eadmin-warn-bg);color:var(--eadmin-warn-ink)">Thi\u1EBFu \u0111\xE1p \xE1n</span>'}
              </div>
              <button type="button" data-eadmin-edit-q="${h}" class="eadmin-btn-outline eadmin-btn-sm">S\u1EEDa chi ti\u1EBFt</button>
            </div>
            <div class="text-sm font-bold leading-relaxed break-words min-w-0">${v}</div>
            ${o}
          </div>
        `}).join("")}</div>`}function lt(e,t){const n=t.draft||z(),a=n.questions||[];a.length===0&&(a.push(fe(0,10)),n.questions=a),(t.selectedQIdx<0||t.selectedQIdx>=a.length)&&(t.selectedQIdx=0);const i=Fe(n),s=i.missingNumbers.length,d=i.missingNumbers.length>8?`${i.missingNumbers.slice(0,8).join(", ")}, ...`:i.missingNumbers.join(", "),h=s>0?`
        <div class="eadmin-banner is-warn">
          <div class="eadmin-banner-main">
            <div class="eadmin-banner-icon" aria-hidden="true">${P.warn}</div>
            <div>
              <div class="eadmin-banner-title">
                \u0110\xE3 nh\u1EADn ${i.total} c\xE2u: ${i.mcqCount} tr\u1EAFc nghi\u1EC7m, ${i.fillCount} \u0111i\u1EC1n t\u1EEB${i.tfCount>0?`, ${i.tfCount} \u0111\xFAng/sai`:""}${i.tfGroupCount>0?`, ${i.tfGroupCount} \u0111\xFAng/sai nhi\u1EC1u \xFD`:""} \xB7 ${i.passageCount} \u0111o\u1EA1n v\u0103n
              </div>
              <div class="eadmin-banner-sub">
                C\xF2n <strong>${s} c\xE2u ch\u01B0a c\xF3 \u0111\xE1p \xE1n</strong> (c\xE2u ${d}). Ch\u1ECDn \u0111\xE1p \xE1n \u0111\xFAng ho\u1EB7c d\xE1n chu\u1ED7i \u0111\xE1p \xE1n \u1EDF khung b\xEAn tr\xE1i.
              </div>
            </div>
          </div>
          <button type="button" id="eadmin-btn-jump-missing" class="eadmin-btn-amber eadmin-btn-sm">\u0110\u1EBFn c\xE2u thi\u1EBFu \u0111\xE1p \xE1n</button>
        </div>
      `:`
        <div class="eadmin-banner is-ok">
          <div class="eadmin-banner-main">
            <div class="eadmin-banner-icon" aria-hidden="true">${P.check}</div>
            <div>
              <div class="eadmin-banner-title">
                \u0110\xE3 nh\u1EADn ${i.total} c\xE2u: ${i.mcqCount} tr\u1EAFc nghi\u1EC7m, ${i.fillCount} \u0111i\u1EC1n t\u1EEB${i.tfCount>0?`, ${i.tfCount} \u0111\xFAng/sai`:""}${i.tfGroupCount>0?`, ${i.tfGroupCount} \u0111\xFAng/sai nhi\u1EC1u \xFD`:""} \xB7 ${i.passageCount} \u0111o\u1EA1n v\u0103n
              </div>
              <div class="eadmin-banner-sub">T\u1EA5t c\u1EA3 ${i.total} c\xE2u h\u1ECFi \u0111\xE3 c\xF3 \u0111\xE1p \xE1n chu\u1EA9n. C\xF3 th\u1EC3 ti\u1EBFp t\u1EE5c c\xE0i \u0111\u1EB7t \u0111\u1EC1 thi.</div>
            </div>
          </div>
        </div>
      `;if(t.showAllOverview)return`
        ${h}
        ${dt(e,n)}
        <div class="eadmin-review-footer">
          <div class="eadmin-review-nav-pair">
            <button type="button" id="eadmin-btn-step2-back" class="eadmin-btn-outline">Quay l\u1EA1i</button>
          </div>
          <div class="eadmin-review-step-pair">
            <button type="button" id="eadmin-btn-step2-next" class="eadmin-btn-primary">Ti\u1EBFp t\u1EE5c: C\xE0i \u0111\u1EB7t \u0111\u1EC1 thi &gt;</button>
          </div>
        </div>
      `;const r=t.selectedQIdx,l=a[r],m=String(l.type||"mcq").toLowerCase(),u=l.passageId?(n.passages||[]).find(c=>c.id===l.passageId):null;let p="";if(u){const c=a.map((w,y)=>w.passageId===u.id?y+1:null).filter(Boolean);c.length===1?p=`C\xE2u ${c[0]}`:c.length>1&&(p=`C\xE2u ${c[0]} \u2013 ${c[c.length-1]}`)}const v=n.mode==="pdf_sheet"&&n.fileUrl?`
        <div class="eadmin-card space-y-2.5">
          <div class="flex items-center justify-between gap-2">
            <span class="eadmin-field-label">File \u0111\u1EC1 PDF / \u1EA2nh g\u1ED1c</span>
            <a href="${f(e,n.fileUrl)}" target="_blank" rel="noopener noreferrer" class="text-xs font-bold underline" style="color:var(--eadmin-primary)">M\u1EDF tab m\u1EDBi</a>
          </div>
          ${n.fileType==="IMAGE"?`<img src="${f(e,n.fileUrl)}" alt="\u0110\u1EC1 thi \u1EA3nh" class="max-h-72 w-auto rounded-xl border" style="border-color:var(--eadmin-border)" />`:`<iframe src="${f(e,n.fileUrl)}" title="Xem \u0111\u1EC1 PDF" class="w-full h-64 rounded-xl border" style="border-color:var(--eadmin-border)"></iframe>`}
        </div>
      `:"",o=u?`
        <div class="eadmin-passage-bar">
          <span class="eadmin-passage-badge">${f(e,u.title||"\u0110o\u1EA1n v\u0103n")}${p?` \xB7 ${p}`:""}</span>
          <span class="eadmin-passage-snippet">${f(e,String(u.content||"").slice(0,90))}${String(u.content||"").length>90?"\u2026":""}</span>
          <button type="button" id="eadmin-btn-edit-passage" class="text-xs font-extrabold cursor-pointer shrink-0 whitespace-nowrap" style="color:var(--eadmin-primary)">
            S\u1EEDa \u0111o\u1EA1n v\u0103n
          </button>
        </div>
      `:`
        <div class="eadmin-passage-bar">
          <span class="eadmin-passage-snippet">C\xE2u h\u1ECFi \u0111\u1ED9c l\u1EADp (ch\u01B0a g\u1EAFn \u0111o\u1EA1n v\u0103n \u0111\u1ECDc hi\u1EC3u)</span>
          <button type="button" id="eadmin-btn-link-passage" class="text-xs font-extrabold cursor-pointer shrink-0 whitespace-nowrap" style="color:var(--eadmin-primary)">
            + G\u1EAFn v\xE0o \u0111o\u1EA1n v\u0103n
          </button>
        </div>
      `;let T="";if(m==="fill"){const c=(l.acceptedAnswers&&l.acceptedAnswers.length>0?l.acceptedAnswers:l.correct?[l.correct]:[]).join(" | ");T=`
        <div class="eadmin-fill-box">
          <label for="eadmin-fill-answers" class="eadmin-field-label">C\xE1c \u0111\xE1p \xE1n \u0111\xFAng \u0111\u01B0\u1EE3c ch\u1EA5p nh\u1EADn (c\xE1ch nhau b\u1EB1ng d\u1EA5u |)</label>
          <input
            id="eadmin-fill-answers"
            type="text"
            class="eadmin-input"
            placeholder="VD: goes | has gone"
            value="${f(e,c)}"
          />
          <p class="eadmin-field-hint">H\u1EC7 th\u1ED1ng t\u1EF1 r\xFAt g\u1ECDn kho\u1EA3ng tr\u1EAFng v\xE0 ch\u1EA5m kh\xF4ng ph\xE2n bi\u1EC7t ch\u1EEF hoa/th\u01B0\u1EDDng.</p>
        </div>
      `}else if(m==="tf_group"){const c=ne(l.statements);l.statements=c,T=`
        <div class="eadmin-tfg-list">
          ${c.map((w,y)=>{const S=w.correct==="TRUE",I=w.correct==="FALSE";return`
                <div class="eadmin-tfg-row ${S?"is-true":I?"is-false":""}">
                  <span class="eadmin-tfg-key">${f(e,w.key)})</span>
                  <input
                    type="text"
                    class="eadmin-opt-input"
                    data-eadmin-tfg-text="${y}"
                    placeholder="N\u1ED9i dung \xFD ${f(e,w.key)}..."
                    value="${f(e,w.text||"")}"
                  />
                  <div class="eadmin-tfg-toggle" role="group" aria-label="\u0110\xE1p \xE1n \xFD ${f(e,w.key)}">
                    <button
                      type="button"
                      class="eadmin-tfg-btn ${S?"is-true":""}"
                      data-eadmin-tfg-set="${y}"
                      data-eadmin-tfg-val="TRUE"
                    >\u0110\xFAng</button>
                    <button
                      type="button"
                      class="eadmin-tfg-btn ${I?"is-false":""}"
                      data-eadmin-tfg-set="${y}"
                      data-eadmin-tfg-val="FALSE"
                    >Sai</button>
                  </div>
                  ${c.length>2?`<button type="button" class="eadmin-icon-btn" data-eadmin-tfg-del="${y}" title="X\xF3a \xFD ${f(e,w.key)}" aria-label="X\xF3a \xFD ${f(e,w.key)}">\xD7</button>`:""}
                </div>
              `}).join("")}
        </div>
        <p class="eadmin-field-hint mt-2">Thang \u0111i\u1EC3m chu\u1EA9n B\u1ED9 GD&amp;\u0110T (c\xE2u 4 \xFD): \u0111\xFAng 1 \xFD = 10%, 2 \xFD = 25%, 3 \xFD = 50%, 4 \xFD = 100% \u0111i\u1EC3m c\xE2u.</p>
      `}else if(m==="tf")T=`
        <div class="eadmin-opt-list">
          ${[{letter:"A",label:Y(l.options?.[0]||"\u0110\xFAng",0)||"\u0110\xFAng"},{letter:"B",label:Y(l.options?.[1]||"Sai",1)||"Sai"}].map(w=>{const y=String(l.correct||"").toUpperCase()===w.letter;return`
                <div class="eadmin-opt-card ${y?"is-correct":""}" data-eadmin-set-correct="${w.letter}">
                  <button type="button" class="eadmin-opt-badge" data-eadmin-set-correct="${w.letter}" aria-label="Ch\u1ECDn ${w.letter} \u0111\xFAng">
                    ${w.letter}
                  </button>
                  <input
                    type="text"
                    class="eadmin-opt-input"
                    data-eadmin-opt-idx="${w.letter==="A"?0:1}"
                    value="${f(e,w.label)}"
                  />
                  ${y?'<span class="eadmin-opt-correct-pill">\u0110\xE1p \xE1n \u0111\xFAng</span>':`<button type="button" class="w-5 h-5 rounded-full border-2 shrink-0 cursor-pointer" style="border-color:var(--eadmin-border-strong)" data-eadmin-set-correct="${w.letter}" aria-label="\u0110\u1EB7t ${w.letter} l\xE0 \u0111\xE1p \xE1n \u0111\xFAng"></button>`}
                </div>
              `}).join("")}
        </div>
      `;else{const c=Array.isArray(l.options)&&l.options.length?l.options:["A. ","B. ","C. ","D. "];T=`
        <div class="eadmin-opt-list">
          ${c.map((w,y)=>{const S=V[y]||String(y+1),I=String(l.correct||"").toUpperCase()===S,M=Y(w,y);return`
                <div class="eadmin-opt-card ${I?"is-correct":""}">
                  <button
                    type="button"
                    class="eadmin-opt-badge"
                    data-eadmin-set-correct="${S}"
                    aria-label="Ch\u1ECDn \u0111\xE1p \xE1n ${S}"
                  >${S}</button>
                  <input
                    type="text"
                    class="eadmin-opt-input"
                    data-eadmin-opt-idx="${y}"
                    placeholder="N\u1ED9i dung ph\u01B0\u01A1ng \xE1n ${S}..."
                    value="${f(e,M)}"
                  />
                  ${I?'<span class="eadmin-opt-correct-pill">\u0110\xE1p \xE1n \u0111\xFAng</span>':`<button type="button" class="w-5 h-5 rounded-full border-2 shrink-0 cursor-pointer" style="border-color:var(--eadmin-border-strong)" data-eadmin-set-correct="${S}" aria-label="\u0110\u1EB7t ${S} l\xE0 \u0111\xE1p \xE1n \u0111\xFAng"></button>`}
                  ${c.length>2?`<button type="button" class="eadmin-icon-btn" data-eadmin-del-opt="${y}" title="X\xF3a ph\u01B0\u01A1ng \xE1n ${S}" aria-label="X\xF3a ph\u01B0\u01A1ng \xE1n ${S}">\xD7</button>`:""}
                </div>
              `}).join("")}
        </div>
      `}const k=l.imageUrl||l.audioUrl?`
        <div class="eadmin-media-preview">
          ${l.imageUrl?`
            <div class="flex items-center gap-2">
              <img src="${f(e,l.imageUrl)}" alt="\u1EA2nh minh h\u1ECDa c\xE2u ${r+1}" class="max-h-24 w-auto rounded-lg border" style="border-color:var(--eadmin-border)" />
              <button type="button" id="eadmin-btn-clear-q-img" class="eadmin-icon-btn is-danger" title="X\xF3a \u1EA3nh" aria-label="X\xF3a \u1EA3nh">\xD7</button>
            </div>
          `:""}
          ${l.audioUrl?`
            <div class="flex items-center gap-2 flex-1 min-w-[200px]">
              <audio controls src="${f(e,l.audioUrl)}" class="w-full h-9"></audio>
              <button type="button" id="eadmin-btn-clear-q-audio" class="eadmin-icon-btn is-danger" title="X\xF3a audio" aria-label="X\xF3a audio">\xD7</button>
            </div>
          `:""}
        </div>
      `:"";return`
      ${h}
      <div class="eadmin-review-grid">
        <aside class="eadmin-review-side">
          <div class="eadmin-card">
            <div class="eadmin-qmap-head">
              <span class="eadmin-card-title text-sm">Danh s\xE1ch c\xE2u</span>
              <span class="text-xs font-bold tabular-nums" style="color:var(--eadmin-muted)">${i.answeredCount}/${i.total} c\xF3 \u0111\xE1p \xE1n</span>
            </div>
            <div class="eadmin-qgrid">
              ${a.map((c,w)=>{const y=me(c),S=w===r;return`
                    <button
                      type="button"
                      data-eadmin-pick-q="${w}"
                      class="eadmin-qdot ${y?"is-answered":"is-missing"} ${S?"is-active":""}"
                      aria-label="C\xE2u ${w+1}"
                      aria-current="${S?"true":"false"}"
                    >${w+1}</button>
                  `}).join("")}
            </div>
            <div class="eadmin-qgrid-legend">
              <span class="eadmin-legend-item"><i class="eadmin-legend-dot is-answered"></i>C\xF3 \u0111\xE1p \xE1n</span>
              <span class="eadmin-legend-item"><i class="eadmin-legend-dot is-missing"></i>Thi\u1EBFu</span>
              <span class="eadmin-legend-item"><i class="eadmin-legend-dot is-active"></i>\u0110ang s\u1EEDa</span>
            </div>
            <button type="button" id="eadmin-btn-add-q" class="eadmin-btn-soft eadmin-btn-block mt-3">
              ${P.plus}
              <span>Th\xEAm c\xE2u</span>
            </button>
          </div>

          <div class="eadmin-quick-key-card">
            <div class="eadmin-card-title text-sm">Nh\u1EADp \u0111\xE1p \xE1n nhanh</div>
            <div class="eadmin-toggle-sub">D\xE1n m\u1ED9t d\xF2ng, v\xED d\u1EE5: 1B 2A 3C 4D...</div>
            <textarea
              id="eadmin-quick-key-input"
              class="eadmin-textarea font-mono text-xs"
              rows="3"
              placeholder="1B 2A 3C 4D 5 6B 7B 8A..."
            >${f(e,t._quickKeyDraft||"")}</textarea>
            <button type="button" id="eadmin-btn-apply-quick-key" class="eadmin-btn-primary eadmin-btn-block">
              \xC1p d\u1EE5ng \u0111\xE1p \xE1n
            </button>
          </div>
        </aside>

        <div class="eadmin-review-main">
          ${v}
          <div class="eadmin-tools-bar" role="toolbar" aria-label="C\xF4ng c\u1EE5 nh\u1EADn di\u1EC7n v\xE0 th\xEAm nhanh">
            <span class="eadmin-tools-label">C\xF4ng c\u1EE5 nh\u1EADn di\u1EC7n &amp; th\xEAm nhanh:</span>
            <button type="button" id="eadmin-tool-passage" class="eadmin-tool-pill">
              ${P.book}
              <span>Nh\u1EADn di\u1EC7n / Th\xEAm \u0110o\u1EA1n v\u0103n</span>
            </button>
            <button type="button" id="eadmin-tool-ordering" class="eadmin-tool-pill">
              ${P.list}
              <span>T\u1EA1o c\xE2u S\u1EAFp x\u1EBFp (a-b-c-d)</span>
            </button>
            <button type="button" id="eadmin-tool-tf-batch" class="eadmin-tool-pill">
              ${P.check}
              <span>Nh\u1EADp nhanh b\u1EA3ng \u0110\xFAng / Sai</span>
            </button>
            <button type="button" id="eadmin-tool-fill-batch" class="eadmin-tool-pill">
              ${P.pen}
              <span>Nh\u1EADp nhanh \u0110i\u1EC1n t\u1EEB / Tr\u1EA3 l\u1EDDi ng\u1EAFn</span>
            </button>
          </div>
          ${o}

          <div class="eadmin-qeditor-card">
            <div class="eadmin-qeditor-head">
              <div class="eadmin-qeditor-meta">
                <span class="eadmin-qnum-pill">C\xE2u ${r+1}</span>
                <select id="eadmin-q-type" class="eadmin-select w-auto min-w-[200px]" aria-label="Lo\u1EA1i c\xE2u h\u1ECFi">
                  <option value="mcq" ${m==="mcq"?"selected":""}>Tr\u1EAFc nghi\u1EC7m 1 \u0111\xE1p \xE1n</option>
                  <option value="fill" ${m==="fill"?"selected":""}>\u0110i\u1EC1n t\u1EEB / Tr\u1EA3 l\u1EDDi ng\u1EAFn</option>
                  <option value="tf" ${m==="tf"?"selected":""}>\u0110\xFAng / Sai</option>
                  <option value="tf_group" ${m==="tf_group"?"selected":""}>\u0110\xFAng / Sai nhi\u1EC1u \xFD (a, b, c, d)</option>
                </select>
                <label class="eadmin-points-wrap">
                  <span>\u0110i\u1EC3m:</span>
                  <input id="eadmin-q-points" type="number" step="0.05" min="0" max="10" value="${f(e,String(l.points??.25))}" class="eadmin-input tabular-nums" />
                </label>
              </div>
              <div class="flex items-center gap-1 shrink-0">
                <button type="button" id="eadmin-btn-dup-q" class="eadmin-icon-btn" title="Nh\xE2n b\u1EA3n c\xE2u h\u1ECFi" aria-label="Nh\xE2n b\u1EA3n c\xE2u h\u1ECFi">
                  ${P.copy}
                </button>
                <button type="button" id="eadmin-btn-del-q" class="eadmin-icon-btn is-danger" title="X\xF3a c\xE2u h\u1ECFi" aria-label="X\xF3a c\xE2u h\u1ECFi">
                  ${P.trash}
                </button>
              </div>
            </div>

            <textarea
              id="eadmin-q-stem"
              class="eadmin-textarea"
              rows="${String(l.question||"").includes(`
`)?6:3}"
              placeholder="Nh\u1EADp n\u1ED9i dung c\xE2u h\u1ECFi..."
            >${f(e,l.question||"")}</textarea>

            ${k}

            <div class="eadmin-media-pills">
              <input id="eadmin-q-img-input" type="file" accept=".jpg,.jpeg,.png,.webp,.gif" class="hidden" />
              <input id="eadmin-q-audio-input" type="file" accept=".mp3,.wav,.ogg,.m4a,.aac" class="hidden" />
              <button type="button" id="eadmin-btn-q-img" class="eadmin-media-pill">
                ${P.image}
                <span>Ch\xE8n \u1EA3nh</span>
              </button>
              <button type="button" id="eadmin-btn-q-audio" class="eadmin-media-pill">
                ${P.headphones}
                <span>Th\xEAm audio</span>
              </button>
              ${m==="mcq"&&(l.options||[]).length<6?'<button type="button" id="eadmin-btn-add-opt" class="eadmin-media-pill">+ Th\xEAm ph\u01B0\u01A1ng \xE1n</button>':""}
              ${m==="fill"||He(l.question)?'<button type="button" id="eadmin-btn-split-stuck-opts" class="eadmin-media-pill">T\xE1ch ph\u01B0\u01A1ng \xE1n A/B/C/D trong c\xE2u</button>':""}
              ${m==="fill"?'<button type="button" id="eadmin-btn-insert-blank" class="eadmin-media-pill">+ Ch\xE8n ch\u1ED7 tr\u1ED1ng (______ )</button>':""}
              ${m==="mcq"?'<button type="button" id="eadmin-btn-format-ordering" class="eadmin-media-pill">\u0110\u1ECBnh d\u1EA1ng c\xE2u S\u1EAFp x\u1EBFp (a-f)</button>':""}
              ${m==="tf"?'<button type="button" id="eadmin-btn-toggle-tf-lang" class="eadmin-media-pill">\u0110\u1ED5i nh\xE3n: True/False \u21C4 \u0110\xFAng/Sai</button>':""}
              ${m==="tf_group"&&(l.statements||[]).length<6?`<button type="button" id="eadmin-btn-add-tfg" class="eadmin-media-pill">+ Th\xEAm \xFD (${oe[(l.statements||[]).length]||"e"})</button>`:""}
              ${m==="tf_group"||N.MS_MAI_PARSER?.extractTfGroupFromLines?.(String(l.question||"").split(`
`))?'<button type="button" id="eadmin-btn-split-tfg" class="eadmin-media-pill">T\xE1ch \xFD a) b) c) d) trong c\xE2u</button>':""}
            </div>

            ${T}

            <div class="eadmin-field">
              <label for="eadmin-q-explain" class="eadmin-field-label">Gi\u1EA3i th\xEDch \u0111\xE1p \xE1n (kh\xF4ng b\u1EAFt bu\u1ED9c)</label>
              <textarea
                id="eadmin-q-explain"
                class="eadmin-textarea"
                rows="2"
                placeholder='Ch\u1EE7 ng\u1EEF "She" \u1EDF ng\xF4i th\u1EE9 ba s\u1ED1 \xEDt n\xEAn \u0111\u1ED9ng t\u1EEB th\xEAm -es...'
              >${f(e,l.explanation||"")}</textarea>
            </div>
          </div>

          <div class="eadmin-review-footer">
            <div class="eadmin-review-nav-pair">
              <button type="button" id="eadmin-btn-prev-q" class="eadmin-btn-outline" ${r===0?"disabled":""}>
                &lt; C\xE2u tr\u01B0\u1EDBc
              </button>
              <button type="button" id="eadmin-btn-next-q" class="eadmin-btn-primary" ${r>=a.length-1?"disabled":""}>
                C\xE2u sau &gt;
              </button>
            </div>
            <div class="eadmin-review-step-pair">
              <button type="button" id="eadmin-btn-step2-back" class="eadmin-btn-outline">Quay l\u1EA1i</button>
              <button type="button" id="eadmin-btn-step2-next" class="eadmin-btn-primary">Ti\u1EBFp t\u1EE5c: C\xE0i \u0111\u1EB7t \u0111\u1EC1 thi &gt;</button>
            </div>
          </div>
        </div>
      </div>
    `}function ct(e,t){const n=t.draft||z(),a=t.settingsGroup||"general",i=e.appState?.data||{},s=le(i),d=We(i),h=Array.isArray(i.students)?i.students:[],r=Ce(e,t),l=r?Ee(e,r.id):0,m=ue(e,n),u={immediate:"Xem \u0111i\u1EC3m khi l\xE0m xong",after_close:"Hi\u1EC7n \u0111i\u1EC3m sau khi \u0111\xF3ng \u0111\u1EC1",never:"\u1EA8n \u0111i\u1EC3m s\u1ED1"},p=[{key:"general",num:1,title:"Th\xF4ng tin chung",sub:n.title?"T\xEAn \u0111\u1EC1, kh\u1ED1i, m\xF4n h\u1ECDc":"Ch\u01B0a nh\u1EADp t\xEAn \u0111\u1EC1",done:!!String(n.title||"").trim()&&a!=="general"},{key:"timing",num:2,title:"Th\u1EDDi gian & \u0111\u1ED1i t\u01B0\u1EE3ng",sub:`${n.durationMinutes>0?`${n.durationMinutes} ph\xFAt`:"Kh\xF4ng gi\u1EDBi h\u1EA1n"} \xB7 ${m}`,done:a!=="timing"&&["security","results","other"].includes(a)},{key:"security",num:3,title:"B\u1EA3o m\u1EADt",sub:`${n.maxAttempts>0?`${n.maxAttempts} l\u01B0\u1EE3t`:"Kh\xF4ng gi\u1EDBi h\u1EA1n"} \xB7 ${n.password?"C\xF3 m\u1EADt kh\u1EA9u":"Kh\xF4ng m\u1EADt kh\u1EA9u"}`,done:["results","other"].includes(a)},{key:"results",num:4,title:"K\u1EBFt qu\u1EA3 & \u0111\xE1p \xE1n",sub:u[n.revealScoreMode]||"Xem \u0111i\u1EC3m khi l\xE0m xong",done:a==="other"},{key:"other",num:5,title:"Kh\xE1c",sub:`B\u1EA3ng x\u1EBFp h\u1EA1ng: ${n.showLeaderboard!==!1?"Hi\u1EC7n":"\u1EA8n"}`,done:!1}];let v="";if(a==="general")v=`
        <div class="eadmin-settings-card">
          <div>
            <div class="eadmin-card-title">Th\xF4ng tin chung</div>
            <div class="eadmin-card-sub">T\xEAn \u0111\u1EC1 thi, kh\u1ED1i l\u1EDBp, m\xF4n h\u1ECDc v\xE0 file nghe \u0111\xEDnh k\xE8m n\u1EBFu c\xF3.</div>
          </div>

          <div class="eadmin-field">
            <label for="eadmin-s-title" class="eadmin-field-label">T\xEAn \u0111\u1EC1 thi</label>
            <input id="eadmin-s-title" type="text" class="eadmin-input" placeholder="VD: E12 UNIT 1 EXERCISE" value="${f(e,n.title||"")}" />
          </div>

          <div class="eadmin-field-grid">
            <div class="eadmin-field">
              <label for="eadmin-s-grade" class="eadmin-field-label">Kh\u1ED1i l\u1EDBp</label>
              <select id="eadmin-s-grade" class="eadmin-select">
                ${["12","11","10","other"].map(o=>`
                  <option value="${o}" ${String(n.grade)===o?"selected":""}>${o==="other"?"Kh\xE1c / T\u1ED5ng h\u1EE3p":`Kh\u1ED1i ${o}`}</option>
                `).join("")}
              </select>
            </div>
            <div class="eadmin-field">
              <label for="eadmin-s-subject" class="eadmin-field-label">M\xF4n h\u1ECDc</label>
              <input id="eadmin-s-subject" type="text" class="eadmin-input" value="${f(e,n.subject||"Ti\u1EBFng Anh")}" />
            </div>
          </div>

          <div class="eadmin-field">
            <label for="eadmin-s-desc" class="eadmin-field-label">M\xF4 t\u1EA3 / D\u1EB7n d\xF2 h\u1ECDc sinh</label>
            <textarea id="eadmin-s-desc" class="eadmin-textarea" rows="3" placeholder="H\u01B0\u1EDBng d\u1EABn l\xE0m b\xE0i ho\u1EB7c l\u01B0u \xFD tr\u01B0\u1EDBc khi thi...">${f(e,n.description||"")}</textarea>
          </div>

          <div class="eadmin-field">
            <label for="eadmin-s-audio-url" class="eadmin-field-label">File nghe Listening to\xE0n \u0111\u1EC1 (kh\xF4ng b\u1EAFt bu\u1ED9c)</label>
            <div class="flex flex-wrap items-center gap-2">
              <input id="eadmin-s-audio-url" type="text" class="eadmin-input flex-1 min-w-[200px]" placeholder="D\xE1n URL audio ho\u1EB7c t\u1EA3i file t\u1EEB m\xE1y..." value="${f(e,n.audioUrl||"")}" />
              <input id="eadmin-exam-audio-input" type="file" accept=".mp3,.wav,.ogg,.m4a,.aac" class="hidden" />
              <button type="button" id="eadmin-btn-exam-audio" class="eadmin-btn-outline">T\u1EA3i file nghe</button>
              ${n.audioUrl?'<button type="button" id="eadmin-btn-clear-exam-audio" class="eadmin-btn-outline">X\xF3a</button>':""}
            </div>
            ${n.audioUrl?`<audio controls src="${f(e,n.audioUrl)}" class="w-full mt-2"></audio>`:""}
          </div>
        </div>
      `;else if(a==="timing"){const o=Array.isArray(n.targetClasses)?n.targetClasses:[],T=Array.isArray(n.allowedStudentCodes)?n.allowedStudentCodes:[],k=o.reduce((w,y)=>w+(d[y.toUpperCase()]||0),0);let c="";if(n.accessMode==="class")c=`
          <div class="eadmin-class-chips mt-2">
            ${s.length===0?'<p class="eadmin-field-hint">Ch\u01B0a c\xF3 l\u1EDBp h\u1ECDc n\xE0o trong danh s\xE1ch l\u1EDBp.</p>':s.map(w=>{const y=o.some(I=>I.toUpperCase()===w.toUpperCase()),S=d[w.toUpperCase()]||0;return`
                        <button
                          type="button"
                          data-eadmin-pick-class="${f(e,w)}"
                          class="eadmin-class-chip ${y?"is-selected":""}"
                          aria-pressed="${y?"true":"false"}"
                        >
                          <span>${f(e,w)} \xB7 ${S} ${y?"h\u1ECDc sinh \u2713":""}</span>
                        </button>
                      `}).join("")}
          </div>
          <div class="eadmin-callout-warn mt-2">
            ${o.length>0?`${k} h\u1ECDc sinh l\u1EDBp ${f(e,o.join(", "))} s\u1EBD th\u1EA5y \u0111\u1EC1 n\xE0y trong m\u1EE5c \u0110\u1EC1 thi c\u1EE7a m\xECnh.`:"H\xE3y ch\u1ECDn \xEDt nh\u1EA5t 1 l\u1EDBp \u1EDF tr\xEAn \u0111\u1EC3 giao \u0111\u1EC1."}
          </div>
        `;else if(n.accessMode==="students"){const w=String(t._stuPickSearch||"").trim().toLowerCase(),y=h.filter(S=>w?`${S.name||""} ${S.code||""} ${S.className||""}`.toLowerCase().includes(w):!0);c=`
          <div class="space-y-2 mt-2 eadmin-stu-picker-wrap">
            <input
              id="eadmin-stu-pick-search"
              type="search"
              class="eadmin-input"
              placeholder="T\xECm t\xEAn ho\u1EB7c m\xE3 h\u1ECDc sinh..."
              value="${f(e,t._stuPickSearch||"")}"
            />
            <div class="eadmin-student-picker">
              ${y.length===0?'<p class="eadmin-field-hint">Kh\xF4ng c\xF3 h\u1ECDc sinh n\xE0o kh\u1EDBp t\u1EEB kh\xF3a.</p>':y.slice(0,60).map(S=>{const I=T.some(M=>M.toUpperCase()===String(S.code||"").toUpperCase());return`
                          <label class="eadmin-student-check-row">
                            <span class="flex items-center gap-2.5 min-w-0">
                              <input type="checkbox" data-eadmin-pick-stu="${f(e,S.code)}" ${I?"checked":""} />
                              <span class="truncate"><strong>${f(e,S.name)}</strong> \xB7 ${f(e,S.code)}</span>
                            </span>
                            <span class="text-xs shrink-0" style="color:var(--eadmin-muted)">${f(e,S.className||"")}</span>
                          </label>
                        `}).join("")}
            </div>
            <div class="eadmin-callout-warn">
              \u0110\xE3 ch\u1ECDn <strong>${T.length} h\u1ECDc sinh</strong> \u0111\u01B0\u1EE3c ph\xE9p l\xE0m \u0111\u1EC1 thi n\xE0y.
            </div>
          </div>
        `}v=`
        <div class="eadmin-settings-card">
          <div>
            <div class="eadmin-card-title">Th\u1EDDi gian &amp; \u0111\u1ED1i t\u01B0\u1EE3ng</div>
            <div class="eadmin-card-sub">Khi n\xE0o h\u1ECDc sinh \u0111\u01B0\u1EE3c l\xE0m b\xE0i v\xE0 ai \u0111\u01B0\u1EE3c l\xE0m.</div>
          </div>

          <div class="eadmin-field">
            <label for="eadmin-s-duration" class="eadmin-field-label">Th\u1EDDi gian l\xE0m b\xE0i (ph\xFAt)</label>
            <div class="flex flex-wrap items-center gap-3">
              <input
                id="eadmin-s-duration"
                type="number"
                min="${l>0&&r?.durationMinutes>0?r.durationMinutes:0}"
                max="300"
                value="${f(e,String(n.durationMinutes??45))}"
                class="eadmin-input max-w-[140px] tabular-nums"
              />
              <span class="eadmin-field-hint">Nh\u1EADp 0 \u0111\u1EC3 kh\xF4ng gi\u1EDBi h\u1EA1n th\u1EDDi gian</span>
            </div>
          </div>

          <div class="eadmin-field">
            <div class="eadmin-field-label">Th\u1EDDi gian giao \u0111\u1EC1</div>
            <div class="eadmin-field-grid">
              <div class="eadmin-field">
                <label for="eadmin-s-open-at" class="eadmin-field-hint">T\u1EEB</label>
                <input id="eadmin-s-open-at" type="datetime-local" class="eadmin-input" value="${f(e,n.openAt||"")}" />
              </div>
              <div class="eadmin-field">
                <label for="eadmin-s-close-at" class="eadmin-field-hint">\u0110\u1EBFn</label>
                <input id="eadmin-s-close-at" type="datetime-local" class="eadmin-input" value="${f(e,n.closeAt||"")}" />
              </div>
            </div>
          </div>

          <div class="eadmin-field">
            <div class="eadmin-field-label">Ai \u0111\u01B0\u1EE3c l\xE0m b\xE0i</div>
            <div class="eadmin-segmented" role="group" aria-label="\u0110\u1ED1i t\u01B0\u1EE3ng l\xE0m b\xE0i">
              <button type="button" data-eadmin-access-mode="all" class="eadmin-seg-btn ${n.accessMode==="all"?"is-active":""}">T\u1EA5t c\u1EA3 m\u1ECDi ng\u01B0\u1EDDi</button>
              <button type="button" data-eadmin-access-mode="class" class="eadmin-seg-btn ${n.accessMode==="class"?"is-active":""}">Theo l\u1EDBp</button>
              <button type="button" data-eadmin-access-mode="students" class="eadmin-seg-btn ${n.accessMode==="students"?"is-active":""}">Theo h\u1ECDc sinh</button>
            </div>
            ${c}
          </div>

          ${Z("eadmin-sw-lab-logout","Thi t\u1EA1i ph\xF2ng m\xE1y","T\u1EF1 \u0111\u1ED9ng \u0111\u0103ng xu\u1EA5t t\xE0i kho\u1EA3n sau khi h\u1ECDc sinh n\u1ED9p b\xE0i \u0111\u1EC3 d\xF9ng chung m\xE1y",!!n.computerLabAutoLogout)}

          <div class="${l>0?"eadmin-callout-warn":"eadmin-note-box"}">
            ${l>0?`\u0110\u1EC1 thi \u0111\xE3 c\xF3 ${l} b\xE0i l\xE0m. Ch\u1EC9 \u0111\u01B0\u1EE3c k\xE9o d\xE0i th\xEAm th\u1EDDi gian, kh\xF4ng \u0111\u01B0\u1EE3c r\xFAt ng\u1EAFn \u0111\u1EC3 tr\xE1nh m\u1EA5t b\xE0i l\xE0m.`:"Khi \u0111\xE3 c\xF3 h\u1ECDc sinh l\xE0m b\xE0i, ch\u1EC9 \u0111\u01B0\u1EE3c k\xE9o d\xE0i th\xEAm th\u1EDDi gian, kh\xF4ng \u0111\u01B0\u1EE3c r\xFAt ng\u1EAFn \u0111\u1EC3 tr\xE1nh m\u1EA5t b\xE0i l\xE0m."}
          </div>
        </div>
      `}else if(a==="security"){const o=n.proctorMode==="fullscreen";v=`
        <div class="eadmin-settings-col">
          <div class="eadmin-settings-card">
            <div>
              <div class="eadmin-card-title">B\u1EA3o m\u1EADt</div>
              <div class="eadmin-card-sub">Gi\u1EDBi h\u1EA1n s\u1ED1 l\u1EA7n l\xE0m b\xE0i v\xE0 ch\u1ED1ng gian l\u1EADn.</div>
            </div>

            <div class="eadmin-field">
              <label for="eadmin-s-max-attempts" class="eadmin-field-label">S\u1ED1 l\u01B0\u1EE3t l\xE0m b\xE0i t\u1ED1i \u0111a</label>
              <div class="flex flex-wrap items-center gap-3">
                <input
                  id="eadmin-s-max-attempts"
                  type="number"
                  min="0"
                  max="100"
                  value="${f(e,String(n.maxAttempts??0))}"
                  class="eadmin-input max-w-[140px] tabular-nums"
                />
                <span class="eadmin-field-hint">Nh\u1EADp 0 ho\u1EB7c \u0111\u1EC3 tr\u1ED1ng \u0111\u1EC3 kh\xF4ng gi\u1EDBi h\u1EA1n</span>
              </div>
            </div>

            <div class="eadmin-field">
              <label for="eadmin-s-password" class="eadmin-field-label">M\u1EADt kh\u1EA9u \u0111\u1EC1 thi</label>
              <input
                id="eadmin-s-password"
                type="text"
                class="eadmin-input"
                placeholder="Kh\xF4ng b\u1EAFt bu\u1ED9c. Nh\u1EADp m\u1EADt kh\u1EA9u n\u1EBFu c\u1EA7n..."
                value="${f(e,n.password||"")}"
              />
            </div>

            <div class="eadmin-field">
              <div class="eadmin-field-label">Gi\xE1m s\xE1t t\u1EF1 \u0111\u1ED9ng</div>
              <div class="eadmin-radio-group">
                <label class="eadmin-radio-row ${o?"":"is-selected"}">
                  <input type="radio" name="eadmin-proctor" value="off" ${o?"":"checked"} />
                  <span>T\u1EAFt</span>
                </label>
                <label class="eadmin-radio-row ${o?"is-selected":""}">
                  <input type="radio" name="eadmin-proctor" value="fullscreen" ${o?"checked":""} />
                  <span>Gi\xE1m s\xE1t tho\xE1t m\xE0n h\xECnh (t\u1ED1t nh\u1EA5t tr\xEAn m\xE1y t\xEDnh)</span>
                </label>
              </div>
            </div>

            ${Z("eadmin-sw-verify","X\xE1c th\u1EF1c th\xF4ng tin h\u1ECDc sinh","Y\xEAu c\u1EA7u h\u1ECDc sinh khai b\xE1o th\xEAm th\xF4ng tin tr\u01B0\u1EDBc khi l\xE0m b\xE0i",!!n.requireStudentVerify)}
            ${Z("eadmin-sw-app-only","Ch\u1EC9 l\xE0m tr\xEAn \u1EE9ng d\u1EE5ng","Kh\xF4ng cho thi tr\xEAn tr\xECnh duy\u1EC7t web \u0111\u1EC3 t\u0103ng b\u1EA3o m\u1EADt",!!n.appOnly)}
          </div>

          <div class="eadmin-settings-card">
            <div>
              <div class="eadmin-card-title">\u0110\u1EA3o c\xE2u h\u1ECFi</div>
              <div class="eadmin-card-sub">M\u1ED7i h\u1ECDc sinh nh\u1EADn th\u1EE9 t\u1EF1 c\xE2u v\xE0 \u0111\xE1p \xE1n kh\xE1c nhau.</div>
            </div>

            ${Z("eadmin-sw-shuffle","\u0110\u1EA3o th\u1EE9 t\u1EF1 c\xE2u h\u1ECFi v\xE0 \u0111\xE1p \xE1n","N\u1EBFu \u0111\u1EC1 c\xF3 \u0111o\u1EA1n v\u0103n, ch\u1EC9 \u0111\u1EA3o trong ph\u1EA1m vi t\u1EEBng \u0111o\u1EA1n",!!n.shuffleQuestions)}
            ${Z("eadmin-sw-hide-groups","\u1EA8n ti\xEAu \u0111\u1EC1 nh\xF3m","\u1EA8n ti\xEAu \u0111\u1EC1 ph\u1EA7n khi h\u1ECDc sinh l\xE0m b\xE0i",!!n.hideGroupTitles)}
          </div>
        </div>
      `}else a==="results"?v=`
        <div class="eadmin-settings-card">
          <div>
            <div class="eadmin-card-title">K\u1EBFt qu\u1EA3 &amp; \u0111\xE1p \xE1n</div>
            <div class="eadmin-card-sub">Ki\u1EC3m so\xE1t th\u1EDDi \u0111i\u1EC3m h\u1ECDc sinh xem \u0111\u01B0\u1EE3c \u0111i\u1EC3m s\u1ED1 v\xE0 \u0111\xE1p \xE1n \u0111\xFAng.</div>
          </div>

          <div class="eadmin-field">
            <div class="eadmin-field-label">Hi\u1EC3n th\u1ECB \u0111i\u1EC3m s\u1ED1</div>
            <div class="eadmin-radio-group">
              ${[{val:"immediate",label:"Xem \u0111i\u1EC3m ngay khi n\u1ED9p b\xE0i"},{val:"after_close",label:"Ch\u1EC9 hi\u1EC7n \u0111i\u1EC3m sau khi \u0111\u1EC1 thi \u0111\xF3ng"},{val:"never",label:"Kh\xF4ng hi\u1EC3n th\u1ECB \u0111i\u1EC3m cho h\u1ECDc sinh"}].map(o=>`
                <label class="eadmin-radio-row ${n.revealScoreMode===o.val?"is-selected":""}">
                  <input type="radio" name="eadmin-reveal-score" value="${o.val}" ${n.revealScoreMode===o.val?"checked":""} />
                  <span>${o.label}</span>
                </label>
              `).join("")}
            </div>
          </div>

          <div class="eadmin-field">
            <div class="eadmin-field-label">Hi\u1EC3n th\u1ECB \u0111\xE1p \xE1n \u0111\xFAng &amp; chi ti\u1EBFt t\u1EEBng c\xE2u</div>
            <div class="eadmin-radio-group">
              ${[{val:"immediate",label:"M\u1EDF \u0111\xE1p \xE1n ngay sau khi n\u1ED9p b\xE0i"},{val:"after_close",label:"Ch\u1EC9 m\u1EDF \u0111\xE1p \xE1n sau khi h\u1EBFt h\u1EA1n l\xE0m b\xE0i"},{val:"never",label:"Kh\xF3a \u0111\xE1p \xE1n (ch\u1ED1ng ch\xE9p & l\u1ED9 \u0111\u1EC1)"}].map(o=>`
                <label class="eadmin-radio-row ${n.revealAnswersMode===o.val?"is-selected":""}">
                  <input type="radio" name="eadmin-reveal-answers" value="${o.val}" ${n.revealAnswersMode===o.val?"checked":""} />
                  <span>${o.label}</span>
                </label>
              `).join("")}
            </div>
          </div>

          ${Z("eadmin-sw-explain","Hi\u1EC3n th\u1ECB gi\u1EA3i th\xEDch \u0111\xE1p \xE1n","Hi\u1EC7n ph\u1EA7n gi\u1EA3i th\xEDch chi ti\u1EBFt (n\u1EBFu c\xF3) khi \u0111\u01B0\u1EE3c ph\xE9p xem \u0111\xE1p \xE1n",n.showExplanations!==!1)}
        </div>
      `:v=`
        <div class="eadmin-settings-card">
          <div>
            <div class="eadmin-card-title">C\xE0i \u0111\u1EB7t kh\xE1c</div>
            <div class="eadmin-card-sub">B\u1EA3ng x\u1EBFp h\u1EA1ng, \u0111\u1ED3ng b\u1ED9 ti\u1EBFn \u0111\u1ED9 kh\xF3a h\u1ECDc v\xE0 c\xE1ch l\u1EA5y \u0111i\u1EC3m.</div>
          </div>

          ${Z("eadmin-sw-leaderboard","Hi\u1EC3n th\u1ECB b\u1EA3ng x\u1EBFp h\u1EA1ng","Cho ph\xE9p h\u1ECDc sinh xem b\u1EA3ng x\u1EBFp h\u1EA1ng top \u0111i\u1EC3m c\u1EE7a \u0111\u1EC1 thi n\xE0y",n.showLeaderboard!==!1)}
          ${Z("eadmin-sw-sync-course","T\u1EF1 \u0111\u1ED9ng \u0111\u1ED3ng b\u1ED9 ti\u1EBFn \u0111\u1ED9 kh\xF3a h\u1ECDc","Khi h\u1ECDc sinh ho\xE0n th\xE0nh \u0111\u1EC1, \u0111\xE1nh d\u1EA5u ho\xE0n t\u1EA5t m\u1EE5c t\u01B0\u01A1ng \u1EE9ng trong kh\xF3a h\u1ECDc",n.autoSyncCourseProgress!==!1)}

          <div class="eadmin-field">
            <label for="eadmin-s-score-policy" class="eadmin-field-label">C\xE1ch t\xEDnh \u0111i\u1EC3m khi l\xE0m nhi\u1EC1u l\u01B0\u1EE3t</label>
            <select id="eadmin-s-score-policy" class="eadmin-select">
              <option value="highest" ${n.scorePolicy==="highest"?"selected":""}>L\u1EA5y \u0111i\u1EC3m cao nh\u1EA5t</option>
              <option value="latest" ${n.scorePolicy==="latest"?"selected":""}>L\u1EA5y l\u1EA7n l\xE0m g\u1EA7n nh\u1EA5t</option>
              <option value="average" ${n.scorePolicy==="average"?"selected":""}>T\xEDnh \u0111i\u1EC3m trung b\xECnh c\xE1c l\u01B0\u1EE3t</option>
              <option value="first" ${n.scorePolicy==="first"?"selected":""}>L\u1EA5y \u0111i\u1EC3m l\u1EA7n l\xE0m \u0111\u1EA7u ti\xEAn</option>
            </select>
          </div>
        </div>
      `;return`
      <div class="eadmin-settings-grid">
        <aside class="eadmin-snav-list" aria-label="Nh\xF3m c\xE0i \u0111\u1EB7t \u0111\u1EC1 thi">
          ${p.map(o=>`
            <button
              type="button"
              data-eadmin-sgroup="${o.key}"
              class="eadmin-snav-item ${a===o.key?"is-active":o.done?"is-done":""}"
            >
              <span class="eadmin-snav-num" aria-hidden="true">${o.done?P.check:o.num}</span>
              <span class="eadmin-snav-body">
                <span class="eadmin-snav-title block">${o.title}</span>
                <span class="eadmin-snav-sub block">${f(e,o.sub)}</span>
              </span>
              ${a===o.key?`<span class="eadmin-snav-chev" aria-hidden="true">${P.chevronRight}</span>`:""}
            </button>
          `).join("")}
        </aside>

        <div class="eadmin-settings-col">
          ${v}
        </div>
      </div>

      <div class="eadmin-settings-footer">
        <button type="button" id="eadmin-btn-step3-back" class="eadmin-btn-outline md:mr-auto">&lt; Quay l\u1EA1i</button>
        <button type="button" id="eadmin-btn-save-draft" class="eadmin-btn-butter">L\u01B0u nh\xE1p</button>
        <button type="button" id="eadmin-btn-step3-next" class="eadmin-btn-primary">Ti\u1EBFp t\u1EE5c &gt;</button>
      </div>
    `}function ut(e,t){const n=t.draft||z(),a=Ae(n.id),i=N.MS_MAI_EXAM_IO&&typeof N.MS_MAI_EXAM_IO.renderQrCodeSvg=="function"?N.MS_MAI_EXAM_IO.renderQrCodeSvg(a,164):"<div>QR</div>",s=ue(e,n),d=s==="T\u1EA5t c\u1EA3 l\u1EDBp"?"G\u1EEDi th\xF4ng b\xE1o cho h\u1ECDc sinh":`G\u1EEDi th\xF4ng b\xE1o cho ${s}`,h=Array.isArray(e.appState?.data?.courses)?e.appState.data.courses:[],r=[];h.forEach(u=>{const p=Array.isArray(u.units)?u.units:[];p.length>0?p.forEach(v=>{r.push({value:`${u.id}:::${v.id}`,label:`${u.title||"Kh\xF3a h\u1ECDc"} \xB7 ${v.title||"Unit"}`})}):r.push({value:`${u.id}:::__new_unit__`,label:`${u.title||"Kh\xF3a h\u1ECDc"} \xB7 UNIT 1`})});const l=t._selectedCourseUnit&&r.some(u=>u.value===t._selectedCourseUnit)?t._selectedCourseUnit:r[0]?.value||"",m=W(n)==="published"?"\u0110\xE3 s\u1EB5n s\xE0ng \u0111\u1EC1 thi":"\u0110\xE3 t\u1EA1o \u0111\u1EC1 thi";return`
      <div class="eadmin-done-banner">
        <div class="eadmin-done-left">
          <div class="eadmin-done-check" aria-hidden="true">${P.check}</div>
          <div>
            <div class="eadmin-done-title">${m} "${f(e,n.title||"\u0110\u1EC1 thi m\u1EDBi")}"</div>
            <div class="eadmin-done-pills">
              <span class="eadmin-done-pill tabular-nums">${(n.questions||[]).length} c\xE2u</span>
              <span class="eadmin-done-pill tabular-nums">${n.durationMinutes>0?`${n.durationMinutes} ph\xFAt`:"Kh\xF4ng gi\u1EDBi h\u1EA1n"}</span>
              <span class="eadmin-done-pill">${f(e,s)}</span>
              ${n.maxAttempts>0?`<span class="eadmin-done-pill tabular-nums">T\u1ED1i \u0111a ${n.maxAttempts} l\u01B0\u1EE3t</span>`:""}
              ${n.closeAt?`<span class="eadmin-done-pill tabular-nums">H\u1EA1n ${f(e,Pe(n.closeAt))}</span>`:""}
            </div>
          </div>
        </div>
        <button type="button" id="eadmin-btn-edit-settings" class="eadmin-btn-outline">S\u1EEDa c\xE0i \u0111\u1EB7t</button>
      </div>

      <div class="eadmin-deliver-grid">
        <section class="eadmin-card">
          <div class="eadmin-card-icon-head">
            <span class="eadmin-card-tile is-rose" aria-hidden="true">${P.link}</span>
            <div>
              <div class="eadmin-card-title">Giao b\xE0i l\xE0m online</div>
              <div class="eadmin-card-sub">H\u1ECDc sinh m\u1EDF link, \u0111\u0103ng nh\u1EADp v\xE0 l\xE0m b\xE0i tr\xEAn \u0111i\u1EC7n tho\u1EA1i ho\u1EB7c m\xE1y t\xEDnh</div>
            </div>
          </div>

          <div class="eadmin-qr-grid">
            <div class="eadmin-qr-box" aria-label="M\xE3 QR d\u1EABn v\xE0o \u0111\u1EC1 thi">${i}</div>
            <div class="eadmin-copy-col">
              <div class="eadmin-copy-label">LINK L\xC0M B\xC0I</div>
              <div class="eadmin-copy-input-row">
                <input
                  id="eadmin-share-url-input"
                  type="text"
                  readonly
                  class="eadmin-copy-url border-0 bg-transparent outline-none"
                  value="${f(e,a)}"
                />
                <button type="button" id="eadmin-btn-copy-icon" class="eadmin-copy-icon-btn" title="Sao ch\xE9p link" aria-label="Sao ch\xE9p link">${P.copy}</button>
              </div>
              <div class="eadmin-qr-btn-row">
                <button type="button" id="eadmin-btn-copy-link" class="eadmin-btn-primary">
                  ${P.copy}
                  <span>Sao ch\xE9p link</span>
                </button>
                <button type="button" id="eadmin-btn-dl-qr" class="eadmin-btn-outline">T\u1EA3i m\xE3 QR</button>
              </div>
            </div>
          </div>

          <div class="eadmin-deliver-bottom-row">
            <button type="button" id="eadmin-btn-send-remind" class="eadmin-btn-amber" ${t._isReminding?"disabled":""}>
              ${P.bell}
              <span>${t._isReminding?"\u0110ang g\u1EEDi...":f(e,d)}</span>
            </button>
            <button type="button" id="eadmin-btn-preview-student" class="eadmin-btn-outline">
              ${P.eye}
              <span>Xem th\u1EED nh\u01B0 h\u1ECDc sinh</span>
            </button>
          </div>
        </section>

        <div class="eadmin-deliver-col">
          <section class="eadmin-card">
            <div class="eadmin-card-icon-head">
              <span class="eadmin-card-tile is-amber" aria-hidden="true">${P.book}</span>
              <div>
                <div class="eadmin-card-title">Th\xEAm v\xE0o kh\xF3a h\u1ECDc</div>
                <div class="eadmin-card-sub">\u0110\u1EC1 s\u1EBD xu\u1EA5t hi\u1EC7n trong ch\u1EE7 \u0111\u1EC1 b\u1EA1n ch\u1ECDn</div>
              </div>
            </div>

            ${r.length>0?`
              <div class="space-y-3">
                <select id="eadmin-course-unit-select" class="eadmin-select" aria-label="Ch\u1ECDn kh\xF3a h\u1ECDc v\xE0 ch\u1EE7 \u0111\u1EC1">
                  ${r.map(u=>`
                    <option value="${f(e,u.value)}" ${l===u.value?"selected":""}>${f(e,u.label)}</option>
                  `).join("")}
                </select>
                <button type="button" id="eadmin-btn-add-to-course" class="eadmin-btn-primary eadmin-btn-block">
                  Th\xEAm v\xE0o kh\xF3a h\u1ECDc
                </button>
              </div>
            `:`
              <p class="eadmin-field-hint">Ch\u01B0a c\xF3 kh\xF3a h\u1ECDc n\xE0o. T\u1EA1o kh\xF3a h\u1ECDc \u1EDF m\u1EE5c Kh\xF3a h\u1ECDc \u0111\u1EC3 g\u1EAFn \u0111\u1EC1 thi v\xE0o l\u1ED9 tr\xECnh.</p>
            `}
          </section>

          <section class="eadmin-card">
            <div class="eadmin-card-icon-head">
              <span class="eadmin-card-tile is-sky" aria-hidden="true">${P.printer}</span>
              <div>
                <div class="eadmin-card-title">L\xE0m b\xE0i tr\xEAn gi\u1EA5y</div>
                <div class="eadmin-card-sub">In \u0111\u1EC3 k\xE8m phi\u1EBFu tr\u1EA3 l\u1EDDi, ch\u1EE5p b\xE0i l\xE0m \u0111\u1EC3 ch\u1EA5m t\u1EF1 \u0111\u1ED9ng</div>
              </div>
            </div>
            <div class="eadmin-paper-actions">
              <button type="button" id="eadmin-btn-print-exam" class="eadmin-btn-outline">In \u0111\u1EC1</button>
              <button type="button" id="eadmin-btn-export-word" class="eadmin-btn-outline">Xu\u1EA5t Word</button>
            </div>
          </section>
        </div>
      </div>

      <div class="eadmin-deliver-footer">
        <button type="button" id="eadmin-btn-finish-draft" class="eadmin-btn-butter">L\u01B0u nh\xE1p</button>
        <button type="button" id="eadmin-btn-finish-publish" class="eadmin-btn-primary">Xu\u1EA5t b\u1EA3n \u0111\u1EC1 thi</button>
      </div>
    `}function mt(e,t){t.draft||(t.draft=z());const n=Math.max(1,Math.min(4,Number(t.step||1))),s={1:{title:!!t.editingExamId?"Ch\u1EC9nh s\u1EEDa \u0111\u1EC1 thi":"T\u1EA1o \u0111\u1EC1 thi m\u1EDBi",sub:"Ch\u1ECDn c\xE1ch t\u1EA3i l\xEAn. H\u1EC7 th\u1ED1ng s\u1EBD t\u1EF1 t\xE1ch c\xE2u h\u1ECFi \u0111\u1EC3 b\u1EA1n ki\u1EC3m tra."},2:{title:"Ki\u1EC3m tra & nh\u1EADp \u0111\xE1p \xE1n",sub:`\u0110\u1EC1: ${t.draft._sourceFileName||t.draft.title||"\u0110\u1EC1 thi m\u1EDBi"}`},3:{title:"C\xE0i \u0111\u1EB7t \u0111\u1EC1 thi",sub:"Chia th\xE0nh t\u1EEBng nh\xF3m nh\u1ECF. B\u1EA5m v\xE0o nh\xF3m b\xEAn tr\xE1i \u0111\u1EC3 ch\u1EC9nh."},4:{title:"Ho\xE0n t\u1EA5t & giao b\xE0i",sub:"\u0110\u1EC1 \u0111\xE3 s\u1EB5n s\xE0ng. G\u1EEDi link cho h\u1ECDc sinh ho\u1EB7c th\xEAm v\xE0o kh\xF3a h\u1ECDc."}}[n];let d="";return n===1?d=rt(e,t):n===2?d=lt(e,t):n===3?d=ct(e,t):d=ut(e,t),`
      <div class="eadmin-shell">
        <div>
          <button type="button" id="eadmin-btn-back-list" class="eadmin-back-link">
            ${P.chevronLeft}
            <span>Quay l\u1EA1i danh s\xE1ch \u0111\u1EC1</span>
          </button>
        </div>

        <header class="eadmin-header">
          <div class="eadmin-header-text">
            <h1 class="eadmin-title">${s.title}</h1>
            <p class="eadmin-subtitle mob-hide">${f(e,s.sub)}</p>
          </div>
          ${n===2?`
            <div class="eadmin-header-actions">
              <button type="button" id="eadmin-btn-toggle-overview" class="eadmin-btn-outline">
                ${P.list}
                <span>${t.showAllOverview?"Ch\u1EBF \u0111\u1ED9 t\u1EEBng c\xE2u":"Xem to\xE0n b\u1ED9 \u0111\u1EC1"}</span>
              </button>
            </div>
          `:""}
        </header>

        ${ot(t)}
        ${d}
      </div>
    `}function pt(e){const t=Le(e);return t.view==="wizard"?mt(e,t):st(e,t)}function ht(e,t){const n=Array.isArray(e.appState?.data?.exams)?e.appState.data.exams:[],a=[];if(n.forEach(k=>{(k.questions||[]).forEach((c,w)=>{a.push({uid:`${k.id}:::${w}`,examId:k.id,examTitle:k.title||"\u0110\u1EC1 thi",qNum:w+1,question:c})})}),a.length===0){e.showToast("Ng\xE2n h\xE0ng \u0111\u1EC1 hi\u1EC7n ch\u01B0a c\xF3 c\xE2u h\u1ECFi n\xE0o t\u1EEB c\xE1c \u0111\u1EC1 tr\u01B0\u1EDBc.","info");return}let i="",s="ALL";const d=new Set,h=()=>{const k=i.trim().toLowerCase(),c=a.filter(w=>!(s!=="ALL"&&w.examId!==s||k&&!`${w.question.question||""} ${w.examTitle}`.toLowerCase().includes(k)));return c.length===0?'<p class="eadmin-field-hint">Kh\xF4ng c\xF3 c\xE2u h\u1ECFi n\xE0o kh\u1EDBp \u0111i\u1EC1u ki\u1EC7n l\u1ECDc.</p>':c.map(w=>{const y=d.has(w.uid);return`
            <label class="eadmin-bank-item">
              <input type="checkbox" data-qbank-uid="${f(e,w.uid)}" ${y?"checked":""} class="mt-1 shrink-0" />
              <div class="min-w-0 flex-1">
                <div class="text-xs font-bold" style="color:var(--eadmin-muted)">${f(e,w.examTitle)} \xB7 C\xE2u ${w.qNum}</div>
                <div class="text-sm font-semibold break-words">${f(e,w.question.question||"(Kh\xF4ng c\xF3 n\u1ED9i dung)")}</div>
              </div>
            </label>
          `}).join("")};e.openModal("Ng\xE2n h\xE0ng c\xE2u h\u1ECFi",`
        <div class="eadmin-shell eadmin-modal-scope">
          <div class="eadmin-field-grid">
            <input id="eadmin-qbank-search" type="search" class="eadmin-input" placeholder="T\xECm theo n\u1ED9i dung c\xE2u h\u1ECFi..." />
            <select id="eadmin-qbank-exam-filter" class="eadmin-select">
              <option value="ALL">T\u1EA5t c\u1EA3 \u0111\u1EC1 (${a.length} c\xE2u)</option>
              ${n.filter(k=>(k.questions||[]).length>0).map(k=>`<option value="${f(e,k.id)}">${f(e,k.title)} (${k.questions.length})</option>`).join("")}
            </select>
          </div>
          <div id="eadmin-qbank-list" class="eadmin-bank-list">${h()}</div>
          <div class="flex flex-wrap items-center justify-end gap-2.5 pt-2">
            <button type="button" id="eadmin-qbank-cancel" class="eadmin-btn-outline">H\u1EE7y</button>
            <button type="button" id="eadmin-qbank-import" class="eadmin-btn-primary">Th\xEAm 0 c\xE2u v\xE0o \u0111\u1EC1</button>
          </div>
        </div>
      `,"max-w-2xl");const r=document.getElementById("eadmin-qbank-list"),l=document.getElementById("eadmin-qbank-import"),m=document.getElementById("eadmin-qbank-search"),u=document.getElementById("eadmin-qbank-exam-filter"),p=document.getElementById("eadmin-qbank-cancel"),v=()=>{l&&(l.textContent=`Th\xEAm ${d.size} c\xE2u v\xE0o \u0111\u1EC1`)},o=()=>{r&&r.querySelectorAll("[data-qbank-uid]").forEach(k=>{k.onchange=()=>{const c=k.getAttribute("data-qbank-uid");k.checked?d.add(c):d.delete(c),v()}})},T=()=>{r&&(r.innerHTML=h(),o())};o(),m&&(m.oninput=k=>{i=k.target.value,T()}),u&&(u.onchange=k=>{s=k.target.value,T()}),p&&(p.onclick=()=>e.closeModal()),l&&(l.onclick=()=>{if(d.size===0){e.showToast("H\xE3y ch\u1ECDn \xEDt nh\u1EA5t 1 c\xE2u h\u1ECFi \u0111\u1EC3 th\xEAm v\xE0o \u0111\u1EC1.","warning");return}t.draft||(t.draft=z());const k=t.draft.questions.length;a.forEach(c=>{if(!d.has(c.uid))return;const w=re(JSON.parse(JSON.stringify(c.question)),t.draft.questions.length,c.question?.points??.25);w.passageId="",t.draft.questions.push(w)}),t.step=2,t.selectedQIdx=k,t.showAllOverview=!1,e.closeModal(),e.render(),e.showToast(`\u0110\xE3 th\xEAm ${d.size} c\xE2u h\u1ECFi t\u1EEB ng\xE2n h\xE0ng \u0111\u1EC1.`,"success")})}function Be(e,t,n){const a=t.draft;if(!a)return;Array.isArray(a.passages)||(a.passages=[]);const i=a.questions||[],s=t.selectedQIdx+1,d=n?i.map((g,b)=>g.passageId===n.id?b+1:null).filter(Boolean):[s],h=d.length?d[0]:s,r=d.length?d[d.length-1]:s,l=n?[]:a.passages;e.openModal(n?"Ch\u1EC9nh s\u1EEDa \u0111o\u1EA1n v\u0103n":"Nh\u1EADn di\u1EC7n & g\u1EAFn \u0111o\u1EA1n v\u0103n",`
        <div class="eadmin-shell eadmin-modal-scope">
          ${!n&&l.length>0?`
            <div class="eadmin-field">
              <label for="eadmin-passage-pick" class="eadmin-field-label">Ch\u1ECDn \u0111o\u1EA1n v\u0103n c\xF3 s\u1EB5n ho\u1EB7c t\u1EA1o m\u1EDBi</label>
              <select id="eadmin-passage-pick" class="eadmin-select">
                <option value="__new__">+ T\u1EA1o \u0111o\u1EA1n v\u0103n m\u1EDBi</option>
                ${l.map(g=>`<option value="${f(e,g.id)}">${f(e,g.title||g.id)}</option>`).join("")}
              </select>
            </div>
          `:""}
          <details id="eadmin-passage-quick-details" class="eadmin-note-box">
            <summary class="cursor-pointer font-bold flex items-center justify-between gap-2 select-none" style="color:var(--eadmin-primary)">
              <span>T\xE1ch nhanh t\u1EEB v\u0103n b\u1EA3n d\xE1n</span>
              <span class="text-xs font-semibold" style="color:var(--eadmin-muted)">M\u1EDF / Thu g\u1ECDn</span>
            </summary>
            <div class="mt-3 space-y-2.5">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <span class="eadmin-field-hint">D\xE1n \u0111o\u1EA1n v\u0103n \u0111\u1ECDc hi\u1EC3u / \u0111i\u1EC1n t\u1EEB (c\xF3 th\u1EC3 k\xE8m c\xE2u h\u1ECFi) ho\u1EB7c t\u1EF1 nh\u1EADn t\u1EEB \u0111\u1EC1 hi\u1EC7n t\u1EA1i.</span>
                <button type="button" id="eadmin-passage-auto-detect" class="eadmin-btn-soft eadmin-btn-sm">
                  T\u1EF1 nh\u1EADn t\u1EEB \u0111\u1EC1 hi\u1EC7n t\u1EA1i
                </button>
              </div>
              <textarea
                id="eadmin-passage-quick-text"
                class="eadmin-textarea font-mono text-xs"
                rows="5"
                placeholder="VD: Exercise 8: Mark the letter A, B, C, or D... from 1 to 5.&#10;Ha Noi Then and Now&#10;... (1) ________ ... (5) ________&#10;Question 1:&#10;A. ...  B. ...  C. ...  D. ..."
              ></textarea>
              <div id="eadmin-passage-quick-preview" class="eadmin-field-hint"></div>
              <div class="flex flex-wrap items-center gap-2">
                <select id="eadmin-passage-quick-mode" class="eadmin-select flex-1 min-w-[200px]" aria-label="C\xE1ch \xE1p d\u1EE5ng \u0111o\u1EA1n v\u0103n t\xE1ch nhanh">
                  <option value="auto">T\u1EF1 \u0111\u1ED9ng (t\u1EA1o \u0111o\u1EA1n v\u0103n &amp; g\u1EAFn ph\u1EA1m vi c\xE2u)</option>
                  <option value="link_only">Ch\u1EC9 t\u1EA1o \u0111o\u1EA1n v\u0103n &amp; g\u1EAFn c\xE1c c\xE2u \u0111ang c\xF3</option>
                  <option value="append_questions">T\u1EA1o \u0111o\u1EA1n v\u0103n &amp; th\xEAm c\xE2u h\u1ECFi m\u1EDBi v\xE0o \u0111\u1EC1</option>
                </select>
                <button type="button" id="eadmin-passage-quick-apply" class="eadmin-btn-primary eadmin-btn-sm">
                  T\xE1ch &amp; t\u1EA1o \u0111o\u1EA1n v\u0103n
                </button>
              </div>
            </div>
          </details>
          <div class="eadmin-field">
            <label for="eadmin-passage-title" class="eadmin-field-label">Ti\xEAu \u0111\u1EC1 \u0111o\u1EA1n v\u0103n</label>
            <input id="eadmin-passage-title" type="text" class="eadmin-input" value="${f(e,n?n.title:`\u0110o\u1EA1n v\u0103n ${a.passages.length+1}`)}" />
          </div>
          <div class="eadmin-field">
            <label for="eadmin-passage-content" class="eadmin-field-label">N\u1ED9i dung \u0111o\u1EA1n v\u0103n</label>
            <textarea id="eadmin-passage-content" class="eadmin-textarea" rows="6" placeholder="Nh\u1EADp ho\u1EB7c d\xE1n \u0111o\u1EA1n v\u0103n \u0111\u1ECDc hi\u1EC3u / \u0111i\u1EC1n t\u1EEB...">${f(e,n?n.content:"")}</textarea>
          </div>
          <div class="eadmin-field-grid">
            <div class="eadmin-field">
              <label for="eadmin-passage-from" class="eadmin-field-label">\xC1p d\u1EE5ng t\u1EEB c\xE2u</label>
              <input id="eadmin-passage-from" type="number" min="1" max="${Math.max(1,i.length)}" value="${h}" class="eadmin-input tabular-nums" />
            </div>
            <div class="eadmin-field">
              <label for="eadmin-passage-to" class="eadmin-field-label">\u0110\u1EBFn c\xE2u</label>
              <input id="eadmin-passage-to" type="number" min="1" max="${Math.max(1,i.length)}" value="${r}" class="eadmin-input tabular-nums" />
            </div>
          </div>
          <div class="flex flex-wrap items-center justify-between gap-2.5 pt-2">
            <div>
              ${n?'<button type="button" id="eadmin-passage-unlink" class="eadmin-btn-danger eadmin-btn-sm">G\u1EE1 li\xEAn k\u1EBFt</button>':""}
            </div>
            <div class="flex flex-wrap items-center gap-2.5">
              <button type="button" id="eadmin-passage-cancel" class="eadmin-btn-outline">H\u1EE7y</button>
              <button type="button" id="eadmin-passage-save" class="eadmin-btn-primary">L\u01B0u \u0111o\u1EA1n v\u0103n</button>
            </div>
          </div>
        </div>
      `,"max-w-xl");const m=document.getElementById("eadmin-passage-pick"),u=document.getElementById("eadmin-passage-title"),p=document.getElementById("eadmin-passage-content"),v=document.getElementById("eadmin-passage-from"),o=document.getElementById("eadmin-passage-to"),T=document.getElementById("eadmin-passage-save"),k=document.getElementById("eadmin-passage-cancel"),c=document.getElementById("eadmin-passage-unlink"),w=document.getElementById("eadmin-passage-quick-details"),y=document.getElementById("eadmin-passage-quick-text"),S=document.getElementById("eadmin-passage-quick-preview"),I=document.getElementById("eadmin-passage-quick-mode"),M=document.getElementById("eadmin-passage-quick-apply"),U=document.getElementById("eadmin-passage-auto-detect"),$=(g,b,A,x)=>{let q=x;if(q){const L=a.passages.find(_=>_.id===q);L&&(L.title=g.title,L.content=g.content)}else q=`p-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,5)}`,a.passages.push({id:q,title:g.title,content:g.content,audioUrl:"",imageUrl:""});for(let L=0;L<a.questions.length;L+=1){const _=L+1;_>=b&&_<=A?a.questions[L].passageId=q:n&&a.questions[L].passageId===q&&(a.questions[L].passageId="")}return q},D=g=>{const b=String(g||"").trim();if(!b)return null;const A=N.MS_MAI_PARSER,x=A&&typeof A.parseExamDocument=="function"?A.parseExamDocument(b,{autoDetectAnswers:t.autoDetectAnswers!==!1,autoDetectPassages:!0,totalScore:10}):null,q=Array.isArray(x?.passages)?x.passages:[],L=Array.isArray(x?.questions)?x.questions:[],_=Oe(b),H=q[0]?.content||_.content,K=we(b,s,Math.max(i.length,L.length||i.length))||we(H,s,Math.max(i.length,L.length||i.length)),Q=q[0]?.title||(_.title?`\u0110o\u1EA1n v\u0103n ${a.passages.length+1}: ${_.title}`:`\u0110o\u1EA1n v\u0103n ${a.passages.length+1}`);return{parsedPassages:q,parsedQuestions:L,passageTitle:Q,passageContent:H,range:K}};y&&S&&(y.oninput=()=>{const g=D(y.value);if(!g||!g.passageContent){S.textContent="";return}const b=[`Nh\u1EADn di\u1EC7n \u0111\u01B0\u1EE3c ${Math.max(1,g.parsedPassages.length)} \u0111o\u1EA1n v\u0103n`];g.range&&b.push(`ph\u1EA1m vi C\xE2u ${g.range.start}\u2013${g.range.end}`),g.parsedQuestions.length>0&&b.push(`${g.parsedQuestions.length} c\xE2u h\u1ECFi k\xE8m theo`),S.textContent=b.join(" \xB7 ")}),U&&(U.onclick=()=>{const g=N.MS_MAI_PARSER;if(t.ocrRawText&&t.ocrRawText.trim()&&g&&typeof g.parseExamDocument=="function"){const q=g.parseExamDocument(t.ocrRawText,{autoDetectAnswers:t.autoDetectAnswers!==!1,autoDetectPassages:!0,totalScore:10}),L=Array.isArray(q?.passages)?q.passages:[];if(L.length>0){const _=Array.isArray(q.questions)?q.questions:[],H=_[t.selectedQIdx];let K=H?.passageId&&L.find(Q=>Q.id===H.passageId)||L.find(Q=>!a.passages.some(G=>String(G.content||"").slice(0,60)===String(Q.content||"").slice(0,60)))||L[0];if(K){const Q=_.map((R,ae)=>R.passageId===K.id?ae:-1).filter(R=>R>=0);let G=s,X=s;if(Q.length>0&&_.length===i.length)G=Q[0]+1,X=Q[Q.length-1]+1,Q.forEach(R=>{(!i[R].question.trim()||i[R].question.length>_[R].question.length+80)&&(i[R].question=_[R].question)});else{const R=we(`${K.title||""}
${K.content||""}`,s,i.length);R?(G=R.start,X=R.end):Q.length>1&&(G=s,X=Math.min(i.length,s+Q.length-1))}$({title:K.title||`\u0110o\u1EA1n v\u0103n ${a.passages.length+1}`,content:K.content||""},G,X,n?.id||null),t.selectedQIdx=Math.max(0,G-1),e.closeModal(),e.render(),e.showToast(`\u0110\xE3 t\u1EF1 nh\u1EADn \u0111o\u1EA1n v\u0103n v\xE0 li\xEAn k\u1EBFt C\xE2u ${G}\u2013${X}!`,"success");return}}}const b=[t.selectedQIdx,...i.map((q,L)=>L).filter(q=>q!==t.selectedQIdx)];for(const q of b){const L=i[q];if(!L||L.passageId)continue;const _=String(L.question||"").trim();if(!(/(?:Read\s+the\s+following|Đọc\s+(?:đoạn\s+văn|bài\s+đọc)|PASSAGE\s*\d+)/i.test(_)||(_.match(/\(\d{1,2}\)\s*(?:_{2,}|\.{4,}|…{2,})/g)||[]).length>=2||_.includes(`
`)&&_.length>220))continue;const K=Oe(_);let Q=K.content||_,G="";const X=Q.split(`
`);if(X.length>=2&&!(_.match(/\(\d{1,2}\)\s*(?:_{2,}|\.{4,}|…{2,})/g)||[]).length&&X[X.length-1].length<160&&/(?:\?|____|\.\.\.\.|Question\s+\d+)/i.test(X[X.length-1])?(G=X.pop().trim(),Q=X.join(`
`).trim()):(_.match(/\(\d{1,2}\)\s*(?:_{2,}|\.{4,}|…{2,})/g)||[]).length>=2&&(G=`Question ${q+1} \u2014 Ch\u1ED7 tr\u1ED1ng (${q+1})`),!Q)continue;const R=we(_,q+1,i.length),ae=R?R.start:q+1;let C=R?R.end:q+1;if(!R)for(let B=q+1;B<i.length;B+=1){const F=i[B];if(!F||F.passageId)break;const O=String(F.question||"").trim();if(!O||/^Question\s+\d+\s*[—\-]/i.test(O)||/(?:passage|paragraph|author|main\s+idea|best\s+title|according\s+to|đoạn\s+văn)/i.test(O))C=B+1;else break}G&&(L.question=G);const E=K.title?`\u0110o\u1EA1n v\u0103n ${a.passages.length+1}: ${K.title}`:`\u0110o\u1EA1n v\u0103n ${a.passages.length+1}`;$({title:E,content:Q},ae,C,n?.id||null),t.selectedQIdx=Math.max(0,ae-1),e.closeModal(),e.render(),e.showToast(`\u0110\xE3 t\xE1ch \u0111o\u1EA1n v\u0103n t\u1EEB C\xE2u ${q+1} v\xE0 li\xEAn k\u1EBFt C\xE2u ${ae}\u2013${C}!`,"success");return}let A=-1,x=-1;for(let q=0;q<i.length;q+=1){if(i[q].passageId){if(A>=0)break;continue}const L=String(i[q].question||"").trim();if(!L||/^Question\s+\d+(?:\s*[—\-]\s*Chỗ trống.*)?$/i.test(L)||/(?:passage|paragraph|author|writer|main\s+idea|best\s+title|according\s+to|inferred|đoạn\s+văn|bài\s+đọc)/i.test(L))A<0&&(A=q+1),x=q+1;else if(A>=0)break}if(A>0&&x>=A){v&&(v.value=String(A)),o&&(o.value=String(x)),p&&p.focus(),e.showToast(`G\u1EE3i \xFD ph\u1EA1m vi C\xE2u ${A}\u2013${x}. D\xE1n n\u1ED9i dung \u0111o\u1EA1n v\u0103n r\u1ED3i b\u1EA5m L\u01B0u ho\u1EB7c d\xF9ng \xF4 t\xE1ch nhanh.`,"info");return}w&&(w.open=!0),y&&y.focus(),e.showToast("Ch\u01B0a t\xECm th\u1EA5y \u0111o\u1EA1n v\u0103n \u1EA9n trong \u0111\u1EC1 hi\u1EC7n t\u1EA1i. H\xE3y d\xE1n v\u0103n b\u1EA3n v\xE0o \xF4 t\xE1ch nhanh.","info")}),M&&(M.onclick=()=>{const g=String(y?.value||"").trim();if(!g){e.showToast("Vui l\xF2ng d\xE1n \u0111o\u1EA1n v\u0103n ho\u1EB7c \u0111o\u1EA1n v\u0103n k\xE8m c\xE2u h\u1ECFi tr\u01B0\u1EDBc khi t\xE1ch.","warning");return}const b=D(g);if(!b||!b.passageContent){e.showToast("Ch\u01B0a nh\u1EADn di\u1EC7n \u0111\u01B0\u1EE3c n\u1ED9i dung \u0111o\u1EA1n v\u0103n h\u1EE3p l\u1EC7.","warning");return}const A=I?.value||"auto";if(b.parsedQuestions.length>0&&(A==="append_questions"||A==="auto"&&b.parsedPassages.length>0)){const Q={},G=b.parsedPassages.length>0?b.parsedPassages:[{id:"p-quick",title:b.passageTitle,content:b.passageContent}];G.forEach((E,B)=>{const F=`p-${Date.now().toString(36)}-${B}`;Q[E.id]=F,a.passages.push({id:F,title:E.title||`\u0110o\u1EA1n v\u0103n ${a.passages.length+1}`,content:E.content||b.passageContent,audioUrl:"",imageUrl:""})});const X=Q[G[0].id],R=b.parsedQuestions.map(E=>({...E,passageId:E.passageId&&Q[E.passageId]||X}));a.questions.length===1&&!a.questions[0].passageId&&(!String(a.questions[0].question||"").trim()||a.questions[0].question==="She ____ to school every day.")&&(a.questions=[],t.selectedQIdx=0);const C=be(a,t,R,"end");e.closeModal(),e.render(),e.showToast(`\u0110\xE3 t\xE1ch ${G.length} \u0111o\u1EA1n v\u0103n v\xE0 th\xEAm ${C} c\xE2u h\u1ECFi!`,"success");return}const L=Math.max(1,Math.min(i.length,parseInt(v?.value||String(s),10)||s)),_=Math.max(L,Math.min(i.length,parseInt(o?.value||String(L),10)||L)),H=b.range?Math.max(1,Math.min(i.length,b.range.start)):L,K=b.range?Math.max(H,Math.min(i.length,b.range.end)):_;$({title:b.passageTitle,content:b.passageContent},H,K,n?.id||null),t.selectedQIdx=Math.max(0,H-1),e.closeModal(),e.render(),e.showToast(`\u0110\xE3 t\u1EA1o \u0111o\u1EA1n v\u0103n v\xE0 li\xEAn k\u1EBFt C\xE2u ${H}\u2013${K}!`,"success")}),m&&(m.onchange=()=>{const g=m.value;if(g==="__new__")u&&(u.value=`\u0110o\u1EA1n v\u0103n ${a.passages.length+1}`),p&&(p.value=""),v&&(v.value=String(s)),o&&(o.value=String(s));else{const b=a.passages.find(A=>A.id===g);if(b){u&&(u.value=b.title||""),p&&(p.value=b.content||"");const A=i.map((x,q)=>x.passageId===b.id?q+1:null).filter(Boolean);A.length>0&&(v&&(v.value=String(A[0])),o&&(o.value=String(A[A.length-1])))}}}),k&&(k.onclick=()=>e.closeModal()),c&&n&&(c.onclick=()=>{i[t.selectedQIdx].passageId="",e.closeModal(),e.render(),e.showToast("\u0110\xE3 g\u1EE1 c\xE2u h\u1ECFi kh\u1ECFi \u0111o\u1EA1n v\u0103n.","info")}),T&&(T.onclick=()=>{const g=(u?.value||"").trim()||`\u0110o\u1EA1n v\u0103n ${a.passages.length+1}`,b=(p?.value||"").trim();if(!b){e.showToast("Vui l\xF2ng nh\u1EADp n\u1ED9i dung \u0111o\u1EA1n v\u0103n.","warning");return}const A=Math.max(1,Math.min(i.length,parseInt(v?.value||String(s),10)||s)),x=Math.max(A,Math.min(i.length,parseInt(o?.value||String(A),10)||A));let q=n?.id;!q&&m&&m.value!=="__new__"&&(q=m.value),$({title:g,content:b},A,x,q),e.closeModal(),e.render(),e.showToast("\u0110\xE3 l\u01B0u \u0111o\u1EA1n v\u0103n th\xE0nh c\xF4ng!","success")})}function gt(e,t){const n=t.draft;if(!n)return;const i=(n.questions||[])[t.selectedQIdx],s=String(i?.question||"").trim(),d=/(?:^|\n)\s*[a-f][.)]\s+/i.test(s);let h="",r="",l="";if(d){const S=s.split(`
`),I=S.findIndex(U=>/^\[(?:Adapted|Source|Nguồn)[^\]]*\]_?$/i.test(U.trim()));I>=0?(r=S[I].trim(),h=S.filter((U,$)=>$!==I).join(`
`).trim()):h=s;const M=V.indexOf(String(i?.correct||"").toUpperCase());M>=0&&i?.options?.[M]&&(l=Y(i.options[M],M))}const m=!s||s==="She ____ to school every day."||d;e.openModal("T\u1EA1o c\xE2u S\u1EAFp x\u1EBFp (a-b-c-d)",`
        <div class="eadmin-shell eadmin-modal-scope">
          <div class="eadmin-field">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <label for="eadmin-ordering-lines" class="eadmin-field-label">C\xE1c c\xE2u / l\u01B0\u1EE3t h\u1ED9i tho\u1EA1i c\u1EA7n s\u1EAFp x\u1EBFp (t\u1EF1 \u0111\xE1nh a. b. c... n\u1EBFu ch\u01B0a c\xF3 nh\xE3n)</label>
              <button type="button" id="eadmin-ordering-autolabel" class="eadmin-btn-soft eadmin-btn-sm">
                T\u1EF1 \u0111\xE1nh nh\xE3n a. b. c...
              </button>
            </div>
            <textarea
              id="eadmin-ordering-lines"
              class="eadmin-textarea"
              rows="6"
              placeholder="D\xE1n m\u1ED7i c\xE2u 1 d\xF2ng (kh\xF4ng c\u1EA7n g\xF5 s\u1EB5n a. b. c. c\u0169ng \u0111\u01B0\u1EE3c):&#10;This can include walking, cycling, or playing a sport.&#10;First, try to get at least 30 minutes of physical activity.&#10;Besides exercise, eating a balanced diet is important.&#10;Finally, ensure you get 7-8 hours of sleep each night."
            >${f(e,h)}</textarea>
          </div>

          <div class="eadmin-field-grid">
            <div class="eadmin-field">
              <label for="eadmin-ordering-source" class="eadmin-field-label">Ngu\u1ED3n tr\xEDch d\u1EABn (kh\xF4ng b\u1EAFt bu\u1ED9c)</label>
              <input
                id="eadmin-ordering-source"
                type="text"
                class="eadmin-input"
                placeholder="VD: [Adapted from Global Success]"
                value="${f(e,r)}"
              />
            </div>
            <div class="eadmin-field">
              <label for="eadmin-ordering-correct" class="eadmin-field-label">Th\u1EE9 t\u1EF1 \u0111\xFAng (VD: d-b-c-e-a-f)</label>
              <div class="flex items-center gap-2">
                <input
                  id="eadmin-ordering-correct"
                  type="text"
                  class="eadmin-input font-mono"
                  placeholder="d-b-c-e-a-f"
                  value="${f(e,l)}"
                />
                <button type="button" id="eadmin-ordering-clear-seq" class="eadmin-btn-outline eadmin-btn-sm">X\xF3a</button>
              </div>
            </div>
          </div>

          <div class="eadmin-field">
            <span class="eadmin-field-hint">Ho\u1EB7c b\u1EA5m ch\u1ECDn nhanh c\xE1c ch\u1EEF c\xE1i theo \u0111\xFAng th\u1EE9 t\u1EF1:</span>
            <div class="flex flex-wrap items-center gap-1.5" id="eadmin-ordering-chips">
              ${["a","b","c","d","e","f"].map(S=>`<button type="button" data-eadmin-order-chip="${S}" class="eadmin-tool-pill">${S}.</button>`).join("")}
            </div>
          </div>

          <div class="eadmin-field">
            <div class="eadmin-field-label">C\xE1ch \xE1p d\u1EE5ng v\xE0o \u0111\u1EC1 thi</div>
            <div class="eadmin-radio-group">
              <label class="eadmin-radio-row ${m?"is-selected":""}">
                <input type="radio" name="eadmin-ordering-target" value="current" ${m?"checked":""} />
                <span>\xC1p d\u1EE5ng cho c\xE2u \u0111ang s\u1EEDa (C\xE2u ${t.selectedQIdx+1})</span>
              </label>
              <label class="eadmin-radio-row ${m?"":"is-selected"}">
                <input type="radio" name="eadmin-ordering-target" value="new" ${m?"":"checked"} />
                <span>Th\xEAm th\xE0nh c\xE2u m\u1EDBi</span>
              </label>
            </div>
          </div>

          <div id="eadmin-ordering-preview" class="eadmin-note-box space-y-2"></div>

          <div class="flex flex-wrap items-center justify-end gap-2.5 pt-1">
            <button type="button" id="eadmin-ordering-cancel" class="eadmin-btn-outline">H\u1EE7y</button>
            <button type="button" id="eadmin-ordering-apply" class="eadmin-btn-primary">T\u1EA1o c\xE2u s\u1EAFp x\u1EBFp</button>
          </div>
        </div>
      `,"max-w-2xl");const u=document.getElementById("eadmin-ordering-lines"),p=document.getElementById("eadmin-ordering-autolabel"),v=document.getElementById("eadmin-ordering-source"),o=document.getElementById("eadmin-ordering-correct"),T=document.getElementById("eadmin-ordering-clear-seq"),k=document.getElementById("eadmin-ordering-preview"),c=document.getElementById("eadmin-ordering-cancel"),w=document.getElementById("eadmin-ordering-apply"),y=()=>{if(o){const M=new Set(String(o.value||"").toLowerCase().split(/[^a-f]+/).filter(Boolean));document.querySelectorAll("[data-eadmin-order-chip]").forEach(U=>{const $=U.getAttribute("data-eadmin-order-chip");U.classList.toggle("is-active",M.has($))})}if(!k)return;const S=ye(u?.value||"",v?.value||"");if(!S){k.innerHTML="<span>Nh\u1EADp c\xE1c c\xE2u \u1EDF tr\xEAn \u0111\u1EC3 xem tr\u01B0\u1EDBc \u0111\u1EC1 b\xE0i v\xE0 4 ph\u01B0\u01A1ng \xE1n A\u2013D t\u1EF1 \u0111\u1ED9ng.</span>";return}const I=N.MS_MAI_PARSER;if(!I||typeof I.formatOrderingQuestion!="function"){k.innerHTML='<span style="color:var(--eadmin-warn-ink)">Parser ch\u01B0a h\u1ED7 tr\u1EE3 <code>formatOrderingQuestion</code>.</span>';return}try{const M=I.formatOrderingQuestion(S,o?.value||""),U=typeof e.formatExamQuestionHtml=="function"?e.formatExamQuestionHtml(M?.stem||S):f(e,M?.stem||S).replace(/\n/g,"<br>"),$=(M?.options||[]).map((D,g)=>{const b=V[g]||String(g+1),A=String(M?.correct||"").toUpperCase()===b;return`<div class="text-xs font-bold ${A?"underline":""}" style="color:${A?"var(--eadmin-ok-ink)":"var(--eadmin-ink)"}">${f(e,D)}${A?" \u2713":""}</div>`}).join("");k.innerHTML=`
          <div class="text-xs font-extrabold uppercase tracking-wide" style="color:var(--eadmin-muted)">Xem tr\u01B0\u1EDBc c\xE2u h\u1ECFi</div>
          <div class="text-sm font-semibold leading-relaxed" style="color:var(--eadmin-ink)">${U}</div>
          <div class="grid grid-cols-2 gap-1.5 pt-1">${$}</div>
        `}catch(M){k.textContent=M?.message||"Kh\xF4ng th\u1EC3 xem tr\u01B0\u1EDBc c\xE2u s\u1EAFp x\u1EBFp."}};p&&u&&(p.onclick=()=>{const S=ye(u.value,"");if(!S){e.showToast("H\xE3y nh\u1EADp n\u1ED9i dung c\xE1c c\xE2u tr\u01B0\u1EDBc khi \u0111\xE1nh nh\xE3n.","warning");return}u.value=S,y()}),u&&(u.oninput=y),v&&(v.oninput=y),o&&(o.oninput=y),document.querySelectorAll("[data-eadmin-order-chip]").forEach(S=>{S.onclick=()=>{if(!o)return;const I=S.getAttribute("data-eadmin-order-chip"),M=String(o.value||"").toLowerCase().split(/[^a-f]+/).filter(Boolean),U=M.indexOf(I);U>=0?M.splice(U,1):M.push(I),o.value=M.join("-"),y()}}),T&&o&&(T.onclick=()=>{o.value="",y()}),document.querySelectorAll('input[name="eadmin-ordering-target"]').forEach(S=>{S.onchange=()=>{document.querySelectorAll('input[name="eadmin-ordering-target"]').forEach(I=>{I.closest(".eadmin-radio-row")?.classList.toggle("is-selected",I.checked)})}}),y(),c&&(c.onclick=()=>e.closeModal()),w&&(w.onclick=()=>{const S=ye(u?.value||"",v?.value||"");if(!S){e.showToast("Vui l\xF2ng nh\u1EADp c\xE1c c\xE2u c\u1EA7n s\u1EAFp x\u1EBFp.","warning");return}const I=N.MS_MAI_PARSER;if(!I||typeof I.formatOrderingQuestion!="function"){e.showToast("Ch\u1EE9c n\u0103ng formatOrderingQuestion tr\xEAn parser ch\u01B0a s\u1EB5n s\xE0ng.","error");return}const M=I.formatOrderingQuestion(S,String(o?.value||"").trim());if(!M||!String(M.stem||"").trim()){e.showToast("Kh\xF4ng th\u1EC3 t\u1EA1o c\xE2u s\u1EAFp x\u1EBFp t\u1EEB n\u1ED9i dung v\u1EEBa nh\u1EADp.","warning");return}const U=Array.isArray(M.options)&&M.options.length>=2?M.options.slice(0,6):["A. ","B. ","C. ","D. "],$=V.includes(String(M.correct||"").toUpperCase())?String(M.correct).toUpperCase():"";if((document.querySelector('input[name="eadmin-ordering-target"]:checked')?.value||"current")==="new")be(n,t,[{type:"mcq",question:M.stem,options:U,correct:$,acceptedAnswers:[]}],"end"),e.closeModal(),e.render(),e.showToast("\u0110\xE3 th\xEAm c\xE2u S\u1EAFp x\u1EBFp m\u1EDBi v\xE0o \u0111\u1EC1 thi!","success");else{const g=n.questions[t.selectedQIdx];g&&(g.type="mcq",g.question=M.stem,g.options=U,g.correct=$,g.acceptedAnswers=[]),e.closeModal(),e.render(),e.showToast(`\u0110\xE3 \xE1p d\u1EE5ng c\xE2u S\u1EAFp x\u1EBFp cho C\xE2u ${t.selectedQIdx+1}!`,"success")}})}function ft(e,t){const n=t.draft;if(!n)return;const a=n.questions||[];let i="en";e.openModal("Nh\u1EADp nhanh b\u1EA3ng \u0110\xFAng / Sai",`
        <div class="eadmin-shell eadmin-modal-scope">
          <div class="eadmin-field-grid">
            <div class="eadmin-field">
              <div class="eadmin-field-label">Ng\xF4n ng\u1EEF nh\xE3n l\u1EF1a ch\u1ECDn</div>
              <div class="eadmin-segmented" role="group" aria-label="Ch\u1ECDn nh\xE3n True/False ho\u1EB7c \u0110\xFAng/Sai">
                <button type="button" data-eadmin-tf-lang="en" class="eadmin-seg-btn is-active">True / False</button>
                <button type="button" data-eadmin-tf-lang="vi" class="eadmin-seg-btn">\u0110\xFAng / Sai</button>
              </div>
            </div>
            <div class="eadmin-field">
              <label for="eadmin-tf-pos" class="eadmin-field-label">V\u1ECB tr\xED th\xEAm v\xE0o \u0111\u1EC1</label>
              <select id="eadmin-tf-pos" class="eadmin-select">
                <option value="end">Th\xEAm v\xE0o cu\u1ED1i \u0111\u1EC1 (sau C\xE2u ${a.length})</option>
                <option value="after">Ch\xE8n ngay sau C\xE2u ${t.selectedQIdx+1}</option>
              </select>
            </div>
          </div>

          <div class="eadmin-field">
            <label for="eadmin-tf-input" class="eadmin-field-label">D\xE1n danh s\xE1ch c\xE2u ph\xE1t bi\u1EC3u ho\u1EB7c b\u1EA3ng copy t\u1EEB Word</label>
            <textarea
              id="eadmin-tf-input"
              class="eadmin-textarea font-mono text-xs"
              rows="7"
              placeholder="H\u1ED7 tr\u1EE3 c\u1EA3 2 d\u1EA1ng:&#10;1) \u0110\xFAng / Sai nhi\u1EC1u \xFD (THPT 2025):&#10;C\xE1c ph\xE1t bi\u1EC3u v\u1EC1 dung d\u1ECBch methylamine:&#10;a) Ph\u1EA3n \u1EE9ng v\u1EDBi HCl t\u1EA1o th\xE0nh CH3NH3Cl. (\u0110)&#10;b) Ho\xE0 tan Cu(OH)2 t\u1EA1o th\xE0nh [Cu(CH3NH2)4](OH)2. (\u0110)&#10;c) Ph\u1EA3n \u1EE9ng v\u1EDBi FeCl3 t\u1EA1o th\xE0nh k\u1EBFt t\u1EE7a Fe(OH)3. (\u0110)&#10;d) L\xE0m qu\u1EF3 t\xEDm h\xF3a \u0111\u1ECF. (S)&#10;&#10;2) Danh s\xE1ch t\u1EEBng c\xE2u \u0111\u01A1n ho\u1EB7c b\u1EA3ng Word:&#10;1. C\xE2u ph\xE1t bi\u1EC3u th\u1EE9 nh\u1EA5t | True"
            ></textarea>
          </div>

          <div id="eadmin-tf-preview" class="eadmin-note-box space-y-1.5">
            <span>D\xE1n n\u1ED9i dung \u1EDF tr\xEAn \u0111\u1EC3 h\u1EC7 th\u1ED1ng nh\u1EADn di\u1EC7n t\u1EF1 \u0111\u1ED9ng s\u1ED1 c\xE2u \u0110\xFAng / Sai.</span>
          </div>

          <div class="flex flex-wrap items-center justify-end gap-2.5 pt-1">
            <button type="button" id="eadmin-tf-cancel" class="eadmin-btn-outline">H\u1EE7y</button>
            <button type="button" id="eadmin-tf-submit" class="eadmin-btn-primary">Th\xEAm v\xE0o \u0111\u1EC1 thi</button>
          </div>
        </div>
      `,"max-w-2xl");const s=document.getElementById("eadmin-tf-input"),d=document.getElementById("eadmin-tf-pos"),h=document.getElementById("eadmin-tf-preview"),r=document.getElementById("eadmin-tf-cancel"),l=document.getElementById("eadmin-tf-submit"),m=()=>{if(!h)return;const u=String(s?.value||"");if(!u.trim()){h.innerHTML="<span>D\xE1n n\u1ED9i dung \u1EDF tr\xEAn \u0111\u1EC3 h\u1EC7 th\u1ED1ng nh\u1EADn di\u1EC7n t\u1EF1 \u0111\u1ED9ng s\u1ED1 c\xE2u \u0110\xFAng / Sai.</span>";return}const p=N.MS_MAI_PARSER;if(!p||typeof p.parseTrueFalseBatchText!="function"){h.innerHTML='<span style="color:var(--eadmin-warn-ink)">Parser ch\u01B0a h\u1ED7 tr\u1EE3 <code>parseTrueFalseBatchText</code>.</span>';return}const v=p.parseTrueFalseBatchText(u,i)||[];if(v.length===0){h.innerHTML='<span style="color:var(--eadmin-warn-ink)">Ch\u01B0a nh\u1EADn di\u1EC7n \u0111\u01B0\u1EE3c c\xE2u \u0110\xFAng / Sai n\xE0o. Th\u1EED \u0111\xE1nh s\u1ED1 1. 2. 3. m\u1ED7i d\xF2ng.</span>';return}const o=v.filter(c=>me(c)).length,T=v.slice(0,8).map((c,w)=>{if(String(c.type||"").toLowerCase()==="tf_group"){const S=Array.isArray(c.statements)?c.statements:[],I=S.map(M=>`${M.key}:${M.correct==="TRUE"?"\u0110":M.correct==="FALSE"?"S":"?"}`).join(" ");return`<div class="text-xs truncate"><strong>${w+1}. [Nhi\u1EC1u \xFD \xB7 ${S.length} \xFD]</strong> ${f(e,c.question)} <span class="font-bold" style="color:${me(c)?"var(--eadmin-ok-ink)":"var(--eadmin-warn-ink)"}">[${f(e,I)}]</span></div>`}const y=c.correct==="A"?c.options?.[0]||(i==="vi"?"A. \u0110\xFAng":"A. True"):c.correct==="B"?c.options?.[1]||(i==="vi"?"B. Sai":"B. False"):"Ch\u01B0a c\xF3 \u0111\xE1p \xE1n";return`<div class="text-xs truncate"><strong>${w+1}.</strong> ${f(e,c.question)} <span class="font-bold" style="color:${c.correct?"var(--eadmin-ok-ink)":"var(--eadmin-warn-ink)"}">[${f(e,y)}]</span></div>`}).join(""),k=v.length>8?`<div class="text-xs" style="color:var(--eadmin-muted)">... v\xE0 ${v.length-8} c\xE2u kh\xE1c.</div>`:"";h.innerHTML=`
        <div class="text-xs font-extrabold" style="color:var(--eadmin-ink)">\u0110\xE3 nh\u1EADn di\u1EC7n ${v.length} c\xE2u (${o} c\xE2u c\xF3 s\u1EB5n \u0111\xE1p \xE1n)</div>
        ${T}
        ${k}
      `};document.querySelectorAll("[data-eadmin-tf-lang]").forEach(u=>{u.onclick=()=>{i=u.getAttribute("data-eadmin-tf-lang")==="vi"?"vi":"en",document.querySelectorAll("[data-eadmin-tf-lang]").forEach(p=>{p.classList.toggle("is-active",p===u)}),m()}}),s&&(s.oninput=m),r&&(r.onclick=()=>e.closeModal()),l&&(l.onclick=()=>{const u=N.MS_MAI_PARSER;if(!u||typeof u.parseTrueFalseBatchText!="function"){e.showToast("Ch\u1EE9c n\u0103ng parseTrueFalseBatchText tr\xEAn parser ch\u01B0a s\u1EB5n s\xE0ng.","error");return}const p=String(s?.value||""),v=u.parseTrueFalseBatchText(p,i)||[];if(v.length===0){e.showToast("Ch\u01B0a nh\u1EADn di\u1EC7n \u0111\u01B0\u1EE3c c\xE2u \u0110\xFAng / Sai n\xE0o t\u1EEB n\u1ED9i dung \u0111\xE3 d\xE1n.","warning");return}const o=d?.value==="after"?"after":"end",T=be(n,t,v,o);e.closeModal(),e.render(),e.showToast(`\u0110\xE3 th\xEAm ${T} c\xE2u \u0110\xFAng / Sai v\xE0o \u0111\u1EC1 thi!`,"success")})}function vt(e,t){const n=t.draft;if(!n)return;const a=n.questions||[];e.openModal("Nh\u1EADp nhanh \u0110i\u1EC1n t\u1EEB / Tr\u1EA3 l\u1EDDi ng\u1EAFn",`
        <div class="eadmin-shell eadmin-modal-scope">
          <div class="eadmin-field">
            <label for="eadmin-fill-pos" class="eadmin-field-label">V\u1ECB tr\xED th\xEAm v\xE0o \u0111\u1EC1</label>
            <select id="eadmin-fill-pos" class="eadmin-select">
              <option value="end">Th\xEAm v\xE0o cu\u1ED1i \u0111\u1EC1 (sau C\xE2u ${a.length})</option>
              <option value="after">Ch\xE8n ngay sau C\xE2u ${t.selectedQIdx+1}</option>
            </select>
          </div>

          <div class="eadmin-field">
            <label for="eadmin-fill-input" class="eadmin-field-label">D\xE1n danh s\xE1ch c\xE2u \u0111i\u1EC1n t\u1EEB / tr\u1EA3 l\u1EDDi ng\u1EAFn</label>
            <textarea
              id="eadmin-fill-input"
              class="eadmin-textarea font-mono text-xs"
              rows="7"
              placeholder="1. The artisan made this conical hat ________ bamboo. | from&#10;2. We decided to ________ the trip because of the rain. [postpone]&#10;3. She works as a ________ at a local school. (\u0110\xE1p \xE1n: teacher)"
            ></textarea>
          </div>

          <div id="eadmin-fill-preview" class="eadmin-note-box space-y-1.5">
            <span>D\xE1n c\xE1c c\xE2u c\xF3 ch\u1ED7 tr\u1ED1ng ________ k\xE8m \u0111\xE1p \xE1n (| answer ho\u1EB7c [answer]) \u0111\u1EC3 xem tr\u01B0\u1EDBc.</span>
          </div>

          <div class="flex flex-wrap items-center justify-end gap-2.5 pt-1">
            <button type="button" id="eadmin-fill-cancel" class="eadmin-btn-outline">H\u1EE7y</button>
            <button type="button" id="eadmin-fill-submit" class="eadmin-btn-primary">Th\xEAm v\xE0o \u0111\u1EC1 thi</button>
          </div>
        </div>
      `,"max-w-2xl");const i=document.getElementById("eadmin-fill-input"),s=document.getElementById("eadmin-fill-pos"),d=document.getElementById("eadmin-fill-preview"),h=document.getElementById("eadmin-fill-cancel"),r=document.getElementById("eadmin-fill-submit"),l=()=>{if(!d)return;const m=String(i?.value||"");if(!m.trim()){d.innerHTML="<span>D\xE1n c\xE1c c\xE2u c\xF3 ch\u1ED7 tr\u1ED1ng ________ k\xE8m \u0111\xE1p \xE1n (| answer ho\u1EB7c [answer]) \u0111\u1EC3 xem tr\u01B0\u1EDBc.</span>";return}const u=N.MS_MAI_PARSER;if(!u||typeof u.parseShortAnswerBatchText!="function"){d.innerHTML='<span style="color:var(--eadmin-warn-ink)">Parser ch\u01B0a h\u1ED7 tr\u1EE3 <code>parseShortAnswerBatchText</code>.</span>';return}const p=u.parseShortAnswerBatchText(m)||[];if(p.length===0){d.innerHTML='<span style="color:var(--eadmin-warn-ink)">Ch\u01B0a nh\u1EADn di\u1EC7n \u0111\u01B0\u1EE3c c\xE2u \u0110i\u1EC1n t\u1EEB n\xE0o. H\xE3y \u0111\xE1nh s\u1ED1 1. 2. 3. m\u1ED7i d\xF2ng.</span>';return}const v=p.filter(k=>Array.isArray(k.acceptedAnswers)&&k.acceptedAnswers.length>0||!!k.correct).length,o=p.slice(0,8).map((k,c)=>{const w=(k.acceptedAnswers||[]).join(" | ")||k.correct||"";return`<div class="text-xs truncate"><strong>${c+1}.</strong> ${f(e,k.question)} <span class="font-bold" style="color:${w?"var(--eadmin-ok-ink)":"var(--eadmin-warn-ink)"}">[${f(e,w||"Ch\u01B0a c\xF3 \u0111\xE1p \xE1n")}]</span></div>`}).join(""),T=p.length>8?`<div class="text-xs" style="color:var(--eadmin-muted)">... v\xE0 ${p.length-8} c\xE2u kh\xE1c.</div>`:"";d.innerHTML=`
        <div class="text-xs font-extrabold" style="color:var(--eadmin-ink)">\u0110\xE3 nh\u1EADn di\u1EC7n ${p.length} c\xE2u \u0110i\u1EC1n t\u1EEB (${v} c\xE2u c\xF3 s\u1EB5n \u0111\xE1p \xE1n)</div>
        ${o}
        ${T}
      `};i&&(i.oninput=l),h&&(h.onclick=()=>e.closeModal()),r&&(r.onclick=()=>{const m=N.MS_MAI_PARSER;if(!m||typeof m.parseShortAnswerBatchText!="function"){e.showToast("Ch\u1EE9c n\u0103ng parseShortAnswerBatchText tr\xEAn parser ch\u01B0a s\u1EB5n s\xE0ng.","error");return}const u=String(i?.value||""),p=m.parseShortAnswerBatchText(u)||[];if(p.length===0){e.showToast("Ch\u01B0a nh\u1EADn di\u1EC7n \u0111\u01B0\u1EE3c c\xE2u \u0110i\u1EC1n t\u1EEB n\xE0o t\u1EEB n\u1ED9i dung \u0111\xE3 d\xE1n.","warning");return}const v=s?.value==="after"?"after":"end",o=be(n,t,p,v);e.closeModal(),e.render(),e.showToast(`\u0110\xE3 th\xEAm ${o} c\xE2u \u0110i\u1EC1n t\u1EEB / Tr\u1EA3 l\u1EDDi ng\u1EAFn v\xE0o \u0111\u1EC1 thi!`,"success")})}function Ge(e,t,n,a=2){const i=(e.appState?.data?.exams||[]).find(s=>s.id===n);i&&(t.view="wizard",t.editingExamId=i.id,t.draft=De(i,e),t.step=t.draft.questions.length>0?a:1,t.selectedQIdx=0,t.showAllOverview=!1,t.openMenuExamId=null,t.ocrProgress=null,t.ocrPreviews=[],t.ocrRawText="",t.attachKeyName="",t.attachKeyMap={},t.pdfSheetMode=t.draft.mode==="pdf_sheet",typeof e.persistSession=="function"&&e.persistSession(),e.render())}function Ve(e,t){const n=document.getElementById("eadmin-exam-list");n&&(n.querySelectorAll("[data-eadmin-open-row]").forEach(a=>{const i=()=>Ge(e,t,a.getAttribute("data-eadmin-open-row"),2);a.onclick=i,a.onkeydown=s=>{(s.key==="Enter"||s.key===" ")&&(s.preventDefault(),i())}}),n.querySelectorAll("[data-eadmin-copy-link]").forEach(a=>{a.onclick=i=>{i.stopPropagation();const s=a.getAttribute("data-eadmin-copy-link");Te(e,Ae(s))}}),n.querySelectorAll("[data-eadmin-menu-toggle]").forEach(a=>{a.onclick=i=>{i.stopPropagation();const s=a.getAttribute("data-eadmin-menu-toggle");t.openMenuExamId=t.openMenuExamId===s?null:s,e.render()}}),n.querySelectorAll("[data-eadmin-menu-action]").forEach(a=>{a.onclick=async i=>{i.stopPropagation();const s=a.getAttribute("data-eadmin-menu-action"),d=a.getAttribute("data-exam-id");t.openMenuExamId=null;const h=e.appState?.data?.exams||[],r=h.find(l=>l.id===d);if(r){if(s==="edit"){Ge(e,t,d,2);return}if(s==="duplicate"){const l=JSON.parse(JSON.stringify(r));l.id=ke("exam"),l.title=`${r.title||"\u0110\u1EC1 thi"} (B\u1EA3n sao)`,l.status="draft",l.createdAt=new Date().toISOString().slice(0,10),h.unshift(l),await e.saveState(),e.render(),e.showToast(`\u0110\xE3 nh\xE2n b\u1EA3n "${l.title}".`,"success");return}if(s==="preview"){typeof e.openExamLobby=="function"?e.openExamLobby(d,"info"):typeof e.startExam=="function"&&e.startExam(d);return}if(s==="grades"){typeof e.navigateToGradesExam=="function"?e.navigateToGradesExam(d):(e.appState.teacherTab="grades",e.appState.teacherGradeExamFilter=d,typeof e.persistSession=="function"&&e.persistSession(),e.render());return}if(s==="toggle_status"){const l=W(r);r.status=l==="published"?"closed":"published",await e.saveState(),e.render(),e.showToast(r.status==="published"?`\u0110\xE3 m\u1EDF \u0111\u1EC1 "${r.title}".`:`\u0110\xE3 \u0111\xF3ng \u0111\u1EC1 "${r.title}".`,"info");return}s==="delete"&&e.openConfirmModal({title:"X\xE1c nh\u1EADn x\xF3a \u0111\u1EC1 thi",message:`B\u1EA1n c\xF3 ch\u1EAFc ch\u1EAFn mu\u1ED1n x\xF3a \u0111\u1EC1 thi "${r.title}" kh\xF4ng? Thao t\xE1c n\xE0y kh\xF4ng th\u1EC3 ho\xE0n t\xE1c.`,confirmLabel:"X\xF3a \u0111\u1EC1 thi",cancelLabel:"H\u1EE7y",danger:!0,onConfirm:async()=>{e.appState.data.exams=(e.appState.data.exams||[]).filter(l=>l.id!==d),await e.saveState(),e.render(),e.showToast(`\u0110\xE3 x\xF3a \u0111\u1EC1 thi "${r.title}".`,"info")}})}}}))}function bt(e,t){const n=document.getElementById("eadmin-btn-create");n&&(n.onclick=()=>{t.view="wizard",t.step=1,t.inputMode="file",t.settingsGroup="general",t.selectedQIdx=0,t.showAllOverview=!1,t.openMenuExamId=null,t.ocrProgress=null,t.ocrPreviews=[],t.ocrRawText="",t.attachKeyName="",t.attachKeyMap={},t.pdfSheetMode=!1,t.editingExamId=null,t.draft=z(),t._pasteQuickKey="",t._quickKeyDraft="",t._pdfQuickKey="",e.render()});const a=document.getElementById("eadmin-search-input");a&&(a.oninput=s=>{t.search=s.target.value;const d=document.getElementById("eadmin-exam-list");d&&(d.innerHTML=Ke(e,t),Ve(e,t))}),document.querySelectorAll("[data-eadmin-status]").forEach(s=>{s.onclick=()=>{t.statusFilter=s.getAttribute("data-eadmin-status")||"all",e.render()}});const i=document.getElementById("eadmin-class-filter");i&&(i.onchange=s=>{t.classFilter=s.target.value||"ALL",e.render()}),Ve(e,t)}async function Xe(e,t,n){const a=Array.from(n||[]).filter(Boolean);if(!a.length)return;if(!N.MS_MAI_RECOGNIZER||typeof N.MS_MAI_RECOGNIZER.extractFromFiles!="function"){e.showToast("Ch\u1EE9c n\u0103ng \u0111\u1ECDc file / OCR ch\u01B0a s\u1EB5n s\xE0ng.","error");return}const i=20*1024*1024,s=a.find(d=>d.size>i);if(s){e.showToast(`File "${s.name}" v\u01B0\u1EE3t qu\xE1 gi\u1EDBi h\u1EA1n 20 MB.`,"error");return}t.ocrProgress={pct:5,stage:"init",message:`\u0110ang chu\u1EA9n b\u1ECB ${a.length} file...`},e.render();try{const d=await N.MS_MAI_RECOGNIZER.extractFromFiles(a,{token:e.appState?.sessionToken||"",allowServerOcr:!0,onProgress:h=>{const r=Math.max(0,Math.min(100,Math.round(Number(h?.pct||0)))),l=String(h?.message||"\u0110ang nh\u1EADn di\u1EC7n t\xE0i li\u1EC7u...");t.ocrProgress={pct:r,stage:h?.stage||"ocr",message:l};const m=document.getElementById("eadmin-ocr-progress-fill"),u=document.getElementById("eadmin-ocr-progress-pct"),p=document.getElementById("eadmin-ocr-progress-msg");m&&(m.style.width=`${r}%`),u&&(u.textContent=`${r}%`),p&&(p.textContent=l)}});if(t.ocrProgress=null,t.ocrPreviews=Array.isArray(d?.previews)?d.previews:[],t.ocrRawText=String(d?.rawText||""),t.draft||(t.draft=z()),String(t.draft.title||"").trim()||(t.draft.title=a[0].name.replace(/\.[^.]+$/,"")),t.draft._sourceFileName=a.length>1?`${a[0].name} (+${a.length-1} file)`:a[0].name,t.ocrRawText.trim()){const h=Me(e,t,t.ocrRawText);if(h>0){t.step=2,t.selectedQIdx=0,t.showAllOverview=!1,e.render();const r=String(d?.engine||""),l=r==="ai-vision"||r==="gemini-vision"?" (AI Vision)":r==="tesseract"?" (OCR)":"";e.showToast(`\u0110\xE3 t\xE1ch th\xE0nh c\xF4ng ${h} c\xE2u h\u1ECFi${l}!`,"success");return}}e.render(),e.showToast('\u0110\xE3 tr\xEDch xu\u1EA5t v\u0103n b\u1EA3n. Ki\u1EC3m tra l\u1EA1i v\xE0 nh\u1EA5n "Ph\xE2n t\xEDch & ti\u1EBFp t\u1EE5c".',"warning")}catch(d){t.ocrProgress=null,e.render(),e.showToast(d?.message||"Kh\xF4ng th\u1EC3 \u0111\u1ECDc file \u0111\u1EC1 thi.","error")}}function yt(e,t){document.querySelectorAll("[data-eadmin-mode]").forEach($=>{$.onclick=()=>{t.inputMode=$.getAttribute("data-eadmin-mode")||"file",e.render()}});const n=document.getElementById("eadmin-toggle-pdf-sheet");n&&(n.onclick=()=>{t.pdfSheetMode=!t.pdfSheetMode,e.render()});const a=document.getElementById("eadmin-btn-pick-files"),i=document.getElementById("eadmin-file-input"),s=document.getElementById("eadmin-dropzone");a&&i&&(a.onclick=$=>{$.stopPropagation(),i.click()}),s&&i&&(s.onclick=$=>{$.target.closest("button, a, input")||i.click()},s.ondragover=$=>{$.preventDefault(),s.classList.add("is-dragover")},s.ondragleave=()=>{s.classList.remove("is-dragover")},s.ondrop=$=>{$.preventDefault(),s.classList.remove("is-dragover"),$.dataTransfer?.files?.length&&Xe(e,t,$.dataTransfer.files)}),i&&(i.onchange=$=>{$.target.files?.length&&Xe(e,t,$.target.files),$.target.value=""});const d=document.getElementById("eadmin-ocr-raw-preview");d&&(d.oninput=$=>{t.ocrRawText=$.target.value});const h=document.getElementById("eadmin-btn-analyze-ocr");h&&(h.onclick=()=>{const $=String(t.ocrRawText||"");if(!$.trim()){e.showToast("Ch\u01B0a c\xF3 n\u1ED9i dung v\u0103n b\u1EA3n \u0111\u1EC3 ph\xE2n t\xEDch.","warning");return}const D=Me(e,t,$);if(D===0){e.showToast('Ch\u01B0a nh\u1EADn di\u1EC7n \u0111\u01B0\u1EE3c c\xE2u h\u1ECFi. Ki\u1EC3m tra l\u1EA1i \u0111\u1ECBnh d\u1EA1ng "Question 1: ..." v\xE0 A. B. C. D.',"warning");return}t.step=2,t.selectedQIdx=0,t.showAllOverview=!1,e.render(),e.showToast(`\u0110\xE3 t\xE1ch ${D} c\xE2u h\u1ECFi!`,"success")});const r=document.getElementById("eadmin-btn-create-pdf-sheet");r&&(r.onclick=async()=>{const $=document.getElementById("eadmin-pdf-sheet-file"),D=document.getElementById("eadmin-pdf-sheet-count"),g=document.getElementById("eadmin-pdf-sheet-key"),b=$?.files?.[0],A=Math.max(1,Math.min(120,parseInt(D?.value||"40",10)||40)),x=g?.value||"";if(t._pdfQuickKey=x,t.draft||(t.draft=z()),!b&&!t.draft.fileUrl){e.showToast("Vui l\xF2ng ch\u1ECDn file \u0111\u1EC1 PDF ho\u1EB7c \u1EA3nh ch\u1EE5p \u0111\u1EC1.","warning");return}if(b){r.disabled=!0,r.textContent="\u0110ang t\u1EA3i file...";try{const _=await e.uploadFileToServer(b);t.draft.fileUrl=_.url,t.draft.fileType=/\.(png|jpg|jpeg|webp)$/i.test(b.name)?"IMAGE":"PDF",t.draft._sourceFileName=b.name,String(t.draft.title||"").trim()||(t.draft.title=b.name.replace(/\.[^.]+$/,""))}catch(_){r.disabled=!1,r.textContent="T\u1EA1o phi\u1EBFu t\xF4 & ti\u1EBFp t\u1EE5c \u2192",e.showToast(_?.message||"L\u1ED7i t\u1EA3i file l\xEAn server.","error");return}}const q={};t.attachKeyMap&&Object.assign(q,t.attachKeyMap),x.trim()&&N.MS_MAI_PARSER?.parseQuickAnswerKey&&Object.assign(q,N.MS_MAI_PARSER.parseQuickAnswerKey(x,A)||{});const L=te(10/A);t.draft.mode="pdf_sheet",t.draft.passages=[],t.draft.questions=Array.from({length:A},(_,H)=>({id:H+1,type:"mcq",question:`C\xE2u ${H+1} (Xem \u0111\u1EC1 PDF/\u1EA2nh)`,options:["A","B","C","D"],correct:String(q[H+1]||"").toUpperCase(),acceptedAnswers:[],points:L,passageId:"",imageUrl:"",audioUrl:"",explanation:""})),t.step=2,t.selectedQIdx=0,t.showAllOverview=!1,e.render(),e.showToast(`\u0110\xE3 t\u1EA1o phi\u1EBFu t\xF4 ${A} c\xE2u!`,"success")});const l=document.getElementById("eadmin-btn-attach-key"),m=document.getElementById("eadmin-key-file-input");if(l&&m){const $=D=>{D.target.closest("#eadmin-btn-clear-key")||m.click()};l.onclick=$,l.onkeydown=D=>{(D.key==="Enter"||D.key===" ")&&(D.preventDefault(),$(D))},m.onchange=async D=>{const g=D.target.files?.[0];if(g){try{if(!N.MS_MAI_RECOGNIZER?.extractAnswerKeyFile)throw new Error("Kh\xF4ng h\u1ED7 tr\u1EE3 \u0111\u1ECDc file \u0111\xE1p \xE1n.");const b=await N.MS_MAI_RECOGNIZER.extractAnswerKeyFile(g);t.attachKeyName=g.name,t.attachKeyMap=b?.keyMap||{};const A=Object.keys(t.attachKeyMap).length;t.draft?.questions?.length&&Object.keys(t.attachKeyMap).forEach(x=>{const q=t.draft.questions[parseInt(x,10)-1];q&&t.attachKeyMap[x]&&(q.correct=String(t.attachKeyMap[x]).toUpperCase())}),e.render(),e.showToast(`\u0110\xE3 \u0111\u1ECDc ${A} \u0111\xE1p \xE1n t\u1EEB file "${g.name}".`,"success")}catch(b){e.showToast(b?.message||"Kh\xF4ng th\u1EC3 \u0111\u1ECDc file \u0111\xE1p \xE1n.","error")}D.target.value=""}}}const u=document.getElementById("eadmin-btn-clear-key");u&&(u.onclick=$=>{$.stopPropagation(),t.attachKeyName="",t.attachKeyMap={},e.render()});const p=document.getElementById("eadmin-sw-auto-answers");p&&(p.onclick=()=>{t.autoDetectAnswers=t.autoDetectAnswers===!1,e.render()});const v=document.getElementById("eadmin-sw-auto-passages");v&&(v.onclick=()=>{t.autoDetectPassages=t.autoDetectPassages===!1,e.render()});const o=document.getElementById("eadmin-btn-dl-word-tpl");o&&(o.onclick=async()=>{if(!N.MS_MAI_EXAM_IO?.downloadSampleWordTemplate){e.showToast("Ch\u1EE9c n\u0103ng t\u1EA3i m\u1EABu ch\u01B0a s\u1EB5n s\xE0ng.","error");return}try{await N.MS_MAI_EXAM_IO.downloadSampleWordTemplate(),e.showToast("\u0110\xE3 t\u1EA3i xu\u1ED1ng \u0111\u1EC1 Word m\u1EABu!","success")}catch($){e.showToast($?.message||"Kh\xF4ng th\u1EC3 t\u1EA1o file Word m\u1EABu.","error")}});const T=document.getElementById("eadmin-btn-dl-excel-tpl");T&&(T.onclick=async()=>{if(!N.MS_MAI_EXAM_IO?.downloadSampleExcelKeyTemplate){e.showToast("Ch\u1EE9c n\u0103ng t\u1EA3i m\u1EABu ch\u01B0a s\u1EB5n s\xE0ng.","error");return}try{await N.MS_MAI_EXAM_IO.downloadSampleExcelKeyTemplate(),e.showToast("\u0110\xE3 t\u1EA3i xu\u1ED1ng file \u0111\xE1p \xE1n m\u1EABu (Excel)!","success")}catch($){e.showToast($?.message||"Kh\xF4ng th\u1EC3 t\u1EA1o file Excel m\u1EABu.","error")}});const k=document.getElementById("eadmin-paste-title");k&&(k.oninput=$=>{t.draft||(t.draft=z()),t.draft.title=$.target.value});const c=document.getElementById("eadmin-paste-quick-key");c&&(c.oninput=$=>{t._pasteQuickKey=$.target.value});const w=document.getElementById("eadmin-paste-textarea");w&&(w.oninput=$=>{t.ocrRawText=$.target.value});const y=document.getElementById("eadmin-btn-parse-paste");y&&(y.onclick=()=>{const $=String(t.ocrRawText||"");if(!$.trim()){e.showToast("Vui l\xF2ng d\xE1n n\u1ED9i dung \u0111\u1EC1 thi tr\u01B0\u1EDBc khi ph\xE2n t\xEDch.","warning");return}const D=Me(e,t,$,t._pasteQuickKey||"");if(D===0){e.showToast('Ch\u01B0a nh\u1EADn di\u1EC7n \u0111\u01B0\u1EE3c c\xE2u h\u1ECFi. H\xE3y vi\u1EBFt theo d\u1EA1ng "Question 1: ..." v\xE0 A. B. C. D.',"warning");return}t.draft._sourceFileName=t.draft.title||"\u0110\u1EC1 d\xE1n v\u0103n b\u1EA3n",t.step=2,t.selectedQIdx=0,t.showAllOverview=!1,e.render(),e.showToast(`\u0110\xE3 t\xE1ch t\u1EF1 \u0111\u1ED9ng ${D} c\xE2u h\u1ECFi!`,"success")});const S=document.getElementById("eadmin-btn-manual-blank");S&&(S.onclick=()=>{t.draft||(t.draft=z()),t.draft.mode="standard",t.draft.passages=[],t.draft.questions=[fe(0,10)],t.draft._sourceFileName=t.draft.title||"\u0110\u1EC1 so\u1EA1n th\u1EE7 c\xF4ng",t.step=2,t.selectedQIdx=0,t.showAllOverview=!1,e.render()});const I=document.getElementById("eadmin-manual-count");I&&(I.oninput=$=>{t._manualCount=$.target.value});const M=document.getElementById("eadmin-btn-manual-batch");M&&(M.onclick=()=>{const $=Math.max(1,Math.min(100,parseInt(I?.value||t._manualCount||"10",10)||10));t.draft||(t.draft=z());const D=te(10/$);t.draft.mode="standard",t.draft.passages=[],t.draft.questions=Array.from({length:$},(g,b)=>fe(b,D)),t.draft._sourceFileName=t.draft.title||`\u0110\u1EC1 ${$} c\xE2u`,t.step=2,t.selectedQIdx=0,t.showAllOverview=!1,e.render(),e.showToast(`\u0110\xE3 kh\u1EDFi t\u1EA1o ${$} c\xE2u h\u1ECFi tr\u1ED1ng.`,"success")});const U=document.getElementById("eadmin-btn-open-qbank");U&&(U.onclick=()=>ht(e,t))}function wt(e,t){const n=t.draft;if(!n)return;const a=document.getElementById("eadmin-btn-toggle-overview");a&&(a.onclick=()=>{t.showAllOverview=!t.showAllOverview,e.render()});const i=document.getElementById("eadmin-btn-jump-missing");i&&(i.onclick=()=>{const y=Fe(n);y.missingIndices.length>0&&(t.selectedQIdx=y.missingIndices[0],t.showAllOverview=!1,e.render())}),document.querySelectorAll("[data-eadmin-edit-q]").forEach(y=>{y.onclick=()=>{const S=parseInt(y.getAttribute("data-eadmin-edit-q"),10);Number.isInteger(S)&&(t.selectedQIdx=S,t.showAllOverview=!1,e.render())}}),document.querySelectorAll("[data-eadmin-overview-pick]").forEach(y=>{y.onclick=()=>{const S=parseInt(y.getAttribute("data-eadmin-overview-pick"),10),I=y.getAttribute("data-letter"),M=n.questions[S];M&&I&&(M.correct=I,e.render())}}),document.querySelectorAll("[data-eadmin-pick-q]").forEach(y=>{y.onclick=()=>{const S=parseInt(y.getAttribute("data-eadmin-pick-q"),10);Number.isInteger(S)&&(t.selectedQIdx=S,e.render())}});const s=document.getElementById("eadmin-btn-add-q");s&&(s.onclick=()=>{const y=n.questions.length,S=n.questions[t.selectedQIdx]?.points??.25;n.questions.push(fe(y,S)),t.selectedQIdx=y,e.render()});const d=document.getElementById("eadmin-quick-key-input");d&&(d.oninput=y=>{t._quickKeyDraft=y.target.value});const h=document.getElementById("eadmin-btn-apply-quick-key");h&&(h.onclick=()=>{const y=d?d.value:t._quickKeyDraft||"";if(!y.trim()){e.showToast("Vui l\xF2ng nh\u1EADp ho\u1EB7c d\xE1n chu\u1ED7i \u0111\xE1p \xE1n tr\u01B0\u1EDBc khi \xE1p d\u1EE5ng.","warning");return}const S=je(e,t,y);e.render(),S>0?e.showToast(`\u0110\xE3 \xE1p d\u1EE5ng \u0111\xE1p \xE1n cho ${S} c\xE2u h\u1ECFi!`,"success"):e.showToast("Ch\u01B0a kh\u1EDBp \u0111\u01B0\u1EE3c \u0111\xE1p \xE1n n\xE0o. Ki\u1EC3m tra l\u1EA1i \u0111\u1ECBnh d\u1EA1ng (VD: 1B 2A 3C...).","warning")});const r=document.getElementById("eadmin-btn-edit-passage");r&&(r.onclick=()=>{const y=n.questions[t.selectedQIdx],S=y?.passageId?(n.passages||[]).find(I=>I.id===y.passageId):null;Be(e,t,S)});const l=document.getElementById("eadmin-btn-link-passage");l&&(l.onclick=()=>Be(e,t,null));const m=document.getElementById("eadmin-tool-passage");m&&(m.onclick=()=>Be(e,t,null));const u=document.getElementById("eadmin-tool-ordering");u&&(u.onclick=()=>gt(e,t));const p=document.getElementById("eadmin-tool-tf-batch");p&&(p.onclick=()=>ft(e,t));const v=document.getElementById("eadmin-tool-fill-batch");v&&(v.onclick=()=>vt(e,t));const o=n.questions[t.selectedQIdx];if(o){const y=document.getElementById("eadmin-q-type");y&&(y.onchange=C=>{const E=C.target.value;if(o.type=E,E==="tf_group"){const B=N.MS_MAI_PARSER,F=B&&typeof B.extractTfGroupFromLines=="function"?B.extractTfGroupFromLines(String(o.question||"").split(`
`)):null;F&&Array.isArray(F.statements)&&F.statements.length>=2?(o.question=F.stem||o.question,o.statements=ne(F.statements)):!Array.isArray(o.statements)||o.statements.length<2?Array.isArray(o.options)&&o.options.length>=2?o.statements=o.options.slice(0,6).map((O,j)=>({key:oe[j]||"a",text:Y(O,j),correct:""})):o.statements=ne([]):o.statements=ne(o.statements),o.options=[],o.correct="",o.acceptedAnswers=[]}else E==="tf"?(o.statements=[],o.options=["A. \u0110\xFAng","B. Sai"],["A","B"].includes(String(o.correct||"").toUpperCase())||(o.correct="")):E==="fill"?(o.statements=[],o.options=[],(!Array.isArray(o.acceptedAnswers)||o.acceptedAnswers.length===0)&&(o.acceptedAnswers=o.correct&&!/^[A-F]$/i.test(o.correct)?[o.correct]:[],o.correct=o.acceptedAnswers[0]||"")):(o.statements=[],(!Array.isArray(o.options)||o.options.length<2)&&(o.options=["A. ","B. ","C. ","D. "]));e.render()});const S=document.getElementById("eadmin-q-points");S&&(S.oninput=C=>{const E=Number(C.target.value);Number.isFinite(E)&&E>=0&&(o.points=te(E))});const I=document.getElementById("eadmin-btn-dup-q");I&&(I.onclick=()=>{const C=re(JSON.parse(JSON.stringify(o)),t.selectedQIdx+1,o.points);n.questions.splice(t.selectedQIdx+1,0,C),n.questions.forEach((E,B)=>{E.id=B+1}),t.selectedQIdx+=1,e.render(),e.showToast("\u0110\xE3 nh\xE2n b\u1EA3n c\xE2u h\u1ECFi.","info")});const M=document.getElementById("eadmin-btn-del-q");M&&(M.onclick=()=>{if(n.questions.length<=1){e.showToast("\u0110\u1EC1 thi c\u1EA7n gi\u1EEF l\u1EA1i \xEDt nh\u1EA5t 1 c\xE2u h\u1ECFi.","warning");return}n.questions.splice(t.selectedQIdx,1),n.questions.forEach((C,E)=>{C.id=E+1}),t.selectedQIdx=Math.max(0,Math.min(t.selectedQIdx,n.questions.length-1)),e.render(),e.showToast("\u0110\xE3 x\xF3a c\xE2u h\u1ECFi.","info")});const U=()=>{const C=N.MS_MAI_PARSER;if(!C||typeof C.splitStuckInlineOptionsFromStem!="function"){e.showToast("Ch\u1EE9c n\u0103ng t\xE1ch ph\u01B0\u01A1ng \xE1n t\u1EF1 \u0111\u1ED9ng ch\u01B0a s\u1EB5n s\xE0ng.","error");return}const E=C.splitStuckInlineOptionsFromStem(String(o.question||""));if(!E||!Array.isArray(E.options)||E.options.length<2){e.showToast("Kh\xF4ng ph\xE1t hi\u1EC7n c\u1EE5m ph\u01B0\u01A1ng \xE1n A. B. C. D. n\u1EB1m trong n\u1ED9i dung c\xE2u h\u1ECFi.","warning");return}o.type="mcq",o.question=String(E.question||"").trim(),o.options=E.options.slice(0,6).map((O,j)=>{const ee=V[j]||String(j+1),se=Y(O,j);return`${ee}. ${se}`}),o.acceptedAnswers=[];const B=String(E.detectedCorrect||E.correct||"").trim().toUpperCase();B&&V.includes(B)?o.correct=B:V.includes(String(o.correct||"").trim().toUpperCase())||(o.correct=""),e.render();const F=document.getElementById("eadmin-q-stem");F&&F.focus(),e.showToast(`\u0110\xE3 t\xE1ch ${o.options.length} ph\u01B0\u01A1ng \xE1n t\u1EEB n\u1ED9i dung c\xE2u!`,"success")},$=document.getElementById("eadmin-q-stem");if($){const C=()=>{$.dataset.cursorReady="1"};$.onfocus=C,$.onclick=C,$.onkeyup=C,$.oninput=E=>{$.dataset.cursorReady="1",o.question=E.target.value,$.rows=o.question.includes(`
`)?6:3;const B=document.querySelector(".eadmin-media-pills");if(B&&String(o.type||"mcq").toLowerCase()!=="fill"){const F=document.getElementById("eadmin-btn-split-stuck-opts"),O=He(o.question);if(O&&!F){const j=document.createElement("button");j.type="button",j.id="eadmin-btn-split-stuck-opts",j.className="eadmin-media-pill",j.textContent="T\xE1ch ph\u01B0\u01A1ng \xE1n A/B/C/D trong c\xE2u",j.onclick=U,B.appendChild(j)}else!O&&F&&F.remove()}}}const D=document.getElementById("eadmin-btn-split-stuck-opts");D&&(D.onclick=U);const g=document.getElementById("eadmin-btn-insert-blank");g&&(g.onclick=()=>{const C=document.getElementById("eadmin-q-stem"),E="________";if(!C){o.question=`${String(o.question||"")}${o.question?" ":""}${E}`,e.render();return}const B=String(C.value||""),F=C.dataset.cursorReady==="1";let O=typeof C.selectionStart=="number"?C.selectionStart:B.length,j=typeof C.selectionEnd=="number"?C.selectionEnd:O,ee=E;!F&&B.length>0&&O===0&&j===0&&(O=B.length,j=B.length,ee=(B.endsWith(" ")||B.endsWith(`
`)?"":" ")+E);const se=`${B.slice(0,O)}${ee}${B.slice(j)}`;C.value=se,C.dataset.cursorReady="1",o.question=se,C.rows=se.includes(`
`)?6:3,C.focus();const J=O+ee.length;try{C.setSelectionRange(J,J)}catch{}});const b=document.getElementById("eadmin-btn-format-ordering");b&&(b.onclick=()=>{const C=N.MS_MAI_PARSER;if(!C||typeof C.formatOrderingQuestion!="function"){e.showToast("Ch\u1EE9c n\u0103ng \u0111\u1ECBnh d\u1EA1ng c\xE2u s\u1EAFp x\u1EBFp ch\u01B0a s\u1EB5n s\xE0ng.","error");return}const E=String(o.question||"").trim();if(!E){e.showToast("Vui l\xF2ng nh\u1EADp n\u1ED9i dung c\xE2u s\u1EAFp x\u1EBFp tr\u01B0\u1EDBc khi \u0111\u1ECBnh d\u1EA1ng.","warning");return}const B=at(o.options),F=/(?:^|[\s\n])[a-f][.)]\s+/i.test(E),O=E.replace(/\s+(\[(?:Adapted|Source|Nguồn)[^\]]*\]_?)$/i,`
$1`),j=F?O:ye(O,""),ee=V.indexOf(String(o.correct||"").toUpperCase()),se=!B&&ee>=0&&o.options?.[ee]?Y(o.options[ee],ee):"",J=C.formatOrderingQuestion(j,se);if(!J||!String(J.stem||"").trim()){e.showToast("Kh\xF4ng th\u1EC3 \u0111\u1ECBnh d\u1EA1ng c\xE2u s\u1EAFp x\u1EBFp t\u1EEB n\u1ED9i dung hi\u1EC7n t\u1EA1i.","warning");return}const qe=String(J.stem).trim();if(!F&&qe.split(`
`).filter(Boolean).length<2){e.showToast("Ch\u01B0a th\u1EA5y c\xE1c d\xF2ng a. b. c. d. \u0111\u1EC3 \u0111\u1ECBnh d\u1EA1ng s\u1EAFp x\u1EBFp.","warning");return}o.question=qe,B&&Array.isArray(J.options)&&J.options.length>=2&&(o.options=J.options.slice(0,6),J.correct&&V.includes(String(J.correct).toUpperCase())&&(o.correct=String(J.correct).toUpperCase())),e.render();const ze=document.getElementById("eadmin-q-stem");ze&&ze.focus(),e.showToast(B?"\u0110\xE3 chu\u1EA9n h\xF3a c\xE2u s\u1EAFp x\u1EBFp & t\u1EA1o 4 ph\u01B0\u01A1ng \xE1n A\u2013D!":"\u0110\xE3 chu\u1EA9n h\xF3a c\xE1c d\xF2ng a. b. c. d. cho c\xE2u s\u1EAFp x\u1EBFp!","success")});const A=document.getElementById("eadmin-btn-toggle-tf-lang");A&&(A.onclick=()=>{const C=Y(o.options?.[0]||"",0).toLowerCase(),E=C==="true"||C==="t";o.options=E?["A. \u0110\xFAng","B. Sai"]:["A. True","B. False"],e.render(),e.showToast(E?"\u0110\xE3 \u0111\u1ED5i nh\xE3n sang \u0110\xFAng / Sai.":"\u0110\xE3 \u0111\u1ED5i nh\xE3n sang True / False.","info")});const x=document.getElementById("eadmin-btn-q-img"),q=document.getElementById("eadmin-q-img-input");x&&q&&(x.onclick=()=>q.click(),q.onchange=async C=>{const E=C.target.files?.[0];if(E){x.disabled=!0;try{const B=await e.uploadFileToServer(E);o.imageUrl=B.url,e.render(),e.showToast("\u0110\xE3 ch\xE8n \u1EA3nh v\xE0o c\xE2u h\u1ECFi.","success")}catch(B){x.disabled=!1,e.showToast(B?.message||"L\u1ED7i t\u1EA3i \u1EA3nh.","error")}C.target.value=""}});const L=document.getElementById("eadmin-btn-clear-q-img");L&&(L.onclick=()=>{o.imageUrl="",e.render()});const _=document.getElementById("eadmin-btn-q-audio"),H=document.getElementById("eadmin-q-audio-input");_&&H&&(_.onclick=()=>H.click(),H.onchange=async C=>{const E=C.target.files?.[0];if(E){_.disabled=!0;try{const B=await e.uploadFileToServer(E);o.audioUrl=B.url,e.render(),e.showToast("\u0110\xE3 th\xEAm audio v\xE0o c\xE2u h\u1ECFi.","success")}catch(B){_.disabled=!1,e.showToast(B?.message||"L\u1ED7i t\u1EA3i audio.","error")}C.target.value=""}});const K=document.getElementById("eadmin-btn-clear-q-audio");K&&(K.onclick=()=>{o.audioUrl="",e.render()});const Q=document.getElementById("eadmin-btn-add-tfg");Q&&(Q.onclick=()=>{if(o.statements=ne(o.statements),o.statements.length>=6)return;const C=o.statements.length;o.statements.push({key:oe[C]||"f",text:"",correct:""}),e.render()});const G=document.getElementById("eadmin-btn-split-tfg");G&&(G.onclick=()=>{const C=N.MS_MAI_PARSER;if(!C||typeof C.extractTfGroupFromLines!="function"){e.showToast("Ch\u1EE9c n\u0103ng t\xE1ch \xFD ch\u01B0a s\u1EB5n s\xE0ng.","error");return}const E=C.extractTfGroupFromLines(String(o.question||"").split(`
`));if(!E||!Array.isArray(E.statements)||E.statements.length<2){e.showToast("Ch\u01B0a th\u1EA5y c\xE1c d\xF2ng \xFD a) b) c) d) trong n\u1ED9i dung c\xE2u h\u1ECFi.","warning");return}o.type="tf_group",o.question=E.stem||"Ch\u1ECDn \u0110\xFAng ho\u1EB7c Sai cho m\u1ED7i \xFD sau:",o.statements=ne(E.statements),o.options=[],o.correct="",o.acceptedAnswers=[],e.render(),e.showToast(`\u0110\xE3 t\xE1ch ${o.statements.length} \xFD \u0110\xFAng / Sai t\u1EEB n\u1ED9i dung c\xE2u!`,"success")}),document.querySelectorAll("[data-eadmin-tfg-text]").forEach(C=>{C.oninput=E=>{const B=parseInt(C.getAttribute("data-eadmin-tfg-text"),10);!Array.isArray(o.statements)||Number.isNaN(B)||!o.statements[B]||(o.statements[B].text=E.target.value)}}),document.querySelectorAll("[data-eadmin-tfg-set]").forEach(C=>{C.onclick=E=>{E.stopPropagation();const B=parseInt(C.getAttribute("data-eadmin-tfg-set"),10),F=C.getAttribute("data-eadmin-tfg-val");!Array.isArray(o.statements)||Number.isNaN(B)||!o.statements[B]||F!=="TRUE"&&F!=="FALSE"||(o.statements[B].correct=F,e.render())}}),document.querySelectorAll("[data-eadmin-tfg-del]").forEach(C=>{C.onclick=E=>{E.stopPropagation();const B=parseInt(C.getAttribute("data-eadmin-tfg-del"),10);!Array.isArray(o.statements)||o.statements.length<=2||Number.isNaN(B)||(o.statements.splice(B,1),o.statements=ne(o.statements),e.render())}});const X=document.getElementById("eadmin-btn-add-opt");X&&(X.onclick=()=>{if(Array.isArray(o.options)||(o.options=[]),o.options.length>=6)return;const C=V[o.options.length]||"F";o.options.push(`${C}. `),e.render()}),document.querySelectorAll("[data-eadmin-set-correct]").forEach(C=>{C.onclick=E=>{E.target.tagName!=="INPUT"&&(E.stopPropagation(),o.correct=C.getAttribute("data-eadmin-set-correct")||"",e.render())}}),document.querySelectorAll("[data-eadmin-opt-idx]").forEach(C=>{C.oninput=E=>{const B=parseInt(C.getAttribute("data-eadmin-opt-idx"),10),F=V[B]||"A";o.options[B]=Qe(F,E.target.value,n.mode==="pdf_sheet")}}),document.querySelectorAll("[data-eadmin-del-opt]").forEach(C=>{C.onclick=E=>{E.stopPropagation();const B=parseInt(C.getAttribute("data-eadmin-del-opt"),10);if(!Array.isArray(o.options)||o.options.length<=2)return;o.options.splice(B,1),o.options=o.options.map((O,j)=>Qe(V[j]||"A",Y(O,j),n.mode==="pdf_sheet"));const F=V.indexOf(String(o.correct||"").toUpperCase());F===B?o.correct="":F>B&&(o.correct=V[F-1]||""),e.render()}});const R=document.getElementById("eadmin-fill-answers");R&&(R.oninput=C=>{const E=String(C.target.value||"").split("|").map(F=>F.trim()).filter(Boolean);o.acceptedAnswers=E,o.correct=E[0]||"";const B=document.querySelector(`.eadmin-qdot[data-eadmin-pick-q="${t.selectedQIdx}"]`);B&&(B.classList.toggle("is-answered",E.length>0),B.classList.toggle("is-missing",E.length===0))});const ae=document.getElementById("eadmin-q-explain");ae&&(ae.oninput=C=>{o.explanation=C.target.value})}const T=document.getElementById("eadmin-btn-prev-q");T&&(T.onclick=()=>{t.selectedQIdx>0&&(t.selectedQIdx-=1,e.render())});const k=document.getElementById("eadmin-btn-next-q");k&&(k.onclick=()=>{t.selectedQIdx<n.questions.length-1&&(t.selectedQIdx+=1,e.render())});const c=document.getElementById("eadmin-btn-step2-back");c&&(c.onclick=()=>{t.step=1,e.render()});const w=document.getElementById("eadmin-btn-step2-next");w&&(w.onclick=()=>{t.step=3,e.render()})}function kt(e,t){const n=t.draft;if(!n)return;document.querySelectorAll("[data-eadmin-sgroup]").forEach(g=>{g.onclick=()=>{t.settingsGroup=g.getAttribute("data-eadmin-sgroup")||"general",e.render()}});const a=document.getElementById("eadmin-s-title");a&&(a.oninput=g=>{n.title=g.target.value});const i=document.getElementById("eadmin-s-grade");i&&(i.onchange=g=>{n.grade=g.target.value});const s=document.getElementById("eadmin-s-subject");s&&(s.oninput=g=>{n.subject=g.target.value});const d=document.getElementById("eadmin-s-desc");d&&(d.oninput=g=>{n.description=g.target.value});const h=document.getElementById("eadmin-s-audio-url");h&&(h.oninput=g=>{n.audioUrl=g.target.value});const r=document.getElementById("eadmin-btn-exam-audio"),l=document.getElementById("eadmin-exam-audio-input");r&&l&&(r.onclick=()=>l.click(),l.onchange=async g=>{const b=g.target.files?.[0];if(b){r.disabled=!0,r.textContent="\u0110ang t\u1EA3i...";try{const A=await e.uploadFileToServer(b);n.audioUrl=A.url,e.render(),e.showToast("\u0110\xE3 t\u1EA3i file nghe cho \u0111\u1EC1 thi!","success")}catch(A){r.disabled=!1,r.textContent="T\u1EA3i file nghe",e.showToast(A?.message||"L\u1ED7i t\u1EA3i file nghe.","error")}g.target.value=""}});const m=document.getElementById("eadmin-btn-clear-exam-audio");m&&(m.onclick=()=>{n.audioUrl="",e.render()});const u=Ce(e,t),p=u?Ee(e,u.id)>0:!1,v=document.getElementById("eadmin-s-duration");v&&(v.oninput=g=>{const b=parseInt(g.target.value||"0",10);!Number.isNaN(b)&&b>=0&&(n.durationMinutes=b)},v.onchange=()=>{p&&u&&Number(u.durationMinutes||0)>0&&n.durationMinutes<u.durationMinutes&&(n.durationMinutes=u.durationMinutes,v.value=String(u.durationMinutes),e.showToast("\u0110\u1EC1 \u0111\xE3 c\xF3 h\u1ECDc sinh l\xE0m b\xE0i, kh\xF4ng \u0111\u01B0\u1EE3c r\xFAt ng\u1EAFn th\u1EDDi gian l\xE0m b\xE0i.","warning"))});const o=document.getElementById("eadmin-s-open-at");o&&(o.onchange=g=>{n.openAt=g.target.value});const T=document.getElementById("eadmin-s-close-at");T&&(T.onchange=g=>{const b=g.target.value;if(p&&u?.closeAt){const A=ce(u.closeAt),x=ce(b);if(A!==null&&x!==null&&x<A){T.value=u.closeAt,n.closeAt=u.closeAt,e.showToast("\u0110\u1EC1 \u0111\xE3 c\xF3 b\xE0i n\u1ED9p, kh\xF4ng \u0111\u01B0\u1EE3c k\xE9o h\u1EA1n n\u1ED9p s\u1EDBm h\u01A1n tr\u01B0\u1EDBc.","warning");return}}n.closeAt=b}),document.querySelectorAll("[data-eadmin-access-mode]").forEach(g=>{g.onclick=()=>{n.accessMode=g.getAttribute("data-eadmin-access-mode")||"all",ve(n),e.render()}}),document.querySelectorAll("[data-eadmin-pick-class]").forEach(g=>{g.onclick=()=>{const b=g.getAttribute("data-eadmin-pick-class");if(!b)return;const A=Array.isArray(n.targetClasses)?n.targetClasses:[],x=A.findIndex(q=>q.toUpperCase()===b.toUpperCase());x>=0?A.splice(x,1):A.push(b),n.targetClasses=A,ve(n),e.render()}});const k=()=>{document.querySelectorAll("[data-eadmin-pick-stu]").forEach(g=>{g.onchange=()=>{const b=g.getAttribute("data-eadmin-pick-stu");if(!b)return;const A=Array.isArray(n.allowedStudentCodes)?n.allowedStudentCodes:[],x=A.findIndex(L=>L.toUpperCase()===b.toUpperCase());g.checked&&x<0?A.push(b):!g.checked&&x>=0&&A.splice(x,1),n.allowedStudentCodes=A,ve(n);const q=document.querySelector(".eadmin-stu-picker-wrap .eadmin-callout-warn");q&&(q.innerHTML=`\u0110\xE3 ch\u1ECDn <strong>${A.length} h\u1ECDc sinh</strong> \u0111\u01B0\u1EE3c ph\xE9p l\xE0m \u0111\u1EC1 thi n\xE0y.`)}})},c=document.getElementById("eadmin-stu-pick-search");c&&(c.oninput=g=>{t._stuPickSearch=g.target.value;const b=document.querySelector(".eadmin-student-picker");if(!b)return;const A=String(t._stuPickSearch||"").trim().toLowerCase(),x=Array.isArray(e.appState?.data?.students)?e.appState.data.students:[],q=Array.isArray(n.allowedStudentCodes)?n.allowedStudentCodes:[],L=x.filter(_=>!A||`${_.name||""} ${_.code||""} ${_.className||""}`.toLowerCase().includes(A));b.innerHTML=L.length===0?'<p class="eadmin-field-hint">Kh\xF4ng c\xF3 h\u1ECDc sinh n\xE0o kh\u1EDBp t\u1EEB kh\xF3a.</p>':L.slice(0,60).map(_=>{const H=q.some(K=>K.toUpperCase()===String(_.code||"").toUpperCase());return`
                    <label class="eadmin-student-check-row">
                      <span class="flex items-center gap-2.5 min-w-0">
                        <input type="checkbox" data-eadmin-pick-stu="${f(e,_.code)}" ${H?"checked":""} />
                        <span class="truncate"><strong>${f(e,_.name)}</strong> \xB7 ${f(e,_.code)}</span>
                      </span>
                      <span class="text-xs shrink-0" style="color:var(--eadmin-muted)">${f(e,_.className||"")}</span>
                    </label>
                  `}).join(""),k()}),k();const w=document.getElementById("eadmin-sw-lab-logout");w&&(w.onclick=()=>{n.computerLabAutoLogout=!n.computerLabAutoLogout,e.render()});const y=document.getElementById("eadmin-s-max-attempts");y&&(y.oninput=g=>{const b=parseInt(g.target.value||"0",10);n.maxAttempts=Number.isNaN(b)||b<0?0:b});const S=document.getElementById("eadmin-s-password");S&&(S.oninput=g=>{n.password=g.target.value}),document.querySelectorAll('input[name="eadmin-proctor"]').forEach(g=>{g.onchange=()=>{g.checked&&(n.proctorMode=g.value==="fullscreen"?"fullscreen":"off",e.render())}});const I=(g,b)=>{const A=document.getElementById(g);A&&(A.onclick=()=>{n[b]=!n[b],e.render()})};I("eadmin-sw-verify","requireStudentVerify"),I("eadmin-sw-app-only","appOnly"),I("eadmin-sw-shuffle","shuffleQuestions"),I("eadmin-sw-hide-groups","hideGroupTitles"),I("eadmin-sw-explain","showExplanations"),I("eadmin-sw-leaderboard","showLeaderboard"),I("eadmin-sw-sync-course","autoSyncCourseProgress"),document.querySelectorAll('input[name="eadmin-reveal-score"]').forEach(g=>{g.onchange=()=>{g.checked&&(n.revealScoreMode=g.value,e.render())}}),document.querySelectorAll('input[name="eadmin-reveal-answers"]').forEach(g=>{g.onchange=()=>{g.checked&&(n.revealAnswersMode=g.value,n.revealAnswers=g.value==="immediate",e.render())}});const M=document.getElementById("eadmin-s-score-policy");M&&(M.onchange=g=>{n.scorePolicy=g.target.value||"highest"});const U=document.getElementById("eadmin-btn-step3-back");U&&(U.onclick=()=>{t.step=2,e.render()});const $=document.getElementById("eadmin-btn-save-draft");$&&($.onclick=()=>Ie(e,t,"draft","\u0110\xE3 l\u01B0u b\u1EA3n nh\xE1p \u0111\u1EC1 thi.",!1));const D=document.getElementById("eadmin-btn-step3-next");D&&(D.onclick=async()=>{String(n.title||"").trim()||(n.title=n._sourceFileName||"\u0110\u1EC1 ki\u1EC3m tra Ti\u1EBFng Anh m\u1EDBi"),de(e,t,W(n)),await e.saveState(!0),t.step=4,typeof e.persistSession=="function"&&e.persistSession(),e.render()})}function St(e,t){const n=t.draft;if(!n)return;const a=Ae(n.id),i=document.getElementById("eadmin-btn-edit-settings");i&&(i.onclick=()=>{t.step=3,e.render()});const s=document.getElementById("eadmin-btn-copy-link"),d=document.getElementById("eadmin-btn-copy-icon"),h=document.getElementById("eadmin-share-url-input");s&&(s.onclick=()=>Te(e,a)),d&&(d.onclick=()=>Te(e,a)),h&&(h.onclick=()=>h.select());const r=document.getElementById("eadmin-btn-dl-qr");r&&(r.onclick=async()=>{if(!N.MS_MAI_EXAM_IO?.downloadQrCodePng){e.showToast("Ch\u1EE9c n\u0103ng t\u1EA3i m\xE3 QR ch\u01B0a s\u1EB5n s\xE0ng.","error");return}try{const c=String(n.title||"de-thi").toLowerCase().replace(/[^a-z0-9]+/gi,"-").replace(/^-+|-+$/g,"").slice(0,32)||"de-thi";await N.MS_MAI_EXAM_IO.downloadQrCodePng(a,`qr-${c}.png`,512),e.showToast("\u0110\xE3 t\u1EA3i \u1EA3nh m\xE3 QR!","success")}catch(c){e.showToast(c?.message||"Kh\xF4ng th\u1EC3 t\u1EA3i \u1EA3nh m\xE3 QR.","error")}});const l=document.getElementById("eadmin-btn-send-remind");l&&(l.onclick=async()=>{if(!t._isReminding){t._isReminding=!0,e.render();try{const c=de(e,t,W(n));await e.saveState(!0);const w=c.accessMode==="class"?(c.targetClasses||[]).join(", "):c.accessMode==="all"?"T\u1EA5t c\u1EA3 l\u1EDBp":"",y=c.accessMode==="students"?c.allowedStudentCodes||[]:[],S=`C\xF4 Mai \u0111\xE3 giao \u0111\u1EC1 thi "${c.title}" (${c.questions.length} c\xE2u, ${c.durationMinutes>0?`${c.durationMinutes} ph\xFAt`:"kh\xF4ng gi\u1EDBi h\u1EA1n gi\u1EDD"}). C\xE1c em m\u1EDF m\u1EE5c \u0110\u1EC1 thi \u0111\u1EC3 l\xE0m b\xE0i nh\xE9!`,I=await et(e,"/api/exam/remind",{examId:c.id,targetClass:w,studentCodes:y,message:S});!I||!I.ok?e.showToast(I?.error||"Kh\xF4ng th\u1EC3 g\u1EEDi th\xF4ng b\xE1o l\xFAc n\xE0y.","error"):(e.appState.data&&(Array.isArray(I.examReminders)?e.appState.data.examReminders=I.examReminders:(e.appState.data.examReminders=Array.isArray(e.appState.data.examReminders)?e.appState.data.examReminders:[],I.reminder&&e.appState.data.examReminders.unshift(I.reminder))),e.showToast(`\u0110\xE3 g\u1EEDi th\xF4ng b\xE1o \u0111\u1EC1 thi t\u1EDBi ${ue(e,c)}!`,"success"))}catch(c){e.showToast(c?.message||"L\u1ED7i g\u1EEDi th\xF4ng b\xE1o.","error")}finally{t._isReminding=!1,e.render()}}});const m=document.getElementById("eadmin-btn-preview-student");m&&(m.onclick=async()=>{const c=de(e,t,W(n));await e.saveState(!0),typeof e.openExamLobby=="function"?e.openExamLobby(c.id,"info"):typeof e.startExam=="function"&&e.startExam(c.id)});const u=document.getElementById("eadmin-course-unit-select");u&&(u.onchange=c=>{t._selectedCourseUnit=c.target.value});const p=document.getElementById("eadmin-btn-add-to-course");p&&(p.onclick=async()=>{const c=u?.value||t._selectedCourseUnit||"",[w,y]=c.split(":::"),I=(e.appState?.data?.courses||[]).find(b=>b.id===w);if(!I){e.showToast("Vui l\xF2ng ch\u1ECDn kh\xF3a h\u1ECDc h\u1EE3p l\u1EC7.","warning");return}const M=de(e,t,W(n));Array.isArray(I.units)||(I.units=[]);let U=y==="__new_unit__"?null:I.units.find(b=>b.id===y);if(U||(U={id:`unit-${Date.now()}`,title:"UNIT 1",visible:!0,items:[]},I.units.push(U)),Array.isArray(U.items)||(U.items=[]),U.items.some(b=>b.type==="exam"&&b.examId===M.id)){e.showToast(`\u0110\u1EC1 "${M.title}" \u0111\xE3 n\u1EB1m trong ${I.title} \xB7 ${U.title}.`,"info");return}U.items.push({id:`item-${Date.now()}-${Math.floor(Math.random()*1e3)}`,type:"exam",title:M.title,duration:M.durationMinutes>0?`${M.durationMinutes} ph\xFAt`:"Kh\xF4ng gi\u1EDBi h\u1EA1n",questionCount:M.questions.length,examId:M.id,dueDate:M.closeAt||"",maxAttempts:M.maxAttempts||0,required:!0,visible:!0,url:"",rawContent:M.description||"",content:"",attachment:null});const D=[];I.units.forEach(b=>{b.visible!==!1&&(b.items||[]).forEach(A=>{A.visible!==!1&&D.push({id:A.id,title:A.title,duration:A.duration||"15 ph\xFAt",rawContent:A.rawContent||"",content:A.content||"",attachment:A.attachment||null,type:A.type,examId:A.examId||"",url:A.url||""})})}),I.lessons=D,await e.saveState()&&e.showToast(`\u0110\xE3 th\xEAm \u0111\u1EC1 v\xE0o ${I.title} \xB7 ${U.title}!`,"success")});const v=document.getElementById("eadmin-btn-print-exam");v&&(v.onclick=()=>{if(!N.MS_MAI_EXAM_IO?.printExamWithAnswerSheet){e.showToast("Ch\u1EE9c n\u0103ng in \u0111\u1EC1 ch\u01B0a s\u1EB5n s\xE0ng.","error");return}try{N.MS_MAI_EXAM_IO.printExamWithAnswerSheet($e(n,W(n)))}catch(c){e.showToast(c?.message||"Kh\xF4ng th\u1EC3 m\u1EDF c\u1EEDa s\u1ED5 in \u0111\u1EC1.","warning")}});const o=document.getElementById("eadmin-btn-export-word");o&&(o.onclick=async()=>{if(!N.MS_MAI_EXAM_IO?.exportExamToWord){e.showToast("Ch\u1EE9c n\u0103ng xu\u1EA5t Word ch\u01B0a s\u1EB5n s\xE0ng.","error");return}try{await N.MS_MAI_EXAM_IO.exportExamToWord($e(n,W(n))),e.showToast("\u0110\xE3 xu\u1EA5t file Word \u0111\u1EC1 thi!","success")}catch(c){e.showToast(c?.message||"Kh\xF4ng th\u1EC3 xu\u1EA5t file Word.","error")}});const T=document.getElementById("eadmin-btn-finish-draft");T&&(T.onclick=()=>Ie(e,t,"draft","\u0110\xE3 l\u01B0u \u0111\u1EC1 thi \u1EDF tr\u1EA1ng th\xE1i B\u1EA3n nh\xE1p.",!0));const k=document.getElementById("eadmin-btn-finish-publish");k&&(k.onclick=()=>Ie(e,t,"published","\u0110\xE3 xu\u1EA5t b\u1EA3n \u0111\u1EC1 thi th\xE0nh c\xF4ng! H\u1ECDc sinh c\xF3 th\u1EC3 v\xE0o l\xE0m b\xE0i ngay.",!0))}function $t(e,t){const n=document.getElementById("eadmin-btn-back-list");n&&(n.onclick=()=>{t.view="list",t.openMenuExamId=null,typeof e.persistSession=="function"&&e.persistSession(),e.render()}),document.querySelectorAll("[data-eadmin-goto-step]").forEach(a=>{a.onclick=()=>{const i=parseInt(a.getAttribute("data-eadmin-goto-step"),10);!Number.isInteger(i)||i<1||i>4||i>1&&!(t.draft?.questions?.length>0)||(t.step=i,i===4&&(de(e,t,W(t.draft)),e.saveState(!0)),e.render())}})}function At(e){const t=Le(e);if(ie&&(document.removeEventListener("click",ie),ie=null),t.view==="wizard"){$t(e,t),t.step===1?yt(e,t):t.step===2?wt(e,t):t.step===3?kt(e,t):t.step===4&&St(e,t);return}bt(e,t),t.openMenuExamId&&(ie=n=>{n.target.closest(".eadmin-more-wrap")||(t.openMenuExamId=null,document.removeEventListener("click",ie),ie=null,e.render())},document.addEventListener("click",ie))}N.MS_MAI_EXAM_STUDIO={createInitialState:_e,render:pt,bind:At}})(window);
