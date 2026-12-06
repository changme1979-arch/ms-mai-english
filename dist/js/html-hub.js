(()=>{"use strict";const S=[],B=new Set(["/assets/card-html-game.svg","/assets/card-sky-emerald-pattern.svg","/assets/card-gold-orange-pattern.svg","/assets/card-pink-plum-pattern.svg"]),I={game:"assets/card-html-game.svg",doc:"assets/card-sky-emerald-pattern.svg"},$=new Set(["crimson","cobalt","emerald"]);let y=S.slice();window.DEFAULT_HTML_LIBRARY_ITEMS=S,window.HTML_LIBRARY_ITEMS=y;const q=[{key:"all",label:"T\u1EA5t c\u1EA3"},{key:"game",label:"Game vui HTML"},{key:"doc",label:"T\xE0i li\u1EC7u HTML"}];function r(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function H(e){return!e||/^\/\//.test(e)||/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(e)||e.includes("\\")||e.includes("..")||/[\x00-\x1f]/.test(e)}function C(e,t){const s=I[t==="game"?"game":"doc"],a=String(e||"").trim();if(H(a))return s;const n="/"+a.replace(/^\/+/,"");return B.has(n)?a.startsWith("/")?n:n.slice(1):s}function M(e){const t=String(e||"").trim();if(H(t))return"";const s="/"+t.replace(/^\/+/,"");return!s.startsWith("/html-apps/")&&!s.startsWith("/html-docs/")?"":t.startsWith("/")?s:s.slice(1)}function U(e){const s=((e&&e.fileName?String(e.fileName).trim():"")||(e&&e.file?String(e.file).split("?")[0].split("#")[0].split("/").pop():"")||`${e&&e.id||"tai-lieu"}.html`).split(/[\\/]/).pop().replace(/[\x00-\x1f<>:"/\\|?*]+/g,"-").replace(/^\.+/,"").trim(),a=String(e&&e.id||"tai-lieu").replace(/[^a-zA-Z0-9_-]/g,"-")||"tai-lieu",n=s||a;return/\.(html|htm)$/i.test(n)?n:`${n}.html`}function z(e){if(!e||typeof e!="object")return null;const t=String(e.id||"").trim();if(!t)return null;const s=e.category==="game"?"game":"doc",a=e.status==="soon"?"soon":"live",n=M(e.file);if(a==="live"&&!n)return null;const h=$.has(e.tone)?e.tone:s==="game"?"crimson":"cobalt",i=String(e.categoryLabel||"").trim()||(s==="game"?"Game vui HTML":"T\xE0i li\u1EC7u HTML"),u=String(e.title||"").trim()||"T\xE0i li\u1EC7u HTML",o=String(e.summary||"").trim(),p=C(e.cover,s),f=String(e.fileName||"").trim(),g=String(e.fileSize||"").trim(),b=Array.isArray(e.tags)?e.tags.map(l=>String(l||"").trim()).filter(Boolean).slice(0,8):[],v=Number(e.createdAtMs)||0,L=String(e.createdAt||"").trim();return{id:t,title:u,category:s,categoryLabel:i,status:a,tone:h,file:n,fileName:f,fileSize:g,cover:p,summary:o,tags:b,createdAt:L,createdAtMs:v}}function N(e){const t=new Set,s=(Array.isArray(e)?e:[]).map(z).filter(Boolean).sort((i,u)=>(u.createdAtMs||0)-(i.createdAtMs||0)),a=[];for(const i of s)t.has(i.id)||(t.add(i.id),a.push(i));const n=[],h=[];for(const i of S)t.has(i.id)||(t.add(i.id),i.status==="soon"?h.push(i):n.push(i));return[...a,...n,...h]}function E(e){return String(e||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d")}function k(e,t){return t==="all"?!0:t==="soon"?e.status==="soon":e.category===t}function R(e,t){if(!t)return!0;const s=E(t.trim());return s?E([e.title,e.categoryLabel,e.summary,...e.tags||[]].join(" ")).includes(s):!0}function O(e,t,s=""){return`
      <button type="button" class="hd-btn ${t}" ${s}>
        <svg class="hd-btn-bg" viewBox="0 0 220 52" preserveAspectRatio="none" aria-hidden="true">
          <path d="M 18 4 L 74 2 L 146 3 L 200 2 C 213 5 219 16 218 28 C 217 41 208 49 194 50 L 122 51 L 46 49 L 20 50 C 7 47 1 37 2 24 C 3 12 8 6 18 4 Z"/>
        </svg>
        <span class="hd-btn-label">${r(e)}</span>
      </button>
    `}function A(){return document.documentElement.dataset.motion||window.hdMotionTier||"full"}function D(e,t=0,s=!1){const a=$.has(e.tone)?e.tone:"cobalt",n=C(e.cover,e.category),h=M(e.file),i=e.status==="live"&&!!h,u=A(),o=s?" hd-card-enter":"",p=s?` style="animation-delay:${u==="full"?Math.min(t,6)*45:0}ms"`:"";if(i){const f=e.category==="game"?"M\u1EDF ch\u01A1i ngay":"Xem ngay",g=a==="emerald"?"hd-btn--moss":a==="cobalt"?"hd-btn--cobalt":"hd-btn--crimson",b=e.category==="game"?"Ch\u01A1i tr\u1EF1c ti\u1EBFp \xB7 HTML5":"M\u1EDF xem \xB7 HTML5",v=Array.isArray(e.tags)?e.tags:[];return`
        <article class="hd-html-card hd-html-card--live hd-html-card--${r(a)}${o}"${p}>
          <div class="hd-html-card-media">
            <img src="${r(n)}" alt="${r(e.title)}" width="600" height="450" loading="lazy">
            <span class="hd-html-status-pill hd-html-status-pill--live">
              <span class="hd-live-dot" aria-hidden="true"></span>
              <span>${r(b)}</span>
            </span>
          </div>
          <div class="hd-html-card-body">
            <div class="hd-html-card-top">
              <span class="hd-html-kicker">${r(e.categoryLabel)}</span>
              <span class="hd-html-file-chip">.HTML</span>
            </div>
            <h3>${r(e.title)}</h3>
            <p>${r(e.summary)}</p>
            <div class="hd-html-tags">
              ${v.map(L=>`<span class="hd-peach-pill">${r(L)}</span>`).join("")}
            </div>
            <div class="hd-html-actions">
              ${O(f,g,`data-open-html="${r(e.id)}"`)}
              <div class="hd-html-secondary-links">
                <a class="hd-html-link-pill" href="${r(h)}" target="_blank" rel="noopener">M\u1EDF tab m\u1EDBi</a>
              </div>
            </div>
          </div>
        </article>
      `}return`
      <article class="hd-html-card hd-html-card--soon hd-html-card--${r(a)}${o}"${p}>
        <div class="hd-editorial-frame hd-html-soon-frame">
          <img class="hd-editorial-bg" src="${r(n)}" alt="" aria-hidden="true" width="600" height="450" loading="lazy">
          <div class="hd-editorial-inner">
            <div class="hd-editorial-top">
              <span class="hd-editorial-kicker">${r(e.categoryLabel)}</span>
              <span class="hd-editorial-badge">C\xF4 Mai Hu\u1EF3nh</span>
            </div>
            <div class="hd-editorial-headline">${r(e.title)}</div>
            <div class="hd-editorial-pills">
              <span class="hd-soon-badge">S\u1EAFp ra m\u1EAFt</span>
              <span class="hd-peach-pill">.HTML</span>
            </div>
          </div>
        </div>
        <div class="hd-html-card-body">
          <div class="hd-html-card-top">
            <span class="hd-html-kicker">${r(e.categoryLabel)}</span>
            <span class="hd-soon-badge">S\u1EAFp ra m\u1EAFt</span>
          </div>
          <h3>${r(e.title)}</h3>
          <p>${r(e.summary)}</p>
          <div class="hd-html-soon-note">C\xF4 Mai Hu\u1EF3nh \u0111ang bi\xEAn so\u1EA1n \u2014 s\u1EBD s\u1EDBm m\u1EDF t\u1EA1i \u0111\xE2y.</div>
        </div>
      </article>
    `}function V(){let e=document.getElementById("hd-html-viewer");return e||(e=document.createElement("dialog"),e.id="hd-html-viewer",e.className="hd-html-viewer",e.setAttribute("aria-labelledby","hd-viewer-title"),e.innerHTML=`
      <div class="hd-viewer-shell">
        <header class="hd-viewer-bar">
          <div class="hd-viewer-meta">
            <span id="hd-viewer-category" class="hd-html-kicker">Game vui HTML</span>
            <h2 id="hd-viewer-title">Tr\xECnh xem t\u01B0\u01A1ng t\xE1c HTML</h2>
          </div>
          <div class="hd-viewer-controls">
            <button type="button" id="hd-viewer-fullscreen" class="hd-viewer-btn">To\xE0n m\xE0n h\xECnh</button>
            <a id="hd-viewer-newtab" class="hd-viewer-btn" href="#" target="_blank" rel="noopener">M\u1EDF tab m\u1EDBi</a>
            <button type="button" id="hd-viewer-close" class="hd-viewer-btn hd-viewer-btn--close" aria-label="\u0110\xF3ng tr\xECnh xem">\u0110\xF3ng \xD7</button>
          </div>
        </header>
        <div class="hd-viewer-stage">
          <iframe id="hd-viewer-frame" class="hd-viewer-frame" title="N\u1ED9i dung t\u01B0\u01A1ng t\xE1c HTML" src="about:blank"></iframe>
        </div>
      </div>
    `,document.body.appendChild(e),e)}function j(){const e=V(),t=e.querySelector(".hd-viewer-shell"),s=e.querySelector("#hd-viewer-title"),a=e.querySelector("#hd-viewer-category"),n=e.querySelector("#hd-viewer-fullscreen"),h=e.querySelector("#hd-viewer-newtab"),i=e.querySelector("#hd-viewer-close"),u=e.querySelector("#hd-viewer-frame");let o=null,p=!1,f=null;function g(){if(!n)return;const l=!!document.fullscreenElement||e.classList.contains("is-expanded");n.textContent=l?"Thu g\u1ECDn":"To\xE0n m\xE0n h\xECnh"}function b(){f&&(window.clearTimeout(f),f=null),p=!1,e.classList.remove("is-open","is-closing","is-expanded"),u&&(u.src="about:blank"),document.fullscreenElement&&document.exitFullscreen&&document.exitFullscreen().catch(()=>{}),g(),o&&typeof o.focus=="function"&&o.focus(),o=null}function v(){!e.open||p||(A()==="full"?(p=!0,e.classList.remove("is-open"),e.classList.add("is-closing"),f=window.setTimeout(()=>{e.open?e.close():b()},160)):e.close())}function L(l,c){const m=M(l&&l.file);!l||!m||(f&&(window.clearTimeout(f),f=null),p=!1,o=c||null,s&&(s.textContent=l.title||""),a&&(a.textContent=l.categoryLabel||""),h&&(h.href=m),u&&(u.title=l.title||"N\u1ED9i dung t\u01B0\u01A1ng t\xE1c HTML",u.src=m),e.classList.remove("is-closing","is-open"),e.open||e.showModal(),requestAnimationFrame(()=>{e.classList.add("is-open")}),g(),i?.focus())}return i?.addEventListener("click",v),n?.addEventListener("click",async()=>{try{document.fullscreenElement?(await document.exitFullscreen(),e.classList.remove("is-expanded")):t&&t.requestFullscreen?await t.requestFullscreen():e.classList.toggle("is-expanded")}catch{e.classList.toggle("is-expanded")}g()}),document.addEventListener("fullscreenchange",g),e.addEventListener("click",l=>{l.target===e&&v()}),e.addEventListener("close",b),{openViewer:L,closeViewer:v}}async function G(){try{const e=await fetch("/api/public/html-library",{cache:"no-store"});if(!e.ok)return null;const t=await e.json();if(t&&t.ok===!0&&Array.isArray(t.items))return t.items}catch{}return null}function x(){const e=document.querySelectorAll("[data-html-hub]");if(!e.length)return;const t=G(),s=j(),a=[];e.forEach((n,h)=>{const u=(n.dataset.hubMode||"home")==="full";let o="all",p="";const f=`hd-hub-search-${h+1}`;n.classList.add("hd-html-hub"),n.innerHTML=`
        <div class="hd-hub-toolbar">
          <div class="hd-hub-filters" role="group" aria-label="L\u1ECDc t\xE0i li\u1EC7u v\xE0 tr\xF2 ch\u01A1i HTML">
            ${q.map(c=>{const m=y.filter(d=>k(d,c.key)).length;return`
                <button type="button" class="hd-hub-filter-btn${c.key==="all"?" is-active":""}" data-filter="${c.key}" aria-pressed="${c.key==="all"?"true":"false"}">
                  <span>${r(c.label)}</span>
                  <span class="hd-hub-count">${m}</span>
                </button>
              `}).join("")}
          </div>
          ${u?`
            <div class="hd-hub-search">
              <label class="hd-sr-only" for="${f}">T\xECm ki\u1EBFm t\xE0i li\u1EC7u ho\u1EB7c game HTML</label>
              <svg class="hd-hub-search-icon" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/>
              </svg>
              <input id="${f}" type="search" placeholder="T\xECm game vui ho\u1EB7c t\xE0i li\u1EC7u HTML..." autocomplete="off">
            </div>
          `:""}
        </div>
        <div class="hd-hub-grid" data-hub-grid></div>
      `;const g=n.querySelector("[data-hub-grid]"),b=n.querySelectorAll(".hd-hub-filter-btn"),v=n.querySelector(`#${f}`);function L(){b.forEach(c=>{const m=c.dataset.filter||"all",d=c.querySelector(".hd-hub-count");d&&(d.textContent=String(y.filter(T=>k(T,m)).length))})}function l(c=!1){const m=y.filter(d=>k(d,o)&&R(d,p));if(y.length===0){g.innerHTML=`
            <div class="hd-hub-empty hd-card-enter">
              <p><strong>Kho T\xE0i li\u1EC7u &amp; Game HTML hi\u1EC7n \u0111ang tr\u1ED1ng.</strong><br>C\xE1c t\xE0i li\u1EC7u v\xE0 tr\xF2 ch\u01A1i t\u01B0\u01A1ng t\xE1c m\u1EDBi C\xF4 Mai Hu\u1EF3nh \u0111\u0103ng t\u1EA3i s\u1EBD hi\u1EC3n th\u1ECB t\u1EF1 \u0111\u1ED9ng ngay t\u1EA1i \u0111\xE2y.</p>
            </div>
          `;return}if(!m.length){g.innerHTML=`
            <div class="hd-hub-empty hd-card-enter">
              <p>Ch\u01B0a t\xECm th\u1EA5y m\u1EE5c ph\xF9 h\u1EE3p v\u1EDBi t\u1EEB kh\xF3a c\u1EE7a b\u1EA1n.</p>
              <button type="button" class="hd-hub-filter-btn is-active" data-reset-hub>Xem t\u1EA5t c\u1EA3 m\u1EE5c HTML</button>
            </div>
          `;return}g.innerHTML=m.map((d,T)=>D(d,T,c)).join(""),typeof window.hdObserveMotion=="function"&&window.hdObserveMotion(g)}b.forEach(c=>{c.addEventListener("click",()=>{o=c.dataset.filter||"all",b.forEach(m=>{const d=m.dataset.filter===o;m.classList.toggle("is-active",d),m.setAttribute("aria-pressed",String(d))}),l(!0)})}),v?.addEventListener("input",()=>{p=v.value,l(!0)}),g.addEventListener("click",c=>{if(c.target.closest("[data-reset-hub]")){o="all",p="",v&&(v.value=""),b.forEach(w=>{const _=w.dataset.filter==="all";w.classList.toggle("is-active",_),w.setAttribute("aria-pressed",String(_))}),l(!0);return}const d=c.target.closest("[data-open-html]");if(!d)return;const T=d.dataset.openHtml,F=y.find(w=>w.id===T);F&&s.openViewer(F,d)}),l(!1),a.push({updateCounts:L,renderGrid:l})}),t.then(n=>{if(!n)return;const h=N(n),i=JSON.stringify(h)!==JSON.stringify(y);y=h,window.HTML_LIBRARY_ITEMS=y,i&&a.forEach(({updateCounts:u,renderGrid:o})=>{u(),o(!0)})})}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",x):x()})();
