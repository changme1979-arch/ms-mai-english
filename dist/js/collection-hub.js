(()=>{"use strict";const C=[{id:"dong-ho-co",label:"Đồng hồ cổ",count:0}],b=[{key:"like",emoji:"👍",label:"Thích"},{key:"love",emoji:"❤️",label:"Yêu thích"},{key:"haha",emoji:"😂",label:"Haha"},{key:"wow",emoji:"😮",label:"Wow"},{key:"sad",emoji:"😢",label:"Buồn"},{key:"angry",emoji:"😡",label:"Phẫn nộ"},{key:"dislike",emoji:"👎",label:"Không thích"}],P=new Map(b.map(t=>[t.key,t])),E="ms_mai_reactor_id_v1";let g=[],T=C.map(t=>({...t})),v=Object.create(null),y=Object.create(null);const n={category:"all",query:"",menuOpen:!1,catSearch:"",loading:!0,error:"",modalItemId:"",modalPhotoIdx:0};function s(t){return String(t||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function k(t){return String(t||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d").trim()}function x(){for(const t of[window.sessionStorage,window.localStorage])try{if(!t)continue;const a=t.getItem("ms_mai_session_v2");if(!a)continue;const e=JSON.parse(a);if(e&&typeof e.sessionToken=="string"&&e.sessionToken.trim())return e.sessionToken.trim()}catch{}return""}function I(t=!1){try{const a=window.localStorage?window.localStorage.getItem(E):"";if(a&&/^[a-zA-Z0-9_-]{8,64}$/.test(a))return a;if(t&&window.localStorage){const e=`r_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,10)}`;return window.localStorage.setItem(E,e),e}}catch{}return""}function L(){const t={total:0};for(const a of b)t[a.key]=0;return t}function O(t){const a=v[t],e=L();if(!a||typeof a!="object")return e;let c=0;for(const l of b){const o=Math.max(0,Number(a[l.key]||0)|0);e[l.key]=o,c+=o}return e.total=c,e}function w(t,{compact:a=!1}={}){const e=s(t),c=y[t]||"",l=c?P.get(c):null,o=O(t),u=b.filter(i=>o[i.key]>0).sort((i,f)=>o[f.key]-o[i.key]).slice(0,3),r=b.filter(i=>o[i.key]>0).map(i=>`${i.label}: ${o[i.key]}`).join(" · "),d=l?` is-reacted is-react-${l.key}`:"",p=l?l.emoji:"👍",h=l?l.label:"Thích";return`
      <div class="hd-react-bar${a?" is-compact":""}" data-col-react-bar="${e}">
        <div class="hd-react-wrap">
          <div class="hd-react-pill-group">
            <button
              type="button"
              class="hd-react-main-btn${d}"
              data-col-react-toggle="${e}"
              aria-pressed="${l?"true":"false"}"
              title="${l?`Bỏ cảm xúc (${s(h)})`:"Thích hiện vật này"}"
            >
              <span class="hd-react-btn-emoji" aria-hidden="true">${p}</span>
              <span class="hd-react-btn-text">${s(h)}</span>
            </button>
            <button
              type="button"
              class="hd-react-more-btn${d}"
              data-col-react-open="${e}"
              aria-label="Chọn biểu tượng cảm xúc"
              title="Chọn biểu tượng cảm xúc (👍 ❤️ 😂 😮 😢 😡 👎)"
            >
              <span aria-hidden="true">▾</span>
            </button>
          </div>
          <div class="hd-react-dock" role="menu" aria-label="Biểu tượng cảm xúc">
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
    `}function S(t=null){document.querySelectorAll(".hd-react-wrap.is-picker-open").forEach(a=>{a!==t&&a.classList.remove("is-picker-open")})}function j(t,a=!1){t&&document.querySelectorAll("[data-col-react-bar]").forEach(e=>{if(e.getAttribute("data-col-react-bar")!==t)return;const c=e.classList.contains("is-compact"),l=document.createElement("div");l.innerHTML=w(t,{compact:c});const o=l.firstElementChild;o&&(a&&o.classList.add("is-pop"),e.replaceWith(o))})}async function B(t,a=null){if(!t)return;const e=y[t]||"",c={...O(t)},l=a?e===a?"":a:e?"":"like",o={...c};e&&o[e]>0&&(o[e]-=1,o.total=Math.max(0,o.total-1)),l&&(o[l]=(o[l]||0)+1,o.total+=1),y[t]=l,v[t]=o,S(),j(t,!0);try{const u=I(!0),r=x(),d={"Content-Type":"application/json"};r&&(d.Authorization=`Bearer ${r}`);const p=await fetch("/api/public/reactions",{method:"POST",headers:d,body:JSON.stringify({itemId:t,reaction:l,reactorId:u})}),h=await p.json().catch(()=>null);if(p.ok&&h&&h.ok){y[t]=h.myReaction||"",v[t]=h.counts||L(),j(t,!1);return}}catch{}y[t]=e,v[t]=c,j(t,!1)}function M(t){const a=String(t||"").trim();return/^\/?(uploads|assets)\/[a-zA-Z0-9._/-]+\.(?:png|jpe?g|webp|gif|svg)$/i.test(a)?a.startsWith("/")?a:`/${a}`:""}function R(t){if(!t||typeof t!="object")return[];const a=Array.isArray(t.images)?t.images:[],e=[];for(const l of a){const o=M(l);o&&!e.includes(o)&&e.push(o)}const c=M(t.cover);return e.length===0&&c&&e.push(c),e}function q(){const t=k(n.query);return g.filter(a=>n.category!=="all"&&a.category!==n.category?!1:t?k([a.title,a.categoryLabel,a.origin,a.era,a.material,a.summary,a.story].join(" ")).includes(t):!0)}function D(t){const a=String(t||"").trim();return a?a.split(/\r?\n\s*\r?\n/).map(c=>c.trim()).filter(Boolean).map(c=>`<p>${s(c).replace(/\r?\n/g,"<br>")}</p>`).join(""):'<p class="col-story-empty">Cô Mai Huỳnh sẽ tiếp tục bổ sung thêm chi tiết câu chuyện của hiện vật này.</p>'}function H(){const t=g.length,a=[...T].sort((r,d)=>String(r.label||"").localeCompare(String(d.label||""),"vi",{sensitivity:"base"})),e=n.category==="all"?null:a.find(r=>r.id===n.category)||null,c=e?`${e.label} (${e.count||0})`:`Tất cả chủ đề (${a.length})`,l=k(n.catSearch),o=l?a.filter(r=>k(r.label).includes(l)):a,u=a.slice(0,3);return`
      <div class="hd-hub-filters is-compact-bar">
        <button
          type="button"
          class="hd-filter-pill${n.category==="all"?" is-active":""}"
          data-col-cat="all"
        >
          <span>Tất cả</span>
          <span class="hd-filter-count">${t}</span>
        </button>

        <div class="hd-cat-dropdown${n.menuOpen?" is-open":""}">
          <button
            type="button"
            class="hd-cat-trigger${n.category!=="all"?" is-active":""}"
            data-col-cat-toggle
            aria-expanded="${n.menuOpen?"true":"false"}"
          >
            <span aria-hidden="true">🕰️</span>
            <span class="hd-cat-trigger-label">${s(c)}</span>
            <span class="hd-cat-caret" aria-hidden="true">▾</span>
          </button>
          <div class="hd-cat-menu" ${n.menuOpen?"":"hidden"}>
            <input
              type="search"
              class="hd-cat-search"
              placeholder="Tìm chủ đề sưu tập..."
              value="${s(n.catSearch)}"
              data-col-cat-search
              aria-label="Tìm chủ đề sưu tập"
            />
            <div class="hd-cat-list">
              <button
                type="button"
                class="hd-cat-option${n.category==="all"?" is-active":""}"
                data-col-cat="all"
              >
                <span class="hd-cat-option-name">Tất cả chủ đề</span>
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
                        `).join(""):'<div class="col-cat-empty">Không tìm thấy chủ đề phù hợp</div>'}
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
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
            <circle cx="11" cy="11" r="7"></circle>
            <path d="m20 20-3.5-3.5"></path>
          </svg>
          <input
            type="search"
            placeholder="Tìm đồng hồ cổ, xuất xứ, niên đại..."
            value="${s(n.query)}"
            data-col-search
            aria-label="Tìm kiếm hiện vật trong bộ sưu tập"
          />
        </label>
      </div>
    `}function N(t){const a=R(t),e=a[0]||"/assets/cover-speak-english.webp",c=[];t.origin&&c.push(`<span class="col-meta-chip">🌍 ${s(t.origin)}</span>`),t.era&&c.push(`<span class="col-meta-chip">⏳ ${s(t.era)}</span>`);const l=t.summary||(t.story?t.story.slice(0,140):"");return`
      <article class="col-card${t.featured?" is-featured":""}">
        <button
          type="button"
          class="col-card-media-btn"
          data-col-open="${s(t.id)}"
          aria-label="Xem ảnh và nguồn gốc ${s(t.title)}"
        >
          <img src="${s(e)}" alt="${s(t.title)}" class="col-card-img" loading="lazy" />
          <div class="col-card-badges">
            ${t.featured?'<span class="col-featured-pill">★ Tâm đắc</span>':""}
            ${a.length>1?`<span class="col-photo-count-pill">📷 ${a.length} ảnh</span>`:""}
          </div>
        </button>

        <div class="col-card-body">
          <div class="col-card-kicker-row">
            <span class="hd-html-kicker">${s(t.categoryLabel||"Bộ sưu tập")}</span>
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
              <span>Xem nguồn gốc</span>
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </article>
    `}function m(t=null){const a=document.querySelector("[data-collection-hub]");if(!a)return;let e="";if(n.loading)e=`
        <div class="col-state-card">
          <div class="col-spinner" aria-hidden="true"></div>
          <strong>Đang mở phòng trưng bày Bộ sưu tập ưa thích...</strong>
          <p>Vui lòng chờ trong giây lát.</p>
        </div>
      `;else if(n.error)e=`
        <div class="col-state-card">
          <strong>Chưa tải được dữ liệu bộ sưu tập</strong>
          <p>${s(n.error)}</p>
          <button type="button" class="col-open-btn" data-col-reload>Thử tải lại</button>
        </div>
      `;else{const c=q();e=`
        ${H()}
        ${c.length>0?`<div class="col-grid">${c.map(N).join("")}</div>`:`
              <div class="col-state-card">
                <div class="col-empty-icon" aria-hidden="true">🕰️</div>
                <strong>${g.length===0?"Phòng trưng bày đang chuẩn bị đón những món đồ đầu tiên":"Không có hiện vật phù hợp với bộ lọc"}</strong>
                <p>${g.length===0?"Cô Mai Huỳnh sẽ sớm đăng ảnh đồng hồ cổ và các kỷ vật ưa thích kèm câu chuyện nguồn gốc tại đây.":'Bạn thử đổi từ khóa tìm kiếm hoặc chọn "Tất cả" để xem toàn bộ bộ sưu tập nhé.'}</p>
                ${g.length>0&&(n.category!=="all"||n.query)?'<button type="button" class="col-open-btn" data-col-reset-filter>Xem tất cả bộ sưu tập</button>':""}
              </div>
            `}
      `}if(a.innerHTML=e,t==="search"){const c=a.querySelector("[data-col-search]");if(c){c.focus();const l=c.value.length;try{c.setSelectionRange(l,l)}catch{}}}else if(t==="cat-search"){const c=a.querySelector("[data-col-cat-search]");if(c){c.focus();const l=c.value.length;try{c.setSelectionRange(l,l)}catch{}}}}function $(){const t=document.getElementById("col-detail-modal"),a=document.getElementById("col-modal-body");if(!t||!a)return;const e=g.find(d=>d.id===n.modalItemId);if(!e)return;const c=R(e),l=c.length,o=l>0?(n.modalPhotoIdx%l+l)%l:0;n.modalPhotoIdx=o;const u=c[o]||"/assets/cover-speak-english.webp",r=[{label:"Chủ đề",value:e.categoryLabel||"Bộ sưu tập"},{label:"Xuất xứ",value:e.origin},{label:"Niên đại",value:e.era},{label:"Chất liệu / Đặc điểm",value:e.material},{label:"Ngày đăng",value:e.createdAt?e.createdAt.split(" ")[0]:""}].filter(d=>d.value);a.innerHTML=`
      <header class="col-modal-header">
        <div class="col-modal-heading">
          <div class="col-modal-tags">
            <span class="hd-html-kicker">${s(e.categoryLabel||"Bộ sưu tập")}</span>
            ${e.featured?'<span class="col-featured-pill is-inline">★ Hiện vật tâm đắc</span>':""}
          </div>
          <h2 id="col-modal-title">${s(e.title)}</h2>
        </div>
        <button type="button" class="hd-viewer-btn hd-viewer-btn--close" data-col-modal-close aria-label="Đóng cửa sổ">Đóng ×</button>
      </header>

      <div class="col-modal-grid">
        <div class="col-modal-gallery">
          <div class="col-gallery-stage">
            <img src="${s(u)}" alt="${s(e.title)}" class="col-gallery-main-img" />
            ${l>1?`
                  <button type="button" class="col-gallery-nav is-prev" data-col-photo-step="-1" aria-label="Ảnh trước">‹</button>
                  <button type="button" class="col-gallery-nav is-next" data-col-photo-step="1" aria-label="Ảnh tiếp theo">›</button>
                  <div class="col-gallery-counter">${o+1} / ${l}</div>
                `:""}
            <a href="${s(u)}" target="_blank" rel="noopener" class="col-gallery-zoom-link" title="Mở ảnh gốc kích thước lớn">Phóng to ↗</a>
          </div>
          ${l>1?`
                <div class="col-gallery-thumbs" role="list" aria-label="Các góc ảnh khác">
                  ${c.map((d,p)=>`
                        <button
                          type="button"
                          class="col-gallery-thumb${p===o?" is-active":""}"
                          data-col-photo-idx="${p}"
                          aria-label="Xem ảnh ${p+1}"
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
                  <div class="col-specs-heading">Hồ sơ hiện vật</div>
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
            <h3 class="col-story-heading">Câu chuyện &amp; Nguồn gốc</h3>
            <div class="col-story-prose">${D(e.story)}</div>
          </div>

          <div class="col-modal-reactions">
            <span class="col-modal-react-label">Cảm nghĩ của bạn về hiện vật này:</span>
            ${w(e.id,{compact:!1})}
          </div>
        </div>
      </div>
    `}function z(t){const a=g.find(c=>c.id===t),e=document.getElementById("col-detail-modal");if(!(!a||!e)){n.modalItemId=a.id,n.modalPhotoIdx=0,$();try{!e.open&&typeof e.showModal=="function"?e.showModal():e.setAttribute("open",""),document.documentElement.classList.add("is-modal-open")}catch{e.setAttribute("open","")}}}function A(){const t=document.getElementById("col-detail-modal");if(n.modalItemId="",document.documentElement.classList.remove("is-modal-open"),!!t)try{t.open&&typeof t.close=="function"?t.close():t.removeAttribute("open")}catch{t.removeAttribute("open")}}async function _(){n.loading=!0,n.error="",m();try{const t=I(!1),a=t?`?reactorId=${encodeURIComponent(t)}`:"",e=x(),c=e?{Authorization:`Bearer ${e}`}:{},l=await fetch(`/api/public/collections${a}`,{headers:c,cache:"no-store"}),o=await l.json().catch(()=>null);if(!l.ok||!o||!o.ok)throw new Error(o?.error||"Không thể tải danh sách bộ sưu tập.");T=Array.isArray(o.categories)&&o.categories.length?o.categories:C.map(u=>({...u})),g=Array.isArray(o.items)?o.items:[],v=o.reactions&&typeof o.reactions=="object"?o.reactions:Object.create(null),y=o.myReactions&&typeof o.myReactions=="object"?o.myReactions:Object.create(null),n.loading=!1,n.error=""}catch(t){n.loading=!1,n.error=t?.message||"Lỗi kết nối máy chủ."}m()}function X(){document.addEventListener("click",a=>{const e=a.target;if(!(e instanceof Element))return;const c=e.closest("[data-col-react-pick]");if(c){a.preventDefault(),a.stopPropagation();const i=c.getAttribute("data-col-react-pick"),f=c.getAttribute("data-col-react-item");B(f,i);return}const l=e.closest("[data-col-react-open]");if(l){a.preventDefault(),a.stopPropagation();const i=l.closest(".hd-react-wrap"),f=i&&i.classList.contains("is-picker-open");S(),i&&!f&&i.classList.add("is-picker-open");return}const o=e.closest("[data-col-react-toggle]");if(o){a.preventDefault(),a.stopPropagation(),B(o.getAttribute("data-col-react-toggle"),null);return}if(e.closest(".hd-react-wrap")||S(),e.closest("[data-col-cat-toggle]")){a.preventDefault(),n.menuOpen=!n.menuOpen,n.catSearch="",m(n.menuOpen?"cat-search":null);return}const u=e.closest("[data-col-cat]");if(u){a.preventDefault(),n.category=u.getAttribute("data-col-cat")||"all",n.menuOpen=!1,n.catSearch="",m();return}if(n.menuOpen&&!e.closest(".hd-cat-dropdown")){n.menuOpen=!1,m();return}if(e.closest("[data-col-reset-filter]")){a.preventDefault(),n.category="all",n.query="",n.menuOpen=!1,m();return}if(e.closest("[data-col-reload]")){a.preventDefault(),_();return}const r=e.closest("[data-col-open]");if(r){a.preventDefault(),z(r.getAttribute("data-col-open"));return}if(e.closest("[data-col-modal-close]")){a.preventDefault(),A();return}const d=e.closest("[data-col-photo-step]");if(d){a.preventDefault();const i=Number(d.getAttribute("data-col-photo-step"))||0;n.modalPhotoIdx+=i,$();return}const p=e.closest("[data-col-photo-idx]");if(p){a.preventDefault(),n.modalPhotoIdx=Number(p.getAttribute("data-col-photo-idx"))||0,$();return}const h=document.getElementById("col-detail-modal");h&&e===h&&A()}),document.addEventListener("input",a=>{const e=a.target;e instanceof HTMLInputElement&&(e.matches("[data-col-search]")?(n.query=e.value,m("search")):e.matches("[data-col-cat-search]")&&(n.catSearch=e.value,m("cat-search")))}),document.addEventListener("keydown",a=>{const e=document.getElementById("col-detail-modal");e&&e.open?a.key==="Escape"?A():a.key==="ArrowLeft"?(n.modalPhotoIdx-=1,$()):a.key==="ArrowRight"&&(n.modalPhotoIdx+=1,$()):a.key==="Escape"&&n.menuOpen&&(n.menuOpen=!1,m())});const t=document.getElementById("col-detail-modal");t&&t.addEventListener("close",()=>{n.modalItemId="",document.documentElement.classList.remove("is-modal-open")})}document.addEventListener("DOMContentLoaded",()=>{document.querySelector("[data-collection-hub]")&&(X(),_())})})();
