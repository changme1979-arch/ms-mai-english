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
  const customCoverPreviewMap = new Map();

  function resolveCoverDisplaySrc(coverUrl) {
    const norm = normalizeCoverUrl(coverUrl);
    if (norm && customCoverPreviewMap.has(norm)) {
      return customCoverPreviewMap.get(norm);
    }
    return norm || '';
  }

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
      const encodeCanvas = (source, w, h) => {
        const maxW = 800;
        const maxH = 500;
        const ratio = Math.min(1, maxW / (w || maxW), maxH / (h || maxH));
        const targetW = Math.max(1, Math.round((w || maxW) * ratio));
        const targetH = Math.max(1, Math.round((h || maxH) * ratio));
        const canvas = document.createElement('canvas');
        canvas.width = targetW;
        canvas.height = targetH;
        const c2d = canvas.getContext('2d');
        if (!c2d) return null;
        c2d.drawImage(source, 0, 0, targetW, targetH);
        const webpData = canvas.toDataURL('image/webp', 0.82);
        if (webpData.startsWith('data:image/webp')) {
          return { dataUrl: webpData, filename: 'cover.webp' };
        }
        return { dataUrl: canvas.toDataURL('image/jpeg', 0.85), filename: 'cover.jpg' };
      };

      const fallbackFileReader = () => {
        const reader = new FileReader();
        reader.onerror = () => reject(new Error('Không thể đọc file ảnh đã chọn.'));
        reader.onload = () => {
          const rawDataUrl = String(reader.result || '');
          const img = new Image();
          img.onerror = () => reject(new Error('File ảnh không hợp lệ hoặc bị hỏng.'));
          img.onload = () => {
            try {
              const out = encodeCanvas(img, img.naturalWidth, img.naturalHeight);
              resolve(out || { dataUrl: rawDataUrl, filename: file.name || 'cover.png' });
            } catch (_) {
              resolve({ dataUrl: rawDataUrl, filename: file.name || 'cover.png' });
            }
          };
          img.src = rawDataUrl;
        };
        reader.readAsDataURL(file);
      };

      if (typeof createImageBitmap === 'function') {
        createImageBitmap(file)
          .then((bitmap) => {
            try {
              const out = encodeCanvas(bitmap, bitmap.width, bitmap.height);
              if (typeof bitmap.close === 'function') bitmap.close();
              if (out) {
                resolve(out);
                return;
              }
              fallbackFileReader();
            } catch (_) {
              try {
                if (typeof bitmap.close === 'function') bitmap.close();
              } catch (__) {}
              fallbackFileReader();
            }
          })
          .catch(fallbackFileReader);
      } else {
        fallbackFileReader();
      }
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

  const DOC_DEFAULT_CATEGORIES = [
    { id: 'tai-lieu-hoc-tap', label: 'Tài liệu học tập', count: 0 },
    { id: 'de-on-tap', label: 'Đề ôn tập', count: 0 },
    { id: 'ngu-phap-tu-vung', label: 'Ngữ pháp & Từ vựng', count: 0 },
  ];
  const DOC_ALLOWED_EXTS = new Set([
    '.pdf', '.doc', '.docx', '.ppt', '.pptx', '.xls', '.xlsx',
    '.png', '.jpg', '.jpeg', '.webp', '.gif',
  ]);
  let docFetchSeq = 0;

  function createInitialDocsState() {
    return {
      loading: false,
      loadedOnce: false,
      error: '',
      categories: DOC_DEFAULT_CATEGORIES.map((c) => ({ ...c })),
      items: [],
      reactions: {},
      editingId: '',
      title: '',
      category: 'tai-lieu-hoc-tap',
      summary: '',
      fileUrl: '',
      fileName: '',
      fileSize: '',
      fileType: '',
      uploadingFile: false,
      saving: false,
      newCatLabel: '',
      renamingCatId: '',
      renamingCatLabel: '',
      savingCat: false,
      filterCat: 'all',
      searchQuery: '',
    };
  }

  function createInitialState() {
    return {
      activeSection: 'html', // 'html' | 'docs'
      docs: createInitialDocsState(),
      step: 1, // 1 | 'code' | 2
      uploadMode: 'file',
      editingId: '',
      title: '',
      category: 'game',
      tone: 'crimson',
      cover: DEFAULT_COVER,
      customCoverUrl: '',
      customCoverPreview: '',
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
    if (st.activeSection !== 'html' && st.activeSection !== 'docs') st.activeSection = 'html';
    if (!st.docs || typeof st.docs !== 'object') {
      st.docs = createInitialDocsState();
    } else {
      if (!Array.isArray(st.docs.categories) || st.docs.categories.length === 0) {
        st.docs.categories = DOC_DEFAULT_CATEGORIES.map((c) => ({ ...c }));
      }
      if (!Array.isArray(st.docs.items)) st.docs.items = [];
      if (!st.docs.reactions || typeof st.docs.reactions !== 'object') st.docs.reactions = {};
      if (!st.docs.category && st.docs.categories[0]) st.docs.category = st.docs.categories[0].id;
    }
    st.customCoverUrl = isCustomUploadedCover(st.customCoverUrl)
      ? normalizeCoverUrl(st.customCoverUrl)
      : '';
    st.cover = normalizeCoverUrl(st.cover) || DEFAULT_COVER;
    if (!st.customCoverUrl && isCustomUploadedCover(st.cover)) {
      st.customCoverUrl = st.cover;
    }
    if (typeof st.customCoverPreview !== 'string') st.customCoverPreview = '';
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
    { key: 'like', icon: '/assets/reactions/thich.svg', label: 'Thích' },
    { key: 'love', icon: '/assets/reactions/yeu-thich.svg', label: 'Yêu thích' },
    { key: 'haha', icon: '/assets/reactions/haha.svg', label: 'Haha' },
    { key: 'wow', icon: '/assets/reactions/wow.svg', label: 'Wow' },
    { key: 'sad', icon: '/assets/reactions/buon.svg', label: 'Buồn' },
    { key: 'angry', icon: '/assets/reactions/phan-no.svg', label: 'Phẫn nộ' },
    { key: 'dislike', icon: '/assets/reactions/khong-thich.svg', label: 'Không thích' },
  ];

  function renderItemReactionsHtml(ctx, itemId) {
    const map = ctx.appState?.data?.publicHtmlReactions;
    const rec = map && typeof map === 'object' ? map[itemId] : null;
    if (!rec || Number(rec.total || 0) <= 0) return '';
    const pills = ADMIN_REACTION_DEFS.filter((r) => Number(rec[r.key] || 0) > 0)
      .map(
        (r) =>
          `<span class="pubhtml-react-pill" title="${esc(ctx, r.label)}"><img class="hd-react-icon" src="${r.icon}" alt="${esc(ctx, r.label)}" width="15" height="15" /> ${Number(rec[r.key])}</span>`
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
              <img src="${esc(ctx, resolveCoverDisplaySrc(cover) || cover)}" alt="${esc(ctx, item.title || '')}" class="pubhtml-item-cover" loading="lazy" />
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
                  isCustomUploadedCover(st.customCoverUrl) || st.customCoverPreview
                    ? `
                      <button type="button" id="pubhtml-cover-custom-btn" data-pubhtml-cover="${esc(ctx, st.customCoverUrl || '')}" class="pubhtml-cover-option ${
                        st.uploadingCover || (st.customCoverUrl && st.cover === st.customCoverUrl) ? 'is-selected' : ''
                      }" aria-pressed="${st.uploadingCover || (st.customCoverUrl && st.cover === st.customCoverUrl) ? 'true' : 'false'}" ${
                        st.uploadingCover && !st.customCoverUrl ? 'disabled' : ''
                      }>
                        <img id="pubhtml-cover-custom-img" src="${esc(ctx, st.customCoverPreview || resolveCoverDisplaySrc(st.customCoverUrl))}" alt="Ảnh bìa riêng" class="pubhtml-cover-thumb" />
                        <span id="pubhtml-cover-custom-label" class="pubhtml-cover-label">${st.uploadingCover ? 'Đang lưu ảnh...' : 'Ảnh riêng'}</span>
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

    const sectionSwitcherHtml = `
      <div class="pubdocs-switcher" role="tablist" aria-label="Chọn kho công khai">
        <button type="button" role="tab" aria-selected="${st.activeSection === 'html' ? 'true' : 'false'}" data-pubhtml-section="html" class="pubdocs-switch-btn${st.activeSection === 'html' ? ' is-active' : ''}">
          <span>Tự học (.html / .zip)</span>
          <span class="pubdocs-switch-cnt">${totalCount}</span>
        </button>
        <button type="button" role="tab" aria-selected="${st.activeSection === 'docs' ? 'true' : 'false'}" data-pubhtml-section="docs" class="pubdocs-switch-btn${st.activeSection === 'docs' ? ' is-active' : ''}">
          <span>Tài liệu (PDF, Word, Ảnh)</span>
          <span class="pubdocs-switch-cnt">${(st.docs?.items || []).length}</span>
        </button>
      </div>
    `;

    if (st.activeSection === 'docs') {
      return `
        <div class="pubhtml-shell">
          <section class="pubhtml-header-card surface-panel">
            <div class="pubhtml-header-copy">
              <div class="pubhtml-header-badge">
                ${globeIcon}
                <span>Công khai · Góc học mở Trang chủ</span>
              </div>
              <h1 class="pubhtml-title">Thư viện công khai · Tự học &amp; Tài liệu</h1>
            </div>
            ${sectionSwitcherHtml}
          </section>
          ${renderDocsSection(ctx, st)}
        </div>
      `;
    }

    return `
      <div class="pubhtml-shell">
        <section class="pubhtml-header-card surface-panel">
          <div class="pubhtml-header-copy">
            <div class="pubhtml-header-badge">
              ${globeIcon}
              <span>Công khai · Góc học mở Trang chủ</span>
            </div>
            <h1 class="pubhtml-title">Thư viện công khai · Tự học &amp; Tài liệu</h1>
          </div>
          ${sectionSwitcherHtml}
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
        st.customCoverPreview = '';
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
      if (DOC_ALLOWED_EXTS.has(ext)) {
        st.activeSection = 'docs';
        ctx.render();
        setTimeout(() => uploadDocFile(ctx, file), 0);
        return;
      }
      if (!['.html', '.htm', '.zip'].includes(ext)) {
        const msg = 'Hỗ trợ .html/.htm/.zip (cho Tự học) hoặc .pdf/.doc/.docx/ảnh (cho Tài liệu).';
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

        const updateCoverUiInPlace = (previewSrc, labelText, isUploading, selectedUrl) => {
          const grid = coverUploadBtn.closest('.pubhtml-cover-grid');
          let customBtn = document.getElementById('pubhtml-cover-custom-btn');
          if (!previewSrc) {
            if (customBtn) customBtn.remove();
          } else {
            if (!customBtn && grid) {
              customBtn = document.createElement('button');
              customBtn.type = 'button';
              customBtn.id = 'pubhtml-cover-custom-btn';
              customBtn.className = 'pubhtml-cover-option is-selected';
              customBtn.innerHTML =
                '<img id="pubhtml-cover-custom-img" alt="Ảnh bìa riêng" class="pubhtml-cover-thumb" />' +
                '<span id="pubhtml-cover-custom-label" class="pubhtml-cover-label"></span>';
              customBtn.onclick = () => {
                const nextCover = normalizeCoverUrl(customBtn.getAttribute('data-pubhtml-cover') || '');
                if (!nextCover) return;
                syncDraftFromDom();
                st.cover = nextCover;
                ctx.render();
              };
              grid.insertBefore(customBtn, coverUploadBtn);
            }
            if (customBtn) {
              customBtn.setAttribute('data-pubhtml-cover', selectedUrl || '');
              customBtn.disabled = Boolean(isUploading && !selectedUrl);
              if (grid) {
                grid.querySelectorAll('.pubhtml-cover-option').forEach((b) => {
                  const active = b === customBtn;
                  b.classList.toggle('is-selected', active);
                  b.setAttribute('aria-pressed', active ? 'true' : 'false');
                });
              }
              const imgEl = document.getElementById('pubhtml-cover-custom-img');
              if (imgEl && imgEl.getAttribute('src') !== previewSrc) {
                imgEl.src = previewSrc;
              }
              const lblEl = document.getElementById('pubhtml-cover-custom-label');
              if (lblEl) lblEl.textContent = labelText;
            }
          }
          coverUploadBtn.disabled = Boolean(isUploading);
          const titleEl = coverUploadBtn.querySelector('.pubhtml-cover-upload-title');
          if (titleEl) {
            titleEl.textContent = isUploading
              ? 'Đang lưu ảnh...'
              : st.customCoverUrl
              ? 'Đổi ảnh riêng'
              : '+ Thêm ảnh riêng';
          }
        };

        let tempObjectUrl = '';
        try {
          if (typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function') {
            tempObjectUrl = URL.createObjectURL(file);
            st.customCoverPreview = tempObjectUrl;
          }
        } catch (_) {}
        if (st.customCoverPreview) {
          updateCoverUiInPlace(st.customCoverPreview, 'Đang lưu ảnh...', true, st.customCoverUrl);
        }

        try {
          const { dataUrl, filename } = await resizeImageForCover(file);
          st.customCoverPreview = dataUrl;
          updateCoverUiInPlace(dataUrl, 'Đang lưu ảnh...', true, st.customCoverUrl);
          if (tempObjectUrl) {
            const oldUrl = tempObjectUrl;
            tempObjectUrl = '';
            setTimeout(() => {
              try {
                URL.revokeObjectURL(oldUrl);
              } catch (_) {}
            }, 300);
          }

          const res = await ctx.apiFetch('/api/upload', {
            method: 'POST',
            body: { filename, dataUrl },
          });
          const uploadedCoverUrl = normalizeCoverUrl(res?.url);
          if (!res || !res.ok || !uploadedCoverUrl) {
            throw new Error(res?.error || 'Không thể tải ảnh bìa lên.');
          }
          customCoverPreviewMap.set(uploadedCoverUrl, dataUrl);
          st.customCoverUrl = isCustomUploadedCover(uploadedCoverUrl) ? uploadedCoverUrl : '';
          st.cover = uploadedCoverUrl;
          st.customCoverPreview = dataUrl;
          st.uploadingCover = false;
          updateCoverUiInPlace(dataUrl, 'Ảnh riêng', false, uploadedCoverUrl);
          ctx.showToast('Đã tải ảnh bìa riêng thành công!', 'success');
        } catch (err) {
          if (tempObjectUrl) {
            try {
              URL.revokeObjectURL(tempObjectUrl);
            } catch (_) {}
          }
          const fallbackSrc = st.customCoverUrl ? resolveCoverDisplaySrc(st.customCoverUrl) : '';
          st.customCoverPreview = fallbackSrc;
          st.uploadingCover = false;
          updateCoverUiInPlace(fallbackSrc, 'Ảnh riêng', false, st.customCoverUrl);
          ctx.showToast(err?.message || 'Không thể tải ảnh bìa lên.', 'error');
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
        if (st.uploadingCover) {
          ctx.showToast('Ảnh bìa đang được lưu lên máy chủ, vui lòng đợi thêm giây lát.', 'warning');
          return;
        }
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

    document.querySelectorAll('[data-pubhtml-section]').forEach((btn) => {
      btn.onclick = () => {
        const nextSec = btn.getAttribute('data-pubhtml-section');
        if (nextSec === 'html' || nextSec === 'docs') {
          st.activeSection = nextSec;
          ctx.render();
        }
      };
    });

    if (st.activeSection === 'docs') {
      bindDocsEvents(ctx, st);
    }
  }

  function normDocSearch(str) {
    return String(str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .trim();
  }

  function resetDocsDraft(ds) {
    ds.editingId = '';
    ds.title = '';
    ds.category = ds.categories[0]?.id || 'tai-lieu-hoc-tap';
    ds.summary = '';
    ds.fileUrl = '';
    ds.fileName = '';
    ds.fileSize = '';
    ds.fileType = '';
  }

  async function loadPublicDocsData(ctx, force = false) {
    const st = ensureState(ctx);
    const ds = st.docs;
    if (ds.loading && !force) return;
    const reqId = ++docFetchSeq;
    ds.loading = true;
    ds.error = '';
    ctx.render();

    try {
      const res = await ctx.apiFetch('/api/public/docs', { method: 'GET' });
      if (reqId !== docFetchSeq) return;
      if (!res || !res.ok) throw new Error(res?.error || 'Không thể tải danh sách tài liệu.');
      ds.categories = Array.isArray(res.categories) && res.categories.length
        ? res.categories
        : DOC_DEFAULT_CATEGORIES.map((c) => ({ ...c }));
      ds.items = Array.isArray(res.items) ? res.items : [];
      ds.reactions = res.reactions && typeof res.reactions === 'object' ? res.reactions : {};
      if (!ds.categories.some((c) => c.id === ds.category) && ds.categories[0]) {
        ds.category = ds.categories[0].id;
      }
      ds.loadedOnce = true;
      ds.loading = false;
      ds.error = '';
    } catch (err) {
      if (reqId !== docFetchSeq) return;
      ds.loading = false;
      ds.loadedOnce = true;
      ds.error = err?.message || 'Lỗi tải dữ liệu tài liệu.';
    }
    ctx.render();
  }

  function readFileAsDataUrl(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('Không thể đọc tệp đã chọn.'));
      reader.onload = () => resolve(String(reader.result || ''));
      reader.readAsDataURL(file);
    });
  }

  async function uploadDocFile(ctx, file) {
    const st = ensureState(ctx);
    const ds = st.docs;
    if (!file) return;
    const ext = (file.name.match(/\.[^.]+$/)?.[0] || '').toLowerCase();
    if (!DOC_ALLOWED_EXTS.has(ext)) {
      ctx.showToast('Chỉ hỗ trợ file PDF, Word (.doc, .docx), hình ảnh (PNG, JPG, WEBP, GIF) hoặc PPT/Excel.', 'error');
      return;
    }
    if (file.size > 15 * 1024 * 1024) {
      ctx.showToast('Dung lượng tệp vượt quá giới hạn 15 MB.', 'error');
      return;
    }
    ds.uploadingFile = true;
    ctx.render();
    try {
      const dataUrl = await readFileAsDataUrl(file);
      const res = await ctx.apiFetch('/api/upload', {
        method: 'POST',
        body: { filename: file.name, dataUrl },
      });
      if (!res || !res.ok || !res.url) {
        throw new Error(res?.error || 'Không thể tải tệp lên máy chủ.');
      }
      ds.fileUrl = String(res.url).trim();
      ds.fileName = file.name;
      ds.fileSize = formatBytes(ctx, file.size);
      ds.fileType =
        ext === '.pdf'
          ? 'PDF'
          : ext === '.doc' || ext === '.docx'
          ? 'WORD'
          : ['.png', '.jpg', '.jpeg', '.webp', '.gif'].includes(ext)
          ? 'IMAGE'
          : 'OTHER';
      if (!String(ds.title || '').trim()) {
        ds.title = suggestTitle(ctx, file.name);
      }
      ctx.showToast(`Đã tải "${file.name}" lên! Hãy bấm Đăng lên mục Tài liệu.`, 'success');
    } catch (err) {
      ctx.showToast(err?.message || 'Lỗi khi tải tệp lên.', 'error');
    } finally {
      ds.uploadingFile = false;
      ctx.render();
    }
  }

  function renderDocsSection(ctx, st) {
    const ds = st.docs;
    if (!ds.loadedOnce && !ds.loading) {
      setTimeout(() => loadPublicDocsData(ctx, false), 0);
    }
    const totalDocs = ds.items.length;
    const totalCats = ds.categories.length;
    let totalReacts = 0;
    for (const it of ds.items) {
      const rx = ds.reactions[it.id];
      if (rx && Number(rx.total) > 0) totalReacts += Number(rx.total);
    }

    const q = normDocSearch(ds.searchQuery);
    const filtered = ds.items.filter((it) => {
      if (ds.filterCat !== 'all' && it.category !== ds.filterCat) return false;
      if (!q) return true;
      const hay = normDocSearch([it.title, it.fileName, it.categoryLabel, it.summary, it.fileType].join(' '));
      return hay.includes(q);
    });

    const isEditing = Boolean(ds.editingId);
    const badgeLabel =
      ds.fileType === 'PDF'
        ? 'PDF'
        : ds.fileType === 'WORD'
        ? 'WORD'
        : ds.fileType === 'IMAGE'
        ? 'ẢNH'
        : 'FILE';

    return `
      <div class="pubdocs-wrap space-y-4">
        <section class="mob-kpi-strip mob-kpi-3 pubhtml-kpi-strip grid grid-cols-3 gap-3" aria-label="Thống kê Tài liệu">
          <div class="surface-panel p-3 sm:p-4 min-w-0 pubhtml-kpi-card">
            <div class="text-xs font-bold text-ink-muted truncate">Tổng file tài liệu</div>
            <div class="text-lg sm:text-2xl font-black text-ink-navy font-display tabular-nums mt-1">${totalDocs}</div>
          </div>
          <div class="surface-panel p-3 sm:p-4 min-w-0 pubhtml-kpi-card">
            <div class="text-xs font-bold text-ink-muted truncate">Phân loại tài liệu</div>
            <div class="text-lg sm:text-2xl font-black text-brand-red font-display tabular-nums mt-1">${totalCats}</div>
          </div>
          <div class="surface-panel p-3 sm:p-4 min-w-0 pubhtml-kpi-card">
            <div class="text-xs font-bold text-ink-muted truncate">Lượt thả cảm xúc</div>
            <div class="text-lg sm:text-2xl font-black text-emerald-700 font-display tabular-nums mt-1">${totalReacts}</div>
          </div>
        </section>

        <div id="pubdocs-editor-card" class="surface-panel p-5 sm:p-6 space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 class="text-base sm:text-lg font-extrabold text-ink-navy">
                ${isEditing ? 'Chỉnh sửa Tài liệu công khai' : 'Đăng file PDF, Word, Hình ảnh lên mục Tài liệu'}
              </h2>
              <p class="text-xs text-ink-muted mt-0.5">Mọi tệp cô đăng tại đây sẽ hiển thị ngay trên trang Tài liệu công khai để học sinh xem hoặc tải về.</p>
            </div>
            <div class="flex flex-wrap items-center gap-2">
              <a href="/tu-hoc" target="_blank" rel="noopener" class="mat-secondary-pill-btn">Xem trang Tài liệu ↗</a>
              <button type="button" id="btn-pubdocs-refresh" class="mat-secondary-pill-btn cursor-pointer" ${ds.loading ? 'disabled' : ''}>
                ${ds.loading ? 'Đang tải...' : 'Làm mới'}
              </button>
              ${isEditing ? '<button type="button" id="btn-pubdocs-cancel-edit" class="mat-secondary-pill-btn cursor-pointer">Hủy sửa</button>' : ''}
            </div>
          </div>

          <input id="pubdocs-file-input" type="file" accept=".pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.png,.jpg,.jpeg,.webp,.gif" class="sr-only" />
          <label for="pubdocs-file-input" id="pubdocs-dropzone" class="coladmin-dropzone block cursor-pointer">
            ${
              ds.uploadingFile
                ? '<div class="coladmin-drop-empty"><strong class="text-sm text-ink-navy">Đang tải file lên máy chủ...</strong></div>'
                : ds.fileUrl
                ? `
                  <div class="flex flex-wrap items-center justify-between gap-3">
                    <div class="flex items-center gap-3 min-w-0">
                      ${
                        ds.fileType === 'IMAGE'
                          ? `<img src="${esc(ctx, ds.fileUrl)}" alt="" class="w-16 h-12 rounded-lg object-cover border border-slate-200 shrink-0" />`
                          : `<span class="pubdocs-badge pubdocs-badge--${ds.fileType.toLowerCase()}">${esc(ctx, badgeLabel)}</span>`
                      }
                      <div class="min-w-0">
                        <div class="text-sm font-extrabold text-ink-navy truncate">${esc(ctx, ds.fileName || 'Tệp đã tải')}</div>
                        <div class="text-xs text-ink-muted">${ds.fileSize ? `${esc(ctx, ds.fileSize)} · ` : ''}Đã sẵn sàng ✓ · Bấm vào khung để đổi file khác</div>
                      </div>
                    </div>
                    <a href="${esc(ctx, ds.fileUrl)}" target="_blank" rel="noopener" class="mat-secondary-pill-btn" onclick="event.stopPropagation()">Mở thử ↗</a>
                  </div>
                `
                : `
                  <div class="coladmin-drop-empty">
                    <span class="text-2xl" aria-hidden="true">📄</span>
                    <div class="text-xs sm:text-sm font-bold text-ink-navy">Chọn hoặc kéo thả file PDF, Word (.doc/.docx), Hình ảnh (.jpg, .png, .webp)</div>
                    <div class="text-xs text-ink-muted">Dung lượng tối đa 15 MB mỗi tệp.</div>
                  </div>
                `
            }
          </label>

          <div class="coladmin-form-grid">
            <label class="space-y-1">
              <span class="text-xs font-bold text-ink-navy block">Tên tài liệu hiển thị *</span>
              <input id="pubdocs-title-input" type="text" value="${esc(ctx, ds.title)}" maxlength="160" placeholder="VD: Đề cương ôn tập Học kỳ 1 (PDF)" class="w-full px-3.5 py-2.5 min-h-[44px] rounded-xl border border-slate-200 bg-white text-sm" />
            </label>

            <label class="space-y-1">
              <span class="text-xs font-bold text-ink-navy block">Phân loại</span>
              <select id="pubdocs-cat-select" class="w-full px-3.5 py-2.5 min-h-[44px] rounded-xl border border-slate-200 bg-white text-sm">
                ${ds.categories
                  .map(
                    (c) =>
                      `<option value="${esc(ctx, c.id)}" ${ds.category === c.id ? 'selected' : ''}>${esc(
                        ctx,
                        c.label
                      )}</option>`
                  )
                  .join('')}
              </select>
            </label>
          </div>

          <label class="space-y-1 block">
            <span class="text-xs font-bold text-ink-navy block">Mô tả ngắn (không bắt buộc)</span>
            <input id="pubdocs-summary-input" type="text" value="${esc(ctx, ds.summary)}" maxlength="320" placeholder="Ghi chú ngắn cho học sinh (VD: File PDF gồm 20 trang kèm đáp án)..." class="w-full px-3.5 py-2.5 min-h-[44px] rounded-xl border border-slate-200 bg-white text-sm" />
          </label>

          <div class="flex justify-end">
            <button type="button" id="btn-pubdocs-save" class="btn-cobalt px-6 py-2.5 min-h-[44px] rounded-full text-xs sm:text-sm font-bold cursor-pointer" ${ds.saving || ds.uploadingFile ? 'disabled' : ''}>
              ${ds.saving ? 'Đang lưu...' : isEditing ? 'Lưu thay đổi' : 'Đăng lên mục Tài liệu'}
            </button>
          </div>
        </div>

        <div class="surface-panel p-5 sm:p-6 space-y-3">
          <h3 class="text-sm sm:text-base font-extrabold text-ink-navy">Quản lý phân loại Tài liệu (${totalCats})</h3>
          <div class="flex flex-col sm:flex-row gap-2">
            <input id="pubdocs-new-cat-input" type="text" value="${esc(ctx, ds.newCatLabel)}" maxlength="60" placeholder="Tên phân loại mới (VD: Sơ đồ tư duy)..." class="flex-1 px-3.5 py-2 min-h-[42px] rounded-xl border border-slate-200 bg-white text-sm" />
            <button type="button" id="btn-pubdocs-add-cat" class="btn-cobalt px-5 py-2 min-h-[42px] rounded-full text-xs font-bold shrink-0 cursor-pointer" ${ds.savingCat ? 'disabled' : ''}>+ Thêm phân loại</button>
          </div>
          <div class="flex flex-wrap gap-2 pt-1">
            ${ds.categories
              .map((c) => {
                if (ds.renamingCatId === c.id) {
                  return `
                    <div class="coladmin-cat-chip is-editing">
                      <input id="pubdocs-rename-cat-input" type="text" value="${esc(ctx, ds.renamingCatLabel)}" maxlength="60" class="px-2 py-1 text-xs rounded-lg border border-slate-300 bg-white" />
                      <button type="button" id="btn-pubdocs-save-rename-cat" class="text-xs font-bold text-cobalt cursor-pointer">Lưu</button>
                      <button type="button" id="btn-pubdocs-cancel-rename-cat" class="text-xs font-semibold text-ink-muted cursor-pointer">Hủy</button>
                    </div>
                  `;
                }
                return `
                  <div class="coladmin-cat-chip">
                    <span class="font-bold text-ink-navy">${esc(ctx, c.label)}</span>
                    <span class="coladmin-cat-count">${Number(c.count || 0)}</span>
                    <button type="button" data-pubdocs-rename-cat="${esc(ctx, c.id)}" class="coladmin-cat-act cursor-pointer">Sửa</button>
                    ${
                      ds.categories.length > 1
                        ? `<button type="button" data-pubdocs-delete-cat="${esc(ctx, c.id)}" class="coladmin-cat-act is-danger cursor-pointer">Xóa</button>`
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
            <h3 class="text-sm sm:text-base font-extrabold text-ink-navy">Đang hiển thị trên mục Tài liệu (${totalDocs})</h3>
            <div class="flex flex-wrap items-center gap-2 w-full sm:w-auto">
              <select id="pubdocs-filter-cat" class="px-3 py-2 min-h-[40px] rounded-xl border border-slate-200 bg-white text-xs sm:text-sm">
                <option value="all" ${ds.filterCat === 'all' ? 'selected' : ''}>Tất cả (${totalDocs})</option>
                ${ds.categories
                  .map(
                    (c) =>
                      `<option value="${esc(ctx, c.id)}" ${ds.filterCat === c.id ? 'selected' : ''}>${esc(
                        ctx,
                        c.label
                      )} (${Number(c.count || 0)})</option>`
                  )
                  .join('')}
              </select>
              <input id="pubdocs-search" type="search" value="${esc(ctx, ds.searchQuery)}" placeholder="Tìm tên tài liệu, file..." class="flex-1 sm:w-52 px-3 py-2 min-h-[40px] rounded-xl border border-slate-200 bg-white text-xs sm:text-sm" />
            </div>
          </div>

          ${
            ds.error
              ? `<div class="p-3.5 rounded-xl border border-rose-200 bg-rose-50 text-rose-800 text-xs font-semibold">${esc(ctx, ds.error)}</div>`
              : ''
          }

          ${
            filtered.length === 0
              ? `
                <div class="p-6 text-center rounded-2xl border border-dashed border-slate-200 text-xs sm:text-sm text-ink-muted">
                  ${
                    totalDocs === 0
                      ? 'Chưa có file PDF, Word hoặc hình ảnh nào được đăng. Cô chọn tệp phía trên để đăng lên mục Tài liệu nhé!'
                      : 'Không tìm thấy tài liệu khớp với bộ lọc.'
                  }
                </div>
              `
              : `
                <div class="space-y-3">
                  ${filtered
                    .map((it) => {
                      const fTypeLower = String(it.fileType || 'other').toLowerCase();
                      const thumbHtml =
                        it.fileType === 'IMAGE'
                          ? `<img src="${esc(ctx, it.fileUrl)}" alt="" class="coladmin-item-thumb" />`
                          : `<div class="pubdocs-item-type-box is-${fTypeLower}">${esc(ctx, it.fileType || 'FILE')}</div>`;
                      return `
                        <div class="coladmin-item-row">
                          ${thumbHtml}
                          <div class="coladmin-item-main">
                            <div class="flex flex-wrap items-center gap-2">
                              <span class="px-2 py-0.5 rounded-full text-[11px] font-bold bg-sky-100 text-sky-900">${esc(
                                ctx,
                                it.categoryLabel || 'Tài liệu'
                              )}</span>
                              <span class="text-[11px] font-semibold text-ink-muted">${esc(ctx, it.fileName || '')}${
                        it.fileSize ? ` · ${esc(ctx, it.fileSize)}` : ''
                      }</span>
                            </div>
                            <div class="text-sm sm:text-base font-extrabold text-ink-navy mt-1">${esc(ctx, it.title)}</div>
                            ${it.summary ? `<p class="text-xs text-ink-muted mt-0.5">${esc(ctx, it.summary)}</p>` : ''}
                          </div>
                          <div class="coladmin-item-actions">
                            <a href="${esc(ctx, it.fileUrl)}" target="_blank" rel="noopener" class="mat-secondary-pill-btn">Xem ↗</a>
                            <button type="button" data-pubdocs-edit="${esc(ctx, it.id)}" class="mat-secondary-pill-btn cursor-pointer">Sửa</button>
                            <button type="button" data-pubdocs-delete="${esc(ctx, it.id)}" class="mat-secondary-pill-btn is-danger cursor-pointer">Xóa</button>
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

  function bindDocsEvents(ctx, st) {
    const ds = st.docs;

    const refreshBtn = document.getElementById('btn-pubdocs-refresh');
    if (refreshBtn) refreshBtn.onclick = () => loadPublicDocsData(ctx, true);

    const cancelEditBtn = document.getElementById('btn-pubdocs-cancel-edit');
    if (cancelEditBtn) {
      cancelEditBtn.onclick = () => {
        resetDocsDraft(ds);
        ctx.render();
      };
    }

    const fileInput = document.getElementById('pubdocs-file-input');
    if (fileInput) {
      fileInput.onchange = () => {
        const f = fileInput.files?.[0];
        if (f) uploadDocFile(ctx, f);
        fileInput.value = '';
      };
    }

    const dropzone = document.getElementById('pubdocs-dropzone');
    if (dropzone) {
      dropzone.ondragover = (ev) => {
        ev.preventDefault();
        dropzone.classList.add('is-dragover');
      };
      dropzone.ondragleave = () => dropzone.classList.remove('is-dragover');
      dropzone.ondrop = (ev) => {
        ev.preventDefault();
        dropzone.classList.remove('is-dragover');
        const f = ev.dataTransfer?.files?.[0];
        if (f) uploadDocFile(ctx, f);
      };
    }

    const wireInp = (id, key) => {
      const el = document.getElementById(id);
      if (el) el.oninput = (ev) => { ds[key] = ev.target.value; };
    };
    wireInp('pubdocs-title-input', 'title');
    wireInp('pubdocs-summary-input', 'summary');
    wireInp('pubdocs-new-cat-input', 'newCatLabel');

    const catSelect = document.getElementById('pubdocs-cat-select');
    if (catSelect) catSelect.onchange = (ev) => { ds.category = ev.target.value; };

    const saveBtn = document.getElementById('btn-pubdocs-save');
    if (saveBtn) {
      saveBtn.onclick = async () => {
        const title = String(ds.title || '').trim();
        if (!title) {
          ctx.showToast('Vui lòng nhập tên tài liệu hiển thị.', 'warning');
          document.getElementById('pubdocs-title-input')?.focus();
          return;
        }
        if (!ds.fileUrl) {
          ctx.showToast('Vui lòng tải file PDF, Word hoặc hình ảnh trước khi đăng.', 'warning');
          return;
        }
        ds.saving = true;
        ctx.render();
        try {
          const catObj = ds.categories.find((c) => c.id === ds.category) || ds.categories[0];
          const res = await ctx.apiFetch('/api/public-docs/save', {
            method: 'POST',
            body: {
              id: ds.editingId || '',
              title,
              category: catObj?.id || 'tai-lieu-hoc-tap',
              categoryLabel: catObj?.label || 'Tài liệu học tập',
              summary: ds.summary,
              fileUrl: ds.fileUrl,
              fileName: ds.fileName,
              fileSize: ds.fileSize,
            },
          });
          if (!res || !res.ok) throw new Error(res?.error || 'Không thể lưu tài liệu.');
          if (Array.isArray(res.categories)) ds.categories = res.categories;
          if (Array.isArray(res.items)) ds.items = res.items;
          const wasEdit = Boolean(ds.editingId);
          resetDocsDraft(ds);
          ctx.showToast(wasEdit ? 'Đã cập nhật tài liệu!' : 'Đã đăng lên mục Tài liệu!', 'success');
        } catch (err) {
          ctx.showToast(err?.message || 'Lỗi khi lưu tài liệu.', 'error');
        } finally {
          ds.saving = false;
          ctx.render();
        }
      };
    }

    const addCatBtn = document.getElementById('btn-pubdocs-add-cat');
    const newCatInp = document.getElementById('pubdocs-new-cat-input');
    const submitNewCat = async () => {
      const label = String(ds.newCatLabel || '').trim();
      if (!label) {
        ctx.showToast('Vui lòng nhập tên phân loại mới.', 'warning');
        newCatInp?.focus();
        return;
      }
      ds.savingCat = true;
      ctx.render();
      try {
        const res = await ctx.apiFetch('/api/public-docs/categories/save', {
          method: 'POST',
          body: { label },
        });
        if (!res || !res.ok) throw new Error(res?.error || 'Không thể thêm phân loại.');
        if (Array.isArray(res.categories)) ds.categories = res.categories;
        if (Array.isArray(res.items)) ds.items = res.items;
        if (res.category?.id) ds.category = res.category.id;
        ds.newCatLabel = '';
        ctx.showToast(`Đã thêm phân loại "${label}"!`, 'success');
      } catch (err) {
        ctx.showToast(err?.message || 'Không thể thêm phân loại.', 'error');
      } finally {
        ds.savingCat = false;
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

    document.querySelectorAll('[data-pubdocs-rename-cat]').forEach((btn) => {
      btn.onclick = () => {
        const cid = btn.getAttribute('data-pubdocs-rename-cat') || '';
        const found = ds.categories.find((c) => c.id === cid);
        if (!found) return;
        ds.renamingCatId = found.id;
        ds.renamingCatLabel = found.label;
        ctx.render();
        setTimeout(() => document.getElementById('pubdocs-rename-cat-input')?.focus(), 0);
      };
    });

    const renameInp = document.getElementById('pubdocs-rename-cat-input');
    if (renameInp) renameInp.oninput = (ev) => { ds.renamingCatLabel = ev.target.value; };
    const cancelRenameBtn = document.getElementById('btn-pubdocs-cancel-rename-cat');
    if (cancelRenameBtn) {
      cancelRenameBtn.onclick = () => {
        ds.renamingCatId = '';
        ds.renamingCatLabel = '';
        ctx.render();
      };
    }
    const saveRenameBtn = document.getElementById('btn-pubdocs-save-rename-cat');
    if (saveRenameBtn) {
      saveRenameBtn.onclick = async () => {
        const label = String(ds.renamingCatLabel || '').trim();
        if (!label || !ds.renamingCatId) return;
        ds.savingCat = true;
        ctx.render();
        try {
          const res = await ctx.apiFetch('/api/public-docs/categories/save', {
            method: 'POST',
            body: { id: ds.renamingCatId, label },
          });
          if (!res || !res.ok) throw new Error(res?.error || 'Không thể đổi tên phân loại.');
          if (Array.isArray(res.categories)) ds.categories = res.categories;
          if (Array.isArray(res.items)) ds.items = res.items;
          ds.renamingCatId = '';
          ds.renamingCatLabel = '';
          ctx.showToast('Đã cập nhật tên phân loại.', 'success');
        } catch (err) {
          ctx.showToast(err?.message || 'Không thể đổi tên phân loại.', 'error');
        } finally {
          ds.savingCat = false;
          ctx.render();
        }
      };
    }

    document.querySelectorAll('[data-pubdocs-delete-cat]').forEach((btn) => {
      btn.onclick = async () => {
        const cid = btn.getAttribute('data-pubdocs-delete-cat') || '';
        const found = ds.categories.find((c) => c.id === cid);
        if (!found) return;
        if (!global.confirm(`Xóa phân loại "${found.label}"? Các tài liệu thuộc phân loại này sẽ chuyển sang phân loại khác.`)) {
          return;
        }
        try {
          const res = await ctx.apiFetch('/api/public-docs/categories/delete', {
            method: 'POST',
            body: { id: cid },
          });
          if (!res || !res.ok) throw new Error(res?.error || 'Không thể xóa phân loại.');
          if (Array.isArray(res.categories)) ds.categories = res.categories;
          if (Array.isArray(res.items)) ds.items = res.items;
          if (ds.filterCat === cid) ds.filterCat = 'all';
          if (ds.category === cid && ds.categories[0]) ds.category = ds.categories[0].id;
          ctx.showToast('Đã xóa phân loại.', 'info');
          ctx.render();
        } catch (err) {
          ctx.showToast(err?.message || 'Không thể xóa phân loại.', 'error');
        }
      };
    });

    const filterCatEl = document.getElementById('pubdocs-filter-cat');
    if (filterCatEl) {
      filterCatEl.onchange = (ev) => {
        ds.filterCat = ev.target.value || 'all';
        ctx.render();
      };
    }

    const searchEl = document.getElementById('pubdocs-search');
    if (searchEl) {
      searchEl.oninput = (ev) => {
        ds.searchQuery = ev.target.value;
        ctx.render();
        setTimeout(() => {
          const el = document.getElementById('pubdocs-search');
          if (el) {
            el.focus();
            const len = el.value.length;
            try { el.setSelectionRange(len, len); } catch (_) {}
          }
        }, 0);
      };
    }

    document.querySelectorAll('[data-pubdocs-edit]').forEach((btn) => {
      btn.onclick = () => {
        const id = btn.getAttribute('data-pubdocs-edit');
        const found = ds.items.find((it) => it.id === id);
        if (!found) return;
        ds.editingId = found.id;
        ds.title = found.title || '';
        ds.category = found.category || ds.categories[0]?.id || 'tai-lieu-hoc-tap';
        ds.summary = found.summary || '';
        ds.fileUrl = found.fileUrl || '';
        ds.fileName = found.fileName || '';
        ds.fileSize = found.fileSize || '';
        ds.fileType = found.fileType || '';
        ctx.render();
        setTimeout(() => {
          document.getElementById('pubdocs-editor-card')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 20);
      };
    });

    document.querySelectorAll('[data-pubdocs-delete]').forEach((btn) => {
      btn.onclick = async () => {
        const id = btn.getAttribute('data-pubdocs-delete');
        const found = ds.items.find((it) => it.id === id);
        if (!found) return;
        if (!global.confirm(`Xóa tài liệu "${found.title}"?`)) return;
        try {
          const res = await ctx.apiFetch('/api/public-docs/delete', {
            method: 'POST',
            body: { id },
          });
          if (!res || !res.ok) throw new Error(res?.error || 'Không thể xóa tài liệu.');
          if (Array.isArray(res.categories)) ds.categories = res.categories;
          if (Array.isArray(res.items)) ds.items = res.items;
          if (ds.editingId === id) resetDocsDraft(ds);
          ctx.showToast('Đã xóa tài liệu.', 'info');
          ctx.render();
        } catch (err) {
          ctx.showToast(err?.message || 'Lỗi khi xóa tài liệu.', 'error');
        }
      };
    });
  }

  global.MS_MAI_PUBLIC_HTML_STUDIO = {
    createInitialState,
    render,
    bindEvents,
    normalizeCoverUrl,
  };
})(window);
