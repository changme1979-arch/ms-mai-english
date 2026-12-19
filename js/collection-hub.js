/* ==========================================================================
   Ms. Mai Huynh English — Favorite Collections Showcase (js/collection-hub.js)
   Renders [data-collection-hub] + Multi-photo & Origin Story Modal + 7 Reactions
   ========================================================================== */

(() => {
  'use strict';

  const DEFAULT_CATEGORIES = [{ id: 'dong-ho-co', label: 'Đồng hồ cổ', count: 0 }];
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

  let collectionItems = [];
  let collectionCategories = DEFAULT_CATEGORIES.map((c) => ({ ...c }));
  let reactionCountsMap = Object.create(null);
  let myReactionsMap = Object.create(null);

  const hubState = {
    category: 'all',
    query: '',
    menuOpen: false,
    catSearch: '',
    loading: true,
    error: '',
    modalItemId: '',
    modalPhotoIdx: 0,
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
      <div class="hd-react-bar${compact ? ' is-compact' : ''}" data-col-react-bar="${safeId}">
        <div class="hd-react-wrap">
          <div class="hd-react-pill-group">
            <button
              type="button"
              class="hd-react-main-btn${btnStateCls}"
              data-col-react-toggle="${safeId}"
              aria-pressed="${activeDef ? 'true' : 'false'}"
              title="${activeDef ? `Bỏ cảm xúc (${escapeHtml(mainLabel)})` : 'Thích hiện vật này'}"
            >
              <span class="hd-react-btn-emoji" aria-hidden="true">${mainIconHtml}</span>
              <span class="hd-react-btn-text">${escapeHtml(mainLabel)}</span>
            </button>
            <button
              type="button"
              class="hd-react-more-btn${btnStateCls}"
              data-col-react-open="${safeId}"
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
                  data-col-react-pick="${r.key}"
                  data-col-react-item="${safeId}"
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
    document.querySelectorAll('[data-col-react-bar]').forEach((el) => {
      if (el.getAttribute('data-col-react-bar') !== itemId) return;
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

  function safeImagePath(raw) {
    const clean = String(raw || '').trim();
    if (/^\/?(uploads|assets)\/[a-zA-Z0-9._/-]+\.(?:png|jpe?g|webp|gif|svg)$/i.test(clean)) {
      return clean.startsWith('/') ? clean : `/${clean}`;
    }
    return '';
  }

  function getItemImages(item) {
    if (!item || typeof item !== 'object') return [];
    const list = Array.isArray(item.images) ? item.images : [];
    const out = [];
    for (const raw of list) {
      const p = safeImagePath(raw);
      if (p && !out.includes(p)) out.push(p);
    }
    const fb = safeImagePath(item.cover);
    if (out.length === 0 && fb) out.push(fb);
    return out;
  }

  function filterItems() {
    const q = normalizeText(hubState.query);
    return collectionItems.filter((it) => {
      if (hubState.category !== 'all' && it.category !== hubState.category) return false;
      if (!q) return true;
      const hay = normalizeText(
        [it.title, it.categoryLabel, it.origin, it.era, it.material, it.summary, it.story].join(' ')
      );
      return hay.includes(q);
    });
  }

  function formatStoryParagraphs(story) {
    const clean = String(story || '').trim();
    if (!clean) {
      return '<p class="col-story-empty">Cô Mai Huỳnh sẽ tiếp tục bổ sung thêm chi tiết câu chuyện của hiện vật này.</p>';
    }
    const paragraphs = clean
      .split(/\r?\n\s*\r?\n/)
      .map((p) => p.trim())
      .filter(Boolean);
    return paragraphs
      .map((p) => `<p>${escapeHtml(p).replace(/\r?\n/g, '<br>')}</p>`)
      .join('');
  }

  function renderFilterBar() {
    const totalCount = collectionItems.length;
    const catsSorted = [...collectionCategories].sort((a, b) =>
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

    const quickRail = catsSorted.slice(0, 3);

    return `
      <div class="hd-hub-filters is-compact-bar">
        <button
          type="button"
          class="hd-filter-pill${hubState.category === 'all' ? ' is-active' : ''}"
          data-col-cat="all"
        >
          <span>Tất cả</span>
          <span class="hd-filter-count">${totalCount}</span>
        </button>

        <div class="hd-cat-dropdown${hubState.menuOpen ? ' is-open' : ''}">
          <button
            type="button"
            class="hd-cat-trigger${hubState.category !== 'all' ? ' is-active' : ''}"
            data-col-cat-toggle
            aria-expanded="${hubState.menuOpen ? 'true' : 'false'}"
          >
            <span aria-hidden="true">🕰️</span>
            <span class="hd-cat-trigger-label">${escapeHtml(dropdownLabel)}</span>
            <span class="hd-cat-caret" aria-hidden="true">▾</span>
          </button>
          <div class="hd-cat-menu" ${hubState.menuOpen ? '' : 'hidden'}>
            <input
              type="search"
              class="hd-cat-search"
              placeholder="Tìm chủ đề sưu tập..."
              value="${escapeHtml(hubState.catSearch)}"
              data-col-cat-search
              aria-label="Tìm chủ đề sưu tập"
            />
            <div class="hd-cat-list">
              <button
                type="button"
                class="hd-cat-option${hubState.category === 'all' ? ' is-active' : ''}"
                data-col-cat="all"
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
                            data-col-cat="${escapeHtml(c.id)}"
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

        <div class="hd-hub-quick-rail">
          ${quickRail
            .map(
              (c) => `
                <button
                  type="button"
                  class="hd-filter-pill${hubState.category === c.id ? ' is-active' : ''}"
                  data-col-cat="${escapeHtml(c.id)}"
                >
                  <span>${escapeHtml(c.label)}</span>
                  <span class="hd-filter-count">${c.count || 0}</span>
                </button>
              `
            )
            .join('')}
        </div>

        <label class="hd-hub-search">
          <svg class="hd-hub-search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
            <circle cx="11" cy="11" r="7"></circle>
            <path d="m20 20-3.5-3.5"></path>
          </svg>
          <input
            type="search"
            placeholder="Tìm đồng hồ cổ, xuất xứ, niên đại..."
            value="${escapeHtml(hubState.query)}"
            data-col-search
            aria-label="Tìm kiếm hiện vật trong bộ sưu tập"
          />
        </label>
      </div>
    `;
  }

  function renderCard(item) {
    const images = getItemImages(item);
    const cover = images[0] || '/assets/cover-speak-english.webp';
    const metaChips = [];
    if (item.origin) metaChips.push(`<span class="col-meta-chip">🌍 ${escapeHtml(item.origin)}</span>`);
    if (item.era) metaChips.push(`<span class="col-meta-chip">⏳ ${escapeHtml(item.era)}</span>`);
    const excerpt = item.summary || (item.story ? item.story.slice(0, 140) : '');

    return `
      <article class="col-card${item.featured ? ' is-featured' : ''}">
        <button
          type="button"
          class="col-card-media-btn"
          data-col-open="${escapeHtml(item.id)}"
          aria-label="Xem ảnh và nguồn gốc ${escapeHtml(item.title)}"
        >
          <img src="${escapeHtml(cover)}" alt="${escapeHtml(item.title)}" class="col-card-img" loading="lazy" />
          <div class="col-card-badges">
            ${item.featured ? '<span class="col-featured-pill">★ Tâm đắc</span>' : ''}
            ${images.length > 1 ? `<span class="col-photo-count-pill">📷 ${images.length} ảnh</span>` : ''}
          </div>
        </button>

        <div class="col-card-body">
          <div class="col-card-kicker-row">
            <span class="hd-html-kicker">${escapeHtml(item.categoryLabel || 'Bộ sưu tập')}</span>
            ${item.createdAt ? `<span class="col-card-date">${escapeHtml(item.createdAt.split(' ')[0])}</span>` : ''}
          </div>

          <h3 class="col-card-title">
            <button type="button" class="col-card-title-btn" data-col-open="${escapeHtml(item.id)}">${escapeHtml(item.title)}</button>
          </h3>

          ${metaChips.length > 0 ? `<div class="col-card-meta-chips">${metaChips.join('')}</div>` : ''}

          ${excerpt ? `<p class="col-card-summary">${escapeHtml(excerpt)}</p>` : ''}

          <div class="col-card-footer">
            ${renderReactionBarHtml(item.id, { compact: true })}
            <button type="button" class="col-open-btn" data-col-open="${escapeHtml(item.id)}">
              <span>Xem nguồn gốc</span>
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </article>
    `;
  }

  function renderHub(preserveFocus = null) {
    const root = document.querySelector('[data-collection-hub]');
    if (!root) return;

    let contentHtml = '';
    if (hubState.loading) {
      contentHtml = `
        <div class="col-state-card">
          <div class="col-spinner" aria-hidden="true"></div>
          <strong>Đang mở phòng trưng bày Bộ sưu tập ưa thích...</strong>
          <p>Vui lòng chờ trong giây lát.</p>
        </div>
      `;
    } else if (hubState.error) {
      contentHtml = `
        <div class="col-state-card">
          <strong>Chưa tải được dữ liệu bộ sưu tập</strong>
          <p>${escapeHtml(hubState.error)}</p>
          <button type="button" class="col-open-btn" data-col-reload>Thử tải lại</button>
        </div>
      `;
    } else {
      const items = filterItems();
      contentHtml = `
        ${renderFilterBar()}
        ${
          items.length > 0
            ? `<div class="col-grid">${items.map(renderCard).join('')}</div>`
            : `
              <div class="col-state-card">
                <div class="col-empty-icon" aria-hidden="true">🕰️</div>
                <strong>${
                  collectionItems.length === 0
                    ? 'Phòng trưng bày đang chuẩn bị đón những món đồ đầu tiên'
                    : 'Không có hiện vật phù hợp với bộ lọc'
                }</strong>
                <p>${
                  collectionItems.length === 0
                    ? 'Cô Mai Huỳnh sẽ sớm đăng ảnh đồng hồ cổ và các kỷ vật ưa thích kèm câu chuyện nguồn gốc tại đây.'
                    : 'Bạn thử đổi từ khóa tìm kiếm hoặc chọn "Tất cả" để xem toàn bộ bộ sưu tập nhé.'
                }</p>
                ${
                  collectionItems.length > 0 && (hubState.category !== 'all' || hubState.query)
                    ? '<button type="button" class="col-open-btn" data-col-reset-filter>Xem tất cả bộ sưu tập</button>'
                    : ''
                }
              </div>
            `
        }
      `;
    }

    root.innerHTML = contentHtml;
    if (preserveFocus === 'search') {
      const inp = root.querySelector('[data-col-search]');
      if (inp) {
        inp.focus();
        const len = inp.value.length;
        try {
          inp.setSelectionRange(len, len);
        } catch (_) {}
      }
    } else if (preserveFocus === 'cat-search') {
      const inp = root.querySelector('[data-col-cat-search]');
      if (inp) {
        inp.focus();
        const len = inp.value.length;
        try {
          inp.setSelectionRange(len, len);
        } catch (_) {}
      }
    }
  }

  function renderModalContent() {
    const dialog = document.getElementById('col-detail-modal');
    const body = document.getElementById('col-modal-body');
    if (!dialog || !body) return;
    const item = collectionItems.find((it) => it.id === hubState.modalItemId);
    if (!item) return;

    const images = getItemImages(item);
    const totalPhotos = images.length;
    const safeIdx = totalPhotos > 0 ? ((hubState.modalPhotoIdx % totalPhotos) + totalPhotos) % totalPhotos : 0;
    hubState.modalPhotoIdx = safeIdx;
    const activeImg = images[safeIdx] || '/assets/cover-speak-english.webp';

    const specs = [
      { label: 'Chủ đề', value: item.categoryLabel || 'Bộ sưu tập' },
      { label: 'Xuất xứ', value: item.origin },
      { label: 'Niên đại', value: item.era },
      { label: 'Chất liệu / Đặc điểm', value: item.material },
      { label: 'Ngày đăng', value: item.createdAt ? item.createdAt.split(' ')[0] : '' },
    ].filter((s) => s.value);

    body.innerHTML = `
      <header class="col-modal-header">
        <div class="col-modal-heading">
          <div class="col-modal-tags">
            <span class="hd-html-kicker">${escapeHtml(item.categoryLabel || 'Bộ sưu tập')}</span>
            ${item.featured ? '<span class="col-featured-pill is-inline">★ Hiện vật tâm đắc</span>' : ''}
          </div>
          <h2 id="col-modal-title">${escapeHtml(item.title)}</h2>
        </div>
        <button type="button" class="hd-viewer-btn hd-viewer-btn--close" data-col-modal-close aria-label="Đóng cửa sổ">Đóng ×</button>
      </header>

      <div class="col-modal-grid">
        <div class="col-modal-gallery">
          <div class="col-gallery-stage">
            <img src="${escapeHtml(activeImg)}" alt="${escapeHtml(item.title)}" class="col-gallery-main-img" />
            ${
              totalPhotos > 1
                ? `
                  <button type="button" class="col-gallery-nav is-prev" data-col-photo-step="-1" aria-label="Ảnh trước">‹</button>
                  <button type="button" class="col-gallery-nav is-next" data-col-photo-step="1" aria-label="Ảnh tiếp theo">›</button>
                  <div class="col-gallery-counter">${safeIdx + 1} / ${totalPhotos}</div>
                `
                : ''
            }
            <a href="${escapeHtml(activeImg)}" target="_blank" rel="noopener" class="col-gallery-zoom-link" title="Mở ảnh gốc kích thước lớn">Phóng to ↗</a>
          </div>
          ${
            totalPhotos > 1
              ? `
                <div class="col-gallery-thumbs" role="list" aria-label="Các góc ảnh khác">
                  ${images
                    .map(
                      (src, idx) => `
                        <button
                          type="button"
                          class="col-gallery-thumb${idx === safeIdx ? ' is-active' : ''}"
                          data-col-photo-idx="${idx}"
                          aria-label="Xem ảnh ${idx + 1}"
                        >
                          <img src="${escapeHtml(src)}" alt="" loading="lazy" />
                        </button>
                      `
                    )
                    .join('')}
                </div>
              `
              : ''
          }
        </div>

        <div class="col-modal-story-col">
          ${
            specs.length > 0
              ? `
                <div class="col-specs-card">
                  <div class="col-specs-heading">Hồ sơ hiện vật</div>
                  <dl class="col-specs-list">
                    ${specs
                      .map(
                        (s) => `
                          <div class="col-spec-row">
                            <dt>${escapeHtml(s.label)}</dt>
                            <dd>${escapeHtml(s.value)}</dd>
                          </div>
                        `
                      )
                      .join('')}
                  </dl>
                </div>
              `
              : ''
          }

          ${item.summary ? `<p class="col-modal-lead">${escapeHtml(item.summary)}</p>` : ''}

          <div class="col-story-box">
            <h3 class="col-story-heading">Câu chuyện &amp; Nguồn gốc</h3>
            <div class="col-story-prose">${formatStoryParagraphs(item.story)}</div>
          </div>

          <div class="col-modal-reactions">
            <span class="col-modal-react-label">Cảm nghĩ của bạn về hiện vật này:</span>
            ${renderReactionBarHtml(item.id, { compact: false })}
          </div>
        </div>
      </div>
    `;
  }

  function openCollectionModal(itemId) {
    const item = collectionItems.find((it) => it.id === itemId);
    const dialog = document.getElementById('col-detail-modal');
    if (!item || !dialog) return;
    hubState.modalItemId = item.id;
    hubState.modalPhotoIdx = 0;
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
  }

  function closeCollectionModal() {
    const dialog = document.getElementById('col-detail-modal');
    hubState.modalItemId = '';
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

  async function loadCollections() {
    hubState.loading = true;
    hubState.error = '';
    renderHub();
    try {
      const reactorId = getReactorId(false);
      const qs = reactorId ? `?reactorId=${encodeURIComponent(reactorId)}` : '';
      const token = getStoredSessionToken();
      const headers = token ? { Authorization: `Bearer ${token}` } : {};
      const res = await fetch(`/api/public/collections${qs}`, { headers, cache: 'no-store' });
      const json = await res.json().catch(() => null);
      if (!res.ok || !json || !json.ok) {
        throw new Error(json?.error || 'Không thể tải danh sách bộ sưu tập.');
      }
      collectionCategories = Array.isArray(json.categories) && json.categories.length
        ? json.categories
        : DEFAULT_CATEGORIES.map((c) => ({ ...c }));
      collectionItems = Array.isArray(json.items) ? json.items : [];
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

      const reactPick = target.closest('[data-col-react-pick]');
      if (reactPick) {
        ev.preventDefault();
        ev.stopPropagation();
        const key = reactPick.getAttribute('data-col-react-pick');
        const itemId = reactPick.getAttribute('data-col-react-item');
        toggleReaction(itemId, key);
        return;
      }

      const reactOpen = target.closest('[data-col-react-open]');
      if (reactOpen) {
        ev.preventDefault();
        ev.stopPropagation();
        const wrap = reactOpen.closest('.hd-react-wrap');
        const wasOpen = wrap && wrap.classList.contains('is-picker-open');
        closeAllReactionPickers();
        if (wrap && !wasOpen) wrap.classList.add('is-picker-open');
        return;
      }

      const reactToggle = target.closest('[data-col-react-toggle]');
      if (reactToggle) {
        ev.preventDefault();
        ev.stopPropagation();
        toggleReaction(reactToggle.getAttribute('data-col-react-toggle'), null);
        return;
      }

      if (!target.closest('.hd-react-wrap')) {
        closeAllReactionPickers();
      }

      if (target.closest('[data-col-cat-toggle]')) {
        ev.preventDefault();
        hubState.menuOpen = !hubState.menuOpen;
        hubState.catSearch = '';
        renderHub(hubState.menuOpen ? 'cat-search' : null);
        return;
      }

      const catBtn = target.closest('[data-col-cat]');
      if (catBtn) {
        ev.preventDefault();
        hubState.category = catBtn.getAttribute('data-col-cat') || 'all';
        hubState.menuOpen = false;
        hubState.catSearch = '';
        renderHub();
        return;
      }

      if (hubState.menuOpen && !target.closest('.hd-cat-dropdown')) {
        hubState.menuOpen = false;
        renderHub();
        return;
      }

      if (target.closest('[data-col-reset-filter]')) {
        ev.preventDefault();
        hubState.category = 'all';
        hubState.query = '';
        hubState.menuOpen = false;
        renderHub();
        return;
      }

      if (target.closest('[data-col-reload]')) {
        ev.preventDefault();
        loadCollections();
        return;
      }

      const openBtn = target.closest('[data-col-open]');
      if (openBtn) {
        ev.preventDefault();
        openCollectionModal(openBtn.getAttribute('data-col-open'));
        return;
      }

      if (target.closest('[data-col-modal-close]')) {
        ev.preventDefault();
        closeCollectionModal();
        return;
      }

      const stepBtn = target.closest('[data-col-photo-step]');
      if (stepBtn) {
        ev.preventDefault();
        const delta = Number(stepBtn.getAttribute('data-col-photo-step')) || 0;
        hubState.modalPhotoIdx += delta;
        renderModalContent();
        return;
      }

      const thumbBtn = target.closest('[data-col-photo-idx]');
      if (thumbBtn) {
        ev.preventDefault();
        hubState.modalPhotoIdx = Number(thumbBtn.getAttribute('data-col-photo-idx')) || 0;
        renderModalContent();
        return;
      }

      const dialog = document.getElementById('col-detail-modal');
      if (dialog && target === dialog) {
        closeCollectionModal();
      }
    });

    document.addEventListener('input', (ev) => {
      const target = ev.target;
      if (!(target instanceof HTMLInputElement)) return;
      if (target.matches('[data-col-search]')) {
        hubState.query = target.value;
        renderHub('search');
      } else if (target.matches('[data-col-cat-search]')) {
        hubState.catSearch = target.value;
        renderHub('cat-search');
      }
    });

    document.addEventListener('keydown', (ev) => {
      const dialog = document.getElementById('col-detail-modal');
      if (dialog && dialog.open) {
        if (ev.key === 'Escape') {
          closeCollectionModal();
        } else if (ev.key === 'ArrowLeft') {
          hubState.modalPhotoIdx -= 1;
          renderModalContent();
        } else if (ev.key === 'ArrowRight') {
          hubState.modalPhotoIdx += 1;
          renderModalContent();
        }
      } else if (ev.key === 'Escape' && hubState.menuOpen) {
        hubState.menuOpen = false;
        renderHub();
      }
    });

    const dialog = document.getElementById('col-detail-modal');
    if (dialog) {
      dialog.addEventListener('close', () => {
        hubState.modalItemId = '';
        document.documentElement.classList.remove('is-modal-open');
      });
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    if (!document.querySelector('[data-collection-hub]')) return;
    bindEvents();
    loadCollections();
  });
})();
