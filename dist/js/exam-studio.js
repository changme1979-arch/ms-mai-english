(function(N){"use strict";const P={plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15"/></svg>',search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"/></svg>',clipboard:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 0 0 2.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 0 0-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75 2.25 2.25 0 0 0-.1-.664m-5.8 0A2.251 2.251 0 0 1 13.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25Z"/></svg>',headphones:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 14v-2a9 9 0 0 1 18 0v2"/><path stroke-linecap="round" stroke-linejoin="round" d="M3 15a2 2 0 0 0 2 2h1.5a1.5 1.5 0 0 0 1.5-1.5v-3A1.5 1.5 0 0 0 6.5 11H5a2 2 0 0 0-2 2v2Zm18 0a2 2 0 0 1-2 2h-1.5a1.5 1.5 0 0 1-1.5-1.5v-3a1.5 1.5 0 0 1 1.5-1.5H19a2 2 0 0 1 2 2v2Z"/></svg>',copy:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path stroke-linecap="round" stroke-linejoin="round" d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',more:'<svg viewBox="0 0 24 24" fill="currentColor" class="w-4 h-4 shrink-0" aria-hidden="true"><circle cx="5" cy="12" r="1.75"/><circle cx="12" cy="12" r="1.75"/><circle cx="19" cy="12" r="1.75"/></svg>',upload:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5m-13.5-9L12 3m0 0 4.5 4.5M12 3v13.5"/></svg>',download:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3"/></svg>',lines:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25H12"/></svg>',pen:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L6.832 19.82a4.5 4.5 0 0 1-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 0 1 1.13-1.897L16.863 4.487Z"/></svg>',check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m4.5 12.75 6 6 9-13.5"/></svg>',warn:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z"/></svg>',image:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"/></svg>',trash:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"/></svg>',eye:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"/></svg>',link:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M13.19 8.688a4.5 4.5 0 0 1 1.242 7.244l-4.5 4.5a4.5 4.5 0 0 1-6.364-6.364l1.757-1.757m13.35-.622 1.757-1.757a4.5 4.5 0 0 0-6.364-6.364l-4.5 4.5a4.5 4.5 0 0 0 1.242 7.244"/></svg>',book:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25"/></svg>',printer:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M6.72 13.829c-.24.03-.48.062-.72.096m.72-.096a42.415 42.415 0 0 1 10.56 0m-10.56 0L6.34 18m10.94-4.171c.24.03.48.062.72.096m-.72-.096L17.66 18m0 0 .229 2.523a1.125 1.125 0 0 1-1.12 1.227H7.231c-.662 0-1.18-.568-1.12-1.227L6.34 18m11.318 0h1.091A2.25 2.25 0 0 0 21 15.75V9.456c0-1.081-.768-2.015-1.837-2.175a48.055 48.055 0 0 0-1.913-.247M6.34 18H5.25A2.25 2.25 0 0 1 3 15.75V9.456c0-1.081.768-2.015 1.837-2.175a48.041 48.041 0 0 1 1.913-.247m10.5 0a48.536 48.536 0 0 0-10.5 0m10.5 0V3.375c0-.621-.504-1.125-1.125-1.125h-8.25c-.621 0-1.125.504-1.125 1.125v3.659M18 10.5h.008v.008H18V10.5Z"/></svg>',bell:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0"/></svg>',chevronLeft:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5"/></svg>',chevronRight:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5"/></svg>',list:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M8.25 6.75h12M8.25 12h12m-12 5.25h12M3.75 6.75h.007v.008H3.75V6.75Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0ZM3.75 12h.007v.008H3.75V12Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm-.375 5.25h.007v.008H3.75v-.008Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"/></svg>'},V=["A","B","C","D","E","F"];let ie=null;function Me(){return{view:"list",step:1,inputMode:"file",settingsGroup:"general",selectedQIdx:0,showAllOverview:!1,search:"",statusFilter:"all",classFilter:"ALL",openMenuExamId:null,ocrProgress:null,ocrPreviews:[],ocrRawText:"",attachKeyName:"",attachKeyMap:{},pdfSheetMode:!1,autoDetectAnswers:!0,autoDetectPassages:!0,editingExamId:null,draft:null}}function qe(e){return(!e.appState.examStudio||typeof e.appState.examStudio!="object")&&(e.appState.examStudio=Me()),e.appState.examStudio}function g(e,t){return e&&typeof e.escapeHtml=="function"?e.escapeHtml(t):String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function _e(e,t){return e&&typeof e.formatScore=="function"?e.formatScore(t):Number(t||0).toFixed(1).replace(".",",")}function te(e){return Math.round((Number(e)||0)*100)/100}function ye(e="exam"){return`${e}-${Date.now()}-${Math.random().toString(36).slice(2,6)}`}function ce(e){const t=Array.isArray(e?.classInfo?.classes)?e.classInfo.classes:[],n=new Set,a=[],i=s=>{const l=String(s||"").trim();if(!l)return;const u=l.toUpperCase();n.has(u)||(n.add(u),a.push(l))};return t.forEach(i),(e?.students||[]).forEach(s=>i(s?.className)),a}function Ve(e){const t={};return(Array.isArray(e?.students)?e.students:[]).forEach(a=>{const i=String(a?.className||"").trim().toUpperCase();i&&(t[i]=(t[i]||0)+1)}),t}function Le(e,t){const n=String(e||"").trim();if(!n||n.toUpperCase()==="ALL"||n.toLowerCase()==="t\u1EA5t c\u1EA3"||n.toLowerCase()==="t\u1EA5t c\u1EA3 l\u1EDBp")return[];const a=new Set,i=[];return n.split(",").map(s=>s.trim().replace(/^lớp\s+/i,"")).filter(s=>s&&s.toUpperCase()!=="ALL"&&s.toLowerCase()!=="t\u1EA5t c\u1EA3 l\u1EDBp").forEach(s=>{const l=t.find(r=>r.toUpperCase()===s.toUpperCase())||s,u=l.toUpperCase();a.has(u)||(a.add(u),i.push(l))}),i}function oe(e){const t=String(e||"").trim();if(!t)return null;const n=t.match(/^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2}))?/);if(n){const i=Number(n[1]),s=Number(n[2])-1,l=Number(n[3]),u=Number(n[4]||0),r=Number(n[5]||0);return new Date(i,s,l,u,r,0,0).getTime()}const a=Date.parse(t);return Number.isFinite(a)?a:null}function xe(e){const t=String(e||"").trim();if(!t)return"";const n=t.match(/^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2}))?/);if(n){const a=n[4]&&n[5]?` ${n[4]}:${n[5]}`:"";return`${n[3]}/${n[2]}${a}`}return t}function z(e){const t=String(e?.status||"").toLowerCase();return t==="draft"||t==="closed"||t==="published"?t:"published"}function Xe(e){if(z(e)!=="published")return!1;const t=Date.now(),n=oe(e?.openAt);if(n!==null&&t<n)return!1;const a=oe(e?.closeAt);return!(a!==null&&t>a)}function ze(){return new Date(Date.now()+252e5).toISOString().slice(0,10)}function We(e,t){const n=String(e?.submittedAt||"").trim();if(!n)return!1;if(n.startsWith(t))return!0;const[a,i,s]=t.split("-");return n.includes(`${s}/${i}/${a}`)}function we(e,t){return e?.accessMode==="students"?[]:Array.isArray(e?.targetClasses)&&e.targetClasses.length>0?e.targetClasses.map(n=>String(n||"").trim()).filter(Boolean):e?.accessMode==="class"?[]:Le(e?.targetClass,t||[])}function ue(e,t){const n=t?.accessMode;if(n==="students"){const s=Array.isArray(t?.allowedStudentCodes)?t.allowedStudentCodes:[];return s.length>0?`${s.length} h\u1ECDc sinh`:"ch\u01B0a ch\u1ECDn h\u1ECDc sinh"}const a=ce(e.appState?.data),i=we(t,a);return n==="class"?i.length===0?"ch\u01B0a ch\u1ECDn l\u1EDBp":i.length===1?`L\u1EDBp ${i[0]}`:`L\u1EDBp ${i.join(", ")}`:!n&&i.length>0?i.length===1?`L\u1EDBp ${i[0]}`:`L\u1EDBp ${i.join(", ")}`:"T\u1EA5t c\u1EA3 l\u1EDBp"}function Ze(e,t,n){const a=Array.isArray(t)?t:[],i=e?.accessMode;if(i==="students"){const l=new Set((e?.allowedStudentCodes||[]).map(u=>String(u||"").trim().toUpperCase()));return a.filter(u=>l.has(String(u?.code||"").trim().toUpperCase())).length}const s=we(e,n);if(i==="class"||s.length>0){if(s.length===0)return 0;const l=new Set(s.map(u=>u.toUpperCase()));return a.filter(u=>l.has(String(u?.className||"").trim().toUpperCase())).length}return a.length}const re=["a","b","c","d","e","f"];function pe(e){if(e===!0)return"TRUE";if(e===!1)return"FALSE";const t=String(e||"").trim().toUpperCase();return t==="TRUE"||t==="T"||t==="\u0110\xDANG"||t==="DUNG"||t==="\u0110"||t==="A"?"TRUE":t==="FALSE"||t==="F"||t==="SAI"||t==="S"||t==="B"?"FALSE":""}function ne(e){const t=Array.isArray(e)?e.slice(0,6):[],n=t.map((a,i)=>{const s=a&&typeof a=="object"?a:{text:String(a||"")};return{key:re[i]||String.fromCharCode(97+i),text:String(s.text??""),correct:pe(s.correct)}});for(;n.length<2;){const a=n.length;n.push({key:re[a]||"b",text:"",correct:""})}return t.length===0?re.slice(0,4).map(a=>({key:a,text:"",correct:""})):n}function le(e,t,n){const a=e&&typeof e=="object"?e:{};let i=String(a.type||"mcq").toLowerCase();["mcq","fill","tf","tf_group"].includes(i)||(i="mcq");let s=Array.isArray(a.options)?a.options.map(c=>String(c??"")):[],l=[];i==="tf_group"?(l=ne(a.statements),s=[]):i==="tf"?s=s.length>=2?s.slice(0,2):["A. \u0110\xFAng","B. Sai"]:i==="mcq"?s.length<2?s=["A. ","B. ","C. ","D. "]:s.length>6&&(s=s.slice(0,6)):s=[];let u=Array.isArray(a.acceptedAnswers)?a.acceptedAnswers.map(c=>String(c||"").trim()).filter(Boolean):[],r=String(a.correct||"").trim();i==="tf_group"?(r="",u=[]):i==="fill"?(u.length===0&&r&&(u=r.split("|").map(c=>c.trim()).filter(Boolean)),r=u[0]||r||""):(r=r.toUpperCase(),i==="tf"&&(r==="TRUE"||r==="\u0110\xDANG")&&(r="A"),i==="tf"&&(r==="FALSE"||r==="SAI")&&(r="B"));const d=Number(a.points),m=Number.isFinite(d)&&d>=0?te(d):te(n);return{id:t+1,type:i,question:String(a.question||""),options:s,statements:l,correct:r,acceptedAnswers:u,points:m,passageId:String(a.passageId||""),imageUrl:String(a.imageUrl||""),audioUrl:String(a.audioUrl||""),explanation:String(a.explanation||"")}}function he(e=0,t=1){return{id:e+1,type:"mcq",question:e===0?"She ____ to school every day.":"",options:e===0?["A. go","B. goes","C. going","D. gone"]:["A. ","B. ","C. ","D. "],correct:e===0?"B":"",acceptedAnswers:[],points:te(t),passageId:"",imageUrl:"",audioUrl:"",explanation:""}}function W(){return{id:ye("exam"),title:"",grade:"12",subject:"Ti\u1EBFng Anh",description:"",audioUrl:"",mode:"standard",fileUrl:"",fileType:"",status:"draft",createdAt:new Date().toISOString().slice(0,10),durationMinutes:45,openAt:"",closeAt:"",accessMode:"all",targetClasses:[],targetClass:"T\u1EA5t c\u1EA3 l\u1EDBp",allowedStudentCodes:[],computerLabAutoLogout:!1,maxAttempts:0,password:"",proctorMode:"off",requireStudentVerify:!1,appOnly:!1,shuffleQuestions:!1,hideGroupTitles:!1,revealScoreMode:"immediate",revealAnswersMode:"immediate",revealAnswers:!0,showExplanations:!0,showLeaderboard:!0,autoSyncCourseProgress:!0,scorePolicy:"highest",passages:[],questions:[],_sourceFileName:""}}function Ne(e,t){const n=W();if(!e||typeof e!="object")return n;const a=ce(t.appState?.data),i=Le(e.targetClass,a);let s=e.accessMode,l=Array.isArray(e.targetClasses)?e.targetClasses.map(b=>String(b||"").trim()).filter(Boolean):[];["all","class","students"].includes(s)?s==="class"&&l.length===0&&i.length>0&&(l=i):Array.isArray(e.allowedStudentCodes)&&e.allowedStudentCodes.length>0?s="students":l.length>0||i.length>0?(s="class",l.length===0&&(l=i)):s="all";const u=Array.isArray(e.questions)?e.questions:[],r=u.length>0?te(10/u.length):1,d=u.map((b,o)=>le(b,o,r)),m=Array.isArray(e.passages)?e.passages.map((b,o)=>({id:String(b?.id||`p-${o+1}`),title:String(b?.title||`\u0110o\u1EA1n v\u0103n ${o+1}`),content:String(b?.content||""),audioUrl:String(b?.audioUrl||""),imageUrl:String(b?.imageUrl||"")})):[],c=["immediate","after_close","never"].includes(e.revealAnswersMode)?e.revealAnswersMode:e.revealAnswers===!1?"never":"immediate",h=["immediate","after_close","never"].includes(e.revealScoreMode)?e.revealScoreMode:"immediate";return{...n,id:String(e.id||n.id),title:String(e.title||""),grade:String(e.grade||"12"),subject:String(e.subject||"Ti\u1EBFng Anh"),description:String(e.description||""),audioUrl:String(e.audioUrl||""),mode:e.mode==="pdf_sheet"?"pdf_sheet":"standard",fileUrl:String(e.fileUrl||""),fileType:String(e.fileType||""),status:z(e),createdAt:String(e.createdAt||n.createdAt),durationMinutes:Number.isFinite(Number(e.durationMinutes))?Number(e.durationMinutes):45,openAt:String(e.openAt||""),closeAt:String(e.closeAt||""),accessMode:s,targetClasses:l,targetClass:String(e.targetClass||""),allowedStudentCodes:Array.isArray(e.allowedStudentCodes)?e.allowedStudentCodes.map(b=>String(b||"").trim()).filter(Boolean):[],computerLabAutoLogout:!!e.computerLabAutoLogout,maxAttempts:Number.isFinite(Number(e.maxAttempts))?Math.max(0,Number(e.maxAttempts)):0,password:String(e.password||""),proctorMode:e.proctorMode==="fullscreen"?"fullscreen":"off",requireStudentVerify:!!e.requireStudentVerify,appOnly:!!e.appOnly,shuffleQuestions:!!e.shuffleQuestions,hideGroupTitles:!!e.hideGroupTitles,revealScoreMode:h,revealAnswersMode:c,revealAnswers:c==="immediate",showExplanations:e.showExplanations!==!1,showLeaderboard:e.showLeaderboard!==!1,autoSyncCourseProgress:e.autoSyncCourseProgress!==!1,scorePolicy:["highest","latest","average","first"].includes(e.scorePolicy)?e.scorePolicy:"highest",passages:m,questions:d,_sourceFileName:String(e._sourceFileName||e.title||"")}}function ge(e){e&&(e.accessMode==="all"?e.targetClass="T\u1EA5t c\u1EA3 l\u1EDBp":e.accessMode==="class"?e.targetClass=e.targetClasses.length>0?e.targetClasses.join(", "):"":e.targetClass=e.allowedStudentCodes.length>0?`${e.allowedStudentCodes.length} h\u1ECDc sinh`:"")}function ke(e,t){const n=t||z(e),a={id:String(e.id||ye("exam")),title:String(e.title||"").trim()||"\u0110\u1EC1 ki\u1EC3m tra Ti\u1EBFng Anh m\u1EDBi",grade:String(e.grade||"12"),subject:String(e.subject||"Ti\u1EBFng Anh").trim()||"Ti\u1EBFng Anh",description:String(e.description||"").trim(),audioUrl:String(e.audioUrl||"").trim(),mode:e.mode==="pdf_sheet"?"pdf_sheet":"standard",fileUrl:String(e.fileUrl||""),fileType:String(e.fileType||""),status:n,createdAt:String(e.createdAt||new Date().toISOString().slice(0,10)),durationMinutes:Math.max(0,parseInt(e.durationMinutes??45,10)||0),openAt:String(e.openAt||""),closeAt:String(e.closeAt||""),accessMode:["all","class","students"].includes(e.accessMode)?e.accessMode:"all",targetClasses:Array.isArray(e.targetClasses)?[...e.targetClasses]:[],targetClass:"",allowedStudentCodes:Array.isArray(e.allowedStudentCodes)?[...e.allowedStudentCodes]:[],computerLabAutoLogout:!!e.computerLabAutoLogout,maxAttempts:Math.max(0,parseInt(e.maxAttempts??0,10)||0),password:String(e.password||""),proctorMode:e.proctorMode==="fullscreen"?"fullscreen":"off",requireStudentVerify:!!e.requireStudentVerify,appOnly:!!e.appOnly,shuffleQuestions:!!e.shuffleQuestions,hideGroupTitles:!!e.hideGroupTitles,revealScoreMode:e.revealScoreMode||"immediate",revealAnswersMode:e.revealAnswersMode||"immediate",revealAnswers:(e.revealAnswersMode||"immediate")==="immediate",showExplanations:e.showExplanations!==!1,showLeaderboard:e.showLeaderboard!==!1,autoSyncCourseProgress:e.autoSyncCourseProgress!==!1,scorePolicy:e.scorePolicy||"highest",passages:(e.passages||[]).map((i,s)=>({id:String(i.id||`p-${s+1}`),title:String(i.title||`\u0110o\u1EA1n v\u0103n ${s+1}`),content:String(i.content||""),audioUrl:String(i.audioUrl||""),imageUrl:String(i.imageUrl||"")})),questions:(e.questions||[]).map((i,s)=>le(i,s,i?.points??.25))};return ge(a),a.description||(a.description=a.mode==="pdf_sheet"?`\u0110\u1EC1 PDF/\u1EA2nh (${a.questions.length} c\xE2u): Nh\xECn \u0111\u1EC1 v\xE0 t\xF4 \u0111\xE1p \xE1n.`:`\u0110\u1EC1 g\u1ED3m ${a.questions.length} c\xE2u h\u1ECFi.`),a}function me(e){if(!e)return!1;const t=String(e.type||"mcq").toLowerCase();if(t==="tf_group")return Array.isArray(e.statements)&&e.statements.length>=2&&e.statements.every(s=>s.correct==="TRUE"||s.correct==="FALSE");if(t==="fill")return Array.isArray(e.acceptedAnswers)&&e.acceptedAnswers.some(l=>String(l||"").trim())||!!String(e.correct||"").trim();if(t==="tf")return["A","B","TRUE","FALSE","\u0110\xDANG","SAI"].includes(String(e.correct||"").trim().toUpperCase());const n=String(e.correct||"").trim().toUpperCase();if(!n)return!1;const a=Math.max(3,(e.options||[]).length-1),i=V.indexOf(n);return i>=0&&i<=a}function Pe(e){const t=Array.isArray(e?.questions)?e.questions:[],n=Array.isArray(e?.passages)?e.passages:[];let a=0,i=0,s=0,l=0,u=0;const r=[],d=[];return t.forEach((m,c)=>{const h=String(m?.type||"mcq").toLowerCase();h==="fill"?i+=1:h==="tf"?s+=1:h==="tf_group"?l+=1:a+=1,me(m)?u+=1:(r.push(c),d.push(c+1))}),{total:t.length,mcqCount:a,fillCount:i,tfCount:s,tfGroupCount:l,passageCount:n.length,answeredCount:u,missingIndices:r,missingNumbers:d}}function Y(e,t){const n=String(e??"").trim(),a=V[t]||"A",i=new RegExp(`^${a}(?:[.):\\-]\\s*|$)`,"i");return i.test(n)?n.replace(i,"").trim():n.replace(/^[A-F][.):\-]\s*/i,"").trim()}function Ue(e,t,n){const a=String(t||"").trim();return n&&!a?e:`${e}. ${a}`}function Se(e){return`${N.location?.origin||""}/lop-hoc/?exam=${encodeURIComponent(e||"")}`}function $e(e,t){return t.editingExamId&&(e.appState?.data?.exams||[]).find(n=>n.id===t.editingExamId)||null}function Ae(e,t){return t?(e.appState?.data?.submissions||[]).filter(n=>n.examId===t).length:0}async function Je(e,t,n){if(e&&typeof e.apiFetch=="function")return await e.apiFetch(t,{method:"POST",body:n});const a={"Content-Type":"application/json"},i=e?.appState?.sessionToken;i&&(a.Authorization=`Bearer ${i}`);const s=await fetch(t,{method:"POST",headers:a,body:JSON.stringify(n||{})}),l=await s.json().catch(()=>({}));return!s.ok&&!l.error?{ok:!1,status:s.status,error:`HTTP ${s.status}`}:l}function Ee(e,t,n="\u0110\xE3 sao ch\xE9p link l\xE0m b\xE0i!"){const a=String(t||"");a&&(navigator.clipboard&&typeof navigator.clipboard.writeText=="function"?navigator.clipboard.writeText(a).then(()=>e.showToast(n,"success")).catch(()=>De(e,a,n)):De(e,a,n))}function De(e,t,n){try{const a=document.createElement("textarea");a.value=t,a.style.position="fixed",a.style.opacity="0",document.body.appendChild(a),a.select(),document.execCommand("copy"),a.remove(),e.showToast(n,"success")}catch{e.showToast("Kh\xF4ng th\u1EC3 sao ch\xE9p t\u1EF1 \u0111\u1ED9ng, vui l\xF2ng copy th\u1EE7 c\xF4ng.","warning")}}function de(e,t,n){if(!e.appState.data)return null;Array.isArray(e.appState.data.exams)||(e.appState.data.exams=[]);const a=t.draft||W(),i=$e(e,t),s=i?Ae(e,i.id):0;if(i&&s>0){const r=Number(i.durationMinutes||0);r>0&&Number(a.durationMinutes||0)<r&&(a.durationMinutes=r);const d=oe(i.closeAt),m=oe(a.closeAt);d!==null&&m!==null&&m<d&&(a.closeAt=i.closeAt)}const l=ke(a,n),u=e.appState.data.exams.findIndex(r=>r.id===l.id);return u>=0?e.appState.data.exams[u]=l:e.appState.data.exams.unshift(l),t.editingExamId=l.id,t.draft=Ne(l,e),l}async function Ce(e,t,n,a,i=!1){if(t._isSaving)return!1;t._isSaving=!0;try{if(!de(e,t,n))return!1;const l=await e.saveState();return l&&(i&&(t.view="list",t.editingExamId=null,t.draft=null),typeof e.persistSession=="function"&&e.persistSession(),e.render(),a&&e.showToast(a,"success")),l}finally{t._isSaving=!1}}function Qe(e,t,n){const a=t.draft;if(!a||!Array.isArray(a.questions)||a.questions.length===0)return 0;const i=a.questions.length,s={};N.MS_MAI_PARSER&&typeof N.MS_MAI_PARSER.parseQuickAnswerKey=="function"&&Object.assign(s,N.MS_MAI_PARSER.parseQuickAnswerKey(n,i)||{});const l=String(n||"").split(/\r?\n/);for(const r of l){const d=r.trim();if(!d)continue;const m=d.match(/^(?:Câu\s*)?(\d{1,3})\s*[:.\-]\s*(.+)$/i);if(m){const h=parseInt(m[1],10),b=m[2].trim();if(h>=1&&h<=i){const o=a.questions[h-1];if(o&&o.type==="fill"){s[h]=b;continue}if(o&&o.type==="tf_group"){s[h]=b;continue}if(o&&o.type==="tf"){const T=b.toUpperCase();T==="\u0110\xDANG"||T==="TRUE"||T==="T"||T==="A"?s[h]="A":(T==="SAI"||T==="FALSE"||T==="F"||T==="B")&&(s[h]="B");continue}if(/^[A-F]$/i.test(b)){s[h]=b.toUpperCase();continue}}}const c=d.matchAll(/(?:^|[^\p{L}\p{N}_])(\d{1,3})\s*[.):\-]?\s*([EF])(?![\p{L}\p{N}_])/giu);for(const h of c){const b=parseInt(h[1],10);b>=1&&b<=i&&(s[b]=h[2].toUpperCase())}}let u=0;return Object.keys(s).forEach(r=>{const d=parseInt(r,10),m=a.questions[d-1],c=String(s[r]||"").trim();if(!(!m||!c))if(m.type==="fill")m.acceptedAnswers=c.split("|").map(h=>h.trim()).filter(Boolean),m.correct=m.acceptedAnswers[0]||"",u+=1;else if(m.type==="tf"){const h=c.toUpperCase();m.correct=h==="B"||h==="FALSE"||h==="SAI"?"B":"A",u+=1}else if(m.type==="tf_group"){const h=ne(m.statements);let b=!1;const o=c.matchAll(/(?:^|[^\p{L}\p{N}_])([a-f])\s*(?:[.):\-=>]+|\s+)\s*(Đúng|Sai|Đ|S|True|False|T|F)(?![\p{L}\p{N}_])/giu);for(const T of o){const v=T[1].toLowerCase(),p=pe(T[2]),k=h.find(w=>w.key===v);k&&p&&(k.correct=p,b=!0)}if(!b){const T=c.split(/[\s,;|\-–—/]+/).map(v=>pe(v)).filter(Boolean);if(T.length>=2)T.forEach((v,p)=>{p<h.length&&(h[p].correct=v,b=!0)});else{const v=c.replace(/\s+/g,"");/^[ĐSđsTFtf]{2,6}$/u.test(v)&&Array.from(v).forEach((p,k)=>{const w=pe(p);w&&k<h.length&&(h[k].correct=w,b=!0)})}}b&&(m.statements=h,u+=1)}else{const h=c.toUpperCase(),b=Math.max(3,(m.options||[]).length-1),o=V.indexOf(h);o>=0&&o<=b&&(m.correct=h,u+=1)}}),u}function Te(e,t,n,a=""){t.draft||(t.draft=W());const i=N.MS_MAI_PARSER;let s=null;i&&typeof i.parseExamDocument=="function"?s=i.parseExamDocument(n,{autoDetectAnswers:t.autoDetectAnswers!==!1,autoDetectPassages:t.autoDetectPassages!==!1,totalScore:10,keyMap:t.attachKeyMap&&Object.keys(t.attachKeyMap).length?t.attachKeyMap:null}):i&&typeof i.parseExamText=="function"&&(s={questions:i.parseExamText(n)||[],passages:[]});const l=Array.isArray(s?.questions)?s.questions:[];if(l.length===0)return 0;const u=te(10/l.length);return t.draft.mode="standard",t.draft.fileUrl="",t.draft.fileType="",t.draft.passages=Array.isArray(s?.passages)?s.passages.map((r,d)=>({id:String(r?.id||`p-${d+1}`),title:String(r?.title||`\u0110o\u1EA1n v\u0103n ${d+1}`),content:String(r?.content||""),audioUrl:String(r?.audioUrl||""),imageUrl:String(r?.imageUrl||"")})):[],t.draft.questions=l.map((r,d)=>le(r,d,u)),t.attachKeyMap&&Object.keys(t.attachKeyMap).length>0&&Object.keys(t.attachKeyMap).forEach(r=>{const d=parseInt(r,10),m=t.draft.questions[d-1],c=String(t.attachKeyMap[r]||"").trim();!m||!c||(m.type==="fill"?(m.acceptedAnswers=c.split("|").map(h=>h.trim()).filter(Boolean),m.correct=m.acceptedAnswers[0]||""):m.correct=c.toUpperCase())}),a&&a.trim()&&Qe(e,t,a),t.draft.questions.length}function Ye(e,t=10){const n=Array.isArray(e)?e.length:0;if(n===0)return;const a=Math.round(t*100),i=Math.floor(a/n),s=a-i*n;for(let l=0;l<n;l+=1){const u=i+(l>=n-s?1:0);e[l].points=Number((u/100).toFixed(2))}}function et(e){if(!Array.isArray(e)||e.length===0)return!0;let t=0,n=1/0,a=-1/0;for(let i=0;i<e.length;i+=1){const s=Number(e[i]?.points);if(!Number.isFinite(s)||s<0)return!1;t+=s,s<n&&(n=s),s>a&&(a=s)}return Math.abs(t-10)<=.15&&a-n<=.05}function fe(e,t,n,a="end"){if(!e)return 0;Array.isArray(e.questions)||(e.questions=[]);const i=Array.isArray(n)?n.filter(Boolean):[];if(i.length===0)return 0;const s=et(e.questions),l=Number(e.questions[t.selectedQIdx]?.points),u=Number.isFinite(l)&&l>0?te(l):.25,r=a==="after"?Math.min(e.questions.length,Math.max(0,(t.selectedQIdx??0)+1)):e.questions.length,d=i.map((m,c)=>le(m,r+c,u));return e.questions.splice(r,0,...d),e.questions.forEach((m,c)=>{m.id=c+1}),s&&Ye(e.questions,10),t.selectedQIdx=r,t.showAllOverview=!1,d.length}function Re(e){const t=String(e||"").trim();return t?!!(/(?:^|[\s\n])\*?A[.):]\s*\S[\s\S]*?(?:\s|\n)\*?B[.):]\s*\S/i.test(t)||/(?:^|[.?!:\s\n])\*?A(?:\s+[A-Za-z0-9"'(\u00C0-\u1EF9]|\s*[.):]\s*\S)[\s\S]*?\s+\*?B[.)]\s+\S[\s\S]*?\s+\*?C[.)]\s+\S/.test(t)||/(?:^|[.?!:\s\n])\*?A[.)]\s+\S[\s\S]*?\s+\*?B\s+\S[\s\S]*?\s+\*?C[.)]\s+\S/.test(t)):!1}function tt(e){return!Array.isArray(e)||e.length===0?!0:e.every((t,n)=>{const a=Y(t,n);return!a||/^\(Đáp án [A-F]\)$/i.test(a)})}function ve(e,t){const n=String(e||"").replace(/\r\n/g,`
`).replace(/\r/g,`
`).split(`
`).map(m=>m.trim()).filter(Boolean),a=/^\[(?:Adapted|Source|Nguồn)[^\]]*\]_?$/i;let i="";const s=[];n.forEach(m=>{a.test(m)?i=m.replace(/_+$/,""):s.push(m)});const l=s.some(m=>/(?:^|\s)[a-f][.)]\s+\S/i.test(m));let u=s;if(!l&&s.length>0){let m=0;const c=[];s.length>=3&&/^(?:Mark\s+the\s+letter|Rearrange|Put\s+the\s+following|Arrange|Sắp\s+xếp|Question\s*\d+|Câu\s*\d+)/i.test(s[0])&&(c.push(s[0]),m=1);const h=["a","b","c","d","e","f","g","h"],b=s.slice(m).map((o,T)=>{const v=o.replace(/^(?:[-•*]|\d{1,2}[.)])\s+/,"").trim();return`${h[T]||String.fromCharCode(97+T)}. ${v}`});u=[...c,...b]}const r=String(t||"").trim();let d=i;return r&&(d=/^\[.*\]$/.test(r)?r:`[Adapted from ${r}]`),d&&u.push(d),u.join(`
`)}function be(e,t,n){const a=String(e||""),i=a.match(/(?:from\s+|từ\s+(?:câu\s+)?|questions?\s+|câu\s+)(\d{1,3})\s*(?:[-–—~]|to|đến)\s*(\d{1,3})/i);if(i){const r=Math.max(1,Math.min(n,parseInt(i[1],10)||t)),d=Math.max(r,Math.min(n,parseInt(i[2],10)||r));return{start:r,end:d}}const s=[],l=/(?:\((\d{1,2})\)\s*(?:_{2,}|\.{4,}|…{2,})|\[\s*(\d{1,2})\s*\]\s*(?:_{2,}|\.{4,}|…{2,}))/g;let u;for(;(u=l.exec(a))!==null;){const r=parseInt(u[1]||u[2],10);r>=1&&r<=n&&s.push(r)}if(s.length>=2){const r=Math.min(...s),d=Math.max(...s);return{start:r,end:Math.max(r,Math.min(n,d))}}return null}function Fe(e){const t=String(e||"").replace(/\r\n/g,`
`).replace(/\r/g,`
`).split(`
`).map(r=>r.trim()),n=/^\s*(?:Question|Câu|Q)\s*\d{1,3}\s*[:.\-)]*\s*/i,a=/^(?:Exercise\s*\d+|Task\s*\d+|Part\s*[IVXLCDM\d]+|Bài\s*\d+)\s*[:.\-]?\s*(?:Mark\s+the\s+letter|Read\s+the\s+following|Choose|Complete|Đọc)/i,i=/^(?:Read\s+the\s+following\s+(?:passage|text|article|advertisement|announcement|leaflet|notice|email|letter|dialogue|extract|brochure)|Đọc\s+(?:đoạn\s+văn|bài\s+đọc|văn\s+bản))/i,s=[];let l="";for(let r=0;r<t.length;r+=1){const d=t[r];if(n.test(d))break;if(!d){s.length>0&&s[s.length-1]!==""&&s.push("");continue}s.length===0&&(a.test(d)||i.test(d))||(!l&&s.length===0&&d.length<=75&&!/[.?!]$/.test(d)&&!/_{2,}/.test(d)&&(l=d.replace(/^["“']|["”']$/g,"").trim()),s.push(d))}const u=s.join(`
`).replace(/\n{3,}/g,`

`).trim();return{title:l,content:u}}function nt(e,t,n,a,i,s){const l=z(n),u=!!(n.audioUrl||n.ttsAudioScript),r=Array.isArray(n.questions)?n.questions.length:0,d=Number(n.durationMinutes||0),m=ue(e,n),c=n.closeAt?` \xB7 h\u1EA1n ${xe(n.closeAt)}`:"",h=u?" \xB7 c\xF3 file nghe":"",b=n.mode==="pdf_sheet"?" \xB7 PDF/\u1EA2nh":"",o=i.filter($=>$.examId===n.id),T=new Set(o.map($=>String($.studentCode||"").toUpperCase()).filter(Boolean)),v=Ze(n,s,a),p=o.length>0?o.reduce(($,D)=>$+(Number(D.score)||0),0)/o.length:0,k=l==="published"?'<span class="eadmin-status-pill is-published">\u0110\xE3 xu\u1EA5t b\u1EA3n</span>':l==="draft"?'<span class="eadmin-status-pill is-draft">B\u1EA3n nh\xE1p</span>':'<span class="eadmin-status-pill is-closed">\u0110\xE3 \u0111\xF3ng</span>',w=u?'<span class="eadmin-status-pill is-audio">Audio</span>':"",I=l==="draft"&&o.length===0?`<div class="eadmin-row-stats">
           <div class="eadmin-row-stat-main">Ch\u01B0a giao</div>
           <div class="eadmin-row-stat-sub">cho h\u1ECDc sinh</div>
         </div>`:`<div class="eadmin-row-stats">
           <div class="eadmin-row-stat-main"><strong class="tabular-nums">${T.size}/${v}</strong> \u0111\xE3 l\xE0m</div>
           <div class="eadmin-row-stat-sub">${o.length>0?`\u0110i\u1EC3m TB <span class="tabular-nums">${_e(e,p)}</span>`:"Ch\u01B0a c\xF3 b\xE0i n\u1ED9p"}</div>
         </div>`,B=t.openMenuExamId===n.id,U=l==="published"?"\u0110\xF3ng \u0111\u1EC1":"M\u1EDF \u0111\u1EC1";return`
      <div class="eadmin-exam-row" data-eadmin-row="${g(e,n.id)}">
        <div class="eadmin-icon-box ${u?"is-audio":"is-doc"}" aria-hidden="true">
          ${u?P.headphones:P.clipboard}
        </div>

        <div class="eadmin-row-main" data-eadmin-open-row="${g(e,n.id)}" role="button" tabindex="0">
          <div class="eadmin-row-title">${g(e,n.title||"\u0110\u1EC1 thi ch\u01B0a \u0111\u1EB7t t\xEAn")}</div>
          <div class="eadmin-row-meta tabular-nums">
            ${r} c\xE2u \xB7 ${d>0?`${d} ph\xFAt`:"Kh\xF4ng gi\u1EDBi h\u1EA1n"} \xB7 ${g(e,m)}${g(e,c)}${g(e,h)}${g(e,b)}
          </div>
        </div>

        <div class="eadmin-row-pills">
          ${k}
          ${w}
        </div>

        ${I}

        <div class="eadmin-row-actions">
          <button type="button" class="eadmin-link-btn" data-eadmin-copy-link="${g(e,n.id)}" title="Sao ch\xE9p link l\xE0m b\xE0i">
            ${P.copy}
            <span>Link</span>
          </button>
          <div class="eadmin-more-wrap">
            <button
              type="button"
              class="eadmin-more-btn"
              data-eadmin-menu-toggle="${g(e,n.id)}"
              aria-label="Thao t\xE1c kh\xE1c cho ${g(e,n.title)}"
              aria-expanded="${B?"true":"false"}"
              aria-haspopup="menu"
            >
              ${P.more}
            </button>
            ${B?`
              <div class="eadmin-dropdown-menu" role="menu">
                <button type="button" class="eadmin-dropdown-item" role="menuitem" data-eadmin-menu-action="edit" data-exam-id="${g(e,n.id)}">Ch\u1EC9nh s\u1EEDa \u0111\u1EC1</button>
                <button type="button" class="eadmin-dropdown-item" role="menuitem" data-eadmin-menu-action="duplicate" data-exam-id="${g(e,n.id)}">Nh\xE2n b\u1EA3n \u0111\u1EC1</button>
                <button type="button" class="eadmin-dropdown-item" role="menuitem" data-eadmin-menu-action="preview" data-exam-id="${g(e,n.id)}">Xem th\u1EED nh\u01B0 h\u1ECDc sinh</button>
                <button type="button" class="eadmin-dropdown-item" role="menuitem" data-eadmin-menu-action="grades" data-exam-id="${g(e,n.id)}">Xem b\u1EA3ng \u0111i\u1EC3m</button>
                <div class="eadmin-dropdown-sep" aria-hidden="true"></div>
                <button type="button" class="eadmin-dropdown-item" role="menuitem" data-eadmin-menu-action="toggle_status" data-exam-id="${g(e,n.id)}">${U}</button>
                <button type="button" class="eadmin-dropdown-item is-danger" role="menuitem" data-eadmin-menu-action="delete" data-exam-id="${g(e,n.id)}">X\xF3a \u0111\u1EC1</button>
              </div>
            `:""}
          </div>
        </div>
      </div>
    `}function je(e,t){const n=e.appState?.data||{},a=Array.isArray(n.exams)?n.exams:[],i=Array.isArray(n.submissions)?n.submissions:[],s=Array.isArray(n.students)?n.students:[],l=ce(n),u=String(t.search||"").trim().toLowerCase(),r=t.statusFilter||"all",d=t.classFilter||"ALL",m=a.filter(c=>{if(r!=="all"&&z(c)!==r)return!1;if(d!=="ALL"){const h=we(c,l);if(c.accessMode==="students"||h.length>0&&!h.some(b=>b.toUpperCase()===d.toUpperCase()))return!1}return!(u&&!`${c.title||""} ${c.subject||""} ${ue(e,c)}`.toLowerCase().includes(u))});return m.length===0?`
        <div class="eadmin-empty">
          <div aria-hidden="true">${P.clipboard}</div>
          <div class="eadmin-card-title">${a.length===0?"Ch\u01B0a c\xF3 \u0111\u1EC1 thi n\xE0o":"Kh\xF4ng t\xECm th\u1EA5y \u0111\u1EC1 thi ph\xF9 h\u1EE3p"}</div>
          <div class="eadmin-card-sub">${a.length===0?'B\u1EA5m "+ T\u1EA1o \u0111\u1EC1 thi m\u1EDBi" \u0111\u1EC3 t\u1EA3i file Word, PDF, \u1EA3nh ch\u1EE5p \u0111\u1EC1 ho\u1EB7c so\u1EA1n \u0111\u1EC1 m\u1EDBi.':"Th\u1EED thay \u0111\u1ED5i t\u1EEB kh\xF3a t\xECm ki\u1EBFm ho\u1EB7c b\u1ED9 l\u1ECDc tr\u1EA1ng th\xE1i / l\u1EDBp."}</div>
        </div>
      `:m.map(c=>nt(e,t,c,l,i,s)).join("")}function at(e,t){const n=e.appState?.data||{},a=Array.isArray(n.exams)?n.exams:[],i=Array.isArray(n.submissions)?n.submissions:[],s=ce(n),l=a.length,u=a.filter(Xe).length,r=ze(),d=i.filter(v=>We(v,r)).length,m=i.length>0?i.reduce((v,p)=>v+(Number(p.score)||0),0)/i.length:0,c=a.length,h=a.filter(v=>z(v)==="published").length,b=a.filter(v=>z(v)==="draft").length,o=a.filter(v=>z(v)==="closed").length,T=[{key:"all",label:"T\u1EA5t c\u1EA3",count:c},{key:"published",label:"\u0110\xE3 xu\u1EA5t b\u1EA3n",count:h},{key:"draft",label:"B\u1EA3n nh\xE1p",count:b},{key:"closed",label:"\u0110\xE3 \u0111\xF3ng",count:o}];return`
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
            <div class="eadmin-kpi-val tabular-nums">${l}</div>
            <div class="eadmin-kpi-label"><span class="mob-hide">T\u1ED5ng s\u1ED1 \u0111\u1EC1</span><span class="mob-only">T\u1ED5ng \u0111\u1EC1</span></div>
          </div>
          <div class="eadmin-kpi-card">
            <div class="eadmin-kpi-val tabular-nums">${u}</div>
            <div class="eadmin-kpi-label"><span class="mob-hide">\u0110ang m\u1EDF cho h\u1ECDc sinh</span><span class="mob-only">\u0110ang m\u1EDF</span></div>
          </div>
          <div class="eadmin-kpi-card">
            <div class="eadmin-kpi-val tabular-nums">${d}</div>
            <div class="eadmin-kpi-label"><span class="mob-hide">B\xE0i l\xE0m h\xF4m nay</span><span class="mob-only">H\xF4m nay</span></div>
          </div>
          <div class="eadmin-kpi-card">
            <div class="eadmin-kpi-val tabular-nums">${i.length>0?_e(e,m):"0,0"}</div>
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
                value="${g(e,t.search||"")}"
              />
            </div>

            <select id="eadmin-class-filter" class="eadmin-select eadmin-filter-select" aria-label="L\u1ECDc theo l\u1EDBp">
              <option value="ALL" ${t.classFilter==="ALL"?"selected":""}>L\u1EDBp</option>
              ${s.map(v=>`
                <option value="${g(e,v)}" ${t.classFilter===v?"selected":""}>L\u1EDBp ${g(e,v)}</option>
              `).join("")}
            </select>
          </div>

          <div class="eadmin-filter-pills mob-chip-rail" role="tablist" aria-label="L\u1ECDc theo tr\u1EA1ng th\xE1i">
            ${T.map(v=>`
              <button
                type="button"
                role="tab"
                aria-selected="${t.statusFilter===v.key?"true":"false"}"
                data-eadmin-status="${v.key}"
                class="eadmin-filter-pill ${t.statusFilter===v.key?"is-active":""}"
              >
                <span>${v.label}</span>
                <span class="tabular-nums">${v.count}</span>
              </button>
            `).join("")}
          </div>
        </section>

        <section id="eadmin-exam-list" class="eadmin-exam-list" aria-label="Danh s\xE1ch \u0111\u1EC1 thi">
          ${je(e,t)}
        </section>
      </div>
    `}function it(e){const t=[{num:1,label:"T\u1EA3i \u0111\u1EC1 l\xEAn"},{num:2,label:"Ki\u1EC3m tra & nh\u1EADp \u0111\xE1p \xE1n"},{num:3,label:"C\xE0i \u0111\u1EB7t \u0111\u1EC1 thi"},{num:4,label:"Ho\xE0n t\u1EA5t & giao b\xE0i"}],n=!!e.draft?.questions?.length;return`
      <nav class="eadmin-stepper" aria-label="C\xE1c b\u01B0\u1EDBc t\u1EA1o \u0111\u1EC1 thi">
        ${t.map(a=>{const i=a.num<e.step,s=a.num===e.step,l=i?"is-done":s?"is-active":"is-upcoming",u=a.num===1||n||a.num<=e.step;return`
              <button
                type="button"
                data-eadmin-goto-step="${a.num}"
                ${u?"":"disabled"}
                class="eadmin-step-item ${l}"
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
    `}function st(e,t){const n=t.inputMode||"file",a=[{key:"file",icon:P.upload,title:"T\u1EA3i file \u0111\u1EC1",sub:"Word, PDF ho\u1EB7c \u1EA3nh ch\u1EE5p \u0111\u1EC1",tone:"is-rose"},{key:"paste",icon:P.lines,title:"D\xE1n v\u0103n b\u1EA3n",sub:"Copy \u0111\u1EC1 t\u1EEB Word ho\u1EB7c web r\u1ED3i d\xE1n",tone:"is-sky"},{key:"manual",icon:P.pen,title:"So\u1EA1n t\u1EEBng c\xE2u",sub:"Nh\u1EADp tr\u1EF1c ti\u1EBFp ho\u1EB7c l\u1EA5y t\u1EEB ng\xE2n h\xE0ng \u0111\u1EC1",tone:"is-mint"}],i=t.ocrProgress,s=Array.isArray(t.ocrPreviews)?t.ocrPreviews:[],l=!!String(t.ocrRawText||"").trim();let u="";if(n==="file"){const r=t.pdfSheetMode?`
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
                ${t.draft?.fileUrl?`<p class="eadmin-field-hint">\u0110\xE3 t\u1EA3i s\u1EB5n: ${g(e,t.draft._sourceFileName||t.draft.fileUrl)}</p>`:""}
              </div>
              <div class="eadmin-field">
                <label for="eadmin-pdf-sheet-count" class="eadmin-field-label">S\u1ED1 c\xE2u h\u1ECFi</label>
                <input id="eadmin-pdf-sheet-count" type="number" min="1" max="120" value="${g(e,String(t.draft?.questions?.length||40))}" class="eadmin-input tabular-nums" />
              </div>
            </div>
            <div class="eadmin-field">
              <label for="eadmin-pdf-sheet-key" class="eadmin-field-label">Chu\u1ED7i \u0111\xE1p \xE1n nhanh (kh\xF4ng b\u1EAFt bu\u1ED9c)</label>
              <input id="eadmin-pdf-sheet-key" type="text" placeholder="VD: 1A 2B 3C 4D 5A..." value="${g(e,t._pdfQuickKey||"")}" class="eadmin-input" />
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
        `,d=i||s.length>0||l?`
            <div class="eadmin-ocr-box">
              ${i?`
                <div class="eadmin-ocr-head">
                  <span id="eadmin-ocr-progress-msg">${g(e,i.message||"\u0110ang nh\u1EADn di\u1EC7n...")}</span>
                  <span id="eadmin-ocr-progress-pct" class="tabular-nums">${Math.round(i.pct||0)}%</span>
                </div>
                <div class="eadmin-ocr-progress-bar">
                  <div id="eadmin-ocr-progress-fill" class="eadmin-ocr-progress-fill" style="width:${Math.max(4,Math.min(100,Math.round(i.pct||0)))}%"></div>
                </div>
              `:""}
              ${s.length>0?`
                <div class="eadmin-thumb-strip">
                  ${s.map(h=>`
                    <div class="eadmin-thumb-item" title="${g(e,h.name||"Trang \u0111\u1EC1")}">
                      ${h.previewUrl?`<img src="${g(e,h.previewUrl)}" alt="${g(e,h.name||"Trang \u0111\u1EC1")}" />`:""}
                    </div>
                  `).join("")}
                </div>
              `:""}
              ${l&&!i?`
                <div class="eadmin-field">
                  <div class="flex flex-wrap items-center justify-between gap-2">
                    <label for="eadmin-ocr-raw-preview" class="eadmin-field-label">V\u0103n b\u1EA3n tr\xEDch xu\u1EA5t (c\xF3 th\u1EC3 ch\u1EC9nh tr\u01B0\u1EDBc khi ph\xE2n t\xEDch)</label>
                    <button type="button" id="eadmin-btn-analyze-ocr" class="eadmin-btn-primary eadmin-btn-sm">Ph\xE2n t\xEDch &amp; ti\u1EBFp t\u1EE5c \u2192</button>
                  </div>
                  <textarea id="eadmin-ocr-raw-preview" class="eadmin-textarea font-mono text-xs" rows="5">${g(e,t.ocrRawText||"")}</textarea>
                </div>
              `:""}
            </div>
          `:"",m=Object.keys(t.attachKeyMap||{}).length,c=`
        <div>
          <input id="eadmin-key-file-input" type="file" accept=".xlsx,.csv,.txt,.docx" class="hidden" />
          <div id="eadmin-btn-attach-key" class="eadmin-answer-attach-row" role="button" tabindex="0">
            <span class="truncate">
              ${t.attachKeyName?`\u0110\xE3 k\xE8m: <strong>${g(e,t.attachKeyName)}</strong> (${m} \u0111\xE1p \xE1n)`:"K\xE8m file \u0111\xE1p \xE1n (kh\xF4ng b\u1EAFt bu\u1ED9c)"}
            </span>
            <span class="inline-flex items-center gap-1 shrink-0">
              ${t.attachKeyName?'<button type="button" id="eadmin-btn-clear-key" class="eadmin-icon-btn" title="G\u1EE1 file \u0111\xE1p \xE1n" aria-label="G\u1EE1 file \u0111\xE1p \xE1n">\xD7</button>':`<span aria-hidden="true">${P.plus}</span>`}
            </span>
          </div>
        </div>
      `;u=`
        <div class="eadmin-upload-grid">
          <div class="eadmin-card">
            ${r}
            ${d}
            ${c}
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
      `}else if(n==="paste")u=`
        <div class="eadmin-card space-y-4">
          <div class="eadmin-field-grid">
            <div class="eadmin-field">
              <label for="eadmin-paste-title" class="eadmin-field-label">T\xEAn \u0111\u1EC1 thi (kh\xF4ng b\u1EAFt bu\u1ED9c)</label>
              <input id="eadmin-paste-title" type="text" class="eadmin-input" placeholder="VD: \u0110\u1EC1 \xF4n t\u1EADp gi\u1EEFa k\u1EF3 1 - Ti\u1EBFng Anh 12" value="${g(e,t.draft?.title||"")}" />
            </div>
            <div class="eadmin-field">
              <label for="eadmin-paste-quick-key" class="eadmin-field-label">Chu\u1ED7i \u0111\xE1p \xE1n \u0111i k\xE8m (kh\xF4ng b\u1EAFt bu\u1ED9c)</label>
              <input id="eadmin-paste-quick-key" type="text" class="eadmin-input" placeholder="VD: 1B 2C 3A 4D..." value="${g(e,t._pasteQuickKey||"")}" />
            </div>
          </div>
          <div class="eadmin-field">
            <label for="eadmin-paste-textarea" class="eadmin-field-label">D\xE1n n\u1ED9i dung \u0111\u1EC1 thi v\xE0o \u0111\xE2y</label>
            <textarea
              id="eadmin-paste-textarea"
              class="eadmin-textarea font-mono text-xs"
              rows="10"
              placeholder="Question 1: She ____ to school every day.&#10;A. go   *B. goes   C. going   D. gone&#10;&#10;PASSAGE 1: Read the following passage...&#10;Question 2: ..."
            >${g(e,t.ocrRawText||"")}</textarea>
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
      `;else{const r=Array.isArray(e.appState?.data?.exams)?e.appState.data.exams:[],d=r.reduce((m,c)=>m+(c.questions?.length||0),0);u=`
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
              <input id="eadmin-manual-count" type="number" min="1" max="100" value="${g(e,String(t._manualCount||10))}" class="eadmin-input max-w-[96px] text-center tabular-nums" aria-label="S\u1ED1 c\xE2u mu\u1ED1n t\u1EA1o" />
              <button type="button" id="eadmin-btn-manual-batch" class="eadmin-btn-primary flex-1">T\u1EA1o nhanh N c\xE2u</button>
            </div>
          </div>

          <div class="eadmin-card flex flex-col justify-between gap-4">
            <div>
              <div class="eadmin-card-title">L\u1EA5y c\xE2u h\u1ECFi t\u1EEB ng\xE2n h\xE0ng \u0111\u1EC1</div>
              <div class="eadmin-card-sub">Ch\u1ECDn l\u1ECDc c\xE2u h\u1ECFi t\u1EEB ${r.length} \u0111\u1EC1 hi\u1EC7n c\xF3 (${d} c\xE2u h\u1ECFi).</div>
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
      ${u}
    `}function ot(e,t){const n=t.questions||[],a=t.passages||[];let i=null;return`<div class="eadmin-all-questions-list">${n.map((l,u)=>{let r="";if(l.passageId&&l.passageId!==i){const T=a.find(v=>v.id===l.passageId);T&&(r=`
              <div class="exam-passage-box">
                <div class="exam-passage-head">
                  <span class="exam-passage-badge">${g(e,T.title||"\u0110o\u1EA1n v\u0103n")}</span>
                </div>
                <div class="exam-passage-body">${typeof e.formatExamPassageHtml=="function"?e.formatExamPassageHtml(T.content||""):g(e,T.content||"")}</div>
              </div>
            `)}i=l.passageId||null;const d=String(l.type||"mcq").toLowerCase(),m=me(l),c=d==="fill"?"\u0110i\u1EC1n t\u1EEB":d==="tf"?"\u0110\xFAng / Sai":d==="tf_group"?"\u0110\xFAng / Sai nhi\u1EC1u \xFD":"Tr\u1EAFc nghi\u1EC7m",h=String(l.question||""),b=h?typeof e.formatExamQuestionHtml=="function"?e.formatExamQuestionHtml(h):g(e,h).replace(/\n/g,"<br>"):g(e,"(Ch\u01B0a nh\u1EADp n\u1ED9i dung c\xE2u h\u1ECFi)"),o=d==="fill"?`<div class="text-xs font-bold" style="color:var(--eadmin-ok-ink)">\u0110\xE1p \xE1n ch\u1EA5p nh\u1EADn: ${g(e,(l.acceptedAnswers||[]).join(" | ")||l.correct||"(Ch\u01B0a nh\u1EADp)")}</div>`:d==="tf_group"?`<div class="eadmin-tfg-list">
                ${(l.statements||[]).map(T=>{const v=T.correct==="TRUE",p=T.correct==="FALSE",k=v?'<span class="eadmin-tfg-pill is-true">\u0110\xFAng</span>':p?'<span class="eadmin-tfg-pill is-false">Sai</span>':'<span class="eadmin-tfg-pill is-missing">Ch\u01B0a ch\u1ECDn</span>';return`
                      <div class="eadmin-tfg-overview-row">
                        <span class="eadmin-tfg-key">${g(e,T.key||"a")})</span>
                        <span class="flex-1 text-sm font-semibold break-words">${g(e,T.text||"(Ch\u01B0a nh\u1EADp \xFD)")}</span>
                        ${k}
                      </div>
                    `}).join("")}
              </div>`:`<div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                ${(l.options||[]).map((T,v)=>{const p=V[v]||String(v+1),k=String(l.correct||"").toUpperCase()===p,w=Y(T,v);return`
                      <button
                        type="button"
                        data-eadmin-overview-pick="${u}"
                        data-letter="${p}"
                        class="eadmin-opt-card text-left cursor-pointer ${k?"is-correct":""}"
                      >
                        <span class="eadmin-opt-badge">${p}</span>
                        <span class="flex-1 text-sm font-semibold">${g(e,w||T)}</span>
                      </button>
                    `}).join("")}
              </div>`;return`
          ${r}
          <div class="eadmin-all-q-card">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="flex flex-wrap items-center gap-2">
                <span class="eadmin-qnum-pill">C\xE2u ${u+1}</span>
                <span class="eadmin-meta-pill">${c}</span>
                <span class="eadmin-meta-pill tabular-nums">${l.points??.25} \u0111i\u1EC3m</span>
                ${m?'<span class="eadmin-status-pill is-published">C\xF3 \u0111\xE1p \xE1n</span>':'<span class="eadmin-status-pill" style="background:var(--eadmin-warn-bg);color:var(--eadmin-warn-ink)">Thi\u1EBFu \u0111\xE1p \xE1n</span>'}
              </div>
              <button type="button" data-eadmin-edit-q="${u}" class="eadmin-btn-outline eadmin-btn-sm">S\u1EEDa chi ti\u1EBFt</button>
            </div>
            <div class="text-sm font-bold leading-relaxed break-words min-w-0">${b}</div>
            ${o}
          </div>
        `}).join("")}</div>`}function rt(e,t){const n=t.draft||W(),a=n.questions||[];a.length===0&&(a.push(he(0,10)),n.questions=a),(t.selectedQIdx<0||t.selectedQIdx>=a.length)&&(t.selectedQIdx=0);const i=Pe(n),s=i.missingNumbers.length,l=i.missingNumbers.length>8?`${i.missingNumbers.slice(0,8).join(", ")}, ...`:i.missingNumbers.join(", "),u=s>0?`
        <div class="eadmin-banner is-warn">
          <div class="eadmin-banner-main">
            <div class="eadmin-banner-icon" aria-hidden="true">${P.warn}</div>
            <div>
              <div class="eadmin-banner-title">
                \u0110\xE3 nh\u1EADn ${i.total} c\xE2u: ${i.mcqCount} tr\u1EAFc nghi\u1EC7m, ${i.fillCount} \u0111i\u1EC1n t\u1EEB${i.tfCount>0?`, ${i.tfCount} \u0111\xFAng/sai`:""}${i.tfGroupCount>0?`, ${i.tfGroupCount} \u0111\xFAng/sai nhi\u1EC1u \xFD`:""} \xB7 ${i.passageCount} \u0111o\u1EA1n v\u0103n
              </div>
              <div class="eadmin-banner-sub">
                C\xF2n <strong>${s} c\xE2u ch\u01B0a c\xF3 \u0111\xE1p \xE1n</strong> (c\xE2u ${l}). Ch\u1ECDn \u0111\xE1p \xE1n \u0111\xFAng ho\u1EB7c d\xE1n chu\u1ED7i \u0111\xE1p \xE1n \u1EDF khung b\xEAn tr\xE1i.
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
        ${u}
        ${ot(e,n)}
        <div class="eadmin-review-footer">
          <div class="eadmin-review-nav-pair">
            <button type="button" id="eadmin-btn-step2-back" class="eadmin-btn-outline">Quay l\u1EA1i</button>
          </div>
          <div class="eadmin-review-step-pair">
            <button type="button" id="eadmin-btn-step2-next" class="eadmin-btn-primary">Ti\u1EBFp t\u1EE5c: C\xE0i \u0111\u1EB7t \u0111\u1EC1 thi &gt;</button>
          </div>
        </div>
      `;const r=t.selectedQIdx,d=a[r],m=String(d.type||"mcq").toLowerCase(),c=d.passageId?(n.passages||[]).find(p=>p.id===d.passageId):null;let h="";if(c){const p=a.map((k,w)=>k.passageId===c.id?w+1:null).filter(Boolean);p.length===1?h=`C\xE2u ${p[0]}`:p.length>1&&(h=`C\xE2u ${p[0]} \u2013 ${p[p.length-1]}`)}const b=n.mode==="pdf_sheet"&&n.fileUrl?`
        <div class="eadmin-card space-y-2.5">
          <div class="flex items-center justify-between gap-2">
            <span class="eadmin-field-label">File \u0111\u1EC1 PDF / \u1EA2nh g\u1ED1c</span>
            <a href="${g(e,n.fileUrl)}" target="_blank" rel="noopener noreferrer" class="text-xs font-bold underline" style="color:var(--eadmin-primary)">M\u1EDF tab m\u1EDBi</a>
          </div>
          ${n.fileType==="IMAGE"?`<img src="${g(e,n.fileUrl)}" alt="\u0110\u1EC1 thi \u1EA3nh" class="max-h-72 w-auto rounded-xl border" style="border-color:var(--eadmin-border)" />`:`<iframe src="${g(e,n.fileUrl)}" title="Xem \u0111\u1EC1 PDF" class="w-full h-64 rounded-xl border" style="border-color:var(--eadmin-border)"></iframe>`}
        </div>
      `:"",o=c?`
        <div class="eadmin-passage-bar">
          <span class="eadmin-passage-badge">${g(e,c.title||"\u0110o\u1EA1n v\u0103n")}${h?` \xB7 ${h}`:""}</span>
          <span class="eadmin-passage-snippet">${g(e,String(c.content||"").slice(0,90))}${String(c.content||"").length>90?"\u2026":""}</span>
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
      `;let T="";if(m==="fill"){const p=(d.acceptedAnswers&&d.acceptedAnswers.length>0?d.acceptedAnswers:d.correct?[d.correct]:[]).join(" | ");T=`
        <div class="eadmin-fill-box">
          <label for="eadmin-fill-answers" class="eadmin-field-label">C\xE1c \u0111\xE1p \xE1n \u0111\xFAng \u0111\u01B0\u1EE3c ch\u1EA5p nh\u1EADn (c\xE1ch nhau b\u1EB1ng d\u1EA5u |)</label>
          <input
            id="eadmin-fill-answers"
            type="text"
            class="eadmin-input"
            placeholder="VD: goes | has gone"
            value="${g(e,p)}"
          />
          <p class="eadmin-field-hint">H\u1EC7 th\u1ED1ng t\u1EF1 r\xFAt g\u1ECDn kho\u1EA3ng tr\u1EAFng v\xE0 ch\u1EA5m kh\xF4ng ph\xE2n bi\u1EC7t ch\u1EEF hoa/th\u01B0\u1EDDng.</p>
        </div>
      `}else if(m==="tf_group"){const p=ne(d.statements);d.statements=p,T=`
        <div class="eadmin-tfg-list">
          ${p.map((k,w)=>{const S=k.correct==="TRUE",I=k.correct==="FALSE";return`
                <div class="eadmin-tfg-row ${S?"is-true":I?"is-false":""}">
                  <span class="eadmin-tfg-key">${g(e,k.key)})</span>
                  <input
                    type="text"
                    class="eadmin-opt-input"
                    data-eadmin-tfg-text="${w}"
                    placeholder="N\u1ED9i dung \xFD ${g(e,k.key)}..."
                    value="${g(e,k.text||"")}"
                  />
                  <div class="eadmin-tfg-toggle" role="group" aria-label="\u0110\xE1p \xE1n \xFD ${g(e,k.key)}">
                    <button
                      type="button"
                      class="eadmin-tfg-btn ${S?"is-true":""}"
                      data-eadmin-tfg-set="${w}"
                      data-eadmin-tfg-val="TRUE"
                    >\u0110\xFAng</button>
                    <button
                      type="button"
                      class="eadmin-tfg-btn ${I?"is-false":""}"
                      data-eadmin-tfg-set="${w}"
                      data-eadmin-tfg-val="FALSE"
                    >Sai</button>
                  </div>
                  ${p.length>2?`<button type="button" class="eadmin-icon-btn" data-eadmin-tfg-del="${w}" title="X\xF3a \xFD ${g(e,k.key)}" aria-label="X\xF3a \xFD ${g(e,k.key)}">\xD7</button>`:""}
                </div>
              `}).join("")}
        </div>
        <p class="eadmin-field-hint mt-2">Thang \u0111i\u1EC3m chu\u1EA9n B\u1ED9 GD&amp;\u0110T (c\xE2u 4 \xFD): \u0111\xFAng 1 \xFD = 10%, 2 \xFD = 25%, 3 \xFD = 50%, 4 \xFD = 100% \u0111i\u1EC3m c\xE2u.</p>
      `}else if(m==="tf")T=`
        <div class="eadmin-opt-list">
          ${[{letter:"A",label:Y(d.options?.[0]||"\u0110\xFAng",0)||"\u0110\xFAng"},{letter:"B",label:Y(d.options?.[1]||"Sai",1)||"Sai"}].map(k=>{const w=String(d.correct||"").toUpperCase()===k.letter;return`
                <div class="eadmin-opt-card ${w?"is-correct":""}" data-eadmin-set-correct="${k.letter}">
                  <button type="button" class="eadmin-opt-badge" data-eadmin-set-correct="${k.letter}" aria-label="Ch\u1ECDn ${k.letter} \u0111\xFAng">
                    ${k.letter}
                  </button>
                  <input
                    type="text"
                    class="eadmin-opt-input"
                    data-eadmin-opt-idx="${k.letter==="A"?0:1}"
                    value="${g(e,k.label)}"
                  />
                  ${w?'<span class="eadmin-opt-correct-pill">\u0110\xE1p \xE1n \u0111\xFAng</span>':`<button type="button" class="w-5 h-5 rounded-full border-2 shrink-0 cursor-pointer" style="border-color:var(--eadmin-border-strong)" data-eadmin-set-correct="${k.letter}" aria-label="\u0110\u1EB7t ${k.letter} l\xE0 \u0111\xE1p \xE1n \u0111\xFAng"></button>`}
                </div>
              `}).join("")}
        </div>
      `;else{const p=Array.isArray(d.options)&&d.options.length?d.options:["A. ","B. ","C. ","D. "];T=`
        <div class="eadmin-opt-list">
          ${p.map((k,w)=>{const S=V[w]||String(w+1),I=String(d.correct||"").toUpperCase()===S,B=Y(k,w);return`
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
                    data-eadmin-opt-idx="${w}"
                    placeholder="N\u1ED9i dung ph\u01B0\u01A1ng \xE1n ${S}..."
                    value="${g(e,B)}"
                  />
                  ${I?'<span class="eadmin-opt-correct-pill">\u0110\xE1p \xE1n \u0111\xFAng</span>':`<button type="button" class="w-5 h-5 rounded-full border-2 shrink-0 cursor-pointer" style="border-color:var(--eadmin-border-strong)" data-eadmin-set-correct="${S}" aria-label="\u0110\u1EB7t ${S} l\xE0 \u0111\xE1p \xE1n \u0111\xFAng"></button>`}
                  ${p.length>2?`<button type="button" class="eadmin-icon-btn" data-eadmin-del-opt="${w}" title="X\xF3a ph\u01B0\u01A1ng \xE1n ${S}" aria-label="X\xF3a ph\u01B0\u01A1ng \xE1n ${S}">\xD7</button>`:""}
                </div>
              `}).join("")}
        </div>
      `}const v=d.imageUrl||d.audioUrl?`
        <div class="eadmin-media-preview">
          ${d.imageUrl?`
            <div class="flex items-center gap-2">
              <img src="${g(e,d.imageUrl)}" alt="\u1EA2nh minh h\u1ECDa c\xE2u ${r+1}" class="max-h-24 w-auto rounded-lg border" style="border-color:var(--eadmin-border)" />
              <button type="button" id="eadmin-btn-clear-q-img" class="eadmin-icon-btn is-danger" title="X\xF3a \u1EA3nh" aria-label="X\xF3a \u1EA3nh">\xD7</button>
            </div>
          `:""}
          ${d.audioUrl?`
            <div class="flex items-center gap-2 flex-1 min-w-[200px]">
              <audio controls src="${g(e,d.audioUrl)}" class="w-full h-9"></audio>
              <button type="button" id="eadmin-btn-clear-q-audio" class="eadmin-icon-btn is-danger" title="X\xF3a audio" aria-label="X\xF3a audio">\xD7</button>
            </div>
          `:""}
        </div>
      `:"";return`
      ${u}
      <div class="eadmin-review-grid">
        <aside class="eadmin-review-side">
          <div class="eadmin-card">
            <div class="eadmin-qmap-head">
              <span class="eadmin-card-title text-sm">Danh s\xE1ch c\xE2u</span>
              <span class="text-xs font-bold tabular-nums" style="color:var(--eadmin-muted)">${i.answeredCount}/${i.total} c\xF3 \u0111\xE1p \xE1n</span>
            </div>
            <div class="eadmin-qgrid">
              ${a.map((p,k)=>{const w=me(p),S=k===r;return`
                    <button
                      type="button"
                      data-eadmin-pick-q="${k}"
                      class="eadmin-qdot ${w?"is-answered":"is-missing"} ${S?"is-active":""}"
                      aria-label="C\xE2u ${k+1}"
                      aria-current="${S?"true":"false"}"
                    >${k+1}</button>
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
            >${g(e,t._quickKeyDraft||"")}</textarea>
            <button type="button" id="eadmin-btn-apply-quick-key" class="eadmin-btn-primary eadmin-btn-block">
              \xC1p d\u1EE5ng \u0111\xE1p \xE1n
            </button>
          </div>
        </aside>

        <div class="eadmin-review-main">
          ${b}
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
                  <input id="eadmin-q-points" type="number" step="0.05" min="0" max="10" value="${g(e,String(d.points??.25))}" class="eadmin-input tabular-nums" />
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
              rows="${String(d.question||"").includes(`
`)?6:3}"
              placeholder="Nh\u1EADp n\u1ED9i dung c\xE2u h\u1ECFi..."
            >${g(e,d.question||"")}</textarea>

            ${v}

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
              ${m==="mcq"&&(d.options||[]).length<6?'<button type="button" id="eadmin-btn-add-opt" class="eadmin-media-pill">+ Th\xEAm ph\u01B0\u01A1ng \xE1n</button>':""}
              ${m==="fill"||Re(d.question)?'<button type="button" id="eadmin-btn-split-stuck-opts" class="eadmin-media-pill">T\xE1ch ph\u01B0\u01A1ng \xE1n A/B/C/D trong c\xE2u</button>':""}
              ${m==="fill"?'<button type="button" id="eadmin-btn-insert-blank" class="eadmin-media-pill">+ Ch\xE8n ch\u1ED7 tr\u1ED1ng (______ )</button>':""}
              ${m==="mcq"?'<button type="button" id="eadmin-btn-format-ordering" class="eadmin-media-pill">\u0110\u1ECBnh d\u1EA1ng c\xE2u S\u1EAFp x\u1EBFp (a-f)</button>':""}
              ${m==="tf"?'<button type="button" id="eadmin-btn-toggle-tf-lang" class="eadmin-media-pill">\u0110\u1ED5i nh\xE3n: True/False \u21C4 \u0110\xFAng/Sai</button>':""}
              ${m==="tf_group"&&(d.statements||[]).length<6?`<button type="button" id="eadmin-btn-add-tfg" class="eadmin-media-pill">+ Th\xEAm \xFD (${re[(d.statements||[]).length]||"e"})</button>`:""}
              ${m==="tf_group"||N.MS_MAI_PARSER?.extractTfGroupFromLines?.(String(d.question||"").split(`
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
              >${g(e,d.explanation||"")}</textarea>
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
    `}function lt(e,t){const n=t.draft||W(),a=t.settingsGroup||"general",i=e.appState?.data||{},s=ce(i),l=Ve(i),u=Array.isArray(i.students)?i.students:[],r=$e(e,t),d=r?Ae(e,r.id):0,m=ue(e,n),c={immediate:"Xem \u0111i\u1EC3m khi l\xE0m xong",after_close:"Hi\u1EC7n \u0111i\u1EC3m sau khi \u0111\xF3ng \u0111\u1EC1",never:"\u1EA8n \u0111i\u1EC3m s\u1ED1"},h=[{key:"general",num:1,title:"Th\xF4ng tin chung",sub:n.title?"T\xEAn \u0111\u1EC1, kh\u1ED1i, m\xF4n h\u1ECDc":"Ch\u01B0a nh\u1EADp t\xEAn \u0111\u1EC1",done:!!String(n.title||"").trim()&&a!=="general"},{key:"timing",num:2,title:"Th\u1EDDi gian & \u0111\u1ED1i t\u01B0\u1EE3ng",sub:`${n.durationMinutes>0?`${n.durationMinutes} ph\xFAt`:"Kh\xF4ng gi\u1EDBi h\u1EA1n"} \xB7 ${m}`,done:a!=="timing"&&["security","results","other"].includes(a)},{key:"security",num:3,title:"B\u1EA3o m\u1EADt",sub:`${n.maxAttempts>0?`${n.maxAttempts} l\u01B0\u1EE3t`:"Kh\xF4ng gi\u1EDBi h\u1EA1n"} \xB7 ${n.password?"C\xF3 m\u1EADt kh\u1EA9u":"Kh\xF4ng m\u1EADt kh\u1EA9u"}`,done:["results","other"].includes(a)},{key:"results",num:4,title:"K\u1EBFt qu\u1EA3 & \u0111\xE1p \xE1n",sub:c[n.revealScoreMode]||"Xem \u0111i\u1EC3m khi l\xE0m xong",done:a==="other"},{key:"other",num:5,title:"Kh\xE1c",sub:`B\u1EA3ng x\u1EBFp h\u1EA1ng: ${n.showLeaderboard!==!1?"Hi\u1EC7n":"\u1EA8n"}`,done:!1}];let b="";if(a==="general")b=`
        <div class="eadmin-settings-card">
          <div>
            <div class="eadmin-card-title">Th\xF4ng tin chung</div>
            <div class="eadmin-card-sub">T\xEAn \u0111\u1EC1 thi, kh\u1ED1i l\u1EDBp, m\xF4n h\u1ECDc v\xE0 file nghe \u0111\xEDnh k\xE8m n\u1EBFu c\xF3.</div>
          </div>

          <div class="eadmin-field">
            <label for="eadmin-s-title" class="eadmin-field-label">T\xEAn \u0111\u1EC1 thi</label>
            <input id="eadmin-s-title" type="text" class="eadmin-input" placeholder="VD: E12 UNIT 1 EXERCISE" value="${g(e,n.title||"")}" />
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
              <input id="eadmin-s-subject" type="text" class="eadmin-input" value="${g(e,n.subject||"Ti\u1EBFng Anh")}" />
            </div>
          </div>

          <div class="eadmin-field">
            <label for="eadmin-s-desc" class="eadmin-field-label">M\xF4 t\u1EA3 / D\u1EB7n d\xF2 h\u1ECDc sinh</label>
            <textarea id="eadmin-s-desc" class="eadmin-textarea" rows="3" placeholder="H\u01B0\u1EDBng d\u1EABn l\xE0m b\xE0i ho\u1EB7c l\u01B0u \xFD tr\u01B0\u1EDBc khi thi...">${g(e,n.description||"")}</textarea>
          </div>

          <div class="eadmin-field">
            <label for="eadmin-s-audio-url" class="eadmin-field-label">File nghe Listening to\xE0n \u0111\u1EC1 (kh\xF4ng b\u1EAFt bu\u1ED9c)</label>
            <div class="flex flex-wrap items-center gap-2">
              <input id="eadmin-s-audio-url" type="text" class="eadmin-input flex-1 min-w-[200px]" placeholder="D\xE1n URL audio ho\u1EB7c t\u1EA3i file t\u1EEB m\xE1y..." value="${g(e,n.audioUrl||"")}" />
              <input id="eadmin-exam-audio-input" type="file" accept=".mp3,.wav,.ogg,.m4a,.aac" class="hidden" />
              <button type="button" id="eadmin-btn-exam-audio" class="eadmin-btn-outline">T\u1EA3i file nghe</button>
              ${n.audioUrl?'<button type="button" id="eadmin-btn-clear-exam-audio" class="eadmin-btn-outline">X\xF3a</button>':""}
            </div>
            ${n.audioUrl?`<audio controls src="${g(e,n.audioUrl)}" class="w-full mt-2"></audio>`:""}
          </div>
        </div>
      `;else if(a==="timing"){const o=Array.isArray(n.targetClasses)?n.targetClasses:[],T=Array.isArray(n.allowedStudentCodes)?n.allowedStudentCodes:[],v=o.reduce((k,w)=>k+(l[w.toUpperCase()]||0),0);let p="";if(n.accessMode==="class")p=`
          <div class="eadmin-class-chips mt-2">
            ${s.length===0?'<p class="eadmin-field-hint">Ch\u01B0a c\xF3 l\u1EDBp h\u1ECDc n\xE0o trong danh s\xE1ch l\u1EDBp.</p>':s.map(k=>{const w=o.some(I=>I.toUpperCase()===k.toUpperCase()),S=l[k.toUpperCase()]||0;return`
                        <button
                          type="button"
                          data-eadmin-pick-class="${g(e,k)}"
                          class="eadmin-class-chip ${w?"is-selected":""}"
                          aria-pressed="${w?"true":"false"}"
                        >
                          <span>${g(e,k)} \xB7 ${S} ${w?"h\u1ECDc sinh \u2713":""}</span>
                        </button>
                      `}).join("")}
          </div>
          <div class="eadmin-callout-warn mt-2">
            ${o.length>0?`${v} h\u1ECDc sinh l\u1EDBp ${g(e,o.join(", "))} s\u1EBD th\u1EA5y \u0111\u1EC1 n\xE0y trong m\u1EE5c \u0110\u1EC1 thi c\u1EE7a m\xECnh.`:"H\xE3y ch\u1ECDn \xEDt nh\u1EA5t 1 l\u1EDBp \u1EDF tr\xEAn \u0111\u1EC3 giao \u0111\u1EC1."}
          </div>
        `;else if(n.accessMode==="students"){const k=String(t._stuPickSearch||"").trim().toLowerCase(),w=u.filter(S=>k?`${S.name||""} ${S.code||""} ${S.className||""}`.toLowerCase().includes(k):!0);p=`
          <div class="space-y-2 mt-2 eadmin-stu-picker-wrap">
            <input
              id="eadmin-stu-pick-search"
              type="search"
              class="eadmin-input"
              placeholder="T\xECm t\xEAn ho\u1EB7c m\xE3 h\u1ECDc sinh..."
              value="${g(e,t._stuPickSearch||"")}"
            />
            <div class="eadmin-student-picker">
              ${w.length===0?'<p class="eadmin-field-hint">Kh\xF4ng c\xF3 h\u1ECDc sinh n\xE0o kh\u1EDBp t\u1EEB kh\xF3a.</p>':w.slice(0,60).map(S=>{const I=T.some(B=>B.toUpperCase()===String(S.code||"").toUpperCase());return`
                          <label class="eadmin-student-check-row">
                            <span class="flex items-center gap-2.5 min-w-0">
                              <input type="checkbox" data-eadmin-pick-stu="${g(e,S.code)}" ${I?"checked":""} />
                              <span class="truncate"><strong>${g(e,S.name)}</strong> \xB7 ${g(e,S.code)}</span>
                            </span>
                            <span class="text-xs shrink-0" style="color:var(--eadmin-muted)">${g(e,S.className||"")}</span>
                          </label>
                        `}).join("")}
            </div>
            <div class="eadmin-callout-warn">
              \u0110\xE3 ch\u1ECDn <strong>${T.length} h\u1ECDc sinh</strong> \u0111\u01B0\u1EE3c ph\xE9p l\xE0m \u0111\u1EC1 thi n\xE0y.
            </div>
          </div>
        `}b=`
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
                min="${d>0&&r?.durationMinutes>0?r.durationMinutes:0}"
                max="300"
                value="${g(e,String(n.durationMinutes??45))}"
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
                <input id="eadmin-s-open-at" type="datetime-local" class="eadmin-input" value="${g(e,n.openAt||"")}" />
              </div>
              <div class="eadmin-field">
                <label for="eadmin-s-close-at" class="eadmin-field-hint">\u0110\u1EBFn</label>
                <input id="eadmin-s-close-at" type="datetime-local" class="eadmin-input" value="${g(e,n.closeAt||"")}" />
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
            ${p}
          </div>

          ${Z("eadmin-sw-lab-logout","Thi t\u1EA1i ph\xF2ng m\xE1y","T\u1EF1 \u0111\u1ED9ng \u0111\u0103ng xu\u1EA5t t\xE0i kho\u1EA3n sau khi h\u1ECDc sinh n\u1ED9p b\xE0i \u0111\u1EC3 d\xF9ng chung m\xE1y",!!n.computerLabAutoLogout)}

          <div class="${d>0?"eadmin-callout-warn":"eadmin-note-box"}">
            ${d>0?`\u0110\u1EC1 thi \u0111\xE3 c\xF3 ${d} b\xE0i l\xE0m. Ch\u1EC9 \u0111\u01B0\u1EE3c k\xE9o d\xE0i th\xEAm th\u1EDDi gian, kh\xF4ng \u0111\u01B0\u1EE3c r\xFAt ng\u1EAFn \u0111\u1EC3 tr\xE1nh m\u1EA5t b\xE0i l\xE0m.`:"Khi \u0111\xE3 c\xF3 h\u1ECDc sinh l\xE0m b\xE0i, ch\u1EC9 \u0111\u01B0\u1EE3c k\xE9o d\xE0i th\xEAm th\u1EDDi gian, kh\xF4ng \u0111\u01B0\u1EE3c r\xFAt ng\u1EAFn \u0111\u1EC3 tr\xE1nh m\u1EA5t b\xE0i l\xE0m."}
          </div>
        </div>
      `}else if(a==="security"){const o=n.proctorMode==="fullscreen";b=`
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
                  value="${g(e,String(n.maxAttempts??0))}"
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
                value="${g(e,n.password||"")}"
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
      `}else a==="results"?b=`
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
      `:b=`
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
          ${h.map(o=>`
            <button
              type="button"
              data-eadmin-sgroup="${o.key}"
              class="eadmin-snav-item ${a===o.key?"is-active":o.done?"is-done":""}"
            >
              <span class="eadmin-snav-num" aria-hidden="true">${o.done?P.check:o.num}</span>
              <span class="eadmin-snav-body">
                <span class="eadmin-snav-title block">${o.title}</span>
                <span class="eadmin-snav-sub block">${g(e,o.sub)}</span>
              </span>
              ${a===o.key?`<span class="eadmin-snav-chev" aria-hidden="true">${P.chevronRight}</span>`:""}
            </button>
          `).join("")}
        </aside>

        <div class="eadmin-settings-col">
          ${b}
        </div>
      </div>

      <div class="eadmin-settings-footer">
        <button type="button" id="eadmin-btn-step3-back" class="eadmin-btn-outline md:mr-auto">&lt; Quay l\u1EA1i</button>
        <button type="button" id="eadmin-btn-save-draft" class="eadmin-btn-butter">L\u01B0u nh\xE1p</button>
        <button type="button" id="eadmin-btn-step3-next" class="eadmin-btn-primary">Ti\u1EBFp t\u1EE5c &gt;</button>
      </div>
    `}function dt(e,t){const n=t.draft||W(),a=Se(n.id),i=N.MS_MAI_EXAM_IO&&typeof N.MS_MAI_EXAM_IO.renderQrCodeSvg=="function"?N.MS_MAI_EXAM_IO.renderQrCodeSvg(a,164):"<div>QR</div>",s=ue(e,n),l=s==="T\u1EA5t c\u1EA3 l\u1EDBp"?"G\u1EEDi th\xF4ng b\xE1o cho h\u1ECDc sinh":`G\u1EEDi th\xF4ng b\xE1o cho ${s}`,u=Array.isArray(e.appState?.data?.courses)?e.appState.data.courses:[],r=[];u.forEach(c=>{const h=Array.isArray(c.units)?c.units:[];h.length>0?h.forEach(b=>{r.push({value:`${c.id}:::${b.id}`,label:`${c.title||"Kh\xF3a h\u1ECDc"} \xB7 ${b.title||"Unit"}`})}):r.push({value:`${c.id}:::__new_unit__`,label:`${c.title||"Kh\xF3a h\u1ECDc"} \xB7 UNIT 1`})});const d=t._selectedCourseUnit&&r.some(c=>c.value===t._selectedCourseUnit)?t._selectedCourseUnit:r[0]?.value||"",m=z(n)==="published"?"\u0110\xE3 s\u1EB5n s\xE0ng \u0111\u1EC1 thi":"\u0110\xE3 t\u1EA1o \u0111\u1EC1 thi";return`
      <div class="eadmin-done-banner">
        <div class="eadmin-done-left">
          <div class="eadmin-done-check" aria-hidden="true">${P.check}</div>
          <div>
            <div class="eadmin-done-title">${m} "${g(e,n.title||"\u0110\u1EC1 thi m\u1EDBi")}"</div>
            <div class="eadmin-done-pills">
              <span class="eadmin-done-pill tabular-nums">${(n.questions||[]).length} c\xE2u</span>
              <span class="eadmin-done-pill tabular-nums">${n.durationMinutes>0?`${n.durationMinutes} ph\xFAt`:"Kh\xF4ng gi\u1EDBi h\u1EA1n"}</span>
              <span class="eadmin-done-pill">${g(e,s)}</span>
              ${n.maxAttempts>0?`<span class="eadmin-done-pill tabular-nums">T\u1ED1i \u0111a ${n.maxAttempts} l\u01B0\u1EE3t</span>`:""}
              ${n.closeAt?`<span class="eadmin-done-pill tabular-nums">H\u1EA1n ${g(e,xe(n.closeAt))}</span>`:""}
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
                  value="${g(e,a)}"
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
              <span>${t._isReminding?"\u0110ang g\u1EEDi...":g(e,l)}</span>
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
                  ${r.map(c=>`
                    <option value="${g(e,c.value)}" ${d===c.value?"selected":""}>${g(e,c.label)}</option>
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
    `}function ct(e,t){t.draft||(t.draft=W());const n=Math.max(1,Math.min(4,Number(t.step||1))),s={1:{title:!!t.editingExamId?"Ch\u1EC9nh s\u1EEDa \u0111\u1EC1 thi":"T\u1EA1o \u0111\u1EC1 thi m\u1EDBi",sub:"Ch\u1ECDn c\xE1ch t\u1EA3i l\xEAn. H\u1EC7 th\u1ED1ng s\u1EBD t\u1EF1 t\xE1ch c\xE2u h\u1ECFi \u0111\u1EC3 b\u1EA1n ki\u1EC3m tra."},2:{title:"Ki\u1EC3m tra & nh\u1EADp \u0111\xE1p \xE1n",sub:`\u0110\u1EC1: ${t.draft._sourceFileName||t.draft.title||"\u0110\u1EC1 thi m\u1EDBi"}`},3:{title:"C\xE0i \u0111\u1EB7t \u0111\u1EC1 thi",sub:"Chia th\xE0nh t\u1EEBng nh\xF3m nh\u1ECF. B\u1EA5m v\xE0o nh\xF3m b\xEAn tr\xE1i \u0111\u1EC3 ch\u1EC9nh."},4:{title:"Ho\xE0n t\u1EA5t & giao b\xE0i",sub:"\u0110\u1EC1 \u0111\xE3 s\u1EB5n s\xE0ng. G\u1EEDi link cho h\u1ECDc sinh ho\u1EB7c th\xEAm v\xE0o kh\xF3a h\u1ECDc."}}[n];let l="";return n===1?l=st(e,t):n===2?l=rt(e,t):n===3?l=lt(e,t):l=dt(e,t),`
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
            <p class="eadmin-subtitle mob-hide">${g(e,s.sub)}</p>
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

        ${it(t)}
        ${l}
      </div>
    `}function ut(e){const t=qe(e);return t.view==="wizard"?ct(e,t):at(e,t)}function mt(e,t){const n=Array.isArray(e.appState?.data?.exams)?e.appState.data.exams:[],a=[];if(n.forEach(v=>{(v.questions||[]).forEach((p,k)=>{a.push({uid:`${v.id}:::${k}`,examId:v.id,examTitle:v.title||"\u0110\u1EC1 thi",qNum:k+1,question:p})})}),a.length===0){e.showToast("Ng\xE2n h\xE0ng \u0111\u1EC1 hi\u1EC7n ch\u01B0a c\xF3 c\xE2u h\u1ECFi n\xE0o t\u1EEB c\xE1c \u0111\u1EC1 tr\u01B0\u1EDBc.","info");return}let i="",s="ALL";const l=new Set,u=()=>{const v=i.trim().toLowerCase(),p=a.filter(k=>!(s!=="ALL"&&k.examId!==s||v&&!`${k.question.question||""} ${k.examTitle}`.toLowerCase().includes(v)));return p.length===0?'<p class="eadmin-field-hint">Kh\xF4ng c\xF3 c\xE2u h\u1ECFi n\xE0o kh\u1EDBp \u0111i\u1EC1u ki\u1EC7n l\u1ECDc.</p>':p.map(k=>{const w=l.has(k.uid);return`
            <label class="eadmin-bank-item">
              <input type="checkbox" data-qbank-uid="${g(e,k.uid)}" ${w?"checked":""} class="mt-1 shrink-0" />
              <div class="min-w-0 flex-1">
                <div class="text-xs font-bold" style="color:var(--eadmin-muted)">${g(e,k.examTitle)} \xB7 C\xE2u ${k.qNum}</div>
                <div class="text-sm font-semibold break-words">${g(e,k.question.question||"(Kh\xF4ng c\xF3 n\u1ED9i dung)")}</div>
              </div>
            </label>
          `}).join("")};e.openModal("Ng\xE2n h\xE0ng c\xE2u h\u1ECFi",`
        <div class="eadmin-shell eadmin-modal-scope">
          <div class="eadmin-field-grid">
            <input id="eadmin-qbank-search" type="search" class="eadmin-input" placeholder="T\xECm theo n\u1ED9i dung c\xE2u h\u1ECFi..." />
            <select id="eadmin-qbank-exam-filter" class="eadmin-select">
              <option value="ALL">T\u1EA5t c\u1EA3 \u0111\u1EC1 (${a.length} c\xE2u)</option>
              ${n.filter(v=>(v.questions||[]).length>0).map(v=>`<option value="${g(e,v.id)}">${g(e,v.title)} (${v.questions.length})</option>`).join("")}
            </select>
          </div>
          <div id="eadmin-qbank-list" class="eadmin-bank-list">${u()}</div>
          <div class="flex flex-wrap items-center justify-end gap-2.5 pt-2">
            <button type="button" id="eadmin-qbank-cancel" class="eadmin-btn-outline">H\u1EE7y</button>
            <button type="button" id="eadmin-qbank-import" class="eadmin-btn-primary">Th\xEAm 0 c\xE2u v\xE0o \u0111\u1EC1</button>
          </div>
        </div>
      `,"max-w-2xl");const r=document.getElementById("eadmin-qbank-list"),d=document.getElementById("eadmin-qbank-import"),m=document.getElementById("eadmin-qbank-search"),c=document.getElementById("eadmin-qbank-exam-filter"),h=document.getElementById("eadmin-qbank-cancel"),b=()=>{d&&(d.textContent=`Th\xEAm ${l.size} c\xE2u v\xE0o \u0111\u1EC1`)},o=()=>{r&&r.querySelectorAll("[data-qbank-uid]").forEach(v=>{v.onchange=()=>{const p=v.getAttribute("data-qbank-uid");v.checked?l.add(p):l.delete(p),b()}})},T=()=>{r&&(r.innerHTML=u(),o())};o(),m&&(m.oninput=v=>{i=v.target.value,T()}),c&&(c.onchange=v=>{s=v.target.value,T()}),h&&(h.onclick=()=>e.closeModal()),d&&(d.onclick=()=>{if(l.size===0){e.showToast("H\xE3y ch\u1ECDn \xEDt nh\u1EA5t 1 c\xE2u h\u1ECFi \u0111\u1EC3 th\xEAm v\xE0o \u0111\u1EC1.","warning");return}t.draft||(t.draft=W());const v=t.draft.questions.length;a.forEach(p=>{if(!l.has(p.uid))return;const k=le(JSON.parse(JSON.stringify(p.question)),t.draft.questions.length,p.question?.points??.25);k.passageId="",t.draft.questions.push(k)}),t.step=2,t.selectedQIdx=v,t.showAllOverview=!1,e.closeModal(),e.render(),e.showToast(`\u0110\xE3 th\xEAm ${l.size} c\xE2u h\u1ECFi t\u1EEB ng\xE2n h\xE0ng \u0111\u1EC1.`,"success")})}function Ie(e,t,n){const a=t.draft;if(!a)return;Array.isArray(a.passages)||(a.passages=[]);const i=a.questions||[],s=t.selectedQIdx+1,l=n?i.map((f,y)=>f.passageId===n.id?y+1:null).filter(Boolean):[s],u=l.length?l[0]:s,r=l.length?l[l.length-1]:s,d=n?[]:a.passages;e.openModal(n?"Ch\u1EC9nh s\u1EEDa \u0111o\u1EA1n v\u0103n":"Nh\u1EADn di\u1EC7n & g\u1EAFn \u0111o\u1EA1n v\u0103n",`
        <div class="eadmin-shell eadmin-modal-scope">
          ${!n&&d.length>0?`
            <div class="eadmin-field">
              <label for="eadmin-passage-pick" class="eadmin-field-label">Ch\u1ECDn \u0111o\u1EA1n v\u0103n c\xF3 s\u1EB5n ho\u1EB7c t\u1EA1o m\u1EDBi</label>
              <select id="eadmin-passage-pick" class="eadmin-select">
                <option value="__new__">+ T\u1EA1o \u0111o\u1EA1n v\u0103n m\u1EDBi</option>
                ${d.map(f=>`<option value="${g(e,f.id)}">${g(e,f.title||f.id)}</option>`).join("")}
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
            <input id="eadmin-passage-title" type="text" class="eadmin-input" value="${g(e,n?n.title:`\u0110o\u1EA1n v\u0103n ${a.passages.length+1}`)}" />
          </div>
          <div class="eadmin-field">
            <label for="eadmin-passage-content" class="eadmin-field-label">N\u1ED9i dung \u0111o\u1EA1n v\u0103n</label>
            <textarea id="eadmin-passage-content" class="eadmin-textarea" rows="6" placeholder="Nh\u1EADp ho\u1EB7c d\xE1n \u0111o\u1EA1n v\u0103n \u0111\u1ECDc hi\u1EC3u / \u0111i\u1EC1n t\u1EEB...">${g(e,n?n.content:"")}</textarea>
          </div>
          <div class="eadmin-field-grid">
            <div class="eadmin-field">
              <label for="eadmin-passage-from" class="eadmin-field-label">\xC1p d\u1EE5ng t\u1EEB c\xE2u</label>
              <input id="eadmin-passage-from" type="number" min="1" max="${Math.max(1,i.length)}" value="${u}" class="eadmin-input tabular-nums" />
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
      `,"max-w-xl");const m=document.getElementById("eadmin-passage-pick"),c=document.getElementById("eadmin-passage-title"),h=document.getElementById("eadmin-passage-content"),b=document.getElementById("eadmin-passage-from"),o=document.getElementById("eadmin-passage-to"),T=document.getElementById("eadmin-passage-save"),v=document.getElementById("eadmin-passage-cancel"),p=document.getElementById("eadmin-passage-unlink"),k=document.getElementById("eadmin-passage-quick-details"),w=document.getElementById("eadmin-passage-quick-text"),S=document.getElementById("eadmin-passage-quick-preview"),I=document.getElementById("eadmin-passage-quick-mode"),B=document.getElementById("eadmin-passage-quick-apply"),U=document.getElementById("eadmin-passage-auto-detect"),$=(f,y,A,x)=>{let q=x;if(q){const L=a.passages.find(_=>_.id===q);L&&(L.title=f.title,L.content=f.content)}else q=`p-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,5)}`,a.passages.push({id:q,title:f.title,content:f.content,audioUrl:"",imageUrl:""});for(let L=0;L<a.questions.length;L+=1){const _=L+1;_>=y&&_<=A?a.questions[L].passageId=q:n&&a.questions[L].passageId===q&&(a.questions[L].passageId="")}return q},D=f=>{const y=String(f||"").trim();if(!y)return null;const A=N.MS_MAI_PARSER,x=A&&typeof A.parseExamDocument=="function"?A.parseExamDocument(y,{autoDetectAnswers:t.autoDetectAnswers!==!1,autoDetectPassages:!0,totalScore:10}):null,q=Array.isArray(x?.passages)?x.passages:[],L=Array.isArray(x?.questions)?x.questions:[],_=Fe(y),H=q[0]?.content||_.content,K=be(y,s,Math.max(i.length,L.length||i.length))||be(H,s,Math.max(i.length,L.length||i.length)),R=q[0]?.title||(_.title?`\u0110o\u1EA1n v\u0103n ${a.passages.length+1}: ${_.title}`:`\u0110o\u1EA1n v\u0103n ${a.passages.length+1}`);return{parsedPassages:q,parsedQuestions:L,passageTitle:R,passageContent:H,range:K}};w&&S&&(w.oninput=()=>{const f=D(w.value);if(!f||!f.passageContent){S.textContent="";return}const y=[`Nh\u1EADn di\u1EC7n \u0111\u01B0\u1EE3c ${Math.max(1,f.parsedPassages.length)} \u0111o\u1EA1n v\u0103n`];f.range&&y.push(`ph\u1EA1m vi C\xE2u ${f.range.start}\u2013${f.range.end}`),f.parsedQuestions.length>0&&y.push(`${f.parsedQuestions.length} c\xE2u h\u1ECFi k\xE8m theo`),S.textContent=y.join(" \xB7 ")}),U&&(U.onclick=()=>{const f=N.MS_MAI_PARSER;if(t.ocrRawText&&t.ocrRawText.trim()&&f&&typeof f.parseExamDocument=="function"){const q=f.parseExamDocument(t.ocrRawText,{autoDetectAnswers:t.autoDetectAnswers!==!1,autoDetectPassages:!0,totalScore:10}),L=Array.isArray(q?.passages)?q.passages:[];if(L.length>0){const _=Array.isArray(q.questions)?q.questions:[],H=_[t.selectedQIdx];let K=H?.passageId&&L.find(R=>R.id===H.passageId)||L.find(R=>!a.passages.some(G=>String(G.content||"").slice(0,60)===String(R.content||"").slice(0,60)))||L[0];if(K){const R=_.map((F,ae)=>F.passageId===K.id?ae:-1).filter(F=>F>=0);let G=s,X=s;if(R.length>0&&_.length===i.length)G=R[0]+1,X=R[R.length-1]+1,R.forEach(F=>{(!i[F].question.trim()||i[F].question.length>_[F].question.length+80)&&(i[F].question=_[F].question)});else{const F=be(`${K.title||""}
${K.content||""}`,s,i.length);F?(G=F.start,X=F.end):R.length>1&&(G=s,X=Math.min(i.length,s+R.length-1))}$({title:K.title||`\u0110o\u1EA1n v\u0103n ${a.passages.length+1}`,content:K.content||""},G,X,n?.id||null),t.selectedQIdx=Math.max(0,G-1),e.closeModal(),e.render(),e.showToast(`\u0110\xE3 t\u1EF1 nh\u1EADn \u0111o\u1EA1n v\u0103n v\xE0 li\xEAn k\u1EBFt C\xE2u ${G}\u2013${X}!`,"success");return}}}const y=[t.selectedQIdx,...i.map((q,L)=>L).filter(q=>q!==t.selectedQIdx)];for(const q of y){const L=i[q];if(!L||L.passageId)continue;const _=String(L.question||"").trim();if(!(/(?:Read\s+the\s+following|Đọc\s+(?:đoạn\s+văn|bài\s+đọc)|PASSAGE\s*\d+)/i.test(_)||(_.match(/\(\d{1,2}\)\s*(?:_{2,}|\.{4,}|…{2,})/g)||[]).length>=2||_.includes(`
`)&&_.length>220))continue;const K=Fe(_);let R=K.content||_,G="";const X=R.split(`
`);if(X.length>=2&&!(_.match(/\(\d{1,2}\)\s*(?:_{2,}|\.{4,}|…{2,})/g)||[]).length&&X[X.length-1].length<160&&/(?:\?|____|\.\.\.\.|Question\s+\d+)/i.test(X[X.length-1])?(G=X.pop().trim(),R=X.join(`
`).trim()):(_.match(/\(\d{1,2}\)\s*(?:_{2,}|\.{4,}|…{2,})/g)||[]).length>=2&&(G=`Question ${q+1} \u2014 Ch\u1ED7 tr\u1ED1ng (${q+1})`),!R)continue;const F=be(_,q+1,i.length),ae=F?F.start:q+1;let E=F?F.end:q+1;if(!F)for(let M=q+1;M<i.length;M+=1){const Q=i[M];if(!Q||Q.passageId)break;const O=String(Q.question||"").trim();if(!O||/^Question\s+\d+\s*[—\-]/i.test(O)||/(?:passage|paragraph|author|main\s+idea|best\s+title|according\s+to|đoạn\s+văn)/i.test(O))E=M+1;else break}G&&(L.question=G);const C=K.title?`\u0110o\u1EA1n v\u0103n ${a.passages.length+1}: ${K.title}`:`\u0110o\u1EA1n v\u0103n ${a.passages.length+1}`;$({title:C,content:R},ae,E,n?.id||null),t.selectedQIdx=Math.max(0,ae-1),e.closeModal(),e.render(),e.showToast(`\u0110\xE3 t\xE1ch \u0111o\u1EA1n v\u0103n t\u1EEB C\xE2u ${q+1} v\xE0 li\xEAn k\u1EBFt C\xE2u ${ae}\u2013${E}!`,"success");return}let A=-1,x=-1;for(let q=0;q<i.length;q+=1){if(i[q].passageId){if(A>=0)break;continue}const L=String(i[q].question||"").trim();if(!L||/^Question\s+\d+(?:\s*[—\-]\s*Chỗ trống.*)?$/i.test(L)||/(?:passage|paragraph|author|writer|main\s+idea|best\s+title|according\s+to|inferred|đoạn\s+văn|bài\s+đọc)/i.test(L))A<0&&(A=q+1),x=q+1;else if(A>=0)break}if(A>0&&x>=A){b&&(b.value=String(A)),o&&(o.value=String(x)),h&&h.focus(),e.showToast(`G\u1EE3i \xFD ph\u1EA1m vi C\xE2u ${A}\u2013${x}. D\xE1n n\u1ED9i dung \u0111o\u1EA1n v\u0103n r\u1ED3i b\u1EA5m L\u01B0u ho\u1EB7c d\xF9ng \xF4 t\xE1ch nhanh.`,"info");return}k&&(k.open=!0),w&&w.focus(),e.showToast("Ch\u01B0a t\xECm th\u1EA5y \u0111o\u1EA1n v\u0103n \u1EA9n trong \u0111\u1EC1 hi\u1EC7n t\u1EA1i. H\xE3y d\xE1n v\u0103n b\u1EA3n v\xE0o \xF4 t\xE1ch nhanh.","info")}),B&&(B.onclick=()=>{const f=String(w?.value||"").trim();if(!f){e.showToast("Vui l\xF2ng d\xE1n \u0111o\u1EA1n v\u0103n ho\u1EB7c \u0111o\u1EA1n v\u0103n k\xE8m c\xE2u h\u1ECFi tr\u01B0\u1EDBc khi t\xE1ch.","warning");return}const y=D(f);if(!y||!y.passageContent){e.showToast("Ch\u01B0a nh\u1EADn di\u1EC7n \u0111\u01B0\u1EE3c n\u1ED9i dung \u0111o\u1EA1n v\u0103n h\u1EE3p l\u1EC7.","warning");return}const A=I?.value||"auto";if(y.parsedQuestions.length>0&&(A==="append_questions"||A==="auto"&&y.parsedPassages.length>0)){const R={},G=y.parsedPassages.length>0?y.parsedPassages:[{id:"p-quick",title:y.passageTitle,content:y.passageContent}];G.forEach((C,M)=>{const Q=`p-${Date.now().toString(36)}-${M}`;R[C.id]=Q,a.passages.push({id:Q,title:C.title||`\u0110o\u1EA1n v\u0103n ${a.passages.length+1}`,content:C.content||y.passageContent,audioUrl:"",imageUrl:""})});const X=R[G[0].id],F=y.parsedQuestions.map(C=>({...C,passageId:C.passageId&&R[C.passageId]||X}));a.questions.length===1&&!a.questions[0].passageId&&(!String(a.questions[0].question||"").trim()||a.questions[0].question==="She ____ to school every day.")&&(a.questions=[],t.selectedQIdx=0);const E=fe(a,t,F,"end");e.closeModal(),e.render(),e.showToast(`\u0110\xE3 t\xE1ch ${G.length} \u0111o\u1EA1n v\u0103n v\xE0 th\xEAm ${E} c\xE2u h\u1ECFi!`,"success");return}const L=Math.max(1,Math.min(i.length,parseInt(b?.value||String(s),10)||s)),_=Math.max(L,Math.min(i.length,parseInt(o?.value||String(L),10)||L)),H=y.range?Math.max(1,Math.min(i.length,y.range.start)):L,K=y.range?Math.max(H,Math.min(i.length,y.range.end)):_;$({title:y.passageTitle,content:y.passageContent},H,K,n?.id||null),t.selectedQIdx=Math.max(0,H-1),e.closeModal(),e.render(),e.showToast(`\u0110\xE3 t\u1EA1o \u0111o\u1EA1n v\u0103n v\xE0 li\xEAn k\u1EBFt C\xE2u ${H}\u2013${K}!`,"success")}),m&&(m.onchange=()=>{const f=m.value;if(f==="__new__")c&&(c.value=`\u0110o\u1EA1n v\u0103n ${a.passages.length+1}`),h&&(h.value=""),b&&(b.value=String(s)),o&&(o.value=String(s));else{const y=a.passages.find(A=>A.id===f);if(y){c&&(c.value=y.title||""),h&&(h.value=y.content||"");const A=i.map((x,q)=>x.passageId===y.id?q+1:null).filter(Boolean);A.length>0&&(b&&(b.value=String(A[0])),o&&(o.value=String(A[A.length-1])))}}}),v&&(v.onclick=()=>e.closeModal()),p&&n&&(p.onclick=()=>{i[t.selectedQIdx].passageId="",e.closeModal(),e.render(),e.showToast("\u0110\xE3 g\u1EE1 c\xE2u h\u1ECFi kh\u1ECFi \u0111o\u1EA1n v\u0103n.","info")}),T&&(T.onclick=()=>{const f=(c?.value||"").trim()||`\u0110o\u1EA1n v\u0103n ${a.passages.length+1}`,y=(h?.value||"").trim();if(!y){e.showToast("Vui l\xF2ng nh\u1EADp n\u1ED9i dung \u0111o\u1EA1n v\u0103n.","warning");return}const A=Math.max(1,Math.min(i.length,parseInt(b?.value||String(s),10)||s)),x=Math.max(A,Math.min(i.length,parseInt(o?.value||String(A),10)||A));let q=n?.id;!q&&m&&m.value!=="__new__"&&(q=m.value),$({title:f,content:y},A,x,q),e.closeModal(),e.render(),e.showToast("\u0110\xE3 l\u01B0u \u0111o\u1EA1n v\u0103n th\xE0nh c\xF4ng!","success")})}function pt(e,t){const n=t.draft;if(!n)return;const i=(n.questions||[])[t.selectedQIdx],s=String(i?.question||"").trim(),l=/(?:^|\n)\s*[a-f][.)]\s+/i.test(s);let u="",r="",d="";if(l){const S=s.split(`
`),I=S.findIndex(U=>/^\[(?:Adapted|Source|Nguồn)[^\]]*\]_?$/i.test(U.trim()));I>=0?(r=S[I].trim(),u=S.filter((U,$)=>$!==I).join(`
`).trim()):u=s;const B=V.indexOf(String(i?.correct||"").toUpperCase());B>=0&&i?.options?.[B]&&(d=Y(i.options[B],B))}const m=!s||s==="She ____ to school every day."||l;e.openModal("T\u1EA1o c\xE2u S\u1EAFp x\u1EBFp (a-b-c-d)",`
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
            >${g(e,u)}</textarea>
          </div>

          <div class="eadmin-field-grid">
            <div class="eadmin-field">
              <label for="eadmin-ordering-source" class="eadmin-field-label">Ngu\u1ED3n tr\xEDch d\u1EABn (kh\xF4ng b\u1EAFt bu\u1ED9c)</label>
              <input
                id="eadmin-ordering-source"
                type="text"
                class="eadmin-input"
                placeholder="VD: [Adapted from Global Success]"
                value="${g(e,r)}"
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
                  value="${g(e,d)}"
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
      `,"max-w-2xl");const c=document.getElementById("eadmin-ordering-lines"),h=document.getElementById("eadmin-ordering-autolabel"),b=document.getElementById("eadmin-ordering-source"),o=document.getElementById("eadmin-ordering-correct"),T=document.getElementById("eadmin-ordering-clear-seq"),v=document.getElementById("eadmin-ordering-preview"),p=document.getElementById("eadmin-ordering-cancel"),k=document.getElementById("eadmin-ordering-apply"),w=()=>{if(o){const B=new Set(String(o.value||"").toLowerCase().split(/[^a-f]+/).filter(Boolean));document.querySelectorAll("[data-eadmin-order-chip]").forEach(U=>{const $=U.getAttribute("data-eadmin-order-chip");U.classList.toggle("is-active",B.has($))})}if(!v)return;const S=ve(c?.value||"",b?.value||"");if(!S){v.innerHTML="<span>Nh\u1EADp c\xE1c c\xE2u \u1EDF tr\xEAn \u0111\u1EC3 xem tr\u01B0\u1EDBc \u0111\u1EC1 b\xE0i v\xE0 4 ph\u01B0\u01A1ng \xE1n A\u2013D t\u1EF1 \u0111\u1ED9ng.</span>";return}const I=N.MS_MAI_PARSER;if(!I||typeof I.formatOrderingQuestion!="function"){v.innerHTML='<span style="color:var(--eadmin-warn-ink)">Parser ch\u01B0a h\u1ED7 tr\u1EE3 <code>formatOrderingQuestion</code>.</span>';return}try{const B=I.formatOrderingQuestion(S,o?.value||""),U=typeof e.formatExamQuestionHtml=="function"?e.formatExamQuestionHtml(B?.stem||S):g(e,B?.stem||S).replace(/\n/g,"<br>"),$=(B?.options||[]).map((D,f)=>{const y=V[f]||String(f+1),A=String(B?.correct||"").toUpperCase()===y;return`<div class="text-xs font-bold ${A?"underline":""}" style="color:${A?"var(--eadmin-ok-ink)":"var(--eadmin-ink)"}">${g(e,D)}${A?" \u2713":""}</div>`}).join("");v.innerHTML=`
          <div class="text-xs font-extrabold uppercase tracking-wide" style="color:var(--eadmin-muted)">Xem tr\u01B0\u1EDBc c\xE2u h\u1ECFi</div>
          <div class="text-sm font-semibold leading-relaxed" style="color:var(--eadmin-ink)">${U}</div>
          <div class="grid grid-cols-2 gap-1.5 pt-1">${$}</div>
        `}catch(B){v.textContent=B?.message||"Kh\xF4ng th\u1EC3 xem tr\u01B0\u1EDBc c\xE2u s\u1EAFp x\u1EBFp."}};h&&c&&(h.onclick=()=>{const S=ve(c.value,"");if(!S){e.showToast("H\xE3y nh\u1EADp n\u1ED9i dung c\xE1c c\xE2u tr\u01B0\u1EDBc khi \u0111\xE1nh nh\xE3n.","warning");return}c.value=S,w()}),c&&(c.oninput=w),b&&(b.oninput=w),o&&(o.oninput=w),document.querySelectorAll("[data-eadmin-order-chip]").forEach(S=>{S.onclick=()=>{if(!o)return;const I=S.getAttribute("data-eadmin-order-chip"),B=String(o.value||"").toLowerCase().split(/[^a-f]+/).filter(Boolean),U=B.indexOf(I);U>=0?B.splice(U,1):B.push(I),o.value=B.join("-"),w()}}),T&&o&&(T.onclick=()=>{o.value="",w()}),document.querySelectorAll('input[name="eadmin-ordering-target"]').forEach(S=>{S.onchange=()=>{document.querySelectorAll('input[name="eadmin-ordering-target"]').forEach(I=>{I.closest(".eadmin-radio-row")?.classList.toggle("is-selected",I.checked)})}}),w(),p&&(p.onclick=()=>e.closeModal()),k&&(k.onclick=()=>{const S=ve(c?.value||"",b?.value||"");if(!S){e.showToast("Vui l\xF2ng nh\u1EADp c\xE1c c\xE2u c\u1EA7n s\u1EAFp x\u1EBFp.","warning");return}const I=N.MS_MAI_PARSER;if(!I||typeof I.formatOrderingQuestion!="function"){e.showToast("Ch\u1EE9c n\u0103ng formatOrderingQuestion tr\xEAn parser ch\u01B0a s\u1EB5n s\xE0ng.","error");return}const B=I.formatOrderingQuestion(S,String(o?.value||"").trim());if(!B||!String(B.stem||"").trim()){e.showToast("Kh\xF4ng th\u1EC3 t\u1EA1o c\xE2u s\u1EAFp x\u1EBFp t\u1EEB n\u1ED9i dung v\u1EEBa nh\u1EADp.","warning");return}const U=Array.isArray(B.options)&&B.options.length>=2?B.options.slice(0,6):["A. ","B. ","C. ","D. "],$=V.includes(String(B.correct||"").toUpperCase())?String(B.correct).toUpperCase():"";if((document.querySelector('input[name="eadmin-ordering-target"]:checked')?.value||"current")==="new")fe(n,t,[{type:"mcq",question:B.stem,options:U,correct:$,acceptedAnswers:[]}],"end"),e.closeModal(),e.render(),e.showToast("\u0110\xE3 th\xEAm c\xE2u S\u1EAFp x\u1EBFp m\u1EDBi v\xE0o \u0111\u1EC1 thi!","success");else{const f=n.questions[t.selectedQIdx];f&&(f.type="mcq",f.question=B.stem,f.options=U,f.correct=$,f.acceptedAnswers=[]),e.closeModal(),e.render(),e.showToast(`\u0110\xE3 \xE1p d\u1EE5ng c\xE2u S\u1EAFp x\u1EBFp cho C\xE2u ${t.selectedQIdx+1}!`,"success")}})}function ht(e,t){const n=t.draft;if(!n)return;const a=n.questions||[];let i="en";e.openModal("Nh\u1EADp nhanh b\u1EA3ng \u0110\xFAng / Sai",`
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
      `,"max-w-2xl");const s=document.getElementById("eadmin-tf-input"),l=document.getElementById("eadmin-tf-pos"),u=document.getElementById("eadmin-tf-preview"),r=document.getElementById("eadmin-tf-cancel"),d=document.getElementById("eadmin-tf-submit"),m=()=>{if(!u)return;const c=String(s?.value||"");if(!c.trim()){u.innerHTML="<span>D\xE1n n\u1ED9i dung \u1EDF tr\xEAn \u0111\u1EC3 h\u1EC7 th\u1ED1ng nh\u1EADn di\u1EC7n t\u1EF1 \u0111\u1ED9ng s\u1ED1 c\xE2u \u0110\xFAng / Sai.</span>";return}const h=N.MS_MAI_PARSER;if(!h||typeof h.parseTrueFalseBatchText!="function"){u.innerHTML='<span style="color:var(--eadmin-warn-ink)">Parser ch\u01B0a h\u1ED7 tr\u1EE3 <code>parseTrueFalseBatchText</code>.</span>';return}const b=h.parseTrueFalseBatchText(c,i)||[];if(b.length===0){u.innerHTML='<span style="color:var(--eadmin-warn-ink)">Ch\u01B0a nh\u1EADn di\u1EC7n \u0111\u01B0\u1EE3c c\xE2u \u0110\xFAng / Sai n\xE0o. Th\u1EED \u0111\xE1nh s\u1ED1 1. 2. 3. m\u1ED7i d\xF2ng.</span>';return}const o=b.filter(p=>me(p)).length,T=b.slice(0,8).map((p,k)=>{if(String(p.type||"").toLowerCase()==="tf_group"){const S=Array.isArray(p.statements)?p.statements:[],I=S.map(B=>`${B.key}:${B.correct==="TRUE"?"\u0110":B.correct==="FALSE"?"S":"?"}`).join(" ");return`<div class="text-xs truncate"><strong>${k+1}. [Nhi\u1EC1u \xFD \xB7 ${S.length} \xFD]</strong> ${g(e,p.question)} <span class="font-bold" style="color:${me(p)?"var(--eadmin-ok-ink)":"var(--eadmin-warn-ink)"}">[${g(e,I)}]</span></div>`}const w=p.correct==="A"?p.options?.[0]||(i==="vi"?"A. \u0110\xFAng":"A. True"):p.correct==="B"?p.options?.[1]||(i==="vi"?"B. Sai":"B. False"):"Ch\u01B0a c\xF3 \u0111\xE1p \xE1n";return`<div class="text-xs truncate"><strong>${k+1}.</strong> ${g(e,p.question)} <span class="font-bold" style="color:${p.correct?"var(--eadmin-ok-ink)":"var(--eadmin-warn-ink)"}">[${g(e,w)}]</span></div>`}).join(""),v=b.length>8?`<div class="text-xs" style="color:var(--eadmin-muted)">... v\xE0 ${b.length-8} c\xE2u kh\xE1c.</div>`:"";u.innerHTML=`
        <div class="text-xs font-extrabold" style="color:var(--eadmin-ink)">\u0110\xE3 nh\u1EADn di\u1EC7n ${b.length} c\xE2u (${o} c\xE2u c\xF3 s\u1EB5n \u0111\xE1p \xE1n)</div>
        ${T}
        ${v}
      `};document.querySelectorAll("[data-eadmin-tf-lang]").forEach(c=>{c.onclick=()=>{i=c.getAttribute("data-eadmin-tf-lang")==="vi"?"vi":"en",document.querySelectorAll("[data-eadmin-tf-lang]").forEach(h=>{h.classList.toggle("is-active",h===c)}),m()}}),s&&(s.oninput=m),r&&(r.onclick=()=>e.closeModal()),d&&(d.onclick=()=>{const c=N.MS_MAI_PARSER;if(!c||typeof c.parseTrueFalseBatchText!="function"){e.showToast("Ch\u1EE9c n\u0103ng parseTrueFalseBatchText tr\xEAn parser ch\u01B0a s\u1EB5n s\xE0ng.","error");return}const h=String(s?.value||""),b=c.parseTrueFalseBatchText(h,i)||[];if(b.length===0){e.showToast("Ch\u01B0a nh\u1EADn di\u1EC7n \u0111\u01B0\u1EE3c c\xE2u \u0110\xFAng / Sai n\xE0o t\u1EEB n\u1ED9i dung \u0111\xE3 d\xE1n.","warning");return}const o=l?.value==="after"?"after":"end",T=fe(n,t,b,o);e.closeModal(),e.render(),e.showToast(`\u0110\xE3 th\xEAm ${T} c\xE2u \u0110\xFAng / Sai v\xE0o \u0111\u1EC1 thi!`,"success")})}function gt(e,t){const n=t.draft;if(!n)return;const a=n.questions||[];e.openModal("Nh\u1EADp nhanh \u0110i\u1EC1n t\u1EEB / Tr\u1EA3 l\u1EDDi ng\u1EAFn",`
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
      `,"max-w-2xl");const i=document.getElementById("eadmin-fill-input"),s=document.getElementById("eadmin-fill-pos"),l=document.getElementById("eadmin-fill-preview"),u=document.getElementById("eadmin-fill-cancel"),r=document.getElementById("eadmin-fill-submit"),d=()=>{if(!l)return;const m=String(i?.value||"");if(!m.trim()){l.innerHTML="<span>D\xE1n c\xE1c c\xE2u c\xF3 ch\u1ED7 tr\u1ED1ng ________ k\xE8m \u0111\xE1p \xE1n (| answer ho\u1EB7c [answer]) \u0111\u1EC3 xem tr\u01B0\u1EDBc.</span>";return}const c=N.MS_MAI_PARSER;if(!c||typeof c.parseShortAnswerBatchText!="function"){l.innerHTML='<span style="color:var(--eadmin-warn-ink)">Parser ch\u01B0a h\u1ED7 tr\u1EE3 <code>parseShortAnswerBatchText</code>.</span>';return}const h=c.parseShortAnswerBatchText(m)||[];if(h.length===0){l.innerHTML='<span style="color:var(--eadmin-warn-ink)">Ch\u01B0a nh\u1EADn di\u1EC7n \u0111\u01B0\u1EE3c c\xE2u \u0110i\u1EC1n t\u1EEB n\xE0o. H\xE3y \u0111\xE1nh s\u1ED1 1. 2. 3. m\u1ED7i d\xF2ng.</span>';return}const b=h.filter(v=>Array.isArray(v.acceptedAnswers)&&v.acceptedAnswers.length>0||!!v.correct).length,o=h.slice(0,8).map((v,p)=>{const k=(v.acceptedAnswers||[]).join(" | ")||v.correct||"";return`<div class="text-xs truncate"><strong>${p+1}.</strong> ${g(e,v.question)} <span class="font-bold" style="color:${k?"var(--eadmin-ok-ink)":"var(--eadmin-warn-ink)"}">[${g(e,k||"Ch\u01B0a c\xF3 \u0111\xE1p \xE1n")}]</span></div>`}).join(""),T=h.length>8?`<div class="text-xs" style="color:var(--eadmin-muted)">... v\xE0 ${h.length-8} c\xE2u kh\xE1c.</div>`:"";l.innerHTML=`
        <div class="text-xs font-extrabold" style="color:var(--eadmin-ink)">\u0110\xE3 nh\u1EADn di\u1EC7n ${h.length} c\xE2u \u0110i\u1EC1n t\u1EEB (${b} c\xE2u c\xF3 s\u1EB5n \u0111\xE1p \xE1n)</div>
        ${o}
        ${T}
      `};i&&(i.oninput=d),u&&(u.onclick=()=>e.closeModal()),r&&(r.onclick=()=>{const m=N.MS_MAI_PARSER;if(!m||typeof m.parseShortAnswerBatchText!="function"){e.showToast("Ch\u1EE9c n\u0103ng parseShortAnswerBatchText tr\xEAn parser ch\u01B0a s\u1EB5n s\xE0ng.","error");return}const c=String(i?.value||""),h=m.parseShortAnswerBatchText(c)||[];if(h.length===0){e.showToast("Ch\u01B0a nh\u1EADn di\u1EC7n \u0111\u01B0\u1EE3c c\xE2u \u0110i\u1EC1n t\u1EEB n\xE0o t\u1EEB n\u1ED9i dung \u0111\xE3 d\xE1n.","warning");return}const b=s?.value==="after"?"after":"end",o=fe(n,t,h,b);e.closeModal(),e.render(),e.showToast(`\u0110\xE3 th\xEAm ${o} c\xE2u \u0110i\u1EC1n t\u1EEB / Tr\u1EA3 l\u1EDDi ng\u1EAFn v\xE0o \u0111\u1EC1 thi!`,"success")})}function He(e,t,n,a=2){const i=(e.appState?.data?.exams||[]).find(s=>s.id===n);i&&(t.view="wizard",t.editingExamId=i.id,t.draft=Ne(i,e),t.step=t.draft.questions.length>0?a:1,t.selectedQIdx=0,t.showAllOverview=!1,t.openMenuExamId=null,t.ocrProgress=null,t.ocrPreviews=[],t.ocrRawText="",t.attachKeyName="",t.attachKeyMap={},t.pdfSheetMode=t.draft.mode==="pdf_sheet",typeof e.persistSession=="function"&&e.persistSession(),e.render())}function Oe(e,t){const n=document.getElementById("eadmin-exam-list");n&&(n.querySelectorAll("[data-eadmin-open-row]").forEach(a=>{const i=()=>He(e,t,a.getAttribute("data-eadmin-open-row"),2);a.onclick=i,a.onkeydown=s=>{(s.key==="Enter"||s.key===" ")&&(s.preventDefault(),i())}}),n.querySelectorAll("[data-eadmin-copy-link]").forEach(a=>{a.onclick=i=>{i.stopPropagation();const s=a.getAttribute("data-eadmin-copy-link");Ee(e,Se(s))}}),n.querySelectorAll("[data-eadmin-menu-toggle]").forEach(a=>{a.onclick=i=>{i.stopPropagation();const s=a.getAttribute("data-eadmin-menu-toggle");t.openMenuExamId=t.openMenuExamId===s?null:s,e.render()}}),n.querySelectorAll("[data-eadmin-menu-action]").forEach(a=>{a.onclick=async i=>{i.stopPropagation();const s=a.getAttribute("data-eadmin-menu-action"),l=a.getAttribute("data-exam-id");t.openMenuExamId=null;const u=e.appState?.data?.exams||[],r=u.find(d=>d.id===l);if(r){if(s==="edit"){He(e,t,l,2);return}if(s==="duplicate"){const d=JSON.parse(JSON.stringify(r));d.id=ye("exam"),d.title=`${r.title||"\u0110\u1EC1 thi"} (B\u1EA3n sao)`,d.status="draft",d.createdAt=new Date().toISOString().slice(0,10),u.unshift(d),await e.saveState(),e.render(),e.showToast(`\u0110\xE3 nh\xE2n b\u1EA3n "${d.title}".`,"success");return}if(s==="preview"){typeof e.openExamLobby=="function"?e.openExamLobby(l,"info"):typeof e.startExam=="function"&&e.startExam(l);return}if(s==="grades"){typeof e.navigateToGradesExam=="function"?e.navigateToGradesExam(l):(e.appState.teacherTab="grades",e.appState.teacherGradeExamFilter=l,typeof e.persistSession=="function"&&e.persistSession(),e.render());return}if(s==="toggle_status"){const d=z(r);r.status=d==="published"?"closed":"published",await e.saveState(),e.render(),e.showToast(r.status==="published"?`\u0110\xE3 m\u1EDF \u0111\u1EC1 "${r.title}".`:`\u0110\xE3 \u0111\xF3ng \u0111\u1EC1 "${r.title}".`,"info");return}s==="delete"&&e.openConfirmModal({title:"X\xE1c nh\u1EADn x\xF3a \u0111\u1EC1 thi",message:`B\u1EA1n c\xF3 ch\u1EAFc ch\u1EAFn mu\u1ED1n x\xF3a \u0111\u1EC1 thi "${r.title}" kh\xF4ng? Thao t\xE1c n\xE0y kh\xF4ng th\u1EC3 ho\xE0n t\xE1c.`,confirmLabel:"X\xF3a \u0111\u1EC1 thi",cancelLabel:"H\u1EE7y",danger:!0,onConfirm:async()=>{e.appState.data.exams=(e.appState.data.exams||[]).filter(d=>d.id!==l),await e.saveState(),e.render(),e.showToast(`\u0110\xE3 x\xF3a \u0111\u1EC1 thi "${r.title}".`,"info")}})}}}))}function ft(e,t){const n=document.getElementById("eadmin-btn-create");n&&(n.onclick=()=>{t.view="wizard",t.step=1,t.inputMode="file",t.settingsGroup="general",t.selectedQIdx=0,t.showAllOverview=!1,t.openMenuExamId=null,t.ocrProgress=null,t.ocrPreviews=[],t.ocrRawText="",t.attachKeyName="",t.attachKeyMap={},t.pdfSheetMode=!1,t.editingExamId=null,t.draft=W(),t._pasteQuickKey="",t._quickKeyDraft="",t._pdfQuickKey="",e.render()});const a=document.getElementById("eadmin-search-input");a&&(a.oninput=s=>{t.search=s.target.value;const l=document.getElementById("eadmin-exam-list");l&&(l.innerHTML=je(e,t),Oe(e,t))}),document.querySelectorAll("[data-eadmin-status]").forEach(s=>{s.onclick=()=>{t.statusFilter=s.getAttribute("data-eadmin-status")||"all",e.render()}});const i=document.getElementById("eadmin-class-filter");i&&(i.onchange=s=>{t.classFilter=s.target.value||"ALL",e.render()}),Oe(e,t)}async function Ke(e,t,n){const a=Array.from(n||[]).filter(Boolean);if(!a.length)return;if(!N.MS_MAI_RECOGNIZER||typeof N.MS_MAI_RECOGNIZER.extractFromFiles!="function"){e.showToast("Ch\u1EE9c n\u0103ng \u0111\u1ECDc file / OCR ch\u01B0a s\u1EB5n s\xE0ng.","error");return}const i=20*1024*1024,s=a.find(l=>l.size>i);if(s){e.showToast(`File "${s.name}" v\u01B0\u1EE3t qu\xE1 gi\u1EDBi h\u1EA1n 20 MB.`,"error");return}t.ocrProgress={pct:5,stage:"init",message:`\u0110ang chu\u1EA9n b\u1ECB ${a.length} file...`},e.render();try{const l=await N.MS_MAI_RECOGNIZER.extractFromFiles(a,{token:e.appState?.sessionToken||"",allowServerOcr:!0,onProgress:u=>{const r=Math.max(0,Math.min(100,Math.round(Number(u?.pct||0)))),d=String(u?.message||"\u0110ang nh\u1EADn di\u1EC7n t\xE0i li\u1EC7u...");t.ocrProgress={pct:r,stage:u?.stage||"ocr",message:d};const m=document.getElementById("eadmin-ocr-progress-fill"),c=document.getElementById("eadmin-ocr-progress-pct"),h=document.getElementById("eadmin-ocr-progress-msg");m&&(m.style.width=`${r}%`),c&&(c.textContent=`${r}%`),h&&(h.textContent=d)}});if(t.ocrProgress=null,t.ocrPreviews=Array.isArray(l?.previews)?l.previews:[],t.ocrRawText=String(l?.rawText||""),t.draft||(t.draft=W()),String(t.draft.title||"").trim()||(t.draft.title=a[0].name.replace(/\.[^.]+$/,"")),t.draft._sourceFileName=a.length>1?`${a[0].name} (+${a.length-1} file)`:a[0].name,t.ocrRawText.trim()){const u=Te(e,t,t.ocrRawText);if(u>0){t.step=2,t.selectedQIdx=0,t.showAllOverview=!1,e.render();const r=String(l?.engine||""),d=r==="ai-vision"||r==="gemini-vision"?" (AI Vision)":r==="tesseract"?" (OCR)":"";e.showToast(`\u0110\xE3 t\xE1ch th\xE0nh c\xF4ng ${u} c\xE2u h\u1ECFi${d}!`,"success");return}}e.render(),e.showToast('\u0110\xE3 tr\xEDch xu\u1EA5t v\u0103n b\u1EA3n. Ki\u1EC3m tra l\u1EA1i v\xE0 nh\u1EA5n "Ph\xE2n t\xEDch & ti\u1EBFp t\u1EE5c".',"warning")}catch(l){t.ocrProgress=null,e.render(),e.showToast(l?.message||"Kh\xF4ng th\u1EC3 \u0111\u1ECDc file \u0111\u1EC1 thi.","error")}}function vt(e,t){document.querySelectorAll("[data-eadmin-mode]").forEach($=>{$.onclick=()=>{t.inputMode=$.getAttribute("data-eadmin-mode")||"file",e.render()}});const n=document.getElementById("eadmin-toggle-pdf-sheet");n&&(n.onclick=()=>{t.pdfSheetMode=!t.pdfSheetMode,e.render()});const a=document.getElementById("eadmin-btn-pick-files"),i=document.getElementById("eadmin-file-input"),s=document.getElementById("eadmin-dropzone");a&&i&&(a.onclick=$=>{$.stopPropagation(),i.click()}),s&&i&&(s.onclick=$=>{$.target.closest("button, a, input")||i.click()},s.ondragover=$=>{$.preventDefault(),s.classList.add("is-dragover")},s.ondragleave=()=>{s.classList.remove("is-dragover")},s.ondrop=$=>{$.preventDefault(),s.classList.remove("is-dragover"),$.dataTransfer?.files?.length&&Ke(e,t,$.dataTransfer.files)}),i&&(i.onchange=$=>{$.target.files?.length&&Ke(e,t,$.target.files),$.target.value=""});const l=document.getElementById("eadmin-ocr-raw-preview");l&&(l.oninput=$=>{t.ocrRawText=$.target.value});const u=document.getElementById("eadmin-btn-analyze-ocr");u&&(u.onclick=()=>{const $=String(t.ocrRawText||"");if(!$.trim()){e.showToast("Ch\u01B0a c\xF3 n\u1ED9i dung v\u0103n b\u1EA3n \u0111\u1EC3 ph\xE2n t\xEDch.","warning");return}const D=Te(e,t,$);if(D===0){e.showToast('Ch\u01B0a nh\u1EADn di\u1EC7n \u0111\u01B0\u1EE3c c\xE2u h\u1ECFi. Ki\u1EC3m tra l\u1EA1i \u0111\u1ECBnh d\u1EA1ng "Question 1: ..." v\xE0 A. B. C. D.',"warning");return}t.step=2,t.selectedQIdx=0,t.showAllOverview=!1,e.render(),e.showToast(`\u0110\xE3 t\xE1ch ${D} c\xE2u h\u1ECFi!`,"success")});const r=document.getElementById("eadmin-btn-create-pdf-sheet");r&&(r.onclick=async()=>{const $=document.getElementById("eadmin-pdf-sheet-file"),D=document.getElementById("eadmin-pdf-sheet-count"),f=document.getElementById("eadmin-pdf-sheet-key"),y=$?.files?.[0],A=Math.max(1,Math.min(120,parseInt(D?.value||"40",10)||40)),x=f?.value||"";if(t._pdfQuickKey=x,t.draft||(t.draft=W()),!y&&!t.draft.fileUrl){e.showToast("Vui l\xF2ng ch\u1ECDn file \u0111\u1EC1 PDF ho\u1EB7c \u1EA3nh ch\u1EE5p \u0111\u1EC1.","warning");return}if(y){r.disabled=!0,r.textContent="\u0110ang t\u1EA3i file...";try{const _=await e.uploadFileToServer(y);t.draft.fileUrl=_.url,t.draft.fileType=/\.(png|jpg|jpeg|webp)$/i.test(y.name)?"IMAGE":"PDF",t.draft._sourceFileName=y.name,String(t.draft.title||"").trim()||(t.draft.title=y.name.replace(/\.[^.]+$/,""))}catch(_){r.disabled=!1,r.textContent="T\u1EA1o phi\u1EBFu t\xF4 & ti\u1EBFp t\u1EE5c \u2192",e.showToast(_?.message||"L\u1ED7i t\u1EA3i file l\xEAn server.","error");return}}const q={};t.attachKeyMap&&Object.assign(q,t.attachKeyMap),x.trim()&&N.MS_MAI_PARSER?.parseQuickAnswerKey&&Object.assign(q,N.MS_MAI_PARSER.parseQuickAnswerKey(x,A)||{});const L=te(10/A);t.draft.mode="pdf_sheet",t.draft.passages=[],t.draft.questions=Array.from({length:A},(_,H)=>({id:H+1,type:"mcq",question:`C\xE2u ${H+1} (Xem \u0111\u1EC1 PDF/\u1EA2nh)`,options:["A","B","C","D"],correct:String(q[H+1]||"").toUpperCase(),acceptedAnswers:[],points:L,passageId:"",imageUrl:"",audioUrl:"",explanation:""})),t.step=2,t.selectedQIdx=0,t.showAllOverview=!1,e.render(),e.showToast(`\u0110\xE3 t\u1EA1o phi\u1EBFu t\xF4 ${A} c\xE2u!`,"success")});const d=document.getElementById("eadmin-btn-attach-key"),m=document.getElementById("eadmin-key-file-input");if(d&&m){const $=D=>{D.target.closest("#eadmin-btn-clear-key")||m.click()};d.onclick=$,d.onkeydown=D=>{(D.key==="Enter"||D.key===" ")&&(D.preventDefault(),$(D))},m.onchange=async D=>{const f=D.target.files?.[0];if(f){try{if(!N.MS_MAI_RECOGNIZER?.extractAnswerKeyFile)throw new Error("Kh\xF4ng h\u1ED7 tr\u1EE3 \u0111\u1ECDc file \u0111\xE1p \xE1n.");const y=await N.MS_MAI_RECOGNIZER.extractAnswerKeyFile(f);t.attachKeyName=f.name,t.attachKeyMap=y?.keyMap||{};const A=Object.keys(t.attachKeyMap).length;t.draft?.questions?.length&&Object.keys(t.attachKeyMap).forEach(x=>{const q=t.draft.questions[parseInt(x,10)-1];q&&t.attachKeyMap[x]&&(q.correct=String(t.attachKeyMap[x]).toUpperCase())}),e.render(),e.showToast(`\u0110\xE3 \u0111\u1ECDc ${A} \u0111\xE1p \xE1n t\u1EEB file "${f.name}".`,"success")}catch(y){e.showToast(y?.message||"Kh\xF4ng th\u1EC3 \u0111\u1ECDc file \u0111\xE1p \xE1n.","error")}D.target.value=""}}}const c=document.getElementById("eadmin-btn-clear-key");c&&(c.onclick=$=>{$.stopPropagation(),t.attachKeyName="",t.attachKeyMap={},e.render()});const h=document.getElementById("eadmin-sw-auto-answers");h&&(h.onclick=()=>{t.autoDetectAnswers=t.autoDetectAnswers===!1,e.render()});const b=document.getElementById("eadmin-sw-auto-passages");b&&(b.onclick=()=>{t.autoDetectPassages=t.autoDetectPassages===!1,e.render()});const o=document.getElementById("eadmin-btn-dl-word-tpl");o&&(o.onclick=async()=>{if(!N.MS_MAI_EXAM_IO?.downloadSampleWordTemplate){e.showToast("Ch\u1EE9c n\u0103ng t\u1EA3i m\u1EABu ch\u01B0a s\u1EB5n s\xE0ng.","error");return}try{await N.MS_MAI_EXAM_IO.downloadSampleWordTemplate(),e.showToast("\u0110\xE3 t\u1EA3i xu\u1ED1ng \u0111\u1EC1 Word m\u1EABu!","success")}catch($){e.showToast($?.message||"Kh\xF4ng th\u1EC3 t\u1EA1o file Word m\u1EABu.","error")}});const T=document.getElementById("eadmin-btn-dl-excel-tpl");T&&(T.onclick=async()=>{if(!N.MS_MAI_EXAM_IO?.downloadSampleExcelKeyTemplate){e.showToast("Ch\u1EE9c n\u0103ng t\u1EA3i m\u1EABu ch\u01B0a s\u1EB5n s\xE0ng.","error");return}try{await N.MS_MAI_EXAM_IO.downloadSampleExcelKeyTemplate(),e.showToast("\u0110\xE3 t\u1EA3i xu\u1ED1ng file \u0111\xE1p \xE1n m\u1EABu (Excel)!","success")}catch($){e.showToast($?.message||"Kh\xF4ng th\u1EC3 t\u1EA1o file Excel m\u1EABu.","error")}});const v=document.getElementById("eadmin-paste-title");v&&(v.oninput=$=>{t.draft||(t.draft=W()),t.draft.title=$.target.value});const p=document.getElementById("eadmin-paste-quick-key");p&&(p.oninput=$=>{t._pasteQuickKey=$.target.value});const k=document.getElementById("eadmin-paste-textarea");k&&(k.oninput=$=>{t.ocrRawText=$.target.value});const w=document.getElementById("eadmin-btn-parse-paste");w&&(w.onclick=()=>{const $=String(t.ocrRawText||"");if(!$.trim()){e.showToast("Vui l\xF2ng d\xE1n n\u1ED9i dung \u0111\u1EC1 thi tr\u01B0\u1EDBc khi ph\xE2n t\xEDch.","warning");return}const D=Te(e,t,$,t._pasteQuickKey||"");if(D===0){e.showToast('Ch\u01B0a nh\u1EADn di\u1EC7n \u0111\u01B0\u1EE3c c\xE2u h\u1ECFi. H\xE3y vi\u1EBFt theo d\u1EA1ng "Question 1: ..." v\xE0 A. B. C. D.',"warning");return}t.draft._sourceFileName=t.draft.title||"\u0110\u1EC1 d\xE1n v\u0103n b\u1EA3n",t.step=2,t.selectedQIdx=0,t.showAllOverview=!1,e.render(),e.showToast(`\u0110\xE3 t\xE1ch t\u1EF1 \u0111\u1ED9ng ${D} c\xE2u h\u1ECFi!`,"success")});const S=document.getElementById("eadmin-btn-manual-blank");S&&(S.onclick=()=>{t.draft||(t.draft=W()),t.draft.mode="standard",t.draft.passages=[],t.draft.questions=[he(0,10)],t.draft._sourceFileName=t.draft.title||"\u0110\u1EC1 so\u1EA1n th\u1EE7 c\xF4ng",t.step=2,t.selectedQIdx=0,t.showAllOverview=!1,e.render()});const I=document.getElementById("eadmin-manual-count");I&&(I.oninput=$=>{t._manualCount=$.target.value});const B=document.getElementById("eadmin-btn-manual-batch");B&&(B.onclick=()=>{const $=Math.max(1,Math.min(100,parseInt(I?.value||t._manualCount||"10",10)||10));t.draft||(t.draft=W());const D=te(10/$);t.draft.mode="standard",t.draft.passages=[],t.draft.questions=Array.from({length:$},(f,y)=>he(y,D)),t.draft._sourceFileName=t.draft.title||`\u0110\u1EC1 ${$} c\xE2u`,t.step=2,t.selectedQIdx=0,t.showAllOverview=!1,e.render(),e.showToast(`\u0110\xE3 kh\u1EDFi t\u1EA1o ${$} c\xE2u h\u1ECFi tr\u1ED1ng.`,"success")});const U=document.getElementById("eadmin-btn-open-qbank");U&&(U.onclick=()=>mt(e,t))}function bt(e,t){const n=t.draft;if(!n)return;const a=document.getElementById("eadmin-btn-toggle-overview");a&&(a.onclick=()=>{t.showAllOverview=!t.showAllOverview,e.render()});const i=document.getElementById("eadmin-btn-jump-missing");i&&(i.onclick=()=>{const w=Pe(n);w.missingIndices.length>0&&(t.selectedQIdx=w.missingIndices[0],t.showAllOverview=!1,e.render())}),document.querySelectorAll("[data-eadmin-edit-q]").forEach(w=>{w.onclick=()=>{const S=parseInt(w.getAttribute("data-eadmin-edit-q"),10);Number.isInteger(S)&&(t.selectedQIdx=S,t.showAllOverview=!1,e.render())}}),document.querySelectorAll("[data-eadmin-overview-pick]").forEach(w=>{w.onclick=()=>{const S=parseInt(w.getAttribute("data-eadmin-overview-pick"),10),I=w.getAttribute("data-letter"),B=n.questions[S];B&&I&&(B.correct=I,e.render())}}),document.querySelectorAll("[data-eadmin-pick-q]").forEach(w=>{w.onclick=()=>{const S=parseInt(w.getAttribute("data-eadmin-pick-q"),10);Number.isInteger(S)&&(t.selectedQIdx=S,e.render())}});const s=document.getElementById("eadmin-btn-add-q");s&&(s.onclick=()=>{const w=n.questions.length,S=n.questions[t.selectedQIdx]?.points??.25;n.questions.push(he(w,S)),t.selectedQIdx=w,e.render()});const l=document.getElementById("eadmin-quick-key-input");l&&(l.oninput=w=>{t._quickKeyDraft=w.target.value});const u=document.getElementById("eadmin-btn-apply-quick-key");u&&(u.onclick=()=>{const w=l?l.value:t._quickKeyDraft||"";if(!w.trim()){e.showToast("Vui l\xF2ng nh\u1EADp ho\u1EB7c d\xE1n chu\u1ED7i \u0111\xE1p \xE1n tr\u01B0\u1EDBc khi \xE1p d\u1EE5ng.","warning");return}const S=Qe(e,t,w);e.render(),S>0?e.showToast(`\u0110\xE3 \xE1p d\u1EE5ng \u0111\xE1p \xE1n cho ${S} c\xE2u h\u1ECFi!`,"success"):e.showToast("Ch\u01B0a kh\u1EDBp \u0111\u01B0\u1EE3c \u0111\xE1p \xE1n n\xE0o. Ki\u1EC3m tra l\u1EA1i \u0111\u1ECBnh d\u1EA1ng (VD: 1B 2A 3C...).","warning")});const r=document.getElementById("eadmin-btn-edit-passage");r&&(r.onclick=()=>{const w=n.questions[t.selectedQIdx],S=w?.passageId?(n.passages||[]).find(I=>I.id===w.passageId):null;Ie(e,t,S)});const d=document.getElementById("eadmin-btn-link-passage");d&&(d.onclick=()=>Ie(e,t,null));const m=document.getElementById("eadmin-tool-passage");m&&(m.onclick=()=>Ie(e,t,null));const c=document.getElementById("eadmin-tool-ordering");c&&(c.onclick=()=>pt(e,t));const h=document.getElementById("eadmin-tool-tf-batch");h&&(h.onclick=()=>ht(e,t));const b=document.getElementById("eadmin-tool-fill-batch");b&&(b.onclick=()=>gt(e,t));const o=n.questions[t.selectedQIdx];if(o){const w=document.getElementById("eadmin-q-type");w&&(w.onchange=E=>{const C=E.target.value;if(o.type=C,C==="tf_group"){const M=N.MS_MAI_PARSER,Q=M&&typeof M.extractTfGroupFromLines=="function"?M.extractTfGroupFromLines(String(o.question||"").split(`
`)):null;Q&&Array.isArray(Q.statements)&&Q.statements.length>=2?(o.question=Q.stem||o.question,o.statements=ne(Q.statements)):!Array.isArray(o.statements)||o.statements.length<2?Array.isArray(o.options)&&o.options.length>=2?o.statements=o.options.slice(0,6).map((O,j)=>({key:re[j]||"a",text:Y(O,j),correct:""})):o.statements=ne([]):o.statements=ne(o.statements),o.options=[],o.correct="",o.acceptedAnswers=[]}else C==="tf"?(o.statements=[],o.options=["A. \u0110\xFAng","B. Sai"],["A","B"].includes(String(o.correct||"").toUpperCase())||(o.correct="")):C==="fill"?(o.statements=[],o.options=[],(!Array.isArray(o.acceptedAnswers)||o.acceptedAnswers.length===0)&&(o.acceptedAnswers=o.correct&&!/^[A-F]$/i.test(o.correct)?[o.correct]:[],o.correct=o.acceptedAnswers[0]||"")):(o.statements=[],(!Array.isArray(o.options)||o.options.length<2)&&(o.options=["A. ","B. ","C. ","D. "]));e.render()});const S=document.getElementById("eadmin-q-points");S&&(S.oninput=E=>{const C=Number(E.target.value);Number.isFinite(C)&&C>=0&&(o.points=te(C))});const I=document.getElementById("eadmin-btn-dup-q");I&&(I.onclick=()=>{const E=le(JSON.parse(JSON.stringify(o)),t.selectedQIdx+1,o.points);n.questions.splice(t.selectedQIdx+1,0,E),n.questions.forEach((C,M)=>{C.id=M+1}),t.selectedQIdx+=1,e.render(),e.showToast("\u0110\xE3 nh\xE2n b\u1EA3n c\xE2u h\u1ECFi.","info")});const B=document.getElementById("eadmin-btn-del-q");B&&(B.onclick=()=>{if(n.questions.length<=1){e.showToast("\u0110\u1EC1 thi c\u1EA7n gi\u1EEF l\u1EA1i \xEDt nh\u1EA5t 1 c\xE2u h\u1ECFi.","warning");return}n.questions.splice(t.selectedQIdx,1),n.questions.forEach((E,C)=>{E.id=C+1}),t.selectedQIdx=Math.max(0,Math.min(t.selectedQIdx,n.questions.length-1)),e.render(),e.showToast("\u0110\xE3 x\xF3a c\xE2u h\u1ECFi.","info")});const U=()=>{const E=N.MS_MAI_PARSER;if(!E||typeof E.splitStuckInlineOptionsFromStem!="function"){e.showToast("Ch\u1EE9c n\u0103ng t\xE1ch ph\u01B0\u01A1ng \xE1n t\u1EF1 \u0111\u1ED9ng ch\u01B0a s\u1EB5n s\xE0ng.","error");return}const C=E.splitStuckInlineOptionsFromStem(String(o.question||""));if(!C||!Array.isArray(C.options)||C.options.length<2){e.showToast("Kh\xF4ng ph\xE1t hi\u1EC7n c\u1EE5m ph\u01B0\u01A1ng \xE1n A. B. C. D. n\u1EB1m trong n\u1ED9i dung c\xE2u h\u1ECFi.","warning");return}o.type="mcq",o.question=String(C.question||"").trim(),o.options=C.options.slice(0,6).map((O,j)=>{const ee=V[j]||String(j+1),se=Y(O,j);return`${ee}. ${se}`}),o.acceptedAnswers=[];const M=String(C.detectedCorrect||C.correct||"").trim().toUpperCase();M&&V.includes(M)?o.correct=M:V.includes(String(o.correct||"").trim().toUpperCase())||(o.correct=""),e.render();const Q=document.getElementById("eadmin-q-stem");Q&&Q.focus(),e.showToast(`\u0110\xE3 t\xE1ch ${o.options.length} ph\u01B0\u01A1ng \xE1n t\u1EEB n\u1ED9i dung c\xE2u!`,"success")},$=document.getElementById("eadmin-q-stem");if($){const E=()=>{$.dataset.cursorReady="1"};$.onfocus=E,$.onclick=E,$.onkeyup=E,$.oninput=C=>{$.dataset.cursorReady="1",o.question=C.target.value,$.rows=o.question.includes(`
`)?6:3;const M=document.querySelector(".eadmin-media-pills");if(M&&String(o.type||"mcq").toLowerCase()!=="fill"){const Q=document.getElementById("eadmin-btn-split-stuck-opts"),O=Re(o.question);if(O&&!Q){const j=document.createElement("button");j.type="button",j.id="eadmin-btn-split-stuck-opts",j.className="eadmin-media-pill",j.textContent="T\xE1ch ph\u01B0\u01A1ng \xE1n A/B/C/D trong c\xE2u",j.onclick=U,M.appendChild(j)}else!O&&Q&&Q.remove()}}}const D=document.getElementById("eadmin-btn-split-stuck-opts");D&&(D.onclick=U);const f=document.getElementById("eadmin-btn-insert-blank");f&&(f.onclick=()=>{const E=document.getElementById("eadmin-q-stem"),C="________";if(!E){o.question=`${String(o.question||"")}${o.question?" ":""}${C}`,e.render();return}const M=String(E.value||""),Q=E.dataset.cursorReady==="1";let O=typeof E.selectionStart=="number"?E.selectionStart:M.length,j=typeof E.selectionEnd=="number"?E.selectionEnd:O,ee=C;!Q&&M.length>0&&O===0&&j===0&&(O=M.length,j=M.length,ee=(M.endsWith(" ")||M.endsWith(`
`)?"":" ")+C);const se=`${M.slice(0,O)}${ee}${M.slice(j)}`;E.value=se,E.dataset.cursorReady="1",o.question=se,E.rows=se.includes(`
`)?6:3,E.focus();const J=O+ee.length;try{E.setSelectionRange(J,J)}catch{}});const y=document.getElementById("eadmin-btn-format-ordering");y&&(y.onclick=()=>{const E=N.MS_MAI_PARSER;if(!E||typeof E.formatOrderingQuestion!="function"){e.showToast("Ch\u1EE9c n\u0103ng \u0111\u1ECBnh d\u1EA1ng c\xE2u s\u1EAFp x\u1EBFp ch\u01B0a s\u1EB5n s\xE0ng.","error");return}const C=String(o.question||"").trim();if(!C){e.showToast("Vui l\xF2ng nh\u1EADp n\u1ED9i dung c\xE2u s\u1EAFp x\u1EBFp tr\u01B0\u1EDBc khi \u0111\u1ECBnh d\u1EA1ng.","warning");return}const M=tt(o.options),Q=/(?:^|[\s\n])[a-f][.)]\s+/i.test(C),O=C.replace(/\s+(\[(?:Adapted|Source|Nguồn)[^\]]*\]_?)$/i,`
$1`),j=Q?O:ve(O,""),ee=V.indexOf(String(o.correct||"").toUpperCase()),se=!M&&ee>=0&&o.options?.[ee]?Y(o.options[ee],ee):"",J=E.formatOrderingQuestion(j,se);if(!J||!String(J.stem||"").trim()){e.showToast("Kh\xF4ng th\u1EC3 \u0111\u1ECBnh d\u1EA1ng c\xE2u s\u1EAFp x\u1EBFp t\u1EEB n\u1ED9i dung hi\u1EC7n t\u1EA1i.","warning");return}const Be=String(J.stem).trim();if(!Q&&Be.split(`
`).filter(Boolean).length<2){e.showToast("Ch\u01B0a th\u1EA5y c\xE1c d\xF2ng a. b. c. d. \u0111\u1EC3 \u0111\u1ECBnh d\u1EA1ng s\u1EAFp x\u1EBFp.","warning");return}o.question=Be,M&&Array.isArray(J.options)&&J.options.length>=2&&(o.options=J.options.slice(0,6),J.correct&&V.includes(String(J.correct).toUpperCase())&&(o.correct=String(J.correct).toUpperCase())),e.render();const Ge=document.getElementById("eadmin-q-stem");Ge&&Ge.focus(),e.showToast(M?"\u0110\xE3 chu\u1EA9n h\xF3a c\xE2u s\u1EAFp x\u1EBFp & t\u1EA1o 4 ph\u01B0\u01A1ng \xE1n A\u2013D!":"\u0110\xE3 chu\u1EA9n h\xF3a c\xE1c d\xF2ng a. b. c. d. cho c\xE2u s\u1EAFp x\u1EBFp!","success")});const A=document.getElementById("eadmin-btn-toggle-tf-lang");A&&(A.onclick=()=>{const E=Y(o.options?.[0]||"",0).toLowerCase(),C=E==="true"||E==="t";o.options=C?["A. \u0110\xFAng","B. Sai"]:["A. True","B. False"],e.render(),e.showToast(C?"\u0110\xE3 \u0111\u1ED5i nh\xE3n sang \u0110\xFAng / Sai.":"\u0110\xE3 \u0111\u1ED5i nh\xE3n sang True / False.","info")});const x=document.getElementById("eadmin-btn-q-img"),q=document.getElementById("eadmin-q-img-input");x&&q&&(x.onclick=()=>q.click(),q.onchange=async E=>{const C=E.target.files?.[0];if(C){x.disabled=!0;try{const M=await e.uploadFileToServer(C);o.imageUrl=M.url,e.render(),e.showToast("\u0110\xE3 ch\xE8n \u1EA3nh v\xE0o c\xE2u h\u1ECFi.","success")}catch(M){x.disabled=!1,e.showToast(M?.message||"L\u1ED7i t\u1EA3i \u1EA3nh.","error")}E.target.value=""}});const L=document.getElementById("eadmin-btn-clear-q-img");L&&(L.onclick=()=>{o.imageUrl="",e.render()});const _=document.getElementById("eadmin-btn-q-audio"),H=document.getElementById("eadmin-q-audio-input");_&&H&&(_.onclick=()=>H.click(),H.onchange=async E=>{const C=E.target.files?.[0];if(C){_.disabled=!0;try{const M=await e.uploadFileToServer(C);o.audioUrl=M.url,e.render(),e.showToast("\u0110\xE3 th\xEAm audio v\xE0o c\xE2u h\u1ECFi.","success")}catch(M){_.disabled=!1,e.showToast(M?.message||"L\u1ED7i t\u1EA3i audio.","error")}E.target.value=""}});const K=document.getElementById("eadmin-btn-clear-q-audio");K&&(K.onclick=()=>{o.audioUrl="",e.render()});const R=document.getElementById("eadmin-btn-add-tfg");R&&(R.onclick=()=>{if(o.statements=ne(o.statements),o.statements.length>=6)return;const E=o.statements.length;o.statements.push({key:re[E]||"f",text:"",correct:""}),e.render()});const G=document.getElementById("eadmin-btn-split-tfg");G&&(G.onclick=()=>{const E=N.MS_MAI_PARSER;if(!E||typeof E.extractTfGroupFromLines!="function"){e.showToast("Ch\u1EE9c n\u0103ng t\xE1ch \xFD ch\u01B0a s\u1EB5n s\xE0ng.","error");return}const C=E.extractTfGroupFromLines(String(o.question||"").split(`
`));if(!C||!Array.isArray(C.statements)||C.statements.length<2){e.showToast("Ch\u01B0a th\u1EA5y c\xE1c d\xF2ng \xFD a) b) c) d) trong n\u1ED9i dung c\xE2u h\u1ECFi.","warning");return}o.type="tf_group",o.question=C.stem||"Ch\u1ECDn \u0110\xFAng ho\u1EB7c Sai cho m\u1ED7i \xFD sau:",o.statements=ne(C.statements),o.options=[],o.correct="",o.acceptedAnswers=[],e.render(),e.showToast(`\u0110\xE3 t\xE1ch ${o.statements.length} \xFD \u0110\xFAng / Sai t\u1EEB n\u1ED9i dung c\xE2u!`,"success")}),document.querySelectorAll("[data-eadmin-tfg-text]").forEach(E=>{E.oninput=C=>{const M=parseInt(E.getAttribute("data-eadmin-tfg-text"),10);!Array.isArray(o.statements)||Number.isNaN(M)||!o.statements[M]||(o.statements[M].text=C.target.value)}}),document.querySelectorAll("[data-eadmin-tfg-set]").forEach(E=>{E.onclick=C=>{C.stopPropagation();const M=parseInt(E.getAttribute("data-eadmin-tfg-set"),10),Q=E.getAttribute("data-eadmin-tfg-val");!Array.isArray(o.statements)||Number.isNaN(M)||!o.statements[M]||Q!=="TRUE"&&Q!=="FALSE"||(o.statements[M].correct=Q,e.render())}}),document.querySelectorAll("[data-eadmin-tfg-del]").forEach(E=>{E.onclick=C=>{C.stopPropagation();const M=parseInt(E.getAttribute("data-eadmin-tfg-del"),10);!Array.isArray(o.statements)||o.statements.length<=2||Number.isNaN(M)||(o.statements.splice(M,1),o.statements=ne(o.statements),e.render())}});const X=document.getElementById("eadmin-btn-add-opt");X&&(X.onclick=()=>{if(Array.isArray(o.options)||(o.options=[]),o.options.length>=6)return;const E=V[o.options.length]||"F";o.options.push(`${E}. `),e.render()}),document.querySelectorAll("[data-eadmin-set-correct]").forEach(E=>{E.onclick=C=>{C.target.tagName!=="INPUT"&&(C.stopPropagation(),o.correct=E.getAttribute("data-eadmin-set-correct")||"",e.render())}}),document.querySelectorAll("[data-eadmin-opt-idx]").forEach(E=>{E.oninput=C=>{const M=parseInt(E.getAttribute("data-eadmin-opt-idx"),10),Q=V[M]||"A";o.options[M]=Ue(Q,C.target.value,n.mode==="pdf_sheet")}}),document.querySelectorAll("[data-eadmin-del-opt]").forEach(E=>{E.onclick=C=>{C.stopPropagation();const M=parseInt(E.getAttribute("data-eadmin-del-opt"),10);if(!Array.isArray(o.options)||o.options.length<=2)return;o.options.splice(M,1),o.options=o.options.map((O,j)=>Ue(V[j]||"A",Y(O,j),n.mode==="pdf_sheet"));const Q=V.indexOf(String(o.correct||"").toUpperCase());Q===M?o.correct="":Q>M&&(o.correct=V[Q-1]||""),e.render()}});const F=document.getElementById("eadmin-fill-answers");F&&(F.oninput=E=>{const C=String(E.target.value||"").split("|").map(Q=>Q.trim()).filter(Boolean);o.acceptedAnswers=C,o.correct=C[0]||"";const M=document.querySelector(`.eadmin-qdot[data-eadmin-pick-q="${t.selectedQIdx}"]`);M&&(M.classList.toggle("is-answered",C.length>0),M.classList.toggle("is-missing",C.length===0))});const ae=document.getElementById("eadmin-q-explain");ae&&(ae.oninput=E=>{o.explanation=E.target.value})}const T=document.getElementById("eadmin-btn-prev-q");T&&(T.onclick=()=>{t.selectedQIdx>0&&(t.selectedQIdx-=1,e.render())});const v=document.getElementById("eadmin-btn-next-q");v&&(v.onclick=()=>{t.selectedQIdx<n.questions.length-1&&(t.selectedQIdx+=1,e.render())});const p=document.getElementById("eadmin-btn-step2-back");p&&(p.onclick=()=>{t.step=1,e.render()});const k=document.getElementById("eadmin-btn-step2-next");k&&(k.onclick=()=>{t.step=3,e.render()})}function yt(e,t){const n=t.draft;if(!n)return;document.querySelectorAll("[data-eadmin-sgroup]").forEach(f=>{f.onclick=()=>{t.settingsGroup=f.getAttribute("data-eadmin-sgroup")||"general",e.render()}});const a=document.getElementById("eadmin-s-title");a&&(a.oninput=f=>{n.title=f.target.value});const i=document.getElementById("eadmin-s-grade");i&&(i.onchange=f=>{n.grade=f.target.value});const s=document.getElementById("eadmin-s-subject");s&&(s.oninput=f=>{n.subject=f.target.value});const l=document.getElementById("eadmin-s-desc");l&&(l.oninput=f=>{n.description=f.target.value});const u=document.getElementById("eadmin-s-audio-url");u&&(u.oninput=f=>{n.audioUrl=f.target.value});const r=document.getElementById("eadmin-btn-exam-audio"),d=document.getElementById("eadmin-exam-audio-input");r&&d&&(r.onclick=()=>d.click(),d.onchange=async f=>{const y=f.target.files?.[0];if(y){r.disabled=!0,r.textContent="\u0110ang t\u1EA3i...";try{const A=await e.uploadFileToServer(y);n.audioUrl=A.url,e.render(),e.showToast("\u0110\xE3 t\u1EA3i file nghe cho \u0111\u1EC1 thi!","success")}catch(A){r.disabled=!1,r.textContent="T\u1EA3i file nghe",e.showToast(A?.message||"L\u1ED7i t\u1EA3i file nghe.","error")}f.target.value=""}});const m=document.getElementById("eadmin-btn-clear-exam-audio");m&&(m.onclick=()=>{n.audioUrl="",e.render()});const c=$e(e,t),h=c?Ae(e,c.id)>0:!1,b=document.getElementById("eadmin-s-duration");b&&(b.oninput=f=>{const y=parseInt(f.target.value||"0",10);!Number.isNaN(y)&&y>=0&&(n.durationMinutes=y)},b.onchange=()=>{h&&c&&Number(c.durationMinutes||0)>0&&n.durationMinutes<c.durationMinutes&&(n.durationMinutes=c.durationMinutes,b.value=String(c.durationMinutes),e.showToast("\u0110\u1EC1 \u0111\xE3 c\xF3 h\u1ECDc sinh l\xE0m b\xE0i, kh\xF4ng \u0111\u01B0\u1EE3c r\xFAt ng\u1EAFn th\u1EDDi gian l\xE0m b\xE0i.","warning"))});const o=document.getElementById("eadmin-s-open-at");o&&(o.onchange=f=>{n.openAt=f.target.value});const T=document.getElementById("eadmin-s-close-at");T&&(T.onchange=f=>{const y=f.target.value;if(h&&c?.closeAt){const A=oe(c.closeAt),x=oe(y);if(A!==null&&x!==null&&x<A){T.value=c.closeAt,n.closeAt=c.closeAt,e.showToast("\u0110\u1EC1 \u0111\xE3 c\xF3 b\xE0i n\u1ED9p, kh\xF4ng \u0111\u01B0\u1EE3c k\xE9o h\u1EA1n n\u1ED9p s\u1EDBm h\u01A1n tr\u01B0\u1EDBc.","warning");return}}n.closeAt=y}),document.querySelectorAll("[data-eadmin-access-mode]").forEach(f=>{f.onclick=()=>{n.accessMode=f.getAttribute("data-eadmin-access-mode")||"all",ge(n),e.render()}}),document.querySelectorAll("[data-eadmin-pick-class]").forEach(f=>{f.onclick=()=>{const y=f.getAttribute("data-eadmin-pick-class");if(!y)return;const A=Array.isArray(n.targetClasses)?n.targetClasses:[],x=A.findIndex(q=>q.toUpperCase()===y.toUpperCase());x>=0?A.splice(x,1):A.push(y),n.targetClasses=A,ge(n),e.render()}});const v=()=>{document.querySelectorAll("[data-eadmin-pick-stu]").forEach(f=>{f.onchange=()=>{const y=f.getAttribute("data-eadmin-pick-stu");if(!y)return;const A=Array.isArray(n.allowedStudentCodes)?n.allowedStudentCodes:[],x=A.findIndex(L=>L.toUpperCase()===y.toUpperCase());f.checked&&x<0?A.push(y):!f.checked&&x>=0&&A.splice(x,1),n.allowedStudentCodes=A,ge(n);const q=document.querySelector(".eadmin-stu-picker-wrap .eadmin-callout-warn");q&&(q.innerHTML=`\u0110\xE3 ch\u1ECDn <strong>${A.length} h\u1ECDc sinh</strong> \u0111\u01B0\u1EE3c ph\xE9p l\xE0m \u0111\u1EC1 thi n\xE0y.`)}})},p=document.getElementById("eadmin-stu-pick-search");p&&(p.oninput=f=>{t._stuPickSearch=f.target.value;const y=document.querySelector(".eadmin-student-picker");if(!y)return;const A=String(t._stuPickSearch||"").trim().toLowerCase(),x=Array.isArray(e.appState?.data?.students)?e.appState.data.students:[],q=Array.isArray(n.allowedStudentCodes)?n.allowedStudentCodes:[],L=x.filter(_=>!A||`${_.name||""} ${_.code||""} ${_.className||""}`.toLowerCase().includes(A));y.innerHTML=L.length===0?'<p class="eadmin-field-hint">Kh\xF4ng c\xF3 h\u1ECDc sinh n\xE0o kh\u1EDBp t\u1EEB kh\xF3a.</p>':L.slice(0,60).map(_=>{const H=q.some(K=>K.toUpperCase()===String(_.code||"").toUpperCase());return`
                    <label class="eadmin-student-check-row">
                      <span class="flex items-center gap-2.5 min-w-0">
                        <input type="checkbox" data-eadmin-pick-stu="${g(e,_.code)}" ${H?"checked":""} />
                        <span class="truncate"><strong>${g(e,_.name)}</strong> \xB7 ${g(e,_.code)}</span>
                      </span>
                      <span class="text-xs shrink-0" style="color:var(--eadmin-muted)">${g(e,_.className||"")}</span>
                    </label>
                  `}).join(""),v()}),v();const k=document.getElementById("eadmin-sw-lab-logout");k&&(k.onclick=()=>{n.computerLabAutoLogout=!n.computerLabAutoLogout,e.render()});const w=document.getElementById("eadmin-s-max-attempts");w&&(w.oninput=f=>{const y=parseInt(f.target.value||"0",10);n.maxAttempts=Number.isNaN(y)||y<0?0:y});const S=document.getElementById("eadmin-s-password");S&&(S.oninput=f=>{n.password=f.target.value}),document.querySelectorAll('input[name="eadmin-proctor"]').forEach(f=>{f.onchange=()=>{f.checked&&(n.proctorMode=f.value==="fullscreen"?"fullscreen":"off",e.render())}});const I=(f,y)=>{const A=document.getElementById(f);A&&(A.onclick=()=>{n[y]=!n[y],e.render()})};I("eadmin-sw-verify","requireStudentVerify"),I("eadmin-sw-app-only","appOnly"),I("eadmin-sw-shuffle","shuffleQuestions"),I("eadmin-sw-hide-groups","hideGroupTitles"),I("eadmin-sw-explain","showExplanations"),I("eadmin-sw-leaderboard","showLeaderboard"),I("eadmin-sw-sync-course","autoSyncCourseProgress"),document.querySelectorAll('input[name="eadmin-reveal-score"]').forEach(f=>{f.onchange=()=>{f.checked&&(n.revealScoreMode=f.value,e.render())}}),document.querySelectorAll('input[name="eadmin-reveal-answers"]').forEach(f=>{f.onchange=()=>{f.checked&&(n.revealAnswersMode=f.value,n.revealAnswers=f.value==="immediate",e.render())}});const B=document.getElementById("eadmin-s-score-policy");B&&(B.onchange=f=>{n.scorePolicy=f.target.value||"highest"});const U=document.getElementById("eadmin-btn-step3-back");U&&(U.onclick=()=>{t.step=2,e.render()});const $=document.getElementById("eadmin-btn-save-draft");$&&($.onclick=()=>Ce(e,t,"draft","\u0110\xE3 l\u01B0u b\u1EA3n nh\xE1p \u0111\u1EC1 thi.",!1));const D=document.getElementById("eadmin-btn-step3-next");D&&(D.onclick=async()=>{String(n.title||"").trim()||(n.title=n._sourceFileName||"\u0110\u1EC1 ki\u1EC3m tra Ti\u1EBFng Anh m\u1EDBi"),de(e,t,z(n)),await e.saveState(!0),t.step=4,typeof e.persistSession=="function"&&e.persistSession(),e.render()})}function wt(e,t){const n=t.draft;if(!n)return;const a=Se(n.id),i=document.getElementById("eadmin-btn-edit-settings");i&&(i.onclick=()=>{t.step=3,e.render()});const s=document.getElementById("eadmin-btn-copy-link"),l=document.getElementById("eadmin-btn-copy-icon"),u=document.getElementById("eadmin-share-url-input");s&&(s.onclick=()=>Ee(e,a)),l&&(l.onclick=()=>Ee(e,a)),u&&(u.onclick=()=>u.select());const r=document.getElementById("eadmin-btn-dl-qr");r&&(r.onclick=async()=>{if(!N.MS_MAI_EXAM_IO?.downloadQrCodePng){e.showToast("Ch\u1EE9c n\u0103ng t\u1EA3i m\xE3 QR ch\u01B0a s\u1EB5n s\xE0ng.","error");return}try{const p=String(n.title||"de-thi").toLowerCase().replace(/[^a-z0-9]+/gi,"-").replace(/^-+|-+$/g,"").slice(0,32)||"de-thi";await N.MS_MAI_EXAM_IO.downloadQrCodePng(a,`qr-${p}.png`,512),e.showToast("\u0110\xE3 t\u1EA3i \u1EA3nh m\xE3 QR!","success")}catch(p){e.showToast(p?.message||"Kh\xF4ng th\u1EC3 t\u1EA3i \u1EA3nh m\xE3 QR.","error")}});const d=document.getElementById("eadmin-btn-send-remind");d&&(d.onclick=async()=>{if(!t._isReminding){t._isReminding=!0,e.render();try{const p=de(e,t,z(n));await e.saveState(!0);const k=p.accessMode==="class"?(p.targetClasses||[]).join(", "):p.accessMode==="all"?"T\u1EA5t c\u1EA3 l\u1EDBp":"",w=p.accessMode==="students"?p.allowedStudentCodes||[]:[],S=`C\xF4 Mai \u0111\xE3 giao \u0111\u1EC1 thi "${p.title}" (${p.questions.length} c\xE2u, ${p.durationMinutes>0?`${p.durationMinutes} ph\xFAt`:"kh\xF4ng gi\u1EDBi h\u1EA1n gi\u1EDD"}). C\xE1c em m\u1EDF m\u1EE5c \u0110\u1EC1 thi \u0111\u1EC3 l\xE0m b\xE0i nh\xE9!`,I=await Je(e,"/api/exam/remind",{examId:p.id,targetClass:k,studentCodes:w,message:S});!I||!I.ok?e.showToast(I?.error||"Kh\xF4ng th\u1EC3 g\u1EEDi th\xF4ng b\xE1o l\xFAc n\xE0y.","error"):(e.appState.data&&(Array.isArray(I.examReminders)?e.appState.data.examReminders=I.examReminders:(e.appState.data.examReminders=Array.isArray(e.appState.data.examReminders)?e.appState.data.examReminders:[],I.reminder&&e.appState.data.examReminders.unshift(I.reminder))),e.showToast(`\u0110\xE3 g\u1EEDi th\xF4ng b\xE1o \u0111\u1EC1 thi t\u1EDBi ${ue(e,p)}!`,"success"))}catch(p){e.showToast(p?.message||"L\u1ED7i g\u1EEDi th\xF4ng b\xE1o.","error")}finally{t._isReminding=!1,e.render()}}});const m=document.getElementById("eadmin-btn-preview-student");m&&(m.onclick=async()=>{const p=de(e,t,z(n));await e.saveState(!0),typeof e.openExamLobby=="function"?e.openExamLobby(p.id,"info"):typeof e.startExam=="function"&&e.startExam(p.id)});const c=document.getElementById("eadmin-course-unit-select");c&&(c.onchange=p=>{t._selectedCourseUnit=p.target.value});const h=document.getElementById("eadmin-btn-add-to-course");h&&(h.onclick=async()=>{const p=c?.value||t._selectedCourseUnit||"",[k,w]=p.split(":::"),I=(e.appState?.data?.courses||[]).find(y=>y.id===k);if(!I){e.showToast("Vui l\xF2ng ch\u1ECDn kh\xF3a h\u1ECDc h\u1EE3p l\u1EC7.","warning");return}const B=de(e,t,z(n));Array.isArray(I.units)||(I.units=[]);let U=w==="__new_unit__"?null:I.units.find(y=>y.id===w);if(U||(U={id:`unit-${Date.now()}`,title:"UNIT 1",visible:!0,items:[]},I.units.push(U)),Array.isArray(U.items)||(U.items=[]),U.items.some(y=>y.type==="exam"&&y.examId===B.id)){e.showToast(`\u0110\u1EC1 "${B.title}" \u0111\xE3 n\u1EB1m trong ${I.title} \xB7 ${U.title}.`,"info");return}U.items.push({id:`item-${Date.now()}-${Math.floor(Math.random()*1e3)}`,type:"exam",title:B.title,duration:B.durationMinutes>0?`${B.durationMinutes} ph\xFAt`:"Kh\xF4ng gi\u1EDBi h\u1EA1n",questionCount:B.questions.length,examId:B.id,dueDate:B.closeAt||"",maxAttempts:B.maxAttempts||0,required:!0,visible:!0,url:"",rawContent:B.description||"",content:"",attachment:null});const D=[];I.units.forEach(y=>{y.visible!==!1&&(y.items||[]).forEach(A=>{A.visible!==!1&&D.push({id:A.id,title:A.title,duration:A.duration||"15 ph\xFAt",rawContent:A.rawContent||"",content:A.content||"",attachment:A.attachment||null,type:A.type,examId:A.examId||"",url:A.url||""})})}),I.lessons=D,await e.saveState()&&e.showToast(`\u0110\xE3 th\xEAm \u0111\u1EC1 v\xE0o ${I.title} \xB7 ${U.title}!`,"success")});const b=document.getElementById("eadmin-btn-print-exam");b&&(b.onclick=()=>{if(!N.MS_MAI_EXAM_IO?.printExamWithAnswerSheet){e.showToast("Ch\u1EE9c n\u0103ng in \u0111\u1EC1 ch\u01B0a s\u1EB5n s\xE0ng.","error");return}try{N.MS_MAI_EXAM_IO.printExamWithAnswerSheet(ke(n,z(n)))}catch(p){e.showToast(p?.message||"Kh\xF4ng th\u1EC3 m\u1EDF c\u1EEDa s\u1ED5 in \u0111\u1EC1.","warning")}});const o=document.getElementById("eadmin-btn-export-word");o&&(o.onclick=async()=>{if(!N.MS_MAI_EXAM_IO?.exportExamToWord){e.showToast("Ch\u1EE9c n\u0103ng xu\u1EA5t Word ch\u01B0a s\u1EB5n s\xE0ng.","error");return}try{await N.MS_MAI_EXAM_IO.exportExamToWord(ke(n,z(n))),e.showToast("\u0110\xE3 xu\u1EA5t file Word \u0111\u1EC1 thi!","success")}catch(p){e.showToast(p?.message||"Kh\xF4ng th\u1EC3 xu\u1EA5t file Word.","error")}});const T=document.getElementById("eadmin-btn-finish-draft");T&&(T.onclick=()=>Ce(e,t,"draft","\u0110\xE3 l\u01B0u \u0111\u1EC1 thi \u1EDF tr\u1EA1ng th\xE1i B\u1EA3n nh\xE1p.",!0));const v=document.getElementById("eadmin-btn-finish-publish");v&&(v.onclick=()=>Ce(e,t,"published","\u0110\xE3 xu\u1EA5t b\u1EA3n \u0111\u1EC1 thi th\xE0nh c\xF4ng! H\u1ECDc sinh c\xF3 th\u1EC3 v\xE0o l\xE0m b\xE0i ngay.",!0))}function kt(e,t){const n=document.getElementById("eadmin-btn-back-list");n&&(n.onclick=()=>{t.view="list",t.openMenuExamId=null,typeof e.persistSession=="function"&&e.persistSession(),e.render()}),document.querySelectorAll("[data-eadmin-goto-step]").forEach(a=>{a.onclick=()=>{const i=parseInt(a.getAttribute("data-eadmin-goto-step"),10);!Number.isInteger(i)||i<1||i>4||i>1&&!(t.draft?.questions?.length>0)||(t.step=i,i===4&&(de(e,t,z(t.draft)),e.saveState(!0)),e.render())}})}function St(e){const t=qe(e);if(ie&&(document.removeEventListener("click",ie),ie=null),t.view==="wizard"){kt(e,t),t.step===1?vt(e,t):t.step===2?bt(e,t):t.step===3?yt(e,t):t.step===4&&wt(e,t);return}ft(e,t),t.openMenuExamId&&(ie=n=>{n.target.closest(".eadmin-more-wrap")||(t.openMenuExamId=null,document.removeEventListener("click",ie),ie=null,e.render())},document.addEventListener("click",ie))}N.MS_MAI_EXAM_STUDIO={createInitialState:Me,render:ut,bind:St}})(window);
