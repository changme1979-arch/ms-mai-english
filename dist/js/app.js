(function(B){const fn="ms_mai_session_v2",bn="ms_mai_theme_prefs_v1",vn="ms_mai_user_settings_v1",yn="ms_mai_course_progress_v1",Ja="1077738374736-g5n01kbo8b7jdkgfbu1mp4fjv41sks9f.apps.googleusercontent.com",yr=["/js/parser.js","/js/exam-studio.js","/js/accounts-studio.js","/js/public-html-studio.js"],xr=["https://unpkg.com/jszip@3.10.1/dist/jszip.min.js","https://unpkg.com/docx-preview@0.3.3/dist/docx-preview.min.js","https://unpkg.com/mammoth@1.8.0/mammoth.browser.min.js"],xn=new Map;let kn=null,wn=null;function Xa(t){if(xn.has(t))return xn.get(t);const n=new Promise((a,i)=>{const r=Array.from(document.scripts||[]).find(c=>c.getAttribute("src")===t||c.src===t);if(r&&r.dataset.loaded==="1"){a();return}const s=document.createElement("script");s.src=t,s.async=!1,s.onload=()=>{s.dataset.loaded="1",a()},s.onerror=()=>{xn.delete(t),s.remove(),i(new Error(`Kh\xF4ng th\u1EC3 t\u1EA3i t\u1EC7p h\u1ED7 tr\u1EE3: ${t}`))},document.head.appendChild(s)});return xn.set(t,n),n}function Za(){return!!(B.MS_MAI_PARSER&&B.MS_MAI_EXAM_STUDIO&&B.MS_MAI_ACCOUNTS_STUDIO&&B.MS_MAI_PUBLIC_HTML_STUDIO)}function Qa(){!e.examStudio&&B.MS_MAI_EXAM_STUDIO&&(e.examStudio=B.MS_MAI_EXAM_STUDIO.createInitialState()),!e.accountsStudio&&B.MS_MAI_ACCOUNTS_STUDIO&&(e.accountsStudio=B.MS_MAI_ACCOUNTS_STUDIO.createInitialState()),!e.publicHtmlStudio&&B.MS_MAI_PUBLIC_HTML_STUDIO&&(e.publicHtmlStudio=B.MS_MAI_PUBLIC_HTML_STUDIO.createInitialState())}async function Qn(){return!e.sessionToken||e.currentUser?.role!=="teacher"?!1:Za()?(Qa(),!0):(kn||(kn=Promise.all(yr.map(t=>Xa(t))).then(()=>(Qa(),!0)).catch(t=>{throw kn=null,t})),kn)}async function Yn(){return B.JSZip&&B.docx&&B.mammoth?!0:(wn||(wn=Promise.all(xr.map(t=>Xa(t))).then(()=>!0).catch(t=>{throw wn=null,t})),wn)}let Sn=!1,yt=null,Me=null;const $n={},ea={},ta={};function Ce(){if(Sn)return!0;try{if(/(?:^|;\s*)ms_mai_cookie_consent=declined(?:;|$)/.test(document.cookie||"")||sessionStorage.getItem("ms_mai_cookie_consent")==="declined"||localStorage.getItem("ms_mai_cookie_consent")==="declined")return!0}catch{}return!1}function Ya(){try{[vn,bn,yn,fn,"ms_mai_cookie_consent"].forEach(n=>localStorage.removeItem(n));const t=[];for(let n=0;n<localStorage.length;n+=1){const a=localStorage.key(n);a&&(a.startsWith("ms_mai_exam_reminders_read_v1:")||a.startsWith("ms_mai_html_app_v1:"))&&t.push(a)}t.forEach(n=>localStorage.removeItem(n))}catch{}}const xt=[.6,.8,1,1.3,1.6];function kt(t){const n=Number(t);if(!Number.isFinite(n))return 1;if(xt.includes(n))return n;let a=xt[0],i=Math.abs(n-a);for(let r=1;r<xt.length;r+=1){const s=Math.abs(n-xt[r]);s<i&&(i=s,a=xt[r])}return a}function Cn(t){const n=Number(t);return Number.isFinite(n)?`${n===1?"1.0":n}x`:"1.0x"}const De={colorMode:"light",fontScale:"normal",sidebarDefaultExpanded:!0,reducedMotion:!1,workspaceBgEnabled:!0,ttsAccent:"en-US",ttsRate:1,examAutoAdvance:!1,examConfirmSubmit:!0,heroBgMode:"bus"};function re(){if(Ce())return{...De,...yt||{}};try{const t=localStorage.getItem(vn);if(!t)return{...De};const n=JSON.parse(t)||{},a=n.colorMode==="dark"?"dark":"light",i=["normal","large","xlarge"].includes(n.fontScale)?n.fontScale:De.fontScale,r=n.ttsAccent==="en-GB"?"en-GB":"en-US",s=n.ttsRate===void 0||n.ttsRate===null?De.ttsRate:kt(n.ttsRate),c=n.heroBgMode==="gate"?"gate":n.heroBgMode==="campus"?"campus":"bus";return{colorMode:a,fontScale:i,sidebarDefaultExpanded:n.sidebarDefaultExpanded===void 0?De.sidebarDefaultExpanded:!!n.sidebarDefaultExpanded,reducedMotion:!!n.reducedMotion,workspaceBgEnabled:n.workspaceBgEnabled!==!1,ttsAccent:r,ttsRate:s,examAutoAdvance:!!n.examAutoAdvance,examConfirmSubmit:n.examConfirmSubmit!==!1,heroBgMode:c}}catch{return{...De}}}function ve(t={}){const n={...re(),...t};if(yt=n,!Ce())try{localStorage.setItem(vn,JSON.stringify(n))}catch{}return na(n)}function na(t=null){const n=t||re();return document.documentElement.setAttribute("data-color-mode",n.colorMode==="dark"?"dark":"light"),document.documentElement.setAttribute("data-workspace-bg",n.workspaceBgEnabled===!1?"solid":"image"),n.fontScale==="large"||n.fontScale==="xlarge"?document.documentElement.setAttribute("data-font-scale",n.fontScale):document.documentElement.removeAttribute("data-font-scale"),n.reducedMotion?document.documentElement.setAttribute("data-reduced-motion","1"):document.documentElement.removeAttribute("data-reduced-motion"),n}const st=[{id:"cobalt",name:"Xanh \u0110\u1EA1i D\u01B0\u01A1ng",subtitle:"S\u1EAFc xanh h\u1ECDc thu\u1EADt t\u01B0\u01A1i s\xE1ng, r\xF5 n\xE9t & t\u1EADp trung.",railGrad:"linear-gradient(180deg, #0E345A 0%, #155E94 100%)",primary:"#155E94",soft:"#E8F2FC",workspace:"#F5F7FB"},{id:"emerald",name:"Ng\u1ECDc L\u1EE5c B\u1EA3o",subtitle:"S\u1EAFc ng\u1ECDc l\u1EE5c b\u1EA3o d\u1ECBu m\u1EAFt v\u1EDBi n\u1EC1n \u0111\u1ED3i c\u1ECF m\xE2y xanh, d\u1EC5 \u0111\u1ECDc & th\u01B0 th\xE1i.",railGrad:"linear-gradient(180deg, #0D351E 0%, #15803D 100%)",primary:"#15803D",soft:"#D5ECDD",workspace:"#CFE7D7"},{id:"crimson",name:"H\u1ED3ng Ng\u1ECDc",subtitle:"S\u1EAFc \u0111\u1ECF h\u1ED3ng ng\u1ECDc h\u1ECDc thu\u1EADt \u1EA5m \xE1p, n\u1ED5i b\u1EADt & truy\u1EC1n c\u1EA3m h\u1EE9ng.",railGrad:"linear-gradient(180deg, #5C0E18 0%, #9E1B2A 100%)",primary:"#B41625",soft:"#FCE8EC",workspace:"#FAF4F5"}],aa=[{phrase:"Hit the books",phonetic:"/h\u026At \xF0\u0259 b\u028Aks/",tag:"Idiom \xB7 H\u1ECDc t\u1EADp",meaning:"B\u1EAFt \u0111\u1EA7u h\u1ECDc b\xE0i ch\u0103m ch\u1EC9, \xF4n thi nghi\xEAm t\xFAc.",example:"Finals are next week, so it is time to hit the books!",exampleVi:"Tu\u1EA7n sau thi cu\u1ED1i k\u1EF3 r\u1ED3i, \u0111\u1EBFn l\xFAc c\xE0y s\xE1ch th\xF4i n\xE0o!"},{phrase:"Break a leg",phonetic:"/bre\u026Ak \u0259 le\u0261/",tag:"Idiom \xB7 C\u1ED5 v\u0169",meaning:"Ch\xFAc may m\u1EAFn, thi c\u1EED ho\u1EB7c bi\u1EC3u di\u1EC5n th\u1EADt th\xE0nh c\xF4ng.",example:"You have prepared so well for the speaking test \u2014 break a leg!",exampleVi:"B\u1EA1n chu\u1EA9n b\u1ECB cho b\xE0i thi n\xF3i k\u1EF9 l\u1EAFm r\u1ED3i \u2014 ch\xFAc thi th\u1EADt t\u1ED1t nh\xE9!"},{phrase:"Over the moon",phonetic:"/\u02C8\u0259\u028Av\u0259 \xF0\u0259 mu\u02D0n/",tag:"Idiom \xB7 C\u1EA3m x\xFAc",meaning:"Vui s\u01B0\u1EDBng t\u1ED9t \u0111\u1ED9, h\u1EA1nh ph\xFAc nh\u01B0 bay l\xEAn t\u1EADn m\xE2y xanh.",example:"Lan was over the moon when she scored 9.6 in English.",exampleVi:"Lan vui nh\u01B0 l\xEAn m\xE2y khi \u0111\u1EA1t 9,6 \u0111i\u1EC3m m\xF4n Ti\u1EBFng Anh."},{phrase:"A piece of cake",phonetic:"/\u0259 pi\u02D0s \u0259v ke\u026Ak/",tag:"Idiom \xB7 Giao ti\u1EBFp",meaning:"D\u1EC5 nh\u01B0 \u0103n b\xE1nh, vi\u1EC7c r\u1EA5t nh\u1EB9 nh\xE0ng kh\xF4ng c\xF3 g\xEC kh\xF3.",example:"After practicing with Ms. Mai, conditional sentences feel like a piece of cake.",exampleVi:"Sau khi luy\u1EC7n c\xF9ng c\xF4 Mai, c\xE2u \u0111i\u1EC1u ki\u1EC7n th\u1EA5y d\u1EC5 nh\u01B0 \u0103n b\xE1nh."},{phrase:"Burn the midnight oil",phonetic:"/b\u025C\u02D0n \xF0\u0259 \u02C8m\u026Adna\u026At \u0254\u026Al/",tag:"Idiom \xB7 N\u1ED7 l\u1EF1c",meaning:"Th\u1EE9c khuya \u0111\xE8n s\xE1ch, h\u1ECDc b\xE0i ho\u1EB7c l\xE0m vi\u1EC7c mi\u1EC7t m\xE0i.",example:"Many 12th graders burn the midnight oil before the national exam.",exampleVi:"Nhi\u1EC1u b\u1EA1n l\u1EDBp 12 th\u1EE9c khuya mi\u1EC7t m\xE0i tr\u01B0\u1EDBc k\u1EF3 thi THPT Qu\u1ED1c gia."},{phrase:"Once in a blue moon",phonetic:"/w\u028Cns \u026An \u0259 blu\u02D0 mu\u02D0n/",tag:"Idiom \xB7 T\u1EA7n su\u1EA5t",meaning:"Hi\u1EBFm khi x\u1EA3y ra, n\u0103m th\xEC m\u01B0\u1EDDi h\u1ECDa m\u1EDBi c\xF3 m\u1ED9t l\u1EA7n.",example:"We get a surprise vocabulary game once in a blue moon.",exampleVi:"Hi\u1EBFm hoi l\u1EAFm l\u1EDBp m\xECnh m\u1EDBi c\xF3 m\u1ED9t tr\xF2 ch\u01A1i t\u1EEB v\u1EF1ng b\u1EA5t ng\u1EDD."}],ia=[{question:'Tr\u01B0\u1EDBc khi b\u1EA1n th\xE2n b\u01B0\u1EDBc v\xE0o ph\xF2ng thi Ti\u1EBFng Anh, b\u1EA1n n\xF3i "Break a leg!" c\xF3 ngh\u0129a l\xE0 g\xEC?',options:["C\u1EA9n th\u1EADn k\u1EBBo ng\xE3 c\u1EA7u thang","Ch\xFAc b\u1EA1n thi th\u1EADt t\u1ED1t & may m\u1EAFn!","Nh\u1EDB mang theo m\xE1y t\xEDnh b\u1ECF t\xFAi","L\xE0m b\xE0i th\u1EADt nhanh nh\xE9"],answerIndex:1,explain:'"Break a leg" l\xE0 th\xE0nh ng\u1EEF ch\xFAc may m\u1EAFn n\u1ED5i ti\u1EBFng tr\u01B0\u1EDBc k\u1EF3 thi ho\u1EB7c bu\u1ED5i bi\u1EC3u di\u1EC5n.'},{question:"N\u1EBFu m\u1ED9t \u0111\u1EC1 \u0111\u1ECDc hi\u1EC3u r\u1EA5t d\u1EC5, b\u1EA1n c\xF3 th\u1EC3 mi\xEAu t\u1EA3 n\xF3 l\xE0...",options:["A cup of tea","A piece of cake","Under the weather","On the fence"],answerIndex:1,explain:'"A piece of cake" d\xF9ng \u0111\u1EC3 ch\u1EC9 vi\u1EC7c g\xEC \u0111\xF3 c\u1EF1c k\u1EF3 d\u1EC5 d\xE0ng ("d\u1EC5 nh\u01B0 \u0103n b\xE1nh").'},{question:'T\u1EEB n\xE0o \u0111i\u1EC1n \u0111\xFAng v\xE0o c\xE2u: "My sister is _______ the moon about her scholarship!"',options:["under","beside","over","behind"],answerIndex:2,explain:'"Over the moon" = c\u1EF1c k\u1EF3 h\u1EA1nh ph\xFAc, vui s\u01B0\u1EDBng t\u1ED9t \u0111\u1ED9.'},{question:'Ph\xE2n bi\u1EC7t nhanh: \u0110\u1ED9ng t\u1EEB n\xE0o \u0111i v\u1EDBi "the midnight oil" \u0111\u1EC3 ch\u1EC9 vi\u1EC7c th\u1EE9c khuya h\u1ECDc b\xE0i?',options:["Light","Burn","Boil","Pour"],answerIndex:1,explain:'C\u1EE5m chu\u1EA9n THPT l\xE0 "burn the midnight oil" (th\u1EAFp d\u1EA7u \u0111\u1ED1t \u0111\xE8n l\xFAc n\u1EEDa \u0111\xEAm).'},{question:'Ch\u1ECDn \u0111\xE1p \xE1n \u0111\xFAng: "Look! It\u2019s time to _______ the books for Friday\u2019s quiz."',options:["hit","kick","throw","touch"],answerIndex:0,explain:'"Hit the books" ngh\u0129a l\xE0 b\u1EAFt \u0111\u1EA7u ng\u1ED3i v\xE0o b\xE0n h\u1ECDc ch\u0103m ch\u1EC9.'},{question:'S\u1EF1 ki\u1EC7n x\u1EA3y ra "once in a blue moon" ngh\u0129a l\xE0...',options:["X\u1EA3y ra v\xE0o m\u1ED7i t\u1ED1i r\u1EB1m","X\u1EA3y ra h\u1EB1ng ng\xE0y","R\u1EA5t hi\u1EBFm khi x\u1EA3y ra","Ch\u01B0a bao gi\u1EDD x\u1EA3y ra"],answerIndex:2,explain:'"Once in a blue moon" m\xF4 t\u1EA3 \u0111i\u1EC1u hi\u1EBFm hoi, r\u1EA5t \xEDt khi x\u1EA3y ra.'}],e={data:null,theme:"cobalt",settingsSection:"appearance",settingsMobileView:"list",settingsSearch:"",screen:"welcome",studentTab:"home",teacherTab:"students",teacherSelectedClass:"",studentsSubTab:"roster",teacherRosterFolderOpen:!1,teacherRosterPage:1,teacherCodesPage:1,teacherGradeExamFilter:"all",examLobbyId:null,examLobbyView:"info",examShowQMap:!1,sidebarExpanded:re().sidebarDefaultExpanded,currentUser:null,sessionToken:"",previewingAsStudent:!1,previewStudentCode:"",showPassword:!1,loginCode:"",loginError:"",loginSubmitting:!1,socialFlow:null,heroBgMode:re().heroBgMode||"bus",loginBgMode:re().heroBgMode||"bus",dailySparkIndex:0,dailyQuizIndex:0,dailyQuizSelected:null,dailyQuizBonusXp:0,materialFilter:"T\u1EA5t c\u1EA3",materialSearch:"",materialUploadStep:1,materialUploadMode:"",materialTitle:"",materialCategory:"T\xE0i li\u1EC7u",materialSelectedClasses:[],materialHtmlCode:"",materialDriveUrl:"",materialDriveConfirmed:!1,materialShowNotes:!1,materialNotes:"",materialStepError:"",teacherMaterialSearch:"",courseSubTab:"list",courseEditingId:null,courseTitleDraft:"",courseSubDraft:"",courseSelectedClasses:[],courseDraftLessons:[],courseEditingLessonIdx:-1,courseLessonTitleDraft:"",courseLessonContentDraft:"",courseLessonAttachmentDraft:null,courseShowAttachPanel:!1,courseAttachMode:"choice",courseAttachDriveInput:"",courseAttachError:"",courseFormError:"",courseStudioTab:"content",courseStudioView:"hub",courseStudioReturnView:"hub",courseStudioTopicIdx:0,courseStudioItemTypeFilter:"all",courseStudioEditorStep:1,courseStudioProgressClassFilter:"ALL",courseStudioProgressNeedsRemindOnly:!1,courseStudioRenamingTopic:!1,courseStudioDraft:null,courseStudioExpandedUnits:{},courseStudioSelectedUnitIdx:0,courseStudioSelectedItemIdx:0,courseStudioItemDraft:null,courseStudioItemSnapshot:null,courseStudioShowClassPicker:!1,courseStudioEditingUnitIdx:-1,courseJourneyCourseId:null,courseJourneyTab:"journey",courseJourneyExpandedUnits:{},courseJourneySelectedDay:null,courseJourneyPreviewMode:!1,courseJourneyReturnTarget:"list",courseExamReturnContext:null,examFilter:"all",activeExam:null,countdownTimerId:null,teacherExamSubTab:"word",parsedPreview:null,examStudio:B.MS_MAI_EXAM_STUDIO?B.MS_MAI_EXAM_STUDIO.createInitialState():null,accountsStudio:B.MS_MAI_ACCOUNTS_STUDIO?B.MS_MAI_ACCOUNTS_STUDIO.createInitialState():null,publicHtmlStudio:B.MS_MAI_PUBLIC_HTML_STUDIO?B.MS_MAI_PUBLIC_HTML_STUDIO.createInitialState():null,pendingExamDeepLink:"",speechState:{playing:!1,lastText:""}};let wt=null,Pt=null,rt=null,ze=null,En=null,Tn=null,me=null,ae=null,ot=null,St=!1,je=null,he=!1,$t=!1,ei=null,Ue=null,He=null,Ft=!1,In=!1;const k={logoBook:'<img src="/assets/logo-mai.png" alt="Ms. Mai Huynh English" class="w-full h-full object-contain" />',login:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15m3 0 3-3m0 0-3-3m3 3H9"/></svg>',home:'<svg viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5 shrink-0" aria-hidden="true"><path d="M11.47 3.84a.75.75 0 0 1 1.06 0l8.69 8.69a.75.75 0 1 0 1.06-1.06l-8.689-8.69a2.25 2.25 0 0 0-3.182 0l-8.69 8.69a.75.75 0 0 0 1.061 1.06l8.69-8.69Z"/><path d="m12 5.432 8.159 8.159c.03.03.06.058.091.086v6.198c0 1.035-.84 1.875-1.875 1.875H15a.75.75 0 0 1-.75-.75v-4.5a.75.75 0 0 0-.75-.75h-3a.75.75 0 0 0-.75.75V21a.75.75 0 0 1-.75.75H5.625a1.875 1.875 0 0 1-1.875-1.875v-6.198a2.29 2.29 0 0 0 .091-.086L12 5.432Z"/></svg>',doc:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z"/></svg>',exam:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"/></svg>',gradCap:'<svg viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5 shrink-0" aria-hidden="true"><path d="M11.7 2.805a.75.75 0 0 1 .6 0A60.65 60.65 0 0 1 22.83 8.72a.75.75 0 0 1-.231 1.337 49.948 49.948 0 0 0-9.902 3.912l-.003.002c-.114.06-.227.119-.34.18a.75.75 0 0 1-.707 0A50.88 50.88 0 0 0 7.5 12.173v-.224c0-.131.067-.248.172-.311a54.615 54.615 0 0 1 4.653-2.52.75.75 0 0 0-.65-1.352 56.123 56.123 0 0 0-4.78 2.589 1.858 1.858 0 0 0-.859 1.228 49.803 49.803 0 0 0-4.634-1.527.75.75 0 0 1-.231-1.337A60.653 60.653 0 0 1 11.7 2.805Z"/><path d="M13.06 15.473a48.45 48.45 0 0 1 7.666-3.282c.134 1.414.22 2.843.255 4.284a.75.75 0 0 1-.46.711 47.87 47.87 0 0 0-8.105 4.342.75.75 0 0 1-.832 0 47.87 47.87 0 0 0-8.104-4.342.75.75 0 0 1-.461-.71c.035-1.442.121-2.87.255-4.286.921.304 1.83.634 2.726.99v1.27a1.5 1.5 0 0 0-.14 2.508c-.09.38-.222.753-.397 1.11.452.213.901.434 1.346.66a6.727 6.727 0 0 0 .551-1.608 1.5 1.5 0 0 0 .14-2.67v-.645a48.549 48.549 0 0 1 3.44 1.667 2.25 2.25 0 0 0 2.12 0Z"/></svg>',chart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z"/></svg>',users:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z"/></svg>',folder:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M2.25 12.75V12A2.25 2.25 0 0 1 4.5 9.75h15A2.25 2.25 0 0 1 21.75 12v.75m-8.69-6.44-2.12-2.12a1.5 1.5 0 0 0-1.061-.44H4.5A2.25 2.25 0 0 0 2.25 6v12a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9a2.25 2.25 0 0 0-2.25-2.25h-5.379a1.5 1.5 0 0 1-1.06-.44Z"/></svg>',clipboard:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 0 0 2.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 0 0-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75 2.25 2.25 0 0 0-.1-.664m-5.8 0A2.251 2.251 0 0 1 13.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25ZM6.75 12h.008v.008H6.75V12Zm0 3h.008v.008H6.75V15Zm0 3h.008v.008H6.75V18Z"/></svg>',panelToggle:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6A2.25 2.25 0 0 1 6 3.75h12A2.25 2.25 0 0 1 20.25 6v12A2.25 2.25 0 0 1 18 20.25H6A2.25 2.25 0 0 1 3.75 18V6ZM9.75 3.75v16.5"/></svg>',logout:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M8.25 9V5.25A2.25 2.25 0 0 1 10.5 3h6a2.25 2.25 0 0 1 2.25 2.25v13.5A2.25 2.25 0 0 1 16.5 21h-6a2.25 2.25 0 0 1-2.25-2.25V15m-3 0-3-3m0 0 3-3m-3 3H15"/></svg>',backArrow:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18"/></svg>',calendar:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5"/></svg>',helpCircle:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 5.25h.008v.008H12v-.008Z"/></svg>',flag:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-3.5 h-3.5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 3v1.5M3 21v-6m0 0 2.77-.693a9 9 0 0 1 6.208.682l.108.054a9 9 0 0 0 6.086.71l3.114-.732a48.524 48.524 0 0 1-.005-10.499l-3.11.732a9 9 0 0 1-6.085-.711l-.108-.054a9 9 0 0 0-6.208-.682L3 4.5M3 15V4.5"/></svg>',send:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5"/></svg>',crown:'<svg viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5 shrink-0" aria-hidden="true"><path d="M11.645 3.091a.75.75 0 0 1 1.41 0l2.14 5.568 5.276-2.99a.75.75 0 0 1 1.1.82l-2.14 9.011H4.57l-2.14-9.01a.75.75 0 0 1 1.1-.821l5.276 2.99 2.839-5.568ZM4.5 18.75a.75.75 0 0 1 .75-.75h13.5a.75.75 0 0 1 0 1.5H5.25a.75.75 0 0 1-.75-.75Z"/></svg>',user:'<svg viewBox="0 0 24 24" fill="currentColor" class="w-4 h-4 shrink-0" aria-hidden="true"><path fill-rule="evenodd" d="M7.5 6a4.5 4.5 0 1 1 9 0 4.5 4.5 0 0 1-9 0ZM3.751 20.105a8.25 8.25 0 0 1 16.498 0 .75.75 0 0 1-.437.695A18.683 18.683 0 0 1 12 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 0 1-.437-.695Z" clip-rule="evenodd"/></svg>',lock:'<svg viewBox="0 0 24 24" fill="currentColor" class="w-4 h-4 shrink-0" aria-hidden="true"><path fill-rule="evenodd" d="M12 1.5a5.25 5.25 0 0 0-5.25 5.25v3a3 3 0 0 0-3 3v6.75a3 3 0 0 0 3 3h10.5a3 3 0 0 0 3-3v-6.75a3 3 0 0 0-3-3v-3c0-2.9-2.35-5.25-5.25-5.25Zm3.75 8.25v-3a3.75 3.75 0 1 0-7.5 0v3h7.5Z" clip-rule="evenodd"/></svg>',eye:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"/></svg>',trophy:'<svg viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5 shrink-0" aria-hidden="true"><path fill-rule="evenodd" d="M5.166 2.621v.858c-1.035.148-2.059.33-3.071.543a.75.75 0 0 0-.584.859 6.753 6.753 0 0 0 6.138 5.6 6.73 6.73 0 0 0 2.743 1.346A6.707 6.707 0 0 1 9.279 15H8.54c-1.036 0-1.875.84-1.875 1.875V19.5h-.75a2.25 2.25 0 0 0-2.25 2.25c0 .414.336.75.75.75h15a.75.75 0 0 0 .75-.75 2.25 2.25 0 0 0-2.25-2.25h-.75v-2.625c0-1.036-.84-1.875-1.875-1.875h-.739a6.706 6.706 0 0 1-1.112-3.173 6.73 6.73 0 0 0 2.743-1.347 6.753 6.753 0 0 0 6.139-5.6.75.75 0 0 0-.585-.858 47.077 47.077 0 0 0-3.07-.543V2.62a.75.75 0 0 0-.658-.744 49.22 49.22 0 0 0-6.093-.377c-2.063 0-4.096.128-6.093.377a.75.75 0 0 0-.657.744Z" clip-rule="evenodd"/></svg>',play:'<svg viewBox="0 0 24 24" fill="currentColor" class="w-3.5 h-3.5 shrink-0" aria-hidden="true"><path fill-rule="evenodd" d="M4.5 5.653c0-1.427 1.529-2.33 2.779-1.643l11.54 6.347c1.295.712 1.295 2.573 0 3.286L7.28 19.99c-1.25.687-2.779-.217-2.779-1.643V5.653Z" clip-rule="evenodd"/></svg>',upload:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5m-13.5-9L12 3m0 0 4.5 4.5M12 3v13.5"/></svg>',download:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3"/></svg>',shield:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z"/></svg>',clock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"/></svg>',spark:'<svg viewBox="0 0 24 24" fill="currentColor" class="w-4 h-4 shrink-0" aria-hidden="true"><path d="M11.645 2.09a.75.75 0 0 1 .71 0l1.946 1.072a1.75 1.75 0 0 0 .93.21l2.222-.096a.75.75 0 0 1 .762.596l.478 2.173c.067.305.236.578.477.772l1.737 1.396a.75.75 0 0 1 .183.95l-1.08 1.94a1.75 1.75 0 0 0-.21.93l.096 2.222a.75.75 0 0 1-.596.762l-2.173.478a1.75 1.75 0 0 0-.772.477l-1.396 1.737a.75.75 0 0 1-.95.183l-1.94-1.08a1.75 1.75 0 0 0-.93-.21l-2.222.096a.75.75 0 0 1-.762-.596l-.478-2.173a1.75 1.75 0 0 0-.477-.772L3.13 15.17a.75.75 0 0 1-.183-.95l1.08-1.94a1.75 1.75 0 0 0 .21-.93l-.096-2.222a.75.75 0 0 1 .596-.762l2.173-.478a1.75 1.75 0 0 0 .772-.477l1.396-1.737a.75.75 0 0 1 .95-.183l1.94 1.08a1.75 1.75 0 0 0 .93.21l2.222-.096Z"/></svg>',image:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"/></svg>',bolt:'<svg viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5 shrink-0" aria-hidden="true"><path fill-rule="evenodd" d="M14.615 1.595a.75.75 0 0 1 .359.852L12.982 9.75h7.268a.75.75 0 0 1 .548 1.262l-10.5 11.25a.75.75 0 0 1-1.272-.71l1.992-7.302H3.75a.75.75 0 0 1-.548-1.262l10.5-11.25a.75.75 0 0 1 .913-.143Z" clip-rule="evenodd"/></svg>',settings:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.325.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 0 1 1.37.49l1.296 2.247a1.125 1.125 0 0 1-.26 1.431l-1.003.827c-.293.241-.438.613-.43.992a7.723 7.723 0 0 1 0 .255c-.008.378.137.75.43.991l1.004.827c.424.35.534.955.26 1.43l-1.298 2.247a1.125 1.125 0 0 1-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.47 6.47 0 0 1-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.019-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 0 1-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 0 1-1.369-.49l-1.297-2.247a1.125 1.125 0 0 1 .26-1.431l1.004-.827c.292-.24.437-.613.43-.991a6.932 6.932 0 0 1 0-.255c.007-.38-.138-.751-.43-.992l-1.004-.827a1.125 1.125 0 0 1-.26-1.43l1.297-2.247a1.125 1.125 0 0 1 1.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.086.22-.128.332-.183.582-.495.644-.869l.214-1.28Z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"/></svg>',userOutline:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z"/></svg>',chevronRight:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5"/></svg>',search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"/></svg>',palette:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M4.098 19.902a3.75 3.75 0 0 0 5.304 0l6.401-6.402M6.75 21A3.75 3.75 0 0 1 3 17.25V4.125C3 3.504 3.504 3 4.125 3h5.25c.621 0 1.125.504 1.125 1.125v4.072M6.75 21a3.75 3.75 0 0 0 3.75-3.75V8.197M6.75 21h13.125c.621 0 1.125-.504 1.125-1.125v-5.25c0-.621-.504-1.125-1.125-1.125h-4.072M10.5 8.197l2.88-2.88c.438-.439 1.15-.439 1.59 0l3.712 3.713c.44.44.44 1.152 0 1.59l-2.879 2.88M6.75 17.25h.008v.008H6.75v-.008Z"/></svg>',sliders:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 1 1-3 0m3 0a1.5 1.5 0 1 0-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-9.75 0h9.75"/></svg>',volume:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M19.114 5.636a9 9 0 0 1 0 12.728M16.463 8.288a5.25 5.25 0 0 1 0 7.424M6.75 8.25l4.72-4.72a.75.75 0 0 1 1.28.53v15.88a.75.75 0 0 1-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.009 9.009 0 0 1 2.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75Z"/></svg>',database:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 0v3.75m-16.5-3.75v3.75m16.5 0v3.75C20.25 16.153 16.556 18 12 18s-8.25-1.847-8.25-4.125v-3.75m16.5 0c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125"/></svg>',sparkles:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456ZM16.894 20.567 16.5 21.75l-.394-1.183a2.25 2.25 0 0 0-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 0 0 1.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 0 0 1.423 1.423l1.183.394-1.183.394a2.25 2.25 0 0 0-1.423 1.423Z"/></svg>',moon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z"/></svg>',sun:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z"/></svg>',googleDrive:'<svg viewBox="0 0 87.3 78" class="w-5 h-5 shrink-0" aria-hidden="true"><path d="m6.6 66.85 3.85 6.65c.8 1.4 1.95 2.5 3.3 3.3l13.75-23.8h-27.5c0 1.55.4 3.1 1.2 4.5z" fill="#0066da"/><path d="m43.65 25-13.75-23.8c-1.35.8-2.5 1.9-3.3 3.3l-25.4 44a9.06 9.06 0 0 0-1.2 4.5h27.5z" fill="#00ac47"/><path d="m73.55 76.8c1.35-.8 2.5-1.9 3.3-3.3l1.6-2.75 7.65-13.25c.8-1.4 1.2-2.95 1.2-4.5h-27.502l5.852 11.5z" fill="#ea4335"/><path d="m43.65 25 13.75-23.8c-1.35-.8-2.9-1.2-4.5-1.2h-18.5c-1.6 0-3.15.45-4.5 1.2z" fill="#00832d"/><path d="m59.8 53h-32.3l-13.75 23.8c1.35.8 2.9 1.2 4.5 1.2h50.8c1.6 0 3.15-.45 4.5-1.2z" fill="#2684fc"/><path d="m73.4 26.5-12.7-22c-.8-1.4-1.95-2.5-3.3-3.3l-13.75 23.8 16.15 28h27.45c0-1.55-.4-3.1-1.2-4.5z" fill="#ffba00"/></svg>',codeTag:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5"/></svg>',linkChain:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M13.19 8.688a4.5 4.5 0 0 1 1.242 7.244l-4.5 4.5a4.5 4.5 0 0 1-6.364-6.364l1.757-1.757m13.35-.622 1.757-1.757a4.5 4.5 0 0 0-6.364-6.364l-4.5 4.5a4.5 4.5 0 0 0 1.242 7.244"/></svg>',check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" class="w-3.5 h-3.5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m4.5 12.75 6 6 9-13.5"/></svg>',googleLogo:'<svg viewBox="0 0 24 24" class="w-5 h-5 shrink-0" aria-hidden="true"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.55-.2-2.27H12v4.3h6.45a5.52 5.52 0 0 1-2.39 3.62v3.01h3.87c2.26-2.08 3.56-5.15 3.56-8.66Z"/><path fill="#34A853" d="M12 24c3.24 0 5.96-1.07 7.95-2.91l-3.87-3.01c-1.07.72-2.45 1.14-4.08 1.14-3.14 0-5.8-2.12-6.75-4.97H1.25v3.1A12 12 0 0 0 12 24Z"/><path fill="#FBBC05" d="M5.25 14.25A7.2 7.2 0 0 1 4.87 12c0-.78.14-1.54.38-2.25v-3.1H1.25a12 12 0 0 0 0 10.7l4-3.1Z"/><path fill="#EA4335" d="M12 4.78c1.76 0 3.34.61 4.59 1.8l3.44-3.44C17.95 1.19 15.23 0 12 0A12 12 0 0 0 1.25 6.65l4 3.1C6.2 6.9 8.86 4.78 12 4.78Z"/></svg>',mail:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75"/></svg>',hourglass:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" class="w-7 h-7 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M6.75 3.75h10.5M6.75 20.25h10.5M8.25 3.75v3.364c0 1.242.593 2.41 1.596 3.144L12 12l2.154-1.742a3.9 3.9 0 0 0 1.596-3.144V3.75M8.25 20.25v-3.364c0-1.242.593-2.41 1.596-3.144L12 12l2.154 1.742a3.9 3.9 0 0 1 1.596 3.144v3.364"/></svg>',plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15"/></svg>',editPen:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L6.832 19.82a4.5 4.5 0 0 1-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 0 1 1.13-1.897L16.863 4.487Zm0 0L19.5 7.125"/></svg>',trash:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"/></svg>',gripDots:'<svg viewBox="0 0 16 16" fill="currentColor" class="w-4 h-4 shrink-0" aria-hidden="true"><circle cx="5.5" cy="3.2" r="1.15"/><circle cx="10.5" cy="3.2" r="1.15"/><circle cx="5.5" cy="8" r="1.15"/><circle cx="10.5" cy="8" r="1.15"/><circle cx="5.5" cy="12.8" r="1.15"/><circle cx="10.5" cy="12.8" r="1.15"/></svg>',paperclip:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m18.375 12.739-7.693 7.693a4.5 4.5 0 0 1-6.364-6.364l10.94-10.94A3 3 0 1 1 19.5 7.372L8.552 18.32m.009-.01-.01.01m5.699-9.941-7.81 7.81a1.5 1.5 0 0 0 2.112 2.13"/></svg>',chevronDown:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5"/></svg>',chevronUp:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m4.5 15.75 7.5-7.5 7.5 7.5"/></svg>',chevronLeft:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5"/></svg>',starOutline:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z"/></svg>',gradCapOutline:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-7 h-7 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5"/></svg>',bookmark:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0 1 11.186 0Z"/></svg>',bookmarkFilled:'<svg viewBox="0 0 24 24" fill="currentColor" class="w-4 h-4 shrink-0" aria-hidden="true"><path fill-rule="evenodd" d="M6.32 2.577a49.255 49.255 0 0 1 11.36 0c1.497.174 2.57 1.46 2.57 2.93V21a.75.75 0 0 1-1.085.67L12 18.089l-7.165 3.583A.75.75 0 0 1 3.75 21V5.507c0-1.47 1.073-2.756 2.57-2.93Z" clip-rule="evenodd"/></svg>',bookOpen:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25"/></svg>',bus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v9.25A2.25 2.25 0 0 1 17.75 18H6.25A2.25 2.25 0 0 1 4 15.75V6.5ZM4 11h16M7.5 18v1.5M16.5 18v1.5M7.5 14.5h.01M16.5 14.5h.01"/></svg>',globe:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-1.605.42-3.113 1.157-4.418"/></svg>'};function d(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function _e(t){let n=d(String(t??"").replace(/\r\n?/g,`
`));for(let c=0;c<2;c++)n=n.replace(/&lt;(u|b|i|em|strong)&gt;([\s\S]*?)&lt;\/\1&gt;/gi,(u,l,m)=>{const h=String(l).toLowerCase();return`<${h}>${m}</${h}>`});if(n=n.replace(/&lt;br\s*\/?&gt;/gi,"<br>"),!n.includes(`
`))return n;const i=n.split(`
`).map(c=>{const u=c.trim(),l=u.match(/^([a-f])[.)]\s+(.+)$/);if(l)return{isBlock:!0,html:`<div class="exam-order-line"><span class="exam-order-badge">${l[1]}.</span><span class="exam-order-text">${l[2]}</span></div>`};const m=u.match(/^(?:<(?:i|em)>)?(\[(?:Adapted|Source|Nguồn)[^\]]*\])_?(?:<\/(?:i|em)>)?$/i);return m?{isBlock:!0,html:`<div class="exam-source-cite">${m[1]}</div>`}:{isBlock:!1,isEmpty:u==="",html:c}}),r=[];for(let c=0;c<i.length;c++){const u=i[c];if(u.isBlock||!u.isEmpty){r.push(u);continue}let l=c-1;for(;l>=0&&!i[l].isBlock&&i[l].isEmpty;)l--;let m=c+1;for(;m<i.length&&!i[m].isBlock&&i[m].isEmpty;)m++;l>=0&&m<i.length&&!i[l].isBlock&&!i[m].isBlock&&r.push(u)}let s="";for(let c=0;c<r.length;c++){const u=r[c];c>0&&!r[c-1].isBlock&&!u.isBlock&&(s+="<br>"),s+=u.html}return s}function ti(t){return _e(t).replace(/\((\d{1,2})\)[ \t]*(_{2,}|\.{4,}|…{2,})/g,'<span class="exam-cloze-blank">($1) ______</span>')}function kr(t){const n=String(t||"");if(!n)return"";if(typeof DOMParser!="function")return d(n);try{const a=new DOMParser().parseFromString(n,"text/html"),i=new Set(["SCRIPT","IFRAME","OBJECT","EMBED","STYLE","LINK","META","BASE","FORM","INPUT","BUTTON","TEXTAREA","SELECT","SVG","MATH","TEMPLATE","NOSCRIPT"]),r=s=>{const c=Array.from(s.childNodes||[]);for(const u of c)if(u.nodeType===1){const l=String(u.tagName||"").toUpperCase();if(i.has(l)){u.remove();continue}const m=Array.from(u.attributes||[]);for(const h of m){const g=String(h.name||"").toLowerCase(),y=String(h.value||"").trim();if(g.startsWith("on")||g==="srcdoc"||g==="formaction"||g==="style"){u.removeAttribute(h.name);continue}if(g==="href"||g==="src"||g==="xlink:href"||g==="action"){const b=y.replace(/[\u0000-\u0020]+/g,"").toLowerCase();b.startsWith("javascript:")||b.startsWith("vbscript:")||b.startsWith("data:text/html")||b.startsWith("data:application/xhtml")||b.startsWith("data:image/svg")?u.removeAttribute(h.name):g==="href"?/^(https?:|mailto:|#)/i.test(y)?(u.setAttribute("rel","noopener noreferrer"),u.setAttribute("target","_blank")):u.removeAttribute(h.name):g==="src"&&/^(https?:|\/|data:image\/(png|jpe?g|gif|webp);base64,)/i.test(y)||u.removeAttribute(h.name)}}r(u)}};return r(a.body),a.body.innerHTML}catch{return d(n)}}function Ke(t){return Number(t||0).toFixed(1).replace(".",",")}function wr(t,n){const a=String(t||"").trim();return a.startsWith("\u0110\xE3 chuy\u1EC3n sang gam m\xE0u")?"theme":a.startsWith("\u0110\xE3 \u0111\u1ED5i sang \u1EA3nh n\u1EC1n")?"hero-bg":a.startsWith("\u0110\xE3 b\u1EADt n\u1EC1n \u1EA3nh")||a.startsWith("\u0110\xE3 t\u1EAFt n\u1EC1n \u1EA3nh")?"workspace-bg":a.includes("giao di\u1EC7n N\u1EC1n t\u1ED1i")||a.includes("giao di\u1EC7n N\u1EC1n s\xE1ng")?"color-mode":a.includes("thanh \u0111i\u1EC1u h\u01B0\u1EDBng")?"sidebar-mode":a.includes("gi\u1EA3m chuy\u1EC3n \u0111\u1ED9ng")||a.includes("hi\u1EC7u \u1EE9ng chuy\u1EC3n \u0111\u1ED9ng")?"reduced-motion":a.startsWith("\u0110\xE3 ch\u1ECDn gi\u1ECDng \u0111\u1ECDc")?"tts-accent":a.startsWith("\u0110\xE3 ch\u1EC9nh t\u1ED1c \u0111\u1ED9 \u0111\u1ECDc")?"tts-rate":a.startsWith("\u0110ang ph\xE1t gi\u1ECDng \u0111\u1ECDc")?"tts-play":a.startsWith("\u0110\xE3 m\u1EDF \u0111\xE1p \xE1n")||a.startsWith("\u0110\xE3 kh\xF3a \u0111\xE1p \xE1n")?"exam-reveal":`${n}:${a}`}function H(t,n="info"){const a=document.getElementById("toast-root");if(!a)return;a.classList.add("pointer-events-none");const i={success:"bg-emerald-700 text-white border border-emerald-600",error:"bg-rose-700 text-white border border-rose-600",warning:"bg-amber-600 text-white border border-amber-500",info:"bg-slate-900 text-white border border-slate-700"},r=wr(t,n);for(Array.from(a.querySelectorAll(".toast-item")).forEach(u=>{u.getAttribute("data-toast-key")===r&&(u._dismissTimer&&clearTimeout(u._dismissTimer),u._removeTimer&&clearTimeout(u._removeTimer),u.remove())});a.children.length>=2;){const u=a.firstElementChild;if(!u)break;u._dismissTimer&&clearTimeout(u._dismissTimer),u._removeTimer&&clearTimeout(u._removeTimer),u.remove()}const s=document.createElement("div");s.className=`toast-item pointer-events-none ${i[n]||i.info}`,s.setAttribute("data-toast-key",r),s.textContent=t,a.appendChild(s);const c=n==="error"?2600:2200;s._dismissTimer=setTimeout(()=>{s.style.opacity="0",s._removeTimer=setTimeout(()=>s.remove(),220)},c)}function Se(t,n,a="max-w-2xl",i={}){const r=document.getElementById("modal-root");if(!r)return;if(ze&&(document.removeEventListener("keydown",ze),ze=null),typeof rt=="function"){try{rt()}catch{}rt=null}document.documentElement.classList.add("modal-open"),document.body.classList.add("modal-open"),r.className="relative z-[70]";const s=i&&typeof i.bodyClass=="string"?i.bodyClass:"p-4 sm:p-6 overflow-y-auto",c=i&&typeof i.panelClass=="string"?i.panelClass:"",u=!!(i&&i.headerHidden),l=u?`aria-label="${d(t||"H\u1ED9p tho\u1EA1i")}"`:'aria-labelledby="modal-dialog-title"',m=u?"":`
          <div class="flex items-center justify-between gap-3 px-4 sm:px-6 py-3.5 sm:py-4 border-b border-slate-200 bg-paper-surface shrink-0">
            <h3 id="modal-dialog-title" class="text-base sm:text-lg font-extrabold text-ink-navy font-display min-w-0 break-words">${d(t)}</h3>
            <button type="button" id="modal-close-btn" class="w-9 h-9 shrink-0 rounded-full hover:bg-slate-200 flex items-center justify-center text-ink-muted font-bold cursor-pointer" aria-label="\u0110\xF3ng">\u2715</button>
          </div>
        `;r.innerHTML=`
      <div class="fixed inset-0 z-[70] flex items-center justify-center modal-backdrop-veil p-2.5 sm:p-4" id="modal-backdrop">
        <div class="modal-card-panel ${c} w-full ${a} max-h-[90dvh] flex flex-col overflow-hidden" role="dialog" aria-modal="true" ${l}>
          ${m}
          <div class="${s}">${n}</div>
        </div>
      </div>
    `;const h=typeof i?.onClose=="function"?i.onClose:ie,g=document.getElementById("modal-close-btn");g&&(g.onclick=h);const y=document.getElementById("modal-backdrop");y&&(y.addEventListener("touchmove",b=>{b.target===y&&b.preventDefault()},{passive:!1}),y.onclick=b=>{b.target.id==="modal-backdrop"&&h()}),ze=b=>{b.key==="Escape"&&(b.preventDefault(),h())},document.addEventListener("keydown",ze)}function ie(){if(lt(),ze&&(document.removeEventListener("keydown",ze),ze=null),document.documentElement.classList.remove("modal-open"),document.body.classList.remove("modal-open"),typeof rt=="function"){const n=rt;rt=null;try{n()}catch{}}const t=document.getElementById("modal-root");t&&(t.innerHTML="")}function Ee({title:t="X\xE1c nh\u1EADn thao t\xE1c",message:n="",confirmLabel:a="X\xE1c nh\u1EADn",cancelLabel:i="H\u1EE7y",danger:r=!1,onConfirm:s,onCancel:c}){const u=r?"bg-rose-600 hover:bg-rose-700 text-white":"btn-cobalt",l=()=>{ie(),typeof c=="function"&&c()};Se(t,`
        <div class="space-y-5 min-w-0">
          <p class="text-sm text-ink-navy leading-relaxed break-words">${d(n)}</p>
          <div class="flex flex-col-reverse sm:flex-row gap-3 justify-end">
            <button type="button" id="btn-confirm-modal-cancel" class="btn-quiet px-5 py-2.5 min-h-[42px] rounded-xl text-sm font-bold inline-flex items-center justify-center w-full sm:w-auto cursor-pointer">
              ${d(i)}
            </button>
            <button type="button" id="btn-confirm-modal-ok" class="${u} px-5 py-2.5 min-h-[42px] rounded-xl text-sm font-bold inline-flex items-center justify-center w-full sm:w-auto cursor-pointer">
              ${d(a)}
            </button>
          </div>
        </div>
      `,"max-w-md",{onClose:l});const m=document.getElementById("btn-confirm-modal-cancel");m&&(m.onclick=l);const h=document.getElementById("modal-close-btn");h&&(h.onclick=l);const g=document.getElementById("modal-backdrop");g&&(g.onclick=x=>{x.target.id==="modal-backdrop"&&l()});const y=document.getElementById("btn-confirm-modal-ok");let b=!1;y&&(y.onclick=async()=>{b||(b=!0,y.disabled=!0,ie(),typeof s=="function"&&await s())})}function ni(){return!!(B.matchMedia&&B.matchMedia("(pointer: coarse)").matches)}function ye(t){return st.some(n=>n.id===t)}function Ot(){if(Ce())return Me?{activeFallback:ye(Me.activeFallback)?Me.activeFallback:"cobalt",byUser:{...Me.byUser||{}},userChosen:!!Me.userChosen}:{activeFallback:"cobalt",byUser:{},userChosen:!1};try{const t=localStorage.getItem(bn);if(!t)return{activeFallback:"cobalt",byUser:{},userChosen:!1};const n=JSON.parse(t),a=ye(n?.activeFallback)?n.activeFallback:"cobalt",i={};return n?.byUser&&typeof n.byUser=="object"&&Object.keys(n.byUser).forEach(r=>{ye(n.byUser[r])&&(i[String(r).toUpperCase()]=n.byUser[r])}),{activeFallback:a,byUser:i,userChosen:!!n?.userChosen}}catch{return{activeFallback:"cobalt",byUser:{},userChosen:!1}}}function An(t){if(Me={activeFallback:ye(t?.activeFallback)?t.activeFallback:"cobalt",byUser:{...t?.byUser||{}},userChosen:!!t?.userChosen},!Ce())try{localStorage.setItem(bn,JSON.stringify(t))}catch{}}function We(){return e.currentUser?.role==="teacher"&&!e.previewingAsStudent}function qt(){if(We())return"crimson";const t=Ot();if(t.userChosen&&ye(t.activeFallback))return t.activeFallback;const n=e.currentUser?.code?String(e.currentUser.code).toUpperCase():"";if(n&&ye(t.byUser[n]))return t.byUser[n];if(n&&!We()){const a=e.data?.classInfo?.defaultTheme;if(ye(a))return a}return ye(t.activeFallback)?t.activeFallback:"cobalt"}function ct(t){const n=ye(t)?t:"cobalt";return e.theme=n,document.documentElement.setAttribute("data-theme",n),n}function Rt(){const t=qt();if(!We()){const n=Ot(),a=e.currentUser?.code?String(e.currentUser.code).toUpperCase():"";let i=!1;n.activeFallback!==t&&(n.activeFallback=t,i=!0),a&&n.byUser[a]!==t&&(n.byUser[a]=t,i=!0),i&&An(n)}return ct(t)}function ai(t,n={}){const a=We(),r=ct(a?"crimson":t);if(!a){const s=Ot();s.activeFallback=r,s.userChosen=!0;const c=e.currentUser?.code?String(e.currentUser.code).toUpperCase():"";c&&(s.byUser[c]=r),An(s)}if(n.skipRender||S(),n.reopenModal&&Je(null,{preserveUi:!0}),!n.silent){const s=st.find(c=>c.id===r);H(`\u0110\xE3 chuy\u1EC3n sang gam m\xE0u ${s?s.name:r}.`,"success")}}const Sr={study:"audio",system:"data"},pe={account:"Th\xF4ng tin c\xE1 nh\xE2n",appearance:"Giao di\u1EC7n & M\xE0u s\u1EAFc",display:"Hi\u1EC3n th\u1ECB & B\u1ED1 c\u1EE5c",audio:"\xC2m thanh & Gi\u1ECDng \u0111\u1ECDc",exam:"Ph\xF2ng thi Tr\u1EAFc nghi\u1EC7m",classinfo:"L\u1EDBp h\u1ECDc & L\u1ECBch gi\u1EA3ng",data:"Sao l\u01B0u & \u0110\u1ED3ng b\u1ED9",legal:"Ch\xEDnh s\xE1ch & \u0110i\u1EC1u kho\u1EA3n",guide:"H\u01B0\u1EDBng d\u1EABn & Tr\u1EE3 gi\xFAp"},$r=["TP. H\xE0 N\u1ED9i","TP. H\u1ED3 Ch\xED Minh","TP. H\u1EA3i Ph\xF2ng","TP. \u0110\xE0 N\u1EB5ng","TP. C\u1EA7n Th\u01A1","TP. Hu\u1EBF","An Giang","B\u1EAFc Ninh","C\xE0 Mau","Cao B\u1EB1ng","\u0110\u1EAFk L\u1EAFk","\u0110i\u1EC7n Bi\xEAn","\u0110\u1ED3ng Nai","\u0110\u1ED3ng Th\xE1p","Gia Lai","H\xE0 T\u0129nh","H\u01B0ng Y\xEAn","Kh\xE1nh H\xF2a","Lai Ch\xE2u","L\xE2m \u0110\u1ED3ng","L\u1EA1ng S\u01A1n","L\xE0o Cai","Ngh\u1EC7 An","Ninh B\xECnh","Ph\xFA Th\u1ECD","Qu\u1EA3ng Ng\xE3i","Qu\u1EA3ng Ninh","Qu\u1EA3ng Tr\u1ECB","S\u01A1n La","T\xE2y Ninh","Th\xE1i Nguy\xEAn","Thanh H\xF3a","Tuy\xEAn Quang","V\u0129nh Long"];function sa(t){if(!t)return null;const n=t.role==="teacher"&&!e.previewingAsStudent,a=String(t.code||"").trim().toUpperCase();let i=null;n&&e.data?.teacherAccount&&typeof e.data.teacherAccount=="object"?i=e.data.teacherAccount:Array.isArray(e.data?.students)&&(i=e.data.students.find(u=>String(u.code||"").trim().toUpperCase()===a)||null);const r=i?.claimedBy&&typeof i.claimedBy=="object"?i.claimedBy:{},s=String(r.socialId||"").trim(),c=(u,l="")=>i&&Object.prototype.hasOwnProperty.call(i,u)&&i[u]!==void 0&&i[u]!==null?String(i[u]).trim():Object.prototype.hasOwnProperty.call(t,u)&&t[u]!==void 0&&t[u]!==null?String(t[u]).trim():String(l||"").trim();return{name:c("name",t.name||t.code||""),avatarUrl:c("avatarUrl",r.avatarUrl||""),email:c("email",s.includes("@")?s:""),dob:c("dob",""),gender:c("gender",""),province:c("province",""),phone:c("phone",""),facebook:c("facebook",""),school:c("school",""),bio:c("bio","")}}function Ct(t,n){const a=Sr[t]||t;return Object.prototype.hasOwnProperty.call(pe,a)?!e.currentUser&&(a==="account"||a==="exam")?"appearance":a==="classinfo"&&!(n&&e.data)?"data":a:null}function ii(t){return String(t||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d").trim()}function Cr(t){return t==="gate"?"hero-gate-bg":t==="campus"?"hero-campus-bg":"hero-bus-bg"}function ra(){const t=We(),n=ct(e.theme||qt()),a=st,i=ye(e.data?.classInfo?.defaultTheme)?e.data.classInfo.defaultTheme:"emerald",r=na(),s=e.currentUser,c=s&&(s.name||s.code)||"Kh\xE1ch",u=s?t?`${s.code||"COMAI"} \xB7 Gi\xE1o vi\xEAn`:s.className?`M\xE3 ${s.code||""} \xB7 L\u1EDBp ${s.className}`:`M\xE3 ${s.code||""} \xB7 Ch\u01B0a ph\xE2n l\u1EDBp`:"Ch\u1EBF \u0111\u1ED9 Kh\xE1ch",l=e.screen==="login"?e.loginBgMode:e.heroBgMode,m=l==="gate"?"gate":l==="campus"?"campus":"bus",h=m==="campus",g=st.find(A=>A.id===n)||st[0],y={cobalt:"Xanh \u0110\u1EA1i D\u01B0\u01A1ng",emerald:"Ng\u1ECDc L\u1EE5c B\u1EA3o",crimson:"H\u1ED3ng Ng\u1ECDc"},b=r.colorMode==="dark"?"T\u1ED1i":"S\xE1ng",x=y[n]||g.name,w=r.fontScale==="xlarge"?"112%":r.fontScale==="large"?"106%":"100%",N=r.ttsAccent==="en-GB"?"Anh":"M\u1EF9",j=r.examAutoAdvance?"T\u1EF1 chuy\u1EC3n":r.examConfirmSubmit?"Nh\u1EAFc tr\u1ED1ng":"N\u1ED9p nhanh";return{isTeacherOwner:t,activeTheme:n,visibleOptions:a,classDefaultId:i,userSettings:r,currentUser:s,accountName:c,accountSub:u,heroBgMode:m,isCampus:h,activeThemeObj:g,themeShortLabel:x,colorModeLabel:b,fontScaleLabel:w,accentLabel:N,examSummary:j}}function ue({label:t,desc:n="",controlHtml:a="",stack:i=!1,metaExtra:r="",rowClass:s=""}){return`
      <div class="settings-option-row ${i?"settings-option-row--stack":""} ${s}">
        <div class="settings-option-text">
          ${r}
          <span class="settings-option-label">${t}</span>
          ${n?`<span class="settings-option-desc">${n}</span>`:""}
        </div>
        ${a}
      </div>
    `}function si(t,n=""){const{userSettings:a}=t;return ue({label:"Ch\u1EBF \u0111\u1ED9 n\u1EC1n",metaExtra:n,controlHtml:`
        <div class="settings-pill-group">
          <button type="button" data-set-color-mode="light" class="settings-pill-btn ${a.colorMode!=="dark"?"is-active":""}">
            ${k.sun} <span>N\u1EC1n s\xE1ng</span>
          </button>
          <button type="button" data-set-color-mode="dark" class="settings-pill-btn ${a.colorMode==="dark"?"is-active":""}">
            ${k.moon} <span>N\u1EC1n t\u1ED1i</span>
          </button>
        </div>
      `})}function ri(t,n=""){const{activeTheme:a,visibleOptions:i,isTeacherOwner:r}=t;if(r){const s=st.find(c=>c.id==="crimson")||{name:"H\u1ED3ng Ng\u1ECDc",primary:"#B41625"};return ue({label:"Gam m\xE0u ch\u1EE7 \u0111\u1EA1o (Gi\xE1o vi\xEAn)",stack:!0,metaExtra:n,controlHtml:`
          <div class="settings-swatch-grid">
            <div class="settings-swatch-btn is-active" aria-disabled="true">
              <span class="settings-swatch-dot" style="background:${s.primary};"></span>
              <span class="settings-swatch-name">${d(s.name)} (C\u1ED1 \u0111\u1ECBnh)</span>
              <span class="settings-swatch-check">${k.check}</span>
            </div>
          </div>
        `})}return ue({label:"Gam m\xE0u ch\u1EE7 \u0111\u1EA1o",stack:!0,metaExtra:n,controlHtml:`
        <div class="settings-swatch-grid">
          ${i.map(s=>{const c=s.id===a;return`
                <button type="button" data-choose-theme="${s.id}" class="settings-swatch-btn ${c?"is-active":""}" aria-pressed="${c?"true":"false"}">
                  <span class="settings-swatch-dot" style="background:${s.primary};"></span>
                  <span class="settings-swatch-name">${d(s.name)}</span>
                  ${c?`<span class="settings-swatch-check">${k.check}</span>`:""}
                </button>
              `}).join("")}
        </div>
      `})}function oi(t,n=""){const{userSettings:a}=t;return ue({label:"C\u1EE1 ch\u1EEF hi\u1EC3n th\u1ECB",metaExtra:n,controlHtml:`
        <div class="settings-pill-group">
          ${[{id:"normal",label:"100%"},{id:"large",label:"106%"},{id:"xlarge",label:"112%"}].map(i=>`
              <button type="button" data-set-font-scale="${i.id}" class="settings-pill-btn ${a.fontScale===i.id?"is-active":""}">${i.label}</button>
            `).join("")}
        </div>
      `})}function ci(t,n=""){const{userSettings:a}=t;return ue({label:"Thanh menu tr\xE1i",metaExtra:n,controlHtml:`
        <div class="settings-pill-group">
          <button type="button" data-set-sidebar-default="0" class="settings-pill-btn ${a.sidebarDefaultExpanded?"":"is-active"}">Thu g\u1ECDn</button>
          <button type="button" data-set-sidebar-default="1" class="settings-pill-btn ${a.sidebarDefaultExpanded?"is-active":""}">M\u1EDF r\u1ED9ng</button>
        </div>
      `})}function hc(t,n=""){const{heroBgMode:a}=t;return ue({label:"\u1EA2nh n\u1EC1n trang ch\xE0o",metaExtra:n,controlHtml:`
        <div class="settings-pill-group">
          <button type="button" data-set-hero-bg="bus" class="settings-pill-btn ${a!=="gate"&&a!=="campus"?"is-active":""}">Chuy\u1EBFn xe ti\u1EBFng Anh</button>
          <button type="button" data-set-hero-bg="gate" class="settings-pill-btn ${a==="gate"?"is-active":""}">C\u1ED5ng tr\u01B0\u1EDDng</button>
        </div>
      `})}function oa(t=re(),n=""){const a=t?.workspaceBgEnabled!==!1;return ue({rowClass:"settings-item-row",label:"N\u1EC1n \u1EA3nh \u0111\u1ED3i c\u1ECF trong l\u1EDBp h\u1ECDc",desc:"Hi\u1EC3n th\u1ECB h\xECnh n\u1EC1n \u0111\u1ED3i c\u1ECF d\u1ECBu m\u1EAFt b\xEAn trong l\u1EDBp h\u1ECDc (khi t\u1EAFt s\u1EBD d\xF9ng n\u1EC1n m\xE0u tr\u01A1n m\u1EB7c \u0111\u1ECBnh)",metaExtra:n,controlHtml:`
        <div class="settings-pill-group">
          <span class="settings-badge">${a?"\u0110ang b\u1EADt":"N\u1EC1n m\u1EB7c \u0111\u1ECBnh"}</span>
          <button
            type="button"
            id="toggle-workspace-bg"
            class="settings-switch ${a?"is-on":""}"
            role="switch"
            aria-checked="${a?"true":"false"}"
            aria-label="N\u1EC1n \u1EA3nh \u0111\u1ED3i c\u1ECF trong l\u1EDBp h\u1ECDc"
          ></button>
        </div>
      `})}function li(t,n=""){const{userSettings:a}=t;return ue({label:"Gi\u1EA3m hi\u1EC7u \u1EE9ng \u0111\u1ED9ng",metaExtra:n,controlHtml:`
        <button type="button" id="toggle-reduced-motion" class="settings-switch ${a.reducedMotion?"is-on":""}" role="switch" aria-checked="${a.reducedMotion?"true":"false"}" aria-label="Gi\u1EA3m hi\u1EC7u \u1EE9ng \u0111\u1ED9ng"></button>
      `})}function di(t,n=""){const{userSettings:a}=t;return ue({label:"Gi\u1ECDng \u0111\u1ECDc Ti\u1EBFng Anh",desc:"\xC1p d\u1EE5ng khi b\u1EA5m nghe ph\xE1t \xE2m t\u1EEB v\u1EF1ng ho\u1EB7c c\xE2u m\u1EABu.",metaExtra:n,controlHtml:`
        <div class="settings-pill-group">
          <button type="button" data-set-tts-accent="en-US" class="settings-pill-btn ${a.ttsAccent==="en-US"?"is-active":""}">Anh - M\u1EF9</button>
          <button type="button" data-set-tts-accent="en-GB" class="settings-pill-btn ${a.ttsAccent==="en-GB"?"is-active":""}">Anh - Anh</button>
          <div class="settings-tts-actions">
            <button type="button" id="btn-test-tts" class="settings-pill-btn settings-pill-action" title="Nghe th\u1EED m\u1EABu">
              ${k.play} <span>Nghe th\u1EED</span>
            </button>
            <button type="button" id="btn-stop-test-tts" class="settings-pill-btn" title="D\u1EEBng \u0111\u1ECDc">D\u1EEBng</button>
          </div>
        </div>
      `})}function ui(t,n=""){const{userSettings:a}=t,i=kt(a.ttsRate);return ue({label:"T\u1ED1c \u0111\u1ED9 \u0111\u1ECDc",desc:"\u0110i\u1EC1u ch\u1EC9nh t\u1ED1c \u0111\u1ED9 \u0111\u1ECDc ch\u1EADm (0.6x), chu\u1EA9n (1.0x) ho\u1EB7c nhanh (1.6x).",metaExtra:n,controlHtml:`
        <div class="settings-pill-group">
          ${xt.map(r=>`
              <button type="button" data-set-tts-rate="${r}" class="settings-pill-btn ${i===r?"is-active":""}">${Cn(r)}</button>
            `).join("")}
        </div>
      `})}function mi(t,n=""){const{userSettings:a}=t;return ue({label:"T\u1EF1 chuy\u1EC3n c\xE2u khi ch\u1ECDn \u0111\xE1p \xE1n",desc:"T\u1EF1 \u0111\u1ED9ng cu\u1ED9n sang c\xE2u ti\u1EBFp theo ngay sau khi ch\u1ECDn \u0111\xE1p \xE1n tr\u1EAFc nghi\u1EC7m.",metaExtra:n,controlHtml:`
        <button type="button" id="toggle-exam-auto-advance" class="settings-switch ${a.examAutoAdvance?"is-on":""}" role="switch" aria-checked="${a.examAutoAdvance?"true":"false"}" aria-label="T\u1EF1 chuy\u1EC3n c\xE2u khi ch\u1ECDn \u0111\xE1p \xE1n"></button>
      `})}function pi(t,n=""){const{userSettings:a}=t;return ue({label:"X\xE1c nh\u1EADn n\u1EBFu c\xF2n c\xE2u b\u1ECF tr\u1ED1ng",desc:"Nh\u1EAFc ki\u1EC3m tra l\u1EA1i tr\u01B0\u1EDBc khi n\u1ED9p b\xE0i n\u1EBFu v\u1EABn c\xF2n c\xE2u ch\u01B0a tr\u1EA3 l\u1EDDi.",metaExtra:n,controlHtml:`
        <button type="button" id="toggle-exam-confirm-submit" class="settings-switch ${a.examConfirmSubmit?"is-on":""}" role="switch" aria-checked="${a.examConfirmSubmit?"true":"false"}" aria-label="X\xE1c nh\u1EADn n\u1EBFu c\xF2n c\xE2u b\u1ECF tr\u1ED1ng"></button>
      `})}function hi(t=""){return ue({label:"T\u1EC7p sao l\u01B0u to\xE0n h\u1EC7 th\u1ED1ng (.json)",metaExtra:t,controlHtml:`
        <div class="settings-pill-group">
          <button type="button" id="btn-settings-export-json" class="settings-pill-btn">
            ${k.doc} <span>Xu\u1EA5t .json</span>
          </button>
          <label class="settings-pill-btn">
            ${k.upload} <span>Kh\xF4i ph\u1EE5c</span>
            <input type="file" id="input-settings-import-json" accept="application/json,.json" class="hidden" />
          </label>
        </div>
      `})}function gi(t=""){const n=!!e.sessionToken;return ue({label:"\u0110\u1ED3ng b\u1ED9 d\u1EEF li\u1EC7u m\xE1y ch\u1EE7",desc:n?"":"C\u1EA7n \u0111\u0103ng nh\u1EADp t\xE0i kho\u1EA3n l\u1EDBp h\u1ECDc \u0111\u1EC3 \u0111\u1ED3ng b\u1ED9 \u0111\xE1m m\xE2y.",metaExtra:t,controlHtml:`
        <button type="button" id="btn-settings-sync-now" class="settings-pill-btn" ${n?"":"disabled"}>
          \u0110\u1ED3ng b\u1ED9 ngay
        </button>
      `})}function ca(t="",n=!0){return ue({label:"Kh\xF4i ph\u1EE5c c\xE0i \u0111\u1EB7t m\u1EB7c \u0111\u1ECBnh",metaExtra:t,controlHtml:`
        <button type="button" ${n?'id="btn-settings-reset-prefs"':""} data-reset-prefs="1" class="settings-pill-btn">
          \u0110\u1EB7t l\u1EA1i
        </button>
      `})}function Er(t){return`
      <div class="settings-detail-stack">
        <div class="settings-group-card">
          ${si(t)}
          ${ri(t)}
          ${oa(t.userSettings)}
        </div>
      </div>
    `}function Tr(t){return`
      <div class="settings-detail-stack">
        <div class="settings-group-card">
          ${oi(t)}
          ${t.currentUser?ci(t):""}
          ${oa(t.userSettings)}
          ${li(t)}
        </div>
      </div>
    `}function Ir(t){return`
      <div class="settings-detail-stack">
        <div class="settings-group-card">
          ${di(t)}
          ${ui(t)}
        </div>
      </div>
    `}function Ar(t){return`
      <div class="settings-detail-stack">
        <div class="settings-group-card">
          ${mi(t)}
          ${pi(t)}
        </div>
      </div>
    `}function Mr(t){const{currentUser:n,accountSub:a}=t;if(!n)return`
        <div class="settings-detail-stack">
          <div class="settings-group-card settings-form-card text-center space-y-2.5">
            <div class="text-sm font-extrabold text-ink-navy font-display">B\u1EA1n \u0111ang \u1EDF ch\u1EBF \u0111\u1ED9 Kh\xE1ch</div>
            <p class="text-xs text-ink-muted max-w-sm mx-auto leading-relaxed">
              \u0110\u0103ng nh\u1EADp t\xE0i kho\u1EA3n \u0111\u1EC3 xem v\xE0 ch\u1EC9nh s\u1EEDa th\xF4ng tin c\xE1 nh\xE2n, \u1EA3nh \u0111\u1EA1i di\u1EC7n v\xE0 m\u1EADt kh\u1EA9u.
            </p>
            <div class="pt-1">
              <button type="button" data-settings-goto-login="1" class="btn-cobalt px-4 py-2 rounded-full text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer">
                ${k.login} <span>\u0110\u0103ng nh\u1EADp t\xE0i kho\u1EA3n</span>
              </button>
            </div>
          </div>
        </div>
      `;const i=sa(n)||{name:n.name||"",avatarUrl:n.avatarUrl||"",email:n.email||"",dob:n.dob||"",gender:n.gender||"",province:n.province||"",phone:n.phone||"",facebook:n.facebook||"",school:n.school||"",bio:n.bio||""},r=mt(i.name||n.code||"HS"),s=i.avatarUrl?`<img src="${d(i.avatarUrl)}" alt="\u1EA2nh \u0111\u1EA1i di\u1EC7n c\u1EE7a ${d(i.name||a)}" class="profile-avatar-img" />`:`<span class="profile-avatar-initials" aria-hidden="true">${d(r)}</span>`,c=$r.map(h=>{const g=i.province===h?" selected":"";return`<option value="${d(h)}"${g}>${d(h)}</option>`}).join(""),u=i.gender==="male",l=i.gender==="female",m=i.email||a;return`
      <form id="settings-account-form" class="profile-form-shell" novalidate>
        <div class="profile-hero-block">
          <div class="profile-avatar-row">
            <div id="acc-avatar-preview" class="profile-avatar-circle">
              ${s}
            </div>
            <div class="profile-avatar-actions">
              <input id="acc-avatar-input" type="file" accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp" class="sr-only" />
              <button type="button" id="btn-change-avatar" class="profile-avatar-btn cursor-pointer">
                ${k.image}
                <span>\u0110\u1ED5i \u1EA3nh \u0111\u1EA1i di\u1EC7n</span>
                ${k.chevronRight}
              </button>
              <p class="profile-avatar-hint">JPG, PNG, WEBP \u2014 t\u1ED1i \u0111a 5MB.</p>
            </div>
          </div>

          <div class="profile-identity">
            <div id="acc-profile-hero-name" class="profile-display-name">${d(i.name||a)}</div>
            <div id="acc-profile-hero-sub" class="profile-display-sub">${d(m)}</div>
          </div>
        </div>

        <div id="acc-form-feedback" class="hidden text-xs font-semibold px-3 py-2.5 rounded-xl border" role="alert"></div>

        <div class="profile-fields-card">
          <div class="profile-field">
            <label for="acc-display-name" class="profile-label">H\u1ECD v\xE0 t\xEAn</label>
            <input id="acc-display-name" type="text" required value="${d(i.name)}" placeholder="Nh\u1EADp h\u1ECD v\xE0 t\xEAn" class="profile-input" />
          </div>

          <div class="profile-field">
            <label for="acc-email" class="profile-label">Email</label>
            <input id="acc-email" type="email" value="${d(i.email)}" placeholder="Nh\u1EADp \u0111\u1ECBa ch\u1EC9 email" class="profile-input" />
          </div>

          <div class="profile-field">
            <label for="acc-dob" class="profile-label">Ng\xE0y sinh</label>
            <div class="profile-date-wrap">
              <input id="acc-dob" type="date" value="${d(i.dob)}" aria-label="Ng\xE0y sinh" class="profile-input profile-date-input" />
              <button type="button" id="btn-acc-dob-picker" class="profile-date-icon" aria-label="Ch\u1ECDn ng\xE0y sinh" tabindex="-1">
                ${k.calendar}
              </button>
            </div>
          </div>

          <div class="profile-field">
            <span id="acc-gender-label" class="profile-label">Gi\u1EDBi t\xEDnh</span>
            <div class="profile-radio-group" role="radiogroup" aria-labelledby="acc-gender-label">
              <label for="acc-gender-male" class="profile-radio-option">
                <input id="acc-gender-male" type="radio" name="acc-gender" value="male" class="sr-only" ${u?"checked":""} />
                <span class="profile-radio-circle" aria-hidden="true"></span>
                <span class="profile-radio-text">Nam</span>
              </label>
              <label for="acc-gender-female" class="profile-radio-option">
                <input id="acc-gender-female" type="radio" name="acc-gender" value="female" class="sr-only" ${l?"checked":""} />
                <span class="profile-radio-circle" aria-hidden="true"></span>
                <span class="profile-radio-text">N\u1EEF</span>
              </label>
            </div>
          </div>

          <div class="profile-field">
            <label for="acc-province" class="profile-label">T\u1EC9nh/ Th\xE0nh ph\u1ED1</label>
            <div class="profile-select-wrap">
              <select id="acc-province" class="profile-select">
                <option value="">Ch\u1ECDn t\u1EC9nh/ th\xE0nh ph\u1ED1</option>
                ${c}
              </select>
              <span class="profile-select-chevron" aria-hidden="true">${k.chevronRight}</span>
            </div>
          </div>

          <div class="profile-field">
            <label for="acc-phone" class="profile-label">S\u1ED1 \u0111i\u1EC7n tho\u1EA1i</label>
            <input id="acc-phone" type="tel" value="${d(i.phone)}" placeholder="Nh\u1EADp s\u1ED1 \u0111i\u1EC7n tho\u1EA1i" class="profile-input" />
          </div>

          <div class="profile-field">
            <label for="acc-facebook" class="profile-label">Facebook</label>
            <input id="acc-facebook" type="text" value="${d(i.facebook)}" placeholder="facebook.com/..." class="profile-input" />
          </div>

          <div class="profile-field">
            <label for="acc-school" class="profile-label">Tr\u01B0\u1EDDng h\u1ECDc</label>
            <input id="acc-school" type="text" value="${d(i.school)}" placeholder="Nh\u1EADp tr\u01B0\u1EDDng h\u1ECDc" class="profile-input" />
          </div>

          <div class="profile-field">
            <label for="acc-bio" class="profile-label">Gi\u1EDBi thi\u1EC7u b\u1EA3n th\xE2n</label>
            <textarea id="acc-bio" rows="4" maxlength="500" placeholder="Vi\u1EBFt v\xE0i d\xF2ng gi\u1EDBi thi\u1EC7u b\u1EA3n th\xE2n" class="profile-textarea">${d(i.bio)}</textarea>
          </div>
        </div>

        <details class="profile-pw-details">
          <summary class="profile-pw-summary">
            <span>\u0110\u1ED5i m\u1EADt kh\u1EA9u (kh\xF4ng b\u1EAFt bu\u1ED9c)</span>
            <span class="profile-pw-chevron" aria-hidden="true">${k.chevronRight}</span>
          </summary>
          <div class="profile-pw-body">
            <div class="profile-field">
              <label for="acc-current-password" class="profile-label">M\u1EADt kh\u1EA9u hi\u1EC7n t\u1EA1i</label>
              <input id="acc-current-password" type="password" autocomplete="current-password" placeholder="Nh\u1EADp m\u1EADt kh\u1EA9u hi\u1EC7n t\u1EA1i" class="profile-input" />
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div class="profile-field">
                <label for="acc-new-password" class="profile-label">M\u1EADt kh\u1EA9u m\u1EDBi</label>
                <input id="acc-new-password" type="password" autocomplete="new-password" placeholder="T\u1ED1i thi\u1EC3u 4 k\xFD t\u1EF1" class="profile-input" />
              </div>
              <div class="profile-field">
                <label for="acc-confirm-password" class="profile-label">X\xE1c nh\u1EADn m\u1EADt kh\u1EA9u m\u1EDBi</label>
                <input id="acc-confirm-password" type="password" autocomplete="new-password" placeholder="Nh\u1EADp l\u1EA1i m\u1EADt kh\u1EA9u m\u1EDBi" class="profile-input" />
              </div>
            </div>
          </div>
        </details>

        <div class="profile-save-bar">
          <button type="submit" id="btn-save-account" class="btn-cobalt profile-save-btn cursor-pointer">
            L\u01B0u thay \u0111\u1ED5i
          </button>
        </div>
      </form>
    `}function Br(t){if(!t.isTeacherOwner||!e.data)return fi(t);const n=e.data.classInfo||{},a=Pe();return`
      <div class="settings-detail-stack">
        <div class="settings-group-card">
          ${ue({label:"Danh s\xE1ch l\u1EDBp \u0111ang d\u1EA1y",controlHtml:`<span class="settings-badge">${d(a.join(", ")||"Ch\u01B0a c\xF3 l\u1EDBp")}</span>`})}
        </div>

        <div class="settings-group-label">Th\xF4ng tin kh\xF3a h\u1ECDc &amp; L\u1ECBch gi\u1EA3ng</div>
        <form id="settings-class-info-form" class="settings-group-card settings-form-card space-y-3">
          <div class="grid grid-cols-1 gap-2.5">
            <div>
              <label for="sys-class-name" class="block text-xs font-bold text-ink-navy mb-1">T\xEAn h\u1EC7 th\u1ED1ng / Kh\xF3a h\u1ECDc ch\xEDnh</label>
              <input id="sys-class-name" type="text" required value="${d(n.className||"L\u1EDBp Ti\u1EBFng Anh THPT - C\xF4 Mai Hu\u1EF3nh")}" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-sky-500" />
            </div>
            <div>
              <label for="sys-class-schedule" class="block text-xs font-bold text-ink-navy mb-1">L\u1ECBch h\u1ECDc &amp; Ghi ch\xFA chung</label>
              <input id="sys-class-schedule" type="text" value="${d(n.schedule||"")}" placeholder="VD: Th\u1EE9 2 - 4 - 6 (18:00 - 19:30)" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-sky-500" />
            </div>
          </div>
          <div class="flex justify-end">
            <button type="submit" class="btn-cobalt px-4 py-2 text-xs font-bold cursor-pointer">L\u01B0u th\xF4ng tin l\u1EDBp h\u1ECDc</button>
          </div>
        </form>
      </div>
    `}function fi(t){return`
      <div class="settings-detail-stack">
        ${t.isTeacherOwner&&e.data?`
        <div class="settings-group-label">Sao l\u01B0u d\u1EEF li\u1EC7u</div>
        <div class="settings-group-card">
          ${hi()}
        </div>
      `:""}

        <div class="settings-group-label">\u0110\u1ED3ng b\u1ED9 &amp; M\u1EB7c \u0111\u1ECBnh</div>
        <div class="settings-group-card">
          ${gi()}
          ${ca("",!0)}
        </div>
      </div>
    `}function Lr(){return`
      <div class="settings-detail-stack">
        <div class="settings-group-label">M\u1EB9o s\u1EED d\u1EE5ng nhanh</div>
        <div class="settings-group-card">
          ${ue({label:"\u0110\u1ED5i m\xE0u &amp; Ch\u1EBF \u0111\u1ED9 n\u1EC1n",desc:"Chuy\u1EC3n N\u1EC1n s\xE1ng / N\u1EC1n t\u1ED1i v\xE0 ch\u1ECDn gam m\xE0u Xanh \u0110\u1EA1i D\u01B0\u01A1ng, Ng\u1ECDc L\u1EE5c B\u1EA3o ho\u1EB7c H\u1ED3ng Ng\u1ECDc d\u1ECBu m\u1EAFt."})}
          ${ue({label:"Luy\u1EC7n nghe &amp; Ph\xF2ng thi",desc:"T\xF9y ch\u1EC9nh gi\u1ECDng \u0111\u1ECDc Anh-M\u1EF9 / Anh-Anh, t\u1ED1c \u0111\u1ED9 ph\xE1t v\xE0 b\u1EADt t\u1EF1 chuy\u1EC3n c\xE2u khi l\xE0m tr\u1EAFc nghi\u1EC7m."})}
          ${ue({label:"H\u1ED7 tr\u1EE3 t\xE0i kho\u1EA3n l\u1EDBp h\u1ECDc",desc:'Khi c\u1EA7n th\xEAm email v\xE0o l\u1EDBp, xin m\xE3 tham gia ho\u1EB7c \u0111\u1ED5i th\xF4ng tin h\u1ECDc sinh, h\xE3y nh\u1EAFn tr\u1EF1c ti\u1EBFp C\xF4 Mai Hu\u1EF3nh qua email <a href="mailto:huynhmai.edu@gmail.com" class="font-bold underline" style="color: var(--color-accent);">huynhmai.edu@gmail.com</a> \u0111\u1EC3 \u0111\u01B0\u1EE3c h\u1ED7 tr\u1EE3.'})}
        </div>

        <div class="settings-group-label">Kh\xF4i ph\u1EE5c nhanh</div>
        <div class="settings-group-card">
          ${ca("",!1)}
        </div>
      </div>
    `}function Nr(){return`
      <div class="settings-detail-stack settings-legal-content">
        <div class="settings-group-label">Ch\xEDnh s\xE1ch b\u1EA3o m\u1EADt &amp; B\u1EA3o v\u1EC7 th\xF4ng tin</div>
        <div class="settings-group-card">
          <div class="p-4 space-y-2.5 text-xs sm:text-sm leading-relaxed text-ink-navy">
            <p class="settings-legal-meta">C\u1EADp nh\u1EADt l\u1EA7n cu\u1ED1i: 22/11/2026 \xB7 \xC1p d\u1EE5ng cho trang web <b>msmaihuynhenglish.com</b>.</p>
            <p><b>1. Th\xF4ng tin c\u1EA7n thi\u1EBFt cho vi\u1EC7c h\u1ECDc:</b> Trang web ch\u1EC9 l\u01B0u c\xE1c th\xF4ng tin c\u01A1 b\u1EA3n \u0111\u1EC3 nh\u1EADn di\u1EC7n h\u1ECDc sinh trong l\u1EDBp Ti\u1EBFng Anh C\xF4 Mai Hu\u1EF3nh, g\u1ED3m: h\u1ECD t\xEAn, l\u1EDBp h\u1ECDc, \u0111\u1ECBa ch\u1EC9 email Google d\xF9ng \u0111\u1EC3 v\xE0o l\u1EDBp, \u1EA3nh \u0111\u1EA1i di\u1EC7n (n\u1EBFu em t\u1EF1 ch\u1ECDn), \u0111i\u1EC3m s\u1ED1 b\xE0i l\xE0m v\xE0 ti\u1EBFn \u0111\u1ED9 h\u1ECDc t\u1EADp.</p>
            <p><b>2. B\u1EA3o m\u1EADt &amp; Quy\u1EC1n ri\xEAng t\u01B0:</b> To\xE0n b\u1ED9 k\u1EBFt qu\u1EA3 h\u1ECDc t\u1EADp \u0111\u01B0\u1EE3c l\u01B0u tr\u1EEF an to\xE0n v\xE0 ph\xE2n quy\u1EC1n r\xF5 r\xE0ng theo vai tr\xF2 Gi\xE1o vi\xEAn / H\u1ECDc sinh. Ch\u1EC9 c\xF4 Mai v\xE0 ch\xEDnh em m\u1EDBi xem \u0111\u01B0\u1EE3c th\xF4ng tin, b\xE0i l\xE0m c\u1EE7a em.</p>
            <p><b>3. Ghi nh\u1EDB t\xF9y ch\u1ECDn tr\xEAn m\xE1y:</b> N\u1EBFu em ch\u1ECDn <b>Ch\u1EA5p nh\u1EADn</b> cookie/b\u1ED9 nh\u1EDB tr\xECnh duy\u1EC7t, trang web s\u1EBD l\u01B0u c\xE0i \u0111\u1EB7t giao di\u1EC7n (S\xE1ng/T\u1ED1i, gam m\xE0u, c\u1EE1 ch\u1EEF) v\xE0 t\u1ED1c \u0111\u1ED9 \u0111\u1ECDc tr\xEAn m\xE1y. N\u1EBFu em ch\u1ECDn <b>T\u1EEB ch\u1ED1i</b>, c\xE1c t\xF9y ch\u1ECDn n\xE0y ch\u1EC9 gi\u1EEF t\u1EA1m th\u1EDDi trong phi\xEAn hi\u1EC7n t\u1EA1i v\xE0 kh\xF4ng ghi v\xE0o <code>localStorage</code>.</p>
            <p><b>4. Quy\u1EC1n c\u1EE7a h\u1ECDc sinh &amp; ph\u1EE5 huynh:</b> H\u1ECDc sinh v\xE0 ph\u1EE5 huynh c\xF3 th\u1EC3 li\xEAn h\u1EC7 tr\u1EF1c ti\u1EBFp C\xF4 Mai Hu\u1EF3nh qua email <a href="mailto:huynhmai.edu@gmail.com" class="font-bold underline" style="color: var(--color-accent);">huynhmai.edu@gmail.com</a> b\u1EA5t c\u1EE9 l\xFAc n\xE0o \u0111\u1EC3 ki\u1EC3m tra, ch\u1EC9nh s\u1EEDa ho\u1EB7c x\xF3a th\xF4ng tin h\u1ECDc t\u1EADp c\u1EE7a m\xECnh.</p>
          </div>
        </div>

        <div class="settings-group-label">\u0110i\u1EC1u kho\u1EA3n s\u1EED d\u1EE5ng</div>
        <div class="settings-group-card">
          <div class="p-4 space-y-2.5 text-xs sm:text-sm leading-relaxed text-ink-navy">
            <p><b>1. Ph\u1EA1m vi ph\u1EE5c v\u1EE5:</b> Cung c\u1EA5p t\xE0i li\u1EC7u h\u1ECDc t\u1EADp, b\xE0i gi\u1EA3ng, kh\xF3a h\u1ECDc v\xE0 \u0111\u1EC1 luy\u1EC7n t\u1EADp tr\u1EF1c tuy\u1EBFn d\xE0nh ri\xEAng cho h\u1ECDc sinh l\u1EDBp Ti\u1EBFng Anh C\xF4 Mai Hu\u1EF3nh.</p>
            <p><b>2. Quy t\u1EAFc h\u1ECDc t\u1EADp:</b> H\u1ECDc sinh s\u1EED d\u1EE5ng \u0111\xFAng t\xE0i kho\u1EA3n Google \u0111\xE3 \u0111\u0103ng k\xFD v\u1EDBi c\xF4 Mai \u0111\u1EC3 v\xE0o l\u1EDBp; kh\xF4ng chia s\u1EBB t\xE0i kho\u1EA3n cho ng\u01B0\u1EDDi ngo\xE0i, kh\xF4ng sao ch\xE9p ho\u1EB7c ph\xE1t t\xE1n \u0111\u1EC1 thi khi ch\u01B0a \u0111\u01B0\u1EE3c c\xF4 cho ph\xE9p.</p>
            <p><b>3. B\u1EA3n quy\u1EC1n n\u1ED9i dung:</b> T\xE0i li\u1EC7u, b\xE0i gi\u1EA3ng v\xE0 b\u1ED9 \u0111\u1EC1 tr\xEAn trang web thu\u1ED9c quy\u1EC1n qu\u1EA3n l\xFD c\u1EE7a l\u1EDBp h\u1ECDc C\xF4 Mai Hu\u1EF3nh.</p>
          </div>
        </div>
      </div>
    `}function Dr(t){return[{id:"colorMode",section:"appearance",sectionLabel:pe.appearance,keywords:"che do nen sang toi dark light mode giao dien mau sac",visible:!0,render:a=>si(a)},{id:"theme",section:"appearance",sectionLabel:pe.appearance,keywords:"gam mau chu dao theme cobalt emerald crimson xanh dai duong ngoc luc bao hong ngoc",visible:!0,render:a=>ri(a)},{id:"fontScale",section:"display",sectionLabel:pe.display,keywords:"co chu hien thi font scale zoom kich thuoc 100 106 112 lon nho",visible:!0,render:a=>oi(a)},{id:"sidebarDefault",section:"display",sectionLabel:pe.display,keywords:"thanh menu trai sidebar thu gon mo rong bo cuc",visible:!!t.currentUser,render:a=>ci(a)},{id:"workspaceBg",section:"appearance",sectionLabel:pe.appearance,keywords:"nen doi co anh mac dinh giao dien workspace trong lop hoc solid image",visible:!0,render:a=>oa(a.userSettings)},{id:"reducedMotion",section:"display",sectionLabel:pe.display,keywords:"giam hieu ung dong chuyen dong animation reduced motion",visible:!0,render:a=>li(a)},{id:"ttsAccent",section:"audio",sectionLabel:pe.audio,keywords:"giong doc tieng anh anh my anh anh nghe thu dung phat am tts audio en-us en-gb",visible:!0,render:a=>di(a)},{id:"ttsRate",section:"audio",sectionLabel:pe.audio,keywords:"toc do doc am thanh giong noi speed rate 0.6 0.8 1.0 1.3 1.6",visible:!0,render:a=>ui(a)},{id:"examAutoAdvance",section:"exam",sectionLabel:pe.exam,keywords:"tu chuyen cau khi chon dap an phong thi trac nghiem luyen de auto advance",visible:!!t.currentUser,render:a=>mi(a)},{id:"examConfirmSubmit",section:"exam",sectionLabel:pe.exam,keywords:"xac nhan neu con cau bo trong nop bai phong thi canh bao",visible:!!t.currentUser,render:a=>pi(a)},{id:"accountProfile",section:"account",sectionLabel:pe.account,keywords:"thong tin ca nhan anh dai dien avatar ho ten email ngay sinh gioi tinh tinh thanh pho so dien thoai facebook truong hoc gioi thieu ban than ho so mat khau password",visible:!!t.currentUser,render:()=>`
          <button type="button" data-jump-section="account" class="settings-search-jump">
            <span class="settings-option-text">
              <span class="settings-option-label">Th\xF4ng tin c\xE1 nh\xE2n &amp; \u0110\u1ED5i m\u1EADt kh\u1EA9u</span>
              <span class="settings-option-desc">C\u1EADp nh\u1EADt \u1EA3nh \u0111\u1EA1i di\u1EC7n, th\xF4ng tin c\xE1 nh\xE2n, gi\u1EDBi thi\u1EC7u v\xE0 m\u1EADt kh\u1EA9u.</span>
            </span>
            <span class="settings-row-chevron" aria-hidden="true">${k.chevronRight}</span>
          </button>
        `},{id:"classInfo",section:"classinfo",sectionLabel:pe.classinfo,keywords:"lop hoc lich giang ten he thong khoa hoc ghi chu giao vien",visible:!!(t.isTeacherOwner&&e.data),render:()=>`
          <button type="button" data-jump-section="classinfo" class="settings-search-jump">
            <span class="settings-option-text">
              <span class="settings-option-label">Th\xF4ng tin l\u1EDBp h\u1ECDc &amp; L\u1ECBch gi\u1EA3ng</span>
              <span class="settings-option-desc">Ch\u1EC9nh t\xEAn kh\xF3a h\u1ECDc v\xE0 ghi ch\xFA l\u1ECBch h\u1ECDc hi\u1EC3n th\u1ECB cho l\u1EDBp.</span>
            </span>
            <span class="settings-row-chevron" aria-hidden="true">${k.chevronRight}</span>
          </button>
        `},{id:"backupJson",section:"data",sectionLabel:pe.data,keywords:"tep sao luu toan he thong xuat khoi phuc json backup restore du lieu",visible:!!(t.isTeacherOwner&&e.data),render:()=>hi()},{id:"syncNow",section:"data",sectionLabel:pe.data,keywords:"dong bo du lieu may chu sync ngay cap nhat server",visible:!0,render:()=>gi()},{id:"resetPrefs",section:"data",sectionLabel:pe.data,keywords:"khoi phuc cai dat mac dinh dat lai reset",visible:!0,render:()=>ca("",!0)},{id:"guideHelp",section:"guide",sectionLabel:pe.guide,keywords:"huong dan tro giup bao loi ho tro meo su dung",visible:!0,render:()=>`
          <button type="button" data-jump-section="guide" class="settings-search-jump">
            <span class="settings-option-text">
              <span class="settings-option-label">H\u01B0\u1EDBng d\u1EABn &amp; Tr\u1EE3 gi\xFAp</span>
              <span class="settings-option-desc">Xem m\u1EB9o d\xF9ng nhanh v\xE0 th\xF4ng tin li\xEAn h\u1EC7 h\u1ED7 tr\u1EE3 t\xE0i kho\u1EA3n.</span>
            </span>
            <span class="settings-row-chevron" aria-hidden="true">${k.chevronRight}</span>
          </button>
        `}].filter(a=>a.visible)}function jr(t,n){const i=ii(n).split(/\s+/).filter(Boolean),s=Dr(t).filter(l=>{if(i.length===0)return!0;const m=ii(`${l.sectionLabel} ${l.keywords}`);return i.every(h=>m.includes(h))});if(s.length===0)return`
        <div class="settings-detail-stack">
          <div class="settings-group-card">
            <div class="settings-empty-state">
              <div class="text-sm font-bold text-ink-navy mb-1">Kh\xF4ng t\xECm th\u1EA5y c\xE0i \u0111\u1EB7t ph\xF9 h\u1EE3p</div>
              <p class="text-xs text-ink-muted">Th\u1EED t\u1EEB kh\xF3a kh\xE1c nh\u01B0: n\u1EC1n t\u1ED1i, m\xE0u s\u1EAFc, c\u1EE1 ch\u1EEF, gi\u1ECDng \u0111\u1ECDc, m\u1EADt kh\u1EA9u, \u0111\u1ED3ng b\u1ED9...</p>
            </div>
          </div>
        </div>
      `;const c=[],u=new Map;return s.forEach(l=>{if(!u.has(l.section)){const m={section:l.section,sectionLabel:l.sectionLabel,items:[]};u.set(l.section,m),c.push(m)}u.get(l.section).items.push(l)}),`
      <div class="settings-detail-stack">
        <div class="settings-group-label">T\xECm th\u1EA5y ${s.length} m\u1EE5c</div>
        ${c.map(l=>`
            <div class="settings-search-meta">${d(l.sectionLabel)}</div>
            <div class="settings-group-card">
              ${l.items.map(m=>m.render(t)).join("")}
            </div>
          `).join("")}
      </div>
    `}function Ur(t){const{isTeacherOwner:n,currentUser:a,accountName:i,accountSub:r,colorModeLabel:s,themeShortLabel:c,fontScaleLabel:u,accentLabel:l,userSettings:m,examSummary:h}=t,g=sa(a),y=g?.avatarUrl?`<img src="${d(g.avatarUrl)}" alt="" class="settings-menu-avatar" />`:k.userOutline,b=a?`${g?.name||i} \xB7 ${g?.email||r}`:"Ch\u1EBF \u0111\u1ED9 Kh\xE1ch \xB7 Ch\u01B0a \u0111\u0103ng nh\u1EADp",x=[];return a&&x.push({id:"account",title:"Th\xF4ng tin c\xE1 nh\xE2n",sub:b,subClass:"settings-row-sub-email",value:"",icon:y}),x.push({id:"appearance",title:"Giao di\u1EC7n & M\xE0u s\u1EAFc",sub:"",value:`${s} \xB7 ${c}`,icon:k.palette},{id:"display",title:"Hi\u1EC3n th\u1ECB & B\u1ED1 c\u1EE5c",sub:"",value:u,icon:k.sliders},{id:"audio",title:"\xC2m thanh & Gi\u1ECDng \u0111\u1ECDc",sub:"",value:`${l} \xB7 ${Cn(kt(m.ttsRate))}`,icon:k.volume}),a&&x.push({id:"exam",title:"Ph\xF2ng thi Tr\u1EAFc nghi\u1EC7m",sub:"",value:h,icon:k.exam}),n&&e.data&&x.push({id:"classinfo",title:"L\u1EDBp h\u1ECDc & L\u1ECBch gi\u1EA3ng",sub:"",value:`${Pe().length} l\u1EDBp`,icon:k.users}),x.push({id:"data",title:"Sao l\u01B0u & \u0110\u1ED3ng b\u1ED9",sub:"",value:e.sessionToken?"K\u1EBFt n\u1ED1i":"Ngo\u1EA1i tuy\u1EBFn",icon:k.database},{id:"legal",title:"Ch\xEDnh s\xE1ch & \u0110i\u1EC1u kho\u1EA3n",sub:"",value:"",icon:k.lock},{id:"guide",title:"H\u01B0\u1EDBng d\u1EABn & Tr\u1EE3 gi\xFAp",sub:"",value:"",icon:k.helpCircle,accentLink:!0}),x}function la(t){const n=!!(e.settingsSearch||"").trim();return Ur(t).map(a=>{const i=!n&&e.settingsSection===a.id;return`
          <button
            type="button"
            data-settings-section="${a.id}"
            class="settings-menu-row ${i?"is-active":""} ${a.accentLink?"is-accent-link":""}"
            aria-current="${i?"page":"false"}"
          >
            <span class="settings-row-icon" aria-hidden="true">${a.icon}</span>
            <span class="settings-row-main">
              <span class="settings-row-title">${d(a.title)}</span>
              ${a.sub?`<span class="settings-row-sub ${a.subClass||""}">${d(a.sub)}</span>`:""}
            </span>
            ${a.value?`<span class="settings-row-value">${d(a.value)}</span>`:""}
            <span class="settings-row-chevron" aria-hidden="true">${k.chevronRight}</span>
          </button>
        `}).join("")}function Hr(t){const n=e.settingsSearch||"",a=!!n.trim(),i=t.currentUser?`<button type="button" id="btn-settings-logout" class="settings-logout-card">${k.logout}<span>\u0110\u0103ng xu\u1EA5t</span></button>`:`<button type="button" id="btn-settings-goto-login" class="settings-logout-card settings-login-card">${k.login}<span>\u0110\u0103ng nh\u1EADp t\xE0i kho\u1EA3n</span></button>`;return`
      <aside id="settings-nav-pane" class="settings-nav-pane" aria-label="Danh m\u1EE5c c\xE0i \u0111\u1EB7t">
        <div class="settings-search-wrap">
          <div class="settings-search-pill">
            <span class="settings-search-icon" aria-hidden="true">${k.search}</span>
            <input
              id="settings-search-input"
              class="settings-search-input"
              type="search"
              value="${d(n)}"
              placeholder="T\xECm trong c\xE0i \u0111\u1EB7t"
              autocomplete="off"
              aria-label="T\xECm trong c\xE0i \u0111\u1EB7t"
            />
            <button
              type="button"
              id="btn-settings-search-clear"
              class="settings-search-clear ${a?"":"hidden"}"
              aria-label="X\xF3a t\u1EEB kh\xF3a t\xECm ki\u1EBFm"
            >\u2715</button>
          </div>
        </div>
        <div id="settings-menu-card" class="settings-menu-card" role="navigation" aria-label="Nh\xF3m c\xE0i \u0111\u1EB7t">
          ${la(t)}
        </div>
        ${i}
      </aside>
    `}function da(t){const n=(e.settingsSearch||"").trim(),a=n.length>0,i=Ct(e.settingsSection,t.isTeacherOwner)||"appearance",r=a?"K\u1EBFt qu\u1EA3 t\xECm ki\u1EBFm":pe[i]||"C\xE0i \u0111\u1EB7t";let s="";return a?s=jr(t,n):i==="account"?s=Mr(t):i==="display"?s=Tr(t):i==="audio"?s=Ir(t):i==="exam"?s=Ar(t):i==="classinfo"?s=Br(t):i==="data"?s=fi(t):i==="legal"?s=Nr():i==="guide"?s=Lr():s=Er(t),`
      <div class="settings-subpage-bar">
        <button type="button" id="btn-settings-back" class="settings-back-btn" aria-label="Quay l\u1EA1i danh s\xE1ch c\xE0i \u0111\u1EB7t">
          ${k.backArrow}
        </button>
        <h4 class="settings-subpage-title">${d(r)}</h4>
      </div>
      ${s}
    `}function ua(){const t=document.getElementById("settings-shell"),n=document.getElementById("settings-detail-pane");if(!t||!n)return;const a=ra(),i=!!(e.settingsSearch||"").trim();t.classList.toggle("is-searching",i);const r=document.getElementById("btn-settings-search-clear");r&&r.classList.toggle("hidden",!i);const s=document.getElementById("settings-menu-card");s&&(s.innerHTML=la(a),ma()),n.innerHTML=da(a),pa(a)}function oe(){const t=document.getElementById("settings-shell"),n=document.getElementById("settings-detail-pane");if(!t||!n){Je(null,{preserveUi:!0});return}const a=ra(),i=Ct(e.settingsSection,a.isTeacherOwner)||"appearance";e.settingsSection=i;const r=!!(e.settingsSearch||"").trim(),s=e.settingsMobileView==="detail";t.classList.toggle("is-mobile-list",!s),t.classList.toggle("is-mobile-detail",s),t.classList.toggle("is-searching",r);const c=document.getElementById("btn-settings-search-clear");c&&c.classList.toggle("hidden",!r);const u=document.getElementById("settings-menu-card");u&&(u.innerHTML=la(a),ma()),n.innerHTML=da(a),n.scrollTop=0,pa(a)}function _r(){const t=document.getElementById("settings-search-input");t&&(t.addEventListener("input",()=>{e.settingsSearch=t.value||"",ua()}),t.addEventListener("keydown",r=>{r.key==="Escape"&&e.settingsSearch&&(r.stopPropagation(),e.settingsSearch="",t.value="",ua())}));const n=document.getElementById("btn-settings-search-clear");n&&n.addEventListener("click",()=>{e.settingsSearch="",t&&(t.value="",t.focus()),ua()});const a=document.getElementById("btn-settings-goto-login");a&&a.addEventListener("click",()=>{ie(),Oa()});const i=document.getElementById("btn-settings-logout");i&&i.addEventListener("click",()=>{Ee({title:"\u0110\u0103ng xu\u1EA5t kh\u1ECFi t\xE0i kho\u1EA3n?",message:"Em c\xF3 ch\u1EAFc mu\u1ED1n \u0111\u0103ng xu\u1EA5t kh\u1ECFi phi\xEAn h\u1ECDc hi\u1EC7n t\u1EA1i kh\xF4ng?",confirmLabel:"\u0110\u0103ng xu\u1EA5t",danger:!0,onConfirm:async()=>{ie(),await Xi()},onCancel:()=>Je(e.settingsSection||"account")})})}function ma(){document.querySelectorAll("#settings-menu-card [data-settings-section]").forEach(t=>{t.addEventListener("click",()=>{const n=t.getAttribute("data-settings-section"),a=Ct(n,We());if(a){if(e.settingsSearch){e.settingsSearch="";const i=document.getElementById("settings-search-input");i&&(i.value="")}e.settingsSection=a,e.settingsMobileView="detail",oe()}})})}function Pr(t,{onConfirm:n,onError:a}={}){const i=new FileReader;i.onerror=()=>{typeof a=="function"&&a("Kh\xF4ng th\u1EC3 \u0111\u1ECDc t\u1EC7p \u1EA3nh t\u1EEB thi\u1EBFt b\u1ECB.")},i.onload=()=>{const r=String(i.result||"");if(!r.startsWith("data:image/")){typeof a=="function"&&a("Ch\u1EC9 h\u1ED7 tr\u1EE3 \u1EA3nh \u0111\u1ECBnh d\u1EA1ng JPG, PNG ho\u1EB7c WEBP.");return}const s=document.getElementById("avatar-crop-overlay");s&&s.remove();const c=document.createElement("div");c.id="avatar-crop-overlay",c.className="avatar-crop-overlay",c.setAttribute("role","dialog"),c.setAttribute("aria-modal","true"),c.setAttribute("aria-label","C\u1EADp nh\u1EADt \u1EA3nh \u0111\u1EA1i di\u1EC7n"),c.innerHTML=`
        <header class="avatar-crop-header">
          <button type="button" id="btn-avatar-crop-cancel" class="avatar-crop-top-btn cursor-pointer" aria-label="Quay l\u1EA1i">
            ${k.backArrow}
          </button>
          <h3 class="avatar-crop-title">C\u1EADp nh\u1EADt \u1EA3nh \u0111\u1EA1i di\u1EC7n</h3>
          <button type="button" id="btn-avatar-crop-top-ok" class="avatar-crop-top-btn cursor-pointer" aria-label="X\xE1c nh\u1EADn \u1EA3nh \u0111\u1EA1i di\u1EC7n" title="X\xE1c nh\u1EADn">
            ${k.check}
          </button>
        </header>
        <div class="avatar-crop-subbar">B\u1EA1n c\xF3 th\u1EC3 di chuy\u1EC3n ho\u1EB7c zoom \u1EA3nh</div>
        <div class="avatar-crop-body">
          <div id="avatar-crop-stage" class="avatar-crop-stage">
            <img id="avatar-crop-img" src="${r}" alt="Xem tr\u01B0\u1EDBc \u1EA3nh \u0111\u1EA1i di\u1EC7n" class="avatar-crop-img" draggable="false" />
            <div class="avatar-crop-mask" aria-hidden="true"></div>
          </div>
        </div>
        <footer class="avatar-crop-footer">
          <div class="avatar-crop-zoom-row">
            <button type="button" id="btn-avatar-zoom-out" class="avatar-crop-zoom-btn cursor-pointer" aria-label="Thu nh\u1ECF">\u2212</button>
            <input id="avatar-crop-zoom" type="range" min="1" max="3" step="0.02" value="1" class="avatar-crop-slider" aria-label="Ph\xF3ng to ho\u1EB7c thu nh\u1ECF \u1EA3nh" />
            <button type="button" id="btn-avatar-zoom-in" class="avatar-crop-zoom-btn cursor-pointer" aria-label="Ph\xF3ng to">+</button>
          </div>
          <div class="avatar-crop-actions">
            <button type="button" id="btn-avatar-crop-cancel-bottom" class="avatar-crop-cancel-btn cursor-pointer">H\u1EE7y</button>
            <button type="button" id="btn-avatar-crop-confirm" class="btn-cobalt avatar-crop-confirm-btn cursor-pointer">L\u01B0u \u1EA3nh \u0111\u1EA1i di\u1EC7n</button>
          </div>
        </footer>
      `,document.body.appendChild(c);const u=document.getElementById("avatar-crop-stage"),l=document.getElementById("avatar-crop-img"),m=document.getElementById("avatar-crop-zoom"),h=document.getElementById("btn-avatar-crop-confirm"),g=document.getElementById("btn-avatar-crop-top-ok"),y=document.getElementById("btn-avatar-crop-cancel"),b=document.getElementById("btn-avatar-crop-cancel-bottom"),x=document.getElementById("btn-avatar-zoom-out"),w=document.getElementById("btn-avatar-zoom-in");let N=1,j=0,A=0,T=!1,M=0,f=0,$=0,I=0;const E=()=>{const G=u&&u.clientWidth||300,O=l?.naturalWidth||1,U=l?.naturalHeight||1,P=Math.max(G/O,G/U)*N,_=O*P,V=U*P,K=Math.max(0,(_-G)/2),ne=Math.max(0,(V-G)/2);return{s:G,w:O,h:U,scale:P,dispW:_,dispH:V,maxOffX:K,maxOffY:ne}},L=()=>{if(!l)return;const{dispW:G,dispH:O,maxOffX:U,maxOffY:F}=E();j=Math.max(-U,Math.min(U,j)),A=Math.max(-F,Math.min(F,A)),l.style.width=`${G}px`,l.style.height=`${O}px`,l.style.transform=`translate(calc(-50% + ${j}px), calc(-50% + ${A}px))`};if(l.complete&&l.naturalWidth>0?L():l.onload=L,m&&m.addEventListener("input",()=>{N=Math.max(1,Math.min(3,parseFloat(m.value)||1)),L()}),x&&m&&x.addEventListener("click",()=>{N=Math.max(1,Number((N-.2).toFixed(2))),m.value=String(N),L()}),w&&m&&w.addEventListener("click",()=>{N=Math.min(3,Number((N+.2).toFixed(2))),m.value=String(N),L()}),u){u.addEventListener("pointerdown",O=>{T=!0,M=O.clientX,f=O.clientY,$=j,I=A;try{u.setPointerCapture(O.pointerId)}catch{}}),u.addEventListener("pointermove",O=>{T&&(j=$+(O.clientX-M),A=I+(O.clientY-f),L())});const G=()=>{T=!1};u.addEventListener("pointerup",G),u.addEventListener("pointercancel",G)}const q=()=>c.remove();y&&y.addEventListener("click",q),b&&b.addEventListener("click",q);const R=async()=>{if(!l||!l.naturalWidth)return;const{s:G,scale:O,dispW:U,dispH:F}=E(),P=(U-G)/2-j,_=(F-G)/2-A,V=Math.max(0,P/O),K=Math.max(0,_/O),ne=Math.min(l.naturalWidth-V,G/O),Y=Math.min(l.naturalHeight-K,G/O),se=document.createElement("canvas");se.width=512,se.height=512,se.getContext("2d").drawImage(l,V,K,ne,Y,0,0,512,512);const de=se.toDataURL("image/png");h&&(h.disabled=!0,h.textContent="\u0110ang t\u1EA3i \u1EA3nh..."),g&&(g.disabled=!0);try{typeof n=="function"&&await n(de,"avatar.png"),q()}catch(le){h&&(h.disabled=!1,h.textContent="L\u01B0u \u1EA3nh \u0111\u1EA1i di\u1EC7n"),g&&(g.disabled=!1),typeof a=="function"&&a(le?.message||"Kh\xF4ng th\u1EC3 t\u1EA3i \u1EA3nh \u0111\u1EA1i di\u1EC7n l\xEAn.")}};h&&h.addEventListener("click",R),g&&g.addEventListener("click",R)},i.readAsDataURL(t)}function pa(t){const{isTeacherOwner:n}=t,a=document.getElementById("settings-detail-pane");if(!a)return;const i=document.getElementById("btn-settings-back");i&&i.addEventListener("click",()=>{if((e.settingsSearch||"").trim()){e.settingsSearch="";const f=document.getElementById("settings-search-input");f&&(f.value="")}e.settingsMobileView="list",oe()}),a.querySelectorAll("[data-jump-section]").forEach(f=>{f.addEventListener("click",()=>{const $=Ct(f.getAttribute("data-jump-section"),We());if(!$)return;e.settingsSearch="";const I=document.getElementById("settings-search-input");I&&(I.value=""),e.settingsSection=$,e.settingsMobileView="detail",oe()})}),a.querySelectorAll("[data-settings-goto-login]").forEach(f=>{f.addEventListener("click",()=>{ie(),Oa()})}),a.querySelectorAll("[data-choose-theme]").forEach(f=>{f.addEventListener("click",()=>{const $=f.getAttribute("data-choose-theme");$&&ai($,{reopenModal:!0})})}),a.querySelectorAll("[data-save-class-default]").forEach(f=>{f.addEventListener("click",async()=>{if(!n||!e.data)return;const $=f.getAttribute("data-save-class-default");if(!ye($))return;if(f.disabled=!0,e.data.classInfo=e.data.classInfo||{},e.data.classInfo.defaultTheme=$,await Te()){const E=st.find(L=>L.id===$);H(`\u0110\xE3 \u0111\u1EB7t "${E?E.name:$}" l\xE0m gam m\xE0u m\u1EB7c \u0111\u1ECBnh cho c\u1EA3 l\u1EDBp.`,"success"),oe()}else f.disabled=!1})}),a.querySelectorAll("[data-set-color-mode]").forEach(f=>{f.addEventListener("click",()=>{const $=f.getAttribute("data-set-color-mode")==="dark"?"dark":"light";ve({colorMode:$}),S(),H($==="dark"?"\u0110\xE3 b\u1EADt giao di\u1EC7n N\u1EC1n t\u1ED1i d\u1ECBu m\u1EAFt.":"\u0110\xE3 chuy\u1EC3n v\u1EC1 giao di\u1EC7n N\u1EC1n s\xE1ng.","success"),oe()})}),a.querySelectorAll("[data-set-font-scale]").forEach(f=>{f.addEventListener("click",()=>{const $=f.getAttribute("data-set-font-scale");ve({fontScale:$}),H("\u0110\xE3 c\u1EADp nh\u1EADt c\u1EE1 ch\u1EEF hi\u1EC3n th\u1ECB.","success"),oe()})}),a.querySelectorAll("[data-set-sidebar-default]").forEach(f=>{f.addEventListener("click",()=>{const $=f.getAttribute("data-set-sidebar-default")==="1";ve({sidebarDefaultExpanded:$}),e.sidebarExpanded=$,S(),H($?"\u0110\xE3 chuy\u1EC3n thanh \u0111i\u1EC1u h\u01B0\u1EDBng sang ch\u1EBF \u0111\u1ED9 M\u1EDF r\u1ED9ng.":"\u0110\xE3 thu g\u1ECDn thanh \u0111i\u1EC1u h\u01B0\u1EDBng.","info"),oe()})}),a.querySelectorAll("[data-set-hero-bg]").forEach(f=>{f.addEventListener("click",()=>{const $=f.getAttribute("data-set-hero-bg"),I=$==="gate"?"gate":$==="campus"?"campus":"bus";e.heroBgMode=I,e.loginBgMode=I,ve({heroBgMode:I}),S(),H(`\u0110\xE3 \u0111\u1ED5i sang \u1EA3nh n\u1EC1n ${I==="gate"?"C\u1ED5ng tr\u01B0\u1EDDng":I==="campus"?"S\xE2n tr\u01B0\u1EDDng":"Chuy\u1EBFn xe ti\u1EBFng Anh"}.`,"info"),oe()})});const r=document.getElementById("toggle-workspace-bg");r&&r.addEventListener("click",()=>{const f=re().workspaceBgEnabled===!1;ve({workspaceBgEnabled:f}),H(f?"\u0110\xE3 b\u1EADt n\u1EC1n \u1EA3nh trong l\u1EDBp h\u1ECDc":"\u0110\xE3 t\u1EAFt n\u1EC1n \u1EA3nh \u2014 d\xF9ng n\u1EC1n m\xE0u tr\u01A1n m\u1EB7c \u0111\u1ECBnh","info"),oe()});const s=document.getElementById("toggle-reduced-motion");s&&s.addEventListener("click",()=>{const f=!re().reducedMotion;ve({reducedMotion:f}),H(f?"\u0110\xE3 b\u1EADt ch\u1EBF \u0111\u1ED9 gi\u1EA3m chuy\u1EC3n \u0111\u1ED9ng.":"\u0110\xE3 b\u1EADt l\u1EA1i \u0111\u1EA7y \u0111\u1EE7 hi\u1EC7u \u1EE9ng chuy\u1EC3n \u0111\u1ED9ng.","info"),oe()}),a.querySelectorAll("[data-set-tts-accent]").forEach(f=>{f.addEventListener("click",()=>{const $=f.getAttribute("data-set-tts-accent")==="en-GB"?"en-GB":"en-US",I=!!(B.speechSynthesis?.speaking||e.speechState.playing);ve({ttsAccent:$}),H(`\u0110\xE3 ch\u1ECDn gi\u1ECDng \u0111\u1ECDc ${$==="en-GB"?"Anh - Anh":"Anh - M\u1EF9"}.`,"success"),oe(),I&&Et(e.speechState.lastText||"Welcome to Ms. Mai Huynh English class. Listen carefully and choose the best answer.")})}),a.querySelectorAll("[data-set-tts-rate]").forEach(f=>{f.addEventListener("click",()=>{const $=kt(f.getAttribute("data-set-tts-rate")),I=!!(B.speechSynthesis?.speaking||e.speechState.playing);ve({ttsRate:$}),Fr($),H(`\u0110\xE3 ch\u1EC9nh t\u1ED1c \u0111\u1ED9 \u0111\u1ECDc ${Cn($)}.`,"success"),oe(),I&&Et(e.speechState.lastText||"Welcome to Ms. Mai Huynh English class. Listen carefully and choose the best answer.",$)})});const c=document.getElementById("btn-test-tts");c&&c.addEventListener("click",()=>{Et("Welcome to Ms. Mai Huynh English class. Listen carefully and choose the best answer.")});const u=document.getElementById("btn-stop-test-tts");u&&u.addEventListener("click",lt);const l=document.getElementById("toggle-exam-auto-advance");l&&l.addEventListener("click",()=>{const f=!re().examAutoAdvance;ve({examAutoAdvance:f}),H(f?"\u0110\xE3 b\u1EADt t\u1EF1 \u0111\u1ED9ng cu\u1ED9n c\xE2u ti\u1EBFp theo.":"\u0110\xE3 t\u1EAFt t\u1EF1 \u0111\u1ED9ng cu\u1ED9n c\xE2u.","info"),oe()});const m=document.getElementById("toggle-exam-confirm-submit");m&&m.addEventListener("click",()=>{const f=!re().examConfirmSubmit;ve({examConfirmSubmit:f}),H(f?"\u0110\xE3 b\u1EADt c\u1EA3nh b\xE1o c\xE2u b\u1ECF tr\u1ED1ng khi n\u1ED9p b\xE0i.":"\u0110\xE3 t\u1EAFt c\u1EA3nh b\xE1o c\xE2u b\u1ECF tr\u1ED1ng.","info"),oe()});const h=f=>{if(!f||!e.currentUser)return;const $=["name","avatarUrl","email","dob","gender","province","phone","facebook","school","bio"];$.forEach(L=>{Object.prototype.hasOwnProperty.call(f,L)&&(e.currentUser[L]=f[L])});const I=String(e.currentUser.code||"").trim().toUpperCase();let E=null;e.currentUser.role==="teacher"&&e.data?((!e.data.teacherAccount||typeof e.data.teacherAccount!="object")&&(e.data.teacherAccount={}),E=e.data.teacherAccount):Array.isArray(e.data?.students)&&(E=e.data.students.find(L=>String(L.code||"").trim().toUpperCase()===I)||null),E&&$.forEach(L=>{Object.prototype.hasOwnProperty.call(f,L)&&(E[L]=f[L])})},g=(f,$)=>{const I=document.getElementById("acc-form-feedback");I&&(I.textContent=f,I.className=`text-xs font-semibold px-3 py-2.5 rounded-xl border ${$?"bg-rose-50 text-rose-700 border-rose-200":"bg-emerald-50 text-emerald-700 border-emerald-200"}`)},y=document.getElementById("btn-acc-dob-picker"),b=document.getElementById("acc-dob");y&&b&&y.addEventListener("click",()=>{if(typeof b.showPicker=="function")try{b.showPicker();return}catch{}b.focus()});const x=document.getElementById("btn-change-avatar"),w=document.getElementById("acc-avatar-input");x&&w&&(x.addEventListener("click",()=>{w.click()}),w.addEventListener("change",()=>{const f=w.files?.[0];if(!f)return;const $=new Set(["image/jpeg","image/png","image/webp"]),I=xe(f.name);if(!new Set([".jpg",".jpeg",".png",".webp"]).has(I)&&!$.has(f.type)){g("Ch\u1EC9 h\u1ED7 tr\u1EE3 \u1EA3nh \u0111\u1ECBnh d\u1EA1ng JPG, PNG ho\u1EB7c WEBP.",!0),w.value="";return}if(f.size>5*1024*1024){g("\u1EA2nh \u0111\u1EA1i di\u1EC7n v\u01B0\u1EE3t qu\xE1 gi\u1EDBi h\u1EA1n t\u1ED1i \u0111a 5MB.",!0),w.value="";return}Pr(f,{onError:L=>{g(L,!0),w.value=""},onConfirm:async(L,q)=>{const R=x.querySelector("span"),G=R?R.textContent:"\u0110\u1ED5i \u1EA3nh \u0111\u1EA1i di\u1EC7n";x.disabled=!0,R&&(R.textContent="\u0110ang t\u1EA3i \u1EA3nh...");try{const O=await fetch("/api/account/avatar",{method:"POST",headers:$e({"Content-Type":"application/json"}),body:JSON.stringify({filename:q||"avatar.png",dataUrl:L})}),U=await O.json();if(!O.ok||!U.ok)throw new Error(U.error||"Kh\xF4ng th\u1EC3 t\u1EA3i \u1EA3nh \u0111\u1EA1i di\u1EC7n l\xEAn.");const F=U.user||{avatarUrl:U.url};h(F);const P=document.getElementById("acc-avatar-preview");P&&(F.avatarUrl||U.url)&&(P.innerHTML=`<img src="${d(F.avatarUrl||U.url)}" alt="\u1EA2nh \u0111\u1EA1i di\u1EC7n" class="profile-avatar-img" />`),W(),S(),H("\u0110\xE3 c\u1EADp nh\u1EADt \u1EA3nh \u0111\u1EA1i di\u1EC7n!","success"),oe()}finally{x.disabled=!1,R&&(R.textContent=G),w.value=""}}})}));const N=document.getElementById("settings-account-form");N&&N.addEventListener("submit",async f=>{f.preventDefault();const $=document.getElementById("acc-display-name"),I=document.getElementById("acc-email"),E=document.getElementById("acc-dob"),L=document.getElementById("acc-province"),q=document.getElementById("acc-phone"),R=document.getElementById("acc-facebook"),G=document.getElementById("acc-school"),O=document.getElementById("acc-bio"),U=N.querySelector('input[name="acc-gender"]:checked'),F=document.getElementById("acc-current-password"),P=document.getElementById("acc-new-password"),_=document.getElementById("acc-confirm-password"),V=document.getElementById("btn-save-account"),K=($?.value||"").trim(),ne=(I?.value||"").trim(),Y=(E?.value||"").trim(),se=U?U.value:"",te=(L?.value||"").trim(),de=(q?.value||"").trim(),le=(R?.value||"").trim(),at=(G?.value||"").trim(),ht=(O?.value||"").trim(),gt=(F?.value||"").trim(),Re=(P?.value||"").trim(),Ve=(_?.value||"").trim();if(!K){g("Vui l\xF2ng nh\u1EADp h\u1ECD v\xE0 t\xEAn hi\u1EC3n th\u1ECB.",!0),$?.focus();return}if(ne&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(ne)){g("\u0110\u1ECBa ch\u1EC9 email ch\u01B0a \u0111\xFAng \u0111\u1ECBnh d\u1EA1ng.",!0),I?.focus();return}if(de&&!/^[0-9+\-.\s()]{6,25}$/.test(de)){g("S\u1ED1 \u0111i\u1EC7n tho\u1EA1i ch\u01B0a h\u1EE3p l\u1EC7 (6\u201325 k\xFD t\u1EF1 s\u1ED1).",!0),q?.focus();return}if(Re){if(Re.length<4){g("M\u1EADt kh\u1EA9u m\u1EDBi c\u1EA7n c\xF3 \xEDt nh\u1EA5t 4 k\xFD t\u1EF1.",!0),P?.focus();return}if(Re!==Ve){g("X\xE1c nh\u1EADn m\u1EADt kh\u1EA9u m\u1EDBi ch\u01B0a kh\u1EDBp.",!0),_?.focus();return}if(!gt){g("Vui l\xF2ng nh\u1EADp m\u1EADt kh\u1EA9u hi\u1EC7n t\u1EA1i \u0111\u1EC3 x\xE1c th\u1EF1c \u0111\u1ED5i m\u1EADt kh\u1EA9u.",!0),F?.focus();return}}V&&(V.disabled=!0,V.textContent="\u0110ang l\u01B0u...");try{const Ge=await fetch("/api/account/update",{method:"POST",headers:$e({"Content-Type":"application/json"}),body:JSON.stringify({name:K,email:ne,dob:Y,gender:se,province:te,phone:de,facebook:le,school:at,bio:ht,currentPassword:gt,newPassword:Re})}),it=await Ge.json();if(!Ge.ok||!it.ok){g(it.error||"Kh\xF4ng th\u1EC3 c\u1EADp nh\u1EADt th\xF4ng tin c\xE1 nh\xE2n.",!0),V&&(V.disabled=!1,V.textContent="L\u01B0u thay \u0111\u1ED5i");return}h(it.user||{name:K,email:ne,dob:Y,gender:se,province:te,phone:de,facebook:le,school:at,bio:ht}),W(),S(),H("\u0110\xE3 l\u01B0u th\xF4ng tin c\xE1 nh\xE2n th\xE0nh c\xF4ng!","success"),oe()}catch{g("M\u1EA5t k\u1EBFt n\u1ED1i m\xE1y ch\u1EE7 khi c\u1EADp nh\u1EADt th\xF4ng tin c\xE1 nh\xE2n.",!0),V&&(V.disabled=!1,V.textContent="L\u01B0u thay \u0111\u1ED5i")}});const j=document.getElementById("settings-class-info-form");j&&j.addEventListener("submit",async f=>{if(f.preventDefault(),!n||!e.data)return;const $=(document.getElementById("sys-class-name")?.value||"").trim(),I=(document.getElementById("sys-class-schedule")?.value||"").trim();if(!$){H("Vui l\xF2ng nh\u1EADp t\xEAn l\u1EDBp h\u1ECDc.","warning");return}e.data.classInfo=e.data.classInfo||{},e.data.classInfo.className=$,e.data.classInfo.schedule=I,await Te()&&(S(),H("\u0110\xE3 l\u01B0u th\xF4ng tin l\u1EDBp h\u1ECDc & l\u1ECBch gi\u1EA3ng d\u1EA1y.","success"),oe())});const A=document.getElementById("btn-settings-export-json");A&&A.addEventListener("click",()=>{if(!e.data)return;const f=new Date().toISOString().slice(0,10),$=new Blob([JSON.stringify(e.data,null,2)],{type:"application/json;charset=utf-8"}),I=URL.createObjectURL($),E=document.createElement("a");E.href=I,E.download=`ms-mai-backup-${f}.json`,document.body.appendChild(E),E.click(),E.remove(),URL.revokeObjectURL(I),H(`\u0110\xE3 xu\u1EA5t file sao l\u01B0u ms-mai-backup-${f}.json`,"success")});const T=document.getElementById("input-settings-import-json");T&&T.addEventListener("change",f=>{const $=f.target.files?.[0];if(!$||!n)return;const I=new FileReader;I.onload=async()=>{try{const E=JSON.parse(String(I.result||"{}"));if(!E||typeof E!="object"||!Array.isArray(E.exams)||!Array.isArray(E.students)){H("File sao l\u01B0u kh\xF4ng \u0111\xFAng \u0111\u1ECBnh d\u1EA1ng d\u1EEF li\u1EC7u Ms. Mai Huynh.","error");return}const L=!!document.getElementById("settings-shell");Ee({title:"X\xE1c nh\u1EADn kh\xF4i ph\u1EE5c d\u1EEF li\u1EC7u",message:"Kh\xF4i ph\u1EE5c d\u1EEF li\u1EC7u t\u1EEB file n\xE0y s\u1EBD ghi \u0111\xE8 danh s\xE1ch hi\u1EC7n t\u1EA1i tr\xEAn m\xE1y ch\u1EE7. Ti\u1EBFp t\u1EE5c?",confirmLabel:"Kh\xF4i ph\u1EE5c d\u1EEF li\u1EC7u",cancelLabel:"H\u1EE7y",danger:!0,onConfirm:async()=>{e.data=E,await Te()&&(Rt(),S(),H("\u0110\xE3 kh\xF4i ph\u1EE5c to\xE0n b\u1ED9 d\u1EEF li\u1EC7u l\u1EDBp h\u1ECDc th\xE0nh c\xF4ng!","success"),L&&oe())},onCancel:()=>{L&&oe()}}),f.target.value=""}catch{H("Kh\xF4ng th\u1EC3 \u0111\u1ECDc file JSON sao l\u01B0u.","error")}},I.readAsText($,"utf-8")});const M=document.getElementById("btn-settings-sync-now");M&&M.addEventListener("click",async()=>{if(!e.sessionToken){H("Vui l\xF2ng \u0111\u0103ng nh\u1EADp \u0111\u1EC3 \u0111\u1ED3ng b\u1ED9 d\u1EEF li\u1EC7u.","warning");return}if(M.disabled=!0,M.textContent="\u0110ang \u0111\u1ED3ng b\u1ED9...",await Gt())Rt(),S(),H("\u0110\xE3 \u0111\u1ED3ng b\u1ED9 d\u1EEF li\u1EC7u m\u1EDBi nh\u1EA5t t\u1EEB m\xE1y ch\u1EE7!","success"),oe();else{if(!e.sessionToken){S(),H("Phi\xEAn \u0111\u0103ng nh\u1EADp \u0111\xE3 h\u1EBFt h\u1EA1n. Vui l\xF2ng \u0111\u0103ng nh\u1EADp l\u1EA1i.","warning");return}M.disabled=!1,M.textContent="\u0110\u1ED3ng b\u1ED9 ngay",H("Kh\xF4ng th\u1EC3 \u0111\u1ED3ng b\u1ED9 d\u1EEF li\u1EC7u l\xFAc n\xE0y.","warning")}}),a.querySelectorAll("#btn-settings-reset-prefs, [data-reset-prefs]").forEach(f=>{f.addEventListener("click",()=>{const $=e.settingsSection||"guide";Ee({title:"\u0110\u1EB7t l\u1EA1i c\xE0i \u0111\u1EB7t m\u1EB7c \u0111\u1ECBnh?",message:"To\xE0n b\u1ED9 t\xF9y ch\u1EC9nh giao di\u1EC7n, c\u1EE1 ch\u1EEF, thanh menu v\xE0 gi\u1ECDng \u0111\u1ECDc tr\xEAn thi\u1EBFt b\u1ECB n\xE0y s\u1EBD \u0111\u01B0\u1EE3c kh\xF4i ph\u1EE5c v\u1EC1 m\u1EB7c \u0111\u1ECBnh.",confirmLabel:"\u0110\u1EB7t l\u1EA1i m\u1EB7c \u0111\u1ECBnh",danger:!0,onConfirm:()=>{ve({...De}),e.sidebarExpanded=De.sidebarDefaultExpanded,e.heroBgMode="bus",e.loginBgMode="bus";const I=Ot(),E=e.currentUser?.code?String(e.currentUser.code).toUpperCase():"";E&&I.byUser[E]&&delete I.byUser[E];const L=!n&&ye(e.data?.classInfo?.defaultTheme)?e.data.classInfo.defaultTheme:"cobalt";n?(I.userChosen=!1,An(I),ct("crimson")):(I.activeFallback=L,I.userChosen=!1,An(I),ct(L)),S(),Je($),H("\u0110\xE3 kh\xF4i ph\u1EE5c to\xE0n b\u1ED9 c\xE0i \u0111\u1EB7t c\xE1 nh\xE2n v\u1EC1 m\u1EB7c \u0111\u1ECBnh.","success")},onCancel:()=>Je($)})})})}function Je(t=null,n={}){const a=We(),i=!!(n&&n.preserveUi),r=!t||t==="menu"||t==="1";if(r)Ct(e.settingsSection,a)||(e.settingsSection="appearance");else{const l=Ct(t,a);l&&(e.settingsSection=l)}if(i&&document.getElementById("settings-shell")){oe();return}i||(n&&(n.mobileView==="list"||n.mobileView==="detail")?e.settingsMobileView=n.mobileView:e.settingsMobileView=r?"list":"detail",n&&n.preserveSearch||(e.settingsSearch=""));const s=ra(),c=!!(e.settingsSearch||"").trim(),u=e.settingsMobileView==="detail"?"is-mobile-detail":"is-mobile-list";Se("C\xE0i \u0111\u1EB7t",`
        <div id="settings-shell" class="settings-modal-shell ${u} ${c?"is-searching":""}">
          ${Hr(s)}
          <section id="settings-detail-pane" class="settings-detail-pane" aria-label="Chi ti\u1EBFt c\xE0i \u0111\u1EB7t">
            ${da(s)}
          </section>
        </div>
      `,"max-w-4xl",{panelClass:"settings-modal-panel",bodyClass:"settings-modal-body"}),_r(),ma(),pa(s)}function Fr(t=null){if(typeof document>"u")return;const n=t!==null?Number(t):re().ttsRate,a=Number.isFinite(n)?Math.min(2,Math.max(.5,n)):1;document.querySelectorAll("audio").forEach(i=>{try{i.defaultPlaybackRate=a,i.playbackRate=a}catch{}})}const Or=/\b(albert|bad news|bahh|bells|boing|bubbles|cellos|deranged|fred|good news|hysterical|jester|organ|princess|ralph|superstar|trinoids|whisper|wobble|zarvox|eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley)\b/i;function Xe(t){return String(t||"").replace(/_/g,"-").toLowerCase()}function qr(t,n){if(!Array.isArray(t)||t.length===0)return null;const a=Xe(n||"en-US"),i=t.filter(s=>s&&!Or.test(String(s.name||""))),r=i.length>0?i:t;return r.find(s=>s.localService&&Xe(s.lang)===a)||r.find(s=>Xe(s.lang)===a)||r.find(s=>s.localService&&Xe(s.lang).startsWith(a))||r.find(s=>s.localService&&Xe(s.lang).startsWith("en"))||r.find(s=>Xe(s.lang).startsWith(a))||r.find(s=>{const c=Xe(s.lang);return c.startsWith("en-gb")||c.startsWith("en-us")})||r.find(s=>Xe(s.lang).startsWith("en"))||null}function lt(){wt&&(clearTimeout(wt),wt=null),Pt=null;const t=B.speechSynthesis;if(t)try{(t.speaking||t.pending)&&t.cancel()}catch{}e.speechState.playing=!1}function Et(t,n=null){const a=B.speechSynthesis;if(!a){H("Tr\xECnh duy\u1EC7t kh\xF4ng h\u1ED7 tr\u1EE3 \u0111\u1ECDc gi\u1ECDng n\xF3i.","warning");return}const i=String(t||"").trim();if(!i)return;const r=re(),s=r.ttsAccent==="en-GB"?"en-GB":"en-US",c=typeof n=="number"&&Number.isFinite(n)?n:kt(r.ttsRate),u=Math.min(2,Math.max(.5,c));e.speechState.lastText=i,wt&&(clearTimeout(wt),wt=null),Pt=null;try{(a.speaking||a.pending)&&a.cancel(),a.paused&&a.resume()}catch{}const l=B.SpeechSynthesisUtterance||SpeechSynthesisUtterance,m=new l(i),h=a.getVoices?a.getVoices():[],g=qr(h,s);g&&(m.voice=g),m.lang=s,m.rate=u,m.pitch=1,Pt=m;const y=()=>{Pt===m&&(Pt=null,e.speechState.playing=!1)};m.onend=y,m.onerror=y,e.speechState.playing=!0,a.speak(m);try{a.paused&&a.resume()}catch{}H(`\u0110ang ph\xE1t gi\u1ECDng \u0111\u1ECDc ${s==="en-GB"?"Anh - Anh":"Anh - M\u1EF9"} (${Cn(u)})...`,"info")}function dt(){En&&(clearInterval(En),En=null)}function ut(){if(typeof Tn=="function"){try{Tn()}catch{}Tn=null}}function Rr(t){return t?{examId:t.examId,answers:t.answers||{},flagged:t.flagged||{},currentQ:t.currentQ||0,remainingSec:t.remainingSec,unlimitedTime:!!t.unlimitedTime,questionOrder:Array.isArray(t.questionOrder)?t.questionOrder:null,optionOrders:t.optionOrders&&typeof t.optionOrders=="object"?t.optionOrders:null,examPassword:t.examPassword||"",proctorWarnings:Number(t.proctorWarnings||0),startedAtMs:Number(t.startedAtMs||0)||null,result:t.result||null}:null}function W(){if(!e.sessionToken||!e.currentUser){bi();return}try{sessionStorage.setItem(fn,JSON.stringify({sessionToken:e.sessionToken,currentUser:e.currentUser,screen:e.screen,studentTab:e.studentTab,teacherTab:e.teacherTab,courseSubTab:e.courseSubTab,courseEditingId:e.courseEditingId,courseStudioTab:e.courseStudioTab,courseStudioView:e.courseStudioView,courseStudioReturnView:e.courseStudioReturnView,courseStudioTopicIdx:e.courseStudioTopicIdx,courseJourneyCourseId:e.courseJourneyCourseId,courseJourneyTab:e.courseJourneyTab,courseJourneyPreviewMode:e.courseJourneyPreviewMode,previewingAsStudent:e.previewingAsStudent,previewStudentCode:e.previewStudentCode,activeExam:Rr(e.activeExam)}))}catch{}}function bi(){try{sessionStorage.removeItem(fn)}catch{}}function ha(){e.countdownTimerId&&(clearInterval(e.countdownTimerId),e.countdownTimerId=null)}function Vt(){ha(),dt(),ut(),e.activeExam?.timerId&&clearInterval(e.activeExam.timerId);try{document.fullscreenElement&&typeof document.exitFullscreen=="function"&&Promise.resolve(document.exitFullscreen()).catch(()=>{})}catch{}ie(),lt(),Ze(),me=null,ae=null,ot=null,je=null,St=!1,he=!1,$t=!1,Ft=!1,In=!1,ei=null,Ue=null,He=null,e.sessionToken="",e.currentUser=null,e.data=null,e.previewingAsStudent=!1,e.previewStudentCode="",e.showPassword=!1,e.loginSubmitting=!1,e.activeExam=null,e.examLobbyId=null,e.examLobbyView="info",e.examShowQMap=!1,e.examFilter="all",e.materialFilter="T\u1EA5t c\u1EA3",e.materialSearch="",e.teacherMaterialSearch="",e.materialUploadMode="",e.materialUploadStep=1,e.materialHtmlCode="",e.teacherSelectedClass="",e.studentsSubTab="roster",e.teacherRosterFolderOpen=!1,e.teacherRosterPage=1,e.teacherCodesPage=1,e.teacherGradeExamFilter="all",e.teacherExamSubTab="word",e.parsedPreview=null,e.examStudio=B.MS_MAI_EXAM_STUDIO?B.MS_MAI_EXAM_STUDIO.createInitialState():null,e.accountsStudio=B.MS_MAI_ACCOUNTS_STUDIO?B.MS_MAI_ACCOUNTS_STUDIO.createInitialState():null,e.publicHtmlStudio=B.MS_MAI_PUBLIC_HTML_STUDIO?B.MS_MAI_PUBLIC_HTML_STUDIO.createInitialState():null,e.pendingExamDeepLink="",e.loginCode="",e.loginError="",e.socialFlow=null,e.settingsSection="appearance",e.settingsMobileView="list",e.settingsSearch="",e.dailyQuizSelected=null,e.dailyQuizBonusXp=0,e.courseSubTab="list",e.courseEditingId=null,e.courseTitleDraft="",e.courseSubDraft="",e.courseSelectedClasses=[],e.courseDraftLessons=[],e.courseEditingLessonIdx=-1,e.courseLessonTitleDraft="",e.courseLessonContentDraft="",e.courseLessonAttachmentDraft=null,e.courseShowAttachPanel=!1,e.courseAttachMode="choice",e.courseAttachDriveInput="",e.courseAttachError="",e.courseFormError="",e.courseStudioTab="content",e.courseStudioView="hub",e.courseStudioReturnView="hub",e.courseStudioTopicIdx=0,e.courseStudioItemTypeFilter="all",e.courseStudioEditorStep=1,e.courseStudioProgressClassFilter="ALL",e.courseStudioProgressNeedsRemindOnly=!1,e.courseStudioRenamingTopic=!1,e.courseStudioIsNewItem=!1,e.courseStudioDraft=null,e.courseStudioExpandedUnits={},e.courseStudioSelectedUnitIdx=0,e.courseStudioSelectedItemIdx=0,e.courseStudioItemDraft=null,e.courseStudioItemSnapshot=null,e.courseStudioShowClassPicker=!1,e.courseStudioEditingUnitIdx=-1,e.courseJourneyCourseId=null,e.courseJourneyTab="journey",e.courseJourneyExpandedUnits={},e.courseJourneySelectedDay=null,e.courseJourneyPreviewMode=!1,e.courseJourneyReturnTarget="list",e.courseExamReturnContext=null,e.screen="welcome",bi(),os(null),vi(),Rt()}function $e(t={}){const n={...t};return e.sessionToken&&(n.Authorization=`Bearer ${e.sessionToken}`),n}function vi(){e.screen==="exam"&&e.activeExam&&!e.activeExam.result?B.onbeforeunload=t=>(t.preventDefault(),t.returnValue="",""):B.onbeforeunload=null}async function Gt(){if(!e.sessionToken)return!1;try{const t=await fetch("/api/state",{headers:$e()});if(t.status===401||t.status===403)return Vt(),!1;if(!t.ok)return!1;const n=await t.json();return n.exists&&n.state?(e.data=n.state,!0):n.exists===!1?(e.data=JSON.parse(JSON.stringify(B.MS_MAI_DEFAULT_STATE)),!0):!1}catch{return!1}}async function ga(t,n=""){if(e.sessionToken=t.token,e.currentUser=t.user,e.previewingAsStudent=!1,e.previewStudentCode="",e.activeExam=null,e.loginCode="",e.loginError="",e.loginSubmitting=!1,e.socialFlow=null,!await Gt())return Vt(),e.screen="login",e.loginError="Kh\xF4ng th\u1EC3 t\u1EA3i d\u1EEF li\u1EC7u l\u1EDBp h\u1ECDc. Vui l\xF2ng \u0111\u0103ng nh\u1EADp l\u1EA1i.",S(),!1;if(t.user.role==="teacher")try{await Qn()}catch(s){H(s?.message||"Kh\xF4ng th\u1EC3 t\u1EA3i c\xF4ng c\u1EE5 qu\u1EA3n tr\u1ECB gi\xE1o vi\xEAn.","error")}e.screen=t.user.role==="teacher"?"teacher":"student",e.studentTab="home",e.teacherTab="students",e.teacherSelectedClass="",e.studentsSubTab="roster",e.teacherRosterFolderOpen=!1,e.teacherRosterPage=1,e.teacherCodesPage=1,e.accountsStudio=B.MS_MAI_ACCOUNTS_STUDIO?B.MS_MAI_ACCOUNTS_STUDIO.createInitialState():null,e.publicHtmlStudio=B.MS_MAI_PUBLIC_HTML_STUDIO?B.MS_MAI_PUBLIC_HTML_STUDIO.createInitialState():null,e.settingsSection="appearance",e.settingsMobileView="list",e.settingsSearch="",e.dailyQuizSelected=null,e.dailyQuizBonusXp=0,Rt(),W(),rn(e.screen,{push:!1}),xi()||S();const r=t.user.role==="teacher"?"Ch\xE0o m\u1EEBng C\xF4 Mai quay tr\u1EDF l\u1EA1i!":`Ch\xE0o m\u1EEBng ${t.user.name}!`;return H(n||r,"success"),!0}async function yi({provider:t="google",accessToken:n="",credential:a=""}){e.loginSubmitting=!0,e.loginError="",e.socialFlow=null,S();try{const i=await fetch("/api/social/auth",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({provider:"google",accessToken:n,credential:a})}),r=await i.json().catch(()=>({}));if(e.loginSubmitting=!1,!i.ok||!r.ok){e.loginError=r.error||"Kh\xF4ng th\u1EC3 x\xE1c th\u1EF1c t\xE0i kho\u1EA3n Google. Vui l\xF2ng th\u1EED l\u1EA1i.",S();return}if(r.status==="logged_in"){await ga(r,`Ch\xE0o m\u1EEBng ${r.user?.name||""} quay tr\u1EDF l\u1EA1i!`);return}if(e.screen="login",r.status==="pending_approval"){const s=r.request||{};e.socialFlow={step:"pending_approval",claimToken:r.claimToken||"",email:s.email||r.email||r.socialEmail||"",displayName:s.name||r.displayName||"",avatarUrl:s.avatarUrl||r.avatarUrl||"",className:s.className||"",joinCode:s.joinCode||"",request:s,loading:!1,error:""},S();return}e.socialFlow={step:"not_enrolled",claimToken:r.claimToken||"",email:r.email||r.socialEmail||r.socialId||"",displayName:r.displayName||"",googleDisplayName:r.displayName||"",studentFullName:"",avatarUrl:r.avatarUrl||"",codeChars:Array(10).fill(""),loading:!1,error:"",errorField:""},S()}catch{e.loginSubmitting=!1,e.loginError="Kh\xF4ng th\u1EC3 k\u1EBFt n\u1ED1i m\xE1y ch\u1EE7 \u0111\u1EC3 x\xE1c th\u1EF1c. Vui l\xF2ng th\u1EED l\u1EA1i.",S()}}function fa(){e.loginError="";try{if(B.google?.accounts?.oauth2)e.loginSubmitting=!0,S(),B.google.accounts.oauth2.initTokenClient({client_id:Ja,scope:"email profile openid",prompt:"select_account",callback:async n=>{if(n?.error||!n?.access_token){e.loginSubmitting=!1,e.loginError="\u0110\u0103ng nh\u1EADp Google ch\u01B0a ho\xE0n t\u1EA5t ho\u1EB7c \u0111\xE3 b\u1ECB h\u1EE7y.",S();return}await yi({provider:"google",accessToken:n.access_token})},error_callback:()=>{e.loginSubmitting=!1,e.loginError="C\u1EEDa s\u1ED5 \u0111\u0103ng nh\u1EADp Google \u0111\xE3 b\u1ECB \u0111\xF3ng.",S()}}).requestAccessToken();else{const t=`${B.location.origin}${B.location.pathname}`;B.location.href=`https://accounts.google.com/o/oauth2/v2/auth?client_id=${encodeURIComponent(Ja)}&redirect_uri=${encodeURIComponent(t)}&response_type=token&scope=${encodeURIComponent("email profile openid")}&prompt=select_account&state=google`}}catch{e.loginSubmitting=!1,e.loginError="Kh\xF4ng th\u1EC3 m\u1EDF c\u1EEDa s\u1ED5 \u0111\u0103ng nh\u1EADp Google.",S()}}async function ba(){const t=e.socialFlow;if(!t||t.step!=="not_enrolled"||t.loading)return;const n=Array.from(document.querySelectorAll(".glogin-code-cell"));n.length===10&&(t.codeChars=n.map(u=>String(u.value||"").replace(/[^A-Za-z0-9]/g,"").toUpperCase().slice(0,1)));const a=document.getElementById("glogin-student-name");a&&(t.studentFullName=String(a.value||""));const i=String(t.studentFullName||"").trim(),s=(Array.isArray(t.codeChars)?t.codeChars:[]).join("").replace(/[^A-Za-z0-9]/g,"").toUpperCase();if(s.length<6){t.errorField="code",t.error="Vui l\xF2ng nh\u1EADp \u0111\u1EA7y \u0111\u1EE7 m\xE3 tham gia l\u1EDBp m\xE0 c\xF4 Mai \u0111\xE3 g\u1EEDi (VD: 12A1-K7M2Q9).",S(),Array.from(document.querySelectorAll(".glogin-code-cell")).find(l=>!l.value)?.focus();return}if(i.length<2){t.errorField="name",t.error="Vui l\xF2ng nh\u1EADp h\u1ECD v\xE0 t\xEAn th\u1EADt c\u1EE7a em \u0111\u1EC3 c\xF4 Mai nh\u1EADn ra v\xE0 duy\u1EC7t v\xE0o l\u1EDBp.",S(),document.getElementById("glogin-student-name")?.focus();return}const c=s.length>4?`${s.slice(0,4)}-${s.slice(4)}`:s;t.studentFullName=i,t.loading=!0,t.error="",t.errorField="",S();try{const u=await fetch("/api/join/request",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({claimToken:t.claimToken||"",joinCode:c,name:i})}),l=await u.json().catch(()=>({}));if(!e.socialFlow)return;if(t.loading=!1,!u.ok||!l.ok){u.status===401?(t.claimToken="",t.errorField="",t.error=l.error||'Phi\xEAn x\xE1c th\u1EF1c Google \u0111\xE3 h\u1EBFt h\u1EA1n. Em h\xE3y b\u1EA5m "\u0110\u1ED5i email" \u0111\u1EC3 \u0111\u0103ng nh\u1EADp l\u1EA1i nh\xE9.'):(t.errorField=u.status===400&&String(l.error||"").toLowerCase().includes("h\u1ECD v\xE0 t\xEAn")?"name":"code",t.error=l.error||"M\xE3 tham gia l\u1EDBp ch\u01B0a ch\xEDnh x\xE1c ho\u1EB7c kh\xF4ng c\xF2n hi\u1EC7u l\u1EF1c."),S();return}if(l.status==="logged_in"){await ga(l,`Ch\xE0o m\u1EEBng ${l.user?.name||i} v\xE0o l\u1EDBp!`);return}if(l.status==="pending_approval"){const m=l.request||{};e.socialFlow={step:"pending_approval",claimToken:l.claimToken||t.claimToken||"",email:m.email||t.email||"",displayName:m.name||i,avatarUrl:m.avatarUrl||t.avatarUrl||"",className:m.className||"",joinCode:m.joinCode||c,request:m,loading:!1,error:""},S(),H("\u0110\xE3 g\u1EEDi y\xEAu c\u1EA7u v\xE0o l\u1EDBp cho c\xF4 Mai!","success");return}t.error=l.error||"Kh\xF4ng th\u1EC3 g\u1EEDi y\xEAu c\u1EA7u v\xE0o l\u1EDBp. Vui l\xF2ng th\u1EED l\u1EA1i.",S()}catch{e.socialFlow&&(e.socialFlow.loading=!1,e.socialFlow.error="Kh\xF4ng th\u1EC3 k\u1EBFt n\u1ED1i m\xE1y ch\u1EE7. Vui l\xF2ng th\u1EED l\u1EA1i.",S())}}async function Vr(){const t=e.socialFlow;if(!(!t||t.step!=="pending_approval"||t.loading)){t.loading=!0,t.error="",S();try{const n=await fetch("/api/join/check",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({claimToken:t.claimToken||""})}),a=await n.json().catch(()=>({}));if(!e.socialFlow)return;if(t.loading=!1,n.status===401){t.error=a.error||'Phi\xEAn ki\u1EC3m tra \u0111\xE3 h\u1EBFt h\u1EA1n. Em h\xE3y b\u1EA5m "D\xF9ng email kh\xE1c" \u0111\u1EC3 \u0111\u0103ng nh\u1EADp l\u1EA1i Google nh\xE9.',S();return}if(!n.ok||!a.ok){t.error=a.error||"Kh\xF4ng th\u1EC3 ki\u1EC3m tra tr\u1EA1ng th\xE1i duy\u1EC7t l\xFAc n\xE0y. Vui l\xF2ng th\u1EED l\u1EA1i.",S();return}if(a.status==="logged_in"){await ga(a,`C\xF4 Mai \u0111\xE3 duy\u1EC7t! Ch\xE0o m\u1EEBng ${a.user?.name||""}!`);return}if(a.status==="pending_approval"){a.request&&(t.request=a.request,t.className=a.request.className||t.className||"",t.joinCode=a.request.joinCode||t.joinCode||"",t.email=a.request.email||t.email||"",t.displayName=a.request.name||t.displayName||""),S(),H("C\xF4 Mai \u0111ang xem x\xE9t y\xEAu c\u1EA7u c\u1EE7a em. Vui l\xF2ng th\u1EED l\u1EA1i sau nh\xE9!","info");return}const i=a.error||"Y\xEAu c\u1EA7u c\u1EE7a em ch\u01B0a \u0111\u01B0\u1EE3c duy\u1EC7t ho\u1EB7c \u0111\xE3 b\u1ECB t\u1EEB ch\u1ED1i.";e.socialFlow={step:"not_enrolled",claimToken:t.claimToken||"",email:t.email||"",displayName:t.displayName||"",avatarUrl:t.avatarUrl||"",codeChars:Array(10).fill(""),loading:!1,error:i},S(),H(i,"warning")}catch{e.socialFlow&&(e.socialFlow.loading=!1,e.socialFlow.error="Kh\xF4ng th\u1EC3 k\u1EBFt n\u1ED1i m\xE1y ch\u1EE7. Vui l\xF2ng th\u1EED l\u1EA1i.",S())}}}async function Te(t=!1){if(!e.data||!e.sessionToken)return!1;try{const n=await fetch("/api/state",{method:"POST",headers:$e({"Content-Type":"application/json"}),body:JSON.stringify({state:e.data})});return n.status===401||n.status===403?(t||H("Phi\xEAn \u0111\u0103ng nh\u1EADp \u0111\xE3 h\u1EBFt h\u1EA1n ho\u1EB7c kh\xF4ng c\xF3 quy\u1EC1n th\u1EF1c hi\u1EC7n.","error"),!1):n.ok?!0:(t||H("Kh\xF4ng th\u1EC3 l\u01B0u d\u1EEF li\u1EC7u l\xEAn server.","warning"),!1)}catch{return t||H("M\u1EA5t k\u1EBFt n\u1ED1i server, kh\xF4ng th\u1EC3 l\u01B0u thay \u0111\u1ED5i.","warning"),!1}}async function Mn(t){return new Promise((n,a)=>{const i=new FileReader;i.onload=async()=>{try{const r=await fetch("/api/upload",{method:"POST",headers:$e({"Content-Type":"application/json"}),body:JSON.stringify({filename:t.name,dataUrl:i.result})}),s=await r.json();if(!r.ok||!s.ok)throw new Error(s.error||"Upload failed");n(s)}catch(r){a(r)}},i.onerror=()=>a(new Error("Kh\xF4ng th\u1EC3 \u0111\u1ECDc file t\u1EEB m\xE1y t\xEDnh.")),i.readAsDataURL(t)})}async function va(t,n={}){const a=n.method||"GET",i={...n.headers||{}};let r=n.body;r!=null&&typeof r=="object"&&!(r instanceof FormData)&&(i["Content-Type"]||(i["Content-Type"]="application/json"),r=JSON.stringify(r));try{const s=await fetch(t,{...n,method:a,headers:$e(i),body:r}),c=await s.json().catch(()=>({}));return s.ok?c:{...c,ok:!1,status:s.status,error:c.error||`L\u1ED7i m\xE1y ch\u1EE7 (HTTP ${s.status}).`}}catch(s){return{ok:!1,status:0,error:s?.message||"M\u1EA5t k\u1EBFt n\u1ED1i m\xE1y ch\u1EE7."}}}function Gr(){try{const t=new URL(B.location.href);if(t.searchParams.has("exam")){t.searchParams.delete("exam");const n=`${t.pathname}${t.search}${t.hash}`;B.history.replaceState(null,"",n||"/lop-hoc/")}}catch{}}function xi(){const t=String(e.pendingExamDeepLink||"").trim();if(!t||!e.data||!e.currentUser)return!1;e.pendingExamDeepLink="",Gr();const a=(Array.isArray(e.data.exams)?e.data.exams:[]).find(i=>String(i?.id||"").trim()===t);return a?(Dt(a.id,"info"),!0):(H("Kh\xF4ng t\xECm th\u1EA5y \u0111\u1EC1 thi \u0111\u01B0\u1EE3c chia s\u1EBB ho\u1EB7c em kh\xF4ng c\xF3 quy\u1EC1n truy c\u1EADp \u0111\u1EC1 n\xE0y.","warning"),!1)}const ki="ms_mai_html_app_v1:",wi=250,ya=10*1024*1024,zr=25*1024*1024,Kr=15,Wr=12e5,Si=256*1024,Jr=new Set([".exe",".dll",".bat",".cmd",".ps1",".sh",".msi",".vbs",".php",".py",".rb",".pl",".jar",".com",".scr"]),Xr={".html":"text/html; charset=utf-8",".htm":"text/html; charset=utf-8",".js":"application/javascript; charset=utf-8",".mjs":"application/javascript; charset=utf-8",".css":"text/css; charset=utf-8",".json":"application/json; charset=utf-8",".map":"application/json; charset=utf-8",".svg":"image/svg+xml; charset=utf-8",".txt":"text/plain; charset=utf-8",".md":"text/plain; charset=utf-8",".csv":"text/csv; charset=utf-8",".xml":"application/xml; charset=utf-8",".vtt":"text/vtt; charset=utf-8",".srt":"text/plain; charset=utf-8",".png":"image/png",".jpg":"image/jpeg",".jpeg":"image/jpeg",".webp":"image/webp",".gif":"image/gif",".ico":"image/x-icon",".bmp":"image/bmp",".mp3":"audio/mpeg",".wav":"audio/wav",".ogg":"audio/ogg",".m4a":"audio/mp4",".aac":"audio/aac",".mp4":"video/mp4",".webm":"video/webm",".woff":"font/woff",".woff2":"font/woff2",".ttf":"font/ttf",".otf":"font/otf",".eot":"application/vnd.ms-fontobject",".wasm":"application/wasm"};function Tt(t){return!!(t?.isHtmlApp||["HTML","HTM","HTML_ZIP","APP"].includes(String(t?.fileType||"").toUpperCase())||String(t?.fileUrl||"").startsWith("/html-apps/")||/\.html?(\?|$)/i.test(String(t?.fileUrl||"")))}function Be(t){const n=Number(t||0);return n>=1024*1024?`${(n/(1024*1024)).toFixed(2).replace(/\.?0+$/,"")} MB`:`${Math.max(1,Math.round(n/1024))} KB`}function $i(t){return String(t||"").replace(/\.[^.]+$/,"").replace(/[-_]+/g," ").replace(/\s+/g," ").trim()}const Ci=15*1024*1024,Zr=new Set([".html",".htm",".zip",".pdf",".doc",".docx",".ppt",".pptx",".xls",".xlsx",".txt",".md",".csv",".mp3",".wav",".ogg",".m4a",".aac",".mp4",".webm",".mov",".png",".jpg",".jpeg",".webp",".gif"]),Ei=["T\xE0i li\u1EC7u","Video","\u1EE8ng d\u1EE5ng HTML","B\xE0i nghe","H\xECnh \u1EA3nh","Ng\u1EEF ph\xE1p","T\u1EEB v\u1EF1ng"];function It(t){const n=String(t||"").trim();return n==="Listening Audio"?"B\xE0i nghe":n==="\u0110\u1EC1 c\u01B0\u01A1ng"?"T\xE0i li\u1EC7u":n||"T\xE0i li\u1EC7u"}function Ti(t,n=""){if(t==="html")return"\u1EE8ng d\u1EE5ng HTML";if(t==="drive")return"T\xE0i li\u1EC7u";const a=xe(n);return[".html",".htm",".zip"].includes(a)?"\u1EE8ng d\u1EE5ng HTML":[".mp4",".webm",".mov"].includes(a)?"Video":[".mp3",".wav",".ogg",".m4a",".aac"].includes(a)?"B\xE0i nghe":[".png",".jpg",".jpeg",".webp",".gif"].includes(a)?"H\xECnh \u1EA3nh":"T\xE0i li\u1EC7u"}function At(t){const n=String(t||"").trim();if(!n)return{valid:!1,error:"Vui l\xF2ng d\xE1n \u0111\u01B0\u1EDDng link Google Drive ho\u1EB7c Google Docs."};const a=/^https?:\/\//i.test(n)?n:`https://${n}`;try{const i=new URL(a);if(i.protocol!=="https:"&&i.protocol!=="http:")return{valid:!1,error:"\u0110\u01B0\u1EDDng d\u1EABn ph\u1EA3i b\u1EAFt \u0111\u1EA7u b\u1EB1ng https://."};const r=i.hostname.toLowerCase();return r==="drive.google.com"||r.endsWith(".drive.google.com")||r==="docs.google.com"?!i.pathname||i.pathname==="/"?{valid:!1,error:"Link Drive ch\u01B0a tr\u1ECF t\u1EDBi t\u1EC7p ho\u1EB7c th\u01B0 m\u1EE5c c\u1EE5 th\u1EC3."}:{valid:!0,url:i.toString()}:{valid:!1,error:"Link kh\xF4ng h\u1EE3p l\u1EC7. Vui l\xF2ng d\xE1n link t\u1EEB drive.google.com ho\u1EB7c docs.google.com."}}catch{return{valid:!1,error:"\u0110\u1ECBnh d\u1EA1ng URL kh\xF4ng h\u1EE3p l\u1EC7. Vui l\xF2ng ki\u1EC3m tra l\u1EA1i link Google Drive."}}}function Ii(t){const n=At(t),i=(n.valid?n.url:String(t||"").trim()).replace(/^https?:\/\//i,"");return i.length<=44?i:`${i.slice(0,26)}...${i.slice(-14)}`}function Qr(t){try{const n=new URL(String(t||"").trim()),a=n.pathname.match(/\/file\/d\/([^/]+)/);if(a)return`https://drive.google.com/file/d/${a[1]}/preview`;const i=n.pathname.match(/^\/(document|spreadsheets|presentation)\/d\/([^/]+)/);if(i)return`https://docs.google.com/${i[1]}/d/${i[2]}/preview`;const r=n.searchParams.get("id");if(n.hostname==="drive.google.com"&&r)return`https://drive.google.com/file/d/${encodeURIComponent(r)}/preview`}catch{}return""}function Ai(t){const n=String(t||"");return n.trim()?n.split(/\r?\n/).length:0}function xa(t){return t?t.sourceType==="drive"||String(t.fileType||"").toUpperCase()==="DRIVE"?!0:/^https?:\/\/(drive|docs)\.google\.com\//i.test(String(t.fileUrl||"")):!1}function Yr(){const t=Array.isArray(e.materialSelectedClasses)?e.materialSelectedClasses.filter(Boolean):[];return t.length===0?"T\u1EA5t c\u1EA3 l\u1EDBp":t.join(", ")}function Ze(){e.materialUploadStep=1,e.materialUploadMode="",e.materialTitle="",e.materialCategory="T\xE0i li\u1EC7u",e.materialSelectedClasses=[],e.materialHtmlCode="",e.materialDriveUrl="",e.materialDriveConfirmed=!1,e.materialShowNotes=!1,e.materialNotes="",e.materialStepError="",me=null,ae=null,ot=null,je=null}function Qe(t){const n=String(t||"").trim();if(!n||n.toUpperCase()==="ALL"||n.toLowerCase()==="t\u1EA5t c\u1EA3 l\u1EDBp")return[];const a=Pe(),i=n.split(",").map(c=>c.trim().replace(/^lớp\s+/i,"")).filter(c=>c&&c.toUpperCase()!=="ALL"&&c.toLowerCase()!=="t\u1EA5t c\u1EA3 l\u1EDBp"),r=new Set,s=[];return i.forEach(c=>{const u=a.find(m=>m.toUpperCase()===c.toUpperCase())||c,l=u.toUpperCase();r.has(l)||(r.add(l),s.push(u))}),s}function gc(){const t=Array.isArray(e.courseSelectedClasses)?e.courseSelectedClasses.filter(Boolean):[];return t.length===0?"T\u1EA5t c\u1EA3 l\u1EDBp":t.join(", ")}function eo(t){const n=Array.isArray(e.data?.students)?e.data.students:[],a=Qe(t);if(a.length===0)return n.length;const i=new Set(a.map(r=>r.toUpperCase()));return n.filter(r=>i.has(String(r.className||"").trim().toUpperCase())).length}function Mi(t){if(!t)return"";if(typeof t.rawContent=="string"&&t.rawContent.trim())return t.rawContent;const n=String(t.content||"");if(!n)return"";const a=n.replace(/<br\s*\/?>/gi,`
`).replace(/<\/(p|div|li|h[1-6])>/gi,`
`).replace(/<li[^>]*>/gi,"\u2022 "),i=document.createElement("div");return i.innerHTML=a,String(i.textContent||i.innerText||"").replace(/\n{3,}/g,`

`).trim()}function zt(t){const n=String(t||"").trim();return n?`<p>${d(n).replace(/\r?\n/g,"<br/>")}</p>`:""}const to={document:"T\xE0i li\u1EC7u",lecture:"B\xE0i gi\u1EA3ng",link:"Li\xEAn k\u1EBFt",exam:"\u0110\u1EC1 thi"};function Kt(t){return to[t]||"B\xE0i gi\u1EA3ng"}function no(t){return t==="document"?k.doc:t==="link"?k.linkChain:t==="exam"?k.clipboard:k.bookOpen}function ka(t="item"){return`${t}-${Date.now()}-${Math.floor(Math.random()*1e4)}`}function Mt(t,n=0){const a=t&&typeof t=="object"?t:{};let i=String(a.type||"").trim().toLowerCase();i==="material"&&(i="document"),["document","lecture","link","exam"].includes(i)||(a.examId?i="exam":a.attachment?.type==="drive"?i="link":a.attachment?.type==="file"&&!Mi(a)?i="document":i="lecture");const r=Mi(a),s=a.content?String(a.content):zt(r),c=String(a.url||a.attachment?.url||"").trim(),u=a.attachment&&a.attachment.url?{...a.attachment}:null,l=a.examId?(e.data?.exams||[]).find(N=>N.id===a.examId):null,m=Number(a.questionCount),h=l?(l.questions||[]).length:0,g=Number.isFinite(m)&&m>0?m:h>0?h:0,y=i==="exam"&&l&&l.durationMinutes?`${l.durationMinutes} ph\xFAt`:i==="exam"?"40 ph\xFAt":"15 ph\xFAt",b=String(a.duration||"").trim()||y,x=Number.parseInt(String(a.maxAttempts??""),10),w=Number.isFinite(x)&&x>0?x:i==="exam"?2:0;return{id:String(a.id||`item-${n+1}`),type:i,title:String(a.title||`M\u1EE5c ${n+1}`),duration:b,questionCount:g,examId:String(a.examId||""),dueDate:String(a.dueDate||""),maxAttempts:w,required:a.required!==!1,visible:a.visible!==!1,url:c,rawContent:r,content:s,attachment:u}}function fe(t){const n=t&&typeof t=="object"?t:{},a=Array.isArray(n.lessons)?n.lessons.map(w=>({...w})):[],i=Array.isArray(n.units)?n.units.map((w,N)=>({id:String(w?.id||`unit-${N+1}`),title:String(w?.title||`UNIT ${N+1}`),visible:w?.visible!==!1,items:Array.isArray(w?.items)?w.items.map((j,A)=>Mt(j,A)):[]})):a.length>0?[{id:"unit-1",title:"UNIT 1",visible:!0,items:a.map((w,N)=>Mt(w,N))}]:[],r=Array.isArray(n.schedule)?n.schedule.map((w,N)=>({id:String(w?.id||`sch-${N+1}`),time:String(w?.time||"19:00"),dayLabel:String(w?.dayLabel||"H\xD4M NAY"),dayNumber:String(w?.dayNumber||"21"),title:String(w?.title||""),subtitle:String(w?.subtitle||""),status:["soon","due","quiz","upcoming"].includes(String(w?.status||""))?String(w.status):"upcoming"})):[],s=Number(n.ratingCount),c=n.status==="draft"?"draft":(n.status==="published","published"),u=n.gradingPolicy&&typeof n.gradingPolicy=="object"?n.gradingPolicy:{},l=Number(u.scale),m=Number(u.passScore),h=Number.parseInt(String(u.defaultMaxAttempts??""),10),g=Number.parseInt(String(u.defaultDueDays??""),10),y={scale:Number.isFinite(l)&&l>0?l:10,passScore:Number.isFinite(m)&&m>=0?m:5,defaultMaxAttempts:Number.isFinite(h)&&h>=0?h:2,defaultDueDays:Number.isFinite(g)&&g>=0?g:7,latePolicy:["allow","deduct","block"].includes(String(u.latePolicy||""))?String(u.latePolicy):"allow",configured:!!u.configured},b=n.publishSettings&&typeof n.publishSettings=="object"?n.publishSettings:{},x={mode:b.mode==="scheduled"?"scheduled":"immediate",openAt:String(b.openAt||""),closeAt:String(b.closeAt||""),allowPreviewBeforeOpen:!!b.allowPreviewBeforeOpen,showInCatalog:b.showInCatalog!==!1};return{...n,id:String(n.id||""),title:String(n.title||""),subtitle:String(n.subtitle||""),targetClass:n.targetClass!=null?String(n.targetClass):"",lessons:a,coverImage:String(n.coverImage||""),gradient:n.gradient||"from-rose-600 to-red-700",progress:Number.isFinite(Number(n.progress))?Number(n.progress):0,status:c,weeklySchedule:String(n.weeklySchedule||""),weekLabel:String(n.weekLabel||""),meetUrl:String(n.meetUrl||""),instructorName:n.instructorName!=null?String(n.instructorName):"C\xF4 Mai Hu\u1EF3nh",rating:String(n.rating||"4,9"),ratingCount:Number.isFinite(s)?s:32,gradingPolicy:y,publishSettings:x,units:i,schedule:r}}function wa(t){if(!t||typeof t!="object")return t;const n=Array.isArray(t.units)?t.units:[],a=[];return n.forEach(i=>{!i||i.visible===!1||(i?.items||[]).forEach(r=>{if(!r||r.visible===!1)return;const s=r.attachment?{...r.attachment}:r.url?{type:/^https?:\/\/(drive|docs)\.google\.com\//i.test(r.url)?"drive":"link",name:r.title||"Li\xEAn k\u1EBFt h\u1ECDc t\u1EADp",url:r.url}:null;a.push({id:r.id,title:r.title,duration:r.duration||"15 ph\xFAt",rawContent:r.rawContent||"",content:r.content||zt(r.rawContent||""),attachment:s,type:r.type,examId:r.examId||"",url:r.url||""})})}),t.lessons=a,t}function Bn(){if(e.currentUser?.role==="teacher"&&!e.previewingAsStudent)return String(e.currentUser.code||"COMAI").trim().toUpperCase();const t=Ie();return String(t?.code||e.currentUser?.code||"GUEST").trim().toUpperCase()}function Bi(t){if(Ce())return $n[t]&&typeof $n[t]=="object"?$n[t]:{};try{const n=localStorage.getItem(yn);if(!n)return{};const a=JSON.parse(n);return a&&typeof a[t]=="object"?a[t]:{}}catch{return{}}}function Li(t,n){const a=n&&typeof n=="object"?n:{};if($n[t]=a,!Ce())try{const i=localStorage.getItem(yn),r=i?JSON.parse(i)||{}:{};r[t]=a,localStorage.setItem(yn,JSON.stringify(r))}catch{}}function Sa(t){const n=t&&typeof t=="object"?t:{};return{items:n.items&&typeof n.items=="object"?{...n.items}:{},lastItemId:String(n.lastItemId||""),bookmarked:!!n.bookmarked}}function Ln(t){const n=String(t||"").trim();if(!n)return{items:{},lastItemId:"",bookmarked:!1};const a=Bn(),r=Bi(a)[n]||{};let s=null;if(e.currentUser?.role==="teacher"&&!e.previewingAsStudent)s=e.data?.teacherAccount?.courseProgress?.[n]||e.currentUser?.courseProgress?.[n];else{const c=Ie();s=(e.data?.students||[]).find(l=>String(l.code||"").trim().toUpperCase()===a)?.courseProgress?.[n]||c?.courseProgress?.[n]||(String(e.currentUser?.code||"").trim().toUpperCase()===a?e.currentUser?.courseProgress?.[n]:null)}if(s&&typeof s=="object"){const c=Sa(s);return!e.sessionToken&&r.items&&(c.items={...r.items,...c.items}),c}return Sa(r)}function Ni(t,n={}){const a=Bn();let i=null;e.currentUser?.role==="teacher"&&!e.previewingAsStudent?e.data&&(e.data.teacherAccount=e.data.teacherAccount||{code:"COMAI",role:"teacher"},i=e.data.teacherAccount):e.data?.students&&(i=e.data.students.find(u=>String(u.code||"").trim().toUpperCase()===a));const r=(i&&typeof i.courseProgress=="object"?{...i.courseProgress}:null)||Bi(a),s=Sa(r[t]);typeof n.bookmarked=="boolean"&&(s.bookmarked=n.bookmarked);const c=String(n.itemId||"").trim();if(c){const u=s.items[c]||{},l=n.pct,m=typeof l=="number"&&Number.isFinite(l)?Math.max(0,Math.min(100,l)):n.completed!==!1?100:0;s.items[c]={pct:m,completed:n.completed!==void 0?!!n.completed:m>=100,score:n.score!==void 0?n.score:u.score??null,updatedAt:Date.now()},s.lastItemId=c}return r[t]=s,i&&(i.courseProgress=r),e.currentUser&&String(e.currentUser.code||"").trim().toUpperCase()===a&&(e.currentUser.courseProgress=r),Li(a,r),r}async function Nn(t,n={}){const a=String(t||"").trim();if(!a)return!1;const i=Bn();if(Ni(a,n),W(),S(),!e.sessionToken)return!0;try{const r=await fetch("/api/course/progress",{method:"POST",headers:$e({"Content-Type":"application/json"}),body:JSON.stringify({courseId:a,...n})});if(!r.ok)return!1;const s=await r.json();if(s&&s.ok&&s.courseProgress){if(e.currentUser?.role==="teacher"&&!e.previewingAsStudent)e.data&&(e.data.teacherAccount=e.data.teacherAccount||{},e.data.teacherAccount.courseProgress=s.courseProgress),e.currentUser&&(e.currentUser.courseProgress=s.courseProgress);else{const c=(e.data?.students||[]).find(u=>String(u.code||"").trim().toUpperCase()===i);c&&(c.courseProgress=s.courseProgress),e.currentUser&&String(e.currentUser.code||"").trim().toUpperCase()===i&&(e.currentUser.courseProgress=s.courseProgress)}return Li(i,s.courseProgress),W(),S(),!0}return!1}catch{return!1}}function Bt(t,n=null,a=null){const i=fe(t),r=n||Ln(i.id),s=String(a||Bn()||"").trim().toUpperCase(),c=Array.isArray(e.data?.submissions)?e.data.submissions:[];let u=0,l=0,m=0,h=0,g=0,y=0,b=0,x=0,w=0,N=null,j=null,A=null;const T={};i.units.forEach((I,E)=>{!I||I.visible===!1||(I.items||[]).forEach((L,q)=>{if(L.visible===!1)return;const R=r.items?.[L.id]||{};let G=Number.isFinite(Number(R.pct))?Math.max(0,Math.min(100,Number(R.pct))):0,O=!!(R.completed||G>=100),U=R.score!==void 0&&R.score!==null?Number(R.score):null;if(L.type==="exam"&&L.examId&&s){const P=c.filter(_=>_.examId===L.examId&&String(_.studentCode||"").trim().toUpperCase()===s);if(P.length>0){const _=P[P.length-1],V=Number(_.score);Number.isFinite(V)&&(U=U!==null?Math.max(U,V):V),G=100,O=!0}}O&&(G=100),T[L.id]={pct:G,completed:O,score:U},g+=1,b+=G,O&&(y+=1),L.type==="exam"?(m+=1,O&&(h+=1),U!==null&&Number.isFinite(U)&&(x+=U,w+=1)):(u+=1,O&&(l+=1));const F={unit:I,uIdx:E,item:L,iIdx:q,status:T[L.id]};N||(N=F),!O&&!j&&(j=F),r.lastItemId&&r.lastItemId===L.id&&(A=F)})});const M=g>0?Math.round(b/g):0,f=w>0?x/w:null,$=(A&&!A.status.completed?A:null)||j||N;return{course:i,cp:r,totalLectures:u,doneLectures:l,totalExams:m,doneExams:h,totalItems:g,doneItems:y,overallPct:M,avgScore:f,resumeTarget:$,itemStatusMap:T}}function Di(t){const n=Qe(t?.targetClass),a=new Set(n.map(s=>s.toUpperCase())),i=[],r=new Set;for(const s of[...e.data?.students||[],...e.data?.classmates||[]]){const c=String(s?.code||"").trim().toUpperCase();!c||r.has(c)||(r.add(c),i.push(s))}return a.size===0?i:i.filter(s=>a.has(String(s.className||"").trim().toUpperCase()))}function ao(t){const n=String(t||"C\xF4 Mai Hu\u1EF3nh").trim();return/mai\s*hu[ỳy]nh/i.test(n)?"HM":mt(n.replace(/^(cô|thầy|ms\.?|mr\.?)\s+/i,""))}function Dn(){e.courseEditingId=null,e.courseTitleDraft="",e.courseSubDraft="",e.courseSelectedClasses=[],e.courseDraftLessons=[],e.courseEditingLessonIdx=-1,e.courseLessonTitleDraft="",e.courseLessonContentDraft="",e.courseLessonAttachmentDraft=null,e.courseShowAttachPanel=!1,e.courseAttachMode="choice",e.courseAttachDriveInput="",e.courseAttachError="",e.courseFormError="",e.courseStudioTab="content",e.courseStudioView="hub",e.courseStudioReturnView="hub",e.courseStudioTopicIdx=0,e.courseStudioItemTypeFilter="all",e.courseStudioEditorStep=1,e.courseStudioProgressClassFilter="ALL",e.courseStudioProgressNeedsRemindOnly=!1,e.courseStudioRenamingTopic=!1,e.courseStudioIsNewItem=!1,e.courseStudioDraft=null,e.courseStudioExpandedUnits={},e.courseStudioSelectedUnitIdx=0,e.courseStudioSelectedItemIdx=0,e.courseStudioItemDraft=null,e.courseStudioItemSnapshot=null,e.courseStudioShowClassPicker=!1,e.courseStudioEditingUnitIdx=-1,he=!1,$t=!1,ei=null,Ue=null,He=null}function Lt(){const t=e.courseStudioDraft;if(!t||!Array.isArray(t.units)||t.units.length===0){e.courseStudioSelectedUnitIdx=-1,e.courseStudioSelectedItemIdx=-1,e.courseStudioItemDraft=null,e.courseStudioItemSnapshot=null;return}let n=Number.isInteger(e.courseStudioSelectedUnitIdx)?e.courseStudioSelectedUnitIdx:0;(n<0||n>=t.units.length)&&(n=0);let a=t.units[n]?.items||[],i=Number.isInteger(e.courseStudioSelectedItemIdx)?e.courseStudioSelectedItemIdx:0;if(a.length===0||i<0||i>=a.length){const s=t.units.findIndex(c=>(c.items||[]).length>0);if(s>=0)n=s,a=t.units[n].items,i=0;else{e.courseStudioSelectedUnitIdx=n,e.courseStudioSelectedItemIdx=-1,e.courseStudioItemDraft=null,e.courseStudioItemSnapshot=null;return}}e.courseStudioSelectedUnitIdx=n,e.courseStudioSelectedItemIdx=i;const r=Mt(a[i],i);e.courseStudioItemDraft={...r,attachment:r.attachment?{...r.attachment}:null},e.courseStudioItemSnapshot={...r,attachment:r.attachment?{...r.attachment}:null}}function ji(){const t=e.courseStudioDraft,n=e.courseStudioItemDraft,a=e.courseStudioSelectedUnitIdx,i=e.courseStudioSelectedItemIdx;if(!t||!n||a<0||a>=t.units.length||i<0||i>=(t.units[a]?.items||[]).length)return;const r=String(n.rawContent||"").trim(),s=Mt({...n,rawContent:r,content:zt(r)},i);t.units[a].items[i]=s,e.courseStudioItemDraft={...s,attachment:s.attachment?{...s.attachment}:null}}const Wt=[{key:"from-rose-600 to-red-700",label:"H\u1ED3ng Ng\u1ECDc",css:"linear-gradient(135deg, #E11D48, #9F1239)"},{key:"from-blue-600 to-indigo-700",label:"Xanh \u0110\u1EA1i D\u01B0\u01A1ng",css:"linear-gradient(135deg, #2563EB, #1E40AF)"},{key:"from-emerald-600 to-teal-700",label:"Xanh Ng\u1ECDc L\u1EE5c",css:"linear-gradient(135deg, #059669, #0F766E)"},{key:"from-amber-500 to-orange-600",label:"V\xE0ng H\u1ED5 Ph\xE1ch",css:"linear-gradient(135deg, #F59E0B, #EA580C)"},{key:"from-violet-600 to-purple-700",label:"T\xEDm H\u1ECDc Thu\u1EADt",css:"linear-gradient(135deg, #7C3AED, #6D28D9)"}];function $a(t){return t==="document"?k.doc:t==="link"?k.paperclip:t==="exam"?k.clipboard:k.bookOpen}function Ca(t){if(!t)return"15 ph\xFAt";const n=String(t.duration||"").trim();if(t.type==="exam"){const a=Number(t.questionCount)||0,i=[];return a>0&&i.push(`${a} c\xE2u`),n&&i.push(n),i.length>0?i.join(" \xB7 "):"40 ph\xFAt"}return n||"15 ph\xFAt"}function io(t){const n=String(t||"").trim();if(!n)return"Kh\xF4ng h\u1EA1n";const a=n.match(/(\d{1,2})\/(\d{1,2})/);if(a)return`${a[1].padStart(2,"0")}/${a[2].padStart(2,"0")}`;const i=n.match(/(\d{4})-(\d{2})-(\d{2})/);return i?`${i[3]}/${i[2]}`:n.slice(0,16)}function Ui(t){if(!t)return"Kh\xF4ng h\u1EA1n \xB7 kh\xF4ng gi\u1EDBi h\u1EA1n";const n=io(t.dueDate),a=Number(t.maxAttempts)||0,i=a>0?`t\u1ED1i \u0111a ${a} l\u1EA7n`:"kh\xF4ng gi\u1EDBi h\u1EA1n";return`${n} \xB7 ${i}`}function so(t){const n=String(t||"").trim();if(!n)return null;const a=n.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})(?:[^\d]+(\d{1,2}):(\d{2}))?/);if(a){const r=Number(a[1]),s=Number(a[2])-1,c=Number(a[3]),u=a[4]!==void 0?Number(a[4]):23,l=a[5]!==void 0?Number(a[5]):59,m=new Date(c,s,r,u,l,0);return Number.isNaN(m.getTime())?null:m.getTime()}const i=Date.parse(n);return Number.isFinite(i)?i:null}function Hi(t){const n=fe(t),a=Qe(n.targetClass),i=eo(n.targetClass),r=Array.isArray(n.units)?n.units:[],s=r.length,c=r.reduce((T,M)=>T+(M.items||[]).length,0),u=r.filter(T=>T.visible!==!1).length,l=r.some(T=>(T.items||[]).length===0),m=!!(n.title.trim()&&n.subtitle.trim()&&n.instructorName.trim()),h=i>0||a.length>0;let g;c===0?g={done:!1,cls:"is-todo",label:"C\u1EA7n l\xE0m"}:l||u===0?g={done:!1,cls:"is-wip",label:"\u0110ang so\u1EA1n"}:g={done:!0,cls:"is-done",label:"\u0110\xE3 xong"};const y=!!(n.gradingPolicy&&n.gradingPolicy.configured===!0),b=n.status==="published",x={info:{done:m,cls:m?"is-done":"is-todo",label:m?"\u0110\xE3 xong":"C\u1EA7n l\xE0m"},students:{done:h,cls:h?"is-done":"is-todo",label:h?"\u0110\xE3 xong":"C\u1EA7n l\xE0m"},content:g,grading:{done:y,cls:y?"is-done":"is-todo",label:y?"\u0110\xE3 xong":"C\u1EA7n l\xE0m"},publish:{done:b,cls:b?"is-done":"is-draft",label:b?"\u0110\xE3 xu\u1EA5t b\u1EA3n":"Ch\u01B0a xu\u1EA5t b\u1EA3n"}},w=Object.values(x).filter(T=>T.done).length,N=5-w,j=Math.round(w/5*100),A=w>=4;return{items:x,doneCount:w,remaining:N,pct:j,readyToPublish:A,totalUnits:s,totalItems:c,studentCount:i,selectedClasses:a}}function jn(t){const n=fe(t),a=Di(n),i=Qe(n.targetClass),r=new Set(i.map(f=>f.trim()).filter(Boolean));a.forEach(f=>{const $=String(f.className||"").trim();$&&r.add($)});const s=Array.from(r);let c=String(e.courseStudioProgressClassFilter||"ALL");c!=="ALL"&&!s.some(f=>f.toUpperCase()===c.toUpperCase())&&(c="ALL");const u=c==="ALL"?a:a.filter(f=>String(f.className||"").trim().toUpperCase()===c.toUpperCase()),l=[];(n.units||[]).forEach((f,$)=>{!f||f.visible===!1||(f.items||[]).forEach((I,E)=>{!I||I.visible===!1||l.push({unit:f,uIdx:$,item:I,iIdx:E,linearIdx:l.length})})});const m=Array.isArray(e.data?.courseReminders)?e.data.courseReminders:[],h=new Set(m.filter(f=>f&&f.courseId===n.id).map(f=>String(f.studentCode||"").trim().toUpperCase())),g=Date.now(),y=u.map((f,$)=>{const I=String(f.code||"").trim().toUpperCase(),E=f.courseProgress?.[n.id]||{items:{}},L=Bt(n,E,f.code);let q=-1,R=null;l.forEach(U=>{const F=L.itemStatusMap[U.item.id];F&&(F.completed||F.pct>0)&&(q=Math.max(q,U.linearIdx)),E.lastItemId&&E.lastItemId===U.item.id&&(R=U,q=Math.max(q,U.linearIdx))});let G="Ch\u01B0a b\u1EAFt \u0111\u1EA7u";if(L.totalItems>0&&L.doneItems>=L.totalItems)G="\u0110\xE3 ho\xE0n th\xE0nh";else if(L.overallPct>0||L.doneItems>0||R){const U=R||L.resumeTarget;if(U&&U.unit&&U.item){const F=String(U.unit.title||"").trim();let P=String(U.item.title||"").trim();const _=F.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),V=P.replace(new RegExp(`^(?:E\\d+\\s+)?${_}\\s*[:\xB7\u2013-]?\\s*`,"i"),"").trim();V.length>=3&&(P=V),G=F?`${F} \xB7 ${P}`:P}}let O=0;return l.forEach(U=>{if(U.item.type!=="exam"||U.item.required===!1)return;const F=L.itemStatusMap[U.item.id];if(F&&F.completed)return;const P=so(U.item.dueDate),_=P!==null&&P<g,V=q>U.linearIdx;(_||V)&&(O+=1)}),{student:f,codeUpper:I,avatarIdx:$%6,initials:mt(f.name||f.code),currentLesson:G,overallPct:L.overallPct,avgScore:L.avgScore,doneItems:L.doneItems,totalItems:L.totalItems,overdueExams:O,reminded:h.has(I)}}),b=y.filter(f=>f.overallPct>0).map(f=>f.overallPct),x=b.length>0?b.reduce((f,$)=>f+$,0)/b.length:0,w=Math.max(25,Math.round(.6*x)),N=y.map(f=>{let $="on_track",I="is-ontrack",E="\u0110\xFAng ti\u1EBFn \u0111\u1ED9",L=!1;return f.overallPct===0&&f.doneItems===0?($="not_started",I="is-notstarted",E="Ch\u01B0a b\u1EAFt \u0111\u1EA7u",L=!0):f.overdueExams>0?($="overdue_exam",I="is-overdue",E=`N\u1EE3 ${f.overdueExams} \u0111\u1EC1 thi`,L=!0):f.overallPct<w&&($="behind",I="is-behind",E="Ch\u1EADm ti\u1EBFn \u0111\u1ED9",L=!0),{...f,statusKey:$,statusCls:I,statusLabel:E,needsRemind:L}}),j=N.filter(f=>f.needsRemind),A=e.courseStudioProgressNeedsRemindOnly?j:N,T=N.map(f=>f.avgScore).filter(f=>f!==null&&Number.isFinite(f)),M=T.length>0?T.reduce((f,$)=>f+$,0)/T.length:null;return{allRows:N,visibleRows:A,needsRemindRows:j,classOptions:s,activeClassFilter:c,kpi:{total:N.length,inProgress:N.filter(f=>f.overallPct>0).length,notStarted:N.filter(f=>f.overallPct===0).length,avgScore:M}}}function ro(t,n){if(!n||n.length===0){H("Ch\u01B0a c\xF3 d\u1EEF li\u1EC7u h\u1ECDc sinh \u0111\u1EC3 xu\u1EA5t file.","warning");return}const i="\uFEFF"+[["MaHS","HoTen","Lop","DangHocO","TienDo(%)","DiemTB","TrangThai"],...n.map(u=>[u.student.code||"",u.student.name||"",u.student.className||"",u.currentLesson,`${u.overallPct}%`,u.avgScore!==null&&Number.isFinite(u.avgScore)?Ke(u.avgScore):"\u2013",u.statusLabel])].map(u=>u.map(l=>`"${String(l).replace(/"/g,'""')}"`).join(",")).join(`
`),r=new Blob([i],{type:"text/csv;charset=utf-8;"}),s=document.createElement("a");s.href=URL.createObjectURL(r);const c=String(t?.title||"khoa_hoc").toLowerCase().replace(/[^a-z0-9]+/gi,"_").replace(/^_+|_+$/g,"").slice(0,40)||"khoa_hoc";s.download=`tien_do_${c}.csv`,s.click(),setTimeout(()=>{try{URL.revokeObjectURL(s.href)}catch{}},1e3),H("\u0110\xE3 xu\u1EA5t b\u1EA3ng ti\u1EBFn \u0111\u1ED9 h\u1ECDc sinh (.csv)!","success")}async function oo({courseId:t,studentCodes:n,message:a,reason:i}){if(In||!t||!Array.isArray(n)||n.length===0)return null;In=!0;try{const r=await fetch("/api/course/remind",{method:"POST",headers:$e({"Content-Type":"application/json"}),body:JSON.stringify({courseId:t,studentCodes:n,message:String(a||"").trim(),reason:String(i||"").trim()})}),s=await r.json().catch(()=>({}));return!r.ok||!s.ok?(H(s.error||"Kh\xF4ng th\u1EC3 g\u1EEDi nh\u1EAFc nh\u1EDF. Vui l\xF2ng th\u1EED l\u1EA1i.","error"),null):(e.data&&(e.data.courseReminders=Array.isArray(s.courseReminders)?s.courseReminders:e.data.courseReminders||[]),H(`\u0110\xE3 g\u1EEDi nh\u1EAFc nh\u1EDF t\u1EDBi ${s.sentCount||n.length} h\u1ECDc sinh!`,"success"),S(),s)}catch{return H("L\u1ED7i k\u1EBFt n\u1ED1i khi g\u1EEDi nh\u1EAFc nh\u1EDF.","error"),null}finally{In=!1}}function _i(t,n){if(!t||!Array.isArray(n)||n.length===0){H("Kh\xF4ng c\xF3 h\u1ECDc sinh n\xE0o c\u1EA7n nh\u1EAFc nh\u1EDF.","info");return}const a=n.length>1,i=n[0],r=a?`C\xF4 Mai nh\u1EAFc c\xE1c em ti\u1EBFp t\u1EE5c ho\xE0n th\xE0nh b\xE0i h\u1ECDc v\xE0 \u0111\u1EC1 thi trong kh\xF3a "${t.title}" nh\xE9!`:`C\xF4 Mai nh\u1EAFc ${i.student.name} (${i.statusLabel.toLowerCase()}) ti\u1EBFp t\u1EE5c ho\xE0n th\xE0nh b\xE0i h\u1ECDc trong kh\xF3a "${t.title}" nh\xE9!`,s=n.slice(0,6).map(m=>`<span class="cadmin-chip is-muted">${d(m.student.name)} (${d(m.student.code)})</span>`).join(""),c=n.length>6?`<span class="cadmin-chip is-muted">+${n.length-6} h\u1ECDc sinh kh\xE1c</span>`:"";Se(a?`G\u1EEDi nh\u1EAFc nh\u1EDF (${n.length} h\u1ECDc sinh)`:`Nh\u1EAFc nh\u1EDF ${i.student.name}`,`
        <div class="cadmin-shell cadmin-modal-scope cadmin-remind-modal">
          <div>
            <div class="text-xs font-bold uppercase tracking-wider text-ink-muted mb-2">Ng\u01B0\u1EDDi nh\u1EADn (${n.length})</div>
            <div class="flex flex-wrap gap-1.5">${s}${c}</div>
          </div>
          <div class="cadmin-field">
            <label for="cadmin-remind-message" class="cadmin-field-label">L\u1EDDi nh\u1EAFn g\u1EEDi h\u1ECDc sinh</label>
            <textarea id="cadmin-remind-message" class="cadmin-textarea" rows="3">${d(r)}</textarea>
          </div>
          <div class="flex flex-wrap items-center justify-end gap-2.5 pt-2">
            <button type="button" id="btn-cadmin-remind-cancel" class="cadmin-btn-outline cadmin-btn-sm">H\u1EE7y</button>
            <button type="button" id="btn-cadmin-confirm-remind" class="cadmin-btn-primary cadmin-btn-sm">
              G\u1EEDi nh\u1EAFc nh\u1EDF (${n.length})
            </button>
          </div>
        </div>
      `,"max-w-lg");const u=document.getElementById("btn-cadmin-remind-cancel");u&&(u.onclick=ie);const l=document.getElementById("btn-cadmin-confirm-remind");l&&(l.onclick=async()=>{l.disabled=!0,l.textContent="\u0110ang g\u1EEDi...";const m=document.getElementById("cadmin-remind-message"),h=m?m.value.trim():r,g=n.map(b=>b.student.code).filter(Boolean),y=a?"C\u1EA7n nh\u1EAFc nh\u1EDF ti\u1EBFn \u0111\u1ED9":i.statusLabel;ie(),await oo({courseId:t.id,studentCodes:g,message:h,reason:y})})}function Ea(){const t=e.courseStudioItemDraft;if(!t)return;const n=t.type||"lecture",a=Kt(n),i=String(t.title||"").trim()||"Ch\u01B0a \u0111\u1EB7t t\xEAn m\u1EE5c",r=Ca(t),s=document.getElementById("cadmin-preview-icon");s&&(s.className=`cadmin-item-icon is-${n}`,s.innerHTML=$a(n));const c=document.getElementById("cadmin-preview-title");c&&(c.textContent=i);const u=document.getElementById("cadmin-preview-meta");u&&(u.textContent=r);const l=document.getElementById("cadmin-preview-badge");l&&(l.className=`cadmin-chip is-${n}`,l.textContent=a);const m=document.getElementById("cadmin-crumb-item-title");m&&(m.textContent=i);const h=document.getElementById("cadmin-step1-summary");h&&(h.textContent=`${a} \xB7 ${i}`);const g=document.getElementById("cadmin-step2-summary");g&&(g.textContent=r);const y=document.getElementById("cadmin-step3-summary");y&&(y.textContent=Ui(t));const b=document.getElementById("cadmin-step4-summary");b&&(b.textContent=`${t.visible!==!1?"Hi\u1EC3n th\u1ECB":"\u0110ang \u1EA9n"} \xB7 ${t.required!==!1?"B\u1EAFt bu\u1ED9c":"T\u1EF1 ch\u1ECDn"}`)}function ce(){const t=e.courseStudioDraft;if(!t)return;const n=document.getElementById("cadmin-info-title")||document.getElementById("cstudio-info-title")||document.getElementById("cstudio-title-input");n&&(t.title=n.value);const a=document.getElementById("cadmin-info-desc")||document.getElementById("cstudio-info-desc");a&&(t.subtitle=a.value);const i=document.getElementById("cadmin-info-instructor")||document.getElementById("cstudio-info-instructor");i&&(t.instructorName=i.value.trim()||"C\xF4 Mai Hu\u1EF3nh");const r=document.getElementById("cadmin-week-label")||document.getElementById("cstudio-week-label");r&&(t.weekLabel=r.value);const s=document.getElementById("cadmin-weekly-schedule")||document.getElementById("cstudio-weekly-schedule");s&&(t.weeklySchedule=s.value);const c=document.getElementById("cadmin-meet-url")||document.getElementById("cstudio-meet-url");c&&(t.meetUrl=c.value.trim());const u=document.getElementById("cadmin-grading-scale"),l=document.getElementById("cadmin-grading-pass"),m=document.getElementById("cadmin-grading-attempts"),h=document.getElementById("cadmin-grading-due-days"),g=document.getElementById("cadmin-grading-late");if(u||l||m||h||g){if(t.gradingPolicy=t.gradingPolicy||{scale:10,passScore:5,defaultMaxAttempts:2,defaultDueDays:7,latePolicy:"allow",configured:!1},u){const x=Number(u.value);Number.isFinite(x)&&x>0&&(t.gradingPolicy.scale=x)}if(l){const x=Number(l.value);Number.isFinite(x)&&x>=0&&(t.gradingPolicy.passScore=x)}if(m){const x=parseInt(m.value,10);Number.isFinite(x)&&x>=0&&(t.gradingPolicy.defaultMaxAttempts=x)}if(h){const x=parseInt(h.value,10);Number.isFinite(x)&&x>=0&&(t.gradingPolicy.defaultDueDays=x)}g&&(t.gradingPolicy.latePolicy=g.value||"allow")}const y=document.getElementById("cadmin-publish-open-at"),b=document.getElementById("cadmin-publish-close-at");if((y||b)&&(t.publishSettings=t.publishSettings||{mode:"immediate",openAt:"",closeAt:"",allowPreviewBeforeOpen:!1,showInCatalog:!0},y&&(t.publishSettings.openAt=y.value||""),b&&(t.publishSettings.closeAt=b.value||"")),e.courseStudioItemDraft){const x=e.courseStudioItemDraft,w=document.getElementById("cadmin-item-title")||document.getElementById("cstudio-item-title");w&&(x.title=w.value);const N=document.getElementById("cadmin-item-questions")||document.getElementById("cstudio-item-questions");if(N){const I=parseInt(N.value,10);x.questionCount=Number.isFinite(I)&&I>=0?I:0}const j=document.getElementById("cadmin-item-duration")||document.getElementById("cstudio-item-duration");j&&(x.duration=j.value);const A=document.getElementById("cadmin-item-exam-select")||document.getElementById("cstudio-item-exam-select");A&&(x.examId=A.value);const T=document.getElementById("cadmin-item-due")||document.getElementById("cstudio-item-due");T&&(x.dueDate=T.value);const M=document.getElementById("cadmin-item-attempts")||document.getElementById("cstudio-item-attempts");if(M){const I=parseInt(M.value,10);x.maxAttempts=Number.isFinite(I)&&I>=0?I:0}const f=document.getElementById("cadmin-item-url")||document.getElementById("cstudio-item-url");f&&(x.url=f.value.trim());const $=document.getElementById("cadmin-item-content")||document.getElementById("cstudio-item-content");$&&(x.rawContent=$.value,x.content=zt($.value))}}async function ke({publish:t=!1,unpublish:n=!1,silent:a=!1,nextView:i=null}={}){if(he||!e.courseStudioDraft)return!1;ce(),e.courseStudioView==="item_editor"&&ji();const r=e.courseStudioDraft,s=String(r.title||"").trim();if(!s){if(a)return!1;e.courseFormError="Vui l\xF2ng nh\u1EADp T\xEAn kh\xF3a h\u1ECDc tr\u01B0\u1EDBc khi l\u01B0u.",e.courseStudioView="info",S();const b=document.getElementById("cadmin-info-title")||document.getElementById("cstudio-title-input");return b&&b.focus(),!1}r.title=s,t?r.status="published":n&&(r.status="draft"),wa(r),e.data.courses=Array.isArray(e.data.courses)?e.data.courses:[];const c=e.data.courses.slice(),u=fe(JSON.parse(JSON.stringify(r)));wa(u);const l=Pe(),h=Qe(u.targetClass).filter(b=>!l.some(x=>x.toUpperCase()===b.toUpperCase()));if(h.length>0){e.data.classInfo=e.data.classInfo||{};const b=[...l,...h];e.data.classInfo.classes=b,e.data.classes=[...b]}const g=e.data.courses.findIndex(b=>b.id===(e.courseEditingId||u.id));g>=0?e.data.courses[g]=u:e.data.courses.push(u),he=!0,e.courseFormError="",a||S();const y=await Te(!0);return he=!1,y?(e.courseEditingId=u.id,e.courseStudioDraft=fe(JSON.parse(JSON.stringify(u))),i&&(e.courseStudioView=i),e.courseStudioView==="item_editor"&&Lt(),W(),S(),a||H(t?"\u0110\xE3 xu\u1EA5t b\u1EA3n kh\xF3a h\u1ECDc cho h\u1ECDc sinh!":n?"\u0110\xE3 chuy\u1EC3n kh\xF3a h\u1ECDc v\u1EC1 B\u1EA3n nh\xE1p.":"\u0110\xE3 l\u01B0u thay \u0111\u1ED5i kh\xF3a h\u1ECDc!","success"),!0):(e.data.courses=c,e.courseFormError="Kh\xF4ng th\u1EC3 l\u01B0u kh\xF3a h\u1ECDc l\xEAn m\xE1y ch\u1EE7. Vui l\xF2ng th\u1EED l\u1EA1i.",S(),!1)}function Un(){Dn(),e.courseStudioDraft=fe({id:`course-${Date.now()}`,title:"",subtitle:"",targetClass:"",status:"draft",weeklySchedule:"",weekLabel:"",meetUrl:"",instructorName:e.currentUser?.name||"C\xF4 Mai Hu\u1EF3nh",rating:"5,0",ratingCount:0,coverImage:"",gradient:"from-rose-600 to-red-700",progress:0,gradingPolicy:{scale:10,passScore:5,defaultMaxAttempts:2,defaultDueDays:7,latePolicy:"allow",configured:!1},publishSettings:{mode:"immediate",openAt:"",closeAt:"",allowPreviewBeforeOpen:!1,showInCatalog:!0},units:[],schedule:[],lessons:[]}),wa(e.courseStudioDraft),e.courseStudioView="info",e.courseStudioReturnView="hub",e.courseStudioTopicIdx=0,e.courseStudioExpandedUnits={},e.courseStudioSelectedUnitIdx=-1,e.courseStudioSelectedItemIdx=-1,Lt(),e.courseSubTab="editor",e.courseJourneyCourseId=null,W(),S()}function Jt(t,n={}){const a=(e.data?.courses||[]).find(u=>u.id===t);if(!a)return;Dn();const i=fe(JSON.parse(JSON.stringify(a)));e.courseEditingId=i.id,e.courseStudioDraft=i;const r=i.units.findIndex(u=>(u.items||[]).length>0),s=r>=0?r:0,c={};i.units[s]&&(c[i.units[s].id]=!0),e.courseStudioView=n.view||"hub",e.courseStudioReturnView="hub",e.courseStudioTopicIdx=s,e.courseStudioExpandedUnits=c,e.courseStudioSelectedUnitIdx=s,e.courseStudioSelectedItemIdx=0,Lt(),e.courseSubTab="editor",e.courseJourneyCourseId=null,n.silent||(W(),S())}function Pi(t,n,{isNew:a=!1}={}){const i=e.courseStudioDraft;!i||!i.units?.[t]?.items?.[n]||(e.courseStudioTopicIdx=t,e.courseStudioSelectedUnitIdx=t,e.courseStudioSelectedItemIdx=n,e.courseStudioEditorStep=1,e.courseStudioIsNewItem=!!a,Lt(),e.courseStudioView="item_editor",W(),S())}function Xt(t,n,a,i){const r=e.courseStudioDraft;if(!r||!Array.isArray(r.units))return!1;const s=r.units[t],c=r.units[a];if(!s||!c||n<0||n>=s.items.length||i<0||i>=c.items.length||t===a&&n===i)return!1;const u=e.courseStudioSelectedUnitIdx>=0&&e.courseStudioSelectedItemIdx>=0?r.units[e.courseStudioSelectedUnitIdx]?.items[e.courseStudioSelectedItemIdx]:null,[l]=s.items.splice(n,1);return c.items.splice(i,0,l),u&&r.units.forEach((m,h)=>{const g=m.items.indexOf(u);g>=0&&(e.courseStudioSelectedUnitIdx=h,e.courseStudioSelectedItemIdx=g)}),Lt(),S(),ke({publish:!1,silent:!0}),!0}function Zt(t,n){const a=e.courseStudioDraft;if(!a||!Array.isArray(a.units)||t<0||n<0||t>=a.units.length||n>=a.units.length||t===n)return!1;const i=a.units[e.courseStudioTopicIdx]||null,[r]=a.units.splice(t,1);if(a.units.splice(n,0,r),i){const s=a.units.indexOf(i);s>=0&&(e.courseStudioTopicIdx=s,e.courseStudioSelectedUnitIdx=s)}return Lt(),S(),ke({publish:!1,silent:!0}),!0}function co(t=0,n="ENGLISH 12"){const a=`${Math.max(0,Math.min(100,Math.round(Number(t)||0)))}%`,i=String(n||"ENGLISH 12").trim().slice(0,14).toUpperCase();return`
      <svg viewBox="0 0 640 176" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Minh h\u1ECDa chuy\u1EBFn xe h\u1ECDc t\u1EADp London">
        <defs>
          <radialGradient id="cjSunGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="var(--cj-sun)" stop-opacity="0.95" />
            <stop offset="65%" stop-color="var(--cj-sun)" stop-opacity="0.35" />
            <stop offset="100%" stop-color="var(--cj-sun)" stop-opacity="0" />
          </radialGradient>
        </defs>

        <!-- Glowing Sun & Sky Accents -->
        <circle cx="384" cy="72" r="56" fill="url(#cjSunGlow)" />
        <circle cx="384" cy="72" r="30" fill="var(--cj-sun)" opacity="0.92" />

        <!-- Soft Cloud & Birds -->
        <ellipse cx="556" cy="54" rx="46" ry="12" fill="#ffffff" opacity="0.72" />
        <ellipse cx="536" cy="48" rx="26" ry="11" fill="#ffffff" opacity="0.78" />
        <path d="M402 22c6-5 12-5 16 0 4-5 10-5 16 0" stroke="var(--cj-landmark-2)" stroke-width="2.2" stroke-linecap="round" fill="none" />
        <path d="M448 38c5-4 10-4 13 0 3-4 8-4 13 0" stroke="var(--cj-landmark-2)" stroke-width="2" stroke-linecap="round" fill="none" />

        <!-- Subtle Skyline Silhouette -->
        <path d="M0 156V128h32v-22h24v22h18v-16h26v16h136v-26h26v18h30v8h154v-18h28v18h166v28H0Z" fill="var(--cj-landmark)" opacity="0.36" />

        <!-- Big Ben Clock Tower (Left) -->
        <g opacity="0.88">
          <polygon points="104,34 86,62 122,62" fill="var(--cj-landmark-2)" />
          <line x1="104" y1="22" x2="104" y2="36" stroke="var(--cj-landmark-2)" stroke-width="2.5" stroke-linecap="round" />
          <rect x="85" y="62" width="38" height="38" rx="2" fill="var(--cj-landmark)" />
          <rect x="88" y="100" width="32" height="58" fill="var(--cj-landmark)" />
          <line x1="96" y1="104" x2="96" y2="152" stroke="var(--cj-landmark-2)" stroke-width="2" opacity="0.55" />
          <line x1="104" y1="104" x2="104" y2="152" stroke="var(--cj-landmark-2)" stroke-width="2" opacity="0.55" />
          <line x1="112" y1="104" x2="112" y2="152" stroke="var(--cj-landmark-2)" stroke-width="2" opacity="0.55" />
          <circle cx="104" cy="81" r="12" fill="#ffffff" stroke="var(--cj-landmark-2)" stroke-width="2" />
          <polyline points="99,76 104,81 110,81" stroke="var(--cj-bus-dark)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        </g>

        <!-- London Eye Ferris Wheel (Right) -->
        <g opacity="0.86">
          <circle cx="508" cy="96" r="52" stroke="var(--cj-landmark)" stroke-width="3.5" fill="none" />
          <circle cx="508" cy="96" r="44" stroke="var(--cj-landmark-2)" stroke-width="1.5" fill="none" opacity="0.7" />
          <line x1="508" y1="44" x2="508" y2="148" stroke="var(--cj-landmark-2)" stroke-width="1.4" />
          <line x1="456" y1="96" x2="560" y2="96" stroke="var(--cj-landmark-2)" stroke-width="1.4" />
          <line x1="471" y1="59" x2="545" y2="133" stroke="var(--cj-landmark-2)" stroke-width="1.4" />
          <line x1="545" y1="59" x2="471" y2="133" stroke="var(--cj-landmark-2)" stroke-width="1.4" />
          <line x1="464" y1="70" x2="552" y2="122" stroke="var(--cj-landmark-2)" stroke-width="1.2" opacity="0.75" />
          <line x1="552" y1="70" x2="464" y2="122" stroke="var(--cj-landmark-2)" stroke-width="1.2" opacity="0.75" />
          <line x1="482" y1="52" x2="534" y2="140" stroke="var(--cj-landmark-2)" stroke-width="1.2" opacity="0.75" />
          <line x1="534" y1="52" x2="482" y2="140" stroke="var(--cj-landmark-2)" stroke-width="1.2" opacity="0.75" />
          <circle cx="508" cy="96" r="6" fill="var(--cj-landmark-2)" />
          <line x1="508" y1="96" x2="480" y2="158" stroke="var(--cj-landmark-2)" stroke-width="4" stroke-linecap="round" />
          <line x1="508" y1="96" x2="536" y2="158" stroke="var(--cj-landmark-2)" stroke-width="4" stroke-linecap="round" />
        </g>

        <!-- Speed Lines Behind Bus -->
        <line x1="156" y1="128" x2="178" y2="128" stroke="var(--cj-landmark-2)" stroke-width="2.5" stroke-linecap="round" opacity="0.7" />
        <line x1="146" y1="138" x2="176" y2="138" stroke="var(--cj-landmark-2)" stroke-width="2.5" stroke-linecap="round" opacity="0.55" />

        <!-- Floating Progress Pill Above Bus -->
        <g>
          <rect x="210" y="54" width="66" height="28" rx="14" fill="#ffffff" stroke="var(--cj-landmark)" stroke-width="1.5" />
          <polygon points="239,81 247,81 243,87" fill="#ffffff" />
          <text x="243" y="73" text-anchor="middle" font-family="Outfit, Be Vietnam Pro, sans-serif" font-size="13.5" font-weight="900" fill="var(--cj-bus-dark)">${d(a)}</text>
        </g>

        <!-- Double-Decker Bus -->
        <g>
          <rect x="184" y="96" width="120" height="58" rx="11" fill="var(--cj-bus)" />
          <rect x="184" y="138" width="120" height="16" rx="4" fill="var(--cj-bus-dark)" />
          <rect x="188" y="122" width="112" height="4" fill="var(--cj-sun)" opacity="0.9" />
          <!-- Destination Sign -->
          <rect x="206" y="88" width="76" height="12" rx="4" fill="var(--cj-bus-dark)" />
          <text x="244" y="97" text-anchor="middle" font-family="Outfit, Be Vietnam Pro, sans-serif" font-size="7.5" font-weight="800" fill="#ffffff" letter-spacing="0.4">${d(i)}</text>
          <!-- Upper Windows -->
          <rect x="193" y="103" width="16" height="14" rx="3" fill="#ffffff" opacity="0.92" />
          <rect x="213" y="103" width="16" height="14" rx="3" fill="#ffffff" opacity="0.92" />
          <rect x="233" y="103" width="16" height="14" rx="3" fill="#ffffff" opacity="0.92" />
          <rect x="253" y="103" width="16" height="14" rx="3" fill="#ffffff" opacity="0.92" />
          <rect x="273" y="103" width="22" height="14" rx="3" fill="#ffffff" opacity="0.92" />
          <!-- Lower Windows -->
          <rect x="193" y="129" width="16" height="12" rx="2.5" fill="#ffffff" opacity="0.88" />
          <rect x="213" y="129" width="16" height="12" rx="2.5" fill="#ffffff" opacity="0.88" />
          <rect x="233" y="129" width="16" height="12" rx="2.5" fill="#ffffff" opacity="0.88" />
          <rect x="253" y="129" width="16" height="12" rx="2.5" fill="#ffffff" opacity="0.88" />
          <rect x="274" y="128" width="21" height="14" rx="3" fill="#fef3c7" opacity="0.92" />
          <!-- Wheels -->
          <circle cx="210" cy="155" r="10.5" fill="#18181b" />
          <circle cx="210" cy="155" r="4.5" fill="#e2e8f0" />
          <circle cx="278" cy="155" r="10.5" fill="#18181b" />
          <circle cx="278" cy="155" r="4.5" fill="#e2e8f0" />
        </g>

        <!-- Road Strip & Dashed Lane -->
        <rect x="0" y="156" width="640" height="20" fill="var(--cj-road)" />
        <line x1="18" y1="166" x2="622" y2="166" stroke="#ffffff" stroke-width="2" stroke-dasharray="14 12" opacity="0.45" />
      </svg>
    `}function lo(){return`
      <svg viewBox="0 0 720 116" preserveAspectRatio="none" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M0 54C120 18 240 28 360 52C480 76 600 44 720 18V116H0V54Z" fill="var(--cj-wave-1)" />
        <path d="M0 78C136 48 282 54 434 78C562 98 648 82 720 56V116H0V78Z" fill="var(--cj-wave-2)" />
        <path d="M0 96C150 74 330 82 496 102C598 112 666 104 720 88V116H0V96Z" fill="var(--cj-wave-3)" />
        <!-- Open Book Illustration -->
        <g transform="translate(24, 16)">
          <polygon points="10,74 152,66 286,86 144,98" fill="var(--cj-bus-dark)" opacity="0.92" />
          <path d="M18 68C64 56 108 58 148 70V16C108 4 64 2 18 14V68Z" fill="#fffdf8" stroke="var(--cj-landmark)" stroke-width="1.5" />
          <path d="M276 80C230 62 188 60 148 70V16C188 6 230 8 276 26V80Z" fill="#f8f4ec" stroke="var(--cj-landmark)" stroke-width="1.5" />
          <line x1="148" y1="16" x2="148" y2="70" stroke="var(--cj-landmark-2)" stroke-width="2" />
          <line x1="36" y1="26" x2="128" y2="26" stroke="var(--cj-landmark)" stroke-width="2" stroke-linecap="round" opacity="0.65" />
          <line x1="36" y1="38" x2="124" y2="38" stroke="var(--cj-landmark)" stroke-width="2" stroke-linecap="round" opacity="0.5" />
          <line x1="36" y1="50" x2="118" y2="50" stroke="var(--cj-landmark)" stroke-width="2" stroke-linecap="round" opacity="0.5" />
          <line x1="168" y1="28" x2="254" y2="36" stroke="var(--cj-landmark)" stroke-width="2" stroke-linecap="round" opacity="0.65" />
          <line x1="168" y1="40" x2="250" y2="48" stroke="var(--cj-landmark)" stroke-width="2" stroke-linecap="round" opacity="0.5" />
          <line x1="168" y1="52" x2="242" y2="60" stroke="var(--cj-landmark)" stroke-width="2" stroke-linecap="round" opacity="0.5" />
        </g>
      </svg>
    `}function uo(t){if(e.currentUser?.role==="teacher"){Jt(t);return}const n=(e.data?.courses||[]).find(i=>i.id===t),a=n?fe(n):null;if(a){if(e.courseJourneyCourseId=a.id,e.courseJourneyTab="journey",e.courseJourneySelectedDay=null,!e.courseJourneyExpandedUnits[a.id]){const i=a.units.filter(c=>c&&c.visible!==!1),s=i.find(c=>(c.items||[]).some(u=>u.visible!==!1))||i[0];e.courseJourneyExpandedUnits[a.id]=s?{[s.id]:!0}:{}}e.screen="student",e.studentTab="courses",e.courseJourneyPreviewMode=!1,e.courseJourneyReturnTarget="list",W(),S(),Le()}}function mo(t){const n=String(t||"").trim(),a=n.match(/^(.*?)\s*([·–-])\s*([^·–-]+)$/);return a?`${d(a[1])} ${d(a[2])} <span>${d(a[3])}</span>`:d(n)}function po(t){const n=String(t?.title||"ENGLISH").trim();return(n.split(/[·–-]/)[0].trim()||n).slice(0,14)}function fc(t){return t==="soon"?{cls:"is-soon",label:"S\u1EAEP \u0110I"}:t==="due"?{cls:"is-due",label:"H\u1EA0N N\u1ED8P"}:t==="quiz"?{cls:"is-quiz",label:"KI\u1EC2M TRA"}:{cls:"is-upcoming",label:"S\u1EAEP T\u1EDAI"}}function Fi(t){const n=Ie(),a=e.currentUser?.role==="teacher"&&!e.previewingAsStudent?e.currentUser?.code||"COMAI":n?.code||e.currentUser?.code||"",i=Bt(t,null,a),{course:r,cp:s,itemStatusMap:c,resumeTarget:u}=i,l=["journey","handbook"].includes(e.courseJourneyTab)?e.courseJourneyTab:"journey",m=e.data?.teacherAccount?.avatarUrl||"",h=ao(r.instructorName),g=m?`<img src="${d(m)}" alt="${d(r.instructorName)}" />`:d(h),y=po(r),b=e.courseJourneyExpandedUnits[r.id]||{},x=r.units.map((A,T)=>({unit:A,uIdx:T})).filter(({unit:A})=>A&&A.visible!==!1),w=x.find(({unit:A})=>(A.items||[]).some(T=>T.visible!==!1)),N=w?w.uIdx:x[0]?.uIdx??-1;let j="";if(l==="journey"){const A=u?`
          <div class="cjourney-resume-card">
            <div class="cjourney-resume-play" aria-hidden="true">${k.play}</div>
            <div class="cjourney-resume-copy">
              <span class="text-xs font-bold opacity-80">\u0110ang d\u1EEBng \u1EDF</span>
              <span class="text-sm font-extrabold truncate">${d(u.item.title)}</span>
            </div>
            <button
              type="button"
              id="btn-journey-resume"
              data-resume-item="${u.uIdx}:${u.iIdx}"
              class="btn-cobalt cjourney-resume-btn cursor-pointer"
            >\u0110i ti\u1EBFp</button>
          </div>
        `:"",T=x.length===0?'<div class="cjourney-station-card"><p class="text-sm text-ink-muted m-0">C\xF4 Mai \u0111ang chu\u1EA9n b\u1ECB c\xE1c tr\u1EA1m b\xE0i h\u1ECDc cho kh\xF3a n\xE0y.</p></div>':x.map(({unit:M,uIdx:f},$)=>{const I=(M.items||[]).map((_,V)=>({item:_,origIdx:V})).filter(_=>_.item.visible!==!1),E=I.length>0,L=E&&(Object.prototype.hasOwnProperty.call(b,M.id)?!!b[M.id]:f===N),q=E?L?"is-bus":"is-num":"is-lock",R=E?L?k.bus:String($+1):k.lock;let G=0;const O={lecture:0,document:0,exam:0,link:0};I.forEach(({item:_})=>{c[_.id]?.completed&&(G+=1),O[_.type]=(O[_.type]||0)+1});const U=[];O.lecture>0&&U.push(`${O.lecture} b\xE0i gi\u1EA3ng`),O.document>0&&U.push(`${O.document} t\xE0i li\u1EC7u`),O.exam>0&&U.push(`${O.exam} \u0111\u1EC1 thi`),O.link>0&&U.push(`${O.link} li\xEAn k\u1EBFt`);const F=E?`\u0110\xE3 d\xF9ng ${G}/${I.length} v\xE9${U.length?` \xB7 ${U.join(" \xB7 ")}`:""}`:"S\u1EAFp m\u1EDF \xB7 c\xF4 Mai \u0111ang chu\u1EA9n b\u1ECB";let P="";return E&&L?P=I.map(({item:_,origIdx:V})=>{const K=c[_.id]||{pct:0,completed:!1,score:null},ne=_.type==="document"?"is-doc":_.type==="lecture"?"is-lecture":_.type==="link"?"is-link":"is-exam",Y=[Kt(_.type)];_.type==="exam"&&_.questionCount>0&&Y.push(`${_.questionCount} c\xE2u`),_.duration&&Y.push(_.duration);const se=!K.completed&&K.pct>0&&K.pct<100?K.pct:_.type==="exam"&&K.score!==null?100:0;let te='<span class="cjourney-stamp is-new"><span>M\u1EDAI</span></span>';return _.type==="exam"&&K.score!==null&&Number.isFinite(K.score)?te=`<span class="cjourney-stamp is-score"><span>${d(Ke(K.score))}</span><small style="font-size:0.54rem;font-weight:800;">\u0110I\u1EC2M</small></span>`:K.completed||K.pct>=100?te='<span class="cjourney-stamp is-done"><span>XONG</span></span>':K.pct>0&&(te=`<span class="cjourney-stamp is-progress"><span>${Math.round(K.pct)}%</span></span>`),`
                        <button
                          type="button"
                          data-open-journey-item="${f}:${V}"
                          class="cjourney-ticket cursor-pointer"
                        >
                          <span class="cjourney-ticket-stub ${ne}" aria-hidden="true">
                            ${no(_.type)}
                          </span>
                          <span class="cjourney-ticket-body">
                            <span class="cjourney-ticket-title">${d(_.title)}</span>
                            <span class="cjourney-ticket-meta">${d(Y.join(" \xB7 "))}</span>
                            ${se>0?`<span class="cjourney-ticket-bar" aria-hidden="true"><span class="cjourney-ticket-bar-fill" style="width:${se}%"></span></span>`:""}
                          </span>
                          ${te}
                        </button>
                      `}).join(""):E&&(P=`<div class="cjourney-mini-stamps">${I.slice(0,12).map(({item:V})=>{const K=c[V.id]||{pct:0,completed:!1,score:null};return`<span class="cjourney-mini-stamp ${V.type==="exam"&&K.score!==null?"is-score":K.completed||K.pct>=100?"is-done":K.pct>0?"is-progress":""}" title="${d(V.title)}"></span>`}).join("")}</div>`),`
                  <article class="cjourney-station">
                    <span class="cjourney-station-node ${q}" aria-hidden="true">${R}</span>
                    <div class="cjourney-station-card">
                      <button
                        type="button"
                        ${E?`data-toggle-journey-station="${f}"`:"disabled"}
                        class="cjourney-station-head ${E?"cursor-pointer":""}"
                        aria-expanded="${E?String(L):"false"}"
                      >
                        <span class="min-w-0 flex-1">
                          <span class="block text-xs font-extrabold uppercase tracking-wider" style="color: var(--color-accent);">TR\u1EA0M ${$+1}</span>
                          <span class="block text-base font-extrabold font-display mt-0.5" style="color: var(--color-ink);">${d(M.title)}</span>
                          <span class="block text-xs font-semibold mt-0.5" style="color: var(--color-muted);">${d(F)}</span>
                        </span>
                        ${E?`<span class="shrink-0" style="color: var(--color-muted);">${L?k.chevronUp:k.chevronDown}</span>`:""}
                      </button>
                      ${P}
                    </div>
                  </article>
                `}).join("");j=`
        ${A}
        <h2 class="cjourney-section-title">C\xE1c tr\u1EA1m tr\xEAn h\xE0nh tr\xECnh</h2>
        <div class="cjourney-timeline">
          ${T}
        </div>
      `}else{const A=Di(r),T=["#e11d48","#f59e0b","#10b981","#2563eb"],M=A.slice(0,4).map(($,I)=>`<span class="cjourney-passenger-chip" style="background-color:${T[I%T.length]};" title="${d($.name)}">${d(mt($.name))}</span>`).join(""),f=A.length>4?`<span class="cjourney-passenger-chip" style="background-color: var(--color-primary-dark, #7f1d1d);">+${A.length-4}</span>`:"";j=`
        <section class="cjourney-passport-card" aria-label="H\u1ED9 chi\u1EBFu h\u1ECDc t\u1EADp">
          <div class="text-xs font-extrabold uppercase tracking-widest opacity-80">H\u1ED8 CHI\u1EBEU H\u1ECCC T\u1EACP</div>
          <h2 class="text-lg sm:text-xl font-black font-display mt-1 mb-0 text-white">${d(r.title)}</h2>
          <div class="cjourney-passport-stamps">
            <div class="cjourney-passport-stamp">
              <span class="text-base font-black leading-none">${x.length}</span>
              <span class="text-[10px] font-extrabold mt-1">TR\u1EA0M</span>
            </div>
            <div class="cjourney-passport-stamp">
              <span class="text-base font-black leading-none">${i.totalItems}</span>
              <span class="text-[10px] font-extrabold mt-1">B\xC0I</span>
            </div>
            <div class="cjourney-passport-stamp">
              <span class="text-base font-black leading-none">${i.doneItems}/${i.totalItems}</span>
              <span class="text-[10px] font-extrabold mt-1">XONG</span>
            </div>
            <div class="cjourney-passport-stamp">
              <span class="text-base font-black leading-none">${i.avgScore!==null?d(Ke(i.avgScore)):"\u2013"}</span>
              <span class="text-[10px] font-extrabold mt-1">\u0110I\u1EC2M TB</span>
            </div>
          </div>
        </section>

        <div class="cjourney-notebook-card">
          ${d(r.subtitle||"Kh\xF3a h\u1ECDc ti\u1EBFng Anh b\xE1m s\xE1t ch\u01B0\u01A1ng tr\xECnh v\xE0 c\u1EA5u tr\xFAc \u0111\u1EC1 thi THPT. M\u1ED7i tr\u1EA1m (Unit) g\u1ED3m b\xE0i gi\u1EA3ng t\u1EEB v\u1EF1ng, ng\u1EEF ph\xE1p, t\xE0i li\u1EC7u, tr\xF2 ch\u01A1i luy\u1EC7n t\u1EADp v\xE0 \u0111\u1EC1 thi ch\u1EA5m \u0111i\u1EC3m t\u1EF1 \u0111\u1ED9ng.")}
        </div>

        <div class="cjourney-passengers-card">
          <div class="min-w-0">
            <div class="text-xs font-extrabold uppercase tracking-wider mb-2" style="color: var(--color-accent);">H\xC0NH KH\xC1CH C\xD9NG CHUY\u1EBEN</div>
            <div class="cjourney-avatar-stack">
              ${A.length>0?M+f:'<span class="text-xs font-semibold" style="color: var(--color-muted);">\u0110ang c\u1EADp nh\u1EADt danh s\xE1ch l\u1EDBp</span>'}
            </div>
          </div>
          <div class="text-xs sm:text-sm font-extrabold tabular-nums" style="color: var(--color-ink);">
            ${d(r.title)} \xB7 ${A.length} h\u1ECDc sinh
          </div>
        </div>
      `}return`
      <div class="cjourney-page">
        <div class="cjourney-container">
          <section class="cjourney-hero" aria-label="T\u1ED5ng quan kh\xF3a h\u1ECDc">
            <div class="cjourney-topbar">
              <button type="button" id="btn-journey-back" class="cjourney-round-btn cursor-pointer" aria-label="Quay l\u1EA1i danh s\xE1ch kh\xF3a h\u1ECDc" title="Quay l\u1EA1i">
                ${k.backArrow}
              </button>
              <button type="button" id="btn-journey-bookmark" class="cjourney-round-btn ${s.bookmarked?"is-bookmarked":""} cursor-pointer" aria-label="\u0110\xE1nh d\u1EA5u kh\xF3a h\u1ECDc" aria-pressed="${s.bookmarked?"true":"false"}">
                ${s.bookmarked?k.bookmarkFilled:k.bookmark}
              </button>
            </div>

            <span class="cjourney-badge-pill">H\xE0nh tr\xECnh h\u1ECDc t\u1EADp</span>
            <h1 class="cjourney-hero-title">${mo(r.title)}</h1>
            <div class="cjourney-hero-sub">
              <span class="cjourney-avatar-hm">${g}</span>
              <span>${d(r.instructorName)} d\u1EABn \u0111\u01B0\u1EDDng \xB7 ${i.totalItems} b\xE0i h\u1ECDc</span>
            </div>

            <div class="cjourney-hero-svg-wrap">
              ${co(i.overallPct,y)}
            </div>
          </section>

          <div class="cjourney-stats-pair">
            <div class="cjourney-stat-card">
              <span class="cjourney-stat-icon" aria-hidden="true">${k.bookOpen}</span>
              <div class="min-w-0">
                <div class="cjourney-stat-val">${i.doneLectures}/${i.totalLectures}</div>
                <div class="cjourney-stat-lbl">b\xE0i \u0111\xE3 \u0111\u1ECDc</div>
              </div>
            </div>
            <div class="cjourney-stat-card">
              <span class="cjourney-stat-icon" aria-hidden="true">${k.clipboard}</span>
              <div class="min-w-0">
                <div class="cjourney-stat-val">${i.doneExams}/${i.totalExams}</div>
                <div class="cjourney-stat-lbl">\u0111\u1EC1 \u0111\xE3 l\xE0m</div>
              </div>
            </div>
          </div>

          <nav class="cjourney-tabs" role="tablist" aria-label="Chuy\u1EC3n m\u1EE5c trong kh\xF3a h\u1ECDc">
            <button type="button" role="tab" aria-selected="${l==="journey"}" data-journey-tab="journey" class="cjourney-tab ${l==="journey"?"is-active":""} cursor-pointer">
              ${k.bus}
              <span>H\xE0nh tr\xECnh</span>
            </button>
            <button type="button" role="tab" aria-selected="${l==="handbook"}" data-journey-tab="handbook" class="cjourney-tab ${l==="handbook"?"is-active":""} cursor-pointer">
              ${k.bookOpen}
              <span>S\u1ED5 tay l\u1EDBp</span>
            </button>
          </nav>

          ${j}
        </div>
        <div class="cjourney-footer-wave">
          ${lo()}
        </div>
      </div>
    `}function Hn(){return e.currentUser?.role==="teacher"&&e.teacherTab==="courses"&&e.courseSubTab==="editor"&&e.courseStudioView==="preview"}function ho({url:t,title:n="",fileName:a="",isDocx:i=!1,isText:r=!1,viewerIdPrefix:s="journey"}){const c=String(n||a||"Xem tr\u01B0\u1EDBc t\xE0i li\u1EC7u").trim(),u=i?document.getElementById(`${s}-docx-viewer`):r?document.getElementById(`${s}-text-viewer`):null;let l="";if(i&&u){const b=u.cloneNode(!0);b.querySelectorAll("section.docx").forEach(x=>{x.style.zoom="1"}),l=`<div class="docx-wrap">${b.innerHTML}</div>`}else if(r&&u)l=`<pre class="text-wrap">${d(u.textContent||"")}</pre>`;else if(t){B.open(t,"_blank","noopener,noreferrer")||H("Tr\xECnh duy\u1EC7t \u0111\xE3 ch\u1EB7n c\u1EEDa s\u1ED5 m\u1EDBi. Vui l\xF2ng cho ph\xE9p m\u1EDF tab m\u1EDBi.","warning");return}const m=`<!DOCTYPE html><html lang="vi"><head><meta charset="UTF-8" /><meta name="viewport" content="width=device-width,initial-scale=1.0" /><title>${d(c)}</title><style>*{box-sizing:border-box}body{margin:0;font-family:"Be Vietnam Pro",system-ui,-apple-system,sans-serif;background:#f1f5f9;color:#0f172a}.bar{position:sticky;top:0;z-index:10;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 14px;background:#ffffff;border-bottom:1px solid #e2e8f0}.bar-title{font-weight:800;font-size:14px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.bar-actions{display:flex;gap:8px;flex-shrink:0}.btn{display:inline-flex;align-items:center;justify-content:center;padding:8px 14px;border-radius:9999px;font-size:13px;font-weight:700;text-decoration:none;cursor:pointer;border:1px solid #cbd5e1;background:#fff;color:#0f172a;white-space:nowrap}.btn-primary{background:#155e94;border-color:#155e94;color:#fff}.main{max-width:960px;margin:16px auto;padding:0 12px 40px}.docx-wrap{background:#334155;padding:16px;border-radius:16px;overflow-x:auto;touch-action:pan-x pan-y pinch-zoom}.docx-wrap .docx-wrapper{background:transparent!important;padding:0!important;display:flex;flex-direction:column;align-items:center;gap:14px;width:100%}.docx-wrap section.docx{margin:0 auto!important;box-shadow:0 8px 24px rgba(0,0,0,.22)}.text-wrap{background:#fff;border:1px solid #e2e8f0;border-radius:16px;padding:20px;white-space:pre-wrap;word-break:break-word;font-family:inherit;font-size:15px;line-height:1.7}@media (max-width:640px){.main{margin:10px auto;padding:0 8px 32px}.docx-wrap{padding:10px 6px;border-radius:12px}.text-wrap{padding:14px;font-size:14px}}@media print{.bar{display:none}body{background:#fff}.main{margin:0;padding:0;max-width:none}.docx-wrap{background:#fff;padding:0;overflow:visible}.docx-wrap section.docx{zoom:1!important;box-shadow:none!important}}</style></head><body><div class="bar"><div class="bar-title">${d(c)}</div><div class="bar-actions"><button type="button" class="btn" onclick="window.print()">In</button>${t?`<a class="btn btn-primary" href="${d(t)}" download>T\u1EA3i file g\u1ED1c</a>`:""}</div></div><div class="main">${l}</div><script>(function(){function fit(){var wrap=document.querySelector('.docx-wrap');if(!wrap)return;var pages=wrap.querySelectorAll('section.docx');if(!pages.length)return;var cs=getComputedStyle(wrap);var pad=(parseFloat(cs.paddingLeft)||0)+(parseFloat(cs.paddingRight)||0)+4;var avail=Math.max(220,wrap.clientWidth-pad);pages.forEach(function(p){p.style.zoom='1';var w=p.offsetWidth||794;if(w>avail){p.style.zoom=String(Math.max(0.25,Math.min(1,avail/w)));}});}if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',fit);}else{fit();}window.addEventListener('resize',fit);setTimeout(fit,80);})();<\/script></body></html>`,h=new Blob([m],{type:"text/html;charset=utf-8"}),g=URL.createObjectURL(h);if(!B.open(g,"_blank","noopener,noreferrer")){URL.revokeObjectURL(g),H("Tr\xECnh duy\u1EC7t \u0111\xE3 ch\u1EB7n tab m\u1EDBi. Vui l\xF2ng cho ph\xE9p m\u1EDF c\u1EEDa s\u1ED5 b\u1EADt l\xEAn.","warning");return}setTimeout(()=>URL.revokeObjectURL(g),6e4)}function Oi({url:t,fileName:n="",fileType:a="",title:i="",isDrive:r=!1,viewerIdPrefix:s="journey",showDownloadAlways:c=!1}){const u=String(t||"").trim();if(!u)return{html:"",hasPreview:!1,isDocx:!1,isText:!1};const l=String(a||"").trim().toUpperCase(),m=String(n||"").trim().toLowerCase(),h=u.toLowerCase(),g=f=>f.test(h)||m&&f.test(m),y=l==="DOCX"||g(/\.docx(\?|$|#)/i),b=l==="PDF"||g(/\.pdf(\?|$|#)/i),x=["PNG","JPG","JPEG","WEBP","GIF"].includes(l)||g(/\.(png|jpe?g|webp|gif)(\?|$|#)/i),w=["MP3","WAV","OGG","M4A","AAC"].includes(l)||g(/\.(mp3|wav|ogg|m4a|aac)(\?|$|#)/i),N=["MP4","WEBM","MOV"].includes(l)||g(/\.(mp4|webm|mov)(\?|$|#)/i),j=["TXT","MD","CSV"].includes(l)||g(/\.(txt|md|csv)(\?|$|#)/i),A=["DOC","XLS","XLSX","PPT","PPTX"].includes(l)||g(/\.(doc|xlsx?|pptx?)(\?|$|#)/i);let T="",M=!1;if(r){const f=Qr(u);f&&(M=!0,T+=`<div class="drive-embed-stage"><iframe src="${d(f)}" allow="autoplay; fullscreen" allowfullscreen class="drive-embed-iframe"></iframe></div>`),T+=`
        <div class="p-3.5 rounded-2xl border border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
          <div class="flex items-center gap-2 min-w-0">
            ${k.googleDrive}
            <span class="font-mono truncate">${d(Ii(u))}</span>
          </div>
          <a href="${d(u)}" target="_blank" rel="noopener noreferrer" class="btn-cobalt w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2 rounded-full text-xs font-bold shrink-0">
            M\u1EDF tr\xEAn Google Drive
          </a>
        </div>
      `}else{if(w)M=!0,T+=`<audio controls class="w-full max-w-full"><source src="${d(u)}" /></audio>`;else if(N)M=!0,T+=`<video controls playsinline preload="metadata" class="w-full aspect-video max-h-[46dvh] sm:max-h-[52dvh] rounded-2xl border border-slate-200 bg-black object-contain"><source src="${d(u)}" /></video>`;else if(b){M=!0;const f=u.includes("#")?u:`${u}#navpanes=0&view=FitH`;T+=`<iframe src="${d(f)}" class="w-full h-[42dvh] sm:h-[48dvh] rounded-2xl border border-slate-200 bg-white"></iframe>`}else if(x)M=!0,T+=`<img src="${d(u)}" class="max-w-full max-h-[42dvh] sm:max-h-[48dvh] mx-auto rounded-2xl border border-slate-200 object-contain" alt="${d(i||n||"H\xECnh \u1EA3nh \u0111\xEDnh k\xE8m")}" />`;else if(y)M=!0,T+=`
          <div id="${d(s)}-docx-viewer" class="docx-pdf-frame w-full h-[42dvh] sm:h-[48dvh] rounded-2xl border border-slate-200 overflow-y-auto overflow-x-auto">
            <div class="p-6 text-xs font-semibold text-slate-300 text-center">\u0110ang m\u1EDF t\xE0i li\u1EC7u Word theo b\u1ED1 c\u1EE5c trang g\u1ED1c...</div>
          </div>
        `;else if(j)M=!0,T+=`
          <pre id="${d(s)}-text-viewer" class="whitespace-pre-wrap break-words font-sans text-sm bg-slate-50 border border-slate-200 rounded-2xl p-4 max-h-[42dvh] sm:max-h-[48dvh] overflow-y-auto text-ink-navy leading-relaxed">\u0110ang t\u1EA3i n\u1ED9i dung t\xE0i li\u1EC7u...</pre>
        `;else if(A&&/^https:/i.test(B.location.protocol)){M=!0;const f=new URL(u,B.location.href).href,$=`https://docs.google.com/gview?embedded=true&url=${encodeURIComponent(f)}`;T+=`<iframe src="${d($)}" class="w-full h-[42dvh] sm:h-[48dvh] rounded-2xl border border-slate-200 bg-white"></iframe>`}if(M||c){const f=y||j,$=A&&/^https:/i.test(B.location.protocol)?`https://docs.google.com/gview?url=${encodeURIComponent(new URL(u,B.location.href).href)}`:u,I=f?`<button type="button" id="${d(s)}-open-new-tab" class="btn-quiet flex-1 sm:flex-none min-h-[40px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full text-xs font-bold cursor-pointer">M\u1EDF tab m\u1EDBi</button>`:`<a href="${d($)}" target="_blank" rel="noopener noreferrer" class="btn-quiet flex-1 sm:flex-none min-h-[40px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full text-xs font-bold">M\u1EDF tab m\u1EDBi</a>`;T+=`
          <div class="flex flex-wrap items-center justify-between gap-2 pt-1">
            ${n?`<div class="inline-flex items-center gap-2 min-w-0 text-xs font-bold text-ink-muted max-w-full">
                    ${k.linkChain}
                    <span class="truncate">${d(n)}</span>
                  </div>`:"<span></span>"}
            <div class="flex flex-wrap items-center gap-2 w-full sm:w-auto">
              ${I}
              <a href="${d(u)}" download class="btn-cobalt flex-1 sm:flex-none min-h-[40px] inline-flex items-center justify-center gap-2 px-5 py-2 rounded-full text-xs font-bold">T\u1EA3i file g\u1ED1c v\u1EC1 m\xE1y</a>
            </div>
          </div>
        `}else T+=`
          <div class="p-3.5 rounded-2xl border border-slate-200 flex flex-wrap items-center justify-between gap-2">
            <div class="inline-flex items-center gap-2 min-w-0 text-xs font-bold text-ink-navy">
              ${k.linkChain}
              <span class="truncate">${d(n||u)}</span>
            </div>
            <a href="${d(u)}" target="_blank" rel="noopener noreferrer" class="course-modal-attach-link min-h-[44px] px-4 py-2 rounded-full text-xs font-bold inline-flex items-center justify-center shrink-0">
              ${n?"M\u1EDF t\u1EC7p \u0111\xEDnh k\xE8m \u2197":"M\u1EDF li\xEAn k\u1EBFt \u2197"}
            </a>
          </div>
        `}return{html:T,hasPreview:M,isDocx:y,isText:j}}function qi({url:t,title:n="",fileName:a="",isDocx:i=!1,isText:r=!1,viewerIdPrefix:s="journey"}){const c=String(t||"").trim();if(!c)return;const u=document.getElementById(`${s}-open-new-tab`);if(u&&(u.onclick=()=>ho({url:c,title:n,fileName:a,isDocx:i,isText:r,viewerIdPrefix:s})),i){const l=document.getElementById(`${s}-docx-viewer`);if(!l)return;(async()=>{try{await Yn();const m=await fetch(c);if(!m.ok)throw new Error(`HTTP ${m.status}`);const h=await m.arrayBuffer();if(!document.body.contains(l))return;if(B.docx&&typeof B.docx.renderAsync=="function"){if(l.innerHTML="",await B.docx.renderAsync(h,l,null,{className:"docx",inWrapper:!0,ignoreWidth:!1,ignoreHeight:!1,ignoreFonts:!1,breakPages:!0,ignoreLastRenderedPageBreak:!1,experimental:!1,trimXmlDeclaration:!0,useBase64URL:!0}),!document.body.contains(l))return;const g=l.querySelectorAll("section.docx");if(g.length){const y=Math.max(200,l.clientWidth-24),b=g[0].offsetWidth||794;if(b>y){const x=Math.max(.28,Math.min(1,y/b));g.forEach(w=>{w.style.zoom=String(x)})}}else l.innerHTML='<div class="p-6 text-xs text-slate-300 text-center">T\xE0i li\u1EC7u kh\xF4ng c\xF3 trang hi\u1EC3n th\u1ECB.</div>'}else if(B.mammoth&&typeof B.mammoth.convertToHtml=="function"){const g=await B.mammoth.convertToHtml({arrayBuffer:h});if(!document.body.contains(l))return;const y=kr(g.value||"");l.innerHTML=`<div class="p-5 bg-white text-slate-900 text-sm leading-relaxed space-y-2">${y}</div>`}else throw new Error("Tr\xECnh xem trang Word ch\u01B0a s\u1EB5n s\xE0ng.")}catch(m){if(!document.body.contains(l))return;l.innerHTML=`<div class="p-6 text-xs font-semibold text-rose-300 text-center">Kh\xF4ng th\u1EC3 d\u1EF1ng trang xem tr\u01B0\u1EDBc (${d(m.message||"L\u1ED7i \u0111\u1ECDc file")}). Em c\xF3 th\u1EC3 b\u1EA5m n\xFAt t\u1EA3i file g\u1ED1c b\xEAn d\u01B0\u1EDBi.</div>`}})()}else if(r){const l=document.getElementById(`${s}-text-viewer`);if(!l)return;(async()=>{try{const m=await fetch(c);if(!m.ok)throw new Error(`HTTP ${m.status}`);const h=await m.text();document.body.contains(l)&&(l.textContent=h)}catch(m){document.body.contains(l)&&(l.textContent=`Kh\xF4ng th\u1EC3 t\u1EA3i n\u1ED9i dung (${m.message||"L\u1ED7i"}).`)}})()}}function Ri(t,n,a){const i=fe(t),s=i.units[n]?.items?.[a];if(!s)return;const c=Hn(),u=Ln(i.id),l=Ie(),m=e.currentUser?.role==="teacher"&&!e.previewingAsStudent?e.currentUser?.code||"COMAI":l?.code||"",g=Bt(i,u,m).itemStatusMap[s.id]||{pct:0,completed:!1,score:null};if(s.type==="exam"&&s.examId){const E=(e.data?.exams||[]).find(L=>L.id===s.examId);if(E){Se(s.title,`<div class="space-y-4">
            <div class="flex flex-wrap items-center gap-2 text-xs font-bold">
              <span class="meta-pill">\u0110\u1EC1 thi \xB7 ${(E.questions||[]).length} c\xE2u</span>
              <span class="meta-pill">${E.durationMinutes||40} ph\xFAt</span>
              ${s.dueDate?`<span class="meta-pill">H\u1EA1n n\u1ED9p: ${d(s.dueDate)}</span>`:""}
              ${g.score!==null&&Number.isFinite(g.score)?`<span class="meta-pill" style="color:var(--color-accent);">\u0110i\u1EC3m g\u1EA7n nh\u1EA5t: ${d(Ke(g.score))}/10</span>`:""}
            </div>
            <p class="text-sm text-ink-muted leading-relaxed">${d(E.description||s.rawContent||"Nh\u1EA5n B\u1EAFt \u0111\u1EA7u \u0111\u1EC3 v\xE0o ph\xF2ng thi v\xE0 t\u1EF1 \u0111\u1ED9ng ch\u1EA5m \u0111i\u1EC3m.")}</p>
            <div class="flex flex-wrap items-center justify-end gap-2.5 pt-2">
              <button type="button" id="btn-journey-exam-lobby" class="btn-quiet px-4 py-2.5 min-h-[44px] rounded-full text-xs font-bold cursor-pointer">
                Xem th\xF4ng tin &amp; B\u1EA3ng \u0111i\u1EC3m
              </button>
              <button type="button" id="btn-journey-start-exam" class="btn-cobalt px-5 py-2.5 min-h-[44px] rounded-full text-xs font-extrabold cursor-pointer">
                L\xE0m b\xE0i ngay
              </button>
            </div>
          </div>`,"max-w-lg");const L=document.getElementById("btn-journey-start-exam");L&&(L.onclick=()=>{if(c){ie(),H("\u0110ang \u1EDF ch\u1EBF \u0111\u1ED9 xem tr\u01B0\u1EDBc \u2014 kh\xF4ng th\u1EC3 n\u1ED9p b\xE0i thi th\u1EADt.","info");return}e.courseExamReturnContext={courseId:i.id,itemId:s.id},ie(),_n(E.id)});const q=document.getElementById("btn-journey-exam-lobby");q&&(q.onclick=()=>{if(c){ie(),H("\u0110ang \u1EDF ch\u1EBF \u0111\u1ED9 xem tr\u01B0\u1EDBc \u2014 b\u1EA3ng \u0111i\u1EC3m ch\u1EC9 hi\u1EC3n th\u1ECB cho h\u1ECDc sinh.","info");return}e.courseExamReturnContext={courseId:i.id,itemId:s.id},ie(),Dt(E.id,"info")});return}}const y=s.attachment&&s.attachment.url?s.attachment:null,b=s.url||y?.url||"",x=!!(b&&/^https?:\/\/(drive|docs)\.google\.com\//i.test(b)),w=!!(b&&!x&&Tt({isHtmlApp:y?.isHtmlApp,fileType:y?.fileType,fileUrl:b})),N=b&&!w?Oi({url:b,fileName:y?.name||"",fileType:y?.fileType||"",title:s.title,isDrive:x,viewerIdPrefix:"journey-item"}):{html:"",hasPreview:!1,isDocx:!1,isText:!1},j=String(s.content||"").replace(/<[^>]+>/g,"").trim(),A=!!j||!N.hasPreview,T=j?s.content:b?w?'<p class="text-xs text-ink-muted italic">Nh\u1EA5n n\xFAt "Ch\u1EA1y \u1EE9ng d\u1EE5ng t\u01B0\u01A1ng t\xE1c" b\xEAn d\u01B0\u1EDBi \u0111\u1EC3 m\u1EDF v\xE0 t\u01B0\u01A1ng t\xE1c tr\u1EF1c ti\u1EBFp.</p>':'<p class="text-xs text-ink-muted italic">Nh\u1EA5n v\xE0o \u0111\u01B0\u1EDDng d\u1EABn b\xEAn d\u01B0\u1EDBi \u0111\u1EC3 m\u1EDF t\xE0i li\u1EC7u h\u1ECDc t\u1EADp.</p>':'<p class="text-xs text-ink-muted italic">C\xF4 Mai s\u1EBD s\u1EDBm b\u1ED5 sung th\xEAm chi ti\u1EBFt cho m\u1EE5c h\u1ECDc n\xE0y.</p>',M=b?w?`<div class="p-3.5 rounded-2xl border border-slate-200 flex flex-wrap items-center justify-between gap-2">
            <div class="inline-flex items-center gap-2 min-w-0 text-xs font-bold text-ink-navy">
              <span class="html-app-badge px-2 py-0.5 rounded-full text-xs font-extrabold shrink-0">HTML APP</span>
              <span class="truncate">${d(y?.name||b)}</span>
            </div>
            <button type="button" id="btn-journey-run-html-app" class="btn-cobalt min-h-[44px] px-4 py-2 rounded-full text-xs font-extrabold inline-flex items-center justify-center shrink-0 cursor-pointer">
              Ch\u1EA1y \u1EE9ng d\u1EE5ng t\u01B0\u01A1ng t\xE1c \u25B6
            </button>
          </div>`:N.html:"";Se(s.title,`<div class="space-y-4 min-w-0">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold">
          <span class="meta-pill">${d(Kt(s.type))}</span>
          <span class="meta-pill">${d(s.duration||"15 ph\xFAt")}</span>
          <span class="meta-pill">${g.completed?"\u0110\xE3 ho\xE0n th\xE0nh (XONG)":g.pct>0?`\u0110ang h\u1ECDc ${Math.round(g.pct)}%`:"M\u1EE5c m\u1EDBi"}</span>
        </div>
        ${A?`<div class="p-4 rounded-2xl border border-slate-200 bg-slate-50 text-sm text-ink-navy leading-relaxed break-words overflow-x-auto">
                ${T}
              </div>`:""}
        ${M}
        ${w&&!g.completed&&!c?`<div class="flex flex-wrap items-center justify-end gap-2 pt-1">
                <button type="button" id="btn-journey-mark-done" class="btn-quiet min-h-[42px] px-4 py-2 rounded-full text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer">
                  ${k.check}
                  <span>\u0110\xE1nh d\u1EA5u \u0111\xE3 ho\xE0n th\xE0nh</span>
                </button>
              </div>`:""}
      </div>`,N.hasPreview?"max-w-3xl":"max-w-2xl"),N.hasPreview&&qi({url:b,title:s.title,fileName:y?.name||"",isDocx:N.isDocx,isText:N.isText,viewerIdPrefix:"journey-item"}),!c&&!w&&!g.completed&&Nn(i.id,{itemId:s.id,pct:100,completed:!0});const f=document.getElementById("btn-journey-run-html-app");f&&(f.onclick=()=>{if(xs({id:s.id,title:s.title,fileUrl:b,appKey:y?.appKey||Ki({fileUrl:b}),isHtmlApp:!0}),!c){const E=Ln(i.id),q=Bt(i,E,m).itemStatusMap[s.id]||{pct:0,completed:!1};!q.completed&&(q.pct||0)<50&&Nn(i.id,{itemId:s.id,pct:50,completed:!1})}});const $=document.getElementById("btn-journey-close-item");$&&($.onclick=ie);const I=document.getElementById("btn-journey-mark-done");I&&(I.onclick=async()=>{if(c){ie(),H("\u0110ang \u1EDF ch\u1EBF \u0111\u1ED9 xem tr\u01B0\u1EDBc \u2014 kh\xF4ng ghi nh\u1EADn ti\u1EBFn \u0111\u1ED9 h\u1ECDc sinh.","info");return}I.disabled=!0,await Nn(i.id,{itemId:s.id,pct:100,completed:!0}),ie(),H(`\u0110\xE3 \u0111\xE1nh d\u1EA5u XONG: ${s.title}`,"success")})}function Ta(){if(St||!String(e.materialTitle||"").trim())return!1;const t=e.materialUploadMode;if(t==="file"){if(!me)return!1;const n=xe(me.name);return[".html",".htm",".zip"].includes(n)?!!(ae&&!ae.error&&ae.files?.length):!e.materialStepError}return t==="html"?!!String(e.materialHtmlCode||"").trim():t==="drive"?At(e.materialDriveUrl).valid:!1}function xe(t){const n=String(t||"").split("/").pop()||"",a=n.lastIndexOf(".");return a>=0?n.slice(a).toLowerCase():""}function Vi(t){const n=xe(t);return Xr[n]||"application/octet-stream"}function Gi(t){let n=String(t||"").replace(/\\/g,"/").trim();for(;n.startsWith("./");)n=n.slice(2);if(n=n.replace(/^\/+/,"").replace(/\/{2,}/g,"/"),!n||n.length>240||/[\x00-\x1f]/.test(n))return"";const a=n.split("/");return a.some(i=>!i||i==="."||i==="..")?"":a.join("/")}function go(t,n){if(n)return!0;const a=String(t||"").replace(/\\/g,"/").replace(/^\/+/,"");if(!a)return!0;const i=a.split("/").filter(Boolean);if(i.length===0||i.some(s=>s==="__MACOSX"||s===".git"))return!0;const r=i[i.length-1].toLowerCase();return r===".ds_store"||r==="thumbs.db"}function Ia(t){return new TextEncoder().encode(String(t??""))}function zi(t){return!t||t.length===0?"":t.length>=2&&t[0]===255&&t[1]===254?new TextDecoder("utf-16le").decode(t.subarray(2)):t.length>=2&&t[0]===254&&t[1]===255?new TextDecoder("utf-16be").decode(t.subarray(2)):new TextDecoder("utf-8").decode(t).replace(/^\uFEFF/,"")}function Aa(t){return String(t||"").replace(/<base\b[^>]*\bhref\s*=\s*(?:"\/(?!\/)[^"]*"|'\/(?!\/)[^']*'|\/(?!\/)[^\s>]*)[^>]*>/gi,"")}function fo(t){if(!t||t.length===0)return"";const n=8192,a=[];for(let i=0;i<t.length;i+=n){const r=t.subarray(i,i+n);a.push(String.fromCharCode.apply(null,r))}return btoa(a.join(""))}function bo(t,n){const a=String(t||"").split("/").filter(Boolean);a.pop();const i=String(n||"").split("/").filter(Boolean);let r=0;for(;r<a.length&&r<i.length&&a[r]===i[r];)r+=1;const s=a.length-r,c=i.slice(r);return s===0?`./${c.join("/")}`:`${"../".repeat(s)}${c.join("/")}`}function vo(t,n,a,i,r=""){const s=xe(n);if(s!==".html"&&s!==".htm"&&s!==".css"&&s!==".js"&&s!==".mjs")return t;const c=r?`${r}/index.html`:"index.html",u=(m,h=n)=>{const g=String(m||"");if(!g.startsWith("/")||g.startsWith("//"))return null;const y=g.match(/^\/([^?#\s"'<>]+)([?#].*)?$/);if(!y)return null;const b=Gi(y[1]);if(!b)return null;let x=a.has(b)?b:i.get(b.toLowerCase())||"";if(!x&&r){const w=`${r}/${b}`;x=a.has(w)?w:i.get(w.toLowerCase())||""}return x?`${bo(h,x)}${y[2]||""}`:null};let l=String(t||"").replace(/^\uFEFF/,"");return s===".js"||s===".mjs"?l.replace(/(["'])(\/(?!\/)[^"'\n\r<>]+)\1/g,(m,h,g)=>{const y=u(g,c);return y?`${h}${y}${h}`:m}):(l=l.replace(/url\(\s*(["']?)(\/(?!\/)[^)"'\s]+)\1\s*\)/gi,(m,h,g)=>{const y=u(g);return y?`url(${h}${y}${h})`:m}),l=l.replace(/(@import\s+)(["'])(\/(?!\/)[^"']+)\2/gi,(m,h,g,y)=>{const b=u(y);return b?`${h}${g}${b}${g}`:m}),(s===".html"||s===".htm")&&(l=Aa(l),l=l.replace(/(\b(?:href|src|poster|action|data|data-src|data-href|content)\s*=\s*)(["'])(\/(?!\/)[^"'<>]*)\2/gi,(m,h,g,y)=>{const b=u(y);return b?`${h}${g}${b}${g}`:m}),l=l.replace(/(\bsrcset\s*=\s*)(["'])([^"']*)\2/gi,(m,h,g,y)=>{const b=y.split(",").map(x=>{const w=x.trim();if(!w)return x;const N=w.search(/\s/),j=N===-1?w:w.slice(0,N),A=N===-1?"":w.slice(N),T=u(j);return T?`${T}${A}`:w});return`${h}${g}${b.join(", ")}${g}`}),l=l.replace(/(<script\b[^>]*>)([\s\S]*?)(<\/script>)/gi,(m,h,g,y)=>{const b=g.replace(/(["'])(\/(?!\/)[^"'\n\r<>]+)\1/g,(x,w,N)=>{const j=u(N);return j?`${w}${j}${w}`:x});return`${h}${b}${y}`})),l)}function yo(t){return[...t].sort((n,a)=>{const i=n.toLowerCase(),r=a.toLowerCase(),s=(u,l)=>{if(l==="index.html")return 0;if(l==="index.htm")return 1;const m=u.split("/").length;if(m===1)return 2;const h=l.split("/").pop();return h==="index.html"||h==="index.htm"?10+m:100+m},c=s(n,i)-s(a,r);return c!==0?c:n.localeCompare(a)})}async function Ma(t){if(!t)throw new Error("Kh\xF4ng t\xECm th\u1EA5y file HTML.");if(t.size>ya)throw new Error(`File "${t.name}" v\u01B0\u1EE3t qu\xE1 gi\u1EDBi h\u1EA1n 10 MB.`);const n=await t.arrayBuffer(),a=new Uint8Array(n);if(a.length===0)throw new Error("File HTML \u0111ang tr\u1ED1ng.");const i=Aa(zi(a)),r=Ia(i);return{kind:"html",fileName:t.name,files:[{path:"index.html",contentType:"text/html; charset=utf-8",bytes:r}],htmlEntries:["index.html"],entryFile:"index.html",totalBytes:r.length,strippedWrapper:""}}async function Ba(t){if(await Yn(),!B.JSZip)throw new Error("Th\u01B0 vi\u1EC7n gi\u1EA3i n\xE9n JSZip ch\u01B0a s\u1EB5n s\xE0ng. Vui l\xF2ng t\u1EA3i l\u1EA1i trang.");let n;try{n=await B.JSZip.loadAsync(t)}catch{throw new Error("Kh\xF4ng th\u1EC3 \u0111\u1ECDc file ZIP. H\xE3y ki\u1EC3m tra file n\xE9n h\u1EE3p l\u1EC7.")}const a=[];n.forEach((T,M)=>{if(go(T,M.dir))return;const f=Gi(T);if(!f){a.push({invalidPath:T,zipObj:M});return}a.push({path:f,zipObj:M})});const i=a.find(T=>T.invalidPath);if(i)throw new Error(`\u0110\u01B0\u1EDDng d\u1EABn kh\xF4ng h\u1EE3p l\u1EC7 trong g\xF3i ZIP: "${i.invalidPath}".`);if(a.length===0)throw new Error("File ZIP kh\xF4ng ch\u1EE9a t\u1EC7p h\u1EE3p l\u1EC7 n\xE0o.");let r=a;const s=[];for(;r.length>0;){const T=new Set(r.map(f=>{const $=f.path.indexOf("/");return $>0?f.path.slice(0,$):""}));if(T.size!==1)break;const M=Array.from(T)[0];if(!M||!r.every(f=>f.path.startsWith(`${M}/`)))break;s.push(M),r=r.map(f=>({...f,path:f.path.slice(M.length+1)}))}const c=s.join("/"),u=new Map;for(const T of r)T.path&&u.set(T.path,T);if(r=Array.from(u.values()),r.length===0)throw new Error("File ZIP kh\xF4ng ch\u1EE9a t\u1EC7p h\u1EE3p l\u1EC7 n\xE0o.");if(r.length>wi)throw new Error(`G\xF3i ZIP c\xF3 ${r.length} t\u1EC7p, v\u01B0\u1EE3t qu\xE1 gi\u1EDBi h\u1EA1n t\u1ED1i \u0111a ${wi} t\u1EC7p.`);for(const T of r){const M=xe(T.path);if(Jr.has(M))throw new Error(`Lo\u1EA1i file kh\xF4ng \u0111\u01B0\u1EE3c ph\xE9p trong g\xF3i \u1EE9ng d\u1EE5ng: "${T.path}".`)}const l=r.map(T=>T.path).filter(T=>/\.(html?)$/i.test(T));if(l.length===0)throw new Error("G\xF3i ZIP c\u1EA7n c\xF3 \xEDt nh\u1EA5t 1 file .html ho\u1EB7c .htm l\xE0m trang m\u1EDF \u0111\u1EA7u.");const m=yo(l),h=m[0]||"index.html",g=h.lastIndexOf("/"),y=g>0?h.slice(0,g):"";let b=0;const x=[];for(const T of r){const M=await T.zipObj.async("uint8array");if(M.length>ya)throw new Error(`T\u1EC7p "${T.path}" (${Be(M.length)}) v\u01B0\u1EE3t qu\xE1 gi\u1EDBi h\u1EA1n 10 MB/file.`);if(b+=M.length,b>zr)throw new Error("T\u1ED5ng dung l\u01B0\u1EE3ng gi\u1EA3i n\xE9n c\u1EE7a g\xF3i ZIP v\u01B0\u1EE3t qu\xE1 gi\u1EDBi h\u1EA1n 25 MB.");x.push({path:T.path,contentType:Vi(T.path),bytes:M})}const w=new Set(x.map(T=>T.path)),N=new Map(x.map(T=>[T.path.toLowerCase(),T.path]));let j=0;const A=x.map(T=>{const M=xe(T.path);let f=T.bytes;if(M===".html"||M===".htm"||M===".css"||M===".js"||M===".mjs")try{const $=zi(T.bytes),I=vo($,T.path,w,N,y);f=Ia(I)}catch{f=T.bytes}return j+=f.length,{path:T.path,contentType:T.contentType,bytes:f}});return{kind:"zip",fileName:t.name,files:A,htmlEntries:m,entryFile:h,totalBytes:j,strippedWrapper:c}}async function La(t,n,a){const i=n.map(l=>({path:l.path,contentType:l.contentType||Vi(l.path),base64:fo(l.bytes)})),r=[];let s=[],c=128;for(const l of i){const m=l.path.length+l.contentType.length+l.base64.length+64;(s.length>=Kr||s.length>0&&c+m>Wr)&&(r.push(s),s=[],c=128),s.push(l),c+=m}s.length>0&&r.push(s);let u=0;for(let l=0;l<r.length;l+=1){const m=r[l];typeof a=="function"&&a(l+1,r.length,u,i.length);const h=await fetch("/api/html-apps/upload-batch",{method:"POST",headers:$e({"Content-Type":"application/json"}),body:JSON.stringify({appKey:t,reset:l===0,files:m})}),g=await h.json().catch(()=>({}));if(!h.ok||!g.ok)throw new Error(g.error||`Kh\xF4ng th\u1EC3 t\u1EA3i g\xF3i \u1EE9ng d\u1EE5ng l\xEAn (HTTP ${h.status}).`);u+=m.length,typeof a=="function"&&a(l+1,r.length,u,i.length)}}async function xo(t){const a=xe(t?.name)===".zip"?await Ba(t):await Ma(t),i=`app-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`,r=a.entryFile||"index.html",s=r.split("/").filter(Boolean).map(c=>encodeURIComponent(c)).join("/")||"index.html";try{await La(i,a.files)}catch(c){throw Nt({appKey:i}).catch(()=>{}),c}return{appKey:i,url:`/html-apps/${i}/${s}`,entryFile:r,bundleFileCount:a.files.length,totalBytes:a.totalBytes,isHtmlApp:!0}}function Ki(t){const n=String(t?.appKey||"").trim();if(/^[a-zA-Z0-9_-]{4,100}$/.test(n))return n;const i=String(t?.fileUrl||"").trim().match(/^\/html-apps\/([a-zA-Z0-9_-]{4,100})(?:\/|$)/);return i?i[1]:""}async function Nt(t){const n=Ki(t);if(!n)return!0;const a=await fetch("/api/html-apps/delete",{method:"POST",headers:$e({"Content-Type":"application/json"}),body:JSON.stringify({appKey:n})}),i=await a.json().catch(()=>({}));if(!a.ok||!i.ok)throw new Error(i.error||`Kh\xF4ng th\u1EC3 x\xF3a t\u1EC7p \u1EE9ng d\u1EE5ng tr\xEAn m\xE1y ch\u1EE7 (HTTP ${a.status}).`);return!0}function ko(){return e.previewingAsStudent&&e.previewStudentCode?String(e.previewStudentCode).trim().toUpperCase():String(e.currentUser?.code||"GUEST").trim().toUpperCase()}function Wi(t,n){return`${ki}${String(t||"")}:${String(n||"GUEST")}`}function Ji(t,n){const a=Wi(t,n);if(Ce())return ea[a]?{...ea[a]}:{};try{const i=localStorage.getItem(a);if(!i)return{};const r=JSON.parse(i);if(!r||typeof r!="object"||Array.isArray(r))return{};const s={};return Object.keys(r).forEach(c=>{r[c]!==void 0&&r[c]!==null&&(s[String(c)]=String(r[c]))}),s}catch{return{}}}function wo(t,n,a){if(!a||typeof a!="object"||Array.isArray(a))return;const i={},r=Object.keys(a);let s=2;for(let u=0;u<r.length;u+=1){const l=String(r[u]),m=String(a[r[u]]??""),h=l.length+m.length+8;if(s+h>Si)break;i[l]=m,s+=h}const c=Wi(t,n);if(ea[c]=i,!Ce())try{const u=JSON.stringify(i);u.length<=Si&&localStorage.setItem(c,u)}catch{}}function So(t){if(!t)return;const n=`${ki}${String(t)}:`;try{const a=[];for(let i=0;i<localStorage.length;i+=1){const r=localStorage.key(i);r&&r.startsWith(n)&&a.push(r)}a.forEach(i=>localStorage.removeItem(i))}catch{}}function bc(t){if(!t)return"";if(t.error)return`
        <div class="mat-html-bundle-card is-error text-xs font-semibold leading-relaxed">
          \u26A0 ${d(t.error)}
        </div>
      `;const n=(t.files||[]).length,a=t.htmlEntries||["index.html"],i=a.length>1?`
          <div class="mt-2 pt-2 border-t border-slate-200/70">
            <label for="mat-html-entry-select" class="block text-xs font-bold text-ink-navy mb-1">Trang m\u1EDF \u0111\u1EA7u (Entry HTML)</label>
            <select id="mat-html-entry-select" class="w-full px-3 py-1.5 min-h-[36px] rounded-lg border border-slate-200 text-xs font-semibold bg-white">
              ${a.map(r=>`<option value="${d(r)}" ${r===t.entryFile?"selected":""}>${d(r)}</option>`).join("")}
            </select>
          </div>
        `:`
          <div class="text-xs text-ink-muted mt-1.5 flex items-center gap-1.5 flex-wrap">
            <span>Trang m\u1EDF \u0111\u1EA7u:</span>
            <code class="px-1.5 py-0.5 rounded bg-white/80 border border-slate-200 font-mono text-xs font-bold text-ink-navy">${d(t.entryFile||"index.html")}</code>
          </div>
        `;return`
      <div class="mat-html-bundle-card space-y-1">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <span class="html-app-badge px-2 py-0.5 rounded text-xs font-extrabold">S\u1EB5n s\xE0ng \u0111\xF3ng g\xF3i HTML</span>
          <span class="text-xs font-bold text-ink-navy tabular-nums">${n} file \xB7 ${d(Be(t.totalBytes))}</span>
        </div>
        ${t.strippedWrapper?`<div class="text-xs text-ink-muted">\u0110\xE3 t\u1EF1 \u0111\u1ED9ng g\u1EE1 th\u01B0 m\u1EE5c b\u1ECDc ngo\xE0i <code>${d(t.strippedWrapper)}/</code></div>`:""}
        ${i}
      </div>
    `}async function Xi(){const t=e.sessionToken;if(Vt(),t)try{await fetch("/api/logout",{method:"POST",headers:{Authorization:`Bearer ${t}`}})}catch{}S(),H("\u0110\xE3 \u0111\u0103ng xu\u1EA5t kh\u1ECFi l\u1EDBp h\u1ECDc.","info")}function Zi(t){return(t||[]).reduce((n,a)=>n+100+Math.round(Number(a.score||0)*10),0)}function $o(t){return t>=1500?"Th\u1EE7 khoa":t>=700?"\xC1 qu\xE2n":t>=250?"Chi\u1EBFn binh":"T\xE2n binh"}function Ie(){const t=e.data?.students||[];return e.currentUser?.role==="student"?t.find(a=>String(a.code||"").toUpperCase()===String(e.currentUser.code||"").toUpperCase())||{code:e.currentUser.code,name:e.currentUser.name,className:e.currentUser.className||"",enrolledCourses:e.data?.courses?.length||0}:t[0]||{code:e.currentUser?.code||"",name:e.currentUser?.name||"H\u1ECDc sinh",className:e.currentUser?.className||"",enrolledCourses:e.data?.courses?.length||0}}function Qi(t){const a=(e.data?.students||[]).find(h=>String(h.code||"").toUpperCase()===String(t||"").toUpperCase())||Ie(),i=(e.data?.submissions||[]).filter(h=>String(h.studentCode||"").toUpperCase()===String(a.code||"").toUpperCase()),r=i.length,s=i.filter(h=>!h.scoreHidden&&h.score!==null&&h.score!==void 0&&Number.isFinite(Number(h.score))),c=s.length>0?s.reduce((h,g)=>h+Number(g.score||0),0)/s.length:0,u=s.length>0?c.toFixed(1).replace(".",","):r>0?"\u2014":"0,0",l=Zi(s),m=s.reduce((h,g)=>h+Number(g.correctCount||0),0);return{student:a,courseCount:a.enrolledCourses||e.data?.courses?.length||0,examCount:r,avgNum:c,avgDisplay:u,xp:l,rankTier:$o(l),totalCorrect:m,submissions:i}}function vc(t){const n=e.data?.classLeaderboard;if(Array.isArray(n)&&n.length>0&&!e.previewingAsStudent)return n.map((l,m)=>({rank:l.rank||m+1,code:l.code,displayName:l.displayName||l.name||l.code,className:l.className||"",examCount:Number(l.examCount||0),avgScore:Number(l.avgScore||0),xp:Number(l.xp||0),isCurrent:!!l.isCurrentUser||String(l.code||"").toUpperCase()===String(t||"").toUpperCase()}));const a=e.data?.students||[],i=e.data?.submissions||[],r=a.map(l=>{const m=i.filter(b=>String(b.studentCode||"").toUpperCase()===String(l.code||"").toUpperCase()),h=m.length,g=h>0?m.reduce((b,x)=>b+Number(x.score||0),0)/h:0,y=Zi(m);return{code:l.code,displayName:l.name||l.code,className:l.className||"",examCount:h,avgScore:Number(g.toFixed(1)),xp:y}});r.sort((l,m)=>m.xp-l.xp||m.avgScore-l.avgScore||String(l.code).localeCompare(String(m.code)));const s=r.map((l,m)=>({...l,rank:m+1,isCurrent:String(l.code||"").toUpperCase()===String(t||"").toUpperCase()})),c=s.slice(0,8);if(!c.some(l=>l.isCurrent)){const l=s.find(m=>m.isCurrent);l&&c.push(l)}return c}function Pe(){const t=Array.isArray(e.data?.classInfo?.classes)?e.data.classInfo.classes:[],n=Array.isArray(e.data?.classes)?e.data.classes:[],a=(e.data?.students||[]).map(s=>String(s.className||"").trim()).filter(Boolean),i=new Set,r=[];for(const s of[...t,...n,...a]){const c=String(s||"").trim(),u=c.toUpperCase();c&&!i.has(u)&&(i.add(u),r.push(c))}return r}function yc(){return Pe()[0]||""}function Ye(t){const n=String(t||"").trim();return!n||n.toUpperCase()==="ALL"||n.toLowerCase()==="t\u1EA5t c\u1EA3 l\u1EDBp"?"T\u1EA5t c\u1EA3 l\u1EDBp":/^lớp\s+/i.test(n)?n:`L\u1EDBp ${n}`}function xc(){const t=Pe();return e.teacherSelectedClass==="ALL"?"ALL":e.teacherSelectedClass&&t.includes(e.teacherSelectedClass)?e.teacherSelectedClass:t[0]||"ALL"}function kc(t){const n=String(t||"").replace(/[^a-zA-Z0-9]/g,"").toUpperCase(),a=n?`HS${n}-`:"HS-";let i=0;for(const r of e.data?.students||[]){const s=String(r.code||"").toUpperCase();if(s.startsWith(a)){const c=parseInt(s.slice(a.length),10);!Number.isNaN(c)&&c>i&&(i=c)}}return`${a}${String(i+1).padStart(3,"0")}`}function mt(t){const n=String(t||"HS").trim().split(/\s+/).filter(Boolean);return n.length>=2?(n[0][0]+n[n.length-1][0]).toUpperCase():String(n[0]||"H").slice(0,2).toUpperCase()}const Yi="ms_mai_exam_reminders_read_v1:";function es(){const t=String(e.currentUser?.code||"GUEST").trim().toUpperCase();if(Ce())return ta[t]?new Set(ta[t]):new Set;try{const n=localStorage.getItem(`${Yi}${t}`);if(!n)return new Set;const a=JSON.parse(n);return Array.isArray(a)?new Set(a.map(i=>String(i))):new Set}catch{return new Set}}function ts(t){if(!t)return;const n=String(e.currentUser?.code||"GUEST").trim().toUpperCase(),a=es();a.add(String(t));const i=Array.from(a).slice(-200);if(ta[n]=i,!Ce())try{localStorage.setItem(`${Yi}${n}`,JSON.stringify(i))}catch{}}function Na(t,n="start"){const a=String(t||"").trim();if(!a)return null;const i=a.match(/^(\d{4})-(\d{2})-(\d{2})[T ](\d{1,2}):(\d{2})(?::(\d{2}))?$/);if(i){const u=Number(i[1]),l=Number(i[2])-1,m=Number(i[3]),h=Number(i[4]),g=Number(i[5]),y=i[6]!==void 0?Number(i[6]):n==="end"?59:0,b=Date.UTC(u,l,m,h,g,y)-7*3600*1e3;return Number.isFinite(b)?b:null}const r=a.match(/^(\d{4})-(\d{2})-(\d{2})$/);if(r){const u=Number(r[1]),l=Number(r[2])-1,m=Number(r[3]),h=n==="end"?23:0,g=n==="end"?59:0,y=n==="end"?59:0,b=Date.UTC(u,l,m,h,g,y)-7*3600*1e3;return Number.isFinite(b)?b:null}const s=a.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})(?:[^\d]+(\d{1,2}):(\d{2}))?/);if(s){const u=Number(s[1]),l=Number(s[2])-1,m=Number(s[3]),h=s[4]!==void 0?Number(s[4]):n==="end"?23:0,g=s[5]!==void 0?Number(s[5]):n==="end"?59:0,y=n==="end"?59:0,b=Date.UTC(m,l,u,h,g,y)-7*3600*1e3;return Number.isFinite(b)?b:null}const c=Date.parse(a);return Number.isFinite(c)?c:null}function Da(t){const n=String(t||"").trim();if(!n)return"";const a=n.match(/^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2}))?/);if(a){const i=a[4]&&a[5]?` ${a[4]}:${a[5]}`:"";return`${a[3]}/${a[2]}/${a[1]}${i}`}return n}function ns(t){if(!t)return"T\u1EA5t c\u1EA3 l\u1EDBp";if(String(t.accessMode||"").trim().toLowerCase()==="students"){const a=Array.isArray(t.allowedStudentCodes)?t.allowedStudentCodes.filter(Boolean):[];return a.length>0?`${a.length} h\u1ECDc sinh ch\u1EC9 \u0111\u1ECBnh`:"H\u1ECDc sinh ch\u1EC9 \u0111\u1ECBnh"}if(Array.isArray(t.targetClasses)&&t.targetClasses.length>0){const a=t.targetClasses.map(i=>String(i||"").trim().replace(/^lớp\s+/i,"")).filter(Boolean);if(a.length>0)return`L\u1EDBp ${a.join(", ")}`}return Ye(t.targetClass)}function Co(t){const n=Da(t?.openAt),a=Da(t?.closeAt);return n&&a?`${n} \u2013 ${a}`:n?`M\u1EDF t\u1EEB ${n}`:a?`H\u1EA1n ${a}`:"Kh\xF4ng th\u1EDDi h\u1EA1n"}function as(t,n=Date.now()){if((String(t?.status||"published").trim().toLowerCase()||"published")==="closed"||t?.isClosed===!0)return!0;const i=Na(t?.closeAt,"end");return i!==null&&n>i}function Eo(t,n=Date.now()){const a=String(t?.revealScoreMode||"immediate").trim().toLowerCase();return a==="never"?!1:a==="after_close"?as(t,n):!0}function To(t,n=Date.now()){if(!Eo(t,n))return!1;const a=String(t?.revealAnswersMode||"").trim().toLowerCase();return a==="never"?!1:a==="after_close"?as(t,n):a==="immediate"?!0:!!t?.revealAnswers}function ja(t,n=[]){const a=Date.now(),i=String(t?.status||"published").trim().toLowerCase()||"published",r=Na(t?.openAt,"start"),s=Na(t?.closeAt,"end"),c=r!==null&&a<r,u=s!==null&&a>s,l=i==="draft",m=i==="closed"||t?.isClosed===!0||u,h=!!(t?.hasPassword||String(t?.password||"").trim()),g=Math.max(0,Number.parseInt(String(t?.maxAttempts??0),10)||0),y=Array.isArray(n)?n.filter(j=>j&&j.examId===t?.id).length:0,b=g>0&&y>=g,x=e.currentUser?.role==="teacher"&&!e.previewingAsStudent,w=x||!l&&!m&&!c&&!b;let N="";return l?N="\u0110\u1EC1 thi \u0111ang \u1EDF tr\u1EA1ng th\xE1i b\u1EA3n nh\xE1p, ch\u01B0a m\u1EDF cho h\u1ECDc sinh.":c?N=`\u0110\u1EC1 thi ch\u01B0a \u0111\u1EBFn gi\u1EDD m\u1EDF (m\u1EDF t\u1EEB ${Da(t?.openAt)}).`:m?N="\u0110\u1EC1 thi \u0111\xE3 \u0111\xF3ng ho\u1EB7c \u0111\xE3 h\u1EBFt th\u1EDDi gian m\u1EDF.":b&&(N=`Em \u0111\xE3 d\xF9ng h\u1EBFt s\u1ED1 l\u01B0\u1EE3t l\xE0m b\xE0i cho ph\xE9p (${y}/${g} l\u01B0\u1EE3t).`),{status:i,isDraft:l,notOpenedYet:c,isClosed:m,hasPassword:h,maxAttempts:g,usedAttempts:y,outOfAttempts:b,isTeacherPreview:x,canEnter:w,blockReason:N}}function Qt(t,n){const a=Array.isArray(t?.statements)?t.statements:[],i=a.length;if(!n||typeof n!="object"||i===0)return{answered:0,total:i,complete:!1,partial:!1};let r=0;return a.forEach((s,c)=>{const u=String(s?.key||String.fromCharCode(97+c)).toLowerCase(),l=String(n[u]??n[u.toUpperCase()]??"").trim().toUpperCase();(l==="TRUE"||l==="FALSE")&&(r+=1)}),{answered:r,total:i,complete:i>0&&r===i,partial:r>0&&r<i}}function Io(t,n){return String(t?.type||"mcq").toLowerCase()==="tf_group"?Qt(t,n).complete:String(n??"").trim()!==""}function is(t){const n=Array.isArray(t?.statements)?t.statements:[],a=[t?.question||"",...n.map(r=>r?.text||"")].join(" ");return!/[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i.test(a)&&/[a-z]{3,}/i.test(a)?{trueLabel:"True",falseLabel:"False"}:{trueLabel:"\u0110\xFAng",falseLabel:"Sai"}}function ss(t,n="\u0110\xFAng",a="Sai"){const i=String(t||"").trim().toUpperCase();return i==="TRUE"||i==="\u0110\xDANG"||i==="T"||i==="\u0110"?n:i==="FALSE"||i==="SAI"||i==="F"||i==="S"?a:"Ch\u01B0a ch\u1ECDn"}function Yt(t){const n=t?.answers||{},a=(e.data?.exams||[]).find(r=>r.id===t?.examId),i=Array.isArray(a?.questions)?a.questions:null;return i?i.reduce((r,s,c)=>r+(Io(s,n[c])?1:0),0):Object.keys(n).filter(r=>{const s=n[r];return s&&typeof s=="object"?Object.keys(s).length>0:String(s??"").trim()!==""}).length}function pt(t){if(e.currentUser?.role==="teacher"&&!e.previewingAsStudent){e.screen="teacher",e.examLobbyId=null,e.examLobbyView="info",W(),S(),Le();return}sn=!0,e.screen="student",e.studentTab=t,e.examLobbyId=null,e.examLobbyView="info",e.courseJourneyCourseId=null,e.courseJourneyPreviewMode=!1,W(),S(),Le()}function Dt(t,n="info"){const a=(e.data?.exams||[]).find(r=>r.id===t);if(!a)return;const i=a.showLeaderboard===!1&&n==="leaderboard"?"info":n;e.screen="student",e.studentTab="exams",e.examLobbyId=t,e.examLobbyView=i,W(),S(),Le()}function Ao(t){sn=!0,e.screen="teacher",e.teacherTab="grades",e.teacherGradeExamFilter=t||"all",W(),S(),Le()}function rs(t={}){const n=!!(t&&t.compactExam);return`
      <button type="button" id="brand-home-btn" class="brand-lockup-btn ${n?"hidden sm:flex":"flex"} items-center gap-2 sm:gap-2.5 text-left cursor-pointer group min-w-0 shrink" aria-label="Ms. Mai Huynh English \u2014 Trang ch\u1EE7 c\u1ED5ng l\u1EDBp h\u1ECDc">
        <img src="/assets/logo-mai-160.webp" alt="Ms. Mai Huynh English" class="brand-logo-img ${n?"hidden sm:block ":""}group-hover:scale-105 shrink-0" />
        <span class="hidden sm:block leading-tight truncate">
          <span class="block text-sm font-extrabold text-ink-navy font-display tracking-tight truncate">Ms. Mai Huynh English</span>
          <span class="block text-xs font-bold text-ink-muted truncate">L\u1EDBp h\u1ECDc C\xF4 Mai Hu\u1EF3nh</span>
        </span>
      </button>
    `}function Mo(){return`
      <div class="hero-stamp-badge" aria-hidden="true">
        <svg viewBox="0 0 120 120" class="w-full h-full">
          <defs>
            <path id="stamp-circle-path" d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0" />
          </defs>
          <circle cx="60" cy="60" r="54" fill="var(--color-paper-2)" stroke="var(--color-accent)" stroke-width="2" />
          <text fill="var(--color-accent)" font-size="10.2" font-weight="800" letter-spacing="2.4">
            <textPath href="#stamp-circle-path" startOffset="0%">C\xD4 MAI ENGLISH \u2022 THPT 10-11-12 \u2022 </textPath>
          </text>
          <circle cx="60" cy="60" r="18" fill="var(--color-primary)" />
          <path d="M54 60l4 4 8-8" fill="none" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </div>
    `}function Bo(){return`
      <footer class="legal-site-footer" aria-label="Th\xF4ng tin cu\u1ED1i trang">
        <div class="legal-site-footer-inner">
          <span class="legal-site-footer-copy">\xA9 2026 L\u1EDBp Ti\u1EBFng Anh C\xF4 Mai Hu\u1EF3nh</span>
          <span class="legal-site-footer-sep hidden sm:inline" aria-hidden="true">\xB7</span>
          <div class="legal-site-footer-links">
            <button type="button" data-legal-doc="privacy" class="legal-footer-link cursor-pointer">Ch\xEDnh s\xE1ch b\u1EA3o m\u1EADt</button>
            <span aria-hidden="true">\xB7</span>
            <button type="button" data-legal-doc="terms" class="legal-footer-link cursor-pointer">\u0110i\u1EC1u kho\u1EA3n s\u1EED d\u1EE5ng</button>
          </div>
        </div>
      </footer>
    `}function Lo(){const t=new Date,n=t.getFullYear();let a=new Date(`${n}-06-26T07:30:00+07:00`);a.getTime()<=t.getTime()&&(a=new Date(`${n+1}-06-26T07:30:00+07:00`));let i=t.getMonth(),r=n,s=new Date(r,i,15,8,0,0);s.getTime()-t.getTime()<7*864e5&&(i+=1,i>11&&(i=0,r+=1),s=new Date(r,i,15,8,0,0));const c=new Date(t),u=(7-c.getDay())%7||7;return c.setDate(c.getDate()+u),c.setHours(23,59,59,0),[{id:"thpt",variant:"amber",badge:"M\u1EE5c ti\xEAu tr\u1ECDng t\xE2m",title:`K\u1EF3 thi THPT Qu\u1ED1c gia ${a.getFullYear()}`,targetMs:a.getTime()},{id:"midterm",variant:"coral",badge:"L\u1ECBch l\u1EDBp C\xF4 Mai",title:"Ki\u1EC3m tra Gi\u1EEFa k\u1EF3 Ti\u1EBFng Anh",targetMs:s.getTime()},{id:"weekly",variant:"cobalt",badge:"Ch\u1EB7ng tu\u1EA7n n\xE0y",title:"M\u1EE5c ti\xEAu Luy\u1EC7n \u0111\u1EC1 Tu\u1EA7n",targetMs:c.getTime()}]}function No(t){const n=Math.max(0,Math.floor((t-Date.now())/1e3)),a=Math.floor(n/86400),i=Math.floor(n%86400/3600),r=Math.floor(n%3600/60),s=n%60;return{days:String(a).padStart(2,"0"),hours:String(i).padStart(2,"0"),mins:String(r).padStart(2,"0"),secs:String(s).padStart(2,"0")}}function Do(){if(ha(),e.screen!=="student"||e.studentTab!=="home"||!document.querySelector("[data-cd-id]"))return;const t=Lo(),n=()=>{for(const a of t){const i=document.querySelector(`[data-cd-id="${a.id}"]`);if(!i)continue;const r=No(a.targetMs),s=i.querySelector('[data-cd-unit="days"]'),c=i.querySelector('[data-cd-unit="hours"]'),u=i.querySelector('[data-cd-unit="mins"]'),l=i.querySelector('[data-cd-unit="secs"]');s&&(s.textContent=r.days),c&&(c.textContent=r.hours),u&&(u.textContent=r.mins),l&&(l.textContent=r.secs)}};e.countdownTimerId=setInterval(n,1e3)}function wc(t){return`
      <div class="outside-theme-picker" role="group" aria-label="Ch\u1ECDn gam m\xE0u">
        ${[{id:"cobalt",label:"Xanh \u0110\u1EA1i D\u01B0\u01A1ng",dot:"#155E94"},{id:"emerald",label:"Ng\u1ECDc L\u1EE5c B\u1EA3o",dot:"#15803D"},{id:"crimson",label:"H\u1ED3ng Ng\u1ECDc",dot:"#B41625"}].map(a=>{const i=a.id===t;return`
              <button
                type="button"
                data-outside-theme="${a.id}"
                class="outside-theme-btn ${i?"is-active":""}"
                aria-pressed="${i?"true":"false"}"
                title="Ch\u1ECDn gam m\xE0u ${d(a.label)}"
              >
                <span class="outside-theme-dot" style="background:${a.dot};" aria-hidden="true"></span>
                <span class="outside-theme-label">${d(a.label)}</span>
              </button>
            `}).join("")}
      </div>
    `}function jo(){const t=e.heroBgMode==="gate"?"gate":e.heroBgMode==="campus"?"campus":"bus",n=Cr(t),a=t==="gate"?"C\u1ED5ng tr\u01B0\u1EDDng":t==="campus"?"S\xE2n tr\u01B0\u1EDDng":"Chuy\u1EBFn xe ti\u1EBFng Anh";return`
      <header class="welcome-floating-header">
        <div class="welcome-floating-pill">
          ${rs()}
          <span class="welcome-nav-divider" aria-hidden="true"></span>
          <div class="welcome-nav-actions">
            <a href="/" class="welcome-nav-settings-btn welcome-nav-home-btn" title="V\u1EC1 trang ch\u1EE7 Ms. Mai Huynh English" aria-label="V\u1EC1 trang ch\u1EE7">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4 shrink-0" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.8V20a1 1 0 0 0 1 1h4.5v-6h3v6H18a1 1 0 0 0 1-1V9.8"/></svg>
              <span>Trang ch\u1EE7</span>
            </a>
            <button type="button" data-open-settings="menu" class="welcome-nav-settings-btn cursor-pointer" title="C\xE0i \u0111\u1EB7t giao di\u1EC7n" aria-label="C\xE0i \u0111\u1EB7t">
              ${k.settings}
              <span>C\xE0i \u0111\u1EB7t</span>
            </button>
            <button type="button" id="btn-top-login" class="welcome-nav-login-btn inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer">
              ${k.login}
              <span>\u0110\u0103ng nh\u1EADp</span>
            </button>
          </div>
        </div>
      </header>

      <section class="hero-backdrop welcome-stage ${n}" aria-labelledby="welcome-heading">
        <div class="welcome-stage-inner max-w-6xl mx-auto px-4 sm:px-6">
          <div class="welcome-copy-zone">
            <div class="welcome-eyebrow-pill inline-flex items-center gap-2 max-w-full px-3.5 py-1.5 rounded-full text-xs font-extrabold">
              <span class="w-2 h-2 rounded-full bg-brand-red" aria-hidden="true"></span>
              <span>C\u1ED5ng h\u1ECDc t\u1EADp \xB7 C\xF4 Mai Hu\u1EF3nh</span>
            </div>
            <h1 id="welcome-heading" class="font-display hero-title">
              Ch\xE0o m\u1EEBng c\xE1c em<br />h\u1ECDc sinh \u0111\u1EBFn v\u1EDBi<br />l\u1EDBp h\u1ECDc c\u1EE7a <span class="hero-accent-word">c\xF4 Mai</span>
            </h1>
            <p class="hero-tagline">Tri th\u1EE9c l\xE0 ch\xECa kh\xF3a m\u1EDF ra t\u01B0\u01A1ng lai.</p>
            <div class="welcome-cta-row flex flex-wrap items-center gap-4 mt-4">
              <button type="button" id="btn-hero-start" class="btn-ink-pill min-h-[44px] text-sm md:text-base px-6 sm:px-7 py-3.5 inline-flex items-center justify-center gap-2.5 cursor-pointer">
                ${k.login}
                <span>\u0110\u0103ng nh\u1EADp v\xE0o l\u1EDBp h\u1ECDc</span>
              </button>
              <span class="welcome-cta-dash hidden sm:inline-block" aria-hidden="true"></span>
              <div class="welcome-cta-stamp hidden sm:block" aria-hidden="true">
                ${Mo("welcome",!0)}
              </div>
            </div>
          </div>
        </div>
        <button type="button" id="btn-toggle-welcome-bg" class="welcome-bg-pill" data-action="toggle-hero-bg" data-toggle-hero-bg="welcome" aria-label="\u0110\u1ED5i \u1EA3nh n\u1EC1n (hi\u1EC7n t\u1EA1i: ${a})">\u1EA2nh n\u1EC1n: ${a}</button>
        ${Bo()}
      </section>
    `}function Sc(){return`
      <svg viewBox="0 0 720 116" preserveAspectRatio="none" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path class="glogin-wave-1" d="M0 54C120 18 240 28 360 52C480 76 600 44 720 18V116H0V54Z" />
        <path class="glogin-wave-2" d="M0 78C136 48 282 54 434 78C562 98 648 82 720 56V116H0V78Z" />
        <path class="glogin-wave-3" d="M0 96C150 74 330 82 496 102C598 112 666 104 720 88V116H0V96Z" />
        <g transform="translate(24, 16)">
          <polygon points="10,74 152,66 286,86 144,98" fill="var(--glogin-book-cover)" opacity="0.92" />
          <path d="M18 68C64 56 108 58 148 70V16C108 4 64 2 18 14V68Z" fill="var(--glogin-book-page)" stroke="var(--glogin-book-line)" stroke-width="1.5" />
          <path d="M276 80C230 62 188 60 148 70V16C188 6 230 8 276 26V80Z" fill="var(--glogin-book-page)" stroke="var(--glogin-book-line)" stroke-width="1.5" opacity="0.96" />
          <line x1="148" y1="16" x2="148" y2="70" stroke="var(--glogin-book-line)" stroke-width="2" />
          <line x1="36" y1="26" x2="128" y2="26" stroke="var(--glogin-book-line)" stroke-width="2" stroke-linecap="round" opacity="0.85" />
          <line x1="36" y1="38" x2="124" y2="38" stroke="var(--glogin-book-line)" stroke-width="2" stroke-linecap="round" opacity="0.7" />
          <line x1="36" y1="50" x2="118" y2="50" stroke="var(--glogin-book-line)" stroke-width="2" stroke-linecap="round" opacity="0.7" />
          <line x1="168" y1="28" x2="254" y2="36" stroke="var(--glogin-book-line)" stroke-width="2" stroke-linecap="round" opacity="0.85" />
          <line x1="168" y1="40" x2="250" y2="48" stroke="var(--glogin-book-line)" stroke-width="2" stroke-linecap="round" opacity="0.7" />
          <line x1="168" y1="52" x2="242" y2="60" stroke="var(--glogin-book-line)" stroke-width="2" stroke-linecap="round" opacity="0.7" />
        </g>
      </svg>
    `}function Uo(){const t=e.socialFlow;if(t&&t.step==="not_enrolled"){const a=Array.isArray(t.codeChars)&&t.codeChars.length===10?t.codeChars:Array(10).fill(""),i=!!(t.error&&t.errorField==="code"),r=!!(t.error&&t.errorField==="name"),s=c=>`
        <input
          id="glogin-code-${c}"
          type="text"
          inputmode="text"
          maxlength="1"
          autocomplete="off"
          autocapitalize="characters"
          spellcheck="false"
          data-glogin-cell="${c}"
          class="glogin-code-cell${i?" is-error":""}"
          value="${d(a[c]||"")}"
          aria-label="K\xFD t\u1EF1 m\xE3 l\u1EDBp th\u1EE9 ${c+1}"
          ${t.loading?"disabled":""}
        />
      `;return`
        <img src="/assets/logo-mai-160.webp" alt="Ms. Mai Huynh English" class="glogin-logo is-compact" />
        <h1 class="glogin-title">Tham gia l\u1EDBp h\u1ECDc c\xF4 Mai</h1>
        <p class="glogin-sub">Nh\u1EADp m\xE3 l\u1EDBp v\xE0 h\u1ECD t\xEAn th\u1EADt \u0111\u1EC3 c\xF4 Mai nh\u1EADn ra v\xE0 duy\u1EC7t em v\xE0o l\u1EDBp.</p>

        <div class="glogin-account-chip">
          <div class="glogin-account-info">
            <span class="glogin-account-icon">${k.mail}</span>
            <span class="glogin-account-email" title="${d(t.email||"")}">${d(t.email||"")}</span>
          </div>
          <button type="button" id="btn-glogin-switch-email" class="glogin-switch-link cursor-pointer" ${t.loading||e.loginSubmitting?"disabled":""}>\u0110\u1ED5i email</button>
        </div>

        <div class="glogin-join-steps">
          <div class="glogin-step-block">
            <label for="glogin-code-0" class="glogin-step-head">
              <span class="glogin-step-num" aria-hidden="true">1</span>
              <span>M\xE3 tham gia l\u1EDBp c\xF4 Mai \u0111\xE3 g\u1EEDi</span>
            </label>
            <div class="glogin-code-grid" id="glogin-code-grid">
              ${[0,1,2,3].map(s).join("")}
              <span class="glogin-code-dash" aria-hidden="true">-</span>
              ${[4,5,6,7,8,9].map(s).join("")}
            </div>
          </div>

          <div class="glogin-step-block">
            <label for="glogin-student-name" class="glogin-step-head">
              <span class="glogin-step-num" aria-hidden="true">2</span>
              <span>H\u1ECD v\xE0 t\xEAn c\u1EE7a em</span>
            </label>
            <input
              id="glogin-student-name"
              type="text"
              autocomplete="name"
              maxlength="80"
              placeholder="VD: Nguy\u1EC5n Minh Anh"
              class="glogin-name-input${r?" is-error":""}"
              value="${d(t.studentFullName||"")}"
              ${t.loading?"disabled":""}
            />
            <p class="glogin-field-hint">\u0110i\u1EC1n \u0111\xFAng h\u1ECD t\xEAn th\u1EADt \u0111\u1EC3 c\xF4 Mai bi\u1EBFt em l\xE0 ai khi duy\u1EC7t v\xE0o l\u1EDBp.</p>
          </div>
        </div>

        ${t.error?`<div id="login-error-box" class="glogin-error-msg">${d(t.error)}</div>`:""}

        <button type="button" id="btn-glogin-submit-join" class="glogin-primary-btn cursor-pointer" ${t.loading?"disabled":""}>
          ${t.loading?"\u0110ang g\u1EEDi y\xEAu c\u1EA7u...":"G\u1EEDi y\xEAu c\u1EA7u v\xE0o l\u1EDBp"}
        </button>
      `}if(t&&t.step==="pending_approval"){const a=String(t.className||t.request?.className||"").trim(),i=String(t.email||t.request?.email||"").trim(),r=String(t.displayName||t.request?.name||i||"H\u1ECDc sinh").trim(),s=String(t.joinCode||t.request?.joinCode||a||"\u2014").trim();return`
        <div class="glogin-hourglass-circle" aria-hidden="true">
          ${k.hourglass}
        </div>
        <h1 class="glogin-title">\u0110\xE3 g\u1EEDi y\xEAu c\u1EA7u cho c\xF4 Mai</h1>
        <p class="glogin-sub">
          ${a?`Khi c\xF4 duy\u1EC7t, em s\u1EBD t\u1EF1 \u0111\u1ED9ng v\xE0o \u0111\u01B0\u1EE3c l\u1EDBp <strong class="glogin-email-highlight">${d(a)}</strong>.`:"Khi c\xF4 duy\u1EC7t, em s\u1EBD t\u1EF1 \u0111\u1ED9ng v\xE0o \u0111\u01B0\u1EE3c l\u1EDBp h\u1ECDc."}
        </p>

        <div class="glogin-summary-card">
          <div class="glogin-summary-hero">
            <div class="glogin-summary-avatar">${d(r.slice(0,1).toUpperCase()||"H")}</div>
            <div class="glogin-summary-hero-meta">
              <div class="glogin-summary-hero-name">${d(r)}</div>
              <div class="glogin-summary-hero-email">${d(i||"\u2014")}</div>
            </div>
            <span class="glogin-status-pill">Ch\u1EDD duy\u1EC7t</span>
          </div>
          <div class="glogin-summary-divider"></div>
          <div class="glogin-summary-row">
            <span class="glogin-summary-label">L\u1EDBp \u0111\u0103ng k\xFD</span>
            <span class="glogin-summary-val">${d(a?`L\u1EDBp ${a}`:"\u2014")}</span>
          </div>
          <div class="glogin-summary-row">
            <span class="glogin-summary-label">M\xE3 tham gia</span>
            <span class="glogin-summary-val tabular-nums">${d(s)}</span>
          </div>
        </div>

        ${t.error?`<div id="login-error-box" class="glogin-error-msg mb-3">${d(t.error)}</div>`:""}

        <button type="button" id="btn-glogin-check-status" class="glogin-primary-btn cursor-pointer" style="margin-top:0;" ${t.loading?"disabled":""}>
          <span>${t.loading?"\u0110ang ki\u1EC3m tra...":"Ki\u1EC3m tra c\xF4 \u0111\xE3 duy\u1EC7t ch\u01B0a"}</span>
        </button>

        <button type="button" id="btn-glogin-use-other" class="glogin-help-link cursor-pointer" ${t.loading||e.loginSubmitting?"disabled":""}>
          D\xF9ng email kh\xE1c
        </button>
      `}return`
      <img src="/assets/logo-mai-160.webp" alt="Ms. Mai Huynh English" class="glogin-logo" />
      <h1 class="glogin-title">\u0110\u0103ng nh\u1EADp l\u1EDBp h\u1ECDc</h1>
      <p class="glogin-sub">
        D\xF9ng t\xE0i kho\u1EA3n Google m\xE0 c\xF4 Mai \u0111\xE3 \u0111\u0103ng k\xFD cho&nbsp;em.
      </p>
      ${e.pendingExamDeepLink?`<div id="login-deeplink-notice" class="glogin-exam-notice">
           <span>\u{1F517} \u0110\u0103ng nh\u1EADp b\u1EB1ng Google \u0111\u1EC3 v\xE0o l\xE0m \u0111\u1EC1 thi \u0111\u01B0\u1EE3c chia s\u1EBB.</span>
         </div>`:""}

      <button type="button" id="btn-login-google" class="glogin-google-btn cursor-pointer" ${e.loginSubmitting?"disabled":""}>
        ${k.googleLogo}
        <span>${e.loginSubmitting?"\u0110ang k\u1EBFt n\u1ED1i Google...":"\u0110\u0103ng nh\u1EADp b\u1EB1ng Google"}</span>
      </button>

      ${e.loginError?`<div id="login-error-box" class="glogin-error-msg">${d(e.loginError)}</div>`:""}

      <div class="glogin-trust-row">
        <span class="glogin-trust-pill">${k.check}<span>Kh\xF4ng c\u1EA7n nh\u1EDB m\u1EADt kh\u1EA9u</span></span>
        <span class="glogin-trust-pill">${k.shield}<span>An to\xE0n h\u01A1n</span></span>
      </div>

      <button type="button" id="btn-register-help" data-open-login-help="1" class="glogin-help-link cursor-pointer">
        Ch\u01B0a v\xE0o \u0111\u01B0\u1EE3c? Xem h\u01B0\u1EDBng d\u1EABn
      </button>
    `}function Ho(){const t=re().colorMode==="dark",n=t?k.sun:k.moon,a=t?"Chuy\u1EC3n N\u1EC1n s\xE1ng":"Chuy\u1EC3n N\u1EC1n t\u1ED1i";return`
      <div class="glogin-page">
        <header class="glogin-topbar">
          <button type="button" id="btn-back-welcome" class="glogin-back-pill cursor-pointer" aria-label="Quay l\u1EA1i trang ch\xE0o c\u1ED5ng l\u1EDBp h\u1ECDc" title="Quay l\u1EA1i">
            ${k.backArrow}
            <span>Quay l\u1EA1i</span>
          </button>
          <div class="glogin-topbar-actions">
            <button type="button" data-open-settings="menu" class="glogin-settings-pill cursor-pointer" title="C\xE0i \u0111\u1EB7t giao di\u1EC7n" aria-label="C\xE0i \u0111\u1EB7t">
              ${k.settings}
              <span>C\xE0i \u0111\u1EB7t</span>
            </button>
            <button
              type="button"
              id="btn-login-theme-mode"
              data-toggle-color-mode="1"
              class="glogin-mode-btn cursor-pointer"
              title="${d(a)}"
              aria-label="${d(a)}"
            >
              ${n}
            </button>
          </div>
        </header>

        <main class="glogin-main">
          <div class="glogin-card" id="login-card-box">
            ${Uo()}
          </div>
        </main>
      </div>
    `}function _o(){return`
      <div class="tab-grading-loader-inner">
        <svg class="msmai-grading-loader" viewBox="0 0 120 100" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <circle class="gloader-dot gloader-dot-1" cx="36" cy="50" r="6.8" />
          <circle class="gloader-dot gloader-dot-2" cx="60" cy="50" r="6.0" />
          <circle class="gloader-dot gloader-dot-3" cx="84" cy="50" r="5.2" />
        </svg>
      </div>
    `}let Ua=null;function os(t){if(typeof document>"u"||!document.body)return;let n=document.getElementById("mobile-dock-persistent");if(!t||!Array.isArray(t.navItems)||t.navItems.length===0){document.body.classList.remove("has-mobile-dock"),n&&(n.hidden=!0);return}document.body.classList.add("has-mobile-dock"),n||(n=document.createElement("nav"),n.id="mobile-dock-persistent",n.className="mobile-bottom-dock",n.setAttribute("aria-label","Menu nhanh tr\xEAn \u0111i\u1EC7n tho\u1EA1i"),n.setAttribute("translate","no"),document.body.appendChild(n));const a=`${t.role}|${t.navAttr}|${t.navItems.map(i=>i.key).join(",")}`;n.dataset.dockSignature!==a?(n.dataset.dockSignature=a,n.innerHTML=t.navItems.map(i=>`
        <button type="button" ${t.navAttr}="${i.key}" title="${d(i.label)}" aria-label="${d(i.label)}" class="dock-item-btn ${t.activeKey===i.key?"active":""}">
          <span>${i.icon}</span>
          <span class="truncate max-w-full px-1">${d(i.shortLabel||i.label)}</span>
        </button>
      `).join("")):n.querySelectorAll(".dock-item-btn").forEach(r=>{const s=r.getAttribute(t.navAttr);r.classList.toggle("active",s===t.activeKey)}),n.hidden=!1}function Le(){typeof B.scrollTo=="function"&&(B.scrollY||0)>0&&B.scrollTo({top:0,behavior:"instant"})}function cs({role:t,navAttr:n,navItems:a,activeKey:i,topTitle:r,topBadge:s,userLabel:c,contentHtml:u}){const l=!!e.sidebarExpanded,m=l?"Thu g\u1ECDn menu":"M\u1EDF r\u1ED9ng menu";Ua={role:t,navAttr:n,navItems:a,activeKey:i};const h=e.currentUser?sa(e.currentUser):null,g=h?.avatarUrl||e.currentUser?.avatarUrl||"",y=mt(h?.name||e.currentUser?.name||e.currentUser?.code||c||"U"),b=g?`<img src="${d(g)}" alt="${d(c)}" class="topbar-avatar-img" />`:`<span class="topbar-avatar-initials" aria-hidden="true">${d(y)}</span>`;return`
      <div class="portal-layout">
        <aside class="side-rail ${l?"is-expanded":""}" aria-label="${t==="teacher"?"Menu qu\u1EA3n tr\u1ECB C\xF4 Mai":"Menu ch\xEDnh h\u1ECDc sinh"}">
          <div>
            <div class="rail-brand-row">
              <button type="button" id="brand-home-btn" class="rail-brand-btn" title="Ms. Mai Huynh English" aria-label="Ms. Mai Huynh English \u2014 Trang ch\u1EE7 c\u1ED5ng l\u1EDBp h\u1ECDc">
                <span class="rail-logo-tile">${k.logoBook}</span>
                <span class="rail-label text-left leading-tight">
                  <span class="block text-sm font-extrabold font-display">Ms. Mai Huynh</span>
                  <span class="block text-xs font-semibold" style="color: var(--color-rail-subtext);">English</span>
                </span>
              </button>
            </div>

            <nav class="rail-nav-list" aria-label="\u0110i\u1EC1u h\u01B0\u1EDBng ch\xEDnh">
              ${a.map(x=>`
                <button type="button" ${n}="${x.key}" title="${d(x.label)}" aria-label="${d(x.label)}" class="rail-nav-btn ${i===x.key?"active":""}">
                  <span class="shrink-0">${x.icon}</span>
                  <span class="rail-label">${d(x.label)}</span>
                  <span class="rail-tooltip">${d(x.label)}</span>
                </button>
              `).join("")}
            </nav>
          </div>

          <div class="rail-footer-actions">
            <button type="button" id="btn-toggle-sidebar" class="rail-foot-btn" title="${m}" aria-label="${m}">
              <span class="shrink-0">${k.panelToggle}</span>
              <span class="rail-label text-xs font-bold">${m}</span>
              <span class="rail-tooltip">${m}</span>
            </button>
          </div>
        </aside>

        <div class="portal-workspace">
          <header class="workspace-topbar">
            <div class="flex items-center gap-2 sm:gap-2.5 min-w-0 flex-1">
              <button type="button" id="mobile-brand-btn" class="md:hidden mobile-logo-tile cursor-pointer" aria-label="V\u1EC1 trang ch\xEDnh">
                ${k.logoBook}
              </button>
              <div class="text-sm sm:text-base font-extrabold text-ink-navy font-display truncate">
                ${d(r)}
              </div>
              ${s?`<span class="hidden sm:inline-flex meta-pill text-xs font-bold shrink-0">${d(s)}</span>`:""}
            </div>

            <div class="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <button type="button" data-open-settings="1" class="topbar-avatar-btn" title="C\xE0i \u0111\u1EB7t \xB7 ${d(c)}" aria-label="M\u1EDF C\xE0i \u0111\u1EB7t (${d(c)})">
                ${b}
              </button>
              <button type="button" data-toggle-color-mode="1" class="btn-quiet w-9 h-9 min-w-[36px] min-h-[36px] rounded-full inline-flex items-center justify-center cursor-pointer shrink-0" title="${re().colorMode==="dark"?"Chuy\u1EC3n N\u1EC1n s\xE1ng":"Chuy\u1EC3n N\u1EC1n t\u1ED1i"}" aria-label="\u0110\u1ED5i ch\u1EBF \u0111\u1ED9 n\u1EC1n s\xE1ng t\u1ED1i">
                ${re().colorMode==="dark"?k.sun:k.moon}
              </button>
            </div>
          </header>

          <main id="${t==="teacher"?"teacher-dashboard":"student-dashboard"}" class="workspace-body">
            ${u}
          </main>
        </div>
      </div>
    `}function Po(){const t=e.materialSearch.trim().toLowerCase(),n=e.materialFilter==="T\u1EA5t c\u1EA3"?"T\u1EA5t c\u1EA3":It(e.materialFilter);return(e.data?.materials||[]).filter(a=>{const i=It(a.category),r=n==="T\u1EA5t c\u1EA3"||(n==="\u1EE8ng d\u1EE5ng HTML"?i==="\u1EE8ng d\u1EE5ng HTML"||Tt(a):i===n),s=!t||String(a.title||"").toLowerCase().includes(t)||i.toLowerCase().includes(t);return r&&s})}function ls(){const t=(e.data?.materials||[]).length,n=Po();return n.length===0?`<div class="surface-panel p-8 text-center text-ink-muted text-sm md:col-span-2">${t===0?"C\xF4 Mai ch\u01B0a \u0111\u0103ng t\u1EA3i t\xE0i li\u1EC7u n\xE0o.":"Kh\xF4ng t\xECm th\u1EA5y t\xE0i li\u1EC7u ph\xF9 h\u1EE3p."}</div>`:n.map(a=>{if(Tt(a)){const c=Number(a.bundleFileCount||1);return`
            <div class="course-row-card p-4 sm:p-5 flex flex-col justify-between gap-4 min-w-0">
              <div class="flex items-start gap-3.5 min-w-0">
                <span class="html-app-badge px-3 py-1.5 rounded-xl text-xs font-extrabold tracking-wide shrink-0">
                  HTML APP
                </span>
                <div class="min-w-0 flex-1">
                  <h3 class="font-extrabold text-ink-navy text-base leading-snug font-display break-words">${d(a.title)}</h3>
                  <div class="text-xs text-ink-muted mt-2 flex flex-wrap items-center gap-1.5">
                    <span class="meta-pill font-semibold">${d(It(a.category||"\u1EE8ng d\u1EE5ng HTML"))}</span>
                    <span class="meta-pill">${d(Ye(a.targetClass))}</span>
                    ${c>1?`<span class="meta-pill tabular-nums">${c} file</span>`:""}
                    <span class="meta-pill tabular-nums">${d(a.fileSize||"\u1EE8ng d\u1EE5ng web")}</span>
                  </div>
                </div>
              </div>
              <div class="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2.5 sm:gap-3">
                <span class="text-xs text-ink-muted tabular-nums">C\u1EADp nh\u1EADt: ${d(a.uploadedAt)}</span>
                <button type="button" data-view-material="${d(a.id)}" class="btn-cobalt px-4 py-2 min-h-[38px] rounded-full text-xs font-bold inline-flex items-center justify-center gap-1.5 shrink-0 cursor-pointer">
                  <span>Ch\u1EA1y \u1EE9ng d\u1EE5ng \u25B6</span>
                </button>
              </div>
            </div>
          `}return xa(a)?`
            <div class="course-row-card p-4 sm:p-5 flex flex-col justify-between gap-4 min-w-0">
              <div class="flex items-start gap-3.5 min-w-0">
                <span class="mat-drive-badge px-2.5 py-1.5 rounded-xl text-xs font-extrabold tracking-wide shrink-0 inline-flex items-center gap-1.5">
                  ${k.googleDrive}
                  <span>DRIVE</span>
                </span>
                <div class="min-w-0 flex-1">
                  <h3 class="font-extrabold text-ink-navy text-base leading-snug font-display break-words">${d(a.title)}</h3>
                  <div class="text-xs text-ink-muted mt-2 flex flex-wrap items-center gap-1.5">
                    <span class="meta-pill font-semibold">${d(It(a.category||"T\xE0i li\u1EC7u"))}</span>
                    <span class="meta-pill">${d(Ye(a.targetClass))}</span>
                    <span class="meta-pill">Google Drive</span>
                  </div>
                </div>
              </div>
              <div class="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2.5 sm:gap-3">
                <span class="text-xs text-ink-muted tabular-nums">C\u1EADp nh\u1EADt: ${d(a.uploadedAt)}</span>
                <button type="button" data-view-material="${d(a.id)}" class="btn-cobalt px-4 py-2 min-h-[44px] rounded-full text-xs font-bold inline-flex items-center justify-center shrink-0 cursor-pointer">
                  M\u1EDF tr\xEAn Drive
                </button>
              </div>
            </div>
          `:`
          <div class="course-row-card p-4 sm:p-5 flex flex-col justify-between gap-4 min-w-0">
            <div class="flex items-start gap-3.5 min-w-0">
              <span class="px-3 py-1.5 rounded-xl text-xs font-extrabold tracking-wide shrink-0 ${a.fileType==="MP3"||a.fileType==="WAV"?"bg-amber-100 text-amber-900 border border-amber-200":a.fileType==="DOCX"||a.fileType==="DOC"?"mat-type-badge":"bg-rose-100 text-rose-900 border border-rose-200"}">
                ${d(a.fileType)}
              </span>
              <div class="min-w-0 flex-1">
                <h3 class="font-extrabold text-ink-navy text-base leading-snug font-display break-words">${d(a.title)}</h3>
                <div class="text-xs text-ink-muted mt-2 flex flex-wrap items-center gap-1.5">
                  <span class="meta-pill font-semibold">${d(It(a.category))}</span>
                  <span class="meta-pill">${d(Ye(a.targetClass))}</span>
                  <span class="meta-pill tabular-nums">${d(a.fileSize||"T\xE0i li\u1EC7u l\u1EDBp")}</span>
                </div>
              </div>
            </div>
            <div class="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2.5 sm:gap-3">
              <span class="text-xs text-ink-muted tabular-nums">C\u1EADp nh\u1EADt: ${d(a.uploadedAt)}</span>
              <button type="button" data-view-material="${d(a.id)}" class="btn-cobalt px-4 py-2 min-h-[44px] rounded-full text-xs font-bold inline-flex items-center justify-center shrink-0 cursor-pointer">
                Xem & T\u1EA3i v\u1EC1
              </button>
            </div>
          </div>
        `}).join("")}function ds(t,n=""){if(!t||t.length===0)return'<div class="py-10 px-4 text-center text-ink-muted text-sm rounded-2xl border border-slate-200 bg-slate-50/50">Ch\u01B0a c\xF3 t\xE0i li\u1EC7u n\xE0o \u0111\u01B0\u1EE3c \u0111\u0103ng. H\xE3y ch\u1ECDn m\u1ED9t c\xE1ch \u0111\u0103ng \u1EDF ph\xEDa tr\xEAn.</div>';const a=String(n||"").trim().toLowerCase(),i=a?t.filter(r=>String(r.title||"").toLowerCase().includes(a)):t;return i.length===0?`<div class="py-8 px-4 text-center text-ink-muted text-sm rounded-2xl border border-slate-200 bg-slate-50/50">Kh\xF4ng t\xECm th\u1EA5y t\xE0i li\u1EC7u n\xE0o kh\u1EDBp v\u1EDBi "${d(n.trim())}".</div>`:i.map(r=>{const s=Tt(r),c=xa(r),u=Number(r.bundleFileCount||1),l=r.entryFile||"index.html";return`
          <div class="p-3.5 sm:p-4 rounded-2xl border border-slate-200 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 min-w-0">
            <div class="min-w-0 flex-1">
              <div class="flex flex-wrap items-center gap-2 min-w-0">
                ${s?'<span class="html-app-badge px-2.5 py-0.5 rounded-md text-xs font-extrabold shrink-0">HTML APP</span>':c?`<span class="mat-drive-badge px-2.5 py-0.5 rounded-md text-xs font-extrabold shrink-0 inline-flex items-center gap-1">${k.googleDrive}<span>DRIVE</span></span>`:`<span class="mat-type-badge px-2.5 py-0.5 rounded-md text-xs font-bold shrink-0">${d(r.fileType||"FILE")}</span>`}
                <span class="font-bold text-sm text-ink-navy break-words min-w-0">${d(r.title)}</span>
              </div>
              <div class="text-xs text-ink-muted mt-1.5 flex flex-wrap items-center gap-2 tabular-nums">
                <span class="meta-pill">${d(r.category||"T\xE0i li\u1EC7u")}</span>
                <span class="meta-pill">${d(Ye(r.targetClass))}</span>
                ${s?`<span class="meta-pill">${d(l)}${u>1?` \xB7 ${u} file`:""}</span>`:""}
                ${r.fileSize?`<span class="meta-pill">${d(r.fileSize)}</span>`:""}
                <span>${d(r.uploadedAt)}</span>
              </div>
            </div>
            <div class="flex items-center gap-2 shrink-0 w-full sm:w-auto justify-end">
              <button type="button" data-view-material="${d(r.id)}" class="${s?"btn-cobalt px-4 py-2 min-h-[44px] rounded-xl text-xs font-bold":"btn-quiet px-4 py-2 min-h-[44px] rounded-xl text-xs font-semibold text-ink-navy"} inline-flex items-center justify-center cursor-pointer">${s?"Ch\u1EA1y th\u1EED":"Xem"}</button>
              <button type="button" data-del-material="${d(r.id)}" class="mat-delete-btn px-4 py-2 min-h-[44px] rounded-xl text-xs font-semibold inline-flex items-center justify-center cursor-pointer">X\xF3a</button>
            </div>
          </div>
        `}).join("")}function Fo(t){const n=["cover-crimson","cover-orange","cover-cobalt","cover-violet","cover-emerald"],a=["I","II","III","IV","V","VI","VII","VIII"],i=(t||[]).map(c=>fe(c)).filter(c=>e.currentUser?.role==="teacher"||c.status!=="draft");if(i.length===0)return'<div class="surface-panel p-8 text-center text-sm text-ink-muted">Ch\u01B0a c\xF3 kh\xF3a h\u1ECDc n\xE0o \u0111\u01B0\u1EE3c \u0111\u0103ng.</div>';const r=Ie(),s=e.currentUser?.role==="teacher"&&!e.previewingAsStudent?e.currentUser?.code||"COMAI":r?.code||"";return`
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        ${i.map((c,u)=>{const l=n[u%n.length],m=a[u]||String(u+1),h=Bt(c,null,s),g=h.overallPct;return`
              <article class="course-row-card overflow-hidden flex flex-col justify-between">
                <div>
                  <div class="course-cover-art ${l} gap-3">
                    <div class="min-w-0 flex-1">
                      <div class="flex flex-wrap items-center gap-1.5">
                        <span class="px-2.5 py-0.5 rounded-full bg-white/95 text-slate-900 text-xs font-extrabold tracking-wide">
                          ${d(Ye(c.targetClass))}
                        </span>
                        <span class="px-2.5 py-0.5 rounded-full bg-slate-900/35 text-white text-xs font-bold tabular-nums">
                          ${c.units.filter(y=>y&&y.visible!==!1).length} ch\u1EE7 \u0111\u1EC1 \xB7 ${h.totalItems} b\xE0i
                        </span>
                      </div>
                      <div class="text-xs font-bold text-white/90 uppercase tracking-wider mt-3">H\xE0nh tr\xECnh h\u1ECDc t\u1EADp</div>
                      <div class="text-base sm:text-lg font-extrabold text-white font-display leading-snug mt-0.5 line-clamp-2">
                        ${d(c.title)}
                      </div>
                    </div>
                    <span class="cover-numeral shrink-0" aria-hidden="true">${c.coverImage?`<img src="${d(c.coverImage)}" alt="${d(c.title)}" class="course-cover-logo-thumb" />`:m}</span>
                  </div>

                  <div class="p-4 sm:p-5">
                    <p class="text-xs sm:text-sm text-ink-muted leading-relaxed line-clamp-2">${d(c.subtitle)}</p>
                    <div class="mt-3 flex items-center justify-between text-xs text-ink-muted font-semibold">
                      <span>Gi\u1EA3ng vi\xEAn: <b class="text-ink-navy">${d(c.instructorName||"C\xF4 Mai Hu\u1EF3nh")}</b></span>
                      <span class="tabular-nums font-extrabold text-brand-red">${g}%</span>
                    </div>
                    <div class="mt-1.5 h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div class="h-full bg-brand-red rounded-full" style="width:${Math.min(100,Math.max(0,g))}%"></div>
                    </div>
                  </div>
                </div>

                <div class="px-4 sm:px-5 pb-4 sm:pb-5 pt-1 flex flex-wrap items-center justify-between gap-2">
                  <span class="text-xs font-semibold text-ink-muted tabular-nums">${h.doneItems}/${h.totalItems} \u0111\xE3 xong</span>
                  <button type="button" data-open-course="${d(c.id)}" class="btn-cobalt inline-flex items-center justify-center gap-1.5 px-4 py-2 min-h-[38px] rounded-full text-xs font-bold shrink-0 cursor-pointer">
                    <span>${g>0?"Ti\u1EBFp t\u1EE5c":"H\u1ECDc ngay"}</span>
                    ${k.play}
                  </button>
                </div>
              </article>
            `}).join("")}
      </div>
    `}function Oo(t){const n=(t||[]).filter(j=>j&&!j.scoreHidden&&j.score!==null&&j.score!==void 0&&Number.isFinite(Number(j.score)));if(n.length===0)return'<div class="p-6 text-center text-sm text-ink-muted">Ch\u01B0a c\xF3 d\u1EEF li\u1EC7u \u0111i\u1EC3m \u0111\u1EC3 v\u1EBD bi\u1EC3u \u0111\u1ED3 ti\u1EBFn b\u1ED9.</div>';const a=n.slice(-8),i=640,r=216,s=44,c=32,u=26,l=26,m=38,h=i-s-u,g=r-l-m,y=Math.max(10,h-c*2),b=a.map((j,A)=>{const T=Math.max(0,Math.min(10,Number(j.score||0))),M=a.length===1?s+h/2:s+c+A/(a.length-1)*y,f=l+(1-T/10)*g;return{x:M,y:f,score:T,label:`B\xE0i ${A+1}`,title:j.examTitle}}),x=b.map(j=>`${j.x.toFixed(1)},${j.y.toFixed(1)}`).join(" "),w=b.length>1?`M ${b[0].x.toFixed(1)},${(l+g).toFixed(1)} `+b.map(j=>`L ${j.x.toFixed(1)},${j.y.toFixed(1)}`).join(" ")+` L ${b[b.length-1].x.toFixed(1)},${(l+g).toFixed(1)} Z`:"",N=[0,5,8,10].map(j=>{const A=l+(1-j/10)*g;return`
          <line x1="${s}" y1="${A.toFixed(1)}" x2="${i-u}" y2="${A.toFixed(1)}" stroke="var(--color-rule)" stroke-dasharray="${j===8?"4 3":"0"}" stroke-width="1" />
          <text x="${s-8}" y="${(A+4).toFixed(1)}" text-anchor="end" font-size="12" font-weight="700" fill="var(--color-muted)">${j}</text>
        `}).join("");return`
      <svg viewBox="0 0 ${i} ${r}" class="w-full max-w-full h-48 sm:h-56 overflow-hidden" role="img" aria-label="Bi\u1EC3u \u0111\u1ED3 \u0111i\u1EC3m s\u1ED1 c\xE1c b\xE0i thi g\u1EA7n \u0111\xE2y">
        <defs>
          <linearGradient id="scoreAreaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" style="stop-color: var(--color-accent); stop-opacity: 0.24;" />
            <stop offset="100%" style="stop-color: var(--color-accent); stop-opacity: 0.02;" />
          </linearGradient>
        </defs>
        ${N}
        ${w?`<path d="${w}" fill="url(#scoreAreaGrad)" />`:""}
        ${b.length>1?`<polyline fill="none" stroke="var(--color-accent)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" points="${x}" />`:""}
        ${b.map(j=>`
          <g>
            <circle cx="${j.x.toFixed(1)}" cy="${j.y.toFixed(1)}" r="5.5" fill="var(--color-paper-2)" stroke="var(--color-accent)" stroke-width="3" />
            <text x="${j.x.toFixed(1)}" y="${(j.y-11).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--color-ink)">${j.score.toFixed(1).replace(".",",")}</text>
            <text x="${j.x.toFixed(1)}" y="${r-10}" text-anchor="middle" font-size="12" font-weight="600" fill="var(--color-muted)">${j.label}</text>
          </g>
        `).join("")}
      </svg>
    `}function us(t){const n=e.data?.examLeaderboards||{},a=Array.isArray(n[t.id])?[...n[t.id]]:[],i=a[0]||null,r=a[1]||null,s=a[2]||null,c='<svg viewBox="0 0 24 24" class="w-11 h-11 text-amber-500" fill="currentColor" aria-hidden="true"><path d="M5 3h14v4a5 5 0 0 1-4 4.9V15h3v2H6v-2h3v-3.1A5 5 0 0 1 5 7V3zm-2 2h2v3a3 3 0 0 1-2-2.8V5zm16 0h2v.2A3 3 0 0 1 19 8V5zM8 19h8v2H8v-2z"/></svg>',u='<svg viewBox="0 0 24 24" class="w-10 h-10" style="color: var(--trophy-silver-ink);" fill="currentColor" aria-hidden="true"><path d="M5 3h14v4a5 5 0 0 1-4 4.9V15h3v2H6v-2h3v-3.1A5 5 0 0 1 5 7V3zm-2 2h2v3a3 3 0 0 1-2-2.8V5zm16 0h2v.2A3 3 0 0 1 19 8V5zM8 19h8v2H8v-2z"/></svg>',l='<svg viewBox="0 0 24 24" class="w-9 h-9 text-orange-400" fill="currentColor" aria-hidden="true"><path d="M5 3h14v4a5 5 0 0 1-4 4.9V15h3v2H6v-2h3v-3.1A5 5 0 0 1 5 7V3zm-2 2h2v3a3 3 0 0 1-2-2.8V5zm16 0h2v.2A3 3 0 0 1 19 8V5zM8 19h8v2H8v-2z"/></svg>',m=(h,g)=>{const y=g===1?"h-36 sm:h-44":g===2?"h-28 sm:h-36":"h-24 sm:h-28",b=g===1?"bg-amber-500 text-white":g===2?"bg-slate-500 text-white":"bg-orange-500 text-white",x=g===1?c:g===2?u:l,w=g===1?"w-12 h-12 sm:w-14 sm:h-14 bg-amber-400 border-2 border-amber-500":g===2?"w-10 h-10 sm:w-12 sm:h-12 bg-slate-200 text-slate-800 border border-slate-300":"w-10 h-10 sm:w-11 sm:h-11 bg-orange-100 text-orange-900 border border-orange-200",N=g===1?' style="color:#451a03;"':"",j=h?`${Number(h.bestScore||0).toFixed(1).replace(".",",")} \u0111i\u1EC3m`:"\u2014";return`
        <div class="flex flex-col items-center text-center min-w-0">
          ${h?`
                <div class="relative mb-2">
                  ${g===1?`<span class="text-amber-500 flex justify-center -mb-1.5 transform -rotate-12">${k.crown}</span>`:""}
                  <div class="rounded-full flex items-center justify-center font-extrabold text-xs sm:text-sm ${w}"${N}>
                    ${d(mt(h.name))}
                  </div>
                </div>
                <div class="text-xs sm:text-sm font-extrabold text-ink-navy truncate max-w-full px-1">${d(h.name)}</div>
                <div class="text-xs font-bold text-emerald-700 tabular-nums mb-2 truncate max-w-full">${d(j)}</div>
              `:`
                <div class="text-xs text-ink-muted font-bold mb-2">\u2014</div>
              `}
          <div class="exam-podium-slot exam-podium-slot--${g} w-full ${y} relative flex items-center justify-center">
            <span class="absolute top-2 right-2 sm:top-2.5 sm:right-2.5 w-6 h-6 rounded-full flex items-center justify-center text-xs font-black tabular-nums ${b}">
              ${g}
            </span>
            ${x}
          </div>
        </div>
      `};return`
      <div class="surface-panel max-w-5xl mx-auto p-4 sm:p-6 mt-5 min-w-0">
        <div class="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100">
          <div class="flex flex-wrap items-center gap-2 sm:gap-2.5 min-w-0">
            <span class="text-amber-500">${k.trophy}</span>
            <h2 class="text-base sm:text-lg font-extrabold text-ink-navy font-display">B\u1EA3ng x\u1EBFp h\u1EA1ng</h2>
            <span class="meta-pill px-2.5 py-0.5 rounded-full text-brand-red text-xs font-bold tabular-nums">
              ${a.length} Th\xED sinh
            </span>
          </div>
          <span class="text-xs text-ink-muted font-medium">X\u1EBFp theo \u0111i\u1EC3m cao nh\u1EA5t</span>
        </div>

        ${a.length===0?'<div class="py-10 text-center text-sm text-ink-muted">Ch\u01B0a c\xF3 h\u1ECDc sinh n\xE0o n\u1ED9p b\xE0i cho \u0111\u1EC1 thi n\xE0y.</div>':`
              <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-center pt-5">
                <div class="lg:col-span-6 grid grid-cols-3 gap-2 sm:gap-3 items-end pt-4 min-w-0">
                  ${m(r,2)}
                  ${m(i,1)}
                  ${m(s,3)}
                </div>

                <div class="lg:col-span-6 rounded-2xl border border-slate-200 bg-slate-50/50 p-2.5 sm:p-3.5 space-y-2.5 max-h-[340px] overflow-y-auto min-w-0">
                  ${a.map(h=>{const g=h.rank===1,y=`${Number(h.bestScore||0).toFixed(1).replace(".",",")} \u0111i\u1EC3m`;return`
                        <div class="px-3 sm:px-3.5 py-2.5 rounded-xl border flex items-center justify-between gap-2.5 sm:gap-3 min-w-0 ${g?"bg-amber-50/90 border-amber-400":h.isCurrentUser?"accent-pill border-slate-300":"bg-white border-slate-200"}">
                          <div class="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1">
                            <span class="w-7 h-7 rounded-full flex items-center justify-center text-xs font-black shrink-0 tabular-nums ${g?"bg-amber-500 text-white":"bg-slate-100 text-slate-700"}">${h.rank}</span>
                            <span class="w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center text-xs font-extrabold shrink-0 ${g?"bg-amber-400":"bg-slate-200 text-slate-700"}"${g?' style="color:#451a03;"':""}>${d(mt(h.name))}</span>
                            <div class="min-w-0 flex-1">
                              <div class="text-xs sm:text-sm font-extrabold text-ink-navy truncate">
                                ${d(h.name)}
                                ${h.isCurrentUser?'<span class="ml-1 px-1.5 py-0.5 rounded-full bg-brand-red text-white text-xs font-bold">Em</span>':""}
                              </div>
                              <div class="text-xs text-emerald-700 font-bold tabular-nums truncate">
                                ${d(y)}
                              </div>
                            </div>
                          </div>
                          <span class="w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${g?"bg-amber-400":"bg-slate-200 text-slate-600"}"${g?' style="color:#451a03;"':""}>${g?k.crown:`<span class="text-xs font-black">${h.rank}</span>`}</span>
                        </div>
                      `}).join("")}
                </div>
              </div>
            `}
      </div>
    `}function qo(t,n){const a=Number((e.data?.examAttemptCounts||{})[t.id]??(e.data?.submissions||[]).filter(h=>h.examId===t.id).length),i=[...n.submissions].filter(h=>h.examId===t.id).reverse(),r=t.showLeaderboard!==!1,s=e.examLobbyView||"info",c=s==="leaderboard"&&!r?"info":s,u=ja(t,n.submissions),l='<svg viewBox="0 0 24 24" class="w-4 h-4 text-brand-red" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM18 18h3v3h-3zM18 14h3"/></svg>',m=[u.notOpenedYet?'<span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-50 text-amber-800">Ch\u01B0a m\u1EDF</span>':"",u.isClosed?'<span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-rose-50 text-rose-700">\u0110\xE3 \u0111\xF3ng</span>':"",u.hasPassword?'<span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-slate-100 text-slate-700">\u{1F512} C\xF3 m\u1EADt kh\u1EA9u</span>':"",u.maxAttempts>0?`<span class="meta-pill px-2.5 py-0.5 rounded-full text-xs font-bold text-brand-red tabular-nums">T\u1ED1i \u0111a ${u.maxAttempts} l\u01B0\u1EE3t (${u.usedAttempts}/${u.maxAttempts})</span>`:"",t.proctorMode==="fullscreen"?'<span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-50 text-amber-800">\u{1F6E1} Gi\xE1m s\xE1t to\xE0n m\xE0n h\xECnh</span>':""].filter(Boolean).join("");return`
      <div class="py-2">
        <div class="mb-4 flex flex-wrap items-center justify-between gap-2">
          <button type="button" id="btn-back-exam-list" class="btn-quiet px-3.5 py-2 min-h-[38px] rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer">
            ${k.backArrow}
            <span>${u.isTeacherPreview?"Quay l\u1EA1i Qu\u1EA3n l\xFD \u0111\u1EC1 thi":"Quay l\u1EA1i danh s\xE1ch \u0111\u1EC1"}</span>
          </button>
        </div>

        ${u.isTeacherPreview?`<div class="exam-notice-banner max-w-lg mx-auto mb-4 text-xs font-bold">
                 <span>\u{1F441}\uFE0F Ch\u1EBF \u0111\u1ED9 xem th\u1EED nh\u01B0 h\u1ECDc sinh \u2014 Gi\xE1o vi\xEAn c\xF3 th\u1EC3 ki\u1EC3m tra ph\xF2ng ch\u1EDD v\xE0 l\xE0m th\u1EED m\u1ECDi \u0111\u1EC1 thi.</span>
               </div>`:""}

        <div class="exam-lobby-card max-w-lg mx-auto p-5 sm:p-8">
          <h1 class="text-xl sm:text-2xl font-extrabold text-ink-navy font-display text-center leading-snug break-words">
            ${d(t.title)}
          </h1>
          <div class="mt-2.5 flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-ink-navy">
            <span>M\xE3 \u0111\u1EC1 thi: <span class="tabular-nums">${d(t.id)}</span></span>
            ${l}
          </div>

          ${m?`<div class="mt-3 flex flex-wrap items-center justify-center gap-1.5">${m}</div>`:""}

          <div class="mt-6 space-y-3.5 text-sm">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="inline-flex items-center gap-2 text-ink-muted font-medium">
                ${k.clock}
                <span>Th\u1EDDi gian l\xE0m b\xE0i</span>
              </span>
              <span class="font-extrabold text-ink-navy tabular-nums">${Number(t.durationMinutes)>0?`${t.durationMinutes} ph\xFAt`:"Kh\xF4ng gi\u1EDBi h\u1EA1n"}</span>
            </div>

            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="inline-flex items-center gap-2 text-ink-muted font-medium">
                ${k.calendar}
                <span>\u0110\u1ED1i t\u01B0\u1EE3ng / Th\u1EDDi gian</span>
              </span>
              <span class="font-extrabold text-ink-navy text-right break-words min-w-0">${d(ns(t))} \xB7 ${d(Co(t))}</span>
            </div>

            <div class="flex items-center justify-between gap-3">
              <span class="inline-flex items-center gap-2 text-ink-muted font-medium">
                ${k.helpCircle}
                <span>S\u1ED1 l\u01B0\u1EE3ng c\xE2u h\u1ECFi</span>
              </span>
              <span class="font-extrabold text-ink-navy tabular-nums">${(t.questions||[]).length}</span>
            </div>

            <div class="flex items-center justify-between gap-3">
              <span class="inline-flex items-center gap-2 text-ink-muted font-medium">
                ${k.doc}
                <span>Lo\u1EA1i \u0111\u1EC1</span>
              </span>
              <span class="font-extrabold text-ink-navy">${t.mode==="pdf_sheet"?"PDF + Phi\u1EBFu t\xF4":"Tr\u1EAFc nghi\u1EC7m"}</span>
            </div>

            <div class="flex items-center justify-between gap-3">
              <span class="inline-flex items-center gap-2 text-ink-muted font-medium">
                ${k.users}
                <span>T\u1ED5ng l\u01B0\u1EE3t \u0111\xE3 l\xE0m c\u1EE7a \u0111\u1EC1</span>
              </span>
              <span class="font-extrabold text-ink-navy tabular-nums">${a} l\u01B0\u1EE3t</span>
            </div>
          </div>

          ${u.canEnter?"":`<div class="exam-notice-banner is-warn mt-5 text-xs font-bold">
                   <span>${d(u.blockReason)}</span>
                 </div>`}

          <button type="button" id="btn-begin-exam" data-exam-id="${d(t.id)}" class="btn-cobalt w-full mt-6 py-3 min-h-[42px] rounded-xl text-sm font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed" ${u.canEnter?"":'disabled aria-disabled="true"'}>
            <span>${u.canEnter?"B\u1EAFt \u0111\u1EA7u thi":"Ch\u01B0a th\u1EC3 v\xE0o l\xE0m b\xE0i"}</span>
            <span aria-hidden="true">${u.canEnter?"\u203A":""}</span>
          </button>
        </div>

        <div class="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 mt-5">
          <button type="button" data-lobby-view="history" class="w-full sm:w-auto px-5 py-2.5 min-h-[42px] rounded-xl border text-xs sm:text-sm font-bold inline-flex items-center justify-center cursor-pointer transition-colors ${c==="history"?"bg-slate-200/80 border-slate-300 text-ink-navy":"bg-white border-slate-200 text-ink-navy hover:border-slate-400"}">
            Xem l\u1ECBch s\u1EED l\xE0m b\xE0i
          </button>
          ${r?`<button type="button" data-lobby-view="leaderboard" class="w-full sm:w-auto px-5 py-2.5 min-h-[42px] rounded-xl border text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer transition-colors ${c==="leaderboard"?"accent-pill border-slate-300 text-brand-red":"bg-white border-slate-200 text-ink-navy hover:border-slate-400"}">
                  <span class="text-amber-500">${k.trophy}</span>
                  <span>B\u1EA3ng x\u1EBFp h\u1EA1ng</span>
                </button>`:""}
        </div>

        ${c==="history"?`
              <div class="surface-panel max-w-3xl mx-auto p-5 sm:p-6 mt-5">
                <div class="flex items-center justify-between gap-2 mb-3">
                  <h2 class="text-base font-extrabold text-ink-navy font-display">L\u1ECBch s\u1EED l\xE0m b\xE0i c\u1EE7a em</h2>
                  <span class="text-xs font-bold text-ink-muted tabular-nums">${i.length} l\u1EA7n l\xE0m</span>
                </div>
                ${i.length===0?'<div class="p-4 rounded-xl bg-slate-50 text-sm text-ink-muted">Em ch\u01B0a l\xE0m \u0111\u1EC1 thi n\xE0y l\u1EA7n n\xE0o.</div>':`
                      <div class="space-y-2.5">
                        ${i.map((h,g)=>{const y=!!(h.scoreHidden||h.score===null||h.score===void 0);return`
                              <div class="p-3.5 rounded-xl border border-slate-200 bg-white flex flex-wrap items-center justify-between gap-3">
                                <div>
                                  <div class="text-xs font-extrabold text-ink-navy">L\u1EA7n #${i.length-g}</div>
                                  <div class="text-xs text-ink-muted mt-0.5 tabular-nums">${y?`\u0110\xE3 n\u1ED9p ${h.total} c\xE2u`:`\u0110\xFAng ${h.correctCount}/${h.total} c\xE2u`} \xB7 ${d(h.submittedAt)}</div>
                                </div>
                                ${y?'<span class="px-3 py-1 rounded-full text-xs font-extrabold bg-amber-50 text-amber-800">Ch\u1EDD c\xF4ng b\u1ED1</span>':`<span class="px-3 py-1 rounded-full text-xs font-extrabold tabular-nums ${h.score>=8?"bg-emerald-50 text-emerald-700":h.score>=6.5?"bg-amber-50 text-amber-800":"bg-rose-50 text-rose-700"}">${Number(h.score).toFixed(1).replace(".",",")}/10</span>`}
                              </div>
                            `}).join("")}
                      </div>
                    `}
              </div>
            `:c==="leaderboard"&&r?us(t):""}
      </div>
    `}function Ha(t,n){return`
      <g>
        <circle cx="${t}" cy="${n}" r="86" fill="#fef08a" opacity="0.46" />
        <circle cx="${t}" cy="${n}" r="62" fill="#fde047" opacity="0.58" />
        <circle cx="${t}" cy="${n}" r="40" fill="#facc15" opacity="0.94" />
        <circle cx="${t}" cy="${n}" r="29" fill="#fde047" opacity="0.42" />
      </g>
    `}function Fe(t,n,a=1,i=.9){return`
      <g transform="translate(${t}, ${n}) scale(${a})" opacity="${i}">
        <rect x="-48" y="0" width="96" height="20" rx="10" fill="#ffffff" />
        <circle cx="-24" cy="2" r="16" fill="#ffffff" />
        <circle cx="0" cy="-6" r="22" fill="#ffffff" />
        <circle cx="25" cy="3" r="15" fill="#ffffff" />
      </g>
    `}function Oe(t,n,a=1,i="#4e9a5e"){const r=11*a,s=6*a,c=2*a,u=(2.3*a).toFixed(1);return`<path d="M${(t-r).toFixed(1)} ${(n+c).toFixed(1)} Q${(t-r*.5).toFixed(1)} ${(n-s).toFixed(1)} ${t.toFixed(1)} ${n.toFixed(1)} Q${(t+r*.5).toFixed(1)} ${(n-s).toFixed(1)} ${(t+r).toFixed(1)} ${(n+c).toFixed(1)}" stroke="${i}" stroke-width="${u}" stroke-linecap="round" stroke-linejoin="round" fill="none" />`}function _a({x:t,y:n,scale:a=1,body:i,stripe:r,board:s}){const c=[18,66,114,162],u=[18,51,84,117],l=[52,166];return`
      <g transform="translate(${t}, ${n}) scale(${a})">
        <rect x="46" y="0" width="114" height="18" rx="6" fill="${s}" />
        <text x="103" y="12.5" text-anchor="middle" font-family="Outfit, 'Be Vietnam Pro', sans-serif" font-size="11" font-weight="900" letter-spacing="1.2" fill="#ffffff">ENGLISH</text>
        <rect x="6" y="14" width="208" height="88" rx="14" fill="${i}" />
        <rect x="16" y="16" width="188" height="4" rx="2" fill="#ffffff" opacity="0.16" />
        <rect x="6" y="88" width="208" height="14" rx="7" fill="${s}" opacity="0.48" />
        <rect x="6" y="57" width="208" height="7" fill="${r}" />
        ${c.map(m=>`<rect x="${m}" y="25" width="38" height="25" rx="6" fill="#ffffff" opacity="0.96" />`).join("")}
        ${u.map(m=>`<rect x="${m}" y="68" width="27" height="20" rx="5" fill="#ffffff" opacity="0.94" />`).join("")}
        <rect x="152" y="67" width="28" height="33" rx="5" fill="${s}" opacity="0.32" />
        <rect x="155" y="69" width="22" height="27" rx="4" fill="#ffffff" opacity="0.94" />
        <line x1="166" y1="69" x2="166" y2="96" stroke="${i}" stroke-width="1.6" />
        <rect x="184" y="68" width="18" height="20" rx="4" fill="#ffffff" opacity="0.94" />
        <circle cx="207" cy="89" r="3.6" fill="${r}" />
        <rect x="196" y="96" width="22" height="5" rx="2.5" fill="${s}" />
        ${l.map(m=>`
          <circle cx="${m}" cy="100" r="17.5" fill="${s}" />
          <circle cx="${m}" cy="100" r="14.5" fill="#1e293b" />
          <circle cx="${m}" cy="100" r="10.2" fill="#334155" />
          <circle cx="${m}" cy="100" r="6.2" fill="#e2e8f0" />
          <circle cx="${m}" cy="100" r="2.4" fill="#475569" />
        `).join("")}
      </g>
    `}function Ro(t){const n=t==="crimson"||t==="cobalt"?t:"emerald";if(n==="crimson"){const u=Array.from({length:16},(h,g)=>{const y=g*Math.PI/8,b=Math.cos(y),x=Math.sin(y),w=(675+11*b).toFixed(1),N=(235+11*x).toFixed(1),j=(675+105*b).toFixed(1),A=(235+105*x).toFixed(1),T=(675+(105-1.5)*b).toFixed(1),M=(235+(105-1.5)*x).toFixed(1);return`
          <line x1="${w}" y1="${N}" x2="${j}" y2="${A}" stroke="#e58899" stroke-width="1.6" />
          <rect x="${(Number(T)-7).toFixed(1)}" y="${(Number(M)-4.8).toFixed(1)}" width="14" height="9.6" rx="4.8" fill="#ffffff" stroke="#d96b7e" stroke-width="1.8" />
        `}).join(""),l=[263,278,293,308],m=[487,497];return`
        <svg viewBox="0 0 800 380" preserveAspectRatio="xMidYMax meet" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <g data-scene-landmarks="crimson">
            ${Ha(515,120)}
            ${Fe(214,86,.92,.88)}
            ${Fe(594,74,.85,.86)}
            ${Fe(388,118,.68,.78)}
            ${Oe(338,76,.92,"#d96b7e")}
            ${Oe(368,94,.76,"#d96b7e")}
            ${Oe(438,70,.82,"#d96b7e")}

            <!-- Pale Pink London Skyline -->
            <path d="M-320 342V292h95v-24h42v24h56v-36h38v18h48v-28h54v22h42v-42l14-36 14 36v42h40v-30h34v12h36v-44c0-18 28-18 28 0v44h38v-20h44v-54l12-46 12 46v54h42v-28h36v18h46v-32h48v32h62v-18h56v-26h50v26h98v32h130v50H-320Z" fill="#f4c2cb" opacity="0.72" />

            <!-- Pink Road Strip & Dashed Lane Markings -->
            <rect x="-900" y="338" width="2600" height="4" fill="#e296a3" />
            <rect x="-900" y="342" width="2600" height="40" fill="#efafb9" />
            <line x1="-900" y1="362" x2="1700" y2="362" stroke="#fbe9ec" stroke-width="3.5" stroke-dasharray="22 18" stroke-linecap="round" />

            <!-- Big Ben Clock Tower (Left) -->
            <g>
              <line x1="118" y1="40" x2="118" y2="58" stroke="#d96b7e" stroke-width="3" stroke-linecap="round" />
              <polygon points="118,52 90,118 146,118" fill="#e58899" />
              <polygon points="118,74 103,118 133,118" fill="#d96b7e" opacity="0.35" />
              <rect x="86" y="106" width="8" height="14" rx="2" fill="#e58899" />
              <rect x="142" y="106" width="8" height="14" rx="2" fill="#e58899" />
              <rect x="82" y="118" width="72" height="4" rx="2" fill="#d96b7e" />
              <rect x="84" y="122" width="68" height="66" rx="3" fill="#f0a8b6" />
              <rect x="84" y="122" width="6" height="66" fill="#e58899" opacity="0.5" />
              <rect x="146" y="122" width="6" height="66" fill="#e58899" opacity="0.5" />
              <circle cx="118" cy="155" r="23" fill="#ffffff" stroke="#d96b7e" stroke-width="2.6" />
              <line x1="118" y1="136" x2="118" y2="140" stroke="#e58899" stroke-width="2" stroke-linecap="round" />
              <line x1="118" y1="170" x2="118" y2="174" stroke="#e58899" stroke-width="2" stroke-linecap="round" />
              <line x1="99" y1="155" x2="103" y2="155" stroke="#e58899" stroke-width="2" stroke-linecap="round" />
              <line x1="133" y1="155" x2="137" y2="155" stroke="#e58899" stroke-width="2" stroke-linecap="round" />
              <polyline points="110,147 118,155 129,151" stroke="#58151f" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" fill="none" />
              <circle cx="118" cy="155" r="2.6" fill="#58151f" />
              <rect x="82" y="186" width="72" height="5" rx="2" fill="#e58899" />
              <rect x="90" y="191" width="56" height="151" fill="#f0a8b6" />
              <line x1="102" y1="196" x2="102" y2="334" stroke="#e58899" stroke-width="2" opacity="0.65" />
              <line x1="113" y1="196" x2="113" y2="334" stroke="#e58899" stroke-width="2" opacity="0.65" />
              <line x1="123" y1="196" x2="123" y2="334" stroke="#e58899" stroke-width="2" opacity="0.65" />
              <line x1="134" y1="196" x2="134" y2="334" stroke="#e58899" stroke-width="2" opacity="0.65" />
              <rect x="88" y="236" width="60" height="4" rx="2" fill="#e58899" />
              <rect x="88" y="288" width="60" height="4" rx="2" fill="#e58899" />
            </g>

            <!-- London Eye Ferris Wheel (Right) -->
            <g>
              <line x1="675" y1="235" x2="622" y2="342" stroke="#d96b7e" stroke-width="7" stroke-linecap="round" />
              <line x1="675" y1="235" x2="728" y2="342" stroke="#d96b7e" stroke-width="7" stroke-linecap="round" />
              <line x1="637" y1="306" x2="713" y2="306" stroke="#d96b7e" stroke-width="4" stroke-linecap="round" />
              <circle cx="675" cy="235" r="105" stroke="#e58899" stroke-width="4.5" fill="none" />
              <circle cx="675" cy="235" r="91" stroke="#d96b7e" stroke-width="2.2" fill="none" opacity="0.88" />
              ${u}
              <circle cx="675" cy="235" r="12" fill="#d96b7e" />
              <circle cx="675" cy="235" r="5" fill="#ffffff" />
            </g>

            <!-- Red London Telephone Booth -->
            <g>
              <path d="M470 238c0-10 10-16 22-16s22 6 22 16v4h-44v-4Z" fill="#cc1f2f" />
              <rect x="472" y="238" width="40" height="6" rx="2" fill="#7a111b" />
              <rect x="484" y="239.5" width="16" height="3" rx="1.5" fill="#ffffff" opacity="0.9" />
              <rect x="470" y="244" width="44" height="94" rx="3" fill="#cc1f2f" />
              <rect x="477" y="250" width="30" height="72" rx="2" fill="#ffffff" opacity="0.96" />
              ${m.map(h=>`<line x1="${h}" y1="250" x2="${h}" y2="322" stroke="#cc1f2f" stroke-width="2.4" />`).join("")}
              ${l.map(h=>`<line x1="477" y1="${h}" x2="507" y2="${h}" stroke="#cc1f2f" stroke-width="2.2" />`).join("")}
              <rect x="468" y="334" width="48" height="8" rx="2" fill="#7a111b" />
            </g>

            <!-- Red Double-Decker Bus -->
            ${_a({x:218,y:228,scale:1,body:"#cc1f2f",stripe:"#f5c842",board:"#7a111b"})}
          </g>
        </svg>
      `}if(n==="cobalt"){const r=u=>{const l=u-32,m=64;return`
          <g>
            <line x1="${u}" y1="54" x2="${u}" y2="70" stroke="#5689c0" stroke-width="2.8" stroke-linecap="round" />
            <polygon points="${u},66 ${u-24},114 ${u+24},114" fill="#5689c0" />
            <rect x="${l-2}" y="92" width="10" height="22" fill="#76a5d8" />
            <polygon points="${l+3},78 ${l-3},92 ${l+9},92" fill="#5689c0" />
            <rect x="${l+m-8}" y="92" width="10" height="22" fill="#76a5d8" />
            <polygon points="${l+m-3},78 ${l+m-9},92 ${l+m+3},92" fill="#5689c0" />
            <rect x="${l}" y="114" width="${m}" height="170" fill="#89b3df" />
            <rect x="${l-3}" y="113" width="${m+6}" height="5" rx="2" fill="#5689c0" />
            <rect x="${l-3}" y="162" width="${m+6}" height="5" rx="2" fill="#5689c0" />
            <rect x="${l-3}" y="208" width="${m+6}" height="5" rx="2" fill="#5689c0" />
            <!-- Arched Windows -->
            <path d="M${u-18} 150v-14a7 7 0 0 1 14 0v14Z" fill="#5689c0" />
            <path d="M${u+4} 150v-14a7 7 0 0 1 14 0v14Z" fill="#5689c0" />
            <path d="M${u-18} 196v-16a7 7 0 0 1 14 0v16Z" fill="#5689c0" />
            <path d="M${u+4} 196v-16a7 7 0 0 1 14 0v16Z" fill="#5689c0" />
            <path d="M${u-15} 195v-14a4 4 0 0 1 8 0v14Z" fill="#e8f3fe" opacity="0.72" />
            <path d="M${u+7} 195v-14a4 4 0 0 1 8 0v14Z" fill="#e8f3fe" opacity="0.72" />
            <path d="M${u-16} 268v-28a16 16 0 0 1 32 0v28Z" fill="#467bb4" />
            <!-- Tower Pier -->
            <rect x="${l-8}" y="284" width="${m+16}" height="40" rx="4" fill="#467bb4" />
            <rect x="${l-11}" y="282" width="${m+22}" height="6" rx="3" fill="#5689c0" />
          </g>
        `},s=[[150,166],[124,196],[98,222],[72,240],[46,252]],c=[[650,166],[676,196],[702,222],[728,240],[754,252]];return`
        <svg viewBox="0 0 800 380" preserveAspectRatio="xMidYMax meet" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <g data-scene-landmarks="cobalt">
            ${Ha(400,120)}
            ${Fe(104,82,.88,.88)}
            ${Fe(694,86,.88,.88)}
            ${Fe(292,114,.65,.78)}
            ${Oe(322,72,.86,"#538cc6")}
            ${Oe(352,88,.72,"#538cc6")}
            ${Oe(466,76,.84,"#538cc6")}

            <!-- Pale Blue London City Skyline -->
            <path d="M-320 306V254h92v-20h48v20h54v-32h40v18h52v-24h48v24h58v-38l12-34 12 34v38h52v-22h44v-36c0-16 28-16 28 0v36h46v-26h54v-44l10-38 10 38v44h52v-22h48v22h60v-28h56v28h104v20h128v52H-320Z" fill="#c8e0f8" opacity="0.82" />

            <!-- Tower Bridge Upper Walkway -->
            <rect x="236" y="144" width="328" height="18" fill="#76a5d8" />
            <rect x="236" y="142" width="328" height="4" fill="#5689c0" />
            <rect x="236" y="160" width="328" height="4" fill="#5689c0" />
            ${Array.from({length:12},(u,l)=>`<rect x="${254+l*25}" y="148" width="12" height="9" rx="2" fill="#e8f3fe" opacity="0.85" />`).join("")}

            <!-- Suspension Cables & Vertical Hangers -->
            <path d="M174 134 Q112 222 24 260" stroke="#467bb4" stroke-width="4" fill="none" />
            <path d="M174 142 Q112 226 24 264" stroke="#76a5d8" stroke-width="1.8" fill="none" />
            <path d="M626 134 Q688 222 776 260" stroke="#467bb4" stroke-width="4" fill="none" />
            <path d="M626 142 Q688 226 776 264" stroke="#76a5d8" stroke-width="1.8" fill="none" />
            ${s.map(([u,l])=>`<line x1="${u}" y1="${l}" x2="${u}" y2="266" stroke="#5689c0" stroke-width="2" />`).join("")}
            ${c.map(([u,l])=>`<line x1="${u}" y1="${l}" x2="${u}" y2="266" stroke="#5689c0" stroke-width="2" />`).join("")}

            <!-- Main Horizontal Bridge Deck -->
            <rect x="-320" y="262" width="1440" height="5" fill="#76a5d8" />
            <rect x="-320" y="267" width="1440" height="18" fill="#467bb4" />
            <line x1="400" y1="267" x2="400" y2="285" stroke="#2f5f94" stroke-width="2.5" />

            <!-- Shore Abutment Towers -->
            <rect x="10" y="234" width="22" height="78" rx="2" fill="#76a5d8" />
            <polygon points="21,218 8,234 34,234" fill="#5689c0" />
            <rect x="768" y="234" width="22" height="78" rx="2" fill="#76a5d8" />
            <polygon points="779,218 766,234 792,234" fill="#5689c0" />

            <!-- Left & Right Gothic Bridge Towers -->
            ${r(206)}
            ${r(594)}

            <!-- Blue Double-Decker Bus Centered on Bridge Deck -->
            ${_a({x:312,y:178,scale:.8,body:"#1967b8",stripe:"#f3c644",board:"#104178"})}

            <!-- Blue Thames River Back Wave -->
            <path d="M-900 308 Q-720 296 -540 308 T-180 308 T180 308 T540 308 T900 308 T1260 308 T1700 308 V382 H-900 Z" fill="#b4d3f2" />

            <!-- Blue-and-White Steamboat (Bottom-Left) -->
            <g>
              <circle cx="94" cy="285" r="7" fill="#ffffff" opacity="0.9" />
              <circle cx="80" cy="274" r="9.5" fill="#ffffff" opacity="0.82" />
              <circle cx="62" cy="265" r="11.5" fill="#ffffff" opacity="0.72" />
              <rect x="96" y="294" width="10" height="17" rx="2" fill="#1967b8" />
              <rect x="96" y="299" width="10" height="4" fill="#f3c644" />
              <rect x="76" y="309" width="50" height="16" rx="3" fill="#ffffff" />
              <rect x="73" y="307" width="56" height="4" rx="2" fill="#467bb4" />
              <rect x="82" y="313" width="9" height="7" rx="1.5" fill="#5689c0" />
              <rect x="96" y="313" width="9" height="7" rx="1.5" fill="#5689c0" />
              <rect x="110" y="313" width="9" height="7" rx="1.5" fill="#5689c0" />
              <polygon points="62,324 150,324 136,344 72,344" fill="#1967b8" />
              <polygon points="66,336 141,336 136,344 72,344" fill="#104178" />
              <circle cx="88" cy="331" r="2.4" fill="#ffffff" />
              <circle cx="104" cy="331" r="2.4" fill="#ffffff" />
              <circle cx="120" cy="331" r="2.4" fill="#ffffff" />
            </g>

            <!-- Blue Thames River Front Wave & White Crest Lines -->
            <path d="M-900 342 Q-720 332 -540 342 T-180 342 T180 342 T540 342 T900 342 T1260 342 T1700 342 V382 H-900 Z" fill="#9ec4ec" />
            <path d="M28 354 Q76 346 124 354 T220 354" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" opacity="0.82" fill="none" />
            <path d="M290 362 Q342 353 394 362 T498 362" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" opacity="0.82" fill="none" />
            <path d="M558 352 Q614 343 670 352 T774 352" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" opacity="0.82" fill="none" />
            <path d="M158 370 Q206 364 254 370" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity="0.7" fill="none" />
          </g>
        </svg>
      `}const a=[{cx:44,cy:348,petal:"#fde047",center:"#f97316"},{cx:88,cy:362,petal:"#ffffff",center:"#facc15"},{cx:204,cy:358,petal:"#fde047",center:"#f97316"},{cx:306,cy:368,petal:"#ffffff",center:"#facc15"},{cx:528,cy:362,petal:"#fde047",center:"#f97316"},{cx:616,cy:348,petal:"#ffffff",center:"#facc15"},{cx:688,cy:364,petal:"#fde047",center:"#f97316"},{cx:756,cy:352,petal:"#ffffff",center:"#facc15"}],i=({cx:r,cy:s,petal:c,center:u})=>`
      <g>
        <circle cx="${r}" cy="${s-3.2}" r="2.3" fill="${c}" />
        <circle cx="${r+3}" cy="${s-.8}" r="2.3" fill="${c}" />
        <circle cx="${r+1.9}" cy="${s+2.8}" r="2.3" fill="${c}" />
        <circle cx="${r-1.9}" cy="${s+2.8}" r="2.3" fill="${c}" />
        <circle cx="${r-3}" cy="${s-.8}" r="2.3" fill="${c}" />
        <circle cx="${r}" cy="${s}" r="1.8" fill="${u}" />
      </g>
    `;return`
      <svg viewBox="0 0 800 380" preserveAspectRatio="xMidYMax meet" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <clipPath id="shome-emerald-balloon-clip">
            <path d="M650 50 C678 50 694 72 690 98 C686 118 669 132 662 138 H638 C631 132 614 118 610 98 C606 72 622 50 650 50 Z" />
          </clipPath>
        </defs>
        <g data-scene-landmarks="emerald">
          ${Ha(330,120)}
          ${Fe(108,92,.92,.9)}
          ${Fe(492,78,.85,.88)}
          ${Fe(738,134,.68,.8)}
          ${Oe(402,74,.95,"#4e9a5e")}
          ${Oe(436,92,.78,"#4e9a5e")}
          ${Oe(376,102,.7,"#4e9a5e")}

          <!-- Coral/Terracotta Striped Hot-Air Balloon (Upper-Right) -->
          <g>
            <g clip-path="url(#shome-emerald-balloon-clip)">
              <rect x="604" y="48" width="92" height="94" fill="#e06d53" />
              <path d="M632 50 C624 80 626 112 638 138 H662 C674 112 676 80 668 50 Z" fill="#f4a28c" />
              <path d="M643 50 C639 80 640 112 645 138 H655 C660 112 661 80 657 50 Z" fill="#fde6d8" />
              <rect x="604" y="130" width="92" height="10" fill="#c8563d" />
            </g>
            <line x1="640" y1="138" x2="642" y2="150" stroke="#7c5338" stroke-width="1.6" />
            <line x1="660" y1="138" x2="658" y2="150" stroke="#7c5338" stroke-width="1.6" />
            <line x1="650" y1="138" x2="650" y2="150" stroke="#7c5338" stroke-width="1.4" />
            <rect x="639" y="150" width="22" height="13" rx="3" fill="#9e6b4b" />
            <rect x="637" y="148" width="26" height="4" rx="2" fill="#7c5338" />
          </g>

          <!-- Layered Rolling Green Meadow Hills -->
          <path d="M-900 268 Q-500 218 -100 248 T620 232 T1700 256 V382 H-900 Z" fill="#b9dea9" />
          <path d="M-900 292 Q-460 252 -40 278 T760 264 T1700 288 V382 H-900 Z" fill="#95c985" />
          <path d="M-900 320 Q-200 294 420 312 T1700 306 V382 H-900 Z" fill="#7cbd6b" />

          <!-- Pale Green Driveway Oval & Path -->
          <ellipse cx="385" cy="336" rx="268" ry="25" fill="#dcefd4" />
          <path d="M102 322 C110 342 152 349 224 344 L236 332 C172 336 134 332 126 322 Z" fill="#dcefd4" />

          <!-- Three Rounded Green Trees (Right) -->
          <g>
            <rect x="587" y="264" width="10" height="58" rx="4" fill="#9e6b4b" />
            <circle cx="592" cy="240" r="28" fill="#6eb365" />
            <circle cx="574" cy="250" r="20" fill="#6eb365" />
            <circle cx="610" cy="250" r="20" fill="#6eb365" />
            <circle cx="585" cy="230" r="14" fill="#85c57a" />

            <rect x="658" y="242" width="12" height="84" rx="5" fill="#9e6b4b" />
            <circle cx="664" cy="214" r="34" fill="#85c57a" />
            <circle cx="640" cy="228" r="24" fill="#85c57a" />
            <circle cx="688" cy="228" r="24" fill="#85c57a" />
            <circle cx="664" cy="228" r="22" fill="#6eb365" opacity="0.45" />

            <rect x="729" y="266" width="10" height="62" rx="4" fill="#9e6b4b" />
            <circle cx="734" cy="244" r="26" fill="#6eb365" />
            <circle cx="717" cy="254" r="18" fill="#6eb365" />
            <circle cx="751" cy="254" r="18" fill="#6eb365" />
            <circle cx="729" cy="236" r="13" fill="#85c57a" />
          </g>

          <!-- Cream Cottage House (Bottom-Left) -->
          <g>
            <circle cx="48" cy="314" r="14" fill="#5da858" />
            <circle cx="170" cy="316" r="13" fill="#5da858" />
            <rect x="134" y="226" width="18" height="38" fill="#2d8a4e" />
            <rect x="131" y="222" width="24" height="6" rx="2" fill="#216e39" />
            <circle cx="143" cy="210" r="5" fill="#ffffff" opacity="0.72" />
            <circle cx="149" cy="199" r="7" fill="#ffffff" opacity="0.56" />
            <rect x="54" y="262" width="112" height="62" rx="4" fill="#f6f4e8" />
            <rect x="148" y="262" width="18" height="62" rx="3" fill="#ebe7d5" />
            <polygon points="42,266 110,218 178,266" fill="#e06d53" />
            <polyline points="42,266 110,218 178,266" stroke="#c9583e" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none" />
            <circle cx="110" cy="246" r="7" fill="#f6f4e8" stroke="#45935a" stroke-width="2" />
            <path d="M98 324v-26a12 12 0 0 1 24 0v26Z" fill="#45935a" />
            <circle cx="116" cy="306" r="2" fill="#f3c644" />
            <rect x="66" y="282" width="20" height="20" rx="3" fill="#dff1e4" stroke="#45935a" stroke-width="2.2" />
            <line x1="76" y1="282" x2="76" y2="302" stroke="#45935a" stroke-width="1.5" />
            <line x1="66" y1="292" x2="86" y2="292" stroke="#45935a" stroke-width="1.5" />
            <rect x="134" y="282" width="20" height="20" rx="3" fill="#dff1e4" stroke="#45935a" stroke-width="2.2" />
            <line x1="144" y1="282" x2="144" y2="302" stroke="#45935a" stroke-width="1.5" />
            <line x1="134" y1="292" x2="154" y2="292" stroke="#45935a" stroke-width="1.5" />
          </g>

          <!-- Green Double-Decker Bus -->
          ${_a({x:274,y:212,scale:1,body:"#1e8242",stripe:"#f3c644",board:"#165e30"})}

          <!-- Scattered Yellow & White Wildflowers -->
          ${a.map(i).join("")}
        </g>
      </svg>
    `}function Vo(t){if(e.studentTab==="home"){const a=ye(e.theme)?e.theme:qt(),i=t&&t.student||e.currentUser||{name:"Em"},r=String(i.name||"Em").trim()||"Em",s=new Date().getHours(),c=s<12?"Ch\xE0o bu\u1ED5i s\xE1ng":s<18?"Ch\xE0o bu\u1ED5i chi\u1EC1u":"Ch\xE0o bu\u1ED5i t\u1ED1i",u=Array.isArray(e.data?.exams)?e.data.exams:[],l=new Set((t?.submissions||[]).map(T=>String(T?.examId||"").trim()).filter(Boolean)),m=u.filter(T=>T&&!l.has(String(T.id||"").trim())),h=m[0]?.title||u[0]?.title||"Ch\u01B0a c\xF3 \u0111\u1EC1 m\u1EDBi",g=Array.isArray(e.data?.courses)?e.data.courses:[];let y=0,b=0;g.forEach(T=>{const M=Bt(T,null,t?.student?.code);y+=Number(M?.totalItems||0),b+=Number(M?.doneItems||0)});const x=y>0?Math.round(b/y*100):0,w=Array.isArray(e.data?.materials)?e.data.materials:[],N=w[0],j=N?.title||"Ch\u01B0a c\xF3 t\xE0i li\u1EC7u m\u1EDBi",A=N?It(N.category):"";return`
        <section class="shome-stage" data-shome-theme="${d(a)}" aria-label="Trang ch\u1EE7 ch\xE0o m\u1EEBng">
          <div class="shome-copy-wrap">
            <div class="shome-brand-lockup">
              <img src="/assets/logo-mai.png" alt="Ms. Mai Huynh English" class="shome-brand-logo" />
              <div class="shome-brand-text">
                <span class="shome-brand-title">Ms. Mai Huynh</span>
                <span class="shome-brand-sub">English</span>
              </div>
            </div>

            <div class="shome-eyebrow-row">
              <span class="shome-eyebrow-line" aria-hidden="true"></span>
              <span class="shome-eyebrow-text">WEBSITE H\u1ECCC T\u1EACP TI\u1EBENG ANH</span>
              <span class="shome-eyebrow-line" aria-hidden="true"></span>
            </div>

            <h1 class="shome-greeting-title">${c}, ${d(r)}!</h1>
            <p class="shome-greeting-desc mob-hide">
              Ch\xE0o m\u1EEBng em \u0111\u1EBFn v\u1EDBi l\u1EDBp h\u1ECDc c\u1EE7a c\xF4 Mai.<br class="hidden sm:inline" /> T\xE0i li\u1EC7u, Ph\xF2ng luy\u1EC7n \u0111\u1EC1 v\xE0 kh\xF3a h\u1ECDc \u0111\u1EC1u \u1EDF \u0111\xE2y, em ch\u1ECDn m\u1EE5c b\xEAn d\u01B0\u1EDBi \u0111\u1EC3 b\u1EAFt \u0111\u1EA7u nh\xE9.
            </p>
          </div>

          <div class="shome-summary-grid" aria-label="T\xF3m t\u1EAFt h\u1ECDc t\u1EADp h\xF4m nay">
            <button type="button" data-shome-goto="exams" class="shome-summary-card cursor-pointer">
              <span class="shome-summary-kicker">B\xE0i s\u1EAFp t\u1EDBi \xB7 Ph\xF2ng luy\u1EC7n \u0111\u1EC1</span>
              <strong class="shome-summary-metric">${m.length>0?`${m.length} \u0111\u1EC1 c\u1EA7n l\xE0m`:`${u.length} \u0111\u1EC1 s\u1EB5n c\xF3`}</strong>
              <span class="shome-summary-meta">${d(h)}</span>
            </button>

            <button type="button" data-shome-goto="results" class="shome-summary-card cursor-pointer">
              <span class="shome-summary-kicker">Ti\u1EBFn \u0111\u1ED9 \xB7 K\u1EBFt qu\u1EA3 h\u1ECDc t\u1EADp</span>
              <strong class="shome-summary-metric">${t?.examCount||0} b\xE0i \u0111\xE3 n\u1ED9p \xB7 \u0110TB ${d(t?.avgDisplay||"0,0")}</strong>
              <span class="shome-summary-meta">${g.length>0?`Ho\xE0n th\xE0nh ${x}% l\u1ED9 tr\xECnh (${b}/${y} m\u1EE5c)`:"Ch\u01B0a c\xF3 kh\xF3a h\u1ECDc \u0111\u01B0\u1EE3c giao"}</span>
            </button>

            <button type="button" data-shome-goto="materials" class="shome-summary-card cursor-pointer">
              <span class="shome-summary-kicker">T\xE0i li\u1EC7u m\u1EDBi \xB7 Kho t\xE0i li\u1EC7u</span>
              <strong class="shome-summary-metric">${w.length} t\xE0i li\u1EC7u l\u1EDBp h\u1ECDc</strong>
              <span class="shome-summary-meta">${A?`${d(A)}: `:""}${d(j)}</span>
            </button>
          </div>

          <div class="shome-scene-wrap" aria-hidden="true">${Ro(a)}</div>
        </section>
      `}if(e.studentTab==="materials"){const a=["T\u1EA5t c\u1EA3",...Ei];return`
        <div>
          <div class="flex flex-wrap items-center justify-between gap-3 mb-3 sm:mb-5">
            <div class="min-w-0 mob-hide">
              <h1 class="text-2xl sm:text-3xl font-extrabold text-ink-navy font-display">Kho T\xE0i li\u1EC7u Ti\u1EBFng Anh</h1>
              <p class="text-sm text-ink-muted mt-0.5">T\xE0i li\u1EC7u \xF4n t\u1EADp, ng\u1EEF ph\xE1p, t\u1EEB v\u1EF1ng v\xE0 file nghe do c\xF4 Mai bi\xEAn so\u1EA1n.</p>
            </div>
            <input
              id="material-search-input"
              type="search"
              value="${d(e.materialSearch)}"
              placeholder="T\xECm t\xEAn t\xE0i li\u1EC7u..."
              class="px-4 py-2.5 min-h-[40px] rounded-full border border-slate-200 bg-white text-sm focus:outline-none focus:border-sky-500 w-full sm:w-72 max-w-full"
            />
          </div>

          <div class="flex flex-wrap gap-2 mb-4 md:mb-6 mob-chip-rail">
            ${a.map(i=>`
              <button type="button" data-mat-cat="${d(i)}" class="chip-tab px-4 py-2 min-h-[38px] rounded-full text-xs font-bold inline-flex items-center justify-center cursor-pointer ${e.materialFilter===i?"active":""}">
                ${d(i)}
              </button>
            `).join("")}
          </div>

          <div id="materials-list-container" class="grid grid-cols-1 md:grid-cols-2 gap-4">
            ${ls()}
          </div>
        </div>
      `}if(e.studentTab==="exams"){const a=e.data.exams||[];if(e.examLobbyId){const m=a.find(h=>h.id===e.examLobbyId);if(m)return qo(m,t);e.examLobbyId=null}const i=es(),r=(Array.isArray(e.data?.examReminders)?e.data.examReminders:[]).filter(m=>m&&m.id&&!i.has(String(m.id))),s=r.length>0?`<div class="space-y-2.5 mb-5" id="student-exam-reminders">
              ${r.slice(0,5).map(m=>`
                  <div class="exam-notice-banner is-warn" data-exam-reminder-card="${d(m.id)}">
                    <div class="min-w-0 flex-1 space-y-0.5">
                      <div class="text-xs font-extrabold flex flex-wrap items-center gap-1.5">
                        <span>\u{1F514} Nh\u1EAFc nh\u1EDF t\u1EEB C\xF4 Mai</span>
                        ${m.examTitle?`<span>\xB7 ${d(m.examTitle)}</span>`:""}
                        ${m.sentAt?`<span class="opacity-75 font-semibold">(${d(m.sentAt)})</span>`:""}
                      </div>
                      <div class="text-xs sm:text-sm font-semibold">${d(m.message||"")}</div>
                    </div>
                    <div class="flex items-center gap-2 shrink-0">
                      ${m.examId&&a.some(h=>h.id===m.examId)?`<button type="button" data-open-reminder-exam="${d(m.examId)}" data-reminder-id="${d(m.id)}" class="btn-cobalt px-3 py-1.5 min-h-[36px] rounded-xl text-xs font-bold cursor-pointer">
                               Xem \u0111\u1EC1
                             </button>`:""}
                      <button type="button" data-dismiss-exam-reminder="${d(m.id)}" class="btn-quiet px-3 py-1.5 min-h-[36px] rounded-xl text-xs font-bold cursor-pointer">
                        \u0110\xE3 xem
                      </button>
                    </div>
                  </div>
                `).join("")}
            </div>`:"",c=[{key:"all",label:"T\u1EA5t c\u1EA3"},{key:"standard",label:"Tr\u1EAFc nghi\u1EC7m Online"},{key:"pdf_sheet",label:"\u0110\u1EC1 PDF + Phi\u1EBFu t\xF4"},{key:"listening",label:"Listening"}],u=a.filter(m=>e.examFilter==="standard"?m.mode!=="pdf_sheet"&&!m.audioUrl&&!m.ttsAudioScript:e.examFilter==="pdf_sheet"?m.mode==="pdf_sheet":e.examFilter==="listening"?!!(m.audioUrl||m.ttsAudioScript):!0),l=["bg-sky-600","bg-orange-500","bg-violet-600","bg-emerald-600"];return`
        <div>
          <div class="mb-5 mob-hide">
            <h1 class="text-2xl sm:text-3xl font-extrabold text-ink-navy font-display">Ph\xF2ng luy\u1EC7n \u0111\u1EC1</h1>
            <p class="text-sm text-ink-muted mt-0.5">Ch\u1ECDn \u0111\u1EC1 thi b\xEAn d\u01B0\u1EDBi \u0111\u1EC3 xem th\xF4ng tin chi ti\u1EBFt, b\u1EA3ng x\u1EBFp h\u1EA1ng v\xE0 b\u1EAFt \u0111\u1EA7u l\xE0m b\xE0i.</p>
          </div>

          ${s}

          <div class="flex flex-wrap gap-2 mb-4 md:mb-6 mob-chip-rail">
            ${c.map(m=>`
              <button type="button" data-exam-filter="${m.key}" class="chip-tab px-4 py-2 min-h-[38px] rounded-full text-xs font-bold inline-flex items-center justify-center cursor-pointer ${e.examFilter===m.key?"active":""}">
                ${d(m.label)}
              </button>
            `).join("")}
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-2 gap-3.5 sm:gap-5">
            ${u.length===0?`<div class="surface-panel p-8 text-center text-sm text-ink-muted lg:col-span-2">${a.length===0?"C\xF4 Mai ch\u01B0a giao \u0111\u1EC1 thi n\xE0o.":"Ch\u01B0a c\xF3 \u0111\u1EC1 thi n\xE0o trong m\u1EE5c n\xE0y."}</div>`:u.map((m,h)=>{const g=t.submissions.filter(I=>I.examId===m.id).slice(-1)[0],y=Number((e.data?.examAttemptCounts||{})[m.id]||0),b=ja(m,t.submissions),x=To(m),w=l[h%l.length],N=!!(m.audioUrl||m.ttsAudioScript),j=N?"exam-pill-listening":m.mode==="pdf_sheet"?"exam-pill-pdf":"exam-pill-online",A=N?"LISTENING":m.mode==="pdf_sheet"?"PDF PHI\u1EBEU T\xD4":"ONLINE",T=b.notOpenedYet?'<span class="px-2.5 py-0.5 rounded-full text-xs font-bold shrink-0 whitespace-nowrap bg-amber-50 text-amber-800">Ch\u01B0a m\u1EDF</span>':b.isClosed?'<span class="px-2.5 py-0.5 rounded-full text-xs font-bold shrink-0 whitespace-nowrap bg-rose-50 text-rose-700">\u0110\xE3 \u0111\xF3ng</span>':`<span class="px-2.5 py-0.5 rounded-full text-xs font-bold shrink-0 whitespace-nowrap ${x?"bg-emerald-50 text-emerald-700":"bg-amber-50 text-amber-800"}">${x?"\u0110\xE3 m\u1EDF \u0111\xE1p \xE1n":"\u0110ang kh\xF3a \u0111\xE1p \xE1n"}</span>`,M=!!(g&&(g.scoreHidden||g.score===null||g.score===void 0)),f=g?M?'<span class="text-xs font-bold text-amber-700">\u0110\xE3 n\u1ED9p \xB7 Ch\u1EDD c\xF4ng b\u1ED1 \u0111i\u1EC3m</span>':`<span class="text-xs font-extrabold text-emerald-700 tabular-nums">\u0110i\u1EC3m g\u1EA7n nh\u1EA5t: ${Number(g.score).toFixed(1).replace(".",",")}/10</span>`:'<span class="text-xs text-ink-muted font-medium">Ch\u01B0a l\xE0m \u0111\u1EC1 n\xE0y</span>',$=b.canEnter?g?"Xem & L\xE0m l\u1EA1i":"V\xE0o ph\xF2ng thi":g?"Xem k\u1EBFt qu\u1EA3":"Xem th\xF4ng tin";return`
                        <div class="course-row-card overflow-hidden flex flex-col justify-between min-w-0">
                          <div class="min-w-0">
                            <div class="h-2 ${w}"></div>
                            <div class="p-4 sm:p-5 min-w-0">
                              <div class="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                                <div class="flex flex-wrap items-center gap-1.5">
                                  <span class="exam-pill-thpt px-2.5 py-0.5 text-xs font-extrabold tracking-wide">THPT</span>
                                  <span class="${j} px-2.5 py-0.5 text-xs font-extrabold tracking-wide">${A}</span>
                                </div>
                                ${T}
                              </div>
                              <h2 class="text-base sm:text-lg font-extrabold text-ink-navy font-display break-words">${d(m.title)}</h2>
                              <p class="text-xs sm:text-sm text-ink-muted mt-1 leading-relaxed break-words">${d(m.description||"")}</p>
                              <div class="mt-3.5 flex flex-wrap items-center gap-2 text-xs text-ink-muted font-semibold tabular-nums">
                                <span class="meta-pill inline-flex items-center gap-1">${k.clock} ${Number(m.durationMinutes)>0?`${m.durationMinutes} ph\xFAt`:"Kh\xF4ng gi\u1EDBi h\u1EA1n"}</span>
                                <span class="meta-pill">${(m.questions||[]).length} c\xE2u h\u1ECFi</span>
                                <span class="meta-pill">${d(ns(m))}</span>
                                <span class="meta-pill">${y} l\u01B0\u1EE3t l\xE0m</span>
                                ${b.hasPassword?'<span class="meta-pill">\u{1F512} C\xF3 m\u1EADt kh\u1EA9u</span>':""}
                                ${b.maxAttempts>0?`<span class="meta-pill">T\u1ED1i \u0111a ${b.maxAttempts} l\u01B0\u1EE3t</span>`:""}
                              </div>
                            </div>
                          </div>

                          <div class="px-4 sm:px-5 py-3.5 bg-slate-50/70 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                            ${f}
                            <button type="button" data-open-exam="${d(m.id)}" class="btn-cobalt px-4 py-2 min-h-[38px] rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1 shrink-0 cursor-pointer">
                              <span>${$}</span>
                              <span aria-hidden="true">\u203A</span>
                            </button>
                          </div>
                        </div>
                      `}).join("")}
          </div>
        </div>
      `}if(e.studentTab==="courses"){const a=e.data.courses||[];if(e.courseJourneyCourseId){const i=a.find(r=>r.id===e.courseJourneyCourseId);if(i)return Fi(i);e.courseJourneyCourseId=null}return`
        <div>
          <div class="mb-6 mob-hide">
            <h1 class="text-2xl sm:text-3xl font-extrabold text-ink-navy font-display">Danh s\xE1ch Kh\xF3a h\u1ECDc L\u1EDBp C\xF4 Mai</h1>
            <p class="text-sm text-ink-muted mt-0.5">L\u1ED9 tr\xECnh \xF4n t\u1EADp b\xE1m s\xE1t ch\u01B0\u01A1ng tr\xECnh v\xE0 \u0111\u1EC1 thi THPT Qu\u1ED1c gia.</p>
          </div>
          ${Fo(a)}
        </div>
      `}const n=[...t.submissions].reverse();return`
      <div class="space-y-4 sm:space-y-6">
        <div class="flex flex-wrap items-center justify-between gap-3 mob-hide">
          <div class="min-w-0">
            <h1 class="text-2xl sm:text-3xl font-extrabold text-ink-navy font-display">K\u1EBFt qu\u1EA3 h\u1ECDc t\u1EADp</h1>
            <p class="text-sm text-ink-muted mt-0.5">Theo d\xF5i \u0111i\u1EC3m s\u1ED1 c\xE1c b\xE0i \u0111\xE3 l\xE0m c\u1EE7a ${d(t.student.name)}.</p>
          </div>
          <span class="meta-pill px-3.5 py-1.5 rounded-full text-xs font-bold shrink-0">
            ${t.student.className?`L\u1EDBp ${d(t.student.className)}`:"Ch\u01B0a ph\xE2n l\u1EDBp"}
          </span>
        </div>

        <!-- 3 Clean White Stat Cards -->
        <div class="mob-kpi-strip mob-kpi-3 grid grid-cols-3 gap-2 sm:gap-4">
          <div class="surface-panel p-2.5 sm:p-5 min-w-0">
            <span class="block text-xs font-bold text-ink-muted leading-snug"><span class="mob-hide">\u0110i\u1EC3m trung b\xECnh</span><span class="mob-only">\u0110i\u1EC3m TB</span></span>
            <div class="mt-1.5 sm:mt-2 text-lg sm:text-3xl font-black text-brand-red font-display tabular-nums">${d(t.avgDisplay)} <span class="mob-hide">/ 10</span></div>
          </div>
          <div class="surface-panel p-2.5 sm:p-5 min-w-0">
            <span class="block text-xs font-bold text-ink-muted leading-snug"><span class="mob-hide">B\xE0i \u0111\xE3 ho\xE0n th\xE0nh</span><span class="mob-only">\u0110\xE3 l\xE0m</span></span>
            <div class="mt-1.5 sm:mt-2 text-lg sm:text-3xl font-black text-ink-navy font-display tabular-nums">${t.examCount} <span class="mob-hide">b\xE0i</span></div>
          </div>
          <div class="surface-panel p-2.5 sm:p-5 min-w-0">
            <span class="block text-xs font-bold text-ink-muted leading-snug"><span class="mob-hide">S\u1ED1 c\xE2u tr\u1EA3 l\u1EDDi \u0111\xFAng</span><span class="mob-only">C\xE2u \u0111\xFAng</span></span>
            <div class="mt-1.5 sm:mt-2 text-lg sm:text-3xl font-black text-emerald-700 font-display tabular-nums">${t.totalCorrect} <span class="mob-hide">c\xE2u</span></div>
          </div>
        </div>

        <!-- SVG Trajectory Chart -->
        <div class="surface-panel p-4 sm:p-6 min-w-0">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
            <h2 class="text-base sm:text-lg font-extrabold text-ink-navy font-display">Bi\u1EC3u \u0111\u1ED3 \u0110i\u1EC3m s\u1ED1 G\u1EA7n \u0111\xE2y</h2>
            <span class="text-xs text-ink-muted font-semibold">Thang \u0111i\u1EC3m 10</span>
          </div>
          ${Oo(t.submissions)}
        </div>

        <!-- Scoreboard Table -->
        <div class="min-w-0">
          <div class="mob-grade-list sm:hidden">
            ${n.length===0?'<div class="surface-panel p-5 text-center text-ink-muted text-sm">Em ch\u01B0a c\xF3 b\xE0i n\u1ED9p n\xE0o. H\xE3y v\xE0o Ph\xF2ng luy\u1EC7n \u0111\u1EC1 \u0111\u1EC3 l\xE0m b\xE0i \u0111\u1EA7u ti\xEAn nh\xE9!</div>':n.map(a=>{const i=!!(a.scoreHidden||a.score===null||a.score===void 0),r=i?'<span class="px-2 py-0.5 rounded-full text-xs font-extrabold bg-amber-50 text-amber-800 shrink-0">Ch\u1EDD c\xF4ng b\u1ED1</span>':`<span class="px-2 py-0.5 rounded-full text-xs font-extrabold tabular-nums shrink-0 ${a.score>=8?"bg-emerald-50 text-emerald-700":a.score>=6.5?"bg-amber-50 text-amber-800":"bg-rose-50 text-rose-700"}">${Number(a.score).toFixed(1).replace(".",",")}\u0111</span>`;return`
                        <article class="mob-grade-card">
                          <div class="mob-grade-row1">
                            <span class="mob-grade-title font-bold text-sm text-ink-navy truncate" style="flex:1; min-width:0;">${d(a.examTitle)}</span>
                            ${r}
                          </div>
                          <div class="mob-grade-row2">
                            <span class="text-xs font-semibold text-ink-muted tabular-nums">${i?`\u2014/${a.total} c\xE2u`:`${a.correctCount}/${a.total} c\xE2u \u0111\xFAng`}</span>
                            <span class="text-xs text-ink-muted tabular-nums shrink-0">${d(a.submittedAt)}</span>
                          </div>
                        </article>
                      `}).join("")}
          </div>
          <div class="surface-panel hidden sm:block overflow-x-auto">
            <table class="w-full min-w-[500px] text-left border-collapse text-sm">
            <thead>
              <tr class="bg-slate-50 border-b border-slate-200 text-xs font-bold text-ink-muted">
                <th class="py-3.5 px-4">\u0110\u1EC1 thi / B\xE0i t\u1EADp</th>
                <th class="py-3.5 px-4">S\u1ED1 c\xE2u \u0111\xFAng</th>
                <th class="py-3.5 px-4">\u0110i\u1EC3m s\u1ED1</th>
                <th class="py-3.5 px-4">Th\u1EDDi gian n\u1ED9p</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              ${n.length===0?'<tr><td colspan="4" class="py-8 px-4 text-center text-ink-muted text-sm">Em ch\u01B0a c\xF3 b\xE0i n\u1ED9p n\xE0o. H\xE3y v\xE0o Ph\xF2ng luy\u1EC7n \u0111\u1EC1 \u0111\u1EC3 l\xE0m b\xE0i \u0111\u1EA7u ti\xEAn nh\xE9!</td></tr>':n.map(a=>{const i=!!(a.scoreHidden||a.score===null||a.score===void 0);return`
                          <tr class="hover:bg-slate-50/80">
                            <td class="py-3 px-4 font-bold text-ink-navy">${d(a.examTitle)}</td>
                            <td class="py-3 px-4 text-ink-muted tabular-nums">${i?`\u2014/${a.total}`:`${a.correctCount}/${a.total}`}</td>
                            <td class="py-3 px-4">
                              ${i?'<span class="px-2.5 py-1 rounded-full text-xs font-extrabold bg-amber-50 text-amber-800">Ch\u1EDD c\xF4ng b\u1ED1</span>':`<span class="px-2.5 py-1 rounded-full text-xs font-extrabold tabular-nums ${a.score>=8?"bg-emerald-50 text-emerald-700":a.score>=6.5?"bg-amber-50 text-amber-800":"bg-rose-50 text-rose-700"}">${Number(a.score).toFixed(1).replace(".",",")}</span>`}
                            </td>
                            <td class="py-3 px-4 text-xs text-ink-muted tabular-nums">${d(a.submittedAt)}</td>
                          </tr>
                        `}).join("")}
            </tbody>
          </table>
          </div>
        </div>
      </div>
    `}function Go(){const t=Ie(),n=Qi(t.code),a=Vo(n),i=[{key:"home",label:"Trang ch\u1EE7",shortLabel:"Trang ch\u1EE7",icon:k.home},{key:"materials",label:"Kho t\xE0i li\u1EC7u",shortLabel:"T\xE0i li\u1EC7u",icon:k.doc},{key:"exams",label:"Ph\xF2ng luy\u1EC7n \u0111\u1EC1",shortLabel:"Luy\u1EC7n \u0111\u1EC1",icon:k.exam},{key:"courses",label:"Kh\xF3a h\u1ECDc",shortLabel:"Kh\xF3a h\u1ECDc",icon:k.gradCap},{key:"results",label:"K\u1EBFt qu\u1EA3 h\u1ECDc t\u1EADp",shortLabel:"K\u1EBFt qu\u1EA3",icon:k.chart}],r={home:"Trang ch\u1EE7 h\u1ECDc sinh",materials:"Kho t\xE0i li\u1EC7u l\u1EDBp",exams:e.examLobbyId?"Th\xF4ng tin \u0111\u1EC1 thi":"Ph\xF2ng luy\u1EC7n \u0111\u1EC1",courses:"L\u1ED9 tr\xECnh kh\xF3a h\u1ECDc",results:"K\u1EBFt qu\u1EA3 h\u1ECDc t\u1EADp"};return cs({role:"student",navAttr:"data-nav-tab",navItems:i,activeKey:e.studentTab,topTitle:r[e.studentTab]||"C\u1ED5ng h\u1ECDc sinh",topBadge:t.className?`L\u1EDBp ${t.className}`:"Ch\u01B0a ph\xE2n l\u1EDBp",userLabel:t.code?`${t.name} \xB7 ${t.code}`:t.name||"H\u1ECDc sinh",contentHtml:a})}function zo(t){const n=Array.isArray(t?.questions)?t.questions:[],a=n.length;if(!!!(t?.shuffleQuestions&&t?.mode!=="pdf_sheet")||a===0)return{questionOrder:Array.from({length:a},(m,h)=>h),optionOrders:{}};const r=new Set((Array.isArray(t.passages)?t.passages:[]).map(m=>String(m?.id||"").trim()).filter(Boolean)),s=[],c=new Map;n.forEach((m,h)=>{const g=String(m?.passageId||"").trim();if(g&&(r.size===0||r.has(g))){if(!c.has(g)){const y=[];c.set(g,y),s.push(y)}c.get(g).push(h)}else s.push([h])});for(let m=s.length-1;m>0;m-=1){const h=Math.floor(Math.random()*(m+1)),g=s[m];s[m]=s[h],s[h]=g}const u=s.flat(),l={};return n.forEach((m,h)=>{if(String(m?.type||"mcq").trim().toLowerCase()==="mcq"){const y=Array.isArray(m?.options)?m.options.slice(0,6):["A","B","C","D"];if(y.length>=2){const b=Array.from({length:y.length},(x,w)=>w);for(let x=b.length-1;x>0;x-=1){const w=Math.floor(Math.random()*(x+1)),N=b[x];b[x]=b[w],b[w]=N}l[h]=b}}}),{questionOrder:u,optionOrders:l}}function Ko(t){const n=document.getElementById("exam-proctor-pill");n&&(n.textContent=`\u{1F6E1} Gi\xE1m s\xE1t \xB7 C\u1EA3nh b\xE1o: ${t}`,n.classList.remove("is-warn","is-danger"),t>=3?n.classList.add("is-danger"):t>=1&&n.classList.add("is-warn"))}function ms(t){if(ut(),!t||t.proctorMode!=="fullscreen"||!e.activeExam||e.activeExam.result)return;let n=0;const a=()=>{if(e.screen!=="exam"||!e.activeExam||e.activeExam.result){ut();return}const s=Date.now();if(s-n<600)return;n=s,e.activeExam.proctorWarnings=Number(e.activeExam.proctorWarnings||0)+1;const c=e.activeExam.proctorWarnings;W(),Ko(c),H(`C\u1EA3nh b\xE1o gi\xE1m s\xE1t (${c}): Vui l\xF2ng kh\xF4ng chuy\u1EC3n tab ho\u1EB7c r\u1EDDi m\xE0n h\xECnh l\xE0m b\xE0i!`,"warning")},i=()=>{(document.hidden||document.visibilityState==="hidden")&&a()},r=()=>{document.activeElement?.tagName!=="IFRAME"&&a()};document.addEventListener("visibilitychange",i),B.addEventListener("blur",r),Tn=()=>{document.removeEventListener("visibilitychange",i),B.removeEventListener("blur",r)}}function Wo(){dt();const t=e.activeExam;if(!t||!t.result||t.labAutoLogoutCancelled)return;const n=(e.data?.exams||[]).find(i=>i.id===t.examId),a=e.currentUser?.role==="teacher"&&!e.previewingAsStudent;!n?.computerLabAutoLogout||a||(t.labAutoLogoutRemaining=5,En=setInterval(async()=>{const i=e.activeExam;if(!i||!i.result||i.labAutoLogoutCancelled||e.screen!=="exam"){dt();return}i.labAutoLogoutRemaining=Math.max(0,Number(i.labAutoLogoutRemaining||0)-1);const r=document.getElementById("lab-autologout-seconds");r&&(r.textContent=String(i.labAutoLogoutRemaining)),i.labAutoLogoutRemaining<=0&&(dt(),await Xi())},1e3))}function Jo(t,n){const a=!!(t?.hasPassword||String(t?.password||"").trim()),i=!!t?.requireStudentVerify,r=Ie(),s=`
      <form id="exam-entry-gate-form" class="space-y-4">
        ${i?`
              <div class="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
                <div class="font-extrabold text-ink-navy text-sm">X\xE1c nh\u1EADn th\xF4ng tin th\xED sinh</div>
                <div class="flex justify-between gap-2"><span class="text-ink-muted">H\u1ECD v\xE0 t\xEAn:</span><strong class="text-ink-navy">${d(r?.name||e.currentUser?.name||"")}</strong></div>
                <div class="flex justify-between gap-2"><span class="text-ink-muted">M\xE3 h\u1ECDc sinh:</span><strong class="text-ink-navy tabular-nums">${d(r?.code||e.currentUser?.code||"")}</strong></div>
                <div class="flex justify-between gap-2"><span class="text-ink-muted">L\u1EDBp:</span><strong class="text-ink-navy">${d(r?.className||"Ch\u01B0a ph\xE2n l\u1EDBp")}</strong></div>
                <label class="flex items-start gap-2.5 pt-2 border-t border-slate-200 cursor-pointer select-none">
                  <input type="checkbox" id="exam-verify-checkbox" class="mt-0.5 w-4 h-4 accent-sky-600 cursor-pointer" />
                  <span class="text-xs font-semibold text-ink-navy leading-snug">Em x\xE1c nh\u1EADn \u0111\xFAng h\u1ECD t\xEAn, m\xE3 h\u1ECDc sinh v\xE0 l\u1EDBp c\u1EE7a m\xECnh \u0111\u1EC3 b\u1EAFt \u0111\u1EA7u l\xE0m b\xE0i thi.</span>
                </label>
              </div>
            `:""}
        ${a?`
              <div>
                <label for="exam-entry-password-input" class="block text-xs font-bold text-ink-muted mb-1.5">M\u1EADt kh\u1EA9u \u0111\u1EC1 thi</label>
                <input
                  id="exam-entry-password-input"
                  type="password"
                  placeholder="Nh\u1EADp m\u1EADt kh\u1EA9u do C\xF4 Mai cung c\u1EA5p..."
                  class="w-full px-3.5 py-2.5 min-h-[44px] rounded-xl border border-slate-200 bg-white text-sm font-semibold focus:outline-none focus:border-sky-500"
                  autocomplete="off"
                />
              </div>
            `:""}
        ${t?.proctorMode==="fullscreen"?`<div class="exam-notice-banner is-warn text-xs">
                 <span>\u{1F6E1} \u0110\u1EC1 thi b\u1EADt gi\xE1m s\xE1t to\xE0n m\xE0n h\xECnh. Kh\xF4ng chuy\u1EC3n tab ho\u1EB7c r\u1EDDi c\u1EEDa s\u1ED5 trong su\u1ED1t th\u1EDDi gian l\xE0m b\xE0i.</span>
               </div>`:""}
        <div id="exam-entry-gate-error" class="hidden text-xs font-semibold text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-3 py-2"></div>
        <div class="flex flex-col-reverse sm:flex-row justify-end gap-2.5 pt-1">
          <button type="button" id="btn-exam-entry-cancel" class="btn-quiet px-4 py-2.5 min-h-[42px] rounded-xl text-xs sm:text-sm font-bold cursor-pointer">H\u1EE7y</button>
          <button type="submit" id="btn-exam-entry-confirm" class="btn-cobalt px-5 py-2.5 min-h-[42px] rounded-xl text-xs sm:text-sm font-extrabold cursor-pointer">X\xE1c nh\u1EADn &amp; V\xE0o thi</button>
        </div>
      </form>
    `;Se("X\xE1c nh\u1EADn v\xE0o ph\xF2ng thi",s,"max-w-md");const c=document.getElementById("btn-exam-entry-cancel");c&&(c.onclick=ie);const u=document.getElementById("exam-entry-gate-form"),l=document.getElementById("exam-entry-password-input"),m=document.getElementById("exam-verify-checkbox"),h=document.getElementById("exam-entry-gate-error");l&&!ni()&&setTimeout(()=>l.focus(),30),u&&(u.onsubmit=g=>{if(g.preventDefault(),i&&m&&!m.checked){h&&(h.textContent="Vui l\xF2ng \u0111\xE1nh d\u1EA5u x\xE1c nh\u1EADn th\xF4ng tin h\u1ECDc sinh.",h.classList.remove("hidden"));return}const y=a?String(l?.value||"").trim():"";if(a&&!y){h&&(h.textContent="Vui l\xF2ng nh\u1EADp m\u1EADt kh\u1EA9u \u0111\u1EC1 thi.",h.classList.remove("hidden")),l?.focus();return}ie(),n({examPassword:y,verifiedStudent:!0})})}function Xo(t,n){Se("Nh\u1EADp l\u1EA1i m\u1EADt kh\u1EA9u \u0111\u1EC1 thi",`
        <form id="exam-password-retry-form" class="space-y-4">
          <p class="text-xs sm:text-sm text-rose-700 font-semibold">${d(t||"M\u1EADt kh\u1EA9u \u0111\u1EC1 thi kh\xF4ng ch\xEDnh x\xE1c.")}</p>
          <div>
            <label for="exam-retry-password-input" class="block text-xs font-bold text-ink-muted mb-1.5">M\u1EADt kh\u1EA9u \u0111\u1EC1 thi</label>
            <input
              id="exam-retry-password-input"
              type="password"
              placeholder="Nh\u1EADp \u0111\xFAng m\u1EADt kh\u1EA9u \u0111\u1EC3 n\u1ED9p b\xE0i..."
              class="w-full px-3.5 py-2.5 min-h-[44px] rounded-xl border border-slate-200 bg-white text-sm font-semibold focus:outline-none focus:border-sky-500"
              autocomplete="off"
              required
            />
          </div>
          <div class="flex justify-end gap-2.5">
            <button type="button" id="btn-exam-retry-cancel" class="btn-quiet px-4 py-2.5 min-h-[42px] rounded-xl text-xs font-bold cursor-pointer">\u0110\xF3ng</button>
            <button type="submit" id="btn-exam-retry-submit" class="btn-cobalt px-5 py-2.5 min-h-[42px] rounded-xl text-xs font-extrabold cursor-pointer">X\xE1c nh\u1EADn &amp; N\u1ED9p b\xE0i</button>
          </div>
        </form>
      `,"max-w-sm");const a=document.getElementById("btn-exam-retry-cancel");a&&(a.onclick=ie);const i=document.getElementById("exam-password-retry-form"),r=document.getElementById("exam-retry-password-input");r&&!ni()&&setTimeout(()=>r.focus(),30),i&&(i.onsubmit=s=>{s.preventDefault();const c=String(r?.value||"").trim();if(!c){r?.focus();return}e.activeExam&&(e.activeExam.examPassword=c,W()),ie(),tn(n)})}function en(){e.activeExam&&(e.activeExam.timerId&&(clearInterval(e.activeExam.timerId),e.activeExam.timerId=null),!(e.activeExam.result||e.activeExam.unlimitedTime||e.activeExam.remainingSec===null)&&(e.activeExam.timerId=setInterval(()=>{if(!e.activeExam||e.activeExam.result)return;e.activeExam.remainingSec-=1,W();const t=document.getElementById("exam-countdown");t&&(t.textContent=hs(e.activeExam.remainingSec)),e.activeExam.remainingSec<=0&&tn(!0)},1e3)))}function ps(t,n={}){dt(),e.activeExam&&e.activeExam.timerId&&clearInterval(e.activeExam.timerId),ut();const{questionOrder:a,optionOrders:i}=zo(t),r=t.durationMinutes,c=r!=null&&r!==""?Number(r):15,u=Number.isFinite(c)&&c<=0,l=u?null:(Number.isFinite(c)&&c>0?c:15)*60;if(e.screen="exam",e.examShowQMap=!1,e.activeExam={examId:t.id,answers:{},flagged:{},currentQ:0,remainingSec:l,unlimitedTime:u,questionOrder:a,optionOrders:i,examPassword:String(n.examPassword||""),proctorWarnings:0,startedAtMs:Date.now(),labAutoLogoutRemaining:5,labAutoLogoutCancelled:!1,timerId:null,result:null,submitting:!1},u||en(),t.proctorMode==="fullscreen"){try{document.documentElement&&typeof document.documentElement.requestFullscreen=="function"&&!document.fullscreenElement&&Promise.resolve(document.documentElement.requestFullscreen()).catch(()=>{})}catch{}ms(t)}W(),S(),Le()}function _n(t,n={}){const a=(e.data?.exams||[]).find(l=>l.id===t);if(!a)return;const i=Ie(),r=Qi(i?.code),s=ja(a,r.submissions);if(!s.canEnter){H(s.blockReason||"Hi\u1EC7n kh\xF4ng th\u1EC3 v\xE0o l\xE0m \u0111\u1EC1 thi n\xE0y.","warning");return}const c=!!(s.hasPassword&&!s.isTeacherPreview),u=!!(a.requireStudentVerify&&!s.isTeacherPreview);if(!n.skipGate&&(c||u)){Jo(a,l=>{ps(a,l)});return}ps(a,n)}function hs(t){if(t==null)return"\u221E";const n=Math.max(0,t),a=Math.floor(n/60),i=n%60;return`${String(a).padStart(2,"0")}:${String(i).padStart(2,"0")}`}async function tn(t=!1){const n=e.activeExam;if(!n||n.result||n.submitting)return;n.submitting=!0,n.timerId&&(clearInterval(n.timerId),n.timerId=null),lt();const a=(e.data?.exams||[]).find(s=>s.id===n.examId);if(!a){n.submitting=!1;return}const i=Ie(),r=n.startedAtMs?Math.max(0,Math.round((Date.now()-n.startedAtMs)/1e3)):n.unlimitedTime||n.remainingSec===null?0:Math.max(0,Number(a.durationMinutes||15)*60-Number(n.remainingSec||0));try{const s=await fetch("/api/submit",{method:"POST",headers:$e({"Content-Type":"application/json"}),body:JSON.stringify({examId:a.id,answers:n.answers,studentCode:i?.code||e.currentUser?.code,examPassword:n.examPassword||"",proctorWarnings:Number(n.proctorWarnings||0),durationSeconds:r})});if(s.status===401){n.submitting=!1,ut(),Vt(),S(),H("Phi\xEAn \u0111\u0103ng nh\u1EADp \u0111\xE3 h\u1EBFt h\u1EA1n, vui l\xF2ng \u0111\u0103ng nh\u1EADp l\u1EA1i.","error");return}const c=await s.json();if(!s.ok||!c.ok){if(n.submitting=!1,s.status===403&&String(c.error||"").toLowerCase().includes("m\u1EADt kh\u1EA9u")){!t&&!n.unlimitedTime&&n.remainingSec>0&&en(),Xo(c.error,t);return}H(c.error||"N\u1ED9p b\xE0i th\u1EA5t b\u1EA1i, vui l\xF2ng th\u1EED l\u1EA1i.","error"),!t&&!n.unlimitedTime&&n.remainingSec>0&&en();return}ut();try{document.fullscreenElement&&typeof document.exitFullscreen=="function"&&Promise.resolve(document.exitFullscreen()).catch(()=>{})}catch{}n.submitting=!1,c.submission&&(e.data.submissions=e.data.submissions||[],e.data.submissions.push(c.submission));const u=!!(c.result?.scoreHidden||c.result?.revealScore===!1);n.result={score:u?null:Number(c.result?.score||0),correctCount:u?null:Number(c.result?.correctCount||0),total:Number(c.result?.total||0),revealScore:!u,scoreHidden:u,revealAnswers:!!c.result?.revealAnswers,details:c.result?.details||[],proctorWarnings:Number(c.result?.proctorWarnings??n.proctorWarnings??0),durationSeconds:Number(c.result?.durationSeconds??r),auto:t},n.resultView="summary",n.resultMenuOpen=!1,n.labAutoLogoutRemaining=5,n.labAutoLogoutCancelled=!1,W(),await Gt();const l=[];if((e.data?.courses||[]).forEach(m=>{const h=fe(m);h.units.forEach(g=>{(g.items||[]).forEach(y=>{y.type==="exam"&&y.examId===a.id&&l.push({courseId:h.id,itemId:y.id})})})}),e.courseExamReturnContext?.courseId&&e.courseExamReturnContext?.itemId){const m=e.courseExamReturnContext;l.some(h=>h.courseId===m.courseId&&h.itemId===m.itemId)||l.push({courseId:m.courseId,itemId:m.itemId}),e.courseExamReturnContext=null}if(a.autoSyncCourseProgress!==!1){const m=u?null:n.result.score;for(const h of l)if(Ni(h.courseId,{itemId:h.itemId,pct:100,completed:!0,score:m}),e.sessionToken)try{await fetch("/api/course/progress",{method:"POST",headers:$e({"Content-Type":"application/json"}),body:JSON.stringify({courseId:h.courseId,itemId:h.itemId,pct:100,completed:!0,score:m})})}catch{}}S(),Wo(),H(t?"\u0110\xE3 h\u1EBFt th\u1EDDi gian! H\u1EC7 th\u1ED1ng t\u1EF1 \u0111\u1ED9ng n\u1ED9p b\xE0i.":u?"N\u1ED9p b\xE0i th\xE0nh c\xF4ng! K\u1EBFt qu\u1EA3 \u0111ang ch\u1EDD gi\xE1o vi\xEAn c\xF4ng b\u1ED1.":`N\u1ED9p b\xE0i th\xE0nh c\xF4ng! \u0110i\u1EC3m c\u1EE7a em: ${Ke(n.result.score)}/10`,"success")}catch{n.submitting=!1,H("M\u1EA5t k\u1EBFt n\u1ED1i m\xE1y ch\u1EE7 khi n\u1ED9p b\xE0i. Vui l\xF2ng th\u1EED l\u1EA1i.","error"),!t&&!n.unlimitedTime&&n.remainingSec>0&&en()}}function Zo(){return re().reducedMotion?"":`<div class="confetti-layer pointer-events-none" style="position:absolute;inset:0;height:185px;z-index:20;" aria-hidden="true">${Array.from({length:24},(n,a)=>{const i=((a*4.2+3)%94).toFixed(1),r=(a%6*.14).toFixed(2),s=(2.2+a%4*.35).toFixed(2);return`<span class="confetti-piece" style="left:${i}%;top:0;animation-delay:${r}s;animation-duration:${s}s;"></span>`}).join("")}</div>`}function Qo(){const t=Ie(),n=e.activeExam,a=(e.data?.exams||[]).find(h=>h.id===n?.examId),i=a?.questions?.length||0,r=Yt(n),s=!!n?.result,c=a?.showLeaderboard!==!1;if(s){const h=!!n?.resultMenuOpen;return`
        <header id="exam-topbar" class="eresult-topbar">
          <div class="eresult-topbar-inner">
            <button type="button" id="brand-home-btn" class="eresult-brand-btn" aria-label="Ms. Mai Huynh English \u2014 Trang ch\u1EE7 c\u1ED5ng l\u1EDBp h\u1ECDc">
              <img src="/assets/logo-mai.png" alt="Ms. Mai Huynh English" class="eresult-brand-logo" />
              <span class="eresult-brand-text">
                <span class="eresult-brand-title">Ms. Mai Huynh</span>
                <span class="eresult-brand-sub">English</span>
              </span>
            </button>

            <button type="button" id="btn-exam-back-dash" class="eresult-home-pill hidden md:inline-flex">
              <span aria-hidden="true">\u2190</span>
              <span>V\u1EC1 trang ch\u1EE7</span>
            </button>

            <div class="relative md:hidden">
              <button type="button" id="btn-eresult-mobile-menu" class="eresult-menu-btn" aria-label="M\u1EDF menu k\u1EBFt qu\u1EA3" aria-expanded="${h?"true":"false"}">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5" aria-hidden="true">
                  <line x1="4" y1="7" x2="20" y2="7" />
                  <line x1="4" y1="12" x2="20" y2="12" />
                  <line x1="4" y1="17" x2="20" y2="17" />
                </svg>
              </button>
              ${h?`
                <div id="eresult-mobile-dropdown" class="eresult-mobile-dropdown" role="menu">
                  <button type="button" data-eresult-home="1" class="eresult-dropdown-item" role="menuitem">
                    <span aria-hidden="true">\u2190</span>
                    <span>V\u1EC1 trang ch\u1EE7</span>
                  </button>
                  ${c?`<button type="button" data-eresult-lb="${d(a?.id||"")}" class="eresult-dropdown-item" role="menuitem">
                           <span aria-hidden="true">${k.trophy}</span>
                           <span>Xem b\u1EA3ng x\u1EBFp h\u1EA1ng</span>
                         </button>`:""}
                  <button type="button" data-start-exam="${d(a?.id||"")}" class="eresult-dropdown-item" role="menuitem">
                    <span aria-hidden="true">\u21BB</span>
                    <span>L\xE0m l\u1EA1i \u0111\u1EC1 n\xE0y</span>
                  </button>
                </div>
              `:""}
            </div>
          </div>
        </header>
      `}const u=Number(n?.proctorWarnings||0),l=u>=3?"is-danger":u>=1?"is-warn":"",m=n?.unlimitedTime||n?.remainingSec===null?"\u221E Kh\xF4ng gi\u1EDBi h\u1EA1n":hs(n?.remainingSec||0);return`
      <header id="exam-topbar" class="sticky top-0 z-30 bg-white border-b border-slate-200">
        <div class="exam-topbar-inner max-w-6xl mx-auto px-3 sm:px-6 py-1.5 md:py-0 md:h-16 flex flex-wrap md:flex-nowrap items-center justify-between gap-x-2 gap-y-1.5 md:gap-3">
          <div class="exam-topbar-brand order-1 flex items-center gap-2 sm:gap-3 min-w-0 flex-1 py-0">
            ${rs({compactExam:!0})}
            <div class="h-6 w-px bg-slate-200 hidden sm:block shrink-0"></div>
            <div class="min-w-0 flex-1">
              <div class="text-xs sm:text-sm font-extrabold text-ink-navy font-display line-clamp-2 sm:truncate leading-tight">${d(a?.title||"Ph\xF2ng l\xE0m b\xE0i thi")}</div>
              <div class="text-xs text-ink-muted truncate">${d(t.code?`${t.name} \xB7 ${t.code}`:t.name||"H\u1ECDc sinh")}</div>
            </div>
          </div>

          <div class="exam-topbar-actions order-3 md:order-2 w-full md:w-auto flex flex-wrap items-center justify-between md:justify-end gap-1.5 sm:gap-2 shrink-0">
            ${a?.proctorMode==="fullscreen"?`<span id="exam-proctor-pill" class="exam-proctor-pill ${l}" title="Gi\xE1m s\xE1t chuy\u1EC3n tab">\u{1F6E1} Gi\xE1m s\xE1t \xB7 C\u1EA3nh b\xE1o: ${u}</span>`:""}
            <div class="px-2.5 sm:px-3 py-1.5 min-h-[36px] rounded-xl bg-slate-50 border border-slate-200 text-ink-navy font-extrabold text-xs sm:text-sm inline-flex items-center gap-1.5 tabular-nums shrink-0">
              ${k.clock}
              <span id="exam-countdown">${m}</span>
            </div>
            <button type="button" id="btn-toggle-qmap" class="px-2.5 sm:px-3 py-1.5 min-h-[36px] rounded-xl border text-xs font-bold tabular-nums inline-flex items-center justify-center cursor-pointer transition-colors shrink-0 ${e.examShowQMap?"bg-sky-50 border-sky-400 text-brand-red":"bg-white border-slate-200 text-ink-navy hover:border-sky-300"}">
              C\xE2u ${r}/${i}
            </button>
            <button type="button" id="btn-submit-exam" class="btn-cobalt px-3 sm:px-4 py-1.5 sm:py-2 min-h-[36px] rounded-xl text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer shrink-0">
              ${k.send}
              <span>N\u1ED9p b\xE0i</span>
            </button>
          </div>

          <button type="button" id="btn-exit-exam" class="exam-topbar-exit order-2 md:order-3 btn-quiet px-3 py-1.5 sm:py-2 min-h-[36px] rounded-xl text-xs font-bold whitespace-nowrap inline-flex items-center justify-center cursor-pointer shrink-0">
            Tho\xE1t
          </button>
        </div>
      </header>
    `}function Yo(){const t=e.activeExam,n=(e.data?.exams||[]).find(A=>A.id===t?.examId);if(!n)return"";const a=Array.isArray(n.questions)?n.questions:[],i=a.length,r=Yt(t),s=n.showLeaderboard!==!1;if(t.result){const A=t.result,T=Array.isArray(A.details)?A.details:[],M=Number(A.total||T.length||i||0),f=!!(A.scoreHidden||A.revealScore===!1),$=Number(A.correctCount||0),I=Yt(t),E=T.length>0?T.filter(F=>String(F.type||"").toLowerCase()==="tf_group"&&Array.isArray(F.statementDetails)?!F.statementDetails.some(P=>String(P.picked||"").trim()):!String(F.chosen??F.picked??"").trim()).length:Math.max(0,M-I),L=Math.max(0,M-$-E),q=f?"\u2014":Number(A.score||0).toFixed(1).replace(".",","),R=t.resultView==="answers"?"answers":"summary",G=e.currentUser?.role==="teacher"&&!e.previewingAsStudent,O=!!(n.computerLabAutoLogout&&!G&&!t.labAutoLogoutCancelled);if(R==="answers"){const F='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="w-3.5 h-3.5" aria-hidden="true"><polyline points="20 6 9 17 4 12" /></svg>',P='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="w-3.5 h-3.5" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>',_='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="w-3.5 h-3.5" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12" /></svg>';return`
          <div class="eresult-stage is-answers">
            <div class="eresult-answers-wrap">
              <button type="button" id="btn-eresult-back-summary" class="eresult-back-link">
                <span aria-hidden="true">\u2190</span>
                <span>Quay l\u1EA1i k\u1EBFt qu\u1EA3</span>
              </button>

              <h1 class="eresult-answers-heading">\u0110\xE1p \xE1n &amp; l\u1EDDi gi\u1EA3i</h1>
              <p class="eresult-answers-sub tabular-nums">
                ${f?`B\xE0i l\xE0m g\u1ED3m ${M} c\xE2u \xB7 \u0110i\u1EC3m \u0111ang ch\u1EDD gi\xE1o vi\xEAn c\xF4ng b\u1ED1`:`\u0110i\u1EC3m c\u1EE7a em: ${d(q)} \xB7 \u0110\xFAng ${$}/${M} c\xE2u`}
              </p>

              ${A.revealAnswers?`<div class="eresult-q-list">
                      ${T.map((V,K)=>{const ne=String(V.type||"").toLowerCase(),Y=!!(V.isRight??V.isCorrect),se=String(V.question??V.q??"").trim(),te=String(V.explanation??"").trim();if(ne==="tf_group"&&Array.isArray(V.statementDetails)){const Ve=V.statementDetails,Ge=Number(V.correctSubCount||0),it=Number(V.totalSubCount||Ve.length||0),cn=Ve.some(Ae=>String(Ae.picked||"").trim()),On=cn&&Ge>0&&!Y,Ut=!cn,qn=Y?"is-correct":Ut?"is-unanswered":On?"is-partial":"is-wrong",Ht=Y?F:Ut?_:P,ln=Number(V.points||0),Rn=Number(V.earnedPoints||0),Vn=ln>0?` \xB7 +${Rn.toFixed(2).replace(/\.?0+$/,"").replace(".",",")}/${ln.toFixed(2).replace(/\.?0+$/,"").replace(".",",")}\u0111`:"",ft=is({question:se,statements:Ve}),Gn=Ve.map(Ae=>{const dn=!!Ae.isCorrect,un=ss(Ae.picked,ft.trueLabel,ft.falseLabel),mn=ss(Ae.correct,ft.trueLabel,ft.falseLabel);return`
                                  <li class="eresult-tfg-item ${dn?"is-right":"is-wrong"}">
                                    <span class="eresult-tfg-key">${d(String(Ae.key||"a"))})</span>
                                    <span class="eresult-tfg-text">${_e(String(Ae.text||""))}</span>
                                    <span class="eresult-tfg-ans">
                                      ${dn?`<strong class="eresult-ans-correct">${d(un)} \u2713</strong>`:Ae.picked?`<span class="eresult-ans-wrong">${d(un)}</span> \xB7 \u0110\xFAng: <strong class="eresult-ans-correct">${d(mn)}</strong>`:`<span>Ch\u01B0a ch\u1ECDn</span> \xB7 \u0110\xFAng: <strong class="eresult-ans-correct">${d(mn)}</strong>`}
                                    </span>
                                  </li>
                                `}).join("");return`
                              <article class="eresult-q-card">
                                <span class="eresult-status-icon ${qn}" aria-label="${Y?"\u0110\xFAng":Ut?"Ch\u01B0a l\xE0m":"\u0110\xFAng m\u1ED9t ph\u1EA7n / Sai"}">${Ht}</span>
                                <div class="eresult-q-body">
                                  <h2 class="eresult-q-title">C\xE2u ${K+1}. ${_e(se)}</h2>
                                  <p class="eresult-q-choice">\u0110\xFAng <strong class="${Y?"eresult-ans-correct":""}">${Ge}/${it} \xFD</strong>${Vn}</p>
                                  <ul class="eresult-tfg-list">${Gn}</ul>
                                  ${te?`<p class="eresult-q-explain">L\u1EDDi gi\u1EA3i: ${d(te)}</p>`:""}
                                </div>
                              </article>
                            `}const de=String(V.chosen??V.picked??"").trim(),le=!de,at=String(V.correct??"").trim(),ht=Y?"is-correct":le?"is-unanswered":"is-wrong",gt=Y?F:le?_:P,Re=Y?`Em ch\u1ECDn <strong class="eresult-ans-correct">${d(de)}</strong>`:le?`Em ch\u01B0a tr\u1EA3 l\u1EDDi \xB7 \u0110\xE1p \xE1n \u0111\xFAng <strong class="eresult-ans-correct">${d(at)}</strong>`:`Em ch\u1ECDn <strong class="eresult-ans-wrong">${d(de)}</strong> \xB7 \u0110\xE1p \xE1n \u0111\xFAng <strong class="eresult-ans-correct">${d(at)}</strong>`;return`
                            <article class="eresult-q-card">
                              <span class="eresult-status-icon ${ht}" aria-label="${Y?"\u0110\xFAng":le?"Ch\u01B0a l\xE0m":"Sai"}">${gt}</span>
                              <div class="eresult-q-body">
                                <h2 class="eresult-q-title">C\xE2u ${K+1}. ${_e(se)}</h2>
                                <p class="eresult-q-choice">${Re}</p>
                                ${te?`<p class="eresult-q-explain">L\u1EDDi gi\u1EA3i: ${d(te)}</p>`:""}
                              </div>
                            </article>
                          `}).join("")}
                    </div>`:`<div class="eresult-locked-card">
                      <b>C\xF4 Mai \u0111ang t\u1EA1m kh\xF3a \u0111\xE1p \xE1n chi ti\u1EBFt</b> \u0111\u1EC3 c\xE1c b\u1EA1n kh\xE1c trong l\u1EDBp ho\xE0n th\xE0nh b\xE0i thi. Khi c\xF4 m\u1EDF kh\xF3a \u0111\xE1p \xE1n, em s\u1EBD xem \u0111\u01B0\u1EE3c t\u1EEBng c\xE2u \u0111\xFAng/sai v\xE0 l\u1EDDi gi\u1EA3i t\u1EA1i m\u1EE5c <b>\u0110\u1EC1 thi</b>.
                    </div>`}
            </div>
          </div>
        `}const U=O?`
          <div id="lab-autologout-banner" class="exam-notice-banner is-lab mb-5 text-left">
            <span class="text-xs sm:text-sm font-bold">
              \u{1F5A5}\uFE0F Ch\u1EBF \u0111\u1ED9 ph\xF2ng m\xE1y: T\u1EF1 \u0111\u1ED9ng \u0111\u0103ng xu\u1EA5t sau <strong id="lab-autologout-seconds" class="tabular-nums">${Math.max(0,Number(t.labAutoLogoutRemaining??5))}</strong>s \u0111\u1EC3 b\u1EA3o v\u1EC7 t\xE0i kho\u1EA3n.
            </span>
            <button type="button" id="btn-cancel-lab-autologout" class="btn-quiet px-3 py-1.5 min-h-[36px] rounded-xl text-xs font-bold shrink-0 cursor-pointer">
              H\u1EE7y \u0111\u0103ng xu\u1EA5t
            </button>
          </div>
        `:"";return`
        <div class="eresult-stage is-summary">
          ${!f&&A.score>=8?Zo():""}
          <section class="eresult-card" aria-label="K\u1EBFt qu\u1EA3 b\xE0i thi">
            <div class="eresult-eyebrow">\u0110\xC3 HO\xC0N TH\xC0NH B\xC0I THI</div>
            <h1 class="eresult-exam-title">${d(n.title)}</h1>

            ${f?`
                  <div class="exam-notice-banner is-warn my-5 text-left justify-start" id="exam-score-pending-card">
                    <div>
                      <div class="font-extrabold text-sm">\u0110i\u1EC3m s\u1ED1 \u0111ang ch\u1EDD c\xF4ng b\u1ED1</div>
                      <div class="text-xs mt-1 opacity-90">
                        ${n.revealScoreMode==="after_close"?"C\xF4 Mai \u0111\xE3 c\xE0i \u0111\u1EB7t c\xF4ng b\u1ED1 \u0111i\u1EC3m sau khi h\u1EBFt h\u1EA1n l\xE0m b\xE0i. K\u1EBFt qu\u1EA3 s\u1EBD hi\u1EC3n th\u1ECB khi \u0111\u1EC1 thi \u0111\xF3ng.":"C\xF4 Mai \u0111\xE3 t\u1EAFt hi\u1EC3n th\u1ECB \u0111i\u1EC3m t\u1EF1 \u0111\u1ED9ng cho \u0111\u1EC1 thi n\xE0y. B\xE0i l\xE0m c\u1EE7a em \u0111\xE3 \u0111\u01B0\u1EE3c l\u01B0u an to\xE0n."}
                      </div>
                    </div>
                  </div>
                  <p class="eresult-breakdown tabular-nums">
                    <span>\u0110\xE3 n\u1ED9p b\xE0i g\u1ED3m <strong>${M} c\xE2u h\u1ECFi</strong></span>
                  </p>
                `:`
                  <div class="eresult-score-row" aria-label="\u0110i\u1EC3m s\u1ED1 ${d(q)} tr\xEAn 10">
                    <span class="eresult-score-val">${d(q)}</span>
                    <span class="eresult-score-denom">/10</span>
                  </div>

                  <p class="eresult-breakdown tabular-nums">
                    <strong>\u0110\xFAng ${$}/${M} c\xE2u</strong>
                    <span class="eresult-dot-sep">\xB7</span>
                    <span>Sai ${L}</span>
                    <span class="eresult-dot-sep">\xB7</span>
                    <span>Ch\u01B0a l\xE0m ${E}</span>
                  </p>
                `}

            ${U}

            <div class="eresult-actions">
              ${!f||A.revealAnswers?`<button type="button" id="btn-eresult-view-answers" class="eresult-btn-primary">
                       Xem \u0111\xE1p \xE1n
                     </button>`:`<button type="button" id="btn-exam-back-dash-secondary" data-eresult-home="1" class="eresult-btn-primary">
                       V\u1EC1 trang ch\u1EE7
                     </button>`}
              ${s?`<button type="button" id="btn-result-to-leaderboard" data-exam-id="${d(n.id)}" class="eresult-btn-outline">
                       <span class="eresult-trophy-icon" aria-hidden="true">${k.trophy}</span>
                       <span>Xem b\u1EA3ng x\u1EBFp h\u1EA1ng</span>
                     </button>`:""}
            </div>
          </section>
          ${s?`<div class="eresult-leaderboard-wrap">${us(n)}</div>`:""}
        </div>
      `}const c=Array.isArray(t.questionOrder)&&t.questionOrder.length===i?t.questionOrder:Array.from({length:i},(A,T)=>T),u=t.optionOrders&&typeof t.optionOrders=="object"?t.optionOrders:{},l=Array.isArray(n.passages)?n.passages:[],m=new Map(l.filter(A=>A&&A.id).map(A=>[String(A.id),A])),h=e.examShowQMap?`
        <div class="qmap-sheet-wrap">
          <div id="exam-qmap-backdrop" class="qmap-backdrop"></div>
          <div id="exam-qmap-panel" class="${n.mode==="pdf_sheet"?"max-w-6xl":"max-w-3xl"} mx-auto mb-4 surface-panel p-4 sm:p-5">
            <div class="flex items-start justify-between gap-2 mb-3">
              <div class="flex flex-wrap items-center justify-between gap-2 flex-1 min-w-0">
                <div class="text-sm font-extrabold text-ink-navy font-display">B\u1EA3ng theo d\xF5i c\xE2u h\u1ECFi (<span id="qmap-answered-count">${r}</span>/${i})</div>
                <div class="flex items-center gap-3 text-xs text-ink-muted tabular-nums">
                  <span><span class="inline-block w-2.5 h-2.5 rounded bg-brand-red align-middle mr-1"></span>\u0110\xE3 l\xE0m</span>
                  <span><span class="inline-block w-2.5 h-2.5 rounded bg-amber-300 align-middle mr-1"></span>\u0110\xE1nh d\u1EA5u</span>
                  <span><span class="inline-block w-2.5 h-2.5 rounded border border-slate-300 bg-white align-middle mr-1"></span>Ch\u01B0a l\xE0m</span>
                </div>
              </div>
              <button type="button" id="btn-close-qmap" class="md:hidden w-9 h-9 min-h-[36px] rounded-full bg-slate-100 text-ink-navy font-bold inline-flex items-center justify-center shrink-0 cursor-pointer" aria-label="\u0110\xF3ng b\u1EA3ng c\xE2u h\u1ECFi">\u2715</button>
            </div>
            <div class="flex flex-wrap gap-2">
              ${c.map((A,T)=>{const M=a[A];let f="";if(t.flagged?.[A])f="flagged";else if(String(M?.type||"mcq").toLowerCase()==="tf_group"){const $=Qt(M,t.answers?.[A]);f=$.complete?"answered":$.partial?"is-partial":""}else f=String(t.answers?.[A]??"").trim()!==""?"answered":"";return`<button type="button" data-jump-q="${T}" data-qmap-orig="${A}" class="palette-btn ${f}">${T+1}</button>`}).join("")}
            </div>
          </div>
        </div>
      `:"",g=n.audioUrl||n.ttsAudioScript?`
      <div class="mt-3 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2.5 sm:gap-3">
        <div class="text-xs font-bold text-brand-red">File nghe Ti\u1EBFng Anh (Listening Audio)</div>
        ${n.audioUrl?`<audio controls class="w-full max-w-full h-10"><source src="${d(n.audioUrl)}" /></audio>`:`<div class="flex flex-wrap items-center gap-2">
                <button type="button" id="btn-play-exam-tts" class="btn-cobalt px-3.5 py-1.5 min-h-[36px] rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer">
                  ${k.play} <span>Ph\xE1t Audio \u0110\u1EC1 nghe</span>
                </button>
                <button type="button" id="btn-stop-exam-tts" class="btn-quiet px-3 py-1.5 min-h-[36px] rounded-xl text-xs font-bold inline-flex items-center justify-center cursor-pointer">
                  D\u1EEBng
                </button>
              </div>`}
      </div>
    `:"",y=a.some(A=>["fill","tf","tf_group"].includes(String(A?.type||"mcq").toLowerCase())),b=`
      <div class="exam-section-header">
        ${n.hideGroupTitles?"":`<div class="text-xs sm:text-sm font-extrabold text-brand-red uppercase tracking-wide font-display">
                 ${y?"B\xC0I THI TR\u1EF0C TUY\u1EBEN":"PH\u1EA6N I. TR\u1EAEC NGHI\u1EC6M NHI\u1EC0U PH\u01AF\u01A0NG \xC1N L\u1EF0A CH\u1ECCN"}
               </div>`}
        <p class="text-xs sm:text-sm text-ink-muted ${n.hideGroupTitles?"":"mt-1"}">
          Th\xED sinh ho\xE0n th\xE0nh t\u1EEB c\xE2u 1 \u0111\u1EBFn c\xE2u ${i}.${n.shuffleQuestions&&n.mode!=="pdf_sheet"?" Th\u1EE9 t\u1EF1 c\xE2u h\u1ECFi v\xE0 \u0111\xE1p \xE1n \u0111\xE3 \u0111\u01B0\u1EE3c tr\u1ED9n cho l\u01B0\u1EE3t l\xE0m n\xE0y.":""}
        </p>
        ${g}
      </div>
    `,x=["A","B","C","D","E","F"];let w="";const N=c.map((A,T)=>{const M=a[A];if(!M)return"";const f=String(M.passageId||"").trim(),$=f?m.get(f):null;let I="";$&&f!==w?(w=f,I=`
            <div class="exam-passage-box">
              ${!n.hideGroupTitles&&$.title?`<div class="exam-passage-head">
                       <span class="exam-passage-badge">\u0110o\u1EA1n v\u0103n / Ng\u1EEF c\u1EA3nh</span>
                       <h3 class="exam-passage-title">${d($.title)}</h3>
                     </div>`:""}
              <div class="exam-passage-body">${ti($.content||"")}</div>
              ${$.imageUrl?`<img src="${d($.imageUrl)}" alt="H\xECnh minh h\u1ECDa \u0111o\u1EA1n v\u0103n" class="exam-q-media-img" />`:""}
              ${$.audioUrl?`<div class="exam-q-media-audio"><audio controls><source src="${d($.audioUrl)}" /></audio></div>`:""}
            </div>
          `):f||(w="");const E=String(M.type||"mcq").trim().toLowerCase(),L=!!t.flagged?.[A],q=Number(M.points),R=Number.isFinite(q)&&q>0&&!n.hideGroupTitles?`<span class="text-xs font-bold text-ink-muted tabular-nums">(${String(q).replace(".",",")}\u0111)</span>`:"",G=`
          ${M.imageUrl?`<img src="${d(M.imageUrl)}" alt="H\xECnh minh h\u1ECDa c\xE2u ${T+1}" class="exam-q-media-img" />`:""}
          ${M.audioUrl?`<div class="exam-q-media-audio">
                   <span class="text-xs font-bold text-ink-muted">Audio c\xE2u ${T+1}</span>
                   <audio controls><source src="${d(M.audioUrl)}" /></audio>
                 </div>`:""}
        `;let O="";if(E==="fill"){const U=String(t.answers?.[A]??"");O=`
            <div class="my-4 flex items-center gap-3 text-xs font-semibold text-ink-muted">
              <span class="h-px flex-1 bg-slate-200"></span>
              <span>\u0110i\u1EC1n c\xE2u tr\u1EA3 l\u1EDDi ng\u1EAFn g\u1ECDn v\xE0o \xF4 b\xEAn d\u01B0\u1EDBi</span>
              <span class="h-px flex-1 bg-slate-200"></span>
            </div>
            <div>
              <label for="exam-fill-${A}" class="sr-only">Tr\u1EA3 l\u1EDDi c\xE2u ${T+1}</label>
              <input
                id="exam-fill-${A}"
                type="text"
                data-fill-q="${A}"
                data-display-idx="${T}"
                value="${d(U)}"
                placeholder="Nh\u1EADp \u0111\xE1p \xE1n c\u1EE7a em..."
                class="exam-fill-input"
                autocomplete="off"
              />
            </div>
          `}else if(E==="tf_group"){const U=Array.isArray(M.statements)?M.statements:[],F=t.answers?.[A]&&typeof t.answers[A]=="object"?t.answers[A]:{},P=Qt(M,F),{trueLabel:_,falseLabel:V}=is(M);O=`
            <div class="my-4 flex items-center gap-3 text-xs font-semibold text-ink-muted">
              <span class="h-px flex-1 bg-slate-200"></span>
              <span>Ch\u1ECDn ${d(_)} / ${d(V)} cho t\u1EEBng \xFD \xB7 <strong class="text-ink-navy tabular-nums" data-tfg-progress="${A}">${P.answered}/${P.total} \xFD</strong></span>
              <span class="h-px flex-1 bg-slate-200"></span>
            </div>
            <div class="exam-tfg-list">
              ${U.map((K,ne)=>{const Y=String(K?.key||String.fromCharCode(97+ne)).toLowerCase(),se=String(F[Y]??F[Y.toUpperCase()]??"").trim().toUpperCase(),te=se==="TRUE",de=se==="FALSE";return`
                    <div class="exam-tfg-row" data-tfg-row="${A}-${Y}">
                      <div class="exam-tfg-stem">
                        <span class="exam-tfg-key">${d(Y)})</span>
                        <span class="exam-tfg-text">${_e(String(K?.text||""))}</span>
                      </div>
                      <div class="exam-tfg-actions" role="group" aria-label="Ch\u1ECDn ${d(_)} ho\u1EB7c ${d(V)} cho \xFD ${d(Y)}">
                        <button
                          type="button"
                          data-pick-tfg-q="${A}"
                          data-pick-tfg-key="${d(Y)}"
                          data-pick-tfg-val="TRUE"
                          data-display-idx="${T}"
                          class="exam-tfg-choice is-true ${te?"is-selected":""}"
                        >${d(_)}</button>
                        <button
                          type="button"
                          data-pick-tfg-q="${A}"
                          data-pick-tfg-key="${d(Y)}"
                          data-pick-tfg-val="FALSE"
                          data-display-idx="${T}"
                          class="exam-tfg-choice is-false ${de?"is-selected":""}"
                        >${d(V)}</button>
                      </div>
                    </div>
                  `}).join("")}
            </div>
          `}else if(E==="tf"){const U=Array.isArray(M.options)&&M.options.length>=2?M.options.slice(0,2):["A. \u0110\xFAng","B. Sai"],F=t.answers?.[A];O=`
            <div class="my-4 flex items-center gap-3 text-xs font-semibold text-ink-muted">
              <span class="h-px flex-1 bg-slate-200"></span>
              <span>Ch\u1ECDn \u0110\xFAng ho\u1EB7c Sai</span>
              <span class="h-px flex-1 bg-slate-200"></span>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              ${["A","B"].map((P,_)=>{const V=String(U[_]||(_===0?"\u0110\xFAng":"Sai")).replace(/^[A-F][.)]\s*/i,"");return`
                    <button type="button" data-pick-q="${A}" data-pick-opt="${P}" data-display-idx="${T}" class="exam-sheet-option ${F===P?"is-selected":""}">
                      <span class="exam-option-badge">${P}</span>
                      <span class="text-sm leading-snug min-w-0 flex-1 break-words">${_e(V)}</span>
                    </button>
                  `}).join("")}
            </div>
          `}else{const U=Array.isArray(M.options)&&M.options.length>=2?M.options.slice(0,6):["A","B","C","D"],F=Array.isArray(u[A])&&u[A].length===U.length?u[A]:Array.from({length:U.length},(_,V)=>V),P=t.answers?.[A];O=`
            <div class="my-4 flex items-center gap-3 text-xs font-semibold text-ink-muted">
              <span class="h-px flex-1 bg-slate-200"></span>
              <span>Ch\u1ECDn m\u1ED9t \u0111\xE1p \xE1n \u0111\xFAng</span>
              <span class="h-px flex-1 bg-slate-200"></span>
            </div>
            <div class="${n.mode==="pdf_sheet"?"grid grid-cols-2 sm:grid-cols-4 gap-2.5":"space-y-2.5"}">
              ${F.map((_,V)=>{const K=x[V]||String(V+1),ne=x[_]||K,se=String(U[_]??ne).replace(/^[A-F][.)]\s*/i,"");return`
                    <button type="button" data-pick-q="${A}" data-pick-opt="${ne}" data-display-idx="${T}" class="exam-sheet-option ${P===ne?"is-selected":""}">
                      <span class="exam-option-badge">${K}</span>
                      <span class="text-sm leading-snug min-w-0 flex-1 break-words">${_e(se)}</span>
                    </button>
                  `}).join("")}
            </div>
          `}return`
          ${I}
          <div id="q-card-${T}" class="exam-q-card">
            <div class="flex items-center justify-between gap-3">
              <div class="flex items-center gap-2">
                <span class="text-sm sm:text-base font-extrabold text-ink-navy font-display tabular-nums">C\xE2u ${T+1}</span>
                ${R}
              </div>
              <button type="button" data-flag-q="${A}" class="inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 min-h-[36px] rounded-lg text-xs font-bold shrink-0 cursor-pointer transition-colors ${L?"bg-amber-100 text-amber-900 border border-amber-300":"text-ink-muted hover:bg-slate-100"}">
                ${k.flag}
                <span>${L?"\u0110\xE3 \u0111\xE1nh d\u1EA5u":"\u0110\xE1nh d\u1EA5u"}</span>
              </button>
            </div>
            <div class="mt-2.5 text-sm sm:text-[15px] font-bold text-ink-navy leading-relaxed break-words min-w-0">${_e(M.question)}</div>
            ${G}
            ${O}
          </div>
        `}).join(""),j=n.mode==="pdf_sheet"?`
      <div class="surface-panel p-3.5 sm:p-5 lg:sticky lg:top-20 max-h-[78dvh] overflow-y-auto min-w-0">
        <div class="text-xs font-extrabold text-brand-red mb-3">\u0110\u1EC1 thi g\u1ED1c</div>
        ${n.fileUrl?n.fileType==="IMAGE"?`<img src="${d(n.fileUrl)}" alt="\u0110\u1EC1 thi" class="w-full rounded-xl border" />`:`<iframe src="${d(n.fileUrl)}" class="w-full h-[42dvh] sm:h-[66dvh] rounded-xl border" title="\u0110\u1EC1 thi PDF"></iframe>`:n.pdfInlineHtml||'<p class="text-sm text-ink-muted">Kh\xF4ng c\xF3 file xem tr\u01B0\u1EDBc.</p>'}
      </div>
    `:"";return`
      <div class="py-4 sm:py-6 px-3 sm:px-6">
        ${h}
        ${n.mode==="pdf_sheet"?`
          <div class="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div class="lg:col-span-6">${j}</div>
            <div class="lg:col-span-6 space-y-4">
              ${b}
              ${N}
            </div>
          </div>
        `:`
          <div class="max-w-3xl mx-auto space-y-4">
            ${b}
            ${N}
          </div>
        `}
      </div>
    `}function gs(){return{appState:e,render:S,saveState:Te,showToast:H,openModal:Se,closeModal:ie,openConfirmModal:Ee,uploadFileToServer:Mn,escapeHtml:d,formatExamQuestionHtml:_e,formatExamPassageHtml:ti,formatScore:Ke,formatTargetClassLabel:Ye,openExamLobby:Dt,startExam:_n,apiFetch:va,persistSession:W,ICONS:k,navigateToGradesExam:Ao}}function fs(){return{appState:e,render:S,saveState:Te,loadState:Gt,showToast:H,openModal:Se,closeModal:ie,openConfirmModal:Ee,escapeHtml:d,apiFetch:va,ICONS:k}}async function bs(t){if(!t)throw new Error("Ch\u01B0a ch\u1ECDn file HTML ho\u1EB7c ZIP.");const n=xe(t.name);if(n===".zip")return Ba(t);if(n===".html"||n===".htm")return Ma(t);throw new Error("Ch\u1EC9 h\u1ED7 tr\u1EE3 file .html, .htm ho\u1EB7c g\xF3i .zip ch\u1EE9a file HTML.")}async function vs(t,n){if(!t||!Array.isArray(t.files)||t.files.length===0)throw new Error("G\xF3i HTML kh\xF4ng h\u1EE3p l\u1EC7.");const a=`app-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`,i=t.entryFile||"index.html",r=i.split("/").filter(Boolean).map(s=>encodeURIComponent(s)).join("/")||"index.html";try{await La(a,t.files,n)}catch(s){throw Nt({appKey:a}).catch(()=>{}),s}return{appKey:a,url:`/html-apps/${a}/${r}`,entryFile:i,bundleFileCount:t.files.length,totalBytes:t.totalBytes,isHtmlApp:!0}}async function ec(t,n){const a=await bs(t);return{...await vs(a,n),fileName:a.fileName||t.name,fileSize:Be(a.totalBytes)}}function ys(){return{appState:e,render:S,showToast:H,openConfirmModal:Ee,escapeHtml:d,apiFetch:va,ICONS:k,formatAppBundleSize:Be,suggestTitleFromFilename:$i,getFileExtLower:xe,prepareHtmlAppBundle:bs,uploadHtmlAppBundle:vs,prepareAndUploadHtmlFile:ec,deleteHtmlAppBundle:Nt}}function tc(){const t=[{key:"students",label:"1. Qu\u1EA3n l\xFD t\xE0i kho\u1EA3n",shortLabel:"T\xE0i kho\u1EA3n",icon:k.users},{key:"materials",label:"2. T\u1EA3i T\xE0i li\u1EC7u l\xEAn",shortLabel:"T\xE0i li\u1EC7u",icon:k.folder},{key:"exams",label:"3. T\u1EA3i \u0110\u1EC1 thi & \u0110\xE1p \xE1n",shortLabel:"\u0110\u1EC1 thi",icon:k.exam},{key:"courses",label:"4. Kh\xF3a h\u1ECDc",shortLabel:"Kh\xF3a h\u1ECDc",icon:k.gradCap},{key:"grades",label:"5. B\u1EA3ng \u0111i\u1EC3m",shortLabel:"B\u1EA3ng \u0111i\u1EC3m",icon:k.clipboard},{key:"publicHtml",label:"6. Th\u01B0 vi\u1EC7n m\u1EDF",shortLabel:"Th\u01B0 vi\u1EC7n",icon:k.globe}],n={students:"Qu\u1EA3n l\xFD t\xE0i kho\u1EA3n",materials:"Qu\u1EA3n l\xFD Kho T\xE0i li\u1EC7u",exams:"T\u1EA3i \u0110\u1EC1 thi & \u0110\xE1p \xE1n",courses:"Qu\u1EA3n l\xFD Kh\xF3a h\u1ECDc",grades:"B\u1EA3ng \u0111i\u1EC3m & L\u1ECDc b\xE0i thi",publicHtml:"Th\u01B0 vi\u1EC7n HTML Trang ch\u1EE7"},a=(e.data.students||[]).length,i=(e.data.exams||[]).length,r=(e.data.submissions||[]).length,s=nc();return cs({role:"teacher",navAttr:"data-teacher-tab",navItems:t,activeKey:e.teacherTab,topTitle:n[e.teacherTab]||"C\u1ED5ng Qu\u1EA3n L\xFD Gi\xE1o Vi\xEAn",topBadge:`${a} HS \xB7 ${i} \u0110\u1EC1 \xB7 ${r} N\u1ED9p`,userLabel:"Gi\xE1o vi\xEAn \xB7 COMAI",contentHtml:s})}function nc(){const n=`
      <datalist id="teacher-classes-datalist">
        ${Pe().map(h=>`<option value="${d(h)}"></option>`).join("")}
      </datalist>
    `;if(e.teacherTab==="students")return!e.accountsStudio&&B.MS_MAI_ACCOUNTS_STUDIO&&(e.accountsStudio=B.MS_MAI_ACCOUNTS_STUDIO.createInitialState()),B.MS_MAI_ACCOUNTS_STUDIO&&typeof B.MS_MAI_ACCOUNTS_STUDIO.render=="function"?B.MS_MAI_ACCOUNTS_STUDIO.render(fs()):'<div class="p-6 text-sm text-ink-muted">\u0110ang t\u1EA3i Qu\u1EA3n l\xFD t\xE0i kho\u1EA3n...</div>';if(e.teacherTab==="materials"){const h=e.data.materials||[],g=Pe(),y=Array.isArray(e.materialSelectedClasses)?e.materialSelectedClasses.filter(A=>g.includes(A)):[],b=y.length===0,x=e.materialUploadStep===2&&e.materialUploadMode?2:1,w=e.materialUploadMode,N=w==="html"?"D\xE1n m\xE3 HTML":w==="drive"?"Link Google Drive":"Ch\u1ECDn file";let j="";if(x===1)j=`
          <input id="mat-file-input" type="file" accept=".html,.htm,.zip,.pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.mp3,.wav,.ogg,.m4a,.aac,.mp4,.webm,.mov,video/mp4,video/webm,video/quicktime,.png,.jpg,.jpeg,.webp,.gif,.txt,.md,.csv" class="sr-only" />
          ${e.materialStepError?`<div id="mat-step1-error" role="alert" class="mat-error-banner mb-4">${d(e.materialStepError)}</div>`:""}
          <div class="mat-step-cards-grid">
            <div id="mat-dropzone-card" class="mat-step-card is-dropzone" data-mat-dropzone="1">
              <div class="mat-step-icon-wrap is-file" aria-hidden="true">${k.upload}</div>
              <div class="mat-step-card-copy">
                <h3 class="mat-step-card-title">T\u1EA3i file t\u1EEB m\xE1y</h3>
                <p class="mat-step-card-desc">PDF \xB7 Word \xB7 Video MP4 \xB7 MP3 \xB7 \u1EA2nh \xB7 HTML \xB7 ZIP</p>
              </div>
              <button type="button" id="btn-mat-choose-file" class="btn-cobalt mat-step-card-btn">Ch\u1ECDn file</button>
            </div>

            <div class="mat-step-card">
              <div class="mat-step-icon-wrap is-html" aria-hidden="true">${k.codeTag}</div>
              <div class="mat-step-card-copy">
                <h3 class="mat-step-card-title">D\xE1n m\xE3 HTML</h3>
                <p class="mat-step-card-desc">D\xE1n tr\u1EF1c ti\u1EBFp \u0111o\u1EA1n m\xE3 b\xE0i h\u1ECDc ho\u1EB7c \u1EE9ng d\u1EE5ng</p>
              </div>
              <button type="button" id="btn-mat-choose-html" class="btn-cobalt mat-step-card-btn">D\xE1n m\xE3</button>
            </div>

            <div class="mat-step-card">
              <div class="mat-step-icon-wrap is-drive" aria-hidden="true">${k.googleDrive}</div>
              <div class="mat-step-card-copy">
                <h3 class="mat-step-card-title">Link Google Drive</h3>
                <p class="mat-step-card-desc">D\xE1n link t\xE0i li\u1EC7u \u0111\xE3 c\xF3 tr\xEAn Drive</p>
              </div>
              <button type="button" id="btn-mat-choose-drive" class="btn-cobalt mat-step-card-btn">D\xE1n link</button>
            </div>
          </div>
        `;else{let A="";if(w==="file"){const M=me,f=M?xe(M.name):"",$=f===".html"||f===".htm"||f===".zip",I=$?"HTML APP":(f.replace(/^\./,"")||"FILE").toUpperCase(),E=M?Be(M.size):"",L=ae?.error||e.materialStepError,q=$&&!ae&&!L,R=je?je.pct:L?0:q?35:100,G=je?je.text:q?"\u0110ang ph\xE2n t\xEDch g\xF3i \u1EE9ng d\u1EE5ng HTML...":`${E} \xB7 \u0110\xE3 t\u1EA3i xong \u2713`,O=ae?.htmlEntries||[],U=$&&ae&&!ae.error?`
                <div class="mt-2 pt-2 border-t border-emerald-200/70 flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
                  <span>G\xF3i \u1EE9ng d\u1EE5ng: <b>${(ae.files||[]).length}</b> file${ae.strippedWrapper?` \xB7 \u0110\xE3 g\u1EE1 th\u01B0 m\u1EE5c <code>${d(ae.strippedWrapper)}/</code>`:""}</span>
                  ${O.length>1?`<div class="flex items-center gap-2">
                          <label for="mat-html-entry-select" class="font-bold text-ink-navy">Trang \u0111\u1EA7u:</label>
                          <select id="mat-html-entry-select" class="px-2.5 py-1.5 min-h-[36px] rounded-lg border border-slate-200 bg-white text-xs font-semibold">
                            ${O.map(F=>`<option value="${d(F)}" ${F===ae.entryFile?"selected":""}>${d(F)}</option>`).join("")}
                          </select>
                        </div>`:`<span>Trang \u0111\u1EA7u: <code class="font-mono font-bold text-ink-navy">${d(ae.entryFile||"index.html")}</code></span>`}
                </div>
              `:"";A=`
            <input id="mat-file-input" type="file" accept=".html,.htm,.zip,.pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.mp3,.wav,.ogg,.m4a,.aac,.mp4,.webm,.mov,video/mp4,video/webm,video/quicktime,.png,.jpg,.jpeg,.webp,.gif,.txt,.md,.csv" class="sr-only" />
            ${L?`
                  <div class="mat-source-card is-error" data-mat-dropzone="1">
                    <div class="flex flex-wrap items-center justify-between gap-3">
                      <div class="min-w-0 flex-1">
                        <div class="text-sm font-bold text-rose-800">Kh\xF4ng th\u1EC3 d\xF9ng t\u1EC7p n\xE0y</div>
                        <div class="text-xs text-rose-700 mt-0.5">${d(L)}</div>
                      </div>
                      <button type="button" id="btn-mat-change-file" class="mat-secondary-pill-btn">\u0110\u1ED5i file</button>
                    </div>
                  </div>
                `:`
                  <div class="mat-source-card is-ready" data-mat-dropzone="1">
                    <div class="flex flex-wrap sm:flex-nowrap items-center justify-between gap-3">
                      <div class="flex items-center gap-3 min-w-0 flex-1">
                        <span class="${$?"html-app-badge":"mat-type-badge"} px-2.5 py-1 rounded-lg text-xs font-extrabold shrink-0">${d(I)}</span>
                        <div class="min-w-0 flex-1">
                          <div class="text-sm font-extrabold text-ink-navy truncate">${d(M?.name||"T\u1EC7p \u0111\xE3 ch\u1ECDn")}</div>
                          <div id="mat-source-file-status" class="text-xs font-semibold text-ink-muted mt-0.5 tabular-nums">${d(G)}</div>
                        </div>
                      </div>
                      <button type="button" id="btn-mat-change-file" class="mat-secondary-pill-btn shrink-0">\u0110\u1ED5i file</button>
                    </div>
                    <div class="mat-source-progress-track mt-3" aria-hidden="true">
                      <div id="mat-html-progress-bar" class="mat-source-progress-fill" style="width:${Math.max(0,Math.min(100,R))}%"></div>
                    </div>
                    ${U}
                  </div>
                `}
          `}else if(w==="html"){const M=Ai(e.materialHtmlCode);A=`
            <div class="space-y-2">
              <label for="mat-html-code-input" class="block text-xs sm:text-sm font-bold text-ink-navy">M\xE3 HTML</label>
              <textarea
                id="mat-html-code-input"
                rows="7"
                placeholder="<!-- d\xE1n m\xE3 HTML v\xE0o \u0111\xE2y -->&#10;&lt;!DOCTYPE html&gt;&#10;&lt;html lang=&quot;vi&quot;&gt;&#10;  &lt;head&gt;&lt;title&gt;Flashcard Unit 1&lt;/title&gt;&lt;/head&gt;&#10;  &lt;body&gt;...&lt;/body&gt;&#10;&lt;/html&gt;"
                class="mat-code-editor w-full"
              >${d(e.materialHtmlCode||"")}</textarea>
              <div class="flex flex-wrap items-center gap-2 text-xs text-ink-muted">
                <span id="mat-html-line-status" class="tabular-nums font-semibold ${M>0?"text-emerald-700":""}">${M>0?`\u0110\xE3 nh\u1EADn ${M.toLocaleString("vi-VN")} d\xF2ng m\xE3 \u2713`:"Ch\u01B0a c\xF3 m\xE3 HTML"}</span>
                <span aria-hidden="true">\xB7</span>
                <button type="button" id="btn-mat-switch-source" class="mat-inline-link-btn min-h-[32px] px-1">\u0110\u1ED5i c\xE1ch \u0111\u0103ng</button>
              </div>
            </div>
          `}else if(w==="drive"){const M=At(e.materialDriveUrl);if(e.materialDriveConfirmed&&M.valid)A=`
              <div class="space-y-1.5">
                <div class="mat-source-card is-ready">
                  <div class="flex flex-wrap sm:flex-nowrap items-center justify-between gap-3">
                    <div class="flex items-center gap-3 min-w-0 flex-1">
                      <span class="mat-drive-icon-box shrink-0" aria-hidden="true">${k.googleDrive}</span>
                      <div class="min-w-0 flex-1">
                        <div class="text-sm font-extrabold text-ink-navy">Link Google Drive</div>
                        <div class="text-xs font-semibold text-ink-muted truncate mt-0.5">${d(Ii(M.url))} \xB7 \u0110\xE3 nh\u1EADn link \u2713</div>
                      </div>
                    </div>
                    <button type="button" id="btn-mat-edit-drive" class="mat-secondary-pill-btn shrink-0">\u0110\u1ED5i link</button>
                  </div>
                </div>
                <p class="text-xs text-ink-muted">Nh\u1EAFc nh\u1ECF: c\u1EA7n \u0111\u1EB7t quy\u1EC1n chia s\u1EBB tr\xEAn Drive l\xE0 <b>"B\u1EA5t k\u1EF3 ai c\xF3 \u0111\u01B0\u1EDDng li\xEAn k\u1EBFt"</b>.</p>
              </div>
            `;else{const $=String(e.materialDriveUrl||"").trim()&&!M.valid?M.error:"";A=`
              <div class="mat-drive-entry-card space-y-2.5">
                <div class="flex items-center justify-between gap-2">
                  <label for="mat-drive-url-input" class="text-xs sm:text-sm font-bold text-ink-navy inline-flex items-center gap-2">
                    ${k.googleDrive}
                    <span>Link Google Drive</span>
                  </label>
                  <button type="button" id="btn-mat-switch-source" class="mat-inline-link-btn text-xs">\u0110\u1ED5i c\xE1ch \u0111\u0103ng</button>
                </div>
                <div class="flex flex-col sm:flex-row gap-2">
                  <input
                    id="mat-drive-url-input"
                    type="url"
                    value="${d(e.materialDriveUrl||"")}"
                    placeholder="https://drive.google.com/file/d/.../view"
                    class="flex-1 px-3.5 py-2.5 min-h-[44px] rounded-xl border border-slate-200 bg-white text-sm min-w-0"
                  />
                  <button type="button" id="btn-mat-confirm-drive" class="btn-cobalt px-4 py-2 min-h-[44px] rounded-xl text-xs font-bold shrink-0 cursor-pointer">X\xE1c nh\u1EADn link</button>
                </div>
                <div id="mat-drive-url-error" role="alert" class="mat-inline-error ${$?"":"hidden"}">${d($)}</div>
                <p class="text-xs text-ink-muted">Ch\u1EA5p nh\u1EADn link t\u1EEB <code>drive.google.com</code> ho\u1EB7c <code>docs.google.com</code>. C\u1EA7n b\u1EADt quy\u1EC1n chia s\u1EBB <b>"B\u1EA5t k\u1EF3 ai c\xF3 \u0111\u01B0\u1EDDng li\xEAn k\u1EBFt"</b>.</p>
              </div>
            `}}const T=Ta();j=`
          <form id="teacher-upload-material-form" class="mat-step2-form space-y-4 mt-4" novalidate>
            ${A}

            <div>
              <label for="mat-title-input" class="block text-xs sm:text-sm font-bold text-ink-navy mb-1.5">T\xEAn t\xE0i li\u1EC7u</label>
              <input
                id="mat-title-input"
                type="text"
                value="${d(e.materialTitle||"")}"
                placeholder="${w==="html"?"VD: Flashcard T\u1EEB v\u1EF1ng Unit 1":w==="drive"?"VD: T\xE0i li\u1EC7u \xF4n t\u1EADp Unit 5":"Nh\u1EADp t\xEAn t\xE0i li\u1EC7u hi\u1EC3n th\u1ECB cho h\u1ECDc sinh..."}"
                class="w-full px-3.5 py-2.5 min-h-[44px] rounded-xl border border-slate-200 bg-white text-sm"
                required
              />
            </div>

            <div>
              <label for="mat-cat-input" class="block text-xs sm:text-sm font-bold text-ink-navy mb-1.5">Ph\xE2n lo\u1EA1i</label>
              <select id="mat-cat-input" class="w-full px-3.5 py-2.5 min-h-[44px] rounded-xl border border-slate-200 bg-white text-sm">
                ${Ei.map(M=>`<option value="${d(M)}" ${e.materialCategory===M?"selected":""}>${d(M)}</option>`).join("")}
              </select>
            </div>

            <div>
              <span id="mat-class-group-label" class="block text-xs sm:text-sm font-bold text-ink-navy mb-1.5">D\xE0nh cho l\u1EDBp</span>
              <div role="group" aria-labelledby="mat-class-group-label" class="flex flex-wrap gap-2 mob-chip-rail">
                <button
                  type="button"
                  data-mat-class-pick="ALL"
                  aria-pressed="${b?"true":"false"}"
                  class="mat-class-chip ${b?"is-active":""}"
                >
                  T\u1EA5t c\u1EA3 l\u1EDBp
                </button>
                ${g.map(M=>{const f=y.includes(M);return`
                      <button
                        type="button"
                        data-mat-class-pick="${d(M)}"
                        aria-pressed="${f?"true":"false"}"
                        class="mat-class-chip ${f?"is-active":""}"
                      >
                        ${d(M)}
                      </button>
                    `}).join("")}
              </div>
            </div>

            <div>
              <button
                type="button"
                id="btn-mat-toggle-notes"
                aria-expanded="${e.materialShowNotes?"true":"false"}"
                class="mat-inline-link-btn min-h-[44px] inline-flex items-center gap-1.5 text-sm font-bold"
              >
                ${e.materialShowNotes?"\u2212 \u1EA8n ghi ch\xFA b\u1ED5 sung":"+ Th\xEAm ghi ch\xFA ho\u1EB7c link (kh\xF4ng b\u1EAFt bu\u1ED9c)"}
              </button>
              <div id="mat-notes-collapse" class="${e.materialShowNotes?"mt-2":"hidden"}">
                <label for="mat-text-input" class="block text-xs font-bold text-ink-muted mb-1">Ghi ch\xFA ho\u1EB7c link b\u1ED5 sung</label>
                <textarea
                  id="mat-text-input"
                  rows="2"
                  placeholder="Ghi ch\xFA ng\u1EAFn cho h\u1ECDc sinh ho\u1EB7c link tham kh\u1EA3o th\xEAm..."
                  class="w-full px-3.5 py-2.5 min-h-[44px] rounded-xl border border-slate-200 bg-white text-sm"
                >${d(e.materialNotes||"")}</textarea>
              </div>
            </div>

            <div id="mat-submit-error" role="alert" class="mat-error-banner ${e.materialStepError?"":"hidden"}">${d(e.materialStepError||"")}</div>

            <div class="pt-1 space-y-2.5">
              <button
                type="submit"
                id="mat-submit-btn"
                ${T?"":"disabled"}
                class="btn-cobalt mat-submit-cta w-full py-3 min-h-[46px] rounded-full text-sm font-extrabold inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                ${k.upload}
                <span>${St?"\u0110ang t\u1EA3i l\xEAn...":"\u0110\u0103ng t\xE0i li\u1EC7u cho h\u1ECDc sinh"}</span>
              </button>
              <div class="text-center">
                <button type="button" id="btn-mat-cancel-wizard" class="mat-cancel-btn min-h-[44px] px-6 rounded-full text-sm font-bold cursor-pointer">
                  H\u1EE7y
                </button>
              </div>
            </div>
          </form>
        `}return`
        <div class="space-y-4 sm:space-y-6">
          <section class="surface-panel p-4 sm:p-6 min-w-0" aria-label="\u0110\u0103ng t\xE0i li\u1EC7u v\xE0 \u1EE9ng d\u1EE5ng m\u1EDBi">
            <div class="mb-4 mob-hide">
              <h2 class="text-lg sm:text-xl font-extrabold text-ink-navy font-display">T\u1EA3i T\xE0i li\u1EC7u &amp; \u1EE8ng d\u1EE5ng HTML l\xEAn</h2>
              ${x===1?'<p class="text-xs sm:text-sm text-ink-muted mt-0.5">Ch\u1ECDn c\xE1ch \u0111\u01B0a t\xE0i li\u1EC7u l\xEAn.</p>':""}
            </div>

            <nav class="mat-stepper" aria-label="Ti\u1EBFn tr\xECnh \u0111\u0103ng t\xE0i li\u1EC7u">
              <div class="mat-step-item">
                <span class="mat-step-num ${x===2?"is-done":"is-active"}" aria-hidden="true">${x===2?k.check:"1"}</span>
                <span class="mat-step-label ${x===2?"is-done":"is-active"}">${x===2?d(N):"Ch\u1ECDn c\xE1ch \u0111\u0103ng"}</span>
              </div>
              <div class="mat-step-line ${x===2?"is-done":""}" aria-hidden="true"></div>
              <div class="mat-step-item">
                <span class="mat-step-num ${x===2?"is-active":""}" aria-hidden="true">2</span>
                <span class="mat-step-label ${x===2?"is-active":""}">\u0110i\u1EC1n th\xF4ng tin</span>
              </div>
            </nav>

            ${j}
          </section>

          <section class="surface-panel p-4 sm:p-6 min-w-0" aria-label="Danh s\xE1ch t\xE0i li\u1EC7u \u0111\xE3 \u0111\u0103ng">
            <div class="flex flex-wrap items-center justify-between gap-3 mb-4">
              <h2 class="text-base sm:text-lg font-extrabold text-ink-navy tabular-nums font-display">T\xE0i li\u1EC7u \u0111\xE3 \u0111\u0103ng (${h.length})</h2>
              ${h.length>5?`
                    <div class="w-full sm:w-72">
                      <label for="teacher-mat-search-input" class="sr-only">T\xECm theo t\xEAn t\xE0i li\u1EC7u</label>
                      <input
                        id="teacher-mat-search-input"
                        type="search"
                        value="${d(e.teacherMaterialSearch||"")}"
                        placeholder="T\xECm theo t\xEAn t\xE0i li\u1EC7u..."
                        class="w-full px-3.5 py-2 min-h-[44px] rounded-full border border-slate-200 bg-white text-sm"
                      />
                    </div>
                  `:""}
            </div>
            <div id="teacher-materials-list" class="space-y-3">
              ${ds(h,e.teacherMaterialSearch)}
            </div>
          </section>
        </div>
      `}if(e.teacherTab==="exams")return B.MS_MAI_EXAM_STUDIO&&typeof B.MS_MAI_EXAM_STUDIO.render=="function"?B.MS_MAI_EXAM_STUDIO.render(gs()):'<div class="surface-panel p-6 text-sm text-ink-muted">\u0110ang t\u1EA3i tr\xECnh qu\u1EA3n l\xFD \u0111\u1EC1 thi...</div>';if(e.teacherTab==="courses"){const h=Array.isArray(e.data?.courses)?e.data.courses:[];if((e.courseSubTab==="editor"?"editor":"list")==="list"){if(e.courseJourneyCourseId=null,e.courseJourneyPreviewMode=!1,e.isLoading)return`
            <div class="cadmin-shell">
              <div class="cadmin-empty-state" role="status" aria-live="polite">
                <div class="html-app-spinner" aria-hidden="true"></div>
                <p class="cadmin-empty-title">\u0110ang t\u1EA3i danh s\xE1ch kh\xF3a h\u1ECDc...</p>
              </div>
            </div>
          `;if(h.length===0)return`
            <div class="cadmin-shell">
              <div class="cadmin-list-header">
                <div class="mob-hide">
                  <h1 class="cadmin-list-title">Kh\xF3a h\u1ECDc hi\u1EC7n c\xF3 (0)</h1>
                  <p class="cadmin-list-sub">T\u1EA1o kh\xF3a h\u1ECDc theo ch\u1EE7 \u0111\u1EC1, g\u1EAFn \u0111\u1EC1 thi t\u1EF1 \u0111\u1ED9ng v\xE0 theo d\xF5i ti\u1EBFn \u0111\u1ED9 h\u1ECDc sinh.</p>
                </div>
                <button type="button" id="btn-header-create-course" class="cadmin-btn-primary">
                  ${k.plus}
                  <span>T\u1EA1o kh\xF3a h\u1ECDc m\u1EDBi</span>
                </button>
              </div>
              <div class="cadmin-empty-state">
                <div class="cadmin-empty-icon" aria-hidden="true">${k.gradCapOutline}</div>
                <h2 class="cadmin-empty-title">Ch\u01B0a c\xF3 kh\xF3a h\u1ECDc n\xE0o</h2>
                <p class="cadmin-empty-desc">Nh\u1EA5n <b>T\u1EA1o kh\xF3a h\u1ECDc m\u1EDBi</b> \u1EDF g\xF3c tr\xEAn \u0111\u1EC3 x\xE2y d\u1EF1ng c\xE1c ch\u1EE7 \u0111\u1EC1 b\xE0i gi\u1EA3ng, t\xE0i li\u1EC7u, \u0111\u1EC1 thi v\xE0 giao cho l\u1EDBp h\u1ECDc.</p>
              </div>
            </div>
          `;const $=h.map(I=>{const E=fe(I),L=Hi(E),q=E.status==="published",R=L.selectedClasses.length===0?"T\u1EA5t c\u1EA3 l\u1EDBp":`L\u1EDBp ${L.selectedClasses.join(", ")}`,G=Wt.find(U=>U.key===E.gradient)||Wt[0],O=E.coverImage?`<img src="${d(E.coverImage)}" alt="${d(E.title)}" />`:k.gradCapOutline;return`
              <article class="cadmin-course-card" data-open-course="${d(E.id)}">
                <div class="cadmin-course-card-top">
                  <div class="cadmin-course-card-icon" style="${E.coverImage?"":`background:${G.css};`}" aria-hidden="true">${O}</div>
                  <div class="cadmin-course-card-body">
                    <h2 class="cadmin-course-card-title">${d(E.title||"Kh\xF3a h\u1ECDc ch\u01B0a \u0111\u1EB7t t\xEAn")}</h2>
                    ${E.subtitle?`<p class="cadmin-course-card-sub">${d(E.subtitle)}</p>`:""}
                  </div>
                </div>
                <div class="cadmin-course-card-meta">
                  <span class="cadmin-status-pill ${q?"is-published":"is-draft"}">${q?"\u0110\xE3 xu\u1EA5t b\u1EA3n":"B\u1EA3n nh\xE1p"}</span>
                  <span class="cadmin-chip is-muted">${d(R)}</span>
                  <span class="cadmin-chip is-muted tabular-nums">${L.totalUnits} ch\u1EE7 \u0111\u1EC1 \xB7 ${L.totalItems} m\u1EE5c</span>
                </div>
                <div class="cadmin-course-card-foot">
                  <span class="tabular-nums font-semibold">${L.studentCount} h\u1ECDc sinh \xB7 Ho\xE0n thi\u1EC7n ${L.doneCount}/5</span>
                  <div class="cadmin-course-card-actions">
                    <button type="button" data-open-course="${d(E.id)}" class="cadmin-btn-soft cadmin-btn-sm">C\xE0i \u0111\u1EB7t</button>
                    <button type="button" data-delete-course="${d(E.id)}" class="cadmin-icon-btn is-danger" aria-label="X\xF3a kh\xF3a h\u1ECDc ${d(E.title)}" title="X\xF3a kh\xF3a h\u1ECDc">
                      ${k.trash}
                    </button>
                  </div>
                </div>
              </article>
            `}).join("");return`
          <div class="cadmin-shell">
            <div class="cadmin-list-header">
              <div>
                <h1 class="cadmin-list-title">Kh\xF3a h\u1ECDc hi\u1EC7n c\xF3 (${h.length})</h1>
                <p class="cadmin-list-sub mob-hide">B\u1EA5m v\xE0o m\u1ED9t kh\xF3a h\u1ECDc \u0111\u1EC3 m\u1EDF trung t\xE2m c\xE0i \u0111\u1EB7t, n\u1ED9i dung v\xE0 ti\u1EBFn \u0111\u1ED9 h\u1ECDc sinh.</p>
              </div>
              <button type="button" id="btn-header-create-course" class="cadmin-btn-primary">
                ${k.plus}
                <span>T\u1EA1o kh\xF3a h\u1ECDc m\u1EDBi</span>
              </button>
            </div>
            <div class="cadmin-course-grid">
              ${$}
            </div>
          </div>
        `}if(!e.courseStudioDraft)if(e.courseEditingId)Jt(e.courseEditingId,{silent:!0});else return Un(),"";const y=fe(e.courseStudioDraft);e.courseStudioDraft=y;const x=["hub","topics","topic_detail","item_editor","students","schedule","info","grading","publish","preview"].includes(e.courseStudioView)?e.courseStudioView:"hub",w=Hi(y),N=y.status==="published",j=Array.isArray(y.units)?y.units:[],A=Array.isArray(e.data?.exams)?e.data.exams:[];x!=="preview"&&(e.courseJourneyCourseId=null,e.courseJourneyPreviewMode=!1);const T=e.courseFormError?`<div class="mat-error-banner" role="alert">${d(e.courseFormError)}</div>`:"",M=({showBackToHub:$=!1}={})=>`
        <div class="cadmin-top-nav flex-wrap">
          ${$?`<button type="button" data-cadmin-nav="hub" class="cadmin-back-link" aria-label="Quay l\u1EA1i C\xE0i \u0111\u1EB7t kh\xF3a h\u1ECDc">
                  <span>\u2190 C\xE0i \u0111\u1EB7t kh\xF3a h\u1ECDc</span>
                </button>`:""}
          <button type="button" id="btn-course-back-list" class="cadmin-back-link">
            ${k.chevronLeft}
            <span>Danh s\xE1ch kh\xF3a h\u1ECDc</span>
          </button>
        </div>
        ${T}
        <header class="cadmin-hero-card">
          <div class="cadmin-hero-left">
            <div class="cadmin-hero-icon" aria-hidden="true">${y.coverImage?`<img src="${d(y.coverImage)}" alt="${d(y.title||"Logo kh\xF3a h\u1ECDc")}" class="w-full h-full object-cover rounded-[inherit]" />`:k.gradCapOutline}</div>
            <div class="cadmin-hero-meta">
              <span class="cadmin-hero-eyebrow">C\xE0i \u0111\u1EB7t kh\xF3a h\u1ECDc</span>
              <h1 class="cadmin-hero-title">${d(y.title||"Kh\xF3a h\u1ECDc ch\u01B0a \u0111\u1EB7t t\xEAn")}</h1>
              <span class="cadmin-status-pill ${N?"is-published":"is-draft"}">${N?"\u0110\xE3 xu\u1EA5t b\u1EA3n":"B\u1EA3n nh\xE1p"}</span>
            </div>
          </div>
          <div class="cadmin-hero-actions">
            <button type="button" id="btn-cadmin-preview-student" class="cadmin-btn-outline">
              Xem nh\u01B0 h\u1ECDc sinh
            </button>
            ${N?`<button type="button" id="btn-cadmin-toggle-publish" class="cadmin-btn-outline" ${he?"disabled":""}>${he?"\u0110ang l\u01B0u...":"Chuy\u1EC3n v\u1EC1 nh\xE1p"}</button>`:`<button type="button" id="btn-cadmin-toggle-publish" class="cadmin-btn-primary ${w.readyToPublish?"":"is-soft"}" ${he?"disabled":""}>${he?"\u0110ang l\u01B0u...":"Xu\u1EA5t b\u1EA3n"}</button>`}
          </div>
        </header>
      `;if(x==="preview")return e.courseJourneyCourseId=y.id,e.courseJourneyPreviewMode=!0,`
          <div class="cadmin-shell">
            <div class="cadmin-preview-banner" role="region" aria-label="Ch\u1EBF \u0111\u1ED9 xem tr\u01B0\u1EDBc h\u1ECDc sinh">
              <div class="cadmin-preview-banner-left">
                ${k.eye}
                <span>\u0110ang xem tr\u01B0\u1EDBc v\u1EDBi t\u01B0 c\xE1ch H\u1ECDc sinh \xB7 <strong>${d(y.title||"Kh\xF3a h\u1ECDc")}</strong></span>
              </div>
              <button type="button" id="btn-cadmin-exit-preview" class="cadmin-preview-banner-btn">
                ${k.chevronLeft}
                <span>Quay l\u1EA1i C\xE0i \u0111\u1EB7t kh\xF3a h\u1ECDc</span>
              </button>
            </div>
            ${Fi(y)}
          </div>
        `;if(x==="hub"||x==="schedule"){const $=w.selectedClasses.length===0?"T\u1EA5t c\u1EA3 l\u1EDBp":`L\u1EDBp ${w.selectedClasses.join(", ")}`,I=w.remaining===0?"\u0110\xE3 s\u1EB5n s\xE0ng xu\u1EA5t b\u1EA3n cho h\u1ECDc sinh!":`C\xF2n ${w.remaining} m\u1EE5c c\u1EA7n ho\xE0n t\u1EA5t \u0111\u1EC3 xu\u1EA5t b\u1EA3n cho h\u1ECDc sinh`;return`
          <div class="cadmin-shell">
            ${M()}

            <section class="cadmin-checklist-banner ${w.remaining===0?"is-ready":""}" aria-label="Ti\u1EBFn \u0111\u1ED9 ho\xE0n thi\u1EC7n kh\xF3a h\u1ECDc">
              <div class="cadmin-checklist-top">
                <span class="cadmin-checklist-text">${d(I)}</span>
                <span class="cadmin-checklist-count tabular-nums">${w.doneCount}/5</span>
              </div>
              <div class="cadmin-checklist-track" role="progressbar" aria-valuenow="${w.pct}" aria-valuemin="0" aria-valuemax="100">
                <div class="cadmin-checklist-fill" style="width:${w.pct}%"></div>
              </div>
            </section>

            <div class="cadmin-hub-grid">
              <button type="button" class="cadmin-hub-card" data-cadmin-nav="info">
                <span class="cadmin-hub-icon is-rose" aria-hidden="true">${k.doc}</span>
                <span class="cadmin-hub-body">
                  <span class="cadmin-hub-title block">Th\xF4ng tin kh\xF3a h\u1ECDc</span>
                  <span class="cadmin-hub-sub block">T\xEAn, m\xF4 t\u1EA3, gi\xE1o vi\xEAn, \u1EA3nh b\xECa</span>
                </span>
                <span class="cadmin-hub-right">
                  <span class="cadmin-status-pill ${w.items.info.cls}">${w.items.info.label}</span>
                  <span class="cadmin-chevron" aria-hidden="true">${k.chevronRight}</span>
                </span>
              </button>

              <button type="button" class="cadmin-hub-card" data-cadmin-nav="students">
                <span class="cadmin-hub-icon is-mint" aria-hidden="true">${k.users}</span>
                <span class="cadmin-hub-body">
                  <span class="cadmin-hub-title block">L\u1EDBp &amp; h\u1ECDc sinh</span>
                  <span class="cadmin-hub-sub block">${d($)} \xB7 ${w.studentCount} h\u1ECDc sinh</span>
                </span>
                <span class="cadmin-hub-right">
                  <span class="cadmin-status-pill ${w.items.students.cls}">${w.items.students.label}</span>
                  <span class="cadmin-chevron" aria-hidden="true">${k.chevronRight}</span>
                </span>
              </button>

              <button type="button" class="cadmin-hub-card" data-cadmin-nav="topics">
                <span class="cadmin-hub-icon is-amber" aria-hidden="true">${k.bookOpen}</span>
                <span class="cadmin-hub-body">
                  <span class="cadmin-hub-title block">N\u1ED9i dung kh\xF3a h\u1ECDc</span>
                  <span class="cadmin-hub-sub block">${w.totalUnits} ch\u1EE7 \u0111\u1EC1 \xB7 ${w.totalItems} m\u1EE5c: b\xE0i gi\u1EA3ng, t\xE0i li\u1EC7u, \u0111\u1EC1 thi, li\xEAn k\u1EBFt</span>
                </span>
                <span class="cadmin-hub-right">
                  <span class="cadmin-status-pill ${w.items.content.cls}">${w.items.content.label}</span>
                  <span class="cadmin-chevron" aria-hidden="true">${k.chevronRight}</span>
                </span>
              </button>

              <button type="button" class="cadmin-hub-card" data-cadmin-nav="grading">
                <span class="cadmin-hub-icon is-violet" aria-hidden="true">${k.starOutline}</span>
                <span class="cadmin-hub-body">
                  <span class="cadmin-hub-title block">Ch\u1EA5m \u0111i\u1EC3m &amp; quy \u0111\u1ECBnh</span>
                  <span class="cadmin-hub-sub block">Thang \u0111i\u1EC3m, s\u1ED1 l\u1EA7n l\xE0m b\xE0i, h\u1EA1n n\u1ED9p m\u1EB7c \u0111\u1ECBnh</span>
                </span>
                <span class="cadmin-hub-right">
                  <span class="cadmin-status-pill ${w.items.grading.cls}">${w.items.grading.label}</span>
                  <span class="cadmin-chevron" aria-hidden="true">${k.chevronRight}</span>
                </span>
              </button>

              <button type="button" class="cadmin-hub-card" data-cadmin-nav="publish">
                <span class="cadmin-hub-icon is-slate" aria-hidden="true">${k.bookmark}</span>
                <span class="cadmin-hub-body">
                  <span class="cadmin-hub-title block">Xu\u1EA5t b\u1EA3n &amp; hi\u1EC3n th\u1ECB</span>
                  <span class="cadmin-hub-sub block">Ch\u1ECDn th\u1EDDi \u0111i\u1EC3m m\u1EDF cho h\u1ECDc sinh, xem th\u1EED</span>
                </span>
                <span class="cadmin-hub-right">
                  <span class="cadmin-status-pill ${w.items.publish.cls}">${w.items.publish.label}</span>
                  <span class="cadmin-chevron" aria-hidden="true">${k.chevronRight}</span>
                </span>
              </button>
            </div>
          </div>
        `}if(x==="topics"){const $=j.length===0?`
              <div class="cadmin-empty-state">
                <div class="cadmin-empty-icon" aria-hidden="true">${k.bookOpen}</div>
                <h2 class="cadmin-empty-title">Ch\u01B0a c\xF3 ch\u1EE7 \u0111\u1EC1 n\xE0o</h2>
                <p class="cadmin-empty-desc">Nh\u1EA5n "+ Th\xEAm ch\u1EE7 \u0111\u1EC1" \u0111\u1EC3 t\u1EA1o UNIT \u0111\u1EA7u ti\xEAn cho kh\xF3a h\u1ECDc.</p>
              </div>
            `:j.map((I,E)=>{const L=Array.isArray(I.items)?I.items:[],q={lecture:0,document:0,exam:0,link:0};L.forEach(O=>{q[O.type]=(q[O.type]||0)+1});let R="";if(L.length===0)R='<span class="cadmin-chip is-muted">M\u1EDBi t\u1EA1o</span>';else{const O=[];q.lecture>0&&O.push(`<span class="cadmin-chip is-lecture">${q.lecture} b\xE0i gi\u1EA3ng</span>`),q.document>0&&O.push(`<span class="cadmin-chip is-document">${q.document} t\xE0i li\u1EC7u</span>`),q.exam>0&&O.push(`<span class="cadmin-chip is-exam">${q.exam} \u0111\u1EC1 thi</span>`),q.link>0&&O.push(`<span class="cadmin-chip is-link">${q.link} li\xEAn k\u1EBFt</span>`),R=O.join("")}const G=I.visible!==!1;return`
                    <div
                      class="cadmin-topic-card"
                      draggable="true"
                      data-topic-idx="${E}"
                      data-open-topic="${E}"
                    >
                      <button
                        type="button"
                        class="cadmin-drag-handle"
                        data-topic-drag-handle="${E}"
                        aria-label="K\xE9o \u0111\u1ED5i th\u1EE9 t\u1EF1 ${d(I.title)}"
                        title="K\xE9o ho\u1EB7c d\xF9ng ph\xEDm m\u0169i t\xEAn l\xEAn/xu\u1ED1ng \u0111\u1EC3 \u0111\u1ED5i th\u1EE9 t\u1EF1"
                      >${k.gripDots}</button>
                      <div class="cadmin-topic-num" aria-hidden="true">${E+1}</div>
                      <div class="cadmin-topic-main">
                        <h2 class="cadmin-topic-title">${d(I.title)}</h2>
                        <div class="cadmin-topic-count">${L.length>0?`${L.length} m\u1EE5c`:"Ch\u01B0a c\xF3 m\u1EE5c n\xE0o"}</div>
                        <div class="cadmin-chip-row">${R}</div>
                      </div>
                      <div class="cadmin-topic-right">
                        <div class="cadmin-vis-wrap">
                          <span class="cadmin-vis-label">Hi\u1EC3n th\u1ECB v\u1EDBi h\u1ECDc sinh</span>
                          <button
                            type="button"
                            role="switch"
                            aria-checked="${G?"true":"false"}"
                            aria-label="Hi\u1EC3n th\u1ECB ${d(I.title)} v\u1EDBi h\u1ECDc sinh"
                            data-topic-visible-toggle="${E}"
                            class="cadmin-toggle ${G?"is-on":""}"
                          >
                            <span class="cadmin-toggle-knob"></span>
                          </button>
                        </div>
                        <div class="cadmin-move-group" role="group" aria-label="\u0110\u1ED5i th\u1EE9 t\u1EF1 ${d(I.title)}">
                          <button
                            type="button"
                            class="cadmin-move-btn"
                            data-move-topic-up="${E}"
                            ${E===0?"disabled":""}
                            aria-label="Chuy\u1EC3n ${d(I.title)} l\xEAn tr\xEAn"
                            title="Chuy\u1EC3n l\xEAn tr\xEAn"
                          >${k.chevronUp}</button>
                          <button
                            type="button"
                            class="cadmin-move-btn"
                            data-move-topic-down="${E}"
                            ${E===j.length-1?"disabled":""}
                            aria-label="Chuy\u1EC3n ${d(I.title)} xu\u1ED1ng d\u01B0\u1EDBi"
                            title="Chuy\u1EC3n xu\u1ED1ng d\u01B0\u1EDBi"
                          >${k.chevronDown}</button>
                        </div>
                        <span class="cadmin-chevron" aria-hidden="true">${k.chevronRight}</span>
                      </div>
                    </div>
                  `}).join("");return`
          <div class="cadmin-shell">
            ${T}
            <nav class="cadmin-breadcrumb-bar" aria-label="\u0110\u01B0\u1EDDng d\u1EABn">
              <button type="button" class="cadmin-back-circle" data-cadmin-nav="hub" aria-label="Quay l\u1EA1i C\xE0i \u0111\u1EB7t kh\xF3a h\u1ECDc">
                ${k.chevronLeft}
              </button>
              <div class="cadmin-breadcrumbs">
                <button type="button" class="cadmin-crumb-btn" data-cadmin-nav="hub">C\xE0i \u0111\u1EB7t kh\xF3a h\u1ECDc</button>
                <span class="cadmin-crumb-sep" aria-hidden="true">\u203A</span>
                <span class="cadmin-crumb-current">N\u1ED9i dung kh\xF3a h\u1ECDc</span>
              </div>
            </nav>

            <div class="cadmin-page-head">
              <div class="cadmin-page-head-left">
                <h1 class="cadmin-page-title">N\u1ED9i dung kh\xF3a h\u1ECDc</h1>
                <p class="cadmin-page-sub">${j.length} ch\u1EE7 \u0111\u1EC1 \xB7 ${w.totalItems} m\u1EE5c.<span class="mob-hide"> B\u1EA5m v\xE0o m\u1ED9t ch\u1EE7 \u0111\u1EC1 \u0111\u1EC3 xem v\xE0 s\u1EEDa c\xE1c m\u1EE5c b\xEAn trong.</span></p>
              </div>
              <div class="cadmin-head-actions">
                <button type="button" id="btn-cadmin-add-topic" class="cadmin-btn-primary">
                  ${k.plus}
                  <span>Th\xEAm ch\u1EE7 \u0111\u1EC1</span>
                </button>
              </div>
            </div>

            <div class="cadmin-topic-list">
              ${$}
            </div>
          </div>
        `}if(x==="topic_detail"){const $=Math.max(0,Math.min(Number.isInteger(e.courseStudioTopicIdx)?e.courseStudioTopicIdx:0,Math.max(0,j.length-1)));e.courseStudioTopicIdx=$;const I=j[$];if(!I)return e.courseStudioView="topics","";const E=Array.isArray(I.items)?I.items:[],L={all:E.length,lecture:0,document:0,exam:0,link:0};E.forEach(U=>{L[U.type]=(L[U.type]||0)+1});const q=["all","lecture","document","exam","link"].includes(e.courseStudioItemTypeFilter)?e.courseStudioItemTypeFilter:"all",R=E.map((U,F)=>({item:U,origIdx:F})).filter(({item:U})=>q==="all"||U.type===q),G=e.courseStudioRenamingTopic?`
            <div class="cadmin-rename-row">
              <label for="cadmin-rename-topic-input" class="sr-only">\u0110\u1ED5i t\xEAn ch\u1EE7 \u0111\u1EC1</label>
              <input id="cadmin-rename-topic-input" type="text" class="cadmin-input" value="${d(I.title)}" placeholder="VD: UNIT 1" />
              <button type="button" id="btn-cadmin-rename-topic-save" class="cadmin-btn-primary cadmin-btn-sm">L\u01B0u t\xEAn</button>
              <button type="button" id="btn-cadmin-rename-topic-cancel" class="cadmin-btn-outline cadmin-btn-sm">H\u1EE7y</button>
            </div>
          `:"",O=R.length===0?`
              <div class="cadmin-empty-state">
                <div class="cadmin-empty-icon" aria-hidden="true">${k.bookOpen}</div>
                <h2 class="cadmin-empty-title">${E.length===0?"Ch\u1EE7 \u0111\u1EC1 ch\u01B0a c\xF3 m\u1EE5c n\xE0o":"Kh\xF4ng c\xF3 m\u1EE5c n\xE0o thu\u1ED9c b\u1ED9 l\u1ECDc n\xE0y"}</h2>
                <p class="cadmin-empty-desc">Nh\u1EA5n "+ Th\xEAm m\u1EE5c" \u0111\u1EC3 b\u1ED5 sung b\xE0i gi\u1EA3ng, t\xE0i li\u1EC7u, \u0111\u1EC1 thi ho\u1EB7c li\xEAn k\u1EBFt h\u1ECDc t\u1EADp.</p>
                <button type="button" id="btn-cadmin-empty-add-item" class="cadmin-btn-primary cadmin-btn-sm">
                  ${k.plus}
                  <span>Th\xEAm m\u1EE5c</span>
                </button>
              </div>
            `:R.map(({item:U,origIdx:F},P)=>{const _=Ca(U),V=U.visible===!1?" \xB7 \u0110ang \u1EA9n":"",K=P>0?R[P-1].origIdx:-1,ne=P<R.length-1?R[P+1].origIdx:-1;return`
                    <div
                      class="cadmin-item-card ${U.visible===!1?"is-hidden-item":""}"
                      draggable="true"
                      data-item-orig-idx="${F}"
                    >
                      <button
                        type="button"
                        class="cadmin-drag-handle"
                        data-item-drag-handle="${$}:${F}"
                        aria-label="K\xE9o \u0111\u1ED5i th\u1EE9 t\u1EF1 ${d(U.title)}"
                        title="K\xE9o ho\u1EB7c ph\xEDm m\u0169i t\xEAn l\xEAn/xu\u1ED1ng \u0111\u1EC3 \u0111\u1ED5i th\u1EE9 t\u1EF1"
                      >${k.gripDots}</button>
                      <div class="cadmin-item-icon is-${d(U.type)}" aria-hidden="true">
                        ${$a(U.type)}
                      </div>
                      <div class="cadmin-item-main" data-edit-topic-item="${F}">
                        <h3 class="cadmin-item-title">${d(U.title)}</h3>
                        <div class="cadmin-item-meta">${d(_+V)}</div>
                      </div>
                      <div class="cadmin-item-right">
                        <span class="cadmin-chip is-${d(U.type)}">${d(Kt(U.type))}</span>
                        <div class="cadmin-move-group" role="group" aria-label="\u0110\u1ED5i th\u1EE9 t\u1EF1 ${d(U.title)}">
                          <button
                            type="button"
                            class="cadmin-move-btn"
                            data-move-item-up="${$}:${F}:${K}"
                            ${K<0?"disabled":""}
                            aria-label="Chuy\u1EC3n ${d(U.title)} l\xEAn tr\xEAn"
                            title="Chuy\u1EC3n l\xEAn tr\xEAn"
                          >${k.chevronUp}</button>
                          <button
                            type="button"
                            class="cadmin-move-btn"
                            data-move-item-down="${$}:${F}:${ne}"
                            ${ne<0?"disabled":""}
                            aria-label="Chuy\u1EC3n ${d(U.title)} xu\u1ED1ng d\u01B0\u1EDBi"
                            title="Chuy\u1EC3n xu\u1ED1ng d\u01B0\u1EDBi"
                          >${k.chevronDown}</button>
                        </div>
                        <div class="cadmin-item-actions">
                          <button
                            type="button"
                            class="cadmin-icon-btn"
                            data-edit-topic-item="${F}"
                            aria-label="Ch\u1EC9nh s\u1EEDa ${d(U.title)}"
                            title="Ch\u1EC9nh s\u1EEDa m\u1EE5c"
                          >${k.editPen}</button>
                          <button
                            type="button"
                            class="cadmin-icon-btn is-danger"
                            data-delete-topic-item="${F}"
                            aria-label="X\xF3a ${d(U.title)}"
                            title="X\xF3a m\u1EE5c"
                          >${k.trash}</button>
                        </div>
                      </div>
                    </div>
                  `}).join("");return`
          <div class="cadmin-shell">
            ${T}
            <nav class="cadmin-breadcrumb-bar" aria-label="\u0110\u01B0\u1EDDng d\u1EABn">
              <button type="button" class="cadmin-back-circle" data-cadmin-nav="topics" aria-label="Quay l\u1EA1i N\u1ED9i dung kh\xF3a h\u1ECDc">
                ${k.chevronLeft}
              </button>
              <div class="cadmin-breadcrumbs">
                <button type="button" class="cadmin-crumb-btn" data-cadmin-nav="hub">C\xE0i \u0111\u1EB7t kh\xF3a h\u1ECDc</button>
                <span class="cadmin-crumb-sep" aria-hidden="true">\u203A</span>
                <button type="button" class="cadmin-crumb-btn" data-cadmin-nav="topics">N\u1ED9i dung kh\xF3a h\u1ECDc</button>
                <span class="cadmin-crumb-sep" aria-hidden="true">\u203A</span>
                <span class="cadmin-crumb-current">${d(I.title)}</span>
              </div>
            </nav>

            <div class="cadmin-page-head">
              <div class="cadmin-page-head-left">
                <h1 class="cadmin-page-title">${d(I.title)}</h1>
                <p class="cadmin-page-sub">${E.length} m\u1EE5c \xB7 k\xE9o \u22EE\u22EE ho\u1EB7c b\u1EA5m \u2191\u2193 \u0111\u1EC3 \u0111\u1ED5i th\u1EE9 t\u1EF1</p>
              </div>
              <div class="cadmin-head-actions">
                <button type="button" id="btn-cadmin-rename-topic" class="cadmin-btn-outline">
                  ${k.editPen}
                  <span>\u0110\u1ED5i t\xEAn ch\u1EE7 \u0111\u1EC1</span>
                </button>
                <button type="button" id="btn-cadmin-add-item" class="cadmin-btn-primary">
                  ${k.plus}
                  <span>Th\xEAm m\u1EE5c</span>
                </button>
              </div>
            </div>

            ${G}

            <div class="cadmin-filter-bar mob-chip-rail" role="group" aria-label="L\u1ECDc theo lo\u1EA1i m\u1EE5c">
              <button type="button" data-cadmin-item-filter="all" class="cadmin-filter-pill ${q==="all"?"is-active":""}">T\u1EA5t c\u1EA3 ${L.all}</button>
              <button type="button" data-cadmin-item-filter="lecture" class="cadmin-filter-pill ${q==="lecture"?"is-active":""}">B\xE0i gi\u1EA3ng ${L.lecture}</button>
              <button type="button" data-cadmin-item-filter="document" class="cadmin-filter-pill ${q==="document"?"is-active":""}">T\xE0i li\u1EC7u ${L.document}</button>
              <button type="button" data-cadmin-item-filter="exam" class="cadmin-filter-pill ${q==="exam"?"is-active":""}">\u0110\u1EC1 thi ${L.exam}</button>
              <button type="button" data-cadmin-item-filter="link" class="cadmin-filter-pill ${q==="link"?"is-active":""}">Li\xEAn k\u1EBFt ${L.link}</button>
            </div>

            <div class="cadmin-item-list">
              ${O}
            </div>
          </div>
        `}if(x==="item_editor"){const $=e.courseStudioSelectedUnitIdx,I=j[$]||j[0],E=e.courseStudioItemDraft;if(!I||!E)return e.courseStudioView="topic_detail","";const L=[1,2,3,4].includes(e.courseStudioEditorStep)?e.courseStudioEditorStep:1,q=E.type||"lecture",R=Kt(q),G=String(E.title||"").trim()||"Ch\u01B0a \u0111\u1EB7t t\xEAn m\u1EE5c",O=Ca(E),F={exam:"N\u1ED9i dung \u0111\u1EC1 thi",lecture:"N\u1ED9i dung b\xE0i gi\u1EA3ng",document:"N\u1ED9i dung t\xE0i li\u1EC7u",link:"N\u1ED9i dung li\xEAn k\u1EBFt"}[q]||"N\u1ED9i dung m\u1EE5c h\u1ECDc",P=Ui(E),_=`${E.visible!==!1?"Hi\u1EC3n th\u1ECB":"\u0110ang \u1EA9n"} \xB7 ${E.required!==!1?"B\u1EAFt bu\u1ED9c":"T\u1EF1 ch\u1ECDn"}`,V=q==="exam"?`
              <div class="cadmin-field">
                <label for="cadmin-item-exam-select" class="cadmin-field-label">Ch\u1ECDn \u0111\u1EC1 thi t\u1EEB ng\xE2n h\xE0ng \u0111\u1EC1</label>
                <select id="cadmin-item-exam-select" class="cadmin-select">
                  <option value="">-- Ch\u1ECDn \u0111\u1EC1 thi li\xEAn k\u1EBFt --</option>
                  ${A.map(K=>`<option value="${d(K.id)}" ${E.examId===K.id?"selected":""}>${d(K.title)} (${(K.questions||[]).length} c\xE2u \xB7 ${K.durationMinutes||40} ph\xFAt)</option>`).join("")}
                </select>
                <p class="cadmin-field-hint">Ch\u1ECDn \u0111\u1EC1 thi s\u1EBD t\u1EF1 \u0111\u1ED9ng \u0111i\u1EC1n s\u1ED1 c\xE2u h\u1ECFi v\xE0 th\u1EDDi gian l\xE0m b\xE0i.</p>
              </div>
              <div class="cadmin-field-grid">
                <div class="cadmin-field">
                  <label for="cadmin-item-questions" class="cadmin-field-label">S\u1ED1 c\xE2u h\u1ECFi</label>
                  <input id="cadmin-item-questions" type="number" min="0" max="300" class="cadmin-input tabular-nums" value="${d(E.questionCount||"")}" placeholder="44" />
                </div>
                <div class="cadmin-field">
                  <label for="cadmin-item-duration" class="cadmin-field-label">Th\u1EDDi gian l\xE0m b\xE0i</label>
                  <input id="cadmin-item-duration" type="text" class="cadmin-input" value="${d(E.duration)}" placeholder="40 ph\xFAt" />
                </div>
              </div>
              <div class="cadmin-field">
                <label for="cadmin-item-content" class="cadmin-field-label">H\u01B0\u1EDBng d\u1EABn l\xE0m b\xE0i (tu\u1EF3 ch\u1ECDn)</label>
                <textarea id="cadmin-item-content" class="cadmin-textarea" rows="3" placeholder="L\u01B0u \xFD cho h\u1ECDc sinh tr\u01B0\u1EDBc khi v\xE0o ph\xF2ng thi...">${d(E.rawContent)}</textarea>
              </div>
            `:`
              <div class="cadmin-field-grid">
                <div class="cadmin-field">
                  <label for="cadmin-item-duration" class="cadmin-field-label">Th\u1EDDi l\u01B0\u1EE3ng d\u1EF1 ki\u1EBFn</label>
                  <input id="cadmin-item-duration" type="text" class="cadmin-input" value="${d(E.duration)}" placeholder="15 ph\xFAt" />
                </div>
                <div class="cadmin-field">
                  <label for="cadmin-item-url" class="cadmin-field-label">\u0110\u01B0\u1EDDng d\u1EABn URL / Google Drive</label>
                  <input id="cadmin-item-url" type="url" class="cadmin-input" value="${d(E.url)}" placeholder="https://..." />
                </div>
              </div>
              <div class="cadmin-field">
                <label for="cadmin-item-content" class="cadmin-field-label">N\u1ED9i dung / Ghi ch\xFA cho h\u1ECDc sinh</label>
                <textarea id="cadmin-item-content" class="cadmin-textarea" rows="3" placeholder="Nh\u1EADp n\u1ED9i dung b\xE0i gi\u1EA3ng, t\xF3m t\u1EAFt ng\u1EEF ph\xE1p ho\u1EB7c h\u01B0\u1EDBng d\u1EABn...">${d(E.rawContent)}</textarea>
              </div>
              <div class="cadmin-upload-box">
                <div class="cadmin-upload-info">
                  ${E.attachment?.url?`<strong>${d(E.attachment.name||"T\u1EC7p \u0111\xEDnh k\xE8m")}</strong><span>${d(E.attachment.fileType||"FILE")}${E.attachment.fileSize?` \xB7 ${d(E.attachment.fileSize)}`:""}</span>`:"<strong>\u0110\xEDnh k\xE8m t\u1EC7p, Video MP4 ho\u1EB7c \u1EE9ng d\u1EE5ng HTML/ZIP</strong><span>H\u1ED7 tr\u1EE3 PDF, Word, Video MP4, Audio, \u1EA2nh, ho\u1EB7c g\xF3i HTML t\u01B0\u01A1ng t\xE1c (t\u1ED1i \u0111a 15 MB).</span>"}
                </div>
                <div class="flex items-center gap-2 flex-wrap">
                  <input id="cadmin-item-file-input" type="file" accept=".pdf,.doc,.docx,.mp3,.wav,.m4a,.mp4,.webm,.mov,video/mp4,video/webm,video/quicktime,.png,.jpg,.jpeg,.webp,.gif,.html,.htm,.zip,.txt" class="hidden" />
                  <button type="button" id="btn-cadmin-item-upload" class="cadmin-btn-outline cadmin-btn-sm" ${$t?"disabled":""}>
                    ${k.upload}
                    <span>${$t?"\u0110ang t\u1EA3i...":"T\u1EA3i t\u1EC7p l\xEAn"}</span>
                  </button>
                  ${E.attachment?.url?'<button type="button" id="btn-cadmin-item-remove-att" class="cadmin-btn-outline cadmin-btn-danger cadmin-btn-sm">G\u1EE1 t\u1EC7p</button>':""}
                </div>
              </div>
            `;return`
          <div class="cadmin-shell">
            ${T}
            <nav class="cadmin-breadcrumb-bar" aria-label="\u0110\u01B0\u1EDDng d\u1EABn">
              <button type="button" class="cadmin-back-circle" id="btn-cadmin-editor-back" aria-label="Quay l\u1EA1i ${d(I.title)}">
                ${k.chevronLeft}
              </button>
              <div class="cadmin-breadcrumbs">
                <button type="button" class="cadmin-crumb-btn" data-cadmin-nav="hub">C\xE0i \u0111\u1EB7t kh\xF3a h\u1ECDc</button>
                <span class="cadmin-crumb-sep" aria-hidden="true">\u203A</span>
                <button type="button" class="cadmin-crumb-btn" data-cadmin-nav="topics">N\u1ED9i dung kh\xF3a h\u1ECDc</button>
                <span class="cadmin-crumb-sep" aria-hidden="true">\u203A</span>
                <button type="button" class="cadmin-crumb-btn" data-cadmin-nav="topic_detail">${d(I.title)}</button>
                <span class="cadmin-crumb-sep" aria-hidden="true">\u203A</span>
                <span id="cadmin-crumb-item-title" class="cadmin-crumb-current">${d(G)}</span>
              </div>
            </nav>

            <div class="cadmin-preview-block">
              <div class="cadmin-preview-label">XEM TR\u01AF\u1EDAC (H\u1ECCC SINH S\u1EBC TH\u1EA4Y)</div>
              <div class="cadmin-preview-card" aria-live="polite">
                <span class="cadmin-drag-handle" aria-hidden="true">${k.gripDots}</span>
                <div id="cadmin-preview-icon" class="cadmin-item-icon is-${d(q)}" aria-hidden="true">
                  ${$a(q)}
                </div>
                <div class="cadmin-item-main" style="cursor:default;">
                  <h2 id="cadmin-preview-title" class="cadmin-item-title">${d(G)}</h2>
                  <div id="cadmin-preview-meta" class="cadmin-item-meta">${d(O)}</div>
                </div>
                <span id="cadmin-preview-badge" class="cadmin-chip is-${d(q)}">${d(R)}</span>
              </div>
            </div>

            <div class="cadmin-step-list">
              <!-- Step 1 -->
              <section class="cadmin-step-card ${L===1?"is-open":""}">
                <button type="button" class="cadmin-step-head" data-cadmin-step="1" aria-expanded="${L===1}">
                  <span class="cadmin-step-num" aria-hidden="true">1</span>
                  <span class="cadmin-step-title">Th\xF4ng tin c\u01A1 b\u1EA3n</span>
                  <span id="cadmin-step1-summary" class="cadmin-step-summary">${d(R)} \xB7 ${d(G)}</span>
                  <span class="cadmin-step-chev" aria-hidden="true">${k.chevronDown}</span>
                </button>
                <div class="cadmin-step-body">
                  <div class="cadmin-field">
                    <span class="cadmin-field-label">Lo\u1EA1i m\u1EE5c</span>
                    <div class="cadmin-seg-control" role="group" aria-label="Lo\u1EA1i m\u1EE5c">
                      <button type="button" data-cadmin-item-type="lecture" class="cadmin-seg-btn ${q==="lecture"?"is-active":""}">B\xE0i gi\u1EA3ng</button>
                      <button type="button" data-cadmin-item-type="document" class="cadmin-seg-btn ${q==="document"?"is-active":""}">T\xE0i li\u1EC7u</button>
                      <button type="button" data-cadmin-item-type="exam" class="cadmin-seg-btn ${q==="exam"?"is-active":""}">\u0110\u1EC1 thi</button>
                      <button type="button" data-cadmin-item-type="link" class="cadmin-seg-btn ${q==="link"?"is-active":""}">Li\xEAn k\u1EBFt</button>
                    </div>
                  </div>
                  <div class="cadmin-field">
                    <label for="cadmin-item-title" class="cadmin-field-label">T\xEAn m\u1EE5c</label>
                    <input id="cadmin-item-title" type="text" class="cadmin-input" value="${d(E.title)}" placeholder="VD: E12 UNIT 1 EXERCISE" />
                  </div>
                </div>
              </section>

              <!-- Step 2 -->
              <section class="cadmin-step-card ${L===2?"is-open":""}">
                <button type="button" class="cadmin-step-head" data-cadmin-step="2" aria-expanded="${L===2}">
                  <span class="cadmin-step-num" aria-hidden="true">2</span>
                  <span class="cadmin-step-title">${d(F)}</span>
                  <span id="cadmin-step2-summary" class="cadmin-step-summary">${d(O)}</span>
                  <span class="cadmin-step-chev" aria-hidden="true">${k.chevronDown}</span>
                </button>
                <div class="cadmin-step-body">
                  ${V}
                </div>
              </section>

              <!-- Step 3 -->
              <section class="cadmin-step-card ${L===3?"is-open":""}">
                <button type="button" class="cadmin-step-head" data-cadmin-step="3" aria-expanded="${L===3}">
                  <span class="cadmin-step-num" aria-hidden="true">3</span>
                  <span class="cadmin-step-title">H\u1EA1n n\u1ED9p &amp; s\u1ED1 l\u1EA7n l\xE0m b\xE0i</span>
                  <span id="cadmin-step3-summary" class="cadmin-step-summary">${d(P)}</span>
                  <span class="cadmin-step-chev" aria-hidden="true">${k.chevronDown}</span>
                </button>
                <div class="cadmin-step-body">
                  <div class="cadmin-field-grid">
                    <div class="cadmin-field">
                      <label for="cadmin-item-due" class="cadmin-field-label">H\u1EA1n n\u1ED9p</label>
                      <input id="cadmin-item-due" type="text" class="cadmin-input" value="${d(E.dueDate)}" placeholder="22/11/2026 \xB7 23:59" />
                      <p class="cadmin-field-hint">\u0110\u1ECBnh d\u1EA1ng g\u1EE3i \xFD: DD/MM/YYYY \xB7 HH:mm (\u0111\u1EC3 tr\u1ED1ng n\u1EBFu kh\xF4ng gi\u1EDBi h\u1EA1n).</p>
                    </div>
                    <div class="cadmin-field">
                      <label for="cadmin-item-attempts" class="cadmin-field-label">S\u1ED1 l\u1EA7n l\xE0m t\u1ED1i \u0111a</label>
                      <input id="cadmin-item-attempts" type="number" min="0" max="50" class="cadmin-input tabular-nums" value="${d(E.maxAttempts??"")}" placeholder="2" />
                      <p class="cadmin-field-hint">Nh\u1EADp 0 n\u1EBFu cho ph\xE9p h\u1ECDc sinh l\xE0m l\u1EA1i kh\xF4ng gi\u1EDBi h\u1EA1n.</p>
                    </div>
                  </div>
                </div>
              </section>

              <!-- Step 4 -->
              <section class="cadmin-step-card ${L===4?"is-open":""}">
                <button type="button" class="cadmin-step-head" data-cadmin-step="4" aria-expanded="${L===4}">
                  <span class="cadmin-step-num" aria-hidden="true">4</span>
                  <span class="cadmin-step-title">Hi\u1EC3n th\u1ECB &amp; y\xEAu c\u1EA7u</span>
                  <span id="cadmin-step4-summary" class="cadmin-step-summary">${d(_)}</span>
                  <span class="cadmin-step-chev" aria-hidden="true">${k.chevronDown}</span>
                </button>
                <div class="cadmin-step-body">
                  <div class="cadmin-switch-row">
                    <div class="cadmin-switch-text">
                      <div class="cadmin-switch-title">Hi\u1EC3n th\u1ECB v\u1EDBi h\u1ECDc sinh</div>
                      <div class="cadmin-switch-sub">T\u1EAFt \u0111\u1EC3 t\u1EA1m \u1EA9n m\u1EE5c n\xE0y kh\u1ECFi h\xE0nh tr\xECnh h\u1ECDc t\u1EADp c\u1EE7a h\u1ECDc sinh.</div>
                    </div>
                    <button
                      type="button"
                      id="cadmin-item-visible"
                      role="switch"
                      aria-checked="${E.visible!==!1?"true":"false"}"
                      aria-label="Hi\u1EC3n th\u1ECB v\u1EDBi h\u1ECDc sinh"
                      class="cadmin-toggle ${E.visible!==!1?"is-on":""}"
                    >
                      <span class="cadmin-toggle-knob"></span>
                    </button>
                  </div>
                  <div class="cadmin-switch-row">
                    <div class="cadmin-switch-text">
                      <div class="cadmin-switch-title">B\u1EAFt bu\u1ED9c ho\xE0n th\xE0nh</div>
                      <div class="cadmin-switch-sub">T\xEDnh v\xE0o ti\u1EBFn \u0111\u1ED9 ho\xE0n th\xE0nh kh\xF3a h\u1ECDc v\xE0 c\u1EA3nh b\xE1o n\u1EE3 \u0111\u1EC1 thi.</div>
                    </div>
                    <button
                      type="button"
                      id="cadmin-item-required"
                      role="switch"
                      aria-checked="${E.required!==!1?"true":"false"}"
                      aria-label="B\u1EAFt bu\u1ED9c ho\xE0n th\xE0nh"
                      class="cadmin-toggle ${E.required!==!1?"is-on":""}"
                    >
                      <span class="cadmin-toggle-knob"></span>
                    </button>
                  </div>
                </div>
              </section>
            </div>

            <div class="cadmin-editor-actions">
              <button type="button" id="btn-cadmin-item-cancel" class="cadmin-btn-outline">H\u1EE7y</button>
              <button type="button" id="btn-cadmin-item-save" class="cadmin-btn-primary" ${he?"disabled":""}>${he?"\u0110ang l\u01B0u...":"L\u01B0u thay \u0111\u1ED5i"}</button>
            </div>
          </div>
        `}if(x==="students"){const $=jn(y),{visibleRows:I,needsRemindRows:E,classOptions:L,activeClassFilter:q,kpi:R}=$,G=!!e.courseStudioProgressNeedsRemindOnly,O=L.length>1?`
              <select id="cadmin-progress-class-select" class="cadmin-table-select" aria-label="L\u1ECDc theo l\u1EDBp">
                <option value="ALL" ${q==="ALL"?"selected":""}>T\u1EA5t c\u1EA3 l\u1EDBp</option>
                ${L.map(F=>`<option value="${d(F)}" ${q.toUpperCase()===F.toUpperCase()?"selected":""}>L\u1EDBp ${d(F)}</option>`).join("")}
              </select>
            `:`<span class="cadmin-table-pill is-active">${L.length===1?`L\u1EDBp ${d(L[0])}`:"T\u1EA5t c\u1EA3 l\u1EDBp"}</span>`,U=I.length===0?`
              <tr>
                <td colspan="6" style="text-align:center;padding:30px 14px;color:var(--cadmin-muted);">
                  ${G?"Tuy\u1EC7t v\u1EDDi! Kh\xF4ng c\xF3 h\u1ECDc sinh n\xE0o c\u1EA7n nh\u1EAFc nh\u1EDF.":"Ch\u01B0a c\xF3 h\u1ECDc sinh n\xE0o thu\u1ED9c l\u1EDBp \xE1p d\u1EE5ng c\u1EE7a kh\xF3a h\u1ECDc n\xE0y."}
                </td>
              </tr>
            `:I.map(F=>{const P=F.avgScore!==null&&Number.isFinite(F.avgScore)?`<span class="cadmin-score-val">${d(Ke(F.avgScore))}</span>`:'<span class="cadmin-score-val is-empty">\u2013</span>',_=F.needsRemind?`<button type="button" class="cadmin-remind-btn ${F.reminded?"is-sent":""}" data-remind-student="${d(F.student.code)}">${F.reminded?"\u0110\xE3 nh\u1EAFc \u2713":"Nh\u1EAFc nh\u1EDF"}</button>`:"";return`
                    <tr>
                      <td>
                        <div class="cadmin-student-cell">
                          <span class="cadmin-avatar is-c${F.avatarIdx}" aria-hidden="true">${d(F.initials)}</span>
                          <div class="min-w-0">
                            <div class="cadmin-student-name">${d(F.student.name||F.student.code)}</div>
                            <div class="cadmin-student-code tabular-nums">${d(F.student.code)}</div>
                          </div>
                        </div>
                      </td>
                      <td>
                        <div class="cadmin-current-lesson" title="${d(F.currentLesson)}">${d(F.currentLesson)}</div>
                      </td>
                      <td>
                        <div class="cadmin-bar-wrap">
                          <div class="cadmin-bar-track" aria-hidden="true">
                            <div class="cadmin-bar-fill" style="width:${Math.max(0,Math.min(100,F.overallPct))}%"></div>
                          </div>
                          <span class="cadmin-bar-pct">${F.overallPct}%</span>
                        </div>
                      </td>
                      <td>${P}</td>
                      <td>
                        <span class="cadmin-status-pill ${F.statusCls}">${d(F.statusLabel)}</span>
                      </td>
                      <td style="text-align:right;">${_}</td>
                    </tr>
                  `}).join("");return`
          <div class="cadmin-shell">
            ${M({showBackToHub:!0})}

            <nav class="cadmin-subtabs mob-chip-rail" role="tablist" aria-label="\u0110i\u1EC1u h\u01B0\u1EDBng nhanh kh\xF3a h\u1ECDc">
              <button type="button" role="tab" aria-selected="false" data-cadmin-nav="topics" class="cadmin-subtab">
                ${k.bookOpen}
                <span>N\u1ED9i dung</span>
              </button>
              <button type="button" role="tab" aria-selected="false" data-cadmin-nav="info" class="cadmin-subtab">
                ${k.doc}
                <span>Th\xF4ng tin chung</span>
              </button>
              <button type="button" role="tab" aria-selected="true" data-cadmin-nav="students" class="cadmin-subtab is-active">
                ${k.users}
                <span>H\u1ECDc sinh &amp; ti\u1EBFn \u0111\u1ED9</span>
              </button>
            </nav>

            <section class="cadmin-kpi-grid mob-kpi-strip" aria-label="Th\u1ED1ng k\xEA ti\u1EBFn \u0111\u1ED9 kh\xF3a h\u1ECDc">
              <div class="cadmin-kpi-card">
                <div class="cadmin-kpi-val">${R.total}</div>
                <div class="cadmin-kpi-label"><span class="mob-hide">T\u1ED5ng s\u1ED1 h\u1ECDc sinh</span><span class="mob-only">T\u1ED5ng HS</span></div>
              </div>
              <div class="cadmin-kpi-card">
                <div class="cadmin-kpi-val">${R.inProgress}</div>
                <div class="cadmin-kpi-label">\u0110ang h\u1ECDc</div>
              </div>
              <div class="cadmin-kpi-card">
                <div class="cadmin-kpi-val">${R.notStarted}</div>
                <div class="cadmin-kpi-label"><span class="mob-hide">Ch\u01B0a b\u1EAFt \u0111\u1EA7u</span><span class="mob-only">Ch\u01B0a h\u1ECDc</span></div>
              </div>
              <div class="cadmin-kpi-card">
                <div class="cadmin-kpi-val">${R.avgScore!==null&&Number.isFinite(R.avgScore)?d(Ke(R.avgScore)):"\u2013"}</div>
                <div class="cadmin-kpi-label"><span class="mob-hide">\u0110i\u1EC3m trung b\xECnh</span><span class="mob-only">\u0110i\u1EC3m TB</span></div>
              </div>
            </section>

            <section class="cadmin-table-card" aria-label="Ti\u1EBFn \u0111\u1ED9 t\u1EEBng h\u1ECDc sinh">
              <div class="cadmin-table-toolbar">
                <h2 class="cadmin-table-title">Ti\u1EBFn \u0111\u1ED9 t\u1EEBng h\u1ECDc sinh</h2>
                <div class="cadmin-table-actions">
                  ${O}
                  <button
                    type="button"
                    id="btn-cadmin-filter-remind"
                    aria-pressed="${G}"
                    class="cadmin-table-pill ${G?"is-active":""}"
                  >
                    C\u1EA7n nh\u1EAFc nh\u1EDF (${E.length})
                  </button>
                  <button type="button" id="btn-cadmin-export-progress" class="cadmin-table-pill is-outline">
                    Xu\u1EA5t Excel
                  </button>
                  <button
                    type="button"
                    id="btn-cadmin-bulk-remind"
                    class="cadmin-table-pill is-active"
                    ${E.length===0?"disabled":""}
                  >
                    G\u1EEDi nh\u1EAFc nh\u1EDF (${E.length})
                  </button>
                </div>
              </div>

              <div class="cadmin-table-scroll">
                <table class="cadmin-progress-table">
                  <thead>
                    <tr>
                      <th>H\u1ECCC SINH</th>
                      <th>\u0110ANG H\u1ECCC \u1EDE</th>
                      <th>TI\u1EBEN \u0110\u1ED8 KH\xD3A H\u1ECCC</th>
                      <th>\u0110I\u1EC2M</th>
                      <th>TR\u1EA0NG TH\xC1I</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    ${U}
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        `}if(x==="info"){const $=Pe(),I=Qe(y.targetClass),E=[...$];I.forEach(R=>{E.some(G=>G.toUpperCase()===R.toUpperCase())||E.push(R)});const L=I.length===0,q=Wt.find(R=>R.key===y.gradient)||Wt[0];return`
          <div class="cadmin-shell">
            ${T}
            <nav class="cadmin-breadcrumb-bar" aria-label="\u0110\u01B0\u1EDDng d\u1EABn">
              <button type="button" class="cadmin-back-circle" data-cadmin-nav="hub" aria-label="Quay l\u1EA1i C\xE0i \u0111\u1EB7t kh\xF3a h\u1ECDc">
                ${k.chevronLeft}
              </button>
              <div class="cadmin-breadcrumbs">
                <button type="button" class="cadmin-crumb-btn" data-cadmin-nav="hub">C\xE0i \u0111\u1EB7t kh\xF3a h\u1ECDc</button>
                <span class="cadmin-crumb-sep" aria-hidden="true">\u203A</span>
                <span class="cadmin-crumb-current">Th\xF4ng tin kh\xF3a h\u1ECDc</span>
              </div>
            </nav>

            <div class="cadmin-page-head">
              <div class="cadmin-page-head-left">
                <h1 class="cadmin-page-title">Th\xF4ng tin kh\xF3a h\u1ECDc</h1>
                <p class="cadmin-page-sub mob-hide">C\u1EADp nh\u1EADt t\xEAn kh\xF3a h\u1ECDc, m\xF4 t\u1EA3, gi\u1EA3ng vi\xEAn ph\u1EE5 tr\xE1ch, l\u1EDBp \xE1p d\u1EE5ng v\xE0 \u1EA3nh b\xECa.</p>
              </div>
            </div>

            <section class="cadmin-form-card">
              <div class="cadmin-field-grid">
                <div class="cadmin-field">
                  <label for="cadmin-info-title" class="cadmin-field-label">T\xEAn kh\xF3a h\u1ECDc</label>
                  <input id="cadmin-info-title" type="text" class="cadmin-input" value="${d(y.title)}" placeholder="VD: ENGLISH 12 \u2013 12A1" />
                </div>
                <div class="cadmin-field">
                  <label for="cadmin-info-instructor" class="cadmin-field-label">Gi\xE1o vi\xEAn ph\u1EE5 tr\xE1ch</label>
                  <input id="cadmin-info-instructor" type="text" class="cadmin-input" value="${d(y.instructorName)}" placeholder="C\xF4 Mai Hu\u1EF3nh" />
                </div>
              </div>

              <div class="cadmin-field">
                <label for="cadmin-info-desc" class="cadmin-field-label">M\xF4 t\u1EA3 kh\xF3a h\u1ECDc</label>
                <textarea id="cadmin-info-desc" class="cadmin-textarea" rows="3" placeholder="Gi\u1EDBi thi\u1EC7u m\u1EE5c ti\xEAu, n\u1ED9i dung v\xE0 ph\u01B0\u01A1ng ph\xE1p h\u1ECDc...">${d(y.subtitle)}</textarea>
              </div>

              <hr class="cadmin-form-divider" />

              <div class="cadmin-field">
                <span class="cadmin-field-label">L\u1EDBp h\u1ECDc \xE1p d\u1EE5ng</span>
                <div class="cadmin-class-chips mob-chip-rail" role="group" aria-label="Ch\u1ECDn l\u1EDBp \xE1p d\u1EE5ng">
                  <button type="button" data-cadmin-class-chip="ALL" class="cadmin-class-chip ${L?"is-selected":""}">T\u1EA5t c\u1EA3 l\u1EDBp</button>
                  ${E.map(R=>{const G=I.some(O=>O.toUpperCase()===R.toUpperCase());return`<button type="button" data-cadmin-class-chip="${d(R)}" class="cadmin-class-chip ${G?"is-selected":""}">L\u1EDBp ${d(R)}</button>`}).join("")}
                </div>
                <div class="flex items-center gap-2 flex-wrap mt-2">
                  <label for="cadmin-custom-class-input" class="sr-only">Th\xEAm t\xEAn l\u1EDBp m\u1EDBi</label>
                  <input id="cadmin-custom-class-input" type="text" class="cadmin-input" style="max-width:220px;min-height:40px;" placeholder="Th\xEAm l\u1EDBp kh\xE1c (VD: 12A2)" />
                  <button type="button" id="btn-cadmin-add-custom-class" class="cadmin-btn-soft cadmin-btn-sm">+ Th\xEAm l\u1EDBp</button>
                </div>
              </div>

              <hr class="cadmin-form-divider" />

              <div class="cadmin-field">
                <span class="cadmin-field-label">\u1EA2nh b\xECa &amp; m\xE0u \u0111\u1EA1i di\u1EC7n</span>
                <div class="cadmin-cover-row">
                  <div class="cadmin-cover-preview" style="${y.coverImage?"":`background:${q.css};`}">
                    ${y.coverImage?`<img src="${d(y.coverImage)}" alt="\u1EA2nh b\xECa kh\xF3a h\u1ECDc" />`:k.gradCapOutline}
                  </div>
                  <div class="flex flex-col gap-3 min-w-0 flex-1">
                    <div class="flex items-center gap-2 flex-wrap">
                      <input id="cadmin-cover-file-input" type="file" accept=".png,.jpg,.jpeg,.webp,.gif" class="hidden" />
                      <button type="button" id="btn-cadmin-upload-cover" class="cadmin-btn-outline cadmin-btn-sm" ${Ft?"disabled":""}>
                        ${k.image}
                        <span>${Ft?"\u0110ang t\u1EA3i \u1EA3nh...":"T\u1EA3i \u1EA3nh b\xECa"}</span>
                      </button>
                      ${y.coverImage?'<button type="button" id="btn-cadmin-remove-cover" class="cadmin-btn-outline cadmin-btn-danger cadmin-btn-sm">X\xF3a \u1EA3nh</button>':""}
                    </div>
                    <div class="cadmin-gradient-grid" role="group" aria-label="Ch\u1ECDn m\xE0u \u0111\u1EA1i di\u1EC7n">
                      ${Wt.map(R=>`
                          <button
                            type="button"
                            data-cadmin-gradient="${d(R.key)}"
                            class="cadmin-gradient-swatch ${y.gradient===R.key?"is-active":""}"
                            style="background:${R.css};"
                            aria-label="${d(R.label)}"
                            title="${d(R.label)}"
                          ></button>
                        `).join("")}
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <div class="cadmin-editor-actions">
              <button type="button" data-cadmin-nav="hub" class="cadmin-btn-outline">Quay l\u1EA1i</button>
              <button type="button" id="btn-cadmin-save-info" class="cadmin-btn-primary" ${he?"disabled":""}>${he?"\u0110ang l\u01B0u...":"L\u01B0u th\xF4ng tin kh\xF3a h\u1ECDc"}</button>
            </div>
          </div>
        `}if(x==="grading"){const $=y.gradingPolicy||{scale:10,passScore:5,defaultMaxAttempts:2,defaultDueDays:7,latePolicy:"allow",configured:!1};return`
          <div class="cadmin-shell">
            ${T}
            <nav class="cadmin-breadcrumb-bar" aria-label="\u0110\u01B0\u1EDDng d\u1EABn">
              <button type="button" class="cadmin-back-circle" data-cadmin-nav="hub" aria-label="Quay l\u1EA1i C\xE0i \u0111\u1EB7t kh\xF3a h\u1ECDc">
                ${k.chevronLeft}
              </button>
              <div class="cadmin-breadcrumbs">
                <button type="button" class="cadmin-crumb-btn" data-cadmin-nav="hub">C\xE0i \u0111\u1EB7t kh\xF3a h\u1ECDc</button>
                <span class="cadmin-crumb-sep" aria-hidden="true">\u203A</span>
                <span class="cadmin-crumb-current">Ch\u1EA5m \u0111i\u1EC3m &amp; quy \u0111\u1ECBnh</span>
              </div>
            </nav>

            <div class="cadmin-page-head">
              <div class="cadmin-page-head-left">
                <h1 class="cadmin-page-title">Ch\u1EA5m \u0111i\u1EC3m &amp; quy \u0111\u1ECBnh</h1>
                <p class="cadmin-page-sub mob-hide">Thi\u1EBFt l\u1EADp thang \u0111i\u1EC3m, \u0111i\u1EC3m \u0111\u1EA1t chu\u1EA9n, s\u1ED1 l\u1EA7n l\xE0m b\xE0i m\u1EB7c \u0111\u1ECBnh v\xE0 quy \u0111\u1ECBnh n\u1ED9p mu\u1ED9n.</p>
              </div>
            </div>

            <section class="cadmin-form-card">
              <div class="cadmin-field-grid">
                <div class="cadmin-field">
                  <label for="cadmin-grading-scale" class="cadmin-field-label">Thang \u0111i\u1EC3m</label>
                  <select id="cadmin-grading-scale" class="cadmin-select">
                    <option value="10" ${Number($.scale)===10?"selected":""}>Thang \u0111i\u1EC3m 10 (chu\u1EA9n THPT)</option>
                    <option value="100" ${Number($.scale)===100?"selected":""}>Thang \u0111i\u1EC3m 100 (%)</option>
                  </select>
                </div>
                <div class="cadmin-field">
                  <label for="cadmin-grading-pass" class="cadmin-field-label">\u0110i\u1EC3m \u0111\u1EA1t t\u1ED1i thi\u1EC3u</label>
                  <input id="cadmin-grading-pass" type="number" step="0.5" min="0" max="100" class="cadmin-input tabular-nums" value="${d($.passScore)}" />
                </div>
              </div>

              <div class="cadmin-field-grid">
                <div class="cadmin-field">
                  <label for="cadmin-grading-attempts" class="cadmin-field-label">S\u1ED1 l\u1EA7n l\xE0m b\xE0i m\u1EB7c \u0111\u1ECBnh cho \u0111\u1EC1 thi m\u1EDBi</label>
                  <input id="cadmin-grading-attempts" type="number" min="0" max="50" class="cadmin-input tabular-nums" value="${d($.defaultMaxAttempts)}" />
                  <p class="cadmin-field-hint">Nh\u1EADp 0 n\u1EBFu cho ph\xE9p l\xE0m l\u1EA1i kh\xF4ng gi\u1EDBi h\u1EA1n.</p>
                </div>
                <div class="cadmin-field">
                  <label for="cadmin-grading-due-days" class="cadmin-field-label">H\u1EA1n n\u1ED9p m\u1EB7c \u0111\u1ECBnh (s\u1ED1 ng\xE0y k\u1EC3 t\u1EEB ng\xE0y giao)</label>
                  <input id="cadmin-grading-due-days" type="number" min="0" max="365" class="cadmin-input tabular-nums" value="${d($.defaultDueDays)}" />
                </div>
              </div>

              <div class="cadmin-field">
                <label for="cadmin-grading-late" class="cadmin-field-label">Quy \u0111\u1ECBnh khi h\u1ECDc sinh n\u1ED9p b\xE0i qu\xE1 h\u1EA1n</label>
                <select id="cadmin-grading-late" class="cadmin-select">
                  <option value="allow" ${$.latePolicy==="allow"?"selected":""}>Cho ph\xE9p n\u1ED9p mu\u1ED9n v\xE0 g\u1EAFn nh\xE3n c\u1EA3nh b\xE1o</option>
                  <option value="deduct" ${$.latePolicy==="deduct"?"selected":""}>Cho ph\xE9p n\u1ED9p mu\u1ED9n nh\u01B0ng tr\u1EEB \u0111i\u1EC3m chuy\xEAn c\u1EA7n</option>
                  <option value="block" ${$.latePolicy==="block"?"selected":""}>Kh\xF3a b\xE0i thi ngay khi h\u1EBFt h\u1EA1n n\u1ED9p</option>
                </select>
              </div>
            </section>

            <div class="cadmin-editor-actions">
              <button type="button" data-cadmin-nav="hub" class="cadmin-btn-outline">Quay l\u1EA1i</button>
              <button type="button" id="btn-cadmin-save-grading" class="cadmin-btn-primary" ${he?"disabled":""}>${he?"\u0110ang l\u01B0u...":"L\u01B0u quy \u0111\u1ECBnh ch\u1EA5m \u0111i\u1EC3m"}</button>
            </div>
          </div>
        `}const f=y.publishSettings||{mode:"immediate",openAt:"",closeAt:"",allowPreviewBeforeOpen:!1,showInCatalog:!0};return`
        <div class="cadmin-shell">
          ${T}
          <nav class="cadmin-breadcrumb-bar" aria-label="\u0110\u01B0\u1EDDng d\u1EABn">
            <button type="button" class="cadmin-back-circle" data-cadmin-nav="hub" aria-label="Quay l\u1EA1i C\xE0i \u0111\u1EB7t kh\xF3a h\u1ECDc">
              ${k.chevronLeft}
            </button>
            <div class="cadmin-breadcrumbs">
              <button type="button" class="cadmin-crumb-btn" data-cadmin-nav="hub">C\xE0i \u0111\u1EB7t kh\xF3a h\u1ECDc</button>
              <span class="cadmin-crumb-sep" aria-hidden="true">\u203A</span>
              <span class="cadmin-crumb-current">Xu\u1EA5t b\u1EA3n &amp; hi\u1EC3n th\u1ECB</span>
            </div>
          </nav>

          <div class="cadmin-page-head">
            <div class="cadmin-page-head-left">
              <h1 class="cadmin-page-title">Xu\u1EA5t b\u1EA3n &amp; hi\u1EC3n th\u1ECB</h1>
              <p class="cadmin-page-sub mob-hide">Ch\u1ECDn tr\u1EA1ng th\xE1i kh\xF3a h\u1ECDc, th\u1EDDi \u0111i\u1EC3m m\u1EDF cho h\u1ECDc sinh v\xE0 xem th\u1EED giao di\u1EC7n th\u1EF1c t\u1EBF.</p>
            </div>
            <div class="cadmin-head-actions">
              <button type="button" id="btn-cadmin-preview-student" class="cadmin-btn-outline">
                ${k.eye}
                <span>Xem nh\u01B0 h\u1ECDc sinh</span>
              </button>
            </div>
          </div>

          <section class="cadmin-form-card">
            <div class="cadmin-field">
              <span class="cadmin-field-label">Tr\u1EA1ng th\xE1i ph\xE1t h\xE0nh</span>
              <div class="cadmin-radio-group" role="radiogroup" aria-label="Tr\u1EA1ng th\xE1i kh\xF3a h\u1ECDc">
                <button type="button" role="radio" aria-checked="${!N}" data-cadmin-pub-status="draft" class="cadmin-radio-card ${N?"":"is-selected"}">
                  <div>
                    <div class="cadmin-switch-title">B\u1EA3n nh\xE1p</div>
                    <div class="cadmin-switch-sub">Ch\u1EC9 gi\xE1o vi\xEAn nh\xECn th\u1EA5y. H\u1ECDc sinh ch\u01B0a th\u1EC3 truy c\u1EADp kh\xF3a h\u1ECDc n\xE0y.</div>
                  </div>
                </button>
                <button type="button" role="radio" aria-checked="${N}" data-cadmin-pub-status="published" class="cadmin-radio-card ${N?"is-selected":""}">
                  <div>
                    <div class="cadmin-switch-title">\u0110\xE3 xu\u1EA5t b\u1EA3n</div>
                    <div class="cadmin-switch-sub">Hi\u1EC3n th\u1ECB trong c\u1ED5ng h\u1ECDc sinh cho c\xE1c l\u1EDBp \u0111\xE3 ch\u1ECDn.</div>
                  </div>
                </button>
              </div>
            </div>

            <hr class="cadmin-form-divider" />

            <div class="cadmin-field">
              <span class="cadmin-field-label">Th\u1EDDi \u0111i\u1EC3m m\u1EDF kh\xF3a h\u1ECDc</span>
              <div class="cadmin-radio-group" role="radiogroup" aria-label="Th\u1EDDi \u0111i\u1EC3m m\u1EDF">
                <button type="button" role="radio" aria-checked="${f.mode!=="scheduled"}" data-cadmin-pub-mode="immediate" class="cadmin-radio-card ${f.mode!=="scheduled"?"is-selected":""}">
                  <div>
                    <div class="cadmin-switch-title">M\u1EDF ngay khi xu\u1EA5t b\u1EA3n</div>
                    <div class="cadmin-switch-sub">H\u1ECDc sinh c\xF3 th\u1EC3 v\xE0o h\u1ECDc ngay l\u1EADp t\u1EE9c sau khi xu\u1EA5t b\u1EA3n.</div>
                  </div>
                </button>
                <button type="button" role="radio" aria-checked="${f.mode==="scheduled"}" data-cadmin-pub-mode="scheduled" class="cadmin-radio-card ${f.mode==="scheduled"?"is-selected":""}">
                  <div>
                    <div class="cadmin-switch-title">H\u1EB9n l\u1ECBch m\u1EDF &amp; \u0111\xF3ng</div>
                    <div class="cadmin-switch-sub">T\u1EF1 \u0111\u1ED9ng m\u1EDF kh\xF3a h\u1ECDc theo khung th\u1EDDi gian ch\u1EC9 \u0111\u1ECBnh.</div>
                  </div>
                </button>
              </div>
            </div>

            ${f.mode==="scheduled"?`
                  <div class="cadmin-field-grid">
                    <div class="cadmin-field">
                      <label for="cadmin-publish-open-at" class="cadmin-field-label">Th\u1EDDi \u0111i\u1EC3m m\u1EDF</label>
                      <input id="cadmin-publish-open-at" type="datetime-local" class="cadmin-input" value="${d(f.openAt)}" />
                    </div>
                    <div class="cadmin-field">
                      <label for="cadmin-publish-close-at" class="cadmin-field-label">Th\u1EDDi \u0111i\u1EC3m \u0111\xF3ng (tu\u1EF3 ch\u1ECDn)</label>
                      <input id="cadmin-publish-close-at" type="datetime-local" class="cadmin-input" value="${d(f.closeAt)}" />
                    </div>
                  </div>
                `:""}

            <div class="cadmin-switch-row">
              <div class="cadmin-switch-text">
                <div class="cadmin-switch-title">Cho ph\xE9p h\u1ECDc sinh xem tr\u01B0\u1EDBc m\u1EE5c l\u1EE5c tr\u01B0\u1EDBc gi\u1EDD m\u1EDF</div>
                <div class="cadmin-switch-sub">H\u1ECDc sinh th\u1EA5y t\xEAn c\xE1c ch\u1EE7 \u0111\u1EC1 nh\u01B0ng ch\u01B0a m\u1EDF \u0111\u01B0\u1EE3c b\xE0i chi ti\u1EBFt.</div>
              </div>
              <button
                type="button"
                id="cadmin-publish-allow-preview"
                role="switch"
                aria-checked="${f.allowPreviewBeforeOpen?"true":"false"}"
                class="cadmin-toggle ${f.allowPreviewBeforeOpen?"is-on":""}"
              >
                <span class="cadmin-toggle-knob"></span>
              </button>
            </div>

            <div class="cadmin-switch-row">
              <div class="cadmin-switch-text">
                <div class="cadmin-switch-title">Hi\u1EC3n th\u1ECB tr\xEAn danh m\u1EE5c kh\xF3a h\u1ECDc c\u1EE7a l\u1EDBp</div>
                <div class="cadmin-switch-sub">Xu\u1EA5t hi\u1EC7n trong m\u1EE5c "Kh\xF3a h\u1ECDc" c\u1EE7a h\u1ECDc sinh thu\u1ED9c l\u1EDBp \u0111\u01B0\u1EE3c giao.</div>
              </div>
              <button
                type="button"
                id="cadmin-publish-show-catalog"
                role="switch"
                aria-checked="${f.showInCatalog!==!1?"true":"false"}"
                class="cadmin-toggle ${f.showInCatalog!==!1?"is-on":""}"
              >
                <span class="cadmin-toggle-knob"></span>
              </button>
            </div>
          </section>

          <div class="cadmin-editor-actions">
            <button type="button" data-cadmin-nav="hub" class="cadmin-btn-outline">Quay l\u1EA1i</button>
            <button type="button" id="btn-cadmin-save-publish" class="cadmin-btn-primary" ${he?"disabled":""}>${he?"\u0110ang l\u01B0u...":"L\u01B0u c\xE0i \u0111\u1EB7t xu\u1EA5t b\u1EA3n"}</button>
          </div>
        </div>
      `}if(e.teacherTab==="publicHtml")return!e.publicHtmlStudio&&B.MS_MAI_PUBLIC_HTML_STUDIO&&(e.publicHtmlStudio=B.MS_MAI_PUBLIC_HTML_STUDIO.createInitialState()),B.MS_MAI_PUBLIC_HTML_STUDIO&&typeof B.MS_MAI_PUBLIC_HTML_STUDIO.render=="function"?B.MS_MAI_PUBLIC_HTML_STUDIO.render(ys()):'<div class="surface-panel p-6 text-sm text-ink-muted">\u0110ang t\u1EA3i Th\u01B0 vi\u1EC7n HTML Trang ch\u1EE7...</div>';const a=e.data.exams||[],i=e.teacherGradeExamFilter||"all",r=i!=="all"&&!a.some(h=>h.id===i)?"all":i,s=[...e.data.submissions||[]].reverse(),c=r==="all"?s:s.filter(h=>h.examId===r),u=c.length?(c.reduce((h,g)=>h+(Number(g.score)||0),0)/c.length).toFixed(1):"0.0",l=c.filter(h=>Number(h.score)>=5).length,m=c.filter(h=>Number(h.score)>=8).length;return`
      <div class="space-y-4 sm:space-y-6 teacher-grades-shell">
        <!-- Exam Filter Toolbar -->
        <div class="surface-panel p-4 sm:p-5 min-w-0">
          <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 min-w-0">
            <div class="min-w-0 mob-hide">
              <h2 class="text-base font-extrabold text-ink-navy font-display">B\u1EA3ng \u0110i\u1EC3m Theo T\u1EEBng B\xE0i \xD4n Thi & \u0110\u1EC1 Thi</h2>
              <p class="text-xs text-ink-muted mt-1">L\u1ECDc xem k\u1EBFt qu\u1EA3 \u0111i\u1EC3m s\u1ED1 v\xE0 th\u1EDDi gian n\u1ED9p b\xE0i c\u1EE7a h\u1ECDc sinh theo t\u1EEBng \u0111\u1EC1 thi ri\xEAng bi\u1EC7t.</p>
            </div>
            <div class="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 min-w-0 w-full sm:w-auto">
              <label for="grade-exam-select" class="mob-hide text-xs font-bold text-ink-muted whitespace-nowrap">Ch\u1ECDn b\xE0i thi:</label>
              <select id="grade-exam-select" class="w-full sm:w-80 max-w-full min-w-0 truncate px-3.5 py-2 min-h-[40px] rounded-xl border border-slate-200 text-sm font-semibold bg-white text-ink-navy focus:outline-none focus:ring-2 focus:ring-sky-500">
                <option value="all" ${r==="all"?"selected":""}>-- T\u1EA5t c\u1EA3 c\xE1c b\xE0i thi (${s.length} b\xE0i n\u1ED9p) --</option>
                ${a.map(h=>{const g=s.filter(y=>y.examId===h.id).length;return`<option value="${d(h.id)}" ${r===h.id?"selected":""}>${d(h.title)} (${g} l\u01B0\u1EE3t n\u1ED9p)</option>`}).join("")}
              </select>
            </div>
          </div>

          <!-- Quick Stats for the selected exam -->
          <div class="mob-kpi-strip grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4 pt-4 border-t border-slate-100">
            <div class="p-3 rounded-xl bg-slate-50 border border-slate-100 text-center">
              <div class="text-xs font-medium text-ink-muted"><span class="mob-hide">S\u1ED1 l\u01B0\u1EE3t n\u1ED9p</span><span class="mob-only">L\u01B0\u1EE3t n\u1ED9p</span></div>
              <div class="text-lg font-black text-ink-navy tabular-nums mt-0.5">${c.length}</div>
            </div>
            <div class="p-3 rounded-xl bg-slate-50 border border-slate-100 text-center">
              <div class="text-xs font-medium text-ink-muted"><span class="mob-hide">\u0110i\u1EC3m trung b\xECnh</span><span class="mob-only">\u0110i\u1EC3m TB</span></div>
              <div class="text-lg font-black text-brand-red tabular-nums mt-0.5">${u} <span class="mob-hide">/ 10</span></div>
            </div>
            <div class="p-3 rounded-xl bg-slate-50 border border-slate-100 text-center">
              <div class="text-xs font-medium text-ink-muted"><span class="mob-hide">\u0110\u1EA1t y\xEAu c\u1EA7u (\u2265 5.0)</span><span class="mob-only">\u0110\u1EA1t \u22655</span></div>
              <div class="text-lg font-black text-emerald-700 tabular-nums mt-0.5">${l}</div>
            </div>
            <div class="p-3 rounded-xl bg-slate-50 border border-slate-100 text-center">
              <div class="text-xs font-medium text-ink-muted"><span class="mob-hide">\u0110i\u1EC3m gi\u1ECFi (\u2265 8.0)</span><span class="mob-only">Gi\u1ECFi \u22658</span></div>
              <div class="text-lg font-black text-indigo-700 tabular-nums mt-0.5">${m}</div>
            </div>
          </div>
        </div>

        <!-- Gradebook Table -->
        <div class="surface-panel p-4 sm:p-5 min-w-0">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-3 sm:mb-4">
            <h3 class="text-sm font-extrabold text-ink-navy font-display min-w-0 flex-1 break-words">
              Chi ti\u1EBFt b\u1EA3ng \u0111i\u1EC3m ${r!=="all"?`\xB7 ${d(a.find(h=>h.id===r)?.title||"")}`:"to\xE0n b\u1ED9 \u0111\u1EC1 thi"}
            </h3>
            <span class="text-xs text-ink-muted shrink-0">Hi\u1EC3n th\u1ECB ${c.length} k\u1EBFt qu\u1EA3</span>
          </div>

          ${c.length===0?`
            <div class="py-12 text-center text-ink-muted text-sm">
              ${s.length===0?"Ch\u01B0a c\xF3 h\u1ECDc sinh n\xE0o n\u1ED9p b\xE0i trong h\u1EC7 th\u1ED1ng.":"Ch\u01B0a c\xF3 h\u1ECDc sinh n\xE0o n\u1ED9p b\xE0i cho \u0111\u1EC1 thi n\xE0y."}
            </div>
          `:`
            <div class="mob-grade-list sm:hidden">
              ${c.map((h,g)=>{const b=(e.data.students||[]).find(N=>N.code===h.studentCode)?.name||h.studentName||"H\u1ECDc sinh",x=Number(h.score),w=x>=8?"bg-emerald-50 text-emerald-700":x>=5?"bg-sky-50 text-sky-700":"bg-amber-50 text-amber-800";return`
                    <article class="mob-grade-card">
                      <div class="mob-grade-row1">
                        <div class="flex items-center gap-1.5 min-w-0 flex-1">
                          <span class="text-xs font-bold text-ink-muted tabular-nums shrink-0">#${g+1}</span>
                          <span class="font-bold text-sm text-ink-navy truncate">${d(b)}</span>
                          <span class="meta-pill text-xs font-bold tabular-nums shrink-0">${d(h.studentCode)}</span>
                        </div>
                        <span class="px-2 py-0.5 rounded-full text-xs font-extrabold tabular-nums shrink-0 ${w}">
                          ${x.toFixed(1)}\u0111
                        </span>
                      </div>
                      <div class="mob-grade-row2">
                        <span class="mob-grade-title text-xs font-medium text-ink-navy truncate" style="flex:1; min-width:0;">${d(h.examTitle)}</span>
                        <span class="text-xs text-ink-muted tabular-nums shrink-0">${d(h.submittedAt)}</span>
                      </div>
                    </article>
                  `}).join("")}
            </div>
            <div class="hidden sm:block overflow-x-auto">
            <table class="grades-table-mobile w-full min-w-[580px] text-left border-collapse text-sm">
              <thead>
                <tr class="bg-slate-50 border-b border-slate-200 text-xs font-bold text-ink-muted">
                  <th class="py-2.5 px-3 whitespace-nowrap">STT</th>
                  <th class="py-2.5 px-3 whitespace-nowrap">M\xE3 HS</th>
                  <th class="py-2.5 px-3 whitespace-nowrap">H\u1ECD & T\xEAn</th>
                  <th class="py-2.5 px-3 min-w-[160px]">T\xEAn B\xE0i thi</th>
                  <th class="py-2.5 px-3 text-center whitespace-nowrap">\u0110i\u1EC3m s\u1ED1</th>
                  <th class="py-2.5 px-3 whitespace-nowrap">Th\u1EDDi gian n\u1ED9p</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                ${c.map((h,g)=>{const y=(e.data.students||[]).find(b=>b.code===h.studentCode);return`
                        <tr class="hover:bg-slate-50/50 transition-colors">
                          <td class="py-2.5 px-3 text-xs text-ink-muted tabular-nums whitespace-nowrap">${g+1}</td>
                          <td class="py-2.5 px-3 font-bold text-brand-red tabular-nums whitespace-nowrap">${d(h.studentCode)}</td>
                          <td class="py-2.5 px-3 font-semibold text-ink-navy whitespace-nowrap">${d(y?.name||h.studentName||"H\u1ECDc sinh")}</td>
                          <td class="py-2.5 px-3 text-ink-navy font-medium min-w-[160px]">${d(h.examTitle)}</td>
                          <td class="py-2.5 px-3 text-center font-extrabold tabular-nums whitespace-nowrap ${h.score>=8?"text-emerald-700":h.score>=5?"text-sky-700":"text-amber-700"}">
                            ${Number(h.score).toFixed(1)}
                          </td>
                          <td class="py-2.5 px-3 text-xs text-ink-muted tabular-nums whitespace-nowrap">${d(h.submittedAt)}</td>
                        </tr>
                      `}).join("")}
              </tbody>
            </table>
            </div>
          `}
        </div>
      </div>
    `}function xs(t){if(!t)return;const n=String(t.fileUrl||"").trim();if(!n){H("\u1EE8ng d\u1EE5ng HTML ch\u01B0a c\xF3 \u0111\u01B0\u1EDDng d\u1EABn h\u1EE3p l\u1EC7.","error");return}ie();try{document.activeElement&&typeof document.activeElement.blur=="function"&&document.activeElement.blur()}catch{}const a=document.getElementById("modal-root");if(!a)return;a.className="relative z-[70]";const i=ko(),r=document.body.style.overflow;document.documentElement.classList.add("modal-open"),document.body.classList.add("modal-open"),document.body.style.overflow="hidden",a.innerHTML=`
      <div id="html-app-runner-overlay" class="html-app-runner-overlay fixed inset-0 z-[70] flex items-center justify-center p-0 sm:p-4" role="dialog" aria-modal="true" aria-labelledby="html-app-runner-title">
        <div id="html-app-runner-panel" class="html-app-runner-panel w-full sm:max-w-6xl flex flex-col overflow-hidden">
          <header class="html-app-runner-bar">
            <div class="flex items-center gap-2 min-w-0 flex-1">
              <span class="html-app-badge px-2 py-0.5 rounded-full text-xs font-extrabold shrink-0">HTML APP</span>
              <h2 id="html-app-runner-title" class="text-sm sm:text-base font-extrabold text-ink-navy font-display truncate min-w-0">
                ${d(t.title)}
              </h2>
            </div>
            <div class="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <button
                type="button"
                id="html-app-reload-btn"
                class="btn-quiet html-app-bar-btn min-h-[40px] min-w-[40px] sm:min-h-[36px] sm:min-w-[36px] px-2.5 sm:px-3 rounded-lg text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                title="Kh\u1EDFi \u0111\u1ED9ng l\u1EA1i"
                aria-label="Kh\u1EDFi \u0111\u1ED9ng l\u1EA1i"
              >
                <span aria-hidden="true">\u21BB</span>
                <span class="hidden sm:inline">Kh\u1EDFi \u0111\u1ED9ng l\u1EA1i</span>
              </button>
              <button
                type="button"
                id="html-app-fullscreen-btn"
                class="btn-quiet html-app-bar-btn min-h-[40px] min-w-[40px] sm:min-h-[36px] sm:min-w-[36px] px-2.5 sm:px-3 rounded-lg text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                title="To\xE0n m\xE0n h\xECnh"
                aria-label="To\xE0n m\xE0n h\xECnh"
                aria-pressed="false"
              >
                <span aria-hidden="true">\u26F6</span>
                <span id="html-app-fullscreen-label" class="hidden sm:inline">To\xE0n m\xE0n h\xECnh</span>
              </button>
              <button
                type="button"
                id="html-app-close-btn"
                class="html-app-close-btn min-h-[40px] min-w-[40px] sm:min-h-[36px] sm:min-w-[36px] px-2.5 sm:px-3 rounded-lg text-xs font-bold inline-flex items-center justify-center gap-1 cursor-pointer"
                title="\u0110\xF3ng"
                aria-label="\u0110\xF3ng"
              >
                <span aria-hidden="true">\u2715</span>
                <span class="hidden sm:inline">\u0110\xF3ng</span>
              </button>
            </div>
          </header>
          <div id="html-app-runner-stage" class="html-app-runner-stage relative flex-1 min-h-0 overflow-hidden">
            <div id="html-app-loading" class="html-app-loading-overlay">
              <div class="html-app-spinner" aria-hidden="true"></div>
              <div class="text-xs sm:text-sm font-bold text-ink-navy">\u0110ang kh\u1EDFi ch\u1EA1y \u1EE9ng d\u1EE5ng...</div>
              <div class="text-xs text-ink-muted">M\xF4i tr\u01B0\u1EDDng ch\u1EA1y an to\xE0n \xB7 T\u1EF1 \u0111\u1ED9ng l\u01B0u ti\u1EBFn \u0111\u1ED9</div>
            </div>
          </div>
        </div>
      </div>
    `;const s=document.getElementById("html-app-runner-overlay"),c=document.getElementById("html-app-runner-panel"),u=document.getElementById("html-app-runner-stage"),l=document.getElementById("html-app-loading"),m=document.getElementById("html-app-reload-btn"),h=document.getElementById("html-app-fullscreen-btn"),g=document.getElementById("html-app-fullscreen-label"),y=document.getElementById("html-app-close-btn");let b=null,x=null,w=null,N=0,j=!1;const A=()=>{if(b){try{typeof b.focus=="function"&&b.focus()}catch{}try{b.contentWindow&&typeof b.contentWindow.focus=="function"&&b.contentWindow.focus()}catch{}}},T=()=>{x&&(clearTimeout(x),x=null),w&&(clearInterval(w),w=null),l&&(l.classList.add("is-hidden"),l.setAttribute("aria-hidden","true")),A()},M=()=>{x&&(clearTimeout(x),x=null),w&&(clearInterval(w),w=null),l&&(l.classList.remove("is-hidden"),l.removeAttribute("aria-hidden")),x=setTimeout(T,3500)},f=P=>{h&&(h.setAttribute("aria-pressed",P?"true":"false"),h.setAttribute("aria-label",P?"Thu g\u1ECDn":"To\xE0n m\xE0n h\xECnh"),h.setAttribute("title",P?"Thu g\u1ECDn":"To\xE0n m\xE0n h\xECnh"),g&&(g.textContent=P?"Thu g\u1ECDn":"To\xE0n m\xE0n h\xECnh"))},$=async()=>{if(!(!c||!s)&&(c.classList.add("is-fullscreen"),s.classList.add("is-fullscreen"),f(!0),typeof c.requestFullscreen=="function"))try{await c.requestFullscreen(),document.fullscreenElement===c&&(j=!0)}catch{}},I=async()=>{if(c&&c.classList.remove("is-fullscreen"),s&&s.classList.remove("is-fullscreen"),f(!1),document.fullscreenElement===c&&typeof document.exitFullscreen=="function")try{await document.exitFullscreen()}catch{}j=!1},E=P=>{if(!b||!b.contentWindow||P.source!==b.contentWindow)return;const _=P.data;!_||typeof _!="object"||(_.type==="msmai-app-ready"?T():_.type==="msmai-app-storage-sync"&&_.data&&typeof _.data=="object"&&!Array.isArray(_.data)&&wo(t.id,i,_.data))},L=()=>{document.fullscreenElement===c?(j=!0,c&&c.classList.add("is-fullscreen"),s&&s.classList.add("is-fullscreen"),f(!0)):j&&(j=!1,c&&c.classList.remove("is-fullscreen"),s&&s.classList.remove("is-fullscreen"),f(!1))},q=new Set(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Enter","KeyW","KeyA","KeyS","KeyD"]),R=P=>{const _=P.target,V=_?.tagName||"";if(["INPUT","TEXTAREA","SELECT"].includes(V)||_?.isContentEditable||!q.has(P.code)&&P.key!==" ")return!1;P.preventDefault(),P.stopPropagation(),A();try{b?.contentWindow?.postMessage({type:"msmai-app-key",eventType:P.type,key:P.key,code:P.code,keyCode:P.keyCode||P.which||0},"*")}catch{}return!0},G=P=>{if(P.key==="Escape"){if(document.fullscreenElement===c)return;if(c&&c.classList.contains("is-fullscreen")){P.preventDefault(),I();return}P.preventDefault(),ie();return}R(P)},O=P=>{R(P)};rt=()=>{if(x&&(clearTimeout(x),x=null),w&&(clearInterval(w),w=null),B.removeEventListener("message",E),document.removeEventListener("fullscreenchange",L),document.removeEventListener("keydown",G,!0),document.removeEventListener("keyup",O,!0),document.fullscreenElement===c&&typeof document.exitFullscreen=="function")try{document.exitFullscreen().catch(()=>{})}catch{}if(b){b.onload=null,b.onerror=null;try{b.src="about:blank"}catch{}try{b.remove()}catch{}b=null}document.documentElement.classList.remove("modal-open"),document.body.classList.remove("modal-open"),document.body.style.overflow=r},B.addEventListener("message",E),document.addEventListener("fullscreenchange",L),document.addEventListener("keydown",G,!0),document.addEventListener("keyup",O,!0),y&&(y.onclick=()=>ie()),s&&(s.onclick=P=>{P.target===s&&ie()}),h&&(h.onclick=async()=>{h.blur(),c&&c.classList.contains("is-fullscreen")||document.fullscreenElement===c?await I():await $(),A()});const F=()=>{if(!u)return;if(M(),b){b.onload=null,b.onerror=null;try{b.src="about:blank"}catch{}try{b.remove()}catch{}b=null}const P=Ji(t.id,i),_=document.createElement("iframe");_.id="html-app-runner-frame",_.className="html-app-runner-frame w-full h-full border-0 block",_.title=String(t.title||"HTML App"),_.setAttribute("tabindex","0"),_.setAttribute("sandbox","allow-scripts allow-forms allow-modals allow-popups allow-popups-to-escape-sandbox allow-downloads allow-presentation allow-pointer-lock"),_.setAttribute("allow","fullscreen; autoplay"),_.name=`__MSMAI_APP__:${JSON.stringify({appId:String(t.id||""),storage:P})}`,_.onerror=()=>{_===b&&T()},_.onload=()=>{if(_!==b)return;const te=String(_.getAttribute("src")||"");if(!te||te==="about:blank")return;T();const de=Ji(t.id,i);try{_.contentWindow?.postMessage({type:"msmai-app-hydrate",appId:String(t.id||""),data:de},"*")}catch{}A()},N+=1;const V=n.indexOf("#"),K=V>=0?n.slice(0,V):n,ne=V>=0?n.slice(V):"",Y=K.includes("?")?"&":"?",se=`${K}${Y}_v=${Date.now()}_${N}${ne}`;_.src=se,b=_,u.offsetHeight,u.appendChild(_),w=setInterval(()=>{if(_!==b){clearInterval(w),w=null;return}try{const te=_.contentDocument?.readyState;(te==="interactive"||te==="complete")&&(clearInterval(w),w=null,T())}catch{}},120)};m&&(m.onclick=()=>{m.blur(),F()}),F()}function Pa(t){const n=(e.data?.materials||[]).find(l=>l.id===t);if(!n)return;if(Tt(n)){xs(n);return}let a='<div class="space-y-4 min-w-0">';const i=xa(n);a+=`<div class="flex flex-wrap items-center gap-2 text-xs text-ink-muted min-w-0">
      ${i?`<span class="mat-drive-badge px-2.5 py-1 rounded-full font-bold inline-flex items-center gap-1.5 max-w-full">${k.googleDrive}<span>DRIVE</span></span>`:`<span class="mat-type-badge px-2.5 py-1 rounded-full font-bold max-w-full break-words">${d(n.fileType)}</span>`}
      <span class="meta-pill max-w-full break-words">Ph\xE2n lo\u1EA1i: <b>${d(n.category)}</b></span>
      <span class="meta-pill max-w-full break-words">\u0110\u1ED1i t\u01B0\u1EE3ng: <b>${d(Ye(n.targetClass))}</b></span>
    </div>`,n.ttsScript&&(a+=`
        <div class="p-3.5 sm:p-4 rounded-2xl bg-amber-50 border border-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div class="text-xs font-bold text-amber-900">Tr\xECnh ph\xE1t b\xE0i nghe Ti\u1EBFng Anh (Unit Audio)</div>
          <div class="flex flex-wrap items-center gap-2 shrink-0">
            <button type="button" id="modal-tts-play" class="btn-cobalt px-4 py-1.5 min-h-[38px] rounded-full text-xs font-bold inline-flex items-center justify-center cursor-pointer">Nghe Audio</button>
            <button type="button" id="modal-tts-stop" class="btn-quiet px-3.5 py-1.5 min-h-[38px] rounded-full text-xs font-bold inline-flex items-center justify-center cursor-pointer">D\u1EEBng</button>
          </div>
        </div>
      `);const r=String(n.fileUrl||"").trim(),s=r?Oi({url:r,fileName:"",fileType:n.fileType||"",title:n.title||"",isDrive:i,viewerIdPrefix:"material",showDownloadAlways:!0}):{html:"",hasPreview:!1,isDocx:!1,isText:!1};s.html&&(a+=s.html),n.previewText&&(a+=`<pre class="whitespace-pre-wrap break-words font-sans text-sm bg-slate-50 border border-slate-200 rounded-2xl p-4 text-ink-navy leading-relaxed">${d(n.previewText)}</pre>`),a+="</div>",Se(n.title,a,"max-w-3xl");const c=document.getElementById("modal-tts-play");c&&(c.onclick=()=>Et(n.ttsScript));const u=document.getElementById("modal-tts-stop");u&&(u.onclick=lt),r&&qi({url:r,title:n.title||"",fileName:n.title||"",isDocx:s.isDocx,isText:s.isText,viewerIdPrefix:"material"})}function ac(t){if(e.currentUser?.role==="teacher"){Jt(t);return}uo(t)}let ks="";const ic=120,sc=120,rc=70,ws=6e3;let qe=!1,nn=null,we=null,an=null,et=null,sn=!1,tt=0,Ss=0,$s=!1;const Cs=typeof B.fetch=="function"?B.fetch.bind(B):null;Cs&&(B.fetch=function(...t){tt+=1,nt();let n;try{n=Cs(...t)}catch(i){throw tt=Math.max(0,tt-1),nt(),i}const a=()=>{tt=Math.max(0,tt-1),nt()};return Promise.resolve(n).then(a,a),n});function Es(){if(typeof document>"u"||!document.body)return null;let t=document.getElementById("tab-transition-loader");t||(t=document.createElement("div"),t.id="tab-transition-loader",t.className="tab-transition-loader",t.setAttribute("aria-hidden","true"),t.innerHTML=_o(),document.body.appendChild(t));const n=e.screen==="student"||e.screen==="teacher";return t.setAttribute("data-in-portal",n?"1":"0"),t.setAttribute("data-sidebar-expanded",e.sidebarExpanded?"1":"0"),t}function Ts(){$s||typeof document>"u"||($s=!0,document.addEventListener("click",t=>{const n=t.target;if(!n||typeof n.closest!="function")return;const a=n.closest('button, [role="button"], [role="tab"], input[type="submit"], input[type="button"], a.btn-cobalt, a.btn-ink-pill, a.btn-quiet');if(!a||a.disabled||a.getAttribute("aria-disabled")==="true"||a.hasAttribute("data-pick-q")||a.hasAttribute("data-pick-opt")||a.hasAttribute("data-flag-q")||a.hasAttribute("data-jump-q"))return;const i=!!(a.hasAttribute("data-nav-tab")||a.hasAttribute("data-teacher-tab")||a.hasAttribute("data-journey-tab")||a.hasAttribute("data-students-subtab")||a.hasAttribute("data-cstudio-tab"));Is({mode:i?"tab":"button"})},!0))}function jt(){nn&&(clearTimeout(nn),nn=null),we&&(clearTimeout(we),we=null),an&&(clearTimeout(an),an=null),et&&(clearTimeout(et),et=null)}function Fa(t){if(qe=!1,jt(),!!t){if(!t.classList.contains("is-active")){t.classList.remove("is-leaving");return}t.classList.add("is-leaving"),an=setTimeout(()=>{an=null,t.classList.remove("is-active","is-leaving")},rc)}}function Pn(){if(typeof document>"u")return!0;const t=document.querySelectorAll("#app img, #modal-root img");let n=!0;t.forEach(i=>{if(!i.complete&&(n=!1,!i.dataset.loaderWatched)){i.dataset.loaderWatched="1";const r=()=>{delete i.dataset.loaderWatched,nt()};i.addEventListener("load",r,{once:!0}),i.addEventListener("error",r,{once:!0})}});const a=document.getElementById("html-app-runner-frame");if(a&&a.dataset.loaderPending==="1"&&(n=!1,!a.dataset.loaderWatched)){a.dataset.loaderWatched="1";const i=()=>{delete a.dataset.loaderWatched,delete a.dataset.loaderPending,nt()};a.addEventListener("load",i,{once:!0}),a.addEventListener("error",i,{once:!0})}return n}function nt(){if(typeof document>"u")return;const t=document.getElementById("tab-transition-loader");if(t){if(document.documentElement.getAttribute("data-reduced-motion")==="1"){qe=!1,jt(),t.classList.remove("is-active","is-leaving");return}if(!t.classList.contains("is-active")){qe&&Pn();return}we&&(clearTimeout(we),we=null),we=setTimeout(()=>{if(we=null,tt>0||!Pn())return;const n=Date.now()-Ss,a=Math.max(0,sc-n);we=setTimeout(()=>{we=null,!(tt>0||!Pn())&&Fa(t)},a)},24)}}function oc(){if(e.screen==="student")return`student:${e.studentTab}:${e.courseJourneyCourseId||""}:${e.courseJourneyTab||"journey"}:${e.examLobbyId||""}`;if(e.screen==="teacher"){const t=e.teacherTab==="courses"&&e.courseSubTab==="editor"?`${e.courseEditingId||"new"}:${e.courseStudioView||"hub"}`:"",n=e.teacherTab==="exams"&&e.examStudio?`${e.examStudio.view||"list"}:${e.examStudio.step||1}`:"",a=e.teacherTab==="students"&&e.accountsStudio?`${e.accountsStudio.view||"main"}:${e.accountsStudio.tab||"students"}`:"";return`teacher:${e.teacherTab}:${a}:${t}:${n}`}return e.screen||""}function Is(t={}){Ts();const n=Es();if(!n)return;if(document.documentElement.getAttribute("data-reduced-motion")==="1"){qe=!1,jt(),n.classList.remove("is-active","is-leaving");return}const a=t&&t.mode==="button"?"button":"tab";if(n.setAttribute("data-loader-mode",a),n.classList.contains("is-active")&&!n.classList.contains("is-leaving")){we&&(clearTimeout(we),we=null),et&&(clearTimeout(et),et=null),et=setTimeout(()=>{Fa(n)},ws),nt();return}jt(),n.classList.remove("is-active","is-leaving"),qe=!0,nn=setTimeout(()=>{if(nn=null,!!qe){if(document.documentElement.getAttribute("data-reduced-motion")==="1"){qe=!1,jt(),n.classList.remove("is-active","is-leaving");return}if(tt===0&&Pn()){qe=!1,jt();return}qe=!1,n.classList.remove("is-leaving"),n.classList.add("is-active"),Ss=Date.now(),nt()}},ic),et=setTimeout(()=>{Fa(n)},ws)}let Fn=!1;function rn(t,{push:n=!1}={}){try{if(!B.history||typeof B.history.pushState!="function")return;const a=B.history.state&&typeof B.history.state=="object"?B.history.state:{},i=`${B.location.pathname||"/lop-hoc/"}${B.location.search||""}`;if(t==="login"){if(a.portalView==="login")return;n?(B.history.pushState({...a,portalView:"login"},"",i),Fn=!0):B.history.replaceState({...a,portalView:"login"},"",i)}else{const r=t==="welcome"?"welcome":"portal";if(a.portalView===r)return;B.history.replaceState({...a,portalView:r},"",i)}}catch{}}function Oa(){e.screen="login",e.loginError="",e.socialFlow=null,rn("login",{push:!0}),S()}function qa({fromPopstate:t=!1}={}){if(ie(),e.screen="welcome",e.loginError="",e.socialFlow=null,!t&&Fn&&B.history.state?.portalView==="login"){Fn=!1,S();try{B.history.back()}catch{}return}t||rn("welcome",{push:!1}),S()}function S(){ha();const t=document.getElementById("app");if(!t)return;(e.screen==="student"||e.screen==="teacher"||e.screen==="exam")&&(!e.sessionToken||!e.currentUser||!e.data)&&(e.screen="welcome"),e.screen==="teacher"&&e.currentUser?.role!=="teacher"&&(e.screen=e.currentUser?"student":"welcome");const n=!!(e.currentUser?.role==="teacher"&&e.studentTab==="exams"&&e.examLobbyId);e.screen==="student"&&e.currentUser?.role==="teacher"&&!e.previewingAsStudent&&!n&&(e.screen="teacher"),e.screen==="exam"&&!e.activeExam&&(e.screen=e.currentUser?.role==="teacher"?"teacher":"student"),e.screen==="teacher"&&e.currentUser?.role==="teacher"&&!Za()&&Qn().then(c=>{c&&e.screen==="teacher"&&S()}).catch(c=>{H(c?.message||"Kh\xF4ng th\u1EC3 t\u1EA3i c\xF4ng c\u1EE5 qu\u1EA3n tr\u1ECB gi\xE1o vi\xEAn.","error")}),ct(qt()),Ua=null;let a="";e.screen==="welcome"?a=jo():e.screen==="login"?a=Ho():e.screen==="exam"?a=Qo()+Yo():e.screen==="teacher"?a=tc():a=Go();const i=ks,r=oc();ks=r;const s=sn||!!(i&&i!==r&&(e.screen==="student"||e.screen==="teacher"));sn=!1,vi(),t.setAttribute("translate","no"),t.classList.add("notranslate"),t.innerHTML=a,os(Ua),Ts(),Es(),cc(),e.screen==="teacher"&&e.currentUser?.role==="teacher"&&(e.teacherTab==="exams"&&e.examStudio?.view==="wizard"||document.getElementById("acc-excel-file-input"))&&Yn().catch(()=>{}),Do(),i&&i!==r&&e.screen==="teacher"&&e.teacherTab==="exams"&&Le(),s?Is({mode:"tab"}):nt()}function cc(){document.querySelectorAll("#brand-home-btn, #mobile-brand-btn").forEach(o=>{o.onclick=()=>{e.screen==="welcome"||e.screen==="login"?qa():e.screen==="teacher"?(e.teacherTab="students",W(),S()):e.screen==="student"?pt("home"):e.screen==="exam"&&e.activeExam?.result&&(e.activeExam=null,e.currentUser?.role==="teacher"&&!e.previewingAsStudent?(e.screen="teacher",W(),S()):pt("home"))}}),document.querySelectorAll("[data-open-settings]").forEach(o=>{o.onclick=()=>{const p=o.getAttribute("data-open-settings");Je(p&&p!=="1"&&p!=="menu"?p:null)}}),document.querySelectorAll("[data-toggle-color-mode]").forEach(o=>{o.onclick=()=>{const p=re().colorMode==="dark"?"light":"dark";ve({colorMode:p}),S(),H(p==="dark"?"\u0110\xE3 b\u1EADt giao di\u1EC7n N\u1EC1n t\u1ED1i d\u1ECBu m\u1EAFt.":"\u0110\xE3 chuy\u1EC3n v\u1EC1 giao di\u1EC7n N\u1EC1n s\xE1ng.","info")}});const t=document.getElementById("btn-toggle-sidebar");t&&(t.onclick=()=>{e.sidebarExpanded=!e.sidebarExpanded,ve({sidebarDefaultExpanded:e.sidebarExpanded}),S()}),document.querySelectorAll("[data-shome-goto]").forEach(o=>{o.onclick=()=>{const p=o.getAttribute("data-shome-goto");p&&pt(p)}}),document.querySelectorAll("[data-outside-theme]").forEach(o=>{o.onclick=()=>{const p=o.getAttribute("data-outside-theme");ye(p)&&ai(p)}});const n=o=>o==="gate"?"bus":"gate";document.querySelectorAll('[data-action="toggle-hero-bg"], [data-toggle-hero-bg]').forEach(o=>{o.onclick=()=>{o.getAttribute("data-toggle-hero-bg")==="login"?e.loginBgMode=n(e.loginBgMode):(e.heroBgMode=n(e.heroBgMode),ve({heroBgMode:e.heroBgMode})),S()}}),["btn-top-login","btn-hero-start"].forEach(o=>{const p=document.getElementById(o);p&&(p.onclick=()=>{Oa()})});const a=document.getElementById("btn-back-welcome");a&&(a.onclick=()=>{qa()});const i=document.getElementById("btn-login-google");i&&(i.onclick=()=>{e.loginSubmitting||fa()});const r=document.getElementById("btn-glogin-switch-email");r&&(r.onclick=()=>{e.loginSubmitting||e.socialFlow?.loading||fa()});const s=Array.from(document.querySelectorAll(".glogin-code-cell"));if(s.length>0&&e.socialFlow?.step==="not_enrolled"){(!Array.isArray(e.socialFlow.codeChars)||e.socialFlow.codeChars.length!==10)&&(e.socialFlow.codeChars=Array(10).fill(""));const o=(p,v=0)=>{const C=String(p||"").replace(/[^A-Za-z0-9]/g,"").toUpperCase();if(!C)return;const D=C.length>=6||String(p||"").includes("-")?0:v,z=e.socialFlow.codeChars;for(let J=0;J<C.length&&D+J<s.length;J+=1){const ee=C[J];z[D+J]=ee,s[D+J].value=ee}e.socialFlow.error="",e.socialFlow.errorField="";const Q=document.getElementById("login-error-box");Q&&Q.remove(),s.forEach(J=>J.classList.remove("is-error"));const Z=document.getElementById("glogin-student-name");if(D+C.length>=s.length&&Z&&!String(Z.value||"").trim())Z.focus();else{const J=Math.min(D+C.length,s.length-1);s[J]?.focus(),s[J]?.select?.()}};s.forEach((p,v)=>{p.onfocus=()=>{try{p.select()}catch{}},p.oninput=C=>{const z=String(C.target.value||"").replace(/[^A-Za-z0-9]/g,"").toUpperCase();if(z.length>1){o(z,v);return}const Q=z.slice(0,1);C.target.value=Q,e.socialFlow&&Array.isArray(e.socialFlow.codeChars)&&(e.socialFlow.codeChars[v]=Q,e.socialFlow.error="",e.socialFlow.errorField="");const Z=document.getElementById("login-error-box");if(Z&&Z.remove(),s.forEach(J=>J.classList.remove("is-error")),Q&&v<s.length-1)s[v+1].focus();else if(Q&&v===s.length-1){const J=document.getElementById("glogin-student-name");J&&!String(J.value||"").trim()&&J.focus()}},p.onkeydown=C=>{C.key==="Backspace"?p.value?(p.value="",e.socialFlow?.codeChars&&(e.socialFlow.codeChars[v]=""),C.preventDefault()):v>0&&(s[v-1].value="",e.socialFlow?.codeChars&&(e.socialFlow.codeChars[v-1]=""),s[v-1].focus(),C.preventDefault()):C.key==="ArrowLeft"&&v>0?(C.preventDefault(),s[v-1].focus()):C.key==="ArrowRight"&&v<s.length-1?(C.preventDefault(),s[v+1].focus()):C.key==="Enter"&&(C.preventDefault(),ba())},p.onpaste=C=>{C.preventDefault();const D=(C.clipboardData||B.clipboardData)?.getData("text")||"";o(D,v)}})}const c=document.getElementById("glogin-student-name");c&&e.socialFlow?.step==="not_enrolled"&&(c.oninput=o=>{if(e.socialFlow){if(e.socialFlow.studentFullName=String(o.target.value||""),e.socialFlow.errorField==="name"){e.socialFlow.error="",e.socialFlow.errorField="";const p=document.getElementById("login-error-box");p&&p.remove()}c.classList.remove("is-error")}},c.onkeydown=o=>{o.key==="Enter"&&(o.preventDefault(),ba())});const u=document.getElementById("btn-glogin-submit-join");u&&(u.onclick=()=>ba());const l=document.getElementById("btn-glogin-check-status");l&&(l.onclick=()=>Vr());const m=document.getElementById("btn-glogin-use-other");m&&(m.onclick=()=>{e.loginSubmitting||e.socialFlow?.loading||(e.socialFlow=null,e.loginError="",fa())});const h=document.getElementById("btn-register-help");h&&(h.onclick=o=>{o&&o.preventDefault(),Ms()}),document.querySelectorAll("[data-nav-tab]").forEach(o=>{o.onclick=()=>pt(o.getAttribute("data-nav-tab"))}),document.querySelectorAll("[data-nav-html-apps]").forEach(o=>{o.onclick=()=>{e.materialFilter="\u1EE8ng d\u1EE5ng HTML",e.materialSearch="",pt("materials")}}),document.querySelectorAll("[data-exam-filter]").forEach(o=>{o.onclick=()=>{e.examFilter=o.getAttribute("data-exam-filter")||"all",S()}});const g=document.getElementById("mobile-exam-filter-select");g&&(g.onchange=o=>{e.examFilter=o.target.value||"all",S()}),document.querySelectorAll("[data-mat-cat]").forEach(o=>{o.onclick=()=>{e.materialFilter=o.getAttribute("data-mat-cat"),S()}});const y=document.getElementById("mobile-mat-filter-select");y&&(y.onchange=o=>{e.materialFilter=o.target.value||"T\u1EA5t c\u1EA3",S()});const b=document.getElementById("material-search-input");b&&(b.oninput=o=>{e.materialSearch=o.target.value;const p=document.getElementById("materials-list-container");p&&(p.innerHTML=ls(),p.querySelectorAll("[data-view-material]").forEach(v=>{v.onclick=()=>Pa(v.getAttribute("data-view-material"))}))}),document.querySelectorAll("[data-view-material]").forEach(o=>{o.onclick=()=>Pa(o.getAttribute("data-view-material"))}),document.querySelectorAll("[data-open-course]").forEach(o=>{o.onclick=p=>{p&&p.target&&p.target.closest&&p.target.closest("[data-delete-course]")||(p&&p.stopPropagation&&p.stopPropagation(),ac(o.getAttribute("data-open-course")))}}),document.querySelectorAll("[data-speak-daily-spark]").forEach(o=>{o.onclick=()=>{const p=aa.length,v=((e.dailySparkIndex||0)%p+p)%p,C=aa[v];C&&Et(`${C.phrase}. ${C.example}`)}}),document.querySelectorAll("[data-next-daily-spark]").forEach(o=>{o.onclick=()=>{const p=B.scrollY;e.dailySparkIndex=((e.dailySparkIndex||0)+1)%aa.length,S(),B.scrollTo(0,p)}}),document.querySelectorAll("[data-daily-quiz-choice]").forEach(o=>{o.onclick=()=>{if(e.dailyQuizSelected!==null&&e.dailyQuizSelected!==void 0)return;const p=ia.length,v=((e.dailyQuizIndex||0)%p+p)%p,C=ia[v],D=parseInt(o.getAttribute("data-daily-quiz-choice"),10);if(!C||Number.isNaN(D))return;const z=B.scrollY;e.dailyQuizSelected=D,D===C.answerIndex?(e.dailyQuizBonusXp=(e.dailyQuizBonusXp||0)+20,S(),B.scrollTo(0,z),H("Tuy\u1EC7t v\u1EDDi! Em nh\u1EADn th\xEAm +20 XP t\u1EEB \u0110\u1ED1 vui 10 gi\xE2y \u{1F389}","success")):(S(),B.scrollTo(0,z),H("C\u1ED1 l\xEAn nh\xE9! Xem g\u1EE3i \xFD \u0111\u1EC3 nh\u1EDB ngay c\u1EE5m t\u1EEB n\xE0y \u2728","info"))}}),document.querySelectorAll("[data-next-daily-quiz]").forEach(o=>{o.onclick=()=>{const p=B.scrollY;e.dailyQuizIndex=((e.dailyQuizIndex||0)+1)%ia.length,e.dailyQuizSelected=null,S(),B.scrollTo(0,p)}}),document.querySelectorAll("[data-open-reminder-exam]").forEach(o=>{o.onclick=()=>{const p=o.getAttribute("data-reminder-id"),v=o.getAttribute("data-open-reminder-exam");p&&ts(p),v?Dt(v,"info"):S()}}),document.querySelectorAll("[data-dismiss-exam-reminder]").forEach(o=>{o.onclick=()=>{const p=o.getAttribute("data-dismiss-exam-reminder");p&&ts(p),S()}}),document.querySelectorAll("[data-open-exam]").forEach(o=>{o.onclick=()=>Dt(o.getAttribute("data-open-exam"),"info")});const x=document.getElementById("btn-back-exam-list");x&&(x.onclick=()=>{if(e.examLobbyId=null,e.examLobbyView="info",e.currentUser?.role==="teacher"&&!e.previewingAsStudent){e.screen="teacher",e.teacherTab="exams",W(),S(),Le();return}W(),S()});const w=document.getElementById("btn-begin-exam");w&&(w.onclick=()=>_n(w.getAttribute("data-exam-id"))),document.querySelectorAll("[data-lobby-view]").forEach(o=>{o.onclick=()=>{const p=o.getAttribute("data-lobby-view");e.examLobbyView=e.examLobbyView===p?"info":p,W(),S()}}),document.querySelectorAll("[data-start-exam]").forEach(o=>{o.onclick=()=>_n(o.getAttribute("data-start-exam"))});const N=()=>{const p=(e.data?.exams||[]).find(z=>z.id===e.activeExam?.examId)?.questions?.length||0,v=Yt(e.activeExam),C=document.getElementById("btn-toggle-qmap");C&&(C.textContent=`C\xE2u ${v}/${p}`);const D=document.getElementById("qmap-answered-count");D&&(D.textContent=String(v))};document.querySelectorAll("[data-pick-q]").forEach(o=>{o.onclick=()=>{if(!e.activeExam||e.activeExam.result)return;const p=parseInt(o.getAttribute("data-pick-q"),10),v=o.getAttribute("data-display-idx"),C=v!==null?parseInt(v,10):p,D=o.getAttribute("data-pick-opt");if(Number.isNaN(p)||!D)return;e.activeExam.answers[p]=D,W();const z=o.closest(".exam-q-card");z&&z.querySelectorAll("[data-pick-q]").forEach(Z=>{Z.classList.toggle("is-selected",Z===o)}),N();const Q=document.querySelector(`[data-qmap-orig="${p}"]`);if(Q&&!e.activeExam.flagged?.[p]&&Q.classList.add("answered"),re().examAutoAdvance){const Z=document.getElementById(`q-card-${C+1}`);Z&&setTimeout(()=>Z.scrollIntoView({behavior:"smooth",block:"center"}),110)}}}),document.querySelectorAll("[data-pick-tfg-q]").forEach(o=>{o.onclick=()=>{if(!e.activeExam||e.activeExam.result)return;const p=parseInt(o.getAttribute("data-pick-tfg-q"),10),v=String(o.getAttribute("data-pick-tfg-key")||"").trim().toLowerCase(),C=String(o.getAttribute("data-pick-tfg-val")||"").trim().toUpperCase();if(Number.isNaN(p)||!v||C!=="TRUE"&&C!=="FALSE")return;const D=e.activeExam.answers[p],z=D&&typeof D=="object"?{...D}:{};z[v]=C,e.activeExam.answers[p]=z,W();const Q=o.closest(".exam-tfg-row");Q&&Q.querySelectorAll("[data-pick-tfg-q]").forEach(ge=>{ge.classList.toggle("is-selected",ge===o)});const J=(e.data?.exams||[]).find(ge=>ge.id===e.activeExam?.examId)?.questions?.[p],ee=Qt(J,z),X=document.querySelector(`[data-tfg-progress="${p}"]`);X&&(X.textContent=`${ee.answered}/${ee.total} \xFD`),N();const be=document.querySelector(`[data-qmap-orig="${p}"]`);be&&!e.activeExam.flagged?.[p]&&(be.classList.toggle("answered",ee.complete),be.classList.toggle("is-partial",ee.partial))}}),document.querySelectorAll("[data-fill-q]").forEach(o=>{o.oninput=p=>{if(!e.activeExam||e.activeExam.result)return;const v=parseInt(o.getAttribute("data-fill-q"),10);if(Number.isNaN(v))return;const C=String(p.target.value||"");C.trim()?e.activeExam.answers[v]=C:delete e.activeExam.answers[v],W(),N();const D=document.querySelector(`[data-qmap-orig="${v}"]`);D&&!e.activeExam.flagged?.[v]&&D.classList.toggle("answered",!!C.trim())}}),document.querySelectorAll("[data-flag-q]").forEach(o=>{o.onclick=()=>{if(!e.activeExam||e.activeExam.result)return;const p=parseInt(o.getAttribute("data-flag-q"),10);if(Number.isNaN(p))return;const v=!e.activeExam.flagged[p];e.activeExam.flagged[p]=v,W(),o.className=`inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 min-h-[36px] rounded-lg text-xs font-bold shrink-0 cursor-pointer transition-colors ${v?"bg-amber-100 text-amber-900 border border-amber-300":"text-ink-muted hover:bg-slate-100"}`;const C=o.querySelector("span");C&&(C.textContent=v?"\u0110\xE3 \u0111\xE1nh d\u1EA5u":"\u0110\xE1nh d\u1EA5u");const D=document.querySelector(`[data-qmap-orig="${p}"]`);if(D){D.classList.toggle("flagged",v);const Q=(e.data?.exams||[]).find(Z=>Z.id===e.activeExam?.examId)?.questions?.[p];if(String(Q?.type||"mcq").toLowerCase()==="tf_group"){const Z=Qt(Q,e.activeExam.answers?.[p]);D.classList.toggle("answered",!v&&Z.complete),D.classList.toggle("is-partial",!v&&Z.partial)}else{const Z=String(e.activeExam.answers?.[p]??"").trim()!=="";D.classList.toggle("answered",!v&&Z)}}}});const j=document.getElementById("btn-toggle-qmap");j&&(j.onclick=()=>{e.examShowQMap=!e.examShowQMap,S()}),["exam-qmap-backdrop","btn-close-qmap"].forEach(o=>{const p=document.getElementById(o);p&&(p.onclick=()=>{e.examShowQMap&&(e.examShowQMap=!1,S())})}),document.querySelectorAll("[data-jump-q]").forEach(o=>{o.onclick=()=>{const p=o.getAttribute("data-jump-q");B.innerWidth<768&&e.examShowQMap&&(e.examShowQMap=!1,S());const v=document.getElementById(`q-card-${p}`);v&&v.scrollIntoView({behavior:"smooth",block:"start"})}});const A=document.getElementById("btn-submit-exam");A&&(A.onclick=()=>{const o=e.activeExam,v=(e.data?.exams||[]).find(D=>D.id===o?.examId)?.questions?.length||0,C=Yt(o);if(re().examConfirmSubmit&&v>0&&C<v){const D=v-C;Ee({title:"X\xE1c nh\u1EADn n\u1ED9p b\xE0i",message:`B\u1EA1n m\u1EDBi tr\u1EA3 l\u1EDDi ${C}/${v} c\xE2u (c\xF2n ${D} c\xE2u ch\u01B0a ch\u1ECDn). B\u1EA1n c\xF3 ch\u1EAFc ch\u1EAFn mu\u1ED1n n\u1ED9p b\xE0i ngay kh\xF4ng?`,confirmLabel:"N\u1ED9p b\xE0i ngay",cancelLabel:"L\xE0m ti\u1EBFp",danger:!1,onConfirm:()=>tn(!1)});return}tn(!1)});const T=document.getElementById("btn-cancel-lab-autologout");T&&(T.onclick=()=>{dt(),e.activeExam&&(e.activeExam.labAutoLogoutCancelled=!0);const o=document.getElementById("lab-autologout-banner");o&&o.remove(),H("\u0110\xE3 h\u1EE7y t\u1EF1 \u0111\u1ED9ng \u0111\u0103ng xu\u1EA5t.","info")});const M=()=>{dt(),ut(),e.activeExam?.timerId&&clearInterval(e.activeExam.timerId),lt();try{document.fullscreenElement&&typeof document.exitFullscreen=="function"&&Promise.resolve(document.exitFullscreen()).catch(()=>{})}catch{}e.activeExam=null,e.examShowQMap=!1},f=()=>{M(),e.currentUser?.role==="teacher"&&!e.previewingAsStudent?(e.screen="teacher",W(),S()):pt("exams")},$=document.getElementById("btn-exit-exam");$&&($.onclick=()=>{if(e.activeExam&&!e.activeExam.result){Ee({title:"Tho\xE1t kh\u1ECFi ph\xF2ng thi?",message:"Em ch\u01B0a n\u1ED9p b\xE0i l\xE0m hi\u1EC7n t\u1EA1i. N\u1EBFu tho\xE1t ra ngo\xE0i, \u0111\xE1p \xE1n \u0111ang ch\u1ECDn c\xF3 th\u1EC3 ch\u01B0a \u0111\u01B0\u1EE3c ghi nh\u1EADn.",confirmLabel:"Tho\xE1t ph\xF2ng thi",danger:!0,onConfirm:f});return}f()});const I=()=>{M(),e.currentUser?.role==="teacher"&&!e.previewingAsStudent?(e.screen="teacher",W(),S()):pt("home")},E=o=>{if(M(),e.currentUser?.role==="teacher"){e.screen="teacher",e.teacherTab="grades",e.teacherGradeExamFilter=o||"all",W(),S();return}e.screen="student",Dt(o,"leaderboard")},L=document.getElementById("btn-exam-back-dash");L&&(L.onclick=I),document.querySelectorAll("[data-eresult-home]").forEach(o=>{o.onclick=I});const q=document.getElementById("btn-result-to-leaderboard");q&&(q.onclick=()=>E(q.getAttribute("data-exam-id"))),document.querySelectorAll("[data-eresult-lb]").forEach(o=>{o.onclick=()=>E(o.getAttribute("data-eresult-lb"))});const R=document.getElementById("btn-eresult-view-answers");R&&(R.onclick=()=>{e.activeExam&&(e.activeExam.resultView="answers",e.activeExam.resultMenuOpen=!1,W(),S(),B.scrollTo({top:0,behavior:"instant"}))});const G=document.getElementById("btn-eresult-back-summary");G&&(G.onclick=()=>{e.activeExam&&(e.activeExam.resultView="summary",e.activeExam.resultMenuOpen=!1,W(),S(),B.scrollTo({top:0,behavior:"instant"}))});const O=document.getElementById("btn-eresult-mobile-menu");if(O&&(O.onclick=o=>{o.stopPropagation(),e.activeExam&&(e.activeExam.resultMenuOpen=!e.activeExam.resultMenuOpen,S())}),e._eresultOutsideClick&&(document.removeEventListener("click",e._eresultOutsideClick),e._eresultOutsideClick=null),e.activeExam?.resultMenuOpen){const o=p=>{const v=document.getElementById("eresult-mobile-dropdown"),C=document.getElementById("btn-eresult-mobile-menu");v&&v.contains(p.target)||C&&C.contains(p.target)||(document.removeEventListener("click",o),e._eresultOutsideClick=null,e.activeExam?.resultMenuOpen&&(e.activeExam.resultMenuOpen=!1,S()))};e._eresultOutsideClick=o,setTimeout(()=>{e._eresultOutsideClick===o&&document.addEventListener("click",o)},0)}const U=document.getElementById("btn-play-exam-tts");U&&(U.onclick=()=>{const o=(e.data?.exams||[]).find(p=>p.id===e.activeExam?.examId);o?.ttsAudioScript&&Et(o.ttsAudioScript)});const F=document.getElementById("btn-stop-exam-tts");F&&(F.onclick=lt),document.querySelectorAll("[data-teacher-tab]").forEach(o=>{o.onclick=()=>{sn=!0,ae=null,ot=null,e.teacherTab=o.getAttribute("data-teacher-tab"),e.courseJourneyCourseId=null,e.courseJourneyPreviewMode=!1,W(),S()}}),e.screen==="teacher"&&e.teacherTab==="students"&&B.MS_MAI_ACCOUNTS_STUDIO&&typeof B.MS_MAI_ACCOUNTS_STUDIO.bind=="function"&&B.MS_MAI_ACCOUNTS_STUDIO.bind(fs()),e.screen==="teacher"&&e.teacherTab==="publicHtml"&&B.MS_MAI_PUBLIC_HTML_STUDIO&&typeof B.MS_MAI_PUBLIC_HTML_STUDIO.bindEvents=="function"&&B.MS_MAI_PUBLIC_HTML_STUDIO.bindEvents(ys());const P=document.getElementById("mat-file-input"),_=document.getElementById("mat-title-input"),V=document.getElementById("mat-cat-input"),K=document.getElementById("mat-html-code-input"),ne=document.getElementById("mat-drive-url-input"),Y=document.getElementById("mat-drive-url-error"),se=document.getElementById("mat-submit-error"),te=document.getElementById("mat-submit-btn"),de=()=>{te&&(te.disabled=!Ta())},le=o=>{e.materialStepError=o,se&&(se.textContent=o,se.classList.toggle("hidden",!o)),o&&H(o,"error")},at=async o=>{if(!o)return;const p=xe(o.name);if(!Zr.has(p)){e.materialStepError="\u0110\u1ECBnh d\u1EA1ng file ch\u01B0a h\u1ED7 tr\u1EE3. Vui l\xF2ng ch\u1ECDn PDF, Word, Video MP4, MP3, \u1EA2nh, HTML ho\u1EB7c ZIP.",e.materialUploadStep===2&&e.materialUploadMode==="file"&&(me=o,ae={error:e.materialStepError,fileName:o.name}),S(),H(e.materialStepError,"error");return}if(o.size<=0){e.materialStepError="T\u1EC7p \u0111ang tr\u1ED1ng (0 byte). Vui l\xF2ng ch\u1ECDn t\u1EC7p kh\xE1c.",S(),H(e.materialStepError,"error");return}const v=p===".html"||p===".htm"||p===".zip";if(!v&&o.size>Ci){e.materialStepError=`T\u1EC7p "${o.name}" (${Be(o.size)}) v\u01B0\u1EE3t qu\xE1 gi\u1EDBi h\u1EA1n 15 MB. H\xE3y ch\u1ECDn t\u1EC7p nh\u1ECF h\u01A1n ho\u1EB7c d\xF9ng Link Google Drive.`,e.materialUploadStep===2&&e.materialUploadMode==="file"&&(me=o,ae={error:e.materialStepError,fileName:o.name}),S(),H(e.materialStepError,"error");return}if(e.materialStepError="",me=o,ae=null,je=null,e.materialUploadMode="file",e.materialUploadStep=2,e.materialTitle=$i(o.name),e.materialCategory=Ti("file",o.name),p===".html"||p===".htm"){const C=o,D=(async()=>{try{const z=await Ma(C);if(me!==C)return;ae=z}catch(z){if(me!==C)return;const Q=z?.message||"Kh\xF4ng th\u1EC3 \u0111\u1ECDc t\u1EC7p HTML.";ae={error:Q,fileName:C.name},H(Q,"error")}})();ot=D,await D,me===C&&S();return}if(S(),v){const C=o;ot=(async()=>{try{const D=await Ba(C);if(me!==C)return;ae=D}catch(D){if(me!==C)return;const z=D?.message||"Kh\xF4ng th\u1EC3 \u0111\u1ECDc g\xF3i \u1EE9ng d\u1EE5ng HTML.";ae={error:z,fileName:C.name},H(z,"error")}finally{if(me===C&&e.teacherTab==="materials"&&e.materialUploadMode==="file"&&e.materialUploadStep===2){const D=document.getElementById("mat-title-input"),z=document.getElementById("mat-cat-input"),Q=document.getElementById("mat-text-input");D&&(e.materialTitle=D.value),z&&z.value&&(e.materialCategory=z.value),Q&&(e.materialNotes=Q.value);const Z=document.activeElement?.id||"",J=document.activeElement?.selectionStart,ee=document.activeElement?.selectionEnd;if(S(),Z){const X=document.getElementById(Z);if(X&&typeof X.focus=="function"&&(X.focus(),typeof J=="number"&&typeof X.setSelectionRange=="function"))try{X.setSelectionRange(J,ee??J)}catch{}}}}})()}},ht=()=>{const o=document.getElementById("mat-file-input");o&&(o.value="",o.click())},gt=document.getElementById("btn-mat-choose-file");gt&&(gt.onclick=ht);const Re=document.getElementById("btn-mat-change-file");Re&&(Re.onclick=ht);const Ve=document.getElementById("btn-mat-choose-html");Ve&&(Ve.onclick=()=>{Ze(),e.materialUploadMode="html",e.materialUploadStep=2,e.materialCategory="\u1EE8ng d\u1EE5ng HTML",S(),setTimeout(()=>document.getElementById("mat-html-code-input")?.focus(),0)});const Ge=document.getElementById("btn-mat-choose-drive");Ge&&(Ge.onclick=()=>{Ze(),e.materialUploadMode="drive",e.materialUploadStep=2,e.materialCategory="T\xE0i li\u1EC7u",S(),setTimeout(()=>document.getElementById("mat-drive-url-input")?.focus(),0)});const it=document.getElementById("btn-mat-switch-source");it&&(it.onclick=()=>{Ze(),S()});const cn=document.getElementById("btn-mat-cancel-wizard");cn&&(cn.onclick=()=>{Ze(),S()}),P&&(P.onchange=()=>{const o=P.files?.[0]||null;o&&at(o)}),document.querySelectorAll("[data-mat-dropzone]").forEach(o=>{o.addEventListener("dragenter",p=>{p.preventDefault(),o.classList.add("is-dragover")}),o.addEventListener("dragover",p=>{p.preventDefault(),o.classList.add("is-dragover")}),o.addEventListener("dragleave",p=>{o.contains(p.relatedTarget)||o.classList.remove("is-dragover")}),o.addEventListener("drop",p=>{p.preventDefault(),o.classList.remove("is-dragover");const v=p.dataTransfer?.files?.[0]||null;v&&at(v)})}),K&&(K.oninput=o=>{e.materialHtmlCode=o.target.value,e.materialStepError="";const p=Ai(e.materialHtmlCode),v=document.getElementById("mat-html-line-status");v&&(v.textContent=p>0?`\u0110\xE3 nh\u1EADn ${p.toLocaleString("vi-VN")} d\xF2ng m\xE3 \u2713`:"Ch\u01B0a c\xF3 m\xE3 HTML",v.className=`tabular-nums font-semibold ${p>0?"text-emerald-700":""}`),de()});const On=()=>{const o=At(e.materialDriveUrl);if(!o.valid){Y&&(Y.textContent=o.error,Y.classList.remove("hidden")),H(o.error,"warning"),ne?.focus();return}e.materialDriveUrl=o.url,e.materialDriveConfirmed=!0,e.materialStepError="",S(),setTimeout(()=>{const p=document.getElementById("mat-title-input");p&&!p.value.trim()&&p.focus()},0)};ne&&(ne.oninput=o=>{e.materialDriveUrl=o.target.value,e.materialDriveConfirmed=!1,e.materialStepError="";const p=o.target.value.trim(),v=At(p);if(Y){const C=!!p&&!v.valid;Y.textContent=C?v.error:"",Y.classList.toggle("hidden",!C)}de()},ne.onkeydown=o=>{o.key==="Enter"&&(o.preventDefault(),On())});const Ut=document.getElementById("btn-mat-confirm-drive");Ut&&(Ut.onclick=On);const qn=document.getElementById("btn-mat-edit-drive");qn&&(qn.onclick=()=>{e.materialDriveConfirmed=!1,S(),setTimeout(()=>document.getElementById("mat-drive-url-input")?.focus(),0)}),_&&(_.oninput=o=>{e.materialTitle=o.target.value,e.materialStepError="",de()}),V&&(V.onchange=o=>{e.materialCategory=o.target.value||"T\xE0i li\u1EC7u"}),document.querySelectorAll("[data-mat-class-pick]").forEach(o=>{o.onclick=()=>{const p=o.getAttribute("data-mat-class-pick");if(p==="ALL")e.materialSelectedClasses=[];else{const v=Array.isArray(e.materialSelectedClasses)?[...e.materialSelectedClasses]:[],C=v.indexOf(p);C>=0?v.splice(C,1):v.push(p),e.materialSelectedClasses=v}S()}});const Ht=document.getElementById("btn-mat-toggle-notes");Ht&&(Ht.onclick=()=>{e.materialShowNotes=!e.materialShowNotes,Ht.setAttribute("aria-expanded",e.materialShowNotes?"true":"false"),Ht.textContent=e.materialShowNotes?"\u2212 \u1EA8n ghi ch\xFA b\u1ED5 sung":"+ Th\xEAm ghi ch\xFA ho\u1EB7c link (kh\xF4ng b\u1EAFt bu\u1ED9c)";const o=document.getElementById("mat-notes-collapse");o&&(o.classList.toggle("hidden",!e.materialShowNotes),e.materialShowNotes?o.classList.add("mt-2"):o.classList.remove("mt-2")),e.materialShowNotes&&document.getElementById("mat-text-input")?.focus()});const ln=document.getElementById("mat-text-input");ln&&(ln.oninput=o=>{e.materialNotes=o.target.value});const Rn=document.getElementById("teacher-upload-material-form");Rn&&(Rn.onsubmit=async o=>{if(o.preventDefault(),St)return;const p=String(document.getElementById("mat-title-input")?.value||e.materialTitle||"").trim(),v=document.getElementById("mat-cat-input")?.value||e.materialCategory||"T\xE0i li\u1EC7u",C=Yr(),D=String(document.getElementById("mat-text-input")?.value||e.materialNotes||"").trim(),z=e.materialUploadMode;if(!p){le("Vui l\xF2ng nh\u1EADp t\xEAn t\xE0i li\u1EC7u tr\u01B0\u1EDBc khi \u0111\u0103ng."),document.getElementById("mat-title-input")?.focus();return}const Q=(X,be)=>{je={text:X,pct:be};const ge=document.getElementById("mat-source-file-status"),Zn=document.getElementById("mat-html-progress-bar");ge&&X&&(ge.textContent=X),Zn&&(Zn.style.width=`${Math.max(0,Math.min(100,be))}%`)};let Z=!1,J=null,ee="";if(z==="html"){const X=document.getElementById("mat-html-code-input")?.value||e.materialHtmlCode||"";if(!X.trim()){le("Vui l\xF2ng d\xE1n m\xE3 HTML tr\u01B0\u1EDBc khi \u0111\u0103ng."),document.getElementById("mat-html-code-input")?.focus();return}const be=Aa(X.replace(/^\uFEFF/,"")),ge=Ia(be);if(ge.length>ya){le("M\xE3 HTML v\u01B0\u1EE3t qu\xE1 gi\u1EDBi h\u1EA1n 10 MB.");return}Z=!0,J={kind:"html",files:[{path:"index.html",contentType:"text/html; charset=utf-8",bytes:ge}],entryFile:"index.html",totalBytes:ge.length}}else if(z==="drive"){const X=At(document.getElementById("mat-drive-url-input")?.value||e.materialDriveUrl);if(!X.valid){le(X.error),document.getElementById("mat-drive-url-input")?.focus();return}ee=X.url}else if(z==="file"){if(!me){le("Ch\u01B0a c\xF3 t\u1EC7p \u0111\u01B0\u1EE3c ch\u1ECDn. Vui l\xF2ng ch\u1ECDn t\u1EC7p t\u1EEB m\xE1y.");return}const X=xe(me.name);if(X===".html"||X===".htm"||X===".zip"){if(Z=!0,ot&&await ot,!ae||ae.error){le(ae?.error||"G\xF3i \u1EE9ng d\u1EE5ng HTML kh\xF4ng h\u1EE3p l\u1EC7.");return}const ge=document.getElementById("mat-html-entry-select")?.value||ae.entryFile||"index.html";J={...ae,entryFile:ge}}else if(me.size>Ci){le("T\u1EC7p v\u01B0\u1EE3t qu\xE1 gi\u1EDBi h\u1EA1n 15 MB. Vui l\xF2ng d\xF9ng Link Google Drive.");return}}else{le("Vui l\xF2ng ch\u1ECDn c\xE1ch \u0111\u0103ng t\xE0i li\u1EC7u.");return}if(St=!0,de(),te){const X=te.querySelector("span");X&&(X.textContent="\u0110ang \u0111\u0103ng t\xE0i li\u1EC7u...")}le("");try{if(Z&&J){const Ne=`app-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`,za=J.entryFile||"index.html",Ka=za.split("/").filter(Boolean).map(vt=>encodeURIComponent(vt)).join("/")||"index.html",fr=J.files.length;Q(`\u0110ang t\u1EA3i \u1EE9ng d\u1EE5ng l\xEAn (0/${fr} file)...`,12);try{await La(Ne,J.files,(vt,mc,vr,Wa)=>{const pc=Wa>0?Math.max(15,Math.round(vr/Wa*100)):100;Q(`\u0110ang t\u1EA3i g\xF3i HTML (${vr}/${Wa} file \xB7 \u0111\u1EE3t ${vt}/${mc})...`,pc)})}catch(vt){throw Nt({appKey:Ne}).catch(()=>{}),vt}Q("\u0110ang l\u01B0u v\xE0o h\u1EC7 th\u1ED1ng...",100),e.data.materials=Array.isArray(e.data.materials)?e.data.materials:[];const br=`mat-${Date.now()}`;if(e.data.materials.unshift({id:br,title:p,category:v||"\u1EE8ng d\u1EE5ng HTML",targetClass:C,sourceType:z==="html"?"html":"file",fileType:J.kind==="zip"?"HTML_ZIP":"HTML",fileSize:Be(J.totalBytes),uploadedAt:new Date().toISOString().slice(0,10),downloads:0,fileUrl:`/html-apps/${Ne}/${Ka}`,appKey:Ne,entryFile:za,bundleFileCount:fr,isHtmlApp:!0,previewText:D}),!await Te(!0))throw e.data.materials=e.data.materials.filter(vt=>vt.id!==br),Nt({appKey:Ne}).catch(()=>{}),new Error("Kh\xF4ng th\u1EC3 l\u01B0u d\u1EEF li\u1EC7u t\xE0i li\u1EC7u l\xEAn m\xE1y ch\u1EE7. Vui l\xF2ng th\u1EED l\u1EA1i.");Ze(),S(),H("\u0110\xE3 \u0111\u0103ng th\xE0nh c\xF4ng!","success");return}if(z==="drive"){e.data.materials=Array.isArray(e.data.materials)?e.data.materials:[];const Ne=`mat-${Date.now()}`;if(e.data.materials.unshift({id:Ne,title:p,category:v||"T\xE0i li\u1EC7u",targetClass:C,sourceType:"drive",fileType:"DRIVE",fileSize:"Google Drive",uploadedAt:new Date().toISOString().slice(0,10),downloads:0,fileUrl:ee,previewText:D}),!await Te(!0))throw e.data.materials=e.data.materials.filter(Ka=>Ka.id!==Ne),new Error("Kh\xF4ng th\u1EC3 l\u01B0u d\u1EEF li\u1EC7u t\xE0i li\u1EC7u l\xEAn m\xE1y ch\u1EE7. Vui l\xF2ng th\u1EED l\u1EA1i.");Ze(),S(),H("\u0110\xE3 \u0111\u0103ng th\xE0nh c\xF4ng!","success");return}const X=me,be=(X.name.split(".").pop()||"FILE").toUpperCase(),ge=Be(X.size);Q(`${ge} \xB7 \u0110ang t\u1EA3i t\u1EC7p l\xEAn m\xE1y ch\u1EE7...`,55);const Zn=await Mn(X);Q(`${ge} \xB7 \u0110\xE3 t\u1EA3i xong \u2713`,100),e.data.materials=Array.isArray(e.data.materials)?e.data.materials:[];const gr=`mat-${Date.now()}`;if(e.data.materials.unshift({id:gr,title:p,category:v||Ti("file",X.name),targetClass:C,sourceType:"file",fileType:be,fileSize:ge,uploadedAt:new Date().toISOString().slice(0,10),downloads:0,fileUrl:Zn.url,previewText:D}),!await Te(!0))throw e.data.materials=e.data.materials.filter(Ne=>Ne.id!==gr),new Error("Kh\xF4ng th\u1EC3 l\u01B0u d\u1EEF li\u1EC7u t\xE0i li\u1EC7u l\xEAn m\xE1y ch\u1EE7. Vui l\xF2ng th\u1EED l\u1EA1i.");Ze(),S(),H("\u0110\xE3 \u0111\u0103ng th\xE0nh c\xF4ng!","success")}catch(X){je=null,le(`Kh\xF4ng th\u1EC3 \u0111\u0103ng t\xE0i li\u1EC7u: ${X?.message||"L\u1ED7i k\u1EBFt n\u1ED1i m\xE1y ch\u1EE7."}`)}finally{St=!1,de();const X=document.getElementById("mat-submit-btn");if(X){const be=X.querySelector("span");be&&(be.textContent="\u0110\u0103ng t\xE0i li\u1EC7u cho h\u1ECDc sinh"),X.disabled=!Ta()}}});const Vn=(o=document)=>{o.querySelectorAll("[data-view-material]").forEach(p=>{p.onclick=()=>Pa(p.getAttribute("data-view-material"))}),o.querySelectorAll("[data-del-material]").forEach(p=>{p.onclick=()=>{const v=p.getAttribute("data-del-material"),C=(e.data.materials||[]).find(z=>z.id===v),D=C?.title||v;Ee({title:"X\xE1c nh\u1EADn x\xF3a t\xE0i li\u1EC7u",message:`B\u1EA1n c\xF3 ch\u1EAFc ch\u1EAFn mu\u1ED1n x\xF3a t\xE0i li\u1EC7u "${D}" kh\xF4ng? H\u1ECDc sinh s\u1EBD kh\xF4ng c\xF2n xem \u0111\u01B0\u1EE3c t\xE0i li\u1EC7u n\xE0y.`,confirmLabel:"X\xF3a t\xE0i li\u1EC7u",cancelLabel:"H\u1EE7y",danger:!0,onConfirm:async()=>{if(C&&Tt(C))try{await Nt(C)}catch(z){H(z.message||"Kh\xF4ng th\u1EC3 x\xF3a g\xF3i \u1EE9ng d\u1EE5ng tr\xEAn m\xE1y ch\u1EE7.","error");return}So(v),e.data.materials=(e.data.materials||[]).filter(z=>z.id!==v),await Te(),S(),H(`\u0110\xE3 x\xF3a t\xE0i li\u1EC7u "${D}".`,"info")}})}})},ft=document.getElementById("teacher-materials-list");ft&&Vn(ft);const Gn=document.getElementById("teacher-mat-search-input");Gn&&(Gn.oninput=o=>{e.teacherMaterialSearch=o.target.value;const p=document.getElementById("teacher-materials-list");p&&(p.innerHTML=ds(e.data.materials||[],e.teacherMaterialSearch),Vn(p))}),e.screen==="teacher"&&e.teacherTab==="exams"&&B.MS_MAI_EXAM_STUDIO&&typeof B.MS_MAI_EXAM_STUDIO.bind=="function"&&B.MS_MAI_EXAM_STUDIO.bind(gs());const Ae=document.getElementById("tab-course-list");Ae&&(Ae.onclick=()=>{e.courseSubTab="list",e.courseFormError="",W(),S()});const dn=document.getElementById("tab-course-create");dn&&(dn.onclick=()=>{e.courseSubTab!=="editor"&&Un()});const un=document.getElementById("btn-header-create-course");un&&(un.onclick=()=>Un());const mn=document.getElementById("btn-empty-create-course");mn&&(mn.onclick=()=>Un()),document.querySelectorAll("[data-edit-course]").forEach(o=>{o.onclick=()=>Jt(o.getAttribute("data-edit-course"))}),document.querySelectorAll("[data-delete-course]").forEach(o=>{o.onclick=p=>{p&&p.stopPropagation&&p.stopPropagation();const v=o.getAttribute("data-delete-course"),C=e.data?.courses||[],D=C.find(Z=>Z.id===v);if(!D)return;const Q=fe(D).units.reduce((Z,J)=>Z+(J.items||[]).length,0);Ee({title:"X\xF3a kh\xF3a h\u1ECDc",message:`B\u1EA1n c\xF3 ch\u1EAFc mu\u1ED1n x\xF3a kh\xF3a h\u1ECDc "${D.title}" (${Q} b\xE0i h\u1ECDc)? Thao t\xE1c n\xE0y kh\xF4ng th\u1EC3 ho\xE0n t\xE1c.`,confirmLabel:"X\xF3a kh\xF3a h\u1ECDc",cancelLabel:"H\u1EE7y",danger:!0,onConfirm:async()=>{const Z=C.slice();if(e.data.courses=C.filter(ee=>ee.id!==v),!await Te(!0)){e.data.courses=Z,S(),H("Kh\xF4ng th\u1EC3 x\xF3a kh\xF3a h\u1ECDc. Vui l\xF2ng th\u1EED l\u1EA1i.","error");return}e.courseEditingId===v&&(Dn(),e.courseSubTab="list"),W(),S(),H(`\u0110\xE3 x\xF3a kh\xF3a h\u1ECDc "${D.title}".`,"success")}})}});const Ls=document.getElementById("btn-course-back-list");Ls&&(Ls.onclick=()=>{Dn(),e.courseSubTab="list",W(),S()});const Ns=()=>{const o=e.courseStudioDraft,p=e.courseStudioSelectedUnitIdx,v=e.courseStudioSelectedItemIdx;e.courseStudioView==="item_editor"&&o?.units?.[p]?.items&&(e.courseStudioIsNewItem?(o.units[p].items.splice(v,1),e.courseStudioIsNewItem=!1):e.courseStudioItemSnapshot&&o.units[p].items[v]&&(o.units[p].items[v]=Mt(e.courseStudioItemSnapshot,v)))};document.querySelectorAll("[data-cadmin-nav]").forEach(o=>{o.onclick=()=>{const p=o.getAttribute("data-cadmin-nav")||"hub";e.courseStudioView==="item_editor"?Ns():ce(),e.courseStudioRenamingTopic=!1,e.courseFormError="",e.courseStudioView=p,W(),S(),Le()}});const Ds=document.getElementById("btn-cadmin-preview-student");Ds&&(Ds.onclick=()=>{ce(),e.courseStudioReturnView=e.courseStudioView==="students"?"students":e.courseStudioView==="publish"?"publish":"hub",e.courseStudioView="preview",e.courseJourneyTab="journey",e.courseJourneySelectedDay=null,W(),S(),Le()});const js=document.getElementById("btn-cadmin-exit-preview");js&&(js.onclick=()=>{e.courseStudioView=e.courseStudioReturnView||"hub",e.courseJourneyCourseId=null,e.courseJourneyPreviewMode=!1,W(),S()});const Us=document.getElementById("btn-cadmin-toggle-publish");Us&&(Us.onclick=async()=>{e.courseStudioDraft&&(e.courseStudioDraft.status==="published"?await ke({unpublish:!0}):await ke({publish:!0}))});const Hs=document.getElementById("btn-cadmin-add-topic");Hs&&(Hs.onclick=async()=>{if(!e.courseStudioDraft)return;const o=e.courseStudioDraft.units||[];o.push({id:ka("unit"),title:`UNIT ${o.length+1}`,visible:!1,items:[]}),e.courseStudioDraft.units=o,S(),await ke({publish:!1,silent:!0}),H(`\u0110\xE3 th\xEAm ch\u1EE7 \u0111\u1EC1 UNIT ${o.length}.`,"success")}),document.querySelectorAll("[data-topic-visible-toggle]").forEach(o=>{o.onclick=async p=>{p&&p.stopPropagation&&p.stopPropagation();const v=parseInt(o.getAttribute("data-topic-visible-toggle"),10),C=e.courseStudioDraft?.units?.[v];C&&(C.visible=C.visible===!1,S(),await ke({publish:!1,silent:!0}),H(C.visible?`\u0110\xE3 b\u1EADt hi\u1EC3n th\u1ECB "${C.title}" v\u1EDBi h\u1ECDc sinh.`:`\u0110\xE3 \u1EA9n "${C.title}" kh\u1ECFi h\u1ECDc sinh.`,"info"))}}),document.querySelectorAll("[data-open-topic]").forEach(o=>{o.onclick=p=>{if(p.target&&p.target.closest&&p.target.closest(".cadmin-drag-handle, .cadmin-move-group, .cadmin-move-btn, [data-topic-visible-toggle]"))return;const v=parseInt(o.getAttribute("data-open-topic"),10);Number.isNaN(v)||(e.courseStudioTopicIdx=v,e.courseStudioItemTypeFilter="all",e.courseStudioRenamingTopic=!1,e.courseStudioView="topic_detail",W(),S())}}),document.querySelectorAll(".cadmin-move-group").forEach(o=>{o.onclick=p=>{p&&p.stopPropagation&&p.stopPropagation()}}),document.querySelectorAll("[data-move-topic-up]").forEach(o=>{o.onclick=p=>{p&&p.stopPropagation&&p.stopPropagation();const v=parseInt(o.getAttribute("data-move-topic-up"),10);Number.isNaN(v)||v<=0||Zt(v,v-1)}}),document.querySelectorAll("[data-move-topic-down]").forEach(o=>{o.onclick=p=>{p&&p.stopPropagation&&p.stopPropagation();const v=parseInt(o.getAttribute("data-move-topic-down"),10),C=e.courseStudioDraft?.units?.length||0;Number.isNaN(v)||v>=C-1||Zt(v,v+1)}}),document.querySelectorAll('.cadmin-topic-card[draggable="true"]').forEach(o=>{o.ondragstart=p=>{const v=parseInt(o.getAttribute("data-topic-idx"),10);Number.isNaN(v)||(He=v,Ue=null,o.classList.add("is-dragging"),p.dataTransfer&&(p.dataTransfer.effectAllowed="move",p.dataTransfer.setData("text/plain",`topic:${v}`)))},o.ondragover=p=>{He!==null&&(p.preventDefault(),o.classList.add("is-drag-over"))},o.ondragleave=()=>{o.classList.remove("is-drag-over")},o.ondrop=p=>{if(He===null)return;p.preventDefault(),o.classList.remove("is-drag-over");const v=parseInt(o.getAttribute("data-topic-idx"),10),C=He;He=null,!Number.isNaN(C)&&!Number.isNaN(v)&&C!==v&&Zt(C,v)},o.ondragend=()=>{He=null,document.querySelectorAll(".cadmin-topic-card").forEach(p=>{p.classList.remove("is-dragging","is-drag-over")})}}),document.querySelectorAll("[data-topic-drag-handle]").forEach(o=>{o.onclick=p=>{p&&p.stopPropagation&&p.stopPropagation()},o.onkeydown=p=>{const v=parseInt(o.getAttribute("data-topic-drag-handle"),10),C=e.courseStudioDraft?.units?.length||0;Number.isNaN(v)||(p.key==="ArrowUp"&&v>0?(p.preventDefault(),Zt(v,v-1),document.querySelector(`[data-topic-drag-handle="${v-1}"]`)?.focus()):p.key==="ArrowDown"&&v<C-1&&(p.preventDefault(),Zt(v,v+1),document.querySelector(`[data-topic-drag-handle="${v+1}"]`)?.focus()))}});const _s=document.getElementById("btn-cadmin-rename-topic");_s&&(_s.onclick=()=>{if(e.courseStudioRenamingTopic=!e.courseStudioRenamingTopic,S(),e.courseStudioRenamingTopic){const o=document.getElementById("cadmin-rename-topic-input");o&&(o.focus(),o.select())}});const Ps=async()=>{const o=document.getElementById("cadmin-rename-topic-input"),p=e.courseStudioTopicIdx,v=e.courseStudioDraft?.units?.[p];if(!v||!o)return;const C=o.value.trim();if(!C){H("T\xEAn ch\u1EE7 \u0111\u1EC1 kh\xF4ng \u0111\u01B0\u1EE3c \u0111\u1EC3 tr\u1ED1ng.","warning"),o.focus();return}v.title=C,e.courseStudioRenamingTopic=!1,S(),await ke({publish:!1,silent:!0}),H(`\u0110\xE3 \u0111\u1ED5i t\xEAn ch\u1EE7 \u0111\u1EC1 th\xE0nh "${C}".`,"success")},Fs=document.getElementById("btn-cadmin-rename-topic-save");Fs&&(Fs.onclick=Ps);const Os=document.getElementById("btn-cadmin-rename-topic-cancel");Os&&(Os.onclick=()=>{e.courseStudioRenamingTopic=!1,S()});const qs=document.getElementById("cadmin-rename-topic-input");qs&&(qs.onkeydown=o=>{o.key==="Enter"?(o.preventDefault(),Ps()):o.key==="Escape"&&(o.preventDefault(),e.courseStudioRenamingTopic=!1,S())}),document.querySelectorAll("[data-cadmin-item-filter]").forEach(o=>{o.onclick=()=>{e.courseStudioItemTypeFilter=o.getAttribute("data-cadmin-item-filter")||"all",S()}});const Rs=()=>{const o=e.courseStudioDraft,p=e.courseStudioTopicIdx,v=o?.units?.[p];if(!v)return;const C=e.courseStudioItemTypeFilter,D=["lecture","document","exam","link"].includes(C)?C:"lecture",z=o.gradingPolicy?.defaultMaxAttempts??2,Q={lecture:`B\xE0i gi\u1EA3ng ${v.items.length+1}`,document:`T\xE0i li\u1EC7u ${v.items.length+1}`,exam:`\u0110\u1EC1 thi ${v.items.length+1}`,link:`Li\xEAn k\u1EBFt ${v.items.length+1}`},Z=Mt({id:ka("item"),type:D,title:Q[D]||`M\u1EE5c ${v.items.length+1}`,duration:D==="exam"?"40 ph\xFAt":"15 ph\xFAt",questionCount:D==="exam"?40:0,maxAttempts:D==="exam"?z:0,required:!0,visible:!0},v.items.length);v.items.push(Z),Pi(p,v.items.length-1,{isNew:!0});const J=document.getElementById("cadmin-item-title");J&&(J.focus(),J.select())},Vs=document.getElementById("btn-cadmin-add-item");Vs&&(Vs.onclick=Rs);const Gs=document.getElementById("btn-cadmin-empty-add-item");Gs&&(Gs.onclick=Rs),document.querySelectorAll("[data-edit-topic-item]").forEach(o=>{o.onclick=p=>{p&&p.stopPropagation&&p.stopPropagation();const v=parseInt(o.getAttribute("data-edit-topic-item"),10);Number.isNaN(v)||Pi(e.courseStudioTopicIdx,v,{isNew:!1})}}),document.querySelectorAll("[data-delete-topic-item]").forEach(o=>{o.onclick=p=>{p&&p.stopPropagation&&p.stopPropagation();const v=e.courseStudioTopicIdx,C=parseInt(o.getAttribute("data-delete-topic-item"),10),D=e.courseStudioDraft?.units?.[v],z=D?.items?.[C];!D||!z||Ee({title:"X\xF3a m\u1EE5c h\u1ECDc",message:`B\u1EA1n c\xF3 ch\u1EAFc mu\u1ED1n x\xF3a "${z.title}" kh\u1ECFi ${D.title}?`,confirmLabel:"X\xF3a m\u1EE5c",cancelLabel:"H\u1EE7y",danger:!0,onConfirm:async()=>{D.items.splice(C,1),S(),await ke({publish:!1,silent:!0}),H(`\u0110\xE3 x\xF3a "${z.title}".`,"success")}})}}),document.querySelectorAll('.cadmin-item-card[draggable="true"]').forEach(o=>{o.ondragstart=p=>{const v=parseInt(o.getAttribute("data-item-orig-idx"),10);Number.isNaN(v)||(Ue={uIdx:e.courseStudioTopicIdx,iIdx:v},He=null,o.classList.add("is-dragging"),p.dataTransfer&&(p.dataTransfer.effectAllowed="move",p.dataTransfer.setData("text/plain",`item:${v}`)))},o.ondragover=p=>{Ue&&(p.preventDefault(),o.classList.add("is-drag-over"))},o.ondragleave=()=>{o.classList.remove("is-drag-over")},o.ondrop=p=>{if(!Ue)return;p.preventDefault(),o.classList.remove("is-drag-over");const v=parseInt(o.getAttribute("data-item-orig-idx"),10),C=Ue;Ue=null,C&&!Number.isNaN(v)&&C.iIdx!==v&&Xt(C.uIdx,C.iIdx,e.courseStudioTopicIdx,v)},o.ondragend=()=>{Ue=null,document.querySelectorAll(".cadmin-item-card").forEach(p=>{p.classList.remove("is-dragging","is-drag-over")})}});const zs=o=>{const p=String(o||"").split(":");return{uIdx:parseInt(p[0],10),fromI:parseInt(p[1],10),toI:parseInt(p[2],10)}};document.querySelectorAll("[data-move-item-up]").forEach(o=>{o.onclick=p=>{p&&p.stopPropagation&&p.stopPropagation();const{uIdx:v,fromI:C,toI:D}=zs(o.getAttribute("data-move-item-up"));Number.isNaN(v)||Number.isNaN(C)||Number.isNaN(D)||D<0||Xt(v,C,v,D)}}),document.querySelectorAll("[data-move-item-down]").forEach(o=>{o.onclick=p=>{p&&p.stopPropagation&&p.stopPropagation();const{uIdx:v,fromI:C,toI:D}=zs(o.getAttribute("data-move-item-down"));Number.isNaN(v)||Number.isNaN(C)||Number.isNaN(D)||D<0||Xt(v,C,v,D)}}),document.querySelectorAll("[data-item-drag-handle]").forEach(o=>{o.onclick=p=>{p&&p.stopPropagation&&p.stopPropagation()},o.onkeydown=p=>{const v=String(o.getAttribute("data-item-drag-handle")||"").split(":"),C=parseInt(v[0],10),D=parseInt(v[1],10),z=e.courseStudioDraft?.units?.[C]?.items||[];if(Number.isNaN(C)||Number.isNaN(D)||!z.length)return;const Q=["all","lecture","document","exam","link"].includes(e.courseStudioItemTypeFilter)?e.courseStudioItemTypeFilter:"all",Z=z.map((ee,X)=>({it:ee,idx:X})).filter(({it:ee})=>Q==="all"||ee.type===Q).map(({idx:ee})=>ee),J=Z.indexOf(D);if(!(J<0)){if(p.key==="ArrowUp"&&J>0){p.preventDefault();const ee=Z[J-1];Xt(C,D,C,ee),document.querySelector(`[data-item-drag-handle="${C}:${ee}"]`)?.focus()}else if(p.key==="ArrowDown"&&J<Z.length-1){p.preventDefault();const ee=Z[J+1];Xt(C,D,C,ee),document.querySelector(`[data-item-drag-handle="${C}:${ee}"]`)?.focus()}}}}),document.querySelectorAll("[data-cadmin-step]").forEach(o=>{o.onclick=()=>{ce();const p=parseInt(o.getAttribute("data-cadmin-step"),10);Number.isNaN(p)||(e.courseStudioEditorStep=e.courseStudioEditorStep===p?0:p,S())}}),document.querySelectorAll("[data-cadmin-item-type]").forEach(o=>{o.onclick=()=>{if(!e.courseStudioItemDraft)return;ce();const p=o.getAttribute("data-cadmin-item-type")||"lecture",v=e.courseStudioItemDraft.type;e.courseStudioItemDraft.type=p,p==="exam"?(e.courseStudioItemDraft.maxAttempts||(e.courseStudioItemDraft.maxAttempts=e.courseStudioDraft?.gradingPolicy?.defaultMaxAttempts??2),v!=="exam"&&e.courseStudioItemDraft.duration==="15 ph\xFAt"&&(e.courseStudioItemDraft.duration="40 ph\xFAt")):v==="exam"&&e.courseStudioItemDraft.duration==="40 ph\xFAt"&&(e.courseStudioItemDraft.duration="15 ph\xFAt"),S()}});const bt=(o,p,v=!1)=>{const C=document.getElementById(o);C&&(C.oninput=()=>{if(e.courseStudioItemDraft){if(v){const D=parseInt(C.value,10);e.courseStudioItemDraft[p]=Number.isFinite(D)&&D>=0?D:0}else e.courseStudioItemDraft[p]=C.value,p==="rawContent"&&(e.courseStudioItemDraft.content=zt(C.value));Ea()}})};bt("cadmin-item-title","title"),bt("cadmin-item-questions","questionCount",!0),bt("cadmin-item-duration","duration"),bt("cadmin-item-due","dueDate"),bt("cadmin-item-attempts","maxAttempts",!0),bt("cadmin-item-url","url"),bt("cadmin-item-content","rawContent");const Ra=document.getElementById("cadmin-item-exam-select");Ra&&(Ra.onchange=()=>{if(!e.courseStudioItemDraft)return;ce();const o=Ra.value;e.courseStudioItemDraft.examId=o;const p=(e.data?.exams||[]).find(v=>v.id===o);p&&(e.courseStudioItemDraft.questionCount=(p.questions||[]).length,e.courseStudioItemDraft.duration=`${p.durationMinutes||40} ph\xFAt`,(!e.courseStudioItemDraft.title.trim()||/^(Đề thi|Bài giảng|Tài liệu|Liên kết) \d+$/i.test(e.courseStudioItemDraft.title.trim()))&&(e.courseStudioItemDraft.title=p.title)),S()});const Ks=document.getElementById("btn-cadmin-item-upload"),pn=document.getElementById("cadmin-item-file-input");Ks&&pn&&(Ks.onclick=()=>pn.click(),pn.onchange=async()=>{const o=pn.files?.[0];if(!o||!e.courseStudioItemDraft)return;const p=xe(o.name),v=p===".html"||p===".htm"||p===".zip",C=15*1024*1024;if(!v&&o.size>C){H(`File "${o.name}" v\u01B0\u1EE3t qu\xE1 gi\u1EDBi h\u1EA1n 15 MB.`,"warning"),pn.value="";return}ce(),$t=!0,S();try{if(v){const D=await xo(o);e.courseStudioItemDraft.attachment={type:"html-app",name:o.name,url:D.url,appKey:D.appKey,entryFile:D.entryFile,bundleFileCount:D.bundleFileCount,isHtmlApp:!0,fileType:p===".zip"?"HTML_ZIP":"HTML",fileSize:Be(D.totalBytes||o.size)},e.courseStudioItemDraft.url=D.url,H(`\u0110\xE3 t\u1EA3i l\xEAn \u1EE9ng d\u1EE5ng HTML "${o.name}".`,"success")}else{const D=await Mn(o);e.courseStudioItemDraft.attachment={type:"file",name:D.filename||o.name,url:D.url,fileType:p.replace(".","").toUpperCase()||"FILE",fileSize:Be(o.size)},e.courseStudioItemDraft.url=D.url,H(`\u0110\xE3 t\u1EA3i l\xEAn t\u1EC7p "${o.name}".`,"success")}}catch(D){H(D?.message||"Kh\xF4ng th\u1EC3 t\u1EA3i t\u1EC7p l\xEAn.","error")}finally{$t=!1,S()}});const Ws=document.getElementById("btn-cadmin-item-remove-att");Ws&&(Ws.onclick=()=>{if(!e.courseStudioItemDraft)return;ce();const o=e.courseStudioItemDraft.attachment?.url||"";e.courseStudioItemDraft.attachment=null,e.courseStudioItemDraft.url===o&&(e.courseStudioItemDraft.url=""),S()});const zn=document.getElementById("cadmin-item-visible");zn&&(zn.onclick=()=>{if(!e.courseStudioItemDraft)return;const o=e.courseStudioItemDraft.visible===!1;e.courseStudioItemDraft.visible=o,zn.setAttribute("aria-checked",String(o)),zn.classList.toggle("is-on",o),Ea()});const Kn=document.getElementById("cadmin-item-required");Kn&&(Kn.onclick=()=>{if(!e.courseStudioItemDraft)return;const o=e.courseStudioItemDraft.required===!1;e.courseStudioItemDraft.required=o,Kn.setAttribute("aria-checked",String(o)),Kn.classList.toggle("is-on",o),Ea()});const Js=()=>{Ns(),e.courseStudioView="topic_detail",W(),S()},Xs=document.getElementById("btn-cadmin-item-cancel");Xs&&(Xs.onclick=Js);const Zs=document.getElementById("btn-cadmin-editor-back");Zs&&(Zs.onclick=Js);const Qs=document.getElementById("btn-cadmin-item-save");Qs&&(Qs.onclick=async()=>{if(ce(),e.courseStudioItemDraft&&!String(e.courseStudioItemDraft.title||"").trim()){H("Vui l\xF2ng nh\u1EADp T\xEAn m\u1EE5c tr\u01B0\u1EDBc khi l\u01B0u.","warning"),e.courseStudioEditorStep=1,S(),document.getElementById("cadmin-item-title")?.focus();return}e.courseStudioIsNewItem=!1,ji(),await ke({publish:!1,nextView:"topic_detail"})});const Va=document.getElementById("cadmin-progress-class-select");Va&&(Va.onchange=()=>{e.courseStudioProgressClassFilter=Va.value||"ALL",S()});const Ys=document.getElementById("btn-cadmin-filter-remind");Ys&&(Ys.onclick=()=>{e.courseStudioProgressNeedsRemindOnly=!e.courseStudioProgressNeedsRemindOnly,S()});const er=document.getElementById("btn-cadmin-export-progress");er&&(er.onclick=()=>{if(!e.courseStudioDraft)return;const o=jn(e.courseStudioDraft);ro(e.courseStudioDraft,o.visibleRows)});const tr=document.getElementById("btn-cadmin-bulk-remind");tr&&(tr.onclick=()=>{if(!e.courseStudioDraft)return;const o=jn(e.courseStudioDraft);_i(e.courseStudioDraft,o.needsRemindRows)}),document.querySelectorAll("[data-remind-student]").forEach(o=>{o.onclick=()=>{if(!e.courseStudioDraft)return;const p=String(o.getAttribute("data-remind-student")||"").trim().toUpperCase(),C=jn(e.courseStudioDraft).allRows.find(D=>D.codeUpper===p);C&&_i(e.courseStudioDraft,[C])}});const _t=(o,p)=>{const v=document.getElementById(o);v&&(v.oninput=()=>{e.courseStudioDraft&&(e.courseStudioDraft[p]=v.value)})};_t("cadmin-info-title","title"),_t("cadmin-info-desc","subtitle"),_t("cadmin-info-instructor","instructorName"),_t("cadmin-week-label","weekLabel"),_t("cadmin-weekly-schedule","weeklySchedule"),_t("cadmin-meet-url","meetUrl"),document.querySelectorAll("[data-cadmin-class-chip]").forEach(o=>{o.onclick=()=>{if(!e.courseStudioDraft)return;ce();const p=o.getAttribute("data-cadmin-class-chip");if(p==="ALL")e.courseStudioDraft.targetClass="T\u1EA5t c\u1EA3 l\u1EDBp";else{const v=Qe(e.courseStudioDraft.targetClass),C=v.findIndex(D=>D.toUpperCase()===p.toUpperCase());C>=0?v.splice(C,1):v.push(p),e.courseStudioDraft.targetClass=v.length>0?v.join(", "):"T\u1EA5t c\u1EA3 l\u1EDBp"}S()}});const nr=document.getElementById("btn-cadmin-add-custom-class"),Wn=document.getElementById("cadmin-custom-class-input"),ar=()=>{if(!e.courseStudioDraft||!Wn)return;const o=Wn.value.trim().toUpperCase().replace(/^LỚP\s+/i,"");if(!o)return;ce();const p=Qe(e.courseStudioDraft.targetClass);p.some(v=>v.toUpperCase()===o)||p.push(o),e.courseStudioDraft.targetClass=p.join(", "),S()};nr&&(nr.onclick=ar),Wn&&(Wn.onkeydown=o=>{o.key==="Enter"&&(o.preventDefault(),ar())});const ir=document.getElementById("btn-cadmin-upload-cover"),hn=document.getElementById("cadmin-cover-file-input");ir&&hn&&(ir.onclick=()=>hn.click(),hn.onchange=async()=>{const o=hn.files?.[0];if(!(!o||!e.courseStudioDraft)){if(o.size>10*1024*1024){H("\u1EA2nh b\xECa v\u01B0\u1EE3t qu\xE1 gi\u1EDBi h\u1EA1n 10 MB.","warning"),hn.value="";return}ce(),Ft=!0,S();try{const p=await Mn(o);e.courseStudioDraft.coverImage=p.url,H("\u0110\xE3 t\u1EA3i \u1EA3nh b\xECa kh\xF3a h\u1ECDc!","success")}catch(p){H(p?.message||"Kh\xF4ng th\u1EC3 t\u1EA3i \u1EA3nh b\xECa l\xEAn.","error")}finally{Ft=!1,S()}}});const sr=document.getElementById("btn-cadmin-remove-cover");sr&&(sr.onclick=()=>{e.courseStudioDraft&&(ce(),e.courseStudioDraft.coverImage="",S())}),document.querySelectorAll("[data-cadmin-gradient]").forEach(o=>{o.onclick=()=>{e.courseStudioDraft&&(ce(),e.courseStudioDraft.gradient=o.getAttribute("data-cadmin-gradient")||"from-rose-600 to-red-700",S())}});const rr=document.getElementById("btn-cadmin-save-info");rr&&(rr.onclick=async()=>{await ke({publish:!1,nextView:"hub"})}),document.querySelectorAll("[data-sch-field]").forEach(o=>{const p=()=>{if(!e.courseStudioDraft)return;const v=String(o.getAttribute("data-sch-field")||"").split(":"),C=parseInt(v[0],10),D=v[1],z=e.courseStudioDraft.schedule?.[C];z&&D&&(z[D]=o.value)};o.oninput=p,o.onchange=p}),document.querySelectorAll("[data-remove-schedule]").forEach(o=>{o.onclick=()=>{if(!e.courseStudioDraft)return;const p=parseInt(o.getAttribute("data-remove-schedule"),10);Number.isNaN(p)||(ce(),e.courseStudioDraft.schedule.splice(p,1),S())}});const or=document.getElementById("btn-cadmin-add-schedule");or&&(or.onclick=()=>{e.courseStudioDraft&&(ce(),e.courseStudioDraft.schedule=Array.isArray(e.courseStudioDraft.schedule)?e.courseStudioDraft.schedule:[],e.courseStudioDraft.schedule.push({id:ka("sch"),time:"19:00",dayLabel:"H\xD4M NAY",dayNumber:"21",title:"Bu\u1ED5i h\u1ECDc m\u1EDBi",subtitle:"Google Meet \xB7 90 ph\xFAt",status:"soon"}),S())});const cr=document.getElementById("btn-cadmin-save-schedule");cr&&(cr.onclick=async()=>{await ke({publish:!1,nextView:"hub"})});const lr=document.getElementById("btn-cadmin-save-grading");lr&&(lr.onclick=async()=>{e.courseStudioDraft&&(ce(),e.courseStudioDraft.gradingPolicy=e.courseStudioDraft.gradingPolicy||{},e.courseStudioDraft.gradingPolicy.configured=!0,await ke({publish:!1,nextView:"hub"}))}),document.querySelectorAll("[data-cadmin-pub-status]").forEach(o=>{o.onclick=()=>{e.courseStudioDraft&&(ce(),e.courseStudioDraft.status=o.getAttribute("data-cadmin-pub-status")==="published"?"published":"draft",S())}}),document.querySelectorAll("[data-cadmin-pub-mode]").forEach(o=>{o.onclick=()=>{e.courseStudioDraft&&(ce(),e.courseStudioDraft.publishSettings=e.courseStudioDraft.publishSettings||{},e.courseStudioDraft.publishSettings.mode=o.getAttribute("data-cadmin-pub-mode")==="scheduled"?"scheduled":"immediate",S())}});const Jn=document.getElementById("cadmin-publish-allow-preview");Jn&&(Jn.onclick=()=>{if(!e.courseStudioDraft)return;ce(),e.courseStudioDraft.publishSettings=e.courseStudioDraft.publishSettings||{};const o=!e.courseStudioDraft.publishSettings.allowPreviewBeforeOpen;e.courseStudioDraft.publishSettings.allowPreviewBeforeOpen=o,Jn.setAttribute("aria-checked",String(o)),Jn.classList.toggle("is-on",o)});const Xn=document.getElementById("cadmin-publish-show-catalog");Xn&&(Xn.onclick=()=>{if(!e.courseStudioDraft)return;ce(),e.courseStudioDraft.publishSettings=e.courseStudioDraft.publishSettings||{};const o=e.courseStudioDraft.publishSettings.showInCatalog===!1;e.courseStudioDraft.publishSettings.showInCatalog=o,Xn.setAttribute("aria-checked",String(o)),Xn.classList.toggle("is-on",o)});const dr=document.getElementById("btn-cadmin-save-publish");dr&&(dr.onclick=async()=>{await ke({publish:!1,nextView:"hub"})});const gn=()=>{if(Hn()&&e.courseStudioDraft)return fe(e.courseStudioDraft);const o=(e.data?.courses||[]).find(p=>p.id===e.courseJourneyCourseId);return o?fe(o):null},ur=document.getElementById("btn-journey-back");ur&&(ur.onclick=()=>{if(Hn()){e.courseStudioView=e.courseStudioReturnView||"hub",W(),S();return}e.courseJourneyCourseId=null,W(),S()});const mr=document.getElementById("btn-journey-bookmark");mr&&(mr.onclick=async()=>{if(Hn()){H("\u0110ang \u1EDF ch\u1EBF \u0111\u1ED9 xem tr\u01B0\u1EDBc \u2014 kh\xF4ng thay \u0111\u1ED5i m\u1EE5c y\xEAu th\xEDch.","info");return}const o=gn();if(!o)return;const p=Ln(o.id);await Nn(o.id,{bookmarked:!p.bookmarked}),H(p.bookmarked?"\u0110\xE3 b\u1ECF l\u01B0u kh\xF3a h\u1ECDc.":"\u0110\xE3 l\u01B0u kh\xF3a h\u1ECDc v\xE0o m\u1EE5c y\xEAu th\xEDch!","info")}),document.querySelectorAll("[data-journey-tab]").forEach(o=>{o.onclick=()=>{e.courseJourneyTab=o.getAttribute("data-journey-tab")||"journey",W(),S()}});const Ga=document.getElementById("btn-journey-resume");Ga&&(Ga.onclick=()=>{const o=gn();if(!o)return;const p=String(Ga.getAttribute("data-resume-item")||"").split(":"),v=parseInt(p[0],10),C=parseInt(p[1],10);!Number.isNaN(v)&&!Number.isNaN(C)&&Ri(o,v,C)}),document.querySelectorAll("[data-toggle-journey-station]").forEach(o=>{o.onclick=()=>{const p=gn();if(!p)return;const v=parseInt(o.getAttribute("data-toggle-journey-station"),10),C=p.units[v];if(!C)return;const D=e.courseJourneyExpandedUnits[p.id]||{},z=p.units.map((ee,X)=>({u:ee,idx:X})).filter(({u:ee})=>ee&&ee.visible!==!1),Q=z.find(({u:ee})=>(ee.items||[]).some(X=>X.visible!==!1)),Z=Q?Q.idx:z[0]?.idx??-1,J=Object.prototype.hasOwnProperty.call(D,C.id)?!!D[C.id]:v===Z;e.courseJourneyExpandedUnits[p.id]={...D,[C.id]:!J},S()}}),document.querySelectorAll("[data-open-journey-item]").forEach(o=>{o.onclick=()=>{const p=gn();if(!p)return;const v=String(o.getAttribute("data-open-journey-item")||"").split(":"),C=parseInt(v[0],10),D=parseInt(v[1],10);!Number.isNaN(C)&&!Number.isNaN(D)&&Ri(p,C,D)}}),document.querySelectorAll("[data-journey-day]").forEach(o=>{o.onclick=()=>{const p=o.getAttribute("data-journey-day");e.courseJourneySelectedDay=e.courseJourneySelectedDay===p?null:p,S()}});const pr=document.getElementById("btn-journey-join-meet");pr&&(pr.onclick=()=>{const o=gn(),p=String(o?.meetUrl||"").trim();p&&/^https?:\/\//i.test(p)?B.open(p,"_blank","noopener,noreferrer"):H("C\xF4 Mai ch\u01B0a g\u1EAFn link ph\xF2ng h\u1ECDc tr\u1EF1c tuy\u1EBFn cho kh\xF3a n\xE0y.","info")});const hr=document.getElementById("grade-exam-select");hr&&(hr.onchange=o=>{e.teacherGradeExamFilter=o.target.value,S()})}let As=!1,on=!1;function lc(){if(As)return;As=!0;const t=["_msttexthash","_msthash","_istranslated","data-immersive-translate-walked","data-immersive-translate-translation-element-mark","contenteditable"],n=["#goog-gt-tt",".goog-te-banner-frame",".goog-te-balloon-frame",".goog-te-menu-frame",".goog-te-spinner-pos",".VIpgJd-ZVi9od-ORHb-OEVmcd",".VIpgJd-ZVi9od-aZ2wEe-wOHMyf","immersive-translate-shadow","immersive-translate-toast",'[class*="immersive-translate-"]'].join(", "),a=l=>!l||l.nodeType!==1?!1:String(l.id||"").startsWith("credential_picker")||l.hasAttribute("data-gsi")||l.tagName==="IFRAME"&&String(l.getAttribute("src")||"").includes("accounts.google.com")?!0:!!(l.closest&&l.closest("#credential_picker_container, .g_id_signin, [data-gsi]")),i=()=>{on=!0;try{const l=document.documentElement,m=document.body,h=document.getElementById("app");[l,m,h].forEach(g=>{g&&(g.getAttribute("translate")!=="no"&&g.setAttribute("translate","no"),g.classList.contains("notranslate")||g.classList.add("notranslate"),g.classList.remove("translated-ltr","translated-rtl"))}),document.designMode&&document.designMode.toLowerCase()!=="off"&&(document.designMode="off")}finally{on=!1}};i();let r=null,s=0;const c=l=>{i(),!(!l||r)&&(r=setTimeout(()=>{r=null,on=!0;try{document.querySelectorAll(n).forEach(m=>{a(m)||m.remove()}),document.querySelectorAll("["+t.join("], [")+"]").forEach(m=>{a(m)||t.forEach(h=>m.removeAttribute(h))}),S(),i()}finally{on=!1}},60))};typeof MutationObserver<"u"&&new MutationObserver(m=>{if(on)return;let h=!1,g=!1;for(let y=0;y<m.length;y+=1){const b=m[y],x=b.target;if(!(x&&x.nodeType===1&&a(x))){if(b.type==="attributes"){const w=b.attributeName||"";if((x===document.documentElement||x===document.body||x?.id==="app")&&(x.getAttribute("translate")!=="no"||!x.classList.contains("notranslate")||x.classList.contains("translated-ltr")||x.classList.contains("translated-rtl"))){g=!0,h=!0;break}if(t.includes(w)&&x?.hasAttribute?.(w)){h=!0;break}}else if(b.type==="childList"){for(let w=0;w<b.addedNodes.length;w+=1){const N=b.addedNodes[w];if(!N||N.nodeType!==1||a(N))continue;const j=N.tagName||"";if(j==="FONT"||j.startsWith("IMMERSIVE-TRANSLATE")||N.matches&&N.matches(n)||N.querySelector&&N.querySelector("font, ["+t.join("], [")+"]")){h=!0;break}}if(h)break}}}(h||g)&&c(h)}).observe(document.documentElement,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["class","translate","lang",...t]});const u=l=>{if(!l||l.nodeType!==1)return!1;const m=l.tagName;return m==="INPUT"||m==="TEXTAREA"||m==="SELECT"};document.addEventListener("contextmenu",l=>{u(l.target)||l.preventDefault()},!0),["copy","cut","dragstart"].forEach(l=>{document.addEventListener(l,m=>{l==="dragstart"&&m.target&&m.target.closest&&m.target.closest('.cstudio-item-row[draggable="true"], .cstudio-unit-card[draggable="true"], .cadmin-topic-card[draggable="true"], .cadmin-item-card[draggable="true"]')||u(m.target)||m.preventDefault()},!0)}),document.addEventListener("keydown",l=>{const m=String(l.key||"").toUpperCase(),h=l.ctrlKey||l.metaKey;(l.key==="F12"||h&&l.shiftKey&&["I","J","C","K"].includes(m)||h&&l.altKey&&["I","J","C","U"].includes(m)||h&&["U","S"].includes(m))&&(l.preventDefault(),l.stopPropagation())},!0)}async function dc(){if(lc(),Ce()){Sn=!0,yt={...De},Me={activeFallback:"cobalt",byUser:{},userChosen:!1};try{sessionStorage.setItem("ms_mai_cookie_consent","declined")}catch{}Ya()}na(),ct(qt());const t=String(B.location.hash||""),n=String(B.location.search||""),a=String(new URLSearchParams(n).get("exam")||"").trim();if(a&&(e.pendingExamDeepLink=a),t.includes("access_token=")){const s=new URLSearchParams(t.replace(/^#/,"")).get("access_token");if(s){try{B.history.replaceState(null,"",B.location.pathname||"/lop-hoc/")}catch{}e.screen="login",S(),await yi({provider:"google",accessToken:s});return}}if(n.includes("error=")||t.includes("error=")){try{B.history.replaceState(null,"",B.location.pathname||"/lop-hoc/")}catch{}e.screen="login",e.loginError="\u0110\u0103ng nh\u1EADp Google \u0111\xE3 b\u1ECB h\u1EE7y ho\u1EB7c ch\u01B0a \u0111\u01B0\u1EE3c c\u1EA5p quy\u1EC1n.",S();return}let i=null;try{const r=sessionStorage.getItem(fn);r&&(i=JSON.parse(r))}catch{i=null}if(i&&i.sessionToken&&i.currentUser&&(e.sessionToken=i.sessionToken,e.currentUser=i.currentUser,e.studentTab=i.studentTab||"home",e.teacherTab=i.teacherTab||"students",e.previewingAsStudent=!1,e.previewStudentCode="",e.courseJourneyPreviewMode=!1,await Gt())){if(Rt(),e.pendingExamDeepLink&&xi())return;if(i.screen==="exam"&&i.activeExam&&i.activeExam.examId&&(e.data?.exams||[]).some(s=>s.id===i.activeExam.examId)){const s=(e.data?.exams||[]).find(u=>u.id===i.activeExam.examId),c=!!i.activeExam.unlimitedTime;e.activeExam={examId:i.activeExam.examId,answers:i.activeExam.answers||{},flagged:i.activeExam.flagged||{},currentQ:i.activeExam.currentQ||0,remainingSec:c?null:Number.isFinite(i.activeExam.remainingSec)?i.activeExam.remainingSec:900,unlimitedTime:c,questionOrder:Array.isArray(i.activeExam.questionOrder)?i.activeExam.questionOrder:null,optionOrders:i.activeExam.optionOrders&&typeof i.activeExam.optionOrders=="object"?i.activeExam.optionOrders:null,examPassword:i.activeExam.examPassword||"",proctorWarnings:Number(i.activeExam.proctorWarnings||0),startedAtMs:Number(i.activeExam.startedAtMs||0)||Date.now(),labAutoLogoutRemaining:5,labAutoLogoutCancelled:!1,timerId:null,result:i.activeExam.result||null,submitting:!1},e.screen="exam",S(),e.activeExam.result||(!e.activeExam.unlimitedTime&&e.activeExam.remainingSec<=0?tn(!0):(e.activeExam.unlimitedTime||en(),s&&ms(s)));return}if(e.currentUser.role==="teacher"){try{await Qn()}catch(s){H(s?.message||"Kh\xF4ng th\u1EC3 t\u1EA3i c\xF4ng c\u1EE5 qu\u1EA3n tr\u1ECB gi\xE1o vi\xEAn.","error")}if(e.screen="teacher",e.courseJourneyCourseId=null,i.teacherTab==="courses"&&i.courseSubTab==="editor"&&i.courseEditingId&&(e.data?.courses||[]).some(s=>s.id===i.courseEditingId)){Jt(i.courseEditingId,{silent:!0}),e.courseStudioTab=i.courseStudioTab||"content";const c=["hub","topics","topic_detail","item_editor","students","schedule","info","grading","publish","preview"].includes(i.courseStudioView)?i.courseStudioView:"hub";e.courseStudioView=c==="item_editor"?"topic_detail":c,e.courseStudioReturnView=i.courseStudioReturnView==="students"?"students":"hub";const u=Number.isInteger(i.courseStudioTopicIdx)?i.courseStudioTopicIdx:0,l=Math.max(0,(e.courseStudioDraft?.units?.length||1)-1);e.courseStudioTopicIdx=Math.max(0,Math.min(u,l))}}else e.screen="student",i.courseJourneyCourseId&&(e.data?.courses||[]).some(s=>s.id===i.courseJourneyCourseId)&&(e.courseJourneyCourseId=i.courseJourneyCourseId,e.courseJourneyTab=i.courseJourneyTab||"journey");W(),rn(e.screen,{push:!1}),S();return}Vt(),a&&(e.pendingExamDeepLink=a,e.screen="login"),rn(e.screen,{push:!1}),S()}function uc(){try{if(document.cookie.includes("ms_mai_cookie_consent=")||localStorage.getItem("ms_mai_cookie_consent")||sessionStorage.getItem("ms_mai_cookie_consent")||document.getElementById("cookie-consent-banner"))return;const t=document.createElement("div");t.id="cookie-consent-banner",t.className="cookie-consent-banner",t.setAttribute("role","region"),t.setAttribute("aria-label","Th\xF4ng b\xE1o Cookie"),t.innerHTML=`
        <p class="cookie-consent-text">
          Website s\u1EED d\u1EE5ng b\u1ED9 nh\u1EDB tr\xECnh duy\u1EC7t \u0111\u1EC3 l\u01B0u t\xF9y ch\u1ECDn giao di\u1EC7n (S\xE1ng/T\u1ED1i, gam m\xE0u, c\u1EE1 ch\u1EEF) v\xE0 phi\xEAn h\u1ECDc. N\u1EBFu ch\u1ECDn <b>T\u1EEB ch\u1ED1i</b>, t\xF9y ch\u1ECDn giao di\u1EC7n ch\u1EC9 gi\u1EEF t\u1EA1m th\u1EDDi trong phi\xEAn n\xE0y v\xE0 kh\xF4ng l\u01B0u v\xE0o <code>localStorage</code>. Xem
          <button type="button" data-legal-doc="privacy" class="legal-footer-link">Ch\xEDnh s\xE1ch b\u1EA3o m\u1EADt</button>
          v\xE0
          <button type="button" data-legal-doc="terms" class="legal-footer-link">\u0110i\u1EC1u kho\u1EA3n s\u1EED d\u1EE5ng</button>.
        </p>
        <div class="cookie-consent-actions">
          <button type="button" id="btn-cookie-decline" class="cookie-consent-btn-decline">T\u1EEB ch\u1ED1i</button>
          <button type="button" id="btn-cookie-accept" class="cookie-consent-btn-accept">Ch\u1EA5p nh\u1EADn</button>
        </div>
      `,document.body.appendChild(t);const n=a=>{if(a==="declined"){yt={...re()},Me={...Ot()},Sn=!0;try{document.cookie="ms_mai_cookie_consent=declined; path=/; SameSite=Lax",sessionStorage.setItem("ms_mai_cookie_consent","declined")}catch{}Ya()}else{Sn=!1;try{document.cookie="ms_mai_cookie_consent=accepted; path=/; max-age=15552000; SameSite=Lax",sessionStorage.removeItem("ms_mai_cookie_consent"),localStorage.setItem("ms_mai_cookie_consent","accepted"),yt&&localStorage.setItem(vn,JSON.stringify(yt)),Me&&localStorage.setItem(bn,JSON.stringify(Me))}catch{}}t.remove()};document.getElementById("btn-cookie-decline")?.addEventListener("click",()=>n("declined")),document.getElementById("btn-cookie-accept")?.addEventListener("click",()=>n("accepted"))}catch{}}function Ms(){Se("H\u01B0\u1EDBng d\u1EABn \u0111\u0103ng nh\u1EADp l\u1EDBp h\u1ECDc",`<div class="space-y-3 text-sm leading-relaxed text-ink-navy">
        <p>Trang web d\xE0nh ri\xEAng cho h\u1ECDc sinh l\u1EDBp Ti\u1EBFng Anh c\u1EE7a <b>C\xF4 Mai Hu\u1EF3nh</b> v\xE0 s\u1EED d\u1EE5ng <b>\u0111\u0103ng nh\u1EADp b\u1EB1ng Google</b> \u0111\u1EC3 em v\xE0o l\u1EDBp nhanh ch\xF3ng, an to\xE0n.</p>
        <ul class="list-disc pl-5 space-y-2">
          <li><b>B\u01B0\u1EDBc 1 \u2014 Ch\u1ECDn \u0111\xFAng t\xE0i kho\u1EA3n Google:</b> Nh\u1EA5n <b>\u0110\u0103ng nh\u1EADp b\u1EB1ng Google</b> v\xE0 ch\u1ECDn \u0111\xFAng \u0111\u1ECBa ch\u1EC9 Gmail m\xE0 c\xF4 Mai \u0111\xE3 \u0111\u0103ng k\xFD cho em.</li>
          <li><b>B\u01B0\u1EDBc 2 \u2014 N\u1EBFu Gmail ch\u01B0a c\xF3 trong l\u1EDBp:</b> Em c\xF3 th\u1EC3 \u0111\u1ED5i sang t\xE0i kho\u1EA3n Google kh\xE1c, ho\u1EB7c nh\u1EADp <b>M\xE3 tham gia l\u1EDBp</b> (VD: <code>12A1-K7M2Q9</code>) do c\xF4 Mai g\u1EEDi \u0111\u1EC3 xin v\xE0o l\u1EDBp.</li>
          <li><b>B\u01B0\u1EDBc 3 \u2014 Ch\u1EDD c\xF4 duy\u1EC7t:</b> Sau khi g\u1EEDi m\xE3 tham gia, khi c\xF4 Mai duy\u1EC7t xong em ch\u1EC9 c\u1EA7n nh\u1EA5n <b>Ki\u1EC3m tra l\u1EA1i</b> l\xE0 c\xF3 th\u1EC3 v\xE0o h\u1ECDc ngay.</li>
          <li><b>C\u1EA7n h\u1ED7 tr\u1EE3 th\xEAm:</b> Em h\xE3y nh\u1EAFn tr\u1EF1c ti\u1EBFp cho C\xF4 Mai Hu\u1EF3nh qua email <a href="mailto:huynhmai.edu@gmail.com" class="font-bold underline" style="color: var(--color-accent);">huynhmai.edu@gmail.com</a> k\xE8m \u0111\u1ECBa ch\u1EC9 Gmail \u0111\u1EC3 c\xF4 ki\u1EC3m tra v\xE0 th\xEAm v\xE0o l\u1EDBp nh\xE9.</li>
        </ul>
        <div class="pt-2 flex justify-end">
          <button type="button" id="btn-close-login-help" class="btn-cobalt px-5 py-2.5 min-h-[42px] rounded-xl text-sm font-bold cursor-pointer">
            \u0110\xE3 hi\u1EC3u, \u0111\xF3ng l\u1EA1i
          </button>
        </div>
      </div>`,"max-w-md");const t=document.getElementById("btn-close-login-help");t&&(t.onclick=()=>ie())}function $c(t){const n=t!=="terms";Se(n?"Ch\xEDnh s\xE1ch b\u1EA3o m\u1EADt & B\u1EA3o v\u1EC7 th\xF4ng tin":"\u0110i\u1EC1u kho\u1EA3n s\u1EED d\u1EE5ng",n?`<div class="space-y-3 text-sm leading-relaxed text-ink-navy settings-legal-content">
          <p class="settings-legal-meta">C\u1EADp nh\u1EADt l\u1EA7n cu\u1ED1i: 22/11/2026 \xB7 \xC1p d\u1EE5ng cho trang web <b>msmaihuynhenglish.com</b>.</p>
          <p><b>1. Th\xF4ng tin c\u1EA7n thi\u1EBFt cho vi\u1EC7c h\u1ECDc:</b> Trang web ch\u1EC9 l\u01B0u c\xE1c th\xF4ng tin c\u01A1 b\u1EA3n \u0111\u1EC3 nh\u1EADn di\u1EC7n h\u1ECDc sinh trong l\u1EDBp Ti\u1EBFng Anh C\xF4 Mai Hu\u1EF3nh, g\u1ED3m: h\u1ECD t\xEAn, l\u1EDBp h\u1ECDc, \u0111\u1ECBa ch\u1EC9 email Google d\xF9ng \u0111\u1EC3 v\xE0o l\u1EDBp, \u1EA3nh \u0111\u1EA1i di\u1EC7n (n\u1EBFu em t\u1EF1 ch\u1ECDn), \u0111i\u1EC3m s\u1ED1 b\xE0i l\xE0m v\xE0 ti\u1EBFn \u0111\u1ED9 h\u1ECDc t\u1EADp.</p>
          <p><b>2. B\u1EA3o m\u1EADt &amp; Quy\u1EC1n ri\xEAng t\u01B0:</b> To\xE0n b\u1ED9 k\u1EBFt qu\u1EA3 h\u1ECDc t\u1EADp \u0111\u01B0\u1EE3c l\u01B0u tr\u1EEF an to\xE0n v\xE0 ph\xE2n quy\u1EC1n r\xF5 r\xE0ng theo vai tr\xF2 Gi\xE1o vi\xEAn / H\u1ECDc sinh. Ch\u1EC9 c\xF4 Mai v\xE0 ch\xEDnh em m\u1EDBi xem \u0111\u01B0\u1EE3c th\xF4ng tin, b\xE0i l\xE0m c\u1EE7a em.</p>
          <p><b>3. Ghi nh\u1EDB t\xF9y ch\u1ECDn tr\xEAn m\xE1y:</b> N\u1EBFu em ch\u1ECDn <b>Ch\u1EA5p nh\u1EADn</b> cookie/b\u1ED9 nh\u1EDB tr\xECnh duy\u1EC7t, trang web s\u1EBD l\u01B0u c\xE0i \u0111\u1EB7t giao di\u1EC7n (S\xE1ng/T\u1ED1i, gam m\xE0u, c\u1EE1 ch\u1EEF) v\xE0 t\u1ED1c \u0111\u1ED9 \u0111\u1ECDc tr\xEAn m\xE1y. N\u1EBFu em ch\u1ECDn <b>T\u1EEB ch\u1ED1i</b>, c\xE1c t\xF9y ch\u1ECDn n\xE0y ch\u1EC9 gi\u1EEF t\u1EA1m th\u1EDDi trong phi\xEAn hi\u1EC7n t\u1EA1i v\xE0 kh\xF4ng ghi v\xE0o <code>localStorage</code>.</p>
          <p><b>4. Quy\u1EC1n c\u1EE7a h\u1ECDc sinh &amp; ph\u1EE5 huynh:</b> H\u1ECDc sinh v\xE0 ph\u1EE5 huynh c\xF3 th\u1EC3 li\xEAn h\u1EC7 tr\u1EF1c ti\u1EBFp C\xF4 Mai Hu\u1EF3nh qua email <a href="mailto:huynhmai.edu@gmail.com" class="font-bold underline" style="color: var(--color-accent);">huynhmai.edu@gmail.com</a> b\u1EA5t c\u1EE9 l\xFAc n\xE0o \u0111\u1EC3 ki\u1EC3m tra, ch\u1EC9nh s\u1EEDa ho\u1EB7c x\xF3a th\xF4ng tin h\u1ECDc t\u1EADp c\u1EE7a m\xECnh.</p>
        </div>`:`<div class="space-y-3 text-sm leading-relaxed text-ink-navy settings-legal-content">
          <p class="settings-legal-meta">C\u1EADp nh\u1EADt l\u1EA7n cu\u1ED1i: 22/11/2026 \xB7 \xC1p d\u1EE5ng cho trang web <b>msmaihuynhenglish.com</b>.</p>
          <p><b>1. Ph\u1EA1m vi ph\u1EE5c v\u1EE5:</b> Trang web cung c\u1EA5p t\xE0i li\u1EC7u h\u1ECDc t\u1EADp, b\xE0i gi\u1EA3ng, kh\xF3a h\u1ECDc v\xE0 \u0111\u1EC1 luy\u1EC7n t\u1EADp tr\u1EF1c tuy\u1EBFn d\xE0nh ri\xEAng cho h\u1ECDc sinh l\u1EDBp Ti\u1EBFng Anh C\xF4 Mai Hu\u1EF3nh.</p>
          <p><b>2. Quy t\u1EAFc h\u1ECDc t\u1EADp:</b> H\u1ECDc sinh s\u1EED d\u1EE5ng \u0111\xFAng t\xE0i kho\u1EA3n Google \u0111\xE3 \u0111\u0103ng k\xFD v\u1EDBi c\xF4 Mai \u0111\u1EC3 v\xE0o l\u1EDBp; kh\xF4ng chia s\u1EBB t\xE0i kho\u1EA3n cho ng\u01B0\u1EDDi ngo\xE0i, kh\xF4ng sao ch\xE9p ho\u1EB7c ph\xE1t t\xE1n \u0111\u1EC1 thi khi ch\u01B0a \u0111\u01B0\u1EE3c c\xF4 cho ph\xE9p.</p>
          <p><b>3. B\u1EA3n quy\u1EC1n n\u1ED9i dung:</b> T\xE0i li\u1EC7u, b\xE0i gi\u1EA3ng v\xE0 b\u1ED9 \u0111\u1EC1 tr\xEAn trang web thu\u1ED9c quy\u1EC1n qu\u1EA3n l\xFD c\u1EE7a l\u1EDBp h\u1ECDc C\xF4 Mai Hu\u1EF3nh.</p>
        </div>`,"max-w-2xl")}B.addEventListener("popstate",t=>{const n=t?.state?.portalView;e.currentUser||(e.screen==="login"&&n!=="login"?(Fn=!1,qa({fromPopstate:!0})):e.screen==="welcome"&&n==="login"&&(e.screen="login",e.loginError="",e.socialFlow=null,S()))}),document.addEventListener("click",t=>{if(t.target?.closest?.("[data-open-login-help], #btn-register-help")){t.preventDefault(),Ms();return}t.target?.closest?.("[data-legal-doc]")&&(t.preventDefault(),Je("legal",{mobileView:"detail"}))}),document.addEventListener("play",t=>{const n=t?.target;if(n&&n.tagName==="AUDIO"){const a=kt(re().ttsRate);try{n.defaultPlaybackRate=a,n.playbackRate=a}catch{}}},!0);function Bs(){if(!B.__MS_MAI_APP_BOOTED__){B.__MS_MAI_APP_BOOTED__=!0;try{B.speechSynthesis?.getVoices?.()}catch{}dc(),uc();try{const n=new URLSearchParams(B.location.search).get("legal"),a=String(B.location.hash||"").toLowerCase();(n==="privacy"||a==="#privacy"||n==="terms"||a==="#terms")&&Je("legal",{mobileView:"detail"})}catch{}}}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Bs):Bs()})(window);
