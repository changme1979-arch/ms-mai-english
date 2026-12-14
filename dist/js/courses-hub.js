(()=>{"use strict";const h={"from-rose-600 to-red-700":"linear-gradient(135deg, #E11D48, #9F1239)","from-blue-600 to-indigo-700":"linear-gradient(135deg, #2563EB, #1E40AF)","from-emerald-600 to-teal-700":"linear-gradient(135deg, #059669, #0F766E)","from-amber-500 to-orange-600":"linear-gradient(135deg, #F59E0B, #EA580C)","from-violet-600 to-purple-700":"linear-gradient(135deg, #7C3AED, #6D28D9)"},p={lecture:{label:"Bài giảng",cls:"is-lecture"},document:{label:"Tài liệu",cls:"is-document"},exam:{label:"Đề thi",cls:"is-exam"},link:{label:"Liên kết",cls:"is-link"}};let i=[],m=[];const r={classFilter:"all",query:"",loading:!0,error:"",modalCourseId:""};function n(t){return String(t||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function g(t){return String(t||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d").trim()}function f(t){const e=String(t||"").trim();return/^\/?(uploads|assets)\/[a-zA-Z0-9._/-]+\.(?:png|jpe?g|webp|gif|svg)$/i.test(e)?e.startsWith("/")?e:`/${e}`:""}function y(){for(const t of[window.sessionStorage,window.localStorage])try{if(!t)continue;const e=t.getItem("ms_mai_session_v2");if(!e)continue;const s=JSON.parse(e);if(s&&s.sessionToken&&s.currentUser)return s.currentUser}catch{}return null}function $(t,e){if(e==="all")return!0;const s=String(t?.targetClass||"").trim();return!s||s.toLowerCase()==="tất cả lớp"||s.toUpperCase()==="ALL"?!0:s.split(",").map(a=>a.trim()).filter(Boolean).includes(e)}function k(){const t=g(r.query);return i.filter(e=>{if(!$(e,r.classFilter))return!1;if(!t)return!0;const s=Array.isArray(e.units)?e.units.map(a=>`${a.title} ${(a.items||[]).map(c=>c.title).join(" ")}`).join(" "):"";return g([e.title,e.subtitle,e.targetClass,e.instructorName,e.weeklySchedule,s].join(" ")).includes(t)})}function C(){const t=y();if(!t)return"";const e=t.role==="teacher",s=e?`Cô đang đăng nhập với quyền Giáo viên (${t.name||"Cô Mai Huỳnh"}) — mọi khóa học cô đăng trong 4. Khóa học sẽ đồng bộ ngay tại đây.`:`Bạn đang đăng nhập tài khoản ${t.name||"Học sinh"} — bấm "Vào học ngay" trên bất kỳ khóa học nào để mở nội dung học.`;return`
      <div class="crs-session-banner">
        <span>✓ ${n(s)}</span>
        <a href="/lop-hoc/" class="crs-session-link">${e?"Mở quản lý Khóa học →":"Vào Cổng lớp học →"}</a>
      </div>
    `}function w(){const t=m.slice(0,8);return`
      <div class="hd-hub-filters is-compact-bar">
        <button
          type="button"
          class="hd-filter-pill${r.classFilter==="all"?" is-active":""}"
          data-crs-class="all"
        >
          <span>Tất cả khóa học</span>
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
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
            <circle cx="11" cy="11" r="7"></circle>
            <path d="m20 20-3.5-3.5"></path>
          </svg>
          <input
            type="search"
            placeholder="Tìm tên khóa học, lớp, chương học..."
            value="${n(r.query)}"
            data-crs-search
            aria-label="Tìm kiếm khóa học"
          />
        </label>
      </div>
    `}function E(t){const e=f(t.coverImage),s=h[t.gradient]||h["from-emerald-600 to-teal-700"],l=Array.isArray(t.units)?t.units:[],a=l.slice(0,3),c=Math.max(0,l.length-a.length);return`
      <article class="crs-card">
        <div class="crs-card-banner" style="background: ${n(s)}">
          ${e?`<img src="${n(e)}" alt="${n(t.title)}" class="crs-card-cover-img" loading="lazy" />`:'<div class="crs-card-banner-pattern" aria-hidden="true"></div>'}
          <div class="crs-card-banner-overlay">
            <div class="crs-card-top-badges">
              <span class="crs-class-pill">${n(t.targetClass||"Tất cả lớp")}</span>
              ${t.weeklySchedule?`<span class="crs-sched-pill">🗓️ ${n(t.weeklySchedule)}</span>`:""}
            </div>
            <div class="crs-banner-title-wrap">
              <span class="crs-instructor-line">${n(t.instructorName||"Cô Mai Huỳnh")}</span>
              <h3 class="crs-banner-title">${n(t.title)}</h3>
            </div>
          </div>
        </div>

        <div class="crs-card-body">
          ${t.subtitle?`<p class="crs-card-sub">${n(t.subtitle)}</p>`:""}

          <div class="crs-stats-row">
            <span class="crs-stat-chip">📚 ${Number(t.unitCount||0)} chương</span>
            <span class="crs-stat-chip">📝 ${Number(t.lessonCount||0)} nội dung</span>
            ${t.itemCounts?.exam>0?`<span class="crs-stat-chip">✅ ${t.itemCounts.exam} đề thi</span>`:""}
          </div>

          ${a.length>0?`
                <div class="crs-units-preview">
                  <div class="crs-units-preview-label">Nội dung nổi bật:</div>
                  <ul class="crs-units-list">
                    ${a.map(o=>`
                          <li>
                            <span class="crs-unit-dot" aria-hidden="true"></span>
                            <span class="crs-unit-name">${n(o.title)}</span>
                            <span class="crs-unit-count">${(o.items||[]).length} mục</span>
                          </li>
                        `).join("")}
                  </ul>
                  ${c>0?`<div class="crs-units-more">+ ${c} chương khác...</div>`:""}
                </div>
              `:'<p class="crs-units-empty">Đang cập nhật thêm bài giảng chi tiết...</p>'}

          <div class="crs-card-footer">
            <button type="button" class="col-open-btn" data-crs-open="${n(t.id)}">
              Xem lộ trình
            </button>
            <a href="/lop-hoc/" class="crs-enter-btn">
              Vào học ngay →
            </a>
          </div>
        </div>
      </article>
    `}function d(t=!1){const e=document.querySelector("[data-courses-hub]");if(!e)return;let s="";if(r.loading)s=`
        <div class="col-state-card">
          <div class="col-spinner" aria-hidden="true"></div>
          <strong>Đang tải danh sách khóa học từ Cổng lớp học...</strong>
          <p>Vui lòng chờ trong giây lát.</p>
        </div>
      `;else if(r.error)s=`
        <div class="col-state-card">
          <strong>Chưa tải được danh sách khóa học</strong>
          <p>${n(r.error)}</p>
          <button type="button" class="col-open-btn" data-crs-reload>Thử tải lại</button>
        </div>
      `;else{const l=k();s=`
        ${C()}
        ${w()}
        ${l.length>0?`<div class="crs-grid">${l.map(E).join("")}</div>`:`
              <div class="col-state-card">
                <div class="col-empty-icon" aria-hidden="true">🎓</div>
                <strong>${i.length===0?"Chưa có khóa học công khai nào được đăng":"Không tìm thấy khóa học phù hợp với bộ lọc"}</strong>
                <p>${i.length===0?"Khi Cô Mai Huỳnh tạo và bật xuất bản khóa học trong mục 4. Khóa học ở Cổng lớp học, khóa học sẽ tự động hiện ngay tại đây.":'Thử chọn "Tất cả khóa học" hoặc nhập từ khóa tìm kiếm khác nhé.'}</p>
                ${i.length>0&&(r.classFilter!=="all"||r.query)?'<button type="button" class="col-open-btn" data-crs-reset>Xem tất cả khóa học</button>':'<a href="/lop-hoc/" class="crs-enter-btn">Mở Cổng lớp học →</a>'}
              </div>
            `}
      `}if(e.innerHTML=s,t){const l=e.querySelector("[data-crs-search]");if(l){l.focus();const a=l.value.length;try{l.setSelectionRange(a,a)}catch{}}}}function A(t){const e=document.getElementById("crs-modal-body");if(!e||!t)return;const s=Array.isArray(t.units)?t.units:[],l=Array.isArray(t.schedule)?t.schedule:[];e.innerHTML=`
      <header class="col-modal-header">
        <div class="col-modal-heading">
          <div class="col-modal-tags">
            <span class="hd-html-kicker">${n(t.targetClass||"Tất cả lớp")}</span>
            ${t.weeklySchedule?`<span class="col-featured-pill is-inline">🗓️ ${n(t.weeklySchedule)}</span>`:""}
          </div>
          <h2 id="crs-modal-title">${n(t.title)}</h2>
          <p class="crs-modal-meta-line">Giảng dạy: <strong>${n(t.instructorName||"Cô Mai Huỳnh")}</strong> · ${Number(t.unitCount||0)} chương · ${Number(t.lessonCount||0)} nội dung học</p>
        </div>
        <button type="button" class="hd-viewer-btn hd-viewer-btn--close" data-crs-modal-close aria-label="Đóng cửa sổ">Đóng ×</button>
      </header>

      <div class="crs-modal-body-scroll">
        ${t.subtitle?`<p class="crs-modal-subtitle">${n(t.subtitle)}</p>`:""}

        ${l.length>0?`
              <div class="crs-modal-section">
                <h3 class="crs-modal-section-title">Lịch học dự kiến</h3>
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
          <h3 class="crs-modal-section-title">Lộ trình chương &amp; bài học</h3>
          ${s.length===0?'<p class="crs-units-empty">Nội dung chi tiết của khóa học đang được cô Mai cập nhật.</p>':`
                <div class="crs-syllabus-units">
                  ${s.map((a,c)=>`
                        <div class="crs-syllabus-unit">
                          <div class="crs-syllabus-unit-head">
                            <strong>${n(a.title||`Chương ${c+1}`)}</strong>
                            <span>${(a.items||[]).length} mục</span>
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
                              `:'<div class="crs-syllabus-unit-empty">Chưa có mục bài học trong chương này</div>'}
                        </div>
                      `).join("")}
                </div>
              `}
        </div>

        <div class="crs-modal-cta-bar">
          <span>Để mở video, bài giảng, tải tài liệu và làm đề thi trong khóa học này:</span>
          <a href="/lop-hoc/" class="crs-enter-btn">Đăng nhập / Vào Cổng lớp học →</a>
        </div>
      </div>
    `}function L(t){const e=i.find(l=>l.id===t),s=document.getElementById("course-detail-modal");if(!(!e||!s)){r.modalCourseId=e.id,A(e);try{!s.open&&typeof s.showModal=="function"?s.showModal():s.setAttribute("open",""),document.documentElement.classList.add("is-modal-open")}catch{s.setAttribute("open","")}}}function u(){const t=document.getElementById("course-detail-modal");if(r.modalCourseId="",document.documentElement.classList.remove("is-modal-open"),!!t)try{t.open&&typeof t.close=="function"?t.close():t.removeAttribute("open")}catch{t.removeAttribute("open")}}async function v(){r.loading=!0,r.error="",d();try{const t=await fetch("/api/public/courses",{cache:"no-store"}),e=await t.json().catch(()=>null);if(!t.ok||!e||!e.ok)throw new Error(e?.error||"Không thể tải danh sách khóa học.");i=Array.isArray(e.courses)?e.courses:[],m=Array.isArray(e.classes)?e.classes:[],r.loading=!1,r.error=""}catch(t){r.loading=!1,r.error=t?.message||"Lỗi kết nối máy chủ."}d()}function S(){document.addEventListener("click",e=>{const s=e.target;if(!(s instanceof Element))return;const l=s.closest("[data-crs-class]");if(l){e.preventDefault(),r.classFilter=l.getAttribute("data-crs-class")||"all",d();return}if(s.closest("[data-crs-reset]")){e.preventDefault(),r.classFilter="all",r.query="",d();return}if(s.closest("[data-crs-reload]")){e.preventDefault(),v();return}const a=s.closest("[data-crs-open]");if(a){e.preventDefault(),L(a.getAttribute("data-crs-open"));return}if(s.closest("[data-crs-modal-close]")){e.preventDefault(),u();return}const c=document.getElementById("course-detail-modal");c&&s===c&&u()}),document.addEventListener("input",e=>{const s=e.target;s instanceof HTMLInputElement&&s.matches("[data-crs-search]")&&(r.query=s.value,d(!0))}),document.addEventListener("keydown",e=>{const s=document.getElementById("course-detail-modal");e.key==="Escape"&&s&&s.open&&u()});const t=document.getElementById("course-detail-modal");t&&t.addEventListener("close",()=>{r.modalCourseId="",document.documentElement.classList.remove("is-modal-open")})}document.addEventListener("DOMContentLoaded",()=>{document.querySelector("[data-courses-hub]")&&(S(),v())})})();
