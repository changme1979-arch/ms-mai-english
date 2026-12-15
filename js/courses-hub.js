/* ==========================================================================
   Ms. Mai Huynh English — Public Courses Hub (js/courses-hub.js)
   Syncs live with courses managed in Admin Tab 4 via GET /api/public/courses
   ========================================================================== */

(() => {
  'use strict';

  const GRADIENT_CSS = {
    'from-rose-600 to-red-700': 'linear-gradient(135deg, #E11D48, #9F1239)',
    'from-blue-600 to-indigo-700': 'linear-gradient(135deg, #2563EB, #1E40AF)',
    'from-emerald-600 to-teal-700': 'linear-gradient(135deg, #059669, #0F766E)',
    'from-amber-500 to-orange-600': 'linear-gradient(135deg, #F59E0B, #EA580C)',
    'from-violet-600 to-purple-700': 'linear-gradient(135deg, #7C3AED, #6D28D9)',
  };

  const ITEM_TYPE_LABEL = {
    lecture: { label: 'Bài giảng', cls: 'is-lecture' },
    document: { label: 'Tài liệu', cls: 'is-document' },
    exam: { label: 'Đề thi', cls: 'is-exam' },
    link: { label: 'Liên kết', cls: 'is-link' },
  };

  let allCourses = [];
  let allClasses = [];

  const hubState = {
    classFilter: 'all',
    query: '',
    loading: true,
    error: '',
    modalCourseId: '',
  };

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function normalizeText(str) {
    return String(str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .trim();
  }

  function safeCoverPath(raw) {
    const clean = String(raw || '').trim();
    if (/^\/?(uploads|assets)\/[a-zA-Z0-9._/-]+\.(?:png|jpe?g|webp|gif|svg)$/i.test(clean)) {
      return clean.startsWith('/') ? clean : `/${clean}`;
    }
    return '';
  }

  function getStoredSessionUser() {
    for (const store of [window.sessionStorage, window.localStorage]) {
      try {
        if (!store) continue;
        const raw = store.getItem('ms_mai_session_v2');
        if (!raw) continue;
        const parsed = JSON.parse(raw);
        if (parsed && parsed.sessionToken && parsed.currentUser) {
          return parsed.currentUser;
        }
      } catch (_) {}
    }
    return null;
  }

  function courseMatchesClass(course, cls) {
    if (cls === 'all') return true;
    const raw = String(course?.targetClass || '').trim();
    if (!raw || raw.toLowerCase() === 'tất cả lớp' || raw.toUpperCase() === 'ALL') {
      return true;
    }
    const parts = raw.split(',').map((p) => p.trim()).filter(Boolean);
    return parts.includes(cls);
  }

  function filterCourses() {
    const q = normalizeText(hubState.query);
    return allCourses.filter((c) => {
      if (!courseMatchesClass(c, hubState.classFilter)) return false;
      if (!q) return true;
      const unitNames = Array.isArray(c.units)
        ? c.units.map((u) => `${u.title} ${(u.items || []).map((i) => i.title).join(' ')}`).join(' ')
        : '';
      const hay = normalizeText(
        [c.title, c.subtitle, c.targetClass, c.instructorName, c.weeklySchedule, unitNames].join(' ')
      );
      return hay.includes(q);
    });
  }

  function renderSessionBanner() {
    const user = getStoredSessionUser();
    if (!user) return '';
    const isTeacher = user.role === 'teacher';
    const label = isTeacher
      ? `Cô đang đăng nhập với quyền Giáo viên (${user.name || 'Cô Mai Huỳnh'}) — mọi khóa học cô đăng trong 4. Khóa học sẽ đồng bộ ngay tại đây.`
      : `Bạn đang đăng nhập tài khoản ${user.name || 'Học sinh'} — bấm "Vào học ngay" trên bất kỳ khóa học nào để mở nội dung học.`;
    return `
      <div class="crs-session-banner">
        <span>✓ ${escapeHtml(label)}</span>
        <a href="/lop-hoc/" class="crs-session-link">${isTeacher ? 'Mở quản lý Khóa học →' : 'Vào Cổng lớp học →'}</a>
      </div>
    `;
  }

  function renderFilterBar() {
    const classPills = allClasses.slice(0, 8);
    return `
      <div class="hd-hub-filters is-compact-bar">
        <button
          type="button"
          class="hd-filter-pill${hubState.classFilter === 'all' ? ' is-active' : ''}"
          data-crs-class="all"
        >
          <span>Tất cả khóa học</span>
          <span class="hd-filter-count">${allCourses.length}</span>
        </button>

        ${
          classPills.length > 0
            ? `
              <div class="hd-hub-quick-rail">
                ${classPills
                  .map(
                    (cls) => `
                      <button
                        type="button"
                        class="hd-filter-pill${hubState.classFilter === cls ? ' is-active' : ''}"
                        data-crs-class="${escapeHtml(cls)}"
                      >
                        <span>${escapeHtml(cls)}</span>
                      </button>
                    `
                  )
                  .join('')}
              </div>
            `
            : ''
        }

        <label class="hd-hub-search">
          <svg class="hd-hub-search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
            <circle cx="11" cy="11" r="7"></circle>
            <path d="m20 20-3.5-3.5"></path>
          </svg>
          <input
            type="search"
            placeholder="Tìm tên khóa học, lớp, chương học..."
            value="${escapeHtml(hubState.query)}"
            data-crs-search
            aria-label="Tìm kiếm khóa học"
          />
        </label>
      </div>
    `;
  }

  function renderCourseCard(course) {
    const coverUrl = safeCoverPath(course.coverImage);
    const gradBg = GRADIENT_CSS[course.gradient] || GRADIENT_CSS['from-emerald-600 to-teal-700'];
    const units = Array.isArray(course.units) ? course.units : [];
    const previewUnits = units.slice(0, 3);
    const extraUnits = Math.max(0, units.length - previewUnits.length);

    return `
      <article class="crs-card">
        <div class="crs-card-banner" style="background: ${escapeHtml(gradBg)}">
          ${
            coverUrl
              ? `<img src="${escapeHtml(coverUrl)}" alt="${escapeHtml(course.title)}" class="crs-card-cover-img" loading="lazy" />`
              : `<div class="crs-card-banner-pattern" aria-hidden="true"></div>`
          }
          <div class="crs-card-banner-overlay">
            <div class="crs-card-top-badges">
              <span class="crs-class-pill">${escapeHtml(course.targetClass || 'Tất cả lớp')}</span>
              ${course.weeklySchedule ? `<span class="crs-sched-pill">🗓️ ${escapeHtml(course.weeklySchedule)}</span>` : ''}
            </div>
            <div class="crs-banner-title-wrap">
              <span class="crs-instructor-line">${escapeHtml(course.instructorName || 'Cô Mai Huỳnh')}</span>
              <h3 class="crs-banner-title">${escapeHtml(course.title)}</h3>
            </div>
          </div>
        </div>

        <div class="crs-card-body">
          ${course.subtitle ? `<p class="crs-card-sub">${escapeHtml(course.subtitle)}</p>` : ''}

          <div class="crs-stats-row">
            <span class="crs-stat-chip">📚 ${Number(course.unitCount || 0)} chương</span>
            <span class="crs-stat-chip">📝 ${Number(course.lessonCount || 0)} nội dung</span>
            ${
              course.itemCounts?.exam > 0
                ? `<span class="crs-stat-chip">✅ ${course.itemCounts.exam} đề thi</span>`
                : ''
            }
          </div>

          ${
            previewUnits.length > 0
              ? `
                <div class="crs-units-preview">
                  <div class="crs-units-preview-label">Nội dung nổi bật:</div>
                  <ul class="crs-units-list">
                    ${previewUnits
                      .map(
                        (u) => `
                          <li>
                            <span class="crs-unit-dot" aria-hidden="true"></span>
                            <span class="crs-unit-name">${escapeHtml(u.title)}</span>
                            <span class="crs-unit-count">${(u.items || []).length} mục</span>
                          </li>
                        `
                      )
                      .join('')}
                  </ul>
                  ${extraUnits > 0 ? `<div class="crs-units-more">+ ${extraUnits} chương khác...</div>` : ''}
                </div>
              `
              : '<p class="crs-units-empty">Đang cập nhật thêm bài giảng chi tiết...</p>'
          }

          <div class="crs-card-footer">
            <button type="button" class="col-open-btn" data-crs-open="${escapeHtml(course.id)}">
              Xem lộ trình
            </button>
            <a href="/lop-hoc/" class="crs-enter-btn">
              Vào học ngay →
            </a>
          </div>
        </div>
      </article>
    `;
  }

  function renderHub(preserveSearchFocus = false) {
    const root = document.querySelector('[data-courses-hub]');
    if (!root) return;

    let html = '';
    if (hubState.loading) {
      html = `
        <div class="col-state-card">
          <div class="col-spinner" aria-hidden="true"></div>
          <strong>Đang tải danh sách khóa học từ Cổng lớp học...</strong>
          <p>Vui lòng chờ trong giây lát.</p>
        </div>
      `;
    } else if (hubState.error) {
      html = `
        <div class="col-state-card">
          <strong>Chưa tải được danh sách khóa học</strong>
          <p>${escapeHtml(hubState.error)}</p>
          <button type="button" class="col-open-btn" data-crs-reload>Thử tải lại</button>
        </div>
      `;
    } else {
      const filtered = filterCourses();
      html = `
        ${renderSessionBanner()}
        ${renderFilterBar()}
        ${
          filtered.length > 0
            ? `<div class="crs-grid">${filtered.map(renderCourseCard).join('')}</div>`
            : `
              <div class="col-state-card">
                <div class="col-empty-icon" aria-hidden="true">🎓</div>
                <strong>${
                  allCourses.length === 0
                    ? 'Chưa có khóa học công khai nào được đăng'
                    : 'Không tìm thấy khóa học phù hợp với bộ lọc'
                }</strong>
                <p>${
                  allCourses.length === 0
                    ? 'Khi Cô Mai Huỳnh tạo và bật xuất bản khóa học trong mục 4. Khóa học ở Cổng lớp học, khóa học sẽ tự động hiện ngay tại đây.'
                    : 'Thử chọn "Tất cả khóa học" hoặc nhập từ khóa tìm kiếm khác nhé.'
                }</p>
                ${
                  allCourses.length > 0 && (hubState.classFilter !== 'all' || hubState.query)
                    ? '<button type="button" class="col-open-btn" data-crs-reset>Xem tất cả khóa học</button>'
                    : '<a href="/lop-hoc/" class="crs-enter-btn">Mở Cổng lớp học →</a>'
                }
              </div>
            `
        }
      `;
    }

    root.innerHTML = html;
    if (preserveSearchFocus) {
      const inp = root.querySelector('[data-crs-search]');
      if (inp) {
        inp.focus();
        const len = inp.value.length;
        try {
          inp.setSelectionRange(len, len);
        } catch (_) {}
      }
    }
  }

  function renderModal(course) {
    const body = document.getElementById('crs-modal-body');
    if (!body || !course) return;
    const units = Array.isArray(course.units) ? course.units : [];
    const schedule = Array.isArray(course.schedule) ? course.schedule : [];

    body.innerHTML = `
      <header class="col-modal-header">
        <div class="col-modal-heading">
          <div class="col-modal-tags">
            <span class="hd-html-kicker">${escapeHtml(course.targetClass || 'Tất cả lớp')}</span>
            ${course.weeklySchedule ? `<span class="col-featured-pill is-inline">🗓️ ${escapeHtml(course.weeklySchedule)}</span>` : ''}
          </div>
          <h2 id="crs-modal-title">${escapeHtml(course.title)}</h2>
          <p class="crs-modal-meta-line">Giảng dạy: <strong>${escapeHtml(course.instructorName || 'Cô Mai Huỳnh')}</strong> · ${Number(course.unitCount || 0)} chương · ${Number(course.lessonCount || 0)} nội dung học</p>
        </div>
        <button type="button" class="hd-viewer-btn hd-viewer-btn--close" data-crs-modal-close aria-label="Đóng cửa sổ">Đóng ×</button>
      </header>

      <div class="crs-modal-body-scroll">
        ${course.subtitle ? `<p class="crs-modal-subtitle">${escapeHtml(course.subtitle)}</p>` : ''}

        ${
          schedule.length > 0
            ? `
              <div class="crs-modal-section">
                <h3 class="crs-modal-section-title">Lịch học dự kiến</h3>
                <div class="crs-sched-list">
                  ${schedule
                    .map(
                      (s) => `
                        <div class="crs-sched-item">
                          <span class="crs-sched-day">${escapeHtml([s.dayLabel, s.dayNumber].filter(Boolean).join(' '))}</span>
                          <span class="crs-sched-time">${escapeHtml(s.time || '')}</span>
                          <div class="crs-sched-copy">
                            <strong>${escapeHtml(s.title)}</strong>
                            ${s.subtitle ? `<small>${escapeHtml(s.subtitle)}</small>` : ''}
                          </div>
                        </div>
                      `
                    )
                    .join('')}
                </div>
              </div>
            `
            : ''
        }

        <div class="crs-modal-section">
          <h3 class="crs-modal-section-title">Lộ trình chương &amp; bài học</h3>
          ${
            units.length === 0
              ? '<p class="crs-units-empty">Nội dung chi tiết của khóa học đang được cô Mai cập nhật.</p>'
              : `
                <div class="crs-syllabus-units">
                  ${units
                    .map(
                      (u, uIdx) => `
                        <div class="crs-syllabus-unit">
                          <div class="crs-syllabus-unit-head">
                            <strong>${escapeHtml(u.title || `Chương ${uIdx + 1}`)}</strong>
                            <span>${(u.items || []).length} mục</span>
                          </div>
                          ${
                            (u.items || []).length > 0
                              ? `
                                <ul class="crs-syllabus-items">
                                  ${u.items
                                    .map((it) => {
                                      const meta = ITEM_TYPE_LABEL[it.type] || ITEM_TYPE_LABEL.lecture;
                                      return `
                                        <li>
                                          <span class="crs-item-type ${meta.cls}">${escapeHtml(meta.label)}</span>
                                          <span class="crs-item-title">${escapeHtml(it.title)}</span>
                                          ${it.duration ? `<span class="crs-item-dur">${escapeHtml(it.duration)}</span>` : ''}
                                        </li>
                                      `;
                                    })
                                    .join('')}
                                </ul>
                              `
                              : '<div class="crs-syllabus-unit-empty">Chưa có mục bài học trong chương này</div>'
                          }
                        </div>
                      `
                    )
                    .join('')}
                </div>
              `
          }
        </div>

        <div class="crs-modal-cta-bar">
          <span>Để mở video, bài giảng, tải tài liệu và làm đề thi trong khóa học này:</span>
          <a href="/lop-hoc/" class="crs-enter-btn">Đăng nhập / Vào Cổng lớp học →</a>
        </div>
      </div>
    `;
  }

  function openCourseModal(courseId) {
    const found = allCourses.find((c) => c.id === courseId);
    const dialog = document.getElementById('course-detail-modal');
    if (!found || !dialog) return;
    hubState.modalCourseId = found.id;
    renderModal(found);
    try {
      if (!dialog.open && typeof dialog.showModal === 'function') {
        dialog.showModal();
      } else {
        dialog.setAttribute('open', '');
      }
      document.documentElement.classList.add('is-modal-open');
    } catch (_) {
      dialog.setAttribute('open', '');
    }
  }

  function closeCourseModal() {
    const dialog = document.getElementById('course-detail-modal');
    hubState.modalCourseId = '';
    document.documentElement.classList.remove('is-modal-open');
    if (!dialog) return;
    try {
      if (dialog.open && typeof dialog.close === 'function') {
        dialog.close();
      } else {
        dialog.removeAttribute('open');
      }
    } catch (_) {
      dialog.removeAttribute('open');
    }
  }

  async function loadCourses() {
    hubState.loading = true;
    hubState.error = '';
    renderHub();
    try {
      const res = await fetch('/api/public/courses', { cache: 'no-store' });
      const json = await res.json().catch(() => null);
      if (!res.ok || !json || !json.ok) {
        throw new Error(json?.error || 'Không thể tải danh sách khóa học.');
      }
      allCourses = Array.isArray(json.courses) ? json.courses : [];
      allClasses = Array.isArray(json.classes) ? json.classes : [];
      hubState.loading = false;
      hubState.error = '';
    } catch (err) {
      hubState.loading = false;
      hubState.error = err?.message || 'Lỗi kết nối máy chủ.';
    }
    renderHub();
  }

  function bindEvents() {
    document.addEventListener('click', (ev) => {
      const target = ev.target;
      if (!(target instanceof Element)) return;

      const clsBtn = target.closest('[data-crs-class]');
      if (clsBtn) {
        ev.preventDefault();
        hubState.classFilter = clsBtn.getAttribute('data-crs-class') || 'all';
        renderHub();
        return;
      }

      if (target.closest('[data-crs-reset]')) {
        ev.preventDefault();
        hubState.classFilter = 'all';
        hubState.query = '';
        renderHub();
        return;
      }

      if (target.closest('[data-crs-reload]')) {
        ev.preventDefault();
        loadCourses();
        return;
      }

      const openBtn = target.closest('[data-crs-open]');
      if (openBtn) {
        ev.preventDefault();
        openCourseModal(openBtn.getAttribute('data-crs-open'));
        return;
      }

      if (target.closest('[data-crs-modal-close]')) {
        ev.preventDefault();
        closeCourseModal();
        return;
      }

      const dialog = document.getElementById('course-detail-modal');
      if (dialog && target === dialog) {
        closeCourseModal();
      }
    });

    document.addEventListener('input', (ev) => {
      const target = ev.target;
      if (target instanceof HTMLInputElement && target.matches('[data-crs-search]')) {
        hubState.query = target.value;
        renderHub(true);
      }
    });

    document.addEventListener('keydown', (ev) => {
      const dialog = document.getElementById('course-detail-modal');
      if (ev.key === 'Escape' && dialog && dialog.open) {
        closeCourseModal();
      }
    });

    const dialog = document.getElementById('course-detail-modal');
    if (dialog) {
      dialog.addEventListener('close', () => {
        hubState.modalCourseId = '';
        document.documentElement.classList.remove('is-modal-open');
      });
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    if (!document.querySelector('[data-courses-hub]')) return;
    bindEvents();
    loadCourses();
  });
})();
