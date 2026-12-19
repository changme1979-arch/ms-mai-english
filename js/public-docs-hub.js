/* ==========================================================================
   Ms. Mai Huynh English — Public Documents Hub (js/public-docs-hub.js)
   Renders PDF / Word / Image library from GET /api/public/docs + Inline Viewer
   ========================================================================== */

(() => {
  'use strict';

  const DEFAULT_CATEGORIES = [
    { id: 'tai-lieu-hoc-tap', label: 'Tài liệu học tập', count: 0 },
    { id: 'de-on-tap', label: 'Đề ôn tập', count: 0 },
    { id: 'ngu-phap-tu-vung', label: 'Ngữ pháp & Từ vựng', count: 0 },
  ];

  const REACTIONS = [
    { key: 'like', icon: '/assets/reactions/thich.svg', label: 'Thích' },
    { key: 'love', icon: '/assets/reactions/yeu-thich.svg', label: 'Yêu thích' },
    { key: 'haha', icon: '/assets/reactions/haha.svg', label: 'Haha' },
    { key: 'wow', icon: '/assets/reactions/wow.svg', label: 'Wow' },
    { key: 'sad', icon: '/assets/reactions/buon.svg', label: 'Buồn' },
    { key: 'angry', icon: '/assets/reactions/phan-no.svg', label: 'Phẫn nộ' },
    { key: 'dislike', icon: '/assets/reactions/khong-thich.svg', label: 'Không thích' },
  ];
  function renderReactionIcon(r, size = 20) {
    const src = r && r.icon ? r.icon : '/assets/reactions/thich.svg';
    const alt = r && r.label ? r.label : '';
    return `<img class="hd-react-icon" src="${src}" alt="${escapeHtml(alt)}" width="${size}" height="${size}" decoding="async">`;
  }
  const REACTION_MAP = new Map(REACTIONS.map((r) => [r.key, r]));
  const REACTOR_STORAGE_KEY = 'ms_mai_reactor_id_v1';
  const MAMMOTH_SRC = 'https://unpkg.com/mammoth@1.8.0/mammoth.browser.min.js';

  let docItems = [];
  let docCategories = DEFAULT_CATEGORIES.map((c) => ({ ...c }));
  let reactionCountsMap = Object.create(null);
  let myReactionsMap = Object.create(null);
  let _mammothPromise = null;

  const hubState = {
    category: 'all',
    format: 'all', // 'all' | 'PDF' | 'WORD' | 'IMAGE'
    query: '',
    menuOpen: false,
    catSearch: '',
    loading: true,
    error: '',
    modalItemId: '',
    docxLoading: false,
    docxHtml: '',
    docxError: '',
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

  function safeUploadUrl(raw) {
    const clean = String(raw || '').trim();
    if (/^\/?uploads\/[a-zA-Z0-9._-]+\.(?:pdf|docx?|pptx?|xlsx?|png|jpe?g|webp|gif)$/i.test(clean)) {
      return clean.startsWith('/') ? clean : `/${clean}`;
    }
    return '';
  }

  function getStoredSessionToken() {
    for (const store of [window.sessionStorage, window.localStorage]) {
      try {
        if (!store) continue;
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
      <div class="hd-react-bar${compact ? ' is-compact' : ''}" data-pdoc-react-bar="${safeId}">
        <div class="hd-react-wrap">
          <div class="hd-react-pill-group">
            <button
              type="button"
              class="hd-react-main-btn${btnStateCls}"
              data-pdoc-react-toggle="${safeId}"
              aria-pressed="${activeDef ? 'true' : 'false'}"
              title="${activeDef ? `Bỏ cảm xúc (${escapeHtml(mainLabel)})` : 'Thích tài liệu này'}"
            >
              <span class="hd-react-btn-emoji" aria-hidden="true">${mainIconHtml}</span>
              <span class="hd-react-btn-text">${escapeHtml(mainLabel)}</span>
            </button>
            <button
              type="button"
              class="hd-react-more-btn${btnStateCls}"
              data-pdoc-react-open="${safeId}"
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
                  data-pdoc-react-pick="${r.key}"
                  data-pdoc-react-item="${safeId}"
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
              <div class="hd-react-summary" title="${escapeHtml(summaryTitle)}">
                <span class="hd-react-stack" aria-hidden="true">
                  ${activeTop.map((r) => `<span class="hd-react-stack-dot">${renderReactionIcon(r, 20)}</span>`).join('')}
                </span>
                <span class="hd-react-total">${counts.total}</span>
              </div>
            `
            : `<div class="hd-react-summary is-empty"></div>`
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
    document.querySelectorAll('[data-pdoc-react-bar]').forEach((el) => {
      if (el.getAttribute('data-pdoc-react-bar') !== itemId) return;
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

  async function toggleReaction(itemId, desiredKey = null) {
    if (!itemId) return;
    const prevMine = myReactionsMap[itemId] || '';
    const prevCounts = { ...getItemReactionCounts(itemId) };
    const nextMine = desiredKey
      ? prevMine === desiredKey
        ? ''
        : desiredKey
      : prevMine
        ? ''
        : 'like';

    const optimistic = { ...prevCounts };
    if (prevMine && optimistic[prevMine] > 0) {
      optimistic[prevMine] -= 1;
      optimistic.total = Math.max(0, optimistic.total - 1);
    }
    if (nextMine) {
      optimistic[nextMine] = (optimistic[nextMine] || 0) + 1;
      optimistic.total += 1;
    }

    myReactionsMap[itemId] = nextMine;
    reactionCountsMap[itemId] = optimistic;
    closeAllReactionPickers();
    refreshReactionNodes(itemId, true);

    try {
      const reactorId = getReactorId(true);
      const token = getStoredSessionToken();
      const headers = { 'Content-Type': 'application/json' };
      if (token) headers.Authorization = `Bearer ${token}`;
      const res = await fetch('/api/public/reactions', {
        method: 'POST',
        headers,
        body: JSON.stringify({ itemId, reaction: nextMine, reactorId }),
      });
      const json = await res.json().catch(() => null);
      if (res.ok && json && json.ok) {
        myReactionsMap[itemId] = json.myReaction || '';
        reactionCountsMap[itemId] = json.counts || emptyReactionCounts();
        refreshReactionNodes(itemId, false);
        return;
      }
    } catch (_) {}

    myReactionsMap[itemId] = prevMine;
    reactionCountsMap[itemId] = prevCounts;
    refreshReactionNodes(itemId, false);
  }

  function formatMeta(item) {
    const fType = String(item?.fileType || '').toUpperCase();
    const ext = String(item?.fileExt || '').toUpperCase().replace('.', '');
    if (fType === 'PDF') return { label: 'PDF', badgeCls: 'is-pdf', icon: '📄' };
    if (fType === 'WORD') return { label: ext || 'WORD', badgeCls: 'is-word', icon: '📝' };
    if (fType === 'IMAGE') return { label: ext || 'ẢNH', badgeCls: 'is-image', icon: '🖼️' };
    return { label: ext || 'FILE', badgeCls: 'is-other', icon: '📎' };
  }

  function filterItems() {
    const q = normalizeText(hubState.query);
    return docItems.filter((it) => {
      if (hubState.category !== 'all' && it.category !== hubState.category) return false;
      if (hubState.format !== 'all' && String(it.fileType || '').toUpperCase() !== hubState.format) return false;
      if (!q) return true;
      const hay = normalizeText([it.title, it.categoryLabel, it.fileName, it.summary, it.fileType].join(' '));
      return hay.includes(q);
    });
  }

  function renderFilterBar() {
    const totalCount = docItems.length;
    const catsSorted = [...docCategories].sort((a, b) =>
      String(a.label || '').localeCompare(String(b.label || ''), 'vi', { sensitivity: 'base' })
    );
    const activeCat =
      hubState.category === 'all' ? null : catsSorted.find((c) => c.id === hubState.category) || null;
    const dropdownLabel = activeCat
      ? `${activeCat.label} (${activeCat.count || 0})`
      : `Tất cả chủ đề (${catsSorted.length})`;

    const qCat = normalizeText(hubState.catSearch);
    const filteredCats = qCat
      ? catsSorted.filter((c) => normalizeText(c.label).includes(qCat))
      : catsSorted;

    const formats = [
      { key: 'all', label: 'Tất cả' },
      { key: 'PDF', label: 'PDF' },
      { key: 'WORD', label: 'Word' },
      { key: 'IMAGE', label: 'Hình ảnh' },
    ];

    return `
      <div class="hd-hub-filters is-compact-bar">
        <div class="hd-hub-quick-rail" style="flex: 0 1 auto;">
          ${formats
            .map((f) => {
              const cnt =
                f.key === 'all'
                  ? totalCount
                  : docItems.filter((it) => String(it.fileType || '').toUpperCase() === f.key).length;
              return `
                <button
                  type="button"
                  class="hd-filter-pill${hubState.format === f.key ? ' is-active' : ''}"
                  data-pdoc-fmt="${f.key}"
                >
                  <span>${escapeHtml(f.label)}</span>
                  <span class="hd-filter-count">${cnt}</span>
                </button>
              `;
            })
            .join('')}
        </div>

        <div class="hd-cat-dropdown${hubState.menuOpen ? ' is-open' : ''}">
          <button
            type="button"
            class="hd-cat-trigger${hubState.category !== 'all' ? ' is-active' : ''}"
            data-pdoc-cat-toggle
            aria-expanded="${hubState.menuOpen ? 'true' : 'false'}"
          >
            <span aria-hidden="true">📂</span>
            <span class="hd-cat-trigger-label">${escapeHtml(dropdownLabel)}</span>
            <span class="hd-cat-caret" aria-hidden="true">▾</span>
          </button>
          <div class="hd-cat-menu" ${hubState.menuOpen ? '' : 'hidden'}>
            <input
              type="search"
              class="hd-cat-search"
              placeholder="Tìm chủ đề tài liệu..."
              value="${escapeHtml(hubState.catSearch)}"
              data-pdoc-cat-search
              aria-label="Tìm chủ đề tài liệu"
            />
            <div class="hd-cat-list">
              <button
                type="button"
                class="hd-cat-option${hubState.category === 'all' ? ' is-active' : ''}"
                data-pdoc-cat="all"
              >
                <span class="hd-cat-option-name">Tất cả chủ đề</span>
                <span class="hd-cat-option-count">${totalCount}</span>
              </button>
              ${
                filteredCats.length > 0
                  ? filteredCats
                      .map(
                        (c) => `
                          <button
                            type="button"
                            class="hd-cat-option${hubState.category === c.id ? ' is-active' : ''}"
                            data-pdoc-cat="${escapeHtml(c.id)}"
                          >
                            <span class="hd-cat-option-name">${escapeHtml(c.label)}</span>
                            <span class="hd-cat-option-count">${c.count || 0}</span>
                          </button>
                        `
                      )
                      .join('')
                  : '<div class="col-cat-empty">Không tìm thấy chủ đề phù hợp</div>'
              }
            </div>
          </div>
        </div>

        <label class="hd-hub-search">
          <svg class="hd-hub-search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
            <circle cx="11" cy="11" r="7"></circle>
            <path d="m20 20-3.5-3.5"></path>
          </svg>
          <input
            type="search"
            placeholder="Tìm tên tài liệu, file PDF, Word..."
            value="${escapeHtml(hubState.query)}"
            data-pdoc-search
            aria-label="Tìm kiếm tài liệu"
          />
        </label>
      </div>
    `;
  }

  function renderCard(item) {
    const fileUrl = safeUploadUrl(item.fileUrl);
    if (!fileUrl) return '';
    const meta = formatMeta(item);
    const isImage = item.fileType === 'IMAGE';

    return `
      <article class="pdoc-card">
        <button
          type="button"
          class="pdoc-card-visual ${meta.badgeCls}"
          data-pdoc-open="${escapeHtml(item.id)}"
          aria-label="Xem ${escapeHtml(item.title)}"
        >
          ${
            isImage
              ? `<img src="${escapeHtml(fileUrl)}" alt="${escapeHtml(item.title)}" class="pdoc-card-thumb" loading="lazy" />`
              : `
                <div class="pdoc-card-file-hero">
                  <span class="pdoc-file-emoji" aria-hidden="true">${meta.icon}</span>
                  <div class="pdoc-file-meta-box">
                    <span class="pdoc-format-pill ${meta.badgeCls}">${escapeHtml(meta.label)}</span>
                    ${item.fileSize ? `<span class="pdoc-file-size">${escapeHtml(item.fileSize)}</span>` : ''}
                  </div>
                  <div class="pdoc-file-name-line">${escapeHtml(item.fileName || '')}</div>
                </div>
              `
          }
          <span class="pdoc-corner-badge ${meta.badgeCls}">${escapeHtml(meta.label)}</span>
        </button>

        <div class="pdoc-card-body">
          <div class="col-card-kicker-row">
            <span class="hd-html-kicker">${escapeHtml(item.categoryLabel || 'Tài liệu')}</span>
            ${item.createdAt ? `<span class="col-card-date">${escapeHtml(item.createdAt.split(' ')[0])}</span>` : ''}
          </div>

          <h3 class="col-card-title">
            <button type="button" class="col-card-title-btn" data-pdoc-open="${escapeHtml(item.id)}">${escapeHtml(item.title)}</button>
          </h3>

          ${item.summary ? `<p class="col-card-summary">${escapeHtml(item.summary)}</p>` : ''}

          <div class="pdoc-card-footer">
            ${renderReactionBarHtml(item.id, { compact: true })}
            <div class="pdoc-card-actions">
              <button type="button" class="col-open-btn" data-pdoc-open="${escapeHtml(item.id)}">
                Xem trực tiếp
              </button>
              <a href="${escapeHtml(fileUrl)}" download="${escapeHtml(item.fileName || '')}" class="pdoc-dl-btn">
                Tải về ↓
              </a>
            </div>
          </div>
        </div>
      </article>
    `;
  }

  function renderHub(preserveFocus = null) {
    const root = document.querySelector('[data-public-docs-hub]');
    if (!root) return;

    let html = '';
    if (hubState.loading) {
      html = `
        <div class="col-state-card">
          <div class="col-spinner" aria-hidden="true"></div>
          <strong>Đang tải kho Tài liệu (PDF, Word, Hình ảnh)...</strong>
          <p>Vui lòng chờ trong giây lát.</p>
        </div>
      `;
    } else if (hubState.error) {
      html = `
        <div class="col-state-card">
          <strong>Chưa tải được danh sách tài liệu</strong>
          <p>${escapeHtml(hubState.error)}</p>
          <button type="button" class="col-open-btn" data-pdoc-reload>Thử tải lại</button>
        </div>
      `;
    } else {
      const items = filterItems();
      html = `
        ${renderFilterBar()}
        ${
          items.length > 0
            ? `<div class="pdoc-grid">${items.map(renderCard).join('')}</div>`
            : `
              <div class="col-state-card">
                <div class="col-empty-icon" aria-hidden="true">📄</div>
                <strong>${
                  docItems.length === 0
                    ? 'Kho Tài liệu đang sẵn sàng đón những tệp đầu tiên'
                    : 'Không tìm thấy tài liệu phù hợp'
                }</strong>
                <p>${
                  docItems.length === 0
                    ? 'Khi Cô Mai Huỳnh tải file PDF, Word hoặc hình ảnh lên mục Tài liệu trong Cổng lớp học, học sinh sẽ xem trực tiếp và tải về ngay tại đây.'
                    : 'Bạn thử đổi định dạng, chọn "Tất cả chủ đề" hoặc tìm từ khóa khác nhé.'
                }</p>
                ${
                  docItems.length > 0 && (hubState.category !== 'all' || hubState.format !== 'all' || hubState.query)
                    ? '<button type="button" class="col-open-btn" data-pdoc-reset>Xem tất cả tài liệu</button>'
                    : ''
                }
              </div>
            `
        }
      `;
    }

    root.innerHTML = html;
    if (preserveFocus === 'search') {
      const inp = root.querySelector('[data-pdoc-search]');
      if (inp) {
        inp.focus();
        const len = inp.value.length;
        try { inp.setSelectionRange(len, len); } catch (_) {}
      }
    } else if (preserveFocus === 'cat-search') {
      const inp = root.querySelector('[data-pdoc-cat-search]');
      if (inp) {
        inp.focus();
        const len = inp.value.length;
        try { inp.setSelectionRange(len, len); } catch (_) {}
      }
    }
  }

  function loadMammothOnce() {
    if (window.mammoth && typeof window.mammoth.convertToHtml === 'function') {
      return Promise.resolve(window.mammoth);
    }
    if (_mammothPromise) return _mammothPromise;
    _mammothPromise = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = MAMMOTH_SRC;
      script.async = true;
      script.onload = () => {
        if (window.mammoth && typeof window.mammoth.convertToHtml === 'function') {
          resolve(window.mammoth);
        } else {
          reject(new Error('Không khởi tạo được trình đọc Word.'));
        }
      };
      script.onerror = () => reject(new Error('Không thể tải thư viện đọc file Word.'));
      document.head.appendChild(script);
    });
    return _mammothPromise;
  }

  function renderModalContent() {
    const body = document.getElementById('pdoc-modal-body');
    if (!body) return;
    const item = docItems.find((it) => it.id === hubState.modalItemId);
    if (!item) return;
    const fileUrl = safeUploadUrl(item.fileUrl);
    const meta = formatMeta(item);

    let stageHtml = '';
    if (item.fileType === 'IMAGE') {
      stageHtml = `
        <div class="pdoc-modal-img-wrap">
          <img src="${escapeHtml(fileUrl)}" alt="${escapeHtml(item.title)}" class="pdoc-modal-img" />
        </div>
      `;
    } else if (item.fileType === 'PDF') {
      const pdfSrc = `${fileUrl}#navpanes=0&view=FitH`;
      stageHtml = `
        <iframe src="${escapeHtml(pdfSrc)}" title="${escapeHtml(item.title)}" class="pdoc-pdf-frame"></iframe>
      `;
    } else if (item.fileType === 'WORD' && String(item.fileExt || '').toLowerCase() === '.docx') {
      if (hubState.docxLoading) {
        stageHtml = `
          <div class="col-state-card" style="margin-top:0;">
            <div class="col-spinner" aria-hidden="true"></div>
            <strong>Đang mở nội dung file Word...</strong>
            <p>Vui lòng chờ trong giây lát.</p>
          </div>
        `;
      } else if (hubState.docxHtml) {
        stageHtml = `<div class="pdoc-docx-prose">${hubState.docxHtml}</div>`;
      } else {
        stageHtml = `
          <div class="col-state-card" style="margin-top:0;">
            <div class="col-empty-icon" aria-hidden="true">📝</div>
            <strong>${escapeHtml(hubState.docxError || 'Tải file Word để xem đầy đủ định dạng trên máy')}</strong>
            <a href="${escapeHtml(fileUrl)}" download="${escapeHtml(item.fileName || '')}" class="crs-enter-btn">Tải file Word về máy ↓</a>
          </div>
        `;
      }
    } else {
      stageHtml = `
        <div class="col-state-card" style="margin-top:0;">
          <div class="col-empty-icon" aria-hidden="true">${meta.icon}</div>
          <strong>${escapeHtml(item.fileName || item.title)}</strong>
          <p>Định dạng tệp ${escapeHtml(meta.label)} — bấm nút bên dưới để tải trực tiếp về máy.</p>
          <a href="${escapeHtml(fileUrl)}" download="${escapeHtml(item.fileName || '')}" class="crs-enter-btn">Tải file về máy ↓</a>
        </div>
      `;
    }

    body.innerHTML = `
      <header class="col-modal-header">
        <div class="col-modal-heading">
          <div class="col-modal-tags">
            <span class="pdoc-format-pill ${meta.badgeCls}">${escapeHtml(meta.label)}</span>
            <span class="hd-html-kicker">${escapeHtml(item.categoryLabel || 'Tài liệu')}</span>
            ${item.fileSize ? `<span class="col-card-date">${escapeHtml(item.fileSize)}</span>` : ''}
          </div>
          <h2 id="pdoc-modal-title">${escapeHtml(item.title)}</h2>
        </div>
        <div class="pdoc-modal-header-actions">
          <a href="${escapeHtml(fileUrl)}" target="_blank" rel="noopener" class="hd-viewer-btn">Mở tab mới ↗</a>
          <a href="${escapeHtml(fileUrl)}" download="${escapeHtml(item.fileName || '')}" class="pdoc-dl-btn">Tải về ↓</a>
          <button type="button" class="hd-viewer-btn hd-viewer-btn--close" data-pdoc-modal-close aria-label="Đóng cửa sổ">Đóng ×</button>
        </div>
      </header>

      <div class="pdoc-modal-body-scroll">
        ${item.summary ? `<p class="pdoc-modal-summary">${escapeHtml(item.summary)}</p>` : ''}
        ${stageHtml}
        <div class="col-modal-reactions">
          <span class="col-modal-react-label">Cảm nghĩ của bạn về tài liệu này:</span>
          ${renderReactionBarHtml(item.id, { compact: false })}
        </div>
      </div>
    `;
  }

  async function openDocModal(itemId) {
    const item = docItems.find((it) => it.id === itemId);
    const dialog = document.getElementById('pdoc-viewer-modal');
    if (!item || !dialog) return;

    hubState.modalItemId = item.id;
    hubState.docxHtml = '';
    hubState.docxError = '';
    const isDocx = item.fileType === 'WORD' && String(item.fileExt || '').toLowerCase() === '.docx';
    hubState.docxLoading = isDocx;
    renderModalContent();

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

    if (isDocx) {
      const targetId = item.id;
      try {
        const fileUrl = safeUploadUrl(item.fileUrl);
        const [mammoth, resp] = await Promise.all([loadMammothOnce(), fetch(fileUrl)]);
        if (!resp.ok) throw new Error('Không tải được nội dung file Word.');
        const buf = await resp.arrayBuffer();
        const result = await mammoth.convertToHtml({ arrayBuffer: buf });
        if (hubState.modalItemId !== targetId) return;
        hubState.docxHtml = result?.value || '<p>(Tài liệu trống)</p>';
        hubState.docxLoading = false;
      } catch (err) {
        if (hubState.modalItemId !== targetId) return;
        hubState.docxLoading = false;
        hubState.docxError = err?.message || 'Không thể xem trực tiếp file Word này; hãy bấm Tải về.';
      }
      renderModalContent();
    }
  }

  function closeDocModal() {
    const dialog = document.getElementById('pdoc-viewer-modal');
    hubState.modalItemId = '';
    hubState.docxLoading = false;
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

  async function loadDocs() {
    hubState.loading = true;
    hubState.error = '';
    renderHub();
    try {
      const reactorId = getReactorId(false);
      const qs = reactorId ? `?reactorId=${encodeURIComponent(reactorId)}` : '';
      const token = getStoredSessionToken();
      const headers = token ? { Authorization: `Bearer ${token}` } : {};
      const res = await fetch(`/api/public/docs${qs}`, { headers, cache: 'no-store' });
      const json = await res.json().catch(() => null);
      if (!res.ok || !json || !json.ok) {
        throw new Error(json?.error || 'Không thể tải danh sách tài liệu.');
      }
      docCategories = Array.isArray(json.categories) && json.categories.length
        ? json.categories
        : DEFAULT_CATEGORIES.map((c) => ({ ...c }));
      docItems = Array.isArray(json.items) ? json.items : [];
      reactionCountsMap = json.reactions && typeof json.reactions === 'object' ? json.reactions : Object.create(null);
      myReactionsMap = json.myReactions && typeof json.myReactions === 'object' ? json.myReactions : Object.create(null);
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

      const reactPick = target.closest('[data-pdoc-react-pick]');
      if (reactPick) {
        ev.preventDefault();
        ev.stopPropagation();
        toggleReaction(
          reactPick.getAttribute('data-pdoc-react-item'),
          reactPick.getAttribute('data-pdoc-react-pick')
        );
        return;
      }

      const reactOpen = target.closest('[data-pdoc-react-open]');
      if (reactOpen) {
        ev.preventDefault();
        ev.stopPropagation();
        const wrap = reactOpen.closest('.hd-react-wrap');
        const wasOpen = wrap && wrap.classList.contains('is-picker-open');
        closeAllReactionPickers();
        if (wrap && !wasOpen) wrap.classList.add('is-picker-open');
        return;
      }

      const reactToggle = target.closest('[data-pdoc-react-toggle]');
      if (reactToggle) {
        ev.preventDefault();
        ev.stopPropagation();
        toggleReaction(reactToggle.getAttribute('data-pdoc-react-toggle'), null);
        return;
      }

      if (!target.closest('.hd-react-wrap')) {
        closeAllReactionPickers();
      }

      if (target.closest('[data-pdoc-cat-toggle]')) {
        ev.preventDefault();
        hubState.menuOpen = !hubState.menuOpen;
        hubState.catSearch = '';
        renderHub(hubState.menuOpen ? 'cat-search' : null);
        return;
      }

      const catBtn = target.closest('[data-pdoc-cat]');
      if (catBtn) {
        ev.preventDefault();
        hubState.category = catBtn.getAttribute('data-pdoc-cat') || 'all';
        hubState.menuOpen = false;
        hubState.catSearch = '';
        renderHub();
        return;
      }

      const fmtBtn = target.closest('[data-pdoc-fmt]');
      if (fmtBtn) {
        ev.preventDefault();
        hubState.format = fmtBtn.getAttribute('data-pdoc-fmt') || 'all';
        renderHub();
        return;
      }

      if (hubState.menuOpen && !target.closest('.hd-cat-dropdown')) {
        hubState.menuOpen = false;
        renderHub();
        return;
      }

      if (target.closest('[data-pdoc-reset]')) {
        ev.preventDefault();
        hubState.category = 'all';
        hubState.format = 'all';
        hubState.query = '';
        renderHub();
        return;
      }

      if (target.closest('[data-pdoc-reload]')) {
        ev.preventDefault();
        loadDocs();
        return;
      }

      const openBtn = target.closest('[data-pdoc-open]');
      if (openBtn) {
        ev.preventDefault();
        openDocModal(openBtn.getAttribute('data-pdoc-open'));
        return;
      }

      if (target.closest('[data-pdoc-modal-close]')) {
        ev.preventDefault();
        closeDocModal();
        return;
      }

      const dialog = document.getElementById('pdoc-viewer-modal');
      if (dialog && target === dialog) {
        closeDocModal();
      }
    });

    document.addEventListener('input', (ev) => {
      const target = ev.target;
      if (!(target instanceof HTMLInputElement)) return;
      if (target.matches('[data-pdoc-search]')) {
        hubState.query = target.value;
        renderHub('search');
      } else if (target.matches('[data-pdoc-cat-search]')) {
        hubState.catSearch = target.value;
        renderHub('cat-search');
      }
    });

    document.addEventListener('keydown', (ev) => {
      const dialog = document.getElementById('pdoc-viewer-modal');
      if (ev.key === 'Escape') {
        if (dialog && dialog.open) closeDocModal();
        else if (hubState.menuOpen) {
          hubState.menuOpen = false;
          renderHub();
        }
      }
    });

    const dialog = document.getElementById('pdoc-viewer-modal');
    if (dialog) {
      dialog.addEventListener('close', () => {
        hubState.modalItemId = '';
        hubState.docxLoading = false;
        document.documentElement.classList.remove('is-modal-open');
      });
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    if (!document.querySelector('[data-public-docs-hub]')) return;
    bindEvents();
    loadDocs();
  });
})();
