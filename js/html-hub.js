/* ==========================================================================
   Ms. Mai Huynh English — Interactive HTML Docs & Games Hub (js/html-hub.js)
   Extensible catalog renderer for [data-html-hub] + Live Viewer Modal.
   ========================================================================== */

(() => {
  'use strict';

  /* ========================================================================
     DANH MỤC MẶC ĐỊNH TRỐNG (dữ liệu hiển thị hoàn toàn từ /api/public/html-library).
     ======================================================================== */
  const DEFAULT_HTML_LIBRARY_ITEMS = [];

  const ALLOWED_COVERS = new Set([
    '/assets/cover-speak-english.webp',
    '/assets/cover-french.webp',
    '/assets/cover-cambridge-cefr.webp',
    '/assets/cover-deutsch.webp',
    '/assets/cover-ielts.webp',
    '/assets/cover-toeic.webp',
    '/assets/cover-global-success.webp',
    '/assets/cover-students-class.webp',
    '/assets/card-html-game.svg',
    '/assets/card-sky-emerald-pattern.svg',
    '/assets/card-gold-orange-pattern.svg',
    '/assets/card-pink-plum-pattern.svg',
    '/assets/card-vocab-flashcard.svg',
    '/assets/card-grammar-notebook.svg',
    '/assets/card-listening-audio.svg',
    '/assets/card-exam-reading.svg'
  ]);
  const UPLOAD_COVER_RE = /^\/uploads\/[a-zA-Z0-9._-]+\.(?:png|jpe?g|webp|gif)$/i;

  const DEFAULT_COVER_BY_CATEGORY = {
    game: 'assets/cover-speak-english.webp',
    doc: 'assets/cover-speak-english.webp'
  };

  const ALLOWED_TONES = new Set(['crimson', 'cobalt', 'emerald']);

  const DEFAULT_HTML_CATEGORIES = [
    { id: 'game', label: 'Game vui' },
    { id: 'doc', label: 'Tài liệu' }
  ];

  let htmlLibraryItems = DEFAULT_HTML_LIBRARY_ITEMS.slice();
  let htmlLibraryCategories = DEFAULT_HTML_CATEGORIES.map((c) => ({ ...c }));

  // Expose catalog for easy inspection or extensions
  window.DEFAULT_HTML_LIBRARY_ITEMS = DEFAULT_HTML_LIBRARY_ITEMS;
  window.HTML_LIBRARY_ITEMS = htmlLibraryItems;
  window.HTML_LIBRARY_CATEGORIES = htmlLibraryCategories;

  function normalizeCategorySlug(rawCategory, fallback = 'doc') {
    const slug = String(rawCategory || fallback)
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9_-]/g, '')
      .slice(0, 48);
    if (!slug || slug === 'all' || slug === 'soon') return fallback;
    return slug;
  }

  function defaultCategoryLabel(categoryId) {
    return categoryId === 'game' ? 'Game vui' : 'Tài liệu';
  }

  function buildCategoryMap(categories) {
    const map = new Map();
    if (Array.isArray(categories)) {
      for (const cat of categories) {
        if (!cat || !cat.id) continue;
        map.set(cat.id, cat.label);
      }
    }
    return map;
  }

  function normalizeCategories(rawCategories, items = []) {
    const result = [];
    const seen = new Set();

    if (Array.isArray(rawCategories) && rawCategories.length > 0) {
      for (const raw of rawCategories) {
        if (!raw || typeof raw !== 'object') continue;
        const id = normalizeCategorySlug(raw.id, '');
        if (!id || seen.has(id)) continue;
        seen.add(id);
        const label = String(raw.label || '').trim() || defaultCategoryLabel(id);
        result.push({ id, label });
      }
    }

    if (!result.length) {
      for (const cat of DEFAULT_HTML_CATEGORIES) {
        seen.add(cat.id);
        result.push({ ...cat });
      }
    }

    if (Array.isArray(items)) {
      for (const item of items) {
        if (!item || !item.category || seen.has(item.category)) continue;
        seen.add(item.category);
        const label = String(item.categoryLabel || '').trim() || defaultCategoryLabel(item.category);
        result.push({ id: item.category, label });
      }
    }

    return result;
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function hasUnsafeUrlChars(str) {
    return (
      !str ||
      /^\/\//.test(str) ||
      /^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(str) ||
      str.includes('\\') ||
      str.includes('..') ||
      /[\x00-\x1f]/.test(str)
    );
  }

  function normalizeSafeCover(rawCover, category) {
    const fallback = DEFAULT_COVER_BY_CATEGORY[category === 'game' ? 'game' : 'doc'];
    const str = String(rawCover || '').trim();
    if (hasUnsafeUrlChars(str)) return fallback;
    const canonical = '/' + str.replace(/^\/+/, '');
    if (!ALLOWED_COVERS.has(canonical) && !UPLOAD_COVER_RE.test(canonical)) return fallback;
    return str.startsWith('/') ? canonical : canonical.slice(1);
  }

  function normalizeSafeFileUrl(rawFile) {
    const str = String(rawFile || '').trim();
    if (hasUnsafeUrlChars(str)) return '';
    const canonical = '/' + str.replace(/^\/+/, '');
    if (!canonical.startsWith('/html-apps/') && !canonical.startsWith('/html-docs/')) {
      return '';
    }
    return str.startsWith('/') ? canonical : canonical.slice(1);
  }

  function getDownloadFilename(item) {
    const rawCandidate =
      (item && item.fileName ? String(item.fileName).trim() : '') ||
      (item && item.file ? String(item.file).split('?')[0].split('#')[0].split('/').pop() : '') ||
      `${(item && item.id) || 'tai-lieu'}.html`;
    const base = rawCandidate
      .split(/[\\/]/)
      .pop()
      .replace(/[\x00-\x1f<>:"/\\|?*]+/g, '-')
      .replace(/^\.+/, '')
      .trim();
    const fallbackId = String((item && item.id) || 'tai-lieu').replace(/[^a-zA-Z0-9_-]/g, '-') || 'tai-lieu';
    const safeBase = base || fallbackId;
    return /\.(html|htm)$/i.test(safeBase) ? safeBase : `${safeBase}.html`;
  }

  function normalizeLibraryItem(raw, categoryMap) {
    if (!raw || typeof raw !== 'object') return null;
    const id = String(raw.id || '').trim();
    if (!id) return null;
    const category = normalizeCategorySlug(raw.category, 'doc');
    const status = raw.status === 'soon' ? 'soon' : 'live';
    const file = normalizeSafeFileUrl(raw.file);
    if (status === 'live' && !file) return null;
    const tone = ALLOWED_TONES.has(raw.tone)
      ? raw.tone
      : category === 'game'
        ? 'crimson'
        : 'cobalt';
    const activeMap = categoryMap instanceof Map ? categoryMap : buildCategoryMap(htmlLibraryCategories);
    const resolvedFromCategories = activeMap.get(category) || '';
    const categoryLabel =
      String(raw.categoryLabel || '').trim() ||
      resolvedFromCategories ||
      (category === 'game' ? 'Game vui' : 'Tài liệu');
    const title = String(raw.title || '').trim() || 'Tài liệu';
    const summary = String(raw.summary || '').trim();
    const cover = normalizeSafeCover(raw.cover, category);
    const fileName = String(raw.fileName || '').trim();
    const fileSize = String(raw.fileSize || '').trim();
    const tags = Array.isArray(raw.tags)
      ? raw.tags.map((t) => String(t || '').trim()).filter(Boolean).slice(0, 8)
      : [];
    const createdAtMs = Number(raw.createdAtMs) || 0;
    const createdAt = String(raw.createdAt || '').trim();

    return {
      id,
      title,
      category,
      categoryLabel,
      status,
      tone,
      file,
      fileName,
      fileSize,
      cover,
      summary,
      tags,
      createdAt,
      createdAtMs
    };
  }

  function mergeLibraryItems(dynamicItems, categoryMap) {
    const seenIds = new Set();
    const normalizedDynamic = (Array.isArray(dynamicItems) ? dynamicItems : [])
      .map((raw) => normalizeLibraryItem(raw, categoryMap))
      .filter(Boolean)
      .sort((a, b) => (b.createdAtMs || 0) - (a.createdAtMs || 0));

    const dynamicList = [];
    for (const item of normalizedDynamic) {
      if (seenIds.has(item.id)) continue;
      seenIds.add(item.id);
      dynamicList.push(item);
    }

    const builtInLive = [];
    const builtInSoon = [];
    for (const item of DEFAULT_HTML_LIBRARY_ITEMS) {
      if (seenIds.has(item.id)) continue;
      seenIds.add(item.id);
      if (item.status === 'soon') {
        builtInSoon.push(item);
      } else {
        builtInLive.push(item);
      }
    }

    return [...dynamicList, ...builtInLive, ...builtInSoon];
  }

  function normalizeText(str) {
    return String(str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd');
  }

  function matchesFilter(item, filterKey) {
    if (filterKey === 'all') return true;
    if (filterKey === 'soon') return item.status === 'soon';
    return item.category === filterKey;
  }

  function matchesQuery(item, query) {
    if (!query) return true;
    const q = normalizeText(query.trim());
    if (!q) return true;
    const haystack = normalizeText(
      [item.title, item.categoryLabel, item.summary, ...(item.tags || [])].join(' ')
    );
    return haystack.includes(q);
  }

  function renderHandCutButton(label, variantClass, attrs = '') {
    return `
      <button type="button" class="hd-btn ${variantClass}" ${attrs}>
        <svg class="hd-btn-bg" viewBox="0 0 220 52" preserveAspectRatio="none" aria-hidden="true">
          <path d="M 18 4 L 74 2 L 146 3 L 200 2 C 213 5 219 16 218 28 C 217 41 208 49 194 50 L 122 51 L 46 49 L 20 50 C 7 47 1 37 2 24 C 3 12 8 6 18 4 Z"/>
        </svg>
        <span class="hd-btn-label">${escapeHtml(label)}</span>
      </button>
    `;
  }

  function getMotionTier() {
    return document.documentElement.dataset.motion || window.hdMotionTier || 'full';
  }

  function renderCard(item, index = 0, animateEntry = false) {
    const tone = ALLOWED_TONES.has(item.tone) ? item.tone : 'cobalt';
    const safeCover = normalizeSafeCover(item.cover, item.category);
    const safeFile = normalizeSafeFileUrl(item.file);
    const isLive = item.status === 'live' && Boolean(safeFile);
    const tier = getMotionTier();
    const enterClass = animateEntry ? ' hd-card-enter' : '';
    const enterStyle = animateEntry
      ? ` style="animation-delay:${tier === 'full' ? Math.min(index, 6) * 45 : 0}ms"`
      : '';

    if (isLive) {
      const actionLabel = item.category === 'game' ? 'Mở chơi ngay' : 'Xem ngay';
      const btnVariant = tone === 'emerald' ? 'hd-btn--moss' : tone === 'cobalt' ? 'hd-btn--cobalt' : 'hd-btn--crimson';
      const statusText = item.category === 'game' ? 'Chơi trực tiếp · HTML5' : 'Mở xem · HTML5';
      const tags = Array.isArray(item.tags) ? item.tags : [];

      return `
        <article class="hd-html-card hd-html-card--live hd-html-card--${escapeHtml(tone)}${enterClass}"${enterStyle}>
          <div class="hd-html-card-media">
            <img src="${escapeHtml(safeCover)}" alt="${escapeHtml(item.title)}" width="600" height="450" loading="lazy">
            <span class="hd-html-status-pill hd-html-status-pill--live">
              <span class="hd-live-dot" aria-hidden="true"></span>
              <span>${escapeHtml(statusText)}</span>
            </span>
          </div>
          <div class="hd-html-card-body">
            <div class="hd-html-card-top">
              <span class="hd-html-kicker">${escapeHtml(item.categoryLabel)}</span>
              <span class="hd-html-file-chip">.HTML</span>
            </div>
            <h3>${escapeHtml(item.title)}</h3>
            <p>${escapeHtml(item.summary)}</p>
            <div class="hd-html-tags">
              ${tags.map((t) => `<span class="hd-peach-pill">${escapeHtml(t)}</span>`).join('')}
            </div>
            <div class="hd-html-actions">
              ${renderHandCutButton(actionLabel, btnVariant, `data-open-html="${escapeHtml(item.id)}"`)}
              <div class="hd-html-secondary-links">
                <a class="hd-html-link-pill" href="${escapeHtml(safeFile)}" target="_blank" rel="noopener" data-open-html-newtab="${escapeHtml(item.id)}">Mở tab mới</a>
              </div>
            </div>
          </div>
        </article>
      `;
    }

    // Stylish Hatching Dragons editorial "Sắp ra mắt" slot card
    return `
      <article class="hd-html-card hd-html-card--soon hd-html-card--${escapeHtml(tone)}${enterClass}"${enterStyle}>
        <div class="hd-editorial-frame hd-html-soon-frame">
          <img class="hd-editorial-bg" src="${escapeHtml(safeCover)}" alt="" aria-hidden="true" width="600" height="450" loading="lazy">
          <div class="hd-editorial-inner">
            <div class="hd-editorial-top">
              <span class="hd-editorial-kicker">${escapeHtml(item.categoryLabel)}</span>
              <span class="hd-editorial-badge">Cô Mai Huỳnh</span>
            </div>
            <div class="hd-editorial-headline">${escapeHtml(item.title)}</div>
            <div class="hd-editorial-pills">
              <span class="hd-soon-badge">Sắp ra mắt</span>
              <span class="hd-peach-pill">.HTML</span>
            </div>
          </div>
        </div>
        <div class="hd-html-card-body">
          <div class="hd-html-card-top">
            <span class="hd-html-kicker">${escapeHtml(item.categoryLabel)}</span>
            <span class="hd-soon-badge">Sắp ra mắt</span>
          </div>
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(item.summary)}</p>
          <div class="hd-html-soon-note">Cô Mai Huỳnh đang biên soạn — sẽ sớm mở tại đây.</div>
        </div>
      </article>
    `;
  }

  /* ========================================================================
     Live Interactive HTML Viewer Modal (<dialog id="hd-html-viewer">)
     ======================================================================== */
  function ensureViewerDialog() {
    let dialog = document.getElementById('hd-html-viewer');
    if (dialog) return dialog;

    dialog = document.createElement('dialog');
    dialog.id = 'hd-html-viewer';
    dialog.className = 'hd-html-viewer';
    dialog.setAttribute('aria-labelledby', 'hd-viewer-title');
    dialog.innerHTML = `
      <div class="hd-viewer-shell">
        <header class="hd-viewer-bar">
          <div class="hd-viewer-meta">
            <span id="hd-viewer-category" class="hd-html-kicker">Game vui</span>
            <h2 id="hd-viewer-title">Trình xem tương tác HTML</h2>
          </div>
          <div class="hd-viewer-controls">
            <button type="button" id="hd-viewer-fullscreen" class="hd-viewer-btn">Toàn màn hình</button>
            <a id="hd-viewer-newtab" class="hd-viewer-btn" href="#" target="_blank" rel="noopener">Mở tab mới</a>
            <button type="button" id="hd-viewer-close" class="hd-viewer-btn hd-viewer-btn--close" aria-label="Đóng trình xem">Đóng ×</button>
          </div>
        </header>
        <div class="hd-viewer-stage">
          <iframe id="hd-viewer-frame" class="hd-viewer-frame" title="Nội dung tương tác HTML" src="about:blank"></iframe>
        </div>
      </div>
    `;
    document.body.appendChild(dialog);
    return dialog;
  }

  function createViewerController() {
    const dialog = ensureViewerDialog();
    const shell = dialog.querySelector('.hd-viewer-shell');
    const elTitle = dialog.querySelector('#hd-viewer-title');
    const elCat = dialog.querySelector('#hd-viewer-category');
    const btnFullscreen = dialog.querySelector('#hd-viewer-fullscreen');
    const linkNewTab = dialog.querySelector('#hd-viewer-newtab');
    const btnClose = dialog.querySelector('#hd-viewer-close');
    const iframe = dialog.querySelector('#hd-viewer-frame');

    let lastTrigger = null;
    let isClosing = false;
    let closeTimer = null;

    function syncFullscreenLabel() {
      if (!btnFullscreen) return;
      const isFs = Boolean(document.fullscreenElement) || dialog.classList.contains('is-expanded');
      btnFullscreen.textContent = isFs ? 'Thu gọn' : 'Toàn màn hình';
    }

    function cleanupViewer() {
      if (closeTimer) {
        window.clearTimeout(closeTimer);
        closeTimer = null;
      }
      isClosing = false;
      dialog.classList.remove('is-open', 'is-closing', 'is-expanded');
      if (iframe) iframe.src = 'about:blank';
      if (document.fullscreenElement && document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
      syncFullscreenLabel();
      if (lastTrigger && typeof lastTrigger.focus === 'function') {
        lastTrigger.focus();
      }
      lastTrigger = null;
    }

    function closeViewer() {
      if (!dialog.open || isClosing) return;
      if (getMotionTier() === 'full') {
        isClosing = true;
        dialog.classList.remove('is-open');
        dialog.classList.add('is-closing');
        closeTimer = window.setTimeout(() => {
          if (dialog.open) dialog.close();
          else cleanupViewer();
        }, 160);
      } else {
        dialog.close();
      }
    }

    function openViewer(item, triggerEl) {
      const safeFile = normalizeSafeFileUrl(item && item.file);
      if (!item || !safeFile) return;
      if (typeof window.MS_MAI_TRACK_ITEM === 'function') {
        window.MS_MAI_TRACK_ITEM(item.id, item.title);
      }
      if (closeTimer) {
        window.clearTimeout(closeTimer);
        closeTimer = null;
      }
      isClosing = false;
      lastTrigger = triggerEl || null;

      if (elTitle) elTitle.textContent = item.title || '';
      if (elCat) elCat.textContent = item.categoryLabel || '';
      if (linkNewTab) linkNewTab.href = safeFile;
      if (iframe) {
        iframe.title = item.title || 'Nội dung tương tác HTML';
        iframe.src = safeFile;
      }

      dialog.classList.remove('is-closing', 'is-open');
      if (!dialog.open) dialog.showModal();
      requestAnimationFrame(() => {
        dialog.classList.add('is-open');
      });
      syncFullscreenLabel();
      btnClose?.focus();
    }

    btnClose?.addEventListener('click', closeViewer);

    btnFullscreen?.addEventListener('click', async () => {
      try {
        if (document.fullscreenElement) {
          await document.exitFullscreen();
          dialog.classList.remove('is-expanded');
        } else if (shell && shell.requestFullscreen) {
          await shell.requestFullscreen();
        } else {
          dialog.classList.toggle('is-expanded');
        }
      } catch (_) {
        dialog.classList.toggle('is-expanded');
      }
      syncFullscreenLabel();
    });

    document.addEventListener('fullscreenchange', syncFullscreenLabel);

    // Click on backdrop closes modal cleanly
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) closeViewer();
    });

    // Escape key triggers native 'close' event -> stop iframe audio/timers
    dialog.addEventListener('close', cleanupViewer);

    return { openViewer, closeViewer };
  }

  async function fetchPublicHtmlLibrary() {
    try {
      const response = await fetch('/api/public/html-library', { cache: 'no-store' });
      if (!response.ok) return null;
      const data = await response.json();
      if (data && data.ok === true && Array.isArray(data.items)) {
        return {
          items: data.items,
          categories: Array.isArray(data.categories) ? data.categories : null
        };
      }
    } catch (_) {
      // Static/offline fallback: keep DEFAULT_HTML_LIBRARY_ITEMS
    }
    return null;
  }

  /* ========================================================================
     Mount Every [data-html-hub] Container
     ======================================================================== */
  function initHtmlHubs() {
    const hubs = document.querySelectorAll('[data-html-hub]');
    if (!hubs.length) return;

    const libraryPromise = fetchPublicHtmlLibrary();
    const viewer = createViewerController();
    const hubControllers = [];

    hubs.forEach((hub, hubIndex) => {
      const mode = hub.dataset.hubMode || 'home';
      const showSearch = mode === 'full';
      let activeFilter = 'all';
      let query = '';

      const searchId = `hd-hub-search-${hubIndex + 1}`;
      hub.classList.add('hd-html-hub');

      hub.innerHTML = `
        <div class="hd-hub-toolbar">
          <div class="hd-hub-filters" role="group" aria-label="Lọc tài liệu và trò chơi"></div>
          ${showSearch ? `
            <div class="hd-hub-search">
              <label class="hd-sr-only" for="${searchId}">Tìm kiếm tài liệu hoặc game</label>
              <svg class="hd-hub-search-icon" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/>
              </svg>
              <input id="${searchId}" type="search" placeholder="Tìm game vui hoặc tài liệu..." autocomplete="off">
            </div>
          ` : ''}
        </div>
        <div class="hd-hub-grid" data-hub-grid></div>
      `;

      const filtersContainer = hub.querySelector('.hd-hub-filters');
      const grid = hub.querySelector('[data-hub-grid]');
      const searchInput = hub.querySelector(`#${searchId}`);

      function getFilterList() {
        return [
          { key: 'all', label: 'Tất cả' },
          ...htmlLibraryCategories.map((cat) => ({ key: cat.id, label: cat.label }))
        ];
      }

      function syncFilterButtonsState() {
        const filterBtns = filtersContainer.querySelectorAll('.hd-hub-filter-btn');
        filterBtns.forEach((b) => {
          const active = b.dataset.filter === activeFilter;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });
      }

      function renderFilters() {
        const filters = getFilterList();
        const validKeys = new Set(filters.map((f) => f.key));
        if (!validKeys.has(activeFilter)) {
          activeFilter = 'all';
        }
        filtersContainer.innerHTML = filters
          .map((f) => {
            const count = htmlLibraryItems.filter((it) => matchesFilter(it, f.key)).length;
            const active = f.key === activeFilter;
            return `
              <button type="button" class="hd-hub-filter-btn${active ? ' is-active' : ''}" data-filter="${escapeHtml(f.key)}" aria-pressed="${active ? 'true' : 'false'}">
                <span>${escapeHtml(f.label)}</span>
                <span class="hd-hub-count">${count}</span>
              </button>
            `;
          })
          .join('');
      }

      function updateCounts() {
        const filterBtns = filtersContainer.querySelectorAll('.hd-hub-filter-btn');
        filterBtns.forEach((btn) => {
          const filterKey = btn.dataset.filter || 'all';
          const countEl = btn.querySelector('.hd-hub-count');
          if (countEl) {
            countEl.textContent = String(
              htmlLibraryItems.filter((it) => matchesFilter(it, filterKey)).length
            );
          }
        });
      }

      function renderGrid(animateEntry = false) {
        const filtered = htmlLibraryItems.filter(
          (item) => matchesFilter(item, activeFilter) && matchesQuery(item, query)
        );

        if (htmlLibraryItems.length === 0) {
          grid.innerHTML = `
            <div class="hd-hub-empty hd-card-enter">
              <p><strong>Kho Tài liệu &amp; Trò chơi hiện đang trống.</strong><br>Các tài liệu và trò chơi tương tác mới Cô Mai Huỳnh đăng tải sẽ hiển thị tự động ngay tại đây.</p>
            </div>
          `;
          return;
        }

        if (!filtered.length) {
          grid.innerHTML = `
            <div class="hd-hub-empty hd-card-enter">
              <p>Chưa tìm thấy mục phù hợp với từ khóa của bạn.</p>
              <button type="button" class="hd-hub-filter-btn is-active" data-reset-hub>Xem tất cả mục</button>
            </div>
          `;
          return;
        }

        grid.innerHTML = filtered.map((item, idx) => renderCard(item, idx, animateEntry)).join('');
        if (typeof window.hdObserveMotion === 'function') {
          window.hdObserveMotion(grid);
        }
      }

      filtersContainer.addEventListener('click', (event) => {
        const btn = event.target.closest('.hd-hub-filter-btn');
        if (!btn) return;
        activeFilter = btn.dataset.filter || 'all';
        syncFilterButtonsState();
        renderGrid(true);
      });

      searchInput?.addEventListener('input', () => {
        query = searchInput.value;
        renderGrid(true);
      });

      grid.addEventListener('click', (event) => {
        const resetBtn = event.target.closest('[data-reset-hub]');
        if (resetBtn) {
          activeFilter = 'all';
          query = '';
          if (searchInput) searchInput.value = '';
          syncFilterButtonsState();
          renderGrid(true);
          return;
        }

        const newTabLink = event.target.closest('[data-open-html-newtab]');
        if (newTabLink) {
          const targetId = newTabLink.dataset.openHtmlNewtab;
          const item = htmlLibraryItems.find((it) => it.id === targetId);
          if (item && typeof window.MS_MAI_TRACK_ITEM === 'function') {
            window.MS_MAI_TRACK_ITEM(item.id, item.title);
          }
          return;
        }

        const openBtn = event.target.closest('[data-open-html]');
        if (!openBtn) return;
        const targetId = openBtn.dataset.openHtml;
        const item = htmlLibraryItems.find((it) => it.id === targetId);
        if (item) viewer.openViewer(item, openBtn);
      });

      renderFilters();
      renderGrid(false);
      hubControllers.push({ renderFilters, updateCounts, renderGrid });
    });

    libraryPromise.then((payload) => {
      if (!payload) return;
      const baseCategories = normalizeCategories(payload.categories);
      const categoryMap = buildCategoryMap(baseCategories);
      const merged = mergeLibraryItems(payload.items, categoryMap);
      const nextCategories = normalizeCategories(payload.categories, merged);

      const itemsChanged = JSON.stringify(merged) !== JSON.stringify(htmlLibraryItems);
      const categoriesChanged =
        JSON.stringify(nextCategories) !== JSON.stringify(htmlLibraryCategories);

      htmlLibraryItems = merged;
      htmlLibraryCategories = nextCategories;
      window.HTML_LIBRARY_ITEMS = htmlLibraryItems;
      window.HTML_LIBRARY_CATEGORIES = htmlLibraryCategories;

      if (!itemsChanged && !categoriesChanged) return;

      hubControllers.forEach(({ renderFilters, updateCounts, renderGrid }) => {
        if (categoriesChanged) {
          renderFilters();
        } else {
          updateCounts();
        }
        renderGrid(itemsChanged);
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initHtmlHubs);
  } else {
    initHtmlHubs();
  }
})();
