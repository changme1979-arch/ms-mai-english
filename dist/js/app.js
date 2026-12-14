(function(k){const $n="ms_mai_session_v2",Cn="ms_mai_theme_prefs_v1",In="ms_mai_user_settings_v1",En="ms_mai_course_progress_v1",ai="1077738374736-g5n01kbo8b7jdkgfbu1mp4fjv41sks9f.apps.googleusercontent.com",jr=String(k.__MS_MAI_ASSET_V||"20261214c"),$t=`?v=${encodeURIComponent(jr)}`;typeof k.addEventListener=="function"&&k.addEventListener("pageshow",t=>{if(t&&t.persisted)try{k.location.reload()}catch{}});const Pr=[`/js/parser.js${$t}`,`/js/exam-studio.js${$t}`,`/js/accounts-studio.js${$t}`,`/js/public-html-studio.js${$t}`,`/js/analytics-studio.js${$t}`,`/js/collections-studio.js${$t}`],Hr=["https://unpkg.com/jszip@3.10.1/dist/jszip.min.js","https://unpkg.com/docx-preview@0.3.3/dist/docx-preview.min.js","https://unpkg.com/mammoth@1.8.0/mammoth.browser.min.js"],Tn=new Map;let An=null,Mn=null;function ii(t){if(Tn.has(t))return Tn.get(t);const n=new Promise((a,i)=>{const s=Array.from(document.scripts||[]).find(l=>l.getAttribute("src")===t||l.src===t);if(s&&s.dataset.loaded==="1"){a();return}const r=document.createElement("script");r.src=t,r.async=!1,r.onload=()=>{r.dataset.loaded="1",a()},r.onerror=()=>{Tn.delete(t),r.remove(),i(new Error(`Không thể tải tệp hỗ trợ: ${t}`))},document.head.appendChild(r)});return Tn.set(t,n),n}function si(){return!!(k.MS_MAI_PARSER&&k.MS_MAI_EXAM_STUDIO&&k.MS_MAI_ACCOUNTS_STUDIO&&k.MS_MAI_PUBLIC_HTML_STUDIO&&k.MS_MAI_ANALYTICS_STUDIO&&k.MS_MAI_COLLECTIONS_STUDIO)}function ri(){!e.examStudio&&k.MS_MAI_EXAM_STUDIO&&(e.examStudio=k.MS_MAI_EXAM_STUDIO.createInitialState()),!e.accountsStudio&&k.MS_MAI_ACCOUNTS_STUDIO&&(e.accountsStudio=k.MS_MAI_ACCOUNTS_STUDIO.createInitialState()),!e.publicHtmlStudio&&k.MS_MAI_PUBLIC_HTML_STUDIO&&(e.publicHtmlStudio=k.MS_MAI_PUBLIC_HTML_STUDIO.createInitialState()),!e.analyticsStudio&&k.MS_MAI_ANALYTICS_STUDIO&&(e.analyticsStudio=k.MS_MAI_ANALYTICS_STUDIO.createInitialState()),!e.collectionsStudio&&k.MS_MAI_COLLECTIONS_STUDIO&&(e.collectionsStudio=k.MS_MAI_COLLECTIONS_STUDIO.createInitialState())}async function da(){return!e.sessionToken||e.currentUser?.role!=="teacher"?!1:si()?(ri(),!0):(An||(An=Promise.all(Pr.map(t=>ii(t))).then(()=>(ri(),!0)).catch(t=>{throw An=null,t})),An)}async function ua(){return k.JSZip&&k.docx&&k.mammoth?!0:(Mn||(Mn=Promise.all(Hr.map(t=>ii(t))).then(()=>!0).catch(t=>{throw Mn=null,t})),Mn)}let Ln=!1,Ct=null,Be=null;const Bn={},ma={},pa={};function Te(){if(Ln)return!0;try{if(/(?:^|;\s*)ms_mai_cookie_consent=declined(?:;|$)/.test(document.cookie||"")||sessionStorage.getItem("ms_mai_cookie_consent")==="declined"||localStorage.getItem("ms_mai_cookie_consent")==="declined")return!0}catch{}return!1}function oi(){try{[In,Cn,En,$n,"ms_mai_cookie_consent"].forEach(n=>localStorage.removeItem(n));const t=[];for(let n=0;n<localStorage.length;n+=1){const a=localStorage.key(n);a&&(a.startsWith("ms_mai_exam_reminders_read_v1:")||a.startsWith("ms_mai_html_app_v1:"))&&t.push(a)}t.forEach(n=>localStorage.removeItem(n))}catch{}}const It=[.6,.8,1,1.3,1.6];function Et(t){const n=Number(t);if(!Number.isFinite(n))return 1;if(It.includes(n))return n;let a=It[0],i=Math.abs(n-a);for(let s=1;s<It.length;s+=1){const r=Math.abs(n-It[s]);r<i&&(i=r,a=It[s])}return a}function Nn(t){const n=Number(t);return Number.isFinite(n)?`${n===1?"1.0":n}x`:"1.0x"}const Ue={colorMode:"light",fontScale:"normal",sidebarDefaultExpanded:!0,reducedMotion:!1,workspaceBgEnabled:!0,ttsAccent:"en-US",ttsRate:1,examAutoAdvance:!1,examConfirmSubmit:!0,heroBgMode:"bus"};function oe(){if(Te())return{...Ue,...Ct||{}};try{const t=localStorage.getItem(In);if(!t)return{...Ue};const n=JSON.parse(t)||{},a=n.colorMode==="dark"?"dark":"light",i=["normal","large","xlarge"].includes(n.fontScale)?n.fontScale:Ue.fontScale,s=n.ttsAccent==="en-GB"?"en-GB":"en-US",r=n.ttsRate===void 0||n.ttsRate===null?Ue.ttsRate:Et(n.ttsRate);return{colorMode:a,fontScale:i,sidebarDefaultExpanded:n.sidebarDefaultExpanded===void 0?Ue.sidebarDefaultExpanded:!!n.sidebarDefaultExpanded,reducedMotion:!!n.reducedMotion,workspaceBgEnabled:n.workspaceBgEnabled!==!1,ttsAccent:s,ttsRate:r,examAutoAdvance:!!n.examAutoAdvance,examConfirmSubmit:n.examConfirmSubmit!==!1,heroBgMode:"bus"}}catch{return{...Ue}}}function Ce(t={}){const n={...oe(),...t};if(Ct=n,!Te())try{localStorage.setItem(In,JSON.stringify(n))}catch{}return ha(n)}function ha(t=null){const n=t||oe();return document.documentElement.setAttribute("data-color-mode",n.colorMode==="dark"?"dark":"light"),document.documentElement.setAttribute("data-workspace-bg",n.workspaceBgEnabled===!1?"solid":"image"),n.fontScale==="large"||n.fontScale==="xlarge"?document.documentElement.setAttribute("data-font-scale",n.fontScale):document.documentElement.removeAttribute("data-font-scale"),n.reducedMotion?document.documentElement.setAttribute("data-reduced-motion","1"):document.documentElement.removeAttribute("data-reduced-motion"),n}const ct=[{id:"cobalt",name:"Xanh Đại Dương",subtitle:"Sắc xanh học thuật tươi sáng, rõ nét & tập trung.",railGrad:"linear-gradient(180deg, #0E345A 0%, #155E94 100%)",primary:"#155E94",soft:"#E8F2FC",workspace:"#F5F7FB"},{id:"emerald",name:"Ngọc Lục Bảo",subtitle:"Sắc ngọc lục bảo dịu mắt với nền đồi cỏ mây xanh, dễ đọc & thư thái.",railGrad:"linear-gradient(180deg, #0D351E 0%, #15803D 100%)",primary:"#15803D",soft:"#D5ECDD",workspace:"#CFE7D7"},{id:"crimson",name:"Hồng Ngọc",subtitle:"Sắc đỏ hồng ngọc học thuật ấm áp, nổi bật & truyền cảm hứng.",railGrad:"linear-gradient(180deg, #5C0E18 0%, #9E1B2A 100%)",primary:"#B41625",soft:"#FCE8EC",workspace:"#FAF4F5"}],fa=[{phrase:"Hit the books",phonetic:"/hɪt ðə bʊks/",tag:"Idiom · Học tập",meaning:"Bắt đầu học bài chăm chỉ, ôn thi nghiêm túc.",example:"Finals are next week, so it is time to hit the books!",exampleVi:"Tuần sau thi cuối kỳ rồi, đến lúc cày sách thôi nào!"},{phrase:"Break a leg",phonetic:"/breɪk ə leɡ/",tag:"Idiom · Cổ vũ",meaning:"Chúc may mắn, thi cử hoặc biểu diễn thật thành công.",example:"You have prepared so well for the speaking test — break a leg!",exampleVi:"Bạn chuẩn bị cho bài thi nói kỹ lắm rồi — chúc thi thật tốt nhé!"},{phrase:"Over the moon",phonetic:"/ˈəʊvə ðə muːn/",tag:"Idiom · Cảm xúc",meaning:"Vui sướng tột độ, hạnh phúc như bay lên tận mây xanh.",example:"Lan was over the moon when she scored 9.6 in English.",exampleVi:"Lan vui như lên mây khi đạt 9,6 điểm môn Tiếng Anh."},{phrase:"A piece of cake",phonetic:"/ə piːs əv keɪk/",tag:"Idiom · Giao tiếp",meaning:"Dễ như ăn bánh, việc rất nhẹ nhàng không có gì khó.",example:"After practicing with Ms. Mai, conditional sentences feel like a piece of cake.",exampleVi:"Sau khi luyện cùng cô Mai, câu điều kiện thấy dễ như ăn bánh."},{phrase:"Burn the midnight oil",phonetic:"/bɜːn ðə ˈmɪdnaɪt ɔɪl/",tag:"Idiom · Nỗ lực",meaning:"Thức khuya đèn sách, học bài hoặc làm việc miệt mài.",example:"Many 12th graders burn the midnight oil before the national exam.",exampleVi:"Nhiều bạn lớp 12 thức khuya miệt mài trước kỳ thi THPT Quốc gia."},{phrase:"Once in a blue moon",phonetic:"/wʌns ɪn ə bluː muːn/",tag:"Idiom · Tần suất",meaning:"Hiếm khi xảy ra, năm thì mười họa mới có một lần.",example:"We get a surprise vocabulary game once in a blue moon.",exampleVi:"Hiếm hoi lắm lớp mình mới có một trò chơi từ vựng bất ngờ."}],ga=[{question:'Trước khi bạn thân bước vào phòng thi Tiếng Anh, bạn nói "Break a leg!" có nghĩa là gì?',options:["Cẩn thận kẻo ngã cầu thang","Chúc bạn thi thật tốt & may mắn!","Nhớ mang theo máy tính bỏ túi","Làm bài thật nhanh nhé"],answerIndex:1,explain:'"Break a leg" là thành ngữ chúc may mắn nổi tiếng trước kỳ thi hoặc buổi biểu diễn.'},{question:"Nếu một đề đọc hiểu rất dễ, bạn có thể miêu tả nó là...",options:["A cup of tea","A piece of cake","Under the weather","On the fence"],answerIndex:1,explain:'"A piece of cake" dùng để chỉ việc gì đó cực kỳ dễ dàng ("dễ như ăn bánh").'},{question:'Từ nào điền đúng vào câu: "My sister is _______ the moon about her scholarship!"',options:["under","beside","over","behind"],answerIndex:2,explain:'"Over the moon" = cực kỳ hạnh phúc, vui sướng tột độ.'},{question:'Phân biệt nhanh: Động từ nào đi với "the midnight oil" để chỉ việc thức khuya học bài?',options:["Light","Burn","Boil","Pour"],answerIndex:1,explain:'Cụm chuẩn THPT là "burn the midnight oil" (thắp dầu đốt đèn lúc nửa đêm).'},{question:'Chọn đáp án đúng: "Look! It’s time to _______ the books for Friday’s quiz."',options:["hit","kick","throw","touch"],answerIndex:0,explain:'"Hit the books" nghĩa là bắt đầu ngồi vào bàn học chăm chỉ.'},{question:'Sự kiện xảy ra "once in a blue moon" nghĩa là...',options:["Xảy ra vào mỗi tối rằm","Xảy ra hằng ngày","Rất hiếm khi xảy ra","Chưa bao giờ xảy ra"],answerIndex:2,explain:'"Once in a blue moon" mô tả điều hiếm hoi, rất ít khi xảy ra.'}],e={data:null,theme:"cobalt",settingsSection:"appearance",settingsMobileView:"list",settingsSearch:"",screen:"welcome",studentTab:"home",teacherTab:"students",teacherSelectedClass:"",studentsSubTab:"roster",teacherRosterFolderOpen:!1,teacherRosterPage:1,teacherCodesPage:1,teacherGradeExamFilter:"all",examLobbyId:null,examLobbyView:"info",examShowQMap:!1,sidebarExpanded:oe().sidebarDefaultExpanded,currentUser:null,sessionToken:"",previewingAsStudent:!1,previewStudentCode:"",showPassword:!1,loginCode:"",loginError:"",loginSubmitting:!1,socialFlow:null,heroBgMode:oe().heroBgMode||"bus",loginBgMode:oe().heroBgMode||"bus",dailySparkIndex:0,dailyQuizIndex:0,dailyQuizSelected:null,dailyQuizBonusXp:0,materialFilter:"Tất cả",materialSearch:"",materialUploadStep:1,materialUploadMode:"",materialTitle:"",materialCategory:"Tài liệu",materialSelectedClasses:[],materialWebUrl:"",materialWebConfirmed:!1,materialWebPreview:null,materialWebPreviewLoading:!1,materialWebForceIframe:!1,materialDriveUrl:"",materialDriveConfirmed:!1,materialShowNotes:!1,materialNotes:"",materialStepError:"",teacherMaterialSearch:"",courseSubTab:"list",courseEditingId:null,courseTitleDraft:"",courseSubDraft:"",courseSelectedClasses:[],courseDraftLessons:[],courseEditingLessonIdx:-1,courseLessonTitleDraft:"",courseLessonContentDraft:"",courseLessonAttachmentDraft:null,courseShowAttachPanel:!1,courseAttachMode:"choice",courseAttachDriveInput:"",courseAttachError:"",courseFormError:"",courseStudioTab:"content",courseStudioView:"hub",courseStudioReturnView:"hub",courseStudioTopicIdx:0,courseStudioItemTypeFilter:"all",courseStudioEditorStep:1,courseStudioProgressClassFilter:"ALL",courseStudioProgressNeedsRemindOnly:!1,courseStudioRenamingTopic:!1,courseStudioDraft:null,courseStudioExpandedUnits:{},courseStudioSelectedUnitIdx:0,courseStudioSelectedItemIdx:0,courseStudioItemDraft:null,courseStudioItemSnapshot:null,courseStudioShowClassPicker:!1,courseStudioEditingUnitIdx:-1,courseJourneyCourseId:null,courseJourneyTab:"journey",courseJourneyExpandedUnits:{},courseJourneySelectedDay:null,courseJourneyPreviewMode:!1,courseJourneyReturnTarget:"list",courseExamReturnContext:null,examFilter:"all",activeExam:null,countdownTimerId:null,teacherExamSubTab:"word",parsedPreview:null,examStudio:k.MS_MAI_EXAM_STUDIO?k.MS_MAI_EXAM_STUDIO.createInitialState():null,accountsStudio:k.MS_MAI_ACCOUNTS_STUDIO?k.MS_MAI_ACCOUNTS_STUDIO.createInitialState():null,publicHtmlStudio:k.MS_MAI_PUBLIC_HTML_STUDIO?k.MS_MAI_PUBLIC_HTML_STUDIO.createInitialState():null,analyticsStudio:k.MS_MAI_ANALYTICS_STUDIO?k.MS_MAI_ANALYTICS_STUDIO.createInitialState():null,collectionsStudio:k.MS_MAI_COLLECTIONS_STUDIO?k.MS_MAI_COLLECTIONS_STUDIO.createInitialState():null,pendingExamDeepLink:"",speechState:{playing:!1,lastText:""}};let Tt=null,Wt=null,lt=null,Je=null,_n=null,Dn=null,me=null,ae=null,dt=null,At=!1,je=null,ut=0,fe=!1,Mt=!1,ci=null,Pe=null,He=null,Gt=!1,Un=!1;const w={logoBook:'<img src="/assets/logo-mai.png" alt="Ms. Mai Huynh English" class="w-full h-full object-contain" />',login:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15m3 0 3-3m0 0-3-3m3 3H9"/></svg>',home:'<svg viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5 shrink-0" aria-hidden="true"><path d="M11.47 3.84a.75.75 0 0 1 1.06 0l8.69 8.69a.75.75 0 1 0 1.06-1.06l-8.689-8.69a2.25 2.25 0 0 0-3.182 0l-8.69 8.69a.75.75 0 0 0 1.061 1.06l8.69-8.69Z"/><path d="m12 5.432 8.159 8.159c.03.03.06.058.091.086v6.198c0 1.035-.84 1.875-1.875 1.875H15a.75.75 0 0 1-.75-.75v-4.5a.75.75 0 0 0-.75-.75h-3a.75.75 0 0 0-.75.75V21a.75.75 0 0 1-.75.75H5.625a1.875 1.875 0 0 1-1.875-1.875v-6.198a2.29 2.29 0 0 0 .091-.086L12 5.432Z"/></svg>',doc:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z"/></svg>',exam:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"/></svg>',gradCap:'<svg viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5 shrink-0" aria-hidden="true"><path d="M11.7 2.805a.75.75 0 0 1 .6 0A60.65 60.65 0 0 1 22.83 8.72a.75.75 0 0 1-.231 1.337 49.948 49.948 0 0 0-9.902 3.912l-.003.002c-.114.06-.227.119-.34.18a.75.75 0 0 1-.707 0A50.88 50.88 0 0 0 7.5 12.173v-.224c0-.131.067-.248.172-.311a54.615 54.615 0 0 1 4.653-2.52.75.75 0 0 0-.65-1.352 56.123 56.123 0 0 0-4.78 2.589 1.858 1.858 0 0 0-.859 1.228 49.803 49.803 0 0 0-4.634-1.527.75.75 0 0 1-.231-1.337A60.653 60.653 0 0 1 11.7 2.805Z"/><path d="M13.06 15.473a48.45 48.45 0 0 1 7.666-3.282c.134 1.414.22 2.843.255 4.284a.75.75 0 0 1-.46.711 47.87 47.87 0 0 0-8.105 4.342.75.75 0 0 1-.832 0 47.87 47.87 0 0 0-8.104-4.342.75.75 0 0 1-.461-.71c.035-1.442.121-2.87.255-4.286.921.304 1.83.634 2.726.99v1.27a1.5 1.5 0 0 0-.14 2.508c-.09.38-.222.753-.397 1.11.452.213.901.434 1.346.66a6.727 6.727 0 0 0 .551-1.608 1.5 1.5 0 0 0 .14-2.67v-.645a48.549 48.549 0 0 1 3.44 1.667 2.25 2.25 0 0 0 2.12 0Z"/></svg>',chart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z"/></svg>',users:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z"/></svg>',folder:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M2.25 12.75V12A2.25 2.25 0 0 1 4.5 9.75h15A2.25 2.25 0 0 1 21.75 12v.75m-8.69-6.44-2.12-2.12a1.5 1.5 0 0 0-1.061-.44H4.5A2.25 2.25 0 0 0 2.25 6v12a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9a2.25 2.25 0 0 0-2.25-2.25h-5.379a1.5 1.5 0 0 1-1.06-.44Z"/></svg>',clipboard:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 0 0 2.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 0 0-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75 2.25 2.25 0 0 0-.1-.664m-5.8 0A2.251 2.251 0 0 1 13.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25ZM6.75 12h.008v.008H6.75V12Zm0 3h.008v.008H6.75V15Zm0 3h.008v.008H6.75V18Z"/></svg>',panelToggle:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6A2.25 2.25 0 0 1 6 3.75h12A2.25 2.25 0 0 1 20.25 6v12A2.25 2.25 0 0 1 18 20.25H6A2.25 2.25 0 0 1 3.75 18V6ZM9.75 3.75v16.5"/></svg>',logout:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M8.25 9V5.25A2.25 2.25 0 0 1 10.5 3h6a2.25 2.25 0 0 1 2.25 2.25v13.5A2.25 2.25 0 0 1 16.5 21h-6a2.25 2.25 0 0 1-2.25-2.25V15m-3 0-3-3m0 0 3-3m-3 3H15"/></svg>',backArrow:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18"/></svg>',calendar:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5"/></svg>',helpCircle:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 5.25h.008v.008H12v-.008Z"/></svg>',flag:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-3.5 h-3.5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 3v1.5M3 21v-6m0 0 2.77-.693a9 9 0 0 1 6.208.682l.108.054a9 9 0 0 0 6.086.71l3.114-.732a48.524 48.524 0 0 1-.005-10.499l-3.11.732a9 9 0 0 1-6.085-.711l-.108-.054a9 9 0 0 0-6.208-.682L3 4.5M3 15V4.5"/></svg>',send:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5"/></svg>',crown:'<svg viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5 shrink-0" aria-hidden="true"><path d="M11.645 3.091a.75.75 0 0 1 1.41 0l2.14 5.568 5.276-2.99a.75.75 0 0 1 1.1.82l-2.14 9.011H4.57l-2.14-9.01a.75.75 0 0 1 1.1-.821l5.276 2.99 2.839-5.568ZM4.5 18.75a.75.75 0 0 1 .75-.75h13.5a.75.75 0 0 1 0 1.5H5.25a.75.75 0 0 1-.75-.75Z"/></svg>',user:'<svg viewBox="0 0 24 24" fill="currentColor" class="w-4 h-4 shrink-0" aria-hidden="true"><path fill-rule="evenodd" d="M7.5 6a4.5 4.5 0 1 1 9 0 4.5 4.5 0 0 1-9 0ZM3.751 20.105a8.25 8.25 0 0 1 16.498 0 .75.75 0 0 1-.437.695A18.683 18.683 0 0 1 12 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 0 1-.437-.695Z" clip-rule="evenodd"/></svg>',lock:'<svg viewBox="0 0 24 24" fill="currentColor" class="w-4 h-4 shrink-0" aria-hidden="true"><path fill-rule="evenodd" d="M12 1.5a5.25 5.25 0 0 0-5.25 5.25v3a3 3 0 0 0-3 3v6.75a3 3 0 0 0 3 3h10.5a3 3 0 0 0 3-3v-6.75a3 3 0 0 0-3-3v-3c0-2.9-2.35-5.25-5.25-5.25Zm3.75 8.25v-3a3.75 3.75 0 1 0-7.5 0v3h7.5Z" clip-rule="evenodd"/></svg>',eye:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"/></svg>',trophy:'<svg viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5 shrink-0" aria-hidden="true"><path fill-rule="evenodd" d="M5.166 2.621v.858c-1.035.148-2.059.33-3.071.543a.75.75 0 0 0-.584.859 6.753 6.753 0 0 0 6.138 5.6 6.73 6.73 0 0 0 2.743 1.346A6.707 6.707 0 0 1 9.279 15H8.54c-1.036 0-1.875.84-1.875 1.875V19.5h-.75a2.25 2.25 0 0 0-2.25 2.25c0 .414.336.75.75.75h15a.75.75 0 0 0 .75-.75 2.25 2.25 0 0 0-2.25-2.25h-.75v-2.625c0-1.036-.84-1.875-1.875-1.875h-.739a6.706 6.706 0 0 1-1.112-3.173 6.73 6.73 0 0 0 2.743-1.347 6.753 6.753 0 0 0 6.139-5.6.75.75 0 0 0-.585-.858 47.077 47.077 0 0 0-3.07-.543V2.62a.75.75 0 0 0-.658-.744 49.22 49.22 0 0 0-6.093-.377c-2.063 0-4.096.128-6.093.377a.75.75 0 0 0-.657.744Z" clip-rule="evenodd"/></svg>',play:'<svg viewBox="0 0 24 24" fill="currentColor" class="w-3.5 h-3.5 shrink-0" aria-hidden="true"><path fill-rule="evenodd" d="M4.5 5.653c0-1.427 1.529-2.33 2.779-1.643l11.54 6.347c1.295.712 1.295 2.573 0 3.286L7.28 19.99c-1.25.687-2.779-.217-2.779-1.643V5.653Z" clip-rule="evenodd"/></svg>',upload:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5m-13.5-9L12 3m0 0 4.5 4.5M12 3v13.5"/></svg>',download:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3"/></svg>',shield:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z"/></svg>',clock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"/></svg>',spark:'<svg viewBox="0 0 24 24" fill="currentColor" class="w-4 h-4 shrink-0" aria-hidden="true"><path d="M11.645 2.09a.75.75 0 0 1 .71 0l1.946 1.072a1.75 1.75 0 0 0 .93.21l2.222-.096a.75.75 0 0 1 .762.596l.478 2.173c.067.305.236.578.477.772l1.737 1.396a.75.75 0 0 1 .183.95l-1.08 1.94a1.75 1.75 0 0 0-.21.93l.096 2.222a.75.75 0 0 1-.596.762l-2.173.478a1.75 1.75 0 0 0-.772.477l-1.396 1.737a.75.75 0 0 1-.95.183l-1.94-1.08a1.75 1.75 0 0 0-.93-.21l-2.222.096a.75.75 0 0 1-.762-.596l-.478-2.173a1.75 1.75 0 0 0-.477-.772L3.13 15.17a.75.75 0 0 1-.183-.95l1.08-1.94a1.75 1.75 0 0 0 .21-.93l-.096-2.222a.75.75 0 0 1 .596-.762l2.173-.478a1.75 1.75 0 0 0 .772-.477l1.396-1.737a.75.75 0 0 1 .95-.183l1.94 1.08a1.75 1.75 0 0 0 .93.21l2.222-.096Z"/></svg>',image:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"/></svg>',bolt:'<svg viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5 shrink-0" aria-hidden="true"><path fill-rule="evenodd" d="M14.615 1.595a.75.75 0 0 1 .359.852L12.982 9.75h7.268a.75.75 0 0 1 .548 1.262l-10.5 11.25a.75.75 0 0 1-1.272-.71l1.992-7.302H3.75a.75.75 0 0 1-.548-1.262l10.5-11.25a.75.75 0 0 1 .913-.143Z" clip-rule="evenodd"/></svg>',settings:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.325.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 0 1 1.37.49l1.296 2.247a1.125 1.125 0 0 1-.26 1.431l-1.003.827c-.293.241-.438.613-.43.992a7.723 7.723 0 0 1 0 .255c-.008.378.137.75.43.991l1.004.827c.424.35.534.955.26 1.43l-1.298 2.247a1.125 1.125 0 0 1-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.47 6.47 0 0 1-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.019-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 0 1-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 0 1-1.369-.49l-1.297-2.247a1.125 1.125 0 0 1 .26-1.431l1.004-.827c.292-.24.437-.613.43-.991a6.932 6.932 0 0 1 0-.255c.007-.38-.138-.751-.43-.992l-1.004-.827a1.125 1.125 0 0 1-.26-1.43l1.297-2.247a1.125 1.125 0 0 1 1.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.086.22-.128.332-.183.582-.495.644-.869l.214-1.28Z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"/></svg>',userOutline:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z"/></svg>',chevronRight:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5"/></svg>',search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"/></svg>',palette:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M4.098 19.902a3.75 3.75 0 0 0 5.304 0l6.401-6.402M6.75 21A3.75 3.75 0 0 1 3 17.25V4.125C3 3.504 3.504 3 4.125 3h5.25c.621 0 1.125.504 1.125 1.125v4.072M6.75 21a3.75 3.75 0 0 0 3.75-3.75V8.197M6.75 21h13.125c.621 0 1.125-.504 1.125-1.125v-5.25c0-.621-.504-1.125-1.125-1.125h-4.072M10.5 8.197l2.88-2.88c.438-.439 1.15-.439 1.59 0l3.712 3.713c.44.44.44 1.152 0 1.59l-2.879 2.88M6.75 17.25h.008v.008H6.75v-.008Z"/></svg>',sliders:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 1 1-3 0m3 0a1.5 1.5 0 1 0-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-9.75 0h9.75"/></svg>',volume:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M19.114 5.636a9 9 0 0 1 0 12.728M16.463 8.288a5.25 5.25 0 0 1 0 7.424M6.75 8.25l4.72-4.72a.75.75 0 0 1 1.28.53v15.88a.75.75 0 0 1-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.009 9.009 0 0 1 2.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75Z"/></svg>',database:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 0v3.75m-16.5-3.75v3.75m16.5 0v3.75C20.25 16.153 16.556 18 12 18s-8.25-1.847-8.25-4.125v-3.75m16.5 0c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125"/></svg>',sparkles:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456ZM16.894 20.567 16.5 21.75l-.394-1.183a2.25 2.25 0 0 0-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 0 0 1.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 0 0 1.423 1.423l1.183.394-1.183.394a2.25 2.25 0 0 0-1.423 1.423Z"/></svg>',moon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z"/></svg>',sun:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z"/></svg>',googleDrive:'<svg viewBox="0 0 87.3 78" class="w-5 h-5 shrink-0" aria-hidden="true"><path d="m6.6 66.85 3.85 6.65c.8 1.4 1.95 2.5 3.3 3.3l13.75-23.8h-27.5c0 1.55.4 3.1 1.2 4.5z" fill="#0066da"/><path d="m43.65 25-13.75-23.8c-1.35.8-2.5 1.9-3.3 3.3l-25.4 44a9.06 9.06 0 0 0-1.2 4.5h27.5z" fill="#00ac47"/><path d="m73.55 76.8c1.35-.8 2.5-1.9 3.3-3.3l1.6-2.75 7.65-13.25c.8-1.4 1.2-2.95 1.2-4.5h-27.502l5.852 11.5z" fill="#ea4335"/><path d="m43.65 25 13.75-23.8c-1.35-.8-2.9-1.2-4.5-1.2h-18.5c-1.6 0-3.15.45-4.5 1.2z" fill="#00832d"/><path d="m59.8 53h-32.3l-13.75 23.8c1.35.8 2.9 1.2 4.5 1.2h50.8c1.6 0 3.15-.45 4.5-1.2z" fill="#2684fc"/><path d="m73.4 26.5-12.7-22c-.8-1.4-1.95-2.5-3.3-3.3l-13.75 23.8 16.15 28h27.45c0-1.55-.4-3.1-1.2-4.5z" fill="#ffba00"/></svg>',codeTag:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5"/></svg>',linkChain:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M13.19 8.688a4.5 4.5 0 0 1 1.242 7.244l-4.5 4.5a4.5 4.5 0 0 1-6.364-6.364l1.757-1.757m13.35-.622 1.757-1.757a4.5 4.5 0 0 0-6.364-6.364l-4.5 4.5a4.5 4.5 0 0 0 1.242 7.244"/></svg>',check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" class="w-3.5 h-3.5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m4.5 12.75 6 6 9-13.5"/></svg>',googleLogo:'<svg viewBox="0 0 24 24" class="w-5 h-5 shrink-0" aria-hidden="true"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.55-.2-2.27H12v4.3h6.45a5.52 5.52 0 0 1-2.39 3.62v3.01h3.87c2.26-2.08 3.56-5.15 3.56-8.66Z"/><path fill="#34A853" d="M12 24c3.24 0 5.96-1.07 7.95-2.91l-3.87-3.01c-1.07.72-2.45 1.14-4.08 1.14-3.14 0-5.8-2.12-6.75-4.97H1.25v3.1A12 12 0 0 0 12 24Z"/><path fill="#FBBC05" d="M5.25 14.25A7.2 7.2 0 0 1 4.87 12c0-.78.14-1.54.38-2.25v-3.1H1.25a12 12 0 0 0 0 10.7l4-3.1Z"/><path fill="#EA4335" d="M12 4.78c1.76 0 3.34.61 4.59 1.8l3.44-3.44C17.95 1.19 15.23 0 12 0A12 12 0 0 0 1.25 6.65l4 3.1C6.2 6.9 8.86 4.78 12 4.78Z"/></svg>',mail:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75"/></svg>',hourglass:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" class="w-7 h-7 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M6.75 3.75h10.5M6.75 20.25h10.5M8.25 3.75v3.364c0 1.242.593 2.41 1.596 3.144L12 12l2.154-1.742a3.9 3.9 0 0 0 1.596-3.144V3.75M8.25 20.25v-3.364c0-1.242.593-2.41 1.596-3.144L12 12l2.154 1.742a3.9 3.9 0 0 1 1.596 3.144v3.364"/></svg>',plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15"/></svg>',editPen:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L6.832 19.82a4.5 4.5 0 0 1-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 0 1 1.13-1.897L16.863 4.487Zm0 0L19.5 7.125"/></svg>',trash:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"/></svg>',gripDots:'<svg viewBox="0 0 16 16" fill="currentColor" class="w-4 h-4 shrink-0" aria-hidden="true"><circle cx="5.5" cy="3.2" r="1.15"/><circle cx="10.5" cy="3.2" r="1.15"/><circle cx="5.5" cy="8" r="1.15"/><circle cx="10.5" cy="8" r="1.15"/><circle cx="5.5" cy="12.8" r="1.15"/><circle cx="10.5" cy="12.8" r="1.15"/></svg>',paperclip:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m18.375 12.739-7.693 7.693a4.5 4.5 0 0 1-6.364-6.364l10.94-10.94A3 3 0 1 1 19.5 7.372L8.552 18.32m.009-.01-.01.01m5.699-9.941-7.81 7.81a1.5 1.5 0 0 0 2.112 2.13"/></svg>',chevronDown:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5"/></svg>',chevronUp:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m4.5 15.75 7.5-7.5 7.5 7.5"/></svg>',chevronLeft:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5"/></svg>',starOutline:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z"/></svg>',gradCapOutline:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-7 h-7 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5"/></svg>',bookmark:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0 1 11.186 0Z"/></svg>',bookmarkFilled:'<svg viewBox="0 0 24 24" fill="currentColor" class="w-4 h-4 shrink-0" aria-hidden="true"><path fill-rule="evenodd" d="M6.32 2.577a49.255 49.255 0 0 1 11.36 0c1.497.174 2.57 1.46 2.57 2.93V21a.75.75 0 0 1-1.085.67L12 18.089l-7.165 3.583A.75.75 0 0 1 3.75 21V5.507c0-1.47 1.073-2.756 2.57-2.93Z" clip-rule="evenodd"/></svg>',bookOpen:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25"/></svg>',bus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v9.25A2.25 2.25 0 0 1 17.75 18H6.25A2.25 2.25 0 0 1 4 15.75V6.5ZM4 11h16M7.5 18v1.5M16.5 18v1.5M7.5 14.5h.01M16.5 14.5h.01"/></svg>',globe:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-1.605.42-3.113 1.157-4.418"/></svg>',chartBar:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z"/></svg>'};function c(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Oe(t){let n=c(String(t??"").replace(/\r\n?/g,`
`));for(let l=0;l<2;l++)n=n.replace(/&lt;(u|b|i|em|strong)&gt;([\s\S]*?)&lt;\/\1&gt;/gi,(m,d,u)=>{const h=String(d).toLowerCase();return`<${h}>${u}</${h}>`});if(n=n.replace(/&lt;br\s*\/?&gt;/gi,"<br>"),!n.includes(`
`))return n;const i=n.split(`
`).map(l=>{const m=l.trim(),d=m.match(/^([a-f])[.)]\s+(.+)$/);if(d)return{isBlock:!0,html:`<div class="exam-order-line"><span class="exam-order-badge">${d[1]}.</span><span class="exam-order-text">${d[2]}</span></div>`};const u=m.match(/^(?:<(?:i|em)>)?(\[(?:Adapted|Source|Nguồn)[^\]]*\])_?(?:<\/(?:i|em)>)?$/i);return u?{isBlock:!0,html:`<div class="exam-source-cite">${u[1]}</div>`}:{isBlock:!1,isEmpty:m==="",html:l}}),s=[];for(let l=0;l<i.length;l++){const m=i[l];if(m.isBlock||!m.isEmpty){s.push(m);continue}let d=l-1;for(;d>=0&&!i[d].isBlock&&i[d].isEmpty;)d--;let u=l+1;for(;u<i.length&&!i[u].isBlock&&i[u].isEmpty;)u++;d>=0&&u<i.length&&!i[d].isBlock&&!i[u].isBlock&&s.push(m)}let r="";for(let l=0;l<s.length;l++){const m=s[l];l>0&&!s[l-1].isBlock&&!m.isBlock&&(r+="<br>"),r+=m.html}return r}function li(t){return Oe(t).replace(/\((\d{1,2})\)[ \t]*(_{2,}|\.{4,}|…{2,})/g,'<span class="exam-cloze-blank">($1) ______</span>')}function Or(t){const n=String(t||"");if(!n)return"";if(typeof DOMParser!="function")return c(n);try{const a=new DOMParser().parseFromString(n,"text/html"),i=new Set(["SCRIPT","IFRAME","OBJECT","EMBED","STYLE","LINK","META","BASE","FORM","INPUT","BUTTON","TEXTAREA","SELECT","SVG","MATH","TEMPLATE","NOSCRIPT"]),s=r=>{const l=Array.from(r.childNodes||[]);for(const m of l)if(m.nodeType===1){const d=String(m.tagName||"").toUpperCase();if(i.has(d)){m.remove();continue}const u=Array.from(m.attributes||[]);for(const h of u){const f=String(h.name||"").toLowerCase(),y=String(h.value||"").trim();if(f.startsWith("on")||f==="srcdoc"||f==="formaction"||f==="style"){m.removeAttribute(h.name);continue}if(f==="href"||f==="src"||f==="xlink:href"||f==="action"){const b=y.replace(/[\u0000-\u0020]+/g,"").toLowerCase();b.startsWith("javascript:")||b.startsWith("vbscript:")||b.startsWith("data:text/html")||b.startsWith("data:application/xhtml")||b.startsWith("data:image/svg")?m.removeAttribute(h.name):f==="href"?/^(https?:|mailto:|#)/i.test(y)?(m.setAttribute("rel","noopener noreferrer"),m.setAttribute("target","_blank")):m.removeAttribute(h.name):f==="src"&&/^(https?:|\/|data:image\/(png|jpe?g|gif|webp);base64,)/i.test(y)||m.removeAttribute(h.name)}}s(m)}};return s(a.body),a.body.innerHTML}catch{return c(n)}}function Ze(t){return Number(t||0).toFixed(1).replace(".",",")}function Fr(t,n){const a=String(t||"").trim();return a.startsWith("Đã chuyển sang gam màu")?"theme":a.startsWith("Đã đổi sang ảnh nền")?"hero-bg":a.startsWith("Đã bật nền ảnh")||a.startsWith("Đã tắt nền ảnh")?"workspace-bg":a.includes("giao diện Nền tối")||a.includes("giao diện Nền sáng")?"color-mode":a.includes("thanh điều hướng")?"sidebar-mode":a.includes("giảm chuyển động")||a.includes("hiệu ứng chuyển động")?"reduced-motion":a.startsWith("Đã chọn giọng đọc")?"tts-accent":a.startsWith("Đã chỉnh tốc độ đọc")?"tts-rate":a.startsWith("Đang phát giọng đọc")?"tts-play":a.startsWith("Đã mở đáp án")||a.startsWith("Đã khóa đáp án")?"exam-reveal":`${n}:${a}`}function U(t,n="info"){const a=document.getElementById("toast-root");if(!a)return;a.classList.add("pointer-events-none");const i={success:"bg-emerald-700 text-white border border-emerald-600",error:"bg-rose-700 text-white border border-rose-600",warning:"bg-amber-600 text-white border border-amber-500",info:"bg-slate-900 text-white border border-slate-700"},s=Fr(t,n);for(Array.from(a.querySelectorAll(".toast-item")).forEach(m=>{m.getAttribute("data-toast-key")===s&&(m._dismissTimer&&clearTimeout(m._dismissTimer),m._removeTimer&&clearTimeout(m._removeTimer),m.remove())});a.children.length>=2;){const m=a.firstElementChild;if(!m)break;m._dismissTimer&&clearTimeout(m._dismissTimer),m._removeTimer&&clearTimeout(m._removeTimer),m.remove()}const r=document.createElement("div");r.className=`toast-item pointer-events-none ${i[n]||i.info}`,r.setAttribute("data-toast-key",s),r.textContent=t,a.appendChild(r);const l=n==="error"?2600:2200;r._dismissTimer=setTimeout(()=>{r.style.opacity="0",r._removeTimer=setTimeout(()=>r.remove(),220)},l)}function Ie(t,n,a="max-w-2xl",i={}){const s=document.getElementById("modal-root");if(!s)return;if(Je&&(document.removeEventListener("keydown",Je),Je=null),typeof lt=="function"){try{lt()}catch{}lt=null}document.documentElement.classList.add("modal-open"),document.body.classList.add("modal-open"),s.className="relative z-[70]";const r=i&&typeof i.bodyClass=="string"?i.bodyClass:"p-4 sm:p-6 overflow-y-auto",l=i&&typeof i.panelClass=="string"?i.panelClass:"",m=!!(i&&i.headerHidden),d=m?`aria-label="${c(t||"Hộp thoại")}"`:'aria-labelledby="modal-dialog-title"',u=m?"":`
          <div class="flex items-center justify-between gap-3 px-4 sm:px-6 py-3.5 sm:py-4 border-b border-slate-200 bg-paper-surface shrink-0">
            <h3 id="modal-dialog-title" class="text-base sm:text-lg font-extrabold text-ink-navy font-display min-w-0 break-words">${c(t)}</h3>
            <button type="button" id="modal-close-btn" class="w-9 h-9 shrink-0 rounded-full hover:bg-slate-200 flex items-center justify-center text-ink-muted font-bold cursor-pointer" aria-label="Đóng">✕</button>
          </div>
        `;s.innerHTML=`
      <div class="fixed inset-0 z-[70] flex items-center justify-center modal-backdrop-veil p-2.5 sm:p-4" id="modal-backdrop">
        <div class="modal-card-panel ${l} w-full ${a} max-h-[90dvh] flex flex-col overflow-hidden" role="dialog" aria-modal="true" ${d}>
          ${u}
          <div class="${r}">${n}</div>
        </div>
      </div>
    `;const h=typeof i?.onClose=="function"?i.onClose:ie,f=document.getElementById("modal-close-btn");f&&(f.onclick=h);const y=document.getElementById("modal-backdrop");y&&(y.addEventListener("touchmove",b=>{b.target===y&&b.preventDefault()},{passive:!1}),y.onclick=b=>{b.target.id==="modal-backdrop"&&h()}),Je=b=>{b.key==="Escape"&&(b.preventDefault(),h())},document.addEventListener("keydown",Je)}function ie(){if(pt(),Je&&(document.removeEventListener("keydown",Je),Je=null),document.documentElement.classList.remove("modal-open"),document.body.classList.remove("modal-open"),typeof lt=="function"){const n=lt;lt=null;try{n()}catch{}}const t=document.getElementById("modal-root");t&&(t.innerHTML="")}function Ae({title:t="Xác nhận thao tác",message:n="",confirmLabel:a="Xác nhận",cancelLabel:i="Hủy",danger:s=!1,onConfirm:r,onCancel:l}){const m=s?"bg-rose-600 hover:bg-rose-700 text-white":"btn-cobalt",d=()=>{ie(),typeof l=="function"&&l()};Ie(t,`
        <div class="space-y-5 min-w-0">
          <p class="text-sm text-ink-navy leading-relaxed break-words">${c(n)}</p>
          <div class="flex flex-col-reverse sm:flex-row gap-3 justify-end">
            <button type="button" id="btn-confirm-modal-cancel" class="btn-quiet px-5 py-2.5 min-h-[42px] rounded-xl text-sm font-bold inline-flex items-center justify-center w-full sm:w-auto cursor-pointer">
              ${c(i)}
            </button>
            <button type="button" id="btn-confirm-modal-ok" class="${m} px-5 py-2.5 min-h-[42px] rounded-xl text-sm font-bold inline-flex items-center justify-center w-full sm:w-auto cursor-pointer">
              ${c(a)}
            </button>
          </div>
        </div>
      `,"max-w-md",{onClose:d});const u=document.getElementById("btn-confirm-modal-cancel");u&&(u.onclick=d);const h=document.getElementById("modal-close-btn");h&&(h.onclick=d);const f=document.getElementById("modal-backdrop");f&&(f.onclick=x=>{x.target.id==="modal-backdrop"&&d()});const y=document.getElementById("btn-confirm-modal-ok");let b=!1;y&&(y.onclick=async()=>{b||(b=!0,y.disabled=!0,ie(),typeof r=="function"&&await r())})}function di(){return!!(k.matchMedia&&k.matchMedia("(pointer: coarse)").matches)}function be(t){return ct.some(n=>n.id===t)}function zt(){if(Te())return Be?{activeFallback:be(Be.activeFallback)?Be.activeFallback:"cobalt",byUser:{...Be.byUser||{}},userChosen:!!Be.userChosen}:{activeFallback:"cobalt",byUser:{},userChosen:!1};try{const t=localStorage.getItem(Cn);if(!t)return{activeFallback:"cobalt",byUser:{},userChosen:!1};const n=JSON.parse(t),a=be(n?.activeFallback)?n.activeFallback:"cobalt",i={};return n?.byUser&&typeof n.byUser=="object"&&Object.keys(n.byUser).forEach(s=>{be(n.byUser[s])&&(i[String(s).toUpperCase()]=n.byUser[s])}),{activeFallback:a,byUser:i,userChosen:!!n?.userChosen}}catch{return{activeFallback:"cobalt",byUser:{},userChosen:!1}}}function jn(t){if(Be={activeFallback:be(t?.activeFallback)?t.activeFallback:"cobalt",byUser:{...t?.byUser||{}},userChosen:!!t?.userChosen},!Te())try{localStorage.setItem(Cn,JSON.stringify(t))}catch{}}function Xe(){return e.currentUser?.role==="teacher"&&!e.previewingAsStudent}function Kt(){if(Xe())return"crimson";const t=zt();if(t.userChosen&&be(t.activeFallback))return t.activeFallback;const n=e.currentUser?.code?String(e.currentUser.code).toUpperCase():"";if(n&&be(t.byUser[n]))return t.byUser[n];if(n&&!Xe()){const a=e.data?.classInfo?.defaultTheme;if(be(a))return a}return be(t.activeFallback)?t.activeFallback:"cobalt"}function mt(t){const n=be(t)?t:"cobalt";return e.theme=n,document.documentElement.setAttribute("data-theme",n),n}function Jt(){const t=Kt();if(!Xe()){const n=zt(),a=e.currentUser?.code?String(e.currentUser.code).toUpperCase():"";let i=!1;n.activeFallback!==t&&(n.activeFallback=t,i=!0),a&&n.byUser[a]!==t&&(n.byUser[a]=t,i=!0),i&&jn(n)}return mt(t)}function ui(t,n={}){const a=Xe(),s=mt(a?"crimson":t);if(!a){const r=zt();r.activeFallback=s,r.userChosen=!0;const l=e.currentUser?.code?String(e.currentUser.code).toUpperCase():"";l&&(r.byUser[l]=s),jn(r)}if(n.skipRender||I(),n.reopenModal&&Qe(null,{preserveUi:!0}),!n.silent){const r=ct.find(l=>l.id===s);U(`Đã chuyển sang gam màu ${r?r.name:s}.`,"success")}}const qr={study:"audio",system:"data"},pe={account:"Thông tin cá nhân",appearance:"Giao diện & Màu sắc",display:"Hiển thị & Bố cục",audio:"Âm thanh & Giọng đọc",exam:"Phòng thi Trắc nghiệm",classinfo:"Lớp học & Lịch giảng",data:"Sao lưu & Đồng bộ",legal:"Chính sách & Điều khoản",guide:"Hướng dẫn & Trợ giúp"},Rr=["TP. Hà Nội","TP. Hồ Chí Minh","TP. Hải Phòng","TP. Đà Nẵng","TP. Cần Thơ","TP. Huế","An Giang","Bắc Ninh","Cà Mau","Cao Bằng","Đắk Lắk","Điện Biên","Đồng Nai","Đồng Tháp","Gia Lai","Hà Tĩnh","Hưng Yên","Khánh Hòa","Lai Châu","Lâm Đồng","Lạng Sơn","Lào Cai","Nghệ An","Ninh Bình","Phú Thọ","Quảng Ngãi","Quảng Ninh","Quảng Trị","Sơn La","Tây Ninh","Thái Nguyên","Thanh Hóa","Tuyên Quang","Vĩnh Long"];function ba(t){if(!t)return null;const n=t.role==="teacher"&&!e.previewingAsStudent,a=String(t.code||"").trim().toUpperCase();let i=null;n&&e.data?.teacherAccount&&typeof e.data.teacherAccount=="object"?i=e.data.teacherAccount:Array.isArray(e.data?.students)&&(i=e.data.students.find(m=>String(m.code||"").trim().toUpperCase()===a)||null);const s=i?.claimedBy&&typeof i.claimedBy=="object"?i.claimedBy:{},r=String(s.socialId||"").trim(),l=(m,d="")=>i&&Object.prototype.hasOwnProperty.call(i,m)&&i[m]!==void 0&&i[m]!==null?String(i[m]).trim():Object.prototype.hasOwnProperty.call(t,m)&&t[m]!==void 0&&t[m]!==null?String(t[m]).trim():String(d||"").trim();return{name:l("name",t.name||t.code||""),avatarUrl:l("avatarUrl",s.avatarUrl||""),email:l("email",r.includes("@")?r:""),dob:l("dob",""),gender:l("gender",""),province:l("province",""),phone:l("phone",""),facebook:l("facebook",""),school:l("school",""),bio:l("bio","")}}function Lt(t,n){const a=qr[t]||t;return Object.prototype.hasOwnProperty.call(pe,a)?!e.currentUser&&(a==="account"||a==="exam")?"appearance":a==="classinfo"&&!(n&&e.data)?"data":a:null}function mi(t){return String(t||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d").trim()}function Vr(){return"hero-bus-bg"}function va(){const t=Xe(),n=mt(e.theme||Kt()),a=ct,i=be(e.data?.classInfo?.defaultTheme)?e.data.classInfo.defaultTheme:"emerald",s=ha(),r=e.currentUser,l=r&&(r.name||r.code)||"Khách",m=r?t?`${r.code||"COMAI"} · Giáo viên`:r.className?`Mã ${r.code||""} · Lớp ${r.className}`:`Mã ${r.code||""} · Chưa phân lớp`:"Chế độ Khách",d="bus",u=!1,h=ct.find(D=>D.id===n)||ct[0],f={cobalt:"Xanh Đại Dương",emerald:"Ngọc Lục Bảo",crimson:"Hồng Ngọc"},y=s.colorMode==="dark"?"Tối":"Sáng",b=f[n]||h.name,x=s.fontScale==="xlarge"?"112%":s.fontScale==="large"?"106%":"100%",E=s.ttsAccent==="en-GB"?"Anh":"Mỹ",_=s.examAutoAdvance?"Tự chuyển":s.examConfirmSubmit?"Nhắc trống":"Nộp nhanh";return{isTeacherOwner:t,activeTheme:n,visibleOptions:a,classDefaultId:i,userSettings:s,currentUser:r,accountName:l,accountSub:m,heroBgMode:d,isCampus:u,activeThemeObj:h,themeShortLabel:b,colorModeLabel:y,fontScaleLabel:x,accentLabel:E,examSummary:_}}function he({label:t,desc:n="",controlHtml:a="",stack:i=!1,metaExtra:s="",rowClass:r=""}){return`
      <div class="settings-option-row ${i?"settings-option-row--stack":""} ${r}">
        <div class="settings-option-text">
          ${s}
          <span class="settings-option-label">${t}</span>
          ${n?`<span class="settings-option-desc">${n}</span>`:""}
        </div>
        ${a}
      </div>
    `}function pi(t,n=""){const{userSettings:a}=t;return he({label:"Chế độ nền",metaExtra:n,controlHtml:`
        <div class="settings-pill-group">
          <button type="button" data-set-color-mode="light" class="settings-pill-btn ${a.colorMode!=="dark"?"is-active":""}">
            ${w.sun} <span>Nền sáng</span>
          </button>
          <button type="button" data-set-color-mode="dark" class="settings-pill-btn ${a.colorMode==="dark"?"is-active":""}">
            ${w.moon} <span>Nền tối</span>
          </button>
        </div>
      `})}function hi(t,n=""){const{activeTheme:a,visibleOptions:i,isTeacherOwner:s}=t;if(s){const r=ct.find(l=>l.id==="crimson")||{name:"Hồng Ngọc",primary:"#B41625"};return he({label:"Gam màu chủ đạo (Giáo viên)",stack:!0,metaExtra:n,controlHtml:`
          <div class="settings-swatch-grid">
            <div class="settings-swatch-btn is-active" aria-disabled="true">
              <span class="settings-swatch-dot" style="background:${r.primary};"></span>
              <span class="settings-swatch-name">${c(r.name)} (Cố định)</span>
              <span class="settings-swatch-check">${w.check}</span>
            </div>
          </div>
        `})}return he({label:"Gam màu chủ đạo",stack:!0,metaExtra:n,controlHtml:`
        <div class="settings-swatch-grid">
          ${i.map(r=>{const l=r.id===a;return`
                <button type="button" data-choose-theme="${r.id}" class="settings-swatch-btn ${l?"is-active":""}" aria-pressed="${l?"true":"false"}">
                  <span class="settings-swatch-dot" style="background:${r.primary};"></span>
                  <span class="settings-swatch-name">${c(r.name)}</span>
                  ${l?`<span class="settings-swatch-check">${w.check}</span>`:""}
                </button>
              `}).join("")}
        </div>
      `})}function fi(t,n=""){const{userSettings:a}=t;return he({label:"Cỡ chữ hiển thị",metaExtra:n,controlHtml:`
        <div class="settings-pill-group">
          ${[{id:"normal",label:"100%"},{id:"large",label:"106%"},{id:"xlarge",label:"112%"}].map(i=>`
              <button type="button" data-set-font-scale="${i.id}" class="settings-pill-btn ${a.fontScale===i.id?"is-active":""}">${i.label}</button>
            `).join("")}
        </div>
      `})}function gi(t,n=""){const{userSettings:a}=t;return he({label:"Thanh menu trái",metaExtra:n,controlHtml:`
        <div class="settings-pill-group">
          <button type="button" data-set-sidebar-default="0" class="settings-pill-btn ${a.sidebarDefaultExpanded?"":"is-active"}">Thu gọn</button>
          <button type="button" data-set-sidebar-default="1" class="settings-pill-btn ${a.sidebarDefaultExpanded?"is-active":""}">Mở rộng</button>
        </div>
      `})}function _c(){return""}function ya(t=oe(),n=""){const a=t?.workspaceBgEnabled!==!1;return he({rowClass:"settings-item-row",label:"Nền ảnh đồi cỏ trong lớp học",desc:"Hiển thị hình nền đồi cỏ dịu mắt bên trong lớp học (khi tắt sẽ dùng nền màu trơn mặc định)",metaExtra:n,controlHtml:`
        <div class="settings-pill-group">
          <span class="settings-badge">${a?"Đang bật":"Nền mặc định"}</span>
          <button
            type="button"
            id="toggle-workspace-bg"
            class="settings-switch ${a?"is-on":""}"
            role="switch"
            aria-checked="${a?"true":"false"}"
            aria-label="Nền ảnh đồi cỏ trong lớp học"
          ></button>
        </div>
      `})}function bi(t,n=""){const{userSettings:a}=t;return he({label:"Giảm hiệu ứng động",metaExtra:n,controlHtml:`
        <button type="button" id="toggle-reduced-motion" class="settings-switch ${a.reducedMotion?"is-on":""}" role="switch" aria-checked="${a.reducedMotion?"true":"false"}" aria-label="Giảm hiệu ứng động"></button>
      `})}function vi(t,n=""){const{userSettings:a}=t;return he({label:"Giọng đọc Tiếng Anh",desc:"Áp dụng khi bấm nghe phát âm từ vựng hoặc câu mẫu.",metaExtra:n,controlHtml:`
        <div class="settings-pill-group">
          <button type="button" data-set-tts-accent="en-US" class="settings-pill-btn ${a.ttsAccent==="en-US"?"is-active":""}">Anh - Mỹ</button>
          <button type="button" data-set-tts-accent="en-GB" class="settings-pill-btn ${a.ttsAccent==="en-GB"?"is-active":""}">Anh - Anh</button>
          <div class="settings-tts-actions">
            <button type="button" id="btn-test-tts" class="settings-pill-btn settings-pill-action" title="Nghe thử mẫu">
              ${w.play} <span>Nghe thử</span>
            </button>
            <button type="button" id="btn-stop-test-tts" class="settings-pill-btn" title="Dừng đọc">Dừng</button>
          </div>
        </div>
      `})}function yi(t,n=""){const{userSettings:a}=t,i=Et(a.ttsRate);return he({label:"Tốc độ đọc",desc:"Điều chỉnh tốc độ đọc chậm (0.6x), chuẩn (1.0x) hoặc nhanh (1.6x).",metaExtra:n,controlHtml:`
        <div class="settings-pill-group">
          ${It.map(s=>`
              <button type="button" data-set-tts-rate="${s}" class="settings-pill-btn ${i===s?"is-active":""}">${Nn(s)}</button>
            `).join("")}
        </div>
      `})}function xi(t,n=""){const{userSettings:a}=t;return he({label:"Tự chuyển câu khi chọn đáp án",desc:"Tự động cuộn sang câu tiếp theo ngay sau khi chọn đáp án trắc nghiệm.",metaExtra:n,controlHtml:`
        <button type="button" id="toggle-exam-auto-advance" class="settings-switch ${a.examAutoAdvance?"is-on":""}" role="switch" aria-checked="${a.examAutoAdvance?"true":"false"}" aria-label="Tự chuyển câu khi chọn đáp án"></button>
      `})}function wi(t,n=""){const{userSettings:a}=t;return he({label:"Xác nhận nếu còn câu bỏ trống",desc:"Nhắc kiểm tra lại trước khi nộp bài nếu vẫn còn câu chưa trả lời.",metaExtra:n,controlHtml:`
        <button type="button" id="toggle-exam-confirm-submit" class="settings-switch ${a.examConfirmSubmit?"is-on":""}" role="switch" aria-checked="${a.examConfirmSubmit?"true":"false"}" aria-label="Xác nhận nếu còn câu bỏ trống"></button>
      `})}function ki(t=""){return he({label:"Tệp sao lưu toàn hệ thống (.json)",metaExtra:t,controlHtml:`
        <div class="settings-pill-group">
          <button type="button" id="btn-settings-export-json" class="settings-pill-btn">
            ${w.doc} <span>Xuất .json</span>
          </button>
          <label class="settings-pill-btn">
            ${w.upload} <span>Khôi phục</span>
            <input type="file" id="input-settings-import-json" accept="application/json,.json" class="hidden" />
          </label>
        </div>
      `})}function Si(t=""){const n=!!e.sessionToken;return he({label:"Đồng bộ dữ liệu máy chủ",desc:n?"":"Cần đăng nhập tài khoản lớp học để đồng bộ đám mây.",metaExtra:t,controlHtml:`
        <button type="button" id="btn-settings-sync-now" class="settings-pill-btn" ${n?"":"disabled"}>
          Đồng bộ ngay
        </button>
      `})}function xa(t="",n=!0){return he({label:"Khôi phục cài đặt mặc định",metaExtra:t,controlHtml:`
        <button type="button" ${n?'id="btn-settings-reset-prefs"':""} data-reset-prefs="1" class="settings-pill-btn">
          Đặt lại
        </button>
      `})}function Wr(t){return`
      <div class="settings-detail-stack">
        <div class="settings-group-card">
          ${pi(t)}
          ${hi(t)}
          ${ya(t.userSettings)}
        </div>
      </div>
    `}function Gr(t){return`
      <div class="settings-detail-stack">
        <div class="settings-group-card">
          ${fi(t)}
          ${t.currentUser?gi(t):""}
          ${ya(t.userSettings)}
          ${bi(t)}
        </div>
      </div>
    `}function zr(t){return`
      <div class="settings-detail-stack">
        <div class="settings-group-card">
          ${vi(t)}
          ${yi(t)}
        </div>
      </div>
    `}function Kr(t){return`
      <div class="settings-detail-stack">
        <div class="settings-group-card">
          ${xi(t)}
          ${wi(t)}
        </div>
      </div>
    `}function Jr(t){const{currentUser:n,accountSub:a}=t;if(!n)return`
        <div class="settings-detail-stack">
          <div class="settings-group-card settings-form-card text-center space-y-2.5">
            <div class="text-sm font-extrabold text-ink-navy font-display">Bạn đang ở chế độ Khách</div>
            <p class="text-xs text-ink-muted max-w-sm mx-auto leading-relaxed">
              Đăng nhập tài khoản để xem và chỉnh sửa thông tin cá nhân, ảnh đại diện và mật khẩu.
            </p>
            <div class="pt-1">
              <button type="button" data-settings-goto-login="1" class="btn-cobalt px-4 py-2 rounded-full text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer">
                ${w.login} <span>Đăng nhập tài khoản</span>
              </button>
            </div>
          </div>
        </div>
      `;const i=ba(n)||{name:n.name||"",avatarUrl:n.avatarUrl||"",email:n.email||"",dob:n.dob||"",gender:n.gender||"",province:n.province||"",phone:n.phone||"",facebook:n.facebook||"",school:n.school||"",bio:n.bio||""},s=bt(i.name||n.code||"HS"),r=i.avatarUrl?`<img src="${c(i.avatarUrl)}" alt="Ảnh đại diện của ${c(i.name||a)}" class="profile-avatar-img" />`:`<span class="profile-avatar-initials" aria-hidden="true">${c(s)}</span>`,l=Rr.map(h=>{const f=i.province===h?" selected":"";return`<option value="${c(h)}"${f}>${c(h)}</option>`}).join(""),m=i.gender==="male",d=i.gender==="female",u=i.email||a;return`
      <form id="settings-account-form" class="profile-form-shell" novalidate>
        <div class="profile-hero-block">
          <div class="profile-avatar-row">
            <div id="acc-avatar-preview" class="profile-avatar-circle">
              ${r}
            </div>
            <div class="profile-avatar-actions">
              <input id="acc-avatar-input" type="file" accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp" class="sr-only" />
              <button type="button" id="btn-change-avatar" class="profile-avatar-btn cursor-pointer">
                ${w.image}
                <span>Đổi ảnh đại diện</span>
                ${w.chevronRight}
              </button>
              <p class="profile-avatar-hint">JPG, PNG, WEBP — tối đa 5MB.</p>
            </div>
          </div>

          <div class="profile-identity">
            <div id="acc-profile-hero-name" class="profile-display-name">${c(i.name||a)}</div>
            <div id="acc-profile-hero-sub" class="profile-display-sub">${c(u)}</div>
          </div>
        </div>

        <div id="acc-form-feedback" class="hidden text-xs font-semibold px-3 py-2.5 rounded-xl border" role="alert"></div>

        <div class="profile-fields-card">
          <div class="profile-field">
            <label for="acc-display-name" class="profile-label">Họ và tên</label>
            <input id="acc-display-name" type="text" required value="${c(i.name)}" placeholder="Nhập họ và tên" class="profile-input" />
          </div>

          <div class="profile-field">
            <label for="acc-email" class="profile-label">Email</label>
            <input id="acc-email" type="email" value="${c(i.email)}" placeholder="Nhập địa chỉ email" class="profile-input" />
          </div>

          <div class="profile-field">
            <label for="acc-dob" class="profile-label">Ngày sinh</label>
            <div class="profile-date-wrap">
              <input id="acc-dob" type="date" value="${c(i.dob)}" aria-label="Ngày sinh" class="profile-input profile-date-input" />
              <button type="button" id="btn-acc-dob-picker" class="profile-date-icon" aria-label="Chọn ngày sinh" tabindex="-1">
                ${w.calendar}
              </button>
            </div>
          </div>

          <div class="profile-field">
            <span id="acc-gender-label" class="profile-label">Giới tính</span>
            <div class="profile-radio-group" role="radiogroup" aria-labelledby="acc-gender-label">
              <label for="acc-gender-male" class="profile-radio-option">
                <input id="acc-gender-male" type="radio" name="acc-gender" value="male" class="sr-only" ${m?"checked":""} />
                <span class="profile-radio-circle" aria-hidden="true"></span>
                <span class="profile-radio-text">Nam</span>
              </label>
              <label for="acc-gender-female" class="profile-radio-option">
                <input id="acc-gender-female" type="radio" name="acc-gender" value="female" class="sr-only" ${d?"checked":""} />
                <span class="profile-radio-circle" aria-hidden="true"></span>
                <span class="profile-radio-text">Nữ</span>
              </label>
            </div>
          </div>

          <div class="profile-field">
            <label for="acc-province" class="profile-label">Tỉnh/ Thành phố</label>
            <div class="profile-select-wrap">
              <select id="acc-province" class="profile-select">
                <option value="">Chọn tỉnh/ thành phố</option>
                ${l}
              </select>
              <span class="profile-select-chevron" aria-hidden="true">${w.chevronRight}</span>
            </div>
          </div>

          <div class="profile-field">
            <label for="acc-phone" class="profile-label">Số điện thoại</label>
            <input id="acc-phone" type="tel" value="${c(i.phone)}" placeholder="Nhập số điện thoại" class="profile-input" />
          </div>

          <div class="profile-field">
            <label for="acc-facebook" class="profile-label">Facebook</label>
            <input id="acc-facebook" type="text" value="${c(i.facebook)}" placeholder="facebook.com/..." class="profile-input" />
          </div>

          <div class="profile-field">
            <label for="acc-school" class="profile-label">Trường học</label>
            <input id="acc-school" type="text" value="${c(i.school)}" placeholder="Nhập trường học" class="profile-input" />
          </div>

          <div class="profile-field">
            <label for="acc-bio" class="profile-label">Giới thiệu bản thân</label>
            <textarea id="acc-bio" rows="4" maxlength="500" placeholder="Viết vài dòng giới thiệu bản thân" class="profile-textarea">${c(i.bio)}</textarea>
          </div>
        </div>

        <details class="profile-pw-details">
          <summary class="profile-pw-summary">
            <span>Đổi mật khẩu (không bắt buộc)</span>
            <span class="profile-pw-chevron" aria-hidden="true">${w.chevronRight}</span>
          </summary>
          <div class="profile-pw-body">
            <div class="profile-field">
              <label for="acc-current-password" class="profile-label">Mật khẩu hiện tại</label>
              <input id="acc-current-password" type="password" autocomplete="current-password" placeholder="Nhập mật khẩu hiện tại" class="profile-input" />
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div class="profile-field">
                <label for="acc-new-password" class="profile-label">Mật khẩu mới</label>
                <input id="acc-new-password" type="password" autocomplete="new-password" placeholder="Tối thiểu 4 ký tự" class="profile-input" />
              </div>
              <div class="profile-field">
                <label for="acc-confirm-password" class="profile-label">Xác nhận mật khẩu mới</label>
                <input id="acc-confirm-password" type="password" autocomplete="new-password" placeholder="Nhập lại mật khẩu mới" class="profile-input" />
              </div>
            </div>
          </div>
        </details>

        <div class="profile-save-bar">
          <button type="submit" id="btn-save-account" class="btn-cobalt profile-save-btn cursor-pointer">
            Lưu thay đổi
          </button>
        </div>
      </form>
    `}function Zr(t){if(!t.isTeacherOwner||!e.data)return $i(t);const n=e.data.classInfo||{},a=_e();return`
      <div class="settings-detail-stack">
        <div class="settings-group-card">
          ${he({label:"Danh sách lớp đang dạy",controlHtml:`<span class="settings-badge">${c(a.join(", ")||"Chưa có lớp")}</span>`})}
        </div>

        <div class="settings-group-label">Thông tin khóa học &amp; Lịch giảng</div>
        <form id="settings-class-info-form" class="settings-group-card settings-form-card space-y-3">
          <div class="grid grid-cols-1 gap-2.5">
            <div>
              <label for="sys-class-name" class="block text-xs font-bold text-ink-navy mb-1">Tên hệ thống / Khóa học chính</label>
              <input id="sys-class-name" type="text" required value="${c(n.className||"Lớp Tiếng Anh THPT - Cô Mai Huỳnh")}" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-sky-500" />
            </div>
            <div>
              <label for="sys-class-schedule" class="block text-xs font-bold text-ink-navy mb-1">Lịch học &amp; Ghi chú chung</label>
              <input id="sys-class-schedule" type="text" value="${c(n.schedule||"")}" placeholder="VD: Thứ 2 - 4 - 6 (18:00 - 19:30)" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-sky-500" />
            </div>
          </div>
          <div class="flex justify-end">
            <button type="submit" class="btn-cobalt px-4 py-2 text-xs font-bold cursor-pointer">Lưu thông tin lớp học</button>
          </div>
        </form>
      </div>
    `}function $i(t){return`
      <div class="settings-detail-stack">
        ${t.isTeacherOwner&&e.data?`
        <div class="settings-group-label">Sao lưu dữ liệu</div>
        <div class="settings-group-card">
          ${ki()}
        </div>
      `:""}

        <div class="settings-group-label">Đồng bộ &amp; Mặc định</div>
        <div class="settings-group-card">
          ${Si()}
          ${xa("",!0)}
        </div>
      </div>
    `}function Xr(){return`
      <div class="settings-detail-stack">
        <div class="settings-group-label">Mẹo sử dụng nhanh</div>
        <div class="settings-group-card">
          ${he({label:"Đổi màu &amp; Chế độ nền",desc:"Chuyển Nền sáng / Nền tối và chọn gam màu Xanh Đại Dương, Ngọc Lục Bảo hoặc Hồng Ngọc dịu mắt."})}
          ${he({label:"Luyện nghe &amp; Phòng thi",desc:"Tùy chỉnh giọng đọc Anh-Mỹ / Anh-Anh, tốc độ phát và bật tự chuyển câu khi làm trắc nghiệm."})}
          ${he({label:"Hỗ trợ tài khoản lớp học",desc:'Khi cần thêm email vào lớp, xin mã tham gia hoặc đổi thông tin học sinh, hãy nhắn trực tiếp Cô Mai Huỳnh qua email <a href="mailto:huynhmai.edu@gmail.com" class="font-bold underline" style="color: var(--color-accent);">huynhmai.edu@gmail.com</a> để được hỗ trợ.'})}
        </div>

        <div class="settings-group-label">Khôi phục nhanh</div>
        <div class="settings-group-card">
          ${xa("",!1)}
        </div>
      </div>
    `}function Qr(){return`
      <div class="settings-detail-stack settings-legal-content">
        <div class="settings-group-label">Chính sách bảo mật &amp; Bảo vệ thông tin</div>
        <div class="settings-group-card">
          <div class="p-4 space-y-2.5 text-xs sm:text-sm leading-relaxed text-ink-navy">
            <p class="settings-legal-meta">Cập nhật lần cuối: 22/11/2026 · Áp dụng cho trang web <b>msmaihuynhenglish.com</b>.</p>
            <p><b>1. Thông tin cần thiết cho việc học:</b> Trang web chỉ lưu các thông tin cơ bản để nhận diện học sinh trong lớp Tiếng Anh Cô Mai Huỳnh, gồm: họ tên, lớp học, địa chỉ email Google dùng để vào lớp, ảnh đại diện (nếu em tự chọn), điểm số bài làm và tiến độ học tập.</p>
            <p><b>2. Bảo mật &amp; Quyền riêng tư:</b> Toàn bộ kết quả học tập được lưu trữ an toàn và phân quyền rõ ràng theo vai trò Giáo viên / Học sinh. Chỉ cô Mai và chính em mới xem được thông tin, bài làm của em.</p>
            <p><b>3. Ghi nhớ tùy chọn trên máy:</b> Nếu em chọn <b>Chấp nhận</b> cookie/bộ nhớ trình duyệt, trang web sẽ lưu cài đặt giao diện (Sáng/Tối, gam màu, cỡ chữ) và tốc độ đọc trên máy. Nếu em chọn <b>Từ chối</b>, các tùy chọn này chỉ giữ tạm thời trong phiên hiện tại và không ghi vào <code>localStorage</code>.</p>
            <p><b>4. Quyền của học sinh &amp; phụ huynh:</b> Học sinh và phụ huynh có thể liên hệ trực tiếp Cô Mai Huỳnh qua email <a href="mailto:huynhmai.edu@gmail.com" class="font-bold underline" style="color: var(--color-accent);">huynhmai.edu@gmail.com</a> bất cứ lúc nào để kiểm tra, chỉnh sửa hoặc xóa thông tin học tập của mình.</p>
          </div>
        </div>

        <div class="settings-group-label">Điều khoản sử dụng</div>
        <div class="settings-group-card">
          <div class="p-4 space-y-2.5 text-xs sm:text-sm leading-relaxed text-ink-navy">
            <p><b>1. Phạm vi phục vụ:</b> Cung cấp tài liệu học tập, bài giảng, khóa học và đề luyện tập trực tuyến dành riêng cho học sinh lớp Tiếng Anh Cô Mai Huỳnh.</p>
            <p><b>2. Quy tắc học tập:</b> Học sinh sử dụng đúng tài khoản Google đã đăng ký với cô Mai để vào lớp; không chia sẻ tài khoản cho người ngoài, không sao chép hoặc phát tán đề thi khi chưa được cô cho phép.</p>
            <p><b>3. Bản quyền nội dung:</b> Tài liệu, bài giảng và bộ đề trên trang web thuộc quyền quản lý của lớp học Cô Mai Huỳnh.</p>
          </div>
        </div>
      </div>
    `}function Yr(t){return[{id:"colorMode",section:"appearance",sectionLabel:pe.appearance,keywords:"che do nen sang toi dark light mode giao dien mau sac",visible:!0,render:a=>pi(a)},{id:"theme",section:"appearance",sectionLabel:pe.appearance,keywords:"gam mau chu dao theme cobalt emerald crimson xanh dai duong ngoc luc bao hong ngoc",visible:!0,render:a=>hi(a)},{id:"fontScale",section:"display",sectionLabel:pe.display,keywords:"co chu hien thi font scale zoom kich thuoc 100 106 112 lon nho",visible:!0,render:a=>fi(a)},{id:"sidebarDefault",section:"display",sectionLabel:pe.display,keywords:"thanh menu trai sidebar thu gon mo rong bo cuc",visible:!!t.currentUser,render:a=>gi(a)},{id:"workspaceBg",section:"appearance",sectionLabel:pe.appearance,keywords:"nen doi co anh mac dinh giao dien workspace trong lop hoc solid image",visible:!0,render:a=>ya(a.userSettings)},{id:"reducedMotion",section:"display",sectionLabel:pe.display,keywords:"giam hieu ung dong chuyen dong animation reduced motion",visible:!0,render:a=>bi(a)},{id:"ttsAccent",section:"audio",sectionLabel:pe.audio,keywords:"giong doc tieng anh anh my anh anh nghe thu dung phat am tts audio en-us en-gb",visible:!0,render:a=>vi(a)},{id:"ttsRate",section:"audio",sectionLabel:pe.audio,keywords:"toc do doc am thanh giong noi speed rate 0.6 0.8 1.0 1.3 1.6",visible:!0,render:a=>yi(a)},{id:"examAutoAdvance",section:"exam",sectionLabel:pe.exam,keywords:"tu chuyen cau khi chon dap an phong thi trac nghiem luyen de auto advance",visible:!!t.currentUser,render:a=>xi(a)},{id:"examConfirmSubmit",section:"exam",sectionLabel:pe.exam,keywords:"xac nhan neu con cau bo trong nop bai phong thi canh bao",visible:!!t.currentUser,render:a=>wi(a)},{id:"accountProfile",section:"account",sectionLabel:pe.account,keywords:"thong tin ca nhan anh dai dien avatar ho ten email ngay sinh gioi tinh tinh thanh pho so dien thoai facebook truong hoc gioi thieu ban than ho so mat khau password",visible:!!t.currentUser,render:()=>`
          <button type="button" data-jump-section="account" class="settings-search-jump">
            <span class="settings-option-text">
              <span class="settings-option-label">Thông tin cá nhân &amp; Đổi mật khẩu</span>
              <span class="settings-option-desc">Cập nhật ảnh đại diện, thông tin cá nhân, giới thiệu và mật khẩu.</span>
            </span>
            <span class="settings-row-chevron" aria-hidden="true">${w.chevronRight}</span>
          </button>
        `},{id:"classInfo",section:"classinfo",sectionLabel:pe.classinfo,keywords:"lop hoc lich giang ten he thong khoa hoc ghi chu giao vien",visible:!!(t.isTeacherOwner&&e.data),render:()=>`
          <button type="button" data-jump-section="classinfo" class="settings-search-jump">
            <span class="settings-option-text">
              <span class="settings-option-label">Thông tin lớp học &amp; Lịch giảng</span>
              <span class="settings-option-desc">Chỉnh tên khóa học và ghi chú lịch học hiển thị cho lớp.</span>
            </span>
            <span class="settings-row-chevron" aria-hidden="true">${w.chevronRight}</span>
          </button>
        `},{id:"backupJson",section:"data",sectionLabel:pe.data,keywords:"tep sao luu toan he thong xuat khoi phuc json backup restore du lieu",visible:!!(t.isTeacherOwner&&e.data),render:()=>ki()},{id:"syncNow",section:"data",sectionLabel:pe.data,keywords:"dong bo du lieu may chu sync ngay cap nhat server",visible:!0,render:()=>Si()},{id:"resetPrefs",section:"data",sectionLabel:pe.data,keywords:"khoi phuc cai dat mac dinh dat lai reset",visible:!0,render:()=>xa("",!0)},{id:"guideHelp",section:"guide",sectionLabel:pe.guide,keywords:"huong dan tro giup bao loi ho tro meo su dung",visible:!0,render:()=>`
          <button type="button" data-jump-section="guide" class="settings-search-jump">
            <span class="settings-option-text">
              <span class="settings-option-label">Hướng dẫn &amp; Trợ giúp</span>
              <span class="settings-option-desc">Xem mẹo dùng nhanh và thông tin liên hệ hỗ trợ tài khoản.</span>
            </span>
            <span class="settings-row-chevron" aria-hidden="true">${w.chevronRight}</span>
          </button>
        `}].filter(a=>a.visible)}function eo(t,n){const i=mi(n).split(/\s+/).filter(Boolean),r=Yr(t).filter(d=>{if(i.length===0)return!0;const u=mi(`${d.sectionLabel} ${d.keywords}`);return i.every(h=>u.includes(h))});if(r.length===0)return`
        <div class="settings-detail-stack">
          <div class="settings-group-card">
            <div class="settings-empty-state">
              <div class="text-sm font-bold text-ink-navy mb-1">Không tìm thấy cài đặt phù hợp</div>
              <p class="text-xs text-ink-muted">Thử từ khóa khác như: nền tối, màu sắc, cỡ chữ, giọng đọc, mật khẩu, đồng bộ...</p>
            </div>
          </div>
        </div>
      `;const l=[],m=new Map;return r.forEach(d=>{if(!m.has(d.section)){const u={section:d.section,sectionLabel:d.sectionLabel,items:[]};m.set(d.section,u),l.push(u)}m.get(d.section).items.push(d)}),`
      <div class="settings-detail-stack">
        <div class="settings-group-label">Tìm thấy ${r.length} mục</div>
        ${l.map(d=>`
            <div class="settings-search-meta">${c(d.sectionLabel)}</div>
            <div class="settings-group-card">
              ${d.items.map(u=>u.render(t)).join("")}
            </div>
          `).join("")}
      </div>
    `}function to(t){const{isTeacherOwner:n,currentUser:a,accountName:i,accountSub:s,colorModeLabel:r,themeShortLabel:l,fontScaleLabel:m,accentLabel:d,userSettings:u,examSummary:h}=t,f=ba(a),y=f?.avatarUrl?`<img src="${c(f.avatarUrl)}" alt="" class="settings-menu-avatar" />`:w.userOutline,b=a?`${f?.name||i} · ${f?.email||s}`:"Chế độ Khách · Chưa đăng nhập",x=[];return a&&x.push({id:"account",title:"Thông tin cá nhân",sub:b,subClass:"settings-row-sub-email",value:"",icon:y}),x.push({id:"appearance",title:"Giao diện & Màu sắc",sub:"",value:`${r} · ${l}`,icon:w.palette},{id:"display",title:"Hiển thị & Bố cục",sub:"",value:m,icon:w.sliders},{id:"audio",title:"Âm thanh & Giọng đọc",sub:"",value:`${d} · ${Nn(Et(u.ttsRate))}`,icon:w.volume}),a&&x.push({id:"exam",title:"Phòng thi Trắc nghiệm",sub:"",value:h,icon:w.exam}),n&&e.data&&x.push({id:"classinfo",title:"Lớp học & Lịch giảng",sub:"",value:`${_e().length} lớp`,icon:w.users}),x.push({id:"data",title:"Sao lưu & Đồng bộ",sub:"",value:e.sessionToken?"Kết nối":"Ngoại tuyến",icon:w.database},{id:"legal",title:"Chính sách & Điều khoản",sub:"",value:"",icon:w.lock},{id:"guide",title:"Hướng dẫn & Trợ giúp",sub:"",value:"",icon:w.helpCircle,accentLink:!0}),x}function wa(t){const n=!!(e.settingsSearch||"").trim();return to(t).map(a=>{const i=!n&&e.settingsSection===a.id;return`
          <button
            type="button"
            data-settings-section="${a.id}"
            class="settings-menu-row ${i?"is-active":""} ${a.accentLink?"is-accent-link":""}"
            aria-current="${i?"page":"false"}"
          >
            <span class="settings-row-icon" aria-hidden="true">${a.icon}</span>
            <span class="settings-row-main">
              <span class="settings-row-title">${c(a.title)}</span>
              ${a.sub?`<span class="settings-row-sub ${a.subClass||""}">${c(a.sub)}</span>`:""}
            </span>
            ${a.value?`<span class="settings-row-value">${c(a.value)}</span>`:""}
            <span class="settings-row-chevron" aria-hidden="true">${w.chevronRight}</span>
          </button>
        `}).join("")}function no(t){const n=e.settingsSearch||"",a=!!n.trim(),i=t.currentUser?`<button type="button" id="btn-settings-logout" class="settings-logout-card">${w.logout}<span>Đăng xuất</span></button>`:`<button type="button" id="btn-settings-goto-login" class="settings-logout-card settings-login-card">${w.login}<span>Đăng nhập tài khoản</span></button>`;return`
      <aside id="settings-nav-pane" class="settings-nav-pane" aria-label="Danh mục cài đặt">
        <div class="settings-search-wrap">
          <div class="settings-search-pill">
            <span class="settings-search-icon" aria-hidden="true">${w.search}</span>
            <input
              id="settings-search-input"
              class="settings-search-input"
              type="search"
              value="${c(n)}"
              placeholder="Tìm trong cài đặt"
              autocomplete="off"
              aria-label="Tìm trong cài đặt"
            />
            <button
              type="button"
              id="btn-settings-search-clear"
              class="settings-search-clear ${a?"":"hidden"}"
              aria-label="Xóa từ khóa tìm kiếm"
            >✕</button>
          </div>
        </div>
        <div id="settings-menu-card" class="settings-menu-card" role="navigation" aria-label="Nhóm cài đặt">
          ${wa(t)}
        </div>
        ${i}
      </aside>
    `}function ka(t){const n=(e.settingsSearch||"").trim(),a=n.length>0,i=Lt(e.settingsSection,t.isTeacherOwner)||"appearance",s=a?"Kết quả tìm kiếm":pe[i]||"Cài đặt";let r="";return a?r=eo(t,n):i==="account"?r=Jr(t):i==="display"?r=Gr(t):i==="audio"?r=zr(t):i==="exam"?r=Kr(t):i==="classinfo"?r=Zr(t):i==="data"?r=$i(t):i==="legal"?r=Qr():i==="guide"?r=Xr():r=Wr(t),`
      <div class="settings-subpage-bar">
        <button type="button" id="btn-settings-back" class="settings-back-btn" aria-label="Quay lại danh sách cài đặt">
          ${w.backArrow}
        </button>
        <h4 class="settings-subpage-title">${c(s)}</h4>
      </div>
      ${r}
    `}function Sa(){const t=document.getElementById("settings-shell"),n=document.getElementById("settings-detail-pane");if(!t||!n)return;const a=va(),i=!!(e.settingsSearch||"").trim();t.classList.toggle("is-searching",i);const s=document.getElementById("btn-settings-search-clear");s&&s.classList.toggle("hidden",!i);const r=document.getElementById("settings-menu-card");r&&(r.innerHTML=wa(a),$a()),n.innerHTML=ka(a),Ca(a)}function le(){const t=document.getElementById("settings-shell"),n=document.getElementById("settings-detail-pane");if(!t||!n){Qe(null,{preserveUi:!0});return}const a=va(),i=Lt(e.settingsSection,a.isTeacherOwner)||"appearance";e.settingsSection=i;const s=!!(e.settingsSearch||"").trim(),r=e.settingsMobileView==="detail";t.classList.toggle("is-mobile-list",!r),t.classList.toggle("is-mobile-detail",r),t.classList.toggle("is-searching",s);const l=document.getElementById("btn-settings-search-clear");l&&l.classList.toggle("hidden",!s);const m=document.getElementById("settings-menu-card");m&&(m.innerHTML=wa(a),$a()),n.innerHTML=ka(a),n.scrollTop=0,Ca(a)}function ao(){const t=document.getElementById("settings-search-input");t&&(t.addEventListener("input",()=>{e.settingsSearch=t.value||"",Sa()}),t.addEventListener("keydown",s=>{s.key==="Escape"&&e.settingsSearch&&(s.stopPropagation(),e.settingsSearch="",t.value="",Sa())}));const n=document.getElementById("btn-settings-search-clear");n&&n.addEventListener("click",()=>{e.settingsSearch="",t&&(t.value="",t.focus()),Sa()});const a=document.getElementById("btn-settings-goto-login");a&&a.addEventListener("click",()=>{ie(),Za()});const i=document.getElementById("btn-settings-logout");i&&i.addEventListener("click",()=>{Ae({title:"Đăng xuất khỏi tài khoản?",message:"Em có chắc muốn đăng xuất khỏi phiên học hiện tại không?",confirmLabel:"Đăng xuất",danger:!0,onConfirm:async()=>{ie(),await os()},onCancel:()=>Qe(e.settingsSection||"account")})})}function $a(){document.querySelectorAll("#settings-menu-card [data-settings-section]").forEach(t=>{t.addEventListener("click",()=>{const n=t.getAttribute("data-settings-section"),a=Lt(n,Xe());if(a){if(e.settingsSearch){e.settingsSearch="";const i=document.getElementById("settings-search-input");i&&(i.value="")}e.settingsSection=a,e.settingsMobileView="detail",le()}})})}function io(t,{onConfirm:n,onError:a}={}){const i=new FileReader;i.onerror=()=>{typeof a=="function"&&a("Không thể đọc tệp ảnh từ thiết bị.")},i.onload=()=>{const s=String(i.result||"");if(!s.startsWith("data:image/")){typeof a=="function"&&a("Chỉ hỗ trợ ảnh định dạng JPG, PNG hoặc WEBP.");return}const r=document.getElementById("avatar-crop-overlay");r&&r.remove();const l=document.createElement("div");l.id="avatar-crop-overlay",l.className="avatar-crop-overlay",l.setAttribute("role","dialog"),l.setAttribute("aria-modal","true"),l.setAttribute("aria-label","Cập nhật ảnh đại diện"),l.innerHTML=`
        <header class="avatar-crop-header">
          <button type="button" id="btn-avatar-crop-cancel" class="avatar-crop-top-btn cursor-pointer" aria-label="Quay lại">
            ${w.backArrow}
          </button>
          <h3 class="avatar-crop-title">Cập nhật ảnh đại diện</h3>
          <button type="button" id="btn-avatar-crop-top-ok" class="avatar-crop-top-btn cursor-pointer" aria-label="Xác nhận ảnh đại diện" title="Xác nhận">
            ${w.check}
          </button>
        </header>
        <div class="avatar-crop-subbar">Bạn có thể di chuyển hoặc zoom ảnh</div>
        <div class="avatar-crop-body">
          <div id="avatar-crop-stage" class="avatar-crop-stage">
            <img id="avatar-crop-img" src="${s}" alt="Xem trước ảnh đại diện" class="avatar-crop-img" draggable="false" />
            <div class="avatar-crop-mask" aria-hidden="true"></div>
          </div>
        </div>
        <footer class="avatar-crop-footer">
          <div class="avatar-crop-zoom-row">
            <button type="button" id="btn-avatar-zoom-out" class="avatar-crop-zoom-btn cursor-pointer" aria-label="Thu nhỏ">−</button>
            <input id="avatar-crop-zoom" type="range" min="1" max="3" step="0.02" value="1" class="avatar-crop-slider" aria-label="Phóng to hoặc thu nhỏ ảnh" />
            <button type="button" id="btn-avatar-zoom-in" class="avatar-crop-zoom-btn cursor-pointer" aria-label="Phóng to">+</button>
          </div>
          <div class="avatar-crop-actions">
            <button type="button" id="btn-avatar-crop-cancel-bottom" class="avatar-crop-cancel-btn cursor-pointer">Hủy</button>
            <button type="button" id="btn-avatar-crop-confirm" class="btn-cobalt avatar-crop-confirm-btn cursor-pointer">Lưu ảnh đại diện</button>
          </div>
        </footer>
      `,document.body.appendChild(l);const m=document.getElementById("avatar-crop-stage"),d=document.getElementById("avatar-crop-img"),u=document.getElementById("avatar-crop-zoom"),h=document.getElementById("btn-avatar-crop-confirm"),f=document.getElementById("btn-avatar-crop-top-ok"),y=document.getElementById("btn-avatar-crop-cancel"),b=document.getElementById("btn-avatar-crop-cancel-bottom"),x=document.getElementById("btn-avatar-zoom-out"),E=document.getElementById("btn-avatar-zoom-in");let _=1,D=0,L=0,M=!1,B=0,g=0,S=0,T=0;const C=()=>{const G=m&&m.clientWidth||300,q=d?.naturalWidth||1,j=d?.naturalHeight||1,O=Math.max(G/q,G/j)*_,P=q*O,R=j*O,z=Math.max(0,(P-G)/2),ne=Math.max(0,(R-G)/2);return{s:G,w:q,h:j,scale:O,dispW:P,dispH:R,maxOffX:z,maxOffY:ne}},A=()=>{if(!d)return;const{dispW:G,dispH:q,maxOffX:j,maxOffY:H}=C();D=Math.max(-j,Math.min(j,D)),L=Math.max(-H,Math.min(H,L)),d.style.width=`${G}px`,d.style.height=`${q}px`,d.style.transform=`translate(calc(-50% + ${D}px), calc(-50% + ${L}px))`};if(d.complete&&d.naturalWidth>0?A():d.onload=A,u&&u.addEventListener("input",()=>{_=Math.max(1,Math.min(3,parseFloat(u.value)||1)),A()}),x&&u&&x.addEventListener("click",()=>{_=Math.max(1,Number((_-.2).toFixed(2))),u.value=String(_),A()}),E&&u&&E.addEventListener("click",()=>{_=Math.min(3,Number((_+.2).toFixed(2))),u.value=String(_),A()}),m){m.addEventListener("pointerdown",q=>{M=!0,B=q.clientX,g=q.clientY,S=D,T=L;try{m.setPointerCapture(q.pointerId)}catch{}}),m.addEventListener("pointermove",q=>{M&&(D=S+(q.clientX-B),L=T+(q.clientY-g),A())});const G=()=>{M=!1};m.addEventListener("pointerup",G),m.addEventListener("pointercancel",G)}const F=()=>l.remove();y&&y.addEventListener("click",F),b&&b.addEventListener("click",F);const V=async()=>{if(!d||!d.naturalWidth)return;const{s:G,scale:q,dispW:j,dispH:H}=C(),O=(j-G)/2-D,P=(H-G)/2-L,R=Math.max(0,O/q),z=Math.max(0,P/q),ne=Math.min(d.naturalWidth-R,G/q),Q=Math.min(d.naturalHeight-z,G/q),se=document.createElement("canvas");se.width=512,se.height=512,se.getContext("2d").drawImage(d,R,z,ne,Q,0,0,512,512);const de=se.toDataURL("image/png");h&&(h.disabled=!0,h.textContent="Đang tải ảnh..."),f&&(f.disabled=!0);try{typeof n=="function"&&await n(de,"avatar.png"),F()}catch(ue){h&&(h.disabled=!1,h.textContent="Lưu ảnh đại diện"),f&&(f.disabled=!1),typeof a=="function"&&a(ue?.message||"Không thể tải ảnh đại diện lên.")}};h&&h.addEventListener("click",V),f&&f.addEventListener("click",V)},i.readAsDataURL(t)}function Ca(t){const{isTeacherOwner:n}=t,a=document.getElementById("settings-detail-pane");if(!a)return;const i=document.getElementById("btn-settings-back");i&&i.addEventListener("click",()=>{if((e.settingsSearch||"").trim()){e.settingsSearch="";const g=document.getElementById("settings-search-input");g&&(g.value="")}e.settingsMobileView="list",le()}),a.querySelectorAll("[data-jump-section]").forEach(g=>{g.addEventListener("click",()=>{const S=Lt(g.getAttribute("data-jump-section"),Xe());if(!S)return;e.settingsSearch="";const T=document.getElementById("settings-search-input");T&&(T.value=""),e.settingsSection=S,e.settingsMobileView="detail",le()})}),a.querySelectorAll("[data-settings-goto-login]").forEach(g=>{g.addEventListener("click",()=>{ie(),Za()})}),a.querySelectorAll("[data-choose-theme]").forEach(g=>{g.addEventListener("click",()=>{const S=g.getAttribute("data-choose-theme");S&&ui(S,{reopenModal:!0})})}),a.querySelectorAll("[data-save-class-default]").forEach(g=>{g.addEventListener("click",async()=>{if(!n||!e.data)return;const S=g.getAttribute("data-save-class-default");if(!be(S))return;if(g.disabled=!0,e.data.classInfo=e.data.classInfo||{},e.data.classInfo.defaultTheme=S,await Ee()){const C=ct.find(A=>A.id===S);U(`Đã đặt "${C?C.name:S}" làm gam màu mặc định cho cả lớp.`,"success"),le()}else g.disabled=!1})}),a.querySelectorAll("[data-set-color-mode]").forEach(g=>{g.addEventListener("click",()=>{const S=g.getAttribute("data-set-color-mode")==="dark"?"dark":"light";Ce({colorMode:S}),I(),U(S==="dark"?"Đã bật giao diện Nền tối dịu mắt.":"Đã chuyển về giao diện Nền sáng.","success"),le()})}),a.querySelectorAll("[data-set-font-scale]").forEach(g=>{g.addEventListener("click",()=>{const S=g.getAttribute("data-set-font-scale");Ce({fontScale:S}),U("Đã cập nhật cỡ chữ hiển thị.","success"),le()})}),a.querySelectorAll("[data-set-sidebar-default]").forEach(g=>{g.addEventListener("click",()=>{const S=g.getAttribute("data-set-sidebar-default")==="1";Ce({sidebarDefaultExpanded:S}),e.sidebarExpanded=S,I(),U(S?"Đã chuyển thanh điều hướng sang chế độ Mở rộng.":"Đã thu gọn thanh điều hướng.","info"),le()})});const s=document.getElementById("toggle-workspace-bg");s&&s.addEventListener("click",()=>{const g=oe().workspaceBgEnabled===!1;Ce({workspaceBgEnabled:g}),U(g?"Đã bật nền ảnh trong lớp học":"Đã tắt nền ảnh — dùng nền màu trơn mặc định","info"),le()});const r=document.getElementById("toggle-reduced-motion");r&&r.addEventListener("click",()=>{const g=!oe().reducedMotion;Ce({reducedMotion:g}),U(g?"Đã bật chế độ giảm chuyển động.":"Đã bật lại đầy đủ hiệu ứng chuyển động.","info"),le()}),a.querySelectorAll("[data-set-tts-accent]").forEach(g=>{g.addEventListener("click",()=>{const S=g.getAttribute("data-set-tts-accent")==="en-GB"?"en-GB":"en-US",T=!!(k.speechSynthesis?.speaking||e.speechState.playing);Ce({ttsAccent:S}),U(`Đã chọn giọng đọc ${S==="en-GB"?"Anh - Anh":"Anh - Mỹ"}.`,"success"),le(),T&&Bt(e.speechState.lastText||"Welcome to Ms. Mai Huynh English class. Listen carefully and choose the best answer.")})}),a.querySelectorAll("[data-set-tts-rate]").forEach(g=>{g.addEventListener("click",()=>{const S=Et(g.getAttribute("data-set-tts-rate")),T=!!(k.speechSynthesis?.speaking||e.speechState.playing);Ce({ttsRate:S}),so(S),U(`Đã chỉnh tốc độ đọc ${Nn(S)}.`,"success"),le(),T&&Bt(e.speechState.lastText||"Welcome to Ms. Mai Huynh English class. Listen carefully and choose the best answer.",S)})});const l=document.getElementById("btn-test-tts");l&&l.addEventListener("click",()=>{Bt("Welcome to Ms. Mai Huynh English class. Listen carefully and choose the best answer.")});const m=document.getElementById("btn-stop-test-tts");m&&m.addEventListener("click",pt);const d=document.getElementById("toggle-exam-auto-advance");d&&d.addEventListener("click",()=>{const g=!oe().examAutoAdvance;Ce({examAutoAdvance:g}),U(g?"Đã bật tự động cuộn câu tiếp theo.":"Đã tắt tự động cuộn câu.","info"),le()});const u=document.getElementById("toggle-exam-confirm-submit");u&&u.addEventListener("click",()=>{const g=!oe().examConfirmSubmit;Ce({examConfirmSubmit:g}),U(g?"Đã bật cảnh báo câu bỏ trống khi nộp bài.":"Đã tắt cảnh báo câu bỏ trống.","info"),le()});const h=g=>{if(!g||!e.currentUser)return;const S=["name","avatarUrl","email","dob","gender","province","phone","facebook","school","bio"];S.forEach(A=>{Object.prototype.hasOwnProperty.call(g,A)&&(e.currentUser[A]=g[A])});const T=String(e.currentUser.code||"").trim().toUpperCase();let C=null;e.currentUser.role==="teacher"&&e.data?((!e.data.teacherAccount||typeof e.data.teacherAccount!="object")&&(e.data.teacherAccount={}),C=e.data.teacherAccount):Array.isArray(e.data?.students)&&(C=e.data.students.find(A=>String(A.code||"").trim().toUpperCase()===T)||null),C&&S.forEach(A=>{Object.prototype.hasOwnProperty.call(g,A)&&(C[A]=g[A])})},f=(g,S)=>{const T=document.getElementById("acc-form-feedback");T&&(T.textContent=g,T.className=`text-xs font-semibold px-3 py-2.5 rounded-xl border ${S?"bg-rose-50 text-rose-700 border-rose-200":"bg-emerald-50 text-emerald-700 border-emerald-200"}`)},y=document.getElementById("btn-acc-dob-picker"),b=document.getElementById("acc-dob");y&&b&&y.addEventListener("click",()=>{if(typeof b.showPicker=="function")try{b.showPicker();return}catch{}b.focus()});const x=document.getElementById("btn-change-avatar"),E=document.getElementById("acc-avatar-input");x&&E&&(x.addEventListener("click",()=>{E.click()}),E.addEventListener("change",()=>{const g=E.files?.[0];if(!g)return;const S=new Set(["image/jpeg","image/png","image/webp"]),T=ve(g.name);if(!new Set([".jpg",".jpeg",".png",".webp"]).has(T)&&!S.has(g.type)){f("Chỉ hỗ trợ ảnh định dạng JPG, PNG hoặc WEBP.",!0),E.value="";return}if(g.size>5*1024*1024){f("Ảnh đại diện vượt quá giới hạn tối đa 5MB.",!0),E.value="";return}io(g,{onError:A=>{f(A,!0),E.value=""},onConfirm:async(A,F)=>{const V=x.querySelector("span"),G=V?V.textContent:"Đổi ảnh đại diện";x.disabled=!0,V&&(V.textContent="Đang tải ảnh...");try{const q=await fetch("/api/account/avatar",{method:"POST",headers:ye({"Content-Type":"application/json"}),body:JSON.stringify({filename:F||"avatar.png",dataUrl:A})}),j=await q.json();if(!q.ok||!j.ok)throw new Error(j.error||"Không thể tải ảnh đại diện lên.");const H=j.user||{avatarUrl:j.url};h(H);const O=document.getElementById("acc-avatar-preview");O&&(H.avatarUrl||j.url)&&(O.innerHTML=`<img src="${c(H.avatarUrl||j.url)}" alt="Ảnh đại diện" class="profile-avatar-img" />`),Z(),I(),U("Đã cập nhật ảnh đại diện!","success"),le()}finally{x.disabled=!1,V&&(V.textContent=G),E.value=""}}})}));const _=document.getElementById("settings-account-form");_&&_.addEventListener("submit",async g=>{g.preventDefault();const S=document.getElementById("acc-display-name"),T=document.getElementById("acc-email"),C=document.getElementById("acc-dob"),A=document.getElementById("acc-province"),F=document.getElementById("acc-phone"),V=document.getElementById("acc-facebook"),G=document.getElementById("acc-school"),q=document.getElementById("acc-bio"),j=_.querySelector('input[name="acc-gender"]:checked'),H=document.getElementById("acc-current-password"),O=document.getElementById("acc-new-password"),P=document.getElementById("acc-confirm-password"),R=document.getElementById("btn-save-account"),z=(S?.value||"").trim(),ne=(T?.value||"").trim(),Q=(C?.value||"").trim(),se=j?j.value:"",te=(A?.value||"").trim(),de=(F?.value||"").trim(),ue=(V?.value||"").trim(),st=(G?.value||"").trim(),yt=(q?.value||"").trim(),xt=(H?.value||"").trim(),Ge=(O?.value||"").trim(),ze=(P?.value||"").trim();if(!z){f("Vui lòng nhập họ và tên hiển thị.",!0),S?.focus();return}if(ne&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(ne)){f("Địa chỉ email chưa đúng định dạng.",!0),T?.focus();return}if(de&&!/^[0-9+\-.\s()]{6,25}$/.test(de)){f("Số điện thoại chưa hợp lệ (6–25 ký tự số).",!0),F?.focus();return}if(Ge){if(Ge.length<4){f("Mật khẩu mới cần có ít nhất 4 ký tự.",!0),O?.focus();return}if(Ge!==ze){f("Xác nhận mật khẩu mới chưa khớp.",!0),P?.focus();return}if(!xt){f("Vui lòng nhập mật khẩu hiện tại để xác thực đổi mật khẩu.",!0),H?.focus();return}}R&&(R.disabled=!0,R.textContent="Đang lưu...");try{const Ke=await fetch("/api/account/update",{method:"POST",headers:ye({"Content-Type":"application/json"}),body:JSON.stringify({name:z,email:ne,dob:Q,gender:se,province:te,phone:de,facebook:ue,school:st,bio:yt,currentPassword:xt,newPassword:Ge})}),rt=await Ke.json();if(!Ke.ok||!rt.ok){f(rt.error||"Không thể cập nhật thông tin cá nhân.",!0),R&&(R.disabled=!1,R.textContent="Lưu thay đổi");return}h(rt.user||{name:z,email:ne,dob:Q,gender:se,province:te,phone:de,facebook:ue,school:st,bio:yt}),Z(),I(),U("Đã lưu thông tin cá nhân thành công!","success"),le()}catch{f("Mất kết nối máy chủ khi cập nhật thông tin cá nhân.",!0),R&&(R.disabled=!1,R.textContent="Lưu thay đổi")}});const D=document.getElementById("settings-class-info-form");D&&D.addEventListener("submit",async g=>{if(g.preventDefault(),!n||!e.data)return;const S=(document.getElementById("sys-class-name")?.value||"").trim(),T=(document.getElementById("sys-class-schedule")?.value||"").trim();if(!S){U("Vui lòng nhập tên lớp học.","warning");return}e.data.classInfo=e.data.classInfo||{},e.data.classInfo.className=S,e.data.classInfo.schedule=T,await Ee()&&(I(),U("Đã lưu thông tin lớp học & lịch giảng dạy.","success"),le())});const L=document.getElementById("btn-settings-export-json");L&&L.addEventListener("click",()=>{if(!e.data)return;const g=new Date().toISOString().slice(0,10),S=new Blob([JSON.stringify(e.data,null,2)],{type:"application/json;charset=utf-8"}),T=URL.createObjectURL(S),C=document.createElement("a");C.href=T,C.download=`ms-mai-backup-${g}.json`,document.body.appendChild(C),C.click(),C.remove(),URL.revokeObjectURL(T),U(`Đã xuất file sao lưu ms-mai-backup-${g}.json`,"success")});const M=document.getElementById("input-settings-import-json");M&&M.addEventListener("change",g=>{const S=g.target.files?.[0];if(!S||!n)return;const T=new FileReader;T.onload=async()=>{try{const C=JSON.parse(String(T.result||"{}"));if(!C||typeof C!="object"||!Array.isArray(C.exams)||!Array.isArray(C.students)){U("File sao lưu không đúng định dạng dữ liệu Ms. Mai Huynh.","error");return}const A=!!document.getElementById("settings-shell");Ae({title:"Xác nhận khôi phục dữ liệu",message:"Khôi phục dữ liệu từ file này sẽ ghi đè danh sách hiện tại trên máy chủ. Tiếp tục?",confirmLabel:"Khôi phục dữ liệu",cancelLabel:"Hủy",danger:!0,onConfirm:async()=>{e.data=C,await Ee()&&(Jt(),I(),U("Đã khôi phục toàn bộ dữ liệu lớp học thành công!","success"),A&&le())},onCancel:()=>{A&&le()}}),g.target.value=""}catch{U("Không thể đọc file JSON sao lưu.","error")}},T.readAsText(S,"utf-8")});const B=document.getElementById("btn-settings-sync-now");B&&B.addEventListener("click",async()=>{if(!e.sessionToken){U("Vui lòng đăng nhập để đồng bộ dữ liệu.","warning");return}if(B.disabled=!0,B.textContent="Đang đồng bộ...",await Xt())Jt(),I(),U("Đã đồng bộ dữ liệu mới nhất từ máy chủ!","success"),le();else{if(!e.sessionToken){I(),U("Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.","warning");return}B.disabled=!1,B.textContent="Đồng bộ ngay",U("Không thể đồng bộ dữ liệu lúc này.","warning")}}),a.querySelectorAll("#btn-settings-reset-prefs, [data-reset-prefs]").forEach(g=>{g.addEventListener("click",()=>{const S=e.settingsSection||"guide";Ae({title:"Đặt lại cài đặt mặc định?",message:"Toàn bộ tùy chỉnh giao diện, cỡ chữ, thanh menu và giọng đọc trên thiết bị này sẽ được khôi phục về mặc định.",confirmLabel:"Đặt lại mặc định",danger:!0,onConfirm:()=>{Ce({...Ue}),e.sidebarExpanded=Ue.sidebarDefaultExpanded,e.heroBgMode="bus",e.loginBgMode="bus";const T=zt(),C=e.currentUser?.code?String(e.currentUser.code).toUpperCase():"";C&&T.byUser[C]&&delete T.byUser[C];const A=!n&&be(e.data?.classInfo?.defaultTheme)?e.data.classInfo.defaultTheme:"cobalt";n?(T.userChosen=!1,jn(T),mt("crimson")):(T.activeFallback=A,T.userChosen=!1,jn(T),mt(A)),I(),Qe(S),U("Đã khôi phục toàn bộ cài đặt cá nhân về mặc định.","success")},onCancel:()=>Qe(S)})})})}function Qe(t=null,n={}){const a=Xe(),i=!!(n&&n.preserveUi),s=!t||t==="menu"||t==="1";if(s)Lt(e.settingsSection,a)||(e.settingsSection="appearance");else{const d=Lt(t,a);d&&(e.settingsSection=d)}if(i&&document.getElementById("settings-shell")){le();return}i||(n&&(n.mobileView==="list"||n.mobileView==="detail")?e.settingsMobileView=n.mobileView:e.settingsMobileView=s?"list":"detail",n&&n.preserveSearch||(e.settingsSearch=""));const r=va(),l=!!(e.settingsSearch||"").trim(),m=e.settingsMobileView==="detail"?"is-mobile-detail":"is-mobile-list";Ie("Cài đặt",`
        <div id="settings-shell" class="settings-modal-shell ${m} ${l?"is-searching":""}">
          ${no(r)}
          <section id="settings-detail-pane" class="settings-detail-pane" aria-label="Chi tiết cài đặt">
            ${ka(r)}
          </section>
        </div>
      `,"max-w-4xl",{panelClass:"settings-modal-panel",bodyClass:"settings-modal-body"}),ao(),$a(),Ca(r)}function so(t=null){if(typeof document>"u")return;const n=t!==null?Number(t):oe().ttsRate,a=Number.isFinite(n)?Math.min(2,Math.max(.5,n)):1;document.querySelectorAll("audio").forEach(i=>{try{i.defaultPlaybackRate=a,i.playbackRate=a}catch{}})}const ro=/\b(albert|bad news|bahh|bells|boing|bubbles|cellos|deranged|fred|good news|hysterical|jester|organ|princess|ralph|superstar|trinoids|whisper|wobble|zarvox|eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley)\b/i;function Ye(t){return String(t||"").replace(/_/g,"-").toLowerCase()}function oo(t,n){if(!Array.isArray(t)||t.length===0)return null;const a=Ye(n||"en-US"),i=t.filter(r=>r&&!ro.test(String(r.name||""))),s=i.length>0?i:t;return s.find(r=>r.localService&&Ye(r.lang)===a)||s.find(r=>Ye(r.lang)===a)||s.find(r=>r.localService&&Ye(r.lang).startsWith(a))||s.find(r=>r.localService&&Ye(r.lang).startsWith("en"))||s.find(r=>Ye(r.lang).startsWith(a))||s.find(r=>{const l=Ye(r.lang);return l.startsWith("en-gb")||l.startsWith("en-us")})||s.find(r=>Ye(r.lang).startsWith("en"))||null}function pt(){Tt&&(clearTimeout(Tt),Tt=null),Wt=null;const t=k.speechSynthesis;if(t)try{(t.speaking||t.pending)&&t.cancel()}catch{}e.speechState.playing=!1}function Bt(t,n=null){const a=k.speechSynthesis;if(!a){U("Trình duyệt không hỗ trợ đọc giọng nói.","warning");return}const i=String(t||"").trim();if(!i)return;const s=oe(),r=s.ttsAccent==="en-GB"?"en-GB":"en-US",l=typeof n=="number"&&Number.isFinite(n)?n:Et(s.ttsRate),m=Math.min(2,Math.max(.5,l));e.speechState.lastText=i,Tt&&(clearTimeout(Tt),Tt=null),Wt=null;try{(a.speaking||a.pending)&&a.cancel(),a.paused&&a.resume()}catch{}const d=k.SpeechSynthesisUtterance||SpeechSynthesisUtterance,u=new d(i),h=a.getVoices?a.getVoices():[],f=oo(h,r);f&&(u.voice=f),u.lang=r,u.rate=m,u.pitch=1,Wt=u;const y=()=>{Wt===u&&(Wt=null,e.speechState.playing=!1)};u.onend=y,u.onerror=y,e.speechState.playing=!0,a.speak(u);try{a.paused&&a.resume()}catch{}U(`Đang phát giọng đọc ${r==="en-GB"?"Anh - Anh":"Anh - Mỹ"} (${Nn(m)})...`,"info")}function ht(){_n&&(clearInterval(_n),_n=null)}function ft(){if(typeof Dn=="function"){try{Dn()}catch{}Dn=null}}function co(t){return t?{examId:t.examId,answers:t.answers||{},flagged:t.flagged||{},currentQ:t.currentQ||0,remainingSec:t.remainingSec,unlimitedTime:!!t.unlimitedTime,questionOrder:Array.isArray(t.questionOrder)?t.questionOrder:null,optionOrders:t.optionOrders&&typeof t.optionOrders=="object"?t.optionOrders:null,examPassword:t.examPassword||"",proctorWarnings:Number(t.proctorWarnings||0),startedAtMs:Number(t.startedAtMs||0)||null,result:t.result||null}:null}function Z(){if(!e.sessionToken||!e.currentUser){Ci();return}try{sessionStorage.setItem($n,JSON.stringify({sessionToken:e.sessionToken,currentUser:e.currentUser,screen:e.screen,studentTab:e.studentTab,teacherTab:e.teacherTab,courseSubTab:e.courseSubTab,courseEditingId:e.courseEditingId,courseStudioTab:e.courseStudioTab,courseStudioView:e.courseStudioView,courseStudioReturnView:e.courseStudioReturnView,courseStudioTopicIdx:e.courseStudioTopicIdx,courseJourneyCourseId:e.courseJourneyCourseId,courseJourneyTab:e.courseJourneyTab,courseJourneyPreviewMode:e.courseJourneyPreviewMode,previewingAsStudent:e.previewingAsStudent,previewStudentCode:e.previewStudentCode,activeExam:co(e.activeExam)}))}catch{}}function Ci(){try{sessionStorage.removeItem($n)}catch{}}function Ia(){e.countdownTimerId&&(clearInterval(e.countdownTimerId),e.countdownTimerId=null)}function Zt(){Ia(),ht(),ft(),e.activeExam?.timerId&&clearInterval(e.activeExam.timerId);try{document.fullscreenElement&&typeof document.exitFullscreen=="function"&&Promise.resolve(document.exitFullscreen()).catch(()=>{})}catch{}ie(),pt(),Fe(),me=null,ae=null,dt=null,je=null,At=!1,fe=!1,Mt=!1,Gt=!1,Un=!1,ci=null,Pe=null,He=null,e.sessionToken="",e.currentUser=null,e.data=null,e.previewingAsStudent=!1,e.previewStudentCode="",e.showPassword=!1,e.loginSubmitting=!1,e.activeExam=null,e.examLobbyId=null,e.examLobbyView="info",e.examShowQMap=!1,e.examFilter="all",e.materialFilter="Tất cả",e.materialSearch="",e.teacherMaterialSearch="",e.materialUploadMode="",e.materialUploadStep=1,e.materialHtmlCode="",e.teacherSelectedClass="",e.studentsSubTab="roster",e.teacherRosterFolderOpen=!1,e.teacherRosterPage=1,e.teacherCodesPage=1,e.teacherGradeExamFilter="all",e.teacherExamSubTab="word",e.parsedPreview=null,e.examStudio=k.MS_MAI_EXAM_STUDIO?k.MS_MAI_EXAM_STUDIO.createInitialState():null,e.accountsStudio=k.MS_MAI_ACCOUNTS_STUDIO?k.MS_MAI_ACCOUNTS_STUDIO.createInitialState():null,e.publicHtmlStudio=k.MS_MAI_PUBLIC_HTML_STUDIO?k.MS_MAI_PUBLIC_HTML_STUDIO.createInitialState():null,e.analyticsStudio=k.MS_MAI_ANALYTICS_STUDIO?k.MS_MAI_ANALYTICS_STUDIO.createInitialState():null,e.collectionsStudio=k.MS_MAI_COLLECTIONS_STUDIO?k.MS_MAI_COLLECTIONS_STUDIO.createInitialState():null,e.pendingExamDeepLink="",e.loginCode="",e.loginError="",e.socialFlow=null,e.settingsSection="appearance",e.settingsMobileView="list",e.settingsSearch="",e.dailyQuizSelected=null,e.dailyQuizBonusXp=0,e.courseSubTab="list",e.courseEditingId=null,e.courseTitleDraft="",e.courseSubDraft="",e.courseSelectedClasses=[],e.courseDraftLessons=[],e.courseEditingLessonIdx=-1,e.courseLessonTitleDraft="",e.courseLessonContentDraft="",e.courseLessonAttachmentDraft=null,e.courseShowAttachPanel=!1,e.courseAttachMode="choice",e.courseAttachDriveInput="",e.courseAttachError="",e.courseFormError="",e.courseStudioTab="content",e.courseStudioView="hub",e.courseStudioReturnView="hub",e.courseStudioTopicIdx=0,e.courseStudioItemTypeFilter="all",e.courseStudioEditorStep=1,e.courseStudioProgressClassFilter="ALL",e.courseStudioProgressNeedsRemindOnly=!1,e.courseStudioRenamingTopic=!1,e.courseStudioIsNewItem=!1,e.courseStudioDraft=null,e.courseStudioExpandedUnits={},e.courseStudioSelectedUnitIdx=0,e.courseStudioSelectedItemIdx=0,e.courseStudioItemDraft=null,e.courseStudioItemSnapshot=null,e.courseStudioShowClassPicker=!1,e.courseStudioEditingUnitIdx=-1,e.courseJourneyCourseId=null,e.courseJourneyTab="journey",e.courseJourneyExpandedUnits={},e.courseJourneySelectedDay=null,e.courseJourneyPreviewMode=!1,e.courseJourneyReturnTarget="list",e.courseExamReturnContext=null,e.screen="welcome",Ci(),ys(null),Ii(),Jt()}function ye(t={}){const n={...t};return e.sessionToken&&(n.Authorization=`Bearer ${e.sessionToken}`),n}function Ii(){e.screen==="exam"&&e.activeExam&&!e.activeExam.result?k.onbeforeunload=t=>(t.preventDefault(),t.returnValue="",""):k.onbeforeunload=null}async function Xt(){if(!e.sessionToken)return!1;try{const t=await fetch("/api/state",{headers:ye()});if(t.status===401||t.status===403)return Zt(),!1;if(!t.ok)return!1;const n=await t.json();return n.exists&&n.state?(e.data=n.state,!0):n.exists===!1?(e.data=JSON.parse(JSON.stringify(k.MS_MAI_DEFAULT_STATE)),!0):!1}catch{return!1}}async function Ea(t,n=""){if(e.sessionToken=t.token,e.currentUser=t.user,e.previewingAsStudent=!1,e.previewStudentCode="",e.activeExam=null,e.loginCode="",e.loginError="",e.loginSubmitting=!1,e.socialFlow=null,!await Xt())return Zt(),e.screen="login",e.loginError="Không thể tải dữ liệu lớp học. Vui lòng đăng nhập lại.",I(),!1;if(t.user.role==="teacher")try{await da()}catch(r){U(r?.message||"Không thể tải công cụ quản trị giáo viên.","error")}e.screen=t.user.role==="teacher"?"teacher":"student",e.studentTab="home",e.teacherTab="students",e.teacherSelectedClass="",e.studentsSubTab="roster",e.teacherRosterFolderOpen=!1,e.teacherRosterPage=1,e.teacherCodesPage=1,e.accountsStudio=k.MS_MAI_ACCOUNTS_STUDIO?k.MS_MAI_ACCOUNTS_STUDIO.createInitialState():null,e.publicHtmlStudio=k.MS_MAI_PUBLIC_HTML_STUDIO?k.MS_MAI_PUBLIC_HTML_STUDIO.createInitialState():null,e.analyticsStudio=k.MS_MAI_ANALYTICS_STUDIO?k.MS_MAI_ANALYTICS_STUDIO.createInitialState():null,e.collectionsStudio=k.MS_MAI_COLLECTIONS_STUDIO?k.MS_MAI_COLLECTIONS_STUDIO.createInitialState():null,e.settingsSection="appearance",e.settingsMobileView="list",e.settingsSearch="",e.dailyQuizSelected=null,e.dailyQuizBonusXp=0,Jt(),Z(),hn(e.screen,{push:!1}),Ti()||I();const s=t.user.role==="teacher"?"Chào mừng Cô Mai quay trở lại!":`Chào mừng ${t.user.name}!`;return U(n||s,"success"),!0}async function Ei({provider:t="google",accessToken:n="",credential:a=""}){e.loginSubmitting=!0,e.loginError="",e.socialFlow=null,I();try{const i=await fetch("/api/social/auth",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({provider:"google",accessToken:n,credential:a})}),s=await i.json().catch(()=>({}));if(e.loginSubmitting=!1,!i.ok||!s.ok){e.loginError=s.error||"Không thể xác thực tài khoản Google. Vui lòng thử lại.",I();return}if(s.status==="logged_in"){await Ea(s,`Chào mừng ${s.user?.name||""} quay trở lại!`);return}if(e.screen="login",s.status==="pending_approval"){const r=s.request||{};e.socialFlow={step:"pending_approval",claimToken:s.claimToken||"",email:r.email||s.email||s.socialEmail||"",displayName:r.name||s.displayName||"",avatarUrl:r.avatarUrl||s.avatarUrl||"",className:r.className||"",joinCode:r.joinCode||"",request:r,loading:!1,error:""},I();return}e.socialFlow={step:"not_enrolled",claimToken:s.claimToken||"",email:s.email||s.socialEmail||s.socialId||"",displayName:s.displayName||"",googleDisplayName:s.displayName||"",studentFullName:"",avatarUrl:s.avatarUrl||"",codeChars:Array(10).fill(""),loading:!1,error:"",errorField:""},I()}catch{e.loginSubmitting=!1,e.loginError="Không thể kết nối máy chủ để xác thực. Vui lòng thử lại.",I()}}function Ta(){e.loginError="";try{if(k.google?.accounts?.oauth2)e.loginSubmitting=!0,I(),k.google.accounts.oauth2.initTokenClient({client_id:ai,scope:"email profile openid",prompt:"select_account",callback:async n=>{if(n?.error||!n?.access_token){e.loginSubmitting=!1,e.loginError="Đăng nhập Google chưa hoàn tất hoặc đã bị hủy.",I();return}await Ei({provider:"google",accessToken:n.access_token})},error_callback:()=>{e.loginSubmitting=!1,e.loginError="Cửa sổ đăng nhập Google đã bị đóng.",I()}}).requestAccessToken();else{const t=`${k.location.origin}${k.location.pathname}`;k.location.href=`https://accounts.google.com/o/oauth2/v2/auth?client_id=${encodeURIComponent(ai)}&redirect_uri=${encodeURIComponent(t)}&response_type=token&scope=${encodeURIComponent("email profile openid")}&prompt=select_account&state=google`}}catch{e.loginSubmitting=!1,e.loginError="Không thể mở cửa sổ đăng nhập Google.",I()}}async function Aa(){const t=e.socialFlow;if(!t||t.step!=="not_enrolled"||t.loading)return;const n=Array.from(document.querySelectorAll(".glogin-code-cell"));n.length===10&&(t.codeChars=n.map(m=>String(m.value||"").replace(/[^A-Za-z0-9]/g,"").toUpperCase().slice(0,1)));const a=document.getElementById("glogin-student-name");a&&(t.studentFullName=String(a.value||""));const i=String(t.studentFullName||"").trim(),r=(Array.isArray(t.codeChars)?t.codeChars:[]).join("").replace(/[^A-Za-z0-9]/g,"").toUpperCase();if(r.length<6){t.errorField="code",t.error="Vui lòng nhập đầy đủ mã tham gia lớp mà cô Mai đã gửi (VD: 12A1-K7M2Q9).",I(),Array.from(document.querySelectorAll(".glogin-code-cell")).find(d=>!d.value)?.focus();return}if(i.length<2){t.errorField="name",t.error="Vui lòng nhập họ và tên thật của em để cô Mai nhận ra và duyệt vào lớp.",I(),document.getElementById("glogin-student-name")?.focus();return}const l=r.length>4?`${r.slice(0,4)}-${r.slice(4)}`:r;t.studentFullName=i,t.loading=!0,t.error="",t.errorField="",I();try{const m=await fetch("/api/join/request",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({claimToken:t.claimToken||"",joinCode:l,name:i})}),d=await m.json().catch(()=>({}));if(!e.socialFlow)return;if(t.loading=!1,!m.ok||!d.ok){m.status===401?(t.claimToken="",t.errorField="",t.error=d.error||'Phiên xác thực Google đã hết hạn. Em hãy bấm "Đổi email" để đăng nhập lại nhé.'):(t.errorField=m.status===400&&String(d.error||"").toLowerCase().includes("họ và tên")?"name":"code",t.error=d.error||"Mã tham gia lớp chưa chính xác hoặc không còn hiệu lực."),I();return}if(d.status==="logged_in"){await Ea(d,`Chào mừng ${d.user?.name||i} vào lớp!`);return}if(d.status==="pending_approval"){const u=d.request||{};e.socialFlow={step:"pending_approval",claimToken:d.claimToken||t.claimToken||"",email:u.email||t.email||"",displayName:u.name||i,avatarUrl:u.avatarUrl||t.avatarUrl||"",className:u.className||"",joinCode:u.joinCode||l,request:u,loading:!1,error:""},I(),U("Đã gửi yêu cầu vào lớp cho cô Mai!","success");return}t.error=d.error||"Không thể gửi yêu cầu vào lớp. Vui lòng thử lại.",I()}catch{e.socialFlow&&(e.socialFlow.loading=!1,e.socialFlow.error="Không thể kết nối máy chủ. Vui lòng thử lại.",I())}}async function lo(){const t=e.socialFlow;if(!(!t||t.step!=="pending_approval"||t.loading)){t.loading=!0,t.error="",I();try{const n=await fetch("/api/join/check",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({claimToken:t.claimToken||""})}),a=await n.json().catch(()=>({}));if(!e.socialFlow)return;if(t.loading=!1,n.status===401){t.error=a.error||'Phiên kiểm tra đã hết hạn. Em hãy bấm "Dùng email khác" để đăng nhập lại Google nhé.',I();return}if(!n.ok||!a.ok){t.error=a.error||"Không thể kiểm tra trạng thái duyệt lúc này. Vui lòng thử lại.",I();return}if(a.status==="logged_in"){await Ea(a,`Cô Mai đã duyệt! Chào mừng ${a.user?.name||""}!`);return}if(a.status==="pending_approval"){a.request&&(t.request=a.request,t.className=a.request.className||t.className||"",t.joinCode=a.request.joinCode||t.joinCode||"",t.email=a.request.email||t.email||"",t.displayName=a.request.name||t.displayName||""),I(),U("Cô Mai đang xem xét yêu cầu của em. Vui lòng thử lại sau nhé!","info");return}const i=a.error||"Yêu cầu của em chưa được duyệt hoặc đã bị từ chối.";e.socialFlow={step:"not_enrolled",claimToken:t.claimToken||"",email:t.email||"",displayName:t.displayName||"",avatarUrl:t.avatarUrl||"",codeChars:Array(10).fill(""),loading:!1,error:i},I(),U(i,"warning")}catch{e.socialFlow&&(e.socialFlow.loading=!1,e.socialFlow.error="Không thể kết nối máy chủ. Vui lòng thử lại.",I())}}}async function Ee(t=!1){if(!e.data||!e.sessionToken)return!1;try{const n=await fetch("/api/state",{method:"POST",headers:ye({"Content-Type":"application/json"}),body:JSON.stringify({state:e.data})});return n.status===401||n.status===403?(t||U("Phiên đăng nhập đã hết hạn hoặc không có quyền thực hiện.","error"),!1):n.ok?!0:(t||U("Không thể lưu dữ liệu lên server.","warning"),!1)}catch{return t||U("Mất kết nối server, không thể lưu thay đổi.","warning"),!1}}async function Pn(t){return new Promise((n,a)=>{const i=new FileReader;i.onload=async()=>{try{const s=await fetch("/api/upload",{method:"POST",headers:ye({"Content-Type":"application/json"}),body:JSON.stringify({filename:t.name,dataUrl:i.result})}),r=await s.json();if(!s.ok||!r.ok)throw new Error(r.error||"Upload failed");n(r)}catch(s){a(s)}},i.onerror=()=>a(new Error("Không thể đọc file từ máy tính.")),i.readAsDataURL(t)})}async function Qt(t,n={}){const a=n.method||"GET",i={...n.headers||{}};let s=n.body;s!=null&&typeof s=="object"&&!(s instanceof FormData)&&(i["Content-Type"]||(i["Content-Type"]="application/json"),s=JSON.stringify(s));try{const r=await fetch(t,{...n,method:a,headers:ye(i),body:s}),l=await r.json().catch(()=>({}));return r.ok?l:{...l,ok:!1,status:r.status,error:l.error||`Lỗi máy chủ (HTTP ${r.status}).`}}catch(r){return{ok:!1,status:0,error:r?.message||"Mất kết nối máy chủ."}}}function uo(){try{const t=new URL(k.location.href);if(t.searchParams.has("exam")){t.searchParams.delete("exam");const n=`${t.pathname}${t.search}${t.hash}`;k.history.replaceState(null,"",n||"/lop-hoc/")}}catch{}}function Ti(){const t=String(e.pendingExamDeepLink||"").trim();if(!t||!e.data||!e.currentUser)return!1;e.pendingExamDeepLink="",uo();const a=(Array.isArray(e.data.exams)?e.data.exams:[]).find(i=>String(i?.id||"").trim()===t);return a?(Ht(a.id,"info"),!0):(U("Không tìm thấy đề thi được chia sẻ hoặc em không có quyền truy cập đề này.","warning"),!1)}const Ai="ms_mai_html_app_v1:",Mi=250,Li=10*1024*1024,mo=25*1024*1024,po=15,ho=12e5,Bi=256*1024,fo=new Set([".exe",".dll",".bat",".cmd",".ps1",".sh",".msi",".vbs",".php",".py",".rb",".pl",".jar",".com",".scr"]),go={".html":"text/html; charset=utf-8",".htm":"text/html; charset=utf-8",".js":"application/javascript; charset=utf-8",".mjs":"application/javascript; charset=utf-8",".css":"text/css; charset=utf-8",".json":"application/json; charset=utf-8",".map":"application/json; charset=utf-8",".svg":"image/svg+xml; charset=utf-8",".txt":"text/plain; charset=utf-8",".md":"text/plain; charset=utf-8",".csv":"text/csv; charset=utf-8",".xml":"application/xml; charset=utf-8",".vtt":"text/vtt; charset=utf-8",".srt":"text/plain; charset=utf-8",".png":"image/png",".jpg":"image/jpeg",".jpeg":"image/jpeg",".webp":"image/webp",".gif":"image/gif",".ico":"image/x-icon",".bmp":"image/bmp",".mp3":"audio/mpeg",".wav":"audio/wav",".ogg":"audio/ogg",".m4a":"audio/mp4",".aac":"audio/aac",".mp4":"video/mp4",".webm":"video/webm",".woff":"font/woff",".woff2":"font/woff2",".ttf":"font/ttf",".otf":"font/otf",".eot":"application/vnd.ms-fontobject",".wasm":"application/wasm"};function Nt(t){return!!(t?.isHtmlApp||["HTML","HTM","HTML_ZIP","APP"].includes(String(t?.fileType||"").toUpperCase())||String(t?.fileUrl||"").startsWith("/html-apps/")||/\.html?(\?|$)/i.test(String(t?.fileUrl||"")))}function Ne(t){const n=Number(t||0);return n>=1024*1024?`${(n/(1024*1024)).toFixed(2).replace(/\.?0+$/,"")} MB`:`${Math.max(1,Math.round(n/1024))} KB`}function Ni(t){return String(t||"").replace(/\.[^.]+$/,"").replace(/[-_]+/g," ").replace(/\s+/g," ").trim()}const _i=15*1024*1024,bo=new Set([".html",".htm",".zip",".pdf",".doc",".docx",".ppt",".pptx",".xls",".xlsx",".txt",".md",".csv",".mp3",".wav",".ogg",".m4a",".aac",".mp4",".webm",".mov",".png",".jpg",".jpeg",".webp",".gif"]),Di=["Tài liệu","Video","Ứng dụng HTML","Bài nghe","Hình ảnh","Ngữ pháp","Từ vựng"];function gt(t){const n=String(t||"").trim();return n==="Listening Audio"?"Bài nghe":n==="Đề cương"?"Tài liệu":n||"Tài liệu"}function Ui(t,n=""){if(t==="html")return"Ứng dụng HTML";if(t==="drive")return"Tài liệu";const a=ve(n);return[".html",".htm",".zip"].includes(a)?"Ứng dụng HTML":[".mp4",".webm",".mov"].includes(a)?"Video":[".mp3",".wav",".ogg",".m4a",".aac"].includes(a)?"Bài nghe":[".png",".jpg",".jpeg",".webp",".gif"].includes(a)?"Hình ảnh":"Tài liệu"}function _t(t){const n=String(t||"").trim();if(!n)return{valid:!1,error:"Vui lòng dán đường link Google Drive hoặc Google Docs."};const a=/^https?:\/\//i.test(n)?n:`https://${n}`;try{const i=new URL(a);if(i.protocol!=="https:"&&i.protocol!=="http:")return{valid:!1,error:"Đường dẫn phải bắt đầu bằng https://."};const s=i.hostname.toLowerCase();return s==="drive.google.com"||s.endsWith(".drive.google.com")||s==="docs.google.com"?!i.pathname||i.pathname==="/"?{valid:!1,error:"Link Drive chưa trỏ tới tệp hoặc thư mục cụ thể."}:{valid:!0,url:i.toString()}:{valid:!1,error:"Link không hợp lệ. Vui lòng dán link từ drive.google.com hoặc docs.google.com."}}catch{return{valid:!1,error:"Định dạng URL không hợp lệ. Vui lòng kiểm tra lại link Google Drive."}}}function ji(t){const n=_t(t),i=(n.valid?n.url:String(t||"").trim()).replace(/^https?:\/\//i,"");return i.length<=44?i:`${i.slice(0,26)}...${i.slice(-14)}`}function et(t){let n=String(t||"").trim();if(!n)return{valid:!1,error:"Vui lòng nhập đường link trang web hoặc tài liệu."};/^[a-zA-Z0-9-]+(\.[a-zA-Z0-9-]+)+/.test(n)&&!/^https?:\/\//i.test(n)&&(n=`https://${n}`);try{const a=new URL(n);return!["https:","http:"].includes(a.protocol)||!a.hostname||!a.hostname.includes(".")?{valid:!1,error:"Chỉ chấp nhận đường link web hợp lệ bắt đầu bằng https:// hoặc http://."}:{valid:!0,url:a.toString(),host:a.hostname.replace(/^www\./i,"")}}catch{return{valid:!1,error:"Định dạng link web không hợp lệ. Ví dụ: https://msmaihuynhenglish.com/"}}}function Hn(t){const n=et(t),i=(n.valid?n.url:String(t||"").trim()).replace(/^https?:\/\//i,"");return i.length<=48?i:`${i.slice(0,30)}...${i.slice(-14)}`}function Ma(t){return t?t.sourceType==="weblink"?!0:String(t.fileType||"").toUpperCase()==="WEB":!1}const vo=["blooket.com","kahoot.it","kahoot.com","quizizz.com","wayground.com","facebook.com","instagram.com","tiktok.com","twitter.com","x.com","notion.so","notion.site","canva.com","forms.gle","github.com","zalo.me"];function On(t){try{const n=new URL(String(t||"").trim()),a=String(n.hostname||"").toLowerCase().replace(/\.$/,"");return a?vo.some(i=>a===i||a.endsWith(`.${i}`)):!1}catch{return!1}}function Fn(t){try{const n=new URL(String(t||"").trim()),a=String(n.hostname||"").toLowerCase();let i="";if(a==="youtu.be"?i=String(n.pathname||"").replace(/^\/+/,"").split("/")[0]:(a==="youtube.com"||a.endsWith(".youtube.com"))&&(n.pathname==="/watch"?i=n.searchParams.get("v")||"":(n.pathname.startsWith("/shorts/")||n.pathname.startsWith("/embed/"))&&(i=n.pathname.split("/")[2]||"")),i&&/^[a-zA-Z0-9_-]{6,20}$/.test(i))return`https://www.youtube.com/embed/${i}`}catch{}return""}function Yt(t,n){const a=String(n?.siteName||"").trim();if(a)return a;const i=String(t||"").trim().toLowerCase();return i?i==="blooket.com"||i.endsWith(".blooket.com")?"Blooket":i==="kahoot.it"||i==="kahoot.com"||i.endsWith(".kahoot.com")?"Kahoot!":i==="quizizz.com"||i.endsWith(".quizizz.com")?"Quizizz":i==="canva.com"||i.endsWith(".canva.com")?"Canva":i:"Website"}function Pi({url:t,title:n="",preview:a=null,host:i="",showTryEmbedBtn:s=!1}){const r=et(t),l=r.valid?r.url:String(t||"").trim(),m=String(a?.host||i||(r.valid?r.host:"")||"").trim(),d=Yt(m,a),u=String(a?.title||n||d||m||"Trang web bên ngoài").trim(),h=String(a?.description||"").trim()||"Trang web này bật bảo mật chống nhúng trong khung xem trước. Bấm nút bên dưới để mở trực tiếp đầy đủ tính năng ở tab mới.",f=/^https:\/\//i.test(String(a?.image||"").trim())?String(a.image).trim():"",y=/^https:\/\//i.test(String(a?.favicon||"").trim())?String(a.favicon).trim():m?`https://www.google.com/s2/favicons?domain=${encodeURIComponent(m)}&sz=64`:"";return`
      <div class="mat-weblink-card">
        ${f?`<div class="mat-weblink-card-cover">
                <img src="${c(f)}" alt="" class="mat-weblink-card-img" loading="lazy" referrerpolicy="no-referrer" onerror="this.parentElement.remove()" />
              </div>`:""}
        <div class="mat-weblink-card-body">
          <div class="mat-weblink-card-meta">
            <span class="mat-weblink-card-site">
              ${y?`<img src="${c(y)}" alt="" class="mat-weblink-card-favicon" loading="lazy" referrerpolicy="no-referrer" onerror="this.style.display='none'" />`:""}
              <span>${c(d||m)}</span>
            </span>
            <span class="mat-weblink-card-badge">✓ Link hợp lệ · Mở tab mới</span>
          </div>
          <div class="mat-weblink-card-title">${c(u)}</div>
          <p class="mat-weblink-card-desc">${c(h)}</p>
          <div class="mat-weblink-card-url font-mono">${c(Hn(l))}</div>
          <div class="mat-weblink-card-actions">
            <a href="${c(l)}" target="_blank" rel="noopener noreferrer" class="btn-cobalt w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold shrink-0">
              <span>Mở trang web trong tab mới ↗</span>
            </a>
            ${s?'<button type="button" id="btn-mat-try-embed-weblink" class="mat-secondary-pill-btn cursor-pointer">Thử nhúng trực tiếp</button>':""}
          </div>
        </div>
      </div>
    `}function yo(t){try{const n=new URL(String(t||"").trim()),a=n.pathname.match(/\/file\/d\/([^/]+)/);if(a)return`https://drive.google.com/file/d/${a[1]}/preview`;const i=n.pathname.match(/^\/(document|spreadsheets|presentation)\/d\/([^/]+)/);if(i)return`https://docs.google.com/${i[1]}/d/${i[2]}/preview`;const s=n.searchParams.get("id");if(n.hostname==="drive.google.com"&&s)return`https://drive.google.com/file/d/${encodeURIComponent(s)}/preview`}catch{}return""}function Dc(t){const n=String(t||"");return n.trim()?n.split(/\r?\n/).length:0}function La(t){return t?t.sourceType==="drive"||String(t.fileType||"").toUpperCase()==="DRIVE"?!0:/^https?:\/\/(drive|docs)\.google\.com\//i.test(String(t.fileUrl||"")):!1}function xo(){const t=Array.isArray(e.materialSelectedClasses)?e.materialSelectedClasses.filter(Boolean):[];return t.length===0?"Tất cả lớp":t.join(", ")}function Fe(){e.materialUploadStep=1,e.materialUploadMode="",e.materialTitle="",e.materialCategory="Tài liệu",e.materialSelectedClasses=[],e.materialWebUrl="",e.materialWebConfirmed=!1,e.materialWebPreview=null,e.materialWebPreviewLoading=!1,e.materialWebForceIframe=!1,ut+=1,e.materialDriveUrl="",e.materialDriveConfirmed=!1,e.materialShowNotes=!1,e.materialNotes="",e.materialStepError="",me=null,ae=null,dt=null,je=null}function tt(t){const n=String(t||"").trim();if(!n||n.toUpperCase()==="ALL"||n.toLowerCase()==="tất cả lớp")return[];const a=_e(),i=n.split(",").map(l=>l.trim().replace(/^lớp\s+/i,"")).filter(l=>l&&l.toUpperCase()!=="ALL"&&l.toLowerCase()!=="tất cả lớp"),s=new Set,r=[];return i.forEach(l=>{const m=a.find(u=>u.toUpperCase()===l.toUpperCase())||l,d=m.toUpperCase();s.has(d)||(s.add(d),r.push(m))}),r}function Uc(){const t=Array.isArray(e.courseSelectedClasses)?e.courseSelectedClasses.filter(Boolean):[];return t.length===0?"Tất cả lớp":t.join(", ")}function wo(t){const n=Array.isArray(e.data?.students)?e.data.students:[],a=tt(t);if(a.length===0)return n.length;const i=new Set(a.map(s=>s.toUpperCase()));return n.filter(s=>i.has(String(s.className||"").trim().toUpperCase())).length}function Hi(t){if(!t)return"";if(typeof t.rawContent=="string"&&t.rawContent.trim())return t.rawContent;const n=String(t.content||"");if(!n)return"";const a=n.replace(/<br\s*\/?>/gi,`
`).replace(/<\/(p|div|li|h[1-6])>/gi,`
`).replace(/<li[^>]*>/gi,"• "),i=document.createElement("div");return i.innerHTML=a,String(i.textContent||i.innerText||"").replace(/\n{3,}/g,`

`).trim()}function en(t){const n=String(t||"").trim();return n?`<p>${c(n).replace(/\r?\n/g,"<br/>")}</p>`:""}const ko={document:"Tài liệu",lecture:"Bài giảng",link:"Liên kết",exam:"Đề thi"};function tn(t){return ko[t]||"Bài giảng"}function So(t){return t==="document"?w.doc:t==="link"?w.linkChain:t==="exam"?w.clipboard:w.bookOpen}function Ba(t="item"){return`${t}-${Date.now()}-${Math.floor(Math.random()*1e4)}`}function Dt(t,n=0){const a=t&&typeof t=="object"?t:{};let i=String(a.type||"").trim().toLowerCase();i==="material"&&(i="document"),["document","lecture","link","exam"].includes(i)||(a.examId?i="exam":a.attachment?.type==="drive"?i="link":a.attachment?.type==="file"&&!Hi(a)?i="document":i="lecture");const s=Hi(a),r=a.content?String(a.content):en(s),l=String(a.url||a.attachment?.url||"").trim(),m=a.attachment&&a.attachment.url?{...a.attachment}:null,d=a.examId?(e.data?.exams||[]).find(_=>_.id===a.examId):null,u=Number(a.questionCount),h=d?(d.questions||[]).length:0,f=Number.isFinite(u)&&u>0?u:h>0?h:0,y=i==="exam"&&d&&d.durationMinutes?`${d.durationMinutes} phút`:i==="exam"?"40 phút":"15 phút",b=String(a.duration||"").trim()||y,x=Number.parseInt(String(a.maxAttempts??""),10),E=Number.isFinite(x)&&x>0?x:i==="exam"?2:0;return{id:String(a.id||`item-${n+1}`),type:i,title:String(a.title||`Mục ${n+1}`),duration:b,questionCount:f,examId:String(a.examId||""),dueDate:String(a.dueDate||""),maxAttempts:E,required:a.required!==!1,visible:a.visible!==!1,url:l,rawContent:s,content:r,attachment:m}}function ge(t){const n=t&&typeof t=="object"?t:{},a=Array.isArray(n.lessons)?n.lessons.map(E=>({...E})):[],i=Array.isArray(n.units)?n.units.map((E,_)=>({id:String(E?.id||`unit-${_+1}`),title:String(E?.title||`UNIT ${_+1}`),visible:E?.visible!==!1,items:Array.isArray(E?.items)?E.items.map((D,L)=>Dt(D,L)):[]})):a.length>0?[{id:"unit-1",title:"UNIT 1",visible:!0,items:a.map((E,_)=>Dt(E,_))}]:[],s=Array.isArray(n.schedule)?n.schedule.map((E,_)=>({id:String(E?.id||`sch-${_+1}`),time:String(E?.time||"19:00"),dayLabel:String(E?.dayLabel||"HÔM NAY"),dayNumber:String(E?.dayNumber||"21"),title:String(E?.title||""),subtitle:String(E?.subtitle||""),status:["soon","due","quiz","upcoming"].includes(String(E?.status||""))?String(E.status):"upcoming"})):[],r=Number(n.ratingCount),l=n.status==="draft"?"draft":(n.status==="published","published"),m=n.gradingPolicy&&typeof n.gradingPolicy=="object"?n.gradingPolicy:{},d=Number(m.scale),u=Number(m.passScore),h=Number.parseInt(String(m.defaultMaxAttempts??""),10),f=Number.parseInt(String(m.defaultDueDays??""),10),y={scale:Number.isFinite(d)&&d>0?d:10,passScore:Number.isFinite(u)&&u>=0?u:5,defaultMaxAttempts:Number.isFinite(h)&&h>=0?h:2,defaultDueDays:Number.isFinite(f)&&f>=0?f:7,latePolicy:["allow","deduct","block"].includes(String(m.latePolicy||""))?String(m.latePolicy):"allow",configured:!!m.configured},b=n.publishSettings&&typeof n.publishSettings=="object"?n.publishSettings:{},x={mode:b.mode==="scheduled"?"scheduled":"immediate",openAt:String(b.openAt||""),closeAt:String(b.closeAt||""),allowPreviewBeforeOpen:!!b.allowPreviewBeforeOpen,showInCatalog:b.showInCatalog!==!1};return{...n,id:String(n.id||""),title:String(n.title||""),subtitle:String(n.subtitle||""),targetClass:n.targetClass!=null?String(n.targetClass):"",lessons:a,coverImage:String(n.coverImage||""),gradient:n.gradient||"from-rose-600 to-red-700",progress:Number.isFinite(Number(n.progress))?Number(n.progress):0,status:l,weeklySchedule:String(n.weeklySchedule||""),weekLabel:String(n.weekLabel||""),meetUrl:String(n.meetUrl||""),instructorName:n.instructorName!=null?String(n.instructorName):"Cô Mai Huỳnh",rating:String(n.rating||"4,9"),ratingCount:Number.isFinite(r)?r:32,gradingPolicy:y,publishSettings:x,units:i,schedule:s}}function Na(t){if(!t||typeof t!="object")return t;const n=Array.isArray(t.units)?t.units:[],a=[];return n.forEach(i=>{!i||i.visible===!1||(i?.items||[]).forEach(s=>{if(!s||s.visible===!1)return;const r=s.attachment?{...s.attachment}:s.url?{type:/^https?:\/\/(drive|docs)\.google\.com\//i.test(s.url)?"drive":"link",name:s.title||"Liên kết học tập",url:s.url}:null;a.push({id:s.id,title:s.title,duration:s.duration||"15 phút",rawContent:s.rawContent||"",content:s.content||en(s.rawContent||""),attachment:r,type:s.type,examId:s.examId||"",url:s.url||""})})}),t.lessons=a,t}function qn(){if(e.currentUser?.role==="teacher"&&!e.previewingAsStudent)return String(e.currentUser.code||"COMAI").trim().toUpperCase();const t=Me();return String(t?.code||e.currentUser?.code||"GUEST").trim().toUpperCase()}function Oi(t){if(Te())return Bn[t]&&typeof Bn[t]=="object"?Bn[t]:{};try{const n=localStorage.getItem(En);if(!n)return{};const a=JSON.parse(n);return a&&typeof a[t]=="object"?a[t]:{}}catch{return{}}}function Fi(t,n){const a=n&&typeof n=="object"?n:{};if(Bn[t]=a,!Te())try{const i=localStorage.getItem(En),s=i?JSON.parse(i)||{}:{};s[t]=a,localStorage.setItem(En,JSON.stringify(s))}catch{}}function _a(t){const n=t&&typeof t=="object"?t:{};return{items:n.items&&typeof n.items=="object"?{...n.items}:{},lastItemId:String(n.lastItemId||""),bookmarked:!!n.bookmarked}}function Rn(t){const n=String(t||"").trim();if(!n)return{items:{},lastItemId:"",bookmarked:!1};const a=qn(),s=Oi(a)[n]||{};let r=null;if(e.currentUser?.role==="teacher"&&!e.previewingAsStudent)r=e.data?.teacherAccount?.courseProgress?.[n]||e.currentUser?.courseProgress?.[n];else{const l=Me();r=(e.data?.students||[]).find(d=>String(d.code||"").trim().toUpperCase()===a)?.courseProgress?.[n]||l?.courseProgress?.[n]||(String(e.currentUser?.code||"").trim().toUpperCase()===a?e.currentUser?.courseProgress?.[n]:null)}if(r&&typeof r=="object"){const l=_a(r);return!e.sessionToken&&s.items&&(l.items={...s.items,...l.items}),l}return _a(s)}function qi(t,n={}){const a=qn();let i=null;e.currentUser?.role==="teacher"&&!e.previewingAsStudent?e.data&&(e.data.teacherAccount=e.data.teacherAccount||{code:"COMAI",role:"teacher"},i=e.data.teacherAccount):e.data?.students&&(i=e.data.students.find(m=>String(m.code||"").trim().toUpperCase()===a));const s=(i&&typeof i.courseProgress=="object"?{...i.courseProgress}:null)||Oi(a),r=_a(s[t]);typeof n.bookmarked=="boolean"&&(r.bookmarked=n.bookmarked);const l=String(n.itemId||"").trim();if(l){const m=r.items[l]||{},d=n.pct,u=typeof d=="number"&&Number.isFinite(d)?Math.max(0,Math.min(100,d)):n.completed!==!1?100:0;r.items[l]={pct:u,completed:n.completed!==void 0?!!n.completed:u>=100,score:n.score!==void 0?n.score:m.score??null,updatedAt:Date.now()},r.lastItemId=l}return s[t]=r,i&&(i.courseProgress=s),e.currentUser&&String(e.currentUser.code||"").trim().toUpperCase()===a&&(e.currentUser.courseProgress=s),Fi(a,s),s}async function Vn(t,n={}){const a=String(t||"").trim();if(!a)return!1;const i=qn();if(qi(a,n),Z(),I(),!e.sessionToken)return!0;try{const s=await fetch("/api/course/progress",{method:"POST",headers:ye({"Content-Type":"application/json"}),body:JSON.stringify({courseId:a,...n})});if(!s.ok)return!1;const r=await s.json();if(r&&r.ok&&r.courseProgress){if(e.currentUser?.role==="teacher"&&!e.previewingAsStudent)e.data&&(e.data.teacherAccount=e.data.teacherAccount||{},e.data.teacherAccount.courseProgress=r.courseProgress),e.currentUser&&(e.currentUser.courseProgress=r.courseProgress);else{const l=(e.data?.students||[]).find(m=>String(m.code||"").trim().toUpperCase()===i);l&&(l.courseProgress=r.courseProgress),e.currentUser&&String(e.currentUser.code||"").trim().toUpperCase()===i&&(e.currentUser.courseProgress=r.courseProgress)}return Fi(i,r.courseProgress),Z(),I(),!0}return!1}catch{return!1}}function Ut(t,n=null,a=null){const i=ge(t),s=n||Rn(i.id),r=String(a||qn()||"").trim().toUpperCase(),l=Array.isArray(e.data?.submissions)?e.data.submissions:[];let m=0,d=0,u=0,h=0,f=0,y=0,b=0,x=0,E=0,_=null,D=null,L=null;const M={};i.units.forEach((T,C)=>{!T||T.visible===!1||(T.items||[]).forEach((A,F)=>{if(A.visible===!1)return;const V=s.items?.[A.id]||{};let G=Number.isFinite(Number(V.pct))?Math.max(0,Math.min(100,Number(V.pct))):0,q=!!(V.completed||G>=100),j=V.score!==void 0&&V.score!==null?Number(V.score):null;if(A.type==="exam"&&A.examId&&r){const O=l.filter(P=>P.examId===A.examId&&String(P.studentCode||"").trim().toUpperCase()===r);if(O.length>0){const P=O[O.length-1],R=Number(P.score);Number.isFinite(R)&&(j=j!==null?Math.max(j,R):R),G=100,q=!0}}q&&(G=100),M[A.id]={pct:G,completed:q,score:j},f+=1,b+=G,q&&(y+=1),A.type==="exam"?(u+=1,q&&(h+=1),j!==null&&Number.isFinite(j)&&(x+=j,E+=1)):(m+=1,q&&(d+=1));const H={unit:T,uIdx:C,item:A,iIdx:F,status:M[A.id]};_||(_=H),!q&&!D&&(D=H),s.lastItemId&&s.lastItemId===A.id&&(L=H)})});const B=f>0?Math.round(b/f):0,g=E>0?x/E:null,S=(L&&!L.status.completed?L:null)||D||_;return{course:i,cp:s,totalLectures:m,doneLectures:d,totalExams:u,doneExams:h,totalItems:f,doneItems:y,overallPct:B,avgScore:g,resumeTarget:S,itemStatusMap:M}}function Ri(t){const n=tt(t?.targetClass),a=new Set(n.map(r=>r.toUpperCase())),i=[],s=new Set;for(const r of[...e.data?.students||[],...e.data?.classmates||[]]){const l=String(r?.code||"").trim().toUpperCase();!l||s.has(l)||(s.add(l),i.push(r))}return a.size===0?i:i.filter(r=>a.has(String(r.className||"").trim().toUpperCase()))}function $o(t){const n=String(t||"Cô Mai Huỳnh").trim();return/mai\s*hu[ỳy]nh/i.test(n)?"HM":bt(n.replace(/^(cô|thầy|ms\.?|mr\.?)\s+/i,""))}function Wn(){e.courseEditingId=null,e.courseTitleDraft="",e.courseSubDraft="",e.courseSelectedClasses=[],e.courseDraftLessons=[],e.courseEditingLessonIdx=-1,e.courseLessonTitleDraft="",e.courseLessonContentDraft="",e.courseLessonAttachmentDraft=null,e.courseShowAttachPanel=!1,e.courseAttachMode="choice",e.courseAttachDriveInput="",e.courseAttachError="",e.courseFormError="",e.courseStudioTab="content",e.courseStudioView="hub",e.courseStudioReturnView="hub",e.courseStudioTopicIdx=0,e.courseStudioItemTypeFilter="all",e.courseStudioEditorStep=1,e.courseStudioProgressClassFilter="ALL",e.courseStudioProgressNeedsRemindOnly=!1,e.courseStudioRenamingTopic=!1,e.courseStudioIsNewItem=!1,e.courseStudioDraft=null,e.courseStudioExpandedUnits={},e.courseStudioSelectedUnitIdx=0,e.courseStudioSelectedItemIdx=0,e.courseStudioItemDraft=null,e.courseStudioItemSnapshot=null,e.courseStudioShowClassPicker=!1,e.courseStudioEditingUnitIdx=-1,fe=!1,Mt=!1,ci=null,Pe=null,He=null}function jt(){const t=e.courseStudioDraft;if(!t||!Array.isArray(t.units)||t.units.length===0){e.courseStudioSelectedUnitIdx=-1,e.courseStudioSelectedItemIdx=-1,e.courseStudioItemDraft=null,e.courseStudioItemSnapshot=null;return}let n=Number.isInteger(e.courseStudioSelectedUnitIdx)?e.courseStudioSelectedUnitIdx:0;(n<0||n>=t.units.length)&&(n=0);let a=t.units[n]?.items||[],i=Number.isInteger(e.courseStudioSelectedItemIdx)?e.courseStudioSelectedItemIdx:0;if(a.length===0||i<0||i>=a.length){const r=t.units.findIndex(l=>(l.items||[]).length>0);if(r>=0)n=r,a=t.units[n].items,i=0;else{e.courseStudioSelectedUnitIdx=n,e.courseStudioSelectedItemIdx=-1,e.courseStudioItemDraft=null,e.courseStudioItemSnapshot=null;return}}e.courseStudioSelectedUnitIdx=n,e.courseStudioSelectedItemIdx=i;const s=Dt(a[i],i);e.courseStudioItemDraft={...s,attachment:s.attachment?{...s.attachment}:null},e.courseStudioItemSnapshot={...s,attachment:s.attachment?{...s.attachment}:null}}function Vi(){const t=e.courseStudioDraft,n=e.courseStudioItemDraft,a=e.courseStudioSelectedUnitIdx,i=e.courseStudioSelectedItemIdx;if(!t||!n||a<0||a>=t.units.length||i<0||i>=(t.units[a]?.items||[]).length)return;const s=String(n.rawContent||"").trim(),r=Dt({...n,rawContent:s,content:en(s)},i);t.units[a].items[i]=r,e.courseStudioItemDraft={...r,attachment:r.attachment?{...r.attachment}:null}}const nn=[{key:"from-rose-600 to-red-700",label:"Hồng Ngọc",css:"linear-gradient(135deg, #E11D48, #9F1239)"},{key:"from-blue-600 to-indigo-700",label:"Xanh Đại Dương",css:"linear-gradient(135deg, #2563EB, #1E40AF)"},{key:"from-emerald-600 to-teal-700",label:"Xanh Ngọc Lục",css:"linear-gradient(135deg, #059669, #0F766E)"},{key:"from-amber-500 to-orange-600",label:"Vàng Hổ Phách",css:"linear-gradient(135deg, #F59E0B, #EA580C)"},{key:"from-violet-600 to-purple-700",label:"Tím Học Thuật",css:"linear-gradient(135deg, #7C3AED, #6D28D9)"}];function Da(t){return t==="document"?w.doc:t==="link"?w.paperclip:t==="exam"?w.clipboard:w.bookOpen}function Ua(t){if(!t)return"15 phút";const n=String(t.duration||"").trim();if(t.type==="exam"){const a=Number(t.questionCount)||0,i=[];return a>0&&i.push(`${a} câu`),n&&i.push(n),i.length>0?i.join(" · "):"40 phút"}return n||"15 phút"}function Co(t){const n=String(t||"").trim();if(!n)return"Không hạn";const a=n.match(/(\d{1,2})\/(\d{1,2})/);if(a)return`${a[1].padStart(2,"0")}/${a[2].padStart(2,"0")}`;const i=n.match(/(\d{4})-(\d{2})-(\d{2})/);return i?`${i[3]}/${i[2]}`:n.slice(0,16)}function Wi(t){if(!t)return"Không hạn · không giới hạn";const n=Co(t.dueDate),a=Number(t.maxAttempts)||0,i=a>0?`tối đa ${a} lần`:"không giới hạn";return`${n} · ${i}`}function Io(t){const n=String(t||"").trim();if(!n)return null;const a=n.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})(?:[^\d]+(\d{1,2}):(\d{2}))?/);if(a){const s=Number(a[1]),r=Number(a[2])-1,l=Number(a[3]),m=a[4]!==void 0?Number(a[4]):23,d=a[5]!==void 0?Number(a[5]):59,u=new Date(l,r,s,m,d,0);return Number.isNaN(u.getTime())?null:u.getTime()}const i=Date.parse(n);return Number.isFinite(i)?i:null}function Gi(t){const n=ge(t),a=tt(n.targetClass),i=wo(n.targetClass),s=Array.isArray(n.units)?n.units:[],r=s.length,l=s.reduce((M,B)=>M+(B.items||[]).length,0),m=s.filter(M=>M.visible!==!1).length,d=s.some(M=>(M.items||[]).length===0),u=!!(n.title.trim()&&n.subtitle.trim()&&n.instructorName.trim()),h=i>0||a.length>0;let f;l===0?f={done:!1,cls:"is-todo",label:"Cần làm"}:d||m===0?f={done:!1,cls:"is-wip",label:"Đang soạn"}:f={done:!0,cls:"is-done",label:"Đã xong"};const y=!!(n.gradingPolicy&&n.gradingPolicy.configured===!0),b=n.status==="published",x={info:{done:u,cls:u?"is-done":"is-todo",label:u?"Đã xong":"Cần làm"},students:{done:h,cls:h?"is-done":"is-todo",label:h?"Đã xong":"Cần làm"},content:f,grading:{done:y,cls:y?"is-done":"is-todo",label:y?"Đã xong":"Cần làm"},publish:{done:b,cls:b?"is-done":"is-draft",label:b?"Đã xuất bản":"Chưa xuất bản"}},E=Object.values(x).filter(M=>M.done).length,_=5-E,D=Math.round(E/5*100),L=E>=4;return{items:x,doneCount:E,remaining:_,pct:D,readyToPublish:L,totalUnits:r,totalItems:l,studentCount:i,selectedClasses:a}}function Gn(t){const n=ge(t),a=Ri(n),i=tt(n.targetClass),s=new Set(i.map(g=>g.trim()).filter(Boolean));a.forEach(g=>{const S=String(g.className||"").trim();S&&s.add(S)});const r=Array.from(s);let l=String(e.courseStudioProgressClassFilter||"ALL");l!=="ALL"&&!r.some(g=>g.toUpperCase()===l.toUpperCase())&&(l="ALL");const m=l==="ALL"?a:a.filter(g=>String(g.className||"").trim().toUpperCase()===l.toUpperCase()),d=[];(n.units||[]).forEach((g,S)=>{!g||g.visible===!1||(g.items||[]).forEach((T,C)=>{!T||T.visible===!1||d.push({unit:g,uIdx:S,item:T,iIdx:C,linearIdx:d.length})})});const u=Array.isArray(e.data?.courseReminders)?e.data.courseReminders:[],h=new Set(u.filter(g=>g&&g.courseId===n.id).map(g=>String(g.studentCode||"").trim().toUpperCase())),f=Date.now(),y=m.map((g,S)=>{const T=String(g.code||"").trim().toUpperCase(),C=g.courseProgress?.[n.id]||{items:{}},A=Ut(n,C,g.code);let F=-1,V=null;d.forEach(j=>{const H=A.itemStatusMap[j.item.id];H&&(H.completed||H.pct>0)&&(F=Math.max(F,j.linearIdx)),C.lastItemId&&C.lastItemId===j.item.id&&(V=j,F=Math.max(F,j.linearIdx))});let G="Chưa bắt đầu";if(A.totalItems>0&&A.doneItems>=A.totalItems)G="Đã hoàn thành";else if(A.overallPct>0||A.doneItems>0||V){const j=V||A.resumeTarget;if(j&&j.unit&&j.item){const H=String(j.unit.title||"").trim();let O=String(j.item.title||"").trim();const P=H.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),R=O.replace(new RegExp(`^(?:E\\d+\\s+)?${P}\\s*[:·–-]?\\s*`,"i"),"").trim();R.length>=3&&(O=R),G=H?`${H} · ${O}`:O}}let q=0;return d.forEach(j=>{if(j.item.type!=="exam"||j.item.required===!1)return;const H=A.itemStatusMap[j.item.id];if(H&&H.completed)return;const O=Io(j.item.dueDate),P=O!==null&&O<f,R=F>j.linearIdx;(P||R)&&(q+=1)}),{student:g,codeUpper:T,avatarIdx:S%6,initials:bt(g.name||g.code),currentLesson:G,overallPct:A.overallPct,avgScore:A.avgScore,doneItems:A.doneItems,totalItems:A.totalItems,overdueExams:q,reminded:h.has(T)}}),b=y.filter(g=>g.overallPct>0).map(g=>g.overallPct),x=b.length>0?b.reduce((g,S)=>g+S,0)/b.length:0,E=Math.max(25,Math.round(.6*x)),_=y.map(g=>{let S="on_track",T="is-ontrack",C="Đúng tiến độ",A=!1;return g.overallPct===0&&g.doneItems===0?(S="not_started",T="is-notstarted",C="Chưa bắt đầu",A=!0):g.overdueExams>0?(S="overdue_exam",T="is-overdue",C=`Nợ ${g.overdueExams} đề thi`,A=!0):g.overallPct<E&&(S="behind",T="is-behind",C="Chậm tiến độ",A=!0),{...g,statusKey:S,statusCls:T,statusLabel:C,needsRemind:A}}),D=_.filter(g=>g.needsRemind),L=e.courseStudioProgressNeedsRemindOnly?D:_,M=_.map(g=>g.avgScore).filter(g=>g!==null&&Number.isFinite(g)),B=M.length>0?M.reduce((g,S)=>g+S,0)/M.length:null;return{allRows:_,visibleRows:L,needsRemindRows:D,classOptions:r,activeClassFilter:l,kpi:{total:_.length,inProgress:_.filter(g=>g.overallPct>0).length,notStarted:_.filter(g=>g.overallPct===0).length,avgScore:B}}}function Eo(t,n){if(!n||n.length===0){U("Chưa có dữ liệu học sinh để xuất file.","warning");return}const i="\uFEFF"+[["MaHS","HoTen","Lop","DangHocO","TienDo(%)","DiemTB","TrangThai"],...n.map(m=>[m.student.code||"",m.student.name||"",m.student.className||"",m.currentLesson,`${m.overallPct}%`,m.avgScore!==null&&Number.isFinite(m.avgScore)?Ze(m.avgScore):"–",m.statusLabel])].map(m=>m.map(d=>`"${String(d).replace(/"/g,'""')}"`).join(",")).join(`
`),s=new Blob([i],{type:"text/csv;charset=utf-8;"}),r=document.createElement("a");r.href=URL.createObjectURL(s);const l=String(t?.title||"khoa_hoc").toLowerCase().replace(/[^a-z0-9]+/gi,"_").replace(/^_+|_+$/g,"").slice(0,40)||"khoa_hoc";r.download=`tien_do_${l}.csv`,r.click(),setTimeout(()=>{try{URL.revokeObjectURL(r.href)}catch{}},1e3),U("Đã xuất bảng tiến độ học sinh (.csv)!","success")}async function To({courseId:t,studentCodes:n,message:a,reason:i}){if(Un||!t||!Array.isArray(n)||n.length===0)return null;Un=!0;try{const s=await fetch("/api/course/remind",{method:"POST",headers:ye({"Content-Type":"application/json"}),body:JSON.stringify({courseId:t,studentCodes:n,message:String(a||"").trim(),reason:String(i||"").trim()})}),r=await s.json().catch(()=>({}));return!s.ok||!r.ok?(U(r.error||"Không thể gửi nhắc nhở. Vui lòng thử lại.","error"),null):(e.data&&(e.data.courseReminders=Array.isArray(r.courseReminders)?r.courseReminders:e.data.courseReminders||[]),U(`Đã gửi nhắc nhở tới ${r.sentCount||n.length} học sinh!`,"success"),I(),r)}catch{return U("Lỗi kết nối khi gửi nhắc nhở.","error"),null}finally{Un=!1}}function zi(t,n){if(!t||!Array.isArray(n)||n.length===0){U("Không có học sinh nào cần nhắc nhở.","info");return}const a=n.length>1,i=n[0],s=a?`Cô Mai nhắc các em tiếp tục hoàn thành bài học và đề thi trong khóa "${t.title}" nhé!`:`Cô Mai nhắc ${i.student.name} (${i.statusLabel.toLowerCase()}) tiếp tục hoàn thành bài học trong khóa "${t.title}" nhé!`,r=n.slice(0,6).map(u=>`<span class="cadmin-chip is-muted">${c(u.student.name)} (${c(u.student.code)})</span>`).join(""),l=n.length>6?`<span class="cadmin-chip is-muted">+${n.length-6} học sinh khác</span>`:"";Ie(a?`Gửi nhắc nhở (${n.length} học sinh)`:`Nhắc nhở ${i.student.name}`,`
        <div class="cadmin-shell cadmin-modal-scope cadmin-remind-modal">
          <div>
            <div class="text-xs font-bold uppercase tracking-wider text-ink-muted mb-2">Người nhận (${n.length})</div>
            <div class="flex flex-wrap gap-1.5">${r}${l}</div>
          </div>
          <div class="cadmin-field">
            <label for="cadmin-remind-message" class="cadmin-field-label">Lời nhắn gửi học sinh</label>
            <textarea id="cadmin-remind-message" class="cadmin-textarea" rows="3">${c(s)}</textarea>
          </div>
          <div class="flex flex-wrap items-center justify-end gap-2.5 pt-2">
            <button type="button" id="btn-cadmin-remind-cancel" class="cadmin-btn-outline cadmin-btn-sm">Hủy</button>
            <button type="button" id="btn-cadmin-confirm-remind" class="cadmin-btn-primary cadmin-btn-sm">
              Gửi nhắc nhở (${n.length})
            </button>
          </div>
        </div>
      `,"max-w-lg");const m=document.getElementById("btn-cadmin-remind-cancel");m&&(m.onclick=ie);const d=document.getElementById("btn-cadmin-confirm-remind");d&&(d.onclick=async()=>{d.disabled=!0,d.textContent="Đang gửi...";const u=document.getElementById("cadmin-remind-message"),h=u?u.value.trim():s,f=n.map(b=>b.student.code).filter(Boolean),y=a?"Cần nhắc nhở tiến độ":i.statusLabel;ie(),await To({courseId:t.id,studentCodes:f,message:h,reason:y})})}function ja(){const t=e.courseStudioItemDraft;if(!t)return;const n=t.type||"lecture",a=tn(n),i=String(t.title||"").trim()||"Chưa đặt tên mục",s=Ua(t),r=document.getElementById("cadmin-preview-icon");r&&(r.className=`cadmin-item-icon is-${n}`,r.innerHTML=Da(n));const l=document.getElementById("cadmin-preview-title");l&&(l.textContent=i);const m=document.getElementById("cadmin-preview-meta");m&&(m.textContent=s);const d=document.getElementById("cadmin-preview-badge");d&&(d.className=`cadmin-chip is-${n}`,d.textContent=a);const u=document.getElementById("cadmin-crumb-item-title");u&&(u.textContent=i);const h=document.getElementById("cadmin-step1-summary");h&&(h.textContent=`${a} · ${i}`);const f=document.getElementById("cadmin-step2-summary");f&&(f.textContent=s);const y=document.getElementById("cadmin-step3-summary");y&&(y.textContent=Wi(t));const b=document.getElementById("cadmin-step4-summary");b&&(b.textContent=`${t.visible!==!1?"Hiển thị":"Đang ẩn"} · ${t.required!==!1?"Bắt buộc":"Tự chọn"}`)}function ce(){const t=e.courseStudioDraft;if(!t)return;const n=document.getElementById("cadmin-info-title")||document.getElementById("cstudio-info-title")||document.getElementById("cstudio-title-input");n&&(t.title=n.value);const a=document.getElementById("cadmin-info-desc")||document.getElementById("cstudio-info-desc");a&&(t.subtitle=a.value);const i=document.getElementById("cadmin-info-instructor")||document.getElementById("cstudio-info-instructor");i&&(t.instructorName=i.value.trim()||"Cô Mai Huỳnh");const s=document.getElementById("cadmin-week-label")||document.getElementById("cstudio-week-label");s&&(t.weekLabel=s.value);const r=document.getElementById("cadmin-weekly-schedule")||document.getElementById("cstudio-weekly-schedule");r&&(t.weeklySchedule=r.value);const l=document.getElementById("cadmin-meet-url")||document.getElementById("cstudio-meet-url");l&&(t.meetUrl=l.value.trim());const m=document.getElementById("cadmin-grading-scale"),d=document.getElementById("cadmin-grading-pass"),u=document.getElementById("cadmin-grading-attempts"),h=document.getElementById("cadmin-grading-due-days"),f=document.getElementById("cadmin-grading-late");if(m||d||u||h||f){if(t.gradingPolicy=t.gradingPolicy||{scale:10,passScore:5,defaultMaxAttempts:2,defaultDueDays:7,latePolicy:"allow",configured:!1},m){const x=Number(m.value);Number.isFinite(x)&&x>0&&(t.gradingPolicy.scale=x)}if(d){const x=Number(d.value);Number.isFinite(x)&&x>=0&&(t.gradingPolicy.passScore=x)}if(u){const x=parseInt(u.value,10);Number.isFinite(x)&&x>=0&&(t.gradingPolicy.defaultMaxAttempts=x)}if(h){const x=parseInt(h.value,10);Number.isFinite(x)&&x>=0&&(t.gradingPolicy.defaultDueDays=x)}f&&(t.gradingPolicy.latePolicy=f.value||"allow")}const y=document.getElementById("cadmin-publish-open-at"),b=document.getElementById("cadmin-publish-close-at");if((y||b)&&(t.publishSettings=t.publishSettings||{mode:"immediate",openAt:"",closeAt:"",allowPreviewBeforeOpen:!1,showInCatalog:!0},y&&(t.publishSettings.openAt=y.value||""),b&&(t.publishSettings.closeAt=b.value||"")),e.courseStudioItemDraft){const x=e.courseStudioItemDraft,E=document.getElementById("cadmin-item-title")||document.getElementById("cstudio-item-title");E&&(x.title=E.value);const _=document.getElementById("cadmin-item-questions")||document.getElementById("cstudio-item-questions");if(_){const T=parseInt(_.value,10);x.questionCount=Number.isFinite(T)&&T>=0?T:0}const D=document.getElementById("cadmin-item-duration")||document.getElementById("cstudio-item-duration");D&&(x.duration=D.value);const L=document.getElementById("cadmin-item-exam-select")||document.getElementById("cstudio-item-exam-select");L&&(x.examId=L.value);const M=document.getElementById("cadmin-item-due")||document.getElementById("cstudio-item-due");M&&(x.dueDate=M.value);const B=document.getElementById("cadmin-item-attempts")||document.getElementById("cstudio-item-attempts");if(B){const T=parseInt(B.value,10);x.maxAttempts=Number.isFinite(T)&&T>=0?T:0}const g=document.getElementById("cadmin-item-url")||document.getElementById("cstudio-item-url");g&&(x.url=g.value.trim());const S=document.getElementById("cadmin-item-content")||document.getElementById("cstudio-item-content");S&&(x.rawContent=S.value,x.content=en(S.value))}}async function xe({publish:t=!1,unpublish:n=!1,silent:a=!1,nextView:i=null}={}){if(fe||!e.courseStudioDraft)return!1;ce(),e.courseStudioView==="item_editor"&&Vi();const s=e.courseStudioDraft,r=String(s.title||"").trim();if(!r){if(a)return!1;e.courseFormError="Vui lòng nhập Tên khóa học trước khi lưu.",e.courseStudioView="info",I();const b=document.getElementById("cadmin-info-title")||document.getElementById("cstudio-title-input");return b&&b.focus(),!1}s.title=r,t?s.status="published":n&&(s.status="draft"),Na(s),e.data.courses=Array.isArray(e.data.courses)?e.data.courses:[];const l=e.data.courses.slice(),m=ge(JSON.parse(JSON.stringify(s)));Na(m);const d=_e(),h=tt(m.targetClass).filter(b=>!d.some(x=>x.toUpperCase()===b.toUpperCase()));if(h.length>0){e.data.classInfo=e.data.classInfo||{};const b=[...d,...h];e.data.classInfo.classes=b,e.data.classes=[...b]}const f=e.data.courses.findIndex(b=>b.id===(e.courseEditingId||m.id));f>=0?e.data.courses[f]=m:e.data.courses.push(m),fe=!0,e.courseFormError="",a||I();const y=await Ee(!0);return fe=!1,y?(e.courseEditingId=m.id,e.courseStudioDraft=ge(JSON.parse(JSON.stringify(m))),i&&(e.courseStudioView=i),e.courseStudioView==="item_editor"&&jt(),Z(),I(),a||U(t?"Đã xuất bản khóa học cho học sinh!":n?"Đã chuyển khóa học về Bản nháp.":"Đã lưu thay đổi khóa học!","success"),!0):(e.data.courses=l,e.courseFormError="Không thể lưu khóa học lên máy chủ. Vui lòng thử lại.",I(),!1)}function zn(){Wn(),e.courseStudioDraft=ge({id:`course-${Date.now()}`,title:"",subtitle:"",targetClass:"",status:"draft",weeklySchedule:"",weekLabel:"",meetUrl:"",instructorName:e.currentUser?.name||"Cô Mai Huỳnh",rating:"5,0",ratingCount:0,coverImage:"",gradient:"from-rose-600 to-red-700",progress:0,gradingPolicy:{scale:10,passScore:5,defaultMaxAttempts:2,defaultDueDays:7,latePolicy:"allow",configured:!1},publishSettings:{mode:"immediate",openAt:"",closeAt:"",allowPreviewBeforeOpen:!1,showInCatalog:!0},units:[],schedule:[],lessons:[]}),Na(e.courseStudioDraft),e.courseStudioView="info",e.courseStudioReturnView="hub",e.courseStudioTopicIdx=0,e.courseStudioExpandedUnits={},e.courseStudioSelectedUnitIdx=-1,e.courseStudioSelectedItemIdx=-1,jt(),e.courseSubTab="editor",e.courseJourneyCourseId=null,Z(),I()}function an(t,n={}){const a=(e.data?.courses||[]).find(m=>m.id===t);if(!a)return;Wn();const i=ge(JSON.parse(JSON.stringify(a)));e.courseEditingId=i.id,e.courseStudioDraft=i;const s=i.units.findIndex(m=>(m.items||[]).length>0),r=s>=0?s:0,l={};i.units[r]&&(l[i.units[r].id]=!0),e.courseStudioView=n.view||"hub",e.courseStudioReturnView="hub",e.courseStudioTopicIdx=r,e.courseStudioExpandedUnits=l,e.courseStudioSelectedUnitIdx=r,e.courseStudioSelectedItemIdx=0,jt(),e.courseSubTab="editor",e.courseJourneyCourseId=null,n.silent||(Z(),I())}function Ki(t,n,{isNew:a=!1}={}){const i=e.courseStudioDraft;!i||!i.units?.[t]?.items?.[n]||(e.courseStudioTopicIdx=t,e.courseStudioSelectedUnitIdx=t,e.courseStudioSelectedItemIdx=n,e.courseStudioEditorStep=1,e.courseStudioIsNewItem=!!a,jt(),e.courseStudioView="item_editor",Z(),I())}function sn(t,n,a,i){const s=e.courseStudioDraft;if(!s||!Array.isArray(s.units))return!1;const r=s.units[t],l=s.units[a];if(!r||!l||n<0||n>=r.items.length||i<0||i>=l.items.length||t===a&&n===i)return!1;const m=e.courseStudioSelectedUnitIdx>=0&&e.courseStudioSelectedItemIdx>=0?s.units[e.courseStudioSelectedUnitIdx]?.items[e.courseStudioSelectedItemIdx]:null,[d]=r.items.splice(n,1);return l.items.splice(i,0,d),m&&s.units.forEach((u,h)=>{const f=u.items.indexOf(m);f>=0&&(e.courseStudioSelectedUnitIdx=h,e.courseStudioSelectedItemIdx=f)}),jt(),I(),xe({publish:!1,silent:!0}),!0}function rn(t,n){const a=e.courseStudioDraft;if(!a||!Array.isArray(a.units)||t<0||n<0||t>=a.units.length||n>=a.units.length||t===n)return!1;const i=a.units[e.courseStudioTopicIdx]||null,[s]=a.units.splice(t,1);if(a.units.splice(n,0,s),i){const r=a.units.indexOf(i);r>=0&&(e.courseStudioTopicIdx=r,e.courseStudioSelectedUnitIdx=r)}return jt(),I(),xe({publish:!1,silent:!0}),!0}function Ao(t=0,n="ENGLISH 12"){const a=`${Math.max(0,Math.min(100,Math.round(Number(t)||0)))}%`,i=String(n||"ENGLISH 12").trim().slice(0,14).toUpperCase();return`
      <svg viewBox="0 0 640 176" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Minh họa chuyến xe học tập London">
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
          <text x="243" y="73" text-anchor="middle" font-family="Outfit, Be Vietnam Pro, sans-serif" font-size="13.5" font-weight="900" fill="var(--cj-bus-dark)">${c(a)}</text>
        </g>

        <!-- Double-Decker Bus -->
        <g>
          <rect x="184" y="96" width="120" height="58" rx="11" fill="var(--cj-bus)" />
          <rect x="184" y="138" width="120" height="16" rx="4" fill="var(--cj-bus-dark)" />
          <rect x="188" y="122" width="112" height="4" fill="var(--cj-sun)" opacity="0.9" />
          <!-- Destination Sign -->
          <rect x="206" y="88" width="76" height="12" rx="4" fill="var(--cj-bus-dark)" />
          <text x="244" y="97" text-anchor="middle" font-family="Outfit, Be Vietnam Pro, sans-serif" font-size="7.5" font-weight="800" fill="#ffffff" letter-spacing="0.4">${c(i)}</text>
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
    `}function Mo(){return`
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
    `}function Lo(t){if(e.currentUser?.role==="teacher"){an(t);return}const n=(e.data?.courses||[]).find(i=>i.id===t),a=n?ge(n):null;if(a){if(e.courseJourneyCourseId=a.id,e.courseJourneyTab="journey",e.courseJourneySelectedDay=null,!e.courseJourneyExpandedUnits[a.id]){const i=a.units.filter(l=>l&&l.visible!==!1),r=i.find(l=>(l.items||[]).some(m=>m.visible!==!1))||i[0];e.courseJourneyExpandedUnits[a.id]=r?{[r.id]:!0}:{}}e.screen="student",e.studentTab="courses",e.courseJourneyPreviewMode=!1,e.courseJourneyReturnTarget="list",Z(),I(),De()}}function Bo(t){const n=String(t||"").trim(),a=n.match(/^(.*?)\s*([·–-])\s*([^·–-]+)$/);return a?`${c(a[1])} ${c(a[2])} <span>${c(a[3])}</span>`:c(n)}function No(t){const n=String(t?.title||"ENGLISH").trim();return(n.split(/[·–-]/)[0].trim()||n).slice(0,14)}function jc(t){return t==="soon"?{cls:"is-soon",label:"SẮP ĐI"}:t==="due"?{cls:"is-due",label:"HẠN NỘP"}:t==="quiz"?{cls:"is-quiz",label:"KIỂM TRA"}:{cls:"is-upcoming",label:"SẮP TỚI"}}function Ji(t){const n=Me(),a=e.currentUser?.role==="teacher"&&!e.previewingAsStudent?e.currentUser?.code||"COMAI":n?.code||e.currentUser?.code||"",i=Ut(t,null,a),{course:s,cp:r,itemStatusMap:l,resumeTarget:m}=i,d=["journey","handbook"].includes(e.courseJourneyTab)?e.courseJourneyTab:"journey",u=e.data?.teacherAccount?.avatarUrl||"",h=$o(s.instructorName),f=u?`<img src="${c(u)}" alt="${c(s.instructorName)}" />`:c(h),y=No(s),b=e.courseJourneyExpandedUnits[s.id]||{},x=s.units.map((L,M)=>({unit:L,uIdx:M})).filter(({unit:L})=>L&&L.visible!==!1),E=x.find(({unit:L})=>(L.items||[]).some(M=>M.visible!==!1)),_=E?E.uIdx:x[0]?.uIdx??-1;let D="";if(d==="journey"){const L=m?`
          <div class="cjourney-resume-card">
            <div class="cjourney-resume-play" aria-hidden="true">${w.play}</div>
            <div class="cjourney-resume-copy">
              <span class="text-xs font-bold opacity-80">Đang dừng ở</span>
              <span class="text-sm font-extrabold truncate">${c(m.item.title)}</span>
            </div>
            <button
              type="button"
              id="btn-journey-resume"
              data-resume-item="${m.uIdx}:${m.iIdx}"
              class="btn-cobalt cjourney-resume-btn cursor-pointer"
            >Đi tiếp</button>
          </div>
        `:"",M=x.length===0?'<div class="cjourney-station-card"><p class="text-sm text-ink-muted m-0">Cô Mai đang chuẩn bị các trạm bài học cho khóa này.</p></div>':x.map(({unit:B,uIdx:g},S)=>{const T=(B.items||[]).map((P,R)=>({item:P,origIdx:R})).filter(P=>P.item.visible!==!1),C=T.length>0,A=C&&(Object.prototype.hasOwnProperty.call(b,B.id)?!!b[B.id]:g===_),F=C?A?"is-bus":"is-num":"is-lock",V=C?A?w.bus:String(S+1):w.lock;let G=0;const q={lecture:0,document:0,exam:0,link:0};T.forEach(({item:P})=>{l[P.id]?.completed&&(G+=1),q[P.type]=(q[P.type]||0)+1});const j=[];q.lecture>0&&j.push(`${q.lecture} bài giảng`),q.document>0&&j.push(`${q.document} tài liệu`),q.exam>0&&j.push(`${q.exam} đề thi`),q.link>0&&j.push(`${q.link} liên kết`);const H=C?`Đã dùng ${G}/${T.length} vé${j.length?` · ${j.join(" · ")}`:""}`:"Sắp mở · cô Mai đang chuẩn bị";let O="";return C&&A?O=T.map(({item:P,origIdx:R})=>{const z=l[P.id]||{pct:0,completed:!1,score:null},ne=P.type==="document"?"is-doc":P.type==="lecture"?"is-lecture":P.type==="link"?"is-link":"is-exam",Q=[tn(P.type)];P.type==="exam"&&P.questionCount>0&&Q.push(`${P.questionCount} câu`),P.duration&&Q.push(P.duration);const se=!z.completed&&z.pct>0&&z.pct<100?z.pct:P.type==="exam"&&z.score!==null?100:0;let te='<span class="cjourney-stamp is-new"><span>MỚI</span></span>';return P.type==="exam"&&z.score!==null&&Number.isFinite(z.score)?te=`<span class="cjourney-stamp is-score"><span>${c(Ze(z.score))}</span><small style="font-size:0.54rem;font-weight:800;">ĐIỂM</small></span>`:z.completed||z.pct>=100?te='<span class="cjourney-stamp is-done"><span>XONG</span></span>':z.pct>0&&(te=`<span class="cjourney-stamp is-progress"><span>${Math.round(z.pct)}%</span></span>`),`
                        <button
                          type="button"
                          data-open-journey-item="${g}:${R}"
                          class="cjourney-ticket cursor-pointer"
                        >
                          <span class="cjourney-ticket-stub ${ne}" aria-hidden="true">
                            ${So(P.type)}
                          </span>
                          <span class="cjourney-ticket-body">
                            <span class="cjourney-ticket-title">${c(P.title)}</span>
                            <span class="cjourney-ticket-meta">${c(Q.join(" · "))}</span>
                            ${se>0?`<span class="cjourney-ticket-bar" aria-hidden="true"><span class="cjourney-ticket-bar-fill" style="width:${se}%"></span></span>`:""}
                          </span>
                          ${te}
                        </button>
                      `}).join(""):C&&(O=`<div class="cjourney-mini-stamps">${T.slice(0,12).map(({item:R})=>{const z=l[R.id]||{pct:0,completed:!1,score:null};return`<span class="cjourney-mini-stamp ${R.type==="exam"&&z.score!==null?"is-score":z.completed||z.pct>=100?"is-done":z.pct>0?"is-progress":""}" title="${c(R.title)}"></span>`}).join("")}</div>`),`
                  <article class="cjourney-station">
                    <span class="cjourney-station-node ${F}" aria-hidden="true">${V}</span>
                    <div class="cjourney-station-card">
                      <button
                        type="button"
                        ${C?`data-toggle-journey-station="${g}"`:"disabled"}
                        class="cjourney-station-head ${C?"cursor-pointer":""}"
                        aria-expanded="${C?String(A):"false"}"
                      >
                        <span class="min-w-0 flex-1">
                          <span class="block text-xs font-extrabold uppercase tracking-wider" style="color: var(--color-accent);">TRẠM ${S+1}</span>
                          <span class="block text-base font-extrabold font-display mt-0.5" style="color: var(--color-ink);">${c(B.title)}</span>
                          <span class="block text-xs font-semibold mt-0.5" style="color: var(--color-muted);">${c(H)}</span>
                        </span>
                        ${C?`<span class="shrink-0" style="color: var(--color-muted);">${A?w.chevronUp:w.chevronDown}</span>`:""}
                      </button>
                      ${O}
                    </div>
                  </article>
                `}).join("");D=`
        ${L}
        <h2 class="cjourney-section-title">Các trạm trên hành trình</h2>
        <div class="cjourney-timeline">
          ${M}
        </div>
      `}else{const L=Ri(s),M=["#e11d48","#f59e0b","#10b981","#2563eb"],B=L.slice(0,4).map((S,T)=>`<span class="cjourney-passenger-chip" style="background-color:${M[T%M.length]};" title="${c(S.name)}">${c(bt(S.name))}</span>`).join(""),g=L.length>4?`<span class="cjourney-passenger-chip" style="background-color: var(--color-primary-dark, #7f1d1d);">+${L.length-4}</span>`:"";D=`
        <section class="cjourney-passport-card" aria-label="Hộ chiếu học tập">
          <div class="text-xs font-extrabold uppercase tracking-widest opacity-80">HỘ CHIẾU HỌC TẬP</div>
          <h2 class="text-lg sm:text-xl font-black font-display mt-1 mb-0 text-white">${c(s.title)}</h2>
          <div class="cjourney-passport-stamps">
            <div class="cjourney-passport-stamp">
              <span class="text-base font-black leading-none">${x.length}</span>
              <span class="text-[10px] font-extrabold mt-1">TRẠM</span>
            </div>
            <div class="cjourney-passport-stamp">
              <span class="text-base font-black leading-none">${i.totalItems}</span>
              <span class="text-[10px] font-extrabold mt-1">BÀI</span>
            </div>
            <div class="cjourney-passport-stamp">
              <span class="text-base font-black leading-none">${i.doneItems}/${i.totalItems}</span>
              <span class="text-[10px] font-extrabold mt-1">XONG</span>
            </div>
            <div class="cjourney-passport-stamp">
              <span class="text-base font-black leading-none">${i.avgScore!==null?c(Ze(i.avgScore)):"–"}</span>
              <span class="text-[10px] font-extrabold mt-1">ĐIỂM TB</span>
            </div>
          </div>
        </section>

        <div class="cjourney-notebook-card">
          ${c(s.subtitle||"Khóa học tiếng Anh bám sát chương trình và cấu trúc đề thi THPT. Mỗi trạm (Unit) gồm bài giảng từ vựng, ngữ pháp, tài liệu, trò chơi luyện tập và đề thi chấm điểm tự động.")}
        </div>

        <div class="cjourney-passengers-card">
          <div class="min-w-0">
            <div class="text-xs font-extrabold uppercase tracking-wider mb-2" style="color: var(--color-accent);">HÀNH KHÁCH CÙNG CHUYẾN</div>
            <div class="cjourney-avatar-stack">
              ${L.length>0?B+g:'<span class="text-xs font-semibold" style="color: var(--color-muted);">Đang cập nhật danh sách lớp</span>'}
            </div>
          </div>
          <div class="text-xs sm:text-sm font-extrabold tabular-nums" style="color: var(--color-ink);">
            ${c(s.title)} · ${L.length} học sinh
          </div>
        </div>
      `}return`
      <div class="cjourney-page">
        <div class="cjourney-container">
          <section class="cjourney-hero" aria-label="Tổng quan khóa học">
            <div class="cjourney-topbar">
              <button type="button" id="btn-journey-back" class="cjourney-round-btn cursor-pointer" aria-label="Quay lại danh sách khóa học" title="Quay lại">
                ${w.backArrow}
              </button>
              <button type="button" id="btn-journey-bookmark" class="cjourney-round-btn ${r.bookmarked?"is-bookmarked":""} cursor-pointer" aria-label="Đánh dấu khóa học" aria-pressed="${r.bookmarked?"true":"false"}">
                ${r.bookmarked?w.bookmarkFilled:w.bookmark}
              </button>
            </div>

            <span class="cjourney-badge-pill">Hành trình học tập</span>
            <h1 class="cjourney-hero-title">${Bo(s.title)}</h1>
            <div class="cjourney-hero-sub">
              <span class="cjourney-avatar-hm">${f}</span>
              <span>${c(s.instructorName)} dẫn đường · ${i.totalItems} bài học</span>
            </div>

            <div class="cjourney-hero-svg-wrap">
              ${Ao(i.overallPct,y)}
            </div>
          </section>

          <div class="cjourney-stats-pair">
            <div class="cjourney-stat-card">
              <span class="cjourney-stat-icon" aria-hidden="true">${w.bookOpen}</span>
              <div class="min-w-0">
                <div class="cjourney-stat-val">${i.doneLectures}/${i.totalLectures}</div>
                <div class="cjourney-stat-lbl">bài đã đọc</div>
              </div>
            </div>
            <div class="cjourney-stat-card">
              <span class="cjourney-stat-icon" aria-hidden="true">${w.clipboard}</span>
              <div class="min-w-0">
                <div class="cjourney-stat-val">${i.doneExams}/${i.totalExams}</div>
                <div class="cjourney-stat-lbl">đề đã làm</div>
              </div>
            </div>
          </div>

          <nav class="cjourney-tabs" role="tablist" aria-label="Chuyển mục trong khóa học">
            <button type="button" role="tab" aria-selected="${d==="journey"}" data-journey-tab="journey" class="cjourney-tab ${d==="journey"?"is-active":""} cursor-pointer">
              ${w.bus}
              <span>Hành trình</span>
            </button>
            <button type="button" role="tab" aria-selected="${d==="handbook"}" data-journey-tab="handbook" class="cjourney-tab ${d==="handbook"?"is-active":""} cursor-pointer">
              ${w.bookOpen}
              <span>Sổ tay lớp</span>
            </button>
          </nav>

          ${D}
        </div>
        <div class="cjourney-footer-wave">
          ${Mo()}
        </div>
      </div>
    `}function Kn(){return e.currentUser?.role==="teacher"&&e.teacherTab==="courses"&&e.courseSubTab==="editor"&&e.courseStudioView==="preview"}function _o({url:t,title:n="",fileName:a="",isDocx:i=!1,isText:s=!1,viewerIdPrefix:r="journey"}){const l=String(n||a||"Xem trước tài liệu").trim(),m=i?document.getElementById(`${r}-docx-viewer`):s?document.getElementById(`${r}-text-viewer`):null;let d="";if(i&&m){const b=m.cloneNode(!0);b.querySelectorAll("section.docx").forEach(x=>{x.style.zoom="1"}),d=`<div class="docx-wrap">${b.innerHTML}</div>`}else if(s&&m)d=`<pre class="text-wrap">${c(m.textContent||"")}</pre>`;else if(t){k.open(t,"_blank","noopener,noreferrer")||U("Trình duyệt đã chặn cửa sổ mới. Vui lòng cho phép mở tab mới.","warning");return}const u=`<!DOCTYPE html><html lang="vi"><head><meta charset="UTF-8" /><meta name="viewport" content="width=device-width,initial-scale=1.0" /><title>${c(l)}</title><style>*{box-sizing:border-box}body{margin:0;font-family:"Be Vietnam Pro",system-ui,-apple-system,sans-serif;background:#f1f5f9;color:#0f172a}.bar{position:sticky;top:0;z-index:10;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 14px;background:#ffffff;border-bottom:1px solid #e2e8f0}.bar-title{font-weight:800;font-size:14px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.bar-actions{display:flex;gap:8px;flex-shrink:0}.btn{display:inline-flex;align-items:center;justify-content:center;padding:8px 14px;border-radius:9999px;font-size:13px;font-weight:700;text-decoration:none;cursor:pointer;border:1px solid #cbd5e1;background:#fff;color:#0f172a;white-space:nowrap}.btn-primary{background:#155e94;border-color:#155e94;color:#fff}.main{max-width:960px;margin:16px auto;padding:0 12px 40px}.docx-wrap{background:#334155;padding:16px;border-radius:16px;overflow-x:auto;touch-action:pan-x pan-y pinch-zoom}.docx-wrap .docx-wrapper{background:transparent!important;padding:0!important;display:flex;flex-direction:column;align-items:center;gap:14px;width:100%}.docx-wrap section.docx{margin:0 auto!important;box-shadow:0 8px 24px rgba(0,0,0,.22)}.text-wrap{background:#fff;border:1px solid #e2e8f0;border-radius:16px;padding:20px;white-space:pre-wrap;word-break:break-word;font-family:inherit;font-size:15px;line-height:1.7}@media (max-width:640px){.main{margin:10px auto;padding:0 8px 32px}.docx-wrap{padding:10px 6px;border-radius:12px}.text-wrap{padding:14px;font-size:14px}}@media print{.bar{display:none}body{background:#fff}.main{margin:0;padding:0;max-width:none}.docx-wrap{background:#fff;padding:0;overflow:visible}.docx-wrap section.docx{zoom:1!important;box-shadow:none!important}}</style></head><body><div class="bar"><div class="bar-title">${c(l)}</div><div class="bar-actions"><button type="button" class="btn" onclick="window.print()">In</button>${t?`<a class="btn btn-primary" href="${c(t)}" download>Tải file gốc</a>`:""}</div></div><div class="main">${d}</div><script>(function(){function fit(){var wrap=document.querySelector('.docx-wrap');if(!wrap)return;var pages=wrap.querySelectorAll('section.docx');if(!pages.length)return;var cs=getComputedStyle(wrap);var pad=(parseFloat(cs.paddingLeft)||0)+(parseFloat(cs.paddingRight)||0)+4;var avail=Math.max(220,wrap.clientWidth-pad);pages.forEach(function(p){p.style.zoom='1';var w=p.offsetWidth||794;if(w>avail){p.style.zoom=String(Math.max(0.25,Math.min(1,avail/w)));}});}if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',fit);}else{fit();}window.addEventListener('resize',fit);setTimeout(fit,80);})();<\/script></body></html>`,h=new Blob([u],{type:"text/html;charset=utf-8"}),f=URL.createObjectURL(h);if(!k.open(f,"_blank","noopener,noreferrer")){URL.revokeObjectURL(f),U("Trình duyệt đã chặn tab mới. Vui lòng cho phép mở cửa sổ bật lên.","warning");return}setTimeout(()=>URL.revokeObjectURL(f),6e4)}function Zi({url:t,fileName:n="",fileType:a="",title:i="",isDrive:s=!1,isWebLink:r=!1,linkPreview:l=null,viewerIdPrefix:m="journey",showDownloadAlways:d=!1}){const u=String(t||"").trim();if(!u)return{html:"",hasPreview:!1,isDocx:!1,isText:!1};const h=String(a||"").trim().toUpperCase(),f=String(n||"").trim().toLowerCase(),y=u.toLowerCase(),b=T=>T.test(y)||f&&T.test(f),x=h==="DOCX"||b(/\.docx(\?|$|#)/i),E=h==="PDF"||b(/\.pdf(\?|$|#)/i),_=["PNG","JPG","JPEG","WEBP","GIF"].includes(h)||b(/\.(png|jpe?g|webp|gif)(\?|$|#)/i),D=["MP3","WAV","OGG","M4A","AAC"].includes(h)||b(/\.(mp3|wav|ogg|m4a|aac)(\?|$|#)/i),L=["MP4","WEBM","MOV"].includes(h)||b(/\.(mp4|webm|mov)(\?|$|#)/i),M=["TXT","MD","CSV"].includes(h)||b(/\.(txt|md|csv)(\?|$|#)/i),B=["DOC","XLS","XLSX","PPT","PPTX"].includes(h)||b(/\.(doc|xlsx?|pptx?)(\?|$|#)/i);let g="",S=!1;if(r){S=!0;const T=String(l?.embedUrl||Fn(u)||"").trim();(l&&typeof l.embeddable=="boolean"?!!l.embeddable:!!T||!On(u))?g+=`
          <div class="drive-embed-stage">
            <iframe src="${c(T||u)}" sandbox="allow-scripts allow-same-origin allow-forms allow-popups" referrerpolicy="no-referrer" allowfullscreen class="drive-embed-iframe bg-white"></iframe>
          </div>
          <div class="p-3.5 rounded-2xl border border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
            <div class="flex items-center gap-2 min-w-0">
              <span class="px-2 py-0.5 rounded-md font-extrabold bg-sky-100 text-sky-900">WEB</span>
              <span class="font-mono truncate">${c(Hn(u))}</span>
            </div>
            <a href="${c(u)}" target="_blank" rel="noopener noreferrer" class="btn-cobalt w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2 rounded-full text-xs font-bold shrink-0">
              Mở trong tab mới ↗
            </a>
          </div>
          <p class="text-[11px] text-ink-muted">Nếu trang web đích hạn chế hiển thị trong khung nhỏ, em bấm <b>Mở trong tab mới</b> để xem đầy đủ nhé.</p>
        `:g+=Pi({url:u,title:i,preview:l,host:String(l?.host||et(u).host||""),showTryEmbedBtn:!1})}else if(s){const T=yo(u);T&&(S=!0,g+=`<div class="drive-embed-stage"><iframe src="${c(T)}" allow="autoplay; fullscreen" allowfullscreen class="drive-embed-iframe"></iframe></div>`),g+=`
        <div class="p-3.5 rounded-2xl border border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
          <div class="flex items-center gap-2 min-w-0">
            ${w.googleDrive}
            <span class="font-mono truncate">${c(ji(u))}</span>
          </div>
          <a href="${c(u)}" target="_blank" rel="noopener noreferrer" class="btn-cobalt w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2 rounded-full text-xs font-bold shrink-0">
            Mở trên Google Drive
          </a>
        </div>
      `}else{if(D)S=!0,g+=`<audio controls class="w-full max-w-full"><source src="${c(u)}" /></audio>`;else if(L)S=!0,g+=`<video controls playsinline preload="metadata" class="w-full aspect-video max-h-[46dvh] sm:max-h-[52dvh] rounded-2xl border border-slate-200 bg-black object-contain"><source src="${c(u)}" /></video>`;else if(E){S=!0;const T=u.includes("#")?u:`${u}#navpanes=0&view=FitH`;g+=`<iframe src="${c(T)}" class="w-full h-[42dvh] sm:h-[48dvh] rounded-2xl border border-slate-200 bg-white"></iframe>`}else if(_)S=!0,g+=`<img src="${c(u)}" class="max-w-full max-h-[42dvh] sm:max-h-[48dvh] mx-auto rounded-2xl border border-slate-200 object-contain" alt="${c(i||n||"Hình ảnh đính kèm")}" />`;else if(x)S=!0,g+=`
          <div id="${c(m)}-docx-viewer" class="docx-pdf-frame w-full h-[42dvh] sm:h-[48dvh] rounded-2xl border border-slate-200 overflow-y-auto overflow-x-auto">
            <div class="p-6 text-xs font-semibold text-slate-300 text-center">Đang mở tài liệu Word theo bố cục trang gốc...</div>
          </div>
        `;else if(M)S=!0,g+=`
          <pre id="${c(m)}-text-viewer" class="whitespace-pre-wrap break-words font-sans text-sm bg-slate-50 border border-slate-200 rounded-2xl p-4 max-h-[42dvh] sm:max-h-[48dvh] overflow-y-auto text-ink-navy leading-relaxed">Đang tải nội dung tài liệu...</pre>
        `;else if(B&&/^https:/i.test(k.location.protocol)){S=!0;const T=new URL(u,k.location.href).href,C=`https://docs.google.com/gview?embedded=true&url=${encodeURIComponent(T)}`;g+=`<iframe src="${c(C)}" class="w-full h-[42dvh] sm:h-[48dvh] rounded-2xl border border-slate-200 bg-white"></iframe>`}if(S||d){const T=x||M,C=B&&/^https:/i.test(k.location.protocol)?`https://docs.google.com/gview?url=${encodeURIComponent(new URL(u,k.location.href).href)}`:u,A=T?`<button type="button" id="${c(m)}-open-new-tab" class="btn-quiet flex-1 sm:flex-none min-h-[40px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full text-xs font-bold cursor-pointer">Mở tab mới</button>`:`<a href="${c(C)}" target="_blank" rel="noopener noreferrer" class="btn-quiet flex-1 sm:flex-none min-h-[40px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full text-xs font-bold">Mở tab mới</a>`;g+=`
          <div class="flex flex-wrap items-center justify-between gap-2 pt-1">
            ${n?`<div class="inline-flex items-center gap-2 min-w-0 text-xs font-bold text-ink-muted max-w-full">
                    ${w.linkChain}
                    <span class="truncate">${c(n)}</span>
                  </div>`:"<span></span>"}
            <div class="flex flex-wrap items-center gap-2 w-full sm:w-auto">
              ${A}
              <a href="${c(u)}" download class="btn-cobalt flex-1 sm:flex-none min-h-[40px] inline-flex items-center justify-center gap-2 px-5 py-2 rounded-full text-xs font-bold">Tải file gốc về máy</a>
            </div>
          </div>
        `}else g+=`
          <div class="p-3.5 rounded-2xl border border-slate-200 flex flex-wrap items-center justify-between gap-2">
            <div class="inline-flex items-center gap-2 min-w-0 text-xs font-bold text-ink-navy">
              ${w.linkChain}
              <span class="truncate">${c(n||u)}</span>
            </div>
            <a href="${c(u)}" target="_blank" rel="noopener noreferrer" class="course-modal-attach-link min-h-[44px] px-4 py-2 rounded-full text-xs font-bold inline-flex items-center justify-center shrink-0">
              ${n?"Mở tệp đính kèm ↗":"Mở liên kết ↗"}
            </a>
          </div>
        `}return{html:g,hasPreview:S,isDocx:x,isText:M}}function Xi({url:t,title:n="",fileName:a="",isDocx:i=!1,isText:s=!1,viewerIdPrefix:r="journey"}){const l=String(t||"").trim();if(!l)return;const m=document.getElementById(`${r}-open-new-tab`);if(m&&(m.onclick=()=>_o({url:l,title:n,fileName:a,isDocx:i,isText:s,viewerIdPrefix:r})),i){const d=document.getElementById(`${r}-docx-viewer`);if(!d)return;(async()=>{try{await ua();const u=await fetch(l);if(!u.ok)throw new Error(`HTTP ${u.status}`);const h=await u.arrayBuffer();if(!document.body.contains(d))return;if(k.docx&&typeof k.docx.renderAsync=="function"){if(d.innerHTML="",await k.docx.renderAsync(h,d,null,{className:"docx",inWrapper:!0,ignoreWidth:!1,ignoreHeight:!1,ignoreFonts:!1,breakPages:!0,ignoreLastRenderedPageBreak:!1,experimental:!1,trimXmlDeclaration:!0,useBase64URL:!0}),!document.body.contains(d))return;const f=d.querySelectorAll("section.docx");if(f.length){const y=Math.max(200,d.clientWidth-24),b=f[0].offsetWidth||794;if(b>y){const x=Math.max(.28,Math.min(1,y/b));f.forEach(E=>{E.style.zoom=String(x)})}}else d.innerHTML='<div class="p-6 text-xs text-slate-300 text-center">Tài liệu không có trang hiển thị.</div>'}else if(k.mammoth&&typeof k.mammoth.convertToHtml=="function"){const f=await k.mammoth.convertToHtml({arrayBuffer:h});if(!document.body.contains(d))return;const y=Or(f.value||"");d.innerHTML=`<div class="p-5 bg-white text-slate-900 text-sm leading-relaxed space-y-2">${y}</div>`}else throw new Error("Trình xem trang Word chưa sẵn sàng.")}catch(u){if(!document.body.contains(d))return;d.innerHTML=`<div class="p-6 text-xs font-semibold text-rose-300 text-center">Không thể dựng trang xem trước (${c(u.message||"Lỗi đọc file")}). Em có thể bấm nút tải file gốc bên dưới.</div>`}})()}else if(s){const d=document.getElementById(`${r}-text-viewer`);if(!d)return;(async()=>{try{const u=await fetch(l);if(!u.ok)throw new Error(`HTTP ${u.status}`);const h=await u.text();document.body.contains(d)&&(d.textContent=h)}catch(u){document.body.contains(d)&&(d.textContent=`Không thể tải nội dung (${u.message||"Lỗi"}).`)}})()}}function Qi(t,n,a){const i=ge(t),r=i.units[n]?.items?.[a];if(!r)return;const l=Kn(),m=Rn(i.id),d=Me(),u=e.currentUser?.role==="teacher"&&!e.previewingAsStudent?e.currentUser?.code||"COMAI":d?.code||"",f=Ut(i,m,u).itemStatusMap[r.id]||{pct:0,completed:!1,score:null};if(r.type==="exam"&&r.examId){const C=(e.data?.exams||[]).find(A=>A.id===r.examId);if(C){Ie(r.title,`<div class="space-y-4">
            <div class="flex flex-wrap items-center gap-2 text-xs font-bold">
              <span class="meta-pill">Đề thi · ${(C.questions||[]).length} câu</span>
              <span class="meta-pill">${C.durationMinutes||40} phút</span>
              ${r.dueDate?`<span class="meta-pill">Hạn nộp: ${c(r.dueDate)}</span>`:""}
              ${f.score!==null&&Number.isFinite(f.score)?`<span class="meta-pill" style="color:var(--color-accent);">Điểm gần nhất: ${c(Ze(f.score))}/10</span>`:""}
            </div>
            <p class="text-sm text-ink-muted leading-relaxed">${c(C.description||r.rawContent||"Nhấn Bắt đầu để vào phòng thi và tự động chấm điểm.")}</p>
            <div class="flex flex-wrap items-center justify-end gap-2.5 pt-2">
              <button type="button" id="btn-journey-exam-lobby" class="btn-quiet px-4 py-2.5 min-h-[44px] rounded-full text-xs font-bold cursor-pointer">
                Xem thông tin &amp; Bảng điểm
              </button>
              <button type="button" id="btn-journey-start-exam" class="btn-cobalt px-5 py-2.5 min-h-[44px] rounded-full text-xs font-extrabold cursor-pointer">
                Làm bài ngay
              </button>
            </div>
          </div>`,"max-w-lg");const A=document.getElementById("btn-journey-start-exam");A&&(A.onclick=()=>{if(l){ie(),U("Đang ở chế độ xem trước — không thể nộp bài thi thật.","info");return}e.courseExamReturnContext={courseId:i.id,itemId:r.id},ie(),Jn(C.id)});const F=document.getElementById("btn-journey-exam-lobby");F&&(F.onclick=()=>{if(l){ie(),U("Đang ở chế độ xem trước — bảng điểm chỉ hiển thị cho học sinh.","info");return}e.courseExamReturnContext={courseId:i.id,itemId:r.id},ie(),Ht(C.id,"info")});return}}const y=r.attachment&&r.attachment.url?r.attachment:null,b=r.url||y?.url||"",x=!!(b&&/^https?:\/\/(drive|docs)\.google\.com\//i.test(b)),E=!!(b&&!x&&Nt({isHtmlApp:y?.isHtmlApp,fileType:y?.fileType,fileUrl:b})),_=b&&!E?Zi({url:b,fileName:y?.name||"",fileType:y?.fileType||"",title:r.title,isDrive:x,viewerIdPrefix:"journey-item"}):{html:"",hasPreview:!1,isDocx:!1,isText:!1},D=String(r.content||"").replace(/<[^>]+>/g,"").trim(),L=!!D||!_.hasPreview,M=D?r.content:b?E?'<p class="text-xs text-ink-muted italic">Nhấn nút "Chạy ứng dụng tương tác" bên dưới để mở và tương tác trực tiếp.</p>':'<p class="text-xs text-ink-muted italic">Nhấn vào đường dẫn bên dưới để mở tài liệu học tập.</p>':'<p class="text-xs text-ink-muted italic">Cô Mai sẽ sớm bổ sung thêm chi tiết cho mục học này.</p>',B=b?E?`<div class="p-3.5 rounded-2xl border border-slate-200 flex flex-wrap items-center justify-between gap-2">
            <div class="inline-flex items-center gap-2 min-w-0 text-xs font-bold text-ink-navy">
              <span class="html-app-badge px-2 py-0.5 rounded-full text-xs font-extrabold shrink-0">HTML APP</span>
              <span class="truncate">${c(y?.name||b)}</span>
            </div>
            <button type="button" id="btn-journey-run-html-app" class="btn-cobalt min-h-[44px] px-4 py-2 rounded-full text-xs font-extrabold inline-flex items-center justify-center shrink-0 cursor-pointer">
              Chạy ứng dụng tương tác ▶
            </button>
          </div>`:_.html:"";Ie(r.title,`<div class="space-y-4 min-w-0">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold">
          <span class="meta-pill">${c(tn(r.type))}</span>
          <span class="meta-pill">${c(r.duration||"15 phút")}</span>
          <span class="meta-pill">${f.completed?"Đã hoàn thành (XONG)":f.pct>0?`Đang học ${Math.round(f.pct)}%`:"Mục mới"}</span>
        </div>
        ${L?`<div class="p-4 rounded-2xl border border-slate-200 bg-slate-50 text-sm text-ink-navy leading-relaxed break-words overflow-x-auto">
                ${M}
              </div>`:""}
        ${B}
        ${E&&!f.completed&&!l?`<div class="flex flex-wrap items-center justify-end gap-2 pt-1">
                <button type="button" id="btn-journey-mark-done" class="btn-quiet min-h-[42px] px-4 py-2 rounded-full text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer">
                  ${w.check}
                  <span>Đánh dấu đã hoàn thành</span>
                </button>
              </div>`:""}
      </div>`,_.hasPreview?"max-w-3xl":"max-w-2xl"),_.hasPreview&&Xi({url:b,title:r.title,fileName:y?.name||"",isDocx:_.isDocx,isText:_.isText,viewerIdPrefix:"journey-item"}),!l&&!E&&!f.completed&&Vn(i.id,{itemId:r.id,pct:100,completed:!0});const g=document.getElementById("btn-journey-run-html-app");g&&(g.onclick=()=>{if(_s({id:r.id,title:r.title,fileUrl:b,appKey:y?.appKey||is({fileUrl:b}),isHtmlApp:!0}),!l){const C=Rn(i.id),F=Ut(i,C,u).itemStatusMap[r.id]||{pct:0,completed:!1};!F.completed&&(F.pct||0)<50&&Vn(i.id,{itemId:r.id,pct:50,completed:!1})}});const S=document.getElementById("btn-journey-close-item");S&&(S.onclick=ie);const T=document.getElementById("btn-journey-mark-done");T&&(T.onclick=async()=>{if(l){ie(),U("Đang ở chế độ xem trước — không ghi nhận tiến độ học sinh.","info");return}T.disabled=!0,await Vn(i.id,{itemId:r.id,pct:100,completed:!0}),ie(),U(`Đã đánh dấu XONG: ${r.title}`,"success")})}function Pa(){if(At||!String(e.materialTitle||"").trim())return!1;const t=e.materialUploadMode;if(t==="file"){if(!me)return!1;const n=ve(me.name);return[".html",".htm",".zip"].includes(n)?!!(ae&&!ae.error&&ae.files?.length):!e.materialStepError}return t==="weblink"?et(e.materialWebUrl).valid:t==="drive"?_t(e.materialDriveUrl).valid:!1}function ve(t){const n=String(t||"").split("/").pop()||"",a=n.lastIndexOf(".");return a>=0?n.slice(a).toLowerCase():""}function Yi(t){const n=ve(t);return go[n]||"application/octet-stream"}function es(t){let n=String(t||"").replace(/\\/g,"/").trim();for(;n.startsWith("./");)n=n.slice(2);if(n=n.replace(/^\/+/,"").replace(/\/{2,}/g,"/"),!n||n.length>240||/[\x00-\x1f]/.test(n))return"";const a=n.split("/");return a.some(i=>!i||i==="."||i==="..")?"":a.join("/")}function Do(t,n){if(n)return!0;const a=String(t||"").replace(/\\/g,"/").replace(/^\/+/,"");if(!a)return!0;const i=a.split("/").filter(Boolean);if(i.length===0||i.some(r=>r==="__MACOSX"||r===".git"))return!0;const s=i[i.length-1].toLowerCase();return s===".ds_store"||s==="thumbs.db"}function ts(t){return new TextEncoder().encode(String(t??""))}function ns(t){return!t||t.length===0?"":t.length>=2&&t[0]===255&&t[1]===254?new TextDecoder("utf-16le").decode(t.subarray(2)):t.length>=2&&t[0]===254&&t[1]===255?new TextDecoder("utf-16be").decode(t.subarray(2)):new TextDecoder("utf-8").decode(t).replace(/^\uFEFF/,"")}function as(t){return String(t||"").replace(/<base\b[^>]*\bhref\s*=\s*(?:"\/(?!\/)[^"]*"|'\/(?!\/)[^']*'|\/(?!\/)[^\s>]*)[^>]*>/gi,"")}function Uo(t){if(!t||t.length===0)return"";const n=8192,a=[];for(let i=0;i<t.length;i+=n){const s=t.subarray(i,i+n);a.push(String.fromCharCode.apply(null,s))}return btoa(a.join(""))}function jo(t,n){const a=String(t||"").split("/").filter(Boolean);a.pop();const i=String(n||"").split("/").filter(Boolean);let s=0;for(;s<a.length&&s<i.length&&a[s]===i[s];)s+=1;const r=a.length-s,l=i.slice(s);return r===0?`./${l.join("/")}`:`${"../".repeat(r)}${l.join("/")}`}function Po(t,n,a,i,s=""){const r=ve(n);if(r!==".html"&&r!==".htm"&&r!==".css"&&r!==".js"&&r!==".mjs")return t;const l=s?`${s}/index.html`:"index.html",m=(u,h=n)=>{const f=String(u||"");if(!f.startsWith("/")||f.startsWith("//"))return null;const y=f.match(/^\/([^?#\s"'<>]+)([?#].*)?$/);if(!y)return null;const b=es(y[1]);if(!b)return null;let x=a.has(b)?b:i.get(b.toLowerCase())||"";if(!x&&s){const E=`${s}/${b}`;x=a.has(E)?E:i.get(E.toLowerCase())||""}return x?`${jo(h,x)}${y[2]||""}`:null};let d=String(t||"").replace(/^\uFEFF/,"");return r===".js"||r===".mjs"?d.replace(/(["'])(\/(?!\/)[^"'\n\r<>]+)\1/g,(u,h,f)=>{const y=m(f,l);return y?`${h}${y}${h}`:u}):(d=d.replace(/url\(\s*(["']?)(\/(?!\/)[^)"'\s]+)\1\s*\)/gi,(u,h,f)=>{const y=m(f);return y?`url(${h}${y}${h})`:u}),d=d.replace(/(@import\s+)(["'])(\/(?!\/)[^"']+)\2/gi,(u,h,f,y)=>{const b=m(y);return b?`${h}${f}${b}${f}`:u}),(r===".html"||r===".htm")&&(d=as(d),d=d.replace(/(\b(?:href|src|poster|action|data|data-src|data-href|content)\s*=\s*)(["'])(\/(?!\/)[^"'<>]*)\2/gi,(u,h,f,y)=>{const b=m(y);return b?`${h}${f}${b}${f}`:u}),d=d.replace(/(\bsrcset\s*=\s*)(["'])([^"']*)\2/gi,(u,h,f,y)=>{const b=y.split(",").map(x=>{const E=x.trim();if(!E)return x;const _=E.search(/\s/),D=_===-1?E:E.slice(0,_),L=_===-1?"":E.slice(_),M=m(D);return M?`${M}${L}`:E});return`${h}${f}${b.join(", ")}${f}`}),d=d.replace(/(<script\b[^>]*>)([\s\S]*?)(<\/script>)/gi,(u,h,f,y)=>{const b=f.replace(/(["'])(\/(?!\/)[^"'\n\r<>]+)\1/g,(x,E,_)=>{const D=m(_);return D?`${E}${D}${E}`:x});return`${h}${b}${y}`})),d)}function Ho(t){return[...t].sort((n,a)=>{const i=n.toLowerCase(),s=a.toLowerCase(),r=(m,d)=>{if(d==="index.html")return 0;if(d==="index.htm")return 1;const u=m.split("/").length;if(u===1)return 2;const h=d.split("/").pop();return h==="index.html"||h==="index.htm"?10+u:100+u},l=r(n,i)-r(a,s);return l!==0?l:n.localeCompare(a)})}async function Ha(t){if(!t)throw new Error("Không tìm thấy file HTML.");if(t.size>Li)throw new Error(`File "${t.name}" vượt quá giới hạn 10 MB.`);const n=await t.arrayBuffer(),a=new Uint8Array(n);if(a.length===0)throw new Error("File HTML đang trống.");const i=as(ns(a)),s=ts(i);return{kind:"html",fileName:t.name,files:[{path:"index.html",contentType:"text/html; charset=utf-8",bytes:s}],htmlEntries:["index.html"],entryFile:"index.html",totalBytes:s.length,strippedWrapper:""}}async function Oa(t){if(await ua(),!k.JSZip)throw new Error("Thư viện giải nén JSZip chưa sẵn sàng. Vui lòng tải lại trang.");let n;try{n=await k.JSZip.loadAsync(t)}catch{throw new Error("Không thể đọc file ZIP. Hãy kiểm tra file nén hợp lệ.")}const a=[];n.forEach((M,B)=>{if(Do(M,B.dir))return;const g=es(M);if(!g){a.push({invalidPath:M,zipObj:B});return}a.push({path:g,zipObj:B})});const i=a.find(M=>M.invalidPath);if(i)throw new Error(`Đường dẫn không hợp lệ trong gói ZIP: "${i.invalidPath}".`);if(a.length===0)throw new Error("File ZIP không chứa tệp hợp lệ nào.");let s=a;const r=[];for(;s.length>0;){const M=new Set(s.map(g=>{const S=g.path.indexOf("/");return S>0?g.path.slice(0,S):""}));if(M.size!==1)break;const B=Array.from(M)[0];if(!B||!s.every(g=>g.path.startsWith(`${B}/`)))break;r.push(B),s=s.map(g=>({...g,path:g.path.slice(B.length+1)}))}const l=r.join("/"),m=new Map;for(const M of s)M.path&&m.set(M.path,M);if(s=Array.from(m.values()),s.length===0)throw new Error("File ZIP không chứa tệp hợp lệ nào.");if(s.length>Mi)throw new Error(`Gói ZIP có ${s.length} tệp, vượt quá giới hạn tối đa ${Mi} tệp.`);for(const M of s){const B=ve(M.path);if(fo.has(B))throw new Error(`Loại file không được phép trong gói ứng dụng: "${M.path}".`)}const d=s.map(M=>M.path).filter(M=>/\.(html?)$/i.test(M));if(d.length===0)throw new Error("Gói ZIP cần có ít nhất 1 file .html hoặc .htm làm trang mở đầu.");const u=Ho(d),h=u[0]||"index.html",f=h.lastIndexOf("/"),y=f>0?h.slice(0,f):"";let b=0;const x=[];for(const M of s){const B=await M.zipObj.async("uint8array");if(B.length>Li)throw new Error(`Tệp "${M.path}" (${Ne(B.length)}) vượt quá giới hạn 10 MB/file.`);if(b+=B.length,b>mo)throw new Error("Tổng dung lượng giải nén của gói ZIP vượt quá giới hạn 25 MB.");x.push({path:M.path,contentType:Yi(M.path),bytes:B})}const E=new Set(x.map(M=>M.path)),_=new Map(x.map(M=>[M.path.toLowerCase(),M.path]));let D=0;const L=x.map(M=>{const B=ve(M.path);let g=M.bytes;if(B===".html"||B===".htm"||B===".css"||B===".js"||B===".mjs")try{const S=ns(M.bytes),T=Po(S,M.path,E,_,y);g=ts(T)}catch{g=M.bytes}return D+=g.length,{path:M.path,contentType:M.contentType,bytes:g}});return{kind:"zip",fileName:t.name,files:L,htmlEntries:u,entryFile:h,totalBytes:D,strippedWrapper:l}}async function Fa(t,n,a){const i=n.map(d=>({path:d.path,contentType:d.contentType||Yi(d.path),base64:Uo(d.bytes)})),s=[];let r=[],l=128;for(const d of i){const u=d.path.length+d.contentType.length+d.base64.length+64;(r.length>=po||r.length>0&&l+u>ho)&&(s.push(r),r=[],l=128),r.push(d),l+=u}r.length>0&&s.push(r);let m=0;for(let d=0;d<s.length;d+=1){const u=s[d];typeof a=="function"&&a(d+1,s.length,m,i.length);const h=await fetch("/api/html-apps/upload-batch",{method:"POST",headers:ye({"Content-Type":"application/json"}),body:JSON.stringify({appKey:t,reset:d===0,files:u})}),f=await h.json().catch(()=>({}));if(!h.ok||!f.ok)throw new Error(f.error||`Không thể tải gói ứng dụng lên (HTTP ${h.status}).`);m+=u.length,typeof a=="function"&&a(d+1,s.length,m,i.length)}}async function Oo(t){const a=ve(t?.name)===".zip"?await Oa(t):await Ha(t),i=`app-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`,s=a.entryFile||"index.html",r=s.split("/").filter(Boolean).map(l=>encodeURIComponent(l)).join("/")||"index.html";try{await Fa(i,a.files)}catch(l){throw Pt({appKey:i}).catch(()=>{}),l}return{appKey:i,url:`/html-apps/${i}/${r}`,entryFile:s,bundleFileCount:a.files.length,totalBytes:a.totalBytes,isHtmlApp:!0}}function is(t){const n=String(t?.appKey||"").trim();if(/^[a-zA-Z0-9_-]{4,100}$/.test(n))return n;const i=String(t?.fileUrl||"").trim().match(/^\/html-apps\/([a-zA-Z0-9_-]{4,100})(?:\/|$)/);return i?i[1]:""}async function Pt(t){const n=is(t);if(!n)return!0;const a=await fetch("/api/html-apps/delete",{method:"POST",headers:ye({"Content-Type":"application/json"}),body:JSON.stringify({appKey:n})}),i=await a.json().catch(()=>({}));if(!a.ok||!i.ok)throw new Error(i.error||`Không thể xóa tệp ứng dụng trên máy chủ (HTTP ${a.status}).`);return!0}function Fo(){return e.previewingAsStudent&&e.previewStudentCode?String(e.previewStudentCode).trim().toUpperCase():String(e.currentUser?.code||"GUEST").trim().toUpperCase()}function ss(t,n){return`${Ai}${String(t||"")}:${String(n||"GUEST")}`}function rs(t,n){const a=ss(t,n);if(Te())return ma[a]?{...ma[a]}:{};try{const i=localStorage.getItem(a);if(!i)return{};const s=JSON.parse(i);if(!s||typeof s!="object"||Array.isArray(s))return{};const r={};return Object.keys(s).forEach(l=>{s[l]!==void 0&&s[l]!==null&&(r[String(l)]=String(s[l]))}),r}catch{return{}}}function qo(t,n,a){if(!a||typeof a!="object"||Array.isArray(a))return;const i={},s=Object.keys(a);let r=2;for(let m=0;m<s.length;m+=1){const d=String(s[m]),u=String(a[s[m]]??""),h=d.length+u.length+8;if(r+h>Bi)break;i[d]=u,r+=h}const l=ss(t,n);if(ma[l]=i,!Te())try{const m=JSON.stringify(i);m.length<=Bi&&localStorage.setItem(l,m)}catch{}}function Ro(t){if(!t)return;const n=`${Ai}${String(t)}:`;try{const a=[];for(let i=0;i<localStorage.length;i+=1){const s=localStorage.key(i);s&&s.startsWith(n)&&a.push(s)}a.forEach(i=>localStorage.removeItem(i))}catch{}}function Pc(t){if(!t)return"";if(t.error)return`
        <div class="mat-html-bundle-card is-error text-xs font-semibold leading-relaxed">
          ⚠ ${c(t.error)}
        </div>
      `;const n=(t.files||[]).length,a=t.htmlEntries||["index.html"],i=a.length>1?`
          <div class="mt-2 pt-2 border-t border-slate-200/70">
            <label for="mat-html-entry-select" class="block text-xs font-bold text-ink-navy mb-1">Trang mở đầu (Entry HTML)</label>
            <select id="mat-html-entry-select" class="w-full px-3 py-1.5 min-h-[36px] rounded-lg border border-slate-200 text-xs font-semibold bg-white">
              ${a.map(s=>`<option value="${c(s)}" ${s===t.entryFile?"selected":""}>${c(s)}</option>`).join("")}
            </select>
          </div>
        `:`
          <div class="text-xs text-ink-muted mt-1.5 flex items-center gap-1.5 flex-wrap">
            <span>Trang mở đầu:</span>
            <code class="px-1.5 py-0.5 rounded bg-white/80 border border-slate-200 font-mono text-xs font-bold text-ink-navy">${c(t.entryFile||"index.html")}</code>
          </div>
        `;return`
      <div class="mat-html-bundle-card space-y-1">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <span class="html-app-badge px-2 py-0.5 rounded text-xs font-extrabold">Sẵn sàng đóng gói HTML</span>
          <span class="text-xs font-bold text-ink-navy tabular-nums">${n} file · ${c(Ne(t.totalBytes))}</span>
        </div>
        ${t.strippedWrapper?`<div class="text-xs text-ink-muted">Đã tự động gỡ thư mục bọc ngoài <code>${c(t.strippedWrapper)}/</code></div>`:""}
        ${i}
      </div>
    `}async function os(){const t=e.sessionToken;if(Zt(),t)try{await fetch("/api/logout",{method:"POST",headers:{Authorization:`Bearer ${t}`}})}catch{}I(),U("Đã đăng xuất khỏi lớp học.","info")}function cs(t){return(t||[]).reduce((n,a)=>n+100+Math.round(Number(a.score||0)*10),0)}function Vo(t){return t>=1500?"Thủ khoa":t>=700?"Á quân":t>=250?"Chiến binh":"Tân binh"}function Me(){const t=e.data?.students||[];return e.currentUser?.role==="student"?t.find(a=>String(a.code||"").toUpperCase()===String(e.currentUser.code||"").toUpperCase())||{code:e.currentUser.code,name:e.currentUser.name,className:e.currentUser.className||"",enrolledCourses:e.data?.courses?.length||0}:t[0]||{code:e.currentUser?.code||"",name:e.currentUser?.name||"Học sinh",className:e.currentUser?.className||"",enrolledCourses:e.data?.courses?.length||0}}function ls(t){const a=(e.data?.students||[]).find(h=>String(h.code||"").toUpperCase()===String(t||"").toUpperCase())||Me(),i=(e.data?.submissions||[]).filter(h=>String(h.studentCode||"").toUpperCase()===String(a.code||"").toUpperCase()),s=i.length,r=i.filter(h=>!h.scoreHidden&&h.score!==null&&h.score!==void 0&&Number.isFinite(Number(h.score))),l=r.length>0?r.reduce((h,f)=>h+Number(f.score||0),0)/r.length:0,m=r.length>0?l.toFixed(1).replace(".",","):s>0?"—":"0,0",d=cs(r),u=r.reduce((h,f)=>h+Number(f.correctCount||0),0);return{student:a,courseCount:a.enrolledCourses||e.data?.courses?.length||0,examCount:s,avgNum:l,avgDisplay:m,xp:d,rankTier:Vo(d),totalCorrect:u,submissions:i}}function Hc(t){const n=e.data?.classLeaderboard;if(Array.isArray(n)&&n.length>0&&!e.previewingAsStudent)return n.map((d,u)=>({rank:d.rank||u+1,code:d.code,displayName:d.displayName||d.name||d.code,className:d.className||"",examCount:Number(d.examCount||0),avgScore:Number(d.avgScore||0),xp:Number(d.xp||0),isCurrent:!!d.isCurrentUser||String(d.code||"").toUpperCase()===String(t||"").toUpperCase()}));const a=e.data?.students||[],i=e.data?.submissions||[],s=a.map(d=>{const u=i.filter(b=>String(b.studentCode||"").toUpperCase()===String(d.code||"").toUpperCase()),h=u.length,f=h>0?u.reduce((b,x)=>b+Number(x.score||0),0)/h:0,y=cs(u);return{code:d.code,displayName:d.name||d.code,className:d.className||"",examCount:h,avgScore:Number(f.toFixed(1)),xp:y}});s.sort((d,u)=>u.xp-d.xp||u.avgScore-d.avgScore||String(d.code).localeCompare(String(u.code)));const r=s.map((d,u)=>({...d,rank:u+1,isCurrent:String(d.code||"").toUpperCase()===String(t||"").toUpperCase()})),l=r.slice(0,8);if(!l.some(d=>d.isCurrent)){const d=r.find(u=>u.isCurrent);d&&l.push(d)}return l}function _e(){const t=Array.isArray(e.data?.classInfo?.classes)?e.data.classInfo.classes:[],n=Array.isArray(e.data?.classes)?e.data.classes:[],a=(e.data?.students||[]).map(r=>String(r.className||"").trim()).filter(Boolean),i=new Set,s=[];for(const r of[...t,...n,...a]){const l=String(r||"").trim(),m=l.toUpperCase();l&&!i.has(m)&&(i.add(m),s.push(l))}return s}function ds(){if(k.MS_MAI_ACCOUNTS_STUDIO&&typeof k.MS_MAI_ACCOUNTS_STUDIO.buildGroupedClassBuckets=="function")return k.MS_MAI_ACCOUNTS_STUDIO.buildGroupedClassBuckets(e.data||{});const t=_e(),n=new Map;t.forEach(m=>n.set(m.toUpperCase(),m));const a=Array.isArray(e.data?.classInfo?.classGroups)?e.data.classInfo.classGroups:[],i=new Set,s=new Set,r=[];a.forEach((m,d)=>{if(!m||typeof m!="object")return;const u=String(m.name||"").trim();if(!u||i.has(u.toUpperCase()))return;i.add(u.toUpperCase());const h=[];(Array.isArray(m.classes)?m.classes:[]).forEach(f=>{const y=String(f||"").trim().toUpperCase(),b=n.get(y);b&&!s.has(y)&&(s.add(y),h.push(b))}),r.push({id:String(m.id||`grp_${d+1}`).trim()||`grp_${d+1}`,name:u,classes:h})});const l=t.filter(m=>!s.has(m.toUpperCase()));return{groups:r,ungrouped:l}}function Oc(){return _e()[0]||""}function qe(t){const n=String(t||"").trim();return!n||n.toUpperCase()==="ALL"||n.toLowerCase()==="tất cả lớp"?"Tất cả lớp":/^lớp\s+/i.test(n)?n:`Lớp ${n}`}function Fc(){const t=_e();return e.teacherSelectedClass==="ALL"?"ALL":e.teacherSelectedClass&&t.includes(e.teacherSelectedClass)?e.teacherSelectedClass:t[0]||"ALL"}function qc(t){const n=String(t||"").replace(/[^a-zA-Z0-9]/g,"").toUpperCase(),a=n?`HS${n}-`:"HS-";let i=0;for(const s of e.data?.students||[]){const r=String(s.code||"").toUpperCase();if(r.startsWith(a)){const l=parseInt(r.slice(a.length),10);!Number.isNaN(l)&&l>i&&(i=l)}}return`${a}${String(i+1).padStart(3,"0")}`}function bt(t){const n=String(t||"HS").trim().split(/\s+/).filter(Boolean);return n.length>=2?(n[0][0]+n[n.length-1][0]).toUpperCase():String(n[0]||"H").slice(0,2).toUpperCase()}const us="ms_mai_exam_reminders_read_v1:";function ms(){const t=String(e.currentUser?.code||"GUEST").trim().toUpperCase();if(Te())return pa[t]?new Set(pa[t]):new Set;try{const n=localStorage.getItem(`${us}${t}`);if(!n)return new Set;const a=JSON.parse(n);return Array.isArray(a)?new Set(a.map(i=>String(i))):new Set}catch{return new Set}}function ps(t){if(!t)return;const n=String(e.currentUser?.code||"GUEST").trim().toUpperCase(),a=ms();a.add(String(t));const i=Array.from(a).slice(-200);if(pa[n]=i,!Te())try{localStorage.setItem(`${us}${n}`,JSON.stringify(i))}catch{}}function qa(t,n="start"){const a=String(t||"").trim();if(!a)return null;const i=a.match(/^(\d{4})-(\d{2})-(\d{2})[T ](\d{1,2}):(\d{2})(?::(\d{2}))?$/);if(i){const m=Number(i[1]),d=Number(i[2])-1,u=Number(i[3]),h=Number(i[4]),f=Number(i[5]),y=i[6]!==void 0?Number(i[6]):n==="end"?59:0,b=Date.UTC(m,d,u,h,f,y)-7*3600*1e3;return Number.isFinite(b)?b:null}const s=a.match(/^(\d{4})-(\d{2})-(\d{2})$/);if(s){const m=Number(s[1]),d=Number(s[2])-1,u=Number(s[3]),h=n==="end"?23:0,f=n==="end"?59:0,y=n==="end"?59:0,b=Date.UTC(m,d,u,h,f,y)-7*3600*1e3;return Number.isFinite(b)?b:null}const r=a.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})(?:[^\d]+(\d{1,2}):(\d{2}))?/);if(r){const m=Number(r[1]),d=Number(r[2])-1,u=Number(r[3]),h=r[4]!==void 0?Number(r[4]):n==="end"?23:0,f=r[5]!==void 0?Number(r[5]):n==="end"?59:0,y=n==="end"?59:0,b=Date.UTC(u,d,m,h,f,y)-7*3600*1e3;return Number.isFinite(b)?b:null}const l=Date.parse(a);return Number.isFinite(l)?l:null}function Ra(t){const n=String(t||"").trim();if(!n)return"";const a=n.match(/^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2}))?/);if(a){const i=a[4]&&a[5]?` ${a[4]}:${a[5]}`:"";return`${a[3]}/${a[2]}/${a[1]}${i}`}return n}function hs(t){if(!t)return"Tất cả lớp";if(String(t.accessMode||"").trim().toLowerCase()==="students"){const a=Array.isArray(t.allowedStudentCodes)?t.allowedStudentCodes.filter(Boolean):[];return a.length>0?`${a.length} học sinh chỉ định`:"Học sinh chỉ định"}if(Array.isArray(t.targetClasses)&&t.targetClasses.length>0){const a=t.targetClasses.map(i=>String(i||"").trim().replace(/^lớp\s+/i,"")).filter(Boolean);if(a.length>0)return`Lớp ${a.join(", ")}`}return qe(t.targetClass)}function Wo(t){const n=Ra(t?.openAt),a=Ra(t?.closeAt);return n&&a?`${n} – ${a}`:n?`Mở từ ${n}`:a?`Hạn ${a}`:"Không thời hạn"}function fs(t,n=Date.now()){if((String(t?.status||"published").trim().toLowerCase()||"published")==="closed"||t?.isClosed===!0)return!0;const i=qa(t?.closeAt,"end");return i!==null&&n>i}function Go(t,n=Date.now()){const a=String(t?.revealScoreMode||"immediate").trim().toLowerCase();return a==="never"?!1:a==="after_close"?fs(t,n):!0}function zo(t,n=Date.now()){if(!Go(t,n))return!1;const a=String(t?.revealAnswersMode||"").trim().toLowerCase();return a==="never"?!1:a==="after_close"?fs(t,n):a==="immediate"?!0:!!t?.revealAnswers}function Va(t,n=[]){const a=Date.now(),i=String(t?.status||"published").trim().toLowerCase()||"published",s=qa(t?.openAt,"start"),r=qa(t?.closeAt,"end"),l=s!==null&&a<s,m=r!==null&&a>r,d=i==="draft",u=i==="closed"||t?.isClosed===!0||m,h=!!(t?.hasPassword||String(t?.password||"").trim()),f=Math.max(0,Number.parseInt(String(t?.maxAttempts??0),10)||0),y=Array.isArray(n)?n.filter(D=>D&&D.examId===t?.id).length:0,b=f>0&&y>=f,x=e.currentUser?.role==="teacher"&&!e.previewingAsStudent,E=x||!d&&!u&&!l&&!b;let _="";return d?_="Đề thi đang ở trạng thái bản nháp, chưa mở cho học sinh.":l?_=`Đề thi chưa đến giờ mở (mở từ ${Ra(t?.openAt)}).`:u?_="Đề thi đã đóng hoặc đã hết thời gian mở.":b&&(_=`Em đã dùng hết số lượt làm bài cho phép (${y}/${f} lượt).`),{status:i,isDraft:d,notOpenedYet:l,isClosed:u,hasPassword:h,maxAttempts:f,usedAttempts:y,outOfAttempts:b,isTeacherPreview:x,canEnter:E,blockReason:_}}function on(t,n){const a=Array.isArray(t?.statements)?t.statements:[],i=a.length;if(!n||typeof n!="object"||i===0)return{answered:0,total:i,complete:!1,partial:!1};let s=0;return a.forEach((r,l)=>{const m=String(r?.key||String.fromCharCode(97+l)).toLowerCase(),d=String(n[m]??n[m.toUpperCase()]??"").trim().toUpperCase();(d==="TRUE"||d==="FALSE")&&(s+=1)}),{answered:s,total:i,complete:i>0&&s===i,partial:s>0&&s<i}}function Ko(t,n){return String(t?.type||"mcq").toLowerCase()==="tf_group"?on(t,n).complete:String(n??"").trim()!==""}function gs(t){const n=Array.isArray(t?.statements)?t.statements:[],a=[t?.question||"",...n.map(s=>s?.text||"")].join(" ");return!/[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i.test(a)&&/[a-z]{3,}/i.test(a)?{trueLabel:"True",falseLabel:"False"}:{trueLabel:"Đúng",falseLabel:"Sai"}}function bs(t,n="Đúng",a="Sai"){const i=String(t||"").trim().toUpperCase();return i==="TRUE"||i==="ĐÚNG"||i==="T"||i==="Đ"?n:i==="FALSE"||i==="SAI"||i==="F"||i==="S"?a:"Chưa chọn"}function cn(t){const n=t?.answers||{},a=(e.data?.exams||[]).find(s=>s.id===t?.examId),i=Array.isArray(a?.questions)?a.questions:null;return i?i.reduce((s,r,l)=>s+(Ko(r,n[l])?1:0),0):Object.keys(n).filter(s=>{const r=n[s];return r&&typeof r=="object"?Object.keys(r).length>0:String(r??"").trim()!==""}).length}function vt(t){if(e.currentUser?.role==="teacher"&&!e.previewingAsStudent){e.screen="teacher",e.examLobbyId=null,e.examLobbyView="info",Z(),I(),De();return}pn=!0,e.screen="student",e.studentTab=t,e.examLobbyId=null,e.examLobbyView="info",e.courseJourneyCourseId=null,e.courseJourneyPreviewMode=!1,Z(),I(),De()}function Ht(t,n="info"){const a=(e.data?.exams||[]).find(s=>s.id===t);if(!a)return;const i=a.showLeaderboard===!1&&n==="leaderboard"?"info":n;e.screen="student",e.studentTab="exams",e.examLobbyId=t,e.examLobbyView=i,Z(),I(),De()}function Jo(t){pn=!0,e.screen="teacher",e.teacherTab="grades",e.teacherGradeExamFilter=t||"all",Z(),I(),De()}function vs(t={}){const n=!!(t&&t.compactExam);return`
      <button type="button" id="brand-home-btn" class="brand-lockup-btn ${n?"hidden sm:flex":"flex"} items-center gap-2 sm:gap-2.5 text-left cursor-pointer group min-w-0 shrink" aria-label="Ms. Mai Huynh English — Trang chủ cổng lớp học">
        <img src="/assets/logo-mai-160.webp" alt="Ms. Mai Huynh English" class="brand-logo-img ${n?"hidden sm:block ":""}group-hover:scale-105 shrink-0" />
        <span class="hidden sm:block leading-tight truncate">
          <span class="block text-sm font-extrabold text-ink-navy font-display tracking-tight truncate">Ms. Mai Huynh English</span>
          <span class="block text-xs font-bold text-ink-muted truncate">Lớp học Cô Mai Huỳnh</span>
        </span>
      </button>
    `}function Zo(){return`
      <div class="hero-stamp-badge" aria-hidden="true">
        <svg viewBox="0 0 120 120" class="w-full h-full">
          <defs>
            <path id="stamp-circle-path" d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0" />
          </defs>
          <circle cx="60" cy="60" r="54" fill="var(--color-paper-2)" stroke="var(--color-accent)" stroke-width="2" />
          <text fill="var(--color-accent)" font-size="10.2" font-weight="800" letter-spacing="2.4">
            <textPath href="#stamp-circle-path" startOffset="0%">CÔ MAI ENGLISH • THPT 10-11-12 • </textPath>
          </text>
          <circle cx="60" cy="60" r="18" fill="var(--color-primary)" />
          <path d="M54 60l4 4 8-8" fill="none" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </div>
    `}function Xo(){return`
      <footer class="legal-site-footer" aria-label="Thông tin cuối trang">
        <div class="legal-site-footer-inner">
          <span class="legal-site-footer-copy">© 2026 Lớp Tiếng Anh Cô Mai Huỳnh</span>
          <span class="legal-site-footer-sep hidden sm:inline" aria-hidden="true">·</span>
          <div class="legal-site-footer-links">
            <button type="button" data-legal-doc="privacy" class="legal-footer-link cursor-pointer">Chính sách bảo mật</button>
            <span aria-hidden="true">·</span>
            <button type="button" data-legal-doc="terms" class="legal-footer-link cursor-pointer">Điều khoản sử dụng</button>
          </div>
        </div>
      </footer>
    `}function Qo(){const t=new Date,n=t.getFullYear();let a=new Date(`${n}-06-26T07:30:00+07:00`);a.getTime()<=t.getTime()&&(a=new Date(`${n+1}-06-26T07:30:00+07:00`));let i=t.getMonth(),s=n,r=new Date(s,i,15,8,0,0);r.getTime()-t.getTime()<7*864e5&&(i+=1,i>11&&(i=0,s+=1),r=new Date(s,i,15,8,0,0));const l=new Date(t),m=(7-l.getDay())%7||7;return l.setDate(l.getDate()+m),l.setHours(23,59,59,0),[{id:"thpt",variant:"amber",badge:"Mục tiêu trọng tâm",title:`Kỳ thi THPT Quốc gia ${a.getFullYear()}`,targetMs:a.getTime()},{id:"midterm",variant:"coral",badge:"Lịch lớp Cô Mai",title:"Kiểm tra Giữa kỳ Tiếng Anh",targetMs:r.getTime()},{id:"weekly",variant:"cobalt",badge:"Chặng tuần này",title:"Mục tiêu Luyện đề Tuần",targetMs:l.getTime()}]}function Yo(t){const n=Math.max(0,Math.floor((t-Date.now())/1e3)),a=Math.floor(n/86400),i=Math.floor(n%86400/3600),s=Math.floor(n%3600/60),r=n%60;return{days:String(a).padStart(2,"0"),hours:String(i).padStart(2,"0"),mins:String(s).padStart(2,"0"),secs:String(r).padStart(2,"0")}}function ec(){if(Ia(),e.screen!=="student"||e.studentTab!=="home"||!document.querySelector("[data-cd-id]"))return;const t=Qo(),n=()=>{for(const a of t){const i=document.querySelector(`[data-cd-id="${a.id}"]`);if(!i)continue;const s=Yo(a.targetMs),r=i.querySelector('[data-cd-unit="days"]'),l=i.querySelector('[data-cd-unit="hours"]'),m=i.querySelector('[data-cd-unit="mins"]'),d=i.querySelector('[data-cd-unit="secs"]');r&&(r.textContent=s.days),l&&(l.textContent=s.hours),m&&(m.textContent=s.mins),d&&(d.textContent=s.secs)}};e.countdownTimerId=setInterval(n,1e3)}function Rc(t){return`
      <div class="outside-theme-picker" role="group" aria-label="Chọn gam màu">
        ${[{id:"cobalt",label:"Xanh Đại Dương",dot:"#155E94"},{id:"emerald",label:"Ngọc Lục Bảo",dot:"#15803D"},{id:"crimson",label:"Hồng Ngọc",dot:"#B41625"}].map(a=>{const i=a.id===t;return`
              <button
                type="button"
                data-outside-theme="${a.id}"
                class="outside-theme-btn ${i?"is-active":""}"
                aria-pressed="${i?"true":"false"}"
                title="Chọn gam màu ${c(a.label)}"
              >
                <span class="outside-theme-dot" style="background:${a.dot};" aria-hidden="true"></span>
                <span class="outside-theme-label">${c(a.label)}</span>
              </button>
            `}).join("")}
      </div>
    `}function tc(){const t=Vr();return`
      <header class="welcome-floating-header">
        <div class="welcome-floating-pill">
          ${vs()}
          <span class="welcome-nav-divider" aria-hidden="true"></span>
          <div class="welcome-nav-actions">
            <a href="/" class="welcome-nav-settings-btn welcome-nav-home-btn" title="Về trang chủ Ms. Mai Huynh English" aria-label="Về trang chủ">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4 shrink-0" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.8V20a1 1 0 0 0 1 1h4.5v-6h3v6H18a1 1 0 0 0 1-1V9.8"/></svg>
              <span>Trang chủ</span>
            </a>
            <button type="button" data-open-settings="menu" class="welcome-nav-settings-btn cursor-pointer" title="Cài đặt giao diện" aria-label="Cài đặt">
              ${w.settings}
              <span>Cài đặt</span>
            </button>
            <button type="button" id="btn-top-login" class="welcome-nav-login-btn inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer">
              ${w.login}
              <span>Đăng nhập</span>
            </button>
          </div>
        </div>
      </header>

      <section class="hero-backdrop welcome-stage ${t}" aria-labelledby="welcome-heading">
        <div class="welcome-stage-inner max-w-6xl mx-auto px-4 sm:px-6">
          <div class="welcome-copy-zone">
            <div class="welcome-eyebrow-pill inline-flex items-center gap-2 max-w-full px-3.5 py-1.5 rounded-full text-xs font-extrabold">
              <span class="w-2 h-2 rounded-full bg-brand-red" aria-hidden="true"></span>
              <span>Cổng học tập · Cô Mai Huỳnh</span>
            </div>
            <h1 id="welcome-heading" class="font-display hero-title">
              Chào mừng các em<br />học sinh đến với<br />lớp học của <span class="hero-accent-word">cô Mai</span>
            </h1>
            <p class="hero-tagline">Tri thức là chìa khóa mở ra tương lai.</p>
            <div class="welcome-cta-row flex flex-wrap items-center gap-4 mt-4">
              <button type="button" id="btn-hero-start" class="btn-ink-pill min-h-[44px] text-sm md:text-base px-6 sm:px-7 py-3.5 inline-flex items-center justify-center gap-2.5 cursor-pointer">
                ${w.login}
                <span>Đăng nhập vào lớp học</span>
              </button>
              <span class="welcome-cta-dash hidden sm:inline-block" aria-hidden="true"></span>
              <div class="welcome-cta-stamp hidden sm:block" aria-hidden="true">
                ${Zo("welcome",!0)}
              </div>
            </div>
          </div>
        </div>
        ${Xo()}
      </section>
    `}function Vc(){return`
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
    `}function nc(){const t=e.socialFlow;if(t&&t.step==="not_enrolled"){const a=Array.isArray(t.codeChars)&&t.codeChars.length===10?t.codeChars:Array(10).fill(""),i=!!(t.error&&t.errorField==="code"),s=!!(t.error&&t.errorField==="name"),r=l=>`
        <input
          id="glogin-code-${l}"
          type="text"
          inputmode="text"
          maxlength="1"
          autocomplete="off"
          autocapitalize="characters"
          spellcheck="false"
          data-glogin-cell="${l}"
          class="glogin-code-cell${i?" is-error":""}"
          value="${c(a[l]||"")}"
          aria-label="Ký tự mã lớp thứ ${l+1}"
          ${t.loading?"disabled":""}
        />
      `;return`
        <img src="/assets/logo-mai-160.webp" alt="Ms. Mai Huynh English" class="glogin-logo is-compact" />
        <h1 class="glogin-title">Tham gia lớp học cô Mai</h1>
        <p class="glogin-sub">Nhập mã lớp và họ tên thật để cô Mai nhận ra và duyệt em vào lớp.</p>

        <div class="glogin-account-chip">
          <div class="glogin-account-info">
            <span class="glogin-account-icon">${w.mail}</span>
            <span class="glogin-account-email" title="${c(t.email||"")}">${c(t.email||"")}</span>
          </div>
          <button type="button" id="btn-glogin-switch-email" class="glogin-switch-link cursor-pointer" ${t.loading||e.loginSubmitting?"disabled":""}>Đổi email</button>
        </div>

        <div class="glogin-join-steps">
          <div class="glogin-step-block">
            <label for="glogin-code-0" class="glogin-step-head">
              <span class="glogin-step-num" aria-hidden="true">1</span>
              <span>Mã tham gia lớp cô Mai đã gửi</span>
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
              <span>Họ và tên của em</span>
            </label>
            <input
              id="glogin-student-name"
              type="text"
              autocomplete="name"
              maxlength="80"
              placeholder="VD: Nguyễn Minh Anh"
              class="glogin-name-input${s?" is-error":""}"
              value="${c(t.studentFullName||"")}"
              ${t.loading?"disabled":""}
            />
            <p class="glogin-field-hint">Điền đúng họ tên thật để cô Mai biết em là ai khi duyệt vào lớp.</p>
          </div>
        </div>

        ${t.error?`<div id="login-error-box" class="glogin-error-msg">${c(t.error)}</div>`:""}

        <button type="button" id="btn-glogin-submit-join" class="glogin-primary-btn cursor-pointer" ${t.loading?"disabled":""}>
          ${t.loading?"Đang gửi yêu cầu...":"Gửi yêu cầu vào lớp"}
        </button>
      `}if(t&&t.step==="pending_approval"){const a=String(t.className||t.request?.className||"").trim(),i=String(t.email||t.request?.email||"").trim(),s=String(t.displayName||t.request?.name||i||"Học sinh").trim(),r=String(t.joinCode||t.request?.joinCode||a||"—").trim();return`
        <div class="glogin-hourglass-circle" aria-hidden="true">
          ${w.hourglass}
        </div>
        <h1 class="glogin-title">Đã gửi yêu cầu cho cô Mai</h1>
        <p class="glogin-sub">
          ${a?`Khi cô duyệt, em sẽ tự động vào được lớp <strong class="glogin-email-highlight">${c(a)}</strong>.`:"Khi cô duyệt, em sẽ tự động vào được lớp học."}
        </p>

        <div class="glogin-summary-card">
          <div class="glogin-summary-hero">
            <div class="glogin-summary-avatar">${c(s.slice(0,1).toUpperCase()||"H")}</div>
            <div class="glogin-summary-hero-meta">
              <div class="glogin-summary-hero-name">${c(s)}</div>
              <div class="glogin-summary-hero-email">${c(i||"—")}</div>
            </div>
            <span class="glogin-status-pill">Chờ duyệt</span>
          </div>
          <div class="glogin-summary-divider"></div>
          <div class="glogin-summary-row">
            <span class="glogin-summary-label">Lớp đăng ký</span>
            <span class="glogin-summary-val">${c(a?`Lớp ${a}`:"—")}</span>
          </div>
          <div class="glogin-summary-row">
            <span class="glogin-summary-label">Mã tham gia</span>
            <span class="glogin-summary-val tabular-nums">${c(r)}</span>
          </div>
        </div>

        ${t.error?`<div id="login-error-box" class="glogin-error-msg mb-3">${c(t.error)}</div>`:""}

        <button type="button" id="btn-glogin-check-status" class="glogin-primary-btn cursor-pointer" style="margin-top:0;" ${t.loading?"disabled":""}>
          <span>${t.loading?"Đang kiểm tra...":"Kiểm tra cô đã duyệt chưa"}</span>
        </button>

        <button type="button" id="btn-glogin-use-other" class="glogin-help-link cursor-pointer" ${t.loading||e.loginSubmitting?"disabled":""}>
          Dùng email khác
        </button>
      `}return`
      <img src="/assets/logo-mai-160.webp" alt="Ms. Mai Huynh English" class="glogin-logo" />
      <div class="glogin-eyebrow-pill">Cổng học tập · Cô Mai Huỳnh</div>
      <h1 class="glogin-title">Đăng nhập lớp học</h1>
      <p class="glogin-sub">
        Dùng tài khoản Google mà cô Mai đã đăng ký cho&nbsp;em.
      </p>
      ${e.pendingExamDeepLink?`<div id="login-deeplink-notice" class="glogin-exam-notice">
           <span>🔗 Đăng nhập bằng Google để vào làm đề thi được chia sẻ.</span>
         </div>`:""}

      <button type="button" id="btn-login-google" class="glogin-google-btn cursor-pointer" ${e.loginSubmitting?"disabled":""}>
        ${w.googleLogo}
        <span>${e.loginSubmitting?"Đang kết nối Google...":"Đăng nhập bằng Google"}</span>
      </button>

      ${e.loginError?`<div id="login-error-box" class="glogin-error-msg">${c(e.loginError)}</div>`:""}

      <div class="glogin-trust-row">
        <span class="glogin-trust-pill">${w.check}<span>Không cần nhớ mật khẩu</span></span>
        <span class="glogin-trust-pill">${w.shield}<span>An toàn hơn</span></span>
      </div>

      <button type="button" id="btn-register-help" data-open-login-help="1" class="glogin-help-link cursor-pointer">
        Chưa vào được? Xem hướng dẫn
      </button>
    `}function ac(){const t=oe().colorMode==="dark",n=t?w.sun:w.moon,a=t?"Chuyển Nền sáng":"Chuyển Nền tối",i=e.socialLoginFlow,s=!!(i&&(i.step==="not_enrolled"||i.step==="pending_approval"));return`
      <div class="glogin-page">
        <header class="glogin-topbar">
          <button type="button" id="btn-back-welcome" class="glogin-back-pill cursor-pointer" aria-label="Quay lại trang chào cổng lớp học" title="Quay lại">
            ${w.backArrow}
            <span>Quay lại</span>
          </button>
          <div class="glogin-topbar-actions">
            <button type="button" data-open-settings="menu" class="glogin-settings-pill cursor-pointer" title="Cài đặt giao diện" aria-label="Cài đặt">
              ${w.settings}
              <span>Cài đặt</span>
            </button>
            <button
              type="button"
              id="btn-login-theme-mode"
              data-toggle-color-mode="1"
              class="glogin-mode-btn cursor-pointer"
              title="${c(a)}"
              aria-label="${c(a)}"
            >
              ${n}
            </button>
          </div>
        </header>

        <main class="glogin-main">
          <div class="glogin-card ${s?"is-form-step":"is-google-home"}" id="login-card-box">
            ${nc()}
          </div>
        </main>
      </div>
    `}function ic(){return`
      <div class="tab-grading-loader-inner">
        <svg class="msmai-grading-loader" viewBox="0 0 120 100" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <circle class="gloader-dot gloader-dot-1" cx="36" cy="50" r="6.8" />
          <circle class="gloader-dot gloader-dot-2" cx="60" cy="50" r="6.0" />
          <circle class="gloader-dot gloader-dot-3" cx="84" cy="50" r="5.2" />
        </svg>
      </div>
    `}let Wa=null;function ys(t){if(typeof document>"u"||!document.body)return;let n=document.getElementById("mobile-dock-persistent");if(!t||!Array.isArray(t.navItems)||t.navItems.length===0){document.body.classList.remove("has-mobile-dock"),n&&(n.hidden=!0);return}document.body.classList.add("has-mobile-dock"),n||(n=document.createElement("nav"),n.id="mobile-dock-persistent",n.className="mobile-bottom-dock",n.setAttribute("aria-label","Menu nhanh trên điện thoại"),n.setAttribute("translate","no"),document.body.appendChild(n));const a=`${t.role}|${t.navAttr}|${t.navItems.map(i=>i.key).join(",")}`;n.dataset.dockSignature!==a?(n.dataset.dockSignature=a,n.innerHTML=t.navItems.map(i=>`
        <button type="button" ${t.navAttr}="${i.key}" title="${c(i.label)}" aria-label="${c(i.label)}" class="dock-item-btn ${t.activeKey===i.key?"active":""}">
          <span>${i.icon}</span>
          <span class="truncate max-w-full px-1">${c(i.shortLabel||i.label)}</span>
        </button>
      `).join("")):n.querySelectorAll(".dock-item-btn").forEach(s=>{const r=s.getAttribute(t.navAttr);s.classList.toggle("active",r===t.activeKey)}),n.hidden=!1}function De(){typeof k.scrollTo=="function"&&(k.scrollY||0)>0&&k.scrollTo({top:0,behavior:"instant"})}function xs({role:t,navAttr:n,navItems:a,activeKey:i,topTitle:s,topBadge:r,userLabel:l,contentHtml:m}){const d=!!e.sidebarExpanded,u=d?"Thu gọn menu":"Mở rộng menu";Wa={role:t,navAttr:n,navItems:a,activeKey:i};const h=e.currentUser?ba(e.currentUser):null,f=h?.avatarUrl||e.currentUser?.avatarUrl||"",y=bt(h?.name||e.currentUser?.name||e.currentUser?.code||l||"U"),b=f?`<img src="${c(f)}" alt="${c(l)}" class="topbar-avatar-img" />`:`<span class="topbar-avatar-initials" aria-hidden="true">${c(y)}</span>`;return`
      <div class="portal-layout">
        <aside class="side-rail ${d?"is-expanded":""}" aria-label="${t==="teacher"?"Menu quản trị Cô Mai":"Menu chính học sinh"}">
          <div>
            <div class="rail-brand-row">
              <button type="button" id="brand-home-btn" class="rail-brand-btn" title="Ms. Mai Huynh English" aria-label="Ms. Mai Huynh English — Trang chủ cổng lớp học">
                <span class="rail-logo-tile">${w.logoBook}</span>
                <span class="rail-label text-left leading-tight">
                  <span class="block text-sm font-extrabold font-display">Ms. Mai Huynh</span>
                  <span class="block text-xs font-semibold" style="color: var(--color-rail-subtext);">English</span>
                </span>
              </button>
            </div>

            <nav class="rail-nav-list" aria-label="Điều hướng chính">
              ${a.map(x=>`
                <button type="button" ${n}="${x.key}" title="${c(x.label)}" aria-label="${c(x.label)}" class="rail-nav-btn ${i===x.key?"active":""}">
                  <span class="shrink-0">${x.icon}</span>
                  <span class="rail-label">${c(x.label)}</span>
                  <span class="rail-tooltip">${c(x.label)}</span>
                </button>
              `).join("")}
            </nav>
          </div>

          <div class="rail-footer-actions">
            <button type="button" id="btn-toggle-sidebar" class="rail-foot-btn" title="${u}" aria-label="${u}">
              <span class="shrink-0">${w.panelToggle}</span>
              <span class="rail-label text-xs font-bold">${u}</span>
              <span class="rail-tooltip">${u}</span>
            </button>
          </div>
        </aside>

        <div class="portal-workspace">
          <header class="workspace-topbar">
            <div class="flex items-center gap-2 sm:gap-2.5 min-w-0 flex-1">
              <button type="button" id="mobile-brand-btn" class="md:hidden mobile-logo-tile cursor-pointer" aria-label="Về trang chính">
                ${w.logoBook}
              </button>
              <div class="text-sm sm:text-base font-extrabold text-ink-navy font-display truncate">
                ${c(s)}
              </div>
              ${r?`<span class="hidden sm:inline-flex meta-pill text-xs font-bold shrink-0">${c(r)}</span>`:""}
            </div>

            <div class="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <button type="button" data-open-settings="1" class="topbar-avatar-btn" title="Cài đặt · ${c(l)}" aria-label="Mở Cài đặt (${c(l)})">
                ${b}
              </button>
              <button type="button" data-toggle-color-mode="1" class="btn-quiet w-9 h-9 min-w-[36px] min-h-[36px] rounded-full inline-flex items-center justify-center cursor-pointer shrink-0" title="${oe().colorMode==="dark"?"Chuyển Nền sáng":"Chuyển Nền tối"}" aria-label="Đổi chế độ nền sáng tối">
                ${oe().colorMode==="dark"?w.sun:w.moon}
              </button>
            </div>
          </header>

          <main id="${t==="teacher"?"teacher-dashboard":"student-dashboard"}" class="workspace-body">
            ${m}
          </main>
        </div>
      </div>
    `}function sc(){const t=e.materialSearch.trim().toLowerCase(),n=e.materialFilter==="Tất cả"?"Tất cả":gt(e.materialFilter);return(e.data?.materials||[]).filter(a=>{const i=gt(a.category),s=n==="Tất cả"||(n==="Ứng dụng HTML"?i==="Ứng dụng HTML"||Nt(a):i===n),r=!t||String(a.title||"").toLowerCase().includes(t)||i.toLowerCase().includes(t);return s&&r})}function ws(){const t=(e.data?.materials||[]).length,n=sc();return n.length===0?`<div class="surface-panel p-8 text-center text-ink-muted text-sm md:col-span-2">${t===0?"Cô Mai chưa đăng tải tài liệu nào.":"Không tìm thấy tài liệu phù hợp."}</div>`:n.map(a=>{if(Nt(a)){const m=Number(a.bundleFileCount||1);return`
            <div class="course-row-card p-4 sm:p-5 flex flex-col justify-between gap-4 min-w-0">
              <div class="flex items-start gap-3.5 min-w-0">
                <span class="html-app-badge px-3 py-1.5 rounded-xl text-xs font-extrabold tracking-wide shrink-0">
                  HTML APP
                </span>
                <div class="min-w-0 flex-1">
                  <h3 class="font-extrabold text-ink-navy text-base leading-snug font-display break-words">${c(a.title)}</h3>
                  <div class="text-xs text-ink-muted mt-2 flex flex-wrap items-center gap-1.5">
                    <span class="meta-pill font-semibold">${c(gt(a.category||"Ứng dụng HTML"))}</span>
                    <span class="meta-pill">${c(qe(a.targetClass))}</span>
                    ${m>1?`<span class="meta-pill tabular-nums">${m} file</span>`:""}
                    <span class="meta-pill tabular-nums">${c(a.fileSize||"Ứng dụng web")}</span>
                  </div>
                </div>
              </div>
              <div class="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2.5 sm:gap-3">
                <span class="text-xs text-ink-muted tabular-nums">Cập nhật: ${c(a.uploadedAt)}</span>
                <button type="button" data-view-material="${c(a.id)}" class="btn-cobalt px-4 py-2 min-h-[38px] rounded-full text-xs font-bold inline-flex items-center justify-center gap-1.5 shrink-0 cursor-pointer">
                  <span>Chạy ứng dụng ▶</span>
                </button>
              </div>
            </div>
          `}return Ma(a)?`
            <div class="course-row-card p-4 sm:p-5 flex flex-col justify-between gap-4 min-w-0">
              <div class="flex items-start gap-3.5 min-w-0">
                <span class="px-3 py-1.5 rounded-xl text-xs font-extrabold tracking-wide shrink-0 bg-sky-100 text-sky-900 border border-sky-200">
                  WEB
                </span>
                <div class="min-w-0 flex-1">
                  <h3 class="font-extrabold text-ink-navy text-base leading-snug font-display break-words">${c(a.title)}</h3>
                  <div class="text-xs text-ink-muted mt-2 flex flex-wrap items-center gap-1.5">
                    <span class="meta-pill font-semibold">${c(gt(a.category||"Link web"))}</span>
                    <span class="meta-pill">${c(qe(a.targetClass))}</span>
                    <span class="meta-pill">${c(a.fileSize||Hn(a.fileUrl))}</span>
                  </div>
                </div>
              </div>
              <div class="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2.5 sm:gap-3">
                <span class="text-xs text-ink-muted tabular-nums">Cập nhật: ${c(a.uploadedAt)}</span>
                <button type="button" data-view-material="${c(a.id)}" class="btn-cobalt px-4 py-2 min-h-[44px] rounded-full text-xs font-bold inline-flex items-center justify-center shrink-0 cursor-pointer">
                  Xem trước
                </button>
              </div>
            </div>
          `:La(a)?`
            <div class="course-row-card p-4 sm:p-5 flex flex-col justify-between gap-4 min-w-0">
              <div class="flex items-start gap-3.5 min-w-0">
                <span class="mat-drive-badge px-2.5 py-1.5 rounded-xl text-xs font-extrabold tracking-wide shrink-0 inline-flex items-center gap-1.5">
                  ${w.googleDrive}
                  <span>DRIVE</span>
                </span>
                <div class="min-w-0 flex-1">
                  <h3 class="font-extrabold text-ink-navy text-base leading-snug font-display break-words">${c(a.title)}</h3>
                  <div class="text-xs text-ink-muted mt-2 flex flex-wrap items-center gap-1.5">
                    <span class="meta-pill font-semibold">${c(gt(a.category||"Tài liệu"))}</span>
                    <span class="meta-pill">${c(qe(a.targetClass))}</span>
                    <span class="meta-pill">Google Drive</span>
                  </div>
                </div>
              </div>
              <div class="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2.5 sm:gap-3">
                <span class="text-xs text-ink-muted tabular-nums">Cập nhật: ${c(a.uploadedAt)}</span>
                <button type="button" data-view-material="${c(a.id)}" class="btn-cobalt px-4 py-2 min-h-[44px] rounded-full text-xs font-bold inline-flex items-center justify-center shrink-0 cursor-pointer">
                  Mở trên Drive
                </button>
              </div>
            </div>
          `:`
          <div class="course-row-card p-4 sm:p-5 flex flex-col justify-between gap-4 min-w-0">
            <div class="flex items-start gap-3.5 min-w-0">
              <span class="px-3 py-1.5 rounded-xl text-xs font-extrabold tracking-wide shrink-0 ${a.fileType==="MP3"||a.fileType==="WAV"?"bg-amber-100 text-amber-900 border border-amber-200":a.fileType==="DOCX"||a.fileType==="DOC"?"mat-type-badge":"bg-rose-100 text-rose-900 border border-rose-200"}">
                ${c(a.fileType)}
              </span>
              <div class="min-w-0 flex-1">
                <h3 class="font-extrabold text-ink-navy text-base leading-snug font-display break-words">${c(a.title)}</h3>
                <div class="text-xs text-ink-muted mt-2 flex flex-wrap items-center gap-1.5">
                  <span class="meta-pill font-semibold">${c(gt(a.category))}</span>
                  <span class="meta-pill">${c(qe(a.targetClass))}</span>
                  <span class="meta-pill tabular-nums">${c(a.fileSize||"Tài liệu lớp")}</span>
                </div>
              </div>
            </div>
            <div class="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2.5 sm:gap-3">
              <span class="text-xs text-ink-muted tabular-nums">Cập nhật: ${c(a.uploadedAt)}</span>
              <button type="button" data-view-material="${c(a.id)}" class="btn-cobalt px-4 py-2 min-h-[44px] rounded-full text-xs font-bold inline-flex items-center justify-center shrink-0 cursor-pointer">
                Xem & Tải về
              </button>
            </div>
          </div>
        `}).join("")}function ks(t,n=""){if(!t||t.length===0)return'<div class="py-10 px-4 text-center text-ink-muted text-sm rounded-2xl border border-slate-200 bg-slate-50/50">Chưa có tài liệu nào được đăng. Hãy chọn một cách đăng ở phía trên.</div>';const a=String(n||"").trim().toLowerCase(),i=a?t.filter(s=>String(s.title||"").toLowerCase().includes(a)):t;return i.length===0?`<div class="py-8 px-4 text-center text-ink-muted text-sm rounded-2xl border border-slate-200 bg-slate-50/50">Không tìm thấy tài liệu nào khớp với "${c(n.trim())}".</div>`:i.map(s=>{const r=Nt(s),l=Ma(s),m=La(s),d=Number(s.bundleFileCount||1),u=s.entryFile||"index.html";return`
          <div class="p-3.5 sm:p-4 rounded-2xl border border-slate-200 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 min-w-0">
            <div class="min-w-0 flex-1">
              <div class="flex flex-wrap items-center gap-2 min-w-0">
                ${r?'<span class="html-app-badge px-2.5 py-0.5 rounded-md text-xs font-extrabold shrink-0">HTML APP</span>':l?'<span class="px-2.5 py-0.5 rounded-md text-xs font-extrabold shrink-0 bg-sky-100 text-sky-900 border border-sky-200">LINK WEB</span>':m?`<span class="mat-drive-badge px-2.5 py-0.5 rounded-md text-xs font-extrabold shrink-0 inline-flex items-center gap-1">${w.googleDrive}<span>DRIVE</span></span>`:`<span class="mat-type-badge px-2.5 py-0.5 rounded-md text-xs font-bold shrink-0">${c(s.fileType||"FILE")}</span>`}
                <span class="font-bold text-sm text-ink-navy break-words min-w-0">${c(s.title)}</span>
              </div>
              <div class="text-xs text-ink-muted mt-1.5 flex flex-wrap items-center gap-2 tabular-nums">
                <span class="meta-pill">${c(s.category||"Tài liệu")}</span>
                <span class="meta-pill">${c(qe(s.targetClass))}</span>
                ${r?`<span class="meta-pill">${c(u)}${d>1?` · ${d} file`:""}</span>`:""}
                ${s.fileSize?`<span class="meta-pill">${c(s.fileSize)}</span>`:""}
                <span>${c(s.uploadedAt)}</span>
              </div>
            </div>
            <div class="flex items-center gap-2 shrink-0 w-full sm:w-auto justify-end">
              <button type="button" data-view-material="${c(s.id)}" class="${r?"btn-cobalt px-4 py-2 min-h-[44px] rounded-xl text-xs font-bold":"btn-quiet px-4 py-2 min-h-[44px] rounded-xl text-xs font-semibold text-ink-navy"} inline-flex items-center justify-center cursor-pointer">${r?"Chạy thử":"Xem"}</button>
              <button type="button" data-del-material="${c(s.id)}" class="mat-delete-btn px-4 py-2 min-h-[44px] rounded-xl text-xs font-semibold inline-flex items-center justify-center cursor-pointer">Xóa</button>
            </div>
          </div>
        `}).join("")}function rc(t){const n=["cover-crimson","cover-orange","cover-cobalt","cover-violet","cover-emerald"],a=["I","II","III","IV","V","VI","VII","VIII"],i=(t||[]).map(l=>ge(l)).filter(l=>e.currentUser?.role==="teacher"||l.status!=="draft");if(i.length===0)return'<div class="surface-panel p-8 text-center text-sm text-ink-muted">Chưa có khóa học nào được đăng.</div>';const s=Me(),r=e.currentUser?.role==="teacher"&&!e.previewingAsStudent?e.currentUser?.code||"COMAI":s?.code||"";return`
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        ${i.map((l,m)=>{const d=n[m%n.length],u=a[m]||String(m+1),h=Ut(l,null,r),f=h.overallPct;return`
              <article class="course-row-card overflow-hidden flex flex-col justify-between">
                <div>
                  <div class="course-cover-art ${d} gap-3">
                    <div class="min-w-0 flex-1">
                      <div class="flex flex-wrap items-center gap-1.5">
                        <span class="px-2.5 py-0.5 rounded-full bg-white/95 text-slate-900 text-xs font-extrabold tracking-wide">
                          ${c(qe(l.targetClass))}
                        </span>
                        <span class="px-2.5 py-0.5 rounded-full bg-slate-900/35 text-white text-xs font-bold tabular-nums">
                          ${l.units.filter(y=>y&&y.visible!==!1).length} chủ đề · ${h.totalItems} bài
                        </span>
                      </div>
                      <div class="text-xs font-bold text-white/90 uppercase tracking-wider mt-3">Hành trình học tập</div>
                      <div class="text-base sm:text-lg font-extrabold text-white font-display leading-snug mt-0.5 line-clamp-2">
                        ${c(l.title)}
                      </div>
                    </div>
                    <span class="cover-numeral shrink-0" aria-hidden="true">${l.coverImage?`<img src="${c(l.coverImage)}" alt="${c(l.title)}" class="course-cover-logo-thumb" />`:u}</span>
                  </div>

                  <div class="p-4 sm:p-5">
                    <p class="text-xs sm:text-sm text-ink-muted leading-relaxed line-clamp-2">${c(l.subtitle)}</p>
                    <div class="mt-3 flex items-center justify-between text-xs text-ink-muted font-semibold">
                      <span>Giảng viên: <b class="text-ink-navy">${c(l.instructorName||"Cô Mai Huỳnh")}</b></span>
                      <span class="tabular-nums font-extrabold text-brand-red">${f}%</span>
                    </div>
                    <div class="mt-1.5 h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div class="h-full bg-brand-red rounded-full" style="width:${Math.min(100,Math.max(0,f))}%"></div>
                    </div>
                  </div>
                </div>

                <div class="px-4 sm:px-5 pb-4 sm:pb-5 pt-1 flex flex-wrap items-center justify-between gap-2">
                  <span class="text-xs font-semibold text-ink-muted tabular-nums">${h.doneItems}/${h.totalItems} đã xong</span>
                  <button type="button" data-open-course="${c(l.id)}" class="btn-cobalt inline-flex items-center justify-center gap-1.5 px-4 py-2 min-h-[38px] rounded-full text-xs font-bold shrink-0 cursor-pointer">
                    <span>${f>0?"Tiếp tục":"Học ngay"}</span>
                    ${w.play}
                  </button>
                </div>
              </article>
            `}).join("")}
      </div>
    `}function oc(t){const n=(t||[]).filter(D=>D&&!D.scoreHidden&&D.score!==null&&D.score!==void 0&&Number.isFinite(Number(D.score)));if(n.length===0)return'<div class="p-6 text-center text-sm text-ink-muted">Chưa có dữ liệu điểm để vẽ biểu đồ tiến bộ.</div>';const a=n.slice(-8),i=640,s=216,r=44,l=32,m=26,d=26,u=38,h=i-r-m,f=s-d-u,y=Math.max(10,h-l*2),b=a.map((D,L)=>{const M=Math.max(0,Math.min(10,Number(D.score||0))),B=a.length===1?r+h/2:r+l+L/(a.length-1)*y,g=d+(1-M/10)*f;return{x:B,y:g,score:M,label:`Bài ${L+1}`,title:D.examTitle}}),x=b.map(D=>`${D.x.toFixed(1)},${D.y.toFixed(1)}`).join(" "),E=b.length>1?`M ${b[0].x.toFixed(1)},${(d+f).toFixed(1)} `+b.map(D=>`L ${D.x.toFixed(1)},${D.y.toFixed(1)}`).join(" ")+` L ${b[b.length-1].x.toFixed(1)},${(d+f).toFixed(1)} Z`:"",_=[0,5,8,10].map(D=>{const L=d+(1-D/10)*f;return`
          <line x1="${r}" y1="${L.toFixed(1)}" x2="${i-m}" y2="${L.toFixed(1)}" stroke="var(--color-rule)" stroke-dasharray="${D===8?"4 3":"0"}" stroke-width="1" />
          <text x="${r-8}" y="${(L+4).toFixed(1)}" text-anchor="end" font-size="12" font-weight="700" fill="var(--color-muted)">${D}</text>
        `}).join("");return`
      <svg viewBox="0 0 ${i} ${s}" class="w-full max-w-full h-48 sm:h-56 overflow-hidden" role="img" aria-label="Biểu đồ điểm số các bài thi gần đây">
        <defs>
          <linearGradient id="scoreAreaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" style="stop-color: var(--color-accent); stop-opacity: 0.24;" />
            <stop offset="100%" style="stop-color: var(--color-accent); stop-opacity: 0.02;" />
          </linearGradient>
        </defs>
        ${_}
        ${E?`<path d="${E}" fill="url(#scoreAreaGrad)" />`:""}
        ${b.length>1?`<polyline fill="none" stroke="var(--color-accent)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" points="${x}" />`:""}
        ${b.map(D=>`
          <g>
            <circle cx="${D.x.toFixed(1)}" cy="${D.y.toFixed(1)}" r="5.5" fill="var(--color-paper-2)" stroke="var(--color-accent)" stroke-width="3" />
            <text x="${D.x.toFixed(1)}" y="${(D.y-11).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--color-ink)">${D.score.toFixed(1).replace(".",",")}</text>
            <text x="${D.x.toFixed(1)}" y="${s-10}" text-anchor="middle" font-size="12" font-weight="600" fill="var(--color-muted)">${D.label}</text>
          </g>
        `).join("")}
      </svg>
    `}function Ss(t){const n=e.data?.examLeaderboards||{},a=Array.isArray(n[t.id])?[...n[t.id]]:[],i=a[0]||null,s=a[1]||null,r=a[2]||null,l='<svg viewBox="0 0 24 24" class="w-11 h-11 text-amber-500" fill="currentColor" aria-hidden="true"><path d="M5 3h14v4a5 5 0 0 1-4 4.9V15h3v2H6v-2h3v-3.1A5 5 0 0 1 5 7V3zm-2 2h2v3a3 3 0 0 1-2-2.8V5zm16 0h2v.2A3 3 0 0 1 19 8V5zM8 19h8v2H8v-2z"/></svg>',m='<svg viewBox="0 0 24 24" class="w-10 h-10" style="color: var(--trophy-silver-ink);" fill="currentColor" aria-hidden="true"><path d="M5 3h14v4a5 5 0 0 1-4 4.9V15h3v2H6v-2h3v-3.1A5 5 0 0 1 5 7V3zm-2 2h2v3a3 3 0 0 1-2-2.8V5zm16 0h2v.2A3 3 0 0 1 19 8V5zM8 19h8v2H8v-2z"/></svg>',d='<svg viewBox="0 0 24 24" class="w-9 h-9 text-orange-400" fill="currentColor" aria-hidden="true"><path d="M5 3h14v4a5 5 0 0 1-4 4.9V15h3v2H6v-2h3v-3.1A5 5 0 0 1 5 7V3zm-2 2h2v3a3 3 0 0 1-2-2.8V5zm16 0h2v.2A3 3 0 0 1 19 8V5zM8 19h8v2H8v-2z"/></svg>',u=(h,f)=>{const y=f===1?"h-36 sm:h-44":f===2?"h-28 sm:h-36":"h-24 sm:h-28",b=f===1?"bg-amber-500 text-white":f===2?"bg-slate-500 text-white":"bg-orange-500 text-white",x=f===1?l:f===2?m:d,E=f===1?"w-12 h-12 sm:w-14 sm:h-14 bg-amber-400 border-2 border-amber-500":f===2?"w-10 h-10 sm:w-12 sm:h-12 bg-slate-200 text-slate-800 border border-slate-300":"w-10 h-10 sm:w-11 sm:h-11 bg-orange-100 text-orange-900 border border-orange-200",_=f===1?' style="color:#451a03;"':"",D=h?`${Number(h.bestScore||0).toFixed(1).replace(".",",")} điểm`:"—";return`
        <div class="flex flex-col items-center text-center min-w-0">
          ${h?`
                <div class="relative mb-2">
                  ${f===1?`<span class="text-amber-500 flex justify-center -mb-1.5 transform -rotate-12">${w.crown}</span>`:""}
                  <div class="rounded-full flex items-center justify-center font-extrabold text-xs sm:text-sm ${E}"${_}>
                    ${c(bt(h.name))}
                  </div>
                </div>
                <div class="text-xs sm:text-sm font-extrabold text-ink-navy truncate max-w-full px-1">${c(h.name)}</div>
                <div class="text-xs font-bold text-emerald-700 tabular-nums mb-2 truncate max-w-full">${c(D)}</div>
              `:`
                <div class="text-xs text-ink-muted font-bold mb-2">—</div>
              `}
          <div class="exam-podium-slot exam-podium-slot--${f} w-full ${y} relative flex items-center justify-center">
            <span class="absolute top-2 right-2 sm:top-2.5 sm:right-2.5 w-6 h-6 rounded-full flex items-center justify-center text-xs font-black tabular-nums ${b}">
              ${f}
            </span>
            ${x}
          </div>
        </div>
      `};return`
      <div class="surface-panel max-w-5xl mx-auto p-4 sm:p-6 mt-5 min-w-0">
        <div class="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100">
          <div class="flex flex-wrap items-center gap-2 sm:gap-2.5 min-w-0">
            <span class="text-amber-500">${w.trophy}</span>
            <h2 class="text-base sm:text-lg font-extrabold text-ink-navy font-display">Bảng xếp hạng</h2>
            <span class="meta-pill px-2.5 py-0.5 rounded-full text-brand-red text-xs font-bold tabular-nums">
              ${a.length} Thí sinh
            </span>
          </div>
          <span class="text-xs text-ink-muted font-medium">Xếp theo điểm cao nhất</span>
        </div>

        ${a.length===0?'<div class="py-10 text-center text-sm text-ink-muted">Chưa có học sinh nào nộp bài cho đề thi này.</div>':`
              <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-center pt-5">
                <div class="lg:col-span-6 grid grid-cols-3 gap-2 sm:gap-3 items-end pt-4 min-w-0">
                  ${u(s,2)}
                  ${u(i,1)}
                  ${u(r,3)}
                </div>

                <div class="lg:col-span-6 rounded-2xl border border-slate-200 bg-slate-50/50 p-2.5 sm:p-3.5 space-y-2.5 max-h-[340px] overflow-y-auto min-w-0">
                  ${a.map(h=>{const f=h.rank===1,y=`${Number(h.bestScore||0).toFixed(1).replace(".",",")} điểm`;return`
                        <div class="px-3 sm:px-3.5 py-2.5 rounded-xl border flex items-center justify-between gap-2.5 sm:gap-3 min-w-0 ${f?"bg-amber-50/90 border-amber-400":h.isCurrentUser?"accent-pill border-slate-300":"bg-white border-slate-200"}">
                          <div class="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1">
                            <span class="w-7 h-7 rounded-full flex items-center justify-center text-xs font-black shrink-0 tabular-nums ${f?"bg-amber-500 text-white":"bg-slate-100 text-slate-700"}">${h.rank}</span>
                            <span class="w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center text-xs font-extrabold shrink-0 ${f?"bg-amber-400":"bg-slate-200 text-slate-700"}"${f?' style="color:#451a03;"':""}>${c(bt(h.name))}</span>
                            <div class="min-w-0 flex-1">
                              <div class="text-xs sm:text-sm font-extrabold text-ink-navy truncate">
                                ${c(h.name)}
                                ${h.isCurrentUser?'<span class="ml-1 px-1.5 py-0.5 rounded-full bg-brand-red text-white text-xs font-bold">Em</span>':""}
                              </div>
                              <div class="text-xs text-emerald-700 font-bold tabular-nums truncate">
                                ${c(y)}
                              </div>
                            </div>
                          </div>
                          <span class="w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${f?"bg-amber-400":"bg-slate-200 text-slate-600"}"${f?' style="color:#451a03;"':""}>${f?w.crown:`<span class="text-xs font-black">${h.rank}</span>`}</span>
                        </div>
                      `}).join("")}
                </div>
              </div>
            `}
      </div>
    `}function cc(t,n){const a=Number((e.data?.examAttemptCounts||{})[t.id]??(e.data?.submissions||[]).filter(h=>h.examId===t.id).length),i=[...n.submissions].filter(h=>h.examId===t.id).reverse(),s=t.showLeaderboard!==!1,r=e.examLobbyView||"info",l=r==="leaderboard"&&!s?"info":r,m=Va(t,n.submissions),d='<svg viewBox="0 0 24 24" class="w-4 h-4 text-brand-red" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM18 18h3v3h-3zM18 14h3"/></svg>',u=[m.notOpenedYet?'<span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-50 text-amber-800">Chưa mở</span>':"",m.isClosed?'<span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-rose-50 text-rose-700">Đã đóng</span>':"",m.hasPassword?'<span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-slate-100 text-slate-700">🔒 Có mật khẩu</span>':"",m.maxAttempts>0?`<span class="meta-pill px-2.5 py-0.5 rounded-full text-xs font-bold text-brand-red tabular-nums">Tối đa ${m.maxAttempts} lượt (${m.usedAttempts}/${m.maxAttempts})</span>`:"",t.proctorMode==="fullscreen"?'<span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-50 text-amber-800">🛡 Giám sát toàn màn hình</span>':""].filter(Boolean).join("");return`
      <div class="py-2">
        <div class="mb-4 flex flex-wrap items-center justify-between gap-2">
          <button type="button" id="btn-back-exam-list" class="btn-quiet px-3.5 py-2 min-h-[38px] rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer">
            ${w.backArrow}
            <span>${m.isTeacherPreview?"Quay lại Quản lý đề thi":"Quay lại danh sách đề"}</span>
          </button>
        </div>

        ${m.isTeacherPreview?`<div class="exam-notice-banner max-w-lg mx-auto mb-4 text-xs font-bold">
                 <span>👁️ Chế độ xem thử như học sinh — Giáo viên có thể kiểm tra phòng chờ và làm thử mọi đề thi.</span>
               </div>`:""}

        <div class="exam-lobby-card max-w-lg mx-auto p-5 sm:p-8">
          <h1 class="text-xl sm:text-2xl font-extrabold text-ink-navy font-display text-center leading-snug break-words">
            ${c(t.title)}
          </h1>
          <div class="mt-2.5 flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-ink-navy">
            <span>Mã đề thi: <span class="tabular-nums">${c(t.id)}</span></span>
            ${d}
          </div>

          ${u?`<div class="mt-3 flex flex-wrap items-center justify-center gap-1.5">${u}</div>`:""}

          <div class="mt-6 space-y-3.5 text-sm">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="inline-flex items-center gap-2 text-ink-muted font-medium">
                ${w.clock}
                <span>Thời gian làm bài</span>
              </span>
              <span class="font-extrabold text-ink-navy tabular-nums">${Number(t.durationMinutes)>0?`${t.durationMinutes} phút`:"Không giới hạn"}</span>
            </div>

            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="inline-flex items-center gap-2 text-ink-muted font-medium">
                ${w.calendar}
                <span>Đối tượng / Thời gian</span>
              </span>
              <span class="font-extrabold text-ink-navy text-right break-words min-w-0">${c(hs(t))} · ${c(Wo(t))}</span>
            </div>

            <div class="flex items-center justify-between gap-3">
              <span class="inline-flex items-center gap-2 text-ink-muted font-medium">
                ${w.helpCircle}
                <span>Số lượng câu hỏi</span>
              </span>
              <span class="font-extrabold text-ink-navy tabular-nums">${(t.questions||[]).length}</span>
            </div>

            <div class="flex items-center justify-between gap-3">
              <span class="inline-flex items-center gap-2 text-ink-muted font-medium">
                ${w.doc}
                <span>Loại đề</span>
              </span>
              <span class="font-extrabold text-ink-navy">${t.mode==="pdf_sheet"?"PDF + Phiếu tô":"Trắc nghiệm"}</span>
            </div>

            <div class="flex items-center justify-between gap-3">
              <span class="inline-flex items-center gap-2 text-ink-muted font-medium">
                ${w.users}
                <span>Tổng lượt đã làm của đề</span>
              </span>
              <span class="font-extrabold text-ink-navy tabular-nums">${a} lượt</span>
            </div>
          </div>

          ${m.canEnter?"":`<div class="exam-notice-banner is-warn mt-5 text-xs font-bold">
                   <span>${c(m.blockReason)}</span>
                 </div>`}

          <button type="button" id="btn-begin-exam" data-exam-id="${c(t.id)}" class="btn-cobalt w-full mt-6 py-3 min-h-[42px] rounded-xl text-sm font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed" ${m.canEnter?"":'disabled aria-disabled="true"'}>
            <span>${m.canEnter?"Bắt đầu thi":"Chưa thể vào làm bài"}</span>
            <span aria-hidden="true">${m.canEnter?"›":""}</span>
          </button>
        </div>

        <div class="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 mt-5">
          <button type="button" data-lobby-view="history" class="w-full sm:w-auto px-5 py-2.5 min-h-[42px] rounded-xl border text-xs sm:text-sm font-bold inline-flex items-center justify-center cursor-pointer transition-colors ${l==="history"?"bg-slate-200/80 border-slate-300 text-ink-navy":"bg-white border-slate-200 text-ink-navy hover:border-slate-400"}">
            Xem lịch sử làm bài
          </button>
          ${s?`<button type="button" data-lobby-view="leaderboard" class="w-full sm:w-auto px-5 py-2.5 min-h-[42px] rounded-xl border text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer transition-colors ${l==="leaderboard"?"accent-pill border-slate-300 text-brand-red":"bg-white border-slate-200 text-ink-navy hover:border-slate-400"}">
                  <span class="text-amber-500">${w.trophy}</span>
                  <span>Bảng xếp hạng</span>
                </button>`:""}
        </div>

        ${l==="history"?`
              <div class="surface-panel max-w-3xl mx-auto p-5 sm:p-6 mt-5">
                <div class="flex items-center justify-between gap-2 mb-3">
                  <h2 class="text-base font-extrabold text-ink-navy font-display">Lịch sử làm bài của em</h2>
                  <span class="text-xs font-bold text-ink-muted tabular-nums">${i.length} lần làm</span>
                </div>
                ${i.length===0?'<div class="p-4 rounded-xl bg-slate-50 text-sm text-ink-muted">Em chưa làm đề thi này lần nào.</div>':`
                      <div class="space-y-2.5">
                        ${i.map((h,f)=>{const y=!!(h.scoreHidden||h.score===null||h.score===void 0);return`
                              <div class="p-3.5 rounded-xl border border-slate-200 bg-white flex flex-wrap items-center justify-between gap-3">
                                <div>
                                  <div class="text-xs font-extrabold text-ink-navy">Lần #${i.length-f}</div>
                                  <div class="text-xs text-ink-muted mt-0.5 tabular-nums">${y?`Đã nộp ${h.total} câu`:`Đúng ${h.correctCount}/${h.total} câu`} · ${c(h.submittedAt)}</div>
                                </div>
                                ${y?'<span class="px-3 py-1 rounded-full text-xs font-extrabold bg-amber-50 text-amber-800">Chờ công bố</span>':`<span class="px-3 py-1 rounded-full text-xs font-extrabold tabular-nums ${h.score>=8?"bg-emerald-50 text-emerald-700":h.score>=6.5?"bg-amber-50 text-amber-800":"bg-rose-50 text-rose-700"}">${Number(h.score).toFixed(1).replace(".",",")}/10</span>`}
                              </div>
                            `}).join("")}
                      </div>
                    `}
              </div>
            `:l==="leaderboard"&&s?Ss(t):""}
      </div>
    `}function Ga(t,n){return`
      <g>
        <circle cx="${t}" cy="${n}" r="86" fill="#fef08a" opacity="0.46" />
        <circle cx="${t}" cy="${n}" r="62" fill="#fde047" opacity="0.58" />
        <circle cx="${t}" cy="${n}" r="40" fill="#facc15" opacity="0.94" />
        <circle cx="${t}" cy="${n}" r="29" fill="#fde047" opacity="0.42" />
      </g>
    `}function Re(t,n,a=1,i=.9){return`
      <g transform="translate(${t}, ${n}) scale(${a})" opacity="${i}">
        <rect x="-48" y="0" width="96" height="20" rx="10" fill="#ffffff" />
        <circle cx="-24" cy="2" r="16" fill="#ffffff" />
        <circle cx="0" cy="-6" r="22" fill="#ffffff" />
        <circle cx="25" cy="3" r="15" fill="#ffffff" />
      </g>
    `}function Ve(t,n,a=1,i="#4e9a5e"){const s=11*a,r=6*a,l=2*a,m=(2.3*a).toFixed(1);return`<path d="M${(t-s).toFixed(1)} ${(n+l).toFixed(1)} Q${(t-s*.5).toFixed(1)} ${(n-r).toFixed(1)} ${t.toFixed(1)} ${n.toFixed(1)} Q${(t+s*.5).toFixed(1)} ${(n-r).toFixed(1)} ${(t+s).toFixed(1)} ${(n+l).toFixed(1)}" stroke="${i}" stroke-width="${m}" stroke-linecap="round" stroke-linejoin="round" fill="none" />`}function za({x:t,y:n,scale:a=1,body:i,stripe:s,board:r}){const l=[18,66,114,162],m=[18,51,84,117],d=[52,166];return`
      <g transform="translate(${t}, ${n}) scale(${a})">
        <rect x="46" y="0" width="114" height="18" rx="6" fill="${r}" />
        <text x="103" y="12.5" text-anchor="middle" font-family="Outfit, 'Be Vietnam Pro', sans-serif" font-size="11" font-weight="900" letter-spacing="1.2" fill="#ffffff">ENGLISH</text>
        <rect x="6" y="14" width="208" height="88" rx="14" fill="${i}" />
        <rect x="16" y="16" width="188" height="4" rx="2" fill="#ffffff" opacity="0.16" />
        <rect x="6" y="88" width="208" height="14" rx="7" fill="${r}" opacity="0.48" />
        <rect x="6" y="57" width="208" height="7" fill="${s}" />
        ${l.map(u=>`<rect x="${u}" y="25" width="38" height="25" rx="6" fill="#ffffff" opacity="0.96" />`).join("")}
        ${m.map(u=>`<rect x="${u}" y="68" width="27" height="20" rx="5" fill="#ffffff" opacity="0.94" />`).join("")}
        <rect x="152" y="67" width="28" height="33" rx="5" fill="${r}" opacity="0.32" />
        <rect x="155" y="69" width="22" height="27" rx="4" fill="#ffffff" opacity="0.94" />
        <line x1="166" y1="69" x2="166" y2="96" stroke="${i}" stroke-width="1.6" />
        <rect x="184" y="68" width="18" height="20" rx="4" fill="#ffffff" opacity="0.94" />
        <circle cx="207" cy="89" r="3.6" fill="${s}" />
        <rect x="196" y="96" width="22" height="5" rx="2.5" fill="${r}" />
        ${d.map(u=>`
          <circle cx="${u}" cy="100" r="17.5" fill="${r}" />
          <circle cx="${u}" cy="100" r="14.5" fill="#1e293b" />
          <circle cx="${u}" cy="100" r="10.2" fill="#334155" />
          <circle cx="${u}" cy="100" r="6.2" fill="#e2e8f0" />
          <circle cx="${u}" cy="100" r="2.4" fill="#475569" />
        `).join("")}
      </g>
    `}function lc(t){const n=t==="crimson"||t==="cobalt"?t:"emerald";if(n==="crimson"){const m=Array.from({length:16},(h,f)=>{const y=f*Math.PI/8,b=Math.cos(y),x=Math.sin(y),E=(675+11*b).toFixed(1),_=(235+11*x).toFixed(1),D=(675+105*b).toFixed(1),L=(235+105*x).toFixed(1),M=(675+(105-1.5)*b).toFixed(1),B=(235+(105-1.5)*x).toFixed(1);return`
          <line x1="${E}" y1="${_}" x2="${D}" y2="${L}" stroke="#e58899" stroke-width="1.6" />
          <rect x="${(Number(M)-7).toFixed(1)}" y="${(Number(B)-4.8).toFixed(1)}" width="14" height="9.6" rx="4.8" fill="#ffffff" stroke="#d96b7e" stroke-width="1.8" />
        `}).join(""),d=[263,278,293,308],u=[487,497];return`
        <svg viewBox="0 0 800 380" preserveAspectRatio="xMidYMax meet" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <g data-scene-landmarks="crimson">
            ${Ga(515,120)}
            ${Re(214,86,.92,.88)}
            ${Re(594,74,.85,.86)}
            ${Re(388,118,.68,.78)}
            ${Ve(338,76,.92,"#d96b7e")}
            ${Ve(368,94,.76,"#d96b7e")}
            ${Ve(438,70,.82,"#d96b7e")}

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
              ${m}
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
              ${u.map(h=>`<line x1="${h}" y1="250" x2="${h}" y2="322" stroke="#cc1f2f" stroke-width="2.4" />`).join("")}
              ${d.map(h=>`<line x1="477" y1="${h}" x2="507" y2="${h}" stroke="#cc1f2f" stroke-width="2.2" />`).join("")}
              <rect x="468" y="334" width="48" height="8" rx="2" fill="#7a111b" />
            </g>

            <!-- Red Double-Decker Bus -->
            ${za({x:218,y:228,scale:1,body:"#cc1f2f",stripe:"#f5c842",board:"#7a111b"})}
          </g>
        </svg>
      `}if(n==="cobalt"){const s=m=>{const d=m-32,u=64;return`
          <g>
            <line x1="${m}" y1="54" x2="${m}" y2="70" stroke="#5689c0" stroke-width="2.8" stroke-linecap="round" />
            <polygon points="${m},66 ${m-24},114 ${m+24},114" fill="#5689c0" />
            <rect x="${d-2}" y="92" width="10" height="22" fill="#76a5d8" />
            <polygon points="${d+3},78 ${d-3},92 ${d+9},92" fill="#5689c0" />
            <rect x="${d+u-8}" y="92" width="10" height="22" fill="#76a5d8" />
            <polygon points="${d+u-3},78 ${d+u-9},92 ${d+u+3},92" fill="#5689c0" />
            <rect x="${d}" y="114" width="${u}" height="170" fill="#89b3df" />
            <rect x="${d-3}" y="113" width="${u+6}" height="5" rx="2" fill="#5689c0" />
            <rect x="${d-3}" y="162" width="${u+6}" height="5" rx="2" fill="#5689c0" />
            <rect x="${d-3}" y="208" width="${u+6}" height="5" rx="2" fill="#5689c0" />
            <!-- Arched Windows -->
            <path d="M${m-18} 150v-14a7 7 0 0 1 14 0v14Z" fill="#5689c0" />
            <path d="M${m+4} 150v-14a7 7 0 0 1 14 0v14Z" fill="#5689c0" />
            <path d="M${m-18} 196v-16a7 7 0 0 1 14 0v16Z" fill="#5689c0" />
            <path d="M${m+4} 196v-16a7 7 0 0 1 14 0v16Z" fill="#5689c0" />
            <path d="M${m-15} 195v-14a4 4 0 0 1 8 0v14Z" fill="#e8f3fe" opacity="0.72" />
            <path d="M${m+7} 195v-14a4 4 0 0 1 8 0v14Z" fill="#e8f3fe" opacity="0.72" />
            <path d="M${m-16} 268v-28a16 16 0 0 1 32 0v28Z" fill="#467bb4" />
            <!-- Tower Pier -->
            <rect x="${d-8}" y="284" width="${u+16}" height="40" rx="4" fill="#467bb4" />
            <rect x="${d-11}" y="282" width="${u+22}" height="6" rx="3" fill="#5689c0" />
          </g>
        `},r=[[150,166],[124,196],[98,222],[72,240],[46,252]],l=[[650,166],[676,196],[702,222],[728,240],[754,252]];return`
        <svg viewBox="0 0 800 380" preserveAspectRatio="xMidYMax meet" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <g data-scene-landmarks="cobalt">
            ${Ga(400,120)}
            ${Re(104,82,.88,.88)}
            ${Re(694,86,.88,.88)}
            ${Re(292,114,.65,.78)}
            ${Ve(322,72,.86,"#538cc6")}
            ${Ve(352,88,.72,"#538cc6")}
            ${Ve(466,76,.84,"#538cc6")}

            <!-- Pale Blue London City Skyline -->
            <path d="M-320 306V254h92v-20h48v20h54v-32h40v18h52v-24h48v24h58v-38l12-34 12 34v38h52v-22h44v-36c0-16 28-16 28 0v36h46v-26h54v-44l10-38 10 38v44h52v-22h48v22h60v-28h56v28h104v20h128v52H-320Z" fill="#c8e0f8" opacity="0.82" />

            <!-- Tower Bridge Upper Walkway -->
            <rect x="236" y="144" width="328" height="18" fill="#76a5d8" />
            <rect x="236" y="142" width="328" height="4" fill="#5689c0" />
            <rect x="236" y="160" width="328" height="4" fill="#5689c0" />
            ${Array.from({length:12},(m,d)=>`<rect x="${254+d*25}" y="148" width="12" height="9" rx="2" fill="#e8f3fe" opacity="0.85" />`).join("")}

            <!-- Suspension Cables & Vertical Hangers -->
            <path d="M174 134 Q112 222 24 260" stroke="#467bb4" stroke-width="4" fill="none" />
            <path d="M174 142 Q112 226 24 264" stroke="#76a5d8" stroke-width="1.8" fill="none" />
            <path d="M626 134 Q688 222 776 260" stroke="#467bb4" stroke-width="4" fill="none" />
            <path d="M626 142 Q688 226 776 264" stroke="#76a5d8" stroke-width="1.8" fill="none" />
            ${r.map(([m,d])=>`<line x1="${m}" y1="${d}" x2="${m}" y2="266" stroke="#5689c0" stroke-width="2" />`).join("")}
            ${l.map(([m,d])=>`<line x1="${m}" y1="${d}" x2="${m}" y2="266" stroke="#5689c0" stroke-width="2" />`).join("")}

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
            ${za({x:312,y:178,scale:.8,body:"#1967b8",stripe:"#f3c644",board:"#104178"})}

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
      `}const a=[{cx:44,cy:348,petal:"#fde047",center:"#f97316"},{cx:88,cy:362,petal:"#ffffff",center:"#facc15"},{cx:204,cy:358,petal:"#fde047",center:"#f97316"},{cx:306,cy:368,petal:"#ffffff",center:"#facc15"},{cx:528,cy:362,petal:"#fde047",center:"#f97316"},{cx:616,cy:348,petal:"#ffffff",center:"#facc15"},{cx:688,cy:364,petal:"#fde047",center:"#f97316"},{cx:756,cy:352,petal:"#ffffff",center:"#facc15"}],i=({cx:s,cy:r,petal:l,center:m})=>`
      <g>
        <circle cx="${s}" cy="${r-3.2}" r="2.3" fill="${l}" />
        <circle cx="${s+3}" cy="${r-.8}" r="2.3" fill="${l}" />
        <circle cx="${s+1.9}" cy="${r+2.8}" r="2.3" fill="${l}" />
        <circle cx="${s-1.9}" cy="${r+2.8}" r="2.3" fill="${l}" />
        <circle cx="${s-3}" cy="${r-.8}" r="2.3" fill="${l}" />
        <circle cx="${s}" cy="${r}" r="1.8" fill="${m}" />
      </g>
    `;return`
      <svg viewBox="0 0 800 380" preserveAspectRatio="xMidYMax meet" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <clipPath id="shome-emerald-balloon-clip">
            <path d="M650 50 C678 50 694 72 690 98 C686 118 669 132 662 138 H638 C631 132 614 118 610 98 C606 72 622 50 650 50 Z" />
          </clipPath>
        </defs>
        <g data-scene-landmarks="emerald">
          ${Ga(330,120)}
          ${Re(108,92,.92,.9)}
          ${Re(492,78,.85,.88)}
          ${Re(738,134,.68,.8)}
          ${Ve(402,74,.95,"#4e9a5e")}
          ${Ve(436,92,.78,"#4e9a5e")}
          ${Ve(376,102,.7,"#4e9a5e")}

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
          ${za({x:274,y:212,scale:1,body:"#1e8242",stripe:"#f3c644",board:"#165e30"})}

          <!-- Scattered Yellow & White Wildflowers -->
          ${a.map(i).join("")}
        </g>
      </svg>
    `}function dc(t){if(e.studentTab==="home"){const a=be(e.theme)?e.theme:Kt(),i=t&&t.student||e.currentUser||{name:"Em"},s=String(i.name||"Em").trim()||"Em",r=new Date().getHours(),l=r<12?"Chào buổi sáng":r<18?"Chào buổi chiều":"Chào buổi tối",m=Array.isArray(e.data?.exams)?e.data.exams:[],d=new Set((t?.submissions||[]).map(M=>String(M?.examId||"").trim()).filter(Boolean)),u=m.filter(M=>M&&!d.has(String(M.id||"").trim())),h=u[0]?.title||m[0]?.title||"Chưa có đề mới",f=Array.isArray(e.data?.courses)?e.data.courses:[];let y=0,b=0;f.forEach(M=>{const B=Ut(M,null,t?.student?.code);y+=Number(B?.totalItems||0),b+=Number(B?.doneItems||0)});const x=y>0?Math.round(b/y*100):0,E=Array.isArray(e.data?.materials)?e.data.materials:[],_=E[0],D=_?.title||"Chưa có tài liệu mới",L=_?gt(_.category):"";return`
        <section class="shome-stage" data-shome-theme="${c(a)}" aria-label="Trang chủ chào mừng">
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
              <span class="shome-eyebrow-text">WEBSITE HỌC TẬP TIẾNG ANH</span>
              <span class="shome-eyebrow-line" aria-hidden="true"></span>
            </div>

            <h1 class="shome-greeting-title">${l}, ${c(s)}!</h1>
            <p class="shome-greeting-desc mob-hide">
              Chào mừng em đến với lớp học của cô Mai.<br class="hidden sm:inline" /> Tài liệu, Phòng luyện đề và khóa học đều ở đây, em chọn mục bên dưới để bắt đầu nhé.
            </p>
          </div>

          <div class="shome-summary-grid" aria-label="Tóm tắt học tập hôm nay">
            <button type="button" data-shome-goto="exams" class="shome-summary-card cursor-pointer">
              <span class="shome-summary-kicker">Bài sắp tới · Phòng luyện đề</span>
              <strong class="shome-summary-metric">${u.length>0?`${u.length} đề cần làm`:`${m.length} đề sẵn có`}</strong>
              <span class="shome-summary-meta">${c(h)}</span>
            </button>

            <button type="button" data-shome-goto="results" class="shome-summary-card cursor-pointer">
              <span class="shome-summary-kicker">Tiến độ · Kết quả học tập</span>
              <strong class="shome-summary-metric">${t?.examCount||0} bài đã nộp · ĐTB ${c(t?.avgDisplay||"0,0")}</strong>
              <span class="shome-summary-meta">${f.length>0?`Hoàn thành ${x}% lộ trình (${b}/${y} mục)`:"Chưa có khóa học được giao"}</span>
            </button>

            <button type="button" data-shome-goto="materials" class="shome-summary-card cursor-pointer">
              <span class="shome-summary-kicker">Tài liệu mới · Kho tài liệu</span>
              <strong class="shome-summary-metric">${E.length} tài liệu lớp học</strong>
              <span class="shome-summary-meta">${L?`${c(L)}: `:""}${c(D)}</span>
            </button>
          </div>

          <div class="shome-scene-wrap" aria-hidden="true">${lc(a)}</div>
        </section>
      `}if(e.studentTab==="materials"){const a=["Tất cả",...Di];return`
        <div>
          <div class="flex flex-wrap items-center justify-between gap-3 mb-3 sm:mb-5">
            <div class="min-w-0 mob-hide">
              <h1 class="text-2xl sm:text-3xl font-extrabold text-ink-navy font-display">Kho Tài liệu Tiếng Anh</h1>
              <p class="text-sm text-ink-muted mt-0.5">Tài liệu ôn tập, ngữ pháp, từ vựng và file nghe do cô Mai biên soạn.</p>
            </div>
            <input
              id="material-search-input"
              type="search"
              value="${c(e.materialSearch)}"
              placeholder="Tìm tên tài liệu..."
              class="px-4 py-2.5 min-h-[40px] rounded-full border border-slate-200 bg-white text-sm focus:outline-none focus:border-sky-500 w-full sm:w-72 max-w-full"
            />
          </div>

          <div class="flex flex-wrap gap-2 mb-4 md:mb-6 mob-chip-rail">
            ${a.map(i=>`
              <button type="button" data-mat-cat="${c(i)}" class="chip-tab px-4 py-2 min-h-[38px] rounded-full text-xs font-bold inline-flex items-center justify-center cursor-pointer ${e.materialFilter===i?"active":""}">
                ${c(i)}
              </button>
            `).join("")}
          </div>

          <div id="materials-list-container" class="grid grid-cols-1 md:grid-cols-2 gap-4">
            ${ws()}
          </div>
        </div>
      `}if(e.studentTab==="exams"){const a=e.data.exams||[];if(e.examLobbyId){const u=a.find(h=>h.id===e.examLobbyId);if(u)return cc(u,t);e.examLobbyId=null}const i=ms(),s=(Array.isArray(e.data?.examReminders)?e.data.examReminders:[]).filter(u=>u&&u.id&&!i.has(String(u.id))),r=s.length>0?`<div class="space-y-2.5 mb-5" id="student-exam-reminders">
              ${s.slice(0,5).map(u=>`
                  <div class="exam-notice-banner is-warn" data-exam-reminder-card="${c(u.id)}">
                    <div class="min-w-0 flex-1 space-y-0.5">
                      <div class="text-xs font-extrabold flex flex-wrap items-center gap-1.5">
                        <span>🔔 Nhắc nhở từ Cô Mai</span>
                        ${u.examTitle?`<span>· ${c(u.examTitle)}</span>`:""}
                        ${u.sentAt?`<span class="opacity-75 font-semibold">(${c(u.sentAt)})</span>`:""}
                      </div>
                      <div class="text-xs sm:text-sm font-semibold">${c(u.message||"")}</div>
                    </div>
                    <div class="flex items-center gap-2 shrink-0">
                      ${u.examId&&a.some(h=>h.id===u.examId)?`<button type="button" data-open-reminder-exam="${c(u.examId)}" data-reminder-id="${c(u.id)}" class="btn-cobalt px-3 py-1.5 min-h-[36px] rounded-xl text-xs font-bold cursor-pointer">
                               Xem đề
                             </button>`:""}
                      <button type="button" data-dismiss-exam-reminder="${c(u.id)}" class="btn-quiet px-3 py-1.5 min-h-[36px] rounded-xl text-xs font-bold cursor-pointer">
                        Đã xem
                      </button>
                    </div>
                  </div>
                `).join("")}
            </div>`:"",l=[{key:"all",label:"Tất cả"},{key:"standard",label:"Trắc nghiệm Online"},{key:"pdf_sheet",label:"Đề PDF + Phiếu tô"},{key:"listening",label:"Listening"}],m=a.filter(u=>e.examFilter==="standard"?u.mode!=="pdf_sheet"&&!u.audioUrl&&!u.ttsAudioScript:e.examFilter==="pdf_sheet"?u.mode==="pdf_sheet":e.examFilter==="listening"?!!(u.audioUrl||u.ttsAudioScript):!0),d=["bg-sky-600","bg-orange-500","bg-violet-600","bg-emerald-600"];return`
        <div>
          <div class="mb-5 mob-hide">
            <h1 class="text-2xl sm:text-3xl font-extrabold text-ink-navy font-display">Phòng luyện đề</h1>
            <p class="text-sm text-ink-muted mt-0.5">Chọn đề thi bên dưới để xem thông tin chi tiết, bảng xếp hạng và bắt đầu làm bài.</p>
          </div>

          ${r}

          <div class="flex flex-wrap gap-2 mb-4 md:mb-6 mob-chip-rail">
            ${l.map(u=>`
              <button type="button" data-exam-filter="${u.key}" class="chip-tab px-4 py-2 min-h-[38px] rounded-full text-xs font-bold inline-flex items-center justify-center cursor-pointer ${e.examFilter===u.key?"active":""}">
                ${c(u.label)}
              </button>
            `).join("")}
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-2 gap-3.5 sm:gap-5">
            ${m.length===0?`<div class="surface-panel p-8 text-center text-sm text-ink-muted lg:col-span-2">${a.length===0?"Cô Mai chưa giao đề thi nào.":"Chưa có đề thi nào trong mục này."}</div>`:m.map((u,h)=>{const f=t.submissions.filter(T=>T.examId===u.id).slice(-1)[0],y=Number((e.data?.examAttemptCounts||{})[u.id]||0),b=Va(u,t.submissions),x=zo(u),E=d[h%d.length],_=!!(u.audioUrl||u.ttsAudioScript),D=_?"exam-pill-listening":u.mode==="pdf_sheet"?"exam-pill-pdf":"exam-pill-online",L=_?"LISTENING":u.mode==="pdf_sheet"?"PDF PHIẾU TÔ":"ONLINE",M=b.notOpenedYet?'<span class="px-2.5 py-0.5 rounded-full text-xs font-bold shrink-0 whitespace-nowrap bg-amber-50 text-amber-800">Chưa mở</span>':b.isClosed?'<span class="px-2.5 py-0.5 rounded-full text-xs font-bold shrink-0 whitespace-nowrap bg-rose-50 text-rose-700">Đã đóng</span>':`<span class="px-2.5 py-0.5 rounded-full text-xs font-bold shrink-0 whitespace-nowrap ${x?"bg-emerald-50 text-emerald-700":"bg-amber-50 text-amber-800"}">${x?"Đã mở đáp án":"Đang khóa đáp án"}</span>`,B=!!(f&&(f.scoreHidden||f.score===null||f.score===void 0)),g=f?B?'<span class="text-xs font-bold text-amber-700">Đã nộp · Chờ công bố điểm</span>':`<span class="text-xs font-extrabold text-emerald-700 tabular-nums">Điểm gần nhất: ${Number(f.score).toFixed(1).replace(".",",")}/10</span>`:'<span class="text-xs text-ink-muted font-medium">Chưa làm đề này</span>',S=b.canEnter?f?"Xem & Làm lại":"Vào phòng thi":f?"Xem kết quả":"Xem thông tin";return`
                        <div class="course-row-card overflow-hidden flex flex-col justify-between min-w-0">
                          <div class="min-w-0">
                            <div class="h-2 ${E}"></div>
                            <div class="p-4 sm:p-5 min-w-0">
                              <div class="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                                <div class="flex flex-wrap items-center gap-1.5">
                                  <span class="exam-pill-thpt px-2.5 py-0.5 text-xs font-extrabold tracking-wide">THPT</span>
                                  <span class="${D} px-2.5 py-0.5 text-xs font-extrabold tracking-wide">${L}</span>
                                </div>
                                ${M}
                              </div>
                              <h2 class="text-base sm:text-lg font-extrabold text-ink-navy font-display break-words">${c(u.title)}</h2>
                              <p class="text-xs sm:text-sm text-ink-muted mt-1 leading-relaxed break-words">${c(u.description||"")}</p>
                              <div class="mt-3.5 flex flex-wrap items-center gap-2 text-xs text-ink-muted font-semibold tabular-nums">
                                <span class="meta-pill inline-flex items-center gap-1">${w.clock} ${Number(u.durationMinutes)>0?`${u.durationMinutes} phút`:"Không giới hạn"}</span>
                                <span class="meta-pill">${(u.questions||[]).length} câu hỏi</span>
                                <span class="meta-pill">${c(hs(u))}</span>
                                <span class="meta-pill">${y} lượt làm</span>
                                ${b.hasPassword?'<span class="meta-pill">🔒 Có mật khẩu</span>':""}
                                ${b.maxAttempts>0?`<span class="meta-pill">Tối đa ${b.maxAttempts} lượt</span>`:""}
                              </div>
                            </div>
                          </div>

                          <div class="px-4 sm:px-5 py-3.5 bg-slate-50/70 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                            ${g}
                            <button type="button" data-open-exam="${c(u.id)}" class="btn-cobalt px-4 py-2 min-h-[38px] rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1 shrink-0 cursor-pointer">
                              <span>${S}</span>
                              <span aria-hidden="true">›</span>
                            </button>
                          </div>
                        </div>
                      `}).join("")}
          </div>
        </div>
      `}if(e.studentTab==="courses"){const a=e.data.courses||[];if(e.courseJourneyCourseId){const i=a.find(s=>s.id===e.courseJourneyCourseId);if(i)return Ji(i);e.courseJourneyCourseId=null}return`
        <div>
          <div class="mb-6 mob-hide">
            <h1 class="text-2xl sm:text-3xl font-extrabold text-ink-navy font-display">Danh sách Khóa học Lớp Cô Mai</h1>
            <p class="text-sm text-ink-muted mt-0.5">Lộ trình ôn tập bám sát chương trình và đề thi THPT Quốc gia.</p>
          </div>
          ${rc(a)}
        </div>
      `}const n=[...t.submissions].reverse();return`
      <div class="space-y-4 sm:space-y-6">
        <div class="flex flex-wrap items-center justify-between gap-3 mob-hide">
          <div class="min-w-0">
            <h1 class="text-2xl sm:text-3xl font-extrabold text-ink-navy font-display">Kết quả học tập</h1>
            <p class="text-sm text-ink-muted mt-0.5">Theo dõi điểm số các bài đã làm của ${c(t.student.name)}.</p>
          </div>
          <span class="meta-pill px-3.5 py-1.5 rounded-full text-xs font-bold shrink-0">
            ${t.student.className?`Lớp ${c(t.student.className)}`:"Chưa phân lớp"}
          </span>
        </div>

        <!-- 3 Clean White Stat Cards -->
        <div class="mob-kpi-strip mob-kpi-3 grid grid-cols-3 gap-2 sm:gap-4">
          <div class="surface-panel p-2.5 sm:p-5 min-w-0">
            <span class="block text-xs font-bold text-ink-muted leading-snug"><span class="mob-hide">Điểm trung bình</span><span class="mob-only">Điểm TB</span></span>
            <div class="mt-1.5 sm:mt-2 text-lg sm:text-3xl font-black text-brand-red font-display tabular-nums">${c(t.avgDisplay)} <span class="mob-hide">/ 10</span></div>
          </div>
          <div class="surface-panel p-2.5 sm:p-5 min-w-0">
            <span class="block text-xs font-bold text-ink-muted leading-snug"><span class="mob-hide">Bài đã hoàn thành</span><span class="mob-only">Đã làm</span></span>
            <div class="mt-1.5 sm:mt-2 text-lg sm:text-3xl font-black text-ink-navy font-display tabular-nums">${t.examCount} <span class="mob-hide">bài</span></div>
          </div>
          <div class="surface-panel p-2.5 sm:p-5 min-w-0">
            <span class="block text-xs font-bold text-ink-muted leading-snug"><span class="mob-hide">Số câu trả lời đúng</span><span class="mob-only">Câu đúng</span></span>
            <div class="mt-1.5 sm:mt-2 text-lg sm:text-3xl font-black text-emerald-700 font-display tabular-nums">${t.totalCorrect} <span class="mob-hide">câu</span></div>
          </div>
        </div>

        <!-- SVG Trajectory Chart -->
        <div class="surface-panel p-4 sm:p-6 min-w-0">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
            <h2 class="text-base sm:text-lg font-extrabold text-ink-navy font-display">Biểu đồ Điểm số Gần đây</h2>
            <span class="text-xs text-ink-muted font-semibold">Thang điểm 10</span>
          </div>
          ${oc(t.submissions)}
        </div>

        <!-- Scoreboard Table -->
        <div class="min-w-0">
          <div class="mob-grade-list sm:hidden">
            ${n.length===0?'<div class="surface-panel p-5 text-center text-ink-muted text-sm">Em chưa có bài nộp nào. Hãy vào Phòng luyện đề để làm bài đầu tiên nhé!</div>':n.map(a=>{const i=!!(a.scoreHidden||a.score===null||a.score===void 0),s=i?'<span class="px-2 py-0.5 rounded-full text-xs font-extrabold bg-amber-50 text-amber-800 shrink-0">Chờ công bố</span>':`<span class="px-2 py-0.5 rounded-full text-xs font-extrabold tabular-nums shrink-0 ${a.score>=8?"bg-emerald-50 text-emerald-700":a.score>=6.5?"bg-amber-50 text-amber-800":"bg-rose-50 text-rose-700"}">${Number(a.score).toFixed(1).replace(".",",")}đ</span>`;return`
                        <article class="mob-grade-card">
                          <div class="mob-grade-row1">
                            <span class="mob-grade-title font-bold text-sm text-ink-navy truncate" style="flex:1; min-width:0;">${c(a.examTitle)}</span>
                            ${s}
                          </div>
                          <div class="mob-grade-row2">
                            <span class="text-xs font-semibold text-ink-muted tabular-nums">${i?`—/${a.total} câu`:`${a.correctCount}/${a.total} câu đúng`}</span>
                            <span class="text-xs text-ink-muted tabular-nums shrink-0">${c(a.submittedAt)}</span>
                          </div>
                        </article>
                      `}).join("")}
          </div>
          <div class="surface-panel hidden sm:block overflow-x-auto">
            <table class="w-full min-w-[500px] text-left border-collapse text-sm">
            <thead>
              <tr class="bg-slate-50 border-b border-slate-200 text-xs font-bold text-ink-muted">
                <th class="py-3.5 px-4">Đề thi / Bài tập</th>
                <th class="py-3.5 px-4">Số câu đúng</th>
                <th class="py-3.5 px-4">Điểm số</th>
                <th class="py-3.5 px-4">Thời gian nộp</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              ${n.length===0?'<tr><td colspan="4" class="py-8 px-4 text-center text-ink-muted text-sm">Em chưa có bài nộp nào. Hãy vào Phòng luyện đề để làm bài đầu tiên nhé!</td></tr>':n.map(a=>{const i=!!(a.scoreHidden||a.score===null||a.score===void 0);return`
                          <tr class="hover:bg-slate-50/80">
                            <td class="py-3 px-4 font-bold text-ink-navy">${c(a.examTitle)}</td>
                            <td class="py-3 px-4 text-ink-muted tabular-nums">${i?`—/${a.total}`:`${a.correctCount}/${a.total}`}</td>
                            <td class="py-3 px-4">
                              ${i?'<span class="px-2.5 py-1 rounded-full text-xs font-extrabold bg-amber-50 text-amber-800">Chờ công bố</span>':`<span class="px-2.5 py-1 rounded-full text-xs font-extrabold tabular-nums ${a.score>=8?"bg-emerald-50 text-emerald-700":a.score>=6.5?"bg-amber-50 text-amber-800":"bg-rose-50 text-rose-700"}">${Number(a.score).toFixed(1).replace(".",",")}</span>`}
                            </td>
                            <td class="py-3 px-4 text-xs text-ink-muted tabular-nums">${c(a.submittedAt)}</td>
                          </tr>
                        `}).join("")}
            </tbody>
          </table>
          </div>
        </div>
      </div>
    `}function uc(){const t=Me(),n=ls(t.code),a=dc(n),i=[{key:"home",label:"Trang chủ",shortLabel:"Trang chủ",icon:w.home},{key:"materials",label:"Kho tài liệu",shortLabel:"Tài liệu",icon:w.doc},{key:"exams",label:"Phòng luyện đề",shortLabel:"Luyện đề",icon:w.exam},{key:"courses",label:"Khóa học",shortLabel:"Khóa học",icon:w.gradCap},{key:"results",label:"Kết quả học tập",shortLabel:"Kết quả",icon:w.chart}],s={home:"Trang chủ học sinh",materials:"Kho tài liệu lớp",exams:e.examLobbyId?"Thông tin đề thi":"Phòng luyện đề",courses:"Lộ trình khóa học",results:"Kết quả học tập"};return xs({role:"student",navAttr:"data-nav-tab",navItems:i,activeKey:e.studentTab,topTitle:s[e.studentTab]||"Cổng học sinh",topBadge:t.className?`Lớp ${t.className}`:"Chưa phân lớp",userLabel:t.code?`${t.name} · ${t.code}`:t.name||"Học sinh",contentHtml:a})}function mc(t){const n=Array.isArray(t?.questions)?t.questions:[],a=n.length;if(!!!(t?.shuffleQuestions&&t?.mode!=="pdf_sheet")||a===0)return{questionOrder:Array.from({length:a},(u,h)=>h),optionOrders:{}};const s=new Set((Array.isArray(t.passages)?t.passages:[]).map(u=>String(u?.id||"").trim()).filter(Boolean)),r=[],l=new Map;n.forEach((u,h)=>{const f=String(u?.passageId||"").trim();if(f&&(s.size===0||s.has(f))){if(!l.has(f)){const y=[];l.set(f,y),r.push(y)}l.get(f).push(h)}else r.push([h])});for(let u=r.length-1;u>0;u-=1){const h=Math.floor(Math.random()*(u+1)),f=r[u];r[u]=r[h],r[h]=f}const m=r.flat(),d={};return n.forEach((u,h)=>{if(String(u?.type||"mcq").trim().toLowerCase()==="mcq"){const y=Array.isArray(u?.options)?u.options.slice(0,6):["A","B","C","D"];if(y.length>=2){const b=Array.from({length:y.length},(x,E)=>E);for(let x=b.length-1;x>0;x-=1){const E=Math.floor(Math.random()*(x+1)),_=b[x];b[x]=b[E],b[E]=_}d[h]=b}}}),{questionOrder:m,optionOrders:d}}function pc(t){const n=document.getElementById("exam-proctor-pill");n&&(n.textContent=`🛡 Giám sát · Cảnh báo: ${t}`,n.classList.remove("is-warn","is-danger"),t>=3?n.classList.add("is-danger"):t>=1&&n.classList.add("is-warn"))}function $s(t){if(ft(),!t||t.proctorMode!=="fullscreen"||!e.activeExam||e.activeExam.result)return;let n=0;const a=()=>{if(e.screen!=="exam"||!e.activeExam||e.activeExam.result){ft();return}const r=Date.now();if(r-n<600)return;n=r,e.activeExam.proctorWarnings=Number(e.activeExam.proctorWarnings||0)+1;const l=e.activeExam.proctorWarnings;Z(),pc(l),U(`Cảnh báo giám sát (${l}): Vui lòng không chuyển tab hoặc rời màn hình làm bài!`,"warning")},i=()=>{(document.hidden||document.visibilityState==="hidden")&&a()},s=()=>{document.activeElement?.tagName!=="IFRAME"&&a()};document.addEventListener("visibilitychange",i),k.addEventListener("blur",s),Dn=()=>{document.removeEventListener("visibilitychange",i),k.removeEventListener("blur",s)}}function hc(){ht();const t=e.activeExam;if(!t||!t.result||t.labAutoLogoutCancelled)return;const n=(e.data?.exams||[]).find(i=>i.id===t.examId),a=e.currentUser?.role==="teacher"&&!e.previewingAsStudent;!n?.computerLabAutoLogout||a||(t.labAutoLogoutRemaining=5,_n=setInterval(async()=>{const i=e.activeExam;if(!i||!i.result||i.labAutoLogoutCancelled||e.screen!=="exam"){ht();return}i.labAutoLogoutRemaining=Math.max(0,Number(i.labAutoLogoutRemaining||0)-1);const s=document.getElementById("lab-autologout-seconds");s&&(s.textContent=String(i.labAutoLogoutRemaining)),i.labAutoLogoutRemaining<=0&&(ht(),await os())},1e3))}function fc(t,n){const a=!!(t?.hasPassword||String(t?.password||"").trim()),i=!!t?.requireStudentVerify,s=Me(),r=`
      <form id="exam-entry-gate-form" class="space-y-4">
        ${i?`
              <div class="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
                <div class="font-extrabold text-ink-navy text-sm">Xác nhận thông tin thí sinh</div>
                <div class="flex justify-between gap-2"><span class="text-ink-muted">Họ và tên:</span><strong class="text-ink-navy">${c(s?.name||e.currentUser?.name||"")}</strong></div>
                <div class="flex justify-between gap-2"><span class="text-ink-muted">Mã học sinh:</span><strong class="text-ink-navy tabular-nums">${c(s?.code||e.currentUser?.code||"")}</strong></div>
                <div class="flex justify-between gap-2"><span class="text-ink-muted">Lớp:</span><strong class="text-ink-navy">${c(s?.className||"Chưa phân lớp")}</strong></div>
                <label class="flex items-start gap-2.5 pt-2 border-t border-slate-200 cursor-pointer select-none">
                  <input type="checkbox" id="exam-verify-checkbox" class="mt-0.5 w-4 h-4 accent-sky-600 cursor-pointer" />
                  <span class="text-xs font-semibold text-ink-navy leading-snug">Em xác nhận đúng họ tên, mã học sinh và lớp của mình để bắt đầu làm bài thi.</span>
                </label>
              </div>
            `:""}
        ${a?`
              <div>
                <label for="exam-entry-password-input" class="block text-xs font-bold text-ink-muted mb-1.5">Mật khẩu đề thi</label>
                <input
                  id="exam-entry-password-input"
                  type="password"
                  placeholder="Nhập mật khẩu do Cô Mai cung cấp..."
                  class="w-full px-3.5 py-2.5 min-h-[44px] rounded-xl border border-slate-200 bg-white text-sm font-semibold focus:outline-none focus:border-sky-500"
                  autocomplete="off"
                />
              </div>
            `:""}
        ${t?.proctorMode==="fullscreen"?`<div class="exam-notice-banner is-warn text-xs">
                 <span>🛡 Đề thi bật giám sát toàn màn hình. Không chuyển tab hoặc rời cửa sổ trong suốt thời gian làm bài.</span>
               </div>`:""}
        <div id="exam-entry-gate-error" class="hidden text-xs font-semibold text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-3 py-2"></div>
        <div class="flex flex-col-reverse sm:flex-row justify-end gap-2.5 pt-1">
          <button type="button" id="btn-exam-entry-cancel" class="btn-quiet px-4 py-2.5 min-h-[42px] rounded-xl text-xs sm:text-sm font-bold cursor-pointer">Hủy</button>
          <button type="submit" id="btn-exam-entry-confirm" class="btn-cobalt px-5 py-2.5 min-h-[42px] rounded-xl text-xs sm:text-sm font-extrabold cursor-pointer">Xác nhận &amp; Vào thi</button>
        </div>
      </form>
    `;Ie("Xác nhận vào phòng thi",r,"max-w-md");const l=document.getElementById("btn-exam-entry-cancel");l&&(l.onclick=ie);const m=document.getElementById("exam-entry-gate-form"),d=document.getElementById("exam-entry-password-input"),u=document.getElementById("exam-verify-checkbox"),h=document.getElementById("exam-entry-gate-error");d&&!di()&&setTimeout(()=>d.focus(),30),m&&(m.onsubmit=f=>{if(f.preventDefault(),i&&u&&!u.checked){h&&(h.textContent="Vui lòng đánh dấu xác nhận thông tin học sinh.",h.classList.remove("hidden"));return}const y=a?String(d?.value||"").trim():"";if(a&&!y){h&&(h.textContent="Vui lòng nhập mật khẩu đề thi.",h.classList.remove("hidden")),d?.focus();return}ie(),n({examPassword:y,verifiedStudent:!0})})}function gc(t,n){Ie("Nhập lại mật khẩu đề thi",`
        <form id="exam-password-retry-form" class="space-y-4">
          <p class="text-xs sm:text-sm text-rose-700 font-semibold">${c(t||"Mật khẩu đề thi không chính xác.")}</p>
          <div>
            <label for="exam-retry-password-input" class="block text-xs font-bold text-ink-muted mb-1.5">Mật khẩu đề thi</label>
            <input
              id="exam-retry-password-input"
              type="password"
              placeholder="Nhập đúng mật khẩu để nộp bài..."
              class="w-full px-3.5 py-2.5 min-h-[44px] rounded-xl border border-slate-200 bg-white text-sm font-semibold focus:outline-none focus:border-sky-500"
              autocomplete="off"
              required
            />
          </div>
          <div class="flex justify-end gap-2.5">
            <button type="button" id="btn-exam-retry-cancel" class="btn-quiet px-4 py-2.5 min-h-[42px] rounded-xl text-xs font-bold cursor-pointer">Đóng</button>
            <button type="submit" id="btn-exam-retry-submit" class="btn-cobalt px-5 py-2.5 min-h-[42px] rounded-xl text-xs font-extrabold cursor-pointer">Xác nhận &amp; Nộp bài</button>
          </div>
        </form>
      `,"max-w-sm");const a=document.getElementById("btn-exam-retry-cancel");a&&(a.onclick=ie);const i=document.getElementById("exam-password-retry-form"),s=document.getElementById("exam-retry-password-input");s&&!di()&&setTimeout(()=>s.focus(),30),i&&(i.onsubmit=r=>{r.preventDefault();const l=String(s?.value||"").trim();if(!l){s?.focus();return}e.activeExam&&(e.activeExam.examPassword=l,Z()),ie(),dn(n)})}function ln(){e.activeExam&&(e.activeExam.timerId&&(clearInterval(e.activeExam.timerId),e.activeExam.timerId=null),!(e.activeExam.result||e.activeExam.unlimitedTime||e.activeExam.remainingSec===null)&&(e.activeExam.timerId=setInterval(()=>{if(!e.activeExam||e.activeExam.result)return;e.activeExam.remainingSec-=1,Z();const t=document.getElementById("exam-countdown");t&&(t.textContent=Is(e.activeExam.remainingSec)),e.activeExam.remainingSec<=0&&dn(!0)},1e3)))}function Cs(t,n={}){ht(),e.activeExam&&e.activeExam.timerId&&clearInterval(e.activeExam.timerId),ft();const{questionOrder:a,optionOrders:i}=mc(t),s=t.durationMinutes,l=s!=null&&s!==""?Number(s):15,m=Number.isFinite(l)&&l<=0,d=m?null:(Number.isFinite(l)&&l>0?l:15)*60;if(e.screen="exam",e.examShowQMap=!1,e.activeExam={examId:t.id,answers:{},flagged:{},currentQ:0,remainingSec:d,unlimitedTime:m,questionOrder:a,optionOrders:i,examPassword:String(n.examPassword||""),proctorWarnings:0,startedAtMs:Date.now(),labAutoLogoutRemaining:5,labAutoLogoutCancelled:!1,timerId:null,result:null,submitting:!1},m||ln(),t.proctorMode==="fullscreen"){try{document.documentElement&&typeof document.documentElement.requestFullscreen=="function"&&!document.fullscreenElement&&Promise.resolve(document.documentElement.requestFullscreen()).catch(()=>{})}catch{}$s(t)}Z(),I(),De()}function Jn(t,n={}){const a=(e.data?.exams||[]).find(d=>d.id===t);if(!a)return;const i=Me(),s=ls(i?.code),r=Va(a,s.submissions);if(!r.canEnter){U(r.blockReason||"Hiện không thể vào làm đề thi này.","warning");return}const l=!!(r.hasPassword&&!r.isTeacherPreview),m=!!(a.requireStudentVerify&&!r.isTeacherPreview);if(!n.skipGate&&(l||m)){fc(a,d=>{Cs(a,d)});return}Cs(a,n)}function Is(t){if(t==null)return"∞";const n=Math.max(0,t),a=Math.floor(n/60),i=n%60;return`${String(a).padStart(2,"0")}:${String(i).padStart(2,"0")}`}async function dn(t=!1){const n=e.activeExam;if(!n||n.result||n.submitting)return;n.submitting=!0,n.timerId&&(clearInterval(n.timerId),n.timerId=null),pt();const a=(e.data?.exams||[]).find(r=>r.id===n.examId);if(!a){n.submitting=!1;return}const i=Me(),s=n.startedAtMs?Math.max(0,Math.round((Date.now()-n.startedAtMs)/1e3)):n.unlimitedTime||n.remainingSec===null?0:Math.max(0,Number(a.durationMinutes||15)*60-Number(n.remainingSec||0));try{const r=await fetch("/api/submit",{method:"POST",headers:ye({"Content-Type":"application/json"}),body:JSON.stringify({examId:a.id,answers:n.answers,studentCode:i?.code||e.currentUser?.code,examPassword:n.examPassword||"",proctorWarnings:Number(n.proctorWarnings||0),durationSeconds:s})});if(r.status===401){n.submitting=!1,ft(),Zt(),I(),U("Phiên đăng nhập đã hết hạn, vui lòng đăng nhập lại.","error");return}const l=await r.json();if(!r.ok||!l.ok){if(n.submitting=!1,r.status===403&&String(l.error||"").toLowerCase().includes("mật khẩu")){!t&&!n.unlimitedTime&&n.remainingSec>0&&ln(),gc(l.error,t);return}U(l.error||"Nộp bài thất bại, vui lòng thử lại.","error"),!t&&!n.unlimitedTime&&n.remainingSec>0&&ln();return}ft();try{document.fullscreenElement&&typeof document.exitFullscreen=="function"&&Promise.resolve(document.exitFullscreen()).catch(()=>{})}catch{}n.submitting=!1,l.submission&&(e.data.submissions=e.data.submissions||[],e.data.submissions.push(l.submission));const m=!!(l.result?.scoreHidden||l.result?.revealScore===!1);n.result={score:m?null:Number(l.result?.score||0),correctCount:m?null:Number(l.result?.correctCount||0),total:Number(l.result?.total||0),revealScore:!m,scoreHidden:m,revealAnswers:!!l.result?.revealAnswers,details:l.result?.details||[],proctorWarnings:Number(l.result?.proctorWarnings??n.proctorWarnings??0),durationSeconds:Number(l.result?.durationSeconds??s),auto:t},n.resultView="summary",n.resultMenuOpen=!1,n.labAutoLogoutRemaining=5,n.labAutoLogoutCancelled=!1,Z(),await Xt();const d=[];if((e.data?.courses||[]).forEach(u=>{const h=ge(u);h.units.forEach(f=>{(f.items||[]).forEach(y=>{y.type==="exam"&&y.examId===a.id&&d.push({courseId:h.id,itemId:y.id})})})}),e.courseExamReturnContext?.courseId&&e.courseExamReturnContext?.itemId){const u=e.courseExamReturnContext;d.some(h=>h.courseId===u.courseId&&h.itemId===u.itemId)||d.push({courseId:u.courseId,itemId:u.itemId}),e.courseExamReturnContext=null}if(a.autoSyncCourseProgress!==!1){const u=m?null:n.result.score;for(const h of d)if(qi(h.courseId,{itemId:h.itemId,pct:100,completed:!0,score:u}),e.sessionToken)try{await fetch("/api/course/progress",{method:"POST",headers:ye({"Content-Type":"application/json"}),body:JSON.stringify({courseId:h.courseId,itemId:h.itemId,pct:100,completed:!0,score:u})})}catch{}}I(),hc(),U(t?"Đã hết thời gian! Hệ thống tự động nộp bài.":m?"Nộp bài thành công! Kết quả đang chờ giáo viên công bố.":`Nộp bài thành công! Điểm của em: ${Ze(n.result.score)}/10`,"success")}catch{n.submitting=!1,U("Mất kết nối máy chủ khi nộp bài. Vui lòng thử lại.","error"),!t&&!n.unlimitedTime&&n.remainingSec>0&&ln()}}function bc(){return oe().reducedMotion?"":`<div class="confetti-layer pointer-events-none" style="position:absolute;inset:0;height:185px;z-index:20;" aria-hidden="true">${Array.from({length:24},(n,a)=>{const i=((a*4.2+3)%94).toFixed(1),s=(a%6*.14).toFixed(2),r=(2.2+a%4*.35).toFixed(2);return`<span class="confetti-piece" style="left:${i}%;top:0;animation-delay:${s}s;animation-duration:${r}s;"></span>`}).join("")}</div>`}function vc(){const t=Me(),n=e.activeExam,a=(e.data?.exams||[]).find(h=>h.id===n?.examId),i=a?.questions?.length||0,s=cn(n),r=!!n?.result,l=a?.showLeaderboard!==!1;if(r){const h=!!n?.resultMenuOpen;return`
        <header id="exam-topbar" class="eresult-topbar">
          <div class="eresult-topbar-inner">
            <button type="button" id="brand-home-btn" class="eresult-brand-btn" aria-label="Ms. Mai Huynh English — Trang chủ cổng lớp học">
              <img src="/assets/logo-mai.png" alt="Ms. Mai Huynh English" class="eresult-brand-logo" />
              <span class="eresult-brand-text">
                <span class="eresult-brand-title">Ms. Mai Huynh</span>
                <span class="eresult-brand-sub">English</span>
              </span>
            </button>

            <button type="button" id="btn-exam-back-dash" class="eresult-home-pill hidden md:inline-flex">
              <span aria-hidden="true">←</span>
              <span>Về trang chủ</span>
            </button>

            <div class="relative md:hidden">
              <button type="button" id="btn-eresult-mobile-menu" class="eresult-menu-btn" aria-label="Mở menu kết quả" aria-expanded="${h?"true":"false"}">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5" aria-hidden="true">
                  <line x1="4" y1="7" x2="20" y2="7" />
                  <line x1="4" y1="12" x2="20" y2="12" />
                  <line x1="4" y1="17" x2="20" y2="17" />
                </svg>
              </button>
              ${h?`
                <div id="eresult-mobile-dropdown" class="eresult-mobile-dropdown" role="menu">
                  <button type="button" data-eresult-home="1" class="eresult-dropdown-item" role="menuitem">
                    <span aria-hidden="true">←</span>
                    <span>Về trang chủ</span>
                  </button>
                  ${l?`<button type="button" data-eresult-lb="${c(a?.id||"")}" class="eresult-dropdown-item" role="menuitem">
                           <span aria-hidden="true">${w.trophy}</span>
                           <span>Xem bảng xếp hạng</span>
                         </button>`:""}
                  <button type="button" data-start-exam="${c(a?.id||"")}" class="eresult-dropdown-item" role="menuitem">
                    <span aria-hidden="true">↻</span>
                    <span>Làm lại đề này</span>
                  </button>
                </div>
              `:""}
            </div>
          </div>
        </header>
      `}const m=Number(n?.proctorWarnings||0),d=m>=3?"is-danger":m>=1?"is-warn":"",u=n?.unlimitedTime||n?.remainingSec===null?"∞ Không giới hạn":Is(n?.remainingSec||0);return`
      <header id="exam-topbar" class="sticky top-0 z-30 bg-white border-b border-slate-200">
        <div class="exam-topbar-inner max-w-6xl mx-auto px-3 sm:px-6 py-1.5 md:py-0 md:h-16 flex flex-wrap md:flex-nowrap items-center justify-between gap-x-2 gap-y-1.5 md:gap-3">
          <div class="exam-topbar-brand order-1 flex items-center gap-2 sm:gap-3 min-w-0 flex-1 py-0">
            ${vs({compactExam:!0})}
            <div class="h-6 w-px bg-slate-200 hidden sm:block shrink-0"></div>
            <div class="min-w-0 flex-1">
              <div class="text-xs sm:text-sm font-extrabold text-ink-navy font-display line-clamp-2 sm:truncate leading-tight">${c(a?.title||"Phòng làm bài thi")}</div>
              <div class="text-xs text-ink-muted truncate">${c(t.code?`${t.name} · ${t.code}`:t.name||"Học sinh")}</div>
            </div>
          </div>

          <div class="exam-topbar-actions order-3 md:order-2 w-full md:w-auto flex flex-wrap items-center justify-between md:justify-end gap-1.5 sm:gap-2 shrink-0">
            ${a?.proctorMode==="fullscreen"?`<span id="exam-proctor-pill" class="exam-proctor-pill ${d}" title="Giám sát chuyển tab">🛡 Giám sát · Cảnh báo: ${m}</span>`:""}
            <div class="px-2.5 sm:px-3 py-1.5 min-h-[36px] rounded-xl bg-slate-50 border border-slate-200 text-ink-navy font-extrabold text-xs sm:text-sm inline-flex items-center gap-1.5 tabular-nums shrink-0">
              ${w.clock}
              <span id="exam-countdown">${u}</span>
            </div>
            <button type="button" id="btn-toggle-qmap" class="px-2.5 sm:px-3 py-1.5 min-h-[36px] rounded-xl border text-xs font-bold tabular-nums inline-flex items-center justify-center cursor-pointer transition-colors shrink-0 ${e.examShowQMap?"bg-sky-50 border-sky-400 text-brand-red":"bg-white border-slate-200 text-ink-navy hover:border-sky-300"}">
              Câu ${s}/${i}
            </button>
            <button type="button" id="btn-submit-exam" class="btn-cobalt px-3 sm:px-4 py-1.5 sm:py-2 min-h-[36px] rounded-xl text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer shrink-0">
              ${w.send}
              <span>Nộp bài</span>
            </button>
          </div>

          <button type="button" id="btn-exit-exam" class="exam-topbar-exit order-2 md:order-3 btn-quiet px-3 py-1.5 sm:py-2 min-h-[36px] rounded-xl text-xs font-bold whitespace-nowrap inline-flex items-center justify-center cursor-pointer shrink-0">
            Thoát
          </button>
        </div>
      </header>
    `}function yc(){const t=e.activeExam,n=(e.data?.exams||[]).find(L=>L.id===t?.examId);if(!n)return"";const a=Array.isArray(n.questions)?n.questions:[],i=a.length,s=cn(t),r=n.showLeaderboard!==!1;if(t.result){const L=t.result,M=Array.isArray(L.details)?L.details:[],B=Number(L.total||M.length||i||0),g=!!(L.scoreHidden||L.revealScore===!1),S=Number(L.correctCount||0),T=cn(t),C=M.length>0?M.filter(H=>String(H.type||"").toLowerCase()==="tf_group"&&Array.isArray(H.statementDetails)?!H.statementDetails.some(O=>String(O.picked||"").trim()):!String(H.chosen??H.picked??"").trim()).length:Math.max(0,B-T),A=Math.max(0,B-S-C),F=g?"—":Number(L.score||0).toFixed(1).replace(".",","),V=t.resultView==="answers"?"answers":"summary",G=e.currentUser?.role==="teacher"&&!e.previewingAsStudent,q=!!(n.computerLabAutoLogout&&!G&&!t.labAutoLogoutCancelled);if(V==="answers"){const H='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="w-3.5 h-3.5" aria-hidden="true"><polyline points="20 6 9 17 4 12" /></svg>',O='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="w-3.5 h-3.5" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>',P='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="w-3.5 h-3.5" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12" /></svg>';return`
          <div class="eresult-stage is-answers">
            <div class="eresult-answers-wrap">
              <button type="button" id="btn-eresult-back-summary" class="eresult-back-link">
                <span aria-hidden="true">←</span>
                <span>Quay lại kết quả</span>
              </button>

              <h1 class="eresult-answers-heading">Đáp án &amp; lời giải</h1>
              <p class="eresult-answers-sub tabular-nums">
                ${g?`Bài làm gồm ${B} câu · Điểm đang chờ giáo viên công bố`:`Điểm của em: ${c(F)} · Đúng ${S}/${B} câu`}
              </p>

              ${L.revealAnswers?`<div class="eresult-q-list">
                      ${M.map((R,z)=>{const ne=String(R.type||"").toLowerCase(),Q=!!(R.isRight??R.isCorrect),se=String(R.question??R.q??"").trim(),te=String(R.explanation??"").trim();if(ne==="tf_group"&&Array.isArray(R.statementDetails)){const ze=R.statementDetails,Ke=Number(R.correctSubCount||0),rt=Number(R.totalSubCount||ze.length||0),gn=ze.some(Le=>String(Le.picked||"").trim()),Qn=gn&&Ke>0&&!Q,Ft=!gn,Yn=Q?"is-correct":Ft?"is-unanswered":Qn?"is-partial":"is-wrong",ea=Q?H:Ft?P:O,bn=Number(R.points||0),ta=Number(R.earnedPoints||0),na=bn>0?` · +${ta.toFixed(2).replace(/\.?0+$/,"").replace(".",",")}/${bn.toFixed(2).replace(/\.?0+$/,"").replace(".",",")}đ`:"",wt=gs({question:se,statements:ze}),qt=ze.map(Le=>{const vn=!!Le.isCorrect,yn=bs(Le.picked,wt.trueLabel,wt.falseLabel),xn=bs(Le.correct,wt.trueLabel,wt.falseLabel);return`
                                  <li class="eresult-tfg-item ${vn?"is-right":"is-wrong"}">
                                    <span class="eresult-tfg-key">${c(String(Le.key||"a"))})</span>
                                    <span class="eresult-tfg-text">${Oe(String(Le.text||""))}</span>
                                    <span class="eresult-tfg-ans">
                                      ${vn?`<strong class="eresult-ans-correct">${c(yn)} ✓</strong>`:Le.picked?`<span class="eresult-ans-wrong">${c(yn)}</span> · Đúng: <strong class="eresult-ans-correct">${c(xn)}</strong>`:`<span>Chưa chọn</span> · Đúng: <strong class="eresult-ans-correct">${c(xn)}</strong>`}
                                    </span>
                                  </li>
                                `}).join("");return`
                              <article class="eresult-q-card">
                                <span class="eresult-status-icon ${Yn}" aria-label="${Q?"Đúng":Ft?"Chưa làm":"Đúng một phần / Sai"}">${ea}</span>
                                <div class="eresult-q-body">
                                  <h2 class="eresult-q-title">Câu ${z+1}. ${Oe(se)}</h2>
                                  <p class="eresult-q-choice">Đúng <strong class="${Q?"eresult-ans-correct":""}">${Ke}/${rt} ý</strong>${na}</p>
                                  <ul class="eresult-tfg-list">${qt}</ul>
                                  ${te?`<p class="eresult-q-explain">Lời giải: ${c(te)}</p>`:""}
                                </div>
                              </article>
                            `}const de=String(R.chosen??R.picked??"").trim(),ue=!de,st=String(R.correct??"").trim(),yt=Q?"is-correct":ue?"is-unanswered":"is-wrong",xt=Q?H:ue?P:O,Ge=Q?`Em chọn <strong class="eresult-ans-correct">${c(de)}</strong>`:ue?`Em chưa trả lời · Đáp án đúng <strong class="eresult-ans-correct">${c(st)}</strong>`:`Em chọn <strong class="eresult-ans-wrong">${c(de)}</strong> · Đáp án đúng <strong class="eresult-ans-correct">${c(st)}</strong>`;return`
                            <article class="eresult-q-card">
                              <span class="eresult-status-icon ${yt}" aria-label="${Q?"Đúng":ue?"Chưa làm":"Sai"}">${xt}</span>
                              <div class="eresult-q-body">
                                <h2 class="eresult-q-title">Câu ${z+1}. ${Oe(se)}</h2>
                                <p class="eresult-q-choice">${Ge}</p>
                                ${te?`<p class="eresult-q-explain">Lời giải: ${c(te)}</p>`:""}
                              </div>
                            </article>
                          `}).join("")}
                    </div>`:`<div class="eresult-locked-card">
                      <b>Cô Mai đang tạm khóa đáp án chi tiết</b> để các bạn khác trong lớp hoàn thành bài thi. Khi cô mở khóa đáp án, em sẽ xem được từng câu đúng/sai và lời giải tại mục <b>Đề thi</b>.
                    </div>`}
            </div>
          </div>
        `}const j=q?`
          <div id="lab-autologout-banner" class="exam-notice-banner is-lab mb-5 text-left">
            <span class="text-xs sm:text-sm font-bold">
              🖥️ Chế độ phòng máy: Tự động đăng xuất sau <strong id="lab-autologout-seconds" class="tabular-nums">${Math.max(0,Number(t.labAutoLogoutRemaining??5))}</strong>s để bảo vệ tài khoản.
            </span>
            <button type="button" id="btn-cancel-lab-autologout" class="btn-quiet px-3 py-1.5 min-h-[36px] rounded-xl text-xs font-bold shrink-0 cursor-pointer">
              Hủy đăng xuất
            </button>
          </div>
        `:"";return`
        <div class="eresult-stage is-summary">
          ${!g&&L.score>=8?bc():""}
          <section class="eresult-card" aria-label="Kết quả bài thi">
            <div class="eresult-eyebrow">ĐÃ HOÀN THÀNH BÀI THI</div>
            <h1 class="eresult-exam-title">${c(n.title)}</h1>

            ${g?`
                  <div class="exam-notice-banner is-warn my-5 text-left justify-start" id="exam-score-pending-card">
                    <div>
                      <div class="font-extrabold text-sm">Điểm số đang chờ công bố</div>
                      <div class="text-xs mt-1 opacity-90">
                        ${n.revealScoreMode==="after_close"?"Cô Mai đã cài đặt công bố điểm sau khi hết hạn làm bài. Kết quả sẽ hiển thị khi đề thi đóng.":"Cô Mai đã tắt hiển thị điểm tự động cho đề thi này. Bài làm của em đã được lưu an toàn."}
                      </div>
                    </div>
                  </div>
                  <p class="eresult-breakdown tabular-nums">
                    <span>Đã nộp bài gồm <strong>${B} câu hỏi</strong></span>
                  </p>
                `:`
                  <div class="eresult-score-row" aria-label="Điểm số ${c(F)} trên 10">
                    <span class="eresult-score-val">${c(F)}</span>
                    <span class="eresult-score-denom">/10</span>
                  </div>

                  <p class="eresult-breakdown tabular-nums">
                    <strong>Đúng ${S}/${B} câu</strong>
                    <span class="eresult-dot-sep">·</span>
                    <span>Sai ${A}</span>
                    <span class="eresult-dot-sep">·</span>
                    <span>Chưa làm ${C}</span>
                  </p>
                `}

            ${j}

            <div class="eresult-actions">
              ${!g||L.revealAnswers?`<button type="button" id="btn-eresult-view-answers" class="eresult-btn-primary">
                       Xem đáp án
                     </button>`:`<button type="button" id="btn-exam-back-dash-secondary" data-eresult-home="1" class="eresult-btn-primary">
                       Về trang chủ
                     </button>`}
              ${r?`<button type="button" id="btn-result-to-leaderboard" data-exam-id="${c(n.id)}" class="eresult-btn-outline">
                       <span class="eresult-trophy-icon" aria-hidden="true">${w.trophy}</span>
                       <span>Xem bảng xếp hạng</span>
                     </button>`:""}
            </div>
          </section>
          ${r?`<div class="eresult-leaderboard-wrap">${Ss(n)}</div>`:""}
        </div>
      `}const l=Array.isArray(t.questionOrder)&&t.questionOrder.length===i?t.questionOrder:Array.from({length:i},(L,M)=>M),m=t.optionOrders&&typeof t.optionOrders=="object"?t.optionOrders:{},d=Array.isArray(n.passages)?n.passages:[],u=new Map(d.filter(L=>L&&L.id).map(L=>[String(L.id),L])),h=e.examShowQMap?`
        <div class="qmap-sheet-wrap">
          <div id="exam-qmap-backdrop" class="qmap-backdrop"></div>
          <div id="exam-qmap-panel" class="${n.mode==="pdf_sheet"?"max-w-6xl":"max-w-3xl"} mx-auto mb-4 surface-panel p-4 sm:p-5">
            <div class="flex items-start justify-between gap-2 mb-3">
              <div class="flex flex-wrap items-center justify-between gap-2 flex-1 min-w-0">
                <div class="text-sm font-extrabold text-ink-navy font-display">Bảng theo dõi câu hỏi (<span id="qmap-answered-count">${s}</span>/${i})</div>
                <div class="flex items-center gap-3 text-xs text-ink-muted tabular-nums">
                  <span><span class="inline-block w-2.5 h-2.5 rounded bg-brand-red align-middle mr-1"></span>Đã làm</span>
                  <span><span class="inline-block w-2.5 h-2.5 rounded bg-amber-300 align-middle mr-1"></span>Đánh dấu</span>
                  <span><span class="inline-block w-2.5 h-2.5 rounded border border-slate-300 bg-white align-middle mr-1"></span>Chưa làm</span>
                </div>
              </div>
              <button type="button" id="btn-close-qmap" class="md:hidden w-9 h-9 min-h-[36px] rounded-full bg-slate-100 text-ink-navy font-bold inline-flex items-center justify-center shrink-0 cursor-pointer" aria-label="Đóng bảng câu hỏi">✕</button>
            </div>
            <div class="flex flex-wrap gap-2">
              ${l.map((L,M)=>{const B=a[L];let g="";if(t.flagged?.[L])g="flagged";else if(String(B?.type||"mcq").toLowerCase()==="tf_group"){const S=on(B,t.answers?.[L]);g=S.complete?"answered":S.partial?"is-partial":""}else g=String(t.answers?.[L]??"").trim()!==""?"answered":"";return`<button type="button" data-jump-q="${M}" data-qmap-orig="${L}" class="palette-btn ${g}">${M+1}</button>`}).join("")}
            </div>
          </div>
        </div>
      `:"",f=n.audioUrl||n.ttsAudioScript?`
      <div class="mt-3 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2.5 sm:gap-3">
        <div class="text-xs font-bold text-brand-red">File nghe Tiếng Anh (Listening Audio)</div>
        ${n.audioUrl?`<audio controls class="w-full max-w-full h-10"><source src="${c(n.audioUrl)}" /></audio>`:`<div class="flex flex-wrap items-center gap-2">
                <button type="button" id="btn-play-exam-tts" class="btn-cobalt px-3.5 py-1.5 min-h-[36px] rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer">
                  ${w.play} <span>Phát Audio Đề nghe</span>
                </button>
                <button type="button" id="btn-stop-exam-tts" class="btn-quiet px-3 py-1.5 min-h-[36px] rounded-xl text-xs font-bold inline-flex items-center justify-center cursor-pointer">
                  Dừng
                </button>
              </div>`}
      </div>
    `:"",y=a.some(L=>["fill","tf","tf_group"].includes(String(L?.type||"mcq").toLowerCase())),b=`
      <div class="exam-section-header">
        ${n.hideGroupTitles?"":`<div class="text-xs sm:text-sm font-extrabold text-brand-red uppercase tracking-wide font-display">
                 ${y?"BÀI THI TRỰC TUYẾN":"PHẦN I. TRẮC NGHIỆM NHIỀU PHƯƠNG ÁN LỰA CHỌN"}
               </div>`}
        <p class="text-xs sm:text-sm text-ink-muted ${n.hideGroupTitles?"":"mt-1"}">
          Thí sinh hoàn thành từ câu 1 đến câu ${i}.${n.shuffleQuestions&&n.mode!=="pdf_sheet"?" Thứ tự câu hỏi và đáp án đã được trộn cho lượt làm này.":""}
        </p>
        ${f}
      </div>
    `,x=["A","B","C","D","E","F"];let E="";const _=l.map((L,M)=>{const B=a[L];if(!B)return"";const g=String(B.passageId||"").trim(),S=g?u.get(g):null;let T="";S&&g!==E?(E=g,T=`
            <div class="exam-passage-box">
              ${!n.hideGroupTitles&&S.title?`<div class="exam-passage-head">
                       <span class="exam-passage-badge">Đoạn văn / Ngữ cảnh</span>
                       <h3 class="exam-passage-title">${c(S.title)}</h3>
                     </div>`:""}
              <div class="exam-passage-body">${li(S.content||"")}</div>
              ${S.imageUrl?`<img src="${c(S.imageUrl)}" alt="Hình minh họa đoạn văn" class="exam-q-media-img" />`:""}
              ${S.audioUrl?`<div class="exam-q-media-audio"><audio controls><source src="${c(S.audioUrl)}" /></audio></div>`:""}
            </div>
          `):g||(E="");const C=String(B.type||"mcq").trim().toLowerCase(),A=!!t.flagged?.[L],F=Number(B.points),V=Number.isFinite(F)&&F>0&&!n.hideGroupTitles?`<span class="text-xs font-bold text-ink-muted tabular-nums">(${String(F).replace(".",",")}đ)</span>`:"",G=`
          ${B.imageUrl?`<img src="${c(B.imageUrl)}" alt="Hình minh họa câu ${M+1}" class="exam-q-media-img" />`:""}
          ${B.audioUrl?`<div class="exam-q-media-audio">
                   <span class="text-xs font-bold text-ink-muted">Audio câu ${M+1}</span>
                   <audio controls><source src="${c(B.audioUrl)}" /></audio>
                 </div>`:""}
        `;let q="";if(C==="fill"){const j=String(t.answers?.[L]??"");q=`
            <div class="my-4 flex items-center gap-3 text-xs font-semibold text-ink-muted">
              <span class="h-px flex-1 bg-slate-200"></span>
              <span>Điền câu trả lời ngắn gọn vào ô bên dưới</span>
              <span class="h-px flex-1 bg-slate-200"></span>
            </div>
            <div>
              <label for="exam-fill-${L}" class="sr-only">Trả lời câu ${M+1}</label>
              <input
                id="exam-fill-${L}"
                type="text"
                data-fill-q="${L}"
                data-display-idx="${M}"
                value="${c(j)}"
                placeholder="Nhập đáp án của em..."
                class="exam-fill-input"
                autocomplete="off"
              />
            </div>
          `}else if(C==="tf_group"){const j=Array.isArray(B.statements)?B.statements:[],H=t.answers?.[L]&&typeof t.answers[L]=="object"?t.answers[L]:{},O=on(B,H),{trueLabel:P,falseLabel:R}=gs(B);q=`
            <div class="my-4 flex items-center gap-3 text-xs font-semibold text-ink-muted">
              <span class="h-px flex-1 bg-slate-200"></span>
              <span>Chọn ${c(P)} / ${c(R)} cho từng ý · <strong class="text-ink-navy tabular-nums" data-tfg-progress="${L}">${O.answered}/${O.total} ý</strong></span>
              <span class="h-px flex-1 bg-slate-200"></span>
            </div>
            <div class="exam-tfg-list">
              ${j.map((z,ne)=>{const Q=String(z?.key||String.fromCharCode(97+ne)).toLowerCase(),se=String(H[Q]??H[Q.toUpperCase()]??"").trim().toUpperCase(),te=se==="TRUE",de=se==="FALSE";return`
                    <div class="exam-tfg-row" data-tfg-row="${L}-${Q}">
                      <div class="exam-tfg-stem">
                        <span class="exam-tfg-key">${c(Q)})</span>
                        <span class="exam-tfg-text">${Oe(String(z?.text||""))}</span>
                      </div>
                      <div class="exam-tfg-actions" role="group" aria-label="Chọn ${c(P)} hoặc ${c(R)} cho ý ${c(Q)}">
                        <button
                          type="button"
                          data-pick-tfg-q="${L}"
                          data-pick-tfg-key="${c(Q)}"
                          data-pick-tfg-val="TRUE"
                          data-display-idx="${M}"
                          class="exam-tfg-choice is-true ${te?"is-selected":""}"
                        >${c(P)}</button>
                        <button
                          type="button"
                          data-pick-tfg-q="${L}"
                          data-pick-tfg-key="${c(Q)}"
                          data-pick-tfg-val="FALSE"
                          data-display-idx="${M}"
                          class="exam-tfg-choice is-false ${de?"is-selected":""}"
                        >${c(R)}</button>
                      </div>
                    </div>
                  `}).join("")}
            </div>
          `}else if(C==="tf"){const j=Array.isArray(B.options)&&B.options.length>=2?B.options.slice(0,2):["A. Đúng","B. Sai"],H=t.answers?.[L];q=`
            <div class="my-4 flex items-center gap-3 text-xs font-semibold text-ink-muted">
              <span class="h-px flex-1 bg-slate-200"></span>
              <span>Chọn Đúng hoặc Sai</span>
              <span class="h-px flex-1 bg-slate-200"></span>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              ${["A","B"].map((O,P)=>{const R=String(j[P]||(P===0?"Đúng":"Sai")).replace(/^[A-F][.)]\s*/i,"");return`
                    <button type="button" data-pick-q="${L}" data-pick-opt="${O}" data-display-idx="${M}" class="exam-sheet-option ${H===O?"is-selected":""}">
                      <span class="exam-option-badge">${O}</span>
                      <span class="text-sm leading-snug min-w-0 flex-1 break-words">${Oe(R)}</span>
                    </button>
                  `}).join("")}
            </div>
          `}else{const j=Array.isArray(B.options)&&B.options.length>=2?B.options.slice(0,6):["A","B","C","D"],H=Array.isArray(m[L])&&m[L].length===j.length?m[L]:Array.from({length:j.length},(P,R)=>R),O=t.answers?.[L];q=`
            <div class="my-4 flex items-center gap-3 text-xs font-semibold text-ink-muted">
              <span class="h-px flex-1 bg-slate-200"></span>
              <span>Chọn một đáp án đúng</span>
              <span class="h-px flex-1 bg-slate-200"></span>
            </div>
            <div class="${n.mode==="pdf_sheet"?"grid grid-cols-2 sm:grid-cols-4 gap-2.5":"space-y-2.5"}">
              ${H.map((P,R)=>{const z=x[R]||String(R+1),ne=x[P]||z,se=String(j[P]??ne).replace(/^[A-F][.)]\s*/i,"");return`
                    <button type="button" data-pick-q="${L}" data-pick-opt="${ne}" data-display-idx="${M}" class="exam-sheet-option ${O===ne?"is-selected":""}">
                      <span class="exam-option-badge">${z}</span>
                      <span class="text-sm leading-snug min-w-0 flex-1 break-words">${Oe(se)}</span>
                    </button>
                  `}).join("")}
            </div>
          `}return`
          ${T}
          <div id="q-card-${M}" class="exam-q-card">
            <div class="flex items-center justify-between gap-3">
              <div class="flex items-center gap-2">
                <span class="text-sm sm:text-base font-extrabold text-ink-navy font-display tabular-nums">Câu ${M+1}</span>
                ${V}
              </div>
              <button type="button" data-flag-q="${L}" class="inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 min-h-[36px] rounded-lg text-xs font-bold shrink-0 cursor-pointer transition-colors ${A?"bg-amber-100 text-amber-900 border border-amber-300":"text-ink-muted hover:bg-slate-100"}">
                ${w.flag}
                <span>${A?"Đã đánh dấu":"Đánh dấu"}</span>
              </button>
            </div>
            <div class="mt-2.5 text-sm sm:text-[15px] font-bold text-ink-navy leading-relaxed break-words min-w-0">${Oe(B.question)}</div>
            ${G}
            ${q}
          </div>
        `}).join(""),D=n.mode==="pdf_sheet"?`
      <div class="surface-panel p-3.5 sm:p-5 lg:sticky lg:top-20 max-h-[78dvh] overflow-y-auto min-w-0">
        <div class="text-xs font-extrabold text-brand-red mb-3">Đề thi gốc</div>
        ${n.fileUrl?n.fileType==="IMAGE"?`<img src="${c(n.fileUrl)}" alt="Đề thi" class="w-full rounded-xl border" />`:`<iframe src="${c(n.fileUrl)}" class="w-full h-[42dvh] sm:h-[66dvh] rounded-xl border" title="Đề thi PDF"></iframe>`:n.pdfInlineHtml||'<p class="text-sm text-ink-muted">Không có file xem trước.</p>'}
      </div>
    `:"";return`
      <div class="py-4 sm:py-6 px-3 sm:px-6">
        ${h}
        ${n.mode==="pdf_sheet"?`
          <div class="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div class="lg:col-span-6">${D}</div>
            <div class="lg:col-span-6 space-y-4">
              ${b}
              ${_}
            </div>
          </div>
        `:`
          <div class="max-w-3xl mx-auto space-y-4">
            ${b}
            ${_}
          </div>
        `}
      </div>
    `}function Es(){return{appState:e,render:I,saveState:Ee,showToast:U,openModal:Ie,closeModal:ie,openConfirmModal:Ae,uploadFileToServer:Pn,escapeHtml:c,formatExamQuestionHtml:Oe,formatExamPassageHtml:li,formatScore:Ze,formatTargetClassLabel:qe,openExamLobby:Ht,startExam:Jn,apiFetch:Qt,persistSession:Z,ICONS:w,navigateToGradesExam:Jo}}function Ts(){return{appState:e,render:I,saveState:Ee,loadState:Xt,showToast:U,openModal:Ie,closeModal:ie,openConfirmModal:Ae,escapeHtml:c,apiFetch:Qt,ICONS:w}}async function As(t){if(!t)throw new Error("Chưa chọn file HTML hoặc ZIP.");const n=ve(t.name);if(n===".zip")return Oa(t);if(n===".html"||n===".htm")return Ha(t);throw new Error("Chỉ hỗ trợ file .html, .htm hoặc gói .zip chứa file HTML.")}async function Ms(t,n){if(!t||!Array.isArray(t.files)||t.files.length===0)throw new Error("Gói HTML không hợp lệ.");const a=`app-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`,i=t.entryFile||"index.html",s=i.split("/").filter(Boolean).map(r=>encodeURIComponent(r)).join("/")||"index.html";try{await Fa(a,t.files,n)}catch(r){throw Pt({appKey:a}).catch(()=>{}),r}return{appKey:a,url:`/html-apps/${a}/${s}`,entryFile:i,bundleFileCount:t.files.length,totalBytes:t.totalBytes,isHtmlApp:!0}}async function xc(t,n){const a=await As(t);return{...await Ms(a,n),fileName:a.fileName||t.name,fileSize:Ne(a.totalBytes)}}function Ls(){return{appState:e,render:I,showToast:U,openConfirmModal:Ae,escapeHtml:c,apiFetch:Qt,ICONS:w,formatAppBundleSize:Ne,suggestTitleFromFilename:Ni,getFileExtLower:ve,prepareHtmlAppBundle:As,uploadHtmlAppBundle:Ms,prepareAndUploadHtmlFile:xc,deleteHtmlAppBundle:Pt}}function Bs(){return{appState:e,render:I,showToast:U,escapeHtml:c,apiFetch:Qt,ICONS:w}}function Ns(){return{appState:e,render:I,showToast:U,escapeHtml:c,apiFetch:Qt,ICONS:w}}function wc(){const t=[{key:"students",label:"1. Quản lý tài khoản",shortLabel:"Tài khoản",icon:w.users},{key:"materials",label:"2. Tải Tài liệu lên",shortLabel:"Tài liệu",icon:w.folder},{key:"exams",label:"3. Tải Đề thi & Đáp án",shortLabel:"Đề thi",icon:w.exam},{key:"courses",label:"4. Khóa học",shortLabel:"Khóa học",icon:w.gradCap},{key:"grades",label:"5. Bảng điểm",shortLabel:"Bảng điểm",icon:w.clipboard},{key:"publicHtml",label:"6. Thư viện mở",shortLabel:"Thư viện",icon:w.globe},{key:"analytics",label:"7. Lượt truy cập",shortLabel:"Thống kê",icon:w.chartBar},{key:"collections",label:"8. Bộ sưu tập",shortLabel:"Sưu tập",icon:w.sparkles}],n={students:"Quản lý tài khoản",materials:"Quản lý Kho Tài liệu",exams:"Tải Đề thi & Đáp án",courses:"Quản lý Khóa học",grades:"Bảng điểm & Lọc bài thi",publicHtml:"Thư viện HTML Trang chủ",analytics:"Thống kê lượt truy cập",collections:"Bộ sưu tập ưa thích"},a=(e.data.students||[]).length,i=(e.data.exams||[]).length,s=(e.data.submissions||[]).length,r=kc();return xs({role:"teacher",navAttr:"data-teacher-tab",navItems:t,activeKey:e.teacherTab,topTitle:n[e.teacherTab]||"Cổng Quản Lý Giáo Viên",topBadge:`${a} HS · ${i} Đề · ${s} Nộp`,userLabel:"Giáo viên · COMAI",contentHtml:r})}function kc(){const n=`
      <datalist id="teacher-classes-datalist">
        ${_e().map(h=>`<option value="${c(h)}"></option>`).join("")}
      </datalist>
    `;if(e.teacherTab==="students")return!e.accountsStudio&&k.MS_MAI_ACCOUNTS_STUDIO&&(e.accountsStudio=k.MS_MAI_ACCOUNTS_STUDIO.createInitialState()),k.MS_MAI_ACCOUNTS_STUDIO&&typeof k.MS_MAI_ACCOUNTS_STUDIO.render=="function"?k.MS_MAI_ACCOUNTS_STUDIO.render(Ts()):'<div class="p-6 text-sm text-ink-muted">Đang tải Quản lý tài khoản...</div>';if(e.teacherTab==="materials"){const h=e.data.materials||[],f=_e(),y=Array.isArray(e.materialSelectedClasses)?e.materialSelectedClasses.filter(L=>f.includes(L)):[],b=y.length===0,x=e.materialUploadStep===2&&e.materialUploadMode?2:1,E=e.materialUploadMode,_=E==="weblink"?"Link web":E==="drive"?"Link Google Drive":"Chọn file";let D="";if(x===1)D=`
          <input id="mat-file-input" type="file" accept=".html,.htm,.zip,.pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.mp3,.wav,.ogg,.m4a,.aac,.mp4,.webm,.mov,video/mp4,video/webm,video/quicktime,.png,.jpg,.jpeg,.webp,.gif,.txt,.md,.csv" class="sr-only" />
          ${e.materialStepError?`<div id="mat-step1-error" role="alert" class="mat-error-banner mb-4">${c(e.materialStepError)}</div>`:""}
          <div class="mat-step-cards-grid">
            <div id="mat-dropzone-card" class="mat-step-card is-dropzone" data-mat-dropzone="1">
              <div class="mat-step-icon-wrap is-file" aria-hidden="true">${w.upload}</div>
              <div class="mat-step-card-copy">
                <h3 class="mat-step-card-title">Tải file từ máy</h3>
                <p class="mat-step-card-desc">PDF · Word · Video MP4 · MP3 · Ảnh · HTML · ZIP</p>
              </div>
              <button type="button" id="btn-mat-choose-file" class="btn-cobalt mat-step-card-btn">Chọn file</button>
            </div>

            <div class="mat-step-card">
              <div class="mat-step-icon-wrap is-html" aria-hidden="true">${w.globe||w.codeTag}</div>
              <div class="mat-step-card-copy">
                <h3 class="mat-step-card-title">Link web</h3>
                <p class="mat-step-card-desc">Dán đường dẫn trang web hoặc tài liệu online có xem trước</p>
              </div>
              <button type="button" id="btn-mat-choose-weblink" class="btn-cobalt mat-step-card-btn">Nhập link</button>
            </div>

            <div class="mat-step-card">
              <div class="mat-step-icon-wrap is-drive" aria-hidden="true">${w.googleDrive}</div>
              <div class="mat-step-card-copy">
                <h3 class="mat-step-card-title">Link Google Drive</h3>
                <p class="mat-step-card-desc">Dán link tài liệu đã có trên Drive</p>
              </div>
              <button type="button" id="btn-mat-choose-drive" class="btn-cobalt mat-step-card-btn">Dán link</button>
            </div>
          </div>
        `;else{let L="";if(E==="file"){const B=me,g=B?ve(B.name):"",S=g===".html"||g===".htm"||g===".zip",T=S?"HTML APP":(g.replace(/^\./,"")||"FILE").toUpperCase(),C=B?Ne(B.size):"",A=ae?.error||e.materialStepError,F=S&&!ae&&!A,V=je?je.pct:A?0:F?35:100,G=je?je.text:F?"Đang phân tích gói ứng dụng HTML...":`${C} · Đã tải xong ✓`,q=ae?.htmlEntries||[],j=S&&ae&&!ae.error?`
                <div class="mt-2 pt-2 border-t border-emerald-200/70 flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
                  <span>Gói ứng dụng: <b>${(ae.files||[]).length}</b> file${ae.strippedWrapper?` · Đã gỡ thư mục <code>${c(ae.strippedWrapper)}/</code>`:""}</span>
                  ${q.length>1?`<div class="flex items-center gap-2">
                          <label for="mat-html-entry-select" class="font-bold text-ink-navy">Trang đầu:</label>
                          <select id="mat-html-entry-select" class="px-2.5 py-1.5 min-h-[36px] rounded-lg border border-slate-200 bg-white text-xs font-semibold">
                            ${q.map(H=>`<option value="${c(H)}" ${H===ae.entryFile?"selected":""}>${c(H)}</option>`).join("")}
                          </select>
                        </div>`:`<span>Trang đầu: <code class="font-mono font-bold text-ink-navy">${c(ae.entryFile||"index.html")}</code></span>`}
                </div>
              `:"";L=`
            <input id="mat-file-input" type="file" accept=".html,.htm,.zip,.pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.mp3,.wav,.ogg,.m4a,.aac,.mp4,.webm,.mov,video/mp4,video/webm,video/quicktime,.png,.jpg,.jpeg,.webp,.gif,.txt,.md,.csv" class="sr-only" />
            ${A?`
                  <div class="mat-source-card is-error" data-mat-dropzone="1">
                    <div class="flex flex-wrap items-center justify-between gap-3">
                      <div class="min-w-0 flex-1">
                        <div class="text-sm font-bold text-rose-800">Không thể dùng tệp này</div>
                        <div class="text-xs text-rose-700 mt-0.5">${c(A)}</div>
                      </div>
                      <button type="button" id="btn-mat-change-file" class="mat-secondary-pill-btn">Đổi file</button>
                    </div>
                  </div>
                `:`
                  <div class="mat-source-card is-ready" data-mat-dropzone="1">
                    <div class="flex flex-wrap sm:flex-nowrap items-center justify-between gap-3">
                      <div class="flex items-center gap-3 min-w-0 flex-1">
                        <span class="${S?"html-app-badge":"mat-type-badge"} px-2.5 py-1 rounded-lg text-xs font-extrabold shrink-0">${c(T)}</span>
                        <div class="min-w-0 flex-1">
                          <div class="text-sm font-extrabold text-ink-navy truncate">${c(B?.name||"Tệp đã chọn")}</div>
                          <div id="mat-source-file-status" class="text-xs font-semibold text-ink-muted mt-0.5 tabular-nums">${c(G)}</div>
                        </div>
                      </div>
                      <button type="button" id="btn-mat-change-file" class="mat-secondary-pill-btn shrink-0">Đổi file</button>
                    </div>
                    <div class="mat-source-progress-track mt-3" aria-hidden="true">
                      <div id="mat-html-progress-bar" class="mat-source-progress-fill" style="width:${Math.max(0,Math.min(100,V))}%"></div>
                    </div>
                    ${j}
                  </div>
                `}
          `}else if(E==="weblink"){const B=et(e.materialWebUrl);if(e.materialWebConfirmed&&B.valid){const g=e.materialWebPreview,S=String(g?.embedUrl||Fn(B.url)||"").trim(),C=g&&typeof g.embeddable=="boolean"?!!g.embeddable:!!S||!On(B.url);let A="";if(e.materialWebPreviewLoading)A=`
                <div class="mat-weblink-card is-loading">
                  <div class="mat-weblink-card-body">
                    <div class="flex items-center gap-3 text-sm font-bold text-ink-navy">
                      <span class="inline-block w-4 h-4 rounded-full border-2 border-cobalt border-t-transparent animate-spin shrink-0"></span>
                      <span>Đang kiểm tra bản xem trước trang web...</span>
                    </div>
                    <p class="mat-weblink-card-desc">Đang kiểm tra xem trang đích có cho phép nhúng trực tiếp hoặc cần mở ở tab mới.</p>
                  </div>
                </div>
              `;else if(C||e.materialWebForceIframe){const F=S||B.url;A=`
                <div class="rounded-2xl border border-slate-200 overflow-hidden bg-white">
                  <div class="px-3.5 py-2 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-ink-muted">
                    <span>Bản xem trước trang web</span>
                    <div class="flex items-center gap-2 min-w-0">
                      <span class="truncate font-mono">${c(B.host)}</span>
                      ${e.materialWebForceIframe?'<button type="button" id="btn-mat-hide-embed-weblink" class="mat-inline-link-btn text-xs cursor-pointer">Quay lại thẻ link</button>':""}
                    </div>
                  </div>
                  <iframe src="${c(F)}" sandbox="allow-scripts allow-same-origin allow-forms allow-popups" referrerpolicy="no-referrer" allowfullscreen class="w-full h-[320px] sm:h-[360px] bg-white block"></iframe>
                </div>
                <p class="text-xs text-ink-muted">Lưu ý: nếu khung trên bị trang đích chặn hiển thị, học sinh vẫn luôn mở được qua nút <b>Mở tab mới</b>.</p>
              `}else A=Pi({url:B.url,title:e.materialTitle,preview:g,host:B.host,showTryEmbedBtn:!0});L=`
              <div class="space-y-3">
                <div class="mat-source-card is-ready">
                  <div class="flex flex-wrap sm:flex-nowrap items-center justify-between gap-3">
                    <div class="flex items-center gap-3 min-w-0 flex-1">
                      <span class="mat-drive-icon-box shrink-0" aria-hidden="true">${w.globe||w.codeTag}</span>
                      <div class="min-w-0 flex-1">
                        <div class="text-sm font-extrabold text-ink-navy">Link web · ${c(B.host)}</div>
                        <div class="text-xs font-semibold text-ink-muted truncate mt-0.5">${c(Hn(B.url))} · Đã nhận link ✓</div>
                      </div>
                    </div>
                    <div class="flex items-center gap-2 shrink-0">
                      <a href="${c(B.url)}" target="_blank" rel="noopener noreferrer" class="mat-secondary-pill-btn">Mở tab mới ↗</a>
                      <button type="button" id="btn-mat-edit-weblink" class="mat-secondary-pill-btn">Đổi link</button>
                    </div>
                  </div>
                </div>
                ${A}
              </div>
            `}else{const S=String(e.materialWebUrl||"").trim()&&!B.valid?B.error:"";L=`
              <div class="mat-drive-entry-card space-y-2.5">
                <div class="flex items-center justify-between gap-2">
                  <label for="mat-web-url-input" class="text-xs sm:text-sm font-bold text-ink-navy inline-flex items-center gap-2">
                    ${w.globe||w.codeTag}
                    <span>Nhập link web</span>
                  </label>
                  <button type="button" id="btn-mat-switch-source" class="mat-inline-link-btn text-xs">Đổi cách đăng</button>
                </div>
                <div class="flex flex-col sm:flex-row gap-2">
                  <input
                    id="mat-web-url-input"
                    type="url"
                    value="${c(e.materialWebUrl||"")}"
                    placeholder="https://example.com/tai-lieu-hoac-bai-hoc"
                    class="flex-1 px-3.5 py-2.5 min-h-[44px] rounded-xl border border-slate-200 bg-white text-sm min-w-0"
                  />
                  <button type="button" id="btn-mat-confirm-weblink" class="btn-cobalt px-4 py-2 min-h-[44px] rounded-xl text-xs font-bold shrink-0 cursor-pointer">Xác nhận &amp; xem trước</button>
                </div>
                <div id="mat-web-url-error" role="alert" class="mat-inline-error ${S?"":"hidden"}">${c(S)}</div>
                <p class="text-xs text-ink-muted">Dán đường dẫn web bất kỳ (tài liệu tham khảo, bài luyện tập online, Quizlet, Wordwall...) để hiển thị bản xem trước cho học sinh.</p>
              </div>
            `}}else if(E==="drive"){const B=_t(e.materialDriveUrl);if(e.materialDriveConfirmed&&B.valid)L=`
              <div class="space-y-1.5">
                <div class="mat-source-card is-ready">
                  <div class="flex flex-wrap sm:flex-nowrap items-center justify-between gap-3">
                    <div class="flex items-center gap-3 min-w-0 flex-1">
                      <span class="mat-drive-icon-box shrink-0" aria-hidden="true">${w.googleDrive}</span>
                      <div class="min-w-0 flex-1">
                        <div class="text-sm font-extrabold text-ink-navy">Link Google Drive</div>
                        <div class="text-xs font-semibold text-ink-muted truncate mt-0.5">${c(ji(B.url))} · Đã nhận link ✓</div>
                      </div>
                    </div>
                    <button type="button" id="btn-mat-edit-drive" class="mat-secondary-pill-btn shrink-0">Đổi link</button>
                  </div>
                </div>
                <p class="text-xs text-ink-muted">Nhắc nhỏ: cần đặt quyền chia sẻ trên Drive là <b>"Bất kỳ ai có đường liên kết"</b>.</p>
              </div>
            `;else{const S=String(e.materialDriveUrl||"").trim()&&!B.valid?B.error:"";L=`
              <div class="mat-drive-entry-card space-y-2.5">
                <div class="flex items-center justify-between gap-2">
                  <label for="mat-drive-url-input" class="text-xs sm:text-sm font-bold text-ink-navy inline-flex items-center gap-2">
                    ${w.googleDrive}
                    <span>Link Google Drive</span>
                  </label>
                  <button type="button" id="btn-mat-switch-source" class="mat-inline-link-btn text-xs">Đổi cách đăng</button>
                </div>
                <div class="flex flex-col sm:flex-row gap-2">
                  <input
                    id="mat-drive-url-input"
                    type="url"
                    value="${c(e.materialDriveUrl||"")}"
                    placeholder="https://drive.google.com/file/d/.../view"
                    class="flex-1 px-3.5 py-2.5 min-h-[44px] rounded-xl border border-slate-200 bg-white text-sm min-w-0"
                  />
                  <button type="button" id="btn-mat-confirm-drive" class="btn-cobalt px-4 py-2 min-h-[44px] rounded-xl text-xs font-bold shrink-0 cursor-pointer">Xác nhận link</button>
                </div>
                <div id="mat-drive-url-error" role="alert" class="mat-inline-error ${S?"":"hidden"}">${c(S)}</div>
                <p class="text-xs text-ink-muted">Chấp nhận link từ <code>drive.google.com</code> hoặc <code>docs.google.com</code>. Cần bật quyền chia sẻ <b>"Bất kỳ ai có đường liên kết"</b>.</p>
              </div>
            `}}const M=Pa();D=`
          <form id="teacher-upload-material-form" class="mat-step2-form space-y-4 mt-4" novalidate>
            ${L}

            <div>
              <label for="mat-title-input" class="block text-xs sm:text-sm font-bold text-ink-navy mb-1.5">Tên tài liệu</label>
              <input
                id="mat-title-input"
                type="text"
                value="${c(e.materialTitle||"")}"
                placeholder="${E==="html"?"VD: Flashcard Từ vựng Unit 1":E==="drive"?"VD: Tài liệu ôn tập Unit 5":"Nhập tên tài liệu hiển thị cho học sinh..."}"
                class="w-full px-3.5 py-2.5 min-h-[44px] rounded-xl border border-slate-200 bg-white text-sm"
                required
              />
            </div>

            <div>
              <label for="mat-cat-input" class="block text-xs sm:text-sm font-bold text-ink-navy mb-1.5">Phân loại</label>
              <select id="mat-cat-input" class="w-full px-3.5 py-2.5 min-h-[44px] rounded-xl border border-slate-200 bg-white text-sm">
                ${Di.map(B=>`<option value="${c(B)}" ${e.materialCategory===B?"selected":""}>${c(B)}</option>`).join("")}
              </select>
            </div>

            <div>
              <span id="mat-class-group-label" class="block text-xs sm:text-sm font-bold text-ink-navy mb-1.5">Dành cho lớp</span>
              ${(()=>{const{groups:B,ungrouped:g}=ds(),S=B.filter(C=>C.classes.length>0),T=C=>{const A=y.includes(C);return`
                    <button
                      type="button"
                      data-mat-class-pick="${c(C)}"
                      aria-pressed="${A?"true":"false"}"
                      class="mat-class-chip ${A?"is-active":""}"
                    >
                      ${c(C)}
                    </button>
                  `};return S.length===0?`
                    <div role="group" aria-labelledby="mat-class-group-label" class="flex flex-wrap gap-2 mob-chip-rail">
                      <button
                        type="button"
                        data-mat-class-pick="ALL"
                        aria-pressed="${b?"true":"false"}"
                        class="mat-class-chip ${b?"is-active":""}"
                      >
                        Tất cả lớp
                      </button>
                      ${f.map(T).join("")}
                    </div>
                  `:`
                  <div role="group" aria-labelledby="mat-class-group-label" class="mat-class-group-list">
                    <div class="flex flex-wrap gap-2">
                      <button
                        type="button"
                        data-mat-class-pick="ALL"
                        aria-pressed="${b?"true":"false"}"
                        class="mat-class-chip ${b?"is-active":""}"
                      >
                        Tất cả lớp
                      </button>
                    </div>
                    ${S.map(C=>{const A=C.classes.length>0&&C.classes.every(F=>y.includes(F));return`
                          <div class="mat-class-group-row">
                            <button
                              type="button"
                              data-mat-group-pick="${c(C.id)}"
                              aria-pressed="${A?"true":"false"}"
                              class="mat-class-group-btn ${A?"is-active":""}"
                              title="Chọn hoặc bỏ chọn tất cả lớp trong thư mục ${c(C.name)}"
                            >
                              📁 ${c(C.name)} (${C.classes.length})
                            </button>
                            <div class="mat-class-group-chips flex flex-wrap gap-2">
                              ${C.classes.map(T).join("")}
                            </div>
                          </div>
                        `}).join("")}
                    ${g.length>0?`
                          <div class="mat-class-group-row is-ungrouped">
                            <span class="mat-class-group-label">Khác</span>
                            <div class="mat-class-group-chips flex flex-wrap gap-2">
                              ${g.map(T).join("")}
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
                ${e.materialShowNotes?"− Ẩn ghi chú bổ sung":"+ Thêm ghi chú hoặc link (không bắt buộc)"}
              </button>
              <div id="mat-notes-collapse" class="${e.materialShowNotes?"mt-2":"hidden"}">
                <label for="mat-text-input" class="block text-xs font-bold text-ink-muted mb-1">Ghi chú hoặc link bổ sung</label>
                <textarea
                  id="mat-text-input"
                  rows="2"
                  placeholder="Ghi chú ngắn cho học sinh hoặc link tham khảo thêm..."
                  class="w-full px-3.5 py-2.5 min-h-[44px] rounded-xl border border-slate-200 bg-white text-sm"
                >${c(e.materialNotes||"")}</textarea>
              </div>
            </div>

            <div id="mat-submit-error" role="alert" class="mat-error-banner ${e.materialStepError?"":"hidden"}">${c(e.materialStepError||"")}</div>

            <div class="pt-1 space-y-2.5">
              <button
                type="submit"
                id="mat-submit-btn"
                ${M?"":"disabled"}
                class="btn-cobalt mat-submit-cta w-full py-3 min-h-[46px] rounded-full text-sm font-extrabold inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                ${w.upload}
                <span>${At?"Đang tải lên...":"Đăng tài liệu cho học sinh"}</span>
              </button>
              <div class="text-center">
                <button type="button" id="btn-mat-cancel-wizard" class="mat-cancel-btn min-h-[44px] px-6 rounded-full text-sm font-bold cursor-pointer">
                  Hủy
                </button>
              </div>
            </div>
          </form>
        `}return`
        <div class="space-y-4 sm:space-y-6">
          <section class="surface-panel p-4 sm:p-6 min-w-0" aria-label="Đăng tài liệu và ứng dụng mới">
            <div class="mb-4 mob-hide">
              <h2 class="text-lg sm:text-xl font-extrabold text-ink-navy font-display">Tải Tài liệu &amp; Ứng dụng HTML lên</h2>
              ${x===1?'<p class="text-xs sm:text-sm text-ink-muted mt-0.5">Chọn cách đưa tài liệu lên.</p>':""}
            </div>

            <nav class="mat-stepper" aria-label="Tiến trình đăng tài liệu">
              <div class="mat-step-item">
                <span class="mat-step-num ${x===2?"is-done":"is-active"}" aria-hidden="true">${x===2?w.check:"1"}</span>
                <span class="mat-step-label ${x===2?"is-done":"is-active"}">${x===2?c(_):"Chọn cách đăng"}</span>
              </div>
              <div class="mat-step-line ${x===2?"is-done":""}" aria-hidden="true"></div>
              <div class="mat-step-item">
                <span class="mat-step-num ${x===2?"is-active":""}" aria-hidden="true">2</span>
                <span class="mat-step-label ${x===2?"is-active":""}">Điền thông tin</span>
              </div>
            </nav>

            ${D}
          </section>

          <section class="surface-panel p-4 sm:p-6 min-w-0" aria-label="Danh sách tài liệu đã đăng">
            <div class="flex flex-wrap items-center justify-between gap-3 mb-4">
              <h2 class="text-base sm:text-lg font-extrabold text-ink-navy tabular-nums font-display">Tài liệu đã đăng (${h.length})</h2>
              ${h.length>5?`
                    <div class="w-full sm:w-72">
                      <label for="teacher-mat-search-input" class="sr-only">Tìm theo tên tài liệu</label>
                      <input
                        id="teacher-mat-search-input"
                        type="search"
                        value="${c(e.teacherMaterialSearch||"")}"
                        placeholder="Tìm theo tên tài liệu..."
                        class="w-full px-3.5 py-2 min-h-[44px] rounded-full border border-slate-200 bg-white text-sm"
                      />
                    </div>
                  `:""}
            </div>
            <div id="teacher-materials-list" class="space-y-3">
              ${ks(h,e.teacherMaterialSearch)}
            </div>
          </section>
        </div>
      `}if(e.teacherTab==="exams")return k.MS_MAI_EXAM_STUDIO&&typeof k.MS_MAI_EXAM_STUDIO.render=="function"?k.MS_MAI_EXAM_STUDIO.render(Es()):'<div class="surface-panel p-6 text-sm text-ink-muted">Đang tải trình quản lý đề thi...</div>';if(e.teacherTab==="courses"){const h=Array.isArray(e.data?.courses)?e.data.courses:[];if((e.courseSubTab==="editor"?"editor":"list")==="list"){if(e.courseJourneyCourseId=null,e.courseJourneyPreviewMode=!1,e.isLoading)return`
            <div class="cadmin-shell">
              <div class="cadmin-empty-state" role="status" aria-live="polite">
                <div class="html-app-spinner" aria-hidden="true"></div>
                <p class="cadmin-empty-title">Đang tải danh sách khóa học...</p>
              </div>
            </div>
          `;if(h.length===0)return`
            <div class="cadmin-shell">
              <div class="cadmin-list-header">
                <div class="mob-hide">
                  <h1 class="cadmin-list-title">Khóa học hiện có (0)</h1>
                  <p class="cadmin-list-sub">Tạo khóa học theo chủ đề, gắn đề thi tự động và theo dõi tiến độ học sinh.</p>
                </div>
                <button type="button" id="btn-header-create-course" class="cadmin-btn-primary">
                  ${w.plus}
                  <span>Tạo khóa học mới</span>
                </button>
              </div>
              <div class="cadmin-empty-state">
                <div class="cadmin-empty-icon" aria-hidden="true">${w.gradCapOutline}</div>
                <h2 class="cadmin-empty-title">Chưa có khóa học nào</h2>
                <p class="cadmin-empty-desc">Nhấn <b>Tạo khóa học mới</b> ở góc trên để xây dựng các chủ đề bài giảng, tài liệu, đề thi và giao cho lớp học.</p>
              </div>
            </div>
          `;const S=h.map(T=>{const C=ge(T),A=Gi(C),F=C.status==="published",V=A.selectedClasses.length===0?"Tất cả lớp":`Lớp ${A.selectedClasses.join(", ")}`,G=nn.find(j=>j.key===C.gradient)||nn[0],q=C.coverImage?`<img src="${c(C.coverImage)}" alt="${c(C.title)}" />`:w.gradCapOutline;return`
              <article class="cadmin-course-card" data-open-course="${c(C.id)}">
                <div class="cadmin-course-card-top">
                  <div class="cadmin-course-card-icon" style="${C.coverImage?"":`background:${G.css};`}" aria-hidden="true">${q}</div>
                  <div class="cadmin-course-card-body">
                    <h2 class="cadmin-course-card-title">${c(C.title||"Khóa học chưa đặt tên")}</h2>
                    ${C.subtitle?`<p class="cadmin-course-card-sub">${c(C.subtitle)}</p>`:""}
                  </div>
                </div>
                <div class="cadmin-course-card-meta">
                  <span class="cadmin-status-pill ${F?"is-published":"is-draft"}">${F?"Đã xuất bản":"Bản nháp"}</span>
                  <span class="cadmin-chip is-muted">${c(V)}</span>
                  <span class="cadmin-chip is-muted tabular-nums">${A.totalUnits} chủ đề · ${A.totalItems} mục</span>
                </div>
                <div class="cadmin-course-card-foot">
                  <span class="tabular-nums font-semibold">${A.studentCount} học sinh · Hoàn thiện ${A.doneCount}/5</span>
                  <div class="cadmin-course-card-actions">
                    <button type="button" data-open-course="${c(C.id)}" class="cadmin-btn-soft cadmin-btn-sm">Cài đặt</button>
                    <button type="button" data-delete-course="${c(C.id)}" class="cadmin-icon-btn is-danger" aria-label="Xóa khóa học ${c(C.title)}" title="Xóa khóa học">
                      ${w.trash}
                    </button>
                  </div>
                </div>
              </article>
            `}).join("");return`
          <div class="cadmin-shell">
            <div class="cadmin-list-header">
              <div>
                <h1 class="cadmin-list-title">Khóa học hiện có (${h.length})</h1>
                <p class="cadmin-list-sub mob-hide">Bấm vào một khóa học để mở trung tâm cài đặt, nội dung và tiến độ học sinh.</p>
              </div>
              <button type="button" id="btn-header-create-course" class="cadmin-btn-primary">
                ${w.plus}
                <span>Tạo khóa học mới</span>
              </button>
            </div>
            <div class="cadmin-course-grid">
              ${S}
            </div>
          </div>
        `}if(!e.courseStudioDraft)if(e.courseEditingId)an(e.courseEditingId,{silent:!0});else return zn(),"";const y=ge(e.courseStudioDraft);e.courseStudioDraft=y;const x=["hub","topics","topic_detail","item_editor","students","schedule","info","grading","publish","preview"].includes(e.courseStudioView)?e.courseStudioView:"hub",E=Gi(y),_=y.status==="published",D=Array.isArray(y.units)?y.units:[],L=Array.isArray(e.data?.exams)?e.data.exams:[];x!=="preview"&&(e.courseJourneyCourseId=null,e.courseJourneyPreviewMode=!1);const M=e.courseFormError?`<div class="mat-error-banner" role="alert">${c(e.courseFormError)}</div>`:"",B=({showBackToHub:S=!1}={})=>`
        <div class="cadmin-top-nav flex-wrap">
          ${S?`<button type="button" data-cadmin-nav="hub" class="cadmin-back-link" aria-label="Quay lại Cài đặt khóa học">
                  <span>← Cài đặt khóa học</span>
                </button>`:""}
          <button type="button" id="btn-course-back-list" class="cadmin-back-link">
            ${w.chevronLeft}
            <span>Danh sách khóa học</span>
          </button>
        </div>
        ${M}
        <header class="cadmin-hero-card">
          <div class="cadmin-hero-left">
            <div class="cadmin-hero-icon" aria-hidden="true">${y.coverImage?`<img src="${c(y.coverImage)}" alt="${c(y.title||"Logo khóa học")}" class="w-full h-full object-cover rounded-[inherit]" />`:w.gradCapOutline}</div>
            <div class="cadmin-hero-meta">
              <span class="cadmin-hero-eyebrow">Cài đặt khóa học</span>
              <h1 class="cadmin-hero-title">${c(y.title||"Khóa học chưa đặt tên")}</h1>
              <span class="cadmin-status-pill ${_?"is-published":"is-draft"}">${_?"Đã xuất bản":"Bản nháp"}</span>
            </div>
          </div>
          <div class="cadmin-hero-actions">
            <button type="button" id="btn-cadmin-preview-student" class="cadmin-btn-outline">
              Xem như học sinh
            </button>
            ${_?`<button type="button" id="btn-cadmin-toggle-publish" class="cadmin-btn-outline" ${fe?"disabled":""}>${fe?"Đang lưu...":"Chuyển về nháp"}</button>`:`<button type="button" id="btn-cadmin-toggle-publish" class="cadmin-btn-primary ${E.readyToPublish?"":"is-soft"}" ${fe?"disabled":""}>${fe?"Đang lưu...":"Xuất bản"}</button>`}
          </div>
        </header>
      `;if(x==="preview")return e.courseJourneyCourseId=y.id,e.courseJourneyPreviewMode=!0,`
          <div class="cadmin-shell">
            <div class="cadmin-preview-banner" role="region" aria-label="Chế độ xem trước học sinh">
              <div class="cadmin-preview-banner-left">
                ${w.eye}
                <span>Đang xem trước với tư cách Học sinh · <strong>${c(y.title||"Khóa học")}</strong></span>
              </div>
              <button type="button" id="btn-cadmin-exit-preview" class="cadmin-preview-banner-btn">
                ${w.chevronLeft}
                <span>Quay lại Cài đặt khóa học</span>
              </button>
            </div>
            ${Ji(y)}
          </div>
        `;if(x==="hub"||x==="schedule"){const S=E.selectedClasses.length===0?"Tất cả lớp":`Lớp ${E.selectedClasses.join(", ")}`,T=E.remaining===0?"Đã sẵn sàng xuất bản cho học sinh!":`Còn ${E.remaining} mục cần hoàn tất để xuất bản cho học sinh`;return`
          <div class="cadmin-shell">
            ${B()}

            <section class="cadmin-checklist-banner ${E.remaining===0?"is-ready":""}" aria-label="Tiến độ hoàn thiện khóa học">
              <div class="cadmin-checklist-top">
                <span class="cadmin-checklist-text">${c(T)}</span>
                <span class="cadmin-checklist-count tabular-nums">${E.doneCount}/5</span>
              </div>
              <div class="cadmin-checklist-track" role="progressbar" aria-valuenow="${E.pct}" aria-valuemin="0" aria-valuemax="100">
                <div class="cadmin-checklist-fill" style="width:${E.pct}%"></div>
              </div>
            </section>

            <div class="cadmin-hub-grid">
              <button type="button" class="cadmin-hub-card" data-cadmin-nav="info">
                <span class="cadmin-hub-icon is-rose" aria-hidden="true">${w.doc}</span>
                <span class="cadmin-hub-body">
                  <span class="cadmin-hub-title block">Thông tin khóa học</span>
                  <span class="cadmin-hub-sub block">Tên, mô tả, giáo viên, ảnh bìa</span>
                </span>
                <span class="cadmin-hub-right">
                  <span class="cadmin-status-pill ${E.items.info.cls}">${E.items.info.label}</span>
                  <span class="cadmin-chevron" aria-hidden="true">${w.chevronRight}</span>
                </span>
              </button>

              <button type="button" class="cadmin-hub-card" data-cadmin-nav="students">
                <span class="cadmin-hub-icon is-mint" aria-hidden="true">${w.users}</span>
                <span class="cadmin-hub-body">
                  <span class="cadmin-hub-title block">Lớp &amp; học sinh</span>
                  <span class="cadmin-hub-sub block">${c(S)} · ${E.studentCount} học sinh</span>
                </span>
                <span class="cadmin-hub-right">
                  <span class="cadmin-status-pill ${E.items.students.cls}">${E.items.students.label}</span>
                  <span class="cadmin-chevron" aria-hidden="true">${w.chevronRight}</span>
                </span>
              </button>

              <button type="button" class="cadmin-hub-card" data-cadmin-nav="topics">
                <span class="cadmin-hub-icon is-amber" aria-hidden="true">${w.bookOpen}</span>
                <span class="cadmin-hub-body">
                  <span class="cadmin-hub-title block">Nội dung khóa học</span>
                  <span class="cadmin-hub-sub block">${E.totalUnits} chủ đề · ${E.totalItems} mục: bài giảng, tài liệu, đề thi, liên kết</span>
                </span>
                <span class="cadmin-hub-right">
                  <span class="cadmin-status-pill ${E.items.content.cls}">${E.items.content.label}</span>
                  <span class="cadmin-chevron" aria-hidden="true">${w.chevronRight}</span>
                </span>
              </button>

              <button type="button" class="cadmin-hub-card" data-cadmin-nav="grading">
                <span class="cadmin-hub-icon is-violet" aria-hidden="true">${w.starOutline}</span>
                <span class="cadmin-hub-body">
                  <span class="cadmin-hub-title block">Chấm điểm &amp; quy định</span>
                  <span class="cadmin-hub-sub block">Thang điểm, số lần làm bài, hạn nộp mặc định</span>
                </span>
                <span class="cadmin-hub-right">
                  <span class="cadmin-status-pill ${E.items.grading.cls}">${E.items.grading.label}</span>
                  <span class="cadmin-chevron" aria-hidden="true">${w.chevronRight}</span>
                </span>
              </button>

              <button type="button" class="cadmin-hub-card" data-cadmin-nav="publish">
                <span class="cadmin-hub-icon is-slate" aria-hidden="true">${w.bookmark}</span>
                <span class="cadmin-hub-body">
                  <span class="cadmin-hub-title block">Xuất bản &amp; hiển thị</span>
                  <span class="cadmin-hub-sub block">Chọn thời điểm mở cho học sinh, xem thử</span>
                </span>
                <span class="cadmin-hub-right">
                  <span class="cadmin-status-pill ${E.items.publish.cls}">${E.items.publish.label}</span>
                  <span class="cadmin-chevron" aria-hidden="true">${w.chevronRight}</span>
                </span>
              </button>
            </div>
          </div>
        `}if(x==="topics"){const S=D.length===0?`
              <div class="cadmin-empty-state">
                <div class="cadmin-empty-icon" aria-hidden="true">${w.bookOpen}</div>
                <h2 class="cadmin-empty-title">Chưa có chủ đề nào</h2>
                <p class="cadmin-empty-desc">Nhấn "+ Thêm chủ đề" để tạo UNIT đầu tiên cho khóa học.</p>
              </div>
            `:D.map((T,C)=>{const A=Array.isArray(T.items)?T.items:[],F={lecture:0,document:0,exam:0,link:0};A.forEach(q=>{F[q.type]=(F[q.type]||0)+1});let V="";if(A.length===0)V='<span class="cadmin-chip is-muted">Mới tạo</span>';else{const q=[];F.lecture>0&&q.push(`<span class="cadmin-chip is-lecture">${F.lecture} bài giảng</span>`),F.document>0&&q.push(`<span class="cadmin-chip is-document">${F.document} tài liệu</span>`),F.exam>0&&q.push(`<span class="cadmin-chip is-exam">${F.exam} đề thi</span>`),F.link>0&&q.push(`<span class="cadmin-chip is-link">${F.link} liên kết</span>`),V=q.join("")}const G=T.visible!==!1;return`
                    <div
                      class="cadmin-topic-card"
                      draggable="true"
                      data-topic-idx="${C}"
                      data-open-topic="${C}"
                    >
                      <button
                        type="button"
                        class="cadmin-drag-handle"
                        data-topic-drag-handle="${C}"
                        aria-label="Kéo đổi thứ tự ${c(T.title)}"
                        title="Kéo hoặc dùng phím mũi tên lên/xuống để đổi thứ tự"
                      >${w.gripDots}</button>
                      <div class="cadmin-topic-num" aria-hidden="true">${C+1}</div>
                      <div class="cadmin-topic-main">
                        <h2 class="cadmin-topic-title">${c(T.title)}</h2>
                        <div class="cadmin-topic-count">${A.length>0?`${A.length} mục`:"Chưa có mục nào"}</div>
                        <div class="cadmin-chip-row">${V}</div>
                      </div>
                      <div class="cadmin-topic-right">
                        <div class="cadmin-vis-wrap">
                          <span class="cadmin-vis-label">Hiển thị với học sinh</span>
                          <button
                            type="button"
                            role="switch"
                            aria-checked="${G?"true":"false"}"
                            aria-label="Hiển thị ${c(T.title)} với học sinh"
                            data-topic-visible-toggle="${C}"
                            class="cadmin-toggle ${G?"is-on":""}"
                          >
                            <span class="cadmin-toggle-knob"></span>
                          </button>
                        </div>
                        <div class="cadmin-move-group" role="group" aria-label="Đổi thứ tự ${c(T.title)}">
                          <button
                            type="button"
                            class="cadmin-move-btn"
                            data-move-topic-up="${C}"
                            ${C===0?"disabled":""}
                            aria-label="Chuyển ${c(T.title)} lên trên"
                            title="Chuyển lên trên"
                          >${w.chevronUp}</button>
                          <button
                            type="button"
                            class="cadmin-move-btn"
                            data-move-topic-down="${C}"
                            ${C===D.length-1?"disabled":""}
                            aria-label="Chuyển ${c(T.title)} xuống dưới"
                            title="Chuyển xuống dưới"
                          >${w.chevronDown}</button>
                        </div>
                        <span class="cadmin-chevron" aria-hidden="true">${w.chevronRight}</span>
                      </div>
                    </div>
                  `}).join("");return`
          <div class="cadmin-shell">
            ${M}
            <nav class="cadmin-breadcrumb-bar" aria-label="Đường dẫn">
              <button type="button" class="cadmin-back-circle" data-cadmin-nav="hub" aria-label="Quay lại Cài đặt khóa học">
                ${w.chevronLeft}
              </button>
              <div class="cadmin-breadcrumbs">
                <button type="button" class="cadmin-crumb-btn" data-cadmin-nav="hub">Cài đặt khóa học</button>
                <span class="cadmin-crumb-sep" aria-hidden="true">›</span>
                <span class="cadmin-crumb-current">Nội dung khóa học</span>
              </div>
            </nav>

            <div class="cadmin-page-head">
              <div class="cadmin-page-head-left">
                <h1 class="cadmin-page-title">Nội dung khóa học</h1>
                <p class="cadmin-page-sub">${D.length} chủ đề · ${E.totalItems} mục.<span class="mob-hide"> Bấm vào một chủ đề để xem và sửa các mục bên trong.</span></p>
              </div>
              <div class="cadmin-head-actions">
                <button type="button" id="btn-cadmin-add-topic" class="cadmin-btn-primary">
                  ${w.plus}
                  <span>Thêm chủ đề</span>
                </button>
              </div>
            </div>

            <div class="cadmin-topic-list">
              ${S}
            </div>
          </div>
        `}if(x==="topic_detail"){const S=Math.max(0,Math.min(Number.isInteger(e.courseStudioTopicIdx)?e.courseStudioTopicIdx:0,Math.max(0,D.length-1)));e.courseStudioTopicIdx=S;const T=D[S];if(!T)return e.courseStudioView="topics","";const C=Array.isArray(T.items)?T.items:[],A={all:C.length,lecture:0,document:0,exam:0,link:0};C.forEach(j=>{A[j.type]=(A[j.type]||0)+1});const F=["all","lecture","document","exam","link"].includes(e.courseStudioItemTypeFilter)?e.courseStudioItemTypeFilter:"all",V=C.map((j,H)=>({item:j,origIdx:H})).filter(({item:j})=>F==="all"||j.type===F),G=e.courseStudioRenamingTopic?`
            <div class="cadmin-rename-row">
              <label for="cadmin-rename-topic-input" class="sr-only">Đổi tên chủ đề</label>
              <input id="cadmin-rename-topic-input" type="text" class="cadmin-input" value="${c(T.title)}" placeholder="VD: UNIT 1" />
              <button type="button" id="btn-cadmin-rename-topic-save" class="cadmin-btn-primary cadmin-btn-sm">Lưu tên</button>
              <button type="button" id="btn-cadmin-rename-topic-cancel" class="cadmin-btn-outline cadmin-btn-sm">Hủy</button>
            </div>
          `:"",q=V.length===0?`
              <div class="cadmin-empty-state">
                <div class="cadmin-empty-icon" aria-hidden="true">${w.bookOpen}</div>
                <h2 class="cadmin-empty-title">${C.length===0?"Chủ đề chưa có mục nào":"Không có mục nào thuộc bộ lọc này"}</h2>
                <p class="cadmin-empty-desc">Nhấn "+ Thêm mục" để bổ sung bài giảng, tài liệu, đề thi hoặc liên kết học tập.</p>
                <button type="button" id="btn-cadmin-empty-add-item" class="cadmin-btn-primary cadmin-btn-sm">
                  ${w.plus}
                  <span>Thêm mục</span>
                </button>
              </div>
            `:V.map(({item:j,origIdx:H},O)=>{const P=Ua(j),R=j.visible===!1?" · Đang ẩn":"",z=O>0?V[O-1].origIdx:-1,ne=O<V.length-1?V[O+1].origIdx:-1;return`
                    <div
                      class="cadmin-item-card ${j.visible===!1?"is-hidden-item":""}"
                      draggable="true"
                      data-item-orig-idx="${H}"
                    >
                      <button
                        type="button"
                        class="cadmin-drag-handle"
                        data-item-drag-handle="${S}:${H}"
                        aria-label="Kéo đổi thứ tự ${c(j.title)}"
                        title="Kéo hoặc phím mũi tên lên/xuống để đổi thứ tự"
                      >${w.gripDots}</button>
                      <div class="cadmin-item-icon is-${c(j.type)}" aria-hidden="true">
                        ${Da(j.type)}
                      </div>
                      <div class="cadmin-item-main" data-edit-topic-item="${H}">
                        <h3 class="cadmin-item-title">${c(j.title)}</h3>
                        <div class="cadmin-item-meta">${c(P+R)}</div>
                      </div>
                      <div class="cadmin-item-right">
                        <span class="cadmin-chip is-${c(j.type)}">${c(tn(j.type))}</span>
                        <div class="cadmin-move-group" role="group" aria-label="Đổi thứ tự ${c(j.title)}">
                          <button
                            type="button"
                            class="cadmin-move-btn"
                            data-move-item-up="${S}:${H}:${z}"
                            ${z<0?"disabled":""}
                            aria-label="Chuyển ${c(j.title)} lên trên"
                            title="Chuyển lên trên"
                          >${w.chevronUp}</button>
                          <button
                            type="button"
                            class="cadmin-move-btn"
                            data-move-item-down="${S}:${H}:${ne}"
                            ${ne<0?"disabled":""}
                            aria-label="Chuyển ${c(j.title)} xuống dưới"
                            title="Chuyển xuống dưới"
                          >${w.chevronDown}</button>
                        </div>
                        <div class="cadmin-item-actions">
                          <button
                            type="button"
                            class="cadmin-icon-btn"
                            data-edit-topic-item="${H}"
                            aria-label="Chỉnh sửa ${c(j.title)}"
                            title="Chỉnh sửa mục"
                          >${w.editPen}</button>
                          <button
                            type="button"
                            class="cadmin-icon-btn is-danger"
                            data-delete-topic-item="${H}"
                            aria-label="Xóa ${c(j.title)}"
                            title="Xóa mục"
                          >${w.trash}</button>
                        </div>
                      </div>
                    </div>
                  `}).join("");return`
          <div class="cadmin-shell">
            ${M}
            <nav class="cadmin-breadcrumb-bar" aria-label="Đường dẫn">
              <button type="button" class="cadmin-back-circle" data-cadmin-nav="topics" aria-label="Quay lại Nội dung khóa học">
                ${w.chevronLeft}
              </button>
              <div class="cadmin-breadcrumbs">
                <button type="button" class="cadmin-crumb-btn" data-cadmin-nav="hub">Cài đặt khóa học</button>
                <span class="cadmin-crumb-sep" aria-hidden="true">›</span>
                <button type="button" class="cadmin-crumb-btn" data-cadmin-nav="topics">Nội dung khóa học</button>
                <span class="cadmin-crumb-sep" aria-hidden="true">›</span>
                <span class="cadmin-crumb-current">${c(T.title)}</span>
              </div>
            </nav>

            <div class="cadmin-page-head">
              <div class="cadmin-page-head-left">
                <h1 class="cadmin-page-title">${c(T.title)}</h1>
                <p class="cadmin-page-sub">${C.length} mục · kéo ⋮⋮ hoặc bấm ↑↓ để đổi thứ tự</p>
              </div>
              <div class="cadmin-head-actions">
                <button type="button" id="btn-cadmin-rename-topic" class="cadmin-btn-outline">
                  ${w.editPen}
                  <span>Đổi tên chủ đề</span>
                </button>
                <button type="button" id="btn-cadmin-add-item" class="cadmin-btn-primary">
                  ${w.plus}
                  <span>Thêm mục</span>
                </button>
              </div>
            </div>

            ${G}

            <div class="cadmin-filter-bar mob-chip-rail" role="group" aria-label="Lọc theo loại mục">
              <button type="button" data-cadmin-item-filter="all" class="cadmin-filter-pill ${F==="all"?"is-active":""}">Tất cả ${A.all}</button>
              <button type="button" data-cadmin-item-filter="lecture" class="cadmin-filter-pill ${F==="lecture"?"is-active":""}">Bài giảng ${A.lecture}</button>
              <button type="button" data-cadmin-item-filter="document" class="cadmin-filter-pill ${F==="document"?"is-active":""}">Tài liệu ${A.document}</button>
              <button type="button" data-cadmin-item-filter="exam" class="cadmin-filter-pill ${F==="exam"?"is-active":""}">Đề thi ${A.exam}</button>
              <button type="button" data-cadmin-item-filter="link" class="cadmin-filter-pill ${F==="link"?"is-active":""}">Liên kết ${A.link}</button>
            </div>

            <div class="cadmin-item-list">
              ${q}
            </div>
          </div>
        `}if(x==="item_editor"){const S=e.courseStudioSelectedUnitIdx,T=D[S]||D[0],C=e.courseStudioItemDraft;if(!T||!C)return e.courseStudioView="topic_detail","";const A=[1,2,3,4].includes(e.courseStudioEditorStep)?e.courseStudioEditorStep:1,F=C.type||"lecture",V=tn(F),G=String(C.title||"").trim()||"Chưa đặt tên mục",q=Ua(C),H={exam:"Nội dung đề thi",lecture:"Nội dung bài giảng",document:"Nội dung tài liệu",link:"Nội dung liên kết"}[F]||"Nội dung mục học",O=Wi(C),P=`${C.visible!==!1?"Hiển thị":"Đang ẩn"} · ${C.required!==!1?"Bắt buộc":"Tự chọn"}`,R=F==="exam"?`
              <div class="cadmin-field">
                <label for="cadmin-item-exam-select" class="cadmin-field-label">Chọn đề thi từ ngân hàng đề</label>
                <select id="cadmin-item-exam-select" class="cadmin-select">
                  <option value="">-- Chọn đề thi liên kết --</option>
                  ${L.map(z=>`<option value="${c(z.id)}" ${C.examId===z.id?"selected":""}>${c(z.title)} (${(z.questions||[]).length} câu · ${z.durationMinutes||40} phút)</option>`).join("")}
                </select>
                <p class="cadmin-field-hint">Chọn đề thi sẽ tự động điền số câu hỏi và thời gian làm bài.</p>
              </div>
              <div class="cadmin-field-grid">
                <div class="cadmin-field">
                  <label for="cadmin-item-questions" class="cadmin-field-label">Số câu hỏi</label>
                  <input id="cadmin-item-questions" type="number" min="0" max="300" class="cadmin-input tabular-nums" value="${c(C.questionCount||"")}" placeholder="44" />
                </div>
                <div class="cadmin-field">
                  <label for="cadmin-item-duration" class="cadmin-field-label">Thời gian làm bài</label>
                  <input id="cadmin-item-duration" type="text" class="cadmin-input" value="${c(C.duration)}" placeholder="40 phút" />
                </div>
              </div>
              <div class="cadmin-field">
                <label for="cadmin-item-content" class="cadmin-field-label">Hướng dẫn làm bài (tuỳ chọn)</label>
                <textarea id="cadmin-item-content" class="cadmin-textarea" rows="3" placeholder="Lưu ý cho học sinh trước khi vào phòng thi...">${c(C.rawContent)}</textarea>
              </div>
            `:`
              <div class="cadmin-field-grid">
                <div class="cadmin-field">
                  <label for="cadmin-item-duration" class="cadmin-field-label">Thời lượng dự kiến</label>
                  <input id="cadmin-item-duration" type="text" class="cadmin-input" value="${c(C.duration)}" placeholder="15 phút" />
                </div>
                <div class="cadmin-field">
                  <label for="cadmin-item-url" class="cadmin-field-label">Đường dẫn URL / Google Drive</label>
                  <input id="cadmin-item-url" type="url" class="cadmin-input" value="${c(C.url)}" placeholder="https://..." />
                </div>
              </div>
              <div class="cadmin-field">
                <label for="cadmin-item-content" class="cadmin-field-label">Nội dung / Ghi chú cho học sinh</label>
                <textarea id="cadmin-item-content" class="cadmin-textarea" rows="3" placeholder="Nhập nội dung bài giảng, tóm tắt ngữ pháp hoặc hướng dẫn...">${c(C.rawContent)}</textarea>
              </div>
              <div class="cadmin-upload-box">
                <div class="cadmin-upload-info">
                  ${C.attachment?.url?`<strong>${c(C.attachment.name||"Tệp đính kèm")}</strong><span>${c(C.attachment.fileType||"FILE")}${C.attachment.fileSize?` · ${c(C.attachment.fileSize)}`:""}</span>`:"<strong>Đính kèm tệp, Video MP4 hoặc ứng dụng HTML/ZIP</strong><span>Hỗ trợ PDF, Word, Video MP4, Audio, Ảnh, hoặc gói HTML tương tác (tối đa 15 MB).</span>"}
                </div>
                <div class="flex items-center gap-2 flex-wrap">
                  <input id="cadmin-item-file-input" type="file" accept=".pdf,.doc,.docx,.mp3,.wav,.m4a,.mp4,.webm,.mov,video/mp4,video/webm,video/quicktime,.png,.jpg,.jpeg,.webp,.gif,.html,.htm,.zip,.txt" class="hidden" />
                  <button type="button" id="btn-cadmin-item-upload" class="cadmin-btn-outline cadmin-btn-sm" ${Mt?"disabled":""}>
                    ${w.upload}
                    <span>${Mt?"Đang tải...":"Tải tệp lên"}</span>
                  </button>
                  ${C.attachment?.url?'<button type="button" id="btn-cadmin-item-remove-att" class="cadmin-btn-outline cadmin-btn-danger cadmin-btn-sm">Gỡ tệp</button>':""}
                </div>
              </div>
            `;return`
          <div class="cadmin-shell">
            ${M}
            <nav class="cadmin-breadcrumb-bar" aria-label="Đường dẫn">
              <button type="button" class="cadmin-back-circle" id="btn-cadmin-editor-back" aria-label="Quay lại ${c(T.title)}">
                ${w.chevronLeft}
              </button>
              <div class="cadmin-breadcrumbs">
                <button type="button" class="cadmin-crumb-btn" data-cadmin-nav="hub">Cài đặt khóa học</button>
                <span class="cadmin-crumb-sep" aria-hidden="true">›</span>
                <button type="button" class="cadmin-crumb-btn" data-cadmin-nav="topics">Nội dung khóa học</button>
                <span class="cadmin-crumb-sep" aria-hidden="true">›</span>
                <button type="button" class="cadmin-crumb-btn" data-cadmin-nav="topic_detail">${c(T.title)}</button>
                <span class="cadmin-crumb-sep" aria-hidden="true">›</span>
                <span id="cadmin-crumb-item-title" class="cadmin-crumb-current">${c(G)}</span>
              </div>
            </nav>

            <div class="cadmin-preview-block">
              <div class="cadmin-preview-label">XEM TRƯỚC (HỌC SINH SẼ THẤY)</div>
              <div class="cadmin-preview-card" aria-live="polite">
                <span class="cadmin-drag-handle" aria-hidden="true">${w.gripDots}</span>
                <div id="cadmin-preview-icon" class="cadmin-item-icon is-${c(F)}" aria-hidden="true">
                  ${Da(F)}
                </div>
                <div class="cadmin-item-main" style="cursor:default;">
                  <h2 id="cadmin-preview-title" class="cadmin-item-title">${c(G)}</h2>
                  <div id="cadmin-preview-meta" class="cadmin-item-meta">${c(q)}</div>
                </div>
                <span id="cadmin-preview-badge" class="cadmin-chip is-${c(F)}">${c(V)}</span>
              </div>
            </div>

            <div class="cadmin-step-list">
              <!-- Step 1 -->
              <section class="cadmin-step-card ${A===1?"is-open":""}">
                <button type="button" class="cadmin-step-head" data-cadmin-step="1" aria-expanded="${A===1}">
                  <span class="cadmin-step-num" aria-hidden="true">1</span>
                  <span class="cadmin-step-title">Thông tin cơ bản</span>
                  <span id="cadmin-step1-summary" class="cadmin-step-summary">${c(V)} · ${c(G)}</span>
                  <span class="cadmin-step-chev" aria-hidden="true">${w.chevronDown}</span>
                </button>
                <div class="cadmin-step-body">
                  <div class="cadmin-field">
                    <span class="cadmin-field-label">Loại mục</span>
                    <div class="cadmin-seg-control" role="group" aria-label="Loại mục">
                      <button type="button" data-cadmin-item-type="lecture" class="cadmin-seg-btn ${F==="lecture"?"is-active":""}">Bài giảng</button>
                      <button type="button" data-cadmin-item-type="document" class="cadmin-seg-btn ${F==="document"?"is-active":""}">Tài liệu</button>
                      <button type="button" data-cadmin-item-type="exam" class="cadmin-seg-btn ${F==="exam"?"is-active":""}">Đề thi</button>
                      <button type="button" data-cadmin-item-type="link" class="cadmin-seg-btn ${F==="link"?"is-active":""}">Liên kết</button>
                    </div>
                  </div>
                  <div class="cadmin-field">
                    <label for="cadmin-item-title" class="cadmin-field-label">Tên mục</label>
                    <input id="cadmin-item-title" type="text" class="cadmin-input" value="${c(C.title)}" placeholder="VD: E12 UNIT 1 EXERCISE" />
                  </div>
                </div>
              </section>

              <!-- Step 2 -->
              <section class="cadmin-step-card ${A===2?"is-open":""}">
                <button type="button" class="cadmin-step-head" data-cadmin-step="2" aria-expanded="${A===2}">
                  <span class="cadmin-step-num" aria-hidden="true">2</span>
                  <span class="cadmin-step-title">${c(H)}</span>
                  <span id="cadmin-step2-summary" class="cadmin-step-summary">${c(q)}</span>
                  <span class="cadmin-step-chev" aria-hidden="true">${w.chevronDown}</span>
                </button>
                <div class="cadmin-step-body">
                  ${R}
                </div>
              </section>

              <!-- Step 3 -->
              <section class="cadmin-step-card ${A===3?"is-open":""}">
                <button type="button" class="cadmin-step-head" data-cadmin-step="3" aria-expanded="${A===3}">
                  <span class="cadmin-step-num" aria-hidden="true">3</span>
                  <span class="cadmin-step-title">Hạn nộp &amp; số lần làm bài</span>
                  <span id="cadmin-step3-summary" class="cadmin-step-summary">${c(O)}</span>
                  <span class="cadmin-step-chev" aria-hidden="true">${w.chevronDown}</span>
                </button>
                <div class="cadmin-step-body">
                  <div class="cadmin-field-grid">
                    <div class="cadmin-field">
                      <label for="cadmin-item-due" class="cadmin-field-label">Hạn nộp</label>
                      <input id="cadmin-item-due" type="text" class="cadmin-input" value="${c(C.dueDate)}" placeholder="22/11/2026 · 23:59" />
                      <p class="cadmin-field-hint">Định dạng gợi ý: DD/MM/YYYY · HH:mm (để trống nếu không giới hạn).</p>
                    </div>
                    <div class="cadmin-field">
                      <label for="cadmin-item-attempts" class="cadmin-field-label">Số lần làm tối đa</label>
                      <input id="cadmin-item-attempts" type="number" min="0" max="50" class="cadmin-input tabular-nums" value="${c(C.maxAttempts??"")}" placeholder="2" />
                      <p class="cadmin-field-hint">Nhập 0 nếu cho phép học sinh làm lại không giới hạn.</p>
                    </div>
                  </div>
                </div>
              </section>

              <!-- Step 4 -->
              <section class="cadmin-step-card ${A===4?"is-open":""}">
                <button type="button" class="cadmin-step-head" data-cadmin-step="4" aria-expanded="${A===4}">
                  <span class="cadmin-step-num" aria-hidden="true">4</span>
                  <span class="cadmin-step-title">Hiển thị &amp; yêu cầu</span>
                  <span id="cadmin-step4-summary" class="cadmin-step-summary">${c(P)}</span>
                  <span class="cadmin-step-chev" aria-hidden="true">${w.chevronDown}</span>
                </button>
                <div class="cadmin-step-body">
                  <div class="cadmin-switch-row">
                    <div class="cadmin-switch-text">
                      <div class="cadmin-switch-title">Hiển thị với học sinh</div>
                      <div class="cadmin-switch-sub">Tắt để tạm ẩn mục này khỏi hành trình học tập của học sinh.</div>
                    </div>
                    <button
                      type="button"
                      id="cadmin-item-visible"
                      role="switch"
                      aria-checked="${C.visible!==!1?"true":"false"}"
                      aria-label="Hiển thị với học sinh"
                      class="cadmin-toggle ${C.visible!==!1?"is-on":""}"
                    >
                      <span class="cadmin-toggle-knob"></span>
                    </button>
                  </div>
                  <div class="cadmin-switch-row">
                    <div class="cadmin-switch-text">
                      <div class="cadmin-switch-title">Bắt buộc hoàn thành</div>
                      <div class="cadmin-switch-sub">Tính vào tiến độ hoàn thành khóa học và cảnh báo nợ đề thi.</div>
                    </div>
                    <button
                      type="button"
                      id="cadmin-item-required"
                      role="switch"
                      aria-checked="${C.required!==!1?"true":"false"}"
                      aria-label="Bắt buộc hoàn thành"
                      class="cadmin-toggle ${C.required!==!1?"is-on":""}"
                    >
                      <span class="cadmin-toggle-knob"></span>
                    </button>
                  </div>
                </div>
              </section>
            </div>

            <div class="cadmin-editor-actions">
              <button type="button" id="btn-cadmin-item-cancel" class="cadmin-btn-outline">Hủy</button>
              <button type="button" id="btn-cadmin-item-save" class="cadmin-btn-primary" ${fe?"disabled":""}>${fe?"Đang lưu...":"Lưu thay đổi"}</button>
            </div>
          </div>
        `}if(x==="students"){const S=Gn(y),{visibleRows:T,needsRemindRows:C,classOptions:A,activeClassFilter:F,kpi:V}=S,G=!!e.courseStudioProgressNeedsRemindOnly,q=A.length>1?`
              <select id="cadmin-progress-class-select" class="cadmin-table-select" aria-label="Lọc theo lớp">
                <option value="ALL" ${F==="ALL"?"selected":""}>Tất cả lớp</option>
                ${A.map(H=>`<option value="${c(H)}" ${F.toUpperCase()===H.toUpperCase()?"selected":""}>Lớp ${c(H)}</option>`).join("")}
              </select>
            `:`<span class="cadmin-table-pill is-active">${A.length===1?`Lớp ${c(A[0])}`:"Tất cả lớp"}</span>`,j=T.length===0?`
              <tr>
                <td colspan="6" style="text-align:center;padding:30px 14px;color:var(--cadmin-muted);">
                  ${G?"Tuyệt vời! Không có học sinh nào cần nhắc nhở.":"Chưa có học sinh nào thuộc lớp áp dụng của khóa học này."}
                </td>
              </tr>
            `:T.map(H=>{const O=H.avgScore!==null&&Number.isFinite(H.avgScore)?`<span class="cadmin-score-val">${c(Ze(H.avgScore))}</span>`:'<span class="cadmin-score-val is-empty">–</span>',P=H.needsRemind?`<button type="button" class="cadmin-remind-btn ${H.reminded?"is-sent":""}" data-remind-student="${c(H.student.code)}">${H.reminded?"Đã nhắc ✓":"Nhắc nhở"}</button>`:"";return`
                    <tr>
                      <td>
                        <div class="cadmin-student-cell">
                          <span class="cadmin-avatar is-c${H.avatarIdx}" aria-hidden="true">${c(H.initials)}</span>
                          <div class="min-w-0">
                            <div class="cadmin-student-name">${c(H.student.name||H.student.code)}</div>
                            <div class="cadmin-student-code tabular-nums">${c(H.student.code)}</div>
                          </div>
                        </div>
                      </td>
                      <td>
                        <div class="cadmin-current-lesson" title="${c(H.currentLesson)}">${c(H.currentLesson)}</div>
                      </td>
                      <td>
                        <div class="cadmin-bar-wrap">
                          <div class="cadmin-bar-track" aria-hidden="true">
                            <div class="cadmin-bar-fill" style="width:${Math.max(0,Math.min(100,H.overallPct))}%"></div>
                          </div>
                          <span class="cadmin-bar-pct">${H.overallPct}%</span>
                        </div>
                      </td>
                      <td>${O}</td>
                      <td>
                        <span class="cadmin-status-pill ${H.statusCls}">${c(H.statusLabel)}</span>
                      </td>
                      <td style="text-align:right;">${P}</td>
                    </tr>
                  `}).join("");return`
          <div class="cadmin-shell">
            ${B({showBackToHub:!0})}

            <nav class="cadmin-subtabs mob-chip-rail" role="tablist" aria-label="Điều hướng nhanh khóa học">
              <button type="button" role="tab" aria-selected="false" data-cadmin-nav="topics" class="cadmin-subtab">
                ${w.bookOpen}
                <span>Nội dung</span>
              </button>
              <button type="button" role="tab" aria-selected="false" data-cadmin-nav="info" class="cadmin-subtab">
                ${w.doc}
                <span>Thông tin chung</span>
              </button>
              <button type="button" role="tab" aria-selected="true" data-cadmin-nav="students" class="cadmin-subtab is-active">
                ${w.users}
                <span>Học sinh &amp; tiến độ</span>
              </button>
            </nav>

            <section class="cadmin-kpi-grid mob-kpi-strip" aria-label="Thống kê tiến độ khóa học">
              <div class="cadmin-kpi-card">
                <div class="cadmin-kpi-val">${V.total}</div>
                <div class="cadmin-kpi-label"><span class="mob-hide">Tổng số học sinh</span><span class="mob-only">Tổng HS</span></div>
              </div>
              <div class="cadmin-kpi-card">
                <div class="cadmin-kpi-val">${V.inProgress}</div>
                <div class="cadmin-kpi-label">Đang học</div>
              </div>
              <div class="cadmin-kpi-card">
                <div class="cadmin-kpi-val">${V.notStarted}</div>
                <div class="cadmin-kpi-label"><span class="mob-hide">Chưa bắt đầu</span><span class="mob-only">Chưa học</span></div>
              </div>
              <div class="cadmin-kpi-card">
                <div class="cadmin-kpi-val">${V.avgScore!==null&&Number.isFinite(V.avgScore)?c(Ze(V.avgScore)):"–"}</div>
                <div class="cadmin-kpi-label"><span class="mob-hide">Điểm trung bình</span><span class="mob-only">Điểm TB</span></div>
              </div>
            </section>

            <section class="cadmin-table-card" aria-label="Tiến độ từng học sinh">
              <div class="cadmin-table-toolbar">
                <h2 class="cadmin-table-title">Tiến độ từng học sinh</h2>
                <div class="cadmin-table-actions">
                  ${q}
                  <button
                    type="button"
                    id="btn-cadmin-filter-remind"
                    aria-pressed="${G}"
                    class="cadmin-table-pill ${G?"is-active":""}"
                  >
                    Cần nhắc nhở (${C.length})
                  </button>
                  <button type="button" id="btn-cadmin-export-progress" class="cadmin-table-pill is-outline">
                    Xuất Excel
                  </button>
                  <button
                    type="button"
                    id="btn-cadmin-bulk-remind"
                    class="cadmin-table-pill is-active"
                    ${C.length===0?"disabled":""}
                  >
                    Gửi nhắc nhở (${C.length})
                  </button>
                </div>
              </div>

              <div class="cadmin-table-scroll">
                <table class="cadmin-progress-table">
                  <thead>
                    <tr>
                      <th>HỌC SINH</th>
                      <th>ĐANG HỌC Ở</th>
                      <th>TIẾN ĐỘ KHÓA HỌC</th>
                      <th>ĐIỂM</th>
                      <th>TRẠNG THÁI</th>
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
        `}if(x==="info"){const S=_e(),T=tt(y.targetClass),C=[...S];T.forEach(V=>{C.some(G=>G.toUpperCase()===V.toUpperCase())||C.push(V)});const A=T.length===0,F=nn.find(V=>V.key===y.gradient)||nn[0];return`
          <div class="cadmin-shell">
            ${M}
            <nav class="cadmin-breadcrumb-bar" aria-label="Đường dẫn">
              <button type="button" class="cadmin-back-circle" data-cadmin-nav="hub" aria-label="Quay lại Cài đặt khóa học">
                ${w.chevronLeft}
              </button>
              <div class="cadmin-breadcrumbs">
                <button type="button" class="cadmin-crumb-btn" data-cadmin-nav="hub">Cài đặt khóa học</button>
                <span class="cadmin-crumb-sep" aria-hidden="true">›</span>
                <span class="cadmin-crumb-current">Thông tin khóa học</span>
              </div>
            </nav>

            <div class="cadmin-page-head">
              <div class="cadmin-page-head-left">
                <h1 class="cadmin-page-title">Thông tin khóa học</h1>
                <p class="cadmin-page-sub mob-hide">Cập nhật tên khóa học, mô tả, giảng viên phụ trách, lớp áp dụng và ảnh bìa.</p>
              </div>
            </div>

            <section class="cadmin-form-card">
              <div class="cadmin-field-grid">
                <div class="cadmin-field">
                  <label for="cadmin-info-title" class="cadmin-field-label">Tên khóa học</label>
                  <input id="cadmin-info-title" type="text" class="cadmin-input" value="${c(y.title)}" placeholder="VD: ENGLISH 12 – 12A1" />
                </div>
                <div class="cadmin-field">
                  <label for="cadmin-info-instructor" class="cadmin-field-label">Giáo viên phụ trách</label>
                  <input id="cadmin-info-instructor" type="text" class="cadmin-input" value="${c(y.instructorName)}" placeholder="Cô Mai Huỳnh" />
                </div>
              </div>

              <div class="cadmin-field">
                <label for="cadmin-info-desc" class="cadmin-field-label">Mô tả khóa học</label>
                <textarea id="cadmin-info-desc" class="cadmin-textarea" rows="3" placeholder="Giới thiệu mục tiêu, nội dung và phương pháp học...">${c(y.subtitle)}</textarea>
              </div>

              <hr class="cadmin-form-divider" />

              <div class="cadmin-field">
                <span class="cadmin-field-label">Lớp học áp dụng</span>
                <div class="cadmin-class-chips mob-chip-rail" role="group" aria-label="Chọn lớp áp dụng">
                  <button type="button" data-cadmin-class-chip="ALL" class="cadmin-class-chip ${A?"is-selected":""}">Tất cả lớp</button>
                  ${C.map(V=>{const G=T.some(q=>q.toUpperCase()===V.toUpperCase());return`<button type="button" data-cadmin-class-chip="${c(V)}" class="cadmin-class-chip ${G?"is-selected":""}">Lớp ${c(V)}</button>`}).join("")}
                </div>
                <div class="flex items-center gap-2 flex-wrap mt-2">
                  <label for="cadmin-custom-class-input" class="sr-only">Thêm tên lớp mới</label>
                  <input id="cadmin-custom-class-input" type="text" class="cadmin-input" style="max-width:220px;min-height:40px;" placeholder="Thêm lớp khác (VD: 12A2)" />
                  <button type="button" id="btn-cadmin-add-custom-class" class="cadmin-btn-soft cadmin-btn-sm">+ Thêm lớp</button>
                </div>
              </div>

              <hr class="cadmin-form-divider" />

              <div class="cadmin-field">
                <span class="cadmin-field-label">Ảnh bìa &amp; màu đại diện</span>
                <div class="cadmin-cover-row">
                  <div class="cadmin-cover-preview" style="${y.coverImage?"":`background:${F.css};`}">
                    ${y.coverImage?`<img src="${c(y.coverImage)}" alt="Ảnh bìa khóa học" />`:w.gradCapOutline}
                  </div>
                  <div class="flex flex-col gap-3 min-w-0 flex-1">
                    <div class="flex items-center gap-2 flex-wrap">
                      <input id="cadmin-cover-file-input" type="file" accept=".png,.jpg,.jpeg,.webp,.gif" class="hidden" />
                      <button type="button" id="btn-cadmin-upload-cover" class="cadmin-btn-outline cadmin-btn-sm" ${Gt?"disabled":""}>
                        ${w.image}
                        <span>${Gt?"Đang tải ảnh...":"Tải ảnh bìa"}</span>
                      </button>
                      ${y.coverImage?'<button type="button" id="btn-cadmin-remove-cover" class="cadmin-btn-outline cadmin-btn-danger cadmin-btn-sm">Xóa ảnh</button>':""}
                    </div>
                    <div class="cadmin-gradient-grid" role="group" aria-label="Chọn màu đại diện">
                      ${nn.map(V=>`
                          <button
                            type="button"
                            data-cadmin-gradient="${c(V.key)}"
                            class="cadmin-gradient-swatch ${y.gradient===V.key?"is-active":""}"
                            style="background:${V.css};"
                            aria-label="${c(V.label)}"
                            title="${c(V.label)}"
                          ></button>
                        `).join("")}
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <div class="cadmin-editor-actions">
              <button type="button" data-cadmin-nav="hub" class="cadmin-btn-outline">Quay lại</button>
              <button type="button" id="btn-cadmin-save-info" class="cadmin-btn-primary" ${fe?"disabled":""}>${fe?"Đang lưu...":"Lưu thông tin khóa học"}</button>
            </div>
          </div>
        `}if(x==="grading"){const S=y.gradingPolicy||{scale:10,passScore:5,defaultMaxAttempts:2,defaultDueDays:7,latePolicy:"allow",configured:!1};return`
          <div class="cadmin-shell">
            ${M}
            <nav class="cadmin-breadcrumb-bar" aria-label="Đường dẫn">
              <button type="button" class="cadmin-back-circle" data-cadmin-nav="hub" aria-label="Quay lại Cài đặt khóa học">
                ${w.chevronLeft}
              </button>
              <div class="cadmin-breadcrumbs">
                <button type="button" class="cadmin-crumb-btn" data-cadmin-nav="hub">Cài đặt khóa học</button>
                <span class="cadmin-crumb-sep" aria-hidden="true">›</span>
                <span class="cadmin-crumb-current">Chấm điểm &amp; quy định</span>
              </div>
            </nav>

            <div class="cadmin-page-head">
              <div class="cadmin-page-head-left">
                <h1 class="cadmin-page-title">Chấm điểm &amp; quy định</h1>
                <p class="cadmin-page-sub mob-hide">Thiết lập thang điểm, điểm đạt chuẩn, số lần làm bài mặc định và quy định nộp muộn.</p>
              </div>
            </div>

            <section class="cadmin-form-card">
              <div class="cadmin-field-grid">
                <div class="cadmin-field">
                  <label for="cadmin-grading-scale" class="cadmin-field-label">Thang điểm</label>
                  <select id="cadmin-grading-scale" class="cadmin-select">
                    <option value="10" ${Number(S.scale)===10?"selected":""}>Thang điểm 10 (chuẩn THPT)</option>
                    <option value="100" ${Number(S.scale)===100?"selected":""}>Thang điểm 100 (%)</option>
                  </select>
                </div>
                <div class="cadmin-field">
                  <label for="cadmin-grading-pass" class="cadmin-field-label">Điểm đạt tối thiểu</label>
                  <input id="cadmin-grading-pass" type="number" step="0.5" min="0" max="100" class="cadmin-input tabular-nums" value="${c(S.passScore)}" />
                </div>
              </div>

              <div class="cadmin-field-grid">
                <div class="cadmin-field">
                  <label for="cadmin-grading-attempts" class="cadmin-field-label">Số lần làm bài mặc định cho đề thi mới</label>
                  <input id="cadmin-grading-attempts" type="number" min="0" max="50" class="cadmin-input tabular-nums" value="${c(S.defaultMaxAttempts)}" />
                  <p class="cadmin-field-hint">Nhập 0 nếu cho phép làm lại không giới hạn.</p>
                </div>
                <div class="cadmin-field">
                  <label for="cadmin-grading-due-days" class="cadmin-field-label">Hạn nộp mặc định (số ngày kể từ ngày giao)</label>
                  <input id="cadmin-grading-due-days" type="number" min="0" max="365" class="cadmin-input tabular-nums" value="${c(S.defaultDueDays)}" />
                </div>
              </div>

              <div class="cadmin-field">
                <label for="cadmin-grading-late" class="cadmin-field-label">Quy định khi học sinh nộp bài quá hạn</label>
                <select id="cadmin-grading-late" class="cadmin-select">
                  <option value="allow" ${S.latePolicy==="allow"?"selected":""}>Cho phép nộp muộn và gắn nhãn cảnh báo</option>
                  <option value="deduct" ${S.latePolicy==="deduct"?"selected":""}>Cho phép nộp muộn nhưng trừ điểm chuyên cần</option>
                  <option value="block" ${S.latePolicy==="block"?"selected":""}>Khóa bài thi ngay khi hết hạn nộp</option>
                </select>
              </div>
            </section>

            <div class="cadmin-editor-actions">
              <button type="button" data-cadmin-nav="hub" class="cadmin-btn-outline">Quay lại</button>
              <button type="button" id="btn-cadmin-save-grading" class="cadmin-btn-primary" ${fe?"disabled":""}>${fe?"Đang lưu...":"Lưu quy định chấm điểm"}</button>
            </div>
          </div>
        `}const g=y.publishSettings||{mode:"immediate",openAt:"",closeAt:"",allowPreviewBeforeOpen:!1,showInCatalog:!0};return`
        <div class="cadmin-shell">
          ${M}
          <nav class="cadmin-breadcrumb-bar" aria-label="Đường dẫn">
            <button type="button" class="cadmin-back-circle" data-cadmin-nav="hub" aria-label="Quay lại Cài đặt khóa học">
              ${w.chevronLeft}
            </button>
            <div class="cadmin-breadcrumbs">
              <button type="button" class="cadmin-crumb-btn" data-cadmin-nav="hub">Cài đặt khóa học</button>
              <span class="cadmin-crumb-sep" aria-hidden="true">›</span>
              <span class="cadmin-crumb-current">Xuất bản &amp; hiển thị</span>
            </div>
          </nav>

          <div class="cadmin-page-head">
            <div class="cadmin-page-head-left">
              <h1 class="cadmin-page-title">Xuất bản &amp; hiển thị</h1>
              <p class="cadmin-page-sub mob-hide">Chọn trạng thái khóa học, thời điểm mở cho học sinh và xem thử giao diện thực tế.</p>
            </div>
            <div class="cadmin-head-actions">
              <button type="button" id="btn-cadmin-preview-student" class="cadmin-btn-outline">
                ${w.eye}
                <span>Xem như học sinh</span>
              </button>
            </div>
          </div>

          <section class="cadmin-form-card">
            <div class="cadmin-field">
              <span class="cadmin-field-label">Trạng thái phát hành</span>
              <div class="cadmin-radio-group" role="radiogroup" aria-label="Trạng thái khóa học">
                <button type="button" role="radio" aria-checked="${!_}" data-cadmin-pub-status="draft" class="cadmin-radio-card ${_?"":"is-selected"}">
                  <div>
                    <div class="cadmin-switch-title">Bản nháp</div>
                    <div class="cadmin-switch-sub">Chỉ giáo viên nhìn thấy. Học sinh chưa thể truy cập khóa học này.</div>
                  </div>
                </button>
                <button type="button" role="radio" aria-checked="${_}" data-cadmin-pub-status="published" class="cadmin-radio-card ${_?"is-selected":""}">
                  <div>
                    <div class="cadmin-switch-title">Đã xuất bản</div>
                    <div class="cadmin-switch-sub">Hiển thị trong cổng học sinh cho các lớp đã chọn.</div>
                  </div>
                </button>
              </div>
            </div>

            <hr class="cadmin-form-divider" />

            <div class="cadmin-field">
              <span class="cadmin-field-label">Thời điểm mở khóa học</span>
              <div class="cadmin-radio-group" role="radiogroup" aria-label="Thời điểm mở">
                <button type="button" role="radio" aria-checked="${g.mode!=="scheduled"}" data-cadmin-pub-mode="immediate" class="cadmin-radio-card ${g.mode!=="scheduled"?"is-selected":""}">
                  <div>
                    <div class="cadmin-switch-title">Mở ngay khi xuất bản</div>
                    <div class="cadmin-switch-sub">Học sinh có thể vào học ngay lập tức sau khi xuất bản.</div>
                  </div>
                </button>
                <button type="button" role="radio" aria-checked="${g.mode==="scheduled"}" data-cadmin-pub-mode="scheduled" class="cadmin-radio-card ${g.mode==="scheduled"?"is-selected":""}">
                  <div>
                    <div class="cadmin-switch-title">Hẹn lịch mở &amp; đóng</div>
                    <div class="cadmin-switch-sub">Tự động mở khóa học theo khung thời gian chỉ định.</div>
                  </div>
                </button>
              </div>
            </div>

            ${g.mode==="scheduled"?`
                  <div class="cadmin-field-grid">
                    <div class="cadmin-field">
                      <label for="cadmin-publish-open-at" class="cadmin-field-label">Thời điểm mở</label>
                      <input id="cadmin-publish-open-at" type="datetime-local" class="cadmin-input" value="${c(g.openAt)}" />
                    </div>
                    <div class="cadmin-field">
                      <label for="cadmin-publish-close-at" class="cadmin-field-label">Thời điểm đóng (tuỳ chọn)</label>
                      <input id="cadmin-publish-close-at" type="datetime-local" class="cadmin-input" value="${c(g.closeAt)}" />
                    </div>
                  </div>
                `:""}

            <div class="cadmin-switch-row">
              <div class="cadmin-switch-text">
                <div class="cadmin-switch-title">Cho phép học sinh xem trước mục lục trước giờ mở</div>
                <div class="cadmin-switch-sub">Học sinh thấy tên các chủ đề nhưng chưa mở được bài chi tiết.</div>
              </div>
              <button
                type="button"
                id="cadmin-publish-allow-preview"
                role="switch"
                aria-checked="${g.allowPreviewBeforeOpen?"true":"false"}"
                class="cadmin-toggle ${g.allowPreviewBeforeOpen?"is-on":""}"
              >
                <span class="cadmin-toggle-knob"></span>
              </button>
            </div>

            <div class="cadmin-switch-row">
              <div class="cadmin-switch-text">
                <div class="cadmin-switch-title">Hiển thị trên danh mục khóa học của lớp</div>
                <div class="cadmin-switch-sub">Xuất hiện trong mục "Khóa học" của học sinh thuộc lớp được giao.</div>
              </div>
              <button
                type="button"
                id="cadmin-publish-show-catalog"
                role="switch"
                aria-checked="${g.showInCatalog!==!1?"true":"false"}"
                class="cadmin-toggle ${g.showInCatalog!==!1?"is-on":""}"
              >
                <span class="cadmin-toggle-knob"></span>
              </button>
            </div>
          </section>

          <div class="cadmin-editor-actions">
            <button type="button" data-cadmin-nav="hub" class="cadmin-btn-outline">Quay lại</button>
            <button type="button" id="btn-cadmin-save-publish" class="cadmin-btn-primary" ${fe?"disabled":""}>${fe?"Đang lưu...":"Lưu cài đặt xuất bản"}</button>
          </div>
        </div>
      `}if(e.teacherTab==="publicHtml")return!e.publicHtmlStudio&&k.MS_MAI_PUBLIC_HTML_STUDIO&&(e.publicHtmlStudio=k.MS_MAI_PUBLIC_HTML_STUDIO.createInitialState()),k.MS_MAI_PUBLIC_HTML_STUDIO&&typeof k.MS_MAI_PUBLIC_HTML_STUDIO.render=="function"?k.MS_MAI_PUBLIC_HTML_STUDIO.render(Ls()):'<div class="surface-panel p-6 text-sm text-ink-muted">Đang tải Thư viện HTML Trang chủ...</div>';if(e.teacherTab==="analytics")return!e.analyticsStudio&&k.MS_MAI_ANALYTICS_STUDIO&&(e.analyticsStudio=k.MS_MAI_ANALYTICS_STUDIO.createInitialState()),k.MS_MAI_ANALYTICS_STUDIO&&typeof k.MS_MAI_ANALYTICS_STUDIO.render=="function"?k.MS_MAI_ANALYTICS_STUDIO.render(Bs()):'<div class="surface-panel p-6 text-sm text-ink-muted">Đang tải Thống kê lượt truy cập...</div>';if(e.teacherTab==="collections")return!e.collectionsStudio&&k.MS_MAI_COLLECTIONS_STUDIO&&(e.collectionsStudio=k.MS_MAI_COLLECTIONS_STUDIO.createInitialState()),k.MS_MAI_COLLECTIONS_STUDIO&&typeof k.MS_MAI_COLLECTIONS_STUDIO.render=="function"?k.MS_MAI_COLLECTIONS_STUDIO.render(Ns()):'<div class="surface-panel p-6 text-sm text-ink-muted">Đang tải Bộ sưu tập ưa thích...</div>';const a=e.data.exams||[],i=e.teacherGradeExamFilter||"all",s=i!=="all"&&!a.some(h=>h.id===i)?"all":i,r=[...e.data.submissions||[]].reverse(),l=s==="all"?r:r.filter(h=>h.examId===s),m=l.length?(l.reduce((h,f)=>h+(Number(f.score)||0),0)/l.length).toFixed(1):"0.0",d=l.filter(h=>Number(h.score)>=5).length,u=l.filter(h=>Number(h.score)>=8).length;return`
      <div class="space-y-4 sm:space-y-6 teacher-grades-shell">
        <!-- Exam Filter Toolbar -->
        <div class="surface-panel p-4 sm:p-5 min-w-0">
          <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 min-w-0">
            <div class="min-w-0 mob-hide">
              <h2 class="text-base font-extrabold text-ink-navy font-display">Bảng Điểm Theo Từng Bài Ôn Thi & Đề Thi</h2>
              <p class="text-xs text-ink-muted mt-1">Lọc xem kết quả điểm số và thời gian nộp bài của học sinh theo từng đề thi riêng biệt.</p>
            </div>
            <div class="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 min-w-0 w-full sm:w-auto">
              <label for="grade-exam-select" class="mob-hide text-xs font-bold text-ink-muted whitespace-nowrap">Chọn bài thi:</label>
              <select id="grade-exam-select" class="w-full sm:w-80 max-w-full min-w-0 truncate px-3.5 py-2 min-h-[40px] rounded-xl border border-slate-200 text-sm font-semibold bg-white text-ink-navy focus:outline-none focus:ring-2 focus:ring-sky-500">
                <option value="all" ${s==="all"?"selected":""}>-- Tất cả các bài thi (${r.length} bài nộp) --</option>
                ${a.map(h=>{const f=r.filter(y=>y.examId===h.id).length;return`<option value="${c(h.id)}" ${s===h.id?"selected":""}>${c(h.title)} (${f} lượt nộp)</option>`}).join("")}
              </select>
            </div>
          </div>

          <!-- Quick Stats for the selected exam -->
          <div class="mob-kpi-strip grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4 pt-4 border-t border-slate-100">
            <div class="p-3 rounded-xl bg-slate-50 border border-slate-100 text-center">
              <div class="text-xs font-medium text-ink-muted"><span class="mob-hide">Số lượt nộp</span><span class="mob-only">Lượt nộp</span></div>
              <div class="text-lg font-black text-ink-navy tabular-nums mt-0.5">${l.length}</div>
            </div>
            <div class="p-3 rounded-xl bg-slate-50 border border-slate-100 text-center">
              <div class="text-xs font-medium text-ink-muted"><span class="mob-hide">Điểm trung bình</span><span class="mob-only">Điểm TB</span></div>
              <div class="text-lg font-black text-brand-red tabular-nums mt-0.5">${m} <span class="mob-hide">/ 10</span></div>
            </div>
            <div class="p-3 rounded-xl bg-slate-50 border border-slate-100 text-center">
              <div class="text-xs font-medium text-ink-muted"><span class="mob-hide">Đạt yêu cầu (≥ 5.0)</span><span class="mob-only">Đạt ≥5</span></div>
              <div class="text-lg font-black text-emerald-700 tabular-nums mt-0.5">${d}</div>
            </div>
            <div class="p-3 rounded-xl bg-slate-50 border border-slate-100 text-center">
              <div class="text-xs font-medium text-ink-muted"><span class="mob-hide">Điểm giỏi (≥ 8.0)</span><span class="mob-only">Giỏi ≥8</span></div>
              <div class="text-lg font-black text-indigo-700 tabular-nums mt-0.5">${u}</div>
            </div>
          </div>
        </div>

        <!-- Gradebook Table -->
        <div class="surface-panel p-4 sm:p-5 min-w-0">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-3 sm:mb-4">
            <h3 class="text-sm font-extrabold text-ink-navy font-display min-w-0 flex-1 break-words">
              Chi tiết bảng điểm ${s!=="all"?`· ${c(a.find(h=>h.id===s)?.title||"")}`:"toàn bộ đề thi"}
            </h3>
            <span class="text-xs text-ink-muted shrink-0">Hiển thị ${l.length} kết quả</span>
          </div>

          ${l.length===0?`
            <div class="py-12 text-center text-ink-muted text-sm">
              ${r.length===0?"Chưa có học sinh nào nộp bài trong hệ thống.":"Chưa có học sinh nào nộp bài cho đề thi này."}
            </div>
          `:`
            <div class="mob-grade-list sm:hidden">
              ${l.map((h,f)=>{const b=(e.data.students||[]).find(_=>_.code===h.studentCode)?.name||h.studentName||"Học sinh",x=Number(h.score),E=x>=8?"bg-emerald-50 text-emerald-700":x>=5?"bg-sky-50 text-sky-700":"bg-amber-50 text-amber-800";return`
                    <article class="mob-grade-card">
                      <div class="mob-grade-row1">
                        <div class="flex items-center gap-1.5 min-w-0 flex-1">
                          <span class="text-xs font-bold text-ink-muted tabular-nums shrink-0">#${f+1}</span>
                          <span class="font-bold text-sm text-ink-navy truncate">${c(b)}</span>
                          <span class="meta-pill text-xs font-bold tabular-nums shrink-0">${c(h.studentCode)}</span>
                        </div>
                        <span class="px-2 py-0.5 rounded-full text-xs font-extrabold tabular-nums shrink-0 ${E}">
                          ${x.toFixed(1)}đ
                        </span>
                      </div>
                      <div class="mob-grade-row2">
                        <span class="mob-grade-title text-xs font-medium text-ink-navy truncate" style="flex:1; min-width:0;">${c(h.examTitle)}</span>
                        <span class="text-xs text-ink-muted tabular-nums shrink-0">${c(h.submittedAt)}</span>
                      </div>
                    </article>
                  `}).join("")}
            </div>
            <div class="hidden sm:block overflow-x-auto">
            <table class="grades-table-mobile w-full min-w-[580px] text-left border-collapse text-sm">
              <thead>
                <tr class="bg-slate-50 border-b border-slate-200 text-xs font-bold text-ink-muted">
                  <th class="py-2.5 px-3 whitespace-nowrap">STT</th>
                  <th class="py-2.5 px-3 whitespace-nowrap">Mã HS</th>
                  <th class="py-2.5 px-3 whitespace-nowrap">Họ & Tên</th>
                  <th class="py-2.5 px-3 min-w-[160px]">Tên Bài thi</th>
                  <th class="py-2.5 px-3 text-center whitespace-nowrap">Điểm số</th>
                  <th class="py-2.5 px-3 whitespace-nowrap">Thời gian nộp</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                ${l.map((h,f)=>{const y=(e.data.students||[]).find(b=>b.code===h.studentCode);return`
                        <tr class="hover:bg-slate-50/50 transition-colors">
                          <td class="py-2.5 px-3 text-xs text-ink-muted tabular-nums whitespace-nowrap">${f+1}</td>
                          <td class="py-2.5 px-3 font-bold text-brand-red tabular-nums whitespace-nowrap">${c(h.studentCode)}</td>
                          <td class="py-2.5 px-3 font-semibold text-ink-navy whitespace-nowrap">${c(y?.name||h.studentName||"Học sinh")}</td>
                          <td class="py-2.5 px-3 text-ink-navy font-medium min-w-[160px]">${c(h.examTitle)}</td>
                          <td class="py-2.5 px-3 text-center font-extrabold tabular-nums whitespace-nowrap ${h.score>=8?"text-emerald-700":h.score>=5?"text-sky-700":"text-amber-700"}">
                            ${Number(h.score).toFixed(1)}
                          </td>
                          <td class="py-2.5 px-3 text-xs text-ink-muted tabular-nums whitespace-nowrap">${c(h.submittedAt)}</td>
                        </tr>
                      `}).join("")}
              </tbody>
            </table>
            </div>
          `}
        </div>
      </div>
    `}function _s(t){if(!t)return;const n=String(t.fileUrl||"").trim();if(!n){U("Ứng dụng HTML chưa có đường dẫn hợp lệ.","error");return}ie();try{document.activeElement&&typeof document.activeElement.blur=="function"&&document.activeElement.blur()}catch{}const a=document.getElementById("modal-root");if(!a)return;a.className="relative z-[70]";const i=Fo(),s=document.body.style.overflow;document.documentElement.classList.add("modal-open"),document.body.classList.add("modal-open"),document.body.style.overflow="hidden",a.innerHTML=`
      <div id="html-app-runner-overlay" class="html-app-runner-overlay fixed inset-0 z-[70] flex items-center justify-center p-0 sm:p-4" role="dialog" aria-modal="true" aria-labelledby="html-app-runner-title">
        <div id="html-app-runner-panel" class="html-app-runner-panel w-full sm:max-w-6xl flex flex-col overflow-hidden">
          <header class="html-app-runner-bar">
            <div class="flex items-center gap-2 min-w-0 flex-1">
              <span class="html-app-badge px-2 py-0.5 rounded-full text-xs font-extrabold shrink-0">HTML APP</span>
              <h2 id="html-app-runner-title" class="text-sm sm:text-base font-extrabold text-ink-navy font-display truncate min-w-0">
                ${c(t.title)}
              </h2>
            </div>
            <div class="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <button
                type="button"
                id="html-app-reload-btn"
                class="btn-quiet html-app-bar-btn min-h-[40px] min-w-[40px] sm:min-h-[36px] sm:min-w-[36px] px-2.5 sm:px-3 rounded-lg text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                title="Khởi động lại"
                aria-label="Khởi động lại"
              >
                <span aria-hidden="true">↻</span>
                <span class="hidden sm:inline">Khởi động lại</span>
              </button>
              <button
                type="button"
                id="html-app-fullscreen-btn"
                class="btn-quiet html-app-bar-btn min-h-[40px] min-w-[40px] sm:min-h-[36px] sm:min-w-[36px] px-2.5 sm:px-3 rounded-lg text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                title="Toàn màn hình"
                aria-label="Toàn màn hình"
                aria-pressed="false"
              >
                <span aria-hidden="true">⛶</span>
                <span id="html-app-fullscreen-label" class="hidden sm:inline">Toàn màn hình</span>
              </button>
              <button
                type="button"
                id="html-app-close-btn"
                class="html-app-close-btn min-h-[40px] min-w-[40px] sm:min-h-[36px] sm:min-w-[36px] px-2.5 sm:px-3 rounded-lg text-xs font-bold inline-flex items-center justify-center gap-1 cursor-pointer"
                title="Đóng"
                aria-label="Đóng"
              >
                <span aria-hidden="true">✕</span>
                <span class="hidden sm:inline">Đóng</span>
              </button>
            </div>
          </header>
          <div id="html-app-runner-stage" class="html-app-runner-stage relative flex-1 min-h-0 overflow-hidden">
            <div id="html-app-loading" class="html-app-loading-overlay">
              <div class="html-app-spinner" aria-hidden="true"></div>
              <div class="text-xs sm:text-sm font-bold text-ink-navy">Đang khởi chạy ứng dụng...</div>
              <div class="text-xs text-ink-muted">Môi trường chạy an toàn · Tự động lưu tiến độ</div>
            </div>
          </div>
        </div>
      </div>
    `;const r=document.getElementById("html-app-runner-overlay"),l=document.getElementById("html-app-runner-panel"),m=document.getElementById("html-app-runner-stage"),d=document.getElementById("html-app-loading"),u=document.getElementById("html-app-reload-btn"),h=document.getElementById("html-app-fullscreen-btn"),f=document.getElementById("html-app-fullscreen-label"),y=document.getElementById("html-app-close-btn");let b=null,x=null,E=null,_=0,D=!1;const L=()=>{if(b){try{typeof b.focus=="function"&&b.focus()}catch{}try{b.contentWindow&&typeof b.contentWindow.focus=="function"&&b.contentWindow.focus()}catch{}}},M=()=>{x&&(clearTimeout(x),x=null),E&&(clearInterval(E),E=null),d&&(d.classList.add("is-hidden"),d.setAttribute("aria-hidden","true")),L()},B=()=>{x&&(clearTimeout(x),x=null),E&&(clearInterval(E),E=null),d&&(d.classList.remove("is-hidden"),d.removeAttribute("aria-hidden")),x=setTimeout(M,3500)},g=O=>{h&&(h.setAttribute("aria-pressed",O?"true":"false"),h.setAttribute("aria-label",O?"Thu gọn":"Toàn màn hình"),h.setAttribute("title",O?"Thu gọn":"Toàn màn hình"),f&&(f.textContent=O?"Thu gọn":"Toàn màn hình"))},S=async()=>{if(!(!l||!r)&&(l.classList.add("is-fullscreen"),r.classList.add("is-fullscreen"),g(!0),typeof l.requestFullscreen=="function"))try{await l.requestFullscreen(),document.fullscreenElement===l&&(D=!0)}catch{}},T=async()=>{if(l&&l.classList.remove("is-fullscreen"),r&&r.classList.remove("is-fullscreen"),g(!1),document.fullscreenElement===l&&typeof document.exitFullscreen=="function")try{await document.exitFullscreen()}catch{}D=!1},C=O=>{if(!b||!b.contentWindow||O.source!==b.contentWindow)return;const P=O.data;!P||typeof P!="object"||(P.type==="msmai-app-ready"?M():P.type==="msmai-app-storage-sync"&&P.data&&typeof P.data=="object"&&!Array.isArray(P.data)&&qo(t.id,i,P.data))},A=()=>{document.fullscreenElement===l?(D=!0,l&&l.classList.add("is-fullscreen"),r&&r.classList.add("is-fullscreen"),g(!0)):D&&(D=!1,l&&l.classList.remove("is-fullscreen"),r&&r.classList.remove("is-fullscreen"),g(!1))},F=new Set(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Enter","KeyW","KeyA","KeyS","KeyD"]),V=O=>{const P=O.target,R=P?.tagName||"";if(["INPUT","TEXTAREA","SELECT"].includes(R)||P?.isContentEditable||!F.has(O.code)&&O.key!==" ")return!1;O.preventDefault(),O.stopPropagation(),L();try{b?.contentWindow?.postMessage({type:"msmai-app-key",eventType:O.type,key:O.key,code:O.code,keyCode:O.keyCode||O.which||0},"*")}catch{}return!0},G=O=>{if(O.key==="Escape"){if(document.fullscreenElement===l)return;if(l&&l.classList.contains("is-fullscreen")){O.preventDefault(),T();return}O.preventDefault(),ie();return}V(O)},q=O=>{V(O)};lt=()=>{if(x&&(clearTimeout(x),x=null),E&&(clearInterval(E),E=null),k.removeEventListener("message",C),document.removeEventListener("fullscreenchange",A),document.removeEventListener("keydown",G,!0),document.removeEventListener("keyup",q,!0),document.fullscreenElement===l&&typeof document.exitFullscreen=="function")try{document.exitFullscreen().catch(()=>{})}catch{}if(b){b.onload=null,b.onerror=null;try{b.src="about:blank"}catch{}try{b.remove()}catch{}b=null}document.documentElement.classList.remove("modal-open"),document.body.classList.remove("modal-open"),document.body.style.overflow=s},k.addEventListener("message",C),document.addEventListener("fullscreenchange",A),document.addEventListener("keydown",G,!0),document.addEventListener("keyup",q,!0),y&&(y.onclick=()=>ie()),r&&(r.onclick=O=>{O.target===r&&ie()}),h&&(h.onclick=async()=>{h.blur(),l&&l.classList.contains("is-fullscreen")||document.fullscreenElement===l?await T():await S(),L()});const H=()=>{if(!m)return;if(B(),b){b.onload=null,b.onerror=null;try{b.src="about:blank"}catch{}try{b.remove()}catch{}b=null}const O=rs(t.id,i),P=document.createElement("iframe");P.id="html-app-runner-frame",P.className="html-app-runner-frame w-full h-full border-0 block",P.title=String(t.title||"HTML App"),P.setAttribute("tabindex","0"),P.setAttribute("sandbox","allow-scripts allow-forms allow-modals allow-popups allow-popups-to-escape-sandbox allow-downloads allow-presentation allow-pointer-lock"),P.setAttribute("allow","fullscreen; autoplay"),P.name=`__MSMAI_APP__:${JSON.stringify({appId:String(t.id||""),storage:O})}`,P.onerror=()=>{P===b&&M()},P.onload=()=>{if(P!==b)return;const te=String(P.getAttribute("src")||"");if(!te||te==="about:blank")return;M();const de=rs(t.id,i);try{P.contentWindow?.postMessage({type:"msmai-app-hydrate",appId:String(t.id||""),data:de},"*")}catch{}L()},_+=1;const R=n.indexOf("#"),z=R>=0?n.slice(0,R):n,ne=R>=0?n.slice(R):"",Q=z.includes("?")?"&":"?",se=`${z}${Q}_v=${Date.now()}_${_}${ne}`;P.src=se,b=P,m.offsetHeight,m.appendChild(P),E=setInterval(()=>{if(P!==b){clearInterval(E),E=null;return}try{const te=P.contentDocument?.readyState;(te==="interactive"||te==="complete")&&(clearInterval(E),E=null,M())}catch{}},120)};u&&(u.onclick=()=>{u.blur(),H()}),H()}function Ka(t){const n=(e.data?.materials||[]).find(u=>u.id===t);if(!n)return;if(Nt(n)){_s(n);return}let a='<div class="space-y-4 min-w-0">';const i=La(n),s=Ma(n);a+=`<div class="flex flex-wrap items-center gap-2 text-xs text-ink-muted min-w-0">
      ${s?'<span class="px-2.5 py-1 rounded-full font-bold bg-sky-100 text-sky-900 border border-sky-200 max-w-full">LINK WEB</span>':i?`<span class="mat-drive-badge px-2.5 py-1 rounded-full font-bold inline-flex items-center gap-1.5 max-w-full">${w.googleDrive}<span>DRIVE</span></span>`:`<span class="mat-type-badge px-2.5 py-1 rounded-full font-bold max-w-full break-words">${c(n.fileType)}</span>`}
      <span class="meta-pill max-w-full break-words">Phân loại: <b>${c(n.category)}</b></span>
      <span class="meta-pill max-w-full break-words">Đối tượng: <b>${c(qe(n.targetClass))}</b></span>
    </div>`,n.ttsScript&&(a+=`
        <div class="p-3.5 sm:p-4 rounded-2xl bg-amber-50 border border-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div class="text-xs font-bold text-amber-900">Trình phát bài nghe Tiếng Anh (Unit Audio)</div>
          <div class="flex flex-wrap items-center gap-2 shrink-0">
            <button type="button" id="modal-tts-play" class="btn-cobalt px-4 py-1.5 min-h-[38px] rounded-full text-xs font-bold inline-flex items-center justify-center cursor-pointer">Nghe Audio</button>
            <button type="button" id="modal-tts-stop" class="btn-quiet px-3.5 py-1.5 min-h-[38px] rounded-full text-xs font-bold inline-flex items-center justify-center cursor-pointer">Dừng</button>
          </div>
        </div>
      `);const r=String(n.fileUrl||"").trim(),l=r?Zi({url:r,fileName:"",fileType:n.fileType||"",title:n.title||"",isDrive:i,isWebLink:s,linkPreview:n.linkPreview||null,viewerIdPrefix:"material",showDownloadAlways:!0}):{html:"",hasPreview:!1,isDocx:!1,isText:!1};l.html&&(a+=l.html),n.previewText&&(a+=`<pre class="whitespace-pre-wrap break-words font-sans text-sm bg-slate-50 border border-slate-200 rounded-2xl p-4 text-ink-navy leading-relaxed">${c(n.previewText)}</pre>`),a+="</div>",Ie(n.title,a,"max-w-3xl");const m=document.getElementById("modal-tts-play");m&&(m.onclick=()=>Bt(n.ttsScript));const d=document.getElementById("modal-tts-stop");d&&(d.onclick=pt),r&&Xi({url:r,title:n.title||"",fileName:n.title||"",isDocx:l.isDocx,isText:l.isText,viewerIdPrefix:"material"})}function Sc(t){if(e.currentUser?.role==="teacher"){an(t);return}Lo(t)}let Ds="";const $c=120,Cc=120,Ic=70,Us=6e3;let We=!1,un=null,we=null,mn=null,nt=null,pn=!1,at=0,js=0,Ps=!1;const Hs=typeof k.fetch=="function"?k.fetch.bind(k):null;Hs&&(k.fetch=function(...t){at+=1,it();let n;try{n=Hs(...t)}catch(i){throw at=Math.max(0,at-1),it(),i}const a=()=>{at=Math.max(0,at-1),it()};return Promise.resolve(n).then(a,a),n});function Os(){if(typeof document>"u"||!document.body)return null;let t=document.getElementById("tab-transition-loader");t||(t=document.createElement("div"),t.id="tab-transition-loader",t.className="tab-transition-loader",t.setAttribute("aria-hidden","true"),t.innerHTML=ic(),document.body.appendChild(t));const n=e.screen==="student"||e.screen==="teacher";return t.setAttribute("data-in-portal",n?"1":"0"),t.setAttribute("data-sidebar-expanded",e.sidebarExpanded?"1":"0"),t}function Fs(){Ps||typeof document>"u"||(Ps=!0,document.addEventListener("click",t=>{const n=t.target;if(!n||typeof n.closest!="function")return;const a=n.closest('button, [role="button"], [role="tab"], input[type="submit"], input[type="button"], a.btn-cobalt, a.btn-ink-pill, a.btn-quiet');if(!a||a.disabled||a.getAttribute("aria-disabled")==="true"||a.hasAttribute("data-pick-q")||a.hasAttribute("data-pick-opt")||a.hasAttribute("data-flag-q")||a.hasAttribute("data-jump-q"))return;const i=!!(a.hasAttribute("data-nav-tab")||a.hasAttribute("data-teacher-tab")||a.hasAttribute("data-journey-tab")||a.hasAttribute("data-students-subtab")||a.hasAttribute("data-cstudio-tab"));qs({mode:i?"tab":"button"})},!0))}function Ot(){un&&(clearTimeout(un),un=null),we&&(clearTimeout(we),we=null),mn&&(clearTimeout(mn),mn=null),nt&&(clearTimeout(nt),nt=null)}function Ja(t){if(We=!1,Ot(),!!t){if(!t.classList.contains("is-active")){t.classList.remove("is-leaving");return}t.classList.add("is-leaving"),mn=setTimeout(()=>{mn=null,t.classList.remove("is-active","is-leaving")},Ic)}}function Zn(){if(typeof document>"u")return!0;const t=document.querySelectorAll("#app img, #modal-root img");let n=!0;t.forEach(i=>{if(!i.complete&&(n=!1,!i.dataset.loaderWatched)){i.dataset.loaderWatched="1";const s=()=>{delete i.dataset.loaderWatched,it()};i.addEventListener("load",s,{once:!0}),i.addEventListener("error",s,{once:!0})}});const a=document.getElementById("html-app-runner-frame");if(a&&a.dataset.loaderPending==="1"&&(n=!1,!a.dataset.loaderWatched)){a.dataset.loaderWatched="1";const i=()=>{delete a.dataset.loaderWatched,delete a.dataset.loaderPending,it()};a.addEventListener("load",i,{once:!0}),a.addEventListener("error",i,{once:!0})}return n}function it(){if(typeof document>"u")return;const t=document.getElementById("tab-transition-loader");if(t){if(document.documentElement.getAttribute("data-reduced-motion")==="1"){We=!1,Ot(),t.classList.remove("is-active","is-leaving");return}if(!t.classList.contains("is-active")){We&&Zn();return}we&&(clearTimeout(we),we=null),we=setTimeout(()=>{if(we=null,at>0||!Zn())return;const n=Date.now()-js,a=Math.max(0,Cc-n);we=setTimeout(()=>{we=null,!(at>0||!Zn())&&Ja(t)},a)},24)}}function Ec(){if(e.screen==="student")return`student:${e.studentTab}:${e.courseJourneyCourseId||""}:${e.courseJourneyTab||"journey"}:${e.examLobbyId||""}`;if(e.screen==="teacher"){const t=e.teacherTab==="courses"&&e.courseSubTab==="editor"?`${e.courseEditingId||"new"}:${e.courseStudioView||"hub"}`:"",n=e.teacherTab==="exams"&&e.examStudio?`${e.examStudio.view||"list"}:${e.examStudio.step||1}`:"",a=e.teacherTab==="students"&&e.accountsStudio?`${e.accountsStudio.view||"main"}:${e.accountsStudio.tab||"students"}`:"";return`teacher:${e.teacherTab}:${a}:${t}:${n}`}return e.screen||""}function qs(t={}){Fs();const n=Os();if(!n)return;if(document.documentElement.getAttribute("data-reduced-motion")==="1"){We=!1,Ot(),n.classList.remove("is-active","is-leaving");return}const a=t&&t.mode==="button"?"button":"tab";if(n.setAttribute("data-loader-mode",a),n.classList.contains("is-active")&&!n.classList.contains("is-leaving")){we&&(clearTimeout(we),we=null),nt&&(clearTimeout(nt),nt=null),nt=setTimeout(()=>{Ja(n)},Us),it();return}Ot(),n.classList.remove("is-active","is-leaving"),We=!0,un=setTimeout(()=>{if(un=null,!!We){if(document.documentElement.getAttribute("data-reduced-motion")==="1"){We=!1,Ot(),n.classList.remove("is-active","is-leaving");return}if(at===0&&Zn()){We=!1,Ot();return}We=!1,n.classList.remove("is-leaving"),n.classList.add("is-active"),js=Date.now(),it()}},$c),nt=setTimeout(()=>{Ja(n)},Us)}let Xn=!1;function hn(t,{push:n=!1}={}){try{if(!k.history||typeof k.history.pushState!="function")return;const a=k.history.state&&typeof k.history.state=="object"?k.history.state:{},i=`${k.location.pathname||"/lop-hoc/"}${k.location.search||""}`;if(t==="login"){if(a.portalView==="login")return;n?(k.history.pushState({...a,portalView:"login"},"",i),Xn=!0):k.history.replaceState({...a,portalView:"login"},"",i)}else{const s=t==="welcome"?"welcome":"portal";if(a.portalView===s)return;k.history.replaceState({...a,portalView:s},"",i)}}catch{}}function Za(){e.screen="login",e.loginError="",e.socialFlow=null,hn("login",{push:!0}),I()}function Xa({fromPopstate:t=!1}={}){if(ie(),e.screen="welcome",e.loginError="",e.socialFlow=null,!t&&Xn&&k.history.state?.portalView==="login"){Xn=!1,I();try{k.history.back()}catch{}return}t||hn("welcome",{push:!1}),I()}function I(){Ia();const t=document.getElementById("app");if(!t)return;(e.screen==="student"||e.screen==="teacher"||e.screen==="exam")&&(!e.sessionToken||!e.currentUser||!e.data)&&(e.screen="welcome"),e.screen==="teacher"&&e.currentUser?.role!=="teacher"&&(e.screen=e.currentUser?"student":"welcome");const n=!!(e.currentUser?.role==="teacher"&&e.studentTab==="exams"&&e.examLobbyId);e.screen==="student"&&e.currentUser?.role==="teacher"&&!e.previewingAsStudent&&!n&&(e.screen="teacher"),e.screen==="exam"&&!e.activeExam&&(e.screen=e.currentUser?.role==="teacher"?"teacher":"student"),e.screen==="teacher"&&e.currentUser?.role==="teacher"&&!si()&&da().then(l=>{l&&e.screen==="teacher"&&I()}).catch(l=>{U(l?.message||"Không thể tải công cụ quản trị giáo viên.","error")}),mt(Kt()),Wa=null;let a="";e.screen==="welcome"?a=tc():e.screen==="login"?a=ac():e.screen==="exam"?a=vc()+yc():e.screen==="teacher"?a=wc():a=uc();const i=Ds,s=Ec();Ds=s;const r=pn||!!(i&&i!==s&&(e.screen==="student"||e.screen==="teacher"));pn=!1,Ii(),t.setAttribute("translate","no"),t.classList.add("notranslate"),t.innerHTML=a,ys(Wa),Fs(),Os(),Tc(),e.screen==="teacher"&&e.currentUser?.role==="teacher"&&(e.teacherTab==="exams"&&e.examStudio?.view==="wizard"||document.getElementById("acc-excel-file-input"))&&ua().catch(()=>{}),ec(),i&&i!==s&&e.screen==="teacher"&&e.teacherTab==="exams"&&De(),r?qs({mode:"tab"}):it()}function Tc(){document.querySelectorAll("#brand-home-btn, #mobile-brand-btn").forEach(o=>{o.onclick=()=>{e.screen==="welcome"||e.screen==="login"?Xa():e.screen==="teacher"?(e.teacherTab="students",Z(),I()):e.screen==="student"?vt("home"):e.screen==="exam"&&e.activeExam?.result&&(e.activeExam=null,e.currentUser?.role==="teacher"&&!e.previewingAsStudent?(e.screen="teacher",Z(),I()):vt("home"))}}),document.querySelectorAll("[data-open-settings]").forEach(o=>{o.onclick=()=>{const p=o.getAttribute("data-open-settings");Qe(p&&p!=="1"&&p!=="menu"?p:null)}}),document.querySelectorAll("[data-toggle-color-mode]").forEach(o=>{o.onclick=()=>{const p=oe().colorMode==="dark"?"light":"dark";Ce({colorMode:p}),I(),U(p==="dark"?"Đã bật giao diện Nền tối dịu mắt.":"Đã chuyển về giao diện Nền sáng.","info")}});const t=document.getElementById("btn-toggle-sidebar");t&&(t.onclick=()=>{e.sidebarExpanded=!e.sidebarExpanded,Ce({sidebarDefaultExpanded:e.sidebarExpanded}),I()}),document.querySelectorAll("[data-shome-goto]").forEach(o=>{o.onclick=()=>{const p=o.getAttribute("data-shome-goto");p&&vt(p)}}),document.querySelectorAll("[data-outside-theme]").forEach(o=>{o.onclick=()=>{const p=o.getAttribute("data-outside-theme");be(p)&&ui(p)}}),["btn-top-login","btn-hero-start"].forEach(o=>{const p=document.getElementById(o);p&&(p.onclick=()=>{Za()})});const n=document.getElementById("btn-back-welcome");n&&(n.onclick=()=>{Xa()});const a=document.getElementById("btn-login-google");a&&(a.onclick=()=>{e.loginSubmitting||Ta()});const i=document.getElementById("btn-glogin-switch-email");i&&(i.onclick=()=>{e.loginSubmitting||e.socialFlow?.loading||Ta()});const s=Array.from(document.querySelectorAll(".glogin-code-cell"));if(s.length>0&&e.socialFlow?.step==="not_enrolled"){(!Array.isArray(e.socialFlow.codeChars)||e.socialFlow.codeChars.length!==10)&&(e.socialFlow.codeChars=Array(10).fill(""));const o=(p,v=0)=>{const $=String(p||"").replace(/[^A-Za-z0-9]/g,"").toUpperCase();if(!$)return;const N=$.length>=6||String(p||"").includes("-")?0:v,W=e.socialFlow.codeChars;for(let X=0;X<$.length&&N+X<s.length;X+=1){const ee=$[X];W[N+X]=ee,s[N+X].value=ee}e.socialFlow.error="",e.socialFlow.errorField="";const K=document.getElementById("login-error-box");K&&K.remove(),s.forEach(X=>X.classList.remove("is-error"));const J=document.getElementById("glogin-student-name");if(N+$.length>=s.length&&J&&!String(J.value||"").trim())J.focus();else{const X=Math.min(N+$.length,s.length-1);s[X]?.focus(),s[X]?.select?.()}};s.forEach((p,v)=>{p.onfocus=()=>{try{p.select()}catch{}},p.oninput=$=>{const W=String($.target.value||"").replace(/[^A-Za-z0-9]/g,"").toUpperCase();if(W.length>1){o(W,v);return}const K=W.slice(0,1);$.target.value=K,e.socialFlow&&Array.isArray(e.socialFlow.codeChars)&&(e.socialFlow.codeChars[v]=K,e.socialFlow.error="",e.socialFlow.errorField="");const J=document.getElementById("login-error-box");if(J&&J.remove(),s.forEach(X=>X.classList.remove("is-error")),K&&v<s.length-1)s[v+1].focus();else if(K&&v===s.length-1){const X=document.getElementById("glogin-student-name");X&&!String(X.value||"").trim()&&X.focus()}},p.onkeydown=$=>{$.key==="Backspace"?p.value?(p.value="",e.socialFlow?.codeChars&&(e.socialFlow.codeChars[v]=""),$.preventDefault()):v>0&&(s[v-1].value="",e.socialFlow?.codeChars&&(e.socialFlow.codeChars[v-1]=""),s[v-1].focus(),$.preventDefault()):$.key==="ArrowLeft"&&v>0?($.preventDefault(),s[v-1].focus()):$.key==="ArrowRight"&&v<s.length-1?($.preventDefault(),s[v+1].focus()):$.key==="Enter"&&($.preventDefault(),Aa())},p.onpaste=$=>{$.preventDefault();const N=($.clipboardData||k.clipboardData)?.getData("text")||"";o(N,v)}})}const r=document.getElementById("glogin-student-name");r&&e.socialFlow?.step==="not_enrolled"&&(r.oninput=o=>{if(e.socialFlow){if(e.socialFlow.studentFullName=String(o.target.value||""),e.socialFlow.errorField==="name"){e.socialFlow.error="",e.socialFlow.errorField="";const p=document.getElementById("login-error-box");p&&p.remove()}r.classList.remove("is-error")}},r.onkeydown=o=>{o.key==="Enter"&&(o.preventDefault(),Aa())});const l=document.getElementById("btn-glogin-submit-join");l&&(l.onclick=()=>Aa());const m=document.getElementById("btn-glogin-check-status");m&&(m.onclick=()=>lo());const d=document.getElementById("btn-glogin-use-other");d&&(d.onclick=()=>{e.loginSubmitting||e.socialFlow?.loading||(e.socialFlow=null,e.loginError="",Ta())});const u=document.getElementById("btn-register-help");u&&(u.onclick=o=>{o&&o.preventDefault(),Vs()}),document.querySelectorAll("[data-nav-tab]").forEach(o=>{o.onclick=()=>vt(o.getAttribute("data-nav-tab"))}),document.querySelectorAll("[data-nav-html-apps]").forEach(o=>{o.onclick=()=>{e.materialFilter="Ứng dụng HTML",e.materialSearch="",vt("materials")}}),document.querySelectorAll("[data-exam-filter]").forEach(o=>{o.onclick=()=>{e.examFilter=o.getAttribute("data-exam-filter")||"all",I()}});const h=document.getElementById("mobile-exam-filter-select");h&&(h.onchange=o=>{e.examFilter=o.target.value||"all",I()}),document.querySelectorAll("[data-mat-cat]").forEach(o=>{o.onclick=()=>{e.materialFilter=o.getAttribute("data-mat-cat"),I()}});const f=document.getElementById("mobile-mat-filter-select");f&&(f.onchange=o=>{e.materialFilter=o.target.value||"Tất cả",I()});const y=document.getElementById("material-search-input");y&&(y.oninput=o=>{e.materialSearch=o.target.value;const p=document.getElementById("materials-list-container");p&&(p.innerHTML=ws(),p.querySelectorAll("[data-view-material]").forEach(v=>{v.onclick=()=>Ka(v.getAttribute("data-view-material"))}))}),document.querySelectorAll("[data-view-material]").forEach(o=>{o.onclick=()=>Ka(o.getAttribute("data-view-material"))}),document.querySelectorAll("[data-open-course]").forEach(o=>{o.onclick=p=>{p&&p.target&&p.target.closest&&p.target.closest("[data-delete-course]")||(p&&p.stopPropagation&&p.stopPropagation(),Sc(o.getAttribute("data-open-course")))}}),document.querySelectorAll("[data-speak-daily-spark]").forEach(o=>{o.onclick=()=>{const p=fa.length,v=((e.dailySparkIndex||0)%p+p)%p,$=fa[v];$&&Bt(`${$.phrase}. ${$.example}`)}}),document.querySelectorAll("[data-next-daily-spark]").forEach(o=>{o.onclick=()=>{const p=k.scrollY;e.dailySparkIndex=((e.dailySparkIndex||0)+1)%fa.length,I(),k.scrollTo(0,p)}}),document.querySelectorAll("[data-daily-quiz-choice]").forEach(o=>{o.onclick=()=>{if(e.dailyQuizSelected!==null&&e.dailyQuizSelected!==void 0)return;const p=ga.length,v=((e.dailyQuizIndex||0)%p+p)%p,$=ga[v],N=parseInt(o.getAttribute("data-daily-quiz-choice"),10);if(!$||Number.isNaN(N))return;const W=k.scrollY;e.dailyQuizSelected=N,N===$.answerIndex?(e.dailyQuizBonusXp=(e.dailyQuizBonusXp||0)+20,I(),k.scrollTo(0,W),U("Tuyệt vời! Em nhận thêm +20 XP từ Đố vui 10 giây 🎉","success")):(I(),k.scrollTo(0,W),U("Cố lên nhé! Xem gợi ý để nhớ ngay cụm từ này ✨","info"))}}),document.querySelectorAll("[data-next-daily-quiz]").forEach(o=>{o.onclick=()=>{const p=k.scrollY;e.dailyQuizIndex=((e.dailyQuizIndex||0)+1)%ga.length,e.dailyQuizSelected=null,I(),k.scrollTo(0,p)}}),document.querySelectorAll("[data-open-reminder-exam]").forEach(o=>{o.onclick=()=>{const p=o.getAttribute("data-reminder-id"),v=o.getAttribute("data-open-reminder-exam");p&&ps(p),v?Ht(v,"info"):I()}}),document.querySelectorAll("[data-dismiss-exam-reminder]").forEach(o=>{o.onclick=()=>{const p=o.getAttribute("data-dismiss-exam-reminder");p&&ps(p),I()}}),document.querySelectorAll("[data-open-exam]").forEach(o=>{o.onclick=()=>Ht(o.getAttribute("data-open-exam"),"info")});const b=document.getElementById("btn-back-exam-list");b&&(b.onclick=()=>{if(e.examLobbyId=null,e.examLobbyView="info",e.currentUser?.role==="teacher"&&!e.previewingAsStudent){e.screen="teacher",e.teacherTab="exams",Z(),I(),De();return}Z(),I()});const x=document.getElementById("btn-begin-exam");x&&(x.onclick=()=>Jn(x.getAttribute("data-exam-id"))),document.querySelectorAll("[data-lobby-view]").forEach(o=>{o.onclick=()=>{const p=o.getAttribute("data-lobby-view");e.examLobbyView=e.examLobbyView===p?"info":p,Z(),I()}}),document.querySelectorAll("[data-start-exam]").forEach(o=>{o.onclick=()=>Jn(o.getAttribute("data-start-exam"))});const E=()=>{const p=(e.data?.exams||[]).find(W=>W.id===e.activeExam?.examId)?.questions?.length||0,v=cn(e.activeExam),$=document.getElementById("btn-toggle-qmap");$&&($.textContent=`Câu ${v}/${p}`);const N=document.getElementById("qmap-answered-count");N&&(N.textContent=String(v))};document.querySelectorAll("[data-pick-q]").forEach(o=>{o.onclick=()=>{if(!e.activeExam||e.activeExam.result)return;const p=parseInt(o.getAttribute("data-pick-q"),10),v=o.getAttribute("data-display-idx"),$=v!==null?parseInt(v,10):p,N=o.getAttribute("data-pick-opt");if(Number.isNaN(p)||!N)return;e.activeExam.answers[p]=N,Z();const W=o.closest(".exam-q-card");W&&W.querySelectorAll("[data-pick-q]").forEach(J=>{J.classList.toggle("is-selected",J===o)}),E();const K=document.querySelector(`[data-qmap-orig="${p}"]`);if(K&&!e.activeExam.flagged?.[p]&&K.classList.add("answered"),oe().examAutoAdvance){const J=document.getElementById(`q-card-${$+1}`);J&&setTimeout(()=>J.scrollIntoView({behavior:"smooth",block:"center"}),110)}}}),document.querySelectorAll("[data-pick-tfg-q]").forEach(o=>{o.onclick=()=>{if(!e.activeExam||e.activeExam.result)return;const p=parseInt(o.getAttribute("data-pick-tfg-q"),10),v=String(o.getAttribute("data-pick-tfg-key")||"").trim().toLowerCase(),$=String(o.getAttribute("data-pick-tfg-val")||"").trim().toUpperCase();if(Number.isNaN(p)||!v||$!=="TRUE"&&$!=="FALSE")return;const N=e.activeExam.answers[p],W=N&&typeof N=="object"?{...N}:{};W[v]=$,e.activeExam.answers[p]=W,Z();const K=o.closest(".exam-tfg-row");K&&K.querySelectorAll("[data-pick-tfg-q]").forEach(ke=>{ke.classList.toggle("is-selected",ke===o)});const X=(e.data?.exams||[]).find(ke=>ke.id===e.activeExam?.examId)?.questions?.[p],ee=on(X,W),re=document.querySelector(`[data-tfg-progress="${p}"]`);re&&(re.textContent=`${ee.answered}/${ee.total} ý`),E();const Y=document.querySelector(`[data-qmap-orig="${p}"]`);Y&&!e.activeExam.flagged?.[p]&&(Y.classList.toggle("answered",ee.complete),Y.classList.toggle("is-partial",ee.partial))}}),document.querySelectorAll("[data-fill-q]").forEach(o=>{o.oninput=p=>{if(!e.activeExam||e.activeExam.result)return;const v=parseInt(o.getAttribute("data-fill-q"),10);if(Number.isNaN(v))return;const $=String(p.target.value||"");$.trim()?e.activeExam.answers[v]=$:delete e.activeExam.answers[v],Z(),E();const N=document.querySelector(`[data-qmap-orig="${v}"]`);N&&!e.activeExam.flagged?.[v]&&N.classList.toggle("answered",!!$.trim())}}),document.querySelectorAll("[data-flag-q]").forEach(o=>{o.onclick=()=>{if(!e.activeExam||e.activeExam.result)return;const p=parseInt(o.getAttribute("data-flag-q"),10);if(Number.isNaN(p))return;const v=!e.activeExam.flagged[p];e.activeExam.flagged[p]=v,Z(),o.className=`inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 min-h-[36px] rounded-lg text-xs font-bold shrink-0 cursor-pointer transition-colors ${v?"bg-amber-100 text-amber-900 border border-amber-300":"text-ink-muted hover:bg-slate-100"}`;const $=o.querySelector("span");$&&($.textContent=v?"Đã đánh dấu":"Đánh dấu");const N=document.querySelector(`[data-qmap-orig="${p}"]`);if(N){N.classList.toggle("flagged",v);const K=(e.data?.exams||[]).find(J=>J.id===e.activeExam?.examId)?.questions?.[p];if(String(K?.type||"mcq").toLowerCase()==="tf_group"){const J=on(K,e.activeExam.answers?.[p]);N.classList.toggle("answered",!v&&J.complete),N.classList.toggle("is-partial",!v&&J.partial)}else{const J=String(e.activeExam.answers?.[p]??"").trim()!=="";N.classList.toggle("answered",!v&&J)}}}});const _=document.getElementById("btn-toggle-qmap");_&&(_.onclick=()=>{e.examShowQMap=!e.examShowQMap,I()}),["exam-qmap-backdrop","btn-close-qmap"].forEach(o=>{const p=document.getElementById(o);p&&(p.onclick=()=>{e.examShowQMap&&(e.examShowQMap=!1,I())})}),document.querySelectorAll("[data-jump-q]").forEach(o=>{o.onclick=()=>{const p=o.getAttribute("data-jump-q");k.innerWidth<768&&e.examShowQMap&&(e.examShowQMap=!1,I());const v=document.getElementById(`q-card-${p}`);v&&v.scrollIntoView({behavior:"smooth",block:"start"})}});const D=document.getElementById("btn-submit-exam");D&&(D.onclick=()=>{const o=e.activeExam,v=(e.data?.exams||[]).find(N=>N.id===o?.examId)?.questions?.length||0,$=cn(o);if(oe().examConfirmSubmit&&v>0&&$<v){const N=v-$;Ae({title:"Xác nhận nộp bài",message:`Bạn mới trả lời ${$}/${v} câu (còn ${N} câu chưa chọn). Bạn có chắc chắn muốn nộp bài ngay không?`,confirmLabel:"Nộp bài ngay",cancelLabel:"Làm tiếp",danger:!1,onConfirm:()=>dn(!1)});return}dn(!1)});const L=document.getElementById("btn-cancel-lab-autologout");L&&(L.onclick=()=>{ht(),e.activeExam&&(e.activeExam.labAutoLogoutCancelled=!0);const o=document.getElementById("lab-autologout-banner");o&&o.remove(),U("Đã hủy tự động đăng xuất.","info")});const M=()=>{ht(),ft(),e.activeExam?.timerId&&clearInterval(e.activeExam.timerId),pt();try{document.fullscreenElement&&typeof document.exitFullscreen=="function"&&Promise.resolve(document.exitFullscreen()).catch(()=>{})}catch{}e.activeExam=null,e.examShowQMap=!1},B=()=>{M(),e.currentUser?.role==="teacher"&&!e.previewingAsStudent?(e.screen="teacher",Z(),I()):vt("exams")},g=document.getElementById("btn-exit-exam");g&&(g.onclick=()=>{if(e.activeExam&&!e.activeExam.result){Ae({title:"Thoát khỏi phòng thi?",message:"Em chưa nộp bài làm hiện tại. Nếu thoát ra ngoài, đáp án đang chọn có thể chưa được ghi nhận.",confirmLabel:"Thoát phòng thi",danger:!0,onConfirm:B});return}B()});const S=()=>{M(),e.currentUser?.role==="teacher"&&!e.previewingAsStudent?(e.screen="teacher",Z(),I()):vt("home")},T=o=>{if(M(),e.currentUser?.role==="teacher"){e.screen="teacher",e.teacherTab="grades",e.teacherGradeExamFilter=o||"all",Z(),I();return}e.screen="student",Ht(o,"leaderboard")},C=document.getElementById("btn-exam-back-dash");C&&(C.onclick=S),document.querySelectorAll("[data-eresult-home]").forEach(o=>{o.onclick=S});const A=document.getElementById("btn-result-to-leaderboard");A&&(A.onclick=()=>T(A.getAttribute("data-exam-id"))),document.querySelectorAll("[data-eresult-lb]").forEach(o=>{o.onclick=()=>T(o.getAttribute("data-eresult-lb"))});const F=document.getElementById("btn-eresult-view-answers");F&&(F.onclick=()=>{e.activeExam&&(e.activeExam.resultView="answers",e.activeExam.resultMenuOpen=!1,Z(),I(),k.scrollTo({top:0,behavior:"instant"}))});const V=document.getElementById("btn-eresult-back-summary");V&&(V.onclick=()=>{e.activeExam&&(e.activeExam.resultView="summary",e.activeExam.resultMenuOpen=!1,Z(),I(),k.scrollTo({top:0,behavior:"instant"}))});const G=document.getElementById("btn-eresult-mobile-menu");if(G&&(G.onclick=o=>{o.stopPropagation(),e.activeExam&&(e.activeExam.resultMenuOpen=!e.activeExam.resultMenuOpen,I())}),e._eresultOutsideClick&&(document.removeEventListener("click",e._eresultOutsideClick),e._eresultOutsideClick=null),e.activeExam?.resultMenuOpen){const o=p=>{const v=document.getElementById("eresult-mobile-dropdown"),$=document.getElementById("btn-eresult-mobile-menu");v&&v.contains(p.target)||$&&$.contains(p.target)||(document.removeEventListener("click",o),e._eresultOutsideClick=null,e.activeExam?.resultMenuOpen&&(e.activeExam.resultMenuOpen=!1,I()))};e._eresultOutsideClick=o,setTimeout(()=>{e._eresultOutsideClick===o&&document.addEventListener("click",o)},0)}const q=document.getElementById("btn-play-exam-tts");q&&(q.onclick=()=>{const o=(e.data?.exams||[]).find(p=>p.id===e.activeExam?.examId);o?.ttsAudioScript&&Bt(o.ttsAudioScript)});const j=document.getElementById("btn-stop-exam-tts");j&&(j.onclick=pt),document.querySelectorAll("[data-teacher-tab]").forEach(o=>{o.onclick=()=>{pn=!0,ae=null,dt=null,e.teacherTab=o.getAttribute("data-teacher-tab"),e.courseJourneyCourseId=null,e.courseJourneyPreviewMode=!1,Z(),I()}}),e.screen==="teacher"&&e.teacherTab==="students"&&k.MS_MAI_ACCOUNTS_STUDIO&&typeof k.MS_MAI_ACCOUNTS_STUDIO.bind=="function"&&k.MS_MAI_ACCOUNTS_STUDIO.bind(Ts()),e.screen==="teacher"&&e.teacherTab==="publicHtml"&&k.MS_MAI_PUBLIC_HTML_STUDIO&&typeof k.MS_MAI_PUBLIC_HTML_STUDIO.bindEvents=="function"&&k.MS_MAI_PUBLIC_HTML_STUDIO.bindEvents(Ls()),e.screen==="teacher"&&e.teacherTab==="analytics"&&k.MS_MAI_ANALYTICS_STUDIO&&typeof k.MS_MAI_ANALYTICS_STUDIO.bind=="function"&&k.MS_MAI_ANALYTICS_STUDIO.bind(Bs()),e.screen==="teacher"&&e.teacherTab==="collections"&&k.MS_MAI_COLLECTIONS_STUDIO&&typeof k.MS_MAI_COLLECTIONS_STUDIO.bind=="function"&&k.MS_MAI_COLLECTIONS_STUDIO.bind(Ns());const H=document.getElementById("mat-file-input"),O=document.getElementById("mat-title-input"),P=document.getElementById("mat-cat-input"),R=document.getElementById("mat-web-url-input"),z=document.getElementById("mat-web-url-error"),ne=document.getElementById("mat-drive-url-input"),Q=document.getElementById("mat-drive-url-error"),se=document.getElementById("mat-submit-error"),te=document.getElementById("mat-submit-btn"),de=()=>{te&&(te.disabled=!Pa())},ue=o=>{e.materialStepError=o,se&&(se.textContent=o,se.classList.toggle("hidden",!o)),o&&U(o,"error")},st=async o=>{if(!o)return;const p=ve(o.name);if(!bo.has(p)){e.materialStepError="Định dạng file chưa hỗ trợ. Vui lòng chọn PDF, Word, Video MP4, MP3, Ảnh, HTML hoặc ZIP.",e.materialUploadStep===2&&e.materialUploadMode==="file"&&(me=o,ae={error:e.materialStepError,fileName:o.name}),I(),U(e.materialStepError,"error");return}if(o.size<=0){e.materialStepError="Tệp đang trống (0 byte). Vui lòng chọn tệp khác.",I(),U(e.materialStepError,"error");return}const v=p===".html"||p===".htm"||p===".zip";if(!v&&o.size>_i){e.materialStepError=`Tệp "${o.name}" (${Ne(o.size)}) vượt quá giới hạn 15 MB. Hãy chọn tệp nhỏ hơn hoặc dùng Link Google Drive.`,e.materialUploadStep===2&&e.materialUploadMode==="file"&&(me=o,ae={error:e.materialStepError,fileName:o.name}),I(),U(e.materialStepError,"error");return}if(e.materialStepError="",me=o,ae=null,je=null,e.materialUploadMode="file",e.materialUploadStep=2,e.materialTitle=Ni(o.name),e.materialCategory=Ui("file",o.name),p===".html"||p===".htm"){const $=o,N=(async()=>{try{const W=await Ha($);if(me!==$)return;ae=W}catch(W){if(me!==$)return;const K=W?.message||"Không thể đọc tệp HTML.";ae={error:K,fileName:$.name},U(K,"error")}})();dt=N,await N,me===$&&I();return}if(I(),v){const $=o;dt=(async()=>{try{const N=await Oa($);if(me!==$)return;ae=N}catch(N){if(me!==$)return;const W=N?.message||"Không thể đọc gói ứng dụng HTML.";ae={error:W,fileName:$.name},U(W,"error")}finally{if(me===$&&e.teacherTab==="materials"&&e.materialUploadMode==="file"&&e.materialUploadStep===2){const N=document.getElementById("mat-title-input"),W=document.getElementById("mat-cat-input"),K=document.getElementById("mat-text-input");N&&(e.materialTitle=N.value),W&&W.value&&(e.materialCategory=W.value),K&&(e.materialNotes=K.value);const J=document.activeElement?.id||"",X=document.activeElement?.selectionStart,ee=document.activeElement?.selectionEnd;if(I(),J){const re=document.getElementById(J);if(re&&typeof re.focus=="function"&&(re.focus(),typeof X=="number"&&typeof re.setSelectionRange=="function"))try{re.setSelectionRange(X,ee??X)}catch{}}}}})()}},yt=()=>{const o=document.getElementById("mat-file-input");o&&(o.value="",o.click())},xt=document.getElementById("btn-mat-choose-file");xt&&(xt.onclick=yt);const Ge=document.getElementById("btn-mat-change-file");Ge&&(Ge.onclick=yt);const ze=document.getElementById("btn-mat-choose-weblink");ze&&(ze.onclick=()=>{Fe(),e.materialUploadMode="weblink",e.materialUploadStep=2,e.materialCategory="Link web",I(),setTimeout(()=>document.getElementById("mat-web-url-input")?.focus(),0)});const Ke=document.getElementById("btn-mat-choose-drive");Ke&&(Ke.onclick=()=>{Fe(),e.materialUploadMode="drive",e.materialUploadStep=2,e.materialCategory="Tài liệu",I(),setTimeout(()=>document.getElementById("mat-drive-url-input")?.focus(),0)});const rt=document.getElementById("btn-mat-switch-source");rt&&(rt.onclick=()=>{Fe(),I()});const gn=document.getElementById("btn-mat-cancel-wizard");gn&&(gn.onclick=()=>{Fe(),I()}),H&&(H.onchange=()=>{const o=H.files?.[0]||null;o&&st(o)}),document.querySelectorAll("[data-mat-dropzone]").forEach(o=>{o.addEventListener("dragenter",p=>{p.preventDefault(),o.classList.add("is-dragover")}),o.addEventListener("dragover",p=>{p.preventDefault(),o.classList.add("is-dragover")}),o.addEventListener("dragleave",p=>{o.contains(p.relatedTarget)||o.classList.remove("is-dragover")}),o.addEventListener("drop",p=>{p.preventDefault(),o.classList.remove("is-dragover");const v=p.dataTransfer?.files?.[0]||null;v&&st(v)})});const Qn=async()=>{const o=et(e.materialWebUrl);if(!o.valid){z&&(z.textContent=o.error,z.classList.remove("hidden")),U(o.error,"warning"),R?.focus();return}const p=++ut,v=Fn(o.url),$=!!v||!On(o.url);e.materialWebUrl=o.url,e.materialWebConfirmed=!0,e.materialWebPreview=null,e.materialWebPreviewLoading=!0,e.materialWebForceIframe=!1,e.materialStepError="",String(e.materialTitle||"").trim()||(e.materialTitle=o.host),I(),setTimeout(()=>{const N=document.getElementById("mat-title-input");N&&N.focus()},0);try{const N=await fetch("/api/link-preview",{method:"POST",headers:ye({"Content-Type":"application/json"}),body:JSON.stringify({url:o.url})}),W=await N.json().catch(()=>null);if(p!==ut||!e.materialWebConfirmed)return;if(N.ok&&W&&W.ok){e.materialWebPreview=W;const K=String(W.title||"").trim(),J=String(e.materialTitle||"").trim();K&&(!J||J===o.host)&&(e.materialTitle=K)}else e.materialWebPreview={ok:!0,url:o.url,embedUrl:v,host:o.host,siteName:Yt(o.host),title:"",description:"",image:"",favicon:`https://www.google.com/s2/favicons?domain=${encodeURIComponent(o.host)}&sz=64`,embeddable:$}}catch{if(p!==ut||!e.materialWebConfirmed)return;e.materialWebPreview={ok:!0,url:o.url,embedUrl:v,host:o.host,siteName:Yt(o.host),title:"",description:"",image:"",favicon:`https://www.google.com/s2/favicons?domain=${encodeURIComponent(o.host)}&sz=64`,embeddable:$}}finally{p===ut&&e.materialWebConfirmed&&(e.materialWebPreviewLoading=!1,I())}};R&&(R.oninput=o=>{e.materialWebUrl=o.target.value,e.materialWebConfirmed=!1,e.materialWebPreview=null,e.materialWebPreviewLoading=!1,e.materialWebForceIframe=!1,ut+=1,e.materialStepError="";const p=o.target.value.trim(),v=et(p);if(z){const $=!!p&&!v.valid;z.textContent=$?v.error:"",z.classList.toggle("hidden",!$)}de()},R.onkeydown=o=>{o.key==="Enter"&&(o.preventDefault(),Qn())});const Ft=document.getElementById("btn-mat-confirm-weblink");Ft&&(Ft.onclick=Qn);const Yn=document.getElementById("btn-mat-edit-weblink");Yn&&(Yn.onclick=()=>{e.materialWebConfirmed=!1,e.materialWebPreview=null,e.materialWebPreviewLoading=!1,e.materialWebForceIframe=!1,ut+=1,I(),setTimeout(()=>document.getElementById("mat-web-url-input")?.focus(),0)});const ea=document.getElementById("btn-mat-try-embed-weblink");ea&&(ea.onclick=()=>{e.materialWebForceIframe=!0,I()});const bn=document.getElementById("btn-mat-hide-embed-weblink");bn&&(bn.onclick=()=>{e.materialWebForceIframe=!1,I()});const ta=()=>{const o=_t(e.materialDriveUrl);if(!o.valid){Q&&(Q.textContent=o.error,Q.classList.remove("hidden")),U(o.error,"warning"),ne?.focus();return}e.materialDriveUrl=o.url,e.materialDriveConfirmed=!0,e.materialStepError="",I(),setTimeout(()=>{const p=document.getElementById("mat-title-input");p&&!p.value.trim()&&p.focus()},0)};ne&&(ne.oninput=o=>{e.materialDriveUrl=o.target.value,e.materialDriveConfirmed=!1,e.materialStepError="";const p=o.target.value.trim(),v=_t(p);if(Q){const $=!!p&&!v.valid;Q.textContent=$?v.error:"",Q.classList.toggle("hidden",!$)}de()},ne.onkeydown=o=>{o.key==="Enter"&&(o.preventDefault(),ta())});const na=document.getElementById("btn-mat-confirm-drive");na&&(na.onclick=ta);const wt=document.getElementById("btn-mat-edit-drive");wt&&(wt.onclick=()=>{e.materialDriveConfirmed=!1,I(),setTimeout(()=>document.getElementById("mat-drive-url-input")?.focus(),0)}),O&&(O.oninput=o=>{e.materialTitle=o.target.value,e.materialStepError="",de()}),P&&(P.onchange=o=>{e.materialCategory=o.target.value||"Tài liệu"}),document.querySelectorAll("[data-mat-class-pick]").forEach(o=>{o.onclick=()=>{const p=o.getAttribute("data-mat-class-pick");if(p==="ALL")e.materialSelectedClasses=[];else{const v=Array.isArray(e.materialSelectedClasses)?[...e.materialSelectedClasses]:[],$=v.indexOf(p);$>=0?v.splice($,1):v.push(p),e.materialSelectedClasses=v}I()}}),document.querySelectorAll("[data-mat-group-pick]").forEach(o=>{o.onclick=()=>{const p=o.getAttribute("data-mat-group-pick");if(!p)return;const{groups:v}=ds(),$=v.find(K=>K.id===p);if(!$||!$.classes.length)return;const N=Array.isArray(e.materialSelectedClasses)?[...e.materialSelectedClasses]:[];if($.classes.every(K=>N.includes(K))){const K=new Set($.classes);e.materialSelectedClasses=N.filter(J=>!K.has(J))}else{const K=new Set(N);$.classes.forEach(J=>K.add(J)),e.materialSelectedClasses=Array.from(K)}I()}});const qt=document.getElementById("btn-mat-toggle-notes");qt&&(qt.onclick=()=>{e.materialShowNotes=!e.materialShowNotes,qt.setAttribute("aria-expanded",e.materialShowNotes?"true":"false"),qt.textContent=e.materialShowNotes?"− Ẩn ghi chú bổ sung":"+ Thêm ghi chú hoặc link (không bắt buộc)";const o=document.getElementById("mat-notes-collapse");o&&(o.classList.toggle("hidden",!e.materialShowNotes),e.materialShowNotes?o.classList.add("mt-2"):o.classList.remove("mt-2")),e.materialShowNotes&&document.getElementById("mat-text-input")?.focus()});const Le=document.getElementById("mat-text-input");Le&&(Le.oninput=o=>{e.materialNotes=o.target.value});const vn=document.getElementById("teacher-upload-material-form");vn&&(vn.onsubmit=async o=>{if(o.preventDefault(),At)return;const p=String(document.getElementById("mat-title-input")?.value||e.materialTitle||"").trim(),v=document.getElementById("mat-cat-input")?.value||e.materialCategory||"Tài liệu",$=xo(),N=String(document.getElementById("mat-text-input")?.value||e.materialNotes||"").trim(),W=e.materialUploadMode;if(!p){ue("Vui lòng nhập tên tài liệu trước khi đăng."),document.getElementById("mat-title-input")?.focus();return}const K=(Y,ke)=>{je={text:Y,pct:ke};const ot=document.getElementById("mat-source-file-status"),ca=document.getElementById("mat-html-progress-bar");ot&&Y&&(ot.textContent=Y),ca&&(ca.style.width=`${Math.max(0,Math.min(100,ke))}%`)};let J=!1,X=null,ee="",re=null;if(W==="weblink"){const Y=et(document.getElementById("mat-web-url-input")?.value||e.materialWebUrl);if(!Y.valid){ue(Y.error),document.getElementById("mat-web-url-input")?.focus();return}re=Y}else if(W==="drive"){const Y=_t(document.getElementById("mat-drive-url-input")?.value||e.materialDriveUrl);if(!Y.valid){ue(Y.error),document.getElementById("mat-drive-url-input")?.focus();return}ee=Y.url}else if(W==="file"){if(!me){ue("Chưa có tệp được chọn. Vui lòng chọn tệp từ máy.");return}const Y=ve(me.name);if(Y===".html"||Y===".htm"||Y===".zip"){if(J=!0,dt&&await dt,!ae||ae.error){ue(ae?.error||"Gói ứng dụng HTML không hợp lệ.");return}const ot=document.getElementById("mat-html-entry-select")?.value||ae.entryFile||"index.html";X={...ae,entryFile:ot}}else if(me.size>_i){ue("Tệp vượt quá giới hạn 15 MB. Vui lòng dùng Link Google Drive.");return}}else{ue("Vui lòng chọn cách đăng tài liệu.");return}if(At=!0,de(),te){const Y=te.querySelector("span");Y&&(Y.textContent="Đang đăng tài liệu...")}ue("");try{if(J&&X){const Se=`app-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`,$e=X.entryFile||"index.html",Vt=$e.split("/").filter(Boolean).map(St=>encodeURIComponent(St)).join("/")||"index.html",la=X.files.length;K(`Đang tải ứng dụng lên (0/${la} file)...`,12);try{await Fa(Se,X.files,(St,Bc,Ur,ni)=>{const Nc=ni>0?Math.max(15,Math.round(Ur/ni*100)):100;K(`Đang tải gói HTML (${Ur}/${ni} file · đợt ${St}/${Bc})...`,Nc)})}catch(St){throw Pt({appKey:Se}).catch(()=>{}),St}K("Đang lưu vào hệ thống...",100),e.data.materials=Array.isArray(e.data.materials)?e.data.materials:[];const ti=`mat-${Date.now()}`;if(e.data.materials.unshift({id:ti,title:p,category:v||"Ứng dụng HTML",targetClass:$,sourceType:W==="html"?"html":"file",fileType:X.kind==="zip"?"HTML_ZIP":"HTML",fileSize:Ne(X.totalBytes),uploadedAt:new Date().toISOString().slice(0,10),downloads:0,fileUrl:`/html-apps/${Se}/${Vt}`,appKey:Se,entryFile:$e,bundleFileCount:la,isHtmlApp:!0,previewText:N}),!await Ee(!0))throw e.data.materials=e.data.materials.filter(St=>St.id!==ti),Pt({appKey:Se}).catch(()=>{}),new Error("Không thể lưu dữ liệu tài liệu lên máy chủ. Vui lòng thử lại.");Fe(),I(),U("Đã đăng thành công!","success");return}if(W==="weblink"&&re){e.data.materials=Array.isArray(e.data.materials)?e.data.materials:[];const Se=`mat-${Date.now()}`,$e=e.materialWebPreview,Vt=Fn(re.url),la=$e?{title:String($e.title||"").slice(0,160),description:String($e.description||"").slice(0,240),image:String($e.image||"").slice(0,500),siteName:String($e.siteName||Yt(re.host)).slice(0,80),favicon:String($e.favicon||"").slice(0,300),host:String($e.host||re.host).slice(0,120),embeddable:!!$e.embeddable,embedUrl:String($e.embedUrl||"").slice(0,500)}:{host:re.host,siteName:Yt(re.host),embeddable:!!Vt||!On(re.url),embedUrl:Vt};if(e.data.materials.unshift({id:Se,title:p,category:v||"Link web",targetClass:$,sourceType:"weblink",fileType:"WEB",fileSize:re.host,uploadedAt:new Date().toISOString().slice(0,10),downloads:0,fileUrl:re.url,previewText:N,linkPreview:la}),!await Ee(!0))throw e.data.materials=e.data.materials.filter(Dr=>Dr.id!==Se),new Error("Không thể lưu dữ liệu link web lên máy chủ. Vui lòng thử lại.");Fe(),I(),U("Đã đăng link web thành công!","success");return}if(W==="drive"){e.data.materials=Array.isArray(e.data.materials)?e.data.materials:[];const Se=`mat-${Date.now()}`;if(e.data.materials.unshift({id:Se,title:p,category:v||"Tài liệu",targetClass:$,sourceType:"drive",fileType:"DRIVE",fileSize:"Google Drive",uploadedAt:new Date().toISOString().slice(0,10),downloads:0,fileUrl:ee,previewText:N}),!await Ee(!0))throw e.data.materials=e.data.materials.filter(Vt=>Vt.id!==Se),new Error("Không thể lưu dữ liệu tài liệu lên máy chủ. Vui lòng thử lại.");Fe(),I(),U("Đã đăng thành công!","success");return}const Y=me,ke=(Y.name.split(".").pop()||"FILE").toUpperCase(),ot=Ne(Y.size);K(`${ot} · Đang tải tệp lên máy chủ...`,55);const ca=await Pn(Y);K(`${ot} · Đã tải xong ✓`,100),e.data.materials=Array.isArray(e.data.materials)?e.data.materials:[];const _r=`mat-${Date.now()}`;if(e.data.materials.unshift({id:_r,title:p,category:v||Ui("file",Y.name),targetClass:$,sourceType:"file",fileType:ke,fileSize:ot,uploadedAt:new Date().toISOString().slice(0,10),downloads:0,fileUrl:ca.url,previewText:N}),!await Ee(!0))throw e.data.materials=e.data.materials.filter(Se=>Se.id!==_r),new Error("Không thể lưu dữ liệu tài liệu lên máy chủ. Vui lòng thử lại.");Fe(),I(),U("Đã đăng thành công!","success")}catch(Y){je=null,ue(`Không thể đăng tài liệu: ${Y?.message||"Lỗi kết nối máy chủ."}`)}finally{At=!1,de();const Y=document.getElementById("mat-submit-btn");if(Y){const ke=Y.querySelector("span");ke&&(ke.textContent="Đăng tài liệu cho học sinh"),Y.disabled=!Pa()}}});const yn=(o=document)=>{o.querySelectorAll("[data-view-material]").forEach(p=>{p.onclick=()=>Ka(p.getAttribute("data-view-material"))}),o.querySelectorAll("[data-del-material]").forEach(p=>{p.onclick=()=>{const v=p.getAttribute("data-del-material"),$=(e.data.materials||[]).find(W=>W.id===v),N=$?.title||v;Ae({title:"Xác nhận xóa tài liệu",message:`Bạn có chắc chắn muốn xóa tài liệu "${N}" không? Học sinh sẽ không còn xem được tài liệu này.`,confirmLabel:"Xóa tài liệu",cancelLabel:"Hủy",danger:!0,onConfirm:async()=>{if($&&Nt($))try{await Pt($)}catch(W){U(W.message||"Không thể xóa gói ứng dụng trên máy chủ.","error");return}Ro(v),e.data.materials=(e.data.materials||[]).filter(W=>W.id!==v),await Ee(),I(),U(`Đã xóa tài liệu "${N}".`,"info")}})}})},xn=document.getElementById("teacher-materials-list");xn&&yn(xn);const Gs=document.getElementById("teacher-mat-search-input");Gs&&(Gs.oninput=o=>{e.teacherMaterialSearch=o.target.value;const p=document.getElementById("teacher-materials-list");p&&(p.innerHTML=ks(e.data.materials||[],e.teacherMaterialSearch),yn(p))}),e.screen==="teacher"&&e.teacherTab==="exams"&&k.MS_MAI_EXAM_STUDIO&&typeof k.MS_MAI_EXAM_STUDIO.bind=="function"&&k.MS_MAI_EXAM_STUDIO.bind(Es());const zs=document.getElementById("tab-course-list");zs&&(zs.onclick=()=>{e.courseSubTab="list",e.courseFormError="",Z(),I()});const Ks=document.getElementById("tab-course-create");Ks&&(Ks.onclick=()=>{e.courseSubTab!=="editor"&&zn()});const Js=document.getElementById("btn-header-create-course");Js&&(Js.onclick=()=>zn());const Zs=document.getElementById("btn-empty-create-course");Zs&&(Zs.onclick=()=>zn()),document.querySelectorAll("[data-edit-course]").forEach(o=>{o.onclick=()=>an(o.getAttribute("data-edit-course"))}),document.querySelectorAll("[data-delete-course]").forEach(o=>{o.onclick=p=>{p&&p.stopPropagation&&p.stopPropagation();const v=o.getAttribute("data-delete-course"),$=e.data?.courses||[],N=$.find(J=>J.id===v);if(!N)return;const K=ge(N).units.reduce((J,X)=>J+(X.items||[]).length,0);Ae({title:"Xóa khóa học",message:`Bạn có chắc muốn xóa khóa học "${N.title}" (${K} bài học)? Thao tác này không thể hoàn tác.`,confirmLabel:"Xóa khóa học",cancelLabel:"Hủy",danger:!0,onConfirm:async()=>{const J=$.slice();if(e.data.courses=$.filter(ee=>ee.id!==v),!await Ee(!0)){e.data.courses=J,I(),U("Không thể xóa khóa học. Vui lòng thử lại.","error");return}e.courseEditingId===v&&(Wn(),e.courseSubTab="list"),Z(),I(),U(`Đã xóa khóa học "${N.title}".`,"success")}})}});const Xs=document.getElementById("btn-course-back-list");Xs&&(Xs.onclick=()=>{Wn(),e.courseSubTab="list",Z(),I()});const Qs=()=>{const o=e.courseStudioDraft,p=e.courseStudioSelectedUnitIdx,v=e.courseStudioSelectedItemIdx;e.courseStudioView==="item_editor"&&o?.units?.[p]?.items&&(e.courseStudioIsNewItem?(o.units[p].items.splice(v,1),e.courseStudioIsNewItem=!1):e.courseStudioItemSnapshot&&o.units[p].items[v]&&(o.units[p].items[v]=Dt(e.courseStudioItemSnapshot,v)))};document.querySelectorAll("[data-cadmin-nav]").forEach(o=>{o.onclick=()=>{const p=o.getAttribute("data-cadmin-nav")||"hub";e.courseStudioView==="item_editor"?Qs():ce(),e.courseStudioRenamingTopic=!1,e.courseFormError="",e.courseStudioView=p,Z(),I(),De()}});const Ys=document.getElementById("btn-cadmin-preview-student");Ys&&(Ys.onclick=()=>{ce(),e.courseStudioReturnView=e.courseStudioView==="students"?"students":e.courseStudioView==="publish"?"publish":"hub",e.courseStudioView="preview",e.courseJourneyTab="journey",e.courseJourneySelectedDay=null,Z(),I(),De()});const er=document.getElementById("btn-cadmin-exit-preview");er&&(er.onclick=()=>{e.courseStudioView=e.courseStudioReturnView||"hub",e.courseJourneyCourseId=null,e.courseJourneyPreviewMode=!1,Z(),I()});const tr=document.getElementById("btn-cadmin-toggle-publish");tr&&(tr.onclick=async()=>{e.courseStudioDraft&&(e.courseStudioDraft.status==="published"?await xe({unpublish:!0}):await xe({publish:!0}))});const nr=document.getElementById("btn-cadmin-add-topic");nr&&(nr.onclick=async()=>{if(!e.courseStudioDraft)return;const o=e.courseStudioDraft.units||[];o.push({id:Ba("unit"),title:`UNIT ${o.length+1}`,visible:!1,items:[]}),e.courseStudioDraft.units=o,I(),await xe({publish:!1,silent:!0}),U(`Đã thêm chủ đề UNIT ${o.length}.`,"success")}),document.querySelectorAll("[data-topic-visible-toggle]").forEach(o=>{o.onclick=async p=>{p&&p.stopPropagation&&p.stopPropagation();const v=parseInt(o.getAttribute("data-topic-visible-toggle"),10),$=e.courseStudioDraft?.units?.[v];$&&($.visible=$.visible===!1,I(),await xe({publish:!1,silent:!0}),U($.visible?`Đã bật hiển thị "${$.title}" với học sinh.`:`Đã ẩn "${$.title}" khỏi học sinh.`,"info"))}}),document.querySelectorAll("[data-open-topic]").forEach(o=>{o.onclick=p=>{if(p.target&&p.target.closest&&p.target.closest(".cadmin-drag-handle, .cadmin-move-group, .cadmin-move-btn, [data-topic-visible-toggle]"))return;const v=parseInt(o.getAttribute("data-open-topic"),10);Number.isNaN(v)||(e.courseStudioTopicIdx=v,e.courseStudioItemTypeFilter="all",e.courseStudioRenamingTopic=!1,e.courseStudioView="topic_detail",Z(),I())}}),document.querySelectorAll(".cadmin-move-group").forEach(o=>{o.onclick=p=>{p&&p.stopPropagation&&p.stopPropagation()}}),document.querySelectorAll("[data-move-topic-up]").forEach(o=>{o.onclick=p=>{p&&p.stopPropagation&&p.stopPropagation();const v=parseInt(o.getAttribute("data-move-topic-up"),10);Number.isNaN(v)||v<=0||rn(v,v-1)}}),document.querySelectorAll("[data-move-topic-down]").forEach(o=>{o.onclick=p=>{p&&p.stopPropagation&&p.stopPropagation();const v=parseInt(o.getAttribute("data-move-topic-down"),10),$=e.courseStudioDraft?.units?.length||0;Number.isNaN(v)||v>=$-1||rn(v,v+1)}}),document.querySelectorAll('.cadmin-topic-card[draggable="true"]').forEach(o=>{o.ondragstart=p=>{const v=parseInt(o.getAttribute("data-topic-idx"),10);Number.isNaN(v)||(He=v,Pe=null,o.classList.add("is-dragging"),p.dataTransfer&&(p.dataTransfer.effectAllowed="move",p.dataTransfer.setData("text/plain",`topic:${v}`)))},o.ondragover=p=>{He!==null&&(p.preventDefault(),o.classList.add("is-drag-over"))},o.ondragleave=()=>{o.classList.remove("is-drag-over")},o.ondrop=p=>{if(He===null)return;p.preventDefault(),o.classList.remove("is-drag-over");const v=parseInt(o.getAttribute("data-topic-idx"),10),$=He;He=null,!Number.isNaN($)&&!Number.isNaN(v)&&$!==v&&rn($,v)},o.ondragend=()=>{He=null,document.querySelectorAll(".cadmin-topic-card").forEach(p=>{p.classList.remove("is-dragging","is-drag-over")})}}),document.querySelectorAll("[data-topic-drag-handle]").forEach(o=>{o.onclick=p=>{p&&p.stopPropagation&&p.stopPropagation()},o.onkeydown=p=>{const v=parseInt(o.getAttribute("data-topic-drag-handle"),10),$=e.courseStudioDraft?.units?.length||0;Number.isNaN(v)||(p.key==="ArrowUp"&&v>0?(p.preventDefault(),rn(v,v-1),document.querySelector(`[data-topic-drag-handle="${v-1}"]`)?.focus()):p.key==="ArrowDown"&&v<$-1&&(p.preventDefault(),rn(v,v+1),document.querySelector(`[data-topic-drag-handle="${v+1}"]`)?.focus()))}});const ar=document.getElementById("btn-cadmin-rename-topic");ar&&(ar.onclick=()=>{if(e.courseStudioRenamingTopic=!e.courseStudioRenamingTopic,I(),e.courseStudioRenamingTopic){const o=document.getElementById("cadmin-rename-topic-input");o&&(o.focus(),o.select())}});const ir=async()=>{const o=document.getElementById("cadmin-rename-topic-input"),p=e.courseStudioTopicIdx,v=e.courseStudioDraft?.units?.[p];if(!v||!o)return;const $=o.value.trim();if(!$){U("Tên chủ đề không được để trống.","warning"),o.focus();return}v.title=$,e.courseStudioRenamingTopic=!1,I(),await xe({publish:!1,silent:!0}),U(`Đã đổi tên chủ đề thành "${$}".`,"success")},sr=document.getElementById("btn-cadmin-rename-topic-save");sr&&(sr.onclick=ir);const rr=document.getElementById("btn-cadmin-rename-topic-cancel");rr&&(rr.onclick=()=>{e.courseStudioRenamingTopic=!1,I()});const or=document.getElementById("cadmin-rename-topic-input");or&&(or.onkeydown=o=>{o.key==="Enter"?(o.preventDefault(),ir()):o.key==="Escape"&&(o.preventDefault(),e.courseStudioRenamingTopic=!1,I())}),document.querySelectorAll("[data-cadmin-item-filter]").forEach(o=>{o.onclick=()=>{e.courseStudioItemTypeFilter=o.getAttribute("data-cadmin-item-filter")||"all",I()}});const cr=()=>{const o=e.courseStudioDraft,p=e.courseStudioTopicIdx,v=o?.units?.[p];if(!v)return;const $=e.courseStudioItemTypeFilter,N=["lecture","document","exam","link"].includes($)?$:"lecture",W=o.gradingPolicy?.defaultMaxAttempts??2,K={lecture:`Bài giảng ${v.items.length+1}`,document:`Tài liệu ${v.items.length+1}`,exam:`Đề thi ${v.items.length+1}`,link:`Liên kết ${v.items.length+1}`},J=Dt({id:Ba("item"),type:N,title:K[N]||`Mục ${v.items.length+1}`,duration:N==="exam"?"40 phút":"15 phút",questionCount:N==="exam"?40:0,maxAttempts:N==="exam"?W:0,required:!0,visible:!0},v.items.length);v.items.push(J),Ki(p,v.items.length-1,{isNew:!0});const X=document.getElementById("cadmin-item-title");X&&(X.focus(),X.select())},lr=document.getElementById("btn-cadmin-add-item");lr&&(lr.onclick=cr);const dr=document.getElementById("btn-cadmin-empty-add-item");dr&&(dr.onclick=cr),document.querySelectorAll("[data-edit-topic-item]").forEach(o=>{o.onclick=p=>{p&&p.stopPropagation&&p.stopPropagation();const v=parseInt(o.getAttribute("data-edit-topic-item"),10);Number.isNaN(v)||Ki(e.courseStudioTopicIdx,v,{isNew:!1})}}),document.querySelectorAll("[data-delete-topic-item]").forEach(o=>{o.onclick=p=>{p&&p.stopPropagation&&p.stopPropagation();const v=e.courseStudioTopicIdx,$=parseInt(o.getAttribute("data-delete-topic-item"),10),N=e.courseStudioDraft?.units?.[v],W=N?.items?.[$];!N||!W||Ae({title:"Xóa mục học",message:`Bạn có chắc muốn xóa "${W.title}" khỏi ${N.title}?`,confirmLabel:"Xóa mục",cancelLabel:"Hủy",danger:!0,onConfirm:async()=>{N.items.splice($,1),I(),await xe({publish:!1,silent:!0}),U(`Đã xóa "${W.title}".`,"success")}})}}),document.querySelectorAll('.cadmin-item-card[draggable="true"]').forEach(o=>{o.ondragstart=p=>{const v=parseInt(o.getAttribute("data-item-orig-idx"),10);Number.isNaN(v)||(Pe={uIdx:e.courseStudioTopicIdx,iIdx:v},He=null,o.classList.add("is-dragging"),p.dataTransfer&&(p.dataTransfer.effectAllowed="move",p.dataTransfer.setData("text/plain",`item:${v}`)))},o.ondragover=p=>{Pe&&(p.preventDefault(),o.classList.add("is-drag-over"))},o.ondragleave=()=>{o.classList.remove("is-drag-over")},o.ondrop=p=>{if(!Pe)return;p.preventDefault(),o.classList.remove("is-drag-over");const v=parseInt(o.getAttribute("data-item-orig-idx"),10),$=Pe;Pe=null,$&&!Number.isNaN(v)&&$.iIdx!==v&&sn($.uIdx,$.iIdx,e.courseStudioTopicIdx,v)},o.ondragend=()=>{Pe=null,document.querySelectorAll(".cadmin-item-card").forEach(p=>{p.classList.remove("is-dragging","is-drag-over")})}});const ur=o=>{const p=String(o||"").split(":");return{uIdx:parseInt(p[0],10),fromI:parseInt(p[1],10),toI:parseInt(p[2],10)}};document.querySelectorAll("[data-move-item-up]").forEach(o=>{o.onclick=p=>{p&&p.stopPropagation&&p.stopPropagation();const{uIdx:v,fromI:$,toI:N}=ur(o.getAttribute("data-move-item-up"));Number.isNaN(v)||Number.isNaN($)||Number.isNaN(N)||N<0||sn(v,$,v,N)}}),document.querySelectorAll("[data-move-item-down]").forEach(o=>{o.onclick=p=>{p&&p.stopPropagation&&p.stopPropagation();const{uIdx:v,fromI:$,toI:N}=ur(o.getAttribute("data-move-item-down"));Number.isNaN(v)||Number.isNaN($)||Number.isNaN(N)||N<0||sn(v,$,v,N)}}),document.querySelectorAll("[data-item-drag-handle]").forEach(o=>{o.onclick=p=>{p&&p.stopPropagation&&p.stopPropagation()},o.onkeydown=p=>{const v=String(o.getAttribute("data-item-drag-handle")||"").split(":"),$=parseInt(v[0],10),N=parseInt(v[1],10),W=e.courseStudioDraft?.units?.[$]?.items||[];if(Number.isNaN($)||Number.isNaN(N)||!W.length)return;const K=["all","lecture","document","exam","link"].includes(e.courseStudioItemTypeFilter)?e.courseStudioItemTypeFilter:"all",J=W.map((ee,re)=>({it:ee,idx:re})).filter(({it:ee})=>K==="all"||ee.type===K).map(({idx:ee})=>ee),X=J.indexOf(N);if(!(X<0)){if(p.key==="ArrowUp"&&X>0){p.preventDefault();const ee=J[X-1];sn($,N,$,ee),document.querySelector(`[data-item-drag-handle="${$}:${ee}"]`)?.focus()}else if(p.key==="ArrowDown"&&X<J.length-1){p.preventDefault();const ee=J[X+1];sn($,N,$,ee),document.querySelector(`[data-item-drag-handle="${$}:${ee}"]`)?.focus()}}}}),document.querySelectorAll("[data-cadmin-step]").forEach(o=>{o.onclick=()=>{ce();const p=parseInt(o.getAttribute("data-cadmin-step"),10);Number.isNaN(p)||(e.courseStudioEditorStep=e.courseStudioEditorStep===p?0:p,I())}}),document.querySelectorAll("[data-cadmin-item-type]").forEach(o=>{o.onclick=()=>{if(!e.courseStudioItemDraft)return;ce();const p=o.getAttribute("data-cadmin-item-type")||"lecture",v=e.courseStudioItemDraft.type;e.courseStudioItemDraft.type=p,p==="exam"?(e.courseStudioItemDraft.maxAttempts||(e.courseStudioItemDraft.maxAttempts=e.courseStudioDraft?.gradingPolicy?.defaultMaxAttempts??2),v!=="exam"&&e.courseStudioItemDraft.duration==="15 phút"&&(e.courseStudioItemDraft.duration="40 phút")):v==="exam"&&e.courseStudioItemDraft.duration==="40 phút"&&(e.courseStudioItemDraft.duration="15 phút"),I()}});const kt=(o,p,v=!1)=>{const $=document.getElementById(o);$&&($.oninput=()=>{if(e.courseStudioItemDraft){if(v){const N=parseInt($.value,10);e.courseStudioItemDraft[p]=Number.isFinite(N)&&N>=0?N:0}else e.courseStudioItemDraft[p]=$.value,p==="rawContent"&&(e.courseStudioItemDraft.content=en($.value));ja()}})};kt("cadmin-item-title","title"),kt("cadmin-item-questions","questionCount",!0),kt("cadmin-item-duration","duration"),kt("cadmin-item-due","dueDate"),kt("cadmin-item-attempts","maxAttempts",!0),kt("cadmin-item-url","url"),kt("cadmin-item-content","rawContent");const Qa=document.getElementById("cadmin-item-exam-select");Qa&&(Qa.onchange=()=>{if(!e.courseStudioItemDraft)return;ce();const o=Qa.value;e.courseStudioItemDraft.examId=o;const p=(e.data?.exams||[]).find(v=>v.id===o);p&&(e.courseStudioItemDraft.questionCount=(p.questions||[]).length,e.courseStudioItemDraft.duration=`${p.durationMinutes||40} phút`,(!e.courseStudioItemDraft.title.trim()||/^(Đề thi|Bài giảng|Tài liệu|Liên kết) \d+$/i.test(e.courseStudioItemDraft.title.trim()))&&(e.courseStudioItemDraft.title=p.title)),I()});const mr=document.getElementById("btn-cadmin-item-upload"),wn=document.getElementById("cadmin-item-file-input");mr&&wn&&(mr.onclick=()=>wn.click(),wn.onchange=async()=>{const o=wn.files?.[0];if(!o||!e.courseStudioItemDraft)return;const p=ve(o.name),v=p===".html"||p===".htm"||p===".zip",$=15*1024*1024;if(!v&&o.size>$){U(`File "${o.name}" vượt quá giới hạn 15 MB.`,"warning"),wn.value="";return}ce(),Mt=!0,I();try{if(v){const N=await Oo(o);e.courseStudioItemDraft.attachment={type:"html-app",name:o.name,url:N.url,appKey:N.appKey,entryFile:N.entryFile,bundleFileCount:N.bundleFileCount,isHtmlApp:!0,fileType:p===".zip"?"HTML_ZIP":"HTML",fileSize:Ne(N.totalBytes||o.size)},e.courseStudioItemDraft.url=N.url,U(`Đã tải lên ứng dụng HTML "${o.name}".`,"success")}else{const N=await Pn(o);e.courseStudioItemDraft.attachment={type:"file",name:N.filename||o.name,url:N.url,fileType:p.replace(".","").toUpperCase()||"FILE",fileSize:Ne(o.size)},e.courseStudioItemDraft.url=N.url,U(`Đã tải lên tệp "${o.name}".`,"success")}}catch(N){U(N?.message||"Không thể tải tệp lên.","error")}finally{Mt=!1,I()}});const pr=document.getElementById("btn-cadmin-item-remove-att");pr&&(pr.onclick=()=>{if(!e.courseStudioItemDraft)return;ce();const o=e.courseStudioItemDraft.attachment?.url||"";e.courseStudioItemDraft.attachment=null,e.courseStudioItemDraft.url===o&&(e.courseStudioItemDraft.url=""),I()});const aa=document.getElementById("cadmin-item-visible");aa&&(aa.onclick=()=>{if(!e.courseStudioItemDraft)return;const o=e.courseStudioItemDraft.visible===!1;e.courseStudioItemDraft.visible=o,aa.setAttribute("aria-checked",String(o)),aa.classList.toggle("is-on",o),ja()});const ia=document.getElementById("cadmin-item-required");ia&&(ia.onclick=()=>{if(!e.courseStudioItemDraft)return;const o=e.courseStudioItemDraft.required===!1;e.courseStudioItemDraft.required=o,ia.setAttribute("aria-checked",String(o)),ia.classList.toggle("is-on",o),ja()});const hr=()=>{Qs(),e.courseStudioView="topic_detail",Z(),I()},fr=document.getElementById("btn-cadmin-item-cancel");fr&&(fr.onclick=hr);const gr=document.getElementById("btn-cadmin-editor-back");gr&&(gr.onclick=hr);const br=document.getElementById("btn-cadmin-item-save");br&&(br.onclick=async()=>{if(ce(),e.courseStudioItemDraft&&!String(e.courseStudioItemDraft.title||"").trim()){U("Vui lòng nhập Tên mục trước khi lưu.","warning"),e.courseStudioEditorStep=1,I(),document.getElementById("cadmin-item-title")?.focus();return}e.courseStudioIsNewItem=!1,Vi(),await xe({publish:!1,nextView:"topic_detail"})});const Ya=document.getElementById("cadmin-progress-class-select");Ya&&(Ya.onchange=()=>{e.courseStudioProgressClassFilter=Ya.value||"ALL",I()});const vr=document.getElementById("btn-cadmin-filter-remind");vr&&(vr.onclick=()=>{e.courseStudioProgressNeedsRemindOnly=!e.courseStudioProgressNeedsRemindOnly,I()});const yr=document.getElementById("btn-cadmin-export-progress");yr&&(yr.onclick=()=>{if(!e.courseStudioDraft)return;const o=Gn(e.courseStudioDraft);Eo(e.courseStudioDraft,o.visibleRows)});const xr=document.getElementById("btn-cadmin-bulk-remind");xr&&(xr.onclick=()=>{if(!e.courseStudioDraft)return;const o=Gn(e.courseStudioDraft);zi(e.courseStudioDraft,o.needsRemindRows)}),document.querySelectorAll("[data-remind-student]").forEach(o=>{o.onclick=()=>{if(!e.courseStudioDraft)return;const p=String(o.getAttribute("data-remind-student")||"").trim().toUpperCase(),$=Gn(e.courseStudioDraft).allRows.find(N=>N.codeUpper===p);$&&zi(e.courseStudioDraft,[$])}});const Rt=(o,p)=>{const v=document.getElementById(o);v&&(v.oninput=()=>{e.courseStudioDraft&&(e.courseStudioDraft[p]=v.value)})};Rt("cadmin-info-title","title"),Rt("cadmin-info-desc","subtitle"),Rt("cadmin-info-instructor","instructorName"),Rt("cadmin-week-label","weekLabel"),Rt("cadmin-weekly-schedule","weeklySchedule"),Rt("cadmin-meet-url","meetUrl"),document.querySelectorAll("[data-cadmin-class-chip]").forEach(o=>{o.onclick=()=>{if(!e.courseStudioDraft)return;ce();const p=o.getAttribute("data-cadmin-class-chip");if(p==="ALL")e.courseStudioDraft.targetClass="Tất cả lớp";else{const v=tt(e.courseStudioDraft.targetClass),$=v.findIndex(N=>N.toUpperCase()===p.toUpperCase());$>=0?v.splice($,1):v.push(p),e.courseStudioDraft.targetClass=v.length>0?v.join(", "):"Tất cả lớp"}I()}});const wr=document.getElementById("btn-cadmin-add-custom-class"),sa=document.getElementById("cadmin-custom-class-input"),kr=()=>{if(!e.courseStudioDraft||!sa)return;const o=sa.value.trim().toUpperCase().replace(/^LỚP\s+/i,"");if(!o)return;ce();const p=tt(e.courseStudioDraft.targetClass);p.some(v=>v.toUpperCase()===o)||p.push(o),e.courseStudioDraft.targetClass=p.join(", "),I()};wr&&(wr.onclick=kr),sa&&(sa.onkeydown=o=>{o.key==="Enter"&&(o.preventDefault(),kr())});const Sr=document.getElementById("btn-cadmin-upload-cover"),kn=document.getElementById("cadmin-cover-file-input");Sr&&kn&&(Sr.onclick=()=>kn.click(),kn.onchange=async()=>{const o=kn.files?.[0];if(!(!o||!e.courseStudioDraft)){if(o.size>10*1024*1024){U("Ảnh bìa vượt quá giới hạn 10 MB.","warning"),kn.value="";return}ce(),Gt=!0,I();try{const p=await Pn(o);e.courseStudioDraft.coverImage=p.url,U("Đã tải ảnh bìa khóa học!","success")}catch(p){U(p?.message||"Không thể tải ảnh bìa lên.","error")}finally{Gt=!1,I()}}});const $r=document.getElementById("btn-cadmin-remove-cover");$r&&($r.onclick=()=>{e.courseStudioDraft&&(ce(),e.courseStudioDraft.coverImage="",I())}),document.querySelectorAll("[data-cadmin-gradient]").forEach(o=>{o.onclick=()=>{e.courseStudioDraft&&(ce(),e.courseStudioDraft.gradient=o.getAttribute("data-cadmin-gradient")||"from-rose-600 to-red-700",I())}});const Cr=document.getElementById("btn-cadmin-save-info");Cr&&(Cr.onclick=async()=>{await xe({publish:!1,nextView:"hub"})}),document.querySelectorAll("[data-sch-field]").forEach(o=>{const p=()=>{if(!e.courseStudioDraft)return;const v=String(o.getAttribute("data-sch-field")||"").split(":"),$=parseInt(v[0],10),N=v[1],W=e.courseStudioDraft.schedule?.[$];W&&N&&(W[N]=o.value)};o.oninput=p,o.onchange=p}),document.querySelectorAll("[data-remove-schedule]").forEach(o=>{o.onclick=()=>{if(!e.courseStudioDraft)return;const p=parseInt(o.getAttribute("data-remove-schedule"),10);Number.isNaN(p)||(ce(),e.courseStudioDraft.schedule.splice(p,1),I())}});const Ir=document.getElementById("btn-cadmin-add-schedule");Ir&&(Ir.onclick=()=>{e.courseStudioDraft&&(ce(),e.courseStudioDraft.schedule=Array.isArray(e.courseStudioDraft.schedule)?e.courseStudioDraft.schedule:[],e.courseStudioDraft.schedule.push({id:Ba("sch"),time:"19:00",dayLabel:"HÔM NAY",dayNumber:"21",title:"Buổi học mới",subtitle:"Google Meet · 90 phút",status:"soon"}),I())});const Er=document.getElementById("btn-cadmin-save-schedule");Er&&(Er.onclick=async()=>{await xe({publish:!1,nextView:"hub"})});const Tr=document.getElementById("btn-cadmin-save-grading");Tr&&(Tr.onclick=async()=>{e.courseStudioDraft&&(ce(),e.courseStudioDraft.gradingPolicy=e.courseStudioDraft.gradingPolicy||{},e.courseStudioDraft.gradingPolicy.configured=!0,await xe({publish:!1,nextView:"hub"}))}),document.querySelectorAll("[data-cadmin-pub-status]").forEach(o=>{o.onclick=()=>{e.courseStudioDraft&&(ce(),e.courseStudioDraft.status=o.getAttribute("data-cadmin-pub-status")==="published"?"published":"draft",I())}}),document.querySelectorAll("[data-cadmin-pub-mode]").forEach(o=>{o.onclick=()=>{e.courseStudioDraft&&(ce(),e.courseStudioDraft.publishSettings=e.courseStudioDraft.publishSettings||{},e.courseStudioDraft.publishSettings.mode=o.getAttribute("data-cadmin-pub-mode")==="scheduled"?"scheduled":"immediate",I())}});const ra=document.getElementById("cadmin-publish-allow-preview");ra&&(ra.onclick=()=>{if(!e.courseStudioDraft)return;ce(),e.courseStudioDraft.publishSettings=e.courseStudioDraft.publishSettings||{};const o=!e.courseStudioDraft.publishSettings.allowPreviewBeforeOpen;e.courseStudioDraft.publishSettings.allowPreviewBeforeOpen=o,ra.setAttribute("aria-checked",String(o)),ra.classList.toggle("is-on",o)});const oa=document.getElementById("cadmin-publish-show-catalog");oa&&(oa.onclick=()=>{if(!e.courseStudioDraft)return;ce(),e.courseStudioDraft.publishSettings=e.courseStudioDraft.publishSettings||{};const o=e.courseStudioDraft.publishSettings.showInCatalog===!1;e.courseStudioDraft.publishSettings.showInCatalog=o,oa.setAttribute("aria-checked",String(o)),oa.classList.toggle("is-on",o)});const Ar=document.getElementById("btn-cadmin-save-publish");Ar&&(Ar.onclick=async()=>{await xe({publish:!1,nextView:"hub"})});const Sn=()=>{if(Kn()&&e.courseStudioDraft)return ge(e.courseStudioDraft);const o=(e.data?.courses||[]).find(p=>p.id===e.courseJourneyCourseId);return o?ge(o):null},Mr=document.getElementById("btn-journey-back");Mr&&(Mr.onclick=()=>{if(Kn()){e.courseStudioView=e.courseStudioReturnView||"hub",Z(),I();return}e.courseJourneyCourseId=null,Z(),I()});const Lr=document.getElementById("btn-journey-bookmark");Lr&&(Lr.onclick=async()=>{if(Kn()){U("Đang ở chế độ xem trước — không thay đổi mục yêu thích.","info");return}const o=Sn();if(!o)return;const p=Rn(o.id);await Vn(o.id,{bookmarked:!p.bookmarked}),U(p.bookmarked?"Đã bỏ lưu khóa học.":"Đã lưu khóa học vào mục yêu thích!","info")}),document.querySelectorAll("[data-journey-tab]").forEach(o=>{o.onclick=()=>{e.courseJourneyTab=o.getAttribute("data-journey-tab")||"journey",Z(),I()}});const ei=document.getElementById("btn-journey-resume");ei&&(ei.onclick=()=>{const o=Sn();if(!o)return;const p=String(ei.getAttribute("data-resume-item")||"").split(":"),v=parseInt(p[0],10),$=parseInt(p[1],10);!Number.isNaN(v)&&!Number.isNaN($)&&Qi(o,v,$)}),document.querySelectorAll("[data-toggle-journey-station]").forEach(o=>{o.onclick=()=>{const p=Sn();if(!p)return;const v=parseInt(o.getAttribute("data-toggle-journey-station"),10),$=p.units[v];if(!$)return;const N=e.courseJourneyExpandedUnits[p.id]||{},W=p.units.map((ee,re)=>({u:ee,idx:re})).filter(({u:ee})=>ee&&ee.visible!==!1),K=W.find(({u:ee})=>(ee.items||[]).some(re=>re.visible!==!1)),J=K?K.idx:W[0]?.idx??-1,X=Object.prototype.hasOwnProperty.call(N,$.id)?!!N[$.id]:v===J;e.courseJourneyExpandedUnits[p.id]={...N,[$.id]:!X},I()}}),document.querySelectorAll("[data-open-journey-item]").forEach(o=>{o.onclick=()=>{const p=Sn();if(!p)return;const v=String(o.getAttribute("data-open-journey-item")||"").split(":"),$=parseInt(v[0],10),N=parseInt(v[1],10);!Number.isNaN($)&&!Number.isNaN(N)&&Qi(p,$,N)}}),document.querySelectorAll("[data-journey-day]").forEach(o=>{o.onclick=()=>{const p=o.getAttribute("data-journey-day");e.courseJourneySelectedDay=e.courseJourneySelectedDay===p?null:p,I()}});const Br=document.getElementById("btn-journey-join-meet");Br&&(Br.onclick=()=>{const o=Sn(),p=String(o?.meetUrl||"").trim();p&&/^https?:\/\//i.test(p)?k.open(p,"_blank","noopener,noreferrer"):U("Cô Mai chưa gắn link phòng học trực tuyến cho khóa này.","info")});const Nr=document.getElementById("grade-exam-select");Nr&&(Nr.onchange=o=>{e.teacherGradeExamFilter=o.target.value,I()})}let Rs=!1,fn=!1;function Ac(){if(Rs)return;Rs=!0;const t=["_msttexthash","_msthash","_istranslated","data-immersive-translate-walked","data-immersive-translate-translation-element-mark","contenteditable"],n=["#goog-gt-tt",".goog-te-banner-frame",".goog-te-balloon-frame",".goog-te-menu-frame",".goog-te-spinner-pos",".VIpgJd-ZVi9od-ORHb-OEVmcd",".VIpgJd-ZVi9od-aZ2wEe-wOHMyf","immersive-translate-shadow","immersive-translate-toast",'[class*="immersive-translate-"]'].join(", "),a=d=>!d||d.nodeType!==1?!1:String(d.id||"").startsWith("credential_picker")||d.hasAttribute("data-gsi")||d.tagName==="IFRAME"&&String(d.getAttribute("src")||"").includes("accounts.google.com")?!0:!!(d.closest&&d.closest("#credential_picker_container, .g_id_signin, [data-gsi]")),i=()=>{fn=!0;try{const d=document.documentElement,u=document.body,h=document.getElementById("app");[d,u,h].forEach(f=>{f&&(f.getAttribute("translate")!=="no"&&f.setAttribute("translate","no"),f.classList.contains("notranslate")||f.classList.add("notranslate"),f.classList.remove("translated-ltr","translated-rtl"))}),document.designMode&&document.designMode.toLowerCase()!=="off"&&(document.designMode="off")}finally{fn=!1}};i();let s=null,r=0;const l=d=>{i(),!(!d||s)&&(s=setTimeout(()=>{s=null,fn=!0;try{document.querySelectorAll(n).forEach(u=>{a(u)||u.remove()}),document.querySelectorAll("["+t.join("], [")+"]").forEach(u=>{a(u)||t.forEach(h=>u.removeAttribute(h))}),I(),i()}finally{fn=!1}},60))};typeof MutationObserver<"u"&&new MutationObserver(u=>{if(fn)return;let h=!1,f=!1;for(let y=0;y<u.length;y+=1){const b=u[y],x=b.target;if(!(x&&x.nodeType===1&&a(x))){if(b.type==="attributes"){const E=b.attributeName||"";if((x===document.documentElement||x===document.body||x?.id==="app")&&(x.getAttribute("translate")!=="no"||!x.classList.contains("notranslate")||x.classList.contains("translated-ltr")||x.classList.contains("translated-rtl"))){f=!0,h=!0;break}if(t.includes(E)&&x?.hasAttribute?.(E)){h=!0;break}}else if(b.type==="childList"){for(let E=0;E<b.addedNodes.length;E+=1){const _=b.addedNodes[E];if(!_||_.nodeType!==1||a(_))continue;const D=_.tagName||"";if(D==="FONT"||D.startsWith("IMMERSIVE-TRANSLATE")||_.matches&&_.matches(n)||_.querySelector&&_.querySelector("font, ["+t.join("], [")+"]")){h=!0;break}}if(h)break}}}(h||f)&&l(h)}).observe(document.documentElement,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["class","translate","lang",...t]});const m=d=>{if(!d||d.nodeType!==1)return!1;const u=d.tagName;return u==="INPUT"||u==="TEXTAREA"||u==="SELECT"};document.addEventListener("contextmenu",d=>{m(d.target)||d.preventDefault()},!0),["copy","cut","dragstart"].forEach(d=>{document.addEventListener(d,u=>{d==="dragstart"&&u.target&&u.target.closest&&u.target.closest('.cstudio-item-row[draggable="true"], .cstudio-unit-card[draggable="true"], .cadmin-topic-card[draggable="true"], .cadmin-item-card[draggable="true"]')||m(u.target)||u.preventDefault()},!0)}),document.addEventListener("keydown",d=>{const u=String(d.key||"").toUpperCase(),h=d.ctrlKey||d.metaKey;(d.key==="F12"||h&&d.shiftKey&&["I","J","C","K"].includes(u)||h&&d.altKey&&["I","J","C","U"].includes(u)||h&&["U","S"].includes(u))&&(d.preventDefault(),d.stopPropagation())},!0)}async function Mc(){if(Ac(),Te()){Ln=!0,Ct={...Ue},Be={activeFallback:"cobalt",byUser:{},userChosen:!1};try{sessionStorage.setItem("ms_mai_cookie_consent","declined")}catch{}oi()}ha(),mt(Kt());const t=String(k.location.hash||""),n=String(k.location.search||""),a=String(new URLSearchParams(n).get("exam")||"").trim();if(a&&(e.pendingExamDeepLink=a),t.includes("access_token=")){const r=new URLSearchParams(t.replace(/^#/,"")).get("access_token");if(r){try{k.history.replaceState(null,"",k.location.pathname||"/lop-hoc/")}catch{}e.screen="login",I(),await Ei({provider:"google",accessToken:r});return}}if(n.includes("error=")||t.includes("error=")){try{k.history.replaceState(null,"",k.location.pathname||"/lop-hoc/")}catch{}e.screen="login",e.loginError="Đăng nhập Google đã bị hủy hoặc chưa được cấp quyền.",I();return}let i=null;try{const s=sessionStorage.getItem($n);s&&(i=JSON.parse(s))}catch{i=null}if(i&&i.sessionToken&&i.currentUser&&(e.sessionToken=i.sessionToken,e.currentUser=i.currentUser,e.studentTab=i.studentTab||"home",e.teacherTab=i.teacherTab||"students",e.previewingAsStudent=!1,e.previewStudentCode="",e.courseJourneyPreviewMode=!1,await Xt())){if(Jt(),e.pendingExamDeepLink&&Ti())return;if(i.screen==="exam"&&i.activeExam&&i.activeExam.examId&&(e.data?.exams||[]).some(r=>r.id===i.activeExam.examId)){const r=(e.data?.exams||[]).find(m=>m.id===i.activeExam.examId),l=!!i.activeExam.unlimitedTime;e.activeExam={examId:i.activeExam.examId,answers:i.activeExam.answers||{},flagged:i.activeExam.flagged||{},currentQ:i.activeExam.currentQ||0,remainingSec:l?null:Number.isFinite(i.activeExam.remainingSec)?i.activeExam.remainingSec:900,unlimitedTime:l,questionOrder:Array.isArray(i.activeExam.questionOrder)?i.activeExam.questionOrder:null,optionOrders:i.activeExam.optionOrders&&typeof i.activeExam.optionOrders=="object"?i.activeExam.optionOrders:null,examPassword:i.activeExam.examPassword||"",proctorWarnings:Number(i.activeExam.proctorWarnings||0),startedAtMs:Number(i.activeExam.startedAtMs||0)||Date.now(),labAutoLogoutRemaining:5,labAutoLogoutCancelled:!1,timerId:null,result:i.activeExam.result||null,submitting:!1},e.screen="exam",I(),e.activeExam.result||(!e.activeExam.unlimitedTime&&e.activeExam.remainingSec<=0?dn(!0):(e.activeExam.unlimitedTime||ln(),r&&$s(r)));return}if(e.currentUser.role==="teacher"){try{await da()}catch(r){U(r?.message||"Không thể tải công cụ quản trị giáo viên.","error")}if(e.screen="teacher",e.courseJourneyCourseId=null,i.teacherTab==="courses"&&i.courseSubTab==="editor"&&i.courseEditingId&&(e.data?.courses||[]).some(r=>r.id===i.courseEditingId)){an(i.courseEditingId,{silent:!0}),e.courseStudioTab=i.courseStudioTab||"content";const l=["hub","topics","topic_detail","item_editor","students","schedule","info","grading","publish","preview"].includes(i.courseStudioView)?i.courseStudioView:"hub";e.courseStudioView=l==="item_editor"?"topic_detail":l,e.courseStudioReturnView=i.courseStudioReturnView==="students"?"students":"hub";const m=Number.isInteger(i.courseStudioTopicIdx)?i.courseStudioTopicIdx:0,d=Math.max(0,(e.courseStudioDraft?.units?.length||1)-1);e.courseStudioTopicIdx=Math.max(0,Math.min(m,d))}}else e.screen="student",i.courseJourneyCourseId&&(e.data?.courses||[]).some(r=>r.id===i.courseJourneyCourseId)&&(e.courseJourneyCourseId=i.courseJourneyCourseId,e.courseJourneyTab=i.courseJourneyTab||"journey");Z(),hn(e.screen,{push:!1}),I();return}Zt(),a&&(e.pendingExamDeepLink=a,e.screen="login"),hn(e.screen,{push:!1}),I()}function Lc(){try{if(document.cookie.includes("ms_mai_cookie_consent=")||localStorage.getItem("ms_mai_cookie_consent")||sessionStorage.getItem("ms_mai_cookie_consent")||document.getElementById("cookie-consent-banner"))return;const t=document.createElement("div");t.id="cookie-consent-banner",t.className="cookie-consent-banner",t.setAttribute("role","region"),t.setAttribute("aria-label","Thông báo Cookie"),t.innerHTML=`
        <p class="cookie-consent-text">
          Website sử dụng bộ nhớ trình duyệt để lưu tùy chọn giao diện (Sáng/Tối, gam màu, cỡ chữ) và phiên học. Nếu chọn <b>Từ chối</b>, tùy chọn giao diện chỉ giữ tạm thời trong phiên này và không lưu vào <code>localStorage</code>. Xem
          <button type="button" data-legal-doc="privacy" class="legal-footer-link">Chính sách bảo mật</button>
          và
          <button type="button" data-legal-doc="terms" class="legal-footer-link">Điều khoản sử dụng</button>.
        </p>
        <div class="cookie-consent-actions">
          <button type="button" id="btn-cookie-decline" class="cookie-consent-btn-decline">Từ chối</button>
          <button type="button" id="btn-cookie-accept" class="cookie-consent-btn-accept">Chấp nhận</button>
        </div>
      `,document.body.appendChild(t);const n=a=>{if(a==="declined"){Ct={...oe()},Be={...zt()},Ln=!0;try{document.cookie="ms_mai_cookie_consent=declined; path=/; SameSite=Lax",sessionStorage.setItem("ms_mai_cookie_consent","declined")}catch{}oi()}else{Ln=!1;try{document.cookie="ms_mai_cookie_consent=accepted; path=/; max-age=15552000; SameSite=Lax",sessionStorage.removeItem("ms_mai_cookie_consent"),localStorage.setItem("ms_mai_cookie_consent","accepted"),Ct&&localStorage.setItem(In,JSON.stringify(Ct)),Be&&localStorage.setItem(Cn,JSON.stringify(Be))}catch{}}t.remove()};document.getElementById("btn-cookie-decline")?.addEventListener("click",()=>n("declined")),document.getElementById("btn-cookie-accept")?.addEventListener("click",()=>n("accepted"))}catch{}}function Vs(){Ie("Hướng dẫn đăng nhập lớp học",`<div class="space-y-3 text-sm leading-relaxed text-ink-navy">
        <p>Trang web dành riêng cho học sinh lớp Tiếng Anh của <b>Cô Mai Huỳnh</b> và sử dụng <b>đăng nhập bằng Google</b> để em vào lớp nhanh chóng, an toàn.</p>
        <ul class="list-disc pl-5 space-y-2">
          <li><b>Bước 1 — Chọn đúng tài khoản Google:</b> Nhấn <b>Đăng nhập bằng Google</b> và chọn đúng địa chỉ Gmail mà cô Mai đã đăng ký cho em.</li>
          <li><b>Bước 2 — Nếu Gmail chưa có trong lớp:</b> Em có thể đổi sang tài khoản Google khác, hoặc nhập <b>Mã tham gia lớp</b> (VD: <code>12A1-K7M2Q9</code>) do cô Mai gửi để xin vào lớp.</li>
          <li><b>Bước 3 — Chờ cô duyệt:</b> Sau khi gửi mã tham gia, khi cô Mai duyệt xong em chỉ cần nhấn <b>Kiểm tra lại</b> là có thể vào học ngay.</li>
          <li><b>Cần hỗ trợ thêm:</b> Em hãy nhắn trực tiếp cho Cô Mai Huỳnh qua email <a href="mailto:huynhmai.edu@gmail.com" class="font-bold underline" style="color: var(--color-accent);">huynhmai.edu@gmail.com</a> kèm địa chỉ Gmail để cô kiểm tra và thêm vào lớp nhé.</li>
        </ul>
        <div class="pt-2 flex justify-end">
          <button type="button" id="btn-close-login-help" class="btn-cobalt px-5 py-2.5 min-h-[42px] rounded-xl text-sm font-bold cursor-pointer">
            Đã hiểu, đóng lại
          </button>
        </div>
      </div>`,"max-w-md");const t=document.getElementById("btn-close-login-help");t&&(t.onclick=()=>ie())}function Wc(t){const n=t!=="terms";Ie(n?"Chính sách bảo mật & Bảo vệ thông tin":"Điều khoản sử dụng",n?`<div class="space-y-3 text-sm leading-relaxed text-ink-navy settings-legal-content">
          <p class="settings-legal-meta">Cập nhật lần cuối: 22/11/2026 · Áp dụng cho trang web <b>msmaihuynhenglish.com</b>.</p>
          <p><b>1. Thông tin cần thiết cho việc học:</b> Trang web chỉ lưu các thông tin cơ bản để nhận diện học sinh trong lớp Tiếng Anh Cô Mai Huỳnh, gồm: họ tên, lớp học, địa chỉ email Google dùng để vào lớp, ảnh đại diện (nếu em tự chọn), điểm số bài làm và tiến độ học tập.</p>
          <p><b>2. Bảo mật &amp; Quyền riêng tư:</b> Toàn bộ kết quả học tập được lưu trữ an toàn và phân quyền rõ ràng theo vai trò Giáo viên / Học sinh. Chỉ cô Mai và chính em mới xem được thông tin, bài làm của em.</p>
          <p><b>3. Ghi nhớ tùy chọn trên máy:</b> Nếu em chọn <b>Chấp nhận</b> cookie/bộ nhớ trình duyệt, trang web sẽ lưu cài đặt giao diện (Sáng/Tối, gam màu, cỡ chữ) và tốc độ đọc trên máy. Nếu em chọn <b>Từ chối</b>, các tùy chọn này chỉ giữ tạm thời trong phiên hiện tại và không ghi vào <code>localStorage</code>.</p>
          <p><b>4. Quyền của học sinh &amp; phụ huynh:</b> Học sinh và phụ huynh có thể liên hệ trực tiếp Cô Mai Huỳnh qua email <a href="mailto:huynhmai.edu@gmail.com" class="font-bold underline" style="color: var(--color-accent);">huynhmai.edu@gmail.com</a> bất cứ lúc nào để kiểm tra, chỉnh sửa hoặc xóa thông tin học tập của mình.</p>
        </div>`:`<div class="space-y-3 text-sm leading-relaxed text-ink-navy settings-legal-content">
          <p class="settings-legal-meta">Cập nhật lần cuối: 22/11/2026 · Áp dụng cho trang web <b>msmaihuynhenglish.com</b>.</p>
          <p><b>1. Phạm vi phục vụ:</b> Trang web cung cấp tài liệu học tập, bài giảng, khóa học và đề luyện tập trực tuyến dành riêng cho học sinh lớp Tiếng Anh Cô Mai Huỳnh.</p>
          <p><b>2. Quy tắc học tập:</b> Học sinh sử dụng đúng tài khoản Google đã đăng ký với cô Mai để vào lớp; không chia sẻ tài khoản cho người ngoài, không sao chép hoặc phát tán đề thi khi chưa được cô cho phép.</p>
          <p><b>3. Bản quyền nội dung:</b> Tài liệu, bài giảng và bộ đề trên trang web thuộc quyền quản lý của lớp học Cô Mai Huỳnh.</p>
        </div>`,"max-w-2xl")}k.addEventListener("popstate",t=>{const n=t?.state?.portalView;e.currentUser||(e.screen==="login"&&n!=="login"?(Xn=!1,Xa({fromPopstate:!0})):e.screen==="welcome"&&n==="login"&&(e.screen="login",e.loginError="",e.socialFlow=null,I()))}),document.addEventListener("click",t=>{if(t.target?.closest?.("[data-open-login-help], #btn-register-help")){t.preventDefault(),Vs();return}t.target?.closest?.("[data-legal-doc]")&&(t.preventDefault(),Qe("legal",{mobileView:"detail"}))}),document.addEventListener("play",t=>{const n=t?.target;if(n&&n.tagName==="AUDIO"){const a=Et(oe().ttsRate);try{n.defaultPlaybackRate=a,n.playbackRate=a}catch{}}},!0);function Ws(){if(!k.__MS_MAI_APP_BOOTED__){k.__MS_MAI_APP_BOOTED__=!0;try{k.speechSynthesis?.getVoices?.()}catch{}Mc(),Lc();try{const n=new URLSearchParams(k.location.search).get("legal"),a=String(k.location.hash||"").toLowerCase();(n==="privacy"||a==="#privacy"||n==="terms"||a==="#terms")&&Qe("legal",{mobileView:"detail"})}catch{}}}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Ws):Ws()})(window);
