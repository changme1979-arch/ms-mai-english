(()=>{"use strict";const h={"from-rose-600 to-red-700":"linear-gradient(135deg, #E11D48, #9F1239)","from-blue-600 to-indigo-700":"linear-gradient(135deg, #2563EB, #1E40AF)","from-emerald-600 to-teal-700":"linear-gradient(135deg, #059669, #0F766E)","from-amber-500 to-orange-600":"linear-gradient(135deg, #F59E0B, #EA580C)","from-violet-600 to-purple-700":"linear-gradient(135deg, #7C3AED, #6D28D9)"},p={lecture:{label:"B\xE0i gi\u1EA3ng",cls:"is-lecture"},document:{label:"T\xE0i li\u1EC7u",cls:"is-document"},exam:{label:"\u0110\u1EC1 thi",cls:"is-exam"},link:{label:"Li\xEAn k\u1EBFt",cls:"is-link"}};let i=[],m=[];const r={classFilter:"all",query:"",loading:!0,error:"",modalCourseId:""};function n(t){return String(t||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function g(t){return String(t||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d").trim()}function f(t){const e=String(t||"").trim();return/^\/?(uploads|assets)\/[a-zA-Z0-9._/-]+\.(?:png|jpe?g|webp|gif|svg)$/i.test(e)?e.startsWith("/")?e:`/${e}`:""}function y(){for(const t of[window.sessionStorage,window.localStorage])try{if(!t)continue;const e=t.getItem("ms_mai_session_v2");if(!e)continue;const s=JSON.parse(e);if(s&&s.sessionToken&&s.currentUser)return s.currentUser}catch{}return null}function $(t,e){if(e==="all")return!0;const s=String(t?.targetClass||"").trim();return!s||s.toLowerCase()==="t\u1EA5t c\u1EA3 l\u1EDBp"||s.toUpperCase()==="ALL"?!0:s.split(",").map(a=>a.trim()).filter(Boolean).includes(e)}function k(){const t=g(r.query);return i.filter(e=>{if(!$(e,r.classFilter))return!1;if(!t)return!0;const s=Array.isArray(e.units)?e.units.map(a=>`${a.title} ${(a.items||[]).map(c=>c.title).join(" ")}`).join(" "):"";return g([e.title,e.subtitle,e.targetClass,e.instructorName,e.weeklySchedule,s].join(" ")).includes(t)})}function C(){const t=y();if(!t)return"";const e=t.role==="teacher",s=e?`C\xF4 \u0111ang \u0111\u0103ng nh\u1EADp v\u1EDBi quy\u1EC1n Gi\xE1o vi\xEAn (${t.name||"C\xF4 Mai Hu\u1EF3nh"}) \u2014 m\u1ECDi kh\xF3a h\u1ECDc c\xF4 \u0111\u0103ng trong 4. Kh\xF3a h\u1ECDc s\u1EBD \u0111\u1ED3ng b\u1ED9 ngay t\u1EA1i \u0111\xE2y.`:`B\u1EA1n \u0111ang \u0111\u0103ng nh\u1EADp t\xE0i kho\u1EA3n ${t.name||"H\u1ECDc sinh"} \u2014 b\u1EA5m "V\xE0o h\u1ECDc ngay" tr\xEAn b\u1EA5t k\u1EF3 kh\xF3a h\u1ECDc n\xE0o \u0111\u1EC3 m\u1EDF n\u1ED9i dung h\u1ECDc.`;return`
      <div class="crs-session-banner">
        <span>\u2713 ${n(s)}</span>
        <a href="/lop-hoc/" class="crs-session-link">${e?"M\u1EDF qu\u1EA3n l\xFD Kh\xF3a h\u1ECDc \u2192":"V\xE0o C\u1ED5ng l\u1EDBp h\u1ECDc \u2192"}</a>
      </div>
    `}function w(){const t=m.slice(0,8);return`
      <div class="hd-hub-filters is-compact-bar">
        <button
          type="button"
          class="hd-filter-pill${r.classFilter==="all"?" is-active":""}"
          data-crs-class="all"
        >
          <span>T\u1EA5t c\u1EA3 kh\xF3a h\u1ECDc</span>
          <span class="hd-filter-count">${i.length}</span>
        </button>

        ${t.length>0?`
              <div class="hd-hub-quick-rail">
                ${t.map(e=>`
                      <button
                        type="button"
                        class="hd-filter-pill${r.classFilter===e?" is-active":""}"
                        data-crs-class="${n(e)}"
                      >
                        <span>${n(e)}</span>
                      </button>
                    `).join("")}
              </div>
            `:""}

        <label class="hd-hub-search">
          <svg class="hd-hub-search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
            <circle cx="11" cy="11" r="7"></circle>
            <path d="m20 20-3.5-3.5"></path>
          </svg>
          <input
            type="search"
            placeholder="T\xECm t\xEAn kh\xF3a h\u1ECDc, l\u1EDBp, ch\u01B0\u01A1ng h\u1ECDc..."
            value="${n(r.query)}"
            data-crs-search
            aria-label="T\xECm ki\u1EBFm kh\xF3a h\u1ECDc"
          />
        </label>
      </div>
    `}function E(t){const e=f(t.coverImage),s=h[t.gradient]||h["from-emerald-600 to-teal-700"],l=Array.isArray(t.units)?t.units:[],a=l.slice(0,3),c=Math.max(0,l.length-a.length);return`
      <article class="crs-card">
        <div class="crs-card-banner" style="background: ${n(s)}">
          ${e?`<img src="${n(e)}" alt="${n(t.title)}" class="crs-card-cover-img" loading="lazy" />`:'<div class="crs-card-banner-pattern" aria-hidden="true"></div>'}
          <div class="crs-card-banner-overlay">
            <div class="crs-card-top-badges">
              <span class="crs-class-pill">${n(t.targetClass||"T\u1EA5t c\u1EA3 l\u1EDBp")}</span>
              ${t.weeklySchedule?`<span class="crs-sched-pill">\u{1F5D3}\uFE0F ${n(t.weeklySchedule)}</span>`:""}
            </div>
            <div class="crs-banner-title-wrap">
              <span class="crs-instructor-line">${n(t.instructorName||"C\xF4 Mai Hu\u1EF3nh")}</span>
              <h3 class="crs-banner-title">${n(t.title)}</h3>
            </div>
          </div>
        </div>

        <div class="crs-card-body">
          ${t.subtitle?`<p class="crs-card-sub">${n(t.subtitle)}</p>`:""}

          <div class="crs-stats-row">
            <span class="crs-stat-chip">\u{1F4DA} ${Number(t.unitCount||0)} ch\u01B0\u01A1ng</span>
            <span class="crs-stat-chip">\u{1F4DD} ${Number(t.lessonCount||0)} n\u1ED9i dung</span>
            ${t.itemCounts?.exam>0?`<span class="crs-stat-chip">\u2705 ${t.itemCounts.exam} \u0111\u1EC1 thi</span>`:""}
          </div>

          ${a.length>0?`
                <div class="crs-units-preview">
                  <div class="crs-units-preview-label">N\u1ED9i dung n\u1ED5i b\u1EADt:</div>
                  <ul class="crs-units-list">
                    ${a.map(o=>`
                          <li>
                            <span class="crs-unit-dot" aria-hidden="true"></span>
                            <span class="crs-unit-name">${n(o.title)}</span>
                            <span class="crs-unit-count">${(o.items||[]).length} m\u1EE5c</span>
                          </li>
                        `).join("")}
                  </ul>
                  ${c>0?`<div class="crs-units-more">+ ${c} ch\u01B0\u01A1ng kh\xE1c...</div>`:""}
                </div>
              `:'<p class="crs-units-empty">\u0110ang c\u1EADp nh\u1EADt th\xEAm b\xE0i gi\u1EA3ng chi ti\u1EBFt...</p>'}

          <div class="crs-card-footer">
            <button type="button" class="col-open-btn" data-crs-open="${n(t.id)}">
              Xem l\u1ED9 tr\xECnh
            </button>
            <a href="/lop-hoc/" class="crs-enter-btn">
              V\xE0o h\u1ECDc ngay \u2192
            </a>
          </div>
        </div>
      </article>
    `}function d(t=!1){const e=document.querySelector("[data-courses-hub]");if(!e)return;let s="";if(r.loading)s=`
        <div class="col-state-card">
          <div class="col-spinner" aria-hidden="true"></div>
          <strong>\u0110ang t\u1EA3i danh s\xE1ch kh\xF3a h\u1ECDc t\u1EEB C\u1ED5ng l\u1EDBp h\u1ECDc...</strong>
          <p>Vui l\xF2ng ch\u1EDD trong gi\xE2y l\xE1t.</p>
        </div>
      `;else if(r.error)s=`
        <div class="col-state-card">
          <strong>Ch\u01B0a t\u1EA3i \u0111\u01B0\u1EE3c danh s\xE1ch kh\xF3a h\u1ECDc</strong>
          <p>${n(r.error)}</p>
          <button type="button" class="col-open-btn" data-crs-reload>Th\u1EED t\u1EA3i l\u1EA1i</button>
        </div>
      `;else{const l=k();s=`
        ${C()}
        ${w()}
        ${l.length>0?`<div class="crs-grid">${l.map(E).join("")}</div>`:`
              <div class="col-state-card">
                <div class="col-empty-icon" aria-hidden="true">\u{1F393}</div>
                <strong>${i.length===0?"Ch\u01B0a c\xF3 kh\xF3a h\u1ECDc c\xF4ng khai n\xE0o \u0111\u01B0\u1EE3c \u0111\u0103ng":"Kh\xF4ng t\xECm th\u1EA5y kh\xF3a h\u1ECDc ph\xF9 h\u1EE3p v\u1EDBi b\u1ED9 l\u1ECDc"}</strong>
                <p>${i.length===0?"Khi C\xF4 Mai Hu\u1EF3nh t\u1EA1o v\xE0 b\u1EADt xu\u1EA5t b\u1EA3n kh\xF3a h\u1ECDc trong m\u1EE5c 4. Kh\xF3a h\u1ECDc \u1EDF C\u1ED5ng l\u1EDBp h\u1ECDc, kh\xF3a h\u1ECDc s\u1EBD t\u1EF1 \u0111\u1ED9ng hi\u1EC7n ngay t\u1EA1i \u0111\xE2y.":'Th\u1EED ch\u1ECDn "T\u1EA5t c\u1EA3 kh\xF3a h\u1ECDc" ho\u1EB7c nh\u1EADp t\u1EEB kh\xF3a t\xECm ki\u1EBFm kh\xE1c nh\xE9.'}</p>
                ${i.length>0&&(r.classFilter!=="all"||r.query)?'<button type="button" class="col-open-btn" data-crs-reset>Xem t\u1EA5t c\u1EA3 kh\xF3a h\u1ECDc</button>':'<a href="/lop-hoc/" class="crs-enter-btn">M\u1EDF C\u1ED5ng l\u1EDBp h\u1ECDc \u2192</a>'}
              </div>
            `}
      `}if(e.innerHTML=s,t){const l=e.querySelector("[data-crs-search]");if(l){l.focus();const a=l.value.length;try{l.setSelectionRange(a,a)}catch{}}}}function A(t){const e=document.getElementById("crs-modal-body");if(!e||!t)return;const s=Array.isArray(t.units)?t.units:[],l=Array.isArray(t.schedule)?t.schedule:[];e.innerHTML=`
      <header class="col-modal-header">
        <div class="col-modal-heading">
          <div class="col-modal-tags">
            <span class="hd-html-kicker">${n(t.targetClass||"T\u1EA5t c\u1EA3 l\u1EDBp")}</span>
            ${t.weeklySchedule?`<span class="col-featured-pill is-inline">\u{1F5D3}\uFE0F ${n(t.weeklySchedule)}</span>`:""}
          </div>
          <h2 id="crs-modal-title">${n(t.title)}</h2>
          <p class="crs-modal-meta-line">Gi\u1EA3ng d\u1EA1y: <strong>${n(t.instructorName||"C\xF4 Mai Hu\u1EF3nh")}</strong> \xB7 ${Number(t.unitCount||0)} ch\u01B0\u01A1ng \xB7 ${Number(t.lessonCount||0)} n\u1ED9i dung h\u1ECDc</p>
        </div>
        <button type="button" class="hd-viewer-btn hd-viewer-btn--close" data-crs-modal-close aria-label="\u0110\xF3ng c\u1EEDa s\u1ED5">\u0110\xF3ng \xD7</button>
      </header>

      <div class="crs-modal-body-scroll">
        ${t.subtitle?`<p class="crs-modal-subtitle">${n(t.subtitle)}</p>`:""}

        ${l.length>0?`
              <div class="crs-modal-section">
                <h3 class="crs-modal-section-title">L\u1ECBch h\u1ECDc d\u1EF1 ki\u1EBFn</h3>
                <div class="crs-sched-list">
                  ${l.map(a=>`
                        <div class="crs-sched-item">
                          <span class="crs-sched-day">${n([a.dayLabel,a.dayNumber].filter(Boolean).join(" "))}</span>
                          <span class="crs-sched-time">${n(a.time||"")}</span>
                          <div class="crs-sched-copy">
                            <strong>${n(a.title)}</strong>
                            ${a.subtitle?`<small>${n(a.subtitle)}</small>`:""}
                          </div>
                        </div>
                      `).join("")}
                </div>
              </div>
            `:""}

        <div class="crs-modal-section">
          <h3 class="crs-modal-section-title">L\u1ED9 tr\xECnh ch\u01B0\u01A1ng &amp; b\xE0i h\u1ECDc</h3>
          ${s.length===0?'<p class="crs-units-empty">N\u1ED9i dung chi ti\u1EBFt c\u1EE7a kh\xF3a h\u1ECDc \u0111ang \u0111\u01B0\u1EE3c c\xF4 Mai c\u1EADp nh\u1EADt.</p>':`
                <div class="crs-syllabus-units">
                  ${s.map((a,c)=>`
                        <div class="crs-syllabus-unit">
                          <div class="crs-syllabus-unit-head">
                            <strong>${n(a.title||`Ch\u01B0\u01A1ng ${c+1}`)}</strong>
                            <span>${(a.items||[]).length} m\u1EE5c</span>
                          </div>
                          ${(a.items||[]).length>0?`
                                <ul class="crs-syllabus-items">
                                  ${a.items.map(o=>{const b=p[o.type]||p.lecture;return`
                                        <li>
                                          <span class="crs-item-type ${b.cls}">${n(b.label)}</span>
                                          <span class="crs-item-title">${n(o.title)}</span>
                                          ${o.duration?`<span class="crs-item-dur">${n(o.duration)}</span>`:""}
                                        </li>
                                      `}).join("")}
                                </ul>
                              `:'<div class="crs-syllabus-unit-empty">Ch\u01B0a c\xF3 m\u1EE5c b\xE0i h\u1ECDc trong ch\u01B0\u01A1ng n\xE0y</div>'}
                        </div>
                      `).join("")}
                </div>
              `}
        </div>

        <div class="crs-modal-cta-bar">
          <span>\u0110\u1EC3 m\u1EDF video, b\xE0i gi\u1EA3ng, t\u1EA3i t\xE0i li\u1EC7u v\xE0 l\xE0m \u0111\u1EC1 thi trong kh\xF3a h\u1ECDc n\xE0y:</span>
          <a href="/lop-hoc/" class="crs-enter-btn">\u0110\u0103ng nh\u1EADp / V\xE0o C\u1ED5ng l\u1EDBp h\u1ECDc \u2192</a>
        </div>
      </div>
    `}function L(t){const e=i.find(l=>l.id===t),s=document.getElementById("course-detail-modal");if(!(!e||!s)){r.modalCourseId=e.id,A(e);try{!s.open&&typeof s.showModal=="function"?s.showModal():s.setAttribute("open",""),document.documentElement.classList.add("is-modal-open")}catch{s.setAttribute("open","")}}}function u(){const t=document.getElementById("course-detail-modal");if(r.modalCourseId="",document.documentElement.classList.remove("is-modal-open"),!!t)try{t.open&&typeof t.close=="function"?t.close():t.removeAttribute("open")}catch{t.removeAttribute("open")}}async function v(){r.loading=!0,r.error="",d();try{const t=await fetch("/api/public/courses",{cache:"no-store"}),e=await t.json().catch(()=>null);if(!t.ok||!e||!e.ok)throw new Error(e?.error||"Kh\xF4ng th\u1EC3 t\u1EA3i danh s\xE1ch kh\xF3a h\u1ECDc.");i=Array.isArray(e.courses)?e.courses:[],m=Array.isArray(e.classes)?e.classes:[],r.loading=!1,r.error=""}catch(t){r.loading=!1,r.error=t?.message||"L\u1ED7i k\u1EBFt n\u1ED1i m\xE1y ch\u1EE7."}d()}function S(){document.addEventListener("click",e=>{const s=e.target;if(!(s instanceof Element))return;const l=s.closest("[data-crs-class]");if(l){e.preventDefault(),r.classFilter=l.getAttribute("data-crs-class")||"all",d();return}if(s.closest("[data-crs-reset]")){e.preventDefault(),r.classFilter="all",r.query="",d();return}if(s.closest("[data-crs-reload]")){e.preventDefault(),v();return}const a=s.closest("[data-crs-open]");if(a){e.preventDefault(),L(a.getAttribute("data-crs-open"));return}if(s.closest("[data-crs-modal-close]")){e.preventDefault(),u();return}const c=document.getElementById("course-detail-modal");c&&s===c&&u()}),document.addEventListener("input",e=>{const s=e.target;s instanceof HTMLInputElement&&s.matches("[data-crs-search]")&&(r.query=s.value,d(!0))}),document.addEventListener("keydown",e=>{const s=document.getElementById("course-detail-modal");e.key==="Escape"&&s&&s.open&&u()});const t=document.getElementById("course-detail-modal");t&&t.addEventListener("close",()=>{r.modalCourseId="",document.documentElement.classList.remove("is-modal-open")})}document.addEventListener("DOMContentLoaded",()=>{document.querySelector("[data-courses-hub]")&&(S(),v())})})();
