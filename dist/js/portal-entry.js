(function(d){"use strict";const E="ms_mai_session_v2",I="ms_mai_theme_prefs_v1",A="ms_mai_user_settings_v1",y="ms_mai_cookie_consent",R="1077738374736-g5n01kbo8b7jdkgfbu1mp4fjv41sks9f.apps.googleusercontent.com",te=String(d.__MS_MAI_ASSET_V||"20261214b"),q=[.6,.8,1,1.3,1.6],S={colorMode:"light",theme:"cobalt",fontScale:"normal",workspaceBgEnabled:!0,reducedMotion:!1,ttsAccent:"en-US",ttsRate:1,heroBgMode:"bus"},N=[{id:"cobalt",name:"Xanh Đại Dương",primary:"#155E94"},{id:"emerald",name:"Ngọc Lục Bảo",primary:"#15803D"},{id:"crimson",name:"Hồng Ngọc",primary:"#B41625"}],ne={appearance:"Giao diện & Màu sắc",display:"Hiển thị & Bố cục",audio:"Âm thanh & Giọng đọc",data:"Sao lưu & Đồng bộ",legal:"Chính sách & Điều khoản",guide:"Hướng dẫn & Trợ giúp"};function oe(){try{const e=sessionStorage.getItem(E)||localStorage.getItem(E);if(e){const t=JSON.parse(e);if(t&&t.sessionToken&&t.currentUser)return!0}}catch{}try{const e=new URLSearchParams(d.location.search||""),t=String(d.location.hash||"");if(e.has("exam")||e.has("error")||t.includes("access_token=")||t.includes("error="))return!0}catch{}return!1}let w=null;const _=typeof AbortController=="function"?new AbortController:null;function D(){if(w)return w;try{_?.abort()}catch{}return w=new Promise((e,t)=>{const n=document.createElement("script");n.src=`/js/app.js?v=${encodeURIComponent(te)}`,n.async=!1,n.onload=()=>e(!0),n.onerror=()=>{w=null,t(new Error("Không thể tải giao diện lớp học. Vui lòng thử tải lại trang."))},document.body.appendChild(n)}),w}if(oe()){D().catch(()=>{});return}let x="";try{x=sessionStorage.getItem(y)||localStorage.getItem(y)||""}catch{}function $(){if(x==="declined")return!0;try{return sessionStorage.getItem(y)==="declined"||localStorage.getItem(y)==="declined"}catch{return!1}}function se(){try{[E,I,A,"ms_mai_course_progress_v1",y].forEach(e=>localStorage.removeItem(e))}catch{}}let C=null,M=null;function ie(){if(!$())try{const e=localStorage.getItem(A);if(e)return{...S,...JSON.parse(e)}}catch{}return{...S}}function m(){return C||(C=ie()),{...S,...C}}function f(e){const t={...m(),...e};if(C=t,!$())try{localStorage.setItem(A,JSON.stringify(t))}catch{}return z(t),t}function ae(){if(M)return M;if(!$())try{const e=localStorage.getItem(I);if(e){const t=JSON.parse(e);if(t&&typeof t=="object")return M=t,t}}catch{}return{activeFallback:m().theme||"cobalt",byUser:{},userChosen:!1}}function U(e){const t=["cobalt","emerald","crimson"].includes(e)?e:"cobalt",n={...ae(),activeFallback:t,userChosen:!0};if(M=n,!$())try{localStorage.setItem(I,JSON.stringify(n))}catch{}f({theme:t})}function L(e){const t=Number(e);if(!Number.isFinite(t))return 1;let n=1,o=1/0;for(const i of q){const a=Math.abs(i-t);a<o&&(o=a,n=i)}return n}function K(e){const t=L(e);return Number.isInteger(t)?`${t}.0x`:`${t}x`}function z(e=m()){const t=document.documentElement,n=["cobalt","emerald","crimson"].includes(e.theme)?e.theme:"cobalt";t.setAttribute("data-theme",n),t.setAttribute("data-color-mode",e.colorMode==="dark"?"dark":"light"),t.setAttribute("data-workspace-bg",e.workspaceBgEnabled===!1?"solid":"image"),e.fontScale==="large"||e.fontScale==="xlarge"?t.setAttribute("data-font-scale",e.fontScale):t.removeAttribute("data-font-scale"),e.reducedMotion?t.setAttribute("data-reduced-motion","1"):t.removeAttribute("data-reduced-motion")}function u(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function H(e,t="info"){const n=document.getElementById("toast-root");if(!n)return;const o=document.createElement("div");o.className=`toast-item toast-${t}`,o.textContent=String(e||""),n.innerHTML="",n.appendChild(o),setTimeout(()=>{o.parentNode&&o.remove()},3200)}const l={settings:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.325.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 0 1 1.37.49l1.296 2.247a1.125 1.125 0 0 1-.26 1.431l-1.003.827c-.293.241-.438.613-.43.992a7.723 7.723 0 0 1 0 .255c-.008.378.137.75.43.991l1.004.827c.424.35.534.955.26 1.43l-1.298 2.247a1.125 1.125 0 0 1-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.47 6.47 0 0 1-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.019-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 0 1-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 0 1-1.369-.49l-1.297-2.247a1.125 1.125 0 0 1 .26-1.431l1.004-.827c.292-.24.437-.613.43-.991a6.932 6.932 0 0 1 0-.255c.007-.38-.138-.751-.43-.992l-1.004-.827a1.125 1.125 0 0 1-.26-1.43l1.297-2.247a1.125 1.125 0 0 1 1.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.086.22-.128.332-.183.582-.495.644-.869l.214-1.28Z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"/></svg>',sun:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>',moon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',palette:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.65-.75 1.65-1.69 0-.43-.18-.83-.44-1.12-.29-.29-.44-.65-.44-1.13a1.64 1.64 0 0 1 1.67-1.67h2c3.05 0 5.55-2.5 5.55-5.55C21.97 6.01 17.46 2 12 2z"/></svg>',sliders:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="2" y1="14" x2="6" y2="14"/><line x1="10" y1="8" x2="14" y2="8"/><line x1="18" y1="16" x2="22" y2="16"/></svg>',volume:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>',database:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>',lock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',helpCircle:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',login:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/></svg>',search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',backArrow:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>',chevronRight:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4"><polyline points="9 18 15 12 9 6"/></svg>',check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4"><polyline points="20 6 9 17 4 12"/></svg>',shield:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',mail:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',hourglass:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-7 h-7"><path d="M5 22h14M5 2h14M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2"/></svg>',play:'<svg viewBox="0 0 24 24" fill="currentColor" class="w-3.5 h-3.5"><polygon points="6 4 20 12 6 20 6 4"/></svg>',googleLogo:'<svg viewBox="0 0 24 24" class="w-5 h-5" aria-hidden="true"><path fill="#EA4335" d="M12 10.2v3.9h5.4c-.2 1.2-1.4 3.6-5.4 3.6-3.3 0-6-2.7-6-6s2.7-6 6-6c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.7 3.1 14.6 2 12 2 6.5 2 2 6.5 2 12s4.5 10 10 10c5.8 0 9.6-4.1 9.6-9.8 0-.7-.1-1.2-.2-1.8H12z"/><path fill="#4285F4" d="M21.4 10.4H12v3.9h5.4c-.5 1.8-2 3.4-5.4 3.4v3.9c5.8 0 9.6-4.1 9.6-9.8 0-.7-.1-1.2-.2-1.4z" opacity="0.25"/></svg>'},s={screen:"welcome",heroBgMode:"bus",loginBgMode:"bus",loginSubmitting:!1,loginError:"",socialFlow:null,pushedLoginHistory:!1,settingsSection:"appearance",settingsMobView:"menu",settingsSearch:""};function B(){document.documentElement.classList.remove("modal-open"),document.body.classList.remove("modal-open");const e=document.getElementById("modal-root");e&&(e.innerHTML="",e.className="")}function P(e,t,n="max-w-lg",o=""){const i=document.getElementById("modal-root");if(!i)return;document.documentElement.classList.add("modal-open"),document.body.classList.add("modal-open"),i.className="relative z-[70]";const a=o?"settings-modal-body":"p-4 sm:p-6 overflow-y-auto";i.innerHTML=`
      <div class="fixed inset-0 z-[70] flex items-center justify-center modal-backdrop-veil p-2.5 sm:p-4" id="modal-backdrop">
        <div class="modal-card-panel ${o} w-full ${n} max-h-[90dvh] flex flex-col overflow-hidden" role="dialog" aria-modal="true" aria-labelledby="entry-modal-title">
          <div class="flex items-center justify-between gap-3 px-4 sm:px-6 py-3.5 sm:py-4 border-b border-slate-200 bg-paper-surface shrink-0">
            <h3 id="entry-modal-title" class="text-base sm:text-lg font-extrabold text-ink-navy font-display min-w-0 break-words">${e}</h3>
            <button type="button" id="entry-modal-close" class="w-9 h-9 shrink-0 rounded-full hover:bg-slate-200 flex items-center justify-center text-ink-muted font-bold cursor-pointer" aria-label="Đóng">✕</button>
          </div>
          <div id="entry-modal-body" class="${a}">${t}</div>
        </div>
      </div>
    `,document.getElementById("entry-modal-close")?.addEventListener("click",B),document.getElementById("modal-backdrop")?.addEventListener("click",g=>{g.target.id==="modal-backdrop"&&B()})}function le(){const e=m(),t=N.find(a=>a.id===(e.theme||"cobalt"))||N[0],n=e.colorMode==="dark"?"Tối":"Sáng",o=e.fontScale==="xlarge"?"112%":e.fontScale==="large"?"106%":"100%",i=e.ttsAccent==="en-GB"?"Anh":"Mỹ";return[{id:"appearance",title:"Giao diện & Màu sắc",value:`${n} · ${t.name}`,icon:l.palette},{id:"display",title:"Hiển thị & Bố cục",value:o,icon:l.sliders},{id:"audio",title:"Âm thanh & Giọng đọc",value:`${i} · ${K(e.ttsRate)}`,icon:l.volume},{id:"data",title:"Sao lưu & Đồng bộ",value:"Ngoại tuyến",icon:l.database},{id:"legal",title:"Chính sách & Điều khoản",value:"",icon:l.lock},{id:"guide",title:"Hướng dẫn & Trợ giúp",value:"",icon:l.helpCircle,accentLink:!0}]}function b({label:e,desc:t="",controlHtml:n="",stack:o=!1}){return`
      <div class="settings-option-row ${o?"settings-option-row--stack":""}">
        <div class="settings-option-text">
          <span class="settings-option-label">${e}</span>
          ${t?`<span class="settings-option-desc">${t}</span>`:""}
        </div>
        ${n}
      </div>
    `}function J(){const e=m(),t=s.settingsSection,n=(s.settingsSearch||"").trim().toLowerCase();let o="";const i=b({label:"Chế độ nền",controlHtml:`
        <div class="settings-pill-group">
          <button type="button" data-set-color-mode="light" class="settings-pill-btn ${e.colorMode!=="dark"?"is-active":""}">${l.sun} <span>Nền sáng</span></button>
          <button type="button" data-set-color-mode="dark" class="settings-pill-btn ${e.colorMode==="dark"?"is-active":""}">${l.moon} <span>Nền tối</span></button>
        </div>
      `}),a=b({label:"Gam màu chủ đạo",stack:!0,controlHtml:`
        <div class="settings-swatch-grid">
          ${N.map(p=>{const k=p.id===(e.theme||"cobalt");return`
              <button type="button" data-choose-theme="${p.id}" class="settings-swatch-btn ${k?"is-active":""}" aria-pressed="${k}">
                <span class="settings-swatch-dot" style="background:${p.primary};"></span>
                <span class="settings-swatch-name">${p.name}</span>
                ${k?`<span class="settings-swatch-check">${l.check}</span>`:""}
              </button>
            `}).join("")}
        </div>
      `}),g=b({label:"Nền ảnh đồi cỏ trong lớp học",desc:"Hiển thị hình nền đồi cỏ dịu mắt bên trong lớp học (khi tắt sẽ dùng nền màu trơn mặc định)",controlHtml:`
        <div class="settings-pill-group">
          <span class="settings-badge">${e.workspaceBgEnabled!==!1?"Đang bật":"Nền mặc định"}</span>
          <button type="button" id="toggle-workspace-bg" class="settings-switch ${e.workspaceBgEnabled!==!1?"is-on":""}" role="switch" aria-checked="${e.workspaceBgEnabled!==!1}" aria-label="Nền ảnh đồi cỏ"></button>
        </div>
      `}),r=b({label:"Cỡ chữ hiển thị",controlHtml:`
        <div class="settings-pill-group">
          ${[{id:"normal",label:"100%"},{id:"large",label:"106%"},{id:"xlarge",label:"112%"}].map(p=>`<button type="button" data-set-font-scale="${p.id}" class="settings-pill-btn ${e.fontScale===p.id?"is-active":""}">${p.label}</button>`).join("")}
        </div>
      `}),h=b({label:"Giảm hiệu ứng chuyển động",controlHtml:`<button type="button" id="toggle-reduced-motion" class="settings-switch ${e.reducedMotion?"is-on":""}" role="switch" aria-checked="${!!e.reducedMotion}" aria-label="Giảm hiệu ứng chuyển động"></button>`}),W=b({label:"Giọng đọc Tiếng Anh",desc:"Áp dụng khi bấm nghe phát âm từ vựng hoặc câu mẫu.",controlHtml:`
        <div class="settings-pill-group">
          <button type="button" data-set-tts-accent="en-US" class="settings-pill-btn ${e.ttsAccent!=="en-GB"?"is-active":""}">Anh - Mỹ</button>
          <button type="button" data-set-tts-accent="en-GB" class="settings-pill-btn ${e.ttsAccent==="en-GB"?"is-active":""}">Anh - Anh</button>
          <div class="settings-tts-actions">
            <button type="button" id="btn-test-tts" class="settings-pill-btn settings-pill-action">${l.play} <span>Nghe thử</span></button>
            <button type="button" id="btn-stop-test-tts" class="settings-pill-btn">Dừng</button>
          </div>
        </div>
      `}),X=b({label:"Tốc độ đọc",controlHtml:`
        <div class="settings-pill-group">
          ${q.map(p=>`<button type="button" data-set-tts-rate="${p}" class="settings-pill-btn ${L(e.ttsRate)===p?"is-active":""}">${K(p)}</button>`).join("")}
        </div>
      `}),Y=b({label:"Đồng bộ dữ liệu máy chủ",desc:"Cần đăng nhập tài khoản lớp học để đồng bộ đám mây.",controlHtml:'<button type="button" id="btn-settings-sync-now" class="settings-pill-btn" disabled>Đồng bộ ngay</button>'}),ee=b({label:"Khôi phục cài đặt mặc định",controlHtml:'<button type="button" data-reset-prefs="1" class="settings-pill-btn">Đặt lại</button>'});if(n){const p=[{k:"che do nen sang toi dark light",html:i},{k:"gam mau theme xanh dai duong ngoc luc bao hong ngoc",html:a},{k:"co chu hien thi font",html:r},{k:"giong doc am thanh anh my toc do tts",html:W+X},{k:"dong bo du lieu dat lai mac dinh",html:Y+ee}].filter(k=>k.k.includes(n)||k.html.toLowerCase().includes(n));o=p.length?`<div class="settings-detail-stack"><div class="settings-group-card">${p.map(k=>k.html).join("")}</div></div>`:`<div class="settings-empty-search"><p>Không tìm thấy mục cài đặt phù hợp với "${u(n)}".</p></div>`}else t==="display"?o=`<div class="settings-detail-stack"><div class="settings-group-card">${r}${g}${h}</div></div>`:t==="audio"?o=`<div class="settings-detail-stack"><div class="settings-group-card">${W}${X}</div></div>`:t==="data"?o=`<div class="settings-detail-stack"><div class="settings-group-label">Đồng bộ &amp; Mặc định</div><div class="settings-group-card">${Y}${ee}</div></div>`:t==="legal"?o=`
        <div class="settings-detail-stack settings-legal-content">
          <div class="settings-group-label">Chính sách bảo mật &amp; Điều khoản</div>
          <div class="settings-group-card"><div class="p-4 space-y-2 text-xs sm:text-sm leading-relaxed text-ink-navy">
            <p><b>Ms. Mai Huynh English</b> chỉ thu thập thông tin cần thiết để học sinh vào lớp bằng Google (tên, email, lớp học, kết quả học tập).</p>
            <p>Nếu chọn <b>Chấp nhận</b> bộ nhớ trình duyệt, tùy chọn giao diện sẽ được lưu trên máy. Nếu chọn <b>Từ chối</b>, cài đặt chỉ áp dụng tạm thời trong phiên này.</p>
            <p>Liên hệ Cô Mai Huỳnh: <a href="mailto:huynhmai.edu@gmail.com" class="font-bold underline" style="color: var(--color-accent);">huynhmai.edu@gmail.com</a>.</p>
          </div></div>
        </div>
      `:t==="guide"?o=`
        <div class="settings-detail-stack">
          <div class="settings-group-card">
            ${b({label:"Đổi màu &amp; Chế độ nền",desc:"Chuyển Nền sáng / Nền tối và chọn gam màu Xanh Đại Dương, Ngọc Lục Bảo hoặc Hồng Ngọc."})}
            ${b({label:"Hỗ trợ tài khoản lớp học",desc:'Cần thêm email hoặc xin mã lớp, nhắn Cô Mai Huỳnh qua <a href="mailto:huynhmai.edu@gmail.com" class="font-bold underline" style="color: var(--color-accent);">huynhmai.edu@gmail.com</a>.'})}
          </div>
        </div>
      `:o=`<div class="settings-detail-stack"><div class="settings-group-card">${i}${a}${g}</div></div>`;const ye=n?"Kết quả tìm kiếm":ne[t]||"Cài đặt";return`
      <div class="settings-subpage-bar">
        <button type="button" id="btn-settings-back" class="settings-back-btn" aria-label="Quay lại danh sách cài đặt">${l.backArrow}</button>
        <h4 class="settings-subpage-title">${u(ye)}</h4>
      </div>
      ${o}
    `}function v(){const e=le(),n=`
      <div id="settings-shell" class="settings-modal-shell ${!s.settingsSearch.trim()&&s.settingsMobView!=="detail"?"is-mobile-list":"is-mobile-detail"}">
        <aside class="settings-nav-pane" aria-label="Danh mục cài đặt">
          <div class="settings-search-wrap">
            <div class="settings-search-pill">
              <span class="settings-search-icon" aria-hidden="true">${l.search}</span>
              <input id="settings-search-input" class="settings-search-input" type="search" value="${u(s.settingsSearch)}" placeholder="Tìm trong cài đặt" autocomplete="off" />
            </div>
          </div>
          <div class="settings-menu-card" role="navigation">
            ${e.map(o=>`
              <button type="button" data-settings-section="${o.id}" class="settings-menu-row ${s.settingsSection===o.id?"is-active":""} ${o.accentLink?"is-accent-link":""}">
                <span class="settings-row-icon" aria-hidden="true">${o.icon}</span>
                <span class="settings-row-main"><span class="settings-row-title">${u(o.title)}</span></span>
                ${o.value?`<span class="settings-row-value">${u(o.value)}</span>`:""}
                <span class="settings-row-chevron" aria-hidden="true">${l.chevronRight}</span>
              </button>
            `).join("")}
          </div>
          <button type="button" id="btn-settings-goto-login" class="settings-logout-card settings-login-card">${l.login}<span>Đăng nhập tài khoản</span></button>
        </aside>
        <section id="settings-detail-pane" class="settings-detail-pane">${J()}</section>
      </div>
    `;P("Cài đặt",n,"max-w-4xl","settings-modal-panel"),Q()}function j(e="appearance",t={}){e==="menu"?s.settingsMobView="menu":e&&(s.settingsSection=e,s.settingsMobView=t.mobileView||"detail"),s.settingsSearch="",v()}function Q(){const e=document.getElementById("settings-shell");if(!e)return;e.querySelectorAll("[data-settings-section]").forEach(n=>{n.addEventListener("click",()=>{s.settingsSection=n.getAttribute("data-settings-section")||"appearance",s.settingsMobView="detail",s.settingsSearch="",v()})}),document.getElementById("btn-settings-back")?.addEventListener("click",()=>{s.settingsMobView="menu",s.settingsSearch="",v()});const t=document.getElementById("settings-search-input");t&&t.addEventListener("input",n=>{s.settingsSearch=String(n.target.value||"");const o=document.getElementById("settings-detail-pane");o&&(o.innerHTML=J(),Q())}),e.querySelectorAll("[data-set-color-mode]").forEach(n=>{n.addEventListener("click",()=>{const o=n.getAttribute("data-set-color-mode")==="dark"?"dark":"light";f({colorMode:o}),v(),c(),H(o==="dark"?"Đã bật giao diện Nền tối dịu mắt.":"Đã chuyển về Nền sáng.","success")})}),e.querySelectorAll("[data-choose-theme]").forEach(n=>{n.addEventListener("click",()=>{const o=n.getAttribute("data-choose-theme");U(o),v(),c()})}),e.querySelectorAll("[data-set-font-scale]").forEach(n=>{n.addEventListener("click",()=>{f({fontScale:n.getAttribute("data-set-font-scale")}),v()})}),document.getElementById("toggle-workspace-bg")?.addEventListener("click",()=>{const n=m().workspaceBgEnabled!==!1;f({workspaceBgEnabled:!n}),v()}),document.getElementById("toggle-reduced-motion")?.addEventListener("click",()=>{const n=!!m().reducedMotion;f({reducedMotion:!n}),v()}),e.querySelectorAll("[data-set-tts-accent]").forEach(n=>{n.addEventListener("click",()=>{f({ttsAccent:n.getAttribute("data-set-tts-accent")}),v()})}),e.querySelectorAll("[data-set-tts-rate]").forEach(n=>{n.addEventListener("click",()=>{f({ttsRate:L(n.getAttribute("data-set-tts-rate"))}),v()})}),document.getElementById("btn-test-tts")?.addEventListener("click",()=>{try{const n=m();d.speechSynthesis?.cancel?.();const o=new SpeechSynthesisUtterance("Hello! Welcome to Ms. Mai Huynh English class.");o.lang=n.ttsAccent==="en-GB"?"en-GB":"en-US",o.rate=L(n.ttsRate),d.speechSynthesis?.speak?.(o)}catch{}}),document.getElementById("btn-stop-test-tts")?.addEventListener("click",()=>{try{d.speechSynthesis?.cancel?.()}catch{}}),e.querySelectorAll("[data-reset-prefs]").forEach(n=>{n.addEventListener("click",()=>{f({...S}),U("cobalt"),v(),c(),H("Đã đặt lại cài đặt mặc định.","success")})}),document.getElementById("btn-settings-goto-login")?.addEventListener("click",()=>{B(),F()})}function ce(){P("Hướng dẫn đăng nhập lớp học",`<div class="space-y-3 text-sm leading-relaxed text-ink-navy">
        <p>Trang web dành riêng cho học sinh lớp Tiếng Anh của <b>Cô Mai Huỳnh</b> và sử dụng <b>đăng nhập bằng Google</b>.</p>
        <ul class="list-disc pl-5 space-y-2">
          <li><b>Bước 1:</b> Nhấn <b>Đăng nhập bằng Google</b> và chọn đúng Gmail đã đăng ký với cô Mai.</li>
          <li><b>Bước 2:</b> Nếu Gmail chưa có trong lớp, nhập <b>Mã tham gia lớp</b> (VD: <code>12A1-K7M2Q9</code>) và <b>Họ và tên thật</b> của em.</li>
          <li><b>Hỗ trợ:</b> Nhắn trực tiếp Cô Mai Huỳnh qua email <a href="mailto:huynhmai.edu@gmail.com" class="font-bold underline" style="color: var(--color-accent);">huynhmai.edu@gmail.com</a>.</li>
        </ul>
      </div>`,"max-w-md")}function F(){if(s.screen!=="login")try{d.history?.state?.portalView!=="login"&&(d.history.pushState({portalView:"login"},"",d.location.href),s.pushedLoginHistory=!0)}catch{}s.screen="login",s.loginError="",s.socialFlow=null,c()}function G(e={}){if(!e.fromPopstate&&s.pushedLoginHistory&&d.history?.state?.portalView==="login"){s.pushedLoginHistory=!1;try{d.history.back();return}catch{}}s.pushedLoginHistory=!1,s.screen="welcome",s.loginError="",s.socialFlow=null,c()}async function V(e){const t=e.sessionToken||e.token||"";if(!t||!e.user)return;const n={sessionToken:t,currentUser:e.user,screen:e.user.role==="teacher"?"teacher":"student"};try{sessionStorage.setItem(E,JSON.stringify(n))}catch{}const o=document.getElementById("app");o&&(o.innerHTML='<div class="min-h-screen flex items-center justify-center p-6 text-center"><div class="text-sm font-bold text-ink-navy">Đang mở không gian lớp học Ms. Mai Huynh English...</div></div>'),await D()}async function re({provider:e="google",accessToken:t=""}){s.loginSubmitting=!0,s.loginError="",c();try{const n=await fetch("/api/social/auth",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({provider:e,accessToken:t})}),o=await n.json().catch(()=>({}));if(s.loginSubmitting=!1,!n.ok||!o.ok){s.loginError=o.error||"Không thể đăng nhập bằng Google. Vui lòng thử lại.",c();return}if(o.status==="logged_in"){await V(o);return}if(s.screen="login",o.status==="pending_approval"){const i=o.request||{};s.socialFlow={step:"pending_approval",claimToken:o.claimToken||"",email:i.email||o.email||o.socialEmail||"",displayName:i.name||o.displayName||"",className:i.className||"",joinCode:i.joinCode||"",request:i,loading:!1,error:""}}else s.socialFlow={step:"not_enrolled",claimToken:o.claimToken||"",email:o.email||o.socialEmail||o.socialId||"",studentFullName:"",codeChars:Array(10).fill(""),loading:!1,error:"",errorField:""};c()}catch{s.loginSubmitting=!1,s.loginError="Không thể kết nối máy chủ để xác thực. Vui lòng thử lại.",c()}}function O(){s.loginError="";try{if(d.google?.accounts?.oauth2)s.loginSubmitting=!0,c(),d.google.accounts.oauth2.initTokenClient({client_id:R,scope:"email profile openid",prompt:"select_account",callback:async t=>{if(t?.error||!t?.access_token){s.loginSubmitting=!1,s.loginError="Đăng nhập Google chưa hoàn tất hoặc đã bị hủy.",c();return}await re({provider:"google",accessToken:t.access_token})},error_callback:()=>{s.loginSubmitting=!1,s.loginError="Cửa sổ đăng nhập Google đã bị đóng.",c()}}).requestAccessToken();else{const e=`${d.location.origin}${d.location.pathname}`;d.location.href=`https://accounts.google.com/o/oauth2/v2/auth?client_id=${encodeURIComponent(R)}&redirect_uri=${encodeURIComponent(e)}&response_type=token&scope=${encodeURIComponent("email profile openid")}&prompt=select_account&state=google`}}catch{s.loginSubmitting=!1,s.loginError="Không thể mở cửa sổ đăng nhập Google.",c()}}async function de(){const e=s.socialFlow;if(!e||e.step!=="not_enrolled"||e.loading)return;const t=Array.from(document.querySelectorAll(".glogin-code-cell"));t.length===10&&(e.codeChars=t.map(g=>String(g.value||"").replace(/[^A-Za-z0-9]/g,"").toUpperCase().slice(0,1)));const n=document.getElementById("glogin-student-name");n&&(e.studentFullName=String(n.value||""));const o=String(e.studentFullName||"").trim(),i=(e.codeChars||[]).join("").replace(/[^A-Za-z0-9]/g,"").toUpperCase();if(i.length<6){e.errorField="code",e.error="Vui lòng nhập đầy đủ mã tham gia lớp mà cô Mai đã gửi (VD: 12A1-K7M2Q9).",c(),document.querySelectorAll(".glogin-code-cell")[0]?.focus();return}if(o.length<2){e.errorField="name",e.error="Vui lòng nhập họ và tên thật của em để cô Mai nhận ra và duyệt vào lớp.",c(),document.getElementById("glogin-student-name")?.focus();return}const a=i.length>4?`${i.slice(0,4)}-${i.slice(4)}`:i;e.loading=!0,e.error="",e.errorField="",c();try{const g=await fetch("/api/join/request",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({claimToken:e.claimToken||"",joinCode:a,name:o})}),r=await g.json().catch(()=>({}));if(!s.socialFlow)return;if(e.loading=!1,!g.ok||!r.ok){e.errorField=g.status===400&&String(r.error||"").toLowerCase().includes("họ và tên")?"name":"code",e.error=r.error||"Mã tham gia lớp chưa chính xác hoặc không còn hiệu lực.",c();return}if(r.status==="logged_in"){await V(r);return}if(r.status==="pending_approval"){const h=r.request||{};s.socialFlow={step:"pending_approval",claimToken:r.claimToken||e.claimToken||"",email:h.email||e.email||"",displayName:h.name||o,className:h.className||"",joinCode:h.joinCode||a,request:h,loading:!1,error:""},c(),H("Đã gửi yêu cầu vào lớp cho cô Mai!","success")}}catch{s.socialFlow&&(s.socialFlow.loading=!1,s.socialFlow.error="Không thể kết nối máy chủ. Vui lòng thử lại.",c())}}async function ge(){const e=s.socialFlow;if(!(!e||e.step!=="pending_approval"||e.loading)){e.loading=!0,e.error="",c();try{const t=await fetch("/api/join/check",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({claimToken:e.claimToken||""})}),n=await t.json().catch(()=>({}));if(!s.socialFlow)return;if(e.loading=!1,!t.ok||!n.ok){e.error=n.error||"Không thể kiểm tra trạng thái duyệt.",c();return}if(n.status==="logged_in"){await V(n);return}e.error="Cô Mai chưa duyệt yêu cầu này. Em vui lòng chờ thêm chút nhé.",c()}catch{s.socialFlow&&(s.socialFlow.loading=!1,s.socialFlow.error="Không thể kết nối máy chủ.",c())}}}function ue(){return`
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
    `}function fe(){return"bus"}function he(){return`
      <header class="welcome-floating-header">
        <div class="welcome-floating-pill">
          <button type="button" id="brand-home-btn" class="brand-lockup-btn flex items-center gap-2 sm:gap-2.5 text-left cursor-pointer group min-w-0 shrink" aria-label="Ms. Mai Huynh English — Trang chủ cổng lớp học">
            <img src="/assets/logo-mai-160.webp" alt="Ms. Mai Huynh English" class="brand-logo-img shrink-0" />
            <span class="hidden sm:block leading-tight truncate">
              <span class="block text-sm font-extrabold text-ink-navy font-display tracking-tight truncate">Ms. Mai Huynh English</span>
              <span class="block text-xs font-bold text-ink-muted truncate">Lớp học Cô Mai Huỳnh</span>
            </span>
          </button>
          <span class="welcome-nav-divider" aria-hidden="true"></span>
          <div class="welcome-nav-actions">
            <a href="/" class="welcome-nav-settings-btn welcome-nav-home-btn" title="Về trang chủ Ms. Mai Huynh English" aria-label="Về trang chủ">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4 shrink-0" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.8V20a1 1 0 0 0 1 1h4.5v-6h3v6H18a1 1 0 0 0 1-1V9.8"/></svg>
              <span>Trang chủ</span>
            </a>
            <button type="button" data-open-settings="menu" class="welcome-nav-settings-btn cursor-pointer" title="Cài đặt giao diện" aria-label="Cài đặt">
              ${l.settings}
              <span>Cài đặt</span>
            </button>
            <button type="button" id="btn-top-login" class="welcome-nav-login-btn inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer">
              ${l.login}<span>Đăng nhập</span>
            </button>
          </div>
        </div>
      </header>
      <main class="flex-1 flex flex-col">
        <section class="hero-backdrop welcome-stage hero-bus-bg" aria-labelledby="welcome-heading">
          <div class="welcome-stage-inner max-w-6xl mx-auto px-4 sm:px-6">
            <div class="welcome-copy-zone">
              <div class="welcome-eyebrow-pill inline-flex items-center gap-2 max-w-full px-3.5 py-1.5 rounded-full text-xs font-extrabold">
                <span class="w-2 h-2 rounded-full bg-brand-red" aria-hidden="true"></span>
                <span>Cổng học tập · Cô Mai Huỳnh</span>
              </div>
              <h1 id="welcome-heading" class="font-display hero-title">Chào mừng các em<br />học sinh đến với<br />lớp học của <span class="hero-accent-word">cô Mai</span></h1>
              <p class="hero-tagline">Tri thức là chìa khóa mở ra tương lai.</p>
              <div class="welcome-cta-row flex flex-wrap items-center gap-4 pt-1">
                <button type="button" id="btn-hero-start" class="btn-ink-pill text-sm md:text-base px-7 py-3.5 inline-flex items-center gap-2.5 cursor-pointer">
                  ${l.login}<span>Đăng nhập vào lớp học</span>
                </button>
                <span class="welcome-cta-dash hidden sm:inline-block" aria-hidden="true"></span>
                <div class="welcome-cta-stamp hidden sm:block">${ue()}</div>
              </div>
            </div>
          </div>
        </section>
      </main>
    `}function pe(){const e=s.socialFlow;if(e&&e.step==="not_enrolled"){const t=Array.isArray(e.codeChars)&&e.codeChars.length===10?e.codeChars:Array(10).fill(""),n=!!(e.error&&e.errorField==="code"),o=!!(e.error&&e.errorField==="name"),i=a=>`<input id="glogin-code-${a}" type="text" maxlength="1" autocomplete="off" autocapitalize="characters" spellcheck="false" data-glogin-cell="${a}" class="glogin-code-cell${n?" is-error":""}" value="${u(t[a]||"")}" aria-label="Ký tự mã lớp thứ ${a+1}" ${e.loading?"disabled":""} />`;return`
        <img src="/assets/logo-mai-160.webp" alt="Ms. Mai Huynh English" class="glogin-logo is-compact" />
        <h1 class="glogin-title">Tham gia lớp học cô Mai</h1>
        <p class="glogin-sub">Nhập mã lớp và họ tên thật để cô Mai nhận ra và duyệt em vào lớp.</p>
        <div class="glogin-account-chip">
          <div class="glogin-account-info"><span class="glogin-account-icon">${l.mail}</span><span class="glogin-account-email">${u(e.email||"")}</span></div>
          <button type="button" id="btn-glogin-switch-email" class="glogin-switch-link cursor-pointer" ${e.loading?"disabled":""}>Đổi email</button>
        </div>
        <div class="glogin-join-steps">
          <div class="glogin-step-block">
            <label for="glogin-code-0" class="glogin-step-head"><span class="glogin-step-num" aria-hidden="true">1</span><span>Mã tham gia lớp cô Mai đã gửi</span></label>
            <div class="glogin-code-grid">${[0,1,2,3].map(i).join("")}<span class="glogin-code-dash">-</span>${[4,5,6,7,8,9].map(i).join("")}</div>
          </div>
          <div class="glogin-step-block">
            <label for="glogin-student-name" class="glogin-step-head"><span class="glogin-step-num" aria-hidden="true">2</span><span>Họ và tên của em</span></label>
            <input id="glogin-student-name" type="text" autocomplete="name" maxlength="80" placeholder="VD: Nguyễn Minh Anh" class="glogin-name-input${o?" is-error":""}" value="${u(e.studentFullName||"")}" ${e.loading?"disabled":""} />
            <p class="glogin-field-hint">Điền đúng họ tên thật để cô Mai biết em là ai khi duyệt vào lớp.</p>
          </div>
        </div>
        ${e.error?`<div id="login-error-box" class="glogin-error-msg">${u(e.error)}</div>`:""}
        <button type="button" id="btn-glogin-submit-join" class="glogin-primary-btn cursor-pointer" ${e.loading?"disabled":""}>${e.loading?"Đang gửi yêu cầu...":"Gửi yêu cầu vào lớp"}</button>
      `}if(e&&e.step==="pending_approval"){const t=String(e.displayName||e.email||"Học sinh").trim();return`
        <div class="glogin-hourglass-circle" aria-hidden="true">${l.hourglass}</div>
        <h1 class="glogin-title">Đã gửi yêu cầu cho cô Mai</h1>
        <p class="glogin-sub">${e.className?`Khi cô duyệt, em sẽ tự động vào được lớp <strong>${u(e.className)}</strong>.`:"Khi cô duyệt, em sẽ tự động vào được lớp học."}</p>
        <div class="glogin-summary-card">
          <div class="glogin-summary-hero">
            <div class="glogin-summary-avatar">${u(t.slice(0,1).toUpperCase()||"H")}</div>
            <div class="glogin-summary-hero-meta"><div class="glogin-summary-hero-name">${u(t)}</div><div class="glogin-summary-hero-email">${u(e.email||"—")}</div></div>
            <span class="glogin-status-pill">Chờ duyệt</span>
          </div>
          <div class="glogin-summary-divider"></div>
          <div class="glogin-summary-row"><span class="glogin-summary-label">Lớp đăng ký</span><span class="glogin-summary-val">${u(e.className?`Lớp ${e.className}`:"—")}</span></div>
          <div class="glogin-summary-row"><span class="glogin-summary-label">Mã tham gia</span><span class="glogin-summary-val tabular-nums">${u(e.joinCode||"—")}</span></div>
        </div>
        ${e.error?`<div id="login-error-box" class="glogin-error-msg mb-3">${u(e.error)}</div>`:""}
        <button type="button" id="btn-glogin-check-status" class="glogin-primary-btn cursor-pointer" style="margin-top:0;" ${e.loading?"disabled":""}>${e.loading?"Đang kiểm tra...":"Kiểm tra cô đã duyệt chưa"}</button>
        <button type="button" id="btn-glogin-use-other" class="glogin-help-link cursor-pointer">Dùng email khác</button>
      `}return`
      <img src="/assets/logo-mai-160.webp" alt="Ms. Mai Huynh English" class="glogin-logo" />
      <div class="glogin-eyebrow-pill">Cổng học tập · Cô Mai Huỳnh</div>
      <h1 class="glogin-title">Đăng nhập lớp học</h1>
      <p class="glogin-sub">Dùng tài khoản Google mà cô Mai đã đăng ký cho&nbsp;em.</p>
      <button type="button" id="btn-login-google" class="glogin-google-btn cursor-pointer" ${s.loginSubmitting?"disabled":""}>${l.googleLogo}<span>${s.loginSubmitting?"Đang kết nối Google...":"Đăng nhập bằng Google"}</span></button>
      ${s.loginError?`<div id="login-error-box" class="glogin-error-msg">${u(s.loginError)}</div>`:""}
      <div class="glogin-trust-row"><span class="glogin-trust-pill">${l.check}<span>Không cần nhớ mật khẩu</span></span><span class="glogin-trust-pill">${l.shield}<span>An toàn hơn</span></span></div>
      <button type="button" id="btn-register-help" data-open-login-help="1" class="glogin-help-link cursor-pointer">Chưa vào được? Xem hướng dẫn</button>
    `}function me(){const e=m().colorMode==="dark",t=s.socialFlow,n=!!(t&&(t.step==="not_enrolled"||t.step==="pending_approval"));return`
      <div class="glogin-page">
        <header class="glogin-topbar">
          <button type="button" id="btn-back-welcome" class="glogin-back-pill cursor-pointer" aria-label="Quay lại trang chào cổng lớp học" title="Quay lại">${l.backArrow}<span>Quay lại</span></button>
          <div class="glogin-topbar-actions">
            <button type="button" data-open-settings="menu" class="glogin-settings-pill cursor-pointer" title="Cài đặt giao diện" aria-label="Cài đặt">${l.settings}<span>Cài đặt</span></button>
            <button type="button" id="btn-login-theme-toggle" class="glogin-mode-btn cursor-pointer" title="${e?"Chuyển sang Nền sáng":"Chuyển sang Nền tối"}" aria-label="${e?"Chuyển sang Nền sáng":"Chuyển sang Nền tối"}">${e?l.sun:l.moon}</button>
          </div>
        </header>
        <main class="glogin-main">
          <div class="glogin-card ${n?"is-form-step":"is-google-home"}" id="login-card-box">${pe()}</div>
        </main>
      </div>
    `}function c(){z(m());const e=document.getElementById("app");e&&(e.innerHTML=s.screen==="login"?me():he(),be())}function be(){document.getElementById("brand-home-btn")?.addEventListener("click",()=>{s.screen!=="welcome"&&G()}),document.getElementById("btn-top-login")?.addEventListener("click",F),document.getElementById("btn-hero-start")?.addEventListener("click",F),document.getElementById("btn-back-welcome")?.addEventListener("click",()=>G()),document.getElementById("btn-login-theme-toggle")?.addEventListener("click",()=>{const n=m().colorMode==="dark"?"light":"dark";f({colorMode:n}),c()}),document.querySelectorAll("[data-open-settings]").forEach(n=>{n.addEventListener("click",()=>{j(n.getAttribute("data-open-settings")||"menu")})}),document.getElementById("btn-login-google")?.addEventListener("click",O),document.getElementById("btn-glogin-switch-email")?.addEventListener("click",O),document.getElementById("btn-glogin-use-other")?.addEventListener("click",O),document.getElementById("btn-glogin-submit-join")?.addEventListener("click",de),document.getElementById("btn-glogin-check-status")?.addEventListener("click",ge);const e=Array.from(document.querySelectorAll(".glogin-code-cell"));if(e.length===10&&s.socialFlow?.step==="not_enrolled"){const n=(o,i)=>{const a=String(o||"").replace(/[^A-Za-z0-9]/g,"").toUpperCase();if(!a)return;const g=a.length>=6||String(o||"").includes("-")?0:i;for(let h=0;h<a.length&&g+h<10;h+=1)s.socialFlow.codeChars[g+h]=a[h],e[g+h].value=a[h];const r=document.getElementById("glogin-student-name");g+a.length>=10&&r&&!r.value.trim()&&r.focus()};e.forEach((o,i)=>{o.oninput=a=>{const g=String(a.target.value||"").replace(/[^A-Za-z0-9]/g,"").toUpperCase();if(g.length>1)return n(g,i);const r=g.slice(0,1);a.target.value=r,s.socialFlow.codeChars[i]=r,r&&i<9?e[i+1].focus():r&&i===9&&document.getElementById("glogin-student-name")?.focus()},o.onpaste=a=>{a.preventDefault(),n((a.clipboardData||d.clipboardData)?.getData("text")||"",i)}})}const t=document.getElementById("glogin-student-name");t&&s.socialFlow&&(t.oninput=n=>{s.socialFlow.studentFullName=String(n.target.value||""),t.classList.remove("is-error")})}function ve(){try{if(x||document.cookie.includes("ms_mai_cookie_consent=")||localStorage.getItem(y)||sessionStorage.getItem(y)||document.getElementById("cookie-consent-banner"))return;const e=document.createElement("div");e.id="cookie-consent-banner",e.className="cookie-consent-banner",e.setAttribute("role","region"),e.setAttribute("aria-label","Thông báo Cookie"),e.innerHTML=`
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
      `,document.body.appendChild(e);const t=n=>{if(x=n,n==="declined"){try{document.cookie="ms_mai_cookie_consent=declined; path=/; SameSite=Lax",sessionStorage.setItem(y,"declined")}catch{}se()}else{try{document.cookie="ms_mai_cookie_consent=accepted; path=/; max-age=15552000; SameSite=Lax",sessionStorage.removeItem(y),localStorage.setItem(y,"accepted")}catch{}f(m())}e.remove()};document.getElementById("btn-cookie-decline")?.addEventListener("click",()=>t("declined")),document.getElementById("btn-cookie-accept")?.addEventListener("click",()=>t("accepted"))}catch{}}const T=_?{signal:_.signal}:void 0;d.addEventListener("popstate",e=>{s.screen==="login"&&e?.state?.portalView!=="login"?G({fromPopstate:!0}):s.screen==="welcome"&&e?.state?.portalView==="login"&&(s.screen="login",c())},T),document.addEventListener("keydown",e=>{if(e.key==="Escape"){const t=document.getElementById("modal-root");t&&t.innerHTML&&B()}},T),document.addEventListener("click",e=>{if(e.target?.closest?.("[data-open-login-help], #btn-register-help")){e.preventDefault(),ce();return}e.target?.closest?.("[data-legal-doc]")&&(e.preventDefault(),j("legal",{mobileView:"detail"}))},T);function Z(){c(),ve();try{const e=new URLSearchParams(d.location.search||"");(e.get("legal")==="privacy"||e.get("legal")==="terms")&&j("legal",{mobileView:"detail"})}catch{}}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Z,T):Z()})(window);
