(function (global) {
  'use strict';

  const DEFAULT_CATEGORIES = [{ id: 'dong-ho-co', label: 'Đồng hồ cổ', count: 0 }];

  const COLSTU_ICONS = {
    clock:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" width="32" height="32" aria-hidden="true"><rect x="6" y="2.5" width="12" height="19" rx="4"/><circle cx="12" cy="9.5" r="3.2"/><path d="M12 8v1.6l1.1.8"/><path d="M12 12.7v4.3"/><circle cx="12" cy="17.8" r="1.2"/></svg>',
    search:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="15" height="15" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    edit:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" width="15" height="15" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4Z"/></svg>',
    trash:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" width="15" height="15" aria-hidden="true"><path d="M3 6h18"/><path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg>',
    upload:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="18" height="18" aria-hidden="true"><path d="M12 15V4"/><path d="m7 9 5-5 5 5"/><path d="M5 17v2a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-2"/></svg>',
    close:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" width="18" height="18" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',
    plus:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" width="15" height="15" aria-hidden="true"><path d="M12 5v14"/><path d="M5 12h14"/></svg>',
  };

  let fetchSeq = 0;

  function createInitialState() {
    return {
      loading: false,
      loadedOnce: false,
      error: '',
      saving: false,
      uploadingPhotos: false,
      uploadProgressText: '',
      categories: DEFAULT_CATEGORIES.map((c) => ({ ...c })),
      items: [],
      reactions: {},
      drawerOpen: false,
      editingId: '',
      titleDraft: '',
      categoryDraft: 'dong-ho-co',
      originDraft: '',
      eraDraft: '',
      materialDraft: '',
      summaryDraft: '',
      storyDraft: '',
      imagesDraft: [],
      featuredDraft: false,
      newCategoryLabel: '',
      renamingCategoryId: '',
      renamingCategoryLabel: '',
      savingCategory: false,
      filterCategory: 'all',
      searchQuery: '',
    };
  }

  function ensureState(ctx) {
    if (!ctx.appState.collectionsStudio || typeof ctx.appState.collectionsStudio !== 'object') {
      ctx.appState.collectionsStudio = createInitialState();
    }
    const st = ctx.appState.collectionsStudio;
    if (!Array.isArray(st.categories) || st.categories.length === 0) {
      st.categories = DEFAULT_CATEGORIES.map((c) => ({ ...c }));
    }
    if (!Array.isArray(st.items)) st.items = [];
    if (!Array.isArray(st.imagesDraft)) st.imagesDraft = [];
    if (!st.reactions || typeof st.reactions !== 'object') st.reactions = {};
    st.drawerOpen = Boolean(st.drawerOpen);
    if (!st.categoryDraft && st.categories.length > 0) {
      st.categoryDraft = st.categories[0].id;
    }
    return st;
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

  function normSearch(str) {
    return String(str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .trim();
  }

  function resetDraft(st) {
    st.editingId = '';
    st.titleDraft = '';
    st.categoryDraft = st.categories.some((c) => c.id === 'dong-ho-co')
      ? 'dong-ho-co'
      : st.categories[0]?.id || 'dong-ho-co';
    st.originDraft = '';
    st.eraDraft = '';
    st.materialDraft = '';
    st.summaryDraft = '';
    st.storyDraft = '';
    st.imagesDraft = [];
    st.featuredDraft = false;
  }

  function resizeCollectionPhoto(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('Không thể đọc file ảnh đã chọn.'));
      reader.onload = () => {
        const rawDataUrl = String(reader.result || '');
        const img = new Image();
        img.onerror = () => reject(new Error('File ảnh không hợp lệ hoặc bị hỏng.'));
        img.onload = () => {
          try {
            const maxDim = 1600;
            const w = img.naturalWidth || maxDim;
            const h = img.naturalHeight || maxDim;
            const ratio = Math.min(1, maxDim / w, maxDim / h);
            const targetW = Math.max(1, Math.round(w * ratio));
            const targetH = Math.max(1, Math.round(h * ratio));
            const canvas = document.createElement('canvas');
            canvas.width = targetW;
            canvas.height = targetH;
            const c2d = canvas.getContext('2d');
            if (!c2d) {
              resolve({ dataUrl: rawDataUrl, filename: file.name || 'collection.jpg' });
              return;
            }
            c2d.drawImage(img, 0, 0, targetW, targetH);
            const webpData = canvas.toDataURL('image/webp', 0.86);
            if (webpData.startsWith('data:image/webp')) {
              resolve({ dataUrl: webpData, filename: 'collection-photo.webp' });
              return;
            }
            const jpgData = canvas.toDataURL('image/jpeg', 0.88);
            resolve({ dataUrl: jpgData, filename: 'collection-photo.jpg' });
          } catch (_) {
            resolve({ dataUrl: rawDataUrl, filename: file.name || 'collection.jpg' });
          }
        };
        img.src = rawDataUrl;
      };
      reader.readAsDataURL(file);
    });
  }

  async function loadCollectionsData(ctx, force = false) {
    const st = ensureState(ctx);
    if (st.loading && !force) return;
    const reqId = ++fetchSeq;
    st.loading = true;
    st.error = '';
    ctx.render();

    try {
      const res = await ctx.apiFetch('/api/public/collections', { method: 'GET' });
      if (reqId !== fetchSeq) return;
      if (!res || !res.ok) {
        throw new Error(res?.error || 'Không thể tải dữ liệu bộ sưu tập.');
      }
      st.categories = Array.isArray(res.categories) && res.categories.length
        ? res.categories
        : DEFAULT_CATEGORIES.map((c) => ({ ...c }));
      st.items = Array.isArray(res.items) ? res.items : [];
      st.reactions = res.reactions && typeof res.reactions === 'object' ? res.reactions : {};
      if (!st.categories.some((c) => c.id === st.categoryDraft)) {
        st.categoryDraft = st.categories[0].id;
      }
      st.loadedOnce = true;
      st.loading = false;
      st.error = '';
    } catch (err) {
      if (reqId !== fetchSeq) return;
      st.loading = false;
      st.loadedOnce = true;
      st.error = err?.message || 'Lỗi tải dữ liệu bộ sưu tập.';
    }
    ctx.render();
  }

  function renderGalleryCardsHtml(ctx, st) {
    const totalItems = st.items.length;
    const filterQuery = normSearch(st.searchQuery);
    const filteredItems = st.items.filter((it) => {
      if (st.filterCategory !== 'all' && it.category !== st.filterCategory) return false;
      if (!filterQuery) return true;
      const hay = normSearch([it.title, it.categoryLabel, it.origin, it.era, it.material, it.summary, it.story].join(' '));
      return hay.includes(filterQuery);
    });

    if (totalItems === 0) {
      return `
        <div class="colstu-empty">
          <div class="colstu-empty-ic">${COLSTU_ICONS.clock}</div>
          <strong>Chưa có hiện vật nào</strong>
          <span>Bấm <b>+ Đăng hiện vật</b> ở góc trên phải để thêm món đồ sưu tập đầu tiên nhé!</span>
        </div>
      `;
    }
    if (filteredItems.length === 0) {
      return `
        <div class="colstu-empty">
          <strong>Không tìm thấy hiện vật phù hợp</strong>
          <span>Thử đổi từ khóa tìm kiếm hoặc chọn lại chủ đề.</span>
        </div>
      `;
    }

    return filteredItems
      .map((it) => {
        const cover = it.cover || (Array.isArray(it.images) && it.images[0]) || '';
        const imgCount = Array.isArray(it.images) && it.images.length > 0 ? it.images.length : cover ? 1 : 0;
        const metaLine = [it.origin, it.era].filter(Boolean).join(' · ') || it.categoryLabel || 'Bộ sưu tập';
        return `
          <article class="colstu-card">
            <div class="colstu-card-media">
              ${
                cover
                  ? `<img src="${esc(ctx, cover)}" alt="${esc(ctx, it.title)}" class="colstu-card-img" loading="lazy" />`
                  : `<div class="colstu-card-ph">${COLSTU_ICONS.clock}</div>`
              }
              ${it.featured ? '<span class="colstu-badge-featured">★ Nổi bật</span>' : ''}
              ${imgCount > 0 ? `<span class="colstu-badge-count">${imgCount} ảnh</span>` : ''}
            </div>
            <div class="colstu-card-body">
              <h3 class="colstu-card-title" title="${esc(ctx, it.title)}">${esc(ctx, it.title)}</h3>
              <p class="colstu-card-meta" title="${esc(ctx, metaLine)}">${esc(ctx, metaLine)}</p>
              <div class="colstu-card-actions">
                <button type="button" data-col-edit-item="${esc(ctx, it.id)}" class="colstu-btn-card-edit">Sửa</button>
                <button type="button" data-col-delete-item="${esc(ctx, it.id)}" class="colstu-btn-card-del" aria-label="Xóa ${esc(ctx, it.title)}" title="Xóa">${COLSTU_ICONS.trash}</button>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function renderPhotoSlotsHtml(ctx, st) {
    const slots = [];
    for (let i = 0; i < 6; i += 1) {
      const url = st.imagesDraft[i];
      if (url) {
        slots.push(`
          <div class="colstu-slot is-filled${i === 0 ? ' is-cover' : ''}">
            <img src="${esc(ctx, url)}" alt="" class="colstu-slot-img" />
            ${i === 0 ? '<span class="colstu-slot-tag">Ảnh bìa</span>' : ''}
            <div class="colstu-slot-actions">
              ${i > 0 ? `<button type="button" data-col-set-cover="${i}" class="colstu-slot-btn" title="Đặt làm ảnh bìa">Bìa</button>` : ''}
              <button type="button" data-col-remove-img="${i}" class="colstu-slot-btn is-del" title="Xóa ảnh">✕</button>
            </div>
          </div>
        `);
      } else if (i === st.imagesDraft.length) {
        slots.push(`
          <button type="button" class="colstu-slot is-empty is-next" data-col-pick-slot="1" ${st.uploadingPhotos ? 'disabled' : ''} aria-label="Tải ảnh lên">
            <span class="colstu-slot-up">${COLSTU_ICONS.upload}</span>
            <span class="colstu-slot-lbl">${i === 0 ? 'Ảnh bìa' : 'Thêm ảnh'}</span>
          </button>
        `);
      } else {
        slots.push(`
          <button type="button" class="colstu-slot is-empty" data-col-pick-slot="1" ${st.uploadingPhotos ? 'disabled' : ''} aria-label="Tải thêm ảnh">
            <span class="colstu-slot-plus">+</span>
          </button>
        `);
      }
    }
    return slots.join('');
  }

  function renderDrawerHtml(ctx, st) {
    if (!st.drawerOpen) return '';
    const isEditing = Boolean(st.editingId);
    const activeCatObj = st.categories.find((c) => c.id === st.categoryDraft) || st.categories[0];
    const prevCover = st.imagesDraft[0] || '';
    const prevTitle = String(st.titleDraft || '').trim() || 'Tên món đồ';
    const prevMeta = [String(st.originDraft || '').trim() || 'Xuất xứ', String(st.eraDraft || '').trim() || 'Niên đại'].join(' · ');
    const prevSummary = String(st.summaryDraft || '').trim() || 'Lời giới thiệu ngắn sẽ hiện ở đây.';

    return `
      <div id="colstu-drawer-backdrop" class="colstu-backdrop">
        <div id="colstu-drawer" class="colstu-drawer" role="dialog" aria-modal="true" aria-labelledby="colstu-drawer-title">
          <header class="colstu-drawer-head">
            <div>
              <h2 id="colstu-drawer-title" class="colstu-drawer-title">${isEditing ? 'Chỉnh sửa hiện vật' : 'Đăng hiện vật mới'}</h2>
              <p class="colstu-drawer-sub">Ảnh đầu tiên làm ảnh bìa trưng bày</p>
            </div>
            <button type="button" id="btn-col-close-drawer" class="colstu-close-btn" aria-label="Đóng">${COLSTU_ICONS.close}</button>
          </header>

          <div class="colstu-drawer-body">
            <section class="colstu-sec">
              <div class="colstu-sec-head">
                <h3 class="colstu-sec-title">1 · Hình ảnh <span class="colstu-req">*</span></h3>
                <span class="colstu-sec-meta">${st.imagesDraft.length}/6 · PNG, JPG, WEBP</span>
              </div>
              <input id="col-photo-input" type="file" accept="image/png,image/jpeg,image/webp,image/gif" multiple class="sr-only" />
              <div id="col-photo-dropzone" class="colstu-photo-slots">
                ${renderPhotoSlotsHtml(ctx, st)}
              </div>
              <p class="colstu-sec-hint">${
                st.uploadingPhotos
                  ? esc(ctx, st.uploadProgressText || 'Đang tải ảnh lên máy chủ...')
                  : 'Kéo thả nhiều ảnh cùng lúc · hệ thống tự nén gọn cho nhanh'
              }</p>
            </section>

            <section class="colstu-sec">
              <h3 class="colstu-sec-title">2 · Thông tin hiện vật</h3>
              <label class="colstu-field">
                <span class="colstu-label">Tên món đồ</span>
                <input id="col-title-input" type="text" value="${esc(ctx, st.titleDraft)}" maxlength="160" placeholder="VD: Đồng hồ quả lắc ODO 36/8" class="colstu-input" />
              </label>

              <div class="colstu-row-2">
                <label class="colstu-field">
                  <span class="colstu-label">Chủ đề</span>
                  <select id="col-cat-select" class="colstu-select">
                    ${st.categories
                      .map(
                        (c) =>
                          `<option value="${esc(ctx, c.id)}" ${st.categoryDraft === c.id ? 'selected' : ''}>${esc(
                            ctx,
                            c.label
                          )}</option>`
                      )
                      .join('')}
                  </select>
                </label>

                <label class="colstu-field">
                  <span class="colstu-label">Niên đại</span>
                  <input id="col-era-input" type="text" value="${esc(ctx, st.eraDraft)}" maxlength="80" placeholder="VD: Thập niên 1930" class="colstu-input" />
                </label>
              </div>

              <div class="colstu-row-2">
                <label class="colstu-field">
                  <span class="colstu-label">Xuất xứ</span>
                  <input id="col-origin-input" type="text" value="${esc(ctx, st.originDraft)}" maxlength="120" placeholder="VD: Pháp (vùng Morez)" class="colstu-input" />
                </label>

                <label class="colstu-field">
                  <span class="colstu-label">Chất liệu / bộ máy</span>
                  <input id="col-material-input" type="text" value="${esc(ctx, st.materialDraft)}" maxlength="160" placeholder="VD: Gỗ sồi, máy 8 gông" class="colstu-input" />
                </label>
              </div>
            </section>

            <section class="colstu-sec">
              <h3 class="colstu-sec-title">3 · Lời giới thiệu</h3>
              <label class="colstu-field">
                <span class="colstu-label-row">
                  <span class="colstu-label">Giới thiệu ngắn trên thẻ</span>
                  <span id="col-summary-count" class="colstu-sec-meta">${String(st.summaryDraft || '').length}/160</span>
                </span>
                <input id="col-summary-input" type="text" value="${esc(ctx, st.summaryDraft)}" maxlength="160" placeholder="1–2 câu tóm tắt điểm đặc biệt" class="colstu-input" />
              </label>

              <label class="colstu-field">
                <span class="colstu-label">Câu chuyện &amp; nguồn gốc</span>
                <textarea id="col-story-input" rows="4" maxlength="8000" placeholder="Nguồn gốc lịch sử, hãng chế tác, kỷ niệm khi sưu tầm..." class="colstu-textarea">${esc(
                  ctx,
                  st.storyDraft
                )}</textarea>
              </label>
            </section>

            <section class="colstu-sec">
              <h3 class="colstu-sec-title">Xem trước thẻ trưng bày</h3>
              <div class="colstu-preview-card">
                <div class="colstu-preview-thumb">
                  ${
                    prevCover
                      ? `<img src="${esc(ctx, prevCover)}" alt="" class="colstu-slot-img" />`
                      : COLSTU_ICONS.clock
                  }
                </div>
                <div class="colstu-preview-body">
                  <span id="col-prev-cat" class="colstu-preview-cat">${esc(ctx, activeCatObj?.label || 'Bộ sưu tập')}</span>
                  <strong id="col-prev-title" class="colstu-preview-title">${esc(ctx, prevTitle)}</strong>
                  <span id="col-prev-meta" class="colstu-preview-meta">${esc(ctx, prevMeta)}</span>
                  <p id="col-prev-summary" class="colstu-preview-summary">${esc(ctx, prevSummary)}</p>
                </div>
              </div>
            </section>
          </div>

          <footer class="colstu-drawer-foot">
            <div class="colstu-foot-row">
              <button type="button" id="col-featured-switch" role="switch" aria-checked="${st.featuredDraft ? 'true' : 'false'}" class="colstu-toggle-wrap">
                <span class="colstu-switch${st.featuredDraft ? ' is-on' : ''}">
                  <span class="colstu-switch-thumb" aria-hidden="true"></span>
                </span>
                <span class="colstu-toggle-lbl">Ghim nổi bật đầu bộ sưu tập</span>
              </button>
              <button type="button" id="btn-col-cancel-drawer" class="colstu-btn-ghost">Hủy</button>
            </div>
            <button type="button" id="btn-col-save-item" class="colstu-btn-crimson colstu-btn-save" ${st.saving || st.uploadingPhotos ? 'disabled' : ''}>
              ${st.saving ? 'Đang lưu...' : isEditing ? 'Lưu thay đổi' : 'Đăng lên Bộ sưu tập'}
            </button>
          </footer>
        </div>
      </div>
    `;
  }

  function render(ctx) {
    const st = ensureState(ctx);
    if (!st.loadedOnce && !st.loading) {
      setTimeout(() => loadCollectionsData(ctx, false), 0);
    }

    const totalItems = st.items.length;
    const totalCategories = st.categories.length;
    let totalReactions = 0;
    for (const it of st.items) {
      const rx = st.reactions[it.id];
      if (rx && Number(rx.total) > 0) totalReactions += Number(rx.total);
    }

    const activeCatFilterObj =
      st.filterCategory !== 'all' ? st.categories.find((c) => c.id === st.filterCategory) : null;

    const catRowsHtml = st.categories
      .map((c) => {
        const isRenaming = st.renamingCategoryId === c.id;
        const isActiveFilter = st.filterCategory === c.id;
        if (isRenaming) {
          return `
            <div class="colstu-cat-row is-editing">
              <input id="col-rename-cat-input" type="text" value="${esc(ctx, st.renamingCategoryLabel)}" maxlength="60" class="colstu-input colstu-cat-edit-inp" />
              <div class="colstu-cat-acts">
                <button type="button" id="btn-col-save-rename-cat" class="colstu-mini-btn is-save">Lưu</button>
                <button type="button" id="btn-col-cancel-rename-cat" class="colstu-mini-btn">Hủy</button>
              </div>
            </div>
          `;
        }
        return `
          <div class="colstu-cat-row${isActiveFilter ? ' is-active' : ''}">
            <button type="button" data-col-filter-cat="${esc(ctx, c.id)}" class="colstu-cat-name-btn" title="Lọc theo ${esc(ctx, c.label)}">${esc(ctx, c.label)}</button>
            <span class="colstu-cat-count">${Number(c.count || 0)}</span>
            <div class="colstu-cat-acts">
              <button type="button" data-col-rename-cat="${esc(ctx, c.id)}" class="colstu-icon-btn" aria-label="Đổi tên ${esc(ctx, c.label)}" title="Đổi tên">${COLSTU_ICONS.edit}</button>
              ${
                st.categories.length > 1
                  ? `<button type="button" data-col-delete-cat="${esc(ctx, c.id)}" class="colstu-icon-btn is-danger" aria-label="Xóa ${esc(ctx, c.label)}" title="Xóa">${COLSTU_ICONS.trash}</button>`
                  : ''
              }
            </div>
          </div>
        `;
      })
      .join('');

    return `
      <div class="colstu-shell">
        <header class="colstu-header">
          <div class="colstu-header-left">
            <h1 class="colstu-title">Bộ sưu tập ưa thích</h1>
            <p class="colstu-summary">${totalItems} hiện vật đã đăng · ${totalCategories} chủ đề · ${totalReactions} lượt thả cảm xúc</p>
          </div>
          <div class="colstu-header-right">
            <a href="/bo-suu-tap" target="_blank" rel="noopener" class="colstu-ext-btn">Xem trang Bộ sưu tập ↗</a>
            <button type="button" id="btn-col-open-drawer" class="colstu-btn-crimson">${COLSTU_ICONS.plus}<span>Đăng hiện vật</span></button>
          </div>
        </header>

        <div class="colstu-grid">
          <section class="colstu-gallery-card" aria-label="Hiện vật đã đăng">
            <div class="colstu-gallery-toolbar">
              <div class="colstu-gallery-head-left">
                <h2 class="colstu-section-heading">Hiện vật đã đăng</h2>
                ${
                  activeCatFilterObj
                    ? `<button type="button" data-col-filter-cat="all" class="colstu-filter-chip" title="Bỏ lọc">${esc(ctx, activeCatFilterObj.label)} ✕</button>`
                    : ''
                }
              </div>
              <div class="colstu-search-wrap">
                <span class="colstu-search-icon" aria-hidden="true">${COLSTU_ICONS.search}</span>
                <input id="col-list-search" type="search" value="${esc(ctx, st.searchQuery)}" placeholder="Tìm món đồ, xuất xứ..." class="colstu-search-input" />
              </div>
            </div>

            ${
              st.error
                ? `<div class="colstu-error-bar">${esc(ctx, st.error)}</div>`
                : ''
            }

            <div id="colstu-cards-grid" class="colstu-cards-grid">
              ${renderGalleryCardsHtml(ctx, st)}
            </div>
          </section>

          <aside class="colstu-side">
            <section class="colstu-side-card" aria-label="Chủ đề sưu tập">
              <h2 class="colstu-section-heading">Chủ đề sưu tập</h2>
              <div class="colstu-cat-list">${catRowsHtml}</div>
              <div class="colstu-cat-add">
                <input id="col-new-cat-input" type="text" value="${esc(ctx, st.newCategoryLabel)}" maxlength="60" placeholder="VD: Gốm sứ, Sách cổ..." class="colstu-input" ${st.savingCategory ? 'disabled' : ''} />
                <button type="button" id="btn-col-add-cat" class="colstu-btn-crimson colstu-btn-add" ${st.savingCategory ? 'disabled' : ''}>Thêm</button>
              </div>
            </section>
          </aside>
        </div>

        ${renderDrawerHtml(ctx, st)}
      </div>
    `;
  }

  async function uploadSelectedFiles(ctx, fileList) {
    const st = ensureState(ctx);
    const files = Array.from(fileList || []).filter((f) => f && f.type && f.type.startsWith('image/'));
    if (files.length === 0) {
      ctx.showToast('Vui lòng chọn file ảnh (PNG, JPG, WEBP).', 'warning');
      return;
    }
    const remainingSlots = Math.max(0, 6 - st.imagesDraft.length);
    if (remainingSlots <= 0) {
      ctx.showToast('Mỗi hiện vật tối đa 6 ảnh.', 'warning');
      return;
    }
    const batch = files.slice(0, remainingSlots);
    if (files.length > remainingSlots) {
      ctx.showToast(`Chỉ nhận thêm ${remainingSlots} ảnh (tối đa 6 ảnh/món).`, 'info');
    }

    st.uploadingPhotos = true;
    for (let i = 0; i < batch.length; i += 1) {
      st.uploadProgressText = `Đang tải ảnh ${i + 1}/${batch.length}...`;
      ctx.render();
      try {
        const { dataUrl, filename } = await resizeCollectionPhoto(batch[i]);
        const res = await ctx.apiFetch('/api/upload', {
          method: 'POST',
          body: { filename, dataUrl },
        });
        const uploadedUrl = String(res?.url || '').trim();
        if (!res || !res.ok || !uploadedUrl) {
          throw new Error(res?.error || 'Không thể tải ảnh lên máy chủ.');
        }
        if (!st.imagesDraft.includes(uploadedUrl)) {
          st.imagesDraft.push(uploadedUrl);
        }
      } catch (err) {
        ctx.showToast(err?.message || `Lỗi khi tải ảnh thứ ${i + 1}.`, 'error');
      }
    }
    st.uploadingPhotos = false;
    st.uploadProgressText = '';
    ctx.render();
  }

  function updateLivePreview(st) {
    const catEl = document.getElementById('col-prev-cat');
    const titleEl = document.getElementById('col-prev-title');
    const metaEl = document.getElementById('col-prev-meta');
    const sumEl = document.getElementById('col-prev-summary');
    const cntEl = document.getElementById('col-summary-count');
    if (catEl) {
      const catObj = st.categories.find((c) => c.id === st.categoryDraft) || st.categories[0];
      catEl.textContent = catObj?.label || 'Bộ sưu tập';
    }
    if (titleEl) titleEl.textContent = String(st.titleDraft || '').trim() || 'Tên món đồ';
    if (metaEl) {
      metaEl.textContent = [String(st.originDraft || '').trim() || 'Xuất xứ', String(st.eraDraft || '').trim() || 'Niên đại'].join(' · ');
    }
    if (sumEl) {
      sumEl.textContent = String(st.summaryDraft || '').trim() || 'Lời giới thiệu ngắn sẽ hiện ở đây.';
    }
    if (cntEl) cntEl.textContent = `${String(st.summaryDraft || '').length}/160`;
  }

  function bindGalleryActions(ctx, st, rootEl) {
    if (!rootEl) return;
    rootEl.querySelectorAll('[data-col-edit-item]').forEach((btn) => {
      btn.onclick = () => {
        const itemId = btn.getAttribute('data-col-edit-item');
        const found = st.items.find((it) => it.id === itemId);
        if (!found) return;
        st.editingId = found.id;
        st.titleDraft = found.title || '';
        st.categoryDraft = found.category || st.categories[0]?.id || 'dong-ho-co';
        st.originDraft = found.origin || '';
        st.eraDraft = found.era || '';
        st.materialDraft = found.material || '';
        st.summaryDraft = found.summary || '';
        st.storyDraft = found.story || '';
        st.imagesDraft = Array.isArray(found.images) ? [...found.images] : found.cover ? [found.cover] : [];
        st.featuredDraft = Boolean(found.featured);
        st.drawerOpen = true;
        ctx.render();
      };
    });

    rootEl.querySelectorAll('[data-col-delete-item]').forEach((btn) => {
      btn.onclick = async () => {
        const itemId = btn.getAttribute('data-col-delete-item');
        const found = st.items.find((it) => it.id === itemId);
        if (!found) return;
        if (!global.confirm(`Xóa hiện vật "${found.title}" khỏi Bộ sưu tập ưa thích?`)) return;
        try {
          const res = await ctx.apiFetch('/api/collections/delete', {
            method: 'POST',
            body: { id: itemId },
          });
          if (!res || !res.ok) throw new Error(res?.error || 'Không thể xóa hiện vật.');
          if (Array.isArray(res.categories)) st.categories = res.categories;
          if (Array.isArray(res.items)) st.items = res.items;
          if (st.editingId === itemId) {
            resetDraft(st);
            st.drawerOpen = false;
          }
          ctx.showToast('Đã xóa hiện vật khỏi bộ sưu tập.', 'info');
          ctx.render();
        } catch (err) {
          ctx.showToast(err?.message || 'Lỗi khi xóa hiện vật.', 'error');
        }
      };
    });
  }

  function bind(ctx) {
    const st = ensureState(ctx);

    const openDrawerBtn = document.getElementById('btn-col-open-drawer');
    if (openDrawerBtn) {
      openDrawerBtn.onclick = () => {
        resetDraft(st);
        st.drawerOpen = true;
        ctx.render();
        setTimeout(() => document.getElementById('col-title-input')?.focus(), 40);
      };
    }

    const closeDrawer = () => {
      if (!st.drawerOpen) return;
      st.drawerOpen = false;
      ctx.render();
    };
    const closeBtn = document.getElementById('btn-col-close-drawer');
    const cancelBtn = document.getElementById('btn-col-cancel-drawer');
    const backdrop = document.getElementById('colstu-drawer-backdrop');
    if (closeBtn) closeBtn.onclick = closeDrawer;
    if (cancelBtn) cancelBtn.onclick = closeDrawer;
    if (backdrop) {
      backdrop.onclick = (ev) => {
        if (ev.target === backdrop) closeDrawer();
      };
    }

    const onEscKey = (ev) => {
      if (ev.key === 'Escape' && st.drawerOpen) {
        closeDrawer();
      }
    };
    if (global.__msMaiColStuEsc) {
      document.removeEventListener('keydown', global.__msMaiColStuEsc);
    }
    global.__msMaiColStuEsc = onEscKey;
    document.addEventListener('keydown', onEscKey);

    const photoInput = document.getElementById('col-photo-input');
    if (photoInput) {
      photoInput.onchange = () => {
        if (photoInput.files && photoInput.files.length > 0) {
          uploadSelectedFiles(ctx, photoInput.files);
          photoInput.value = '';
        }
      };
    }
    document.querySelectorAll('[data-col-pick-slot]').forEach((btn) => {
      btn.onclick = () => photoInput?.click();
    });

    const dropzone = document.getElementById('col-photo-dropzone');
    if (dropzone) {
      dropzone.ondragover = (ev) => {
        ev.preventDefault();
        dropzone.classList.add('is-dragover');
      };
      dropzone.ondragleave = () => dropzone.classList.remove('is-dragover');
      dropzone.ondrop = (ev) => {
        ev.preventDefault();
        dropzone.classList.remove('is-dragover');
        if (ev.dataTransfer?.files?.length) {
          uploadSelectedFiles(ctx, ev.dataTransfer.files);
        }
      };
    }

    document.querySelectorAll('[data-col-set-cover]').forEach((btn) => {
      btn.onclick = () => {
        const idx = Number(btn.getAttribute('data-col-set-cover'));
        if (Number.isInteger(idx) && idx > 0 && idx < st.imagesDraft.length) {
          const picked = st.imagesDraft.splice(idx, 1)[0];
          st.imagesDraft.unshift(picked);
          ctx.render();
        }
      };
    });

    document.querySelectorAll('[data-col-remove-img]').forEach((btn) => {
      btn.onclick = () => {
        const idx = Number(btn.getAttribute('data-col-remove-img'));
        if (Number.isInteger(idx) && idx >= 0 && idx < st.imagesDraft.length) {
          st.imagesDraft.splice(idx, 1);
          ctx.render();
        }
      };
    });

    const wireInput = (id, key, livePrev = false) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.oninput = (ev) => {
        st[key] = ev.target.value;
        if (livePrev) updateLivePreview(st);
      };
    };
    wireInput('col-title-input', 'titleDraft', true);
    wireInput('col-origin-input', 'originDraft', true);
    wireInput('col-era-input', 'eraDraft', true);
    wireInput('col-material-input', 'materialDraft', false);
    wireInput('col-summary-input', 'summaryDraft', true);
    wireInput('col-story-input', 'storyDraft', false);
    wireInput('col-new-cat-input', 'newCategoryLabel', false);

    const catSelect = document.getElementById('col-cat-select');
    if (catSelect) {
      catSelect.onchange = (ev) => {
        st.categoryDraft = ev.target.value;
        updateLivePreview(st);
      };
    }

    const featuredSwitch = document.getElementById('col-featured-switch');
    if (featuredSwitch) {
      featuredSwitch.onclick = () => {
        st.featuredDraft = !st.featuredDraft;
        featuredSwitch.setAttribute('aria-checked', st.featuredDraft ? 'true' : 'false');
        const sw = featuredSwitch.querySelector('.colstu-switch');
        if (sw) sw.classList.toggle('is-on', st.featuredDraft);
      };
    }

    const saveBtn = document.getElementById('btn-col-save-item');
    if (saveBtn) {
      saveBtn.onclick = async () => {
        const title = String(st.titleDraft || '').trim();
        if (!title) {
          ctx.showToast('Vui lòng nhập tên món đồ sưu tập.', 'warning');
          document.getElementById('col-title-input')?.focus();
          return;
        }
        if (!Array.isArray(st.imagesDraft) || st.imagesDraft.length === 0) {
          ctx.showToast('Vui lòng tải ít nhất 1 ảnh hiện vật trước khi đăng.', 'warning');
          return;
        }
        st.saving = true;
        ctx.render();
        try {
          const catObj = st.categories.find((c) => c.id === st.categoryDraft) || st.categories[0];
          const res = await ctx.apiFetch('/api/collections/save', {
            method: 'POST',
            body: {
              id: st.editingId || '',
              title,
              category: catObj?.id || 'dong-ho-co',
              categoryLabel: catObj?.label || 'Đồng hồ cổ',
              origin: st.originDraft,
              era: st.eraDraft,
              material: st.materialDraft,
              summary: st.summaryDraft,
              story: st.storyDraft,
              images: st.imagesDraft,
              featured: st.featuredDraft,
            },
          });
          if (!res || !res.ok) {
            throw new Error(res?.error || 'Không thể lưu món đồ sưu tập.');
          }
          if (Array.isArray(res.categories) && res.categories.length) st.categories = res.categories;
          if (Array.isArray(res.items)) st.items = res.items;
          const wasEdit = Boolean(st.editingId);
          resetDraft(st);
          st.drawerOpen = false;
          ctx.showToast(wasEdit ? 'Đã cập nhật món đồ sưu tập!' : 'Đã đăng lên Bộ sưu tập ưa thích!', 'success');
        } catch (err) {
          ctx.showToast(err?.message || 'Lỗi khi lưu bộ sưu tập.', 'error');
        } finally {
          st.saving = false;
          ctx.render();
        }
      };
    }

    const addCatBtn = document.getElementById('btn-col-add-cat');
    const newCatInp = document.getElementById('col-new-cat-input');
    const submitNewCat = async () => {
      const label = String(st.newCategoryLabel || '').trim();
      if (!label) {
        ctx.showToast('Vui lòng nhập tên chủ đề mới.', 'warning');
        newCatInp?.focus();
        return;
      }
      st.savingCategory = true;
      ctx.render();
      try {
        const res = await ctx.apiFetch('/api/collections/categories/save', {
          method: 'POST',
          body: { label },
        });
        if (!res || !res.ok) throw new Error(res?.error || 'Không thể thêm chủ đề.');
        if (Array.isArray(res.categories)) st.categories = res.categories;
        if (Array.isArray(res.items)) st.items = res.items;
        if (res.category?.id) st.categoryDraft = res.category.id;
        st.newCategoryLabel = '';
        ctx.showToast(`Đã thêm chủ đề "${label}"!`, 'success');
      } catch (err) {
        ctx.showToast(err?.message || 'Không thể thêm chủ đề.', 'error');
      } finally {
        st.savingCategory = false;
        ctx.render();
      }
    };
    if (addCatBtn) addCatBtn.onclick = submitNewCat;
    if (newCatInp) {
      newCatInp.onkeydown = (ev) => {
        if (ev.key === 'Enter') {
          ev.preventDefault();
          submitNewCat();
        }
      };
    }

    document.querySelectorAll('[data-col-filter-cat]').forEach((btn) => {
      btn.onclick = () => {
        const cid = btn.getAttribute('data-col-filter-cat') || 'all';
        st.filterCategory = st.filterCategory === cid && cid !== 'all' ? 'all' : cid;
        ctx.render();
      };
    });

    document.querySelectorAll('[data-col-rename-cat]').forEach((btn) => {
      btn.onclick = () => {
        const cid = btn.getAttribute('data-col-rename-cat') || '';
        const found = st.categories.find((c) => c.id === cid);
        if (!found) return;
        st.renamingCategoryId = found.id;
        st.renamingCategoryLabel = found.label;
        ctx.render();
        setTimeout(() => document.getElementById('col-rename-cat-input')?.focus(), 0);
      };
    });

    const renameInp = document.getElementById('col-rename-cat-input');
    if (renameInp) {
      renameInp.oninput = (ev) => { st.renamingCategoryLabel = ev.target.value; };
      renameInp.onkeydown = (ev) => {
        if (ev.key === 'Enter') {
          ev.preventDefault();
          document.getElementById('btn-col-save-rename-cat')?.click();
        } else if (ev.key === 'Escape') {
          ev.preventDefault();
          document.getElementById('btn-col-cancel-rename-cat')?.click();
        }
      };
    }
    const cancelRenameBtn = document.getElementById('btn-col-cancel-rename-cat');
    if (cancelRenameBtn) {
      cancelRenameBtn.onclick = () => {
        st.renamingCategoryId = '';
        st.renamingCategoryLabel = '';
        ctx.render();
      };
    }
    const saveRenameBtn = document.getElementById('btn-col-save-rename-cat');
    if (saveRenameBtn) {
      saveRenameBtn.onclick = async () => {
        const label = String(st.renamingCategoryLabel || '').trim();
        if (!label || !st.renamingCategoryId) return;
        st.savingCategory = true;
        ctx.render();
        try {
          const res = await ctx.apiFetch('/api/collections/categories/save', {
            method: 'POST',
            body: { id: st.renamingCategoryId, label },
          });
          if (!res || !res.ok) throw new Error(res?.error || 'Không thể đổi tên chủ đề.');
          if (Array.isArray(res.categories)) st.categories = res.categories;
          if (Array.isArray(res.items)) st.items = res.items;
          st.renamingCategoryId = '';
          st.renamingCategoryLabel = '';
          ctx.showToast('Đã cập nhật tên chủ đề.', 'success');
        } catch (err) {
          ctx.showToast(err?.message || 'Không thể đổi tên chủ đề.', 'error');
        } finally {
          st.savingCategory = false;
          ctx.render();
        }
      };
    }

    document.querySelectorAll('[data-col-delete-cat]').forEach((btn) => {
      btn.onclick = async () => {
        const cid = btn.getAttribute('data-col-delete-cat') || '';
        const found = st.categories.find((c) => c.id === cid);
        if (!found) return;
        if (!global.confirm(`Xóa chủ đề "${found.label}"? Các hiện vật thuộc chủ đề này sẽ chuyển sang chủ đề còn lại.`)) {
          return;
        }
        try {
          const res = await ctx.apiFetch('/api/collections/categories/delete', {
            method: 'POST',
            body: { id: cid },
          });
          if (!res || !res.ok) throw new Error(res?.error || 'Không thể xóa chủ đề.');
          if (Array.isArray(res.categories)) st.categories = res.categories;
          if (Array.isArray(res.items)) st.items = res.items;
          if (st.filterCategory === cid) st.filterCategory = 'all';
          if (st.categoryDraft === cid && st.categories[0]) st.categoryDraft = st.categories[0].id;
          ctx.showToast('Đã xóa chủ đề.', 'info');
          ctx.render();
        } catch (err) {
          ctx.showToast(err?.message || 'Không thể xóa chủ đề.', 'error');
        }
      };
    });

    const listSearch = document.getElementById('col-list-search');
    if (listSearch) {
      listSearch.oninput = (ev) => {
        st.searchQuery = ev.target.value;
        const gridEl = document.getElementById('colstu-cards-grid');
        if (gridEl) {
          gridEl.innerHTML = renderGalleryCardsHtml(ctx, st);
          bindGalleryActions(ctx, st, gridEl);
        }
      };
    }

    bindGalleryActions(ctx, st, document.getElementById('colstu-cards-grid'));
  }

  global.MS_MAI_COLLECTIONS_STUDIO = {
    createInitialState,
    render,
    bind,
  };
})(window);
