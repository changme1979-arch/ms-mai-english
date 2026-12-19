(function (global) {
  'use strict';

  const RANGES = [
    { key: 'today', label: 'Hôm nay' },
    { key: '7d', label: '7 ngày' },
    { key: '30d', label: '30 ngày' },
  ];

  const ROLE_FILTERS = [
    { key: 'all', label: 'Tất cả' },
    { key: 'student', label: 'Học sinh' },
    { key: 'guest', label: 'Khách' },
  ];

  const TRF_ICONS = {
    refresh: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99"/></svg>`,
    alert: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" width="22" height="22" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z"/></svg>`,
  };

  let fetchSeq = 0;

  function createInitialState() {
    return {
      range: '7d',
      includeTeacher: false,
      roleFilter: 'all',
      logLimit: 10,
      loading: false,
      loadedOnce: false,
      error: '',
      data: null,
    };
  }

  function ensureState(ctx) {
    if (!ctx.appState.analyticsStudio || typeof ctx.appState.analyticsStudio !== 'object') {
      ctx.appState.analyticsStudio = createInitialState();
    }
    const st = ctx.appState.analyticsStudio;
    if (!['today', '7d', '30d'].includes(st.range)) st.range = '7d';
    st.includeTeacher = Boolean(st.includeTeacher);
    if (!['all', 'student', 'guest'].includes(st.roleFilter)) st.roleFilter = 'all';
    if (!Number.isFinite(st.logLimit) || st.logLimit < 10) st.logLimit = 10;
    st.loading = Boolean(st.loading);
    st.loadedOnce = Boolean(st.loadedOnce);
    if (typeof st.error !== 'string') st.error = '';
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

  function num(v) {
    const n = Number(v);
    return Number.isFinite(n) && n >= 0 ? Math.round(n) : 0;
  }

  function fmtNum(v) {
    try {
      return num(v).toLocaleString('vi-VN');
    } catch (_) {
      return String(num(v));
    }
  }

  function rangeHeadingText(range) {
    if (range === 'today') return 'Trong ngày hôm nay';
    if (range === '30d') return '30 ngày qua';
    return '7 ngày qua';
  }

  function friendlyPathLabel(path) {
    const raw = String(path || '').trim();
    if (!raw || raw === '/' || raw === '/index.html') return 'Trang chủ';
    const clean = raw.replace(/\/+$/, '').replace(/\.html$/i, '');
    if (clean === '/lop-hoc') return 'Cổng lớp học';
    if (clean === '/tai-lieu') return 'Tự học · Kho Trò chơi';
    if (clean === '/khoa-hoc') return 'Khóa học';
    if (clean === '/bo-suu-tap') return 'Bộ sưu tập ưa thích';
    if (clean === '/kham-pha') return 'Khám phá';
    if (clean === '/tu-hoc') return 'Tài liệu (PDF · Word · Ảnh)';
    if (clean === '/goc-hoc-mo' || clean === '/html-hub' || clean === '/thu-vien') return 'Thư viện HTML mở';
    if (clean === '/chinh-sach-bao-mat') return 'Chính sách bảo mật';
    if (clean === '/dieu-khoan') return 'Điều khoản sử dụng';
    return raw;
  }

  function deviceLabel(type) {
    const t = String(type || '').toLowerCase();
    if (t === 'mobile') return 'Điện thoại';
    if (t === 'tablet') return 'Máy tính bảng';
    if (t === 'desktop') return 'Máy tính';
    return 'Thiết bị khác';
  }

  function formatHM(isoStr) {
    if (!isoStr) return '';
    const d = new Date(isoStr);
    if (Number.isNaN(d.getTime())) return '';
    const pad = (n) => String(n).padStart(2, '0');
    return `${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }

  function formatRelativeHint(isoStr) {
    if (!isoStr) return '';
    const d = new Date(isoStr);
    if (Number.isNaN(d.getTime())) return '';
    const diffSec = Math.floor((Date.now() - d.getTime()) / 1000);
    if (diffSec < 0) return '';
    if (diffSec < 60) return 'Vừa xong';
    const diffMin = Math.floor(diffSec / 60);
    if (diffMin < 60) return `${diffMin} phút trước`;
    const diffHour = Math.floor(diffMin / 60);
    if (diffHour < 24) return `${diffHour} giờ trước`;
    const diffDay = Math.floor(diffHour / 24);
    return `${diffDay} ngày trước`;
  }

  function niceCeiling(maxVal) {
    const m = Math.max(1, num(maxVal));
    if (m <= 4) return 4;
    if (m <= 10) return 10;
    if (m <= 20) return 20;
    if (m <= 30) return 30;
    const exp = Math.pow(10, Math.floor(Math.log10(m)));
    const frac = m / exp;
    let niceFrac = 10;
    if (frac <= 1.2) niceFrac = 1.2;
    else if (frac <= 1.5) niceFrac = 1.5;
    else if (frac <= 2) niceFrac = 2;
    else if (frac <= 3) niceFrac = 3;
    else if (frac <= 4) niceFrac = 4;
    else if (frac <= 5) niceFrac = 5;
    else if (frac <= 6) niceFrac = 6;
    else if (frac <= 8) niceFrac = 8;
    return Math.max(Math.ceil(niceFrac * exp), m);
  }

  async function fetchSummary(ctx, opts = {}) {
    const st = ensureState(ctx);
    const seq = ++fetchSeq;
    st.loading = true;
    st.error = '';
    if (!opts.silentRender) {
      ctx.render();
    }

    const qs = `range=${encodeURIComponent(st.range)}&includeTeacher=${st.includeTeacher ? '1' : '0'}`;
    try {
      const res = await ctx.apiFetch(`/api/analytics/summary?${qs}`);
      if (seq !== fetchSeq) return;
      st.loading = false;
      st.loadedOnce = true;
      if (!res || res.ok === false) {
        st.error = (res && res.error) || 'Không thể tải dữ liệu thống kê lượt truy cập.';
      } else {
        st.error = '';
        st.data = res;
      }
    } catch (err) {
      if (seq !== fetchSeq) return;
      st.loading = false;
      st.loadedOnce = true;
      st.error = (err && err.message) || 'Mất kết nối máy chủ khi tải thống kê.';
    }

    if (ctx.appState.screen === 'teacher' && ctx.appState.teacherTab === 'analytics') {
      ctx.render();
    }
  }

  function renderLoadingSkeleton() {
    return `
      <div class="trf-kpi-grid" aria-busy="true" aria-label="Đang tải số liệu thống kê">
        <div class="trf-card trf-skel-card"><div class="vstats-skel vstats-skel-sm"></div><div class="vstats-skel vstats-skel-lg"></div><div class="vstats-skel vstats-skel-md"></div></div>
        <div class="trf-card trf-skel-card"><div class="vstats-skel vstats-skel-sm"></div><div class="vstats-skel vstats-skel-lg"></div><div class="vstats-skel vstats-skel-md"></div></div>
        <div class="trf-card trf-skel-card"><div class="vstats-skel vstats-skel-sm"></div><div class="vstats-skel vstats-skel-lg"></div><div class="vstats-skel vstats-skel-md"></div></div>
      </div>
      <div class="trf-card trf-skel-card">
        <div class="vstats-skel vstats-skel-md"></div>
        <div class="vstats-skel vstats-skel-chart"></div>
      </div>
    `;
  }

  function renderErrorCard(ctx, errMsg) {
    return `
      <section class="trf-card trf-error-card" role="alert">
        <div class="trf-error-ic">${TRF_ICONS.alert}</div>
        <div class="trf-error-body">
          <strong>Không thể tải thống kê lượt truy cập</strong>
          <p>${esc(ctx, errMsg || 'Đã xảy ra lỗi không xác định.')}</p>
        </div>
        <button type="button" id="vstats-retry-btn" class="trf-btn-crimson">Thử lại</button>
      </section>
    `;
  }

  function renderKpiCards(summary, range) {
    const s = summary || {};
    const todayViews = num(s.todayViews);
    const todayUnique = num(s.todayUnique);
    const rangeViews = num(s.rangeViews);
    const rangeUnique = num(s.rangeUnique);
    const totalViews = num(s.totalViews);
    const itemOpens = num(s.itemOpens);
    const studentViews = num(s.studentViews);
    const guestViews = num(s.guestViews);

    return `
      <section class="trf-kpi-grid" aria-label="Tổng quan lượt truy cập">
        <article class="trf-kpi-card">
          <div class="trf-kpi-label">Hôm nay</div>
          <div class="trf-kpi-val-row">
            <strong class="trf-kpi-num">${fmtNum(todayViews)}</strong>
            <span class="trf-kpi-unit">lượt xem</span>
          </div>
          <div class="trf-kpi-sub">${fmtNum(todayUnique)} người</div>
        </article>

        <article class="trf-kpi-card">
          <div class="trf-kpi-label">${rangeHeadingText(range)}</div>
          <div class="trf-kpi-val-row">
            <strong class="trf-kpi-num">${fmtNum(rangeViews)}</strong>
            <span class="trf-kpi-unit">lượt xem</span>
          </div>
          <div class="trf-kpi-sub">${fmtNum(rangeUnique)} người · tổng từ trước ${fmtNum(totalViews)} lượt</div>
        </article>

        <article class="trf-kpi-card">
          <div class="trf-kpi-label">Mở tài liệu &amp; trò chơi</div>
          <div class="trf-kpi-val-row">
            <strong class="trf-kpi-num">${fmtNum(itemOpens)}</strong>
            <span class="trf-kpi-unit">lượt mở</span>
          </div>
          <div class="trf-kpi-sub">${fmtNum(studentViews)} học sinh · ${fmtNum(guestViews)} khách</div>
        </article>
      </section>
    `;
  }

  function renderDailyChart(ctx, dailySeries) {
    const series = Array.isArray(dailySeries) ? dailySeries : [];
    const maxRaw = series.reduce((acc, pt) => Math.max(acc, num(pt?.views), num(pt?.unique)), 0);
    const hasActivity = series.length > 0 && maxRaw > 0;

    if (!hasActivity) {
      return `
        <section class="trf-card trf-chart-card">
          <div class="trf-card-head">
            <h3 class="trf-card-title">Lượt xem theo ngày</h3>
            <div class="trf-legend" aria-hidden="true">
              <span class="trf-legend-item"><i class="trf-legend-sq is-views"></i>Lượt xem</span>
              <span class="trf-legend-item"><i class="trf-legend-sq is-users"></i>Người xem</span>
            </div>
          </div>
          <div class="trf-empty-box">Chưa có lượt truy cập nào trong khoảng thời gian này.</div>
        </section>
      `;
    }

    const svgW = 1040;
    const svgH = 228;
    const padL = 42;
    const padR = 20;
    const padT = 26;
    const padB = 34;
    const plotW = svgW - padL - padR;
    const plotH = svgH - padT - padB;
    const yMax = niceCeiling(maxRaw);
    const yTicks = [0, Math.round(yMax / 2), yMax];

    const count = series.length;
    const slotW = plotW / Math.max(1, count);
    const pairGap = count > 18 ? 2 : 5;
    const barW = Math.max(5, Math.min(18, (slotW * (count > 18 ? 0.62 : 0.34) - pairGap) / 2));
    const showTopValues = count <= 10;
    const labelStep = count <= 10 ? 1 : count <= 16 ? 2 : Math.ceil(count / 8);

    const gridSvg = yTicks
      .map((tick) => {
        const y = padT + plotH - (tick / yMax) * plotH;
        const yRound = Math.round(y * 10) / 10;
        return `
          <line x1="${padL}" y1="${yRound}" x2="${svgW - padR}" y2="${yRound}" class="trf-svg-grid${tick === 0 ? ' is-base' : ''}" />
          <text x="${padL - 10}" y="${yRound + 4}" text-anchor="end" class="trf-svg-ylabel">${esc(ctx, fmtNum(tick))}</text>
        `;
      })
      .join('');

    const barsSvg = series
      .map((pt, idx) => {
        const views = num(pt?.views);
        const unique = num(pt?.unique);
        const dayLabel = String(pt?.label || pt?.day || '').trim();
        const cx = padL + slotW * idx + slotW / 2;
        const vx = cx - pairGap / 2 - barW;
        const ux = cx + pairGap / 2;
        const vh = views > 0 ? Math.max(4, (views / yMax) * plotH) : 0;
        const uh = unique > 0 ? Math.max(4, (unique / yMax) * plotH) : 0;
        const vy = padT + plotH - vh;
        const uy = padT + plotH - uh;
        const isLast = idx === count - 1;
        const showLabel = count <= 10 || idx === 0 || isLast || idx % labelStep === 0;
        const tooltip = `${dayLabel}: ${fmtNum(views)} lượt xem · ${fmtNum(unique)} người xem`;
        const rad = Math.min(4, Math.floor(barW / 2));

        return `
          <g class="trf-bar-group">
            <title>${esc(ctx, tooltip)}</title>
            ${
              vh > 0
                ? `<rect x="${vx.toFixed(1)}" y="${vy.toFixed(1)}" width="${barW.toFixed(1)}" height="${vh.toFixed(1)}" rx="${rad}" class="trf-bar-views" />`
                : ''
            }
            ${
              uh > 0
                ? `<rect x="${ux.toFixed(1)}" y="${uy.toFixed(1)}" width="${barW.toFixed(1)}" height="${uh.toFixed(1)}" rx="${rad}" class="trf-bar-users" />`
                : ''
            }
            ${
              showTopValues && views > 0
                ? `<text x="${(vx + barW / 2).toFixed(1)}" y="${Math.max(12, vy - 6).toFixed(1)}" text-anchor="middle" class="trf-svg-val">${esc(ctx, fmtNum(views))}</text>`
                : ''
            }
            ${
              showTopValues && unique > 0
                ? `<text x="${(ux + barW / 2).toFixed(1)}" y="${Math.max(12, uy - 6).toFixed(1)}" text-anchor="middle" class="trf-svg-val is-user">${esc(ctx, fmtNum(unique))}</text>`
                : ''
            }
            ${
              showLabel
                ? `<text x="${cx.toFixed(1)}" y="${svgH - 10}" text-anchor="middle" class="trf-svg-xlabel${isLast ? ' is-today' : ''}">${esc(ctx, dayLabel)}</text>`
                : ''
            }
          </g>
        `;
      })
      .join('');

    return `
      <section class="trf-card trf-chart-card">
        <div class="trf-card-head">
          <h3 class="trf-card-title">Lượt xem theo ngày</h3>
          <div class="trf-legend" aria-hidden="true">
            <span class="trf-legend-item"><i class="trf-legend-sq is-views"></i>Lượt xem</span>
            <span class="trf-legend-item"><i class="trf-legend-sq is-users"></i>Người xem</span>
          </div>
        </div>
        <div class="trf-chart-wrap">
          <svg viewBox="0 0 ${svgW} ${svgH}" class="trf-chart-svg" role="img" aria-label="Biểu đồ lượt xem và người xem theo ngày">
            ${gridSvg}
            ${barsSvg}
          </svg>
        </div>
      </section>
    `;
  }

  function renderInsightsGrid(ctx, data) {
    const topPagesRaw = Array.isArray(data?.topPages) ? data.topPages : [];
    const maxPageViews = topPagesRaw.reduce((acc, p) => Math.max(acc, num(p?.views)), 0) || 1;
    const pageRowsHtml =
      topPagesRaw.length === 0
        ? `<tr><td colspan="3" class="trf-empty-cell">Chưa có dữ liệu trang được xem.</td></tr>`
        : topPagesRaw
            .slice(0, 10)
            .map((p) => {
              const pathStr = String(p?.path || '/');
              const labelStr = String(p?.label || '').trim() || friendlyPathLabel(pathStr);
              const views = num(p?.views);
              const pct = Math.max(views > 0 ? 4 : 0, Math.min(100, Math.round((views / maxPageViews) * 100)));
              return `
                <tr>
                  <td class="trf-td-page">
                    <strong class="trf-page-name">${esc(ctx, labelStr)}</strong>
                    <span class="trf-page-path">${esc(ctx, pathStr)}</span>
                  </td>
                  <td class="trf-td-bar">
                    <div class="trf-inline-bar-wrap">
                      <span class="trf-inline-bar" style="width:${pct}%"></span>
                      <strong class="trf-inline-num">${fmtNum(views)}</strong>
                    </div>
                  </td>
                  <td class="trf-td-num">${fmtNum(p?.unique)}</td>
                </tr>
              `;
            })
            .join('');

    const topItemsRaw = Array.isArray(data?.topItems) ? data.topItems : [];
    const itemsListHtml =
      topItemsRaw.length === 0
        ? `<div class="trf-muted-note">Chưa có lượt mở tài liệu hoặc trò chơi nào.</div>`
        : topItemsRaw
            .slice(0, 8)
            .map((item) => {
              const title = String(item?.title || item?.itemId || 'Tài liệu').trim();
              const isZip = /\.zip$/i.test(title);
              return `
                <div class="trf-item-row">
                  <span class="trf-type-badge ${isZip ? 'is-zip' : 'is-html'}">${isZip ? 'ZIP' : 'HTML'}</span>
                  <div class="trf-item-info">
                    <strong title="${esc(ctx, title)}">${esc(ctx, title)}</strong>
                  </div>
                  <span class="trf-item-stat"><b>${fmtNum(item?.opens)}</b> mở · ${fmtNum(item?.unique)} người</span>
                </div>
              `;
            })
            .join('');

    const dev = data?.devices || {};
    const desktopCount = num(dev.desktop);
    const mobileCount = num(dev.mobile);
    const tabletCount = num(dev.tablet);
    const devTotal = desktopCount + mobileCount + tabletCount;
    const pctNum = (c) => (devTotal > 0 ? Math.round((c / devTotal) * 100) : 0);
    const pDesk = pctNum(desktopCount);
    const pMob = pctNum(mobileCount);
    const pTab = pctNum(tabletCount);

    const referrersRaw = Array.isArray(data?.referrers) ? data.referrers : [];
    const refText =
      referrersRaw.length === 0
        ? '<span class="trf-muted-note">Chưa có dữ liệu</span>'
        : referrersRaw
            .slice(0, 4)
            .map((r) => `<span>${esc(ctx, String(r?.source || 'Trực tiếp').trim() || 'Trực tiếp')} · <b>${fmtNum(r?.views)} lượt</b></span>`)
            .join('');

    const locationsRaw = Array.isArray(data?.locations) ? data.locations : [];
    const locText =
      locationsRaw.length === 0
        ? '<span class="trf-muted-note">Chưa có dữ liệu</span>'
        : locationsRaw
            .slice(0, 4)
            .map((l) => `<span>${esc(ctx, String(l?.label || 'Không xác định').trim())} · <b>${fmtNum(l?.views)}</b></span>`)
            .join('');

    return `
      <section class="trf-insights-grid">
        <div class="trf-card trf-pages-card">
          <h3 class="trf-card-title trf-pad-title">Trang được xem nhiều nhất</h3>
          <div class="trf-table-wrap">
            <table class="trf-table">
              <thead>
                <tr>
                  <th>Trang</th>
                  <th>Lượt xem</th>
                  <th class="trf-th-right">Người</th>
                </tr>
              </thead>
              <tbody>${pageRowsHtml}</tbody>
            </table>
          </div>
        </div>

        <aside class="trf-side-stack">
          <section class="trf-card trf-side-card">
            <h3 class="trf-card-title">Tài liệu / trò chơi mở nhiều nhất</h3>
            <div class="trf-items-list">${itemsListHtml}</div>
          </section>

          <section class="trf-card trf-side-card">
            <h3 class="trf-card-title">Người xem dùng gì · đến từ đâu</h3>

            <div class="trf-dev-block">
              <div class="trf-kv-head">
                <strong>Thiết bị</strong>
                <span>${fmtNum(devTotal)} lượt</span>
              </div>
              <div class="trf-stacked-bar" aria-hidden="true">
                ${pDesk > 0 ? `<span class="trf-sb-desk" style="width:${pDesk}%"></span>` : ''}
                ${pMob > 0 ? `<span class="trf-sb-mob" style="width:${pMob}%"></span>` : ''}
                ${pTab > 0 ? `<span class="trf-sb-tab" style="width:${pTab}%"></span>` : ''}
              </div>
              <div class="trf-dev-legend">
                <span>Máy tính <b>${pDesk}%</b></span>
                <span>Điện thoại <b>${pMob}%</b></span>
                <span>Máy tính bảng <b>${pTab}%</b></span>
              </div>
            </div>

            <div class="trf-divider"></div>

            <div class="trf-kv-row">
              <strong>Nguồn</strong>
              <div class="trf-kv-vals">${refText}</div>
            </div>

            <div class="trf-divider"></div>

            <div class="trf-kv-row">
              <strong>Khu vực</strong>
              <div class="trf-kv-vals">${locText}</div>
            </div>
          </section>
        </aside>
      </section>
    `;
  }

  function renderRecentVisitsCard(ctx, st, data) {
    const allVisits = Array.isArray(data?.recentVisits) ? data.recentVisits : [];
    const filtered = allVisits.filter((v) => {
      const role = String(v?.userRole || '').toLowerCase();
      if (st.roleFilter === 'student') return role === 'student';
      if (st.roleFilter === 'guest') return role !== 'student' && role !== 'teacher';
      return true;
    });

    const visibleVisits = filtered.slice(0, st.logLimit);
    const remaining = Math.max(0, filtered.length - visibleVisits.length);

    const filterPillsHtml = ROLE_FILTERS.map((f) => {
      const active = st.roleFilter === f.key;
      return `
        <button
          type="button"
          class="trf-seg-btn${active ? ' is-active' : ''}"
          data-vstats-role="${f.key}"
          aria-pressed="${active ? 'true' : 'false'}"
        >${f.label}</button>
      `;
    }).join('');

    const rowsHtml =
      visibleVisits.length === 0
        ? `<tr><td colspan="4" class="trf-empty-cell">Chưa có lượt truy cập nào khớp với bộ lọc hiện tại.</td></tr>`
        : visibleVisits
            .map((v) => {
              const hm = formatHM(v?.visitedAt) || '—';
              const rel = formatRelativeHint(v?.visitedAt);
              const role = String(v?.userRole || '').toLowerCase();
              const userName = String(v?.userName || '').trim();
              const userClass = String(v?.userClass || '').trim();
              let roleBadge = `<span class="trf-role-pill is-guest">Khách</span>`;
              if (role === 'student') {
                roleBadge = `<span class="trf-role-pill is-student">${esc(ctx, userName || 'Học sinh')}${userClass ? ` · ${esc(ctx, userClass)}` : ''}</span>`;
              } else if (role === 'teacher') {
                roleBadge = `<span class="trf-role-pill is-teacher">Giáo viên</span>`;
              }

              const evType = String(v?.eventType || 'pageview').toLowerCase();
              let pageTitle = '';
              let pageSub = '';
              if (evType === 'item_open') {
                pageTitle = `Mở: ${String(v?.itemTitle || v?.itemId || 'Tài liệu / Trò chơi').trim()}`;
                pageSub = 'Tương tác';
              } else {
                const pStr = String(v?.path || '/').trim() || '/';
                pageTitle = String(v?.pageTitle || '').trim() || friendlyPathLabel(pStr);
                pageSub = pStr;
              }

              const devMeta = [
                deviceLabel(v?.deviceType),
                String(v?.browser || '').trim(),
                String(v?.referrer || 'Trực tiếp').trim() || 'Trực tiếp',
              ]
                .filter(Boolean)
                .join(' · ');

              return `
                <tr>
                  <td class="trf-td-time">
                    <strong>${esc(ctx, hm)}</strong>
                    ${rel ? `<span>${esc(ctx, rel)}</span>` : ''}
                  </td>
                  <td class="trf-td-who">${roleBadge}</td>
                  <td class="trf-td-visit-page">
                    <strong>${esc(ctx, pageTitle)}</strong>
                    <span>${esc(ctx, pageSub)}</span>
                  </td>
                  <td class="trf-td-dev">${esc(ctx, devMeta)}</td>
                </tr>
              `;
            })
            .join('');

    return `
      <section class="trf-card trf-log-card">
        <div class="trf-card-head trf-log-head">
          <h3 class="trf-card-title">Lượt truy cập gần đây</h3>
          <div class="trf-seg" role="group" aria-label="Lọc theo đối tượng truy cập">
            ${filterPillsHtml}
          </div>
        </div>

        <div class="trf-table-wrap">
          <table class="trf-table trf-log-table">
            <thead>
              <tr>
                <th>Thời gian</th>
                <th>Người xem</th>
                <th>Trang</th>
                <th>Thiết bị · nguồn</th>
              </tr>
            </thead>
            <tbody>${rowsHtml}</tbody>
          </table>
        </div>

        ${
          remaining > 0
            ? `
              <div class="trf-more-wrap">
                <button type="button" id="btn-trf-load-more" class="trf-more-btn">Xem thêm ${fmtNum(remaining)} lượt</button>
              </div>
            `
            : ''
        }
      </section>
    `;
  }

  function render(ctx) {
    const st = ensureState(ctx);
    const data = st.data;
    const onlineNow = num(data?.summary?.onlineNow);
    const updatedHM = formatHM(data?.generatedAt);

    const rangePillsHtml = RANGES.map((r) => {
      const active = st.range === r.key;
      return `
        <button
          type="button"
          class="trf-seg-btn${active ? ' is-active' : ''}"
          data-vstats-range="${r.key}"
          aria-pressed="${active ? 'true' : 'false'}"
          ${st.loading ? 'disabled' : ''}
        >${r.label}</button>
      `;
    }).join('');

    let bodyHtml = '';
    if (!data && (st.loading || !st.loadedOnce)) {
      bodyHtml = renderLoadingSkeleton();
    } else if (!data && st.error) {
      bodyHtml = renderErrorCard(ctx, st.error);
    } else {
      bodyHtml = `
        ${st.error ? renderErrorCard(ctx, st.error) : ''}
        <div class="trf-content${st.loading ? ' is-refreshing' : ''}">
          ${renderKpiCards(data?.summary, st.range)}
          ${renderDailyChart(ctx, data?.dailySeries)}
          ${renderInsightsGrid(ctx, data)}
          ${renderRecentVisitsCard(ctx, st, data)}
        </div>
      `;
    }

    return `
      <div class="trf-shell" data-vstats-root="1">
        <header class="trf-header">
          <div class="trf-header-left">
            <div class="trf-title-row">
              <h1 class="trf-title">Lượt truy cập</h1>
              <span class="trf-live-pill" aria-live="polite">
                <span class="trf-live-dot" aria-hidden="true"></span>
                <span>${fmtNum(onlineNow)} người đang xem</span>
              </span>
            </div>
            <p class="trf-sub">${updatedHM ? `Cập nhật lúc ${esc(ctx, updatedHM)} · ` : ''}${
      st.includeTeacher ? 'đã tính lượt của cô' : 'không tính lượt của cô'
    }</p>
          </div>

          <div class="trf-controls">
            <div class="trf-seg" role="group" aria-label="Khoảng thời gian thống kê">
              ${rangePillsHtml}
            </div>

            <label class="trf-toggle-pill" for="vstats-include-teacher">
              <input
                type="checkbox"
                id="vstats-include-teacher"
                class="trf-toggle-inp"
                ${st.includeTeacher ? 'checked' : ''}
                ${st.loading ? 'disabled' : ''}
              />
              <span class="trf-switch" aria-hidden="true"><span class="trf-switch-thumb"></span></span>
              <span class="trf-toggle-text">Tính lượt của cô</span>
            </label>

            <button
              type="button"
              id="vstats-refresh-btn"
              class="trf-icon-refresh${st.loading ? ' is-spinning' : ''}"
              aria-label="Làm mới thống kê"
              title="Làm mới"
              ${st.loading ? 'disabled' : ''}
            >${TRF_ICONS.refresh}</button>
          </div>
        </header>

        ${bodyHtml}
      </div>
    `;
  }

  function bind(ctx) {
    const st = ensureState(ctx);

    if (!st.loadedOnce && !st.loading) {
      fetchSummary(ctx, { silentRender: true });
    }

    document.querySelectorAll('[data-vstats-range]').forEach((btn) => {
      btn.onclick = () => {
        const nextRange = btn.getAttribute('data-vstats-range');
        if (!['today', '7d', '30d'].includes(nextRange) || nextRange === st.range) return;
        st.range = nextRange;
        st.logLimit = 10;
        fetchSummary(ctx);
      };
    });

    const includeTeacherEl = document.getElementById('vstats-include-teacher');
    if (includeTeacherEl) {
      includeTeacherEl.onchange = () => {
        st.includeTeacher = Boolean(includeTeacherEl.checked);
        fetchSummary(ctx);
      };
    }

    const refreshBtn = document.getElementById('vstats-refresh-btn');
    if (refreshBtn) {
      refreshBtn.onclick = () => {
        if (st.loading) return;
        fetchSummary(ctx);
      };
    }

    const retryBtn = document.getElementById('vstats-retry-btn');
    if (retryBtn) {
      retryBtn.onclick = () => {
        if (st.loading) return;
        fetchSummary(ctx);
      };
    }

    document.querySelectorAll('[data-vstats-role]').forEach((btn) => {
      btn.onclick = () => {
        const nextRole = btn.getAttribute('data-vstats-role');
        if (!['all', 'student', 'guest'].includes(nextRole) || nextRole === st.roleFilter) return;
        st.roleFilter = nextRole;
        st.logLimit = 10;
        ctx.render();
      };
    });

    const loadMoreBtn = document.getElementById('btn-trf-load-more');
    if (loadMoreBtn) {
      loadMoreBtn.onclick = () => {
        st.logLimit = (Number(st.logLimit) || 10) + 25;
        ctx.render();
      };
    }
  }

  global.MS_MAI_ANALYTICS_STUDIO = {
    createInitialState,
    render,
    bind,
  };
})(window);
