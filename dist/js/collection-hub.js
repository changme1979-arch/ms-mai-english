(()=>{"use strict";const I=[{id:"dong-ho-co",label:"\u0110\u1ED3ng h\u1ED3 c\u1ED5",count:0}],f=[{key:"like",icon:"/assets/reactions/thich.svg",label:"Th\xEDch"},{key:"love",icon:"/assets/reactions/yeu-thich.svg",label:"Y\xEAu th\xEDch"},{key:"haha",icon:"/assets/reactions/haha.svg",label:"Haha"},{key:"wow",icon:"/assets/reactions/wow.svg",label:"Wow"},{key:"sad",icon:"/assets/reactions/buon.svg",label:"Bu\u1ED3n"},{key:"angry",icon:"/assets/reactions/phan-no.svg",label:"Ph\u1EABn n\u1ED9"},{key:"dislike",icon:"/assets/reactions/khong-thich.svg",label:"Kh\xF4ng th\xEDch"}];function w(t,a=20){const e=t&&t.icon?t.icon:"/assets/reactions/thich.svg",c=t&&t.label?t.label:"";return`<img class="hd-react-icon" src="${e}" alt="${l(c)}" width="${a}" height="${a}" decoding="async">`}const q=new Map(f.map(t=>[t.key,t])),T="ms_mai_reactor_id_v1";let m=[],x=I.map(t=>({...t})),v=Object.create(null),y=Object.create(null);const o={category:"all",query:"",menuOpen:!1,catSearch:"",loading:!0,error:"",modalItemId:"",modalPhotoIdx:0};function l(t){return String(t||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function k(t){return String(t||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d").trim()}function L(){for(const t of[window.sessionStorage,window.localStorage])try{if(!t)continue;const a=t.getItem("ms_mai_session_v2");if(!a)continue;const e=JSON.parse(a);if(e&&typeof e.sessionToken=="string"&&e.sessionToken.trim())return e.sessionToken.trim()}catch{}return""}function O(t=!1){try{const a=window.localStorage?window.localStorage.getItem(T):"";if(a&&/^[a-zA-Z0-9_-]{8,64}$/.test(a))return a;if(t&&window.localStorage){const e=`r_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,10)}`;return window.localStorage.setItem(T,e),e}}catch{}return""}function j(){const t={total:0};for(const a of f)t[a.key]=0;return t}function B(t){const a=v[t],e=j();if(!a||typeof a!="object")return e;let c=0;for(const s of f){const n=Math.max(0,Number(a[s.key]||0)|0);e[s.key]=n,c+=n}return e.total=c,e}function S(t,{compact:a=!1}={}){const e=l(t),c=y[t]||"",s=c?q.get(c):null,n=B(t),u=f.filter(i=>n[i.key]>0).sort((i,b)=>n[b.key]-n[i.key]).slice(0,3),r=f.filter(i=>n[i.key]>0).map(i=>`${i.label}: ${n[i.key]}`).join(" \xB7 "),d=s?` is-reacted is-react-${s.key}`:"",p=w(s||f[0],18),h=s?s.label:"Th\xEDch";return`
      <div class="hd-react-bar${a?" is-compact":""}" data-col-react-bar="${e}">
        <div class="hd-react-wrap">
          <div class="hd-react-pill-group">
            <button
              type="button"
              class="hd-react-main-btn${d}"
              data-col-react-toggle="${e}"
              aria-pressed="${s?"true":"false"}"
              title="${s?`B\u1ECF c\u1EA3m x\xFAc (${l(h)})`:"Th\xEDch hi\u1EC7n v\u1EADt n\xE0y"}"
            >
              <span class="hd-react-btn-emoji" aria-hidden="true">${p}</span>
              <span class="hd-react-btn-text">${l(h)}</span>
            </button>
            <button
              type="button"
              class="hd-react-more-btn${d}"
              data-col-react-open="${e}"
              aria-label="Ch\u1ECDn bi\u1EC3u t\u01B0\u1EE3ng c\u1EA3m x\xFAc"
              title="Ch\u1ECDn bi\u1EC3u t\u01B0\u1EE3ng c\u1EA3m x\xFAc"
            >
              <span aria-hidden="true">\u25BE</span>
            </button>
          </div>
          <div class="hd-react-dock" role="menu" aria-label="Bi\u1EC3u t\u01B0\u1EE3ng c\u1EA3m x\xFAc">
            ${f.map(i=>{const b=c===i.key;return`
                <button
                  type="button"
                  role="menuitem"
                  class="hd-react-emoji-btn${b?" is-active":""}"
                  data-col-react-pick="${i.key}"
                  data-col-react-item="${e}"
                  data-label="${l(i.label)}"
                  aria-label="${l(i.label)}"
                  aria-pressed="${b?"true":"false"}"
                >
                  <span aria-hidden="true">${w(i,28)}</span>
                </button>
              `}).join("")}
          </div>
        </div>
        ${n.total>0?`
              <div class="hd-react-summary" title="${l(r)}">
                <span class="hd-react-stack" aria-hidden="true">
                  ${u.map(i=>`<span class="hd-react-stack-dot">${w(i,20)}</span>`).join("")}
                </span>
                <span class="hd-react-total">${n.total}</span>
              </div>
            `:'<div class="hd-react-summary is-empty"></div>'}
      </div>
    `}function A(t=null){document.querySelectorAll(".hd-react-wrap.is-picker-open").forEach(a=>{a!==t&&a.classList.remove("is-picker-open")})}function C(t,a=!1){t&&document.querySelectorAll("[data-col-react-bar]").forEach(e=>{if(e.getAttribute("data-col-react-bar")!==t)return;const c=e.classList.contains("is-compact"),s=document.createElement("div");s.innerHTML=S(t,{compact:c});const n=s.firstElementChild;n&&(a&&n.classList.add("is-pop"),e.replaceWith(n))})}async function R(t,a=null){if(!t)return;const e=y[t]||"",c={...B(t)},s=a?e===a?"":a:e?"":"like",n={...c};e&&n[e]>0&&(n[e]-=1,n.total=Math.max(0,n.total-1)),s&&(n[s]=(n[s]||0)+1,n.total+=1),y[t]=s,v[t]=n,A(),C(t,!0);try{const u=O(!0),r=L(),d={"Content-Type":"application/json"};r&&(d.Authorization=`Bearer ${r}`);const p=await fetch("/api/public/reactions",{method:"POST",headers:d,body:JSON.stringify({itemId:t,reaction:s,reactorId:u})}),h=await p.json().catch(()=>null);if(p.ok&&h&&h.ok){y[t]=h.myReaction||"",v[t]=h.counts||j(),C(t,!1);return}}catch{}y[t]=e,v[t]=c,C(t,!1)}function M(t){const a=String(t||"").trim();return/^\/?(uploads|assets)\/[a-zA-Z0-9._/-]+\.(?:png|jpe?g|webp|gif|svg)$/i.test(a)?a.startsWith("/")?a:`/${a}`:""}function _(t){if(!t||typeof t!="object")return[];const a=Array.isArray(t.images)?t.images:[],e=[];for(const s of a){const n=M(s);n&&!e.includes(n)&&e.push(n)}const c=M(t.cover);return e.length===0&&c&&e.push(c),e}function D(){const t=k(o.query);return m.filter(a=>o.category!=="all"&&a.category!==o.category?!1:t?k([a.title,a.categoryLabel,a.origin,a.era,a.material,a.summary,a.story].join(" ")).includes(t):!0)}function H(t){const a=String(t||"").trim();return a?a.split(/\r?\n\s*\r?\n/).map(c=>c.trim()).filter(Boolean).map(c=>`<p>${l(c).replace(/\r?\n/g,"<br>")}</p>`).join(""):'<p class="col-story-empty">C\xF4 Mai Hu\u1EF3nh s\u1EBD ti\u1EBFp t\u1EE5c b\u1ED5 sung th\xEAm chi ti\u1EBFt c\xE2u chuy\u1EC7n c\u1EE7a hi\u1EC7n v\u1EADt n\xE0y.</p>'}function N(){const t=m.length,a=[...x].sort((r,d)=>String(r.label||"").localeCompare(String(d.label||""),"vi",{sensitivity:"base"})),e=o.category==="all"?null:a.find(r=>r.id===o.category)||null,c=e?`${e.label} (${e.count||0})`:`T\u1EA5t c\u1EA3 ch\u1EE7 \u0111\u1EC1 (${a.length})`,s=k(o.catSearch),n=s?a.filter(r=>k(r.label).includes(s)):a,u=a.slice(0,3);return`
      <div class="hd-hub-filters is-compact-bar">
        <button
          type="button"
          class="hd-filter-pill${o.category==="all"?" is-active":""}"
          data-col-cat="all"
        >
          <span>T\u1EA5t c\u1EA3</span>
          <span class="hd-filter-count">${t}</span>
        </button>

        <div class="hd-cat-dropdown${o.menuOpen?" is-open":""}">
          <button
            type="button"
            class="hd-cat-trigger${o.category!=="all"?" is-active":""}"
            data-col-cat-toggle
            aria-expanded="${o.menuOpen?"true":"false"}"
          >
            <span aria-hidden="true">\u{1F570}\uFE0F</span>
            <span class="hd-cat-trigger-label">${l(c)}</span>
            <span class="hd-cat-caret" aria-hidden="true">\u25BE</span>
          </button>
          <div class="hd-cat-menu" ${o.menuOpen?"":"hidden"}>
            <input
              type="search"
              class="hd-cat-search"
              placeholder="T\xECm ch\u1EE7 \u0111\u1EC1 s\u01B0u t\u1EADp..."
              value="${l(o.catSearch)}"
              data-col-cat-search
              aria-label="T\xECm ch\u1EE7 \u0111\u1EC1 s\u01B0u t\u1EADp"
            />
            <div class="hd-cat-list">
              <button
                type="button"
                class="hd-cat-option${o.category==="all"?" is-active":""}"
                data-col-cat="all"
              >
                <span class="hd-cat-option-name">T\u1EA5t c\u1EA3 ch\u1EE7 \u0111\u1EC1</span>
                <span class="hd-cat-option-count">${t}</span>
              </button>
              ${n.length>0?n.map(r=>`
                          <button
                            type="button"
                            class="hd-cat-option${o.category===r.id?" is-active":""}"
                            data-col-cat="${l(r.id)}"
                          >
                            <span class="hd-cat-option-name">${l(r.label)}</span>
                            <span class="hd-cat-option-count">${r.count||0}</span>
                          </button>
                        `).join(""):'<div class="col-cat-empty">Kh\xF4ng t\xECm th\u1EA5y ch\u1EE7 \u0111\u1EC1 ph\xF9 h\u1EE3p</div>'}
            </div>
          </div>
        </div>

        <div class="hd-hub-quick-rail">
          ${u.map(r=>`
                <button
                  type="button"
                  class="hd-filter-pill${o.category===r.id?" is-active":""}"
                  data-col-cat="${l(r.id)}"
                >
                  <span>${l(r.label)}</span>
                  <span class="hd-filter-count">${r.count||0}</span>
                </button>
              `).join("")}
        </div>

        <label class="hd-hub-search">
          <svg class="hd-hub-search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
            <circle cx="11" cy="11" r="7"></circle>
            <path d="m20 20-3.5-3.5"></path>
          </svg>
          <input
            type="search"
            placeholder="T\xECm \u0111\u1ED3ng h\u1ED3 c\u1ED5, xu\u1EA5t x\u1EE9, ni\xEAn \u0111\u1EA1i..."
            value="${l(o.query)}"
            data-col-search
            aria-label="T\xECm ki\u1EBFm hi\u1EC7n v\u1EADt trong b\u1ED9 s\u01B0u t\u1EADp"
          />
        </label>
      </div>
    `}function z(t){const a=_(t),e=a[0]||"/assets/cover-speak-english.webp",c=[];t.origin&&c.push(`<span class="col-meta-chip">\u{1F30D} ${l(t.origin)}</span>`),t.era&&c.push(`<span class="col-meta-chip">\u23F3 ${l(t.era)}</span>`);const s=t.summary||(t.story?t.story.slice(0,140):"");return`
      <article class="col-card${t.featured?" is-featured":""}">
        <button
          type="button"
          class="col-card-media-btn"
          data-col-open="${l(t.id)}"
          aria-label="Xem \u1EA3nh v\xE0 ngu\u1ED3n g\u1ED1c ${l(t.title)}"
        >
          <img src="${l(e)}" alt="${l(t.title)}" class="col-card-img" loading="lazy" />
          <div class="col-card-badges">
            ${t.featured?'<span class="col-featured-pill">\u2605 T\xE2m \u0111\u1EAFc</span>':""}
            ${a.length>1?`<span class="col-photo-count-pill">\u{1F4F7} ${a.length} \u1EA3nh</span>`:""}
          </div>
        </button>

        <div class="col-card-body">
          <div class="col-card-kicker-row">
            <span class="hd-html-kicker">${l(t.categoryLabel||"B\u1ED9 s\u01B0u t\u1EADp")}</span>
            ${t.createdAt?`<span class="col-card-date">${l(t.createdAt.split(" ")[0])}</span>`:""}
          </div>

          <h3 class="col-card-title">
            <button type="button" class="col-card-title-btn" data-col-open="${l(t.id)}">${l(t.title)}</button>
          </h3>

          ${c.length>0?`<div class="col-card-meta-chips">${c.join("")}</div>`:""}

          ${s?`<p class="col-card-summary">${l(s)}</p>`:""}

          <div class="col-card-footer">
            ${S(t.id,{compact:!0})}
            <button type="button" class="col-open-btn" data-col-open="${l(t.id)}">
              <span>Xem ngu\u1ED3n g\u1ED1c</span>
              <span aria-hidden="true">\u2192</span>
            </button>
          </div>
        </div>
      </article>
    `}function g(t=null){const a=document.querySelector("[data-collection-hub]");if(!a)return;let e="";if(o.loading)e=`
        <div class="col-state-card">
          <div class="col-spinner" aria-hidden="true"></div>
          <strong>\u0110ang m\u1EDF ph\xF2ng tr\u01B0ng b\xE0y B\u1ED9 s\u01B0u t\u1EADp \u01B0a th\xEDch...</strong>
          <p>Vui l\xF2ng ch\u1EDD trong gi\xE2y l\xE1t.</p>
        </div>
      `;else if(o.error)e=`
        <div class="col-state-card">
          <strong>Ch\u01B0a t\u1EA3i \u0111\u01B0\u1EE3c d\u1EEF li\u1EC7u b\u1ED9 s\u01B0u t\u1EADp</strong>
          <p>${l(o.error)}</p>
          <button type="button" class="col-open-btn" data-col-reload>Th\u1EED t\u1EA3i l\u1EA1i</button>
        </div>
      `;else{const c=D();e=`
        ${N()}
        ${c.length>0?`<div class="col-grid">${c.map(z).join("")}</div>`:`
              <div class="col-state-card">
                <div class="col-empty-icon" aria-hidden="true">\u{1F570}\uFE0F</div>
                <strong>${m.length===0?"Ph\xF2ng tr\u01B0ng b\xE0y \u0111ang chu\u1EA9n b\u1ECB \u0111\xF3n nh\u1EEFng m\xF3n \u0111\u1ED3 \u0111\u1EA7u ti\xEAn":"Kh\xF4ng c\xF3 hi\u1EC7n v\u1EADt ph\xF9 h\u1EE3p v\u1EDBi b\u1ED9 l\u1ECDc"}</strong>
                <p>${m.length===0?"C\xF4 Mai Hu\u1EF3nh s\u1EBD s\u1EDBm \u0111\u0103ng \u1EA3nh \u0111\u1ED3ng h\u1ED3 c\u1ED5 v\xE0 c\xE1c k\u1EF7 v\u1EADt \u01B0a th\xEDch k\xE8m c\xE2u chuy\u1EC7n ngu\u1ED3n g\u1ED1c t\u1EA1i \u0111\xE2y.":'B\u1EA1n th\u1EED \u0111\u1ED5i t\u1EEB kh\xF3a t\xECm ki\u1EBFm ho\u1EB7c ch\u1ECDn "T\u1EA5t c\u1EA3" \u0111\u1EC3 xem to\xE0n b\u1ED9 b\u1ED9 s\u01B0u t\u1EADp nh\xE9.'}</p>
                ${m.length>0&&(o.category!=="all"||o.query)?'<button type="button" class="col-open-btn" data-col-reset-filter>Xem t\u1EA5t c\u1EA3 b\u1ED9 s\u01B0u t\u1EADp</button>':""}
              </div>
            `}
      `}if(a.innerHTML=e,t==="search"){const c=a.querySelector("[data-col-search]");if(c){c.focus();const s=c.value.length;try{c.setSelectionRange(s,s)}catch{}}}else if(t==="cat-search"){const c=a.querySelector("[data-col-cat-search]");if(c){c.focus();const s=c.value.length;try{c.setSelectionRange(s,s)}catch{}}}}function $(){const t=document.getElementById("col-detail-modal"),a=document.getElementById("col-modal-body");if(!t||!a)return;const e=m.find(d=>d.id===o.modalItemId);if(!e)return;const c=_(e),s=c.length,n=s>0?(o.modalPhotoIdx%s+s)%s:0;o.modalPhotoIdx=n;const u=c[n]||"/assets/cover-speak-english.webp",r=[{label:"Ch\u1EE7 \u0111\u1EC1",value:e.categoryLabel||"B\u1ED9 s\u01B0u t\u1EADp"},{label:"Xu\u1EA5t x\u1EE9",value:e.origin},{label:"Ni\xEAn \u0111\u1EA1i",value:e.era},{label:"Ch\u1EA5t li\u1EC7u / \u0110\u1EB7c \u0111i\u1EC3m",value:e.material},{label:"Ng\xE0y \u0111\u0103ng",value:e.createdAt?e.createdAt.split(" ")[0]:""}].filter(d=>d.value);a.innerHTML=`
      <header class="col-modal-header">
        <div class="col-modal-heading">
          <div class="col-modal-tags">
            <span class="hd-html-kicker">${l(e.categoryLabel||"B\u1ED9 s\u01B0u t\u1EADp")}</span>
            ${e.featured?'<span class="col-featured-pill is-inline">\u2605 Hi\u1EC7n v\u1EADt t\xE2m \u0111\u1EAFc</span>':""}
          </div>
          <h2 id="col-modal-title">${l(e.title)}</h2>
        </div>
        <button type="button" class="hd-viewer-btn hd-viewer-btn--close" data-col-modal-close aria-label="\u0110\xF3ng c\u1EEDa s\u1ED5">\u0110\xF3ng \xD7</button>
      </header>

      <div class="col-modal-grid">
        <div class="col-modal-gallery">
          <div class="col-gallery-stage">
            <img src="${l(u)}" alt="${l(e.title)}" class="col-gallery-main-img" />
            ${s>1?`
                  <button type="button" class="col-gallery-nav is-prev" data-col-photo-step="-1" aria-label="\u1EA2nh tr\u01B0\u1EDBc">\u2039</button>
                  <button type="button" class="col-gallery-nav is-next" data-col-photo-step="1" aria-label="\u1EA2nh ti\u1EBFp theo">\u203A</button>
                  <div class="col-gallery-counter">${n+1} / ${s}</div>
                `:""}
            <a href="${l(u)}" target="_blank" rel="noopener" class="col-gallery-zoom-link" title="M\u1EDF \u1EA3nh g\u1ED1c k\xEDch th\u01B0\u1EDBc l\u1EDBn">Ph\xF3ng to \u2197</a>
          </div>
          ${s>1?`
                <div class="col-gallery-thumbs" role="list" aria-label="C\xE1c g\xF3c \u1EA3nh kh\xE1c">
                  ${c.map((d,p)=>`
                        <button
                          type="button"
                          class="col-gallery-thumb${p===n?" is-active":""}"
                          data-col-photo-idx="${p}"
                          aria-label="Xem \u1EA3nh ${p+1}"
                        >
                          <img src="${l(d)}" alt="" loading="lazy" />
                        </button>
                      `).join("")}
                </div>
              `:""}
        </div>

        <div class="col-modal-story-col">
          ${r.length>0?`
                <div class="col-specs-card">
                  <div class="col-specs-heading">H\u1ED3 s\u01A1 hi\u1EC7n v\u1EADt</div>
                  <dl class="col-specs-list">
                    ${r.map(d=>`
                          <div class="col-spec-row">
                            <dt>${l(d.label)}</dt>
                            <dd>${l(d.value)}</dd>
                          </div>
                        `).join("")}
                  </dl>
                </div>
              `:""}

          ${e.summary?`<p class="col-modal-lead">${l(e.summary)}</p>`:""}

          <div class="col-story-box">
            <h3 class="col-story-heading">C\xE2u chuy\u1EC7n &amp; Ngu\u1ED3n g\u1ED1c</h3>
            <div class="col-story-prose">${H(e.story)}</div>
          </div>

          <div class="col-modal-reactions">
            <span class="col-modal-react-label">C\u1EA3m ngh\u0129 c\u1EE7a b\u1EA1n v\u1EC1 hi\u1EC7n v\u1EADt n\xE0y:</span>
            ${S(e.id,{compact:!1})}
          </div>
        </div>
      </div>
    `}function X(t){const a=m.find(c=>c.id===t),e=document.getElementById("col-detail-modal");if(!(!a||!e)){o.modalItemId=a.id,o.modalPhotoIdx=0,$();try{!e.open&&typeof e.showModal=="function"?e.showModal():e.setAttribute("open",""),document.documentElement.classList.add("is-modal-open")}catch{e.setAttribute("open","")}}}function E(){const t=document.getElementById("col-detail-modal");if(o.modalItemId="",document.documentElement.classList.remove("is-modal-open"),!!t)try{t.open&&typeof t.close=="function"?t.close():t.removeAttribute("open")}catch{t.removeAttribute("open")}}async function P(){o.loading=!0,o.error="",g();try{const t=O(!1),a=t?`?reactorId=${encodeURIComponent(t)}`:"",e=L(),c=e?{Authorization:`Bearer ${e}`}:{},s=await fetch(`/api/public/collections${a}`,{headers:c,cache:"no-store"}),n=await s.json().catch(()=>null);if(!s.ok||!n||!n.ok)throw new Error(n?.error||"Kh\xF4ng th\u1EC3 t\u1EA3i danh s\xE1ch b\u1ED9 s\u01B0u t\u1EADp.");x=Array.isArray(n.categories)&&n.categories.length?n.categories:I.map(u=>({...u})),m=Array.isArray(n.items)?n.items:[],v=n.reactions&&typeof n.reactions=="object"?n.reactions:Object.create(null),y=n.myReactions&&typeof n.myReactions=="object"?n.myReactions:Object.create(null),o.loading=!1,o.error=""}catch(t){o.loading=!1,o.error=t?.message||"L\u1ED7i k\u1EBFt n\u1ED1i m\xE1y ch\u1EE7."}g()}function K(){document.addEventListener("click",a=>{const e=a.target;if(!(e instanceof Element))return;const c=e.closest("[data-col-react-pick]");if(c){a.preventDefault(),a.stopPropagation();const i=c.getAttribute("data-col-react-pick"),b=c.getAttribute("data-col-react-item");R(b,i);return}const s=e.closest("[data-col-react-open]");if(s){a.preventDefault(),a.stopPropagation();const i=s.closest(".hd-react-wrap"),b=i&&i.classList.contains("is-picker-open");A(),i&&!b&&i.classList.add("is-picker-open");return}const n=e.closest("[data-col-react-toggle]");if(n){a.preventDefault(),a.stopPropagation(),R(n.getAttribute("data-col-react-toggle"),null);return}if(e.closest(".hd-react-wrap")||A(),e.closest("[data-col-cat-toggle]")){a.preventDefault(),o.menuOpen=!o.menuOpen,o.catSearch="",g(o.menuOpen?"cat-search":null);return}const u=e.closest("[data-col-cat]");if(u){a.preventDefault(),o.category=u.getAttribute("data-col-cat")||"all",o.menuOpen=!1,o.catSearch="",g();return}if(o.menuOpen&&!e.closest(".hd-cat-dropdown")){o.menuOpen=!1,g();return}if(e.closest("[data-col-reset-filter]")){a.preventDefault(),o.category="all",o.query="",o.menuOpen=!1,g();return}if(e.closest("[data-col-reload]")){a.preventDefault(),P();return}const r=e.closest("[data-col-open]");if(r){a.preventDefault(),X(r.getAttribute("data-col-open"));return}if(e.closest("[data-col-modal-close]")){a.preventDefault(),E();return}const d=e.closest("[data-col-photo-step]");if(d){a.preventDefault();const i=Number(d.getAttribute("data-col-photo-step"))||0;o.modalPhotoIdx+=i,$();return}const p=e.closest("[data-col-photo-idx]");if(p){a.preventDefault(),o.modalPhotoIdx=Number(p.getAttribute("data-col-photo-idx"))||0,$();return}const h=document.getElementById("col-detail-modal");h&&e===h&&E()}),document.addEventListener("input",a=>{const e=a.target;e instanceof HTMLInputElement&&(e.matches("[data-col-search]")?(o.query=e.value,g("search")):e.matches("[data-col-cat-search]")&&(o.catSearch=e.value,g("cat-search")))}),document.addEventListener("keydown",a=>{const e=document.getElementById("col-detail-modal");e&&e.open?a.key==="Escape"?E():a.key==="ArrowLeft"?(o.modalPhotoIdx-=1,$()):a.key==="ArrowRight"&&(o.modalPhotoIdx+=1,$()):a.key==="Escape"&&o.menuOpen&&(o.menuOpen=!1,g())});const t=document.getElementById("col-detail-modal");t&&t.addEventListener("close",()=>{o.modalItemId="",document.documentElement.classList.remove("is-modal-open")})}document.addEventListener("DOMContentLoaded",()=>{document.querySelector("[data-collection-hub]")&&(K(),P())})})();
