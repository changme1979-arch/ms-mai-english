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

  const VSTATS_ICONS = {
    refresh: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="vstats-ic" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99"/></svg>`,
    pulse: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="vstats-ic" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 12h3.5l2.25-6 4.5 12 2.25-6H21"/></svg>`,
    calendar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="vstats-ic" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5"/></svg>`,
    chartBar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="vstats-ic" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z"/></svg>`,
    sparkles: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="vstats-ic" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456Z"/></svg>`,
    mobile: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="vstats-ic-sm" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M10.5 1.5H8.25A2.25 2.25 0 0 0 6 3.75v16.5a2.25 2.25 0 0 0 2.25 2.25h7.5A2.25 2.25 0 0 0 18 20.25V3.75a2.25 2.25 0 0 0-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3"/></svg>`,
    desktop: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="vstats-ic-sm" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M9 17.25v1.007a3 3 0 0 1-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0 1 15 18.257V17.25m6-12V15a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 15V5.25m18 0A2.25 2.25 0 0 0 18.75 3H5.25A2.25 2.25 0 0 0 3 5.25m18 0V12a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 12V5.25"/></svg>`,
    tablet: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="vstats-ic-sm" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M10.5 19.5h3m-6.75 2.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-15a2.25 2.25 0 0 0-2.25-2.25H6.75A2.25 2.25 0 0 0 4.5 4.5v15a2.25 2.25 0 0 0 2.25 2.25Z"/></svg>`,
    globe: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="vstats-ic-sm" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918"/></svg>`,
    pin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="vstats-ic-sm" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"/><path stroke-linecap="round" stroke-linejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"/></svg>`,
    alert: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="vstats-ic-lg" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z"/></svg>`,
  };

  let fetchSeq = 0;

  function createInitialState() {
    return {
      range: '7d',
      includeTeacher: false,
      roleFilter: 'all',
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

  function rangeLabelText(range) {
    if (range === 'today') return 'Hôm nay';
    if (range === '30d') return '30 ngày';
    return '7 ngày';
  }

  function friendlyPathLabel(path) {
    const raw = String(path || '').trim();
    if (!raw || raw === '/' || raw === '/index.html') return 'Trang chủ';
    const clean = raw.replace(/\/+$/, '');
    if (clean === '/lop-hoc') return 'Cổng lớp học';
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

  function formatClockDate(isoStr) {
    if (!isoStr) return '';
    const d = new Date(isoStr);
    if (Number.isNaN(d.getTime())) return String(isoStr);
    const pad = (n) => String(n).padStart(2, '0');
    return `${pad(d.getHours())}:${pad(d.getMinutes())} ${pad(d.getDate())}/${pad(d.getMonth() + 1)}`;
  }

  function formatTimeShort(isoStr) {
    if (!isoStr) return '';
    const d = new Date(isoStr);
    if (Number.isNaN(d.getTime())) return '';
    const pad = (n) => String(n).padStart(2, '0');
    return `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
  }

  function formatRelativeHint(isoStr) {
    if (!isoStr) return '';
    const d = new Date(isoStr);
    if (Number.isNaN(d.getTime())) return '';
    const diffSec = Math.floor((Date.now() - d.getTime()) / 1000);
    if (diffSec < 0) return '';
    if (diffSec < 60) return 'vừa xong';
    const diffMin = Math.floor(diffSec / 60);
    if (diffMin < 60) return `${diffMin} phút trước`;
    const diffHour = Math.floor(diffMin / 60);
    if (diffHour < 24) return `${diffHour} giờ trước`;
    return '';
  }

  function niceCeiling(maxVal) {
    const m = Math.max(1, num(maxVal));
    if (m <= 4) return 4;
    const exp = Math.pow(10, Math.floor(Math.log10(m)));
    const frac = m / exp;
    let niceFrac = 10;
    if (frac <= 1.2) niceFrac = 1.2;
    else if (frac <= 1.5) niceFrac = 1.5;
    else if (frac <= 2) niceFrac = 2;
    else if (frac <= 2.5) niceFrac = 2.5;
    else if (frac <= 3) niceFrac = 3;
    else if (frac <= 4) niceFrac = 4;
    else if (frac <= 5) niceFrac = 5;
    else if (frac <= 6) niceFrac = 6;
    else if (frac <= 8) niceFrac = 8;
    const ceilVal = Math.ceil(niceFrac * exp);
    return Math.max(ceilVal, m);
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
      <div class="vstats-kpi-grid" aria-busy="true" aria-label="Đang tải số liệu thống kê">
        <div class="vstats-kpi-card vstats-skeleton-card"><div class="vstats-skel vstats-skel-sm"></div><div class="vstats-skel vstats-skel-lg"></div><div class="vstats-skel vstats-skel-md"></div></div>
        <div class="vstats-kpi-card vstats-skeleton-card"><div class="vstats-skel vstats-skel-sm"></div><div class="vstats-skel vstats-skel-lg"></div><div class="vstats-skel vstats-skel-md"></div></div>
        <div class="vstats-kpi-card vstats-skeleton-card"><div class="vstats-skel vstats-skel-sm"></div><div class="vstats-skel vstats-skel-lg"></div><div class="vstats-skel vstats-skel-md"></div></div>
        <div class="vstats-kpi-card vstats-skeleton-card"><div class="vstats-skel vstats-skel-sm"></div><div class="vstats-skel vstats-skel-lg"></div><div class="vstats-skel vstats-skel-md"></div></div>
      </div>
      <div class="vstats-card vstats-skeleton-block">
        <div class="vstats-skel vstats-skel-md"></div>
        <div class="vstats-skel vstats-skel-chart"></div>
      </div>
      <div class="vstats-insights-grid">
        <div class="vstats-card vstats-skeleton-block">
          <div class="vstats-skel vstats-skel-md"></div>
          <div class="vstats-skel vstats-skel-row"></div>
          <div class="vstats-skel vstats-skel-row"></div>
          <div class="vstats-skel vstats-skel-row"></div>
        </div>
        <div class="vstats-card vstats-skeleton-block">
          <div class="vstats-skel vstats-skel-md"></div>
          <div class="vstats-skel vstats-skel-row"></div>
          <div class="vstats-skel vstats-skel-row"></div>
          <div class="vstats-skel vstats-skel-row"></div>
        </div>
      </div>
    `;
  }

  function renderErrorCard(ctx, errMsg) {
    return `
      <section class="vstats-card vstats-error-card" role="alert">
        <div class="vstats-error-icon">${VSTATS_ICONS.alert}</div>
        <div class="vstats-error-body">
          <h3 class="vstats-error-title">Không thể tải thống kê lượt truy cập</h3>
          <p class="vstats-error-desc">${esc(ctx, errMsg || 'Đã xảy ra lỗi không xác định.')}</p>
        </div>
        <button type="button" id="vstats-retry-btn" class="vstats-btn-primary">
          ${VSTATS_ICONS.refresh}
          <span>Thử lại</span>
        </button>
      </section>
    `;
  }

  function renderKpiCards(summary, range) {
    const s = summary || {};
    const onlineNow = num(s.onlineNow);
    const todayViews = num(s.todayViews);
    const todayUnique = num(s.todayUnique);
    const rangeViews = num(s.rangeViews);
    const rangeUnique = num(s.rangeUnique);
    const totalViews = num(s.totalViews);
    const itemOpens = num(s.itemOpens);
    const studentViews = num(s.studentViews);
    const guestViews = num(s.guestViews);

    return `
      <section class="vstats-kpi-grid" aria-label="Tổng quan lượt truy cập">
        <article class="vstats-kpi-card vstats-kpi-live">
          <div class="vstats-kpi-top">
            <span class="vstats-kpi-label">Đang xem (5 phút)</span>
            <span class="vstats-kpi-ic vstats-kpi-ic-live">${VSTATS_ICONS.pulse}</span>
          </div>
          <div class="vstats-kpi-val">${fmtNum(onlineNow)}</div>
          <div class="vstats-kpi-sub">${onlineNow > 0 ? 'Phiên đang hoạt động trực tiếp' : 'Chưa có phiên hoạt động ngay lúc này'}</div>
        </article>

        <article class="vstats-kpi-card vstats-kpi-today">
          <div class="vstats-kpi-top">
            <span class="vstats-kpi-label">Hôm nay</span>
            <span class="vstats-kpi-ic vstats-kpi-ic-primary">${VSTATS_ICONS.calendar}</span>
          </div>
          <div class="vstats-kpi-val">${fmtNum(todayViews)}</div>
          <div class="vstats-kpi-sub">${fmtNum(todayViews)} lượt · ${fmtNum(todayUnique)} người</div>
        </article>

        <article class="vstats-kpi-card vstats-kpi-range">
          <div class="vstats-kpi-top">
            <span class="vstats-kpi-label">Trong kỳ (${rangeLabelText(range)})</span>
            <span class="vstats-kpi-ic vstats-kpi-ic-sky">${VSTATS_ICONS.chartBar}</span>
          </div>
          <div class="vstats-kpi-val">${fmtNum(rangeViews)}</div>
          <div class="vstats-kpi-sub">${fmtNum(rangeUnique)} người · Tổng cộng: ${fmtNum(totalViews)} lượt</div>
        </article>

        <article class="vstats-kpi-card vstats-kpi-items">
          <div class="vstats-kpi-top">
            <span class="vstats-kpi-label">Mở tài liệu &amp; trò chơi</span>
            <span class="vstats-kpi-ic vstats-kpi-ic-amber">${VSTATS_ICONS.sparkles}</span>
          </div>
          <div class="vstats-kpi-val">${fmtNum(itemOpens)}</div>
          <div class="vstats-kpi-sub">${fmtNum(itemOpens)} lượt mở · ${fmtNum(studentViews)} lượt HS / ${fmtNum(guestViews)} lượt khách</div>
        </article>
      </section>
    `;
  }

  function renderDailyChart(ctx, dailySeries, range) {
    const series = Array.isArray(dailySeries) ? dailySeries : [];
    const maxRaw = series.reduce((acc, pt) => Math.max(acc, num(pt?.views), num(pt?.unique)), 0);
    const hasActivity = series.length > 0 && maxRaw > 0;

    if (!hasActivity) {
      return `
        <section class="vstats-card vstats-chart-card">
          <div class="vstats-card-head">
            <div>
              <h3 class="vstats-card-title">Xu hướng lượt xem theo ngày</h3>
              <p class="vstats-card-sub">Biểu đồ lượt xem và người truy cập duy nhất (${rangeLabelText(range)})</p>
            </div>
          </div>
          <div class="vstats-empty-chart">
            <div class="vstats-empty-ic">${VSTATS_ICONS.chartBar}</div>
            <p class="vstats-empty-text">Chưa có lượt truy cập nào được ghi nhận trong khoảng thời gian này.</p>
          </div>
        </section>
      `;
    }

    const svgW = 760;
    const svgH = 236;
    const padL = 44;
    const padR = 16;
    const padT = 22;
    const padB = 34;
    const plotW = svgW - padL - padR;
    const plotH = svgH - padT - padB;
    const yMax = niceCeiling(maxRaw);
    const yTicks = [0, Math.round(yMax / 2), yMax];

    const count = series.length;
    const slotW = plotW / Math.max(1, count);
    const barW = Math.max(6, Math.min(34, slotW * (count > 16 ? 0.62 : 0.48)));
    const uniqueW = Math.max(4, Math.round(barW * 0.56));
    const showTopValues = count <= 10;

    // Auto-thin X-axis labels so 30d labels never collide
    const labelStep = count <= 8 ? 1 : count <= 15 ? 2 : Math.ceil(count / 6);

    const gridSvg = yTicks
      .map((tick) => {
        const y = padT + plotH - (tick / yMax) * plotH;
        const yRound = Math.round(y * 10) / 10;
        return `
          <line x1="${padL}" y1="${yRound}" x2="${svgW - padR}" y2="${yRound}" class="vstats-svg-grid" />
          <text x="${padL - 8}" y="${yRound + 4}" text-anchor="end" class="vstats-svg-ylabel">${esc(ctx, fmtNum(tick))}</text>
        `;
      })
      .join('');

    const barsSvg = series
      .map((pt, idx) => {
        const views = num(pt?.views);
        const unique = num(pt?.unique);
        const dayLabel = String(pt?.label || pt?.day || '').trim();
        const cx = padL + slotW * idx + slotW / 2;
        const bx = cx - barW / 2;
        const vh = views > 0 ? Math.max(3, (views / yMax) * plotH) : 0;
        const by = padT + plotH - vh;

        const uh = unique > 0 ? Math.max(3, Math.min(vh || plotH, (unique / yMax) * plotH)) : 0;
        const uy = padT + plotH - uh;
        const ux = cx - uniqueW / 2;

        const isLast = idx === count - 1;
        const tooCloseToLast = !isLast && count > 10 && count - 1 - idx < Math.max(2, Math.floor(labelStep * 0.7));
        const showLabel = count <= 8 || idx === 0 || isLast || (idx % labelStep === 0 && !tooCloseToLast);

        const tooltipText = `${dayLabel}: ${fmtNum(views)} lượt xem · ${fmtNum(unique)} người duy nhất`;
        const radius = Math.min(5, Math.floor(barW / 3));

        return `
          <g class="vstats-bar-group">
            <title>${esc(ctx, tooltipText)}</title>
            <rect x="${(padL + slotW * idx).toFixed(1)}" y="${padT}" width="${slotW.toFixed(1)}" height="${plotH}" class="vstats-bar-hit" />
            ${
              vh > 0
                ? `<rect x="${bx.toFixed(1)}" y="${by.toFixed(1)}" width="${barW.toFixed(1)}" height="${vh.toFixed(1)}" rx="${radius}" class="vstats-bar-views" />`
                : `<rect x="${bx.toFixed(1)}" y="${(padT + plotH - 2).toFixed(1)}" width="${barW.toFixed(1)}" height="2" rx="1" class="vstats-bar-zero" />`
            }
            ${
              uh > 0
                ? `<rect x="${ux.toFixed(1)}" y="${uy.toFixed(1)}" width="${uniqueW.toFixed(1)}" height="${uh.toFixed(1)}" rx="${Math.max(2, radius - 1)}" class="vstats-bar-unique" />`
                : ''
            }
            ${
              showTopValues && views > 0
                ? `<text x="${cx.toFixed(1)}" y="${Math.max(12, by - 6).toFixed(1)}" text-anchor="middle" class="vstats-svg-val">${esc(ctx, fmtNum(views))}</text>`
                : ''
            }
            ${
              showLabel
                ? `<text x="${cx.toFixed(1)}" y="${svgH - 10}" text-anchor="middle" class="vstats-svg-xlabel">${esc(ctx, dayLabel)}</text>`
                : ''
            }
          </g>
        `;
      })
      .join('');

    return `
      <section class="vstats-card vstats-chart-card">
        <div class="vstats-card-head">
          <div>
            <h3 class="vstats-card-title">Xu hướng lượt xem theo ngày</h3>
            <p class="vstats-card-sub">Di chuột lên từng cột để xem chi tiết ngày (${rangeLabelText(range)})</p>
          </div>
          <div class="vstats-chart-legend" aria-hidden="true">
            <span class="vstats-legend-item"><i class="vstats-legend-dot vstats-legend-views"></i>Lượt xem</span>
            <span class="vstats-legend-item"><i class="vstats-legend-dot vstats-legend-unique"></i>Người duy nhất</span>
          </div>
        </div>
        <div class="vstats-chart-wrap">
          <svg viewBox="0 0 ${svgW} ${svgH}" class="vstats-chart-svg" role="img" aria-label="Biểu đồ lượt truy cập theo ngày">
            ${gridSvg}
            ${barsSvg}
          </svg>
        </div>
      </section>
    `;
  }

  function renderBarListRows(ctx, rows, opts = {}) {
    if (!Array.isArray(rows) || rows.length === 0) {
      return `<div class="vstats-empty-inline">${esc(ctx, opts.emptyText || 'Chưa có dữ liệu.')}</div>`;
    }
    const maxVal = rows.reduce((acc, r) => Math.max(acc, num(r.value)), 0);
    const denom = opts.totalDenom && opts.totalDenom > 0 ? opts.totalDenom : Math.max(1, maxVal);
    return `
      <div class="vstats-rank-list">
        ${rows
          .map((row, idx) => {
            const val = num(row.value);
            const pct = Math.max(val > 0 ? 4 : 0, Math.min(100, Math.round((val / denom) * 100)));
            const toneClass = row.tone ? ` vstats-bar-fill-${row.tone}` : '';
            return `
              <div class="vstats-rank-row">
                <div class="vstats-rank-head">
                  <div class="vstats-rank-name-wrap">
                    ${opts.ranked ? `<span class="vstats-rank-idx">${idx + 1}</span>` : ''}
                    ${row.icon ? `<span class="vstats-rank-ic">${row.icon}</span>` : ''}
                    <div class="vstats-rank-copy">
                      <div class="vstats-rank-name" title="${esc(ctx, row.label)}">${esc(ctx, row.label)}</div>
                      ${row.sub ? `<div class="vstats-rank-sub" title="${esc(ctx, row.sub)}">${esc(ctx, row.sub)}</div>` : ''}
                    </div>
                  </div>
                  <div class="vstats-rank-metric">
                    <span class="vstats-rank-count">${esc(ctx, row.metricText || fmtNum(val))}</span>
                    ${row.metaText ? `<span class="vstats-rank-meta">${esc(ctx, row.metaText)}</span>` : ''}
                  </div>
                </div>
                <div class="vstats-bar-track" aria-hidden="true">
                  <div class="vstats-bar-fill${toneClass}" style="width:${pct}%"></div>
                </div>
              </div>
            `;
          })
          .join('')}
      </div>
    `;
  }

  function renderInsightsGrid(ctx, data) {
    const topPagesRaw = Array.isArray(data?.topPages) ? data.topPages : [];
    const topPages = topPagesRaw.slice(0, 8).map((p) => {
      const pathStr = String(p?.path || '/');
      const labelStr = String(p?.label || '').trim() || friendlyPathLabel(pathStr);
      return {
        label: labelStr,
        sub: labelStr !== pathStr ? pathStr : '',
        value: num(p?.views),
        metricText: `${fmtNum(p?.views)} lượt`,
        metaText: `${fmtNum(p?.unique)} người`,
        tone: 'primary',
      };
    });

    const topItemsRaw = Array.isArray(data?.topItems) ? data.topItems : [];
    const topItems = topItemsRaw.slice(0, 8).map((item) => ({
      label: String(item?.title || item?.itemId || 'Tài liệu không tên').trim(),
      value: num(item?.opens),
      metricText: `${fmtNum(item?.opens)} mở`,
      metaText: `${fmtNum(item?.unique)} người`,
      tone: 'amber',
    }));

    const dev = data?.devices || {};
    const mobileCount = num(dev.mobile);
    const desktopCount = num(dev.desktop);
    const tabletCount = num(dev.tablet);
    const devTotal = mobileCount + desktopCount + tabletCount;
    const pctText = (c) => (devTotal > 0 ? `${Math.round((c / devTotal) * 100)}%` : '0%');
    const deviceRows = [
      {
        label: 'Điện thoại',
        icon: VSTATS_ICONS.mobile,
        value: mobileCount,
        metricText: fmtNum(mobileCount),
        metaText: pctText(mobileCount),
        tone: 'primary',
      },
      {
        label: 'Máy tính',
        icon: VSTATS_ICONS.desktop,
        value: desktopCount,
        metricText: fmtNum(desktopCount),
        metaText: pctText(desktopCount),
        tone: 'ok',
      },
      {
        label: 'Máy tính bảng',
        icon: VSTATS_ICONS.tablet,
        value: tabletCount,
        metricText: fmtNum(tabletCount),
        metaText: pctText(tabletCount),
        tone: 'amber',
      },
    ];

    const referrersRaw = Array.isArray(data?.referrers) ? data.referrers : [];
    const referrerRows = referrersRaw.slice(0, 6).map((r) => ({
      label: String(r?.source || 'Trực tiếp').trim() || 'Trực tiếp',
      icon: VSTATS_ICONS.globe,
      value: num(r?.views),
      metricText: `${fmtNum(r?.views)} lượt`,
      tone: 'primary',
    }));

    const locationsRaw = Array.isArray(data?.locations) ? data.locations : [];
    const locationRows = locationsRaw.slice(0, 6).map((loc) => ({
      label: String(loc?.label || 'Không xác định').trim() || 'Không xác định',
      icon: VSTATS_ICONS.pin,
      value: num(loc?.views),
      metricText: `${fmtNum(loc?.views)} lượt`,
      tone: 'ok',
    }));

    return `
      <section class="vstats-insights-grid">
        <div class="vstats-card vstats-insight-card">
          <div class="vstats-subblock">
            <div class="vstats-card-head vstats-card-head-tight">
              <h3 class="vstats-card-title">Trang được xem nhiều nhất</h3>
              <span class="vstats-count-pill">${fmtNum(topPagesRaw.length)}</span>
            </div>
            ${renderBarListRows(ctx, topPages, {
              ranked: true,
              emptyText: 'Chưa có dữ liệu trang được xem.',
            })}
          </div>

          <div class="vstats-divider"></div>

          <div class="vstats-subblock">
            <div class="vstats-card-head vstats-card-head-tight">
              <h3 class="vstats-card-title">Tài liệu / Trò chơi mở nhiều nhất</h3>
              <span class="vstats-count-pill">${fmtNum(topItemsRaw.length)}</span>
            </div>
            ${renderBarListRows(ctx, topItems, {
              ranked: true,
              emptyText: 'Chưa có lượt mở tài liệu hoặc trò chơi nào.',
            })}
          </div>
        </div>

        <div class="vstats-card vstats-insight-card">
          <div class="vstats-subblock">
            <div class="vstats-card-head vstats-card-head-tight">
              <h3 class="vstats-card-title">Thiết bị</h3>
              <span class="vstats-count-pill">${fmtNum(devTotal)} lượt</span>
            </div>
            ${renderBarListRows(ctx, deviceRows, {
              totalDenom: devTotal || 1,
              emptyText: 'Chưa có dữ liệu thiết bị.',
            })}
          </div>

          <div class="vstats-divider"></div>

          <div class="vstats-subblock">
            <div class="vstats-card-head vstats-card-head-tight">
              <h3 class="vstats-card-title">Nguồn truy cập</h3>
              <span class="vstats-count-pill">${fmtNum(referrersRaw.length)}</span>
            </div>
            ${renderBarListRows(ctx, referrerRows, {
              emptyText: 'Chưa có dữ liệu nguồn truy cập.',
            })}
          </div>

          <div class="vstats-divider"></div>

          <div class="vstats-subblock">
            <div class="vstats-card-head vstats-card-head-tight">
              <h3 class="vstats-card-title">Khu vực</h3>
              <span class="vstats-count-pill">${fmtNum(locationsRaw.length)}</span>
            </div>
            ${renderBarListRows(ctx, locationRows, {
              emptyText: 'Chưa có dữ liệu khu vực.',
            })}
          </div>
        </div>
      </section>
    `;
  }

  function renderVisitorIdentity(ctx, visit) {
    const role = String(visit?.userRole || '').toLowerCase();
    const userName = String(visit?.userName || '').trim();
    const userClass = String(visit?.userClass || '').trim();

    if (role === 'student') {
      return `
        <div class="vstats-who">
          <span class="vstats-role-badge vstats-role-student">${esc(ctx, userName || 'Học sinh')}</span>
          ${userClass ? `<span class="vstats-class-pill">${esc(ctx, userClass)}</span>` : ''}
        </div>
      `;
    }
    if (role === 'teacher') {
      return `
        <div class="vstats-who">
          <span class="vstats-role-badge vstats-role-teacher">Giáo viên${userName ? ` · ${esc(ctx, userName)}` : ''}</span>
        </div>
      `;
    }
    return `
      <div class="vstats-who">
        <span class="vstats-role-badge vstats-role-guest">Khách vãng lai</span>
      </div>
    `;
  }

  function renderVisitAction(ctx, visit) {
    const evType = String(visit?.eventType || 'pageview').toLowerCase();
    if (evType === 'item_open') {
      const title = String(visit?.itemTitle || visit?.itemId || 'Tài liệu / Trò chơi').trim();
      return `
        <div class="vstats-action">
          <span class="vstats-event-tag vstats-event-open">Mở</span>
          <span class="vstats-action-text" title="Mở: ${esc(ctx, title)}">Mở: ${esc(ctx, title)}</span>
        </div>
      `;
    }
    const pathStr = String(visit?.path || '/').trim() || '/';
    const pageTitle = String(visit?.pageTitle || '').trim() || friendlyPathLabel(pathStr);
    const showPathSub = pageTitle !== pathStr;
    return `
      <div class="vstats-action">
        <span class="vstats-event-tag vstats-event-page">Xem</span>
        <div class="vstats-action-copy">
          <span class="vstats-action-text" title="${esc(ctx, pageTitle)}">${esc(ctx, pageTitle)}</span>
          ${showPathSub ? `<span class="vstats-action-path" title="${esc(ctx, pathStr)}">${esc(ctx, pathStr)}</span>` : ''}
        </div>
      </div>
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

    const filterPillsHtml = ROLE_FILTERS.map((f) => {
      const active = st.roleFilter === f.key;
      return `
        <button
          type="button"
          class="vstats-pill-btn${active ? ' is-active' : ''}"
          data-vstats-role="${f.key}"
          aria-pressed="${active ? 'true' : 'false'}"
        >${f.label}</button>
      `;
    }).join('');

    const rowsHtml =
      filtered.length === 0
        ? `<div class="vstats-empty-inline vstats-empty-log">Chưa có lượt truy cập nào khớp với bộ lọc hiện tại.</div>`
        : `
          <div class="vstats-log-list" role="list">
            ${filtered
              .map((v) => {
                const clockStr = formatClockDate(v?.visitedAt);
                const relHint = formatRelativeHint(v?.visitedAt);
                const devText = deviceLabel(v?.deviceType);
                const browserText = String(v?.browser || '').trim();
                const devMeta = browserText ? `${devText} · ${browserText}` : devText;
                const refText = String(v?.referrer || '').trim();
                const city = String(v?.city || '').trim();
                const country = String(v?.country || '').trim();
                const locParts = [city, country].filter(Boolean);
                const locText = locParts.join(', ');

                return `
                  <article class="vstats-log-row" role="listitem">
                    <div class="vstats-log-main">
                      ${renderVisitorIdentity(ctx, v)}
                      ${renderVisitAction(ctx, v)}
                    </div>
                    <div class="vstats-log-meta">
                      <span class="vstats-meta-chip vstats-meta-time" title="${esc(ctx, clockStr)}">
                        ${esc(ctx, clockStr || v?.dayKey || '—')}${relHint ? ` <em>(${esc(ctx, relHint)})</em>` : ''}
                      </span>
                      <span class="vstats-meta-chip">${esc(ctx, devMeta)}</span>
                      ${refText ? `<span class="vstats-meta-chip">Nguồn: ${esc(ctx, refText)}</span>` : ''}
                      ${locText ? `<span class="vstats-meta-chip">${esc(ctx, locText)}</span>` : ''}
                    </div>
                  </article>
                `;
              })
              .join('')}
          </div>
        `;

    return `
      <section class="vstats-card vstats-log-card">
        <div class="vstats-card-head vstats-log-head">
          <div class="vstats-log-title-wrap">
            <h3 class="vstats-card-title">Lượt truy cập gần đây</h3>
            <span class="vstats-count-pill">${fmtNum(filtered.length)}</span>
          </div>
          <div class="vstats-pill-group" role="group" aria-label="Lọc theo đối tượng truy cập">
            ${filterPillsHtml}
          </div>
        </div>
        ${rowsHtml}
      </section>
    `;
  }

  function render(ctx) {
    const st = ensureState(ctx);
    const data = st.data;
    const onlineNow = num(data?.summary?.onlineNow);
    const updatedClock = formatTimeShort(data?.generatedAt);

    const rangePillsHtml = RANGES.map((r) => {
      const active = st.range === r.key;
      return `
        <button
          type="button"
          class="vstats-pill-btn${active ? ' is-active' : ''}"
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
        <div class="vstats-content-wrap${st.loading ? ' is-refreshing' : ''}">
          ${renderKpiCards(data?.summary, st.range)}
          ${renderDailyChart(ctx, data?.dailySeries, st.range)}
          ${renderInsightsGrid(ctx, data)}
          ${renderRecentVisitsCard(ctx, st, data)}
        </div>
      `;
    }

    return `
      <div class="accadmin-shell vstats-shell" data-vstats-root="1">
        <header class="vstats-header">
          <div class="vstats-header-left">
            <div class="vstats-title-row">
              <h2 class="vstats-title">Thống kê lượt truy cập</h2>
              <span class="vstats-live-pill" aria-live="polite">
                <span class="vstats-live-dot" aria-hidden="true"></span>
                <span>${fmtNum(onlineNow)} đang xem</span>
              </span>
            </div>
            <p class="vstats-subtitle">
              Theo dõi lượt xem trang, học sinh đang hoạt động và tài liệu được mở nhiều nhất.${
                updatedClock ? ` <span class="vstats-updated-at">Cập nhật lúc ${esc(ctx, updatedClock)}</span>` : ''
              }
            </p>
          </div>

          <div class="vstats-controls">
            <div class="vstats-pill-group" role="group" aria-label="Khoảng thời gian thống kê">
              ${rangePillsHtml}
            </div>

            <label class="vstats-toggle-label" for="vstats-include-teacher">
              <input
                type="checkbox"
                id="vstats-include-teacher"
                class="vstats-toggle-input"
                ${st.includeTeacher ? 'checked' : ''}
                ${st.loading ? 'disabled' : ''}
              />
              <span class="vstats-toggle-track" aria-hidden="true"></span>
              <span class="vstats-toggle-text">Tính cả lượt của cô</span>
            </label>

            <button
              type="button"
              id="vstats-refresh-btn"
              class="vstats-btn-secondary${st.loading ? ' is-spinning' : ''}"
              ${st.loading ? 'disabled' : ''}
            >
              ${VSTATS_ICONS.refresh}
              <span>${st.loading ? 'Đang tải...' : 'Làm mới'}</span>
            </button>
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
        ctx.render();
      };
    });
  }

  global.MS_MAI_ANALYTICS_STUDIO = {
    createInitialState,
    render,
    bind,
  };
})(window);
