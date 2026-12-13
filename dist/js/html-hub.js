(()=>{"use strict";const D=[],dt=new Set(["/assets/cover-speak-english.webp","/assets/cover-french.webp","/assets/cover-cambridge-cefr.webp","/assets/cover-deutsch.webp","/assets/cover-ielts.webp","/assets/cover-toeic.webp","/assets/cover-global-success.webp","/assets/cover-students-class.webp","/assets/card-html-game.svg","/assets/card-sky-emerald-pattern.svg","/assets/card-gold-orange-pattern.svg","/assets/card-pink-plum-pattern.svg","/assets/card-vocab-flashcard.svg","/assets/card-grammar-notebook.svg","/assets/card-listening-audio.svg","/assets/card-exam-reading.svg"]),ut=/^\/uploads\/[a-zA-Z0-9._-]+\.(?:png|jpe?g|webp|gif)$/i,ht={game:"assets/cover-speak-english.webp",doc:"assets/cover-speak-english.webp"},V=new Set(["crimson","cobalt","emerald"]),G=[{id:"game",label:"Game vui"},{id:"doc",label:"T\xE0i li\u1EC7u"}];let S=D.slice(),x=G.map(t=>({...t})),H=Object.create(null),A=Object.create(null);const M=[{key:"like",emoji:"\u{1F44D}",label:"Th\xEDch"},{key:"love",emoji:"\u2764\uFE0F",label:"Y\xEAu th\xEDch"},{key:"haha",emoji:"\u{1F602}",label:"Haha"},{key:"wow",emoji:"\u{1F62E}",label:"Wow"},{key:"sad",emoji:"\u{1F622}",label:"Bu\u1ED3n"},{key:"angry",emoji:"\u{1F621}",label:"Ph\u1EABn n\u1ED9"},{key:"dislike",emoji:"\u{1F44E}",label:"Kh\xF4ng th\xEDch"}],K=new Map(M.map(t=>[t.key,t])),U="ms_mai_reactor_id_v1";function Y(){const t=[];try{window.sessionStorage&&t.push(window.sessionStorage)}catch{}try{window.localStorage&&t.push(window.localStorage)}catch{}for(const s of t)try{const a=s.getItem("ms_mai_session_v2");if(!a)continue;const i=JSON.parse(a);if(i&&typeof i.sessionToken=="string"&&i.sessionToken.trim())return i.sessionToken.trim()}catch{}return""}function W(t=!1){try{const s=window.localStorage?window.localStorage.getItem(U):"";if(s&&/^[a-zA-Z0-9_-]{8,64}$/.test(s))return s;if(t&&window.localStorage){const a=`r_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,10)}`;return window.localStorage.setItem(U,a),a}}catch{}return""}function pt(){const t={total:0};for(const s of M)t[s.key]=0;return t}function J(t){const s=H[t],a=pt();if(!s||typeof s!="object")return a;let i=0;for(const e of M){const n=Math.max(0,Number(s[e.key]||0)|0);a[e.key]=n,i+=n}return a.total=i,a}function z(t,{compact:s=!1}={}){const a=c(t),i=A[t]||"",e=i?K.get(i):null,n=J(t),d=M.filter(o=>n[o.key]>0).sort((o,m)=>n[m.key]-n[o.key]).slice(0,3),l=M.filter(o=>n[o.key]>0).map(o=>`${o.label}: ${n[o.key]}`).join(" \xB7 "),r=e?` is-reacted is-react-${e.key}`:"",y=e?e.emoji:"\u{1F44D}",g=e?e.label:"Th\xEDch";return`
      <div class="hd-react-bar${s?" is-compact":""}" data-react-bar="${a}">
        <div class="hd-react-wrap">
          <div class="hd-react-pill-group">
            <button
              type="button"
              class="hd-react-main-btn${r}"
              data-react-toggle="${a}"
              aria-pressed="${e?"true":"false"}"
              title="${e?`B\u1ECF c\u1EA3m x\xFAc (${c(g)})`:"Th\xEDch b\xE0i n\xE0y"}"
            >
              <span class="hd-react-btn-emoji" aria-hidden="true">${y}</span>
              <span class="hd-react-btn-text">${c(g)}</span>
            </button>
            <button
              type="button"
              class="hd-react-more-btn${r}"
              data-react-open-picker="${a}"
              aria-label="Ch\u1ECDn bi\u1EC3u t\u01B0\u1EE3ng c\u1EA3m x\xFAc"
              title="Ch\u1ECDn bi\u1EC3u t\u01B0\u1EE3ng c\u1EA3m x\xFAc (\u{1F44D} \u2764\uFE0F \u{1F602} \u{1F62E} \u{1F622} \u{1F621} \u{1F44E})"
            >
              <span aria-hidden="true">\u25BE</span>
            </button>
          </div>
          <div class="hd-react-dock" role="menu" aria-label="Bi\u1EC3u t\u01B0\u1EE3ng c\u1EA3m x\xFAc">
            ${M.map(o=>{const m=i===o.key;return`
                <button
                  type="button"
                  role="menuitem"
                  class="hd-react-emoji-btn${m?" is-active":""}"
                  data-react-pick="${o.key}"
                  data-react-item="${a}"
                  data-label="${c(o.label)}"
                  aria-label="${c(o.label)}"
                  aria-pressed="${m?"true":"false"}"
                >
                  <span aria-hidden="true">${o.emoji}</span>
                </button>
              `}).join("")}
          </div>
        </div>
        ${n.total>0?`
              <div class="hd-react-summary" data-react-summary="${a}" title="${c(l)}">
                <span class="hd-react-stack" aria-hidden="true">
                  ${d.map(o=>`<span class="hd-react-stack-dot">${o.emoji}</span>`).join("")}
                </span>
                <span class="hd-react-total">${n.total}</span>
              </div>
            `:`<div class="hd-react-summary is-empty" data-react-summary="${a}"></div>`}
      </div>
    `}function O(t=null){document.querySelectorAll(".hd-react-wrap.is-picker-open").forEach(s=>{s!==t&&s.classList.remove("is-picker-open")})}function Z(t,s=!1){t&&document.querySelectorAll("[data-react-bar]").forEach(a=>{if(a.getAttribute("data-react-bar")!==t)return;const i=a.classList.contains("is-compact"),e=document.createElement("div");e.innerHTML=z(t,{compact:i});const n=e.firstElementChild;n&&(s&&n.classList.add("is-pop"),a.replaceWith(n))})}async function Q(t,s){if(!t)return;const a=A[t]||"",i=s===a?"":s||"",e=J(t);a&&e[a]>0&&(e[a]-=1),i&&K.has(i)&&(e[i]=(e[i]||0)+1),e.total=M.reduce((n,d)=>n+(e[d.key]||0),0),H[t]=e,i?A[t]=i:delete A[t],O(),Z(t,!0);try{const n={"Content-Type":"application/json"},d=Y();d&&(n.Authorization=`Bearer ${d}`);const l=await fetch("/api/public/reactions",{method:"POST",headers:n,credentials:"same-origin",body:JSON.stringify({itemId:t,reaction:s===a?"":s||"",reactorId:W(!0)})});if(!l.ok)return;const r=await l.json();r&&r.ok===!0&&r.counts&&(H[t]=r.counts,r.myReaction?A[t]=r.myReaction:delete A[t],Z(t,!1))}catch{}}window.DEFAULT_HTML_LIBRARY_ITEMS=D,window.HTML_LIBRARY_ITEMS=S,window.HTML_LIBRARY_CATEGORIES=x;function X(t,s="doc"){const a=String(t||s).trim().toLowerCase().replace(/[^a-z0-9_-]/g,"").slice(0,48);return!a||a==="all"||a==="soon"?s:a}function tt(t){return t==="game"?"Game vui":"T\xE0i li\u1EC7u"}function et(t){const s=new Map;if(Array.isArray(t))for(const a of t)!a||!a.id||s.set(a.id,a.label);return s}function q(t){const s=String(t||"").trim();return/^game\s+vui\s+html5?$/i.test(s)?"Game vui":/^tài\s+liệu\s+html5?$/i.test(s)?"T\xE0i li\u1EC7u":s}function ft(t){const s=String(t||"").trim();return/^html5?\s+tương\s+tác$/i.test(s)?"T\u01B0\u01A1ng t\xE1c":s}function at(t,s=[]){const a=[],i=new Set;if(Array.isArray(t)&&t.length>0)for(const e of t){if(!e||typeof e!="object")continue;const n=X(e.id,"");if(!n||i.has(n))continue;i.add(n);const d=q(e.label)||tt(n);a.push({id:n,label:d})}if(!a.length)for(const e of G)i.add(e.id),a.push({...e});if(Array.isArray(s))for(const e of s){if(!e||!e.category||i.has(e.category))continue;i.add(e.category);const n=q(e.categoryLabel)||tt(e.category);a.push({id:e.category,label:n})}return a}function c(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function st(t){return!t||/^\/\//.test(t)||/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(t)||t.includes("\\")||t.includes("..")||/[\x00-\x1f]/.test(t)}function nt(t,s){const a=ht[s==="game"?"game":"doc"],i=String(t||"").trim();if(st(i))return a;const e="/"+i.replace(/^\/+/,"");return!dt.has(e)&&!ut.test(e)?a:i.startsWith("/")?e:e.slice(1)}function N(t){const s=String(t||"").trim();if(st(s))return"";const a="/"+s.replace(/^\/+/,"");return!a.startsWith("/html-apps/")&&!a.startsWith("/html-docs/")?"":s.startsWith("/")?a:a.slice(1)}function At(t){const a=((t&&t.fileName?String(t.fileName).trim():"")||(t&&t.file?String(t.file).split("?")[0].split("#")[0].split("/").pop():"")||`${t&&t.id||"tai-lieu"}.html`).split(/[\\/]/).pop().replace(/[\x00-\x1f<>:"/\\|?*]+/g,"-").replace(/^\.+/,"").trim(),i=String(t&&t.id||"tai-lieu").replace(/[^a-zA-Z0-9_-]/g,"-")||"tai-lieu",e=a||i;return/\.(html|htm)$/i.test(e)?e:`${e}.html`}function gt(t,s){if(!t||typeof t!="object")return null;const a=String(t.id||"").trim();if(!a)return null;const i=X(t.category,"doc"),e=t.status==="soon"?"soon":"live",n=N(t.file);if(e==="live"&&!n)return null;const d=V.has(t.tone)?t.tone:i==="game"?"crimson":"cobalt",r=(s instanceof Map?s:et(x)).get(i)||"",y=q(t.categoryLabel)||q(r)||(i==="game"?"Game vui":"T\xE0i li\u1EC7u"),g=String(t.title||"").trim()||"T\xE0i li\u1EC7u",o=String(t.summary||"").trim(),m=nt(t.cover,i),L=String(t.fileName||"").trim(),E=String(t.fileSize||"").trim(),b=Array.isArray(t.tags)?t.tags.map(R=>ft(R)).filter(Boolean).slice(0,8):[],I=Number(t.createdAtMs)||0,_=String(t.createdAt||"").trim();return{id:a,title:g,category:i,categoryLabel:y,status:e,tone:d,file:n,fileName:L,fileSize:E,cover:m,summary:o,tags:b,createdAt:_,createdAtMs:I}}function mt(t,s){const a=new Set,i=(Array.isArray(t)?t:[]).map(l=>gt(l,s)).filter(Boolean).sort((l,r)=>(r.createdAtMs||0)-(l.createdAtMs||0)),e=[];for(const l of i)a.has(l.id)||(a.add(l.id),e.push(l));const n=[],d=[];for(const l of D)a.has(l.id)||(a.add(l.id),l.status==="soon"?d.push(l):n.push(l));return[...e,...n,...d]}function B(t){return String(t||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d")}function it(t,s){return s==="all"?!0:s==="soon"?t.status==="soon":t.category===s}function bt(t,s){if(!s)return!0;const a=B(s.trim());return a?B([t.title,t.categoryLabel,t.summary,...t.tags||[]].join(" ")).includes(a):!0}function yt(t,s,a=""){return`
      <button type="button" class="hd-btn ${s}" ${a}>
        <svg class="hd-btn-bg" viewBox="0 0 220 52" preserveAspectRatio="none" aria-hidden="true">
          <path d="M 18 4 L 74 2 L 146 3 L 200 2 C 213 5 219 16 218 28 C 217 41 208 49 194 50 L 122 51 L 46 49 L 20 50 C 7 47 1 37 2 24 C 3 12 8 6 18 4 Z"/>
        </svg>
        <span class="hd-btn-label">${c(t)}</span>
      </button>
    `}function rt(){return document.documentElement.dataset.motion||window.hdMotionTier||"full"}function vt(t,s=0,a=!1){const i=V.has(t.tone)?t.tone:"cobalt",e=nt(t.cover,t.category),n=N(t.file),d=t.status==="live"&&!!n,l=rt(),r=a?" hd-card-enter":"",y=a?` style="animation-delay:${l==="full"?Math.min(s,6)*45:0}ms"`:"";if(d){const g=t.category==="game"?"M\u1EDF ch\u01A1i ngay":"Xem ngay",o=i==="emerald"?"hd-btn--moss":i==="cobalt"?"hd-btn--cobalt":"hd-btn--crimson",m=t.category==="game"?"Ch\u01A1i tr\u1EF1c ti\u1EBFp":"M\u1EDF xem",L=Array.isArray(t.tags)?t.tags:[];return`
        <article class="hd-html-card hd-html-card--live hd-html-card--${c(i)}${r}"${y}>
          <div class="hd-html-card-media">
            <img src="${c(e)}" alt="${c(t.title)}" width="600" height="450" loading="lazy">
            <span class="hd-html-status-pill hd-html-status-pill--live">
              <span class="hd-live-dot" aria-hidden="true"></span>
              <span>${c(m)}</span>
            </span>
          </div>
          <div class="hd-html-card-body">
            <div class="hd-html-card-top">
              <span class="hd-html-kicker">${c(t.categoryLabel)}</span>
            </div>
            <h3>${c(t.title)}</h3>
            <p>${c(t.summary)}</p>
            <div class="hd-html-tags">
              ${L.map(E=>`<span class="hd-peach-pill">${c(E)}</span>`).join("")}
            </div>
            <div class="hd-html-actions">
              ${yt(g,o,`data-open-html="${c(t.id)}"`)}
              <div class="hd-html-secondary-links">
                <a class="hd-html-link-pill" href="${c(n)}" target="_blank" rel="noopener" data-open-html-newtab="${c(t.id)}">M\u1EDF tab m\u1EDBi</a>
              </div>
            </div>
            ${z(t.id)}
          </div>
        </article>
      `}return`
      <article class="hd-html-card hd-html-card--soon hd-html-card--${c(i)}${r}"${y}>
        <div class="hd-editorial-frame hd-html-soon-frame">
          <img class="hd-editorial-bg" src="${c(e)}" alt="" aria-hidden="true" width="600" height="450" loading="lazy">
          <div class="hd-editorial-inner">
            <div class="hd-editorial-top">
              <span class="hd-editorial-kicker">${c(t.categoryLabel)}</span>
              <span class="hd-editorial-badge">C\xF4 Mai Hu\u1EF3nh</span>
            </div>
            <div class="hd-editorial-headline">${c(t.title)}</div>
            <div class="hd-editorial-pills">
              <span class="hd-soon-badge">S\u1EAFp ra m\u1EAFt</span>
            </div>
          </div>
        </div>
        <div class="hd-html-card-body">
          <div class="hd-html-card-top">
            <span class="hd-html-kicker">${c(t.categoryLabel)}</span>
            <span class="hd-soon-badge">S\u1EAFp ra m\u1EAFt</span>
          </div>
          <h3>${c(t.title)}</h3>
          <p>${c(t.summary)}</p>
          <div class="hd-html-soon-note">C\xF4 Mai Hu\u1EF3nh \u0111ang bi\xEAn so\u1EA1n \u2014 s\u1EBD s\u1EDBm m\u1EDF t\u1EA1i \u0111\xE2y.</div>
        </div>
      </article>
    `}function wt(){let t=document.getElementById("hd-html-viewer");return t||(t=document.createElement("dialog"),t.id="hd-html-viewer",t.className="hd-html-viewer",t.setAttribute("aria-labelledby","hd-viewer-title"),t.innerHTML=`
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
    `,document.body.appendChild(t),t)}function kt(){const t=wt(),s=t.querySelector(".hd-viewer-shell"),a=t.querySelector("#hd-viewer-title"),i=t.querySelector("#hd-viewer-category"),e=t.querySelector("#hd-viewer-fullscreen"),n=t.querySelector("#hd-viewer-newtab"),d=t.querySelector("#hd-viewer-close"),l=t.querySelector("#hd-viewer-frame");let r=null,y=!1,g=null;function o(){if(!e)return;const b=!!document.fullscreenElement||t.classList.contains("is-expanded");e.textContent=b?"Thu g\u1ECDn":"To\xE0n m\xE0n h\xECnh"}function m(){g&&(window.clearTimeout(g),g=null),y=!1,t.classList.remove("is-open","is-closing","is-expanded"),l&&(l.src="about:blank"),document.fullscreenElement&&document.exitFullscreen&&document.exitFullscreen().catch(()=>{}),o(),r&&typeof r.focus=="function"&&r.focus(),r=null}function L(){!t.open||y||(rt()==="full"?(y=!0,t.classList.remove("is-open"),t.classList.add("is-closing"),g=window.setTimeout(()=>{t.open?t.close():m()},160)):t.close())}function E(b,I){const _=N(b&&b.file);if(!b||!_)return;typeof window.MS_MAI_TRACK_ITEM=="function"&&window.MS_MAI_TRACK_ITEM(b.id,b.title),g&&(window.clearTimeout(g),g=null),y=!1,r=I||null,a&&(a.textContent=b.title||""),i&&(i.textContent=b.categoryLabel||""),n&&(n.href=_);const R=t.querySelector("#hd-viewer-react-slot");R&&(R.innerHTML=z(b.id,{compact:!0})),l&&(l.title=b.title||"N\u1ED9i dung t\u01B0\u01A1ng t\xE1c HTML",l.src=_),t.classList.remove("is-closing","is-open"),t.open||t.showModal(),requestAnimationFrame(()=>{t.classList.add("is-open")}),o(),d?.focus()}return d?.addEventListener("click",L),e?.addEventListener("click",async()=>{try{document.fullscreenElement?(await document.exitFullscreen(),t.classList.remove("is-expanded")):s&&s.requestFullscreen?await s.requestFullscreen():t.classList.toggle("is-expanded")}catch{t.classList.toggle("is-expanded")}o()}),document.addEventListener("fullscreenchange",o),t.addEventListener("click",b=>{ot(b)||b.target===t&&L()}),t.addEventListener("close",m),{openViewer:E,closeViewer:L}}function ot(t){const s=t.target.closest("[data-react-pick]");if(s){t.preventDefault(),t.stopPropagation();const e=s.getAttribute("data-react-item")||"",n=s.getAttribute("data-react-pick")||"";return e&&n&&Q(e,n),!0}const a=t.target.closest("[data-react-open-picker]");if(a){t.preventDefault(),t.stopPropagation();const e=a.closest(".hd-react-wrap");if(e){const n=!e.classList.contains("is-picker-open");O(e),e.classList.toggle("is-picker-open",n)}return!0}const i=t.target.closest("[data-react-toggle]");if(i){t.preventDefault(),t.stopPropagation();const e=i.getAttribute("data-react-toggle")||"";if(e){const n=A[e]||"";Q(e,n?"":"like")}return!0}return!1}async function Lt(){try{const t=W(!1),s=t?`?reactorId=${encodeURIComponent(t)}`:"",a={},i=Y();i&&(a.Authorization=`Bearer ${i}`);const e=await fetch(`/api/public/html-library${s}`,{cache:"no-store",headers:a,credentials:"same-origin"});if(!e.ok)return null;const n=await e.json();if(n&&n.ok===!0&&Array.isArray(n.items))return{items:n.items,categories:Array.isArray(n.categories)?n.categories:null,reactions:n.reactions&&typeof n.reactions=="object"?n.reactions:{},myReactions:n.myReactions&&typeof n.myReactions=="object"?n.myReactions:{}}}catch{}return null}function ct(){const t=document.querySelectorAll("[data-html-hub]");if(!t.length)return;const s=Lt(),a=kt(),i=[];t.forEach((e,n)=>{const l=(e.dataset.hubMode||"home")==="full";let r="all",y="";const g=`hd-hub-search-${n+1}`;e.classList.add("hd-html-hub"),e.innerHTML=`
        <div class="hd-hub-toolbar">
          <div class="hd-hub-filters" role="group" aria-label="L\u1ECDc t\xE0i li\u1EC7u v\xE0 tr\xF2 ch\u01A1i"></div>
          ${l?`
            <div class="hd-hub-search">
              <label class="hd-sr-only" for="${g}">T\xECm ki\u1EBFm t\xE0i li\u1EC7u ho\u1EB7c game</label>
              <svg class="hd-hub-search-icon" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/>
              </svg>
              <input id="${g}" type="search" placeholder="T\xECm game vui ho\u1EB7c t\xE0i li\u1EC7u..." autocomplete="off">
            </div>
          `:""}
        </div>
        <div class="hd-hub-grid" data-hub-grid></div>
      `;const o=e.querySelector(".hd-hub-filters"),m=e.querySelector("[data-hub-grid]"),L=e.querySelector(`#${g}`),E=6,b=4;function I(){const u=x.map(h=>({key:h.id,label:h.label,count:S.filter(p=>it(p,h.id)).length}));return S.length===0?u:u.filter(h=>h.count>0||h.key===r)}function _(){o.querySelectorAll(".hd-hub-filter-btn, .hd-cat-option").forEach(h=>{const p=h.dataset.filter===r;h.classList.toggle("is-active",p),h.setAttribute("aria-pressed",String(p))})}function R(u){const h=B(u).trim(),p=o.querySelector(".hd-cat-list");if(!p)return;let w=0;p.querySelectorAll(".hd-cat-option").forEach(v=>{const $=B(v.getAttribute("data-cat-label")||v.textContent||""),C=!h||$.includes(h);v.hidden=!C,C&&(w+=1)});const T=p.querySelector(".hd-cat-empty");T&&(T.hidden=w>0)}function F(){const u=I();new Set(["all",...u.map(f=>f.key)]).has(r)||(r="all");const p=S.length;if(u.length<=E){o.classList.remove("is-compact-bar");const f=[{key:"all",label:"T\u1EA5t c\u1EA3",count:p},...u];o.innerHTML=f.map(k=>{const lt=k.key===r;return`
                <button type="button" class="hd-hub-filter-btn${lt?" is-active":""}" data-filter="${c(k.key)}" aria-pressed="${lt?"true":"false"}">
                  <span>${c(k.label)}</span>
                  <span class="hd-hub-count">${k.count}</span>
                </button>
              `}).join("");return}const w=[...u].sort((f,k)=>k.count-f.count||f.label.localeCompare(k.label,"vi")).slice(0,b),T=new Set(w.map(f=>f.key)),v=u.find(f=>f.key===r)||null,$=!!(v&&!T.has(v.key)),C=[...u].sort((f,k)=>f.label.localeCompare(k.label,"vi")),P=[{key:"all",label:"T\u1EA5t c\u1EA3 ch\u1EE7 \u0111\u1EC1",count:p},...C],St=$?`${v.label}`:`T\u1EA5t c\u1EA3 ch\u1EE7 \u0111\u1EC1 (${u.length})`,Tt=$?`<span class="hd-hub-count">${v.count}</span>`:"";o.classList.add("is-compact-bar"),o.innerHTML=`
          <button type="button" class="hd-hub-filter-btn${r==="all"?" is-active":""}" data-filter="all" aria-pressed="${r==="all"?"true":"false"}">
            <span>T\u1EA5t c\u1EA3</span>
            <span class="hd-hub-count">${p}</span>
          </button>
          <div class="hd-cat-picker">
            <button
              type="button"
              class="hd-cat-trigger${$?" is-active":""}"
              data-cat-picker-toggle
              aria-haspopup="listbox"
              aria-expanded="false"
            >
              <span class="hd-cat-trigger-icon" aria-hidden="true">\u{1F4C2}</span>
              <span class="hd-cat-trigger-label">${c(St)}</span>
              ${Tt}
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
                ${P.map(f=>{const k=f.key===r;return`
                      <button
                        type="button"
                        role="option"
                        class="hd-cat-option${k?" is-active":""}"
                        data-filter="${c(f.key)}"
                        data-cat-label="${c(f.label)}"
                        aria-selected="${k?"true":"false"}"
                      >
                        <span class="hd-cat-opt-text">${c(f.label)}</span>
                        <span class="hd-hub-count">${f.count}</span>
                      </button>
                    `}).join("")}
                <p class="hd-cat-empty" hidden>Kh\xF4ng t\xECm th\u1EA5y ch\u1EE7 \u0111\u1EC1 ph\xF9 h\u1EE3p.</p>
              </div>
            </div>
          </div>
          <div class="hd-hub-quick-rail" role="group" aria-label="Ch\u1EE7 \u0111\u1EC1 n\u1ED5i b\u1EADt">
            ${w.map(f=>{const k=f.key===r;return`
                  <button type="button" class="hd-hub-filter-btn${k?" is-active":""}" data-filter="${c(f.key)}" aria-pressed="${k?"true":"false"}">
                    <span>${c(f.label)}</span>
                    <span class="hd-hub-count">${f.count}</span>
                  </button>
                `}).join("")}
          </div>
        `}function $t(){F()}function j(u=!1){const h=S.filter(p=>it(p,r)&&bt(p,y));if(S.length===0){m.innerHTML=`
            <div class="hd-hub-empty hd-card-enter">
              <p><strong>Kho T\xE0i li\u1EC7u &amp; Tr\xF2 ch\u01A1i hi\u1EC7n \u0111ang tr\u1ED1ng.</strong><br>C\xE1c t\xE0i li\u1EC7u v\xE0 tr\xF2 ch\u01A1i t\u01B0\u01A1ng t\xE1c m\u1EDBi C\xF4 Mai Hu\u1EF3nh \u0111\u0103ng t\u1EA3i s\u1EBD hi\u1EC3n th\u1ECB t\u1EF1 \u0111\u1ED9ng ngay t\u1EA1i \u0111\xE2y.</p>
            </div>
          `;return}if(!h.length){m.innerHTML=`
            <div class="hd-hub-empty hd-card-enter">
              <p>Ch\u01B0a t\xECm th\u1EA5y m\u1EE5c ph\xF9 h\u1EE3p v\u1EDBi t\u1EEB kh\xF3a c\u1EE7a b\u1EA1n.</p>
              <button type="button" class="hd-hub-filter-btn is-active" data-reset-hub>Xem t\u1EA5t c\u1EA3 m\u1EE5c</button>
            </div>
          `;return}m.innerHTML=h.map((p,w)=>vt(p,w,u)).join(""),typeof window.hdObserveMotion=="function"&&window.hdObserveMotion(m)}o.addEventListener("click",u=>{const h=u.target.closest("[data-cat-picker-toggle]");if(h){u.stopPropagation();const w=h.closest(".hd-cat-picker");if(w){const T=!w.classList.contains("is-open");if(document.querySelectorAll(".hd-cat-picker.is-open").forEach(v=>{v.classList.remove("is-open");const $=v.querySelector("[data-cat-picker-toggle]");$&&$.setAttribute("aria-expanded","false")}),w.classList.toggle("is-open",T),h.setAttribute("aria-expanded",String(T)),T){const v=w.querySelector(".hd-cat-search-input");v&&(v.value="",R(""),setTimeout(()=>v.focus(),20))}}return}const p=u.target.closest(".hd-hub-filter-btn, .hd-cat-option");p&&(r=p.dataset.filter||"all",F(),j(!0))}),o.addEventListener("input",u=>{const h=u.target.closest(".hd-cat-search-input");h&&R(h.value)}),L?.addEventListener("input",()=>{y=L.value,j(!0)}),m.addEventListener("click",u=>{if(ot(u))return;if(u.target.closest("[data-reset-hub]")){r="all",y="",L&&(L.value=""),_(),j(!0);return}const p=u.target.closest("[data-open-html-newtab]");if(p){const $=p.dataset.openHtmlNewtab,C=S.find(P=>P.id===$);C&&typeof window.MS_MAI_TRACK_ITEM=="function"&&window.MS_MAI_TRACK_ITEM(C.id,C.title);return}const w=u.target.closest("[data-open-html]");if(!w)return;const T=w.dataset.openHtml,v=S.find($=>$.id===T);v&&a.openViewer(v,w)}),F(),j(!1),i.push({renderFilters:F,updateCounts:$t,renderGrid:j})}),document.addEventListener("click",e=>{e.target.closest(".hd-react-wrap")||O(),e.target.closest(".hd-cat-picker")||document.querySelectorAll(".hd-cat-picker.is-open").forEach(n=>{n.classList.remove("is-open");const d=n.querySelector("[data-cat-picker-toggle]");d&&d.setAttribute("aria-expanded","false")})}),document.addEventListener("keydown",e=>{e.key==="Escape"&&(O(),document.querySelectorAll(".hd-cat-picker.is-open").forEach(n=>{n.classList.remove("is-open");const d=n.querySelector("[data-cat-picker-toggle]");d&&d.setAttribute("aria-expanded","false")}))}),s.then(e=>{if(!e)return;H=e.reactions||Object.create(null),A=e.myReactions||Object.create(null);const n=at(e.categories),d=et(n),l=mt(e.items,d),r=at(e.categories,l),y=JSON.stringify(l)!==JSON.stringify(S),g=JSON.stringify(r)!==JSON.stringify(x);S=l,x=r,window.HTML_LIBRARY_ITEMS=S,window.HTML_LIBRARY_CATEGORIES=x,!(!y&&!g)&&i.forEach(({renderFilters:o,updateCounts:m,renderGrid:L})=>{g?o():m(),L(y)})})}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",ct):ct()})();
