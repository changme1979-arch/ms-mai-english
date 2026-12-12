(function(I){const xn="ms_mai_session_v2",kn="ms_mai_theme_prefs_v1",wn="ms_mai_user_settings_v1",Sn="ms_mai_course_progress_v1",Xa="1077738374736-g5n01kbo8b7jdkgfbu1mp4fjv41sks9f.apps.googleusercontent.com",Tr=String(I.__MS_MAI_ASSET_V||"20261212a"),Ot=`?v=${encodeURIComponent(Tr)}`;typeof I.addEventListener=="function"&&I.addEventListener("pageshow",t=>{if(t&&t.persisted)try{I.location.reload()}catch{}});const Ar=[`/js/parser.js${Ot}`,`/js/exam-studio.js${Ot}`,`/js/accounts-studio.js${Ot}`,`/js/public-html-studio.js${Ot}`,`/js/analytics-studio.js${Ot}`],Mr=["https://unpkg.com/jszip@3.10.1/dist/jszip.min.js","https://unpkg.com/docx-preview@0.3.3/dist/docx-preview.min.js","https://unpkg.com/mammoth@1.8.0/mammoth.browser.min.js"],$n=new Map;let Cn=null,En=null;function Qa(t){if($n.has(t))return $n.get(t);const n=new Promise((a,i)=>{const s=Array.from(document.scripts||[]).find(c=>c.getAttribute("src")===t||c.src===t);if(s&&s.dataset.loaded==="1"){a();return}const r=document.createElement("script");r.src=t,r.async=!1,r.onload=()=>{r.dataset.loaded="1",a()},r.onerror=()=>{$n.delete(t),r.remove(),i(new Error(`Kh\xF4ng th\u1EC3 t\u1EA3i t\u1EC7p h\u1ED7 tr\u1EE3: ${t}`))},document.head.appendChild(r)});return $n.set(t,n),n}function Ya(){return!!(I.MS_MAI_PARSER&&I.MS_MAI_EXAM_STUDIO&&I.MS_MAI_ACCOUNTS_STUDIO&&I.MS_MAI_PUBLIC_HTML_STUDIO&&I.MS_MAI_ANALYTICS_STUDIO)}function ei(){!e.examStudio&&I.MS_MAI_EXAM_STUDIO&&(e.examStudio=I.MS_MAI_EXAM_STUDIO.createInitialState()),!e.accountsStudio&&I.MS_MAI_ACCOUNTS_STUDIO&&(e.accountsStudio=I.MS_MAI_ACCOUNTS_STUDIO.createInitialState()),!e.publicHtmlStudio&&I.MS_MAI_PUBLIC_HTML_STUDIO&&(e.publicHtmlStudio=I.MS_MAI_PUBLIC_HTML_STUDIO.createInitialState()),!e.analyticsStudio&&I.MS_MAI_ANALYTICS_STUDIO&&(e.analyticsStudio=I.MS_MAI_ANALYTICS_STUDIO.createInitialState())}async function ia(){return!e.sessionToken||e.currentUser?.role!=="teacher"?!1:Ya()?(ei(),!0):(Cn||(Cn=Promise.all(Ar.map(t=>Qa(t))).then(()=>(ei(),!0)).catch(t=>{throw Cn=null,t})),Cn)}async function sa(){return I.JSZip&&I.docx&&I.mammoth?!0:(En||(En=Promise.all(Mr.map(t=>Qa(t))).then(()=>!0).catch(t=>{throw En=null,t})),En)}let In=!1,kt=null,Le=null;const Tn={},ra={},oa={};function Ie(){if(In)return!0;try{if(/(?:^|;\s*)ms_mai_cookie_consent=declined(?:;|$)/.test(document.cookie||"")||sessionStorage.getItem("ms_mai_cookie_consent")==="declined"||localStorage.getItem("ms_mai_cookie_consent")==="declined")return!0}catch{}return!1}function ti(){try{[wn,kn,Sn,xn,"ms_mai_cookie_consent"].forEach(n=>localStorage.removeItem(n));const t=[];for(let n=0;n<localStorage.length;n+=1){const a=localStorage.key(n);a&&(a.startsWith("ms_mai_exam_reminders_read_v1:")||a.startsWith("ms_mai_html_app_v1:"))&&t.push(a)}t.forEach(n=>localStorage.removeItem(n))}catch{}}const wt=[.6,.8,1,1.3,1.6];function St(t){const n=Number(t);if(!Number.isFinite(n))return 1;if(wt.includes(n))return n;let a=wt[0],i=Math.abs(n-a);for(let s=1;s<wt.length;s+=1){const r=Math.abs(n-wt[s]);r<i&&(i=r,a=wt[s])}return a}function An(t){const n=Number(t);return Number.isFinite(n)?`${n===1?"1.0":n}x`:"1.0x"}const Ue={colorMode:"light",fontScale:"normal",sidebarDefaultExpanded:!0,reducedMotion:!1,workspaceBgEnabled:!0,ttsAccent:"en-US",ttsRate:1,examAutoAdvance:!1,examConfirmSubmit:!0,heroBgMode:"bus"};function re(){if(Ie())return{...Ue,...kt||{}};try{const t=localStorage.getItem(wn);if(!t)return{...Ue};const n=JSON.parse(t)||{},a=n.colorMode==="dark"?"dark":"light",i=["normal","large","xlarge"].includes(n.fontScale)?n.fontScale:Ue.fontScale,s=n.ttsAccent==="en-GB"?"en-GB":"en-US",r=n.ttsRate===void 0||n.ttsRate===null?Ue.ttsRate:St(n.ttsRate);return{colorMode:a,fontScale:i,sidebarDefaultExpanded:n.sidebarDefaultExpanded===void 0?Ue.sidebarDefaultExpanded:!!n.sidebarDefaultExpanded,reducedMotion:!!n.reducedMotion,workspaceBgEnabled:n.workspaceBgEnabled!==!1,ttsAccent:s,ttsRate:r,examAutoAdvance:!!n.examAutoAdvance,examConfirmSubmit:n.examConfirmSubmit!==!1,heroBgMode:"bus"}}catch{return{...Ue}}}function Se(t={}){const n={...re(),...t};if(kt=n,!Ie())try{localStorage.setItem(wn,JSON.stringify(n))}catch{}return ca(n)}function ca(t=null){const n=t||re();return document.documentElement.setAttribute("data-color-mode",n.colorMode==="dark"?"dark":"light"),document.documentElement.setAttribute("data-workspace-bg",n.workspaceBgEnabled===!1?"solid":"image"),n.fontScale==="large"||n.fontScale==="xlarge"?document.documentElement.setAttribute("data-font-scale",n.fontScale):document.documentElement.removeAttribute("data-font-scale"),n.reducedMotion?document.documentElement.setAttribute("data-reduced-motion","1"):document.documentElement.removeAttribute("data-reduced-motion"),n}const rt=[{id:"cobalt",name:"Xanh \u0110\u1EA1i D\u01B0\u01A1ng",subtitle:"S\u1EAFc xanh h\u1ECDc thu\u1EADt t\u01B0\u01A1i s\xE1ng, r\xF5 n\xE9t & t\u1EADp trung.",railGrad:"linear-gradient(180deg, #0E345A 0%, #155E94 100%)",primary:"#155E94",soft:"#E8F2FC",workspace:"#F5F7FB"},{id:"emerald",name:"Ng\u1ECDc L\u1EE5c B\u1EA3o",subtitle:"S\u1EAFc ng\u1ECDc l\u1EE5c b\u1EA3o d\u1ECBu m\u1EAFt v\u1EDBi n\u1EC1n \u0111\u1ED3i c\u1ECF m\xE2y xanh, d\u1EC5 \u0111\u1ECDc & th\u01B0 th\xE1i.",railGrad:"linear-gradient(180deg, #0D351E 0%, #15803D 100%)",primary:"#15803D",soft:"#D5ECDD",workspace:"#CFE7D7"},{id:"crimson",name:"H\u1ED3ng Ng\u1ECDc",subtitle:"S\u1EAFc \u0111\u1ECF h\u1ED3ng ng\u1ECDc h\u1ECDc thu\u1EADt \u1EA5m \xE1p, n\u1ED5i b\u1EADt & truy\u1EC1n c\u1EA3m h\u1EE9ng.",railGrad:"linear-gradient(180deg, #5C0E18 0%, #9E1B2A 100%)",primary:"#B41625",soft:"#FCE8EC",workspace:"#FAF4F5"}],la=[{phrase:"Hit the books",phonetic:"/h\u026At \xF0\u0259 b\u028Aks/",tag:"Idiom \xB7 H\u1ECDc t\u1EADp",meaning:"B\u1EAFt \u0111\u1EA7u h\u1ECDc b\xE0i ch\u0103m ch\u1EC9, \xF4n thi nghi\xEAm t\xFAc.",example:"Finals are next week, so it is time to hit the books!",exampleVi:"Tu\u1EA7n sau thi cu\u1ED1i k\u1EF3 r\u1ED3i, \u0111\u1EBFn l\xFAc c\xE0y s\xE1ch th\xF4i n\xE0o!"},{phrase:"Break a leg",phonetic:"/bre\u026Ak \u0259 le\u0261/",tag:"Idiom \xB7 C\u1ED5 v\u0169",meaning:"Ch\xFAc may m\u1EAFn, thi c\u1EED ho\u1EB7c bi\u1EC3u di\u1EC5n th\u1EADt th\xE0nh c\xF4ng.",example:"You have prepared so well for the speaking test \u2014 break a leg!",exampleVi:"B\u1EA1n chu\u1EA9n b\u1ECB cho b\xE0i thi n\xF3i k\u1EF9 l\u1EAFm r\u1ED3i \u2014 ch\xFAc thi th\u1EADt t\u1ED1t nh\xE9!"},{phrase:"Over the moon",phonetic:"/\u02C8\u0259\u028Av\u0259 \xF0\u0259 mu\u02D0n/",tag:"Idiom \xB7 C\u1EA3m x\xFAc",meaning:"Vui s\u01B0\u1EDBng t\u1ED9t \u0111\u1ED9, h\u1EA1nh ph\xFAc nh\u01B0 bay l\xEAn t\u1EADn m\xE2y xanh.",example:"Lan was over the moon when she scored 9.6 in English.",exampleVi:"Lan vui nh\u01B0 l\xEAn m\xE2y khi \u0111\u1EA1t 9,6 \u0111i\u1EC3m m\xF4n Ti\u1EBFng Anh."},{phrase:"A piece of cake",phonetic:"/\u0259 pi\u02D0s \u0259v ke\u026Ak/",tag:"Idiom \xB7 Giao ti\u1EBFp",meaning:"D\u1EC5 nh\u01B0 \u0103n b\xE1nh, vi\u1EC7c r\u1EA5t nh\u1EB9 nh\xE0ng kh\xF4ng c\xF3 g\xEC kh\xF3.",example:"After practicing with Ms. Mai, conditional sentences feel like a piece of cake.",exampleVi:"Sau khi luy\u1EC7n c\xF9ng c\xF4 Mai, c\xE2u \u0111i\u1EC1u ki\u1EC7n th\u1EA5y d\u1EC5 nh\u01B0 \u0103n b\xE1nh."},{phrase:"Burn the midnight oil",phonetic:"/b\u025C\u02D0n \xF0\u0259 \u02C8m\u026Adna\u026At \u0254\u026Al/",tag:"Idiom \xB7 N\u1ED7 l\u1EF1c",meaning:"Th\u1EE9c khuya \u0111\xE8n s\xE1ch, h\u1ECDc b\xE0i ho\u1EB7c l\xE0m vi\u1EC7c mi\u1EC7t m\xE0i.",example:"Many 12th graders burn the midnight oil before the national exam.",exampleVi:"Nhi\u1EC1u b\u1EA1n l\u1EDBp 12 th\u1EE9c khuya mi\u1EC7t m\xE0i tr\u01B0\u1EDBc k\u1EF3 thi THPT Qu\u1ED1c gia."},{phrase:"Once in a blue moon",phonetic:"/w\u028Cns \u026An \u0259 blu\u02D0 mu\u02D0n/",tag:"Idiom \xB7 T\u1EA7n su\u1EA5t",meaning:"Hi\u1EBFm khi x\u1EA3y ra, n\u0103m th\xEC m\u01B0\u1EDDi h\u1ECDa m\u1EDBi c\xF3 m\u1ED9t l\u1EA7n.",example:"We get a surprise vocabulary game once in a blue moon.",exampleVi:"Hi\u1EBFm hoi l\u1EAFm l\u1EDBp m\xECnh m\u1EDBi c\xF3 m\u1ED9t tr\xF2 ch\u01A1i t\u1EEB v\u1EF1ng b\u1EA5t ng\u1EDD."}],da=[{question:'Tr\u01B0\u1EDBc khi b\u1EA1n th\xE2n b\u01B0\u1EDBc v\xE0o ph\xF2ng thi Ti\u1EBFng Anh, b\u1EA1n n\xF3i "Break a leg!" c\xF3 ngh\u0129a l\xE0 g\xEC?',options:["C\u1EA9n th\u1EADn k\u1EBBo ng\xE3 c\u1EA7u thang","Ch\xFAc b\u1EA1n thi th\u1EADt t\u1ED1t & may m\u1EAFn!","Nh\u1EDB mang theo m\xE1y t\xEDnh b\u1ECF t\xFAi","L\xE0m b\xE0i th\u1EADt nhanh nh\xE9"],answerIndex:1,explain:'"Break a leg" l\xE0 th\xE0nh ng\u1EEF ch\xFAc may m\u1EAFn n\u1ED5i ti\u1EBFng tr\u01B0\u1EDBc k\u1EF3 thi ho\u1EB7c bu\u1ED5i bi\u1EC3u di\u1EC5n.'},{question:"N\u1EBFu m\u1ED9t \u0111\u1EC1 \u0111\u1ECDc hi\u1EC3u r\u1EA5t d\u1EC5, b\u1EA1n c\xF3 th\u1EC3 mi\xEAu t\u1EA3 n\xF3 l\xE0...",options:["A cup of tea","A piece of cake","Under the weather","On the fence"],answerIndex:1,explain:'"A piece of cake" d\xF9ng \u0111\u1EC3 ch\u1EC9 vi\u1EC7c g\xEC \u0111\xF3 c\u1EF1c k\u1EF3 d\u1EC5 d\xE0ng ("d\u1EC5 nh\u01B0 \u0103n b\xE1nh").'},{question:'T\u1EEB n\xE0o \u0111i\u1EC1n \u0111\xFAng v\xE0o c\xE2u: "My sister is _______ the moon about her scholarship!"',options:["under","beside","over","behind"],answerIndex:2,explain:'"Over the moon" = c\u1EF1c k\u1EF3 h\u1EA1nh ph\xFAc, vui s\u01B0\u1EDBng t\u1ED9t \u0111\u1ED9.'},{question:'Ph\xE2n bi\u1EC7t nhanh: \u0110\u1ED9ng t\u1EEB n\xE0o \u0111i v\u1EDBi "the midnight oil" \u0111\u1EC3 ch\u1EC9 vi\u1EC7c th\u1EE9c khuya h\u1ECDc b\xE0i?',options:["Light","Burn","Boil","Pour"],answerIndex:1,explain:'C\u1EE5m chu\u1EA9n THPT l\xE0 "burn the midnight oil" (th\u1EAFp d\u1EA7u \u0111\u1ED1t \u0111\xE8n l\xFAc n\u1EEDa \u0111\xEAm).'},{question:'Ch\u1ECDn \u0111\xE1p \xE1n \u0111\xFAng: "Look! It\u2019s time to _______ the books for Friday\u2019s quiz."',options:["hit","kick","throw","touch"],answerIndex:0,explain:'"Hit the books" ngh\u0129a l\xE0 b\u1EAFt \u0111\u1EA7u ng\u1ED3i v\xE0o b\xE0n h\u1ECDc ch\u0103m ch\u1EC9.'},{question:'S\u1EF1 ki\u1EC7n x\u1EA3y ra "once in a blue moon" ngh\u0129a l\xE0...',options:["X\u1EA3y ra v\xE0o m\u1ED7i t\u1ED1i r\u1EB1m","X\u1EA3y ra h\u1EB1ng ng\xE0y","R\u1EA5t hi\u1EBFm khi x\u1EA3y ra","Ch\u01B0a bao gi\u1EDD x\u1EA3y ra"],answerIndex:2,explain:'"Once in a blue moon" m\xF4 t\u1EA3 \u0111i\u1EC1u hi\u1EBFm hoi, r\u1EA5t \xEDt khi x\u1EA3y ra.'}],e={data:null,theme:"cobalt",settingsSection:"appearance",settingsMobileView:"list",settingsSearch:"",screen:"welcome",studentTab:"home",teacherTab:"students",teacherSelectedClass:"",studentsSubTab:"roster",teacherRosterFolderOpen:!1,teacherRosterPage:1,teacherCodesPage:1,teacherGradeExamFilter:"all",examLobbyId:null,examLobbyView:"info",examShowQMap:!1,sidebarExpanded:re().sidebarDefaultExpanded,currentUser:null,sessionToken:"",previewingAsStudent:!1,previewStudentCode:"",showPassword:!1,loginCode:"",loginError:"",loginSubmitting:!1,socialFlow:null,heroBgMode:re().heroBgMode||"bus",loginBgMode:re().heroBgMode||"bus",dailySparkIndex:0,dailyQuizIndex:0,dailyQuizSelected:null,dailyQuizBonusXp:0,materialFilter:"T\u1EA5t c\u1EA3",materialSearch:"",materialUploadStep:1,materialUploadMode:"",materialTitle:"",materialCategory:"T\xE0i li\u1EC7u",materialSelectedClasses:[],materialWebUrl:"",materialWebConfirmed:!1,materialDriveUrl:"",materialDriveConfirmed:!1,materialShowNotes:!1,materialNotes:"",materialStepError:"",teacherMaterialSearch:"",courseSubTab:"list",courseEditingId:null,courseTitleDraft:"",courseSubDraft:"",courseSelectedClasses:[],courseDraftLessons:[],courseEditingLessonIdx:-1,courseLessonTitleDraft:"",courseLessonContentDraft:"",courseLessonAttachmentDraft:null,courseShowAttachPanel:!1,courseAttachMode:"choice",courseAttachDriveInput:"",courseAttachError:"",courseFormError:"",courseStudioTab:"content",courseStudioView:"hub",courseStudioReturnView:"hub",courseStudioTopicIdx:0,courseStudioItemTypeFilter:"all",courseStudioEditorStep:1,courseStudioProgressClassFilter:"ALL",courseStudioProgressNeedsRemindOnly:!1,courseStudioRenamingTopic:!1,courseStudioDraft:null,courseStudioExpandedUnits:{},courseStudioSelectedUnitIdx:0,courseStudioSelectedItemIdx:0,courseStudioItemDraft:null,courseStudioItemSnapshot:null,courseStudioShowClassPicker:!1,courseStudioEditingUnitIdx:-1,courseJourneyCourseId:null,courseJourneyTab:"journey",courseJourneyExpandedUnits:{},courseJourneySelectedDay:null,courseJourneyPreviewMode:!1,courseJourneyReturnTarget:"list",courseExamReturnContext:null,examFilter:"all",activeExam:null,countdownTimerId:null,teacherExamSubTab:"word",parsedPreview:null,examStudio:I.MS_MAI_EXAM_STUDIO?I.MS_MAI_EXAM_STUDIO.createInitialState():null,accountsStudio:I.MS_MAI_ACCOUNTS_STUDIO?I.MS_MAI_ACCOUNTS_STUDIO.createInitialState():null,publicHtmlStudio:I.MS_MAI_PUBLIC_HTML_STUDIO?I.MS_MAI_PUBLIC_HTML_STUDIO.createInitialState():null,analyticsStudio:I.MS_MAI_ANALYTICS_STUDIO?I.MS_MAI_ANALYTICS_STUDIO.createInitialState():null,pendingExamDeepLink:"",speechState:{playing:!1,lastText:""}};let $t=null,qt=null,ot=null,Ke=null,Mn=null,Ln=null,me=null,ae=null,ct=null,Ct=!1,_e=null,fe=!1,Et=!1,ni=null,je=null,Pe=null,Rt=!1,Bn=!1;const k={logoBook:'<img src="/assets/logo-mai.png" alt="Ms. Mai Huynh English" class="w-full h-full object-contain" />',login:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15m3 0 3-3m0 0-3-3m3 3H9"/></svg>',home:'<svg viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5 shrink-0" aria-hidden="true"><path d="M11.47 3.84a.75.75 0 0 1 1.06 0l8.69 8.69a.75.75 0 1 0 1.06-1.06l-8.689-8.69a2.25 2.25 0 0 0-3.182 0l-8.69 8.69a.75.75 0 0 0 1.061 1.06l8.69-8.69Z"/><path d="m12 5.432 8.159 8.159c.03.03.06.058.091.086v6.198c0 1.035-.84 1.875-1.875 1.875H15a.75.75 0 0 1-.75-.75v-4.5a.75.75 0 0 0-.75-.75h-3a.75.75 0 0 0-.75.75V21a.75.75 0 0 1-.75.75H5.625a1.875 1.875 0 0 1-1.875-1.875v-6.198a2.29 2.29 0 0 0 .091-.086L12 5.432Z"/></svg>',doc:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z"/></svg>',exam:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"/></svg>',gradCap:'<svg viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5 shrink-0" aria-hidden="true"><path d="M11.7 2.805a.75.75 0 0 1 .6 0A60.65 60.65 0 0 1 22.83 8.72a.75.75 0 0 1-.231 1.337 49.948 49.948 0 0 0-9.902 3.912l-.003.002c-.114.06-.227.119-.34.18a.75.75 0 0 1-.707 0A50.88 50.88 0 0 0 7.5 12.173v-.224c0-.131.067-.248.172-.311a54.615 54.615 0 0 1 4.653-2.52.75.75 0 0 0-.65-1.352 56.123 56.123 0 0 0-4.78 2.589 1.858 1.858 0 0 0-.859 1.228 49.803 49.803 0 0 0-4.634-1.527.75.75 0 0 1-.231-1.337A60.653 60.653 0 0 1 11.7 2.805Z"/><path d="M13.06 15.473a48.45 48.45 0 0 1 7.666-3.282c.134 1.414.22 2.843.255 4.284a.75.75 0 0 1-.46.711 47.87 47.87 0 0 0-8.105 4.342.75.75 0 0 1-.832 0 47.87 47.87 0 0 0-8.104-4.342.75.75 0 0 1-.461-.71c.035-1.442.121-2.87.255-4.286.921.304 1.83.634 2.726.99v1.27a1.5 1.5 0 0 0-.14 2.508c-.09.38-.222.753-.397 1.11.452.213.901.434 1.346.66a6.727 6.727 0 0 0 .551-1.608 1.5 1.5 0 0 0 .14-2.67v-.645a48.549 48.549 0 0 1 3.44 1.667 2.25 2.25 0 0 0 2.12 0Z"/></svg>',chart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z"/></svg>',users:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z"/></svg>',folder:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M2.25 12.75V12A2.25 2.25 0 0 1 4.5 9.75h15A2.25 2.25 0 0 1 21.75 12v.75m-8.69-6.44-2.12-2.12a1.5 1.5 0 0 0-1.061-.44H4.5A2.25 2.25 0 0 0 2.25 6v12a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9a2.25 2.25 0 0 0-2.25-2.25h-5.379a1.5 1.5 0 0 1-1.06-.44Z"/></svg>',clipboard:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 0 0 2.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 0 0-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75 2.25 2.25 0 0 0-.1-.664m-5.8 0A2.251 2.251 0 0 1 13.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25ZM6.75 12h.008v.008H6.75V12Zm0 3h.008v.008H6.75V15Zm0 3h.008v.008H6.75V18Z"/></svg>',panelToggle:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6A2.25 2.25 0 0 1 6 3.75h12A2.25 2.25 0 0 1 20.25 6v12A2.25 2.25 0 0 1 18 20.25H6A2.25 2.25 0 0 1 3.75 18V6ZM9.75 3.75v16.5"/></svg>',logout:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M8.25 9V5.25A2.25 2.25 0 0 1 10.5 3h6a2.25 2.25 0 0 1 2.25 2.25v13.5A2.25 2.25 0 0 1 16.5 21h-6a2.25 2.25 0 0 1-2.25-2.25V15m-3 0-3-3m0 0 3-3m-3 3H15"/></svg>',backArrow:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18"/></svg>',calendar:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5"/></svg>',helpCircle:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 5.25h.008v.008H12v-.008Z"/></svg>',flag:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-3.5 h-3.5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 3v1.5M3 21v-6m0 0 2.77-.693a9 9 0 0 1 6.208.682l.108.054a9 9 0 0 0 6.086.71l3.114-.732a48.524 48.524 0 0 1-.005-10.499l-3.11.732a9 9 0 0 1-6.085-.711l-.108-.054a9 9 0 0 0-6.208-.682L3 4.5M3 15V4.5"/></svg>',send:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5"/></svg>',crown:'<svg viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5 shrink-0" aria-hidden="true"><path d="M11.645 3.091a.75.75 0 0 1 1.41 0l2.14 5.568 5.276-2.99a.75.75 0 0 1 1.1.82l-2.14 9.011H4.57l-2.14-9.01a.75.75 0 0 1 1.1-.821l5.276 2.99 2.839-5.568ZM4.5 18.75a.75.75 0 0 1 .75-.75h13.5a.75.75 0 0 1 0 1.5H5.25a.75.75 0 0 1-.75-.75Z"/></svg>',user:'<svg viewBox="0 0 24 24" fill="currentColor" class="w-4 h-4 shrink-0" aria-hidden="true"><path fill-rule="evenodd" d="M7.5 6a4.5 4.5 0 1 1 9 0 4.5 4.5 0 0 1-9 0ZM3.751 20.105a8.25 8.25 0 0 1 16.498 0 .75.75 0 0 1-.437.695A18.683 18.683 0 0 1 12 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 0 1-.437-.695Z" clip-rule="evenodd"/></svg>',lock:'<svg viewBox="0 0 24 24" fill="currentColor" class="w-4 h-4 shrink-0" aria-hidden="true"><path fill-rule="evenodd" d="M12 1.5a5.25 5.25 0 0 0-5.25 5.25v3a3 3 0 0 0-3 3v6.75a3 3 0 0 0 3 3h10.5a3 3 0 0 0 3-3v-6.75a3 3 0 0 0-3-3v-3c0-2.9-2.35-5.25-5.25-5.25Zm3.75 8.25v-3a3.75 3.75 0 1 0-7.5 0v3h7.5Z" clip-rule="evenodd"/></svg>',eye:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"/></svg>',trophy:'<svg viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5 shrink-0" aria-hidden="true"><path fill-rule="evenodd" d="M5.166 2.621v.858c-1.035.148-2.059.33-3.071.543a.75.75 0 0 0-.584.859 6.753 6.753 0 0 0 6.138 5.6 6.73 6.73 0 0 0 2.743 1.346A6.707 6.707 0 0 1 9.279 15H8.54c-1.036 0-1.875.84-1.875 1.875V19.5h-.75a2.25 2.25 0 0 0-2.25 2.25c0 .414.336.75.75.75h15a.75.75 0 0 0 .75-.75 2.25 2.25 0 0 0-2.25-2.25h-.75v-2.625c0-1.036-.84-1.875-1.875-1.875h-.739a6.706 6.706 0 0 1-1.112-3.173 6.73 6.73 0 0 0 2.743-1.347 6.753 6.753 0 0 0 6.139-5.6.75.75 0 0 0-.585-.858 47.077 47.077 0 0 0-3.07-.543V2.62a.75.75 0 0 0-.658-.744 49.22 49.22 0 0 0-6.093-.377c-2.063 0-4.096.128-6.093.377a.75.75 0 0 0-.657.744Z" clip-rule="evenodd"/></svg>',play:'<svg viewBox="0 0 24 24" fill="currentColor" class="w-3.5 h-3.5 shrink-0" aria-hidden="true"><path fill-rule="evenodd" d="M4.5 5.653c0-1.427 1.529-2.33 2.779-1.643l11.54 6.347c1.295.712 1.295 2.573 0 3.286L7.28 19.99c-1.25.687-2.779-.217-2.779-1.643V5.653Z" clip-rule="evenodd"/></svg>',upload:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5m-13.5-9L12 3m0 0 4.5 4.5M12 3v13.5"/></svg>',download:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3"/></svg>',shield:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z"/></svg>',clock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"/></svg>',spark:'<svg viewBox="0 0 24 24" fill="currentColor" class="w-4 h-4 shrink-0" aria-hidden="true"><path d="M11.645 2.09a.75.75 0 0 1 .71 0l1.946 1.072a1.75 1.75 0 0 0 .93.21l2.222-.096a.75.75 0 0 1 .762.596l.478 2.173c.067.305.236.578.477.772l1.737 1.396a.75.75 0 0 1 .183.95l-1.08 1.94a1.75 1.75 0 0 0-.21.93l.096 2.222a.75.75 0 0 1-.596.762l-2.173.478a1.75 1.75 0 0 0-.772.477l-1.396 1.737a.75.75 0 0 1-.95.183l-1.94-1.08a1.75 1.75 0 0 0-.93-.21l-2.222.096a.75.75 0 0 1-.762-.596l-.478-2.173a1.75 1.75 0 0 0-.477-.772L3.13 15.17a.75.75 0 0 1-.183-.95l1.08-1.94a1.75 1.75 0 0 0 .21-.93l-.096-2.222a.75.75 0 0 1 .596-.762l2.173-.478a1.75 1.75 0 0 0 .772-.477l1.396-1.737a.75.75 0 0 1 .95-.183l1.94 1.08a1.75 1.75 0 0 0 .93.21l2.222-.096Z"/></svg>',image:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"/></svg>',bolt:'<svg viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5 shrink-0" aria-hidden="true"><path fill-rule="evenodd" d="M14.615 1.595a.75.75 0 0 1 .359.852L12.982 9.75h7.268a.75.75 0 0 1 .548 1.262l-10.5 11.25a.75.75 0 0 1-1.272-.71l1.992-7.302H3.75a.75.75 0 0 1-.548-1.262l10.5-11.25a.75.75 0 0 1 .913-.143Z" clip-rule="evenodd"/></svg>',settings:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.325.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 0 1 1.37.49l1.296 2.247a1.125 1.125 0 0 1-.26 1.431l-1.003.827c-.293.241-.438.613-.43.992a7.723 7.723 0 0 1 0 .255c-.008.378.137.75.43.991l1.004.827c.424.35.534.955.26 1.43l-1.298 2.247a1.125 1.125 0 0 1-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.47 6.47 0 0 1-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.019-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 0 1-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 0 1-1.369-.49l-1.297-2.247a1.125 1.125 0 0 1 .26-1.431l1.004-.827c.292-.24.437-.613.43-.991a6.932 6.932 0 0 1 0-.255c.007-.38-.138-.751-.43-.992l-1.004-.827a1.125 1.125 0 0 1-.26-1.43l1.297-2.247a1.125 1.125 0 0 1 1.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.086.22-.128.332-.183.582-.495.644-.869l.214-1.28Z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"/></svg>',userOutline:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z"/></svg>',chevronRight:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5"/></svg>',search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"/></svg>',palette:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M4.098 19.902a3.75 3.75 0 0 0 5.304 0l6.401-6.402M6.75 21A3.75 3.75 0 0 1 3 17.25V4.125C3 3.504 3.504 3 4.125 3h5.25c.621 0 1.125.504 1.125 1.125v4.072M6.75 21a3.75 3.75 0 0 0 3.75-3.75V8.197M6.75 21h13.125c.621 0 1.125-.504 1.125-1.125v-5.25c0-.621-.504-1.125-1.125-1.125h-4.072M10.5 8.197l2.88-2.88c.438-.439 1.15-.439 1.59 0l3.712 3.713c.44.44.44 1.152 0 1.59l-2.879 2.88M6.75 17.25h.008v.008H6.75v-.008Z"/></svg>',sliders:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 1 1-3 0m3 0a1.5 1.5 0 1 0-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-9.75 0h9.75"/></svg>',volume:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M19.114 5.636a9 9 0 0 1 0 12.728M16.463 8.288a5.25 5.25 0 0 1 0 7.424M6.75 8.25l4.72-4.72a.75.75 0 0 1 1.28.53v15.88a.75.75 0 0 1-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.009 9.009 0 0 1 2.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75Z"/></svg>',database:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 0v3.75m-16.5-3.75v3.75m16.5 0v3.75C20.25 16.153 16.556 18 12 18s-8.25-1.847-8.25-4.125v-3.75m16.5 0c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125"/></svg>',sparkles:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456ZM16.894 20.567 16.5 21.75l-.394-1.183a2.25 2.25 0 0 0-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 0 0 1.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 0 0 1.423 1.423l1.183.394-1.183.394a2.25 2.25 0 0 0-1.423 1.423Z"/></svg>',moon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z"/></svg>',sun:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z"/></svg>',googleDrive:'<svg viewBox="0 0 87.3 78" class="w-5 h-5 shrink-0" aria-hidden="true"><path d="m6.6 66.85 3.85 6.65c.8 1.4 1.95 2.5 3.3 3.3l13.75-23.8h-27.5c0 1.55.4 3.1 1.2 4.5z" fill="#0066da"/><path d="m43.65 25-13.75-23.8c-1.35.8-2.5 1.9-3.3 3.3l-25.4 44a9.06 9.06 0 0 0-1.2 4.5h27.5z" fill="#00ac47"/><path d="m73.55 76.8c1.35-.8 2.5-1.9 3.3-3.3l1.6-2.75 7.65-13.25c.8-1.4 1.2-2.95 1.2-4.5h-27.502l5.852 11.5z" fill="#ea4335"/><path d="m43.65 25 13.75-23.8c-1.35-.8-2.9-1.2-4.5-1.2h-18.5c-1.6 0-3.15.45-4.5 1.2z" fill="#00832d"/><path d="m59.8 53h-32.3l-13.75 23.8c1.35.8 2.9 1.2 4.5 1.2h50.8c1.6 0 3.15-.45 4.5-1.2z" fill="#2684fc"/><path d="m73.4 26.5-12.7-22c-.8-1.4-1.95-2.5-3.3-3.3l-13.75 23.8 16.15 28h27.45c0-1.55-.4-3.1-1.2-4.5z" fill="#ffba00"/></svg>',codeTag:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5"/></svg>',linkChain:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M13.19 8.688a4.5 4.5 0 0 1 1.242 7.244l-4.5 4.5a4.5 4.5 0 0 1-6.364-6.364l1.757-1.757m13.35-.622 1.757-1.757a4.5 4.5 0 0 0-6.364-6.364l-4.5 4.5a4.5 4.5 0 0 0 1.242 7.244"/></svg>',check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" class="w-3.5 h-3.5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m4.5 12.75 6 6 9-13.5"/></svg>',googleLogo:'<svg viewBox="0 0 24 24" class="w-5 h-5 shrink-0" aria-hidden="true"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.55-.2-2.27H12v4.3h6.45a5.52 5.52 0 0 1-2.39 3.62v3.01h3.87c2.26-2.08 3.56-5.15 3.56-8.66Z"/><path fill="#34A853" d="M12 24c3.24 0 5.96-1.07 7.95-2.91l-3.87-3.01c-1.07.72-2.45 1.14-4.08 1.14-3.14 0-5.8-2.12-6.75-4.97H1.25v3.1A12 12 0 0 0 12 24Z"/><path fill="#FBBC05" d="M5.25 14.25A7.2 7.2 0 0 1 4.87 12c0-.78.14-1.54.38-2.25v-3.1H1.25a12 12 0 0 0 0 10.7l4-3.1Z"/><path fill="#EA4335" d="M12 4.78c1.76 0 3.34.61 4.59 1.8l3.44-3.44C17.95 1.19 15.23 0 12 0A12 12 0 0 0 1.25 6.65l4 3.1C6.2 6.9 8.86 4.78 12 4.78Z"/></svg>',mail:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75"/></svg>',hourglass:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" class="w-7 h-7 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M6.75 3.75h10.5M6.75 20.25h10.5M8.25 3.75v3.364c0 1.242.593 2.41 1.596 3.144L12 12l2.154-1.742a3.9 3.9 0 0 0 1.596-3.144V3.75M8.25 20.25v-3.364c0-1.242.593-2.41 1.596-3.144L12 12l2.154 1.742a3.9 3.9 0 0 1 1.596 3.144v3.364"/></svg>',plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15"/></svg>',editPen:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L6.832 19.82a4.5 4.5 0 0 1-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 0 1 1.13-1.897L16.863 4.487Zm0 0L19.5 7.125"/></svg>',trash:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"/></svg>',gripDots:'<svg viewBox="0 0 16 16" fill="currentColor" class="w-4 h-4 shrink-0" aria-hidden="true"><circle cx="5.5" cy="3.2" r="1.15"/><circle cx="10.5" cy="3.2" r="1.15"/><circle cx="5.5" cy="8" r="1.15"/><circle cx="10.5" cy="8" r="1.15"/><circle cx="5.5" cy="12.8" r="1.15"/><circle cx="10.5" cy="12.8" r="1.15"/></svg>',paperclip:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m18.375 12.739-7.693 7.693a4.5 4.5 0 0 1-6.364-6.364l10.94-10.94A3 3 0 1 1 19.5 7.372L8.552 18.32m.009-.01-.01.01m5.699-9.941-7.81 7.81a1.5 1.5 0 0 0 2.112 2.13"/></svg>',chevronDown:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5"/></svg>',chevronUp:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m4.5 15.75 7.5-7.5 7.5 7.5"/></svg>',chevronLeft:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5"/></svg>',starOutline:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z"/></svg>',gradCapOutline:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-7 h-7 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5"/></svg>',bookmark:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0 1 11.186 0Z"/></svg>',bookmarkFilled:'<svg viewBox="0 0 24 24" fill="currentColor" class="w-4 h-4 shrink-0" aria-hidden="true"><path fill-rule="evenodd" d="M6.32 2.577a49.255 49.255 0 0 1 11.36 0c1.497.174 2.57 1.46 2.57 2.93V21a.75.75 0 0 1-1.085.67L12 18.089l-7.165 3.583A.75.75 0 0 1 3.75 21V5.507c0-1.47 1.073-2.756 2.57-2.93Z" clip-rule="evenodd"/></svg>',bookOpen:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25"/></svg>',bus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v9.25A2.25 2.25 0 0 1 17.75 18H6.25A2.25 2.25 0 0 1 4 15.75V6.5ZM4 11h16M7.5 18v1.5M16.5 18v1.5M7.5 14.5h.01M16.5 14.5h.01"/></svg>',globe:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-1.605.42-3.113 1.157-4.418"/></svg>',chartBar:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z"/></svg>'};function d(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function He(t){let n=d(String(t??"").replace(/\r\n?/g,`
`));for(let c=0;c<2;c++)n=n.replace(/&lt;(u|b|i|em|strong)&gt;([\s\S]*?)&lt;\/\1&gt;/gi,(u,l,m)=>{const h=String(l).toLowerCase();return`<${h}>${m}</${h}>`});if(n=n.replace(/&lt;br\s*\/?&gt;/gi,"<br>"),!n.includes(`
`))return n;const i=n.split(`
`).map(c=>{const u=c.trim(),l=u.match(/^([a-f])[.)]\s+(.+)$/);if(l)return{isBlock:!0,html:`<div class="exam-order-line"><span class="exam-order-badge">${l[1]}.</span><span class="exam-order-text">${l[2]}</span></div>`};const m=u.match(/^(?:<(?:i|em)>)?(\[(?:Adapted|Source|Nguồn)[^\]]*\])_?(?:<\/(?:i|em)>)?$/i);return m?{isBlock:!0,html:`<div class="exam-source-cite">${m[1]}</div>`}:{isBlock:!1,isEmpty:u==="",html:c}}),s=[];for(let c=0;c<i.length;c++){const u=i[c];if(u.isBlock||!u.isEmpty){s.push(u);continue}let l=c-1;for(;l>=0&&!i[l].isBlock&&i[l].isEmpty;)l--;let m=c+1;for(;m<i.length&&!i[m].isBlock&&i[m].isEmpty;)m++;l>=0&&m<i.length&&!i[l].isBlock&&!i[m].isBlock&&s.push(u)}let r="";for(let c=0;c<s.length;c++){const u=s[c];c>0&&!s[c-1].isBlock&&!u.isBlock&&(r+="<br>"),r+=u.html}return r}function ai(t){return He(t).replace(/\((\d{1,2})\)[ \t]*(_{2,}|\.{4,}|…{2,})/g,'<span class="exam-cloze-blank">($1) ______</span>')}function Lr(t){const n=String(t||"");if(!n)return"";if(typeof DOMParser!="function")return d(n);try{const a=new DOMParser().parseFromString(n,"text/html"),i=new Set(["SCRIPT","IFRAME","OBJECT","EMBED","STYLE","LINK","META","BASE","FORM","INPUT","BUTTON","TEXTAREA","SELECT","SVG","MATH","TEMPLATE","NOSCRIPT"]),s=r=>{const c=Array.from(r.childNodes||[]);for(const u of c)if(u.nodeType===1){const l=String(u.tagName||"").toUpperCase();if(i.has(l)){u.remove();continue}const m=Array.from(u.attributes||[]);for(const h of m){const f=String(h.name||"").toLowerCase(),y=String(h.value||"").trim();if(f.startsWith("on")||f==="srcdoc"||f==="formaction"||f==="style"){u.removeAttribute(h.name);continue}if(f==="href"||f==="src"||f==="xlink:href"||f==="action"){const g=y.replace(/[\u0000-\u0020]+/g,"").toLowerCase();g.startsWith("javascript:")||g.startsWith("vbscript:")||g.startsWith("data:text/html")||g.startsWith("data:application/xhtml")||g.startsWith("data:image/svg")?u.removeAttribute(h.name):f==="href"?/^(https?:|mailto:|#)/i.test(y)?(u.setAttribute("rel","noopener noreferrer"),u.setAttribute("target","_blank")):u.removeAttribute(h.name):f==="src"&&/^(https?:|\/|data:image\/(png|jpe?g|gif|webp);base64,)/i.test(y)||u.removeAttribute(h.name)}}s(u)}};return s(a.body),a.body.innerHTML}catch{return d(n)}}function Je(t){return Number(t||0).toFixed(1).replace(".",",")}function Br(t,n){const a=String(t||"").trim();return a.startsWith("\u0110\xE3 chuy\u1EC3n sang gam m\xE0u")?"theme":a.startsWith("\u0110\xE3 \u0111\u1ED5i sang \u1EA3nh n\u1EC1n")?"hero-bg":a.startsWith("\u0110\xE3 b\u1EADt n\u1EC1n \u1EA3nh")||a.startsWith("\u0110\xE3 t\u1EAFt n\u1EC1n \u1EA3nh")?"workspace-bg":a.includes("giao di\u1EC7n N\u1EC1n t\u1ED1i")||a.includes("giao di\u1EC7n N\u1EC1n s\xE1ng")?"color-mode":a.includes("thanh \u0111i\u1EC1u h\u01B0\u1EDBng")?"sidebar-mode":a.includes("gi\u1EA3m chuy\u1EC3n \u0111\u1ED9ng")||a.includes("hi\u1EC7u \u1EE9ng chuy\u1EC3n \u0111\u1ED9ng")?"reduced-motion":a.startsWith("\u0110\xE3 ch\u1ECDn gi\u1ECDng \u0111\u1ECDc")?"tts-accent":a.startsWith("\u0110\xE3 ch\u1EC9nh t\u1ED1c \u0111\u1ED9 \u0111\u1ECDc")?"tts-rate":a.startsWith("\u0110ang ph\xE1t gi\u1ECDng \u0111\u1ECDc")?"tts-play":a.startsWith("\u0110\xE3 m\u1EDF \u0111\xE1p \xE1n")||a.startsWith("\u0110\xE3 kh\xF3a \u0111\xE1p \xE1n")?"exam-reveal":`${n}:${a}`}function _(t,n="info"){const a=document.getElementById("toast-root");if(!a)return;a.classList.add("pointer-events-none");const i={success:"bg-emerald-700 text-white border border-emerald-600",error:"bg-rose-700 text-white border border-rose-600",warning:"bg-amber-600 text-white border border-amber-500",info:"bg-slate-900 text-white border border-slate-700"},s=Br(t,n);for(Array.from(a.querySelectorAll(".toast-item")).forEach(u=>{u.getAttribute("data-toast-key")===s&&(u._dismissTimer&&clearTimeout(u._dismissTimer),u._removeTimer&&clearTimeout(u._removeTimer),u.remove())});a.children.length>=2;){const u=a.firstElementChild;if(!u)break;u._dismissTimer&&clearTimeout(u._dismissTimer),u._removeTimer&&clearTimeout(u._removeTimer),u.remove()}const r=document.createElement("div");r.className=`toast-item pointer-events-none ${i[n]||i.info}`,r.setAttribute("data-toast-key",s),r.textContent=t,a.appendChild(r);const c=n==="error"?2600:2200;r._dismissTimer=setTimeout(()=>{r.style.opacity="0",r._removeTimer=setTimeout(()=>r.remove(),220)},c)}function $e(t,n,a="max-w-2xl",i={}){const s=document.getElementById("modal-root");if(!s)return;if(Ke&&(document.removeEventListener("keydown",Ke),Ke=null),typeof ot=="function"){try{ot()}catch{}ot=null}document.documentElement.classList.add("modal-open"),document.body.classList.add("modal-open"),s.className="relative z-[70]";const r=i&&typeof i.bodyClass=="string"?i.bodyClass:"p-4 sm:p-6 overflow-y-auto",c=i&&typeof i.panelClass=="string"?i.panelClass:"",u=!!(i&&i.headerHidden),l=u?`aria-label="${d(t||"H\u1ED9p tho\u1EA1i")}"`:'aria-labelledby="modal-dialog-title"',m=u?"":`
          <div class="flex items-center justify-between gap-3 px-4 sm:px-6 py-3.5 sm:py-4 border-b border-slate-200 bg-paper-surface shrink-0">
            <h3 id="modal-dialog-title" class="text-base sm:text-lg font-extrabold text-ink-navy font-display min-w-0 break-words">${d(t)}</h3>
            <button type="button" id="modal-close-btn" class="w-9 h-9 shrink-0 rounded-full hover:bg-slate-200 flex items-center justify-center text-ink-muted font-bold cursor-pointer" aria-label="\u0110\xF3ng">\u2715</button>
          </div>
        `;s.innerHTML=`
      <div class="fixed inset-0 z-[70] flex items-center justify-center modal-backdrop-veil p-2.5 sm:p-4" id="modal-backdrop">
        <div class="modal-card-panel ${c} w-full ${a} max-h-[90dvh] flex flex-col overflow-hidden" role="dialog" aria-modal="true" ${l}>
          ${m}
          <div class="${r}">${n}</div>
        </div>
      </div>
    `;const h=typeof i?.onClose=="function"?i.onClose:ie,f=document.getElementById("modal-close-btn");f&&(f.onclick=h);const y=document.getElementById("modal-backdrop");y&&(y.addEventListener("touchmove",g=>{g.target===y&&g.preventDefault()},{passive:!1}),y.onclick=g=>{g.target.id==="modal-backdrop"&&h()}),Ke=g=>{g.key==="Escape"&&(g.preventDefault(),h())},document.addEventListener("keydown",Ke)}function ie(){if(dt(),Ke&&(document.removeEventListener("keydown",Ke),Ke=null),document.documentElement.classList.remove("modal-open"),document.body.classList.remove("modal-open"),typeof ot=="function"){const n=ot;ot=null;try{n()}catch{}}const t=document.getElementById("modal-root");t&&(t.innerHTML="")}function Te({title:t="X\xE1c nh\u1EADn thao t\xE1c",message:n="",confirmLabel:a="X\xE1c nh\u1EADn",cancelLabel:i="H\u1EE7y",danger:s=!1,onConfirm:r,onCancel:c}){const u=s?"bg-rose-600 hover:bg-rose-700 text-white":"btn-cobalt",l=()=>{ie(),typeof c=="function"&&c()};$e(t,`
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
      `,"max-w-md",{onClose:l});const m=document.getElementById("btn-confirm-modal-cancel");m&&(m.onclick=l);const h=document.getElementById("modal-close-btn");h&&(h.onclick=l);const f=document.getElementById("modal-backdrop");f&&(f.onclick=x=>{x.target.id==="modal-backdrop"&&l()});const y=document.getElementById("btn-confirm-modal-ok");let g=!1;y&&(y.onclick=async()=>{g||(g=!0,y.disabled=!0,ie(),typeof r=="function"&&await r())})}function ii(){return!!(I.matchMedia&&I.matchMedia("(pointer: coarse)").matches)}function be(t){return rt.some(n=>n.id===t)}function Vt(){if(Ie())return Le?{activeFallback:be(Le.activeFallback)?Le.activeFallback:"cobalt",byUser:{...Le.byUser||{}},userChosen:!!Le.userChosen}:{activeFallback:"cobalt",byUser:{},userChosen:!1};try{const t=localStorage.getItem(kn);if(!t)return{activeFallback:"cobalt",byUser:{},userChosen:!1};const n=JSON.parse(t),a=be(n?.activeFallback)?n.activeFallback:"cobalt",i={};return n?.byUser&&typeof n.byUser=="object"&&Object.keys(n.byUser).forEach(s=>{be(n.byUser[s])&&(i[String(s).toUpperCase()]=n.byUser[s])}),{activeFallback:a,byUser:i,userChosen:!!n?.userChosen}}catch{return{activeFallback:"cobalt",byUser:{},userChosen:!1}}}function Nn(t){if(Le={activeFallback:be(t?.activeFallback)?t.activeFallback:"cobalt",byUser:{...t?.byUser||{}},userChosen:!!t?.userChosen},!Ie())try{localStorage.setItem(kn,JSON.stringify(t))}catch{}}function Ze(){return e.currentUser?.role==="teacher"&&!e.previewingAsStudent}function Gt(){if(Ze())return"crimson";const t=Vt();if(t.userChosen&&be(t.activeFallback))return t.activeFallback;const n=e.currentUser?.code?String(e.currentUser.code).toUpperCase():"";if(n&&be(t.byUser[n]))return t.byUser[n];if(n&&!Ze()){const a=e.data?.classInfo?.defaultTheme;if(be(a))return a}return be(t.activeFallback)?t.activeFallback:"cobalt"}function lt(t){const n=be(t)?t:"cobalt";return e.theme=n,document.documentElement.setAttribute("data-theme",n),n}function Wt(){const t=Gt();if(!Ze()){const n=Vt(),a=e.currentUser?.code?String(e.currentUser.code).toUpperCase():"";let i=!1;n.activeFallback!==t&&(n.activeFallback=t,i=!0),a&&n.byUser[a]!==t&&(n.byUser[a]=t,i=!0),i&&Nn(n)}return lt(t)}function si(t,n={}){const a=Ze(),s=lt(a?"crimson":t);if(!a){const r=Vt();r.activeFallback=s,r.userChosen=!0;const c=e.currentUser?.code?String(e.currentUser.code).toUpperCase():"";c&&(r.byUser[c]=s),Nn(r)}if(n.skipRender||C(),n.reopenModal&&Xe(null,{preserveUi:!0}),!n.silent){const r=rt.find(c=>c.id===s);_(`\u0110\xE3 chuy\u1EC3n sang gam m\xE0u ${r?r.name:s}.`,"success")}}const Nr={study:"audio",system:"data"},pe={account:"Th\xF4ng tin c\xE1 nh\xE2n",appearance:"Giao di\u1EC7n & M\xE0u s\u1EAFc",display:"Hi\u1EC3n th\u1ECB & B\u1ED1 c\u1EE5c",audio:"\xC2m thanh & Gi\u1ECDng \u0111\u1ECDc",exam:"Ph\xF2ng thi Tr\u1EAFc nghi\u1EC7m",classinfo:"L\u1EDBp h\u1ECDc & L\u1ECBch gi\u1EA3ng",data:"Sao l\u01B0u & \u0110\u1ED3ng b\u1ED9",legal:"Ch\xEDnh s\xE1ch & \u0110i\u1EC1u kho\u1EA3n",guide:"H\u01B0\u1EDBng d\u1EABn & Tr\u1EE3 gi\xFAp"},Dr=["TP. H\xE0 N\u1ED9i","TP. H\u1ED3 Ch\xED Minh","TP. H\u1EA3i Ph\xF2ng","TP. \u0110\xE0 N\u1EB5ng","TP. C\u1EA7n Th\u01A1","TP. Hu\u1EBF","An Giang","B\u1EAFc Ninh","C\xE0 Mau","Cao B\u1EB1ng","\u0110\u1EAFk L\u1EAFk","\u0110i\u1EC7n Bi\xEAn","\u0110\u1ED3ng Nai","\u0110\u1ED3ng Th\xE1p","Gia Lai","H\xE0 T\u0129nh","H\u01B0ng Y\xEAn","Kh\xE1nh H\xF2a","Lai Ch\xE2u","L\xE2m \u0110\u1ED3ng","L\u1EA1ng S\u01A1n","L\xE0o Cai","Ngh\u1EC7 An","Ninh B\xECnh","Ph\xFA Th\u1ECD","Qu\u1EA3ng Ng\xE3i","Qu\u1EA3ng Ninh","Qu\u1EA3ng Tr\u1ECB","S\u01A1n La","T\xE2y Ninh","Th\xE1i Nguy\xEAn","Thanh H\xF3a","Tuy\xEAn Quang","V\u0129nh Long"];function ua(t){if(!t)return null;const n=t.role==="teacher"&&!e.previewingAsStudent,a=String(t.code||"").trim().toUpperCase();let i=null;n&&e.data?.teacherAccount&&typeof e.data.teacherAccount=="object"?i=e.data.teacherAccount:Array.isArray(e.data?.students)&&(i=e.data.students.find(u=>String(u.code||"").trim().toUpperCase()===a)||null);const s=i?.claimedBy&&typeof i.claimedBy=="object"?i.claimedBy:{},r=String(s.socialId||"").trim(),c=(u,l="")=>i&&Object.prototype.hasOwnProperty.call(i,u)&&i[u]!==void 0&&i[u]!==null?String(i[u]).trim():Object.prototype.hasOwnProperty.call(t,u)&&t[u]!==void 0&&t[u]!==null?String(t[u]).trim():String(l||"").trim();return{name:c("name",t.name||t.code||""),avatarUrl:c("avatarUrl",s.avatarUrl||""),email:c("email",r.includes("@")?r:""),dob:c("dob",""),gender:c("gender",""),province:c("province",""),phone:c("phone",""),facebook:c("facebook",""),school:c("school",""),bio:c("bio","")}}function It(t,n){const a=Nr[t]||t;return Object.prototype.hasOwnProperty.call(pe,a)?!e.currentUser&&(a==="account"||a==="exam")?"appearance":a==="classinfo"&&!(n&&e.data)?"data":a:null}function ri(t){return String(t||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d").trim()}function Ur(){return"hero-bus-bg"}function ma(){const t=Ze(),n=lt(e.theme||Gt()),a=rt,i=be(e.data?.classInfo?.defaultTheme)?e.data.classInfo.defaultTheme:"emerald",s=ca(),r=e.currentUser,c=r&&(r.name||r.code)||"Kh\xE1ch",u=r?t?`${r.code||"COMAI"} \xB7 Gi\xE1o vi\xEAn`:r.className?`M\xE3 ${r.code||""} \xB7 L\u1EDBp ${r.className}`:`M\xE3 ${r.code||""} \xB7 Ch\u01B0a ph\xE2n l\u1EDBp`:"Ch\u1EBF \u0111\u1ED9 Kh\xE1ch",l="bus",m=!1,h=rt.find(U=>U.id===n)||rt[0],f={cobalt:"Xanh \u0110\u1EA1i D\u01B0\u01A1ng",emerald:"Ng\u1ECDc L\u1EE5c B\u1EA3o",crimson:"H\u1ED3ng Ng\u1ECDc"},y=s.colorMode==="dark"?"T\u1ED1i":"S\xE1ng",g=f[n]||h.name,x=s.fontScale==="xlarge"?"112%":s.fontScale==="large"?"106%":"100%",E=s.ttsAccent==="en-GB"?"Anh":"M\u1EF9",D=s.examAutoAdvance?"T\u1EF1 chuy\u1EC3n":s.examConfirmSubmit?"Nh\u1EAFc tr\u1ED1ng":"N\u1ED9p nhanh";return{isTeacherOwner:t,activeTheme:n,visibleOptions:a,classDefaultId:i,userSettings:s,currentUser:r,accountName:c,accountSub:u,heroBgMode:l,isCampus:m,activeThemeObj:h,themeShortLabel:g,colorModeLabel:y,fontScaleLabel:x,accentLabel:E,examSummary:D}}function he({label:t,desc:n="",controlHtml:a="",stack:i=!1,metaExtra:s="",rowClass:r=""}){return`
      <div class="settings-option-row ${i?"settings-option-row--stack":""} ${r}">
        <div class="settings-option-text">
          ${s}
          <span class="settings-option-label">${t}</span>
          ${n?`<span class="settings-option-desc">${n}</span>`:""}
        </div>
        ${a}
      </div>
    `}function oi(t,n=""){const{userSettings:a}=t;return he({label:"Ch\u1EBF \u0111\u1ED9 n\u1EC1n",metaExtra:n,controlHtml:`
        <div class="settings-pill-group">
          <button type="button" data-set-color-mode="light" class="settings-pill-btn ${a.colorMode!=="dark"?"is-active":""}">
            ${k.sun} <span>N\u1EC1n s\xE1ng</span>
          </button>
          <button type="button" data-set-color-mode="dark" class="settings-pill-btn ${a.colorMode==="dark"?"is-active":""}">
            ${k.moon} <span>N\u1EC1n t\u1ED1i</span>
          </button>
        </div>
      `})}function ci(t,n=""){const{activeTheme:a,visibleOptions:i,isTeacherOwner:s}=t;if(s){const r=rt.find(c=>c.id==="crimson")||{name:"H\u1ED3ng Ng\u1ECDc",primary:"#B41625"};return he({label:"Gam m\xE0u ch\u1EE7 \u0111\u1EA1o (Gi\xE1o vi\xEAn)",stack:!0,metaExtra:n,controlHtml:`
          <div class="settings-swatch-grid">
            <div class="settings-swatch-btn is-active" aria-disabled="true">
              <span class="settings-swatch-dot" style="background:${r.primary};"></span>
              <span class="settings-swatch-name">${d(r.name)} (C\u1ED1 \u0111\u1ECBnh)</span>
              <span class="settings-swatch-check">${k.check}</span>
            </div>
          </div>
        `})}return he({label:"Gam m\xE0u ch\u1EE7 \u0111\u1EA1o",stack:!0,metaExtra:n,controlHtml:`
        <div class="settings-swatch-grid">
          ${i.map(r=>{const c=r.id===a;return`
                <button type="button" data-choose-theme="${r.id}" class="settings-swatch-btn ${c?"is-active":""}" aria-pressed="${c?"true":"false"}">
                  <span class="settings-swatch-dot" style="background:${r.primary};"></span>
                  <span class="settings-swatch-name">${d(r.name)}</span>
                  ${c?`<span class="settings-swatch-check">${k.check}</span>`:""}
                </button>
              `}).join("")}
        </div>
      `})}function li(t,n=""){const{userSettings:a}=t;return he({label:"C\u1EE1 ch\u1EEF hi\u1EC3n th\u1ECB",metaExtra:n,controlHtml:`
        <div class="settings-pill-group">
          ${[{id:"normal",label:"100%"},{id:"large",label:"106%"},{id:"xlarge",label:"112%"}].map(i=>`
              <button type="button" data-set-font-scale="${i.id}" class="settings-pill-btn ${a.fontScale===i.id?"is-active":""}">${i.label}</button>
            `).join("")}
        </div>
      `})}function di(t,n=""){const{userSettings:a}=t;return he({label:"Thanh menu tr\xE1i",metaExtra:n,controlHtml:`
        <div class="settings-pill-group">
          <button type="button" data-set-sidebar-default="0" class="settings-pill-btn ${a.sidebarDefaultExpanded?"":"is-active"}">Thu g\u1ECDn</button>
          <button type="button" data-set-sidebar-default="1" class="settings-pill-btn ${a.sidebarDefaultExpanded?"is-active":""}">M\u1EDF r\u1ED9ng</button>
        </div>
      `})}function $c(){return""}function pa(t=re(),n=""){const a=t?.workspaceBgEnabled!==!1;return he({rowClass:"settings-item-row",label:"N\u1EC1n \u1EA3nh \u0111\u1ED3i c\u1ECF trong l\u1EDBp h\u1ECDc",desc:"Hi\u1EC3n th\u1ECB h\xECnh n\u1EC1n \u0111\u1ED3i c\u1ECF d\u1ECBu m\u1EAFt b\xEAn trong l\u1EDBp h\u1ECDc (khi t\u1EAFt s\u1EBD d\xF9ng n\u1EC1n m\xE0u tr\u01A1n m\u1EB7c \u0111\u1ECBnh)",metaExtra:n,controlHtml:`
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
      `})}function ui(t,n=""){const{userSettings:a}=t;return he({label:"Gi\u1EA3m hi\u1EC7u \u1EE9ng \u0111\u1ED9ng",metaExtra:n,controlHtml:`
        <button type="button" id="toggle-reduced-motion" class="settings-switch ${a.reducedMotion?"is-on":""}" role="switch" aria-checked="${a.reducedMotion?"true":"false"}" aria-label="Gi\u1EA3m hi\u1EC7u \u1EE9ng \u0111\u1ED9ng"></button>
      `})}function mi(t,n=""){const{userSettings:a}=t;return he({label:"Gi\u1ECDng \u0111\u1ECDc Ti\u1EBFng Anh",desc:"\xC1p d\u1EE5ng khi b\u1EA5m nghe ph\xE1t \xE2m t\u1EEB v\u1EF1ng ho\u1EB7c c\xE2u m\u1EABu.",metaExtra:n,controlHtml:`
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
      `})}function pi(t,n=""){const{userSettings:a}=t,i=St(a.ttsRate);return he({label:"T\u1ED1c \u0111\u1ED9 \u0111\u1ECDc",desc:"\u0110i\u1EC1u ch\u1EC9nh t\u1ED1c \u0111\u1ED9 \u0111\u1ECDc ch\u1EADm (0.6x), chu\u1EA9n (1.0x) ho\u1EB7c nhanh (1.6x).",metaExtra:n,controlHtml:`
        <div class="settings-pill-group">
          ${wt.map(s=>`
              <button type="button" data-set-tts-rate="${s}" class="settings-pill-btn ${i===s?"is-active":""}">${An(s)}</button>
            `).join("")}
        </div>
      `})}function hi(t,n=""){const{userSettings:a}=t;return he({label:"T\u1EF1 chuy\u1EC3n c\xE2u khi ch\u1ECDn \u0111\xE1p \xE1n",desc:"T\u1EF1 \u0111\u1ED9ng cu\u1ED9n sang c\xE2u ti\u1EBFp theo ngay sau khi ch\u1ECDn \u0111\xE1p \xE1n tr\u1EAFc nghi\u1EC7m.",metaExtra:n,controlHtml:`
        <button type="button" id="toggle-exam-auto-advance" class="settings-switch ${a.examAutoAdvance?"is-on":""}" role="switch" aria-checked="${a.examAutoAdvance?"true":"false"}" aria-label="T\u1EF1 chuy\u1EC3n c\xE2u khi ch\u1ECDn \u0111\xE1p \xE1n"></button>
      `})}function fi(t,n=""){const{userSettings:a}=t;return he({label:"X\xE1c nh\u1EADn n\u1EBFu c\xF2n c\xE2u b\u1ECF tr\u1ED1ng",desc:"Nh\u1EAFc ki\u1EC3m tra l\u1EA1i tr\u01B0\u1EDBc khi n\u1ED9p b\xE0i n\u1EBFu v\u1EABn c\xF2n c\xE2u ch\u01B0a tr\u1EA3 l\u1EDDi.",metaExtra:n,controlHtml:`
        <button type="button" id="toggle-exam-confirm-submit" class="settings-switch ${a.examConfirmSubmit?"is-on":""}" role="switch" aria-checked="${a.examConfirmSubmit?"true":"false"}" aria-label="X\xE1c nh\u1EADn n\u1EBFu c\xF2n c\xE2u b\u1ECF tr\u1ED1ng"></button>
      `})}function gi(t=""){return he({label:"T\u1EC7p sao l\u01B0u to\xE0n h\u1EC7 th\u1ED1ng (.json)",metaExtra:t,controlHtml:`
        <div class="settings-pill-group">
          <button type="button" id="btn-settings-export-json" class="settings-pill-btn">
            ${k.doc} <span>Xu\u1EA5t .json</span>
          </button>
          <label class="settings-pill-btn">
            ${k.upload} <span>Kh\xF4i ph\u1EE5c</span>
            <input type="file" id="input-settings-import-json" accept="application/json,.json" class="hidden" />
          </label>
        </div>
      `})}function bi(t=""){const n=!!e.sessionToken;return he({label:"\u0110\u1ED3ng b\u1ED9 d\u1EEF li\u1EC7u m\xE1y ch\u1EE7",desc:n?"":"C\u1EA7n \u0111\u0103ng nh\u1EADp t\xE0i kho\u1EA3n l\u1EDBp h\u1ECDc \u0111\u1EC3 \u0111\u1ED3ng b\u1ED9 \u0111\xE1m m\xE2y.",metaExtra:t,controlHtml:`
        <button type="button" id="btn-settings-sync-now" class="settings-pill-btn" ${n?"":"disabled"}>
          \u0110\u1ED3ng b\u1ED9 ngay
        </button>
      `})}function ha(t="",n=!0){return he({label:"Kh\xF4i ph\u1EE5c c\xE0i \u0111\u1EB7t m\u1EB7c \u0111\u1ECBnh",metaExtra:t,controlHtml:`
        <button type="button" ${n?'id="btn-settings-reset-prefs"':""} data-reset-prefs="1" class="settings-pill-btn">
          \u0110\u1EB7t l\u1EA1i
        </button>
      `})}function _r(t){return`
      <div class="settings-detail-stack">
        <div class="settings-group-card">
          ${oi(t)}
          ${ci(t)}
          ${pa(t.userSettings)}
        </div>
      </div>
    `}function jr(t){return`
      <div class="settings-detail-stack">
        <div class="settings-group-card">
          ${li(t)}
          ${t.currentUser?di(t):""}
          ${pa(t.userSettings)}
          ${ui(t)}
        </div>
      </div>
    `}function Pr(t){return`
      <div class="settings-detail-stack">
        <div class="settings-group-card">
          ${mi(t)}
          ${pi(t)}
        </div>
      </div>
    `}function Hr(t){return`
      <div class="settings-detail-stack">
        <div class="settings-group-card">
          ${hi(t)}
          ${fi(t)}
        </div>
      </div>
    `}function Fr(t){const{currentUser:n,accountSub:a}=t;if(!n)return`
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
      `;const i=ua(n)||{name:n.name||"",avatarUrl:n.avatarUrl||"",email:n.email||"",dob:n.dob||"",gender:n.gender||"",province:n.province||"",phone:n.phone||"",facebook:n.facebook||"",school:n.school||"",bio:n.bio||""},s=ht(i.name||n.code||"HS"),r=i.avatarUrl?`<img src="${d(i.avatarUrl)}" alt="\u1EA2nh \u0111\u1EA1i di\u1EC7n c\u1EE7a ${d(i.name||a)}" class="profile-avatar-img" />`:`<span class="profile-avatar-initials" aria-hidden="true">${d(s)}</span>`,c=Dr.map(h=>{const f=i.province===h?" selected":"";return`<option value="${d(h)}"${f}>${d(h)}</option>`}).join(""),u=i.gender==="male",l=i.gender==="female",m=i.email||a;return`
      <form id="settings-account-form" class="profile-form-shell" novalidate>
        <div class="profile-hero-block">
          <div class="profile-avatar-row">
            <div id="acc-avatar-preview" class="profile-avatar-circle">
              ${r}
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
    `}function Or(t){if(!t.isTeacherOwner||!e.data)return vi(t);const n=e.data.classInfo||{},a=Ne();return`
      <div class="settings-detail-stack">
        <div class="settings-group-card">
          ${he({label:"Danh s\xE1ch l\u1EDBp \u0111ang d\u1EA1y",controlHtml:`<span class="settings-badge">${d(a.join(", ")||"Ch\u01B0a c\xF3 l\u1EDBp")}</span>`})}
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
    `}function vi(t){return`
      <div class="settings-detail-stack">
        ${t.isTeacherOwner&&e.data?`
        <div class="settings-group-label">Sao l\u01B0u d\u1EEF li\u1EC7u</div>
        <div class="settings-group-card">
          ${gi()}
        </div>
      `:""}

        <div class="settings-group-label">\u0110\u1ED3ng b\u1ED9 &amp; M\u1EB7c \u0111\u1ECBnh</div>
        <div class="settings-group-card">
          ${bi()}
          ${ha("",!0)}
        </div>
      </div>
    `}function qr(){return`
      <div class="settings-detail-stack">
        <div class="settings-group-label">M\u1EB9o s\u1EED d\u1EE5ng nhanh</div>
        <div class="settings-group-card">
          ${he({label:"\u0110\u1ED5i m\xE0u &amp; Ch\u1EBF \u0111\u1ED9 n\u1EC1n",desc:"Chuy\u1EC3n N\u1EC1n s\xE1ng / N\u1EC1n t\u1ED1i v\xE0 ch\u1ECDn gam m\xE0u Xanh \u0110\u1EA1i D\u01B0\u01A1ng, Ng\u1ECDc L\u1EE5c B\u1EA3o ho\u1EB7c H\u1ED3ng Ng\u1ECDc d\u1ECBu m\u1EAFt."})}
          ${he({label:"Luy\u1EC7n nghe &amp; Ph\xF2ng thi",desc:"T\xF9y ch\u1EC9nh gi\u1ECDng \u0111\u1ECDc Anh-M\u1EF9 / Anh-Anh, t\u1ED1c \u0111\u1ED9 ph\xE1t v\xE0 b\u1EADt t\u1EF1 chuy\u1EC3n c\xE2u khi l\xE0m tr\u1EAFc nghi\u1EC7m."})}
          ${he({label:"H\u1ED7 tr\u1EE3 t\xE0i kho\u1EA3n l\u1EDBp h\u1ECDc",desc:'Khi c\u1EA7n th\xEAm email v\xE0o l\u1EDBp, xin m\xE3 tham gia ho\u1EB7c \u0111\u1ED5i th\xF4ng tin h\u1ECDc sinh, h\xE3y nh\u1EAFn tr\u1EF1c ti\u1EBFp C\xF4 Mai Hu\u1EF3nh qua email <a href="mailto:huynhmai.edu@gmail.com" class="font-bold underline" style="color: var(--color-accent);">huynhmai.edu@gmail.com</a> \u0111\u1EC3 \u0111\u01B0\u1EE3c h\u1ED7 tr\u1EE3.'})}
        </div>

        <div class="settings-group-label">Kh\xF4i ph\u1EE5c nhanh</div>
        <div class="settings-group-card">
          ${ha("",!1)}
        </div>
      </div>
    `}function Rr(){return`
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
    `}function Vr(t){return[{id:"colorMode",section:"appearance",sectionLabel:pe.appearance,keywords:"che do nen sang toi dark light mode giao dien mau sac",visible:!0,render:a=>oi(a)},{id:"theme",section:"appearance",sectionLabel:pe.appearance,keywords:"gam mau chu dao theme cobalt emerald crimson xanh dai duong ngoc luc bao hong ngoc",visible:!0,render:a=>ci(a)},{id:"fontScale",section:"display",sectionLabel:pe.display,keywords:"co chu hien thi font scale zoom kich thuoc 100 106 112 lon nho",visible:!0,render:a=>li(a)},{id:"sidebarDefault",section:"display",sectionLabel:pe.display,keywords:"thanh menu trai sidebar thu gon mo rong bo cuc",visible:!!t.currentUser,render:a=>di(a)},{id:"workspaceBg",section:"appearance",sectionLabel:pe.appearance,keywords:"nen doi co anh mac dinh giao dien workspace trong lop hoc solid image",visible:!0,render:a=>pa(a.userSettings)},{id:"reducedMotion",section:"display",sectionLabel:pe.display,keywords:"giam hieu ung dong chuyen dong animation reduced motion",visible:!0,render:a=>ui(a)},{id:"ttsAccent",section:"audio",sectionLabel:pe.audio,keywords:"giong doc tieng anh anh my anh anh nghe thu dung phat am tts audio en-us en-gb",visible:!0,render:a=>mi(a)},{id:"ttsRate",section:"audio",sectionLabel:pe.audio,keywords:"toc do doc am thanh giong noi speed rate 0.6 0.8 1.0 1.3 1.6",visible:!0,render:a=>pi(a)},{id:"examAutoAdvance",section:"exam",sectionLabel:pe.exam,keywords:"tu chuyen cau khi chon dap an phong thi trac nghiem luyen de auto advance",visible:!!t.currentUser,render:a=>hi(a)},{id:"examConfirmSubmit",section:"exam",sectionLabel:pe.exam,keywords:"xac nhan neu con cau bo trong nop bai phong thi canh bao",visible:!!t.currentUser,render:a=>fi(a)},{id:"accountProfile",section:"account",sectionLabel:pe.account,keywords:"thong tin ca nhan anh dai dien avatar ho ten email ngay sinh gioi tinh tinh thanh pho so dien thoai facebook truong hoc gioi thieu ban than ho so mat khau password",visible:!!t.currentUser,render:()=>`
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
        `},{id:"backupJson",section:"data",sectionLabel:pe.data,keywords:"tep sao luu toan he thong xuat khoi phuc json backup restore du lieu",visible:!!(t.isTeacherOwner&&e.data),render:()=>gi()},{id:"syncNow",section:"data",sectionLabel:pe.data,keywords:"dong bo du lieu may chu sync ngay cap nhat server",visible:!0,render:()=>bi()},{id:"resetPrefs",section:"data",sectionLabel:pe.data,keywords:"khoi phuc cai dat mac dinh dat lai reset",visible:!0,render:()=>ha("",!0)},{id:"guideHelp",section:"guide",sectionLabel:pe.guide,keywords:"huong dan tro giup bao loi ho tro meo su dung",visible:!0,render:()=>`
          <button type="button" data-jump-section="guide" class="settings-search-jump">
            <span class="settings-option-text">
              <span class="settings-option-label">H\u01B0\u1EDBng d\u1EABn &amp; Tr\u1EE3 gi\xFAp</span>
              <span class="settings-option-desc">Xem m\u1EB9o d\xF9ng nhanh v\xE0 th\xF4ng tin li\xEAn h\u1EC7 h\u1ED7 tr\u1EE3 t\xE0i kho\u1EA3n.</span>
            </span>
            <span class="settings-row-chevron" aria-hidden="true">${k.chevronRight}</span>
          </button>
        `}].filter(a=>a.visible)}function Gr(t,n){const i=ri(n).split(/\s+/).filter(Boolean),r=Vr(t).filter(l=>{if(i.length===0)return!0;const m=ri(`${l.sectionLabel} ${l.keywords}`);return i.every(h=>m.includes(h))});if(r.length===0)return`
        <div class="settings-detail-stack">
          <div class="settings-group-card">
            <div class="settings-empty-state">
              <div class="text-sm font-bold text-ink-navy mb-1">Kh\xF4ng t\xECm th\u1EA5y c\xE0i \u0111\u1EB7t ph\xF9 h\u1EE3p</div>
              <p class="text-xs text-ink-muted">Th\u1EED t\u1EEB kh\xF3a kh\xE1c nh\u01B0: n\u1EC1n t\u1ED1i, m\xE0u s\u1EAFc, c\u1EE1 ch\u1EEF, gi\u1ECDng \u0111\u1ECDc, m\u1EADt kh\u1EA9u, \u0111\u1ED3ng b\u1ED9...</p>
            </div>
          </div>
        </div>
      `;const c=[],u=new Map;return r.forEach(l=>{if(!u.has(l.section)){const m={section:l.section,sectionLabel:l.sectionLabel,items:[]};u.set(l.section,m),c.push(m)}u.get(l.section).items.push(l)}),`
      <div class="settings-detail-stack">
        <div class="settings-group-label">T\xECm th\u1EA5y ${r.length} m\u1EE5c</div>
        ${c.map(l=>`
            <div class="settings-search-meta">${d(l.sectionLabel)}</div>
            <div class="settings-group-card">
              ${l.items.map(m=>m.render(t)).join("")}
            </div>
          `).join("")}
      </div>
    `}function Wr(t){const{isTeacherOwner:n,currentUser:a,accountName:i,accountSub:s,colorModeLabel:r,themeShortLabel:c,fontScaleLabel:u,accentLabel:l,userSettings:m,examSummary:h}=t,f=ua(a),y=f?.avatarUrl?`<img src="${d(f.avatarUrl)}" alt="" class="settings-menu-avatar" />`:k.userOutline,g=a?`${f?.name||i} \xB7 ${f?.email||s}`:"Ch\u1EBF \u0111\u1ED9 Kh\xE1ch \xB7 Ch\u01B0a \u0111\u0103ng nh\u1EADp",x=[];return a&&x.push({id:"account",title:"Th\xF4ng tin c\xE1 nh\xE2n",sub:g,subClass:"settings-row-sub-email",value:"",icon:y}),x.push({id:"appearance",title:"Giao di\u1EC7n & M\xE0u s\u1EAFc",sub:"",value:`${r} \xB7 ${c}`,icon:k.palette},{id:"display",title:"Hi\u1EC3n th\u1ECB & B\u1ED1 c\u1EE5c",sub:"",value:u,icon:k.sliders},{id:"audio",title:"\xC2m thanh & Gi\u1ECDng \u0111\u1ECDc",sub:"",value:`${l} \xB7 ${An(St(m.ttsRate))}`,icon:k.volume}),a&&x.push({id:"exam",title:"Ph\xF2ng thi Tr\u1EAFc nghi\u1EC7m",sub:"",value:h,icon:k.exam}),n&&e.data&&x.push({id:"classinfo",title:"L\u1EDBp h\u1ECDc & L\u1ECBch gi\u1EA3ng",sub:"",value:`${Ne().length} l\u1EDBp`,icon:k.users}),x.push({id:"data",title:"Sao l\u01B0u & \u0110\u1ED3ng b\u1ED9",sub:"",value:e.sessionToken?"K\u1EBFt n\u1ED1i":"Ngo\u1EA1i tuy\u1EBFn",icon:k.database},{id:"legal",title:"Ch\xEDnh s\xE1ch & \u0110i\u1EC1u kho\u1EA3n",sub:"",value:"",icon:k.lock},{id:"guide",title:"H\u01B0\u1EDBng d\u1EABn & Tr\u1EE3 gi\xFAp",sub:"",value:"",icon:k.helpCircle,accentLink:!0}),x}function fa(t){const n=!!(e.settingsSearch||"").trim();return Wr(t).map(a=>{const i=!n&&e.settingsSection===a.id;return`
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
        `}).join("")}function zr(t){const n=e.settingsSearch||"",a=!!n.trim(),i=t.currentUser?`<button type="button" id="btn-settings-logout" class="settings-logout-card">${k.logout}<span>\u0110\u0103ng xu\u1EA5t</span></button>`:`<button type="button" id="btn-settings-goto-login" class="settings-logout-card settings-login-card">${k.login}<span>\u0110\u0103ng nh\u1EADp t\xE0i kho\u1EA3n</span></button>`;return`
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
          ${fa(t)}
        </div>
        ${i}
      </aside>
    `}function ga(t){const n=(e.settingsSearch||"").trim(),a=n.length>0,i=It(e.settingsSection,t.isTeacherOwner)||"appearance",s=a?"K\u1EBFt qu\u1EA3 t\xECm ki\u1EBFm":pe[i]||"C\xE0i \u0111\u1EB7t";let r="";return a?r=Gr(t,n):i==="account"?r=Fr(t):i==="display"?r=jr(t):i==="audio"?r=Pr(t):i==="exam"?r=Hr(t):i==="classinfo"?r=Or(t):i==="data"?r=vi(t):i==="legal"?r=Rr():i==="guide"?r=qr():r=_r(t),`
      <div class="settings-subpage-bar">
        <button type="button" id="btn-settings-back" class="settings-back-btn" aria-label="Quay l\u1EA1i danh s\xE1ch c\xE0i \u0111\u1EB7t">
          ${k.backArrow}
        </button>
        <h4 class="settings-subpage-title">${d(s)}</h4>
      </div>
      ${r}
    `}function ba(){const t=document.getElementById("settings-shell"),n=document.getElementById("settings-detail-pane");if(!t||!n)return;const a=ma(),i=!!(e.settingsSearch||"").trim();t.classList.toggle("is-searching",i);const s=document.getElementById("btn-settings-search-clear");s&&s.classList.toggle("hidden",!i);const r=document.getElementById("settings-menu-card");r&&(r.innerHTML=fa(a),va()),n.innerHTML=ga(a),ya(a)}function ce(){const t=document.getElementById("settings-shell"),n=document.getElementById("settings-detail-pane");if(!t||!n){Xe(null,{preserveUi:!0});return}const a=ma(),i=It(e.settingsSection,a.isTeacherOwner)||"appearance";e.settingsSection=i;const s=!!(e.settingsSearch||"").trim(),r=e.settingsMobileView==="detail";t.classList.toggle("is-mobile-list",!r),t.classList.toggle("is-mobile-detail",r),t.classList.toggle("is-searching",s);const c=document.getElementById("btn-settings-search-clear");c&&c.classList.toggle("hidden",!s);const u=document.getElementById("settings-menu-card");u&&(u.innerHTML=fa(a),va()),n.innerHTML=ga(a),n.scrollTop=0,ya(a)}function Kr(){const t=document.getElementById("settings-search-input");t&&(t.addEventListener("input",()=>{e.settingsSearch=t.value||"",ba()}),t.addEventListener("keydown",s=>{s.key==="Escape"&&e.settingsSearch&&(s.stopPropagation(),e.settingsSearch="",t.value="",ba())}));const n=document.getElementById("btn-settings-search-clear");n&&n.addEventListener("click",()=>{e.settingsSearch="",t&&(t.value="",t.focus()),ba()});const a=document.getElementById("btn-settings-goto-login");a&&a.addEventListener("click",()=>{ie(),Ga()});const i=document.getElementById("btn-settings-logout");i&&i.addEventListener("click",()=>{Te({title:"\u0110\u0103ng xu\u1EA5t kh\u1ECFi t\xE0i kho\u1EA3n?",message:"Em c\xF3 ch\u1EAFc mu\u1ED1n \u0111\u0103ng xu\u1EA5t kh\u1ECFi phi\xEAn h\u1ECDc hi\u1EC7n t\u1EA1i kh\xF4ng?",confirmLabel:"\u0110\u0103ng xu\u1EA5t",danger:!0,onConfirm:async()=>{ie(),await es()},onCancel:()=>Xe(e.settingsSection||"account")})})}function va(){document.querySelectorAll("#settings-menu-card [data-settings-section]").forEach(t=>{t.addEventListener("click",()=>{const n=t.getAttribute("data-settings-section"),a=It(n,Ze());if(a){if(e.settingsSearch){e.settingsSearch="";const i=document.getElementById("settings-search-input");i&&(i.value="")}e.settingsSection=a,e.settingsMobileView="detail",ce()}})})}function Jr(t,{onConfirm:n,onError:a}={}){const i=new FileReader;i.onerror=()=>{typeof a=="function"&&a("Kh\xF4ng th\u1EC3 \u0111\u1ECDc t\u1EC7p \u1EA3nh t\u1EEB thi\u1EBFt b\u1ECB.")},i.onload=()=>{const s=String(i.result||"");if(!s.startsWith("data:image/")){typeof a=="function"&&a("Ch\u1EC9 h\u1ED7 tr\u1EE3 \u1EA3nh \u0111\u1ECBnh d\u1EA1ng JPG, PNG ho\u1EB7c WEBP.");return}const r=document.getElementById("avatar-crop-overlay");r&&r.remove();const c=document.createElement("div");c.id="avatar-crop-overlay",c.className="avatar-crop-overlay",c.setAttribute("role","dialog"),c.setAttribute("aria-modal","true"),c.setAttribute("aria-label","C\u1EADp nh\u1EADt \u1EA3nh \u0111\u1EA1i di\u1EC7n"),c.innerHTML=`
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
            <img id="avatar-crop-img" src="${s}" alt="Xem tr\u01B0\u1EDBc \u1EA3nh \u0111\u1EA1i di\u1EC7n" class="avatar-crop-img" draggable="false" />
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
      `,document.body.appendChild(c);const u=document.getElementById("avatar-crop-stage"),l=document.getElementById("avatar-crop-img"),m=document.getElementById("avatar-crop-zoom"),h=document.getElementById("btn-avatar-crop-confirm"),f=document.getElementById("btn-avatar-crop-top-ok"),y=document.getElementById("btn-avatar-crop-cancel"),g=document.getElementById("btn-avatar-crop-cancel-bottom"),x=document.getElementById("btn-avatar-zoom-out"),E=document.getElementById("btn-avatar-zoom-in");let D=1,U=0,L=0,T=!1,A=0,b=0,w=0,M=0;const $=()=>{const G=u&&u.clientWidth||300,q=l?.naturalWidth||1,j=l?.naturalHeight||1,F=Math.max(G/q,G/j)*D,P=q*F,R=j*F,z=Math.max(0,(P-G)/2),ne=Math.max(0,(R-G)/2);return{s:G,w:q,h:j,scale:F,dispW:P,dispH:R,maxOffX:z,maxOffY:ne}},B=()=>{if(!l)return;const{dispW:G,dispH:q,maxOffX:j,maxOffY:H}=$();U=Math.max(-j,Math.min(j,U)),L=Math.max(-H,Math.min(H,L)),l.style.width=`${G}px`,l.style.height=`${q}px`,l.style.transform=`translate(calc(-50% + ${U}px), calc(-50% + ${L}px))`};if(l.complete&&l.naturalWidth>0?B():l.onload=B,m&&m.addEventListener("input",()=>{D=Math.max(1,Math.min(3,parseFloat(m.value)||1)),B()}),x&&m&&x.addEventListener("click",()=>{D=Math.max(1,Number((D-.2).toFixed(2))),m.value=String(D),B()}),E&&m&&E.addEventListener("click",()=>{D=Math.min(3,Number((D+.2).toFixed(2))),m.value=String(D),B()}),u){u.addEventListener("pointerdown",q=>{T=!0,A=q.clientX,b=q.clientY,w=U,M=L;try{u.setPointerCapture(q.pointerId)}catch{}}),u.addEventListener("pointermove",q=>{T&&(U=w+(q.clientX-A),L=M+(q.clientY-b),B())});const G=()=>{T=!1};u.addEventListener("pointerup",G),u.addEventListener("pointercancel",G)}const O=()=>c.remove();y&&y.addEventListener("click",O),g&&g.addEventListener("click",O);const V=async()=>{if(!l||!l.naturalWidth)return;const{s:G,scale:q,dispW:j,dispH:H}=$(),F=(j-G)/2-U,P=(H-G)/2-L,R=Math.max(0,F/q),z=Math.max(0,P/q),ne=Math.min(l.naturalWidth-R,G/q),Q=Math.min(l.naturalHeight-z,G/q),se=document.createElement("canvas");se.width=512,se.height=512,se.getContext("2d").drawImage(l,R,z,ne,Q,0,0,512,512);const le=se.toDataURL("image/png");h&&(h.disabled=!0,h.textContent="\u0110ang t\u1EA3i \u1EA3nh..."),f&&(f.disabled=!0);try{typeof n=="function"&&await n(le,"avatar.png"),O()}catch(de){h&&(h.disabled=!1,h.textContent="L\u01B0u \u1EA3nh \u0111\u1EA1i di\u1EC7n"),f&&(f.disabled=!1),typeof a=="function"&&a(de?.message||"Kh\xF4ng th\u1EC3 t\u1EA3i \u1EA3nh \u0111\u1EA1i di\u1EC7n l\xEAn.")}};h&&h.addEventListener("click",V),f&&f.addEventListener("click",V)},i.readAsDataURL(t)}function ya(t){const{isTeacherOwner:n}=t,a=document.getElementById("settings-detail-pane");if(!a)return;const i=document.getElementById("btn-settings-back");i&&i.addEventListener("click",()=>{if((e.settingsSearch||"").trim()){e.settingsSearch="";const b=document.getElementById("settings-search-input");b&&(b.value="")}e.settingsMobileView="list",ce()}),a.querySelectorAll("[data-jump-section]").forEach(b=>{b.addEventListener("click",()=>{const w=It(b.getAttribute("data-jump-section"),Ze());if(!w)return;e.settingsSearch="";const M=document.getElementById("settings-search-input");M&&(M.value=""),e.settingsSection=w,e.settingsMobileView="detail",ce()})}),a.querySelectorAll("[data-settings-goto-login]").forEach(b=>{b.addEventListener("click",()=>{ie(),Ga()})}),a.querySelectorAll("[data-choose-theme]").forEach(b=>{b.addEventListener("click",()=>{const w=b.getAttribute("data-choose-theme");w&&si(w,{reopenModal:!0})})}),a.querySelectorAll("[data-save-class-default]").forEach(b=>{b.addEventListener("click",async()=>{if(!n||!e.data)return;const w=b.getAttribute("data-save-class-default");if(!be(w))return;if(b.disabled=!0,e.data.classInfo=e.data.classInfo||{},e.data.classInfo.defaultTheme=w,await Ee()){const $=rt.find(B=>B.id===w);_(`\u0110\xE3 \u0111\u1EB7t "${$?$.name:w}" l\xE0m gam m\xE0u m\u1EB7c \u0111\u1ECBnh cho c\u1EA3 l\u1EDBp.`,"success"),ce()}else b.disabled=!1})}),a.querySelectorAll("[data-set-color-mode]").forEach(b=>{b.addEventListener("click",()=>{const w=b.getAttribute("data-set-color-mode")==="dark"?"dark":"light";Se({colorMode:w}),C(),_(w==="dark"?"\u0110\xE3 b\u1EADt giao di\u1EC7n N\u1EC1n t\u1ED1i d\u1ECBu m\u1EAFt.":"\u0110\xE3 chuy\u1EC3n v\u1EC1 giao di\u1EC7n N\u1EC1n s\xE1ng.","success"),ce()})}),a.querySelectorAll("[data-set-font-scale]").forEach(b=>{b.addEventListener("click",()=>{const w=b.getAttribute("data-set-font-scale");Se({fontScale:w}),_("\u0110\xE3 c\u1EADp nh\u1EADt c\u1EE1 ch\u1EEF hi\u1EC3n th\u1ECB.","success"),ce()})}),a.querySelectorAll("[data-set-sidebar-default]").forEach(b=>{b.addEventListener("click",()=>{const w=b.getAttribute("data-set-sidebar-default")==="1";Se({sidebarDefaultExpanded:w}),e.sidebarExpanded=w,C(),_(w?"\u0110\xE3 chuy\u1EC3n thanh \u0111i\u1EC1u h\u01B0\u1EDBng sang ch\u1EBF \u0111\u1ED9 M\u1EDF r\u1ED9ng.":"\u0110\xE3 thu g\u1ECDn thanh \u0111i\u1EC1u h\u01B0\u1EDBng.","info"),ce()})});const s=document.getElementById("toggle-workspace-bg");s&&s.addEventListener("click",()=>{const b=re().workspaceBgEnabled===!1;Se({workspaceBgEnabled:b}),_(b?"\u0110\xE3 b\u1EADt n\u1EC1n \u1EA3nh trong l\u1EDBp h\u1ECDc":"\u0110\xE3 t\u1EAFt n\u1EC1n \u1EA3nh \u2014 d\xF9ng n\u1EC1n m\xE0u tr\u01A1n m\u1EB7c \u0111\u1ECBnh","info"),ce()});const r=document.getElementById("toggle-reduced-motion");r&&r.addEventListener("click",()=>{const b=!re().reducedMotion;Se({reducedMotion:b}),_(b?"\u0110\xE3 b\u1EADt ch\u1EBF \u0111\u1ED9 gi\u1EA3m chuy\u1EC3n \u0111\u1ED9ng.":"\u0110\xE3 b\u1EADt l\u1EA1i \u0111\u1EA7y \u0111\u1EE7 hi\u1EC7u \u1EE9ng chuy\u1EC3n \u0111\u1ED9ng.","info"),ce()}),a.querySelectorAll("[data-set-tts-accent]").forEach(b=>{b.addEventListener("click",()=>{const w=b.getAttribute("data-set-tts-accent")==="en-GB"?"en-GB":"en-US",M=!!(I.speechSynthesis?.speaking||e.speechState.playing);Se({ttsAccent:w}),_(`\u0110\xE3 ch\u1ECDn gi\u1ECDng \u0111\u1ECDc ${w==="en-GB"?"Anh - Anh":"Anh - M\u1EF9"}.`,"success"),ce(),M&&Tt(e.speechState.lastText||"Welcome to Ms. Mai Huynh English class. Listen carefully and choose the best answer.")})}),a.querySelectorAll("[data-set-tts-rate]").forEach(b=>{b.addEventListener("click",()=>{const w=St(b.getAttribute("data-set-tts-rate")),M=!!(I.speechSynthesis?.speaking||e.speechState.playing);Se({ttsRate:w}),Zr(w),_(`\u0110\xE3 ch\u1EC9nh t\u1ED1c \u0111\u1ED9 \u0111\u1ECDc ${An(w)}.`,"success"),ce(),M&&Tt(e.speechState.lastText||"Welcome to Ms. Mai Huynh English class. Listen carefully and choose the best answer.",w)})});const c=document.getElementById("btn-test-tts");c&&c.addEventListener("click",()=>{Tt("Welcome to Ms. Mai Huynh English class. Listen carefully and choose the best answer.")});const u=document.getElementById("btn-stop-test-tts");u&&u.addEventListener("click",dt);const l=document.getElementById("toggle-exam-auto-advance");l&&l.addEventListener("click",()=>{const b=!re().examAutoAdvance;Se({examAutoAdvance:b}),_(b?"\u0110\xE3 b\u1EADt t\u1EF1 \u0111\u1ED9ng cu\u1ED9n c\xE2u ti\u1EBFp theo.":"\u0110\xE3 t\u1EAFt t\u1EF1 \u0111\u1ED9ng cu\u1ED9n c\xE2u.","info"),ce()});const m=document.getElementById("toggle-exam-confirm-submit");m&&m.addEventListener("click",()=>{const b=!re().examConfirmSubmit;Se({examConfirmSubmit:b}),_(b?"\u0110\xE3 b\u1EADt c\u1EA3nh b\xE1o c\xE2u b\u1ECF tr\u1ED1ng khi n\u1ED9p b\xE0i.":"\u0110\xE3 t\u1EAFt c\u1EA3nh b\xE1o c\xE2u b\u1ECF tr\u1ED1ng.","info"),ce()});const h=b=>{if(!b||!e.currentUser)return;const w=["name","avatarUrl","email","dob","gender","province","phone","facebook","school","bio"];w.forEach(B=>{Object.prototype.hasOwnProperty.call(b,B)&&(e.currentUser[B]=b[B])});const M=String(e.currentUser.code||"").trim().toUpperCase();let $=null;e.currentUser.role==="teacher"&&e.data?((!e.data.teacherAccount||typeof e.data.teacherAccount!="object")&&(e.data.teacherAccount={}),$=e.data.teacherAccount):Array.isArray(e.data?.students)&&($=e.data.students.find(B=>String(B.code||"").trim().toUpperCase()===M)||null),$&&w.forEach(B=>{Object.prototype.hasOwnProperty.call(b,B)&&($[B]=b[B])})},f=(b,w)=>{const M=document.getElementById("acc-form-feedback");M&&(M.textContent=b,M.className=`text-xs font-semibold px-3 py-2.5 rounded-xl border ${w?"bg-rose-50 text-rose-700 border-rose-200":"bg-emerald-50 text-emerald-700 border-emerald-200"}`)},y=document.getElementById("btn-acc-dob-picker"),g=document.getElementById("acc-dob");y&&g&&y.addEventListener("click",()=>{if(typeof g.showPicker=="function")try{g.showPicker();return}catch{}g.focus()});const x=document.getElementById("btn-change-avatar"),E=document.getElementById("acc-avatar-input");x&&E&&(x.addEventListener("click",()=>{E.click()}),E.addEventListener("change",()=>{const b=E.files?.[0];if(!b)return;const w=new Set(["image/jpeg","image/png","image/webp"]),M=ve(b.name);if(!new Set([".jpg",".jpeg",".png",".webp"]).has(M)&&!w.has(b.type)){f("Ch\u1EC9 h\u1ED7 tr\u1EE3 \u1EA3nh \u0111\u1ECBnh d\u1EA1ng JPG, PNG ho\u1EB7c WEBP.",!0),E.value="";return}if(b.size>5*1024*1024){f("\u1EA2nh \u0111\u1EA1i di\u1EC7n v\u01B0\u1EE3t qu\xE1 gi\u1EDBi h\u1EA1n t\u1ED1i \u0111a 5MB.",!0),E.value="";return}Jr(b,{onError:B=>{f(B,!0),E.value=""},onConfirm:async(B,O)=>{const V=x.querySelector("span"),G=V?V.textContent:"\u0110\u1ED5i \u1EA3nh \u0111\u1EA1i di\u1EC7n";x.disabled=!0,V&&(V.textContent="\u0110ang t\u1EA3i \u1EA3nh...");try{const q=await fetch("/api/account/avatar",{method:"POST",headers:Ce({"Content-Type":"application/json"}),body:JSON.stringify({filename:O||"avatar.png",dataUrl:B})}),j=await q.json();if(!q.ok||!j.ok)throw new Error(j.error||"Kh\xF4ng th\u1EC3 t\u1EA3i \u1EA3nh \u0111\u1EA1i di\u1EC7n l\xEAn.");const H=j.user||{avatarUrl:j.url};h(H);const F=document.getElementById("acc-avatar-preview");F&&(H.avatarUrl||j.url)&&(F.innerHTML=`<img src="${d(H.avatarUrl||j.url)}" alt="\u1EA2nh \u0111\u1EA1i di\u1EC7n" class="profile-avatar-img" />`),K(),C(),_("\u0110\xE3 c\u1EADp nh\u1EADt \u1EA3nh \u0111\u1EA1i di\u1EC7n!","success"),ce()}finally{x.disabled=!1,V&&(V.textContent=G),E.value=""}}})}));const D=document.getElementById("settings-account-form");D&&D.addEventListener("submit",async b=>{b.preventDefault();const w=document.getElementById("acc-display-name"),M=document.getElementById("acc-email"),$=document.getElementById("acc-dob"),B=document.getElementById("acc-province"),O=document.getElementById("acc-phone"),V=document.getElementById("acc-facebook"),G=document.getElementById("acc-school"),q=document.getElementById("acc-bio"),j=D.querySelector('input[name="acc-gender"]:checked'),H=document.getElementById("acc-current-password"),F=document.getElementById("acc-new-password"),P=document.getElementById("acc-confirm-password"),R=document.getElementById("btn-save-account"),z=(w?.value||"").trim(),ne=(M?.value||"").trim(),Q=($?.value||"").trim(),se=j?j.value:"",te=(B?.value||"").trim(),le=(O?.value||"").trim(),de=(V?.value||"").trim(),at=(G?.value||"").trim(),gt=(q?.value||"").trim(),bt=(H?.value||"").trim(),Ge=(F?.value||"").trim(),We=(P?.value||"").trim();if(!z){f("Vui l\xF2ng nh\u1EADp h\u1ECD v\xE0 t\xEAn hi\u1EC3n th\u1ECB.",!0),w?.focus();return}if(ne&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(ne)){f("\u0110\u1ECBa ch\u1EC9 email ch\u01B0a \u0111\xFAng \u0111\u1ECBnh d\u1EA1ng.",!0),M?.focus();return}if(le&&!/^[0-9+\-.\s()]{6,25}$/.test(le)){f("S\u1ED1 \u0111i\u1EC7n tho\u1EA1i ch\u01B0a h\u1EE3p l\u1EC7 (6\u201325 k\xFD t\u1EF1 s\u1ED1).",!0),O?.focus();return}if(Ge){if(Ge.length<4){f("M\u1EADt kh\u1EA9u m\u1EDBi c\u1EA7n c\xF3 \xEDt nh\u1EA5t 4 k\xFD t\u1EF1.",!0),F?.focus();return}if(Ge!==We){f("X\xE1c nh\u1EADn m\u1EADt kh\u1EA9u m\u1EDBi ch\u01B0a kh\u1EDBp.",!0),P?.focus();return}if(!bt){f("Vui l\xF2ng nh\u1EADp m\u1EADt kh\u1EA9u hi\u1EC7n t\u1EA1i \u0111\u1EC3 x\xE1c th\u1EF1c \u0111\u1ED5i m\u1EADt kh\u1EA9u.",!0),H?.focus();return}}R&&(R.disabled=!0,R.textContent="\u0110ang l\u01B0u...");try{const ze=await fetch("/api/account/update",{method:"POST",headers:Ce({"Content-Type":"application/json"}),body:JSON.stringify({name:z,email:ne,dob:Q,gender:se,province:te,phone:le,facebook:de,school:at,bio:gt,currentPassword:bt,newPassword:Ge})}),it=await ze.json();if(!ze.ok||!it.ok){f(it.error||"Kh\xF4ng th\u1EC3 c\u1EADp nh\u1EADt th\xF4ng tin c\xE1 nh\xE2n.",!0),R&&(R.disabled=!1,R.textContent="L\u01B0u thay \u0111\u1ED5i");return}h(it.user||{name:z,email:ne,dob:Q,gender:se,province:te,phone:le,facebook:de,school:at,bio:gt}),K(),C(),_("\u0110\xE3 l\u01B0u th\xF4ng tin c\xE1 nh\xE2n th\xE0nh c\xF4ng!","success"),ce()}catch{f("M\u1EA5t k\u1EBFt n\u1ED1i m\xE1y ch\u1EE7 khi c\u1EADp nh\u1EADt th\xF4ng tin c\xE1 nh\xE2n.",!0),R&&(R.disabled=!1,R.textContent="L\u01B0u thay \u0111\u1ED5i")}});const U=document.getElementById("settings-class-info-form");U&&U.addEventListener("submit",async b=>{if(b.preventDefault(),!n||!e.data)return;const w=(document.getElementById("sys-class-name")?.value||"").trim(),M=(document.getElementById("sys-class-schedule")?.value||"").trim();if(!w){_("Vui l\xF2ng nh\u1EADp t\xEAn l\u1EDBp h\u1ECDc.","warning");return}e.data.classInfo=e.data.classInfo||{},e.data.classInfo.className=w,e.data.classInfo.schedule=M,await Ee()&&(C(),_("\u0110\xE3 l\u01B0u th\xF4ng tin l\u1EDBp h\u1ECDc & l\u1ECBch gi\u1EA3ng d\u1EA1y.","success"),ce())});const L=document.getElementById("btn-settings-export-json");L&&L.addEventListener("click",()=>{if(!e.data)return;const b=new Date().toISOString().slice(0,10),w=new Blob([JSON.stringify(e.data,null,2)],{type:"application/json;charset=utf-8"}),M=URL.createObjectURL(w),$=document.createElement("a");$.href=M,$.download=`ms-mai-backup-${b}.json`,document.body.appendChild($),$.click(),$.remove(),URL.revokeObjectURL(M),_(`\u0110\xE3 xu\u1EA5t file sao l\u01B0u ms-mai-backup-${b}.json`,"success")});const T=document.getElementById("input-settings-import-json");T&&T.addEventListener("change",b=>{const w=b.target.files?.[0];if(!w||!n)return;const M=new FileReader;M.onload=async()=>{try{const $=JSON.parse(String(M.result||"{}"));if(!$||typeof $!="object"||!Array.isArray($.exams)||!Array.isArray($.students)){_("File sao l\u01B0u kh\xF4ng \u0111\xFAng \u0111\u1ECBnh d\u1EA1ng d\u1EEF li\u1EC7u Ms. Mai Huynh.","error");return}const B=!!document.getElementById("settings-shell");Te({title:"X\xE1c nh\u1EADn kh\xF4i ph\u1EE5c d\u1EEF li\u1EC7u",message:"Kh\xF4i ph\u1EE5c d\u1EEF li\u1EC7u t\u1EEB file n\xE0y s\u1EBD ghi \u0111\xE8 danh s\xE1ch hi\u1EC7n t\u1EA1i tr\xEAn m\xE1y ch\u1EE7. Ti\u1EBFp t\u1EE5c?",confirmLabel:"Kh\xF4i ph\u1EE5c d\u1EEF li\u1EC7u",cancelLabel:"H\u1EE7y",danger:!0,onConfirm:async()=>{e.data=$,await Ee()&&(Wt(),C(),_("\u0110\xE3 kh\xF4i ph\u1EE5c to\xE0n b\u1ED9 d\u1EEF li\u1EC7u l\u1EDBp h\u1ECDc th\xE0nh c\xF4ng!","success"),B&&ce())},onCancel:()=>{B&&ce()}}),b.target.value=""}catch{_("Kh\xF4ng th\u1EC3 \u0111\u1ECDc file JSON sao l\u01B0u.","error")}},M.readAsText(w,"utf-8")});const A=document.getElementById("btn-settings-sync-now");A&&A.addEventListener("click",async()=>{if(!e.sessionToken){_("Vui l\xF2ng \u0111\u0103ng nh\u1EADp \u0111\u1EC3 \u0111\u1ED3ng b\u1ED9 d\u1EEF li\u1EC7u.","warning");return}if(A.disabled=!0,A.textContent="\u0110ang \u0111\u1ED3ng b\u1ED9...",await Kt())Wt(),C(),_("\u0110\xE3 \u0111\u1ED3ng b\u1ED9 d\u1EEF li\u1EC7u m\u1EDBi nh\u1EA5t t\u1EEB m\xE1y ch\u1EE7!","success"),ce();else{if(!e.sessionToken){C(),_("Phi\xEAn \u0111\u0103ng nh\u1EADp \u0111\xE3 h\u1EBFt h\u1EA1n. Vui l\xF2ng \u0111\u0103ng nh\u1EADp l\u1EA1i.","warning");return}A.disabled=!1,A.textContent="\u0110\u1ED3ng b\u1ED9 ngay",_("Kh\xF4ng th\u1EC3 \u0111\u1ED3ng b\u1ED9 d\u1EEF li\u1EC7u l\xFAc n\xE0y.","warning")}}),a.querySelectorAll("#btn-settings-reset-prefs, [data-reset-prefs]").forEach(b=>{b.addEventListener("click",()=>{const w=e.settingsSection||"guide";Te({title:"\u0110\u1EB7t l\u1EA1i c\xE0i \u0111\u1EB7t m\u1EB7c \u0111\u1ECBnh?",message:"To\xE0n b\u1ED9 t\xF9y ch\u1EC9nh giao di\u1EC7n, c\u1EE1 ch\u1EEF, thanh menu v\xE0 gi\u1ECDng \u0111\u1ECDc tr\xEAn thi\u1EBFt b\u1ECB n\xE0y s\u1EBD \u0111\u01B0\u1EE3c kh\xF4i ph\u1EE5c v\u1EC1 m\u1EB7c \u0111\u1ECBnh.",confirmLabel:"\u0110\u1EB7t l\u1EA1i m\u1EB7c \u0111\u1ECBnh",danger:!0,onConfirm:()=>{Se({...Ue}),e.sidebarExpanded=Ue.sidebarDefaultExpanded,e.heroBgMode="bus",e.loginBgMode="bus";const M=Vt(),$=e.currentUser?.code?String(e.currentUser.code).toUpperCase():"";$&&M.byUser[$]&&delete M.byUser[$];const B=!n&&be(e.data?.classInfo?.defaultTheme)?e.data.classInfo.defaultTheme:"cobalt";n?(M.userChosen=!1,Nn(M),lt("crimson")):(M.activeFallback=B,M.userChosen=!1,Nn(M),lt(B)),C(),Xe(w),_("\u0110\xE3 kh\xF4i ph\u1EE5c to\xE0n b\u1ED9 c\xE0i \u0111\u1EB7t c\xE1 nh\xE2n v\u1EC1 m\u1EB7c \u0111\u1ECBnh.","success")},onCancel:()=>Xe(w)})})})}function Xe(t=null,n={}){const a=Ze(),i=!!(n&&n.preserveUi),s=!t||t==="menu"||t==="1";if(s)It(e.settingsSection,a)||(e.settingsSection="appearance");else{const l=It(t,a);l&&(e.settingsSection=l)}if(i&&document.getElementById("settings-shell")){ce();return}i||(n&&(n.mobileView==="list"||n.mobileView==="detail")?e.settingsMobileView=n.mobileView:e.settingsMobileView=s?"list":"detail",n&&n.preserveSearch||(e.settingsSearch=""));const r=ma(),c=!!(e.settingsSearch||"").trim(),u=e.settingsMobileView==="detail"?"is-mobile-detail":"is-mobile-list";$e("C\xE0i \u0111\u1EB7t",`
        <div id="settings-shell" class="settings-modal-shell ${u} ${c?"is-searching":""}">
          ${zr(r)}
          <section id="settings-detail-pane" class="settings-detail-pane" aria-label="Chi ti\u1EBFt c\xE0i \u0111\u1EB7t">
            ${ga(r)}
          </section>
        </div>
      `,"max-w-4xl",{panelClass:"settings-modal-panel",bodyClass:"settings-modal-body"}),Kr(),va(),ya(r)}function Zr(t=null){if(typeof document>"u")return;const n=t!==null?Number(t):re().ttsRate,a=Number.isFinite(n)?Math.min(2,Math.max(.5,n)):1;document.querySelectorAll("audio").forEach(i=>{try{i.defaultPlaybackRate=a,i.playbackRate=a}catch{}})}const Xr=/\b(albert|bad news|bahh|bells|boing|bubbles|cellos|deranged|fred|good news|hysterical|jester|organ|princess|ralph|superstar|trinoids|whisper|wobble|zarvox|eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley)\b/i;function Qe(t){return String(t||"").replace(/_/g,"-").toLowerCase()}function Qr(t,n){if(!Array.isArray(t)||t.length===0)return null;const a=Qe(n||"en-US"),i=t.filter(r=>r&&!Xr.test(String(r.name||""))),s=i.length>0?i:t;return s.find(r=>r.localService&&Qe(r.lang)===a)||s.find(r=>Qe(r.lang)===a)||s.find(r=>r.localService&&Qe(r.lang).startsWith(a))||s.find(r=>r.localService&&Qe(r.lang).startsWith("en"))||s.find(r=>Qe(r.lang).startsWith(a))||s.find(r=>{const c=Qe(r.lang);return c.startsWith("en-gb")||c.startsWith("en-us")})||s.find(r=>Qe(r.lang).startsWith("en"))||null}function dt(){$t&&(clearTimeout($t),$t=null),qt=null;const t=I.speechSynthesis;if(t)try{(t.speaking||t.pending)&&t.cancel()}catch{}e.speechState.playing=!1}function Tt(t,n=null){const a=I.speechSynthesis;if(!a){_("Tr\xECnh duy\u1EC7t kh\xF4ng h\u1ED7 tr\u1EE3 \u0111\u1ECDc gi\u1ECDng n\xF3i.","warning");return}const i=String(t||"").trim();if(!i)return;const s=re(),r=s.ttsAccent==="en-GB"?"en-GB":"en-US",c=typeof n=="number"&&Number.isFinite(n)?n:St(s.ttsRate),u=Math.min(2,Math.max(.5,c));e.speechState.lastText=i,$t&&(clearTimeout($t),$t=null),qt=null;try{(a.speaking||a.pending)&&a.cancel(),a.paused&&a.resume()}catch{}const l=I.SpeechSynthesisUtterance||SpeechSynthesisUtterance,m=new l(i),h=a.getVoices?a.getVoices():[],f=Qr(h,r);f&&(m.voice=f),m.lang=r,m.rate=u,m.pitch=1,qt=m;const y=()=>{qt===m&&(qt=null,e.speechState.playing=!1)};m.onend=y,m.onerror=y,e.speechState.playing=!0,a.speak(m);try{a.paused&&a.resume()}catch{}_(`\u0110ang ph\xE1t gi\u1ECDng \u0111\u1ECDc ${r==="en-GB"?"Anh - Anh":"Anh - M\u1EF9"} (${An(u)})...`,"info")}function ut(){Mn&&(clearInterval(Mn),Mn=null)}function mt(){if(typeof Ln=="function"){try{Ln()}catch{}Ln=null}}function Yr(t){return t?{examId:t.examId,answers:t.answers||{},flagged:t.flagged||{},currentQ:t.currentQ||0,remainingSec:t.remainingSec,unlimitedTime:!!t.unlimitedTime,questionOrder:Array.isArray(t.questionOrder)?t.questionOrder:null,optionOrders:t.optionOrders&&typeof t.optionOrders=="object"?t.optionOrders:null,examPassword:t.examPassword||"",proctorWarnings:Number(t.proctorWarnings||0),startedAtMs:Number(t.startedAtMs||0)||null,result:t.result||null}:null}function K(){if(!e.sessionToken||!e.currentUser){yi();return}try{sessionStorage.setItem(xn,JSON.stringify({sessionToken:e.sessionToken,currentUser:e.currentUser,screen:e.screen,studentTab:e.studentTab,teacherTab:e.teacherTab,courseSubTab:e.courseSubTab,courseEditingId:e.courseEditingId,courseStudioTab:e.courseStudioTab,courseStudioView:e.courseStudioView,courseStudioReturnView:e.courseStudioReturnView,courseStudioTopicIdx:e.courseStudioTopicIdx,courseJourneyCourseId:e.courseJourneyCourseId,courseJourneyTab:e.courseJourneyTab,courseJourneyPreviewMode:e.courseJourneyPreviewMode,previewingAsStudent:e.previewingAsStudent,previewStudentCode:e.previewStudentCode,activeExam:Yr(e.activeExam)}))}catch{}}function yi(){try{sessionStorage.removeItem(xn)}catch{}}function xa(){e.countdownTimerId&&(clearInterval(e.countdownTimerId),e.countdownTimerId=null)}function zt(){xa(),ut(),mt(),e.activeExam?.timerId&&clearInterval(e.activeExam.timerId);try{document.fullscreenElement&&typeof document.exitFullscreen=="function"&&Promise.resolve(document.exitFullscreen()).catch(()=>{})}catch{}ie(),dt(),Fe(),me=null,ae=null,ct=null,_e=null,Ct=!1,fe=!1,Et=!1,Rt=!1,Bn=!1,ni=null,je=null,Pe=null,e.sessionToken="",e.currentUser=null,e.data=null,e.previewingAsStudent=!1,e.previewStudentCode="",e.showPassword=!1,e.loginSubmitting=!1,e.activeExam=null,e.examLobbyId=null,e.examLobbyView="info",e.examShowQMap=!1,e.examFilter="all",e.materialFilter="T\u1EA5t c\u1EA3",e.materialSearch="",e.teacherMaterialSearch="",e.materialUploadMode="",e.materialUploadStep=1,e.materialHtmlCode="",e.teacherSelectedClass="",e.studentsSubTab="roster",e.teacherRosterFolderOpen=!1,e.teacherRosterPage=1,e.teacherCodesPage=1,e.teacherGradeExamFilter="all",e.teacherExamSubTab="word",e.parsedPreview=null,e.examStudio=I.MS_MAI_EXAM_STUDIO?I.MS_MAI_EXAM_STUDIO.createInitialState():null,e.accountsStudio=I.MS_MAI_ACCOUNTS_STUDIO?I.MS_MAI_ACCOUNTS_STUDIO.createInitialState():null,e.publicHtmlStudio=I.MS_MAI_PUBLIC_HTML_STUDIO?I.MS_MAI_PUBLIC_HTML_STUDIO.createInitialState():null,e.analyticsStudio=I.MS_MAI_ANALYTICS_STUDIO?I.MS_MAI_ANALYTICS_STUDIO.createInitialState():null,e.pendingExamDeepLink="",e.loginCode="",e.loginError="",e.socialFlow=null,e.settingsSection="appearance",e.settingsMobileView="list",e.settingsSearch="",e.dailyQuizSelected=null,e.dailyQuizBonusXp=0,e.courseSubTab="list",e.courseEditingId=null,e.courseTitleDraft="",e.courseSubDraft="",e.courseSelectedClasses=[],e.courseDraftLessons=[],e.courseEditingLessonIdx=-1,e.courseLessonTitleDraft="",e.courseLessonContentDraft="",e.courseLessonAttachmentDraft=null,e.courseShowAttachPanel=!1,e.courseAttachMode="choice",e.courseAttachDriveInput="",e.courseAttachError="",e.courseFormError="",e.courseStudioTab="content",e.courseStudioView="hub",e.courseStudioReturnView="hub",e.courseStudioTopicIdx=0,e.courseStudioItemTypeFilter="all",e.courseStudioEditorStep=1,e.courseStudioProgressClassFilter="ALL",e.courseStudioProgressNeedsRemindOnly=!1,e.courseStudioRenamingTopic=!1,e.courseStudioIsNewItem=!1,e.courseStudioDraft=null,e.courseStudioExpandedUnits={},e.courseStudioSelectedUnitIdx=0,e.courseStudioSelectedItemIdx=0,e.courseStudioItemDraft=null,e.courseStudioItemSnapshot=null,e.courseStudioShowClassPicker=!1,e.courseStudioEditingUnitIdx=-1,e.courseJourneyCourseId=null,e.courseJourneyTab="journey",e.courseJourneyExpandedUnits={},e.courseJourneySelectedDay=null,e.courseJourneyPreviewMode=!1,e.courseJourneyReturnTarget="list",e.courseExamReturnContext=null,e.screen="welcome",yi(),ms(null),xi(),Wt()}function Ce(t={}){const n={...t};return e.sessionToken&&(n.Authorization=`Bearer ${e.sessionToken}`),n}function xi(){e.screen==="exam"&&e.activeExam&&!e.activeExam.result?I.onbeforeunload=t=>(t.preventDefault(),t.returnValue="",""):I.onbeforeunload=null}async function Kt(){if(!e.sessionToken)return!1;try{const t=await fetch("/api/state",{headers:Ce()});if(t.status===401||t.status===403)return zt(),!1;if(!t.ok)return!1;const n=await t.json();return n.exists&&n.state?(e.data=n.state,!0):n.exists===!1?(e.data=JSON.parse(JSON.stringify(I.MS_MAI_DEFAULT_STATE)),!0):!1}catch{return!1}}async function ka(t,n=""){if(e.sessionToken=t.token,e.currentUser=t.user,e.previewingAsStudent=!1,e.previewStudentCode="",e.activeExam=null,e.loginCode="",e.loginError="",e.loginSubmitting=!1,e.socialFlow=null,!await Kt())return zt(),e.screen="login",e.loginError="Kh\xF4ng th\u1EC3 t\u1EA3i d\u1EEF li\u1EC7u l\u1EDBp h\u1ECDc. Vui l\xF2ng \u0111\u0103ng nh\u1EADp l\u1EA1i.",C(),!1;if(t.user.role==="teacher")try{await ia()}catch(r){_(r?.message||"Kh\xF4ng th\u1EC3 t\u1EA3i c\xF4ng c\u1EE5 qu\u1EA3n tr\u1ECB gi\xE1o vi\xEAn.","error")}e.screen=t.user.role==="teacher"?"teacher":"student",e.studentTab="home",e.teacherTab="students",e.teacherSelectedClass="",e.studentsSubTab="roster",e.teacherRosterFolderOpen=!1,e.teacherRosterPage=1,e.teacherCodesPage=1,e.accountsStudio=I.MS_MAI_ACCOUNTS_STUDIO?I.MS_MAI_ACCOUNTS_STUDIO.createInitialState():null,e.publicHtmlStudio=I.MS_MAI_PUBLIC_HTML_STUDIO?I.MS_MAI_PUBLIC_HTML_STUDIO.createInitialState():null,e.analyticsStudio=I.MS_MAI_ANALYTICS_STUDIO?I.MS_MAI_ANALYTICS_STUDIO.createInitialState():null,e.settingsSection="appearance",e.settingsMobileView="list",e.settingsSearch="",e.dailyQuizSelected=null,e.dailyQuizBonusXp=0,Wt(),K(),ln(e.screen,{push:!1}),wi()||C();const s=t.user.role==="teacher"?"Ch\xE0o m\u1EEBng C\xF4 Mai quay tr\u1EDF l\u1EA1i!":`Ch\xE0o m\u1EEBng ${t.user.name}!`;return _(n||s,"success"),!0}async function ki({provider:t="google",accessToken:n="",credential:a=""}){e.loginSubmitting=!0,e.loginError="",e.socialFlow=null,C();try{const i=await fetch("/api/social/auth",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({provider:"google",accessToken:n,credential:a})}),s=await i.json().catch(()=>({}));if(e.loginSubmitting=!1,!i.ok||!s.ok){e.loginError=s.error||"Kh\xF4ng th\u1EC3 x\xE1c th\u1EF1c t\xE0i kho\u1EA3n Google. Vui l\xF2ng th\u1EED l\u1EA1i.",C();return}if(s.status==="logged_in"){await ka(s,`Ch\xE0o m\u1EEBng ${s.user?.name||""} quay tr\u1EDF l\u1EA1i!`);return}if(e.screen="login",s.status==="pending_approval"){const r=s.request||{};e.socialFlow={step:"pending_approval",claimToken:s.claimToken||"",email:r.email||s.email||s.socialEmail||"",displayName:r.name||s.displayName||"",avatarUrl:r.avatarUrl||s.avatarUrl||"",className:r.className||"",joinCode:r.joinCode||"",request:r,loading:!1,error:""},C();return}e.socialFlow={step:"not_enrolled",claimToken:s.claimToken||"",email:s.email||s.socialEmail||s.socialId||"",displayName:s.displayName||"",googleDisplayName:s.displayName||"",studentFullName:"",avatarUrl:s.avatarUrl||"",codeChars:Array(10).fill(""),loading:!1,error:"",errorField:""},C()}catch{e.loginSubmitting=!1,e.loginError="Kh\xF4ng th\u1EC3 k\u1EBFt n\u1ED1i m\xE1y ch\u1EE7 \u0111\u1EC3 x\xE1c th\u1EF1c. Vui l\xF2ng th\u1EED l\u1EA1i.",C()}}function wa(){e.loginError="";try{if(I.google?.accounts?.oauth2)e.loginSubmitting=!0,C(),I.google.accounts.oauth2.initTokenClient({client_id:Xa,scope:"email profile openid",prompt:"select_account",callback:async n=>{if(n?.error||!n?.access_token){e.loginSubmitting=!1,e.loginError="\u0110\u0103ng nh\u1EADp Google ch\u01B0a ho\xE0n t\u1EA5t ho\u1EB7c \u0111\xE3 b\u1ECB h\u1EE7y.",C();return}await ki({provider:"google",accessToken:n.access_token})},error_callback:()=>{e.loginSubmitting=!1,e.loginError="C\u1EEDa s\u1ED5 \u0111\u0103ng nh\u1EADp Google \u0111\xE3 b\u1ECB \u0111\xF3ng.",C()}}).requestAccessToken();else{const t=`${I.location.origin}${I.location.pathname}`;I.location.href=`https://accounts.google.com/o/oauth2/v2/auth?client_id=${encodeURIComponent(Xa)}&redirect_uri=${encodeURIComponent(t)}&response_type=token&scope=${encodeURIComponent("email profile openid")}&prompt=select_account&state=google`}}catch{e.loginSubmitting=!1,e.loginError="Kh\xF4ng th\u1EC3 m\u1EDF c\u1EEDa s\u1ED5 \u0111\u0103ng nh\u1EADp Google.",C()}}async function Sa(){const t=e.socialFlow;if(!t||t.step!=="not_enrolled"||t.loading)return;const n=Array.from(document.querySelectorAll(".glogin-code-cell"));n.length===10&&(t.codeChars=n.map(u=>String(u.value||"").replace(/[^A-Za-z0-9]/g,"").toUpperCase().slice(0,1)));const a=document.getElementById("glogin-student-name");a&&(t.studentFullName=String(a.value||""));const i=String(t.studentFullName||"").trim(),r=(Array.isArray(t.codeChars)?t.codeChars:[]).join("").replace(/[^A-Za-z0-9]/g,"").toUpperCase();if(r.length<6){t.errorField="code",t.error="Vui l\xF2ng nh\u1EADp \u0111\u1EA7y \u0111\u1EE7 m\xE3 tham gia l\u1EDBp m\xE0 c\xF4 Mai \u0111\xE3 g\u1EEDi (VD: 12A1-K7M2Q9).",C(),Array.from(document.querySelectorAll(".glogin-code-cell")).find(l=>!l.value)?.focus();return}if(i.length<2){t.errorField="name",t.error="Vui l\xF2ng nh\u1EADp h\u1ECD v\xE0 t\xEAn th\u1EADt c\u1EE7a em \u0111\u1EC3 c\xF4 Mai nh\u1EADn ra v\xE0 duy\u1EC7t v\xE0o l\u1EDBp.",C(),document.getElementById("glogin-student-name")?.focus();return}const c=r.length>4?`${r.slice(0,4)}-${r.slice(4)}`:r;t.studentFullName=i,t.loading=!0,t.error="",t.errorField="",C();try{const u=await fetch("/api/join/request",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({claimToken:t.claimToken||"",joinCode:c,name:i})}),l=await u.json().catch(()=>({}));if(!e.socialFlow)return;if(t.loading=!1,!u.ok||!l.ok){u.status===401?(t.claimToken="",t.errorField="",t.error=l.error||'Phi\xEAn x\xE1c th\u1EF1c Google \u0111\xE3 h\u1EBFt h\u1EA1n. Em h\xE3y b\u1EA5m "\u0110\u1ED5i email" \u0111\u1EC3 \u0111\u0103ng nh\u1EADp l\u1EA1i nh\xE9.'):(t.errorField=u.status===400&&String(l.error||"").toLowerCase().includes("h\u1ECD v\xE0 t\xEAn")?"name":"code",t.error=l.error||"M\xE3 tham gia l\u1EDBp ch\u01B0a ch\xEDnh x\xE1c ho\u1EB7c kh\xF4ng c\xF2n hi\u1EC7u l\u1EF1c."),C();return}if(l.status==="logged_in"){await ka(l,`Ch\xE0o m\u1EEBng ${l.user?.name||i} v\xE0o l\u1EDBp!`);return}if(l.status==="pending_approval"){const m=l.request||{};e.socialFlow={step:"pending_approval",claimToken:l.claimToken||t.claimToken||"",email:m.email||t.email||"",displayName:m.name||i,avatarUrl:m.avatarUrl||t.avatarUrl||"",className:m.className||"",joinCode:m.joinCode||c,request:m,loading:!1,error:""},C(),_("\u0110\xE3 g\u1EEDi y\xEAu c\u1EA7u v\xE0o l\u1EDBp cho c\xF4 Mai!","success");return}t.error=l.error||"Kh\xF4ng th\u1EC3 g\u1EEDi y\xEAu c\u1EA7u v\xE0o l\u1EDBp. Vui l\xF2ng th\u1EED l\u1EA1i.",C()}catch{e.socialFlow&&(e.socialFlow.loading=!1,e.socialFlow.error="Kh\xF4ng th\u1EC3 k\u1EBFt n\u1ED1i m\xE1y ch\u1EE7. Vui l\xF2ng th\u1EED l\u1EA1i.",C())}}async function eo(){const t=e.socialFlow;if(!(!t||t.step!=="pending_approval"||t.loading)){t.loading=!0,t.error="",C();try{const n=await fetch("/api/join/check",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({claimToken:t.claimToken||""})}),a=await n.json().catch(()=>({}));if(!e.socialFlow)return;if(t.loading=!1,n.status===401){t.error=a.error||'Phi\xEAn ki\u1EC3m tra \u0111\xE3 h\u1EBFt h\u1EA1n. Em h\xE3y b\u1EA5m "D\xF9ng email kh\xE1c" \u0111\u1EC3 \u0111\u0103ng nh\u1EADp l\u1EA1i Google nh\xE9.',C();return}if(!n.ok||!a.ok){t.error=a.error||"Kh\xF4ng th\u1EC3 ki\u1EC3m tra tr\u1EA1ng th\xE1i duy\u1EC7t l\xFAc n\xE0y. Vui l\xF2ng th\u1EED l\u1EA1i.",C();return}if(a.status==="logged_in"){await ka(a,`C\xF4 Mai \u0111\xE3 duy\u1EC7t! Ch\xE0o m\u1EEBng ${a.user?.name||""}!`);return}if(a.status==="pending_approval"){a.request&&(t.request=a.request,t.className=a.request.className||t.className||"",t.joinCode=a.request.joinCode||t.joinCode||"",t.email=a.request.email||t.email||"",t.displayName=a.request.name||t.displayName||""),C(),_("C\xF4 Mai \u0111ang xem x\xE9t y\xEAu c\u1EA7u c\u1EE7a em. Vui l\xF2ng th\u1EED l\u1EA1i sau nh\xE9!","info");return}const i=a.error||"Y\xEAu c\u1EA7u c\u1EE7a em ch\u01B0a \u0111\u01B0\u1EE3c duy\u1EC7t ho\u1EB7c \u0111\xE3 b\u1ECB t\u1EEB ch\u1ED1i.";e.socialFlow={step:"not_enrolled",claimToken:t.claimToken||"",email:t.email||"",displayName:t.displayName||"",avatarUrl:t.avatarUrl||"",codeChars:Array(10).fill(""),loading:!1,error:i},C(),_(i,"warning")}catch{e.socialFlow&&(e.socialFlow.loading=!1,e.socialFlow.error="Kh\xF4ng th\u1EC3 k\u1EBFt n\u1ED1i m\xE1y ch\u1EE7. Vui l\xF2ng th\u1EED l\u1EA1i.",C())}}}async function Ee(t=!1){if(!e.data||!e.sessionToken)return!1;try{const n=await fetch("/api/state",{method:"POST",headers:Ce({"Content-Type":"application/json"}),body:JSON.stringify({state:e.data})});return n.status===401||n.status===403?(t||_("Phi\xEAn \u0111\u0103ng nh\u1EADp \u0111\xE3 h\u1EBFt h\u1EA1n ho\u1EB7c kh\xF4ng c\xF3 quy\u1EC1n th\u1EF1c hi\u1EC7n.","error"),!1):n.ok?!0:(t||_("Kh\xF4ng th\u1EC3 l\u01B0u d\u1EEF li\u1EC7u l\xEAn server.","warning"),!1)}catch{return t||_("M\u1EA5t k\u1EBFt n\u1ED1i server, kh\xF4ng th\u1EC3 l\u01B0u thay \u0111\u1ED5i.","warning"),!1}}async function Dn(t){return new Promise((n,a)=>{const i=new FileReader;i.onload=async()=>{try{const s=await fetch("/api/upload",{method:"POST",headers:Ce({"Content-Type":"application/json"}),body:JSON.stringify({filename:t.name,dataUrl:i.result})}),r=await s.json();if(!s.ok||!r.ok)throw new Error(r.error||"Upload failed");n(r)}catch(s){a(s)}},i.onerror=()=>a(new Error("Kh\xF4ng th\u1EC3 \u0111\u1ECDc file t\u1EEB m\xE1y t\xEDnh.")),i.readAsDataURL(t)})}async function Un(t,n={}){const a=n.method||"GET",i={...n.headers||{}};let s=n.body;s!=null&&typeof s=="object"&&!(s instanceof FormData)&&(i["Content-Type"]||(i["Content-Type"]="application/json"),s=JSON.stringify(s));try{const r=await fetch(t,{...n,method:a,headers:Ce(i),body:s}),c=await r.json().catch(()=>({}));return r.ok?c:{...c,ok:!1,status:r.status,error:c.error||`L\u1ED7i m\xE1y ch\u1EE7 (HTTP ${r.status}).`}}catch(r){return{ok:!1,status:0,error:r?.message||"M\u1EA5t k\u1EBFt n\u1ED1i m\xE1y ch\u1EE7."}}}function to(){try{const t=new URL(I.location.href);if(t.searchParams.has("exam")){t.searchParams.delete("exam");const n=`${t.pathname}${t.search}${t.hash}`;I.history.replaceState(null,"",n||"/lop-hoc/")}}catch{}}function wi(){const t=String(e.pendingExamDeepLink||"").trim();if(!t||!e.data||!e.currentUser)return!1;e.pendingExamDeepLink="",to();const a=(Array.isArray(e.data.exams)?e.data.exams:[]).find(i=>String(i?.id||"").trim()===t);return a?(_t(a.id,"info"),!0):(_("Kh\xF4ng t\xECm th\u1EA5y \u0111\u1EC1 thi \u0111\u01B0\u1EE3c chia s\u1EBB ho\u1EB7c em kh\xF4ng c\xF3 quy\u1EC1n truy c\u1EADp \u0111\u1EC1 n\xE0y.","warning"),!1)}const Si="ms_mai_html_app_v1:",$i=250,Ci=10*1024*1024,no=25*1024*1024,ao=15,io=12e5,Ei=256*1024,so=new Set([".exe",".dll",".bat",".cmd",".ps1",".sh",".msi",".vbs",".php",".py",".rb",".pl",".jar",".com",".scr"]),ro={".html":"text/html; charset=utf-8",".htm":"text/html; charset=utf-8",".js":"application/javascript; charset=utf-8",".mjs":"application/javascript; charset=utf-8",".css":"text/css; charset=utf-8",".json":"application/json; charset=utf-8",".map":"application/json; charset=utf-8",".svg":"image/svg+xml; charset=utf-8",".txt":"text/plain; charset=utf-8",".md":"text/plain; charset=utf-8",".csv":"text/csv; charset=utf-8",".xml":"application/xml; charset=utf-8",".vtt":"text/vtt; charset=utf-8",".srt":"text/plain; charset=utf-8",".png":"image/png",".jpg":"image/jpeg",".jpeg":"image/jpeg",".webp":"image/webp",".gif":"image/gif",".ico":"image/x-icon",".bmp":"image/bmp",".mp3":"audio/mpeg",".wav":"audio/wav",".ogg":"audio/ogg",".m4a":"audio/mp4",".aac":"audio/aac",".mp4":"video/mp4",".webm":"video/webm",".woff":"font/woff",".woff2":"font/woff2",".ttf":"font/ttf",".otf":"font/otf",".eot":"application/vnd.ms-fontobject",".wasm":"application/wasm"};function At(t){return!!(t?.isHtmlApp||["HTML","HTM","HTML_ZIP","APP"].includes(String(t?.fileType||"").toUpperCase())||String(t?.fileUrl||"").startsWith("/html-apps/")||/\.html?(\?|$)/i.test(String(t?.fileUrl||"")))}function Be(t){const n=Number(t||0);return n>=1024*1024?`${(n/(1024*1024)).toFixed(2).replace(/\.?0+$/,"")} MB`:`${Math.max(1,Math.round(n/1024))} KB`}function Ii(t){return String(t||"").replace(/\.[^.]+$/,"").replace(/[-_]+/g," ").replace(/\s+/g," ").trim()}const Ti=15*1024*1024,oo=new Set([".html",".htm",".zip",".pdf",".doc",".docx",".ppt",".pptx",".xls",".xlsx",".txt",".md",".csv",".mp3",".wav",".ogg",".m4a",".aac",".mp4",".webm",".mov",".png",".jpg",".jpeg",".webp",".gif"]),Ai=["T\xE0i li\u1EC7u","Video","\u1EE8ng d\u1EE5ng HTML","B\xE0i nghe","H\xECnh \u1EA3nh","Ng\u1EEF ph\xE1p","T\u1EEB v\u1EF1ng"];function pt(t){const n=String(t||"").trim();return n==="Listening Audio"?"B\xE0i nghe":n==="\u0110\u1EC1 c\u01B0\u01A1ng"?"T\xE0i li\u1EC7u":n||"T\xE0i li\u1EC7u"}function Mi(t,n=""){if(t==="html")return"\u1EE8ng d\u1EE5ng HTML";if(t==="drive")return"T\xE0i li\u1EC7u";const a=ve(n);return[".html",".htm",".zip"].includes(a)?"\u1EE8ng d\u1EE5ng HTML":[".mp4",".webm",".mov"].includes(a)?"Video":[".mp3",".wav",".ogg",".m4a",".aac"].includes(a)?"B\xE0i nghe":[".png",".jpg",".jpeg",".webp",".gif"].includes(a)?"H\xECnh \u1EA3nh":"T\xE0i li\u1EC7u"}function Mt(t){const n=String(t||"").trim();if(!n)return{valid:!1,error:"Vui l\xF2ng d\xE1n \u0111\u01B0\u1EDDng link Google Drive ho\u1EB7c Google Docs."};const a=/^https?:\/\//i.test(n)?n:`https://${n}`;try{const i=new URL(a);if(i.protocol!=="https:"&&i.protocol!=="http:")return{valid:!1,error:"\u0110\u01B0\u1EDDng d\u1EABn ph\u1EA3i b\u1EAFt \u0111\u1EA7u b\u1EB1ng https://."};const s=i.hostname.toLowerCase();return s==="drive.google.com"||s.endsWith(".drive.google.com")||s==="docs.google.com"?!i.pathname||i.pathname==="/"?{valid:!1,error:"Link Drive ch\u01B0a tr\u1ECF t\u1EDBi t\u1EC7p ho\u1EB7c th\u01B0 m\u1EE5c c\u1EE5 th\u1EC3."}:{valid:!0,url:i.toString()}:{valid:!1,error:"Link kh\xF4ng h\u1EE3p l\u1EC7. Vui l\xF2ng d\xE1n link t\u1EEB drive.google.com ho\u1EB7c docs.google.com."}}catch{return{valid:!1,error:"\u0110\u1ECBnh d\u1EA1ng URL kh\xF4ng h\u1EE3p l\u1EC7. Vui l\xF2ng ki\u1EC3m tra l\u1EA1i link Google Drive."}}}function Li(t){const n=Mt(t),i=(n.valid?n.url:String(t||"").trim()).replace(/^https?:\/\//i,"");return i.length<=44?i:`${i.slice(0,26)}...${i.slice(-14)}`}function Lt(t){let n=String(t||"").trim();if(!n)return{valid:!1,error:"Vui l\xF2ng nh\u1EADp \u0111\u01B0\u1EDDng link trang web ho\u1EB7c t\xE0i li\u1EC7u."};/^[a-zA-Z0-9-]+(\.[a-zA-Z0-9-]+)+/.test(n)&&!/^https?:\/\//i.test(n)&&(n=`https://${n}`);try{const a=new URL(n);return!["https:","http:"].includes(a.protocol)||!a.hostname||!a.hostname.includes(".")?{valid:!1,error:"Ch\u1EC9 ch\u1EA5p nh\u1EADn \u0111\u01B0\u1EDDng link web h\u1EE3p l\u1EC7 b\u1EAFt \u0111\u1EA7u b\u1EB1ng https:// ho\u1EB7c http://."}:{valid:!0,url:a.toString(),host:a.hostname.replace(/^www\./i,"")}}catch{return{valid:!1,error:"\u0110\u1ECBnh d\u1EA1ng link web kh\xF4ng h\u1EE3p l\u1EC7. V\xED d\u1EE5: https://msmaihuynhenglish.com/"}}}function $a(t){const n=Lt(t),i=(n.valid?n.url:String(t||"").trim()).replace(/^https?:\/\//i,"");return i.length<=48?i:`${i.slice(0,30)}...${i.slice(-14)}`}function Ca(t){return t?t.sourceType==="weblink"?!0:String(t.fileType||"").toUpperCase()==="WEB":!1}function co(t){try{const n=new URL(String(t||"").trim()),a=n.pathname.match(/\/file\/d\/([^/]+)/);if(a)return`https://drive.google.com/file/d/${a[1]}/preview`;const i=n.pathname.match(/^\/(document|spreadsheets|presentation)\/d\/([^/]+)/);if(i)return`https://docs.google.com/${i[1]}/d/${i[2]}/preview`;const s=n.searchParams.get("id");if(n.hostname==="drive.google.com"&&s)return`https://drive.google.com/file/d/${encodeURIComponent(s)}/preview`}catch{}return""}function Cc(t){const n=String(t||"");return n.trim()?n.split(/\r?\n/).length:0}function Ea(t){return t?t.sourceType==="drive"||String(t.fileType||"").toUpperCase()==="DRIVE"?!0:/^https?:\/\/(drive|docs)\.google\.com\//i.test(String(t.fileUrl||"")):!1}function lo(){const t=Array.isArray(e.materialSelectedClasses)?e.materialSelectedClasses.filter(Boolean):[];return t.length===0?"T\u1EA5t c\u1EA3 l\u1EDBp":t.join(", ")}function Fe(){e.materialUploadStep=1,e.materialUploadMode="",e.materialTitle="",e.materialCategory="T\xE0i li\u1EC7u",e.materialSelectedClasses=[],e.materialWebUrl="",e.materialWebConfirmed=!1,e.materialDriveUrl="",e.materialDriveConfirmed=!1,e.materialShowNotes=!1,e.materialNotes="",e.materialStepError="",me=null,ae=null,ct=null,_e=null}function Ye(t){const n=String(t||"").trim();if(!n||n.toUpperCase()==="ALL"||n.toLowerCase()==="t\u1EA5t c\u1EA3 l\u1EDBp")return[];const a=Ne(),i=n.split(",").map(c=>c.trim().replace(/^lớp\s+/i,"")).filter(c=>c&&c.toUpperCase()!=="ALL"&&c.toLowerCase()!=="t\u1EA5t c\u1EA3 l\u1EDBp"),s=new Set,r=[];return i.forEach(c=>{const u=a.find(m=>m.toUpperCase()===c.toUpperCase())||c,l=u.toUpperCase();s.has(l)||(s.add(l),r.push(u))}),r}function Ec(){const t=Array.isArray(e.courseSelectedClasses)?e.courseSelectedClasses.filter(Boolean):[];return t.length===0?"T\u1EA5t c\u1EA3 l\u1EDBp":t.join(", ")}function uo(t){const n=Array.isArray(e.data?.students)?e.data.students:[],a=Ye(t);if(a.length===0)return n.length;const i=new Set(a.map(s=>s.toUpperCase()));return n.filter(s=>i.has(String(s.className||"").trim().toUpperCase())).length}function Bi(t){if(!t)return"";if(typeof t.rawContent=="string"&&t.rawContent.trim())return t.rawContent;const n=String(t.content||"");if(!n)return"";const a=n.replace(/<br\s*\/?>/gi,`
`).replace(/<\/(p|div|li|h[1-6])>/gi,`
`).replace(/<li[^>]*>/gi,"\u2022 "),i=document.createElement("div");return i.innerHTML=a,String(i.textContent||i.innerText||"").replace(/\n{3,}/g,`

`).trim()}function Jt(t){const n=String(t||"").trim();return n?`<p>${d(n).replace(/\r?\n/g,"<br/>")}</p>`:""}const mo={document:"T\xE0i li\u1EC7u",lecture:"B\xE0i gi\u1EA3ng",link:"Li\xEAn k\u1EBFt",exam:"\u0110\u1EC1 thi"};function Zt(t){return mo[t]||"B\xE0i gi\u1EA3ng"}function po(t){return t==="document"?k.doc:t==="link"?k.linkChain:t==="exam"?k.clipboard:k.bookOpen}function Ia(t="item"){return`${t}-${Date.now()}-${Math.floor(Math.random()*1e4)}`}function Bt(t,n=0){const a=t&&typeof t=="object"?t:{};let i=String(a.type||"").trim().toLowerCase();i==="material"&&(i="document"),["document","lecture","link","exam"].includes(i)||(a.examId?i="exam":a.attachment?.type==="drive"?i="link":a.attachment?.type==="file"&&!Bi(a)?i="document":i="lecture");const s=Bi(a),r=a.content?String(a.content):Jt(s),c=String(a.url||a.attachment?.url||"").trim(),u=a.attachment&&a.attachment.url?{...a.attachment}:null,l=a.examId?(e.data?.exams||[]).find(D=>D.id===a.examId):null,m=Number(a.questionCount),h=l?(l.questions||[]).length:0,f=Number.isFinite(m)&&m>0?m:h>0?h:0,y=i==="exam"&&l&&l.durationMinutes?`${l.durationMinutes} ph\xFAt`:i==="exam"?"40 ph\xFAt":"15 ph\xFAt",g=String(a.duration||"").trim()||y,x=Number.parseInt(String(a.maxAttempts??""),10),E=Number.isFinite(x)&&x>0?x:i==="exam"?2:0;return{id:String(a.id||`item-${n+1}`),type:i,title:String(a.title||`M\u1EE5c ${n+1}`),duration:g,questionCount:f,examId:String(a.examId||""),dueDate:String(a.dueDate||""),maxAttempts:E,required:a.required!==!1,visible:a.visible!==!1,url:c,rawContent:s,content:r,attachment:u}}function ge(t){const n=t&&typeof t=="object"?t:{},a=Array.isArray(n.lessons)?n.lessons.map(E=>({...E})):[],i=Array.isArray(n.units)?n.units.map((E,D)=>({id:String(E?.id||`unit-${D+1}`),title:String(E?.title||`UNIT ${D+1}`),visible:E?.visible!==!1,items:Array.isArray(E?.items)?E.items.map((U,L)=>Bt(U,L)):[]})):a.length>0?[{id:"unit-1",title:"UNIT 1",visible:!0,items:a.map((E,D)=>Bt(E,D))}]:[],s=Array.isArray(n.schedule)?n.schedule.map((E,D)=>({id:String(E?.id||`sch-${D+1}`),time:String(E?.time||"19:00"),dayLabel:String(E?.dayLabel||"H\xD4M NAY"),dayNumber:String(E?.dayNumber||"21"),title:String(E?.title||""),subtitle:String(E?.subtitle||""),status:["soon","due","quiz","upcoming"].includes(String(E?.status||""))?String(E.status):"upcoming"})):[],r=Number(n.ratingCount),c=n.status==="draft"?"draft":(n.status==="published","published"),u=n.gradingPolicy&&typeof n.gradingPolicy=="object"?n.gradingPolicy:{},l=Number(u.scale),m=Number(u.passScore),h=Number.parseInt(String(u.defaultMaxAttempts??""),10),f=Number.parseInt(String(u.defaultDueDays??""),10),y={scale:Number.isFinite(l)&&l>0?l:10,passScore:Number.isFinite(m)&&m>=0?m:5,defaultMaxAttempts:Number.isFinite(h)&&h>=0?h:2,defaultDueDays:Number.isFinite(f)&&f>=0?f:7,latePolicy:["allow","deduct","block"].includes(String(u.latePolicy||""))?String(u.latePolicy):"allow",configured:!!u.configured},g=n.publishSettings&&typeof n.publishSettings=="object"?n.publishSettings:{},x={mode:g.mode==="scheduled"?"scheduled":"immediate",openAt:String(g.openAt||""),closeAt:String(g.closeAt||""),allowPreviewBeforeOpen:!!g.allowPreviewBeforeOpen,showInCatalog:g.showInCatalog!==!1};return{...n,id:String(n.id||""),title:String(n.title||""),subtitle:String(n.subtitle||""),targetClass:n.targetClass!=null?String(n.targetClass):"",lessons:a,coverImage:String(n.coverImage||""),gradient:n.gradient||"from-rose-600 to-red-700",progress:Number.isFinite(Number(n.progress))?Number(n.progress):0,status:c,weeklySchedule:String(n.weeklySchedule||""),weekLabel:String(n.weekLabel||""),meetUrl:String(n.meetUrl||""),instructorName:n.instructorName!=null?String(n.instructorName):"C\xF4 Mai Hu\u1EF3nh",rating:String(n.rating||"4,9"),ratingCount:Number.isFinite(r)?r:32,gradingPolicy:y,publishSettings:x,units:i,schedule:s}}function Ta(t){if(!t||typeof t!="object")return t;const n=Array.isArray(t.units)?t.units:[],a=[];return n.forEach(i=>{!i||i.visible===!1||(i?.items||[]).forEach(s=>{if(!s||s.visible===!1)return;const r=s.attachment?{...s.attachment}:s.url?{type:/^https?:\/\/(drive|docs)\.google\.com\//i.test(s.url)?"drive":"link",name:s.title||"Li\xEAn k\u1EBFt h\u1ECDc t\u1EADp",url:s.url}:null;a.push({id:s.id,title:s.title,duration:s.duration||"15 ph\xFAt",rawContent:s.rawContent||"",content:s.content||Jt(s.rawContent||""),attachment:r,type:s.type,examId:s.examId||"",url:s.url||""})})}),t.lessons=a,t}function _n(){if(e.currentUser?.role==="teacher"&&!e.previewingAsStudent)return String(e.currentUser.code||"COMAI").trim().toUpperCase();const t=Ae();return String(t?.code||e.currentUser?.code||"GUEST").trim().toUpperCase()}function Ni(t){if(Ie())return Tn[t]&&typeof Tn[t]=="object"?Tn[t]:{};try{const n=localStorage.getItem(Sn);if(!n)return{};const a=JSON.parse(n);return a&&typeof a[t]=="object"?a[t]:{}}catch{return{}}}function Di(t,n){const a=n&&typeof n=="object"?n:{};if(Tn[t]=a,!Ie())try{const i=localStorage.getItem(Sn),s=i?JSON.parse(i)||{}:{};s[t]=a,localStorage.setItem(Sn,JSON.stringify(s))}catch{}}function Aa(t){const n=t&&typeof t=="object"?t:{};return{items:n.items&&typeof n.items=="object"?{...n.items}:{},lastItemId:String(n.lastItemId||""),bookmarked:!!n.bookmarked}}function jn(t){const n=String(t||"").trim();if(!n)return{items:{},lastItemId:"",bookmarked:!1};const a=_n(),s=Ni(a)[n]||{};let r=null;if(e.currentUser?.role==="teacher"&&!e.previewingAsStudent)r=e.data?.teacherAccount?.courseProgress?.[n]||e.currentUser?.courseProgress?.[n];else{const c=Ae();r=(e.data?.students||[]).find(l=>String(l.code||"").trim().toUpperCase()===a)?.courseProgress?.[n]||c?.courseProgress?.[n]||(String(e.currentUser?.code||"").trim().toUpperCase()===a?e.currentUser?.courseProgress?.[n]:null)}if(r&&typeof r=="object"){const c=Aa(r);return!e.sessionToken&&s.items&&(c.items={...s.items,...c.items}),c}return Aa(s)}function Ui(t,n={}){const a=_n();let i=null;e.currentUser?.role==="teacher"&&!e.previewingAsStudent?e.data&&(e.data.teacherAccount=e.data.teacherAccount||{code:"COMAI",role:"teacher"},i=e.data.teacherAccount):e.data?.students&&(i=e.data.students.find(u=>String(u.code||"").trim().toUpperCase()===a));const s=(i&&typeof i.courseProgress=="object"?{...i.courseProgress}:null)||Ni(a),r=Aa(s[t]);typeof n.bookmarked=="boolean"&&(r.bookmarked=n.bookmarked);const c=String(n.itemId||"").trim();if(c){const u=r.items[c]||{},l=n.pct,m=typeof l=="number"&&Number.isFinite(l)?Math.max(0,Math.min(100,l)):n.completed!==!1?100:0;r.items[c]={pct:m,completed:n.completed!==void 0?!!n.completed:m>=100,score:n.score!==void 0?n.score:u.score??null,updatedAt:Date.now()},r.lastItemId=c}return s[t]=r,i&&(i.courseProgress=s),e.currentUser&&String(e.currentUser.code||"").trim().toUpperCase()===a&&(e.currentUser.courseProgress=s),Di(a,s),s}async function Pn(t,n={}){const a=String(t||"").trim();if(!a)return!1;const i=_n();if(Ui(a,n),K(),C(),!e.sessionToken)return!0;try{const s=await fetch("/api/course/progress",{method:"POST",headers:Ce({"Content-Type":"application/json"}),body:JSON.stringify({courseId:a,...n})});if(!s.ok)return!1;const r=await s.json();if(r&&r.ok&&r.courseProgress){if(e.currentUser?.role==="teacher"&&!e.previewingAsStudent)e.data&&(e.data.teacherAccount=e.data.teacherAccount||{},e.data.teacherAccount.courseProgress=r.courseProgress),e.currentUser&&(e.currentUser.courseProgress=r.courseProgress);else{const c=(e.data?.students||[]).find(u=>String(u.code||"").trim().toUpperCase()===i);c&&(c.courseProgress=r.courseProgress),e.currentUser&&String(e.currentUser.code||"").trim().toUpperCase()===i&&(e.currentUser.courseProgress=r.courseProgress)}return Di(i,r.courseProgress),K(),C(),!0}return!1}catch{return!1}}function Nt(t,n=null,a=null){const i=ge(t),s=n||jn(i.id),r=String(a||_n()||"").trim().toUpperCase(),c=Array.isArray(e.data?.submissions)?e.data.submissions:[];let u=0,l=0,m=0,h=0,f=0,y=0,g=0,x=0,E=0,D=null,U=null,L=null;const T={};i.units.forEach((M,$)=>{!M||M.visible===!1||(M.items||[]).forEach((B,O)=>{if(B.visible===!1)return;const V=s.items?.[B.id]||{};let G=Number.isFinite(Number(V.pct))?Math.max(0,Math.min(100,Number(V.pct))):0,q=!!(V.completed||G>=100),j=V.score!==void 0&&V.score!==null?Number(V.score):null;if(B.type==="exam"&&B.examId&&r){const F=c.filter(P=>P.examId===B.examId&&String(P.studentCode||"").trim().toUpperCase()===r);if(F.length>0){const P=F[F.length-1],R=Number(P.score);Number.isFinite(R)&&(j=j!==null?Math.max(j,R):R),G=100,q=!0}}q&&(G=100),T[B.id]={pct:G,completed:q,score:j},f+=1,g+=G,q&&(y+=1),B.type==="exam"?(m+=1,q&&(h+=1),j!==null&&Number.isFinite(j)&&(x+=j,E+=1)):(u+=1,q&&(l+=1));const H={unit:M,uIdx:$,item:B,iIdx:O,status:T[B.id]};D||(D=H),!q&&!U&&(U=H),s.lastItemId&&s.lastItemId===B.id&&(L=H)})});const A=f>0?Math.round(g/f):0,b=E>0?x/E:null,w=(L&&!L.status.completed?L:null)||U||D;return{course:i,cp:s,totalLectures:u,doneLectures:l,totalExams:m,doneExams:h,totalItems:f,doneItems:y,overallPct:A,avgScore:b,resumeTarget:w,itemStatusMap:T}}function _i(t){const n=Ye(t?.targetClass),a=new Set(n.map(r=>r.toUpperCase())),i=[],s=new Set;for(const r of[...e.data?.students||[],...e.data?.classmates||[]]){const c=String(r?.code||"").trim().toUpperCase();!c||s.has(c)||(s.add(c),i.push(r))}return a.size===0?i:i.filter(r=>a.has(String(r.className||"").trim().toUpperCase()))}function ho(t){const n=String(t||"C\xF4 Mai Hu\u1EF3nh").trim();return/mai\s*hu[ỳy]nh/i.test(n)?"HM":ht(n.replace(/^(cô|thầy|ms\.?|mr\.?)\s+/i,""))}function Hn(){e.courseEditingId=null,e.courseTitleDraft="",e.courseSubDraft="",e.courseSelectedClasses=[],e.courseDraftLessons=[],e.courseEditingLessonIdx=-1,e.courseLessonTitleDraft="",e.courseLessonContentDraft="",e.courseLessonAttachmentDraft=null,e.courseShowAttachPanel=!1,e.courseAttachMode="choice",e.courseAttachDriveInput="",e.courseAttachError="",e.courseFormError="",e.courseStudioTab="content",e.courseStudioView="hub",e.courseStudioReturnView="hub",e.courseStudioTopicIdx=0,e.courseStudioItemTypeFilter="all",e.courseStudioEditorStep=1,e.courseStudioProgressClassFilter="ALL",e.courseStudioProgressNeedsRemindOnly=!1,e.courseStudioRenamingTopic=!1,e.courseStudioIsNewItem=!1,e.courseStudioDraft=null,e.courseStudioExpandedUnits={},e.courseStudioSelectedUnitIdx=0,e.courseStudioSelectedItemIdx=0,e.courseStudioItemDraft=null,e.courseStudioItemSnapshot=null,e.courseStudioShowClassPicker=!1,e.courseStudioEditingUnitIdx=-1,fe=!1,Et=!1,ni=null,je=null,Pe=null}function Dt(){const t=e.courseStudioDraft;if(!t||!Array.isArray(t.units)||t.units.length===0){e.courseStudioSelectedUnitIdx=-1,e.courseStudioSelectedItemIdx=-1,e.courseStudioItemDraft=null,e.courseStudioItemSnapshot=null;return}let n=Number.isInteger(e.courseStudioSelectedUnitIdx)?e.courseStudioSelectedUnitIdx:0;(n<0||n>=t.units.length)&&(n=0);let a=t.units[n]?.items||[],i=Number.isInteger(e.courseStudioSelectedItemIdx)?e.courseStudioSelectedItemIdx:0;if(a.length===0||i<0||i>=a.length){const r=t.units.findIndex(c=>(c.items||[]).length>0);if(r>=0)n=r,a=t.units[n].items,i=0;else{e.courseStudioSelectedUnitIdx=n,e.courseStudioSelectedItemIdx=-1,e.courseStudioItemDraft=null,e.courseStudioItemSnapshot=null;return}}e.courseStudioSelectedUnitIdx=n,e.courseStudioSelectedItemIdx=i;const s=Bt(a[i],i);e.courseStudioItemDraft={...s,attachment:s.attachment?{...s.attachment}:null},e.courseStudioItemSnapshot={...s,attachment:s.attachment?{...s.attachment}:null}}function ji(){const t=e.courseStudioDraft,n=e.courseStudioItemDraft,a=e.courseStudioSelectedUnitIdx,i=e.courseStudioSelectedItemIdx;if(!t||!n||a<0||a>=t.units.length||i<0||i>=(t.units[a]?.items||[]).length)return;const s=String(n.rawContent||"").trim(),r=Bt({...n,rawContent:s,content:Jt(s)},i);t.units[a].items[i]=r,e.courseStudioItemDraft={...r,attachment:r.attachment?{...r.attachment}:null}}const Xt=[{key:"from-rose-600 to-red-700",label:"H\u1ED3ng Ng\u1ECDc",css:"linear-gradient(135deg, #E11D48, #9F1239)"},{key:"from-blue-600 to-indigo-700",label:"Xanh \u0110\u1EA1i D\u01B0\u01A1ng",css:"linear-gradient(135deg, #2563EB, #1E40AF)"},{key:"from-emerald-600 to-teal-700",label:"Xanh Ng\u1ECDc L\u1EE5c",css:"linear-gradient(135deg, #059669, #0F766E)"},{key:"from-amber-500 to-orange-600",label:"V\xE0ng H\u1ED5 Ph\xE1ch",css:"linear-gradient(135deg, #F59E0B, #EA580C)"},{key:"from-violet-600 to-purple-700",label:"T\xEDm H\u1ECDc Thu\u1EADt",css:"linear-gradient(135deg, #7C3AED, #6D28D9)"}];function Ma(t){return t==="document"?k.doc:t==="link"?k.paperclip:t==="exam"?k.clipboard:k.bookOpen}function La(t){if(!t)return"15 ph\xFAt";const n=String(t.duration||"").trim();if(t.type==="exam"){const a=Number(t.questionCount)||0,i=[];return a>0&&i.push(`${a} c\xE2u`),n&&i.push(n),i.length>0?i.join(" \xB7 "):"40 ph\xFAt"}return n||"15 ph\xFAt"}function fo(t){const n=String(t||"").trim();if(!n)return"Kh\xF4ng h\u1EA1n";const a=n.match(/(\d{1,2})\/(\d{1,2})/);if(a)return`${a[1].padStart(2,"0")}/${a[2].padStart(2,"0")}`;const i=n.match(/(\d{4})-(\d{2})-(\d{2})/);return i?`${i[3]}/${i[2]}`:n.slice(0,16)}function Pi(t){if(!t)return"Kh\xF4ng h\u1EA1n \xB7 kh\xF4ng gi\u1EDBi h\u1EA1n";const n=fo(t.dueDate),a=Number(t.maxAttempts)||0,i=a>0?`t\u1ED1i \u0111a ${a} l\u1EA7n`:"kh\xF4ng gi\u1EDBi h\u1EA1n";return`${n} \xB7 ${i}`}function go(t){const n=String(t||"").trim();if(!n)return null;const a=n.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})(?:[^\d]+(\d{1,2}):(\d{2}))?/);if(a){const s=Number(a[1]),r=Number(a[2])-1,c=Number(a[3]),u=a[4]!==void 0?Number(a[4]):23,l=a[5]!==void 0?Number(a[5]):59,m=new Date(c,r,s,u,l,0);return Number.isNaN(m.getTime())?null:m.getTime()}const i=Date.parse(n);return Number.isFinite(i)?i:null}function Hi(t){const n=ge(t),a=Ye(n.targetClass),i=uo(n.targetClass),s=Array.isArray(n.units)?n.units:[],r=s.length,c=s.reduce((T,A)=>T+(A.items||[]).length,0),u=s.filter(T=>T.visible!==!1).length,l=s.some(T=>(T.items||[]).length===0),m=!!(n.title.trim()&&n.subtitle.trim()&&n.instructorName.trim()),h=i>0||a.length>0;let f;c===0?f={done:!1,cls:"is-todo",label:"C\u1EA7n l\xE0m"}:l||u===0?f={done:!1,cls:"is-wip",label:"\u0110ang so\u1EA1n"}:f={done:!0,cls:"is-done",label:"\u0110\xE3 xong"};const y=!!(n.gradingPolicy&&n.gradingPolicy.configured===!0),g=n.status==="published",x={info:{done:m,cls:m?"is-done":"is-todo",label:m?"\u0110\xE3 xong":"C\u1EA7n l\xE0m"},students:{done:h,cls:h?"is-done":"is-todo",label:h?"\u0110\xE3 xong":"C\u1EA7n l\xE0m"},content:f,grading:{done:y,cls:y?"is-done":"is-todo",label:y?"\u0110\xE3 xong":"C\u1EA7n l\xE0m"},publish:{done:g,cls:g?"is-done":"is-draft",label:g?"\u0110\xE3 xu\u1EA5t b\u1EA3n":"Ch\u01B0a xu\u1EA5t b\u1EA3n"}},E=Object.values(x).filter(T=>T.done).length,D=5-E,U=Math.round(E/5*100),L=E>=4;return{items:x,doneCount:E,remaining:D,pct:U,readyToPublish:L,totalUnits:r,totalItems:c,studentCount:i,selectedClasses:a}}function Fn(t){const n=ge(t),a=_i(n),i=Ye(n.targetClass),s=new Set(i.map(b=>b.trim()).filter(Boolean));a.forEach(b=>{const w=String(b.className||"").trim();w&&s.add(w)});const r=Array.from(s);let c=String(e.courseStudioProgressClassFilter||"ALL");c!=="ALL"&&!r.some(b=>b.toUpperCase()===c.toUpperCase())&&(c="ALL");const u=c==="ALL"?a:a.filter(b=>String(b.className||"").trim().toUpperCase()===c.toUpperCase()),l=[];(n.units||[]).forEach((b,w)=>{!b||b.visible===!1||(b.items||[]).forEach((M,$)=>{!M||M.visible===!1||l.push({unit:b,uIdx:w,item:M,iIdx:$,linearIdx:l.length})})});const m=Array.isArray(e.data?.courseReminders)?e.data.courseReminders:[],h=new Set(m.filter(b=>b&&b.courseId===n.id).map(b=>String(b.studentCode||"").trim().toUpperCase())),f=Date.now(),y=u.map((b,w)=>{const M=String(b.code||"").trim().toUpperCase(),$=b.courseProgress?.[n.id]||{items:{}},B=Nt(n,$,b.code);let O=-1,V=null;l.forEach(j=>{const H=B.itemStatusMap[j.item.id];H&&(H.completed||H.pct>0)&&(O=Math.max(O,j.linearIdx)),$.lastItemId&&$.lastItemId===j.item.id&&(V=j,O=Math.max(O,j.linearIdx))});let G="Ch\u01B0a b\u1EAFt \u0111\u1EA7u";if(B.totalItems>0&&B.doneItems>=B.totalItems)G="\u0110\xE3 ho\xE0n th\xE0nh";else if(B.overallPct>0||B.doneItems>0||V){const j=V||B.resumeTarget;if(j&&j.unit&&j.item){const H=String(j.unit.title||"").trim();let F=String(j.item.title||"").trim();const P=H.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),R=F.replace(new RegExp(`^(?:E\\d+\\s+)?${P}\\s*[:\xB7\u2013-]?\\s*`,"i"),"").trim();R.length>=3&&(F=R),G=H?`${H} \xB7 ${F}`:F}}let q=0;return l.forEach(j=>{if(j.item.type!=="exam"||j.item.required===!1)return;const H=B.itemStatusMap[j.item.id];if(H&&H.completed)return;const F=go(j.item.dueDate),P=F!==null&&F<f,R=O>j.linearIdx;(P||R)&&(q+=1)}),{student:b,codeUpper:M,avatarIdx:w%6,initials:ht(b.name||b.code),currentLesson:G,overallPct:B.overallPct,avgScore:B.avgScore,doneItems:B.doneItems,totalItems:B.totalItems,overdueExams:q,reminded:h.has(M)}}),g=y.filter(b=>b.overallPct>0).map(b=>b.overallPct),x=g.length>0?g.reduce((b,w)=>b+w,0)/g.length:0,E=Math.max(25,Math.round(.6*x)),D=y.map(b=>{let w="on_track",M="is-ontrack",$="\u0110\xFAng ti\u1EBFn \u0111\u1ED9",B=!1;return b.overallPct===0&&b.doneItems===0?(w="not_started",M="is-notstarted",$="Ch\u01B0a b\u1EAFt \u0111\u1EA7u",B=!0):b.overdueExams>0?(w="overdue_exam",M="is-overdue",$=`N\u1EE3 ${b.overdueExams} \u0111\u1EC1 thi`,B=!0):b.overallPct<E&&(w="behind",M="is-behind",$="Ch\u1EADm ti\u1EBFn \u0111\u1ED9",B=!0),{...b,statusKey:w,statusCls:M,statusLabel:$,needsRemind:B}}),U=D.filter(b=>b.needsRemind),L=e.courseStudioProgressNeedsRemindOnly?U:D,T=D.map(b=>b.avgScore).filter(b=>b!==null&&Number.isFinite(b)),A=T.length>0?T.reduce((b,w)=>b+w,0)/T.length:null;return{allRows:D,visibleRows:L,needsRemindRows:U,classOptions:r,activeClassFilter:c,kpi:{total:D.length,inProgress:D.filter(b=>b.overallPct>0).length,notStarted:D.filter(b=>b.overallPct===0).length,avgScore:A}}}function bo(t,n){if(!n||n.length===0){_("Ch\u01B0a c\xF3 d\u1EEF li\u1EC7u h\u1ECDc sinh \u0111\u1EC3 xu\u1EA5t file.","warning");return}const i="\uFEFF"+[["MaHS","HoTen","Lop","DangHocO","TienDo(%)","DiemTB","TrangThai"],...n.map(u=>[u.student.code||"",u.student.name||"",u.student.className||"",u.currentLesson,`${u.overallPct}%`,u.avgScore!==null&&Number.isFinite(u.avgScore)?Je(u.avgScore):"\u2013",u.statusLabel])].map(u=>u.map(l=>`"${String(l).replace(/"/g,'""')}"`).join(",")).join(`
`),s=new Blob([i],{type:"text/csv;charset=utf-8;"}),r=document.createElement("a");r.href=URL.createObjectURL(s);const c=String(t?.title||"khoa_hoc").toLowerCase().replace(/[^a-z0-9]+/gi,"_").replace(/^_+|_+$/g,"").slice(0,40)||"khoa_hoc";r.download=`tien_do_${c}.csv`,r.click(),setTimeout(()=>{try{URL.revokeObjectURL(r.href)}catch{}},1e3),_("\u0110\xE3 xu\u1EA5t b\u1EA3ng ti\u1EBFn \u0111\u1ED9 h\u1ECDc sinh (.csv)!","success")}async function vo({courseId:t,studentCodes:n,message:a,reason:i}){if(Bn||!t||!Array.isArray(n)||n.length===0)return null;Bn=!0;try{const s=await fetch("/api/course/remind",{method:"POST",headers:Ce({"Content-Type":"application/json"}),body:JSON.stringify({courseId:t,studentCodes:n,message:String(a||"").trim(),reason:String(i||"").trim()})}),r=await s.json().catch(()=>({}));return!s.ok||!r.ok?(_(r.error||"Kh\xF4ng th\u1EC3 g\u1EEDi nh\u1EAFc nh\u1EDF. Vui l\xF2ng th\u1EED l\u1EA1i.","error"),null):(e.data&&(e.data.courseReminders=Array.isArray(r.courseReminders)?r.courseReminders:e.data.courseReminders||[]),_(`\u0110\xE3 g\u1EEDi nh\u1EAFc nh\u1EDF t\u1EDBi ${r.sentCount||n.length} h\u1ECDc sinh!`,"success"),C(),r)}catch{return _("L\u1ED7i k\u1EBFt n\u1ED1i khi g\u1EEDi nh\u1EAFc nh\u1EDF.","error"),null}finally{Bn=!1}}function Fi(t,n){if(!t||!Array.isArray(n)||n.length===0){_("Kh\xF4ng c\xF3 h\u1ECDc sinh n\xE0o c\u1EA7n nh\u1EAFc nh\u1EDF.","info");return}const a=n.length>1,i=n[0],s=a?`C\xF4 Mai nh\u1EAFc c\xE1c em ti\u1EBFp t\u1EE5c ho\xE0n th\xE0nh b\xE0i h\u1ECDc v\xE0 \u0111\u1EC1 thi trong kh\xF3a "${t.title}" nh\xE9!`:`C\xF4 Mai nh\u1EAFc ${i.student.name} (${i.statusLabel.toLowerCase()}) ti\u1EBFp t\u1EE5c ho\xE0n th\xE0nh b\xE0i h\u1ECDc trong kh\xF3a "${t.title}" nh\xE9!`,r=n.slice(0,6).map(m=>`<span class="cadmin-chip is-muted">${d(m.student.name)} (${d(m.student.code)})</span>`).join(""),c=n.length>6?`<span class="cadmin-chip is-muted">+${n.length-6} h\u1ECDc sinh kh\xE1c</span>`:"";$e(a?`G\u1EEDi nh\u1EAFc nh\u1EDF (${n.length} h\u1ECDc sinh)`:`Nh\u1EAFc nh\u1EDF ${i.student.name}`,`
        <div class="cadmin-shell cadmin-modal-scope cadmin-remind-modal">
          <div>
            <div class="text-xs font-bold uppercase tracking-wider text-ink-muted mb-2">Ng\u01B0\u1EDDi nh\u1EADn (${n.length})</div>
            <div class="flex flex-wrap gap-1.5">${r}${c}</div>
          </div>
          <div class="cadmin-field">
            <label for="cadmin-remind-message" class="cadmin-field-label">L\u1EDDi nh\u1EAFn g\u1EEDi h\u1ECDc sinh</label>
            <textarea id="cadmin-remind-message" class="cadmin-textarea" rows="3">${d(s)}</textarea>
          </div>
          <div class="flex flex-wrap items-center justify-end gap-2.5 pt-2">
            <button type="button" id="btn-cadmin-remind-cancel" class="cadmin-btn-outline cadmin-btn-sm">H\u1EE7y</button>
            <button type="button" id="btn-cadmin-confirm-remind" class="cadmin-btn-primary cadmin-btn-sm">
              G\u1EEDi nh\u1EAFc nh\u1EDF (${n.length})
            </button>
          </div>
        </div>
      `,"max-w-lg");const u=document.getElementById("btn-cadmin-remind-cancel");u&&(u.onclick=ie);const l=document.getElementById("btn-cadmin-confirm-remind");l&&(l.onclick=async()=>{l.disabled=!0,l.textContent="\u0110ang g\u1EEDi...";const m=document.getElementById("cadmin-remind-message"),h=m?m.value.trim():s,f=n.map(g=>g.student.code).filter(Boolean),y=a?"C\u1EA7n nh\u1EAFc nh\u1EDF ti\u1EBFn \u0111\u1ED9":i.statusLabel;ie(),await vo({courseId:t.id,studentCodes:f,message:h,reason:y})})}function Ba(){const t=e.courseStudioItemDraft;if(!t)return;const n=t.type||"lecture",a=Zt(n),i=String(t.title||"").trim()||"Ch\u01B0a \u0111\u1EB7t t\xEAn m\u1EE5c",s=La(t),r=document.getElementById("cadmin-preview-icon");r&&(r.className=`cadmin-item-icon is-${n}`,r.innerHTML=Ma(n));const c=document.getElementById("cadmin-preview-title");c&&(c.textContent=i);const u=document.getElementById("cadmin-preview-meta");u&&(u.textContent=s);const l=document.getElementById("cadmin-preview-badge");l&&(l.className=`cadmin-chip is-${n}`,l.textContent=a);const m=document.getElementById("cadmin-crumb-item-title");m&&(m.textContent=i);const h=document.getElementById("cadmin-step1-summary");h&&(h.textContent=`${a} \xB7 ${i}`);const f=document.getElementById("cadmin-step2-summary");f&&(f.textContent=s);const y=document.getElementById("cadmin-step3-summary");y&&(y.textContent=Pi(t));const g=document.getElementById("cadmin-step4-summary");g&&(g.textContent=`${t.visible!==!1?"Hi\u1EC3n th\u1ECB":"\u0110ang \u1EA9n"} \xB7 ${t.required!==!1?"B\u1EAFt bu\u1ED9c":"T\u1EF1 ch\u1ECDn"}`)}function oe(){const t=e.courseStudioDraft;if(!t)return;const n=document.getElementById("cadmin-info-title")||document.getElementById("cstudio-info-title")||document.getElementById("cstudio-title-input");n&&(t.title=n.value);const a=document.getElementById("cadmin-info-desc")||document.getElementById("cstudio-info-desc");a&&(t.subtitle=a.value);const i=document.getElementById("cadmin-info-instructor")||document.getElementById("cstudio-info-instructor");i&&(t.instructorName=i.value.trim()||"C\xF4 Mai Hu\u1EF3nh");const s=document.getElementById("cadmin-week-label")||document.getElementById("cstudio-week-label");s&&(t.weekLabel=s.value);const r=document.getElementById("cadmin-weekly-schedule")||document.getElementById("cstudio-weekly-schedule");r&&(t.weeklySchedule=r.value);const c=document.getElementById("cadmin-meet-url")||document.getElementById("cstudio-meet-url");c&&(t.meetUrl=c.value.trim());const u=document.getElementById("cadmin-grading-scale"),l=document.getElementById("cadmin-grading-pass"),m=document.getElementById("cadmin-grading-attempts"),h=document.getElementById("cadmin-grading-due-days"),f=document.getElementById("cadmin-grading-late");if(u||l||m||h||f){if(t.gradingPolicy=t.gradingPolicy||{scale:10,passScore:5,defaultMaxAttempts:2,defaultDueDays:7,latePolicy:"allow",configured:!1},u){const x=Number(u.value);Number.isFinite(x)&&x>0&&(t.gradingPolicy.scale=x)}if(l){const x=Number(l.value);Number.isFinite(x)&&x>=0&&(t.gradingPolicy.passScore=x)}if(m){const x=parseInt(m.value,10);Number.isFinite(x)&&x>=0&&(t.gradingPolicy.defaultMaxAttempts=x)}if(h){const x=parseInt(h.value,10);Number.isFinite(x)&&x>=0&&(t.gradingPolicy.defaultDueDays=x)}f&&(t.gradingPolicy.latePolicy=f.value||"allow")}const y=document.getElementById("cadmin-publish-open-at"),g=document.getElementById("cadmin-publish-close-at");if((y||g)&&(t.publishSettings=t.publishSettings||{mode:"immediate",openAt:"",closeAt:"",allowPreviewBeforeOpen:!1,showInCatalog:!0},y&&(t.publishSettings.openAt=y.value||""),g&&(t.publishSettings.closeAt=g.value||"")),e.courseStudioItemDraft){const x=e.courseStudioItemDraft,E=document.getElementById("cadmin-item-title")||document.getElementById("cstudio-item-title");E&&(x.title=E.value);const D=document.getElementById("cadmin-item-questions")||document.getElementById("cstudio-item-questions");if(D){const M=parseInt(D.value,10);x.questionCount=Number.isFinite(M)&&M>=0?M:0}const U=document.getElementById("cadmin-item-duration")||document.getElementById("cstudio-item-duration");U&&(x.duration=U.value);const L=document.getElementById("cadmin-item-exam-select")||document.getElementById("cstudio-item-exam-select");L&&(x.examId=L.value);const T=document.getElementById("cadmin-item-due")||document.getElementById("cstudio-item-due");T&&(x.dueDate=T.value);const A=document.getElementById("cadmin-item-attempts")||document.getElementById("cstudio-item-attempts");if(A){const M=parseInt(A.value,10);x.maxAttempts=Number.isFinite(M)&&M>=0?M:0}const b=document.getElementById("cadmin-item-url")||document.getElementById("cstudio-item-url");b&&(x.url=b.value.trim());const w=document.getElementById("cadmin-item-content")||document.getElementById("cstudio-item-content");w&&(x.rawContent=w.value,x.content=Jt(w.value))}}async function ye({publish:t=!1,unpublish:n=!1,silent:a=!1,nextView:i=null}={}){if(fe||!e.courseStudioDraft)return!1;oe(),e.courseStudioView==="item_editor"&&ji();const s=e.courseStudioDraft,r=String(s.title||"").trim();if(!r){if(a)return!1;e.courseFormError="Vui l\xF2ng nh\u1EADp T\xEAn kh\xF3a h\u1ECDc tr\u01B0\u1EDBc khi l\u01B0u.",e.courseStudioView="info",C();const g=document.getElementById("cadmin-info-title")||document.getElementById("cstudio-title-input");return g&&g.focus(),!1}s.title=r,t?s.status="published":n&&(s.status="draft"),Ta(s),e.data.courses=Array.isArray(e.data.courses)?e.data.courses:[];const c=e.data.courses.slice(),u=ge(JSON.parse(JSON.stringify(s)));Ta(u);const l=Ne(),h=Ye(u.targetClass).filter(g=>!l.some(x=>x.toUpperCase()===g.toUpperCase()));if(h.length>0){e.data.classInfo=e.data.classInfo||{};const g=[...l,...h];e.data.classInfo.classes=g,e.data.classes=[...g]}const f=e.data.courses.findIndex(g=>g.id===(e.courseEditingId||u.id));f>=0?e.data.courses[f]=u:e.data.courses.push(u),fe=!0,e.courseFormError="",a||C();const y=await Ee(!0);return fe=!1,y?(e.courseEditingId=u.id,e.courseStudioDraft=ge(JSON.parse(JSON.stringify(u))),i&&(e.courseStudioView=i),e.courseStudioView==="item_editor"&&Dt(),K(),C(),a||_(t?"\u0110\xE3 xu\u1EA5t b\u1EA3n kh\xF3a h\u1ECDc cho h\u1ECDc sinh!":n?"\u0110\xE3 chuy\u1EC3n kh\xF3a h\u1ECDc v\u1EC1 B\u1EA3n nh\xE1p.":"\u0110\xE3 l\u01B0u thay \u0111\u1ED5i kh\xF3a h\u1ECDc!","success"),!0):(e.data.courses=c,e.courseFormError="Kh\xF4ng th\u1EC3 l\u01B0u kh\xF3a h\u1ECDc l\xEAn m\xE1y ch\u1EE7. Vui l\xF2ng th\u1EED l\u1EA1i.",C(),!1)}function On(){Hn(),e.courseStudioDraft=ge({id:`course-${Date.now()}`,title:"",subtitle:"",targetClass:"",status:"draft",weeklySchedule:"",weekLabel:"",meetUrl:"",instructorName:e.currentUser?.name||"C\xF4 Mai Hu\u1EF3nh",rating:"5,0",ratingCount:0,coverImage:"",gradient:"from-rose-600 to-red-700",progress:0,gradingPolicy:{scale:10,passScore:5,defaultMaxAttempts:2,defaultDueDays:7,latePolicy:"allow",configured:!1},publishSettings:{mode:"immediate",openAt:"",closeAt:"",allowPreviewBeforeOpen:!1,showInCatalog:!0},units:[],schedule:[],lessons:[]}),Ta(e.courseStudioDraft),e.courseStudioView="info",e.courseStudioReturnView="hub",e.courseStudioTopicIdx=0,e.courseStudioExpandedUnits={},e.courseStudioSelectedUnitIdx=-1,e.courseStudioSelectedItemIdx=-1,Dt(),e.courseSubTab="editor",e.courseJourneyCourseId=null,K(),C()}function Qt(t,n={}){const a=(e.data?.courses||[]).find(u=>u.id===t);if(!a)return;Hn();const i=ge(JSON.parse(JSON.stringify(a)));e.courseEditingId=i.id,e.courseStudioDraft=i;const s=i.units.findIndex(u=>(u.items||[]).length>0),r=s>=0?s:0,c={};i.units[r]&&(c[i.units[r].id]=!0),e.courseStudioView=n.view||"hub",e.courseStudioReturnView="hub",e.courseStudioTopicIdx=r,e.courseStudioExpandedUnits=c,e.courseStudioSelectedUnitIdx=r,e.courseStudioSelectedItemIdx=0,Dt(),e.courseSubTab="editor",e.courseJourneyCourseId=null,n.silent||(K(),C())}function Oi(t,n,{isNew:a=!1}={}){const i=e.courseStudioDraft;!i||!i.units?.[t]?.items?.[n]||(e.courseStudioTopicIdx=t,e.courseStudioSelectedUnitIdx=t,e.courseStudioSelectedItemIdx=n,e.courseStudioEditorStep=1,e.courseStudioIsNewItem=!!a,Dt(),e.courseStudioView="item_editor",K(),C())}function Yt(t,n,a,i){const s=e.courseStudioDraft;if(!s||!Array.isArray(s.units))return!1;const r=s.units[t],c=s.units[a];if(!r||!c||n<0||n>=r.items.length||i<0||i>=c.items.length||t===a&&n===i)return!1;const u=e.courseStudioSelectedUnitIdx>=0&&e.courseStudioSelectedItemIdx>=0?s.units[e.courseStudioSelectedUnitIdx]?.items[e.courseStudioSelectedItemIdx]:null,[l]=r.items.splice(n,1);return c.items.splice(i,0,l),u&&s.units.forEach((m,h)=>{const f=m.items.indexOf(u);f>=0&&(e.courseStudioSelectedUnitIdx=h,e.courseStudioSelectedItemIdx=f)}),Dt(),C(),ye({publish:!1,silent:!0}),!0}function en(t,n){const a=e.courseStudioDraft;if(!a||!Array.isArray(a.units)||t<0||n<0||t>=a.units.length||n>=a.units.length||t===n)return!1;const i=a.units[e.courseStudioTopicIdx]||null,[s]=a.units.splice(t,1);if(a.units.splice(n,0,s),i){const r=a.units.indexOf(i);r>=0&&(e.courseStudioTopicIdx=r,e.courseStudioSelectedUnitIdx=r)}return Dt(),C(),ye({publish:!1,silent:!0}),!0}function yo(t=0,n="ENGLISH 12"){const a=`${Math.max(0,Math.min(100,Math.round(Number(t)||0)))}%`,i=String(n||"ENGLISH 12").trim().slice(0,14).toUpperCase();return`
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
    `}function xo(){return`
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
    `}function ko(t){if(e.currentUser?.role==="teacher"){Qt(t);return}const n=(e.data?.courses||[]).find(i=>i.id===t),a=n?ge(n):null;if(a){if(e.courseJourneyCourseId=a.id,e.courseJourneyTab="journey",e.courseJourneySelectedDay=null,!e.courseJourneyExpandedUnits[a.id]){const i=a.units.filter(c=>c&&c.visible!==!1),r=i.find(c=>(c.items||[]).some(u=>u.visible!==!1))||i[0];e.courseJourneyExpandedUnits[a.id]=r?{[r.id]:!0}:{}}e.screen="student",e.studentTab="courses",e.courseJourneyPreviewMode=!1,e.courseJourneyReturnTarget="list",K(),C(),De()}}function wo(t){const n=String(t||"").trim(),a=n.match(/^(.*?)\s*([·–-])\s*([^·–-]+)$/);return a?`${d(a[1])} ${d(a[2])} <span>${d(a[3])}</span>`:d(n)}function So(t){const n=String(t?.title||"ENGLISH").trim();return(n.split(/[·–-]/)[0].trim()||n).slice(0,14)}function Ic(t){return t==="soon"?{cls:"is-soon",label:"S\u1EAEP \u0110I"}:t==="due"?{cls:"is-due",label:"H\u1EA0N N\u1ED8P"}:t==="quiz"?{cls:"is-quiz",label:"KI\u1EC2M TRA"}:{cls:"is-upcoming",label:"S\u1EAEP T\u1EDAI"}}function qi(t){const n=Ae(),a=e.currentUser?.role==="teacher"&&!e.previewingAsStudent?e.currentUser?.code||"COMAI":n?.code||e.currentUser?.code||"",i=Nt(t,null,a),{course:s,cp:r,itemStatusMap:c,resumeTarget:u}=i,l=["journey","handbook"].includes(e.courseJourneyTab)?e.courseJourneyTab:"journey",m=e.data?.teacherAccount?.avatarUrl||"",h=ho(s.instructorName),f=m?`<img src="${d(m)}" alt="${d(s.instructorName)}" />`:d(h),y=So(s),g=e.courseJourneyExpandedUnits[s.id]||{},x=s.units.map((L,T)=>({unit:L,uIdx:T})).filter(({unit:L})=>L&&L.visible!==!1),E=x.find(({unit:L})=>(L.items||[]).some(T=>T.visible!==!1)),D=E?E.uIdx:x[0]?.uIdx??-1;let U="";if(l==="journey"){const L=u?`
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
        `:"",T=x.length===0?'<div class="cjourney-station-card"><p class="text-sm text-ink-muted m-0">C\xF4 Mai \u0111ang chu\u1EA9n b\u1ECB c\xE1c tr\u1EA1m b\xE0i h\u1ECDc cho kh\xF3a n\xE0y.</p></div>':x.map(({unit:A,uIdx:b},w)=>{const M=(A.items||[]).map((P,R)=>({item:P,origIdx:R})).filter(P=>P.item.visible!==!1),$=M.length>0,B=$&&(Object.prototype.hasOwnProperty.call(g,A.id)?!!g[A.id]:b===D),O=$?B?"is-bus":"is-num":"is-lock",V=$?B?k.bus:String(w+1):k.lock;let G=0;const q={lecture:0,document:0,exam:0,link:0};M.forEach(({item:P})=>{c[P.id]?.completed&&(G+=1),q[P.type]=(q[P.type]||0)+1});const j=[];q.lecture>0&&j.push(`${q.lecture} b\xE0i gi\u1EA3ng`),q.document>0&&j.push(`${q.document} t\xE0i li\u1EC7u`),q.exam>0&&j.push(`${q.exam} \u0111\u1EC1 thi`),q.link>0&&j.push(`${q.link} li\xEAn k\u1EBFt`);const H=$?`\u0110\xE3 d\xF9ng ${G}/${M.length} v\xE9${j.length?` \xB7 ${j.join(" \xB7 ")}`:""}`:"S\u1EAFp m\u1EDF \xB7 c\xF4 Mai \u0111ang chu\u1EA9n b\u1ECB";let F="";return $&&B?F=M.map(({item:P,origIdx:R})=>{const z=c[P.id]||{pct:0,completed:!1,score:null},ne=P.type==="document"?"is-doc":P.type==="lecture"?"is-lecture":P.type==="link"?"is-link":"is-exam",Q=[Zt(P.type)];P.type==="exam"&&P.questionCount>0&&Q.push(`${P.questionCount} c\xE2u`),P.duration&&Q.push(P.duration);const se=!z.completed&&z.pct>0&&z.pct<100?z.pct:P.type==="exam"&&z.score!==null?100:0;let te='<span class="cjourney-stamp is-new"><span>M\u1EDAI</span></span>';return P.type==="exam"&&z.score!==null&&Number.isFinite(z.score)?te=`<span class="cjourney-stamp is-score"><span>${d(Je(z.score))}</span><small style="font-size:0.54rem;font-weight:800;">\u0110I\u1EC2M</small></span>`:z.completed||z.pct>=100?te='<span class="cjourney-stamp is-done"><span>XONG</span></span>':z.pct>0&&(te=`<span class="cjourney-stamp is-progress"><span>${Math.round(z.pct)}%</span></span>`),`
                        <button
                          type="button"
                          data-open-journey-item="${b}:${R}"
                          class="cjourney-ticket cursor-pointer"
                        >
                          <span class="cjourney-ticket-stub ${ne}" aria-hidden="true">
                            ${po(P.type)}
                          </span>
                          <span class="cjourney-ticket-body">
                            <span class="cjourney-ticket-title">${d(P.title)}</span>
                            <span class="cjourney-ticket-meta">${d(Q.join(" \xB7 "))}</span>
                            ${se>0?`<span class="cjourney-ticket-bar" aria-hidden="true"><span class="cjourney-ticket-bar-fill" style="width:${se}%"></span></span>`:""}
                          </span>
                          ${te}
                        </button>
                      `}).join(""):$&&(F=`<div class="cjourney-mini-stamps">${M.slice(0,12).map(({item:R})=>{const z=c[R.id]||{pct:0,completed:!1,score:null};return`<span class="cjourney-mini-stamp ${R.type==="exam"&&z.score!==null?"is-score":z.completed||z.pct>=100?"is-done":z.pct>0?"is-progress":""}" title="${d(R.title)}"></span>`}).join("")}</div>`),`
                  <article class="cjourney-station">
                    <span class="cjourney-station-node ${O}" aria-hidden="true">${V}</span>
                    <div class="cjourney-station-card">
                      <button
                        type="button"
                        ${$?`data-toggle-journey-station="${b}"`:"disabled"}
                        class="cjourney-station-head ${$?"cursor-pointer":""}"
                        aria-expanded="${$?String(B):"false"}"
                      >
                        <span class="min-w-0 flex-1">
                          <span class="block text-xs font-extrabold uppercase tracking-wider" style="color: var(--color-accent);">TR\u1EA0M ${w+1}</span>
                          <span class="block text-base font-extrabold font-display mt-0.5" style="color: var(--color-ink);">${d(A.title)}</span>
                          <span class="block text-xs font-semibold mt-0.5" style="color: var(--color-muted);">${d(H)}</span>
                        </span>
                        ${$?`<span class="shrink-0" style="color: var(--color-muted);">${B?k.chevronUp:k.chevronDown}</span>`:""}
                      </button>
                      ${F}
                    </div>
                  </article>
                `}).join("");U=`
        ${L}
        <h2 class="cjourney-section-title">C\xE1c tr\u1EA1m tr\xEAn h\xE0nh tr\xECnh</h2>
        <div class="cjourney-timeline">
          ${T}
        </div>
      `}else{const L=_i(s),T=["#e11d48","#f59e0b","#10b981","#2563eb"],A=L.slice(0,4).map((w,M)=>`<span class="cjourney-passenger-chip" style="background-color:${T[M%T.length]};" title="${d(w.name)}">${d(ht(w.name))}</span>`).join(""),b=L.length>4?`<span class="cjourney-passenger-chip" style="background-color: var(--color-primary-dark, #7f1d1d);">+${L.length-4}</span>`:"";U=`
        <section class="cjourney-passport-card" aria-label="H\u1ED9 chi\u1EBFu h\u1ECDc t\u1EADp">
          <div class="text-xs font-extrabold uppercase tracking-widest opacity-80">H\u1ED8 CHI\u1EBEU H\u1ECCC T\u1EACP</div>
          <h2 class="text-lg sm:text-xl font-black font-display mt-1 mb-0 text-white">${d(s.title)}</h2>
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
              <span class="text-base font-black leading-none">${i.avgScore!==null?d(Je(i.avgScore)):"\u2013"}</span>
              <span class="text-[10px] font-extrabold mt-1">\u0110I\u1EC2M TB</span>
            </div>
          </div>
        </section>

        <div class="cjourney-notebook-card">
          ${d(s.subtitle||"Kh\xF3a h\u1ECDc ti\u1EBFng Anh b\xE1m s\xE1t ch\u01B0\u01A1ng tr\xECnh v\xE0 c\u1EA5u tr\xFAc \u0111\u1EC1 thi THPT. M\u1ED7i tr\u1EA1m (Unit) g\u1ED3m b\xE0i gi\u1EA3ng t\u1EEB v\u1EF1ng, ng\u1EEF ph\xE1p, t\xE0i li\u1EC7u, tr\xF2 ch\u01A1i luy\u1EC7n t\u1EADp v\xE0 \u0111\u1EC1 thi ch\u1EA5m \u0111i\u1EC3m t\u1EF1 \u0111\u1ED9ng.")}
        </div>

        <div class="cjourney-passengers-card">
          <div class="min-w-0">
            <div class="text-xs font-extrabold uppercase tracking-wider mb-2" style="color: var(--color-accent);">H\xC0NH KH\xC1CH C\xD9NG CHUY\u1EBEN</div>
            <div class="cjourney-avatar-stack">
              ${L.length>0?A+b:'<span class="text-xs font-semibold" style="color: var(--color-muted);">\u0110ang c\u1EADp nh\u1EADt danh s\xE1ch l\u1EDBp</span>'}
            </div>
          </div>
          <div class="text-xs sm:text-sm font-extrabold tabular-nums" style="color: var(--color-ink);">
            ${d(s.title)} \xB7 ${L.length} h\u1ECDc sinh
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
              <button type="button" id="btn-journey-bookmark" class="cjourney-round-btn ${r.bookmarked?"is-bookmarked":""} cursor-pointer" aria-label="\u0110\xE1nh d\u1EA5u kh\xF3a h\u1ECDc" aria-pressed="${r.bookmarked?"true":"false"}">
                ${r.bookmarked?k.bookmarkFilled:k.bookmark}
              </button>
            </div>

            <span class="cjourney-badge-pill">H\xE0nh tr\xECnh h\u1ECDc t\u1EADp</span>
            <h1 class="cjourney-hero-title">${wo(s.title)}</h1>
            <div class="cjourney-hero-sub">
              <span class="cjourney-avatar-hm">${f}</span>
              <span>${d(s.instructorName)} d\u1EABn \u0111\u01B0\u1EDDng \xB7 ${i.totalItems} b\xE0i h\u1ECDc</span>
            </div>

            <div class="cjourney-hero-svg-wrap">
              ${yo(i.overallPct,y)}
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

          ${U}
        </div>
        <div class="cjourney-footer-wave">
          ${xo()}
        </div>
      </div>
    `}function qn(){return e.currentUser?.role==="teacher"&&e.teacherTab==="courses"&&e.courseSubTab==="editor"&&e.courseStudioView==="preview"}function $o({url:t,title:n="",fileName:a="",isDocx:i=!1,isText:s=!1,viewerIdPrefix:r="journey"}){const c=String(n||a||"Xem tr\u01B0\u1EDBc t\xE0i li\u1EC7u").trim(),u=i?document.getElementById(`${r}-docx-viewer`):s?document.getElementById(`${r}-text-viewer`):null;let l="";if(i&&u){const g=u.cloneNode(!0);g.querySelectorAll("section.docx").forEach(x=>{x.style.zoom="1"}),l=`<div class="docx-wrap">${g.innerHTML}</div>`}else if(s&&u)l=`<pre class="text-wrap">${d(u.textContent||"")}</pre>`;else if(t){I.open(t,"_blank","noopener,noreferrer")||_("Tr\xECnh duy\u1EC7t \u0111\xE3 ch\u1EB7n c\u1EEDa s\u1ED5 m\u1EDBi. Vui l\xF2ng cho ph\xE9p m\u1EDF tab m\u1EDBi.","warning");return}const m=`<!DOCTYPE html><html lang="vi"><head><meta charset="UTF-8" /><meta name="viewport" content="width=device-width,initial-scale=1.0" /><title>${d(c)}</title><style>*{box-sizing:border-box}body{margin:0;font-family:"Be Vietnam Pro",system-ui,-apple-system,sans-serif;background:#f1f5f9;color:#0f172a}.bar{position:sticky;top:0;z-index:10;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 14px;background:#ffffff;border-bottom:1px solid #e2e8f0}.bar-title{font-weight:800;font-size:14px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.bar-actions{display:flex;gap:8px;flex-shrink:0}.btn{display:inline-flex;align-items:center;justify-content:center;padding:8px 14px;border-radius:9999px;font-size:13px;font-weight:700;text-decoration:none;cursor:pointer;border:1px solid #cbd5e1;background:#fff;color:#0f172a;white-space:nowrap}.btn-primary{background:#155e94;border-color:#155e94;color:#fff}.main{max-width:960px;margin:16px auto;padding:0 12px 40px}.docx-wrap{background:#334155;padding:16px;border-radius:16px;overflow-x:auto;touch-action:pan-x pan-y pinch-zoom}.docx-wrap .docx-wrapper{background:transparent!important;padding:0!important;display:flex;flex-direction:column;align-items:center;gap:14px;width:100%}.docx-wrap section.docx{margin:0 auto!important;box-shadow:0 8px 24px rgba(0,0,0,.22)}.text-wrap{background:#fff;border:1px solid #e2e8f0;border-radius:16px;padding:20px;white-space:pre-wrap;word-break:break-word;font-family:inherit;font-size:15px;line-height:1.7}@media (max-width:640px){.main{margin:10px auto;padding:0 8px 32px}.docx-wrap{padding:10px 6px;border-radius:12px}.text-wrap{padding:14px;font-size:14px}}@media print{.bar{display:none}body{background:#fff}.main{margin:0;padding:0;max-width:none}.docx-wrap{background:#fff;padding:0;overflow:visible}.docx-wrap section.docx{zoom:1!important;box-shadow:none!important}}</style></head><body><div class="bar"><div class="bar-title">${d(c)}</div><div class="bar-actions"><button type="button" class="btn" onclick="window.print()">In</button>${t?`<a class="btn btn-primary" href="${d(t)}" download>T\u1EA3i file g\u1ED1c</a>`:""}</div></div><div class="main">${l}</div><script>(function(){function fit(){var wrap=document.querySelector('.docx-wrap');if(!wrap)return;var pages=wrap.querySelectorAll('section.docx');if(!pages.length)return;var cs=getComputedStyle(wrap);var pad=(parseFloat(cs.paddingLeft)||0)+(parseFloat(cs.paddingRight)||0)+4;var avail=Math.max(220,wrap.clientWidth-pad);pages.forEach(function(p){p.style.zoom='1';var w=p.offsetWidth||794;if(w>avail){p.style.zoom=String(Math.max(0.25,Math.min(1,avail/w)));}});}if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',fit);}else{fit();}window.addEventListener('resize',fit);setTimeout(fit,80);})();<\/script></body></html>`,h=new Blob([m],{type:"text/html;charset=utf-8"}),f=URL.createObjectURL(h);if(!I.open(f,"_blank","noopener,noreferrer")){URL.revokeObjectURL(f),_("Tr\xECnh duy\u1EC7t \u0111\xE3 ch\u1EB7n tab m\u1EDBi. Vui l\xF2ng cho ph\xE9p m\u1EDF c\u1EEDa s\u1ED5 b\u1EADt l\xEAn.","warning");return}setTimeout(()=>URL.revokeObjectURL(f),6e4)}function Ri({url:t,fileName:n="",fileType:a="",title:i="",isDrive:s=!1,isWebLink:r=!1,viewerIdPrefix:c="journey",showDownloadAlways:u=!1}){const l=String(t||"").trim();if(!l)return{html:"",hasPreview:!1,isDocx:!1,isText:!1};const m=String(a||"").trim().toUpperCase(),h=String(n||"").trim().toLowerCase(),f=l.toLowerCase(),y=w=>w.test(f)||h&&w.test(h),g=m==="DOCX"||y(/\.docx(\?|$|#)/i),x=m==="PDF"||y(/\.pdf(\?|$|#)/i),E=["PNG","JPG","JPEG","WEBP","GIF"].includes(m)||y(/\.(png|jpe?g|webp|gif)(\?|$|#)/i),D=["MP3","WAV","OGG","M4A","AAC"].includes(m)||y(/\.(mp3|wav|ogg|m4a|aac)(\?|$|#)/i),U=["MP4","WEBM","MOV"].includes(m)||y(/\.(mp4|webm|mov)(\?|$|#)/i),L=["TXT","MD","CSV"].includes(m)||y(/\.(txt|md|csv)(\?|$|#)/i),T=["DOC","XLS","XLSX","PPT","PPTX"].includes(m)||y(/\.(doc|xlsx?|pptx?)(\?|$|#)/i);let A="",b=!1;if(r)b=!0,A+=`
        <div class="drive-embed-stage">
          <iframe src="${d(l)}" sandbox="allow-scripts allow-same-origin allow-forms allow-popups" referrerpolicy="no-referrer" class="drive-embed-iframe bg-white"></iframe>
        </div>
        <div class="p-3.5 rounded-2xl border border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
          <div class="flex items-center gap-2 min-w-0">
            <span class="px-2 py-0.5 rounded-md font-extrabold bg-sky-100 text-sky-900">WEB</span>
            <span class="font-mono truncate">${d($a(l))}</span>
          </div>
          <a href="${d(l)}" target="_blank" rel="noopener noreferrer" class="btn-cobalt w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2 rounded-full text-xs font-bold shrink-0">
            M\u1EDF trong tab m\u1EDBi
          </a>
        </div>
        <p class="text-[11px] text-ink-muted">N\u1EBFu trang web \u0111\xEDch ch\u1EB7n nh\xFAng xem tr\u01B0\u1EDBc, em b\u1EA5m <b>M\u1EDF trong tab m\u1EDBi</b> \u0111\u1EC3 xem \u0111\u1EA7y \u0111\u1EE7 nh\xE9.</p>
      `;else if(s){const w=co(l);w&&(b=!0,A+=`<div class="drive-embed-stage"><iframe src="${d(w)}" allow="autoplay; fullscreen" allowfullscreen class="drive-embed-iframe"></iframe></div>`),A+=`
        <div class="p-3.5 rounded-2xl border border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
          <div class="flex items-center gap-2 min-w-0">
            ${k.googleDrive}
            <span class="font-mono truncate">${d(Li(l))}</span>
          </div>
          <a href="${d(l)}" target="_blank" rel="noopener noreferrer" class="btn-cobalt w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2 rounded-full text-xs font-bold shrink-0">
            M\u1EDF tr\xEAn Google Drive
          </a>
        </div>
      `}else{if(D)b=!0,A+=`<audio controls class="w-full max-w-full"><source src="${d(l)}" /></audio>`;else if(U)b=!0,A+=`<video controls playsinline preload="metadata" class="w-full aspect-video max-h-[46dvh] sm:max-h-[52dvh] rounded-2xl border border-slate-200 bg-black object-contain"><source src="${d(l)}" /></video>`;else if(x){b=!0;const w=l.includes("#")?l:`${l}#navpanes=0&view=FitH`;A+=`<iframe src="${d(w)}" class="w-full h-[42dvh] sm:h-[48dvh] rounded-2xl border border-slate-200 bg-white"></iframe>`}else if(E)b=!0,A+=`<img src="${d(l)}" class="max-w-full max-h-[42dvh] sm:max-h-[48dvh] mx-auto rounded-2xl border border-slate-200 object-contain" alt="${d(i||n||"H\xECnh \u1EA3nh \u0111\xEDnh k\xE8m")}" />`;else if(g)b=!0,A+=`
          <div id="${d(c)}-docx-viewer" class="docx-pdf-frame w-full h-[42dvh] sm:h-[48dvh] rounded-2xl border border-slate-200 overflow-y-auto overflow-x-auto">
            <div class="p-6 text-xs font-semibold text-slate-300 text-center">\u0110ang m\u1EDF t\xE0i li\u1EC7u Word theo b\u1ED1 c\u1EE5c trang g\u1ED1c...</div>
          </div>
        `;else if(L)b=!0,A+=`
          <pre id="${d(c)}-text-viewer" class="whitespace-pre-wrap break-words font-sans text-sm bg-slate-50 border border-slate-200 rounded-2xl p-4 max-h-[42dvh] sm:max-h-[48dvh] overflow-y-auto text-ink-navy leading-relaxed">\u0110ang t\u1EA3i n\u1ED9i dung t\xE0i li\u1EC7u...</pre>
        `;else if(T&&/^https:/i.test(I.location.protocol)){b=!0;const w=new URL(l,I.location.href).href,M=`https://docs.google.com/gview?embedded=true&url=${encodeURIComponent(w)}`;A+=`<iframe src="${d(M)}" class="w-full h-[42dvh] sm:h-[48dvh] rounded-2xl border border-slate-200 bg-white"></iframe>`}if(b||u){const w=g||L,M=T&&/^https:/i.test(I.location.protocol)?`https://docs.google.com/gview?url=${encodeURIComponent(new URL(l,I.location.href).href)}`:l,$=w?`<button type="button" id="${d(c)}-open-new-tab" class="btn-quiet flex-1 sm:flex-none min-h-[40px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full text-xs font-bold cursor-pointer">M\u1EDF tab m\u1EDBi</button>`:`<a href="${d(M)}" target="_blank" rel="noopener noreferrer" class="btn-quiet flex-1 sm:flex-none min-h-[40px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full text-xs font-bold">M\u1EDF tab m\u1EDBi</a>`;A+=`
          <div class="flex flex-wrap items-center justify-between gap-2 pt-1">
            ${n?`<div class="inline-flex items-center gap-2 min-w-0 text-xs font-bold text-ink-muted max-w-full">
                    ${k.linkChain}
                    <span class="truncate">${d(n)}</span>
                  </div>`:"<span></span>"}
            <div class="flex flex-wrap items-center gap-2 w-full sm:w-auto">
              ${$}
              <a href="${d(l)}" download class="btn-cobalt flex-1 sm:flex-none min-h-[40px] inline-flex items-center justify-center gap-2 px-5 py-2 rounded-full text-xs font-bold">T\u1EA3i file g\u1ED1c v\u1EC1 m\xE1y</a>
            </div>
          </div>
        `}else A+=`
          <div class="p-3.5 rounded-2xl border border-slate-200 flex flex-wrap items-center justify-between gap-2">
            <div class="inline-flex items-center gap-2 min-w-0 text-xs font-bold text-ink-navy">
              ${k.linkChain}
              <span class="truncate">${d(n||l)}</span>
            </div>
            <a href="${d(l)}" target="_blank" rel="noopener noreferrer" class="course-modal-attach-link min-h-[44px] px-4 py-2 rounded-full text-xs font-bold inline-flex items-center justify-center shrink-0">
              ${n?"M\u1EDF t\u1EC7p \u0111\xEDnh k\xE8m \u2197":"M\u1EDF li\xEAn k\u1EBFt \u2197"}
            </a>
          </div>
        `}return{html:A,hasPreview:b,isDocx:g,isText:L}}function Vi({url:t,title:n="",fileName:a="",isDocx:i=!1,isText:s=!1,viewerIdPrefix:r="journey"}){const c=String(t||"").trim();if(!c)return;const u=document.getElementById(`${r}-open-new-tab`);if(u&&(u.onclick=()=>$o({url:c,title:n,fileName:a,isDocx:i,isText:s,viewerIdPrefix:r})),i){const l=document.getElementById(`${r}-docx-viewer`);if(!l)return;(async()=>{try{await sa();const m=await fetch(c);if(!m.ok)throw new Error(`HTTP ${m.status}`);const h=await m.arrayBuffer();if(!document.body.contains(l))return;if(I.docx&&typeof I.docx.renderAsync=="function"){if(l.innerHTML="",await I.docx.renderAsync(h,l,null,{className:"docx",inWrapper:!0,ignoreWidth:!1,ignoreHeight:!1,ignoreFonts:!1,breakPages:!0,ignoreLastRenderedPageBreak:!1,experimental:!1,trimXmlDeclaration:!0,useBase64URL:!0}),!document.body.contains(l))return;const f=l.querySelectorAll("section.docx");if(f.length){const y=Math.max(200,l.clientWidth-24),g=f[0].offsetWidth||794;if(g>y){const x=Math.max(.28,Math.min(1,y/g));f.forEach(E=>{E.style.zoom=String(x)})}}else l.innerHTML='<div class="p-6 text-xs text-slate-300 text-center">T\xE0i li\u1EC7u kh\xF4ng c\xF3 trang hi\u1EC3n th\u1ECB.</div>'}else if(I.mammoth&&typeof I.mammoth.convertToHtml=="function"){const f=await I.mammoth.convertToHtml({arrayBuffer:h});if(!document.body.contains(l))return;const y=Lr(f.value||"");l.innerHTML=`<div class="p-5 bg-white text-slate-900 text-sm leading-relaxed space-y-2">${y}</div>`}else throw new Error("Tr\xECnh xem trang Word ch\u01B0a s\u1EB5n s\xE0ng.")}catch(m){if(!document.body.contains(l))return;l.innerHTML=`<div class="p-6 text-xs font-semibold text-rose-300 text-center">Kh\xF4ng th\u1EC3 d\u1EF1ng trang xem tr\u01B0\u1EDBc (${d(m.message||"L\u1ED7i \u0111\u1ECDc file")}). Em c\xF3 th\u1EC3 b\u1EA5m n\xFAt t\u1EA3i file g\u1ED1c b\xEAn d\u01B0\u1EDBi.</div>`}})()}else if(s){const l=document.getElementById(`${r}-text-viewer`);if(!l)return;(async()=>{try{const m=await fetch(c);if(!m.ok)throw new Error(`HTTP ${m.status}`);const h=await m.text();document.body.contains(l)&&(l.textContent=h)}catch(m){document.body.contains(l)&&(l.textContent=`Kh\xF4ng th\u1EC3 t\u1EA3i n\u1ED9i dung (${m.message||"L\u1ED7i"}).`)}})()}}function Gi(t,n,a){const i=ge(t),r=i.units[n]?.items?.[a];if(!r)return;const c=qn(),u=jn(i.id),l=Ae(),m=e.currentUser?.role==="teacher"&&!e.previewingAsStudent?e.currentUser?.code||"COMAI":l?.code||"",f=Nt(i,u,m).itemStatusMap[r.id]||{pct:0,completed:!1,score:null};if(r.type==="exam"&&r.examId){const $=(e.data?.exams||[]).find(B=>B.id===r.examId);if($){$e(r.title,`<div class="space-y-4">
            <div class="flex flex-wrap items-center gap-2 text-xs font-bold">
              <span class="meta-pill">\u0110\u1EC1 thi \xB7 ${($.questions||[]).length} c\xE2u</span>
              <span class="meta-pill">${$.durationMinutes||40} ph\xFAt</span>
              ${r.dueDate?`<span class="meta-pill">H\u1EA1n n\u1ED9p: ${d(r.dueDate)}</span>`:""}
              ${f.score!==null&&Number.isFinite(f.score)?`<span class="meta-pill" style="color:var(--color-accent);">\u0110i\u1EC3m g\u1EA7n nh\u1EA5t: ${d(Je(f.score))}/10</span>`:""}
            </div>
            <p class="text-sm text-ink-muted leading-relaxed">${d($.description||r.rawContent||"Nh\u1EA5n B\u1EAFt \u0111\u1EA7u \u0111\u1EC3 v\xE0o ph\xF2ng thi v\xE0 t\u1EF1 \u0111\u1ED9ng ch\u1EA5m \u0111i\u1EC3m.")}</p>
            <div class="flex flex-wrap items-center justify-end gap-2.5 pt-2">
              <button type="button" id="btn-journey-exam-lobby" class="btn-quiet px-4 py-2.5 min-h-[44px] rounded-full text-xs font-bold cursor-pointer">
                Xem th\xF4ng tin &amp; B\u1EA3ng \u0111i\u1EC3m
              </button>
              <button type="button" id="btn-journey-start-exam" class="btn-cobalt px-5 py-2.5 min-h-[44px] rounded-full text-xs font-extrabold cursor-pointer">
                L\xE0m b\xE0i ngay
              </button>
            </div>
          </div>`,"max-w-lg");const B=document.getElementById("btn-journey-start-exam");B&&(B.onclick=()=>{if(c){ie(),_("\u0110ang \u1EDF ch\u1EBF \u0111\u1ED9 xem tr\u01B0\u1EDBc \u2014 kh\xF4ng th\u1EC3 n\u1ED9p b\xE0i thi th\u1EADt.","info");return}e.courseExamReturnContext={courseId:i.id,itemId:r.id},ie(),Rn($.id)});const O=document.getElementById("btn-journey-exam-lobby");O&&(O.onclick=()=>{if(c){ie(),_("\u0110ang \u1EDF ch\u1EBF \u0111\u1ED9 xem tr\u01B0\u1EDBc \u2014 b\u1EA3ng \u0111i\u1EC3m ch\u1EC9 hi\u1EC3n th\u1ECB cho h\u1ECDc sinh.","info");return}e.courseExamReturnContext={courseId:i.id,itemId:r.id},ie(),_t($.id,"info")});return}}const y=r.attachment&&r.attachment.url?r.attachment:null,g=r.url||y?.url||"",x=!!(g&&/^https?:\/\/(drive|docs)\.google\.com\//i.test(g)),E=!!(g&&!x&&At({isHtmlApp:y?.isHtmlApp,fileType:y?.fileType,fileUrl:g})),D=g&&!E?Ri({url:g,fileName:y?.name||"",fileType:y?.fileType||"",title:r.title,isDrive:x,viewerIdPrefix:"journey-item"}):{html:"",hasPreview:!1,isDocx:!1,isText:!1},U=String(r.content||"").replace(/<[^>]+>/g,"").trim(),L=!!U||!D.hasPreview,T=U?r.content:g?E?'<p class="text-xs text-ink-muted italic">Nh\u1EA5n n\xFAt "Ch\u1EA1y \u1EE9ng d\u1EE5ng t\u01B0\u01A1ng t\xE1c" b\xEAn d\u01B0\u1EDBi \u0111\u1EC3 m\u1EDF v\xE0 t\u01B0\u01A1ng t\xE1c tr\u1EF1c ti\u1EBFp.</p>':'<p class="text-xs text-ink-muted italic">Nh\u1EA5n v\xE0o \u0111\u01B0\u1EDDng d\u1EABn b\xEAn d\u01B0\u1EDBi \u0111\u1EC3 m\u1EDF t\xE0i li\u1EC7u h\u1ECDc t\u1EADp.</p>':'<p class="text-xs text-ink-muted italic">C\xF4 Mai s\u1EBD s\u1EDBm b\u1ED5 sung th\xEAm chi ti\u1EBFt cho m\u1EE5c h\u1ECDc n\xE0y.</p>',A=g?E?`<div class="p-3.5 rounded-2xl border border-slate-200 flex flex-wrap items-center justify-between gap-2">
            <div class="inline-flex items-center gap-2 min-w-0 text-xs font-bold text-ink-navy">
              <span class="html-app-badge px-2 py-0.5 rounded-full text-xs font-extrabold shrink-0">HTML APP</span>
              <span class="truncate">${d(y?.name||g)}</span>
            </div>
            <button type="button" id="btn-journey-run-html-app" class="btn-cobalt min-h-[44px] px-4 py-2 rounded-full text-xs font-extrabold inline-flex items-center justify-center shrink-0 cursor-pointer">
              Ch\u1EA1y \u1EE9ng d\u1EE5ng t\u01B0\u01A1ng t\xE1c \u25B6
            </button>
          </div>`:D.html:"";$e(r.title,`<div class="space-y-4 min-w-0">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold">
          <span class="meta-pill">${d(Zt(r.type))}</span>
          <span class="meta-pill">${d(r.duration||"15 ph\xFAt")}</span>
          <span class="meta-pill">${f.completed?"\u0110\xE3 ho\xE0n th\xE0nh (XONG)":f.pct>0?`\u0110ang h\u1ECDc ${Math.round(f.pct)}%`:"M\u1EE5c m\u1EDBi"}</span>
        </div>
        ${L?`<div class="p-4 rounded-2xl border border-slate-200 bg-slate-50 text-sm text-ink-navy leading-relaxed break-words overflow-x-auto">
                ${T}
              </div>`:""}
        ${A}
        ${E&&!f.completed&&!c?`<div class="flex flex-wrap items-center justify-end gap-2 pt-1">
                <button type="button" id="btn-journey-mark-done" class="btn-quiet min-h-[42px] px-4 py-2 rounded-full text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer">
                  ${k.check}
                  <span>\u0110\xE1nh d\u1EA5u \u0111\xE3 ho\xE0n th\xE0nh</span>
                </button>
              </div>`:""}
      </div>`,D.hasPreview?"max-w-3xl":"max-w-2xl"),D.hasPreview&&Vi({url:g,title:r.title,fileName:y?.name||"",isDocx:D.isDocx,isText:D.isText,viewerIdPrefix:"journey-item"}),!c&&!E&&!f.completed&&Pn(i.id,{itemId:r.id,pct:100,completed:!0});const b=document.getElementById("btn-journey-run-html-app");b&&(b.onclick=()=>{if(Es({id:r.id,title:r.title,fileUrl:g,appKey:y?.appKey||Xi({fileUrl:g}),isHtmlApp:!0}),!c){const $=jn(i.id),O=Nt(i,$,m).itemStatusMap[r.id]||{pct:0,completed:!1};!O.completed&&(O.pct||0)<50&&Pn(i.id,{itemId:r.id,pct:50,completed:!1})}});const w=document.getElementById("btn-journey-close-item");w&&(w.onclick=ie);const M=document.getElementById("btn-journey-mark-done");M&&(M.onclick=async()=>{if(c){ie(),_("\u0110ang \u1EDF ch\u1EBF \u0111\u1ED9 xem tr\u01B0\u1EDBc \u2014 kh\xF4ng ghi nh\u1EADn ti\u1EBFn \u0111\u1ED9 h\u1ECDc sinh.","info");return}M.disabled=!0,await Pn(i.id,{itemId:r.id,pct:100,completed:!0}),ie(),_(`\u0110\xE3 \u0111\xE1nh d\u1EA5u XONG: ${r.title}`,"success")})}function Na(){if(Ct||!String(e.materialTitle||"").trim())return!1;const t=e.materialUploadMode;if(t==="file"){if(!me)return!1;const n=ve(me.name);return[".html",".htm",".zip"].includes(n)?!!(ae&&!ae.error&&ae.files?.length):!e.materialStepError}return t==="weblink"?Lt(e.materialWebUrl).valid:t==="drive"?Mt(e.materialDriveUrl).valid:!1}function ve(t){const n=String(t||"").split("/").pop()||"",a=n.lastIndexOf(".");return a>=0?n.slice(a).toLowerCase():""}function Wi(t){const n=ve(t);return ro[n]||"application/octet-stream"}function zi(t){let n=String(t||"").replace(/\\/g,"/").trim();for(;n.startsWith("./");)n=n.slice(2);if(n=n.replace(/^\/+/,"").replace(/\/{2,}/g,"/"),!n||n.length>240||/[\x00-\x1f]/.test(n))return"";const a=n.split("/");return a.some(i=>!i||i==="."||i==="..")?"":a.join("/")}function Co(t,n){if(n)return!0;const a=String(t||"").replace(/\\/g,"/").replace(/^\/+/,"");if(!a)return!0;const i=a.split("/").filter(Boolean);if(i.length===0||i.some(r=>r==="__MACOSX"||r===".git"))return!0;const s=i[i.length-1].toLowerCase();return s===".ds_store"||s==="thumbs.db"}function Ki(t){return new TextEncoder().encode(String(t??""))}function Ji(t){return!t||t.length===0?"":t.length>=2&&t[0]===255&&t[1]===254?new TextDecoder("utf-16le").decode(t.subarray(2)):t.length>=2&&t[0]===254&&t[1]===255?new TextDecoder("utf-16be").decode(t.subarray(2)):new TextDecoder("utf-8").decode(t).replace(/^\uFEFF/,"")}function Zi(t){return String(t||"").replace(/<base\b[^>]*\bhref\s*=\s*(?:"\/(?!\/)[^"]*"|'\/(?!\/)[^']*'|\/(?!\/)[^\s>]*)[^>]*>/gi,"")}function Eo(t){if(!t||t.length===0)return"";const n=8192,a=[];for(let i=0;i<t.length;i+=n){const s=t.subarray(i,i+n);a.push(String.fromCharCode.apply(null,s))}return btoa(a.join(""))}function Io(t,n){const a=String(t||"").split("/").filter(Boolean);a.pop();const i=String(n||"").split("/").filter(Boolean);let s=0;for(;s<a.length&&s<i.length&&a[s]===i[s];)s+=1;const r=a.length-s,c=i.slice(s);return r===0?`./${c.join("/")}`:`${"../".repeat(r)}${c.join("/")}`}function To(t,n,a,i,s=""){const r=ve(n);if(r!==".html"&&r!==".htm"&&r!==".css"&&r!==".js"&&r!==".mjs")return t;const c=s?`${s}/index.html`:"index.html",u=(m,h=n)=>{const f=String(m||"");if(!f.startsWith("/")||f.startsWith("//"))return null;const y=f.match(/^\/([^?#\s"'<>]+)([?#].*)?$/);if(!y)return null;const g=zi(y[1]);if(!g)return null;let x=a.has(g)?g:i.get(g.toLowerCase())||"";if(!x&&s){const E=`${s}/${g}`;x=a.has(E)?E:i.get(E.toLowerCase())||""}return x?`${Io(h,x)}${y[2]||""}`:null};let l=String(t||"").replace(/^\uFEFF/,"");return r===".js"||r===".mjs"?l.replace(/(["'])(\/(?!\/)[^"'\n\r<>]+)\1/g,(m,h,f)=>{const y=u(f,c);return y?`${h}${y}${h}`:m}):(l=l.replace(/url\(\s*(["']?)(\/(?!\/)[^)"'\s]+)\1\s*\)/gi,(m,h,f)=>{const y=u(f);return y?`url(${h}${y}${h})`:m}),l=l.replace(/(@import\s+)(["'])(\/(?!\/)[^"']+)\2/gi,(m,h,f,y)=>{const g=u(y);return g?`${h}${f}${g}${f}`:m}),(r===".html"||r===".htm")&&(l=Zi(l),l=l.replace(/(\b(?:href|src|poster|action|data|data-src|data-href|content)\s*=\s*)(["'])(\/(?!\/)[^"'<>]*)\2/gi,(m,h,f,y)=>{const g=u(y);return g?`${h}${f}${g}${f}`:m}),l=l.replace(/(\bsrcset\s*=\s*)(["'])([^"']*)\2/gi,(m,h,f,y)=>{const g=y.split(",").map(x=>{const E=x.trim();if(!E)return x;const D=E.search(/\s/),U=D===-1?E:E.slice(0,D),L=D===-1?"":E.slice(D),T=u(U);return T?`${T}${L}`:E});return`${h}${f}${g.join(", ")}${f}`}),l=l.replace(/(<script\b[^>]*>)([\s\S]*?)(<\/script>)/gi,(m,h,f,y)=>{const g=f.replace(/(["'])(\/(?!\/)[^"'\n\r<>]+)\1/g,(x,E,D)=>{const U=u(D);return U?`${E}${U}${E}`:x});return`${h}${g}${y}`})),l)}function Ao(t){return[...t].sort((n,a)=>{const i=n.toLowerCase(),s=a.toLowerCase(),r=(u,l)=>{if(l==="index.html")return 0;if(l==="index.htm")return 1;const m=u.split("/").length;if(m===1)return 2;const h=l.split("/").pop();return h==="index.html"||h==="index.htm"?10+m:100+m},c=r(n,i)-r(a,s);return c!==0?c:n.localeCompare(a)})}async function Da(t){if(!t)throw new Error("Kh\xF4ng t\xECm th\u1EA5y file HTML.");if(t.size>Ci)throw new Error(`File "${t.name}" v\u01B0\u1EE3t qu\xE1 gi\u1EDBi h\u1EA1n 10 MB.`);const n=await t.arrayBuffer(),a=new Uint8Array(n);if(a.length===0)throw new Error("File HTML \u0111ang tr\u1ED1ng.");const i=Zi(Ji(a)),s=Ki(i);return{kind:"html",fileName:t.name,files:[{path:"index.html",contentType:"text/html; charset=utf-8",bytes:s}],htmlEntries:["index.html"],entryFile:"index.html",totalBytes:s.length,strippedWrapper:""}}async function Ua(t){if(await sa(),!I.JSZip)throw new Error("Th\u01B0 vi\u1EC7n gi\u1EA3i n\xE9n JSZip ch\u01B0a s\u1EB5n s\xE0ng. Vui l\xF2ng t\u1EA3i l\u1EA1i trang.");let n;try{n=await I.JSZip.loadAsync(t)}catch{throw new Error("Kh\xF4ng th\u1EC3 \u0111\u1ECDc file ZIP. H\xE3y ki\u1EC3m tra file n\xE9n h\u1EE3p l\u1EC7.")}const a=[];n.forEach((T,A)=>{if(Co(T,A.dir))return;const b=zi(T);if(!b){a.push({invalidPath:T,zipObj:A});return}a.push({path:b,zipObj:A})});const i=a.find(T=>T.invalidPath);if(i)throw new Error(`\u0110\u01B0\u1EDDng d\u1EABn kh\xF4ng h\u1EE3p l\u1EC7 trong g\xF3i ZIP: "${i.invalidPath}".`);if(a.length===0)throw new Error("File ZIP kh\xF4ng ch\u1EE9a t\u1EC7p h\u1EE3p l\u1EC7 n\xE0o.");let s=a;const r=[];for(;s.length>0;){const T=new Set(s.map(b=>{const w=b.path.indexOf("/");return w>0?b.path.slice(0,w):""}));if(T.size!==1)break;const A=Array.from(T)[0];if(!A||!s.every(b=>b.path.startsWith(`${A}/`)))break;r.push(A),s=s.map(b=>({...b,path:b.path.slice(A.length+1)}))}const c=r.join("/"),u=new Map;for(const T of s)T.path&&u.set(T.path,T);if(s=Array.from(u.values()),s.length===0)throw new Error("File ZIP kh\xF4ng ch\u1EE9a t\u1EC7p h\u1EE3p l\u1EC7 n\xE0o.");if(s.length>$i)throw new Error(`G\xF3i ZIP c\xF3 ${s.length} t\u1EC7p, v\u01B0\u1EE3t qu\xE1 gi\u1EDBi h\u1EA1n t\u1ED1i \u0111a ${$i} t\u1EC7p.`);for(const T of s){const A=ve(T.path);if(so.has(A))throw new Error(`Lo\u1EA1i file kh\xF4ng \u0111\u01B0\u1EE3c ph\xE9p trong g\xF3i \u1EE9ng d\u1EE5ng: "${T.path}".`)}const l=s.map(T=>T.path).filter(T=>/\.(html?)$/i.test(T));if(l.length===0)throw new Error("G\xF3i ZIP c\u1EA7n c\xF3 \xEDt nh\u1EA5t 1 file .html ho\u1EB7c .htm l\xE0m trang m\u1EDF \u0111\u1EA7u.");const m=Ao(l),h=m[0]||"index.html",f=h.lastIndexOf("/"),y=f>0?h.slice(0,f):"";let g=0;const x=[];for(const T of s){const A=await T.zipObj.async("uint8array");if(A.length>Ci)throw new Error(`T\u1EC7p "${T.path}" (${Be(A.length)}) v\u01B0\u1EE3t qu\xE1 gi\u1EDBi h\u1EA1n 10 MB/file.`);if(g+=A.length,g>no)throw new Error("T\u1ED5ng dung l\u01B0\u1EE3ng gi\u1EA3i n\xE9n c\u1EE7a g\xF3i ZIP v\u01B0\u1EE3t qu\xE1 gi\u1EDBi h\u1EA1n 25 MB.");x.push({path:T.path,contentType:Wi(T.path),bytes:A})}const E=new Set(x.map(T=>T.path)),D=new Map(x.map(T=>[T.path.toLowerCase(),T.path]));let U=0;const L=x.map(T=>{const A=ve(T.path);let b=T.bytes;if(A===".html"||A===".htm"||A===".css"||A===".js"||A===".mjs")try{const w=Ji(T.bytes),M=To(w,T.path,E,D,y);b=Ki(M)}catch{b=T.bytes}return U+=b.length,{path:T.path,contentType:T.contentType,bytes:b}});return{kind:"zip",fileName:t.name,files:L,htmlEntries:m,entryFile:h,totalBytes:U,strippedWrapper:c}}async function _a(t,n,a){const i=n.map(l=>({path:l.path,contentType:l.contentType||Wi(l.path),base64:Eo(l.bytes)})),s=[];let r=[],c=128;for(const l of i){const m=l.path.length+l.contentType.length+l.base64.length+64;(r.length>=ao||r.length>0&&c+m>io)&&(s.push(r),r=[],c=128),r.push(l),c+=m}r.length>0&&s.push(r);let u=0;for(let l=0;l<s.length;l+=1){const m=s[l];typeof a=="function"&&a(l+1,s.length,u,i.length);const h=await fetch("/api/html-apps/upload-batch",{method:"POST",headers:Ce({"Content-Type":"application/json"}),body:JSON.stringify({appKey:t,reset:l===0,files:m})}),f=await h.json().catch(()=>({}));if(!h.ok||!f.ok)throw new Error(f.error||`Kh\xF4ng th\u1EC3 t\u1EA3i g\xF3i \u1EE9ng d\u1EE5ng l\xEAn (HTTP ${h.status}).`);u+=m.length,typeof a=="function"&&a(l+1,s.length,u,i.length)}}async function Mo(t){const a=ve(t?.name)===".zip"?await Ua(t):await Da(t),i=`app-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`,s=a.entryFile||"index.html",r=s.split("/").filter(Boolean).map(c=>encodeURIComponent(c)).join("/")||"index.html";try{await _a(i,a.files)}catch(c){throw Ut({appKey:i}).catch(()=>{}),c}return{appKey:i,url:`/html-apps/${i}/${r}`,entryFile:s,bundleFileCount:a.files.length,totalBytes:a.totalBytes,isHtmlApp:!0}}function Xi(t){const n=String(t?.appKey||"").trim();if(/^[a-zA-Z0-9_-]{4,100}$/.test(n))return n;const i=String(t?.fileUrl||"").trim().match(/^\/html-apps\/([a-zA-Z0-9_-]{4,100})(?:\/|$)/);return i?i[1]:""}async function Ut(t){const n=Xi(t);if(!n)return!0;const a=await fetch("/api/html-apps/delete",{method:"POST",headers:Ce({"Content-Type":"application/json"}),body:JSON.stringify({appKey:n})}),i=await a.json().catch(()=>({}));if(!a.ok||!i.ok)throw new Error(i.error||`Kh\xF4ng th\u1EC3 x\xF3a t\u1EC7p \u1EE9ng d\u1EE5ng tr\xEAn m\xE1y ch\u1EE7 (HTTP ${a.status}).`);return!0}function Lo(){return e.previewingAsStudent&&e.previewStudentCode?String(e.previewStudentCode).trim().toUpperCase():String(e.currentUser?.code||"GUEST").trim().toUpperCase()}function Qi(t,n){return`${Si}${String(t||"")}:${String(n||"GUEST")}`}function Yi(t,n){const a=Qi(t,n);if(Ie())return ra[a]?{...ra[a]}:{};try{const i=localStorage.getItem(a);if(!i)return{};const s=JSON.parse(i);if(!s||typeof s!="object"||Array.isArray(s))return{};const r={};return Object.keys(s).forEach(c=>{s[c]!==void 0&&s[c]!==null&&(r[String(c)]=String(s[c]))}),r}catch{return{}}}function Bo(t,n,a){if(!a||typeof a!="object"||Array.isArray(a))return;const i={},s=Object.keys(a);let r=2;for(let u=0;u<s.length;u+=1){const l=String(s[u]),m=String(a[s[u]]??""),h=l.length+m.length+8;if(r+h>Ei)break;i[l]=m,r+=h}const c=Qi(t,n);if(ra[c]=i,!Ie())try{const u=JSON.stringify(i);u.length<=Ei&&localStorage.setItem(c,u)}catch{}}function No(t){if(!t)return;const n=`${Si}${String(t)}:`;try{const a=[];for(let i=0;i<localStorage.length;i+=1){const s=localStorage.key(i);s&&s.startsWith(n)&&a.push(s)}a.forEach(i=>localStorage.removeItem(i))}catch{}}function Tc(t){if(!t)return"";if(t.error)return`
        <div class="mat-html-bundle-card is-error text-xs font-semibold leading-relaxed">
          \u26A0 ${d(t.error)}
        </div>
      `;const n=(t.files||[]).length,a=t.htmlEntries||["index.html"],i=a.length>1?`
          <div class="mt-2 pt-2 border-t border-slate-200/70">
            <label for="mat-html-entry-select" class="block text-xs font-bold text-ink-navy mb-1">Trang m\u1EDF \u0111\u1EA7u (Entry HTML)</label>
            <select id="mat-html-entry-select" class="w-full px-3 py-1.5 min-h-[36px] rounded-lg border border-slate-200 text-xs font-semibold bg-white">
              ${a.map(s=>`<option value="${d(s)}" ${s===t.entryFile?"selected":""}>${d(s)}</option>`).join("")}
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
    `}async function es(){const t=e.sessionToken;if(zt(),t)try{await fetch("/api/logout",{method:"POST",headers:{Authorization:`Bearer ${t}`}})}catch{}C(),_("\u0110\xE3 \u0111\u0103ng xu\u1EA5t kh\u1ECFi l\u1EDBp h\u1ECDc.","info")}function ts(t){return(t||[]).reduce((n,a)=>n+100+Math.round(Number(a.score||0)*10),0)}function Do(t){return t>=1500?"Th\u1EE7 khoa":t>=700?"\xC1 qu\xE2n":t>=250?"Chi\u1EBFn binh":"T\xE2n binh"}function Ae(){const t=e.data?.students||[];return e.currentUser?.role==="student"?t.find(a=>String(a.code||"").toUpperCase()===String(e.currentUser.code||"").toUpperCase())||{code:e.currentUser.code,name:e.currentUser.name,className:e.currentUser.className||"",enrolledCourses:e.data?.courses?.length||0}:t[0]||{code:e.currentUser?.code||"",name:e.currentUser?.name||"H\u1ECDc sinh",className:e.currentUser?.className||"",enrolledCourses:e.data?.courses?.length||0}}function ns(t){const a=(e.data?.students||[]).find(h=>String(h.code||"").toUpperCase()===String(t||"").toUpperCase())||Ae(),i=(e.data?.submissions||[]).filter(h=>String(h.studentCode||"").toUpperCase()===String(a.code||"").toUpperCase()),s=i.length,r=i.filter(h=>!h.scoreHidden&&h.score!==null&&h.score!==void 0&&Number.isFinite(Number(h.score))),c=r.length>0?r.reduce((h,f)=>h+Number(f.score||0),0)/r.length:0,u=r.length>0?c.toFixed(1).replace(".",","):s>0?"\u2014":"0,0",l=ts(r),m=r.reduce((h,f)=>h+Number(f.correctCount||0),0);return{student:a,courseCount:a.enrolledCourses||e.data?.courses?.length||0,examCount:s,avgNum:c,avgDisplay:u,xp:l,rankTier:Do(l),totalCorrect:m,submissions:i}}function Ac(t){const n=e.data?.classLeaderboard;if(Array.isArray(n)&&n.length>0&&!e.previewingAsStudent)return n.map((l,m)=>({rank:l.rank||m+1,code:l.code,displayName:l.displayName||l.name||l.code,className:l.className||"",examCount:Number(l.examCount||0),avgScore:Number(l.avgScore||0),xp:Number(l.xp||0),isCurrent:!!l.isCurrentUser||String(l.code||"").toUpperCase()===String(t||"").toUpperCase()}));const a=e.data?.students||[],i=e.data?.submissions||[],s=a.map(l=>{const m=i.filter(g=>String(g.studentCode||"").toUpperCase()===String(l.code||"").toUpperCase()),h=m.length,f=h>0?m.reduce((g,x)=>g+Number(x.score||0),0)/h:0,y=ts(m);return{code:l.code,displayName:l.name||l.code,className:l.className||"",examCount:h,avgScore:Number(f.toFixed(1)),xp:y}});s.sort((l,m)=>m.xp-l.xp||m.avgScore-l.avgScore||String(l.code).localeCompare(String(m.code)));const r=s.map((l,m)=>({...l,rank:m+1,isCurrent:String(l.code||"").toUpperCase()===String(t||"").toUpperCase()})),c=r.slice(0,8);if(!c.some(l=>l.isCurrent)){const l=r.find(m=>m.isCurrent);l&&c.push(l)}return c}function Ne(){const t=Array.isArray(e.data?.classInfo?.classes)?e.data.classInfo.classes:[],n=Array.isArray(e.data?.classes)?e.data.classes:[],a=(e.data?.students||[]).map(r=>String(r.className||"").trim()).filter(Boolean),i=new Set,s=[];for(const r of[...t,...n,...a]){const c=String(r||"").trim(),u=c.toUpperCase();c&&!i.has(u)&&(i.add(u),s.push(c))}return s}function as(){if(I.MS_MAI_ACCOUNTS_STUDIO&&typeof I.MS_MAI_ACCOUNTS_STUDIO.buildGroupedClassBuckets=="function")return I.MS_MAI_ACCOUNTS_STUDIO.buildGroupedClassBuckets(e.data||{});const t=Ne(),n=new Map;t.forEach(u=>n.set(u.toUpperCase(),u));const a=Array.isArray(e.data?.classInfo?.classGroups)?e.data.classInfo.classGroups:[],i=new Set,s=new Set,r=[];a.forEach((u,l)=>{if(!u||typeof u!="object")return;const m=String(u.name||"").trim();if(!m||i.has(m.toUpperCase()))return;i.add(m.toUpperCase());const h=[];(Array.isArray(u.classes)?u.classes:[]).forEach(f=>{const y=String(f||"").trim().toUpperCase(),g=n.get(y);g&&!s.has(y)&&(s.add(y),h.push(g))}),r.push({id:String(u.id||`grp_${l+1}`).trim()||`grp_${l+1}`,name:m,classes:h})});const c=t.filter(u=>!s.has(u.toUpperCase()));return{groups:r,ungrouped:c}}function Mc(){return Ne()[0]||""}function Oe(t){const n=String(t||"").trim();return!n||n.toUpperCase()==="ALL"||n.toLowerCase()==="t\u1EA5t c\u1EA3 l\u1EDBp"?"T\u1EA5t c\u1EA3 l\u1EDBp":/^lớp\s+/i.test(n)?n:`L\u1EDBp ${n}`}function Lc(){const t=Ne();return e.teacherSelectedClass==="ALL"?"ALL":e.teacherSelectedClass&&t.includes(e.teacherSelectedClass)?e.teacherSelectedClass:t[0]||"ALL"}function Bc(t){const n=String(t||"").replace(/[^a-zA-Z0-9]/g,"").toUpperCase(),a=n?`HS${n}-`:"HS-";let i=0;for(const s of e.data?.students||[]){const r=String(s.code||"").toUpperCase();if(r.startsWith(a)){const c=parseInt(r.slice(a.length),10);!Number.isNaN(c)&&c>i&&(i=c)}}return`${a}${String(i+1).padStart(3,"0")}`}function ht(t){const n=String(t||"HS").trim().split(/\s+/).filter(Boolean);return n.length>=2?(n[0][0]+n[n.length-1][0]).toUpperCase():String(n[0]||"H").slice(0,2).toUpperCase()}const is="ms_mai_exam_reminders_read_v1:";function ss(){const t=String(e.currentUser?.code||"GUEST").trim().toUpperCase();if(Ie())return oa[t]?new Set(oa[t]):new Set;try{const n=localStorage.getItem(`${is}${t}`);if(!n)return new Set;const a=JSON.parse(n);return Array.isArray(a)?new Set(a.map(i=>String(i))):new Set}catch{return new Set}}function rs(t){if(!t)return;const n=String(e.currentUser?.code||"GUEST").trim().toUpperCase(),a=ss();a.add(String(t));const i=Array.from(a).slice(-200);if(oa[n]=i,!Ie())try{localStorage.setItem(`${is}${n}`,JSON.stringify(i))}catch{}}function ja(t,n="start"){const a=String(t||"").trim();if(!a)return null;const i=a.match(/^(\d{4})-(\d{2})-(\d{2})[T ](\d{1,2}):(\d{2})(?::(\d{2}))?$/);if(i){const u=Number(i[1]),l=Number(i[2])-1,m=Number(i[3]),h=Number(i[4]),f=Number(i[5]),y=i[6]!==void 0?Number(i[6]):n==="end"?59:0,g=Date.UTC(u,l,m,h,f,y)-7*3600*1e3;return Number.isFinite(g)?g:null}const s=a.match(/^(\d{4})-(\d{2})-(\d{2})$/);if(s){const u=Number(s[1]),l=Number(s[2])-1,m=Number(s[3]),h=n==="end"?23:0,f=n==="end"?59:0,y=n==="end"?59:0,g=Date.UTC(u,l,m,h,f,y)-7*3600*1e3;return Number.isFinite(g)?g:null}const r=a.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})(?:[^\d]+(\d{1,2}):(\d{2}))?/);if(r){const u=Number(r[1]),l=Number(r[2])-1,m=Number(r[3]),h=r[4]!==void 0?Number(r[4]):n==="end"?23:0,f=r[5]!==void 0?Number(r[5]):n==="end"?59:0,y=n==="end"?59:0,g=Date.UTC(m,l,u,h,f,y)-7*3600*1e3;return Number.isFinite(g)?g:null}const c=Date.parse(a);return Number.isFinite(c)?c:null}function Pa(t){const n=String(t||"").trim();if(!n)return"";const a=n.match(/^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2}))?/);if(a){const i=a[4]&&a[5]?` ${a[4]}:${a[5]}`:"";return`${a[3]}/${a[2]}/${a[1]}${i}`}return n}function os(t){if(!t)return"T\u1EA5t c\u1EA3 l\u1EDBp";if(String(t.accessMode||"").trim().toLowerCase()==="students"){const a=Array.isArray(t.allowedStudentCodes)?t.allowedStudentCodes.filter(Boolean):[];return a.length>0?`${a.length} h\u1ECDc sinh ch\u1EC9 \u0111\u1ECBnh`:"H\u1ECDc sinh ch\u1EC9 \u0111\u1ECBnh"}if(Array.isArray(t.targetClasses)&&t.targetClasses.length>0){const a=t.targetClasses.map(i=>String(i||"").trim().replace(/^lớp\s+/i,"")).filter(Boolean);if(a.length>0)return`L\u1EDBp ${a.join(", ")}`}return Oe(t.targetClass)}function Uo(t){const n=Pa(t?.openAt),a=Pa(t?.closeAt);return n&&a?`${n} \u2013 ${a}`:n?`M\u1EDF t\u1EEB ${n}`:a?`H\u1EA1n ${a}`:"Kh\xF4ng th\u1EDDi h\u1EA1n"}function cs(t,n=Date.now()){if((String(t?.status||"published").trim().toLowerCase()||"published")==="closed"||t?.isClosed===!0)return!0;const i=ja(t?.closeAt,"end");return i!==null&&n>i}function _o(t,n=Date.now()){const a=String(t?.revealScoreMode||"immediate").trim().toLowerCase();return a==="never"?!1:a==="after_close"?cs(t,n):!0}function jo(t,n=Date.now()){if(!_o(t,n))return!1;const a=String(t?.revealAnswersMode||"").trim().toLowerCase();return a==="never"?!1:a==="after_close"?cs(t,n):a==="immediate"?!0:!!t?.revealAnswers}function Ha(t,n=[]){const a=Date.now(),i=String(t?.status||"published").trim().toLowerCase()||"published",s=ja(t?.openAt,"start"),r=ja(t?.closeAt,"end"),c=s!==null&&a<s,u=r!==null&&a>r,l=i==="draft",m=i==="closed"||t?.isClosed===!0||u,h=!!(t?.hasPassword||String(t?.password||"").trim()),f=Math.max(0,Number.parseInt(String(t?.maxAttempts??0),10)||0),y=Array.isArray(n)?n.filter(U=>U&&U.examId===t?.id).length:0,g=f>0&&y>=f,x=e.currentUser?.role==="teacher"&&!e.previewingAsStudent,E=x||!l&&!m&&!c&&!g;let D="";return l?D="\u0110\u1EC1 thi \u0111ang \u1EDF tr\u1EA1ng th\xE1i b\u1EA3n nh\xE1p, ch\u01B0a m\u1EDF cho h\u1ECDc sinh.":c?D=`\u0110\u1EC1 thi ch\u01B0a \u0111\u1EBFn gi\u1EDD m\u1EDF (m\u1EDF t\u1EEB ${Pa(t?.openAt)}).`:m?D="\u0110\u1EC1 thi \u0111\xE3 \u0111\xF3ng ho\u1EB7c \u0111\xE3 h\u1EBFt th\u1EDDi gian m\u1EDF.":g&&(D=`Em \u0111\xE3 d\xF9ng h\u1EBFt s\u1ED1 l\u01B0\u1EE3t l\xE0m b\xE0i cho ph\xE9p (${y}/${f} l\u01B0\u1EE3t).`),{status:i,isDraft:l,notOpenedYet:c,isClosed:m,hasPassword:h,maxAttempts:f,usedAttempts:y,outOfAttempts:g,isTeacherPreview:x,canEnter:E,blockReason:D}}function tn(t,n){const a=Array.isArray(t?.statements)?t.statements:[],i=a.length;if(!n||typeof n!="object"||i===0)return{answered:0,total:i,complete:!1,partial:!1};let s=0;return a.forEach((r,c)=>{const u=String(r?.key||String.fromCharCode(97+c)).toLowerCase(),l=String(n[u]??n[u.toUpperCase()]??"").trim().toUpperCase();(l==="TRUE"||l==="FALSE")&&(s+=1)}),{answered:s,total:i,complete:i>0&&s===i,partial:s>0&&s<i}}function Po(t,n){return String(t?.type||"mcq").toLowerCase()==="tf_group"?tn(t,n).complete:String(n??"").trim()!==""}function ls(t){const n=Array.isArray(t?.statements)?t.statements:[],a=[t?.question||"",...n.map(s=>s?.text||"")].join(" ");return!/[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i.test(a)&&/[a-z]{3,}/i.test(a)?{trueLabel:"True",falseLabel:"False"}:{trueLabel:"\u0110\xFAng",falseLabel:"Sai"}}function ds(t,n="\u0110\xFAng",a="Sai"){const i=String(t||"").trim().toUpperCase();return i==="TRUE"||i==="\u0110\xDANG"||i==="T"||i==="\u0110"?n:i==="FALSE"||i==="SAI"||i==="F"||i==="S"?a:"Ch\u01B0a ch\u1ECDn"}function nn(t){const n=t?.answers||{},a=(e.data?.exams||[]).find(s=>s.id===t?.examId),i=Array.isArray(a?.questions)?a.questions:null;return i?i.reduce((s,r,c)=>s+(Po(r,n[c])?1:0),0):Object.keys(n).filter(s=>{const r=n[s];return r&&typeof r=="object"?Object.keys(r).length>0:String(r??"").trim()!==""}).length}function ft(t){if(e.currentUser?.role==="teacher"&&!e.previewingAsStudent){e.screen="teacher",e.examLobbyId=null,e.examLobbyView="info",K(),C(),De();return}cn=!0,e.screen="student",e.studentTab=t,e.examLobbyId=null,e.examLobbyView="info",e.courseJourneyCourseId=null,e.courseJourneyPreviewMode=!1,K(),C(),De()}function _t(t,n="info"){const a=(e.data?.exams||[]).find(s=>s.id===t);if(!a)return;const i=a.showLeaderboard===!1&&n==="leaderboard"?"info":n;e.screen="student",e.studentTab="exams",e.examLobbyId=t,e.examLobbyView=i,K(),C(),De()}function Ho(t){cn=!0,e.screen="teacher",e.teacherTab="grades",e.teacherGradeExamFilter=t||"all",K(),C(),De()}function us(t={}){const n=!!(t&&t.compactExam);return`
      <button type="button" id="brand-home-btn" class="brand-lockup-btn ${n?"hidden sm:flex":"flex"} items-center gap-2 sm:gap-2.5 text-left cursor-pointer group min-w-0 shrink" aria-label="Ms. Mai Huynh English \u2014 Trang ch\u1EE7 c\u1ED5ng l\u1EDBp h\u1ECDc">
        <img src="/assets/logo-mai-160.webp" alt="Ms. Mai Huynh English" class="brand-logo-img ${n?"hidden sm:block ":""}group-hover:scale-105 shrink-0" />
        <span class="hidden sm:block leading-tight truncate">
          <span class="block text-sm font-extrabold text-ink-navy font-display tracking-tight truncate">Ms. Mai Huynh English</span>
          <span class="block text-xs font-bold text-ink-muted truncate">L\u1EDBp h\u1ECDc C\xF4 Mai Hu\u1EF3nh</span>
        </span>
      </button>
    `}function Fo(){return`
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
    `}function Oo(){return`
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
    `}function qo(){const t=new Date,n=t.getFullYear();let a=new Date(`${n}-06-26T07:30:00+07:00`);a.getTime()<=t.getTime()&&(a=new Date(`${n+1}-06-26T07:30:00+07:00`));let i=t.getMonth(),s=n,r=new Date(s,i,15,8,0,0);r.getTime()-t.getTime()<7*864e5&&(i+=1,i>11&&(i=0,s+=1),r=new Date(s,i,15,8,0,0));const c=new Date(t),u=(7-c.getDay())%7||7;return c.setDate(c.getDate()+u),c.setHours(23,59,59,0),[{id:"thpt",variant:"amber",badge:"M\u1EE5c ti\xEAu tr\u1ECDng t\xE2m",title:`K\u1EF3 thi THPT Qu\u1ED1c gia ${a.getFullYear()}`,targetMs:a.getTime()},{id:"midterm",variant:"coral",badge:"L\u1ECBch l\u1EDBp C\xF4 Mai",title:"Ki\u1EC3m tra Gi\u1EEFa k\u1EF3 Ti\u1EBFng Anh",targetMs:r.getTime()},{id:"weekly",variant:"cobalt",badge:"Ch\u1EB7ng tu\u1EA7n n\xE0y",title:"M\u1EE5c ti\xEAu Luy\u1EC7n \u0111\u1EC1 Tu\u1EA7n",targetMs:c.getTime()}]}function Ro(t){const n=Math.max(0,Math.floor((t-Date.now())/1e3)),a=Math.floor(n/86400),i=Math.floor(n%86400/3600),s=Math.floor(n%3600/60),r=n%60;return{days:String(a).padStart(2,"0"),hours:String(i).padStart(2,"0"),mins:String(s).padStart(2,"0"),secs:String(r).padStart(2,"0")}}function Vo(){if(xa(),e.screen!=="student"||e.studentTab!=="home"||!document.querySelector("[data-cd-id]"))return;const t=qo(),n=()=>{for(const a of t){const i=document.querySelector(`[data-cd-id="${a.id}"]`);if(!i)continue;const s=Ro(a.targetMs),r=i.querySelector('[data-cd-unit="days"]'),c=i.querySelector('[data-cd-unit="hours"]'),u=i.querySelector('[data-cd-unit="mins"]'),l=i.querySelector('[data-cd-unit="secs"]');r&&(r.textContent=s.days),c&&(c.textContent=s.hours),u&&(u.textContent=s.mins),l&&(l.textContent=s.secs)}};e.countdownTimerId=setInterval(n,1e3)}function Nc(t){return`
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
    `}function Go(){const t=Ur();return`
      <header class="welcome-floating-header">
        <div class="welcome-floating-pill">
          ${us()}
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

      <section class="hero-backdrop welcome-stage ${t}" aria-labelledby="welcome-heading">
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
                ${Fo("welcome",!0)}
              </div>
            </div>
          </div>
        </div>
        ${Oo()}
      </section>
    `}function Dc(){return`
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
    `}function Wo(){const t=e.socialFlow;if(t&&t.step==="not_enrolled"){const a=Array.isArray(t.codeChars)&&t.codeChars.length===10?t.codeChars:Array(10).fill(""),i=!!(t.error&&t.errorField==="code"),s=!!(t.error&&t.errorField==="name"),r=c=>`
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
              ${[0,1,2,3].map(r).join("")}
              <span class="glogin-code-dash" aria-hidden="true">-</span>
              ${[4,5,6,7,8,9].map(r).join("")}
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
              class="glogin-name-input${s?" is-error":""}"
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
      `}if(t&&t.step==="pending_approval"){const a=String(t.className||t.request?.className||"").trim(),i=String(t.email||t.request?.email||"").trim(),s=String(t.displayName||t.request?.name||i||"H\u1ECDc sinh").trim(),r=String(t.joinCode||t.request?.joinCode||a||"\u2014").trim();return`
        <div class="glogin-hourglass-circle" aria-hidden="true">
          ${k.hourglass}
        </div>
        <h1 class="glogin-title">\u0110\xE3 g\u1EEDi y\xEAu c\u1EA7u cho c\xF4 Mai</h1>
        <p class="glogin-sub">
          ${a?`Khi c\xF4 duy\u1EC7t, em s\u1EBD t\u1EF1 \u0111\u1ED9ng v\xE0o \u0111\u01B0\u1EE3c l\u1EDBp <strong class="glogin-email-highlight">${d(a)}</strong>.`:"Khi c\xF4 duy\u1EC7t, em s\u1EBD t\u1EF1 \u0111\u1ED9ng v\xE0o \u0111\u01B0\u1EE3c l\u1EDBp h\u1ECDc."}
        </p>

        <div class="glogin-summary-card">
          <div class="glogin-summary-hero">
            <div class="glogin-summary-avatar">${d(s.slice(0,1).toUpperCase()||"H")}</div>
            <div class="glogin-summary-hero-meta">
              <div class="glogin-summary-hero-name">${d(s)}</div>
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
            <span class="glogin-summary-val tabular-nums">${d(r)}</span>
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
      <div class="glogin-eyebrow-pill">C\u1ED5ng h\u1ECDc t\u1EADp \xB7 C\xF4 Mai Hu\u1EF3nh</div>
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
    `}function zo(){const t=re().colorMode==="dark",n=t?k.sun:k.moon,a=t?"Chuy\u1EC3n N\u1EC1n s\xE1ng":"Chuy\u1EC3n N\u1EC1n t\u1ED1i",i=e.socialLoginFlow,s=!!(i&&(i.step==="not_enrolled"||i.step==="pending_approval"));return`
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
          <div class="glogin-card ${s?"is-form-step":"is-google-home"}" id="login-card-box">
            ${Wo()}
          </div>
        </main>
      </div>
    `}function Ko(){return`
      <div class="tab-grading-loader-inner">
        <svg class="msmai-grading-loader" viewBox="0 0 120 100" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <circle class="gloader-dot gloader-dot-1" cx="36" cy="50" r="6.8" />
          <circle class="gloader-dot gloader-dot-2" cx="60" cy="50" r="6.0" />
          <circle class="gloader-dot gloader-dot-3" cx="84" cy="50" r="5.2" />
        </svg>
      </div>
    `}let Fa=null;function ms(t){if(typeof document>"u"||!document.body)return;let n=document.getElementById("mobile-dock-persistent");if(!t||!Array.isArray(t.navItems)||t.navItems.length===0){document.body.classList.remove("has-mobile-dock"),n&&(n.hidden=!0);return}document.body.classList.add("has-mobile-dock"),n||(n=document.createElement("nav"),n.id="mobile-dock-persistent",n.className="mobile-bottom-dock",n.setAttribute("aria-label","Menu nhanh tr\xEAn \u0111i\u1EC7n tho\u1EA1i"),n.setAttribute("translate","no"),document.body.appendChild(n));const a=`${t.role}|${t.navAttr}|${t.navItems.map(i=>i.key).join(",")}`;n.dataset.dockSignature!==a?(n.dataset.dockSignature=a,n.innerHTML=t.navItems.map(i=>`
        <button type="button" ${t.navAttr}="${i.key}" title="${d(i.label)}" aria-label="${d(i.label)}" class="dock-item-btn ${t.activeKey===i.key?"active":""}">
          <span>${i.icon}</span>
          <span class="truncate max-w-full px-1">${d(i.shortLabel||i.label)}</span>
        </button>
      `).join("")):n.querySelectorAll(".dock-item-btn").forEach(s=>{const r=s.getAttribute(t.navAttr);s.classList.toggle("active",r===t.activeKey)}),n.hidden=!1}function De(){typeof I.scrollTo=="function"&&(I.scrollY||0)>0&&I.scrollTo({top:0,behavior:"instant"})}function ps({role:t,navAttr:n,navItems:a,activeKey:i,topTitle:s,topBadge:r,userLabel:c,contentHtml:u}){const l=!!e.sidebarExpanded,m=l?"Thu g\u1ECDn menu":"M\u1EDF r\u1ED9ng menu";Fa={role:t,navAttr:n,navItems:a,activeKey:i};const h=e.currentUser?ua(e.currentUser):null,f=h?.avatarUrl||e.currentUser?.avatarUrl||"",y=ht(h?.name||e.currentUser?.name||e.currentUser?.code||c||"U"),g=f?`<img src="${d(f)}" alt="${d(c)}" class="topbar-avatar-img" />`:`<span class="topbar-avatar-initials" aria-hidden="true">${d(y)}</span>`;return`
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
                ${d(s)}
              </div>
              ${r?`<span class="hidden sm:inline-flex meta-pill text-xs font-bold shrink-0">${d(r)}</span>`:""}
            </div>

            <div class="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <button type="button" data-open-settings="1" class="topbar-avatar-btn" title="C\xE0i \u0111\u1EB7t \xB7 ${d(c)}" aria-label="M\u1EDF C\xE0i \u0111\u1EB7t (${d(c)})">
                ${g}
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
    `}function Jo(){const t=e.materialSearch.trim().toLowerCase(),n=e.materialFilter==="T\u1EA5t c\u1EA3"?"T\u1EA5t c\u1EA3":pt(e.materialFilter);return(e.data?.materials||[]).filter(a=>{const i=pt(a.category),s=n==="T\u1EA5t c\u1EA3"||(n==="\u1EE8ng d\u1EE5ng HTML"?i==="\u1EE8ng d\u1EE5ng HTML"||At(a):i===n),r=!t||String(a.title||"").toLowerCase().includes(t)||i.toLowerCase().includes(t);return s&&r})}function hs(){const t=(e.data?.materials||[]).length,n=Jo();return n.length===0?`<div class="surface-panel p-8 text-center text-ink-muted text-sm md:col-span-2">${t===0?"C\xF4 Mai ch\u01B0a \u0111\u0103ng t\u1EA3i t\xE0i li\u1EC7u n\xE0o.":"Kh\xF4ng t\xECm th\u1EA5y t\xE0i li\u1EC7u ph\xF9 h\u1EE3p."}</div>`:n.map(a=>{if(At(a)){const u=Number(a.bundleFileCount||1);return`
            <div class="course-row-card p-4 sm:p-5 flex flex-col justify-between gap-4 min-w-0">
              <div class="flex items-start gap-3.5 min-w-0">
                <span class="html-app-badge px-3 py-1.5 rounded-xl text-xs font-extrabold tracking-wide shrink-0">
                  HTML APP
                </span>
                <div class="min-w-0 flex-1">
                  <h3 class="font-extrabold text-ink-navy text-base leading-snug font-display break-words">${d(a.title)}</h3>
                  <div class="text-xs text-ink-muted mt-2 flex flex-wrap items-center gap-1.5">
                    <span class="meta-pill font-semibold">${d(pt(a.category||"\u1EE8ng d\u1EE5ng HTML"))}</span>
                    <span class="meta-pill">${d(Oe(a.targetClass))}</span>
                    ${u>1?`<span class="meta-pill tabular-nums">${u} file</span>`:""}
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
          `}return Ca(a)?`
            <div class="course-row-card p-4 sm:p-5 flex flex-col justify-between gap-4 min-w-0">
              <div class="flex items-start gap-3.5 min-w-0">
                <span class="px-3 py-1.5 rounded-xl text-xs font-extrabold tracking-wide shrink-0 bg-sky-100 text-sky-900 border border-sky-200">
                  WEB
                </span>
                <div class="min-w-0 flex-1">
                  <h3 class="font-extrabold text-ink-navy text-base leading-snug font-display break-words">${d(a.title)}</h3>
                  <div class="text-xs text-ink-muted mt-2 flex flex-wrap items-center gap-1.5">
                    <span class="meta-pill font-semibold">${d(pt(a.category||"Link web"))}</span>
                    <span class="meta-pill">${d(Oe(a.targetClass))}</span>
                    <span class="meta-pill">${d(a.fileSize||$a(a.fileUrl))}</span>
                  </div>
                </div>
              </div>
              <div class="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2.5 sm:gap-3">
                <span class="text-xs text-ink-muted tabular-nums">C\u1EADp nh\u1EADt: ${d(a.uploadedAt)}</span>
                <button type="button" data-view-material="${d(a.id)}" class="btn-cobalt px-4 py-2 min-h-[44px] rounded-full text-xs font-bold inline-flex items-center justify-center shrink-0 cursor-pointer">
                  Xem tr\u01B0\u1EDBc
                </button>
              </div>
            </div>
          `:Ea(a)?`
            <div class="course-row-card p-4 sm:p-5 flex flex-col justify-between gap-4 min-w-0">
              <div class="flex items-start gap-3.5 min-w-0">
                <span class="mat-drive-badge px-2.5 py-1.5 rounded-xl text-xs font-extrabold tracking-wide shrink-0 inline-flex items-center gap-1.5">
                  ${k.googleDrive}
                  <span>DRIVE</span>
                </span>
                <div class="min-w-0 flex-1">
                  <h3 class="font-extrabold text-ink-navy text-base leading-snug font-display break-words">${d(a.title)}</h3>
                  <div class="text-xs text-ink-muted mt-2 flex flex-wrap items-center gap-1.5">
                    <span class="meta-pill font-semibold">${d(pt(a.category||"T\xE0i li\u1EC7u"))}</span>
                    <span class="meta-pill">${d(Oe(a.targetClass))}</span>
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
                  <span class="meta-pill font-semibold">${d(pt(a.category))}</span>
                  <span class="meta-pill">${d(Oe(a.targetClass))}</span>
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
        `}).join("")}function fs(t,n=""){if(!t||t.length===0)return'<div class="py-10 px-4 text-center text-ink-muted text-sm rounded-2xl border border-slate-200 bg-slate-50/50">Ch\u01B0a c\xF3 t\xE0i li\u1EC7u n\xE0o \u0111\u01B0\u1EE3c \u0111\u0103ng. H\xE3y ch\u1ECDn m\u1ED9t c\xE1ch \u0111\u0103ng \u1EDF ph\xEDa tr\xEAn.</div>';const a=String(n||"").trim().toLowerCase(),i=a?t.filter(s=>String(s.title||"").toLowerCase().includes(a)):t;return i.length===0?`<div class="py-8 px-4 text-center text-ink-muted text-sm rounded-2xl border border-slate-200 bg-slate-50/50">Kh\xF4ng t\xECm th\u1EA5y t\xE0i li\u1EC7u n\xE0o kh\u1EDBp v\u1EDBi "${d(n.trim())}".</div>`:i.map(s=>{const r=At(s),c=Ca(s),u=Ea(s),l=Number(s.bundleFileCount||1),m=s.entryFile||"index.html";return`
          <div class="p-3.5 sm:p-4 rounded-2xl border border-slate-200 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 min-w-0">
            <div class="min-w-0 flex-1">
              <div class="flex flex-wrap items-center gap-2 min-w-0">
                ${r?'<span class="html-app-badge px-2.5 py-0.5 rounded-md text-xs font-extrabold shrink-0">HTML APP</span>':c?'<span class="px-2.5 py-0.5 rounded-md text-xs font-extrabold shrink-0 bg-sky-100 text-sky-900 border border-sky-200">LINK WEB</span>':u?`<span class="mat-drive-badge px-2.5 py-0.5 rounded-md text-xs font-extrabold shrink-0 inline-flex items-center gap-1">${k.googleDrive}<span>DRIVE</span></span>`:`<span class="mat-type-badge px-2.5 py-0.5 rounded-md text-xs font-bold shrink-0">${d(s.fileType||"FILE")}</span>`}
                <span class="font-bold text-sm text-ink-navy break-words min-w-0">${d(s.title)}</span>
              </div>
              <div class="text-xs text-ink-muted mt-1.5 flex flex-wrap items-center gap-2 tabular-nums">
                <span class="meta-pill">${d(s.category||"T\xE0i li\u1EC7u")}</span>
                <span class="meta-pill">${d(Oe(s.targetClass))}</span>
                ${r?`<span class="meta-pill">${d(m)}${l>1?` \xB7 ${l} file`:""}</span>`:""}
                ${s.fileSize?`<span class="meta-pill">${d(s.fileSize)}</span>`:""}
                <span>${d(s.uploadedAt)}</span>
              </div>
            </div>
            <div class="flex items-center gap-2 shrink-0 w-full sm:w-auto justify-end">
              <button type="button" data-view-material="${d(s.id)}" class="${r?"btn-cobalt px-4 py-2 min-h-[44px] rounded-xl text-xs font-bold":"btn-quiet px-4 py-2 min-h-[44px] rounded-xl text-xs font-semibold text-ink-navy"} inline-flex items-center justify-center cursor-pointer">${r?"Ch\u1EA1y th\u1EED":"Xem"}</button>
              <button type="button" data-del-material="${d(s.id)}" class="mat-delete-btn px-4 py-2 min-h-[44px] rounded-xl text-xs font-semibold inline-flex items-center justify-center cursor-pointer">X\xF3a</button>
            </div>
          </div>
        `}).join("")}function Zo(t){const n=["cover-crimson","cover-orange","cover-cobalt","cover-violet","cover-emerald"],a=["I","II","III","IV","V","VI","VII","VIII"],i=(t||[]).map(c=>ge(c)).filter(c=>e.currentUser?.role==="teacher"||c.status!=="draft");if(i.length===0)return'<div class="surface-panel p-8 text-center text-sm text-ink-muted">Ch\u01B0a c\xF3 kh\xF3a h\u1ECDc n\xE0o \u0111\u01B0\u1EE3c \u0111\u0103ng.</div>';const s=Ae(),r=e.currentUser?.role==="teacher"&&!e.previewingAsStudent?e.currentUser?.code||"COMAI":s?.code||"";return`
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        ${i.map((c,u)=>{const l=n[u%n.length],m=a[u]||String(u+1),h=Nt(c,null,r),f=h.overallPct;return`
              <article class="course-row-card overflow-hidden flex flex-col justify-between">
                <div>
                  <div class="course-cover-art ${l} gap-3">
                    <div class="min-w-0 flex-1">
                      <div class="flex flex-wrap items-center gap-1.5">
                        <span class="px-2.5 py-0.5 rounded-full bg-white/95 text-slate-900 text-xs font-extrabold tracking-wide">
                          ${d(Oe(c.targetClass))}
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
                      <span class="tabular-nums font-extrabold text-brand-red">${f}%</span>
                    </div>
                    <div class="mt-1.5 h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div class="h-full bg-brand-red rounded-full" style="width:${Math.min(100,Math.max(0,f))}%"></div>
                    </div>
                  </div>
                </div>

                <div class="px-4 sm:px-5 pb-4 sm:pb-5 pt-1 flex flex-wrap items-center justify-between gap-2">
                  <span class="text-xs font-semibold text-ink-muted tabular-nums">${h.doneItems}/${h.totalItems} \u0111\xE3 xong</span>
                  <button type="button" data-open-course="${d(c.id)}" class="btn-cobalt inline-flex items-center justify-center gap-1.5 px-4 py-2 min-h-[38px] rounded-full text-xs font-bold shrink-0 cursor-pointer">
                    <span>${f>0?"Ti\u1EBFp t\u1EE5c":"H\u1ECDc ngay"}</span>
                    ${k.play}
                  </button>
                </div>
              </article>
            `}).join("")}
      </div>
    `}function Xo(t){const n=(t||[]).filter(U=>U&&!U.scoreHidden&&U.score!==null&&U.score!==void 0&&Number.isFinite(Number(U.score)));if(n.length===0)return'<div class="p-6 text-center text-sm text-ink-muted">Ch\u01B0a c\xF3 d\u1EEF li\u1EC7u \u0111i\u1EC3m \u0111\u1EC3 v\u1EBD bi\u1EC3u \u0111\u1ED3 ti\u1EBFn b\u1ED9.</div>';const a=n.slice(-8),i=640,s=216,r=44,c=32,u=26,l=26,m=38,h=i-r-u,f=s-l-m,y=Math.max(10,h-c*2),g=a.map((U,L)=>{const T=Math.max(0,Math.min(10,Number(U.score||0))),A=a.length===1?r+h/2:r+c+L/(a.length-1)*y,b=l+(1-T/10)*f;return{x:A,y:b,score:T,label:`B\xE0i ${L+1}`,title:U.examTitle}}),x=g.map(U=>`${U.x.toFixed(1)},${U.y.toFixed(1)}`).join(" "),E=g.length>1?`M ${g[0].x.toFixed(1)},${(l+f).toFixed(1)} `+g.map(U=>`L ${U.x.toFixed(1)},${U.y.toFixed(1)}`).join(" ")+` L ${g[g.length-1].x.toFixed(1)},${(l+f).toFixed(1)} Z`:"",D=[0,5,8,10].map(U=>{const L=l+(1-U/10)*f;return`
          <line x1="${r}" y1="${L.toFixed(1)}" x2="${i-u}" y2="${L.toFixed(1)}" stroke="var(--color-rule)" stroke-dasharray="${U===8?"4 3":"0"}" stroke-width="1" />
          <text x="${r-8}" y="${(L+4).toFixed(1)}" text-anchor="end" font-size="12" font-weight="700" fill="var(--color-muted)">${U}</text>
        `}).join("");return`
      <svg viewBox="0 0 ${i} ${s}" class="w-full max-w-full h-48 sm:h-56 overflow-hidden" role="img" aria-label="Bi\u1EC3u \u0111\u1ED3 \u0111i\u1EC3m s\u1ED1 c\xE1c b\xE0i thi g\u1EA7n \u0111\xE2y">
        <defs>
          <linearGradient id="scoreAreaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" style="stop-color: var(--color-accent); stop-opacity: 0.24;" />
            <stop offset="100%" style="stop-color: var(--color-accent); stop-opacity: 0.02;" />
          </linearGradient>
        </defs>
        ${D}
        ${E?`<path d="${E}" fill="url(#scoreAreaGrad)" />`:""}
        ${g.length>1?`<polyline fill="none" stroke="var(--color-accent)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" points="${x}" />`:""}
        ${g.map(U=>`
          <g>
            <circle cx="${U.x.toFixed(1)}" cy="${U.y.toFixed(1)}" r="5.5" fill="var(--color-paper-2)" stroke="var(--color-accent)" stroke-width="3" />
            <text x="${U.x.toFixed(1)}" y="${(U.y-11).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--color-ink)">${U.score.toFixed(1).replace(".",",")}</text>
            <text x="${U.x.toFixed(1)}" y="${s-10}" text-anchor="middle" font-size="12" font-weight="600" fill="var(--color-muted)">${U.label}</text>
          </g>
        `).join("")}
      </svg>
    `}function gs(t){const n=e.data?.examLeaderboards||{},a=Array.isArray(n[t.id])?[...n[t.id]]:[],i=a[0]||null,s=a[1]||null,r=a[2]||null,c='<svg viewBox="0 0 24 24" class="w-11 h-11 text-amber-500" fill="currentColor" aria-hidden="true"><path d="M5 3h14v4a5 5 0 0 1-4 4.9V15h3v2H6v-2h3v-3.1A5 5 0 0 1 5 7V3zm-2 2h2v3a3 3 0 0 1-2-2.8V5zm16 0h2v.2A3 3 0 0 1 19 8V5zM8 19h8v2H8v-2z"/></svg>',u='<svg viewBox="0 0 24 24" class="w-10 h-10" style="color: var(--trophy-silver-ink);" fill="currentColor" aria-hidden="true"><path d="M5 3h14v4a5 5 0 0 1-4 4.9V15h3v2H6v-2h3v-3.1A5 5 0 0 1 5 7V3zm-2 2h2v3a3 3 0 0 1-2-2.8V5zm16 0h2v.2A3 3 0 0 1 19 8V5zM8 19h8v2H8v-2z"/></svg>',l='<svg viewBox="0 0 24 24" class="w-9 h-9 text-orange-400" fill="currentColor" aria-hidden="true"><path d="M5 3h14v4a5 5 0 0 1-4 4.9V15h3v2H6v-2h3v-3.1A5 5 0 0 1 5 7V3zm-2 2h2v3a3 3 0 0 1-2-2.8V5zm16 0h2v.2A3 3 0 0 1 19 8V5zM8 19h8v2H8v-2z"/></svg>',m=(h,f)=>{const y=f===1?"h-36 sm:h-44":f===2?"h-28 sm:h-36":"h-24 sm:h-28",g=f===1?"bg-amber-500 text-white":f===2?"bg-slate-500 text-white":"bg-orange-500 text-white",x=f===1?c:f===2?u:l,E=f===1?"w-12 h-12 sm:w-14 sm:h-14 bg-amber-400 border-2 border-amber-500":f===2?"w-10 h-10 sm:w-12 sm:h-12 bg-slate-200 text-slate-800 border border-slate-300":"w-10 h-10 sm:w-11 sm:h-11 bg-orange-100 text-orange-900 border border-orange-200",D=f===1?' style="color:#451a03;"':"",U=h?`${Number(h.bestScore||0).toFixed(1).replace(".",",")} \u0111i\u1EC3m`:"\u2014";return`
        <div class="flex flex-col items-center text-center min-w-0">
          ${h?`
                <div class="relative mb-2">
                  ${f===1?`<span class="text-amber-500 flex justify-center -mb-1.5 transform -rotate-12">${k.crown}</span>`:""}
                  <div class="rounded-full flex items-center justify-center font-extrabold text-xs sm:text-sm ${E}"${D}>
                    ${d(ht(h.name))}
                  </div>
                </div>
                <div class="text-xs sm:text-sm font-extrabold text-ink-navy truncate max-w-full px-1">${d(h.name)}</div>
                <div class="text-xs font-bold text-emerald-700 tabular-nums mb-2 truncate max-w-full">${d(U)}</div>
              `:`
                <div class="text-xs text-ink-muted font-bold mb-2">\u2014</div>
              `}
          <div class="exam-podium-slot exam-podium-slot--${f} w-full ${y} relative flex items-center justify-center">
            <span class="absolute top-2 right-2 sm:top-2.5 sm:right-2.5 w-6 h-6 rounded-full flex items-center justify-center text-xs font-black tabular-nums ${g}">
              ${f}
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
                  ${m(s,2)}
                  ${m(i,1)}
                  ${m(r,3)}
                </div>

                <div class="lg:col-span-6 rounded-2xl border border-slate-200 bg-slate-50/50 p-2.5 sm:p-3.5 space-y-2.5 max-h-[340px] overflow-y-auto min-w-0">
                  ${a.map(h=>{const f=h.rank===1,y=`${Number(h.bestScore||0).toFixed(1).replace(".",",")} \u0111i\u1EC3m`;return`
                        <div class="px-3 sm:px-3.5 py-2.5 rounded-xl border flex items-center justify-between gap-2.5 sm:gap-3 min-w-0 ${f?"bg-amber-50/90 border-amber-400":h.isCurrentUser?"accent-pill border-slate-300":"bg-white border-slate-200"}">
                          <div class="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1">
                            <span class="w-7 h-7 rounded-full flex items-center justify-center text-xs font-black shrink-0 tabular-nums ${f?"bg-amber-500 text-white":"bg-slate-100 text-slate-700"}">${h.rank}</span>
                            <span class="w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center text-xs font-extrabold shrink-0 ${f?"bg-amber-400":"bg-slate-200 text-slate-700"}"${f?' style="color:#451a03;"':""}>${d(ht(h.name))}</span>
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
                          <span class="w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${f?"bg-amber-400":"bg-slate-200 text-slate-600"}"${f?' style="color:#451a03;"':""}>${f?k.crown:`<span class="text-xs font-black">${h.rank}</span>`}</span>
                        </div>
                      `}).join("")}
                </div>
              </div>
            `}
      </div>
    `}function Qo(t,n){const a=Number((e.data?.examAttemptCounts||{})[t.id]??(e.data?.submissions||[]).filter(h=>h.examId===t.id).length),i=[...n.submissions].filter(h=>h.examId===t.id).reverse(),s=t.showLeaderboard!==!1,r=e.examLobbyView||"info",c=r==="leaderboard"&&!s?"info":r,u=Ha(t,n.submissions),l='<svg viewBox="0 0 24 24" class="w-4 h-4 text-brand-red" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM18 18h3v3h-3zM18 14h3"/></svg>',m=[u.notOpenedYet?'<span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-50 text-amber-800">Ch\u01B0a m\u1EDF</span>':"",u.isClosed?'<span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-rose-50 text-rose-700">\u0110\xE3 \u0111\xF3ng</span>':"",u.hasPassword?'<span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-slate-100 text-slate-700">\u{1F512} C\xF3 m\u1EADt kh\u1EA9u</span>':"",u.maxAttempts>0?`<span class="meta-pill px-2.5 py-0.5 rounded-full text-xs font-bold text-brand-red tabular-nums">T\u1ED1i \u0111a ${u.maxAttempts} l\u01B0\u1EE3t (${u.usedAttempts}/${u.maxAttempts})</span>`:"",t.proctorMode==="fullscreen"?'<span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-50 text-amber-800">\u{1F6E1} Gi\xE1m s\xE1t to\xE0n m\xE0n h\xECnh</span>':""].filter(Boolean).join("");return`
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
              <span class="font-extrabold text-ink-navy text-right break-words min-w-0">${d(os(t))} \xB7 ${d(Uo(t))}</span>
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
          ${s?`<button type="button" data-lobby-view="leaderboard" class="w-full sm:w-auto px-5 py-2.5 min-h-[42px] rounded-xl border text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer transition-colors ${c==="leaderboard"?"accent-pill border-slate-300 text-brand-red":"bg-white border-slate-200 text-ink-navy hover:border-slate-400"}">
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
                        ${i.map((h,f)=>{const y=!!(h.scoreHidden||h.score===null||h.score===void 0);return`
                              <div class="p-3.5 rounded-xl border border-slate-200 bg-white flex flex-wrap items-center justify-between gap-3">
                                <div>
                                  <div class="text-xs font-extrabold text-ink-navy">L\u1EA7n #${i.length-f}</div>
                                  <div class="text-xs text-ink-muted mt-0.5 tabular-nums">${y?`\u0110\xE3 n\u1ED9p ${h.total} c\xE2u`:`\u0110\xFAng ${h.correctCount}/${h.total} c\xE2u`} \xB7 ${d(h.submittedAt)}</div>
                                </div>
                                ${y?'<span class="px-3 py-1 rounded-full text-xs font-extrabold bg-amber-50 text-amber-800">Ch\u1EDD c\xF4ng b\u1ED1</span>':`<span class="px-3 py-1 rounded-full text-xs font-extrabold tabular-nums ${h.score>=8?"bg-emerald-50 text-emerald-700":h.score>=6.5?"bg-amber-50 text-amber-800":"bg-rose-50 text-rose-700"}">${Number(h.score).toFixed(1).replace(".",",")}/10</span>`}
                              </div>
                            `}).join("")}
                      </div>
                    `}
              </div>
            `:c==="leaderboard"&&s?gs(t):""}
      </div>
    `}function Oa(t,n){return`
      <g>
        <circle cx="${t}" cy="${n}" r="86" fill="#fef08a" opacity="0.46" />
        <circle cx="${t}" cy="${n}" r="62" fill="#fde047" opacity="0.58" />
        <circle cx="${t}" cy="${n}" r="40" fill="#facc15" opacity="0.94" />
        <circle cx="${t}" cy="${n}" r="29" fill="#fde047" opacity="0.42" />
      </g>
    `}function qe(t,n,a=1,i=.9){return`
      <g transform="translate(${t}, ${n}) scale(${a})" opacity="${i}">
        <rect x="-48" y="0" width="96" height="20" rx="10" fill="#ffffff" />
        <circle cx="-24" cy="2" r="16" fill="#ffffff" />
        <circle cx="0" cy="-6" r="22" fill="#ffffff" />
        <circle cx="25" cy="3" r="15" fill="#ffffff" />
      </g>
    `}function Re(t,n,a=1,i="#4e9a5e"){const s=11*a,r=6*a,c=2*a,u=(2.3*a).toFixed(1);return`<path d="M${(t-s).toFixed(1)} ${(n+c).toFixed(1)} Q${(t-s*.5).toFixed(1)} ${(n-r).toFixed(1)} ${t.toFixed(1)} ${n.toFixed(1)} Q${(t+s*.5).toFixed(1)} ${(n-r).toFixed(1)} ${(t+s).toFixed(1)} ${(n+c).toFixed(1)}" stroke="${i}" stroke-width="${u}" stroke-linecap="round" stroke-linejoin="round" fill="none" />`}function qa({x:t,y:n,scale:a=1,body:i,stripe:s,board:r}){const c=[18,66,114,162],u=[18,51,84,117],l=[52,166];return`
      <g transform="translate(${t}, ${n}) scale(${a})">
        <rect x="46" y="0" width="114" height="18" rx="6" fill="${r}" />
        <text x="103" y="12.5" text-anchor="middle" font-family="Outfit, 'Be Vietnam Pro', sans-serif" font-size="11" font-weight="900" letter-spacing="1.2" fill="#ffffff">ENGLISH</text>
        <rect x="6" y="14" width="208" height="88" rx="14" fill="${i}" />
        <rect x="16" y="16" width="188" height="4" rx="2" fill="#ffffff" opacity="0.16" />
        <rect x="6" y="88" width="208" height="14" rx="7" fill="${r}" opacity="0.48" />
        <rect x="6" y="57" width="208" height="7" fill="${s}" />
        ${c.map(m=>`<rect x="${m}" y="25" width="38" height="25" rx="6" fill="#ffffff" opacity="0.96" />`).join("")}
        ${u.map(m=>`<rect x="${m}" y="68" width="27" height="20" rx="5" fill="#ffffff" opacity="0.94" />`).join("")}
        <rect x="152" y="67" width="28" height="33" rx="5" fill="${r}" opacity="0.32" />
        <rect x="155" y="69" width="22" height="27" rx="4" fill="#ffffff" opacity="0.94" />
        <line x1="166" y1="69" x2="166" y2="96" stroke="${i}" stroke-width="1.6" />
        <rect x="184" y="68" width="18" height="20" rx="4" fill="#ffffff" opacity="0.94" />
        <circle cx="207" cy="89" r="3.6" fill="${s}" />
        <rect x="196" y="96" width="22" height="5" rx="2.5" fill="${r}" />
        ${l.map(m=>`
          <circle cx="${m}" cy="100" r="17.5" fill="${r}" />
          <circle cx="${m}" cy="100" r="14.5" fill="#1e293b" />
          <circle cx="${m}" cy="100" r="10.2" fill="#334155" />
          <circle cx="${m}" cy="100" r="6.2" fill="#e2e8f0" />
          <circle cx="${m}" cy="100" r="2.4" fill="#475569" />
        `).join("")}
      </g>
    `}function Yo(t){const n=t==="crimson"||t==="cobalt"?t:"emerald";if(n==="crimson"){const u=Array.from({length:16},(h,f)=>{const y=f*Math.PI/8,g=Math.cos(y),x=Math.sin(y),E=(675+11*g).toFixed(1),D=(235+11*x).toFixed(1),U=(675+105*g).toFixed(1),L=(235+105*x).toFixed(1),T=(675+(105-1.5)*g).toFixed(1),A=(235+(105-1.5)*x).toFixed(1);return`
          <line x1="${E}" y1="${D}" x2="${U}" y2="${L}" stroke="#e58899" stroke-width="1.6" />
          <rect x="${(Number(T)-7).toFixed(1)}" y="${(Number(A)-4.8).toFixed(1)}" width="14" height="9.6" rx="4.8" fill="#ffffff" stroke="#d96b7e" stroke-width="1.8" />
        `}).join(""),l=[263,278,293,308],m=[487,497];return`
        <svg viewBox="0 0 800 380" preserveAspectRatio="xMidYMax meet" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <g data-scene-landmarks="crimson">
            ${Oa(515,120)}
            ${qe(214,86,.92,.88)}
            ${qe(594,74,.85,.86)}
            ${qe(388,118,.68,.78)}
            ${Re(338,76,.92,"#d96b7e")}
            ${Re(368,94,.76,"#d96b7e")}
            ${Re(438,70,.82,"#d96b7e")}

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
            ${qa({x:218,y:228,scale:1,body:"#cc1f2f",stripe:"#f5c842",board:"#7a111b"})}
          </g>
        </svg>
      `}if(n==="cobalt"){const s=u=>{const l=u-32,m=64;return`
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
        `},r=[[150,166],[124,196],[98,222],[72,240],[46,252]],c=[[650,166],[676,196],[702,222],[728,240],[754,252]];return`
        <svg viewBox="0 0 800 380" preserveAspectRatio="xMidYMax meet" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <g data-scene-landmarks="cobalt">
            ${Oa(400,120)}
            ${qe(104,82,.88,.88)}
            ${qe(694,86,.88,.88)}
            ${qe(292,114,.65,.78)}
            ${Re(322,72,.86,"#538cc6")}
            ${Re(352,88,.72,"#538cc6")}
            ${Re(466,76,.84,"#538cc6")}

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
            ${r.map(([u,l])=>`<line x1="${u}" y1="${l}" x2="${u}" y2="266" stroke="#5689c0" stroke-width="2" />`).join("")}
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
            ${s(206)}
            ${s(594)}

            <!-- Blue Double-Decker Bus Centered on Bridge Deck -->
            ${qa({x:312,y:178,scale:.8,body:"#1967b8",stripe:"#f3c644",board:"#104178"})}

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
      `}const a=[{cx:44,cy:348,petal:"#fde047",center:"#f97316"},{cx:88,cy:362,petal:"#ffffff",center:"#facc15"},{cx:204,cy:358,petal:"#fde047",center:"#f97316"},{cx:306,cy:368,petal:"#ffffff",center:"#facc15"},{cx:528,cy:362,petal:"#fde047",center:"#f97316"},{cx:616,cy:348,petal:"#ffffff",center:"#facc15"},{cx:688,cy:364,petal:"#fde047",center:"#f97316"},{cx:756,cy:352,petal:"#ffffff",center:"#facc15"}],i=({cx:s,cy:r,petal:c,center:u})=>`
      <g>
        <circle cx="${s}" cy="${r-3.2}" r="2.3" fill="${c}" />
        <circle cx="${s+3}" cy="${r-.8}" r="2.3" fill="${c}" />
        <circle cx="${s+1.9}" cy="${r+2.8}" r="2.3" fill="${c}" />
        <circle cx="${s-1.9}" cy="${r+2.8}" r="2.3" fill="${c}" />
        <circle cx="${s-3}" cy="${r-.8}" r="2.3" fill="${c}" />
        <circle cx="${s}" cy="${r}" r="1.8" fill="${u}" />
      </g>
    `;return`
      <svg viewBox="0 0 800 380" preserveAspectRatio="xMidYMax meet" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <clipPath id="shome-emerald-balloon-clip">
            <path d="M650 50 C678 50 694 72 690 98 C686 118 669 132 662 138 H638 C631 132 614 118 610 98 C606 72 622 50 650 50 Z" />
          </clipPath>
        </defs>
        <g data-scene-landmarks="emerald">
          ${Oa(330,120)}
          ${qe(108,92,.92,.9)}
          ${qe(492,78,.85,.88)}
          ${qe(738,134,.68,.8)}
          ${Re(402,74,.95,"#4e9a5e")}
          ${Re(436,92,.78,"#4e9a5e")}
          ${Re(376,102,.7,"#4e9a5e")}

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
          ${qa({x:274,y:212,scale:1,body:"#1e8242",stripe:"#f3c644",board:"#165e30"})}

          <!-- Scattered Yellow & White Wildflowers -->
          ${a.map(i).join("")}
        </g>
      </svg>
    `}function ec(t){if(e.studentTab==="home"){const a=be(e.theme)?e.theme:Gt(),i=t&&t.student||e.currentUser||{name:"Em"},s=String(i.name||"Em").trim()||"Em",r=new Date().getHours(),c=r<12?"Ch\xE0o bu\u1ED5i s\xE1ng":r<18?"Ch\xE0o bu\u1ED5i chi\u1EC1u":"Ch\xE0o bu\u1ED5i t\u1ED1i",u=Array.isArray(e.data?.exams)?e.data.exams:[],l=new Set((t?.submissions||[]).map(T=>String(T?.examId||"").trim()).filter(Boolean)),m=u.filter(T=>T&&!l.has(String(T.id||"").trim())),h=m[0]?.title||u[0]?.title||"Ch\u01B0a c\xF3 \u0111\u1EC1 m\u1EDBi",f=Array.isArray(e.data?.courses)?e.data.courses:[];let y=0,g=0;f.forEach(T=>{const A=Nt(T,null,t?.student?.code);y+=Number(A?.totalItems||0),g+=Number(A?.doneItems||0)});const x=y>0?Math.round(g/y*100):0,E=Array.isArray(e.data?.materials)?e.data.materials:[],D=E[0],U=D?.title||"Ch\u01B0a c\xF3 t\xE0i li\u1EC7u m\u1EDBi",L=D?pt(D.category):"";return`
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

            <h1 class="shome-greeting-title">${c}, ${d(s)}!</h1>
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
              <span class="shome-summary-meta">${f.length>0?`Ho\xE0n th\xE0nh ${x}% l\u1ED9 tr\xECnh (${g}/${y} m\u1EE5c)`:"Ch\u01B0a c\xF3 kh\xF3a h\u1ECDc \u0111\u01B0\u1EE3c giao"}</span>
            </button>

            <button type="button" data-shome-goto="materials" class="shome-summary-card cursor-pointer">
              <span class="shome-summary-kicker">T\xE0i li\u1EC7u m\u1EDBi \xB7 Kho t\xE0i li\u1EC7u</span>
              <strong class="shome-summary-metric">${E.length} t\xE0i li\u1EC7u l\u1EDBp h\u1ECDc</strong>
              <span class="shome-summary-meta">${L?`${d(L)}: `:""}${d(U)}</span>
            </button>
          </div>

          <div class="shome-scene-wrap" aria-hidden="true">${Yo(a)}</div>
        </section>
      `}if(e.studentTab==="materials"){const a=["T\u1EA5t c\u1EA3",...Ai];return`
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
            ${hs()}
          </div>
        </div>
      `}if(e.studentTab==="exams"){const a=e.data.exams||[];if(e.examLobbyId){const m=a.find(h=>h.id===e.examLobbyId);if(m)return Qo(m,t);e.examLobbyId=null}const i=ss(),s=(Array.isArray(e.data?.examReminders)?e.data.examReminders:[]).filter(m=>m&&m.id&&!i.has(String(m.id))),r=s.length>0?`<div class="space-y-2.5 mb-5" id="student-exam-reminders">
              ${s.slice(0,5).map(m=>`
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

          ${r}

          <div class="flex flex-wrap gap-2 mb-4 md:mb-6 mob-chip-rail">
            ${c.map(m=>`
              <button type="button" data-exam-filter="${m.key}" class="chip-tab px-4 py-2 min-h-[38px] rounded-full text-xs font-bold inline-flex items-center justify-center cursor-pointer ${e.examFilter===m.key?"active":""}">
                ${d(m.label)}
              </button>
            `).join("")}
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-2 gap-3.5 sm:gap-5">
            ${u.length===0?`<div class="surface-panel p-8 text-center text-sm text-ink-muted lg:col-span-2">${a.length===0?"C\xF4 Mai ch\u01B0a giao \u0111\u1EC1 thi n\xE0o.":"Ch\u01B0a c\xF3 \u0111\u1EC1 thi n\xE0o trong m\u1EE5c n\xE0y."}</div>`:u.map((m,h)=>{const f=t.submissions.filter(M=>M.examId===m.id).slice(-1)[0],y=Number((e.data?.examAttemptCounts||{})[m.id]||0),g=Ha(m,t.submissions),x=jo(m),E=l[h%l.length],D=!!(m.audioUrl||m.ttsAudioScript),U=D?"exam-pill-listening":m.mode==="pdf_sheet"?"exam-pill-pdf":"exam-pill-online",L=D?"LISTENING":m.mode==="pdf_sheet"?"PDF PHI\u1EBEU T\xD4":"ONLINE",T=g.notOpenedYet?'<span class="px-2.5 py-0.5 rounded-full text-xs font-bold shrink-0 whitespace-nowrap bg-amber-50 text-amber-800">Ch\u01B0a m\u1EDF</span>':g.isClosed?'<span class="px-2.5 py-0.5 rounded-full text-xs font-bold shrink-0 whitespace-nowrap bg-rose-50 text-rose-700">\u0110\xE3 \u0111\xF3ng</span>':`<span class="px-2.5 py-0.5 rounded-full text-xs font-bold shrink-0 whitespace-nowrap ${x?"bg-emerald-50 text-emerald-700":"bg-amber-50 text-amber-800"}">${x?"\u0110\xE3 m\u1EDF \u0111\xE1p \xE1n":"\u0110ang kh\xF3a \u0111\xE1p \xE1n"}</span>`,A=!!(f&&(f.scoreHidden||f.score===null||f.score===void 0)),b=f?A?'<span class="text-xs font-bold text-amber-700">\u0110\xE3 n\u1ED9p \xB7 Ch\u1EDD c\xF4ng b\u1ED1 \u0111i\u1EC3m</span>':`<span class="text-xs font-extrabold text-emerald-700 tabular-nums">\u0110i\u1EC3m g\u1EA7n nh\u1EA5t: ${Number(f.score).toFixed(1).replace(".",",")}/10</span>`:'<span class="text-xs text-ink-muted font-medium">Ch\u01B0a l\xE0m \u0111\u1EC1 n\xE0y</span>',w=g.canEnter?f?"Xem & L\xE0m l\u1EA1i":"V\xE0o ph\xF2ng thi":f?"Xem k\u1EBFt qu\u1EA3":"Xem th\xF4ng tin";return`
                        <div class="course-row-card overflow-hidden flex flex-col justify-between min-w-0">
                          <div class="min-w-0">
                            <div class="h-2 ${E}"></div>
                            <div class="p-4 sm:p-5 min-w-0">
                              <div class="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                                <div class="flex flex-wrap items-center gap-1.5">
                                  <span class="exam-pill-thpt px-2.5 py-0.5 text-xs font-extrabold tracking-wide">THPT</span>
                                  <span class="${U} px-2.5 py-0.5 text-xs font-extrabold tracking-wide">${L}</span>
                                </div>
                                ${T}
                              </div>
                              <h2 class="text-base sm:text-lg font-extrabold text-ink-navy font-display break-words">${d(m.title)}</h2>
                              <p class="text-xs sm:text-sm text-ink-muted mt-1 leading-relaxed break-words">${d(m.description||"")}</p>
                              <div class="mt-3.5 flex flex-wrap items-center gap-2 text-xs text-ink-muted font-semibold tabular-nums">
                                <span class="meta-pill inline-flex items-center gap-1">${k.clock} ${Number(m.durationMinutes)>0?`${m.durationMinutes} ph\xFAt`:"Kh\xF4ng gi\u1EDBi h\u1EA1n"}</span>
                                <span class="meta-pill">${(m.questions||[]).length} c\xE2u h\u1ECFi</span>
                                <span class="meta-pill">${d(os(m))}</span>
                                <span class="meta-pill">${y} l\u01B0\u1EE3t l\xE0m</span>
                                ${g.hasPassword?'<span class="meta-pill">\u{1F512} C\xF3 m\u1EADt kh\u1EA9u</span>':""}
                                ${g.maxAttempts>0?`<span class="meta-pill">T\u1ED1i \u0111a ${g.maxAttempts} l\u01B0\u1EE3t</span>`:""}
                              </div>
                            </div>
                          </div>

                          <div class="px-4 sm:px-5 py-3.5 bg-slate-50/70 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                            ${b}
                            <button type="button" data-open-exam="${d(m.id)}" class="btn-cobalt px-4 py-2 min-h-[38px] rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1 shrink-0 cursor-pointer">
                              <span>${w}</span>
                              <span aria-hidden="true">\u203A</span>
                            </button>
                          </div>
                        </div>
                      `}).join("")}
          </div>
        </div>
      `}if(e.studentTab==="courses"){const a=e.data.courses||[];if(e.courseJourneyCourseId){const i=a.find(s=>s.id===e.courseJourneyCourseId);if(i)return qi(i);e.courseJourneyCourseId=null}return`
        <div>
          <div class="mb-6 mob-hide">
            <h1 class="text-2xl sm:text-3xl font-extrabold text-ink-navy font-display">Danh s\xE1ch Kh\xF3a h\u1ECDc L\u1EDBp C\xF4 Mai</h1>
            <p class="text-sm text-ink-muted mt-0.5">L\u1ED9 tr\xECnh \xF4n t\u1EADp b\xE1m s\xE1t ch\u01B0\u01A1ng tr\xECnh v\xE0 \u0111\u1EC1 thi THPT Qu\u1ED1c gia.</p>
          </div>
          ${Zo(a)}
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
          ${Xo(t.submissions)}
        </div>

        <!-- Scoreboard Table -->
        <div class="min-w-0">
          <div class="mob-grade-list sm:hidden">
            ${n.length===0?'<div class="surface-panel p-5 text-center text-ink-muted text-sm">Em ch\u01B0a c\xF3 b\xE0i n\u1ED9p n\xE0o. H\xE3y v\xE0o Ph\xF2ng luy\u1EC7n \u0111\u1EC1 \u0111\u1EC3 l\xE0m b\xE0i \u0111\u1EA7u ti\xEAn nh\xE9!</div>':n.map(a=>{const i=!!(a.scoreHidden||a.score===null||a.score===void 0),s=i?'<span class="px-2 py-0.5 rounded-full text-xs font-extrabold bg-amber-50 text-amber-800 shrink-0">Ch\u1EDD c\xF4ng b\u1ED1</span>':`<span class="px-2 py-0.5 rounded-full text-xs font-extrabold tabular-nums shrink-0 ${a.score>=8?"bg-emerald-50 text-emerald-700":a.score>=6.5?"bg-amber-50 text-amber-800":"bg-rose-50 text-rose-700"}">${Number(a.score).toFixed(1).replace(".",",")}\u0111</span>`;return`
                        <article class="mob-grade-card">
                          <div class="mob-grade-row1">
                            <span class="mob-grade-title font-bold text-sm text-ink-navy truncate" style="flex:1; min-width:0;">${d(a.examTitle)}</span>
                            ${s}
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
    `}function tc(){const t=Ae(),n=ns(t.code),a=ec(n),i=[{key:"home",label:"Trang ch\u1EE7",shortLabel:"Trang ch\u1EE7",icon:k.home},{key:"materials",label:"Kho t\xE0i li\u1EC7u",shortLabel:"T\xE0i li\u1EC7u",icon:k.doc},{key:"exams",label:"Ph\xF2ng luy\u1EC7n \u0111\u1EC1",shortLabel:"Luy\u1EC7n \u0111\u1EC1",icon:k.exam},{key:"courses",label:"Kh\xF3a h\u1ECDc",shortLabel:"Kh\xF3a h\u1ECDc",icon:k.gradCap},{key:"results",label:"K\u1EBFt qu\u1EA3 h\u1ECDc t\u1EADp",shortLabel:"K\u1EBFt qu\u1EA3",icon:k.chart}],s={home:"Trang ch\u1EE7 h\u1ECDc sinh",materials:"Kho t\xE0i li\u1EC7u l\u1EDBp",exams:e.examLobbyId?"Th\xF4ng tin \u0111\u1EC1 thi":"Ph\xF2ng luy\u1EC7n \u0111\u1EC1",courses:"L\u1ED9 tr\xECnh kh\xF3a h\u1ECDc",results:"K\u1EBFt qu\u1EA3 h\u1ECDc t\u1EADp"};return ps({role:"student",navAttr:"data-nav-tab",navItems:i,activeKey:e.studentTab,topTitle:s[e.studentTab]||"C\u1ED5ng h\u1ECDc sinh",topBadge:t.className?`L\u1EDBp ${t.className}`:"Ch\u01B0a ph\xE2n l\u1EDBp",userLabel:t.code?`${t.name} \xB7 ${t.code}`:t.name||"H\u1ECDc sinh",contentHtml:a})}function nc(t){const n=Array.isArray(t?.questions)?t.questions:[],a=n.length;if(!!!(t?.shuffleQuestions&&t?.mode!=="pdf_sheet")||a===0)return{questionOrder:Array.from({length:a},(m,h)=>h),optionOrders:{}};const s=new Set((Array.isArray(t.passages)?t.passages:[]).map(m=>String(m?.id||"").trim()).filter(Boolean)),r=[],c=new Map;n.forEach((m,h)=>{const f=String(m?.passageId||"").trim();if(f&&(s.size===0||s.has(f))){if(!c.has(f)){const y=[];c.set(f,y),r.push(y)}c.get(f).push(h)}else r.push([h])});for(let m=r.length-1;m>0;m-=1){const h=Math.floor(Math.random()*(m+1)),f=r[m];r[m]=r[h],r[h]=f}const u=r.flat(),l={};return n.forEach((m,h)=>{if(String(m?.type||"mcq").trim().toLowerCase()==="mcq"){const y=Array.isArray(m?.options)?m.options.slice(0,6):["A","B","C","D"];if(y.length>=2){const g=Array.from({length:y.length},(x,E)=>E);for(let x=g.length-1;x>0;x-=1){const E=Math.floor(Math.random()*(x+1)),D=g[x];g[x]=g[E],g[E]=D}l[h]=g}}}),{questionOrder:u,optionOrders:l}}function ac(t){const n=document.getElementById("exam-proctor-pill");n&&(n.textContent=`\u{1F6E1} Gi\xE1m s\xE1t \xB7 C\u1EA3nh b\xE1o: ${t}`,n.classList.remove("is-warn","is-danger"),t>=3?n.classList.add("is-danger"):t>=1&&n.classList.add("is-warn"))}function bs(t){if(mt(),!t||t.proctorMode!=="fullscreen"||!e.activeExam||e.activeExam.result)return;let n=0;const a=()=>{if(e.screen!=="exam"||!e.activeExam||e.activeExam.result){mt();return}const r=Date.now();if(r-n<600)return;n=r,e.activeExam.proctorWarnings=Number(e.activeExam.proctorWarnings||0)+1;const c=e.activeExam.proctorWarnings;K(),ac(c),_(`C\u1EA3nh b\xE1o gi\xE1m s\xE1t (${c}): Vui l\xF2ng kh\xF4ng chuy\u1EC3n tab ho\u1EB7c r\u1EDDi m\xE0n h\xECnh l\xE0m b\xE0i!`,"warning")},i=()=>{(document.hidden||document.visibilityState==="hidden")&&a()},s=()=>{document.activeElement?.tagName!=="IFRAME"&&a()};document.addEventListener("visibilitychange",i),I.addEventListener("blur",s),Ln=()=>{document.removeEventListener("visibilitychange",i),I.removeEventListener("blur",s)}}function ic(){ut();const t=e.activeExam;if(!t||!t.result||t.labAutoLogoutCancelled)return;const n=(e.data?.exams||[]).find(i=>i.id===t.examId),a=e.currentUser?.role==="teacher"&&!e.previewingAsStudent;!n?.computerLabAutoLogout||a||(t.labAutoLogoutRemaining=5,Mn=setInterval(async()=>{const i=e.activeExam;if(!i||!i.result||i.labAutoLogoutCancelled||e.screen!=="exam"){ut();return}i.labAutoLogoutRemaining=Math.max(0,Number(i.labAutoLogoutRemaining||0)-1);const s=document.getElementById("lab-autologout-seconds");s&&(s.textContent=String(i.labAutoLogoutRemaining)),i.labAutoLogoutRemaining<=0&&(ut(),await es())},1e3))}function sc(t,n){const a=!!(t?.hasPassword||String(t?.password||"").trim()),i=!!t?.requireStudentVerify,s=Ae(),r=`
      <form id="exam-entry-gate-form" class="space-y-4">
        ${i?`
              <div class="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
                <div class="font-extrabold text-ink-navy text-sm">X\xE1c nh\u1EADn th\xF4ng tin th\xED sinh</div>
                <div class="flex justify-between gap-2"><span class="text-ink-muted">H\u1ECD v\xE0 t\xEAn:</span><strong class="text-ink-navy">${d(s?.name||e.currentUser?.name||"")}</strong></div>
                <div class="flex justify-between gap-2"><span class="text-ink-muted">M\xE3 h\u1ECDc sinh:</span><strong class="text-ink-navy tabular-nums">${d(s?.code||e.currentUser?.code||"")}</strong></div>
                <div class="flex justify-between gap-2"><span class="text-ink-muted">L\u1EDBp:</span><strong class="text-ink-navy">${d(s?.className||"Ch\u01B0a ph\xE2n l\u1EDBp")}</strong></div>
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
    `;$e("X\xE1c nh\u1EADn v\xE0o ph\xF2ng thi",r,"max-w-md");const c=document.getElementById("btn-exam-entry-cancel");c&&(c.onclick=ie);const u=document.getElementById("exam-entry-gate-form"),l=document.getElementById("exam-entry-password-input"),m=document.getElementById("exam-verify-checkbox"),h=document.getElementById("exam-entry-gate-error");l&&!ii()&&setTimeout(()=>l.focus(),30),u&&(u.onsubmit=f=>{if(f.preventDefault(),i&&m&&!m.checked){h&&(h.textContent="Vui l\xF2ng \u0111\xE1nh d\u1EA5u x\xE1c nh\u1EADn th\xF4ng tin h\u1ECDc sinh.",h.classList.remove("hidden"));return}const y=a?String(l?.value||"").trim():"";if(a&&!y){h&&(h.textContent="Vui l\xF2ng nh\u1EADp m\u1EADt kh\u1EA9u \u0111\u1EC1 thi.",h.classList.remove("hidden")),l?.focus();return}ie(),n({examPassword:y,verifiedStudent:!0})})}function rc(t,n){$e("Nh\u1EADp l\u1EA1i m\u1EADt kh\u1EA9u \u0111\u1EC1 thi",`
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
      `,"max-w-sm");const a=document.getElementById("btn-exam-retry-cancel");a&&(a.onclick=ie);const i=document.getElementById("exam-password-retry-form"),s=document.getElementById("exam-retry-password-input");s&&!ii()&&setTimeout(()=>s.focus(),30),i&&(i.onsubmit=r=>{r.preventDefault();const c=String(s?.value||"").trim();if(!c){s?.focus();return}e.activeExam&&(e.activeExam.examPassword=c,K()),ie(),sn(n)})}function an(){e.activeExam&&(e.activeExam.timerId&&(clearInterval(e.activeExam.timerId),e.activeExam.timerId=null),!(e.activeExam.result||e.activeExam.unlimitedTime||e.activeExam.remainingSec===null)&&(e.activeExam.timerId=setInterval(()=>{if(!e.activeExam||e.activeExam.result)return;e.activeExam.remainingSec-=1,K();const t=document.getElementById("exam-countdown");t&&(t.textContent=ys(e.activeExam.remainingSec)),e.activeExam.remainingSec<=0&&sn(!0)},1e3)))}function vs(t,n={}){ut(),e.activeExam&&e.activeExam.timerId&&clearInterval(e.activeExam.timerId),mt();const{questionOrder:a,optionOrders:i}=nc(t),s=t.durationMinutes,c=s!=null&&s!==""?Number(s):15,u=Number.isFinite(c)&&c<=0,l=u?null:(Number.isFinite(c)&&c>0?c:15)*60;if(e.screen="exam",e.examShowQMap=!1,e.activeExam={examId:t.id,answers:{},flagged:{},currentQ:0,remainingSec:l,unlimitedTime:u,questionOrder:a,optionOrders:i,examPassword:String(n.examPassword||""),proctorWarnings:0,startedAtMs:Date.now(),labAutoLogoutRemaining:5,labAutoLogoutCancelled:!1,timerId:null,result:null,submitting:!1},u||an(),t.proctorMode==="fullscreen"){try{document.documentElement&&typeof document.documentElement.requestFullscreen=="function"&&!document.fullscreenElement&&Promise.resolve(document.documentElement.requestFullscreen()).catch(()=>{})}catch{}bs(t)}K(),C(),De()}function Rn(t,n={}){const a=(e.data?.exams||[]).find(l=>l.id===t);if(!a)return;const i=Ae(),s=ns(i?.code),r=Ha(a,s.submissions);if(!r.canEnter){_(r.blockReason||"Hi\u1EC7n kh\xF4ng th\u1EC3 v\xE0o l\xE0m \u0111\u1EC1 thi n\xE0y.","warning");return}const c=!!(r.hasPassword&&!r.isTeacherPreview),u=!!(a.requireStudentVerify&&!r.isTeacherPreview);if(!n.skipGate&&(c||u)){sc(a,l=>{vs(a,l)});return}vs(a,n)}function ys(t){if(t==null)return"\u221E";const n=Math.max(0,t),a=Math.floor(n/60),i=n%60;return`${String(a).padStart(2,"0")}:${String(i).padStart(2,"0")}`}async function sn(t=!1){const n=e.activeExam;if(!n||n.result||n.submitting)return;n.submitting=!0,n.timerId&&(clearInterval(n.timerId),n.timerId=null),dt();const a=(e.data?.exams||[]).find(r=>r.id===n.examId);if(!a){n.submitting=!1;return}const i=Ae(),s=n.startedAtMs?Math.max(0,Math.round((Date.now()-n.startedAtMs)/1e3)):n.unlimitedTime||n.remainingSec===null?0:Math.max(0,Number(a.durationMinutes||15)*60-Number(n.remainingSec||0));try{const r=await fetch("/api/submit",{method:"POST",headers:Ce({"Content-Type":"application/json"}),body:JSON.stringify({examId:a.id,answers:n.answers,studentCode:i?.code||e.currentUser?.code,examPassword:n.examPassword||"",proctorWarnings:Number(n.proctorWarnings||0),durationSeconds:s})});if(r.status===401){n.submitting=!1,mt(),zt(),C(),_("Phi\xEAn \u0111\u0103ng nh\u1EADp \u0111\xE3 h\u1EBFt h\u1EA1n, vui l\xF2ng \u0111\u0103ng nh\u1EADp l\u1EA1i.","error");return}const c=await r.json();if(!r.ok||!c.ok){if(n.submitting=!1,r.status===403&&String(c.error||"").toLowerCase().includes("m\u1EADt kh\u1EA9u")){!t&&!n.unlimitedTime&&n.remainingSec>0&&an(),rc(c.error,t);return}_(c.error||"N\u1ED9p b\xE0i th\u1EA5t b\u1EA1i, vui l\xF2ng th\u1EED l\u1EA1i.","error"),!t&&!n.unlimitedTime&&n.remainingSec>0&&an();return}mt();try{document.fullscreenElement&&typeof document.exitFullscreen=="function"&&Promise.resolve(document.exitFullscreen()).catch(()=>{})}catch{}n.submitting=!1,c.submission&&(e.data.submissions=e.data.submissions||[],e.data.submissions.push(c.submission));const u=!!(c.result?.scoreHidden||c.result?.revealScore===!1);n.result={score:u?null:Number(c.result?.score||0),correctCount:u?null:Number(c.result?.correctCount||0),total:Number(c.result?.total||0),revealScore:!u,scoreHidden:u,revealAnswers:!!c.result?.revealAnswers,details:c.result?.details||[],proctorWarnings:Number(c.result?.proctorWarnings??n.proctorWarnings??0),durationSeconds:Number(c.result?.durationSeconds??s),auto:t},n.resultView="summary",n.resultMenuOpen=!1,n.labAutoLogoutRemaining=5,n.labAutoLogoutCancelled=!1,K(),await Kt();const l=[];if((e.data?.courses||[]).forEach(m=>{const h=ge(m);h.units.forEach(f=>{(f.items||[]).forEach(y=>{y.type==="exam"&&y.examId===a.id&&l.push({courseId:h.id,itemId:y.id})})})}),e.courseExamReturnContext?.courseId&&e.courseExamReturnContext?.itemId){const m=e.courseExamReturnContext;l.some(h=>h.courseId===m.courseId&&h.itemId===m.itemId)||l.push({courseId:m.courseId,itemId:m.itemId}),e.courseExamReturnContext=null}if(a.autoSyncCourseProgress!==!1){const m=u?null:n.result.score;for(const h of l)if(Ui(h.courseId,{itemId:h.itemId,pct:100,completed:!0,score:m}),e.sessionToken)try{await fetch("/api/course/progress",{method:"POST",headers:Ce({"Content-Type":"application/json"}),body:JSON.stringify({courseId:h.courseId,itemId:h.itemId,pct:100,completed:!0,score:m})})}catch{}}C(),ic(),_(t?"\u0110\xE3 h\u1EBFt th\u1EDDi gian! H\u1EC7 th\u1ED1ng t\u1EF1 \u0111\u1ED9ng n\u1ED9p b\xE0i.":u?"N\u1ED9p b\xE0i th\xE0nh c\xF4ng! K\u1EBFt qu\u1EA3 \u0111ang ch\u1EDD gi\xE1o vi\xEAn c\xF4ng b\u1ED1.":`N\u1ED9p b\xE0i th\xE0nh c\xF4ng! \u0110i\u1EC3m c\u1EE7a em: ${Je(n.result.score)}/10`,"success")}catch{n.submitting=!1,_("M\u1EA5t k\u1EBFt n\u1ED1i m\xE1y ch\u1EE7 khi n\u1ED9p b\xE0i. Vui l\xF2ng th\u1EED l\u1EA1i.","error"),!t&&!n.unlimitedTime&&n.remainingSec>0&&an()}}function oc(){return re().reducedMotion?"":`<div class="confetti-layer pointer-events-none" style="position:absolute;inset:0;height:185px;z-index:20;" aria-hidden="true">${Array.from({length:24},(n,a)=>{const i=((a*4.2+3)%94).toFixed(1),s=(a%6*.14).toFixed(2),r=(2.2+a%4*.35).toFixed(2);return`<span class="confetti-piece" style="left:${i}%;top:0;animation-delay:${s}s;animation-duration:${r}s;"></span>`}).join("")}</div>`}function cc(){const t=Ae(),n=e.activeExam,a=(e.data?.exams||[]).find(h=>h.id===n?.examId),i=a?.questions?.length||0,s=nn(n),r=!!n?.result,c=a?.showLeaderboard!==!1;if(r){const h=!!n?.resultMenuOpen;return`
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
      `}const u=Number(n?.proctorWarnings||0),l=u>=3?"is-danger":u>=1?"is-warn":"",m=n?.unlimitedTime||n?.remainingSec===null?"\u221E Kh\xF4ng gi\u1EDBi h\u1EA1n":ys(n?.remainingSec||0);return`
      <header id="exam-topbar" class="sticky top-0 z-30 bg-white border-b border-slate-200">
        <div class="exam-topbar-inner max-w-6xl mx-auto px-3 sm:px-6 py-1.5 md:py-0 md:h-16 flex flex-wrap md:flex-nowrap items-center justify-between gap-x-2 gap-y-1.5 md:gap-3">
          <div class="exam-topbar-brand order-1 flex items-center gap-2 sm:gap-3 min-w-0 flex-1 py-0">
            ${us({compactExam:!0})}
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
              C\xE2u ${s}/${i}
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
    `}function lc(){const t=e.activeExam,n=(e.data?.exams||[]).find(L=>L.id===t?.examId);if(!n)return"";const a=Array.isArray(n.questions)?n.questions:[],i=a.length,s=nn(t),r=n.showLeaderboard!==!1;if(t.result){const L=t.result,T=Array.isArray(L.details)?L.details:[],A=Number(L.total||T.length||i||0),b=!!(L.scoreHidden||L.revealScore===!1),w=Number(L.correctCount||0),M=nn(t),$=T.length>0?T.filter(H=>String(H.type||"").toLowerCase()==="tf_group"&&Array.isArray(H.statementDetails)?!H.statementDetails.some(F=>String(F.picked||"").trim()):!String(H.chosen??H.picked??"").trim()).length:Math.max(0,A-M),B=Math.max(0,A-w-$),O=b?"\u2014":Number(L.score||0).toFixed(1).replace(".",","),V=t.resultView==="answers"?"answers":"summary",G=e.currentUser?.role==="teacher"&&!e.previewingAsStudent,q=!!(n.computerLabAutoLogout&&!G&&!t.labAutoLogoutCancelled);if(V==="answers"){const H='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="w-3.5 h-3.5" aria-hidden="true"><polyline points="20 6 9 17 4 12" /></svg>',F='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="w-3.5 h-3.5" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>',P='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="w-3.5 h-3.5" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12" /></svg>';return`
          <div class="eresult-stage is-answers">
            <div class="eresult-answers-wrap">
              <button type="button" id="btn-eresult-back-summary" class="eresult-back-link">
                <span aria-hidden="true">\u2190</span>
                <span>Quay l\u1EA1i k\u1EBFt qu\u1EA3</span>
              </button>

              <h1 class="eresult-answers-heading">\u0110\xE1p \xE1n &amp; l\u1EDDi gi\u1EA3i</h1>
              <p class="eresult-answers-sub tabular-nums">
                ${b?`B\xE0i l\xE0m g\u1ED3m ${A} c\xE2u \xB7 \u0110i\u1EC3m \u0111ang ch\u1EDD gi\xE1o vi\xEAn c\xF4ng b\u1ED1`:`\u0110i\u1EC3m c\u1EE7a em: ${d(O)} \xB7 \u0110\xFAng ${w}/${A} c\xE2u`}
              </p>

              ${L.revealAnswers?`<div class="eresult-q-list">
                      ${T.map((R,z)=>{const ne=String(R.type||"").toLowerCase(),Q=!!(R.isRight??R.isCorrect),se=String(R.question??R.q??"").trim(),te=String(R.explanation??"").trim();if(ne==="tf_group"&&Array.isArray(R.statementDetails)){const We=R.statementDetails,ze=Number(R.correctSubCount||0),it=Number(R.totalSubCount||We.length||0),un=We.some(Me=>String(Me.picked||"").trim()),Wn=un&&ze>0&&!Q,Pt=!un,zn=Q?"is-correct":Pt?"is-unanswered":Wn?"is-partial":"is-wrong",Kn=Q?H:Pt?P:F,mn=Number(R.points||0),Jn=Number(R.earnedPoints||0),Ht=mn>0?` \xB7 +${Jn.toFixed(2).replace(/\.?0+$/,"").replace(".",",")}/${mn.toFixed(2).replace(/\.?0+$/,"").replace(".",",")}\u0111`:"",vt=ls({question:se,statements:We}),Zn=We.map(Me=>{const pn=!!Me.isCorrect,hn=ds(Me.picked,vt.trueLabel,vt.falseLabel),fn=ds(Me.correct,vt.trueLabel,vt.falseLabel);return`
                                  <li class="eresult-tfg-item ${pn?"is-right":"is-wrong"}">
                                    <span class="eresult-tfg-key">${d(String(Me.key||"a"))})</span>
                                    <span class="eresult-tfg-text">${He(String(Me.text||""))}</span>
                                    <span class="eresult-tfg-ans">
                                      ${pn?`<strong class="eresult-ans-correct">${d(hn)} \u2713</strong>`:Me.picked?`<span class="eresult-ans-wrong">${d(hn)}</span> \xB7 \u0110\xFAng: <strong class="eresult-ans-correct">${d(fn)}</strong>`:`<span>Ch\u01B0a ch\u1ECDn</span> \xB7 \u0110\xFAng: <strong class="eresult-ans-correct">${d(fn)}</strong>`}
                                    </span>
                                  </li>
                                `}).join("");return`
                              <article class="eresult-q-card">
                                <span class="eresult-status-icon ${zn}" aria-label="${Q?"\u0110\xFAng":Pt?"Ch\u01B0a l\xE0m":"\u0110\xFAng m\u1ED9t ph\u1EA7n / Sai"}">${Kn}</span>
                                <div class="eresult-q-body">
                                  <h2 class="eresult-q-title">C\xE2u ${z+1}. ${He(se)}</h2>
                                  <p class="eresult-q-choice">\u0110\xFAng <strong class="${Q?"eresult-ans-correct":""}">${ze}/${it} \xFD</strong>${Ht}</p>
                                  <ul class="eresult-tfg-list">${Zn}</ul>
                                  ${te?`<p class="eresult-q-explain">L\u1EDDi gi\u1EA3i: ${d(te)}</p>`:""}
                                </div>
                              </article>
                            `}const le=String(R.chosen??R.picked??"").trim(),de=!le,at=String(R.correct??"").trim(),gt=Q?"is-correct":de?"is-unanswered":"is-wrong",bt=Q?H:de?P:F,Ge=Q?`Em ch\u1ECDn <strong class="eresult-ans-correct">${d(le)}</strong>`:de?`Em ch\u01B0a tr\u1EA3 l\u1EDDi \xB7 \u0110\xE1p \xE1n \u0111\xFAng <strong class="eresult-ans-correct">${d(at)}</strong>`:`Em ch\u1ECDn <strong class="eresult-ans-wrong">${d(le)}</strong> \xB7 \u0110\xE1p \xE1n \u0111\xFAng <strong class="eresult-ans-correct">${d(at)}</strong>`;return`
                            <article class="eresult-q-card">
                              <span class="eresult-status-icon ${gt}" aria-label="${Q?"\u0110\xFAng":de?"Ch\u01B0a l\xE0m":"Sai"}">${bt}</span>
                              <div class="eresult-q-body">
                                <h2 class="eresult-q-title">C\xE2u ${z+1}. ${He(se)}</h2>
                                <p class="eresult-q-choice">${Ge}</p>
                                ${te?`<p class="eresult-q-explain">L\u1EDDi gi\u1EA3i: ${d(te)}</p>`:""}
                              </div>
                            </article>
                          `}).join("")}
                    </div>`:`<div class="eresult-locked-card">
                      <b>C\xF4 Mai \u0111ang t\u1EA1m kh\xF3a \u0111\xE1p \xE1n chi ti\u1EBFt</b> \u0111\u1EC3 c\xE1c b\u1EA1n kh\xE1c trong l\u1EDBp ho\xE0n th\xE0nh b\xE0i thi. Khi c\xF4 m\u1EDF kh\xF3a \u0111\xE1p \xE1n, em s\u1EBD xem \u0111\u01B0\u1EE3c t\u1EEBng c\xE2u \u0111\xFAng/sai v\xE0 l\u1EDDi gi\u1EA3i t\u1EA1i m\u1EE5c <b>\u0110\u1EC1 thi</b>.
                    </div>`}
            </div>
          </div>
        `}const j=q?`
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
          ${!b&&L.score>=8?oc():""}
          <section class="eresult-card" aria-label="K\u1EBFt qu\u1EA3 b\xE0i thi">
            <div class="eresult-eyebrow">\u0110\xC3 HO\xC0N TH\xC0NH B\xC0I THI</div>
            <h1 class="eresult-exam-title">${d(n.title)}</h1>

            ${b?`
                  <div class="exam-notice-banner is-warn my-5 text-left justify-start" id="exam-score-pending-card">
                    <div>
                      <div class="font-extrabold text-sm">\u0110i\u1EC3m s\u1ED1 \u0111ang ch\u1EDD c\xF4ng b\u1ED1</div>
                      <div class="text-xs mt-1 opacity-90">
                        ${n.revealScoreMode==="after_close"?"C\xF4 Mai \u0111\xE3 c\xE0i \u0111\u1EB7t c\xF4ng b\u1ED1 \u0111i\u1EC3m sau khi h\u1EBFt h\u1EA1n l\xE0m b\xE0i. K\u1EBFt qu\u1EA3 s\u1EBD hi\u1EC3n th\u1ECB khi \u0111\u1EC1 thi \u0111\xF3ng.":"C\xF4 Mai \u0111\xE3 t\u1EAFt hi\u1EC3n th\u1ECB \u0111i\u1EC3m t\u1EF1 \u0111\u1ED9ng cho \u0111\u1EC1 thi n\xE0y. B\xE0i l\xE0m c\u1EE7a em \u0111\xE3 \u0111\u01B0\u1EE3c l\u01B0u an to\xE0n."}
                      </div>
                    </div>
                  </div>
                  <p class="eresult-breakdown tabular-nums">
                    <span>\u0110\xE3 n\u1ED9p b\xE0i g\u1ED3m <strong>${A} c\xE2u h\u1ECFi</strong></span>
                  </p>
                `:`
                  <div class="eresult-score-row" aria-label="\u0110i\u1EC3m s\u1ED1 ${d(O)} tr\xEAn 10">
                    <span class="eresult-score-val">${d(O)}</span>
                    <span class="eresult-score-denom">/10</span>
                  </div>

                  <p class="eresult-breakdown tabular-nums">
                    <strong>\u0110\xFAng ${w}/${A} c\xE2u</strong>
                    <span class="eresult-dot-sep">\xB7</span>
                    <span>Sai ${B}</span>
                    <span class="eresult-dot-sep">\xB7</span>
                    <span>Ch\u01B0a l\xE0m ${$}</span>
                  </p>
                `}

            ${j}

            <div class="eresult-actions">
              ${!b||L.revealAnswers?`<button type="button" id="btn-eresult-view-answers" class="eresult-btn-primary">
                       Xem \u0111\xE1p \xE1n
                     </button>`:`<button type="button" id="btn-exam-back-dash-secondary" data-eresult-home="1" class="eresult-btn-primary">
                       V\u1EC1 trang ch\u1EE7
                     </button>`}
              ${r?`<button type="button" id="btn-result-to-leaderboard" data-exam-id="${d(n.id)}" class="eresult-btn-outline">
                       <span class="eresult-trophy-icon" aria-hidden="true">${k.trophy}</span>
                       <span>Xem b\u1EA3ng x\u1EBFp h\u1EA1ng</span>
                     </button>`:""}
            </div>
          </section>
          ${r?`<div class="eresult-leaderboard-wrap">${gs(n)}</div>`:""}
        </div>
      `}const c=Array.isArray(t.questionOrder)&&t.questionOrder.length===i?t.questionOrder:Array.from({length:i},(L,T)=>T),u=t.optionOrders&&typeof t.optionOrders=="object"?t.optionOrders:{},l=Array.isArray(n.passages)?n.passages:[],m=new Map(l.filter(L=>L&&L.id).map(L=>[String(L.id),L])),h=e.examShowQMap?`
        <div class="qmap-sheet-wrap">
          <div id="exam-qmap-backdrop" class="qmap-backdrop"></div>
          <div id="exam-qmap-panel" class="${n.mode==="pdf_sheet"?"max-w-6xl":"max-w-3xl"} mx-auto mb-4 surface-panel p-4 sm:p-5">
            <div class="flex items-start justify-between gap-2 mb-3">
              <div class="flex flex-wrap items-center justify-between gap-2 flex-1 min-w-0">
                <div class="text-sm font-extrabold text-ink-navy font-display">B\u1EA3ng theo d\xF5i c\xE2u h\u1ECFi (<span id="qmap-answered-count">${s}</span>/${i})</div>
                <div class="flex items-center gap-3 text-xs text-ink-muted tabular-nums">
                  <span><span class="inline-block w-2.5 h-2.5 rounded bg-brand-red align-middle mr-1"></span>\u0110\xE3 l\xE0m</span>
                  <span><span class="inline-block w-2.5 h-2.5 rounded bg-amber-300 align-middle mr-1"></span>\u0110\xE1nh d\u1EA5u</span>
                  <span><span class="inline-block w-2.5 h-2.5 rounded border border-slate-300 bg-white align-middle mr-1"></span>Ch\u01B0a l\xE0m</span>
                </div>
              </div>
              <button type="button" id="btn-close-qmap" class="md:hidden w-9 h-9 min-h-[36px] rounded-full bg-slate-100 text-ink-navy font-bold inline-flex items-center justify-center shrink-0 cursor-pointer" aria-label="\u0110\xF3ng b\u1EA3ng c\xE2u h\u1ECFi">\u2715</button>
            </div>
            <div class="flex flex-wrap gap-2">
              ${c.map((L,T)=>{const A=a[L];let b="";if(t.flagged?.[L])b="flagged";else if(String(A?.type||"mcq").toLowerCase()==="tf_group"){const w=tn(A,t.answers?.[L]);b=w.complete?"answered":w.partial?"is-partial":""}else b=String(t.answers?.[L]??"").trim()!==""?"answered":"";return`<button type="button" data-jump-q="${T}" data-qmap-orig="${L}" class="palette-btn ${b}">${T+1}</button>`}).join("")}
            </div>
          </div>
        </div>
      `:"",f=n.audioUrl||n.ttsAudioScript?`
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
    `:"",y=a.some(L=>["fill","tf","tf_group"].includes(String(L?.type||"mcq").toLowerCase())),g=`
      <div class="exam-section-header">
        ${n.hideGroupTitles?"":`<div class="text-xs sm:text-sm font-extrabold text-brand-red uppercase tracking-wide font-display">
                 ${y?"B\xC0I THI TR\u1EF0C TUY\u1EBEN":"PH\u1EA6N I. TR\u1EAEC NGHI\u1EC6M NHI\u1EC0U PH\u01AF\u01A0NG \xC1N L\u1EF0A CH\u1ECCN"}
               </div>`}
        <p class="text-xs sm:text-sm text-ink-muted ${n.hideGroupTitles?"":"mt-1"}">
          Th\xED sinh ho\xE0n th\xE0nh t\u1EEB c\xE2u 1 \u0111\u1EBFn c\xE2u ${i}.${n.shuffleQuestions&&n.mode!=="pdf_sheet"?" Th\u1EE9 t\u1EF1 c\xE2u h\u1ECFi v\xE0 \u0111\xE1p \xE1n \u0111\xE3 \u0111\u01B0\u1EE3c tr\u1ED9n cho l\u01B0\u1EE3t l\xE0m n\xE0y.":""}
        </p>
        ${f}
      </div>
    `,x=["A","B","C","D","E","F"];let E="";const D=c.map((L,T)=>{const A=a[L];if(!A)return"";const b=String(A.passageId||"").trim(),w=b?m.get(b):null;let M="";w&&b!==E?(E=b,M=`
            <div class="exam-passage-box">
              ${!n.hideGroupTitles&&w.title?`<div class="exam-passage-head">
                       <span class="exam-passage-badge">\u0110o\u1EA1n v\u0103n / Ng\u1EEF c\u1EA3nh</span>
                       <h3 class="exam-passage-title">${d(w.title)}</h3>
                     </div>`:""}
              <div class="exam-passage-body">${ai(w.content||"")}</div>
              ${w.imageUrl?`<img src="${d(w.imageUrl)}" alt="H\xECnh minh h\u1ECDa \u0111o\u1EA1n v\u0103n" class="exam-q-media-img" />`:""}
              ${w.audioUrl?`<div class="exam-q-media-audio"><audio controls><source src="${d(w.audioUrl)}" /></audio></div>`:""}
            </div>
          `):b||(E="");const $=String(A.type||"mcq").trim().toLowerCase(),B=!!t.flagged?.[L],O=Number(A.points),V=Number.isFinite(O)&&O>0&&!n.hideGroupTitles?`<span class="text-xs font-bold text-ink-muted tabular-nums">(${String(O).replace(".",",")}\u0111)</span>`:"",G=`
          ${A.imageUrl?`<img src="${d(A.imageUrl)}" alt="H\xECnh minh h\u1ECDa c\xE2u ${T+1}" class="exam-q-media-img" />`:""}
          ${A.audioUrl?`<div class="exam-q-media-audio">
                   <span class="text-xs font-bold text-ink-muted">Audio c\xE2u ${T+1}</span>
                   <audio controls><source src="${d(A.audioUrl)}" /></audio>
                 </div>`:""}
        `;let q="";if($==="fill"){const j=String(t.answers?.[L]??"");q=`
            <div class="my-4 flex items-center gap-3 text-xs font-semibold text-ink-muted">
              <span class="h-px flex-1 bg-slate-200"></span>
              <span>\u0110i\u1EC1n c\xE2u tr\u1EA3 l\u1EDDi ng\u1EAFn g\u1ECDn v\xE0o \xF4 b\xEAn d\u01B0\u1EDBi</span>
              <span class="h-px flex-1 bg-slate-200"></span>
            </div>
            <div>
              <label for="exam-fill-${L}" class="sr-only">Tr\u1EA3 l\u1EDDi c\xE2u ${T+1}</label>
              <input
                id="exam-fill-${L}"
                type="text"
                data-fill-q="${L}"
                data-display-idx="${T}"
                value="${d(j)}"
                placeholder="Nh\u1EADp \u0111\xE1p \xE1n c\u1EE7a em..."
                class="exam-fill-input"
                autocomplete="off"
              />
            </div>
          `}else if($==="tf_group"){const j=Array.isArray(A.statements)?A.statements:[],H=t.answers?.[L]&&typeof t.answers[L]=="object"?t.answers[L]:{},F=tn(A,H),{trueLabel:P,falseLabel:R}=ls(A);q=`
            <div class="my-4 flex items-center gap-3 text-xs font-semibold text-ink-muted">
              <span class="h-px flex-1 bg-slate-200"></span>
              <span>Ch\u1ECDn ${d(P)} / ${d(R)} cho t\u1EEBng \xFD \xB7 <strong class="text-ink-navy tabular-nums" data-tfg-progress="${L}">${F.answered}/${F.total} \xFD</strong></span>
              <span class="h-px flex-1 bg-slate-200"></span>
            </div>
            <div class="exam-tfg-list">
              ${j.map((z,ne)=>{const Q=String(z?.key||String.fromCharCode(97+ne)).toLowerCase(),se=String(H[Q]??H[Q.toUpperCase()]??"").trim().toUpperCase(),te=se==="TRUE",le=se==="FALSE";return`
                    <div class="exam-tfg-row" data-tfg-row="${L}-${Q}">
                      <div class="exam-tfg-stem">
                        <span class="exam-tfg-key">${d(Q)})</span>
                        <span class="exam-tfg-text">${He(String(z?.text||""))}</span>
                      </div>
                      <div class="exam-tfg-actions" role="group" aria-label="Ch\u1ECDn ${d(P)} ho\u1EB7c ${d(R)} cho \xFD ${d(Q)}">
                        <button
                          type="button"
                          data-pick-tfg-q="${L}"
                          data-pick-tfg-key="${d(Q)}"
                          data-pick-tfg-val="TRUE"
                          data-display-idx="${T}"
                          class="exam-tfg-choice is-true ${te?"is-selected":""}"
                        >${d(P)}</button>
                        <button
                          type="button"
                          data-pick-tfg-q="${L}"
                          data-pick-tfg-key="${d(Q)}"
                          data-pick-tfg-val="FALSE"
                          data-display-idx="${T}"
                          class="exam-tfg-choice is-false ${le?"is-selected":""}"
                        >${d(R)}</button>
                      </div>
                    </div>
                  `}).join("")}
            </div>
          `}else if($==="tf"){const j=Array.isArray(A.options)&&A.options.length>=2?A.options.slice(0,2):["A. \u0110\xFAng","B. Sai"],H=t.answers?.[L];q=`
            <div class="my-4 flex items-center gap-3 text-xs font-semibold text-ink-muted">
              <span class="h-px flex-1 bg-slate-200"></span>
              <span>Ch\u1ECDn \u0110\xFAng ho\u1EB7c Sai</span>
              <span class="h-px flex-1 bg-slate-200"></span>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              ${["A","B"].map((F,P)=>{const R=String(j[P]||(P===0?"\u0110\xFAng":"Sai")).replace(/^[A-F][.)]\s*/i,"");return`
                    <button type="button" data-pick-q="${L}" data-pick-opt="${F}" data-display-idx="${T}" class="exam-sheet-option ${H===F?"is-selected":""}">
                      <span class="exam-option-badge">${F}</span>
                      <span class="text-sm leading-snug min-w-0 flex-1 break-words">${He(R)}</span>
                    </button>
                  `}).join("")}
            </div>
          `}else{const j=Array.isArray(A.options)&&A.options.length>=2?A.options.slice(0,6):["A","B","C","D"],H=Array.isArray(u[L])&&u[L].length===j.length?u[L]:Array.from({length:j.length},(P,R)=>R),F=t.answers?.[L];q=`
            <div class="my-4 flex items-center gap-3 text-xs font-semibold text-ink-muted">
              <span class="h-px flex-1 bg-slate-200"></span>
              <span>Ch\u1ECDn m\u1ED9t \u0111\xE1p \xE1n \u0111\xFAng</span>
              <span class="h-px flex-1 bg-slate-200"></span>
            </div>
            <div class="${n.mode==="pdf_sheet"?"grid grid-cols-2 sm:grid-cols-4 gap-2.5":"space-y-2.5"}">
              ${H.map((P,R)=>{const z=x[R]||String(R+1),ne=x[P]||z,se=String(j[P]??ne).replace(/^[A-F][.)]\s*/i,"");return`
                    <button type="button" data-pick-q="${L}" data-pick-opt="${ne}" data-display-idx="${T}" class="exam-sheet-option ${F===ne?"is-selected":""}">
                      <span class="exam-option-badge">${z}</span>
                      <span class="text-sm leading-snug min-w-0 flex-1 break-words">${He(se)}</span>
                    </button>
                  `}).join("")}
            </div>
          `}return`
          ${M}
          <div id="q-card-${T}" class="exam-q-card">
            <div class="flex items-center justify-between gap-3">
              <div class="flex items-center gap-2">
                <span class="text-sm sm:text-base font-extrabold text-ink-navy font-display tabular-nums">C\xE2u ${T+1}</span>
                ${V}
              </div>
              <button type="button" data-flag-q="${L}" class="inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 min-h-[36px] rounded-lg text-xs font-bold shrink-0 cursor-pointer transition-colors ${B?"bg-amber-100 text-amber-900 border border-amber-300":"text-ink-muted hover:bg-slate-100"}">
                ${k.flag}
                <span>${B?"\u0110\xE3 \u0111\xE1nh d\u1EA5u":"\u0110\xE1nh d\u1EA5u"}</span>
              </button>
            </div>
            <div class="mt-2.5 text-sm sm:text-[15px] font-bold text-ink-navy leading-relaxed break-words min-w-0">${He(A.question)}</div>
            ${G}
            ${q}
          </div>
        `}).join(""),U=n.mode==="pdf_sheet"?`
      <div class="surface-panel p-3.5 sm:p-5 lg:sticky lg:top-20 max-h-[78dvh] overflow-y-auto min-w-0">
        <div class="text-xs font-extrabold text-brand-red mb-3">\u0110\u1EC1 thi g\u1ED1c</div>
        ${n.fileUrl?n.fileType==="IMAGE"?`<img src="${d(n.fileUrl)}" alt="\u0110\u1EC1 thi" class="w-full rounded-xl border" />`:`<iframe src="${d(n.fileUrl)}" class="w-full h-[42dvh] sm:h-[66dvh] rounded-xl border" title="\u0110\u1EC1 thi PDF"></iframe>`:n.pdfInlineHtml||'<p class="text-sm text-ink-muted">Kh\xF4ng c\xF3 file xem tr\u01B0\u1EDBc.</p>'}
      </div>
    `:"";return`
      <div class="py-4 sm:py-6 px-3 sm:px-6">
        ${h}
        ${n.mode==="pdf_sheet"?`
          <div class="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div class="lg:col-span-6">${U}</div>
            <div class="lg:col-span-6 space-y-4">
              ${g}
              ${D}
            </div>
          </div>
        `:`
          <div class="max-w-3xl mx-auto space-y-4">
            ${g}
            ${D}
          </div>
        `}
      </div>
    `}function xs(){return{appState:e,render:C,saveState:Ee,showToast:_,openModal:$e,closeModal:ie,openConfirmModal:Te,uploadFileToServer:Dn,escapeHtml:d,formatExamQuestionHtml:He,formatExamPassageHtml:ai,formatScore:Je,formatTargetClassLabel:Oe,openExamLobby:_t,startExam:Rn,apiFetch:Un,persistSession:K,ICONS:k,navigateToGradesExam:Ho}}function ks(){return{appState:e,render:C,saveState:Ee,loadState:Kt,showToast:_,openModal:$e,closeModal:ie,openConfirmModal:Te,escapeHtml:d,apiFetch:Un,ICONS:k}}async function ws(t){if(!t)throw new Error("Ch\u01B0a ch\u1ECDn file HTML ho\u1EB7c ZIP.");const n=ve(t.name);if(n===".zip")return Ua(t);if(n===".html"||n===".htm")return Da(t);throw new Error("Ch\u1EC9 h\u1ED7 tr\u1EE3 file .html, .htm ho\u1EB7c g\xF3i .zip ch\u1EE9a file HTML.")}async function Ss(t,n){if(!t||!Array.isArray(t.files)||t.files.length===0)throw new Error("G\xF3i HTML kh\xF4ng h\u1EE3p l\u1EC7.");const a=`app-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`,i=t.entryFile||"index.html",s=i.split("/").filter(Boolean).map(r=>encodeURIComponent(r)).join("/")||"index.html";try{await _a(a,t.files,n)}catch(r){throw Ut({appKey:a}).catch(()=>{}),r}return{appKey:a,url:`/html-apps/${a}/${s}`,entryFile:i,bundleFileCount:t.files.length,totalBytes:t.totalBytes,isHtmlApp:!0}}async function dc(t,n){const a=await ws(t);return{...await Ss(a,n),fileName:a.fileName||t.name,fileSize:Be(a.totalBytes)}}function $s(){return{appState:e,render:C,showToast:_,openConfirmModal:Te,escapeHtml:d,apiFetch:Un,ICONS:k,formatAppBundleSize:Be,suggestTitleFromFilename:Ii,getFileExtLower:ve,prepareHtmlAppBundle:ws,uploadHtmlAppBundle:Ss,prepareAndUploadHtmlFile:dc,deleteHtmlAppBundle:Ut}}function Cs(){return{appState:e,render:C,showToast:_,escapeHtml:d,apiFetch:Un,ICONS:k}}function uc(){const t=[{key:"students",label:"1. Qu\u1EA3n l\xFD t\xE0i kho\u1EA3n",shortLabel:"T\xE0i kho\u1EA3n",icon:k.users},{key:"materials",label:"2. T\u1EA3i T\xE0i li\u1EC7u l\xEAn",shortLabel:"T\xE0i li\u1EC7u",icon:k.folder},{key:"exams",label:"3. T\u1EA3i \u0110\u1EC1 thi & \u0110\xE1p \xE1n",shortLabel:"\u0110\u1EC1 thi",icon:k.exam},{key:"courses",label:"4. Kh\xF3a h\u1ECDc",shortLabel:"Kh\xF3a h\u1ECDc",icon:k.gradCap},{key:"grades",label:"5. B\u1EA3ng \u0111i\u1EC3m",shortLabel:"B\u1EA3ng \u0111i\u1EC3m",icon:k.clipboard},{key:"publicHtml",label:"6. Th\u01B0 vi\u1EC7n m\u1EDF",shortLabel:"Th\u01B0 vi\u1EC7n",icon:k.globe},{key:"analytics",label:"7. L\u01B0\u1EE3t truy c\u1EADp",shortLabel:"Th\u1ED1ng k\xEA",icon:k.chartBar}],n={students:"Qu\u1EA3n l\xFD t\xE0i kho\u1EA3n",materials:"Qu\u1EA3n l\xFD Kho T\xE0i li\u1EC7u",exams:"T\u1EA3i \u0110\u1EC1 thi & \u0110\xE1p \xE1n",courses:"Qu\u1EA3n l\xFD Kh\xF3a h\u1ECDc",grades:"B\u1EA3ng \u0111i\u1EC3m & L\u1ECDc b\xE0i thi",publicHtml:"Th\u01B0 vi\u1EC7n HTML Trang ch\u1EE7",analytics:"Th\u1ED1ng k\xEA l\u01B0\u1EE3t truy c\u1EADp"},a=(e.data.students||[]).length,i=(e.data.exams||[]).length,s=(e.data.submissions||[]).length,r=mc();return ps({role:"teacher",navAttr:"data-teacher-tab",navItems:t,activeKey:e.teacherTab,topTitle:n[e.teacherTab]||"C\u1ED5ng Qu\u1EA3n L\xFD Gi\xE1o Vi\xEAn",topBadge:`${a} HS \xB7 ${i} \u0110\u1EC1 \xB7 ${s} N\u1ED9p`,userLabel:"Gi\xE1o vi\xEAn \xB7 COMAI",contentHtml:r})}function mc(){const n=`
      <datalist id="teacher-classes-datalist">
        ${Ne().map(h=>`<option value="${d(h)}"></option>`).join("")}
      </datalist>
    `;if(e.teacherTab==="students")return!e.accountsStudio&&I.MS_MAI_ACCOUNTS_STUDIO&&(e.accountsStudio=I.MS_MAI_ACCOUNTS_STUDIO.createInitialState()),I.MS_MAI_ACCOUNTS_STUDIO&&typeof I.MS_MAI_ACCOUNTS_STUDIO.render=="function"?I.MS_MAI_ACCOUNTS_STUDIO.render(ks()):'<div class="p-6 text-sm text-ink-muted">\u0110ang t\u1EA3i Qu\u1EA3n l\xFD t\xE0i kho\u1EA3n...</div>';if(e.teacherTab==="materials"){const h=e.data.materials||[],f=Ne(),y=Array.isArray(e.materialSelectedClasses)?e.materialSelectedClasses.filter(L=>f.includes(L)):[],g=y.length===0,x=e.materialUploadStep===2&&e.materialUploadMode?2:1,E=e.materialUploadMode,D=E==="weblink"?"Link web":E==="drive"?"Link Google Drive":"Ch\u1ECDn file";let U="";if(x===1)U=`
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
              <div class="mat-step-icon-wrap is-html" aria-hidden="true">${k.globe||k.codeTag}</div>
              <div class="mat-step-card-copy">
                <h3 class="mat-step-card-title">Link web</h3>
                <p class="mat-step-card-desc">D\xE1n \u0111\u01B0\u1EDDng d\u1EABn trang web ho\u1EB7c t\xE0i li\u1EC7u online c\xF3 xem tr\u01B0\u1EDBc</p>
              </div>
              <button type="button" id="btn-mat-choose-weblink" class="btn-cobalt mat-step-card-btn">Nh\u1EADp link</button>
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
        `;else{let L="";if(E==="file"){const A=me,b=A?ve(A.name):"",w=b===".html"||b===".htm"||b===".zip",M=w?"HTML APP":(b.replace(/^\./,"")||"FILE").toUpperCase(),$=A?Be(A.size):"",B=ae?.error||e.materialStepError,O=w&&!ae&&!B,V=_e?_e.pct:B?0:O?35:100,G=_e?_e.text:O?"\u0110ang ph\xE2n t\xEDch g\xF3i \u1EE9ng d\u1EE5ng HTML...":`${$} \xB7 \u0110\xE3 t\u1EA3i xong \u2713`,q=ae?.htmlEntries||[],j=w&&ae&&!ae.error?`
                <div class="mt-2 pt-2 border-t border-emerald-200/70 flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
                  <span>G\xF3i \u1EE9ng d\u1EE5ng: <b>${(ae.files||[]).length}</b> file${ae.strippedWrapper?` \xB7 \u0110\xE3 g\u1EE1 th\u01B0 m\u1EE5c <code>${d(ae.strippedWrapper)}/</code>`:""}</span>
                  ${q.length>1?`<div class="flex items-center gap-2">
                          <label for="mat-html-entry-select" class="font-bold text-ink-navy">Trang \u0111\u1EA7u:</label>
                          <select id="mat-html-entry-select" class="px-2.5 py-1.5 min-h-[36px] rounded-lg border border-slate-200 bg-white text-xs font-semibold">
                            ${q.map(H=>`<option value="${d(H)}" ${H===ae.entryFile?"selected":""}>${d(H)}</option>`).join("")}
                          </select>
                        </div>`:`<span>Trang \u0111\u1EA7u: <code class="font-mono font-bold text-ink-navy">${d(ae.entryFile||"index.html")}</code></span>`}
                </div>
              `:"";L=`
            <input id="mat-file-input" type="file" accept=".html,.htm,.zip,.pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.mp3,.wav,.ogg,.m4a,.aac,.mp4,.webm,.mov,video/mp4,video/webm,video/quicktime,.png,.jpg,.jpeg,.webp,.gif,.txt,.md,.csv" class="sr-only" />
            ${B?`
                  <div class="mat-source-card is-error" data-mat-dropzone="1">
                    <div class="flex flex-wrap items-center justify-between gap-3">
                      <div class="min-w-0 flex-1">
                        <div class="text-sm font-bold text-rose-800">Kh\xF4ng th\u1EC3 d\xF9ng t\u1EC7p n\xE0y</div>
                        <div class="text-xs text-rose-700 mt-0.5">${d(B)}</div>
                      </div>
                      <button type="button" id="btn-mat-change-file" class="mat-secondary-pill-btn">\u0110\u1ED5i file</button>
                    </div>
                  </div>
                `:`
                  <div class="mat-source-card is-ready" data-mat-dropzone="1">
                    <div class="flex flex-wrap sm:flex-nowrap items-center justify-between gap-3">
                      <div class="flex items-center gap-3 min-w-0 flex-1">
                        <span class="${w?"html-app-badge":"mat-type-badge"} px-2.5 py-1 rounded-lg text-xs font-extrabold shrink-0">${d(M)}</span>
                        <div class="min-w-0 flex-1">
                          <div class="text-sm font-extrabold text-ink-navy truncate">${d(A?.name||"T\u1EC7p \u0111\xE3 ch\u1ECDn")}</div>
                          <div id="mat-source-file-status" class="text-xs font-semibold text-ink-muted mt-0.5 tabular-nums">${d(G)}</div>
                        </div>
                      </div>
                      <button type="button" id="btn-mat-change-file" class="mat-secondary-pill-btn shrink-0">\u0110\u1ED5i file</button>
                    </div>
                    <div class="mat-source-progress-track mt-3" aria-hidden="true">
                      <div id="mat-html-progress-bar" class="mat-source-progress-fill" style="width:${Math.max(0,Math.min(100,V))}%"></div>
                    </div>
                    ${j}
                  </div>
                `}
          `}else if(E==="weblink"){const A=Lt(e.materialWebUrl);if(e.materialWebConfirmed&&A.valid)L=`
              <div class="space-y-3">
                <div class="mat-source-card is-ready">
                  <div class="flex flex-wrap sm:flex-nowrap items-center justify-between gap-3">
                    <div class="flex items-center gap-3 min-w-0 flex-1">
                      <span class="mat-drive-icon-box shrink-0" aria-hidden="true">${k.globe||k.codeTag}</span>
                      <div class="min-w-0 flex-1">
                        <div class="text-sm font-extrabold text-ink-navy">Link web \xB7 ${d(A.host)}</div>
                        <div class="text-xs font-semibold text-ink-muted truncate mt-0.5">${d($a(A.url))} \xB7 \u0110\xE3 nh\u1EADn link \u2713</div>
                      </div>
                    </div>
                    <div class="flex items-center gap-2 shrink-0">
                      <a href="${d(A.url)}" target="_blank" rel="noopener noreferrer" class="mat-secondary-pill-btn">M\u1EDF tab m\u1EDBi \u2197</a>
                      <button type="button" id="btn-mat-edit-weblink" class="mat-secondary-pill-btn">\u0110\u1ED5i link</button>
                    </div>
                  </div>
                </div>
                <div class="rounded-2xl border border-slate-200 overflow-hidden bg-white">
                  <div class="px-3.5 py-2 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-2 text-xs font-bold text-ink-muted">
                    <span>B\u1EA3n xem tr\u01B0\u1EDBc trang web</span>
                    <span class="truncate font-mono">${d(A.host)}</span>
                  </div>
                  <iframe src="${d(A.url)}" sandbox="allow-scripts allow-same-origin allow-forms allow-popups" referrerpolicy="no-referrer" class="w-full h-[320px] sm:h-[360px] bg-white block"></iframe>
                </div>
                <p class="text-xs text-ink-muted">L\u01B0u \xFD: m\u1ED9t s\u1ED1 trang web ngo\xE0i c\xF3 th\u1EC3 ch\u1EB7n nh\xFAng tr\u1EF1c ti\u1EBFp; h\u1ECDc sinh v\u1EABn lu\xF4n m\u1EDF \u0111\u01B0\u1EE3c qua n\xFAt <b>M\u1EDF trong tab m\u1EDBi</b>.</p>
              </div>
            `;else{const w=String(e.materialWebUrl||"").trim()&&!A.valid?A.error:"";L=`
              <div class="mat-drive-entry-card space-y-2.5">
                <div class="flex items-center justify-between gap-2">
                  <label for="mat-web-url-input" class="text-xs sm:text-sm font-bold text-ink-navy inline-flex items-center gap-2">
                    ${k.globe||k.codeTag}
                    <span>Nh\u1EADp link web</span>
                  </label>
                  <button type="button" id="btn-mat-switch-source" class="mat-inline-link-btn text-xs">\u0110\u1ED5i c\xE1ch \u0111\u0103ng</button>
                </div>
                <div class="flex flex-col sm:flex-row gap-2">
                  <input
                    id="mat-web-url-input"
                    type="url"
                    value="${d(e.materialWebUrl||"")}"
                    placeholder="https://example.com/tai-lieu-hoac-bai-hoc"
                    class="flex-1 px-3.5 py-2.5 min-h-[44px] rounded-xl border border-slate-200 bg-white text-sm min-w-0"
                  />
                  <button type="button" id="btn-mat-confirm-weblink" class="btn-cobalt px-4 py-2 min-h-[44px] rounded-xl text-xs font-bold shrink-0 cursor-pointer">X\xE1c nh\u1EADn &amp; xem tr\u01B0\u1EDBc</button>
                </div>
                <div id="mat-web-url-error" role="alert" class="mat-inline-error ${w?"":"hidden"}">${d(w)}</div>
                <p class="text-xs text-ink-muted">D\xE1n \u0111\u01B0\u1EDDng d\u1EABn web b\u1EA5t k\u1EF3 (t\xE0i li\u1EC7u tham kh\u1EA3o, b\xE0i luy\u1EC7n t\u1EADp online, Quizlet, Wordwall...) \u0111\u1EC3 hi\u1EC3n th\u1ECB b\u1EA3n xem tr\u01B0\u1EDBc cho h\u1ECDc sinh.</p>
              </div>
            `}}else if(E==="drive"){const A=Mt(e.materialDriveUrl);if(e.materialDriveConfirmed&&A.valid)L=`
              <div class="space-y-1.5">
                <div class="mat-source-card is-ready">
                  <div class="flex flex-wrap sm:flex-nowrap items-center justify-between gap-3">
                    <div class="flex items-center gap-3 min-w-0 flex-1">
                      <span class="mat-drive-icon-box shrink-0" aria-hidden="true">${k.googleDrive}</span>
                      <div class="min-w-0 flex-1">
                        <div class="text-sm font-extrabold text-ink-navy">Link Google Drive</div>
                        <div class="text-xs font-semibold text-ink-muted truncate mt-0.5">${d(Li(A.url))} \xB7 \u0110\xE3 nh\u1EADn link \u2713</div>
                      </div>
                    </div>
                    <button type="button" id="btn-mat-edit-drive" class="mat-secondary-pill-btn shrink-0">\u0110\u1ED5i link</button>
                  </div>
                </div>
                <p class="text-xs text-ink-muted">Nh\u1EAFc nh\u1ECF: c\u1EA7n \u0111\u1EB7t quy\u1EC1n chia s\u1EBB tr\xEAn Drive l\xE0 <b>"B\u1EA5t k\u1EF3 ai c\xF3 \u0111\u01B0\u1EDDng li\xEAn k\u1EBFt"</b>.</p>
              </div>
            `;else{const w=String(e.materialDriveUrl||"").trim()&&!A.valid?A.error:"";L=`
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
                <div id="mat-drive-url-error" role="alert" class="mat-inline-error ${w?"":"hidden"}">${d(w)}</div>
                <p class="text-xs text-ink-muted">Ch\u1EA5p nh\u1EADn link t\u1EEB <code>drive.google.com</code> ho\u1EB7c <code>docs.google.com</code>. C\u1EA7n b\u1EADt quy\u1EC1n chia s\u1EBB <b>"B\u1EA5t k\u1EF3 ai c\xF3 \u0111\u01B0\u1EDDng li\xEAn k\u1EBFt"</b>.</p>
              </div>
            `}}const T=Na();U=`
          <form id="teacher-upload-material-form" class="mat-step2-form space-y-4 mt-4" novalidate>
            ${L}

            <div>
              <label for="mat-title-input" class="block text-xs sm:text-sm font-bold text-ink-navy mb-1.5">T\xEAn t\xE0i li\u1EC7u</label>
              <input
                id="mat-title-input"
                type="text"
                value="${d(e.materialTitle||"")}"
                placeholder="${E==="html"?"VD: Flashcard T\u1EEB v\u1EF1ng Unit 1":E==="drive"?"VD: T\xE0i li\u1EC7u \xF4n t\u1EADp Unit 5":"Nh\u1EADp t\xEAn t\xE0i li\u1EC7u hi\u1EC3n th\u1ECB cho h\u1ECDc sinh..."}"
                class="w-full px-3.5 py-2.5 min-h-[44px] rounded-xl border border-slate-200 bg-white text-sm"
                required
              />
            </div>

            <div>
              <label for="mat-cat-input" class="block text-xs sm:text-sm font-bold text-ink-navy mb-1.5">Ph\xE2n lo\u1EA1i</label>
              <select id="mat-cat-input" class="w-full px-3.5 py-2.5 min-h-[44px] rounded-xl border border-slate-200 bg-white text-sm">
                ${Ai.map(A=>`<option value="${d(A)}" ${e.materialCategory===A?"selected":""}>${d(A)}</option>`).join("")}
              </select>
            </div>

            <div>
              <span id="mat-class-group-label" class="block text-xs sm:text-sm font-bold text-ink-navy mb-1.5">D\xE0nh cho l\u1EDBp</span>
              ${(()=>{const{groups:A,ungrouped:b}=as(),w=A.filter($=>$.classes.length>0),M=$=>{const B=y.includes($);return`
                    <button
                      type="button"
                      data-mat-class-pick="${d($)}"
                      aria-pressed="${B?"true":"false"}"
                      class="mat-class-chip ${B?"is-active":""}"
                    >
                      ${d($)}
                    </button>
                  `};return w.length===0?`
                    <div role="group" aria-labelledby="mat-class-group-label" class="flex flex-wrap gap-2 mob-chip-rail">
                      <button
                        type="button"
                        data-mat-class-pick="ALL"
                        aria-pressed="${g?"true":"false"}"
                        class="mat-class-chip ${g?"is-active":""}"
                      >
                        T\u1EA5t c\u1EA3 l\u1EDBp
                      </button>
                      ${f.map(M).join("")}
                    </div>
                  `:`
                  <div role="group" aria-labelledby="mat-class-group-label" class="mat-class-group-list">
                    <div class="flex flex-wrap gap-2">
                      <button
                        type="button"
                        data-mat-class-pick="ALL"
                        aria-pressed="${g?"true":"false"}"
                        class="mat-class-chip ${g?"is-active":""}"
                      >
                        T\u1EA5t c\u1EA3 l\u1EDBp
                      </button>
                    </div>
                    ${w.map($=>{const B=$.classes.length>0&&$.classes.every(O=>y.includes(O));return`
                          <div class="mat-class-group-row">
                            <button
                              type="button"
                              data-mat-group-pick="${d($.id)}"
                              aria-pressed="${B?"true":"false"}"
                              class="mat-class-group-btn ${B?"is-active":""}"
                              title="Ch\u1ECDn ho\u1EB7c b\u1ECF ch\u1ECDn t\u1EA5t c\u1EA3 l\u1EDBp trong th\u01B0 m\u1EE5c ${d($.name)}"
                            >
                              \u{1F4C1} ${d($.name)} (${$.classes.length})
                            </button>
                            <div class="mat-class-group-chips flex flex-wrap gap-2">
                              ${$.classes.map(M).join("")}
                            </div>
                          </div>
                        `}).join("")}
                    ${b.length>0?`
                          <div class="mat-class-group-row is-ungrouped">
                            <span class="mat-class-group-label">Kh\xE1c</span>
                            <div class="mat-class-group-chips flex flex-wrap gap-2">
                              ${b.map(M).join("")}
                            </div>
                          </div>
                        `:""}
                  </div>
                `})()}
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
                <span>${Ct?"\u0110ang t\u1EA3i l\xEAn...":"\u0110\u0103ng t\xE0i li\u1EC7u cho h\u1ECDc sinh"}</span>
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
                <span class="mat-step-label ${x===2?"is-done":"is-active"}">${x===2?d(D):"Ch\u1ECDn c\xE1ch \u0111\u0103ng"}</span>
              </div>
              <div class="mat-step-line ${x===2?"is-done":""}" aria-hidden="true"></div>
              <div class="mat-step-item">
                <span class="mat-step-num ${x===2?"is-active":""}" aria-hidden="true">2</span>
                <span class="mat-step-label ${x===2?"is-active":""}">\u0110i\u1EC1n th\xF4ng tin</span>
              </div>
            </nav>

            ${U}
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
              ${fs(h,e.teacherMaterialSearch)}
            </div>
          </section>
        </div>
      `}if(e.teacherTab==="exams")return I.MS_MAI_EXAM_STUDIO&&typeof I.MS_MAI_EXAM_STUDIO.render=="function"?I.MS_MAI_EXAM_STUDIO.render(xs()):'<div class="surface-panel p-6 text-sm text-ink-muted">\u0110ang t\u1EA3i tr\xECnh qu\u1EA3n l\xFD \u0111\u1EC1 thi...</div>';if(e.teacherTab==="courses"){const h=Array.isArray(e.data?.courses)?e.data.courses:[];if((e.courseSubTab==="editor"?"editor":"list")==="list"){if(e.courseJourneyCourseId=null,e.courseJourneyPreviewMode=!1,e.isLoading)return`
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
          `;const w=h.map(M=>{const $=ge(M),B=Hi($),O=$.status==="published",V=B.selectedClasses.length===0?"T\u1EA5t c\u1EA3 l\u1EDBp":`L\u1EDBp ${B.selectedClasses.join(", ")}`,G=Xt.find(j=>j.key===$.gradient)||Xt[0],q=$.coverImage?`<img src="${d($.coverImage)}" alt="${d($.title)}" />`:k.gradCapOutline;return`
              <article class="cadmin-course-card" data-open-course="${d($.id)}">
                <div class="cadmin-course-card-top">
                  <div class="cadmin-course-card-icon" style="${$.coverImage?"":`background:${G.css};`}" aria-hidden="true">${q}</div>
                  <div class="cadmin-course-card-body">
                    <h2 class="cadmin-course-card-title">${d($.title||"Kh\xF3a h\u1ECDc ch\u01B0a \u0111\u1EB7t t\xEAn")}</h2>
                    ${$.subtitle?`<p class="cadmin-course-card-sub">${d($.subtitle)}</p>`:""}
                  </div>
                </div>
                <div class="cadmin-course-card-meta">
                  <span class="cadmin-status-pill ${O?"is-published":"is-draft"}">${O?"\u0110\xE3 xu\u1EA5t b\u1EA3n":"B\u1EA3n nh\xE1p"}</span>
                  <span class="cadmin-chip is-muted">${d(V)}</span>
                  <span class="cadmin-chip is-muted tabular-nums">${B.totalUnits} ch\u1EE7 \u0111\u1EC1 \xB7 ${B.totalItems} m\u1EE5c</span>
                </div>
                <div class="cadmin-course-card-foot">
                  <span class="tabular-nums font-semibold">${B.studentCount} h\u1ECDc sinh \xB7 Ho\xE0n thi\u1EC7n ${B.doneCount}/5</span>
                  <div class="cadmin-course-card-actions">
                    <button type="button" data-open-course="${d($.id)}" class="cadmin-btn-soft cadmin-btn-sm">C\xE0i \u0111\u1EB7t</button>
                    <button type="button" data-delete-course="${d($.id)}" class="cadmin-icon-btn is-danger" aria-label="X\xF3a kh\xF3a h\u1ECDc ${d($.title)}" title="X\xF3a kh\xF3a h\u1ECDc">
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
              ${w}
            </div>
          </div>
        `}if(!e.courseStudioDraft)if(e.courseEditingId)Qt(e.courseEditingId,{silent:!0});else return On(),"";const y=ge(e.courseStudioDraft);e.courseStudioDraft=y;const x=["hub","topics","topic_detail","item_editor","students","schedule","info","grading","publish","preview"].includes(e.courseStudioView)?e.courseStudioView:"hub",E=Hi(y),D=y.status==="published",U=Array.isArray(y.units)?y.units:[],L=Array.isArray(e.data?.exams)?e.data.exams:[];x!=="preview"&&(e.courseJourneyCourseId=null,e.courseJourneyPreviewMode=!1);const T=e.courseFormError?`<div class="mat-error-banner" role="alert">${d(e.courseFormError)}</div>`:"",A=({showBackToHub:w=!1}={})=>`
        <div class="cadmin-top-nav flex-wrap">
          ${w?`<button type="button" data-cadmin-nav="hub" class="cadmin-back-link" aria-label="Quay l\u1EA1i C\xE0i \u0111\u1EB7t kh\xF3a h\u1ECDc">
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
              <span class="cadmin-status-pill ${D?"is-published":"is-draft"}">${D?"\u0110\xE3 xu\u1EA5t b\u1EA3n":"B\u1EA3n nh\xE1p"}</span>
            </div>
          </div>
          <div class="cadmin-hero-actions">
            <button type="button" id="btn-cadmin-preview-student" class="cadmin-btn-outline">
              Xem nh\u01B0 h\u1ECDc sinh
            </button>
            ${D?`<button type="button" id="btn-cadmin-toggle-publish" class="cadmin-btn-outline" ${fe?"disabled":""}>${fe?"\u0110ang l\u01B0u...":"Chuy\u1EC3n v\u1EC1 nh\xE1p"}</button>`:`<button type="button" id="btn-cadmin-toggle-publish" class="cadmin-btn-primary ${E.readyToPublish?"":"is-soft"}" ${fe?"disabled":""}>${fe?"\u0110ang l\u01B0u...":"Xu\u1EA5t b\u1EA3n"}</button>`}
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
            ${qi(y)}
          </div>
        `;if(x==="hub"||x==="schedule"){const w=E.selectedClasses.length===0?"T\u1EA5t c\u1EA3 l\u1EDBp":`L\u1EDBp ${E.selectedClasses.join(", ")}`,M=E.remaining===0?"\u0110\xE3 s\u1EB5n s\xE0ng xu\u1EA5t b\u1EA3n cho h\u1ECDc sinh!":`C\xF2n ${E.remaining} m\u1EE5c c\u1EA7n ho\xE0n t\u1EA5t \u0111\u1EC3 xu\u1EA5t b\u1EA3n cho h\u1ECDc sinh`;return`
          <div class="cadmin-shell">
            ${A()}

            <section class="cadmin-checklist-banner ${E.remaining===0?"is-ready":""}" aria-label="Ti\u1EBFn \u0111\u1ED9 ho\xE0n thi\u1EC7n kh\xF3a h\u1ECDc">
              <div class="cadmin-checklist-top">
                <span class="cadmin-checklist-text">${d(M)}</span>
                <span class="cadmin-checklist-count tabular-nums">${E.doneCount}/5</span>
              </div>
              <div class="cadmin-checklist-track" role="progressbar" aria-valuenow="${E.pct}" aria-valuemin="0" aria-valuemax="100">
                <div class="cadmin-checklist-fill" style="width:${E.pct}%"></div>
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
                  <span class="cadmin-status-pill ${E.items.info.cls}">${E.items.info.label}</span>
                  <span class="cadmin-chevron" aria-hidden="true">${k.chevronRight}</span>
                </span>
              </button>

              <button type="button" class="cadmin-hub-card" data-cadmin-nav="students">
                <span class="cadmin-hub-icon is-mint" aria-hidden="true">${k.users}</span>
                <span class="cadmin-hub-body">
                  <span class="cadmin-hub-title block">L\u1EDBp &amp; h\u1ECDc sinh</span>
                  <span class="cadmin-hub-sub block">${d(w)} \xB7 ${E.studentCount} h\u1ECDc sinh</span>
                </span>
                <span class="cadmin-hub-right">
                  <span class="cadmin-status-pill ${E.items.students.cls}">${E.items.students.label}</span>
                  <span class="cadmin-chevron" aria-hidden="true">${k.chevronRight}</span>
                </span>
              </button>

              <button type="button" class="cadmin-hub-card" data-cadmin-nav="topics">
                <span class="cadmin-hub-icon is-amber" aria-hidden="true">${k.bookOpen}</span>
                <span class="cadmin-hub-body">
                  <span class="cadmin-hub-title block">N\u1ED9i dung kh\xF3a h\u1ECDc</span>
                  <span class="cadmin-hub-sub block">${E.totalUnits} ch\u1EE7 \u0111\u1EC1 \xB7 ${E.totalItems} m\u1EE5c: b\xE0i gi\u1EA3ng, t\xE0i li\u1EC7u, \u0111\u1EC1 thi, li\xEAn k\u1EBFt</span>
                </span>
                <span class="cadmin-hub-right">
                  <span class="cadmin-status-pill ${E.items.content.cls}">${E.items.content.label}</span>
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
                  <span class="cadmin-status-pill ${E.items.grading.cls}">${E.items.grading.label}</span>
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
                  <span class="cadmin-status-pill ${E.items.publish.cls}">${E.items.publish.label}</span>
                  <span class="cadmin-chevron" aria-hidden="true">${k.chevronRight}</span>
                </span>
              </button>
            </div>
          </div>
        `}if(x==="topics"){const w=U.length===0?`
              <div class="cadmin-empty-state">
                <div class="cadmin-empty-icon" aria-hidden="true">${k.bookOpen}</div>
                <h2 class="cadmin-empty-title">Ch\u01B0a c\xF3 ch\u1EE7 \u0111\u1EC1 n\xE0o</h2>
                <p class="cadmin-empty-desc">Nh\u1EA5n "+ Th\xEAm ch\u1EE7 \u0111\u1EC1" \u0111\u1EC3 t\u1EA1o UNIT \u0111\u1EA7u ti\xEAn cho kh\xF3a h\u1ECDc.</p>
              </div>
            `:U.map((M,$)=>{const B=Array.isArray(M.items)?M.items:[],O={lecture:0,document:0,exam:0,link:0};B.forEach(q=>{O[q.type]=(O[q.type]||0)+1});let V="";if(B.length===0)V='<span class="cadmin-chip is-muted">M\u1EDBi t\u1EA1o</span>';else{const q=[];O.lecture>0&&q.push(`<span class="cadmin-chip is-lecture">${O.lecture} b\xE0i gi\u1EA3ng</span>`),O.document>0&&q.push(`<span class="cadmin-chip is-document">${O.document} t\xE0i li\u1EC7u</span>`),O.exam>0&&q.push(`<span class="cadmin-chip is-exam">${O.exam} \u0111\u1EC1 thi</span>`),O.link>0&&q.push(`<span class="cadmin-chip is-link">${O.link} li\xEAn k\u1EBFt</span>`),V=q.join("")}const G=M.visible!==!1;return`
                    <div
                      class="cadmin-topic-card"
                      draggable="true"
                      data-topic-idx="${$}"
                      data-open-topic="${$}"
                    >
                      <button
                        type="button"
                        class="cadmin-drag-handle"
                        data-topic-drag-handle="${$}"
                        aria-label="K\xE9o \u0111\u1ED5i th\u1EE9 t\u1EF1 ${d(M.title)}"
                        title="K\xE9o ho\u1EB7c d\xF9ng ph\xEDm m\u0169i t\xEAn l\xEAn/xu\u1ED1ng \u0111\u1EC3 \u0111\u1ED5i th\u1EE9 t\u1EF1"
                      >${k.gripDots}</button>
                      <div class="cadmin-topic-num" aria-hidden="true">${$+1}</div>
                      <div class="cadmin-topic-main">
                        <h2 class="cadmin-topic-title">${d(M.title)}</h2>
                        <div class="cadmin-topic-count">${B.length>0?`${B.length} m\u1EE5c`:"Ch\u01B0a c\xF3 m\u1EE5c n\xE0o"}</div>
                        <div class="cadmin-chip-row">${V}</div>
                      </div>
                      <div class="cadmin-topic-right">
                        <div class="cadmin-vis-wrap">
                          <span class="cadmin-vis-label">Hi\u1EC3n th\u1ECB v\u1EDBi h\u1ECDc sinh</span>
                          <button
                            type="button"
                            role="switch"
                            aria-checked="${G?"true":"false"}"
                            aria-label="Hi\u1EC3n th\u1ECB ${d(M.title)} v\u1EDBi h\u1ECDc sinh"
                            data-topic-visible-toggle="${$}"
                            class="cadmin-toggle ${G?"is-on":""}"
                          >
                            <span class="cadmin-toggle-knob"></span>
                          </button>
                        </div>
                        <div class="cadmin-move-group" role="group" aria-label="\u0110\u1ED5i th\u1EE9 t\u1EF1 ${d(M.title)}">
                          <button
                            type="button"
                            class="cadmin-move-btn"
                            data-move-topic-up="${$}"
                            ${$===0?"disabled":""}
                            aria-label="Chuy\u1EC3n ${d(M.title)} l\xEAn tr\xEAn"
                            title="Chuy\u1EC3n l\xEAn tr\xEAn"
                          >${k.chevronUp}</button>
                          <button
                            type="button"
                            class="cadmin-move-btn"
                            data-move-topic-down="${$}"
                            ${$===U.length-1?"disabled":""}
                            aria-label="Chuy\u1EC3n ${d(M.title)} xu\u1ED1ng d\u01B0\u1EDBi"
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
                <p class="cadmin-page-sub">${U.length} ch\u1EE7 \u0111\u1EC1 \xB7 ${E.totalItems} m\u1EE5c.<span class="mob-hide"> B\u1EA5m v\xE0o m\u1ED9t ch\u1EE7 \u0111\u1EC1 \u0111\u1EC3 xem v\xE0 s\u1EEDa c\xE1c m\u1EE5c b\xEAn trong.</span></p>
              </div>
              <div class="cadmin-head-actions">
                <button type="button" id="btn-cadmin-add-topic" class="cadmin-btn-primary">
                  ${k.plus}
                  <span>Th\xEAm ch\u1EE7 \u0111\u1EC1</span>
                </button>
              </div>
            </div>

            <div class="cadmin-topic-list">
              ${w}
            </div>
          </div>
        `}if(x==="topic_detail"){const w=Math.max(0,Math.min(Number.isInteger(e.courseStudioTopicIdx)?e.courseStudioTopicIdx:0,Math.max(0,U.length-1)));e.courseStudioTopicIdx=w;const M=U[w];if(!M)return e.courseStudioView="topics","";const $=Array.isArray(M.items)?M.items:[],B={all:$.length,lecture:0,document:0,exam:0,link:0};$.forEach(j=>{B[j.type]=(B[j.type]||0)+1});const O=["all","lecture","document","exam","link"].includes(e.courseStudioItemTypeFilter)?e.courseStudioItemTypeFilter:"all",V=$.map((j,H)=>({item:j,origIdx:H})).filter(({item:j})=>O==="all"||j.type===O),G=e.courseStudioRenamingTopic?`
            <div class="cadmin-rename-row">
              <label for="cadmin-rename-topic-input" class="sr-only">\u0110\u1ED5i t\xEAn ch\u1EE7 \u0111\u1EC1</label>
              <input id="cadmin-rename-topic-input" type="text" class="cadmin-input" value="${d(M.title)}" placeholder="VD: UNIT 1" />
              <button type="button" id="btn-cadmin-rename-topic-save" class="cadmin-btn-primary cadmin-btn-sm">L\u01B0u t\xEAn</button>
              <button type="button" id="btn-cadmin-rename-topic-cancel" class="cadmin-btn-outline cadmin-btn-sm">H\u1EE7y</button>
            </div>
          `:"",q=V.length===0?`
              <div class="cadmin-empty-state">
                <div class="cadmin-empty-icon" aria-hidden="true">${k.bookOpen}</div>
                <h2 class="cadmin-empty-title">${$.length===0?"Ch\u1EE7 \u0111\u1EC1 ch\u01B0a c\xF3 m\u1EE5c n\xE0o":"Kh\xF4ng c\xF3 m\u1EE5c n\xE0o thu\u1ED9c b\u1ED9 l\u1ECDc n\xE0y"}</h2>
                <p class="cadmin-empty-desc">Nh\u1EA5n "+ Th\xEAm m\u1EE5c" \u0111\u1EC3 b\u1ED5 sung b\xE0i gi\u1EA3ng, t\xE0i li\u1EC7u, \u0111\u1EC1 thi ho\u1EB7c li\xEAn k\u1EBFt h\u1ECDc t\u1EADp.</p>
                <button type="button" id="btn-cadmin-empty-add-item" class="cadmin-btn-primary cadmin-btn-sm">
                  ${k.plus}
                  <span>Th\xEAm m\u1EE5c</span>
                </button>
              </div>
            `:V.map(({item:j,origIdx:H},F)=>{const P=La(j),R=j.visible===!1?" \xB7 \u0110ang \u1EA9n":"",z=F>0?V[F-1].origIdx:-1,ne=F<V.length-1?V[F+1].origIdx:-1;return`
                    <div
                      class="cadmin-item-card ${j.visible===!1?"is-hidden-item":""}"
                      draggable="true"
                      data-item-orig-idx="${H}"
                    >
                      <button
                        type="button"
                        class="cadmin-drag-handle"
                        data-item-drag-handle="${w}:${H}"
                        aria-label="K\xE9o \u0111\u1ED5i th\u1EE9 t\u1EF1 ${d(j.title)}"
                        title="K\xE9o ho\u1EB7c ph\xEDm m\u0169i t\xEAn l\xEAn/xu\u1ED1ng \u0111\u1EC3 \u0111\u1ED5i th\u1EE9 t\u1EF1"
                      >${k.gripDots}</button>
                      <div class="cadmin-item-icon is-${d(j.type)}" aria-hidden="true">
                        ${Ma(j.type)}
                      </div>
                      <div class="cadmin-item-main" data-edit-topic-item="${H}">
                        <h3 class="cadmin-item-title">${d(j.title)}</h3>
                        <div class="cadmin-item-meta">${d(P+R)}</div>
                      </div>
                      <div class="cadmin-item-right">
                        <span class="cadmin-chip is-${d(j.type)}">${d(Zt(j.type))}</span>
                        <div class="cadmin-move-group" role="group" aria-label="\u0110\u1ED5i th\u1EE9 t\u1EF1 ${d(j.title)}">
                          <button
                            type="button"
                            class="cadmin-move-btn"
                            data-move-item-up="${w}:${H}:${z}"
                            ${z<0?"disabled":""}
                            aria-label="Chuy\u1EC3n ${d(j.title)} l\xEAn tr\xEAn"
                            title="Chuy\u1EC3n l\xEAn tr\xEAn"
                          >${k.chevronUp}</button>
                          <button
                            type="button"
                            class="cadmin-move-btn"
                            data-move-item-down="${w}:${H}:${ne}"
                            ${ne<0?"disabled":""}
                            aria-label="Chuy\u1EC3n ${d(j.title)} xu\u1ED1ng d\u01B0\u1EDBi"
                            title="Chuy\u1EC3n xu\u1ED1ng d\u01B0\u1EDBi"
                          >${k.chevronDown}</button>
                        </div>
                        <div class="cadmin-item-actions">
                          <button
                            type="button"
                            class="cadmin-icon-btn"
                            data-edit-topic-item="${H}"
                            aria-label="Ch\u1EC9nh s\u1EEDa ${d(j.title)}"
                            title="Ch\u1EC9nh s\u1EEDa m\u1EE5c"
                          >${k.editPen}</button>
                          <button
                            type="button"
                            class="cadmin-icon-btn is-danger"
                            data-delete-topic-item="${H}"
                            aria-label="X\xF3a ${d(j.title)}"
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
                <span class="cadmin-crumb-current">${d(M.title)}</span>
              </div>
            </nav>

            <div class="cadmin-page-head">
              <div class="cadmin-page-head-left">
                <h1 class="cadmin-page-title">${d(M.title)}</h1>
                <p class="cadmin-page-sub">${$.length} m\u1EE5c \xB7 k\xE9o \u22EE\u22EE ho\u1EB7c b\u1EA5m \u2191\u2193 \u0111\u1EC3 \u0111\u1ED5i th\u1EE9 t\u1EF1</p>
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
              <button type="button" data-cadmin-item-filter="all" class="cadmin-filter-pill ${O==="all"?"is-active":""}">T\u1EA5t c\u1EA3 ${B.all}</button>
              <button type="button" data-cadmin-item-filter="lecture" class="cadmin-filter-pill ${O==="lecture"?"is-active":""}">B\xE0i gi\u1EA3ng ${B.lecture}</button>
              <button type="button" data-cadmin-item-filter="document" class="cadmin-filter-pill ${O==="document"?"is-active":""}">T\xE0i li\u1EC7u ${B.document}</button>
              <button type="button" data-cadmin-item-filter="exam" class="cadmin-filter-pill ${O==="exam"?"is-active":""}">\u0110\u1EC1 thi ${B.exam}</button>
              <button type="button" data-cadmin-item-filter="link" class="cadmin-filter-pill ${O==="link"?"is-active":""}">Li\xEAn k\u1EBFt ${B.link}</button>
            </div>

            <div class="cadmin-item-list">
              ${q}
            </div>
          </div>
        `}if(x==="item_editor"){const w=e.courseStudioSelectedUnitIdx,M=U[w]||U[0],$=e.courseStudioItemDraft;if(!M||!$)return e.courseStudioView="topic_detail","";const B=[1,2,3,4].includes(e.courseStudioEditorStep)?e.courseStudioEditorStep:1,O=$.type||"lecture",V=Zt(O),G=String($.title||"").trim()||"Ch\u01B0a \u0111\u1EB7t t\xEAn m\u1EE5c",q=La($),H={exam:"N\u1ED9i dung \u0111\u1EC1 thi",lecture:"N\u1ED9i dung b\xE0i gi\u1EA3ng",document:"N\u1ED9i dung t\xE0i li\u1EC7u",link:"N\u1ED9i dung li\xEAn k\u1EBFt"}[O]||"N\u1ED9i dung m\u1EE5c h\u1ECDc",F=Pi($),P=`${$.visible!==!1?"Hi\u1EC3n th\u1ECB":"\u0110ang \u1EA9n"} \xB7 ${$.required!==!1?"B\u1EAFt bu\u1ED9c":"T\u1EF1 ch\u1ECDn"}`,R=O==="exam"?`
              <div class="cadmin-field">
                <label for="cadmin-item-exam-select" class="cadmin-field-label">Ch\u1ECDn \u0111\u1EC1 thi t\u1EEB ng\xE2n h\xE0ng \u0111\u1EC1</label>
                <select id="cadmin-item-exam-select" class="cadmin-select">
                  <option value="">-- Ch\u1ECDn \u0111\u1EC1 thi li\xEAn k\u1EBFt --</option>
                  ${L.map(z=>`<option value="${d(z.id)}" ${$.examId===z.id?"selected":""}>${d(z.title)} (${(z.questions||[]).length} c\xE2u \xB7 ${z.durationMinutes||40} ph\xFAt)</option>`).join("")}
                </select>
                <p class="cadmin-field-hint">Ch\u1ECDn \u0111\u1EC1 thi s\u1EBD t\u1EF1 \u0111\u1ED9ng \u0111i\u1EC1n s\u1ED1 c\xE2u h\u1ECFi v\xE0 th\u1EDDi gian l\xE0m b\xE0i.</p>
              </div>
              <div class="cadmin-field-grid">
                <div class="cadmin-field">
                  <label for="cadmin-item-questions" class="cadmin-field-label">S\u1ED1 c\xE2u h\u1ECFi</label>
                  <input id="cadmin-item-questions" type="number" min="0" max="300" class="cadmin-input tabular-nums" value="${d($.questionCount||"")}" placeholder="44" />
                </div>
                <div class="cadmin-field">
                  <label for="cadmin-item-duration" class="cadmin-field-label">Th\u1EDDi gian l\xE0m b\xE0i</label>
                  <input id="cadmin-item-duration" type="text" class="cadmin-input" value="${d($.duration)}" placeholder="40 ph\xFAt" />
                </div>
              </div>
              <div class="cadmin-field">
                <label for="cadmin-item-content" class="cadmin-field-label">H\u01B0\u1EDBng d\u1EABn l\xE0m b\xE0i (tu\u1EF3 ch\u1ECDn)</label>
                <textarea id="cadmin-item-content" class="cadmin-textarea" rows="3" placeholder="L\u01B0u \xFD cho h\u1ECDc sinh tr\u01B0\u1EDBc khi v\xE0o ph\xF2ng thi...">${d($.rawContent)}</textarea>
              </div>
            `:`
              <div class="cadmin-field-grid">
                <div class="cadmin-field">
                  <label for="cadmin-item-duration" class="cadmin-field-label">Th\u1EDDi l\u01B0\u1EE3ng d\u1EF1 ki\u1EBFn</label>
                  <input id="cadmin-item-duration" type="text" class="cadmin-input" value="${d($.duration)}" placeholder="15 ph\xFAt" />
                </div>
                <div class="cadmin-field">
                  <label for="cadmin-item-url" class="cadmin-field-label">\u0110\u01B0\u1EDDng d\u1EABn URL / Google Drive</label>
                  <input id="cadmin-item-url" type="url" class="cadmin-input" value="${d($.url)}" placeholder="https://..." />
                </div>
              </div>
              <div class="cadmin-field">
                <label for="cadmin-item-content" class="cadmin-field-label">N\u1ED9i dung / Ghi ch\xFA cho h\u1ECDc sinh</label>
                <textarea id="cadmin-item-content" class="cadmin-textarea" rows="3" placeholder="Nh\u1EADp n\u1ED9i dung b\xE0i gi\u1EA3ng, t\xF3m t\u1EAFt ng\u1EEF ph\xE1p ho\u1EB7c h\u01B0\u1EDBng d\u1EABn...">${d($.rawContent)}</textarea>
              </div>
              <div class="cadmin-upload-box">
                <div class="cadmin-upload-info">
                  ${$.attachment?.url?`<strong>${d($.attachment.name||"T\u1EC7p \u0111\xEDnh k\xE8m")}</strong><span>${d($.attachment.fileType||"FILE")}${$.attachment.fileSize?` \xB7 ${d($.attachment.fileSize)}`:""}</span>`:"<strong>\u0110\xEDnh k\xE8m t\u1EC7p, Video MP4 ho\u1EB7c \u1EE9ng d\u1EE5ng HTML/ZIP</strong><span>H\u1ED7 tr\u1EE3 PDF, Word, Video MP4, Audio, \u1EA2nh, ho\u1EB7c g\xF3i HTML t\u01B0\u01A1ng t\xE1c (t\u1ED1i \u0111a 15 MB).</span>"}
                </div>
                <div class="flex items-center gap-2 flex-wrap">
                  <input id="cadmin-item-file-input" type="file" accept=".pdf,.doc,.docx,.mp3,.wav,.m4a,.mp4,.webm,.mov,video/mp4,video/webm,video/quicktime,.png,.jpg,.jpeg,.webp,.gif,.html,.htm,.zip,.txt" class="hidden" />
                  <button type="button" id="btn-cadmin-item-upload" class="cadmin-btn-outline cadmin-btn-sm" ${Et?"disabled":""}>
                    ${k.upload}
                    <span>${Et?"\u0110ang t\u1EA3i...":"T\u1EA3i t\u1EC7p l\xEAn"}</span>
                  </button>
                  ${$.attachment?.url?'<button type="button" id="btn-cadmin-item-remove-att" class="cadmin-btn-outline cadmin-btn-danger cadmin-btn-sm">G\u1EE1 t\u1EC7p</button>':""}
                </div>
              </div>
            `;return`
          <div class="cadmin-shell">
            ${T}
            <nav class="cadmin-breadcrumb-bar" aria-label="\u0110\u01B0\u1EDDng d\u1EABn">
              <button type="button" class="cadmin-back-circle" id="btn-cadmin-editor-back" aria-label="Quay l\u1EA1i ${d(M.title)}">
                ${k.chevronLeft}
              </button>
              <div class="cadmin-breadcrumbs">
                <button type="button" class="cadmin-crumb-btn" data-cadmin-nav="hub">C\xE0i \u0111\u1EB7t kh\xF3a h\u1ECDc</button>
                <span class="cadmin-crumb-sep" aria-hidden="true">\u203A</span>
                <button type="button" class="cadmin-crumb-btn" data-cadmin-nav="topics">N\u1ED9i dung kh\xF3a h\u1ECDc</button>
                <span class="cadmin-crumb-sep" aria-hidden="true">\u203A</span>
                <button type="button" class="cadmin-crumb-btn" data-cadmin-nav="topic_detail">${d(M.title)}</button>
                <span class="cadmin-crumb-sep" aria-hidden="true">\u203A</span>
                <span id="cadmin-crumb-item-title" class="cadmin-crumb-current">${d(G)}</span>
              </div>
            </nav>

            <div class="cadmin-preview-block">
              <div class="cadmin-preview-label">XEM TR\u01AF\u1EDAC (H\u1ECCC SINH S\u1EBC TH\u1EA4Y)</div>
              <div class="cadmin-preview-card" aria-live="polite">
                <span class="cadmin-drag-handle" aria-hidden="true">${k.gripDots}</span>
                <div id="cadmin-preview-icon" class="cadmin-item-icon is-${d(O)}" aria-hidden="true">
                  ${Ma(O)}
                </div>
                <div class="cadmin-item-main" style="cursor:default;">
                  <h2 id="cadmin-preview-title" class="cadmin-item-title">${d(G)}</h2>
                  <div id="cadmin-preview-meta" class="cadmin-item-meta">${d(q)}</div>
                </div>
                <span id="cadmin-preview-badge" class="cadmin-chip is-${d(O)}">${d(V)}</span>
              </div>
            </div>

            <div class="cadmin-step-list">
              <!-- Step 1 -->
              <section class="cadmin-step-card ${B===1?"is-open":""}">
                <button type="button" class="cadmin-step-head" data-cadmin-step="1" aria-expanded="${B===1}">
                  <span class="cadmin-step-num" aria-hidden="true">1</span>
                  <span class="cadmin-step-title">Th\xF4ng tin c\u01A1 b\u1EA3n</span>
                  <span id="cadmin-step1-summary" class="cadmin-step-summary">${d(V)} \xB7 ${d(G)}</span>
                  <span class="cadmin-step-chev" aria-hidden="true">${k.chevronDown}</span>
                </button>
                <div class="cadmin-step-body">
                  <div class="cadmin-field">
                    <span class="cadmin-field-label">Lo\u1EA1i m\u1EE5c</span>
                    <div class="cadmin-seg-control" role="group" aria-label="Lo\u1EA1i m\u1EE5c">
                      <button type="button" data-cadmin-item-type="lecture" class="cadmin-seg-btn ${O==="lecture"?"is-active":""}">B\xE0i gi\u1EA3ng</button>
                      <button type="button" data-cadmin-item-type="document" class="cadmin-seg-btn ${O==="document"?"is-active":""}">T\xE0i li\u1EC7u</button>
                      <button type="button" data-cadmin-item-type="exam" class="cadmin-seg-btn ${O==="exam"?"is-active":""}">\u0110\u1EC1 thi</button>
                      <button type="button" data-cadmin-item-type="link" class="cadmin-seg-btn ${O==="link"?"is-active":""}">Li\xEAn k\u1EBFt</button>
                    </div>
                  </div>
                  <div class="cadmin-field">
                    <label for="cadmin-item-title" class="cadmin-field-label">T\xEAn m\u1EE5c</label>
                    <input id="cadmin-item-title" type="text" class="cadmin-input" value="${d($.title)}" placeholder="VD: E12 UNIT 1 EXERCISE" />
                  </div>
                </div>
              </section>

              <!-- Step 2 -->
              <section class="cadmin-step-card ${B===2?"is-open":""}">
                <button type="button" class="cadmin-step-head" data-cadmin-step="2" aria-expanded="${B===2}">
                  <span class="cadmin-step-num" aria-hidden="true">2</span>
                  <span class="cadmin-step-title">${d(H)}</span>
                  <span id="cadmin-step2-summary" class="cadmin-step-summary">${d(q)}</span>
                  <span class="cadmin-step-chev" aria-hidden="true">${k.chevronDown}</span>
                </button>
                <div class="cadmin-step-body">
                  ${R}
                </div>
              </section>

              <!-- Step 3 -->
              <section class="cadmin-step-card ${B===3?"is-open":""}">
                <button type="button" class="cadmin-step-head" data-cadmin-step="3" aria-expanded="${B===3}">
                  <span class="cadmin-step-num" aria-hidden="true">3</span>
                  <span class="cadmin-step-title">H\u1EA1n n\u1ED9p &amp; s\u1ED1 l\u1EA7n l\xE0m b\xE0i</span>
                  <span id="cadmin-step3-summary" class="cadmin-step-summary">${d(F)}</span>
                  <span class="cadmin-step-chev" aria-hidden="true">${k.chevronDown}</span>
                </button>
                <div class="cadmin-step-body">
                  <div class="cadmin-field-grid">
                    <div class="cadmin-field">
                      <label for="cadmin-item-due" class="cadmin-field-label">H\u1EA1n n\u1ED9p</label>
                      <input id="cadmin-item-due" type="text" class="cadmin-input" value="${d($.dueDate)}" placeholder="22/11/2026 \xB7 23:59" />
                      <p class="cadmin-field-hint">\u0110\u1ECBnh d\u1EA1ng g\u1EE3i \xFD: DD/MM/YYYY \xB7 HH:mm (\u0111\u1EC3 tr\u1ED1ng n\u1EBFu kh\xF4ng gi\u1EDBi h\u1EA1n).</p>
                    </div>
                    <div class="cadmin-field">
                      <label for="cadmin-item-attempts" class="cadmin-field-label">S\u1ED1 l\u1EA7n l\xE0m t\u1ED1i \u0111a</label>
                      <input id="cadmin-item-attempts" type="number" min="0" max="50" class="cadmin-input tabular-nums" value="${d($.maxAttempts??"")}" placeholder="2" />
                      <p class="cadmin-field-hint">Nh\u1EADp 0 n\u1EBFu cho ph\xE9p h\u1ECDc sinh l\xE0m l\u1EA1i kh\xF4ng gi\u1EDBi h\u1EA1n.</p>
                    </div>
                  </div>
                </div>
              </section>

              <!-- Step 4 -->
              <section class="cadmin-step-card ${B===4?"is-open":""}">
                <button type="button" class="cadmin-step-head" data-cadmin-step="4" aria-expanded="${B===4}">
                  <span class="cadmin-step-num" aria-hidden="true">4</span>
                  <span class="cadmin-step-title">Hi\u1EC3n th\u1ECB &amp; y\xEAu c\u1EA7u</span>
                  <span id="cadmin-step4-summary" class="cadmin-step-summary">${d(P)}</span>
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
                      aria-checked="${$.visible!==!1?"true":"false"}"
                      aria-label="Hi\u1EC3n th\u1ECB v\u1EDBi h\u1ECDc sinh"
                      class="cadmin-toggle ${$.visible!==!1?"is-on":""}"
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
                      aria-checked="${$.required!==!1?"true":"false"}"
                      aria-label="B\u1EAFt bu\u1ED9c ho\xE0n th\xE0nh"
                      class="cadmin-toggle ${$.required!==!1?"is-on":""}"
                    >
                      <span class="cadmin-toggle-knob"></span>
                    </button>
                  </div>
                </div>
              </section>
            </div>

            <div class="cadmin-editor-actions">
              <button type="button" id="btn-cadmin-item-cancel" class="cadmin-btn-outline">H\u1EE7y</button>
              <button type="button" id="btn-cadmin-item-save" class="cadmin-btn-primary" ${fe?"disabled":""}>${fe?"\u0110ang l\u01B0u...":"L\u01B0u thay \u0111\u1ED5i"}</button>
            </div>
          </div>
        `}if(x==="students"){const w=Fn(y),{visibleRows:M,needsRemindRows:$,classOptions:B,activeClassFilter:O,kpi:V}=w,G=!!e.courseStudioProgressNeedsRemindOnly,q=B.length>1?`
              <select id="cadmin-progress-class-select" class="cadmin-table-select" aria-label="L\u1ECDc theo l\u1EDBp">
                <option value="ALL" ${O==="ALL"?"selected":""}>T\u1EA5t c\u1EA3 l\u1EDBp</option>
                ${B.map(H=>`<option value="${d(H)}" ${O.toUpperCase()===H.toUpperCase()?"selected":""}>L\u1EDBp ${d(H)}</option>`).join("")}
              </select>
            `:`<span class="cadmin-table-pill is-active">${B.length===1?`L\u1EDBp ${d(B[0])}`:"T\u1EA5t c\u1EA3 l\u1EDBp"}</span>`,j=M.length===0?`
              <tr>
                <td colspan="6" style="text-align:center;padding:30px 14px;color:var(--cadmin-muted);">
                  ${G?"Tuy\u1EC7t v\u1EDDi! Kh\xF4ng c\xF3 h\u1ECDc sinh n\xE0o c\u1EA7n nh\u1EAFc nh\u1EDF.":"Ch\u01B0a c\xF3 h\u1ECDc sinh n\xE0o thu\u1ED9c l\u1EDBp \xE1p d\u1EE5ng c\u1EE7a kh\xF3a h\u1ECDc n\xE0y."}
                </td>
              </tr>
            `:M.map(H=>{const F=H.avgScore!==null&&Number.isFinite(H.avgScore)?`<span class="cadmin-score-val">${d(Je(H.avgScore))}</span>`:'<span class="cadmin-score-val is-empty">\u2013</span>',P=H.needsRemind?`<button type="button" class="cadmin-remind-btn ${H.reminded?"is-sent":""}" data-remind-student="${d(H.student.code)}">${H.reminded?"\u0110\xE3 nh\u1EAFc \u2713":"Nh\u1EAFc nh\u1EDF"}</button>`:"";return`
                    <tr>
                      <td>
                        <div class="cadmin-student-cell">
                          <span class="cadmin-avatar is-c${H.avatarIdx}" aria-hidden="true">${d(H.initials)}</span>
                          <div class="min-w-0">
                            <div class="cadmin-student-name">${d(H.student.name||H.student.code)}</div>
                            <div class="cadmin-student-code tabular-nums">${d(H.student.code)}</div>
                          </div>
                        </div>
                      </td>
                      <td>
                        <div class="cadmin-current-lesson" title="${d(H.currentLesson)}">${d(H.currentLesson)}</div>
                      </td>
                      <td>
                        <div class="cadmin-bar-wrap">
                          <div class="cadmin-bar-track" aria-hidden="true">
                            <div class="cadmin-bar-fill" style="width:${Math.max(0,Math.min(100,H.overallPct))}%"></div>
                          </div>
                          <span class="cadmin-bar-pct">${H.overallPct}%</span>
                        </div>
                      </td>
                      <td>${F}</td>
                      <td>
                        <span class="cadmin-status-pill ${H.statusCls}">${d(H.statusLabel)}</span>
                      </td>
                      <td style="text-align:right;">${P}</td>
                    </tr>
                  `}).join("");return`
          <div class="cadmin-shell">
            ${A({showBackToHub:!0})}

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
                <div class="cadmin-kpi-val">${V.total}</div>
                <div class="cadmin-kpi-label"><span class="mob-hide">T\u1ED5ng s\u1ED1 h\u1ECDc sinh</span><span class="mob-only">T\u1ED5ng HS</span></div>
              </div>
              <div class="cadmin-kpi-card">
                <div class="cadmin-kpi-val">${V.inProgress}</div>
                <div class="cadmin-kpi-label">\u0110ang h\u1ECDc</div>
              </div>
              <div class="cadmin-kpi-card">
                <div class="cadmin-kpi-val">${V.notStarted}</div>
                <div class="cadmin-kpi-label"><span class="mob-hide">Ch\u01B0a b\u1EAFt \u0111\u1EA7u</span><span class="mob-only">Ch\u01B0a h\u1ECDc</span></div>
              </div>
              <div class="cadmin-kpi-card">
                <div class="cadmin-kpi-val">${V.avgScore!==null&&Number.isFinite(V.avgScore)?d(Je(V.avgScore)):"\u2013"}</div>
                <div class="cadmin-kpi-label"><span class="mob-hide">\u0110i\u1EC3m trung b\xECnh</span><span class="mob-only">\u0110i\u1EC3m TB</span></div>
              </div>
            </section>

            <section class="cadmin-table-card" aria-label="Ti\u1EBFn \u0111\u1ED9 t\u1EEBng h\u1ECDc sinh">
              <div class="cadmin-table-toolbar">
                <h2 class="cadmin-table-title">Ti\u1EBFn \u0111\u1ED9 t\u1EEBng h\u1ECDc sinh</h2>
                <div class="cadmin-table-actions">
                  ${q}
                  <button
                    type="button"
                    id="btn-cadmin-filter-remind"
                    aria-pressed="${G}"
                    class="cadmin-table-pill ${G?"is-active":""}"
                  >
                    C\u1EA7n nh\u1EAFc nh\u1EDF (${$.length})
                  </button>
                  <button type="button" id="btn-cadmin-export-progress" class="cadmin-table-pill is-outline">
                    Xu\u1EA5t Excel
                  </button>
                  <button
                    type="button"
                    id="btn-cadmin-bulk-remind"
                    class="cadmin-table-pill is-active"
                    ${$.length===0?"disabled":""}
                  >
                    G\u1EEDi nh\u1EAFc nh\u1EDF (${$.length})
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
                    ${j}
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        `}if(x==="info"){const w=Ne(),M=Ye(y.targetClass),$=[...w];M.forEach(V=>{$.some(G=>G.toUpperCase()===V.toUpperCase())||$.push(V)});const B=M.length===0,O=Xt.find(V=>V.key===y.gradient)||Xt[0];return`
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
                  <button type="button" data-cadmin-class-chip="ALL" class="cadmin-class-chip ${B?"is-selected":""}">T\u1EA5t c\u1EA3 l\u1EDBp</button>
                  ${$.map(V=>{const G=M.some(q=>q.toUpperCase()===V.toUpperCase());return`<button type="button" data-cadmin-class-chip="${d(V)}" class="cadmin-class-chip ${G?"is-selected":""}">L\u1EDBp ${d(V)}</button>`}).join("")}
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
                  <div class="cadmin-cover-preview" style="${y.coverImage?"":`background:${O.css};`}">
                    ${y.coverImage?`<img src="${d(y.coverImage)}" alt="\u1EA2nh b\xECa kh\xF3a h\u1ECDc" />`:k.gradCapOutline}
                  </div>
                  <div class="flex flex-col gap-3 min-w-0 flex-1">
                    <div class="flex items-center gap-2 flex-wrap">
                      <input id="cadmin-cover-file-input" type="file" accept=".png,.jpg,.jpeg,.webp,.gif" class="hidden" />
                      <button type="button" id="btn-cadmin-upload-cover" class="cadmin-btn-outline cadmin-btn-sm" ${Rt?"disabled":""}>
                        ${k.image}
                        <span>${Rt?"\u0110ang t\u1EA3i \u1EA3nh...":"T\u1EA3i \u1EA3nh b\xECa"}</span>
                      </button>
                      ${y.coverImage?'<button type="button" id="btn-cadmin-remove-cover" class="cadmin-btn-outline cadmin-btn-danger cadmin-btn-sm">X\xF3a \u1EA3nh</button>':""}
                    </div>
                    <div class="cadmin-gradient-grid" role="group" aria-label="Ch\u1ECDn m\xE0u \u0111\u1EA1i di\u1EC7n">
                      ${Xt.map(V=>`
                          <button
                            type="button"
                            data-cadmin-gradient="${d(V.key)}"
                            class="cadmin-gradient-swatch ${y.gradient===V.key?"is-active":""}"
                            style="background:${V.css};"
                            aria-label="${d(V.label)}"
                            title="${d(V.label)}"
                          ></button>
                        `).join("")}
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <div class="cadmin-editor-actions">
              <button type="button" data-cadmin-nav="hub" class="cadmin-btn-outline">Quay l\u1EA1i</button>
              <button type="button" id="btn-cadmin-save-info" class="cadmin-btn-primary" ${fe?"disabled":""}>${fe?"\u0110ang l\u01B0u...":"L\u01B0u th\xF4ng tin kh\xF3a h\u1ECDc"}</button>
            </div>
          </div>
        `}if(x==="grading"){const w=y.gradingPolicy||{scale:10,passScore:5,defaultMaxAttempts:2,defaultDueDays:7,latePolicy:"allow",configured:!1};return`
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
                    <option value="10" ${Number(w.scale)===10?"selected":""}>Thang \u0111i\u1EC3m 10 (chu\u1EA9n THPT)</option>
                    <option value="100" ${Number(w.scale)===100?"selected":""}>Thang \u0111i\u1EC3m 100 (%)</option>
                  </select>
                </div>
                <div class="cadmin-field">
                  <label for="cadmin-grading-pass" class="cadmin-field-label">\u0110i\u1EC3m \u0111\u1EA1t t\u1ED1i thi\u1EC3u</label>
                  <input id="cadmin-grading-pass" type="number" step="0.5" min="0" max="100" class="cadmin-input tabular-nums" value="${d(w.passScore)}" />
                </div>
              </div>

              <div class="cadmin-field-grid">
                <div class="cadmin-field">
                  <label for="cadmin-grading-attempts" class="cadmin-field-label">S\u1ED1 l\u1EA7n l\xE0m b\xE0i m\u1EB7c \u0111\u1ECBnh cho \u0111\u1EC1 thi m\u1EDBi</label>
                  <input id="cadmin-grading-attempts" type="number" min="0" max="50" class="cadmin-input tabular-nums" value="${d(w.defaultMaxAttempts)}" />
                  <p class="cadmin-field-hint">Nh\u1EADp 0 n\u1EBFu cho ph\xE9p l\xE0m l\u1EA1i kh\xF4ng gi\u1EDBi h\u1EA1n.</p>
                </div>
                <div class="cadmin-field">
                  <label for="cadmin-grading-due-days" class="cadmin-field-label">H\u1EA1n n\u1ED9p m\u1EB7c \u0111\u1ECBnh (s\u1ED1 ng\xE0y k\u1EC3 t\u1EEB ng\xE0y giao)</label>
                  <input id="cadmin-grading-due-days" type="number" min="0" max="365" class="cadmin-input tabular-nums" value="${d(w.defaultDueDays)}" />
                </div>
              </div>

              <div class="cadmin-field">
                <label for="cadmin-grading-late" class="cadmin-field-label">Quy \u0111\u1ECBnh khi h\u1ECDc sinh n\u1ED9p b\xE0i qu\xE1 h\u1EA1n</label>
                <select id="cadmin-grading-late" class="cadmin-select">
                  <option value="allow" ${w.latePolicy==="allow"?"selected":""}>Cho ph\xE9p n\u1ED9p mu\u1ED9n v\xE0 g\u1EAFn nh\xE3n c\u1EA3nh b\xE1o</option>
                  <option value="deduct" ${w.latePolicy==="deduct"?"selected":""}>Cho ph\xE9p n\u1ED9p mu\u1ED9n nh\u01B0ng tr\u1EEB \u0111i\u1EC3m chuy\xEAn c\u1EA7n</option>
                  <option value="block" ${w.latePolicy==="block"?"selected":""}>Kh\xF3a b\xE0i thi ngay khi h\u1EBFt h\u1EA1n n\u1ED9p</option>
                </select>
              </div>
            </section>

            <div class="cadmin-editor-actions">
              <button type="button" data-cadmin-nav="hub" class="cadmin-btn-outline">Quay l\u1EA1i</button>
              <button type="button" id="btn-cadmin-save-grading" class="cadmin-btn-primary" ${fe?"disabled":""}>${fe?"\u0110ang l\u01B0u...":"L\u01B0u quy \u0111\u1ECBnh ch\u1EA5m \u0111i\u1EC3m"}</button>
            </div>
          </div>
        `}const b=y.publishSettings||{mode:"immediate",openAt:"",closeAt:"",allowPreviewBeforeOpen:!1,showInCatalog:!0};return`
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
                <button type="button" role="radio" aria-checked="${!D}" data-cadmin-pub-status="draft" class="cadmin-radio-card ${D?"":"is-selected"}">
                  <div>
                    <div class="cadmin-switch-title">B\u1EA3n nh\xE1p</div>
                    <div class="cadmin-switch-sub">Ch\u1EC9 gi\xE1o vi\xEAn nh\xECn th\u1EA5y. H\u1ECDc sinh ch\u01B0a th\u1EC3 truy c\u1EADp kh\xF3a h\u1ECDc n\xE0y.</div>
                  </div>
                </button>
                <button type="button" role="radio" aria-checked="${D}" data-cadmin-pub-status="published" class="cadmin-radio-card ${D?"is-selected":""}">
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
                <button type="button" role="radio" aria-checked="${b.mode!=="scheduled"}" data-cadmin-pub-mode="immediate" class="cadmin-radio-card ${b.mode!=="scheduled"?"is-selected":""}">
                  <div>
                    <div class="cadmin-switch-title">M\u1EDF ngay khi xu\u1EA5t b\u1EA3n</div>
                    <div class="cadmin-switch-sub">H\u1ECDc sinh c\xF3 th\u1EC3 v\xE0o h\u1ECDc ngay l\u1EADp t\u1EE9c sau khi xu\u1EA5t b\u1EA3n.</div>
                  </div>
                </button>
                <button type="button" role="radio" aria-checked="${b.mode==="scheduled"}" data-cadmin-pub-mode="scheduled" class="cadmin-radio-card ${b.mode==="scheduled"?"is-selected":""}">
                  <div>
                    <div class="cadmin-switch-title">H\u1EB9n l\u1ECBch m\u1EDF &amp; \u0111\xF3ng</div>
                    <div class="cadmin-switch-sub">T\u1EF1 \u0111\u1ED9ng m\u1EDF kh\xF3a h\u1ECDc theo khung th\u1EDDi gian ch\u1EC9 \u0111\u1ECBnh.</div>
                  </div>
                </button>
              </div>
            </div>

            ${b.mode==="scheduled"?`
                  <div class="cadmin-field-grid">
                    <div class="cadmin-field">
                      <label for="cadmin-publish-open-at" class="cadmin-field-label">Th\u1EDDi \u0111i\u1EC3m m\u1EDF</label>
                      <input id="cadmin-publish-open-at" type="datetime-local" class="cadmin-input" value="${d(b.openAt)}" />
                    </div>
                    <div class="cadmin-field">
                      <label for="cadmin-publish-close-at" class="cadmin-field-label">Th\u1EDDi \u0111i\u1EC3m \u0111\xF3ng (tu\u1EF3 ch\u1ECDn)</label>
                      <input id="cadmin-publish-close-at" type="datetime-local" class="cadmin-input" value="${d(b.closeAt)}" />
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
                aria-checked="${b.allowPreviewBeforeOpen?"true":"false"}"
                class="cadmin-toggle ${b.allowPreviewBeforeOpen?"is-on":""}"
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
                aria-checked="${b.showInCatalog!==!1?"true":"false"}"
                class="cadmin-toggle ${b.showInCatalog!==!1?"is-on":""}"
              >
                <span class="cadmin-toggle-knob"></span>
              </button>
            </div>
          </section>

          <div class="cadmin-editor-actions">
            <button type="button" data-cadmin-nav="hub" class="cadmin-btn-outline">Quay l\u1EA1i</button>
            <button type="button" id="btn-cadmin-save-publish" class="cadmin-btn-primary" ${fe?"disabled":""}>${fe?"\u0110ang l\u01B0u...":"L\u01B0u c\xE0i \u0111\u1EB7t xu\u1EA5t b\u1EA3n"}</button>
          </div>
        </div>
      `}if(e.teacherTab==="publicHtml")return!e.publicHtmlStudio&&I.MS_MAI_PUBLIC_HTML_STUDIO&&(e.publicHtmlStudio=I.MS_MAI_PUBLIC_HTML_STUDIO.createInitialState()),I.MS_MAI_PUBLIC_HTML_STUDIO&&typeof I.MS_MAI_PUBLIC_HTML_STUDIO.render=="function"?I.MS_MAI_PUBLIC_HTML_STUDIO.render($s()):'<div class="surface-panel p-6 text-sm text-ink-muted">\u0110ang t\u1EA3i Th\u01B0 vi\u1EC7n HTML Trang ch\u1EE7...</div>';if(e.teacherTab==="analytics")return!e.analyticsStudio&&I.MS_MAI_ANALYTICS_STUDIO&&(e.analyticsStudio=I.MS_MAI_ANALYTICS_STUDIO.createInitialState()),I.MS_MAI_ANALYTICS_STUDIO&&typeof I.MS_MAI_ANALYTICS_STUDIO.render=="function"?I.MS_MAI_ANALYTICS_STUDIO.render(Cs()):'<div class="surface-panel p-6 text-sm text-ink-muted">\u0110ang t\u1EA3i Th\u1ED1ng k\xEA l\u01B0\u1EE3t truy c\u1EADp...</div>';const a=e.data.exams||[],i=e.teacherGradeExamFilter||"all",s=i!=="all"&&!a.some(h=>h.id===i)?"all":i,r=[...e.data.submissions||[]].reverse(),c=s==="all"?r:r.filter(h=>h.examId===s),u=c.length?(c.reduce((h,f)=>h+(Number(f.score)||0),0)/c.length).toFixed(1):"0.0",l=c.filter(h=>Number(h.score)>=5).length,m=c.filter(h=>Number(h.score)>=8).length;return`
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
                <option value="all" ${s==="all"?"selected":""}>-- T\u1EA5t c\u1EA3 c\xE1c b\xE0i thi (${r.length} b\xE0i n\u1ED9p) --</option>
                ${a.map(h=>{const f=r.filter(y=>y.examId===h.id).length;return`<option value="${d(h.id)}" ${s===h.id?"selected":""}>${d(h.title)} (${f} l\u01B0\u1EE3t n\u1ED9p)</option>`}).join("")}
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
              Chi ti\u1EBFt b\u1EA3ng \u0111i\u1EC3m ${s!=="all"?`\xB7 ${d(a.find(h=>h.id===s)?.title||"")}`:"to\xE0n b\u1ED9 \u0111\u1EC1 thi"}
            </h3>
            <span class="text-xs text-ink-muted shrink-0">Hi\u1EC3n th\u1ECB ${c.length} k\u1EBFt qu\u1EA3</span>
          </div>

          ${c.length===0?`
            <div class="py-12 text-center text-ink-muted text-sm">
              ${r.length===0?"Ch\u01B0a c\xF3 h\u1ECDc sinh n\xE0o n\u1ED9p b\xE0i trong h\u1EC7 th\u1ED1ng.":"Ch\u01B0a c\xF3 h\u1ECDc sinh n\xE0o n\u1ED9p b\xE0i cho \u0111\u1EC1 thi n\xE0y."}
            </div>
          `:`
            <div class="mob-grade-list sm:hidden">
              ${c.map((h,f)=>{const g=(e.data.students||[]).find(D=>D.code===h.studentCode)?.name||h.studentName||"H\u1ECDc sinh",x=Number(h.score),E=x>=8?"bg-emerald-50 text-emerald-700":x>=5?"bg-sky-50 text-sky-700":"bg-amber-50 text-amber-800";return`
                    <article class="mob-grade-card">
                      <div class="mob-grade-row1">
                        <div class="flex items-center gap-1.5 min-w-0 flex-1">
                          <span class="text-xs font-bold text-ink-muted tabular-nums shrink-0">#${f+1}</span>
                          <span class="font-bold text-sm text-ink-navy truncate">${d(g)}</span>
                          <span class="meta-pill text-xs font-bold tabular-nums shrink-0">${d(h.studentCode)}</span>
                        </div>
                        <span class="px-2 py-0.5 rounded-full text-xs font-extrabold tabular-nums shrink-0 ${E}">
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
                ${c.map((h,f)=>{const y=(e.data.students||[]).find(g=>g.code===h.studentCode);return`
                        <tr class="hover:bg-slate-50/50 transition-colors">
                          <td class="py-2.5 px-3 text-xs text-ink-muted tabular-nums whitespace-nowrap">${f+1}</td>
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
    `}function Es(t){if(!t)return;const n=String(t.fileUrl||"").trim();if(!n){_("\u1EE8ng d\u1EE5ng HTML ch\u01B0a c\xF3 \u0111\u01B0\u1EDDng d\u1EABn h\u1EE3p l\u1EC7.","error");return}ie();try{document.activeElement&&typeof document.activeElement.blur=="function"&&document.activeElement.blur()}catch{}const a=document.getElementById("modal-root");if(!a)return;a.className="relative z-[70]";const i=Lo(),s=document.body.style.overflow;document.documentElement.classList.add("modal-open"),document.body.classList.add("modal-open"),document.body.style.overflow="hidden",a.innerHTML=`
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
    `;const r=document.getElementById("html-app-runner-overlay"),c=document.getElementById("html-app-runner-panel"),u=document.getElementById("html-app-runner-stage"),l=document.getElementById("html-app-loading"),m=document.getElementById("html-app-reload-btn"),h=document.getElementById("html-app-fullscreen-btn"),f=document.getElementById("html-app-fullscreen-label"),y=document.getElementById("html-app-close-btn");let g=null,x=null,E=null,D=0,U=!1;const L=()=>{if(g){try{typeof g.focus=="function"&&g.focus()}catch{}try{g.contentWindow&&typeof g.contentWindow.focus=="function"&&g.contentWindow.focus()}catch{}}},T=()=>{x&&(clearTimeout(x),x=null),E&&(clearInterval(E),E=null),l&&(l.classList.add("is-hidden"),l.setAttribute("aria-hidden","true")),L()},A=()=>{x&&(clearTimeout(x),x=null),E&&(clearInterval(E),E=null),l&&(l.classList.remove("is-hidden"),l.removeAttribute("aria-hidden")),x=setTimeout(T,3500)},b=F=>{h&&(h.setAttribute("aria-pressed",F?"true":"false"),h.setAttribute("aria-label",F?"Thu g\u1ECDn":"To\xE0n m\xE0n h\xECnh"),h.setAttribute("title",F?"Thu g\u1ECDn":"To\xE0n m\xE0n h\xECnh"),f&&(f.textContent=F?"Thu g\u1ECDn":"To\xE0n m\xE0n h\xECnh"))},w=async()=>{if(!(!c||!r)&&(c.classList.add("is-fullscreen"),r.classList.add("is-fullscreen"),b(!0),typeof c.requestFullscreen=="function"))try{await c.requestFullscreen(),document.fullscreenElement===c&&(U=!0)}catch{}},M=async()=>{if(c&&c.classList.remove("is-fullscreen"),r&&r.classList.remove("is-fullscreen"),b(!1),document.fullscreenElement===c&&typeof document.exitFullscreen=="function")try{await document.exitFullscreen()}catch{}U=!1},$=F=>{if(!g||!g.contentWindow||F.source!==g.contentWindow)return;const P=F.data;!P||typeof P!="object"||(P.type==="msmai-app-ready"?T():P.type==="msmai-app-storage-sync"&&P.data&&typeof P.data=="object"&&!Array.isArray(P.data)&&Bo(t.id,i,P.data))},B=()=>{document.fullscreenElement===c?(U=!0,c&&c.classList.add("is-fullscreen"),r&&r.classList.add("is-fullscreen"),b(!0)):U&&(U=!1,c&&c.classList.remove("is-fullscreen"),r&&r.classList.remove("is-fullscreen"),b(!1))},O=new Set(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Enter","KeyW","KeyA","KeyS","KeyD"]),V=F=>{const P=F.target,R=P?.tagName||"";if(["INPUT","TEXTAREA","SELECT"].includes(R)||P?.isContentEditable||!O.has(F.code)&&F.key!==" ")return!1;F.preventDefault(),F.stopPropagation(),L();try{g?.contentWindow?.postMessage({type:"msmai-app-key",eventType:F.type,key:F.key,code:F.code,keyCode:F.keyCode||F.which||0},"*")}catch{}return!0},G=F=>{if(F.key==="Escape"){if(document.fullscreenElement===c)return;if(c&&c.classList.contains("is-fullscreen")){F.preventDefault(),M();return}F.preventDefault(),ie();return}V(F)},q=F=>{V(F)};ot=()=>{if(x&&(clearTimeout(x),x=null),E&&(clearInterval(E),E=null),I.removeEventListener("message",$),document.removeEventListener("fullscreenchange",B),document.removeEventListener("keydown",G,!0),document.removeEventListener("keyup",q,!0),document.fullscreenElement===c&&typeof document.exitFullscreen=="function")try{document.exitFullscreen().catch(()=>{})}catch{}if(g){g.onload=null,g.onerror=null;try{g.src="about:blank"}catch{}try{g.remove()}catch{}g=null}document.documentElement.classList.remove("modal-open"),document.body.classList.remove("modal-open"),document.body.style.overflow=s},I.addEventListener("message",$),document.addEventListener("fullscreenchange",B),document.addEventListener("keydown",G,!0),document.addEventListener("keyup",q,!0),y&&(y.onclick=()=>ie()),r&&(r.onclick=F=>{F.target===r&&ie()}),h&&(h.onclick=async()=>{h.blur(),c&&c.classList.contains("is-fullscreen")||document.fullscreenElement===c?await M():await w(),L()});const H=()=>{if(!u)return;if(A(),g){g.onload=null,g.onerror=null;try{g.src="about:blank"}catch{}try{g.remove()}catch{}g=null}const F=Yi(t.id,i),P=document.createElement("iframe");P.id="html-app-runner-frame",P.className="html-app-runner-frame w-full h-full border-0 block",P.title=String(t.title||"HTML App"),P.setAttribute("tabindex","0"),P.setAttribute("sandbox","allow-scripts allow-forms allow-modals allow-popups allow-popups-to-escape-sandbox allow-downloads allow-presentation allow-pointer-lock"),P.setAttribute("allow","fullscreen; autoplay"),P.name=`__MSMAI_APP__:${JSON.stringify({appId:String(t.id||""),storage:F})}`,P.onerror=()=>{P===g&&T()},P.onload=()=>{if(P!==g)return;const te=String(P.getAttribute("src")||"");if(!te||te==="about:blank")return;T();const le=Yi(t.id,i);try{P.contentWindow?.postMessage({type:"msmai-app-hydrate",appId:String(t.id||""),data:le},"*")}catch{}L()},D+=1;const R=n.indexOf("#"),z=R>=0?n.slice(0,R):n,ne=R>=0?n.slice(R):"",Q=z.includes("?")?"&":"?",se=`${z}${Q}_v=${Date.now()}_${D}${ne}`;P.src=se,g=P,u.offsetHeight,u.appendChild(P),E=setInterval(()=>{if(P!==g){clearInterval(E),E=null;return}try{const te=P.contentDocument?.readyState;(te==="interactive"||te==="complete")&&(clearInterval(E),E=null,T())}catch{}},120)};m&&(m.onclick=()=>{m.blur(),H()}),H()}function Ra(t){const n=(e.data?.materials||[]).find(m=>m.id===t);if(!n)return;if(At(n)){Es(n);return}let a='<div class="space-y-4 min-w-0">';const i=Ea(n),s=Ca(n);a+=`<div class="flex flex-wrap items-center gap-2 text-xs text-ink-muted min-w-0">
      ${s?'<span class="px-2.5 py-1 rounded-full font-bold bg-sky-100 text-sky-900 border border-sky-200 max-w-full">LINK WEB</span>':i?`<span class="mat-drive-badge px-2.5 py-1 rounded-full font-bold inline-flex items-center gap-1.5 max-w-full">${k.googleDrive}<span>DRIVE</span></span>`:`<span class="mat-type-badge px-2.5 py-1 rounded-full font-bold max-w-full break-words">${d(n.fileType)}</span>`}
      <span class="meta-pill max-w-full break-words">Ph\xE2n lo\u1EA1i: <b>${d(n.category)}</b></span>
      <span class="meta-pill max-w-full break-words">\u0110\u1ED1i t\u01B0\u1EE3ng: <b>${d(Oe(n.targetClass))}</b></span>
    </div>`,n.ttsScript&&(a+=`
        <div class="p-3.5 sm:p-4 rounded-2xl bg-amber-50 border border-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div class="text-xs font-bold text-amber-900">Tr\xECnh ph\xE1t b\xE0i nghe Ti\u1EBFng Anh (Unit Audio)</div>
          <div class="flex flex-wrap items-center gap-2 shrink-0">
            <button type="button" id="modal-tts-play" class="btn-cobalt px-4 py-1.5 min-h-[38px] rounded-full text-xs font-bold inline-flex items-center justify-center cursor-pointer">Nghe Audio</button>
            <button type="button" id="modal-tts-stop" class="btn-quiet px-3.5 py-1.5 min-h-[38px] rounded-full text-xs font-bold inline-flex items-center justify-center cursor-pointer">D\u1EEBng</button>
          </div>
        </div>
      `);const r=String(n.fileUrl||"").trim(),c=r?Ri({url:r,fileName:"",fileType:n.fileType||"",title:n.title||"",isDrive:i,isWebLink:s,viewerIdPrefix:"material",showDownloadAlways:!0}):{html:"",hasPreview:!1,isDocx:!1,isText:!1};c.html&&(a+=c.html),n.previewText&&(a+=`<pre class="whitespace-pre-wrap break-words font-sans text-sm bg-slate-50 border border-slate-200 rounded-2xl p-4 text-ink-navy leading-relaxed">${d(n.previewText)}</pre>`),a+="</div>",$e(n.title,a,"max-w-3xl");const u=document.getElementById("modal-tts-play");u&&(u.onclick=()=>Tt(n.ttsScript));const l=document.getElementById("modal-tts-stop");l&&(l.onclick=dt),r&&Vi({url:r,title:n.title||"",fileName:n.title||"",isDocx:c.isDocx,isText:c.isText,viewerIdPrefix:"material"})}function pc(t){if(e.currentUser?.role==="teacher"){Qt(t);return}ko(t)}let Is="";const hc=120,fc=120,gc=70,Ts=6e3;let Ve=!1,rn=null,xe=null,on=null,et=null,cn=!1,tt=0,As=0,Ms=!1;const Ls=typeof I.fetch=="function"?I.fetch.bind(I):null;Ls&&(I.fetch=function(...t){tt+=1,nt();let n;try{n=Ls(...t)}catch(i){throw tt=Math.max(0,tt-1),nt(),i}const a=()=>{tt=Math.max(0,tt-1),nt()};return Promise.resolve(n).then(a,a),n});function Bs(){if(typeof document>"u"||!document.body)return null;let t=document.getElementById("tab-transition-loader");t||(t=document.createElement("div"),t.id="tab-transition-loader",t.className="tab-transition-loader",t.setAttribute("aria-hidden","true"),t.innerHTML=Ko(),document.body.appendChild(t));const n=e.screen==="student"||e.screen==="teacher";return t.setAttribute("data-in-portal",n?"1":"0"),t.setAttribute("data-sidebar-expanded",e.sidebarExpanded?"1":"0"),t}function Ns(){Ms||typeof document>"u"||(Ms=!0,document.addEventListener("click",t=>{const n=t.target;if(!n||typeof n.closest!="function")return;const a=n.closest('button, [role="button"], [role="tab"], input[type="submit"], input[type="button"], a.btn-cobalt, a.btn-ink-pill, a.btn-quiet');if(!a||a.disabled||a.getAttribute("aria-disabled")==="true"||a.hasAttribute("data-pick-q")||a.hasAttribute("data-pick-opt")||a.hasAttribute("data-flag-q")||a.hasAttribute("data-jump-q"))return;const i=!!(a.hasAttribute("data-nav-tab")||a.hasAttribute("data-teacher-tab")||a.hasAttribute("data-journey-tab")||a.hasAttribute("data-students-subtab")||a.hasAttribute("data-cstudio-tab"));Ds({mode:i?"tab":"button"})},!0))}function jt(){rn&&(clearTimeout(rn),rn=null),xe&&(clearTimeout(xe),xe=null),on&&(clearTimeout(on),on=null),et&&(clearTimeout(et),et=null)}function Va(t){if(Ve=!1,jt(),!!t){if(!t.classList.contains("is-active")){t.classList.remove("is-leaving");return}t.classList.add("is-leaving"),on=setTimeout(()=>{on=null,t.classList.remove("is-active","is-leaving")},gc)}}function Vn(){if(typeof document>"u")return!0;const t=document.querySelectorAll("#app img, #modal-root img");let n=!0;t.forEach(i=>{if(!i.complete&&(n=!1,!i.dataset.loaderWatched)){i.dataset.loaderWatched="1";const s=()=>{delete i.dataset.loaderWatched,nt()};i.addEventListener("load",s,{once:!0}),i.addEventListener("error",s,{once:!0})}});const a=document.getElementById("html-app-runner-frame");if(a&&a.dataset.loaderPending==="1"&&(n=!1,!a.dataset.loaderWatched)){a.dataset.loaderWatched="1";const i=()=>{delete a.dataset.loaderWatched,delete a.dataset.loaderPending,nt()};a.addEventListener("load",i,{once:!0}),a.addEventListener("error",i,{once:!0})}return n}function nt(){if(typeof document>"u")return;const t=document.getElementById("tab-transition-loader");if(t){if(document.documentElement.getAttribute("data-reduced-motion")==="1"){Ve=!1,jt(),t.classList.remove("is-active","is-leaving");return}if(!t.classList.contains("is-active")){Ve&&Vn();return}xe&&(clearTimeout(xe),xe=null),xe=setTimeout(()=>{if(xe=null,tt>0||!Vn())return;const n=Date.now()-As,a=Math.max(0,fc-n);xe=setTimeout(()=>{xe=null,!(tt>0||!Vn())&&Va(t)},a)},24)}}function bc(){if(e.screen==="student")return`student:${e.studentTab}:${e.courseJourneyCourseId||""}:${e.courseJourneyTab||"journey"}:${e.examLobbyId||""}`;if(e.screen==="teacher"){const t=e.teacherTab==="courses"&&e.courseSubTab==="editor"?`${e.courseEditingId||"new"}:${e.courseStudioView||"hub"}`:"",n=e.teacherTab==="exams"&&e.examStudio?`${e.examStudio.view||"list"}:${e.examStudio.step||1}`:"",a=e.teacherTab==="students"&&e.accountsStudio?`${e.accountsStudio.view||"main"}:${e.accountsStudio.tab||"students"}`:"";return`teacher:${e.teacherTab}:${a}:${t}:${n}`}return e.screen||""}function Ds(t={}){Ns();const n=Bs();if(!n)return;if(document.documentElement.getAttribute("data-reduced-motion")==="1"){Ve=!1,jt(),n.classList.remove("is-active","is-leaving");return}const a=t&&t.mode==="button"?"button":"tab";if(n.setAttribute("data-loader-mode",a),n.classList.contains("is-active")&&!n.classList.contains("is-leaving")){xe&&(clearTimeout(xe),xe=null),et&&(clearTimeout(et),et=null),et=setTimeout(()=>{Va(n)},Ts),nt();return}jt(),n.classList.remove("is-active","is-leaving"),Ve=!0,rn=setTimeout(()=>{if(rn=null,!!Ve){if(document.documentElement.getAttribute("data-reduced-motion")==="1"){Ve=!1,jt(),n.classList.remove("is-active","is-leaving");return}if(tt===0&&Vn()){Ve=!1,jt();return}Ve=!1,n.classList.remove("is-leaving"),n.classList.add("is-active"),As=Date.now(),nt()}},hc),et=setTimeout(()=>{Va(n)},Ts)}let Gn=!1;function ln(t,{push:n=!1}={}){try{if(!I.history||typeof I.history.pushState!="function")return;const a=I.history.state&&typeof I.history.state=="object"?I.history.state:{},i=`${I.location.pathname||"/lop-hoc/"}${I.location.search||""}`;if(t==="login"){if(a.portalView==="login")return;n?(I.history.pushState({...a,portalView:"login"},"",i),Gn=!0):I.history.replaceState({...a,portalView:"login"},"",i)}else{const s=t==="welcome"?"welcome":"portal";if(a.portalView===s)return;I.history.replaceState({...a,portalView:s},"",i)}}catch{}}function Ga(){e.screen="login",e.loginError="",e.socialFlow=null,ln("login",{push:!0}),C()}function Wa({fromPopstate:t=!1}={}){if(ie(),e.screen="welcome",e.loginError="",e.socialFlow=null,!t&&Gn&&I.history.state?.portalView==="login"){Gn=!1,C();try{I.history.back()}catch{}return}t||ln("welcome",{push:!1}),C()}function C(){xa();const t=document.getElementById("app");if(!t)return;(e.screen==="student"||e.screen==="teacher"||e.screen==="exam")&&(!e.sessionToken||!e.currentUser||!e.data)&&(e.screen="welcome"),e.screen==="teacher"&&e.currentUser?.role!=="teacher"&&(e.screen=e.currentUser?"student":"welcome");const n=!!(e.currentUser?.role==="teacher"&&e.studentTab==="exams"&&e.examLobbyId);e.screen==="student"&&e.currentUser?.role==="teacher"&&!e.previewingAsStudent&&!n&&(e.screen="teacher"),e.screen==="exam"&&!e.activeExam&&(e.screen=e.currentUser?.role==="teacher"?"teacher":"student"),e.screen==="teacher"&&e.currentUser?.role==="teacher"&&!Ya()&&ia().then(c=>{c&&e.screen==="teacher"&&C()}).catch(c=>{_(c?.message||"Kh\xF4ng th\u1EC3 t\u1EA3i c\xF4ng c\u1EE5 qu\u1EA3n tr\u1ECB gi\xE1o vi\xEAn.","error")}),lt(Gt()),Fa=null;let a="";e.screen==="welcome"?a=Go():e.screen==="login"?a=zo():e.screen==="exam"?a=cc()+lc():e.screen==="teacher"?a=uc():a=tc();const i=Is,s=bc();Is=s;const r=cn||!!(i&&i!==s&&(e.screen==="student"||e.screen==="teacher"));cn=!1,xi(),t.setAttribute("translate","no"),t.classList.add("notranslate"),t.innerHTML=a,ms(Fa),Ns(),Bs(),vc(),e.screen==="teacher"&&e.currentUser?.role==="teacher"&&(e.teacherTab==="exams"&&e.examStudio?.view==="wizard"||document.getElementById("acc-excel-file-input"))&&sa().catch(()=>{}),Vo(),i&&i!==s&&e.screen==="teacher"&&e.teacherTab==="exams"&&De(),r?Ds({mode:"tab"}):nt()}function vc(){document.querySelectorAll("#brand-home-btn, #mobile-brand-btn").forEach(o=>{o.onclick=()=>{e.screen==="welcome"||e.screen==="login"?Wa():e.screen==="teacher"?(e.teacherTab="students",K(),C()):e.screen==="student"?ft("home"):e.screen==="exam"&&e.activeExam?.result&&(e.activeExam=null,e.currentUser?.role==="teacher"&&!e.previewingAsStudent?(e.screen="teacher",K(),C()):ft("home"))}}),document.querySelectorAll("[data-open-settings]").forEach(o=>{o.onclick=()=>{const p=o.getAttribute("data-open-settings");Xe(p&&p!=="1"&&p!=="menu"?p:null)}}),document.querySelectorAll("[data-toggle-color-mode]").forEach(o=>{o.onclick=()=>{const p=re().colorMode==="dark"?"light":"dark";Se({colorMode:p}),C(),_(p==="dark"?"\u0110\xE3 b\u1EADt giao di\u1EC7n N\u1EC1n t\u1ED1i d\u1ECBu m\u1EAFt.":"\u0110\xE3 chuy\u1EC3n v\u1EC1 giao di\u1EC7n N\u1EC1n s\xE1ng.","info")}});const t=document.getElementById("btn-toggle-sidebar");t&&(t.onclick=()=>{e.sidebarExpanded=!e.sidebarExpanded,Se({sidebarDefaultExpanded:e.sidebarExpanded}),C()}),document.querySelectorAll("[data-shome-goto]").forEach(o=>{o.onclick=()=>{const p=o.getAttribute("data-shome-goto");p&&ft(p)}}),document.querySelectorAll("[data-outside-theme]").forEach(o=>{o.onclick=()=>{const p=o.getAttribute("data-outside-theme");be(p)&&si(p)}}),["btn-top-login","btn-hero-start"].forEach(o=>{const p=document.getElementById(o);p&&(p.onclick=()=>{Ga()})});const n=document.getElementById("btn-back-welcome");n&&(n.onclick=()=>{Wa()});const a=document.getElementById("btn-login-google");a&&(a.onclick=()=>{e.loginSubmitting||wa()});const i=document.getElementById("btn-glogin-switch-email");i&&(i.onclick=()=>{e.loginSubmitting||e.socialFlow?.loading||wa()});const s=Array.from(document.querySelectorAll(".glogin-code-cell"));if(s.length>0&&e.socialFlow?.step==="not_enrolled"){(!Array.isArray(e.socialFlow.codeChars)||e.socialFlow.codeChars.length!==10)&&(e.socialFlow.codeChars=Array(10).fill(""));const o=(p,v=0)=>{const S=String(p||"").replace(/[^A-Za-z0-9]/g,"").toUpperCase();if(!S)return;const N=S.length>=6||String(p||"").includes("-")?0:v,W=e.socialFlow.codeChars;for(let Z=0;Z<S.length&&N+Z<s.length;Z+=1){const ee=S[Z];W[N+Z]=ee,s[N+Z].value=ee}e.socialFlow.error="",e.socialFlow.errorField="";const J=document.getElementById("login-error-box");J&&J.remove(),s.forEach(Z=>Z.classList.remove("is-error"));const X=document.getElementById("glogin-student-name");if(N+S.length>=s.length&&X&&!String(X.value||"").trim())X.focus();else{const Z=Math.min(N+S.length,s.length-1);s[Z]?.focus(),s[Z]?.select?.()}};s.forEach((p,v)=>{p.onfocus=()=>{try{p.select()}catch{}},p.oninput=S=>{const W=String(S.target.value||"").replace(/[^A-Za-z0-9]/g,"").toUpperCase();if(W.length>1){o(W,v);return}const J=W.slice(0,1);S.target.value=J,e.socialFlow&&Array.isArray(e.socialFlow.codeChars)&&(e.socialFlow.codeChars[v]=J,e.socialFlow.error="",e.socialFlow.errorField="");const X=document.getElementById("login-error-box");if(X&&X.remove(),s.forEach(Z=>Z.classList.remove("is-error")),J&&v<s.length-1)s[v+1].focus();else if(J&&v===s.length-1){const Z=document.getElementById("glogin-student-name");Z&&!String(Z.value||"").trim()&&Z.focus()}},p.onkeydown=S=>{S.key==="Backspace"?p.value?(p.value="",e.socialFlow?.codeChars&&(e.socialFlow.codeChars[v]=""),S.preventDefault()):v>0&&(s[v-1].value="",e.socialFlow?.codeChars&&(e.socialFlow.codeChars[v-1]=""),s[v-1].focus(),S.preventDefault()):S.key==="ArrowLeft"&&v>0?(S.preventDefault(),s[v-1].focus()):S.key==="ArrowRight"&&v<s.length-1?(S.preventDefault(),s[v+1].focus()):S.key==="Enter"&&(S.preventDefault(),Sa())},p.onpaste=S=>{S.preventDefault();const N=(S.clipboardData||I.clipboardData)?.getData("text")||"";o(N,v)}})}const r=document.getElementById("glogin-student-name");r&&e.socialFlow?.step==="not_enrolled"&&(r.oninput=o=>{if(e.socialFlow){if(e.socialFlow.studentFullName=String(o.target.value||""),e.socialFlow.errorField==="name"){e.socialFlow.error="",e.socialFlow.errorField="";const p=document.getElementById("login-error-box");p&&p.remove()}r.classList.remove("is-error")}},r.onkeydown=o=>{o.key==="Enter"&&(o.preventDefault(),Sa())});const c=document.getElementById("btn-glogin-submit-join");c&&(c.onclick=()=>Sa());const u=document.getElementById("btn-glogin-check-status");u&&(u.onclick=()=>eo());const l=document.getElementById("btn-glogin-use-other");l&&(l.onclick=()=>{e.loginSubmitting||e.socialFlow?.loading||(e.socialFlow=null,e.loginError="",wa())});const m=document.getElementById("btn-register-help");m&&(m.onclick=o=>{o&&o.preventDefault(),_s()}),document.querySelectorAll("[data-nav-tab]").forEach(o=>{o.onclick=()=>ft(o.getAttribute("data-nav-tab"))}),document.querySelectorAll("[data-nav-html-apps]").forEach(o=>{o.onclick=()=>{e.materialFilter="\u1EE8ng d\u1EE5ng HTML",e.materialSearch="",ft("materials")}}),document.querySelectorAll("[data-exam-filter]").forEach(o=>{o.onclick=()=>{e.examFilter=o.getAttribute("data-exam-filter")||"all",C()}});const h=document.getElementById("mobile-exam-filter-select");h&&(h.onchange=o=>{e.examFilter=o.target.value||"all",C()}),document.querySelectorAll("[data-mat-cat]").forEach(o=>{o.onclick=()=>{e.materialFilter=o.getAttribute("data-mat-cat"),C()}});const f=document.getElementById("mobile-mat-filter-select");f&&(f.onchange=o=>{e.materialFilter=o.target.value||"T\u1EA5t c\u1EA3",C()});const y=document.getElementById("material-search-input");y&&(y.oninput=o=>{e.materialSearch=o.target.value;const p=document.getElementById("materials-list-container");p&&(p.innerHTML=hs(),p.querySelectorAll("[data-view-material]").forEach(v=>{v.onclick=()=>Ra(v.getAttribute("data-view-material"))}))}),document.querySelectorAll("[data-view-material]").forEach(o=>{o.onclick=()=>Ra(o.getAttribute("data-view-material"))}),document.querySelectorAll("[data-open-course]").forEach(o=>{o.onclick=p=>{p&&p.target&&p.target.closest&&p.target.closest("[data-delete-course]")||(p&&p.stopPropagation&&p.stopPropagation(),pc(o.getAttribute("data-open-course")))}}),document.querySelectorAll("[data-speak-daily-spark]").forEach(o=>{o.onclick=()=>{const p=la.length,v=((e.dailySparkIndex||0)%p+p)%p,S=la[v];S&&Tt(`${S.phrase}. ${S.example}`)}}),document.querySelectorAll("[data-next-daily-spark]").forEach(o=>{o.onclick=()=>{const p=I.scrollY;e.dailySparkIndex=((e.dailySparkIndex||0)+1)%la.length,C(),I.scrollTo(0,p)}}),document.querySelectorAll("[data-daily-quiz-choice]").forEach(o=>{o.onclick=()=>{if(e.dailyQuizSelected!==null&&e.dailyQuizSelected!==void 0)return;const p=da.length,v=((e.dailyQuizIndex||0)%p+p)%p,S=da[v],N=parseInt(o.getAttribute("data-daily-quiz-choice"),10);if(!S||Number.isNaN(N))return;const W=I.scrollY;e.dailyQuizSelected=N,N===S.answerIndex?(e.dailyQuizBonusXp=(e.dailyQuizBonusXp||0)+20,C(),I.scrollTo(0,W),_("Tuy\u1EC7t v\u1EDDi! Em nh\u1EADn th\xEAm +20 XP t\u1EEB \u0110\u1ED1 vui 10 gi\xE2y \u{1F389}","success")):(C(),I.scrollTo(0,W),_("C\u1ED1 l\xEAn nh\xE9! Xem g\u1EE3i \xFD \u0111\u1EC3 nh\u1EDB ngay c\u1EE5m t\u1EEB n\xE0y \u2728","info"))}}),document.querySelectorAll("[data-next-daily-quiz]").forEach(o=>{o.onclick=()=>{const p=I.scrollY;e.dailyQuizIndex=((e.dailyQuizIndex||0)+1)%da.length,e.dailyQuizSelected=null,C(),I.scrollTo(0,p)}}),document.querySelectorAll("[data-open-reminder-exam]").forEach(o=>{o.onclick=()=>{const p=o.getAttribute("data-reminder-id"),v=o.getAttribute("data-open-reminder-exam");p&&rs(p),v?_t(v,"info"):C()}}),document.querySelectorAll("[data-dismiss-exam-reminder]").forEach(o=>{o.onclick=()=>{const p=o.getAttribute("data-dismiss-exam-reminder");p&&rs(p),C()}}),document.querySelectorAll("[data-open-exam]").forEach(o=>{o.onclick=()=>_t(o.getAttribute("data-open-exam"),"info")});const g=document.getElementById("btn-back-exam-list");g&&(g.onclick=()=>{if(e.examLobbyId=null,e.examLobbyView="info",e.currentUser?.role==="teacher"&&!e.previewingAsStudent){e.screen="teacher",e.teacherTab="exams",K(),C(),De();return}K(),C()});const x=document.getElementById("btn-begin-exam");x&&(x.onclick=()=>Rn(x.getAttribute("data-exam-id"))),document.querySelectorAll("[data-lobby-view]").forEach(o=>{o.onclick=()=>{const p=o.getAttribute("data-lobby-view");e.examLobbyView=e.examLobbyView===p?"info":p,K(),C()}}),document.querySelectorAll("[data-start-exam]").forEach(o=>{o.onclick=()=>Rn(o.getAttribute("data-start-exam"))});const E=()=>{const p=(e.data?.exams||[]).find(W=>W.id===e.activeExam?.examId)?.questions?.length||0,v=nn(e.activeExam),S=document.getElementById("btn-toggle-qmap");S&&(S.textContent=`C\xE2u ${v}/${p}`);const N=document.getElementById("qmap-answered-count");N&&(N.textContent=String(v))};document.querySelectorAll("[data-pick-q]").forEach(o=>{o.onclick=()=>{if(!e.activeExam||e.activeExam.result)return;const p=parseInt(o.getAttribute("data-pick-q"),10),v=o.getAttribute("data-display-idx"),S=v!==null?parseInt(v,10):p,N=o.getAttribute("data-pick-opt");if(Number.isNaN(p)||!N)return;e.activeExam.answers[p]=N,K();const W=o.closest(".exam-q-card");W&&W.querySelectorAll("[data-pick-q]").forEach(X=>{X.classList.toggle("is-selected",X===o)}),E();const J=document.querySelector(`[data-qmap-orig="${p}"]`);if(J&&!e.activeExam.flagged?.[p]&&J.classList.add("answered"),re().examAutoAdvance){const X=document.getElementById(`q-card-${S+1}`);X&&setTimeout(()=>X.scrollIntoView({behavior:"smooth",block:"center"}),110)}}}),document.querySelectorAll("[data-pick-tfg-q]").forEach(o=>{o.onclick=()=>{if(!e.activeExam||e.activeExam.result)return;const p=parseInt(o.getAttribute("data-pick-tfg-q"),10),v=String(o.getAttribute("data-pick-tfg-key")||"").trim().toLowerCase(),S=String(o.getAttribute("data-pick-tfg-val")||"").trim().toUpperCase();if(Number.isNaN(p)||!v||S!=="TRUE"&&S!=="FALSE")return;const N=e.activeExam.answers[p],W=N&&typeof N=="object"?{...N}:{};W[v]=S,e.activeExam.answers[p]=W,K();const J=o.closest(".exam-tfg-row");J&&J.querySelectorAll("[data-pick-tfg-q]").forEach(ke=>{ke.classList.toggle("is-selected",ke===o)});const Z=(e.data?.exams||[]).find(ke=>ke.id===e.activeExam?.examId)?.questions?.[p],ee=tn(Z,W),ue=document.querySelector(`[data-tfg-progress="${p}"]`);ue&&(ue.textContent=`${ee.answered}/${ee.total} \xFD`),E();const Y=document.querySelector(`[data-qmap-orig="${p}"]`);Y&&!e.activeExam.flagged?.[p]&&(Y.classList.toggle("answered",ee.complete),Y.classList.toggle("is-partial",ee.partial))}}),document.querySelectorAll("[data-fill-q]").forEach(o=>{o.oninput=p=>{if(!e.activeExam||e.activeExam.result)return;const v=parseInt(o.getAttribute("data-fill-q"),10);if(Number.isNaN(v))return;const S=String(p.target.value||"");S.trim()?e.activeExam.answers[v]=S:delete e.activeExam.answers[v],K(),E();const N=document.querySelector(`[data-qmap-orig="${v}"]`);N&&!e.activeExam.flagged?.[v]&&N.classList.toggle("answered",!!S.trim())}}),document.querySelectorAll("[data-flag-q]").forEach(o=>{o.onclick=()=>{if(!e.activeExam||e.activeExam.result)return;const p=parseInt(o.getAttribute("data-flag-q"),10);if(Number.isNaN(p))return;const v=!e.activeExam.flagged[p];e.activeExam.flagged[p]=v,K(),o.className=`inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 min-h-[36px] rounded-lg text-xs font-bold shrink-0 cursor-pointer transition-colors ${v?"bg-amber-100 text-amber-900 border border-amber-300":"text-ink-muted hover:bg-slate-100"}`;const S=o.querySelector("span");S&&(S.textContent=v?"\u0110\xE3 \u0111\xE1nh d\u1EA5u":"\u0110\xE1nh d\u1EA5u");const N=document.querySelector(`[data-qmap-orig="${p}"]`);if(N){N.classList.toggle("flagged",v);const J=(e.data?.exams||[]).find(X=>X.id===e.activeExam?.examId)?.questions?.[p];if(String(J?.type||"mcq").toLowerCase()==="tf_group"){const X=tn(J,e.activeExam.answers?.[p]);N.classList.toggle("answered",!v&&X.complete),N.classList.toggle("is-partial",!v&&X.partial)}else{const X=String(e.activeExam.answers?.[p]??"").trim()!=="";N.classList.toggle("answered",!v&&X)}}}});const D=document.getElementById("btn-toggle-qmap");D&&(D.onclick=()=>{e.examShowQMap=!e.examShowQMap,C()}),["exam-qmap-backdrop","btn-close-qmap"].forEach(o=>{const p=document.getElementById(o);p&&(p.onclick=()=>{e.examShowQMap&&(e.examShowQMap=!1,C())})}),document.querySelectorAll("[data-jump-q]").forEach(o=>{o.onclick=()=>{const p=o.getAttribute("data-jump-q");I.innerWidth<768&&e.examShowQMap&&(e.examShowQMap=!1,C());const v=document.getElementById(`q-card-${p}`);v&&v.scrollIntoView({behavior:"smooth",block:"start"})}});const U=document.getElementById("btn-submit-exam");U&&(U.onclick=()=>{const o=e.activeExam,v=(e.data?.exams||[]).find(N=>N.id===o?.examId)?.questions?.length||0,S=nn(o);if(re().examConfirmSubmit&&v>0&&S<v){const N=v-S;Te({title:"X\xE1c nh\u1EADn n\u1ED9p b\xE0i",message:`B\u1EA1n m\u1EDBi tr\u1EA3 l\u1EDDi ${S}/${v} c\xE2u (c\xF2n ${N} c\xE2u ch\u01B0a ch\u1ECDn). B\u1EA1n c\xF3 ch\u1EAFc ch\u1EAFn mu\u1ED1n n\u1ED9p b\xE0i ngay kh\xF4ng?`,confirmLabel:"N\u1ED9p b\xE0i ngay",cancelLabel:"L\xE0m ti\u1EBFp",danger:!1,onConfirm:()=>sn(!1)});return}sn(!1)});const L=document.getElementById("btn-cancel-lab-autologout");L&&(L.onclick=()=>{ut(),e.activeExam&&(e.activeExam.labAutoLogoutCancelled=!0);const o=document.getElementById("lab-autologout-banner");o&&o.remove(),_("\u0110\xE3 h\u1EE7y t\u1EF1 \u0111\u1ED9ng \u0111\u0103ng xu\u1EA5t.","info")});const T=()=>{ut(),mt(),e.activeExam?.timerId&&clearInterval(e.activeExam.timerId),dt();try{document.fullscreenElement&&typeof document.exitFullscreen=="function"&&Promise.resolve(document.exitFullscreen()).catch(()=>{})}catch{}e.activeExam=null,e.examShowQMap=!1},A=()=>{T(),e.currentUser?.role==="teacher"&&!e.previewingAsStudent?(e.screen="teacher",K(),C()):ft("exams")},b=document.getElementById("btn-exit-exam");b&&(b.onclick=()=>{if(e.activeExam&&!e.activeExam.result){Te({title:"Tho\xE1t kh\u1ECFi ph\xF2ng thi?",message:"Em ch\u01B0a n\u1ED9p b\xE0i l\xE0m hi\u1EC7n t\u1EA1i. N\u1EBFu tho\xE1t ra ngo\xE0i, \u0111\xE1p \xE1n \u0111ang ch\u1ECDn c\xF3 th\u1EC3 ch\u01B0a \u0111\u01B0\u1EE3c ghi nh\u1EADn.",confirmLabel:"Tho\xE1t ph\xF2ng thi",danger:!0,onConfirm:A});return}A()});const w=()=>{T(),e.currentUser?.role==="teacher"&&!e.previewingAsStudent?(e.screen="teacher",K(),C()):ft("home")},M=o=>{if(T(),e.currentUser?.role==="teacher"){e.screen="teacher",e.teacherTab="grades",e.teacherGradeExamFilter=o||"all",K(),C();return}e.screen="student",_t(o,"leaderboard")},$=document.getElementById("btn-exam-back-dash");$&&($.onclick=w),document.querySelectorAll("[data-eresult-home]").forEach(o=>{o.onclick=w});const B=document.getElementById("btn-result-to-leaderboard");B&&(B.onclick=()=>M(B.getAttribute("data-exam-id"))),document.querySelectorAll("[data-eresult-lb]").forEach(o=>{o.onclick=()=>M(o.getAttribute("data-eresult-lb"))});const O=document.getElementById("btn-eresult-view-answers");O&&(O.onclick=()=>{e.activeExam&&(e.activeExam.resultView="answers",e.activeExam.resultMenuOpen=!1,K(),C(),I.scrollTo({top:0,behavior:"instant"}))});const V=document.getElementById("btn-eresult-back-summary");V&&(V.onclick=()=>{e.activeExam&&(e.activeExam.resultView="summary",e.activeExam.resultMenuOpen=!1,K(),C(),I.scrollTo({top:0,behavior:"instant"}))});const G=document.getElementById("btn-eresult-mobile-menu");if(G&&(G.onclick=o=>{o.stopPropagation(),e.activeExam&&(e.activeExam.resultMenuOpen=!e.activeExam.resultMenuOpen,C())}),e._eresultOutsideClick&&(document.removeEventListener("click",e._eresultOutsideClick),e._eresultOutsideClick=null),e.activeExam?.resultMenuOpen){const o=p=>{const v=document.getElementById("eresult-mobile-dropdown"),S=document.getElementById("btn-eresult-mobile-menu");v&&v.contains(p.target)||S&&S.contains(p.target)||(document.removeEventListener("click",o),e._eresultOutsideClick=null,e.activeExam?.resultMenuOpen&&(e.activeExam.resultMenuOpen=!1,C()))};e._eresultOutsideClick=o,setTimeout(()=>{e._eresultOutsideClick===o&&document.addEventListener("click",o)},0)}const q=document.getElementById("btn-play-exam-tts");q&&(q.onclick=()=>{const o=(e.data?.exams||[]).find(p=>p.id===e.activeExam?.examId);o?.ttsAudioScript&&Tt(o.ttsAudioScript)});const j=document.getElementById("btn-stop-exam-tts");j&&(j.onclick=dt),document.querySelectorAll("[data-teacher-tab]").forEach(o=>{o.onclick=()=>{cn=!0,ae=null,ct=null,e.teacherTab=o.getAttribute("data-teacher-tab"),e.courseJourneyCourseId=null,e.courseJourneyPreviewMode=!1,K(),C()}}),e.screen==="teacher"&&e.teacherTab==="students"&&I.MS_MAI_ACCOUNTS_STUDIO&&typeof I.MS_MAI_ACCOUNTS_STUDIO.bind=="function"&&I.MS_MAI_ACCOUNTS_STUDIO.bind(ks()),e.screen==="teacher"&&e.teacherTab==="publicHtml"&&I.MS_MAI_PUBLIC_HTML_STUDIO&&typeof I.MS_MAI_PUBLIC_HTML_STUDIO.bindEvents=="function"&&I.MS_MAI_PUBLIC_HTML_STUDIO.bindEvents($s()),e.screen==="teacher"&&e.teacherTab==="analytics"&&I.MS_MAI_ANALYTICS_STUDIO&&typeof I.MS_MAI_ANALYTICS_STUDIO.bind=="function"&&I.MS_MAI_ANALYTICS_STUDIO.bind(Cs());const H=document.getElementById("mat-file-input"),F=document.getElementById("mat-title-input"),P=document.getElementById("mat-cat-input"),R=document.getElementById("mat-web-url-input"),z=document.getElementById("mat-web-url-error"),ne=document.getElementById("mat-drive-url-input"),Q=document.getElementById("mat-drive-url-error"),se=document.getElementById("mat-submit-error"),te=document.getElementById("mat-submit-btn"),le=()=>{te&&(te.disabled=!Na())},de=o=>{e.materialStepError=o,se&&(se.textContent=o,se.classList.toggle("hidden",!o)),o&&_(o,"error")},at=async o=>{if(!o)return;const p=ve(o.name);if(!oo.has(p)){e.materialStepError="\u0110\u1ECBnh d\u1EA1ng file ch\u01B0a h\u1ED7 tr\u1EE3. Vui l\xF2ng ch\u1ECDn PDF, Word, Video MP4, MP3, \u1EA2nh, HTML ho\u1EB7c ZIP.",e.materialUploadStep===2&&e.materialUploadMode==="file"&&(me=o,ae={error:e.materialStepError,fileName:o.name}),C(),_(e.materialStepError,"error");return}if(o.size<=0){e.materialStepError="T\u1EC7p \u0111ang tr\u1ED1ng (0 byte). Vui l\xF2ng ch\u1ECDn t\u1EC7p kh\xE1c.",C(),_(e.materialStepError,"error");return}const v=p===".html"||p===".htm"||p===".zip";if(!v&&o.size>Ti){e.materialStepError=`T\u1EC7p "${o.name}" (${Be(o.size)}) v\u01B0\u1EE3t qu\xE1 gi\u1EDBi h\u1EA1n 15 MB. H\xE3y ch\u1ECDn t\u1EC7p nh\u1ECF h\u01A1n ho\u1EB7c d\xF9ng Link Google Drive.`,e.materialUploadStep===2&&e.materialUploadMode==="file"&&(me=o,ae={error:e.materialStepError,fileName:o.name}),C(),_(e.materialStepError,"error");return}if(e.materialStepError="",me=o,ae=null,_e=null,e.materialUploadMode="file",e.materialUploadStep=2,e.materialTitle=Ii(o.name),e.materialCategory=Mi("file",o.name),p===".html"||p===".htm"){const S=o,N=(async()=>{try{const W=await Da(S);if(me!==S)return;ae=W}catch(W){if(me!==S)return;const J=W?.message||"Kh\xF4ng th\u1EC3 \u0111\u1ECDc t\u1EC7p HTML.";ae={error:J,fileName:S.name},_(J,"error")}})();ct=N,await N,me===S&&C();return}if(C(),v){const S=o;ct=(async()=>{try{const N=await Ua(S);if(me!==S)return;ae=N}catch(N){if(me!==S)return;const W=N?.message||"Kh\xF4ng th\u1EC3 \u0111\u1ECDc g\xF3i \u1EE9ng d\u1EE5ng HTML.";ae={error:W,fileName:S.name},_(W,"error")}finally{if(me===S&&e.teacherTab==="materials"&&e.materialUploadMode==="file"&&e.materialUploadStep===2){const N=document.getElementById("mat-title-input"),W=document.getElementById("mat-cat-input"),J=document.getElementById("mat-text-input");N&&(e.materialTitle=N.value),W&&W.value&&(e.materialCategory=W.value),J&&(e.materialNotes=J.value);const X=document.activeElement?.id||"",Z=document.activeElement?.selectionStart,ee=document.activeElement?.selectionEnd;if(C(),X){const ue=document.getElementById(X);if(ue&&typeof ue.focus=="function"&&(ue.focus(),typeof Z=="number"&&typeof ue.setSelectionRange=="function"))try{ue.setSelectionRange(Z,ee??Z)}catch{}}}}})()}},gt=()=>{const o=document.getElementById("mat-file-input");o&&(o.value="",o.click())},bt=document.getElementById("btn-mat-choose-file");bt&&(bt.onclick=gt);const Ge=document.getElementById("btn-mat-change-file");Ge&&(Ge.onclick=gt);const We=document.getElementById("btn-mat-choose-weblink");We&&(We.onclick=()=>{Fe(),e.materialUploadMode="weblink",e.materialUploadStep=2,e.materialCategory="Link web",C(),setTimeout(()=>document.getElementById("mat-web-url-input")?.focus(),0)});const ze=document.getElementById("btn-mat-choose-drive");ze&&(ze.onclick=()=>{Fe(),e.materialUploadMode="drive",e.materialUploadStep=2,e.materialCategory="T\xE0i li\u1EC7u",C(),setTimeout(()=>document.getElementById("mat-drive-url-input")?.focus(),0)});const it=document.getElementById("btn-mat-switch-source");it&&(it.onclick=()=>{Fe(),C()});const un=document.getElementById("btn-mat-cancel-wizard");un&&(un.onclick=()=>{Fe(),C()}),H&&(H.onchange=()=>{const o=H.files?.[0]||null;o&&at(o)}),document.querySelectorAll("[data-mat-dropzone]").forEach(o=>{o.addEventListener("dragenter",p=>{p.preventDefault(),o.classList.add("is-dragover")}),o.addEventListener("dragover",p=>{p.preventDefault(),o.classList.add("is-dragover")}),o.addEventListener("dragleave",p=>{o.contains(p.relatedTarget)||o.classList.remove("is-dragover")}),o.addEventListener("drop",p=>{p.preventDefault(),o.classList.remove("is-dragover");const v=p.dataTransfer?.files?.[0]||null;v&&at(v)})});const Wn=()=>{const o=Lt(e.materialWebUrl);if(!o.valid){z&&(z.textContent=o.error,z.classList.remove("hidden")),_(o.error,"warning"),R?.focus();return}e.materialWebUrl=o.url,e.materialWebConfirmed=!0,e.materialStepError="",String(e.materialTitle||"").trim()||(e.materialTitle=o.host),C(),setTimeout(()=>{const p=document.getElementById("mat-title-input");p&&p.focus()},0)};R&&(R.oninput=o=>{e.materialWebUrl=o.target.value,e.materialWebConfirmed=!1,e.materialStepError="";const p=o.target.value.trim(),v=Lt(p);if(z){const S=!!p&&!v.valid;z.textContent=S?v.error:"",z.classList.toggle("hidden",!S)}le()},R.onkeydown=o=>{o.key==="Enter"&&(o.preventDefault(),Wn())});const Pt=document.getElementById("btn-mat-confirm-weblink");Pt&&(Pt.onclick=Wn);const zn=document.getElementById("btn-mat-edit-weblink");zn&&(zn.onclick=()=>{e.materialWebConfirmed=!1,C(),setTimeout(()=>document.getElementById("mat-web-url-input")?.focus(),0)});const Kn=()=>{const o=Mt(e.materialDriveUrl);if(!o.valid){Q&&(Q.textContent=o.error,Q.classList.remove("hidden")),_(o.error,"warning"),ne?.focus();return}e.materialDriveUrl=o.url,e.materialDriveConfirmed=!0,e.materialStepError="",C(),setTimeout(()=>{const p=document.getElementById("mat-title-input");p&&!p.value.trim()&&p.focus()},0)};ne&&(ne.oninput=o=>{e.materialDriveUrl=o.target.value,e.materialDriveConfirmed=!1,e.materialStepError="";const p=o.target.value.trim(),v=Mt(p);if(Q){const S=!!p&&!v.valid;Q.textContent=S?v.error:"",Q.classList.toggle("hidden",!S)}le()},ne.onkeydown=o=>{o.key==="Enter"&&(o.preventDefault(),Kn())});const mn=document.getElementById("btn-mat-confirm-drive");mn&&(mn.onclick=Kn);const Jn=document.getElementById("btn-mat-edit-drive");Jn&&(Jn.onclick=()=>{e.materialDriveConfirmed=!1,C(),setTimeout(()=>document.getElementById("mat-drive-url-input")?.focus(),0)}),F&&(F.oninput=o=>{e.materialTitle=o.target.value,e.materialStepError="",le()}),P&&(P.onchange=o=>{e.materialCategory=o.target.value||"T\xE0i li\u1EC7u"}),document.querySelectorAll("[data-mat-class-pick]").forEach(o=>{o.onclick=()=>{const p=o.getAttribute("data-mat-class-pick");if(p==="ALL")e.materialSelectedClasses=[];else{const v=Array.isArray(e.materialSelectedClasses)?[...e.materialSelectedClasses]:[],S=v.indexOf(p);S>=0?v.splice(S,1):v.push(p),e.materialSelectedClasses=v}C()}}),document.querySelectorAll("[data-mat-group-pick]").forEach(o=>{o.onclick=()=>{const p=o.getAttribute("data-mat-group-pick");if(!p)return;const{groups:v}=as(),S=v.find(J=>J.id===p);if(!S||!S.classes.length)return;const N=Array.isArray(e.materialSelectedClasses)?[...e.materialSelectedClasses]:[];if(S.classes.every(J=>N.includes(J))){const J=new Set(S.classes);e.materialSelectedClasses=N.filter(X=>!J.has(X))}else{const J=new Set(N);S.classes.forEach(X=>J.add(X)),e.materialSelectedClasses=Array.from(J)}C()}});const Ht=document.getElementById("btn-mat-toggle-notes");Ht&&(Ht.onclick=()=>{e.materialShowNotes=!e.materialShowNotes,Ht.setAttribute("aria-expanded",e.materialShowNotes?"true":"false"),Ht.textContent=e.materialShowNotes?"\u2212 \u1EA8n ghi ch\xFA b\u1ED5 sung":"+ Th\xEAm ghi ch\xFA ho\u1EB7c link (kh\xF4ng b\u1EAFt bu\u1ED9c)";const o=document.getElementById("mat-notes-collapse");o&&(o.classList.toggle("hidden",!e.materialShowNotes),e.materialShowNotes?o.classList.add("mt-2"):o.classList.remove("mt-2")),e.materialShowNotes&&document.getElementById("mat-text-input")?.focus()});const vt=document.getElementById("mat-text-input");vt&&(vt.oninput=o=>{e.materialNotes=o.target.value});const Zn=document.getElementById("teacher-upload-material-form");Zn&&(Zn.onsubmit=async o=>{if(o.preventDefault(),Ct)return;const p=String(document.getElementById("mat-title-input")?.value||e.materialTitle||"").trim(),v=document.getElementById("mat-cat-input")?.value||e.materialCategory||"T\xE0i li\u1EC7u",S=lo(),N=String(document.getElementById("mat-text-input")?.value||e.materialNotes||"").trim(),W=e.materialUploadMode;if(!p){de("Vui l\xF2ng nh\u1EADp t\xEAn t\xE0i li\u1EC7u tr\u01B0\u1EDBc khi \u0111\u0103ng."),document.getElementById("mat-title-input")?.focus();return}const J=(Y,ke)=>{_e={text:Y,pct:ke};const st=document.getElementById("mat-source-file-status"),na=document.getElementById("mat-html-progress-bar");st&&Y&&(st.textContent=Y),na&&(na.style.width=`${Math.max(0,Math.min(100,ke))}%`)};let X=!1,Z=null,ee="",ue=null;if(W==="weblink"){const Y=Lt(document.getElementById("mat-web-url-input")?.value||e.materialWebUrl);if(!Y.valid){de(Y.error),document.getElementById("mat-web-url-input")?.focus();return}ue=Y}else if(W==="drive"){const Y=Mt(document.getElementById("mat-drive-url-input")?.value||e.materialDriveUrl);if(!Y.valid){de(Y.error),document.getElementById("mat-drive-url-input")?.focus();return}ee=Y.url}else if(W==="file"){if(!me){de("Ch\u01B0a c\xF3 t\u1EC7p \u0111\u01B0\u1EE3c ch\u1ECDn. Vui l\xF2ng ch\u1ECDn t\u1EC7p t\u1EEB m\xE1y.");return}const Y=ve(me.name);if(Y===".html"||Y===".htm"||Y===".zip"){if(X=!0,ct&&await ct,!ae||ae.error){de(ae?.error||"G\xF3i \u1EE9ng d\u1EE5ng HTML kh\xF4ng h\u1EE3p l\u1EC7.");return}const st=document.getElementById("mat-html-entry-select")?.value||ae.entryFile||"index.html";Z={...ae,entryFile:st}}else if(me.size>Ti){de("T\u1EC7p v\u01B0\u1EE3t qu\xE1 gi\u1EDBi h\u1EA1n 15 MB. Vui l\xF2ng d\xF9ng Link Google Drive.");return}}else{de("Vui l\xF2ng ch\u1ECDn c\xE1ch \u0111\u0103ng t\xE0i li\u1EC7u.");return}if(Ct=!0,le(),te){const Y=te.querySelector("span");Y&&(Y.textContent="\u0110ang \u0111\u0103ng t\xE0i li\u1EC7u...")}de("");try{if(X&&Z){const we=`app-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`,aa=Z.entryFile||"index.html",yn=aa.split("/").filter(Boolean).map(xt=>encodeURIComponent(xt)).join("/")||"index.html",Cr=Z.files.length;J(`\u0110ang t\u1EA3i \u1EE9ng d\u1EE5ng l\xEAn (0/${Cr} file)...`,12);try{await _a(we,Z.files,(xt,wc,Ir,Za)=>{const Sc=Za>0?Math.max(15,Math.round(Ir/Za*100)):100;J(`\u0110ang t\u1EA3i g\xF3i HTML (${Ir}/${Za} file \xB7 \u0111\u1EE3t ${xt}/${wc})...`,Sc)})}catch(xt){throw Ut({appKey:we}).catch(()=>{}),xt}J("\u0110ang l\u01B0u v\xE0o h\u1EC7 th\u1ED1ng...",100),e.data.materials=Array.isArray(e.data.materials)?e.data.materials:[];const Er=`mat-${Date.now()}`;if(e.data.materials.unshift({id:Er,title:p,category:v||"\u1EE8ng d\u1EE5ng HTML",targetClass:S,sourceType:W==="html"?"html":"file",fileType:Z.kind==="zip"?"HTML_ZIP":"HTML",fileSize:Be(Z.totalBytes),uploadedAt:new Date().toISOString().slice(0,10),downloads:0,fileUrl:`/html-apps/${we}/${yn}`,appKey:we,entryFile:aa,bundleFileCount:Cr,isHtmlApp:!0,previewText:N}),!await Ee(!0))throw e.data.materials=e.data.materials.filter(xt=>xt.id!==Er),Ut({appKey:we}).catch(()=>{}),new Error("Kh\xF4ng th\u1EC3 l\u01B0u d\u1EEF li\u1EC7u t\xE0i li\u1EC7u l\xEAn m\xE1y ch\u1EE7. Vui l\xF2ng th\u1EED l\u1EA1i.");Fe(),C(),_("\u0110\xE3 \u0111\u0103ng th\xE0nh c\xF4ng!","success");return}if(W==="weblink"&&ue){e.data.materials=Array.isArray(e.data.materials)?e.data.materials:[];const we=`mat-${Date.now()}`;if(e.data.materials.unshift({id:we,title:p,category:v||"Link web",targetClass:S,sourceType:"weblink",fileType:"WEB",fileSize:ue.host,uploadedAt:new Date().toISOString().slice(0,10),downloads:0,fileUrl:ue.url,previewText:N}),!await Ee(!0))throw e.data.materials=e.data.materials.filter(yn=>yn.id!==we),new Error("Kh\xF4ng th\u1EC3 l\u01B0u d\u1EEF li\u1EC7u link web l\xEAn m\xE1y ch\u1EE7. Vui l\xF2ng th\u1EED l\u1EA1i.");Fe(),C(),_("\u0110\xE3 \u0111\u0103ng link web th\xE0nh c\xF4ng!","success");return}if(W==="drive"){e.data.materials=Array.isArray(e.data.materials)?e.data.materials:[];const we=`mat-${Date.now()}`;if(e.data.materials.unshift({id:we,title:p,category:v||"T\xE0i li\u1EC7u",targetClass:S,sourceType:"drive",fileType:"DRIVE",fileSize:"Google Drive",uploadedAt:new Date().toISOString().slice(0,10),downloads:0,fileUrl:ee,previewText:N}),!await Ee(!0))throw e.data.materials=e.data.materials.filter(yn=>yn.id!==we),new Error("Kh\xF4ng th\u1EC3 l\u01B0u d\u1EEF li\u1EC7u t\xE0i li\u1EC7u l\xEAn m\xE1y ch\u1EE7. Vui l\xF2ng th\u1EED l\u1EA1i.");Fe(),C(),_("\u0110\xE3 \u0111\u0103ng th\xE0nh c\xF4ng!","success");return}const Y=me,ke=(Y.name.split(".").pop()||"FILE").toUpperCase(),st=Be(Y.size);J(`${st} \xB7 \u0110ang t\u1EA3i t\u1EC7p l\xEAn m\xE1y ch\u1EE7...`,55);const na=await Dn(Y);J(`${st} \xB7 \u0110\xE3 t\u1EA3i xong \u2713`,100),e.data.materials=Array.isArray(e.data.materials)?e.data.materials:[];const $r=`mat-${Date.now()}`;if(e.data.materials.unshift({id:$r,title:p,category:v||Mi("file",Y.name),targetClass:S,sourceType:"file",fileType:ke,fileSize:st,uploadedAt:new Date().toISOString().slice(0,10),downloads:0,fileUrl:na.url,previewText:N}),!await Ee(!0))throw e.data.materials=e.data.materials.filter(we=>we.id!==$r),new Error("Kh\xF4ng th\u1EC3 l\u01B0u d\u1EEF li\u1EC7u t\xE0i li\u1EC7u l\xEAn m\xE1y ch\u1EE7. Vui l\xF2ng th\u1EED l\u1EA1i.");Fe(),C(),_("\u0110\xE3 \u0111\u0103ng th\xE0nh c\xF4ng!","success")}catch(Y){_e=null,de(`Kh\xF4ng th\u1EC3 \u0111\u0103ng t\xE0i li\u1EC7u: ${Y?.message||"L\u1ED7i k\u1EBFt n\u1ED1i m\xE1y ch\u1EE7."}`)}finally{Ct=!1,le();const Y=document.getElementById("mat-submit-btn");if(Y){const ke=Y.querySelector("span");ke&&(ke.textContent="\u0110\u0103ng t\xE0i li\u1EC7u cho h\u1ECDc sinh"),Y.disabled=!Na()}}});const Me=(o=document)=>{o.querySelectorAll("[data-view-material]").forEach(p=>{p.onclick=()=>Ra(p.getAttribute("data-view-material"))}),o.querySelectorAll("[data-del-material]").forEach(p=>{p.onclick=()=>{const v=p.getAttribute("data-del-material"),S=(e.data.materials||[]).find(W=>W.id===v),N=S?.title||v;Te({title:"X\xE1c nh\u1EADn x\xF3a t\xE0i li\u1EC7u",message:`B\u1EA1n c\xF3 ch\u1EAFc ch\u1EAFn mu\u1ED1n x\xF3a t\xE0i li\u1EC7u "${N}" kh\xF4ng? H\u1ECDc sinh s\u1EBD kh\xF4ng c\xF2n xem \u0111\u01B0\u1EE3c t\xE0i li\u1EC7u n\xE0y.`,confirmLabel:"X\xF3a t\xE0i li\u1EC7u",cancelLabel:"H\u1EE7y",danger:!0,onConfirm:async()=>{if(S&&At(S))try{await Ut(S)}catch(W){_(W.message||"Kh\xF4ng th\u1EC3 x\xF3a g\xF3i \u1EE9ng d\u1EE5ng tr\xEAn m\xE1y ch\u1EE7.","error");return}No(v),e.data.materials=(e.data.materials||[]).filter(W=>W.id!==v),await Ee(),C(),_(`\u0110\xE3 x\xF3a t\xE0i li\u1EC7u "${N}".`,"info")}})}})},pn=document.getElementById("teacher-materials-list");pn&&Me(pn);const hn=document.getElementById("teacher-mat-search-input");hn&&(hn.oninput=o=>{e.teacherMaterialSearch=o.target.value;const p=document.getElementById("teacher-materials-list");p&&(p.innerHTML=fs(e.data.materials||[],e.teacherMaterialSearch),Me(p))}),e.screen==="teacher"&&e.teacherTab==="exams"&&I.MS_MAI_EXAM_STUDIO&&typeof I.MS_MAI_EXAM_STUDIO.bind=="function"&&I.MS_MAI_EXAM_STUDIO.bind(xs());const fn=document.getElementById("tab-course-list");fn&&(fn.onclick=()=>{e.courseSubTab="list",e.courseFormError="",K(),C()});const Ps=document.getElementById("tab-course-create");Ps&&(Ps.onclick=()=>{e.courseSubTab!=="editor"&&On()});const Hs=document.getElementById("btn-header-create-course");Hs&&(Hs.onclick=()=>On());const Fs=document.getElementById("btn-empty-create-course");Fs&&(Fs.onclick=()=>On()),document.querySelectorAll("[data-edit-course]").forEach(o=>{o.onclick=()=>Qt(o.getAttribute("data-edit-course"))}),document.querySelectorAll("[data-delete-course]").forEach(o=>{o.onclick=p=>{p&&p.stopPropagation&&p.stopPropagation();const v=o.getAttribute("data-delete-course"),S=e.data?.courses||[],N=S.find(X=>X.id===v);if(!N)return;const J=ge(N).units.reduce((X,Z)=>X+(Z.items||[]).length,0);Te({title:"X\xF3a kh\xF3a h\u1ECDc",message:`B\u1EA1n c\xF3 ch\u1EAFc mu\u1ED1n x\xF3a kh\xF3a h\u1ECDc "${N.title}" (${J} b\xE0i h\u1ECDc)? Thao t\xE1c n\xE0y kh\xF4ng th\u1EC3 ho\xE0n t\xE1c.`,confirmLabel:"X\xF3a kh\xF3a h\u1ECDc",cancelLabel:"H\u1EE7y",danger:!0,onConfirm:async()=>{const X=S.slice();if(e.data.courses=S.filter(ee=>ee.id!==v),!await Ee(!0)){e.data.courses=X,C(),_("Kh\xF4ng th\u1EC3 x\xF3a kh\xF3a h\u1ECDc. Vui l\xF2ng th\u1EED l\u1EA1i.","error");return}e.courseEditingId===v&&(Hn(),e.courseSubTab="list"),K(),C(),_(`\u0110\xE3 x\xF3a kh\xF3a h\u1ECDc "${N.title}".`,"success")}})}});const Os=document.getElementById("btn-course-back-list");Os&&(Os.onclick=()=>{Hn(),e.courseSubTab="list",K(),C()});const qs=()=>{const o=e.courseStudioDraft,p=e.courseStudioSelectedUnitIdx,v=e.courseStudioSelectedItemIdx;e.courseStudioView==="item_editor"&&o?.units?.[p]?.items&&(e.courseStudioIsNewItem?(o.units[p].items.splice(v,1),e.courseStudioIsNewItem=!1):e.courseStudioItemSnapshot&&o.units[p].items[v]&&(o.units[p].items[v]=Bt(e.courseStudioItemSnapshot,v)))};document.querySelectorAll("[data-cadmin-nav]").forEach(o=>{o.onclick=()=>{const p=o.getAttribute("data-cadmin-nav")||"hub";e.courseStudioView==="item_editor"?qs():oe(),e.courseStudioRenamingTopic=!1,e.courseFormError="",e.courseStudioView=p,K(),C(),De()}});const Rs=document.getElementById("btn-cadmin-preview-student");Rs&&(Rs.onclick=()=>{oe(),e.courseStudioReturnView=e.courseStudioView==="students"?"students":e.courseStudioView==="publish"?"publish":"hub",e.courseStudioView="preview",e.courseJourneyTab="journey",e.courseJourneySelectedDay=null,K(),C(),De()});const Vs=document.getElementById("btn-cadmin-exit-preview");Vs&&(Vs.onclick=()=>{e.courseStudioView=e.courseStudioReturnView||"hub",e.courseJourneyCourseId=null,e.courseJourneyPreviewMode=!1,K(),C()});const Gs=document.getElementById("btn-cadmin-toggle-publish");Gs&&(Gs.onclick=async()=>{e.courseStudioDraft&&(e.courseStudioDraft.status==="published"?await ye({unpublish:!0}):await ye({publish:!0}))});const Ws=document.getElementById("btn-cadmin-add-topic");Ws&&(Ws.onclick=async()=>{if(!e.courseStudioDraft)return;const o=e.courseStudioDraft.units||[];o.push({id:Ia("unit"),title:`UNIT ${o.length+1}`,visible:!1,items:[]}),e.courseStudioDraft.units=o,C(),await ye({publish:!1,silent:!0}),_(`\u0110\xE3 th\xEAm ch\u1EE7 \u0111\u1EC1 UNIT ${o.length}.`,"success")}),document.querySelectorAll("[data-topic-visible-toggle]").forEach(o=>{o.onclick=async p=>{p&&p.stopPropagation&&p.stopPropagation();const v=parseInt(o.getAttribute("data-topic-visible-toggle"),10),S=e.courseStudioDraft?.units?.[v];S&&(S.visible=S.visible===!1,C(),await ye({publish:!1,silent:!0}),_(S.visible?`\u0110\xE3 b\u1EADt hi\u1EC3n th\u1ECB "${S.title}" v\u1EDBi h\u1ECDc sinh.`:`\u0110\xE3 \u1EA9n "${S.title}" kh\u1ECFi h\u1ECDc sinh.`,"info"))}}),document.querySelectorAll("[data-open-topic]").forEach(o=>{o.onclick=p=>{if(p.target&&p.target.closest&&p.target.closest(".cadmin-drag-handle, .cadmin-move-group, .cadmin-move-btn, [data-topic-visible-toggle]"))return;const v=parseInt(o.getAttribute("data-open-topic"),10);Number.isNaN(v)||(e.courseStudioTopicIdx=v,e.courseStudioItemTypeFilter="all",e.courseStudioRenamingTopic=!1,e.courseStudioView="topic_detail",K(),C())}}),document.querySelectorAll(".cadmin-move-group").forEach(o=>{o.onclick=p=>{p&&p.stopPropagation&&p.stopPropagation()}}),document.querySelectorAll("[data-move-topic-up]").forEach(o=>{o.onclick=p=>{p&&p.stopPropagation&&p.stopPropagation();const v=parseInt(o.getAttribute("data-move-topic-up"),10);Number.isNaN(v)||v<=0||en(v,v-1)}}),document.querySelectorAll("[data-move-topic-down]").forEach(o=>{o.onclick=p=>{p&&p.stopPropagation&&p.stopPropagation();const v=parseInt(o.getAttribute("data-move-topic-down"),10),S=e.courseStudioDraft?.units?.length||0;Number.isNaN(v)||v>=S-1||en(v,v+1)}}),document.querySelectorAll('.cadmin-topic-card[draggable="true"]').forEach(o=>{o.ondragstart=p=>{const v=parseInt(o.getAttribute("data-topic-idx"),10);Number.isNaN(v)||(Pe=v,je=null,o.classList.add("is-dragging"),p.dataTransfer&&(p.dataTransfer.effectAllowed="move",p.dataTransfer.setData("text/plain",`topic:${v}`)))},o.ondragover=p=>{Pe!==null&&(p.preventDefault(),o.classList.add("is-drag-over"))},o.ondragleave=()=>{o.classList.remove("is-drag-over")},o.ondrop=p=>{if(Pe===null)return;p.preventDefault(),o.classList.remove("is-drag-over");const v=parseInt(o.getAttribute("data-topic-idx"),10),S=Pe;Pe=null,!Number.isNaN(S)&&!Number.isNaN(v)&&S!==v&&en(S,v)},o.ondragend=()=>{Pe=null,document.querySelectorAll(".cadmin-topic-card").forEach(p=>{p.classList.remove("is-dragging","is-drag-over")})}}),document.querySelectorAll("[data-topic-drag-handle]").forEach(o=>{o.onclick=p=>{p&&p.stopPropagation&&p.stopPropagation()},o.onkeydown=p=>{const v=parseInt(o.getAttribute("data-topic-drag-handle"),10),S=e.courseStudioDraft?.units?.length||0;Number.isNaN(v)||(p.key==="ArrowUp"&&v>0?(p.preventDefault(),en(v,v-1),document.querySelector(`[data-topic-drag-handle="${v-1}"]`)?.focus()):p.key==="ArrowDown"&&v<S-1&&(p.preventDefault(),en(v,v+1),document.querySelector(`[data-topic-drag-handle="${v+1}"]`)?.focus()))}});const zs=document.getElementById("btn-cadmin-rename-topic");zs&&(zs.onclick=()=>{if(e.courseStudioRenamingTopic=!e.courseStudioRenamingTopic,C(),e.courseStudioRenamingTopic){const o=document.getElementById("cadmin-rename-topic-input");o&&(o.focus(),o.select())}});const Ks=async()=>{const o=document.getElementById("cadmin-rename-topic-input"),p=e.courseStudioTopicIdx,v=e.courseStudioDraft?.units?.[p];if(!v||!o)return;const S=o.value.trim();if(!S){_("T\xEAn ch\u1EE7 \u0111\u1EC1 kh\xF4ng \u0111\u01B0\u1EE3c \u0111\u1EC3 tr\u1ED1ng.","warning"),o.focus();return}v.title=S,e.courseStudioRenamingTopic=!1,C(),await ye({publish:!1,silent:!0}),_(`\u0110\xE3 \u0111\u1ED5i t\xEAn ch\u1EE7 \u0111\u1EC1 th\xE0nh "${S}".`,"success")},Js=document.getElementById("btn-cadmin-rename-topic-save");Js&&(Js.onclick=Ks);const Zs=document.getElementById("btn-cadmin-rename-topic-cancel");Zs&&(Zs.onclick=()=>{e.courseStudioRenamingTopic=!1,C()});const Xs=document.getElementById("cadmin-rename-topic-input");Xs&&(Xs.onkeydown=o=>{o.key==="Enter"?(o.preventDefault(),Ks()):o.key==="Escape"&&(o.preventDefault(),e.courseStudioRenamingTopic=!1,C())}),document.querySelectorAll("[data-cadmin-item-filter]").forEach(o=>{o.onclick=()=>{e.courseStudioItemTypeFilter=o.getAttribute("data-cadmin-item-filter")||"all",C()}});const Qs=()=>{const o=e.courseStudioDraft,p=e.courseStudioTopicIdx,v=o?.units?.[p];if(!v)return;const S=e.courseStudioItemTypeFilter,N=["lecture","document","exam","link"].includes(S)?S:"lecture",W=o.gradingPolicy?.defaultMaxAttempts??2,J={lecture:`B\xE0i gi\u1EA3ng ${v.items.length+1}`,document:`T\xE0i li\u1EC7u ${v.items.length+1}`,exam:`\u0110\u1EC1 thi ${v.items.length+1}`,link:`Li\xEAn k\u1EBFt ${v.items.length+1}`},X=Bt({id:Ia("item"),type:N,title:J[N]||`M\u1EE5c ${v.items.length+1}`,duration:N==="exam"?"40 ph\xFAt":"15 ph\xFAt",questionCount:N==="exam"?40:0,maxAttempts:N==="exam"?W:0,required:!0,visible:!0},v.items.length);v.items.push(X),Oi(p,v.items.length-1,{isNew:!0});const Z=document.getElementById("cadmin-item-title");Z&&(Z.focus(),Z.select())},Ys=document.getElementById("btn-cadmin-add-item");Ys&&(Ys.onclick=Qs);const er=document.getElementById("btn-cadmin-empty-add-item");er&&(er.onclick=Qs),document.querySelectorAll("[data-edit-topic-item]").forEach(o=>{o.onclick=p=>{p&&p.stopPropagation&&p.stopPropagation();const v=parseInt(o.getAttribute("data-edit-topic-item"),10);Number.isNaN(v)||Oi(e.courseStudioTopicIdx,v,{isNew:!1})}}),document.querySelectorAll("[data-delete-topic-item]").forEach(o=>{o.onclick=p=>{p&&p.stopPropagation&&p.stopPropagation();const v=e.courseStudioTopicIdx,S=parseInt(o.getAttribute("data-delete-topic-item"),10),N=e.courseStudioDraft?.units?.[v],W=N?.items?.[S];!N||!W||Te({title:"X\xF3a m\u1EE5c h\u1ECDc",message:`B\u1EA1n c\xF3 ch\u1EAFc mu\u1ED1n x\xF3a "${W.title}" kh\u1ECFi ${N.title}?`,confirmLabel:"X\xF3a m\u1EE5c",cancelLabel:"H\u1EE7y",danger:!0,onConfirm:async()=>{N.items.splice(S,1),C(),await ye({publish:!1,silent:!0}),_(`\u0110\xE3 x\xF3a "${W.title}".`,"success")}})}}),document.querySelectorAll('.cadmin-item-card[draggable="true"]').forEach(o=>{o.ondragstart=p=>{const v=parseInt(o.getAttribute("data-item-orig-idx"),10);Number.isNaN(v)||(je={uIdx:e.courseStudioTopicIdx,iIdx:v},Pe=null,o.classList.add("is-dragging"),p.dataTransfer&&(p.dataTransfer.effectAllowed="move",p.dataTransfer.setData("text/plain",`item:${v}`)))},o.ondragover=p=>{je&&(p.preventDefault(),o.classList.add("is-drag-over"))},o.ondragleave=()=>{o.classList.remove("is-drag-over")},o.ondrop=p=>{if(!je)return;p.preventDefault(),o.classList.remove("is-drag-over");const v=parseInt(o.getAttribute("data-item-orig-idx"),10),S=je;je=null,S&&!Number.isNaN(v)&&S.iIdx!==v&&Yt(S.uIdx,S.iIdx,e.courseStudioTopicIdx,v)},o.ondragend=()=>{je=null,document.querySelectorAll(".cadmin-item-card").forEach(p=>{p.classList.remove("is-dragging","is-drag-over")})}});const tr=o=>{const p=String(o||"").split(":");return{uIdx:parseInt(p[0],10),fromI:parseInt(p[1],10),toI:parseInt(p[2],10)}};document.querySelectorAll("[data-move-item-up]").forEach(o=>{o.onclick=p=>{p&&p.stopPropagation&&p.stopPropagation();const{uIdx:v,fromI:S,toI:N}=tr(o.getAttribute("data-move-item-up"));Number.isNaN(v)||Number.isNaN(S)||Number.isNaN(N)||N<0||Yt(v,S,v,N)}}),document.querySelectorAll("[data-move-item-down]").forEach(o=>{o.onclick=p=>{p&&p.stopPropagation&&p.stopPropagation();const{uIdx:v,fromI:S,toI:N}=tr(o.getAttribute("data-move-item-down"));Number.isNaN(v)||Number.isNaN(S)||Number.isNaN(N)||N<0||Yt(v,S,v,N)}}),document.querySelectorAll("[data-item-drag-handle]").forEach(o=>{o.onclick=p=>{p&&p.stopPropagation&&p.stopPropagation()},o.onkeydown=p=>{const v=String(o.getAttribute("data-item-drag-handle")||"").split(":"),S=parseInt(v[0],10),N=parseInt(v[1],10),W=e.courseStudioDraft?.units?.[S]?.items||[];if(Number.isNaN(S)||Number.isNaN(N)||!W.length)return;const J=["all","lecture","document","exam","link"].includes(e.courseStudioItemTypeFilter)?e.courseStudioItemTypeFilter:"all",X=W.map((ee,ue)=>({it:ee,idx:ue})).filter(({it:ee})=>J==="all"||ee.type===J).map(({idx:ee})=>ee),Z=X.indexOf(N);if(!(Z<0)){if(p.key==="ArrowUp"&&Z>0){p.preventDefault();const ee=X[Z-1];Yt(S,N,S,ee),document.querySelector(`[data-item-drag-handle="${S}:${ee}"]`)?.focus()}else if(p.key==="ArrowDown"&&Z<X.length-1){p.preventDefault();const ee=X[Z+1];Yt(S,N,S,ee),document.querySelector(`[data-item-drag-handle="${S}:${ee}"]`)?.focus()}}}}),document.querySelectorAll("[data-cadmin-step]").forEach(o=>{o.onclick=()=>{oe();const p=parseInt(o.getAttribute("data-cadmin-step"),10);Number.isNaN(p)||(e.courseStudioEditorStep=e.courseStudioEditorStep===p?0:p,C())}}),document.querySelectorAll("[data-cadmin-item-type]").forEach(o=>{o.onclick=()=>{if(!e.courseStudioItemDraft)return;oe();const p=o.getAttribute("data-cadmin-item-type")||"lecture",v=e.courseStudioItemDraft.type;e.courseStudioItemDraft.type=p,p==="exam"?(e.courseStudioItemDraft.maxAttempts||(e.courseStudioItemDraft.maxAttempts=e.courseStudioDraft?.gradingPolicy?.defaultMaxAttempts??2),v!=="exam"&&e.courseStudioItemDraft.duration==="15 ph\xFAt"&&(e.courseStudioItemDraft.duration="40 ph\xFAt")):v==="exam"&&e.courseStudioItemDraft.duration==="40 ph\xFAt"&&(e.courseStudioItemDraft.duration="15 ph\xFAt"),C()}});const yt=(o,p,v=!1)=>{const S=document.getElementById(o);S&&(S.oninput=()=>{if(e.courseStudioItemDraft){if(v){const N=parseInt(S.value,10);e.courseStudioItemDraft[p]=Number.isFinite(N)&&N>=0?N:0}else e.courseStudioItemDraft[p]=S.value,p==="rawContent"&&(e.courseStudioItemDraft.content=Jt(S.value));Ba()}})};yt("cadmin-item-title","title"),yt("cadmin-item-questions","questionCount",!0),yt("cadmin-item-duration","duration"),yt("cadmin-item-due","dueDate"),yt("cadmin-item-attempts","maxAttempts",!0),yt("cadmin-item-url","url"),yt("cadmin-item-content","rawContent");const za=document.getElementById("cadmin-item-exam-select");za&&(za.onchange=()=>{if(!e.courseStudioItemDraft)return;oe();const o=za.value;e.courseStudioItemDraft.examId=o;const p=(e.data?.exams||[]).find(v=>v.id===o);p&&(e.courseStudioItemDraft.questionCount=(p.questions||[]).length,e.courseStudioItemDraft.duration=`${p.durationMinutes||40} ph\xFAt`,(!e.courseStudioItemDraft.title.trim()||/^(Đề thi|Bài giảng|Tài liệu|Liên kết) \d+$/i.test(e.courseStudioItemDraft.title.trim()))&&(e.courseStudioItemDraft.title=p.title)),C()});const nr=document.getElementById("btn-cadmin-item-upload"),gn=document.getElementById("cadmin-item-file-input");nr&&gn&&(nr.onclick=()=>gn.click(),gn.onchange=async()=>{const o=gn.files?.[0];if(!o||!e.courseStudioItemDraft)return;const p=ve(o.name),v=p===".html"||p===".htm"||p===".zip",S=15*1024*1024;if(!v&&o.size>S){_(`File "${o.name}" v\u01B0\u1EE3t qu\xE1 gi\u1EDBi h\u1EA1n 15 MB.`,"warning"),gn.value="";return}oe(),Et=!0,C();try{if(v){const N=await Mo(o);e.courseStudioItemDraft.attachment={type:"html-app",name:o.name,url:N.url,appKey:N.appKey,entryFile:N.entryFile,bundleFileCount:N.bundleFileCount,isHtmlApp:!0,fileType:p===".zip"?"HTML_ZIP":"HTML",fileSize:Be(N.totalBytes||o.size)},e.courseStudioItemDraft.url=N.url,_(`\u0110\xE3 t\u1EA3i l\xEAn \u1EE9ng d\u1EE5ng HTML "${o.name}".`,"success")}else{const N=await Dn(o);e.courseStudioItemDraft.attachment={type:"file",name:N.filename||o.name,url:N.url,fileType:p.replace(".","").toUpperCase()||"FILE",fileSize:Be(o.size)},e.courseStudioItemDraft.url=N.url,_(`\u0110\xE3 t\u1EA3i l\xEAn t\u1EC7p "${o.name}".`,"success")}}catch(N){_(N?.message||"Kh\xF4ng th\u1EC3 t\u1EA3i t\u1EC7p l\xEAn.","error")}finally{Et=!1,C()}});const ar=document.getElementById("btn-cadmin-item-remove-att");ar&&(ar.onclick=()=>{if(!e.courseStudioItemDraft)return;oe();const o=e.courseStudioItemDraft.attachment?.url||"";e.courseStudioItemDraft.attachment=null,e.courseStudioItemDraft.url===o&&(e.courseStudioItemDraft.url=""),C()});const Xn=document.getElementById("cadmin-item-visible");Xn&&(Xn.onclick=()=>{if(!e.courseStudioItemDraft)return;const o=e.courseStudioItemDraft.visible===!1;e.courseStudioItemDraft.visible=o,Xn.setAttribute("aria-checked",String(o)),Xn.classList.toggle("is-on",o),Ba()});const Qn=document.getElementById("cadmin-item-required");Qn&&(Qn.onclick=()=>{if(!e.courseStudioItemDraft)return;const o=e.courseStudioItemDraft.required===!1;e.courseStudioItemDraft.required=o,Qn.setAttribute("aria-checked",String(o)),Qn.classList.toggle("is-on",o),Ba()});const ir=()=>{qs(),e.courseStudioView="topic_detail",K(),C()},sr=document.getElementById("btn-cadmin-item-cancel");sr&&(sr.onclick=ir);const rr=document.getElementById("btn-cadmin-editor-back");rr&&(rr.onclick=ir);const or=document.getElementById("btn-cadmin-item-save");or&&(or.onclick=async()=>{if(oe(),e.courseStudioItemDraft&&!String(e.courseStudioItemDraft.title||"").trim()){_("Vui l\xF2ng nh\u1EADp T\xEAn m\u1EE5c tr\u01B0\u1EDBc khi l\u01B0u.","warning"),e.courseStudioEditorStep=1,C(),document.getElementById("cadmin-item-title")?.focus();return}e.courseStudioIsNewItem=!1,ji(),await ye({publish:!1,nextView:"topic_detail"})});const Ka=document.getElementById("cadmin-progress-class-select");Ka&&(Ka.onchange=()=>{e.courseStudioProgressClassFilter=Ka.value||"ALL",C()});const cr=document.getElementById("btn-cadmin-filter-remind");cr&&(cr.onclick=()=>{e.courseStudioProgressNeedsRemindOnly=!e.courseStudioProgressNeedsRemindOnly,C()});const lr=document.getElementById("btn-cadmin-export-progress");lr&&(lr.onclick=()=>{if(!e.courseStudioDraft)return;const o=Fn(e.courseStudioDraft);bo(e.courseStudioDraft,o.visibleRows)});const dr=document.getElementById("btn-cadmin-bulk-remind");dr&&(dr.onclick=()=>{if(!e.courseStudioDraft)return;const o=Fn(e.courseStudioDraft);Fi(e.courseStudioDraft,o.needsRemindRows)}),document.querySelectorAll("[data-remind-student]").forEach(o=>{o.onclick=()=>{if(!e.courseStudioDraft)return;const p=String(o.getAttribute("data-remind-student")||"").trim().toUpperCase(),S=Fn(e.courseStudioDraft).allRows.find(N=>N.codeUpper===p);S&&Fi(e.courseStudioDraft,[S])}});const Ft=(o,p)=>{const v=document.getElementById(o);v&&(v.oninput=()=>{e.courseStudioDraft&&(e.courseStudioDraft[p]=v.value)})};Ft("cadmin-info-title","title"),Ft("cadmin-info-desc","subtitle"),Ft("cadmin-info-instructor","instructorName"),Ft("cadmin-week-label","weekLabel"),Ft("cadmin-weekly-schedule","weeklySchedule"),Ft("cadmin-meet-url","meetUrl"),document.querySelectorAll("[data-cadmin-class-chip]").forEach(o=>{o.onclick=()=>{if(!e.courseStudioDraft)return;oe();const p=o.getAttribute("data-cadmin-class-chip");if(p==="ALL")e.courseStudioDraft.targetClass="T\u1EA5t c\u1EA3 l\u1EDBp";else{const v=Ye(e.courseStudioDraft.targetClass),S=v.findIndex(N=>N.toUpperCase()===p.toUpperCase());S>=0?v.splice(S,1):v.push(p),e.courseStudioDraft.targetClass=v.length>0?v.join(", "):"T\u1EA5t c\u1EA3 l\u1EDBp"}C()}});const ur=document.getElementById("btn-cadmin-add-custom-class"),Yn=document.getElementById("cadmin-custom-class-input"),mr=()=>{if(!e.courseStudioDraft||!Yn)return;const o=Yn.value.trim().toUpperCase().replace(/^LỚP\s+/i,"");if(!o)return;oe();const p=Ye(e.courseStudioDraft.targetClass);p.some(v=>v.toUpperCase()===o)||p.push(o),e.courseStudioDraft.targetClass=p.join(", "),C()};ur&&(ur.onclick=mr),Yn&&(Yn.onkeydown=o=>{o.key==="Enter"&&(o.preventDefault(),mr())});const pr=document.getElementById("btn-cadmin-upload-cover"),bn=document.getElementById("cadmin-cover-file-input");pr&&bn&&(pr.onclick=()=>bn.click(),bn.onchange=async()=>{const o=bn.files?.[0];if(!(!o||!e.courseStudioDraft)){if(o.size>10*1024*1024){_("\u1EA2nh b\xECa v\u01B0\u1EE3t qu\xE1 gi\u1EDBi h\u1EA1n 10 MB.","warning"),bn.value="";return}oe(),Rt=!0,C();try{const p=await Dn(o);e.courseStudioDraft.coverImage=p.url,_("\u0110\xE3 t\u1EA3i \u1EA3nh b\xECa kh\xF3a h\u1ECDc!","success")}catch(p){_(p?.message||"Kh\xF4ng th\u1EC3 t\u1EA3i \u1EA3nh b\xECa l\xEAn.","error")}finally{Rt=!1,C()}}});const hr=document.getElementById("btn-cadmin-remove-cover");hr&&(hr.onclick=()=>{e.courseStudioDraft&&(oe(),e.courseStudioDraft.coverImage="",C())}),document.querySelectorAll("[data-cadmin-gradient]").forEach(o=>{o.onclick=()=>{e.courseStudioDraft&&(oe(),e.courseStudioDraft.gradient=o.getAttribute("data-cadmin-gradient")||"from-rose-600 to-red-700",C())}});const fr=document.getElementById("btn-cadmin-save-info");fr&&(fr.onclick=async()=>{await ye({publish:!1,nextView:"hub"})}),document.querySelectorAll("[data-sch-field]").forEach(o=>{const p=()=>{if(!e.courseStudioDraft)return;const v=String(o.getAttribute("data-sch-field")||"").split(":"),S=parseInt(v[0],10),N=v[1],W=e.courseStudioDraft.schedule?.[S];W&&N&&(W[N]=o.value)};o.oninput=p,o.onchange=p}),document.querySelectorAll("[data-remove-schedule]").forEach(o=>{o.onclick=()=>{if(!e.courseStudioDraft)return;const p=parseInt(o.getAttribute("data-remove-schedule"),10);Number.isNaN(p)||(oe(),e.courseStudioDraft.schedule.splice(p,1),C())}});const gr=document.getElementById("btn-cadmin-add-schedule");gr&&(gr.onclick=()=>{e.courseStudioDraft&&(oe(),e.courseStudioDraft.schedule=Array.isArray(e.courseStudioDraft.schedule)?e.courseStudioDraft.schedule:[],e.courseStudioDraft.schedule.push({id:Ia("sch"),time:"19:00",dayLabel:"H\xD4M NAY",dayNumber:"21",title:"Bu\u1ED5i h\u1ECDc m\u1EDBi",subtitle:"Google Meet \xB7 90 ph\xFAt",status:"soon"}),C())});const br=document.getElementById("btn-cadmin-save-schedule");br&&(br.onclick=async()=>{await ye({publish:!1,nextView:"hub"})});const vr=document.getElementById("btn-cadmin-save-grading");vr&&(vr.onclick=async()=>{e.courseStudioDraft&&(oe(),e.courseStudioDraft.gradingPolicy=e.courseStudioDraft.gradingPolicy||{},e.courseStudioDraft.gradingPolicy.configured=!0,await ye({publish:!1,nextView:"hub"}))}),document.querySelectorAll("[data-cadmin-pub-status]").forEach(o=>{o.onclick=()=>{e.courseStudioDraft&&(oe(),e.courseStudioDraft.status=o.getAttribute("data-cadmin-pub-status")==="published"?"published":"draft",C())}}),document.querySelectorAll("[data-cadmin-pub-mode]").forEach(o=>{o.onclick=()=>{e.courseStudioDraft&&(oe(),e.courseStudioDraft.publishSettings=e.courseStudioDraft.publishSettings||{},e.courseStudioDraft.publishSettings.mode=o.getAttribute("data-cadmin-pub-mode")==="scheduled"?"scheduled":"immediate",C())}});const ea=document.getElementById("cadmin-publish-allow-preview");ea&&(ea.onclick=()=>{if(!e.courseStudioDraft)return;oe(),e.courseStudioDraft.publishSettings=e.courseStudioDraft.publishSettings||{};const o=!e.courseStudioDraft.publishSettings.allowPreviewBeforeOpen;e.courseStudioDraft.publishSettings.allowPreviewBeforeOpen=o,ea.setAttribute("aria-checked",String(o)),ea.classList.toggle("is-on",o)});const ta=document.getElementById("cadmin-publish-show-catalog");ta&&(ta.onclick=()=>{if(!e.courseStudioDraft)return;oe(),e.courseStudioDraft.publishSettings=e.courseStudioDraft.publishSettings||{};const o=e.courseStudioDraft.publishSettings.showInCatalog===!1;e.courseStudioDraft.publishSettings.showInCatalog=o,ta.setAttribute("aria-checked",String(o)),ta.classList.toggle("is-on",o)});const yr=document.getElementById("btn-cadmin-save-publish");yr&&(yr.onclick=async()=>{await ye({publish:!1,nextView:"hub"})});const vn=()=>{if(qn()&&e.courseStudioDraft)return ge(e.courseStudioDraft);const o=(e.data?.courses||[]).find(p=>p.id===e.courseJourneyCourseId);return o?ge(o):null},xr=document.getElementById("btn-journey-back");xr&&(xr.onclick=()=>{if(qn()){e.courseStudioView=e.courseStudioReturnView||"hub",K(),C();return}e.courseJourneyCourseId=null,K(),C()});const kr=document.getElementById("btn-journey-bookmark");kr&&(kr.onclick=async()=>{if(qn()){_("\u0110ang \u1EDF ch\u1EBF \u0111\u1ED9 xem tr\u01B0\u1EDBc \u2014 kh\xF4ng thay \u0111\u1ED5i m\u1EE5c y\xEAu th\xEDch.","info");return}const o=vn();if(!o)return;const p=jn(o.id);await Pn(o.id,{bookmarked:!p.bookmarked}),_(p.bookmarked?"\u0110\xE3 b\u1ECF l\u01B0u kh\xF3a h\u1ECDc.":"\u0110\xE3 l\u01B0u kh\xF3a h\u1ECDc v\xE0o m\u1EE5c y\xEAu th\xEDch!","info")}),document.querySelectorAll("[data-journey-tab]").forEach(o=>{o.onclick=()=>{e.courseJourneyTab=o.getAttribute("data-journey-tab")||"journey",K(),C()}});const Ja=document.getElementById("btn-journey-resume");Ja&&(Ja.onclick=()=>{const o=vn();if(!o)return;const p=String(Ja.getAttribute("data-resume-item")||"").split(":"),v=parseInt(p[0],10),S=parseInt(p[1],10);!Number.isNaN(v)&&!Number.isNaN(S)&&Gi(o,v,S)}),document.querySelectorAll("[data-toggle-journey-station]").forEach(o=>{o.onclick=()=>{const p=vn();if(!p)return;const v=parseInt(o.getAttribute("data-toggle-journey-station"),10),S=p.units[v];if(!S)return;const N=e.courseJourneyExpandedUnits[p.id]||{},W=p.units.map((ee,ue)=>({u:ee,idx:ue})).filter(({u:ee})=>ee&&ee.visible!==!1),J=W.find(({u:ee})=>(ee.items||[]).some(ue=>ue.visible!==!1)),X=J?J.idx:W[0]?.idx??-1,Z=Object.prototype.hasOwnProperty.call(N,S.id)?!!N[S.id]:v===X;e.courseJourneyExpandedUnits[p.id]={...N,[S.id]:!Z},C()}}),document.querySelectorAll("[data-open-journey-item]").forEach(o=>{o.onclick=()=>{const p=vn();if(!p)return;const v=String(o.getAttribute("data-open-journey-item")||"").split(":"),S=parseInt(v[0],10),N=parseInt(v[1],10);!Number.isNaN(S)&&!Number.isNaN(N)&&Gi(p,S,N)}}),document.querySelectorAll("[data-journey-day]").forEach(o=>{o.onclick=()=>{const p=o.getAttribute("data-journey-day");e.courseJourneySelectedDay=e.courseJourneySelectedDay===p?null:p,C()}});const wr=document.getElementById("btn-journey-join-meet");wr&&(wr.onclick=()=>{const o=vn(),p=String(o?.meetUrl||"").trim();p&&/^https?:\/\//i.test(p)?I.open(p,"_blank","noopener,noreferrer"):_("C\xF4 Mai ch\u01B0a g\u1EAFn link ph\xF2ng h\u1ECDc tr\u1EF1c tuy\u1EBFn cho kh\xF3a n\xE0y.","info")});const Sr=document.getElementById("grade-exam-select");Sr&&(Sr.onchange=o=>{e.teacherGradeExamFilter=o.target.value,C()})}let Us=!1,dn=!1;function yc(){if(Us)return;Us=!0;const t=["_msttexthash","_msthash","_istranslated","data-immersive-translate-walked","data-immersive-translate-translation-element-mark","contenteditable"],n=["#goog-gt-tt",".goog-te-banner-frame",".goog-te-balloon-frame",".goog-te-menu-frame",".goog-te-spinner-pos",".VIpgJd-ZVi9od-ORHb-OEVmcd",".VIpgJd-ZVi9od-aZ2wEe-wOHMyf","immersive-translate-shadow","immersive-translate-toast",'[class*="immersive-translate-"]'].join(", "),a=l=>!l||l.nodeType!==1?!1:String(l.id||"").startsWith("credential_picker")||l.hasAttribute("data-gsi")||l.tagName==="IFRAME"&&String(l.getAttribute("src")||"").includes("accounts.google.com")?!0:!!(l.closest&&l.closest("#credential_picker_container, .g_id_signin, [data-gsi]")),i=()=>{dn=!0;try{const l=document.documentElement,m=document.body,h=document.getElementById("app");[l,m,h].forEach(f=>{f&&(f.getAttribute("translate")!=="no"&&f.setAttribute("translate","no"),f.classList.contains("notranslate")||f.classList.add("notranslate"),f.classList.remove("translated-ltr","translated-rtl"))}),document.designMode&&document.designMode.toLowerCase()!=="off"&&(document.designMode="off")}finally{dn=!1}};i();let s=null,r=0;const c=l=>{i(),!(!l||s)&&(s=setTimeout(()=>{s=null,dn=!0;try{document.querySelectorAll(n).forEach(m=>{a(m)||m.remove()}),document.querySelectorAll("["+t.join("], [")+"]").forEach(m=>{a(m)||t.forEach(h=>m.removeAttribute(h))}),C(),i()}finally{dn=!1}},60))};typeof MutationObserver<"u"&&new MutationObserver(m=>{if(dn)return;let h=!1,f=!1;for(let y=0;y<m.length;y+=1){const g=m[y],x=g.target;if(!(x&&x.nodeType===1&&a(x))){if(g.type==="attributes"){const E=g.attributeName||"";if((x===document.documentElement||x===document.body||x?.id==="app")&&(x.getAttribute("translate")!=="no"||!x.classList.contains("notranslate")||x.classList.contains("translated-ltr")||x.classList.contains("translated-rtl"))){f=!0,h=!0;break}if(t.includes(E)&&x?.hasAttribute?.(E)){h=!0;break}}else if(g.type==="childList"){for(let E=0;E<g.addedNodes.length;E+=1){const D=g.addedNodes[E];if(!D||D.nodeType!==1||a(D))continue;const U=D.tagName||"";if(U==="FONT"||U.startsWith("IMMERSIVE-TRANSLATE")||D.matches&&D.matches(n)||D.querySelector&&D.querySelector("font, ["+t.join("], [")+"]")){h=!0;break}}if(h)break}}}(h||f)&&c(h)}).observe(document.documentElement,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["class","translate","lang",...t]});const u=l=>{if(!l||l.nodeType!==1)return!1;const m=l.tagName;return m==="INPUT"||m==="TEXTAREA"||m==="SELECT"};document.addEventListener("contextmenu",l=>{u(l.target)||l.preventDefault()},!0),["copy","cut","dragstart"].forEach(l=>{document.addEventListener(l,m=>{l==="dragstart"&&m.target&&m.target.closest&&m.target.closest('.cstudio-item-row[draggable="true"], .cstudio-unit-card[draggable="true"], .cadmin-topic-card[draggable="true"], .cadmin-item-card[draggable="true"]')||u(m.target)||m.preventDefault()},!0)}),document.addEventListener("keydown",l=>{const m=String(l.key||"").toUpperCase(),h=l.ctrlKey||l.metaKey;(l.key==="F12"||h&&l.shiftKey&&["I","J","C","K"].includes(m)||h&&l.altKey&&["I","J","C","U"].includes(m)||h&&["U","S"].includes(m))&&(l.preventDefault(),l.stopPropagation())},!0)}async function xc(){if(yc(),Ie()){In=!0,kt={...Ue},Le={activeFallback:"cobalt",byUser:{},userChosen:!1};try{sessionStorage.setItem("ms_mai_cookie_consent","declined")}catch{}ti()}ca(),lt(Gt());const t=String(I.location.hash||""),n=String(I.location.search||""),a=String(new URLSearchParams(n).get("exam")||"").trim();if(a&&(e.pendingExamDeepLink=a),t.includes("access_token=")){const r=new URLSearchParams(t.replace(/^#/,"")).get("access_token");if(r){try{I.history.replaceState(null,"",I.location.pathname||"/lop-hoc/")}catch{}e.screen="login",C(),await ki({provider:"google",accessToken:r});return}}if(n.includes("error=")||t.includes("error=")){try{I.history.replaceState(null,"",I.location.pathname||"/lop-hoc/")}catch{}e.screen="login",e.loginError="\u0110\u0103ng nh\u1EADp Google \u0111\xE3 b\u1ECB h\u1EE7y ho\u1EB7c ch\u01B0a \u0111\u01B0\u1EE3c c\u1EA5p quy\u1EC1n.",C();return}let i=null;try{const s=sessionStorage.getItem(xn);s&&(i=JSON.parse(s))}catch{i=null}if(i&&i.sessionToken&&i.currentUser&&(e.sessionToken=i.sessionToken,e.currentUser=i.currentUser,e.studentTab=i.studentTab||"home",e.teacherTab=i.teacherTab||"students",e.previewingAsStudent=!1,e.previewStudentCode="",e.courseJourneyPreviewMode=!1,await Kt())){if(Wt(),e.pendingExamDeepLink&&wi())return;if(i.screen==="exam"&&i.activeExam&&i.activeExam.examId&&(e.data?.exams||[]).some(r=>r.id===i.activeExam.examId)){const r=(e.data?.exams||[]).find(u=>u.id===i.activeExam.examId),c=!!i.activeExam.unlimitedTime;e.activeExam={examId:i.activeExam.examId,answers:i.activeExam.answers||{},flagged:i.activeExam.flagged||{},currentQ:i.activeExam.currentQ||0,remainingSec:c?null:Number.isFinite(i.activeExam.remainingSec)?i.activeExam.remainingSec:900,unlimitedTime:c,questionOrder:Array.isArray(i.activeExam.questionOrder)?i.activeExam.questionOrder:null,optionOrders:i.activeExam.optionOrders&&typeof i.activeExam.optionOrders=="object"?i.activeExam.optionOrders:null,examPassword:i.activeExam.examPassword||"",proctorWarnings:Number(i.activeExam.proctorWarnings||0),startedAtMs:Number(i.activeExam.startedAtMs||0)||Date.now(),labAutoLogoutRemaining:5,labAutoLogoutCancelled:!1,timerId:null,result:i.activeExam.result||null,submitting:!1},e.screen="exam",C(),e.activeExam.result||(!e.activeExam.unlimitedTime&&e.activeExam.remainingSec<=0?sn(!0):(e.activeExam.unlimitedTime||an(),r&&bs(r)));return}if(e.currentUser.role==="teacher"){try{await ia()}catch(r){_(r?.message||"Kh\xF4ng th\u1EC3 t\u1EA3i c\xF4ng c\u1EE5 qu\u1EA3n tr\u1ECB gi\xE1o vi\xEAn.","error")}if(e.screen="teacher",e.courseJourneyCourseId=null,i.teacherTab==="courses"&&i.courseSubTab==="editor"&&i.courseEditingId&&(e.data?.courses||[]).some(r=>r.id===i.courseEditingId)){Qt(i.courseEditingId,{silent:!0}),e.courseStudioTab=i.courseStudioTab||"content";const c=["hub","topics","topic_detail","item_editor","students","schedule","info","grading","publish","preview"].includes(i.courseStudioView)?i.courseStudioView:"hub";e.courseStudioView=c==="item_editor"?"topic_detail":c,e.courseStudioReturnView=i.courseStudioReturnView==="students"?"students":"hub";const u=Number.isInteger(i.courseStudioTopicIdx)?i.courseStudioTopicIdx:0,l=Math.max(0,(e.courseStudioDraft?.units?.length||1)-1);e.courseStudioTopicIdx=Math.max(0,Math.min(u,l))}}else e.screen="student",i.courseJourneyCourseId&&(e.data?.courses||[]).some(r=>r.id===i.courseJourneyCourseId)&&(e.courseJourneyCourseId=i.courseJourneyCourseId,e.courseJourneyTab=i.courseJourneyTab||"journey");K(),ln(e.screen,{push:!1}),C();return}zt(),a&&(e.pendingExamDeepLink=a,e.screen="login"),ln(e.screen,{push:!1}),C()}function kc(){try{if(document.cookie.includes("ms_mai_cookie_consent=")||localStorage.getItem("ms_mai_cookie_consent")||sessionStorage.getItem("ms_mai_cookie_consent")||document.getElementById("cookie-consent-banner"))return;const t=document.createElement("div");t.id="cookie-consent-banner",t.className="cookie-consent-banner",t.setAttribute("role","region"),t.setAttribute("aria-label","Th\xF4ng b\xE1o Cookie"),t.innerHTML=`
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
      `,document.body.appendChild(t);const n=a=>{if(a==="declined"){kt={...re()},Le={...Vt()},In=!0;try{document.cookie="ms_mai_cookie_consent=declined; path=/; SameSite=Lax",sessionStorage.setItem("ms_mai_cookie_consent","declined")}catch{}ti()}else{In=!1;try{document.cookie="ms_mai_cookie_consent=accepted; path=/; max-age=15552000; SameSite=Lax",sessionStorage.removeItem("ms_mai_cookie_consent"),localStorage.setItem("ms_mai_cookie_consent","accepted"),kt&&localStorage.setItem(wn,JSON.stringify(kt)),Le&&localStorage.setItem(kn,JSON.stringify(Le))}catch{}}t.remove()};document.getElementById("btn-cookie-decline")?.addEventListener("click",()=>n("declined")),document.getElementById("btn-cookie-accept")?.addEventListener("click",()=>n("accepted"))}catch{}}function _s(){$e("H\u01B0\u1EDBng d\u1EABn \u0111\u0103ng nh\u1EADp l\u1EDBp h\u1ECDc",`<div class="space-y-3 text-sm leading-relaxed text-ink-navy">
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
      </div>`,"max-w-md");const t=document.getElementById("btn-close-login-help");t&&(t.onclick=()=>ie())}function Uc(t){const n=t!=="terms";$e(n?"Ch\xEDnh s\xE1ch b\u1EA3o m\u1EADt & B\u1EA3o v\u1EC7 th\xF4ng tin":"\u0110i\u1EC1u kho\u1EA3n s\u1EED d\u1EE5ng",n?`<div class="space-y-3 text-sm leading-relaxed text-ink-navy settings-legal-content">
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
        </div>`,"max-w-2xl")}I.addEventListener("popstate",t=>{const n=t?.state?.portalView;e.currentUser||(e.screen==="login"&&n!=="login"?(Gn=!1,Wa({fromPopstate:!0})):e.screen==="welcome"&&n==="login"&&(e.screen="login",e.loginError="",e.socialFlow=null,C()))}),document.addEventListener("click",t=>{if(t.target?.closest?.("[data-open-login-help], #btn-register-help")){t.preventDefault(),_s();return}t.target?.closest?.("[data-legal-doc]")&&(t.preventDefault(),Xe("legal",{mobileView:"detail"}))}),document.addEventListener("play",t=>{const n=t?.target;if(n&&n.tagName==="AUDIO"){const a=St(re().ttsRate);try{n.defaultPlaybackRate=a,n.playbackRate=a}catch{}}},!0);function js(){if(!I.__MS_MAI_APP_BOOTED__){I.__MS_MAI_APP_BOOTED__=!0;try{I.speechSynthesis?.getVoices?.()}catch{}xc(),kc();try{const n=new URLSearchParams(I.location.search).get("legal"),a=String(I.location.hash||"").toLowerCase();(n==="privacy"||a==="#privacy"||n==="terms"||a==="#terms")&&Xe("legal",{mobileView:"detail"})}catch{}}}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",js):js()})(window);
