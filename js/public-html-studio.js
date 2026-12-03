(function (global) {
  'use strict';

  const COVER_PRESETS = [
    {
      path: '/assets/card-html-game.svg',
      label: 'Game tương tác',
    },
    {
      path: '/assets/card-sky-emerald-pattern.svg',
      label: 'Xanh ngọc',
    },
    {
      path: '/assets/card-gold-orange-pattern.svg',
      label: 'Vàng cam',
    },
    {
      path: '/assets/card-pink-plum-pattern.svg',
      label: 'Hồng mận',
    },
  ];

  const VALID_COVERS = new Set(COVER_PRESETS.map((p) => p.path));

  function createInitialState() {
    return {
      step: 1, // 1 | 'code' | 2
      uploadMode: 'file',
      editingId: '',
      title: '',
      category: 'game',
      tone: 'crimson',
      cover: '/assets/card-html-game.svg',
      summary: '',
      tagsText: 'HTML5 tương tác, Miễn phí',
      codeInput: '',
      pendingBundle: null,
      pendingFileName: '',
      pendingFileSize: '',
      existingFile: '',
      existingAppKey: '',
      saving: false,
      statusText: '',
      searchQuery: '',
      filterCat: 'all',
    };
  }

  function ensureState(ctx) {
    if (!ctx.appState.publicHtmlStudio || typeof ctx.appState.publicHtmlStudio !== 'object') {
      ctx.appState.publicHtmlStudio = createInitialState();
    }
    const st = ctx.appState.publicHtmlStudio;
    if (st.uploadMode !== 'file' && st.uploadMode !== 'code') st.uploadMode = 'file';
    if (st.step !== 1 && st.step !== 'code' && st.step !== 2) st.step = 1;
    if (st.editingId) {
      if (st.step !== 'code') st.step = 2;
    } else if (st.step === 2) {
      const hasValidBundle = Boolean(st.pendingBundle && !st.pendingBundle.error);
      const hasCode = Boolean(String(st.codeInput || '').trim());
      if (!hasValidBundle && !(st.uploadMode === 'code' && hasCode)) {
        st.step = 1;
      }
    }
    if (st.category !== 'game' && st.category !== 'doc') st.category = 'game';
    if (!['crimson', 'cobalt', 'emerald'].includes(st.tone)) st.tone = 'crimson';
    if (!VALID_COVERS.has(st.cover)) st.cover = '/assets/card-html-game.svg';
    if (!['all', 'game', 'doc'].includes(st.filterCat)) st.filterCat = 'all';
    return st;
  }

  function resetFormState(st) {
    const keepSearch = st.searchQuery || '';
    const keepFilter = st.filterCat || 'all';
    Object.assign(st, createInitialState(), {
      searchQuery: keepSearch,
      filterCat: keepFilter,
    });
  }

  function esc(ctx, val) {
    if (ctx && typeof ctx.escapeHtml === 'function') return ctx.escapeHtml(val);
    return String(val ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function normalizeText(str) {
    return String(str || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/Đ/g, 'D')
      .toLowerCase()
      .trim();
  }

  function slugifyTitle(str) {
    const clean = normalizeText(str)
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 60);
    return clean || 'index';
  }

  function extractAppKeyFromFile(fileUrl) {
    const m = String(fileUrl || '').trim().match(/^\/html-apps\/([a-zA-Z0-9_-]{4,100})(?:\/|$)/);
    return m ? m[1] : '';
  }

  function formatBytes(ctx, bytes) {
    if (ctx && typeof ctx.formatAppBundleSize === 'function') {
      return ctx.formatAppBundleSize(bytes);
    }
    const n = Number(bytes || 0);
    if (n >= 1024 * 1024) {
      return `${(n / (1024 * 1024)).toFixed(2).replace(/\.?0+$/, '')} MB`;
    }
    return `${Math.max(1, Math.round(n / 1024))} KB`;
  }

  function suggestTitle(ctx, fileName) {
    if (ctx && typeof ctx.suggestTitleFromFilename === 'function') {
      return ctx.suggestTitleFromFilename(fileName);
    }
    return String(fileName || '')
      .replace(/\.[^.]+$/, '')
      .replace(/[-_]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function parseTags(tagsText) {
    return String(tagsText || '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
      .slice(0, 5)
      .map((s) => s.slice(0, 40));
  }

  function getPublicItems(ctx) {
    const raw = ctx?.appState?.data?.publicHtmlItems;
    return Array.isArray(raw) ? raw : [];
  }

  function getFilteredItems(items, st) {
    const q = normalizeText(st.searchQuery);
    const cat = st.filterCat || 'all';
    return items.filter((item) => {
      if (!item || typeof item !== 'object') return false;
      if (cat !== 'all' && item.category !== cat) return false;
      if (!q) return true;
      const hay = normalizeText(
        [
          item.title,
          item.fileName,
          item.summary,
          item.categoryLabel,
          ...(Array.isArray(item.tags) ? item.tags : []),
        ].join(' ')
      );
      return hay.includes(q);
    });
  }

  function renderItemCardsHtml(ctx, items, st) {
    const filtered = getFilteredItems(items, st);
    if (items.length === 0) {
      return `
        <div class="pubhtml-empty-state">
          <p class="pubhtml-empty-title">Chưa có mục HTML công khai nào</p>
          <p class="pubhtml-empty-desc">Cô Mai hãy tải file .html / .zip hoặc dán mã HTML ở biểu mẫu phía trên để đăng lên Trang chủ.</p>
        </div>
      `;
    }
    if (filtered.length === 0) {
      return `
        <div class="pubhtml-empty-state">
          <p class="pubhtml-empty-title">Không tìm thấy mục phù hợp</p>
          <p class="pubhtml-empty-desc">Thử đổi từ khóa tìm kiếm hoặc chọn bộ lọc Tất cả.</p>
        </div>
      `;
    }

    return filtered
      .map((item) => {
        const id = String(item.id || '');
        const isDoc = item.category === 'doc';
        const catLabel = item.categoryLabel || (isDoc ? 'Tài liệu HTML' : 'Game vui HTML');
        const cover = VALID_COVERS.has(item.cover)
          ? item.cover
          : isDoc
          ? '/assets/card-sky-emerald-pattern.svg'
          : '/assets/card-html-game.svg';
        const fileUrl = String(item.file || '');
        const fileName = item.fileName || (fileUrl ? fileUrl.split('/').pop() : '') || 'index.html';
        const fileSize = item.fileSize || '';
        const tags = Array.isArray(item.tags) ? item.tags.slice(0, 5) : [];
        const tone = ['crimson', 'cobalt', 'emerald'].includes(item.tone) ? item.tone : 'crimson';
        const isEditingThis = st.editingId && st.editingId === id;

        return `
          <article class="pubhtml-item-card ${isEditingThis ? 'is-editing' : ''}" data-pubhtml-id="${esc(ctx, id)}">
            <div class="pubhtml-item-cover-wrap is-tone-${esc(ctx, tone)}">
              <img src="${esc(ctx, cover)}" alt="${esc(ctx, item.title || '')}" class="pubhtml-item-cover" loading="lazy" />
            </div>
            <div class="pubhtml-item-body">
              <div class="pubhtml-item-meta">
                <span class="pubhtml-cat-pill ${isDoc ? 'is-doc' : 'is-game'}">${esc(ctx, catLabel)}</span>
                <span class="pubhtml-tone-pill is-${esc(ctx, tone)}">${
          tone === 'cobalt' ? 'Cobalt' : tone === 'emerald' ? 'Emerald' : 'Crimson'
        }</span>
                ${
                  item.createdAt
                    ? `<span class="pubhtml-item-date">${esc(ctx, item.createdAt)}</span>`
                    : ''
                }
              </div>
              <h3 class="pubhtml-item-title">${esc(ctx, item.title || 'Không tiêu đề')}</h3>
              <div class="pubhtml-item-file">
                <span>${esc(ctx, fileName)}</span>
                ${fileSize ? `<span>· ${esc(ctx, fileSize)}</span>` : ''}
              </div>
              ${
                item.summary
                  ? `<p class="pubhtml-item-summary">${esc(ctx, item.summary)}</p>`
                  : ''
              }
              ${
                tags.length > 0
                  ? `<div class="pubhtml-item-tags">${tags
                      .map((t) => `<span class="pubhtml-tag">${esc(ctx, t)}</span>`)
                      .join('')}</div>`
                  : ''
              }
            </div>
            <div class="pubhtml-item-actions">
              ${
                fileUrl
                  ? `<a href="${esc(ctx, fileUrl)}" target="_blank" rel="noopener" class="pubhtml-action-btn is-preview">Xem thử ↗</a>`
                  : ''
              }
              <button type="button" data-pubhtml-edit="${esc(ctx, id)}" class="pubhtml-action-btn is-edit">Sửa</button>
              <button type="button" data-pubhtml-delete="${esc(ctx, id)}" class="pubhtml-action-btn is-delete">Xóa</button>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function render(ctx) {
    const st = ensureState(ctx);
    const items = getPublicItems(ctx);
    const totalCount = items.length;
    const gameCount = items.filter((it) => it && it.category === 'game').length;
    const docCount = items.filter((it) => it && it.category === 'doc').length;

    const uploadIcon = ctx?.ICONS?.upload || '';
    const codeIcon = ctx?.ICONS?.codeTag || '';
    const globeIcon = ctx?.ICONS?.globe || '';
    const searchIcon = ctx?.ICONS?.search || '';

    const hasPickedBundle = Boolean(st.pendingBundle && !st.pendingBundle.error);
    const dropzoneTitle = hasPickedBundle
      ? st.pendingFileName || st.pendingBundle.fileName || 'index.html'
      : st.editingId && st.existingFile
      ? `Đang dùng: ${st.pendingFileName || st.existingFile}`
      : 'Chọn hoặc kéo thả file .html, .htm hoặc .zip';
    const dropzoneSub = hasPickedBundle
      ? `${st.pendingFileSize || formatBytes(ctx, st.pendingBundle.totalBytes)} · ${
          st.pendingBundle.files?.length || 1
        } tệp · Nhấn để đổi file khác`
      : st.editingId && st.existingFile
      ? `${st.pendingFileSize ? `${st.pendingFileSize} · ` : ''}Chọn file mới nếu muốn thay thế`
      : 'Hỗ trợ 1 file HTML tự chứa hoặc gói ZIP có CSS/JS/ảnh/âm thanh đi kèm';

    const zipEntries = hasPickedBundle && Array.isArray(st.pendingBundle.htmlEntries) ? st.pendingBundle.htmlEntries : [];
    const entrySelectHtml =
      st.uploadMode === 'file' && zipEntries.length > 1
        ? `
          <div class="pubhtml-field">
            <label for="pubhtml-entry-select" class="pubhtml-label">Trang mở đầu trong gói ZIP</label>
            <select id="pubhtml-entry-select" class="pubhtml-select">
              ${zipEntries
                .map(
                  (entry) =>
                    `<option value="${esc(ctx, entry)}" ${
                      entry === st.pendingBundle.entryFile ? 'selected' : ''
                    }>${esc(ctx, entry)}</option>`
                )
                .join('')}
            </select>
          </div>
        `
        : '';

    const step = st.editingId ? (st.step === 'code' ? 'code' : 2) : st.step || 1;
    const readyLabel =
      st.uploadMode === 'code' && String(st.codeInput || '').trim()
        ? `✓ Mã HTML đã sẵn sàng · ${formatBytes(ctx, new Blob([st.codeInput]).size)}`
        : hasPickedBundle
        ? `✓ ${st.pendingFileName || st.pendingBundle.fileName || 'index.html'} · ${
            st.pendingFileSize || formatBytes(ctx, st.pendingBundle.totalBytes)
          }`
        : st.editingId && st.existingFile
        ? `Đang dùng: ${st.pendingFileName || st.existingFile}${st.pendingFileSize ? ` · ${st.pendingFileSize}` : ''}`
        : '';

    const formSectionBodyHtml =
      step === 1
        ? `
          <input id="pubhtml-file-input" type="file" accept=".html,.htm,.zip" class="sr-only" />
          <div class="pubhtml-big-grid">
            <label for="pubhtml-file-input" id="pubhtml-dropzone" class="pubhtml-big-card is-file">
              <span class="pubhtml-big-icon" aria-hidden="true">${uploadIcon}</span>
              <span>
                <span class="pubhtml-big-title">Tải file .html / .zip</span>
                <span class="pubhtml-big-sub">Chọn hoặc kéo thả file .html, .htm hoặc gói .zip từ máy</span>
              </span>
            </label>
            <button type="button" id="pubhtml-choose-code" class="pubhtml-big-card is-code">
              <span class="pubhtml-big-icon" aria-hidden="true">${codeIcon}</span>
              <span>
                <span class="pubhtml-big-title">Dán mã HTML</span>
                <span class="pubhtml-big-sub">Dán trực tiếp mã nguồn HTML5 để tạo nhanh</span>
              </span>
            </button>
          </div>
          ${
            st.pendingBundle && st.pendingBundle.error
              ? `<div class="pubhtml-error-banner" role="alert">${esc(ctx, st.pendingBundle.error)}</div>`
              : ''
          }
          ${
            st.statusText
              ? `<div id="pubhtml-status-text" class="pubhtml-status-text" role="status" aria-live="polite">${esc(
                  ctx,
                  st.statusText
                )}</div>`
              : ''
          }
        `
        : step === 'code'
        ? `
          <div class="pubhtml-source-block">
            <div class="pubhtml-code-step-head">
              <label for="pubhtml-code-input" class="pubhtml-label">Mã nguồn HTML5</label>
              <button type="button" id="pubhtml-back-step1" class="pubhtml-ready-btn">${
                st.editingId ? '← Quay lại cấu hình' : '← Chọn cách khác'
              }</button>
            </div>
            <textarea id="pubhtml-code-input" class="pubhtml-code-textarea" rows="8" placeholder="Dán toàn bộ mã &lt;!DOCTYPE html&gt;...&lt;/html&gt; vào đây...">${esc(
              ctx,
              st.codeInput
            )}</textarea>
            ${
              st.editingId && st.existingFile
                ? `<p class="pubhtml-field-hint">Để trống ô này nếu muốn giữ nguyên file hiện tại (${esc(
                    ctx,
                    st.pendingFileName || st.existingFile
                  )}).</p>`
                : ''
            }
            <div class="pubhtml-form-actions">
              <button type="button" id="pubhtml-code-continue" class="pubhtml-btn-primary">
                <span>Tiếp tục cấu hình →</span>
              </button>
            </div>
          </div>
        `
        : `
          <div class="pubhtml-ready-bar">
            <input id="pubhtml-file-input" type="file" accept=".html,.htm,.zip" class="sr-only" />
            <div class="pubhtml-ready-badge">${esc(ctx, readyLabel)}</div>
            <div class="pubhtml-ready-actions">
              <label for="pubhtml-file-input" id="pubhtml-change-file" class="pubhtml-ready-btn">Đổi file</label>
              <button type="button" id="pubhtml-edit-code" class="pubhtml-ready-btn">${
                st.uploadMode === 'code' ? 'Sửa mã HTML' : 'Dán mã HTML'
              }</button>
              ${
                st.editingId
                  ? ''
                  : `<button type="button" id="pubhtml-reset-step1" class="pubhtml-ready-btn">← Chọn lại</button>`
              }
            </div>
          </div>
          ${
            st.pendingBundle && st.pendingBundle.error
              ? `<div class="pubhtml-error-banner" role="alert">${esc(ctx, st.pendingBundle.error)}</div>`
              : ''
          }
          ${entrySelectHtml}

          <div class="pubhtml-fields-grid">
            <div class="pubhtml-field pubhtml-field-span2">
              <label for="pubhtml-title" class="pubhtml-label">Tiêu đề hiển thị <span class="text-rose-600">*</span></label>
              <input id="pubhtml-title" type="text" required maxlength="160" class="pubhtml-input" placeholder="Ví dụ: Game Lật Thẻ Từ Vựng Unit 5" value="${esc(
                ctx,
                st.title
              )}" />
            </div>

            <div class="pubhtml-field">
              <label for="pubhtml-category" class="pubhtml-label">Phân loại</label>
              <select id="pubhtml-category" class="pubhtml-select">
                <option value="game" ${st.category === 'game' ? 'selected' : ''}>Game vui HTML</option>
                <option value="doc" ${st.category === 'doc' ? 'selected' : ''}>Tài liệu HTML</option>
              </select>
            </div>

            <div class="pubhtml-field">
              <label for="pubhtml-tone" class="pubhtml-label">Tông màu thẻ</label>
              <select id="pubhtml-tone" class="pubhtml-select">
                <option value="crimson" ${st.tone === 'crimson' ? 'selected' : ''}>Đỏ Hồng Ngọc (Crimson)</option>
                <option value="cobalt" ${st.tone === 'cobalt' ? 'selected' : ''}>Xanh Đại Dương (Cobalt)</option>
                <option value="emerald" ${st.tone === 'emerald' ? 'selected' : ''}>Xanh Ngọc Lục (Emerald)</option>
              </select>
            </div>

            <div class="pubhtml-field pubhtml-field-span2">
              <label for="pubhtml-tags" class="pubhtml-label">Nhãn gắn trên thẻ (ngăn cách bằng dấu phẩy)</label>
              <input id="pubhtml-tags" type="text" maxlength="200" class="pubhtml-input" placeholder="HTML5 tương tác, Miễn phí" value="${esc(
                ctx,
                st.tagsText
              )}" />
            </div>

            <div class="pubhtml-field pubhtml-field-span2">
              <label for="pubhtml-summary" class="pubhtml-label">Mô tả ngắn</label>
              <textarea id="pubhtml-summary" class="pubhtml-textarea" rows="2" maxlength="320" placeholder="Mô tả 1–2 câu để học sinh và phụ huynh biết nội dung bên trong...">${esc(
                ctx,
                st.summary
              )}</textarea>
            </div>

            <div class="pubhtml-field pubhtml-field-span2">
              <span class="pubhtml-label">Ảnh bìa thẻ trên Trang chủ</span>
              <div class="pubhtml-cover-grid">
                ${COVER_PRESETS.map(
                  (preset) => `
                    <button type="button" data-pubhtml-cover="${esc(ctx, preset.path)}" class="pubhtml-cover-option ${
                    st.cover === preset.path ? 'is-selected' : ''
                  }" aria-pressed="${st.cover === preset.path ? 'true' : 'false'}">
                      <img src="${esc(ctx, preset.path)}" alt="${esc(ctx, preset.label)}" class="pubhtml-cover-thumb" />
                      <span class="pubhtml-cover-label">${esc(ctx, preset.label)}</span>
                    </button>
                  `
                ).join('')}
              </div>
            </div>
          </div>

          ${
            st.statusText
              ? `<div id="pubhtml-status-text" class="pubhtml-status-text" role="status" aria-live="polite">${esc(
                  ctx,
                  st.statusText
                )}</div>`
              : ''
          }

          <div class="pubhtml-form-actions">
            ${
              st.editingId
                ? `<button type="button" id="pubhtml-cancel-edit" class="pubhtml-btn-secondary" ${
                    st.saving ? 'disabled' : ''
                  }>Hủy sửa</button>`
                : ''
            }
            <button type="button" id="pubhtml-submit-btn" class="pubhtml-btn-primary" ${
              st.saving ? 'disabled' : ''
            }>
              <span>${
                st.saving
                  ? 'Đang lưu...'
                  : st.editingId
                  ? 'Lưu thay đổi lên Trang chủ'
                  : 'Đăng lên Trang chủ'
              }</span>
            </button>
          </div>
        `;

    return `
      <div class="pubhtml-shell">
        <section class="pubhtml-header-card surface-panel">
          <div class="pubhtml-header-copy">
            <div class="pubhtml-header-badge">
              ${globeIcon}
              <span>Công khai · Góc học mở Trang chủ</span>
            </div>
            <h1 class="pubhtml-title">Thư viện HTML Trang chủ (Miễn phí)</h1>
          </div>
        </section>

        <section class="mob-kpi-strip mob-kpi-3 pubhtml-kpi-strip grid grid-cols-3 gap-3" aria-label="Thống kê Thư viện mở">
          <div class="surface-panel p-3 sm:p-4 min-w-0 pubhtml-kpi-card">
            <div class="text-xs font-bold text-ink-muted">
              <span class="mob-hide">Tổng mục công khai</span>
              <span class="mob-only">Tổng mục</span>
            </div>
            <div class="text-lg sm:text-2xl font-black text-ink-navy font-display tabular-nums mt-1">${totalCount}</div>
          </div>
          <div class="surface-panel p-3 sm:p-4 min-w-0 pubhtml-kpi-card">
            <div class="text-xs font-bold text-ink-muted">
              <span class="mob-hide">Game vui HTML</span>
              <span class="mob-only">Game vui</span>
            </div>
            <div class="text-lg sm:text-2xl font-black text-brand-red font-display tabular-nums mt-1">${gameCount}</div>
          </div>
          <div class="surface-panel p-3 sm:p-4 min-w-0 pubhtml-kpi-card">
            <div class="text-xs font-bold text-ink-muted">
              <span class="mob-hide">Tài liệu HTML</span>
              <span class="mob-only">Tài liệu</span>
            </div>
            <div class="text-lg sm:text-2xl font-black text-emerald-700 font-display tabular-nums mt-1">${docCount}</div>
          </div>
        </section>

        <section class="pubhtml-form-card surface-panel" aria-label="Biểu mẫu đăng HTML Trang chủ">
          <div class="pubhtml-form-head">
            <div>
              <h2 class="pubhtml-form-title">
                ${
                  st.editingId
                    ? `Chỉnh sửa mục: ${esc(ctx, st.title || st.editingId)}`
                    : step === 1
                    ? 'Đăng mục HTML mới lên Trang chủ'
                    : step === 'code'
                    ? 'Dán mã nguồn HTML5'
                    : 'Thông tin hiển thị trên Trang chủ'
                }
              </h2>
              ${
                st.editingId
                  ? '<p class="pubhtml-form-desc">Có thể sửa thông tin hiển thị mà không cần tải lại file, hoặc chọn file/mã mới để thay thế.</p>'
                  : step === 2
                  ? '<p class="pubhtml-form-desc">Hoàn thiện tiêu đề, phân loại và ảnh bìa rồi nhấn Đăng lên Trang chủ.</p>'
                  : ''
              }
            </div>
            ${
              st.editingId
                ? `<span class="pubhtml-edit-badge">Đang sửa</span>`
                : ''
            }
          </div>
          ${formSectionBodyHtml}
        </section>

        <section class="pubhtml-list-section surface-panel" aria-label="Danh sách HTML đang công khai">
          <div class="pubhtml-list-header">
            <div>
              <h2 class="pubhtml-list-title">Đang hiển thị trên Trang chủ (${totalCount})</h2>
              <p class="pubhtml-list-desc">Mục mới nhất luôn nằm đầu danh sách Góc học mở.</p>
            </div>
          </div>

          <div class="pubhtml-list-toolbar">
            <div class="pubhtml-search-wrap">
              <span class="pubhtml-search-icon" aria-hidden="true">${searchIcon}</span>
              <input id="pubhtml-search" type="search" class="pubhtml-search-input" placeholder="Tìm theo tiêu đề, tên file, mô tả..." value="${esc(
                ctx,
                st.searchQuery
              )}" />
            </div>
            <div class="pubhtml-filter-pills mob-chip-rail" role="tablist" aria-label="Lọc theo loại">
              <button type="button" data-pubhtml-filter="all" class="pubhtml-filter-pill ${
                st.filterCat === 'all' ? 'is-active' : ''
              }">Tất cả (${totalCount})</button>
              <button type="button" data-pubhtml-filter="game" class="pubhtml-filter-pill ${
                st.filterCat === 'game' ? 'is-active' : ''
              }">Game vui (${gameCount})</button>
              <button type="button" data-pubhtml-filter="doc" class="pubhtml-filter-pill ${
                st.filterCat === 'doc' ? 'is-active' : ''
              }">Tài liệu (${docCount})</button>
            </div>
          </div>

          <div id="pubhtml-item-list" class="pubhtml-item-list">
            ${renderItemCardsHtml(ctx, items, st)}
          </div>
        </section>
      </div>
    `;
  }

  function bindListActions(ctx, rootEl) {
    if (!rootEl) return;
    const st = ensureState(ctx);
    const items = getPublicItems(ctx);

    rootEl.querySelectorAll('[data-pubhtml-edit]').forEach((btn) => {
      btn.onclick = () => {
        const id = btn.getAttribute('data-pubhtml-edit') || '';
        const item = items.find((it) => String(it?.id || '') === id);
        if (!item) return;
        st.editingId = id;
        st.step = 2;
        st.uploadMode = 'file';
        st.title = item.title || '';
        st.category = item.category === 'doc' ? 'doc' : 'game';
        st.tone = ['crimson', 'cobalt', 'emerald'].includes(item.tone) ? item.tone : 'crimson';
        st.cover = VALID_COVERS.has(item.cover) ? item.cover : '/assets/card-html-game.svg';
        st.summary = item.summary || '';
        st.tagsText = Array.isArray(item.tags) ? item.tags.join(', ') : '';
        st.codeInput = '';
        st.pendingBundle = null;
        st.existingFile = item.file || '';
        st.existingAppKey = item.appKey || extractAppKeyFromFile(item.file);
        st.pendingFileName = item.fileName || (item.file ? String(item.file).split('/').pop() : '') || '';
        st.pendingFileSize = item.fileSize || '';
        st.statusText = '';
        ctx.render();
        setTimeout(() => {
          const formCard = document.querySelector('.pubhtml-form-card');
          if (formCard && typeof formCard.scrollIntoView === 'function') {
            formCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
          document.getElementById('pubhtml-title')?.focus();
        }, 20);
      };
    });

    rootEl.querySelectorAll('[data-pubhtml-delete]').forEach((btn) => {
      btn.onclick = () => {
        const id = btn.getAttribute('data-pubhtml-delete') || '';
        const item = items.find((it) => String(it?.id || '') === id);
        const label = item?.title || id;

        const executeDelete = async () => {
          const res = await ctx.apiFetch('/api/public-html/delete', {
            method: 'POST',
            body: { id },
          });
          if (!res || !res.ok) {
            ctx.showToast(res?.error || 'Không thể xóa mục HTML này.', 'error');
            return;
          }
          if (!ctx.appState.data) ctx.appState.data = {};
          ctx.appState.data.publicHtmlItems = Array.isArray(res.items)
            ? res.items
            : getPublicItems(ctx).filter((it) => String(it?.id || '') !== id);
          if (st.editingId === id) {
            resetFormState(st);
          }
          ctx.showToast('Đã xóa mục HTML khỏi Trang chủ.', 'success');
          ctx.render();
        };

        if (typeof ctx.openConfirmModal === 'function') {
          ctx.openConfirmModal({
            title: 'Xác nhận xóa khỏi Trang chủ',
            message: `Bạn có chắc chắn muốn xóa "${label}" khỏi Góc học mở trên Trang chủ không?`,
            confirmLabel: 'Xóa vĩnh viễn',
            cancelLabel: 'Hủy',
            danger: true,
            onConfirm: executeDelete,
          });
        } else if (typeof ctx.confirmAction === 'function') {
          Promise.resolve(ctx.confirmAction(`Bạn có chắc chắn muốn xóa "${label}" khỏi Trang chủ?`)).then((ok) => {
            if (ok) executeDelete();
          });
        } else if (global.confirm(`Bạn có chắc chắn muốn xóa "${label}" khỏi Trang chủ?`)) {
          executeDelete();
        }
      };
    });
  }

  function bindEvents(ctx) {
    const st = ensureState(ctx);

    const syncDraftFromDom = () => {
      const titleEl = document.getElementById('pubhtml-title');
      const catEl = document.getElementById('pubhtml-category');
      const toneEl = document.getElementById('pubhtml-tone');
      const tagsEl = document.getElementById('pubhtml-tags');
      const sumEl = document.getElementById('pubhtml-summary');
      const codeEl = document.getElementById('pubhtml-code-input');
      const entryEl = document.getElementById('pubhtml-entry-select');
      if (titleEl) st.title = titleEl.value;
      if (catEl) st.category = catEl.value === 'doc' ? 'doc' : 'game';
      if (toneEl && ['crimson', 'cobalt', 'emerald'].includes(toneEl.value)) st.tone = toneEl.value;
      if (tagsEl) st.tagsText = tagsEl.value;
      if (sumEl) st.summary = sumEl.value;
      if (codeEl) st.codeInput = codeEl.value;
      if (entryEl && st.pendingBundle && !st.pendingBundle.error) {
        st.pendingBundle.entryFile = entryEl.value;
      }
    };

    const handlePickedFile = async (file) => {
      if (!file) return;
      syncDraftFromDom();
      const ext =
        typeof ctx.getFileExtLower === 'function'
          ? ctx.getFileExtLower(file.name)
          : (file.name.match(/\.[^.]+$/)?.[0] || '').toLowerCase();
      if (!['.html', '.htm', '.zip'].includes(ext)) {
        const msg = 'Chỉ hỗ trợ file .html, .htm hoặc gói .zip chứa file HTML.';
        st.pendingBundle = { error: msg, fileName: file.name };
        st.pendingFileName = file.name;
        st.pendingFileSize = '';
        ctx.showToast(msg, 'error');
        ctx.render();
        return;
      }
      st.statusText = 'Đang kiểm tra gói HTML...';
      ctx.render();
      try {
        const bundle = await ctx.prepareHtmlAppBundle(file);
        st.pendingBundle = bundle;
        st.pendingFileName = file.name;
        st.pendingFileSize = formatBytes(ctx, bundle.totalBytes || file.size);
        st.uploadMode = 'file';
        st.step = 2;
        st.statusText = '';
        if (!String(st.title || '').trim()) {
          st.title = suggestTitle(ctx, file.name);
        }
        ctx.render();
      } catch (err) {
        const msg = err?.message || 'Không thể đọc file HTML/ZIP.';
        st.pendingBundle = { error: msg, fileName: file.name };
        st.pendingFileName = file.name;
        st.pendingFileSize = '';
        st.statusText = '';
        ctx.showToast(msg, 'error');
        ctx.render();
      }
    };

    const chooseCodeBtn = document.getElementById('pubhtml-choose-code');
    if (chooseCodeBtn) {
      chooseCodeBtn.onclick = () => {
        syncDraftFromDom();
        st.uploadMode = 'code';
        st.step = 'code';
        st.pendingBundle = null;
        st.statusText = '';
        ctx.render();
        setTimeout(() => document.getElementById('pubhtml-code-input')?.focus(), 0);
      };
    }

    const backStep1Btn = document.getElementById('pubhtml-back-step1');
    if (backStep1Btn) {
      backStep1Btn.onclick = () => {
        syncDraftFromDom();
        if (st.editingId) {
          st.uploadMode = 'file';
          st.step = 2;
        } else {
          st.step = 1;
        }
        ctx.render();
      };
    }

    const codeContinueBtn = document.getElementById('pubhtml-code-continue');
    if (codeContinueBtn) {
      codeContinueBtn.onclick = () => {
        syncDraftFromDom();
        if (!String(st.codeInput || '').trim()) {
          if (st.editingId && st.existingFile) {
            st.uploadMode = 'file';
            st.step = 2;
            ctx.render();
            return;
          }
          ctx.showToast('Vui lòng dán mã HTML trước khi tiếp tục.', 'warning');
          document.getElementById('pubhtml-code-input')?.focus();
          return;
        }
        st.uploadMode = 'code';
        st.step = 2;
        ctx.render();
        setTimeout(() => document.getElementById('pubhtml-title')?.focus(), 0);
      };
    }

    const editCodeBtn = document.getElementById('pubhtml-edit-code');
    if (editCodeBtn) {
      editCodeBtn.onclick = () => {
        syncDraftFromDom();
        st.uploadMode = 'code';
        st.step = 'code';
        ctx.render();
        setTimeout(() => document.getElementById('pubhtml-code-input')?.focus(), 0);
      };
    }

    const resetStep1Btn = document.getElementById('pubhtml-reset-step1');
    if (resetStep1Btn) {
      resetStep1Btn.onclick = () => {
        resetFormState(st);
        ctx.render();
      };
    }

    const fileInput = document.getElementById('pubhtml-file-input');
    if (fileInput) {
      fileInput.onchange = () => {
        const file = fileInput.files?.[0] || null;
        if (file) handlePickedFile(file);
      };
    }

    const dropzone = document.getElementById('pubhtml-dropzone');
    if (dropzone) {
      dropzone.addEventListener('dragenter', (ev) => {
        ev.preventDefault();
        dropzone.classList.add('is-dragover');
      });
      dropzone.addEventListener('dragover', (ev) => {
        ev.preventDefault();
        dropzone.classList.add('is-dragover');
      });
      dropzone.addEventListener('dragleave', (ev) => {
        if (!dropzone.contains(ev.relatedTarget)) {
          dropzone.classList.remove('is-dragover');
        }
      });
      dropzone.addEventListener('drop', (ev) => {
        ev.preventDefault();
        dropzone.classList.remove('is-dragover');
        const file = ev.dataTransfer?.files?.[0] || null;
        if (file) handlePickedFile(file);
      });
    }

    const titleEl = document.getElementById('pubhtml-title');
    if (titleEl) titleEl.oninput = () => (st.title = titleEl.value);

    const catEl = document.getElementById('pubhtml-category');
    if (catEl) {
      catEl.onchange = () => {
        const prevCat = st.category;
        st.category = catEl.value === 'doc' ? 'doc' : 'game';
        if (
          !st.editingId &&
          ((prevCat === 'game' && st.cover === '/assets/card-html-game.svg' && st.category === 'doc') ||
            (prevCat === 'doc' && st.cover === '/assets/card-sky-emerald-pattern.svg' && st.category === 'game'))
        ) {
          st.cover = st.category === 'doc' ? '/assets/card-sky-emerald-pattern.svg' : '/assets/card-html-game.svg';
          syncDraftFromDom();
          ctx.render();
        }
      };
    }

    const toneEl = document.getElementById('pubhtml-tone');
    if (toneEl) {
      toneEl.onchange = () => {
        if (['crimson', 'cobalt', 'emerald'].includes(toneEl.value)) {
          st.tone = toneEl.value;
        }
      };
    }

    const tagsEl = document.getElementById('pubhtml-tags');
    if (tagsEl) tagsEl.oninput = () => (st.tagsText = tagsEl.value);

    const sumEl = document.getElementById('pubhtml-summary');
    if (sumEl) sumEl.oninput = () => (st.summary = sumEl.value);

    const codeEl = document.getElementById('pubhtml-code-input');
    if (codeEl) codeEl.oninput = () => (st.codeInput = codeEl.value);

    const entryEl = document.getElementById('pubhtml-entry-select');
    if (entryEl) {
      entryEl.onchange = () => {
        if (st.pendingBundle && !st.pendingBundle.error) {
          st.pendingBundle.entryFile = entryEl.value;
        }
      };
    }

    document.querySelectorAll('[data-pubhtml-cover]').forEach((btn) => {
      btn.onclick = () => {
        const nextCover = btn.getAttribute('data-pubhtml-cover') || '';
        if (!VALID_COVERS.has(nextCover)) return;
        syncDraftFromDom();
        st.cover = nextCover;
        ctx.render();
      };
    });

    const cancelEditBtn = document.getElementById('pubhtml-cancel-edit');
    if (cancelEditBtn) {
      cancelEditBtn.onclick = () => {
        resetFormState(st);
        ctx.render();
      };
    }

    const submitBtn = document.getElementById('pubhtml-submit-btn');
    if (submitBtn) {
      submitBtn.onclick = async () => {
        if (st.saving) return;
        syncDraftFromDom();

        const title = String(st.title || '').trim();
        if (!title) {
          ctx.showToast('Vui lòng nhập tiêu đề hiển thị trên Trang chủ.', 'warning');
          document.getElementById('pubhtml-title')?.focus();
          return;
        }
        if (title.length > 160) {
          ctx.showToast('Tiêu đề tối đa 160 ký tự.', 'warning');
          document.getElementById('pubhtml-title')?.focus();
          return;
        }

        const updateStatus = (text) => {
          st.statusText = text;
          const statusEl = document.getElementById('pubhtml-status-text');
          if (statusEl) {
            statusEl.textContent = text;
          } else {
            ctx.render();
          }
        };

        st.saving = true;
        submitBtn.disabled = true;
        const btnSpan = submitBtn.querySelector('span');
        if (btnSpan) btnSpan.textContent = 'Đang lưu...';

        let newlyUploadedAppKey = '';
        try {
          let resolvedFile = '';
          let resolvedAppKey = '';
          let resolvedFileName = '';
          let resolvedFileSize = '';

          const progressCb = (batchIdx, totalBatches, doneFiles, allFiles) => {
            updateStatus(`Đang tải gói HTML (${doneFiles}/${allFiles} tệp · đợt ${batchIdx}/${totalBatches})...`);
          };

          if (st.uploadMode === 'file' && st.pendingBundle && !st.pendingBundle.error) {
            updateStatus('Đang tải file HTML lên máy chủ...');
            const uploaded = await ctx.uploadHtmlAppBundle(st.pendingBundle, progressCb);
            resolvedFile = uploaded.url;
            resolvedAppKey = uploaded.appKey;
            newlyUploadedAppKey = uploaded.appKey;
            resolvedFileName = st.pendingFileName || st.pendingBundle.fileName || `${slugifyTitle(title)}.html`;
            resolvedFileSize = st.pendingFileSize || formatBytes(ctx, uploaded.totalBytes || st.pendingBundle.totalBytes);
          } else if (st.uploadMode === 'code' && String(st.codeInput || '').trim()) {
            updateStatus('Đang đóng gói và tải mã HTML lên máy chủ...');
            const fileName = `${slugifyTitle(title)}.html`;
            const htmlFile = new File([st.codeInput], fileName, { type: 'text/html' });
            const uploaded = await ctx.prepareAndUploadHtmlFile(htmlFile, progressCb);
            resolvedFile = uploaded.url;
            resolvedAppKey = uploaded.appKey;
            newlyUploadedAppKey = uploaded.appKey;
            resolvedFileName = fileName;
            resolvedFileSize = uploaded.fileSize || formatBytes(ctx, htmlFile.size);
          } else if (st.editingId && st.existingFile) {
            resolvedFile = st.existingFile;
            resolvedAppKey = st.existingAppKey || extractAppKeyFromFile(st.existingFile);
            resolvedFileName = st.pendingFileName || String(st.existingFile).split('/').pop() || 'index.html';
            resolvedFileSize = st.pendingFileSize || '';
          } else {
            const msg =
              st.uploadMode === 'code'
                ? 'Vui lòng dán mã HTML trước khi đăng.'
                : st.pendingBundle?.error || 'Vui lòng chọn file .html, .htm hoặc .zip trước khi đăng.';
            ctx.showToast(msg, 'warning');
            st.saving = false;
            st.statusText = '';
            ctx.render();
            return;
          }

          if (!resolvedFile || (!resolvedFile.startsWith('/html-apps/') && !resolvedFile.startsWith('/html-docs/'))) {
            throw new Error('Đường dẫn file HTML sau khi tải lên không hợp lệ.');
          }

          updateStatus('Đang lưu vào Thư viện Trang chủ...');
          const payload = {
            title,
            category: st.category === 'doc' ? 'doc' : 'game',
            tone: ['crimson', 'cobalt', 'emerald'].includes(st.tone) ? st.tone : 'crimson',
            cover: VALID_COVERS.has(st.cover) ? st.cover : '/assets/card-html-game.svg',
            summary: String(st.summary || '').trim().slice(0, 320),
            tags: parseTags(st.tagsText),
            file: resolvedFile,
            appKey: resolvedAppKey,
            fileName: resolvedFileName,
            fileSize: resolvedFileSize,
          };
          if (st.editingId) {
            payload.id = st.editingId;
          }

          const res = await ctx.apiFetch('/api/public-html/save', {
            method: 'POST',
            body: payload,
          });
          if (!res || !res.ok) {
            if (newlyUploadedAppKey && typeof ctx.deleteHtmlAppBundle === 'function') {
              ctx.deleteHtmlAppBundle({ appKey: newlyUploadedAppKey }).catch(() => {});
            }
            throw new Error(res?.error || 'Không thể lưu mục HTML vào thư viện Trang chủ.');
          }

          const wasEditing = Boolean(st.editingId);
          if (!ctx.appState.data) ctx.appState.data = {};
          if (Array.isArray(res.items)) {
            ctx.appState.data.publicHtmlItems = res.items;
          } else if (res.item) {
            const prev = getPublicItems(ctx).filter((it) => String(it?.id || '') !== String(res.item.id || ''));
            ctx.appState.data.publicHtmlItems = [res.item, ...prev];
          }

          resetFormState(st);
          ctx.showToast(
            wasEditing ? 'Đã cập nhật mục HTML trên Trang chủ!' : 'Đã đăng mục HTML lên Trang chủ!',
            'success'
          );
          ctx.render();
        } catch (err) {
          if (newlyUploadedAppKey && typeof ctx.deleteHtmlAppBundle === 'function') {
            ctx.deleteHtmlAppBundle({ appKey: newlyUploadedAppKey }).catch(() => {});
          }
          st.saving = false;
          st.statusText = '';
          ctx.showToast(err?.message || 'Có lỗi xảy ra khi lưu mục HTML.', 'error');
          ctx.render();
        }
      };
    }

    const searchInput = document.getElementById('pubhtml-search');
    if (searchInput) {
      searchInput.oninput = () => {
        st.searchQuery = searchInput.value;
        const listEl = document.getElementById('pubhtml-item-list');
        if (listEl) {
          listEl.innerHTML = renderItemCardsHtml(ctx, getPublicItems(ctx), st);
          bindListActions(ctx, listEl);
        }
      };
    }

    document.querySelectorAll('[data-pubhtml-filter]').forEach((btn) => {
      btn.onclick = () => {
        const nextCat = btn.getAttribute('data-pubhtml-filter');
        if (!['all', 'game', 'doc'].includes(nextCat) || st.filterCat === nextCat) return;
        syncDraftFromDom();
        st.filterCat = nextCat;
        ctx.render();
      };
    });

    bindListActions(ctx, document.getElementById('pubhtml-item-list'));
  }

  global.MS_MAI_PUBLIC_HTML_STUDIO = {
    createInitialState,
    render,
    bindEvents,
  };
})(window);
