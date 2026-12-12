(()=>{"use strict";const k=[],G=new Set(["/assets/cover-speak-english.webp","/assets/cover-french.webp","/assets/cover-cambridge-cefr.webp","/assets/cover-deutsch.webp","/assets/cover-ielts.webp","/assets/cover-toeic.webp","/assets/cover-global-success.webp","/assets/cover-students-class.webp","/assets/card-html-game.svg","/assets/card-sky-emerald-pattern.svg","/assets/card-gold-orange-pattern.svg","/assets/card-pink-plum-pattern.svg","/assets/card-vocab-flashcard.svg","/assets/card-grammar-notebook.svg","/assets/card-listening-audio.svg","/assets/card-exam-reading.svg"]),U=/^\/uploads\/[a-zA-Z0-9._-]+\.(?:png|jpe?g|webp|gif)$/i,Y={game:"assets/cover-speak-english.webp",doc:"assets/cover-speak-english.webp"},x=new Set(["crimson","cobalt","emerald"]),R=[{id:"game",label:"Game vui"},{id:"doc",label:"T\xE0i li\u1EC7u"}];let y=k.slice(),M=R.map(e=>({...e}));window.DEFAULT_HTML_LIBRARY_ITEMS=k,window.HTML_LIBRARY_ITEMS=y,window.HTML_LIBRARY_CATEGORIES=M;function B(e,n="doc"){const s=String(e||n).trim().toLowerCase().replace(/[^a-z0-9_-]/g,"").slice(0,48);return!s||s==="all"||s==="soon"?n:s}function F(e){return e==="game"?"Game vui":"T\xE0i li\u1EC7u"}function q(e){const n=new Map;if(Array.isArray(e))for(const s of e)!s||!s.id||n.set(s.id,s.label);return n}function O(e,n=[]){const s=[],i=new Set;if(Array.isArray(e)&&e.length>0)for(const t of e){if(!t||typeof t!="object")continue;const r=B(t.id,"");if(!r||i.has(r))continue;i.add(r);const p=String(t.label||"").trim()||F(r);s.push({id:r,label:p})}if(!s.length)for(const t of R)i.add(t.id),s.push({...t});if(Array.isArray(n))for(const t of n){if(!t||!t.category||i.has(t.category))continue;i.add(t.category);const r=String(t.categoryLabel||"").trim()||F(t.category);s.push({id:t.category,label:r})}return s}function o(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function z(e){return!e||/^\/\//.test(e)||/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(e)||e.includes("\\")||e.includes("..")||/[\x00-\x1f]/.test(e)}function N(e,n){const s=Y[n==="game"?"game":"doc"],i=String(e||"").trim();if(z(i))return s;const t="/"+i.replace(/^\/+/,"");return!G.has(t)&&!U.test(t)?s:i.startsWith("/")?t:t.slice(1)}function _(e){const n=String(e||"").trim();if(z(n))return"";const s="/"+n.replace(/^\/+/,"");return!s.startsWith("/html-apps/")&&!s.startsWith("/html-docs/")?"":n.startsWith("/")?s:s.slice(1)}function se(e){const s=((e&&e.fileName?String(e.fileName).trim():"")||(e&&e.file?String(e.file).split("?")[0].split("#")[0].split("/").pop():"")||`${e&&e.id||"tai-lieu"}.html`).split(/[\\/]/).pop().replace(/[\x00-\x1f<>:"/\\|?*]+/g,"-").replace(/^\.+/,"").trim(),i=String(e&&e.id||"tai-lieu").replace(/[^a-zA-Z0-9_-]/g,"-")||"tai-lieu",t=s||i;return/\.(html|htm)$/i.test(t)?t:`${t}.html`}function K(e,n){if(!e||typeof e!="object")return null;const s=String(e.id||"").trim();if(!s)return null;const i=B(e.category,"doc"),t=e.status==="soon"?"soon":"live",r=_(e.file);if(t==="live"&&!r)return null;const p=x.has(e.tone)?e.tone:i==="game"?"crimson":"cobalt",l=(n instanceof Map?n:q(M)).get(i)||"",h=String(e.categoryLabel||"").trim()||l||(i==="game"?"Game vui":"T\xE0i li\u1EC7u"),d=String(e.title||"").trim()||"T\xE0i li\u1EC7u",f=String(e.summary||"").trim(),m=N(e.cover,i),b=String(e.fileName||"").trim(),L=String(e.fileSize||"").trim(),u=Array.isArray(e.tags)?e.tags.map(T=>String(T||"").trim()).filter(Boolean).slice(0,8):[],A=Number(e.createdAtMs)||0,S=String(e.createdAt||"").trim();return{id:s,title:d,category:i,categoryLabel:h,status:t,tone:p,file:r,fileName:b,fileSize:L,cover:m,summary:f,tags:u,createdAt:S,createdAtMs:A}}function W(e,n){const s=new Set,i=(Array.isArray(e)?e:[]).map(a=>K(a,n)).filter(Boolean).sort((a,l)=>(l.createdAtMs||0)-(a.createdAtMs||0)),t=[];for(const a of i)s.has(a.id)||(s.add(a.id),t.push(a));const r=[],p=[];for(const a of k)s.has(a.id)||(s.add(a.id),a.status==="soon"?p.push(a):r.push(a));return[...t,...r,...p]}function D(e){return String(e||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d")}function $(e,n){return n==="all"?!0:n==="soon"?e.status==="soon":e.category===n}function Z(e,n){if(!n)return!0;const s=D(n.trim());return s?D([e.title,e.categoryLabel,e.summary,...e.tags||[]].join(" ")).includes(s):!0}function J(e,n,s=""){return`
      <button type="button" class="hd-btn ${n}" ${s}>
        <svg class="hd-btn-bg" viewBox="0 0 220 52" preserveAspectRatio="none" aria-hidden="true">
          <path d="M 18 4 L 74 2 L 146 3 L 200 2 C 213 5 219 16 218 28 C 217 41 208 49 194 50 L 122 51 L 46 49 L 20 50 C 7 47 1 37 2 24 C 3 12 8 6 18 4 Z"/>
        </svg>
        <span class="hd-btn-label">${o(e)}</span>
      </button>
    `}function V(){return document.documentElement.dataset.motion||window.hdMotionTier||"full"}function P(e,n=0,s=!1){const i=x.has(e.tone)?e.tone:"cobalt",t=N(e.cover,e.category),r=_(e.file),p=e.status==="live"&&!!r,a=V(),l=s?" hd-card-enter":"",h=s?` style="animation-delay:${a==="full"?Math.min(n,6)*45:0}ms"`:"";if(p){const d=e.category==="game"?"M\u1EDF ch\u01A1i ngay":"Xem ngay",f=i==="emerald"?"hd-btn--moss":i==="cobalt"?"hd-btn--cobalt":"hd-btn--crimson",m=e.category==="game"?"Ch\u01A1i tr\u1EF1c ti\u1EBFp \xB7 HTML5":"M\u1EDF xem \xB7 HTML5",b=Array.isArray(e.tags)?e.tags:[];return`
        <article class="hd-html-card hd-html-card--live hd-html-card--${o(i)}${l}"${h}>
          <div class="hd-html-card-media">
            <img src="${o(t)}" alt="${o(e.title)}" width="600" height="450" loading="lazy">
            <span class="hd-html-status-pill hd-html-status-pill--live">
              <span class="hd-live-dot" aria-hidden="true"></span>
              <span>${o(m)}</span>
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
              ${b.map(L=>`<span class="hd-peach-pill">${o(L)}</span>`).join("")}
            </div>
            <div class="hd-html-actions">
              ${J(d,f,`data-open-html="${o(e.id)}"`)}
              <div class="hd-html-secondary-links">
                <a class="hd-html-link-pill" href="${o(r)}" target="_blank" rel="noopener" data-open-html-newtab="${o(e.id)}">M\u1EDF tab m\u1EDBi</a>
              </div>
            </div>
          </div>
        </article>
      `}return`
      <article class="hd-html-card hd-html-card--soon hd-html-card--${o(i)}${l}"${h}>
        <div class="hd-editorial-frame hd-html-soon-frame">
          <img class="hd-editorial-bg" src="${o(t)}" alt="" aria-hidden="true" width="600" height="450" loading="lazy">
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
    `}function X(){let e=document.getElementById("hd-html-viewer");return e||(e=document.createElement("dialog"),e.id="hd-html-viewer",e.className="hd-html-viewer",e.setAttribute("aria-labelledby","hd-viewer-title"),e.innerHTML=`
      <div class="hd-viewer-shell">
        <header class="hd-viewer-bar">
          <div class="hd-viewer-meta">
            <span id="hd-viewer-category" class="hd-html-kicker">Game vui</span>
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
    `,document.body.appendChild(e),e)}function Q(){const e=X(),n=e.querySelector(".hd-viewer-shell"),s=e.querySelector("#hd-viewer-title"),i=e.querySelector("#hd-viewer-category"),t=e.querySelector("#hd-viewer-fullscreen"),r=e.querySelector("#hd-viewer-newtab"),p=e.querySelector("#hd-viewer-close"),a=e.querySelector("#hd-viewer-frame");let l=null,h=!1,d=null;function f(){if(!t)return;const u=!!document.fullscreenElement||e.classList.contains("is-expanded");t.textContent=u?"Thu g\u1ECDn":"To\xE0n m\xE0n h\xECnh"}function m(){d&&(window.clearTimeout(d),d=null),h=!1,e.classList.remove("is-open","is-closing","is-expanded"),a&&(a.src="about:blank"),document.fullscreenElement&&document.exitFullscreen&&document.exitFullscreen().catch(()=>{}),f(),l&&typeof l.focus=="function"&&l.focus(),l=null}function b(){!e.open||h||(V()==="full"?(h=!0,e.classList.remove("is-open"),e.classList.add("is-closing"),d=window.setTimeout(()=>{e.open?e.close():m()},160)):e.close())}function L(u,A){const S=_(u&&u.file);!u||!S||(typeof window.MS_MAI_TRACK_ITEM=="function"&&window.MS_MAI_TRACK_ITEM(u.id,u.title),d&&(window.clearTimeout(d),d=null),h=!1,l=A||null,s&&(s.textContent=u.title||""),i&&(i.textContent=u.categoryLabel||""),r&&(r.href=S),a&&(a.title=u.title||"N\u1ED9i dung t\u01B0\u01A1ng t\xE1c HTML",a.src=S),e.classList.remove("is-closing","is-open"),e.open||e.showModal(),requestAnimationFrame(()=>{e.classList.add("is-open")}),f(),p?.focus())}return p?.addEventListener("click",b),t?.addEventListener("click",async()=>{try{document.fullscreenElement?(await document.exitFullscreen(),e.classList.remove("is-expanded")):n&&n.requestFullscreen?await n.requestFullscreen():e.classList.toggle("is-expanded")}catch{e.classList.toggle("is-expanded")}f()}),document.addEventListener("fullscreenchange",f),e.addEventListener("click",u=>{u.target===e&&b()}),e.addEventListener("close",m),{openViewer:L,closeViewer:b}}async function ee(){try{const e=await fetch("/api/public/html-library",{cache:"no-store"});if(!e.ok)return null;const n=await e.json();if(n&&n.ok===!0&&Array.isArray(n.items))return{items:n.items,categories:Array.isArray(n.categories)?n.categories:null}}catch{}return null}function j(){const e=document.querySelectorAll("[data-html-hub]");if(!e.length)return;const n=ee(),s=Q(),i=[];e.forEach((t,r)=>{const a=(t.dataset.hubMode||"home")==="full";let l="all",h="";const d=`hd-hub-search-${r+1}`;t.classList.add("hd-html-hub"),t.innerHTML=`
        <div class="hd-hub-toolbar">
          <div class="hd-hub-filters" role="group" aria-label="L\u1ECDc t\xE0i li\u1EC7u v\xE0 tr\xF2 ch\u01A1i"></div>
          ${a?`
            <div class="hd-hub-search">
              <label class="hd-sr-only" for="${d}">T\xECm ki\u1EBFm t\xE0i li\u1EC7u ho\u1EB7c game</label>
              <svg class="hd-hub-search-icon" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/>
              </svg>
              <input id="${d}" type="search" placeholder="T\xECm game vui ho\u1EB7c t\xE0i li\u1EC7u..." autocomplete="off">
            </div>
          `:""}
        </div>
        <div class="hd-hub-grid" data-hub-grid></div>
      `;const f=t.querySelector(".hd-hub-filters"),m=t.querySelector("[data-hub-grid]"),b=t.querySelector(`#${d}`);function L(){return[{key:"all",label:"T\u1EA5t c\u1EA3"},...M.map(g=>({key:g.id,label:g.label}))]}function u(){f.querySelectorAll(".hd-hub-filter-btn").forEach(v=>{const c=v.dataset.filter===l;v.classList.toggle("is-active",c),v.setAttribute("aria-pressed",String(c))})}function A(){const g=L();new Set(g.map(c=>c.key)).has(l)||(l="all"),f.innerHTML=g.map(c=>{const w=y.filter(E=>$(E,c.key)).length,C=c.key===l;return`
              <button type="button" class="hd-hub-filter-btn${C?" is-active":""}" data-filter="${o(c.key)}" aria-pressed="${C?"true":"false"}">
                <span>${o(c.label)}</span>
                <span class="hd-hub-count">${w}</span>
              </button>
            `}).join("")}function S(){f.querySelectorAll(".hd-hub-filter-btn").forEach(v=>{const c=v.dataset.filter||"all",w=v.querySelector(".hd-hub-count");w&&(w.textContent=String(y.filter(C=>$(C,c)).length))})}function T(g=!1){const v=y.filter(c=>$(c,l)&&Z(c,h));if(y.length===0){m.innerHTML=`
            <div class="hd-hub-empty hd-card-enter">
              <p><strong>Kho T\xE0i li\u1EC7u &amp; Tr\xF2 ch\u01A1i hi\u1EC7n \u0111ang tr\u1ED1ng.</strong><br>C\xE1c t\xE0i li\u1EC7u v\xE0 tr\xF2 ch\u01A1i t\u01B0\u01A1ng t\xE1c m\u1EDBi C\xF4 Mai Hu\u1EF3nh \u0111\u0103ng t\u1EA3i s\u1EBD hi\u1EC3n th\u1ECB t\u1EF1 \u0111\u1ED9ng ngay t\u1EA1i \u0111\xE2y.</p>
            </div>
          `;return}if(!v.length){m.innerHTML=`
            <div class="hd-hub-empty hd-card-enter">
              <p>Ch\u01B0a t\xECm th\u1EA5y m\u1EE5c ph\xF9 h\u1EE3p v\u1EDBi t\u1EEB kh\xF3a c\u1EE7a b\u1EA1n.</p>
              <button type="button" class="hd-hub-filter-btn is-active" data-reset-hub>Xem t\u1EA5t c\u1EA3 m\u1EE5c</button>
            </div>
          `;return}m.innerHTML=v.map((c,w)=>P(c,w,g)).join(""),typeof window.hdObserveMotion=="function"&&window.hdObserveMotion(m)}f.addEventListener("click",g=>{const v=g.target.closest(".hd-hub-filter-btn");v&&(l=v.dataset.filter||"all",u(),T(!0))}),b?.addEventListener("input",()=>{h=b.value,T(!0)}),m.addEventListener("click",g=>{if(g.target.closest("[data-reset-hub]")){l="all",h="",b&&(b.value=""),u(),T(!0);return}const c=g.target.closest("[data-open-html-newtab]");if(c){const I=c.dataset.openHtmlNewtab,H=y.find(te=>te.id===I);H&&typeof window.MS_MAI_TRACK_ITEM=="function"&&window.MS_MAI_TRACK_ITEM(H.id,H.title);return}const w=g.target.closest("[data-open-html]");if(!w)return;const C=w.dataset.openHtml,E=y.find(I=>I.id===C);E&&s.openViewer(E,w)}),A(),T(!1),i.push({renderFilters:A,updateCounts:S,renderGrid:T})}),n.then(t=>{if(!t)return;const r=O(t.categories),p=q(r),a=W(t.items,p),l=O(t.categories,a),h=JSON.stringify(a)!==JSON.stringify(y),d=JSON.stringify(l)!==JSON.stringify(M);y=a,M=l,window.HTML_LIBRARY_ITEMS=y,window.HTML_LIBRARY_CATEGORIES=M,!(!h&&!d)&&i.forEach(({renderFilters:f,updateCounts:m,renderGrid:b})=>{d?f():m(),b(h)})})}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",j):j()})();
