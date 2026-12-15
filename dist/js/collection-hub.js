(()=>{"use strict";const C=[{id:"dong-ho-co",label:"\u0110\u1ED3ng h\u1ED3 c\u1ED5",count:0}],b=[{key:"like",emoji:"\u{1F44D}",label:"Th\xEDch"},{key:"love",emoji:"\u2764\uFE0F",label:"Y\xEAu th\xEDch"},{key:"haha",emoji:"\u{1F602}",label:"Haha"},{key:"wow",emoji:"\u{1F62E}",label:"Wow"},{key:"sad",emoji:"\u{1F622}",label:"Bu\u1ED3n"},{key:"angry",emoji:"\u{1F621}",label:"Ph\u1EABn n\u1ED9"},{key:"dislike",emoji:"\u{1F44E}",label:"Kh\xF4ng th\xEDch"}],P=new Map(b.map(t=>[t.key,t])),E="ms_mai_reactor_id_v1";let g=[],T=C.map(t=>({...t})),v=Object.create(null),y=Object.create(null);const n={category:"all",query:"",menuOpen:!1,catSearch:"",loading:!0,error:"",modalItemId:"",modalPhotoIdx:0};function s(t){return String(t||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function k(t){return String(t||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d").trim()}function x(){for(const t of[window.sessionStorage,window.localStorage])try{if(!t)continue;const a=t.getItem("ms_mai_session_v2");if(!a)continue;const e=JSON.parse(a);if(e&&typeof e.sessionToken=="string"&&e.sessionToken.trim())return e.sessionToken.trim()}catch{}return""}function I(t=!1){try{const a=window.localStorage?window.localStorage.getItem(E):"";if(a&&/^[a-zA-Z0-9_-]{8,64}$/.test(a))return a;if(t&&window.localStorage){const e=`r_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,10)}`;return window.localStorage.setItem(E,e),e}}catch{}return""}function L(){const t={total:0};for(const a of b)t[a.key]=0;return t}function O(t){const a=v[t],e=L();if(!a||typeof a!="object")return e;let c=0;for(const l of b){const o=Math.max(0,Number(a[l.key]||0)|0);e[l.key]=o,c+=o}return e.total=c,e}function w(t,{compact:a=!1}={}){const e=s(t),c=y[t]||"",l=c?P.get(c):null,o=O(t),u=b.filter(i=>o[i.key]>0).sort((i,f)=>o[f.key]-o[i.key]).slice(0,3),r=b.filter(i=>o[i.key]>0).map(i=>`${i.label}: ${o[i.key]}`).join(" \xB7 "),d=l?` is-reacted is-react-${l.key}`:"",p=l?l.emoji:"\u{1F44D}",h=l?l.label:"Th\xEDch";return`
      <div class="hd-react-bar${a?" is-compact":""}" data-col-react-bar="${e}">
        <div class="hd-react-wrap">
          <div class="hd-react-pill-group">
            <button
              type="button"
              class="hd-react-main-btn${d}"
              data-col-react-toggle="${e}"
              aria-pressed="${l?"true":"false"}"
              title="${l?`B\u1ECF c\u1EA3m x\xFAc (${s(h)})`:"Th\xEDch hi\u1EC7n v\u1EADt n\xE0y"}"
            >
              <span class="hd-react-btn-emoji" aria-hidden="true">${p}</span>
              <span class="hd-react-btn-text">${s(h)}</span>
            </button>
            <button
              type="button"
              class="hd-react-more-btn${d}"
              data-col-react-open="${e}"
              aria-label="Ch\u1ECDn bi\u1EC3u t\u01B0\u1EE3ng c\u1EA3m x\xFAc"
              title="Ch\u1ECDn bi\u1EC3u t\u01B0\u1EE3ng c\u1EA3m x\xFAc (\u{1F44D} \u2764\uFE0F \u{1F602} \u{1F62E} \u{1F622} \u{1F621} \u{1F44E})"
            >
              <span aria-hidden="true">\u25BE</span>
            </button>
          </div>
          <div class="hd-react-dock" role="menu" aria-label="Bi\u1EC3u t\u01B0\u1EE3ng c\u1EA3m x\xFAc">
            ${b.map(i=>{const f=c===i.key;return`
                <button
                  type="button"
                  role="menuitem"
                  class="hd-react-emoji-btn${f?" is-active":""}"
                  data-col-react-pick="${i.key}"
                  data-col-react-item="${e}"
                  data-label="${s(i.label)}"
                  aria-label="${s(i.label)}"
                  aria-pressed="${f?"true":"false"}"
                >
                  <span aria-hidden="true">${i.emoji}</span>
                </button>
              `}).join("")}
          </div>
        </div>
        ${o.total>0?`
              <div class="hd-react-summary" title="${s(r)}">
                <span class="hd-react-stack" aria-hidden="true">
                  ${u.map(i=>`<span class="hd-react-stack-dot">${i.emoji}</span>`).join("")}
                </span>
                <span class="hd-react-total">${o.total}</span>
              </div>
            `:'<div class="hd-react-summary is-empty"></div>'}
      </div>
    `}function S(t=null){document.querySelectorAll(".hd-react-wrap.is-picker-open").forEach(a=>{a!==t&&a.classList.remove("is-picker-open")})}function j(t,a=!1){t&&document.querySelectorAll("[data-col-react-bar]").forEach(e=>{if(e.getAttribute("data-col-react-bar")!==t)return;const c=e.classList.contains("is-compact"),l=document.createElement("div");l.innerHTML=w(t,{compact:c});const o=l.firstElementChild;o&&(a&&o.classList.add("is-pop"),e.replaceWith(o))})}async function B(t,a=null){if(!t)return;const e=y[t]||"",c={...O(t)},l=a?e===a?"":a:e?"":"like",o={...c};e&&o[e]>0&&(o[e]-=1,o.total=Math.max(0,o.total-1)),l&&(o[l]=(o[l]||0)+1,o.total+=1),y[t]=l,v[t]=o,S(),j(t,!0);try{const u=I(!0),r=x(),d={"Content-Type":"application/json"};r&&(d.Authorization=`Bearer ${r}`);const p=await fetch("/api/public/reactions",{method:"POST",headers:d,body:JSON.stringify({itemId:t,reaction:l,reactorId:u})}),h=await p.json().catch(()=>null);if(p.ok&&h&&h.ok){y[t]=h.myReaction||"",v[t]=h.counts||L(),j(t,!1);return}}catch{}y[t]=e,v[t]=c,j(t,!1)}function M(t){const a=String(t||"").trim();return/^\/?(uploads|assets)\/[a-zA-Z0-9._/-]+\.(?:png|jpe?g|webp|gif|svg)$/i.test(a)?a.startsWith("/")?a:`/${a}`:""}function R(t){if(!t||typeof t!="object")return[];const a=Array.isArray(t.images)?t.images:[],e=[];for(const l of a){const o=M(l);o&&!e.includes(o)&&e.push(o)}const c=M(t.cover);return e.length===0&&c&&e.push(c),e}function q(){const t=k(n.query);return g.filter(a=>n.category!=="all"&&a.category!==n.category?!1:t?k([a.title,a.categoryLabel,a.origin,a.era,a.material,a.summary,a.story].join(" ")).includes(t):!0)}function D(t){const a=String(t||"").trim();return a?a.split(/\r?\n\s*\r?\n/).map(c=>c.trim()).filter(Boolean).map(c=>`<p>${s(c).replace(/\r?\n/g,"<br>")}</p>`).join(""):'<p class="col-story-empty">C\xF4 Mai Hu\u1EF3nh s\u1EBD ti\u1EBFp t\u1EE5c b\u1ED5 sung th\xEAm chi ti\u1EBFt c\xE2u chuy\u1EC7n c\u1EE7a hi\u1EC7n v\u1EADt n\xE0y.</p>'}function H(){const t=g.length,a=[...T].sort((r,d)=>String(r.label||"").localeCompare(String(d.label||""),"vi",{sensitivity:"base"})),e=n.category==="all"?null:a.find(r=>r.id===n.category)||null,c=e?`${e.label} (${e.count||0})`:`T\u1EA5t c\u1EA3 ch\u1EE7 \u0111\u1EC1 (${a.length})`,l=k(n.catSearch),o=l?a.filter(r=>k(r.label).includes(l)):a,u=a.slice(0,3);return`
      <div class="hd-hub-filters is-compact-bar">
        <button
          type="button"
          class="hd-filter-pill${n.category==="all"?" is-active":""}"
          data-col-cat="all"
        >
          <span>T\u1EA5t c\u1EA3</span>
          <span class="hd-filter-count">${t}</span>
        </button>

        <div class="hd-cat-dropdown${n.menuOpen?" is-open":""}">
          <button
            type="button"
            class="hd-cat-trigger${n.category!=="all"?" is-active":""}"
            data-col-cat-toggle
            aria-expanded="${n.menuOpen?"true":"false"}"
          >
            <span aria-hidden="true">\u{1F570}\uFE0F</span>
            <span class="hd-cat-trigger-label">${s(c)}</span>
            <span class="hd-cat-caret" aria-hidden="true">\u25BE</span>
          </button>
          <div class="hd-cat-menu" ${n.menuOpen?"":"hidden"}>
            <input
              type="search"
              class="hd-cat-search"
              placeholder="T\xECm ch\u1EE7 \u0111\u1EC1 s\u01B0u t\u1EADp..."
              value="${s(n.catSearch)}"
              data-col-cat-search
              aria-label="T\xECm ch\u1EE7 \u0111\u1EC1 s\u01B0u t\u1EADp"
            />
            <div class="hd-cat-list">
              <button
                type="button"
                class="hd-cat-option${n.category==="all"?" is-active":""}"
                data-col-cat="all"
              >
                <span class="hd-cat-option-name">T\u1EA5t c\u1EA3 ch\u1EE7 \u0111\u1EC1</span>
                <span class="hd-cat-option-count">${t}</span>
              </button>
              ${o.length>0?o.map(r=>`
                          <button
                            type="button"
                            class="hd-cat-option${n.category===r.id?" is-active":""}"
                            data-col-cat="${s(r.id)}"
                          >
                            <span class="hd-cat-option-name">${s(r.label)}</span>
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
                  class="hd-filter-pill${n.category===r.id?" is-active":""}"
                  data-col-cat="${s(r.id)}"
                >
                  <span>${s(r.label)}</span>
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
            value="${s(n.query)}"
            data-col-search
            aria-label="T\xECm ki\u1EBFm hi\u1EC7n v\u1EADt trong b\u1ED9 s\u01B0u t\u1EADp"
          />
        </label>
      </div>
    `}function N(t){const a=R(t),e=a[0]||"/assets/cover-speak-english.webp",c=[];t.origin&&c.push(`<span class="col-meta-chip">\u{1F30D} ${s(t.origin)}</span>`),t.era&&c.push(`<span class="col-meta-chip">\u23F3 ${s(t.era)}</span>`);const l=t.summary||(t.story?t.story.slice(0,140):"");return`
      <article class="col-card${t.featured?" is-featured":""}">
        <button
          type="button"
          class="col-card-media-btn"
          data-col-open="${s(t.id)}"
          aria-label="Xem \u1EA3nh v\xE0 ngu\u1ED3n g\u1ED1c ${s(t.title)}"
        >
          <img src="${s(e)}" alt="${s(t.title)}" class="col-card-img" loading="lazy" />
          <div class="col-card-badges">
            ${t.featured?'<span class="col-featured-pill">\u2605 T\xE2m \u0111\u1EAFc</span>':""}
            ${a.length>1?`<span class="col-photo-count-pill">\u{1F4F7} ${a.length} \u1EA3nh</span>`:""}
          </div>
        </button>

        <div class="col-card-body">
          <div class="col-card-kicker-row">
            <span class="hd-html-kicker">${s(t.categoryLabel||"B\u1ED9 s\u01B0u t\u1EADp")}</span>
            ${t.createdAt?`<span class="col-card-date">${s(t.createdAt.split(" ")[0])}</span>`:""}
          </div>

          <h3 class="col-card-title">
            <button type="button" class="col-card-title-btn" data-col-open="${s(t.id)}">${s(t.title)}</button>
          </h3>

          ${c.length>0?`<div class="col-card-meta-chips">${c.join("")}</div>`:""}

          ${l?`<p class="col-card-summary">${s(l)}</p>`:""}

          <div class="col-card-footer">
            ${w(t.id,{compact:!0})}
            <button type="button" class="col-open-btn" data-col-open="${s(t.id)}">
              <span>Xem ngu\u1ED3n g\u1ED1c</span>
              <span aria-hidden="true">\u2192</span>
            </button>
          </div>
        </div>
      </article>
    `}function m(t=null){const a=document.querySelector("[data-collection-hub]");if(!a)return;let e="";if(n.loading)e=`
        <div class="col-state-card">
          <div class="col-spinner" aria-hidden="true"></div>
          <strong>\u0110ang m\u1EDF ph\xF2ng tr\u01B0ng b\xE0y B\u1ED9 s\u01B0u t\u1EADp \u01B0a th\xEDch...</strong>
          <p>Vui l\xF2ng ch\u1EDD trong gi\xE2y l\xE1t.</p>
        </div>
      `;else if(n.error)e=`
        <div class="col-state-card">
          <strong>Ch\u01B0a t\u1EA3i \u0111\u01B0\u1EE3c d\u1EEF li\u1EC7u b\u1ED9 s\u01B0u t\u1EADp</strong>
          <p>${s(n.error)}</p>
          <button type="button" class="col-open-btn" data-col-reload>Th\u1EED t\u1EA3i l\u1EA1i</button>
        </div>
      `;else{const c=q();e=`
        ${H()}
        ${c.length>0?`<div class="col-grid">${c.map(N).join("")}</div>`:`
              <div class="col-state-card">
                <div class="col-empty-icon" aria-hidden="true">\u{1F570}\uFE0F</div>
                <strong>${g.length===0?"Ph\xF2ng tr\u01B0ng b\xE0y \u0111ang chu\u1EA9n b\u1ECB \u0111\xF3n nh\u1EEFng m\xF3n \u0111\u1ED3 \u0111\u1EA7u ti\xEAn":"Kh\xF4ng c\xF3 hi\u1EC7n v\u1EADt ph\xF9 h\u1EE3p v\u1EDBi b\u1ED9 l\u1ECDc"}</strong>
                <p>${g.length===0?"C\xF4 Mai Hu\u1EF3nh s\u1EBD s\u1EDBm \u0111\u0103ng \u1EA3nh \u0111\u1ED3ng h\u1ED3 c\u1ED5 v\xE0 c\xE1c k\u1EF7 v\u1EADt \u01B0a th\xEDch k\xE8m c\xE2u chuy\u1EC7n ngu\u1ED3n g\u1ED1c t\u1EA1i \u0111\xE2y.":'B\u1EA1n th\u1EED \u0111\u1ED5i t\u1EEB kh\xF3a t\xECm ki\u1EBFm ho\u1EB7c ch\u1ECDn "T\u1EA5t c\u1EA3" \u0111\u1EC3 xem to\xE0n b\u1ED9 b\u1ED9 s\u01B0u t\u1EADp nh\xE9.'}</p>
                ${g.length>0&&(n.category!=="all"||n.query)?'<button type="button" class="col-open-btn" data-col-reset-filter>Xem t\u1EA5t c\u1EA3 b\u1ED9 s\u01B0u t\u1EADp</button>':""}
              </div>
            `}
      `}if(a.innerHTML=e,t==="search"){const c=a.querySelector("[data-col-search]");if(c){c.focus();const l=c.value.length;try{c.setSelectionRange(l,l)}catch{}}}else if(t==="cat-search"){const c=a.querySelector("[data-col-cat-search]");if(c){c.focus();const l=c.value.length;try{c.setSelectionRange(l,l)}catch{}}}}function $(){const t=document.getElementById("col-detail-modal"),a=document.getElementById("col-modal-body");if(!t||!a)return;const e=g.find(d=>d.id===n.modalItemId);if(!e)return;const c=R(e),l=c.length,o=l>0?(n.modalPhotoIdx%l+l)%l:0;n.modalPhotoIdx=o;const u=c[o]||"/assets/cover-speak-english.webp",r=[{label:"Ch\u1EE7 \u0111\u1EC1",value:e.categoryLabel||"B\u1ED9 s\u01B0u t\u1EADp"},{label:"Xu\u1EA5t x\u1EE9",value:e.origin},{label:"Ni\xEAn \u0111\u1EA1i",value:e.era},{label:"Ch\u1EA5t li\u1EC7u / \u0110\u1EB7c \u0111i\u1EC3m",value:e.material},{label:"Ng\xE0y \u0111\u0103ng",value:e.createdAt?e.createdAt.split(" ")[0]:""}].filter(d=>d.value);a.innerHTML=`
      <header class="col-modal-header">
        <div class="col-modal-heading">
          <div class="col-modal-tags">
            <span class="hd-html-kicker">${s(e.categoryLabel||"B\u1ED9 s\u01B0u t\u1EADp")}</span>
            ${e.featured?'<span class="col-featured-pill is-inline">\u2605 Hi\u1EC7n v\u1EADt t\xE2m \u0111\u1EAFc</span>':""}
          </div>
          <h2 id="col-modal-title">${s(e.title)}</h2>
        </div>
        <button type="button" class="hd-viewer-btn hd-viewer-btn--close" data-col-modal-close aria-label="\u0110\xF3ng c\u1EEDa s\u1ED5">\u0110\xF3ng \xD7</button>
      </header>

      <div class="col-modal-grid">
        <div class="col-modal-gallery">
          <div class="col-gallery-stage">
            <img src="${s(u)}" alt="${s(e.title)}" class="col-gallery-main-img" />
            ${l>1?`
                  <button type="button" class="col-gallery-nav is-prev" data-col-photo-step="-1" aria-label="\u1EA2nh tr\u01B0\u1EDBc">\u2039</button>
                  <button type="button" class="col-gallery-nav is-next" data-col-photo-step="1" aria-label="\u1EA2nh ti\u1EBFp theo">\u203A</button>
                  <div class="col-gallery-counter">${o+1} / ${l}</div>
                `:""}
            <a href="${s(u)}" target="_blank" rel="noopener" class="col-gallery-zoom-link" title="M\u1EDF \u1EA3nh g\u1ED1c k\xEDch th\u01B0\u1EDBc l\u1EDBn">Ph\xF3ng to \u2197</a>
          </div>
          ${l>1?`
                <div class="col-gallery-thumbs" role="list" aria-label="C\xE1c g\xF3c \u1EA3nh kh\xE1c">
                  ${c.map((d,p)=>`
                        <button
                          type="button"
                          class="col-gallery-thumb${p===o?" is-active":""}"
                          data-col-photo-idx="${p}"
                          aria-label="Xem \u1EA3nh ${p+1}"
                        >
                          <img src="${s(d)}" alt="" loading="lazy" />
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
                            <dt>${s(d.label)}</dt>
                            <dd>${s(d.value)}</dd>
                          </div>
                        `).join("")}
                  </dl>
                </div>
              `:""}

          ${e.summary?`<p class="col-modal-lead">${s(e.summary)}</p>`:""}

          <div class="col-story-box">
            <h3 class="col-story-heading">C\xE2u chuy\u1EC7n &amp; Ngu\u1ED3n g\u1ED1c</h3>
            <div class="col-story-prose">${D(e.story)}</div>
          </div>

          <div class="col-modal-reactions">
            <span class="col-modal-react-label">C\u1EA3m ngh\u0129 c\u1EE7a b\u1EA1n v\u1EC1 hi\u1EC7n v\u1EADt n\xE0y:</span>
            ${w(e.id,{compact:!1})}
          </div>
        </div>
      </div>
    `}function z(t){const a=g.find(c=>c.id===t),e=document.getElementById("col-detail-modal");if(!(!a||!e)){n.modalItemId=a.id,n.modalPhotoIdx=0,$();try{!e.open&&typeof e.showModal=="function"?e.showModal():e.setAttribute("open",""),document.documentElement.classList.add("is-modal-open")}catch{e.setAttribute("open","")}}}function A(){const t=document.getElementById("col-detail-modal");if(n.modalItemId="",document.documentElement.classList.remove("is-modal-open"),!!t)try{t.open&&typeof t.close=="function"?t.close():t.removeAttribute("open")}catch{t.removeAttribute("open")}}async function _(){n.loading=!0,n.error="",m();try{const t=I(!1),a=t?`?reactorId=${encodeURIComponent(t)}`:"",e=x(),c=e?{Authorization:`Bearer ${e}`}:{},l=await fetch(`/api/public/collections${a}`,{headers:c,cache:"no-store"}),o=await l.json().catch(()=>null);if(!l.ok||!o||!o.ok)throw new Error(o?.error||"Kh\xF4ng th\u1EC3 t\u1EA3i danh s\xE1ch b\u1ED9 s\u01B0u t\u1EADp.");T=Array.isArray(o.categories)&&o.categories.length?o.categories:C.map(u=>({...u})),g=Array.isArray(o.items)?o.items:[],v=o.reactions&&typeof o.reactions=="object"?o.reactions:Object.create(null),y=o.myReactions&&typeof o.myReactions=="object"?o.myReactions:Object.create(null),n.loading=!1,n.error=""}catch(t){n.loading=!1,n.error=t?.message||"L\u1ED7i k\u1EBFt n\u1ED1i m\xE1y ch\u1EE7."}m()}function X(){document.addEventListener("click",a=>{const e=a.target;if(!(e instanceof Element))return;const c=e.closest("[data-col-react-pick]");if(c){a.preventDefault(),a.stopPropagation();const i=c.getAttribute("data-col-react-pick"),f=c.getAttribute("data-col-react-item");B(f,i);return}const l=e.closest("[data-col-react-open]");if(l){a.preventDefault(),a.stopPropagation();const i=l.closest(".hd-react-wrap"),f=i&&i.classList.contains("is-picker-open");S(),i&&!f&&i.classList.add("is-picker-open");return}const o=e.closest("[data-col-react-toggle]");if(o){a.preventDefault(),a.stopPropagation(),B(o.getAttribute("data-col-react-toggle"),null);return}if(e.closest(".hd-react-wrap")||S(),e.closest("[data-col-cat-toggle]")){a.preventDefault(),n.menuOpen=!n.menuOpen,n.catSearch="",m(n.menuOpen?"cat-search":null);return}const u=e.closest("[data-col-cat]");if(u){a.preventDefault(),n.category=u.getAttribute("data-col-cat")||"all",n.menuOpen=!1,n.catSearch="",m();return}if(n.menuOpen&&!e.closest(".hd-cat-dropdown")){n.menuOpen=!1,m();return}if(e.closest("[data-col-reset-filter]")){a.preventDefault(),n.category="all",n.query="",n.menuOpen=!1,m();return}if(e.closest("[data-col-reload]")){a.preventDefault(),_();return}const r=e.closest("[data-col-open]");if(r){a.preventDefault(),z(r.getAttribute("data-col-open"));return}if(e.closest("[data-col-modal-close]")){a.preventDefault(),A();return}const d=e.closest("[data-col-photo-step]");if(d){a.preventDefault();const i=Number(d.getAttribute("data-col-photo-step"))||0;n.modalPhotoIdx+=i,$();return}const p=e.closest("[data-col-photo-idx]");if(p){a.preventDefault(),n.modalPhotoIdx=Number(p.getAttribute("data-col-photo-idx"))||0,$();return}const h=document.getElementById("col-detail-modal");h&&e===h&&A()}),document.addEventListener("input",a=>{const e=a.target;e instanceof HTMLInputElement&&(e.matches("[data-col-search]")?(n.query=e.value,m("search")):e.matches("[data-col-cat-search]")&&(n.catSearch=e.value,m("cat-search")))}),document.addEventListener("keydown",a=>{const e=document.getElementById("col-detail-modal");e&&e.open?a.key==="Escape"?A():a.key==="ArrowLeft"?(n.modalPhotoIdx-=1,$()):a.key==="ArrowRight"&&(n.modalPhotoIdx+=1,$()):a.key==="Escape"&&n.menuOpen&&(n.menuOpen=!1,m())});const t=document.getElementById("col-detail-modal");t&&t.addEventListener("close",()=>{n.modalItemId="",document.documentElement.classList.remove("is-modal-open")})}document.addEventListener("DOMContentLoaded",()=>{document.querySelector("[data-collection-hub]")&&(X(),_())})})();
