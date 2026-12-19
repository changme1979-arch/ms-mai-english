(()=>{"use strict";const P=[],wt=new Set(["/assets/cover-speak-english.webp","/assets/cover-french.webp","/assets/cover-cambridge-cefr.webp","/assets/cover-deutsch.webp","/assets/cover-ielts.webp","/assets/cover-toeic.webp","/assets/cover-global-success.webp","/assets/cover-students-class.webp","/assets/card-html-game.svg","/assets/card-sky-emerald-pattern.svg","/assets/card-gold-orange-pattern.svg","/assets/card-pink-plum-pattern.svg","/assets/card-vocab-flashcard.svg","/assets/card-grammar-notebook.svg","/assets/card-listening-audio.svg","/assets/card-exam-reading.svg"]),kt=/^\/uploads\/[a-zA-Z0-9._-]+\.(?:png|jpe?g|webp|gif)$/i,$t={game:"assets/cover-speak-english.webp",doc:"assets/cover-speak-english.webp"},U=new Set(["crimson","cobalt","emerald"]),X=[{id:"game",label:"Game vui"},{id:"doc",label:"T\xE0i li\u1EC7u"}];let S=P.slice(),I=X.map(t=>({...t})),D=Object.create(null),_=Object.create(null);const H=[{key:"like",icon:"/assets/reactions/thich.svg",label:"Th\xEDch"},{key:"love",icon:"/assets/reactions/yeu-thich.svg",label:"Y\xEAu th\xEDch"},{key:"haha",icon:"/assets/reactions/haha.svg",label:"Haha"},{key:"wow",icon:"/assets/reactions/wow.svg",label:"Wow"},{key:"sad",icon:"/assets/reactions/buon.svg",label:"Bu\u1ED3n"},{key:"angry",icon:"/assets/reactions/phan-no.svg",label:"Ph\u1EABn n\u1ED9"},{key:"dislike",icon:"/assets/reactions/khong-thich.svg",label:"Kh\xF4ng th\xEDch"}];function G(t,a=20){const e=t&&t.icon?t.icon:"/assets/reactions/thich.svg",i=t&&t.label?t.label:"";return`<img class="hd-react-icon" src="${e}" alt="${p(i)}" width="${a}" height="${a}" decoding="async">`}const J=new Map(H.map(t=>[t.key,t])),Z="ms_mai_reactor_id_v1";function Q(){const t=[];try{window.sessionStorage&&t.push(window.sessionStorage)}catch{}try{window.localStorage&&t.push(window.localStorage)}catch{}for(const a of t)try{const e=a.getItem("ms_mai_session_v2");if(!e)continue;const i=JSON.parse(e);if(i&&typeof i.sessionToken=="string"&&i.sessionToken.trim())return i.sessionToken.trim()}catch{}return""}function tt(t=!1){try{const a=window.localStorage?window.localStorage.getItem(Z):"";if(a&&/^[a-zA-Z0-9_-]{8,64}$/.test(a))return a;if(t&&window.localStorage){const e=`r_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,10)}`;return window.localStorage.setItem(Z,e),e}}catch{}return""}function Lt(){const t={total:0};for(const a of H)t[a.key]=0;return t}function et(t){const a=D[t],e=Lt();if(!a||typeof a!="object")return e;let i=0;for(const s of H){const n=Math.max(0,Number(a[s.key]||0)|0);e[s.key]=n,i+=n}return e.total=i,e}function K(t,{compact:a=!1}={}){const e=p(t),i=_[t]||"",s=i?J.get(i):null,n=et(t),o=H.filter(c=>n[c.key]>0).sort((c,v)=>n[v.key]-n[c.key]).slice(0,3),d=H.filter(c=>n[c.key]>0).map(c=>`${c.label}: ${n[c.key]}`).join(" \xB7 "),h=s?` is-reacted is-react-${s.key}`:"",m=G(s||H[0],18),g=s?s.label:"Th\xEDch";return`
      <div class="hd-react-bar${a?" is-compact":""}" data-react-bar="${e}">
        <div class="hd-react-wrap">
          <div class="hd-react-pill-group">
            <button
              type="button"
              class="hd-react-main-btn${h}"
              data-react-toggle="${e}"
              aria-pressed="${s?"true":"false"}"
              title="${s?`B\u1ECF c\u1EA3m x\xFAc (${p(g)})`:"Th\xEDch b\xE0i n\xE0y"}"
            >
              <span class="hd-react-btn-emoji" aria-hidden="true">${m}</span>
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
            ${H.map(c=>{const v=i===c.key;return`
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
                  <span aria-hidden="true">${G(c,28)}</span>
                </button>
              `}).join("")}
          </div>
        </div>
        ${n.total>0?`
              <div class="hd-react-summary" data-react-summary="${e}" title="${p(d)}">
                <span class="hd-react-stack" aria-hidden="true">
                  ${o.map(c=>`<span class="hd-react-stack-dot">${G(c,20)}</span>`).join("")}
                </span>
                <span class="hd-react-total">${n.total}</span>
              </div>
            `:`<div class="hd-react-summary is-empty" data-react-summary="${e}"></div>`}
      </div>
    `}function F(t=null){document.querySelectorAll(".hd-react-wrap.is-picker-open").forEach(a=>{a!==t&&a.classList.remove("is-picker-open")})}function at(t,a=!1){t&&document.querySelectorAll("[data-react-bar]").forEach(e=>{if(e.getAttribute("data-react-bar")!==t)return;const i=e.classList.contains("is-compact"),s=document.createElement("div");s.innerHTML=K(t,{compact:i});const n=s.firstElementChild;n&&(a&&n.classList.add("is-pop"),e.replaceWith(n))})}async function st(t,a){if(!t)return;const e=_[t]||"",i=a===e?"":a||"",s=et(t);e&&s[e]>0&&(s[e]-=1),i&&J.has(i)&&(s[i]=(s[i]||0)+1),s.total=H.reduce((n,o)=>n+(s[o.key]||0),0),D[t]=s,i?_[t]=i:delete _[t],F(),at(t,!0);try{const n={"Content-Type":"application/json"},o=Q();o&&(n.Authorization=`Bearer ${o}`);const d=await fetch("/api/public/reactions",{method:"POST",headers:n,credentials:"same-origin",body:JSON.stringify({itemId:t,reaction:a===e?"":a||"",reactorId:tt(!0)})});if(!d.ok)return;const h=await d.json();h&&h.ok===!0&&h.counts&&(D[t]=h.counts,h.myReaction?_[t]=h.myReaction:delete _[t],at(t,!1))}catch{}}window.DEFAULT_HTML_LIBRARY_ITEMS=P,window.HTML_LIBRARY_ITEMS=S,window.HTML_LIBRARY_CATEGORIES=I;function nt(t,a="doc"){const e=String(t||a).trim().toLowerCase().replace(/[^a-z0-9_-]/g,"").slice(0,48);return!e||e==="all"||e==="soon"?a:e}function it(t){return t==="game"?"Game vui":"T\xE0i li\u1EC7u"}function rt(t){const a=new Map;if(Array.isArray(t))for(const e of t)!e||!e.id||a.set(e.id,e.label);return a}function z(t){const a=String(t||"").trim();return/^game\s+vui\s+html5?$/i.test(a)?"Game vui":/^tài\s+liệu\s+html5?$/i.test(a)?"T\xE0i li\u1EC7u":a}function St(t){const a=String(t||"").trim();return/^html5?\s+tương\s+tác$/i.test(a)?"T\u01B0\u01A1ng t\xE1c":a}function ot(t,a=[]){const e=[],i=new Set;if(Array.isArray(t)&&t.length>0)for(const s of t){if(!s||typeof s!="object")continue;const n=nt(s.id,"");if(!n||i.has(n))continue;i.add(n);const o=z(s.label)||it(n);e.push({id:n,label:o})}if(!e.length)for(const s of X)i.add(s.id),e.push({...s});if(Array.isArray(a))for(const s of a){if(!s||!s.category||i.has(s.category))continue;i.add(s.category);const n=z(s.categoryLabel)||it(s.category);e.push({id:s.category,label:n})}return e}function p(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function ct(t){return!t||/^\/\//.test(t)||/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(t)||t.includes("\\")||t.includes("..")||/[\x00-\x1f]/.test(t)}function lt(t,a){const e=$t[a==="game"?"game":"doc"],i=String(t||"").trim();if(ct(i))return e;const s="/"+i.replace(/^\/+/,"");return!wt.has(s)&&!kt.test(s)?e:i.startsWith("/")?s:s.slice(1)}function W(t){const a=String(t||"").trim();if(ct(a))return"";const e="/"+a.replace(/^\/+/,"");return!e.startsWith("/html-apps/")&&!e.startsWith("/html-docs/")?"":a.startsWith("/")?e:e.slice(1)}function Pt(t){const e=((t&&t.fileName?String(t.fileName).trim():"")||(t&&t.file?String(t.file).split("?")[0].split("#")[0].split("/").pop():"")||`${t&&t.id||"tai-lieu"}.html`).split(/[\\/]/).pop().replace(/[\x00-\x1f<>:"/\\|?*]+/g,"-").replace(/^\.+/,"").trim(),i=String(t&&t.id||"tai-lieu").replace(/[^a-zA-Z0-9_-]/g,"-")||"tai-lieu",s=e||i;return/\.(html|htm)$/i.test(s)?s:`${s}.html`}function Tt(t,a){if(!t||typeof t!="object")return null;const e=String(t.id||"").trim();if(!e)return null;const i=nt(t.category,"doc"),s=t.status==="soon"?"soon":"live",n=W(t.file);if(s==="live"&&!n)return null;const o=U.has(t.tone)?t.tone:i==="game"?"crimson":"cobalt",h=(a instanceof Map?a:rt(I)).get(i)||"",m=z(t.categoryLabel)||z(h)||(i==="game"?"Game vui":"T\xE0i li\u1EC7u"),g=String(t.title||"").trim()||"T\xE0i li\u1EC7u",c=String(t.summary||"").trim(),v=lt(t.cover,i),y=String(t.fileName||"").trim(),w=String(t.fileSize||"").trim(),b=Array.isArray(t.tags)?t.tags.map(E=>St(E)).filter(Boolean).slice(0,8):[],C=Number(t.createdAtMs)||0,x=String(t.createdAt||"").trim();return{id:e,title:g,category:i,categoryLabel:m,status:s,tone:o,file:n,fileName:y,fileSize:w,cover:v,summary:c,tags:b,createdAt:x,createdAtMs:C}}function Mt(t,a){const e=new Set,i=(Array.isArray(t)?t:[]).map(d=>Tt(d,a)).filter(Boolean).sort((d,h)=>(h.createdAtMs||0)-(d.createdAtMs||0)),s=[];for(const d of i)e.has(d.id)||(e.add(d.id),s.push(d));const n=[],o=[];for(const d of P)e.has(d.id)||(e.add(d.id),d.status==="soon"?o.push(d):n.push(d));return[...s,...n,...o]}function j(t){return String(t||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d")}function dt(t,a){return a==="all"?!0:a==="soon"?t.status==="soon":t.category===a}function Ct(t,a){if(!a)return!0;const e=j(a.trim());return e?j([t.title,t.categoryLabel,t.summary,...t.tags||[]].join(" ")).includes(e):!0}function Gt(t,a,e=""){return`
      <button type="button" class="hd-btn ${a}" ${e}>
        <svg class="hd-btn-bg" viewBox="0 0 220 52" preserveAspectRatio="none" aria-hidden="true">
          <path d="M 18 4 L 74 2 L 146 3 L 200 2 C 213 5 219 16 218 28 C 217 41 208 49 194 50 L 122 51 L 46 49 L 20 50 C 7 47 1 37 2 24 C 3 12 8 6 18 4 Z"/>
        </svg>
        <span class="hd-btn-label">${p(t)}</span>
      </button>
    `}function ut(){return document.documentElement.dataset.motion||window.hdMotionTier||"full"}const ht="msmai_hub_view_mode";function At(){try{return(window.localStorage?window.localStorage.getItem(ht):"")==="list"?"list":"grid"}catch{return"grid"}}function xt(t){try{window.localStorage&&window.localStorage.setItem(ht,t==="list"?"list":"grid")}catch{}}function Et(t,a){const e=j(t);return e.includes("mien phi")||e.includes("free")?"hd-tag-free":e.includes("tuong tac")||e.includes("interactive")||e.includes("game")||e.includes("tro choi")||a%2===0?"hd-tag-interactive":"hd-tag-free"}function _t(t,a=0,e=!1){const i=U.has(t.tone)?t.tone:"cobalt",s=lt(t.cover,t.category),n=W(t.file),o=t.status==="live"&&!!n,d=ut(),h=e?" hd-card-enter":"",m=e?` style="animation-delay:${d==="full"?Math.min(a,6)*40:0}ms"`:"";if(o){const g=t.category==="game"?"Ch\u01A1i ngay":"Xem ngay",c=t.category==="game"?"Ch\u01A1i tr\u1EF1c ti\u1EBFp":"M\u1EDF xem",v=(Array.isArray(t.tags)?t.tags:[]).slice(0,2),y=v.length?`<div class="hd-html-tags">${v.map((w,b)=>`<span class="hd-tag-pill ${Et(w,b)}">${p(w)}</span>`).join("")}</div>`:"";return`
        <article class="hd-html-card hd-html-card--live hd-html-card--${p(i)}${h}"${m}>
          <div class="hd-html-card-media">
            <img src="${p(s)}" alt="${p(t.title)}" width="600" height="450" loading="lazy">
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
                <a class="hd-html-newtab-btn" href="${p(n)}" target="_blank" rel="noopener" data-open-html-newtab="${p(t.id)}" aria-label="M\u1EDF tab m\u1EDBi: ${p(t.title)}" title="M\u1EDF tab m\u1EDBi">
                  <svg class="hd-newtab-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                    <polyline points="15 3 21 3 21 9"/>
                    <line x1="10" y1="14" x2="21" y2="3"/>
                  </svg>
                  <span class="hd-newtab-label">M\u1EDF tab m\u1EDBi</span>
                </a>
                ${K(t.id,{compact:!0})}
              </div>
            </div>
          </div>
        </article>
      `}return`
      <article class="hd-html-card hd-html-card--soon hd-html-card--${p(i)}${h}"${m}>
        <div class="hd-editorial-frame hd-html-soon-frame">
          <img class="hd-editorial-bg" src="${p(s)}" alt="" aria-hidden="true" width="600" height="450" loading="lazy">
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
    `}function Ht(){let t=document.getElementById("hd-html-viewer");return t||(t=document.createElement("dialog"),t.id="hd-html-viewer",t.className="hd-html-viewer",t.setAttribute("aria-labelledby","hd-viewer-title"),t.innerHTML=`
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
    `,document.body.appendChild(t),t)}function Rt(){const t=Ht(),a=t.querySelector(".hd-viewer-shell"),e=t.querySelector("#hd-viewer-title"),i=t.querySelector("#hd-viewer-category"),s=t.querySelector("#hd-viewer-fullscreen"),n=t.querySelector("#hd-viewer-newtab"),o=t.querySelector("#hd-viewer-close"),d=t.querySelector("#hd-viewer-frame");let h=null,m=!1,g=null;function c(){if(!s)return;const b=!!document.fullscreenElement||t.classList.contains("is-expanded");s.textContent=b?"Thu g\u1ECDn":"To\xE0n m\xE0n h\xECnh"}function v(){g&&(window.clearTimeout(g),g=null),m=!1,t.classList.remove("is-open","is-closing","is-expanded"),d&&(d.src="about:blank"),document.fullscreenElement&&document.exitFullscreen&&document.exitFullscreen().catch(()=>{}),c(),h&&typeof h.focus=="function"&&h.focus(),h=null}function y(){!t.open||m||(ut()==="full"?(m=!0,t.classList.remove("is-open"),t.classList.add("is-closing"),g=window.setTimeout(()=>{t.open?t.close():v()},160)):t.close())}function w(b,C){const x=W(b&&b.file);if(!b||!x)return;typeof window.MS_MAI_TRACK_ITEM=="function"&&window.MS_MAI_TRACK_ITEM(b.id,b.title),g&&(window.clearTimeout(g),g=null),m=!1,h=C||null,e&&(e.textContent=b.title||""),i&&(i.textContent=b.categoryLabel||""),n&&(n.href=x);const E=t.querySelector("#hd-viewer-react-slot");E&&(E.innerHTML=K(b.id,{compact:!0})),d&&(d.title=b.title||"N\u1ED9i dung t\u01B0\u01A1ng t\xE1c HTML",d.src=x),t.classList.remove("is-closing","is-open"),t.open||t.showModal(),requestAnimationFrame(()=>{t.classList.add("is-open")}),c(),o?.focus()}return o?.addEventListener("click",y),s?.addEventListener("click",async()=>{try{document.fullscreenElement?(await document.exitFullscreen(),t.classList.remove("is-expanded")):a&&a.requestFullscreen?await a.requestFullscreen():t.classList.toggle("is-expanded")}catch{t.classList.toggle("is-expanded")}c()}),document.addEventListener("fullscreenchange",c),t.addEventListener("click",b=>{pt(b)||b.target===t&&y()}),t.addEventListener("close",v),{openViewer:w,closeViewer:y}}function pt(t){const a=t.target.closest("[data-react-pick]");if(a){t.preventDefault(),t.stopPropagation();const s=a.getAttribute("data-react-item")||"",n=a.getAttribute("data-react-pick")||"";return s&&n&&st(s,n),!0}const e=t.target.closest("[data-react-open-picker]");if(e){t.preventDefault(),t.stopPropagation();const s=e.closest(".hd-react-wrap");if(s){const n=!s.classList.contains("is-picker-open");F(s),s.classList.toggle("is-picker-open",n)}return!0}const i=t.target.closest("[data-react-toggle]");if(i){t.preventDefault(),t.stopPropagation();const s=i.getAttribute("data-react-toggle")||"";if(s){const n=_[s]||"";st(s,n?"":"like")}return!0}return!1}async function It(){try{const t=tt(!1),a=t?`?reactorId=${encodeURIComponent(t)}`:"",e={},i=Q();i&&(e.Authorization=`Bearer ${i}`);const s=await fetch(`/api/public/html-library${a}`,{cache:"no-store",headers:e,credentials:"same-origin"});if(!s.ok)return null;const n=await s.json();if(n&&n.ok===!0&&Array.isArray(n.items))return{items:n.items,categories:Array.isArray(n.categories)?n.categories:null,reactions:n.reactions&&typeof n.reactions=="object"?n.reactions:{},myReactions:n.myReactions&&typeof n.myReactions=="object"?n.myReactions:{}}}catch{}return null}function gt(){const t=document.querySelectorAll("[data-html-hub]");if(!t.length)return;const a=It(),e=Rt(),i=[];function s(){const o=document.querySelectorAll(".hd-cat-picker.is-open .hd-cat-menu");if(!o.length)return;const d=window.matchMedia&&window.matchMedia("(max-width: 767px)").matches;o.forEach(h=>{if(!d){h.style.top="",h.style.maxHeight="";return}const m=window.visualViewport,g=m&&m.height?m.height:window.innerHeight,c=m&&typeof m.offsetTop=="number"?m.offsetTop:0,v=Math.max(12,Math.round(c+12)),y=Math.max(180,Math.round(Math.min(g-24,window.innerHeight*.72)));h.style.top=`${v}px`,h.style.maxHeight=`${y}px`})}window.visualViewport&&!window.__msmaiCatVvBound&&(window.__msmaiCatVvBound=!0,window.visualViewport.addEventListener("resize",s),window.visualViewport.addEventListener("scroll",s),window.addEventListener("resize",s));function n(o=null){document.querySelectorAll(".hd-cat-picker.is-open").forEach(d=>{if(d===o)return;d.classList.remove("is-open");const h=d.querySelector(".hd-cat-menu");h&&(h.style.top="",h.style.maxHeight="");const m=d.closest("[data-html-hub]");if(m)m.querySelectorAll("[data-cat-picker-toggle], [data-cat-picker-mobile-toggle]").forEach(g=>g.setAttribute("aria-expanded","false"));else{const g=d.querySelector("[data-cat-picker-toggle]");g&&g.setAttribute("aria-expanded","false")}})}t.forEach((o,d)=>{const h=o.dataset.hubMode||"home",m=h==="full",g=h==="full"?12:8;let c="all",v="",y=g,w=At();const b=`hd-hub-search-${d+1}`;o.classList.add("hd-html-hub"),o.innerHTML=`
        <div class="hd-hub-toolbar">
          <div class="hd-hub-toolbar-top">
            ${m?`
              <form class="hd-hub-search" role="search">
                <label class="hd-sr-only" for="${b}">T\xECm ki\u1EBFm t\xE0i li\u1EC7u ho\u1EB7c game</label>
                <svg class="hd-hub-search-icon" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/>
                </svg>
                <input id="${b}" type="search" placeholder="T\xECm game vui ho\u1EB7c t\xE0i li\u1EC7u..." autocomplete="off">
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
      `;const C=o.querySelector("[data-topic-slot]"),x=o.querySelector(".hd-hub-filters"),E=o.querySelector("[data-hub-meta]"),q=o.querySelector("[data-hub-grid]"),T=o.querySelector("[data-hub-more-wrap]"),qt=o.querySelector(".hd-hub-search"),O=o.querySelector(`#${b}`),Y=o.querySelector(".hd-hub-view-toggle"),Ot=5,ft=(r,l)=>r.label.localeCompare(l.label,"vi",{sensitivity:"base",numeric:!0}),Bt=(r,l)=>l.count-r.count||ft(r,l),mt='<svg class="hd-cat-trigger-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>';function jt(r){w=r==="list"?"list":"grid",q.classList.toggle("is-view-grid",w==="grid"),q.classList.toggle("is-view-list",w==="list"),Y&&Y.querySelectorAll("[data-hub-view]").forEach(l=>{const u=l.dataset.hubView===w;l.classList.toggle("is-active",u),l.setAttribute("aria-pressed",String(u))})}function Vt(){const r=I.map(u=>({key:u.id,label:u.label,count:S.filter(f=>dt(f,u.id)).length}));return(S.length===0?r:r.filter(u=>u.count>0||u.key===c)).sort(ft)}function Dt(){return S.filter(r=>dt(r,c)&&Ct(r,v))}function Ft(r){if(!E)return;if(S.length===0){E.textContent="";return}const l=I.find(M=>M.id===c),u=c==="all"?"T\u1EA5t c\u1EA3":l?l.label:c,f=v.trim();f?E.textContent=c==="all"?`${r} t\xE0i li\u1EC7u \xB7 "${f}"`:`${r} t\xE0i li\u1EC7u \xB7 ${u} \xB7 "${f}"`:E.textContent=`${r} t\xE0i li\u1EC7u \xB7 ${u}`}function bt(r){const l=j(r).trim(),u=C.querySelector(".hd-cat-list");if(!u)return;let f=0;u.querySelectorAll(".hd-cat-option").forEach(k=>{const L=j(k.getAttribute("data-cat-label")||k.textContent||""),A=!l||L.includes(l);k.hidden=!A,A&&(f+=1)});const M=u.querySelector(".hd-cat-empty");M&&(M.hidden=f>0)}function vt(r){r.stopPropagation();const l=C.querySelector(".hd-cat-picker");if(!l)return;const u=!l.classList.contains("is-open");if(n(u?l:null),l.classList.toggle("is-open",u),o.querySelectorAll("[data-cat-picker-toggle], [data-cat-picker-mobile-toggle]").forEach(f=>f.setAttribute("aria-expanded",String(u))),u){s();const f=l.querySelector(".hd-cat-search-input");f&&(f.value="",bt(""),(!window.matchMedia||window.matchMedia("(min-width: 768px)").matches)&&setTimeout(()=>f.focus(),20))}else{const f=l.querySelector(".hd-cat-menu");f&&(f.style.top="",f.style.maxHeight="")}}function B(){const r=Vt();new Set(["all",...r.map($=>$.key)]).has(c)||(c="all");const u=S.length,f=r.slice().sort(Bt).slice(0,Ot),M=new Set(f.map($=>$.key)),k=r.find($=>$.key===c)||null,L=!!(k&&!M.has(k.key));if(r.length===0){C.innerHTML="",x.innerHTML=`
            <button type="button" class="hd-hub-filter-btn${c==="all"?" is-active":""}" data-filter="all" aria-pressed="${c==="all"?"true":"false"}">
              <span>T\u1EA5t c\u1EA3</span>
              <span class="hd-hub-count">${u}</span>
            </button>
          `;return}const A=L?k.label:`T\u1EA5t c\u1EA3 ch\u1EE7 \u0111\u1EC1 (${r.length})`,N=L?k.label:`Ch\u1EE7 \u0111\u1EC1 (${r.length})`,yt=L?`<span class="hd-hub-count">${k.count}</span>`:"",Nt=[{key:"all",label:"T\u1EA5t c\u1EA3 ch\u1EE7 \u0111\u1EC1",count:u},...r];C.innerHTML=`
          <div class="hd-cat-picker">
            <button
              type="button"
              class="hd-cat-trigger hd-hub-topic-trigger${L?" is-active":""}"
              data-cat-picker-toggle
              aria-haspopup="listbox"
              aria-expanded="false"
            >
              ${mt}
              <span class="hd-cat-trigger-label">
                <span class="hd-cat-trigger-desktop">${p(A)}</span>
                <span class="hd-cat-trigger-mobile">${p(N)}</span>
              </span>
              ${yt}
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
                ${Nt.map($=>{const V=$.key===c;return`
                      <button
                        type="button"
                        role="option"
                        class="hd-cat-option${V?" is-active":""}"
                        data-filter="${p($.key)}"
                        data-cat-label="${p($.label)}"
                        aria-selected="${V?"true":"false"}"
                      >
                        <span class="hd-cat-opt-text">${p($.label)}</span>
                        <span class="hd-hub-count">${$.count}</span>
                      </button>
                    `}).join("")}
                <p class="hd-cat-empty" hidden>Kh\xF4ng t\xECm th\u1EA5y ch\u1EE7 \u0111\u1EC1 ph\xF9 h\u1EE3p.</p>
              </div>
            </div>
          </div>
        `,x.innerHTML=`
          <button
            type="button"
            class="hd-cat-trigger hd-hub-topic-trigger hd-hub-topic-trigger--mobile${L?" is-active":""}"
            data-cat-picker-mobile-toggle
            aria-haspopup="listbox"
            aria-expanded="false"
          >
            ${mt}
            <span class="hd-cat-trigger-label">${p(N)}</span>
            ${yt}
            <span class="hd-cat-trigger-caret" aria-hidden="true">\u25BE</span>
          </button>
          <button type="button" class="hd-hub-filter-btn${c==="all"?" is-active":""}" data-filter="all" aria-pressed="${c==="all"?"true":"false"}">
            <span>T\u1EA5t c\u1EA3</span>
            <span class="hd-hub-count">${u}</span>
          </button>
          ${f.map($=>{const V=$.key===c;return`
                <button type="button" class="hd-hub-filter-btn${V?" is-active":""}" data-filter="${p($.key)}" aria-pressed="${V?"true":"false"}">
                  <span>${p($.label)}</span>
                  <span class="hd-hub-count">${$.count}</span>
                </button>
              `}).join("")}
        `}function zt(){B()}function R(r=!1,l=0){const u=Dt();if(Ft(u.length),S.length===0){q.innerHTML=`
            <div class="hd-hub-empty hd-card-enter">
              <p><strong>Kho T\xE0i li\u1EC7u &amp; Tr\xF2 ch\u01A1i hi\u1EC7n \u0111ang tr\u1ED1ng.</strong><br>C\xE1c t\xE0i li\u1EC7u v\xE0 tr\xF2 ch\u01A1i t\u01B0\u01A1ng t\xE1c m\u1EDBi C\xF4 Mai Hu\u1EF3nh \u0111\u0103ng t\u1EA3i s\u1EBD hi\u1EC3n th\u1ECB t\u1EF1 \u0111\u1ED9ng ngay t\u1EA1i \u0111\xE2y.</p>
            </div>
          `,T&&(T.innerHTML="",T.hidden=!0);return}if(!u.length){q.innerHTML=`
            <div class="hd-hub-empty hd-card-enter">
              <p>Ch\u01B0a t\xECm th\u1EA5y m\u1EE5c ph\xF9 h\u1EE3p v\u1EDBi t\u1EEB kh\xF3a c\u1EE7a b\u1EA1n.</p>
              <button type="button" class="hd-hub-filter-btn is-active" data-reset-hub>Xem t\u1EA5t c\u1EA3 m\u1EE5c</button>
            </div>
          `,T&&(T.innerHTML="",T.hidden=!0);return}const f=u.slice(0,y);q.innerHTML=f.map((M,k)=>{const L=r&&k>=l,A=L?k-l:k;return _t(M,A,L)}).join(""),T&&(u.length-f.length>0?(T.hidden=!1,T.innerHTML=`
              <button type="button" class="hd-hub-load-more" data-hub-load-more>
                Xem th\xEAm t\xE0i li\u1EC7u
              </button>
            `):(T.innerHTML="",T.hidden=!0)),typeof window.hdObserveMotion=="function"&&window.hdObserveMotion(q)}C.addEventListener("click",r=>{if(r.target.closest("[data-cat-picker-toggle]")){vt(r);return}const l=r.target.closest(".hd-cat-option");l&&(c=l.dataset.filter||"all",y=g,n(),B(),R(!0))}),C.addEventListener("input",r=>{const l=r.target.closest(".hd-cat-search-input");l&&bt(l.value)}),x.addEventListener("click",r=>{if(r.target.closest("[data-cat-picker-mobile-toggle]")){vt(r);return}const l=r.target.closest(".hd-hub-filter-btn");l&&(c=l.dataset.filter||"all",y=g,n(),B(),R(!0))}),Y?.addEventListener("click",r=>{const l=r.target.closest("[data-hub-view]");if(!l)return;const u=l.dataset.hubView==="list"?"list":"grid";xt(u),i.forEach(f=>f.syncViewMode(u))}),O?.addEventListener("input",()=>{v=O.value,y=g,R(!0)}),qt?.addEventListener("submit",r=>{r.preventDefault(),O&&(v=O.value,y=g,R(!0),O.focus())}),T?.addEventListener("click",r=>{if(!r.target.closest("[data-hub-load-more]"))return;const u=y;y+=g,R(!0,u)}),q.addEventListener("click",r=>{if(pt(r))return;if(r.target.closest("[data-reset-hub]")){c="all",v="",y=g,O&&(O.value=""),n(),B(),R(!0);return}const u=r.target.closest("[data-open-html-newtab]");if(u){const L=u.dataset.openHtmlNewtab,A=S.find(N=>N.id===L);A&&typeof window.MS_MAI_TRACK_ITEM=="function"&&window.MS_MAI_TRACK_ITEM(A.id,A.title);return}const f=r.target.closest("[data-open-html]");if(!f)return;const M=f.dataset.openHtml,k=S.find(L=>L.id===M);k&&e.openViewer(k,f)}),B(),R(!1),i.push({renderFilters:B,updateCounts:zt,renderGrid:R,syncViewMode:jt})}),document.addEventListener("click",o=>{o.target.closest(".hd-react-wrap")||F(),!o.target.closest(".hd-cat-picker")&&!o.target.closest("[data-cat-picker-mobile-toggle]")&&n()}),document.addEventListener("keydown",o=>{o.key==="Escape"&&(F(),n())}),a.then(o=>{if(!o)return;D=o.reactions||Object.create(null),_=o.myReactions||Object.create(null);const d=ot(o.categories),h=rt(d),m=Mt(o.items,h),g=ot(o.categories,m),c=JSON.stringify(m)!==JSON.stringify(S),v=JSON.stringify(g)!==JSON.stringify(I);S=m,I=g,window.HTML_LIBRARY_ITEMS=S,window.HTML_LIBRARY_CATEGORIES=I,!(!c&&!v)&&i.forEach(({renderFilters:y,updateCounts:w,renderGrid:b})=>{v?y():w(),b(c)})})}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",gt):gt()})();
