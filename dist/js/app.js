(function(C){const Nn="ms_mai_session_v2",_n="ms_mai_theme_prefs_v1",Dn="ms_mai_user_settings_v1",Un="ms_mai_course_progress_v1",yi="1077738374736-g5n01kbo8b7jdkgfbu1mp4fjv41sks9f.apps.googleusercontent.com",Yr=String(C.__MS_MAI_ASSET_V||"20261219a"),Bt=`?v=${encodeURIComponent(Yr)}`;typeof C.addEventListener=="function"&&C.addEventListener("pageshow",t=>{if(t&&t.persisted)try{C.location.reload()}catch{}});const eo=[`/js/parser.js${Bt}`,`/js/exam-studio.js${Bt}`,`/js/accounts-studio.js${Bt}`,`/js/public-html-studio.js${Bt}`,`/js/analytics-studio.js${Bt}`,`/js/collections-studio.js${Bt}`],to=["https://unpkg.com/jszip@3.10.1/dist/jszip.min.js","https://unpkg.com/docx-preview@0.3.3/dist/docx-preview.min.js","https://unpkg.com/mammoth@1.8.0/mammoth.browser.min.js"],jn=new Map;let Pn=null,Hn=null;function xi(t){if(jn.has(t))return jn.get(t);const n=new Promise((a,i)=>{const s=Array.from(document.scripts||[]).find(o=>o.getAttribute("src")===t||o.src===t);if(s&&s.dataset.loaded==="1"){a();return}const r=document.createElement("script");r.src=t,r.async=!1,r.onload=()=>{r.dataset.loaded="1",a()},r.onerror=()=>{jn.delete(t),r.remove(),i(new Error(`Kh\xF4ng th\u1EC3 t\u1EA3i t\u1EC7p h\u1ED7 tr\u1EE3: ${t}`))},document.head.appendChild(r)});return jn.set(t,n),n}function ki(){return!!(C.MS_MAI_PARSER&&C.MS_MAI_EXAM_STUDIO&&C.MS_MAI_ACCOUNTS_STUDIO&&C.MS_MAI_PUBLIC_HTML_STUDIO&&C.MS_MAI_ANALYTICS_STUDIO&&C.MS_MAI_COLLECTIONS_STUDIO)}function wi(){!e.examStudio&&C.MS_MAI_EXAM_STUDIO&&(e.examStudio=C.MS_MAI_EXAM_STUDIO.createInitialState()),!e.accountsStudio&&C.MS_MAI_ACCOUNTS_STUDIO&&(e.accountsStudio=C.MS_MAI_ACCOUNTS_STUDIO.createInitialState()),!e.publicHtmlStudio&&C.MS_MAI_PUBLIC_HTML_STUDIO&&(e.publicHtmlStudio=C.MS_MAI_PUBLIC_HTML_STUDIO.createInitialState()),!e.analyticsStudio&&C.MS_MAI_ANALYTICS_STUDIO&&(e.analyticsStudio=C.MS_MAI_ANALYTICS_STUDIO.createInitialState()),!e.collectionsStudio&&C.MS_MAI_COLLECTIONS_STUDIO&&(e.collectionsStudio=C.MS_MAI_COLLECTIONS_STUDIO.createInitialState())}async function $a(){return!e.sessionToken||e.currentUser?.role!=="teacher"?!1:ki()?(wi(),!0):(Pn||(Pn=Promise.all(eo.map(t=>xi(t))).then(()=>(wi(),!0)).catch(t=>{throw Pn=null,t})),Pn)}async function Ca(){return C.JSZip&&C.docx&&C.mammoth?!0:(Hn||(Hn=Promise.all(to.map(t=>xi(t))).then(()=>!0).catch(t=>{throw Hn=null,t})),Hn)}let Fn=!1,Nt=null,Ue=null;const On={},Ea={},Ia={};function Te(){if(Fn)return!0;try{if(/(?:^|;\s*)ms_mai_cookie_consent=declined(?:;|$)/.test(document.cookie||"")||sessionStorage.getItem("ms_mai_cookie_consent")==="declined"||localStorage.getItem("ms_mai_cookie_consent")==="declined")return!0}catch{}return!1}function Si(){try{[Dn,_n,Un,Nn,"ms_mai_cookie_consent"].forEach(n=>localStorage.removeItem(n));const t=[];for(let n=0;n<localStorage.length;n+=1){const a=localStorage.key(n);a&&(a.startsWith("ms_mai_exam_reminders_read_v1:")||a.startsWith("ms_mai_html_app_v1:"))&&t.push(a)}t.forEach(n=>localStorage.removeItem(n))}catch{}}const _t=[.6,.8,1,1.3,1.6];function Dt(t){const n=Number(t);if(!Number.isFinite(n))return 1;if(_t.includes(n))return n;let a=_t[0],i=Math.abs(n-a);for(let s=1;s<_t.length;s+=1){const r=Math.abs(n-_t[s]);r<i&&(i=r,a=_t[s])}return a}function qn(t){const n=Number(t);return Number.isFinite(n)?`${n===1?"1.0":n}x`:"1.0x"}const Oe={colorMode:"light",fontScale:"normal",sidebarDefaultExpanded:!0,reducedMotion:!1,workspaceBgEnabled:!0,ttsAccent:"en-US",ttsRate:1,examAutoAdvance:!1,examConfirmSubmit:!0,heroBgMode:"bus"};function le(){if(Te())return{...Oe,...Nt||{}};try{const t=localStorage.getItem(Dn);if(!t)return{...Oe};const n=JSON.parse(t)||{},a=n.colorMode==="dark"?"dark":"light",i=["normal","large","xlarge"].includes(n.fontScale)?n.fontScale:Oe.fontScale,s=n.ttsAccent==="en-GB"?"en-GB":"en-US",r=n.ttsRate===void 0||n.ttsRate===null?Oe.ttsRate:Dt(n.ttsRate);return{colorMode:a,fontScale:i,sidebarDefaultExpanded:n.sidebarDefaultExpanded===void 0?Oe.sidebarDefaultExpanded:!!n.sidebarDefaultExpanded,reducedMotion:!!n.reducedMotion,workspaceBgEnabled:n.workspaceBgEnabled!==!1,ttsAccent:s,ttsRate:r,examAutoAdvance:!!n.examAutoAdvance,examConfirmSubmit:n.examConfirmSubmit!==!1,heroBgMode:"bus"}}catch{return{...Oe}}}function Ce(t={}){const n={...le(),...t};if(Nt=n,!Te())try{localStorage.setItem(Dn,JSON.stringify(n))}catch{}return Ta(n)}function Ta(t=null){const n=t||le();return document.documentElement.setAttribute("data-color-mode",n.colorMode==="dark"?"dark":"light"),document.documentElement.setAttribute("data-workspace-bg",n.workspaceBgEnabled===!1?"solid":"image"),n.fontScale==="large"||n.fontScale==="xlarge"?document.documentElement.setAttribute("data-font-scale",n.fontScale):document.documentElement.removeAttribute("data-font-scale"),n.reducedMotion?document.documentElement.setAttribute("data-reduced-motion","1"):document.documentElement.removeAttribute("data-reduced-motion"),n}const bt=[{id:"cobalt",name:"Xanh \u0110\u1EA1i D\u01B0\u01A1ng",subtitle:"S\u1EAFc xanh h\u1ECDc thu\u1EADt t\u01B0\u01A1i s\xE1ng, r\xF5 n\xE9t & t\u1EADp trung.",railGrad:"linear-gradient(180deg, #0E345A 0%, #155E94 100%)",primary:"#155E94",soft:"#E8F2FC",workspace:"#F5F7FB"},{id:"emerald",name:"Ng\u1ECDc L\u1EE5c B\u1EA3o",subtitle:"S\u1EAFc ng\u1ECDc l\u1EE5c b\u1EA3o d\u1ECBu m\u1EAFt v\u1EDBi n\u1EC1n \u0111\u1ED3i c\u1ECF m\xE2y xanh, d\u1EC5 \u0111\u1ECDc & th\u01B0 th\xE1i.",railGrad:"linear-gradient(180deg, #0D351E 0%, #15803D 100%)",primary:"#15803D",soft:"#D5ECDD",workspace:"#CFE7D7"},{id:"crimson",name:"H\u1ED3ng Ng\u1ECDc",subtitle:"S\u1EAFc \u0111\u1ECF h\u1ED3ng ng\u1ECDc h\u1ECDc thu\u1EADt \u1EA5m \xE1p, n\u1ED5i b\u1EADt & truy\u1EC1n c\u1EA3m h\u1EE9ng.",railGrad:"linear-gradient(180deg, #5C0E18 0%, #9E1B2A 100%)",primary:"#B41625",soft:"#FCE8EC",workspace:"#FAF4F5"}],Aa=[{phrase:"Hit the books",phonetic:"/h\u026At \xF0\u0259 b\u028Aks/",tag:"Idiom \xB7 H\u1ECDc t\u1EADp",meaning:"B\u1EAFt \u0111\u1EA7u h\u1ECDc b\xE0i ch\u0103m ch\u1EC9, \xF4n thi nghi\xEAm t\xFAc.",example:"Finals are next week, so it is time to hit the books!",exampleVi:"Tu\u1EA7n sau thi cu\u1ED1i k\u1EF3 r\u1ED3i, \u0111\u1EBFn l\xFAc c\xE0y s\xE1ch th\xF4i n\xE0o!"},{phrase:"Break a leg",phonetic:"/bre\u026Ak \u0259 le\u0261/",tag:"Idiom \xB7 C\u1ED5 v\u0169",meaning:"Ch\xFAc may m\u1EAFn, thi c\u1EED ho\u1EB7c bi\u1EC3u di\u1EC5n th\u1EADt th\xE0nh c\xF4ng.",example:"You have prepared so well for the speaking test \u2014 break a leg!",exampleVi:"B\u1EA1n chu\u1EA9n b\u1ECB cho b\xE0i thi n\xF3i k\u1EF9 l\u1EAFm r\u1ED3i \u2014 ch\xFAc thi th\u1EADt t\u1ED1t nh\xE9!"},{phrase:"Over the moon",phonetic:"/\u02C8\u0259\u028Av\u0259 \xF0\u0259 mu\u02D0n/",tag:"Idiom \xB7 C\u1EA3m x\xFAc",meaning:"Vui s\u01B0\u1EDBng t\u1ED9t \u0111\u1ED9, h\u1EA1nh ph\xFAc nh\u01B0 bay l\xEAn t\u1EADn m\xE2y xanh.",example:"Lan was over the moon when she scored 9.6 in English.",exampleVi:"Lan vui nh\u01B0 l\xEAn m\xE2y khi \u0111\u1EA1t 9,6 \u0111i\u1EC3m m\xF4n Ti\u1EBFng Anh."},{phrase:"A piece of cake",phonetic:"/\u0259 pi\u02D0s \u0259v ke\u026Ak/",tag:"Idiom \xB7 Giao ti\u1EBFp",meaning:"D\u1EC5 nh\u01B0 \u0103n b\xE1nh, vi\u1EC7c r\u1EA5t nh\u1EB9 nh\xE0ng kh\xF4ng c\xF3 g\xEC kh\xF3.",example:"After practicing with Ms. Mai, conditional sentences feel like a piece of cake.",exampleVi:"Sau khi luy\u1EC7n c\xF9ng c\xF4 Mai, c\xE2u \u0111i\u1EC1u ki\u1EC7n th\u1EA5y d\u1EC5 nh\u01B0 \u0103n b\xE1nh."},{phrase:"Burn the midnight oil",phonetic:"/b\u025C\u02D0n \xF0\u0259 \u02C8m\u026Adna\u026At \u0254\u026Al/",tag:"Idiom \xB7 N\u1ED7 l\u1EF1c",meaning:"Th\u1EE9c khuya \u0111\xE8n s\xE1ch, h\u1ECDc b\xE0i ho\u1EB7c l\xE0m vi\u1EC7c mi\u1EC7t m\xE0i.",example:"Many 12th graders burn the midnight oil before the national exam.",exampleVi:"Nhi\u1EC1u b\u1EA1n l\u1EDBp 12 th\u1EE9c khuya mi\u1EC7t m\xE0i tr\u01B0\u1EDBc k\u1EF3 thi THPT Qu\u1ED1c gia."},{phrase:"Once in a blue moon",phonetic:"/w\u028Cns \u026An \u0259 blu\u02D0 mu\u02D0n/",tag:"Idiom \xB7 T\u1EA7n su\u1EA5t",meaning:"Hi\u1EBFm khi x\u1EA3y ra, n\u0103m th\xEC m\u01B0\u1EDDi h\u1ECDa m\u1EDBi c\xF3 m\u1ED9t l\u1EA7n.",example:"We get a surprise vocabulary game once in a blue moon.",exampleVi:"Hi\u1EBFm hoi l\u1EAFm l\u1EDBp m\xECnh m\u1EDBi c\xF3 m\u1ED9t tr\xF2 ch\u01A1i t\u1EEB v\u1EF1ng b\u1EA5t ng\u1EDD."}],Ma=[{question:'Tr\u01B0\u1EDBc khi b\u1EA1n th\xE2n b\u01B0\u1EDBc v\xE0o ph\xF2ng thi Ti\u1EBFng Anh, b\u1EA1n n\xF3i "Break a leg!" c\xF3 ngh\u0129a l\xE0 g\xEC?',options:["C\u1EA9n th\u1EADn k\u1EBBo ng\xE3 c\u1EA7u thang","Ch\xFAc b\u1EA1n thi th\u1EADt t\u1ED1t & may m\u1EAFn!","Nh\u1EDB mang theo m\xE1y t\xEDnh b\u1ECF t\xFAi","L\xE0m b\xE0i th\u1EADt nhanh nh\xE9"],answerIndex:1,explain:'"Break a leg" l\xE0 th\xE0nh ng\u1EEF ch\xFAc may m\u1EAFn n\u1ED5i ti\u1EBFng tr\u01B0\u1EDBc k\u1EF3 thi ho\u1EB7c bu\u1ED5i bi\u1EC3u di\u1EC5n.'},{question:"N\u1EBFu m\u1ED9t \u0111\u1EC1 \u0111\u1ECDc hi\u1EC3u r\u1EA5t d\u1EC5, b\u1EA1n c\xF3 th\u1EC3 mi\xEAu t\u1EA3 n\xF3 l\xE0...",options:["A cup of tea","A piece of cake","Under the weather","On the fence"],answerIndex:1,explain:'"A piece of cake" d\xF9ng \u0111\u1EC3 ch\u1EC9 vi\u1EC7c g\xEC \u0111\xF3 c\u1EF1c k\u1EF3 d\u1EC5 d\xE0ng ("d\u1EC5 nh\u01B0 \u0103n b\xE1nh").'},{question:'T\u1EEB n\xE0o \u0111i\u1EC1n \u0111\xFAng v\xE0o c\xE2u: "My sister is _______ the moon about her scholarship!"',options:["under","beside","over","behind"],answerIndex:2,explain:'"Over the moon" = c\u1EF1c k\u1EF3 h\u1EA1nh ph\xFAc, vui s\u01B0\u1EDBng t\u1ED9t \u0111\u1ED9.'},{question:'Ph\xE2n bi\u1EC7t nhanh: \u0110\u1ED9ng t\u1EEB n\xE0o \u0111i v\u1EDBi "the midnight oil" \u0111\u1EC3 ch\u1EC9 vi\u1EC7c th\u1EE9c khuya h\u1ECDc b\xE0i?',options:["Light","Burn","Boil","Pour"],answerIndex:1,explain:'C\u1EE5m chu\u1EA9n THPT l\xE0 "burn the midnight oil" (th\u1EAFp d\u1EA7u \u0111\u1ED1t \u0111\xE8n l\xFAc n\u1EEDa \u0111\xEAm).'},{question:'Ch\u1ECDn \u0111\xE1p \xE1n \u0111\xFAng: "Look! It\u2019s time to _______ the books for Friday\u2019s quiz."',options:["hit","kick","throw","touch"],answerIndex:0,explain:'"Hit the books" ngh\u0129a l\xE0 b\u1EAFt \u0111\u1EA7u ng\u1ED3i v\xE0o b\xE0n h\u1ECDc ch\u0103m ch\u1EC9.'},{question:'S\u1EF1 ki\u1EC7n x\u1EA3y ra "once in a blue moon" ngh\u0129a l\xE0...',options:["X\u1EA3y ra v\xE0o m\u1ED7i t\u1ED1i r\u1EB1m","X\u1EA3y ra h\u1EB1ng ng\xE0y","R\u1EA5t hi\u1EBFm khi x\u1EA3y ra","Ch\u01B0a bao gi\u1EDD x\u1EA3y ra"],answerIndex:2,explain:'"Once in a blue moon" m\xF4 t\u1EA3 \u0111i\u1EC1u hi\u1EBFm hoi, r\u1EA5t \xEDt khi x\u1EA3y ra.'}],e={data:null,theme:"cobalt",settingsSection:"appearance",settingsMobileView:"list",settingsSearch:"",screen:"welcome",studentTab:"home",teacherTab:"students",teacherSelectedClass:"",studentsSubTab:"roster",teacherRosterFolderOpen:!1,teacherRosterPage:1,teacherCodesPage:1,teacherGradeExamFilter:"all",teacherGradeClassFilter:"all",teacherGradeSearch:"",teacherGradeLimit:50,examLobbyId:null,examLobbyView:"info",examShowQMap:!1,sidebarExpanded:le().sidebarDefaultExpanded,currentUser:null,sessionToken:"",previewingAsStudent:!1,previewStudentCode:"",showPassword:!1,loginCode:"",loginError:"",loginSubmitting:!1,socialFlow:null,heroBgMode:le().heroBgMode||"bus",loginBgMode:le().heroBgMode||"bus",dailySparkIndex:0,dailyQuizIndex:0,dailyQuizSelected:null,dailyQuizBonusXp:0,materialFilter:"T\u1EA5t c\u1EA3",materialSearch:"",materialUploadStep:1,materialUploadMode:"",materialTitle:"",materialCategory:"T\xE0i li\u1EC7u",materialSelectedClasses:[],materialWebUrl:"",materialWebConfirmed:!1,materialWebPreview:null,materialWebPreviewLoading:!1,materialWebForceIframe:!1,materialDriveUrl:"",materialDriveConfirmed:!1,materialShowNotes:!1,materialNotes:"",materialStepError:"",teacherMaterialSearch:"",courseSubTab:"list",courseEditingId:null,courseTitleDraft:"",courseSubDraft:"",courseSelectedClasses:[],courseDraftLessons:[],courseEditingLessonIdx:-1,courseLessonTitleDraft:"",courseLessonContentDraft:"",courseLessonAttachmentDraft:null,courseShowAttachPanel:!1,courseAttachMode:"choice",courseAttachDriveInput:"",courseAttachError:"",courseFormError:"",courseStudioTab:"content",courseStudioView:"hub",courseStudioReturnView:"hub",courseStudioTopicIdx:0,courseStudioItemTypeFilter:"all",courseStudioEditorStep:1,courseStudioProgressClassFilter:"ALL",courseStudioProgressNeedsRemindOnly:!1,courseStudioRenamingTopic:!1,courseStudioDraft:null,courseStudioExpandedUnits:{},courseStudioSelectedUnitIdx:0,courseStudioSelectedItemIdx:0,courseStudioItemDraft:null,courseStudioItemSnapshot:null,courseStudioShowClassPicker:!1,courseStudioEditingUnitIdx:-1,courseJourneyCourseId:null,courseJourneyTab:"journey",courseJourneyExpandedUnits:{},courseJourneySelectedDay:null,courseJourneyPreviewMode:!1,courseJourneyReturnTarget:"list",courseExamReturnContext:null,examFilter:"all",activeExam:null,countdownTimerId:null,teacherExamSubTab:"word",parsedPreview:null,examStudio:C.MS_MAI_EXAM_STUDIO?C.MS_MAI_EXAM_STUDIO.createInitialState():null,accountsStudio:C.MS_MAI_ACCOUNTS_STUDIO?C.MS_MAI_ACCOUNTS_STUDIO.createInitialState():null,publicHtmlStudio:C.MS_MAI_PUBLIC_HTML_STUDIO?C.MS_MAI_PUBLIC_HTML_STUDIO.createInitialState():null,analyticsStudio:C.MS_MAI_ANALYTICS_STUDIO?C.MS_MAI_ANALYTICS_STUDIO.createInitialState():null,collectionsStudio:C.MS_MAI_COLLECTIONS_STUDIO?C.MS_MAI_COLLECTIONS_STUDIO.createInitialState():null,pendingExamDeepLink:"",speechState:{playing:!1,lastText:""}};let Ut=null,en=null,vt=null,et=null,Rn=null,Vn=null,me=null,ne=null,tt=null,jt=!1,qe=null,yt=0,fe=!1,Pt=!1,$i=null,Re=null,Ve=null,tn=!1,Gn=!1;const $={logoBook:'<img src="/assets/logo-mai.png" alt="Ms. Mai Huynh English" class="w-full h-full object-contain" />',login:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15m3 0 3-3m0 0-3-3m3 3H9"/></svg>',home:'<svg viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5 shrink-0" aria-hidden="true"><path d="M11.47 3.84a.75.75 0 0 1 1.06 0l8.69 8.69a.75.75 0 1 0 1.06-1.06l-8.689-8.69a2.25 2.25 0 0 0-3.182 0l-8.69 8.69a.75.75 0 0 0 1.061 1.06l8.69-8.69Z"/><path d="m12 5.432 8.159 8.159c.03.03.06.058.091.086v6.198c0 1.035-.84 1.875-1.875 1.875H15a.75.75 0 0 1-.75-.75v-4.5a.75.75 0 0 0-.75-.75h-3a.75.75 0 0 0-.75.75V21a.75.75 0 0 1-.75.75H5.625a1.875 1.875 0 0 1-1.875-1.875v-6.198a2.29 2.29 0 0 0 .091-.086L12 5.432Z"/></svg>',doc:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z"/></svg>',exam:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"/></svg>',gradCap:'<svg viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5 shrink-0" aria-hidden="true"><path d="M11.7 2.805a.75.75 0 0 1 .6 0A60.65 60.65 0 0 1 22.83 8.72a.75.75 0 0 1-.231 1.337 49.948 49.948 0 0 0-9.902 3.912l-.003.002c-.114.06-.227.119-.34.18a.75.75 0 0 1-.707 0A50.88 50.88 0 0 0 7.5 12.173v-.224c0-.131.067-.248.172-.311a54.615 54.615 0 0 1 4.653-2.52.75.75 0 0 0-.65-1.352 56.123 56.123 0 0 0-4.78 2.589 1.858 1.858 0 0 0-.859 1.228 49.803 49.803 0 0 0-4.634-1.527.75.75 0 0 1-.231-1.337A60.653 60.653 0 0 1 11.7 2.805Z"/><path d="M13.06 15.473a48.45 48.45 0 0 1 7.666-3.282c.134 1.414.22 2.843.255 4.284a.75.75 0 0 1-.46.711 47.87 47.87 0 0 0-8.105 4.342.75.75 0 0 1-.832 0 47.87 47.87 0 0 0-8.104-4.342.75.75 0 0 1-.461-.71c.035-1.442.121-2.87.255-4.286.921.304 1.83.634 2.726.99v1.27a1.5 1.5 0 0 0-.14 2.508c-.09.38-.222.753-.397 1.11.452.213.901.434 1.346.66a6.727 6.727 0 0 0 .551-1.608 1.5 1.5 0 0 0 .14-2.67v-.645a48.549 48.549 0 0 1 3.44 1.667 2.25 2.25 0 0 0 2.12 0Z"/></svg>',chart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z"/></svg>',users:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z"/></svg>',folder:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M2.25 12.75V12A2.25 2.25 0 0 1 4.5 9.75h15A2.25 2.25 0 0 1 21.75 12v.75m-8.69-6.44-2.12-2.12a1.5 1.5 0 0 0-1.061-.44H4.5A2.25 2.25 0 0 0 2.25 6v12a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9a2.25 2.25 0 0 0-2.25-2.25h-5.379a1.5 1.5 0 0 1-1.06-.44Z"/></svg>',clipboard:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 0 0 2.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 0 0-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75 2.25 2.25 0 0 0-.1-.664m-5.8 0A2.251 2.251 0 0 1 13.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25ZM6.75 12h.008v.008H6.75V12Zm0 3h.008v.008H6.75V15Zm0 3h.008v.008H6.75V18Z"/></svg>',panelToggle:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6A2.25 2.25 0 0 1 6 3.75h12A2.25 2.25 0 0 1 20.25 6v12A2.25 2.25 0 0 1 18 20.25H6A2.25 2.25 0 0 1 3.75 18V6ZM9.75 3.75v16.5"/></svg>',logout:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M8.25 9V5.25A2.25 2.25 0 0 1 10.5 3h6a2.25 2.25 0 0 1 2.25 2.25v13.5A2.25 2.25 0 0 1 16.5 21h-6a2.25 2.25 0 0 1-2.25-2.25V15m-3 0-3-3m0 0 3-3m-3 3H15"/></svg>',backArrow:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18"/></svg>',calendar:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5"/></svg>',helpCircle:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 5.25h.008v.008H12v-.008Z"/></svg>',flag:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-3.5 h-3.5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 3v1.5M3 21v-6m0 0 2.77-.693a9 9 0 0 1 6.208.682l.108.054a9 9 0 0 0 6.086.71l3.114-.732a48.524 48.524 0 0 1-.005-10.499l-3.11.732a9 9 0 0 1-6.085-.711l-.108-.054a9 9 0 0 0-6.208-.682L3 4.5M3 15V4.5"/></svg>',send:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5"/></svg>',crown:'<svg viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5 shrink-0" aria-hidden="true"><path d="M11.645 3.091a.75.75 0 0 1 1.41 0l2.14 5.568 5.276-2.99a.75.75 0 0 1 1.1.82l-2.14 9.011H4.57l-2.14-9.01a.75.75 0 0 1 1.1-.821l5.276 2.99 2.839-5.568ZM4.5 18.75a.75.75 0 0 1 .75-.75h13.5a.75.75 0 0 1 0 1.5H5.25a.75.75 0 0 1-.75-.75Z"/></svg>',user:'<svg viewBox="0 0 24 24" fill="currentColor" class="w-4 h-4 shrink-0" aria-hidden="true"><path fill-rule="evenodd" d="M7.5 6a4.5 4.5 0 1 1 9 0 4.5 4.5 0 0 1-9 0ZM3.751 20.105a8.25 8.25 0 0 1 16.498 0 .75.75 0 0 1-.437.695A18.683 18.683 0 0 1 12 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 0 1-.437-.695Z" clip-rule="evenodd"/></svg>',lock:'<svg viewBox="0 0 24 24" fill="currentColor" class="w-4 h-4 shrink-0" aria-hidden="true"><path fill-rule="evenodd" d="M12 1.5a5.25 5.25 0 0 0-5.25 5.25v3a3 3 0 0 0-3 3v6.75a3 3 0 0 0 3 3h10.5a3 3 0 0 0 3-3v-6.75a3 3 0 0 0-3-3v-3c0-2.9-2.35-5.25-5.25-5.25Zm3.75 8.25v-3a3.75 3.75 0 1 0-7.5 0v3h7.5Z" clip-rule="evenodd"/></svg>',eye:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"/></svg>',trophy:'<svg viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5 shrink-0" aria-hidden="true"><path fill-rule="evenodd" d="M5.166 2.621v.858c-1.035.148-2.059.33-3.071.543a.75.75 0 0 0-.584.859 6.753 6.753 0 0 0 6.138 5.6 6.73 6.73 0 0 0 2.743 1.346A6.707 6.707 0 0 1 9.279 15H8.54c-1.036 0-1.875.84-1.875 1.875V19.5h-.75a2.25 2.25 0 0 0-2.25 2.25c0 .414.336.75.75.75h15a.75.75 0 0 0 .75-.75 2.25 2.25 0 0 0-2.25-2.25h-.75v-2.625c0-1.036-.84-1.875-1.875-1.875h-.739a6.706 6.706 0 0 1-1.112-3.173 6.73 6.73 0 0 0 2.743-1.347 6.753 6.753 0 0 0 6.139-5.6.75.75 0 0 0-.585-.858 47.077 47.077 0 0 0-3.07-.543V2.62a.75.75 0 0 0-.658-.744 49.22 49.22 0 0 0-6.093-.377c-2.063 0-4.096.128-6.093.377a.75.75 0 0 0-.657.744Z" clip-rule="evenodd"/></svg>',play:'<svg viewBox="0 0 24 24" fill="currentColor" class="w-3.5 h-3.5 shrink-0" aria-hidden="true"><path fill-rule="evenodd" d="M4.5 5.653c0-1.427 1.529-2.33 2.779-1.643l11.54 6.347c1.295.712 1.295 2.573 0 3.286L7.28 19.99c-1.25.687-2.779-.217-2.779-1.643V5.653Z" clip-rule="evenodd"/></svg>',upload:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5m-13.5-9L12 3m0 0 4.5 4.5M12 3v13.5"/></svg>',download:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3"/></svg>',shield:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z"/></svg>',clock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"/></svg>',spark:'<svg viewBox="0 0 24 24" fill="currentColor" class="w-4 h-4 shrink-0" aria-hidden="true"><path d="M11.645 2.09a.75.75 0 0 1 .71 0l1.946 1.072a1.75 1.75 0 0 0 .93.21l2.222-.096a.75.75 0 0 1 .762.596l.478 2.173c.067.305.236.578.477.772l1.737 1.396a.75.75 0 0 1 .183.95l-1.08 1.94a1.75 1.75 0 0 0-.21.93l.096 2.222a.75.75 0 0 1-.596.762l-2.173.478a1.75 1.75 0 0 0-.772.477l-1.396 1.737a.75.75 0 0 1-.95.183l-1.94-1.08a1.75 1.75 0 0 0-.93-.21l-2.222.096a.75.75 0 0 1-.762-.596l-.478-2.173a1.75 1.75 0 0 0-.477-.772L3.13 15.17a.75.75 0 0 1-.183-.95l1.08-1.94a1.75 1.75 0 0 0 .21-.93l-.096-2.222a.75.75 0 0 1 .596-.762l2.173-.478a1.75 1.75 0 0 0 .772-.477l1.396-1.737a.75.75 0 0 1 .95-.183l1.94 1.08a1.75 1.75 0 0 0 .93.21l2.222-.096Z"/></svg>',image:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"/></svg>',bolt:'<svg viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5 shrink-0" aria-hidden="true"><path fill-rule="evenodd" d="M14.615 1.595a.75.75 0 0 1 .359.852L12.982 9.75h7.268a.75.75 0 0 1 .548 1.262l-10.5 11.25a.75.75 0 0 1-1.272-.71l1.992-7.302H3.75a.75.75 0 0 1-.548-1.262l10.5-11.25a.75.75 0 0 1 .913-.143Z" clip-rule="evenodd"/></svg>',settings:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.325.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 0 1 1.37.49l1.296 2.247a1.125 1.125 0 0 1-.26 1.431l-1.003.827c-.293.241-.438.613-.43.992a7.723 7.723 0 0 1 0 .255c-.008.378.137.75.43.991l1.004.827c.424.35.534.955.26 1.43l-1.298 2.247a1.125 1.125 0 0 1-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.47 6.47 0 0 1-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.019-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 0 1-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 0 1-1.369-.49l-1.297-2.247a1.125 1.125 0 0 1 .26-1.431l1.004-.827c.292-.24.437-.613.43-.991a6.932 6.932 0 0 1 0-.255c.007-.38-.138-.751-.43-.992l-1.004-.827a1.125 1.125 0 0 1-.26-1.43l1.297-2.247a1.125 1.125 0 0 1 1.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.086.22-.128.332-.183.582-.495.644-.869l.214-1.28Z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"/></svg>',userOutline:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z"/></svg>',chevronRight:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5"/></svg>',search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"/></svg>',palette:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M4.098 19.902a3.75 3.75 0 0 0 5.304 0l6.401-6.402M6.75 21A3.75 3.75 0 0 1 3 17.25V4.125C3 3.504 3.504 3 4.125 3h5.25c.621 0 1.125.504 1.125 1.125v4.072M6.75 21a3.75 3.75 0 0 0 3.75-3.75V8.197M6.75 21h13.125c.621 0 1.125-.504 1.125-1.125v-5.25c0-.621-.504-1.125-1.125-1.125h-4.072M10.5 8.197l2.88-2.88c.438-.439 1.15-.439 1.59 0l3.712 3.713c.44.44.44 1.152 0 1.59l-2.879 2.88M6.75 17.25h.008v.008H6.75v-.008Z"/></svg>',sliders:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 1 1-3 0m3 0a1.5 1.5 0 1 0-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-9.75 0h9.75"/></svg>',volume:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M19.114 5.636a9 9 0 0 1 0 12.728M16.463 8.288a5.25 5.25 0 0 1 0 7.424M6.75 8.25l4.72-4.72a.75.75 0 0 1 1.28.53v15.88a.75.75 0 0 1-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.009 9.009 0 0 1 2.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75Z"/></svg>',database:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 0v3.75m-16.5-3.75v3.75m16.5 0v3.75C20.25 16.153 16.556 18 12 18s-8.25-1.847-8.25-4.125v-3.75m16.5 0c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125"/></svg>',sparkles:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456ZM16.894 20.567 16.5 21.75l-.394-1.183a2.25 2.25 0 0 0-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 0 0 1.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 0 0 1.423 1.423l1.183.394-1.183.394a2.25 2.25 0 0 0-1.423 1.423Z"/></svg>',moon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z"/></svg>',sun:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z"/></svg>',googleDrive:'<svg viewBox="0 0 87.3 78" class="w-5 h-5 shrink-0" aria-hidden="true"><path d="m6.6 66.85 3.85 6.65c.8 1.4 1.95 2.5 3.3 3.3l13.75-23.8h-27.5c0 1.55.4 3.1 1.2 4.5z" fill="#0066da"/><path d="m43.65 25-13.75-23.8c-1.35.8-2.5 1.9-3.3 3.3l-25.4 44a9.06 9.06 0 0 0-1.2 4.5h27.5z" fill="#00ac47"/><path d="m73.55 76.8c1.35-.8 2.5-1.9 3.3-3.3l1.6-2.75 7.65-13.25c.8-1.4 1.2-2.95 1.2-4.5h-27.502l5.852 11.5z" fill="#ea4335"/><path d="m43.65 25 13.75-23.8c-1.35-.8-2.9-1.2-4.5-1.2h-18.5c-1.6 0-3.15.45-4.5 1.2z" fill="#00832d"/><path d="m59.8 53h-32.3l-13.75 23.8c1.35.8 2.9 1.2 4.5 1.2h50.8c1.6 0 3.15-.45 4.5-1.2z" fill="#2684fc"/><path d="m73.4 26.5-12.7-22c-.8-1.4-1.95-2.5-3.3-3.3l-13.75 23.8 16.15 28h27.45c0-1.55-.4-3.1-1.2-4.5z" fill="#ffba00"/></svg>',codeTag:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5"/></svg>',linkChain:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M13.19 8.688a4.5 4.5 0 0 1 1.242 7.244l-4.5 4.5a4.5 4.5 0 0 1-6.364-6.364l1.757-1.757m13.35-.622 1.757-1.757a4.5 4.5 0 0 0-6.364-6.364l-4.5 4.5a4.5 4.5 0 0 0 1.242 7.244"/></svg>',check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" class="w-3.5 h-3.5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m4.5 12.75 6 6 9-13.5"/></svg>',googleLogo:'<svg viewBox="0 0 24 24" class="w-5 h-5 shrink-0" aria-hidden="true"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.55-.2-2.27H12v4.3h6.45a5.52 5.52 0 0 1-2.39 3.62v3.01h3.87c2.26-2.08 3.56-5.15 3.56-8.66Z"/><path fill="#34A853" d="M12 24c3.24 0 5.96-1.07 7.95-2.91l-3.87-3.01c-1.07.72-2.45 1.14-4.08 1.14-3.14 0-5.8-2.12-6.75-4.97H1.25v3.1A12 12 0 0 0 12 24Z"/><path fill="#FBBC05" d="M5.25 14.25A7.2 7.2 0 0 1 4.87 12c0-.78.14-1.54.38-2.25v-3.1H1.25a12 12 0 0 0 0 10.7l4-3.1Z"/><path fill="#EA4335" d="M12 4.78c1.76 0 3.34.61 4.59 1.8l3.44-3.44C17.95 1.19 15.23 0 12 0A12 12 0 0 0 1.25 6.65l4 3.1C6.2 6.9 8.86 4.78 12 4.78Z"/></svg>',mail:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75"/></svg>',hourglass:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" class="w-7 h-7 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M6.75 3.75h10.5M6.75 20.25h10.5M8.25 3.75v3.364c0 1.242.593 2.41 1.596 3.144L12 12l2.154-1.742a3.9 3.9 0 0 0 1.596-3.144V3.75M8.25 20.25v-3.364c0-1.242.593-2.41 1.596-3.144L12 12l2.154 1.742a3.9 3.9 0 0 1 1.596 3.144v3.364"/></svg>',plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15"/></svg>',editPen:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L6.832 19.82a4.5 4.5 0 0 1-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 0 1 1.13-1.897L16.863 4.487Zm0 0L19.5 7.125"/></svg>',trash:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"/></svg>',gripDots:'<svg viewBox="0 0 16 16" fill="currentColor" class="w-4 h-4 shrink-0" aria-hidden="true"><circle cx="5.5" cy="3.2" r="1.15"/><circle cx="10.5" cy="3.2" r="1.15"/><circle cx="5.5" cy="8" r="1.15"/><circle cx="10.5" cy="8" r="1.15"/><circle cx="5.5" cy="12.8" r="1.15"/><circle cx="10.5" cy="12.8" r="1.15"/></svg>',paperclip:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m18.375 12.739-7.693 7.693a4.5 4.5 0 0 1-6.364-6.364l10.94-10.94A3 3 0 1 1 19.5 7.372L8.552 18.32m.009-.01-.01.01m5.699-9.941-7.81 7.81a1.5 1.5 0 0 0 2.112 2.13"/></svg>',chevronDown:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5"/></svg>',chevronUp:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m4.5 15.75 7.5-7.5 7.5 7.5"/></svg>',chevronLeft:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5"/></svg>',starOutline:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z"/></svg>',gradCapOutline:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-7 h-7 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5"/></svg>',bookmark:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0 1 11.186 0Z"/></svg>',bookmarkFilled:'<svg viewBox="0 0 24 24" fill="currentColor" class="w-4 h-4 shrink-0" aria-hidden="true"><path fill-rule="evenodd" d="M6.32 2.577a49.255 49.255 0 0 1 11.36 0c1.497.174 2.57 1.46 2.57 2.93V21a.75.75 0 0 1-1.085.67L12 18.089l-7.165 3.583A.75.75 0 0 1 3.75 21V5.507c0-1.47 1.073-2.756 2.57-2.93Z" clip-rule="evenodd"/></svg>',bookOpen:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25"/></svg>',bus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v9.25A2.25 2.25 0 0 1 17.75 18H6.25A2.25 2.25 0 0 1 4 15.75V6.5ZM4 11h16M7.5 18v1.5M16.5 18v1.5M7.5 14.5h.01M16.5 14.5h.01"/></svg>',globe:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-1.605.42-3.113 1.157-4.418"/></svg>',chartBar:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z"/></svg>',moreDots:'<svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20" class="w-5 h-5 shrink-0" aria-hidden="true"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg>'};function l(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Ge(t){let n=l(String(t??"").replace(/\r\n?/g,`
`));for(let o=0;o<2;o++)n=n.replace(/&lt;(u|b|i|em|strong)&gt;([\s\S]*?)&lt;\/\1&gt;/gi,(d,u,m)=>{const h=String(u).toLowerCase();return`<${h}>${m}</${h}>`});if(n=n.replace(/&lt;br\s*\/?&gt;/gi,"<br>"),!n.includes(`
`))return n;const i=n.split(`
`).map(o=>{const d=o.trim(),u=d.match(/^([a-f])[.)]\s+(.+)$/);if(u)return{isBlock:!0,html:`<div class="exam-order-line"><span class="exam-order-badge">${u[1]}.</span><span class="exam-order-text">${u[2]}</span></div>`};const m=d.match(/^(?:<(?:i|em)>)?(\[(?:Adapted|Source|Nguồn)[^\]]*\])_?(?:<\/(?:i|em)>)?$/i);return m?{isBlock:!0,html:`<div class="exam-source-cite">${m[1]}</div>`}:{isBlock:!1,isEmpty:d==="",html:o}}),s=[];for(let o=0;o<i.length;o++){const d=i[o];if(d.isBlock||!d.isEmpty){s.push(d);continue}let u=o-1;for(;u>=0&&!i[u].isBlock&&i[u].isEmpty;)u--;let m=o+1;for(;m<i.length&&!i[m].isBlock&&i[m].isEmpty;)m++;u>=0&&m<i.length&&!i[u].isBlock&&!i[m].isBlock&&s.push(d)}let r="";for(let o=0;o<s.length;o++){const d=s[o];o>0&&!s[o-1].isBlock&&!d.isBlock&&(r+="<br>"),r+=d.html}return r}function Ci(t){return Ge(t).replace(/\((\d{1,2})\)[ \t]*(_{2,}|\.{4,}|…{2,})/g,'<span class="exam-cloze-blank">($1) ______</span>')}function no(t){const n=String(t||"");if(!n)return"";if(typeof DOMParser!="function")return l(n);try{const a=new DOMParser().parseFromString(n,"text/html"),i=new Set(["SCRIPT","IFRAME","OBJECT","EMBED","STYLE","LINK","META","BASE","FORM","INPUT","BUTTON","TEXTAREA","SELECT","SVG","MATH","TEMPLATE","NOSCRIPT"]),s=r=>{const o=Array.from(r.childNodes||[]);for(const d of o)if(d.nodeType===1){const u=String(d.tagName||"").toUpperCase();if(i.has(u)){d.remove();continue}const m=Array.from(d.attributes||[]);for(const h of m){const f=String(h.name||"").toLowerCase(),x=String(h.value||"").trim();if(f.startsWith("on")||f==="srcdoc"||f==="formaction"||f==="style"){d.removeAttribute(h.name);continue}if(f==="href"||f==="src"||f==="xlink:href"||f==="action"){const b=x.replace(/[\u0000-\u0020]+/g,"").toLowerCase();b.startsWith("javascript:")||b.startsWith("vbscript:")||b.startsWith("data:text/html")||b.startsWith("data:application/xhtml")||b.startsWith("data:image/svg")?d.removeAttribute(h.name):f==="href"?/^(https?:|mailto:|#)/i.test(x)?(d.setAttribute("rel","noopener noreferrer"),d.setAttribute("target","_blank")):d.removeAttribute(h.name):f==="src"&&/^(https?:|\/|data:image\/(png|jpe?g|gif|webp);base64,)/i.test(x)||d.removeAttribute(h.name)}}s(d)}};return s(a.body),a.body.innerHTML}catch{return l(n)}}const je=50;function Wn(t){const n=Number(t);return Number.isFinite(n)?n>=8?"score-good":n>=5?"score-pass":"score-low":"score-low"}function nn(t){const n=Number(t);return(Number.isFinite(n)?n:0).toFixed(1).replace(".",",")}function nt(t){return nn(t)}function ao(t,n){const a=String(t||"").trim();return a.startsWith("\u0110\xE3 chuy\u1EC3n sang gam m\xE0u")?"theme":a.startsWith("\u0110\xE3 \u0111\u1ED5i sang \u1EA3nh n\u1EC1n")?"hero-bg":a.startsWith("\u0110\xE3 b\u1EADt n\u1EC1n \u1EA3nh")||a.startsWith("\u0110\xE3 t\u1EAFt n\u1EC1n \u1EA3nh")?"workspace-bg":a.includes("giao di\u1EC7n N\u1EC1n t\u1ED1i")||a.includes("giao di\u1EC7n N\u1EC1n s\xE1ng")?"color-mode":a.includes("thanh \u0111i\u1EC1u h\u01B0\u1EDBng")?"sidebar-mode":a.includes("gi\u1EA3m chuy\u1EC3n \u0111\u1ED9ng")||a.includes("hi\u1EC7u \u1EE9ng chuy\u1EC3n \u0111\u1ED9ng")?"reduced-motion":a.startsWith("\u0110\xE3 ch\u1ECDn gi\u1ECDng \u0111\u1ECDc")?"tts-accent":a.startsWith("\u0110\xE3 ch\u1EC9nh t\u1ED1c \u0111\u1ED9 \u0111\u1ECDc")?"tts-rate":a.startsWith("\u0110ang ph\xE1t gi\u1ECDng \u0111\u1ECDc")?"tts-play":a.startsWith("\u0110\xE3 m\u1EDF \u0111\xE1p \xE1n")||a.startsWith("\u0110\xE3 kh\xF3a \u0111\xE1p \xE1n")?"exam-reveal":`${n}:${a}`}function U(t,n="info"){const a=document.getElementById("toast-root");if(!a)return;a.classList.add("pointer-events-none");const i={success:"bg-emerald-700 text-white border border-emerald-600",error:"bg-rose-700 text-white border border-rose-600",warning:"bg-amber-600 text-white border border-amber-500",info:"bg-slate-900 text-white border border-slate-700"},s=ao(t,n);for(Array.from(a.querySelectorAll(".toast-item")).forEach(d=>{d.getAttribute("data-toast-key")===s&&(d._dismissTimer&&clearTimeout(d._dismissTimer),d._removeTimer&&clearTimeout(d._removeTimer),d.remove())});a.children.length>=2;){const d=a.firstElementChild;if(!d)break;d._dismissTimer&&clearTimeout(d._dismissTimer),d._removeTimer&&clearTimeout(d._removeTimer),d.remove()}const r=document.createElement("div");r.className=`toast-item pointer-events-none ${i[n]||i.info}`,r.setAttribute("data-toast-key",s),r.textContent=t,a.appendChild(r);const o=n==="error"?2600:2200;r._dismissTimer=setTimeout(()=>{r.style.opacity="0",r._removeTimer=setTimeout(()=>r.remove(),220)},o)}function Ee(t,n,a="max-w-2xl",i={}){const s=document.getElementById("modal-root");if(!s)return;if(et&&(document.removeEventListener("keydown",et),et=null),typeof vt=="function"){try{vt()}catch{}vt=null}document.documentElement.classList.add("modal-open"),document.body.classList.add("modal-open"),s.className="relative z-[70]";const r=i&&typeof i.bodyClass=="string"?i.bodyClass:"p-4 sm:p-6 overflow-y-auto",o=i&&typeof i.panelClass=="string"?i.panelClass:"",d=!!(i&&i.headerHidden),u=d?`aria-label="${l(t||"H\u1ED9p tho\u1EA1i")}"`:'aria-labelledby="modal-dialog-title"',m=d?"":`
          <div class="flex items-center justify-between gap-3 px-4 sm:px-6 py-3.5 sm:py-4 border-b border-slate-200 bg-paper-surface shrink-0">
            <h3 id="modal-dialog-title" class="text-base sm:text-lg font-extrabold text-ink-navy font-display min-w-0 break-words">${l(t)}</h3>
            <button type="button" id="modal-close-btn" class="w-9 h-9 shrink-0 rounded-full hover:bg-slate-200 flex items-center justify-center text-ink-muted font-bold cursor-pointer" aria-label="\u0110\xF3ng">\u2715</button>
          </div>
        `;s.innerHTML=`
      <div class="fixed inset-0 z-[70] flex items-center justify-center modal-backdrop-veil p-2.5 sm:p-4" id="modal-backdrop">
        <div class="modal-card-panel ${o} w-full ${a} max-h-[90dvh] flex flex-col overflow-hidden" role="dialog" aria-modal="true" ${u}>
          ${m}
          <div class="${r}">${n}</div>
        </div>
      </div>
    `;const h=typeof i?.onClose=="function"?i.onClose:ie,f=document.getElementById("modal-close-btn");f&&(f.onclick=h);const x=document.getElementById("modal-backdrop");x&&(x.addEventListener("touchmove",b=>{b.target===x&&b.preventDefault()},{passive:!1}),x.onclick=b=>{b.target.id==="modal-backdrop"&&h()}),et=b=>{b.key==="Escape"&&(b.preventDefault(),h())},document.addEventListener("keydown",et)}function ie(){if(kt(),et&&(document.removeEventListener("keydown",et),et=null),document.documentElement.classList.remove("modal-open"),document.body.classList.remove("modal-open"),typeof vt=="function"){const n=vt;vt=null;try{n()}catch{}}const t=document.getElementById("modal-root");t&&(t.innerHTML="")}function Ae({title:t="X\xE1c nh\u1EADn thao t\xE1c",message:n="",confirmLabel:a="X\xE1c nh\u1EADn",cancelLabel:i="H\u1EE7y",danger:s=!1,onConfirm:r,onCancel:o}){const d=s?"bg-rose-600 hover:bg-rose-700 text-white":"btn-cobalt",u=()=>{ie(),typeof o=="function"&&o()};Ee(t,`
        <div class="space-y-5 min-w-0">
          <p class="text-sm text-ink-navy leading-relaxed break-words">${l(n)}</p>
          <div class="flex flex-col-reverse sm:flex-row gap-3 justify-end">
            <button type="button" id="btn-confirm-modal-cancel" class="btn-quiet px-5 py-2.5 min-h-[42px] rounded-xl text-sm font-bold inline-flex items-center justify-center w-full sm:w-auto cursor-pointer">
              ${l(i)}
            </button>
            <button type="button" id="btn-confirm-modal-ok" class="${d} px-5 py-2.5 min-h-[42px] rounded-xl text-sm font-bold inline-flex items-center justify-center w-full sm:w-auto cursor-pointer">
              ${l(a)}
            </button>
          </div>
        </div>
      `,"max-w-md",{onClose:u});const m=document.getElementById("btn-confirm-modal-cancel");m&&(m.onclick=u);const h=document.getElementById("modal-close-btn");h&&(h.onclick=u);const f=document.getElementById("modal-backdrop");f&&(f.onclick=k=>{k.target.id==="modal-backdrop"&&u()});const x=document.getElementById("btn-confirm-modal-ok");let b=!1;x&&(x.onclick=async()=>{b||(b=!0,x.disabled=!0,ie(),typeof r=="function"&&await r())})}function Ei(){return!!(C.matchMedia&&C.matchMedia("(pointer: coarse)").matches)}function be(t){return bt.some(n=>n.id===t)}function an(){if(Te())return Ue?{activeFallback:be(Ue.activeFallback)?Ue.activeFallback:"cobalt",byUser:{...Ue.byUser||{}},userChosen:!!Ue.userChosen}:{activeFallback:"cobalt",byUser:{},userChosen:!1};try{const t=localStorage.getItem(_n);if(!t)return{activeFallback:"cobalt",byUser:{},userChosen:!1};const n=JSON.parse(t),a=be(n?.activeFallback)?n.activeFallback:"cobalt",i={};return n?.byUser&&typeof n.byUser=="object"&&Object.keys(n.byUser).forEach(s=>{be(n.byUser[s])&&(i[String(s).toUpperCase()]=n.byUser[s])}),{activeFallback:a,byUser:i,userChosen:!!n?.userChosen}}catch{return{activeFallback:"cobalt",byUser:{},userChosen:!1}}}function zn(t){if(Ue={activeFallback:be(t?.activeFallback)?t.activeFallback:"cobalt",byUser:{...t?.byUser||{}},userChosen:!!t?.userChosen},!Te())try{localStorage.setItem(_n,JSON.stringify(t))}catch{}}function at(){return e.currentUser?.role==="teacher"&&!e.previewingAsStudent}function sn(){if(at())return"crimson";const t=an();if(t.userChosen&&be(t.activeFallback))return t.activeFallback;const n=e.currentUser?.code?String(e.currentUser.code).toUpperCase():"";if(n&&be(t.byUser[n]))return t.byUser[n];if(n&&!at()){const a=e.data?.classInfo?.defaultTheme;if(be(a))return a}return be(t.activeFallback)?t.activeFallback:"cobalt"}function xt(t){const n=be(t)?t:"cobalt";return e.theme=n,document.documentElement.setAttribute("data-theme",n),n}function rn(){const t=sn();if(!at()){const n=an(),a=e.currentUser?.code?String(e.currentUser.code).toUpperCase():"";let i=!1;n.activeFallback!==t&&(n.activeFallback=t,i=!0),a&&n.byUser[a]!==t&&(n.byUser[a]=t,i=!0),i&&zn(n)}return xt(t)}function Ii(t,n={}){const a=at(),s=xt(a?"crimson":t);if(!a){const r=an();r.activeFallback=s,r.userChosen=!0;const o=e.currentUser?.code?String(e.currentUser.code).toUpperCase():"";o&&(r.byUser[o]=s),zn(r)}if(n.skipRender||T(),n.reopenModal&&it(null,{preserveUi:!0}),!n.silent){const r=bt.find(o=>o.id===s);U(`\u0110\xE3 chuy\u1EC3n sang gam m\xE0u ${r?r.name:s}.`,"success")}}const io={study:"audio",system:"data"},pe={account:"Th\xF4ng tin c\xE1 nh\xE2n",appearance:"Giao di\u1EC7n & M\xE0u s\u1EAFc",display:"Hi\u1EC3n th\u1ECB & B\u1ED1 c\u1EE5c",audio:"\xC2m thanh & Gi\u1ECDng \u0111\u1ECDc",exam:"Ph\xF2ng thi Tr\u1EAFc nghi\u1EC7m",classinfo:"L\u1EDBp h\u1ECDc & L\u1ECBch gi\u1EA3ng",data:"Sao l\u01B0u & \u0110\u1ED3ng b\u1ED9",legal:"Ch\xEDnh s\xE1ch & \u0110i\u1EC1u kho\u1EA3n",guide:"H\u01B0\u1EDBng d\u1EABn & Tr\u1EE3 gi\xFAp"},so=["TP. H\xE0 N\u1ED9i","TP. H\u1ED3 Ch\xED Minh","TP. H\u1EA3i Ph\xF2ng","TP. \u0110\xE0 N\u1EB5ng","TP. C\u1EA7n Th\u01A1","TP. Hu\u1EBF","An Giang","B\u1EAFc Ninh","C\xE0 Mau","Cao B\u1EB1ng","\u0110\u1EAFk L\u1EAFk","\u0110i\u1EC7n Bi\xEAn","\u0110\u1ED3ng Nai","\u0110\u1ED3ng Th\xE1p","Gia Lai","H\xE0 T\u0129nh","H\u01B0ng Y\xEAn","Kh\xE1nh H\xF2a","Lai Ch\xE2u","L\xE2m \u0110\u1ED3ng","L\u1EA1ng S\u01A1n","L\xE0o Cai","Ngh\u1EC7 An","Ninh B\xECnh","Ph\xFA Th\u1ECD","Qu\u1EA3ng Ng\xE3i","Qu\u1EA3ng Ninh","Qu\u1EA3ng Tr\u1ECB","S\u01A1n La","T\xE2y Ninh","Th\xE1i Nguy\xEAn","Thanh H\xF3a","Tuy\xEAn Quang","V\u0129nh Long"];function La(t){if(!t)return null;const n=t.role==="teacher"&&!e.previewingAsStudent,a=String(t.code||"").trim().toUpperCase();let i=null;n&&e.data?.teacherAccount&&typeof e.data.teacherAccount=="object"?i=e.data.teacherAccount:Array.isArray(e.data?.students)&&(i=e.data.students.find(d=>String(d.code||"").trim().toUpperCase()===a)||null);const s=i?.claimedBy&&typeof i.claimedBy=="object"?i.claimedBy:{},r=String(s.socialId||"").trim(),o=(d,u="")=>i&&Object.prototype.hasOwnProperty.call(i,d)&&i[d]!==void 0&&i[d]!==null?String(i[d]).trim():Object.prototype.hasOwnProperty.call(t,d)&&t[d]!==void 0&&t[d]!==null?String(t[d]).trim():String(u||"").trim();return{name:o("name",t.name||t.code||""),avatarUrl:o("avatarUrl",s.avatarUrl||""),email:o("email",r.includes("@")?r:""),dob:o("dob",""),gender:o("gender",""),province:o("province",""),phone:o("phone",""),facebook:o("facebook",""),school:o("school",""),bio:o("bio","")}}function Ht(t,n){const a=io[t]||t;return Object.prototype.hasOwnProperty.call(pe,a)?!e.currentUser&&(a==="account"||a==="exam")?"appearance":a==="classinfo"&&!(n&&e.data)?"data":a:null}function Ti(t){return String(t||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d").trim()}function ro(){return"hero-bus-bg"}function Ba(){const t=at(),n=xt(e.theme||sn()),a=bt,i=be(e.data?.classInfo?.defaultTheme)?e.data.classInfo.defaultTheme:"emerald",s=Ta(),r=e.currentUser,o=r&&(r.name||r.code)||"Kh\xE1ch",d=r?t?`${r.code||"COMAI"} \xB7 Gi\xE1o vi\xEAn`:r.className?`M\xE3 ${r.code||""} \xB7 L\u1EDBp ${r.className}`:`M\xE3 ${r.code||""} \xB7 Ch\u01B0a ph\xE2n l\u1EDBp`:"Ch\u1EBF \u0111\u1ED9 Kh\xE1ch",u="bus",m=!1,h=bt.find(A=>A.id===n)||bt[0],f={cobalt:"Xanh \u0110\u1EA1i D\u01B0\u01A1ng",emerald:"Ng\u1ECDc L\u1EE5c B\u1EA3o",crimson:"H\u1ED3ng Ng\u1ECDc"},x=s.colorMode==="dark"?"T\u1ED1i":"S\xE1ng",b=f[n]||h.name,k=s.fontScale==="xlarge"?"112%":s.fontScale==="large"?"106%":"100%",S=s.ttsAccent==="en-GB"?"Anh":"M\u1EF9",g=s.examAutoAdvance?"T\u1EF1 chuy\u1EC3n":s.examConfirmSubmit?"Nh\u1EAFc tr\u1ED1ng":"N\u1ED9p nhanh";return{isTeacherOwner:t,activeTheme:n,visibleOptions:a,classDefaultId:i,userSettings:s,currentUser:r,accountName:o,accountSub:d,heroBgMode:u,isCampus:m,activeThemeObj:h,themeShortLabel:b,colorModeLabel:x,fontScaleLabel:k,accentLabel:S,examSummary:g}}function he({label:t,desc:n="",controlHtml:a="",stack:i=!1,metaExtra:s="",rowClass:r=""}){return`
      <div class="settings-option-row ${i?"settings-option-row--stack":""} ${r}">
        <div class="settings-option-text">
          ${s}
          <span class="settings-option-label">${t}</span>
          ${n?`<span class="settings-option-desc">${n}</span>`:""}
        </div>
        ${a}
      </div>
    `}function Ai(t,n=""){const{userSettings:a}=t;return he({label:"Ch\u1EBF \u0111\u1ED9 n\u1EC1n",metaExtra:n,controlHtml:`
        <div class="settings-pill-group">
          <button type="button" data-set-color-mode="light" class="settings-pill-btn ${a.colorMode!=="dark"?"is-active":""}">
            ${$.sun} <span>N\u1EC1n s\xE1ng</span>
          </button>
          <button type="button" data-set-color-mode="dark" class="settings-pill-btn ${a.colorMode==="dark"?"is-active":""}">
            ${$.moon} <span>N\u1EC1n t\u1ED1i</span>
          </button>
        </div>
      `})}function Mi(t,n=""){const{activeTheme:a,visibleOptions:i,isTeacherOwner:s}=t;if(s){const r=bt.find(o=>o.id==="crimson")||{name:"H\u1ED3ng Ng\u1ECDc",primary:"#B41625"};return he({label:"Gam m\xE0u ch\u1EE7 \u0111\u1EA1o (Gi\xE1o vi\xEAn)",stack:!0,metaExtra:n,controlHtml:`
          <div class="settings-swatch-grid">
            <div class="settings-swatch-btn is-active" aria-disabled="true">
              <span class="settings-swatch-dot" style="background:${r.primary};"></span>
              <span class="settings-swatch-name">${l(r.name)} (C\u1ED1 \u0111\u1ECBnh)</span>
              <span class="settings-swatch-check">${$.check}</span>
            </div>
          </div>
        `})}return he({label:"Gam m\xE0u ch\u1EE7 \u0111\u1EA1o",stack:!0,metaExtra:n,controlHtml:`
        <div class="settings-swatch-grid">
          ${i.map(r=>{const o=r.id===a;return`
                <button type="button" data-choose-theme="${r.id}" class="settings-swatch-btn ${o?"is-active":""}" aria-pressed="${o?"true":"false"}">
                  <span class="settings-swatch-dot" style="background:${r.primary};"></span>
                  <span class="settings-swatch-name">${l(r.name)}</span>
                  ${o?`<span class="settings-swatch-check">${$.check}</span>`:""}
                </button>
              `}).join("")}
        </div>
      `})}function Li(t,n=""){const{userSettings:a}=t;return he({label:"C\u1EE1 ch\u1EEF hi\u1EC3n th\u1ECB",metaExtra:n,controlHtml:`
        <div class="settings-pill-group">
          ${[{id:"normal",label:"100%"},{id:"large",label:"106%"},{id:"xlarge",label:"112%"}].map(i=>`
              <button type="button" data-set-font-scale="${i.id}" class="settings-pill-btn ${a.fontScale===i.id?"is-active":""}">${i.label}</button>
            `).join("")}
        </div>
      `})}function Bi(t,n=""){const{userSettings:a}=t;return he({label:"Thanh menu tr\xE1i",metaExtra:n,controlHtml:`
        <div class="settings-pill-group">
          <button type="button" data-set-sidebar-default="0" class="settings-pill-btn ${a.sidebarDefaultExpanded?"":"is-active"}">Thu g\u1ECDn</button>
          <button type="button" data-set-sidebar-default="1" class="settings-pill-btn ${a.sidebarDefaultExpanded?"is-active":""}">M\u1EDF r\u1ED9ng</button>
        </div>
      `})}function el(){return""}function Na(t=le(),n=""){const a=t?.workspaceBgEnabled!==!1;return he({rowClass:"settings-item-row",label:"N\u1EC1n \u1EA3nh \u0111\u1ED3i c\u1ECF trong l\u1EDBp h\u1ECDc",desc:"Hi\u1EC3n th\u1ECB h\xECnh n\u1EC1n \u0111\u1ED3i c\u1ECF d\u1ECBu m\u1EAFt b\xEAn trong l\u1EDBp h\u1ECDc (khi t\u1EAFt s\u1EBD d\xF9ng n\u1EC1n m\xE0u tr\u01A1n m\u1EB7c \u0111\u1ECBnh)",metaExtra:n,controlHtml:`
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
      `})}function Ni(t,n=""){const{userSettings:a}=t;return he({label:"Gi\u1EA3m hi\u1EC7u \u1EE9ng \u0111\u1ED9ng",metaExtra:n,controlHtml:`
        <button type="button" id="toggle-reduced-motion" class="settings-switch ${a.reducedMotion?"is-on":""}" role="switch" aria-checked="${a.reducedMotion?"true":"false"}" aria-label="Gi\u1EA3m hi\u1EC7u \u1EE9ng \u0111\u1ED9ng"></button>
      `})}function _i(t,n=""){const{userSettings:a}=t;return he({label:"Gi\u1ECDng \u0111\u1ECDc Ti\u1EBFng Anh",desc:"\xC1p d\u1EE5ng khi b\u1EA5m nghe ph\xE1t \xE2m t\u1EEB v\u1EF1ng ho\u1EB7c c\xE2u m\u1EABu.",metaExtra:n,controlHtml:`
        <div class="settings-pill-group">
          <button type="button" data-set-tts-accent="en-US" class="settings-pill-btn ${a.ttsAccent==="en-US"?"is-active":""}">Anh - M\u1EF9</button>
          <button type="button" data-set-tts-accent="en-GB" class="settings-pill-btn ${a.ttsAccent==="en-GB"?"is-active":""}">Anh - Anh</button>
          <div class="settings-tts-actions">
            <button type="button" id="btn-test-tts" class="settings-pill-btn settings-pill-action" title="Nghe th\u1EED m\u1EABu">
              ${$.play} <span>Nghe th\u1EED</span>
            </button>
            <button type="button" id="btn-stop-test-tts" class="settings-pill-btn" title="D\u1EEBng \u0111\u1ECDc">D\u1EEBng</button>
          </div>
        </div>
      `})}function Di(t,n=""){const{userSettings:a}=t,i=Dt(a.ttsRate);return he({label:"T\u1ED1c \u0111\u1ED9 \u0111\u1ECDc",desc:"\u0110i\u1EC1u ch\u1EC9nh t\u1ED1c \u0111\u1ED9 \u0111\u1ECDc ch\u1EADm (0.6x), chu\u1EA9n (1.0x) ho\u1EB7c nhanh (1.6x).",metaExtra:n,controlHtml:`
        <div class="settings-pill-group">
          ${_t.map(s=>`
              <button type="button" data-set-tts-rate="${s}" class="settings-pill-btn ${i===s?"is-active":""}">${qn(s)}</button>
            `).join("")}
        </div>
      `})}function Ui(t,n=""){const{userSettings:a}=t;return he({label:"T\u1EF1 chuy\u1EC3n c\xE2u khi ch\u1ECDn \u0111\xE1p \xE1n",desc:"T\u1EF1 \u0111\u1ED9ng cu\u1ED9n sang c\xE2u ti\u1EBFp theo ngay sau khi ch\u1ECDn \u0111\xE1p \xE1n tr\u1EAFc nghi\u1EC7m.",metaExtra:n,controlHtml:`
        <button type="button" id="toggle-exam-auto-advance" class="settings-switch ${a.examAutoAdvance?"is-on":""}" role="switch" aria-checked="${a.examAutoAdvance?"true":"false"}" aria-label="T\u1EF1 chuy\u1EC3n c\xE2u khi ch\u1ECDn \u0111\xE1p \xE1n"></button>
      `})}function ji(t,n=""){const{userSettings:a}=t;return he({label:"X\xE1c nh\u1EADn n\u1EBFu c\xF2n c\xE2u b\u1ECF tr\u1ED1ng",desc:"Nh\u1EAFc ki\u1EC3m tra l\u1EA1i tr\u01B0\u1EDBc khi n\u1ED9p b\xE0i n\u1EBFu v\u1EABn c\xF2n c\xE2u ch\u01B0a tr\u1EA3 l\u1EDDi.",metaExtra:n,controlHtml:`
        <button type="button" id="toggle-exam-confirm-submit" class="settings-switch ${a.examConfirmSubmit?"is-on":""}" role="switch" aria-checked="${a.examConfirmSubmit?"true":"false"}" aria-label="X\xE1c nh\u1EADn n\u1EBFu c\xF2n c\xE2u b\u1ECF tr\u1ED1ng"></button>
      `})}function Pi(t=""){return he({label:"T\u1EC7p sao l\u01B0u to\xE0n h\u1EC7 th\u1ED1ng (.json)",metaExtra:t,controlHtml:`
        <div class="settings-pill-group">
          <button type="button" id="btn-settings-export-json" class="settings-pill-btn">
            ${$.doc} <span>Xu\u1EA5t .json</span>
          </button>
          <label class="settings-pill-btn">
            ${$.upload} <span>Kh\xF4i ph\u1EE5c</span>
            <input type="file" id="input-settings-import-json" accept="application/json,.json" class="hidden" />
          </label>
        </div>
      `})}function Hi(t=""){const n=!!e.sessionToken;return he({label:"\u0110\u1ED3ng b\u1ED9 d\u1EEF li\u1EC7u m\xE1y ch\u1EE7",desc:n?"":"C\u1EA7n \u0111\u0103ng nh\u1EADp t\xE0i kho\u1EA3n l\u1EDBp h\u1ECDc \u0111\u1EC3 \u0111\u1ED3ng b\u1ED9 \u0111\xE1m m\xE2y.",metaExtra:t,controlHtml:`
        <button type="button" id="btn-settings-sync-now" class="settings-pill-btn" ${n?"":"disabled"}>
          \u0110\u1ED3ng b\u1ED9 ngay
        </button>
      `})}function _a(t="",n=!0){return he({label:"Kh\xF4i ph\u1EE5c c\xE0i \u0111\u1EB7t m\u1EB7c \u0111\u1ECBnh",metaExtra:t,controlHtml:`
        <button type="button" ${n?'id="btn-settings-reset-prefs"':""} data-reset-prefs="1" class="settings-pill-btn">
          \u0110\u1EB7t l\u1EA1i
        </button>
      `})}function oo(t){return`
      <div class="settings-detail-stack">
        <div class="settings-group-card">
          ${Ai(t)}
          ${Mi(t)}
          ${Na(t.userSettings)}
        </div>
      </div>
    `}function co(t){return`
      <div class="settings-detail-stack">
        <div class="settings-group-card">
          ${Li(t)}
          ${t.currentUser?Bi(t):""}
          ${Na(t.userSettings)}
          ${Ni(t)}
        </div>
      </div>
    `}function lo(t){return`
      <div class="settings-detail-stack">
        <div class="settings-group-card">
          ${_i(t)}
          ${Di(t)}
        </div>
      </div>
    `}function uo(t){return`
      <div class="settings-detail-stack">
        <div class="settings-group-card">
          ${Ui(t)}
          ${ji(t)}
        </div>
      </div>
    `}function mo(t){const{currentUser:n,accountSub:a}=t;if(!n)return`
        <div class="settings-detail-stack">
          <div class="settings-group-card settings-form-card text-center space-y-2.5">
            <div class="text-sm font-extrabold text-ink-navy font-display">B\u1EA1n \u0111ang \u1EDF ch\u1EBF \u0111\u1ED9 Kh\xE1ch</div>
            <p class="text-xs text-ink-muted max-w-sm mx-auto leading-relaxed">
              \u0110\u0103ng nh\u1EADp t\xE0i kho\u1EA3n \u0111\u1EC3 xem v\xE0 ch\u1EC9nh s\u1EEDa th\xF4ng tin c\xE1 nh\xE2n, \u1EA3nh \u0111\u1EA1i di\u1EC7n v\xE0 m\u1EADt kh\u1EA9u.
            </p>
            <div class="pt-1">
              <button type="button" data-settings-goto-login="1" class="btn-cobalt px-4 py-2 rounded-full text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer">
                ${$.login} <span>\u0110\u0103ng nh\u1EADp t\xE0i kho\u1EA3n</span>
              </button>
            </div>
          </div>
        </div>
      `;const i=La(n)||{name:n.name||"",avatarUrl:n.avatarUrl||"",email:n.email||"",dob:n.dob||"",gender:n.gender||"",province:n.province||"",phone:n.phone||"",facebook:n.facebook||"",school:n.school||"",bio:n.bio||""},s=Ct(i.name||n.code||"HS"),r=i.avatarUrl?`<img src="${l(i.avatarUrl)}" alt="\u1EA2nh \u0111\u1EA1i di\u1EC7n c\u1EE7a ${l(i.name||a)}" class="profile-avatar-img" />`:`<span class="profile-avatar-initials" aria-hidden="true">${l(s)}</span>`,o=so.map(h=>{const f=i.province===h?" selected":"";return`<option value="${l(h)}"${f}>${l(h)}</option>`}).join(""),d=i.gender==="male",u=i.gender==="female",m=i.email||a;return`
      <form id="settings-account-form" class="profile-form-shell" novalidate>
        <div class="profile-hero-block">
          <div class="profile-avatar-row">
            <div id="acc-avatar-preview" class="profile-avatar-circle">
              ${r}
            </div>
            <div class="profile-avatar-actions">
              <input id="acc-avatar-input" type="file" accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp" class="sr-only" />
              <button type="button" id="btn-change-avatar" class="profile-avatar-btn cursor-pointer">
                ${$.image}
                <span>\u0110\u1ED5i \u1EA3nh \u0111\u1EA1i di\u1EC7n</span>
                ${$.chevronRight}
              </button>
              <p class="profile-avatar-hint">JPG, PNG, WEBP \u2014 t\u1ED1i \u0111a 5MB.</p>
            </div>
          </div>

          <div class="profile-identity">
            <div id="acc-profile-hero-name" class="profile-display-name">${l(i.name||a)}</div>
            <div id="acc-profile-hero-sub" class="profile-display-sub">${l(m)}</div>
          </div>
        </div>

        <div id="acc-form-feedback" class="hidden text-xs font-semibold px-3 py-2.5 rounded-xl border" role="alert"></div>

        <div class="profile-fields-card">
          <div class="profile-field">
            <label for="acc-display-name" class="profile-label">H\u1ECD v\xE0 t\xEAn</label>
            <input id="acc-display-name" type="text" required value="${l(i.name)}" placeholder="Nh\u1EADp h\u1ECD v\xE0 t\xEAn" class="profile-input" />
          </div>

          <div class="profile-field">
            <label for="acc-email" class="profile-label">Email</label>
            <input id="acc-email" type="email" value="${l(i.email)}" placeholder="Nh\u1EADp \u0111\u1ECBa ch\u1EC9 email" class="profile-input" />
          </div>

          <div class="profile-field">
            <label for="acc-dob" class="profile-label">Ng\xE0y sinh</label>
            <div class="profile-date-wrap">
              <input id="acc-dob" type="date" value="${l(i.dob)}" aria-label="Ng\xE0y sinh" class="profile-input profile-date-input" />
              <button type="button" id="btn-acc-dob-picker" class="profile-date-icon" aria-label="Ch\u1ECDn ng\xE0y sinh" tabindex="-1">
                ${$.calendar}
              </button>
            </div>
          </div>

          <div class="profile-field">
            <span id="acc-gender-label" class="profile-label">Gi\u1EDBi t\xEDnh</span>
            <div class="profile-radio-group" role="radiogroup" aria-labelledby="acc-gender-label">
              <label for="acc-gender-male" class="profile-radio-option">
                <input id="acc-gender-male" type="radio" name="acc-gender" value="male" class="sr-only" ${d?"checked":""} />
                <span class="profile-radio-circle" aria-hidden="true"></span>
                <span class="profile-radio-text">Nam</span>
              </label>
              <label for="acc-gender-female" class="profile-radio-option">
                <input id="acc-gender-female" type="radio" name="acc-gender" value="female" class="sr-only" ${u?"checked":""} />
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
                ${o}
              </select>
              <span class="profile-select-chevron" aria-hidden="true">${$.chevronRight}</span>
            </div>
          </div>

          <div class="profile-field">
            <label for="acc-phone" class="profile-label">S\u1ED1 \u0111i\u1EC7n tho\u1EA1i</label>
            <input id="acc-phone" type="tel" value="${l(i.phone)}" placeholder="Nh\u1EADp s\u1ED1 \u0111i\u1EC7n tho\u1EA1i" class="profile-input" />
          </div>

          <div class="profile-field">
            <label for="acc-facebook" class="profile-label">Facebook</label>
            <input id="acc-facebook" type="text" value="${l(i.facebook)}" placeholder="facebook.com/..." class="profile-input" />
          </div>

          <div class="profile-field">
            <label for="acc-school" class="profile-label">Tr\u01B0\u1EDDng h\u1ECDc</label>
            <input id="acc-school" type="text" value="${l(i.school)}" placeholder="Nh\u1EADp tr\u01B0\u1EDDng h\u1ECDc" class="profile-input" />
          </div>

          <div class="profile-field">
            <label for="acc-bio" class="profile-label">Gi\u1EDBi thi\u1EC7u b\u1EA3n th\xE2n</label>
            <textarea id="acc-bio" rows="4" maxlength="500" placeholder="Vi\u1EBFt v\xE0i d\xF2ng gi\u1EDBi thi\u1EC7u b\u1EA3n th\xE2n" class="profile-textarea">${l(i.bio)}</textarea>
          </div>
        </div>

        <details class="profile-pw-details">
          <summary class="profile-pw-summary">
            <span>\u0110\u1ED5i m\u1EADt kh\u1EA9u (kh\xF4ng b\u1EAFt bu\u1ED9c)</span>
            <span class="profile-pw-chevron" aria-hidden="true">${$.chevronRight}</span>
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
    `}function po(t){if(!t.isTeacherOwner||!e.data)return Fi(t);const n=e.data.classInfo||{},a=Le();return`
      <div class="settings-detail-stack">
        <div class="settings-group-card">
          ${he({label:"Danh s\xE1ch l\u1EDBp \u0111ang d\u1EA1y",controlHtml:`<span class="settings-badge">${l(a.join(", ")||"Ch\u01B0a c\xF3 l\u1EDBp")}</span>`})}
        </div>

        <div class="settings-group-label">Th\xF4ng tin kh\xF3a h\u1ECDc &amp; L\u1ECBch gi\u1EA3ng</div>
        <form id="settings-class-info-form" class="settings-group-card settings-form-card space-y-3">
          <div class="grid grid-cols-1 gap-2.5">
            <div>
              <label for="sys-class-name" class="block text-xs font-bold text-ink-navy mb-1">T\xEAn h\u1EC7 th\u1ED1ng / Kh\xF3a h\u1ECDc ch\xEDnh</label>
              <input id="sys-class-name" type="text" required value="${l(n.className||"L\u1EDBp Ti\u1EBFng Anh THPT - C\xF4 Mai Hu\u1EF3nh")}" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-sky-500" />
            </div>
            <div>
              <label for="sys-class-schedule" class="block text-xs font-bold text-ink-navy mb-1">L\u1ECBch h\u1ECDc &amp; Ghi ch\xFA chung</label>
              <input id="sys-class-schedule" type="text" value="${l(n.schedule||"")}" placeholder="VD: Th\u1EE9 2 - 4 - 6 (18:00 - 19:30)" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-sky-500" />
            </div>
          </div>
          <div class="flex justify-end">
            <button type="submit" class="btn-cobalt px-4 py-2 text-xs font-bold cursor-pointer">L\u01B0u th\xF4ng tin l\u1EDBp h\u1ECDc</button>
          </div>
        </form>
      </div>
    `}function Fi(t){return`
      <div class="settings-detail-stack">
        ${t.isTeacherOwner&&e.data?`
        <div class="settings-group-label">Sao l\u01B0u d\u1EEF li\u1EC7u</div>
        <div class="settings-group-card">
          ${Pi()}
        </div>
      `:""}

        <div class="settings-group-label">\u0110\u1ED3ng b\u1ED9 &amp; M\u1EB7c \u0111\u1ECBnh</div>
        <div class="settings-group-card">
          ${Hi()}
          ${_a("",!0)}
        </div>
      </div>
    `}function ho(){return`
      <div class="settings-detail-stack">
        <div class="settings-group-label">M\u1EB9o s\u1EED d\u1EE5ng nhanh</div>
        <div class="settings-group-card">
          ${he({label:"\u0110\u1ED5i m\xE0u &amp; Ch\u1EBF \u0111\u1ED9 n\u1EC1n",desc:"Chuy\u1EC3n N\u1EC1n s\xE1ng / N\u1EC1n t\u1ED1i v\xE0 ch\u1ECDn gam m\xE0u Xanh \u0110\u1EA1i D\u01B0\u01A1ng, Ng\u1ECDc L\u1EE5c B\u1EA3o ho\u1EB7c H\u1ED3ng Ng\u1ECDc d\u1ECBu m\u1EAFt."})}
          ${he({label:"Luy\u1EC7n nghe &amp; Ph\xF2ng thi",desc:"T\xF9y ch\u1EC9nh gi\u1ECDng \u0111\u1ECDc Anh-M\u1EF9 / Anh-Anh, t\u1ED1c \u0111\u1ED9 ph\xE1t v\xE0 b\u1EADt t\u1EF1 chuy\u1EC3n c\xE2u khi l\xE0m tr\u1EAFc nghi\u1EC7m."})}
          ${he({label:"H\u1ED7 tr\u1EE3 t\xE0i kho\u1EA3n l\u1EDBp h\u1ECDc",desc:'Khi c\u1EA7n th\xEAm email v\xE0o l\u1EDBp, xin m\xE3 tham gia ho\u1EB7c \u0111\u1ED5i th\xF4ng tin h\u1ECDc sinh, h\xE3y nh\u1EAFn tr\u1EF1c ti\u1EBFp C\xF4 Mai Hu\u1EF3nh qua email <a href="mailto:huynhmai.edu@gmail.com" class="font-bold underline" style="color: var(--color-accent);">huynhmai.edu@gmail.com</a> \u0111\u1EC3 \u0111\u01B0\u1EE3c h\u1ED7 tr\u1EE3.'})}
        </div>

        <div class="settings-group-label">Kh\xF4i ph\u1EE5c nhanh</div>
        <div class="settings-group-card">
          ${_a("",!1)}
        </div>
      </div>
    `}function fo(){return`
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
    `}function go(t){return[{id:"colorMode",section:"appearance",sectionLabel:pe.appearance,keywords:"che do nen sang toi dark light mode giao dien mau sac",visible:!0,render:a=>Ai(a)},{id:"theme",section:"appearance",sectionLabel:pe.appearance,keywords:"gam mau chu dao theme cobalt emerald crimson xanh dai duong ngoc luc bao hong ngoc",visible:!0,render:a=>Mi(a)},{id:"fontScale",section:"display",sectionLabel:pe.display,keywords:"co chu hien thi font scale zoom kich thuoc 100 106 112 lon nho",visible:!0,render:a=>Li(a)},{id:"sidebarDefault",section:"display",sectionLabel:pe.display,keywords:"thanh menu trai sidebar thu gon mo rong bo cuc",visible:!!t.currentUser,render:a=>Bi(a)},{id:"workspaceBg",section:"appearance",sectionLabel:pe.appearance,keywords:"nen doi co anh mac dinh giao dien workspace trong lop hoc solid image",visible:!0,render:a=>Na(a.userSettings)},{id:"reducedMotion",section:"display",sectionLabel:pe.display,keywords:"giam hieu ung dong chuyen dong animation reduced motion",visible:!0,render:a=>Ni(a)},{id:"ttsAccent",section:"audio",sectionLabel:pe.audio,keywords:"giong doc tieng anh anh my anh anh nghe thu dung phat am tts audio en-us en-gb",visible:!0,render:a=>_i(a)},{id:"ttsRate",section:"audio",sectionLabel:pe.audio,keywords:"toc do doc am thanh giong noi speed rate 0.6 0.8 1.0 1.3 1.6",visible:!0,render:a=>Di(a)},{id:"examAutoAdvance",section:"exam",sectionLabel:pe.exam,keywords:"tu chuyen cau khi chon dap an phong thi trac nghiem luyen de auto advance",visible:!!t.currentUser,render:a=>Ui(a)},{id:"examConfirmSubmit",section:"exam",sectionLabel:pe.exam,keywords:"xac nhan neu con cau bo trong nop bai phong thi canh bao",visible:!!t.currentUser,render:a=>ji(a)},{id:"accountProfile",section:"account",sectionLabel:pe.account,keywords:"thong tin ca nhan anh dai dien avatar ho ten email ngay sinh gioi tinh tinh thanh pho so dien thoai facebook truong hoc gioi thieu ban than ho so mat khau password",visible:!!t.currentUser,render:()=>`
          <button type="button" data-jump-section="account" class="settings-search-jump">
            <span class="settings-option-text">
              <span class="settings-option-label">Th\xF4ng tin c\xE1 nh\xE2n &amp; \u0110\u1ED5i m\u1EADt kh\u1EA9u</span>
              <span class="settings-option-desc">C\u1EADp nh\u1EADt \u1EA3nh \u0111\u1EA1i di\u1EC7n, th\xF4ng tin c\xE1 nh\xE2n, gi\u1EDBi thi\u1EC7u v\xE0 m\u1EADt kh\u1EA9u.</span>
            </span>
            <span class="settings-row-chevron" aria-hidden="true">${$.chevronRight}</span>
          </button>
        `},{id:"classInfo",section:"classinfo",sectionLabel:pe.classinfo,keywords:"lop hoc lich giang ten he thong khoa hoc ghi chu giao vien",visible:!!(t.isTeacherOwner&&e.data),render:()=>`
          <button type="button" data-jump-section="classinfo" class="settings-search-jump">
            <span class="settings-option-text">
              <span class="settings-option-label">Th\xF4ng tin l\u1EDBp h\u1ECDc &amp; L\u1ECBch gi\u1EA3ng</span>
              <span class="settings-option-desc">Ch\u1EC9nh t\xEAn kh\xF3a h\u1ECDc v\xE0 ghi ch\xFA l\u1ECBch h\u1ECDc hi\u1EC3n th\u1ECB cho l\u1EDBp.</span>
            </span>
            <span class="settings-row-chevron" aria-hidden="true">${$.chevronRight}</span>
          </button>
        `},{id:"backupJson",section:"data",sectionLabel:pe.data,keywords:"tep sao luu toan he thong xuat khoi phuc json backup restore du lieu",visible:!!(t.isTeacherOwner&&e.data),render:()=>Pi()},{id:"syncNow",section:"data",sectionLabel:pe.data,keywords:"dong bo du lieu may chu sync ngay cap nhat server",visible:!0,render:()=>Hi()},{id:"resetPrefs",section:"data",sectionLabel:pe.data,keywords:"khoi phuc cai dat mac dinh dat lai reset",visible:!0,render:()=>_a("",!0)},{id:"guideHelp",section:"guide",sectionLabel:pe.guide,keywords:"huong dan tro giup bao loi ho tro meo su dung",visible:!0,render:()=>`
          <button type="button" data-jump-section="guide" class="settings-search-jump">
            <span class="settings-option-text">
              <span class="settings-option-label">H\u01B0\u1EDBng d\u1EABn &amp; Tr\u1EE3 gi\xFAp</span>
              <span class="settings-option-desc">Xem m\u1EB9o d\xF9ng nhanh v\xE0 th\xF4ng tin li\xEAn h\u1EC7 h\u1ED7 tr\u1EE3 t\xE0i kho\u1EA3n.</span>
            </span>
            <span class="settings-row-chevron" aria-hidden="true">${$.chevronRight}</span>
          </button>
        `}].filter(a=>a.visible)}function bo(t,n){const i=Ti(n).split(/\s+/).filter(Boolean),r=go(t).filter(u=>{if(i.length===0)return!0;const m=Ti(`${u.sectionLabel} ${u.keywords}`);return i.every(h=>m.includes(h))});if(r.length===0)return`
        <div class="settings-detail-stack">
          <div class="settings-group-card">
            <div class="settings-empty-state">
              <div class="text-sm font-bold text-ink-navy mb-1">Kh\xF4ng t\xECm th\u1EA5y c\xE0i \u0111\u1EB7t ph\xF9 h\u1EE3p</div>
              <p class="text-xs text-ink-muted">Th\u1EED t\u1EEB kh\xF3a kh\xE1c nh\u01B0: n\u1EC1n t\u1ED1i, m\xE0u s\u1EAFc, c\u1EE1 ch\u1EEF, gi\u1ECDng \u0111\u1ECDc, m\u1EADt kh\u1EA9u, \u0111\u1ED3ng b\u1ED9...</p>
            </div>
          </div>
        </div>
      `;const o=[],d=new Map;return r.forEach(u=>{if(!d.has(u.section)){const m={section:u.section,sectionLabel:u.sectionLabel,items:[]};d.set(u.section,m),o.push(m)}d.get(u.section).items.push(u)}),`
      <div class="settings-detail-stack">
        <div class="settings-group-label">T\xECm th\u1EA5y ${r.length} m\u1EE5c</div>
        ${o.map(u=>`
            <div class="settings-search-meta">${l(u.sectionLabel)}</div>
            <div class="settings-group-card">
              ${u.items.map(m=>m.render(t)).join("")}
            </div>
          `).join("")}
      </div>
    `}function vo(t){const{isTeacherOwner:n,currentUser:a,accountName:i,accountSub:s,colorModeLabel:r,themeShortLabel:o,fontScaleLabel:d,accentLabel:u,userSettings:m,examSummary:h}=t,f=La(a),x=f?.avatarUrl?`<img src="${l(f.avatarUrl)}" alt="" class="settings-menu-avatar" />`:$.userOutline,b=a?`${f?.name||i} \xB7 ${f?.email||s}`:"Ch\u1EBF \u0111\u1ED9 Kh\xE1ch \xB7 Ch\u01B0a \u0111\u0103ng nh\u1EADp",k=[];return a&&k.push({id:"account",title:"Th\xF4ng tin c\xE1 nh\xE2n",sub:b,subClass:"settings-row-sub-email",value:"",icon:x}),k.push({id:"appearance",title:"Giao di\u1EC7n & M\xE0u s\u1EAFc",sub:"",value:`${r} \xB7 ${o}`,icon:$.palette},{id:"display",title:"Hi\u1EC3n th\u1ECB & B\u1ED1 c\u1EE5c",sub:"",value:d,icon:$.sliders},{id:"audio",title:"\xC2m thanh & Gi\u1ECDng \u0111\u1ECDc",sub:"",value:`${u} \xB7 ${qn(Dt(m.ttsRate))}`,icon:$.volume}),a&&k.push({id:"exam",title:"Ph\xF2ng thi Tr\u1EAFc nghi\u1EC7m",sub:"",value:h,icon:$.exam}),n&&e.data&&k.push({id:"classinfo",title:"L\u1EDBp h\u1ECDc & L\u1ECBch gi\u1EA3ng",sub:"",value:`${Le().length} l\u1EDBp`,icon:$.users}),k.push({id:"data",title:"Sao l\u01B0u & \u0110\u1ED3ng b\u1ED9",sub:"",value:e.sessionToken?"K\u1EBFt n\u1ED1i":"Ngo\u1EA1i tuy\u1EBFn",icon:$.database},{id:"legal",title:"Ch\xEDnh s\xE1ch & \u0110i\u1EC1u kho\u1EA3n",sub:"",value:"",icon:$.lock},{id:"guide",title:"H\u01B0\u1EDBng d\u1EABn & Tr\u1EE3 gi\xFAp",sub:"",value:"",icon:$.helpCircle,accentLink:!0}),k}function Da(t){const n=!!(e.settingsSearch||"").trim();return vo(t).map(a=>{const i=!n&&e.settingsSection===a.id;return`
          <button
            type="button"
            data-settings-section="${a.id}"
            class="settings-menu-row ${i?"is-active":""} ${a.accentLink?"is-accent-link":""}"
            aria-current="${i?"page":"false"}"
          >
            <span class="settings-row-icon" aria-hidden="true">${a.icon}</span>
            <span class="settings-row-main">
              <span class="settings-row-title">${l(a.title)}</span>
              ${a.sub?`<span class="settings-row-sub ${a.subClass||""}">${l(a.sub)}</span>`:""}
            </span>
            ${a.value?`<span class="settings-row-value">${l(a.value)}</span>`:""}
            <span class="settings-row-chevron" aria-hidden="true">${$.chevronRight}</span>
          </button>
        `}).join("")}function yo(t){const n=e.settingsSearch||"",a=!!n.trim(),i=t.currentUser?`<button type="button" id="btn-settings-logout" class="settings-logout-card">${$.logout}<span>\u0110\u0103ng xu\u1EA5t</span></button>`:`<button type="button" id="btn-settings-goto-login" class="settings-logout-card settings-login-card">${$.login}<span>\u0110\u0103ng nh\u1EADp t\xE0i kho\u1EA3n</span></button>`;return`
      <aside id="settings-nav-pane" class="settings-nav-pane" aria-label="Danh m\u1EE5c c\xE0i \u0111\u1EB7t">
        <div class="settings-search-wrap">
          <div class="settings-search-pill">
            <span class="settings-search-icon" aria-hidden="true">${$.search}</span>
            <input
              id="settings-search-input"
              class="settings-search-input"
              type="search"
              value="${l(n)}"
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
          ${Da(t)}
        </div>
        ${i}
      </aside>
    `}function Ua(t){const n=(e.settingsSearch||"").trim(),a=n.length>0,i=Ht(e.settingsSection,t.isTeacherOwner)||"appearance",s=a?"K\u1EBFt qu\u1EA3 t\xECm ki\u1EBFm":pe[i]||"C\xE0i \u0111\u1EB7t";let r="";return a?r=bo(t,n):i==="account"?r=mo(t):i==="display"?r=co(t):i==="audio"?r=lo(t):i==="exam"?r=uo(t):i==="classinfo"?r=po(t):i==="data"?r=Fi(t):i==="legal"?r=fo():i==="guide"?r=ho():r=oo(t),`
      <div class="settings-subpage-bar">
        <button type="button" id="btn-settings-back" class="settings-back-btn" aria-label="Quay l\u1EA1i danh s\xE1ch c\xE0i \u0111\u1EB7t">
          ${$.backArrow}
        </button>
        <h4 class="settings-subpage-title">${l(s)}</h4>
      </div>
      ${r}
    `}function ja(){const t=document.getElementById("settings-shell"),n=document.getElementById("settings-detail-pane");if(!t||!n)return;const a=Ba(),i=!!(e.settingsSearch||"").trim();t.classList.toggle("is-searching",i);const s=document.getElementById("btn-settings-search-clear");s&&s.classList.toggle("hidden",!i);const r=document.getElementById("settings-menu-card");r&&(r.innerHTML=Da(a),Pa()),n.innerHTML=Ua(a),Ha(a)}function ue(){const t=document.getElementById("settings-shell"),n=document.getElementById("settings-detail-pane");if(!t||!n){it(null,{preserveUi:!0});return}const a=Ba(),i=Ht(e.settingsSection,a.isTeacherOwner)||"appearance";e.settingsSection=i;const s=!!(e.settingsSearch||"").trim(),r=e.settingsMobileView==="detail";t.classList.toggle("is-mobile-list",!r),t.classList.toggle("is-mobile-detail",r),t.classList.toggle("is-searching",s);const o=document.getElementById("btn-settings-search-clear");o&&o.classList.toggle("hidden",!s);const d=document.getElementById("settings-menu-card");d&&(d.innerHTML=Da(a),Pa()),n.innerHTML=Ua(a),n.scrollTop=0,Ha(a)}function xo(){const t=document.getElementById("settings-search-input");t&&(t.addEventListener("input",()=>{e.settingsSearch=t.value||"",ja()}),t.addEventListener("keydown",s=>{s.key==="Escape"&&e.settingsSearch&&(s.stopPropagation(),e.settingsSearch="",t.value="",ja())}));const n=document.getElementById("btn-settings-search-clear");n&&n.addEventListener("click",()=>{e.settingsSearch="",t&&(t.value="",t.focus()),ja()});const a=document.getElementById("btn-settings-goto-login");a&&a.addEventListener("click",()=>{ie(),ui()});const i=document.getElementById("btn-settings-logout");i&&i.addEventListener("click",()=>{Ae({title:"\u0110\u0103ng xu\u1EA5t kh\u1ECFi t\xE0i kho\u1EA3n?",message:"Em c\xF3 ch\u1EAFc mu\u1ED1n \u0111\u0103ng xu\u1EA5t kh\u1ECFi phi\xEAn h\u1ECDc hi\u1EC7n t\u1EA1i kh\xF4ng?",confirmLabel:"\u0110\u0103ng xu\u1EA5t",danger:!0,onConfirm:async()=>{ie(),await Ss()},onCancel:()=>it(e.settingsSection||"account")})})}function Pa(){document.querySelectorAll("#settings-menu-card [data-settings-section]").forEach(t=>{t.addEventListener("click",()=>{const n=t.getAttribute("data-settings-section"),a=Ht(n,at());if(a){if(e.settingsSearch){e.settingsSearch="";const i=document.getElementById("settings-search-input");i&&(i.value="")}e.settingsSection=a,e.settingsMobileView="detail",ue()}})})}function ko(t,{onConfirm:n,onError:a}={}){const i=new FileReader;i.onerror=()=>{typeof a=="function"&&a("Kh\xF4ng th\u1EC3 \u0111\u1ECDc t\u1EC7p \u1EA3nh t\u1EEB thi\u1EBFt b\u1ECB.")},i.onload=()=>{const s=String(i.result||"");if(!s.startsWith("data:image/")){typeof a=="function"&&a("Ch\u1EC9 h\u1ED7 tr\u1EE3 \u1EA3nh \u0111\u1ECBnh d\u1EA1ng JPG, PNG ho\u1EB7c WEBP.");return}const r=document.getElementById("avatar-crop-overlay");r&&r.remove();const o=document.createElement("div");o.id="avatar-crop-overlay",o.className="avatar-crop-overlay",o.setAttribute("role","dialog"),o.setAttribute("aria-modal","true"),o.setAttribute("aria-label","C\u1EADp nh\u1EADt \u1EA3nh \u0111\u1EA1i di\u1EC7n"),o.innerHTML=`
        <header class="avatar-crop-header">
          <button type="button" id="btn-avatar-crop-cancel" class="avatar-crop-top-btn cursor-pointer" aria-label="Quay l\u1EA1i">
            ${$.backArrow}
          </button>
          <h3 class="avatar-crop-title">C\u1EADp nh\u1EADt \u1EA3nh \u0111\u1EA1i di\u1EC7n</h3>
          <button type="button" id="btn-avatar-crop-top-ok" class="avatar-crop-top-btn cursor-pointer" aria-label="X\xE1c nh\u1EADn \u1EA3nh \u0111\u1EA1i di\u1EC7n" title="X\xE1c nh\u1EADn">
            ${$.check}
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
      `,document.body.appendChild(o);const d=document.getElementById("avatar-crop-stage"),u=document.getElementById("avatar-crop-img"),m=document.getElementById("avatar-crop-zoom"),h=document.getElementById("btn-avatar-crop-confirm"),f=document.getElementById("btn-avatar-crop-top-ok"),x=document.getElementById("btn-avatar-crop-cancel"),b=document.getElementById("btn-avatar-crop-cancel-bottom"),k=document.getElementById("btn-avatar-zoom-out"),S=document.getElementById("btn-avatar-zoom-in");let g=1,A=0,N=0,L=!1,B=0,v=0,E=0,w=0;const D=()=>{const V=d&&d.clientWidth||300,R=u?.naturalWidth||1,F=u?.naturalHeight||1,P=Math.max(V/R,V/F)*g,j=R*P,q=F*P,G=Math.max(0,(j-V)/2),J=Math.max(0,(q-V)/2);return{s:V,w:R,h:F,scale:P,dispW:j,dispH:q,maxOffX:G,maxOffY:J}},M=()=>{if(!u)return;const{dispW:V,dispH:R,maxOffX:F,maxOffY:z}=D();A=Math.max(-F,Math.min(F,A)),N=Math.max(-z,Math.min(z,N)),u.style.width=`${V}px`,u.style.height=`${R}px`,u.style.transform=`translate(calc(-50% + ${A}px), calc(-50% + ${N}px))`};if(u.complete&&u.naturalWidth>0?M():u.onload=M,m&&m.addEventListener("input",()=>{g=Math.max(1,Math.min(3,parseFloat(m.value)||1)),M()}),k&&m&&k.addEventListener("click",()=>{g=Math.max(1,Number((g-.2).toFixed(2))),m.value=String(g),M()}),S&&m&&S.addEventListener("click",()=>{g=Math.min(3,Number((g+.2).toFixed(2))),m.value=String(g),M()}),d){d.addEventListener("pointerdown",R=>{L=!0,B=R.clientX,v=R.clientY,E=A,w=N;try{d.setPointerCapture(R.pointerId)}catch{}}),d.addEventListener("pointermove",R=>{L&&(A=E+(R.clientX-B),N=w+(R.clientY-v),M())});const V=()=>{L=!1};d.addEventListener("pointerup",V),d.addEventListener("pointercancel",V)}const H=()=>o.remove();x&&x.addEventListener("click",H),b&&b.addEventListener("click",H);const W=async()=>{if(!u||!u.naturalWidth)return;const{s:V,scale:R,dispW:F,dispH:z}=D(),P=(F-V)/2-A,j=(z-V)/2-N,q=Math.max(0,P/R),G=Math.max(0,j/R),J=Math.min(u.naturalWidth-q,V/R),ae=Math.min(u.naturalHeight-G,V/R),re=document.createElement("canvas");re.width=512,re.height=512,re.getContext("2d").drawImage(u,q,G,J,ae,0,0,512,512);const oe=re.toDataURL("image/png");h&&(h.disabled=!0,h.textContent="\u0110ang t\u1EA3i \u1EA3nh..."),f&&(f.disabled=!0);try{typeof n=="function"&&await n(oe,"avatar.png"),H()}catch(ce){h&&(h.disabled=!1,h.textContent="L\u01B0u \u1EA3nh \u0111\u1EA1i di\u1EC7n"),f&&(f.disabled=!1),typeof a=="function"&&a(ce?.message||"Kh\xF4ng th\u1EC3 t\u1EA3i \u1EA3nh \u0111\u1EA1i di\u1EC7n l\xEAn.")}};h&&h.addEventListener("click",W),f&&f.addEventListener("click",W)},i.readAsDataURL(t)}function Ha(t){const{isTeacherOwner:n}=t,a=document.getElementById("settings-detail-pane");if(!a)return;const i=document.getElementById("btn-settings-back");i&&i.addEventListener("click",()=>{if((e.settingsSearch||"").trim()){e.settingsSearch="";const v=document.getElementById("settings-search-input");v&&(v.value="")}e.settingsMobileView="list",ue()}),a.querySelectorAll("[data-jump-section]").forEach(v=>{v.addEventListener("click",()=>{const E=Ht(v.getAttribute("data-jump-section"),at());if(!E)return;e.settingsSearch="";const w=document.getElementById("settings-search-input");w&&(w.value=""),e.settingsSection=E,e.settingsMobileView="detail",ue()})}),a.querySelectorAll("[data-settings-goto-login]").forEach(v=>{v.addEventListener("click",()=>{ie(),ui()})}),a.querySelectorAll("[data-choose-theme]").forEach(v=>{v.addEventListener("click",()=>{const E=v.getAttribute("data-choose-theme");E&&Ii(E,{reopenModal:!0})})}),a.querySelectorAll("[data-save-class-default]").forEach(v=>{v.addEventListener("click",async()=>{if(!n||!e.data)return;const E=v.getAttribute("data-save-class-default");if(!be(E))return;if(v.disabled=!0,e.data.classInfo=e.data.classInfo||{},e.data.classInfo.defaultTheme=E,await Ie()){const D=bt.find(M=>M.id===E);U(`\u0110\xE3 \u0111\u1EB7t "${D?D.name:E}" l\xE0m gam m\xE0u m\u1EB7c \u0111\u1ECBnh cho c\u1EA3 l\u1EDBp.`,"success"),ue()}else v.disabled=!1})}),a.querySelectorAll("[data-set-color-mode]").forEach(v=>{v.addEventListener("click",()=>{const E=v.getAttribute("data-set-color-mode")==="dark"?"dark":"light";Ce({colorMode:E}),T(),U(E==="dark"?"\u0110\xE3 b\u1EADt giao di\u1EC7n N\u1EC1n t\u1ED1i d\u1ECBu m\u1EAFt.":"\u0110\xE3 chuy\u1EC3n v\u1EC1 giao di\u1EC7n N\u1EC1n s\xE1ng.","success"),ue()})}),a.querySelectorAll("[data-set-font-scale]").forEach(v=>{v.addEventListener("click",()=>{const E=v.getAttribute("data-set-font-scale");Ce({fontScale:E}),U("\u0110\xE3 c\u1EADp nh\u1EADt c\u1EE1 ch\u1EEF hi\u1EC3n th\u1ECB.","success"),ue()})}),a.querySelectorAll("[data-set-sidebar-default]").forEach(v=>{v.addEventListener("click",()=>{const E=v.getAttribute("data-set-sidebar-default")==="1";Ce({sidebarDefaultExpanded:E}),e.sidebarExpanded=E,T(),U(E?"\u0110\xE3 chuy\u1EC3n thanh \u0111i\u1EC1u h\u01B0\u1EDBng sang ch\u1EBF \u0111\u1ED9 M\u1EDF r\u1ED9ng.":"\u0110\xE3 thu g\u1ECDn thanh \u0111i\u1EC1u h\u01B0\u1EDBng.","info"),ue()})});const s=document.getElementById("toggle-workspace-bg");s&&s.addEventListener("click",()=>{const v=le().workspaceBgEnabled===!1;Ce({workspaceBgEnabled:v}),U(v?"\u0110\xE3 b\u1EADt n\u1EC1n \u1EA3nh trong l\u1EDBp h\u1ECDc":"\u0110\xE3 t\u1EAFt n\u1EC1n \u1EA3nh \u2014 d\xF9ng n\u1EC1n m\xE0u tr\u01A1n m\u1EB7c \u0111\u1ECBnh","info"),ue()});const r=document.getElementById("toggle-reduced-motion");r&&r.addEventListener("click",()=>{const v=!le().reducedMotion;Ce({reducedMotion:v}),U(v?"\u0110\xE3 b\u1EADt ch\u1EBF \u0111\u1ED9 gi\u1EA3m chuy\u1EC3n \u0111\u1ED9ng.":"\u0110\xE3 b\u1EADt l\u1EA1i \u0111\u1EA7y \u0111\u1EE7 hi\u1EC7u \u1EE9ng chuy\u1EC3n \u0111\u1ED9ng.","info"),ue()}),a.querySelectorAll("[data-set-tts-accent]").forEach(v=>{v.addEventListener("click",()=>{const E=v.getAttribute("data-set-tts-accent")==="en-GB"?"en-GB":"en-US",w=!!(C.speechSynthesis?.speaking||e.speechState.playing);Ce({ttsAccent:E}),U(`\u0110\xE3 ch\u1ECDn gi\u1ECDng \u0111\u1ECDc ${E==="en-GB"?"Anh - Anh":"Anh - M\u1EF9"}.`,"success"),ue(),w&&Ft(e.speechState.lastText||"Welcome to Ms. Mai Huynh English class. Listen carefully and choose the best answer.")})}),a.querySelectorAll("[data-set-tts-rate]").forEach(v=>{v.addEventListener("click",()=>{const E=Dt(v.getAttribute("data-set-tts-rate")),w=!!(C.speechSynthesis?.speaking||e.speechState.playing);Ce({ttsRate:E}),wo(E),U(`\u0110\xE3 ch\u1EC9nh t\u1ED1c \u0111\u1ED9 \u0111\u1ECDc ${qn(E)}.`,"success"),ue(),w&&Ft(e.speechState.lastText||"Welcome to Ms. Mai Huynh English class. Listen carefully and choose the best answer.",E)})});const o=document.getElementById("btn-test-tts");o&&o.addEventListener("click",()=>{Ft("Welcome to Ms. Mai Huynh English class. Listen carefully and choose the best answer.")});const d=document.getElementById("btn-stop-test-tts");d&&d.addEventListener("click",kt);const u=document.getElementById("toggle-exam-auto-advance");u&&u.addEventListener("click",()=>{const v=!le().examAutoAdvance;Ce({examAutoAdvance:v}),U(v?"\u0110\xE3 b\u1EADt t\u1EF1 \u0111\u1ED9ng cu\u1ED9n c\xE2u ti\u1EBFp theo.":"\u0110\xE3 t\u1EAFt t\u1EF1 \u0111\u1ED9ng cu\u1ED9n c\xE2u.","info"),ue()});const m=document.getElementById("toggle-exam-confirm-submit");m&&m.addEventListener("click",()=>{const v=!le().examConfirmSubmit;Ce({examConfirmSubmit:v}),U(v?"\u0110\xE3 b\u1EADt c\u1EA3nh b\xE1o c\xE2u b\u1ECF tr\u1ED1ng khi n\u1ED9p b\xE0i.":"\u0110\xE3 t\u1EAFt c\u1EA3nh b\xE1o c\xE2u b\u1ECF tr\u1ED1ng.","info"),ue()});const h=v=>{if(!v||!e.currentUser)return;const E=["name","avatarUrl","email","dob","gender","province","phone","facebook","school","bio"];E.forEach(M=>{Object.prototype.hasOwnProperty.call(v,M)&&(e.currentUser[M]=v[M])});const w=String(e.currentUser.code||"").trim().toUpperCase();let D=null;e.currentUser.role==="teacher"&&e.data?((!e.data.teacherAccount||typeof e.data.teacherAccount!="object")&&(e.data.teacherAccount={}),D=e.data.teacherAccount):Array.isArray(e.data?.students)&&(D=e.data.students.find(M=>String(M.code||"").trim().toUpperCase()===w)||null),D&&E.forEach(M=>{Object.prototype.hasOwnProperty.call(v,M)&&(D[M]=v[M])})},f=(v,E)=>{const w=document.getElementById("acc-form-feedback");w&&(w.textContent=v,w.className=`text-xs font-semibold px-3 py-2.5 rounded-xl border ${E?"bg-rose-50 text-rose-700 border-rose-200":"bg-emerald-50 text-emerald-700 border-emerald-200"}`)},x=document.getElementById("btn-acc-dob-picker"),b=document.getElementById("acc-dob");x&&b&&x.addEventListener("click",()=>{if(typeof b.showPicker=="function")try{b.showPicker();return}catch{}b.focus()});const k=document.getElementById("btn-change-avatar"),S=document.getElementById("acc-avatar-input");k&&S&&(k.addEventListener("click",()=>{S.click()}),S.addEventListener("change",()=>{const v=S.files?.[0];if(!v)return;const E=new Set(["image/jpeg","image/png","image/webp"]),w=ve(v.name);if(!new Set([".jpg",".jpeg",".png",".webp"]).has(w)&&!E.has(v.type)){f("Ch\u1EC9 h\u1ED7 tr\u1EE3 \u1EA3nh \u0111\u1ECBnh d\u1EA1ng JPG, PNG ho\u1EB7c WEBP.",!0),S.value="";return}if(v.size>5*1024*1024){f("\u1EA2nh \u0111\u1EA1i di\u1EC7n v\u01B0\u1EE3t qu\xE1 gi\u1EDBi h\u1EA1n t\u1ED1i \u0111a 5MB.",!0),S.value="";return}ko(v,{onError:M=>{f(M,!0),S.value=""},onConfirm:async(M,H)=>{const W=k.querySelector("span"),V=W?W.textContent:"\u0110\u1ED5i \u1EA3nh \u0111\u1EA1i di\u1EC7n";k.disabled=!0,W&&(W.textContent="\u0110ang t\u1EA3i \u1EA3nh...");try{const R=await fetch("/api/account/avatar",{method:"POST",headers:ye({"Content-Type":"application/json"}),body:JSON.stringify({filename:H||"avatar.png",dataUrl:M})}),F=await R.json();if(!R.ok||!F.ok)throw new Error(F.error||"Kh\xF4ng th\u1EC3 t\u1EA3i \u1EA3nh \u0111\u1EA1i di\u1EC7n l\xEAn.");const z=F.user||{avatarUrl:F.url};h(z);const P=document.getElementById("acc-avatar-preview");P&&(z.avatarUrl||F.url)&&(P.innerHTML=`<img src="${l(z.avatarUrl||F.url)}" alt="\u1EA2nh \u0111\u1EA1i di\u1EC7n" class="profile-avatar-img" />`),Z(),T(),U("\u0110\xE3 c\u1EADp nh\u1EADt \u1EA3nh \u0111\u1EA1i di\u1EC7n!","success"),ue()}finally{k.disabled=!1,W&&(W.textContent=V),S.value=""}}})}));const g=document.getElementById("settings-account-form");g&&g.addEventListener("submit",async v=>{v.preventDefault();const E=document.getElementById("acc-display-name"),w=document.getElementById("acc-email"),D=document.getElementById("acc-dob"),M=document.getElementById("acc-province"),H=document.getElementById("acc-phone"),W=document.getElementById("acc-facebook"),V=document.getElementById("acc-school"),R=document.getElementById("acc-bio"),F=g.querySelector('input[name="acc-gender"]:checked'),z=document.getElementById("acc-current-password"),P=document.getElementById("acc-new-password"),j=document.getElementById("acc-confirm-password"),q=document.getElementById("btn-save-account"),G=(E?.value||"").trim(),J=(w?.value||"").trim(),ae=(D?.value||"").trim(),re=F?F.value:"",Y=(M?.value||"").trim(),oe=(H?.value||"").trim(),ce=(W?.value||"").trim(),He=(V?.value||"").trim(),ht=(R?.value||"").trim(),Fe=(z?.value||"").trim(),Qe=(P?.value||"").trim(),It=(j?.value||"").trim();if(!G){f("Vui l\xF2ng nh\u1EADp h\u1ECD v\xE0 t\xEAn hi\u1EC3n th\u1ECB.",!0),E?.focus();return}if(J&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(J)){f("\u0110\u1ECBa ch\u1EC9 email ch\u01B0a \u0111\xFAng \u0111\u1ECBnh d\u1EA1ng.",!0),w?.focus();return}if(oe&&!/^[0-9+\-.\s()]{6,25}$/.test(oe)){f("S\u1ED1 \u0111i\u1EC7n tho\u1EA1i ch\u01B0a h\u1EE3p l\u1EC7 (6\u201325 k\xFD t\u1EF1 s\u1ED1).",!0),H?.focus();return}if(Qe){if(Qe.length<4){f("M\u1EADt kh\u1EA9u m\u1EDBi c\u1EA7n c\xF3 \xEDt nh\u1EA5t 4 k\xFD t\u1EF1.",!0),P?.focus();return}if(Qe!==It){f("X\xE1c nh\u1EADn m\u1EADt kh\u1EA9u m\u1EDBi ch\u01B0a kh\u1EDBp.",!0),j?.focus();return}if(!Fe){f("Vui l\xF2ng nh\u1EADp m\u1EADt kh\u1EA9u hi\u1EC7n t\u1EA1i \u0111\u1EC3 x\xE1c th\u1EF1c \u0111\u1ED5i m\u1EADt kh\u1EA9u.",!0),z?.focus();return}}q&&(q.disabled=!0,q.textContent="\u0110ang l\u01B0u...");try{const Ye=await fetch("/api/account/update",{method:"POST",headers:ye({"Content-Type":"application/json"}),body:JSON.stringify({name:G,email:J,dob:ae,gender:re,province:Y,phone:oe,facebook:ce,school:He,bio:ht,currentPassword:Fe,newPassword:Qe})}),ft=await Ye.json();if(!Ye.ok||!ft.ok){f(ft.error||"Kh\xF4ng th\u1EC3 c\u1EADp nh\u1EADt th\xF4ng tin c\xE1 nh\xE2n.",!0),q&&(q.disabled=!1,q.textContent="L\u01B0u thay \u0111\u1ED5i");return}h(ft.user||{name:G,email:J,dob:ae,gender:re,province:Y,phone:oe,facebook:ce,school:He,bio:ht}),Z(),T(),U("\u0110\xE3 l\u01B0u th\xF4ng tin c\xE1 nh\xE2n th\xE0nh c\xF4ng!","success"),ue()}catch{f("M\u1EA5t k\u1EBFt n\u1ED1i m\xE1y ch\u1EE7 khi c\u1EADp nh\u1EADt th\xF4ng tin c\xE1 nh\xE2n.",!0),q&&(q.disabled=!1,q.textContent="L\u01B0u thay \u0111\u1ED5i")}});const A=document.getElementById("settings-class-info-form");A&&A.addEventListener("submit",async v=>{if(v.preventDefault(),!n||!e.data)return;const E=(document.getElementById("sys-class-name")?.value||"").trim(),w=(document.getElementById("sys-class-schedule")?.value||"").trim();if(!E){U("Vui l\xF2ng nh\u1EADp t\xEAn l\u1EDBp h\u1ECDc.","warning");return}e.data.classInfo=e.data.classInfo||{},e.data.classInfo.className=E,e.data.classInfo.schedule=w,await Ie()&&(T(),U("\u0110\xE3 l\u01B0u th\xF4ng tin l\u1EDBp h\u1ECDc & l\u1ECBch gi\u1EA3ng d\u1EA1y.","success"),ue())});const N=document.getElementById("btn-settings-export-json");N&&N.addEventListener("click",()=>{if(!e.data)return;const v=new Date().toISOString().slice(0,10),E=new Blob([JSON.stringify(e.data,null,2)],{type:"application/json;charset=utf-8"}),w=URL.createObjectURL(E),D=document.createElement("a");D.href=w,D.download=`ms-mai-backup-${v}.json`,document.body.appendChild(D),D.click(),D.remove(),URL.revokeObjectURL(w),U(`\u0110\xE3 xu\u1EA5t file sao l\u01B0u ms-mai-backup-${v}.json`,"success")});const L=document.getElementById("input-settings-import-json");L&&L.addEventListener("change",v=>{const E=v.target.files?.[0];if(!E||!n)return;const w=new FileReader;w.onload=async()=>{try{const D=JSON.parse(String(w.result||"{}"));if(!D||typeof D!="object"||!Array.isArray(D.exams)||!Array.isArray(D.students)){U("File sao l\u01B0u kh\xF4ng \u0111\xFAng \u0111\u1ECBnh d\u1EA1ng d\u1EEF li\u1EC7u Ms. Mai Huynh.","error");return}const M=!!document.getElementById("settings-shell");Ae({title:"X\xE1c nh\u1EADn kh\xF4i ph\u1EE5c d\u1EEF li\u1EC7u",message:"Kh\xF4i ph\u1EE5c d\u1EEF li\u1EC7u t\u1EEB file n\xE0y s\u1EBD ghi \u0111\xE8 danh s\xE1ch hi\u1EC7n t\u1EA1i tr\xEAn m\xE1y ch\u1EE7. Ti\u1EBFp t\u1EE5c?",confirmLabel:"Kh\xF4i ph\u1EE5c d\u1EEF li\u1EC7u",cancelLabel:"H\u1EE7y",danger:!0,onConfirm:async()=>{e.data=D,await Ie()&&(rn(),T(),U("\u0110\xE3 kh\xF4i ph\u1EE5c to\xE0n b\u1ED9 d\u1EEF li\u1EC7u l\u1EDBp h\u1ECDc th\xE0nh c\xF4ng!","success"),M&&ue())},onCancel:()=>{M&&ue()}}),v.target.value=""}catch{U("Kh\xF4ng th\u1EC3 \u0111\u1ECDc file JSON sao l\u01B0u.","error")}},w.readAsText(E,"utf-8")});const B=document.getElementById("btn-settings-sync-now");B&&B.addEventListener("click",async()=>{if(!e.sessionToken){U("Vui l\xF2ng \u0111\u0103ng nh\u1EADp \u0111\u1EC3 \u0111\u1ED3ng b\u1ED9 d\u1EEF li\u1EC7u.","warning");return}if(B.disabled=!0,B.textContent="\u0110ang \u0111\u1ED3ng b\u1ED9...",await cn())rn(),T(),U("\u0110\xE3 \u0111\u1ED3ng b\u1ED9 d\u1EEF li\u1EC7u m\u1EDBi nh\u1EA5t t\u1EEB m\xE1y ch\u1EE7!","success"),ue();else{if(!e.sessionToken){T(),U("Phi\xEAn \u0111\u0103ng nh\u1EADp \u0111\xE3 h\u1EBFt h\u1EA1n. Vui l\xF2ng \u0111\u0103ng nh\u1EADp l\u1EA1i.","warning");return}B.disabled=!1,B.textContent="\u0110\u1ED3ng b\u1ED9 ngay",U("Kh\xF4ng th\u1EC3 \u0111\u1ED3ng b\u1ED9 d\u1EEF li\u1EC7u l\xFAc n\xE0y.","warning")}}),a.querySelectorAll("#btn-settings-reset-prefs, [data-reset-prefs]").forEach(v=>{v.addEventListener("click",()=>{const E=e.settingsSection||"guide";Ae({title:"\u0110\u1EB7t l\u1EA1i c\xE0i \u0111\u1EB7t m\u1EB7c \u0111\u1ECBnh?",message:"To\xE0n b\u1ED9 t\xF9y ch\u1EC9nh giao di\u1EC7n, c\u1EE1 ch\u1EEF, thanh menu v\xE0 gi\u1ECDng \u0111\u1ECDc tr\xEAn thi\u1EBFt b\u1ECB n\xE0y s\u1EBD \u0111\u01B0\u1EE3c kh\xF4i ph\u1EE5c v\u1EC1 m\u1EB7c \u0111\u1ECBnh.",confirmLabel:"\u0110\u1EB7t l\u1EA1i m\u1EB7c \u0111\u1ECBnh",danger:!0,onConfirm:()=>{Ce({...Oe}),e.sidebarExpanded=Oe.sidebarDefaultExpanded,e.heroBgMode="bus",e.loginBgMode="bus";const w=an(),D=e.currentUser?.code?String(e.currentUser.code).toUpperCase():"";D&&w.byUser[D]&&delete w.byUser[D];const M=!n&&be(e.data?.classInfo?.defaultTheme)?e.data.classInfo.defaultTheme:"cobalt";n?(w.userChosen=!1,zn(w),xt("crimson")):(w.activeFallback=M,w.userChosen=!1,zn(w),xt(M)),T(),it(E),U("\u0110\xE3 kh\xF4i ph\u1EE5c to\xE0n b\u1ED9 c\xE0i \u0111\u1EB7t c\xE1 nh\xE2n v\u1EC1 m\u1EB7c \u0111\u1ECBnh.","success")},onCancel:()=>it(E)})})})}function it(t=null,n={}){const a=at(),i=!!(n&&n.preserveUi),s=!t||t==="menu"||t==="1";if(s)Ht(e.settingsSection,a)||(e.settingsSection="appearance");else{const u=Ht(t,a);u&&(e.settingsSection=u)}if(i&&document.getElementById("settings-shell")){ue();return}i||(n&&(n.mobileView==="list"||n.mobileView==="detail")?e.settingsMobileView=n.mobileView:e.settingsMobileView=s?"list":"detail",n&&n.preserveSearch||(e.settingsSearch=""));const r=Ba(),o=!!(e.settingsSearch||"").trim(),d=e.settingsMobileView==="detail"?"is-mobile-detail":"is-mobile-list";Ee("C\xE0i \u0111\u1EB7t",`
        <div id="settings-shell" class="settings-modal-shell ${d} ${o?"is-searching":""}">
          ${yo(r)}
          <section id="settings-detail-pane" class="settings-detail-pane" aria-label="Chi ti\u1EBFt c\xE0i \u0111\u1EB7t">
            ${Ua(r)}
          </section>
        </div>
      `,"max-w-4xl",{panelClass:"settings-modal-panel",bodyClass:"settings-modal-body"}),xo(),Pa(),Ha(r)}function wo(t=null){if(typeof document>"u")return;const n=t!==null?Number(t):le().ttsRate,a=Number.isFinite(n)?Math.min(2,Math.max(.5,n)):1;document.querySelectorAll("audio").forEach(i=>{try{i.defaultPlaybackRate=a,i.playbackRate=a}catch{}})}const So=/\b(albert|bad news|bahh|bells|boing|bubbles|cellos|deranged|fred|good news|hysterical|jester|organ|princess|ralph|superstar|trinoids|whisper|wobble|zarvox|eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley)\b/i;function st(t){return String(t||"").replace(/_/g,"-").toLowerCase()}function $o(t,n){if(!Array.isArray(t)||t.length===0)return null;const a=st(n||"en-US"),i=t.filter(r=>r&&!So.test(String(r.name||""))),s=i.length>0?i:t;return s.find(r=>r.localService&&st(r.lang)===a)||s.find(r=>st(r.lang)===a)||s.find(r=>r.localService&&st(r.lang).startsWith(a))||s.find(r=>r.localService&&st(r.lang).startsWith("en"))||s.find(r=>st(r.lang).startsWith(a))||s.find(r=>{const o=st(r.lang);return o.startsWith("en-gb")||o.startsWith("en-us")})||s.find(r=>st(r.lang).startsWith("en"))||null}function kt(){Ut&&(clearTimeout(Ut),Ut=null),en=null;const t=C.speechSynthesis;if(t)try{(t.speaking||t.pending)&&t.cancel()}catch{}e.speechState.playing=!1}function Ft(t,n=null){const a=C.speechSynthesis;if(!a){U("Tr\xECnh duy\u1EC7t kh\xF4ng h\u1ED7 tr\u1EE3 \u0111\u1ECDc gi\u1ECDng n\xF3i.","warning");return}const i=String(t||"").trim();if(!i)return;const s=le(),r=s.ttsAccent==="en-GB"?"en-GB":"en-US",o=typeof n=="number"&&Number.isFinite(n)?n:Dt(s.ttsRate),d=Math.min(2,Math.max(.5,o));e.speechState.lastText=i,Ut&&(clearTimeout(Ut),Ut=null),en=null;try{(a.speaking||a.pending)&&a.cancel(),a.paused&&a.resume()}catch{}const u=C.SpeechSynthesisUtterance||SpeechSynthesisUtterance,m=new u(i),h=a.getVoices?a.getVoices():[],f=$o(h,r);f&&(m.voice=f),m.lang=r,m.rate=d,m.pitch=1,en=m;const x=()=>{en===m&&(en=null,e.speechState.playing=!1)};m.onend=x,m.onerror=x,e.speechState.playing=!0,a.speak(m);try{a.paused&&a.resume()}catch{}U(`\u0110ang ph\xE1t gi\u1ECDng \u0111\u1ECDc ${r==="en-GB"?"Anh - Anh":"Anh - M\u1EF9"} (${qn(d)})...`,"info")}function wt(){Rn&&(clearInterval(Rn),Rn=null)}function St(){if(typeof Vn=="function"){try{Vn()}catch{}Vn=null}}function Co(t){return t?{examId:t.examId,answers:t.answers||{},flagged:t.flagged||{},currentQ:t.currentQ||0,remainingSec:t.remainingSec,unlimitedTime:!!t.unlimitedTime,questionOrder:Array.isArray(t.questionOrder)?t.questionOrder:null,optionOrders:t.optionOrders&&typeof t.optionOrders=="object"?t.optionOrders:null,examPassword:t.examPassword||"",proctorWarnings:Number(t.proctorWarnings||0),startedAtMs:Number(t.startedAtMs||0)||null,result:t.result||null}:null}function Z(){if(!e.sessionToken||!e.currentUser){Oi();return}try{sessionStorage.setItem(Nn,JSON.stringify({sessionToken:e.sessionToken,currentUser:e.currentUser,screen:e.screen,studentTab:e.studentTab,teacherTab:e.teacherTab,courseSubTab:e.courseSubTab,courseEditingId:e.courseEditingId,courseStudioTab:e.courseStudioTab,courseStudioView:e.courseStudioView,courseStudioReturnView:e.courseStudioReturnView,courseStudioTopicIdx:e.courseStudioTopicIdx,courseJourneyCourseId:e.courseJourneyCourseId,courseJourneyTab:e.courseJourneyTab,courseJourneyPreviewMode:e.courseJourneyPreviewMode,previewingAsStudent:e.previewingAsStudent,previewStudentCode:e.previewStudentCode,activeExam:Co(e.activeExam)}))}catch{}}function Oi(){try{sessionStorage.removeItem(Nn)}catch{}}function Fa(){e.countdownTimerId&&(clearInterval(e.countdownTimerId),e.countdownTimerId=null)}function on(){Fa(),wt(),St(),e.activeExam?.timerId&&clearInterval(e.activeExam.timerId);try{document.fullscreenElement&&typeof document.exitFullscreen=="function"&&Promise.resolve(document.exitFullscreen()).catch(()=>{})}catch{}ie(),kt(),We(),me=null,ne=null,tt=null,qe=null,jt=!1,fe=!1,Pt=!1,tn=!1,Gn=!1,$i=null,Re=null,Ve=null,e.sessionToken="",e.currentUser=null,e.data=null,e.previewingAsStudent=!1,e.previewStudentCode="",e.showPassword=!1,e.loginSubmitting=!1,e.activeExam=null,e.examLobbyId=null,e.examLobbyView="info",e.examShowQMap=!1,e.examFilter="all",e.materialFilter="T\u1EA5t c\u1EA3",e.materialSearch="",e.teacherMaterialSearch="",e.materialUploadMode="",e.materialUploadStep=1,e.materialHtmlCode="",e.teacherSelectedClass="",e.studentsSubTab="roster",e.teacherRosterFolderOpen=!1,e.teacherRosterPage=1,e.teacherCodesPage=1,e.teacherGradeExamFilter="all",e.teacherGradeClassFilter="all",e.teacherGradeSearch="",e.teacherGradeLimit=je,e.teacherExamSubTab="word",e.parsedPreview=null,e.examStudio=C.MS_MAI_EXAM_STUDIO?C.MS_MAI_EXAM_STUDIO.createInitialState():null,e.accountsStudio=C.MS_MAI_ACCOUNTS_STUDIO?C.MS_MAI_ACCOUNTS_STUDIO.createInitialState():null,e.publicHtmlStudio=C.MS_MAI_PUBLIC_HTML_STUDIO?C.MS_MAI_PUBLIC_HTML_STUDIO.createInitialState():null,e.analyticsStudio=C.MS_MAI_ANALYTICS_STUDIO?C.MS_MAI_ANALYTICS_STUDIO.createInitialState():null,e.collectionsStudio=C.MS_MAI_COLLECTIONS_STUDIO?C.MS_MAI_COLLECTIONS_STUDIO.createInitialState():null,e.pendingExamDeepLink="",e.loginCode="",e.loginError="",e.socialFlow=null,e.settingsSection="appearance",e.settingsMobileView="list",e.settingsSearch="",e.dailyQuizSelected=null,e.dailyQuizBonusXp=0,e.courseSubTab="list",e.courseEditingId=null,e.courseTitleDraft="",e.courseSubDraft="",e.courseSelectedClasses=[],e.courseDraftLessons=[],e.courseEditingLessonIdx=-1,e.courseLessonTitleDraft="",e.courseLessonContentDraft="",e.courseLessonAttachmentDraft=null,e.courseShowAttachPanel=!1,e.courseAttachMode="choice",e.courseAttachDriveInput="",e.courseAttachError="",e.courseFormError="",e.courseStudioTab="content",e.courseStudioView="hub",e.courseStudioReturnView="hub",e.courseStudioTopicIdx=0,e.courseStudioItemTypeFilter="all",e.courseStudioEditorStep=1,e.courseStudioProgressClassFilter="ALL",e.courseStudioProgressNeedsRemindOnly=!1,e.courseStudioRenamingTopic=!1,e.courseStudioIsNewItem=!1,e.courseStudioDraft=null,e.courseStudioExpandedUnits={},e.courseStudioSelectedUnitIdx=0,e.courseStudioSelectedItemIdx=0,e.courseStudioItemDraft=null,e.courseStudioItemSnapshot=null,e.courseStudioShowClassPicker=!1,e.courseStudioEditingUnitIdx=-1,e.courseJourneyCourseId=null,e.courseJourneyTab="journey",e.courseJourneyExpandedUnits={},e.courseJourneySelectedDay=null,e.courseJourneyPreviewMode=!1,e.courseJourneyReturnTarget="list",e.courseExamReturnContext=null,e.screen="welcome",Oi(),Ps(null),qi(),rn()}function ye(t={}){const n={...t};return e.sessionToken&&(n.Authorization=`Bearer ${e.sessionToken}`),n}function qi(){e.screen==="exam"&&e.activeExam&&!e.activeExam.result?C.onbeforeunload=t=>(t.preventDefault(),t.returnValue="",""):C.onbeforeunload=null}async function cn(){if(!e.sessionToken)return!1;try{const t=await fetch("/api/state",{headers:ye()});if(t.status===401||t.status===403)return on(),!1;if(!t.ok)return!1;const n=await t.json();return n.exists&&n.state?(e.data=n.state,!0):n.exists===!1?(e.data=JSON.parse(JSON.stringify(C.MS_MAI_DEFAULT_STATE)),!0):!1}catch{return!1}}async function Oa(t,n=""){if(e.sessionToken=t.token,e.currentUser=t.user,e.previewingAsStudent=!1,e.previewStudentCode="",e.activeExam=null,e.loginCode="",e.loginError="",e.loginSubmitting=!1,e.socialFlow=null,!await cn())return on(),e.screen="login",e.loginError="Kh\xF4ng th\u1EC3 t\u1EA3i d\u1EEF li\u1EC7u l\u1EDBp h\u1ECDc. Vui l\xF2ng \u0111\u0103ng nh\u1EADp l\u1EA1i.",T(),!1;if(t.user.role==="teacher")try{await $a()}catch(r){U(r?.message||"Kh\xF4ng th\u1EC3 t\u1EA3i c\xF4ng c\u1EE5 qu\u1EA3n tr\u1ECB gi\xE1o vi\xEAn.","error")}e.screen=t.user.role==="teacher"?"teacher":"student",e.studentTab="home",e.teacherTab="students",e.teacherSelectedClass="",e.studentsSubTab="roster",e.teacherRosterFolderOpen=!1,e.teacherRosterPage=1,e.teacherCodesPage=1,e.accountsStudio=C.MS_MAI_ACCOUNTS_STUDIO?C.MS_MAI_ACCOUNTS_STUDIO.createInitialState():null,e.publicHtmlStudio=C.MS_MAI_PUBLIC_HTML_STUDIO?C.MS_MAI_PUBLIC_HTML_STUDIO.createInitialState():null,e.analyticsStudio=C.MS_MAI_ANALYTICS_STUDIO?C.MS_MAI_ANALYTICS_STUDIO.createInitialState():null,e.collectionsStudio=C.MS_MAI_COLLECTIONS_STUDIO?C.MS_MAI_COLLECTIONS_STUDIO.createInitialState():null,e.settingsSection="appearance",e.settingsMobileView="list",e.settingsSearch="",e.dailyQuizSelected=null,e.dailyQuizBonusXp=0,rn(),Z(),Sn(e.screen,{push:!1}),Vi()||T();const s=t.user.role==="teacher"?"Ch\xE0o m\u1EEBng C\xF4 Mai quay tr\u1EDF l\u1EA1i!":`Ch\xE0o m\u1EEBng ${t.user.name}!`;return U(n||s,"success"),!0}async function Ri({provider:t="google",accessToken:n="",credential:a=""}){e.loginSubmitting=!0,e.loginError="",e.socialFlow=null,T();try{const i=await fetch("/api/social/auth",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({provider:"google",accessToken:n,credential:a})}),s=await i.json().catch(()=>({}));if(e.loginSubmitting=!1,!i.ok||!s.ok){e.loginError=s.error||"Kh\xF4ng th\u1EC3 x\xE1c th\u1EF1c t\xE0i kho\u1EA3n Google. Vui l\xF2ng th\u1EED l\u1EA1i.",T();return}if(s.status==="logged_in"){await Oa(s,`Ch\xE0o m\u1EEBng ${s.user?.name||""} quay tr\u1EDF l\u1EA1i!`);return}if(e.screen="login",s.status==="pending_approval"){const r=s.request||{};e.socialFlow={step:"pending_approval",claimToken:s.claimToken||"",email:r.email||s.email||s.socialEmail||"",displayName:r.name||s.displayName||"",avatarUrl:r.avatarUrl||s.avatarUrl||"",className:r.className||"",joinCode:r.joinCode||"",request:r,loading:!1,error:""},T();return}e.socialFlow={step:"not_enrolled",claimToken:s.claimToken||"",email:s.email||s.socialEmail||s.socialId||"",displayName:s.displayName||"",googleDisplayName:s.displayName||"",studentFullName:"",avatarUrl:s.avatarUrl||"",codeChars:Array(10).fill(""),loading:!1,error:"",errorField:""},T()}catch{e.loginSubmitting=!1,e.loginError="Kh\xF4ng th\u1EC3 k\u1EBFt n\u1ED1i m\xE1y ch\u1EE7 \u0111\u1EC3 x\xE1c th\u1EF1c. Vui l\xF2ng th\u1EED l\u1EA1i.",T()}}function qa(){e.loginError="";try{if(C.google?.accounts?.oauth2)e.loginSubmitting=!0,T(),C.google.accounts.oauth2.initTokenClient({client_id:yi,scope:"email profile openid",prompt:"select_account",callback:async n=>{if(n?.error||!n?.access_token){e.loginSubmitting=!1,e.loginError="\u0110\u0103ng nh\u1EADp Google ch\u01B0a ho\xE0n t\u1EA5t ho\u1EB7c \u0111\xE3 b\u1ECB h\u1EE7y.",T();return}await Ri({provider:"google",accessToken:n.access_token})},error_callback:()=>{e.loginSubmitting=!1,e.loginError="C\u1EEDa s\u1ED5 \u0111\u0103ng nh\u1EADp Google \u0111\xE3 b\u1ECB \u0111\xF3ng.",T()}}).requestAccessToken();else{const t=`${C.location.origin}${C.location.pathname}`;C.location.href=`https://accounts.google.com/o/oauth2/v2/auth?client_id=${encodeURIComponent(yi)}&redirect_uri=${encodeURIComponent(t)}&response_type=token&scope=${encodeURIComponent("email profile openid")}&prompt=select_account&state=google`}}catch{e.loginSubmitting=!1,e.loginError="Kh\xF4ng th\u1EC3 m\u1EDF c\u1EEDa s\u1ED5 \u0111\u0103ng nh\u1EADp Google.",T()}}async function Ra(){const t=e.socialFlow;if(!t||t.step!=="not_enrolled"||t.loading)return;const n=Array.from(document.querySelectorAll(".glogin-code-cell"));n.length===10&&(t.codeChars=n.map(d=>String(d.value||"").replace(/[^A-Za-z0-9]/g,"").toUpperCase().slice(0,1)));const a=document.getElementById("glogin-student-name");a&&(t.studentFullName=String(a.value||""));const i=String(t.studentFullName||"").trim(),r=(Array.isArray(t.codeChars)?t.codeChars:[]).join("").replace(/[^A-Za-z0-9]/g,"").toUpperCase();if(r.length<6){t.errorField="code",t.error="Vui l\xF2ng nh\u1EADp \u0111\u1EA7y \u0111\u1EE7 m\xE3 tham gia l\u1EDBp m\xE0 c\xF4 Mai \u0111\xE3 g\u1EEDi (VD: 12A1-K7M2Q9).",T(),Array.from(document.querySelectorAll(".glogin-code-cell")).find(u=>!u.value)?.focus();return}if(i.length<2){t.errorField="name",t.error="Vui l\xF2ng nh\u1EADp h\u1ECD v\xE0 t\xEAn th\u1EADt c\u1EE7a em \u0111\u1EC3 c\xF4 Mai nh\u1EADn ra v\xE0 duy\u1EC7t v\xE0o l\u1EDBp.",T(),document.getElementById("glogin-student-name")?.focus();return}const o=r.length>4?`${r.slice(0,4)}-${r.slice(4)}`:r;t.studentFullName=i,t.loading=!0,t.error="",t.errorField="",T();try{const d=await fetch("/api/join/request",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({claimToken:t.claimToken||"",joinCode:o,name:i})}),u=await d.json().catch(()=>({}));if(!e.socialFlow)return;if(t.loading=!1,!d.ok||!u.ok){d.status===401?(t.claimToken="",t.errorField="",t.error=u.error||'Phi\xEAn x\xE1c th\u1EF1c Google \u0111\xE3 h\u1EBFt h\u1EA1n. Em h\xE3y b\u1EA5m "\u0110\u1ED5i email" \u0111\u1EC3 \u0111\u0103ng nh\u1EADp l\u1EA1i nh\xE9.'):(t.errorField=d.status===400&&String(u.error||"").toLowerCase().includes("h\u1ECD v\xE0 t\xEAn")?"name":"code",t.error=u.error||"M\xE3 tham gia l\u1EDBp ch\u01B0a ch\xEDnh x\xE1c ho\u1EB7c kh\xF4ng c\xF2n hi\u1EC7u l\u1EF1c."),T();return}if(u.status==="logged_in"){await Oa(u,`Ch\xE0o m\u1EEBng ${u.user?.name||i} v\xE0o l\u1EDBp!`);return}if(u.status==="pending_approval"){const m=u.request||{};e.socialFlow={step:"pending_approval",claimToken:u.claimToken||t.claimToken||"",email:m.email||t.email||"",displayName:m.name||i,avatarUrl:m.avatarUrl||t.avatarUrl||"",className:m.className||"",joinCode:m.joinCode||o,request:m,loading:!1,error:""},T(),U("\u0110\xE3 g\u1EEDi y\xEAu c\u1EA7u v\xE0o l\u1EDBp cho c\xF4 Mai!","success");return}t.error=u.error||"Kh\xF4ng th\u1EC3 g\u1EEDi y\xEAu c\u1EA7u v\xE0o l\u1EDBp. Vui l\xF2ng th\u1EED l\u1EA1i.",T()}catch{e.socialFlow&&(e.socialFlow.loading=!1,e.socialFlow.error="Kh\xF4ng th\u1EC3 k\u1EBFt n\u1ED1i m\xE1y ch\u1EE7. Vui l\xF2ng th\u1EED l\u1EA1i.",T())}}async function Eo(){const t=e.socialFlow;if(!(!t||t.step!=="pending_approval"||t.loading)){t.loading=!0,t.error="",T();try{const n=await fetch("/api/join/check",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({claimToken:t.claimToken||""})}),a=await n.json().catch(()=>({}));if(!e.socialFlow)return;if(t.loading=!1,n.status===401){t.error=a.error||'Phi\xEAn ki\u1EC3m tra \u0111\xE3 h\u1EBFt h\u1EA1n. Em h\xE3y b\u1EA5m "D\xF9ng email kh\xE1c" \u0111\u1EC3 \u0111\u0103ng nh\u1EADp l\u1EA1i Google nh\xE9.',T();return}if(!n.ok||!a.ok){t.error=a.error||"Kh\xF4ng th\u1EC3 ki\u1EC3m tra tr\u1EA1ng th\xE1i duy\u1EC7t l\xFAc n\xE0y. Vui l\xF2ng th\u1EED l\u1EA1i.",T();return}if(a.status==="logged_in"){await Oa(a,`C\xF4 Mai \u0111\xE3 duy\u1EC7t! Ch\xE0o m\u1EEBng ${a.user?.name||""}!`);return}if(a.status==="pending_approval"){a.request&&(t.request=a.request,t.className=a.request.className||t.className||"",t.joinCode=a.request.joinCode||t.joinCode||"",t.email=a.request.email||t.email||"",t.displayName=a.request.name||t.displayName||""),T(),U("C\xF4 Mai \u0111ang xem x\xE9t y\xEAu c\u1EA7u c\u1EE7a em. Vui l\xF2ng th\u1EED l\u1EA1i sau nh\xE9!","info");return}const i=a.error||"Y\xEAu c\u1EA7u c\u1EE7a em ch\u01B0a \u0111\u01B0\u1EE3c duy\u1EC7t ho\u1EB7c \u0111\xE3 b\u1ECB t\u1EEB ch\u1ED1i.";e.socialFlow={step:"not_enrolled",claimToken:t.claimToken||"",email:t.email||"",displayName:t.displayName||"",avatarUrl:t.avatarUrl||"",codeChars:Array(10).fill(""),loading:!1,error:i},T(),U(i,"warning")}catch{e.socialFlow&&(e.socialFlow.loading=!1,e.socialFlow.error="Kh\xF4ng th\u1EC3 k\u1EBFt n\u1ED1i m\xE1y ch\u1EE7. Vui l\xF2ng th\u1EED l\u1EA1i.",T())}}}async function Ie(t=!1){if(!e.data||!e.sessionToken)return!1;try{const n=await fetch("/api/state",{method:"POST",headers:ye({"Content-Type":"application/json"}),body:JSON.stringify({state:e.data})});return n.status===401||n.status===403?(t||U("Phi\xEAn \u0111\u0103ng nh\u1EADp \u0111\xE3 h\u1EBFt h\u1EA1n ho\u1EB7c kh\xF4ng c\xF3 quy\u1EC1n th\u1EF1c hi\u1EC7n.","error"),!1):n.ok?!0:(t||U("Kh\xF4ng th\u1EC3 l\u01B0u d\u1EEF li\u1EC7u l\xEAn server.","warning"),!1)}catch{return t||U("M\u1EA5t k\u1EBFt n\u1ED1i server, kh\xF4ng th\u1EC3 l\u01B0u thay \u0111\u1ED5i.","warning"),!1}}async function Kn(t){return new Promise((n,a)=>{const i=new FileReader;i.onload=async()=>{try{const s=await fetch("/api/upload",{method:"POST",headers:ye({"Content-Type":"application/json"}),body:JSON.stringify({filename:t.name,dataUrl:i.result})}),r=await s.json();if(!s.ok||!r.ok)throw new Error(r.error||"Upload failed");n(r)}catch(s){a(s)}},i.onerror=()=>a(new Error("Kh\xF4ng th\u1EC3 \u0111\u1ECDc file t\u1EEB m\xE1y t\xEDnh.")),i.readAsDataURL(t)})}async function ln(t,n={}){const a=n.method||"GET",i={...n.headers||{}};let s=n.body;s!=null&&typeof s=="object"&&!(s instanceof FormData)&&(i["Content-Type"]||(i["Content-Type"]="application/json"),s=JSON.stringify(s));try{const r=await fetch(t,{...n,method:a,headers:ye(i),body:s}),o=await r.json().catch(()=>({}));return r.ok?o:{...o,ok:!1,status:r.status,error:o.error||`L\u1ED7i m\xE1y ch\u1EE7 (HTTP ${r.status}).`}}catch(r){return{ok:!1,status:0,error:r?.message||"M\u1EA5t k\u1EBFt n\u1ED1i m\xE1y ch\u1EE7."}}}function Io(){try{const t=new URL(C.location.href);if(t.searchParams.has("exam")){t.searchParams.delete("exam");const n=`${t.pathname}${t.search}${t.hash}`;C.history.replaceState(null,"",n||"/lop-hoc/")}}catch{}}function Vi(){const t=String(e.pendingExamDeepLink||"").trim();if(!t||!e.data||!e.currentUser)return!1;e.pendingExamDeepLink="",Io();const a=(Array.isArray(e.data.exams)?e.data.exams:[]).find(i=>String(i?.id||"").trim()===t);return a?(zt(a.id,"info"),!0):(U("Kh\xF4ng t\xECm th\u1EA5y \u0111\u1EC1 thi \u0111\u01B0\u1EE3c chia s\u1EBB ho\u1EB7c em kh\xF4ng c\xF3 quy\u1EC1n truy c\u1EADp \u0111\u1EC1 n\xE0y.","warning"),!1)}const Gi="ms_mai_html_app_v1:",Wi=250,zi=10*1024*1024,To=25*1024*1024,Ao=15,Mo=12e5,Ki=256*1024,Lo=new Set([".exe",".dll",".bat",".cmd",".ps1",".sh",".msi",".vbs",".php",".py",".rb",".pl",".jar",".com",".scr"]),Bo={".html":"text/html; charset=utf-8",".htm":"text/html; charset=utf-8",".js":"application/javascript; charset=utf-8",".mjs":"application/javascript; charset=utf-8",".css":"text/css; charset=utf-8",".json":"application/json; charset=utf-8",".map":"application/json; charset=utf-8",".svg":"image/svg+xml; charset=utf-8",".txt":"text/plain; charset=utf-8",".md":"text/plain; charset=utf-8",".csv":"text/csv; charset=utf-8",".xml":"application/xml; charset=utf-8",".vtt":"text/vtt; charset=utf-8",".srt":"text/plain; charset=utf-8",".png":"image/png",".jpg":"image/jpeg",".jpeg":"image/jpeg",".webp":"image/webp",".gif":"image/gif",".ico":"image/x-icon",".bmp":"image/bmp",".mp3":"audio/mpeg",".wav":"audio/wav",".ogg":"audio/ogg",".m4a":"audio/mp4",".aac":"audio/aac",".mp4":"video/mp4",".webm":"video/webm",".woff":"font/woff",".woff2":"font/woff2",".ttf":"font/ttf",".otf":"font/otf",".eot":"application/vnd.ms-fontobject",".wasm":"application/wasm"};function Ot(t){return!!(t?.isHtmlApp||["HTML","HTM","HTML_ZIP","APP"].includes(String(t?.fileType||"").toUpperCase())||String(t?.fileUrl||"").startsWith("/html-apps/")||/\.html?(\?|$)/i.test(String(t?.fileUrl||"")))}function Pe(t){const n=Number(t||0);return n>=1024*1024?`${(n/(1024*1024)).toFixed(2).replace(/\.?0+$/,"")} MB`:`${Math.max(1,Math.round(n/1024))} KB`}function Xi(t){return String(t||"").replace(/\.[^.]+$/,"").replace(/[-_]+/g," ").replace(/\s+/g," ").trim()}const Ji=15*1024*1024,No=new Set([".html",".htm",".zip",".pdf",".doc",".docx",".ppt",".pptx",".xls",".xlsx",".txt",".md",".csv",".mp3",".wav",".ogg",".m4a",".aac",".mp4",".webm",".mov",".png",".jpg",".jpeg",".webp",".gif"]),Zi=["T\xE0i li\u1EC7u","Video","\u1EE8ng d\u1EE5ng HTML","B\xE0i nghe","H\xECnh \u1EA3nh","Ng\u1EEF ph\xE1p","T\u1EEB v\u1EF1ng"];function $t(t){const n=String(t||"").trim();return n==="Listening Audio"?"B\xE0i nghe":n==="\u0110\u1EC1 c\u01B0\u01A1ng"?"T\xE0i li\u1EC7u":n||"T\xE0i li\u1EC7u"}function Qi(t,n=""){if(t==="html")return"\u1EE8ng d\u1EE5ng HTML";if(t==="drive")return"T\xE0i li\u1EC7u";const a=ve(n);return[".html",".htm",".zip"].includes(a)?"\u1EE8ng d\u1EE5ng HTML":[".mp4",".webm",".mov"].includes(a)?"Video":[".mp3",".wav",".ogg",".m4a",".aac"].includes(a)?"B\xE0i nghe":[".png",".jpg",".jpeg",".webp",".gif"].includes(a)?"H\xECnh \u1EA3nh":"T\xE0i li\u1EC7u"}function qt(t){const n=String(t||"").trim();if(!n)return{valid:!1,error:"Vui l\xF2ng d\xE1n \u0111\u01B0\u1EDDng link Google Drive ho\u1EB7c Google Docs."};const a=/^https?:\/\//i.test(n)?n:`https://${n}`;try{const i=new URL(a);if(i.protocol!=="https:"&&i.protocol!=="http:")return{valid:!1,error:"\u0110\u01B0\u1EDDng d\u1EABn ph\u1EA3i b\u1EAFt \u0111\u1EA7u b\u1EB1ng https://."};const s=i.hostname.toLowerCase();return s==="drive.google.com"||s.endsWith(".drive.google.com")||s==="docs.google.com"?!i.pathname||i.pathname==="/"?{valid:!1,error:"Link Drive ch\u01B0a tr\u1ECF t\u1EDBi t\u1EC7p ho\u1EB7c th\u01B0 m\u1EE5c c\u1EE5 th\u1EC3."}:{valid:!0,url:i.toString()}:{valid:!1,error:"Link kh\xF4ng h\u1EE3p l\u1EC7. Vui l\xF2ng d\xE1n link t\u1EEB drive.google.com ho\u1EB7c docs.google.com."}}catch{return{valid:!1,error:"\u0110\u1ECBnh d\u1EA1ng URL kh\xF4ng h\u1EE3p l\u1EC7. Vui l\xF2ng ki\u1EC3m tra l\u1EA1i link Google Drive."}}}function Yi(t){const n=qt(t),i=(n.valid?n.url:String(t||"").trim()).replace(/^https?:\/\//i,"");return i.length<=44?i:`${i.slice(0,26)}...${i.slice(-14)}`}function rt(t){let n=String(t||"").trim();if(!n)return{valid:!1,error:"Vui l\xF2ng nh\u1EADp \u0111\u01B0\u1EDDng link trang web ho\u1EB7c t\xE0i li\u1EC7u."};/^[a-zA-Z0-9-]+(\.[a-zA-Z0-9-]+)+/.test(n)&&!/^https?:\/\//i.test(n)&&(n=`https://${n}`);try{const a=new URL(n);return!["https:","http:"].includes(a.protocol)||!a.hostname||!a.hostname.includes(".")?{valid:!1,error:"Ch\u1EC9 ch\u1EA5p nh\u1EADn \u0111\u01B0\u1EDDng link web h\u1EE3p l\u1EC7 b\u1EAFt \u0111\u1EA7u b\u1EB1ng https:// ho\u1EB7c http://."}:{valid:!0,url:a.toString(),host:a.hostname.replace(/^www\./i,"")}}catch{return{valid:!1,error:"\u0110\u1ECBnh d\u1EA1ng link web kh\xF4ng h\u1EE3p l\u1EC7. V\xED d\u1EE5: https://msmaihuynhenglish.com/"}}}function Xn(t){const n=rt(t),i=(n.valid?n.url:String(t||"").trim()).replace(/^https?:\/\//i,"");return i.length<=48?i:`${i.slice(0,30)}...${i.slice(-14)}`}function Va(t){return t?t.sourceType==="weblink"?!0:String(t.fileType||"").toUpperCase()==="WEB":!1}const _o=["blooket.com","kahoot.it","kahoot.com","quizizz.com","wayground.com","facebook.com","instagram.com","tiktok.com","twitter.com","x.com","notion.so","notion.site","canva.com","forms.gle","github.com","zalo.me"];function Jn(t){try{const n=new URL(String(t||"").trim()),a=String(n.hostname||"").toLowerCase().replace(/\.$/,"");return a?_o.some(i=>a===i||a.endsWith(`.${i}`)):!1}catch{return!1}}function Zn(t){try{const n=new URL(String(t||"").trim()),a=String(n.hostname||"").toLowerCase();let i="";if(a==="youtu.be"?i=String(n.pathname||"").replace(/^\/+/,"").split("/")[0]:(a==="youtube.com"||a.endsWith(".youtube.com"))&&(n.pathname==="/watch"?i=n.searchParams.get("v")||"":(n.pathname.startsWith("/shorts/")||n.pathname.startsWith("/embed/"))&&(i=n.pathname.split("/")[2]||"")),i&&/^[a-zA-Z0-9_-]{6,20}$/.test(i))return`https://www.youtube.com/embed/${i}`}catch{}return""}function dn(t,n){const a=String(n?.siteName||"").trim();if(a)return a;const i=String(t||"").trim().toLowerCase();return i?i==="blooket.com"||i.endsWith(".blooket.com")?"Blooket":i==="kahoot.it"||i==="kahoot.com"||i.endsWith(".kahoot.com")?"Kahoot!":i==="quizizz.com"||i.endsWith(".quizizz.com")?"Quizizz":i==="canva.com"||i.endsWith(".canva.com")?"Canva":i:"Website"}function es({url:t,title:n="",preview:a=null,host:i="",showTryEmbedBtn:s=!1}){const r=rt(t),o=r.valid?r.url:String(t||"").trim(),d=String(a?.host||i||(r.valid?r.host:"")||"").trim(),u=dn(d,a),m=String(a?.title||n||u||d||"Trang web b\xEAn ngo\xE0i").trim(),h=String(a?.description||"").trim()||"Trang web n\xE0y b\u1EADt b\u1EA3o m\u1EADt ch\u1ED1ng nh\xFAng trong khung xem tr\u01B0\u1EDBc. B\u1EA5m n\xFAt b\xEAn d\u01B0\u1EDBi \u0111\u1EC3 m\u1EDF tr\u1EF1c ti\u1EBFp \u0111\u1EA7y \u0111\u1EE7 t\xEDnh n\u0103ng \u1EDF tab m\u1EDBi.",f=/^https:\/\//i.test(String(a?.image||"").trim())?String(a.image).trim():"",x=/^https:\/\//i.test(String(a?.favicon||"").trim())?String(a.favicon).trim():d?`https://www.google.com/s2/favicons?domain=${encodeURIComponent(d)}&sz=64`:"";return`
      <div class="mat-weblink-card">
        ${f?`<div class="mat-weblink-card-cover">
                <img src="${l(f)}" alt="" class="mat-weblink-card-img" loading="lazy" referrerpolicy="no-referrer" onerror="this.parentElement.remove()" />
              </div>`:""}
        <div class="mat-weblink-card-body">
          <div class="mat-weblink-card-meta">
            <span class="mat-weblink-card-site">
              ${x?`<img src="${l(x)}" alt="" class="mat-weblink-card-favicon" loading="lazy" referrerpolicy="no-referrer" onerror="this.style.display='none'" />`:""}
              <span>${l(u||d)}</span>
            </span>
            <span class="mat-weblink-card-badge">\u2713 Link h\u1EE3p l\u1EC7 \xB7 M\u1EDF tab m\u1EDBi</span>
          </div>
          <div class="mat-weblink-card-title">${l(m)}</div>
          <p class="mat-weblink-card-desc">${l(h)}</p>
          <div class="mat-weblink-card-url font-mono">${l(Xn(o))}</div>
          <div class="mat-weblink-card-actions">
            <a href="${l(o)}" target="_blank" rel="noopener noreferrer" class="btn-cobalt w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold shrink-0">
              <span>M\u1EDF trang web trong tab m\u1EDBi \u2197</span>
            </a>
            ${s?'<button type="button" id="btn-mat-try-embed-weblink" class="mat-secondary-pill-btn cursor-pointer">Th\u1EED nh\xFAng tr\u1EF1c ti\u1EBFp</button>':""}
          </div>
        </div>
      </div>
    `}function Do(t){try{const n=new URL(String(t||"").trim()),a=n.pathname.match(/\/file\/d\/([^/]+)/);if(a)return`https://drive.google.com/file/d/${a[1]}/preview`;const i=n.pathname.match(/^\/(document|spreadsheets|presentation)\/d\/([^/]+)/);if(i)return`https://docs.google.com/${i[1]}/d/${i[2]}/preview`;const s=n.searchParams.get("id");if(n.hostname==="drive.google.com"&&s)return`https://drive.google.com/file/d/${encodeURIComponent(s)}/preview`}catch{}return""}function tl(t){const n=String(t||"");return n.trim()?n.split(/\r?\n/).length:0}function Ga(t){return t?t.sourceType==="drive"||String(t.fileType||"").toUpperCase()==="DRIVE"?!0:/^https?:\/\/(drive|docs)\.google\.com\//i.test(String(t.fileUrl||"")):!1}function Uo(){const t=Array.isArray(e.materialSelectedClasses)?e.materialSelectedClasses.filter(Boolean):[];return t.length===0?"T\u1EA5t c\u1EA3 l\u1EDBp":t.join(", ")}function We(){e.materialUploadStep=1,e.materialUploadMode="",e.materialTitle="",e.materialCategory="T\xE0i li\u1EC7u",e.materialSelectedClasses=[],e.materialWebUrl="",e.materialWebConfirmed=!1,e.materialWebPreview=null,e.materialWebPreviewLoading=!1,e.materialWebForceIframe=!1,yt+=1,e.materialDriveUrl="",e.materialDriveConfirmed=!1,e.materialShowNotes=!1,e.materialNotes="",e.materialStepError="",me=null,ne=null,tt=null,qe=null}function ot(t){const n=String(t||"").trim();if(!n||n.toUpperCase()==="ALL"||n.toLowerCase()==="t\u1EA5t c\u1EA3 l\u1EDBp")return[];const a=Le(),i=n.split(",").map(o=>o.trim().replace(/^lớp\s+/i,"")).filter(o=>o&&o.toUpperCase()!=="ALL"&&o.toLowerCase()!=="t\u1EA5t c\u1EA3 l\u1EDBp"),s=new Set,r=[];return i.forEach(o=>{const d=a.find(m=>m.toUpperCase()===o.toUpperCase())||o,u=d.toUpperCase();s.has(u)||(s.add(u),r.push(d))}),r}function nl(){const t=Array.isArray(e.courseSelectedClasses)?e.courseSelectedClasses.filter(Boolean):[];return t.length===0?"T\u1EA5t c\u1EA3 l\u1EDBp":t.join(", ")}function jo(t){const n=Array.isArray(e.data?.students)?e.data.students:[],a=ot(t);if(a.length===0)return n.length;const i=new Set(a.map(s=>s.toUpperCase()));return n.filter(s=>i.has(String(s.className||"").trim().toUpperCase())).length}function ts(t){if(!t)return"";if(typeof t.rawContent=="string"&&t.rawContent.trim())return t.rawContent;const n=String(t.content||"");if(!n)return"";const a=n.replace(/<br\s*\/?>/gi,`
`).replace(/<\/(p|div|li|h[1-6])>/gi,`
`).replace(/<li[^>]*>/gi,"\u2022 "),i=document.createElement("div");return i.innerHTML=a,String(i.textContent||i.innerText||"").replace(/\n{3,}/g,`

`).trim()}function un(t){const n=String(t||"").trim();return n?`<p>${l(n).replace(/\r?\n/g,"<br/>")}</p>`:""}const Po={document:"T\xE0i li\u1EC7u",lecture:"B\xE0i gi\u1EA3ng",link:"Li\xEAn k\u1EBFt",exam:"\u0110\u1EC1 thi"};function mn(t){return Po[t]||"B\xE0i gi\u1EA3ng"}function Ho(t){return t==="document"?$.doc:t==="link"?$.linkChain:t==="exam"?$.clipboard:$.bookOpen}function Wa(t="item"){return`${t}-${Date.now()}-${Math.floor(Math.random()*1e4)}`}function Rt(t,n=0){const a=t&&typeof t=="object"?t:{};let i=String(a.type||"").trim().toLowerCase();i==="material"&&(i="document"),["document","lecture","link","exam"].includes(i)||(a.examId?i="exam":a.attachment?.type==="drive"?i="link":a.attachment?.type==="file"&&!ts(a)?i="document":i="lecture");const s=ts(a),r=a.content?String(a.content):un(s),o=String(a.url||a.attachment?.url||"").trim(),d=a.attachment&&a.attachment.url?{...a.attachment}:null,u=a.examId?(e.data?.exams||[]).find(g=>g.id===a.examId):null,m=Number(a.questionCount),h=u?(u.questions||[]).length:0,f=Number.isFinite(m)&&m>0?m:h>0?h:0,x=i==="exam"&&u&&u.durationMinutes?`${u.durationMinutes} ph\xFAt`:i==="exam"?"40 ph\xFAt":"15 ph\xFAt",b=String(a.duration||"").trim()||x,k=Number.parseInt(String(a.maxAttempts??""),10),S=Number.isFinite(k)&&k>0?k:i==="exam"?2:0;return{id:String(a.id||`item-${n+1}`),type:i,title:String(a.title||`M\u1EE5c ${n+1}`),duration:b,questionCount:f,examId:String(a.examId||""),dueDate:String(a.dueDate||""),maxAttempts:S,required:a.required!==!1,visible:a.visible!==!1,url:o,rawContent:s,content:r,attachment:d}}function ge(t){const n=t&&typeof t=="object"?t:{},a=Array.isArray(n.lessons)?n.lessons.map(S=>({...S})):[],i=Array.isArray(n.units)?n.units.map((S,g)=>({id:String(S?.id||`unit-${g+1}`),title:String(S?.title||`UNIT ${g+1}`),visible:S?.visible!==!1,items:Array.isArray(S?.items)?S.items.map((A,N)=>Rt(A,N)):[]})):a.length>0?[{id:"unit-1",title:"UNIT 1",visible:!0,items:a.map((S,g)=>Rt(S,g))}]:[],s=Array.isArray(n.schedule)?n.schedule.map((S,g)=>({id:String(S?.id||`sch-${g+1}`),time:String(S?.time||"19:00"),dayLabel:String(S?.dayLabel||"H\xD4M NAY"),dayNumber:String(S?.dayNumber||"21"),title:String(S?.title||""),subtitle:String(S?.subtitle||""),status:["soon","due","quiz","upcoming"].includes(String(S?.status||""))?String(S.status):"upcoming"})):[],r=Number(n.ratingCount),o=n.status==="draft"?"draft":(n.status==="published","published"),d=n.gradingPolicy&&typeof n.gradingPolicy=="object"?n.gradingPolicy:{},u=Number(d.scale),m=Number(d.passScore),h=Number.parseInt(String(d.defaultMaxAttempts??""),10),f=Number.parseInt(String(d.defaultDueDays??""),10),x={scale:Number.isFinite(u)&&u>0?u:10,passScore:Number.isFinite(m)&&m>=0?m:5,defaultMaxAttempts:Number.isFinite(h)&&h>=0?h:2,defaultDueDays:Number.isFinite(f)&&f>=0?f:7,latePolicy:["allow","deduct","block"].includes(String(d.latePolicy||""))?String(d.latePolicy):"allow",configured:!!d.configured},b=n.publishSettings&&typeof n.publishSettings=="object"?n.publishSettings:{},k={mode:b.mode==="scheduled"?"scheduled":"immediate",openAt:String(b.openAt||""),closeAt:String(b.closeAt||""),allowPreviewBeforeOpen:!!b.allowPreviewBeforeOpen,showInCatalog:b.showInCatalog!==!1};return{...n,id:String(n.id||""),title:String(n.title||""),subtitle:String(n.subtitle||""),targetClass:n.targetClass!=null?String(n.targetClass):"",lessons:a,coverImage:String(n.coverImage||""),gradient:n.gradient||"from-rose-600 to-red-700",progress:Number.isFinite(Number(n.progress))?Number(n.progress):0,status:o,weeklySchedule:String(n.weeklySchedule||""),weekLabel:String(n.weekLabel||""),meetUrl:String(n.meetUrl||""),instructorName:n.instructorName!=null?String(n.instructorName):"C\xF4 Mai Hu\u1EF3nh",rating:String(n.rating||"4,9"),ratingCount:Number.isFinite(r)?r:32,gradingPolicy:x,publishSettings:k,units:i,schedule:s}}function za(t){if(!t||typeof t!="object")return t;const n=Array.isArray(t.units)?t.units:[],a=[];return n.forEach(i=>{!i||i.visible===!1||(i?.items||[]).forEach(s=>{if(!s||s.visible===!1)return;const r=s.attachment?{...s.attachment}:s.url?{type:/^https?:\/\/(drive|docs)\.google\.com\//i.test(s.url)?"drive":"link",name:s.title||"Li\xEAn k\u1EBFt h\u1ECDc t\u1EADp",url:s.url}:null;a.push({id:s.id,title:s.title,duration:s.duration||"15 ph\xFAt",rawContent:s.rawContent||"",content:s.content||un(s.rawContent||""),attachment:r,type:s.type,examId:s.examId||"",url:s.url||""})})}),t.lessons=a,t}function Qn(){if(e.currentUser?.role==="teacher"&&!e.previewingAsStudent)return String(e.currentUser.code||"COMAI").trim().toUpperCase();const t=Me();return String(t?.code||e.currentUser?.code||"GUEST").trim().toUpperCase()}function ns(t){if(Te())return On[t]&&typeof On[t]=="object"?On[t]:{};try{const n=localStorage.getItem(Un);if(!n)return{};const a=JSON.parse(n);return a&&typeof a[t]=="object"?a[t]:{}}catch{return{}}}function as(t,n){const a=n&&typeof n=="object"?n:{};if(On[t]=a,!Te())try{const i=localStorage.getItem(Un),s=i?JSON.parse(i)||{}:{};s[t]=a,localStorage.setItem(Un,JSON.stringify(s))}catch{}}function Ka(t){const n=t&&typeof t=="object"?t:{};return{items:n.items&&typeof n.items=="object"?{...n.items}:{},lastItemId:String(n.lastItemId||""),bookmarked:!!n.bookmarked}}function Yn(t){const n=String(t||"").trim();if(!n)return{items:{},lastItemId:"",bookmarked:!1};const a=Qn(),s=ns(a)[n]||{};let r=null;if(e.currentUser?.role==="teacher"&&!e.previewingAsStudent)r=e.data?.teacherAccount?.courseProgress?.[n]||e.currentUser?.courseProgress?.[n];else{const o=Me();r=(e.data?.students||[]).find(u=>String(u.code||"").trim().toUpperCase()===a)?.courseProgress?.[n]||o?.courseProgress?.[n]||(String(e.currentUser?.code||"").trim().toUpperCase()===a?e.currentUser?.courseProgress?.[n]:null)}if(r&&typeof r=="object"){const o=Ka(r);return!e.sessionToken&&s.items&&(o.items={...s.items,...o.items}),o}return Ka(s)}function is(t,n={}){const a=Qn();let i=null;e.currentUser?.role==="teacher"&&!e.previewingAsStudent?e.data&&(e.data.teacherAccount=e.data.teacherAccount||{code:"COMAI",role:"teacher"},i=e.data.teacherAccount):e.data?.students&&(i=e.data.students.find(d=>String(d.code||"").trim().toUpperCase()===a));const s=(i&&typeof i.courseProgress=="object"?{...i.courseProgress}:null)||ns(a),r=Ka(s[t]);typeof n.bookmarked=="boolean"&&(r.bookmarked=n.bookmarked);const o=String(n.itemId||"").trim();if(o){const d=r.items[o]||{},u=n.pct,m=typeof u=="number"&&Number.isFinite(u)?Math.max(0,Math.min(100,u)):n.completed!==!1?100:0;r.items[o]={pct:m,completed:n.completed!==void 0?!!n.completed:m>=100,score:n.score!==void 0?n.score:d.score??null,updatedAt:Date.now()},r.lastItemId=o}return s[t]=r,i&&(i.courseProgress=s),e.currentUser&&String(e.currentUser.code||"").trim().toUpperCase()===a&&(e.currentUser.courseProgress=s),as(a,s),s}async function ea(t,n={}){const a=String(t||"").trim();if(!a)return!1;const i=Qn();if(is(a,n),Z(),T(),!e.sessionToken)return!0;try{const s=await fetch("/api/course/progress",{method:"POST",headers:ye({"Content-Type":"application/json"}),body:JSON.stringify({courseId:a,...n})});if(!s.ok)return!1;const r=await s.json();if(r&&r.ok&&r.courseProgress){if(e.currentUser?.role==="teacher"&&!e.previewingAsStudent)e.data&&(e.data.teacherAccount=e.data.teacherAccount||{},e.data.teacherAccount.courseProgress=r.courseProgress),e.currentUser&&(e.currentUser.courseProgress=r.courseProgress);else{const o=(e.data?.students||[]).find(d=>String(d.code||"").trim().toUpperCase()===i);o&&(o.courseProgress=r.courseProgress),e.currentUser&&String(e.currentUser.code||"").trim().toUpperCase()===i&&(e.currentUser.courseProgress=r.courseProgress)}return as(i,r.courseProgress),Z(),T(),!0}return!1}catch{return!1}}function Vt(t,n=null,a=null){const i=ge(t),s=n||Yn(i.id),r=String(a||Qn()||"").trim().toUpperCase(),o=Array.isArray(e.data?.submissions)?e.data.submissions:[];let d=0,u=0,m=0,h=0,f=0,x=0,b=0,k=0,S=0,g=null,A=null,N=null;const L={};i.units.forEach((w,D)=>{!w||w.visible===!1||(w.items||[]).forEach((M,H)=>{if(M.visible===!1)return;const W=s.items?.[M.id]||{};let V=Number.isFinite(Number(W.pct))?Math.max(0,Math.min(100,Number(W.pct))):0,R=!!(W.completed||V>=100),F=W.score!==void 0&&W.score!==null?Number(W.score):null;if(M.type==="exam"&&M.examId&&r){const P=o.filter(j=>j.examId===M.examId&&String(j.studentCode||"").trim().toUpperCase()===r);if(P.length>0){const j=P[P.length-1],q=Number(j.score);Number.isFinite(q)&&(F=F!==null?Math.max(F,q):q),V=100,R=!0}}R&&(V=100),L[M.id]={pct:V,completed:R,score:F},f+=1,b+=V,R&&(x+=1),M.type==="exam"?(m+=1,R&&(h+=1),F!==null&&Number.isFinite(F)&&(k+=F,S+=1)):(d+=1,R&&(u+=1));const z={unit:w,uIdx:D,item:M,iIdx:H,status:L[M.id]};g||(g=z),!R&&!A&&(A=z),s.lastItemId&&s.lastItemId===M.id&&(N=z)})});const B=f>0?Math.round(b/f):0,v=S>0?k/S:null,E=(N&&!N.status.completed?N:null)||A||g;return{course:i,cp:s,totalLectures:d,doneLectures:u,totalExams:m,doneExams:h,totalItems:f,doneItems:x,overallPct:B,avgScore:v,resumeTarget:E,itemStatusMap:L}}function ss(t){const n=ot(t?.targetClass),a=new Set(n.map(r=>r.toUpperCase())),i=[],s=new Set;for(const r of[...e.data?.students||[],...e.data?.classmates||[]]){const o=String(r?.code||"").trim().toUpperCase();!o||s.has(o)||(s.add(o),i.push(r))}return a.size===0?i:i.filter(r=>a.has(String(r.className||"").trim().toUpperCase()))}function Fo(t){const n=String(t||"C\xF4 Mai Hu\u1EF3nh").trim();return/mai\s*hu[ỳy]nh/i.test(n)?"HM":Ct(n.replace(/^(cô|thầy|ms\.?|mr\.?)\s+/i,""))}function ta(){e.courseEditingId=null,e.courseTitleDraft="",e.courseSubDraft="",e.courseSelectedClasses=[],e.courseDraftLessons=[],e.courseEditingLessonIdx=-1,e.courseLessonTitleDraft="",e.courseLessonContentDraft="",e.courseLessonAttachmentDraft=null,e.courseShowAttachPanel=!1,e.courseAttachMode="choice",e.courseAttachDriveInput="",e.courseAttachError="",e.courseFormError="",e.courseStudioTab="content",e.courseStudioView="hub",e.courseStudioReturnView="hub",e.courseStudioTopicIdx=0,e.courseStudioItemTypeFilter="all",e.courseStudioEditorStep=1,e.courseStudioProgressClassFilter="ALL",e.courseStudioProgressNeedsRemindOnly=!1,e.courseStudioRenamingTopic=!1,e.courseStudioIsNewItem=!1,e.courseStudioDraft=null,e.courseStudioExpandedUnits={},e.courseStudioSelectedUnitIdx=0,e.courseStudioSelectedItemIdx=0,e.courseStudioItemDraft=null,e.courseStudioItemSnapshot=null,e.courseStudioShowClassPicker=!1,e.courseStudioEditingUnitIdx=-1,fe=!1,Pt=!1,$i=null,Re=null,Ve=null}function Gt(){const t=e.courseStudioDraft;if(!t||!Array.isArray(t.units)||t.units.length===0){e.courseStudioSelectedUnitIdx=-1,e.courseStudioSelectedItemIdx=-1,e.courseStudioItemDraft=null,e.courseStudioItemSnapshot=null;return}let n=Number.isInteger(e.courseStudioSelectedUnitIdx)?e.courseStudioSelectedUnitIdx:0;(n<0||n>=t.units.length)&&(n=0);let a=t.units[n]?.items||[],i=Number.isInteger(e.courseStudioSelectedItemIdx)?e.courseStudioSelectedItemIdx:0;if(a.length===0||i<0||i>=a.length){const r=t.units.findIndex(o=>(o.items||[]).length>0);if(r>=0)n=r,a=t.units[n].items,i=0;else{e.courseStudioSelectedUnitIdx=n,e.courseStudioSelectedItemIdx=-1,e.courseStudioItemDraft=null,e.courseStudioItemSnapshot=null;return}}e.courseStudioSelectedUnitIdx=n,e.courseStudioSelectedItemIdx=i;const s=Rt(a[i],i);e.courseStudioItemDraft={...s,attachment:s.attachment?{...s.attachment}:null},e.courseStudioItemSnapshot={...s,attachment:s.attachment?{...s.attachment}:null}}function rs(){const t=e.courseStudioDraft,n=e.courseStudioItemDraft,a=e.courseStudioSelectedUnitIdx,i=e.courseStudioSelectedItemIdx;if(!t||!n||a<0||a>=t.units.length||i<0||i>=(t.units[a]?.items||[]).length)return;const s=String(n.rawContent||"").trim(),r=Rt({...n,rawContent:s,content:un(s)},i);t.units[a].items[i]=r,e.courseStudioItemDraft={...r,attachment:r.attachment?{...r.attachment}:null}}const pn=[{key:"from-rose-600 to-red-700",label:"H\u1ED3ng Ng\u1ECDc",css:"linear-gradient(135deg, #E11D48, #9F1239)"},{key:"from-blue-600 to-indigo-700",label:"Xanh \u0110\u1EA1i D\u01B0\u01A1ng",css:"linear-gradient(135deg, #2563EB, #1E40AF)"},{key:"from-emerald-600 to-teal-700",label:"Xanh Ng\u1ECDc L\u1EE5c",css:"linear-gradient(135deg, #059669, #0F766E)"},{key:"from-amber-500 to-orange-600",label:"V\xE0ng H\u1ED5 Ph\xE1ch",css:"linear-gradient(135deg, #F59E0B, #EA580C)"},{key:"from-violet-600 to-purple-700",label:"T\xEDm H\u1ECDc Thu\u1EADt",css:"linear-gradient(135deg, #7C3AED, #6D28D9)"}];function Xa(t){return t==="document"?$.doc:t==="link"?$.paperclip:t==="exam"?$.clipboard:$.bookOpen}function Ja(t){if(!t)return"15 ph\xFAt";const n=String(t.duration||"").trim();if(t.type==="exam"){const a=Number(t.questionCount)||0,i=[];return a>0&&i.push(`${a} c\xE2u`),n&&i.push(n),i.length>0?i.join(" \xB7 "):"40 ph\xFAt"}return n||"15 ph\xFAt"}function Oo(t){const n=String(t||"").trim();if(!n)return"Kh\xF4ng h\u1EA1n";const a=n.match(/(\d{1,2})\/(\d{1,2})/);if(a)return`${a[1].padStart(2,"0")}/${a[2].padStart(2,"0")}`;const i=n.match(/(\d{4})-(\d{2})-(\d{2})/);return i?`${i[3]}/${i[2]}`:n.slice(0,16)}function os(t){if(!t)return"Kh\xF4ng h\u1EA1n \xB7 kh\xF4ng gi\u1EDBi h\u1EA1n";const n=Oo(t.dueDate),a=Number(t.maxAttempts)||0,i=a>0?`t\u1ED1i \u0111a ${a} l\u1EA7n`:"kh\xF4ng gi\u1EDBi h\u1EA1n";return`${n} \xB7 ${i}`}function qo(t){const n=String(t||"").trim();if(!n)return null;const a=n.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})(?:[^\d]+(\d{1,2}):(\d{2}))?/);if(a){const s=Number(a[1]),r=Number(a[2])-1,o=Number(a[3]),d=a[4]!==void 0?Number(a[4]):23,u=a[5]!==void 0?Number(a[5]):59,m=new Date(o,r,s,d,u,0);return Number.isNaN(m.getTime())?null:m.getTime()}const i=Date.parse(n);return Number.isFinite(i)?i:null}function cs(t){const n=ge(t),a=ot(n.targetClass),i=jo(n.targetClass),s=Array.isArray(n.units)?n.units:[],r=s.length,o=s.reduce((L,B)=>L+(B.items||[]).length,0),d=s.filter(L=>L.visible!==!1).length,u=s.some(L=>(L.items||[]).length===0),m=!!(n.title.trim()&&n.subtitle.trim()&&n.instructorName.trim()),h=i>0||a.length>0;let f;o===0?f={done:!1,cls:"is-todo",label:"C\u1EA7n l\xE0m"}:u||d===0?f={done:!1,cls:"is-wip",label:"\u0110ang so\u1EA1n"}:f={done:!0,cls:"is-done",label:"\u0110\xE3 xong"};const x=!!(n.gradingPolicy&&n.gradingPolicy.configured===!0),b=n.status==="published",k={info:{done:m,cls:m?"is-done":"is-todo",label:m?"\u0110\xE3 xong":"C\u1EA7n l\xE0m"},students:{done:h,cls:h?"is-done":"is-todo",label:h?"\u0110\xE3 xong":"C\u1EA7n l\xE0m"},content:f,grading:{done:x,cls:x?"is-done":"is-todo",label:x?"\u0110\xE3 xong":"C\u1EA7n l\xE0m"},publish:{done:b,cls:b?"is-done":"is-draft",label:b?"\u0110\xE3 xu\u1EA5t b\u1EA3n":"Ch\u01B0a xu\u1EA5t b\u1EA3n"}},S=Object.values(k).filter(L=>L.done).length,g=5-S,A=Math.round(S/5*100),N=S>=4;return{items:k,doneCount:S,remaining:g,pct:A,readyToPublish:N,totalUnits:r,totalItems:o,studentCount:i,selectedClasses:a}}function na(t){const n=ge(t),a=ss(n),i=ot(n.targetClass),s=new Set(i.map(v=>v.trim()).filter(Boolean));a.forEach(v=>{const E=String(v.className||"").trim();E&&s.add(E)});const r=Array.from(s);let o=String(e.courseStudioProgressClassFilter||"ALL");o!=="ALL"&&!r.some(v=>v.toUpperCase()===o.toUpperCase())&&(o="ALL");const d=o==="ALL"?a:a.filter(v=>String(v.className||"").trim().toUpperCase()===o.toUpperCase()),u=[];(n.units||[]).forEach((v,E)=>{!v||v.visible===!1||(v.items||[]).forEach((w,D)=>{!w||w.visible===!1||u.push({unit:v,uIdx:E,item:w,iIdx:D,linearIdx:u.length})})});const m=Array.isArray(e.data?.courseReminders)?e.data.courseReminders:[],h=new Set(m.filter(v=>v&&v.courseId===n.id).map(v=>String(v.studentCode||"").trim().toUpperCase())),f=Date.now(),x=d.map((v,E)=>{const w=String(v.code||"").trim().toUpperCase(),D=v.courseProgress?.[n.id]||{items:{}},M=Vt(n,D,v.code);let H=-1,W=null;u.forEach(F=>{const z=M.itemStatusMap[F.item.id];z&&(z.completed||z.pct>0)&&(H=Math.max(H,F.linearIdx)),D.lastItemId&&D.lastItemId===F.item.id&&(W=F,H=Math.max(H,F.linearIdx))});let V="Ch\u01B0a b\u1EAFt \u0111\u1EA7u";if(M.totalItems>0&&M.doneItems>=M.totalItems)V="\u0110\xE3 ho\xE0n th\xE0nh";else if(M.overallPct>0||M.doneItems>0||W){const F=W||M.resumeTarget;if(F&&F.unit&&F.item){const z=String(F.unit.title||"").trim();let P=String(F.item.title||"").trim();const j=z.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),q=P.replace(new RegExp(`^(?:E\\d+\\s+)?${j}\\s*[:\xB7\u2013-]?\\s*`,"i"),"").trim();q.length>=3&&(P=q),V=z?`${z} \xB7 ${P}`:P}}let R=0;return u.forEach(F=>{if(F.item.type!=="exam"||F.item.required===!1)return;const z=M.itemStatusMap[F.item.id];if(z&&z.completed)return;const P=qo(F.item.dueDate),j=P!==null&&P<f,q=H>F.linearIdx;(j||q)&&(R+=1)}),{student:v,codeUpper:w,avatarIdx:E%6,initials:Ct(v.name||v.code),currentLesson:V,overallPct:M.overallPct,avgScore:M.avgScore,doneItems:M.doneItems,totalItems:M.totalItems,overdueExams:R,reminded:h.has(w)}}),b=x.filter(v=>v.overallPct>0).map(v=>v.overallPct),k=b.length>0?b.reduce((v,E)=>v+E,0)/b.length:0,S=Math.max(25,Math.round(.6*k)),g=x.map(v=>{let E="on_track",w="is-ontrack",D="\u0110\xFAng ti\u1EBFn \u0111\u1ED9",M=!1;return v.overallPct===0&&v.doneItems===0?(E="not_started",w="is-notstarted",D="Ch\u01B0a b\u1EAFt \u0111\u1EA7u",M=!0):v.overdueExams>0?(E="overdue_exam",w="is-overdue",D=`N\u1EE3 ${v.overdueExams} \u0111\u1EC1 thi`,M=!0):v.overallPct<S&&(E="behind",w="is-behind",D="Ch\u1EADm ti\u1EBFn \u0111\u1ED9",M=!0),{...v,statusKey:E,statusCls:w,statusLabel:D,needsRemind:M}}),A=g.filter(v=>v.needsRemind),N=e.courseStudioProgressNeedsRemindOnly?A:g,L=g.map(v=>v.avgScore).filter(v=>v!==null&&Number.isFinite(v)),B=L.length>0?L.reduce((v,E)=>v+E,0)/L.length:null;return{allRows:g,visibleRows:N,needsRemindRows:A,classOptions:r,activeClassFilter:o,kpi:{total:g.length,inProgress:g.filter(v=>v.overallPct>0).length,notStarted:g.filter(v=>v.overallPct===0).length,avgScore:B}}}function Ro(t,n){if(!n||n.length===0){U("Ch\u01B0a c\xF3 d\u1EEF li\u1EC7u h\u1ECDc sinh \u0111\u1EC3 xu\u1EA5t file.","warning");return}const i="\uFEFF"+[["MaHS","HoTen","Lop","DangHocO","TienDo(%)","DiemTB","TrangThai"],...n.map(d=>[d.student.code||"",d.student.name||"",d.student.className||"",d.currentLesson,`${d.overallPct}%`,d.avgScore!==null&&Number.isFinite(d.avgScore)?nt(d.avgScore):"\u2013",d.statusLabel])].map(d=>d.map(u=>`"${String(u).replace(/"/g,'""')}"`).join(",")).join(`
`),s=new Blob([i],{type:"text/csv;charset=utf-8;"}),r=document.createElement("a");r.href=URL.createObjectURL(s);const o=String(t?.title||"khoa_hoc").toLowerCase().replace(/[^a-z0-9]+/gi,"_").replace(/^_+|_+$/g,"").slice(0,40)||"khoa_hoc";r.download=`tien_do_${o}.csv`,r.click(),setTimeout(()=>{try{URL.revokeObjectURL(r.href)}catch{}},1e3),U("\u0110\xE3 xu\u1EA5t b\u1EA3ng ti\u1EBFn \u0111\u1ED9 h\u1ECDc sinh (.csv)!","success")}async function Vo({courseId:t,studentCodes:n,message:a,reason:i}){if(Gn||!t||!Array.isArray(n)||n.length===0)return null;Gn=!0;try{const s=await fetch("/api/course/remind",{method:"POST",headers:ye({"Content-Type":"application/json"}),body:JSON.stringify({courseId:t,studentCodes:n,message:String(a||"").trim(),reason:String(i||"").trim()})}),r=await s.json().catch(()=>({}));return!s.ok||!r.ok?(U(r.error||"Kh\xF4ng th\u1EC3 g\u1EEDi nh\u1EAFc nh\u1EDF. Vui l\xF2ng th\u1EED l\u1EA1i.","error"),null):(e.data&&(e.data.courseReminders=Array.isArray(r.courseReminders)?r.courseReminders:e.data.courseReminders||[]),U(`\u0110\xE3 g\u1EEDi nh\u1EAFc nh\u1EDF t\u1EDBi ${r.sentCount||n.length} h\u1ECDc sinh!`,"success"),T(),r)}catch{return U("L\u1ED7i k\u1EBFt n\u1ED1i khi g\u1EEDi nh\u1EAFc nh\u1EDF.","error"),null}finally{Gn=!1}}function ls(t,n){if(!t||!Array.isArray(n)||n.length===0){U("Kh\xF4ng c\xF3 h\u1ECDc sinh n\xE0o c\u1EA7n nh\u1EAFc nh\u1EDF.","info");return}const a=n.length>1,i=n[0],s=a?`C\xF4 Mai nh\u1EAFc c\xE1c em ti\u1EBFp t\u1EE5c ho\xE0n th\xE0nh b\xE0i h\u1ECDc v\xE0 \u0111\u1EC1 thi trong kh\xF3a "${t.title}" nh\xE9!`:`C\xF4 Mai nh\u1EAFc ${i.student.name} (${i.statusLabel.toLowerCase()}) ti\u1EBFp t\u1EE5c ho\xE0n th\xE0nh b\xE0i h\u1ECDc trong kh\xF3a "${t.title}" nh\xE9!`,r=n.slice(0,6).map(m=>`<span class="cadmin-chip is-muted">${l(m.student.name)} (${l(m.student.code)})</span>`).join(""),o=n.length>6?`<span class="cadmin-chip is-muted">+${n.length-6} h\u1ECDc sinh kh\xE1c</span>`:"";Ee(a?`G\u1EEDi nh\u1EAFc nh\u1EDF (${n.length} h\u1ECDc sinh)`:`Nh\u1EAFc nh\u1EDF ${i.student.name}`,`
        <div class="cadmin-shell cadmin-modal-scope cadmin-remind-modal">
          <div>
            <div class="text-xs font-bold uppercase tracking-wider text-ink-muted mb-2">Ng\u01B0\u1EDDi nh\u1EADn (${n.length})</div>
            <div class="flex flex-wrap gap-1.5">${r}${o}</div>
          </div>
          <div class="cadmin-field">
            <label for="cadmin-remind-message" class="cadmin-field-label">L\u1EDDi nh\u1EAFn g\u1EEDi h\u1ECDc sinh</label>
            <textarea id="cadmin-remind-message" class="cadmin-textarea" rows="3">${l(s)}</textarea>
          </div>
          <div class="flex flex-wrap items-center justify-end gap-2.5 pt-2">
            <button type="button" id="btn-cadmin-remind-cancel" class="cadmin-btn-outline cadmin-btn-sm">H\u1EE7y</button>
            <button type="button" id="btn-cadmin-confirm-remind" class="cadmin-btn-primary cadmin-btn-sm">
              G\u1EEDi nh\u1EAFc nh\u1EDF (${n.length})
            </button>
          </div>
        </div>
      `,"max-w-lg");const d=document.getElementById("btn-cadmin-remind-cancel");d&&(d.onclick=ie);const u=document.getElementById("btn-cadmin-confirm-remind");u&&(u.onclick=async()=>{u.disabled=!0,u.textContent="\u0110ang g\u1EEDi...";const m=document.getElementById("cadmin-remind-message"),h=m?m.value.trim():s,f=n.map(b=>b.student.code).filter(Boolean),x=a?"C\u1EA7n nh\u1EAFc nh\u1EDF ti\u1EBFn \u0111\u1ED9":i.statusLabel;ie(),await Vo({courseId:t.id,studentCodes:f,message:h,reason:x})})}function Za(){const t=e.courseStudioItemDraft;if(!t)return;const n=t.type||"lecture",a=mn(n),i=String(t.title||"").trim()||"Ch\u01B0a \u0111\u1EB7t t\xEAn m\u1EE5c",s=Ja(t),r=document.getElementById("cadmin-preview-icon");r&&(r.className=`cadmin-item-icon is-${n}`,r.innerHTML=Xa(n));const o=document.getElementById("cadmin-preview-title");o&&(o.textContent=i);const d=document.getElementById("cadmin-preview-meta");d&&(d.textContent=s);const u=document.getElementById("cadmin-preview-badge");u&&(u.className=`cadmin-chip is-${n}`,u.textContent=a);const m=document.getElementById("cadmin-crumb-item-title");m&&(m.textContent=i);const h=document.getElementById("cadmin-step1-summary");h&&(h.textContent=`${a} \xB7 ${i}`);const f=document.getElementById("cadmin-step2-summary");f&&(f.textContent=s);const x=document.getElementById("cadmin-step3-summary");x&&(x.textContent=os(t));const b=document.getElementById("cadmin-step4-summary");b&&(b.textContent=`${t.visible!==!1?"Hi\u1EC3n th\u1ECB":"\u0110ang \u1EA9n"} \xB7 ${t.required!==!1?"B\u1EAFt bu\u1ED9c":"T\u1EF1 ch\u1ECDn"}`)}function de(){const t=e.courseStudioDraft;if(!t)return;const n=document.getElementById("cadmin-info-title")||document.getElementById("cstudio-info-title")||document.getElementById("cstudio-title-input");n&&(t.title=n.value);const a=document.getElementById("cadmin-info-desc")||document.getElementById("cstudio-info-desc");a&&(t.subtitle=a.value);const i=document.getElementById("cadmin-info-instructor")||document.getElementById("cstudio-info-instructor");i&&(t.instructorName=i.value.trim()||"C\xF4 Mai Hu\u1EF3nh");const s=document.getElementById("cadmin-week-label")||document.getElementById("cstudio-week-label");s&&(t.weekLabel=s.value);const r=document.getElementById("cadmin-weekly-schedule")||document.getElementById("cstudio-weekly-schedule");r&&(t.weeklySchedule=r.value);const o=document.getElementById("cadmin-meet-url")||document.getElementById("cstudio-meet-url");o&&(t.meetUrl=o.value.trim());const d=document.getElementById("cadmin-grading-scale"),u=document.getElementById("cadmin-grading-pass"),m=document.getElementById("cadmin-grading-attempts"),h=document.getElementById("cadmin-grading-due-days"),f=document.getElementById("cadmin-grading-late");if(d||u||m||h||f){if(t.gradingPolicy=t.gradingPolicy||{scale:10,passScore:5,defaultMaxAttempts:2,defaultDueDays:7,latePolicy:"allow",configured:!1},d){const k=Number(d.value);Number.isFinite(k)&&k>0&&(t.gradingPolicy.scale=k)}if(u){const k=Number(u.value);Number.isFinite(k)&&k>=0&&(t.gradingPolicy.passScore=k)}if(m){const k=parseInt(m.value,10);Number.isFinite(k)&&k>=0&&(t.gradingPolicy.defaultMaxAttempts=k)}if(h){const k=parseInt(h.value,10);Number.isFinite(k)&&k>=0&&(t.gradingPolicy.defaultDueDays=k)}f&&(t.gradingPolicy.latePolicy=f.value||"allow")}const x=document.getElementById("cadmin-publish-open-at"),b=document.getElementById("cadmin-publish-close-at");if((x||b)&&(t.publishSettings=t.publishSettings||{mode:"immediate",openAt:"",closeAt:"",allowPreviewBeforeOpen:!1,showInCatalog:!0},x&&(t.publishSettings.openAt=x.value||""),b&&(t.publishSettings.closeAt=b.value||"")),e.courseStudioItemDraft){const k=e.courseStudioItemDraft,S=document.getElementById("cadmin-item-title")||document.getElementById("cstudio-item-title");S&&(k.title=S.value);const g=document.getElementById("cadmin-item-questions")||document.getElementById("cstudio-item-questions");if(g){const w=parseInt(g.value,10);k.questionCount=Number.isFinite(w)&&w>=0?w:0}const A=document.getElementById("cadmin-item-duration")||document.getElementById("cstudio-item-duration");A&&(k.duration=A.value);const N=document.getElementById("cadmin-item-exam-select")||document.getElementById("cstudio-item-exam-select");N&&(k.examId=N.value);const L=document.getElementById("cadmin-item-due")||document.getElementById("cstudio-item-due");L&&(k.dueDate=L.value);const B=document.getElementById("cadmin-item-attempts")||document.getElementById("cstudio-item-attempts");if(B){const w=parseInt(B.value,10);k.maxAttempts=Number.isFinite(w)&&w>=0?w:0}const v=document.getElementById("cadmin-item-url")||document.getElementById("cstudio-item-url");v&&(k.url=v.value.trim());const E=document.getElementById("cadmin-item-content")||document.getElementById("cstudio-item-content");E&&(k.rawContent=E.value,k.content=un(E.value))}}async function xe({publish:t=!1,unpublish:n=!1,silent:a=!1,nextView:i=null}={}){if(fe||!e.courseStudioDraft)return!1;de(),e.courseStudioView==="item_editor"&&rs();const s=e.courseStudioDraft,r=String(s.title||"").trim();if(!r){if(a)return!1;e.courseFormError="Vui l\xF2ng nh\u1EADp T\xEAn kh\xF3a h\u1ECDc tr\u01B0\u1EDBc khi l\u01B0u.",e.courseStudioView="info",T();const b=document.getElementById("cadmin-info-title")||document.getElementById("cstudio-title-input");return b&&b.focus(),!1}s.title=r,t?s.status="published":n&&(s.status="draft"),za(s),e.data.courses=Array.isArray(e.data.courses)?e.data.courses:[];const o=e.data.courses.slice(),d=ge(JSON.parse(JSON.stringify(s)));za(d);const u=Le(),h=ot(d.targetClass).filter(b=>!u.some(k=>k.toUpperCase()===b.toUpperCase()));if(h.length>0){e.data.classInfo=e.data.classInfo||{};const b=[...u,...h];e.data.classInfo.classes=b,e.data.classes=[...b]}const f=e.data.courses.findIndex(b=>b.id===(e.courseEditingId||d.id));f>=0?e.data.courses[f]=d:e.data.courses.push(d),fe=!0,e.courseFormError="",a||T();const x=await Ie(!0);return fe=!1,x?(e.courseEditingId=d.id,e.courseStudioDraft=ge(JSON.parse(JSON.stringify(d))),i&&(e.courseStudioView=i),e.courseStudioView==="item_editor"&&Gt(),Z(),T(),a||U(t?"\u0110\xE3 xu\u1EA5t b\u1EA3n kh\xF3a h\u1ECDc cho h\u1ECDc sinh!":n?"\u0110\xE3 chuy\u1EC3n kh\xF3a h\u1ECDc v\u1EC1 B\u1EA3n nh\xE1p.":"\u0110\xE3 l\u01B0u thay \u0111\u1ED5i kh\xF3a h\u1ECDc!","success"),!0):(e.data.courses=o,e.courseFormError="Kh\xF4ng th\u1EC3 l\u01B0u kh\xF3a h\u1ECDc l\xEAn m\xE1y ch\u1EE7. Vui l\xF2ng th\u1EED l\u1EA1i.",T(),!1)}function aa(){ta(),e.courseStudioDraft=ge({id:`course-${Date.now()}`,title:"",subtitle:"",targetClass:"",status:"draft",weeklySchedule:"",weekLabel:"",meetUrl:"",instructorName:e.currentUser?.name||"C\xF4 Mai Hu\u1EF3nh",rating:"5,0",ratingCount:0,coverImage:"",gradient:"from-rose-600 to-red-700",progress:0,gradingPolicy:{scale:10,passScore:5,defaultMaxAttempts:2,defaultDueDays:7,latePolicy:"allow",configured:!1},publishSettings:{mode:"immediate",openAt:"",closeAt:"",allowPreviewBeforeOpen:!1,showInCatalog:!0},units:[],schedule:[],lessons:[]}),za(e.courseStudioDraft),e.courseStudioView="info",e.courseStudioReturnView="hub",e.courseStudioTopicIdx=0,e.courseStudioExpandedUnits={},e.courseStudioSelectedUnitIdx=-1,e.courseStudioSelectedItemIdx=-1,Gt(),e.courseSubTab="editor",e.courseJourneyCourseId=null,Z(),T()}function hn(t,n={}){const a=(e.data?.courses||[]).find(d=>d.id===t);if(!a)return;ta();const i=ge(JSON.parse(JSON.stringify(a)));e.courseEditingId=i.id,e.courseStudioDraft=i;const s=i.units.findIndex(d=>(d.items||[]).length>0),r=s>=0?s:0,o={};i.units[r]&&(o[i.units[r].id]=!0),e.courseStudioView=n.view||"hub",e.courseStudioReturnView="hub",e.courseStudioTopicIdx=r,e.courseStudioExpandedUnits=o,e.courseStudioSelectedUnitIdx=r,e.courseStudioSelectedItemIdx=0,Gt(),e.courseSubTab="editor",e.courseJourneyCourseId=null,n.silent||(Z(),T())}function ds(t,n,{isNew:a=!1}={}){const i=e.courseStudioDraft;!i||!i.units?.[t]?.items?.[n]||(e.courseStudioTopicIdx=t,e.courseStudioSelectedUnitIdx=t,e.courseStudioSelectedItemIdx=n,e.courseStudioEditorStep=1,e.courseStudioIsNewItem=!!a,Gt(),e.courseStudioView="item_editor",Z(),T())}function fn(t,n,a,i){const s=e.courseStudioDraft;if(!s||!Array.isArray(s.units))return!1;const r=s.units[t],o=s.units[a];if(!r||!o||n<0||n>=r.items.length||i<0||i>=o.items.length||t===a&&n===i)return!1;const d=e.courseStudioSelectedUnitIdx>=0&&e.courseStudioSelectedItemIdx>=0?s.units[e.courseStudioSelectedUnitIdx]?.items[e.courseStudioSelectedItemIdx]:null,[u]=r.items.splice(n,1);return o.items.splice(i,0,u),d&&s.units.forEach((m,h)=>{const f=m.items.indexOf(d);f>=0&&(e.courseStudioSelectedUnitIdx=h,e.courseStudioSelectedItemIdx=f)}),Gt(),T(),xe({publish:!1,silent:!0}),!0}function gn(t,n){const a=e.courseStudioDraft;if(!a||!Array.isArray(a.units)||t<0||n<0||t>=a.units.length||n>=a.units.length||t===n)return!1;const i=a.units[e.courseStudioTopicIdx]||null,[s]=a.units.splice(t,1);if(a.units.splice(n,0,s),i){const r=a.units.indexOf(i);r>=0&&(e.courseStudioTopicIdx=r,e.courseStudioSelectedUnitIdx=r)}return Gt(),T(),xe({publish:!1,silent:!0}),!0}function Go(t=0,n="ENGLISH 12"){const a=`${Math.max(0,Math.min(100,Math.round(Number(t)||0)))}%`,i=String(n||"ENGLISH 12").trim().slice(0,14).toUpperCase();return`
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
          <text x="243" y="73" text-anchor="middle" font-family="Outfit, Be Vietnam Pro, sans-serif" font-size="13.5" font-weight="900" fill="var(--cj-bus-dark)">${l(a)}</text>
        </g>

        <!-- Double-Decker Bus -->
        <g>
          <rect x="184" y="96" width="120" height="58" rx="11" fill="var(--cj-bus)" />
          <rect x="184" y="138" width="120" height="16" rx="4" fill="var(--cj-bus-dark)" />
          <rect x="188" y="122" width="112" height="4" fill="var(--cj-sun)" opacity="0.9" />
          <!-- Destination Sign -->
          <rect x="206" y="88" width="76" height="12" rx="4" fill="var(--cj-bus-dark)" />
          <text x="244" y="97" text-anchor="middle" font-family="Outfit, Be Vietnam Pro, sans-serif" font-size="7.5" font-weight="800" fill="#ffffff" letter-spacing="0.4">${l(i)}</text>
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
    `}function Wo(){return`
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
    `}function zo(t){if(e.currentUser?.role==="teacher"){hn(t);return}const n=(e.data?.courses||[]).find(i=>i.id===t),a=n?ge(n):null;if(a){if(e.courseJourneyCourseId=a.id,e.courseJourneyTab="journey",e.courseJourneySelectedDay=null,!e.courseJourneyExpandedUnits[a.id]){const i=a.units.filter(o=>o&&o.visible!==!1),r=i.find(o=>(o.items||[]).some(d=>d.visible!==!1))||i[0];e.courseJourneyExpandedUnits[a.id]=r?{[r.id]:!0}:{}}e.screen="student",e.studentTab="courses",e.courseJourneyPreviewMode=!1,e.courseJourneyReturnTarget="list",Z(),T(),Ne()}}function Ko(t){const n=String(t||"").trim(),a=n.match(/^(.*?)\s*([·–-])\s*([^·–-]+)$/);return a?`${l(a[1])} ${l(a[2])} <span>${l(a[3])}</span>`:l(n)}function Xo(t){const n=String(t?.title||"ENGLISH").trim();return(n.split(/[·–-]/)[0].trim()||n).slice(0,14)}function al(t){return t==="soon"?{cls:"is-soon",label:"S\u1EAEP \u0110I"}:t==="due"?{cls:"is-due",label:"H\u1EA0N N\u1ED8P"}:t==="quiz"?{cls:"is-quiz",label:"KI\u1EC2M TRA"}:{cls:"is-upcoming",label:"S\u1EAEP T\u1EDAI"}}function us(t){const n=Me(),a=e.currentUser?.role==="teacher"&&!e.previewingAsStudent?e.currentUser?.code||"COMAI":n?.code||e.currentUser?.code||"",i=Vt(t,null,a),{course:s,cp:r,itemStatusMap:o,resumeTarget:d}=i,u=["journey","handbook"].includes(e.courseJourneyTab)?e.courseJourneyTab:"journey",m=e.data?.teacherAccount?.avatarUrl||"",h=Fo(s.instructorName),f=m?`<img src="${l(m)}" alt="${l(s.instructorName)}" />`:l(h),x=Xo(s),b=e.courseJourneyExpandedUnits[s.id]||{},k=s.units.map((N,L)=>({unit:N,uIdx:L})).filter(({unit:N})=>N&&N.visible!==!1),S=k.find(({unit:N})=>(N.items||[]).some(L=>L.visible!==!1)),g=S?S.uIdx:k[0]?.uIdx??-1;let A="";if(u==="journey"){const N=d?`
          <div class="cjourney-resume-card">
            <div class="cjourney-resume-play" aria-hidden="true">${$.play}</div>
            <div class="cjourney-resume-copy">
              <span class="text-xs font-bold opacity-80">\u0110ang d\u1EEBng \u1EDF</span>
              <span class="text-sm font-extrabold truncate">${l(d.item.title)}</span>
            </div>
            <button
              type="button"
              id="btn-journey-resume"
              data-resume-item="${d.uIdx}:${d.iIdx}"
              class="btn-cobalt cjourney-resume-btn cursor-pointer"
            >\u0110i ti\u1EBFp</button>
          </div>
        `:"",L=k.length===0?'<div class="cjourney-station-card"><p class="text-sm text-ink-muted m-0">C\xF4 Mai \u0111ang chu\u1EA9n b\u1ECB c\xE1c tr\u1EA1m b\xE0i h\u1ECDc cho kh\xF3a n\xE0y.</p></div>':k.map(({unit:B,uIdx:v},E)=>{const w=(B.items||[]).map((j,q)=>({item:j,origIdx:q})).filter(j=>j.item.visible!==!1),D=w.length>0,M=D&&(Object.prototype.hasOwnProperty.call(b,B.id)?!!b[B.id]:v===g),H=D?M?"is-bus":"is-num":"is-lock",W=D?M?$.bus:String(E+1):$.lock;let V=0;const R={lecture:0,document:0,exam:0,link:0};w.forEach(({item:j})=>{o[j.id]?.completed&&(V+=1),R[j.type]=(R[j.type]||0)+1});const F=[];R.lecture>0&&F.push(`${R.lecture} b\xE0i gi\u1EA3ng`),R.document>0&&F.push(`${R.document} t\xE0i li\u1EC7u`),R.exam>0&&F.push(`${R.exam} \u0111\u1EC1 thi`),R.link>0&&F.push(`${R.link} li\xEAn k\u1EBFt`);const z=D?`\u0110\xE3 d\xF9ng ${V}/${w.length} v\xE9${F.length?` \xB7 ${F.join(" \xB7 ")}`:""}`:"S\u1EAFp m\u1EDF \xB7 c\xF4 Mai \u0111ang chu\u1EA9n b\u1ECB";let P="";return D&&M?P=w.map(({item:j,origIdx:q})=>{const G=o[j.id]||{pct:0,completed:!1,score:null},J=j.type==="document"?"is-doc":j.type==="lecture"?"is-lecture":j.type==="link"?"is-link":"is-exam",ae=[mn(j.type)];j.type==="exam"&&j.questionCount>0&&ae.push(`${j.questionCount} c\xE2u`),j.duration&&ae.push(j.duration);const re=!G.completed&&G.pct>0&&G.pct<100?G.pct:j.type==="exam"&&G.score!==null?100:0;let Y='<span class="cjourney-stamp is-new"><span>M\u1EDAI</span></span>';return j.type==="exam"&&G.score!==null&&Number.isFinite(G.score)?Y=`<span class="cjourney-stamp is-score"><span>${l(nt(G.score))}</span><small style="font-size:0.54rem;font-weight:800;">\u0110I\u1EC2M</small></span>`:G.completed||G.pct>=100?Y='<span class="cjourney-stamp is-done"><span>XONG</span></span>':G.pct>0&&(Y=`<span class="cjourney-stamp is-progress"><span>${Math.round(G.pct)}%</span></span>`),`
                        <button
                          type="button"
                          data-open-journey-item="${v}:${q}"
                          class="cjourney-ticket cursor-pointer"
                        >
                          <span class="cjourney-ticket-stub ${J}" aria-hidden="true">
                            ${Ho(j.type)}
                          </span>
                          <span class="cjourney-ticket-body">
                            <span class="cjourney-ticket-title">${l(j.title)}</span>
                            <span class="cjourney-ticket-meta">${l(ae.join(" \xB7 "))}</span>
                            ${re>0?`<span class="cjourney-ticket-bar" aria-hidden="true"><span class="cjourney-ticket-bar-fill" style="width:${re}%"></span></span>`:""}
                          </span>
                          ${Y}
                        </button>
                      `}).join(""):D&&(P=`<div class="cjourney-mini-stamps">${w.slice(0,12).map(({item:q})=>{const G=o[q.id]||{pct:0,completed:!1,score:null};return`<span class="cjourney-mini-stamp ${q.type==="exam"&&G.score!==null?"is-score":G.completed||G.pct>=100?"is-done":G.pct>0?"is-progress":""}" title="${l(q.title)}"></span>`}).join("")}</div>`),`
                  <article class="cjourney-station">
                    <span class="cjourney-station-node ${H}" aria-hidden="true">${W}</span>
                    <div class="cjourney-station-card">
                      <button
                        type="button"
                        ${D?`data-toggle-journey-station="${v}"`:"disabled"}
                        class="cjourney-station-head ${D?"cursor-pointer":""}"
                        aria-expanded="${D?String(M):"false"}"
                      >
                        <span class="min-w-0 flex-1">
                          <span class="block text-xs font-extrabold uppercase tracking-wider" style="color: var(--color-accent);">TR\u1EA0M ${E+1}</span>
                          <span class="block text-base font-extrabold font-display mt-0.5" style="color: var(--color-ink);">${l(B.title)}</span>
                          <span class="block text-xs font-semibold mt-0.5" style="color: var(--color-muted);">${l(z)}</span>
                        </span>
                        ${D?`<span class="shrink-0" style="color: var(--color-muted);">${M?$.chevronUp:$.chevronDown}</span>`:""}
                      </button>
                      ${P}
                    </div>
                  </article>
                `}).join("");A=`
        ${N}
        <h2 class="cjourney-section-title">C\xE1c tr\u1EA1m tr\xEAn h\xE0nh tr\xECnh</h2>
        <div class="cjourney-timeline">
          ${L}
        </div>
      `}else{const N=ss(s),L=["#e11d48","#f59e0b","#10b981","#2563eb"],B=N.slice(0,4).map((E,w)=>`<span class="cjourney-passenger-chip" style="background-color:${L[w%L.length]};" title="${l(E.name)}">${l(Ct(E.name))}</span>`).join(""),v=N.length>4?`<span class="cjourney-passenger-chip" style="background-color: var(--color-primary-dark, #7f1d1d);">+${N.length-4}</span>`:"";A=`
        <section class="cjourney-passport-card" aria-label="H\u1ED9 chi\u1EBFu h\u1ECDc t\u1EADp">
          <div class="text-xs font-extrabold uppercase tracking-widest opacity-80">H\u1ED8 CHI\u1EBEU H\u1ECCC T\u1EACP</div>
          <h2 class="text-lg sm:text-xl font-black font-display mt-1 mb-0 text-white">${l(s.title)}</h2>
          <div class="cjourney-passport-stamps">
            <div class="cjourney-passport-stamp">
              <span class="text-base font-black leading-none">${k.length}</span>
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
              <span class="text-base font-black leading-none">${i.avgScore!==null?l(nt(i.avgScore)):"\u2013"}</span>
              <span class="text-[10px] font-extrabold mt-1">\u0110I\u1EC2M TB</span>
            </div>
          </div>
        </section>

        <div class="cjourney-notebook-card">
          ${l(s.subtitle||"Kh\xF3a h\u1ECDc ti\u1EBFng Anh b\xE1m s\xE1t ch\u01B0\u01A1ng tr\xECnh v\xE0 c\u1EA5u tr\xFAc \u0111\u1EC1 thi THPT. M\u1ED7i tr\u1EA1m (Unit) g\u1ED3m b\xE0i gi\u1EA3ng t\u1EEB v\u1EF1ng, ng\u1EEF ph\xE1p, t\xE0i li\u1EC7u, tr\xF2 ch\u01A1i luy\u1EC7n t\u1EADp v\xE0 \u0111\u1EC1 thi ch\u1EA5m \u0111i\u1EC3m t\u1EF1 \u0111\u1ED9ng.")}
        </div>

        <div class="cjourney-passengers-card">
          <div class="min-w-0">
            <div class="text-xs font-extrabold uppercase tracking-wider mb-2" style="color: var(--color-accent);">H\xC0NH KH\xC1CH C\xD9NG CHUY\u1EBEN</div>
            <div class="cjourney-avatar-stack">
              ${N.length>0?B+v:'<span class="text-xs font-semibold" style="color: var(--color-muted);">\u0110ang c\u1EADp nh\u1EADt danh s\xE1ch l\u1EDBp</span>'}
            </div>
          </div>
          <div class="text-xs sm:text-sm font-extrabold tabular-nums" style="color: var(--color-ink);">
            ${l(s.title)} \xB7 ${N.length} h\u1ECDc sinh
          </div>
        </div>
      `}return`
      <div class="cjourney-page">
        <div class="cjourney-container">
          <section class="cjourney-hero" aria-label="T\u1ED5ng quan kh\xF3a h\u1ECDc">
            <div class="cjourney-topbar">
              <button type="button" id="btn-journey-back" class="cjourney-round-btn cursor-pointer" aria-label="Quay l\u1EA1i danh s\xE1ch kh\xF3a h\u1ECDc" title="Quay l\u1EA1i">
                ${$.backArrow}
              </button>
              <button type="button" id="btn-journey-bookmark" class="cjourney-round-btn ${r.bookmarked?"is-bookmarked":""} cursor-pointer" aria-label="\u0110\xE1nh d\u1EA5u kh\xF3a h\u1ECDc" aria-pressed="${r.bookmarked?"true":"false"}">
                ${r.bookmarked?$.bookmarkFilled:$.bookmark}
              </button>
            </div>

            <span class="cjourney-badge-pill">H\xE0nh tr\xECnh h\u1ECDc t\u1EADp</span>
            <h1 class="cjourney-hero-title">${Ko(s.title)}</h1>
            <div class="cjourney-hero-sub">
              <span class="cjourney-avatar-hm">${f}</span>
              <span>${l(s.instructorName)} d\u1EABn \u0111\u01B0\u1EDDng \xB7 ${i.totalItems} b\xE0i h\u1ECDc</span>
            </div>

            <div class="cjourney-hero-svg-wrap">
              ${Go(i.overallPct,x)}
            </div>
          </section>

          <div class="cjourney-stats-pair">
            <div class="cjourney-stat-card">
              <span class="cjourney-stat-icon" aria-hidden="true">${$.bookOpen}</span>
              <div class="min-w-0">
                <div class="cjourney-stat-val">${i.doneLectures}/${i.totalLectures}</div>
                <div class="cjourney-stat-lbl">b\xE0i \u0111\xE3 \u0111\u1ECDc</div>
              </div>
            </div>
            <div class="cjourney-stat-card">
              <span class="cjourney-stat-icon" aria-hidden="true">${$.clipboard}</span>
              <div class="min-w-0">
                <div class="cjourney-stat-val">${i.doneExams}/${i.totalExams}</div>
                <div class="cjourney-stat-lbl">\u0111\u1EC1 \u0111\xE3 l\xE0m</div>
              </div>
            </div>
          </div>

          <nav class="cjourney-tabs" role="tablist" aria-label="Chuy\u1EC3n m\u1EE5c trong kh\xF3a h\u1ECDc">
            <button type="button" role="tab" aria-selected="${u==="journey"}" data-journey-tab="journey" class="cjourney-tab ${u==="journey"?"is-active":""} cursor-pointer">
              ${$.bus}
              <span>H\xE0nh tr\xECnh</span>
            </button>
            <button type="button" role="tab" aria-selected="${u==="handbook"}" data-journey-tab="handbook" class="cjourney-tab ${u==="handbook"?"is-active":""} cursor-pointer">
              ${$.bookOpen}
              <span>S\u1ED5 tay l\u1EDBp</span>
            </button>
          </nav>

          ${A}
        </div>
        <div class="cjourney-footer-wave">
          ${Wo()}
        </div>
      </div>
    `}function ia(){return e.currentUser?.role==="teacher"&&e.teacherTab==="courses"&&e.courseSubTab==="editor"&&e.courseStudioView==="preview"}function Jo({url:t,title:n="",fileName:a="",isDocx:i=!1,isText:s=!1,viewerIdPrefix:r="journey"}){const o=String(n||a||"Xem tr\u01B0\u1EDBc t\xE0i li\u1EC7u").trim(),d=i?document.getElementById(`${r}-docx-viewer`):s?document.getElementById(`${r}-text-viewer`):null;let u="";if(i&&d){const b=d.cloneNode(!0);b.querySelectorAll("section.docx").forEach(k=>{k.style.zoom="1"}),u=`<div class="docx-wrap">${b.innerHTML}</div>`}else if(s&&d)u=`<pre class="text-wrap">${l(d.textContent||"")}</pre>`;else if(t){C.open(t,"_blank","noopener,noreferrer")||U("Tr\xECnh duy\u1EC7t \u0111\xE3 ch\u1EB7n c\u1EEDa s\u1ED5 m\u1EDBi. Vui l\xF2ng cho ph\xE9p m\u1EDF tab m\u1EDBi.","warning");return}const m=`<!DOCTYPE html><html lang="vi"><head><meta charset="UTF-8" /><meta name="viewport" content="width=device-width,initial-scale=1.0" /><title>${l(o)}</title><style>*{box-sizing:border-box}body{margin:0;font-family:"Be Vietnam Pro",system-ui,-apple-system,sans-serif;background:#f1f5f9;color:#0f172a}.bar{position:sticky;top:0;z-index:10;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 14px;background:#ffffff;border-bottom:1px solid #e2e8f0}.bar-title{font-weight:800;font-size:14px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.bar-actions{display:flex;gap:8px;flex-shrink:0}.btn{display:inline-flex;align-items:center;justify-content:center;padding:8px 14px;border-radius:9999px;font-size:13px;font-weight:700;text-decoration:none;cursor:pointer;border:1px solid #cbd5e1;background:#fff;color:#0f172a;white-space:nowrap}.btn-primary{background:#155e94;border-color:#155e94;color:#fff}.main{max-width:960px;margin:16px auto;padding:0 12px 40px}.docx-wrap{background:#334155;padding:16px;border-radius:16px;overflow-x:auto;touch-action:pan-x pan-y pinch-zoom}.docx-wrap .docx-wrapper{background:transparent!important;padding:0!important;display:flex;flex-direction:column;align-items:center;gap:14px;width:100%}.docx-wrap section.docx{margin:0 auto!important;box-shadow:0 8px 24px rgba(0,0,0,.22)}.text-wrap{background:#fff;border:1px solid #e2e8f0;border-radius:16px;padding:20px;white-space:pre-wrap;word-break:break-word;font-family:inherit;font-size:15px;line-height:1.7}@media (max-width:640px){.main{margin:10px auto;padding:0 8px 32px}.docx-wrap{padding:10px 6px;border-radius:12px}.text-wrap{padding:14px;font-size:14px}}@media print{.bar{display:none}body{background:#fff}.main{margin:0;padding:0;max-width:none}.docx-wrap{background:#fff;padding:0;overflow:visible}.docx-wrap section.docx{zoom:1!important;box-shadow:none!important}}</style></head><body><div class="bar"><div class="bar-title">${l(o)}</div><div class="bar-actions"><button type="button" class="btn" onclick="window.print()">In</button>${t?`<a class="btn btn-primary" href="${l(t)}" download>T\u1EA3i file g\u1ED1c</a>`:""}</div></div><div class="main">${u}</div><script>(function(){function fit(){var wrap=document.querySelector('.docx-wrap');if(!wrap)return;var pages=wrap.querySelectorAll('section.docx');if(!pages.length)return;var cs=getComputedStyle(wrap);var pad=(parseFloat(cs.paddingLeft)||0)+(parseFloat(cs.paddingRight)||0)+4;var avail=Math.max(220,wrap.clientWidth-pad);pages.forEach(function(p){p.style.zoom='1';var w=p.offsetWidth||794;if(w>avail){p.style.zoom=String(Math.max(0.25,Math.min(1,avail/w)));}});}if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',fit);}else{fit();}window.addEventListener('resize',fit);setTimeout(fit,80);})();<\/script></body></html>`,h=new Blob([m],{type:"text/html;charset=utf-8"}),f=URL.createObjectURL(h);if(!C.open(f,"_blank","noopener,noreferrer")){URL.revokeObjectURL(f),U("Tr\xECnh duy\u1EC7t \u0111\xE3 ch\u1EB7n tab m\u1EDBi. Vui l\xF2ng cho ph\xE9p m\u1EDF c\u1EEDa s\u1ED5 b\u1EADt l\xEAn.","warning");return}setTimeout(()=>URL.revokeObjectURL(f),6e4)}function ms({url:t,fileName:n="",fileType:a="",title:i="",isDrive:s=!1,isWebLink:r=!1,linkPreview:o=null,viewerIdPrefix:d="journey",showDownloadAlways:u=!1}){const m=String(t||"").trim();if(!m)return{html:"",hasPreview:!1,isDocx:!1,isText:!1};const h=String(a||"").trim().toUpperCase(),f=String(n||"").trim().toLowerCase(),x=m.toLowerCase(),b=w=>w.test(x)||f&&w.test(f),k=h==="DOCX"||b(/\.docx(\?|$|#)/i),S=h==="PDF"||b(/\.pdf(\?|$|#)/i),g=["PNG","JPG","JPEG","WEBP","GIF"].includes(h)||b(/\.(png|jpe?g|webp|gif)(\?|$|#)/i),A=["MP3","WAV","OGG","M4A","AAC"].includes(h)||b(/\.(mp3|wav|ogg|m4a|aac)(\?|$|#)/i),N=["MP4","WEBM","MOV"].includes(h)||b(/\.(mp4|webm|mov)(\?|$|#)/i),L=["TXT","MD","CSV"].includes(h)||b(/\.(txt|md|csv)(\?|$|#)/i),B=["DOC","XLS","XLSX","PPT","PPTX"].includes(h)||b(/\.(doc|xlsx?|pptx?)(\?|$|#)/i);let v="",E=!1;if(r){E=!0;const w=String(o?.embedUrl||Zn(m)||"").trim();(o&&typeof o.embeddable=="boolean"?!!o.embeddable:!!w||!Jn(m))?v+=`
          <div class="drive-embed-stage">
            <iframe src="${l(w||m)}" sandbox="allow-scripts allow-same-origin allow-forms allow-popups" referrerpolicy="no-referrer" allowfullscreen class="drive-embed-iframe bg-white"></iframe>
          </div>
          <div class="p-3.5 rounded-2xl border border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
            <div class="flex items-center gap-2 min-w-0">
              <span class="px-2 py-0.5 rounded-md font-extrabold bg-sky-100 text-sky-900">WEB</span>
              <span class="font-mono truncate">${l(Xn(m))}</span>
            </div>
            <a href="${l(m)}" target="_blank" rel="noopener noreferrer" class="btn-cobalt w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2 rounded-full text-xs font-bold shrink-0">
              M\u1EDF trong tab m\u1EDBi \u2197
            </a>
          </div>
          <p class="text-[11px] text-ink-muted">N\u1EBFu trang web \u0111\xEDch h\u1EA1n ch\u1EBF hi\u1EC3n th\u1ECB trong khung nh\u1ECF, em b\u1EA5m <b>M\u1EDF trong tab m\u1EDBi</b> \u0111\u1EC3 xem \u0111\u1EA7y \u0111\u1EE7 nh\xE9.</p>
        `:v+=es({url:m,title:i,preview:o,host:String(o?.host||rt(m).host||""),showTryEmbedBtn:!1})}else if(s){const w=Do(m);w&&(E=!0,v+=`<div class="drive-embed-stage"><iframe src="${l(w)}" allow="autoplay; fullscreen" allowfullscreen class="drive-embed-iframe"></iframe></div>`),v+=`
        <div class="p-3.5 rounded-2xl border border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
          <div class="flex items-center gap-2 min-w-0">
            ${$.googleDrive}
            <span class="font-mono truncate">${l(Yi(m))}</span>
          </div>
          <a href="${l(m)}" target="_blank" rel="noopener noreferrer" class="btn-cobalt w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2 rounded-full text-xs font-bold shrink-0">
            M\u1EDF tr\xEAn Google Drive
          </a>
        </div>
      `}else{if(A)E=!0,v+=`<audio controls class="w-full max-w-full"><source src="${l(m)}" /></audio>`;else if(N)E=!0,v+=`<video controls playsinline preload="metadata" class="w-full aspect-video max-h-[46dvh] sm:max-h-[52dvh] rounded-2xl border border-slate-200 bg-black object-contain"><source src="${l(m)}" /></video>`;else if(S){E=!0;const w=m.includes("#")?m:`${m}#navpanes=0&view=FitH`;v+=`<iframe src="${l(w)}" class="w-full h-[42dvh] sm:h-[48dvh] rounded-2xl border border-slate-200 bg-white"></iframe>`}else if(g)E=!0,v+=`<img src="${l(m)}" class="max-w-full max-h-[42dvh] sm:max-h-[48dvh] mx-auto rounded-2xl border border-slate-200 object-contain" alt="${l(i||n||"H\xECnh \u1EA3nh \u0111\xEDnh k\xE8m")}" />`;else if(k)E=!0,v+=`
          <div id="${l(d)}-docx-viewer" class="docx-pdf-frame w-full h-[42dvh] sm:h-[48dvh] rounded-2xl border border-slate-200 overflow-y-auto overflow-x-auto">
            <div class="p-6 text-xs font-semibold text-slate-300 text-center">\u0110ang m\u1EDF t\xE0i li\u1EC7u Word theo b\u1ED1 c\u1EE5c trang g\u1ED1c...</div>
          </div>
        `;else if(L)E=!0,v+=`
          <pre id="${l(d)}-text-viewer" class="whitespace-pre-wrap break-words font-sans text-sm bg-slate-50 border border-slate-200 rounded-2xl p-4 max-h-[42dvh] sm:max-h-[48dvh] overflow-y-auto text-ink-navy leading-relaxed">\u0110ang t\u1EA3i n\u1ED9i dung t\xE0i li\u1EC7u...</pre>
        `;else if(B&&/^https:/i.test(C.location.protocol)){E=!0;const w=new URL(m,C.location.href).href,D=`https://docs.google.com/gview?embedded=true&url=${encodeURIComponent(w)}`;v+=`<iframe src="${l(D)}" class="w-full h-[42dvh] sm:h-[48dvh] rounded-2xl border border-slate-200 bg-white"></iframe>`}if(E||u){const w=k||L,D=B&&/^https:/i.test(C.location.protocol)?`https://docs.google.com/gview?url=${encodeURIComponent(new URL(m,C.location.href).href)}`:m,M=w?`<button type="button" id="${l(d)}-open-new-tab" class="btn-quiet flex-1 sm:flex-none min-h-[40px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full text-xs font-bold cursor-pointer">M\u1EDF tab m\u1EDBi</button>`:`<a href="${l(D)}" target="_blank" rel="noopener noreferrer" class="btn-quiet flex-1 sm:flex-none min-h-[40px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full text-xs font-bold">M\u1EDF tab m\u1EDBi</a>`;v+=`
          <div class="flex flex-wrap items-center justify-between gap-2 pt-1">
            ${n?`<div class="inline-flex items-center gap-2 min-w-0 text-xs font-bold text-ink-muted max-w-full">
                    ${$.linkChain}
                    <span class="truncate">${l(n)}</span>
                  </div>`:"<span></span>"}
            <div class="flex flex-wrap items-center gap-2 w-full sm:w-auto">
              ${M}
              <a href="${l(m)}" download class="btn-cobalt flex-1 sm:flex-none min-h-[40px] inline-flex items-center justify-center gap-2 px-5 py-2 rounded-full text-xs font-bold">T\u1EA3i file g\u1ED1c v\u1EC1 m\xE1y</a>
            </div>
          </div>
        `}else v+=`
          <div class="p-3.5 rounded-2xl border border-slate-200 flex flex-wrap items-center justify-between gap-2">
            <div class="inline-flex items-center gap-2 min-w-0 text-xs font-bold text-ink-navy">
              ${$.linkChain}
              <span class="truncate">${l(n||m)}</span>
            </div>
            <a href="${l(m)}" target="_blank" rel="noopener noreferrer" class="course-modal-attach-link min-h-[44px] px-4 py-2 rounded-full text-xs font-bold inline-flex items-center justify-center shrink-0">
              ${n?"M\u1EDF t\u1EC7p \u0111\xEDnh k\xE8m \u2197":"M\u1EDF li\xEAn k\u1EBFt \u2197"}
            </a>
          </div>
        `}return{html:v,hasPreview:E,isDocx:k,isText:L}}function ps({url:t,title:n="",fileName:a="",isDocx:i=!1,isText:s=!1,viewerIdPrefix:r="journey"}){const o=String(t||"").trim();if(!o)return;const d=document.getElementById(`${r}-open-new-tab`);if(d&&(d.onclick=()=>Jo({url:o,title:n,fileName:a,isDocx:i,isText:s,viewerIdPrefix:r})),i){const u=document.getElementById(`${r}-docx-viewer`);if(!u)return;(async()=>{try{await Ca();const m=await fetch(o);if(!m.ok)throw new Error(`HTTP ${m.status}`);const h=await m.arrayBuffer();if(!document.body.contains(u))return;if(C.docx&&typeof C.docx.renderAsync=="function"){if(u.innerHTML="",await C.docx.renderAsync(h,u,null,{className:"docx",inWrapper:!0,ignoreWidth:!1,ignoreHeight:!1,ignoreFonts:!1,breakPages:!0,ignoreLastRenderedPageBreak:!1,experimental:!1,trimXmlDeclaration:!0,useBase64URL:!0}),!document.body.contains(u))return;const f=u.querySelectorAll("section.docx");if(f.length){const x=Math.max(200,u.clientWidth-24),b=f[0].offsetWidth||794;if(b>x){const k=Math.max(.28,Math.min(1,x/b));f.forEach(S=>{S.style.zoom=String(k)})}}else u.innerHTML='<div class="p-6 text-xs text-slate-300 text-center">T\xE0i li\u1EC7u kh\xF4ng c\xF3 trang hi\u1EC3n th\u1ECB.</div>'}else if(C.mammoth&&typeof C.mammoth.convertToHtml=="function"){const f=await C.mammoth.convertToHtml({arrayBuffer:h});if(!document.body.contains(u))return;const x=no(f.value||"");u.innerHTML=`<div class="p-5 bg-white text-slate-900 text-sm leading-relaxed space-y-2">${x}</div>`}else throw new Error("Tr\xECnh xem trang Word ch\u01B0a s\u1EB5n s\xE0ng.")}catch(m){if(!document.body.contains(u))return;u.innerHTML=`<div class="p-6 text-xs font-semibold text-rose-300 text-center">Kh\xF4ng th\u1EC3 d\u1EF1ng trang xem tr\u01B0\u1EDBc (${l(m.message||"L\u1ED7i \u0111\u1ECDc file")}). Em c\xF3 th\u1EC3 b\u1EA5m n\xFAt t\u1EA3i file g\u1ED1c b\xEAn d\u01B0\u1EDBi.</div>`}})()}else if(s){const u=document.getElementById(`${r}-text-viewer`);if(!u)return;(async()=>{try{const m=await fetch(o);if(!m.ok)throw new Error(`HTTP ${m.status}`);const h=await m.text();document.body.contains(u)&&(u.textContent=h)}catch(m){document.body.contains(u)&&(u.textContent=`Kh\xF4ng th\u1EC3 t\u1EA3i n\u1ED9i dung (${m.message||"L\u1ED7i"}).`)}})()}}function hs(t,n,a){const i=ge(t),r=i.units[n]?.items?.[a];if(!r)return;const o=ia(),d=Yn(i.id),u=Me(),m=e.currentUser?.role==="teacher"&&!e.previewingAsStudent?e.currentUser?.code||"COMAI":u?.code||"",f=Vt(i,d,m).itemStatusMap[r.id]||{pct:0,completed:!1,score:null};if(r.type==="exam"&&r.examId){const D=(e.data?.exams||[]).find(M=>M.id===r.examId);if(D){Ee(r.title,`<div class="space-y-4">
            <div class="flex flex-wrap items-center gap-2 text-xs font-bold">
              <span class="meta-pill">\u0110\u1EC1 thi \xB7 ${(D.questions||[]).length} c\xE2u</span>
              <span class="meta-pill">${D.durationMinutes||40} ph\xFAt</span>
              ${r.dueDate?`<span class="meta-pill">H\u1EA1n n\u1ED9p: ${l(r.dueDate)}</span>`:""}
              ${f.score!==null&&Number.isFinite(f.score)?`<span class="meta-pill" style="color:var(--color-accent);">\u0110i\u1EC3m g\u1EA7n nh\u1EA5t: ${l(nt(f.score))}/10</span>`:""}
            </div>
            <p class="text-sm text-ink-muted leading-relaxed">${l(D.description||r.rawContent||"Nh\u1EA5n B\u1EAFt \u0111\u1EA7u \u0111\u1EC3 v\xE0o ph\xF2ng thi v\xE0 t\u1EF1 \u0111\u1ED9ng ch\u1EA5m \u0111i\u1EC3m.")}</p>
            <div class="flex flex-wrap items-center justify-end gap-2.5 pt-2">
              <button type="button" id="btn-journey-exam-lobby" class="btn-quiet px-4 py-2.5 min-h-[44px] rounded-full text-xs font-bold cursor-pointer">
                Xem th\xF4ng tin &amp; B\u1EA3ng \u0111i\u1EC3m
              </button>
              <button type="button" id="btn-journey-start-exam" class="btn-cobalt px-5 py-2.5 min-h-[44px] rounded-full text-xs font-extrabold cursor-pointer">
                L\xE0m b\xE0i ngay
              </button>
            </div>
          </div>`,"max-w-lg");const M=document.getElementById("btn-journey-start-exam");M&&(M.onclick=()=>{if(o){ie(),U("\u0110ang \u1EDF ch\u1EBF \u0111\u1ED9 xem tr\u01B0\u1EDBc \u2014 kh\xF4ng th\u1EC3 n\u1ED9p b\xE0i thi th\u1EADt.","info");return}e.courseExamReturnContext={courseId:i.id,itemId:r.id},ie(),sa(D.id)});const H=document.getElementById("btn-journey-exam-lobby");H&&(H.onclick=()=>{if(o){ie(),U("\u0110ang \u1EDF ch\u1EBF \u0111\u1ED9 xem tr\u01B0\u1EDBc \u2014 b\u1EA3ng \u0111i\u1EC3m ch\u1EC9 hi\u1EC3n th\u1ECB cho h\u1ECDc sinh.","info");return}e.courseExamReturnContext={courseId:i.id,itemId:r.id},ie(),zt(D.id,"info")});return}}const x=r.attachment&&r.attachment.url?r.attachment:null,b=r.url||x?.url||"",k=!!(b&&/^https?:\/\/(drive|docs)\.google\.com\//i.test(b)),S=!!(b&&!k&&Ot({isHtmlApp:x?.isHtmlApp,fileType:x?.fileType,fileUrl:b})),g=b&&!S?ms({url:b,fileName:x?.name||"",fileType:x?.fileType||"",title:r.title,isDrive:k,viewerIdPrefix:"journey-item"}):{html:"",hasPreview:!1,isDocx:!1,isText:!1},A=String(r.content||"").replace(/<[^>]+>/g,"").trim(),N=!!A||!g.hasPreview,L=A?r.content:b?S?'<p class="text-xs text-ink-muted italic">Nh\u1EA5n n\xFAt "Ch\u1EA1y \u1EE9ng d\u1EE5ng t\u01B0\u01A1ng t\xE1c" b\xEAn d\u01B0\u1EDBi \u0111\u1EC3 m\u1EDF v\xE0 t\u01B0\u01A1ng t\xE1c tr\u1EF1c ti\u1EBFp.</p>':'<p class="text-xs text-ink-muted italic">Nh\u1EA5n v\xE0o \u0111\u01B0\u1EDDng d\u1EABn b\xEAn d\u01B0\u1EDBi \u0111\u1EC3 m\u1EDF t\xE0i li\u1EC7u h\u1ECDc t\u1EADp.</p>':'<p class="text-xs text-ink-muted italic">C\xF4 Mai s\u1EBD s\u1EDBm b\u1ED5 sung th\xEAm chi ti\u1EBFt cho m\u1EE5c h\u1ECDc n\xE0y.</p>',B=b?S?`<div class="p-3.5 rounded-2xl border border-slate-200 flex flex-wrap items-center justify-between gap-2">
            <div class="inline-flex items-center gap-2 min-w-0 text-xs font-bold text-ink-navy">
              <span class="html-app-badge px-2 py-0.5 rounded-full text-xs font-extrabold shrink-0">HTML APP</span>
              <span class="truncate">${l(x?.name||b)}</span>
            </div>
            <button type="button" id="btn-journey-run-html-app" class="btn-cobalt min-h-[44px] px-4 py-2 rounded-full text-xs font-extrabold inline-flex items-center justify-center shrink-0 cursor-pointer">
              Ch\u1EA1y \u1EE9ng d\u1EE5ng t\u01B0\u01A1ng t\xE1c \u25B6
            </button>
          </div>`:g.html:"";Ee(r.title,`<div class="space-y-4 min-w-0">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold">
          <span class="meta-pill">${l(mn(r.type))}</span>
          <span class="meta-pill">${l(r.duration||"15 ph\xFAt")}</span>
          <span class="meta-pill">${f.completed?"\u0110\xE3 ho\xE0n th\xE0nh (XONG)":f.pct>0?`\u0110ang h\u1ECDc ${Math.round(f.pct)}%`:"M\u1EE5c m\u1EDBi"}</span>
        </div>
        ${N?`<div class="p-4 rounded-2xl border border-slate-200 bg-slate-50 text-sm text-ink-navy leading-relaxed break-words overflow-x-auto">
                ${L}
              </div>`:""}
        ${B}
        ${S&&!f.completed&&!o?`<div class="flex flex-wrap items-center justify-end gap-2 pt-1">
                <button type="button" id="btn-journey-mark-done" class="btn-quiet min-h-[42px] px-4 py-2 rounded-full text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer">
                  ${$.check}
                  <span>\u0110\xE1nh d\u1EA5u \u0111\xE3 ho\xE0n th\xE0nh</span>
                </button>
              </div>`:""}
      </div>`,g.hasPreview?"max-w-3xl":"max-w-2xl"),g.hasPreview&&ps({url:b,title:r.title,fileName:x?.name||"",isDocx:g.isDocx,isText:g.isText,viewerIdPrefix:"journey-item"}),!o&&!S&&!f.completed&&ea(i.id,{itemId:r.id,pct:100,completed:!0});const v=document.getElementById("btn-journey-run-html-app");v&&(v.onclick=()=>{if(Ys({id:r.id,title:r.title,fileUrl:b,appKey:x?.appKey||xs({fileUrl:b}),isHtmlApp:!0}),!o){const D=Yn(i.id),H=Vt(i,D,m).itemStatusMap[r.id]||{pct:0,completed:!1};!H.completed&&(H.pct||0)<50&&ea(i.id,{itemId:r.id,pct:50,completed:!1})}});const E=document.getElementById("btn-journey-close-item");E&&(E.onclick=ie);const w=document.getElementById("btn-journey-mark-done");w&&(w.onclick=async()=>{if(o){ie(),U("\u0110ang \u1EDF ch\u1EBF \u0111\u1ED9 xem tr\u01B0\u1EDBc \u2014 kh\xF4ng ghi nh\u1EADn ti\u1EBFn \u0111\u1ED9 h\u1ECDc sinh.","info");return}w.disabled=!0,await ea(i.id,{itemId:r.id,pct:100,completed:!0}),ie(),U(`\u0110\xE3 \u0111\xE1nh d\u1EA5u XONG: ${r.title}`,"success")})}function Qa(){if(jt||!String(e.materialTitle||"").trim())return!1;const t=e.materialUploadMode;if(t==="file"){if(!me)return!1;const n=ve(me.name);return[".html",".htm",".zip"].includes(n)?!!(ne&&!ne.error&&ne.files?.length):!e.materialStepError}return t==="weblink"?rt(e.materialWebUrl).valid:t==="drive"?qt(e.materialDriveUrl).valid:!1}function ve(t){const n=String(t||"").split("/").pop()||"",a=n.lastIndexOf(".");return a>=0?n.slice(a).toLowerCase():""}function fs(t){const n=ve(t);return Bo[n]||"application/octet-stream"}function gs(t){let n=String(t||"").replace(/\\/g,"/").trim();for(;n.startsWith("./");)n=n.slice(2);if(n=n.replace(/^\/+/,"").replace(/\/{2,}/g,"/"),!n||n.length>240||/[\x00-\x1f]/.test(n))return"";const a=n.split("/");return a.some(i=>!i||i==="."||i==="..")?"":a.join("/")}function Zo(t,n){if(n)return!0;const a=String(t||"").replace(/\\/g,"/").replace(/^\/+/,"");if(!a)return!0;const i=a.split("/").filter(Boolean);if(i.length===0||i.some(r=>r==="__MACOSX"||r===".git"))return!0;const s=i[i.length-1].toLowerCase();return s===".ds_store"||s==="thumbs.db"}function bs(t){return new TextEncoder().encode(String(t??""))}function vs(t){return!t||t.length===0?"":t.length>=2&&t[0]===255&&t[1]===254?new TextDecoder("utf-16le").decode(t.subarray(2)):t.length>=2&&t[0]===254&&t[1]===255?new TextDecoder("utf-16be").decode(t.subarray(2)):new TextDecoder("utf-8").decode(t).replace(/^\uFEFF/,"")}function ys(t){return String(t||"").replace(/<base\b[^>]*\bhref\s*=\s*(?:"\/(?!\/)[^"]*"|'\/(?!\/)[^']*'|\/(?!\/)[^\s>]*)[^>]*>/gi,"")}function Qo(t){if(!t||t.length===0)return"";const n=8192,a=[];for(let i=0;i<t.length;i+=n){const s=t.subarray(i,i+n);a.push(String.fromCharCode.apply(null,s))}return btoa(a.join(""))}function Yo(t,n){const a=String(t||"").split("/").filter(Boolean);a.pop();const i=String(n||"").split("/").filter(Boolean);let s=0;for(;s<a.length&&s<i.length&&a[s]===i[s];)s+=1;const r=a.length-s,o=i.slice(s);return r===0?`./${o.join("/")}`:`${"../".repeat(r)}${o.join("/")}`}function ec(t,n,a,i,s=""){const r=ve(n);if(r!==".html"&&r!==".htm"&&r!==".css"&&r!==".js"&&r!==".mjs")return t;const o=s?`${s}/index.html`:"index.html",d=(m,h=n)=>{const f=String(m||"");if(!f.startsWith("/")||f.startsWith("//"))return null;const x=f.match(/^\/([^?#\s"'<>]+)([?#].*)?$/);if(!x)return null;const b=gs(x[1]);if(!b)return null;let k=a.has(b)?b:i.get(b.toLowerCase())||"";if(!k&&s){const S=`${s}/${b}`;k=a.has(S)?S:i.get(S.toLowerCase())||""}return k?`${Yo(h,k)}${x[2]||""}`:null};let u=String(t||"").replace(/^\uFEFF/,"");return r===".js"||r===".mjs"?u.replace(/(["'])(\/(?!\/)[^"'\n\r<>]+)\1/g,(m,h,f)=>{const x=d(f,o);return x?`${h}${x}${h}`:m}):(u=u.replace(/url\(\s*(["']?)(\/(?!\/)[^)"'\s]+)\1\s*\)/gi,(m,h,f)=>{const x=d(f);return x?`url(${h}${x}${h})`:m}),u=u.replace(/(@import\s+)(["'])(\/(?!\/)[^"']+)\2/gi,(m,h,f,x)=>{const b=d(x);return b?`${h}${f}${b}${f}`:m}),(r===".html"||r===".htm")&&(u=ys(u),u=u.replace(/(\b(?:href|src|poster|action|data|data-src|data-href|content)\s*=\s*)(["'])(\/(?!\/)[^"'<>]*)\2/gi,(m,h,f,x)=>{const b=d(x);return b?`${h}${f}${b}${f}`:m}),u=u.replace(/(\bsrcset\s*=\s*)(["'])([^"']*)\2/gi,(m,h,f,x)=>{const b=x.split(",").map(k=>{const S=k.trim();if(!S)return k;const g=S.search(/\s/),A=g===-1?S:S.slice(0,g),N=g===-1?"":S.slice(g),L=d(A);return L?`${L}${N}`:S});return`${h}${f}${b.join(", ")}${f}`}),u=u.replace(/(<script\b[^>]*>)([\s\S]*?)(<\/script>)/gi,(m,h,f,x)=>{const b=f.replace(/(["'])(\/(?!\/)[^"'\n\r<>]+)\1/g,(k,S,g)=>{const A=d(g);return A?`${S}${A}${S}`:k});return`${h}${b}${x}`})),u)}function tc(t){return[...t].sort((n,a)=>{const i=n.toLowerCase(),s=a.toLowerCase(),r=(d,u)=>{if(u==="index.html")return 0;if(u==="index.htm")return 1;const m=d.split("/").length;if(m===1)return 2;const h=u.split("/").pop();return h==="index.html"||h==="index.htm"?10+m:100+m},o=r(n,i)-r(a,s);return o!==0?o:n.localeCompare(a)})}async function Ya(t){if(!t)throw new Error("Kh\xF4ng t\xECm th\u1EA5y file HTML.");if(t.size>zi)throw new Error(`File "${t.name}" v\u01B0\u1EE3t qu\xE1 gi\u1EDBi h\u1EA1n 10 MB.`);const n=await t.arrayBuffer(),a=new Uint8Array(n);if(a.length===0)throw new Error("File HTML \u0111ang tr\u1ED1ng.");const i=ys(vs(a)),s=bs(i);return{kind:"html",fileName:t.name,files:[{path:"index.html",contentType:"text/html; charset=utf-8",bytes:s}],htmlEntries:["index.html"],entryFile:"index.html",totalBytes:s.length,strippedWrapper:""}}async function ei(t){if(await Ca(),!C.JSZip)throw new Error("Th\u01B0 vi\u1EC7n gi\u1EA3i n\xE9n JSZip ch\u01B0a s\u1EB5n s\xE0ng. Vui l\xF2ng t\u1EA3i l\u1EA1i trang.");let n;try{n=await C.JSZip.loadAsync(t)}catch{throw new Error("Kh\xF4ng th\u1EC3 \u0111\u1ECDc file ZIP. H\xE3y ki\u1EC3m tra file n\xE9n h\u1EE3p l\u1EC7.")}const a=[];n.forEach((L,B)=>{if(Zo(L,B.dir))return;const v=gs(L);if(!v){a.push({invalidPath:L,zipObj:B});return}a.push({path:v,zipObj:B})});const i=a.find(L=>L.invalidPath);if(i)throw new Error(`\u0110\u01B0\u1EDDng d\u1EABn kh\xF4ng h\u1EE3p l\u1EC7 trong g\xF3i ZIP: "${i.invalidPath}".`);if(a.length===0)throw new Error("File ZIP kh\xF4ng ch\u1EE9a t\u1EC7p h\u1EE3p l\u1EC7 n\xE0o.");let s=a;const r=[];for(;s.length>0;){const L=new Set(s.map(v=>{const E=v.path.indexOf("/");return E>0?v.path.slice(0,E):""}));if(L.size!==1)break;const B=Array.from(L)[0];if(!B||!s.every(v=>v.path.startsWith(`${B}/`)))break;r.push(B),s=s.map(v=>({...v,path:v.path.slice(B.length+1)}))}const o=r.join("/"),d=new Map;for(const L of s)L.path&&d.set(L.path,L);if(s=Array.from(d.values()),s.length===0)throw new Error("File ZIP kh\xF4ng ch\u1EE9a t\u1EC7p h\u1EE3p l\u1EC7 n\xE0o.");if(s.length>Wi)throw new Error(`G\xF3i ZIP c\xF3 ${s.length} t\u1EC7p, v\u01B0\u1EE3t qu\xE1 gi\u1EDBi h\u1EA1n t\u1ED1i \u0111a ${Wi} t\u1EC7p.`);for(const L of s){const B=ve(L.path);if(Lo.has(B))throw new Error(`Lo\u1EA1i file kh\xF4ng \u0111\u01B0\u1EE3c ph\xE9p trong g\xF3i \u1EE9ng d\u1EE5ng: "${L.path}".`)}const u=s.map(L=>L.path).filter(L=>/\.(html?)$/i.test(L));if(u.length===0)throw new Error("G\xF3i ZIP c\u1EA7n c\xF3 \xEDt nh\u1EA5t 1 file .html ho\u1EB7c .htm l\xE0m trang m\u1EDF \u0111\u1EA7u.");const m=tc(u),h=m[0]||"index.html",f=h.lastIndexOf("/"),x=f>0?h.slice(0,f):"";let b=0;const k=[];for(const L of s){const B=await L.zipObj.async("uint8array");if(B.length>zi)throw new Error(`T\u1EC7p "${L.path}" (${Pe(B.length)}) v\u01B0\u1EE3t qu\xE1 gi\u1EDBi h\u1EA1n 10 MB/file.`);if(b+=B.length,b>To)throw new Error("T\u1ED5ng dung l\u01B0\u1EE3ng gi\u1EA3i n\xE9n c\u1EE7a g\xF3i ZIP v\u01B0\u1EE3t qu\xE1 gi\u1EDBi h\u1EA1n 25 MB.");k.push({path:L.path,contentType:fs(L.path),bytes:B})}const S=new Set(k.map(L=>L.path)),g=new Map(k.map(L=>[L.path.toLowerCase(),L.path]));let A=0;const N=k.map(L=>{const B=ve(L.path);let v=L.bytes;if(B===".html"||B===".htm"||B===".css"||B===".js"||B===".mjs")try{const E=vs(L.bytes),w=ec(E,L.path,S,g,x);v=bs(w)}catch{v=L.bytes}return A+=v.length,{path:L.path,contentType:L.contentType,bytes:v}});return{kind:"zip",fileName:t.name,files:N,htmlEntries:m,entryFile:h,totalBytes:A,strippedWrapper:o}}async function ti(t,n,a){const i=n.map(u=>({path:u.path,contentType:u.contentType||fs(u.path),base64:Qo(u.bytes)})),s=[];let r=[],o=128;for(const u of i){const m=u.path.length+u.contentType.length+u.base64.length+64;(r.length>=Ao||r.length>0&&o+m>Mo)&&(s.push(r),r=[],o=128),r.push(u),o+=m}r.length>0&&s.push(r);let d=0;for(let u=0;u<s.length;u+=1){const m=s[u];typeof a=="function"&&a(u+1,s.length,d,i.length);const h=await fetch("/api/html-apps/upload-batch",{method:"POST",headers:ye({"Content-Type":"application/json"}),body:JSON.stringify({appKey:t,reset:u===0,files:m})}),f=await h.json().catch(()=>({}));if(!h.ok||!f.ok)throw new Error(f.error||`Kh\xF4ng th\u1EC3 t\u1EA3i g\xF3i \u1EE9ng d\u1EE5ng l\xEAn (HTTP ${h.status}).`);d+=m.length,typeof a=="function"&&a(u+1,s.length,d,i.length)}}async function nc(t){const a=ve(t?.name)===".zip"?await ei(t):await Ya(t),i=`app-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`,s=a.entryFile||"index.html",r=s.split("/").filter(Boolean).map(o=>encodeURIComponent(o)).join("/")||"index.html";try{await ti(i,a.files)}catch(o){throw Wt({appKey:i}).catch(()=>{}),o}return{appKey:i,url:`/html-apps/${i}/${r}`,entryFile:s,bundleFileCount:a.files.length,totalBytes:a.totalBytes,isHtmlApp:!0}}function xs(t){const n=String(t?.appKey||"").trim();if(/^[a-zA-Z0-9_-]{4,100}$/.test(n))return n;const i=String(t?.fileUrl||"").trim().match(/^\/html-apps\/([a-zA-Z0-9_-]{4,100})(?:\/|$)/);return i?i[1]:""}async function Wt(t){const n=xs(t);if(!n)return!0;const a=await fetch("/api/html-apps/delete",{method:"POST",headers:ye({"Content-Type":"application/json"}),body:JSON.stringify({appKey:n})}),i=await a.json().catch(()=>({}));if(!a.ok||!i.ok)throw new Error(i.error||`Kh\xF4ng th\u1EC3 x\xF3a t\u1EC7p \u1EE9ng d\u1EE5ng tr\xEAn m\xE1y ch\u1EE7 (HTTP ${a.status}).`);return!0}function ac(){return e.previewingAsStudent&&e.previewStudentCode?String(e.previewStudentCode).trim().toUpperCase():String(e.currentUser?.code||"GUEST").trim().toUpperCase()}function ks(t,n){return`${Gi}${String(t||"")}:${String(n||"GUEST")}`}function ws(t,n){const a=ks(t,n);if(Te())return Ea[a]?{...Ea[a]}:{};try{const i=localStorage.getItem(a);if(!i)return{};const s=JSON.parse(i);if(!s||typeof s!="object"||Array.isArray(s))return{};const r={};return Object.keys(s).forEach(o=>{s[o]!==void 0&&s[o]!==null&&(r[String(o)]=String(s[o]))}),r}catch{return{}}}function ic(t,n,a){if(!a||typeof a!="object"||Array.isArray(a))return;const i={},s=Object.keys(a);let r=2;for(let d=0;d<s.length;d+=1){const u=String(s[d]),m=String(a[s[d]]??""),h=u.length+m.length+8;if(r+h>Ki)break;i[u]=m,r+=h}const o=ks(t,n);if(Ea[o]=i,!Te())try{const d=JSON.stringify(i);d.length<=Ki&&localStorage.setItem(o,d)}catch{}}function sc(t){if(!t)return;const n=`${Gi}${String(t)}:`;try{const a=[];for(let i=0;i<localStorage.length;i+=1){const s=localStorage.key(i);s&&s.startsWith(n)&&a.push(s)}a.forEach(i=>localStorage.removeItem(i))}catch{}}function il(t){if(!t)return"";if(t.error)return`
        <div class="mat-html-bundle-card is-error text-xs font-semibold leading-relaxed">
          \u26A0 ${l(t.error)}
        </div>
      `;const n=(t.files||[]).length,a=t.htmlEntries||["index.html"],i=a.length>1?`
          <div class="mt-2 pt-2 border-t border-slate-200/70">
            <label for="mat-html-entry-select" class="block text-xs font-bold text-ink-navy mb-1">Trang m\u1EDF \u0111\u1EA7u (Entry HTML)</label>
            <select id="mat-html-entry-select" class="w-full px-3 py-1.5 min-h-[36px] rounded-lg border border-slate-200 text-xs font-semibold bg-white">
              ${a.map(s=>`<option value="${l(s)}" ${s===t.entryFile?"selected":""}>${l(s)}</option>`).join("")}
            </select>
          </div>
        `:`
          <div class="text-xs text-ink-muted mt-1.5 flex items-center gap-1.5 flex-wrap">
            <span>Trang m\u1EDF \u0111\u1EA7u:</span>
            <code class="px-1.5 py-0.5 rounded bg-white/80 border border-slate-200 font-mono text-xs font-bold text-ink-navy">${l(t.entryFile||"index.html")}</code>
          </div>
        `;return`
      <div class="mat-html-bundle-card space-y-1">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <span class="html-app-badge px-2 py-0.5 rounded text-xs font-extrabold">S\u1EB5n s\xE0ng \u0111\xF3ng g\xF3i HTML</span>
          <span class="text-xs font-bold text-ink-navy tabular-nums">${n} file \xB7 ${l(Pe(t.totalBytes))}</span>
        </div>
        ${t.strippedWrapper?`<div class="text-xs text-ink-muted">\u0110\xE3 t\u1EF1 \u0111\u1ED9ng g\u1EE1 th\u01B0 m\u1EE5c b\u1ECDc ngo\xE0i <code>${l(t.strippedWrapper)}/</code></div>`:""}
        ${i}
      </div>
    `}async function Ss(){const t=e.sessionToken;if(on(),t)try{await fetch("/api/logout",{method:"POST",headers:{Authorization:`Bearer ${t}`}})}catch{}T(),U("\u0110\xE3 \u0111\u0103ng xu\u1EA5t kh\u1ECFi l\u1EDBp h\u1ECDc.","info")}function $s(t){return(t||[]).reduce((n,a)=>n+100+Math.round(Number(a.score||0)*10),0)}function rc(t){return t>=1500?"Th\u1EE7 khoa":t>=700?"\xC1 qu\xE2n":t>=250?"Chi\u1EBFn binh":"T\xE2n binh"}function Me(){const t=e.data?.students||[];return e.currentUser?.role==="student"?t.find(a=>String(a.code||"").toUpperCase()===String(e.currentUser.code||"").toUpperCase())||{code:e.currentUser.code,name:e.currentUser.name,className:e.currentUser.className||"",enrolledCourses:e.data?.courses?.length||0}:t[0]||{code:e.currentUser?.code||"",name:e.currentUser?.name||"H\u1ECDc sinh",className:e.currentUser?.className||"",enrolledCourses:e.data?.courses?.length||0}}function Cs(t){const a=(e.data?.students||[]).find(h=>String(h.code||"").toUpperCase()===String(t||"").toUpperCase())||Me(),i=(e.data?.submissions||[]).filter(h=>String(h.studentCode||"").toUpperCase()===String(a.code||"").toUpperCase()),s=i.length,r=i.filter(h=>!h.scoreHidden&&h.score!==null&&h.score!==void 0&&Number.isFinite(Number(h.score))),o=r.length>0?r.reduce((h,f)=>h+Number(f.score||0),0)/r.length:0,d=r.length>0?o.toFixed(1).replace(".",","):s>0?"\u2014":"0,0",u=$s(r),m=r.reduce((h,f)=>h+Number(f.correctCount||0),0);return{student:a,courseCount:a.enrolledCourses||e.data?.courses?.length||0,examCount:s,avgNum:o,avgDisplay:d,xp:u,rankTier:rc(u),totalCorrect:m,submissions:i}}function sl(t){const n=e.data?.classLeaderboard;if(Array.isArray(n)&&n.length>0&&!e.previewingAsStudent)return n.map((u,m)=>({rank:u.rank||m+1,code:u.code,displayName:u.displayName||u.name||u.code,className:u.className||"",examCount:Number(u.examCount||0),avgScore:Number(u.avgScore||0),xp:Number(u.xp||0),isCurrent:!!u.isCurrentUser||String(u.code||"").toUpperCase()===String(t||"").toUpperCase()}));const a=e.data?.students||[],i=e.data?.submissions||[],s=a.map(u=>{const m=i.filter(b=>String(b.studentCode||"").toUpperCase()===String(u.code||"").toUpperCase()),h=m.length,f=h>0?m.reduce((b,k)=>b+Number(k.score||0),0)/h:0,x=$s(m);return{code:u.code,displayName:u.name||u.code,className:u.className||"",examCount:h,avgScore:Number(f.toFixed(1)),xp:x}});s.sort((u,m)=>m.xp-u.xp||m.avgScore-u.avgScore||String(u.code).localeCompare(String(m.code)));const r=s.map((u,m)=>({...u,rank:m+1,isCurrent:String(u.code||"").toUpperCase()===String(t||"").toUpperCase()})),o=r.slice(0,8);if(!o.some(u=>u.isCurrent)){const u=r.find(m=>m.isCurrent);u&&o.push(u)}return o}function Le(){const t=Array.isArray(e.data?.classInfo?.classes)?e.data.classInfo.classes:[],n=Array.isArray(e.data?.classes)?e.data.classes:[],a=(e.data?.students||[]).map(r=>String(r.className||"").trim()).filter(Boolean),i=new Set,s=[];for(const r of[...t,...n,...a]){const o=String(r||"").trim(),d=o.toUpperCase();o&&!i.has(d)&&(i.add(d),s.push(o))}return s}function Es(){if(C.MS_MAI_ACCOUNTS_STUDIO&&typeof C.MS_MAI_ACCOUNTS_STUDIO.buildGroupedClassBuckets=="function")return C.MS_MAI_ACCOUNTS_STUDIO.buildGroupedClassBuckets(e.data||{});const t=Le(),n=new Map;t.forEach(d=>n.set(d.toUpperCase(),d));const a=Array.isArray(e.data?.classInfo?.classGroups)?e.data.classInfo.classGroups:[],i=new Set,s=new Set,r=[];a.forEach((d,u)=>{if(!d||typeof d!="object")return;const m=String(d.name||"").trim();if(!m||i.has(m.toUpperCase()))return;i.add(m.toUpperCase());const h=[];(Array.isArray(d.classes)?d.classes:[]).forEach(f=>{const x=String(f||"").trim().toUpperCase(),b=n.get(x);b&&!s.has(x)&&(s.add(x),h.push(b))}),r.push({id:String(d.id||`grp_${u+1}`).trim()||`grp_${u+1}`,name:m,classes:h})});const o=t.filter(d=>!s.has(d.toUpperCase()));return{groups:r,ungrouped:o}}function rl(){return Le()[0]||""}function ze(t){const n=String(t||"").trim();return!n||n.toUpperCase()==="ALL"||n.toLowerCase()==="t\u1EA5t c\u1EA3 l\u1EDBp"?"T\u1EA5t c\u1EA3 l\u1EDBp":/^lớp\s+/i.test(n)?n:`L\u1EDBp ${n}`}function ol(){const t=Le();return e.teacherSelectedClass==="ALL"?"ALL":e.teacherSelectedClass&&t.includes(e.teacherSelectedClass)?e.teacherSelectedClass:t[0]||"ALL"}function cl(t){const n=String(t||"").replace(/[^a-zA-Z0-9]/g,"").toUpperCase(),a=n?`HS${n}-`:"HS-";let i=0;for(const s of e.data?.students||[]){const r=String(s.code||"").toUpperCase();if(r.startsWith(a)){const o=parseInt(r.slice(a.length),10);!Number.isNaN(o)&&o>i&&(i=o)}}return`${a}${String(i+1).padStart(3,"0")}`}function Ct(t){const n=String(t||"HS").trim().split(/\s+/).filter(Boolean);return n.length>=2?(n[0][0]+n[n.length-1][0]).toUpperCase():String(n[0]||"H").slice(0,2).toUpperCase()}const Is="ms_mai_exam_reminders_read_v1:";function Ts(){const t=String(e.currentUser?.code||"GUEST").trim().toUpperCase();if(Te())return Ia[t]?new Set(Ia[t]):new Set;try{const n=localStorage.getItem(`${Is}${t}`);if(!n)return new Set;const a=JSON.parse(n);return Array.isArray(a)?new Set(a.map(i=>String(i))):new Set}catch{return new Set}}function As(t){if(!t)return;const n=String(e.currentUser?.code||"GUEST").trim().toUpperCase(),a=Ts();a.add(String(t));const i=Array.from(a).slice(-200);if(Ia[n]=i,!Te())try{localStorage.setItem(`${Is}${n}`,JSON.stringify(i))}catch{}}function Ke(t,n="start"){const a=String(t||"").trim();if(!a)return null;const i=a.match(/^(\d{4})-(\d{2})-(\d{2})[T ](\d{1,2}):(\d{2})(?::(\d{2}))?$/);if(i){const d=Number(i[1]),u=Number(i[2])-1,m=Number(i[3]),h=Number(i[4]),f=Number(i[5]),x=i[6]!==void 0?Number(i[6]):n==="end"?59:0,b=Date.UTC(d,u,m,h,f,x)-7*3600*1e3;return Number.isFinite(b)?b:null}const s=a.match(/^(\d{4})-(\d{2})-(\d{2})$/);if(s){const d=Number(s[1]),u=Number(s[2])-1,m=Number(s[3]),h=n==="end"?23:0,f=n==="end"?59:0,x=n==="end"?59:0,b=Date.UTC(d,u,m,h,f,x)-7*3600*1e3;return Number.isFinite(b)?b:null}const r=a.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})(?:[^\d]+(\d{1,2}):(\d{2}))?/);if(r){const d=Number(r[1]),u=Number(r[2])-1,m=Number(r[3]),h=r[4]!==void 0?Number(r[4]):n==="end"?23:0,f=r[5]!==void 0?Number(r[5]):n==="end"?59:0,x=n==="end"?59:0,b=Date.UTC(m,u,d,h,f,x)-7*3600*1e3;return Number.isFinite(b)?b:null}const o=Date.parse(a);return Number.isFinite(o)?o:null}function Be(t){if(t==null||t==="")return"";if(typeof t=="number"||t instanceof Date){const s=t instanceof Date?t.getTime():t;if(!Number.isFinite(s))return"";const r=new Date(s+7*3600*1e3),o=String(r.getUTCDate()).padStart(2,"0"),d=String(r.getUTCMonth()+1).padStart(2,"0"),u=r.getUTCFullYear(),m=String(r.getUTCHours()).padStart(2,"0"),h=String(r.getUTCMinutes()).padStart(2,"0");return`${o}/${d}/${u} ${m}:${h}`}const n=String(t).trim();if(!n)return"";if(/^\d{10,13}$/.test(n)){const s=Number(n);return Be(n.length===10?s*1e3:s)}if(/(?:Z|[+-]\d{2}:?\d{2})$/i.test(n)){const s=Date.parse(n);if(Number.isFinite(s))return Be(s)}const a=n.match(/^(\d{4})-(\d{1,2})-(\d{1,2})(?:[T ](\d{1,2}):(\d{2})(?::\d{2})?)?$/);if(a){const s=String(a[3]).padStart(2,"0"),r=String(a[2]).padStart(2,"0"),o=a[4]!==void 0&&a[5]!==void 0?` ${String(a[4]).padStart(2,"0")}:${a[5]}`:"";return`${s}/${r}/${a[1]}${o}`}const i=n.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})(?:[T ](\d{1,2}):(\d{2})(?::\d{2})?)?$/);if(i){const s=String(i[1]).padStart(2,"0"),r=String(i[2]).padStart(2,"0"),o=i[4]!==void 0&&i[5]!==void 0?` ${String(i[4]).padStart(2,"0")}:${i[5]}`:"";return`${s}/${r}/${i[3]}${o}`}return n}function Ms(t){if(!t)return"T\u1EA5t c\u1EA3 l\u1EDBp";if(String(t.accessMode||"").trim().toLowerCase()==="students"){const a=Array.isArray(t.allowedStudentCodes)?t.allowedStudentCodes.filter(Boolean):[];return a.length>0?`${a.length} h\u1ECDc sinh ch\u1EC9 \u0111\u1ECBnh`:"H\u1ECDc sinh ch\u1EC9 \u0111\u1ECBnh"}if(Array.isArray(t.targetClasses)&&t.targetClasses.length>0){const a=t.targetClasses.map(i=>String(i||"").trim().replace(/^lớp\s+/i,"")).filter(Boolean);if(a.length>0)return`L\u1EDBp ${a.join(", ")}`}return ze(t.targetClass)}function oc(t){const n=Be(t?.openAt),a=Be(t?.closeAt);return n&&a?`${n} \u2013 ${a}`:n?`M\u1EDF t\u1EEB ${n}`:a?`H\u1EA1n ${a}`:"Kh\xF4ng th\u1EDDi h\u1EA1n"}function Ls(t,n=Date.now()){if((String(t?.status||"published").trim().toLowerCase()||"published")==="closed"||t?.isClosed===!0)return!0;const i=Ke(t?.closeAt,"end");return i!==null&&n>i}function cc(t,n=Date.now()){const a=String(t?.revealScoreMode||"immediate").trim().toLowerCase();return a==="never"?!1:a==="after_close"?Ls(t,n):!0}function ll(t,n=Date.now()){if(!cc(t,n))return!1;const a=String(t?.revealAnswersMode||"").trim().toLowerCase();return a==="never"?!1:a==="after_close"?Ls(t,n):a==="immediate"?!0:!!t?.revealAnswers}function lc(t=[],n=[]){const a=new Set((Array.isArray(n)?n:[]).map(s=>String(s?.examId||"").trim()).filter(Boolean)),i=Date.now();return t.map((s,r)=>{const o=String(s?.id||"").trim(),d=lt(s,n),u=!!(o&&a.has(o)),m=Ke(s?.openAt,"start"),h=Ke(s?.closeAt,"end");let f=0;return d.notOpenedYet&&!d.isClosed?f=1:!d.isClosed&&!u?f=0:u?f=2:f=3,{ex:s,origIdx:r,tier:f,openMs:m,closeMs:h,nowMs:i}}).sort((s,r)=>{if(s.tier!==r.tier)return s.tier-r.tier;if(s.tier===0){const o=s.closeMs!==null?s.closeMs:Number.MAX_SAFE_INTEGER,d=r.closeMs!==null?r.closeMs:Number.MAX_SAFE_INTEGER;if(o!==d)return o-d}else if(s.tier===1){const o=s.openMs!==null?s.openMs:Number.MAX_SAFE_INTEGER,d=r.openMs!==null?r.openMs:Number.MAX_SAFE_INTEGER;if(o!==d)return o-d}return s.origIdx-r.origIdx}).map(s=>s.ex)}function ct(){return typeof C.innerWidth=="number"&&C.innerWidth>=1200}const ni=["A","B","C","D","E","F"];function Bs(t,n){const a=String(t??"").trim();if(!a)return"";const i=String(n?.type||"mcq").trim().toLowerCase();if((i==="mcq"||i==="tf")&&Array.isArray(n?.options)){const s=a.toUpperCase(),r=ni.indexOf(s);if(r>=0&&r<n.options.length){const d=String(n.options[r]??"").trim().replace(/^[A-F][.)]\s*/i,"").trim();if(d)return`${s}. ${d}`}}return a}function lt(t,n=[]){const a=Date.now(),i=String(t?.status||"published").trim().toLowerCase()||"published",s=Ke(t?.openAt,"start"),r=Ke(t?.closeAt,"end"),o=s!==null&&a<s,d=r!==null&&a>r,u=i==="draft",m=i==="closed"||t?.isClosed===!0||d,h=!!(t?.hasPassword||String(t?.password||"").trim()),f=Math.max(0,Number.parseInt(String(t?.maxAttempts??0),10)||0),x=Array.isArray(n)?n.filter(A=>A&&A.examId===t?.id).length:0,b=f>0&&x>=f,k=e.currentUser?.role==="teacher"&&!e.previewingAsStudent,S=k||!u&&!m&&!o&&!b;let g="";return u?g="\u0110\u1EC1 thi \u0111ang \u1EDF tr\u1EA1ng th\xE1i b\u1EA3n nh\xE1p, ch\u01B0a m\u1EDF cho h\u1ECDc sinh.":o?g=`\u0110\u1EC1 thi ch\u01B0a \u0111\u1EBFn gi\u1EDD m\u1EDF (m\u1EDF t\u1EEB ${Be(t?.openAt)}).`:m?g="\u0110\u1EC1 thi \u0111\xE3 \u0111\xF3ng ho\u1EB7c \u0111\xE3 h\u1EBFt th\u1EDDi gian m\u1EDF.":b&&(g=`Em \u0111\xE3 d\xF9ng h\u1EBFt s\u1ED1 l\u01B0\u1EE3t l\xE0m b\xE0i cho ph\xE9p (${x}/${f} l\u01B0\u1EE3t).`),{status:i,isDraft:u,notOpenedYet:o,isClosed:m,hasPassword:h,maxAttempts:f,usedAttempts:x,outOfAttempts:b,isTeacherPreview:k,canEnter:S,blockReason:g}}function bn(t,n){const a=Array.isArray(t?.statements)?t.statements:[],i=a.length;if(!n||typeof n!="object"||i===0)return{answered:0,total:i,complete:!1,partial:!1};let s=0;return a.forEach((r,o)=>{const d=String(r?.key||String.fromCharCode(97+o)).toLowerCase(),u=String(n[d]??n[d.toUpperCase()]??"").trim().toUpperCase();(u==="TRUE"||u==="FALSE")&&(s+=1)}),{answered:s,total:i,complete:i>0&&s===i,partial:s>0&&s<i}}function dc(t,n){return String(t?.type||"mcq").toLowerCase()==="tf_group"?bn(t,n).complete:String(n??"").trim()!==""}function Ns(t){const n=Array.isArray(t?.statements)?t.statements:[],a=[t?.question||"",...n.map(s=>s?.text||"")].join(" ");return!/[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i.test(a)&&/[a-z]{3,}/i.test(a)?{trueLabel:"True",falseLabel:"False"}:{trueLabel:"\u0110\xFAng",falseLabel:"Sai"}}function _s(t,n="\u0110\xFAng",a="Sai"){const i=String(t||"").trim().toUpperCase();return i==="TRUE"||i==="\u0110\xDANG"||i==="T"||i==="\u0110"?n:i==="FALSE"||i==="SAI"||i==="F"||i==="S"?a:"Ch\u01B0a ch\u1ECDn"}function vn(t){const n=t?.answers||{},a=(e.data?.exams||[]).find(s=>s.id===t?.examId),i=Array.isArray(a?.questions)?a.questions:null;return i?i.reduce((s,r,o)=>s+(dc(r,n[o])?1:0),0):Object.keys(n).filter(s=>{const r=n[s];return r&&typeof r=="object"?Object.keys(r).length>0:String(r??"").trim()!==""}).length}function dt(t){if(e.currentUser?.role==="teacher"&&!e.previewingAsStudent){e.screen="teacher",e.examLobbyId=null,e.examLobbyView="info",Z(),T(),Ne();return}Kt=!0,e.screen="student",e.studentTab=t,e.examLobbyId=null,e.examLobbyView="info",e.courseJourneyCourseId=null,e.courseJourneyPreviewMode=!1,Z(),T(),Ne()}function zt(t,n="info"){const a=(e.data?.exams||[]).find(s=>s.id===t);if(!a)return;const i=a.showLeaderboard===!1&&n==="leaderboard"?"info":n;e.screen="student",e.studentTab="exams",e.examLobbyId=t,e.examLobbyView=i,Z(),T(),Ne()}function uc(t){Kt=!0,e.screen="teacher",e.teacherTab="grades",e.teacherGradeExamFilter=t||"all",e.teacherGradeClassFilter="all",e.teacherGradeSearch="",e.teacherGradeLimit=je,Z(),T(),Ne()}function Ds(t={}){const n=!!(t&&t.compactExam);return`
      <button type="button" id="brand-home-btn" class="brand-lockup-btn ${n?"hidden sm:flex":"flex"} items-center gap-2 sm:gap-2.5 text-left cursor-pointer group min-w-0 shrink" aria-label="Ms. Mai Huynh English \u2014 Trang ch\u1EE7 c\u1ED5ng l\u1EDBp h\u1ECDc">
        <img src="/assets/logo-mai-160.webp" alt="Ms. Mai Huynh English" class="brand-logo-img ${n?"hidden sm:block ":""}group-hover:scale-105 shrink-0" />
        <span class="hidden sm:block leading-tight truncate">
          <span class="block text-sm font-extrabold text-ink-navy font-display tracking-tight truncate">Ms. Mai Huynh English</span>
          <span class="block text-xs font-bold text-ink-muted truncate">L\u1EDBp h\u1ECDc C\xF4 Mai Hu\u1EF3nh</span>
        </span>
      </button>
    `}function mc(){return`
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
    `}function pc(){return`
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
    `}function hc(){const t=new Date,n=t.getFullYear();let a=new Date(`${n}-06-26T07:30:00+07:00`);a.getTime()<=t.getTime()&&(a=new Date(`${n+1}-06-26T07:30:00+07:00`));let i=t.getMonth(),s=n,r=new Date(s,i,15,8,0,0);r.getTime()-t.getTime()<7*864e5&&(i+=1,i>11&&(i=0,s+=1),r=new Date(s,i,15,8,0,0));const o=new Date(t),d=(7-o.getDay())%7||7;return o.setDate(o.getDate()+d),o.setHours(23,59,59,0),[{id:"thpt",variant:"amber",badge:"M\u1EE5c ti\xEAu tr\u1ECDng t\xE2m",title:`K\u1EF3 thi THPT Qu\u1ED1c gia ${a.getFullYear()}`,targetMs:a.getTime()},{id:"midterm",variant:"coral",badge:"L\u1ECBch l\u1EDBp C\xF4 Mai",title:"Ki\u1EC3m tra Gi\u1EEFa k\u1EF3 Ti\u1EBFng Anh",targetMs:r.getTime()},{id:"weekly",variant:"cobalt",badge:"Ch\u1EB7ng tu\u1EA7n n\xE0y",title:"M\u1EE5c ti\xEAu Luy\u1EC7n \u0111\u1EC1 Tu\u1EA7n",targetMs:o.getTime()}]}function fc(t){const n=Math.max(0,Math.floor((t-Date.now())/1e3)),a=Math.floor(n/86400),i=Math.floor(n%86400/3600),s=Math.floor(n%3600/60),r=n%60;return{days:String(a).padStart(2,"0"),hours:String(i).padStart(2,"0"),mins:String(s).padStart(2,"0"),secs:String(r).padStart(2,"0")}}function gc(){if(Fa(),e.screen!=="student"||e.studentTab!=="home"||!document.querySelector("[data-cd-id]"))return;const t=hc(),n=()=>{for(const a of t){const i=document.querySelector(`[data-cd-id="${a.id}"]`);if(!i)continue;const s=fc(a.targetMs),r=i.querySelector('[data-cd-unit="days"]'),o=i.querySelector('[data-cd-unit="hours"]'),d=i.querySelector('[data-cd-unit="mins"]'),u=i.querySelector('[data-cd-unit="secs"]');r&&(r.textContent=s.days),o&&(o.textContent=s.hours),d&&(d.textContent=s.mins),u&&(u.textContent=s.secs)}};e.countdownTimerId=setInterval(n,1e3)}function dl(t){return`
      <div class="outside-theme-picker" role="group" aria-label="Ch\u1ECDn gam m\xE0u">
        ${[{id:"cobalt",label:"Xanh \u0110\u1EA1i D\u01B0\u01A1ng",dot:"#155E94"},{id:"emerald",label:"Ng\u1ECDc L\u1EE5c B\u1EA3o",dot:"#15803D"},{id:"crimson",label:"H\u1ED3ng Ng\u1ECDc",dot:"#B41625"}].map(a=>{const i=a.id===t;return`
              <button
                type="button"
                data-outside-theme="${a.id}"
                class="outside-theme-btn ${i?"is-active":""}"
                aria-pressed="${i?"true":"false"}"
                title="Ch\u1ECDn gam m\xE0u ${l(a.label)}"
              >
                <span class="outside-theme-dot" style="background:${a.dot};" aria-hidden="true"></span>
                <span class="outside-theme-label">${l(a.label)}</span>
              </button>
            `}).join("")}
      </div>
    `}function bc(){const t=ro();return`
      <header class="welcome-floating-header">
        <div class="welcome-floating-pill">
          ${Ds()}
          <span class="welcome-nav-divider" aria-hidden="true"></span>
          <div class="welcome-nav-actions">
            <a href="/" class="welcome-nav-settings-btn welcome-nav-home-btn" title="V\u1EC1 trang ch\u1EE7 Ms. Mai Huynh English" aria-label="V\u1EC1 trang ch\u1EE7">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4 shrink-0" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.8V20a1 1 0 0 0 1 1h4.5v-6h3v6H18a1 1 0 0 0 1-1V9.8"/></svg>
              <span>Trang ch\u1EE7</span>
            </a>
            <button type="button" data-open-settings="menu" class="welcome-nav-settings-btn cursor-pointer" title="C\xE0i \u0111\u1EB7t giao di\u1EC7n" aria-label="C\xE0i \u0111\u1EB7t">
              ${$.settings}
              <span>C\xE0i \u0111\u1EB7t</span>
            </button>
            <button type="button" id="btn-top-login" class="welcome-nav-login-btn inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer">
              ${$.login}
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
                ${$.login}
                <span>\u0110\u0103ng nh\u1EADp v\xE0o l\u1EDBp h\u1ECDc</span>
              </button>
              <span class="welcome-cta-dash hidden sm:inline-block" aria-hidden="true"></span>
              <div class="welcome-cta-stamp hidden sm:block" aria-hidden="true">
                ${mc("welcome",!0)}
              </div>
            </div>
          </div>
        </div>
        ${pc()}
      </section>
    `}function ul(){return`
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
    `}function vc(){const t=e.socialFlow;if(t&&t.step==="not_enrolled"){const a=Array.isArray(t.codeChars)&&t.codeChars.length===10?t.codeChars:Array(10).fill(""),i=!!(t.error&&t.errorField==="code"),s=!!(t.error&&t.errorField==="name"),r=o=>`
        <input
          id="glogin-code-${o}"
          type="text"
          inputmode="text"
          maxlength="1"
          autocomplete="off"
          autocapitalize="characters"
          spellcheck="false"
          data-glogin-cell="${o}"
          class="glogin-code-cell${i?" is-error":""}"
          value="${l(a[o]||"")}"
          aria-label="K\xFD t\u1EF1 m\xE3 l\u1EDBp th\u1EE9 ${o+1}"
          ${i?'aria-describedby="glogin-code-error"':""}
          ${t.loading?"disabled":""}
        />
      `;return`
        <img src="/assets/logo-mai-160.webp" alt="Ms. Mai Huynh English" class="glogin-logo is-compact" />
        <h1 class="glogin-title">Tham gia l\u1EDBp h\u1ECDc c\xF4 Mai</h1>
        <p class="glogin-sub">Nh\u1EADp m\xE3 l\u1EDBp v\xE0 h\u1ECD t\xEAn th\u1EADt \u0111\u1EC3 c\xF4 Mai nh\u1EADn ra v\xE0 duy\u1EC7t em v\xE0o l\u1EDBp.</p>

        <div class="glogin-account-chip">
          <div class="glogin-account-info">
            <span class="glogin-account-icon">${$.mail}</span>
            <span class="glogin-account-email" title="${l(t.email||"")}">${l(t.email||"")}</span>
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
            ${i?`<div id="glogin-code-error" class="glogin-error-inline" role="alert">${l(t.error)}</div>`:""}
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
              value="${l(t.studentFullName||"")}"
              ${t.loading?"disabled":""}
            />
            <p class="glogin-field-hint">\u0110i\u1EC1n \u0111\xFAng h\u1ECD t\xEAn th\u1EADt \u0111\u1EC3 c\xF4 Mai bi\u1EBFt em l\xE0 ai khi duy\u1EC7t v\xE0o l\u1EDBp.</p>
          </div>
        </div>

        ${t.error&&!i?`<div id="login-error-box" class="glogin-error-msg">${l(t.error)}</div>`:""}

        <button type="button" id="btn-glogin-submit-join" class="glogin-primary-btn cursor-pointer" ${t.loading?"disabled":""}>
          ${t.loading?"\u0110ang g\u1EEDi y\xEAu c\u1EA7u...":"G\u1EEDi y\xEAu c\u1EA7u v\xE0o l\u1EDBp"}
        </button>
      `}if(t&&t.step==="pending_approval"){const a=String(t.className||t.request?.className||"").trim(),i=String(t.email||t.request?.email||"").trim(),s=String(t.displayName||t.request?.name||i||"H\u1ECDc sinh").trim(),r=String(t.joinCode||t.request?.joinCode||a||"\u2014").trim();return`
        <div class="glogin-hourglass-circle" aria-hidden="true">
          ${$.hourglass}
        </div>
        <h1 class="glogin-title">\u0110\xE3 g\u1EEDi y\xEAu c\u1EA7u cho c\xF4 Mai</h1>
        <p class="glogin-sub">
          ${a?`Khi c\xF4 duy\u1EC7t, em s\u1EBD t\u1EF1 \u0111\u1ED9ng v\xE0o \u0111\u01B0\u1EE3c l\u1EDBp <strong class="glogin-email-highlight">${l(a)}</strong>.`:"Khi c\xF4 duy\u1EC7t, em s\u1EBD t\u1EF1 \u0111\u1ED9ng v\xE0o \u0111\u01B0\u1EE3c l\u1EDBp h\u1ECDc."}
        </p>

        <div class="glogin-summary-card">
          <div class="glogin-summary-hero">
            <div class="glogin-summary-avatar">${l(s.slice(0,1).toUpperCase()||"H")}</div>
            <div class="glogin-summary-hero-meta">
              <div class="glogin-summary-hero-name">${l(s)}</div>
              <div class="glogin-summary-hero-email">${l(i||"\u2014")}</div>
            </div>
            <span class="glogin-status-pill">Ch\u1EDD duy\u1EC7t</span>
          </div>
          <div class="glogin-summary-divider"></div>
          <div class="glogin-summary-row">
            <span class="glogin-summary-label">L\u1EDBp \u0111\u0103ng k\xFD</span>
            <span class="glogin-summary-val">${l(a?`L\u1EDBp ${a}`:"\u2014")}</span>
          </div>
          <div class="glogin-summary-row">
            <span class="glogin-summary-label">M\xE3 tham gia</span>
            <span class="glogin-summary-val tabular-nums">${l(r)}</span>
          </div>
        </div>

        ${t.error?`<div id="login-error-box" class="glogin-error-msg mb-3">${l(t.error)}</div>`:""}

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
        ${$.googleLogo}
        <span>${e.loginSubmitting?"\u0110ang k\u1EBFt n\u1ED1i Google...":"\u0110\u0103ng nh\u1EADp b\u1EB1ng Google"}</span>
      </button>
      <p class="glogin-newcomer-hint">H\u1ECDc sinh m\u1EDBi c\xF3 m\xE3 l\u1EDBp? C\u1EE9 \u0111\u0103ng nh\u1EADp Google, b\u01B0\u1EDBc sau s\u1EBD cho nh\u1EADp m\xE3.</p>

      ${e.loginError?`<div id="login-error-box" class="glogin-error-msg">${l(e.loginError)}</div>`:""}

      <div class="glogin-trust-row">
        <span class="glogin-trust-pill">${$.check}<span>Kh\xF4ng c\u1EA7n nh\u1EDB m\u1EADt kh\u1EA9u</span></span>
        <span class="glogin-trust-pill">${$.shield}<span>An to\xE0n h\u01A1n</span></span>
      </div>

      <button type="button" id="btn-register-help" data-open-login-help="1" class="glogin-help-link cursor-pointer">
        Ch\u01B0a v\xE0o \u0111\u01B0\u1EE3c? Xem h\u01B0\u1EDBng d\u1EABn
      </button>
    `}function yc(){const t=le().colorMode==="dark",n=t?$.sun:$.moon,a=t?"Chuy\u1EC3n N\u1EC1n s\xE1ng":"Chuy\u1EC3n N\u1EC1n t\u1ED1i",i=e.socialLoginFlow,s=!!(i&&(i.step==="not_enrolled"||i.step==="pending_approval"));return`
      <div class="glogin-page">
        <header class="glogin-topbar">
          <button type="button" id="btn-back-welcome" class="glogin-back-pill cursor-pointer" aria-label="Quay l\u1EA1i trang ch\xE0o c\u1ED5ng l\u1EDBp h\u1ECDc" title="Quay l\u1EA1i">
            ${$.backArrow}
            <span>Quay l\u1EA1i</span>
          </button>
          <div class="glogin-topbar-actions">
            <button type="button" data-open-settings="menu" class="glogin-settings-pill cursor-pointer" title="C\xE0i \u0111\u1EB7t giao di\u1EC7n" aria-label="C\xE0i \u0111\u1EB7t">
              ${$.settings}
              <span>C\xE0i \u0111\u1EB7t</span>
            </button>
            <button
              type="button"
              id="btn-login-theme-mode"
              data-toggle-color-mode="1"
              class="glogin-mode-btn cursor-pointer"
              title="${l(a)}"
              aria-label="${l(a)}"
            >
              ${n}
            </button>
          </div>
        </header>

        <main class="glogin-main">
          <div class="glogin-card ${s?"is-form-step":"is-google-home"}" id="login-card-box">
            ${vc()}
          </div>
        </main>
      </div>
    `}function xc(){return`
      <div class="tab-grading-loader-inner">
        <svg class="msmai-grading-loader" viewBox="0 0 120 100" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <circle class="gloader-dot gloader-dot-1" cx="36" cy="50" r="6.8" />
          <circle class="gloader-dot gloader-dot-2" cx="60" cy="50" r="6.0" />
          <circle class="gloader-dot gloader-dot-3" cx="84" cy="50" r="5.2" />
        </svg>
      </div>
    `}let ai=null,Us=!1;function Et({restoreFocus:t=!1}={}){if(typeof document>"u")return;const n=document.getElementById("mobile-dock-more"),a=document.getElementById("btn-dock-more");n&&(n.hidden=!0),a&&(a.setAttribute("aria-expanded","false"),t&&typeof a.focus=="function"&&a.focus())}function kc(){if(typeof document>"u")return;const t=document.getElementById("mobile-dock-more"),n=document.getElementById("btn-dock-more");if(!t||!n)return;t.hidden=!1,n.setAttribute("aria-expanded","true");const a=t.querySelector('[role="menuitem"]');a&&typeof a.focus=="function"&&a.focus()}let js=!1,ii=ct();function wc(){js||typeof C.addEventListener!="function"||(js=!0,ii=ct(),C.addEventListener("resize",()=>{const t=ct();t!==ii&&(ii=t,e.screen==="exam"&&e.activeExam&&!e.activeExam.result&&(e.examShowQMap=t,T()))}))}function Sc(){Us||typeof document>"u"||(Us=!0,document.addEventListener("click",t=>{const n=t.target;if(!n||typeof n.closest!="function")return;if(n.closest("#btn-dock-more")){const r=document.getElementById("mobile-dock-more");r&&r.hidden?kc():Et({restoreFocus:!0});return}const i=n.closest('#mobile-dock-more [role="menuitem"]');if(i){const r=i.getAttribute("data-teacher-tab"),o=i.getAttribute("data-nav-tab");Et({restoreFocus:!1}),r?(Kt=!0,ne=null,tt=null,e.teacherTab=r,e.courseJourneyCourseId=null,e.courseJourneyPreviewMode=!1,Z(),T()):o&&dt(o);return}const s=document.getElementById("mobile-dock-more");s&&!s.hidden&&!n.closest("#mobile-dock-more")&&Et({restoreFocus:!1})}),document.addEventListener("keydown",t=>{const n=document.getElementById("mobile-dock-more");!n||n.hidden||t.key==="Escape"&&(t.preventDefault(),Et({restoreFocus:!0}))}))}function Ps(t){if(typeof document>"u"||!document.body)return;Sc();let n=document.getElementById("mobile-dock-persistent"),a=document.getElementById("mobile-dock-more");if(!t||!Array.isArray(t.navItems)||t.navItems.length===0){document.body.classList.remove("has-mobile-dock"),Et({restoreFocus:!1}),n&&(n.hidden=!0);return}document.body.classList.add("has-mobile-dock"),n||(n=document.createElement("nav"),n.id="mobile-dock-persistent",n.className="mobile-bottom-dock",n.setAttribute("aria-label","Menu nhanh tr\xEAn \u0111i\u1EC7n tho\u1EA1i"),n.setAttribute("translate","no"),document.body.appendChild(n));const i=t.navItems.length>6,s=i?t.navItems.filter(h=>h.dockMain):t.navItems,r=i?s.length>0?s.slice(0,4):t.navItems.slice(0,4):t.navItems,o=new Set(r.map(h=>h.key)),d=i?t.navItems.filter(h=>!o.has(h.key)):[],u=d.some(h=>h.key===t.activeKey);i?a||(a=document.createElement("div"),a.id="mobile-dock-more",a.className="mobile-dock-more-popover",a.setAttribute("role","menu"),a.setAttribute("aria-label","Chuy\xEAn m\u1EE5c kh\xE1c"),a.setAttribute("translate","no"),a.hidden=!0,document.body.appendChild(a)):a&&Et({restoreFocus:!1});const m=`${t.role}|${t.navAttr}|${i?"more":"all"}|${t.navItems.map(h=>`${h.key}:${h.dockMain?"1":"0"}`).join(",")}`;if(n.dataset.dockSignature!==m){n.dataset.dockSignature=m;const h=r.map(x=>`
        <button type="button" ${t.navAttr}="${x.key}" title="${l(x.label)}" aria-label="${l(x.label)}" class="dock-item-btn ${t.activeKey===x.key?"active":""}">
          <span>${x.icon}</span>
          <span class="truncate max-w-full px-1">${l(x.shortLabel||x.label)}</span>
        </button>
      `).join(""),f=i?`
        <button type="button" id="btn-dock-more" aria-haspopup="menu" aria-expanded="false" aria-label="Th\xEAm m\u1EE5c \u0111i\u1EC1u h\u01B0\u1EDBng" title="Th\xEAm" class="dock-item-btn ${u?"active is-active":""}">
          <span>${$.moreDots}</span>
          <span class="truncate max-w-full px-1">Th\xEAm</span>
        </button>
      `:"";n.innerHTML=h+f}else n.querySelectorAll(".dock-item-btn").forEach(f=>{if(f.id==="btn-dock-more"){f.classList.toggle("active",u),f.classList.toggle("is-active",u);return}const x=f.getAttribute(t.navAttr);f.classList.toggle("active",x===t.activeKey)});if(i&&a){const h=`${t.role}|${t.navAttr}|${d.map(f=>f.key).join(",")}`;a.dataset.menuSignature!==h?(a.dataset.menuSignature=h,a.innerHTML=d.map(f=>`
          <button type="button" role="menuitem" ${t.navAttr}="${f.key}" class="dock-more-item ${t.activeKey===f.key?"active is-active":""}">
            <span class="dock-more-icon" aria-hidden="true">${f.icon}</span>
            <span class="dock-more-label">${l(f.label)}</span>
          </button>
        `).join("")):a.querySelectorAll(".dock-more-item").forEach(f=>{const b=f.getAttribute(t.navAttr)===t.activeKey;f.classList.toggle("active",b),f.classList.toggle("is-active",b)}),Et({restoreFocus:!1})}n.hidden=!1}function Ne(){typeof C.scrollTo=="function"&&(C.scrollY||0)>0&&C.scrollTo({top:0,behavior:"instant"})}function Hs({role:t,navAttr:n,navItems:a,activeKey:i,topTitle:s,topBadge:r,userLabel:o,contentHtml:d}){const u=!!e.sidebarExpanded,m=u?"Thu g\u1ECDn menu":"M\u1EDF r\u1ED9ng menu";ai={role:t,navAttr:n,navItems:a,activeKey:i};const h=e.currentUser?La(e.currentUser):null,f=h?.avatarUrl||e.currentUser?.avatarUrl||"",x=Ct(h?.name||e.currentUser?.name||e.currentUser?.code||o||"U"),b=f?`<img src="${l(f)}" alt="${l(o)}" class="topbar-avatar-img" />`:`<span class="topbar-avatar-initials" aria-hidden="true">${l(x)}</span>`;return`
      <div class="portal-layout">
        <aside class="side-rail ${u?"is-expanded":""}" aria-label="${t==="teacher"?"Menu qu\u1EA3n tr\u1ECB C\xF4 Mai":"Menu ch\xEDnh h\u1ECDc sinh"}">
          <div>
            <div class="rail-brand-row">
              <button type="button" id="brand-home-btn" class="rail-brand-btn" title="Ms. Mai Huynh English" aria-label="Ms. Mai Huynh English \u2014 Trang ch\u1EE7 c\u1ED5ng l\u1EDBp h\u1ECDc">
                <span class="rail-logo-tile">${$.logoBook}</span>
                <span class="rail-label text-left leading-tight">
                  <span class="block text-sm font-extrabold font-display">Ms. Mai Huynh</span>
                  <span class="block text-xs font-semibold" style="color: var(--color-rail-subtext);">English</span>
                </span>
              </button>
            </div>

            <nav class="rail-nav-list" aria-label="\u0110i\u1EC1u h\u01B0\u1EDBng ch\xEDnh">
              ${(()=>{let k="";return a.map(S=>{const g=S.groupLabel&&S.groupLabel!==k?`<div class="rail-group-label">${l(S.groupLabel)}</div>`:"";return S.groupLabel&&(k=S.groupLabel),`${g}
                <button type="button" ${n}="${S.key}" title="${l(S.label)}" aria-label="${l(S.label)}" class="rail-nav-btn ${i===S.key?"active":""}">
                  <span class="shrink-0">${S.icon}</span>
                  <span class="rail-label">${l(S.label)}</span>
                  <span class="rail-tooltip">${l(S.label)}</span>
                </button>
              `}).join("")})()}
            </nav>
          </div>

          <div class="rail-footer-actions">
            <button type="button" id="btn-toggle-sidebar" class="rail-foot-btn" title="${m}" aria-label="${m}">
              <span class="shrink-0">${$.panelToggle}</span>
              <span class="rail-label text-xs font-bold">${m}</span>
              <span class="rail-tooltip">${m}</span>
            </button>
          </div>
        </aside>

        <div class="portal-workspace">
          <header class="workspace-topbar">
            <div class="flex items-center gap-2 sm:gap-2.5 min-w-0 flex-1">
              <button type="button" id="mobile-brand-btn" class="md:hidden mobile-logo-tile cursor-pointer" aria-label="V\u1EC1 trang ch\xEDnh">
                ${$.logoBook}
              </button>
              <div class="text-sm sm:text-base font-extrabold text-ink-navy font-display truncate">
                ${l(s)}
              </div>
              ${r?`<span class="hidden md:inline-flex meta-pill topbar-summary-pill text-xs font-bold shrink-0">${l(r)}</span>`:""}
            </div>

            <div class="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <button type="button" data-open-settings="1" class="topbar-avatar-btn" title="C\xE0i \u0111\u1EB7t \xB7 ${l(o)}" aria-label="M\u1EDF C\xE0i \u0111\u1EB7t (${l(o)})">
                ${b}
              </button>
              <button type="button" data-toggle-color-mode="1" class="btn-quiet w-9 h-9 min-w-[36px] min-h-[36px] rounded-full inline-flex items-center justify-center cursor-pointer shrink-0" title="${le().colorMode==="dark"?"Chuy\u1EC3n N\u1EC1n s\xE1ng":"Chuy\u1EC3n N\u1EC1n t\u1ED1i"}" aria-label="\u0110\u1ED5i ch\u1EBF \u0111\u1ED9 n\u1EC1n s\xE1ng t\u1ED1i">
                ${le().colorMode==="dark"?$.sun:$.moon}
              </button>
            </div>
          </header>

          <main id="${t==="teacher"?"teacher-dashboard":"student-dashboard"}" class="workspace-body">
            ${d}
          </main>
        </div>
      </div>
    `}function $c(){const t=e.materialSearch.trim().toLowerCase(),n=e.materialFilter==="T\u1EA5t c\u1EA3"?"T\u1EA5t c\u1EA3":$t(e.materialFilter);return(e.data?.materials||[]).filter(a=>{const i=$t(a.category),s=n==="T\u1EA5t c\u1EA3"||(n==="\u1EE8ng d\u1EE5ng HTML"?i==="\u1EE8ng d\u1EE5ng HTML"||Ot(a):i===n),r=!t||String(a.title||"").toLowerCase().includes(t)||i.toLowerCase().includes(t);return s&&r})}function Fs(){const t=(e.data?.materials||[]).length,n=$c();return n.length===0?`<div class="surface-panel p-8 text-center text-ink-muted text-sm md:col-span-2">${t===0?"C\xF4 Mai ch\u01B0a \u0111\u0103ng t\u1EA3i t\xE0i li\u1EC7u n\xE0o.":"Kh\xF4ng t\xECm th\u1EA5y t\xE0i li\u1EC7u ph\xF9 h\u1EE3p."}</div>`:n.map(a=>{if(Ot(a)){const d=Number(a.bundleFileCount||1);return`
            <div class="course-row-card p-4 sm:p-5 flex flex-col justify-between gap-4 min-w-0">
              <div class="flex items-start gap-3.5 min-w-0">
                <span class="html-app-badge px-3 py-1.5 rounded-xl text-xs font-extrabold tracking-wide shrink-0">
                  HTML APP
                </span>
                <div class="min-w-0 flex-1">
                  <h3 class="font-extrabold text-ink-navy text-base leading-snug font-display break-words">${l(a.title)}</h3>
                  <div class="text-xs text-ink-muted mt-2 flex flex-wrap items-center gap-1.5">
                    <span class="meta-pill font-semibold">${l($t(a.category||"\u1EE8ng d\u1EE5ng HTML"))}</span>
                    <span class="meta-pill">${l(ze(a.targetClass))}</span>
                    ${d>1?`<span class="meta-pill tabular-nums">${d} file</span>`:""}
                    <span class="meta-pill tabular-nums">${l(a.fileSize||"\u1EE8ng d\u1EE5ng web")}</span>
                  </div>
                </div>
              </div>
              <div class="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2.5 sm:gap-3">
                <span class="text-xs text-ink-muted tabular-nums">C\u1EADp nh\u1EADt: ${l(a.uploadedAt)}</span>
                <button type="button" data-view-material="${l(a.id)}" class="btn-cobalt px-4 py-2 min-h-[38px] rounded-full text-xs font-bold inline-flex items-center justify-center gap-1.5 shrink-0 cursor-pointer">
                  <span>Ch\u1EA1y \u1EE9ng d\u1EE5ng \u25B6</span>
                </button>
              </div>
            </div>
          `}return Va(a)?`
            <div class="course-row-card p-4 sm:p-5 flex flex-col justify-between gap-4 min-w-0">
              <div class="flex items-start gap-3.5 min-w-0">
                <span class="px-3 py-1.5 rounded-xl text-xs font-extrabold tracking-wide shrink-0 bg-sky-100 text-sky-900 border border-sky-200">
                  WEB
                </span>
                <div class="min-w-0 flex-1">
                  <h3 class="font-extrabold text-ink-navy text-base leading-snug font-display break-words">${l(a.title)}</h3>
                  <div class="text-xs text-ink-muted mt-2 flex flex-wrap items-center gap-1.5">
                    <span class="meta-pill font-semibold">${l($t(a.category||"Link web"))}</span>
                    <span class="meta-pill">${l(ze(a.targetClass))}</span>
                    <span class="meta-pill">${l(a.fileSize||Xn(a.fileUrl))}</span>
                  </div>
                </div>
              </div>
              <div class="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2.5 sm:gap-3">
                <span class="text-xs text-ink-muted tabular-nums">C\u1EADp nh\u1EADt: ${l(a.uploadedAt)}</span>
                <button type="button" data-view-material="${l(a.id)}" class="btn-cobalt px-4 py-2 min-h-[44px] rounded-full text-xs font-bold inline-flex items-center justify-center shrink-0 cursor-pointer">
                  Xem tr\u01B0\u1EDBc
                </button>
              </div>
            </div>
          `:Ga(a)?`
            <div class="course-row-card p-4 sm:p-5 flex flex-col justify-between gap-4 min-w-0">
              <div class="flex items-start gap-3.5 min-w-0">
                <span class="mat-drive-badge px-2.5 py-1.5 rounded-xl text-xs font-extrabold tracking-wide shrink-0 inline-flex items-center gap-1.5">
                  ${$.googleDrive}
                  <span>DRIVE</span>
                </span>
                <div class="min-w-0 flex-1">
                  <h3 class="font-extrabold text-ink-navy text-base leading-snug font-display break-words">${l(a.title)}</h3>
                  <div class="text-xs text-ink-muted mt-2 flex flex-wrap items-center gap-1.5">
                    <span class="meta-pill font-semibold">${l($t(a.category||"T\xE0i li\u1EC7u"))}</span>
                    <span class="meta-pill">${l(ze(a.targetClass))}</span>
                    <span class="meta-pill">Google Drive</span>
                  </div>
                </div>
              </div>
              <div class="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2.5 sm:gap-3">
                <span class="text-xs text-ink-muted tabular-nums">C\u1EADp nh\u1EADt: ${l(a.uploadedAt)}</span>
                <button type="button" data-view-material="${l(a.id)}" class="btn-cobalt px-4 py-2 min-h-[44px] rounded-full text-xs font-bold inline-flex items-center justify-center shrink-0 cursor-pointer">
                  M\u1EDF tr\xEAn Drive
                </button>
              </div>
            </div>
          `:`
          <div class="course-row-card p-4 sm:p-5 flex flex-col justify-between gap-4 min-w-0">
            <div class="flex items-start gap-3.5 min-w-0">
              <span class="px-3 py-1.5 rounded-xl text-xs font-extrabold tracking-wide shrink-0 ${a.fileType==="MP3"||a.fileType==="WAV"?"bg-amber-100 text-amber-900 border border-amber-200":a.fileType==="DOCX"||a.fileType==="DOC"?"mat-type-badge":"bg-rose-100 text-rose-900 border border-rose-200"}">
                ${l(a.fileType)}
              </span>
              <div class="min-w-0 flex-1">
                <h3 class="font-extrabold text-ink-navy text-base leading-snug font-display break-words">${l(a.title)}</h3>
                <div class="text-xs text-ink-muted mt-2 flex flex-wrap items-center gap-1.5">
                  <span class="meta-pill font-semibold">${l($t(a.category))}</span>
                  <span class="meta-pill">${l(ze(a.targetClass))}</span>
                  <span class="meta-pill tabular-nums">${l(a.fileSize||"T\xE0i li\u1EC7u l\u1EDBp")}</span>
                </div>
              </div>
            </div>
            <div class="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2.5 sm:gap-3">
              <span class="text-xs text-ink-muted tabular-nums">C\u1EADp nh\u1EADt: ${l(a.uploadedAt)}</span>
              <button type="button" data-view-material="${l(a.id)}" class="btn-cobalt px-4 py-2 min-h-[44px] rounded-full text-xs font-bold inline-flex items-center justify-center shrink-0 cursor-pointer">
                Xem & T\u1EA3i v\u1EC1
              </button>
            </div>
          </div>
        `}).join("")}function Os(t,n=""){if(!t||t.length===0)return'<div class="py-10 px-4 text-center text-ink-muted text-sm rounded-2xl border border-slate-200 bg-slate-50/50">Ch\u01B0a c\xF3 t\xE0i li\u1EC7u n\xE0o \u0111\u01B0\u1EE3c \u0111\u0103ng. H\xE3y ch\u1ECDn m\u1ED9t c\xE1ch \u0111\u0103ng \u1EDF ph\xEDa tr\xEAn.</div>';const a=String(n||"").trim().toLowerCase(),i=a?t.filter(s=>String(s.title||"").toLowerCase().includes(a)):t;return i.length===0?`<div class="py-8 px-4 text-center text-ink-muted text-sm rounded-2xl border border-slate-200 bg-slate-50/50">Kh\xF4ng t\xECm th\u1EA5y t\xE0i li\u1EC7u n\xE0o kh\u1EDBp v\u1EDBi "${l(n.trim())}".</div>`:i.map(s=>{const r=Ot(s),o=Va(s),d=Ga(s),u=Number(s.bundleFileCount||1),m=s.entryFile||"index.html";return`
          <div class="p-3.5 sm:p-4 rounded-2xl border border-slate-200 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 min-w-0">
            <div class="min-w-0 flex-1">
              <div class="flex flex-wrap items-center gap-2 min-w-0">
                ${r?'<span class="html-app-badge px-2.5 py-0.5 rounded-md text-xs font-extrabold shrink-0">HTML APP</span>':o?'<span class="px-2.5 py-0.5 rounded-md text-xs font-extrabold shrink-0 bg-sky-100 text-sky-900 border border-sky-200">LINK WEB</span>':d?`<span class="mat-drive-badge px-2.5 py-0.5 rounded-md text-xs font-extrabold shrink-0 inline-flex items-center gap-1">${$.googleDrive}<span>DRIVE</span></span>`:`<span class="mat-type-badge px-2.5 py-0.5 rounded-md text-xs font-bold shrink-0">${l(s.fileType||"FILE")}</span>`}
                <span class="font-bold text-sm text-ink-navy break-words min-w-0">${l(s.title)}</span>
              </div>
              <div class="text-xs text-ink-muted mt-1.5 flex flex-wrap items-center gap-2 tabular-nums">
                <span class="meta-pill">${l(s.category||"T\xE0i li\u1EC7u")}</span>
                <span class="meta-pill">${l(ze(s.targetClass))}</span>
                ${r?`<span class="meta-pill">${l(m)}${u>1?` \xB7 ${u} file`:""}</span>`:""}
                ${s.fileSize?`<span class="meta-pill">${l(s.fileSize)}</span>`:""}
                <span>${l(s.uploadedAt)}</span>
              </div>
            </div>
            <div class="flex items-center gap-2 shrink-0 w-full sm:w-auto justify-end">
              <button type="button" data-view-material="${l(s.id)}" class="${r?"btn-cobalt px-4 py-2 min-h-[44px] rounded-xl text-xs font-bold":"btn-quiet px-4 py-2 min-h-[44px] rounded-xl text-xs font-semibold text-ink-navy"} inline-flex items-center justify-center cursor-pointer">${r?"Ch\u1EA1y th\u1EED":"Xem"}</button>
              <button type="button" data-del-material="${l(s.id)}" class="mat-delete-btn px-4 py-2 min-h-[44px] rounded-xl text-xs font-semibold inline-flex items-center justify-center cursor-pointer">X\xF3a</button>
            </div>
          </div>
        `}).join("")}function Cc(t){const n=["cover-crimson","cover-orange","cover-cobalt","cover-violet","cover-emerald"],a=["I","II","III","IV","V","VI","VII","VIII"],i=(t||[]).map(o=>ge(o)).filter(o=>e.currentUser?.role==="teacher"||o.status!=="draft");if(i.length===0)return'<div class="surface-panel p-8 text-center text-sm text-ink-muted">Ch\u01B0a c\xF3 kh\xF3a h\u1ECDc n\xE0o \u0111\u01B0\u1EE3c \u0111\u0103ng.</div>';const s=Me(),r=e.currentUser?.role==="teacher"&&!e.previewingAsStudent?e.currentUser?.code||"COMAI":s?.code||"";return`
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        ${i.map((o,d)=>{const u=n[d%n.length],m=a[d]||String(d+1),h=Vt(o,null,r),f=h.overallPct;return`
              <article class="course-row-card overflow-hidden flex flex-col justify-between">
                <div>
                  <div class="course-cover-art ${u} gap-3">
                    <div class="min-w-0 flex-1">
                      <div class="flex flex-wrap items-center gap-1.5">
                        <span class="px-2.5 py-0.5 rounded-full bg-white/95 text-slate-900 text-xs font-extrabold tracking-wide">
                          ${l(ze(o.targetClass))}
                        </span>
                        <span class="px-2.5 py-0.5 rounded-full bg-slate-900/35 text-white text-xs font-bold tabular-nums">
                          ${o.units.filter(x=>x&&x.visible!==!1).length} ch\u1EE7 \u0111\u1EC1 \xB7 ${h.totalItems} b\xE0i
                        </span>
                      </div>
                      <div class="text-xs font-bold text-white/90 uppercase tracking-wider mt-3">H\xE0nh tr\xECnh h\u1ECDc t\u1EADp</div>
                      <div class="text-base sm:text-lg font-extrabold text-white font-display leading-snug mt-0.5 line-clamp-2">
                        ${l(o.title)}
                      </div>
                    </div>
                    <span class="cover-numeral shrink-0" aria-hidden="true">${o.coverImage?`<img src="${l(o.coverImage)}" alt="${l(o.title)}" class="course-cover-logo-thumb" />`:m}</span>
                  </div>

                  <div class="p-4 sm:p-5">
                    <p class="text-xs sm:text-sm text-ink-muted leading-relaxed line-clamp-2">${l(o.subtitle)}</p>
                    <div class="mt-3 flex items-center justify-between text-xs text-ink-muted font-semibold">
                      <span>Gi\u1EA3ng vi\xEAn: <b class="text-ink-navy">${l(o.instructorName||"C\xF4 Mai Hu\u1EF3nh")}</b></span>
                      <span class="tabular-nums font-extrabold text-brand-red">${f}%</span>
                    </div>
                    <div class="mt-1.5 h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div class="h-full bg-brand-red rounded-full" style="width:${Math.min(100,Math.max(0,f))}%"></div>
                    </div>
                  </div>
                </div>

                <div class="px-4 sm:px-5 pb-4 sm:pb-5 pt-1 flex flex-wrap items-center justify-between gap-2">
                  <span class="text-xs font-semibold text-ink-muted tabular-nums">${h.doneItems}/${h.totalItems} \u0111\xE3 xong</span>
                  <button type="button" data-open-course="${l(o.id)}" class="btn-cobalt inline-flex items-center justify-center gap-1.5 px-4 py-2 min-h-[38px] rounded-full text-xs font-bold shrink-0 cursor-pointer">
                    <span>${f>0?"Ti\u1EBFp t\u1EE5c":"H\u1ECDc ngay"}</span>
                    ${$.play}
                  </button>
                </div>
              </article>
            `}).join("")}
      </div>
    `}function Ec(t){const n=(t||[]).filter(A=>A&&!A.scoreHidden&&A.score!==null&&A.score!==void 0&&Number.isFinite(Number(A.score)));if(n.length===0)return'<div class="p-6 text-center text-sm text-ink-muted">Ch\u01B0a c\xF3 d\u1EEF li\u1EC7u \u0111i\u1EC3m \u0111\u1EC3 v\u1EBD bi\u1EC3u \u0111\u1ED3 ti\u1EBFn b\u1ED9.</div>';const a=n.slice(-8),i=640,s=216,r=44,o=32,d=26,u=26,m=38,h=i-r-d,f=s-u-m,x=Math.max(10,h-o*2),b=a.map((A,N)=>{const L=Math.max(0,Math.min(10,Number(A.score||0))),B=a.length===1?r+h/2:r+o+N/(a.length-1)*x,v=u+(1-L/10)*f;return{x:B,y:v,score:L,label:`B\xE0i ${N+1}`,title:A.examTitle}}),k=b.map(A=>`${A.x.toFixed(1)},${A.y.toFixed(1)}`).join(" "),S=b.length>1?`M ${b[0].x.toFixed(1)},${(u+f).toFixed(1)} `+b.map(A=>`L ${A.x.toFixed(1)},${A.y.toFixed(1)}`).join(" ")+` L ${b[b.length-1].x.toFixed(1)},${(u+f).toFixed(1)} Z`:"",g=[0,5,8,10].map(A=>{const N=u+(1-A/10)*f;return`
          <line x1="${r}" y1="${N.toFixed(1)}" x2="${i-d}" y2="${N.toFixed(1)}" stroke="var(--color-rule)" stroke-dasharray="${A===8?"4 3":"0"}" stroke-width="1" />
          <text x="${r-8}" y="${(N+4).toFixed(1)}" text-anchor="end" font-size="12" font-weight="700" fill="var(--color-muted)">${A}</text>
        `}).join("");return`
      <svg viewBox="0 0 ${i} ${s}" class="w-full max-w-full h-48 sm:h-56 overflow-hidden" role="img" aria-label="Bi\u1EC3u \u0111\u1ED3 \u0111i\u1EC3m s\u1ED1 c\xE1c b\xE0i thi g\u1EA7n \u0111\xE2y">
        <defs>
          <linearGradient id="scoreAreaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" style="stop-color: var(--color-accent); stop-opacity: 0.24;" />
            <stop offset="100%" style="stop-color: var(--color-accent); stop-opacity: 0.02;" />
          </linearGradient>
        </defs>
        ${g}
        ${S?`<path d="${S}" fill="url(#scoreAreaGrad)" />`:""}
        ${b.length>1?`<polyline fill="none" stroke="var(--color-accent)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" points="${k}" />`:""}
        ${b.map(A=>`
          <g>
            <circle cx="${A.x.toFixed(1)}" cy="${A.y.toFixed(1)}" r="5.5" fill="var(--color-paper-2)" stroke="var(--color-accent)" stroke-width="3" />
            <text x="${A.x.toFixed(1)}" y="${(A.y-11).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--color-ink)">${A.score.toFixed(1).replace(".",",")}</text>
            <text x="${A.x.toFixed(1)}" y="${s-10}" text-anchor="middle" font-size="12" font-weight="600" fill="var(--color-muted)">${A.label}</text>
          </g>
        `).join("")}
      </svg>
    `}function qs(t){const n=e.data?.examLeaderboards||{},a=Array.isArray(n[t.id])?[...n[t.id]]:[],i=a[0]||null,s=a[1]||null,r=a[2]||null,o='<svg viewBox="0 0 24 24" class="w-11 h-11 text-amber-500" fill="currentColor" aria-hidden="true"><path d="M5 3h14v4a5 5 0 0 1-4 4.9V15h3v2H6v-2h3v-3.1A5 5 0 0 1 5 7V3zm-2 2h2v3a3 3 0 0 1-2-2.8V5zm16 0h2v.2A3 3 0 0 1 19 8V5zM8 19h8v2H8v-2z"/></svg>',d='<svg viewBox="0 0 24 24" class="w-10 h-10" style="color: var(--trophy-silver-ink);" fill="currentColor" aria-hidden="true"><path d="M5 3h14v4a5 5 0 0 1-4 4.9V15h3v2H6v-2h3v-3.1A5 5 0 0 1 5 7V3zm-2 2h2v3a3 3 0 0 1-2-2.8V5zm16 0h2v.2A3 3 0 0 1 19 8V5zM8 19h8v2H8v-2z"/></svg>',u='<svg viewBox="0 0 24 24" class="w-9 h-9 text-orange-400" fill="currentColor" aria-hidden="true"><path d="M5 3h14v4a5 5 0 0 1-4 4.9V15h3v2H6v-2h3v-3.1A5 5 0 0 1 5 7V3zm-2 2h2v3a3 3 0 0 1-2-2.8V5zm16 0h2v.2A3 3 0 0 1 19 8V5zM8 19h8v2H8v-2z"/></svg>',m=(h,f)=>{const x=f===1?"h-36 sm:h-44":f===2?"h-28 sm:h-36":"h-24 sm:h-28",b=f===1?"bg-amber-500 text-white":f===2?"bg-slate-500 text-white":"bg-orange-500 text-white",k=f===1?o:f===2?d:u,S=f===1?"w-12 h-12 sm:w-14 sm:h-14 bg-amber-400 border-2 border-amber-500":f===2?"w-10 h-10 sm:w-12 sm:h-12 bg-slate-200 text-slate-800 border border-slate-300":"w-10 h-10 sm:w-11 sm:h-11 bg-orange-100 text-orange-900 border border-orange-200",g=f===1?' style="color:#451a03;"':"",A=h?`${Number(h.bestScore||0).toFixed(1).replace(".",",")} \u0111i\u1EC3m`:"\u2014";return`
        <div class="flex flex-col items-center text-center min-w-0">
          ${h?`
                <div class="relative mb-2">
                  ${f===1?`<span class="text-amber-500 flex justify-center -mb-1.5 transform -rotate-12">${$.crown}</span>`:""}
                  <div class="rounded-full flex items-center justify-center font-extrabold text-xs sm:text-sm ${S}"${g}>
                    ${l(Ct(h.name))}
                  </div>
                </div>
                <div class="text-xs sm:text-sm font-extrabold text-ink-navy truncate max-w-full px-1">${l(h.name)}</div>
                <div class="text-xs font-bold text-emerald-700 tabular-nums mb-2 truncate max-w-full">${l(A)}</div>
              `:`
                <div class="text-xs text-ink-muted font-bold mb-2">\u2014</div>
              `}
          <div class="exam-podium-slot exam-podium-slot--${f} w-full ${x} relative flex items-center justify-center">
            <span class="absolute top-2 right-2 sm:top-2.5 sm:right-2.5 w-6 h-6 rounded-full flex items-center justify-center text-xs font-black tabular-nums ${b}">
              ${f}
            </span>
            ${k}
          </div>
        </div>
      `};return`
      <div class="surface-panel max-w-5xl mx-auto p-4 sm:p-6 mt-5 min-w-0">
        <div class="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100">
          <div class="flex flex-wrap items-center gap-2 sm:gap-2.5 min-w-0">
            <span class="text-amber-500">${$.trophy}</span>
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
                  ${a.map(h=>{const f=h.rank===1,x=`${Number(h.bestScore||0).toFixed(1).replace(".",",")} \u0111i\u1EC3m`;return`
                        <div class="px-3 sm:px-3.5 py-2.5 rounded-xl border flex items-center justify-between gap-2.5 sm:gap-3 min-w-0 ${f?"bg-amber-50/90 border-amber-400":h.isCurrentUser?"accent-pill border-slate-300":"bg-white border-slate-200"}">
                          <div class="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1">
                            <span class="w-7 h-7 rounded-full flex items-center justify-center text-xs font-black shrink-0 tabular-nums ${f?"bg-amber-500 text-white":"bg-slate-100 text-slate-700"}">${h.rank}</span>
                            <span class="w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center text-xs font-extrabold shrink-0 ${f?"bg-amber-400":"bg-slate-200 text-slate-700"}"${f?' style="color:#451a03;"':""}>${l(Ct(h.name))}</span>
                            <div class="min-w-0 flex-1">
                              <div class="text-xs sm:text-sm font-extrabold text-ink-navy truncate">
                                ${l(h.name)}
                                ${h.isCurrentUser?'<span class="ml-1 px-1.5 py-0.5 rounded-full bg-brand-red text-white text-xs font-bold">Em</span>':""}
                              </div>
                              <div class="text-xs text-emerald-700 font-bold tabular-nums truncate">
                                ${l(x)}
                              </div>
                            </div>
                          </div>
                          <span class="w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${f?"bg-amber-400":"bg-slate-200 text-slate-600"}"${f?' style="color:#451a03;"':""}>${f?$.crown:`<span class="text-xs font-black">${h.rank}</span>`}</span>
                        </div>
                      `}).join("")}
                </div>
              </div>
            `}
      </div>
    `}function Ic(t,n){const a=Number((e.data?.examAttemptCounts||{})[t.id]??(e.data?.submissions||[]).filter(h=>h.examId===t.id).length),i=[...n.submissions].filter(h=>h.examId===t.id).reverse(),s=t.showLeaderboard!==!1,r=e.examLobbyView||"info",o=r==="leaderboard"&&!s?"info":r,d=lt(t,n.submissions),u='<svg viewBox="0 0 24 24" class="w-4 h-4 text-brand-red" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM18 18h3v3h-3zM18 14h3"/></svg>',m=[d.notOpenedYet?'<span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-50 text-amber-800">Ch\u01B0a m\u1EDF</span>':"",d.isClosed?'<span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-rose-50 text-rose-700">\u0110\xE3 \u0111\xF3ng</span>':"",d.hasPassword?'<span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-slate-100 text-slate-700">\u{1F512} C\xF3 m\u1EADt kh\u1EA9u</span>':"",d.maxAttempts>0?`<span class="meta-pill px-2.5 py-0.5 rounded-full text-xs font-bold text-brand-red tabular-nums">T\u1ED1i \u0111a ${d.maxAttempts} l\u01B0\u1EE3t (${d.usedAttempts}/${d.maxAttempts})</span>`:"",t.proctorMode==="fullscreen"?'<span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-50 text-amber-800">\u{1F6E1} Gi\xE1m s\xE1t to\xE0n m\xE0n h\xECnh</span>':""].filter(Boolean).join("");return`
      <div class="py-2">
        <div class="mb-4 flex flex-wrap items-center justify-between gap-2">
          <button type="button" id="btn-back-exam-list" class="btn-quiet px-3.5 py-2 min-h-[38px] rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer">
            ${$.backArrow}
            <span>${d.isTeacherPreview?"Quay l\u1EA1i Qu\u1EA3n l\xFD \u0111\u1EC1 thi":"Quay l\u1EA1i danh s\xE1ch \u0111\u1EC1"}</span>
          </button>
        </div>

        ${d.isTeacherPreview?`<div class="exam-notice-banner max-w-lg mx-auto mb-4 text-xs font-bold">
                 <span>\u{1F441}\uFE0F Ch\u1EBF \u0111\u1ED9 xem th\u1EED nh\u01B0 h\u1ECDc sinh \u2014 Gi\xE1o vi\xEAn c\xF3 th\u1EC3 ki\u1EC3m tra ph\xF2ng ch\u1EDD v\xE0 l\xE0m th\u1EED m\u1ECDi \u0111\u1EC1 thi.</span>
               </div>`:""}

        <div class="exam-lobby-card max-w-lg mx-auto p-5 sm:p-8">
          <h1 class="text-xl sm:text-2xl font-extrabold text-ink-navy font-display text-center leading-snug break-words">
            ${l(t.title)}
          </h1>
          <div class="mt-2.5 flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-ink-navy">
            <span>M\xE3 \u0111\u1EC1 thi: <span class="tabular-nums">${l(t.id)}</span></span>
            ${u}
          </div>

          ${m?`<div class="mt-3 flex flex-wrap items-center justify-center gap-1.5">${m}</div>`:""}

          <div class="mt-6 space-y-3.5 text-sm">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="inline-flex items-center gap-2 text-ink-muted font-medium">
                ${$.clock}
                <span>Th\u1EDDi gian l\xE0m b\xE0i</span>
              </span>
              <span class="font-extrabold text-ink-navy tabular-nums">${Number(t.durationMinutes)>0?`${t.durationMinutes} ph\xFAt`:"Kh\xF4ng gi\u1EDBi h\u1EA1n"}</span>
            </div>

            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="inline-flex items-center gap-2 text-ink-muted font-medium">
                ${$.calendar}
                <span>\u0110\u1ED1i t\u01B0\u1EE3ng / Th\u1EDDi gian</span>
              </span>
              <span class="font-extrabold text-ink-navy text-right break-words min-w-0">${l(Ms(t))} \xB7 ${l(oc(t))}</span>
            </div>

            <div class="flex items-center justify-between gap-3">
              <span class="inline-flex items-center gap-2 text-ink-muted font-medium">
                ${$.helpCircle}
                <span>S\u1ED1 l\u01B0\u1EE3ng c\xE2u h\u1ECFi</span>
              </span>
              <span class="font-extrabold text-ink-navy tabular-nums">${(t.questions||[]).length}</span>
            </div>

            <div class="flex items-center justify-between gap-3">
              <span class="inline-flex items-center gap-2 text-ink-muted font-medium">
                ${$.doc}
                <span>Lo\u1EA1i \u0111\u1EC1</span>
              </span>
              <span class="font-extrabold text-ink-navy">${t.mode==="pdf_sheet"?"PDF + Phi\u1EBFu t\xF4":"Tr\u1EAFc nghi\u1EC7m"}</span>
            </div>

            <div class="flex items-center justify-between gap-3">
              <span class="inline-flex items-center gap-2 text-ink-muted font-medium">
                ${$.users}
                <span>T\u1ED5ng l\u01B0\u1EE3t \u0111\xE3 l\xE0m c\u1EE7a \u0111\u1EC1</span>
              </span>
              <span class="font-extrabold text-ink-navy tabular-nums">${a} l\u01B0\u1EE3t</span>
            </div>
          </div>

          ${d.canEnter?"":`<div class="exam-notice-banner is-warn mt-5 text-xs font-bold">
                   <span>${l(d.blockReason)}</span>
                 </div>`}

          <button type="button" id="btn-begin-exam" data-exam-id="${l(t.id)}" class="btn-cobalt w-full mt-6 py-3 min-h-[42px] rounded-xl text-sm font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed" ${d.canEnter?"":'disabled aria-disabled="true"'}>
            <span>${d.canEnter?"B\u1EAFt \u0111\u1EA7u thi":"Ch\u01B0a th\u1EC3 v\xE0o l\xE0m b\xE0i"}</span>
            <span aria-hidden="true">${d.canEnter?"\u203A":""}</span>
          </button>
        </div>

        <div class="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 mt-5">
          <button type="button" data-lobby-view="history" class="w-full sm:w-auto px-5 py-2.5 min-h-[42px] rounded-xl border text-xs sm:text-sm font-bold inline-flex items-center justify-center cursor-pointer transition-colors ${o==="history"?"bg-slate-200/80 border-slate-300 text-ink-navy":"bg-white border-slate-200 text-ink-navy hover:border-slate-400"}">
            Xem l\u1ECBch s\u1EED l\xE0m b\xE0i
          </button>
          ${s?`<button type="button" data-lobby-view="leaderboard" class="w-full sm:w-auto px-5 py-2.5 min-h-[42px] rounded-xl border text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer transition-colors ${o==="leaderboard"?"accent-pill border-slate-300 text-brand-red":"bg-white border-slate-200 text-ink-navy hover:border-slate-400"}">
                  <span class="text-amber-500">${$.trophy}</span>
                  <span>B\u1EA3ng x\u1EBFp h\u1EA1ng</span>
                </button>`:""}
        </div>

        ${o==="history"?`
              <div class="surface-panel max-w-3xl mx-auto p-5 sm:p-6 mt-5">
                <div class="flex items-center justify-between gap-2 mb-3">
                  <h2 class="text-base font-extrabold text-ink-navy font-display">L\u1ECBch s\u1EED l\xE0m b\xE0i c\u1EE7a em</h2>
                  <span class="text-xs font-bold text-ink-muted tabular-nums">${i.length} l\u1EA7n l\xE0m</span>
                </div>
                ${i.length===0?'<div class="p-4 rounded-xl bg-slate-50 text-sm text-ink-muted">Em ch\u01B0a l\xE0m \u0111\u1EC1 thi n\xE0y l\u1EA7n n\xE0o.</div>':`
                      <div class="space-y-2.5">
                        ${i.map((h,f)=>{const x=!!(h.scoreHidden||h.score===null||h.score===void 0);return`
                              <div class="p-3.5 rounded-xl border border-slate-200 bg-white flex flex-wrap items-center justify-between gap-3">
                                <div>
                                  <div class="text-xs font-extrabold text-ink-navy">L\u1EA7n #${i.length-f}</div>
                                  <div class="text-xs text-ink-muted mt-0.5 tabular-nums">${x?`\u0110\xE3 n\u1ED9p ${h.total} c\xE2u`:`\u0110\xFAng ${h.correctCount}/${h.total} c\xE2u`} \xB7 ${l(h.submittedAt)}</div>
                                </div>
                                ${x?'<span class="px-3 py-1 rounded-full text-xs font-extrabold bg-amber-50 text-amber-800">Ch\u1EDD c\xF4ng b\u1ED1</span>':`<span class="px-3 py-1 rounded-full text-xs font-extrabold tabular-nums ${h.score>=8?"bg-emerald-50 text-emerald-700":h.score>=6.5?"bg-amber-50 text-amber-800":"bg-rose-50 text-rose-700"}">${Number(h.score).toFixed(1).replace(".",",")}/10</span>`}
                              </div>
                            `}).join("")}
                      </div>
                    `}
              </div>
            `:o==="leaderboard"&&s?qs(t):""}
      </div>
    `}function si(t,n){return`
      <g>
        <circle cx="${t}" cy="${n}" r="86" fill="#fef08a" opacity="0.46" />
        <circle cx="${t}" cy="${n}" r="62" fill="#fde047" opacity="0.58" />
        <circle cx="${t}" cy="${n}" r="40" fill="#facc15" opacity="0.94" />
        <circle cx="${t}" cy="${n}" r="29" fill="#fde047" opacity="0.42" />
      </g>
    `}function Xe(t,n,a=1,i=.9){return`
      <g transform="translate(${t}, ${n}) scale(${a})" opacity="${i}">
        <rect x="-48" y="0" width="96" height="20" rx="10" fill="#ffffff" />
        <circle cx="-24" cy="2" r="16" fill="#ffffff" />
        <circle cx="0" cy="-6" r="22" fill="#ffffff" />
        <circle cx="25" cy="3" r="15" fill="#ffffff" />
      </g>
    `}function Je(t,n,a=1,i="#4e9a5e"){const s=11*a,r=6*a,o=2*a,d=(2.3*a).toFixed(1);return`<path d="M${(t-s).toFixed(1)} ${(n+o).toFixed(1)} Q${(t-s*.5).toFixed(1)} ${(n-r).toFixed(1)} ${t.toFixed(1)} ${n.toFixed(1)} Q${(t+s*.5).toFixed(1)} ${(n-r).toFixed(1)} ${(t+s).toFixed(1)} ${(n+o).toFixed(1)}" stroke="${i}" stroke-width="${d}" stroke-linecap="round" stroke-linejoin="round" fill="none" />`}function ri({x:t,y:n,scale:a=1,body:i,stripe:s,board:r}){const o=[18,66,114,162],d=[18,51,84,117],u=[52,166];return`
      <g transform="translate(${t}, ${n}) scale(${a})">
        <rect x="46" y="0" width="114" height="18" rx="6" fill="${r}" />
        <text x="103" y="12.5" text-anchor="middle" font-family="Outfit, 'Be Vietnam Pro', sans-serif" font-size="11" font-weight="900" letter-spacing="1.2" fill="#ffffff">ENGLISH</text>
        <rect x="6" y="14" width="208" height="88" rx="14" fill="${i}" />
        <rect x="16" y="16" width="188" height="4" rx="2" fill="#ffffff" opacity="0.16" />
        <rect x="6" y="88" width="208" height="14" rx="7" fill="${r}" opacity="0.48" />
        <rect x="6" y="57" width="208" height="7" fill="${s}" />
        ${o.map(m=>`<rect x="${m}" y="25" width="38" height="25" rx="6" fill="#ffffff" opacity="0.96" />`).join("")}
        ${d.map(m=>`<rect x="${m}" y="68" width="27" height="20" rx="5" fill="#ffffff" opacity="0.94" />`).join("")}
        <rect x="152" y="67" width="28" height="33" rx="5" fill="${r}" opacity="0.32" />
        <rect x="155" y="69" width="22" height="27" rx="4" fill="#ffffff" opacity="0.94" />
        <line x1="166" y1="69" x2="166" y2="96" stroke="${i}" stroke-width="1.6" />
        <rect x="184" y="68" width="18" height="20" rx="4" fill="#ffffff" opacity="0.94" />
        <circle cx="207" cy="89" r="3.6" fill="${s}" />
        <rect x="196" y="96" width="22" height="5" rx="2.5" fill="${r}" />
        ${u.map(m=>`
          <circle cx="${m}" cy="100" r="17.5" fill="${r}" />
          <circle cx="${m}" cy="100" r="14.5" fill="#1e293b" />
          <circle cx="${m}" cy="100" r="10.2" fill="#334155" />
          <circle cx="${m}" cy="100" r="6.2" fill="#e2e8f0" />
          <circle cx="${m}" cy="100" r="2.4" fill="#475569" />
        `).join("")}
      </g>
    `}function Tc(t){const n=t==="crimson"||t==="cobalt"?t:"emerald";if(n==="crimson"){const d=Array.from({length:16},(h,f)=>{const x=f*Math.PI/8,b=Math.cos(x),k=Math.sin(x),S=(675+11*b).toFixed(1),g=(235+11*k).toFixed(1),A=(675+105*b).toFixed(1),N=(235+105*k).toFixed(1),L=(675+(105-1.5)*b).toFixed(1),B=(235+(105-1.5)*k).toFixed(1);return`
          <line x1="${S}" y1="${g}" x2="${A}" y2="${N}" stroke="#e58899" stroke-width="1.6" />
          <rect x="${(Number(L)-7).toFixed(1)}" y="${(Number(B)-4.8).toFixed(1)}" width="14" height="9.6" rx="4.8" fill="#ffffff" stroke="#d96b7e" stroke-width="1.8" />
        `}).join(""),u=[263,278,293,308],m=[487,497];return`
        <svg viewBox="0 0 800 380" preserveAspectRatio="xMidYMax meet" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <g data-scene-landmarks="crimson">
            ${si(515,120)}
            ${Xe(214,86,.92,.88)}
            ${Xe(594,74,.85,.86)}
            ${Xe(388,118,.68,.78)}
            ${Je(338,76,.92,"#d96b7e")}
            ${Je(368,94,.76,"#d96b7e")}
            ${Je(438,70,.82,"#d96b7e")}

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
              ${d}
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
              ${u.map(h=>`<line x1="477" y1="${h}" x2="507" y2="${h}" stroke="#cc1f2f" stroke-width="2.2" />`).join("")}
              <rect x="468" y="334" width="48" height="8" rx="2" fill="#7a111b" />
            </g>

            <!-- Red Double-Decker Bus -->
            ${ri({x:218,y:228,scale:1,body:"#cc1f2f",stripe:"#f5c842",board:"#7a111b"})}
          </g>
        </svg>
      `}if(n==="cobalt"){const s=d=>{const u=d-32,m=64;return`
          <g>
            <line x1="${d}" y1="54" x2="${d}" y2="70" stroke="#5689c0" stroke-width="2.8" stroke-linecap="round" />
            <polygon points="${d},66 ${d-24},114 ${d+24},114" fill="#5689c0" />
            <rect x="${u-2}" y="92" width="10" height="22" fill="#76a5d8" />
            <polygon points="${u+3},78 ${u-3},92 ${u+9},92" fill="#5689c0" />
            <rect x="${u+m-8}" y="92" width="10" height="22" fill="#76a5d8" />
            <polygon points="${u+m-3},78 ${u+m-9},92 ${u+m+3},92" fill="#5689c0" />
            <rect x="${u}" y="114" width="${m}" height="170" fill="#89b3df" />
            <rect x="${u-3}" y="113" width="${m+6}" height="5" rx="2" fill="#5689c0" />
            <rect x="${u-3}" y="162" width="${m+6}" height="5" rx="2" fill="#5689c0" />
            <rect x="${u-3}" y="208" width="${m+6}" height="5" rx="2" fill="#5689c0" />
            <!-- Arched Windows -->
            <path d="M${d-18} 150v-14a7 7 0 0 1 14 0v14Z" fill="#5689c0" />
            <path d="M${d+4} 150v-14a7 7 0 0 1 14 0v14Z" fill="#5689c0" />
            <path d="M${d-18} 196v-16a7 7 0 0 1 14 0v16Z" fill="#5689c0" />
            <path d="M${d+4} 196v-16a7 7 0 0 1 14 0v16Z" fill="#5689c0" />
            <path d="M${d-15} 195v-14a4 4 0 0 1 8 0v14Z" fill="#e8f3fe" opacity="0.72" />
            <path d="M${d+7} 195v-14a4 4 0 0 1 8 0v14Z" fill="#e8f3fe" opacity="0.72" />
            <path d="M${d-16} 268v-28a16 16 0 0 1 32 0v28Z" fill="#467bb4" />
            <!-- Tower Pier -->
            <rect x="${u-8}" y="284" width="${m+16}" height="40" rx="4" fill="#467bb4" />
            <rect x="${u-11}" y="282" width="${m+22}" height="6" rx="3" fill="#5689c0" />
          </g>
        `},r=[[150,166],[124,196],[98,222],[72,240],[46,252]],o=[[650,166],[676,196],[702,222],[728,240],[754,252]];return`
        <svg viewBox="0 0 800 380" preserveAspectRatio="xMidYMax meet" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <g data-scene-landmarks="cobalt">
            ${si(400,120)}
            ${Xe(104,82,.88,.88)}
            ${Xe(694,86,.88,.88)}
            ${Xe(292,114,.65,.78)}
            ${Je(322,72,.86,"#538cc6")}
            ${Je(352,88,.72,"#538cc6")}
            ${Je(466,76,.84,"#538cc6")}

            <!-- Pale Blue London City Skyline -->
            <path d="M-320 306V254h92v-20h48v20h54v-32h40v18h52v-24h48v24h58v-38l12-34 12 34v38h52v-22h44v-36c0-16 28-16 28 0v36h46v-26h54v-44l10-38 10 38v44h52v-22h48v22h60v-28h56v28h104v20h128v52H-320Z" fill="#c8e0f8" opacity="0.82" />

            <!-- Tower Bridge Upper Walkway -->
            <rect x="236" y="144" width="328" height="18" fill="#76a5d8" />
            <rect x="236" y="142" width="328" height="4" fill="#5689c0" />
            <rect x="236" y="160" width="328" height="4" fill="#5689c0" />
            ${Array.from({length:12},(d,u)=>`<rect x="${254+u*25}" y="148" width="12" height="9" rx="2" fill="#e8f3fe" opacity="0.85" />`).join("")}

            <!-- Suspension Cables & Vertical Hangers -->
            <path d="M174 134 Q112 222 24 260" stroke="#467bb4" stroke-width="4" fill="none" />
            <path d="M174 142 Q112 226 24 264" stroke="#76a5d8" stroke-width="1.8" fill="none" />
            <path d="M626 134 Q688 222 776 260" stroke="#467bb4" stroke-width="4" fill="none" />
            <path d="M626 142 Q688 226 776 264" stroke="#76a5d8" stroke-width="1.8" fill="none" />
            ${r.map(([d,u])=>`<line x1="${d}" y1="${u}" x2="${d}" y2="266" stroke="#5689c0" stroke-width="2" />`).join("")}
            ${o.map(([d,u])=>`<line x1="${d}" y1="${u}" x2="${d}" y2="266" stroke="#5689c0" stroke-width="2" />`).join("")}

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
            ${ri({x:312,y:178,scale:.8,body:"#1967b8",stripe:"#f3c644",board:"#104178"})}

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
      `}const a=[{cx:44,cy:348,petal:"#fde047",center:"#f97316"},{cx:88,cy:362,petal:"#ffffff",center:"#facc15"},{cx:204,cy:358,petal:"#fde047",center:"#f97316"},{cx:306,cy:368,petal:"#ffffff",center:"#facc15"},{cx:528,cy:362,petal:"#fde047",center:"#f97316"},{cx:616,cy:348,petal:"#ffffff",center:"#facc15"},{cx:688,cy:364,petal:"#fde047",center:"#f97316"},{cx:756,cy:352,petal:"#ffffff",center:"#facc15"}],i=({cx:s,cy:r,petal:o,center:d})=>`
      <g>
        <circle cx="${s}" cy="${r-3.2}" r="2.3" fill="${o}" />
        <circle cx="${s+3}" cy="${r-.8}" r="2.3" fill="${o}" />
        <circle cx="${s+1.9}" cy="${r+2.8}" r="2.3" fill="${o}" />
        <circle cx="${s-1.9}" cy="${r+2.8}" r="2.3" fill="${o}" />
        <circle cx="${s-3}" cy="${r-.8}" r="2.3" fill="${o}" />
        <circle cx="${s}" cy="${r}" r="1.8" fill="${d}" />
      </g>
    `;return`
      <svg viewBox="0 0 800 380" preserveAspectRatio="xMidYMax meet" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <clipPath id="shome-emerald-balloon-clip">
            <path d="M650 50 C678 50 694 72 690 98 C686 118 669 132 662 138 H638 C631 132 614 118 610 98 C606 72 622 50 650 50 Z" />
          </clipPath>
        </defs>
        <g data-scene-landmarks="emerald">
          ${si(330,120)}
          ${Xe(108,92,.92,.9)}
          ${Xe(492,78,.85,.88)}
          ${Xe(738,134,.68,.8)}
          ${Je(402,74,.95,"#4e9a5e")}
          ${Je(436,92,.78,"#4e9a5e")}
          ${Je(376,102,.7,"#4e9a5e")}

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
          ${ri({x:274,y:212,scale:1,body:"#1e8242",stripe:"#f3c644",board:"#165e30"})}

          <!-- Scattered Yellow & White Wildflowers -->
          ${a.map(i).join("")}
        </g>
      </svg>
    `}function Ac(t){if(e.studentTab==="home"){const a=be(e.theme)?e.theme:sn(),i=t&&t.student||e.currentUser||{name:"Em"},s=String(i.name||"Em").trim()||"Em",r=new Date().getHours(),o=r<12?"Ch\xE0o bu\u1ED5i s\xE1ng":r<18?"Ch\xE0o bu\u1ED5i chi\u1EC1u":"Ch\xE0o bu\u1ED5i t\u1ED1i",d=Array.isArray(e.data?.exams)?e.data.exams:[],u=t?.submissions||[],m=new Set(u.map(w=>String(w?.examId||"").trim()).filter(Boolean)),h=d.filter(w=>{if(!w)return!1;const D=String(w.id||"").trim();if(m.has(D))return!1;const M=lt(w,u);return!M.isDraft&&!M.notOpenedYet&&!M.isClosed&&!M.outOfAttempts}).sort((w,D)=>{const M=Ke(w?.closeAt,"end")??Number.MAX_SAFE_INTEGER,H=Ke(D?.closeAt,"end")??Number.MAX_SAFE_INTEGER;return M-H}),f=d.filter(w=>{if(!w)return!1;const D=lt(w,u);return!D.isDraft&&D.notOpenedYet&&!D.isClosed}).sort((w,D)=>{const M=Ke(w?.openAt,"start")??Number.MAX_SAFE_INTEGER,H=Ke(D?.openAt,"start")??Number.MAX_SAFE_INTEGER;return M-H}),x=h.length>0;let b="Kh\xF4ng c\xF2n \u0111\u1EC1 n\xE0o c\u1EA7n l\xE0m",k=d.length>0?"\u0110\xE3 ho\xE0n th\xE0nh t\u1EA5t c\u1EA3 \u0111\u1EC1 hi\u1EC7n c\xF3":"Ch\u01B0a c\xF3 \u0111\u1EC1 thi m\u1EDBi";if(x){b=`${h.length} \u0111\u1EC1 c\u1EA7n l\xE0m`;const w=h[0];k=w?.closeAt?`${w.title} \xB7 H\u1EA1n ${Be(w.closeAt)}`:w?.title||"Nh\u1EA5n \u0111\u1EC3 v\xE0o l\xE0m b\xE0i"}else if(f.length>0){const w=f[0],D=Be(w?.openAt);k=D?`S\u1EAFp m\u1EDF: ${w.title}, m\u1EDF t\u1EEB ${D}`:`S\u1EAFp m\u1EDF: ${w.title}`}const S=Array.isArray(e.data?.courses)?e.data.courses:[];let g=0,A=0;S.forEach(w=>{const D=Vt(w,null,t?.student?.code);g+=Number(D?.totalItems||0),A+=Number(D?.doneItems||0)});const N=g>0?Math.round(A/g*100):0,L=Array.isArray(e.data?.materials)?e.data.materials:[],B=L[0],v=B?.title||"Ch\u01B0a c\xF3 t\xE0i li\u1EC7u m\u1EDBi",E=B?$t(B.category):"";return`
        <section class="shome-stage" data-shome-theme="${l(a)}" aria-label="Trang ch\u1EE7 ch\xE0o m\u1EEBng">
          <div class="shome-copy-wrap">
            <h1 class="shome-greeting-title">${o}, ${l(s)}!</h1>
            <p class="shome-greeting-desc mob-hide">
              Ch\xE0o m\u1EEBng em \u0111\u1EBFn v\u1EDBi l\u1EDBp h\u1ECDc c\u1EE7a c\xF4 Mai. T\xE0i li\u1EC7u, Ph\xF2ng luy\u1EC7n \u0111\u1EC1 v\xE0 kh\xF3a h\u1ECDc \u0111\u1EC1u \u1EDF \u0111\xE2y, em ch\u1ECDn m\u1EE5c b\xEAn d\u01B0\u1EDBi \u0111\u1EC3 b\u1EAFt \u0111\u1EA7u nh\xE9.
            </p>
          </div>

          <div class="shome-summary-grid" aria-label="T\xF3m t\u1EAFt h\u1ECDc t\u1EADp h\xF4m nay">
            <button type="button" data-shome-goto="exams" class="shome-summary-card${x?" is-priority":""} cursor-pointer">
              <span class="shome-summary-kicker">Ph\xF2ng luy\u1EC7n \u0111\u1EC1</span>
              <strong class="shome-summary-metric">${l(b)}</strong>
              <span class="shome-summary-meta">${l(k)}</span>
            </button>

            <button type="button" data-shome-goto="results" class="shome-summary-card cursor-pointer">
              <span class="shome-summary-kicker">K\u1EBFt qu\u1EA3 h\u1ECDc t\u1EADp</span>
              <strong class="shome-summary-metric">${t?.examCount||0} b\xE0i \u0111\xE3 n\u1ED9p \xB7 \u0110TB ${l(t?.avgDisplay||"0,0")}</strong>
              <span class="shome-summary-meta">${S.length>0?`Ho\xE0n th\xE0nh ${N}% l\u1ED9 tr\xECnh (${A}/${g} m\u1EE5c)`:"Ch\u01B0a c\xF3 kh\xF3a h\u1ECDc \u0111\u01B0\u1EE3c giao"}</span>
            </button>

            <button type="button" data-shome-goto="materials" class="shome-summary-card cursor-pointer">
              <span class="shome-summary-kicker">Kho t\xE0i li\u1EC7u</span>
              <strong class="shome-summary-metric">${L.length} t\xE0i li\u1EC7u l\u1EDBp h\u1ECDc</strong>
              <span class="shome-summary-meta">${E?`${l(E)}: `:""}${l(v)}</span>
            </button>
          </div>

          <div class="shome-scene-wrap" aria-hidden="true">${Tc(a)}</div>
        </section>
      `}if(e.studentTab==="materials"){const a=["T\u1EA5t c\u1EA3",...Zi];return`
        <div>
          <div class="flex flex-wrap items-center justify-between gap-3 mb-3 sm:mb-5">
            <div class="min-w-0 mob-hide">
              <h1 class="text-2xl sm:text-3xl font-extrabold text-ink-navy font-display">Kho T\xE0i li\u1EC7u Ti\u1EBFng Anh</h1>
              <p class="text-sm text-ink-muted mt-0.5">T\xE0i li\u1EC7u \xF4n t\u1EADp, ng\u1EEF ph\xE1p, t\u1EEB v\u1EF1ng v\xE0 file nghe do c\xF4 Mai bi\xEAn so\u1EA1n.</p>
            </div>
            <input
              id="material-search-input"
              type="search"
              value="${l(e.materialSearch)}"
              placeholder="T\xECm t\xEAn t\xE0i li\u1EC7u..."
              class="px-4 py-2.5 min-h-[40px] rounded-full border border-slate-200 bg-white text-sm focus:outline-none focus:border-sky-500 w-full sm:w-72 max-w-full"
            />
          </div>

          <div class="flex flex-wrap gap-2 mb-4 md:mb-6 mob-chip-rail">
            ${a.map(i=>`
              <button type="button" data-mat-cat="${l(i)}" class="chip-tab px-4 py-2 min-h-[38px] rounded-full text-xs font-bold inline-flex items-center justify-center cursor-pointer ${e.materialFilter===i?"active":""}">
                ${l(i)}
              </button>
            `).join("")}
          </div>

          <div id="materials-list-container" class="grid grid-cols-1 md:grid-cols-2 gap-4">
            ${Fs()}
          </div>
        </div>
      `}if(e.studentTab==="exams"){const a=e.data.exams||[];if(e.examLobbyId){const g=a.find(A=>A.id===e.examLobbyId);if(g)return Ic(g,t);e.examLobbyId=null}const i=Ts(),s=(Array.isArray(e.data?.examReminders)?e.data.examReminders:[]).filter(g=>g&&g.id&&!i.has(String(g.id))),r=s.length>0?`<div class="space-y-2.5 mb-5" id="student-exam-reminders">
              ${s.slice(0,5).map(g=>`
                  <div class="exam-notice-banner is-warn" data-exam-reminder-card="${l(g.id)}">
                    <div class="min-w-0 flex-1 space-y-0.5">
                      <div class="text-xs font-extrabold flex flex-wrap items-center gap-1.5">
                        <span>\u{1F514} Nh\u1EAFc nh\u1EDF t\u1EEB C\xF4 Mai</span>
                        ${g.examTitle?`<span>\xB7 ${l(g.examTitle)}</span>`:""}
                        ${g.sentAt?`<span class="opacity-75 font-semibold">(${l(g.sentAt)})</span>`:""}
                      </div>
                      <div class="text-xs sm:text-sm font-semibold">${l(g.message||"")}</div>
                    </div>
                    <div class="flex items-center gap-2 shrink-0">
                      ${g.examId&&a.some(A=>A.id===g.examId)?`<button type="button" data-open-reminder-exam="${l(g.examId)}" data-reminder-id="${l(g.id)}" class="btn-cobalt px-3 py-1.5 min-h-[36px] rounded-xl text-xs font-bold cursor-pointer">
                               Xem \u0111\u1EC1
                             </button>`:""}
                      <button type="button" data-dismiss-exam-reminder="${l(g.id)}" class="btn-quiet px-3 py-1.5 min-h-[36px] rounded-xl text-xs font-bold cursor-pointer">
                        \u0110\xE3 xem
                      </button>
                    </div>
                  </div>
                `).join("")}
            </div>`:"",o=lc(a,t.submissions),d=new Set((t.submissions||[]).map(g=>String(g?.examId||"").trim()).filter(Boolean));let u=0,m=0,h=0,f=0;o.forEach(g=>{const A=lt(g,t.submissions),N=d.has(String(g?.id||"").trim());!A.notOpenedYet&&!A.isClosed&&!N&&(u+=1),N&&(m+=1),g?.mode==="pdf_sheet"&&(h+=1),(g?.audioUrl||g?.ttsAudioScript)&&(f+=1)});const x=[{key:"all",label:`T\u1EA5t c\u1EA3 (${o.length})`},{key:"todo",label:`C\u1EA7n l\xE0m (${u})`},{key:"done",label:`\u0110\xE3 l\xE0m (${m})`}];h>0&&x.push({key:"pdf_sheet",label:`\u0110\u1EC1 PDF + Phi\u1EBFu t\xF4 (${h})`}),f>0&&x.push({key:"listening",label:`Listening (${f})`});const b=x.some(g=>g.key===e.examFilter)?e.examFilter:"all",k=o.filter(g=>{if(b==="todo"){const A=lt(g,t.submissions),N=d.has(String(g?.id||"").trim());return!A.notOpenedYet&&!A.isClosed&&!N}return b==="done"?d.has(String(g?.id||"").trim()):b==="pdf_sheet"?g.mode==="pdf_sheet":b==="listening"?!!(g.audioUrl||g.ttsAudioScript):!0}),S=["bg-sky-600","bg-orange-500","bg-violet-600","bg-emerald-600"];return`
        <div>
          <div class="mb-5 mob-hide">
            <h1 class="text-2xl sm:text-3xl font-extrabold text-ink-navy font-display">Ph\xF2ng luy\u1EC7n \u0111\u1EC1</h1>
            <p class="text-sm text-ink-muted mt-0.5">Ch\u1ECDn \u0111\u1EC1 thi b\xEAn d\u01B0\u1EDBi \u0111\u1EC3 xem th\xF4ng tin chi ti\u1EBFt, b\u1EA3ng x\u1EBFp h\u1EA1ng v\xE0 b\u1EAFt \u0111\u1EA7u l\xE0m b\xE0i.</p>
          </div>

          ${r}

          <div class="flex flex-wrap gap-2 mb-4 md:mb-6 mob-chip-rail">
            ${x.map(g=>`
              <button type="button" data-exam-filter="${g.key}" class="chip-tab px-4 py-2 min-h-[38px] rounded-full text-xs font-bold inline-flex items-center justify-center cursor-pointer ${b===g.key?"active":""}">
                ${l(g.label)}
              </button>
            `).join("")}
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-2 gap-3.5 sm:gap-5">
            ${k.length===0?`<div class="surface-panel p-8 text-center text-sm text-ink-muted lg:col-span-2">${o.length===0?"C\xF4 Mai ch\u01B0a giao \u0111\u1EC1 thi n\xE0o.":"Ch\u01B0a c\xF3 \u0111\u1EC1 thi n\xE0o trong m\u1EE5c n\xE0y."}</div>`:k.map((g,A)=>{const N=t.submissions.filter(z=>z.examId===g.id).slice(-1)[0],L=!!N,B=Number((e.data?.examAttemptCounts||{})[g.id]||0),v=lt(g,t.submissions),E=S[A%S.length],w=!!(g.audioUrl||g.ttsAudioScript),D=w?"exam-pill-listening":g.mode==="pdf_sheet"?"exam-pill-pdf":"exam-pill-online",M=w?"LISTENING":g.mode==="pdf_sheet"?"PDF PHI\u1EBEU T\xD4":"ONLINE";let H="";v.notOpenedYet?H='<span class="px-2.5 py-0.5 rounded-full text-xs font-bold shrink-0 whitespace-nowrap bg-amber-50 text-amber-800">Ch\u01B0a m\u1EDF</span>':L?H='<span class="px-2.5 py-0.5 rounded-full text-xs font-bold shrink-0 whitespace-nowrap bg-emerald-50 text-emerald-700">\u0110\xE3 l\xE0m</span>':v.isClosed?H='<span class="px-2.5 py-0.5 rounded-full text-xs font-bold shrink-0 whitespace-nowrap bg-rose-50 text-rose-700">\u0110\xE3 \u0111\xF3ng</span>':H='<span class="px-2.5 py-0.5 rounded-full text-xs font-bold shrink-0 whitespace-nowrap bg-sky-50 text-sky-700">C\u1EA7n l\xE0m</span>';const W=v.notOpenedYet&&g.openAt?`M\u1EDF t\u1EEB ${Be(g.openAt)}`:g.closeAt?`H\u1EA1n n\u1ED9p ${Be(g.closeAt)}`:g.openAt?`M\u1EDF t\u1EEB ${Be(g.openAt)}`:"",V=!!(N&&(N.scoreHidden||N.score===null||N.score===void 0)),R=N?V?'<span class="text-xs font-bold text-amber-700">\u0110\xE3 n\u1ED9p \xB7 Ch\u1EDD c\xF4ng b\u1ED1 \u0111i\u1EC3m</span>':`<span class="score-badge ${Wn(N.score)} tabular-nums">\u0110i\u1EC3m g\u1EA7n nh\u1EA5t: ${l(nn(N.score))}</span>`:'<span class="text-xs text-ink-muted font-medium">Ch\u01B0a l\xE0m \u0111\u1EC1 n\xE0y</span>',F=v.canEnter?N?"Xem & L\xE0m l\u1EA1i":"V\xE0o ph\xF2ng thi":N?"Xem k\u1EBFt qu\u1EA3":"Xem th\xF4ng tin";return`
                        <div class="course-row-card${v.isClosed?" is-exam-closed":""} overflow-hidden flex flex-col justify-between min-w-0">
                          <div class="min-w-0">
                            <div class="h-2 ${E}"></div>
                            <div class="p-4 sm:p-5 min-w-0">
                              <div class="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                                <div class="flex flex-wrap items-center gap-1.5">
                                  <span class="${D} px-2.5 py-0.5 text-xs font-extrabold tracking-wide">${M}</span>
                                </div>
                                ${H}
                              </div>
                              <h2 class="text-base sm:text-lg font-extrabold text-ink-navy font-display break-words">${l(g.title)}</h2>
                              <p class="text-xs sm:text-sm text-ink-muted mt-1 leading-relaxed break-words">${l(g.description||"")}</p>
                              ${W?`<div class="exam-card-when">${$.calendar}<span>${l(W)}</span></div>`:""}
                              <div class="mt-3.5 flex flex-wrap items-center gap-2 text-xs text-ink-muted font-semibold tabular-nums">
                                <span class="meta-pill inline-flex items-center gap-1">${$.clock} ${Number(g.durationMinutes)>0?`${g.durationMinutes} ph\xFAt`:"Kh\xF4ng gi\u1EDBi h\u1EA1n"}</span>
                                <span class="meta-pill">${(g.questions||[]).length} c\xE2u h\u1ECFi</span>
                                <span class="meta-pill">${l(Ms(g))}</span>
                                <span class="meta-pill">${B} l\u01B0\u1EE3t l\xE0m</span>
                                ${v.hasPassword?'<span class="meta-pill">\u{1F512} C\xF3 m\u1EADt kh\u1EA9u</span>':""}
                                ${v.maxAttempts>0?`<span class="meta-pill">T\u1ED1i \u0111a ${v.maxAttempts} l\u01B0\u1EE3t</span>`:""}
                              </div>
                            </div>
                          </div>

                          <div class="px-4 sm:px-5 py-3.5 bg-slate-50/70 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                            ${R}
                            <button type="button" data-open-exam="${l(g.id)}" class="btn-cobalt px-4 py-2 min-h-[38px] rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1 shrink-0 cursor-pointer">
                              <span>${F}</span>
                              <span aria-hidden="true">\u203A</span>
                            </button>
                          </div>
                        </div>
                      `}).join("")}
          </div>
        </div>
      `}if(e.studentTab==="courses"){const a=e.data.courses||[];if(e.courseJourneyCourseId){const i=a.find(s=>s.id===e.courseJourneyCourseId);if(i)return us(i);e.courseJourneyCourseId=null}return`
        <div>
          <div class="mb-6 mob-hide">
            <h1 class="text-2xl sm:text-3xl font-extrabold text-ink-navy font-display">Danh s\xE1ch Kh\xF3a h\u1ECDc L\u1EDBp C\xF4 Mai</h1>
            <p class="text-sm text-ink-muted mt-0.5">L\u1ED9 tr\xECnh \xF4n t\u1EADp b\xE1m s\xE1t ch\u01B0\u01A1ng tr\xECnh v\xE0 \u0111\u1EC1 thi THPT Qu\u1ED1c gia.</p>
          </div>
          ${Cc(a)}
        </div>
      `}const n=[...t.submissions].reverse();return`
      <div class="space-y-4 sm:space-y-6">
        <div class="flex flex-wrap items-center justify-between gap-3 mob-hide">
          <div class="min-w-0">
            <h1 class="text-2xl sm:text-3xl font-extrabold text-ink-navy font-display">K\u1EBFt qu\u1EA3 h\u1ECDc t\u1EADp</h1>
            <p class="text-sm text-ink-muted mt-0.5">Theo d\xF5i \u0111i\u1EC3m s\u1ED1 c\xE1c b\xE0i \u0111\xE3 l\xE0m c\u1EE7a ${l(t.student.name)}.</p>
          </div>
          <span class="meta-pill px-3.5 py-1.5 rounded-full text-xs font-bold shrink-0">
            ${t.student.className?`L\u1EDBp ${l(t.student.className)}`:"Ch\u01B0a ph\xE2n l\u1EDBp"}
          </span>
        </div>

        <!-- 3 Clean White Stat Cards -->
        <div class="mob-kpi-strip mob-kpi-3 grid grid-cols-3 gap-2 sm:gap-4">
          <div class="surface-panel p-2.5 sm:p-5 min-w-0">
            <span class="block text-xs font-bold text-ink-muted leading-snug"><span class="mob-hide">\u0110i\u1EC3m trung b\xECnh</span><span class="mob-only">\u0110i\u1EC3m TB</span></span>
            <div class="mt-1.5 sm:mt-2 text-lg sm:text-3xl font-black text-brand-red font-display tabular-nums">${l(t.avgDisplay)} <span class="mob-hide">/ 10</span></div>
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
          ${Ec(t.submissions)}
        </div>

        <!-- Scoreboard Table -->
        <div class="min-w-0">
          <div class="mob-grade-list sm:hidden">
            ${n.length===0?'<div class="surface-panel p-5 text-center text-ink-muted text-sm">Em ch\u01B0a c\xF3 b\xE0i n\u1ED9p n\xE0o. H\xE3y v\xE0o Ph\xF2ng luy\u1EC7n \u0111\u1EC1 \u0111\u1EC3 l\xE0m b\xE0i \u0111\u1EA7u ti\xEAn nh\xE9!</div>':n.map(a=>{const i=!!(a.scoreHidden||a.score===null||a.score===void 0),s=i?'<span class="px-2 py-0.5 rounded-full text-xs font-extrabold bg-amber-50 text-amber-800 shrink-0">Ch\u1EDD c\xF4ng b\u1ED1</span>':`<span class="px-2 py-0.5 rounded-full text-xs font-extrabold tabular-nums shrink-0 ${a.score>=8?"bg-emerald-50 text-emerald-700":a.score>=6.5?"bg-amber-50 text-amber-800":"bg-rose-50 text-rose-700"}">${Number(a.score).toFixed(1).replace(".",",")}\u0111</span>`;return`
                        <article class="mob-grade-card">
                          <div class="mob-grade-row1">
                            <span class="mob-grade-title font-bold text-sm text-ink-navy truncate" style="flex:1; min-width:0;">${l(a.examTitle)}</span>
                            ${s}
                          </div>
                          <div class="mob-grade-row2">
                            <span class="text-xs font-semibold text-ink-muted tabular-nums">${i?`\u2014/${a.total} c\xE2u`:`${a.correctCount}/${a.total} c\xE2u \u0111\xFAng`}</span>
                            <span class="text-xs text-ink-muted tabular-nums shrink-0">${l(a.submittedAt)}</span>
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
                            <td class="py-3 px-4 font-bold text-ink-navy">${l(a.examTitle)}</td>
                            <td class="py-3 px-4 text-ink-muted tabular-nums">${i?`\u2014/${a.total}`:`${a.correctCount}/${a.total}`}</td>
                            <td class="py-3 px-4">
                              ${i?'<span class="px-2.5 py-1 rounded-full text-xs font-extrabold bg-amber-50 text-amber-800">Ch\u1EDD c\xF4ng b\u1ED1</span>':`<span class="px-2.5 py-1 rounded-full text-xs font-extrabold tabular-nums ${a.score>=8?"bg-emerald-50 text-emerald-700":a.score>=6.5?"bg-amber-50 text-amber-800":"bg-rose-50 text-rose-700"}">${Number(a.score).toFixed(1).replace(".",",")}</span>`}
                            </td>
                            <td class="py-3 px-4 text-xs text-ink-muted tabular-nums">${l(a.submittedAt)}</td>
                          </tr>
                        `}).join("")}
            </tbody>
          </table>
          </div>
        </div>
      </div>
    `}function Mc(){const t=Me(),n=Cs(t.code),a=Ac(n),i=[{key:"home",label:"Trang ch\u1EE7",shortLabel:"Trang ch\u1EE7",icon:$.home},{key:"materials",label:"Kho t\xE0i li\u1EC7u",shortLabel:"T\xE0i li\u1EC7u",icon:$.doc},{key:"exams",label:"Ph\xF2ng luy\u1EC7n \u0111\u1EC1",shortLabel:"Luy\u1EC7n \u0111\u1EC1",icon:$.exam},{key:"courses",label:"Kh\xF3a h\u1ECDc",shortLabel:"Kh\xF3a h\u1ECDc",icon:$.gradCap},{key:"results",label:"K\u1EBFt qu\u1EA3 h\u1ECDc t\u1EADp",shortLabel:"K\u1EBFt qu\u1EA3",icon:$.chart}],s={home:"Trang ch\u1EE7 h\u1ECDc sinh",materials:"Kho t\xE0i li\u1EC7u l\u1EDBp",exams:e.examLobbyId?"Th\xF4ng tin \u0111\u1EC1 thi":"Ph\xF2ng luy\u1EC7n \u0111\u1EC1",courses:"L\u1ED9 tr\xECnh kh\xF3a h\u1ECDc",results:"K\u1EBFt qu\u1EA3 h\u1ECDc t\u1EADp"};return Hs({role:"student",navAttr:"data-nav-tab",navItems:i,activeKey:e.studentTab,topTitle:s[e.studentTab]||"C\u1ED5ng h\u1ECDc sinh",topBadge:t.className?`L\u1EDBp ${t.className}`:"Ch\u01B0a ph\xE2n l\u1EDBp",userLabel:t.code?`${t.name} \xB7 ${t.code}`:t.name||"H\u1ECDc sinh",contentHtml:a})}function Lc(t){const n=Array.isArray(t?.questions)?t.questions:[],a=n.length;if(!!!(t?.shuffleQuestions&&t?.mode!=="pdf_sheet")||a===0)return{questionOrder:Array.from({length:a},(m,h)=>h),optionOrders:{}};const s=new Set((Array.isArray(t.passages)?t.passages:[]).map(m=>String(m?.id||"").trim()).filter(Boolean)),r=[],o=new Map;n.forEach((m,h)=>{const f=String(m?.passageId||"").trim();if(f&&(s.size===0||s.has(f))){if(!o.has(f)){const x=[];o.set(f,x),r.push(x)}o.get(f).push(h)}else r.push([h])});for(let m=r.length-1;m>0;m-=1){const h=Math.floor(Math.random()*(m+1)),f=r[m];r[m]=r[h],r[h]=f}const d=r.flat(),u={};return n.forEach((m,h)=>{if(String(m?.type||"mcq").trim().toLowerCase()==="mcq"){const x=Array.isArray(m?.options)?m.options.slice(0,6):["A","B","C","D"];if(x.length>=2){const b=Array.from({length:x.length},(k,S)=>S);for(let k=b.length-1;k>0;k-=1){const S=Math.floor(Math.random()*(k+1)),g=b[k];b[k]=b[S],b[S]=g}u[h]=b}}}),{questionOrder:d,optionOrders:u}}function Bc(t){const n=document.getElementById("exam-proctor-pill");n&&(n.textContent=`\u{1F6E1} Gi\xE1m s\xE1t \xB7 C\u1EA3nh b\xE1o: ${t}`,n.classList.remove("is-warn","is-danger"),t>=3?n.classList.add("is-danger"):t>=1&&n.classList.add("is-warn"))}function Rs(t){if(St(),!t||t.proctorMode!=="fullscreen"||!e.activeExam||e.activeExam.result)return;let n=0;const a=()=>{if(e.screen!=="exam"||!e.activeExam||e.activeExam.result){St();return}const r=Date.now();if(r-n<600)return;n=r,e.activeExam.proctorWarnings=Number(e.activeExam.proctorWarnings||0)+1;const o=e.activeExam.proctorWarnings;Z(),Bc(o),U(`C\u1EA3nh b\xE1o gi\xE1m s\xE1t (${o}): Vui l\xF2ng kh\xF4ng chuy\u1EC3n tab ho\u1EB7c r\u1EDDi m\xE0n h\xECnh l\xE0m b\xE0i!`,"warning")},i=()=>{(document.hidden||document.visibilityState==="hidden")&&a()},s=()=>{document.activeElement?.tagName!=="IFRAME"&&a()};document.addEventListener("visibilitychange",i),C.addEventListener("blur",s),Vn=()=>{document.removeEventListener("visibilitychange",i),C.removeEventListener("blur",s)}}function Nc(){wt();const t=e.activeExam;if(!t||!t.result||t.labAutoLogoutCancelled)return;const n=(e.data?.exams||[]).find(i=>i.id===t.examId),a=e.currentUser?.role==="teacher"&&!e.previewingAsStudent;!n?.computerLabAutoLogout||a||(t.labAutoLogoutRemaining=5,Rn=setInterval(async()=>{const i=e.activeExam;if(!i||!i.result||i.labAutoLogoutCancelled||e.screen!=="exam"){wt();return}i.labAutoLogoutRemaining=Math.max(0,Number(i.labAutoLogoutRemaining||0)-1);const s=document.getElementById("lab-autologout-seconds");s&&(s.textContent=String(i.labAutoLogoutRemaining)),i.labAutoLogoutRemaining<=0&&(wt(),await Ss())},1e3))}function _c(t,n){const a=!!(t?.hasPassword||String(t?.password||"").trim()),i=!!t?.requireStudentVerify,s=Me(),r=`
      <form id="exam-entry-gate-form" class="space-y-4">
        ${i?`
              <div class="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
                <div class="font-extrabold text-ink-navy text-sm">X\xE1c nh\u1EADn th\xF4ng tin th\xED sinh</div>
                <div class="flex justify-between gap-2"><span class="text-ink-muted">H\u1ECD v\xE0 t\xEAn:</span><strong class="text-ink-navy">${l(s?.name||e.currentUser?.name||"")}</strong></div>
                <div class="flex justify-between gap-2"><span class="text-ink-muted">M\xE3 h\u1ECDc sinh:</span><strong class="text-ink-navy tabular-nums">${l(s?.code||e.currentUser?.code||"")}</strong></div>
                <div class="flex justify-between gap-2"><span class="text-ink-muted">L\u1EDBp:</span><strong class="text-ink-navy">${l(s?.className||"Ch\u01B0a ph\xE2n l\u1EDBp")}</strong></div>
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
    `;Ee("X\xE1c nh\u1EADn v\xE0o ph\xF2ng thi",r,"max-w-md");const o=document.getElementById("btn-exam-entry-cancel");o&&(o.onclick=ie);const d=document.getElementById("exam-entry-gate-form"),u=document.getElementById("exam-entry-password-input"),m=document.getElementById("exam-verify-checkbox"),h=document.getElementById("exam-entry-gate-error");u&&!Ei()&&setTimeout(()=>u.focus(),30),d&&(d.onsubmit=f=>{if(f.preventDefault(),i&&m&&!m.checked){h&&(h.textContent="Vui l\xF2ng \u0111\xE1nh d\u1EA5u x\xE1c nh\u1EADn th\xF4ng tin h\u1ECDc sinh.",h.classList.remove("hidden"));return}const x=a?String(u?.value||"").trim():"";if(a&&!x){h&&(h.textContent="Vui l\xF2ng nh\u1EADp m\u1EADt kh\u1EA9u \u0111\u1EC1 thi.",h.classList.remove("hidden")),u?.focus();return}ie(),n({examPassword:x,verifiedStudent:!0})})}function Dc(t,n){Ee("Nh\u1EADp l\u1EA1i m\u1EADt kh\u1EA9u \u0111\u1EC1 thi",`
        <form id="exam-password-retry-form" class="space-y-4">
          <p class="text-xs sm:text-sm text-rose-700 font-semibold">${l(t||"M\u1EADt kh\u1EA9u \u0111\u1EC1 thi kh\xF4ng ch\xEDnh x\xE1c.")}</p>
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
      `,"max-w-sm");const a=document.getElementById("btn-exam-retry-cancel");a&&(a.onclick=ie);const i=document.getElementById("exam-password-retry-form"),s=document.getElementById("exam-retry-password-input");s&&!Ei()&&setTimeout(()=>s.focus(),30),i&&(i.onsubmit=r=>{r.preventDefault();const o=String(s?.value||"").trim();if(!o){s?.focus();return}e.activeExam&&(e.activeExam.examPassword=o,Z()),ie(),xn(n)})}function yn(){e.activeExam&&(e.activeExam.timerId&&(clearInterval(e.activeExam.timerId),e.activeExam.timerId=null),!(e.activeExam.result||e.activeExam.unlimitedTime||e.activeExam.remainingSec===null)&&(e.activeExam.timerId=setInterval(()=>{if(!e.activeExam||e.activeExam.result)return;e.activeExam.remainingSec-=1,Z();const t=document.getElementById("exam-countdown");t&&(t.textContent=Gs(e.activeExam.remainingSec)),e.activeExam.remainingSec<=0&&xn(!0)},1e3)))}function Vs(t,n={}){wt(),e.activeExam&&e.activeExam.timerId&&clearInterval(e.activeExam.timerId),St();const{questionOrder:a,optionOrders:i}=Lc(t),s=t.durationMinutes,o=s!=null&&s!==""?Number(s):15,d=Number.isFinite(o)&&o<=0,u=d?null:(Number.isFinite(o)&&o>0?o:15)*60;if(e.screen="exam",e.examShowQMap=ct(),e.activeExam={examId:t.id,answers:{},flagged:{},currentQ:0,remainingSec:u,unlimitedTime:d,questionOrder:a,optionOrders:i,examPassword:String(n.examPassword||""),proctorWarnings:0,startedAtMs:Date.now(),labAutoLogoutRemaining:5,labAutoLogoutCancelled:!1,timerId:null,result:null,submitting:!1},d||yn(),t.proctorMode==="fullscreen"){try{document.documentElement&&typeof document.documentElement.requestFullscreen=="function"&&!document.fullscreenElement&&Promise.resolve(document.documentElement.requestFullscreen()).catch(()=>{})}catch{}Rs(t)}Z(),T(),Ne()}function sa(t,n={}){const a=(e.data?.exams||[]).find(u=>u.id===t);if(!a)return;const i=Me(),s=Cs(i?.code),r=lt(a,s.submissions);if(!r.canEnter){U(r.blockReason||"Hi\u1EC7n kh\xF4ng th\u1EC3 v\xE0o l\xE0m \u0111\u1EC1 thi n\xE0y.","warning");return}const o=!!(r.hasPassword&&!r.isTeacherPreview),d=!!(a.requireStudentVerify&&!r.isTeacherPreview);if(!n.skipGate&&(o||d)){_c(a,u=>{Vs(a,u)});return}Vs(a,n)}function Gs(t){if(t==null)return"\u221E";const n=Math.max(0,t),a=Math.floor(n/60),i=n%60;return`${String(a).padStart(2,"0")}:${String(i).padStart(2,"0")}`}async function xn(t=!1){const n=e.activeExam;if(!n||n.result||n.submitting)return;n.submitting=!0,n.timerId&&(clearInterval(n.timerId),n.timerId=null),kt();const a=(e.data?.exams||[]).find(r=>r.id===n.examId);if(!a){n.submitting=!1;return}const i=Me(),s=n.startedAtMs?Math.max(0,Math.round((Date.now()-n.startedAtMs)/1e3)):n.unlimitedTime||n.remainingSec===null?0:Math.max(0,Number(a.durationMinutes||15)*60-Number(n.remainingSec||0));try{const r=await fetch("/api/submit",{method:"POST",headers:ye({"Content-Type":"application/json"}),body:JSON.stringify({examId:a.id,answers:n.answers,studentCode:i?.code||e.currentUser?.code,examPassword:n.examPassword||"",proctorWarnings:Number(n.proctorWarnings||0),durationSeconds:s})});if(r.status===401){n.submitting=!1,St(),on(),T(),U("Phi\xEAn \u0111\u0103ng nh\u1EADp \u0111\xE3 h\u1EBFt h\u1EA1n, vui l\xF2ng \u0111\u0103ng nh\u1EADp l\u1EA1i.","error");return}const o=await r.json();if(!r.ok||!o.ok){if(n.submitting=!1,r.status===403&&String(o.error||"").toLowerCase().includes("m\u1EADt kh\u1EA9u")){!t&&!n.unlimitedTime&&n.remainingSec>0&&yn(),Dc(o.error,t);return}U(o.error||"N\u1ED9p b\xE0i th\u1EA5t b\u1EA1i, vui l\xF2ng th\u1EED l\u1EA1i.","error"),!t&&!n.unlimitedTime&&n.remainingSec>0&&yn();return}St();try{document.fullscreenElement&&typeof document.exitFullscreen=="function"&&Promise.resolve(document.exitFullscreen()).catch(()=>{})}catch{}n.submitting=!1,o.submission&&(e.data.submissions=e.data.submissions||[],e.data.submissions.push(o.submission));const d=!!(o.result?.scoreHidden||o.result?.revealScore===!1);n.result={score:d?null:Number(o.result?.score||0),correctCount:d?null:Number(o.result?.correctCount||0),total:Number(o.result?.total||0),revealScore:!d,scoreHidden:d,revealAnswers:!!o.result?.revealAnswers,details:o.result?.details||[],proctorWarnings:Number(o.result?.proctorWarnings??n.proctorWarnings??0),durationSeconds:Number(o.result?.durationSeconds??s),auto:t},n.resultView="summary",n.resultMenuOpen=!1,n.labAutoLogoutRemaining=5,n.labAutoLogoutCancelled=!1,Z(),await cn();const u=[];if((e.data?.courses||[]).forEach(m=>{const h=ge(m);h.units.forEach(f=>{(f.items||[]).forEach(x=>{x.type==="exam"&&x.examId===a.id&&u.push({courseId:h.id,itemId:x.id})})})}),e.courseExamReturnContext?.courseId&&e.courseExamReturnContext?.itemId){const m=e.courseExamReturnContext;u.some(h=>h.courseId===m.courseId&&h.itemId===m.itemId)||u.push({courseId:m.courseId,itemId:m.itemId}),e.courseExamReturnContext=null}if(a.autoSyncCourseProgress!==!1){const m=d?null:n.result.score;for(const h of u)if(is(h.courseId,{itemId:h.itemId,pct:100,completed:!0,score:m}),e.sessionToken)try{await fetch("/api/course/progress",{method:"POST",headers:ye({"Content-Type":"application/json"}),body:JSON.stringify({courseId:h.courseId,itemId:h.itemId,pct:100,completed:!0,score:m})})}catch{}}T(),Ne(),Nc(),U(t?"\u0110\xE3 h\u1EBFt th\u1EDDi gian! H\u1EC7 th\u1ED1ng t\u1EF1 \u0111\u1ED9ng n\u1ED9p b\xE0i.":d?"N\u1ED9p b\xE0i th\xE0nh c\xF4ng! K\u1EBFt qu\u1EA3 \u0111ang ch\u1EDD gi\xE1o vi\xEAn c\xF4ng b\u1ED1.":`N\u1ED9p b\xE0i th\xE0nh c\xF4ng! \u0110i\u1EC3m c\u1EE7a em: ${nt(n.result.score)}/10`,"success")}catch{n.submitting=!1,U("M\u1EA5t k\u1EBFt n\u1ED1i m\xE1y ch\u1EE7 khi n\u1ED9p b\xE0i. Vui l\xF2ng th\u1EED l\u1EA1i.","error"),!t&&!n.unlimitedTime&&n.remainingSec>0&&yn()}}function Uc(){return le().reducedMotion?"":`<div class="confetti-layer pointer-events-none" style="position:absolute;inset:0;height:185px;z-index:20;" aria-hidden="true">${Array.from({length:24},(n,a)=>{const i=((a*4.2+3)%94).toFixed(1),s=(a%6*.14).toFixed(2),r=(2.2+a%4*.35).toFixed(2);return`<span class="confetti-piece" style="left:${i}%;top:0;animation-delay:${s}s;animation-duration:${r}s;"></span>`}).join("")}</div>`}function jc(){const t=Me(),n=e.activeExam,a=(e.data?.exams||[]).find(h=>h.id===n?.examId),i=a?.questions?.length||0,s=vn(n),r=!!n?.result,o=a?.showLeaderboard!==!1;if(r){const h=!!n?.resultMenuOpen;return`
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
                  ${o?`<button type="button" data-eresult-lb="${l(a?.id||"")}" class="eresult-dropdown-item" role="menuitem">
                           <span aria-hidden="true">${$.trophy}</span>
                           <span>Xem b\u1EA3ng x\u1EBFp h\u1EA1ng</span>
                         </button>`:""}
                  <button type="button" data-start-exam="${l(a?.id||"")}" class="eresult-dropdown-item" role="menuitem">
                    <span aria-hidden="true">\u21BB</span>
                    <span>L\xE0m l\u1EA1i \u0111\u1EC1 n\xE0y</span>
                  </button>
                </div>
              `:""}
            </div>
          </div>
        </header>
      `}const d=Number(n?.proctorWarnings||0),u=d>=3?"is-danger":d>=1?"is-warn":"",m=n?.unlimitedTime||n?.remainingSec===null?"\u221E Kh\xF4ng gi\u1EDBi h\u1EA1n":Gs(n?.remainingSec||0);return`
      <header id="exam-topbar" class="sticky top-0 z-30 bg-white border-b border-slate-200">
        <div class="exam-topbar-inner max-w-6xl mx-auto px-3 sm:px-6 py-1.5 md:py-0 md:h-16 flex flex-wrap md:flex-nowrap items-center justify-between gap-x-2 gap-y-1.5 md:gap-3">
          <div class="exam-topbar-brand order-1 flex items-center gap-2 sm:gap-3 min-w-0 flex-1 py-0">
            ${Ds({compactExam:!0})}
            <div class="h-6 w-px bg-slate-200 hidden sm:block shrink-0"></div>
            <div class="min-w-0 flex-1">
              <div class="text-xs sm:text-sm font-extrabold text-ink-navy font-display line-clamp-2 sm:truncate leading-tight">${l(a?.title||"Ph\xF2ng l\xE0m b\xE0i thi")}</div>
              <div class="text-xs text-ink-muted truncate">${l(t.code?`${t.name} \xB7 ${t.code}`:t.name||"H\u1ECDc sinh")}</div>
            </div>
          </div>

          <div class="exam-topbar-actions order-3 md:order-2 w-full md:w-auto flex flex-wrap items-center justify-between md:justify-end gap-1.5 sm:gap-2 shrink-0">
            ${a?.proctorMode==="fullscreen"?`<span id="exam-proctor-pill" class="exam-proctor-pill ${u}" title="Gi\xE1m s\xE1t chuy\u1EC3n tab">\u{1F6E1} Gi\xE1m s\xE1t \xB7 C\u1EA3nh b\xE1o: ${d}</span>`:""}
            <div class="px-2.5 sm:px-3 py-1.5 min-h-[36px] rounded-xl bg-slate-50 border border-slate-200 text-ink-navy font-extrabold text-xs sm:text-sm inline-flex items-center gap-1.5 tabular-nums shrink-0">
              ${$.clock}
              <span id="exam-countdown">${m}</span>
            </div>
            <button type="button" id="btn-toggle-qmap" class="px-2.5 sm:px-3 py-1.5 min-h-[36px] rounded-xl border text-xs font-bold tabular-nums inline-flex items-center justify-center cursor-pointer transition-colors shrink-0 ${!ct()&&e.examShowQMap?"bg-sky-50 border-sky-400 text-brand-red":"bg-white border-slate-200 text-ink-navy hover:border-sky-300"}">
              C\xE2u ${s}/${i}
            </button>
            <button type="button" id="btn-submit-exam" class="btn-cobalt px-3 sm:px-4 py-1.5 sm:py-2 min-h-[36px] rounded-xl text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer shrink-0">
              ${$.send}
              <span>N\u1ED9p b\xE0i</span>
            </button>
          </div>

          <button type="button" id="btn-exit-exam" class="exam-topbar-exit order-2 md:order-3 btn-quiet px-3 py-1.5 sm:py-2 min-h-[36px] rounded-xl text-xs font-bold whitespace-nowrap inline-flex items-center justify-center cursor-pointer shrink-0">
            Tho\xE1t
          </button>
        </div>
      </header>
    `}function Pc(){const t=e.activeExam,n=(e.data?.exams||[]).find(B=>B.id===t?.examId);if(!n)return"";const a=Array.isArray(n.questions)?n.questions:[],i=a.length,s=vn(t),r=n.showLeaderboard!==!1;if(t.result){const B=t.result,v=Array.isArray(B.details)?B.details:[],E=Number(B.total||v.length||i||0),w=!!(B.scoreHidden||B.revealScore===!1),D=Number(B.correctCount||0),M=vn(t),H=v.length>0?v.filter(j=>String(j.type||"").toLowerCase()==="tf_group"&&Array.isArray(j.statementDetails)?!j.statementDetails.some(q=>String(q.picked||"").trim()):!String(j.chosen??j.picked??"").trim()).length:Math.max(0,E-M),W=Math.max(0,E-D-H),V=w?"\u2014":Number(B.score||0).toFixed(1).replace(".",","),R=t.resultView==="answers"?"answers":"summary",F=e.currentUser?.role==="teacher"&&!e.previewingAsStudent,z=!!(n.computerLabAutoLogout&&!F&&!t.labAutoLogoutCancelled);if(R==="answers"){const j='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="w-3.5 h-3.5" aria-hidden="true"><polyline points="20 6 9 17 4 12" /></svg>',q='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="w-3.5 h-3.5" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>',G='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="w-3.5 h-3.5" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12" /></svg>';return`
          <div class="eresult-stage is-answers">
            <div class="eresult-answers-wrap">
              <button type="button" id="btn-eresult-back-summary" class="eresult-back-link">
                <span aria-hidden="true">\u2190</span>
                <span>Quay l\u1EA1i k\u1EBFt qu\u1EA3</span>
              </button>

              <h1 class="eresult-answers-heading">\u0110\xE1p \xE1n &amp; l\u1EDDi gi\u1EA3i</h1>
              <p class="eresult-answers-sub tabular-nums">
                ${w?`B\xE0i l\xE0m g\u1ED3m ${E} c\xE2u \xB7 \u0110i\u1EC3m \u0111ang ch\u1EDD gi\xE1o vi\xEAn c\xF4ng b\u1ED1`:`\u0110i\u1EC3m c\u1EE7a em: ${l(V)} \xB7 \u0110\xFAng ${D}/${E} c\xE2u`}
              </p>

              ${B.revealAnswers?`<div class="eresult-q-list">
                      ${v.map((J,ae)=>{const re=String(J.type||"").toLowerCase(),Y=!!(J.isRight??J.isCorrect),oe=String(J.question??J.q??"").trim(),ce=String(J.explanation??"").trim();if(re==="tf_group"&&Array.isArray(J.statementDetails)){const _e=J.statementDetails,Tt=Number(J.correctSubCount||0),ua=Number(J.totalSubCount||_e.length||0),Cn=_e.some(De=>String(De.picked||"").trim()),ma=Cn&&Tt>0&&!Y,Jt=!Cn,pa=Y?"is-correct":Jt?"is-unanswered":ma?"is-partial":"is-wrong",Zt=Y?j:Jt?G:q,En=Number(J.points||0),ha=Number(J.earnedPoints||0),fa=En>0?` \xB7 +${ha.toFixed(2).replace(/\.?0+$/,"").replace(".",",")}/${En.toFixed(2).replace(/\.?0+$/,"").replace(".",",")}\u0111`:"",At=Ns({question:oe,statements:_e}),ga=_e.map(De=>{const In=!!De.isCorrect,Tn=_s(De.picked,At.trueLabel,At.falseLabel),An=_s(De.correct,At.trueLabel,At.falseLabel);return`
                                  <li class="eresult-tfg-item ${In?"is-right":"is-wrong"}">
                                    <span class="eresult-tfg-key">${l(String(De.key||"a"))})</span>
                                    <span class="eresult-tfg-text">${Ge(String(De.text||""))}</span>
                                    <span class="eresult-tfg-ans">
                                      ${In?`<strong class="eresult-ans-correct">${l(Tn)} \u2713</strong>`:De.picked?`<span class="eresult-ans-wrong">${l(Tn)}</span> \xB7 \u0110\xFAng: <strong class="eresult-ans-correct">${l(An)}</strong>`:`<span>Ch\u01B0a ch\u1ECDn</span> \xB7 \u0110\xFAng: <strong class="eresult-ans-correct">${l(An)}</strong>`}
                                    </span>
                                  </li>
                                `}).join("");return`
                              <article class="eresult-q-card">
                                <span class="eresult-status-icon ${pa}" aria-label="${Y?"\u0110\xFAng":Jt?"Ch\u01B0a l\xE0m":"\u0110\xFAng m\u1ED9t ph\u1EA7n / Sai"}">${Zt}</span>
                                <div class="eresult-q-body">
                                  <h2 class="eresult-q-title">C\xE2u ${ae+1}. ${Ge(oe)}</h2>
                                  <p class="eresult-q-choice">\u0110\xFAng <strong class="${Y?"eresult-ans-correct":""}">${Tt}/${ua} \xFD</strong>${fa}</p>
                                  <ul class="eresult-tfg-list">${ga}</ul>
                                  ${ce?`<p class="eresult-q-explain">L\u1EDDi gi\u1EA3i: ${l(ce)}</p>`:""}
                                </div>
                              </article>
                            `}const He=a.find((_e,Tt)=>_e&&J.id!==void 0&&_e.id!==void 0?String(_e.id)===String(J.id):Tt===ae)||a[ae],ht=String(J.chosen??J.picked??"").trim(),Fe=!ht,Qe=String(J.correct??"").trim(),It=Bs(ht,He),Ye=Bs(Qe,He),ft=Y?"is-correct":Fe?"is-unanswered":"is-wrong",la=Y?j:Fe?G:q,da=Y?`Em ch\u1ECDn: <strong class="eresult-ans-correct">${l(It)}</strong>`:Fe?`Em ch\u01B0a tr\u1EA3 l\u1EDDi \xB7 \u0110\xE1p \xE1n \u0111\xFAng: <strong class="eresult-ans-correct">${l(Ye)}</strong>`:`Em ch\u1ECDn: <strong class="eresult-ans-wrong">${l(It)}</strong> \xB7 \u0110\xE1p \xE1n \u0111\xFAng: <strong class="eresult-ans-correct">${l(Ye)}</strong>`;return`
                            <article class="eresult-q-card">
                              <span class="eresult-status-icon ${ft}" aria-label="${Y?"\u0110\xFAng":Fe?"Ch\u01B0a l\xE0m":"Sai"}">${la}</span>
                              <div class="eresult-q-body">
                                <h2 class="eresult-q-title">C\xE2u ${ae+1}. ${Ge(oe)}</h2>
                                <p class="eresult-q-choice">${da}</p>
                                ${ce?`<p class="eresult-q-explain">L\u1EDDi gi\u1EA3i: ${l(ce)}</p>`:""}
                              </div>
                            </article>
                          `}).join("")}
                    </div>`:`<div class="eresult-locked-card">
                      <b>C\xF4 Mai \u0111ang t\u1EA1m kh\xF3a \u0111\xE1p \xE1n chi ti\u1EBFt</b> \u0111\u1EC3 c\xE1c b\u1EA1n kh\xE1c trong l\u1EDBp ho\xE0n th\xE0nh b\xE0i thi. Khi c\xF4 m\u1EDF kh\xF3a \u0111\xE1p \xE1n, em s\u1EBD xem \u0111\u01B0\u1EE3c t\u1EEBng c\xE2u \u0111\xFAng/sai v\xE0 l\u1EDDi gi\u1EA3i t\u1EA1i m\u1EE5c <b>\u0110\u1EC1 thi</b>.
                    </div>`}
            </div>
          </div>
        `}const P=z?`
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
          ${!w&&B.score>=8?Uc():""}
          <section class="eresult-card" aria-label="K\u1EBFt qu\u1EA3 b\xE0i thi">
            <div class="eresult-eyebrow">\u0110\xC3 HO\xC0N TH\xC0NH B\xC0I THI</div>
            <h1 class="eresult-exam-title">${l(n.title)}</h1>

            ${w?`
                  <div class="exam-notice-banner is-warn my-5 text-left justify-start" id="exam-score-pending-card">
                    <div>
                      <div class="font-extrabold text-sm">\u0110i\u1EC3m s\u1ED1 \u0111ang ch\u1EDD c\xF4ng b\u1ED1</div>
                      <div class="text-xs mt-1 opacity-90">
                        ${n.revealScoreMode==="after_close"?"C\xF4 Mai \u0111\xE3 c\xE0i \u0111\u1EB7t c\xF4ng b\u1ED1 \u0111i\u1EC3m sau khi h\u1EBFt h\u1EA1n l\xE0m b\xE0i. K\u1EBFt qu\u1EA3 s\u1EBD hi\u1EC3n th\u1ECB khi \u0111\u1EC1 thi \u0111\xF3ng.":"C\xF4 Mai \u0111\xE3 t\u1EAFt hi\u1EC3n th\u1ECB \u0111i\u1EC3m t\u1EF1 \u0111\u1ED9ng cho \u0111\u1EC1 thi n\xE0y. B\xE0i l\xE0m c\u1EE7a em \u0111\xE3 \u0111\u01B0\u1EE3c l\u01B0u an to\xE0n."}
                      </div>
                    </div>
                  </div>
                  <p class="eresult-breakdown tabular-nums">
                    <span>\u0110\xE3 n\u1ED9p b\xE0i g\u1ED3m <strong>${E} c\xE2u h\u1ECFi</strong></span>
                  </p>
                `:`
                  <div class="eresult-score-row" aria-label="\u0110i\u1EC3m s\u1ED1 ${l(V)} tr\xEAn 10">
                    <span class="eresult-score-val">${l(V)}</span>
                    <span class="eresult-score-denom">/10</span>
                  </div>

                  <p class="eresult-breakdown tabular-nums">
                    <strong>\u0110\xFAng ${D}/${E} c\xE2u</strong>
                    <span class="eresult-dot-sep">\xB7</span>
                    <span>Sai ${W}</span>
                    <span class="eresult-dot-sep">\xB7</span>
                    <span>Ch\u01B0a l\xE0m ${H}</span>
                  </p>
                `}

            ${P}

            <div class="eresult-actions">
              ${!w||B.revealAnswers?`<button type="button" id="btn-eresult-view-answers" class="eresult-btn-primary">
                       Xem \u0111\xE1p \xE1n
                     </button>`:`<button type="button" id="btn-exam-back-dash-secondary" data-eresult-home="1" class="eresult-btn-primary">
                       V\u1EC1 trang ch\u1EE7
                     </button>`}
              ${r?`<button type="button" id="btn-result-to-leaderboard" data-exam-id="${l(n.id)}" class="eresult-btn-outline">
                       <span class="eresult-trophy-icon" aria-hidden="true">${$.trophy}</span>
                       <span>Xem b\u1EA3ng x\u1EBFp h\u1EA1ng</span>
                     </button>`:""}
            </div>
          </section>
          ${r?`<div class="eresult-leaderboard-wrap">${qs(n)}</div>`:""}
        </div>
      `}const o=Array.isArray(t.questionOrder)&&t.questionOrder.length===i?t.questionOrder:Array.from({length:i},(B,v)=>v),d=t.optionOrders&&typeof t.optionOrders=="object"?t.optionOrders:{},u=Array.isArray(n.passages)?n.passages:[],m=new Map(u.filter(B=>B&&B.id).map(B=>[String(B.id),B])),f=ct()&&n.mode!=="pdf_sheet",x=`
      <div id="exam-qmap-panel" class="${n.mode==="pdf_sheet"?"max-w-6xl mx-auto mb-4":f?"":"max-w-3xl mx-auto mb-4"} surface-panel p-4 sm:p-5">
        <div class="flex items-start justify-between gap-2 mb-3">
          <div class="flex flex-wrap items-center justify-between gap-2 flex-1 min-w-0">
            <div class="text-sm font-extrabold text-ink-navy font-display">B\u1EA3ng c\xE2u h\u1ECFi (<span id="qmap-answered-count">${s}</span>/${i})</div>
            <div class="exam-qmap-legend flex flex-wrap items-center gap-3 text-xs text-ink-muted tabular-nums">
              <span class="whitespace-nowrap"><span class="inline-block w-2.5 h-2.5 rounded bg-brand-red align-middle mr-1"></span>\u0110\xE3 l\xE0m</span>
              <span class="whitespace-nowrap"><span class="inline-block w-2.5 h-2.5 rounded bg-amber-300 align-middle mr-1"></span>\u0110\xE1nh d\u1EA5u</span>
              <span class="whitespace-nowrap"><span class="inline-block w-2.5 h-2.5 rounded border border-slate-300 bg-white align-middle mr-1"></span>Ch\u01B0a l\xE0m</span>
            </div>
          </div>
          ${f?"":'<button type="button" id="btn-close-qmap" class="md:hidden w-9 h-9 min-h-[36px] rounded-full bg-slate-100 text-ink-navy font-bold inline-flex items-center justify-center shrink-0 cursor-pointer" aria-label="\u0110\xF3ng b\u1EA3ng c\xE2u h\u1ECFi">\u2715</button>'}
        </div>
        <div class="flex flex-wrap gap-2">
          ${o.map((B,v)=>{const E=a[B];let w="";if(t.flagged?.[B])w="flagged";else if(String(E?.type||"mcq").toLowerCase()==="tf_group"){const D=bn(E,t.answers?.[B]);w=D.complete?"answered":D.partial?"is-partial":""}else w=String(t.answers?.[B]??"").trim()!==""?"answered":"";return`<button type="button" data-jump-q="${v}" data-qmap-orig="${B}" class="palette-btn ${w}">${v+1}</button>`}).join("")}
        </div>
      </div>
    `,b=!f&&e.examShowQMap?`
        <div class="qmap-sheet-wrap">
          <div id="exam-qmap-backdrop" class="qmap-backdrop"></div>
          ${x}
        </div>
      `:"",k=n.audioUrl||n.ttsAudioScript?`
      <div class="mt-3 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2.5 sm:gap-3">
        <div class="text-xs font-bold text-brand-red">File nghe Ti\u1EBFng Anh (Listening Audio)</div>
        ${n.audioUrl?`<audio controls class="w-full max-w-full h-10"><source src="${l(n.audioUrl)}" /></audio>`:`<div class="flex flex-wrap items-center gap-2">
                <button type="button" id="btn-play-exam-tts" class="btn-cobalt px-3.5 py-1.5 min-h-[36px] rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer">
                  ${$.play} <span>Ph\xE1t Audio \u0110\u1EC1 nghe</span>
                </button>
                <button type="button" id="btn-stop-exam-tts" class="btn-quiet px-3 py-1.5 min-h-[36px] rounded-xl text-xs font-bold inline-flex items-center justify-center cursor-pointer">
                  D\u1EEBng
                </button>
              </div>`}
      </div>
    `:"",S=a.some(B=>["fill","tf","tf_group"].includes(String(B?.type||"mcq").toLowerCase())),g=`
      <div class="exam-section-header">
        ${n.hideGroupTitles?"":`<div class="text-xs sm:text-sm font-extrabold text-brand-red uppercase tracking-wide font-display">
                 ${S?"B\xC0I THI TR\u1EF0C TUY\u1EBEN":"PH\u1EA6N I. TR\u1EAEC NGHI\u1EC6M NHI\u1EC0U PH\u01AF\u01A0NG \xC1N L\u1EF0A CH\u1ECCN"}
               </div>`}
        <p class="text-xs sm:text-sm text-ink-muted ${n.hideGroupTitles?"":"mt-1"}">
          Th\xED sinh ho\xE0n th\xE0nh t\u1EEB c\xE2u 1 \u0111\u1EBFn c\xE2u ${i}.${n.shuffleQuestions&&n.mode!=="pdf_sheet"?" Th\u1EE9 t\u1EF1 c\xE2u h\u1ECFi v\xE0 \u0111\xE1p \xE1n \u0111\xE3 \u0111\u01B0\u1EE3c tr\u1ED9n cho l\u01B0\u1EE3t l\xE0m n\xE0y.":""}
        </p>
        ${k}
      </div>
    `;let A="";const N=o.map((B,v)=>{const E=a[B];if(!E)return"";const w=String(E.passageId||"").trim(),D=w?m.get(w):null;let M="";D&&w!==A?(A=w,M=`
            <div class="exam-passage-box">
              ${!n.hideGroupTitles&&D.title?`<div class="exam-passage-head">
                       <span class="exam-passage-badge">\u0110o\u1EA1n v\u0103n / Ng\u1EEF c\u1EA3nh</span>
                       <h3 class="exam-passage-title">${l(D.title)}</h3>
                     </div>`:""}
              <div class="exam-passage-body">${Ci(D.content||"")}</div>
              ${D.imageUrl?`<img src="${l(D.imageUrl)}" alt="H\xECnh minh h\u1ECDa \u0111o\u1EA1n v\u0103n" class="exam-q-media-img" />`:""}
              ${D.audioUrl?`<div class="exam-q-media-audio"><audio controls><source src="${l(D.audioUrl)}" /></audio></div>`:""}
            </div>
          `):w||(A="");const H=String(E.type||"mcq").trim().toLowerCase(),W=!!t.flagged?.[B],V=Number(E.points),R=Number.isFinite(V)&&V>0&&!n.hideGroupTitles?`<span class="text-xs font-bold text-ink-muted tabular-nums">(${String(V).replace(".",",")}\u0111)</span>`:"",F=`
          ${E.imageUrl?`<img src="${l(E.imageUrl)}" alt="H\xECnh minh h\u1ECDa c\xE2u ${v+1}" class="exam-q-media-img" />`:""}
          ${E.audioUrl?`<div class="exam-q-media-audio">
                   <span class="text-xs font-bold text-ink-muted">Audio c\xE2u ${v+1}</span>
                   <audio controls><source src="${l(E.audioUrl)}" /></audio>
                 </div>`:""}
        `;let z="";if(H==="fill"){const P=String(t.answers?.[B]??"");z=`
            <div class="my-4 flex items-center gap-3 text-xs font-semibold text-ink-muted">
              <span class="h-px flex-1 bg-slate-200"></span>
              <span>\u0110i\u1EC1n c\xE2u tr\u1EA3 l\u1EDDi ng\u1EAFn g\u1ECDn v\xE0o \xF4 b\xEAn d\u01B0\u1EDBi</span>
              <span class="h-px flex-1 bg-slate-200"></span>
            </div>
            <div>
              <label for="exam-fill-${B}" class="sr-only">Tr\u1EA3 l\u1EDDi c\xE2u ${v+1}</label>
              <input
                id="exam-fill-${B}"
                type="text"
                data-fill-q="${B}"
                data-display-idx="${v}"
                value="${l(P)}"
                placeholder="Nh\u1EADp \u0111\xE1p \xE1n c\u1EE7a em..."
                class="exam-fill-input"
                autocomplete="off"
              />
            </div>
          `}else if(H==="tf_group"){const P=Array.isArray(E.statements)?E.statements:[],j=t.answers?.[B]&&typeof t.answers[B]=="object"?t.answers[B]:{},q=bn(E,j),{trueLabel:G,falseLabel:J}=Ns(E);z=`
            <div class="my-4 flex items-center gap-3 text-xs font-semibold text-ink-muted">
              <span class="h-px flex-1 bg-slate-200"></span>
              <span>Ch\u1ECDn ${l(G)} / ${l(J)} cho t\u1EEBng \xFD \xB7 <strong class="text-ink-navy tabular-nums" data-tfg-progress="${B}">${q.answered}/${q.total} \xFD</strong></span>
              <span class="h-px flex-1 bg-slate-200"></span>
            </div>
            <div class="exam-tfg-list">
              ${P.map((ae,re)=>{const Y=String(ae?.key||String.fromCharCode(97+re)).toLowerCase(),oe=String(j[Y]??j[Y.toUpperCase()]??"").trim().toUpperCase(),ce=oe==="TRUE",He=oe==="FALSE";return`
                    <div class="exam-tfg-row" data-tfg-row="${B}-${Y}">
                      <div class="exam-tfg-stem">
                        <span class="exam-tfg-key">${l(Y)})</span>
                        <span class="exam-tfg-text">${Ge(String(ae?.text||""))}</span>
                      </div>
                      <div class="exam-tfg-actions" role="group" aria-label="Ch\u1ECDn ${l(G)} ho\u1EB7c ${l(J)} cho \xFD ${l(Y)}">
                        <button
                          type="button"
                          data-pick-tfg-q="${B}"
                          data-pick-tfg-key="${l(Y)}"
                          data-pick-tfg-val="TRUE"
                          data-display-idx="${v}"
                          class="exam-tfg-choice is-true ${ce?"is-selected":""}"
                        >${l(G)}</button>
                        <button
                          type="button"
                          data-pick-tfg-q="${B}"
                          data-pick-tfg-key="${l(Y)}"
                          data-pick-tfg-val="FALSE"
                          data-display-idx="${v}"
                          class="exam-tfg-choice is-false ${He?"is-selected":""}"
                        >${l(J)}</button>
                      </div>
                    </div>
                  `}).join("")}
            </div>
          `}else if(H==="tf"){const P=Array.isArray(E.options)&&E.options.length>=2?E.options.slice(0,2):["A. \u0110\xFAng","B. Sai"],j=t.answers?.[B];z=`
            <div class="my-4 flex items-center gap-3 text-xs font-semibold text-ink-muted">
              <span class="h-px flex-1 bg-slate-200"></span>
              <span>Ch\u1ECDn \u0110\xFAng ho\u1EB7c Sai</span>
              <span class="h-px flex-1 bg-slate-200"></span>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              ${["A","B"].map((q,G)=>{const J=String(P[G]||(G===0?"\u0110\xFAng":"Sai")).replace(/^[A-F][.)]\s*/i,"");return`
                    <button type="button" data-pick-q="${B}" data-pick-opt="${q}" data-display-idx="${v}" class="exam-sheet-option ${j===q?"is-selected":""}">
                      <span class="exam-option-badge">${q}</span>
                      <span class="exam-option-text text-[15px] sm:text-base leading-snug min-w-0 flex-1 break-words">${Ge(J)}</span>
                    </button>
                  `}).join("")}
            </div>
          `}else{const P=Array.isArray(E.options)&&E.options.length>=2?E.options.slice(0,6):["A","B","C","D"],j=Array.isArray(d[B])&&d[B].length===P.length?d[B]:Array.from({length:P.length},(G,J)=>J),q=t.answers?.[B];z=`
            <div class="my-4 flex items-center gap-3 text-xs font-semibold text-ink-muted">
              <span class="h-px flex-1 bg-slate-200"></span>
              <span>Ch\u1ECDn m\u1ED9t \u0111\xE1p \xE1n \u0111\xFAng</span>
              <span class="h-px flex-1 bg-slate-200"></span>
            </div>
            <div class="${n.mode==="pdf_sheet"?"grid grid-cols-2 sm:grid-cols-4 gap-2.5":"space-y-2.5"}">
              ${j.map((G,J)=>{const ae=ni[J]||String(J+1),re=ni[G]||ae,oe=String(P[G]??re).replace(/^[A-F][.)]\s*/i,"");return`
                    <button type="button" data-pick-q="${B}" data-pick-opt="${re}" data-display-idx="${v}" class="exam-sheet-option ${q===re?"is-selected":""}">
                      <span class="exam-option-badge">${ae}</span>
                      <span class="exam-option-text text-[15px] sm:text-base leading-snug min-w-0 flex-1 break-words">${Ge(oe)}</span>
                    </button>
                  `}).join("")}
            </div>
          `}return`
          ${M}
          <div id="q-card-${v}" class="exam-q-card">
            <div class="flex items-center justify-between gap-3">
              <div class="flex items-center gap-2">
                <span class="text-sm sm:text-base font-extrabold text-ink-navy font-display tabular-nums">C\xE2u ${v+1}</span>
                ${R}
              </div>
              <button type="button" data-flag-q="${B}" class="inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 min-h-[36px] rounded-lg text-xs font-bold shrink-0 cursor-pointer transition-colors ${W?"bg-amber-100 text-amber-900 border border-amber-300":"text-ink-muted hover:bg-slate-100"}">
                ${$.flag}
                <span>${W?"\u0110\xE3 \u0111\xE1nh d\u1EA5u":"\u0110\xE1nh d\u1EA5u"}</span>
              </button>
            </div>
            <div class="exam-q-stem mt-2.5 text-base sm:text-[17px] font-bold text-ink-navy leading-relaxed break-words min-w-0">${Ge(E.question)}</div>
            ${F}
            ${z}
          </div>
        `}).join(""),L=n.mode==="pdf_sheet"?`
      <div class="surface-panel p-3.5 sm:p-5 lg:sticky lg:top-20 max-h-[78dvh] overflow-y-auto min-w-0">
        <div class="text-xs font-extrabold text-brand-red mb-3">\u0110\u1EC1 thi g\u1ED1c</div>
        ${n.fileUrl?n.fileType==="IMAGE"?`<img src="${l(n.fileUrl)}" alt="\u0110\u1EC1 thi" class="w-full rounded-xl border" />`:`<iframe src="${l(n.fileUrl)}" class="w-full h-[42dvh] sm:h-[66dvh] rounded-xl border" title="\u0110\u1EC1 thi PDF"></iframe>`:n.pdfInlineHtml||'<p class="text-sm text-ink-muted">Kh\xF4ng c\xF3 file xem tr\u01B0\u1EDBc.</p>'}
      </div>
    `:"";return`
      <div class="py-4 sm:py-6 px-3 sm:px-6">
        ${b}
        ${n.mode==="pdf_sheet"?`
          <div class="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div class="lg:col-span-6">${L}</div>
            <div class="lg:col-span-6 space-y-4">
              ${g}
              ${N}
            </div>
          </div>
        `:`
          <div class="exam-room-shell is-standard">
            <div class="exam-room-main space-y-4">
              ${g}
              ${N}
            </div>
            ${f?`<aside class="exam-qmap-aside" aria-label="B\u1EA3ng c\xE2u h\u1ECFi">${x}</aside>`:""}
          </div>
        `}
      </div>
    `}function Ws(){return{appState:e,render:T,saveState:Ie,showToast:U,openModal:Ee,closeModal:ie,openConfirmModal:Ae,uploadFileToServer:Kn,escapeHtml:l,formatExamQuestionHtml:Ge,formatExamPassageHtml:Ci,formatScore:nt,formatTargetClassLabel:ze,openExamLobby:zt,startExam:sa,apiFetch:ln,persistSession:Z,ICONS:$,navigateToGradesExam:uc}}function zs(){return{appState:e,render:T,saveState:Ie,loadState:cn,showToast:U,openModal:Ee,closeModal:ie,openConfirmModal:Ae,escapeHtml:l,apiFetch:ln,ICONS:$}}async function Ks(t){if(!t)throw new Error("Ch\u01B0a ch\u1ECDn file HTML ho\u1EB7c ZIP.");const n=ve(t.name);if(n===".zip")return ei(t);if(n===".html"||n===".htm")return Ya(t);throw new Error("Ch\u1EC9 h\u1ED7 tr\u1EE3 file .html, .htm ho\u1EB7c g\xF3i .zip ch\u1EE9a file HTML.")}async function Xs(t,n){if(!t||!Array.isArray(t.files)||t.files.length===0)throw new Error("G\xF3i HTML kh\xF4ng h\u1EE3p l\u1EC7.");const a=`app-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`,i=t.entryFile||"index.html",s=i.split("/").filter(Boolean).map(r=>encodeURIComponent(r)).join("/")||"index.html";try{await ti(a,t.files,n)}catch(r){throw Wt({appKey:a}).catch(()=>{}),r}return{appKey:a,url:`/html-apps/${a}/${s}`,entryFile:i,bundleFileCount:t.files.length,totalBytes:t.totalBytes,isHtmlApp:!0}}async function Hc(t,n){const a=await Ks(t);return{...await Xs(a,n),fileName:a.fileName||t.name,fileSize:Pe(a.totalBytes)}}function Js(){return{appState:e,render:T,showToast:U,openConfirmModal:Ae,escapeHtml:l,apiFetch:ln,ICONS:$,formatAppBundleSize:Pe,suggestTitleFromFilename:Xi,getFileExtLower:ve,prepareHtmlAppBundle:Ks,uploadHtmlAppBundle:Xs,prepareAndUploadHtmlFile:Hc,deleteHtmlAppBundle:Wt}}function Zs(){return{appState:e,render:T,showToast:U,escapeHtml:l,apiFetch:ln,ICONS:$}}function Qs(){return{appState:e,render:T,showToast:U,escapeHtml:l,apiFetch:ln,ICONS:$}}function Fc(){const t=[{key:"students",label:"Qu\u1EA3n l\xFD t\xE0i kho\u1EA3n",shortLabel:"T\xE0i kho\u1EA3n",icon:$.users,groupLabel:"L\u1EDBp h\u1ECDc",dockMain:!0},{key:"materials",label:"Kho t\xE0i li\u1EC7u",shortLabel:"T\xE0i li\u1EC7u",icon:$.folder,groupLabel:"L\u1EDBp h\u1ECDc",dockMain:!0},{key:"exams",label:"\u0110\u1EC1 thi & \u0110\xE1p \xE1n",shortLabel:"\u0110\u1EC1 thi",icon:$.exam,groupLabel:"L\u1EDBp h\u1ECDc",dockMain:!0},{key:"courses",label:"Kh\xF3a h\u1ECDc",shortLabel:"Kh\xF3a h\u1ECDc",icon:$.gradCap,groupLabel:"L\u1EDBp h\u1ECDc"},{key:"grades",label:"B\u1EA3ng \u0111i\u1EC3m",shortLabel:"B\u1EA3ng \u0111i\u1EC3m",icon:$.clipboard,groupLabel:"L\u1EDBp h\u1ECDc",dockMain:!0},{key:"publicHtml",label:"Th\u01B0 vi\u1EC7n m\u1EDF",shortLabel:"Th\u01B0 vi\u1EC7n",icon:$.globe,groupLabel:"Trang c\xF4ng khai"},{key:"collections",label:"B\u1ED9 s\u01B0u t\u1EADp",shortLabel:"S\u01B0u t\u1EADp",icon:$.sparkles,groupLabel:"Trang c\xF4ng khai"},{key:"analytics",label:"L\u01B0\u1EE3t truy c\u1EADp",shortLabel:"Th\u1ED1ng k\xEA",icon:$.chartBar,groupLabel:"Trang c\xF4ng khai"}],n=t.find(o=>o.key===e.teacherTab),a=(e.data.students||[]).length,i=(e.data.exams||[]).length,s=(e.data.submissions||[]).length,r=Oc();return Hs({role:"teacher",navAttr:"data-teacher-tab",navItems:t,activeKey:e.teacherTab,topTitle:n?n.label:"C\u1ED5ng Qu\u1EA3n L\xFD Gi\xE1o Vi\xEAn",topBadge:`${a} h\u1ECDc sinh \xB7 ${i} \u0111\u1EC1 \xB7 ${s} b\xE0i n\u1ED9p`,userLabel:"Gi\xE1o vi\xEAn \xB7 COMAI",contentHtml:r})}function Oc(){const n=`
      <datalist id="teacher-classes-datalist">
        ${Le().map(a=>`<option value="${l(a)}"></option>`).join("")}
      </datalist>
    `;if(e.teacherTab==="students")return!e.accountsStudio&&C.MS_MAI_ACCOUNTS_STUDIO&&(e.accountsStudio=C.MS_MAI_ACCOUNTS_STUDIO.createInitialState()),C.MS_MAI_ACCOUNTS_STUDIO&&typeof C.MS_MAI_ACCOUNTS_STUDIO.render=="function"?C.MS_MAI_ACCOUNTS_STUDIO.render(zs()):'<div class="p-6 text-sm text-ink-muted">\u0110ang t\u1EA3i Qu\u1EA3n l\xFD t\xE0i kho\u1EA3n...</div>';if(e.teacherTab==="materials"){const a=e.data.materials||[],i=Le(),s=Array.isArray(e.materialSelectedClasses)?e.materialSelectedClasses.filter(h=>i.includes(h)):[],r=s.length===0,o=e.materialUploadStep===2&&e.materialUploadMode?2:1,d=e.materialUploadMode,u=d==="weblink"?"Link web":d==="drive"?"Link Google Drive":"Ch\u1ECDn file";let m="";if(o===1)m=`
          <input id="mat-file-input" type="file" accept=".html,.htm,.zip,.pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.mp3,.wav,.ogg,.m4a,.aac,.mp4,.webm,.mov,video/mp4,video/webm,video/quicktime,.png,.jpg,.jpeg,.webp,.gif,.txt,.md,.csv" class="sr-only" />
          ${e.materialStepError?`<div id="mat-step1-error" role="alert" class="mat-error-banner mb-4">${l(e.materialStepError)}</div>`:""}
          <div class="mat-step-cards-grid">
            <div id="mat-dropzone-card" class="mat-step-card is-dropzone" data-mat-dropzone="1">
              <div class="mat-step-icon-wrap is-file" aria-hidden="true">${$.upload}</div>
              <div class="mat-step-card-copy">
                <h3 class="mat-step-card-title">T\u1EA3i file t\u1EEB m\xE1y</h3>
                <p class="mat-step-card-desc">PDF \xB7 Word \xB7 Video MP4 \xB7 MP3 \xB7 \u1EA2nh \xB7 HTML \xB7 ZIP</p>
              </div>
              <button type="button" id="btn-mat-choose-file" class="btn-cobalt mat-step-card-btn">Ch\u1ECDn file</button>
            </div>

            <div class="mat-step-card">
              <div class="mat-step-icon-wrap is-html" aria-hidden="true">${$.globe||$.codeTag}</div>
              <div class="mat-step-card-copy">
                <h3 class="mat-step-card-title">Link web</h3>
                <p class="mat-step-card-desc">D\xE1n \u0111\u01B0\u1EDDng d\u1EABn trang web ho\u1EB7c t\xE0i li\u1EC7u online c\xF3 xem tr\u01B0\u1EDBc</p>
              </div>
              <button type="button" id="btn-mat-choose-weblink" class="btn-cobalt mat-step-card-btn">Nh\u1EADp link</button>
            </div>

            <div class="mat-step-card">
              <div class="mat-step-icon-wrap is-drive" aria-hidden="true">${$.googleDrive}</div>
              <div class="mat-step-card-copy">
                <h3 class="mat-step-card-title">Link Google Drive</h3>
                <p class="mat-step-card-desc">D\xE1n link t\xE0i li\u1EC7u \u0111\xE3 c\xF3 tr\xEAn Drive</p>
              </div>
              <button type="button" id="btn-mat-choose-drive" class="btn-cobalt mat-step-card-btn">D\xE1n link</button>
            </div>
          </div>
        `;else{let h="";if(d==="file"){const x=me,b=x?ve(x.name):"",k=b===".html"||b===".htm"||b===".zip",S=k?"HTML APP":(b.replace(/^\./,"")||"FILE").toUpperCase(),g=x?Pe(x.size):"",A=ne?.error||e.materialStepError,N=k&&!ne&&!A,L=qe?qe.pct:A?0:N?35:100,B=qe?qe.text:N?"\u0110ang ph\xE2n t\xEDch g\xF3i \u1EE9ng d\u1EE5ng HTML...":`${g} \xB7 \u0110\xE3 t\u1EA3i xong \u2713`,v=ne?.htmlEntries||[],E=k&&ne&&!ne.error?`
                <div class="mt-2 pt-2 border-t border-emerald-200/70 flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
                  <span>G\xF3i \u1EE9ng d\u1EE5ng: <b>${(ne.files||[]).length}</b> file${ne.strippedWrapper?` \xB7 \u0110\xE3 g\u1EE1 th\u01B0 m\u1EE5c <code>${l(ne.strippedWrapper)}/</code>`:""}</span>
                  ${v.length>1?`<div class="flex items-center gap-2">
                          <label for="mat-html-entry-select" class="font-bold text-ink-navy">Trang \u0111\u1EA7u:</label>
                          <select id="mat-html-entry-select" class="px-2.5 py-1.5 min-h-[36px] rounded-lg border border-slate-200 bg-white text-xs font-semibold">
                            ${v.map(w=>`<option value="${l(w)}" ${w===ne.entryFile?"selected":""}>${l(w)}</option>`).join("")}
                          </select>
                        </div>`:`<span>Trang \u0111\u1EA7u: <code class="font-mono font-bold text-ink-navy">${l(ne.entryFile||"index.html")}</code></span>`}
                </div>
              `:"";h=`
            <input id="mat-file-input" type="file" accept=".html,.htm,.zip,.pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.mp3,.wav,.ogg,.m4a,.aac,.mp4,.webm,.mov,video/mp4,video/webm,video/quicktime,.png,.jpg,.jpeg,.webp,.gif,.txt,.md,.csv" class="sr-only" />
            ${A?`
                  <div class="mat-source-card is-error" data-mat-dropzone="1">
                    <div class="flex flex-wrap items-center justify-between gap-3">
                      <div class="min-w-0 flex-1">
                        <div class="text-sm font-bold text-rose-800">Kh\xF4ng th\u1EC3 d\xF9ng t\u1EC7p n\xE0y</div>
                        <div class="text-xs text-rose-700 mt-0.5">${l(A)}</div>
                      </div>
                      <button type="button" id="btn-mat-change-file" class="mat-secondary-pill-btn">\u0110\u1ED5i file</button>
                    </div>
                  </div>
                `:`
                  <div class="mat-source-card is-ready" data-mat-dropzone="1">
                    <div class="flex flex-wrap sm:flex-nowrap items-center justify-between gap-3">
                      <div class="flex items-center gap-3 min-w-0 flex-1">
                        <span class="${k?"html-app-badge":"mat-type-badge"} px-2.5 py-1 rounded-lg text-xs font-extrabold shrink-0">${l(S)}</span>
                        <div class="min-w-0 flex-1">
                          <div class="text-sm font-extrabold text-ink-navy truncate">${l(x?.name||"T\u1EC7p \u0111\xE3 ch\u1ECDn")}</div>
                          <div id="mat-source-file-status" class="text-xs font-semibold text-ink-muted mt-0.5 tabular-nums">${l(B)}</div>
                        </div>
                      </div>
                      <button type="button" id="btn-mat-change-file" class="mat-secondary-pill-btn shrink-0">\u0110\u1ED5i file</button>
                    </div>
                    <div class="mat-source-progress-track mt-3" aria-hidden="true">
                      <div id="mat-html-progress-bar" class="mat-source-progress-fill" style="width:${Math.max(0,Math.min(100,L))}%"></div>
                    </div>
                    ${E}
                  </div>
                `}
          `}else if(d==="weblink"){const x=rt(e.materialWebUrl);if(e.materialWebConfirmed&&x.valid){const b=e.materialWebPreview,k=String(b?.embedUrl||Zn(x.url)||"").trim(),g=b&&typeof b.embeddable=="boolean"?!!b.embeddable:!!k||!Jn(x.url);let A="";if(e.materialWebPreviewLoading)A=`
                <div class="mat-weblink-card is-loading">
                  <div class="mat-weblink-card-body">
                    <div class="flex items-center gap-3 text-sm font-bold text-ink-navy">
                      <span class="inline-block w-4 h-4 rounded-full border-2 border-cobalt border-t-transparent animate-spin shrink-0"></span>
                      <span>\u0110ang ki\u1EC3m tra b\u1EA3n xem tr\u01B0\u1EDBc trang web...</span>
                    </div>
                    <p class="mat-weblink-card-desc">\u0110ang ki\u1EC3m tra xem trang \u0111\xEDch c\xF3 cho ph\xE9p nh\xFAng tr\u1EF1c ti\u1EBFp ho\u1EB7c c\u1EA7n m\u1EDF \u1EDF tab m\u1EDBi.</p>
                  </div>
                </div>
              `;else if(g||e.materialWebForceIframe){const N=k||x.url;A=`
                <div class="rounded-2xl border border-slate-200 overflow-hidden bg-white">
                  <div class="px-3.5 py-2 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-ink-muted">
                    <span>B\u1EA3n xem tr\u01B0\u1EDBc trang web</span>
                    <div class="flex items-center gap-2 min-w-0">
                      <span class="truncate font-mono">${l(x.host)}</span>
                      ${e.materialWebForceIframe?'<button type="button" id="btn-mat-hide-embed-weblink" class="mat-inline-link-btn text-xs cursor-pointer">Quay l\u1EA1i th\u1EBB link</button>':""}
                    </div>
                  </div>
                  <iframe src="${l(N)}" sandbox="allow-scripts allow-same-origin allow-forms allow-popups" referrerpolicy="no-referrer" allowfullscreen class="w-full h-[320px] sm:h-[360px] bg-white block"></iframe>
                </div>
                <p class="text-xs text-ink-muted">L\u01B0u \xFD: n\u1EBFu khung tr\xEAn b\u1ECB trang \u0111\xEDch ch\u1EB7n hi\u1EC3n th\u1ECB, h\u1ECDc sinh v\u1EABn lu\xF4n m\u1EDF \u0111\u01B0\u1EE3c qua n\xFAt <b>M\u1EDF tab m\u1EDBi</b>.</p>
              `}else A=es({url:x.url,title:e.materialTitle,preview:b,host:x.host,showTryEmbedBtn:!0});h=`
              <div class="space-y-3">
                <div class="mat-source-card is-ready">
                  <div class="flex flex-wrap sm:flex-nowrap items-center justify-between gap-3">
                    <div class="flex items-center gap-3 min-w-0 flex-1">
                      <span class="mat-drive-icon-box shrink-0" aria-hidden="true">${$.globe||$.codeTag}</span>
                      <div class="min-w-0 flex-1">
                        <div class="text-sm font-extrabold text-ink-navy">Link web \xB7 ${l(x.host)}</div>
                        <div class="text-xs font-semibold text-ink-muted truncate mt-0.5">${l(Xn(x.url))} \xB7 \u0110\xE3 nh\u1EADn link \u2713</div>
                      </div>
                    </div>
                    <div class="flex items-center gap-2 shrink-0">
                      <a href="${l(x.url)}" target="_blank" rel="noopener noreferrer" class="mat-secondary-pill-btn">M\u1EDF tab m\u1EDBi \u2197</a>
                      <button type="button" id="btn-mat-edit-weblink" class="mat-secondary-pill-btn">\u0110\u1ED5i link</button>
                    </div>
                  </div>
                </div>
                ${A}
              </div>
            `}else{const k=String(e.materialWebUrl||"").trim()&&!x.valid?x.error:"";h=`
              <div class="mat-drive-entry-card space-y-2.5">
                <div class="flex items-center justify-between gap-2">
                  <label for="mat-web-url-input" class="text-xs sm:text-sm font-bold text-ink-navy inline-flex items-center gap-2">
                    ${$.globe||$.codeTag}
                    <span>Nh\u1EADp link web</span>
                  </label>
                  <button type="button" id="btn-mat-switch-source" class="mat-inline-link-btn text-xs">\u0110\u1ED5i c\xE1ch \u0111\u0103ng</button>
                </div>
                <div class="flex flex-col sm:flex-row gap-2">
                  <input
                    id="mat-web-url-input"
                    type="url"
                    value="${l(e.materialWebUrl||"")}"
                    placeholder="https://example.com/tai-lieu-hoac-bai-hoc"
                    class="flex-1 px-3.5 py-2.5 min-h-[44px] rounded-xl border border-slate-200 bg-white text-sm min-w-0"
                  />
                  <button type="button" id="btn-mat-confirm-weblink" class="btn-cobalt px-4 py-2 min-h-[44px] rounded-xl text-xs font-bold shrink-0 cursor-pointer">X\xE1c nh\u1EADn &amp; xem tr\u01B0\u1EDBc</button>
                </div>
                <div id="mat-web-url-error" role="alert" class="mat-inline-error ${k?"":"hidden"}">${l(k)}</div>
                <p class="text-xs text-ink-muted">D\xE1n \u0111\u01B0\u1EDDng d\u1EABn web b\u1EA5t k\u1EF3 (t\xE0i li\u1EC7u tham kh\u1EA3o, b\xE0i luy\u1EC7n t\u1EADp online, Quizlet, Wordwall...) \u0111\u1EC3 hi\u1EC3n th\u1ECB b\u1EA3n xem tr\u01B0\u1EDBc cho h\u1ECDc sinh.</p>
              </div>
            `}}else if(d==="drive"){const x=qt(e.materialDriveUrl);if(e.materialDriveConfirmed&&x.valid)h=`
              <div class="space-y-1.5">
                <div class="mat-source-card is-ready">
                  <div class="flex flex-wrap sm:flex-nowrap items-center justify-between gap-3">
                    <div class="flex items-center gap-3 min-w-0 flex-1">
                      <span class="mat-drive-icon-box shrink-0" aria-hidden="true">${$.googleDrive}</span>
                      <div class="min-w-0 flex-1">
                        <div class="text-sm font-extrabold text-ink-navy">Link Google Drive</div>
                        <div class="text-xs font-semibold text-ink-muted truncate mt-0.5">${l(Yi(x.url))} \xB7 \u0110\xE3 nh\u1EADn link \u2713</div>
                      </div>
                    </div>
                    <button type="button" id="btn-mat-edit-drive" class="mat-secondary-pill-btn shrink-0">\u0110\u1ED5i link</button>
                  </div>
                </div>
                <p class="text-xs text-ink-muted">Nh\u1EAFc nh\u1ECF: c\u1EA7n \u0111\u1EB7t quy\u1EC1n chia s\u1EBB tr\xEAn Drive l\xE0 <b>"B\u1EA5t k\u1EF3 ai c\xF3 \u0111\u01B0\u1EDDng li\xEAn k\u1EBFt"</b>.</p>
              </div>
            `;else{const k=String(e.materialDriveUrl||"").trim()&&!x.valid?x.error:"";h=`
              <div class="mat-drive-entry-card space-y-2.5">
                <div class="flex items-center justify-between gap-2">
                  <label for="mat-drive-url-input" class="text-xs sm:text-sm font-bold text-ink-navy inline-flex items-center gap-2">
                    ${$.googleDrive}
                    <span>Link Google Drive</span>
                  </label>
                  <button type="button" id="btn-mat-switch-source" class="mat-inline-link-btn text-xs">\u0110\u1ED5i c\xE1ch \u0111\u0103ng</button>
                </div>
                <div class="flex flex-col sm:flex-row gap-2">
                  <input
                    id="mat-drive-url-input"
                    type="url"
                    value="${l(e.materialDriveUrl||"")}"
                    placeholder="https://drive.google.com/file/d/.../view"
                    class="flex-1 px-3.5 py-2.5 min-h-[44px] rounded-xl border border-slate-200 bg-white text-sm min-w-0"
                  />
                  <button type="button" id="btn-mat-confirm-drive" class="btn-cobalt px-4 py-2 min-h-[44px] rounded-xl text-xs font-bold shrink-0 cursor-pointer">X\xE1c nh\u1EADn link</button>
                </div>
                <div id="mat-drive-url-error" role="alert" class="mat-inline-error ${k?"":"hidden"}">${l(k)}</div>
                <p class="text-xs text-ink-muted">Ch\u1EA5p nh\u1EADn link t\u1EEB <code>drive.google.com</code> ho\u1EB7c <code>docs.google.com</code>. C\u1EA7n b\u1EADt quy\u1EC1n chia s\u1EBB <b>"B\u1EA5t k\u1EF3 ai c\xF3 \u0111\u01B0\u1EDDng li\xEAn k\u1EBFt"</b>.</p>
              </div>
            `}}const f=Qa();m=`
          <form id="teacher-upload-material-form" class="mat-step2-form space-y-4 mt-4" novalidate>
            ${h}

            <div>
              <label for="mat-title-input" class="block text-xs sm:text-sm font-bold text-ink-navy mb-1.5">T\xEAn t\xE0i li\u1EC7u</label>
              <input
                id="mat-title-input"
                type="text"
                value="${l(e.materialTitle||"")}"
                placeholder="${d==="html"?"VD: Flashcard T\u1EEB v\u1EF1ng Unit 1":d==="drive"?"VD: T\xE0i li\u1EC7u \xF4n t\u1EADp Unit 5":"Nh\u1EADp t\xEAn t\xE0i li\u1EC7u hi\u1EC3n th\u1ECB cho h\u1ECDc sinh..."}"
                class="w-full px-3.5 py-2.5 min-h-[44px] rounded-xl border border-slate-200 bg-white text-sm"
                required
              />
            </div>

            <div>
              <label for="mat-cat-input" class="block text-xs sm:text-sm font-bold text-ink-navy mb-1.5">Ph\xE2n lo\u1EA1i</label>
              <select id="mat-cat-input" class="w-full px-3.5 py-2.5 min-h-[44px] rounded-xl border border-slate-200 bg-white text-sm">
                ${Zi.map(x=>`<option value="${l(x)}" ${e.materialCategory===x?"selected":""}>${l(x)}</option>`).join("")}
              </select>
            </div>

            <div>
              <span id="mat-class-group-label" class="block text-xs sm:text-sm font-bold text-ink-navy mb-1.5">D\xE0nh cho l\u1EDBp</span>
              ${(()=>{const{groups:x,ungrouped:b}=Es(),k=x.filter(g=>g.classes.length>0),S=g=>{const A=s.includes(g);return`
                    <button
                      type="button"
                      data-mat-class-pick="${l(g)}"
                      aria-pressed="${A?"true":"false"}"
                      class="mat-class-chip ${A?"is-active":""}"
                    >
                      ${l(g)}
                    </button>
                  `};return k.length===0?`
                    <div role="group" aria-labelledby="mat-class-group-label" class="flex flex-wrap gap-2 mob-chip-rail">
                      <button
                        type="button"
                        data-mat-class-pick="ALL"
                        aria-pressed="${r?"true":"false"}"
                        class="mat-class-chip ${r?"is-active":""}"
                      >
                        T\u1EA5t c\u1EA3 l\u1EDBp
                      </button>
                      ${i.map(S).join("")}
                    </div>
                  `:`
                  <div role="group" aria-labelledby="mat-class-group-label" class="mat-class-group-list">
                    <div class="flex flex-wrap gap-2">
                      <button
                        type="button"
                        data-mat-class-pick="ALL"
                        aria-pressed="${r?"true":"false"}"
                        class="mat-class-chip ${r?"is-active":""}"
                      >
                        T\u1EA5t c\u1EA3 l\u1EDBp
                      </button>
                    </div>
                    ${k.map(g=>{const A=g.classes.length>0&&g.classes.every(N=>s.includes(N));return`
                          <div class="mat-class-group-row">
                            <button
                              type="button"
                              data-mat-group-pick="${l(g.id)}"
                              aria-pressed="${A?"true":"false"}"
                              class="mat-class-group-btn ${A?"is-active":""}"
                              title="Ch\u1ECDn ho\u1EB7c b\u1ECF ch\u1ECDn t\u1EA5t c\u1EA3 l\u1EDBp trong th\u01B0 m\u1EE5c ${l(g.name)}"
                            >
                              \u{1F4C1} ${l(g.name)} (${g.classes.length})
                            </button>
                            <div class="mat-class-group-chips flex flex-wrap gap-2">
                              ${g.classes.map(S).join("")}
                            </div>
                          </div>
                        `}).join("")}
                    ${b.length>0?`
                          <div class="mat-class-group-row is-ungrouped">
                            <span class="mat-class-group-label">Kh\xE1c</span>
                            <div class="mat-class-group-chips flex flex-wrap gap-2">
                              ${b.map(S).join("")}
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
                >${l(e.materialNotes||"")}</textarea>
              </div>
            </div>

            <div id="mat-submit-error" role="alert" class="mat-error-banner ${e.materialStepError?"":"hidden"}">${l(e.materialStepError||"")}</div>

            <div class="pt-1 space-y-2.5">
              <button
                type="submit"
                id="mat-submit-btn"
                ${f?"":"disabled"}
                class="btn-cobalt mat-submit-cta w-full py-3 min-h-[46px] rounded-full text-sm font-extrabold inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                ${$.upload}
                <span>${jt?"\u0110ang t\u1EA3i l\xEAn...":"\u0110\u0103ng t\xE0i li\u1EC7u cho h\u1ECDc sinh"}</span>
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
              ${o===1?'<p class="text-xs sm:text-sm text-ink-muted mt-0.5">Ch\u1ECDn c\xE1ch \u0111\u01B0a t\xE0i li\u1EC7u l\xEAn.</p>':""}
            </div>

            <nav class="mat-stepper" aria-label="Ti\u1EBFn tr\xECnh \u0111\u0103ng t\xE0i li\u1EC7u">
              <div class="mat-step-item">
                <span class="mat-step-num ${o===2?"is-done":"is-active"}" aria-hidden="true">${o===2?$.check:"1"}</span>
                <span class="mat-step-label ${o===2?"is-done":"is-active"}">${o===2?l(u):"Ch\u1ECDn c\xE1ch \u0111\u0103ng"}</span>
              </div>
              <div class="mat-step-line ${o===2?"is-done":""}" aria-hidden="true"></div>
              <div class="mat-step-item">
                <span class="mat-step-num ${o===2?"is-active":""}" aria-hidden="true">2</span>
                <span class="mat-step-label ${o===2?"is-active":""}">\u0110i\u1EC1n th\xF4ng tin</span>
              </div>
            </nav>

            ${m}
          </section>

          <section class="surface-panel p-4 sm:p-6 min-w-0" aria-label="Danh s\xE1ch t\xE0i li\u1EC7u \u0111\xE3 \u0111\u0103ng">
            <div class="flex flex-wrap items-center justify-between gap-3 mb-4">
              <h2 class="text-base sm:text-lg font-extrabold text-ink-navy tabular-nums font-display">T\xE0i li\u1EC7u \u0111\xE3 \u0111\u0103ng (${a.length})</h2>
              ${a.length>5?`
                    <div class="w-full sm:w-72">
                      <label for="teacher-mat-search-input" class="sr-only">T\xECm theo t\xEAn t\xE0i li\u1EC7u</label>
                      <input
                        id="teacher-mat-search-input"
                        type="search"
                        value="${l(e.teacherMaterialSearch||"")}"
                        placeholder="T\xECm theo t\xEAn t\xE0i li\u1EC7u..."
                        class="w-full px-3.5 py-2 min-h-[44px] rounded-full border border-slate-200 bg-white text-sm"
                      />
                    </div>
                  `:""}
            </div>
            <div id="teacher-materials-list" class="space-y-3">
              ${Os(a,e.teacherMaterialSearch)}
            </div>
          </section>
        </div>
      `}if(e.teacherTab==="exams")return C.MS_MAI_EXAM_STUDIO&&typeof C.MS_MAI_EXAM_STUDIO.render=="function"?C.MS_MAI_EXAM_STUDIO.render(Ws()):'<div class="surface-panel p-6 text-sm text-ink-muted">\u0110ang t\u1EA3i tr\xECnh qu\u1EA3n l\xFD \u0111\u1EC1 thi...</div>';if(e.teacherTab==="courses"){const a=Array.isArray(e.data?.courses)?e.data.courses:[];if((e.courseSubTab==="editor"?"editor":"list")==="list"){if(e.courseJourneyCourseId=null,e.courseJourneyPreviewMode=!1,e.isLoading)return`
            <div class="cadmin-shell">
              <div class="cadmin-empty-state" role="status" aria-live="polite">
                <div class="html-app-spinner" aria-hidden="true"></div>
                <p class="cadmin-empty-title">\u0110ang t\u1EA3i danh s\xE1ch kh\xF3a h\u1ECDc...</p>
              </div>
            </div>
          `;if(a.length===0)return`
            <div class="cadmin-shell">
              <div class="cadmin-list-header">
                <div class="mob-hide">
                  <h1 class="cadmin-list-title">Kh\xF3a h\u1ECDc hi\u1EC7n c\xF3 (0)</h1>
                  <p class="cadmin-list-sub">T\u1EA1o kh\xF3a h\u1ECDc theo ch\u1EE7 \u0111\u1EC1, g\u1EAFn \u0111\u1EC1 thi t\u1EF1 \u0111\u1ED9ng v\xE0 theo d\xF5i ti\u1EBFn \u0111\u1ED9 h\u1ECDc sinh.</p>
                </div>
                <button type="button" id="btn-header-create-course" class="cadmin-btn-primary">
                  ${$.plus}
                  <span>T\u1EA1o kh\xF3a h\u1ECDc m\u1EDBi</span>
                </button>
              </div>
              <div class="cadmin-empty-state">
                <div class="cadmin-empty-icon" aria-hidden="true">${$.gradCapOutline}</div>
                <h2 class="cadmin-empty-title">Ch\u01B0a c\xF3 kh\xF3a h\u1ECDc n\xE0o</h2>
                <p class="cadmin-empty-desc">Nh\u1EA5n <b>T\u1EA1o kh\xF3a h\u1ECDc m\u1EDBi</b> \u1EDF g\xF3c tr\xEAn \u0111\u1EC3 x\xE2y d\u1EF1ng c\xE1c ch\u1EE7 \u0111\u1EC1 b\xE0i gi\u1EA3ng, t\xE0i li\u1EC7u, \u0111\u1EC1 thi v\xE0 giao cho l\u1EDBp h\u1ECDc.</p>
              </div>
            </div>
          `;const k=a.map(S=>{const g=ge(S),A=cs(g),N=g.status==="published",L=A.selectedClasses.length===0?"T\u1EA5t c\u1EA3 l\u1EDBp":`L\u1EDBp ${A.selectedClasses.join(", ")}`,B=pn.find(E=>E.key===g.gradient)||pn[0],v=g.coverImage?`<img src="${l(g.coverImage)}" alt="${l(g.title)}" />`:$.gradCapOutline;return`
              <article class="cadmin-course-card" data-open-course="${l(g.id)}">
                <div class="cadmin-course-card-top">
                  <div class="cadmin-course-card-icon" style="${g.coverImage?"":`background:${B.css};`}" aria-hidden="true">${v}</div>
                  <div class="cadmin-course-card-body">
                    <h2 class="cadmin-course-card-title">${l(g.title||"Kh\xF3a h\u1ECDc ch\u01B0a \u0111\u1EB7t t\xEAn")}</h2>
                    ${g.subtitle?`<p class="cadmin-course-card-sub">${l(g.subtitle)}</p>`:""}
                  </div>
                </div>
                <div class="cadmin-course-card-meta">
                  <span class="cadmin-status-pill ${N?"is-published":"is-draft"}">${N?"\u0110\xE3 xu\u1EA5t b\u1EA3n":"B\u1EA3n nh\xE1p"}</span>
                  <span class="cadmin-chip is-muted">${l(L)}</span>
                  <span class="cadmin-chip is-muted tabular-nums">${A.totalUnits} ch\u1EE7 \u0111\u1EC1 \xB7 ${A.totalItems} m\u1EE5c</span>
                </div>
                <div class="cadmin-course-card-foot">
                  <span class="tabular-nums font-semibold">${A.studentCount} h\u1ECDc sinh \xB7 Ho\xE0n thi\u1EC7n ${A.doneCount}/5</span>
                  <div class="cadmin-course-card-actions">
                    <button type="button" data-open-course="${l(g.id)}" class="cadmin-btn-soft cadmin-btn-sm">C\xE0i \u0111\u1EB7t</button>
                    <button type="button" data-delete-course="${l(g.id)}" class="cadmin-icon-btn is-danger" aria-label="X\xF3a kh\xF3a h\u1ECDc ${l(g.title)}" title="X\xF3a kh\xF3a h\u1ECDc">
                      ${$.trash}
                    </button>
                  </div>
                </div>
              </article>
            `}).join("");return`
          <div class="cadmin-shell">
            <div class="cadmin-list-header">
              <div>
                <h1 class="cadmin-list-title">Kh\xF3a h\u1ECDc hi\u1EC7n c\xF3 (${a.length})</h1>
                <p class="cadmin-list-sub mob-hide">B\u1EA5m v\xE0o m\u1ED9t kh\xF3a h\u1ECDc \u0111\u1EC3 m\u1EDF trung t\xE2m c\xE0i \u0111\u1EB7t, n\u1ED9i dung v\xE0 ti\u1EBFn \u0111\u1ED9 h\u1ECDc sinh.</p>
              </div>
              <button type="button" id="btn-header-create-course" class="cadmin-btn-primary">
                ${$.plus}
                <span>T\u1EA1o kh\xF3a h\u1ECDc m\u1EDBi</span>
              </button>
            </div>
            <div class="cadmin-course-grid">
              ${k}
            </div>
          </div>
        `}if(!e.courseStudioDraft)if(e.courseEditingId)hn(e.courseEditingId,{silent:!0});else return aa(),"";const s=ge(e.courseStudioDraft);e.courseStudioDraft=s;const o=["hub","topics","topic_detail","item_editor","students","schedule","info","grading","publish","preview"].includes(e.courseStudioView)?e.courseStudioView:"hub",d=cs(s),u=s.status==="published",m=Array.isArray(s.units)?s.units:[],h=Array.isArray(e.data?.exams)?e.data.exams:[];o!=="preview"&&(e.courseJourneyCourseId=null,e.courseJourneyPreviewMode=!1);const f=e.courseFormError?`<div class="mat-error-banner" role="alert">${l(e.courseFormError)}</div>`:"",x=({showBackToHub:k=!1}={})=>`
        <div class="cadmin-top-nav flex-wrap">
          ${k?`<button type="button" data-cadmin-nav="hub" class="cadmin-back-link" aria-label="Quay l\u1EA1i C\xE0i \u0111\u1EB7t kh\xF3a h\u1ECDc">
                  <span>\u2190 C\xE0i \u0111\u1EB7t kh\xF3a h\u1ECDc</span>
                </button>`:""}
          <button type="button" id="btn-course-back-list" class="cadmin-back-link">
            ${$.chevronLeft}
            <span>Danh s\xE1ch kh\xF3a h\u1ECDc</span>
          </button>
        </div>
        ${f}
        <header class="cadmin-hero-card">
          <div class="cadmin-hero-left">
            <div class="cadmin-hero-icon" aria-hidden="true">${s.coverImage?`<img src="${l(s.coverImage)}" alt="${l(s.title||"Logo kh\xF3a h\u1ECDc")}" class="w-full h-full object-cover rounded-[inherit]" />`:$.gradCapOutline}</div>
            <div class="cadmin-hero-meta">
              <span class="cadmin-hero-eyebrow">C\xE0i \u0111\u1EB7t kh\xF3a h\u1ECDc</span>
              <h1 class="cadmin-hero-title">${l(s.title||"Kh\xF3a h\u1ECDc ch\u01B0a \u0111\u1EB7t t\xEAn")}</h1>
              <span class="cadmin-status-pill ${u?"is-published":"is-draft"}">${u?"\u0110\xE3 xu\u1EA5t b\u1EA3n":"B\u1EA3n nh\xE1p"}</span>
            </div>
          </div>
          <div class="cadmin-hero-actions">
            <button type="button" id="btn-cadmin-preview-student" class="cadmin-btn-outline">
              Xem nh\u01B0 h\u1ECDc sinh
            </button>
            ${u?`<button type="button" id="btn-cadmin-toggle-publish" class="cadmin-btn-outline" ${fe?"disabled":""}>${fe?"\u0110ang l\u01B0u...":"Chuy\u1EC3n v\u1EC1 nh\xE1p"}</button>`:`<button type="button" id="btn-cadmin-toggle-publish" class="cadmin-btn-primary ${d.readyToPublish?"":"is-soft"}" ${fe?"disabled":""}>${fe?"\u0110ang l\u01B0u...":"Xu\u1EA5t b\u1EA3n"}</button>`}
          </div>
        </header>
      `;if(o==="preview")return e.courseJourneyCourseId=s.id,e.courseJourneyPreviewMode=!0,`
          <div class="cadmin-shell">
            <div class="cadmin-preview-banner" role="region" aria-label="Ch\u1EBF \u0111\u1ED9 xem tr\u01B0\u1EDBc h\u1ECDc sinh">
              <div class="cadmin-preview-banner-left">
                ${$.eye}
                <span>\u0110ang xem tr\u01B0\u1EDBc v\u1EDBi t\u01B0 c\xE1ch H\u1ECDc sinh \xB7 <strong>${l(s.title||"Kh\xF3a h\u1ECDc")}</strong></span>
              </div>
              <button type="button" id="btn-cadmin-exit-preview" class="cadmin-preview-banner-btn">
                ${$.chevronLeft}
                <span>Quay l\u1EA1i C\xE0i \u0111\u1EB7t kh\xF3a h\u1ECDc</span>
              </button>
            </div>
            ${us(s)}
          </div>
        `;if(o==="hub"||o==="schedule"){const k=d.selectedClasses.length===0?"T\u1EA5t c\u1EA3 l\u1EDBp":`L\u1EDBp ${d.selectedClasses.join(", ")}`,S=d.remaining===0?"\u0110\xE3 s\u1EB5n s\xE0ng xu\u1EA5t b\u1EA3n cho h\u1ECDc sinh!":`C\xF2n ${d.remaining} m\u1EE5c c\u1EA7n ho\xE0n t\u1EA5t \u0111\u1EC3 xu\u1EA5t b\u1EA3n cho h\u1ECDc sinh`;return`
          <div class="cadmin-shell">
            ${x()}

            <section class="cadmin-checklist-banner ${d.remaining===0?"is-ready":""}" aria-label="Ti\u1EBFn \u0111\u1ED9 ho\xE0n thi\u1EC7n kh\xF3a h\u1ECDc">
              <div class="cadmin-checklist-top">
                <span class="cadmin-checklist-text">${l(S)}</span>
                <span class="cadmin-checklist-count tabular-nums">${d.doneCount}/5</span>
              </div>
              <div class="cadmin-checklist-track" role="progressbar" aria-valuenow="${d.pct}" aria-valuemin="0" aria-valuemax="100">
                <div class="cadmin-checklist-fill" style="width:${d.pct}%"></div>
              </div>
            </section>

            <div class="cadmin-hub-grid">
              <button type="button" class="cadmin-hub-card" data-cadmin-nav="info">
                <span class="cadmin-hub-icon is-rose" aria-hidden="true">${$.doc}</span>
                <span class="cadmin-hub-body">
                  <span class="cadmin-hub-title block">Th\xF4ng tin kh\xF3a h\u1ECDc</span>
                  <span class="cadmin-hub-sub block">T\xEAn, m\xF4 t\u1EA3, gi\xE1o vi\xEAn, \u1EA3nh b\xECa</span>
                </span>
                <span class="cadmin-hub-right">
                  <span class="cadmin-status-pill ${d.items.info.cls}">${d.items.info.label}</span>
                  <span class="cadmin-chevron" aria-hidden="true">${$.chevronRight}</span>
                </span>
              </button>

              <button type="button" class="cadmin-hub-card" data-cadmin-nav="students">
                <span class="cadmin-hub-icon is-mint" aria-hidden="true">${$.users}</span>
                <span class="cadmin-hub-body">
                  <span class="cadmin-hub-title block">L\u1EDBp &amp; h\u1ECDc sinh</span>
                  <span class="cadmin-hub-sub block">${l(k)} \xB7 ${d.studentCount} h\u1ECDc sinh</span>
                </span>
                <span class="cadmin-hub-right">
                  <span class="cadmin-status-pill ${d.items.students.cls}">${d.items.students.label}</span>
                  <span class="cadmin-chevron" aria-hidden="true">${$.chevronRight}</span>
                </span>
              </button>

              <button type="button" class="cadmin-hub-card" data-cadmin-nav="topics">
                <span class="cadmin-hub-icon is-amber" aria-hidden="true">${$.bookOpen}</span>
                <span class="cadmin-hub-body">
                  <span class="cadmin-hub-title block">N\u1ED9i dung kh\xF3a h\u1ECDc</span>
                  <span class="cadmin-hub-sub block">${d.totalUnits} ch\u1EE7 \u0111\u1EC1 \xB7 ${d.totalItems} m\u1EE5c: b\xE0i gi\u1EA3ng, t\xE0i li\u1EC7u, \u0111\u1EC1 thi, li\xEAn k\u1EBFt</span>
                </span>
                <span class="cadmin-hub-right">
                  <span class="cadmin-status-pill ${d.items.content.cls}">${d.items.content.label}</span>
                  <span class="cadmin-chevron" aria-hidden="true">${$.chevronRight}</span>
                </span>
              </button>

              <button type="button" class="cadmin-hub-card" data-cadmin-nav="grading">
                <span class="cadmin-hub-icon is-violet" aria-hidden="true">${$.starOutline}</span>
                <span class="cadmin-hub-body">
                  <span class="cadmin-hub-title block">Ch\u1EA5m \u0111i\u1EC3m &amp; quy \u0111\u1ECBnh</span>
                  <span class="cadmin-hub-sub block">Thang \u0111i\u1EC3m, s\u1ED1 l\u1EA7n l\xE0m b\xE0i, h\u1EA1n n\u1ED9p m\u1EB7c \u0111\u1ECBnh</span>
                </span>
                <span class="cadmin-hub-right">
                  <span class="cadmin-status-pill ${d.items.grading.cls}">${d.items.grading.label}</span>
                  <span class="cadmin-chevron" aria-hidden="true">${$.chevronRight}</span>
                </span>
              </button>

              <button type="button" class="cadmin-hub-card" data-cadmin-nav="publish">
                <span class="cadmin-hub-icon is-slate" aria-hidden="true">${$.bookmark}</span>
                <span class="cadmin-hub-body">
                  <span class="cadmin-hub-title block">Xu\u1EA5t b\u1EA3n &amp; hi\u1EC3n th\u1ECB</span>
                  <span class="cadmin-hub-sub block">Ch\u1ECDn th\u1EDDi \u0111i\u1EC3m m\u1EDF cho h\u1ECDc sinh, xem th\u1EED</span>
                </span>
                <span class="cadmin-hub-right">
                  <span class="cadmin-status-pill ${d.items.publish.cls}">${d.items.publish.label}</span>
                  <span class="cadmin-chevron" aria-hidden="true">${$.chevronRight}</span>
                </span>
              </button>
            </div>
          </div>
        `}if(o==="topics"){const k=m.length===0?`
              <div class="cadmin-empty-state">
                <div class="cadmin-empty-icon" aria-hidden="true">${$.bookOpen}</div>
                <h2 class="cadmin-empty-title">Ch\u01B0a c\xF3 ch\u1EE7 \u0111\u1EC1 n\xE0o</h2>
                <p class="cadmin-empty-desc">Nh\u1EA5n "+ Th\xEAm ch\u1EE7 \u0111\u1EC1" \u0111\u1EC3 t\u1EA1o UNIT \u0111\u1EA7u ti\xEAn cho kh\xF3a h\u1ECDc.</p>
              </div>
            `:m.map((S,g)=>{const A=Array.isArray(S.items)?S.items:[],N={lecture:0,document:0,exam:0,link:0};A.forEach(v=>{N[v.type]=(N[v.type]||0)+1});let L="";if(A.length===0)L='<span class="cadmin-chip is-muted">M\u1EDBi t\u1EA1o</span>';else{const v=[];N.lecture>0&&v.push(`<span class="cadmin-chip is-lecture">${N.lecture} b\xE0i gi\u1EA3ng</span>`),N.document>0&&v.push(`<span class="cadmin-chip is-document">${N.document} t\xE0i li\u1EC7u</span>`),N.exam>0&&v.push(`<span class="cadmin-chip is-exam">${N.exam} \u0111\u1EC1 thi</span>`),N.link>0&&v.push(`<span class="cadmin-chip is-link">${N.link} li\xEAn k\u1EBFt</span>`),L=v.join("")}const B=S.visible!==!1;return`
                    <div
                      class="cadmin-topic-card"
                      draggable="true"
                      data-topic-idx="${g}"
                      data-open-topic="${g}"
                    >
                      <button
                        type="button"
                        class="cadmin-drag-handle"
                        data-topic-drag-handle="${g}"
                        aria-label="K\xE9o \u0111\u1ED5i th\u1EE9 t\u1EF1 ${l(S.title)}"
                        title="K\xE9o ho\u1EB7c d\xF9ng ph\xEDm m\u0169i t\xEAn l\xEAn/xu\u1ED1ng \u0111\u1EC3 \u0111\u1ED5i th\u1EE9 t\u1EF1"
                      >${$.gripDots}</button>
                      <div class="cadmin-topic-num" aria-hidden="true">${g+1}</div>
                      <div class="cadmin-topic-main">
                        <h2 class="cadmin-topic-title">${l(S.title)}</h2>
                        <div class="cadmin-topic-count">${A.length>0?`${A.length} m\u1EE5c`:"Ch\u01B0a c\xF3 m\u1EE5c n\xE0o"}</div>
                        <div class="cadmin-chip-row">${L}</div>
                      </div>
                      <div class="cadmin-topic-right">
                        <div class="cadmin-vis-wrap">
                          <span class="cadmin-vis-label">Hi\u1EC3n th\u1ECB v\u1EDBi h\u1ECDc sinh</span>
                          <button
                            type="button"
                            role="switch"
                            aria-checked="${B?"true":"false"}"
                            aria-label="Hi\u1EC3n th\u1ECB ${l(S.title)} v\u1EDBi h\u1ECDc sinh"
                            data-topic-visible-toggle="${g}"
                            class="cadmin-toggle ${B?"is-on":""}"
                          >
                            <span class="cadmin-toggle-knob"></span>
                          </button>
                        </div>
                        <div class="cadmin-move-group" role="group" aria-label="\u0110\u1ED5i th\u1EE9 t\u1EF1 ${l(S.title)}">
                          <button
                            type="button"
                            class="cadmin-move-btn"
                            data-move-topic-up="${g}"
                            ${g===0?"disabled":""}
                            aria-label="Chuy\u1EC3n ${l(S.title)} l\xEAn tr\xEAn"
                            title="Chuy\u1EC3n l\xEAn tr\xEAn"
                          >${$.chevronUp}</button>
                          <button
                            type="button"
                            class="cadmin-move-btn"
                            data-move-topic-down="${g}"
                            ${g===m.length-1?"disabled":""}
                            aria-label="Chuy\u1EC3n ${l(S.title)} xu\u1ED1ng d\u01B0\u1EDBi"
                            title="Chuy\u1EC3n xu\u1ED1ng d\u01B0\u1EDBi"
                          >${$.chevronDown}</button>
                        </div>
                        <span class="cadmin-chevron" aria-hidden="true">${$.chevronRight}</span>
                      </div>
                    </div>
                  `}).join("");return`
          <div class="cadmin-shell">
            ${f}
            <nav class="cadmin-breadcrumb-bar" aria-label="\u0110\u01B0\u1EDDng d\u1EABn">
              <button type="button" class="cadmin-back-circle" data-cadmin-nav="hub" aria-label="Quay l\u1EA1i C\xE0i \u0111\u1EB7t kh\xF3a h\u1ECDc">
                ${$.chevronLeft}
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
                <p class="cadmin-page-sub">${m.length} ch\u1EE7 \u0111\u1EC1 \xB7 ${d.totalItems} m\u1EE5c.<span class="mob-hide"> B\u1EA5m v\xE0o m\u1ED9t ch\u1EE7 \u0111\u1EC1 \u0111\u1EC3 xem v\xE0 s\u1EEDa c\xE1c m\u1EE5c b\xEAn trong.</span></p>
              </div>
              <div class="cadmin-head-actions">
                <button type="button" id="btn-cadmin-add-topic" class="cadmin-btn-primary">
                  ${$.plus}
                  <span>Th\xEAm ch\u1EE7 \u0111\u1EC1</span>
                </button>
              </div>
            </div>

            <div class="cadmin-topic-list">
              ${k}
            </div>
          </div>
        `}if(o==="topic_detail"){const k=Math.max(0,Math.min(Number.isInteger(e.courseStudioTopicIdx)?e.courseStudioTopicIdx:0,Math.max(0,m.length-1)));e.courseStudioTopicIdx=k;const S=m[k];if(!S)return e.courseStudioView="topics","";const g=Array.isArray(S.items)?S.items:[],A={all:g.length,lecture:0,document:0,exam:0,link:0};g.forEach(E=>{A[E.type]=(A[E.type]||0)+1});const N=["all","lecture","document","exam","link"].includes(e.courseStudioItemTypeFilter)?e.courseStudioItemTypeFilter:"all",L=g.map((E,w)=>({item:E,origIdx:w})).filter(({item:E})=>N==="all"||E.type===N),B=e.courseStudioRenamingTopic?`
            <div class="cadmin-rename-row">
              <label for="cadmin-rename-topic-input" class="sr-only">\u0110\u1ED5i t\xEAn ch\u1EE7 \u0111\u1EC1</label>
              <input id="cadmin-rename-topic-input" type="text" class="cadmin-input" value="${l(S.title)}" placeholder="VD: UNIT 1" />
              <button type="button" id="btn-cadmin-rename-topic-save" class="cadmin-btn-primary cadmin-btn-sm">L\u01B0u t\xEAn</button>
              <button type="button" id="btn-cadmin-rename-topic-cancel" class="cadmin-btn-outline cadmin-btn-sm">H\u1EE7y</button>
            </div>
          `:"",v=L.length===0?`
              <div class="cadmin-empty-state">
                <div class="cadmin-empty-icon" aria-hidden="true">${$.bookOpen}</div>
                <h2 class="cadmin-empty-title">${g.length===0?"Ch\u1EE7 \u0111\u1EC1 ch\u01B0a c\xF3 m\u1EE5c n\xE0o":"Kh\xF4ng c\xF3 m\u1EE5c n\xE0o thu\u1ED9c b\u1ED9 l\u1ECDc n\xE0y"}</h2>
                <p class="cadmin-empty-desc">Nh\u1EA5n "+ Th\xEAm m\u1EE5c" \u0111\u1EC3 b\u1ED5 sung b\xE0i gi\u1EA3ng, t\xE0i li\u1EC7u, \u0111\u1EC1 thi ho\u1EB7c li\xEAn k\u1EBFt h\u1ECDc t\u1EADp.</p>
                <button type="button" id="btn-cadmin-empty-add-item" class="cadmin-btn-primary cadmin-btn-sm">
                  ${$.plus}
                  <span>Th\xEAm m\u1EE5c</span>
                </button>
              </div>
            `:L.map(({item:E,origIdx:w},D)=>{const M=Ja(E),H=E.visible===!1?" \xB7 \u0110ang \u1EA9n":"",W=D>0?L[D-1].origIdx:-1,V=D<L.length-1?L[D+1].origIdx:-1;return`
                    <div
                      class="cadmin-item-card ${E.visible===!1?"is-hidden-item":""}"
                      draggable="true"
                      data-item-orig-idx="${w}"
                    >
                      <button
                        type="button"
                        class="cadmin-drag-handle"
                        data-item-drag-handle="${k}:${w}"
                        aria-label="K\xE9o \u0111\u1ED5i th\u1EE9 t\u1EF1 ${l(E.title)}"
                        title="K\xE9o ho\u1EB7c ph\xEDm m\u0169i t\xEAn l\xEAn/xu\u1ED1ng \u0111\u1EC3 \u0111\u1ED5i th\u1EE9 t\u1EF1"
                      >${$.gripDots}</button>
                      <div class="cadmin-item-icon is-${l(E.type)}" aria-hidden="true">
                        ${Xa(E.type)}
                      </div>
                      <div class="cadmin-item-main" data-edit-topic-item="${w}">
                        <h3 class="cadmin-item-title">${l(E.title)}</h3>
                        <div class="cadmin-item-meta">${l(M+H)}</div>
                      </div>
                      <div class="cadmin-item-right">
                        <span class="cadmin-chip is-${l(E.type)}">${l(mn(E.type))}</span>
                        <div class="cadmin-move-group" role="group" aria-label="\u0110\u1ED5i th\u1EE9 t\u1EF1 ${l(E.title)}">
                          <button
                            type="button"
                            class="cadmin-move-btn"
                            data-move-item-up="${k}:${w}:${W}"
                            ${W<0?"disabled":""}
                            aria-label="Chuy\u1EC3n ${l(E.title)} l\xEAn tr\xEAn"
                            title="Chuy\u1EC3n l\xEAn tr\xEAn"
                          >${$.chevronUp}</button>
                          <button
                            type="button"
                            class="cadmin-move-btn"
                            data-move-item-down="${k}:${w}:${V}"
                            ${V<0?"disabled":""}
                            aria-label="Chuy\u1EC3n ${l(E.title)} xu\u1ED1ng d\u01B0\u1EDBi"
                            title="Chuy\u1EC3n xu\u1ED1ng d\u01B0\u1EDBi"
                          >${$.chevronDown}</button>
                        </div>
                        <div class="cadmin-item-actions">
                          <button
                            type="button"
                            class="cadmin-icon-btn"
                            data-edit-topic-item="${w}"
                            aria-label="Ch\u1EC9nh s\u1EEDa ${l(E.title)}"
                            title="Ch\u1EC9nh s\u1EEDa m\u1EE5c"
                          >${$.editPen}</button>
                          <button
                            type="button"
                            class="cadmin-icon-btn is-danger"
                            data-delete-topic-item="${w}"
                            aria-label="X\xF3a ${l(E.title)}"
                            title="X\xF3a m\u1EE5c"
                          >${$.trash}</button>
                        </div>
                      </div>
                    </div>
                  `}).join("");return`
          <div class="cadmin-shell">
            ${f}
            <nav class="cadmin-breadcrumb-bar" aria-label="\u0110\u01B0\u1EDDng d\u1EABn">
              <button type="button" class="cadmin-back-circle" data-cadmin-nav="topics" aria-label="Quay l\u1EA1i N\u1ED9i dung kh\xF3a h\u1ECDc">
                ${$.chevronLeft}
              </button>
              <div class="cadmin-breadcrumbs">
                <button type="button" class="cadmin-crumb-btn" data-cadmin-nav="hub">C\xE0i \u0111\u1EB7t kh\xF3a h\u1ECDc</button>
                <span class="cadmin-crumb-sep" aria-hidden="true">\u203A</span>
                <button type="button" class="cadmin-crumb-btn" data-cadmin-nav="topics">N\u1ED9i dung kh\xF3a h\u1ECDc</button>
                <span class="cadmin-crumb-sep" aria-hidden="true">\u203A</span>
                <span class="cadmin-crumb-current">${l(S.title)}</span>
              </div>
            </nav>

            <div class="cadmin-page-head">
              <div class="cadmin-page-head-left">
                <h1 class="cadmin-page-title">${l(S.title)}</h1>
                <p class="cadmin-page-sub">${g.length} m\u1EE5c \xB7 k\xE9o \u22EE\u22EE ho\u1EB7c b\u1EA5m \u2191\u2193 \u0111\u1EC3 \u0111\u1ED5i th\u1EE9 t\u1EF1</p>
              </div>
              <div class="cadmin-head-actions">
                <button type="button" id="btn-cadmin-rename-topic" class="cadmin-btn-outline">
                  ${$.editPen}
                  <span>\u0110\u1ED5i t\xEAn ch\u1EE7 \u0111\u1EC1</span>
                </button>
                <button type="button" id="btn-cadmin-add-item" class="cadmin-btn-primary">
                  ${$.plus}
                  <span>Th\xEAm m\u1EE5c</span>
                </button>
              </div>
            </div>

            ${B}

            <div class="cadmin-filter-bar mob-chip-rail" role="group" aria-label="L\u1ECDc theo lo\u1EA1i m\u1EE5c">
              <button type="button" data-cadmin-item-filter="all" class="cadmin-filter-pill ${N==="all"?"is-active":""}">T\u1EA5t c\u1EA3 ${A.all}</button>
              <button type="button" data-cadmin-item-filter="lecture" class="cadmin-filter-pill ${N==="lecture"?"is-active":""}">B\xE0i gi\u1EA3ng ${A.lecture}</button>
              <button type="button" data-cadmin-item-filter="document" class="cadmin-filter-pill ${N==="document"?"is-active":""}">T\xE0i li\u1EC7u ${A.document}</button>
              <button type="button" data-cadmin-item-filter="exam" class="cadmin-filter-pill ${N==="exam"?"is-active":""}">\u0110\u1EC1 thi ${A.exam}</button>
              <button type="button" data-cadmin-item-filter="link" class="cadmin-filter-pill ${N==="link"?"is-active":""}">Li\xEAn k\u1EBFt ${A.link}</button>
            </div>

            <div class="cadmin-item-list">
              ${v}
            </div>
          </div>
        `}if(o==="item_editor"){const k=e.courseStudioSelectedUnitIdx,S=m[k]||m[0],g=e.courseStudioItemDraft;if(!S||!g)return e.courseStudioView="topic_detail","";const A=[1,2,3,4].includes(e.courseStudioEditorStep)?e.courseStudioEditorStep:1,N=g.type||"lecture",L=mn(N),B=String(g.title||"").trim()||"Ch\u01B0a \u0111\u1EB7t t\xEAn m\u1EE5c",v=Ja(g),w={exam:"N\u1ED9i dung \u0111\u1EC1 thi",lecture:"N\u1ED9i dung b\xE0i gi\u1EA3ng",document:"N\u1ED9i dung t\xE0i li\u1EC7u",link:"N\u1ED9i dung li\xEAn k\u1EBFt"}[N]||"N\u1ED9i dung m\u1EE5c h\u1ECDc",D=os(g),M=`${g.visible!==!1?"Hi\u1EC3n th\u1ECB":"\u0110ang \u1EA9n"} \xB7 ${g.required!==!1?"B\u1EAFt bu\u1ED9c":"T\u1EF1 ch\u1ECDn"}`,H=N==="exam"?`
              <div class="cadmin-field">
                <label for="cadmin-item-exam-select" class="cadmin-field-label">Ch\u1ECDn \u0111\u1EC1 thi t\u1EEB ng\xE2n h\xE0ng \u0111\u1EC1</label>
                <select id="cadmin-item-exam-select" class="cadmin-select">
                  <option value="">-- Ch\u1ECDn \u0111\u1EC1 thi li\xEAn k\u1EBFt --</option>
                  ${h.map(W=>`<option value="${l(W.id)}" ${g.examId===W.id?"selected":""}>${l(W.title)} (${(W.questions||[]).length} c\xE2u \xB7 ${W.durationMinutes||40} ph\xFAt)</option>`).join("")}
                </select>
                <p class="cadmin-field-hint">Ch\u1ECDn \u0111\u1EC1 thi s\u1EBD t\u1EF1 \u0111\u1ED9ng \u0111i\u1EC1n s\u1ED1 c\xE2u h\u1ECFi v\xE0 th\u1EDDi gian l\xE0m b\xE0i.</p>
              </div>
              <div class="cadmin-field-grid">
                <div class="cadmin-field">
                  <label for="cadmin-item-questions" class="cadmin-field-label">S\u1ED1 c\xE2u h\u1ECFi</label>
                  <input id="cadmin-item-questions" type="number" min="0" max="300" class="cadmin-input tabular-nums" value="${l(g.questionCount||"")}" placeholder="44" />
                </div>
                <div class="cadmin-field">
                  <label for="cadmin-item-duration" class="cadmin-field-label">Th\u1EDDi gian l\xE0m b\xE0i</label>
                  <input id="cadmin-item-duration" type="text" class="cadmin-input" value="${l(g.duration)}" placeholder="40 ph\xFAt" />
                </div>
              </div>
              <div class="cadmin-field">
                <label for="cadmin-item-content" class="cadmin-field-label">H\u01B0\u1EDBng d\u1EABn l\xE0m b\xE0i (tu\u1EF3 ch\u1ECDn)</label>
                <textarea id="cadmin-item-content" class="cadmin-textarea" rows="3" placeholder="L\u01B0u \xFD cho h\u1ECDc sinh tr\u01B0\u1EDBc khi v\xE0o ph\xF2ng thi...">${l(g.rawContent)}</textarea>
              </div>
            `:`
              <div class="cadmin-field-grid">
                <div class="cadmin-field">
                  <label for="cadmin-item-duration" class="cadmin-field-label">Th\u1EDDi l\u01B0\u1EE3ng d\u1EF1 ki\u1EBFn</label>
                  <input id="cadmin-item-duration" type="text" class="cadmin-input" value="${l(g.duration)}" placeholder="15 ph\xFAt" />
                </div>
                <div class="cadmin-field">
                  <label for="cadmin-item-url" class="cadmin-field-label">\u0110\u01B0\u1EDDng d\u1EABn URL / Google Drive</label>
                  <input id="cadmin-item-url" type="url" class="cadmin-input" value="${l(g.url)}" placeholder="https://..." />
                </div>
              </div>
              <div class="cadmin-field">
                <label for="cadmin-item-content" class="cadmin-field-label">N\u1ED9i dung / Ghi ch\xFA cho h\u1ECDc sinh</label>
                <textarea id="cadmin-item-content" class="cadmin-textarea" rows="3" placeholder="Nh\u1EADp n\u1ED9i dung b\xE0i gi\u1EA3ng, t\xF3m t\u1EAFt ng\u1EEF ph\xE1p ho\u1EB7c h\u01B0\u1EDBng d\u1EABn...">${l(g.rawContent)}</textarea>
              </div>
              <div class="cadmin-upload-box">
                <div class="cadmin-upload-info">
                  ${g.attachment?.url?`<strong>${l(g.attachment.name||"T\u1EC7p \u0111\xEDnh k\xE8m")}</strong><span>${l(g.attachment.fileType||"FILE")}${g.attachment.fileSize?` \xB7 ${l(g.attachment.fileSize)}`:""}</span>`:"<strong>\u0110\xEDnh k\xE8m t\u1EC7p, Video MP4 ho\u1EB7c \u1EE9ng d\u1EE5ng HTML/ZIP</strong><span>H\u1ED7 tr\u1EE3 PDF, Word, Video MP4, Audio, \u1EA2nh, ho\u1EB7c g\xF3i HTML t\u01B0\u01A1ng t\xE1c (t\u1ED1i \u0111a 15 MB).</span>"}
                </div>
                <div class="flex items-center gap-2 flex-wrap">
                  <input id="cadmin-item-file-input" type="file" accept=".pdf,.doc,.docx,.mp3,.wav,.m4a,.mp4,.webm,.mov,video/mp4,video/webm,video/quicktime,.png,.jpg,.jpeg,.webp,.gif,.html,.htm,.zip,.txt" class="hidden" />
                  <button type="button" id="btn-cadmin-item-upload" class="cadmin-btn-outline cadmin-btn-sm" ${Pt?"disabled":""}>
                    ${$.upload}
                    <span>${Pt?"\u0110ang t\u1EA3i...":"T\u1EA3i t\u1EC7p l\xEAn"}</span>
                  </button>
                  ${g.attachment?.url?'<button type="button" id="btn-cadmin-item-remove-att" class="cadmin-btn-outline cadmin-btn-danger cadmin-btn-sm">G\u1EE1 t\u1EC7p</button>':""}
                </div>
              </div>
            `;return`
          <div class="cadmin-shell">
            ${f}
            <nav class="cadmin-breadcrumb-bar" aria-label="\u0110\u01B0\u1EDDng d\u1EABn">
              <button type="button" class="cadmin-back-circle" id="btn-cadmin-editor-back" aria-label="Quay l\u1EA1i ${l(S.title)}">
                ${$.chevronLeft}
              </button>
              <div class="cadmin-breadcrumbs">
                <button type="button" class="cadmin-crumb-btn" data-cadmin-nav="hub">C\xE0i \u0111\u1EB7t kh\xF3a h\u1ECDc</button>
                <span class="cadmin-crumb-sep" aria-hidden="true">\u203A</span>
                <button type="button" class="cadmin-crumb-btn" data-cadmin-nav="topics">N\u1ED9i dung kh\xF3a h\u1ECDc</button>
                <span class="cadmin-crumb-sep" aria-hidden="true">\u203A</span>
                <button type="button" class="cadmin-crumb-btn" data-cadmin-nav="topic_detail">${l(S.title)}</button>
                <span class="cadmin-crumb-sep" aria-hidden="true">\u203A</span>
                <span id="cadmin-crumb-item-title" class="cadmin-crumb-current">${l(B)}</span>
              </div>
            </nav>

            <div class="cadmin-preview-block">
              <div class="cadmin-preview-label">XEM TR\u01AF\u1EDAC (H\u1ECCC SINH S\u1EBC TH\u1EA4Y)</div>
              <div class="cadmin-preview-card" aria-live="polite">
                <span class="cadmin-drag-handle" aria-hidden="true">${$.gripDots}</span>
                <div id="cadmin-preview-icon" class="cadmin-item-icon is-${l(N)}" aria-hidden="true">
                  ${Xa(N)}
                </div>
                <div class="cadmin-item-main" style="cursor:default;">
                  <h2 id="cadmin-preview-title" class="cadmin-item-title">${l(B)}</h2>
                  <div id="cadmin-preview-meta" class="cadmin-item-meta">${l(v)}</div>
                </div>
                <span id="cadmin-preview-badge" class="cadmin-chip is-${l(N)}">${l(L)}</span>
              </div>
            </div>

            <div class="cadmin-step-list">
              <!-- Step 1 -->
              <section class="cadmin-step-card ${A===1?"is-open":""}">
                <button type="button" class="cadmin-step-head" data-cadmin-step="1" aria-expanded="${A===1}">
                  <span class="cadmin-step-num" aria-hidden="true">1</span>
                  <span class="cadmin-step-title">Th\xF4ng tin c\u01A1 b\u1EA3n</span>
                  <span id="cadmin-step1-summary" class="cadmin-step-summary">${l(L)} \xB7 ${l(B)}</span>
                  <span class="cadmin-step-chev" aria-hidden="true">${$.chevronDown}</span>
                </button>
                <div class="cadmin-step-body">
                  <div class="cadmin-field">
                    <span class="cadmin-field-label">Lo\u1EA1i m\u1EE5c</span>
                    <div class="cadmin-seg-control" role="group" aria-label="Lo\u1EA1i m\u1EE5c">
                      <button type="button" data-cadmin-item-type="lecture" class="cadmin-seg-btn ${N==="lecture"?"is-active":""}">B\xE0i gi\u1EA3ng</button>
                      <button type="button" data-cadmin-item-type="document" class="cadmin-seg-btn ${N==="document"?"is-active":""}">T\xE0i li\u1EC7u</button>
                      <button type="button" data-cadmin-item-type="exam" class="cadmin-seg-btn ${N==="exam"?"is-active":""}">\u0110\u1EC1 thi</button>
                      <button type="button" data-cadmin-item-type="link" class="cadmin-seg-btn ${N==="link"?"is-active":""}">Li\xEAn k\u1EBFt</button>
                    </div>
                  </div>
                  <div class="cadmin-field">
                    <label for="cadmin-item-title" class="cadmin-field-label">T\xEAn m\u1EE5c</label>
                    <input id="cadmin-item-title" type="text" class="cadmin-input" value="${l(g.title)}" placeholder="VD: E12 UNIT 1 EXERCISE" />
                  </div>
                </div>
              </section>

              <!-- Step 2 -->
              <section class="cadmin-step-card ${A===2?"is-open":""}">
                <button type="button" class="cadmin-step-head" data-cadmin-step="2" aria-expanded="${A===2}">
                  <span class="cadmin-step-num" aria-hidden="true">2</span>
                  <span class="cadmin-step-title">${l(w)}</span>
                  <span id="cadmin-step2-summary" class="cadmin-step-summary">${l(v)}</span>
                  <span class="cadmin-step-chev" aria-hidden="true">${$.chevronDown}</span>
                </button>
                <div class="cadmin-step-body">
                  ${H}
                </div>
              </section>

              <!-- Step 3 -->
              <section class="cadmin-step-card ${A===3?"is-open":""}">
                <button type="button" class="cadmin-step-head" data-cadmin-step="3" aria-expanded="${A===3}">
                  <span class="cadmin-step-num" aria-hidden="true">3</span>
                  <span class="cadmin-step-title">H\u1EA1n n\u1ED9p &amp; s\u1ED1 l\u1EA7n l\xE0m b\xE0i</span>
                  <span id="cadmin-step3-summary" class="cadmin-step-summary">${l(D)}</span>
                  <span class="cadmin-step-chev" aria-hidden="true">${$.chevronDown}</span>
                </button>
                <div class="cadmin-step-body">
                  <div class="cadmin-field-grid">
                    <div class="cadmin-field">
                      <label for="cadmin-item-due" class="cadmin-field-label">H\u1EA1n n\u1ED9p</label>
                      <input id="cadmin-item-due" type="text" class="cadmin-input" value="${l(g.dueDate)}" placeholder="22/11/2026 \xB7 23:59" />
                      <p class="cadmin-field-hint">\u0110\u1ECBnh d\u1EA1ng g\u1EE3i \xFD: DD/MM/YYYY \xB7 HH:mm (\u0111\u1EC3 tr\u1ED1ng n\u1EBFu kh\xF4ng gi\u1EDBi h\u1EA1n).</p>
                    </div>
                    <div class="cadmin-field">
                      <label for="cadmin-item-attempts" class="cadmin-field-label">S\u1ED1 l\u1EA7n l\xE0m t\u1ED1i \u0111a</label>
                      <input id="cadmin-item-attempts" type="number" min="0" max="50" class="cadmin-input tabular-nums" value="${l(g.maxAttempts??"")}" placeholder="2" />
                      <p class="cadmin-field-hint">Nh\u1EADp 0 n\u1EBFu cho ph\xE9p h\u1ECDc sinh l\xE0m l\u1EA1i kh\xF4ng gi\u1EDBi h\u1EA1n.</p>
                    </div>
                  </div>
                </div>
              </section>

              <!-- Step 4 -->
              <section class="cadmin-step-card ${A===4?"is-open":""}">
                <button type="button" class="cadmin-step-head" data-cadmin-step="4" aria-expanded="${A===4}">
                  <span class="cadmin-step-num" aria-hidden="true">4</span>
                  <span class="cadmin-step-title">Hi\u1EC3n th\u1ECB &amp; y\xEAu c\u1EA7u</span>
                  <span id="cadmin-step4-summary" class="cadmin-step-summary">${l(M)}</span>
                  <span class="cadmin-step-chev" aria-hidden="true">${$.chevronDown}</span>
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
                      aria-checked="${g.visible!==!1?"true":"false"}"
                      aria-label="Hi\u1EC3n th\u1ECB v\u1EDBi h\u1ECDc sinh"
                      class="cadmin-toggle ${g.visible!==!1?"is-on":""}"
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
                      aria-checked="${g.required!==!1?"true":"false"}"
                      aria-label="B\u1EAFt bu\u1ED9c ho\xE0n th\xE0nh"
                      class="cadmin-toggle ${g.required!==!1?"is-on":""}"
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
        `}if(o==="students"){const k=na(s),{visibleRows:S,needsRemindRows:g,classOptions:A,activeClassFilter:N,kpi:L}=k,B=!!e.courseStudioProgressNeedsRemindOnly,v=A.length>1?`
              <select id="cadmin-progress-class-select" class="cadmin-table-select" aria-label="L\u1ECDc theo l\u1EDBp">
                <option value="ALL" ${N==="ALL"?"selected":""}>T\u1EA5t c\u1EA3 l\u1EDBp</option>
                ${A.map(w=>`<option value="${l(w)}" ${N.toUpperCase()===w.toUpperCase()?"selected":""}>L\u1EDBp ${l(w)}</option>`).join("")}
              </select>
            `:`<span class="cadmin-table-pill is-active">${A.length===1?`L\u1EDBp ${l(A[0])}`:"T\u1EA5t c\u1EA3 l\u1EDBp"}</span>`,E=S.length===0?`
              <tr>
                <td colspan="6" style="text-align:center;padding:30px 14px;color:var(--cadmin-muted);">
                  ${B?"Tuy\u1EC7t v\u1EDDi! Kh\xF4ng c\xF3 h\u1ECDc sinh n\xE0o c\u1EA7n nh\u1EAFc nh\u1EDF.":"Ch\u01B0a c\xF3 h\u1ECDc sinh n\xE0o thu\u1ED9c l\u1EDBp \xE1p d\u1EE5ng c\u1EE7a kh\xF3a h\u1ECDc n\xE0y."}
                </td>
              </tr>
            `:S.map(w=>{const D=w.avgScore!==null&&Number.isFinite(w.avgScore)?`<span class="cadmin-score-val">${l(nt(w.avgScore))}</span>`:'<span class="cadmin-score-val is-empty">\u2013</span>',M=w.needsRemind?`<button type="button" class="cadmin-remind-btn ${w.reminded?"is-sent":""}" data-remind-student="${l(w.student.code)}">${w.reminded?"\u0110\xE3 nh\u1EAFc \u2713":"Nh\u1EAFc nh\u1EDF"}</button>`:"";return`
                    <tr>
                      <td>
                        <div class="cadmin-student-cell">
                          <span class="cadmin-avatar is-c${w.avatarIdx}" aria-hidden="true">${l(w.initials)}</span>
                          <div class="min-w-0">
                            <div class="cadmin-student-name">${l(w.student.name||w.student.code)}</div>
                            <div class="cadmin-student-code tabular-nums">${l(w.student.code)}</div>
                          </div>
                        </div>
                      </td>
                      <td>
                        <div class="cadmin-current-lesson" title="${l(w.currentLesson)}">${l(w.currentLesson)}</div>
                      </td>
                      <td>
                        <div class="cadmin-bar-wrap">
                          <div class="cadmin-bar-track" aria-hidden="true">
                            <div class="cadmin-bar-fill" style="width:${Math.max(0,Math.min(100,w.overallPct))}%"></div>
                          </div>
                          <span class="cadmin-bar-pct">${w.overallPct}%</span>
                        </div>
                      </td>
                      <td>${D}</td>
                      <td>
                        <span class="cadmin-status-pill ${w.statusCls}">${l(w.statusLabel)}</span>
                      </td>
                      <td style="text-align:right;">${M}</td>
                    </tr>
                  `}).join("");return`
          <div class="cadmin-shell">
            ${x({showBackToHub:!0})}

            <nav class="cadmin-subtabs mob-chip-rail" role="tablist" aria-label="\u0110i\u1EC1u h\u01B0\u1EDBng nhanh kh\xF3a h\u1ECDc">
              <button type="button" role="tab" aria-selected="false" data-cadmin-nav="topics" class="cadmin-subtab">
                ${$.bookOpen}
                <span>N\u1ED9i dung</span>
              </button>
              <button type="button" role="tab" aria-selected="false" data-cadmin-nav="info" class="cadmin-subtab">
                ${$.doc}
                <span>Th\xF4ng tin chung</span>
              </button>
              <button type="button" role="tab" aria-selected="true" data-cadmin-nav="students" class="cadmin-subtab is-active">
                ${$.users}
                <span>H\u1ECDc sinh &amp; ti\u1EBFn \u0111\u1ED9</span>
              </button>
            </nav>

            <section class="cadmin-kpi-grid mob-kpi-strip" aria-label="Th\u1ED1ng k\xEA ti\u1EBFn \u0111\u1ED9 kh\xF3a h\u1ECDc">
              <div class="cadmin-kpi-card">
                <div class="cadmin-kpi-val">${L.total}</div>
                <div class="cadmin-kpi-label"><span class="mob-hide">T\u1ED5ng s\u1ED1 h\u1ECDc sinh</span><span class="mob-only">T\u1ED5ng HS</span></div>
              </div>
              <div class="cadmin-kpi-card">
                <div class="cadmin-kpi-val">${L.inProgress}</div>
                <div class="cadmin-kpi-label">\u0110ang h\u1ECDc</div>
              </div>
              <div class="cadmin-kpi-card">
                <div class="cadmin-kpi-val">${L.notStarted}</div>
                <div class="cadmin-kpi-label"><span class="mob-hide">Ch\u01B0a b\u1EAFt \u0111\u1EA7u</span><span class="mob-only">Ch\u01B0a h\u1ECDc</span></div>
              </div>
              <div class="cadmin-kpi-card">
                <div class="cadmin-kpi-val">${L.avgScore!==null&&Number.isFinite(L.avgScore)?l(nt(L.avgScore)):"\u2013"}</div>
                <div class="cadmin-kpi-label"><span class="mob-hide">\u0110i\u1EC3m trung b\xECnh</span><span class="mob-only">\u0110i\u1EC3m TB</span></div>
              </div>
            </section>

            <section class="cadmin-table-card" aria-label="Ti\u1EBFn \u0111\u1ED9 t\u1EEBng h\u1ECDc sinh">
              <div class="cadmin-table-toolbar">
                <h2 class="cadmin-table-title">Ti\u1EBFn \u0111\u1ED9 t\u1EEBng h\u1ECDc sinh</h2>
                <div class="cadmin-table-actions">
                  ${v}
                  <button
                    type="button"
                    id="btn-cadmin-filter-remind"
                    aria-pressed="${B}"
                    class="cadmin-table-pill ${B?"is-active":""}"
                  >
                    C\u1EA7n nh\u1EAFc nh\u1EDF (${g.length})
                  </button>
                  <button type="button" id="btn-cadmin-export-progress" class="cadmin-table-pill is-outline">
                    Xu\u1EA5t Excel
                  </button>
                  <button
                    type="button"
                    id="btn-cadmin-bulk-remind"
                    class="cadmin-table-pill is-active"
                    ${g.length===0?"disabled":""}
                  >
                    G\u1EEDi nh\u1EAFc nh\u1EDF (${g.length})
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
                    ${E}
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        `}if(o==="info"){const k=Le(),S=ot(s.targetClass),g=[...k];S.forEach(L=>{g.some(B=>B.toUpperCase()===L.toUpperCase())||g.push(L)});const A=S.length===0,N=pn.find(L=>L.key===s.gradient)||pn[0];return`
          <div class="cadmin-shell">
            ${f}
            <nav class="cadmin-breadcrumb-bar" aria-label="\u0110\u01B0\u1EDDng d\u1EABn">
              <button type="button" class="cadmin-back-circle" data-cadmin-nav="hub" aria-label="Quay l\u1EA1i C\xE0i \u0111\u1EB7t kh\xF3a h\u1ECDc">
                ${$.chevronLeft}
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
                  <input id="cadmin-info-title" type="text" class="cadmin-input" value="${l(s.title)}" placeholder="VD: ENGLISH 12 \u2013 12A1" />
                </div>
                <div class="cadmin-field">
                  <label for="cadmin-info-instructor" class="cadmin-field-label">Gi\xE1o vi\xEAn ph\u1EE5 tr\xE1ch</label>
                  <input id="cadmin-info-instructor" type="text" class="cadmin-input" value="${l(s.instructorName)}" placeholder="C\xF4 Mai Hu\u1EF3nh" />
                </div>
              </div>

              <div class="cadmin-field">
                <label for="cadmin-info-desc" class="cadmin-field-label">M\xF4 t\u1EA3 kh\xF3a h\u1ECDc</label>
                <textarea id="cadmin-info-desc" class="cadmin-textarea" rows="3" placeholder="Gi\u1EDBi thi\u1EC7u m\u1EE5c ti\xEAu, n\u1ED9i dung v\xE0 ph\u01B0\u01A1ng ph\xE1p h\u1ECDc...">${l(s.subtitle)}</textarea>
              </div>

              <hr class="cadmin-form-divider" />

              <div class="cadmin-field">
                <span class="cadmin-field-label">L\u1EDBp h\u1ECDc \xE1p d\u1EE5ng</span>
                <div class="cadmin-class-chips mob-chip-rail" role="group" aria-label="Ch\u1ECDn l\u1EDBp \xE1p d\u1EE5ng">
                  <button type="button" data-cadmin-class-chip="ALL" class="cadmin-class-chip ${A?"is-selected":""}">T\u1EA5t c\u1EA3 l\u1EDBp</button>
                  ${g.map(L=>{const B=S.some(v=>v.toUpperCase()===L.toUpperCase());return`<button type="button" data-cadmin-class-chip="${l(L)}" class="cadmin-class-chip ${B?"is-selected":""}">L\u1EDBp ${l(L)}</button>`}).join("")}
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
                  <div class="cadmin-cover-preview" style="${s.coverImage?"":`background:${N.css};`}">
                    ${s.coverImage?`<img src="${l(s.coverImage)}" alt="\u1EA2nh b\xECa kh\xF3a h\u1ECDc" />`:$.gradCapOutline}
                  </div>
                  <div class="flex flex-col gap-3 min-w-0 flex-1">
                    <div class="flex items-center gap-2 flex-wrap">
                      <input id="cadmin-cover-file-input" type="file" accept=".png,.jpg,.jpeg,.webp,.gif" class="hidden" />
                      <button type="button" id="btn-cadmin-upload-cover" class="cadmin-btn-outline cadmin-btn-sm" ${tn?"disabled":""}>
                        ${$.image}
                        <span>${tn?"\u0110ang t\u1EA3i \u1EA3nh...":"T\u1EA3i \u1EA3nh b\xECa"}</span>
                      </button>
                      ${s.coverImage?'<button type="button" id="btn-cadmin-remove-cover" class="cadmin-btn-outline cadmin-btn-danger cadmin-btn-sm">X\xF3a \u1EA3nh</button>':""}
                    </div>
                    <div class="cadmin-gradient-grid" role="group" aria-label="Ch\u1ECDn m\xE0u \u0111\u1EA1i di\u1EC7n">
                      ${pn.map(L=>`
                          <button
                            type="button"
                            data-cadmin-gradient="${l(L.key)}"
                            class="cadmin-gradient-swatch ${s.gradient===L.key?"is-active":""}"
                            style="background:${L.css};"
                            aria-label="${l(L.label)}"
                            title="${l(L.label)}"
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
        `}if(o==="grading"){const k=s.gradingPolicy||{scale:10,passScore:5,defaultMaxAttempts:2,defaultDueDays:7,latePolicy:"allow",configured:!1};return`
          <div class="cadmin-shell">
            ${f}
            <nav class="cadmin-breadcrumb-bar" aria-label="\u0110\u01B0\u1EDDng d\u1EABn">
              <button type="button" class="cadmin-back-circle" data-cadmin-nav="hub" aria-label="Quay l\u1EA1i C\xE0i \u0111\u1EB7t kh\xF3a h\u1ECDc">
                ${$.chevronLeft}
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
                    <option value="10" ${Number(k.scale)===10?"selected":""}>Thang \u0111i\u1EC3m 10 (chu\u1EA9n THPT)</option>
                    <option value="100" ${Number(k.scale)===100?"selected":""}>Thang \u0111i\u1EC3m 100 (%)</option>
                  </select>
                </div>
                <div class="cadmin-field">
                  <label for="cadmin-grading-pass" class="cadmin-field-label">\u0110i\u1EC3m \u0111\u1EA1t t\u1ED1i thi\u1EC3u</label>
                  <input id="cadmin-grading-pass" type="number" step="0.5" min="0" max="100" class="cadmin-input tabular-nums" value="${l(k.passScore)}" />
                </div>
              </div>

              <div class="cadmin-field-grid">
                <div class="cadmin-field">
                  <label for="cadmin-grading-attempts" class="cadmin-field-label">S\u1ED1 l\u1EA7n l\xE0m b\xE0i m\u1EB7c \u0111\u1ECBnh cho \u0111\u1EC1 thi m\u1EDBi</label>
                  <input id="cadmin-grading-attempts" type="number" min="0" max="50" class="cadmin-input tabular-nums" value="${l(k.defaultMaxAttempts)}" />
                  <p class="cadmin-field-hint">Nh\u1EADp 0 n\u1EBFu cho ph\xE9p l\xE0m l\u1EA1i kh\xF4ng gi\u1EDBi h\u1EA1n.</p>
                </div>
                <div class="cadmin-field">
                  <label for="cadmin-grading-due-days" class="cadmin-field-label">H\u1EA1n n\u1ED9p m\u1EB7c \u0111\u1ECBnh (s\u1ED1 ng\xE0y k\u1EC3 t\u1EEB ng\xE0y giao)</label>
                  <input id="cadmin-grading-due-days" type="number" min="0" max="365" class="cadmin-input tabular-nums" value="${l(k.defaultDueDays)}" />
                </div>
              </div>

              <div class="cadmin-field">
                <label for="cadmin-grading-late" class="cadmin-field-label">Quy \u0111\u1ECBnh khi h\u1ECDc sinh n\u1ED9p b\xE0i qu\xE1 h\u1EA1n</label>
                <select id="cadmin-grading-late" class="cadmin-select">
                  <option value="allow" ${k.latePolicy==="allow"?"selected":""}>Cho ph\xE9p n\u1ED9p mu\u1ED9n v\xE0 g\u1EAFn nh\xE3n c\u1EA3nh b\xE1o</option>
                  <option value="deduct" ${k.latePolicy==="deduct"?"selected":""}>Cho ph\xE9p n\u1ED9p mu\u1ED9n nh\u01B0ng tr\u1EEB \u0111i\u1EC3m chuy\xEAn c\u1EA7n</option>
                  <option value="block" ${k.latePolicy==="block"?"selected":""}>Kh\xF3a b\xE0i thi ngay khi h\u1EBFt h\u1EA1n n\u1ED9p</option>
                </select>
              </div>
            </section>

            <div class="cadmin-editor-actions">
              <button type="button" data-cadmin-nav="hub" class="cadmin-btn-outline">Quay l\u1EA1i</button>
              <button type="button" id="btn-cadmin-save-grading" class="cadmin-btn-primary" ${fe?"disabled":""}>${fe?"\u0110ang l\u01B0u...":"L\u01B0u quy \u0111\u1ECBnh ch\u1EA5m \u0111i\u1EC3m"}</button>
            </div>
          </div>
        `}const b=s.publishSettings||{mode:"immediate",openAt:"",closeAt:"",allowPreviewBeforeOpen:!1,showInCatalog:!0};return`
        <div class="cadmin-shell">
          ${f}
          <nav class="cadmin-breadcrumb-bar" aria-label="\u0110\u01B0\u1EDDng d\u1EABn">
            <button type="button" class="cadmin-back-circle" data-cadmin-nav="hub" aria-label="Quay l\u1EA1i C\xE0i \u0111\u1EB7t kh\xF3a h\u1ECDc">
              ${$.chevronLeft}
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
                ${$.eye}
                <span>Xem nh\u01B0 h\u1ECDc sinh</span>
              </button>
            </div>
          </div>

          <section class="cadmin-form-card">
            <div class="cadmin-field">
              <span class="cadmin-field-label">Tr\u1EA1ng th\xE1i ph\xE1t h\xE0nh</span>
              <div class="cadmin-radio-group" role="radiogroup" aria-label="Tr\u1EA1ng th\xE1i kh\xF3a h\u1ECDc">
                <button type="button" role="radio" aria-checked="${!u}" data-cadmin-pub-status="draft" class="cadmin-radio-card ${u?"":"is-selected"}">
                  <div>
                    <div class="cadmin-switch-title">B\u1EA3n nh\xE1p</div>
                    <div class="cadmin-switch-sub">Ch\u1EC9 gi\xE1o vi\xEAn nh\xECn th\u1EA5y. H\u1ECDc sinh ch\u01B0a th\u1EC3 truy c\u1EADp kh\xF3a h\u1ECDc n\xE0y.</div>
                  </div>
                </button>
                <button type="button" role="radio" aria-checked="${u}" data-cadmin-pub-status="published" class="cadmin-radio-card ${u?"is-selected":""}">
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
                      <input id="cadmin-publish-open-at" type="datetime-local" class="cadmin-input" value="${l(b.openAt)}" />
                    </div>
                    <div class="cadmin-field">
                      <label for="cadmin-publish-close-at" class="cadmin-field-label">Th\u1EDDi \u0111i\u1EC3m \u0111\xF3ng (tu\u1EF3 ch\u1ECDn)</label>
                      <input id="cadmin-publish-close-at" type="datetime-local" class="cadmin-input" value="${l(b.closeAt)}" />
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
      `}return e.teacherTab==="publicHtml"?(!e.publicHtmlStudio&&C.MS_MAI_PUBLIC_HTML_STUDIO&&(e.publicHtmlStudio=C.MS_MAI_PUBLIC_HTML_STUDIO.createInitialState()),C.MS_MAI_PUBLIC_HTML_STUDIO&&typeof C.MS_MAI_PUBLIC_HTML_STUDIO.render=="function"?C.MS_MAI_PUBLIC_HTML_STUDIO.render(Js()):'<div class="surface-panel p-6 text-sm text-ink-muted">\u0110ang t\u1EA3i Th\u01B0 vi\u1EC7n HTML Trang ch\u1EE7...</div>'):e.teacherTab==="analytics"?(!e.analyticsStudio&&C.MS_MAI_ANALYTICS_STUDIO&&(e.analyticsStudio=C.MS_MAI_ANALYTICS_STUDIO.createInitialState()),C.MS_MAI_ANALYTICS_STUDIO&&typeof C.MS_MAI_ANALYTICS_STUDIO.render=="function"?C.MS_MAI_ANALYTICS_STUDIO.render(Zs()):'<div class="surface-panel p-6 text-sm text-ink-muted">\u0110ang t\u1EA3i Th\u1ED1ng k\xEA l\u01B0\u1EE3t truy c\u1EADp...</div>'):e.teacherTab==="collections"?(!e.collectionsStudio&&C.MS_MAI_COLLECTIONS_STUDIO&&(e.collectionsStudio=C.MS_MAI_COLLECTIONS_STUDIO.createInitialState()),C.MS_MAI_COLLECTIONS_STUDIO&&typeof C.MS_MAI_COLLECTIONS_STUDIO.render=="function"?C.MS_MAI_COLLECTIONS_STUDIO.render(Qs()):'<div class="surface-panel p-6 text-sm text-ink-muted">\u0110ang t\u1EA3i B\u1ED9 s\u01B0u t\u1EADp \u01B0a th\xEDch...</div>'):qc()}function ra(){const t=Array.isArray(e.data?.exams)?e.data.exams:[],n=Array.isArray(e.data?.students)?e.data.students:[],a=new Map;t.forEach(M=>{M&&M.id&&a.set(M.id,M)});const i=new Map,s=new Set(Le());n.forEach(M=>{if(!M)return;const H=String(M.code||"").trim().toUpperCase();H&&i.set(H,M);const W=String(M.className||"").trim();W&&s.add(W)});const r=[...e.data?.submissions||[]].reverse(),o=new Map,d=r.map(M=>{const H=String(M?.examId||"").trim();H&&o.set(H,(o.get(H)||0)+1);const W=String(M?.studentCode||"").trim().toUpperCase(),V=i.get(W),R=String(V?.name||M?.studentName||"H\u1ECDc sinh").trim(),F=String(M?.studentCode||"").trim(),z=String(V?.className||M?.className||"").trim();z&&s.add(z);const P=a.get(H),j=String(M?.examTitle||P?.title||"").trim(),q=Number.isFinite(Number(M?.total))&&Number(M.total)>0?Number(M.total):Array.isArray(P?.questions)?P.questions.length:0,G=M?.correctCount!==null&&M?.correctCount!==void 0&&Number.isFinite(Number(M.correctCount))?Number(M.correctCount):null,J=M?.score!==null&&M?.score!==void 0&&Number.isFinite(Number(M.score))?Number(M.score):null;return{sub:M,examId:H,studentName:R,studentCode:F,studentClass:z,examTitle:j,totalQuestions:q,correctCount:G,scoreNum:J,submittedDisplay:Be(M?.submittedAt)}}),u=Array.from(s).filter(Boolean).sort((M,H)=>M.localeCompare(H,"vi")),m=e.teacherGradeExamFilter||"all",h=m!=="all"&&!a.has(m)?"all":m,f=e.teacherGradeClassFilter||"all",x=f!=="all"&&!u.some(M=>M.toLowerCase()===f.toLowerCase())?"all":f,b=String(e.teacherGradeSearch||""),k=b.trim().toLowerCase(),S=d.filter(M=>!(h!=="all"&&M.examId!==h||x!=="all"&&M.studentClass.toLowerCase()!==x.toLowerCase()||k&&!M.studentName.toLowerCase().includes(k)&&!M.studentCode.toLowerCase().includes(k))),g=S.filter(M=>M.scoreNum!==null),A=g.length?g.reduce((M,H)=>M+H.scoreNum,0)/g.length:null,N=g.filter(M=>M.scoreNum>=8).length,L=g.filter(M=>M.scoreNum<5).length,B=g.length?Math.round(N/g.length*100):0,v=g.length?Math.round(L/g.length*100):0,E=Math.max(je,Number(e.teacherGradeLimit)||je),w=S.slice(0,E),D=w.length<S.length;return{allExams:t,examById:a,examCounts:o,allSubsCount:d.length,classOptions:u,currentExamFilter:h,currentClassFilter:x,searchQuery:b,filteredRows:S,visibleRows:w,totalCount:S.length,visibleCount:w.length,hasMore:D,avgScore:A,goodCount:N,goodPct:B,lowCount:L,lowPct:v}}function oi(t=ra()){const n=t.currentExamFilter!=="all"&&t.examById.get(t.currentExamFilter)?.title||"",a=t.avgScore!==null?nn(t.avgScore):"\u2013",i=t.avgScore!==null?Wn(t.avgScore):"text-ink-navy";return`
      <div class="mob-kpi-strip gradebook-kpi-grid grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4 sm:mb-5">
        <div class="gradebook-kpi-card p-3 rounded-xl bg-slate-50 border border-slate-100 text-center">
          <div class="text-xs font-medium text-ink-muted">L\u01B0\u1EE3t n\u1ED9p</div>
          <div class="gradebook-kpi-val text-lg font-black text-ink-navy tabular-nums mt-0.5">${t.totalCount}</div>
        </div>
        <div class="gradebook-kpi-card p-3 rounded-xl bg-slate-50 border border-slate-100 text-center">
          <div class="text-xs font-medium text-ink-muted"><span class="mob-hide">\u0110i\u1EC3m trung b\xECnh</span><span class="mob-only">\u0110i\u1EC3m TB</span></div>
          <div class="gradebook-kpi-val text-lg font-black tabular-nums mt-0.5 ${i}">${l(a)}</div>
        </div>
        <div class="gradebook-kpi-card p-3 rounded-xl bg-slate-50 border border-slate-100 text-center">
          <div class="text-xs font-medium text-ink-muted"><span class="mob-hide">Gi\u1ECFi (t\u1EEB 8)</span><span class="mob-only">Gi\u1ECFi \u22658</span></div>
          <div class="gradebook-kpi-val text-lg font-black tabular-nums mt-0.5 score-good">${t.goodCount}</div>
          <div class="gradebook-kpi-sub">${t.goodPct}% b\xE0i n\u1ED9p</div>
        </div>
        <div class="gradebook-kpi-card p-3 rounded-xl bg-slate-50 border border-slate-100 text-center">
          <div class="text-xs font-medium text-ink-muted"><span class="mob-hide">Ch\u01B0a \u0111\u1EA1t (d\u01B0\u1EDBi 5)</span><span class="mob-only">D\u01B0\u1EDBi 5</span></div>
          <div class="gradebook-kpi-val text-lg font-black tabular-nums mt-0.5 score-low">${t.lowCount}</div>
          <div class="gradebook-kpi-sub">${t.lowPct}% b\xE0i n\u1ED9p</div>
        </div>
      </div>

      <div class="surface-panel p-4 sm:p-5 min-w-0">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-3 sm:mb-4">
          <h3 class="text-sm font-extrabold text-ink-navy font-display min-w-0 flex-1 break-words">
            Chi ti\u1EBFt b\u1EA3ng \u0111i\u1EC3m ${n?`\xB7 ${l(n)}`:"to\xE0n b\u1ED9 \u0111\u1EC1 thi"}
          </h3>
          <span class="text-xs text-ink-muted tabular-nums shrink-0">\u0110ang hi\u1EC7n ${t.visibleCount}/${t.totalCount}</span>
        </div>

        ${t.totalCount===0?`<div class="py-12 text-center text-ink-muted text-sm">
                ${t.allSubsCount===0?"Ch\u01B0a c\xF3 h\u1ECDc sinh n\xE0o n\u1ED9p b\xE0i trong h\u1EC7 th\u1ED1ng.":"Kh\xF4ng t\xECm th\u1EA5y b\xE0i n\u1ED9p ph\xF9 h\u1EE3p v\u1EDBi b\u1ED9 l\u1ECDc hi\u1EC7n t\u1EA1i."}
              </div>`:`
              <div class="mob-grade-list sm:hidden">
                ${t.visibleRows.map(s=>{const r=s.scoreNum!==null?`<span class="score-badge ${Wn(s.scoreNum)} tabular-nums shrink-0">${l(nn(s.scoreNum))}</span>`:'<span class="text-xs text-ink-muted shrink-0">\u2014</span>';return`
                      <article class="mob-grade-card">
                        <div class="mob-grade-row1">
                          <div class="flex items-center gap-1.5 min-w-0 flex-1">
                            <span class="mob-grade-title">${l(s.studentName)}</span>
                            ${s.studentClass?`<span class="meta-pill text-xs font-bold shrink-0">${l(s.studentClass)}</span>`:""}
                          </div>
                          ${r}
                        </div>
                        <div class="mob-grade-row2">
                          <span class="mob-grade-title">${l(s.examTitle)}</span>
                          <span class="text-xs text-ink-muted tabular-nums shrink-0">${l(s.submittedDisplay)}</span>
                        </div>
                      </article>
                    `}).join("")}
              </div>

              <div class="hidden sm:block overflow-x-auto">
                <table class="grades-table-mobile w-full min-w-[640px] text-left border-collapse text-sm">
                  <thead>
                    <tr class="bg-slate-50 border-b border-slate-200 text-xs font-bold text-ink-muted">
                      <th class="py-2.5 px-3 whitespace-nowrap">H\u1ECDc sinh</th>
                      <th class="py-2.5 px-3 whitespace-nowrap">L\u1EDBp</th>
                      <th class="py-2.5 px-3 min-w-[170px]">\u0110\u1EC1 thi</th>
                      <th class="py-2.5 px-3 text-center whitespace-nowrap">C\xE2u \u0111\xFAng</th>
                      <th class="py-2.5 px-3 text-center whitespace-nowrap">\u0110i\u1EC3m</th>
                      <th class="py-2.5 px-3 whitespace-nowrap">N\u1ED9p l\xFAc</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-slate-100">
                    ${t.visibleRows.map(s=>{const r=s.correctCount!==null&&s.totalQuestions>0?`${s.correctCount}/${s.totalQuestions}`:s.correctCount!==null?`${s.correctCount}`:"\u2014",o=s.scoreNum!==null?`<span class="score-badge ${Wn(s.scoreNum)} tabular-nums">${l(nn(s.scoreNum))}</span>`:"\u2014";return`
                          <tr class="hover:bg-slate-50/50 transition-colors">
                            <td class="py-2.5 px-3 min-w-[160px]">
                              <div class="gradebook-stu-name">${l(s.studentName)}</div>
                              <span class="gradebook-stu-code tabular-nums">${l(s.studentCode)}</span>
                            </td>
                            <td class="py-2.5 px-3 whitespace-nowrap">
                              ${s.studentClass?`<span class="gradebook-class-pill">${l(s.studentClass)}</span>`:'<span class="text-xs text-ink-muted">\u2014</span>'}
                            </td>
                            <td class="py-2.5 px-3 text-ink-navy font-medium min-w-[170px]">${l(s.examTitle)}</td>
                            <td class="py-2.5 px-3 text-center text-ink-navy font-semibold tabular-nums whitespace-nowrap">${l(r)}</td>
                            <td class="py-2.5 px-3 text-center whitespace-nowrap">${o}</td>
                            <td class="py-2.5 px-3 text-xs text-ink-muted tabular-nums whitespace-nowrap">${l(s.submittedDisplay)}</td>
                          </tr>
                        `}).join("")}
                  </tbody>
                </table>
              </div>

              <div class="gradebook-pagination">
                <span class="gradebook-pagination-info">\u0110ang hi\u1EC7n ${t.visibleCount}/${t.totalCount}</span>
                ${t.hasMore?'<button type="button" id="btn-gradebook-load-more">Xem th\xEAm</button>':""}
              </div>
            `}
      </div>
    `}function ci(){const t=document.getElementById("btn-gradebook-load-more");t&&(t.onclick=()=>{e.teacherGradeLimit=(Number(e.teacherGradeLimit)||je)+je;const n=document.getElementById("gradebook-results");n&&(n.innerHTML=oi(ra()),ci())})}function qc(){const t=ra();return`
      <div class="space-y-4 sm:space-y-6 teacher-grades-shell">
        <div class="surface-panel p-4 sm:p-5 min-w-0">
          <div class="mb-3 mob-hide">
            <h2 class="text-base font-extrabold text-ink-navy font-display">B\u1EA3ng \u0111i\u1EC3m h\u1ECDc sinh</h2>
            <p class="text-xs text-ink-muted mt-1">L\u1ECDc theo \u0111\u1EC1 thi, l\u1EDBp ho\u1EB7c t\xECm ki\u1EBFm theo t\xEAn v\xE0 m\xE3 h\u1ECDc sinh.</p>
          </div>
          <div class="gradebook-filter-bar">
            <div class="gradebook-filter-field">
              <label for="grade-exam-select" class="gradebook-filter-label">\u0110\u1EC1 thi</label>
              <select id="grade-exam-select" class="truncate">
                <option value="all" ${t.currentExamFilter==="all"?"selected":""}>T\u1EA5t c\u1EA3 c\xE1c \u0111\u1EC1 (${t.allSubsCount})</option>
                ${t.allExams.map(n=>{const a=t.examCounts.get(n.id)||0;return`<option value="${l(n.id)}" ${t.currentExamFilter===n.id?"selected":""}>${l(n.title)} (${a})</option>`}).join("")}
              </select>
            </div>
            <div class="gradebook-filter-field">
              <label for="grade-class-select" class="gradebook-filter-label">L\u1EDBp</label>
              <select id="grade-class-select" class="truncate">
                <option value="all" ${t.currentClassFilter==="all"?"selected":""}>T\u1EA5t c\u1EA3 l\u1EDBp</option>
                ${t.classOptions.map(n=>`<option value="${l(n)}" ${t.currentClassFilter.toLowerCase()===n.toLowerCase()?"selected":""}>L\u1EDBp ${l(n)}</option>`).join("")}
              </select>
            </div>
            <div class="gradebook-filter-field">
              <label for="grade-search-input" class="gradebook-filter-label">T\xECm h\u1ECDc sinh</label>
              <div class="gradebook-search-wrap">
                ${$.search}
                <input
                  id="grade-search-input"
                  type="search"
                  value="${l(t.searchQuery)}"
                  placeholder="T\xECm t\xEAn ho\u1EB7c m\xE3 h\u1ECDc sinh..."
                  autocomplete="off"
                />
              </div>
            </div>
          </div>
        </div>

        <div id="gradebook-results">
          ${oi(t)}
        </div>
      </div>
    `}function Ys(t){if(!t)return;const n=String(t.fileUrl||"").trim();if(!n){U("\u1EE8ng d\u1EE5ng HTML ch\u01B0a c\xF3 \u0111\u01B0\u1EDDng d\u1EABn h\u1EE3p l\u1EC7.","error");return}ie();try{document.activeElement&&typeof document.activeElement.blur=="function"&&document.activeElement.blur()}catch{}const a=document.getElementById("modal-root");if(!a)return;a.className="relative z-[70]";const i=ac(),s=document.body.style.overflow;document.documentElement.classList.add("modal-open"),document.body.classList.add("modal-open"),document.body.style.overflow="hidden",a.innerHTML=`
      <div id="html-app-runner-overlay" class="html-app-runner-overlay fixed inset-0 z-[70] flex items-center justify-center p-0 sm:p-4" role="dialog" aria-modal="true" aria-labelledby="html-app-runner-title">
        <div id="html-app-runner-panel" class="html-app-runner-panel w-full sm:max-w-6xl flex flex-col overflow-hidden">
          <header class="html-app-runner-bar">
            <div class="flex items-center gap-2 min-w-0 flex-1">
              <span class="html-app-badge px-2 py-0.5 rounded-full text-xs font-extrabold shrink-0">HTML APP</span>
              <h2 id="html-app-runner-title" class="text-sm sm:text-base font-extrabold text-ink-navy font-display truncate min-w-0">
                ${l(t.title)}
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
    `;const r=document.getElementById("html-app-runner-overlay"),o=document.getElementById("html-app-runner-panel"),d=document.getElementById("html-app-runner-stage"),u=document.getElementById("html-app-loading"),m=document.getElementById("html-app-reload-btn"),h=document.getElementById("html-app-fullscreen-btn"),f=document.getElementById("html-app-fullscreen-label"),x=document.getElementById("html-app-close-btn");let b=null,k=null,S=null,g=0,A=!1;const N=()=>{if(b){try{typeof b.focus=="function"&&b.focus()}catch{}try{b.contentWindow&&typeof b.contentWindow.focus=="function"&&b.contentWindow.focus()}catch{}}},L=()=>{k&&(clearTimeout(k),k=null),S&&(clearInterval(S),S=null),u&&(u.classList.add("is-hidden"),u.setAttribute("aria-hidden","true")),N()},B=()=>{k&&(clearTimeout(k),k=null),S&&(clearInterval(S),S=null),u&&(u.classList.remove("is-hidden"),u.removeAttribute("aria-hidden")),k=setTimeout(L,3500)},v=P=>{h&&(h.setAttribute("aria-pressed",P?"true":"false"),h.setAttribute("aria-label",P?"Thu g\u1ECDn":"To\xE0n m\xE0n h\xECnh"),h.setAttribute("title",P?"Thu g\u1ECDn":"To\xE0n m\xE0n h\xECnh"),f&&(f.textContent=P?"Thu g\u1ECDn":"To\xE0n m\xE0n h\xECnh"))},E=async()=>{if(!(!o||!r)&&(o.classList.add("is-fullscreen"),r.classList.add("is-fullscreen"),v(!0),typeof o.requestFullscreen=="function"))try{await o.requestFullscreen(),document.fullscreenElement===o&&(A=!0)}catch{}},w=async()=>{if(o&&o.classList.remove("is-fullscreen"),r&&r.classList.remove("is-fullscreen"),v(!1),document.fullscreenElement===o&&typeof document.exitFullscreen=="function")try{await document.exitFullscreen()}catch{}A=!1},D=P=>{if(!b||!b.contentWindow||P.source!==b.contentWindow)return;const j=P.data;!j||typeof j!="object"||(j.type==="msmai-app-ready"?L():j.type==="msmai-app-storage-sync"&&j.data&&typeof j.data=="object"&&!Array.isArray(j.data)&&ic(t.id,i,j.data))},M=()=>{document.fullscreenElement===o?(A=!0,o&&o.classList.add("is-fullscreen"),r&&r.classList.add("is-fullscreen"),v(!0)):A&&(A=!1,o&&o.classList.remove("is-fullscreen"),r&&r.classList.remove("is-fullscreen"),v(!1))},H=new Set(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Enter","KeyW","KeyA","KeyS","KeyD"]),W=P=>{const j=P.target,q=j?.tagName||"";if(["INPUT","TEXTAREA","SELECT"].includes(q)||j?.isContentEditable||!H.has(P.code)&&P.key!==" ")return!1;P.preventDefault(),P.stopPropagation(),N();try{b?.contentWindow?.postMessage({type:"msmai-app-key",eventType:P.type,key:P.key,code:P.code,keyCode:P.keyCode||P.which||0},"*")}catch{}return!0},V=P=>{if(P.key==="Escape"){if(document.fullscreenElement===o)return;if(o&&o.classList.contains("is-fullscreen")){P.preventDefault(),w();return}P.preventDefault(),ie();return}W(P)},R=P=>{W(P)};vt=()=>{if(k&&(clearTimeout(k),k=null),S&&(clearInterval(S),S=null),C.removeEventListener("message",D),document.removeEventListener("fullscreenchange",M),document.removeEventListener("keydown",V,!0),document.removeEventListener("keyup",R,!0),document.fullscreenElement===o&&typeof document.exitFullscreen=="function")try{document.exitFullscreen().catch(()=>{})}catch{}if(b){b.onload=null,b.onerror=null;try{b.src="about:blank"}catch{}try{b.remove()}catch{}b=null}document.documentElement.classList.remove("modal-open"),document.body.classList.remove("modal-open"),document.body.style.overflow=s},C.addEventListener("message",D),document.addEventListener("fullscreenchange",M),document.addEventListener("keydown",V,!0),document.addEventListener("keyup",R,!0),x&&(x.onclick=()=>ie()),r&&(r.onclick=P=>{P.target===r&&ie()}),h&&(h.onclick=async()=>{h.blur(),o&&o.classList.contains("is-fullscreen")||document.fullscreenElement===o?await w():await E(),N()});const z=()=>{if(!d)return;if(B(),b){b.onload=null,b.onerror=null;try{b.src="about:blank"}catch{}try{b.remove()}catch{}b=null}const P=ws(t.id,i),j=document.createElement("iframe");j.id="html-app-runner-frame",j.className="html-app-runner-frame w-full h-full border-0 block",j.title=String(t.title||"HTML App"),j.setAttribute("tabindex","0"),j.setAttribute("sandbox","allow-scripts allow-forms allow-modals allow-popups allow-popups-to-escape-sandbox allow-downloads allow-presentation allow-pointer-lock"),j.setAttribute("allow","fullscreen; autoplay"),j.name=`__MSMAI_APP__:${JSON.stringify({appId:String(t.id||""),storage:P})}`,j.onerror=()=>{j===b&&L()},j.onload=()=>{if(j!==b)return;const Y=String(j.getAttribute("src")||"");if(!Y||Y==="about:blank")return;L();const oe=ws(t.id,i);try{j.contentWindow?.postMessage({type:"msmai-app-hydrate",appId:String(t.id||""),data:oe},"*")}catch{}N()},g+=1;const q=n.indexOf("#"),G=q>=0?n.slice(0,q):n,J=q>=0?n.slice(q):"",ae=G.includes("?")?"&":"?",re=`${G}${ae}_v=${Date.now()}_${g}${J}`;j.src=re,b=j,d.offsetHeight,d.appendChild(j),S=setInterval(()=>{if(j!==b){clearInterval(S),S=null;return}try{const Y=j.contentDocument?.readyState;(Y==="interactive"||Y==="complete")&&(clearInterval(S),S=null,L())}catch{}},120)};m&&(m.onclick=()=>{m.blur(),z()}),z()}function li(t){const n=(e.data?.materials||[]).find(m=>m.id===t);if(!n)return;if(Ot(n)){Ys(n);return}let a='<div class="space-y-4 min-w-0">';const i=Ga(n),s=Va(n);a+=`<div class="flex flex-wrap items-center gap-2 text-xs text-ink-muted min-w-0">
      ${s?'<span class="px-2.5 py-1 rounded-full font-bold bg-sky-100 text-sky-900 border border-sky-200 max-w-full">LINK WEB</span>':i?`<span class="mat-drive-badge px-2.5 py-1 rounded-full font-bold inline-flex items-center gap-1.5 max-w-full">${$.googleDrive}<span>DRIVE</span></span>`:`<span class="mat-type-badge px-2.5 py-1 rounded-full font-bold max-w-full break-words">${l(n.fileType)}</span>`}
      <span class="meta-pill max-w-full break-words">Ph\xE2n lo\u1EA1i: <b>${l(n.category)}</b></span>
      <span class="meta-pill max-w-full break-words">\u0110\u1ED1i t\u01B0\u1EE3ng: <b>${l(ze(n.targetClass))}</b></span>
    </div>`,n.ttsScript&&(a+=`
        <div class="p-3.5 sm:p-4 rounded-2xl bg-amber-50 border border-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div class="text-xs font-bold text-amber-900">Tr\xECnh ph\xE1t b\xE0i nghe Ti\u1EBFng Anh (Unit Audio)</div>
          <div class="flex flex-wrap items-center gap-2 shrink-0">
            <button type="button" id="modal-tts-play" class="btn-cobalt px-4 py-1.5 min-h-[38px] rounded-full text-xs font-bold inline-flex items-center justify-center cursor-pointer">Nghe Audio</button>
            <button type="button" id="modal-tts-stop" class="btn-quiet px-3.5 py-1.5 min-h-[38px] rounded-full text-xs font-bold inline-flex items-center justify-center cursor-pointer">D\u1EEBng</button>
          </div>
        </div>
      `);const r=String(n.fileUrl||"").trim(),o=r?ms({url:r,fileName:"",fileType:n.fileType||"",title:n.title||"",isDrive:i,isWebLink:s,linkPreview:n.linkPreview||null,viewerIdPrefix:"material",showDownloadAlways:!0}):{html:"",hasPreview:!1,isDocx:!1,isText:!1};o.html&&(a+=o.html),n.previewText&&(a+=`<pre class="whitespace-pre-wrap break-words font-sans text-sm bg-slate-50 border border-slate-200 rounded-2xl p-4 text-ink-navy leading-relaxed">${l(n.previewText)}</pre>`),a+="</div>",Ee(n.title,a,"max-w-3xl");const d=document.getElementById("modal-tts-play");d&&(d.onclick=()=>Ft(n.ttsScript));const u=document.getElementById("modal-tts-stop");u&&(u.onclick=kt),r&&ps({url:r,title:n.title||"",fileName:n.title||"",isDocx:o.isDocx,isText:o.isText,viewerIdPrefix:"material"})}function Rc(t){if(e.currentUser?.role==="teacher"){hn(t);return}zo(t)}let er="";const Vc=120,Gc=120,Wc=70,tr=6e3;let Ze=!1,kn=null,ke=null,wn=null,ut=null,Kt=!1,mt=0,nr=0,ar=!1;const ir=typeof C.fetch=="function"?C.fetch.bind(C):null;ir&&(C.fetch=function(...t){mt+=1,pt();let n;try{n=ir(...t)}catch(i){throw mt=Math.max(0,mt-1),pt(),i}const a=()=>{mt=Math.max(0,mt-1),pt()};return Promise.resolve(n).then(a,a),n});function sr(){if(typeof document>"u"||!document.body)return null;let t=document.getElementById("tab-transition-loader");t||(t=document.createElement("div"),t.id="tab-transition-loader",t.className="tab-transition-loader",t.setAttribute("aria-hidden","true"),t.innerHTML=xc(),document.body.appendChild(t));const n=e.screen==="student"||e.screen==="teacher";return t.setAttribute("data-in-portal",n?"1":"0"),t.setAttribute("data-sidebar-expanded",e.sidebarExpanded?"1":"0"),t}function rr(){ar||typeof document>"u"||(ar=!0,document.addEventListener("click",t=>{const n=t.target;if(!n||typeof n.closest!="function")return;const a=n.closest('button, [role="button"], [role="tab"], input[type="submit"], input[type="button"], a.btn-cobalt, a.btn-ink-pill, a.btn-quiet');if(!a||a.disabled||a.getAttribute("aria-disabled")==="true"||a.id==="btn-dock-more"||a.id==="btn-gradebook-load-more"||a.hasAttribute("data-pick-q")||a.hasAttribute("data-pick-opt")||a.hasAttribute("data-flag-q")||a.hasAttribute("data-jump-q"))return;const i=!!(a.hasAttribute("data-nav-tab")||a.hasAttribute("data-teacher-tab")||a.hasAttribute("data-journey-tab")||a.hasAttribute("data-students-subtab")||a.hasAttribute("data-cstudio-tab"));or({mode:i?"tab":"button"})},!0))}function Xt(){kn&&(clearTimeout(kn),kn=null),ke&&(clearTimeout(ke),ke=null),wn&&(clearTimeout(wn),wn=null),ut&&(clearTimeout(ut),ut=null)}function di(t){if(Ze=!1,Xt(),!!t){if(!t.classList.contains("is-active")){t.classList.remove("is-leaving");return}t.classList.add("is-leaving"),wn=setTimeout(()=>{wn=null,t.classList.remove("is-active","is-leaving")},Wc)}}function oa(){if(typeof document>"u")return!0;const t=document.querySelectorAll("#app img, #modal-root img");let n=!0;t.forEach(i=>{if(!i.complete&&(n=!1,!i.dataset.loaderWatched)){i.dataset.loaderWatched="1";const s=()=>{delete i.dataset.loaderWatched,pt()};i.addEventListener("load",s,{once:!0}),i.addEventListener("error",s,{once:!0})}});const a=document.getElementById("html-app-runner-frame");if(a&&a.dataset.loaderPending==="1"&&(n=!1,!a.dataset.loaderWatched)){a.dataset.loaderWatched="1";const i=()=>{delete a.dataset.loaderWatched,delete a.dataset.loaderPending,pt()};a.addEventListener("load",i,{once:!0}),a.addEventListener("error",i,{once:!0})}return n}function pt(){if(typeof document>"u")return;const t=document.getElementById("tab-transition-loader");if(t){if(document.documentElement.getAttribute("data-reduced-motion")==="1"){Ze=!1,Xt(),t.classList.remove("is-active","is-leaving");return}if(!t.classList.contains("is-active")){Ze&&oa();return}ke&&(clearTimeout(ke),ke=null),ke=setTimeout(()=>{if(ke=null,mt>0||!oa())return;const n=Date.now()-nr,a=Math.max(0,Gc-n);ke=setTimeout(()=>{ke=null,!(mt>0||!oa())&&di(t)},a)},24)}}function zc(){if(e.screen==="student")return`student:${e.studentTab}:${e.courseJourneyCourseId||""}:${e.courseJourneyTab||"journey"}:${e.examLobbyId||""}`;if(e.screen==="teacher"){const t=e.teacherTab==="courses"&&e.courseSubTab==="editor"?`${e.courseEditingId||"new"}:${e.courseStudioView||"hub"}`:"",n=e.teacherTab==="exams"&&e.examStudio?`${e.examStudio.view||"list"}:${e.examStudio.step||1}`:"",a=e.teacherTab==="students"&&e.accountsStudio?`${e.accountsStudio.view||"main"}:${e.accountsStudio.tab||"students"}`:"";return`teacher:${e.teacherTab}:${a}:${t}:${n}`}return e.screen||""}function or(t={}){rr();const n=sr();if(!n)return;if(document.documentElement.getAttribute("data-reduced-motion")==="1"){Ze=!1,Xt(),n.classList.remove("is-active","is-leaving");return}const a=t&&t.mode==="button"?"button":"tab";if(n.setAttribute("data-loader-mode",a),n.classList.contains("is-active")&&!n.classList.contains("is-leaving")){ke&&(clearTimeout(ke),ke=null),ut&&(clearTimeout(ut),ut=null),ut=setTimeout(()=>{di(n)},tr),pt();return}Xt(),n.classList.remove("is-active","is-leaving"),Ze=!0,kn=setTimeout(()=>{if(kn=null,!!Ze){if(document.documentElement.getAttribute("data-reduced-motion")==="1"){Ze=!1,Xt(),n.classList.remove("is-active","is-leaving");return}if(mt===0&&oa()){Ze=!1,Xt();return}Ze=!1,n.classList.remove("is-leaving"),n.classList.add("is-active"),nr=Date.now(),pt()}},Vc),ut=setTimeout(()=>{di(n)},tr)}let ca=!1;function Sn(t,{push:n=!1}={}){try{if(!C.history||typeof C.history.pushState!="function")return;const a=C.history.state&&typeof C.history.state=="object"?C.history.state:{},i=`${C.location.pathname||"/lop-hoc/"}${C.location.search||""}`;if(t==="login"){if(a.portalView==="login")return;n?(C.history.pushState({...a,portalView:"login"},"",i),ca=!0):C.history.replaceState({...a,portalView:"login"},"",i)}else{const s=t==="welcome"?"welcome":"portal";if(a.portalView===s)return;C.history.replaceState({...a,portalView:s},"",i)}}catch{}}function ui(){e.screen="login",e.loginError="",e.socialFlow=null,Sn("login",{push:!0}),T()}function mi({fromPopstate:t=!1}={}){if(ie(),e.screen="welcome",e.loginError="",e.socialFlow=null,!t&&ca&&C.history.state?.portalView==="login"){ca=!1,T();try{C.history.back()}catch{}return}t||Sn("welcome",{push:!1}),T()}function T(){Fa();const t=document.getElementById("app");if(!t)return;(e.screen==="student"||e.screen==="teacher"||e.screen==="exam")&&(!e.sessionToken||!e.currentUser||!e.data)&&(e.screen="welcome"),e.screen==="teacher"&&e.currentUser?.role!=="teacher"&&(e.screen=e.currentUser?"student":"welcome");const n=!!(e.currentUser?.role==="teacher"&&e.studentTab==="exams"&&e.examLobbyId);e.screen==="student"&&e.currentUser?.role==="teacher"&&!e.previewingAsStudent&&!n&&(e.screen="teacher"),e.screen==="exam"&&!e.activeExam&&(e.screen=e.currentUser?.role==="teacher"?"teacher":"student"),e.screen==="teacher"&&e.currentUser?.role==="teacher"&&!ki()&&$a().then(o=>{o&&e.screen==="teacher"&&T()}).catch(o=>{U(o?.message||"Kh\xF4ng th\u1EC3 t\u1EA3i c\xF4ng c\u1EE5 qu\u1EA3n tr\u1ECB gi\xE1o vi\xEAn.","error")}),xt(sn()),ai=null;let a="";e.screen==="welcome"?a=bc():e.screen==="login"?a=yc():e.screen==="exam"?a=jc()+Pc():e.screen==="teacher"?a=Fc():a=Mc();const i=er,s=zc();er=s;const r=Kt||!!(i&&i!==s&&(e.screen==="student"||e.screen==="teacher"));Kt=!1,qi(),t.setAttribute("translate","no"),t.classList.add("notranslate"),t.innerHTML=a,Ps(ai),rr(),wc(),sr(),Kc(),e.screen==="teacher"&&e.currentUser?.role==="teacher"&&(e.teacherTab==="exams"&&e.examStudio?.view==="wizard"||document.getElementById("acc-excel-file-input"))&&Ca().catch(()=>{}),gc(),i&&i!==s&&e.screen==="teacher"&&e.teacherTab==="exams"&&Ne(),r?or({mode:"tab"}):pt()}function Kc(){document.querySelectorAll("#brand-home-btn, #mobile-brand-btn").forEach(c=>{c.onclick=()=>{e.screen==="welcome"||e.screen==="login"?mi():e.screen==="teacher"?(e.teacherTab="students",Z(),T()):e.screen==="student"?dt("home"):e.screen==="exam"&&e.activeExam?.result&&(e.activeExam=null,e.currentUser?.role==="teacher"&&!e.previewingAsStudent?(e.screen="teacher",Z(),T()):dt("home"))}}),document.querySelectorAll("[data-open-settings]").forEach(c=>{c.onclick=()=>{const p=c.getAttribute("data-open-settings");it(p&&p!=="1"&&p!=="menu"?p:null)}}),document.querySelectorAll("[data-toggle-color-mode]").forEach(c=>{c.onclick=()=>{const p=le().colorMode==="dark"?"light":"dark";Ce({colorMode:p}),T(),U(p==="dark"?"\u0110\xE3 b\u1EADt giao di\u1EC7n N\u1EC1n t\u1ED1i d\u1ECBu m\u1EAFt.":"\u0110\xE3 chuy\u1EC3n v\u1EC1 giao di\u1EC7n N\u1EC1n s\xE1ng.","info")}});const t=document.getElementById("btn-toggle-sidebar");t&&(t.onclick=()=>{e.sidebarExpanded=!e.sidebarExpanded,Ce({sidebarDefaultExpanded:e.sidebarExpanded}),T()}),document.querySelectorAll("[data-shome-goto]").forEach(c=>{c.onclick=()=>{const p=c.getAttribute("data-shome-goto");p&&dt(p)}}),document.querySelectorAll("[data-outside-theme]").forEach(c=>{c.onclick=()=>{const p=c.getAttribute("data-outside-theme");be(p)&&Ii(p)}}),["btn-top-login","btn-hero-start"].forEach(c=>{const p=document.getElementById(c);p&&(p.onclick=()=>{ui()})});const n=document.getElementById("btn-back-welcome");n&&(n.onclick=()=>{mi()});const a=document.getElementById("btn-login-google");a&&(a.onclick=()=>{e.loginSubmitting||qa()});const i=document.getElementById("btn-glogin-switch-email");i&&(i.onclick=()=>{e.loginSubmitting||e.socialFlow?.loading||qa()});const s=Array.from(document.querySelectorAll(".glogin-code-cell"));if(s.length>0&&e.socialFlow?.step==="not_enrolled"){(!Array.isArray(e.socialFlow.codeChars)||e.socialFlow.codeChars.length!==10)&&(e.socialFlow.codeChars=Array(10).fill(""));const c=(p,y=0)=>{const I=String(p||"").replace(/[^A-Za-z0-9]/g,"").toUpperCase();if(!I)return;const _=I.length>=6||String(p||"").includes("-")?0:y,O=e.socialFlow.codeChars;for(let X=0;X<I.length&&_+X<s.length;X+=1){const se=I[X];O[_+X]=se,s[_+X].value=se}e.socialFlow.error="",e.socialFlow.errorField="";const K=document.getElementById("login-error-box");K&&K.remove();const Q=document.getElementById("glogin-code-error");Q&&Q.remove(),s.forEach(X=>{X.classList.remove("is-error"),X.removeAttribute("aria-describedby")});const ee=document.getElementById("glogin-student-name");if(_+I.length>=s.length&&ee&&!String(ee.value||"").trim())ee.focus();else{const X=Math.min(_+I.length,s.length-1);s[X]?.focus(),s[X]?.select?.()}};s.forEach((p,y)=>{p.onfocus=()=>{try{p.select()}catch{}},p.oninput=I=>{const O=String(I.target.value||"").replace(/[^A-Za-z0-9]/g,"").toUpperCase();if(O.length>1){c(O,y);return}const K=O.slice(0,1);I.target.value=K,e.socialFlow&&Array.isArray(e.socialFlow.codeChars)&&(e.socialFlow.codeChars[y]=K,e.socialFlow.error="",e.socialFlow.errorField="");const Q=document.getElementById("login-error-box");Q&&Q.remove();const ee=document.getElementById("glogin-code-error");if(ee&&ee.remove(),s.forEach(X=>{X.classList.remove("is-error"),X.removeAttribute("aria-describedby")}),K&&y<s.length-1)s[y+1].focus();else if(K&&y===s.length-1){const X=document.getElementById("glogin-student-name");X&&!String(X.value||"").trim()&&X.focus()}},p.onkeydown=I=>{I.key==="Backspace"?p.value?(p.value="",e.socialFlow?.codeChars&&(e.socialFlow.codeChars[y]=""),I.preventDefault()):y>0&&(s[y-1].value="",e.socialFlow?.codeChars&&(e.socialFlow.codeChars[y-1]=""),s[y-1].focus(),I.preventDefault()):I.key==="ArrowLeft"&&y>0?(I.preventDefault(),s[y-1].focus()):I.key==="ArrowRight"&&y<s.length-1?(I.preventDefault(),s[y+1].focus()):I.key==="Enter"&&(I.preventDefault(),Ra())},p.onpaste=I=>{I.preventDefault();const _=(I.clipboardData||C.clipboardData)?.getData("text")||"";c(_,y)}})}const r=document.getElementById("glogin-student-name");r&&e.socialFlow?.step==="not_enrolled"&&(r.oninput=c=>{if(e.socialFlow){if(e.socialFlow.studentFullName=String(c.target.value||""),e.socialFlow.errorField==="name"){e.socialFlow.error="",e.socialFlow.errorField="";const p=document.getElementById("login-error-box");p&&p.remove()}r.classList.remove("is-error")}},r.onkeydown=c=>{c.key==="Enter"&&(c.preventDefault(),Ra())});const o=document.getElementById("btn-glogin-submit-join");o&&(o.onclick=()=>Ra());const d=document.getElementById("btn-glogin-check-status");d&&(d.onclick=()=>Eo());const u=document.getElementById("btn-glogin-use-other");u&&(u.onclick=()=>{e.loginSubmitting||e.socialFlow?.loading||(e.socialFlow=null,e.loginError="",qa())});const m=document.getElementById("btn-register-help");m&&(m.onclick=c=>{c&&c.preventDefault(),lr()}),document.querySelectorAll("[data-nav-tab]").forEach(c=>{c.closest("#mobile-dock-more")||(c.onclick=()=>dt(c.getAttribute("data-nav-tab")))}),document.querySelectorAll("[data-nav-html-apps]").forEach(c=>{c.onclick=()=>{e.materialFilter="\u1EE8ng d\u1EE5ng HTML",e.materialSearch="",dt("materials")}}),document.querySelectorAll("[data-exam-filter]").forEach(c=>{c.onclick=()=>{e.examFilter=c.getAttribute("data-exam-filter")||"all",T()}});const h=document.getElementById("mobile-exam-filter-select");h&&(h.onchange=c=>{e.examFilter=c.target.value||"all",T()}),document.querySelectorAll("[data-mat-cat]").forEach(c=>{c.onclick=()=>{e.materialFilter=c.getAttribute("data-mat-cat"),T()}});const f=document.getElementById("mobile-mat-filter-select");f&&(f.onchange=c=>{e.materialFilter=c.target.value||"T\u1EA5t c\u1EA3",T()});const x=document.getElementById("material-search-input");x&&(x.oninput=c=>{e.materialSearch=c.target.value;const p=document.getElementById("materials-list-container");p&&(p.innerHTML=Fs(),p.querySelectorAll("[data-view-material]").forEach(y=>{y.onclick=()=>li(y.getAttribute("data-view-material"))}))}),document.querySelectorAll("[data-view-material]").forEach(c=>{c.onclick=()=>li(c.getAttribute("data-view-material"))}),document.querySelectorAll("[data-open-course]").forEach(c=>{c.onclick=p=>{p&&p.target&&p.target.closest&&p.target.closest("[data-delete-course]")||(p&&p.stopPropagation&&p.stopPropagation(),Rc(c.getAttribute("data-open-course")))}}),document.querySelectorAll("[data-speak-daily-spark]").forEach(c=>{c.onclick=()=>{const p=Aa.length,y=((e.dailySparkIndex||0)%p+p)%p,I=Aa[y];I&&Ft(`${I.phrase}. ${I.example}`)}}),document.querySelectorAll("[data-next-daily-spark]").forEach(c=>{c.onclick=()=>{const p=C.scrollY;e.dailySparkIndex=((e.dailySparkIndex||0)+1)%Aa.length,T(),C.scrollTo(0,p)}}),document.querySelectorAll("[data-daily-quiz-choice]").forEach(c=>{c.onclick=()=>{if(e.dailyQuizSelected!==null&&e.dailyQuizSelected!==void 0)return;const p=Ma.length,y=((e.dailyQuizIndex||0)%p+p)%p,I=Ma[y],_=parseInt(c.getAttribute("data-daily-quiz-choice"),10);if(!I||Number.isNaN(_))return;const O=C.scrollY;e.dailyQuizSelected=_,_===I.answerIndex?(e.dailyQuizBonusXp=(e.dailyQuizBonusXp||0)+20,T(),C.scrollTo(0,O),U("Tuy\u1EC7t v\u1EDDi! Em nh\u1EADn th\xEAm +20 XP t\u1EEB \u0110\u1ED1 vui 10 gi\xE2y \u{1F389}","success")):(T(),C.scrollTo(0,O),U("C\u1ED1 l\xEAn nh\xE9! Xem g\u1EE3i \xFD \u0111\u1EC3 nh\u1EDB ngay c\u1EE5m t\u1EEB n\xE0y \u2728","info"))}}),document.querySelectorAll("[data-next-daily-quiz]").forEach(c=>{c.onclick=()=>{const p=C.scrollY;e.dailyQuizIndex=((e.dailyQuizIndex||0)+1)%Ma.length,e.dailyQuizSelected=null,T(),C.scrollTo(0,p)}}),document.querySelectorAll("[data-open-reminder-exam]").forEach(c=>{c.onclick=()=>{const p=c.getAttribute("data-reminder-id"),y=c.getAttribute("data-open-reminder-exam");p&&As(p),y?zt(y,"info"):T()}}),document.querySelectorAll("[data-dismiss-exam-reminder]").forEach(c=>{c.onclick=()=>{const p=c.getAttribute("data-dismiss-exam-reminder");p&&As(p),T()}}),document.querySelectorAll("[data-open-exam]").forEach(c=>{c.onclick=()=>zt(c.getAttribute("data-open-exam"),"info")});const b=document.getElementById("btn-back-exam-list");b&&(b.onclick=()=>{if(e.examLobbyId=null,e.examLobbyView="info",e.currentUser?.role==="teacher"&&!e.previewingAsStudent){e.screen="teacher",e.teacherTab="exams",Z(),T(),Ne();return}Z(),T()});const k=document.getElementById("btn-begin-exam");k&&(k.onclick=()=>sa(k.getAttribute("data-exam-id"))),document.querySelectorAll("[data-lobby-view]").forEach(c=>{c.onclick=()=>{const p=c.getAttribute("data-lobby-view");e.examLobbyView=e.examLobbyView===p?"info":p,Z(),T()}}),document.querySelectorAll("[data-start-exam]").forEach(c=>{c.onclick=()=>sa(c.getAttribute("data-start-exam"))});const S=()=>{const p=(e.data?.exams||[]).find(O=>O.id===e.activeExam?.examId)?.questions?.length||0,y=vn(e.activeExam),I=document.getElementById("btn-toggle-qmap");I&&(I.textContent=`C\xE2u ${y}/${p}`);const _=document.getElementById("qmap-answered-count");_&&(_.textContent=String(y))};document.querySelectorAll("[data-pick-q]").forEach(c=>{c.onclick=()=>{if(!e.activeExam||e.activeExam.result)return;const p=parseInt(c.getAttribute("data-pick-q"),10),y=c.getAttribute("data-display-idx"),I=y!==null?parseInt(y,10):p,_=c.getAttribute("data-pick-opt");if(Number.isNaN(p)||!_)return;e.activeExam.answers[p]=_,Z();const O=c.closest(".exam-q-card");O&&O.querySelectorAll("[data-pick-q]").forEach(Q=>{Q.classList.toggle("is-selected",Q===c)}),S();const K=document.querySelector(`[data-qmap-orig="${p}"]`);if(K&&!e.activeExam.flagged?.[p]&&K.classList.add("answered"),le().examAutoAdvance){const Q=document.getElementById(`q-card-${I+1}`);Q&&setTimeout(()=>Q.scrollIntoView({behavior:"smooth",block:"center"}),110)}}}),document.querySelectorAll("[data-pick-tfg-q]").forEach(c=>{c.onclick=()=>{if(!e.activeExam||e.activeExam.result)return;const p=parseInt(c.getAttribute("data-pick-tfg-q"),10),y=String(c.getAttribute("data-pick-tfg-key")||"").trim().toLowerCase(),I=String(c.getAttribute("data-pick-tfg-val")||"").trim().toUpperCase();if(Number.isNaN(p)||!y||I!=="TRUE"&&I!=="FALSE")return;const _=e.activeExam.answers[p],O=_&&typeof _=="object"?{..._}:{};O[y]=I,e.activeExam.answers[p]=O,Z();const K=c.closest(".exam-tfg-row");K&&K.querySelectorAll("[data-pick-tfg-q]").forEach(we=>{we.classList.toggle("is-selected",we===c)});const ee=(e.data?.exams||[]).find(we=>we.id===e.activeExam?.examId)?.questions?.[p],X=bn(ee,O),se=document.querySelector(`[data-tfg-progress="${p}"]`);se&&(se.textContent=`${X.answered}/${X.total} \xFD`),S();const te=document.querySelector(`[data-qmap-orig="${p}"]`);te&&!e.activeExam.flagged?.[p]&&(te.classList.toggle("answered",X.complete),te.classList.toggle("is-partial",X.partial))}}),document.querySelectorAll("[data-fill-q]").forEach(c=>{c.oninput=p=>{if(!e.activeExam||e.activeExam.result)return;const y=parseInt(c.getAttribute("data-fill-q"),10);if(Number.isNaN(y))return;const I=String(p.target.value||"");I.trim()?e.activeExam.answers[y]=I:delete e.activeExam.answers[y],Z(),S();const _=document.querySelector(`[data-qmap-orig="${y}"]`);_&&!e.activeExam.flagged?.[y]&&_.classList.toggle("answered",!!I.trim())}}),document.querySelectorAll("[data-flag-q]").forEach(c=>{c.onclick=()=>{if(!e.activeExam||e.activeExam.result)return;const p=parseInt(c.getAttribute("data-flag-q"),10);if(Number.isNaN(p))return;const y=!e.activeExam.flagged[p];e.activeExam.flagged[p]=y,Z(),c.className=`inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 min-h-[36px] rounded-lg text-xs font-bold shrink-0 cursor-pointer transition-colors ${y?"bg-amber-100 text-amber-900 border border-amber-300":"text-ink-muted hover:bg-slate-100"}`;const I=c.querySelector("span");I&&(I.textContent=y?"\u0110\xE3 \u0111\xE1nh d\u1EA5u":"\u0110\xE1nh d\u1EA5u");const _=document.querySelector(`[data-qmap-orig="${p}"]`);if(_){_.classList.toggle("flagged",y);const K=(e.data?.exams||[]).find(Q=>Q.id===e.activeExam?.examId)?.questions?.[p];if(String(K?.type||"mcq").toLowerCase()==="tf_group"){const Q=bn(K,e.activeExam.answers?.[p]);_.classList.toggle("answered",!y&&Q.complete),_.classList.toggle("is-partial",!y&&Q.partial)}else{const Q=String(e.activeExam.answers?.[p]??"").trim()!=="";_.classList.toggle("answered",!y&&Q)}}}});const g=document.getElementById("btn-toggle-qmap");g&&(g.onclick=()=>{const c=(e.data?.exams||[]).find(p=>p.id===e.activeExam?.examId);if(ct()&&c?.mode!=="pdf_sheet"){const p=document.getElementById("exam-qmap-panel");p&&p.scrollIntoView({behavior:"smooth",block:"nearest"});return}e.examShowQMap=!e.examShowQMap,T()}),["exam-qmap-backdrop","btn-close-qmap"].forEach(c=>{const p=document.getElementById(c);p&&(p.onclick=()=>{e.examShowQMap&&(e.examShowQMap=!1,T())})}),document.querySelectorAll("[data-jump-q]").forEach(c=>{c.onclick=()=>{const p=c.getAttribute("data-jump-q");C.innerWidth<768&&e.examShowQMap&&(e.examShowQMap=!1,T());const y=document.getElementById(`q-card-${p}`);y&&y.scrollIntoView({behavior:"smooth",block:"start"})}});const A=document.getElementById("btn-submit-exam");A&&(A.onclick=()=>{const c=e.activeExam,y=(e.data?.exams||[]).find(_=>_.id===c?.examId)?.questions?.length||0,I=vn(c);if(le().examConfirmSubmit&&y>0&&I<y){const _=y-I;Ae({title:"X\xE1c nh\u1EADn n\u1ED9p b\xE0i",message:`B\u1EA1n m\u1EDBi tr\u1EA3 l\u1EDDi ${I}/${y} c\xE2u (c\xF2n ${_} c\xE2u ch\u01B0a ch\u1ECDn). B\u1EA1n c\xF3 ch\u1EAFc ch\u1EAFn mu\u1ED1n n\u1ED9p b\xE0i ngay kh\xF4ng?`,confirmLabel:"N\u1ED9p b\xE0i ngay",cancelLabel:"L\xE0m ti\u1EBFp",danger:!1,onConfirm:()=>xn(!1)});return}xn(!1)});const N=document.getElementById("btn-cancel-lab-autologout");N&&(N.onclick=()=>{wt(),e.activeExam&&(e.activeExam.labAutoLogoutCancelled=!0);const c=document.getElementById("lab-autologout-banner");c&&c.remove(),U("\u0110\xE3 h\u1EE7y t\u1EF1 \u0111\u1ED9ng \u0111\u0103ng xu\u1EA5t.","info")});const L=()=>{wt(),St(),e.activeExam?.timerId&&clearInterval(e.activeExam.timerId),kt();try{document.fullscreenElement&&typeof document.exitFullscreen=="function"&&Promise.resolve(document.exitFullscreen()).catch(()=>{})}catch{}e.activeExam=null,e.examShowQMap=!1},B=()=>{L(),e.currentUser?.role==="teacher"&&!e.previewingAsStudent?(e.screen="teacher",Z(),T()):dt("exams")},v=document.getElementById("btn-exit-exam");v&&(v.onclick=()=>{if(e.activeExam&&!e.activeExam.result){Ae({title:"Tho\xE1t kh\u1ECFi ph\xF2ng thi?",message:"Em ch\u01B0a n\u1ED9p b\xE0i l\xE0m hi\u1EC7n t\u1EA1i. N\u1EBFu tho\xE1t ra ngo\xE0i, \u0111\xE1p \xE1n \u0111ang ch\u1ECDn c\xF3 th\u1EC3 ch\u01B0a \u0111\u01B0\u1EE3c ghi nh\u1EADn.",confirmLabel:"Tho\xE1t ph\xF2ng thi",danger:!0,onConfirm:B});return}B()});const E=()=>{L(),e.currentUser?.role==="teacher"&&!e.previewingAsStudent?(e.screen="teacher",Z(),T()):dt("home")},w=c=>{if(L(),e.currentUser?.role==="teacher"){e.screen="teacher",e.teacherTab="grades",e.teacherGradeExamFilter=c||"all",e.teacherGradeClassFilter="all",e.teacherGradeSearch="",e.teacherGradeLimit=je,Z(),T();return}e.screen="student",zt(c,"leaderboard")},D=document.getElementById("btn-exam-back-dash");D&&(D.onclick=E),document.querySelectorAll("[data-eresult-home]").forEach(c=>{c.onclick=E});const M=document.getElementById("btn-result-to-leaderboard");M&&(M.onclick=()=>w(M.getAttribute("data-exam-id"))),document.querySelectorAll("[data-eresult-lb]").forEach(c=>{c.onclick=()=>w(c.getAttribute("data-eresult-lb"))});const H=document.getElementById("btn-eresult-view-answers");H&&(H.onclick=()=>{e.activeExam&&(e.activeExam.resultView="answers",e.activeExam.resultMenuOpen=!1,Z(),T(),C.scrollTo({top:0,behavior:"instant"}))});const W=document.getElementById("btn-eresult-back-summary");W&&(W.onclick=()=>{e.activeExam&&(e.activeExam.resultView="summary",e.activeExam.resultMenuOpen=!1,Z(),T(),C.scrollTo({top:0,behavior:"instant"}))});const V=document.getElementById("btn-eresult-mobile-menu");if(V&&(V.onclick=c=>{c.stopPropagation(),e.activeExam&&(e.activeExam.resultMenuOpen=!e.activeExam.resultMenuOpen,T())}),e._eresultOutsideClick&&(document.removeEventListener("click",e._eresultOutsideClick),e._eresultOutsideClick=null),e.activeExam?.resultMenuOpen){const c=p=>{const y=document.getElementById("eresult-mobile-dropdown"),I=document.getElementById("btn-eresult-mobile-menu");y&&y.contains(p.target)||I&&I.contains(p.target)||(document.removeEventListener("click",c),e._eresultOutsideClick=null,e.activeExam?.resultMenuOpen&&(e.activeExam.resultMenuOpen=!1,T()))};e._eresultOutsideClick=c,setTimeout(()=>{e._eresultOutsideClick===c&&document.addEventListener("click",c)},0)}const R=document.getElementById("btn-play-exam-tts");R&&(R.onclick=()=>{const c=(e.data?.exams||[]).find(p=>p.id===e.activeExam?.examId);c?.ttsAudioScript&&Ft(c.ttsAudioScript)});const F=document.getElementById("btn-stop-exam-tts");F&&(F.onclick=kt),document.querySelectorAll("[data-teacher-tab]").forEach(c=>{c.closest("#mobile-dock-more")||(c.onclick=()=>{Kt=!0,ne=null,tt=null,e.teacherTab=c.getAttribute("data-teacher-tab"),e.courseJourneyCourseId=null,e.courseJourneyPreviewMode=!1,Z(),T()})}),e.screen==="teacher"&&e.teacherTab==="students"&&C.MS_MAI_ACCOUNTS_STUDIO&&typeof C.MS_MAI_ACCOUNTS_STUDIO.bind=="function"&&C.MS_MAI_ACCOUNTS_STUDIO.bind(zs()),e.screen==="teacher"&&e.teacherTab==="publicHtml"&&C.MS_MAI_PUBLIC_HTML_STUDIO&&typeof C.MS_MAI_PUBLIC_HTML_STUDIO.bindEvents=="function"&&C.MS_MAI_PUBLIC_HTML_STUDIO.bindEvents(Js()),e.screen==="teacher"&&e.teacherTab==="analytics"&&C.MS_MAI_ANALYTICS_STUDIO&&typeof C.MS_MAI_ANALYTICS_STUDIO.bind=="function"&&C.MS_MAI_ANALYTICS_STUDIO.bind(Zs()),e.screen==="teacher"&&e.teacherTab==="collections"&&C.MS_MAI_COLLECTIONS_STUDIO&&typeof C.MS_MAI_COLLECTIONS_STUDIO.bind=="function"&&C.MS_MAI_COLLECTIONS_STUDIO.bind(Qs());const z=document.getElementById("mat-file-input"),P=document.getElementById("mat-title-input"),j=document.getElementById("mat-cat-input"),q=document.getElementById("mat-web-url-input"),G=document.getElementById("mat-web-url-error"),J=document.getElementById("mat-drive-url-input"),ae=document.getElementById("mat-drive-url-error"),re=document.getElementById("mat-submit-error"),Y=document.getElementById("mat-submit-btn"),oe=()=>{Y&&(Y.disabled=!Qa())},ce=c=>{e.materialStepError=c,re&&(re.textContent=c,re.classList.toggle("hidden",!c)),c&&U(c,"error")},He=async c=>{if(!c)return;const p=ve(c.name);if(!No.has(p)){e.materialStepError="\u0110\u1ECBnh d\u1EA1ng file ch\u01B0a h\u1ED7 tr\u1EE3. Vui l\xF2ng ch\u1ECDn PDF, Word, Video MP4, MP3, \u1EA2nh, HTML ho\u1EB7c ZIP.",e.materialUploadStep===2&&e.materialUploadMode==="file"&&(me=c,ne={error:e.materialStepError,fileName:c.name}),T(),U(e.materialStepError,"error");return}if(c.size<=0){e.materialStepError="T\u1EC7p \u0111ang tr\u1ED1ng (0 byte). Vui l\xF2ng ch\u1ECDn t\u1EC7p kh\xE1c.",T(),U(e.materialStepError,"error");return}const y=p===".html"||p===".htm"||p===".zip";if(!y&&c.size>Ji){e.materialStepError=`T\u1EC7p "${c.name}" (${Pe(c.size)}) v\u01B0\u1EE3t qu\xE1 gi\u1EDBi h\u1EA1n 15 MB. H\xE3y ch\u1ECDn t\u1EC7p nh\u1ECF h\u01A1n ho\u1EB7c d\xF9ng Link Google Drive.`,e.materialUploadStep===2&&e.materialUploadMode==="file"&&(me=c,ne={error:e.materialStepError,fileName:c.name}),T(),U(e.materialStepError,"error");return}if(e.materialStepError="",me=c,ne=null,qe=null,e.materialUploadMode="file",e.materialUploadStep=2,e.materialTitle=Xi(c.name),e.materialCategory=Qi("file",c.name),p===".html"||p===".htm"){const I=c,_=(async()=>{try{const O=await Ya(I);if(me!==I)return;ne=O}catch(O){if(me!==I)return;const K=O?.message||"Kh\xF4ng th\u1EC3 \u0111\u1ECDc t\u1EC7p HTML.";ne={error:K,fileName:I.name},U(K,"error")}})();tt=_,await _,me===I&&T();return}if(T(),y){const I=c;tt=(async()=>{try{const _=await ei(I);if(me!==I)return;ne=_}catch(_){if(me!==I)return;const O=_?.message||"Kh\xF4ng th\u1EC3 \u0111\u1ECDc g\xF3i \u1EE9ng d\u1EE5ng HTML.";ne={error:O,fileName:I.name},U(O,"error")}finally{if(me===I&&e.teacherTab==="materials"&&e.materialUploadMode==="file"&&e.materialUploadStep===2){const _=document.getElementById("mat-title-input"),O=document.getElementById("mat-cat-input"),K=document.getElementById("mat-text-input");_&&(e.materialTitle=_.value),O&&O.value&&(e.materialCategory=O.value),K&&(e.materialNotes=K.value);const Q=document.activeElement?.id||"",ee=document.activeElement?.selectionStart,X=document.activeElement?.selectionEnd;if(T(),Q){const se=document.getElementById(Q);if(se&&typeof se.focus=="function"&&(se.focus(),typeof ee=="number"&&typeof se.setSelectionRange=="function"))try{se.setSelectionRange(ee,X??ee)}catch{}}}}})()}},ht=()=>{const c=document.getElementById("mat-file-input");c&&(c.value="",c.click())},Fe=document.getElementById("btn-mat-choose-file");Fe&&(Fe.onclick=ht);const Qe=document.getElementById("btn-mat-change-file");Qe&&(Qe.onclick=ht);const It=document.getElementById("btn-mat-choose-weblink");It&&(It.onclick=()=>{We(),e.materialUploadMode="weblink",e.materialUploadStep=2,e.materialCategory="Link web",T(),setTimeout(()=>document.getElementById("mat-web-url-input")?.focus(),0)});const Ye=document.getElementById("btn-mat-choose-drive");Ye&&(Ye.onclick=()=>{We(),e.materialUploadMode="drive",e.materialUploadStep=2,e.materialCategory="T\xE0i li\u1EC7u",T(),setTimeout(()=>document.getElementById("mat-drive-url-input")?.focus(),0)});const ft=document.getElementById("btn-mat-switch-source");ft&&(ft.onclick=()=>{We(),T()});const la=document.getElementById("btn-mat-cancel-wizard");la&&(la.onclick=()=>{We(),T()}),z&&(z.onchange=()=>{const c=z.files?.[0]||null;c&&He(c)}),document.querySelectorAll("[data-mat-dropzone]").forEach(c=>{c.addEventListener("dragenter",p=>{p.preventDefault(),c.classList.add("is-dragover")}),c.addEventListener("dragover",p=>{p.preventDefault(),c.classList.add("is-dragover")}),c.addEventListener("dragleave",p=>{c.contains(p.relatedTarget)||c.classList.remove("is-dragover")}),c.addEventListener("drop",p=>{p.preventDefault(),c.classList.remove("is-dragover");const y=p.dataTransfer?.files?.[0]||null;y&&He(y)})});const da=async()=>{const c=rt(e.materialWebUrl);if(!c.valid){G&&(G.textContent=c.error,G.classList.remove("hidden")),U(c.error,"warning"),q?.focus();return}const p=++yt,y=Zn(c.url),I=!!y||!Jn(c.url);e.materialWebUrl=c.url,e.materialWebConfirmed=!0,e.materialWebPreview=null,e.materialWebPreviewLoading=!0,e.materialWebForceIframe=!1,e.materialStepError="",String(e.materialTitle||"").trim()||(e.materialTitle=c.host),T(),setTimeout(()=>{const _=document.getElementById("mat-title-input");_&&_.focus()},0);try{const _=await fetch("/api/link-preview",{method:"POST",headers:ye({"Content-Type":"application/json"}),body:JSON.stringify({url:c.url})}),O=await _.json().catch(()=>null);if(p!==yt||!e.materialWebConfirmed)return;if(_.ok&&O&&O.ok){e.materialWebPreview=O;const K=String(O.title||"").trim(),Q=String(e.materialTitle||"").trim();K&&(!Q||Q===c.host)&&(e.materialTitle=K)}else e.materialWebPreview={ok:!0,url:c.url,embedUrl:y,host:c.host,siteName:dn(c.host),title:"",description:"",image:"",favicon:`https://www.google.com/s2/favicons?domain=${encodeURIComponent(c.host)}&sz=64`,embeddable:I}}catch{if(p!==yt||!e.materialWebConfirmed)return;e.materialWebPreview={ok:!0,url:c.url,embedUrl:y,host:c.host,siteName:dn(c.host),title:"",description:"",image:"",favicon:`https://www.google.com/s2/favicons?domain=${encodeURIComponent(c.host)}&sz=64`,embeddable:I}}finally{p===yt&&e.materialWebConfirmed&&(e.materialWebPreviewLoading=!1,T())}};q&&(q.oninput=c=>{e.materialWebUrl=c.target.value,e.materialWebConfirmed=!1,e.materialWebPreview=null,e.materialWebPreviewLoading=!1,e.materialWebForceIframe=!1,yt+=1,e.materialStepError="";const p=c.target.value.trim(),y=rt(p);if(G){const I=!!p&&!y.valid;G.textContent=I?y.error:"",G.classList.toggle("hidden",!I)}oe()},q.onkeydown=c=>{c.key==="Enter"&&(c.preventDefault(),da())});const _e=document.getElementById("btn-mat-confirm-weblink");_e&&(_e.onclick=da);const Tt=document.getElementById("btn-mat-edit-weblink");Tt&&(Tt.onclick=()=>{e.materialWebConfirmed=!1,e.materialWebPreview=null,e.materialWebPreviewLoading=!1,e.materialWebForceIframe=!1,yt+=1,T(),setTimeout(()=>document.getElementById("mat-web-url-input")?.focus(),0)});const ua=document.getElementById("btn-mat-try-embed-weblink");ua&&(ua.onclick=()=>{e.materialWebForceIframe=!0,T()});const Cn=document.getElementById("btn-mat-hide-embed-weblink");Cn&&(Cn.onclick=()=>{e.materialWebForceIframe=!1,T()});const ma=()=>{const c=qt(e.materialDriveUrl);if(!c.valid){ae&&(ae.textContent=c.error,ae.classList.remove("hidden")),U(c.error,"warning"),J?.focus();return}e.materialDriveUrl=c.url,e.materialDriveConfirmed=!0,e.materialStepError="",T(),setTimeout(()=>{const p=document.getElementById("mat-title-input");p&&!p.value.trim()&&p.focus()},0)};J&&(J.oninput=c=>{e.materialDriveUrl=c.target.value,e.materialDriveConfirmed=!1,e.materialStepError="";const p=c.target.value.trim(),y=qt(p);if(ae){const I=!!p&&!y.valid;ae.textContent=I?y.error:"",ae.classList.toggle("hidden",!I)}oe()},J.onkeydown=c=>{c.key==="Enter"&&(c.preventDefault(),ma())});const Jt=document.getElementById("btn-mat-confirm-drive");Jt&&(Jt.onclick=ma);const pa=document.getElementById("btn-mat-edit-drive");pa&&(pa.onclick=()=>{e.materialDriveConfirmed=!1,T(),setTimeout(()=>document.getElementById("mat-drive-url-input")?.focus(),0)}),P&&(P.oninput=c=>{e.materialTitle=c.target.value,e.materialStepError="",oe()}),j&&(j.onchange=c=>{e.materialCategory=c.target.value||"T\xE0i li\u1EC7u"}),document.querySelectorAll("[data-mat-class-pick]").forEach(c=>{c.onclick=()=>{const p=c.getAttribute("data-mat-class-pick");if(p==="ALL")e.materialSelectedClasses=[];else{const y=Array.isArray(e.materialSelectedClasses)?[...e.materialSelectedClasses]:[],I=y.indexOf(p);I>=0?y.splice(I,1):y.push(p),e.materialSelectedClasses=y}T()}}),document.querySelectorAll("[data-mat-group-pick]").forEach(c=>{c.onclick=()=>{const p=c.getAttribute("data-mat-group-pick");if(!p)return;const{groups:y}=Es(),I=y.find(K=>K.id===p);if(!I||!I.classes.length)return;const _=Array.isArray(e.materialSelectedClasses)?[...e.materialSelectedClasses]:[];if(I.classes.every(K=>_.includes(K))){const K=new Set(I.classes);e.materialSelectedClasses=_.filter(Q=>!K.has(Q))}else{const K=new Set(_);I.classes.forEach(Q=>K.add(Q)),e.materialSelectedClasses=Array.from(K)}T()}});const Zt=document.getElementById("btn-mat-toggle-notes");Zt&&(Zt.onclick=()=>{e.materialShowNotes=!e.materialShowNotes,Zt.setAttribute("aria-expanded",e.materialShowNotes?"true":"false"),Zt.textContent=e.materialShowNotes?"\u2212 \u1EA8n ghi ch\xFA b\u1ED5 sung":"+ Th\xEAm ghi ch\xFA ho\u1EB7c link (kh\xF4ng b\u1EAFt bu\u1ED9c)";const c=document.getElementById("mat-notes-collapse");c&&(c.classList.toggle("hidden",!e.materialShowNotes),e.materialShowNotes?c.classList.add("mt-2"):c.classList.remove("mt-2")),e.materialShowNotes&&document.getElementById("mat-text-input")?.focus()});const En=document.getElementById("mat-text-input");En&&(En.oninput=c=>{e.materialNotes=c.target.value});const ha=document.getElementById("teacher-upload-material-form");ha&&(ha.onsubmit=async c=>{if(c.preventDefault(),jt)return;const p=String(document.getElementById("mat-title-input")?.value||e.materialTitle||"").trim(),y=document.getElementById("mat-cat-input")?.value||e.materialCategory||"T\xE0i li\u1EC7u",I=Uo(),_=String(document.getElementById("mat-text-input")?.value||e.materialNotes||"").trim(),O=e.materialUploadMode;if(!p){ce("Vui l\xF2ng nh\u1EADp t\xEAn t\xE0i li\u1EC7u tr\u01B0\u1EDBc khi \u0111\u0103ng."),document.getElementById("mat-title-input")?.focus();return}const K=(te,we)=>{qe={text:te,pct:we};const gt=document.getElementById("mat-source-file-status"),wa=document.getElementById("mat-html-progress-bar");gt&&te&&(gt.textContent=te),wa&&(wa.style.width=`${Math.max(0,Math.min(100,we))}%`)};let Q=!1,ee=null,X="",se=null;if(O==="weblink"){const te=rt(document.getElementById("mat-web-url-input")?.value||e.materialWebUrl);if(!te.valid){ce(te.error),document.getElementById("mat-web-url-input")?.focus();return}se=te}else if(O==="drive"){const te=qt(document.getElementById("mat-drive-url-input")?.value||e.materialDriveUrl);if(!te.valid){ce(te.error),document.getElementById("mat-drive-url-input")?.focus();return}X=te.url}else if(O==="file"){if(!me){ce("Ch\u01B0a c\xF3 t\u1EC7p \u0111\u01B0\u1EE3c ch\u1ECDn. Vui l\xF2ng ch\u1ECDn t\u1EC7p t\u1EEB m\xE1y.");return}const te=ve(me.name);if(te===".html"||te===".htm"||te===".zip"){if(Q=!0,tt&&await tt,!ne||ne.error){ce(ne?.error||"G\xF3i \u1EE9ng d\u1EE5ng HTML kh\xF4ng h\u1EE3p l\u1EC7.");return}const gt=document.getElementById("mat-html-entry-select")?.value||ne.entryFile||"index.html";ee={...ne,entryFile:gt}}else if(me.size>Ji){ce("T\u1EC7p v\u01B0\u1EE3t qu\xE1 gi\u1EDBi h\u1EA1n 15 MB. Vui l\xF2ng d\xF9ng Link Google Drive.");return}}else{ce("Vui l\xF2ng ch\u1ECDn c\xE1ch \u0111\u0103ng t\xE0i li\u1EC7u.");return}if(jt=!0,oe(),Y){const te=Y.querySelector("span");te&&(te.textContent="\u0110ang \u0111\u0103ng t\xE0i li\u1EC7u...")}ce("");try{if(Q&&ee){const Se=`app-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`,$e=ee.entryFile||"index.html",Yt=$e.split("/").filter(Boolean).map(Lt=>encodeURIComponent(Lt)).join("/")||"index.html",Sa=ee.files.length;K(`\u0110ang t\u1EA3i \u1EE9ng d\u1EE5ng l\xEAn (0/${Sa} file)...`,12);try{await ti(Se,ee.files,(Lt,Qc,Qr,vi)=>{const Yc=vi>0?Math.max(15,Math.round(Qr/vi*100)):100;K(`\u0110ang t\u1EA3i g\xF3i HTML (${Qr}/${vi} file \xB7 \u0111\u1EE3t ${Lt}/${Qc})...`,Yc)})}catch(Lt){throw Wt({appKey:Se}).catch(()=>{}),Lt}K("\u0110ang l\u01B0u v\xE0o h\u1EC7 th\u1ED1ng...",100),e.data.materials=Array.isArray(e.data.materials)?e.data.materials:[];const bi=`mat-${Date.now()}`;if(e.data.materials.unshift({id:bi,title:p,category:y||"\u1EE8ng d\u1EE5ng HTML",targetClass:I,sourceType:O==="html"?"html":"file",fileType:ee.kind==="zip"?"HTML_ZIP":"HTML",fileSize:Pe(ee.totalBytes),uploadedAt:new Date().toISOString().slice(0,10),downloads:0,fileUrl:`/html-apps/${Se}/${Yt}`,appKey:Se,entryFile:$e,bundleFileCount:Sa,isHtmlApp:!0,previewText:_}),!await Ie(!0))throw e.data.materials=e.data.materials.filter(Lt=>Lt.id!==bi),Wt({appKey:Se}).catch(()=>{}),new Error("Kh\xF4ng th\u1EC3 l\u01B0u d\u1EEF li\u1EC7u t\xE0i li\u1EC7u l\xEAn m\xE1y ch\u1EE7. Vui l\xF2ng th\u1EED l\u1EA1i.");We(),T(),U("\u0110\xE3 \u0111\u0103ng th\xE0nh c\xF4ng!","success");return}if(O==="weblink"&&se){e.data.materials=Array.isArray(e.data.materials)?e.data.materials:[];const Se=`mat-${Date.now()}`,$e=e.materialWebPreview,Yt=Zn(se.url),Sa=$e?{title:String($e.title||"").slice(0,160),description:String($e.description||"").slice(0,240),image:String($e.image||"").slice(0,500),siteName:String($e.siteName||dn(se.host)).slice(0,80),favicon:String($e.favicon||"").slice(0,300),host:String($e.host||se.host).slice(0,120),embeddable:!!$e.embeddable,embedUrl:String($e.embedUrl||"").slice(0,500)}:{host:se.host,siteName:dn(se.host),embeddable:!!Yt||!Jn(se.url),embedUrl:Yt};if(e.data.materials.unshift({id:Se,title:p,category:y||"Link web",targetClass:I,sourceType:"weblink",fileType:"WEB",fileSize:se.host,uploadedAt:new Date().toISOString().slice(0,10),downloads:0,fileUrl:se.url,previewText:_,linkPreview:Sa}),!await Ie(!0))throw e.data.materials=e.data.materials.filter(Zr=>Zr.id!==Se),new Error("Kh\xF4ng th\u1EC3 l\u01B0u d\u1EEF li\u1EC7u link web l\xEAn m\xE1y ch\u1EE7. Vui l\xF2ng th\u1EED l\u1EA1i.");We(),T(),U("\u0110\xE3 \u0111\u0103ng link web th\xE0nh c\xF4ng!","success");return}if(O==="drive"){e.data.materials=Array.isArray(e.data.materials)?e.data.materials:[];const Se=`mat-${Date.now()}`;if(e.data.materials.unshift({id:Se,title:p,category:y||"T\xE0i li\u1EC7u",targetClass:I,sourceType:"drive",fileType:"DRIVE",fileSize:"Google Drive",uploadedAt:new Date().toISOString().slice(0,10),downloads:0,fileUrl:X,previewText:_}),!await Ie(!0))throw e.data.materials=e.data.materials.filter(Yt=>Yt.id!==Se),new Error("Kh\xF4ng th\u1EC3 l\u01B0u d\u1EEF li\u1EC7u t\xE0i li\u1EC7u l\xEAn m\xE1y ch\u1EE7. Vui l\xF2ng th\u1EED l\u1EA1i.");We(),T(),U("\u0110\xE3 \u0111\u0103ng th\xE0nh c\xF4ng!","success");return}const te=me,we=(te.name.split(".").pop()||"FILE").toUpperCase(),gt=Pe(te.size);K(`${gt} \xB7 \u0110ang t\u1EA3i t\u1EC7p l\xEAn m\xE1y ch\u1EE7...`,55);const wa=await Kn(te);K(`${gt} \xB7 \u0110\xE3 t\u1EA3i xong \u2713`,100),e.data.materials=Array.isArray(e.data.materials)?e.data.materials:[];const Jr=`mat-${Date.now()}`;if(e.data.materials.unshift({id:Jr,title:p,category:y||Qi("file",te.name),targetClass:I,sourceType:"file",fileType:we,fileSize:gt,uploadedAt:new Date().toISOString().slice(0,10),downloads:0,fileUrl:wa.url,previewText:_}),!await Ie(!0))throw e.data.materials=e.data.materials.filter(Se=>Se.id!==Jr),new Error("Kh\xF4ng th\u1EC3 l\u01B0u d\u1EEF li\u1EC7u t\xE0i li\u1EC7u l\xEAn m\xE1y ch\u1EE7. Vui l\xF2ng th\u1EED l\u1EA1i.");We(),T(),U("\u0110\xE3 \u0111\u0103ng th\xE0nh c\xF4ng!","success")}catch(te){qe=null,ce(`Kh\xF4ng th\u1EC3 \u0111\u0103ng t\xE0i li\u1EC7u: ${te?.message||"L\u1ED7i k\u1EBFt n\u1ED1i m\xE1y ch\u1EE7."}`)}finally{jt=!1,oe();const te=document.getElementById("mat-submit-btn");if(te){const we=te.querySelector("span");we&&(we.textContent="\u0110\u0103ng t\xE0i li\u1EC7u cho h\u1ECDc sinh"),te.disabled=!Qa()}}});const fa=(c=document)=>{c.querySelectorAll("[data-view-material]").forEach(p=>{p.onclick=()=>li(p.getAttribute("data-view-material"))}),c.querySelectorAll("[data-del-material]").forEach(p=>{p.onclick=()=>{const y=p.getAttribute("data-del-material"),I=(e.data.materials||[]).find(O=>O.id===y),_=I?.title||y;Ae({title:"X\xE1c nh\u1EADn x\xF3a t\xE0i li\u1EC7u",message:`B\u1EA1n c\xF3 ch\u1EAFc ch\u1EAFn mu\u1ED1n x\xF3a t\xE0i li\u1EC7u "${_}" kh\xF4ng? H\u1ECDc sinh s\u1EBD kh\xF4ng c\xF2n xem \u0111\u01B0\u1EE3c t\xE0i li\u1EC7u n\xE0y.`,confirmLabel:"X\xF3a t\xE0i li\u1EC7u",cancelLabel:"H\u1EE7y",danger:!0,onConfirm:async()=>{if(I&&Ot(I))try{await Wt(I)}catch(O){U(O.message||"Kh\xF4ng th\u1EC3 x\xF3a g\xF3i \u1EE9ng d\u1EE5ng tr\xEAn m\xE1y ch\u1EE7.","error");return}sc(y),e.data.materials=(e.data.materials||[]).filter(O=>O.id!==y),await Ie(),T(),U(`\u0110\xE3 x\xF3a t\xE0i li\u1EC7u "${_}".`,"info")}})}})},At=document.getElementById("teacher-materials-list");At&&fa(At);const ga=document.getElementById("teacher-mat-search-input");ga&&(ga.oninput=c=>{e.teacherMaterialSearch=c.target.value;const p=document.getElementById("teacher-materials-list");p&&(p.innerHTML=Os(e.data.materials||[],e.teacherMaterialSearch),fa(p))}),e.screen==="teacher"&&e.teacherTab==="exams"&&C.MS_MAI_EXAM_STUDIO&&typeof C.MS_MAI_EXAM_STUDIO.bind=="function"&&C.MS_MAI_EXAM_STUDIO.bind(Ws());const De=document.getElementById("tab-course-list");De&&(De.onclick=()=>{e.courseSubTab="list",e.courseFormError="",Z(),T()});const In=document.getElementById("tab-course-create");In&&(In.onclick=()=>{e.courseSubTab!=="editor"&&aa()});const Tn=document.getElementById("btn-header-create-course");Tn&&(Tn.onclick=()=>aa());const An=document.getElementById("btn-empty-create-course");An&&(An.onclick=()=>aa()),document.querySelectorAll("[data-edit-course]").forEach(c=>{c.onclick=()=>hn(c.getAttribute("data-edit-course"))}),document.querySelectorAll("[data-delete-course]").forEach(c=>{c.onclick=p=>{p&&p.stopPropagation&&p.stopPropagation();const y=c.getAttribute("data-delete-course"),I=e.data?.courses||[],_=I.find(Q=>Q.id===y);if(!_)return;const K=ge(_).units.reduce((Q,ee)=>Q+(ee.items||[]).length,0);Ae({title:"X\xF3a kh\xF3a h\u1ECDc",message:`B\u1EA1n c\xF3 ch\u1EAFc mu\u1ED1n x\xF3a kh\xF3a h\u1ECDc "${_.title}" (${K} b\xE0i h\u1ECDc)? Thao t\xE1c n\xE0y kh\xF4ng th\u1EC3 ho\xE0n t\xE1c.`,confirmLabel:"X\xF3a kh\xF3a h\u1ECDc",cancelLabel:"H\u1EE7y",danger:!0,onConfirm:async()=>{const Q=I.slice();if(e.data.courses=I.filter(X=>X.id!==y),!await Ie(!0)){e.data.courses=Q,T(),U("Kh\xF4ng th\u1EC3 x\xF3a kh\xF3a h\u1ECDc. Vui l\xF2ng th\u1EED l\u1EA1i.","error");return}e.courseEditingId===y&&(ta(),e.courseSubTab="list"),Z(),T(),U(`\u0110\xE3 x\xF3a kh\xF3a h\u1ECDc "${_.title}".`,"success")}})}});const ur=document.getElementById("btn-course-back-list");ur&&(ur.onclick=()=>{ta(),e.courseSubTab="list",Z(),T()});const mr=()=>{const c=e.courseStudioDraft,p=e.courseStudioSelectedUnitIdx,y=e.courseStudioSelectedItemIdx;e.courseStudioView==="item_editor"&&c?.units?.[p]?.items&&(e.courseStudioIsNewItem?(c.units[p].items.splice(y,1),e.courseStudioIsNewItem=!1):e.courseStudioItemSnapshot&&c.units[p].items[y]&&(c.units[p].items[y]=Rt(e.courseStudioItemSnapshot,y)))};document.querySelectorAll("[data-cadmin-nav]").forEach(c=>{c.onclick=()=>{const p=c.getAttribute("data-cadmin-nav")||"hub";e.courseStudioView==="item_editor"?mr():de(),e.courseStudioRenamingTopic=!1,e.courseFormError="",e.courseStudioView=p,Z(),T(),Ne()}});const pr=document.getElementById("btn-cadmin-preview-student");pr&&(pr.onclick=()=>{de(),e.courseStudioReturnView=e.courseStudioView==="students"?"students":e.courseStudioView==="publish"?"publish":"hub",e.courseStudioView="preview",e.courseJourneyTab="journey",e.courseJourneySelectedDay=null,Z(),T(),Ne()});const hr=document.getElementById("btn-cadmin-exit-preview");hr&&(hr.onclick=()=>{e.courseStudioView=e.courseStudioReturnView||"hub",e.courseJourneyCourseId=null,e.courseJourneyPreviewMode=!1,Z(),T()});const fr=document.getElementById("btn-cadmin-toggle-publish");fr&&(fr.onclick=async()=>{e.courseStudioDraft&&(e.courseStudioDraft.status==="published"?await xe({unpublish:!0}):await xe({publish:!0}))});const gr=document.getElementById("btn-cadmin-add-topic");gr&&(gr.onclick=async()=>{if(!e.courseStudioDraft)return;const c=e.courseStudioDraft.units||[];c.push({id:Wa("unit"),title:`UNIT ${c.length+1}`,visible:!1,items:[]}),e.courseStudioDraft.units=c,T(),await xe({publish:!1,silent:!0}),U(`\u0110\xE3 th\xEAm ch\u1EE7 \u0111\u1EC1 UNIT ${c.length}.`,"success")}),document.querySelectorAll("[data-topic-visible-toggle]").forEach(c=>{c.onclick=async p=>{p&&p.stopPropagation&&p.stopPropagation();const y=parseInt(c.getAttribute("data-topic-visible-toggle"),10),I=e.courseStudioDraft?.units?.[y];I&&(I.visible=I.visible===!1,T(),await xe({publish:!1,silent:!0}),U(I.visible?`\u0110\xE3 b\u1EADt hi\u1EC3n th\u1ECB "${I.title}" v\u1EDBi h\u1ECDc sinh.`:`\u0110\xE3 \u1EA9n "${I.title}" kh\u1ECFi h\u1ECDc sinh.`,"info"))}}),document.querySelectorAll("[data-open-topic]").forEach(c=>{c.onclick=p=>{if(p.target&&p.target.closest&&p.target.closest(".cadmin-drag-handle, .cadmin-move-group, .cadmin-move-btn, [data-topic-visible-toggle]"))return;const y=parseInt(c.getAttribute("data-open-topic"),10);Number.isNaN(y)||(e.courseStudioTopicIdx=y,e.courseStudioItemTypeFilter="all",e.courseStudioRenamingTopic=!1,e.courseStudioView="topic_detail",Z(),T())}}),document.querySelectorAll(".cadmin-move-group").forEach(c=>{c.onclick=p=>{p&&p.stopPropagation&&p.stopPropagation()}}),document.querySelectorAll("[data-move-topic-up]").forEach(c=>{c.onclick=p=>{p&&p.stopPropagation&&p.stopPropagation();const y=parseInt(c.getAttribute("data-move-topic-up"),10);Number.isNaN(y)||y<=0||gn(y,y-1)}}),document.querySelectorAll("[data-move-topic-down]").forEach(c=>{c.onclick=p=>{p&&p.stopPropagation&&p.stopPropagation();const y=parseInt(c.getAttribute("data-move-topic-down"),10),I=e.courseStudioDraft?.units?.length||0;Number.isNaN(y)||y>=I-1||gn(y,y+1)}}),document.querySelectorAll('.cadmin-topic-card[draggable="true"]').forEach(c=>{c.ondragstart=p=>{const y=parseInt(c.getAttribute("data-topic-idx"),10);Number.isNaN(y)||(Ve=y,Re=null,c.classList.add("is-dragging"),p.dataTransfer&&(p.dataTransfer.effectAllowed="move",p.dataTransfer.setData("text/plain",`topic:${y}`)))},c.ondragover=p=>{Ve!==null&&(p.preventDefault(),c.classList.add("is-drag-over"))},c.ondragleave=()=>{c.classList.remove("is-drag-over")},c.ondrop=p=>{if(Ve===null)return;p.preventDefault(),c.classList.remove("is-drag-over");const y=parseInt(c.getAttribute("data-topic-idx"),10),I=Ve;Ve=null,!Number.isNaN(I)&&!Number.isNaN(y)&&I!==y&&gn(I,y)},c.ondragend=()=>{Ve=null,document.querySelectorAll(".cadmin-topic-card").forEach(p=>{p.classList.remove("is-dragging","is-drag-over")})}}),document.querySelectorAll("[data-topic-drag-handle]").forEach(c=>{c.onclick=p=>{p&&p.stopPropagation&&p.stopPropagation()},c.onkeydown=p=>{const y=parseInt(c.getAttribute("data-topic-drag-handle"),10),I=e.courseStudioDraft?.units?.length||0;Number.isNaN(y)||(p.key==="ArrowUp"&&y>0?(p.preventDefault(),gn(y,y-1),document.querySelector(`[data-topic-drag-handle="${y-1}"]`)?.focus()):p.key==="ArrowDown"&&y<I-1&&(p.preventDefault(),gn(y,y+1),document.querySelector(`[data-topic-drag-handle="${y+1}"]`)?.focus()))}});const br=document.getElementById("btn-cadmin-rename-topic");br&&(br.onclick=()=>{if(e.courseStudioRenamingTopic=!e.courseStudioRenamingTopic,T(),e.courseStudioRenamingTopic){const c=document.getElementById("cadmin-rename-topic-input");c&&(c.focus(),c.select())}});const vr=async()=>{const c=document.getElementById("cadmin-rename-topic-input"),p=e.courseStudioTopicIdx,y=e.courseStudioDraft?.units?.[p];if(!y||!c)return;const I=c.value.trim();if(!I){U("T\xEAn ch\u1EE7 \u0111\u1EC1 kh\xF4ng \u0111\u01B0\u1EE3c \u0111\u1EC3 tr\u1ED1ng.","warning"),c.focus();return}y.title=I,e.courseStudioRenamingTopic=!1,T(),await xe({publish:!1,silent:!0}),U(`\u0110\xE3 \u0111\u1ED5i t\xEAn ch\u1EE7 \u0111\u1EC1 th\xE0nh "${I}".`,"success")},yr=document.getElementById("btn-cadmin-rename-topic-save");yr&&(yr.onclick=vr);const xr=document.getElementById("btn-cadmin-rename-topic-cancel");xr&&(xr.onclick=()=>{e.courseStudioRenamingTopic=!1,T()});const kr=document.getElementById("cadmin-rename-topic-input");kr&&(kr.onkeydown=c=>{c.key==="Enter"?(c.preventDefault(),vr()):c.key==="Escape"&&(c.preventDefault(),e.courseStudioRenamingTopic=!1,T())}),document.querySelectorAll("[data-cadmin-item-filter]").forEach(c=>{c.onclick=()=>{e.courseStudioItemTypeFilter=c.getAttribute("data-cadmin-item-filter")||"all",T()}});const wr=()=>{const c=e.courseStudioDraft,p=e.courseStudioTopicIdx,y=c?.units?.[p];if(!y)return;const I=e.courseStudioItemTypeFilter,_=["lecture","document","exam","link"].includes(I)?I:"lecture",O=c.gradingPolicy?.defaultMaxAttempts??2,K={lecture:`B\xE0i gi\u1EA3ng ${y.items.length+1}`,document:`T\xE0i li\u1EC7u ${y.items.length+1}`,exam:`\u0110\u1EC1 thi ${y.items.length+1}`,link:`Li\xEAn k\u1EBFt ${y.items.length+1}`},Q=Rt({id:Wa("item"),type:_,title:K[_]||`M\u1EE5c ${y.items.length+1}`,duration:_==="exam"?"40 ph\xFAt":"15 ph\xFAt",questionCount:_==="exam"?40:0,maxAttempts:_==="exam"?O:0,required:!0,visible:!0},y.items.length);y.items.push(Q),ds(p,y.items.length-1,{isNew:!0});const ee=document.getElementById("cadmin-item-title");ee&&(ee.focus(),ee.select())},Sr=document.getElementById("btn-cadmin-add-item");Sr&&(Sr.onclick=wr);const $r=document.getElementById("btn-cadmin-empty-add-item");$r&&($r.onclick=wr),document.querySelectorAll("[data-edit-topic-item]").forEach(c=>{c.onclick=p=>{p&&p.stopPropagation&&p.stopPropagation();const y=parseInt(c.getAttribute("data-edit-topic-item"),10);Number.isNaN(y)||ds(e.courseStudioTopicIdx,y,{isNew:!1})}}),document.querySelectorAll("[data-delete-topic-item]").forEach(c=>{c.onclick=p=>{p&&p.stopPropagation&&p.stopPropagation();const y=e.courseStudioTopicIdx,I=parseInt(c.getAttribute("data-delete-topic-item"),10),_=e.courseStudioDraft?.units?.[y],O=_?.items?.[I];!_||!O||Ae({title:"X\xF3a m\u1EE5c h\u1ECDc",message:`B\u1EA1n c\xF3 ch\u1EAFc mu\u1ED1n x\xF3a "${O.title}" kh\u1ECFi ${_.title}?`,confirmLabel:"X\xF3a m\u1EE5c",cancelLabel:"H\u1EE7y",danger:!0,onConfirm:async()=>{_.items.splice(I,1),T(),await xe({publish:!1,silent:!0}),U(`\u0110\xE3 x\xF3a "${O.title}".`,"success")}})}}),document.querySelectorAll('.cadmin-item-card[draggable="true"]').forEach(c=>{c.ondragstart=p=>{const y=parseInt(c.getAttribute("data-item-orig-idx"),10);Number.isNaN(y)||(Re={uIdx:e.courseStudioTopicIdx,iIdx:y},Ve=null,c.classList.add("is-dragging"),p.dataTransfer&&(p.dataTransfer.effectAllowed="move",p.dataTransfer.setData("text/plain",`item:${y}`)))},c.ondragover=p=>{Re&&(p.preventDefault(),c.classList.add("is-drag-over"))},c.ondragleave=()=>{c.classList.remove("is-drag-over")},c.ondrop=p=>{if(!Re)return;p.preventDefault(),c.classList.remove("is-drag-over");const y=parseInt(c.getAttribute("data-item-orig-idx"),10),I=Re;Re=null,I&&!Number.isNaN(y)&&I.iIdx!==y&&fn(I.uIdx,I.iIdx,e.courseStudioTopicIdx,y)},c.ondragend=()=>{Re=null,document.querySelectorAll(".cadmin-item-card").forEach(p=>{p.classList.remove("is-dragging","is-drag-over")})}});const Cr=c=>{const p=String(c||"").split(":");return{uIdx:parseInt(p[0],10),fromI:parseInt(p[1],10),toI:parseInt(p[2],10)}};document.querySelectorAll("[data-move-item-up]").forEach(c=>{c.onclick=p=>{p&&p.stopPropagation&&p.stopPropagation();const{uIdx:y,fromI:I,toI:_}=Cr(c.getAttribute("data-move-item-up"));Number.isNaN(y)||Number.isNaN(I)||Number.isNaN(_)||_<0||fn(y,I,y,_)}}),document.querySelectorAll("[data-move-item-down]").forEach(c=>{c.onclick=p=>{p&&p.stopPropagation&&p.stopPropagation();const{uIdx:y,fromI:I,toI:_}=Cr(c.getAttribute("data-move-item-down"));Number.isNaN(y)||Number.isNaN(I)||Number.isNaN(_)||_<0||fn(y,I,y,_)}}),document.querySelectorAll("[data-item-drag-handle]").forEach(c=>{c.onclick=p=>{p&&p.stopPropagation&&p.stopPropagation()},c.onkeydown=p=>{const y=String(c.getAttribute("data-item-drag-handle")||"").split(":"),I=parseInt(y[0],10),_=parseInt(y[1],10),O=e.courseStudioDraft?.units?.[I]?.items||[];if(Number.isNaN(I)||Number.isNaN(_)||!O.length)return;const K=["all","lecture","document","exam","link"].includes(e.courseStudioItemTypeFilter)?e.courseStudioItemTypeFilter:"all",Q=O.map((X,se)=>({it:X,idx:se})).filter(({it:X})=>K==="all"||X.type===K).map(({idx:X})=>X),ee=Q.indexOf(_);if(!(ee<0)){if(p.key==="ArrowUp"&&ee>0){p.preventDefault();const X=Q[ee-1];fn(I,_,I,X),document.querySelector(`[data-item-drag-handle="${I}:${X}"]`)?.focus()}else if(p.key==="ArrowDown"&&ee<Q.length-1){p.preventDefault();const X=Q[ee+1];fn(I,_,I,X),document.querySelector(`[data-item-drag-handle="${I}:${X}"]`)?.focus()}}}}),document.querySelectorAll("[data-cadmin-step]").forEach(c=>{c.onclick=()=>{de();const p=parseInt(c.getAttribute("data-cadmin-step"),10);Number.isNaN(p)||(e.courseStudioEditorStep=e.courseStudioEditorStep===p?0:p,T())}}),document.querySelectorAll("[data-cadmin-item-type]").forEach(c=>{c.onclick=()=>{if(!e.courseStudioItemDraft)return;de();const p=c.getAttribute("data-cadmin-item-type")||"lecture",y=e.courseStudioItemDraft.type;e.courseStudioItemDraft.type=p,p==="exam"?(e.courseStudioItemDraft.maxAttempts||(e.courseStudioItemDraft.maxAttempts=e.courseStudioDraft?.gradingPolicy?.defaultMaxAttempts??2),y!=="exam"&&e.courseStudioItemDraft.duration==="15 ph\xFAt"&&(e.courseStudioItemDraft.duration="40 ph\xFAt")):y==="exam"&&e.courseStudioItemDraft.duration==="40 ph\xFAt"&&(e.courseStudioItemDraft.duration="15 ph\xFAt"),T()}});const Mt=(c,p,y=!1)=>{const I=document.getElementById(c);I&&(I.oninput=()=>{if(e.courseStudioItemDraft){if(y){const _=parseInt(I.value,10);e.courseStudioItemDraft[p]=Number.isFinite(_)&&_>=0?_:0}else e.courseStudioItemDraft[p]=I.value,p==="rawContent"&&(e.courseStudioItemDraft.content=un(I.value));Za()}})};Mt("cadmin-item-title","title"),Mt("cadmin-item-questions","questionCount",!0),Mt("cadmin-item-duration","duration"),Mt("cadmin-item-due","dueDate"),Mt("cadmin-item-attempts","maxAttempts",!0),Mt("cadmin-item-url","url"),Mt("cadmin-item-content","rawContent");const pi=document.getElementById("cadmin-item-exam-select");pi&&(pi.onchange=()=>{if(!e.courseStudioItemDraft)return;de();const c=pi.value;e.courseStudioItemDraft.examId=c;const p=(e.data?.exams||[]).find(y=>y.id===c);p&&(e.courseStudioItemDraft.questionCount=(p.questions||[]).length,e.courseStudioItemDraft.duration=`${p.durationMinutes||40} ph\xFAt`,(!e.courseStudioItemDraft.title.trim()||/^(Đề thi|Bài giảng|Tài liệu|Liên kết) \d+$/i.test(e.courseStudioItemDraft.title.trim()))&&(e.courseStudioItemDraft.title=p.title)),T()});const Er=document.getElementById("btn-cadmin-item-upload"),Mn=document.getElementById("cadmin-item-file-input");Er&&Mn&&(Er.onclick=()=>Mn.click(),Mn.onchange=async()=>{const c=Mn.files?.[0];if(!c||!e.courseStudioItemDraft)return;const p=ve(c.name),y=p===".html"||p===".htm"||p===".zip",I=15*1024*1024;if(!y&&c.size>I){U(`File "${c.name}" v\u01B0\u1EE3t qu\xE1 gi\u1EDBi h\u1EA1n 15 MB.`,"warning"),Mn.value="";return}de(),Pt=!0,T();try{if(y){const _=await nc(c);e.courseStudioItemDraft.attachment={type:"html-app",name:c.name,url:_.url,appKey:_.appKey,entryFile:_.entryFile,bundleFileCount:_.bundleFileCount,isHtmlApp:!0,fileType:p===".zip"?"HTML_ZIP":"HTML",fileSize:Pe(_.totalBytes||c.size)},e.courseStudioItemDraft.url=_.url,U(`\u0110\xE3 t\u1EA3i l\xEAn \u1EE9ng d\u1EE5ng HTML "${c.name}".`,"success")}else{const _=await Kn(c);e.courseStudioItemDraft.attachment={type:"file",name:_.filename||c.name,url:_.url,fileType:p.replace(".","").toUpperCase()||"FILE",fileSize:Pe(c.size)},e.courseStudioItemDraft.url=_.url,U(`\u0110\xE3 t\u1EA3i l\xEAn t\u1EC7p "${c.name}".`,"success")}}catch(_){U(_?.message||"Kh\xF4ng th\u1EC3 t\u1EA3i t\u1EC7p l\xEAn.","error")}finally{Pt=!1,T()}});const Ir=document.getElementById("btn-cadmin-item-remove-att");Ir&&(Ir.onclick=()=>{if(!e.courseStudioItemDraft)return;de();const c=e.courseStudioItemDraft.attachment?.url||"";e.courseStudioItemDraft.attachment=null,e.courseStudioItemDraft.url===c&&(e.courseStudioItemDraft.url=""),T()});const ba=document.getElementById("cadmin-item-visible");ba&&(ba.onclick=()=>{if(!e.courseStudioItemDraft)return;const c=e.courseStudioItemDraft.visible===!1;e.courseStudioItemDraft.visible=c,ba.setAttribute("aria-checked",String(c)),ba.classList.toggle("is-on",c),Za()});const va=document.getElementById("cadmin-item-required");va&&(va.onclick=()=>{if(!e.courseStudioItemDraft)return;const c=e.courseStudioItemDraft.required===!1;e.courseStudioItemDraft.required=c,va.setAttribute("aria-checked",String(c)),va.classList.toggle("is-on",c),Za()});const Tr=()=>{mr(),e.courseStudioView="topic_detail",Z(),T()},Ar=document.getElementById("btn-cadmin-item-cancel");Ar&&(Ar.onclick=Tr);const Mr=document.getElementById("btn-cadmin-editor-back");Mr&&(Mr.onclick=Tr);const Lr=document.getElementById("btn-cadmin-item-save");Lr&&(Lr.onclick=async()=>{if(de(),e.courseStudioItemDraft&&!String(e.courseStudioItemDraft.title||"").trim()){U("Vui l\xF2ng nh\u1EADp T\xEAn m\u1EE5c tr\u01B0\u1EDBc khi l\u01B0u.","warning"),e.courseStudioEditorStep=1,T(),document.getElementById("cadmin-item-title")?.focus();return}e.courseStudioIsNewItem=!1,rs(),await xe({publish:!1,nextView:"topic_detail"})});const hi=document.getElementById("cadmin-progress-class-select");hi&&(hi.onchange=()=>{e.courseStudioProgressClassFilter=hi.value||"ALL",T()});const Br=document.getElementById("btn-cadmin-filter-remind");Br&&(Br.onclick=()=>{e.courseStudioProgressNeedsRemindOnly=!e.courseStudioProgressNeedsRemindOnly,T()});const Nr=document.getElementById("btn-cadmin-export-progress");Nr&&(Nr.onclick=()=>{if(!e.courseStudioDraft)return;const c=na(e.courseStudioDraft);Ro(e.courseStudioDraft,c.visibleRows)});const _r=document.getElementById("btn-cadmin-bulk-remind");_r&&(_r.onclick=()=>{if(!e.courseStudioDraft)return;const c=na(e.courseStudioDraft);ls(e.courseStudioDraft,c.needsRemindRows)}),document.querySelectorAll("[data-remind-student]").forEach(c=>{c.onclick=()=>{if(!e.courseStudioDraft)return;const p=String(c.getAttribute("data-remind-student")||"").trim().toUpperCase(),I=na(e.courseStudioDraft).allRows.find(_=>_.codeUpper===p);I&&ls(e.courseStudioDraft,[I])}});const Qt=(c,p)=>{const y=document.getElementById(c);y&&(y.oninput=()=>{e.courseStudioDraft&&(e.courseStudioDraft[p]=y.value)})};Qt("cadmin-info-title","title"),Qt("cadmin-info-desc","subtitle"),Qt("cadmin-info-instructor","instructorName"),Qt("cadmin-week-label","weekLabel"),Qt("cadmin-weekly-schedule","weeklySchedule"),Qt("cadmin-meet-url","meetUrl"),document.querySelectorAll("[data-cadmin-class-chip]").forEach(c=>{c.onclick=()=>{if(!e.courseStudioDraft)return;de();const p=c.getAttribute("data-cadmin-class-chip");if(p==="ALL")e.courseStudioDraft.targetClass="T\u1EA5t c\u1EA3 l\u1EDBp";else{const y=ot(e.courseStudioDraft.targetClass),I=y.findIndex(_=>_.toUpperCase()===p.toUpperCase());I>=0?y.splice(I,1):y.push(p),e.courseStudioDraft.targetClass=y.length>0?y.join(", "):"T\u1EA5t c\u1EA3 l\u1EDBp"}T()}});const Dr=document.getElementById("btn-cadmin-add-custom-class"),ya=document.getElementById("cadmin-custom-class-input"),Ur=()=>{if(!e.courseStudioDraft||!ya)return;const c=ya.value.trim().toUpperCase().replace(/^LỚP\s+/i,"");if(!c)return;de();const p=ot(e.courseStudioDraft.targetClass);p.some(y=>y.toUpperCase()===c)||p.push(c),e.courseStudioDraft.targetClass=p.join(", "),T()};Dr&&(Dr.onclick=Ur),ya&&(ya.onkeydown=c=>{c.key==="Enter"&&(c.preventDefault(),Ur())});const jr=document.getElementById("btn-cadmin-upload-cover"),Ln=document.getElementById("cadmin-cover-file-input");jr&&Ln&&(jr.onclick=()=>Ln.click(),Ln.onchange=async()=>{const c=Ln.files?.[0];if(!(!c||!e.courseStudioDraft)){if(c.size>10*1024*1024){U("\u1EA2nh b\xECa v\u01B0\u1EE3t qu\xE1 gi\u1EDBi h\u1EA1n 10 MB.","warning"),Ln.value="";return}de(),tn=!0,T();try{const p=await Kn(c);e.courseStudioDraft.coverImage=p.url,U("\u0110\xE3 t\u1EA3i \u1EA3nh b\xECa kh\xF3a h\u1ECDc!","success")}catch(p){U(p?.message||"Kh\xF4ng th\u1EC3 t\u1EA3i \u1EA3nh b\xECa l\xEAn.","error")}finally{tn=!1,T()}}});const Pr=document.getElementById("btn-cadmin-remove-cover");Pr&&(Pr.onclick=()=>{e.courseStudioDraft&&(de(),e.courseStudioDraft.coverImage="",T())}),document.querySelectorAll("[data-cadmin-gradient]").forEach(c=>{c.onclick=()=>{e.courseStudioDraft&&(de(),e.courseStudioDraft.gradient=c.getAttribute("data-cadmin-gradient")||"from-rose-600 to-red-700",T())}});const Hr=document.getElementById("btn-cadmin-save-info");Hr&&(Hr.onclick=async()=>{await xe({publish:!1,nextView:"hub"})}),document.querySelectorAll("[data-sch-field]").forEach(c=>{const p=()=>{if(!e.courseStudioDraft)return;const y=String(c.getAttribute("data-sch-field")||"").split(":"),I=parseInt(y[0],10),_=y[1],O=e.courseStudioDraft.schedule?.[I];O&&_&&(O[_]=c.value)};c.oninput=p,c.onchange=p}),document.querySelectorAll("[data-remove-schedule]").forEach(c=>{c.onclick=()=>{if(!e.courseStudioDraft)return;const p=parseInt(c.getAttribute("data-remove-schedule"),10);Number.isNaN(p)||(de(),e.courseStudioDraft.schedule.splice(p,1),T())}});const Fr=document.getElementById("btn-cadmin-add-schedule");Fr&&(Fr.onclick=()=>{e.courseStudioDraft&&(de(),e.courseStudioDraft.schedule=Array.isArray(e.courseStudioDraft.schedule)?e.courseStudioDraft.schedule:[],e.courseStudioDraft.schedule.push({id:Wa("sch"),time:"19:00",dayLabel:"H\xD4M NAY",dayNumber:"21",title:"Bu\u1ED5i h\u1ECDc m\u1EDBi",subtitle:"Google Meet \xB7 90 ph\xFAt",status:"soon"}),T())});const Or=document.getElementById("btn-cadmin-save-schedule");Or&&(Or.onclick=async()=>{await xe({publish:!1,nextView:"hub"})});const qr=document.getElementById("btn-cadmin-save-grading");qr&&(qr.onclick=async()=>{e.courseStudioDraft&&(de(),e.courseStudioDraft.gradingPolicy=e.courseStudioDraft.gradingPolicy||{},e.courseStudioDraft.gradingPolicy.configured=!0,await xe({publish:!1,nextView:"hub"}))}),document.querySelectorAll("[data-cadmin-pub-status]").forEach(c=>{c.onclick=()=>{e.courseStudioDraft&&(de(),e.courseStudioDraft.status=c.getAttribute("data-cadmin-pub-status")==="published"?"published":"draft",T())}}),document.querySelectorAll("[data-cadmin-pub-mode]").forEach(c=>{c.onclick=()=>{e.courseStudioDraft&&(de(),e.courseStudioDraft.publishSettings=e.courseStudioDraft.publishSettings||{},e.courseStudioDraft.publishSettings.mode=c.getAttribute("data-cadmin-pub-mode")==="scheduled"?"scheduled":"immediate",T())}});const xa=document.getElementById("cadmin-publish-allow-preview");xa&&(xa.onclick=()=>{if(!e.courseStudioDraft)return;de(),e.courseStudioDraft.publishSettings=e.courseStudioDraft.publishSettings||{};const c=!e.courseStudioDraft.publishSettings.allowPreviewBeforeOpen;e.courseStudioDraft.publishSettings.allowPreviewBeforeOpen=c,xa.setAttribute("aria-checked",String(c)),xa.classList.toggle("is-on",c)});const ka=document.getElementById("cadmin-publish-show-catalog");ka&&(ka.onclick=()=>{if(!e.courseStudioDraft)return;de(),e.courseStudioDraft.publishSettings=e.courseStudioDraft.publishSettings||{};const c=e.courseStudioDraft.publishSettings.showInCatalog===!1;e.courseStudioDraft.publishSettings.showInCatalog=c,ka.setAttribute("aria-checked",String(c)),ka.classList.toggle("is-on",c)});const Rr=document.getElementById("btn-cadmin-save-publish");Rr&&(Rr.onclick=async()=>{await xe({publish:!1,nextView:"hub"})});const Bn=()=>{if(ia()&&e.courseStudioDraft)return ge(e.courseStudioDraft);const c=(e.data?.courses||[]).find(p=>p.id===e.courseJourneyCourseId);return c?ge(c):null},Vr=document.getElementById("btn-journey-back");Vr&&(Vr.onclick=()=>{if(ia()){e.courseStudioView=e.courseStudioReturnView||"hub",Z(),T();return}e.courseJourneyCourseId=null,Z(),T()});const Gr=document.getElementById("btn-journey-bookmark");Gr&&(Gr.onclick=async()=>{if(ia()){U("\u0110ang \u1EDF ch\u1EBF \u0111\u1ED9 xem tr\u01B0\u1EDBc \u2014 kh\xF4ng thay \u0111\u1ED5i m\u1EE5c y\xEAu th\xEDch.","info");return}const c=Bn();if(!c)return;const p=Yn(c.id);await ea(c.id,{bookmarked:!p.bookmarked}),U(p.bookmarked?"\u0110\xE3 b\u1ECF l\u01B0u kh\xF3a h\u1ECDc.":"\u0110\xE3 l\u01B0u kh\xF3a h\u1ECDc v\xE0o m\u1EE5c y\xEAu th\xEDch!","info")}),document.querySelectorAll("[data-journey-tab]").forEach(c=>{c.onclick=()=>{e.courseJourneyTab=c.getAttribute("data-journey-tab")||"journey",Z(),T()}});const fi=document.getElementById("btn-journey-resume");fi&&(fi.onclick=()=>{const c=Bn();if(!c)return;const p=String(fi.getAttribute("data-resume-item")||"").split(":"),y=parseInt(p[0],10),I=parseInt(p[1],10);!Number.isNaN(y)&&!Number.isNaN(I)&&hs(c,y,I)}),document.querySelectorAll("[data-toggle-journey-station]").forEach(c=>{c.onclick=()=>{const p=Bn();if(!p)return;const y=parseInt(c.getAttribute("data-toggle-journey-station"),10),I=p.units[y];if(!I)return;const _=e.courseJourneyExpandedUnits[p.id]||{},O=p.units.map((X,se)=>({u:X,idx:se})).filter(({u:X})=>X&&X.visible!==!1),K=O.find(({u:X})=>(X.items||[]).some(se=>se.visible!==!1)),Q=K?K.idx:O[0]?.idx??-1,ee=Object.prototype.hasOwnProperty.call(_,I.id)?!!_[I.id]:y===Q;e.courseJourneyExpandedUnits[p.id]={..._,[I.id]:!ee},T()}}),document.querySelectorAll("[data-open-journey-item]").forEach(c=>{c.onclick=()=>{const p=Bn();if(!p)return;const y=String(c.getAttribute("data-open-journey-item")||"").split(":"),I=parseInt(y[0],10),_=parseInt(y[1],10);!Number.isNaN(I)&&!Number.isNaN(_)&&hs(p,I,_)}}),document.querySelectorAll("[data-journey-day]").forEach(c=>{c.onclick=()=>{const p=c.getAttribute("data-journey-day");e.courseJourneySelectedDay=e.courseJourneySelectedDay===p?null:p,T()}});const Wr=document.getElementById("btn-journey-join-meet");Wr&&(Wr.onclick=()=>{const c=Bn(),p=String(c?.meetUrl||"").trim();p&&/^https?:\/\//i.test(p)?C.open(p,"_blank","noopener,noreferrer"):U("C\xF4 Mai ch\u01B0a g\u1EAFn link ph\xF2ng h\u1ECDc tr\u1EF1c tuy\u1EBFn cho kh\xF3a n\xE0y.","info")});const gi=()=>{const c=document.getElementById("gradebook-results");c&&(c.innerHTML=oi(ra()),ci())},zr=document.getElementById("grade-exam-select");zr&&(zr.onchange=c=>{e.teacherGradeExamFilter=c.target.value||"all",e.teacherGradeLimit=je,gi()});const Kr=document.getElementById("grade-class-select");Kr&&(Kr.onchange=c=>{e.teacherGradeClassFilter=c.target.value||"all",e.teacherGradeLimit=je,gi()});const Xr=document.getElementById("grade-search-input");Xr&&(Xr.oninput=c=>{e.teacherGradeSearch=c.target.value,e.teacherGradeLimit=je,gi()}),ci()}let cr=!1,$n=!1;function Xc(){if(cr)return;cr=!0;const t=["_msttexthash","_msthash","_istranslated","data-immersive-translate-walked","data-immersive-translate-translation-element-mark","contenteditable"],n=["#goog-gt-tt",".goog-te-banner-frame",".goog-te-balloon-frame",".goog-te-menu-frame",".goog-te-spinner-pos",".VIpgJd-ZVi9od-ORHb-OEVmcd",".VIpgJd-ZVi9od-aZ2wEe-wOHMyf","immersive-translate-shadow","immersive-translate-toast",'[class*="immersive-translate-"]'].join(", "),a=u=>!u||u.nodeType!==1?!1:String(u.id||"").startsWith("credential_picker")||u.hasAttribute("data-gsi")||u.tagName==="IFRAME"&&String(u.getAttribute("src")||"").includes("accounts.google.com")?!0:!!(u.closest&&u.closest("#credential_picker_container, .g_id_signin, [data-gsi]")),i=()=>{$n=!0;try{const u=document.documentElement,m=document.body,h=document.getElementById("app");[u,m,h].forEach(f=>{f&&(f.getAttribute("translate")!=="no"&&f.setAttribute("translate","no"),f.classList.contains("notranslate")||f.classList.add("notranslate"),f.classList.remove("translated-ltr","translated-rtl"))}),document.designMode&&document.designMode.toLowerCase()!=="off"&&(document.designMode="off")}finally{$n=!1}};i();let s=null,r=0;const o=u=>{i(),!(!u||s)&&(s=setTimeout(()=>{s=null,$n=!0;try{document.querySelectorAll(n).forEach(m=>{a(m)||m.remove()}),document.querySelectorAll("["+t.join("], [")+"]").forEach(m=>{a(m)||t.forEach(h=>m.removeAttribute(h))}),T(),i()}finally{$n=!1}},60))};typeof MutationObserver<"u"&&new MutationObserver(m=>{if($n)return;let h=!1,f=!1;for(let x=0;x<m.length;x+=1){const b=m[x],k=b.target;if(!(k&&k.nodeType===1&&a(k))){if(b.type==="attributes"){const S=b.attributeName||"";if((k===document.documentElement||k===document.body||k?.id==="app")&&(k.getAttribute("translate")!=="no"||!k.classList.contains("notranslate")||k.classList.contains("translated-ltr")||k.classList.contains("translated-rtl"))){f=!0,h=!0;break}if(t.includes(S)&&k?.hasAttribute?.(S)){h=!0;break}}else if(b.type==="childList"){for(let S=0;S<b.addedNodes.length;S+=1){const g=b.addedNodes[S];if(!g||g.nodeType!==1||a(g))continue;const A=g.tagName||"";if(A==="FONT"||A.startsWith("IMMERSIVE-TRANSLATE")||g.matches&&g.matches(n)||g.querySelector&&g.querySelector("font, ["+t.join("], [")+"]")){h=!0;break}}if(h)break}}}(h||f)&&o(h)}).observe(document.documentElement,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["class","translate","lang",...t]});const d=u=>{if(!u||u.nodeType!==1)return!1;const m=u.tagName;return m==="INPUT"||m==="TEXTAREA"||m==="SELECT"};document.addEventListener("contextmenu",u=>{d(u.target)||u.preventDefault()},!0),["copy","cut","dragstart"].forEach(u=>{document.addEventListener(u,m=>{u==="dragstart"&&m.target&&m.target.closest&&m.target.closest('.cstudio-item-row[draggable="true"], .cstudio-unit-card[draggable="true"], .cadmin-topic-card[draggable="true"], .cadmin-item-card[draggable="true"]')||d(m.target)||m.preventDefault()},!0)}),document.addEventListener("keydown",u=>{const m=String(u.key||"").toUpperCase(),h=u.ctrlKey||u.metaKey;(u.key==="F12"||h&&u.shiftKey&&["I","J","C","K"].includes(m)||h&&u.altKey&&["I","J","C","U"].includes(m)||h&&["U","S"].includes(m))&&(u.preventDefault(),u.stopPropagation())},!0)}async function Jc(){if(Xc(),Te()){Fn=!0,Nt={...Oe},Ue={activeFallback:"cobalt",byUser:{},userChosen:!1};try{sessionStorage.setItem("ms_mai_cookie_consent","declined")}catch{}Si()}Ta(),xt(sn());const t=String(C.location.hash||""),n=String(C.location.search||""),a=String(new URLSearchParams(n).get("exam")||"").trim();if(a&&(e.pendingExamDeepLink=a),t.includes("access_token=")){const r=new URLSearchParams(t.replace(/^#/,"")).get("access_token");if(r){try{C.history.replaceState(null,"",C.location.pathname||"/lop-hoc/")}catch{}e.screen="login",T(),await Ri({provider:"google",accessToken:r});return}}if(n.includes("error=")||t.includes("error=")){try{C.history.replaceState(null,"",C.location.pathname||"/lop-hoc/")}catch{}e.screen="login",e.loginError="\u0110\u0103ng nh\u1EADp Google \u0111\xE3 b\u1ECB h\u1EE7y ho\u1EB7c ch\u01B0a \u0111\u01B0\u1EE3c c\u1EA5p quy\u1EC1n.",T();return}let i=null;try{const s=sessionStorage.getItem(Nn);s&&(i=JSON.parse(s))}catch{i=null}if(i&&i.sessionToken&&i.currentUser&&(e.sessionToken=i.sessionToken,e.currentUser=i.currentUser,e.studentTab=i.studentTab||"home",e.teacherTab=i.teacherTab||"students",e.previewingAsStudent=!1,e.previewStudentCode="",e.courseJourneyPreviewMode=!1,await cn())){if(rn(),e.pendingExamDeepLink&&Vi())return;if(i.screen==="exam"&&i.activeExam&&i.activeExam.examId&&(e.data?.exams||[]).some(r=>r.id===i.activeExam.examId)){const r=(e.data?.exams||[]).find(d=>d.id===i.activeExam.examId),o=!!i.activeExam.unlimitedTime;e.activeExam={examId:i.activeExam.examId,answers:i.activeExam.answers||{},flagged:i.activeExam.flagged||{},currentQ:i.activeExam.currentQ||0,remainingSec:o?null:Number.isFinite(i.activeExam.remainingSec)?i.activeExam.remainingSec:900,unlimitedTime:o,questionOrder:Array.isArray(i.activeExam.questionOrder)?i.activeExam.questionOrder:null,optionOrders:i.activeExam.optionOrders&&typeof i.activeExam.optionOrders=="object"?i.activeExam.optionOrders:null,examPassword:i.activeExam.examPassword||"",proctorWarnings:Number(i.activeExam.proctorWarnings||0),startedAtMs:Number(i.activeExam.startedAtMs||0)||Date.now(),labAutoLogoutRemaining:5,labAutoLogoutCancelled:!1,timerId:null,result:i.activeExam.result||null,submitting:!1},e.screen="exam",e.examShowQMap=ct(),T(),e.activeExam.result||(!e.activeExam.unlimitedTime&&e.activeExam.remainingSec<=0?xn(!0):(e.activeExam.unlimitedTime||yn(),r&&Rs(r)));return}if(e.currentUser.role==="teacher"){try{await $a()}catch(r){U(r?.message||"Kh\xF4ng th\u1EC3 t\u1EA3i c\xF4ng c\u1EE5 qu\u1EA3n tr\u1ECB gi\xE1o vi\xEAn.","error")}if(e.screen="teacher",e.courseJourneyCourseId=null,i.teacherTab==="courses"&&i.courseSubTab==="editor"&&i.courseEditingId&&(e.data?.courses||[]).some(r=>r.id===i.courseEditingId)){hn(i.courseEditingId,{silent:!0}),e.courseStudioTab=i.courseStudioTab||"content";const o=["hub","topics","topic_detail","item_editor","students","schedule","info","grading","publish","preview"].includes(i.courseStudioView)?i.courseStudioView:"hub";e.courseStudioView=o==="item_editor"?"topic_detail":o,e.courseStudioReturnView=i.courseStudioReturnView==="students"?"students":"hub";const d=Number.isInteger(i.courseStudioTopicIdx)?i.courseStudioTopicIdx:0,u=Math.max(0,(e.courseStudioDraft?.units?.length||1)-1);e.courseStudioTopicIdx=Math.max(0,Math.min(d,u))}}else e.screen="student",i.courseJourneyCourseId&&(e.data?.courses||[]).some(r=>r.id===i.courseJourneyCourseId)&&(e.courseJourneyCourseId=i.courseJourneyCourseId,e.courseJourneyTab=i.courseJourneyTab||"journey");Z(),Sn(e.screen,{push:!1}),T();return}on(),a&&(e.pendingExamDeepLink=a,e.screen="login"),Sn(e.screen,{push:!1}),T()}function Zc(){try{if(document.cookie.includes("ms_mai_cookie_consent=")||localStorage.getItem("ms_mai_cookie_consent")||sessionStorage.getItem("ms_mai_cookie_consent")||document.getElementById("cookie-consent-banner"))return;const t=document.createElement("div");t.id="cookie-consent-banner",t.className="cookie-consent-banner",t.setAttribute("role","region"),t.setAttribute("aria-label","Th\xF4ng b\xE1o Cookie"),t.innerHTML=`
        <p class="cookie-consent-text">
          Trang web ghi nh\u1EDB giao di\u1EC7n em ch\u1ECDn v\xE0 phi\xEAn h\u1ECDc tr\xEAn m\xE1y n\xE0y. Ch\u1ECDn T\u1EEB ch\u1ED1i th\xEC ch\u1EC9 gi\u1EEF \u0111\u1EBFn khi \u0111\xF3ng trang.
          <button type="button" data-legal-doc="privacy" class="legal-footer-link">Ch\xEDnh s\xE1ch b\u1EA3o m\u1EADt</button>
          \xB7
          <button type="button" data-legal-doc="terms" class="legal-footer-link">\u0110i\u1EC1u kho\u1EA3n s\u1EED d\u1EE5ng</button>
        </p>
        <div class="cookie-consent-actions">
          <button type="button" id="btn-cookie-decline" class="cookie-consent-btn-decline">T\u1EEB ch\u1ED1i</button>
          <button type="button" id="btn-cookie-accept" class="cookie-consent-btn-accept">Ch\u1EA5p nh\u1EADn</button>
        </div>
      `,document.body.appendChild(t);const n=a=>{if(a==="declined"){Nt={...le()},Ue={...an()},Fn=!0;try{document.cookie="ms_mai_cookie_consent=declined; path=/; SameSite=Lax",sessionStorage.setItem("ms_mai_cookie_consent","declined")}catch{}Si()}else{Fn=!1;try{document.cookie="ms_mai_cookie_consent=accepted; path=/; max-age=15552000; SameSite=Lax",sessionStorage.removeItem("ms_mai_cookie_consent"),localStorage.setItem("ms_mai_cookie_consent","accepted"),Nt&&localStorage.setItem(Dn,JSON.stringify(Nt)),Ue&&localStorage.setItem(_n,JSON.stringify(Ue))}catch{}}t.remove()};document.getElementById("btn-cookie-decline")?.addEventListener("click",()=>n("declined")),document.getElementById("btn-cookie-accept")?.addEventListener("click",()=>n("accepted"))}catch{}}function lr(){Ee("H\u01B0\u1EDBng d\u1EABn \u0111\u0103ng nh\u1EADp l\u1EDBp h\u1ECDc",`<div class="space-y-3 text-sm leading-relaxed text-ink-navy">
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
      </div>`,"max-w-md");const t=document.getElementById("btn-close-login-help");t&&(t.onclick=()=>ie())}function ml(t){const n=t!=="terms";Ee(n?"Ch\xEDnh s\xE1ch b\u1EA3o m\u1EADt & B\u1EA3o v\u1EC7 th\xF4ng tin":"\u0110i\u1EC1u kho\u1EA3n s\u1EED d\u1EE5ng",n?`<div class="space-y-3 text-sm leading-relaxed text-ink-navy settings-legal-content">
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
        </div>`,"max-w-2xl")}C.addEventListener("popstate",t=>{const n=t?.state?.portalView;e.currentUser||(e.screen==="login"&&n!=="login"?(ca=!1,mi({fromPopstate:!0})):e.screen==="welcome"&&n==="login"&&(e.screen="login",e.loginError="",e.socialFlow=null,T()))}),document.addEventListener("click",t=>{if(t.target?.closest?.("[data-open-login-help], #btn-register-help")){t.preventDefault(),lr();return}t.target?.closest?.("[data-legal-doc]")&&(t.preventDefault(),it("legal",{mobileView:"detail"}))}),document.addEventListener("play",t=>{const n=t?.target;if(n&&n.tagName==="AUDIO"){const a=Dt(le().ttsRate);try{n.defaultPlaybackRate=a,n.playbackRate=a}catch{}}},!0);function dr(){if(!C.__MS_MAI_APP_BOOTED__){C.__MS_MAI_APP_BOOTED__=!0;try{C.speechSynthesis?.getVoices?.()}catch{}Jc(),Zc();try{const n=new URLSearchParams(C.location.search).get("legal"),a=String(C.location.hash||"").toLowerCase();(n==="privacy"||a==="#privacy"||n==="terms"||a==="#terms")&&it("legal",{mobileView:"detail"})}catch{}}}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",dr):dr()})(window);
