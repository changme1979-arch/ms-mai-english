(function (global) {
  'use strict';

  const DEFAULT_CATEGORIES = [{ id: 'dong-ho-co', label: 'Đồng hồ cổ', count: 0 }];
  const REACTION_EMOJI = [
    ['like', '/assets/reactions/thich.svg', 'Thích'],
    ['love', '/assets/reactions/yeu-thich.svg', 'Yêu thích'],
    ['haha', '/assets/reactions/haha.svg', 'Haha'],
    ['wow', '/assets/reactions/wow.svg', 'Wow'],
    ['sad', '/assets/reactions/buon.svg', 'Buồn'],
    ['angry', '/assets/reactions/phan-no.svg', 'Phẫn nộ'],
    ['dislike', '/assets/reactions/khong-thich.svg', 'Không thích'],
  ];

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

  function renderReactionChips(reactionsObj) {
    if (!reactionsObj || typeof reactionsObj !== 'object' || !reactionsObj.total) {
      return '<span class="coladmin-react-muted">Chưa có cảm xúc</span>';
    }
    const parts = [];
    for (const [key, icon, label] of REACTION_EMOJI) {
      const count = Number(reactionsObj[key] || 0);
      if (count > 0) {
        parts.push(`<span class="coladmin-react-chip" title="${label}"><img class="hd-react-icon" src="${icon}" alt="${label}" width="15" height="15" /> ${count}</span>`);
      }
    }
    return parts.join('');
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

    const filterQuery = normSearch(st.searchQuery);
    const filteredItems = st.items.filter((it) => {
      if (st.filterCategory !== 'all' && it.category !== st.filterCategory) return false;
      if (!filterQuery) return true;
      const hay = normSearch([it.title, it.categoryLabel, it.origin, it.era, it.material, it.summary, it.story].join(' '));
      return hay.includes(filterQuery);
    });

    const isEditing = Boolean(st.editingId);

    return `
      <div class="coladmin-wrap space-y-5">
        <div class="surface-panel p-5 sm:p-6">
          <div class="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 class="text-lg sm:text-xl font-extrabold text-ink-navy">Bộ sưu tập ưa thích</h2>
              <p class="text-xs sm:text-sm text-ink-muted mt-1">Đăng ảnh đồng hồ cổ &amp; kỷ vật kèm xuất xứ, niên đại và câu chuyện nguồn gốc lên trang công khai.</p>
            </div>
            <div class="flex flex-wrap items-center gap-2">
              <a href="/bo-suu-tap" target="_blank" rel="noopener" class="mat-secondary-pill-btn">Xem trang Bộ sưu tập ↗</a>
              <button type="button" id="btn-col-refresh" class="mat-secondary-pill-btn cursor-pointer" ${st.loading ? 'disabled' : ''}>
                ${st.loading ? 'Đang tải...' : 'Làm mới'}
              </button>
            </div>
          </div>

          <div class="coladmin-kpi-grid mt-4">
            <div class="coladmin-kpi">
              <span class="coladmin-kpi-label">Tổng hiện vật đã đăng</span>
              <strong class="coladmin-kpi-value">${totalItems}</strong>
            </div>
            <div class="coladmin-kpi">
              <span class="coladmin-kpi-label">Chủ đề sưu tập</span>
              <strong class="coladmin-kpi-value">${totalCategories}</strong>
            </div>
            <div class="coladmin-kpi">
              <span class="coladmin-kpi-label">Tổng lượt thả cảm xúc</span>
              <strong class="coladmin-kpi-value">${totalReactions}</strong>
            </div>
          </div>
        </div>

        <div id="coladmin-editor-panel" class="surface-panel p-5 sm:p-6 space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 class="text-base sm:text-lg font-extrabold text-ink-navy">
                ${isEditing ? 'Chỉnh sửa món đồ sưu tập' : 'Đăng món đồ sưu tập mới (VD: Đồng hồ cổ)'}
              </h3>
              <p class="text-xs text-ink-muted mt-0.5">Tải từ 1 đến 6 ảnh sắc nét, ảnh đầu tiên làm ảnh bìa trưng bày.</p>
            </div>
            ${
              isEditing
                ? `<button type="button" id="btn-col-cancel-edit" class="mat-secondary-pill-btn cursor-pointer">Hủy sửa &amp; Tạo mới</button>`
                : ''
            }
          </div>

          <div class="space-y-2.5">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <label class="text-xs sm:text-sm font-bold text-ink-navy">
                Hình ảnh hiện vật (${st.imagesDraft.length}/6 ảnh) *
              </label>
              <button type="button" id="btn-col-pick-photos" class="btn-cobalt px-4 py-2 min-h-[40px] rounded-full text-xs font-bold cursor-pointer" ${st.uploadingPhotos || st.imagesDraft.length >= 6 ? 'disabled' : ''}>
                ${st.uploadingPhotos ? esc(ctx, st.uploadProgressText || 'Đang tải ảnh...') : '+ Chọn ảnh từ máy / điện thoại'}
              </button>
              <input id="col-photo-input" type="file" accept="image/png,image/jpeg,image/webp,image/gif" multiple class="hidden" />
            </div>

            <div id="col-photo-dropzone" class="coladmin-dropzone">
              ${
                st.imagesDraft.length === 0
                  ? `
                    <div class="coladmin-drop-empty">
                      <span class="text-2xl" aria-hidden="true">🕰️</span>
                      <div class="text-xs sm:text-sm font-bold text-ink-navy">Chưa có ảnh nào — bấm "+ Chọn ảnh" hoặc kéo thả ảnh vào đây</div>
                      <div class="text-xs text-ink-muted">Hỗ trợ PNG, JPG, WEBP (tối đa 6 ảnh mỗi hiện vật; hệ thống tự nén gọn cho nhanh).</div>
                    </div>
                  `
                  : `
                    <div class="coladmin-photo-grid">
                      ${st.imagesDraft
                        .map(
                          (imgUrl, idx) => `
                            <div class="coladmin-photo-tile${idx === 0 ? ' is-cover' : ''}">
                              <img src="${esc(ctx, imgUrl)}" alt="" class="coladmin-photo-img" />
                              ${idx === 0 ? '<span class="coladmin-cover-tag">Ảnh bìa</span>' : ''}
                              <div class="coladmin-photo-actions">
                                ${
                                  idx > 0
                                    ? `<button type="button" data-col-set-cover="${idx}" class="coladmin-photo-btn" title="Đặt làm ảnh bìa">Bìa</button>`
                                    : ''
                                }
                                ${
                                  idx > 0
                                    ? `<button type="button" data-col-move-img="${idx}:-1" class="coladmin-photo-btn" title="Đưa sang trái">←</button>`
                                    : ''
                                }
                                ${
                                  idx < st.imagesDraft.length - 1
                                    ? `<button type="button" data-col-move-img="${idx}:1" class="coladmin-photo-btn" title="Đưa sang phải">→</button>`
                                    : ''
                                }
                                <button type="button" data-col-remove-img="${idx}" class="coladmin-photo-btn is-danger" title="Xóa ảnh này">✕</button>
                              </div>
                            </div>
                          `
                        )
                        .join('')}
                    </div>
                  `
              }
            </div>
          </div>

          <div class="coladmin-form-grid">
            <label class="space-y-1">
              <span class="text-xs font-bold text-ink-navy block">Tên món đồ sưu tập *</span>
              <input id="col-title-input" type="text" value="${esc(ctx, st.titleDraft)}" maxlength="160" placeholder="VD: Đồng hồ quả lắc ODO 36/8 Pháp" class="w-full px-3.5 py-2.5 min-h-[44px] rounded-xl border border-slate-200 bg-white text-sm" />
            </label>

            <label class="space-y-1">
              <span class="text-xs font-bold text-ink-navy block">Chủ đề bộ sưu tập</span>
              <select id="col-cat-select" class="w-full px-3.5 py-2.5 min-h-[44px] rounded-xl border border-slate-200 bg-white text-sm">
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

            <label class="space-y-1">
              <span class="text-xs font-bold text-ink-navy block">Xuất xứ / Quốc gia</span>
              <input id="col-origin-input" type="text" value="${esc(ctx, st.originDraft)}" maxlength="120" placeholder="VD: Pháp (vùng Morez) / Đức / Thụy Sĩ" class="w-full px-3.5 py-2.5 min-h-[44px] rounded-xl border border-slate-200 bg-white text-sm" />
            </label>

            <label class="space-y-1">
              <span class="text-xs font-bold text-ink-navy block">Niên đại / Năm sản xuất</span>
              <input id="col-era-input" type="text" value="${esc(ctx, st.eraDraft)}" maxlength="80" placeholder="VD: Thập niên 1930 · Khoảng năm 1955" class="w-full px-3.5 py-2.5 min-h-[44px] rounded-xl border border-slate-200 bg-white text-sm" />
            </label>
          </div>

          <label class="space-y-1 block">
            <span class="text-xs font-bold text-ink-navy block">Chất liệu / Bộ máy / Đặc điểm nổi bật</span>
            <input id="col-material-input" type="text" value="${esc(ctx, st.materialDraft)}" maxlength="160" placeholder="VD: Vỏ gỗ sồi chạm khắc thủ công, máy cơ 8 gông đồng đánh chuông Westminster" class="w-full px-3.5 py-2.5 min-h-[44px] rounded-xl border border-slate-200 bg-white text-sm" />
          </label>

          <label class="space-y-1 block">
            <span class="text-xs font-bold text-ink-navy block">Giới thiệu ngắn trên thẻ trưng bày</span>
            <input id="col-summary-input" type="text" value="${esc(ctx, st.summaryDraft)}" maxlength="320" placeholder="1–2 câu tóm tắt điểm đặc biệt của món đồ (không bắt buộc)..." class="w-full px-3.5 py-2.5 min-h-[44px] rounded-xl border border-slate-200 bg-white text-sm" />
          </label>

          <label class="space-y-1 block">
            <span class="text-xs font-bold text-ink-navy block">Câu chuyện &amp; Nguồn gốc chi tiết</span>
            <textarea id="col-story-input" rows="5" maxlength="8000" placeholder="Kể về nguồn gốc lịch sử, hãng chế tác, âm thanh hoặc kỷ niệm khi cô sưu tầm được hiện vật này..." class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm leading-relaxed">${esc(
              ctx,
              st.storyDraft
            )}</textarea>
          </label>

          <div class="flex flex-wrap items-center justify-between gap-3 pt-1">
            <label class="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-ink-navy cursor-pointer">
              <input id="col-featured-check" type="checkbox" ${st.featuredDraft ? 'checked' : ''} class="w-4 h-4 rounded" />
              <span>★ Ghim lên vị trí nổi bật đầu bộ sưu tập</span>
            </label>

            <div class="flex flex-wrap items-center gap-2">
              <button type="button" id="btn-col-save-item" class="btn-cobalt px-6 py-2.5 min-h-[44px] rounded-full text-xs sm:text-sm font-bold cursor-pointer" ${st.saving || st.uploadingPhotos ? 'disabled' : ''}>
                ${
                  st.saving
                    ? 'Đang lưu...'
                    : isEditing
                      ? 'Lưu thay đổi'
                      : 'Đăng lên Bộ sưu tập'
                }
              </button>
            </div>
          </div>
        </div>

        <div class="surface-panel p-5 sm:p-6 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 class="text-sm sm:text-base font-extrabold text-ink-navy">Quản lý chủ đề sưu tập (${totalCategories})</h3>
              <p class="text-xs text-ink-muted">Ngoài "Đồng hồ cổ", cô có thể tạo thêm chủ đề khác (VD: Gốm sứ, Sách cổ, Tem thư...).</p>
            </div>
          </div>

          <div class="flex flex-col sm:flex-row gap-2">
            <input id="col-new-cat-input" type="text" value="${esc(ctx, st.newCategoryLabel)}" maxlength="60" placeholder="Tên chủ đề mới (VD: Đồ gốm xưa)..." class="flex-1 px-3.5 py-2 min-h-[42px] rounded-xl border border-slate-200 bg-white text-sm" />
            <button type="button" id="btn-col-add-cat" class="btn-cobalt px-5 py-2 min-h-[42px] rounded-full text-xs font-bold shrink-0 cursor-pointer" ${st.savingCategory ? 'disabled' : ''}>
              + Thêm chủ đề
            </button>
          </div>

          <div class="flex flex-wrap gap-2 pt-1">
            ${st.categories
              .map((c) => {
                const isRenaming = st.renamingCategoryId === c.id;
                if (isRenaming) {
                  return `
                    <div class="coladmin-cat-chip is-editing">
                      <input id="col-rename-cat-input" type="text" value="${esc(ctx, st.renamingCategoryLabel)}" maxlength="60" class="px-2 py-1 text-xs rounded-lg border border-slate-300 bg-white" />
                      <button type="button" id="btn-col-save-rename-cat" class="text-xs font-bold text-cobalt cursor-pointer">Lưu</button>
                      <button type="button" id="btn-col-cancel-rename-cat" class="text-xs font-semibold text-ink-muted cursor-pointer">Hủy</button>
                    </div>
                  `;
                }
                return `
                  <div class="coladmin-cat-chip">
                    <span class="font-bold text-ink-navy">${esc(ctx, c.label)}</span>
                    <span class="coladmin-cat-count">${Number(c.count || 0)}</span>
                    <button type="button" data-col-rename-cat="${esc(ctx, c.id)}" class="coladmin-cat-act cursor-pointer">Sửa</button>
                    ${
                      st.categories.length > 1
                        ? `<button type="button" data-col-delete-cat="${esc(ctx, c.id)}" class="coladmin-cat-act is-danger cursor-pointer">Xóa</button>`
                        : ''
                    }
                  </div>
                `;
              })
              .join('')}
          </div>
        </div>

        <div class="surface-panel p-5 sm:p-6 space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <h3 class="text-sm sm:text-base font-extrabold text-ink-navy">Danh sách hiện vật đã đăng (${totalItems})</h3>
            <div class="flex flex-wrap items-center gap-2 w-full sm:w-auto">
              <select id="col-list-filter-cat" class="px-3 py-2 min-h-[40px] rounded-xl border border-slate-200 bg-white text-xs sm:text-sm">
                <option value="all" ${st.filterCategory === 'all' ? 'selected' : ''}>Tất cả chủ đề (${totalItems})</option>
                ${st.categories
                  .map(
                    (c) =>
                      `<option value="${esc(ctx, c.id)}" ${st.filterCategory === c.id ? 'selected' : ''}>${esc(
                        ctx,
                        c.label
                      )} (${Number(c.count || 0)})</option>`
                  )
                  .join('')}
              </select>
              <input id="col-list-search" type="search" value="${esc(ctx, st.searchQuery)}" placeholder="Tìm món đồ, xuất xứ..." class="flex-1 sm:w-52 px-3 py-2 min-h-[40px] rounded-xl border border-slate-200 bg-white text-xs sm:text-sm" />
            </div>
          </div>

          ${
            st.error
              ? `<div class="p-3.5 rounded-xl border border-rose-200 bg-rose-50 text-rose-800 text-xs font-semibold">${esc(ctx, st.error)}</div>`
              : ''
          }

          ${
            filteredItems.length === 0
              ? `
                <div class="p-6 text-center rounded-2xl border border-dashed border-slate-200 text-xs sm:text-sm text-ink-muted">
                  ${
                    totalItems === 0
                      ? 'Chưa có hiện vật nào. Cô hãy dùng khung phía trên để tải ảnh và viết nguồn gốc cho chiếc đồng hồ cổ đầu tiên nhé!'
                      : 'Không tìm thấy hiện vật khớp với bộ lọc.'
                  }
                </div>
              `
              : `
                <div class="space-y-3">
                  ${filteredItems
                    .map((it) => {
                      const cover = it.cover || (Array.isArray(it.images) && it.images[0]) || '/assets/cover-speak-english.webp';
                      const imgCount = Array.isArray(it.images) ? it.images.length : 1;
                      const rxHtml = renderReactionChips(st.reactions[it.id]);
                      return `
                        <div class="coladmin-item-row">
                          <img src="${esc(ctx, cover)}" alt="" class="coladmin-item-thumb" />
                          <div class="coladmin-item-main">
                            <div class="flex flex-wrap items-center gap-2">
                              <span class="px-2 py-0.5 rounded-full text-[11px] font-bold bg-amber-100 text-amber-900">${esc(
                                ctx,
                                it.categoryLabel || 'Bộ sưu tập'
                              )}</span>
                              ${it.featured ? '<span class="px-2 py-0.5 rounded-full text-[11px] font-bold bg-rose-100 text-rose-800">★ Tâm đắc</span>' : ''}
                              <span class="text-[11px] font-semibold text-ink-muted">📷 ${imgCount} ảnh</span>
                              ${it.origin ? `<span class="text-[11px] font-semibold text-ink-muted">· 🌍 ${esc(ctx, it.origin)}</span>` : ''}
                              ${it.era ? `<span class="text-[11px] font-semibold text-ink-muted">· ⏳ ${esc(ctx, it.era)}</span>` : ''}
                            </div>
                            <div class="text-sm sm:text-base font-extrabold text-ink-navy mt-1">${esc(ctx, it.title)}</div>
                            ${
                              it.summary || it.story
                                ? `<p class="text-xs text-ink-muted line-clamp-2 mt-0.5">${esc(
                                    ctx,
                                    it.summary || it.story.slice(0, 160)
                                  )}</p>`
                                : ''
                            }
                            <div class="flex flex-wrap items-center gap-1.5 mt-2">${rxHtml}</div>
                          </div>
                          <div class="coladmin-item-actions">
                            <button type="button" data-col-edit-item="${esc(ctx, it.id)}" class="mat-secondary-pill-btn cursor-pointer">Sửa</button>
                            <button type="button" data-col-delete-item="${esc(ctx, it.id)}" class="mat-secondary-pill-btn is-danger cursor-pointer">Xóa</button>
                          </div>
                        </div>
                      `;
                    })
                    .join('')}
                </div>
              `
          }
        </div>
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

  function bind(ctx) {
    const st = ensureState(ctx);

    const refreshBtn = document.getElementById('btn-col-refresh');
    if (refreshBtn) refreshBtn.onclick = () => loadCollectionsData(ctx, true);

    const cancelEditBtn = document.getElementById('btn-col-cancel-edit');
    if (cancelEditBtn) {
      cancelEditBtn.onclick = () => {
        resetDraft(st);
        ctx.render();
      };
    }

    const pickPhotosBtn = document.getElementById('btn-col-pick-photos');
    const photoInput = document.getElementById('col-photo-input');
    if (pickPhotosBtn && photoInput) {
      pickPhotosBtn.onclick = () => photoInput.click();
      photoInput.onchange = () => {
        if (photoInput.files && photoInput.files.length > 0) {
          uploadSelectedFiles(ctx, photoInput.files);
          photoInput.value = '';
        }
      };
    }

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

    document.querySelectorAll('[data-col-move-img]').forEach((btn) => {
      btn.onclick = () => {
        const [idxStr, deltaStr] = String(btn.getAttribute('data-col-move-img') || '').split(':');
        const idx = Number(idxStr);
        const delta = Number(deltaStr);
        const target = idx + delta;
        if (
          Number.isInteger(idx) &&
          Number.isInteger(target) &&
          idx >= 0 &&
          target >= 0 &&
          idx < st.imagesDraft.length &&
          target < st.imagesDraft.length
        ) {
          const arr = [...st.imagesDraft];
          const tmp = arr[idx];
          arr[idx] = arr[target];
          arr[target] = tmp;
          st.imagesDraft = arr;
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

    const wireInput = (id, key) => {
      const el = document.getElementById(id);
      if (el) el.oninput = (ev) => { st[key] = ev.target.value; };
    };
    wireInput('col-title-input', 'titleDraft');
    wireInput('col-origin-input', 'originDraft');
    wireInput('col-era-input', 'eraDraft');
    wireInput('col-material-input', 'materialDraft');
    wireInput('col-summary-input', 'summaryDraft');
    wireInput('col-story-input', 'storyDraft');
    wireInput('col-new-cat-input', 'newCategoryLabel');

    const catSelect = document.getElementById('col-cat-select');
    if (catSelect) catSelect.onchange = (ev) => { st.categoryDraft = ev.target.value; };

    const featuredChk = document.getElementById('col-featured-check');
    if (featuredChk) featuredChk.onchange = (ev) => { st.featuredDraft = Boolean(ev.target.checked); };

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

    const listFilter = document.getElementById('col-list-filter-cat');
    if (listFilter) {
      listFilter.onchange = (ev) => {
        st.filterCategory = ev.target.value || 'all';
        ctx.render();
      };
    }
    const listSearch = document.getElementById('col-list-search');
    if (listSearch) {
      listSearch.oninput = (ev) => {
        st.searchQuery = ev.target.value;
        ctx.render();
        setTimeout(() => {
          const el = document.getElementById('col-list-search');
          if (el) {
            el.focus();
            const len = el.value.length;
            try { el.setSelectionRange(len, len); } catch (_) {}
          }
        }, 0);
      };
    }

    document.querySelectorAll('[data-col-edit-item]').forEach((btn) => {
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
        st.imagesDraft = Array.isArray(found.images) ? [...found.images] : (found.cover ? [found.cover] : []);
        st.featuredDraft = Boolean(found.featured);
        ctx.render();
        setTimeout(() => {
          document.getElementById('coladmin-editor-panel')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 20);
      };
    });

    document.querySelectorAll('[data-col-delete-item]').forEach((btn) => {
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
          if (st.editingId === itemId) resetDraft(st);
          ctx.showToast('Đã xóa hiện vật khỏi bộ sưu tập.', 'info');
          ctx.render();
        } catch (err) {
          ctx.showToast(err?.message || 'Lỗi khi xóa hiện vật.', 'error');
        }
      };
    });
  }

  global.MS_MAI_COLLECTIONS_STUDIO = {
    createInitialState,
    render,
    bind,
  };
})(window);
