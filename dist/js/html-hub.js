(()=>{"use strict";const z=[],ut=new Set(["/assets/cover-speak-english.webp","/assets/cover-french.webp","/assets/cover-cambridge-cefr.webp","/assets/cover-deutsch.webp","/assets/cover-ielts.webp","/assets/cover-toeic.webp","/assets/cover-global-success.webp","/assets/cover-students-class.webp","/assets/card-html-game.svg","/assets/card-sky-emerald-pattern.svg","/assets/card-gold-orange-pattern.svg","/assets/card-pink-plum-pattern.svg","/assets/card-vocab-flashcard.svg","/assets/card-grammar-notebook.svg","/assets/card-listening-audio.svg","/assets/card-exam-reading.svg"]),ht=/^\/uploads\/[a-zA-Z0-9._-]+\.(?:png|jpe?g|webp|gif)$/i,pt={game:"assets/cover-speak-english.webp",doc:"assets/cover-speak-english.webp"},V=new Set(["crimson","cobalt","emerald"]),G=[{id:"game",label:"Game vui"},{id:"doc",label:"T\xE0i li\u1EC7u"}];let $=z.slice(),R=G.map(t=>({...t})),H=Object.create(null),A=Object.create(null);const M=[{key:"like",emoji:"\u{1F44D}",label:"Th\xEDch"},{key:"love",emoji:"\u2764\uFE0F",label:"Y\xEAu th\xEDch"},{key:"haha",emoji:"\u{1F602}",label:"Haha"},{key:"wow",emoji:"\u{1F62E}",label:"Wow"},{key:"sad",emoji:"\u{1F622}",label:"Bu\u1ED3n"},{key:"angry",emoji:"\u{1F621}",label:"Ph\u1EABn n\u1ED9"},{key:"dislike",emoji:"\u{1F44E}",label:"Kh\xF4ng th\xEDch"}],K=new Map(M.map(t=>[t.key,t])),U="ms_mai_reactor_id_v1";function Y(){const t=[];try{window.sessionStorage&&t.push(window.sessionStorage)}catch{}try{window.localStorage&&t.push(window.localStorage)}catch{}for(const s of t)try{const a=s.getItem("ms_mai_session_v2");if(!a)continue;const i=JSON.parse(a);if(i&&typeof i.sessionToken=="string"&&i.sessionToken.trim())return i.sessionToken.trim()}catch{}return""}function W(t=!1){try{const s=window.localStorage?window.localStorage.getItem(U):"";if(s&&/^[a-zA-Z0-9_-]{8,64}$/.test(s))return s;if(t&&window.localStorage){const a=`r_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,10)}`;return window.localStorage.setItem(U,a),a}}catch{}return""}function ft(){const t={total:0};for(const s of M)t[s.key]=0;return t}function J(t){const s=H[t],a=ft();if(!s||typeof s!="object")return a;let i=0;for(const e of M){const n=Math.max(0,Number(s[e.key]||0)|0);a[e.key]=n,i+=n}return a.total=i,a}function D(t,{compact:s=!1}={}){const a=o(t),i=A[t]||"",e=i?K.get(i):null,n=J(t),h=M.filter(c=>n[c.key]>0).sort((c,g)=>n[g.key]-n[c.key]).slice(0,3),l=M.filter(c=>n[c.key]>0).map(c=>`${c.label}: ${n[c.key]}`).join(" \xB7 "),r=e?` is-reacted is-react-${e.key}`:"",b=e?e.emoji:"\u{1F44D}",p=e?e.label:"Th\xEDch";return`
      <div class="hd-react-bar${s?" is-compact":""}" data-react-bar="${a}">
        <div class="hd-react-wrap">
          <div class="hd-react-pill-group">
            <button
              type="button"
              class="hd-react-main-btn${r}"
              data-react-toggle="${a}"
              aria-pressed="${e?"true":"false"}"
              title="${e?`B\u1ECF c\u1EA3m x\xFAc (${o(p)})`:"Th\xEDch b\xE0i n\xE0y"}"
            >
              <span class="hd-react-btn-emoji" aria-hidden="true">${b}</span>
              <span class="hd-react-btn-text">${o(p)}</span>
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
            ${M.map(c=>{const g=i===c.key;return`
                <button
                  type="button"
                  role="menuitem"
                  class="hd-react-emoji-btn${g?" is-active":""}"
                  data-react-pick="${c.key}"
                  data-react-item="${a}"
                  data-label="${o(c.label)}"
                  aria-label="${o(c.label)}"
                  aria-pressed="${g?"true":"false"}"
                >
                  <span aria-hidden="true">${c.emoji}</span>
                </button>
              `}).join("")}
          </div>
        </div>
        ${n.total>0?`
              <div class="hd-react-summary" data-react-summary="${a}" title="${o(l)}">
                <span class="hd-react-stack" aria-hidden="true">
                  ${h.map(c=>`<span class="hd-react-stack-dot">${c.emoji}</span>`).join("")}
                </span>
                <span class="hd-react-total">${n.total}</span>
              </div>
            `:`<div class="hd-react-summary is-empty" data-react-summary="${a}"></div>`}
      </div>
    `}function O(t=null){document.querySelectorAll(".hd-react-wrap.is-picker-open").forEach(s=>{s!==t&&s.classList.remove("is-picker-open")})}function Z(t,s=!1){t&&document.querySelectorAll("[data-react-bar]").forEach(a=>{if(a.getAttribute("data-react-bar")!==t)return;const i=a.classList.contains("is-compact"),e=document.createElement("div");e.innerHTML=D(t,{compact:i});const n=e.firstElementChild;n&&(s&&n.classList.add("is-pop"),a.replaceWith(n))})}async function Q(t,s){if(!t)return;const a=A[t]||"",i=s===a?"":s||"",e=J(t);a&&e[a]>0&&(e[a]-=1),i&&K.has(i)&&(e[i]=(e[i]||0)+1),e.total=M.reduce((n,h)=>n+(e[h.key]||0),0),H[t]=e,i?A[t]=i:delete A[t],O(),Z(t,!0);try{const n={"Content-Type":"application/json"},h=Y();h&&(n.Authorization=`Bearer ${h}`);const l=await fetch("/api/public/reactions",{method:"POST",headers:n,credentials:"same-origin",body:JSON.stringify({itemId:t,reaction:s===a?"":s||"",reactorId:W(!0)})});if(!l.ok)return;const r=await l.json();r&&r.ok===!0&&r.counts&&(H[t]=r.counts,r.myReaction?A[t]=r.myReaction:delete A[t],Z(t,!1))}catch{}}window.DEFAULT_HTML_LIBRARY_ITEMS=z,window.HTML_LIBRARY_ITEMS=$,window.HTML_LIBRARY_CATEGORIES=R;function X(t,s="doc"){const a=String(t||s).trim().toLowerCase().replace(/[^a-z0-9_-]/g,"").slice(0,48);return!a||a==="all"||a==="soon"?s:a}function tt(t){return t==="game"?"Game vui":"T\xE0i li\u1EC7u"}function et(t){const s=new Map;if(Array.isArray(t))for(const a of t)!a||!a.id||s.set(a.id,a.label);return s}function q(t){const s=String(t||"").trim();return/^game\s+vui\s+html5?$/i.test(s)?"Game vui":/^tài\s+liệu\s+html5?$/i.test(s)?"T\xE0i li\u1EC7u":s}function gt(t){const s=String(t||"").trim();return/^html5?\s+tương\s+tác$/i.test(s)?"T\u01B0\u01A1ng t\xE1c":s}function at(t,s=[]){const a=[],i=new Set;if(Array.isArray(t)&&t.length>0)for(const e of t){if(!e||typeof e!="object")continue;const n=X(e.id,"");if(!n||i.has(n))continue;i.add(n);const h=q(e.label)||tt(n);a.push({id:n,label:h})}if(!a.length)for(const e of G)i.add(e.id),a.push({...e});if(Array.isArray(s))for(const e of s){if(!e||!e.category||i.has(e.category))continue;i.add(e.category);const n=q(e.categoryLabel)||tt(e.category);a.push({id:e.category,label:n})}return a}function o(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function st(t){return!t||/^\/\//.test(t)||/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(t)||t.includes("\\")||t.includes("..")||/[\x00-\x1f]/.test(t)}function nt(t,s){const a=pt[s==="game"?"game":"doc"],i=String(t||"").trim();if(st(i))return a;const e="/"+i.replace(/^\/+/,"");return!ut.has(e)&&!ht.test(e)?a:i.startsWith("/")?e:e.slice(1)}function N(t){const s=String(t||"").trim();if(st(s))return"";const a="/"+s.replace(/^\/+/,"");return!a.startsWith("/html-apps/")&&!a.startsWith("/html-docs/")?"":s.startsWith("/")?a:a.slice(1)}function At(t){const a=((t&&t.fileName?String(t.fileName).trim():"")||(t&&t.file?String(t.file).split("?")[0].split("#")[0].split("/").pop():"")||`${t&&t.id||"tai-lieu"}.html`).split(/[\\/]/).pop().replace(/[\x00-\x1f<>:"/\\|?*]+/g,"-").replace(/^\.+/,"").trim(),i=String(t&&t.id||"tai-lieu").replace(/[^a-zA-Z0-9_-]/g,"-")||"tai-lieu",e=a||i;return/\.(html|htm)$/i.test(e)?e:`${e}.html`}function mt(t,s){if(!t||typeof t!="object")return null;const a=String(t.id||"").trim();if(!a)return null;const i=X(t.category,"doc"),e=t.status==="soon"?"soon":"live",n=N(t.file);if(e==="live"&&!n)return null;const h=V.has(t.tone)?t.tone:i==="game"?"crimson":"cobalt",r=(s instanceof Map?s:et(R)).get(i)||"",b=q(t.categoryLabel)||q(r)||(i==="game"?"Game vui":"T\xE0i li\u1EC7u"),p=String(t.title||"").trim()||"T\xE0i li\u1EC7u",c=String(t.summary||"").trim(),g=nt(t.cover,i),k=String(t.fileName||"").trim(),E=String(t.fileSize||"").trim(),m=Array.isArray(t.tags)?t.tags.map(x=>gt(x)).filter(Boolean).slice(0,8):[],I=Number(t.createdAtMs)||0,_=String(t.createdAt||"").trim();return{id:a,title:p,category:i,categoryLabel:b,status:e,tone:h,file:n,fileName:k,fileSize:E,cover:g,summary:c,tags:m,createdAt:_,createdAtMs:I}}function bt(t,s){const a=new Set,i=(Array.isArray(t)?t:[]).map(l=>mt(l,s)).filter(Boolean).sort((l,r)=>(r.createdAtMs||0)-(l.createdAtMs||0)),e=[];for(const l of i)a.has(l.id)||(a.add(l.id),e.push(l));const n=[],h=[];for(const l of z)a.has(l.id)||(a.add(l.id),l.status==="soon"?h.push(l):n.push(l));return[...e,...n,...h]}function B(t){return String(t||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d")}function it(t,s){return s==="all"?!0:s==="soon"?t.status==="soon":t.category===s}function yt(t,s){if(!s)return!0;const a=B(s.trim());return a?B([t.title,t.categoryLabel,t.summary,...t.tags||[]].join(" ")).includes(a):!0}function vt(t,s,a=""){return`
      <button type="button" class="hd-btn ${s}" ${a}>
        <svg class="hd-btn-bg" viewBox="0 0 220 52" preserveAspectRatio="none" aria-hidden="true">
          <path d="M 18 4 L 74 2 L 146 3 L 200 2 C 213 5 219 16 218 28 C 217 41 208 49 194 50 L 122 51 L 46 49 L 20 50 C 7 47 1 37 2 24 C 3 12 8 6 18 4 Z"/>
        </svg>
        <span class="hd-btn-label">${o(t)}</span>
      </button>
    `}function rt(){return document.documentElement.dataset.motion||window.hdMotionTier||"full"}function wt(t,s=0,a=!1){const i=V.has(t.tone)?t.tone:"cobalt",e=nt(t.cover,t.category),n=N(t.file),h=t.status==="live"&&!!n,l=rt(),r=a?" hd-card-enter":"",b=a?` style="animation-delay:${l==="full"?Math.min(s,6)*45:0}ms"`:"";if(h){const p=t.category==="game"?"M\u1EDF ch\u01A1i ngay":"Xem ngay",c=i==="emerald"?"hd-btn--moss":i==="cobalt"?"hd-btn--cobalt":"hd-btn--crimson",g=t.category==="game"?"Ch\u01A1i tr\u1EF1c ti\u1EBFp":"M\u1EDF xem",k=Array.isArray(t.tags)?t.tags:[];return`
        <article class="hd-html-card hd-html-card--live hd-html-card--${o(i)}${r}"${b}>
          <div class="hd-html-card-media">
            <img src="${o(e)}" alt="${o(t.title)}" width="600" height="450" loading="lazy">
            <span class="hd-html-status-pill hd-html-status-pill--live">
              <span class="hd-live-dot" aria-hidden="true"></span>
              <span>${o(g)}</span>
            </span>
          </div>
          <div class="hd-html-card-body">
            <div class="hd-html-card-top">
              <span class="hd-html-kicker">${o(t.categoryLabel)}</span>
            </div>
            <h3>${o(t.title)}</h3>
            <p>${o(t.summary)}</p>
            <div class="hd-html-tags">
              ${k.map(E=>`<span class="hd-peach-pill">${o(E)}</span>`).join("")}
            </div>
            <div class="hd-html-actions">
              ${vt(p,c,`data-open-html="${o(t.id)}"`)}
              <div class="hd-html-secondary-links">
                <a class="hd-html-link-pill" href="${o(n)}" target="_blank" rel="noopener" data-open-html-newtab="${o(t.id)}">M\u1EDF tab m\u1EDBi</a>
              </div>
            </div>
            ${D(t.id)}
          </div>
        </article>
      `}return`
      <article class="hd-html-card hd-html-card--soon hd-html-card--${o(i)}${r}"${b}>
        <div class="hd-editorial-frame hd-html-soon-frame">
          <img class="hd-editorial-bg" src="${o(e)}" alt="" aria-hidden="true" width="600" height="450" loading="lazy">
          <div class="hd-editorial-inner">
            <div class="hd-editorial-top">
              <span class="hd-editorial-kicker">${o(t.categoryLabel)}</span>
              <span class="hd-editorial-badge">C\xF4 Mai Hu\u1EF3nh</span>
            </div>
            <div class="hd-editorial-headline">${o(t.title)}</div>
            <div class="hd-editorial-pills">
              <span class="hd-soon-badge">S\u1EAFp ra m\u1EAFt</span>
            </div>
          </div>
        </div>
        <div class="hd-html-card-body">
          <div class="hd-html-card-top">
            <span class="hd-html-kicker">${o(t.categoryLabel)}</span>
            <span class="hd-soon-badge">S\u1EAFp ra m\u1EAFt</span>
          </div>
          <h3>${o(t.title)}</h3>
          <p>${o(t.summary)}</p>
          <div class="hd-html-soon-note">C\xF4 Mai Hu\u1EF3nh \u0111ang bi\xEAn so\u1EA1n \u2014 s\u1EBD s\u1EDBm m\u1EDF t\u1EA1i \u0111\xE2y.</div>
        </div>
      </article>
    `}function kt(){let t=document.getElementById("hd-html-viewer");return t||(t=document.createElement("dialog"),t.id="hd-html-viewer",t.className="hd-html-viewer",t.setAttribute("aria-labelledby","hd-viewer-title"),t.innerHTML=`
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
    `,document.body.appendChild(t),t)}function Lt(){const t=kt(),s=t.querySelector(".hd-viewer-shell"),a=t.querySelector("#hd-viewer-title"),i=t.querySelector("#hd-viewer-category"),e=t.querySelector("#hd-viewer-fullscreen"),n=t.querySelector("#hd-viewer-newtab"),h=t.querySelector("#hd-viewer-close"),l=t.querySelector("#hd-viewer-frame");let r=null,b=!1,p=null;function c(){if(!e)return;const m=!!document.fullscreenElement||t.classList.contains("is-expanded");e.textContent=m?"Thu g\u1ECDn":"To\xE0n m\xE0n h\xECnh"}function g(){p&&(window.clearTimeout(p),p=null),b=!1,t.classList.remove("is-open","is-closing","is-expanded"),l&&(l.src="about:blank"),document.fullscreenElement&&document.exitFullscreen&&document.exitFullscreen().catch(()=>{}),c(),r&&typeof r.focus=="function"&&r.focus(),r=null}function k(){!t.open||b||(rt()==="full"?(b=!0,t.classList.remove("is-open"),t.classList.add("is-closing"),p=window.setTimeout(()=>{t.open?t.close():g()},160)):t.close())}function E(m,I){const _=N(m&&m.file);if(!m||!_)return;typeof window.MS_MAI_TRACK_ITEM=="function"&&window.MS_MAI_TRACK_ITEM(m.id,m.title),p&&(window.clearTimeout(p),p=null),b=!1,r=I||null,a&&(a.textContent=m.title||""),i&&(i.textContent=m.categoryLabel||""),n&&(n.href=_);const x=t.querySelector("#hd-viewer-react-slot");x&&(x.innerHTML=D(m.id,{compact:!0})),l&&(l.title=m.title||"N\u1ED9i dung t\u01B0\u01A1ng t\xE1c HTML",l.src=_),t.classList.remove("is-closing","is-open"),t.open||t.showModal(),requestAnimationFrame(()=>{t.classList.add("is-open")}),c(),h?.focus()}return h?.addEventListener("click",k),e?.addEventListener("click",async()=>{try{document.fullscreenElement?(await document.exitFullscreen(),t.classList.remove("is-expanded")):s&&s.requestFullscreen?await s.requestFullscreen():t.classList.toggle("is-expanded")}catch{t.classList.toggle("is-expanded")}c()}),document.addEventListener("fullscreenchange",c),t.addEventListener("click",m=>{ct(m)||m.target===t&&k()}),t.addEventListener("close",g),{openViewer:E,closeViewer:k}}function ct(t){const s=t.target.closest("[data-react-pick]");if(s){t.preventDefault(),t.stopPropagation();const e=s.getAttribute("data-react-item")||"",n=s.getAttribute("data-react-pick")||"";return e&&n&&Q(e,n),!0}const a=t.target.closest("[data-react-open-picker]");if(a){t.preventDefault(),t.stopPropagation();const e=a.closest(".hd-react-wrap");if(e){const n=!e.classList.contains("is-picker-open");O(e),e.classList.toggle("is-picker-open",n)}return!0}const i=t.target.closest("[data-react-toggle]");if(i){t.preventDefault(),t.stopPropagation();const e=i.getAttribute("data-react-toggle")||"";if(e){const n=A[e]||"";Q(e,n?"":"like")}return!0}return!1}async function $t(){try{const t=W(!1),s=t?`?reactorId=${encodeURIComponent(t)}`:"",a={},i=Y();i&&(a.Authorization=`Bearer ${i}`);const e=await fetch(`/api/public/html-library${s}`,{cache:"no-store",headers:a,credentials:"same-origin"});if(!e.ok)return null;const n=await e.json();if(n&&n.ok===!0&&Array.isArray(n.items))return{items:n.items,categories:Array.isArray(n.categories)?n.categories:null,reactions:n.reactions&&typeof n.reactions=="object"?n.reactions:{},myReactions:n.myReactions&&typeof n.myReactions=="object"?n.myReactions:{}}}catch{}return null}function ot(){const t=document.querySelectorAll("[data-html-hub]");if(!t.length)return;const s=$t(),a=Lt(),i=[];t.forEach((e,n)=>{const l=(e.dataset.hubMode||"home")==="full";let r="all",b="";const p=`hd-hub-search-${n+1}`;e.classList.add("hd-html-hub"),e.innerHTML=`
        <div class="hd-hub-toolbar">
          <div class="hd-hub-filters" role="group" aria-label="L\u1ECDc t\xE0i li\u1EC7u v\xE0 tr\xF2 ch\u01A1i"></div>
          ${l?`
            <div class="hd-hub-search">
              <label class="hd-sr-only" for="${p}">T\xECm ki\u1EBFm t\xE0i li\u1EC7u ho\u1EB7c game</label>
              <svg class="hd-hub-search-icon" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/>
              </svg>
              <input id="${p}" type="search" placeholder="T\xECm game vui ho\u1EB7c t\xE0i li\u1EC7u..." autocomplete="off">
            </div>
          `:""}
        </div>
        <div class="hd-hub-grid" data-hub-grid></div>
      `;const c=e.querySelector(".hd-hub-filters"),g=e.querySelector("[data-hub-grid]"),k=e.querySelector(`#${p}`),E=6,m=4,I=(d,f)=>d.label.localeCompare(f.label,"vi",{sensitivity:"base",numeric:!0});function _(){const d=R.map(u=>({key:u.id,label:u.label,count:$.filter(y=>it(y,u.id)).length}));return($.length===0?d:d.filter(u=>u.count>0||u.key===r)).sort(I)}function x(){c.querySelectorAll(".hd-hub-filter-btn, .hd-cat-option").forEach(f=>{const u=f.dataset.filter===r;f.classList.toggle("is-active",u),f.setAttribute("aria-pressed",String(u))})}function lt(d){const f=B(d).trim(),u=c.querySelector(".hd-cat-list");if(!u)return;let y=0;u.querySelectorAll(".hd-cat-option").forEach(v=>{const L=B(v.getAttribute("data-cat-label")||v.textContent||""),C=!f||L.includes(f);v.hidden=!C,C&&(y+=1)});const S=u.querySelector(".hd-cat-empty");S&&(S.hidden=y>0)}function F(){const d=_();new Set(["all",...d.map(w=>w.key)]).has(r)||(r="all");const u=$.length;if(d.length<=E){c.classList.remove("is-compact-bar");const w=[{key:"all",label:"T\u1EA5t c\u1EA3",count:u},...d];c.innerHTML=w.map(T=>{const dt=T.key===r;return`
                <button type="button" class="hd-hub-filter-btn${dt?" is-active":""}" data-filter="${o(T.key)}" aria-pressed="${dt?"true":"false"}">
                  <span>${o(T.label)}</span>
                  <span class="hd-hub-count">${T.count}</span>
                </button>
              `}).join("");return}const y=d.slice(0,m),S=new Set(y.map(w=>w.key)),v=d.find(w=>w.key===r)||null,L=!!(v&&!S.has(v.key)),C=[{key:"all",label:"T\u1EA5t c\u1EA3 ch\u1EE7 \u0111\u1EC1",count:u},...d],P=L?`${v.label}`:`T\u1EA5t c\u1EA3 ch\u1EE7 \u0111\u1EC1 (${d.length})`,Tt=L?`<span class="hd-hub-count">${v.count}</span>`:"";c.classList.add("is-compact-bar"),c.innerHTML=`
          <button type="button" class="hd-hub-filter-btn${r==="all"?" is-active":""}" data-filter="all" aria-pressed="${r==="all"?"true":"false"}">
            <span>T\u1EA5t c\u1EA3</span>
            <span class="hd-hub-count">${u}</span>
          </button>
          <div class="hd-cat-picker">
            <button
              type="button"
              class="hd-cat-trigger${L?" is-active":""}"
              data-cat-picker-toggle
              aria-haspopup="listbox"
              aria-expanded="false"
            >
              <span class="hd-cat-trigger-icon" aria-hidden="true">\u{1F4C2}</span>
              <span class="hd-cat-trigger-label">${o(P)}</span>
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
                ${C.map(w=>{const T=w.key===r;return`
                      <button
                        type="button"
                        role="option"
                        class="hd-cat-option${T?" is-active":""}"
                        data-filter="${o(w.key)}"
                        data-cat-label="${o(w.label)}"
                        aria-selected="${T?"true":"false"}"
                      >
                        <span class="hd-cat-opt-text">${o(w.label)}</span>
                        <span class="hd-hub-count">${w.count}</span>
                      </button>
                    `}).join("")}
                <p class="hd-cat-empty" hidden>Kh\xF4ng t\xECm th\u1EA5y ch\u1EE7 \u0111\u1EC1 ph\xF9 h\u1EE3p.</p>
              </div>
            </div>
          </div>
          <div class="hd-hub-quick-rail" role="group" aria-label="Ch\u1EE7 \u0111\u1EC1 n\u1ED5i b\u1EADt">
            ${y.map(w=>{const T=w.key===r;return`
                  <button type="button" class="hd-hub-filter-btn${T?" is-active":""}" data-filter="${o(w.key)}" aria-pressed="${T?"true":"false"}">
                    <span>${o(w.label)}</span>
                    <span class="hd-hub-count">${w.count}</span>
                  </button>
                `}).join("")}
          </div>
        `}function St(){F()}function j(d=!1){const f=$.filter(u=>it(u,r)&&yt(u,b));if($.length===0){g.innerHTML=`
            <div class="hd-hub-empty hd-card-enter">
              <p><strong>Kho T\xE0i li\u1EC7u &amp; Tr\xF2 ch\u01A1i hi\u1EC7n \u0111ang tr\u1ED1ng.</strong><br>C\xE1c t\xE0i li\u1EC7u v\xE0 tr\xF2 ch\u01A1i t\u01B0\u01A1ng t\xE1c m\u1EDBi C\xF4 Mai Hu\u1EF3nh \u0111\u0103ng t\u1EA3i s\u1EBD hi\u1EC3n th\u1ECB t\u1EF1 \u0111\u1ED9ng ngay t\u1EA1i \u0111\xE2y.</p>
            </div>
          `;return}if(!f.length){g.innerHTML=`
            <div class="hd-hub-empty hd-card-enter">
              <p>Ch\u01B0a t\xECm th\u1EA5y m\u1EE5c ph\xF9 h\u1EE3p v\u1EDBi t\u1EEB kh\xF3a c\u1EE7a b\u1EA1n.</p>
              <button type="button" class="hd-hub-filter-btn is-active" data-reset-hub>Xem t\u1EA5t c\u1EA3 m\u1EE5c</button>
            </div>
          `;return}g.innerHTML=f.map((u,y)=>wt(u,y,d)).join(""),typeof window.hdObserveMotion=="function"&&window.hdObserveMotion(g)}c.addEventListener("click",d=>{const f=d.target.closest("[data-cat-picker-toggle]");if(f){d.stopPropagation();const y=f.closest(".hd-cat-picker");if(y){const S=!y.classList.contains("is-open");if(document.querySelectorAll(".hd-cat-picker.is-open").forEach(v=>{v.classList.remove("is-open");const L=v.querySelector("[data-cat-picker-toggle]");L&&L.setAttribute("aria-expanded","false")}),y.classList.toggle("is-open",S),f.setAttribute("aria-expanded",String(S)),S){const v=y.querySelector(".hd-cat-search-input");v&&(v.value="",lt(""),setTimeout(()=>v.focus(),20))}}return}const u=d.target.closest(".hd-hub-filter-btn, .hd-cat-option");u&&(r=u.dataset.filter||"all",F(),j(!0))}),c.addEventListener("input",d=>{const f=d.target.closest(".hd-cat-search-input");f&&lt(f.value)}),k?.addEventListener("input",()=>{b=k.value,j(!0)}),g.addEventListener("click",d=>{if(ct(d))return;if(d.target.closest("[data-reset-hub]")){r="all",b="",k&&(k.value=""),x(),j(!0);return}const u=d.target.closest("[data-open-html-newtab]");if(u){const L=u.dataset.openHtmlNewtab,C=$.find(P=>P.id===L);C&&typeof window.MS_MAI_TRACK_ITEM=="function"&&window.MS_MAI_TRACK_ITEM(C.id,C.title);return}const y=d.target.closest("[data-open-html]");if(!y)return;const S=y.dataset.openHtml,v=$.find(L=>L.id===S);v&&a.openViewer(v,y)}),F(),j(!1),i.push({renderFilters:F,updateCounts:St,renderGrid:j})}),document.addEventListener("click",e=>{e.target.closest(".hd-react-wrap")||O(),e.target.closest(".hd-cat-picker")||document.querySelectorAll(".hd-cat-picker.is-open").forEach(n=>{n.classList.remove("is-open");const h=n.querySelector("[data-cat-picker-toggle]");h&&h.setAttribute("aria-expanded","false")})}),document.addEventListener("keydown",e=>{e.key==="Escape"&&(O(),document.querySelectorAll(".hd-cat-picker.is-open").forEach(n=>{n.classList.remove("is-open");const h=n.querySelector("[data-cat-picker-toggle]");h&&h.setAttribute("aria-expanded","false")}))}),s.then(e=>{if(!e)return;H=e.reactions||Object.create(null),A=e.myReactions||Object.create(null);const n=at(e.categories),h=et(n),l=bt(e.items,h),r=at(e.categories,l),b=JSON.stringify(l)!==JSON.stringify($),p=JSON.stringify(r)!==JSON.stringify(R);$=l,R=r,window.HTML_LIBRARY_ITEMS=$,window.HTML_LIBRARY_CATEGORIES=R,!(!b&&!p)&&i.forEach(({renderFilters:c,updateCounts:g,renderGrid:k})=>{p?c():g(),k(b)})})}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",ot):ot()})();
