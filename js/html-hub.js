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
  let reactionCountsMap = Object.create(null);
  let myReactionsMap = Object.create(null);

  const REACTIONS = [
    { key: 'like', icon: '/assets/reactions/thich.svg', label: 'Thích' },
    { key: 'love', icon: '/assets/reactions/yeu-thich.svg', label: 'Yêu thích' },
    { key: 'haha', icon: '/assets/reactions/haha.svg', label: 'Haha' },
    { key: 'wow', icon: '/assets/reactions/wow.svg', label: 'Wow' },
    { key: 'sad', icon: '/assets/reactions/buon.svg', label: 'Buồn' },
    { key: 'angry', icon: '/assets/reactions/phan-no.svg', label: 'Phẫn nộ' },
    { key: 'dislike', icon: '/assets/reactions/khong-thich.svg', label: 'Không thích' }
  ];
  function renderReactionIcon(r, size = 20) {
    const src = r && r.icon ? r.icon : '/assets/reactions/thich.svg';
    const alt = r && r.label ? r.label : '';
    return `<img class="hd-react-icon" src="${src}" alt="${escapeHtml(alt)}" width="${size}" height="${size}" decoding="async">`;
  }
  const REACTION_MAP = new Map(REACTIONS.map((r) => [r.key, r]));
  const REACTOR_STORAGE_KEY = 'ms_mai_reactor_id_v1';

  function getStoredSessionToken() {
    const storages = [];
    try {
      if (window.sessionStorage) storages.push(window.sessionStorage);
    } catch (_) {}
    try {
      if (window.localStorage) storages.push(window.localStorage);
    } catch (_) {}
    for (const store of storages) {
      try {
        const raw = store.getItem('ms_mai_session_v2');
        if (!raw) continue;
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed.sessionToken === 'string' && parsed.sessionToken.trim()) {
          return parsed.sessionToken.trim();
        }
      } catch (_) {}
    }
    return '';
  }

  function getReactorId(createIfMissing = false) {
    try {
      const existing = window.localStorage ? window.localStorage.getItem(REACTOR_STORAGE_KEY) : '';
      if (existing && /^[a-zA-Z0-9_-]{8,64}$/.test(existing)) return existing;
      if (createIfMissing && window.localStorage) {
        const nextId = `r_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
        window.localStorage.setItem(REACTOR_STORAGE_KEY, nextId);
        return nextId;
      }
    } catch (_) {}
    return '';
  }

  function emptyReactionCounts() {
    const counts = { total: 0 };
    for (const r of REACTIONS) counts[r.key] = 0;
    return counts;
  }

  function getItemReactionCounts(itemId) {
    const raw = reactionCountsMap[itemId];
    const counts = emptyReactionCounts();
    if (!raw || typeof raw !== 'object') return counts;
    let sum = 0;
    for (const r of REACTIONS) {
      const n = Math.max(0, Number(raw[r.key] || 0) | 0);
      counts[r.key] = n;
      sum += n;
    }
    counts.total = sum;
    return counts;
  }

  function renderReactionBarHtml(itemId, { compact = false } = {}) {
    const safeId = escapeHtml(itemId);
    const mineKey = myReactionsMap[itemId] || '';
    const activeDef = mineKey ? REACTION_MAP.get(mineKey) : null;
    const counts = getItemReactionCounts(itemId);

    const activeTop = REACTIONS.filter((r) => counts[r.key] > 0)
      .sort((a, b) => counts[b.key] - counts[a.key])
      .slice(0, 3);

    const summaryTitle = REACTIONS.filter((r) => counts[r.key] > 0)
      .map((r) => `${r.label}: ${counts[r.key]}`)
      .join(' · ');

    const btnStateCls = activeDef ? ` is-reacted is-react-${activeDef.key}` : '';
    const mainIconHtml = renderReactionIcon(activeDef || REACTIONS[0], 18);
    const mainLabel = activeDef ? activeDef.label : 'Thích';

    return `
      <div class="hd-react-bar${compact ? ' is-compact' : ''}" data-react-bar="${safeId}">
        <div class="hd-react-wrap">
          <div class="hd-react-pill-group">
            <button
              type="button"
              class="hd-react-main-btn${btnStateCls}"
              data-react-toggle="${safeId}"
              aria-pressed="${activeDef ? 'true' : 'false'}"
              title="${activeDef ? `Bỏ cảm xúc (${escapeHtml(mainLabel)})` : 'Thích bài này'}"
            >
              <span class="hd-react-btn-emoji" aria-hidden="true">${mainIconHtml}</span>
              <span class="hd-react-btn-text">${escapeHtml(mainLabel)}</span>
            </button>
            <button
              type="button"
              class="hd-react-more-btn${btnStateCls}"
              data-react-open-picker="${safeId}"
              aria-label="Chọn biểu tượng cảm xúc"
              title="Chọn biểu tượng cảm xúc"
            >
              <span aria-hidden="true">▾</span>
            </button>
          </div>
          <div class="hd-react-dock" role="menu" aria-label="Biểu tượng cảm xúc">
            ${REACTIONS.map((r) => {
              const isMine = mineKey === r.key;
              return `
                <button
                  type="button"
                  role="menuitem"
                  class="hd-react-emoji-btn${isMine ? ' is-active' : ''}"
                  data-react-pick="${r.key}"
                  data-react-item="${safeId}"
                  data-label="${escapeHtml(r.label)}"
                  aria-label="${escapeHtml(r.label)}"
                  aria-pressed="${isMine ? 'true' : 'false'}"
                >
                  <span aria-hidden="true">${renderReactionIcon(r, 28)}</span>
                </button>
              `;
            }).join('')}
          </div>
        </div>
        ${
          counts.total > 0
            ? `
              <div class="hd-react-summary" data-react-summary="${safeId}" title="${escapeHtml(summaryTitle)}">
                <span class="hd-react-stack" aria-hidden="true">
                  ${activeTop.map((r) => `<span class="hd-react-stack-dot">${renderReactionIcon(r, 20)}</span>`).join('')}
                </span>
                <span class="hd-react-total">${counts.total}</span>
              </div>
            `
            : `<div class="hd-react-summary is-empty" data-react-summary="${safeId}"></div>`
        }
      </div>
    `;
  }

  function closeAllReactionPickers(exceptWrap = null) {
    document.querySelectorAll('.hd-react-wrap.is-picker-open').forEach((wrap) => {
      if (wrap !== exceptWrap) wrap.classList.remove('is-picker-open');
    });
  }

  function refreshReactionNodes(itemId, pop = false) {
    if (!itemId) return;
    document.querySelectorAll('[data-react-bar]').forEach((el) => {
      if (el.getAttribute('data-react-bar') !== itemId) return;
      const isCompact = el.classList.contains('is-compact');
      const tmp = document.createElement('div');
      tmp.innerHTML = renderReactionBarHtml(itemId, { compact: isCompact });
      const nextEl = tmp.firstElementChild;
      if (nextEl) {
        if (pop) nextEl.classList.add('is-pop');
        el.replaceWith(nextEl);
      }
    });
  }

  async function applyReaction(itemId, rawNextReaction) {
    if (!itemId) return;
    const prevMine = myReactionsMap[itemId] || '';
    const nextMine = rawNextReaction === prevMine ? '' : rawNextReaction || '';
    const counts = getItemReactionCounts(itemId);
    if (prevMine && counts[prevMine] > 0) counts[prevMine] -= 1;
    if (nextMine && REACTION_MAP.has(nextMine)) counts[nextMine] = (counts[nextMine] || 0) + 1;
    counts.total = REACTIONS.reduce((acc, r) => acc + (counts[r.key] || 0), 0);

    reactionCountsMap[itemId] = counts;
    if (nextMine) myReactionsMap[itemId] = nextMine;
    else delete myReactionsMap[itemId];

    closeAllReactionPickers();
    refreshReactionNodes(itemId, true);

    try {
      const headers = { 'Content-Type': 'application/json' };
      const token = getStoredSessionToken();
      if (token) headers.Authorization = `Bearer ${token}`;
      const response = await fetch('/api/public/reactions', {
        method: 'POST',
        headers,
        credentials: 'same-origin',
        body: JSON.stringify({
          itemId,
          reaction: rawNextReaction === prevMine ? '' : rawNextReaction || '',
          reactorId: getReactorId(true)
        })
      });
      if (!response.ok) return;
      const payload = await response.json();
      if (payload && payload.ok === true && payload.counts) {
        reactionCountsMap[itemId] = payload.counts;
        if (payload.myReaction) myReactionsMap[itemId] = payload.myReaction;
        else delete myReactionsMap[itemId];
        refreshReactionNodes(itemId, false);
      }
    } catch (_) {
      // Keep optimistic UI state cleanly
    }
  }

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

  function cleanLegacyHtmlLabel(label) {
    const s = String(label || '').trim();
    if (/^game\s+vui\s+html5?$/i.test(s)) return 'Game vui';
    if (/^tài\s+liệu\s+html5?$/i.test(s)) return 'Tài liệu';
    return s;
  }

  function cleanLegacyHtmlTag(tag) {
    const s = String(tag || '').trim();
    if (/^html5?\s+tương\s+tác$/i.test(s)) return 'Tương tác';
    return s;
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
        const label = cleanLegacyHtmlLabel(raw.label) || defaultCategoryLabel(id);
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
        const label = cleanLegacyHtmlLabel(item.categoryLabel) || defaultCategoryLabel(item.category);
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
      cleanLegacyHtmlLabel(raw.categoryLabel) ||
      cleanLegacyHtmlLabel(resolvedFromCategories) ||
      (category === 'game' ? 'Game vui' : 'Tài liệu');
    const title = String(raw.title || '').trim() || 'Tài liệu';
    const summary = String(raw.summary || '').trim();
    const cover = normalizeSafeCover(raw.cover, category);
    const fileName = String(raw.fileName || '').trim();
    const fileSize = String(raw.fileSize || '').trim();
    const tags = Array.isArray(raw.tags)
      ? raw.tags.map((t) => cleanLegacyHtmlTag(t)).filter(Boolean).slice(0, 8)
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

  const VIEW_MODE_STORAGE_KEY = 'msmai_hub_view_mode';

  function getSavedViewMode() {
    try {
      const saved = window.localStorage ? window.localStorage.getItem(VIEW_MODE_STORAGE_KEY) : '';
      return saved === 'list' ? 'list' : 'grid';
    } catch (_) {
      return 'grid';
    }
  }

  function saveViewMode(mode) {
    try {
      if (window.localStorage) {
        window.localStorage.setItem(VIEW_MODE_STORAGE_KEY, mode === 'list' ? 'list' : 'grid');
      }
    } catch (_) {}
  }

  function getTagToneClass(tag, idx) {
    const norm = normalizeText(tag);
    if (norm.includes('mien phi') || norm.includes('free')) return 'hd-tag-free';
    if (
      norm.includes('tuong tac') ||
      norm.includes('interactive') ||
      norm.includes('game') ||
      norm.includes('tro choi')
    ) {
      return 'hd-tag-interactive';
    }
    return idx % 2 === 0 ? 'hd-tag-interactive' : 'hd-tag-free';
  }

  function renderCard(item, index = 0, animateEntry = false) {
    const tone = ALLOWED_TONES.has(item.tone) ? item.tone : 'cobalt';
    const safeCover = normalizeSafeCover(item.cover, item.category);
    const safeFile = normalizeSafeFileUrl(item.file);
    const isLive = item.status === 'live' && Boolean(safeFile);
    const tier = getMotionTier();
    const enterClass = animateEntry ? ' hd-card-enter' : '';
    const enterStyle = animateEntry
      ? ` style="animation-delay:${tier === 'full' ? Math.min(index, 6) * 40 : 0}ms"`
      : '';

    if (isLive) {
      const actionLabel = item.category === 'game' ? 'Chơi ngay' : 'Xem ngay';
      const statusText = item.category === 'game' ? 'Chơi trực tiếp' : 'Mở xem';
      const tags = (Array.isArray(item.tags) ? item.tags : []).slice(0, 2);
      const tagsHtml = tags.length
        ? `<div class="hd-html-tags">${tags
            .map((t, idx) => `<span class="hd-tag-pill ${getTagToneClass(t, idx)}">${escapeHtml(t)}</span>`)
            .join('')}</div>`
        : '';

      return `
        <article class="hd-html-card hd-html-card--live hd-html-card--${escapeHtml(tone)}${enterClass}"${enterStyle}>
          <div class="hd-html-card-media">
            <img src="${escapeHtml(safeCover)}" alt="${escapeHtml(item.title)}" width="600" height="450" loading="lazy">
            <span class="hd-html-status-pill hd-html-status-pill--live">
              <span class="hd-live-dot" aria-hidden="true"></span>
              <span class="hd-live-text">${escapeHtml(statusText)}</span>
            </span>
          </div>
          <div class="hd-html-card-body">
            <div class="hd-html-card-main">
              <span class="hd-html-kicker">${escapeHtml(item.categoryLabel)}</span>
              <h3>${escapeHtml(item.title)}</h3>
            </div>
            <div class="hd-html-card-side">
              ${tagsHtml}
              <div class="hd-html-actions">
                <button type="button" class="hd-html-action-btn" data-open-html="${escapeHtml(item.id)}">${escapeHtml(actionLabel)}</button>
                <a class="hd-html-newtab-btn" href="${escapeHtml(safeFile)}" target="_blank" rel="noopener" data-open-html-newtab="${escapeHtml(item.id)}" aria-label="Mở tab mới: ${escapeHtml(item.title)}" title="Mở tab mới">
                  <svg class="hd-newtab-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                    <polyline points="15 3 21 3 21 9"/>
                    <line x1="10" y1="14" x2="21" y2="3"/>
                  </svg>
                  <span class="hd-newtab-label">Mở tab mới</span>
                </a>
                ${renderReactionBarHtml(item.id, { compact: true })}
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
            </div>
          </div>
        </div>
        <div class="hd-html-card-body">
          <div class="hd-html-card-main">
            <span class="hd-html-kicker">${escapeHtml(item.categoryLabel)}</span>
            <h3>${escapeHtml(item.title)}</h3>
          </div>
          <div class="hd-html-card-side">
            <span class="hd-soon-badge">Sắp ra mắt</span>
            <div class="hd-html-soon-note">Cô Mai Huỳnh đang biên soạn — sẽ sớm mở tại đây.</div>
          </div>
        </div>
      </article>
    `;
  }

  /* ========================================================================
     Live Interactive HTML Viewer Modal (<dialog id="hd-html-viewer">)
     ======================================================================== */
  const VIEWER_FULLSCREEN_HTML = `
    <span class="hd-viewer-btn-icon hd-viewer-icon-expand" aria-hidden="true">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M8 3H5a2 2 0 0 0-2 2v3"/>
        <path d="M21 8V5a2 2 0 0 0-2-2h-3"/>
        <path d="M3 16v3a2 2 0 0 0 2 2h3"/>
        <path d="M16 21h3a2 2 0 0 0 2-2v-3"/>
      </svg>
    </span>
    <span class="hd-viewer-btn-icon hd-viewer-icon-compress" aria-hidden="true">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M8 3v3a2 2 0 0 1-2 2H3"/>
        <path d="M21 8h-3a2 2 0 0 1-2-2V3"/>
        <path d="M3 16h3a2 2 0 0 1 2 2v3"/>
        <path d="M16 21v-3a2 2 0 0 1 2-2h3"/>
      </svg>
    </span>
    <span class="hd-viewer-btn-label">Toàn màn hình</span>
  `;

  const VIEWER_NEWTAB_HTML = `
    <span class="hd-viewer-btn-icon" aria-hidden="true">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
        <polyline points="15 3 21 3 21 9"/>
        <line x1="10" y1="14" x2="21" y2="3"/>
      </svg>
    </span>
    <span class="hd-viewer-btn-label">Mở tab mới</span>
  `;

  const VIEWER_CLOSE_HTML = `
    <span class="hd-viewer-btn-icon" aria-hidden="true">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <line x1="18" y1="6" x2="6" y2="18"/>
        <line x1="6" y1="6" x2="18" y2="18"/>
      </svg>
    </span>
    <span class="hd-viewer-btn-label">Đóng ×</span>
  `;

  function hydrateViewerControls(dialog) {
    const controls = dialog.querySelector('.hd-viewer-controls');
    if (controls && !controls.querySelector('#hd-viewer-react-slot')) {
      const slot = document.createElement('div');
      slot.id = 'hd-viewer-react-slot';
      slot.className = 'hd-viewer-react-slot';
      controls.insertBefore(slot, controls.firstChild);
    }

    const btnFullscreen = dialog.querySelector('#hd-viewer-fullscreen');
    if (btnFullscreen) {
      if (!btnFullscreen.querySelector('.hd-viewer-icon-expand') || !btnFullscreen.querySelector('.hd-viewer-icon-compress') || !btnFullscreen.querySelector('.hd-viewer-btn-label')) {
        btnFullscreen.innerHTML = VIEWER_FULLSCREEN_HTML;
      }
      if (!btnFullscreen.hasAttribute('aria-label')) btnFullscreen.setAttribute('aria-label', 'Toàn màn hình');
      if (!btnFullscreen.hasAttribute('title')) btnFullscreen.setAttribute('title', 'Toàn màn hình');
      if (!btnFullscreen.hasAttribute('aria-pressed')) btnFullscreen.setAttribute('aria-pressed', 'false');
    }

    const linkNewTab = dialog.querySelector('#hd-viewer-newtab');
    if (linkNewTab) {
      if (!linkNewTab.querySelector('.hd-viewer-btn-icon') || !linkNewTab.querySelector('.hd-viewer-btn-label')) {
        linkNewTab.innerHTML = VIEWER_NEWTAB_HTML;
      }
      if (!linkNewTab.hasAttribute('aria-label')) linkNewTab.setAttribute('aria-label', 'Mở tab mới');
      if (!linkNewTab.hasAttribute('title')) linkNewTab.setAttribute('title', 'Mở tab mới');
    }

    const btnClose = dialog.querySelector('#hd-viewer-close');
    if (btnClose) {
      if (!btnClose.querySelector('.hd-viewer-btn-icon') || !btnClose.querySelector('.hd-viewer-btn-label')) {
        btnClose.innerHTML = VIEWER_CLOSE_HTML;
      }
      if (!btnClose.hasAttribute('aria-label')) btnClose.setAttribute('aria-label', 'Đóng trình xem');
      if (!btnClose.hasAttribute('title')) btnClose.setAttribute('title', 'Đóng');
    }
  }

  function ensureViewerDialog() {
    let dialog = document.getElementById('hd-html-viewer');
    if (dialog) {
      hydrateViewerControls(dialog);
      return dialog;
    }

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
            <div id="hd-viewer-react-slot" class="hd-viewer-react-slot"></div>
            <button type="button" id="hd-viewer-fullscreen" class="hd-viewer-btn" aria-label="Toàn màn hình" title="Toàn màn hình" aria-pressed="false">${VIEWER_FULLSCREEN_HTML}</button>
            <a id="hd-viewer-newtab" class="hd-viewer-btn" href="#" target="_blank" rel="noopener" aria-label="Mở tab mới" title="Mở tab mới">${VIEWER_NEWTAB_HTML}</a>
            <button type="button" id="hd-viewer-close" class="hd-viewer-btn hd-viewer-btn--close" aria-label="Đóng trình xem" title="Đóng">${VIEWER_CLOSE_HTML}</button>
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
      const nextText = isFs ? 'Thu gọn' : 'Toàn màn hình';
      const label = btnFullscreen.querySelector('.hd-viewer-btn-label');
      if (label) label.textContent = nextText;
      btnFullscreen.classList.toggle('is-fs', isFs);
      btnFullscreen.setAttribute('aria-label', nextText);
      btnFullscreen.setAttribute('title', nextText);
      btnFullscreen.setAttribute('aria-pressed', isFs ? 'true' : 'false');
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
      const reactSlot = dialog.querySelector('#hd-viewer-react-slot');
      if (reactSlot) {
        reactSlot.innerHTML = renderReactionBarHtml(item.id, { compact: true });
      }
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

    // Click on backdrop closes modal cleanly; reaction clicks inside modal update state
    dialog.addEventListener('click', (event) => {
      if (handleReactionEvent(event)) return;
      if (event.target === dialog) closeViewer();
    });

    // Escape key triggers native 'close' event -> stop iframe audio/timers
    dialog.addEventListener('close', cleanupViewer);

    return { openViewer, closeViewer };
  }

  function handleReactionEvent(event) {
    const pickBtn = event.target.closest('[data-react-pick]');
    if (pickBtn) {
      event.preventDefault();
      event.stopPropagation();
      const itemId = pickBtn.getAttribute('data-react-item') || '';
      const rx = pickBtn.getAttribute('data-react-pick') || '';
      if (itemId && rx) applyReaction(itemId, rx);
      return true;
    }

    const openPickerBtn = event.target.closest('[data-react-open-picker]');
    if (openPickerBtn) {
      event.preventDefault();
      event.stopPropagation();
      const wrap = openPickerBtn.closest('.hd-react-wrap');
      if (wrap) {
        const willOpen = !wrap.classList.contains('is-picker-open');
        closeAllReactionPickers(wrap);
        wrap.classList.toggle('is-picker-open', willOpen);
      }
      return true;
    }

    const toggleBtn = event.target.closest('[data-react-toggle]');
    if (toggleBtn) {
      event.preventDefault();
      event.stopPropagation();
      const itemId = toggleBtn.getAttribute('data-react-toggle') || '';
      if (itemId) {
        const mine = myReactionsMap[itemId] || '';
        applyReaction(itemId, mine ? '' : 'like');
      }
      return true;
    }
    return false;
  }

  async function fetchPublicHtmlLibrary() {
    try {
      const existingCid = getReactorId(false);
      const qs = existingCid ? `?reactorId=${encodeURIComponent(existingCid)}` : '';
      const headers = {};
      const token = getStoredSessionToken();
      if (token) headers.Authorization = `Bearer ${token}`;
      const response = await fetch(`/api/public/html-library${qs}`, {
        cache: 'no-store',
        headers,
        credentials: 'same-origin'
      });
      if (!response.ok) return null;
      const data = await response.json();
      if (data && data.ok === true && Array.isArray(data.items)) {
        return {
          items: data.items,
          categories: Array.isArray(data.categories) ? data.categories : null,
          reactions: data.reactions && typeof data.reactions === 'object' ? data.reactions : {},
          myReactions: data.myReactions && typeof data.myReactions === 'object' ? data.myReactions : {}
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

    function syncOpenCatMenuViewport() {
      const openMenus = document.querySelectorAll('.hd-cat-picker.is-open .hd-cat-menu');
      if (!openMenus.length) return;
      const isMobile = window.matchMedia && window.matchMedia('(max-width: 767px)').matches;
      openMenus.forEach((menu) => {
        if (!isMobile) {
          menu.style.top = '';
          menu.style.maxHeight = '';
          return;
        }
        const vv = window.visualViewport;
        const vh = vv && vv.height ? vv.height : window.innerHeight;
        const offsetTop = vv && typeof vv.offsetTop === 'number' ? vv.offsetTop : 0;
        const topPx = Math.max(12, Math.round(offsetTop + 12));
        const maxPx = Math.max(180, Math.round(Math.min(vh - 24, window.innerHeight * 0.72)));
        menu.style.top = `${topPx}px`;
        menu.style.maxHeight = `${maxPx}px`;
      });
    }

    if (window.visualViewport && !window.__msmaiCatVvBound) {
      window.__msmaiCatVvBound = true;
      window.visualViewport.addEventListener('resize', syncOpenCatMenuViewport);
      window.visualViewport.addEventListener('scroll', syncOpenCatMenuViewport);
      window.addEventListener('resize', syncOpenCatMenuViewport);
    }

    function closeAllCategoryPickers(exceptPicker = null) {
      document.querySelectorAll('.hd-cat-picker.is-open').forEach((p) => {
        if (p === exceptPicker) return;
        p.classList.remove('is-open');
        const m = p.querySelector('.hd-cat-menu');
        if (m) {
          m.style.top = '';
          m.style.maxHeight = '';
        }
        const ownerHub = p.closest('[data-html-hub]');
        if (ownerHub) {
          ownerHub
            .querySelectorAll('[data-cat-picker-toggle], [data-cat-picker-mobile-toggle]')
            .forEach((t) => t.setAttribute('aria-expanded', 'false'));
        } else {
          const t = p.querySelector('[data-cat-picker-toggle]');
          if (t) t.setAttribute('aria-expanded', 'false');
        }
      });
    }

    hubs.forEach((hub, hubIndex) => {
      const mode = hub.dataset.hubMode || 'home';
      const showSearch = mode === 'full';
      const pageSize = mode === 'full' ? 12 : 8;
      let activeFilter = 'all';
      let query = '';
      let visibleCount = pageSize;
      let viewMode = getSavedViewMode();

      const searchId = `hd-hub-search-${hubIndex + 1}`;
      hub.classList.add('hd-html-hub');

      hub.innerHTML = `
        <div class="hd-hub-toolbar">
          <div class="hd-hub-toolbar-top">
            ${showSearch ? `
              <form class="hd-hub-search" role="search">
                <label class="hd-sr-only" for="${searchId}">Tìm kiếm tài liệu hoặc game</label>
                <svg class="hd-hub-search-icon" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/>
                </svg>
                <input id="${searchId}" type="search" placeholder="Tìm game vui hoặc tài liệu..." autocomplete="off">
                <button type="submit" class="hd-hub-search-btn">
                  <span class="hd-search-btn-desktop">Tìm kiếm</span>
                  <span class="hd-search-btn-mobile">Tìm</span>
                </button>
              </form>
            ` : ''}
            <div class="hd-hub-top-controls">
              <div class="hd-hub-topic-slot" data-topic-slot></div>
              <div class="hd-hub-view-toggle" role="group" aria-label="Chế độ hiển thị">
                <button type="button" class="hd-hub-view-btn${viewMode === 'grid' ? ' is-active' : ''}" data-hub-view="grid" aria-pressed="${viewMode === 'grid' ? 'true' : 'false'}" aria-label="Xem dạng lưới" title="Xem dạng lưới">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <rect x="3" y="3" width="7" height="7" rx="1.5"/>
                    <rect x="14" y="3" width="7" height="7" rx="1.5"/>
                    <rect x="3" y="14" width="7" height="7" rx="1.5"/>
                    <rect x="14" y="14" width="7" height="7" rx="1.5"/>
                  </svg>
                </button>
                <button type="button" class="hd-hub-view-btn${viewMode === 'list' ? ' is-active' : ''}" data-hub-view="list" aria-pressed="${viewMode === 'list' ? 'true' : 'false'}" aria-label="Xem dạng danh sách" title="Xem dạng danh sách">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <line x1="8" y1="6" x2="21" y2="6"/>
                    <line x1="8" y1="12" x2="21" y2="12"/>
                    <line x1="8" y1="18" x2="21" y2="18"/>
                    <circle cx="4" cy="6" r="1.2" fill="currentColor" stroke="none"/>
                    <circle cx="4" cy="12" r="1.2" fill="currentColor" stroke="none"/>
                    <circle cx="4" cy="18" r="1.2" fill="currentColor" stroke="none"/>
                  </svg>
                </button>
              </div>
            </div>
          </div>
          <div class="hd-hub-cat-row">
            <div class="hd-hub-filters" role="group" aria-label="Lọc tài liệu và trò chơi"></div>
            <p class="hd-hub-result-meta" data-hub-meta aria-live="polite"></p>
          </div>
        </div>
        <div class="hd-hub-grid is-view-${viewMode}" data-hub-grid></div>
        <div class="hd-hub-load-more-wrap" data-hub-more-wrap hidden></div>
      `;

      const topicSlot = hub.querySelector('[data-topic-slot]');
      const filtersContainer = hub.querySelector('.hd-hub-filters');
      const resultMetaEl = hub.querySelector('[data-hub-meta]');
      const grid = hub.querySelector('[data-hub-grid]');
      const moreWrap = hub.querySelector('[data-hub-more-wrap]');
      const searchForm = hub.querySelector('.hd-hub-search');
      const searchInput = hub.querySelector(`#${searchId}`);
      const viewToggle = hub.querySelector('.hd-hub-view-toggle');

      const QUICK_PILL_LIMIT = 5;
      const compareAlphaVi = (a, b) =>
        a.label.localeCompare(b.label, 'vi', { sensitivity: 'base', numeric: true });
      const compareByCountDesc = (a, b) => b.count - a.count || compareAlphaVi(a, b);
      const FOLDER_ICON_SVG =
        '<svg class="hd-cat-trigger-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>';

      function syncViewMode(nextMode) {
        viewMode = nextMode === 'list' ? 'list' : 'grid';
        grid.classList.toggle('is-view-grid', viewMode === 'grid');
        grid.classList.toggle('is-view-list', viewMode === 'list');
        if (viewToggle) {
          viewToggle.querySelectorAll('[data-hub-view]').forEach((btn) => {
            const active = btn.dataset.hubView === viewMode;
            btn.classList.toggle('is-active', active);
            btn.setAttribute('aria-pressed', String(active));
          });
        }
      }

      function getVisibleCategoriesWithCounts() {
        const allCats = htmlLibraryCategories.map((cat) => ({
          key: cat.id,
          label: cat.label,
          count: htmlLibraryItems.filter((it) => matchesFilter(it, cat.id)).length
        }));
        const filtered =
          htmlLibraryItems.length === 0
            ? allCats
            : allCats.filter((c) => c.count > 0 || c.key === activeFilter);
        return filtered.sort(compareAlphaVi);
      }

      function getFilteredItems() {
        return htmlLibraryItems.filter(
          (item) => matchesFilter(item, activeFilter) && matchesQuery(item, query)
        );
      }

      function updateResultMeta(filteredCount) {
        if (!resultMetaEl) return;
        if (htmlLibraryItems.length === 0) {
          resultMetaEl.textContent = '';
          return;
        }
        const catObj = htmlLibraryCategories.find((c) => c.id === activeFilter);
        const filterLabel = activeFilter === 'all' ? 'Tất cả' : (catObj ? catObj.label : activeFilter);
        const trimmedQuery = query.trim();
        if (trimmedQuery) {
          resultMetaEl.textContent =
            activeFilter === 'all'
              ? `${filteredCount} tài liệu · "${trimmedQuery}"`
              : `${filteredCount} tài liệu · ${filterLabel} · "${trimmedQuery}"`;
        } else {
          resultMetaEl.textContent = `${filteredCount} tài liệu · ${filterLabel}`;
        }
      }

      function filterDropdownOptions(rawQuery) {
        const q = normalizeText(rawQuery).trim();
        const listEl = topicSlot.querySelector('.hd-cat-list');
        if (!listEl) return;
        let visibleCountOpt = 0;
        listEl.querySelectorAll('.hd-cat-option').forEach((opt) => {
          const hay = normalizeText(opt.getAttribute('data-cat-label') || opt.textContent || '');
          const match = !q || hay.includes(q);
          opt.hidden = !match;
          if (match) visibleCountOpt += 1;
        });
        const emptyMsg = listEl.querySelector('.hd-cat-empty');
        if (emptyMsg) emptyMsg.hidden = visibleCountOpt > 0;
      }

      function toggleTopicPicker(event) {
        event.stopPropagation();
        const picker = topicSlot.querySelector('.hd-cat-picker');
        if (!picker) return;
        const willOpen = !picker.classList.contains('is-open');
        closeAllCategoryPickers(willOpen ? picker : null);
        picker.classList.toggle('is-open', willOpen);
        hub
          .querySelectorAll('[data-cat-picker-toggle], [data-cat-picker-mobile-toggle]')
          .forEach((t) => t.setAttribute('aria-expanded', String(willOpen)));
        if (willOpen) {
          syncOpenCatMenuViewport();
          const catSearch = picker.querySelector('.hd-cat-search-input');
          if (catSearch) {
            catSearch.value = '';
            filterDropdownOptions('');
            const isDesktop = !window.matchMedia || window.matchMedia('(min-width: 768px)').matches;
            if (isDesktop) {
              setTimeout(() => catSearch.focus(), 20);
            }
          }
        } else {
          const m = picker.querySelector('.hd-cat-menu');
          if (m) {
            m.style.top = '';
            m.style.maxHeight = '';
          }
        }
      }

      function renderFilters() {
        const visibleCats = getVisibleCategoriesWithCounts();
        const validKeys = new Set(['all', ...visibleCats.map((c) => c.key)]);
        if (!validKeys.has(activeFilter)) {
          activeFilter = 'all';
        }
        const totalCount = htmlLibraryItems.length;
        const quickCats = visibleCats.slice().sort(compareByCountDesc).slice(0, QUICK_PILL_LIMIT);
        const quickSet = new Set(quickCats.map((c) => c.key));
        const activeCatObj = visibleCats.find((c) => c.key === activeFilter) || null;
        const triggerIsActive = Boolean(activeCatObj && !quickSet.has(activeCatObj.key));

        if (visibleCats.length === 0) {
          topicSlot.innerHTML = '';
          filtersContainer.innerHTML = `
            <button type="button" class="hd-hub-filter-btn${activeFilter === 'all' ? ' is-active' : ''}" data-filter="all" aria-pressed="${activeFilter === 'all' ? 'true' : 'false'}">
              <span>Tất cả</span>
              <span class="hd-hub-count">${totalCount}</span>
            </button>
          `;
          return;
        }

        const desktopLabel = triggerIsActive
          ? activeCatObj.label
          : `Tất cả chủ đề (${visibleCats.length})`;
        const mobileLabel = triggerIsActive
          ? activeCatObj.label
          : `Chủ đề (${visibleCats.length})`;
        const triggerCountBadge = triggerIsActive
          ? `<span class="hd-hub-count">${activeCatObj.count}</span>`
          : '';

        const dropdownItems = [
          { key: 'all', label: 'Tất cả chủ đề', count: totalCount },
          ...visibleCats
        ];

        topicSlot.innerHTML = `
          <div class="hd-cat-picker">
            <button
              type="button"
              class="hd-cat-trigger hd-hub-topic-trigger${triggerIsActive ? ' is-active' : ''}"
              data-cat-picker-toggle
              aria-haspopup="listbox"
              aria-expanded="false"
            >
              ${FOLDER_ICON_SVG}
              <span class="hd-cat-trigger-label">
                <span class="hd-cat-trigger-desktop">${escapeHtml(desktopLabel)}</span>
                <span class="hd-cat-trigger-mobile">${escapeHtml(mobileLabel)}</span>
              </span>
              ${triggerCountBadge}
              <span class="hd-cat-trigger-caret" aria-hidden="true">▾</span>
            </button>
            <div class="hd-cat-menu" role="dialog" aria-label="Chọn chủ đề">
              <div class="hd-cat-search-wrap">
                <input
                  type="search"
                  class="hd-cat-search-input"
                  placeholder="Tìm chủ đề (VD: IELTS, MATH, MOVERS)..."
                  aria-label="Tìm nhanh chủ đề"
                  autocomplete="off"
                />
              </div>
              <div class="hd-cat-list" role="listbox">
                ${dropdownItems
                  .map((c) => {
                    const active = c.key === activeFilter;
                    return `
                      <button
                        type="button"
                        role="option"
                        class="hd-cat-option${active ? ' is-active' : ''}"
                        data-filter="${escapeHtml(c.key)}"
                        data-cat-label="${escapeHtml(c.label)}"
                        aria-selected="${active ? 'true' : 'false'}"
                      >
                        <span class="hd-cat-opt-text">${escapeHtml(c.label)}</span>
                        <span class="hd-hub-count">${c.count}</span>
                      </button>
                    `;
                  })
                  .join('')}
                <p class="hd-cat-empty" hidden>Không tìm thấy chủ đề phù hợp.</p>
              </div>
            </div>
          </div>
        `;

        filtersContainer.innerHTML = `
          <button
            type="button"
            class="hd-cat-trigger hd-hub-topic-trigger hd-hub-topic-trigger--mobile${triggerIsActive ? ' is-active' : ''}"
            data-cat-picker-mobile-toggle
            aria-haspopup="listbox"
            aria-expanded="false"
          >
            ${FOLDER_ICON_SVG}
            <span class="hd-cat-trigger-label">${escapeHtml(mobileLabel)}</span>
            ${triggerCountBadge}
            <span class="hd-cat-trigger-caret" aria-hidden="true">▾</span>
          </button>
          <button type="button" class="hd-hub-filter-btn${activeFilter === 'all' ? ' is-active' : ''}" data-filter="all" aria-pressed="${activeFilter === 'all' ? 'true' : 'false'}">
            <span>Tất cả</span>
            <span class="hd-hub-count">${totalCount}</span>
          </button>
          ${quickCats
            .map((f) => {
              const active = f.key === activeFilter;
              return `
                <button type="button" class="hd-hub-filter-btn${active ? ' is-active' : ''}" data-filter="${escapeHtml(f.key)}" aria-pressed="${active ? 'true' : 'false'}">
                  <span>${escapeHtml(f.label)}</span>
                  <span class="hd-hub-count">${f.count}</span>
                </button>
              `;
            })
            .join('')}
        `;
      }

      function updateCounts() {
        renderFilters();
      }

      function renderGrid(animateEntry = false, animateFromIndex = 0) {
        const filtered = getFilteredItems();
        updateResultMeta(filtered.length);

        if (htmlLibraryItems.length === 0) {
          grid.innerHTML = `
            <div class="hd-hub-empty hd-card-enter">
              <p><strong>Kho Tài liệu &amp; Trò chơi hiện đang trống.</strong><br>Các tài liệu và trò chơi tương tác mới Cô Mai Huỳnh đăng tải sẽ hiển thị tự động ngay tại đây.</p>
            </div>
          `;
          if (moreWrap) {
            moreWrap.innerHTML = '';
            moreWrap.hidden = true;
          }
          return;
        }

        if (!filtered.length) {
          grid.innerHTML = `
            <div class="hd-hub-empty hd-card-enter">
              <p>Chưa tìm thấy mục phù hợp với từ khóa của bạn.</p>
              <button type="button" class="hd-hub-filter-btn is-active" data-reset-hub>Xem tất cả mục</button>
            </div>
          `;
          if (moreWrap) {
            moreWrap.innerHTML = '';
            moreWrap.hidden = true;
          }
          return;
        }

        const visibleItems = filtered.slice(0, visibleCount);
        grid.innerHTML = visibleItems
          .map((item, idx) => {
            const shouldAnimate = animateEntry && idx >= animateFromIndex;
            const delayIdx = shouldAnimate ? idx - animateFromIndex : idx;
            return renderCard(item, delayIdx, shouldAnimate);
          })
          .join('');

        if (moreWrap) {
          const remaining = filtered.length - visibleItems.length;
          if (remaining > 0) {
            moreWrap.hidden = false;
            moreWrap.innerHTML = `
              <button type="button" class="hd-hub-load-more" data-hub-load-more>
                Xem thêm tài liệu
              </button>
            `;
          } else {
            moreWrap.innerHTML = '';
            moreWrap.hidden = true;
          }
        }

        if (typeof window.hdObserveMotion === 'function') {
          window.hdObserveMotion(grid);
        }
      }

      topicSlot.addEventListener('click', (event) => {
        if (event.target.closest('[data-cat-picker-toggle]')) {
          toggleTopicPicker(event);
          return;
        }
        const opt = event.target.closest('.hd-cat-option');
        if (!opt) return;
        activeFilter = opt.dataset.filter || 'all';
        visibleCount = pageSize;
        closeAllCategoryPickers();
        renderFilters();
        renderGrid(true);
      });

      topicSlot.addEventListener('input', (event) => {
        const catInput = event.target.closest('.hd-cat-search-input');
        if (catInput) filterDropdownOptions(catInput.value);
      });

      filtersContainer.addEventListener('click', (event) => {
        if (event.target.closest('[data-cat-picker-mobile-toggle]')) {
          toggleTopicPicker(event);
          return;
        }
        const btn = event.target.closest('.hd-hub-filter-btn');
        if (!btn) return;
        activeFilter = btn.dataset.filter || 'all';
        visibleCount = pageSize;
        closeAllCategoryPickers();
        renderFilters();
        renderGrid(true);
      });

      viewToggle?.addEventListener('click', (event) => {
        const btn = event.target.closest('[data-hub-view]');
        if (!btn) return;
        const nextMode = btn.dataset.hubView === 'list' ? 'list' : 'grid';
        saveViewMode(nextMode);
        hubControllers.forEach((ctrl) => ctrl.syncViewMode(nextMode));
      });

      searchInput?.addEventListener('input', () => {
        query = searchInput.value;
        visibleCount = pageSize;
        renderGrid(true);
      });

      searchForm?.addEventListener('submit', (event) => {
        event.preventDefault();
        if (!searchInput) return;
        query = searchInput.value;
        visibleCount = pageSize;
        renderGrid(true);
        searchInput.focus();
      });

      moreWrap?.addEventListener('click', (event) => {
        const btn = event.target.closest('[data-hub-load-more]');
        if (!btn) return;
        const prevCount = visibleCount;
        visibleCount += pageSize;
        renderGrid(true, prevCount);
      });

      grid.addEventListener('click', (event) => {
        if (handleReactionEvent(event)) return;

        const resetBtn = event.target.closest('[data-reset-hub]');
        if (resetBtn) {
          activeFilter = 'all';
          query = '';
          visibleCount = pageSize;
          if (searchInput) searchInput.value = '';
          closeAllCategoryPickers();
          renderFilters();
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
      hubControllers.push({ renderFilters, updateCounts, renderGrid, syncViewMode });
    });

    document.addEventListener('click', (event) => {
      if (!event.target.closest('.hd-react-wrap')) {
        closeAllReactionPickers();
      }
      if (
        !event.target.closest('.hd-cat-picker') &&
        !event.target.closest('[data-cat-picker-mobile-toggle]')
      ) {
        closeAllCategoryPickers();
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        closeAllReactionPickers();
        closeAllCategoryPickers();
      }
    });

    libraryPromise.then((payload) => {
      if (!payload) return;
      reactionCountsMap = payload.reactions || Object.create(null);
      myReactionsMap = payload.myReactions || Object.create(null);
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
