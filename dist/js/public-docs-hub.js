(()=>{"use strict";const A=[{id:"tai-lieu-hoc-tap",label:"T\xE0i li\u1EC7u h\u1ECDc t\u1EADp",count:0},{id:"de-on-tap",label:"\u0110\u1EC1 \xF4n t\u1EADp",count:0},{id:"ngu-phap-tu-vung",label:"Ng\u1EEF ph\xE1p & T\u1EEB v\u1EF1ng",count:0}],g=[{key:"like",icon:"/assets/reactions/thich.svg",label:"Th\xEDch"},{key:"love",icon:"/assets/reactions/yeu-thich.svg",label:"Y\xEAu th\xEDch"},{key:"haha",icon:"/assets/reactions/haha.svg",label:"Haha"},{key:"wow",icon:"/assets/reactions/wow.svg",label:"Wow"},{key:"sad",icon:"/assets/reactions/buon.svg",label:"Bu\u1ED3n"},{key:"angry",icon:"/assets/reactions/phan-no.svg",label:"Ph\u1EABn n\u1ED9"},{key:"dislike",icon:"/assets/reactions/khong-thich.svg",label:"Kh\xF4ng th\xEDch"}];function k(e,t=20){const a=e&&e.icon?e.icon:"/assets/reactions/thich.svg",l=e&&e.label?e.label:"";return`<img class="hd-react-icon" src="${a}" alt="${c(l)}" width="${t}" height="${t}" decoding="async">`}const P=new Map(g.map(e=>[e.key,e])),L="ms_mai_reactor_id_v1",W="https://unpkg.com/mammoth@1.8.0/mammoth.browser.min.js";let f=[],O=A.map(e=>({...e})),y=Object.create(null),b=Object.create(null),v=null;const o={category:"all",format:"all",query:"",menuOpen:!1,catSearch:"",loading:!0,error:"",modalItemId:"",docxLoading:!1,docxHtml:"",docxError:""};function c(e){return String(e||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function $(e){return String(e||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d").trim()}function T(e){const t=String(e||"").trim();return/^\/?uploads\/[a-zA-Z0-9._-]+\.(?:pdf|docx?|pptx?|xlsx?|png|jpe?g|webp|gif)$/i.test(t)?t.startsWith("/")?t:`/${t}`:""}function D(){for(const e of[window.sessionStorage,window.localStorage])try{if(!e)continue;const t=e.getItem("ms_mai_session_v2");if(!t)continue;const a=JSON.parse(t);if(a&&typeof a.sessionToken=="string"&&a.sessionToken.trim())return a.sessionToken.trim()}catch{}return""}function M(e=!1){try{const t=window.localStorage?window.localStorage.getItem(L):"";if(t&&/^[a-zA-Z0-9_-]{8,64}$/.test(t))return t;if(e&&window.localStorage){const a=`r_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,10)}`;return window.localStorage.setItem(L,a),a}}catch{}return""}function I(){const e={total:0};for(const t of g)e[t.key]=0;return e}function R(e){const t=y[e],a=I();if(!t||typeof t!="object")return a;let l=0;for(const s of g){const n=Math.max(0,Number(t[s.key]||0)|0);a[s.key]=n,l+=n}return a.total=l,a}function S(e,{compact:t=!1}={}){const a=c(e),l=b[e]||"",s=l?P.get(l):null,n=R(e),p=g.filter(i=>n[i.key]>0).sort((i,w)=>n[w.key]-n[i.key]).slice(0,3),r=g.filter(i=>n[i.key]>0).map(i=>`${i.label}: ${n[i.key]}`).join(" \xB7 "),d=s?` is-reacted is-react-${s.key}`:"",m=k(s||g[0],18),u=s?s.label:"Th\xEDch";return`
      <div class="hd-react-bar${t?" is-compact":""}" data-pdoc-react-bar="${a}">
        <div class="hd-react-wrap">
          <div class="hd-react-pill-group">
            <button
              type="button"
              class="hd-react-main-btn${d}"
              data-pdoc-react-toggle="${a}"
              aria-pressed="${s?"true":"false"}"
              title="${s?`B\u1ECF c\u1EA3m x\xFAc (${c(u)})`:"Th\xEDch t\xE0i li\u1EC7u n\xE0y"}"
            >
              <span class="hd-react-btn-emoji" aria-hidden="true">${m}</span>
              <span class="hd-react-btn-text">${c(u)}</span>
            </button>
            <button
              type="button"
              class="hd-react-more-btn${d}"
              data-pdoc-react-open="${a}"
              aria-label="Ch\u1ECDn bi\u1EC3u t\u01B0\u1EE3ng c\u1EA3m x\xFAc"
              title="Ch\u1ECDn bi\u1EC3u t\u01B0\u1EE3ng c\u1EA3m x\xFAc"
            >
              <span aria-hidden="true">\u25BE</span>
            </button>
          </div>
          <div class="hd-react-dock" role="menu" aria-label="Bi\u1EC3u t\u01B0\u1EE3ng c\u1EA3m x\xFAc">
            ${g.map(i=>{const w=l===i.key;return`
                <button
                  type="button"
                  role="menuitem"
                  class="hd-react-emoji-btn${w?" is-active":""}"
                  data-pdoc-react-pick="${i.key}"
                  data-pdoc-react-item="${a}"
                  data-label="${c(i.label)}"
                  aria-label="${c(i.label)}"
                  aria-pressed="${w?"true":"false"}"
                >
                  <span aria-hidden="true">${k(i,28)}</span>
                </button>
              `}).join("")}
          </div>
        </div>
        ${n.total>0?`
              <div class="hd-react-summary" title="${c(r)}">
                <span class="hd-react-stack" aria-hidden="true">
                  ${p.map(i=>`<span class="hd-react-stack-dot">${k(i,20)}</span>`).join("")}
                </span>
                <span class="hd-react-total">${n.total}</span>
              </div>
            `:'<div class="hd-react-summary is-empty"></div>'}
      </div>
    `}function x(e=null){document.querySelectorAll(".hd-react-wrap.is-picker-open").forEach(t=>{t!==e&&t.classList.remove("is-picker-open")})}function E(e,t=!1){e&&document.querySelectorAll("[data-pdoc-react-bar]").forEach(a=>{if(a.getAttribute("data-pdoc-react-bar")!==e)return;const l=a.classList.contains("is-compact"),s=document.createElement("div");s.innerHTML=S(e,{compact:l});const n=s.firstElementChild;n&&(t&&n.classList.add("is-pop"),a.replaceWith(n))})}async function _(e,t=null){if(!e)return;const a=b[e]||"",l={...R(e)},s=t?a===t?"":t:a?"":"like",n={...l};a&&n[a]>0&&(n[a]-=1,n.total=Math.max(0,n.total-1)),s&&(n[s]=(n[s]||0)+1,n.total+=1),b[e]=s,y[e]=n,x(),E(e,!0);try{const p=M(!0),r=D(),d={"Content-Type":"application/json"};r&&(d.Authorization=`Bearer ${r}`);const m=await fetch("/api/public/reactions",{method:"POST",headers:d,body:JSON.stringify({itemId:e,reaction:s,reactorId:p})}),u=await m.json().catch(()=>null);if(m.ok&&u&&u.ok){b[e]=u.myReaction||"",y[e]=u.counts||I(),E(e,!1);return}}catch{}b[e]=a,y[e]=l,E(e,!1)}function H(e){const t=String(e?.fileType||"").toUpperCase(),a=String(e?.fileExt||"").toUpperCase().replace(".","");return t==="PDF"?{label:"PDF",badgeCls:"is-pdf",icon:"\u{1F4C4}"}:t==="WORD"?{label:a||"WORD",badgeCls:"is-word",icon:"\u{1F4DD}"}:t==="IMAGE"?{label:a||"\u1EA2NH",badgeCls:"is-image",icon:"\u{1F5BC}\uFE0F"}:{label:a||"FILE",badgeCls:"is-other",icon:"\u{1F4CE}"}}function q(){const e=$(o.query);return f.filter(t=>o.category!=="all"&&t.category!==o.category||o.format!=="all"&&String(t.fileType||"").toUpperCase()!==o.format?!1:e?$([t.title,t.categoryLabel,t.fileName,t.summary,t.fileType].join(" ")).includes(e):!0)}function N(){const e=f.length,t=[...O].sort((r,d)=>String(r.label||"").localeCompare(String(d.label||""),"vi",{sensitivity:"base"})),a=o.category==="all"?null:t.find(r=>r.id===o.category)||null,l=a?`${a.label} (${a.count||0})`:`T\u1EA5t c\u1EA3 ch\u1EE7 \u0111\u1EC1 (${t.length})`,s=$(o.catSearch),n=s?t.filter(r=>$(r.label).includes(s)):t;return`
      <div class="hd-hub-filters is-compact-bar">
        <div class="hd-hub-quick-rail" style="flex: 0 1 auto;">
          ${[{key:"all",label:"T\u1EA5t c\u1EA3"},{key:"PDF",label:"PDF"},{key:"WORD",label:"Word"},{key:"IMAGE",label:"H\xECnh \u1EA3nh"}].map(r=>{const d=r.key==="all"?e:f.filter(m=>String(m.fileType||"").toUpperCase()===r.key).length;return`
                <button
                  type="button"
                  class="hd-filter-pill${o.format===r.key?" is-active":""}"
                  data-pdoc-fmt="${r.key}"
                >
                  <span>${c(r.label)}</span>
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
            <span aria-hidden="true">\u{1F4C2}</span>
            <span class="hd-cat-trigger-label">${c(l)}</span>
            <span class="hd-cat-caret" aria-hidden="true">\u25BE</span>
          </button>
          <div class="hd-cat-menu" ${o.menuOpen?"":"hidden"}>
            <input
              type="search"
              class="hd-cat-search"
              placeholder="T\xECm ch\u1EE7 \u0111\u1EC1 t\xE0i li\u1EC7u..."
              value="${c(o.catSearch)}"
              data-pdoc-cat-search
              aria-label="T\xECm ch\u1EE7 \u0111\u1EC1 t\xE0i li\u1EC7u"
            />
            <div class="hd-cat-list">
              <button
                type="button"
                class="hd-cat-option${o.category==="all"?" is-active":""}"
                data-pdoc-cat="all"
              >
                <span class="hd-cat-option-name">T\u1EA5t c\u1EA3 ch\u1EE7 \u0111\u1EC1</span>
                <span class="hd-cat-option-count">${e}</span>
              </button>
              ${n.length>0?n.map(r=>`
                          <button
                            type="button"
                            class="hd-cat-option${o.category===r.id?" is-active":""}"
                            data-pdoc-cat="${c(r.id)}"
                          >
                            <span class="hd-cat-option-name">${c(r.label)}</span>
                            <span class="hd-cat-option-count">${r.count||0}</span>
                          </button>
                        `).join(""):'<div class="col-cat-empty">Kh\xF4ng t\xECm th\u1EA5y ch\u1EE7 \u0111\u1EC1 ph\xF9 h\u1EE3p</div>'}
            </div>
          </div>
        </div>

        <label class="hd-hub-search">
          <svg class="hd-hub-search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
            <circle cx="11" cy="11" r="7"></circle>
            <path d="m20 20-3.5-3.5"></path>
          </svg>
          <input
            type="search"
            placeholder="T\xECm t\xEAn t\xE0i li\u1EC7u, file PDF, Word..."
            value="${c(o.query)}"
            data-pdoc-search
            aria-label="T\xECm ki\u1EBFm t\xE0i li\u1EC7u"
          />
        </label>
      </div>
    `}function U(e){const t=T(e.fileUrl);if(!t)return"";const a=H(e),l=e.fileType==="IMAGE";return`
      <article class="pdoc-card">
        <button
          type="button"
          class="pdoc-card-visual ${a.badgeCls}"
          data-pdoc-open="${c(e.id)}"
          aria-label="Xem ${c(e.title)}"
        >
          ${l?`<img src="${c(t)}" alt="${c(e.title)}" class="pdoc-card-thumb" loading="lazy" />`:`
                <div class="pdoc-card-file-hero">
                  <span class="pdoc-file-emoji" aria-hidden="true">${a.icon}</span>
                  <div class="pdoc-file-meta-box">
                    <span class="pdoc-format-pill ${a.badgeCls}">${c(a.label)}</span>
                    ${e.fileSize?`<span class="pdoc-file-size">${c(e.fileSize)}</span>`:""}
                  </div>
                  <div class="pdoc-file-name-line">${c(e.fileName||"")}</div>
                </div>
              `}
          <span class="pdoc-corner-badge ${a.badgeCls}">${c(a.label)}</span>
        </button>

        <div class="pdoc-card-body">
          <div class="col-card-kicker-row">
            <span class="hd-html-kicker">${c(e.categoryLabel||"T\xE0i li\u1EC7u")}</span>
            ${e.createdAt?`<span class="col-card-date">${c(e.createdAt.split(" ")[0])}</span>`:""}
          </div>

          <h3 class="col-card-title">
            <button type="button" class="col-card-title-btn" data-pdoc-open="${c(e.id)}">${c(e.title)}</button>
          </h3>

          ${e.summary?`<p class="col-card-summary">${c(e.summary)}</p>`:""}

          <div class="pdoc-card-footer">
            ${S(e.id,{compact:!0})}
            <div class="pdoc-card-actions">
              <button type="button" class="col-open-btn" data-pdoc-open="${c(e.id)}">
                Xem tr\u1EF1c ti\u1EBFp
              </button>
              <a href="${c(t)}" download="${c(e.fileName||"")}" class="pdoc-dl-btn">
                T\u1EA3i v\u1EC1 \u2193
              </a>
            </div>
          </div>
        </div>
      </article>
    `}function h(e=null){const t=document.querySelector("[data-public-docs-hub]");if(!t)return;let a="";if(o.loading)a=`
        <div class="col-state-card">
          <div class="col-spinner" aria-hidden="true"></div>
          <strong>\u0110ang t\u1EA3i kho T\xE0i li\u1EC7u (PDF, Word, H\xECnh \u1EA3nh)...</strong>
          <p>Vui l\xF2ng ch\u1EDD trong gi\xE2y l\xE1t.</p>
        </div>
      `;else if(o.error)a=`
        <div class="col-state-card">
          <strong>Ch\u01B0a t\u1EA3i \u0111\u01B0\u1EE3c danh s\xE1ch t\xE0i li\u1EC7u</strong>
          <p>${c(o.error)}</p>
          <button type="button" class="col-open-btn" data-pdoc-reload>Th\u1EED t\u1EA3i l\u1EA1i</button>
        </div>
      `;else{const l=q();a=`
        ${N()}
        ${l.length>0?`<div class="pdoc-grid">${l.map(U).join("")}</div>`:`
              <div class="col-state-card">
                <div class="col-empty-icon" aria-hidden="true">\u{1F4C4}</div>
                <strong>${f.length===0?"Kho T\xE0i li\u1EC7u \u0111ang s\u1EB5n s\xE0ng \u0111\xF3n nh\u1EEFng t\u1EC7p \u0111\u1EA7u ti\xEAn":"Kh\xF4ng t\xECm th\u1EA5y t\xE0i li\u1EC7u ph\xF9 h\u1EE3p"}</strong>
                <p>${f.length===0?"Khi C\xF4 Mai Hu\u1EF3nh t\u1EA3i file PDF, Word ho\u1EB7c h\xECnh \u1EA3nh l\xEAn m\u1EE5c T\xE0i li\u1EC7u trong C\u1ED5ng l\u1EDBp h\u1ECDc, h\u1ECDc sinh s\u1EBD xem tr\u1EF1c ti\u1EBFp v\xE0 t\u1EA3i v\u1EC1 ngay t\u1EA1i \u0111\xE2y.":'B\u1EA1n th\u1EED \u0111\u1ED5i \u0111\u1ECBnh d\u1EA1ng, ch\u1ECDn "T\u1EA5t c\u1EA3 ch\u1EE7 \u0111\u1EC1" ho\u1EB7c t\xECm t\u1EEB kh\xF3a kh\xE1c nh\xE9.'}</p>
                ${f.length>0&&(o.category!=="all"||o.format!=="all"||o.query)?'<button type="button" class="col-open-btn" data-pdoc-reset>Xem t\u1EA5t c\u1EA3 t\xE0i li\u1EC7u</button>':""}
              </div>
            `}
      `}if(t.innerHTML=a,e==="search"){const l=t.querySelector("[data-pdoc-search]");if(l){l.focus();const s=l.value.length;try{l.setSelectionRange(s,s)}catch{}}}else if(e==="cat-search"){const l=t.querySelector("[data-pdoc-cat-search]");if(l){l.focus();const s=l.value.length;try{l.setSelectionRange(s,s)}catch{}}}}function F(){return window.mammoth&&typeof window.mammoth.convertToHtml=="function"?Promise.resolve(window.mammoth):v||(v=new Promise((e,t)=>{const a=document.createElement("script");a.src=W,a.async=!0,a.onload=()=>{window.mammoth&&typeof window.mammoth.convertToHtml=="function"?e(window.mammoth):t(new Error("Kh\xF4ng kh\u1EDFi t\u1EA1o \u0111\u01B0\u1EE3c tr\xECnh \u0111\u1ECDc Word."))},a.onerror=()=>t(new Error("Kh\xF4ng th\u1EC3 t\u1EA3i th\u01B0 vi\u1EC7n \u0111\u1ECDc file Word.")),document.head.appendChild(a)}),v)}function j(){const e=document.getElementById("pdoc-modal-body");if(!e)return;const t=f.find(n=>n.id===o.modalItemId);if(!t)return;const a=T(t.fileUrl),l=H(t);let s="";if(t.fileType==="IMAGE")s=`
        <div class="pdoc-modal-img-wrap">
          <img src="${c(a)}" alt="${c(t.title)}" class="pdoc-modal-img" />
        </div>
      `;else if(t.fileType==="PDF"){const n=`${a}#navpanes=0&view=FitH`;s=`
        <iframe src="${c(n)}" title="${c(t.title)}" class="pdoc-pdf-frame"></iframe>
      `}else t.fileType==="WORD"&&String(t.fileExt||"").toLowerCase()===".docx"?o.docxLoading?s=`
          <div class="col-state-card" style="margin-top:0;">
            <div class="col-spinner" aria-hidden="true"></div>
            <strong>\u0110ang m\u1EDF n\u1ED9i dung file Word...</strong>
            <p>Vui l\xF2ng ch\u1EDD trong gi\xE2y l\xE1t.</p>
          </div>
        `:o.docxHtml?s=`<div class="pdoc-docx-prose">${o.docxHtml}</div>`:s=`
          <div class="col-state-card" style="margin-top:0;">
            <div class="col-empty-icon" aria-hidden="true">\u{1F4DD}</div>
            <strong>${c(o.docxError||"T\u1EA3i file Word \u0111\u1EC3 xem \u0111\u1EA7y \u0111\u1EE7 \u0111\u1ECBnh d\u1EA1ng tr\xEAn m\xE1y")}</strong>
            <a href="${c(a)}" download="${c(t.fileName||"")}" class="crs-enter-btn">T\u1EA3i file Word v\u1EC1 m\xE1y \u2193</a>
          </div>
        `:s=`
        <div class="col-state-card" style="margin-top:0;">
          <div class="col-empty-icon" aria-hidden="true">${l.icon}</div>
          <strong>${c(t.fileName||t.title)}</strong>
          <p>\u0110\u1ECBnh d\u1EA1ng t\u1EC7p ${c(l.label)} \u2014 b\u1EA5m n\xFAt b\xEAn d\u01B0\u1EDBi \u0111\u1EC3 t\u1EA3i tr\u1EF1c ti\u1EBFp v\u1EC1 m\xE1y.</p>
          <a href="${c(a)}" download="${c(t.fileName||"")}" class="crs-enter-btn">T\u1EA3i file v\u1EC1 m\xE1y \u2193</a>
        </div>
      `;e.innerHTML=`
      <header class="col-modal-header">
        <div class="col-modal-heading">
          <div class="col-modal-tags">
            <span class="pdoc-format-pill ${l.badgeCls}">${c(l.label)}</span>
            <span class="hd-html-kicker">${c(t.categoryLabel||"T\xE0i li\u1EC7u")}</span>
            ${t.fileSize?`<span class="col-card-date">${c(t.fileSize)}</span>`:""}
          </div>
          <h2 id="pdoc-modal-title">${c(t.title)}</h2>
        </div>
        <div class="pdoc-modal-header-actions">
          <a href="${c(a)}" target="_blank" rel="noopener" class="hd-viewer-btn">M\u1EDF tab m\u1EDBi \u2197</a>
          <a href="${c(a)}" download="${c(t.fileName||"")}" class="pdoc-dl-btn">T\u1EA3i v\u1EC1 \u2193</a>
          <button type="button" class="hd-viewer-btn hd-viewer-btn--close" data-pdoc-modal-close aria-label="\u0110\xF3ng c\u1EEDa s\u1ED5">\u0110\xF3ng \xD7</button>
        </div>
      </header>

      <div class="pdoc-modal-body-scroll">
        ${t.summary?`<p class="pdoc-modal-summary">${c(t.summary)}</p>`:""}
        ${s}
        <div class="col-modal-reactions">
          <span class="col-modal-react-label">C\u1EA3m ngh\u0129 c\u1EE7a b\u1EA1n v\u1EC1 t\xE0i li\u1EC7u n\xE0y:</span>
          ${S(t.id,{compact:!1})}
        </div>
      </div>
    `}async function z(e){const t=f.find(s=>s.id===e),a=document.getElementById("pdoc-viewer-modal");if(!t||!a)return;o.modalItemId=t.id,o.docxHtml="",o.docxError="";const l=t.fileType==="WORD"&&String(t.fileExt||"").toLowerCase()===".docx";o.docxLoading=l,j();try{!a.open&&typeof a.showModal=="function"?a.showModal():a.setAttribute("open",""),document.documentElement.classList.add("is-modal-open")}catch{a.setAttribute("open","")}if(l){const s=t.id;try{const n=T(t.fileUrl),[p,r]=await Promise.all([F(),fetch(n)]);if(!r.ok)throw new Error("Kh\xF4ng t\u1EA3i \u0111\u01B0\u1EE3c n\u1ED9i dung file Word.");const d=await r.arrayBuffer(),m=await p.convertToHtml({arrayBuffer:d});if(o.modalItemId!==s)return;o.docxHtml=m?.value||"<p>(T\xE0i li\u1EC7u tr\u1ED1ng)</p>",o.docxLoading=!1}catch(n){if(o.modalItemId!==s)return;o.docxLoading=!1,o.docxError=n?.message||"Kh\xF4ng th\u1EC3 xem tr\u1EF1c ti\u1EBFp file Word n\xE0y; h\xE3y b\u1EA5m T\u1EA3i v\u1EC1."}j()}}function C(){const e=document.getElementById("pdoc-viewer-modal");if(o.modalItemId="",o.docxLoading=!1,document.documentElement.classList.remove("is-modal-open"),!!e)try{e.open&&typeof e.close=="function"?e.close():e.removeAttribute("open")}catch{e.removeAttribute("open")}}async function B(){o.loading=!0,o.error="",h();try{const e=M(!1),t=e?`?reactorId=${encodeURIComponent(e)}`:"",a=D(),l=a?{Authorization:`Bearer ${a}`}:{},s=await fetch(`/api/public/docs${t}`,{headers:l,cache:"no-store"}),n=await s.json().catch(()=>null);if(!s.ok||!n||!n.ok)throw new Error(n?.error||"Kh\xF4ng th\u1EC3 t\u1EA3i danh s\xE1ch t\xE0i li\u1EC7u.");O=Array.isArray(n.categories)&&n.categories.length?n.categories:A.map(p=>({...p})),f=Array.isArray(n.items)?n.items:[],y=n.reactions&&typeof n.reactions=="object"?n.reactions:Object.create(null),b=n.myReactions&&typeof n.myReactions=="object"?n.myReactions:Object.create(null),o.loading=!1,o.error=""}catch(e){o.loading=!1,o.error=e?.message||"L\u1ED7i k\u1EBFt n\u1ED1i m\xE1y ch\u1EE7."}h()}function K(){document.addEventListener("click",t=>{const a=t.target;if(!(a instanceof Element))return;const l=a.closest("[data-pdoc-react-pick]");if(l){t.preventDefault(),t.stopPropagation(),_(l.getAttribute("data-pdoc-react-item"),l.getAttribute("data-pdoc-react-pick"));return}const s=a.closest("[data-pdoc-react-open]");if(s){t.preventDefault(),t.stopPropagation();const u=s.closest(".hd-react-wrap"),i=u&&u.classList.contains("is-picker-open");x(),u&&!i&&u.classList.add("is-picker-open");return}const n=a.closest("[data-pdoc-react-toggle]");if(n){t.preventDefault(),t.stopPropagation(),_(n.getAttribute("data-pdoc-react-toggle"),null);return}if(a.closest(".hd-react-wrap")||x(),a.closest("[data-pdoc-cat-toggle]")){t.preventDefault(),o.menuOpen=!o.menuOpen,o.catSearch="",h(o.menuOpen?"cat-search":null);return}const p=a.closest("[data-pdoc-cat]");if(p){t.preventDefault(),o.category=p.getAttribute("data-pdoc-cat")||"all",o.menuOpen=!1,o.catSearch="",h();return}const r=a.closest("[data-pdoc-fmt]");if(r){t.preventDefault(),o.format=r.getAttribute("data-pdoc-fmt")||"all",h();return}if(o.menuOpen&&!a.closest(".hd-cat-dropdown")){o.menuOpen=!1,h();return}if(a.closest("[data-pdoc-reset]")){t.preventDefault(),o.category="all",o.format="all",o.query="",h();return}if(a.closest("[data-pdoc-reload]")){t.preventDefault(),B();return}const d=a.closest("[data-pdoc-open]");if(d){t.preventDefault(),z(d.getAttribute("data-pdoc-open"));return}if(a.closest("[data-pdoc-modal-close]")){t.preventDefault(),C();return}const m=document.getElementById("pdoc-viewer-modal");m&&a===m&&C()}),document.addEventListener("input",t=>{const a=t.target;a instanceof HTMLInputElement&&(a.matches("[data-pdoc-search]")?(o.query=a.value,h("search")):a.matches("[data-pdoc-cat-search]")&&(o.catSearch=a.value,h("cat-search")))}),document.addEventListener("keydown",t=>{const a=document.getElementById("pdoc-viewer-modal");t.key==="Escape"&&(a&&a.open?C():o.menuOpen&&(o.menuOpen=!1,h()))});const e=document.getElementById("pdoc-viewer-modal");e&&e.addEventListener("close",()=>{o.modalItemId="",o.docxLoading=!1,document.documentElement.classList.remove("is-modal-open")})}document.addEventListener("DOMContentLoaded",()=>{document.querySelector("[data-public-docs-hub]")&&(K(),B())})})();
