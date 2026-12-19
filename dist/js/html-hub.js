(()=>{"use strict";const P=[],St=new Set(["/assets/cover-speak-english.webp","/assets/cover-french.webp","/assets/cover-cambridge-cefr.webp","/assets/cover-deutsch.webp","/assets/cover-ielts.webp","/assets/cover-toeic.webp","/assets/cover-global-success.webp","/assets/cover-students-class.webp","/assets/card-html-game.svg","/assets/card-sky-emerald-pattern.svg","/assets/card-gold-orange-pattern.svg","/assets/card-pink-plum-pattern.svg","/assets/card-vocab-flashcard.svg","/assets/card-grammar-notebook.svg","/assets/card-listening-audio.svg","/assets/card-exam-reading.svg"]),$t=/^\/uploads\/[a-zA-Z0-9._-]+\.(?:png|jpe?g|webp|gif)$/i,Mt={game:"assets/cover-speak-english.webp",doc:"assets/cover-speak-english.webp"},Y=new Set(["crimson","cobalt","emerald"]),X=[{id:"game",label:"Game vui"},{id:"doc",label:"T\xE0i li\u1EC7u"}];let M=P.slice(),R=X.map(t=>({...t})),F=Object.create(null),_=Object.create(null);const H=[{key:"like",icon:"/assets/reactions/thich.svg",label:"Th\xEDch"},{key:"love",icon:"/assets/reactions/yeu-thich.svg",label:"Y\xEAu th\xEDch"},{key:"haha",icon:"/assets/reactions/haha.svg",label:"Haha"},{key:"wow",icon:"/assets/reactions/wow.svg",label:"Wow"},{key:"sad",icon:"/assets/reactions/buon.svg",label:"Bu\u1ED3n"},{key:"angry",icon:"/assets/reactions/phan-no.svg",label:"Ph\u1EABn n\u1ED9"},{key:"dislike",icon:"/assets/reactions/khong-thich.svg",label:"Kh\xF4ng th\xEDch"}];function W(t,n=20){const e=t&&t.icon?t.icon:"/assets/reactions/thich.svg",s=t&&t.label?t.label:"";return`<img class="hd-react-icon" src="${e}" alt="${p(s)}" width="${n}" height="${n}" decoding="async">`}const J=new Map(H.map(t=>[t.key,t])),Z="ms_mai_reactor_id_v1";function Q(){const t=[];try{window.sessionStorage&&t.push(window.sessionStorage)}catch{}try{window.localStorage&&t.push(window.localStorage)}catch{}for(const n of t)try{const e=n.getItem("ms_mai_session_v2");if(!e)continue;const s=JSON.parse(e);if(s&&typeof s.sessionToken=="string"&&s.sessionToken.trim())return s.sessionToken.trim()}catch{}return""}function tt(t=!1){try{const n=window.localStorage?window.localStorage.getItem(Z):"";if(n&&/^[a-zA-Z0-9_-]{8,64}$/.test(n))return n;if(t&&window.localStorage){const e=`r_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,10)}`;return window.localStorage.setItem(Z,e),e}}catch{}return""}function Tt(){const t={total:0};for(const n of H)t[n.key]=0;return t}function et(t){const n=F[t],e=Tt();if(!n||typeof n!="object")return e;let s=0;for(const a of H){const i=Math.max(0,Number(n[a.key]||0)|0);e[a.key]=i,s+=i}return e.total=s,e}function G(t,{compact:n=!1}={}){const e=p(t),s=_[t]||"",a=s?J.get(s):null,i=et(t),o=H.filter(c=>i[c.key]>0).sort((c,v)=>i[v.key]-i[c.key]).slice(0,3),d=H.filter(c=>i[c.key]>0).map(c=>`${c.label}: ${i[c.key]}`).join(" \xB7 "),h=a?` is-reacted is-react-${a.key}`:"",b=W(a||H[0],18),g=a?a.label:"Th\xEDch";return`
      <div class="hd-react-bar${n?" is-compact":""}" data-react-bar="${e}">
        <div class="hd-react-wrap">
          <div class="hd-react-pill-group">
            <button
              type="button"
              class="hd-react-main-btn${h}"
              data-react-toggle="${e}"
              aria-pressed="${a?"true":"false"}"
              title="${a?`B\u1ECF c\u1EA3m x\xFAc (${p(g)})`:"Th\xEDch b\xE0i n\xE0y"}"
            >
              <span class="hd-react-btn-emoji" aria-hidden="true">${b}</span>
              <span class="hd-react-btn-text">${p(g)}</span>
            </button>
            <button
              type="button"
              class="hd-react-more-btn${h}"
              data-react-open-picker="${e}"
              aria-label="Ch\u1ECDn bi\u1EC3u t\u01B0\u1EE3ng c\u1EA3m x\xFAc"
              title="Ch\u1ECDn bi\u1EC3u t\u01B0\u1EE3ng c\u1EA3m x\xFAc"
            >
              <span aria-hidden="true">\u25BE</span>
            </button>
          </div>
          <div class="hd-react-dock" role="menu" aria-label="Bi\u1EC3u t\u01B0\u1EE3ng c\u1EA3m x\xFAc">
            ${H.map(c=>{const v=s===c.key;return`
                <button
                  type="button"
                  role="menuitem"
                  class="hd-react-emoji-btn${v?" is-active":""}"
                  data-react-pick="${c.key}"
                  data-react-item="${e}"
                  data-label="${p(c.label)}"
                  aria-label="${p(c.label)}"
                  aria-pressed="${v?"true":"false"}"
                >
                  <span aria-hidden="true">${W(c,28)}</span>
                </button>
              `}).join("")}
          </div>
        </div>
        ${i.total>0?`
              <div class="hd-react-summary" data-react-summary="${e}" title="${p(d)}">
                <span class="hd-react-stack" aria-hidden="true">
                  ${o.map(c=>`<span class="hd-react-stack-dot">${W(c,20)}</span>`).join("")}
                </span>
                <span class="hd-react-total">${i.total}</span>
              </div>
            `:`<div class="hd-react-summary is-empty" data-react-summary="${e}"></div>`}
      </div>
    `}function D(t=null){document.querySelectorAll(".hd-react-wrap.is-picker-open").forEach(n=>{n!==t&&n.classList.remove("is-picker-open")})}function at(t,n=!1){t&&document.querySelectorAll("[data-react-bar]").forEach(e=>{if(e.getAttribute("data-react-bar")!==t)return;const s=e.classList.contains("is-compact"),a=document.createElement("div");a.innerHTML=G(t,{compact:s});const i=a.firstElementChild;i&&(n&&i.classList.add("is-pop"),e.replaceWith(i))})}async function nt(t,n){if(!t)return;const e=_[t]||"",s=n===e?"":n||"",a=et(t);e&&a[e]>0&&(a[e]-=1),s&&J.has(s)&&(a[s]=(a[s]||0)+1),a.total=H.reduce((i,o)=>i+(a[o.key]||0),0),F[t]=a,s?_[t]=s:delete _[t],D(),at(t,!0);try{const i={"Content-Type":"application/json"},o=Q();o&&(i.Authorization=`Bearer ${o}`);const d=await fetch("/api/public/reactions",{method:"POST",headers:i,credentials:"same-origin",body:JSON.stringify({itemId:t,reaction:n===e?"":n||"",reactorId:tt(!0)})});if(!d.ok)return;const h=await d.json();h&&h.ok===!0&&h.counts&&(F[t]=h.counts,h.myReaction?_[t]=h.myReaction:delete _[t],at(t,!1))}catch{}}window.DEFAULT_HTML_LIBRARY_ITEMS=P,window.HTML_LIBRARY_ITEMS=M,window.HTML_LIBRARY_CATEGORIES=R;function it(t,n="doc"){const e=String(t||n).trim().toLowerCase().replace(/[^a-z0-9_-]/g,"").slice(0,48);return!e||e==="all"||e==="soon"?n:e}function st(t){return t==="game"?"Game vui":"T\xE0i li\u1EC7u"}function rt(t){const n=new Map;if(Array.isArray(t))for(const e of t)!e||!e.id||n.set(e.id,e.label);return n}function N(t){const n=String(t||"").trim();return/^game\s+vui\s+html5?$/i.test(n)?"Game vui":/^tài\s+liệu\s+html5?$/i.test(n)?"T\xE0i li\u1EC7u":n}function Ct(t){const n=String(t||"").trim();return/^html5?\s+tương\s+tác$/i.test(n)?"T\u01B0\u01A1ng t\xE1c":n}function ot(t,n=[]){const e=[],s=new Set;if(Array.isArray(t)&&t.length>0)for(const a of t){if(!a||typeof a!="object")continue;const i=it(a.id,"");if(!i||s.has(i))continue;s.add(i);const o=N(a.label)||st(i);e.push({id:i,label:o})}if(!e.length)for(const a of X)s.add(a.id),e.push({...a});if(Array.isArray(n))for(const a of n){if(!a||!a.category||s.has(a.category))continue;s.add(a.category);const i=N(a.categoryLabel)||st(a.category);e.push({id:a.category,label:i})}return e}function p(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function ct(t){return!t||/^\/\//.test(t)||/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(t)||t.includes("\\")||t.includes("..")||/[\x00-\x1f]/.test(t)}function lt(t,n){const e=Mt[n==="game"?"game":"doc"],s=String(t||"").trim();if(ct(s))return e;const a="/"+s.replace(/^\/+/,"");return!St.has(a)&&!$t.test(a)?e:s.startsWith("/")?a:a.slice(1)}function K(t){const n=String(t||"").trim();if(ct(n))return"";const e="/"+n.replace(/^\/+/,"");return!e.startsWith("/html-apps/")&&!e.startsWith("/html-docs/")?"":n.startsWith("/")?e:e.slice(1)}function Ut(t){const e=((t&&t.fileName?String(t.fileName).trim():"")||(t&&t.file?String(t.file).split("?")[0].split("#")[0].split("/").pop():"")||`${t&&t.id||"tai-lieu"}.html`).split(/[\\/]/).pop().replace(/[\x00-\x1f<>:"/\\|?*]+/g,"-").replace(/^\.+/,"").trim(),s=String(t&&t.id||"tai-lieu").replace(/[^a-zA-Z0-9_-]/g,"-")||"tai-lieu",a=e||s;return/\.(html|htm)$/i.test(a)?a:`${a}.html`}function At(t,n){if(!t||typeof t!="object")return null;const e=String(t.id||"").trim();if(!e)return null;const s=it(t.category,"doc"),a=t.status==="soon"?"soon":"live",i=K(t.file);if(a==="live"&&!i)return null;const o=Y.has(t.tone)?t.tone:s==="game"?"crimson":"cobalt",h=(n instanceof Map?n:rt(R)).get(s)||"",b=N(t.categoryLabel)||N(h)||(s==="game"?"Game vui":"T\xE0i li\u1EC7u"),g=String(t.title||"").trim()||"T\xE0i li\u1EC7u",c=String(t.summary||"").trim(),v=lt(t.cover,s),y=String(t.fileName||"").trim(),w=String(t.fileSize||"").trim(),m=Array.isArray(t.tags)?t.tags.map(E=>Ct(E)).filter(Boolean).slice(0,8):[],S=Number(t.createdAtMs)||0,T=String(t.createdAt||"").trim();return{id:e,title:g,category:s,categoryLabel:b,status:a,tone:o,file:i,fileName:y,fileSize:w,cover:v,summary:c,tags:m,createdAt:T,createdAtMs:S}}function xt(t,n){const e=new Set,s=(Array.isArray(t)?t:[]).map(d=>At(d,n)).filter(Boolean).sort((d,h)=>(h.createdAtMs||0)-(d.createdAtMs||0)),a=[];for(const d of s)e.has(d.id)||(e.add(d.id),a.push(d));const i=[],o=[];for(const d of P)e.has(d.id)||(e.add(d.id),d.status==="soon"?o.push(d):i.push(d));return[...a,...i,...o]}function V(t){return String(t||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d")}function dt(t,n){return n==="all"?!0:n==="soon"?t.status==="soon":t.category===n}function Et(t,n){if(!n)return!0;const e=V(n.trim());return e?V([t.title,t.categoryLabel,t.summary,...t.tags||[]].join(" ")).includes(e):!0}function Yt(t,n,e=""){return`
      <button type="button" class="hd-btn ${n}" ${e}>
        <svg class="hd-btn-bg" viewBox="0 0 220 52" preserveAspectRatio="none" aria-hidden="true">
          <path d="M 18 4 L 74 2 L 146 3 L 200 2 C 213 5 219 16 218 28 C 217 41 208 49 194 50 L 122 51 L 46 49 L 20 50 C 7 47 1 37 2 24 C 3 12 8 6 18 4 Z"/>
        </svg>
        <span class="hd-btn-label">${p(t)}</span>
      </button>
    `}function ut(){return document.documentElement.dataset.motion||window.hdMotionTier||"full"}const ht="msmai_hub_view_mode";function _t(){try{return(window.localStorage?window.localStorage.getItem(ht):"")==="list"?"list":"grid"}catch{return"grid"}}function Ht(t){try{window.localStorage&&window.localStorage.setItem(ht,t==="list"?"list":"grid")}catch{}}function qt(t,n){const e=V(t);return e.includes("mien phi")||e.includes("free")?"hd-tag-free":e.includes("tuong tac")||e.includes("interactive")||e.includes("game")||e.includes("tro choi")||n%2===0?"hd-tag-interactive":"hd-tag-free"}function Rt(t,n=0,e=!1){const s=Y.has(t.tone)?t.tone:"cobalt",a=lt(t.cover,t.category),i=K(t.file),o=t.status==="live"&&!!i,d=ut(),h=e?" hd-card-enter":"",b=e?` style="animation-delay:${d==="full"?Math.min(n,6)*40:0}ms"`:"";if(o){const g=t.category==="game"?"Ch\u01A1i ngay":"Xem ngay",c=t.category==="game"?"Ch\u01A1i tr\u1EF1c ti\u1EBFp":"M\u1EDF xem",v=(Array.isArray(t.tags)?t.tags:[]).slice(0,2),y=v.length?`<div class="hd-html-tags">${v.map((w,m)=>`<span class="hd-tag-pill ${qt(w,m)}">${p(w)}</span>`).join("")}</div>`:"";return`
        <article class="hd-html-card hd-html-card--live hd-html-card--${p(s)}${h}"${b}>
          <div class="hd-html-card-media">
            <img src="${p(a)}" alt="${p(t.title)}" width="600" height="450" loading="lazy">
            <span class="hd-html-status-pill hd-html-status-pill--live">
              <span class="hd-live-dot" aria-hidden="true"></span>
              <span class="hd-live-text">${p(c)}</span>
            </span>
          </div>
          <div class="hd-html-card-body">
            <div class="hd-html-card-main">
              <span class="hd-html-kicker">${p(t.categoryLabel)}</span>
              <h3>${p(t.title)}</h3>
            </div>
            <div class="hd-html-card-side">
              ${y}
              <div class="hd-html-actions">
                <button type="button" class="hd-html-action-btn" data-open-html="${p(t.id)}">${p(g)}</button>
                <a class="hd-html-newtab-btn" href="${p(i)}" target="_blank" rel="noopener" data-open-html-newtab="${p(t.id)}" aria-label="M\u1EDF tab m\u1EDBi: ${p(t.title)}" title="M\u1EDF tab m\u1EDBi">
                  <svg class="hd-newtab-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                    <polyline points="15 3 21 3 21 9"/>
                    <line x1="10" y1="14" x2="21" y2="3"/>
                  </svg>
                  <span class="hd-newtab-label">M\u1EDF tab m\u1EDBi</span>
                </a>
                ${G(t.id,{compact:!0})}
              </div>
            </div>
          </div>
        </article>
      `}return`
      <article class="hd-html-card hd-html-card--soon hd-html-card--${p(s)}${h}"${b}>
        <div class="hd-editorial-frame hd-html-soon-frame">
          <img class="hd-editorial-bg" src="${p(a)}" alt="" aria-hidden="true" width="600" height="450" loading="lazy">
          <div class="hd-editorial-inner">
            <div class="hd-editorial-top">
              <span class="hd-editorial-kicker">${p(t.categoryLabel)}</span>
              <span class="hd-editorial-badge">C\xF4 Mai Hu\u1EF3nh</span>
            </div>
            <div class="hd-editorial-headline">${p(t.title)}</div>
            <div class="hd-editorial-pills">
              <span class="hd-soon-badge">S\u1EAFp ra m\u1EAFt</span>
            </div>
          </div>
        </div>
        <div class="hd-html-card-body">
          <div class="hd-html-card-main">
            <span class="hd-html-kicker">${p(t.categoryLabel)}</span>
            <h3>${p(t.title)}</h3>
          </div>
          <div class="hd-html-card-side">
            <span class="hd-soon-badge">S\u1EAFp ra m\u1EAFt</span>
            <div class="hd-html-soon-note">C\xF4 Mai Hu\u1EF3nh \u0111ang bi\xEAn so\u1EA1n \u2014 s\u1EBD s\u1EDBm m\u1EDF t\u1EA1i \u0111\xE2y.</div>
          </div>
        </div>
      </article>
    `}const pt=`
    <span class="hd-viewer-btn-icon hd-viewer-icon-expand" aria-hidden="true">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M8 3H5a2 2 0 0 0-2 2v3"/>
        <path d="M21 8V5a2 2 0 0 0-2-2h-3"/>
        <path d="M3 16v3a2 2 0 0 0 2 2h3"/>
        <path d="M16 21h3a2 2 0 0 0 2-2v-3"/>
      </svg>
    </span>
    <span class="hd-viewer-btn-icon hd-viewer-icon-compress" aria-hidden="true">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M8 3v3a2 2 0 0 1-2 2H3"/>
        <path d="M21 8h-3a2 2 0 0 1-2-2V3"/>
        <path d="M3 16h3a2 2 0 0 1 2 2v3"/>
        <path d="M16 21v-3a2 2 0 0 1 2-2h3"/>
      </svg>
    </span>
    <span class="hd-viewer-btn-label">To\xE0n m\xE0n h\xECnh</span>
  `,gt=`
    <span class="hd-viewer-btn-icon" aria-hidden="true">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
        <polyline points="15 3 21 3 21 9"/>
        <line x1="10" y1="14" x2="21" y2="3"/>
      </svg>
    </span>
    <span class="hd-viewer-btn-label">M\u1EDF tab m\u1EDBi</span>
  `,ft=`
    <span class="hd-viewer-btn-icon" aria-hidden="true">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <line x1="18" y1="6" x2="6" y2="18"/>
        <line x1="6" y1="6" x2="18" y2="18"/>
      </svg>
    </span>
    <span class="hd-viewer-btn-label">\u0110\xF3ng \xD7</span>
  `;function It(t){const n=t.querySelector(".hd-viewer-controls");if(n&&!n.querySelector("#hd-viewer-react-slot")){const i=document.createElement("div");i.id="hd-viewer-react-slot",i.className="hd-viewer-react-slot",n.insertBefore(i,n.firstChild)}const e=t.querySelector("#hd-viewer-fullscreen");e&&((!e.querySelector(".hd-viewer-icon-expand")||!e.querySelector(".hd-viewer-icon-compress")||!e.querySelector(".hd-viewer-btn-label"))&&(e.innerHTML=pt),e.hasAttribute("aria-label")||e.setAttribute("aria-label","To\xE0n m\xE0n h\xECnh"),e.hasAttribute("title")||e.setAttribute("title","To\xE0n m\xE0n h\xECnh"),e.hasAttribute("aria-pressed")||e.setAttribute("aria-pressed","false"));const s=t.querySelector("#hd-viewer-newtab");s&&((!s.querySelector(".hd-viewer-btn-icon")||!s.querySelector(".hd-viewer-btn-label"))&&(s.innerHTML=gt),s.hasAttribute("aria-label")||s.setAttribute("aria-label","M\u1EDF tab m\u1EDBi"),s.hasAttribute("title")||s.setAttribute("title","M\u1EDF tab m\u1EDBi"));const a=t.querySelector("#hd-viewer-close");a&&((!a.querySelector(".hd-viewer-btn-icon")||!a.querySelector(".hd-viewer-btn-label"))&&(a.innerHTML=ft),a.hasAttribute("aria-label")||a.setAttribute("aria-label","\u0110\xF3ng tr\xECnh xem"),a.hasAttribute("title")||a.setAttribute("title","\u0110\xF3ng"))}function Bt(){let t=document.getElementById("hd-html-viewer");return t?(It(t),t):(t=document.createElement("dialog"),t.id="hd-html-viewer",t.className="hd-html-viewer",t.setAttribute("aria-labelledby","hd-viewer-title"),t.innerHTML=`
      <div class="hd-viewer-shell">
        <header class="hd-viewer-bar">
          <div class="hd-viewer-meta">
            <span id="hd-viewer-category" class="hd-html-kicker">Game vui</span>
            <h2 id="hd-viewer-title">Tr\xECnh xem t\u01B0\u01A1ng t\xE1c HTML</h2>
          </div>
          <div class="hd-viewer-controls">
            <div id="hd-viewer-react-slot" class="hd-viewer-react-slot"></div>
            <button type="button" id="hd-viewer-fullscreen" class="hd-viewer-btn" aria-label="To\xE0n m\xE0n h\xECnh" title="To\xE0n m\xE0n h\xECnh" aria-pressed="false">${pt}</button>
            <a id="hd-viewer-newtab" class="hd-viewer-btn" href="#" target="_blank" rel="noopener" aria-label="M\u1EDF tab m\u1EDBi" title="M\u1EDF tab m\u1EDBi">${gt}</a>
            <button type="button" id="hd-viewer-close" class="hd-viewer-btn hd-viewer-btn--close" aria-label="\u0110\xF3ng tr\xECnh xem" title="\u0110\xF3ng">${ft}</button>
          </div>
        </header>
        <div class="hd-viewer-stage">
          <iframe id="hd-viewer-frame" class="hd-viewer-frame" title="N\u1ED9i dung t\u01B0\u01A1ng t\xE1c HTML" src="about:blank"></iframe>
        </div>
      </div>
    `,document.body.appendChild(t),t)}function Ot(){const t=Bt(),n=t.querySelector(".hd-viewer-shell"),e=t.querySelector("#hd-viewer-title"),s=t.querySelector("#hd-viewer-category"),a=t.querySelector("#hd-viewer-fullscreen"),i=t.querySelector("#hd-viewer-newtab"),o=t.querySelector("#hd-viewer-close"),d=t.querySelector("#hd-viewer-frame");let h=null,b=!1,g=null;function c(){if(!a)return;const m=!!document.fullscreenElement||t.classList.contains("is-expanded"),S=m?"Thu g\u1ECDn":"To\xE0n m\xE0n h\xECnh",T=a.querySelector(".hd-viewer-btn-label");T&&(T.textContent=S),a.classList.toggle("is-fs",m),a.setAttribute("aria-label",S),a.setAttribute("title",S),a.setAttribute("aria-pressed",m?"true":"false")}function v(){g&&(window.clearTimeout(g),g=null),b=!1,t.classList.remove("is-open","is-closing","is-expanded"),d&&(d.src="about:blank"),document.fullscreenElement&&document.exitFullscreen&&document.exitFullscreen().catch(()=>{}),c(),h&&typeof h.focus=="function"&&h.focus(),h=null}function y(){!t.open||b||(ut()==="full"?(b=!0,t.classList.remove("is-open"),t.classList.add("is-closing"),g=window.setTimeout(()=>{t.open?t.close():v()},160)):t.close())}function w(m,S){const T=K(m&&m.file);if(!m||!T)return;typeof window.MS_MAI_TRACK_ITEM=="function"&&window.MS_MAI_TRACK_ITEM(m.id,m.title),g&&(window.clearTimeout(g),g=null),b=!1,h=S||null,e&&(e.textContent=m.title||""),s&&(s.textContent=m.categoryLabel||""),i&&(i.href=T);const E=t.querySelector("#hd-viewer-react-slot");E&&(E.innerHTML=G(m.id,{compact:!0})),d&&(d.title=m.title||"N\u1ED9i dung t\u01B0\u01A1ng t\xE1c HTML",d.src=T),t.classList.remove("is-closing","is-open"),t.open||t.showModal(),requestAnimationFrame(()=>{t.classList.add("is-open")}),c(),o?.focus()}return o?.addEventListener("click",y),a?.addEventListener("click",async()=>{try{document.fullscreenElement?(await document.exitFullscreen(),t.classList.remove("is-expanded")):n&&n.requestFullscreen?await n.requestFullscreen():t.classList.toggle("is-expanded")}catch{t.classList.toggle("is-expanded")}c()}),document.addEventListener("fullscreenchange",c),t.addEventListener("click",m=>{bt(m)||m.target===t&&y()}),t.addEventListener("close",v),{openViewer:w,closeViewer:y}}function bt(t){const n=t.target.closest("[data-react-pick]");if(n){t.preventDefault(),t.stopPropagation();const a=n.getAttribute("data-react-item")||"",i=n.getAttribute("data-react-pick")||"";return a&&i&&nt(a,i),!0}const e=t.target.closest("[data-react-open-picker]");if(e){t.preventDefault(),t.stopPropagation();const a=e.closest(".hd-react-wrap");if(a){const i=!a.classList.contains("is-picker-open");D(a),a.classList.toggle("is-picker-open",i)}return!0}const s=t.target.closest("[data-react-toggle]");if(s){t.preventDefault(),t.stopPropagation();const a=s.getAttribute("data-react-toggle")||"";if(a){const i=_[a]||"";nt(a,i?"":"like")}return!0}return!1}async function Vt(){try{const t=tt(!1),n=t?`?reactorId=${encodeURIComponent(t)}`:"",e={},s=Q();s&&(e.Authorization=`Bearer ${s}`);const a=await fetch(`/api/public/html-library${n}`,{cache:"no-store",headers:e,credentials:"same-origin"});if(!a.ok)return null;const i=await a.json();if(i&&i.ok===!0&&Array.isArray(i.items))return{items:i.items,categories:Array.isArray(i.categories)?i.categories:null,reactions:i.reactions&&typeof i.reactions=="object"?i.reactions:{},myReactions:i.myReactions&&typeof i.myReactions=="object"?i.myReactions:{}}}catch{}return null}function mt(){const t=document.querySelectorAll("[data-html-hub]");if(!t.length)return;const n=Vt(),e=Ot(),s=[];function a(){const o=document.querySelectorAll(".hd-cat-picker.is-open .hd-cat-menu");if(!o.length)return;const d=window.matchMedia&&window.matchMedia("(max-width: 767px)").matches;o.forEach(h=>{if(!d){h.style.top="",h.style.maxHeight="";return}const b=window.visualViewport,g=b&&b.height?b.height:window.innerHeight,c=b&&typeof b.offsetTop=="number"?b.offsetTop:0,v=Math.max(12,Math.round(c+12)),y=Math.max(180,Math.round(Math.min(g-24,window.innerHeight*.72)));h.style.top=`${v}px`,h.style.maxHeight=`${y}px`})}window.visualViewport&&!window.__msmaiCatVvBound&&(window.__msmaiCatVvBound=!0,window.visualViewport.addEventListener("resize",a),window.visualViewport.addEventListener("scroll",a),window.addEventListener("resize",a));function i(o=null){document.querySelectorAll(".hd-cat-picker.is-open").forEach(d=>{if(d===o)return;d.classList.remove("is-open");const h=d.querySelector(".hd-cat-menu");h&&(h.style.top="",h.style.maxHeight="");const b=d.closest("[data-html-hub]");if(b)b.querySelectorAll("[data-cat-picker-toggle], [data-cat-picker-mobile-toggle]").forEach(g=>g.setAttribute("aria-expanded","false"));else{const g=d.querySelector("[data-cat-picker-toggle]");g&&g.setAttribute("aria-expanded","false")}})}t.forEach((o,d)=>{const h=o.dataset.hubMode||"home",b=h==="full",g=h==="full"?12:8;let c="all",v="",y=g,w=_t();const m=`hd-hub-search-${d+1}`;o.classList.add("hd-html-hub"),o.innerHTML=`
        <div class="hd-hub-toolbar">
          <div class="hd-hub-toolbar-top">
            ${b?`
              <form class="hd-hub-search" role="search">
                <label class="hd-sr-only" for="${m}">T\xECm ki\u1EBFm t\xE0i li\u1EC7u ho\u1EB7c game</label>
                <svg class="hd-hub-search-icon" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/>
                </svg>
                <input id="${m}" type="search" placeholder="T\xECm game vui ho\u1EB7c t\xE0i li\u1EC7u..." autocomplete="off">
                <button type="submit" class="hd-hub-search-btn">
                  <span class="hd-search-btn-desktop">T\xECm ki\u1EBFm</span>
                  <span class="hd-search-btn-mobile">T\xECm</span>
                </button>
              </form>
            `:""}
            <div class="hd-hub-top-controls">
              <div class="hd-hub-topic-slot" data-topic-slot></div>
              <div class="hd-hub-view-toggle" role="group" aria-label="Ch\u1EBF \u0111\u1ED9 hi\u1EC3n th\u1ECB">
                <button type="button" class="hd-hub-view-btn${w==="grid"?" is-active":""}" data-hub-view="grid" aria-pressed="${w==="grid"?"true":"false"}" aria-label="Xem d\u1EA1ng l\u01B0\u1EDBi" title="Xem d\u1EA1ng l\u01B0\u1EDBi">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <rect x="3" y="3" width="7" height="7" rx="1.5"/>
                    <rect x="14" y="3" width="7" height="7" rx="1.5"/>
                    <rect x="3" y="14" width="7" height="7" rx="1.5"/>
                    <rect x="14" y="14" width="7" height="7" rx="1.5"/>
                  </svg>
                </button>
                <button type="button" class="hd-hub-view-btn${w==="list"?" is-active":""}" data-hub-view="list" aria-pressed="${w==="list"?"true":"false"}" aria-label="Xem d\u1EA1ng danh s\xE1ch" title="Xem d\u1EA1ng danh s\xE1ch">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <line x1="8" y1="6" x2="21" y2="6"/>
                    <line x1="8" y1="12" x2="21" y2="12"/>
                    <line x1="8" y1="18" x2="21" y2="18"/>
                    <circle cx="4" cy="6" r="1.2" fill="currentColor" stroke="none"/>
                    <circle cx="4" cy="12" r="1.2" fill="currentColor" stroke="none"/>
                    <circle cx="4" cy="18" r="1.2" fill="currentColor" stroke="none"/>
                  </svg>
                </button>
              </div>
            </div>
          </div>
          <div class="hd-hub-cat-row">
            <div class="hd-hub-filters" role="group" aria-label="L\u1ECDc t\xE0i li\u1EC7u v\xE0 tr\xF2 ch\u01A1i"></div>
            <p class="hd-hub-result-meta" data-hub-meta aria-live="polite"></p>
          </div>
        </div>
        <div class="hd-hub-grid is-view-${w}" data-hub-grid></div>
        <div class="hd-hub-load-more-wrap" data-hub-more-wrap hidden></div>
      `;const S=o.querySelector("[data-topic-slot]"),T=o.querySelector(".hd-hub-filters"),E=o.querySelector("[data-hub-meta]"),I=o.querySelector("[data-hub-grid]"),C=o.querySelector("[data-hub-more-wrap]"),jt=o.querySelector(".hd-hub-search"),B=o.querySelector(`#${m}`),U=o.querySelector(".hd-hub-view-toggle"),Ft=5,vt=(r,l)=>r.label.localeCompare(l.label,"vi",{sensitivity:"base",numeric:!0}),Dt=(r,l)=>l.count-r.count||vt(r,l),yt='<svg class="hd-cat-trigger-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>';function Nt(r){w=r==="list"?"list":"grid",I.classList.toggle("is-view-grid",w==="grid"),I.classList.toggle("is-view-list",w==="list"),U&&U.querySelectorAll("[data-hub-view]").forEach(l=>{const u=l.dataset.hubView===w;l.classList.toggle("is-active",u),l.setAttribute("aria-pressed",String(u))})}function zt(){const r=R.map(u=>({key:u.id,label:u.label,count:M.filter(f=>dt(f,u.id)).length}));return(M.length===0?r:r.filter(u=>u.count>0||u.key===c)).sort(vt)}function Pt(){return M.filter(r=>dt(r,c)&&Et(r,v))}function Wt(r){if(!E)return;if(M.length===0){E.textContent="";return}const l=R.find(A=>A.id===c),u=c==="all"?"T\u1EA5t c\u1EA3":l?l.label:c,f=v.trim();f?E.textContent=c==="all"?`${r} t\xE0i li\u1EC7u \xB7 "${f}"`:`${r} t\xE0i li\u1EC7u \xB7 ${u} \xB7 "${f}"`:E.textContent=`${r} t\xE0i li\u1EC7u \xB7 ${u}`}function wt(r){const l=V(r).trim(),u=S.querySelector(".hd-cat-list");if(!u)return;let f=0;u.querySelectorAll(".hd-cat-option").forEach(k=>{const $=V(k.getAttribute("data-cat-label")||k.textContent||""),x=!l||$.includes(l);k.hidden=!x,x&&(f+=1)});const A=u.querySelector(".hd-cat-empty");A&&(A.hidden=f>0)}function kt(r){r.stopPropagation();const l=S.querySelector(".hd-cat-picker");if(!l)return;const u=!l.classList.contains("is-open");if(i(u?l:null),l.classList.toggle("is-open",u),o.querySelectorAll("[data-cat-picker-toggle], [data-cat-picker-mobile-toggle]").forEach(f=>f.setAttribute("aria-expanded",String(u))),u){a();const f=l.querySelector(".hd-cat-search-input");f&&(f.value="",wt(""),(!window.matchMedia||window.matchMedia("(min-width: 768px)").matches)&&setTimeout(()=>f.focus(),20))}else{const f=l.querySelector(".hd-cat-menu");f&&(f.style.top="",f.style.maxHeight="")}}function O(){const r=zt();new Set(["all",...r.map(L=>L.key)]).has(c)||(c="all");const u=M.length,f=r.slice().sort(Dt).slice(0,Ft),A=new Set(f.map(L=>L.key)),k=r.find(L=>L.key===c)||null,$=!!(k&&!A.has(k.key));if(r.length===0){S.innerHTML="",T.innerHTML=`
            <button type="button" class="hd-hub-filter-btn${c==="all"?" is-active":""}" data-filter="all" aria-pressed="${c==="all"?"true":"false"}">
              <span>T\u1EA5t c\u1EA3</span>
              <span class="hd-hub-count">${u}</span>
            </button>
          `;return}const x=$?k.label:`T\u1EA5t c\u1EA3 ch\u1EE7 \u0111\u1EC1 (${r.length})`,z=$?k.label:`Ch\u1EE7 \u0111\u1EC1 (${r.length})`,Lt=$?`<span class="hd-hub-count">${k.count}</span>`:"",Kt=[{key:"all",label:"T\u1EA5t c\u1EA3 ch\u1EE7 \u0111\u1EC1",count:u},...r];S.innerHTML=`
          <div class="hd-cat-picker">
            <button
              type="button"
              class="hd-cat-trigger hd-hub-topic-trigger${$?" is-active":""}"
              data-cat-picker-toggle
              aria-haspopup="listbox"
              aria-expanded="false"
            >
              ${yt}
              <span class="hd-cat-trigger-label">
                <span class="hd-cat-trigger-desktop">${p(x)}</span>
                <span class="hd-cat-trigger-mobile">${p(z)}</span>
              </span>
              ${Lt}
              <span class="hd-cat-trigger-caret" aria-hidden="true">\u25BE</span>
            </button>
            <div class="hd-cat-menu" role="dialog" aria-label="Ch\u1ECDn ch\u1EE7 \u0111\u1EC1">
              <div class="hd-cat-search-wrap">
                <input
                  type="search"
                  class="hd-cat-search-input"
                  placeholder="T\xECm ch\u1EE7 \u0111\u1EC1 (VD: IELTS, MATH, MOVERS)..."
                  aria-label="T\xECm nhanh ch\u1EE7 \u0111\u1EC1"
                  autocomplete="off"
                />
              </div>
              <div class="hd-cat-list" role="listbox">
                ${Kt.map(L=>{const j=L.key===c;return`
                      <button
                        type="button"
                        role="option"
                        class="hd-cat-option${j?" is-active":""}"
                        data-filter="${p(L.key)}"
                        data-cat-label="${p(L.label)}"
                        aria-selected="${j?"true":"false"}"
                      >
                        <span class="hd-cat-opt-text">${p(L.label)}</span>
                        <span class="hd-hub-count">${L.count}</span>
                      </button>
                    `}).join("")}
                <p class="hd-cat-empty" hidden>Kh\xF4ng t\xECm th\u1EA5y ch\u1EE7 \u0111\u1EC1 ph\xF9 h\u1EE3p.</p>
              </div>
            </div>
          </div>
        `,T.innerHTML=`
          <button
            type="button"
            class="hd-cat-trigger hd-hub-topic-trigger hd-hub-topic-trigger--mobile${$?" is-active":""}"
            data-cat-picker-mobile-toggle
            aria-haspopup="listbox"
            aria-expanded="false"
          >
            ${yt}
            <span class="hd-cat-trigger-label">${p(z)}</span>
            ${Lt}
            <span class="hd-cat-trigger-caret" aria-hidden="true">\u25BE</span>
          </button>
          <button type="button" class="hd-hub-filter-btn${c==="all"?" is-active":""}" data-filter="all" aria-pressed="${c==="all"?"true":"false"}">
            <span>T\u1EA5t c\u1EA3</span>
            <span class="hd-hub-count">${u}</span>
          </button>
          ${f.map(L=>{const j=L.key===c;return`
                <button type="button" class="hd-hub-filter-btn${j?" is-active":""}" data-filter="${p(L.key)}" aria-pressed="${j?"true":"false"}">
                  <span>${p(L.label)}</span>
                  <span class="hd-hub-count">${L.count}</span>
                </button>
              `}).join("")}
        `}function Gt(){O()}function q(r=!1,l=0){const u=Pt();if(Wt(u.length),M.length===0){I.innerHTML=`
            <div class="hd-hub-empty hd-card-enter">
              <p><strong>Kho T\xE0i li\u1EC7u &amp; Tr\xF2 ch\u01A1i hi\u1EC7n \u0111ang tr\u1ED1ng.</strong><br>C\xE1c t\xE0i li\u1EC7u v\xE0 tr\xF2 ch\u01A1i t\u01B0\u01A1ng t\xE1c m\u1EDBi C\xF4 Mai Hu\u1EF3nh \u0111\u0103ng t\u1EA3i s\u1EBD hi\u1EC3n th\u1ECB t\u1EF1 \u0111\u1ED9ng ngay t\u1EA1i \u0111\xE2y.</p>
            </div>
          `,C&&(C.innerHTML="",C.hidden=!0);return}if(!u.length){I.innerHTML=`
            <div class="hd-hub-empty hd-card-enter">
              <p>Ch\u01B0a t\xECm th\u1EA5y m\u1EE5c ph\xF9 h\u1EE3p v\u1EDBi t\u1EEB kh\xF3a c\u1EE7a b\u1EA1n.</p>
              <button type="button" class="hd-hub-filter-btn is-active" data-reset-hub>Xem t\u1EA5t c\u1EA3 m\u1EE5c</button>
            </div>
          `,C&&(C.innerHTML="",C.hidden=!0);return}const f=u.slice(0,y);I.innerHTML=f.map((A,k)=>{const $=r&&k>=l,x=$?k-l:k;return Rt(A,x,$)}).join(""),C&&(u.length-f.length>0?(C.hidden=!1,C.innerHTML=`
              <button type="button" class="hd-hub-load-more" data-hub-load-more>
                Xem th\xEAm t\xE0i li\u1EC7u
              </button>
            `):(C.innerHTML="",C.hidden=!0)),typeof window.hdObserveMotion=="function"&&window.hdObserveMotion(I)}S.addEventListener("click",r=>{if(r.target.closest("[data-cat-picker-toggle]")){kt(r);return}const l=r.target.closest(".hd-cat-option");l&&(c=l.dataset.filter||"all",y=g,i(),O(),q(!0))}),S.addEventListener("input",r=>{const l=r.target.closest(".hd-cat-search-input");l&&wt(l.value)}),T.addEventListener("click",r=>{if(r.target.closest("[data-cat-picker-mobile-toggle]")){kt(r);return}const l=r.target.closest(".hd-hub-filter-btn");l&&(c=l.dataset.filter||"all",y=g,i(),O(),q(!0))}),U?.addEventListener("click",r=>{const l=r.target.closest("[data-hub-view]");if(!l)return;const u=l.dataset.hubView==="list"?"list":"grid";Ht(u),s.forEach(f=>f.syncViewMode(u))}),B?.addEventListener("input",()=>{v=B.value,y=g,q(!0)}),jt?.addEventListener("submit",r=>{r.preventDefault(),B&&(v=B.value,y=g,q(!0),B.focus())}),C?.addEventListener("click",r=>{if(!r.target.closest("[data-hub-load-more]"))return;const u=y;y+=g,q(!0,u)}),I.addEventListener("click",r=>{if(bt(r))return;if(r.target.closest("[data-reset-hub]")){c="all",v="",y=g,B&&(B.value=""),i(),O(),q(!0);return}const u=r.target.closest("[data-open-html-newtab]");if(u){const $=u.dataset.openHtmlNewtab,x=M.find(z=>z.id===$);x&&typeof window.MS_MAI_TRACK_ITEM=="function"&&window.MS_MAI_TRACK_ITEM(x.id,x.title);return}const f=r.target.closest("[data-open-html]");if(!f)return;const A=f.dataset.openHtml,k=M.find($=>$.id===A);k&&e.openViewer(k,f)}),O(),q(!1),s.push({renderFilters:O,updateCounts:Gt,renderGrid:q,syncViewMode:Nt})}),document.addEventListener("click",o=>{o.target.closest(".hd-react-wrap")||D(),!o.target.closest(".hd-cat-picker")&&!o.target.closest("[data-cat-picker-mobile-toggle]")&&i()}),document.addEventListener("keydown",o=>{o.key==="Escape"&&(D(),i())}),n.then(o=>{if(!o)return;F=o.reactions||Object.create(null),_=o.myReactions||Object.create(null);const d=ot(o.categories),h=rt(d),b=xt(o.items,h),g=ot(o.categories,b),c=JSON.stringify(b)!==JSON.stringify(M),v=JSON.stringify(g)!==JSON.stringify(R);M=b,R=g,window.HTML_LIBRARY_ITEMS=M,window.HTML_LIBRARY_CATEGORIES=R,!(!c&&!v)&&s.forEach(({renderFilters:y,updateCounts:w,renderGrid:m})=>{v?y():w(),m(c)})})}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",mt):mt()})();
