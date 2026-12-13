(function (global) {
  'use strict';

  const DEFAULT_COVER = '/assets/cover-speak-english.webp';

  const COVER_PRESETS = [
    {
      path: '/assets/cover-speak-english.webp',
      label: 'Giao tiếp English',
    },
    {
      path: '/assets/cover-french.webp',
      label: 'Tiếng Pháp',
    },
    {
      path: '/assets/cover-cambridge-cefr.webp',
      label: 'Cambridge A1–C2',
    },
    {
      path: '/assets/cover-deutsch.webp',
      label: 'Tiếng Đức',
    },
    {
      path: '/assets/cover-ielts.webp',
      label: 'Luyện thi IELTS',
    },
    {
      path: '/assets/cover-toeic.webp',
      label: 'Luyện thi TOEIC',
    },
    {
      path: '/assets/cover-global-success.webp',
      label: 'Global Success',
    },
    {
      path: '/assets/cover-students-class.webp',
      label: 'Lớp học sinh động',
    },
    {
      path: '/assets/card-html-game.svg',
      label: 'Game tương tác',
    },
    {
      path: '/assets/card-vocab-flashcard.svg',
      label: 'Từ vựng',
    },
    {
      path: '/assets/card-grammar-notebook.svg',
      label: 'Ngữ pháp',
    },
    {
      path: '/assets/card-listening-audio.svg',
      label: 'Luyện nghe',
    },
    {
      path: '/assets/card-exam-reading.svg',
      label: 'Luyện đề',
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
  const UPLOAD_COVER_RE = /^\/uploads\/[a-zA-Z0-9._-]+\.(?:png|jpe?g|webp|gif)$/i;

  function normalizeCoverUrl(url) {
    let clean = String(url || '').trim();
    if (!clean || clean.includes('\\') || clean.includes('..') || /[\x00-\x1f]/.test(clean)) {
      return '';
    }
    const origin =
      global && global.location && typeof global.location.origin === 'string'
        ? global.location.origin
        : '';
    if (origin && origin !== 'null' && clean.startsWith(origin + '/')) {
      clean = clean.slice(origin.length);
    }
    if (/^\/\//.test(clean) || /^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(clean)) {
      return '';
    }
    const pathOnly = clean.split(/[?#]/)[0].trim();
    if (!pathOnly) return '';
    const canonical = '/' + pathOnly.replace(/^\/+/, '');
    if (VALID_COVERS.has(canonical) || UPLOAD_COVER_RE.test(canonical)) {
      return canonical;
    }
    return '';
  }

  function isValidCoverUrl(url) {
    return Boolean(normalizeCoverUrl(url));
  }

  function isCustomUploadedCover(url) {
    const canonical = normalizeCoverUrl(url);
    return Boolean(canonical && !VALID_COVERS.has(canonical) && UPLOAD_COVER_RE.test(canonical));
  }

  function resizeImageForCover(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('Không thể đọc file ảnh đã chọn.'));
      reader.onload = () => {
        const rawDataUrl = String(reader.result || '');
        const img = new Image();
        img.onerror = () => reject(new Error('File ảnh không hợp lệ hoặc bị hỏng.'));
        img.onload = () => {
          try {
            const maxW = 1200;
            const maxH = 750;
            let w = img.naturalWidth || maxW;
            let h = img.naturalHeight || maxH;
            const ratio = Math.min(1, maxW / w, maxH / h);
            const targetW = Math.max(1, Math.round(w * ratio));
            const targetH = Math.max(1, Math.round(h * ratio));
            const canvas = document.createElement('canvas');
            canvas.width = targetW;
            canvas.height = targetH;
            const c2d = canvas.getContext('2d');
            if (!c2d) {
              resolve({ dataUrl: rawDataUrl, filename: file.name || 'cover.png' });
              return;
            }
            c2d.drawImage(img, 0, 0, targetW, targetH);
            const webpData = canvas.toDataURL('image/webp', 0.86);
            if (webpData.startsWith('data:image/webp')) {
              resolve({ dataUrl: webpData, filename: 'cover.webp' });
              return;
            }
            const jpgData = canvas.toDataURL('image/jpeg', 0.88);
            resolve({ dataUrl: jpgData, filename: 'cover.jpg' });
          } catch (_) {
            resolve({ dataUrl: rawDataUrl, filename: file.name || 'cover.png' });
          }
        };
        img.src = rawDataUrl;
      };
      reader.readAsDataURL(file);
    });
  }

  const DEFAULT_CATEGORIES = [
    { id: 'game', label: 'Game vui' },
    { id: 'doc', label: 'Tài liệu' },
  ];

  function cleanLegacyHtmlLabel(label) {
    const s = String(label || '').trim().slice(0, 60);
    if (/^game\s+vui\s+html5?$/i.test(s)) return 'Game vui';
    if (/^tài\s+liệu\s+html5?$/i.test(s)) return 'Tài liệu';
    return s;
  }

  function cleanLegacyHtmlTag(tag) {
    const s = String(tag || '').trim().slice(0, 40);
    if (/^html5?\s+tương\s+tác$/i.test(s)) return 'Tương tác';
    return s;
  }

  const CATEGORY_SLUG_RE = /^[a-z0-9][a-z0-9_-]{0,47}$/;
  let bgCategorySyncPromise = null;
  let bgCategorySyncAt = 0;

  function normalizeCategoryId(raw) {
    const clean = String(raw || '')
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9_-]/g, '');
    if (!clean || clean === 'all' || clean === 'soon' || !CATEGORY_SLUG_RE.test(clean)) {
      return '';
    }
    return clean;
  }

  function getDefaultCategoryLabel(catId) {
    if (catId === 'game') return 'Game vui';
    if (catId === 'doc') return 'Tài liệu';
    return catId || 'Tài liệu';
  }

  function getCategories(ctx) {
    const rawCats = ctx?.appState?.data?.publicHtmlCategories;
    const baseList =
      Array.isArray(rawCats) && rawCats.length > 0 ? rawCats : DEFAULT_CATEGORIES;
    const list = [];
    const seen = new Set();

    baseList.forEach((cat) => {
      if (!cat || typeof cat !== 'object') return;
      const id = normalizeCategoryId(cat.id);
      if (!id || seen.has(id)) return;
      seen.add(id);
      const label = cleanLegacyHtmlLabel(cat.label) || getDefaultCategoryLabel(id);
      list.push({ id, label });
    });

    if (list.length === 0) {
      DEFAULT_CATEGORIES.forEach((cat) => {
        seen.add(cat.id);
        list.push({ ...cat });
      });
    }

    const items = getPublicItems(ctx);
    items.forEach((item) => {
      if (!item || typeof item !== 'object') return;
      const id = normalizeCategoryId(item.category);
      if (!id || seen.has(id)) return;
      seen.add(id);
      const label =
        cleanLegacyHtmlLabel(item.categoryLabel) || getDefaultCategoryLabel(id);
      list.push({ id, label });
    });

    list.sort((a, b) =>
      String(a.label || '').localeCompare(String(b.label || ''), 'vi', {
        sensitivity: 'base',
        numeric: true,
      })
    );
    return list;
  }

  function resolveCategoryLabel(ctx, catId, fallbackLabel) {
    const id = normalizeCategoryId(catId);
    const categories = getCategories(ctx);
    const match = categories.find((c) => c.id === id);
    if (match && match.label) return match.label;
    const fb = String(fallbackLabel || '').trim().slice(0, 60);
    if (fb) return fb;
    return getDefaultCategoryLabel(id || 'doc');
  }

  function getDefaultCategoryId(categories) {
    if (!Array.isArray(categories) || categories.length === 0) return 'game';
    const game = categories.find((c) => c.id === 'game');
    return game ? game.id : categories[0].id;
  }

  function createInitialState() {
    return {
      step: 1, // 1 | 'code' | 2
      uploadMode: 'file',
      editingId: '',
      title: '',
      category: 'game',
      tone: 'crimson',
      cover: DEFAULT_COVER,
      customCoverUrl: '',
      uploadingCover: false,
      summary: '',
      tagsText: 'Tương tác, Miễn phí',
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
      newCatInput: '',
      editingCatId: '',
      editingCatLabel: '',
      catSaving: false,
      catMgrExpanded: false,
      catMgrSearch: '',
      filterPickerOpen: false,
      filterPickerSearch: '',
      quickCatOpen: false,
      quickCatLabel: '',
      quickCatSaving: false,
    };
  }

  function ensureState(ctx) {
    if (!ctx.appState.publicHtmlStudio || typeof ctx.appState.publicHtmlStudio !== 'object') {
      ctx.appState.publicHtmlStudio = createInitialState();
    }
    const st = ctx.appState.publicHtmlStudio;
    st.uploadMode = 'file';
    if (st.step !== 1 && st.step !== 2) st.step = 1;
    if (st.editingId) {
      st.step = 2;
    } else if (st.step === 2) {
      const hasValidBundle = Boolean(st.pendingBundle && !st.pendingBundle.error);
      if (!hasValidBundle) {
        st.step = 1;
      }
    }
    const categories = getCategories(ctx);
    const validCatIds = new Set(categories.map((c) => c.id));
    const normCat = normalizeCategoryId(st.category);
    if (!normCat || !validCatIds.has(normCat)) {
      st.category = getDefaultCategoryId(categories);
    } else {
      st.category = normCat;
    }
    if (!['crimson', 'cobalt', 'emerald'].includes(st.tone)) st.tone = 'crimson';
    st.customCoverUrl = isCustomUploadedCover(st.customCoverUrl)
      ? normalizeCoverUrl(st.customCoverUrl)
      : '';
    st.cover = normalizeCoverUrl(st.cover) || DEFAULT_COVER;
    if (!st.customCoverUrl && isCustomUploadedCover(st.cover)) {
      st.customCoverUrl = st.cover;
    }
    st.uploadingCover = Boolean(st.uploadingCover);
    st.catMgrExpanded = Boolean(st.catMgrExpanded);
    if (typeof st.catMgrSearch !== 'string') st.catMgrSearch = '';
    st.filterPickerOpen = Boolean(st.filterPickerOpen);
    if (typeof st.filterPickerSearch !== 'string') st.filterPickerSearch = '';
    const normFilter = st.filterCat === 'all' ? 'all' : normalizeCategoryId(st.filterCat);
    if (normFilter !== 'all' && !validCatIds.has(normFilter)) {
      st.filterCat = 'all';
    } else {
      st.filterCat = normFilter || 'all';
    }
    if (typeof st.newCatInput !== 'string') st.newCatInput = '';
    if (typeof st.editingCatId !== 'string') st.editingCatId = '';
    if (typeof st.editingCatLabel !== 'string') st.editingCatLabel = '';
    if (typeof st.quickCatLabel !== 'string') st.quickCatLabel = '';
    st.quickCatOpen = Boolean(st.quickCatOpen);
    st.catSaving = Boolean(st.catSaving);
    st.quickCatSaving = Boolean(st.quickCatSaving);
    return st;
  }

  function resetFormState(st, ctx) {
    const keepSearch = st.searchQuery || '';
    const keepFilter = st.filterCat || 'all';
    const keepNewCat = st.newCatInput || '';
    const keepEditingCatId = st.editingCatId || '';
    const keepEditingCatLabel = st.editingCatLabel || '';
    const defaultCat = getDefaultCategoryId(getCategories(ctx));
    Object.assign(st, createInitialState(), {
      category: defaultCat,
      searchQuery: keepSearch,
      filterCat: keepFilter,
      newCatInput: keepNewCat,
      editingCatId: keepEditingCatId,
      editingCatLabel: keepEditingCatLabel,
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

  function buildCategoryCountMap(items) {
    const map = new Map();
    items.forEach((item) => {
      if (!item || typeof item !== 'object') return;
      const cid = normalizeCategoryId(item.category) || 'doc';
      map.set(cid, (map.get(cid) || 0) + 1);
    });
    return map;
  }

  function applyCategoryApiSync(ctx, res) {
    if (!ctx.appState.data) ctx.appState.data = {};
    if (Array.isArray(res?.categories)) {
      ctx.appState.data.publicHtmlCategories = res.categories;
    }
    if (Array.isArray(res?.items)) {
      ctx.appState.data.publicHtmlItems = res.items;
    }
  }

  function ensureCategoriesSynced(ctx) {
    if (!ctx || typeof ctx.apiFetch !== 'function') return;
    const rawCats = ctx?.appState?.data?.publicHtmlCategories;
    if (Array.isArray(rawCats) && rawCats.length > 0) return;
    if (bgCategorySyncPromise || Date.now() - bgCategorySyncAt < 3000) return;

    bgCategorySyncPromise = Promise.resolve()
      .then(() => ctx.apiFetch('/api/public/html-library'))
      .then((res) => {
        if (!res || !res.ok) return;
        if (!ctx.appState.data) ctx.appState.data = {};
        let changed = false;
        if (Array.isArray(res.categories) && res.categories.length > 0) {
          ctx.appState.data.publicHtmlCategories = res.categories;
          changed = true;
        }
        if (
          Array.isArray(res.items) &&
          (!Array.isArray(ctx.appState.data.publicHtmlItems) ||
            ctx.appState.data.publicHtmlItems.length === 0)
        ) {
          ctx.appState.data.publicHtmlItems = res.items;
          changed = true;
        }
        if (
          changed &&
          ctx.appState?.screen === 'teacher' &&
          ctx.appState?.teacherTab === 'publicHtml' &&
          typeof ctx.render === 'function'
        ) {
          ctx.render();
        }
      })
      .catch(() => {})
      .finally(() => {
        bgCategorySyncPromise = null;
        bgCategorySyncAt = Date.now();
      });
  }

  function getFilteredItems(items, st) {
    const q = normalizeText(st.searchQuery);
    const cat = st.filterCat || 'all';
    return items.filter((item) => {
      if (!item || typeof item !== 'object') return false;
      const itemCat = normalizeCategoryId(item.category) || 'doc';
      if (cat !== 'all' && itemCat !== cat) return false;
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

  function renderCategoryManagerHtml(ctx, categories, countMap, st) {
    const canDelete = categories.length > 1;
    const manyCategories = categories.length > 8;
    const isExpanded = !manyCategories || st.catMgrExpanded || Boolean(st.editingCatId);
    const mgrSearchNorm = normalizeText(st.catMgrSearch || '');
    const chipsHtml = categories
      .map((cat) => {
        const count = countMap.get(cat.id) || 0;
        const isEditing = st.editingCatId === cat.id;
        const hiddenAttr =
          mgrSearchNorm && !isEditing && !normalizeText(cat.label).includes(mgrSearchNorm)
            ? ' hidden'
            : '';
        if (isEditing) {
          return `
            <div class="pubhtml-cat-chip is-editing" data-pubhtml-cat-chip="${esc(ctx, cat.id)}">
              <input id="pubhtml-edit-cat-input" data-pubhtml-edit-input="${esc(ctx, cat.id)}" type="text" maxlength="60" class="pubhtml-cat-edit-input" value="${esc(
            ctx,
            st.editingCatLabel
          )}" placeholder="Tên phân loại..." ${st.catSaving ? 'disabled' : ''} />
              <div class="pubhtml-cat-chip-actions">
                <button type="button" data-pubhtml-save-cat="${esc(ctx, cat.id)}" class="pubhtml-cat-chip-btn is-save" ${
            st.catSaving ? 'disabled' : ''
          }>${st.catSaving ? 'Đang lưu...' : 'Lưu'}</button>
                <button type="button" data-pubhtml-cancel-cat="${esc(ctx, cat.id)}" class="pubhtml-cat-chip-btn is-cancel" ${
            st.catSaving ? 'disabled' : ''
          }>Hủy</button>
              </div>
            </div>
          `;
        }
        return `
          <div class="pubhtml-cat-chip" data-pubhtml-cat-chip="${esc(ctx, cat.id)}" data-cat-chip-label="${esc(ctx, cat.label)}"${hiddenAttr}>
            <span class="pubhtml-cat-chip-label">${esc(ctx, cat.label)}</span>
            <span class="pubhtml-cat-chip-count">${count}</span>
            <div class="pubhtml-cat-chip-actions">
              <button type="button" data-pubhtml-edit-cat="${esc(ctx, cat.id)}" class="pubhtml-cat-chip-btn is-edit" aria-label="Đổi tên phân loại ${esc(
          ctx,
          cat.label
        )}" title="Đổi tên" ${st.catSaving ? 'disabled' : ''}>Sửa</button>
              <button type="button" data-pubhtml-del-cat="${esc(ctx, cat.id)}" class="pubhtml-cat-chip-btn is-del" aria-label="Xóa phân loại ${esc(
          ctx,
          cat.label
        )}" title="${canDelete ? 'Xóa phân loại' : 'Cần giữ lại ít nhất 1 phân loại'}" ${
          !canDelete || st.catSaving ? 'disabled' : ''
        }>Xóa</button>
            </div>
          </div>
        `;
      })
      .join('');

    return `
      <section class="pubhtml-cat-mgr surface-panel" aria-label="Quản lý phân loại Thư viện mở">
        <div class="pubhtml-cat-mgr-head">
          <div>
            <h2 class="pubhtml-cat-mgr-title">Quản lý phân loại (${categories.length}) · A–Z</h2>
            <p class="pubhtml-cat-mgr-desc">Sắp xếp theo thứ tự chữ cái A–Z; bấm để mở danh sách sửa/xóa khi cần.</p>
          </div>
          ${
            manyCategories
              ? `<button type="button" id="pubhtml-toggle-cat-mgr" class="pubhtml-cat-mgr-toggle" aria-expanded="${isExpanded ? 'true' : 'false'}">${
                  isExpanded ? 'Thu gọn ▴' : `Mở danh sách (${categories.length}) ▾`
                }</button>`
              : ''
          }
        </div>
        ${
          isExpanded
            ? `
              <div class="pubhtml-cat-mgr-body">
                ${
                  manyCategories
                    ? `<input id="pubhtml-cat-mgr-search" type="search" class="pubhtml-input pubhtml-cat-mgr-search" placeholder="Tìm nhanh phân loại theo tên A–Z..." value="${esc(
                        ctx,
                        st.catMgrSearch || ''
                      )}" />`
                    : ''
                }
                <div class="pubhtml-cat-chips">${chipsHtml}</div>
              </div>
            `
            : ''
        }
        <div class="pubhtml-cat-mgr-add">
          <input id="pubhtml-new-cat-input" type="text" maxlength="60" class="pubhtml-input pubhtml-cat-add-input" placeholder="Nhập tên phân loại mới (ví dụ: Từ vựng lớp 12)..." value="${esc(
            ctx,
            st.newCatInput
          )}" ${st.catSaving ? 'disabled' : ''} />
          <button type="button" id="pubhtml-add-cat-btn" class="pubhtml-cat-add-btn" ${
            st.catSaving ? 'disabled' : ''
          }>+ Thêm phân loại</button>
        </div>
      </section>
    `;
  }

  const ADMIN_REACTION_DEFS = [
    { key: 'like', emoji: '👍', label: 'Thích' },
    { key: 'love', emoji: '❤️', label: 'Yêu thích' },
    { key: 'haha', emoji: '😂', label: 'Haha' },
    { key: 'wow', emoji: '😮', label: 'Wow' },
    { key: 'sad', emoji: '😢', label: 'Buồn' },
    { key: 'angry', emoji: '😡', label: 'Phẫn nộ' },
    { key: 'dislike', emoji: '👎', label: 'Không thích' },
  ];

  function renderItemReactionsHtml(ctx, itemId) {
    const map = ctx.appState?.data?.publicHtmlReactions;
    const rec = map && typeof map === 'object' ? map[itemId] : null;
    if (!rec || Number(rec.total || 0) <= 0) return '';
    const pills = ADMIN_REACTION_DEFS.filter((r) => Number(rec[r.key] || 0) > 0)
      .map(
        (r) =>
          `<span class="pubhtml-react-pill" title="${esc(ctx, r.label)}">${r.emoji} ${Number(rec[r.key])}</span>`
      )
      .join('');
    if (!pills) return '';
    return `
      <div class="pubhtml-react-row" aria-label="Cảm xúc học sinh và khách">
        ${pills}
        <span class="pubhtml-react-total">Tổng: ${Number(rec.total || 0)}</span>
      </div>
    `;
  }

  function renderItemCardsHtml(ctx, items, st) {
    const filtered = getFilteredItems(items, st);
    if (items.length === 0) {
      return `
        <div class="pubhtml-empty-state">
          <p class="pubhtml-empty-title">Chưa có mục HTML công khai nào</p>
          <p class="pubhtml-empty-desc">Cô Mai hãy tải file .html / .zip ở biểu mẫu phía trên để đăng lên Trang chủ.</p>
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
        const catId = normalizeCategoryId(item.category) || 'doc';
        const isDoc = catId === 'doc';
        const isGame = catId === 'game';
        const catLabel = cleanLegacyHtmlLabel(resolveCategoryLabel(ctx, catId, item.categoryLabel)) || getDefaultCategoryLabel(catId);
        const catPillClass = isDoc ? 'is-doc' : isGame ? 'is-game' : 'is-custom';
        const cover =
          normalizeCoverUrl(item.cover) ||
          (isDoc ? '/assets/card-sky-emerald-pattern.svg' : '/assets/card-html-game.svg');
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
                <span class="pubhtml-cat-pill ${catPillClass}">${esc(ctx, catLabel)}</span>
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
                      .map((t) => `<span class="pubhtml-tag">${esc(ctx, cleanLegacyHtmlTag(t))}</span>`)
                      .join('')}</div>`
                  : ''
              }
              ${renderItemReactionsHtml(ctx, id)}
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
    const categories = getCategories(ctx);
    const countMap = buildCategoryCountMap(items);
    const totalCount = items.length;
    const primaryCat = categories[0] || DEFAULT_CATEGORIES[0];
    const primaryCatCount = countMap.get(primaryCat.id) || 0;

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
              <div class="pubhtml-cat-select-row">
                <select id="pubhtml-category" class="pubhtml-select">
                  ${categories
                    .map(
                      (cat) =>
                        `<option value="${esc(ctx, cat.id)}" ${
                          st.category === cat.id ? 'selected' : ''
                        }>${esc(ctx, cat.label)}</option>`
                    )
                    .join('')}
                </select>
                <button type="button" id="pubhtml-quick-add-cat" class="pubhtml-quick-cat-btn" aria-expanded="${
                  st.quickCatOpen ? 'true' : 'false'
                }">+ Tạo mới</button>
              </div>
              ${
                st.quickCatOpen
                  ? `
                    <div class="pubhtml-quick-cat-box">
                      <input id="pubhtml-quick-cat-input" type="text" maxlength="60" class="pubhtml-input pubhtml-quick-cat-input" placeholder="Tên phân loại mới..." value="${esc(
                        ctx,
                        st.quickCatLabel
                      )}" ${st.quickCatSaving ? 'disabled' : ''} />
                      <div class="pubhtml-quick-cat-actions">
                        <button type="button" id="pubhtml-quick-cat-save" class="pubhtml-quick-cat-save" ${
                          st.quickCatSaving ? 'disabled' : ''
                        }>${st.quickCatSaving ? 'Đang lưu...' : 'Lưu'}</button>
                        <button type="button" id="pubhtml-quick-cat-cancel" class="pubhtml-quick-cat-cancel" ${
                          st.quickCatSaving ? 'disabled' : ''
                        }>Hủy</button>
                      </div>
                    </div>
                  `
                  : ''
              }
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
              <input id="pubhtml-tags" type="text" maxlength="200" class="pubhtml-input" placeholder="Tương tác, Miễn phí" value="${esc(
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
              <input id="pubhtml-cover-file-input" type="file" accept="image/png,image/jpeg,image/webp,image/gif" hidden />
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
                ${
                  isCustomUploadedCover(st.customCoverUrl)
                    ? `
                      <button type="button" data-pubhtml-cover="${esc(ctx, st.customCoverUrl)}" class="pubhtml-cover-option ${
                        st.cover === st.customCoverUrl ? 'is-selected' : ''
                      }" aria-pressed="${st.cover === st.customCoverUrl ? 'true' : 'false'}">
                        <img src="${esc(ctx, st.customCoverUrl)}" alt="Ảnh bìa riêng" class="pubhtml-cover-thumb" />
                        <span class="pubhtml-cover-label">Ảnh riêng</span>
                      </button>
                    `
                    : ''
                }
                <button type="button" id="pubhtml-cover-upload-btn" class="pubhtml-cover-upload-btn" ${
                  st.uploadingCover ? 'disabled' : ''
                }>
                  <span class="pubhtml-cover-upload-icon" aria-hidden="true">${
                    st.uploadingCover
                      ? '⏳'
                      : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>`
                  }</span>
                  <span class="pubhtml-cover-upload-title">${
                    st.uploadingCover
                      ? 'Đang tải ảnh...'
                      : st.customCoverUrl
                      ? 'Đổi ảnh riêng'
                      : '+ Thêm ảnh riêng'
                  }</span>
                  <span class="pubhtml-cover-upload-hint">PNG, JPG, WebP</span>
                </button>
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
              <span class="mob-hide">Số phân loại</span>
              <span class="mob-only">Phân loại</span>
            </div>
            <div class="text-lg sm:text-2xl font-black text-brand-red font-display tabular-nums mt-1">${categories.length}</div>
          </div>
          <div class="surface-panel p-3 sm:p-4 min-w-0 pubhtml-kpi-card">
            <div class="text-xs font-bold text-ink-muted truncate">${esc(ctx, primaryCat.label)}</div>
            <div class="text-lg sm:text-2xl font-black text-emerald-700 font-display tabular-nums mt-1">${primaryCatCount}</div>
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

        ${renderCategoryManagerHtml(ctx, categories, countMap, st)}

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
            ${(() => {
              if (categories.length <= 6) {
                return `
                  <div class="pubhtml-filter-pills mob-chip-rail" role="tablist" aria-label="Lọc theo loại">
                    <button type="button" data-pubhtml-filter="all" class="pubhtml-filter-pill ${
                      st.filterCat === 'all' ? 'is-active' : ''
                    }">Tất cả (${totalCount})</button>
                    ${categories
                      .map((cat) => {
                        const cnt = countMap.get(cat.id) || 0;
                        return `<button type="button" data-pubhtml-filter="${esc(
                          ctx,
                          cat.id
                        )}" class="pubhtml-filter-pill ${
                          st.filterCat === cat.id ? 'is-active' : ''
                        }">${esc(ctx, cat.label)} (${cnt})</button>`;
                      })
                      .join('')}
                  </div>
                `;
              }
              const quickCats = categories.slice(0, 4);
              const quickSet = new Set(quickCats.map((c) => c.id));
              const activeCatObj = categories.find((c) => c.id === st.filterCat) || null;
              const triggerIsActive = Boolean(activeCatObj && !quickSet.has(activeCatObj.id));
              const triggerText = triggerIsActive
                ? `${activeCatObj.label} (${countMap.get(activeCatObj.id) || 0})`
                : `Tất cả phân loại (${categories.length})`;
              const pickerSearchNorm = normalizeText(st.filterPickerSearch || '');
              const opts = [{ id: 'all', label: 'Tất cả phân loại', cnt: totalCount }, ...categories.map((c) => ({ id: c.id, label: c.label, cnt: countMap.get(c.id) || 0 }))];
              return `
                <div class="pubhtml-filter-compact" role="group" aria-label="Lọc theo phân loại A–Z">
                  <button type="button" data-pubhtml-filter="all" class="pubhtml-filter-pill ${
                    st.filterCat === 'all' ? 'is-active' : ''
                  }">Tất cả (${totalCount})</button>
                  <div class="pubhtml-cat-picker ${st.filterPickerOpen ? 'is-open' : ''}">
                    <button type="button" id="pubhtml-filter-picker-toggle" class="pubhtml-cat-trigger ${
                      triggerIsActive ? 'is-active' : ''
                    }" aria-haspopup="listbox" aria-expanded="${st.filterPickerOpen ? 'true' : 'false'}">
                      <span aria-hidden="true">📂</span>
                      <span>${esc(ctx, triggerText)}</span>
                      <span class="pubhtml-cat-caret" aria-hidden="true">▾</span>
                    </button>
                    <div class="pubhtml-cat-menu" role="dialog" aria-label="Chọn phân loại A–Z">
                      <input id="pubhtml-filter-picker-search" type="search" class="pubhtml-input pubhtml-cat-search" placeholder="Tìm phân loại A–Z..." value="${esc(
                        ctx,
                        st.filterPickerSearch || ''
                      )}" autocomplete="off" />
                      <div class="pubhtml-cat-grid" role="listbox">
                        ${opts
                          .map((opt) => {
                            const hiddenAttr =
                              pickerSearchNorm && !normalizeText(opt.label).includes(pickerSearchNorm)
                                ? ' hidden'
                                : '';
                            return `
                              <button type="button" data-pubhtml-filter="${esc(ctx, opt.id)}" data-pubhtml-opt-label="${esc(
                              ctx,
                              opt.label
                            )}" class="pubhtml-cat-opt ${st.filterCat === opt.id ? 'is-active' : ''}"${hiddenAttr}>
                                <span class="pubhtml-cat-opt-text">${esc(ctx, opt.label)}</span>
                                <span class="pubhtml-cat-opt-cnt">${opt.cnt}</span>
                              </button>
                            `;
                          })
                          .join('')}
                        <p id="pubhtml-filter-picker-empty" class="pubhtml-cat-empty" hidden>Không tìm thấy phân loại phù hợp.</p>
                      </div>
                    </div>
                  </div>
                  <div class="pubhtml-quick-rail" role="tablist" aria-label="Phân loại A–Z">
                    ${quickCats
                      .map((cat) => {
                        const cnt = countMap.get(cat.id) || 0;
                        return `<button type="button" data-pubhtml-filter="${esc(
                          ctx,
                          cat.id
                        )}" class="pubhtml-filter-pill ${
                          st.filterCat === cat.id ? 'is-active' : ''
                        }">${esc(ctx, cat.label)} (${cnt})</button>`;
                      })
                      .join('')}
                  </div>
                </div>
              `;
            })()}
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
        st.category =
          normalizeCategoryId(item.category) || getDefaultCategoryId(getCategories(ctx));
        st.quickCatOpen = false;
        st.quickCatLabel = '';
        st.tone = ['crimson', 'cobalt', 'emerald'].includes(item.tone) ? item.tone : 'crimson';
        const safeCover = normalizeCoverUrl(item.cover) || DEFAULT_COVER;
        st.cover = safeCover;
        st.customCoverUrl = isCustomUploadedCover(safeCover) ? safeCover : '';
        st.uploadingCover = false;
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
          if (Array.isArray(res.categories)) {
            ctx.appState.data.publicHtmlCategories = res.categories;
          }
          ctx.appState.data.publicHtmlItems = Array.isArray(res.items)
            ? res.items
            : getPublicItems(ctx).filter((it) => String(it?.id || '') !== id);
          if (st.editingId === id) {
            resetFormState(st, ctx);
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
    ensureCategoriesSynced(ctx);

    const syncDraftFromDom = () => {
      const titleEl = document.getElementById('pubhtml-title');
      const catEl = document.getElementById('pubhtml-category');
      const toneEl = document.getElementById('pubhtml-tone');
      const tagsEl = document.getElementById('pubhtml-tags');
      const sumEl = document.getElementById('pubhtml-summary');
      const codeEl = document.getElementById('pubhtml-code-input');
      const entryEl = document.getElementById('pubhtml-entry-select');
      const newCatEl = document.getElementById('pubhtml-new-cat-input');
      const editCatEl = document.getElementById('pubhtml-edit-cat-input');
      const quickCatEl = document.getElementById('pubhtml-quick-cat-input');
      if (titleEl) st.title = titleEl.value;
      if (catEl) {
        const picked = normalizeCategoryId(catEl.value);
        if (picked) st.category = picked;
      }
      if (toneEl && ['crimson', 'cobalt', 'emerald'].includes(toneEl.value)) st.tone = toneEl.value;
      if (tagsEl) st.tagsText = tagsEl.value;
      if (sumEl) st.summary = sumEl.value;
      if (codeEl) st.codeInput = codeEl.value;
      if (entryEl && st.pendingBundle && !st.pendingBundle.error) {
        st.pendingBundle.entryFile = entryEl.value;
      }
      if (newCatEl) st.newCatInput = newCatEl.value;
      if (editCatEl) st.editingCatLabel = editCatEl.value;
      if (quickCatEl) st.quickCatLabel = quickCatEl.value;
    };

    const saveCategoryOnServer = async (body) => {
      const res = await ctx.apiFetch('/api/public-html/categories/save', {
        method: 'POST',
        body,
      });
      if (!res || !res.ok) {
        throw new Error(res?.error || 'Không thể lưu phân loại.');
      }
      applyCategoryApiSync(ctx, res);
      if (
        res.category &&
        res.category.id &&
        (!Array.isArray(ctx.appState.data.publicHtmlCategories) ||
          !ctx.appState.data.publicHtmlCategories.some((c) => c.id === res.category.id))
      ) {
        const existing = getCategories(ctx).filter((c) => c.id !== res.category.id);
        ctx.appState.data.publicHtmlCategories = [...existing, res.category];
      }
      return res;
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
        resetFormState(st, ctx);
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
        const nextCat = normalizeCategoryId(catEl.value);
        if (!nextCat) return;
        st.category = nextCat;
      };
    }

    const quickAddCatBtn = document.getElementById('pubhtml-quick-add-cat');
    if (quickAddCatBtn) {
      quickAddCatBtn.onclick = () => {
        syncDraftFromDom();
        st.quickCatOpen = !st.quickCatOpen;
        if (st.quickCatOpen) st.quickCatLabel = '';
        ctx.render();
        if (st.quickCatOpen) {
          setTimeout(() => document.getElementById('pubhtml-quick-cat-input')?.focus(), 0);
        }
      };
    }

    const quickCatInput = document.getElementById('pubhtml-quick-cat-input');
    if (quickCatInput) {
      quickCatInput.oninput = () => {
        st.quickCatLabel = quickCatInput.value;
      };
      quickCatInput.onkeydown = (ev) => {
        if (ev.key === 'Enter') {
          ev.preventDefault();
          document.getElementById('pubhtml-quick-cat-save')?.click();
        } else if (ev.key === 'Escape') {
          ev.preventDefault();
          document.getElementById('pubhtml-quick-cat-cancel')?.click();
        }
      };
    }

    const quickCatSaveBtn = document.getElementById('pubhtml-quick-cat-save');
    if (quickCatSaveBtn) {
      quickCatSaveBtn.onclick = async () => {
        if (st.quickCatSaving) return;
        syncDraftFromDom();
        const label = String(st.quickCatLabel || '').trim();
        if (!label) {
          ctx.showToast('Vui lòng nhập tên phân loại mới.', 'warning');
          document.getElementById('pubhtml-quick-cat-input')?.focus();
          return;
        }
        if (label.length > 60) {
          ctx.showToast('Tên phân loại tối đa 60 ký tự.', 'warning');
          document.getElementById('pubhtml-quick-cat-input')?.focus();
          return;
        }
        st.quickCatSaving = true;
        ctx.render();
        try {
          const res = await saveCategoryOnServer({ label });
          const createdId = normalizeCategoryId(res.category?.id);
          if (createdId) {
            st.category = createdId;
          }
          st.quickCatOpen = false;
          st.quickCatLabel = '';
          st.quickCatSaving = false;
          ctx.showToast(`Đã tạo phân loại "${res.category?.label || label}".`, 'success');
          ctx.render();
        } catch (err) {
          st.quickCatSaving = false;
          ctx.showToast(err?.message || 'Không thể tạo phân loại mới.', 'error');
          ctx.render();
        }
      };
    }

    const quickCatCancelBtn = document.getElementById('pubhtml-quick-cat-cancel');
    if (quickCatCancelBtn) {
      quickCatCancelBtn.onclick = () => {
        syncDraftFromDom();
        st.quickCatOpen = false;
        st.quickCatLabel = '';
        ctx.render();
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
        const nextCover = normalizeCoverUrl(btn.getAttribute('data-pubhtml-cover') || '');
        if (!nextCover) return;
        syncDraftFromDom();
        st.cover = nextCover;
        ctx.render();
      };
    });

    const coverUploadBtn = document.getElementById('pubhtml-cover-upload-btn');
    const coverFileInput = document.getElementById('pubhtml-cover-file-input');
    if (coverUploadBtn && coverFileInput) {
      coverUploadBtn.onclick = () => {
        if (st.uploadingCover || st.saving) return;
        coverFileInput.value = '';
        coverFileInput.click();
      };
      coverFileInput.onchange = async () => {
        const file = coverFileInput.files && coverFileInput.files[0];
        if (!file) return;
        const mime = String(file.type || '').toLowerCase();
        const nameLower = String(file.name || '').toLowerCase();
        if (!/^image\/(png|jpeg|webp|gif)$/.test(mime) && !/\.(png|jpe?g|webp|gif)$/.test(nameLower)) {
          ctx.showToast('Vui lòng chọn file ảnh PNG, JPG, WebP hoặc GIF.', 'warning');
          return;
        }
        if (file.size > 10 * 1024 * 1024) {
          ctx.showToast('Ảnh bìa tối đa 10 MB.', 'warning');
          return;
        }
        syncDraftFromDom();
        st.uploadingCover = true;
        ctx.render();
        try {
          const { dataUrl, filename } = await resizeImageForCover(file);
          const res = await ctx.apiFetch('/api/upload', {
            method: 'POST',
            body: { filename, dataUrl },
          });
          const uploadedCoverUrl = normalizeCoverUrl(res?.url);
          if (!res || !res.ok || !uploadedCoverUrl) {
            throw new Error(res?.error || 'Không thể tải ảnh bìa lên.');
          }
          st.customCoverUrl = isCustomUploadedCover(uploadedCoverUrl) ? uploadedCoverUrl : '';
          st.cover = uploadedCoverUrl;
          st.uploadingCover = false;
          ctx.showToast('Đã tải ảnh bìa riêng thành công!', 'success');
          ctx.render();
        } catch (err) {
          st.uploadingCover = false;
          ctx.showToast(err?.message || 'Không thể tải ảnh bìa lên.', 'error');
          ctx.render();
        }
      };
    }

    const cancelEditBtn = document.getElementById('pubhtml-cancel-edit');
    if (cancelEditBtn) {
      cancelEditBtn.onclick = () => {
        resetFormState(st, ctx);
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
          const selectedCat =
            normalizeCategoryId(st.category) || getDefaultCategoryId(getCategories(ctx));
          const payload = {
            title,
            category: selectedCat,
            categoryLabel: resolveCategoryLabel(ctx, selectedCat),
            tone: ['crimson', 'cobalt', 'emerald'].includes(st.tone) ? st.tone : 'crimson',
            cover: normalizeCoverUrl(st.cover) || DEFAULT_COVER,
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
          if (Array.isArray(res.categories)) {
            ctx.appState.data.publicHtmlCategories = res.categories;
          }
          if (Array.isArray(res.items)) {
            ctx.appState.data.publicHtmlItems = res.items;
          } else if (res.item) {
            const prev = getPublicItems(ctx).filter((it) => String(it?.id || '') !== String(res.item.id || ''));
            ctx.appState.data.publicHtmlItems = [res.item, ...prev];
          }

          resetFormState(st, ctx);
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

    const newCatInput = document.getElementById('pubhtml-new-cat-input');
    if (newCatInput) {
      newCatInput.oninput = () => {
        st.newCatInput = newCatInput.value;
      };
      newCatInput.onkeydown = (ev) => {
        if (ev.key === 'Enter') {
          ev.preventDefault();
          document.getElementById('pubhtml-add-cat-btn')?.click();
        }
      };
    }

    const addCatBtn = document.getElementById('pubhtml-add-cat-btn');
    if (addCatBtn) {
      addCatBtn.onclick = async () => {
        if (st.catSaving) return;
        syncDraftFromDom();
        const label = String(st.newCatInput || '').trim();
        if (!label) {
          ctx.showToast('Vui lòng nhập tên phân loại mới.', 'warning');
          document.getElementById('pubhtml-new-cat-input')?.focus();
          return;
        }
        if (label.length > 60) {
          ctx.showToast('Tên phân loại tối đa 60 ký tự.', 'warning');
          document.getElementById('pubhtml-new-cat-input')?.focus();
          return;
        }
        st.catSaving = true;
        ctx.render();
        try {
          const res = await saveCategoryOnServer({ label });
          st.newCatInput = '';
          st.catSaving = false;
          ctx.showToast(`Đã thêm phân loại "${res.category?.label || label}".`, 'success');
          ctx.render();
        } catch (err) {
          st.catSaving = false;
          ctx.showToast(err?.message || 'Không thể thêm phân loại mới.', 'error');
          ctx.render();
        }
      };
    }

    document.querySelectorAll('[data-pubhtml-edit-cat]').forEach((btn) => {
      btn.onclick = () => {
        if (st.catSaving) return;
        const id = normalizeCategoryId(btn.getAttribute('data-pubhtml-edit-cat'));
        const cat = getCategories(ctx).find((c) => c.id === id);
        if (!cat) return;
        syncDraftFromDom();
        st.editingCatId = cat.id;
        st.editingCatLabel = cat.label;
        ctx.render();
        setTimeout(() => {
          const inp = document.getElementById('pubhtml-edit-cat-input');
          if (inp) {
            inp.focus();
            if (typeof inp.select === 'function') inp.select();
          }
        }, 0);
      };
    });

    const editCatInput = document.getElementById('pubhtml-edit-cat-input');
    if (editCatInput) {
      editCatInput.oninput = () => {
        st.editingCatLabel = editCatInput.value;
      };
      editCatInput.onkeydown = (ev) => {
        if (ev.key === 'Enter') {
          ev.preventDefault();
          const id = editCatInput.getAttribute('data-pubhtml-edit-input') || st.editingCatId;
          document.querySelector(`[data-pubhtml-save-cat="${id}"]`)?.click();
        } else if (ev.key === 'Escape') {
          ev.preventDefault();
          const id = editCatInput.getAttribute('data-pubhtml-edit-input') || st.editingCatId;
          document.querySelector(`[data-pubhtml-cancel-cat="${id}"]`)?.click();
        }
      };
    }

    document.querySelectorAll('[data-pubhtml-save-cat]').forEach((btn) => {
      btn.onclick = async () => {
        if (st.catSaving) return;
        const id = normalizeCategoryId(btn.getAttribute('data-pubhtml-save-cat'));
        if (!id) return;
        syncDraftFromDom();
        const label = String(st.editingCatLabel || '').trim();
        if (!label) {
          ctx.showToast('Tên phân loại không được để trống.', 'warning');
          document.getElementById('pubhtml-edit-cat-input')?.focus();
          return;
        }
        if (label.length > 60) {
          ctx.showToast('Tên phân loại tối đa 60 ký tự.', 'warning');
          document.getElementById('pubhtml-edit-cat-input')?.focus();
          return;
        }
        st.catSaving = true;
        ctx.render();
        try {
          const res = await saveCategoryOnServer({ id, label });
          st.editingCatId = '';
          st.editingCatLabel = '';
          st.catSaving = false;
          ctx.showToast(`Đã đổi tên thành "${res.category?.label || label}".`, 'success');
          ctx.render();
        } catch (err) {
          st.catSaving = false;
          ctx.showToast(err?.message || 'Không thể đổi tên phân loại.', 'error');
          ctx.render();
        }
      };
    });

    document.querySelectorAll('[data-pubhtml-cancel-cat]').forEach((btn) => {
      btn.onclick = () => {
        syncDraftFromDom();
        st.editingCatId = '';
        st.editingCatLabel = '';
        ctx.render();
      };
    });

    document.querySelectorAll('[data-pubhtml-del-cat]').forEach((btn) => {
      btn.onclick = () => {
        if (st.catSaving) return;
        const id = normalizeCategoryId(btn.getAttribute('data-pubhtml-del-cat'));
        const categories = getCategories(ctx);
        if (categories.length <= 1) {
          ctx.showToast('Cần giữ lại ít nhất 1 mục phân loại.', 'warning');
          return;
        }
        const cat = categories.find((c) => c.id === id);
        if (!cat) return;
        const remaining = categories.filter((c) => c.id !== id);
        const fallbackCat = remaining[0];
        const items = getPublicItems(ctx);
        const affectedCount = items.filter(
          (it) => normalizeCategoryId(it?.category) === id
        ).length;
        const confirmMsg =
          affectedCount > 0 && fallbackCat
            ? `Bạn có chắc chắn muốn xóa phân loại "${cat.label}"? ${affectedCount} mục hiện tại sẽ tự động chuyển sang "${fallbackCat.label}".`
            : `Bạn có chắc chắn muốn xóa phân loại "${cat.label}" không?`;

        const executeDeleteCat = async () => {
          syncDraftFromDom();
          st.catSaving = true;
          ctx.render();
          try {
            const res = await ctx.apiFetch('/api/public-html/categories/delete', {
              method: 'POST',
              body: { id },
            });
            if (!res || !res.ok) {
              throw new Error(res?.error || 'Không thể xóa phân loại này.');
            }
            applyCategoryApiSync(ctx, res);
            const nextCats = getCategories(ctx);
            if (st.category === id) {
              st.category = getDefaultCategoryId(nextCats);
            }
            if (st.filterCat === id) {
              st.filterCat = 'all';
            }
            if (st.editingCatId === id) {
              st.editingCatId = '';
              st.editingCatLabel = '';
            }
            st.catSaving = false;
            ctx.showToast(`Đã xóa phân loại "${cat.label}".`, 'success');
            ctx.render();
          } catch (err) {
            st.catSaving = false;
            ctx.showToast(err?.message || 'Không thể xóa phân loại này.', 'error');
            ctx.render();
          }
        };

        if (typeof ctx.openConfirmModal === 'function') {
          ctx.openConfirmModal({
            title: 'Xác nhận xóa phân loại',
            message: confirmMsg,
            confirmLabel: 'Xóa phân loại',
            cancelLabel: 'Hủy',
            danger: true,
            onConfirm: executeDeleteCat,
          });
        } else if (typeof ctx.confirmAction === 'function') {
          Promise.resolve(ctx.confirmAction(confirmMsg)).then((ok) => {
            if (ok) executeDeleteCat();
          });
        } else if (global.confirm(confirmMsg)) {
          executeDeleteCat();
        }
      };
    });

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

    const toggleCatMgrBtn = document.getElementById('pubhtml-toggle-cat-mgr');
    if (toggleCatMgrBtn) {
      toggleCatMgrBtn.onclick = () => {
        syncDraftFromDom();
        st.catMgrExpanded = !st.catMgrExpanded;
        ctx.render();
      };
    }

    const catMgrSearchInput = document.getElementById('pubhtml-cat-mgr-search');
    if (catMgrSearchInput) {
      catMgrSearchInput.oninput = () => {
        st.catMgrSearch = catMgrSearchInput.value;
        const q = normalizeText(catMgrSearchInput.value);
        document.querySelectorAll('.pubhtml-cat-chips .pubhtml-cat-chip').forEach((chip) => {
          if (chip.classList.contains('is-editing')) {
            chip.hidden = false;
            return;
          }
          const lbl = chip.getAttribute('data-cat-chip-label') || chip.textContent || '';
          chip.hidden = Boolean(q && !normalizeText(lbl).includes(q));
        });
      };
    }

    const pickerToggle = document.getElementById('pubhtml-filter-picker-toggle');
    if (pickerToggle) {
      pickerToggle.onclick = (ev) => {
        ev.stopPropagation();
        st.filterPickerOpen = !st.filterPickerOpen;
        const picker = pickerToggle.closest('.pubhtml-cat-picker');
        if (picker) {
          picker.classList.toggle('is-open', st.filterPickerOpen);
          pickerToggle.setAttribute('aria-expanded', st.filterPickerOpen ? 'true' : 'false');
          if (st.filterPickerOpen) {
            const inp = document.getElementById('pubhtml-filter-picker-search');
            if (inp) setTimeout(() => inp.focus(), 20);
          }
        }
      };
    }

    const pickerSearch = document.getElementById('pubhtml-filter-picker-search');
    if (pickerSearch) {
      pickerSearch.oninput = () => {
        st.filterPickerSearch = pickerSearch.value;
        const q = normalizeText(pickerSearch.value);
        let vis = 0;
        document.querySelectorAll('.pubhtml-cat-grid .pubhtml-cat-opt').forEach((opt) => {
          const lbl = opt.getAttribute('data-pubhtml-opt-label') || opt.textContent || '';
          const match = !q || normalizeText(lbl).includes(q);
          opt.hidden = !match;
          if (match) vis += 1;
        });
        const emptyEl = document.getElementById('pubhtml-filter-picker-empty');
        if (emptyEl) emptyEl.hidden = vis > 0;
      };
    }

    document.querySelectorAll('[data-pubhtml-filter]').forEach((btn) => {
      btn.onclick = () => {
        const nextCat = btn.getAttribute('data-pubhtml-filter') || '';
        const validFilters = new Set(['all', ...getCategories(ctx).map((c) => c.id)]);
        if (!validFilters.has(nextCat)) return;
        st.filterPickerOpen = false;
        if (st.filterCat === nextCat) {
          const picker = document.querySelector('.pubhtml-cat-picker');
          if (picker) picker.classList.remove('is-open');
          return;
        }
        syncDraftFromDom();
        st.filterCat = nextCat;
        ctx.render();
      };
    });

    const closeAdminPickerOnOutside = (ev) => {
      const picker = document.querySelector('.pubhtml-cat-picker.is-open');
      if (!picker) return;
      if (!ev.target || !ev.target.closest('.pubhtml-cat-picker')) {
        st.filterPickerOpen = false;
        picker.classList.remove('is-open');
        const t = document.getElementById('pubhtml-filter-picker-toggle');
        if (t) t.setAttribute('aria-expanded', 'false');
      }
    };
    document.removeEventListener('click', global.__msMaiPubHtmlOutsidePicker);
    global.__msMaiPubHtmlOutsidePicker = closeAdminPickerOnOutside;
    document.addEventListener('click', closeAdminPickerOnOutside);

    bindListActions(ctx, document.getElementById('pubhtml-item-list'));
  }

  global.MS_MAI_PUBLIC_HTML_STUDIO = {
    createInitialState,
    render,
    bindEvents,
    normalizeCoverUrl,
  };
})(window);
