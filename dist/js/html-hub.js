(()=>{"use strict";const N=[],vt=new Set(["/assets/cover-speak-english.webp","/assets/cover-french.webp","/assets/cover-cambridge-cefr.webp","/assets/cover-deutsch.webp","/assets/cover-ielts.webp","/assets/cover-toeic.webp","/assets/cover-global-success.webp","/assets/cover-students-class.webp","/assets/card-html-game.svg","/assets/card-sky-emerald-pattern.svg","/assets/card-gold-orange-pattern.svg","/assets/card-pink-plum-pattern.svg","/assets/card-vocab-flashcard.svg","/assets/card-grammar-notebook.svg","/assets/card-listening-audio.svg","/assets/card-exam-reading.svg"]),yt=/^\/uploads\/[a-zA-Z0-9._-]+\.(?:png|jpe?g|webp|gif)$/i,wt={game:"assets/cover-speak-english.webp",doc:"assets/cover-speak-english.webp"},W=new Set(["crimson","cobalt","emerald"]),Y=[{id:"game",label:"Game vui"},{id:"doc",label:"T\xE0i li\u1EC7u"}];let L=N.slice(),R=Y.map(t=>({...t})),F=Object.create(null),_=Object.create(null);const I=[{key:"like",emoji:"\u{1F44D}",label:"Th\xEDch"},{key:"love",emoji:"\u2764\uFE0F",label:"Y\xEAu th\xEDch"},{key:"haha",emoji:"\u{1F602}",label:"Haha"},{key:"wow",emoji:"\u{1F62E}",label:"Wow"},{key:"sad",emoji:"\u{1F622}",label:"Bu\u1ED3n"},{key:"angry",emoji:"\u{1F621}",label:"Ph\u1EABn n\u1ED9"},{key:"dislike",emoji:"\u{1F44E}",label:"Kh\xF4ng th\xEDch"}],U=new Map(I.map(t=>[t.key,t])),X="ms_mai_reactor_id_v1";function J(){const t=[];try{window.sessionStorage&&t.push(window.sessionStorage)}catch{}try{window.localStorage&&t.push(window.localStorage)}catch{}for(const n of t)try{const e=n.getItem("ms_mai_session_v2");if(!e)continue;const i=JSON.parse(e);if(i&&typeof i.sessionToken=="string"&&i.sessionToken.trim())return i.sessionToken.trim()}catch{}return""}function Z(t=!1){try{const n=window.localStorage?window.localStorage.getItem(X):"";if(n&&/^[a-zA-Z0-9_-]{8,64}$/.test(n))return n;if(t&&window.localStorage){const e=`r_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,10)}`;return window.localStorage.setItem(X,e),e}}catch{}return""}function kt(){const t={total:0};for(const n of I)t[n.key]=0;return t}function Q(t){const n=F[t],e=kt();if(!n||typeof n!="object")return e;let i=0;for(const s of I){const a=Math.max(0,Number(n[s.key]||0)|0);e[s.key]=a,i+=a}return e.total=i,e}function P(t,{compact:n=!1}={}){const e=h(t),i=_[t]||"",s=i?U.get(i):null,a=Q(t),g=I.filter(u=>a[u.key]>0).sort((u,b)=>a[b.key]-a[u.key]).slice(0,3),d=I.filter(u=>a[u.key]>0).map(u=>`${u.label}: ${a[u.key]}`).join(" \xB7 "),p=s?` is-reacted is-react-${s.key}`:"",v=s?s.emoji:"\u{1F44D}",l=s?s.label:"Th\xEDch";return`
      <div class="hd-react-bar${n?" is-compact":""}" data-react-bar="${e}">
        <div class="hd-react-wrap">
          <div class="hd-react-pill-group">
            <button
              type="button"
              class="hd-react-main-btn${p}"
              data-react-toggle="${e}"
              aria-pressed="${s?"true":"false"}"
              title="${s?`B\u1ECF c\u1EA3m x\xFAc (${h(l)})`:"Th\xEDch b\xE0i n\xE0y"}"
            >
              <span class="hd-react-btn-emoji" aria-hidden="true">${v}</span>
              <span class="hd-react-btn-text">${h(l)}</span>
            </button>
            <button
              type="button"
              class="hd-react-more-btn${p}"
              data-react-open-picker="${e}"
              aria-label="Ch\u1ECDn bi\u1EC3u t\u01B0\u1EE3ng c\u1EA3m x\xFAc"
              title="Ch\u1ECDn bi\u1EC3u t\u01B0\u1EE3ng c\u1EA3m x\xFAc (\u{1F44D} \u2764\uFE0F \u{1F602} \u{1F62E} \u{1F622} \u{1F621} \u{1F44E})"
            >
              <span aria-hidden="true">\u25BE</span>
            </button>
          </div>
          <div class="hd-react-dock" role="menu" aria-label="Bi\u1EC3u t\u01B0\u1EE3ng c\u1EA3m x\xFAc">
            ${I.map(u=>{const b=i===u.key;return`
                <button
                  type="button"
                  role="menuitem"
                  class="hd-react-emoji-btn${b?" is-active":""}"
                  data-react-pick="${u.key}"
                  data-react-item="${e}"
                  data-label="${h(u.label)}"
                  aria-label="${h(u.label)}"
                  aria-pressed="${b?"true":"false"}"
                >
                  <span aria-hidden="true">${u.emoji}</span>
                </button>
              `}).join("")}
          </div>
        </div>
        ${a.total>0?`
              <div class="hd-react-summary" data-react-summary="${e}" title="${h(d)}">
                <span class="hd-react-stack" aria-hidden="true">
                  ${g.map(u=>`<span class="hd-react-stack-dot">${u.emoji}</span>`).join("")}
                </span>
                <span class="hd-react-total">${a.total}</span>
              </div>
            `:`<div class="hd-react-summary is-empty" data-react-summary="${e}"></div>`}
      </div>
    `}function D(t=null){document.querySelectorAll(".hd-react-wrap.is-picker-open").forEach(n=>{n!==t&&n.classList.remove("is-picker-open")})}function tt(t,n=!1){t&&document.querySelectorAll("[data-react-bar]").forEach(e=>{if(e.getAttribute("data-react-bar")!==t)return;const i=e.classList.contains("is-compact"),s=document.createElement("div");s.innerHTML=P(t,{compact:i});const a=s.firstElementChild;a&&(n&&a.classList.add("is-pop"),e.replaceWith(a))})}async function et(t,n){if(!t)return;const e=_[t]||"",i=n===e?"":n||"",s=Q(t);e&&s[e]>0&&(s[e]-=1),i&&U.has(i)&&(s[i]=(s[i]||0)+1),s.total=I.reduce((a,g)=>a+(s[g.key]||0),0),F[t]=s,i?_[t]=i:delete _[t],D(),tt(t,!0);try{const a={"Content-Type":"application/json"},g=J();g&&(a.Authorization=`Bearer ${g}`);const d=await fetch("/api/public/reactions",{method:"POST",headers:a,credentials:"same-origin",body:JSON.stringify({itemId:t,reaction:n===e?"":n||"",reactorId:Z(!0)})});if(!d.ok)return;const p=await d.json();p&&p.ok===!0&&p.counts&&(F[t]=p.counts,p.myReaction?_[t]=p.myReaction:delete _[t],tt(t,!1))}catch{}}window.DEFAULT_HTML_LIBRARY_ITEMS=N,window.HTML_LIBRARY_ITEMS=L,window.HTML_LIBRARY_CATEGORIES=R;function at(t,n="doc"){const e=String(t||n).trim().toLowerCase().replace(/[^a-z0-9_-]/g,"").slice(0,48);return!e||e==="all"||e==="soon"?n:e}function st(t){return t==="game"?"Game vui":"T\xE0i li\u1EC7u"}function nt(t){const n=new Map;if(Array.isArray(t))for(const e of t)!e||!e.id||n.set(e.id,e.label);return n}function z(t){const n=String(t||"").trim();return/^game\s+vui\s+html5?$/i.test(n)?"Game vui":/^tài\s+liệu\s+html5?$/i.test(n)?"T\xE0i li\u1EC7u":n}function $t(t){const n=String(t||"").trim();return/^html5?\s+tương\s+tác$/i.test(n)?"T\u01B0\u01A1ng t\xE1c":n}function it(t,n=[]){const e=[],i=new Set;if(Array.isArray(t)&&t.length>0)for(const s of t){if(!s||typeof s!="object")continue;const a=at(s.id,"");if(!a||i.has(a))continue;i.add(a);const g=z(s.label)||st(a);e.push({id:a,label:g})}if(!e.length)for(const s of Y)i.add(s.id),e.push({...s});if(Array.isArray(n))for(const s of n){if(!s||!s.category||i.has(s.category))continue;i.add(s.category);const a=z(s.categoryLabel)||st(s.category);e.push({id:s.category,label:a})}return e}function h(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function rt(t){return!t||/^\/\//.test(t)||/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(t)||t.includes("\\")||t.includes("..")||/[\x00-\x1f]/.test(t)}function ot(t,n){const e=wt[n==="game"?"game":"doc"],i=String(t||"").trim();if(rt(i))return e;const s="/"+i.replace(/^\/+/,"");return!vt.has(s)&&!yt.test(s)?e:i.startsWith("/")?s:s.slice(1)}function G(t){const n=String(t||"").trim();if(rt(n))return"";const e="/"+n.replace(/^\/+/,"");return!e.startsWith("/html-apps/")&&!e.startsWith("/html-docs/")?"":n.startsWith("/")?e:e.slice(1)}function Vt(t){const e=((t&&t.fileName?String(t.fileName).trim():"")||(t&&t.file?String(t.file).split("?")[0].split("#")[0].split("/").pop():"")||`${t&&t.id||"tai-lieu"}.html`).split(/[\\/]/).pop().replace(/[\x00-\x1f<>:"/\\|?*]+/g,"-").replace(/^\.+/,"").trim(),i=String(t&&t.id||"tai-lieu").replace(/[^a-zA-Z0-9_-]/g,"-")||"tai-lieu",s=e||i;return/\.(html|htm)$/i.test(s)?s:`${s}.html`}function Lt(t,n){if(!t||typeof t!="object")return null;const e=String(t.id||"").trim();if(!e)return null;const i=at(t.category,"doc"),s=t.status==="soon"?"soon":"live",a=G(t.file);if(s==="live"&&!a)return null;const g=W.has(t.tone)?t.tone:i==="game"?"crimson":"cobalt",p=(n instanceof Map?n:nt(R)).get(i)||"",v=z(t.categoryLabel)||z(p)||(i==="game"?"Game vui":"T\xE0i li\u1EC7u"),l=String(t.title||"").trim()||"T\xE0i li\u1EC7u",u=String(t.summary||"").trim(),b=ot(t.cover,i),y=String(t.fileName||"").trim(),S=String(t.fileSize||"").trim(),f=Array.isArray(t.tags)?t.tags.map(T=>$t(T)).filter(Boolean).slice(0,8):[],H=Number(t.createdAtMs)||0,A=String(t.createdAt||"").trim();return{id:e,title:l,category:i,categoryLabel:v,status:s,tone:g,file:a,fileName:y,fileSize:S,cover:b,summary:u,tags:f,createdAt:A,createdAtMs:H}}function St(t,n){const e=new Set,i=(Array.isArray(t)?t:[]).map(d=>Lt(d,n)).filter(Boolean).sort((d,p)=>(p.createdAtMs||0)-(d.createdAtMs||0)),s=[];for(const d of i)e.has(d.id)||(e.add(d.id),s.push(d));const a=[],g=[];for(const d of N)e.has(d.id)||(e.add(d.id),d.status==="soon"?g.push(d):a.push(d));return[...s,...a,...g]}function q(t){return String(t||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d")}function ct(t,n){return n==="all"?!0:n==="soon"?t.status==="soon":t.category===n}function Tt(t,n){if(!n)return!0;const e=q(n.trim());return e?q([t.title,t.categoryLabel,t.summary,...t.tags||[]].join(" ")).includes(e):!0}function Nt(t,n,e=""){return`
      <button type="button" class="hd-btn ${n}" ${e}>
        <svg class="hd-btn-bg" viewBox="0 0 220 52" preserveAspectRatio="none" aria-hidden="true">
          <path d="M 18 4 L 74 2 L 146 3 L 200 2 C 213 5 219 16 218 28 C 217 41 208 49 194 50 L 122 51 L 46 49 L 20 50 C 7 47 1 37 2 24 C 3 12 8 6 18 4 Z"/>
        </svg>
        <span class="hd-btn-label">${h(t)}</span>
      </button>
    `}function lt(){return document.documentElement.dataset.motion||window.hdMotionTier||"full"}const dt="msmai_hub_view_mode";function Ct(){try{return(window.localStorage?window.localStorage.getItem(dt):"")==="list"?"list":"grid"}catch{return"grid"}}function Mt(t){try{window.localStorage&&window.localStorage.setItem(dt,t==="list"?"list":"grid")}catch{}}function At(t,n){const e=q(t);return e.includes("mien phi")||e.includes("free")?"hd-tag-free":e.includes("tuong tac")||e.includes("interactive")||e.includes("game")||e.includes("tro choi")||n%2===0?"hd-tag-interactive":"hd-tag-free"}function Et(t,n=0,e=!1){const i=W.has(t.tone)?t.tone:"cobalt",s=ot(t.cover,t.category),a=G(t.file),g=t.status==="live"&&!!a,d=lt(),p=e?" hd-card-enter":"",v=e?` style="animation-delay:${d==="full"?Math.min(n,6)*40:0}ms"`:"";if(g){const l=t.category==="game"?"Ch\u01A1i ngay":"Xem ngay",u=t.category==="game"?"Ch\u01A1i tr\u1EF1c ti\u1EBFp":"M\u1EDF xem",b=(Array.isArray(t.tags)?t.tags:[]).slice(0,2),y=b.length?`<div class="hd-html-tags">${b.map((S,f)=>`<span class="hd-tag-pill ${At(S,f)}">${h(S)}</span>`).join("")}</div>`:"";return`
        <article class="hd-html-card hd-html-card--live hd-html-card--${h(i)}${p}"${v}>
          <div class="hd-html-card-media">
            <img src="${h(s)}" alt="${h(t.title)}" width="600" height="450" loading="lazy">
            <span class="hd-html-status-pill hd-html-status-pill--live">
              <span class="hd-live-dot" aria-hidden="true"></span>
              <span class="hd-live-text">${h(u)}</span>
            </span>
          </div>
          <div class="hd-html-card-body">
            <div class="hd-html-card-main">
              <span class="hd-html-kicker">${h(t.categoryLabel)}</span>
              <h3>${h(t.title)}</h3>
            </div>
            <div class="hd-html-card-side">
              ${y}
              <div class="hd-html-actions">
                <button type="button" class="hd-html-action-btn" data-open-html="${h(t.id)}">${h(l)}</button>
                <a class="hd-html-newtab-btn" href="${h(a)}" target="_blank" rel="noopener" data-open-html-newtab="${h(t.id)}" aria-label="M\u1EDF tab m\u1EDBi: ${h(t.title)}" title="M\u1EDF tab m\u1EDBi">
                  <svg class="hd-newtab-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                    <polyline points="15 3 21 3 21 9"/>
                    <line x1="10" y1="14" x2="21" y2="3"/>
                  </svg>
                  <span class="hd-newtab-label">M\u1EDF tab m\u1EDBi</span>
                </a>
                ${P(t.id,{compact:!0})}
              </div>
            </div>
          </div>
        </article>
      `}return`
      <article class="hd-html-card hd-html-card--soon hd-html-card--${h(i)}${p}"${v}>
        <div class="hd-editorial-frame hd-html-soon-frame">
          <img class="hd-editorial-bg" src="${h(s)}" alt="" aria-hidden="true" width="600" height="450" loading="lazy">
          <div class="hd-editorial-inner">
            <div class="hd-editorial-top">
              <span class="hd-editorial-kicker">${h(t.categoryLabel)}</span>
              <span class="hd-editorial-badge">C\xF4 Mai Hu\u1EF3nh</span>
            </div>
            <div class="hd-editorial-headline">${h(t.title)}</div>
            <div class="hd-editorial-pills">
              <span class="hd-soon-badge">S\u1EAFp ra m\u1EAFt</span>
            </div>
          </div>
        </div>
        <div class="hd-html-card-body">
          <div class="hd-html-card-main">
            <span class="hd-html-kicker">${h(t.categoryLabel)}</span>
            <h3>${h(t.title)}</h3>
          </div>
          <div class="hd-html-card-side">
            <span class="hd-soon-badge">S\u1EAFp ra m\u1EAFt</span>
            <div class="hd-html-soon-note">C\xF4 Mai Hu\u1EF3nh \u0111ang bi\xEAn so\u1EA1n \u2014 s\u1EBD s\u1EDBm m\u1EDF t\u1EA1i \u0111\xE2y.</div>
          </div>
        </div>
      </article>
    `}function _t(){let t=document.getElementById("hd-html-viewer");return t||(t=document.createElement("dialog"),t.id="hd-html-viewer",t.className="hd-html-viewer",t.setAttribute("aria-labelledby","hd-viewer-title"),t.innerHTML=`
      <div class="hd-viewer-shell">
        <header class="hd-viewer-bar">
          <div class="hd-viewer-meta">
            <span id="hd-viewer-category" class="hd-html-kicker">Game vui</span>
            <h2 id="hd-viewer-title">Tr\xECnh xem t\u01B0\u01A1ng t\xE1c HTML</h2>
          </div>
          <div class="hd-viewer-controls">
            <div id="hd-viewer-react-slot" class="hd-viewer-react-slot"></div>
            <button type="button" id="hd-viewer-fullscreen" class="hd-viewer-btn">To\xE0n m\xE0n h\xECnh</button>
            <a id="hd-viewer-newtab" class="hd-viewer-btn" href="#" target="_blank" rel="noopener">M\u1EDF tab m\u1EDBi</a>
            <button type="button" id="hd-viewer-close" class="hd-viewer-btn hd-viewer-btn--close" aria-label="\u0110\xF3ng tr\xECnh xem">\u0110\xF3ng \xD7</button>
          </div>
        </header>
        <div class="hd-viewer-stage">
          <iframe id="hd-viewer-frame" class="hd-viewer-frame" title="N\u1ED9i dung t\u01B0\u01A1ng t\xE1c HTML" src="about:blank"></iframe>
        </div>
      </div>
    `,document.body.appendChild(t),t)}function xt(){const t=_t(),n=t.querySelector(".hd-viewer-shell"),e=t.querySelector("#hd-viewer-title"),i=t.querySelector("#hd-viewer-category"),s=t.querySelector("#hd-viewer-fullscreen"),a=t.querySelector("#hd-viewer-newtab"),g=t.querySelector("#hd-viewer-close"),d=t.querySelector("#hd-viewer-frame");let p=null,v=!1,l=null;function u(){if(!s)return;const f=!!document.fullscreenElement||t.classList.contains("is-expanded");s.textContent=f?"Thu g\u1ECDn":"To\xE0n m\xE0n h\xECnh"}function b(){l&&(window.clearTimeout(l),l=null),v=!1,t.classList.remove("is-open","is-closing","is-expanded"),d&&(d.src="about:blank"),document.fullscreenElement&&document.exitFullscreen&&document.exitFullscreen().catch(()=>{}),u(),p&&typeof p.focus=="function"&&p.focus(),p=null}function y(){!t.open||v||(lt()==="full"?(v=!0,t.classList.remove("is-open"),t.classList.add("is-closing"),l=window.setTimeout(()=>{t.open?t.close():b()},160)):t.close())}function S(f,H){const A=G(f&&f.file);if(!f||!A)return;typeof window.MS_MAI_TRACK_ITEM=="function"&&window.MS_MAI_TRACK_ITEM(f.id,f.title),l&&(window.clearTimeout(l),l=null),v=!1,p=H||null,e&&(e.textContent=f.title||""),i&&(i.textContent=f.categoryLabel||""),a&&(a.href=A);const T=t.querySelector("#hd-viewer-react-slot");T&&(T.innerHTML=P(f.id,{compact:!0})),d&&(d.title=f.title||"N\u1ED9i dung t\u01B0\u01A1ng t\xE1c HTML",d.src=A),t.classList.remove("is-closing","is-open"),t.open||t.showModal(),requestAnimationFrame(()=>{t.classList.add("is-open")}),u(),g?.focus()}return g?.addEventListener("click",y),s?.addEventListener("click",async()=>{try{document.fullscreenElement?(await document.exitFullscreen(),t.classList.remove("is-expanded")):n&&n.requestFullscreen?await n.requestFullscreen():t.classList.toggle("is-expanded")}catch{t.classList.toggle("is-expanded")}u()}),document.addEventListener("fullscreenchange",u),t.addEventListener("click",f=>{ut(f)||f.target===t&&y()}),t.addEventListener("close",b),{openViewer:S,closeViewer:y}}function ut(t){const n=t.target.closest("[data-react-pick]");if(n){t.preventDefault(),t.stopPropagation();const s=n.getAttribute("data-react-item")||"",a=n.getAttribute("data-react-pick")||"";return s&&a&&et(s,a),!0}const e=t.target.closest("[data-react-open-picker]");if(e){t.preventDefault(),t.stopPropagation();const s=e.closest(".hd-react-wrap");if(s){const a=!s.classList.contains("is-picker-open");D(s),s.classList.toggle("is-picker-open",a)}return!0}const i=t.target.closest("[data-react-toggle]");if(i){t.preventDefault(),t.stopPropagation();const s=i.getAttribute("data-react-toggle")||"";if(s){const a=_[s]||"";et(s,a?"":"like")}return!0}return!1}async function Rt(){try{const t=Z(!1),n=t?`?reactorId=${encodeURIComponent(t)}`:"",e={},i=J();i&&(e.Authorization=`Bearer ${i}`);const s=await fetch(`/api/public/html-library${n}`,{cache:"no-store",headers:e,credentials:"same-origin"});if(!s.ok)return null;const a=await s.json();if(a&&a.ok===!0&&Array.isArray(a.items))return{items:a.items,categories:Array.isArray(a.categories)?a.categories:null,reactions:a.reactions&&typeof a.reactions=="object"?a.reactions:{},myReactions:a.myReactions&&typeof a.myReactions=="object"?a.myReactions:{}}}catch{}return null}function ht(){const t=document.querySelectorAll("[data-html-hub]");if(!t.length)return;const n=Rt(),e=xt(),i=[];function s(a=null){document.querySelectorAll(".hd-cat-picker.is-open").forEach(g=>{if(g===a)return;g.classList.remove("is-open");const d=g.closest("[data-html-hub]");if(d)d.querySelectorAll("[data-cat-picker-toggle], [data-cat-picker-mobile-toggle]").forEach(p=>p.setAttribute("aria-expanded","false"));else{const p=g.querySelector("[data-cat-picker-toggle]");p&&p.setAttribute("aria-expanded","false")}})}t.forEach((a,g)=>{const d=a.dataset.hubMode||"home",p=d==="full",v=d==="full"?12:8;let l="all",u="",b=v,y=Ct();const S=`hd-hub-search-${g+1}`;a.classList.add("hd-html-hub"),a.innerHTML=`
        <div class="hd-hub-toolbar">
          <div class="hd-hub-toolbar-top">
            ${p?`
              <form class="hd-hub-search" role="search">
                <label class="hd-sr-only" for="${S}">T\xECm ki\u1EBFm t\xE0i li\u1EC7u ho\u1EB7c game</label>
                <svg class="hd-hub-search-icon" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/>
                </svg>
                <input id="${S}" type="search" placeholder="T\xECm game vui ho\u1EB7c t\xE0i li\u1EC7u..." autocomplete="off">
                <button type="submit" class="hd-hub-search-btn">
                  <span class="hd-search-btn-desktop">T\xECm ki\u1EBFm</span>
                  <span class="hd-search-btn-mobile">T\xECm</span>
                </button>
              </form>
            `:""}
            <div class="hd-hub-top-controls">
              <div class="hd-hub-topic-slot" data-topic-slot></div>
              <div class="hd-hub-view-toggle" role="group" aria-label="Ch\u1EBF \u0111\u1ED9 hi\u1EC3n th\u1ECB">
                <button type="button" class="hd-hub-view-btn${y==="grid"?" is-active":""}" data-hub-view="grid" aria-pressed="${y==="grid"?"true":"false"}" aria-label="Xem d\u1EA1ng l\u01B0\u1EDBi" title="Xem d\u1EA1ng l\u01B0\u1EDBi">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <rect x="3" y="3" width="7" height="7" rx="1.5"/>
                    <rect x="14" y="3" width="7" height="7" rx="1.5"/>
                    <rect x="3" y="14" width="7" height="7" rx="1.5"/>
                    <rect x="14" y="14" width="7" height="7" rx="1.5"/>
                  </svg>
                </button>
                <button type="button" class="hd-hub-view-btn${y==="list"?" is-active":""}" data-hub-view="list" aria-pressed="${y==="list"?"true":"false"}" aria-label="Xem d\u1EA1ng danh s\xE1ch" title="Xem d\u1EA1ng danh s\xE1ch">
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
        <div class="hd-hub-grid is-view-${y}" data-hub-grid></div>
        <div class="hd-hub-load-more-wrap" data-hub-more-wrap hidden></div>
      `;const f=a.querySelector("[data-topic-slot]"),H=a.querySelector(".hd-hub-filters"),A=a.querySelector("[data-hub-meta]"),T=a.querySelector("[data-hub-grid]"),C=a.querySelector("[data-hub-more-wrap]"),It=a.querySelector(".hd-hub-search"),j=a.querySelector(`#${S}`),K=a.querySelector(".hd-hub-view-toggle"),Ht=5,pt=(r,o)=>r.label.localeCompare(o.label,"vi",{sensitivity:"base",numeric:!0}),jt=(r,o)=>o.count-r.count||pt(r,o),gt='<svg class="hd-cat-trigger-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>';function Ot(r){y=r==="list"?"list":"grid",T.classList.toggle("is-view-grid",y==="grid"),T.classList.toggle("is-view-list",y==="list"),K&&K.querySelectorAll("[data-hub-view]").forEach(o=>{const c=o.dataset.hubView===y;o.classList.toggle("is-active",c),o.setAttribute("aria-pressed",String(c))})}function qt(){const r=R.map(c=>({key:c.id,label:c.label,count:L.filter(m=>ct(m,c.id)).length}));return(L.length===0?r:r.filter(c=>c.count>0||c.key===l)).sort(pt)}function Bt(){return L.filter(r=>ct(r,l)&&Tt(r,u))}function Ft(r){if(!A)return;if(L.length===0){A.textContent="";return}const o=R.find(M=>M.id===l),c=l==="all"?"T\u1EA5t c\u1EA3":o?o.label:l,m=u.trim();m?A.textContent=l==="all"?`${r} t\xE0i li\u1EC7u \xB7 "${m}"`:`${r} t\xE0i li\u1EC7u \xB7 ${c} \xB7 "${m}"`:A.textContent=`${r} t\xE0i li\u1EC7u \xB7 ${c}`}function ft(r){const o=q(r).trim(),c=f.querySelector(".hd-cat-list");if(!c)return;let m=0;c.querySelectorAll(".hd-cat-option").forEach(w=>{const $=q(w.getAttribute("data-cat-label")||w.textContent||""),E=!o||$.includes(o);w.hidden=!E,E&&(m+=1)});const M=c.querySelector(".hd-cat-empty");M&&(M.hidden=m>0)}function mt(r){r.stopPropagation();const o=f.querySelector(".hd-cat-picker");if(!o)return;const c=!o.classList.contains("is-open");if(s(c?o:null),o.classList.toggle("is-open",c),a.querySelectorAll("[data-cat-picker-toggle], [data-cat-picker-mobile-toggle]").forEach(m=>m.setAttribute("aria-expanded",String(c))),c){const m=o.querySelector(".hd-cat-search-input");m&&(m.value="",ft(""),setTimeout(()=>m.focus(),20))}}function O(){const r=qt();new Set(["all",...r.map(k=>k.key)]).has(l)||(l="all");const c=L.length,m=r.slice().sort(jt).slice(0,Ht),M=new Set(m.map(k=>k.key)),w=r.find(k=>k.key===l)||null,$=!!(w&&!M.has(w.key));if(r.length===0){f.innerHTML="",H.innerHTML=`
            <button type="button" class="hd-hub-filter-btn${l==="all"?" is-active":""}" data-filter="all" aria-pressed="${l==="all"?"true":"false"}">
              <span>T\u1EA5t c\u1EA3</span>
              <span class="hd-hub-count">${c}</span>
            </button>
          `;return}const E=$?w.label:`T\u1EA5t c\u1EA3 ch\u1EE7 \u0111\u1EC1 (${r.length})`,V=$?w.label:`Ch\u1EE7 \u0111\u1EC1 (${r.length})`,bt=$?`<span class="hd-hub-count">${w.count}</span>`:"",zt=[{key:"all",label:"T\u1EA5t c\u1EA3 ch\u1EE7 \u0111\u1EC1",count:c},...r];f.innerHTML=`
          <div class="hd-cat-picker">
            <button
              type="button"
              class="hd-cat-trigger hd-hub-topic-trigger${$?" is-active":""}"
              data-cat-picker-toggle
              aria-haspopup="listbox"
              aria-expanded="false"
            >
              ${gt}
              <span class="hd-cat-trigger-label">
                <span class="hd-cat-trigger-desktop">${h(E)}</span>
                <span class="hd-cat-trigger-mobile">${h(V)}</span>
              </span>
              ${bt}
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
                ${zt.map(k=>{const B=k.key===l;return`
                      <button
                        type="button"
                        role="option"
                        class="hd-cat-option${B?" is-active":""}"
                        data-filter="${h(k.key)}"
                        data-cat-label="${h(k.label)}"
                        aria-selected="${B?"true":"false"}"
                      >
                        <span class="hd-cat-opt-text">${h(k.label)}</span>
                        <span class="hd-hub-count">${k.count}</span>
                      </button>
                    `}).join("")}
                <p class="hd-cat-empty" hidden>Kh\xF4ng t\xECm th\u1EA5y ch\u1EE7 \u0111\u1EC1 ph\xF9 h\u1EE3p.</p>
              </div>
            </div>
          </div>
        `,H.innerHTML=`
          <button
            type="button"
            class="hd-cat-trigger hd-hub-topic-trigger hd-hub-topic-trigger--mobile${$?" is-active":""}"
            data-cat-picker-mobile-toggle
            aria-haspopup="listbox"
            aria-expanded="false"
          >
            ${gt}
            <span class="hd-cat-trigger-label">${h(V)}</span>
            ${bt}
            <span class="hd-cat-trigger-caret" aria-hidden="true">\u25BE</span>
          </button>
          <button type="button" class="hd-hub-filter-btn${l==="all"?" is-active":""}" data-filter="all" aria-pressed="${l==="all"?"true":"false"}">
            <span>T\u1EA5t c\u1EA3</span>
            <span class="hd-hub-count">${c}</span>
          </button>
          ${m.map(k=>{const B=k.key===l;return`
                <button type="button" class="hd-hub-filter-btn${B?" is-active":""}" data-filter="${h(k.key)}" aria-pressed="${B?"true":"false"}">
                  <span>${h(k.label)}</span>
                  <span class="hd-hub-count">${k.count}</span>
                </button>
              `}).join("")}
        `}function Dt(){O()}function x(r=!1,o=0){const c=Bt();if(Ft(c.length),L.length===0){T.innerHTML=`
            <div class="hd-hub-empty hd-card-enter">
              <p><strong>Kho T\xE0i li\u1EC7u &amp; Tr\xF2 ch\u01A1i hi\u1EC7n \u0111ang tr\u1ED1ng.</strong><br>C\xE1c t\xE0i li\u1EC7u v\xE0 tr\xF2 ch\u01A1i t\u01B0\u01A1ng t\xE1c m\u1EDBi C\xF4 Mai Hu\u1EF3nh \u0111\u0103ng t\u1EA3i s\u1EBD hi\u1EC3n th\u1ECB t\u1EF1 \u0111\u1ED9ng ngay t\u1EA1i \u0111\xE2y.</p>
            </div>
          `,C&&(C.innerHTML="",C.hidden=!0);return}if(!c.length){T.innerHTML=`
            <div class="hd-hub-empty hd-card-enter">
              <p>Ch\u01B0a t\xECm th\u1EA5y m\u1EE5c ph\xF9 h\u1EE3p v\u1EDBi t\u1EEB kh\xF3a c\u1EE7a b\u1EA1n.</p>
              <button type="button" class="hd-hub-filter-btn is-active" data-reset-hub>Xem t\u1EA5t c\u1EA3 m\u1EE5c</button>
            </div>
          `,C&&(C.innerHTML="",C.hidden=!0);return}const m=c.slice(0,b);T.innerHTML=m.map((M,w)=>{const $=r&&w>=o,E=$?w-o:w;return Et(M,E,$)}).join(""),C&&(c.length-m.length>0?(C.hidden=!1,C.innerHTML=`
              <button type="button" class="hd-hub-load-more" data-hub-load-more>
                Xem th\xEAm t\xE0i li\u1EC7u
              </button>
            `):(C.innerHTML="",C.hidden=!0)),typeof window.hdObserveMotion=="function"&&window.hdObserveMotion(T)}f.addEventListener("click",r=>{if(r.target.closest("[data-cat-picker-toggle]")){mt(r);return}const o=r.target.closest(".hd-cat-option");o&&(l=o.dataset.filter||"all",b=v,s(),O(),x(!0))}),f.addEventListener("input",r=>{const o=r.target.closest(".hd-cat-search-input");o&&ft(o.value)}),H.addEventListener("click",r=>{if(r.target.closest("[data-cat-picker-mobile-toggle]")){mt(r);return}const o=r.target.closest(".hd-hub-filter-btn");o&&(l=o.dataset.filter||"all",b=v,s(),O(),x(!0))}),K?.addEventListener("click",r=>{const o=r.target.closest("[data-hub-view]");if(!o)return;const c=o.dataset.hubView==="list"?"list":"grid";Mt(c),i.forEach(m=>m.syncViewMode(c))}),j?.addEventListener("input",()=>{u=j.value,b=v,x(!0)}),It?.addEventListener("submit",r=>{r.preventDefault(),j&&(u=j.value,b=v,x(!0),j.focus())}),C?.addEventListener("click",r=>{if(!r.target.closest("[data-hub-load-more]"))return;const c=b;b+=v,x(!0,c)}),T.addEventListener("click",r=>{if(ut(r))return;if(r.target.closest("[data-reset-hub]")){l="all",u="",b=v,j&&(j.value=""),s(),O(),x(!0);return}const c=r.target.closest("[data-open-html-newtab]");if(c){const $=c.dataset.openHtmlNewtab,E=L.find(V=>V.id===$);E&&typeof window.MS_MAI_TRACK_ITEM=="function"&&window.MS_MAI_TRACK_ITEM(E.id,E.title);return}const m=r.target.closest("[data-open-html]");if(!m)return;const M=m.dataset.openHtml,w=L.find($=>$.id===M);w&&e.openViewer(w,m)}),O(),x(!1),i.push({renderFilters:O,updateCounts:Dt,renderGrid:x,syncViewMode:Ot})}),document.addEventListener("click",a=>{a.target.closest(".hd-react-wrap")||D(),!a.target.closest(".hd-cat-picker")&&!a.target.closest("[data-cat-picker-mobile-toggle]")&&s()}),document.addEventListener("keydown",a=>{a.key==="Escape"&&(D(),s())}),n.then(a=>{if(!a)return;F=a.reactions||Object.create(null),_=a.myReactions||Object.create(null);const g=it(a.categories),d=nt(g),p=St(a.items,d),v=it(a.categories,p),l=JSON.stringify(p)!==JSON.stringify(L),u=JSON.stringify(v)!==JSON.stringify(R);L=p,R=v,window.HTML_LIBRARY_ITEMS=L,window.HTML_LIBRARY_CATEGORIES=R,!(!l&&!u)&&i.forEach(({renderFilters:b,updateCounts:y,renderGrid:S})=>{u?b():y(),S(l)})})}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",ht):ht()})();
