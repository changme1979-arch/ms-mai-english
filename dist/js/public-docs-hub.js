(()=>{"use strict";const C=[{id:"tai-lieu-hoc-tap",label:"Tài liệu học tập",count:0},{id:"de-on-tap",label:"Đề ôn tập",count:0},{id:"ngu-phap-tu-vung",label:"Ngữ pháp & Từ vựng",count:0}],g=[{key:"like",emoji:"👍",label:"Thích"},{key:"love",emoji:"❤️",label:"Yêu thích"},{key:"haha",emoji:"😂",label:"Haha"},{key:"wow",emoji:"😮",label:"Wow"},{key:"sad",emoji:"😢",label:"Buồn"},{key:"angry",emoji:"😡",label:"Phẫn nộ"},{key:"dislike",emoji:"👎",label:"Không thích"}],B=new Map(g.map(e=>[e.key,e])),A="ms_mai_reactor_id_v1",P="https://unpkg.com/mammoth@1.8.0/mammoth.browser.min.js";let f=[],L=C.map(e=>({...e})),y=Object.create(null),b=Object.create(null),v=null;const o={category:"all",format:"all",query:"",menuOpen:!1,catSearch:"",loading:!0,error:"",modalItemId:"",docxLoading:!1,docxHtml:"",docxError:""};function s(e){return String(e||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function $(e){return String(e||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d").trim()}function k(e){const t=String(e||"").trim();return/^\/?uploads\/[a-zA-Z0-9._-]+\.(?:pdf|docx?|pptx?|xlsx?|png|jpe?g|webp|gif)$/i.test(t)?t.startsWith("/")?t:`/${t}`:""}function j(){for(const e of[window.sessionStorage,window.localStorage])try{if(!e)continue;const t=e.getItem("ms_mai_session_v2");if(!t)continue;const a=JSON.parse(t);if(a&&typeof a.sessionToken=="string"&&a.sessionToken.trim())return a.sessionToken.trim()}catch{}return""}function O(e=!1){try{const t=window.localStorage?window.localStorage.getItem(A):"";if(t&&/^[a-zA-Z0-9_-]{8,64}$/.test(t))return t;if(e&&window.localStorage){const a=`r_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,10)}`;return window.localStorage.setItem(A,a),a}}catch{}return""}function D(){const e={total:0};for(const t of g)e[t.key]=0;return e}function M(e){const t=y[e],a=D();if(!t||typeof t!="object")return a;let l=0;for(const c of g){const n=Math.max(0,Number(t[c.key]||0)|0);a[c.key]=n,l+=n}return a.total=l,a}function T(e,{compact:t=!1}={}){const a=s(e),l=b[e]||"",c=l?B.get(l):null,n=M(e),p=g.filter(i=>n[i.key]>0).sort((i,w)=>n[w.key]-n[i.key]).slice(0,3),r=g.filter(i=>n[i.key]>0).map(i=>`${i.label}: ${n[i.key]}`).join(" · "),d=c?` is-reacted is-react-${c.key}`:"",m=c?c.emoji:"👍",u=c?c.label:"Thích";return`
      <div class="hd-react-bar${t?" is-compact":""}" data-pdoc-react-bar="${a}">
        <div class="hd-react-wrap">
          <div class="hd-react-pill-group">
            <button
              type="button"
              class="hd-react-main-btn${d}"
              data-pdoc-react-toggle="${a}"
              aria-pressed="${c?"true":"false"}"
              title="${c?`Bỏ cảm xúc (${s(u)})`:"Thích tài liệu này"}"
            >
              <span class="hd-react-btn-emoji" aria-hidden="true">${m}</span>
              <span class="hd-react-btn-text">${s(u)}</span>
            </button>
            <button
              type="button"
              class="hd-react-more-btn${d}"
              data-pdoc-react-open="${a}"
              aria-label="Chọn biểu tượng cảm xúc"
              title="Chọn biểu tượng cảm xúc (👍 ❤️ 😂 😮 😢 😡 👎)"
            >
              <span aria-hidden="true">▾</span>
            </button>
          </div>
          <div class="hd-react-dock" role="menu" aria-label="Biểu tượng cảm xúc">
            ${g.map(i=>{const w=l===i.key;return`
                <button
                  type="button"
                  role="menuitem"
                  class="hd-react-emoji-btn${w?" is-active":""}"
                  data-pdoc-react-pick="${i.key}"
                  data-pdoc-react-item="${a}"
                  data-label="${s(i.label)}"
                  aria-label="${s(i.label)}"
                  aria-pressed="${w?"true":"false"}"
                >
                  <span aria-hidden="true">${i.emoji}</span>
                </button>
              `}).join("")}
          </div>
        </div>
        ${n.total>0?`
              <div class="hd-react-summary" title="${s(r)}">
                <span class="hd-react-stack" aria-hidden="true">
                  ${p.map(i=>`<span class="hd-react-stack-dot">${i.emoji}</span>`).join("")}
                </span>
                <span class="hd-react-total">${n.total}</span>
              </div>
            `:'<div class="hd-react-summary is-empty"></div>'}
      </div>
    `}function S(e=null){document.querySelectorAll(".hd-react-wrap.is-picker-open").forEach(t=>{t!==e&&t.classList.remove("is-picker-open")})}function E(e,t=!1){e&&document.querySelectorAll("[data-pdoc-react-bar]").forEach(a=>{if(a.getAttribute("data-pdoc-react-bar")!==e)return;const l=a.classList.contains("is-compact"),c=document.createElement("div");c.innerHTML=T(e,{compact:l});const n=c.firstElementChild;n&&(t&&n.classList.add("is-pop"),a.replaceWith(n))})}async function I(e,t=null){if(!e)return;const a=b[e]||"",l={...M(e)},c=t?a===t?"":t:a?"":"like",n={...l};a&&n[a]>0&&(n[a]-=1,n.total=Math.max(0,n.total-1)),c&&(n[c]=(n[c]||0)+1,n.total+=1),b[e]=c,y[e]=n,S(),E(e,!0);try{const p=O(!0),r=j(),d={"Content-Type":"application/json"};r&&(d.Authorization=`Bearer ${r}`);const m=await fetch("/api/public/reactions",{method:"POST",headers:d,body:JSON.stringify({itemId:e,reaction:c,reactorId:p})}),u=await m.json().catch(()=>null);if(m.ok&&u&&u.ok){b[e]=u.myReaction||"",y[e]=u.counts||D(),E(e,!1);return}}catch{}b[e]=a,y[e]=l,E(e,!1)}function R(e){const t=String(e?.fileType||"").toUpperCase(),a=String(e?.fileExt||"").toUpperCase().replace(".","");return t==="PDF"?{label:"PDF",badgeCls:"is-pdf",icon:"📄"}:t==="WORD"?{label:a||"WORD",badgeCls:"is-word",icon:"📝"}:t==="IMAGE"?{label:a||"ẢNH",badgeCls:"is-image",icon:"🖼️"}:{label:a||"FILE",badgeCls:"is-other",icon:"📎"}}function W(){const e=$(o.query);return f.filter(t=>o.category!=="all"&&t.category!==o.category||o.format!=="all"&&String(t.fileType||"").toUpperCase()!==o.format?!1:e?$([t.title,t.categoryLabel,t.fileName,t.summary,t.fileType].join(" ")).includes(e):!0)}function q(){const e=f.length,t=[...L].sort((r,d)=>String(r.label||"").localeCompare(String(d.label||""),"vi",{sensitivity:"base"})),a=o.category==="all"?null:t.find(r=>r.id===o.category)||null,l=a?`${a.label} (${a.count||0})`:`Tất cả chủ đề (${t.length})`,c=$(o.catSearch),n=c?t.filter(r=>$(r.label).includes(c)):t;return`
      <div class="hd-hub-filters is-compact-bar">
        <div class="hd-hub-quick-rail" style="flex: 0 1 auto;">
          ${[{key:"all",label:"Tất cả"},{key:"PDF",label:"PDF"},{key:"WORD",label:"Word"},{key:"IMAGE",label:"Hình ảnh"}].map(r=>{const d=r.key==="all"?e:f.filter(m=>String(m.fileType||"").toUpperCase()===r.key).length;return`
                <button
                  type="button"
                  class="hd-filter-pill${o.format===r.key?" is-active":""}"
                  data-pdoc-fmt="${r.key}"
                >
                  <span>${s(r.label)}</span>
                  <span class="hd-filter-count">${d}</span>
                </button>
              `}).join("")}
        </div>

        <div class="hd-cat-dropdown${o.menuOpen?" is-open":""}">
          <button
            type="button"
            class="hd-cat-trigger${o.category!=="all"?" is-active":""}"
            data-pdoc-cat-toggle
            aria-expanded="${o.menuOpen?"true":"false"}"
          >
            <span aria-hidden="true">📂</span>
            <span class="hd-cat-trigger-label">${s(l)}</span>
            <span class="hd-cat-caret" aria-hidden="true">▾</span>
          </button>
          <div class="hd-cat-menu" ${o.menuOpen?"":"hidden"}>
            <input
              type="search"
              class="hd-cat-search"
              placeholder="Tìm chủ đề tài liệu..."
              value="${s(o.catSearch)}"
              data-pdoc-cat-search
              aria-label="Tìm chủ đề tài liệu"
            />
            <div class="hd-cat-list">
              <button
                type="button"
                class="hd-cat-option${o.category==="all"?" is-active":""}"
                data-pdoc-cat="all"
              >
                <span class="hd-cat-option-name">Tất cả chủ đề</span>
                <span class="hd-cat-option-count">${e}</span>
              </button>
              ${n.length>0?n.map(r=>`
                          <button
                            type="button"
                            class="hd-cat-option${o.category===r.id?" is-active":""}"
                            data-pdoc-cat="${s(r.id)}"
                          >
                            <span class="hd-cat-option-name">${s(r.label)}</span>
                            <span class="hd-cat-option-count">${r.count||0}</span>
                          </button>
                        `).join(""):'<div class="col-cat-empty">Không tìm thấy chủ đề phù hợp</div>'}
            </div>
          </div>
        </div>

        <label class="hd-hub-search">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
            <circle cx="11" cy="11" r="7"></circle>
            <path d="m20 20-3.5-3.5"></path>
          </svg>
          <input
            type="search"
            placeholder="Tìm tên tài liệu, file PDF, Word..."
            value="${s(o.query)}"
            data-pdoc-search
            aria-label="Tìm kiếm tài liệu"
          />
        </label>
      </div>
    `}function N(e){const t=k(e.fileUrl);if(!t)return"";const a=R(e),l=e.fileType==="IMAGE";return`
      <article class="pdoc-card">
        <button
          type="button"
          class="pdoc-card-visual ${a.badgeCls}"
          data-pdoc-open="${s(e.id)}"
          aria-label="Xem ${s(e.title)}"
        >
          ${l?`<img src="${s(t)}" alt="${s(e.title)}" class="pdoc-card-thumb" loading="lazy" />`:`
                <div class="pdoc-card-file-hero">
                  <span class="pdoc-file-emoji" aria-hidden="true">${a.icon}</span>
                  <div class="pdoc-file-meta-box">
                    <span class="pdoc-format-pill ${a.badgeCls}">${s(a.label)}</span>
                    ${e.fileSize?`<span class="pdoc-file-size">${s(e.fileSize)}</span>`:""}
                  </div>
                  <div class="pdoc-file-name-line">${s(e.fileName||"")}</div>
                </div>
              `}
          <span class="pdoc-corner-badge ${a.badgeCls}">${s(a.label)}</span>
        </button>

        <div class="pdoc-card-body">
          <div class="col-card-kicker-row">
            <span class="hd-html-kicker">${s(e.categoryLabel||"Tài liệu")}</span>
            ${e.createdAt?`<span class="col-card-date">${s(e.createdAt.split(" ")[0])}</span>`:""}
          </div>

          <h3 class="col-card-title">
            <button type="button" class="col-card-title-btn" data-pdoc-open="${s(e.id)}">${s(e.title)}</button>
          </h3>

          ${e.summary?`<p class="col-card-summary">${s(e.summary)}</p>`:""}

          <div class="pdoc-card-footer">
            ${T(e.id,{compact:!0})}
            <div class="pdoc-card-actions">
              <button type="button" class="col-open-btn" data-pdoc-open="${s(e.id)}">
                Xem trực tiếp
              </button>
              <a href="${s(t)}" download="${s(e.fileName||"")}" class="pdoc-dl-btn">
                Tải về ↓
              </a>
            </div>
          </div>
        </div>
      </article>
    `}function h(e=null){const t=document.querySelector("[data-public-docs-hub]");if(!t)return;let a="";if(o.loading)a=`
        <div class="col-state-card">
          <div class="col-spinner" aria-hidden="true"></div>
          <strong>Đang tải kho Tài liệu (PDF, Word, Hình ảnh)...</strong>
          <p>Vui lòng chờ trong giây lát.</p>
        </div>
      `;else if(o.error)a=`
        <div class="col-state-card">
          <strong>Chưa tải được danh sách tài liệu</strong>
          <p>${s(o.error)}</p>
          <button type="button" class="col-open-btn" data-pdoc-reload>Thử tải lại</button>
        </div>
      `;else{const l=W();a=`
        ${q()}
        ${l.length>0?`<div class="pdoc-grid">${l.map(N).join("")}</div>`:`
              <div class="col-state-card">
                <div class="col-empty-icon" aria-hidden="true">📄</div>
                <strong>${f.length===0?"Kho Tài liệu đang sẵn sàng đón những tệp đầu tiên":"Không tìm thấy tài liệu phù hợp"}</strong>
                <p>${f.length===0?"Khi Cô Mai Huỳnh tải file PDF, Word hoặc hình ảnh lên mục Tài liệu trong Cổng lớp học, học sinh sẽ xem trực tiếp và tải về ngay tại đây.":'Bạn thử đổi định dạng, chọn "Tất cả chủ đề" hoặc tìm từ khóa khác nhé.'}</p>
                ${f.length>0&&(o.category!=="all"||o.format!=="all"||o.query)?'<button type="button" class="col-open-btn" data-pdoc-reset>Xem tất cả tài liệu</button>':""}
              </div>
            `}
      `}if(t.innerHTML=a,e==="search"){const l=t.querySelector("[data-pdoc-search]");if(l){l.focus();const c=l.value.length;try{l.setSelectionRange(c,c)}catch{}}}else if(e==="cat-search"){const l=t.querySelector("[data-pdoc-cat-search]");if(l){l.focus();const c=l.value.length;try{l.setSelectionRange(c,c)}catch{}}}}function U(){return window.mammoth&&typeof window.mammoth.convertToHtml=="function"?Promise.resolve(window.mammoth):v||(v=new Promise((e,t)=>{const a=document.createElement("script");a.src=P,a.async=!0,a.onload=()=>{window.mammoth&&typeof window.mammoth.convertToHtml=="function"?e(window.mammoth):t(new Error("Không khởi tạo được trình đọc Word."))},a.onerror=()=>t(new Error("Không thể tải thư viện đọc file Word.")),document.head.appendChild(a)}),v)}function _(){const e=document.getElementById("pdoc-modal-body");if(!e)return;const t=f.find(n=>n.id===o.modalItemId);if(!t)return;const a=k(t.fileUrl),l=R(t);let c="";if(t.fileType==="IMAGE")c=`
        <div class="pdoc-modal-img-wrap">
          <img src="${s(a)}" alt="${s(t.title)}" class="pdoc-modal-img" />
        </div>
      `;else if(t.fileType==="PDF"){const n=`${a}#navpanes=0&view=FitH`;c=`
        <iframe src="${s(n)}" title="${s(t.title)}" class="pdoc-pdf-frame"></iframe>
      `}else t.fileType==="WORD"&&String(t.fileExt||"").toLowerCase()===".docx"?o.docxLoading?c=`
          <div class="col-state-card" style="margin-top:0;">
            <div class="col-spinner" aria-hidden="true"></div>
            <strong>Đang mở nội dung file Word...</strong>
            <p>Vui lòng chờ trong giây lát.</p>
          </div>
        `:o.docxHtml?c=`<div class="pdoc-docx-prose">${o.docxHtml}</div>`:c=`
          <div class="col-state-card" style="margin-top:0;">
            <div class="col-empty-icon" aria-hidden="true">📝</div>
            <strong>${s(o.docxError||"Tải file Word để xem đầy đủ định dạng trên máy")}</strong>
            <a href="${s(a)}" download="${s(t.fileName||"")}" class="crs-enter-btn">Tải file Word về máy ↓</a>
          </div>
        `:c=`
        <div class="col-state-card" style="margin-top:0;">
          <div class="col-empty-icon" aria-hidden="true">${l.icon}</div>
          <strong>${s(t.fileName||t.title)}</strong>
          <p>Định dạng tệp ${s(l.label)} — bấm nút bên dưới để tải trực tiếp về máy.</p>
          <a href="${s(a)}" download="${s(t.fileName||"")}" class="crs-enter-btn">Tải file về máy ↓</a>
        </div>
      `;e.innerHTML=`
      <header class="col-modal-header">
        <div class="col-modal-heading">
          <div class="col-modal-tags">
            <span class="pdoc-format-pill ${l.badgeCls}">${s(l.label)}</span>
            <span class="hd-html-kicker">${s(t.categoryLabel||"Tài liệu")}</span>
            ${t.fileSize?`<span class="col-card-date">${s(t.fileSize)}</span>`:""}
          </div>
          <h2 id="pdoc-modal-title">${s(t.title)}</h2>
        </div>
        <div class="pdoc-modal-header-actions">
          <a href="${s(a)}" target="_blank" rel="noopener" class="hd-viewer-btn">Mở tab mới ↗</a>
          <a href="${s(a)}" download="${s(t.fileName||"")}" class="pdoc-dl-btn">Tải về ↓</a>
          <button type="button" class="hd-viewer-btn hd-viewer-btn--close" data-pdoc-modal-close aria-label="Đóng cửa sổ">Đóng ×</button>
        </div>
      </header>

      <div class="pdoc-modal-body-scroll">
        ${t.summary?`<p class="pdoc-modal-summary">${s(t.summary)}</p>`:""}
        ${c}
        <div class="col-modal-reactions">
          <span class="col-modal-react-label">Cảm nghĩ của bạn về tài liệu này:</span>
          ${T(t.id,{compact:!1})}
        </div>
      </div>
    `}async function z(e){const t=f.find(c=>c.id===e),a=document.getElementById("pdoc-viewer-modal");if(!t||!a)return;o.modalItemId=t.id,o.docxHtml="",o.docxError="";const l=t.fileType==="WORD"&&String(t.fileExt||"").toLowerCase()===".docx";o.docxLoading=l,_();try{!a.open&&typeof a.showModal=="function"?a.showModal():a.setAttribute("open",""),document.documentElement.classList.add("is-modal-open")}catch{a.setAttribute("open","")}if(l){const c=t.id;try{const n=k(t.fileUrl),[p,r]=await Promise.all([U(),fetch(n)]);if(!r.ok)throw new Error("Không tải được nội dung file Word.");const d=await r.arrayBuffer(),m=await p.convertToHtml({arrayBuffer:d});if(o.modalItemId!==c)return;o.docxHtml=m?.value||"<p>(Tài liệu trống)</p>",o.docxLoading=!1}catch(n){if(o.modalItemId!==c)return;o.docxLoading=!1,o.docxError=n?.message||"Không thể xem trực tiếp file Word này; hãy bấm Tải về."}_()}}function x(){const e=document.getElementById("pdoc-viewer-modal");if(o.modalItemId="",o.docxLoading=!1,document.documentElement.classList.remove("is-modal-open"),!!e)try{e.open&&typeof e.close=="function"?e.close():e.removeAttribute("open")}catch{e.removeAttribute("open")}}async function H(){o.loading=!0,o.error="",h();try{const e=O(!1),t=e?`?reactorId=${encodeURIComponent(e)}`:"",a=j(),l=a?{Authorization:`Bearer ${a}`}:{},c=await fetch(`/api/public/docs${t}`,{headers:l,cache:"no-store"}),n=await c.json().catch(()=>null);if(!c.ok||!n||!n.ok)throw new Error(n?.error||"Không thể tải danh sách tài liệu.");L=Array.isArray(n.categories)&&n.categories.length?n.categories:C.map(p=>({...p})),f=Array.isArray(n.items)?n.items:[],y=n.reactions&&typeof n.reactions=="object"?n.reactions:Object.create(null),b=n.myReactions&&typeof n.myReactions=="object"?n.myReactions:Object.create(null),o.loading=!1,o.error=""}catch(e){o.loading=!1,o.error=e?.message||"Lỗi kết nối máy chủ."}h()}function F(){document.addEventListener("click",t=>{const a=t.target;if(!(a instanceof Element))return;const l=a.closest("[data-pdoc-react-pick]");if(l){t.preventDefault(),t.stopPropagation(),I(l.getAttribute("data-pdoc-react-item"),l.getAttribute("data-pdoc-react-pick"));return}const c=a.closest("[data-pdoc-react-open]");if(c){t.preventDefault(),t.stopPropagation();const u=c.closest(".hd-react-wrap"),i=u&&u.classList.contains("is-picker-open");S(),u&&!i&&u.classList.add("is-picker-open");return}const n=a.closest("[data-pdoc-react-toggle]");if(n){t.preventDefault(),t.stopPropagation(),I(n.getAttribute("data-pdoc-react-toggle"),null);return}if(a.closest(".hd-react-wrap")||S(),a.closest("[data-pdoc-cat-toggle]")){t.preventDefault(),o.menuOpen=!o.menuOpen,o.catSearch="",h(o.menuOpen?"cat-search":null);return}const p=a.closest("[data-pdoc-cat]");if(p){t.preventDefault(),o.category=p.getAttribute("data-pdoc-cat")||"all",o.menuOpen=!1,o.catSearch="",h();return}const r=a.closest("[data-pdoc-fmt]");if(r){t.preventDefault(),o.format=r.getAttribute("data-pdoc-fmt")||"all",h();return}if(o.menuOpen&&!a.closest(".hd-cat-dropdown")){o.menuOpen=!1,h();return}if(a.closest("[data-pdoc-reset]")){t.preventDefault(),o.category="all",o.format="all",o.query="",h();return}if(a.closest("[data-pdoc-reload]")){t.preventDefault(),H();return}const d=a.closest("[data-pdoc-open]");if(d){t.preventDefault(),z(d.getAttribute("data-pdoc-open"));return}if(a.closest("[data-pdoc-modal-close]")){t.preventDefault(),x();return}const m=document.getElementById("pdoc-viewer-modal");m&&a===m&&x()}),document.addEventListener("input",t=>{const a=t.target;a instanceof HTMLInputElement&&(a.matches("[data-pdoc-search]")?(o.query=a.value,h("search")):a.matches("[data-pdoc-cat-search]")&&(o.catSearch=a.value,h("cat-search")))}),document.addEventListener("keydown",t=>{const a=document.getElementById("pdoc-viewer-modal");t.key==="Escape"&&(a&&a.open?x():o.menuOpen&&(o.menuOpen=!1,h()))});const e=document.getElementById("pdoc-viewer-modal");e&&e.addEventListener("close",()=>{o.modalItemId="",o.docxLoading=!1,document.documentElement.classList.remove("is-modal-open")})}document.addEventListener("DOMContentLoaded",()=>{document.querySelector("[data-public-docs-hub]")&&(F(),H())})})();
