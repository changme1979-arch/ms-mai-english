(function (global) {
  'use strict';

  const SESSION_KEY = 'ms_mai_session_v2';
  const THEME_STORAGE_KEY = 'ms_mai_theme_prefs_v1';
  const USER_SETTINGS_KEY = 'ms_mai_user_settings_v1';
  const COOKIE_CONSENT_KEY = 'ms_mai_cookie_consent';
  const GOOGLE_CLIENT_ID = '1077738374736-g5n01kbo8b7jdkgfbu1mp4fjv41sks9f.apps.googleusercontent.com';
  const ASSET_VERSION = String(global.__MS_MAI_ASSET_V || '20261219e');
  const TTS_RATE_CHOICES = [0.6, 0.8, 1.0, 1.3, 1.6];

  const DEFAULT_USER_SETTINGS = {
    colorMode: 'light',
    theme: 'cobalt',
    fontScale: 'normal',
    workspaceBgEnabled: true,
    reducedMotion: false,
    ttsAccent: 'en-US',
    ttsRate: 1.0,
    heroBgMode: 'bus',
  };

  const THEME_OPTIONS = [
    { id: 'cobalt', name: 'Xanh Đại Dương', primary: '#155E94' },
    { id: 'emerald', name: 'Ngọc Lục Bảo', primary: '#15803D' },
    { id: 'crimson', name: 'Hồng Ngọc', primary: '#B41625' },
  ];

  const SECTION_TITLES = {
    appearance: 'Giao diện & Màu sắc',
    display: 'Hiển thị & Bố cục',
    audio: 'Âm thanh & Giọng đọc',
    data: 'Sao lưu & Đồng bộ',
    legal: 'Chính sách & Điều khoản',
    guide: 'Hướng dẫn & Trợ giúp',
  };

  function shouldBootFullAppImmediately() {
    try {
      const rawSess = sessionStorage.getItem(SESSION_KEY) || localStorage.getItem(SESSION_KEY);
      if (rawSess) {
        const parsed = JSON.parse(rawSess);
        if (parsed && parsed.sessionToken && parsed.currentUser) return true;
      }
    } catch {}
    try {
      const sp = new URLSearchParams(global.location.search || '');
      const hash = String(global.location.hash || '');
      if (sp.has('exam') || sp.has('error') || hash.includes('access_token=') || hash.includes('error=')) {
        return true;
      }
    } catch {}
    return false;
  }

  let appScriptLoading = null;
  const entryAbortCtrl = typeof AbortController === 'function' ? new AbortController() : null;

  function loadFullApp() {
    if (appScriptLoading) return appScriptLoading;
    try {
      entryAbortCtrl?.abort();
    } catch {}
    appScriptLoading = new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = `/js/app.js?v=${encodeURIComponent(ASSET_VERSION)}`;
      s.async = false;
      s.onload = () => resolve(true);
      s.onerror = () => {
        appScriptLoading = null;
        reject(new Error('Không thể tải giao diện lớp học. Vui lòng thử tải lại trang.'));
      };
      document.body.appendChild(s);
    });
    return appScriptLoading;
  }

  if (shouldBootFullAppImmediately()) {
    loadFullApp().catch(() => {});
    return;
  }

  // --- Cookie / Storage Consent State ---
  let memoryCookieConsent = '';
  try {
    memoryCookieConsent =
      sessionStorage.getItem(COOKIE_CONSENT_KEY) || localStorage.getItem(COOKIE_CONSENT_KEY) || '';
  } catch {}

  function isStorageConsentDeclined() {
    if (memoryCookieConsent === 'declined') return true;
    try {
      return (
        sessionStorage.getItem(COOKIE_CONSENT_KEY) === 'declined' ||
        localStorage.getItem(COOKIE_CONSENT_KEY) === 'declined'
      );
    } catch {
      return false;
    }
  }

  function clearDeclinedLocalStorage() {
    try {
      [
        SESSION_KEY,
        THEME_STORAGE_KEY,
        USER_SETTINGS_KEY,
        'ms_mai_course_progress_v1',
        COOKIE_CONSENT_KEY,
      ].forEach((k) => localStorage.removeItem(k));
    } catch {}
  }

  let memUserSettings = null;
  let memThemePrefs = null;

  function loadInitialSettings() {
    if (!isStorageConsentDeclined()) {
      try {
        const raw = localStorage.getItem(USER_SETTINGS_KEY);
        if (raw) return { ...DEFAULT_USER_SETTINGS, ...JSON.parse(raw) };
      } catch {}
    }
    return { ...DEFAULT_USER_SETTINGS };
  }

  function readUserSettings() {
    if (!memUserSettings) memUserSettings = loadInitialSettings();
    return { ...DEFAULT_USER_SETTINGS, ...memUserSettings };
  }

  function saveUserSettings(patch) {
    const next = { ...readUserSettings(), ...patch };
    memUserSettings = next;
    if (!isStorageConsentDeclined()) {
      try {
        localStorage.setItem(USER_SETTINGS_KEY, JSON.stringify(next));
      } catch {}
    }
    applyDomPrefs(next);
    return next;
  }

  function readThemePrefs() {
    if (memThemePrefs) return memThemePrefs;
    if (!isStorageConsentDeclined()) {
      try {
        const raw = localStorage.getItem(THEME_STORAGE_KEY);
        if (raw) {
          const p = JSON.parse(raw);
          if (p && typeof p === 'object') {
            memThemePrefs = p;
            return p;
          }
        }
      } catch {}
    }
    return { activeFallback: readUserSettings().theme || 'cobalt', byUser: {}, userChosen: false };
  }

  function saveThemeId(themeId) {
    const valid = ['cobalt', 'emerald', 'crimson'].includes(themeId) ? themeId : 'cobalt';
    const next = { ...readThemePrefs(), activeFallback: valid, userChosen: true };
    memThemePrefs = next;
    if (!isStorageConsentDeclined()) {
      try {
        localStorage.setItem(THEME_STORAGE_KEY, JSON.stringify(next));
      } catch {}
    }
    saveUserSettings({ theme: valid });
  }

  function normalizeTtsRate(val) {
    const n = Number(val);
    if (!Number.isFinite(n)) return 1.0;
    let best = 1.0;
    let diff = Infinity;
    for (const c of TTS_RATE_CHOICES) {
      const d = Math.abs(c - n);
      if (d < diff) {
        diff = d;
        best = c;
      }
    }
    return best;
  }

  function formatTtsRateLabel(rate) {
    const n = normalizeTtsRate(rate);
    return Number.isInteger(n) ? `${n}.0x` : `${n}x`;
  }

  function applyDomPrefs(us = readUserSettings()) {
    const root = document.documentElement;
    const theme = ['cobalt', 'emerald', 'crimson'].includes(us.theme) ? us.theme : 'cobalt';
    root.setAttribute('data-theme', theme);
    root.setAttribute('data-color-mode', us.colorMode === 'dark' ? 'dark' : 'light');
    root.setAttribute('data-workspace-bg', us.workspaceBgEnabled === false ? 'solid' : 'image');
    if (us.fontScale === 'large' || us.fontScale === 'xlarge') {
      root.setAttribute('data-font-scale', us.fontScale);
    } else {
      root.removeAttribute('data-font-scale');
    }
    if (us.reducedMotion) {
      root.setAttribute('data-reduced-motion', '1');
    } else {
      root.removeAttribute('data-reduced-motion');
    }
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function showToast(msg, type = 'info') {
    const root = document.getElementById('toast-root');
    if (!root) return;
    const el = document.createElement('div');
    el.className = `toast-item toast-${type}`;
    el.textContent = String(msg || '');
    root.innerHTML = '';
    root.appendChild(el);
    setTimeout(() => {
      if (el.parentNode) el.remove();
    }, 3200);
  }

  const ICONS = {
    settings: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.325.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 0 1 1.37.49l1.296 2.247a1.125 1.125 0 0 1-.26 1.431l-1.003.827c-.293.241-.438.613-.43.992a7.723 7.723 0 0 1 0 .255c-.008.378.137.75.43.991l1.004.827c.424.35.534.955.26 1.43l-1.298 2.247a1.125 1.125 0 0 1-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.47 6.47 0 0 1-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.019-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 0 1-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 0 1-1.369-.49l-1.297-2.247a1.125 1.125 0 0 1 .26-1.431l1.004-.827c.292-.24.437-.613.43-.991a6.932 6.932 0 0 1 0-.255c.007-.38-.138-.751-.43-.992l-1.004-.827a1.125 1.125 0 0 1-.26-1.43l1.297-2.247a1.125 1.125 0 0 1 1.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.086.22-.128.332-.183.582-.495.644-.869l.214-1.28Z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"/></svg>`,
    sun: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>`,
    moon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`,
    palette: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.65-.75 1.65-1.69 0-.43-.18-.83-.44-1.12-.29-.29-.44-.65-.44-1.13a1.64 1.64 0 0 1 1.67-1.67h2c3.05 0 5.55-2.5 5.55-5.55C21.97 6.01 17.46 2 12 2z"/></svg>`,
    sliders: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="2" y1="14" x2="6" y2="14"/><line x1="10" y1="8" x2="14" y2="8"/><line x1="18" y1="16" x2="22" y2="16"/></svg>`,
    volume: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`,
    database: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>`,
    lock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
    helpCircle: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
    login: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/></svg>`,
    search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
    backArrow: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>`,
    chevronRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4"><polyline points="9 18 15 12 9 6"/></svg>`,
    check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4"><polyline points="20 6 9 17 4 12"/></svg>`,
    shield: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
    mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
    hourglass: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-7 h-7"><path d="M5 22h14M5 2h14M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2"/></svg>`,
    play: `<svg viewBox="0 0 24 24" fill="currentColor" class="w-3.5 h-3.5"><polygon points="6 4 20 12 6 20 6 4"/></svg>`,
    googleLogo: `<svg viewBox="0 0 24 24" class="w-5 h-5" aria-hidden="true"><path fill="#EA4335" d="M12 10.2v3.9h5.4c-.2 1.2-1.4 3.6-5.4 3.6-3.3 0-6-2.7-6-6s2.7-6 6-6c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.7 3.1 14.6 2 12 2 6.5 2 2 6.5 2 12s4.5 10 10 10c5.8 0 9.6-4.1 9.6-9.8 0-.7-.1-1.2-.2-1.8H12z"/><path fill="#4285F4" d="M21.4 10.4H12v3.9h5.4c-.5 1.8-2 3.4-5.4 3.4v3.9c5.8 0 9.6-4.1 9.6-9.8 0-.7-.1-1.2-.2-1.4z" opacity="0.25"/></svg>`,
  };

  const state = {
    screen: 'welcome',
    heroBgMode: 'bus',
    loginBgMode: 'bus',
    loginSubmitting: false,
    loginError: '',
    socialFlow: null,
    pushedLoginHistory: false,
    settingsSection: 'appearance',
    settingsMobView: 'menu',
    settingsSearch: '',
  };

  // --- Modal Helpers ---
  function closeModal() {
    document.documentElement.classList.remove('modal-open');
    document.body.classList.remove('modal-open');
    const mr = document.getElementById('modal-root');
    if (mr) {
      mr.innerHTML = '';
      mr.className = '';
    }
  }

  function openModal(title, bodyHtml, maxWidth = 'max-w-lg', extraPanelClass = '') {
    const mr = document.getElementById('modal-root');
    if (!mr) return;
    document.documentElement.classList.add('modal-open');
    document.body.classList.add('modal-open');
    mr.className = 'relative z-[70]';
    const bodyCls = extraPanelClass ? 'settings-modal-body' : 'p-4 sm:p-6 overflow-y-auto';
    mr.innerHTML = `
      <div class="fixed inset-0 z-[70] flex items-center justify-center modal-backdrop-veil p-2.5 sm:p-4" id="modal-backdrop">
        <div class="modal-card-panel ${extraPanelClass} w-full ${maxWidth} max-h-[90dvh] flex flex-col overflow-hidden" role="dialog" aria-modal="true" aria-labelledby="entry-modal-title">
          <div class="flex items-center justify-between gap-3 px-4 sm:px-6 py-3.5 sm:py-4 border-b border-slate-200 bg-paper-surface shrink-0">
            <h3 id="entry-modal-title" class="text-base sm:text-lg font-extrabold text-ink-navy font-display min-w-0 break-words">${title}</h3>
            <button type="button" id="entry-modal-close" class="w-9 h-9 shrink-0 rounded-full hover:bg-slate-200 flex items-center justify-center text-ink-muted font-bold cursor-pointer" aria-label="Đóng">✕</button>
          </div>
          <div id="entry-modal-body" class="${bodyCls}">${bodyHtml}</div>
        </div>
      </div>
    `;
    document.getElementById('entry-modal-close')?.addEventListener('click', closeModal);
    document.getElementById('modal-backdrop')?.addEventListener('click', (e) => {
      if (e.target.id === 'modal-backdrop') closeModal();
    });
  }

  // --- Guest Settings Modal ---
  function getSettingsItems() {
    const us = readUserSettings();
    const themeObj = THEME_OPTIONS.find((t) => t.id === (us.theme || 'cobalt')) || THEME_OPTIONS[0];
    const modeLabel = us.colorMode === 'dark' ? 'Tối' : 'Sáng';
    const scaleLabel = us.fontScale === 'xlarge' ? '112%' : us.fontScale === 'large' ? '106%' : '100%';
    const accentLabel = us.ttsAccent === 'en-GB' ? 'Anh' : 'Mỹ';
    return [
      { id: 'appearance', title: 'Giao diện & Màu sắc', value: `${modeLabel} · ${themeObj.name}`, icon: ICONS.palette },
      { id: 'display', title: 'Hiển thị & Bố cục', value: scaleLabel, icon: ICONS.sliders },
      { id: 'audio', title: 'Âm thanh & Giọng đọc', value: `${accentLabel} · ${formatTtsRateLabel(us.ttsRate)}`, icon: ICONS.volume },
      { id: 'data', title: 'Sao lưu & Đồng bộ', value: 'Ngoại tuyến', icon: ICONS.database },
      { id: 'legal', title: 'Chính sách & Điều khoản', value: '', icon: ICONS.lock },
      { id: 'guide', title: 'Hướng dẫn & Trợ giúp', value: '', icon: ICONS.helpCircle, accentLink: true },
    ];
  }

  function renderOptRow({ label, desc = '', controlHtml = '', stack = false }) {
    return `
      <div class="settings-option-row ${stack ? 'settings-option-row--stack' : ''}">
        <div class="settings-option-text">
          <span class="settings-option-label">${label}</span>
          ${desc ? `<span class="settings-option-desc">${desc}</span>` : ''}
        </div>
        ${controlHtml}
      </div>
    `;
  }

  function renderDetailHtml() {
    const us = readUserSettings();
    const sec = state.settingsSection;
    const q = (state.settingsSearch || '').trim().toLowerCase();
    let body = '';

    const colorRow = renderOptRow({
      label: 'Chế độ nền',
      controlHtml: `
        <div class="settings-pill-group">
          <button type="button" data-set-color-mode="light" class="settings-pill-btn ${us.colorMode !== 'dark' ? 'is-active' : ''}">${ICONS.sun} <span>Nền sáng</span></button>
          <button type="button" data-set-color-mode="dark" class="settings-pill-btn ${us.colorMode === 'dark' ? 'is-active' : ''}">${ICONS.moon} <span>Nền tối</span></button>
        </div>
      `,
    });

    const themeRow = renderOptRow({
      label: 'Gam màu chủ đạo',
      stack: true,
      controlHtml: `
        <div class="settings-swatch-grid">
          ${THEME_OPTIONS.map((opt) => {
            const isSel = opt.id === (us.theme || 'cobalt');
            return `
              <button type="button" data-choose-theme="${opt.id}" class="settings-swatch-btn ${isSel ? 'is-active' : ''}" aria-pressed="${isSel}">
                <span class="settings-swatch-dot" style="background:${opt.primary};"></span>
                <span class="settings-swatch-name">${opt.name}</span>
                ${isSel ? `<span class="settings-swatch-check">${ICONS.check}</span>` : ''}
              </button>
            `;
          }).join('')}
        </div>
      `,
    });

    const bgRow = renderOptRow({
      label: 'Nền ảnh đồi cỏ trong lớp học',
      desc: 'Hiển thị hình nền đồi cỏ dịu mắt bên trong lớp học (khi tắt sẽ dùng nền màu trơn mặc định)',
      controlHtml: `
        <div class="settings-pill-group">
          <span class="settings-badge">${us.workspaceBgEnabled !== false ? 'Đang bật' : 'Nền mặc định'}</span>
          <button type="button" id="toggle-workspace-bg" class="settings-switch ${us.workspaceBgEnabled !== false ? 'is-on' : ''}" role="switch" aria-checked="${us.workspaceBgEnabled !== false}" aria-label="Nền ảnh đồi cỏ"></button>
        </div>
      `,
    });

    const fontRow = renderOptRow({
      label: 'Cỡ chữ hiển thị',
      controlHtml: `
        <div class="settings-pill-group">
          ${[
            { id: 'normal', label: '100%' },
            { id: 'large', label: '106%' },
            { id: 'xlarge', label: '112%' },
          ].map((f) => `<button type="button" data-set-font-scale="${f.id}" class="settings-pill-btn ${us.fontScale === f.id ? 'is-active' : ''}">${f.label}</button>`).join('')}
        </div>
      `,
    });

    const motionRow = renderOptRow({
      label: 'Giảm hiệu ứng chuyển động',
      controlHtml: `<button type="button" id="toggle-reduced-motion" class="settings-switch ${us.reducedMotion ? 'is-on' : ''}" role="switch" aria-checked="${Boolean(us.reducedMotion)}" aria-label="Giảm hiệu ứng chuyển động"></button>`,
    });

    const ttsAccentRow = renderOptRow({
      label: 'Giọng đọc Tiếng Anh',
      desc: 'Áp dụng khi bấm nghe phát âm từ vựng hoặc câu mẫu.',
      controlHtml: `
        <div class="settings-pill-group">
          <button type="button" data-set-tts-accent="en-US" class="settings-pill-btn ${us.ttsAccent !== 'en-GB' ? 'is-active' : ''}">Anh - Mỹ</button>
          <button type="button" data-set-tts-accent="en-GB" class="settings-pill-btn ${us.ttsAccent === 'en-GB' ? 'is-active' : ''}">Anh - Anh</button>
          <div class="settings-tts-actions">
            <button type="button" id="btn-test-tts" class="settings-pill-btn settings-pill-action">${ICONS.play} <span>Nghe thử</span></button>
            <button type="button" id="btn-stop-test-tts" class="settings-pill-btn">Dừng</button>
          </div>
        </div>
      `,
    });

    const ttsRateRow = renderOptRow({
      label: 'Tốc độ đọc',
      controlHtml: `
        <div class="settings-pill-group">
          ${TTS_RATE_CHOICES.map((r) => `<button type="button" data-set-tts-rate="${r}" class="settings-pill-btn ${normalizeTtsRate(us.ttsRate) === r ? 'is-active' : ''}">${formatTtsRateLabel(r)}</button>`).join('')}
        </div>
      `,
    });

    const syncRow = renderOptRow({
      label: 'Đồng bộ dữ liệu máy chủ',
      desc: 'Cần đăng nhập tài khoản lớp học để đồng bộ đám mây.',
      controlHtml: `<button type="button" id="btn-settings-sync-now" class="settings-pill-btn" disabled>Đồng bộ ngay</button>`,
    });

    const resetRow = renderOptRow({
      label: 'Khôi phục cài đặt mặc định',
      controlHtml: `<button type="button" data-reset-prefs="1" class="settings-pill-btn">Đặt lại</button>`,
    });

    if (q) {
      const blocks = [
        { k: 'che do nen sang toi dark light', html: colorRow },
        { k: 'gam mau theme xanh dai duong ngoc luc bao hong ngoc', html: themeRow },
        { k: 'co chu hien thi font', html: fontRow },
        { k: 'giong doc am thanh anh my toc do tts', html: ttsAccentRow + ttsRateRow },
        { k: 'dong bo du lieu dat lai mac dinh', html: syncRow + resetRow },
      ].filter((b) => b.k.includes(q) || b.html.toLowerCase().includes(q));
      body = blocks.length
        ? `<div class="settings-detail-stack"><div class="settings-group-card">${blocks.map((b) => b.html).join('')}</div></div>`
        : `<div class="settings-empty-search"><p>Không tìm thấy mục cài đặt phù hợp với "${escapeHtml(q)}".</p></div>`;
    } else if (sec === 'display') {
      body = `<div class="settings-detail-stack"><div class="settings-group-card">${fontRow}${bgRow}${motionRow}</div></div>`;
    } else if (sec === 'audio') {
      body = `<div class="settings-detail-stack"><div class="settings-group-card">${ttsAccentRow}${ttsRateRow}</div></div>`;
    } else if (sec === 'data') {
      body = `<div class="settings-detail-stack"><div class="settings-group-label">Đồng bộ &amp; Mặc định</div><div class="settings-group-card">${syncRow}${resetRow}</div></div>`;
    } else if (sec === 'legal') {
      body = `
        <div class="settings-detail-stack settings-legal-content">
          <div class="settings-group-label">Chính sách bảo mật &amp; Điều khoản</div>
          <div class="settings-group-card"><div class="p-4 space-y-2 text-xs sm:text-sm leading-relaxed text-ink-navy">
            <p><b>Ms. Mai Huynh English</b> chỉ thu thập thông tin cần thiết để học sinh vào lớp bằng Google (tên, email, lớp học, kết quả học tập).</p>
            <p>Nếu chọn <b>Chấp nhận</b> bộ nhớ trình duyệt, tùy chọn giao diện sẽ được lưu trên máy. Nếu chọn <b>Từ chối</b>, cài đặt chỉ áp dụng tạm thời trong phiên này.</p>
            <p>Liên hệ Cô Mai Huỳnh: <a href="mailto:huynhmai.edu@gmail.com" class="font-bold underline" style="color: var(--color-accent);">huynhmai.edu@gmail.com</a>.</p>
          </div></div>
        </div>
      `;
    } else if (sec === 'guide') {
      body = `
        <div class="settings-detail-stack">
          <div class="settings-group-card">
            ${renderOptRow({ label: 'Đổi màu &amp; Chế độ nền', desc: 'Chuyển Nền sáng / Nền tối và chọn gam màu Xanh Đại Dương, Ngọc Lục Bảo hoặc Hồng Ngọc.' })}
            ${renderOptRow({ label: 'Hỗ trợ tài khoản lớp học', desc: 'Cần thêm email hoặc xin mã lớp, nhắn Cô Mai Huỳnh qua <a href="mailto:huynhmai.edu@gmail.com" class="font-bold underline" style="color: var(--color-accent);">huynhmai.edu@gmail.com</a>.' })}
          </div>
        </div>
      `;
    } else {
      body = `<div class="settings-detail-stack"><div class="settings-group-card">${colorRow}${themeRow}${bgRow}</div></div>`;
    }

    const title = q ? 'Kết quả tìm kiếm' : SECTION_TITLES[sec] || 'Cài đặt';
    return `
      <div class="settings-subpage-bar">
        <button type="button" id="btn-settings-back" class="settings-back-btn" aria-label="Quay lại danh sách cài đặt">${ICONS.backArrow}</button>
        <h4 class="settings-subpage-title">${escapeHtml(title)}</h4>
      </div>
      ${body}
    `;
  }

  function renderSettingsModalShell() {
    const items = getSettingsItems();
    const isListMob = !state.settingsSearch.trim() && state.settingsMobView !== 'detail';
    const bodyHtml = `
      <div id="settings-shell" class="settings-modal-shell ${isListMob ? 'is-mobile-list' : 'is-mobile-detail'}">
        <aside class="settings-nav-pane" aria-label="Danh mục cài đặt">
          <div class="settings-search-wrap">
            <div class="settings-search-pill">
              <span class="settings-search-icon" aria-hidden="true">${ICONS.search}</span>
              <input id="settings-search-input" class="settings-search-input" type="search" value="${escapeHtml(state.settingsSearch)}" placeholder="Tìm trong cài đặt" autocomplete="off" />
            </div>
          </div>
          <div class="settings-menu-card" role="navigation">
            ${items.map((it) => `
              <button type="button" data-settings-section="${it.id}" class="settings-menu-row ${state.settingsSection === it.id ? 'is-active' : ''} ${it.accentLink ? 'is-accent-link' : ''}">
                <span class="settings-row-icon" aria-hidden="true">${it.icon}</span>
                <span class="settings-row-main"><span class="settings-row-title">${escapeHtml(it.title)}</span></span>
                ${it.value ? `<span class="settings-row-value">${escapeHtml(it.value)}</span>` : ''}
                <span class="settings-row-chevron" aria-hidden="true">${ICONS.chevronRight}</span>
              </button>
            `).join('')}
          </div>
          <button type="button" id="btn-settings-goto-login" class="settings-logout-card settings-login-card">${ICONS.login}<span>Đăng nhập tài khoản</span></button>
        </aside>
        <section id="settings-detail-pane" class="settings-detail-pane">${renderDetailHtml()}</section>
      </div>
    `;
    openModal('Cài đặt', bodyHtml, 'max-w-4xl', 'settings-modal-panel');
    bindSettingsEvents();
  }

  function openSettingsModal(section = 'appearance', opts = {}) {
    if (section === 'menu') {
      state.settingsMobView = 'menu';
    } else if (section) {
      state.settingsSection = section;
      state.settingsMobView = opts.mobileView || 'detail';
    }
    state.settingsSearch = '';
    renderSettingsModalShell();
  }

  function bindSettingsEvents() {
    const shell = document.getElementById('settings-shell');
    if (!shell) return;
    shell.querySelectorAll('[data-settings-section]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.settingsSection = btn.getAttribute('data-settings-section') || 'appearance';
        state.settingsMobView = 'detail';
        state.settingsSearch = '';
        renderSettingsModalShell();
      });
    });
    document.getElementById('btn-settings-back')?.addEventListener('click', () => {
      state.settingsMobView = 'menu';
      state.settingsSearch = '';
      renderSettingsModalShell();
    });
    const si = document.getElementById('settings-search-input');
    if (si) {
      si.addEventListener('input', (e) => {
        state.settingsSearch = String(e.target.value || '');
        const dp = document.getElementById('settings-detail-pane');
        if (dp) {
          dp.innerHTML = renderDetailHtml();
          bindSettingsEvents();
        }
      });
    }
    shell.querySelectorAll('[data-set-color-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.getAttribute('data-set-color-mode') === 'dark' ? 'dark' : 'light';
        saveUserSettings({ colorMode: mode });
        renderSettingsModalShell();
        render();
        showToast(mode === 'dark' ? 'Đã bật giao diện Nền tối dịu mắt.' : 'Đã chuyển về Nền sáng.', 'success');
      });
    });
    shell.querySelectorAll('[data-choose-theme]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-choose-theme');
        saveThemeId(id);
        renderSettingsModalShell();
        render();
      });
    });
    shell.querySelectorAll('[data-set-font-scale]').forEach((btn) => {
      btn.addEventListener('click', () => {
        saveUserSettings({ fontScale: btn.getAttribute('data-set-font-scale') });
        renderSettingsModalShell();
      });
    });
    document.getElementById('toggle-workspace-bg')?.addEventListener('click', () => {
      const cur = readUserSettings().workspaceBgEnabled !== false;
      saveUserSettings({ workspaceBgEnabled: !cur });
      renderSettingsModalShell();
    });
    document.getElementById('toggle-reduced-motion')?.addEventListener('click', () => {
      const cur = Boolean(readUserSettings().reducedMotion);
      saveUserSettings({ reducedMotion: !cur });
      renderSettingsModalShell();
    });
    shell.querySelectorAll('[data-set-tts-accent]').forEach((btn) => {
      btn.addEventListener('click', () => {
        saveUserSettings({ ttsAccent: btn.getAttribute('data-set-tts-accent') });
        renderSettingsModalShell();
      });
    });
    shell.querySelectorAll('[data-set-tts-rate]').forEach((btn) => {
      btn.addEventListener('click', () => {
        saveUserSettings({ ttsRate: normalizeTtsRate(btn.getAttribute('data-set-tts-rate')) });
        renderSettingsModalShell();
      });
    });
    document.getElementById('btn-test-tts')?.addEventListener('click', () => {
      try {
        const us = readUserSettings();
        global.speechSynthesis?.cancel?.();
        const utt = new SpeechSynthesisUtterance('Hello! Welcome to Ms. Mai Huynh English class.');
        utt.lang = us.ttsAccent === 'en-GB' ? 'en-GB' : 'en-US';
        utt.rate = normalizeTtsRate(us.ttsRate);
        global.speechSynthesis?.speak?.(utt);
      } catch {}
    });
    document.getElementById('btn-stop-test-tts')?.addEventListener('click', () => {
      try {
        global.speechSynthesis?.cancel?.();
      } catch {}
    });
    shell.querySelectorAll('[data-reset-prefs]').forEach((btn) => {
      btn.addEventListener('click', () => {
        saveUserSettings({ ...DEFAULT_USER_SETTINGS });
        saveThemeId('cobalt');
        renderSettingsModalShell();
        render();
        showToast('Đã đặt lại cài đặt mặc định.', 'success');
      });
    });
    document.getElementById('btn-settings-goto-login')?.addEventListener('click', () => {
      closeModal();
      goToLoginScreen();
    });
  }

  function openLoginHelpModal() {
    openModal(
      'Hướng dẫn đăng nhập lớp học',
      `<div class="space-y-3 text-sm leading-relaxed text-ink-navy">
        <p>Trang web dành riêng cho học sinh lớp Tiếng Anh của <b>Cô Mai Huỳnh</b> và sử dụng <b>đăng nhập bằng Google</b>.</p>
        <ul class="list-disc pl-5 space-y-2">
          <li><b>Bước 1:</b> Nhấn <b>Đăng nhập bằng Google</b> và chọn đúng Gmail đã đăng ký với cô Mai.</li>
          <li><b>Bước 2:</b> Nếu Gmail chưa có trong lớp, nhập <b>Mã tham gia lớp</b> (VD: <code>12A1-K7M2Q9</code>) và <b>Họ và tên thật</b> của em.</li>
          <li><b>Hỗ trợ:</b> Nhắn trực tiếp Cô Mai Huỳnh qua email <a href="mailto:huynhmai.edu@gmail.com" class="font-bold underline" style="color: var(--color-accent);">huynhmai.edu@gmail.com</a>.</li>
        </ul>
      </div>`,
      'max-w-md'
    );
  }

  // --- Screens & Navigation ---
  function goToLoginScreen() {
    if (state.screen !== 'login') {
      try {
        if (global.history?.state?.portalView !== 'login') {
          global.history.pushState({ portalView: 'login' }, '', global.location.href);
          state.pushedLoginHistory = true;
        }
      } catch {}
    }
    state.screen = 'login';
    state.loginError = '';
    state.socialFlow = null;
    render();
  }

  function goToWelcomeScreen(opts = {}) {
    if (!opts.fromPopstate && state.pushedLoginHistory && global.history?.state?.portalView === 'login') {
      state.pushedLoginHistory = false;
      try {
        global.history.back();
        return;
      } catch {}
    }
    state.pushedLoginHistory = false;
    state.screen = 'welcome';
    state.loginError = '';
    state.socialFlow = null;
    render();
  }

  async function handoffLoggedInSession(json) {
    const token = json.sessionToken || json.token || '';
    if (!token || !json.user) return;
    const payload = {
      sessionToken: token,
      currentUser: json.user,
      screen: json.user.role === 'teacher' ? 'teacher' : 'student',
    };
    try {
      sessionStorage.setItem(SESSION_KEY, JSON.stringify(payload));
    } catch {}
    const root = document.getElementById('app');
    if (root) {
      root.innerHTML = `<div class="min-h-screen flex items-center justify-center p-6 text-center"><div class="text-sm font-bold text-ink-navy">Đang mở không gian lớp học Ms. Mai Huynh English...</div></div>`;
    }
    await loadFullApp();
  }

  async function authenticateWithOAuthToken({ provider = 'google', accessToken = '' }) {
    state.loginSubmitting = true;
    state.loginError = '';
    render();
    try {
      const res = await fetch('/api/social/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ provider, accessToken }),
      });
      const json = await res.json().catch(() => ({}));
      state.loginSubmitting = false;

      if (!res.ok || !json.ok) {
        state.loginError = json.error || 'Không thể đăng nhập bằng Google. Vui lòng thử lại.';
        render();
        return;
      }
      if (json.status === 'logged_in') {
        await handoffLoggedInSession(json);
        return;
      }
      state.screen = 'login';
      if (json.status === 'pending_approval') {
        const req = json.request || {};
        state.socialFlow = {
          step: 'pending_approval',
          claimToken: json.claimToken || '',
          email: req.email || json.email || json.socialEmail || '',
          displayName: req.name || json.displayName || '',
          className: req.className || '',
          joinCode: req.joinCode || '',
          request: req,
          loading: false,
          error: '',
        };
      } else {
        state.socialFlow = {
          step: 'not_enrolled',
          claimToken: json.claimToken || '',
          email: json.email || json.socialEmail || json.socialId || '',
          studentFullName: '',
          codeChars: Array(10).fill(''),
          loading: false,
          error: '',
          errorField: '',
        };
      }
      render();
    } catch {
      state.loginSubmitting = false;
      state.loginError = 'Không thể kết nối máy chủ để xác thực. Vui lòng thử lại.';
      render();
    }
  }

  function startGoogleOAuth() {
    state.loginError = '';
    try {
      if (global.google?.accounts?.oauth2) {
        state.loginSubmitting = true;
        render();
        const client = global.google.accounts.oauth2.initTokenClient({
          client_id: GOOGLE_CLIENT_ID,
          scope: 'email profile openid',
          prompt: 'select_account',
          callback: async (tokenResponse) => {
            if (tokenResponse?.error || !tokenResponse?.access_token) {
              state.loginSubmitting = false;
              state.loginError = 'Đăng nhập Google chưa hoàn tất hoặc đã bị hủy.';
              render();
              return;
            }
            await authenticateWithOAuthToken({ provider: 'google', accessToken: tokenResponse.access_token });
          },
          error_callback: () => {
            state.loginSubmitting = false;
            state.loginError = 'Cửa sổ đăng nhập Google đã bị đóng.';
            render();
          },
        });
        client.requestAccessToken();
      } else {
        const redirectUri = `${global.location.origin}${global.location.pathname}`;
        global.location.href = `https://accounts.google.com/o/oauth2/v2/auth?client_id=${encodeURIComponent(
          GOOGLE_CLIENT_ID
        )}&redirect_uri=${encodeURIComponent(
          redirectUri
        )}&response_type=token&scope=${encodeURIComponent('email profile openid')}&prompt=select_account&state=google`;
      }
    } catch {
      state.loginSubmitting = false;
      state.loginError = 'Không thể mở cửa sổ đăng nhập Google.';
      render();
    }
  }

  async function submitJoinCodeRequest() {
    const sf = state.socialFlow;
    if (!sf || sf.step !== 'not_enrolled' || sf.loading) return;
    const cells = Array.from(document.querySelectorAll('.glogin-code-cell'));
    if (cells.length === 10) {
      sf.codeChars = cells.map((el) => String(el.value || '').replace(/[^A-Za-z0-9]/g, '').toUpperCase().slice(0, 1));
    }
    const nameEl = document.getElementById('glogin-student-name');
    if (nameEl) sf.studentFullName = String(nameEl.value || '');
    const trimmedName = String(sf.studentFullName || '').trim();
    const clean = (sf.codeChars || []).join('').replace(/[^A-Za-z0-9]/g, '').toUpperCase();
    if (clean.length < 6) {
      sf.errorField = 'code';
      sf.error = 'Vui lòng nhập đầy đủ mã tham gia lớp mà cô Mai đã gửi (VD: 12A1-K7M2Q9).';
      render();
      document.querySelectorAll('.glogin-code-cell')[0]?.focus();
      return;
    }
    if (trimmedName.length < 2) {
      sf.errorField = 'name';
      sf.error = 'Vui lòng nhập họ và tên thật của em để cô Mai nhận ra và duyệt vào lớp.';
      render();
      document.getElementById('glogin-student-name')?.focus();
      return;
    }
    const formattedCode = clean.length > 4 ? `${clean.slice(0, 4)}-${clean.slice(4)}` : clean;
    sf.loading = true;
    sf.error = '';
    sf.errorField = '';
    render();
    try {
      const res = await fetch('/api/join/request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ claimToken: sf.claimToken || '', joinCode: formattedCode, name: trimmedName }),
      });
      const json = await res.json().catch(() => ({}));
      if (!state.socialFlow) return;
      sf.loading = false;
      if (!res.ok || !json.ok) {
        sf.errorField = res.status === 400 && String(json.error || '').toLowerCase().includes('họ và tên') ? 'name' : 'code';
        sf.error = json.error || 'Mã tham gia lớp chưa chính xác hoặc không còn hiệu lực.';
        render();
        return;
      }
      if (json.status === 'logged_in') {
        await handoffLoggedInSession(json);
        return;
      }
      if (json.status === 'pending_approval') {
        const req = json.request || {};
        state.socialFlow = {
          step: 'pending_approval',
          claimToken: json.claimToken || sf.claimToken || '',
          email: req.email || sf.email || '',
          displayName: req.name || trimmedName,
          className: req.className || '',
          joinCode: req.joinCode || formattedCode,
          request: req,
          loading: false,
          error: '',
        };
        render();
        showToast('Đã gửi yêu cầu vào lớp cho cô Mai!', 'success');
      }
    } catch {
      if (state.socialFlow) {
        state.socialFlow.loading = false;
        state.socialFlow.error = 'Không thể kết nối máy chủ. Vui lòng thử lại.';
        render();
      }
    }
  }

  async function checkJoinApprovalStatus() {
    const sf = state.socialFlow;
    if (!sf || sf.step !== 'pending_approval' || sf.loading) return;
    sf.loading = true;
    sf.error = '';
    render();
    try {
      const res = await fetch('/api/join/check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ claimToken: sf.claimToken || '' }),
      });
      const json = await res.json().catch(() => ({}));
      if (!state.socialFlow) return;
      sf.loading = false;
      if (!res.ok || !json.ok) {
        sf.error = json.error || 'Không thể kiểm tra trạng thái duyệt.';
        render();
        return;
      }
      if (json.status === 'logged_in') {
        await handoffLoggedInSession(json);
        return;
      }
      sf.error = 'Cô Mai chưa duyệt yêu cầu này. Em vui lòng chờ thêm chút nhé.';
      render();
    } catch {
      if (state.socialFlow) {
        state.socialFlow.loading = false;
        state.socialFlow.error = 'Không thể kết nối máy chủ.';
        render();
      }
    }
  }

  function renderStampBadge() {
    return `
      <div class="hero-stamp-badge" aria-hidden="true">
        <svg viewBox="0 0 120 120" class="w-full h-full">
          <defs>
            <path id="stamp-circle-path" d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0" />
          </defs>
          <circle cx="60" cy="60" r="54" fill="var(--color-paper-2)" stroke="var(--color-accent)" stroke-width="2" />
          <text fill="var(--color-accent)" font-size="10.2" font-weight="800" letter-spacing="2.4">
            <textPath href="#stamp-circle-path" startOffset="0%">CÔ MAI ENGLISH • THPT 10-11-12 • </textPath>
          </text>
          <circle cx="60" cy="60" r="18" fill="var(--color-primary)" />
          <path d="M54 60l4 4 8-8" fill="none" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </div>
    `;
  }

  function getHeroBgMode() {
    return 'bus';
  }

  function renderWelcomeScreen() {
    const bgCls = 'hero-bus-bg';
    return `
      <header class="welcome-floating-header">
        <div class="welcome-floating-pill">
          <button type="button" id="brand-home-btn" class="brand-lockup-btn flex items-center gap-2 sm:gap-2.5 text-left cursor-pointer group min-w-0 shrink" aria-label="Ms. Mai Huynh English — Trang chủ cổng lớp học">
            <img src="/assets/logo-mai-160.webp" alt="Ms. Mai Huynh English" class="brand-logo-img shrink-0" />
            <span class="hidden sm:block leading-tight truncate">
              <span class="block text-sm font-extrabold text-ink-navy font-display tracking-tight truncate">Ms. Mai Huynh English</span>
              <span class="block text-xs font-bold text-ink-muted truncate">Lớp học Cô Mai Huỳnh</span>
            </span>
          </button>
          <span class="welcome-nav-divider" aria-hidden="true"></span>
          <div class="welcome-nav-actions">
            <a href="/" class="welcome-nav-settings-btn welcome-nav-home-btn" title="Về trang chủ Ms. Mai Huynh English" aria-label="Về trang chủ">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4 shrink-0" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.8V20a1 1 0 0 0 1 1h4.5v-6h3v6H18a1 1 0 0 0 1-1V9.8"/></svg>
              <span>Trang chủ</span>
            </a>
            <button type="button" data-open-settings="menu" class="welcome-nav-settings-btn cursor-pointer" title="Cài đặt giao diện" aria-label="Cài đặt">
              ${ICONS.settings}
              <span>Cài đặt</span>
            </button>
            <button type="button" id="btn-top-login" class="welcome-nav-login-btn inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer">
              ${ICONS.login}<span>Đăng nhập</span>
            </button>
          </div>
        </div>
      </header>
      <main class="flex-1 flex flex-col">
        <section class="hero-backdrop welcome-stage ${bgCls}" aria-labelledby="welcome-heading">
          <div class="welcome-stage-inner max-w-6xl mx-auto px-4 sm:px-6">
            <div class="welcome-copy-zone">
              <div class="welcome-eyebrow-pill inline-flex items-center gap-2 max-w-full px-3.5 py-1.5 rounded-full text-xs font-extrabold">
                <span class="w-2 h-2 rounded-full bg-brand-red" aria-hidden="true"></span>
                <span>Cổng học tập · Cô Mai Huỳnh</span>
              </div>
              <h1 id="welcome-heading" class="font-display hero-title">Chào mừng các em<br />học sinh đến với<br />lớp học của <span class="hero-accent-word">cô Mai</span></h1>
              <p class="hero-tagline">Tri thức là chìa khóa mở ra tương lai.</p>
              <div class="welcome-cta-row flex flex-wrap items-center gap-4 pt-1">
                <button type="button" id="btn-hero-start" class="btn-ink-pill text-sm md:text-base px-7 py-3.5 inline-flex items-center gap-2.5 cursor-pointer">
                  ${ICONS.login}<span>Đăng nhập vào lớp học</span>
                </button>
                <span class="welcome-cta-dash hidden sm:inline-block" aria-hidden="true"></span>
                <div class="welcome-cta-stamp hidden sm:block">${renderStampBadge()}</div>
              </div>
            </div>
          </div>
        </section>
      </main>
    `;
  }

  function renderLoginCardBody() {
    const sf = state.socialFlow;
    if (sf && sf.step === 'not_enrolled') {
      const chars = Array.isArray(sf.codeChars) && sf.codeChars.length === 10 ? sf.codeChars : Array(10).fill('');
      const hasCodeErr = Boolean(sf.error && sf.errorField === 'code');
      const hasNameErr = Boolean(sf.error && sf.errorField === 'name');
      const box = (idx) => `<input id="glogin-code-${idx}" type="text" inputmode="text" maxlength="1" autocomplete="off" autocapitalize="characters" spellcheck="false" data-glogin-cell="${idx}" class="glogin-code-cell${hasCodeErr ? ' is-error' : ''}" value="${escapeHtml(chars[idx] || '')}" aria-label="Ký tự mã lớp thứ ${idx + 1}"${hasCodeErr ? ' aria-describedby="glogin-code-error"' : ''} ${sf.loading ? 'disabled' : ''} />`;
      return `
        <img src="/assets/logo-mai-160.webp" alt="Ms. Mai Huynh English" class="glogin-logo is-compact" />
        <h1 class="glogin-title">Tham gia lớp học cô Mai</h1>
        <p class="glogin-sub">Nhập mã lớp và họ tên thật để cô Mai nhận ra và duyệt em vào lớp.</p>
        <div class="glogin-account-chip">
          <div class="glogin-account-info"><span class="glogin-account-icon">${ICONS.mail}</span><span class="glogin-account-email">${escapeHtml(sf.email || '')}</span></div>
          <button type="button" id="btn-glogin-switch-email" class="glogin-switch-link cursor-pointer" ${sf.loading ? 'disabled' : ''}>Đổi email</button>
        </div>
        <div class="glogin-join-steps">
          <div class="glogin-step-block">
            <label for="glogin-code-0" class="glogin-step-head"><span class="glogin-step-num" aria-hidden="true">1</span><span>Mã tham gia lớp cô Mai đã gửi</span></label>
            <div class="glogin-code-grid" id="glogin-code-grid">${[0, 1, 2, 3].map(box).join('')}<span class="glogin-code-dash" aria-hidden="true">-</span>${[4, 5, 6, 7, 8, 9].map(box).join('')}</div>
            ${hasCodeErr ? `<div id="glogin-code-error" class="glogin-error-inline">${escapeHtml(sf.error)}</div>` : ''}
          </div>
          <div class="glogin-step-block">
            <label for="glogin-student-name" class="glogin-step-head"><span class="glogin-step-num" aria-hidden="true">2</span><span>Họ và tên của em</span></label>
            <input id="glogin-student-name" type="text" autocomplete="name" maxlength="80" placeholder="VD: Nguyễn Minh Anh" class="glogin-name-input${hasNameErr ? ' is-error' : ''}" value="${escapeHtml(sf.studentFullName || '')}" ${sf.loading ? 'disabled' : ''} />
            <p class="glogin-field-hint">Điền đúng họ tên thật để cô Mai biết em là ai khi duyệt vào lớp.</p>
          </div>
        </div>
        ${sf.error && !hasCodeErr ? `<div id="login-error-box" class="glogin-error-msg">${escapeHtml(sf.error)}</div>` : ''}
        <button type="button" id="btn-glogin-submit-join" class="glogin-primary-btn cursor-pointer" ${sf.loading ? 'disabled' : ''}>${sf.loading ? 'Đang gửi yêu cầu...' : 'Gửi yêu cầu vào lớp'}</button>
      `;
    }
    if (sf && sf.step === 'pending_approval') {
      const displayName = String(sf.displayName || sf.email || 'Học sinh').trim();
      return `
        <div class="glogin-hourglass-circle" aria-hidden="true">${ICONS.hourglass}</div>
        <h1 class="glogin-title">Đã gửi yêu cầu cho cô Mai</h1>
        <p class="glogin-sub">${sf.className ? `Khi cô duyệt, em sẽ tự động vào được lớp <strong>${escapeHtml(sf.className)}</strong>.` : 'Khi cô duyệt, em sẽ tự động vào được lớp học.'}</p>
        <div class="glogin-summary-card">
          <div class="glogin-summary-hero">
            <div class="glogin-summary-avatar">${escapeHtml(displayName.slice(0, 1).toUpperCase() || 'H')}</div>
            <div class="glogin-summary-hero-meta"><div class="glogin-summary-hero-name">${escapeHtml(displayName)}</div><div class="glogin-summary-hero-email">${escapeHtml(sf.email || '—')}</div></div>
            <span class="glogin-status-pill">Chờ duyệt</span>
          </div>
          <div class="glogin-summary-divider"></div>
          <div class="glogin-summary-row"><span class="glogin-summary-label">Lớp đăng ký</span><span class="glogin-summary-val">${escapeHtml(sf.className ? `Lớp ${sf.className}` : '—')}</span></div>
          <div class="glogin-summary-row"><span class="glogin-summary-label">Mã tham gia</span><span class="glogin-summary-val tabular-nums">${escapeHtml(sf.joinCode || '—')}</span></div>
        </div>
        ${sf.error ? `<div id="login-error-box" class="glogin-error-msg mb-3">${escapeHtml(sf.error)}</div>` : ''}
        <button type="button" id="btn-glogin-check-status" class="glogin-primary-btn cursor-pointer" style="margin-top:0;" ${sf.loading ? 'disabled' : ''}>${sf.loading ? 'Đang kiểm tra...' : 'Kiểm tra cô đã duyệt chưa'}</button>
        <button type="button" id="btn-glogin-use-other" class="glogin-help-link cursor-pointer">Dùng email khác</button>
      `;
    }
    return `
      <img src="/assets/logo-mai-160.webp" alt="Ms. Mai Huynh English" class="glogin-logo" />
      <div class="glogin-eyebrow-pill">Cổng học tập · Cô Mai Huỳnh</div>
      <h1 class="glogin-title">Đăng nhập lớp học</h1>
      <p class="glogin-sub">Dùng tài khoản Google mà cô Mai đã đăng ký cho&nbsp;em.</p>
      <button type="button" id="btn-login-google" class="glogin-google-btn cursor-pointer" ${state.loginSubmitting ? 'disabled' : ''}>${ICONS.googleLogo}<span>${state.loginSubmitting ? 'Đang kết nối Google...' : 'Đăng nhập bằng Google'}</span></button>
      <p class="glogin-newcomer-hint">Học sinh mới có mã lớp? Cứ đăng nhập Google, bước sau sẽ cho nhập mã.</p>
      ${state.loginError ? `<div id="login-error-box" class="glogin-error-msg">${escapeHtml(state.loginError)}</div>` : ''}
      <div class="glogin-trust-row"><span class="glogin-trust-pill">${ICONS.check}<span>Không cần nhớ mật khẩu</span></span><span class="glogin-trust-pill">${ICONS.shield}<span>An toàn hơn</span></span></div>
      <button type="button" id="btn-register-help" data-open-login-help="1" class="glogin-help-link cursor-pointer">Chưa vào được? Xem hướng dẫn</button>
    `;
  }

  function renderLoginScreen() {
    const isDark = readUserSettings().colorMode === 'dark';
    const sf = state.socialFlow;
    const isFormStep = Boolean(sf && (sf.step === 'not_enrolled' || sf.step === 'pending_approval'));
    return `
      <div class="glogin-page">
        <header class="glogin-topbar">
          <button type="button" id="btn-back-welcome" class="glogin-back-pill cursor-pointer" aria-label="Quay lại trang chào cổng lớp học" title="Quay lại">${ICONS.backArrow}<span>Quay lại</span></button>
          <div class="glogin-topbar-actions">
            <button type="button" data-open-settings="menu" class="glogin-settings-pill cursor-pointer" title="Cài đặt giao diện" aria-label="Cài đặt">${ICONS.settings}<span>Cài đặt</span></button>
            <button type="button" id="btn-login-theme-toggle" class="glogin-mode-btn cursor-pointer" title="${isDark ? 'Chuyển sang Nền sáng' : 'Chuyển sang Nền tối'}" aria-label="${isDark ? 'Chuyển sang Nền sáng' : 'Chuyển sang Nền tối'}">${isDark ? ICONS.sun : ICONS.moon}</button>
          </div>
        </header>
        <main class="glogin-main">
          <div class="glogin-card ${isFormStep ? 'is-form-step' : 'is-google-home'}" id="login-card-box">${renderLoginCardBody()}</div>
        </main>
      </div>
    `;
  }

  function render() {
    applyDomPrefs(readUserSettings());
    const root = document.getElementById('app');
    if (!root) return;
    root.innerHTML = state.screen === 'login' ? renderLoginScreen() : renderWelcomeScreen();
    bindDomEvents();
  }

  function bindDomEvents() {
    document.getElementById('brand-home-btn')?.addEventListener('click', () => {
      if (state.screen !== 'welcome') goToWelcomeScreen();
    });
    document.getElementById('btn-top-login')?.addEventListener('click', goToLoginScreen);
    document.getElementById('btn-hero-start')?.addEventListener('click', goToLoginScreen);
    document.getElementById('btn-back-welcome')?.addEventListener('click', () => goToWelcomeScreen());
    document.getElementById('btn-login-theme-toggle')?.addEventListener('click', () => {
      const next = readUserSettings().colorMode === 'dark' ? 'light' : 'dark';
      saveUserSettings({ colorMode: next });
      render();
    });
    document.querySelectorAll('[data-open-settings]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openSettingsModal(btn.getAttribute('data-open-settings') || 'menu');
      });
    });
    document.getElementById('btn-login-google')?.addEventListener('click', startGoogleOAuth);
    document.getElementById('btn-glogin-switch-email')?.addEventListener('click', startGoogleOAuth);
    document.getElementById('btn-glogin-use-other')?.addEventListener('click', startGoogleOAuth);
    document.getElementById('btn-glogin-submit-join')?.addEventListener('click', submitJoinCodeRequest);
    document.getElementById('btn-glogin-check-status')?.addEventListener('click', checkJoinApprovalStatus);

    const codeCells = Array.from(document.querySelectorAll('.glogin-code-cell'));
    if (codeCells.length === 10 && state.socialFlow?.step === 'not_enrolled') {
      const clearCodeErrorUi = () => {
        if (state.socialFlow?.errorField === 'code') {
          state.socialFlow.error = '';
          state.socialFlow.errorField = '';
        }
        document.getElementById('glogin-code-error')?.remove();
        document.getElementById('login-error-box')?.remove();
        codeCells.forEach((c) => {
          c.classList.remove('is-error');
          c.removeAttribute('aria-describedby');
        });
      };
      const applyPaste = (raw, startIdx) => {
        const cleaned = String(raw || '').replace(/[^A-Za-z0-9]/g, '').toUpperCase();
        if (!cleaned) return;
        const fillFrom = cleaned.length >= 6 || String(raw || '').includes('-') ? 0 : startIdx;
        for (let k = 0; k < cleaned.length && fillFrom + k < 10; k += 1) {
          state.socialFlow.codeChars[fillFrom + k] = cleaned[k];
          codeCells[fillFrom + k].value = cleaned[k];
        }
        clearCodeErrorUi();
        const nameEl = document.getElementById('glogin-student-name');
        if (fillFrom + cleaned.length >= 10 && nameEl && !nameEl.value.trim()) nameEl.focus();
      };
      codeCells.forEach((cell, idx) => {
        cell.onfocus = () => {
          try {
            cell.select();
          } catch {}
        };
        cell.oninput = (e) => {
          const cleaned = String(e.target.value || '').replace(/[^A-Za-z0-9]/g, '').toUpperCase();
          if (cleaned.length > 1) return applyPaste(cleaned, idx);
          const ch = cleaned.slice(0, 1);
          e.target.value = ch;
          state.socialFlow.codeChars[idx] = ch;
          clearCodeErrorUi();
          if (ch && idx < 9) codeCells[idx + 1].focus();
          else if (ch && idx === 9) document.getElementById('glogin-student-name')?.focus();
        };
        cell.onkeydown = (e) => {
          if (e.key === 'Backspace') {
            if (cell.value) {
              cell.value = '';
              state.socialFlow.codeChars[idx] = '';
              e.preventDefault();
            } else if (idx > 0) {
              codeCells[idx - 1].value = '';
              state.socialFlow.codeChars[idx - 1] = '';
              codeCells[idx - 1].focus();
              e.preventDefault();
            }
          } else if (e.key === 'ArrowLeft' && idx > 0) {
            e.preventDefault();
            codeCells[idx - 1].focus();
          } else if (e.key === 'ArrowRight' && idx < codeCells.length - 1) {
            e.preventDefault();
            codeCells[idx + 1].focus();
          } else if (e.key === 'Enter') {
            e.preventDefault();
            submitJoinCodeRequest();
          }
        };
        cell.onpaste = (e) => {
          e.preventDefault();
          applyPaste((e.clipboardData || global.clipboardData)?.getData('text') || '', idx);
        };
      });
    }
    const nameEl = document.getElementById('glogin-student-name');
    if (nameEl && state.socialFlow) {
      nameEl.oninput = (e) => {
        state.socialFlow.studentFullName = String(e.target.value || '');
        if (state.socialFlow.errorField === 'name') {
          state.socialFlow.error = '';
          state.socialFlow.errorField = '';
          document.getElementById('login-error-box')?.remove();
        }
        nameEl.classList.remove('is-error');
      };
      nameEl.onkeydown = (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          submitJoinCodeRequest();
        }
      };
    }
  }

  function initCookieConsentBanner() {
    try {
      if (
        memoryCookieConsent ||
        document.cookie.includes('ms_mai_cookie_consent=') ||
        localStorage.getItem(COOKIE_CONSENT_KEY) ||
        sessionStorage.getItem(COOKIE_CONSENT_KEY)
      ) {
        return;
      }
      if (document.getElementById('cookie-consent-banner')) return;
      const banner = document.createElement('div');
      banner.id = 'cookie-consent-banner';
      banner.className = 'cookie-consent-banner';
      banner.setAttribute('role', 'region');
      banner.setAttribute('aria-label', 'Thông báo Cookie');
      banner.innerHTML = `
        <p class="cookie-consent-text">
          Trang web ghi nhớ giao diện em chọn và phiên học trên máy này. Chọn Từ chối thì chỉ giữ đến khi đóng trang. Xem
          <button type="button" data-legal-doc="privacy" class="legal-footer-link">Chính sách bảo mật</button>
          và
          <button type="button" data-legal-doc="terms" class="legal-footer-link">Điều khoản sử dụng</button>.
        </p>
        <div class="cookie-consent-actions">
          <button type="button" id="btn-cookie-decline" class="cookie-consent-btn-decline">Từ chối</button>
          <button type="button" id="btn-cookie-accept" class="cookie-consent-btn-accept">Chấp nhận</button>
        </div>
      `;
      document.body.appendChild(banner);
      const saveChoice = (val) => {
        memoryCookieConsent = val;
        if (val === 'declined') {
          try {
            document.cookie = 'ms_mai_cookie_consent=declined; path=/; SameSite=Lax';
            sessionStorage.setItem(COOKIE_CONSENT_KEY, 'declined');
          } catch {}
          clearDeclinedLocalStorage();
        } else {
          try {
            document.cookie = 'ms_mai_cookie_consent=accepted; path=/; max-age=15552000; SameSite=Lax';
            sessionStorage.removeItem(COOKIE_CONSENT_KEY);
            localStorage.setItem(COOKIE_CONSENT_KEY, 'accepted');
          } catch {}
          saveUserSettings(readUserSettings());
        }
        banner.remove();
      };
      document.getElementById('btn-cookie-decline')?.addEventListener('click', () => saveChoice('declined'));
      document.getElementById('btn-cookie-accept')?.addEventListener('click', () => saveChoice('accepted'));
    } catch {}
  }

  const sigOpt = entryAbortCtrl ? { signal: entryAbortCtrl.signal } : undefined;
  global.addEventListener(
    'popstate',
    (e) => {
      if (state.screen === 'login' && e?.state?.portalView !== 'login') {
        goToWelcomeScreen({ fromPopstate: true });
      } else if (state.screen === 'welcome' && e?.state?.portalView === 'login') {
        state.screen = 'login';
        render();
      }
    },
    sigOpt
  );
  document.addEventListener(
    'keydown',
    (e) => {
      if (e.key === 'Escape') {
        const mr = document.getElementById('modal-root');
        if (mr && mr.innerHTML) closeModal();
      }
    },
    sigOpt
  );
  document.addEventListener(
    'click',
    (e) => {
      if (e.target?.closest?.('[data-open-login-help], #btn-register-help')) {
        e.preventDefault();
        openLoginHelpModal();
        return;
      }
      if (e.target?.closest?.('[data-legal-doc]')) {
        e.preventDefault();
        openSettingsModal('legal', { mobileView: 'detail' });
      }
    },
    sigOpt
  );

  function bootEntry() {
    render();
    initCookieConsentBanner();
    try {
      const sp = new URLSearchParams(global.location.search || '');
      if (sp.get('legal') === 'privacy' || sp.get('legal') === 'terms') {
        openSettingsModal('legal', { mobileView: 'detail' });
      }
    } catch {}
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootEntry, sigOpt);
  } else {
    bootEntry();
  }
})(window);
