(()=>{"use strict";const N=[],yt=new Set(["/assets/cover-speak-english.webp","/assets/cover-french.webp","/assets/cover-cambridge-cefr.webp","/assets/cover-deutsch.webp","/assets/cover-ielts.webp","/assets/cover-toeic.webp","/assets/cover-global-success.webp","/assets/cover-students-class.webp","/assets/card-html-game.svg","/assets/card-sky-emerald-pattern.svg","/assets/card-gold-orange-pattern.svg","/assets/card-pink-plum-pattern.svg","/assets/card-vocab-flashcard.svg","/assets/card-grammar-notebook.svg","/assets/card-listening-audio.svg","/assets/card-exam-reading.svg"]),wt=/^\/uploads\/[a-zA-Z0-9._-]+\.(?:png|jpe?g|webp|gif)$/i,kt={game:"assets/cover-speak-english.webp",doc:"assets/cover-speak-english.webp"},Y=new Set(["crimson","cobalt","emerald"]),U=[{id:"game",label:"Game vui"},{id:"doc",label:"T\xE0i li\u1EC7u"}];let L=N.slice(),I=U.map(t=>({...t})),F=Object.create(null),_=Object.create(null);const x=[{key:"like",icon:"/assets/reactions/thich.svg",label:"Th\xEDch"},{key:"love",icon:"/assets/reactions/yeu-thich.svg",label:"Y\xEAu th\xEDch"},{key:"haha",icon:"/assets/reactions/haha.svg",label:"Haha"},{key:"wow",icon:"/assets/reactions/wow.svg",label:"Wow"},{key:"sad",icon:"/assets/reactions/buon.svg",label:"Bu\u1ED3n"},{key:"angry",icon:"/assets/reactions/phan-no.svg",label:"Ph\u1EABn n\u1ED9"},{key:"dislike",icon:"/assets/reactions/khong-thich.svg",label:"Kh\xF4ng th\xEDch"}];function P(t,s=20){const e=t&&t.icon?t.icon:"/assets/reactions/thich.svg",i=t&&t.label?t.label:"";return`<img class="hd-react-icon" src="${e}" alt="${u(i)}" width="${s}" height="${s}" decoding="async">`}const X=new Map(x.map(t=>[t.key,t])),J="ms_mai_reactor_id_v1";function Z(){const t=[];try{window.sessionStorage&&t.push(window.sessionStorage)}catch{}try{window.localStorage&&t.push(window.localStorage)}catch{}for(const s of t)try{const e=s.getItem("ms_mai_session_v2");if(!e)continue;const i=JSON.parse(e);if(i&&typeof i.sessionToken=="string"&&i.sessionToken.trim())return i.sessionToken.trim()}catch{}return""}function Q(t=!1){try{const s=window.localStorage?window.localStorage.getItem(J):"";if(s&&/^[a-zA-Z0-9_-]{8,64}$/.test(s))return s;if(t&&window.localStorage){const e=`r_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,10)}`;return window.localStorage.setItem(J,e),e}}catch{}return""}function $t(){const t={total:0};for(const s of x)t[s.key]=0;return t}function tt(t){const s=F[t],e=$t();if(!s||typeof s!="object")return e;let i=0;for(const n of x){const a=Math.max(0,Number(s[n.key]||0)|0);e[n.key]=a,i+=a}return e.total=i,e}function G(t,{compact:s=!1}={}){const e=u(t),i=_[t]||"",n=i?X.get(i):null,a=tt(t),p=x.filter(h=>a[h.key]>0).sort((h,m)=>a[m.key]-a[h.key]).slice(0,3),d=x.filter(h=>a[h.key]>0).map(h=>`${h.label}: ${a[h.key]}`).join(" \xB7 "),g=n?` is-reacted is-react-${n.key}`:"",v=P(n||x[0],18),l=n?n.label:"Th\xEDch";return`
      <div class="hd-react-bar${s?" is-compact":""}" data-react-bar="${e}">
        <div class="hd-react-wrap">
          <div class="hd-react-pill-group">
            <button
              type="button"
              class="hd-react-main-btn${g}"
              data-react-toggle="${e}"
              aria-pressed="${n?"true":"false"}"
              title="${n?`B\u1ECF c\u1EA3m x\xFAc (${u(l)})`:"Th\xEDch b\xE0i n\xE0y"}"
            >
              <span class="hd-react-btn-emoji" aria-hidden="true">${v}</span>
              <span class="hd-react-btn-text">${u(l)}</span>
            </button>
            <button
              type="button"
              class="hd-react-more-btn${g}"
              data-react-open-picker="${e}"
              aria-label="Ch\u1ECDn bi\u1EC3u t\u01B0\u1EE3ng c\u1EA3m x\xFAc"
              title="Ch\u1ECDn bi\u1EC3u t\u01B0\u1EE3ng c\u1EA3m x\xFAc"
            >
              <span aria-hidden="true">\u25BE</span>
            </button>
          </div>
          <div class="hd-react-dock" role="menu" aria-label="Bi\u1EC3u t\u01B0\u1EE3ng c\u1EA3m x\xFAc">
            ${x.map(h=>{const m=i===h.key;return`
                <button
                  type="button"
                  role="menuitem"
                  class="hd-react-emoji-btn${m?" is-active":""}"
                  data-react-pick="${h.key}"
                  data-react-item="${e}"
                  data-label="${u(h.label)}"
                  aria-label="${u(h.label)}"
                  aria-pressed="${m?"true":"false"}"
                >
                  <span aria-hidden="true">${P(h,28)}</span>
                </button>
              `}).join("")}
          </div>
        </div>
        ${a.total>0?`
              <div class="hd-react-summary" data-react-summary="${e}" title="${u(d)}">
                <span class="hd-react-stack" aria-hidden="true">
                  ${p.map(h=>`<span class="hd-react-stack-dot">${P(h,20)}</span>`).join("")}
                </span>
                <span class="hd-react-total">${a.total}</span>
              </div>
            `:`<div class="hd-react-summary is-empty" data-react-summary="${e}"></div>`}
      </div>
    `}function D(t=null){document.querySelectorAll(".hd-react-wrap.is-picker-open").forEach(s=>{s!==t&&s.classList.remove("is-picker-open")})}function et(t,s=!1){t&&document.querySelectorAll("[data-react-bar]").forEach(e=>{if(e.getAttribute("data-react-bar")!==t)return;const i=e.classList.contains("is-compact"),n=document.createElement("div");n.innerHTML=G(t,{compact:i});const a=n.firstElementChild;a&&(s&&a.classList.add("is-pop"),e.replaceWith(a))})}async function at(t,s){if(!t)return;const e=_[t]||"",i=s===e?"":s||"",n=tt(t);e&&n[e]>0&&(n[e]-=1),i&&X.has(i)&&(n[i]=(n[i]||0)+1),n.total=x.reduce((a,p)=>a+(n[p.key]||0),0),F[t]=n,i?_[t]=i:delete _[t],D(),et(t,!0);try{const a={"Content-Type":"application/json"},p=Z();p&&(a.Authorization=`Bearer ${p}`);const d=await fetch("/api/public/reactions",{method:"POST",headers:a,credentials:"same-origin",body:JSON.stringify({itemId:t,reaction:s===e?"":s||"",reactorId:Q(!0)})});if(!d.ok)return;const g=await d.json();g&&g.ok===!0&&g.counts&&(F[t]=g.counts,g.myReaction?_[t]=g.myReaction:delete _[t],et(t,!1))}catch{}}window.DEFAULT_HTML_LIBRARY_ITEMS=N,window.HTML_LIBRARY_ITEMS=L,window.HTML_LIBRARY_CATEGORIES=I;function st(t,s="doc"){const e=String(t||s).trim().toLowerCase().replace(/[^a-z0-9_-]/g,"").slice(0,48);return!e||e==="all"||e==="soon"?s:e}function nt(t){return t==="game"?"Game vui":"T\xE0i li\u1EC7u"}function it(t){const s=new Map;if(Array.isArray(t))for(const e of t)!e||!e.id||s.set(e.id,e.label);return s}function V(t){const s=String(t||"").trim();return/^game\s+vui\s+html5?$/i.test(s)?"Game vui":/^tài\s+liệu\s+html5?$/i.test(s)?"T\xE0i li\u1EC7u":s}function Lt(t){const s=String(t||"").trim();return/^html5?\s+tương\s+tác$/i.test(s)?"T\u01B0\u01A1ng t\xE1c":s}function rt(t,s=[]){const e=[],i=new Set;if(Array.isArray(t)&&t.length>0)for(const n of t){if(!n||typeof n!="object")continue;const a=st(n.id,"");if(!a||i.has(a))continue;i.add(a);const p=V(n.label)||nt(a);e.push({id:a,label:p})}if(!e.length)for(const n of U)i.add(n.id),e.push({...n});if(Array.isArray(s))for(const n of s){if(!n||!n.category||i.has(n.category))continue;i.add(n.category);const a=V(n.categoryLabel)||nt(n.category);e.push({id:n.category,label:a})}return e}function u(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function ot(t){return!t||/^\/\//.test(t)||/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(t)||t.includes("\\")||t.includes("..")||/[\x00-\x1f]/.test(t)}function ct(t,s){const e=kt[s==="game"?"game":"doc"],i=String(t||"").trim();if(ot(i))return e;const n="/"+i.replace(/^\/+/,"");return!yt.has(n)&&!wt.test(n)?e:i.startsWith("/")?n:n.slice(1)}function K(t){const s=String(t||"").trim();if(ot(s))return"";const e="/"+s.replace(/^\/+/,"");return!e.startsWith("/html-apps/")&&!e.startsWith("/html-docs/")?"":s.startsWith("/")?e:e.slice(1)}function Nt(t){const e=((t&&t.fileName?String(t.fileName).trim():"")||(t&&t.file?String(t.file).split("?")[0].split("#")[0].split("/").pop():"")||`${t&&t.id||"tai-lieu"}.html`).split(/[\\/]/).pop().replace(/[\x00-\x1f<>:"/\\|?*]+/g,"-").replace(/^\.+/,"").trim(),i=String(t&&t.id||"tai-lieu").replace(/[^a-zA-Z0-9_-]/g,"-")||"tai-lieu",n=e||i;return/\.(html|htm)$/i.test(n)?n:`${n}.html`}function St(t,s){if(!t||typeof t!="object")return null;const e=String(t.id||"").trim();if(!e)return null;const i=st(t.category,"doc"),n=t.status==="soon"?"soon":"live",a=K(t.file);if(n==="live"&&!a)return null;const p=Y.has(t.tone)?t.tone:i==="game"?"crimson":"cobalt",g=(s instanceof Map?s:it(I)).get(i)||"",v=V(t.categoryLabel)||V(g)||(i==="game"?"Game vui":"T\xE0i li\u1EC7u"),l=String(t.title||"").trim()||"T\xE0i li\u1EC7u",h=String(t.summary||"").trim(),m=ct(t.cover,i),y=String(t.fileName||"").trim(),S=String(t.fileSize||"").trim(),f=Array.isArray(t.tags)?t.tags.map(T=>Lt(T)).filter(Boolean).slice(0,8):[],H=Number(t.createdAtMs)||0,A=String(t.createdAt||"").trim();return{id:e,title:l,category:i,categoryLabel:v,status:n,tone:p,file:a,fileName:y,fileSize:S,cover:m,summary:h,tags:f,createdAt:A,createdAtMs:H}}function Tt(t,s){const e=new Set,i=(Array.isArray(t)?t:[]).map(d=>St(d,s)).filter(Boolean).sort((d,g)=>(g.createdAtMs||0)-(d.createdAtMs||0)),n=[];for(const d of i)e.has(d.id)||(e.add(d.id),n.push(d));const a=[],p=[];for(const d of N)e.has(d.id)||(e.add(d.id),d.status==="soon"?p.push(d):a.push(d));return[...n,...a,...p]}function B(t){return String(t||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d")}function lt(t,s){return s==="all"?!0:s==="soon"?t.status==="soon":t.category===s}function Ct(t,s){if(!s)return!0;const e=B(s.trim());return e?B([t.title,t.categoryLabel,t.summary,...t.tags||[]].join(" ")).includes(e):!0}function Pt(t,s,e=""){return`
      <button type="button" class="hd-btn ${s}" ${e}>
        <svg class="hd-btn-bg" viewBox="0 0 220 52" preserveAspectRatio="none" aria-hidden="true">
          <path d="M 18 4 L 74 2 L 146 3 L 200 2 C 213 5 219 16 218 28 C 217 41 208 49 194 50 L 122 51 L 46 49 L 20 50 C 7 47 1 37 2 24 C 3 12 8 6 18 4 Z"/>
        </svg>
        <span class="hd-btn-label">${u(t)}</span>
      </button>
    `}function dt(){return document.documentElement.dataset.motion||window.hdMotionTier||"full"}const ut="msmai_hub_view_mode";function Mt(){try{return(window.localStorage?window.localStorage.getItem(ut):"")==="list"?"list":"grid"}catch{return"grid"}}function At(t){try{window.localStorage&&window.localStorage.setItem(ut,t==="list"?"list":"grid")}catch{}}function Et(t,s){const e=B(t);return e.includes("mien phi")||e.includes("free")?"hd-tag-free":e.includes("tuong tac")||e.includes("interactive")||e.includes("game")||e.includes("tro choi")||s%2===0?"hd-tag-interactive":"hd-tag-free"}function _t(t,s=0,e=!1){const i=Y.has(t.tone)?t.tone:"cobalt",n=ct(t.cover,t.category),a=K(t.file),p=t.status==="live"&&!!a,d=dt(),g=e?" hd-card-enter":"",v=e?` style="animation-delay:${d==="full"?Math.min(s,6)*40:0}ms"`:"";if(p){const l=t.category==="game"?"Ch\u01A1i ngay":"Xem ngay",h=t.category==="game"?"Ch\u01A1i tr\u1EF1c ti\u1EBFp":"M\u1EDF xem",m=(Array.isArray(t.tags)?t.tags:[]).slice(0,2),y=m.length?`<div class="hd-html-tags">${m.map((S,f)=>`<span class="hd-tag-pill ${Et(S,f)}">${u(S)}</span>`).join("")}</div>`:"";return`
        <article class="hd-html-card hd-html-card--live hd-html-card--${u(i)}${g}"${v}>
          <div class="hd-html-card-media">
            <img src="${u(n)}" alt="${u(t.title)}" width="600" height="450" loading="lazy">
            <span class="hd-html-status-pill hd-html-status-pill--live">
              <span class="hd-live-dot" aria-hidden="true"></span>
              <span class="hd-live-text">${u(h)}</span>
            </span>
          </div>
          <div class="hd-html-card-body">
            <div class="hd-html-card-main">
              <span class="hd-html-kicker">${u(t.categoryLabel)}</span>
              <h3>${u(t.title)}</h3>
            </div>
            <div class="hd-html-card-side">
              ${y}
              <div class="hd-html-actions">
                <button type="button" class="hd-html-action-btn" data-open-html="${u(t.id)}">${u(l)}</button>
                <a class="hd-html-newtab-btn" href="${u(a)}" target="_blank" rel="noopener" data-open-html-newtab="${u(t.id)}" aria-label="M\u1EDF tab m\u1EDBi: ${u(t.title)}" title="M\u1EDF tab m\u1EDBi">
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
      <article class="hd-html-card hd-html-card--soon hd-html-card--${u(i)}${g}"${v}>
        <div class="hd-editorial-frame hd-html-soon-frame">
          <img class="hd-editorial-bg" src="${u(n)}" alt="" aria-hidden="true" width="600" height="450" loading="lazy">
          <div class="hd-editorial-inner">
            <div class="hd-editorial-top">
              <span class="hd-editorial-kicker">${u(t.categoryLabel)}</span>
              <span class="hd-editorial-badge">C\xF4 Mai Hu\u1EF3nh</span>
            </div>
            <div class="hd-editorial-headline">${u(t.title)}</div>
            <div class="hd-editorial-pills">
              <span class="hd-soon-badge">S\u1EAFp ra m\u1EAFt</span>
            </div>
          </div>
        </div>
        <div class="hd-html-card-body">
          <div class="hd-html-card-main">
            <span class="hd-html-kicker">${u(t.categoryLabel)}</span>
            <h3>${u(t.title)}</h3>
          </div>
          <div class="hd-html-card-side">
            <span class="hd-soon-badge">S\u1EAFp ra m\u1EAFt</span>
            <div class="hd-html-soon-note">C\xF4 Mai Hu\u1EF3nh \u0111ang bi\xEAn so\u1EA1n \u2014 s\u1EBD s\u1EDBm m\u1EDF t\u1EA1i \u0111\xE2y.</div>
          </div>
        </div>
      </article>
    `}function xt(){let t=document.getElementById("hd-html-viewer");return t||(t=document.createElement("dialog"),t.id="hd-html-viewer",t.className="hd-html-viewer",t.setAttribute("aria-labelledby","hd-viewer-title"),t.innerHTML=`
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
    `,document.body.appendChild(t),t)}function Rt(){const t=xt(),s=t.querySelector(".hd-viewer-shell"),e=t.querySelector("#hd-viewer-title"),i=t.querySelector("#hd-viewer-category"),n=t.querySelector("#hd-viewer-fullscreen"),a=t.querySelector("#hd-viewer-newtab"),p=t.querySelector("#hd-viewer-close"),d=t.querySelector("#hd-viewer-frame");let g=null,v=!1,l=null;function h(){if(!n)return;const f=!!document.fullscreenElement||t.classList.contains("is-expanded");n.textContent=f?"Thu g\u1ECDn":"To\xE0n m\xE0n h\xECnh"}function m(){l&&(window.clearTimeout(l),l=null),v=!1,t.classList.remove("is-open","is-closing","is-expanded"),d&&(d.src="about:blank"),document.fullscreenElement&&document.exitFullscreen&&document.exitFullscreen().catch(()=>{}),h(),g&&typeof g.focus=="function"&&g.focus(),g=null}function y(){!t.open||v||(dt()==="full"?(v=!0,t.classList.remove("is-open"),t.classList.add("is-closing"),l=window.setTimeout(()=>{t.open?t.close():m()},160)):t.close())}function S(f,H){const A=K(f&&f.file);if(!f||!A)return;typeof window.MS_MAI_TRACK_ITEM=="function"&&window.MS_MAI_TRACK_ITEM(f.id,f.title),l&&(window.clearTimeout(l),l=null),v=!1,g=H||null,e&&(e.textContent=f.title||""),i&&(i.textContent=f.categoryLabel||""),a&&(a.href=A);const T=t.querySelector("#hd-viewer-react-slot");T&&(T.innerHTML=G(f.id,{compact:!0})),d&&(d.title=f.title||"N\u1ED9i dung t\u01B0\u01A1ng t\xE1c HTML",d.src=A),t.classList.remove("is-closing","is-open"),t.open||t.showModal(),requestAnimationFrame(()=>{t.classList.add("is-open")}),h(),p?.focus()}return p?.addEventListener("click",y),n?.addEventListener("click",async()=>{try{document.fullscreenElement?(await document.exitFullscreen(),t.classList.remove("is-expanded")):s&&s.requestFullscreen?await s.requestFullscreen():t.classList.toggle("is-expanded")}catch{t.classList.toggle("is-expanded")}h()}),document.addEventListener("fullscreenchange",h),t.addEventListener("click",f=>{ht(f)||f.target===t&&y()}),t.addEventListener("close",m),{openViewer:S,closeViewer:y}}function ht(t){const s=t.target.closest("[data-react-pick]");if(s){t.preventDefault(),t.stopPropagation();const n=s.getAttribute("data-react-item")||"",a=s.getAttribute("data-react-pick")||"";return n&&a&&at(n,a),!0}const e=t.target.closest("[data-react-open-picker]");if(e){t.preventDefault(),t.stopPropagation();const n=e.closest(".hd-react-wrap");if(n){const a=!n.classList.contains("is-picker-open");D(n),n.classList.toggle("is-picker-open",a)}return!0}const i=t.target.closest("[data-react-toggle]");if(i){t.preventDefault(),t.stopPropagation();const n=i.getAttribute("data-react-toggle")||"";if(n){const a=_[n]||"";at(n,a?"":"like")}return!0}return!1}async function It(){try{const t=Q(!1),s=t?`?reactorId=${encodeURIComponent(t)}`:"",e={},i=Z();i&&(e.Authorization=`Bearer ${i}`);const n=await fetch(`/api/public/html-library${s}`,{cache:"no-store",headers:e,credentials:"same-origin"});if(!n.ok)return null;const a=await n.json();if(a&&a.ok===!0&&Array.isArray(a.items))return{items:a.items,categories:Array.isArray(a.categories)?a.categories:null,reactions:a.reactions&&typeof a.reactions=="object"?a.reactions:{},myReactions:a.myReactions&&typeof a.myReactions=="object"?a.myReactions:{}}}catch{}return null}function gt(){const t=document.querySelectorAll("[data-html-hub]");if(!t.length)return;const s=It(),e=Rt(),i=[];function n(a=null){document.querySelectorAll(".hd-cat-picker.is-open").forEach(p=>{if(p===a)return;p.classList.remove("is-open");const d=p.closest("[data-html-hub]");if(d)d.querySelectorAll("[data-cat-picker-toggle], [data-cat-picker-mobile-toggle]").forEach(g=>g.setAttribute("aria-expanded","false"));else{const g=p.querySelector("[data-cat-picker-toggle]");g&&g.setAttribute("aria-expanded","false")}})}t.forEach((a,p)=>{const d=a.dataset.hubMode||"home",g=d==="full",v=d==="full"?12:8;let l="all",h="",m=v,y=Mt();const S=`hd-hub-search-${p+1}`;a.classList.add("hd-html-hub"),a.innerHTML=`
        <div class="hd-hub-toolbar">
          <div class="hd-hub-toolbar-top">
            ${g?`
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
      `;const f=a.querySelector("[data-topic-slot]"),H=a.querySelector(".hd-hub-filters"),A=a.querySelector("[data-hub-meta]"),T=a.querySelector("[data-hub-grid]"),C=a.querySelector("[data-hub-more-wrap]"),Ht=a.querySelector(".hd-hub-search"),O=a.querySelector(`#${S}`),W=a.querySelector(".hd-hub-view-toggle"),Ot=5,pt=(r,o)=>r.label.localeCompare(o.label,"vi",{sensitivity:"base",numeric:!0}),qt=(r,o)=>o.count-r.count||pt(r,o),ft='<svg class="hd-cat-trigger-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>';function Bt(r){y=r==="list"?"list":"grid",T.classList.toggle("is-view-grid",y==="grid"),T.classList.toggle("is-view-list",y==="list"),W&&W.querySelectorAll("[data-hub-view]").forEach(o=>{const c=o.dataset.hubView===y;o.classList.toggle("is-active",c),o.setAttribute("aria-pressed",String(c))})}function jt(){const r=I.map(c=>({key:c.id,label:c.label,count:L.filter(b=>lt(b,c.id)).length}));return(L.length===0?r:r.filter(c=>c.count>0||c.key===l)).sort(pt)}function Ft(){return L.filter(r=>lt(r,l)&&Ct(r,h))}function Dt(r){if(!A)return;if(L.length===0){A.textContent="";return}const o=I.find(M=>M.id===l),c=l==="all"?"T\u1EA5t c\u1EA3":o?o.label:l,b=h.trim();b?A.textContent=l==="all"?`${r} t\xE0i li\u1EC7u \xB7 "${b}"`:`${r} t\xE0i li\u1EC7u \xB7 ${c} \xB7 "${b}"`:A.textContent=`${r} t\xE0i li\u1EC7u \xB7 ${c}`}function bt(r){const o=B(r).trim(),c=f.querySelector(".hd-cat-list");if(!c)return;let b=0;c.querySelectorAll(".hd-cat-option").forEach(w=>{const $=B(w.getAttribute("data-cat-label")||w.textContent||""),E=!o||$.includes(o);w.hidden=!E,E&&(b+=1)});const M=c.querySelector(".hd-cat-empty");M&&(M.hidden=b>0)}function mt(r){r.stopPropagation();const o=f.querySelector(".hd-cat-picker");if(!o)return;const c=!o.classList.contains("is-open");if(n(c?o:null),o.classList.toggle("is-open",c),a.querySelectorAll("[data-cat-picker-toggle], [data-cat-picker-mobile-toggle]").forEach(b=>b.setAttribute("aria-expanded",String(c))),c){const b=o.querySelector(".hd-cat-search-input");b&&(b.value="",bt(""),setTimeout(()=>b.focus(),20))}}function q(){const r=jt();new Set(["all",...r.map(k=>k.key)]).has(l)||(l="all");const c=L.length,b=r.slice().sort(qt).slice(0,Ot),M=new Set(b.map(k=>k.key)),w=r.find(k=>k.key===l)||null,$=!!(w&&!M.has(w.key));if(r.length===0){f.innerHTML="",H.innerHTML=`
            <button type="button" class="hd-hub-filter-btn${l==="all"?" is-active":""}" data-filter="all" aria-pressed="${l==="all"?"true":"false"}">
              <span>T\u1EA5t c\u1EA3</span>
              <span class="hd-hub-count">${c}</span>
            </button>
          `;return}const E=$?w.label:`T\u1EA5t c\u1EA3 ch\u1EE7 \u0111\u1EC1 (${r.length})`,z=$?w.label:`Ch\u1EE7 \u0111\u1EC1 (${r.length})`,vt=$?`<span class="hd-hub-count">${w.count}</span>`:"",zt=[{key:"all",label:"T\u1EA5t c\u1EA3 ch\u1EE7 \u0111\u1EC1",count:c},...r];f.innerHTML=`
          <div class="hd-cat-picker">
            <button
              type="button"
              class="hd-cat-trigger hd-hub-topic-trigger${$?" is-active":""}"
              data-cat-picker-toggle
              aria-haspopup="listbox"
              aria-expanded="false"
            >
              ${ft}
              <span class="hd-cat-trigger-label">
                <span class="hd-cat-trigger-desktop">${u(E)}</span>
                <span class="hd-cat-trigger-mobile">${u(z)}</span>
              </span>
              ${vt}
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
                ${zt.map(k=>{const j=k.key===l;return`
                      <button
                        type="button"
                        role="option"
                        class="hd-cat-option${j?" is-active":""}"
                        data-filter="${u(k.key)}"
                        data-cat-label="${u(k.label)}"
                        aria-selected="${j?"true":"false"}"
                      >
                        <span class="hd-cat-opt-text">${u(k.label)}</span>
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
            ${ft}
            <span class="hd-cat-trigger-label">${u(z)}</span>
            ${vt}
            <span class="hd-cat-trigger-caret" aria-hidden="true">\u25BE</span>
          </button>
          <button type="button" class="hd-hub-filter-btn${l==="all"?" is-active":""}" data-filter="all" aria-pressed="${l==="all"?"true":"false"}">
            <span>T\u1EA5t c\u1EA3</span>
            <span class="hd-hub-count">${c}</span>
          </button>
          ${b.map(k=>{const j=k.key===l;return`
                <button type="button" class="hd-hub-filter-btn${j?" is-active":""}" data-filter="${u(k.key)}" aria-pressed="${j?"true":"false"}">
                  <span>${u(k.label)}</span>
                  <span class="hd-hub-count">${k.count}</span>
                </button>
              `}).join("")}
        `}function Vt(){q()}function R(r=!1,o=0){const c=Ft();if(Dt(c.length),L.length===0){T.innerHTML=`
            <div class="hd-hub-empty hd-card-enter">
              <p><strong>Kho T\xE0i li\u1EC7u &amp; Tr\xF2 ch\u01A1i hi\u1EC7n \u0111ang tr\u1ED1ng.</strong><br>C\xE1c t\xE0i li\u1EC7u v\xE0 tr\xF2 ch\u01A1i t\u01B0\u01A1ng t\xE1c m\u1EDBi C\xF4 Mai Hu\u1EF3nh \u0111\u0103ng t\u1EA3i s\u1EBD hi\u1EC3n th\u1ECB t\u1EF1 \u0111\u1ED9ng ngay t\u1EA1i \u0111\xE2y.</p>
            </div>
          `,C&&(C.innerHTML="",C.hidden=!0);return}if(!c.length){T.innerHTML=`
            <div class="hd-hub-empty hd-card-enter">
              <p>Ch\u01B0a t\xECm th\u1EA5y m\u1EE5c ph\xF9 h\u1EE3p v\u1EDBi t\u1EEB kh\xF3a c\u1EE7a b\u1EA1n.</p>
              <button type="button" class="hd-hub-filter-btn is-active" data-reset-hub>Xem t\u1EA5t c\u1EA3 m\u1EE5c</button>
            </div>
          `,C&&(C.innerHTML="",C.hidden=!0);return}const b=c.slice(0,m);T.innerHTML=b.map((M,w)=>{const $=r&&w>=o,E=$?w-o:w;return _t(M,E,$)}).join(""),C&&(c.length-b.length>0?(C.hidden=!1,C.innerHTML=`
              <button type="button" class="hd-hub-load-more" data-hub-load-more>
                Xem th\xEAm t\xE0i li\u1EC7u
              </button>
            `):(C.innerHTML="",C.hidden=!0)),typeof window.hdObserveMotion=="function"&&window.hdObserveMotion(T)}f.addEventListener("click",r=>{if(r.target.closest("[data-cat-picker-toggle]")){mt(r);return}const o=r.target.closest(".hd-cat-option");o&&(l=o.dataset.filter||"all",m=v,n(),q(),R(!0))}),f.addEventListener("input",r=>{const o=r.target.closest(".hd-cat-search-input");o&&bt(o.value)}),H.addEventListener("click",r=>{if(r.target.closest("[data-cat-picker-mobile-toggle]")){mt(r);return}const o=r.target.closest(".hd-hub-filter-btn");o&&(l=o.dataset.filter||"all",m=v,n(),q(),R(!0))}),W?.addEventListener("click",r=>{const o=r.target.closest("[data-hub-view]");if(!o)return;const c=o.dataset.hubView==="list"?"list":"grid";At(c),i.forEach(b=>b.syncViewMode(c))}),O?.addEventListener("input",()=>{h=O.value,m=v,R(!0)}),Ht?.addEventListener("submit",r=>{r.preventDefault(),O&&(h=O.value,m=v,R(!0),O.focus())}),C?.addEventListener("click",r=>{if(!r.target.closest("[data-hub-load-more]"))return;const c=m;m+=v,R(!0,c)}),T.addEventListener("click",r=>{if(ht(r))return;if(r.target.closest("[data-reset-hub]")){l="all",h="",m=v,O&&(O.value=""),n(),q(),R(!0);return}const c=r.target.closest("[data-open-html-newtab]");if(c){const $=c.dataset.openHtmlNewtab,E=L.find(z=>z.id===$);E&&typeof window.MS_MAI_TRACK_ITEM=="function"&&window.MS_MAI_TRACK_ITEM(E.id,E.title);return}const b=r.target.closest("[data-open-html]");if(!b)return;const M=b.dataset.openHtml,w=L.find($=>$.id===M);w&&e.openViewer(w,b)}),q(),R(!1),i.push({renderFilters:q,updateCounts:Vt,renderGrid:R,syncViewMode:Bt})}),document.addEventListener("click",a=>{a.target.closest(".hd-react-wrap")||D(),!a.target.closest(".hd-cat-picker")&&!a.target.closest("[data-cat-picker-mobile-toggle]")&&n()}),document.addEventListener("keydown",a=>{a.key==="Escape"&&(D(),n())}),s.then(a=>{if(!a)return;F=a.reactions||Object.create(null),_=a.myReactions||Object.create(null);const p=rt(a.categories),d=it(p),g=Tt(a.items,d),v=rt(a.categories,g),l=JSON.stringify(g)!==JSON.stringify(L),h=JSON.stringify(v)!==JSON.stringify(I);L=g,I=v,window.HTML_LIBRARY_ITEMS=L,window.HTML_LIBRARY_CATEGORIES=I,!(!l&&!h)&&i.forEach(({renderFilters:m,updateCounts:y,renderGrid:S})=>{h?m():y(),S(l)})})}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",gt):gt()})();
