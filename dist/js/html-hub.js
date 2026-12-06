(()=>{"use strict";const S=[],B=new Set(["/assets/card-html-game.svg","/assets/card-sky-emerald-pattern.svg","/assets/card-gold-orange-pattern.svg","/assets/card-pink-plum-pattern.svg"]),I={game:"assets/card-html-game.svg",doc:"assets/card-sky-emerald-pattern.svg"},$=new Set(["crimson","cobalt","emerald"]);let y=S.slice();window.DEFAULT_HTML_LIBRARY_ITEMS=S,window.HTML_LIBRARY_ITEMS=y;const z=[{key:"all",label:"T\u1EA5t c\u1EA3"},{key:"game",label:"Game vui HTML"},{key:"doc",label:"T\xE0i li\u1EC7u HTML"}];function o(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function H(e){return!e||/^\/\//.test(e)||/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(e)||e.includes("\\")||e.includes("..")||/[\x00-\x1f]/.test(e)}function A(e,t){const s=I[t==="game"?"game":"doc"],i=String(e||"").trim();if(H(i))return s;const n="/"+i.replace(/^\/+/,"");return B.has(n)?i.startsWith("/")?n:n.slice(1):s}function M(e){const t=String(e||"").trim();if(H(t))return"";const s="/"+t.replace(/^\/+/,"");return!s.startsWith("/html-apps/")&&!s.startsWith("/html-docs/")?"":t.startsWith("/")?s:s.slice(1)}function C(e){const s=((e&&e.fileName?String(e.fileName).trim():"")||(e&&e.file?String(e.file).split("?")[0].split("#")[0].split("/").pop():"")||`${e&&e.id||"tai-lieu"}.html`).split(/[\\/]/).pop().replace(/[\x00-\x1f<>:"/\\|?*]+/g,"-").replace(/^\.+/,"").trim(),i=String(e&&e.id||"tai-lieu").replace(/[^a-zA-Z0-9_-]/g,"-")||"tai-lieu",n=s||i;return/\.(html|htm)$/i.test(n)?n:`${n}.html`}function N(e){if(!e||typeof e!="object")return null;const t=String(e.id||"").trim();if(!t)return null;const s=e.category==="game"?"game":"doc",i=e.status==="soon"?"soon":"live",n=M(e.file);if(i==="live"&&!n)return null;const c=$.has(e.tone)?e.tone:s==="game"?"crimson":"cobalt",l=String(e.categoryLabel||"").trim()||(s==="game"?"Game vui HTML":"T\xE0i li\u1EC7u HTML"),g=String(e.title||"").trim()||"T\xE0i li\u1EC7u HTML",d=String(e.summary||"").trim(),u=A(e.cover,s),p=String(e.fileName||"").trim(),h=String(e.fileSize||"").trim(),f=Array.isArray(e.tags)?e.tags.map(b=>String(b||"").trim()).filter(Boolean).slice(0,8):[],v=Number(e.createdAtMs)||0,L=String(e.createdAt||"").trim();return{id:t,title:g,category:s,categoryLabel:l,status:i,tone:c,file:n,fileName:p,fileSize:h,cover:u,summary:d,tags:f,createdAt:L,createdAtMs:v}}function R(e){const t=new Set,s=(Array.isArray(e)?e:[]).map(N).filter(Boolean).sort((l,g)=>(g.createdAtMs||0)-(l.createdAtMs||0)),i=[];for(const l of s)t.has(l.id)||(t.add(l.id),i.push(l));const n=[],c=[];for(const l of S)t.has(l.id)||(t.add(l.id),l.status==="soon"?c.push(l):n.push(l));return[...i,...n,...c]}function E(e){return String(e||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d")}function k(e,t){return t==="all"?!0:t==="soon"?e.status==="soon":e.category===t}function D(e,t){if(!t)return!0;const s=E(t.trim());return s?E([e.title,e.categoryLabel,e.summary,...e.tags||[]].join(" ")).includes(s):!0}function O(e,t,s=""){return`
      <button type="button" class="hd-btn ${t}" ${s}>
        <svg class="hd-btn-bg" viewBox="0 0 220 52" preserveAspectRatio="none" aria-hidden="true">
          <path d="M 18 4 L 74 2 L 146 3 L 200 2 C 213 5 219 16 218 28 C 217 41 208 49 194 50 L 122 51 L 46 49 L 20 50 C 7 47 1 37 2 24 C 3 12 8 6 18 4 Z"/>
        </svg>
        <span class="hd-btn-label">${o(e)}</span>
      </button>
    `}function x(){return document.documentElement.dataset.motion||window.hdMotionTier||"full"}function V(e,t=0,s=!1){const i=$.has(e.tone)?e.tone:"cobalt",n=A(e.cover,e.category),c=M(e.file),l=e.status==="live"&&!!c,g=x(),d=s?" hd-card-enter":"",u=s?` style="animation-delay:${g==="full"?Math.min(t,6)*45:0}ms"`:"";if(l){const p=e.category==="game"?"M\u1EDF ch\u01A1i ngay":"Xem ngay",h=i==="emerald"?"hd-btn--moss":i==="cobalt"?"hd-btn--cobalt":"hd-btn--crimson",f=e.category==="game"?"Ch\u01A1i tr\u1EF1c ti\u1EBFp \xB7 HTML5":"M\u1EDF xem \xB7 HTML5",v=C({...e,file:c}),L=Array.isArray(e.tags)?e.tags:[];return`
        <article class="hd-html-card hd-html-card--live hd-html-card--${o(i)}${d}"${u}>
          <div class="hd-html-card-media">
            <img src="${o(n)}" alt="${o(e.title)}" width="600" height="450" loading="lazy">
            <span class="hd-html-status-pill hd-html-status-pill--live">
              <span class="hd-live-dot" aria-hidden="true"></span>
              <span>${o(f)}</span>
            </span>
          </div>
          <div class="hd-html-card-body">
            <div class="hd-html-card-top">
              <span class="hd-html-kicker">${o(e.categoryLabel)}</span>
              <span class="hd-html-file-chip">.HTML</span>
            </div>
            <h3>${o(e.title)}</h3>
            <p>${o(e.summary)}</p>
            <div class="hd-html-tags">
              ${L.map(b=>`<span class="hd-peach-pill">${o(b)}</span>`).join("")}
            </div>
            <div class="hd-html-actions">
              ${O(p,h,`data-open-html="${o(e.id)}"`)}
              <div class="hd-html-secondary-links">
                <a class="hd-html-link-pill" href="${o(c)}" target="_blank" rel="noopener">M\u1EDF tab m\u1EDBi</a>
                <a class="hd-html-link-pill hd-html-link-pill--download" href="${o(c)}" download="${o(v)}">T\u1EA3i file .html</a>
              </div>
            </div>
          </div>
        </article>
      `}return`
      <article class="hd-html-card hd-html-card--soon hd-html-card--${o(i)}${d}"${u}>
        <div class="hd-editorial-frame hd-html-soon-frame">
          <img class="hd-editorial-bg" src="${o(n)}" alt="" aria-hidden="true" width="600" height="450" loading="lazy">
          <div class="hd-editorial-inner">
            <div class="hd-editorial-top">
              <span class="hd-editorial-kicker">${o(e.categoryLabel)}</span>
              <span class="hd-editorial-badge">C\xF4 Mai Hu\u1EF3nh</span>
            </div>
            <div class="hd-editorial-headline">${o(e.title)}</div>
            <div class="hd-editorial-pills">
              <span class="hd-soon-badge">S\u1EAFp ra m\u1EAFt</span>
              <span class="hd-peach-pill">.HTML</span>
            </div>
          </div>
        </div>
        <div class="hd-html-card-body">
          <div class="hd-html-card-top">
            <span class="hd-html-kicker">${o(e.categoryLabel)}</span>
            <span class="hd-soon-badge">S\u1EAFp ra m\u1EAFt</span>
          </div>
          <h3>${o(e.title)}</h3>
          <p>${o(e.summary)}</p>
          <div class="hd-html-soon-note">C\xF4 Mai Hu\u1EF3nh \u0111ang bi\xEAn so\u1EA1n \u2014 s\u1EBD s\u1EDBm m\u1EDF t\u1EA1i \u0111\xE2y.</div>
        </div>
      </article>
    `}function j(){let e=document.getElementById("hd-html-viewer");return e||(e=document.createElement("dialog"),e.id="hd-html-viewer",e.className="hd-html-viewer",e.setAttribute("aria-labelledby","hd-viewer-title"),e.innerHTML=`
      <div class="hd-viewer-shell">
        <header class="hd-viewer-bar">
          <div class="hd-viewer-meta">
            <span id="hd-viewer-category" class="hd-html-kicker">Game vui HTML</span>
            <h2 id="hd-viewer-title">Tr\xECnh xem t\u01B0\u01A1ng t\xE1c HTML</h2>
          </div>
          <div class="hd-viewer-controls">
            <button type="button" id="hd-viewer-fullscreen" class="hd-viewer-btn">To\xE0n m\xE0n h\xECnh</button>
            <a id="hd-viewer-newtab" class="hd-viewer-btn" href="#" target="_blank" rel="noopener">M\u1EDF tab m\u1EDBi</a>
            <a id="hd-viewer-download" class="hd-viewer-btn hd-viewer-btn--emerald" href="#" download>T\u1EA3i file .html</a>
            <button type="button" id="hd-viewer-close" class="hd-viewer-btn hd-viewer-btn--close" aria-label="\u0110\xF3ng tr\xECnh xem">\u0110\xF3ng \xD7</button>
          </div>
        </header>
        <div class="hd-viewer-stage">
          <iframe id="hd-viewer-frame" class="hd-viewer-frame" title="N\u1ED9i dung t\u01B0\u01A1ng t\xE1c HTML" src="about:blank"></iframe>
        </div>
      </div>
    `,document.body.appendChild(e),e)}function G(){const e=j(),t=e.querySelector(".hd-viewer-shell"),s=e.querySelector("#hd-viewer-title"),i=e.querySelector("#hd-viewer-category"),n=e.querySelector("#hd-viewer-fullscreen"),c=e.querySelector("#hd-viewer-newtab"),l=e.querySelector("#hd-viewer-download"),g=e.querySelector("#hd-viewer-close"),d=e.querySelector("#hd-viewer-frame");let u=null,p=!1,h=null;function f(){if(!n)return;const a=!!document.fullscreenElement||e.classList.contains("is-expanded");n.textContent=a?"Thu g\u1ECDn":"To\xE0n m\xE0n h\xECnh"}function v(){h&&(window.clearTimeout(h),h=null),p=!1,e.classList.remove("is-open","is-closing","is-expanded"),d&&(d.src="about:blank"),document.fullscreenElement&&document.exitFullscreen&&document.exitFullscreen().catch(()=>{}),f(),u&&typeof u.focus=="function"&&u.focus(),u=null}function L(){!e.open||p||(x()==="full"?(p=!0,e.classList.remove("is-open"),e.classList.add("is-closing"),h=window.setTimeout(()=>{e.open?e.close():v()},160)):e.close())}function b(a,m){const r=M(a&&a.file);if(!a||!r)return;h&&(window.clearTimeout(h),h=null),p=!1,u=m||null;const w=C({...a,file:r});s&&(s.textContent=a.title||""),i&&(i.textContent=a.categoryLabel||""),c&&(c.href=r),l&&(l.href=r,l.setAttribute("download",w)),d&&(d.title=a.title||"N\u1ED9i dung t\u01B0\u01A1ng t\xE1c HTML",d.src=r),e.classList.remove("is-closing","is-open"),e.open||e.showModal(),requestAnimationFrame(()=>{e.classList.add("is-open")}),f(),g?.focus()}return g?.addEventListener("click",L),n?.addEventListener("click",async()=>{try{document.fullscreenElement?(await document.exitFullscreen(),e.classList.remove("is-expanded")):t&&t.requestFullscreen?await t.requestFullscreen():e.classList.toggle("is-expanded")}catch{e.classList.toggle("is-expanded")}f()}),document.addEventListener("fullscreenchange",f),e.addEventListener("click",a=>{a.target===e&&L()}),e.addEventListener("close",v),{openViewer:b,closeViewer:L}}async function U(){try{const e=await fetch("/api/public/html-library",{cache:"no-store"});if(!e.ok)return null;const t=await e.json();if(t&&t.ok===!0&&Array.isArray(t.items))return t.items}catch{}return null}function F(){const e=document.querySelectorAll("[data-html-hub]");if(!e.length)return;const t=U(),s=G(),i=[];e.forEach((n,c)=>{const g=(n.dataset.hubMode||"home")==="full";let d="all",u="";const p=`hd-hub-search-${c+1}`;n.classList.add("hd-html-hub"),n.innerHTML=`
        <div class="hd-hub-toolbar">
          <div class="hd-hub-filters" role="group" aria-label="L\u1ECDc t\xE0i li\u1EC7u v\xE0 tr\xF2 ch\u01A1i HTML">
            ${z.map(a=>{const m=y.filter(r=>k(r,a.key)).length;return`
                <button type="button" class="hd-hub-filter-btn${a.key==="all"?" is-active":""}" data-filter="${a.key}" aria-pressed="${a.key==="all"?"true":"false"}">
                  <span>${o(a.label)}</span>
                  <span class="hd-hub-count">${m}</span>
                </button>
              `}).join("")}
          </div>
          ${g?`
            <div class="hd-hub-search">
              <label class="hd-sr-only" for="${p}">T\xECm ki\u1EBFm t\xE0i li\u1EC7u ho\u1EB7c game HTML</label>
              <svg class="hd-hub-search-icon" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/>
              </svg>
              <input id="${p}" type="search" placeholder="T\xECm game vui ho\u1EB7c t\xE0i li\u1EC7u HTML..." autocomplete="off">
            </div>
          `:""}
        </div>
        <div class="hd-hub-grid" data-hub-grid></div>
      `;const h=n.querySelector("[data-hub-grid]"),f=n.querySelectorAll(".hd-hub-filter-btn"),v=n.querySelector(`#${p}`);function L(){f.forEach(a=>{const m=a.dataset.filter||"all",r=a.querySelector(".hd-hub-count");r&&(r.textContent=String(y.filter(w=>k(w,m)).length))})}function b(a=!1){const m=y.filter(r=>k(r,d)&&D(r,u));if(y.length===0){h.innerHTML=`
            <div class="hd-hub-empty hd-card-enter">
              <p><strong>Kho T\xE0i li\u1EC7u &amp; Game HTML hi\u1EC7n \u0111ang tr\u1ED1ng.</strong><br>C\xE1c t\xE0i li\u1EC7u v\xE0 tr\xF2 ch\u01A1i t\u01B0\u01A1ng t\xE1c m\u1EDBi C\xF4 Mai Hu\u1EF3nh \u0111\u0103ng t\u1EA3i s\u1EBD hi\u1EC3n th\u1ECB t\u1EF1 \u0111\u1ED9ng ngay t\u1EA1i \u0111\xE2y.</p>
            </div>
          `;return}if(!m.length){h.innerHTML=`
            <div class="hd-hub-empty hd-card-enter">
              <p>Ch\u01B0a t\xECm th\u1EA5y m\u1EE5c ph\xF9 h\u1EE3p v\u1EDBi t\u1EEB kh\xF3a c\u1EE7a b\u1EA1n.</p>
              <button type="button" class="hd-hub-filter-btn is-active" data-reset-hub>Xem t\u1EA5t c\u1EA3 m\u1EE5c HTML</button>
            </div>
          `;return}h.innerHTML=m.map((r,w)=>V(r,w,a)).join(""),typeof window.hdObserveMotion=="function"&&window.hdObserveMotion(h)}f.forEach(a=>{a.addEventListener("click",()=>{d=a.dataset.filter||"all",f.forEach(m=>{const r=m.dataset.filter===d;m.classList.toggle("is-active",r),m.setAttribute("aria-pressed",String(r))}),b(!0)})}),v?.addEventListener("input",()=>{u=v.value,b(!0)}),h.addEventListener("click",a=>{if(a.target.closest("[data-reset-hub]")){d="all",u="",v&&(v.value=""),f.forEach(T=>{const q=T.dataset.filter==="all";T.classList.toggle("is-active",q),T.setAttribute("aria-pressed",String(q))}),b(!0);return}const r=a.target.closest("[data-open-html]");if(!r)return;const w=r.dataset.openHtml,_=y.find(T=>T.id===w);_&&s.openViewer(_,r)}),b(!1),i.push({updateCounts:L,renderGrid:b})}),t.then(n=>{if(!n)return;const c=R(n),l=JSON.stringify(c)!==JSON.stringify(y);y=c,window.HTML_LIBRARY_ITEMS=y,l&&i.forEach(({updateCounts:g,renderGrid:d})=>{g(),d(!0)})})}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",F):F()})();
