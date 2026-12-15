(function (global) {
  'use strict';

  const STUDIO_ICONS = {
    plus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15"/></svg>`,
    search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"/></svg>`,
    clipboard: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 0 0 2.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 0 0-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75 2.25 2.25 0 0 0-.1-.664m-5.8 0A2.251 2.251 0 0 1 13.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25Z"/></svg>`,
    headphones: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 14v-2a9 9 0 0 1 18 0v2"/><path stroke-linecap="round" stroke-linejoin="round" d="M3 15a2 2 0 0 0 2 2h1.5a1.5 1.5 0 0 0 1.5-1.5v-3A1.5 1.5 0 0 0 6.5 11H5a2 2 0 0 0-2 2v2Zm18 0a2 2 0 0 1-2 2h-1.5a1.5 1.5 0 0 1-1.5-1.5v-3a1.5 1.5 0 0 1 1.5-1.5H19a2 2 0 0 1 2 2v2Z"/></svg>`,
    copy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path stroke-linecap="round" stroke-linejoin="round" d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
    more: `<svg viewBox="0 0 24 24" fill="currentColor" class="w-4 h-4 shrink-0" aria-hidden="true"><circle cx="5" cy="12" r="1.75"/><circle cx="12" cy="12" r="1.75"/><circle cx="19" cy="12" r="1.75"/></svg>`,
    upload: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5m-13.5-9L12 3m0 0 4.5 4.5M12 3v13.5"/></svg>`,
    download: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3"/></svg>`,
    lines: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25H12"/></svg>`,
    pen: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L6.832 19.82a4.5 4.5 0 0 1-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 0 1 1.13-1.897L16.863 4.487Z"/></svg>`,
    check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m4.5 12.75 6 6 9-13.5"/></svg>`,
    warn: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z"/></svg>`,
    image: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"/></svg>`,
    trash: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"/></svg>`,
    eye: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"/></svg>`,
    link: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M13.19 8.688a4.5 4.5 0 0 1 1.242 7.244l-4.5 4.5a4.5 4.5 0 0 1-6.364-6.364l1.757-1.757m13.35-.622 1.757-1.757a4.5 4.5 0 0 0-6.364-6.364l-4.5 4.5a4.5 4.5 0 0 0 1.242 7.244"/></svg>`,
    book: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25"/></svg>`,
    printer: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M6.72 13.829c-.24.03-.48.062-.72.096m.72-.096a42.415 42.415 0 0 1 10.56 0m-10.56 0L6.34 18m10.94-4.171c.24.03.48.062.72.096m-.72-.096L17.66 18m0 0 .229 2.523a1.125 1.125 0 0 1-1.12 1.227H7.231c-.662 0-1.18-.568-1.12-1.227L6.34 18m11.318 0h1.091A2.25 2.25 0 0 0 21 15.75V9.456c0-1.081-.768-2.015-1.837-2.175a48.055 48.055 0 0 0-1.913-.247M6.34 18H5.25A2.25 2.25 0 0 1 3 15.75V9.456c0-1.081.768-2.015 1.837-2.175a48.041 48.041 0 0 1 1.913-.247m10.5 0a48.536 48.536 0 0 0-10.5 0m10.5 0V3.375c0-.621-.504-1.125-1.125-1.125h-8.25c-.621 0-1.125.504-1.125 1.125v3.659M18 10.5h.008v.008H18V10.5Z"/></svg>`,
    bell: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0"/></svg>`,
    chevronLeft: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5"/></svg>`,
    chevronRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5"/></svg>`,
    list: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M8.25 6.75h12M8.25 12h12m-12 5.25h12M3.75 6.75h.007v.008H3.75V6.75Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0ZM3.75 12h.007v.008H3.75V12Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm-.375 5.25h.007v.008H3.75v-.008Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"/></svg>`,
  };

  const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];
  let docMenuOutsideHandler = null;

  function createInitialState() {
    return {
      view: 'list',
      step: 1,
      inputMode: 'file',
      settingsGroup: 'general',
      selectedQIdx: 0,
      showAllOverview: false,
      search: '',
      statusFilter: 'all',
      classFilter: 'ALL',
      openMenuExamId: null,
      ocrProgress: null,
      ocrPreviews: [],
      ocrRawText: '',
      attachKeyName: '',
      attachKeyMap: {},
      pdfSheetMode: false,
      autoDetectAnswers: true,
      autoDetectPassages: true,
      editingExamId: null,
      draft: null,
    };
  }

  function ensureStudioState(ctx) {
    if (!ctx.appState.examStudio || typeof ctx.appState.examStudio !== 'object') {
      ctx.appState.examStudio = createInitialState();
    }
    return ctx.appState.examStudio;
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

  function fmtScore(ctx, val) {
    if (ctx && typeof ctx.formatScore === 'function') {
      return String(ctx.formatScore(val)).replace('.', ',');
    }
    const num = Number(val);
    return (Number.isFinite(num) ? num : 0).toFixed(1).replace('.', ',');
  }

  function round2(n) {
    return Math.round((Number(n) || 0) * 100) / 100;
  }

  function createUniqueExamId(prefix = 'exam') {
    return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
  }

  function getManagedClasses(data) {
    const base = Array.isArray(data?.classInfo?.classes) ? data.classInfo.classes : [];
    const seen = new Set();
    const list = [];
    const pushCls = (raw) => {
      const name = String(raw || '').trim();
      if (!name) return;
      const key = name.toUpperCase();
      if (!seen.has(key)) {
        seen.add(key);
        list.push(name);
      }
    };
    base.forEach(pushCls);
    (data?.students || []).forEach((s) => pushCls(s?.className));
    return list;
  }

  function getStudentCountsByClass(data) {
    const counts = {};
    const students = Array.isArray(data?.students) ? data.students : [];
    students.forEach((s) => {
      const cls = String(s?.className || '').trim().toUpperCase();
      if (!cls) return;
      counts[cls] = (counts[cls] || 0) + 1;
    });
    return counts;
  }

  function parseLegacyTargetClasses(targetClass, managedClasses) {
    const raw = String(targetClass || '').trim();
    if (
      !raw ||
      raw.toUpperCase() === 'ALL' ||
      raw.toLowerCase() === 'tất cả' ||
      raw.toLowerCase() === 'tất cả lớp'
    ) {
      return [];
    }
    const seen = new Set();
    const out = [];
    raw
      .split(',')
      .map((s) => s.trim().replace(/^lớp\s+/i, ''))
      .filter((s) => s && s.toUpperCase() !== 'ALL' && s.toLowerCase() !== 'tất cả lớp')
      .forEach((part) => {
        const matched = managedClasses.find((m) => m.toUpperCase() === part.toUpperCase()) || part;
        const key = matched.toUpperCase();
        if (!seen.has(key)) {
          seen.add(key);
          out.push(matched);
        }
      });
    return out;
  }

  function parseLocalDateTimeMs(raw) {
    const val = String(raw || '').trim();
    if (!val) return null;
    const m = val.match(/^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2}))?/);
    if (m) {
      const y = Number(m[1]);
      const mo = Number(m[2]) - 1;
      const d = Number(m[3]);
      const h = Number(m[4] || 0);
      const mi = Number(m[5] || 0);
      return new Date(y, mo, d, h, mi, 0, 0).getTime();
    }
    const parsed = Date.parse(val);
    return Number.isFinite(parsed) ? parsed : null;
  }

  function formatShortVnDateTime(raw) {
    const val = String(raw || '').trim();
    if (!val) return '';
    const m = val.match(/^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2}))?/);
    if (m) {
      const timePart = m[4] && m[5] ? ` ${m[4]}:${m[5]}` : '';
      return `${m[3]}/${m[2]}${timePart}`;
    }
    return val;
  }

  function parseExamTimestampMs(raw, edge = 'start') {
    const val = String(raw || '').trim();
    if (!val) return null;
    if (/(Z|[+-]\d{2}:?\d{2})$/i.test(val)) {
      const parsedTz = Date.parse(val);
      return Number.isFinite(parsedTz) ? parsedTz : null;
    }
    const isoNaive = val.match(/^(\d{4})-(\d{2})-(\d{2})[T ](\d{1,2}):(\d{2})(?::(\d{2}))?$/);
    if (isoNaive) {
      const y = Number(isoNaive[1]);
      const mo = Number(isoNaive[2]) - 1;
      const d = Number(isoNaive[3]);
      const hh = Number(isoNaive[4]);
      const mi = Number(isoNaive[5]);
      const ss = isoNaive[6] !== undefined ? Number(isoNaive[6]) : edge === 'end' ? 59 : 0;
      const utcMs = Date.UTC(y, mo, d, hh, mi, ss, edge === 'end' ? 999 : 0) - 7 * 3600 * 1000;
      return Number.isFinite(utcMs) ? utcMs : null;
    }
    const isoDate = val.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (isoDate) {
      const y = Number(isoDate[1]);
      const mo = Number(isoDate[2]) - 1;
      const d = Number(isoDate[3]);
      const hh = edge === 'end' ? 23 : 0;
      const mi = edge === 'end' ? 59 : 0;
      const ss = edge === 'end' ? 59 : 0;
      const utcMs = Date.UTC(y, mo, d, hh, mi, ss, edge === 'end' ? 999 : 0) - 7 * 3600 * 1000;
      return Number.isFinite(utcMs) ? utcMs : null;
    }
    const vn = val.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})(?:[^\d]+(\d{1,2}):(\d{2}))?/);
    if (vn) {
      const d = Number(vn[1]);
      const mo = Number(vn[2]) - 1;
      const y = Number(vn[3]);
      const hh = vn[4] !== undefined ? Number(vn[4]) : edge === 'end' ? 23 : 0;
      const mi = vn[5] !== undefined ? Number(vn[5]) : edge === 'end' ? 59 : 0;
      const ss = edge === 'end' ? 59 : 0;
      const utcMs = Date.UTC(y, mo, d, hh, mi, ss, edge === 'end' ? 999 : 0) - 7 * 3600 * 1000;
      return Number.isFinite(utcMs) ? utcMs : null;
    }
    return parseLocalDateTimeMs(val);
  }

  function getExamStatus(ex) {
    const s = String(ex?.status || '').toLowerCase();
    if (s === 'draft' || s === 'closed' || s === 'published') return s;
    return 'published';
  }

  function getExamListStatus(exam, nowMs = Date.now()) {
    const raw = getExamStatus(exam);
    if (raw === 'draft') return 'draft';
    if (raw === 'closed' || exam?.isClosed === true) return 'closed';
    const closeMs = parseExamTimestampMs(exam?.closeAt || exam?.endAt || exam?.deadline, 'end');
    if (closeMs !== null && nowMs > closeMs) return 'expired';
    const openMs = parseExamTimestampMs(exam?.openAt || exam?.startAt, 'start');
    if (openMs !== null && nowMs < openMs) return 'upcoming';
    return 'published';
  }

  function getExamFilterBucket(exam, nowMs = Date.now()) {
    const listStatus = getExamListStatus(exam, nowMs);
    if (listStatus === 'draft') return 'draft';
    if (listStatus === 'closed' || listStatus === 'expired') return 'closed';
    return 'published';
  }

  function isExamOpenNow(ex) {
    return getExamListStatus(ex) === 'published';
  }

  function getTodayVnDateStr() {
    const vnDate = new Date(Date.now() + 7 * 3600 * 1000);
    return vnDate.toISOString().slice(0, 10);
  }

  function isSubmissionToday(sub, todayIso) {
    const raw = String(sub?.submittedAt || '').trim();
    if (!raw) return false;
    if (raw.startsWith(todayIso)) return true;
    const [y, m, d] = todayIso.split('-');
    return raw.includes(`${d}/${m}/${y}`);
  }

  function getExamAccessClasses(ex, managedClasses) {
    if (ex?.accessMode === 'students') return [];
    if (Array.isArray(ex?.targetClasses) && ex.targetClasses.length > 0) {
      return ex.targetClasses.map((c) => String(c || '').trim()).filter(Boolean);
    }
    if (ex?.accessMode === 'class') return [];
    return parseLegacyTargetClasses(ex?.targetClass, managedClasses || []);
  }

  function formatExamTargetSummary(ctx, ex) {
    const mode = ex?.accessMode;
    if (mode === 'students') {
      const codes = Array.isArray(ex?.allowedStudentCodes) ? ex.allowedStudentCodes : [];
      return codes.length > 0 ? `${codes.length} học sinh` : 'chưa chọn học sinh';
    }
    const managed = getManagedClasses(ctx.appState?.data);
    const clsList = getExamAccessClasses(ex, managed);
    if (mode === 'class') {
      if (clsList.length === 0) return 'chưa chọn lớp';
      return clsList.length === 1 ? `Lớp ${clsList[0]}` : `Lớp ${clsList.join(', ')}`;
    }
    if (!mode && clsList.length > 0) {
      return clsList.length === 1 ? `Lớp ${clsList[0]}` : `Lớp ${clsList.join(', ')}`;
    }
    return 'Tất cả lớp';
  }

  function getEligibleStudentsCount(ex, students, managedClasses) {
    const list = Array.isArray(students) ? students : [];
    const mode = ex?.accessMode;
    if (mode === 'students') {
      const allowSet = new Set((ex?.allowedStudentCodes || []).map((c) => String(c || '').trim().toUpperCase()));
      return list.filter((s) => allowSet.has(String(s?.code || '').trim().toUpperCase())).length;
    }
    const clsList = getExamAccessClasses(ex, managedClasses);
    if (mode === 'class' || clsList.length > 0) {
      if (clsList.length === 0) return 0;
      const clsSet = new Set(clsList.map((c) => c.toUpperCase()));
      return list.filter((s) => clsSet.has(String(s?.className || '').trim().toUpperCase())).length;
    }
    return list.length;
  }

  const SUB_KEYS = ['a', 'b', 'c', 'd', 'e', 'f'];

  function normalizeTfSubCorrect(raw) {
    if (raw === true) return 'TRUE';
    if (raw === false) return 'FALSE';
    const up = String(raw || '')
      .trim()
      .toUpperCase();
    if (up === 'TRUE' || up === 'T' || up === 'ĐÚNG' || up === 'DUNG' || up === 'Đ' || up === 'A') return 'TRUE';
    if (up === 'FALSE' || up === 'F' || up === 'SAI' || up === 'S' || up === 'B') return 'FALSE';
    return '';
  }

  function normalizeTfGroupStatements(rawStatements) {
    const src = Array.isArray(rawStatements) ? rawStatements.slice(0, 6) : [];
    const list = src.map((item, idx) => {
      const obj = item && typeof item === 'object' ? item : { text: String(item || '') };
      return {
        key: SUB_KEYS[idx] || String.fromCharCode(97 + idx),
        text: String(obj.text ?? ''),
        correct: normalizeTfSubCorrect(obj.correct),
      };
    });
    while (list.length < 2) {
      const idx = list.length;
      list.push({ key: SUB_KEYS[idx] || 'b', text: '', correct: '' });
    }
    if (src.length === 0) {
      return SUB_KEYS.slice(0, 4).map((k) => ({ key: k, text: '', correct: '' }));
    }
    return list;
  }

  function normalizeQuestionItem(rawQ, idx, defaultPts) {
    const q = rawQ && typeof rawQ === 'object' ? rawQ : {};
    let type = String(q.type || 'mcq').toLowerCase();
    if (!['mcq', 'fill', 'tf', 'tf_group'].includes(type)) type = 'mcq';

    let options = Array.isArray(q.options) ? q.options.map((o) => String(o ?? '')) : [];
    let statements = [];
    if (type === 'tf_group') {
      statements = normalizeTfGroupStatements(q.statements);
      options = [];
    } else if (type === 'tf') {
      options = options.length >= 2 ? options.slice(0, 2) : ['A. Đúng', 'B. Sai'];
    } else if (type === 'mcq') {
      if (options.length < 2) {
        options = ['A. ', 'B. ', 'C. ', 'D. '];
      } else if (options.length > 6) {
        options = options.slice(0, 6);
      }
    } else {
      options = [];
    }

    let acceptedAnswers = Array.isArray(q.acceptedAnswers)
      ? q.acceptedAnswers.map((a) => String(a || '').trim()).filter(Boolean)
      : [];
    let correct = String(q.correct || '').trim();
    if (type === 'tf_group') {
      correct = '';
      acceptedAnswers = [];
    } else if (type === 'fill') {
      if (acceptedAnswers.length === 0 && correct) {
        acceptedAnswers = correct
          .split('|')
          .map((s) => s.trim())
          .filter(Boolean);
      }
      correct = acceptedAnswers[0] || correct || '';
    } else {
      correct = correct.toUpperCase();
      if (type === 'tf' && (correct === 'TRUE' || correct === 'ĐÚNG')) correct = 'A';
      if (type === 'tf' && (correct === 'FALSE' || correct === 'SAI')) correct = 'B';
    }

    const parsedPts = Number(q.points);
    const points = Number.isFinite(parsedPts) && parsedPts >= 0 ? round2(parsedPts) : round2(defaultPts);

    return {
      id: idx + 1,
      type,
      question: String(q.question || ''),
      options,
      statements,
      correct,
      acceptedAnswers,
      points,
      passageId: String(q.passageId || ''),
      imageUrl: String(q.imageUrl || ''),
      audioUrl: String(q.audioUrl || ''),
      explanation: String(q.explanation || ''),
    };
  }

  function createSampleQuestion(idx = 0, points = 1) {
    return {
      id: idx + 1,
      type: 'mcq',
      question: idx === 0 ? 'She ____ to school every day.' : '',
      options: idx === 0 ? ['A. go', 'B. goes', 'C. going', 'D. gone'] : ['A. ', 'B. ', 'C. ', 'D. '],
      correct: idx === 0 ? 'B' : '',
      acceptedAnswers: [],
      points: round2(points),
      passageId: '',
      imageUrl: '',
      audioUrl: '',
      explanation: '',
    };
  }

  function createEmptyDraft() {
    return {
      id: createUniqueExamId('exam'),
      title: '',
      grade: '12',
      subject: 'Tiếng Anh',
      description: '',
      audioUrl: '',
      mode: 'standard',
      fileUrl: '',
      fileType: '',
      status: 'draft',
      createdAt: new Date().toISOString().slice(0, 10),
      durationMinutes: 45,
      openAt: '',
      closeAt: '',
      accessMode: 'all',
      targetClasses: [],
      targetClass: 'Tất cả lớp',
      allowedStudentCodes: [],
      computerLabAutoLogout: false,
      maxAttempts: 0,
      password: '',
      proctorMode: 'off',
      requireStudentVerify: false,
      appOnly: false,
      shuffleQuestions: false,
      hideGroupTitles: false,
      revealScoreMode: 'immediate',
      revealAnswersMode: 'immediate',
      revealAnswers: true,
      showExplanations: true,
      showLeaderboard: true,
      autoSyncCourseProgress: true,
      scorePolicy: 'highest',
      passages: [],
      questions: [],
      _sourceFileName: '',
    };
  }

  function normalizeExamToDraft(ex, ctx) {
    const base = createEmptyDraft();
    if (!ex || typeof ex !== 'object') return base;
    const managed = getManagedClasses(ctx.appState?.data);
    const legacyClasses = parseLegacyTargetClasses(ex.targetClass, managed);
    let accessMode = ex.accessMode;
    let targetClasses = Array.isArray(ex.targetClasses)
      ? ex.targetClasses.map((c) => String(c || '').trim()).filter(Boolean)
      : [];
    if (!['all', 'class', 'students'].includes(accessMode)) {
      if (Array.isArray(ex.allowedStudentCodes) && ex.allowedStudentCodes.length > 0) {
        accessMode = 'students';
      } else if (targetClasses.length > 0 || legacyClasses.length > 0) {
        accessMode = 'class';
        if (targetClasses.length === 0) targetClasses = legacyClasses;
      } else {
        accessMode = 'all';
      }
    } else if (accessMode === 'class' && targetClasses.length === 0 && legacyClasses.length > 0) {
      targetClasses = legacyClasses;
    }

    const rawQuestions = Array.isArray(ex.questions) ? ex.questions : [];
    const defaultPts = rawQuestions.length > 0 ? round2(10 / rawQuestions.length) : 1;
    const questions = rawQuestions.map((q, i) => normalizeQuestionItem(q, i, defaultPts));
    const passages = Array.isArray(ex.passages)
      ? ex.passages.map((p, i) => ({
          id: String(p?.id || `p-${i + 1}`),
          title: String(p?.title || `Đoạn văn ${i + 1}`),
          content: String(p?.content || ''),
          audioUrl: String(p?.audioUrl || ''),
          imageUrl: String(p?.imageUrl || ''),
        }))
      : [];

    const revealAnswersMode = ['immediate', 'after_close', 'never'].includes(ex.revealAnswersMode)
      ? ex.revealAnswersMode
      : ex.revealAnswers === false
      ? 'never'
      : 'immediate';
    const revealScoreMode = ['immediate', 'after_close', 'never'].includes(ex.revealScoreMode)
      ? ex.revealScoreMode
      : 'immediate';

    return {
      ...base,
      id: String(ex.id || base.id),
      title: String(ex.title || ''),
      grade: String(ex.grade || '12'),
      subject: String(ex.subject || 'Tiếng Anh'),
      description: String(ex.description || ''),
      audioUrl: String(ex.audioUrl || ''),
      mode: ex.mode === 'pdf_sheet' ? 'pdf_sheet' : 'standard',
      fileUrl: String(ex.fileUrl || ''),
      fileType: String(ex.fileType || ''),
      status: getExamStatus(ex),
      createdAt: String(ex.createdAt || base.createdAt),
      durationMinutes: Number.isFinite(Number(ex.durationMinutes)) ? Number(ex.durationMinutes) : 45,
      openAt: String(ex.openAt || ''),
      closeAt: String(ex.closeAt || ''),
      accessMode,
      targetClasses,
      targetClass: String(ex.targetClass || ''),
      allowedStudentCodes: Array.isArray(ex.allowedStudentCodes)
        ? ex.allowedStudentCodes.map((c) => String(c || '').trim()).filter(Boolean)
        : [],
      computerLabAutoLogout: Boolean(ex.computerLabAutoLogout),
      maxAttempts: Number.isFinite(Number(ex.maxAttempts)) ? Math.max(0, Number(ex.maxAttempts)) : 0,
      password: String(ex.password || ''),
      proctorMode: ex.proctorMode === 'fullscreen' ? 'fullscreen' : 'off',
      requireStudentVerify: Boolean(ex.requireStudentVerify),
      appOnly: Boolean(ex.appOnly),
      shuffleQuestions: Boolean(ex.shuffleQuestions),
      hideGroupTitles: Boolean(ex.hideGroupTitles),
      revealScoreMode,
      revealAnswersMode,
      revealAnswers: revealAnswersMode === 'immediate',
      showExplanations: ex.showExplanations !== false,
      showLeaderboard: ex.showLeaderboard !== false,
      autoSyncCourseProgress: ex.autoSyncCourseProgress !== false,
      scorePolicy: ['highest', 'latest', 'average', 'first'].includes(ex.scorePolicy)
        ? ex.scorePolicy
        : 'highest',
      passages,
      questions,
      _sourceFileName: String(ex._sourceFileName || ex.title || ''),
    };
  }

  function syncDraftTargetClassField(draft) {
    if (!draft) return;
    if (draft.accessMode === 'all') {
      draft.targetClass = 'Tất cả lớp';
    } else if (draft.accessMode === 'class') {
      draft.targetClass = draft.targetClasses.length > 0 ? draft.targetClasses.join(', ') : '';
    } else {
      draft.targetClass =
        draft.allowedStudentCodes.length > 0 ? `${draft.allowedStudentCodes.length} học sinh` : '';
    }
  }

  function buildFinalExamObject(draft, statusOverride) {
    const cleanStatus = statusOverride || getExamStatus(draft);
    const out = {
      id: String(draft.id || createUniqueExamId('exam')),
      title: String(draft.title || '').trim() || 'Đề kiểm tra Tiếng Anh mới',
      grade: String(draft.grade || '12'),
      subject: String(draft.subject || 'Tiếng Anh').trim() || 'Tiếng Anh',
      description: String(draft.description || '').trim(),
      audioUrl: String(draft.audioUrl || '').trim(),
      mode: draft.mode === 'pdf_sheet' ? 'pdf_sheet' : 'standard',
      fileUrl: String(draft.fileUrl || ''),
      fileType: String(draft.fileType || ''),
      status: cleanStatus,
      createdAt: String(draft.createdAt || new Date().toISOString().slice(0, 10)),
      durationMinutes: Math.max(0, parseInt(draft.durationMinutes ?? 45, 10) || 0),
      openAt: String(draft.openAt || ''),
      closeAt: String(draft.closeAt || ''),
      accessMode: ['all', 'class', 'students'].includes(draft.accessMode) ? draft.accessMode : 'all',
      targetClasses: Array.isArray(draft.targetClasses) ? [...draft.targetClasses] : [],
      targetClass: '',
      allowedStudentCodes: Array.isArray(draft.allowedStudentCodes) ? [...draft.allowedStudentCodes] : [],
      computerLabAutoLogout: Boolean(draft.computerLabAutoLogout),
      maxAttempts: Math.max(0, parseInt(draft.maxAttempts ?? 0, 10) || 0),
      password: String(draft.password || ''),
      proctorMode: draft.proctorMode === 'fullscreen' ? 'fullscreen' : 'off',
      requireStudentVerify: Boolean(draft.requireStudentVerify),
      appOnly: Boolean(draft.appOnly),
      shuffleQuestions: Boolean(draft.shuffleQuestions),
      hideGroupTitles: Boolean(draft.hideGroupTitles),
      revealScoreMode: draft.revealScoreMode || 'immediate',
      revealAnswersMode: draft.revealAnswersMode || 'immediate',
      revealAnswers: (draft.revealAnswersMode || 'immediate') === 'immediate',
      showExplanations: draft.showExplanations !== false,
      showLeaderboard: draft.showLeaderboard !== false,
      autoSyncCourseProgress: draft.autoSyncCourseProgress !== false,
      scorePolicy: draft.scorePolicy || 'highest',
      passages: (draft.passages || []).map((p, idx) => ({
        id: String(p.id || `p-${idx + 1}`),
        title: String(p.title || `Đoạn văn ${idx + 1}`),
        content: String(p.content || ''),
        audioUrl: String(p.audioUrl || ''),
        imageUrl: String(p.imageUrl || ''),
      })),
      questions: (draft.questions || []).map((q, idx) => normalizeQuestionItem(q, idx, q?.points ?? 0.25)),
    };
    syncDraftTargetClassField(out);
    if (!out.description) {
      out.description =
        out.mode === 'pdf_sheet'
          ? `Đề PDF/Ảnh (${out.questions.length} câu): Nhìn đề và tô đáp án.`
          : `Đề gồm ${out.questions.length} câu hỏi.`;
    }
    return out;
  }

  function isQuestionAnswered(q) {
    if (!q) return false;
    const type = String(q.type || 'mcq').toLowerCase();
    if (type === 'tf_group') {
      return (
        Array.isArray(q.statements) &&
        q.statements.length >= 2 &&
        q.statements.every((s) => s.correct === 'TRUE' || s.correct === 'FALSE')
      );
    }
    if (type === 'fill') {
      const hasAcc = Array.isArray(q.acceptedAnswers) && q.acceptedAnswers.some((a) => String(a || '').trim());
      return hasAcc || Boolean(String(q.correct || '').trim());
    }
    if (type === 'tf') {
      return ['A', 'B', 'TRUE', 'FALSE', 'ĐÚNG', 'SAI'].includes(String(q.correct || '').trim().toUpperCase());
    }
    const corr = String(q.correct || '').trim().toUpperCase();
    if (!corr) return false;
    const maxLetterIdx = Math.max(3, (q.options || []).length - 1);
    const letterIdx = LETTERS.indexOf(corr);
    return letterIdx >= 0 && letterIdx <= maxLetterIdx;
  }

  function getDraftStats(draft) {
    const questions = Array.isArray(draft?.questions) ? draft.questions : [];
    const passages = Array.isArray(draft?.passages) ? draft.passages : [];
    let mcqCount = 0;
    let fillCount = 0;
    let tfCount = 0;
    let tfGroupCount = 0;
    let answeredCount = 0;
    const missingIndices = [];
    const missingNumbers = [];
    questions.forEach((q, idx) => {
      const t = String(q?.type || 'mcq').toLowerCase();
      if (t === 'fill') fillCount += 1;
      else if (t === 'tf') tfCount += 1;
      else if (t === 'tf_group') tfGroupCount += 1;
      else mcqCount += 1;
      if (isQuestionAnswered(q)) answeredCount += 1;
      else {
        missingIndices.push(idx);
        missingNumbers.push(idx + 1);
      }
    });
    return {
      total: questions.length,
      mcqCount,
      fillCount,
      tfCount,
      tfGroupCount,
      passageCount: passages.length,
      answeredCount,
      missingIndices,
      missingNumbers,
    };
  }

  function stripOptionPrefix(optText, idx) {
    const raw = String(optText ?? '').trim();
    const letter = LETTERS[idx] || 'A';
    const re = new RegExp(`^${letter}(?:[.):\\-]\\s*|$)`, 'i');
    if (re.test(raw)) return raw.replace(re, '').trim();
    return raw.replace(/^[A-F][.):\-]\s*/i, '').trim();
  }

  function formatOptionWithPrefix(letter, body, isPdfSheet) {
    const clean = String(body || '').trim();
    if (isPdfSheet && !clean) return letter;
    return `${letter}. ${clean}`;
  }

  function getShareUrl(examId) {
    const origin = global.location?.origin || '';
    return `${origin}/lop-hoc/?exam=${encodeURIComponent(examId || '')}`;
  }

  function getExistingExamForDraft(ctx, st) {
    if (!st.editingExamId) return null;
    return (ctx.appState?.data?.exams || []).find((e) => e.id === st.editingExamId) || null;
  }

  function getExamSubmissionCount(ctx, examId) {
    if (!examId) return 0;
    return (ctx.appState?.data?.submissions || []).filter((s) => s.examId === examId).length;
  }

  async function apiPostJson(ctx, url, body) {
    if (ctx && typeof ctx.apiFetch === 'function') {
      return await ctx.apiFetch(url, { method: 'POST', body });
    }
    const headers = { 'Content-Type': 'application/json' };
    const token = ctx?.appState?.sessionToken;
    if (token) headers.Authorization = `Bearer ${token}`;
    const res = await fetch(url, {
      method: 'POST',
      headers,
      body: JSON.stringify(body || {}),
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok && !json.error) {
      return { ok: false, status: res.status, error: `HTTP ${res.status}` };
    }
    return json;
  }

  function copyTextToClipboard(ctx, text, okMsg = 'Đã sao chép link làm bài!') {
    const value = String(text || '');
    if (!value) return;
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard
        .writeText(value)
        .then(() => ctx.showToast(okMsg, 'success'))
        .catch(() => fallbackCopyText(ctx, value, okMsg));
    } else {
      fallbackCopyText(ctx, value, okMsg);
    }
  }

  function fallbackCopyText(ctx, value, okMsg) {
    try {
      const ta = document.createElement('textarea');
      ta.value = value;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      ctx.showToast(okMsg, 'success');
    } catch (_) {
      ctx.showToast('Không thể sao chép tự động, vui lòng copy thủ công.', 'warning');
    }
  }

  function commitDraftToStateList(ctx, st, statusOverride) {
    if (!ctx.appState.data) return null;
    if (!Array.isArray(ctx.appState.data.exams)) ctx.appState.data.exams = [];
    const draft = st.draft || createEmptyDraft();

    const existing = getExistingExamForDraft(ctx, st);
    const subCount = existing ? getExamSubmissionCount(ctx, existing.id) : 0;
    if (existing && subCount > 0) {
      const prevDur = Number(existing.durationMinutes || 0);
      if (prevDur > 0 && Number(draft.durationMinutes || 0) < prevDur) {
        draft.durationMinutes = prevDur;
      }
      const prevClose = parseLocalDateTimeMs(existing.closeAt);
      const nextClose = parseLocalDateTimeMs(draft.closeAt);
      if (prevClose !== null && nextClose !== null && nextClose < prevClose) {
        draft.closeAt = existing.closeAt;
      }
    }

    const committed = buildFinalExamObject(draft, statusOverride);
    const idx = ctx.appState.data.exams.findIndex((e) => e.id === committed.id);
    if (idx >= 0) {
      ctx.appState.data.exams[idx] = committed;
    } else {
      ctx.appState.data.exams.unshift(committed);
    }
    st.editingExamId = committed.id;
    st.draft = normalizeExamToDraft(committed, ctx);
    return committed;
  }

  async function saveDraftToServer(ctx, st, statusOverride, toastMsg, goToHub = false) {
    if (st._isSaving) return false;
    st._isSaving = true;
    try {
      const committed = commitDraftToStateList(ctx, st, statusOverride);
      if (!committed) return false;
      const ok = await ctx.saveState();
      if (ok) {
        if (goToHub) {
          st.view = 'list';
          st.editingExamId = null;
          st.draft = null;
        }
        if (typeof ctx.persistSession === 'function') ctx.persistSession();
        ctx.render();
        if (toastMsg) ctx.showToast(toastMsg, 'success');
      }
      return ok;
    } finally {
      st._isSaving = false;
    }
  }

  function applyQuickAnswerKeyString(ctx, st, raw) {
    const draft = st.draft;
    if (!draft || !Array.isArray(draft.questions) || draft.questions.length === 0) return 0;
    const total = draft.questions.length;
    const keyMap = {};

    if (global.MS_MAI_PARSER && typeof global.MS_MAI_PARSER.parseQuickAnswerKey === 'function') {
      Object.assign(keyMap, global.MS_MAI_PARSER.parseQuickAnswerKey(raw, total) || {});
    }

    const lines = String(raw || '').split(/\r?\n/);
    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed) continue;
      const lineFill = trimmed.match(/^(?:Câu\s*)?(\d{1,3})\s*[:.\-]\s*(.+)$/i);
      if (lineFill) {
        const qNum = parseInt(lineFill[1], 10);
        const val = lineFill[2].trim();
        if (qNum >= 1 && qNum <= total) {
          const targetQ = draft.questions[qNum - 1];
          if (targetQ && targetQ.type === 'fill') {
            keyMap[qNum] = val;
            continue;
          }
          if (targetQ && targetQ.type === 'tf_group') {
            keyMap[qNum] = val;
            continue;
          }
          if (targetQ && targetQ.type === 'tf') {
            const up = val.toUpperCase();
            if (up === 'ĐÚNG' || up === 'TRUE' || up === 'T' || up === 'A') keyMap[qNum] = 'A';
            else if (up === 'SAI' || up === 'FALSE' || up === 'F' || up === 'B') keyMap[qNum] = 'B';
            continue;
          }
          if (/^[A-F]$/i.test(val)) {
            keyMap[qNum] = val.toUpperCase();
            continue;
          }
        }
      }
      const efMatches = trimmed.matchAll(/(?:^|[^\p{L}\p{N}_])(\d{1,3})\s*[.):\-]?\s*([EF])(?![\p{L}\p{N}_])/giu);
      for (const m of efMatches) {
        const qNum = parseInt(m[1], 10);
        if (qNum >= 1 && qNum <= total) keyMap[qNum] = m[2].toUpperCase();
      }
    }

    let applied = 0;
    Object.keys(keyMap).forEach((k) => {
      const qNum = parseInt(k, 10);
      const q = draft.questions[qNum - 1];
      const val = String(keyMap[k] || '').trim();
      if (!q || !val) return;
      if (q.type === 'fill') {
        q.acceptedAnswers = val
          .split('|')
          .map((s) => s.trim())
          .filter(Boolean);
        q.correct = q.acceptedAnswers[0] || '';
        applied += 1;
      } else if (q.type === 'tf') {
        const up = val.toUpperCase();
        q.correct = up === 'B' || up === 'FALSE' || up === 'SAI' ? 'B' : 'A';
        applied += 1;
      } else if (q.type === 'tf_group') {
        const stmts = normalizeTfGroupStatements(q.statements);
        let hit = false;
        const namedMatches = val.matchAll(/(?:^|[^\p{L}\p{N}_])([a-f])\s*(?:[.):\-=>]+|\s+)\s*(Đúng|Sai|Đ|S|True|False|T|F)(?![\p{L}\p{N}_])/giu);
        for (const nm of namedMatches) {
          const sKey = nm[1].toLowerCase();
          const sTok = normalizeTfSubCorrect(nm[2]);
          const found = stmts.find((s) => s.key === sKey);
          if (found && sTok) {
            found.correct = sTok;
            hit = true;
          }
        }
        if (!hit) {
          const tokens = val
            .split(/[\s,;|\-–—/]+/)
            .map((t) => normalizeTfSubCorrect(t))
            .filter(Boolean);
          if (tokens.length >= 2) {
            tokens.forEach((tok, idx) => {
              if (idx < stmts.length) {
                stmts[idx].correct = tok;
                hit = true;
              }
            });
          } else {
            const compact = val.replace(/\s+/g, '');
            if (/^[ĐSđsTFtf]{2,6}$/u.test(compact)) {
              Array.from(compact).forEach((ch, idx) => {
                const tok = normalizeTfSubCorrect(ch);
                if (tok && idx < stmts.length) {
                  stmts[idx].correct = tok;
                  hit = true;
                }
              });
            }
          }
        }
        if (hit) {
          q.statements = stmts;
          applied += 1;
        }
      } else {
        const up = val.toUpperCase();
        const maxIdx = Math.max(3, (q.options || []).length - 1);
        const lIdx = LETTERS.indexOf(up);
        if (lIdx >= 0 && lIdx <= maxIdx) {
          q.correct = up;
          applied += 1;
        }
      }
    });
    return applied;
  }

  function applyParsedDocumentToDraft(ctx, st, rawText, extraQuickKeyRaw = '') {
    if (!st.draft) st.draft = createEmptyDraft();
    const parser = global.MS_MAI_PARSER;
    let parsedDoc = null;
    if (parser && typeof parser.parseExamDocument === 'function') {
      parsedDoc = parser.parseExamDocument(rawText, {
        autoDetectAnswers: st.autoDetectAnswers !== false,
        autoDetectPassages: st.autoDetectPassages !== false,
        totalScore: 10,
        keyMap: st.attachKeyMap && Object.keys(st.attachKeyMap).length ? st.attachKeyMap : null,
      });
    } else if (parser && typeof parser.parseExamText === 'function') {
      const qs = parser.parseExamText(rawText) || [];
      parsedDoc = { questions: qs, passages: [] };
    }

    const rawQuestions = Array.isArray(parsedDoc?.questions) ? parsedDoc.questions : [];
    if (rawQuestions.length === 0) return 0;

    const defaultPts = round2(10 / rawQuestions.length);
    st.draft.mode = 'standard';
    st.draft.fileUrl = '';
    st.draft.fileType = '';
    st.draft.passages = Array.isArray(parsedDoc?.passages)
      ? parsedDoc.passages.map((p, i) => ({
          id: String(p?.id || `p-${i + 1}`),
          title: String(p?.title || `Đoạn văn ${i + 1}`),
          content: String(p?.content || ''),
          audioUrl: String(p?.audioUrl || ''),
          imageUrl: String(p?.imageUrl || ''),
        }))
      : [];
    st.draft.questions = rawQuestions.map((q, idx) => normalizeQuestionItem(q, idx, defaultPts));

    if (st.attachKeyMap && Object.keys(st.attachKeyMap).length > 0) {
      Object.keys(st.attachKeyMap).forEach((k) => {
        const qNum = parseInt(k, 10);
        const q = st.draft.questions[qNum - 1];
        const val = String(st.attachKeyMap[k] || '').trim();
        if (!q || !val) return;
        if (q.type === 'fill') {
          q.acceptedAnswers = val.split('|').map((s) => s.trim()).filter(Boolean);
          q.correct = q.acceptedAnswers[0] || '';
        } else {
          q.correct = val.toUpperCase();
        }
      });
    }

    if (extraQuickKeyRaw && extraQuickKeyRaw.trim()) {
      applyQuickAnswerKeyString(ctx, st, extraQuickKeyRaw);
    }

    return st.draft.questions.length;
  }

  function distributeDraftPointsCleanly(questions, totalScore = 10) {
    const count = Array.isArray(questions) ? questions.length : 0;
    if (count === 0) return;
    const totalCents = Math.round(totalScore * 100);
    const baseCents = Math.floor(totalCents / count);
    const remainder = totalCents - baseCents * count;
    for (let i = 0; i < count; i += 1) {
      const cents = baseCents + (i >= count - remainder ? 1 : 0);
      questions[i].points = Number((cents / 100).toFixed(2));
    }
  }

  function isUniformTenPointDraft(questions) {
    if (!Array.isArray(questions) || questions.length === 0) return true;
    let sum = 0;
    let minPts = Infinity;
    let maxPts = -Infinity;
    for (let i = 0; i < questions.length; i += 1) {
      const p = Number(questions[i]?.points);
      if (!Number.isFinite(p) || p < 0) return false;
      sum += p;
      if (p < minPts) minPts = p;
      if (p > maxPts) maxPts = p;
    }
    return Math.abs(sum - 10) <= 0.15 && maxPts - minPts <= 0.05;
  }

  function insertQuestionsIntoDraft(draft, st, rawNewItems, position = 'end') {
    if (!draft) return 0;
    if (!Array.isArray(draft.questions)) draft.questions = [];
    const items = Array.isArray(rawNewItems) ? rawNewItems.filter(Boolean) : [];
    if (items.length === 0) return 0;

    const wasUniform = isUniformTenPointDraft(draft.questions);
    const anchorPts = Number(draft.questions[st.selectedQIdx]?.points);
    const fallbackPts = Number.isFinite(anchorPts) && anchorPts > 0 ? round2(anchorPts) : 0.25;
    const insertAt =
      position === 'after'
        ? Math.min(draft.questions.length, Math.max(0, (st.selectedQIdx ?? 0) + 1))
        : draft.questions.length;

    const normalized = items.map((item, idx) => normalizeQuestionItem(item, insertAt + idx, fallbackPts));
    draft.questions.splice(insertAt, 0, ...normalized);
    draft.questions.forEach((item, idx) => {
      item.id = idx + 1;
    });
    if (wasUniform) {
      distributeDraftPointsCleanly(draft.questions, 10);
    }

    st.selectedQIdx = insertAt;
    st.showAllOverview = false;
    return normalized.length;
  }

  function hasStuckInlineOptions(text) {
    const s = String(text || '').trim();
    if (!s) return false;
    if (/(?:^|[\s\n])\*?A[.):]\s*\S[\s\S]*?(?:\s|\n)\*?B[.):]\s*\S/i.test(s)) {
      return true;
    }
    if (
      /(?:^|[.?!:\s\n])\*?A(?:\s+[A-Za-z0-9"'(\u00C0-\u1EF9]|\s*[.):]\s*\S)[\s\S]*?\s+\*?B[.)]\s+\S[\s\S]*?\s+\*?C[.)]\s+\S/.test(
        s
      )
    ) {
      return true;
    }
    if (/(?:^|[.?!:\s\n])\*?A[.)]\s+\S[\s\S]*?\s+\*?B\s+\S[\s\S]*?\s+\*?C[.)]\s+\S/.test(s)) {
      return true;
    }
    return false;
  }

  function areOptionsEmptyPlaceholders(options) {
    if (!Array.isArray(options) || options.length === 0) return true;
    return options.every((opt, idx) => {
      const body = stripOptionPrefix(opt, idx);
      return !body || /^\(Đáp án [A-F]\)$/i.test(body);
    });
  }

  function prepareOrderingRawText(linesRaw, sourceRaw) {
    const rawLines = String(linesRaw || '')
      .replace(/\r\n/g, '\n')
      .replace(/\r/g, '\n')
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);

    const citationRe = /^\[(?:Adapted|Source|Nguồn)[^\]]*\]_?$/i;
    let inlineCitation = '';
    const contentLines = [];
    rawLines.forEach((line) => {
      if (citationRe.test(line)) {
        inlineCitation = line.replace(/_+$/, '');
      } else {
        contentLines.push(line);
      }
    });

    const hasExplicitLetters = contentLines.some((line) => /(?:^|\s)[a-f][.)]\s+\S/i.test(line));
    let bodyLines = contentLines;
    if (!hasExplicitLetters && contentLines.length > 0) {
      let startIdx = 0;
      const prefixHeader = [];
      if (
        contentLines.length >= 3 &&
        /^(?:Mark\s+the\s+letter|Rearrange|Put\s+the\s+following|Arrange|Sắp\s+xếp|Question\s*\d+|Câu\s*\d+)/i.test(
          contentLines[0]
        )
      ) {
        prefixHeader.push(contentLines[0]);
        startIdx = 1;
      }
      const lettersLower = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
      const prefixed = contentLines.slice(startIdx).map((line, i) => {
        const cleaned = line.replace(/^(?:[-•*]|\d{1,2}[.)])\s+/, '').trim();
        const ch = lettersLower[i] || String.fromCharCode(97 + i);
        return `${ch}. ${cleaned}`;
      });
      bodyLines = [...prefixHeader, ...prefixed];
    }

    const srcTrim = String(sourceRaw || '').trim();
    let finalCitation = inlineCitation;
    if (srcTrim) {
      finalCitation = /^\[.*\]$/.test(srcTrim) ? srcTrim : `[Adapted from ${srcTrim}]`;
    }
    if (finalCitation) bodyLines.push(finalCitation);
    return bodyLines.join('\n');
  }

  function inferPassageRangeFromText(text, fallbackStart, maxQ) {
    const src = String(text || '');
    const explicitRange = src.match(
      /(?:from\s+|từ\s+(?:câu\s+)?|questions?\s+|câu\s+)(\d{1,3})\s*(?:[-–—~]|to|đến)\s*(\d{1,3})/i
    );
    if (explicitRange) {
      const a = Math.max(1, Math.min(maxQ, parseInt(explicitRange[1], 10) || fallbackStart));
      const b = Math.max(a, Math.min(maxQ, parseInt(explicitRange[2], 10) || a));
      return { start: a, end: b };
    }
    const blankNums = [];
    const blankRe = /(?:\((\d{1,2})\)\s*(?:_{2,}|\.{4,}|…{2,})|\[\s*(\d{1,2})\s*\]\s*(?:_{2,}|\.{4,}|…{2,}))/g;
    let m;
    while ((m = blankRe.exec(src)) !== null) {
      const n = parseInt(m[1] || m[2], 10);
      if (n >= 1 && n <= maxQ) blankNums.push(n);
    }
    if (blankNums.length >= 2) {
      const a = Math.min(...blankNums);
      const b = Math.max(...blankNums);
      return { start: a, end: Math.max(a, Math.min(maxQ, b)) };
    }
    return null;
  }

  function extractStandalonePassageText(rawText) {
    const lines = String(rawText || '')
      .replace(/\r\n/g, '\n')
      .replace(/\r/g, '\n')
      .split('\n')
      .map((l) => l.trim());
    const qStartRe = /^\s*(?:Question|Câu|Q)\s*\d{1,3}\s*[:.\-)]*\s*/i;
    const rubricRe =
      /^(?:Exercise\s*\d+|Task\s*\d+|Part\s*[IVXLCDM\d]+|Bài\s*\d+)\s*[:.\-]?\s*(?:Mark\s+the\s+letter|Read\s+the\s+following|Choose|Complete|Đọc)/i;
    const readLeadRe =
      /^(?:Read\s+the\s+following\s+(?:passage|text|article|advertisement|announcement|leaflet|notice|email|letter|dialogue|extract|brochure)|Đọc\s+(?:đoạn\s+văn|bài\s+đọc|văn\s+bản))/i;

    const kept = [];
    let inferredTitle = '';
    for (let i = 0; i < lines.length; i += 1) {
      const line = lines[i];
      if (qStartRe.test(line)) break;
      if (!line) {
        if (kept.length > 0 && kept[kept.length - 1] !== '') kept.push('');
        continue;
      }
      if (kept.length === 0 && (rubricRe.test(line) || readLeadRe.test(line))) {
        continue;
      }
      if (!inferredTitle && kept.length === 0 && line.length <= 75 && !/[.?!]$/.test(line) && !/_{2,}/.test(line)) {
        inferredTitle = line.replace(/^["“']|["”']$/g, '').trim();
      }
      kept.push(line);
    }
    const content = kept.join('\n').replace(/\n{3,}/g, '\n\n').trim();
    return { title: inferredTitle, content };
  }

  // =========================================================================
  // RENDERERS
  // =========================================================================

  function renderExamRowHtml(ctx, st, ex, managedClasses, allSubs, allStudents, nowMs = Date.now()) {
    const status = getExamStatus(ex);
    const listStatus = getExamListStatus(ex, nowMs);
    const hasAudio = Boolean(ex.audioUrl || ex.ttsAudioScript);
    const qCount = Array.isArray(ex.questions) ? ex.questions.length : 0;
    const duration = Number(ex.durationMinutes || 0);
    const targetLabel = formatExamTargetSummary(ctx, ex);
    const dueLabel = ex.closeAt ? ` · hạn ${formatShortVnDateTime(ex.closeAt)}` : '';
    const audioMeta = hasAudio ? ' · có file nghe' : '';
    const pdfMeta = ex.mode === 'pdf_sheet' ? ' · PDF/Ảnh' : '';

    const exSubs = allSubs.filter((s) => s.examId === ex.id);
    const uniqueStudents = new Set(exSubs.map((s) => String(s.studentCode || '').toUpperCase()).filter(Boolean));
    const eligibleTotal = getEligibleStudentsCount(ex, allStudents, managedClasses);
    const avgScore =
      exSubs.length > 0 ? exSubs.reduce((acc, s) => acc + (Number(s.score) || 0), 0) / exSubs.length : 0;

    const statusPillHtml =
      listStatus === 'upcoming'
        ? `<span class="eadmin-status-pill is-upcoming">Sắp mở</span>`
        : listStatus === 'expired'
        ? `<span class="eadmin-status-pill is-closed is-expired">Hết hạn</span>`
        : listStatus === 'draft'
        ? `<span class="eadmin-status-pill is-draft">Bản nháp</span>`
        : listStatus === 'closed'
        ? `<span class="eadmin-status-pill is-closed">Đã đóng</span>`
        : `<span class="eadmin-status-pill is-published">Đã xuất bản</span>`;

    const audioPillHtml = hasAudio ? `<span class="eadmin-status-pill is-audio">Audio</span>` : '';

    const isUnassignedDraft = listStatus === 'draft' && exSubs.length === 0;
    const statsHtml = isUnassignedDraft
      ? `<div class="eadmin-row-stats">
           <div class="eadmin-row-stat-main">Chưa giao</div>
           <div class="eadmin-row-stat-sub">cho học sinh</div>
         </div>`
      : `<div class="eadmin-row-stats">
           <div class="eadmin-row-stat-main"><strong class="tabular-nums">${uniqueStudents.size}/${eligibleTotal}</strong> đã làm</div>
           <div class="eadmin-row-stat-sub">${
             exSubs.length > 0 ? `Điểm TB <span class="tabular-nums">${fmtScore(ctx, avgScore)}</span>` : 'Chưa có bài nộp'
           }</div>
         </div>`;

    const menuOpen = st.openMenuExamId === ex.id;
    const toggleStatusLabel = status === 'published' ? 'Đóng đề' : 'Mở đề';

    return `
      <div class="eadmin-exam-row" data-eadmin-row="${esc(ctx, ex.id)}">
        <div class="eadmin-icon-box ${hasAudio ? 'is-audio' : 'is-doc'}" aria-hidden="true">
          ${hasAudio ? STUDIO_ICONS.headphones : STUDIO_ICONS.clipboard}
        </div>

        <div class="eadmin-row-main" data-eadmin-open-row="${esc(ctx, ex.id)}" role="button" tabindex="0">
          <div class="eadmin-row-title">${esc(ctx, ex.title || 'Đề thi chưa đặt tên')}</div>
          <div class="eadmin-row-meta tabular-nums">
            ${qCount} câu · ${duration > 0 ? `${duration} phút` : 'Không giới hạn'} · ${esc(ctx, targetLabel)}${esc(ctx, dueLabel)}${esc(ctx, audioMeta)}${esc(ctx, pdfMeta)}
          </div>
        </div>

        <div class="eadmin-row-pills">
          ${statusPillHtml}
          ${audioPillHtml}
        </div>

        ${statsHtml}

        <div class="eadmin-row-actions">
          <button type="button" class="eadmin-link-btn" data-eadmin-copy-link="${esc(ctx, ex.id)}" title="Sao chép link làm bài">
            ${STUDIO_ICONS.copy}
            <span>Link</span>
          </button>
          <div class="eadmin-more-wrap">
            <button
              type="button"
              class="eadmin-more-btn"
              data-eadmin-menu-toggle="${esc(ctx, ex.id)}"
              aria-label="Thao tác khác cho ${esc(ctx, ex.title)}"
              aria-expanded="${menuOpen ? 'true' : 'false'}"
              aria-haspopup="menu"
            >
              ${STUDIO_ICONS.more}
            </button>
            ${
              menuOpen
                ? `
              <div class="eadmin-dropdown-menu" role="menu">
                <button type="button" class="eadmin-dropdown-item" role="menuitem" data-eadmin-menu-action="edit" data-exam-id="${esc(ctx, ex.id)}">Chỉnh sửa đề</button>
                <button type="button" class="eadmin-dropdown-item" role="menuitem" data-eadmin-menu-action="duplicate" data-exam-id="${esc(ctx, ex.id)}">Nhân bản đề</button>
                <button type="button" class="eadmin-dropdown-item" role="menuitem" data-eadmin-menu-action="preview" data-exam-id="${esc(ctx, ex.id)}">Xem thử như học sinh</button>
                <button type="button" class="eadmin-dropdown-item" role="menuitem" data-eadmin-menu-action="grades" data-exam-id="${esc(ctx, ex.id)}">Xem bảng điểm</button>
                <div class="eadmin-dropdown-sep" aria-hidden="true"></div>
                <button type="button" class="eadmin-dropdown-item" role="menuitem" data-eadmin-menu-action="toggle_status" data-exam-id="${esc(ctx, ex.id)}">${toggleStatusLabel}</button>
                <button type="button" class="eadmin-dropdown-item is-danger" role="menuitem" data-eadmin-menu-action="delete" data-exam-id="${esc(ctx, ex.id)}">Xóa đề</button>
              </div>
            `
                : ''
            }
          </div>
        </div>
      </div>
    `;
  }

  function renderExamListRowsHtml(ctx, st) {
    const data = ctx.appState?.data || {};
    const exams = Array.isArray(data.exams) ? data.exams : [];
    const allSubs = Array.isArray(data.submissions) ? data.submissions : [];
    const allStudents = Array.isArray(data.students) ? data.students : [];
    const managedClasses = getManagedClasses(data);

    const q = String(st.search || '').trim().toLowerCase();
    const statusFilter = st.statusFilter || 'all';
    const classFilter = st.classFilter || 'ALL';
    const nowMs = Date.now();

    const filtered = exams.filter((ex) => {
      if (statusFilter !== 'all' && getExamFilterBucket(ex, nowMs) !== statusFilter) return false;
      if (classFilter !== 'ALL') {
        const clsList = getExamAccessClasses(ex, managedClasses);
        if (ex.accessMode === 'students') return false;
        if (clsList.length > 0 && !clsList.some((c) => c.toUpperCase() === classFilter.toUpperCase())) {
          return false;
        }
      }
      if (q) {
        const hay = `${ex.title || ''} ${ex.subject || ''} ${formatExamTargetSummary(ctx, ex)}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (filtered.length === 0) {
      return `
        <div class="eadmin-empty">
          <div aria-hidden="true">${STUDIO_ICONS.clipboard}</div>
          <div class="eadmin-card-title">${exams.length === 0 ? 'Chưa có đề thi nào' : 'Không tìm thấy đề thi phù hợp'}</div>
          <div class="eadmin-card-sub">${
            exams.length === 0
              ? 'Bấm "+ Tạo đề thi mới" để tải file Word, PDF, ảnh chụp đề hoặc soạn đề mới.'
              : 'Thử thay đổi từ khóa tìm kiếm hoặc bộ lọc trạng thái / lớp.'
          }</div>
        </div>
      `;
    }

    return filtered.map((ex) => renderExamRowHtml(ctx, st, ex, managedClasses, allSubs, allStudents, nowMs)).join('');
  }

  function renderExamHub(ctx, st) {
    const data = ctx.appState?.data || {};
    const exams = Array.isArray(data.exams) ? data.exams : [];
    const subs = Array.isArray(data.submissions) ? data.submissions : [];
    const managedClasses = getManagedClasses(data);

    const nowMs = Date.now();
    const totalExams = exams.length;
    const openExams = exams.filter((e) => getExamListStatus(e, nowMs) === 'published').length;
    const todayIso = getTodayVnDateStr();
    const todaySubs = subs.filter((s) => isSubmissionToday(s, todayIso)).length;
    const avgAll = subs.length > 0 ? subs.reduce((acc, s) => acc + (Number(s.score) || 0), 0) / subs.length : 0;

    const countAll = exams.length;
    const countPub = exams.filter((e) => getExamFilterBucket(e, nowMs) === 'published').length;
    const countDraft = exams.filter((e) => getExamFilterBucket(e, nowMs) === 'draft').length;
    const countClosed = exams.filter((e) => getExamFilterBucket(e, nowMs) === 'closed').length;

    const statusTabs = [
      { key: 'all', label: 'Tất cả', count: countAll },
      { key: 'published', label: 'Đã xuất bản', count: countPub },
      { key: 'draft', label: 'Bản nháp', count: countDraft },
      { key: 'closed', label: 'Đã đóng', count: countClosed },
    ];

    return `
      <div class="eadmin-shell">
        <header class="eadmin-header">
          <div class="eadmin-header-text mob-hide">
            <h1 class="eadmin-title">Đề thi</h1>
            <p class="eadmin-subtitle">Tạo, giao và theo dõi kết quả làm bài của học sinh</p>
          </div>
          <div class="eadmin-header-actions">
            <button type="button" id="eadmin-btn-create" class="eadmin-btn-primary">
              ${STUDIO_ICONS.plus}
              <span>Tạo đề thi mới</span>
            </button>
          </div>
        </header>

        <section class="eadmin-kpi-grid" aria-label="Thống kê nhanh đề thi">
          <div class="eadmin-kpi-card">
            <div class="eadmin-kpi-val tabular-nums">${totalExams}</div>
            <div class="eadmin-kpi-label"><span class="mob-hide">Tổng số đề</span><span class="mob-only">Tổng đề</span></div>
          </div>
          <div class="eadmin-kpi-card">
            <div class="eadmin-kpi-val tabular-nums">${openExams}</div>
            <div class="eadmin-kpi-label"><span class="mob-hide">Đang mở cho học sinh</span><span class="mob-only">Đang mở</span></div>
          </div>
          <div class="eadmin-kpi-card">
            <div class="eadmin-kpi-val tabular-nums">${todaySubs}</div>
            <div class="eadmin-kpi-label"><span class="mob-hide">Bài làm hôm nay</span><span class="mob-only">Hôm nay</span></div>
          </div>
          <div class="eadmin-kpi-card">
            <div class="eadmin-kpi-val tabular-nums">${subs.length > 0 ? fmtScore(ctx, avgAll) : '0,0'}</div>
            <div class="eadmin-kpi-label"><span class="mob-hide">Điểm trung bình</span><span class="mob-only">Điểm TB</span></div>
          </div>
        </section>

        <section class="eadmin-filter-bar" aria-label="Tìm kiếm và lọc đề thi">
          <div class="eadmin-search-class-row">
            <div class="eadmin-search-wrap">
              <span class="eadmin-search-icon" aria-hidden="true">${STUDIO_ICONS.search}</span>
              <input
                id="eadmin-search-input"
                type="search"
                class="eadmin-search-input"
                placeholder="Tìm theo tên đề thi..."
                value="${esc(ctx, st.search || '')}"
              />
            </div>

            <select id="eadmin-class-filter" class="eadmin-select eadmin-filter-select" aria-label="Lọc theo lớp">
              <option value="ALL" ${st.classFilter === 'ALL' ? 'selected' : ''}>Lớp</option>
              ${managedClasses
                .map(
                  (cls) => `
                <option value="${esc(ctx, cls)}" ${st.classFilter === cls ? 'selected' : ''}>Lớp ${esc(ctx, cls)}</option>
              `
                )
                .join('')}
            </select>
          </div>

          <div class="eadmin-filter-pills mob-chip-rail" role="tablist" aria-label="Lọc theo trạng thái">
            ${statusTabs
              .map(
                (tab) => `
              <button
                type="button"
                role="tab"
                aria-selected="${st.statusFilter === tab.key ? 'true' : 'false'}"
                data-eadmin-status="${tab.key}"
                class="eadmin-filter-pill ${st.statusFilter === tab.key ? 'is-active' : ''}"
              >
                <span>${tab.label}</span>
                <span class="tabular-nums">${tab.count}</span>
              </button>
            `
              )
              .join('')}
          </div>
        </section>

        <section id="eadmin-exam-list" class="eadmin-exam-list" aria-label="Danh sách đề thi">
          ${renderExamListRowsHtml(ctx, st)}
        </section>
      </div>
    `;
  }

  function renderStepper(st) {
    const steps = [
      { num: 1, label: 'Tải đề lên' },
      { num: 2, label: 'Kiểm tra & nhập đáp án' },
      { num: 3, label: 'Cài đặt đề thi' },
      { num: 4, label: 'Hoàn tất & giao bài' },
    ];
    const hasQuestions = Boolean(st.draft?.questions?.length);
    return `
      <nav class="eadmin-stepper" aria-label="Các bước tạo đề thi">
        ${steps
          .map((s) => {
            const isDone = s.num < st.step;
            const isActive = s.num === st.step;
            const cls = isDone ? 'is-done' : isActive ? 'is-active' : 'is-upcoming';
            const canClick = s.num === 1 || hasQuestions || s.num <= st.step;
            return `
              <button
                type="button"
                data-eadmin-goto-step="${s.num}"
                ${canClick ? '' : 'disabled'}
                class="eadmin-step-item ${cls}"
                aria-current="${isActive ? 'step' : 'false'}"
              >
                <span class="eadmin-step-num" aria-hidden="true">${isDone ? STUDIO_ICONS.check : s.num}</span>
                <span>${s.label}</span>
              </button>
            `;
          })
          .join('')}
      </nav>
    `;
  }

  function renderToggleRow(id, title, subtitle, checked) {
    return `
      <div class="eadmin-toggle-row">
        <div class="eadmin-toggle-text">
          <div class="eadmin-toggle-title">${title}</div>
          ${subtitle ? `<div class="eadmin-toggle-sub">${subtitle}</div>` : ''}
        </div>
        <button
          type="button"
          id="${id}"
          role="switch"
          aria-checked="${checked ? 'true' : 'false'}"
          class="eadmin-switch ${checked ? 'is-on' : ''}"
        >
          <span class="eadmin-switch-knob"></span>
        </button>
      </div>
    `;
  }

  function renderStep1(ctx, st) {
    const mode = st.inputMode || 'file';
    const modeCards = [
      {
        key: 'file',
        icon: STUDIO_ICONS.upload,
        title: 'Tải file đề',
        sub: 'Word, PDF hoặc ảnh chụp đề',
        tone: 'is-rose',
      },
      {
        key: 'paste',
        icon: STUDIO_ICONS.lines,
        title: 'Dán văn bản',
        sub: 'Copy đề từ Word hoặc web rồi dán',
        tone: 'is-sky',
      },
      {
        key: 'manual',
        icon: STUDIO_ICONS.pen,
        title: 'Soạn từng câu',
        sub: 'Nhập trực tiếp hoặc lấy từ ngân hàng đề',
        tone: 'is-mint',
      },
    ];

    const ocrProg = st.ocrProgress;
    const previews = Array.isArray(st.ocrPreviews) ? st.ocrPreviews : [];
    const hasOcrText = Boolean(String(st.ocrRawText || '').trim());

    let modeBodyHtml = '';
    if (mode === 'file') {
      const pdfSheetPanelHtml = st.pdfSheetMode
        ? `
          <div class="space-y-3 p-4 rounded-2xl border" style="border-color:var(--eadmin-border-strong);background:var(--eadmin-surface-2)">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div class="eadmin-toggle-title">Chế độ PDF / Ảnh + Phiếu tô nhanh</div>
                <div class="eadmin-toggle-sub">Học sinh xem file đề PDF/Ảnh gốc và tô đáp án nhanh bên cạnh.</div>
              </div>
              <button type="button" id="eadmin-toggle-pdf-sheet" class="text-xs font-bold underline cursor-pointer" style="color:var(--eadmin-primary)">
                ← Tách câu tự động
              </button>
            </div>
            <div class="eadmin-field-grid">
              <div class="eadmin-field">
                <label for="eadmin-pdf-sheet-file" class="eadmin-field-label">File PDF hoặc ảnh chụp đề</label>
                <input id="eadmin-pdf-sheet-file" type="file" accept=".pdf,.png,.jpg,.jpeg,.webp" class="text-xs w-full" />
                ${
                  st.draft?.fileUrl
                    ? `<p class="eadmin-field-hint">Đã tải sẵn: ${esc(ctx, st.draft._sourceFileName || st.draft.fileUrl)}</p>`
                    : ''
                }
              </div>
              <div class="eadmin-field">
                <label for="eadmin-pdf-sheet-count" class="eadmin-field-label">Số câu hỏi</label>
                <input id="eadmin-pdf-sheet-count" type="number" min="1" max="120" value="${esc(ctx, String(st.draft?.questions?.length || 40))}" class="eadmin-input tabular-nums" />
              </div>
            </div>
            <div class="eadmin-field">
              <label for="eadmin-pdf-sheet-key" class="eadmin-field-label">Chuỗi đáp án nhanh (không bắt buộc)</label>
              <input id="eadmin-pdf-sheet-key" type="text" placeholder="VD: 1A 2B 3C 4D 5A..." value="${esc(ctx, st._pdfQuickKey || '')}" class="eadmin-input" />
            </div>
            <div>
              <button type="button" id="eadmin-btn-create-pdf-sheet" class="eadmin-btn-primary">Tạo phiếu tô &amp; tiếp tục →</button>
            </div>
          </div>
        `
        : `
          <div id="eadmin-dropzone" class="eadmin-dropzone" tabindex="0">
            <input id="eadmin-file-input" type="file" multiple accept=".docx,.pdf,.jpg,.jpeg,.png,.webp,.txt" class="hidden" />
            <div class="eadmin-dropzone-icon" aria-hidden="true">${STUDIO_ICONS.upload}</div>
            <div class="eadmin-dropzone-title">Kéo thả file vào đây hoặc chọn file</div>
            <div class="eadmin-dropzone-sub">Hỗ trợ .docx, .pdf, .jpg, .png. Tối đa 20 MB</div>
            <button type="button" id="eadmin-btn-pick-files" class="eadmin-btn-primary mt-1">
              ${STUDIO_ICONS.upload}
              <span>Chọn file từ máy</span>
            </button>
            <button type="button" id="eadmin-toggle-pdf-sheet" class="text-xs font-bold underline cursor-pointer mt-1" style="color:var(--eadmin-primary)">
              Hoặc dùng chế độ PDF/Ảnh + Phiếu tô
            </button>
          </div>
        `;

      const ocrFeedbackHtml =
        ocrProg || previews.length > 0 || hasOcrText
          ? `
            <div class="eadmin-ocr-box">
              ${
                ocrProg
                  ? `
                <div class="eadmin-ocr-head">
                  <span id="eadmin-ocr-progress-msg">${esc(ctx, ocrProg.message || 'Đang nhận diện...')}</span>
                  <span id="eadmin-ocr-progress-pct" class="tabular-nums">${Math.round(ocrProg.pct || 0)}%</span>
                </div>
                <div class="eadmin-ocr-progress-bar">
                  <div id="eadmin-ocr-progress-fill" class="eadmin-ocr-progress-fill" style="width:${Math.max(4, Math.min(100, Math.round(ocrProg.pct || 0)))}%"></div>
                </div>
              `
                  : ''
              }
              ${
                previews.length > 0
                  ? `
                <div class="eadmin-thumb-strip">
                  ${previews
                    .map(
                      (pv) => `
                    <div class="eadmin-thumb-item" title="${esc(ctx, pv.name || 'Trang đề')}">
                      ${pv.previewUrl ? `<img src="${esc(ctx, pv.previewUrl)}" alt="${esc(ctx, pv.name || 'Trang đề')}" />` : ''}
                    </div>
                  `
                    )
                    .join('')}
                </div>
              `
                  : ''
              }
              ${
                hasOcrText && !ocrProg
                  ? `
                <div class="eadmin-field">
                  <div class="flex flex-wrap items-center justify-between gap-2">
                    <label for="eadmin-ocr-raw-preview" class="eadmin-field-label">Văn bản trích xuất (có thể chỉnh trước khi phân tích)</label>
                    <button type="button" id="eadmin-btn-analyze-ocr" class="eadmin-btn-primary eadmin-btn-sm">Phân tích &amp; tiếp tục →</button>
                  </div>
                  <textarea id="eadmin-ocr-raw-preview" class="eadmin-textarea font-mono text-xs" rows="5">${esc(ctx, st.ocrRawText || '')}</textarea>
                </div>
              `
                  : ''
              }
            </div>
          `
          : '';

      const keyCount = Object.keys(st.attachKeyMap || {}).length;
      const attachRowHtml = `
        <div>
          <input id="eadmin-key-file-input" type="file" accept=".xlsx,.csv,.txt,.docx" class="hidden" />
          <div id="eadmin-btn-attach-key" class="eadmin-answer-attach-row" role="button" tabindex="0">
            <span class="truncate">
              ${
                st.attachKeyName
                  ? `Đã kèm: <strong>${esc(ctx, st.attachKeyName)}</strong> (${keyCount} đáp án)`
                  : 'Kèm file đáp án (không bắt buộc)'
              }
            </span>
            <span class="inline-flex items-center gap-1 shrink-0">
              ${
                st.attachKeyName
                  ? `<button type="button" id="eadmin-btn-clear-key" class="eadmin-icon-btn" title="Gỡ file đáp án" aria-label="Gỡ file đáp án">×</button>`
                  : `<span aria-hidden="true">${STUDIO_ICONS.plus}</span>`
              }
            </span>
          </div>
        </div>
      `;

      modeBodyHtml = `
        <div class="eadmin-upload-grid">
          <div class="eadmin-card">
            ${pdfSheetPanelHtml}
            ${ocrFeedbackHtml}
            ${attachRowHtml}
            <div class="mt-3">
              ${renderToggleRow(
                'eadmin-sw-auto-answers',
                'Tự nhận đáp án từ file đề',
                'Nhận dấu * hoặc chữ gạch chân ở phương án đúng',
                st.autoDetectAnswers !== false
              )}
              ${renderToggleRow(
                'eadmin-sw-auto-passages',
                'Tự động nhận dạng đoạn văn và nhóm câu',
                'Dùng cho bài đọc hiểu, điền từ vào đoạn văn',
                st.autoDetectPassages !== false
              )}
            </div>
          </div>

          <aside class="eadmin-format-card">
            <div>
              <div class="eadmin-card-title">Định dạng đề chuẩn</div>
              <div class="eadmin-card-sub">Soạn đề theo mẫu này để tách câu chính xác nhất</div>
            </div>
            <div class="eadmin-format-code-box">Question 1: She ____ to school every day.
A. go  <strong style="color:var(--eadmin-ok-ink)">*B. goes</strong>  C. going  D. gone

Question 2: Choose the odd one out.
A. apple  B. banana
C. <u>carrot</u>  D. orange</div>
            <div class="flex flex-col gap-2.5 mt-1">
              <button type="button" id="eadmin-btn-dl-word-tpl" class="eadmin-template-btn">
                ${STUDIO_ICONS.download}
                <span>Tải đề Word mẫu</span>
              </button>
              <button type="button" id="eadmin-btn-dl-excel-tpl" class="eadmin-template-btn">
                ${STUDIO_ICONS.download}
                <span>Tải file đáp án mẫu (Excel)</span>
              </button>
            </div>
          </aside>
        </div>
      `;
    } else if (mode === 'paste') {
      modeBodyHtml = `
        <div class="eadmin-card space-y-4">
          <div class="eadmin-field-grid">
            <div class="eadmin-field">
              <label for="eadmin-paste-title" class="eadmin-field-label">Tên đề thi (không bắt buộc)</label>
              <input id="eadmin-paste-title" type="text" class="eadmin-input" placeholder="VD: Đề ôn tập giữa kỳ 1 - Tiếng Anh 12" value="${esc(ctx, st.draft?.title || '')}" />
            </div>
            <div class="eadmin-field">
              <label for="eadmin-paste-quick-key" class="eadmin-field-label">Chuỗi đáp án đi kèm (không bắt buộc)</label>
              <input id="eadmin-paste-quick-key" type="text" class="eadmin-input" placeholder="VD: 1B 2C 3A 4D..." value="${esc(ctx, st._pasteQuickKey || '')}" />
            </div>
          </div>
          <div class="eadmin-field">
            <label for="eadmin-paste-textarea" class="eadmin-field-label">Dán nội dung đề thi vào đây</label>
            <textarea
              id="eadmin-paste-textarea"
              class="eadmin-textarea font-mono text-xs"
              rows="10"
              placeholder="Question 1: She ____ to school every day.&#10;A. go   *B. goes   C. going   D. gone&#10;&#10;PASSAGE 1: Read the following passage...&#10;Question 2: ..."
            >${esc(ctx, st.ocrRawText || '')}</textarea>
          </div>
          <div>
            ${renderToggleRow(
              'eadmin-sw-auto-answers',
              'Tự nhận đáp án từ văn bản',
              'Nhận dấu * hoặc bảng đáp án cuối đề',
              st.autoDetectAnswers !== false
            )}
            ${renderToggleRow(
              'eadmin-sw-auto-passages',
              'Tự động nhận dạng đoạn văn và nhóm câu',
              'Tạo ngữ cảnh đoạn văn cho bài đọc hiểu / điền từ',
              st.autoDetectPassages !== false
            )}
          </div>
          <div class="flex justify-end">
            <button type="button" id="eadmin-btn-parse-paste" class="eadmin-btn-primary">
              Phân tích &amp; tiếp tục →
            </button>
          </div>
        </div>
      `;
    } else {
      const allExams = Array.isArray(ctx.appState?.data?.exams) ? ctx.appState.data.exams : [];
      const bankQCount = allExams.reduce((acc, ex) => acc + (ex.questions?.length || 0), 0);
      modeBodyHtml = `
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div class="eadmin-card flex flex-col justify-between gap-4">
            <div>
              <div class="eadmin-card-title">Tạo đề trống (1 câu mẫu)</div>
              <div class="eadmin-card-sub">Bắt đầu nhanh với 1 câu trắc nghiệm mẫu để sửa và thêm câu mới.</div>
            </div>
            <button type="button" id="eadmin-btn-manual-blank" class="eadmin-btn-primary eadmin-btn-block">Tạo đề trống (1 câu mẫu)</button>
          </div>

          <div class="eadmin-card flex flex-col justify-between gap-4">
            <div>
              <div class="eadmin-card-title">Tạo nhanh N câu</div>
              <div class="eadmin-card-sub">Khởi tạo sẵn số lượng câu trắc nghiệm trống và tự chia đều thang điểm 10.</div>
            </div>
            <div class="flex items-center gap-2">
              <input id="eadmin-manual-count" type="number" min="1" max="100" value="${esc(ctx, String(st._manualCount || 10))}" class="eadmin-input max-w-[96px] text-center tabular-nums" aria-label="Số câu muốn tạo" />
              <button type="button" id="eadmin-btn-manual-batch" class="eadmin-btn-primary flex-1">Tạo nhanh N câu</button>
            </div>
          </div>

          <div class="eadmin-card flex flex-col justify-between gap-4">
            <div>
              <div class="eadmin-card-title">Lấy câu hỏi từ ngân hàng đề</div>
              <div class="eadmin-card-sub">Chọn lọc câu hỏi từ ${allExams.length} đề hiện có (${bankQCount} câu hỏi).</div>
            </div>
            <button type="button" id="eadmin-btn-open-qbank" class="eadmin-btn-outline eadmin-btn-block">Lấy câu hỏi từ ngân hàng đề</button>
          </div>
        </div>
      `;
    }

    return `
      <div class="eadmin-mode-grid">
        ${modeCards
          .map(
            (c) => `
          <button
            type="button"
            data-eadmin-mode="${c.key}"
            class="eadmin-mode-card ${mode === c.key ? 'is-active' : ''}"
          >
            <div class="eadmin-mode-icon ${c.tone}" aria-hidden="true">${c.icon}</div>
            <div>
              <div class="eadmin-mode-title">${c.title}</div>
              <div class="eadmin-mode-sub">${c.sub}</div>
            </div>
          </button>
        `
          )
          .join('')}
      </div>
      ${modeBodyHtml}
    `;
  }

  function renderStep2OverviewHtml(ctx, draft) {
    const questions = draft.questions || [];
    const passages = draft.passages || [];
    let lastPassageId = null;
    const itemsHtml = questions
      .map((q, idx) => {
        let passageHeader = '';
        if (q.passageId && q.passageId !== lastPassageId) {
          const p = passages.find((item) => item.id === q.passageId);
          if (p) {
            passageHeader = `
              <div class="exam-passage-box">
                <div class="exam-passage-head">
                  <span class="exam-passage-badge">${esc(ctx, p.title || 'Đoạn văn')}</span>
                </div>
                <div class="exam-passage-body">${
                  typeof ctx.formatExamPassageHtml === 'function'
                    ? ctx.formatExamPassageHtml(p.content || '')
                    : esc(ctx, p.content || '')
                }</div>
              </div>
            `;
          }
        }
        lastPassageId = q.passageId || null;

        const type = String(q.type || 'mcq').toLowerCase();
        const answered = isQuestionAnswered(q);
        const typeLabel =
          type === 'fill'
            ? 'Điền từ'
            : type === 'tf'
            ? 'Đúng / Sai'
            : type === 'tf_group'
            ? 'Đúng / Sai nhiều ý'
            : 'Trắc nghiệm';
        const rawStem = String(q.question || '');
        const formattedStemHtml = rawStem
          ? typeof ctx.formatExamQuestionHtml === 'function'
            ? ctx.formatExamQuestionHtml(rawStem)
            : esc(ctx, rawStem).replace(/\n/g, '<br>')
          : esc(ctx, '(Chưa nhập nội dung câu hỏi)');

        const answerAreaHtml =
          type === 'fill'
            ? `<div class="text-xs font-bold" style="color:var(--eadmin-ok-ink)">Đáp án chấp nhận: ${esc(
                ctx,
                (q.acceptedAnswers || []).join(' | ') || q.correct || '(Chưa nhập)'
              )}</div>`
            : type === 'tf_group'
            ? `<div class="eadmin-tfg-list">
                ${(q.statements || [])
                  .map((stItem) => {
                    const isT = stItem.correct === 'TRUE';
                    const isF = stItem.correct === 'FALSE';
                    const ansBadge = isT
                      ? `<span class="eadmin-tfg-pill is-true">Đúng</span>`
                      : isF
                      ? `<span class="eadmin-tfg-pill is-false">Sai</span>`
                      : `<span class="eadmin-tfg-pill is-missing">Chưa chọn</span>`;
                    return `
                      <div class="eadmin-tfg-overview-row">
                        <span class="eadmin-tfg-key">${esc(ctx, stItem.key || 'a')})</span>
                        <span class="flex-1 text-sm font-semibold break-words">${esc(ctx, stItem.text || '(Chưa nhập ý)')}</span>
                        ${ansBadge}
                      </div>
                    `;
                  })
                  .join('')}
              </div>`
            : `<div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                ${(q.options || [])
                  .map((opt, oIdx) => {
                    const letter = LETTERS[oIdx] || String(oIdx + 1);
                    const isCorr = String(q.correct || '').toUpperCase() === letter;
                    const body = stripOptionPrefix(opt, oIdx);
                    return `
                      <button
                        type="button"
                        data-eadmin-overview-pick="${idx}"
                        data-letter="${letter}"
                        class="eadmin-opt-card text-left cursor-pointer ${isCorr ? 'is-correct' : ''}"
                      >
                        <span class="eadmin-opt-badge">${letter}</span>
                        <span class="flex-1 text-sm font-semibold">${esc(ctx, body || opt)}</span>
                      </button>
                    `;
                  })
                  .join('')}
              </div>`;

        return `
          ${passageHeader}
          <div class="eadmin-all-q-card">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="flex flex-wrap items-center gap-2">
                <span class="eadmin-qnum-pill">Câu ${idx + 1}</span>
                <span class="eadmin-meta-pill">${typeLabel}</span>
                <span class="eadmin-meta-pill tabular-nums">${q.points ?? 0.25} điểm</span>
                ${
                  answered
                    ? `<span class="eadmin-status-pill is-published">Có đáp án</span>`
                    : `<span class="eadmin-status-pill" style="background:var(--eadmin-warn-bg);color:var(--eadmin-warn-ink)">Thiếu đáp án</span>`
                }
              </div>
              <button type="button" data-eadmin-edit-q="${idx}" class="eadmin-btn-outline eadmin-btn-sm">Sửa chi tiết</button>
            </div>
            <div class="text-sm font-bold leading-relaxed break-words min-w-0">${formattedStemHtml}</div>
            ${answerAreaHtml}
          </div>
        `;
      })
      .join('');

    return `<div class="eadmin-all-questions-list">${itemsHtml}</div>`;
  }

  function renderStep2(ctx, st) {
    const draft = st.draft || createEmptyDraft();
    const questions = draft.questions || [];
    if (questions.length === 0) {
      questions.push(createSampleQuestion(0, 10));
      draft.questions = questions;
    }
    if (st.selectedQIdx < 0 || st.selectedQIdx >= questions.length) {
      st.selectedQIdx = 0;
    }

    const stats = getDraftStats(draft);
    const missingCount = stats.missingNumbers.length;
    const missingPreview =
      stats.missingNumbers.length > 8
        ? `${stats.missingNumbers.slice(0, 8).join(', ')}, ...`
        : stats.missingNumbers.join(', ');

    const bannerHtml =
      missingCount > 0
        ? `
        <div class="eadmin-banner is-warn">
          <div class="eadmin-banner-main">
            <div class="eadmin-banner-icon" aria-hidden="true">${STUDIO_ICONS.warn}</div>
            <div>
              <div class="eadmin-banner-title">
                Đã nhận ${stats.total} câu: ${stats.mcqCount} trắc nghiệm, ${stats.fillCount} điền từ${
                  stats.tfCount > 0 ? `, ${stats.tfCount} đúng/sai` : ''
                }${stats.tfGroupCount > 0 ? `, ${stats.tfGroupCount} đúng/sai nhiều ý` : ''} · ${stats.passageCount} đoạn văn
              </div>
              <div class="eadmin-banner-sub">
                Còn <strong>${missingCount} câu chưa có đáp án</strong> (câu ${missingPreview}). Chọn đáp án đúng hoặc dán chuỗi đáp án ở khung bên trái.
              </div>
            </div>
          </div>
          <button type="button" id="eadmin-btn-jump-missing" class="eadmin-btn-amber eadmin-btn-sm">Đến câu thiếu đáp án</button>
        </div>
      `
        : `
        <div class="eadmin-banner is-ok">
          <div class="eadmin-banner-main">
            <div class="eadmin-banner-icon" aria-hidden="true">${STUDIO_ICONS.check}</div>
            <div>
              <div class="eadmin-banner-title">
                Đã nhận ${stats.total} câu: ${stats.mcqCount} trắc nghiệm, ${stats.fillCount} điền từ${
                  stats.tfCount > 0 ? `, ${stats.tfCount} đúng/sai` : ''
                }${stats.tfGroupCount > 0 ? `, ${stats.tfGroupCount} đúng/sai nhiều ý` : ''} · ${stats.passageCount} đoạn văn
              </div>
              <div class="eadmin-banner-sub">Tất cả ${stats.total} câu hỏi đã có đáp án chuẩn. Có thể tiếp tục cài đặt đề thi.</div>
            </div>
          </div>
        </div>
      `;

    if (st.showAllOverview) {
      return `
        ${bannerHtml}
        ${renderStep2OverviewHtml(ctx, draft)}
        <div class="eadmin-review-footer">
          <div class="eadmin-review-nav-pair">
            <button type="button" id="eadmin-btn-step2-back" class="eadmin-btn-outline">Quay lại</button>
          </div>
          <div class="eadmin-review-step-pair">
            <button type="button" id="eadmin-btn-step2-next" class="eadmin-btn-primary">Tiếp tục: Cài đặt đề thi &gt;</button>
          </div>
        </div>
      `;
    }

    const qIdx = st.selectedQIdx;
    const q = questions[qIdx];
    const qType = String(q.type || 'mcq').toLowerCase();
    const passage = q.passageId ? (draft.passages || []).find((p) => p.id === q.passageId) : null;

    let passageRangeLabel = '';
    if (passage) {
      const linkedNums = questions
        .map((item, idx) => (item.passageId === passage.id ? idx + 1 : null))
        .filter(Boolean);
      if (linkedNums.length === 1) passageRangeLabel = `Câu ${linkedNums[0]}`;
      else if (linkedNums.length > 1) passageRangeLabel = `Câu ${linkedNums[0]} – ${linkedNums[linkedNums.length - 1]}`;
    }

    const pdfPreviewHtml =
      draft.mode === 'pdf_sheet' && draft.fileUrl
        ? `
        <div class="eadmin-card space-y-2.5">
          <div class="flex items-center justify-between gap-2">
            <span class="eadmin-field-label">File đề PDF / Ảnh gốc</span>
            <a href="${esc(ctx, draft.fileUrl)}" target="_blank" rel="noopener noreferrer" class="text-xs font-bold underline" style="color:var(--eadmin-primary)">Mở tab mới</a>
          </div>
          ${
            draft.fileType === 'IMAGE'
              ? `<img src="${esc(ctx, draft.fileUrl)}" alt="Đề thi ảnh" class="max-h-72 w-auto rounded-xl border" style="border-color:var(--eadmin-border)" />`
              : `<iframe src="${esc(ctx, draft.fileUrl)}" title="Xem đề PDF" class="w-full h-64 rounded-xl border" style="border-color:var(--eadmin-border)"></iframe>`
          }
        </div>
      `
        : '';

    const passageBarHtml = passage
      ? `
        <div class="eadmin-passage-bar">
          <span class="eadmin-passage-badge">${esc(ctx, passage.title || 'Đoạn văn')}${passageRangeLabel ? ` · ${passageRangeLabel}` : ''}</span>
          <span class="eadmin-passage-snippet">${esc(ctx, String(passage.content || '').slice(0, 90))}${
            String(passage.content || '').length > 90 ? '…' : ''
          }</span>
          <button type="button" id="eadmin-btn-edit-passage" class="text-xs font-extrabold cursor-pointer shrink-0 whitespace-nowrap" style="color:var(--eadmin-primary)">
            Sửa đoạn văn
          </button>
        </div>
      `
      : `
        <div class="eadmin-passage-bar">
          <span class="eadmin-passage-snippet">Câu hỏi độc lập (chưa gắn đoạn văn đọc hiểu)</span>
          <button type="button" id="eadmin-btn-link-passage" class="text-xs font-extrabold cursor-pointer shrink-0 whitespace-nowrap" style="color:var(--eadmin-primary)">
            + Gắn vào đoạn văn
          </button>
        </div>
      `;

    let optionsAreaHtml = '';
    if (qType === 'fill') {
      const fillVal = (
        q.acceptedAnswers && q.acceptedAnswers.length > 0 ? q.acceptedAnswers : q.correct ? [q.correct] : []
      ).join(' | ');
      optionsAreaHtml = `
        <div class="eadmin-fill-box">
          <label for="eadmin-fill-answers" class="eadmin-field-label">Các đáp án đúng được chấp nhận (cách nhau bằng dấu |)</label>
          <input
            id="eadmin-fill-answers"
            type="text"
            class="eadmin-input"
            placeholder="VD: goes | has gone"
            value="${esc(ctx, fillVal)}"
          />
          <p class="eadmin-field-hint">Hệ thống tự rút gọn khoảng trắng và chấm không phân biệt chữ hoa/thường.</p>
        </div>
      `;
    } else if (qType === 'tf_group') {
      const stmts = normalizeTfGroupStatements(q.statements);
      q.statements = stmts;
      optionsAreaHtml = `
        <div class="eadmin-tfg-list">
          ${stmts
            .map((stItem, sIdx) => {
              const isT = stItem.correct === 'TRUE';
              const isF = stItem.correct === 'FALSE';
              return `
                <div class="eadmin-tfg-row ${isT ? 'is-true' : isF ? 'is-false' : ''}">
                  <span class="eadmin-tfg-key">${esc(ctx, stItem.key)})</span>
                  <input
                    type="text"
                    class="eadmin-opt-input"
                    data-eadmin-tfg-text="${sIdx}"
                    placeholder="Nội dung ý ${esc(ctx, stItem.key)}..."
                    value="${esc(ctx, stItem.text || '')}"
                  />
                  <div class="eadmin-tfg-toggle" role="group" aria-label="Đáp án ý ${esc(ctx, stItem.key)}">
                    <button
                      type="button"
                      class="eadmin-tfg-btn ${isT ? 'is-true' : ''}"
                      data-eadmin-tfg-set="${sIdx}"
                      data-eadmin-tfg-val="TRUE"
                    >Đúng</button>
                    <button
                      type="button"
                      class="eadmin-tfg-btn ${isF ? 'is-false' : ''}"
                      data-eadmin-tfg-set="${sIdx}"
                      data-eadmin-tfg-val="FALSE"
                    >Sai</button>
                  </div>
                  ${
                    stmts.length > 2
                      ? `<button type="button" class="eadmin-icon-btn" data-eadmin-tfg-del="${sIdx}" title="Xóa ý ${esc(ctx, stItem.key)}" aria-label="Xóa ý ${esc(ctx, stItem.key)}">×</button>`
                      : ''
                  }
                </div>
              `;
            })
            .join('')}
        </div>
        <p class="eadmin-field-hint mt-2">Thang điểm chuẩn Bộ GD&amp;ĐT (câu 4 ý): đúng 1 ý = 10%, 2 ý = 25%, 3 ý = 50%, 4 ý = 100% điểm câu.</p>
      `;
    } else if (qType === 'tf') {
      const tfOpts = [
        { letter: 'A', label: stripOptionPrefix(q.options?.[0] || 'Đúng', 0) || 'Đúng' },
        { letter: 'B', label: stripOptionPrefix(q.options?.[1] || 'Sai', 1) || 'Sai' },
      ];
      optionsAreaHtml = `
        <div class="eadmin-opt-list">
          ${tfOpts
            .map((opt) => {
              const isCorrect = String(q.correct || '').toUpperCase() === opt.letter;
              return `
                <div class="eadmin-opt-card ${isCorrect ? 'is-correct' : ''}" data-eadmin-set-correct="${opt.letter}">
                  <button type="button" class="eadmin-opt-badge" data-eadmin-set-correct="${opt.letter}" aria-label="Chọn ${opt.letter} đúng">
                    ${opt.letter}
                  </button>
                  <input
                    type="text"
                    class="eadmin-opt-input"
                    data-eadmin-opt-idx="${opt.letter === 'A' ? 0 : 1}"
                    value="${esc(ctx, opt.label)}"
                  />
                  ${
                    isCorrect
                      ? `<span class="eadmin-opt-correct-pill">Đáp án đúng</span>`
                      : `<button type="button" class="w-5 h-5 rounded-full border-2 shrink-0 cursor-pointer" style="border-color:var(--eadmin-border-strong)" data-eadmin-set-correct="${opt.letter}" aria-label="Đặt ${opt.letter} là đáp án đúng"></button>`
                  }
                </div>
              `;
            })
            .join('')}
        </div>
      `;
    } else {
      const opts = Array.isArray(q.options) && q.options.length ? q.options : ['A. ', 'B. ', 'C. ', 'D. '];
      optionsAreaHtml = `
        <div class="eadmin-opt-list">
          ${opts
            .map((rawOpt, oIdx) => {
              const letter = LETTERS[oIdx] || String(oIdx + 1);
              const isCorrect = String(q.correct || '').toUpperCase() === letter;
              const body = stripOptionPrefix(rawOpt, oIdx);
              return `
                <div class="eadmin-opt-card ${isCorrect ? 'is-correct' : ''}">
                  <button
                    type="button"
                    class="eadmin-opt-badge"
                    data-eadmin-set-correct="${letter}"
                    aria-label="Chọn đáp án ${letter}"
                  >${letter}</button>
                  <input
                    type="text"
                    class="eadmin-opt-input"
                    data-eadmin-opt-idx="${oIdx}"
                    placeholder="Nội dung phương án ${letter}..."
                    value="${esc(ctx, body)}"
                  />
                  ${
                    isCorrect
                      ? `<span class="eadmin-opt-correct-pill">Đáp án đúng</span>`
                      : `<button type="button" class="w-5 h-5 rounded-full border-2 shrink-0 cursor-pointer" style="border-color:var(--eadmin-border-strong)" data-eadmin-set-correct="${letter}" aria-label="Đặt ${letter} là đáp án đúng"></button>`
                  }
                  ${
                    opts.length > 2
                      ? `<button type="button" class="eadmin-icon-btn" data-eadmin-del-opt="${oIdx}" title="Xóa phương án ${letter}" aria-label="Xóa phương án ${letter}">×</button>`
                      : ''
                  }
                </div>
              `;
            })
            .join('')}
        </div>
      `;
    }

    const qMediaHtml =
      q.imageUrl || q.audioUrl
        ? `
        <div class="eadmin-media-preview">
          ${
            q.imageUrl
              ? `
            <div class="flex items-center gap-2">
              <img src="${esc(ctx, q.imageUrl)}" alt="Ảnh minh họa câu ${qIdx + 1}" class="max-h-24 w-auto rounded-lg border" style="border-color:var(--eadmin-border)" />
              <button type="button" id="eadmin-btn-clear-q-img" class="eadmin-icon-btn is-danger" title="Xóa ảnh" aria-label="Xóa ảnh">×</button>
            </div>
          `
              : ''
          }
          ${
            q.audioUrl
              ? `
            <div class="flex items-center gap-2 flex-1 min-w-[200px]">
              <audio controls src="${esc(ctx, q.audioUrl)}" class="w-full h-9"></audio>
              <button type="button" id="eadmin-btn-clear-q-audio" class="eadmin-icon-btn is-danger" title="Xóa audio" aria-label="Xóa audio">×</button>
            </div>
          `
              : ''
          }
        </div>
      `
        : '';

    return `
      ${bannerHtml}
      <div class="eadmin-review-grid">
        <aside class="eadmin-review-side">
          <div class="eadmin-card">
            <div class="eadmin-qmap-head">
              <span class="eadmin-card-title text-sm">Danh sách câu</span>
              <span class="text-xs font-bold tabular-nums" style="color:var(--eadmin-muted)">${stats.answeredCount}/${stats.total} có đáp án</span>
            </div>
            <div class="eadmin-qgrid">
              ${questions
                .map((item, idx) => {
                  const answered = isQuestionAnswered(item);
                  const active = idx === qIdx;
                  return `
                    <button
                      type="button"
                      data-eadmin-pick-q="${idx}"
                      class="eadmin-qdot ${answered ? 'is-answered' : 'is-missing'} ${active ? 'is-active' : ''}"
                      aria-label="Câu ${idx + 1}"
                      aria-current="${active ? 'true' : 'false'}"
                    >${idx + 1}</button>
                  `;
                })
                .join('')}
            </div>
            <div class="eadmin-qgrid-legend">
              <span class="eadmin-legend-item"><i class="eadmin-legend-dot is-answered"></i>Có đáp án</span>
              <span class="eadmin-legend-item"><i class="eadmin-legend-dot is-missing"></i>Thiếu</span>
              <span class="eadmin-legend-item"><i class="eadmin-legend-dot is-active"></i>Đang sửa</span>
            </div>
            <button type="button" id="eadmin-btn-add-q" class="eadmin-btn-soft eadmin-btn-block mt-3">
              ${STUDIO_ICONS.plus}
              <span>Thêm câu</span>
            </button>
          </div>

          <div class="eadmin-quick-key-card">
            <div class="eadmin-card-title text-sm">Nhập đáp án nhanh</div>
            <div class="eadmin-toggle-sub">Dán một dòng, ví dụ: 1B 2A 3C 4D...</div>
            <textarea
              id="eadmin-quick-key-input"
              class="eadmin-textarea font-mono text-xs"
              rows="3"
              placeholder="1B 2A 3C 4D 5 6B 7B 8A..."
            >${esc(ctx, st._quickKeyDraft || '')}</textarea>
            <button type="button" id="eadmin-btn-apply-quick-key" class="eadmin-btn-primary eadmin-btn-block">
              Áp dụng đáp án
            </button>
          </div>
        </aside>

        <div class="eadmin-review-main">
          ${pdfPreviewHtml}
          <div class="eadmin-tools-bar" role="toolbar" aria-label="Công cụ nhận diện và thêm nhanh">
            <span class="eadmin-tools-label">Công cụ nhận diện &amp; thêm nhanh:</span>
            <button type="button" id="eadmin-tool-passage" class="eadmin-tool-pill">
              ${STUDIO_ICONS.book}
              <span>Nhận diện / Thêm Đoạn văn</span>
            </button>
            <button type="button" id="eadmin-tool-ordering" class="eadmin-tool-pill">
              ${STUDIO_ICONS.list}
              <span>Tạo câu Sắp xếp (a-b-c-d)</span>
            </button>
            <button type="button" id="eadmin-tool-tf-batch" class="eadmin-tool-pill">
              ${STUDIO_ICONS.check}
              <span>Nhập nhanh bảng Đúng / Sai</span>
            </button>
            <button type="button" id="eadmin-tool-fill-batch" class="eadmin-tool-pill">
              ${STUDIO_ICONS.pen}
              <span>Nhập nhanh Điền từ / Trả lời ngắn</span>
            </button>
          </div>
          ${passageBarHtml}

          <div class="eadmin-qeditor-card">
            <div class="eadmin-qeditor-head">
              <div class="eadmin-qeditor-meta">
                <span class="eadmin-qnum-pill">Câu ${qIdx + 1}</span>
                <select id="eadmin-q-type" class="eadmin-select w-auto min-w-[200px]" aria-label="Loại câu hỏi">
                  <option value="mcq" ${qType === 'mcq' ? 'selected' : ''}>Trắc nghiệm 1 đáp án</option>
                  <option value="fill" ${qType === 'fill' ? 'selected' : ''}>Điền từ / Trả lời ngắn</option>
                  <option value="tf" ${qType === 'tf' ? 'selected' : ''}>Đúng / Sai</option>
                  <option value="tf_group" ${qType === 'tf_group' ? 'selected' : ''}>Đúng / Sai nhiều ý (a, b, c, d)</option>
                </select>
                <label class="eadmin-points-wrap">
                  <span>Điểm:</span>
                  <input id="eadmin-q-points" type="number" step="0.05" min="0" max="10" value="${esc(ctx, String(q.points ?? 0.25))}" class="eadmin-input tabular-nums" />
                </label>
              </div>
              <div class="flex items-center gap-1 shrink-0">
                <button type="button" id="eadmin-btn-dup-q" class="eadmin-icon-btn" title="Nhân bản câu hỏi" aria-label="Nhân bản câu hỏi">
                  ${STUDIO_ICONS.copy}
                </button>
                <button type="button" id="eadmin-btn-del-q" class="eadmin-icon-btn is-danger" title="Xóa câu hỏi" aria-label="Xóa câu hỏi">
                  ${STUDIO_ICONS.trash}
                </button>
              </div>
            </div>

            <textarea
              id="eadmin-q-stem"
              class="eadmin-textarea"
              rows="${String(q.question || '').includes('\n') ? 6 : 3}"
              placeholder="Nhập nội dung câu hỏi..."
            >${esc(ctx, q.question || '')}</textarea>

            ${qMediaHtml}

            <div class="eadmin-media-pills">
              <input id="eadmin-q-img-input" type="file" accept=".jpg,.jpeg,.png,.webp,.gif" class="hidden" />
              <input id="eadmin-q-audio-input" type="file" accept=".mp3,.wav,.ogg,.m4a,.aac" class="hidden" />
              <button type="button" id="eadmin-btn-q-img" class="eadmin-media-pill">
                ${STUDIO_ICONS.image}
                <span>Chèn ảnh</span>
              </button>
              <button type="button" id="eadmin-btn-q-audio" class="eadmin-media-pill">
                ${STUDIO_ICONS.headphones}
                <span>Thêm audio</span>
              </button>
              ${
                qType === 'mcq' && (q.options || []).length < 6
                  ? `<button type="button" id="eadmin-btn-add-opt" class="eadmin-media-pill">+ Thêm phương án</button>`
                  : ''
              }
              ${
                qType === 'fill' || hasStuckInlineOptions(q.question)
                  ? `<button type="button" id="eadmin-btn-split-stuck-opts" class="eadmin-media-pill">Tách phương án A/B/C/D trong câu</button>`
                  : ''
              }
              ${
                qType === 'fill'
                  ? `<button type="button" id="eadmin-btn-insert-blank" class="eadmin-media-pill">+ Chèn chỗ trống (______ )</button>`
                  : ''
              }
              ${
                qType === 'mcq'
                  ? `<button type="button" id="eadmin-btn-format-ordering" class="eadmin-media-pill">Định dạng câu Sắp xếp (a-f)</button>`
                  : ''
              }
              ${
                qType === 'tf'
                  ? `<button type="button" id="eadmin-btn-toggle-tf-lang" class="eadmin-media-pill">Đổi nhãn: True/False ⇄ Đúng/Sai</button>`
                  : ''
              }
              ${
                qType === 'tf_group' && (q.statements || []).length < 6
                  ? `<button type="button" id="eadmin-btn-add-tfg" class="eadmin-media-pill">+ Thêm ý (${SUB_KEYS[(q.statements || []).length] || 'e'})</button>`
                  : ''
              }
              ${
                qType === 'tf_group' || Boolean(global.MS_MAI_PARSER?.extractTfGroupFromLines?.(String(q.question || '').split('\n')))
                  ? `<button type="button" id="eadmin-btn-split-tfg" class="eadmin-media-pill">Tách ý a) b) c) d) trong câu</button>`
                  : ''
              }
            </div>

            ${optionsAreaHtml}

            <div class="eadmin-field">
              <label for="eadmin-q-explain" class="eadmin-field-label">Giải thích đáp án (không bắt buộc)</label>
              <textarea
                id="eadmin-q-explain"
                class="eadmin-textarea"
                rows="2"
                placeholder='Chủ ngữ "She" ở ngôi thứ ba số ít nên động từ thêm -es...'
              >${esc(ctx, q.explanation || '')}</textarea>
            </div>
          </div>

          <div class="eadmin-review-footer">
            <div class="eadmin-review-nav-pair">
              <button type="button" id="eadmin-btn-prev-q" class="eadmin-btn-outline" ${qIdx === 0 ? 'disabled' : ''}>
                &lt; Câu trước
              </button>
              <button type="button" id="eadmin-btn-next-q" class="eadmin-btn-primary" ${qIdx >= questions.length - 1 ? 'disabled' : ''}>
                Câu sau &gt;
              </button>
            </div>
            <div class="eadmin-review-step-pair">
              <button type="button" id="eadmin-btn-step2-back" class="eadmin-btn-outline">Quay lại</button>
              <button type="button" id="eadmin-btn-step2-next" class="eadmin-btn-primary">Tiếp tục: Cài đặt đề thi &gt;</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderStep3(ctx, st) {
    const draft = st.draft || createEmptyDraft();
    const group = st.settingsGroup || 'general';
    const data = ctx.appState?.data || {};
    const managedClasses = getManagedClasses(data);
    const studentCounts = getStudentCountsByClass(data);
    const allStudents = Array.isArray(data.students) ? data.students : [];
    const existingExam = getExistingExamForDraft(ctx, st);
    const existingSubCount = existingExam ? getExamSubmissionCount(ctx, existingExam.id) : 0;

    const targetSummary = formatExamTargetSummary(ctx, draft);
    const scoreModeMap = {
      immediate: 'Xem điểm khi làm xong',
      after_close: 'Hiện điểm sau khi đóng đề',
      never: 'Ẩn điểm số',
    };

    const navGroups = [
      {
        key: 'general',
        num: 1,
        title: 'Thông tin chung',
        sub: draft.title ? 'Tên đề, khối, môn học' : 'Chưa nhập tên đề',
        done: Boolean(String(draft.title || '').trim()) && group !== 'general',
      },
      {
        key: 'timing',
        num: 2,
        title: 'Thời gian & đối tượng',
        sub: `${draft.durationMinutes > 0 ? `${draft.durationMinutes} phút` : 'Không giới hạn'} · ${targetSummary}`,
        done: group !== 'timing' && ['security', 'results', 'other'].includes(group),
      },
      {
        key: 'security',
        num: 3,
        title: 'Bảo mật',
        sub: `${draft.maxAttempts > 0 ? `${draft.maxAttempts} lượt` : 'Không giới hạn'} · ${
          draft.password ? 'Có mật khẩu' : 'Không mật khẩu'
        }`,
        done: ['results', 'other'].includes(group),
      },
      {
        key: 'results',
        num: 4,
        title: 'Kết quả & đáp án',
        sub: scoreModeMap[draft.revealScoreMode] || 'Xem điểm khi làm xong',
        done: group === 'other',
      },
      {
        key: 'other',
        num: 5,
        title: 'Khác',
        sub: `Bảng xếp hạng: ${draft.showLeaderboard !== false ? 'Hiện' : 'Ẩn'}`,
        done: false,
      },
    ];

    let rightHtml = '';
    if (group === 'general') {
      rightHtml = `
        <div class="eadmin-settings-card">
          <div>
            <div class="eadmin-card-title">Thông tin chung</div>
            <div class="eadmin-card-sub">Tên đề thi, khối lớp, môn học và file nghe đính kèm nếu có.</div>
          </div>

          <div class="eadmin-field">
            <label for="eadmin-s-title" class="eadmin-field-label">Tên đề thi</label>
            <input id="eadmin-s-title" type="text" class="eadmin-input" placeholder="VD: E12 UNIT 1 EXERCISE" value="${esc(ctx, draft.title || '')}" />
          </div>

          <div class="eadmin-field-grid">
            <div class="eadmin-field">
              <label for="eadmin-s-grade" class="eadmin-field-label">Khối lớp</label>
              <select id="eadmin-s-grade" class="eadmin-select">
                ${['12', '11', '10', 'other']
                  .map(
                    (g) => `
                  <option value="${g}" ${String(draft.grade) === g ? 'selected' : ''}>${g === 'other' ? 'Khác / Tổng hợp' : `Khối ${g}`}</option>
                `
                  )
                  .join('')}
              </select>
            </div>
            <div class="eadmin-field">
              <label for="eadmin-s-subject" class="eadmin-field-label">Môn học</label>
              <input id="eadmin-s-subject" type="text" class="eadmin-input" value="${esc(ctx, draft.subject || 'Tiếng Anh')}" />
            </div>
          </div>

          <div class="eadmin-field">
            <label for="eadmin-s-desc" class="eadmin-field-label">Mô tả / Dặn dò học sinh</label>
            <textarea id="eadmin-s-desc" class="eadmin-textarea" rows="3" placeholder="Hướng dẫn làm bài hoặc lưu ý trước khi thi...">${esc(ctx, draft.description || '')}</textarea>
          </div>

          <div class="eadmin-field">
            <label for="eadmin-s-audio-url" class="eadmin-field-label">File nghe Listening toàn đề (không bắt buộc)</label>
            <div class="flex flex-wrap items-center gap-2">
              <input id="eadmin-s-audio-url" type="text" class="eadmin-input flex-1 min-w-[200px]" placeholder="Dán URL audio hoặc tải file từ máy..." value="${esc(ctx, draft.audioUrl || '')}" />
              <input id="eadmin-exam-audio-input" type="file" accept=".mp3,.wav,.ogg,.m4a,.aac" class="hidden" />
              <button type="button" id="eadmin-btn-exam-audio" class="eadmin-btn-outline">Tải file nghe</button>
              ${draft.audioUrl ? `<button type="button" id="eadmin-btn-clear-exam-audio" class="eadmin-btn-outline">Xóa</button>` : ''}
            </div>
            ${draft.audioUrl ? `<audio controls src="${esc(ctx, draft.audioUrl)}" class="w-full mt-2"></audio>` : ''}
          </div>
        </div>
      `;
    } else if (group === 'timing') {
      const selectedClasses = Array.isArray(draft.targetClasses) ? draft.targetClasses : [];
      const selectedStudents = Array.isArray(draft.allowedStudentCodes) ? draft.allowedStudentCodes : [];
      const totalSelectedClassStudents = selectedClasses.reduce(
        (acc, cls) => acc + (studentCounts[cls.toUpperCase()] || 0),
        0
      );

      let accessDetailHtml = '';
      if (draft.accessMode === 'class') {
        accessDetailHtml = `
          <div class="eadmin-class-chips mt-2">
            ${
              managedClasses.length === 0
                ? `<p class="eadmin-field-hint">Chưa có lớp học nào trong danh sách lớp.</p>`
                : managedClasses
                    .map((cls) => {
                      const active = selectedClasses.some((c) => c.toUpperCase() === cls.toUpperCase());
                      const cnt = studentCounts[cls.toUpperCase()] || 0;
                      return `
                        <button
                          type="button"
                          data-eadmin-pick-class="${esc(ctx, cls)}"
                          class="eadmin-class-chip ${active ? 'is-selected' : ''}"
                          aria-pressed="${active ? 'true' : 'false'}"
                        >
                          <span>${esc(ctx, cls)} · ${cnt} ${active ? 'học sinh ✓' : ''}</span>
                        </button>
                      `;
                    })
                    .join('')
            }
          </div>
          <div class="eadmin-callout-warn mt-2">
            ${
              selectedClasses.length > 0
                ? `${totalSelectedClassStudents} học sinh lớp ${esc(ctx, selectedClasses.join(', '))} sẽ thấy đề này trong mục Đề thi của mình.`
                : 'Hãy chọn ít nhất 1 lớp ở trên để giao đề.'
            }
          </div>
        `;
      } else if (draft.accessMode === 'students') {
        const stuQuery = String(st._stuPickSearch || '').trim().toLowerCase();
        const filteredStus = allStudents.filter((s) => {
          if (!stuQuery) return true;
          return `${s.name || ''} ${s.code || ''} ${s.className || ''}`.toLowerCase().includes(stuQuery);
        });
        accessDetailHtml = `
          <div class="space-y-2 mt-2 eadmin-stu-picker-wrap">
            <input
              id="eadmin-stu-pick-search"
              type="search"
              class="eadmin-input"
              placeholder="Tìm tên hoặc mã học sinh..."
              value="${esc(ctx, st._stuPickSearch || '')}"
            />
            <div class="eadmin-student-picker">
              ${
                filteredStus.length === 0
                  ? `<p class="eadmin-field-hint">Không có học sinh nào khớp từ khóa.</p>`
                  : filteredStus
                      .slice(0, 60)
                      .map((s) => {
                        const checked = selectedStudents.some((c) => c.toUpperCase() === String(s.code || '').toUpperCase());
                        return `
                          <label class="eadmin-student-check-row">
                            <span class="flex items-center gap-2.5 min-w-0">
                              <input type="checkbox" data-eadmin-pick-stu="${esc(ctx, s.code)}" ${checked ? 'checked' : ''} />
                              <span class="truncate"><strong>${esc(ctx, s.name)}</strong> · ${esc(ctx, s.code)}</span>
                            </span>
                            <span class="text-xs shrink-0" style="color:var(--eadmin-muted)">${esc(ctx, s.className || '')}</span>
                          </label>
                        `;
                      })
                      .join('')
              }
            </div>
            <div class="eadmin-callout-warn">
              Đã chọn <strong>${selectedStudents.length} học sinh</strong> được phép làm đề thi này.
            </div>
          </div>
        `;
      }

      rightHtml = `
        <div class="eadmin-settings-card">
          <div>
            <div class="eadmin-card-title">Thời gian &amp; đối tượng</div>
            <div class="eadmin-card-sub">Khi nào học sinh được làm bài và ai được làm.</div>
          </div>

          <div class="eadmin-field">
            <label for="eadmin-s-duration" class="eadmin-field-label">Thời gian làm bài (phút)</label>
            <div class="flex flex-wrap items-center gap-3">
              <input
                id="eadmin-s-duration"
                type="number"
                min="${existingSubCount > 0 && existingExam?.durationMinutes > 0 ? existingExam.durationMinutes : 0}"
                max="300"
                value="${esc(ctx, String(draft.durationMinutes ?? 45))}"
                class="eadmin-input max-w-[140px] tabular-nums"
              />
              <span class="eadmin-field-hint">Nhập 0 để không giới hạn thời gian</span>
            </div>
          </div>

          <div class="eadmin-field">
            <div class="eadmin-field-label">Thời gian giao đề</div>
            <div class="eadmin-field-grid">
              <div class="eadmin-field">
                <label for="eadmin-s-open-at" class="eadmin-field-hint">Từ</label>
                <input id="eadmin-s-open-at" type="datetime-local" class="eadmin-input" value="${esc(ctx, draft.openAt || '')}" />
              </div>
              <div class="eadmin-field">
                <label for="eadmin-s-close-at" class="eadmin-field-hint">Đến</label>
                <input id="eadmin-s-close-at" type="datetime-local" class="eadmin-input" value="${esc(ctx, draft.closeAt || '')}" />
              </div>
            </div>
          </div>

          <div class="eadmin-field">
            <div class="eadmin-field-label">Ai được làm bài</div>
            <div class="eadmin-segmented" role="group" aria-label="Đối tượng làm bài">
              <button type="button" data-eadmin-access-mode="all" class="eadmin-seg-btn ${draft.accessMode === 'all' ? 'is-active' : ''}">Tất cả mọi người</button>
              <button type="button" data-eadmin-access-mode="class" class="eadmin-seg-btn ${draft.accessMode === 'class' ? 'is-active' : ''}">Theo lớp</button>
              <button type="button" data-eadmin-access-mode="students" class="eadmin-seg-btn ${draft.accessMode === 'students' ? 'is-active' : ''}">Theo học sinh</button>
            </div>
            ${accessDetailHtml}
          </div>

          ${renderToggleRow(
            'eadmin-sw-lab-logout',
            'Thi tại phòng máy',
            'Tự động đăng xuất tài khoản sau khi học sinh nộp bài để dùng chung máy',
            Boolean(draft.computerLabAutoLogout)
          )}

          <div class="${existingSubCount > 0 ? 'eadmin-callout-warn' : 'eadmin-note-box'}">
            ${
              existingSubCount > 0
                ? `Đề thi đã có ${existingSubCount} bài làm. Chỉ được kéo dài thêm thời gian, không được rút ngắn để tránh mất bài làm.`
                : 'Khi đã có học sinh làm bài, chỉ được kéo dài thêm thời gian, không được rút ngắn để tránh mất bài làm.'
            }
          </div>
        </div>
      `;
    } else if (group === 'security') {
      const isProctorFs = draft.proctorMode === 'fullscreen';
      rightHtml = `
        <div class="eadmin-settings-col">
          <div class="eadmin-settings-card">
            <div>
              <div class="eadmin-card-title">Bảo mật</div>
              <div class="eadmin-card-sub">Giới hạn số lần làm bài và chống gian lận.</div>
            </div>

            <div class="eadmin-field">
              <label for="eadmin-s-max-attempts" class="eadmin-field-label">Số lượt làm bài tối đa</label>
              <div class="flex flex-wrap items-center gap-3">
                <input
                  id="eadmin-s-max-attempts"
                  type="number"
                  min="0"
                  max="100"
                  value="${esc(ctx, String(draft.maxAttempts ?? 0))}"
                  class="eadmin-input max-w-[140px] tabular-nums"
                />
                <span class="eadmin-field-hint">Nhập 0 hoặc để trống để không giới hạn</span>
              </div>
            </div>

            <div class="eadmin-field">
              <label for="eadmin-s-password" class="eadmin-field-label">Mật khẩu đề thi</label>
              <input
                id="eadmin-s-password"
                type="text"
                class="eadmin-input"
                placeholder="Không bắt buộc. Nhập mật khẩu nếu cần..."
                value="${esc(ctx, draft.password || '')}"
              />
            </div>

            <div class="eadmin-field">
              <div class="eadmin-field-label">Giám sát tự động</div>
              <div class="eadmin-radio-group">
                <label class="eadmin-radio-row ${!isProctorFs ? 'is-selected' : ''}">
                  <input type="radio" name="eadmin-proctor" value="off" ${!isProctorFs ? 'checked' : ''} />
                  <span>Tắt</span>
                </label>
                <label class="eadmin-radio-row ${isProctorFs ? 'is-selected' : ''}">
                  <input type="radio" name="eadmin-proctor" value="fullscreen" ${isProctorFs ? 'checked' : ''} />
                  <span>Giám sát thoát màn hình (tốt nhất trên máy tính)</span>
                </label>
              </div>
            </div>

            ${renderToggleRow(
              'eadmin-sw-verify',
              'Xác thực thông tin học sinh',
              'Yêu cầu học sinh khai báo thêm thông tin trước khi làm bài',
              Boolean(draft.requireStudentVerify)
            )}
            ${renderToggleRow(
              'eadmin-sw-app-only',
              'Chỉ làm trên ứng dụng',
              'Không cho thi trên trình duyệt web để tăng bảo mật',
              Boolean(draft.appOnly)
            )}
          </div>

          <div class="eadmin-settings-card">
            <div>
              <div class="eadmin-card-title">Đảo câu hỏi</div>
              <div class="eadmin-card-sub">Mỗi học sinh nhận thứ tự câu và đáp án khác nhau.</div>
            </div>

            ${renderToggleRow(
              'eadmin-sw-shuffle',
              'Đảo thứ tự câu hỏi và đáp án',
              'Nếu đề có đoạn văn, chỉ đảo trong phạm vi từng đoạn',
              Boolean(draft.shuffleQuestions)
            )}
            ${renderToggleRow(
              'eadmin-sw-hide-groups',
              'Ẩn tiêu đề nhóm',
              'Ẩn tiêu đề phần khi học sinh làm bài',
              Boolean(draft.hideGroupTitles)
            )}
          </div>
        </div>
      `;
    } else if (group === 'results') {
      rightHtml = `
        <div class="eadmin-settings-card">
          <div>
            <div class="eadmin-card-title">Kết quả &amp; đáp án</div>
            <div class="eadmin-card-sub">Kiểm soát thời điểm học sinh xem được điểm số và đáp án đúng.</div>
          </div>

          <div class="eadmin-field">
            <div class="eadmin-field-label">Hiển thị điểm số</div>
            <div class="eadmin-radio-group">
              ${[
                { val: 'immediate', label: 'Xem điểm ngay khi nộp bài' },
                { val: 'after_close', label: 'Chỉ hiện điểm sau khi đề thi đóng' },
                { val: 'never', label: 'Không hiển thị điểm cho học sinh' },
              ]
                .map(
                  (opt) => `
                <label class="eadmin-radio-row ${draft.revealScoreMode === opt.val ? 'is-selected' : ''}">
                  <input type="radio" name="eadmin-reveal-score" value="${opt.val}" ${draft.revealScoreMode === opt.val ? 'checked' : ''} />
                  <span>${opt.label}</span>
                </label>
              `
                )
                .join('')}
            </div>
          </div>

          <div class="eadmin-field">
            <div class="eadmin-field-label">Hiển thị đáp án đúng &amp; chi tiết từng câu</div>
            <div class="eadmin-radio-group">
              ${[
                { val: 'immediate', label: 'Mở đáp án ngay sau khi nộp bài' },
                { val: 'after_close', label: 'Chỉ mở đáp án sau khi hết hạn làm bài' },
                { val: 'never', label: 'Khóa đáp án (chống chép & lộ đề)' },
              ]
                .map(
                  (opt) => `
                <label class="eadmin-radio-row ${draft.revealAnswersMode === opt.val ? 'is-selected' : ''}">
                  <input type="radio" name="eadmin-reveal-answers" value="${opt.val}" ${draft.revealAnswersMode === opt.val ? 'checked' : ''} />
                  <span>${opt.label}</span>
                </label>
              `
                )
                .join('')}
            </div>
          </div>

          ${renderToggleRow(
            'eadmin-sw-explain',
            'Hiển thị giải thích đáp án',
            'Hiện phần giải thích chi tiết (nếu có) khi được phép xem đáp án',
            draft.showExplanations !== false
          )}
        </div>
      `;
    } else {
      rightHtml = `
        <div class="eadmin-settings-card">
          <div>
            <div class="eadmin-card-title">Cài đặt khác</div>
            <div class="eadmin-card-sub">Bảng xếp hạng, đồng bộ tiến độ khóa học và cách lấy điểm.</div>
          </div>

          ${renderToggleRow(
            'eadmin-sw-leaderboard',
            'Hiển thị bảng xếp hạng',
            'Cho phép học sinh xem bảng xếp hạng top điểm của đề thi này',
            draft.showLeaderboard !== false
          )}
          ${renderToggleRow(
            'eadmin-sw-sync-course',
            'Tự động đồng bộ tiến độ khóa học',
            'Khi học sinh hoàn thành đề, đánh dấu hoàn tất mục tương ứng trong khóa học',
            draft.autoSyncCourseProgress !== false
          )}

          <div class="eadmin-field">
            <label for="eadmin-s-score-policy" class="eadmin-field-label">Cách tính điểm khi làm nhiều lượt</label>
            <select id="eadmin-s-score-policy" class="eadmin-select">
              <option value="highest" ${draft.scorePolicy === 'highest' ? 'selected' : ''}>Lấy điểm cao nhất</option>
              <option value="latest" ${draft.scorePolicy === 'latest' ? 'selected' : ''}>Lấy lần làm gần nhất</option>
              <option value="average" ${draft.scorePolicy === 'average' ? 'selected' : ''}>Tính điểm trung bình các lượt</option>
              <option value="first" ${draft.scorePolicy === 'first' ? 'selected' : ''}>Lấy điểm lần làm đầu tiên</option>
            </select>
          </div>
        </div>
      `;
    }

    return `
      <div class="eadmin-settings-grid">
        <aside class="eadmin-snav-list" aria-label="Nhóm cài đặt đề thi">
          ${navGroups
            .map(
              (g) => `
            <button
              type="button"
              data-eadmin-sgroup="${g.key}"
              class="eadmin-snav-item ${group === g.key ? 'is-active' : g.done ? 'is-done' : ''}"
            >
              <span class="eadmin-snav-num" aria-hidden="true">${g.done ? STUDIO_ICONS.check : g.num}</span>
              <span class="eadmin-snav-body">
                <span class="eadmin-snav-title block">${g.title}</span>
                <span class="eadmin-snav-sub block">${esc(ctx, g.sub)}</span>
              </span>
              ${group === g.key ? `<span class="eadmin-snav-chev" aria-hidden="true">${STUDIO_ICONS.chevronRight}</span>` : ''}
            </button>
          `
            )
            .join('')}
        </aside>

        <div class="eadmin-settings-col">
          ${rightHtml}
        </div>
      </div>

      <div class="eadmin-settings-footer">
        <button type="button" id="eadmin-btn-step3-back" class="eadmin-btn-outline md:mr-auto">&lt; Quay lại</button>
        <button type="button" id="eadmin-btn-save-draft" class="eadmin-btn-butter">Lưu nháp</button>
        <button type="button" id="eadmin-btn-step3-next" class="eadmin-btn-primary">Tiếp tục &gt;</button>
      </div>
    `;
  }

  function renderStep4(ctx, st) {
    const draft = st.draft || createEmptyDraft();
    const shareUrl = getShareUrl(draft.id);
    const qrSvg =
      global.MS_MAI_EXAM_IO && typeof global.MS_MAI_EXAM_IO.renderQrCodeSvg === 'function'
        ? global.MS_MAI_EXAM_IO.renderQrCodeSvg(shareUrl, 164)
        : `<div>QR</div>`;

    const targetSummary = formatExamTargetSummary(ctx, draft);
    const remindLabel =
      targetSummary === 'Tất cả lớp' ? 'Gửi thông báo cho học sinh' : `Gửi thông báo cho ${targetSummary}`;

    const courses = Array.isArray(ctx.appState?.data?.courses) ? ctx.appState.data.courses : [];
    const courseUnitOptions = [];
    courses.forEach((c) => {
      const units = Array.isArray(c.units) ? c.units : [];
      if (units.length > 0) {
        units.forEach((u) => {
          courseUnitOptions.push({
            value: `${c.id}:::${u.id}`,
            label: `${c.title || 'Khóa học'} · ${u.title || 'Unit'}`,
          });
        });
      } else {
        courseUnitOptions.push({
          value: `${c.id}:::__new_unit__`,
          label: `${c.title || 'Khóa học'} · UNIT 1`,
        });
      }
    });

    const selectedCourseVal =
      st._selectedCourseUnit && courseUnitOptions.some((o) => o.value === st._selectedCourseUnit)
        ? st._selectedCourseUnit
        : courseUnitOptions[0]?.value || '';

    const statusTitlePrefix = getExamStatus(draft) === 'published' ? 'Đã sẵn sàng đề thi' : 'Đã tạo đề thi';

    return `
      <div class="eadmin-done-banner">
        <div class="eadmin-done-left">
          <div class="eadmin-done-check" aria-hidden="true">${STUDIO_ICONS.check}</div>
          <div>
            <div class="eadmin-done-title">${statusTitlePrefix} "${esc(ctx, draft.title || 'Đề thi mới')}"</div>
            <div class="eadmin-done-pills">
              <span class="eadmin-done-pill tabular-nums">${(draft.questions || []).length} câu</span>
              <span class="eadmin-done-pill tabular-nums">${
                draft.durationMinutes > 0 ? `${draft.durationMinutes} phút` : 'Không giới hạn'
              }</span>
              <span class="eadmin-done-pill">${esc(ctx, targetSummary)}</span>
              ${
                draft.maxAttempts > 0
                  ? `<span class="eadmin-done-pill tabular-nums">Tối đa ${draft.maxAttempts} lượt</span>`
                  : ''
              }
              ${
                draft.closeAt
                  ? `<span class="eadmin-done-pill tabular-nums">Hạn ${esc(ctx, formatShortVnDateTime(draft.closeAt))}</span>`
                  : ''
              }
            </div>
          </div>
        </div>
        <button type="button" id="eadmin-btn-edit-settings" class="eadmin-btn-outline">Sửa cài đặt</button>
      </div>

      <div class="eadmin-deliver-grid">
        <section class="eadmin-card">
          <div class="eadmin-card-icon-head">
            <span class="eadmin-card-tile is-rose" aria-hidden="true">${STUDIO_ICONS.link}</span>
            <div>
              <div class="eadmin-card-title">Giao bài làm online</div>
              <div class="eadmin-card-sub">Học sinh mở link, đăng nhập và làm bài trên điện thoại hoặc máy tính</div>
            </div>
          </div>

          <div class="eadmin-qr-grid">
            <div class="eadmin-qr-box" aria-label="Mã QR dẫn vào đề thi">${qrSvg}</div>
            <div class="eadmin-copy-col">
              <div class="eadmin-copy-label">LINK LÀM BÀI</div>
              <div class="eadmin-copy-input-row">
                <input
                  id="eadmin-share-url-input"
                  type="text"
                  readonly
                  class="eadmin-copy-url border-0 bg-transparent outline-none"
                  value="${esc(ctx, shareUrl)}"
                />
                <button type="button" id="eadmin-btn-copy-icon" class="eadmin-copy-icon-btn" title="Sao chép link" aria-label="Sao chép link">${STUDIO_ICONS.copy}</button>
              </div>
              <div class="eadmin-qr-btn-row">
                <button type="button" id="eadmin-btn-copy-link" class="eadmin-btn-primary">
                  ${STUDIO_ICONS.copy}
                  <span>Sao chép link</span>
                </button>
                <button type="button" id="eadmin-btn-dl-qr" class="eadmin-btn-outline">Tải mã QR</button>
              </div>
            </div>
          </div>

          <div class="eadmin-deliver-bottom-row">
            <button type="button" id="eadmin-btn-send-remind" class="eadmin-btn-amber" ${st._isReminding ? 'disabled' : ''}>
              ${STUDIO_ICONS.bell}
              <span>${st._isReminding ? 'Đang gửi...' : esc(ctx, remindLabel)}</span>
            </button>
            <button type="button" id="eadmin-btn-preview-student" class="eadmin-btn-outline">
              ${STUDIO_ICONS.eye}
              <span>Xem thử như học sinh</span>
            </button>
          </div>
        </section>

        <div class="eadmin-deliver-col">
          <section class="eadmin-card">
            <div class="eadmin-card-icon-head">
              <span class="eadmin-card-tile is-amber" aria-hidden="true">${STUDIO_ICONS.book}</span>
              <div>
                <div class="eadmin-card-title">Thêm vào khóa học</div>
                <div class="eadmin-card-sub">Đề sẽ xuất hiện trong chủ đề bạn chọn</div>
              </div>
            </div>

            ${
              courseUnitOptions.length > 0
                ? `
              <div class="space-y-3">
                <select id="eadmin-course-unit-select" class="eadmin-select" aria-label="Chọn khóa học và chủ đề">
                  ${courseUnitOptions
                    .map(
                      (o) => `
                    <option value="${esc(ctx, o.value)}" ${selectedCourseVal === o.value ? 'selected' : ''}>${esc(ctx, o.label)}</option>
                  `
                    )
                    .join('')}
                </select>
                <button type="button" id="eadmin-btn-add-to-course" class="eadmin-btn-primary eadmin-btn-block">
                  Thêm vào khóa học
                </button>
              </div>
            `
                : `
              <p class="eadmin-field-hint">Chưa có khóa học nào. Tạo khóa học ở mục Khóa học để gắn đề thi vào lộ trình.</p>
            `
            }
          </section>

          <section class="eadmin-card">
            <div class="eadmin-card-icon-head">
              <span class="eadmin-card-tile is-sky" aria-hidden="true">${STUDIO_ICONS.printer}</span>
              <div>
                <div class="eadmin-card-title">Làm bài trên giấy</div>
                <div class="eadmin-card-sub">In để kèm phiếu trả lời, chụp bài làm để chấm tự động</div>
              </div>
            </div>
            <div class="eadmin-paper-actions">
              <button type="button" id="eadmin-btn-print-exam" class="eadmin-btn-outline">In đề</button>
              <button type="button" id="eadmin-btn-export-word" class="eadmin-btn-outline">Xuất Word</button>
            </div>
          </section>
        </div>
      </div>

      <div class="eadmin-deliver-footer">
        <button type="button" id="eadmin-btn-finish-draft" class="eadmin-btn-butter">Lưu nháp</button>
        <button type="button" id="eadmin-btn-finish-publish" class="eadmin-btn-primary">Xuất bản đề thi</button>
      </div>
    `;
  }

  function renderWizard(ctx, st) {
    if (!st.draft) st.draft = createEmptyDraft();
    const step = Math.max(1, Math.min(4, Number(st.step || 1)));
    const isEdit = Boolean(st.editingExamId);

    const headerMap = {
      1: {
        title: isEdit ? 'Chỉnh sửa đề thi' : 'Tạo đề thi mới',
        sub: 'Chọn cách tải lên. Hệ thống sẽ tự tách câu hỏi để bạn kiểm tra.',
      },
      2: {
        title: 'Kiểm tra & nhập đáp án',
        sub: `Đề: ${st.draft._sourceFileName || st.draft.title || 'Đề thi mới'}`,
      },
      3: {
        title: 'Cài đặt đề thi',
        sub: 'Chia thành từng nhóm nhỏ. Bấm vào nhóm bên trái để chỉnh.',
      },
      4: {
        title: 'Hoàn tất & giao bài',
        sub: 'Đề đã sẵn sàng. Gửi link cho học sinh hoặc thêm vào khóa học.',
      },
    };
    const meta = headerMap[step];

    let stepBody = '';
    if (step === 1) stepBody = renderStep1(ctx, st);
    else if (step === 2) stepBody = renderStep2(ctx, st);
    else if (step === 3) stepBody = renderStep3(ctx, st);
    else stepBody = renderStep4(ctx, st);

    return `
      <div class="eadmin-shell">
        <div>
          <button type="button" id="eadmin-btn-back-list" class="eadmin-back-link">
            ${STUDIO_ICONS.chevronLeft}
            <span>Quay lại danh sách đề</span>
          </button>
        </div>

        <header class="eadmin-header">
          <div class="eadmin-header-text">
            <h1 class="eadmin-title">${meta.title}</h1>
            <p class="eadmin-subtitle mob-hide">${esc(ctx, meta.sub)}</p>
          </div>
          ${
            step === 2
              ? `
            <div class="eadmin-header-actions">
              <button type="button" id="eadmin-btn-toggle-overview" class="eadmin-btn-outline">
                ${STUDIO_ICONS.list}
                <span>${st.showAllOverview ? 'Chế độ từng câu' : 'Xem toàn bộ đề'}</span>
              </button>
            </div>
          `
              : ''
          }
        </header>

        ${renderStepper(st)}
        ${stepBody}
      </div>
    `;
  }

  function render(ctx) {
    const st = ensureStudioState(ctx);
    if (st.view === 'wizard') return renderWizard(ctx, st);
    return renderExamHub(ctx, st);
  }

  // =========================================================================
  // MODALS (Question Bank & Passage Editor)
  // =========================================================================

  function openQuestionBankModal(ctx, st) {
    const exams = Array.isArray(ctx.appState?.data?.exams) ? ctx.appState.data.exams : [];
    const bankItems = [];
    exams.forEach((ex) => {
      (ex.questions || []).forEach((q, idx) => {
        bankItems.push({
          uid: `${ex.id}:::${idx}`,
          examId: ex.id,
          examTitle: ex.title || 'Đề thi',
          qNum: idx + 1,
          question: q,
        });
      });
    });

    if (bankItems.length === 0) {
      ctx.showToast('Ngân hàng đề hiện chưa có câu hỏi nào từ các đề trước.', 'info');
      return;
    }

    let filterText = '';
    let filterExamId = 'ALL';
    const selectedUids = new Set();

    const renderListHtml = () => {
      const qLower = filterText.trim().toLowerCase();
      const visible = bankItems.filter((item) => {
        if (filterExamId !== 'ALL' && item.examId !== filterExamId) return false;
        if (qLower) {
          const hay = `${item.question.question || ''} ${item.examTitle}`.toLowerCase();
          if (!hay.includes(qLower)) return false;
        }
        return true;
      });
      if (visible.length === 0) {
        return `<p class="eadmin-field-hint">Không có câu hỏi nào khớp điều kiện lọc.</p>`;
      }
      return visible
        .map((item) => {
          const checked = selectedUids.has(item.uid);
          return `
            <label class="eadmin-bank-item">
              <input type="checkbox" data-qbank-uid="${esc(ctx, item.uid)}" ${checked ? 'checked' : ''} class="mt-1 shrink-0" />
              <div class="min-w-0 flex-1">
                <div class="text-xs font-bold" style="color:var(--eadmin-muted)">${esc(ctx, item.examTitle)} · Câu ${item.qNum}</div>
                <div class="text-sm font-semibold break-words">${esc(ctx, item.question.question || '(Không có nội dung)')}</div>
              </div>
            </label>
          `;
        })
        .join('');
    };

    ctx.openModal(
      'Ngân hàng câu hỏi',
      `
        <div class="eadmin-shell eadmin-modal-scope">
          <div class="eadmin-field-grid">
            <input id="eadmin-qbank-search" type="search" class="eadmin-input" placeholder="Tìm theo nội dung câu hỏi..." />
            <select id="eadmin-qbank-exam-filter" class="eadmin-select">
              <option value="ALL">Tất cả đề (${bankItems.length} câu)</option>
              ${exams
                .filter((e) => (e.questions || []).length > 0)
                .map((e) => `<option value="${esc(ctx, e.id)}">${esc(ctx, e.title)} (${e.questions.length})</option>`)
                .join('')}
            </select>
          </div>
          <div id="eadmin-qbank-list" class="eadmin-bank-list">${renderListHtml()}</div>
          <div class="flex flex-wrap items-center justify-end gap-2.5 pt-2">
            <button type="button" id="eadmin-qbank-cancel" class="eadmin-btn-outline">Hủy</button>
            <button type="button" id="eadmin-qbank-import" class="eadmin-btn-primary">Thêm 0 câu vào đề</button>
          </div>
        </div>
      `,
      'max-w-2xl'
    );

    const listEl = document.getElementById('eadmin-qbank-list');
    const importBtn = document.getElementById('eadmin-qbank-import');
    const searchEl = document.getElementById('eadmin-qbank-search');
    const examSelEl = document.getElementById('eadmin-qbank-exam-filter');
    const cancelBtn = document.getElementById('eadmin-qbank-cancel');

    const updateCount = () => {
      if (importBtn) importBtn.textContent = `Thêm ${selectedUids.size} câu vào đề`;
    };

    const bindCheckboxes = () => {
      if (!listEl) return;
      listEl.querySelectorAll('[data-qbank-uid]').forEach((cb) => {
        cb.onchange = () => {
          const uid = cb.getAttribute('data-qbank-uid');
          if (cb.checked) selectedUids.add(uid);
          else selectedUids.delete(uid);
          updateCount();
        };
      });
    };

    const refreshList = () => {
      if (!listEl) return;
      listEl.innerHTML = renderListHtml();
      bindCheckboxes();
    };

    bindCheckboxes();
    if (searchEl) {
      searchEl.oninput = (e) => {
        filterText = e.target.value;
        refreshList();
      };
    }
    if (examSelEl) {
      examSelEl.onchange = (e) => {
        filterExamId = e.target.value;
        refreshList();
      };
    }
    if (cancelBtn) cancelBtn.onclick = () => ctx.closeModal();
    if (importBtn) {
      importBtn.onclick = () => {
        if (selectedUids.size === 0) {
          ctx.showToast('Hãy chọn ít nhất 1 câu hỏi để thêm vào đề.', 'warning');
          return;
        }
        if (!st.draft) st.draft = createEmptyDraft();
        const startIdx = st.draft.questions.length;
        bankItems.forEach((item) => {
          if (!selectedUids.has(item.uid)) return;
          const clone = normalizeQuestionItem(
            JSON.parse(JSON.stringify(item.question)),
            st.draft.questions.length,
            item.question?.points ?? 0.25
          );
          clone.passageId = '';
          st.draft.questions.push(clone);
        });
        st.step = 2;
        st.selectedQIdx = startIdx;
        st.showAllOverview = false;
        ctx.closeModal();
        ctx.render();
        ctx.showToast(`Đã thêm ${selectedUids.size} câu hỏi từ ngân hàng đề.`, 'success');
      };
    }
  }

  function openPassageModal(ctx, st, existingPassage) {
    const draft = st.draft;
    if (!draft) return;
    if (!Array.isArray(draft.passages)) draft.passages = [];
    const questions = draft.questions || [];
    const currentQNum = st.selectedQIdx + 1;

    const linkedNums = existingPassage
      ? questions.map((q, idx) => (q.passageId === existingPassage.id ? idx + 1 : null)).filter(Boolean)
      : [currentQNum];
    const initFrom = linkedNums.length ? linkedNums[0] : currentQNum;
    const initTo = linkedNums.length ? linkedNums[linkedNums.length - 1] : currentQNum;
    const otherPassages = existingPassage ? [] : draft.passages;

    ctx.openModal(
      existingPassage ? 'Chỉnh sửa đoạn văn' : 'Nhận diện & gắn đoạn văn',
      `
        <div class="eadmin-shell eadmin-modal-scope">
          ${
            !existingPassage && otherPassages.length > 0
              ? `
            <div class="eadmin-field">
              <label for="eadmin-passage-pick" class="eadmin-field-label">Chọn đoạn văn có sẵn hoặc tạo mới</label>
              <select id="eadmin-passage-pick" class="eadmin-select">
                <option value="__new__">+ Tạo đoạn văn mới</option>
                ${otherPassages.map((p) => `<option value="${esc(ctx, p.id)}">${esc(ctx, p.title || p.id)}</option>`).join('')}
              </select>
            </div>
          `
              : ''
          }
          <details id="eadmin-passage-quick-details" class="eadmin-note-box">
            <summary class="cursor-pointer font-bold flex items-center justify-between gap-2 select-none" style="color:var(--eadmin-primary)">
              <span>Tách nhanh từ văn bản dán</span>
              <span class="text-xs font-semibold" style="color:var(--eadmin-muted)">Mở / Thu gọn</span>
            </summary>
            <div class="mt-3 space-y-2.5">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <span class="eadmin-field-hint">Dán đoạn văn đọc hiểu / điền từ (có thể kèm câu hỏi) hoặc tự nhận từ đề hiện tại.</span>
                <button type="button" id="eadmin-passage-auto-detect" class="eadmin-btn-soft eadmin-btn-sm">
                  Tự nhận từ đề hiện tại
                </button>
              </div>
              <textarea
                id="eadmin-passage-quick-text"
                class="eadmin-textarea font-mono text-xs"
                rows="5"
                placeholder="VD: Exercise 8: Mark the letter A, B, C, or D... from 1 to 5.&#10;Ha Noi Then and Now&#10;... (1) ________ ... (5) ________&#10;Question 1:&#10;A. ...  B. ...  C. ...  D. ..."
              ></textarea>
              <div id="eadmin-passage-quick-preview" class="eadmin-field-hint"></div>
              <div class="flex flex-wrap items-center gap-2">
                <select id="eadmin-passage-quick-mode" class="eadmin-select flex-1 min-w-[200px]" aria-label="Cách áp dụng đoạn văn tách nhanh">
                  <option value="auto">Tự động (tạo đoạn văn &amp; gắn phạm vi câu)</option>
                  <option value="link_only">Chỉ tạo đoạn văn &amp; gắn các câu đang có</option>
                  <option value="append_questions">Tạo đoạn văn &amp; thêm câu hỏi mới vào đề</option>
                </select>
                <button type="button" id="eadmin-passage-quick-apply" class="eadmin-btn-primary eadmin-btn-sm">
                  Tách &amp; tạo đoạn văn
                </button>
              </div>
            </div>
          </details>
          <div class="eadmin-field">
            <label for="eadmin-passage-title" class="eadmin-field-label">Tiêu đề đoạn văn</label>
            <input id="eadmin-passage-title" type="text" class="eadmin-input" value="${esc(
              ctx,
              existingPassage ? existingPassage.title : `Đoạn văn ${draft.passages.length + 1}`
            )}" />
          </div>
          <div class="eadmin-field">
            <label for="eadmin-passage-content" class="eadmin-field-label">Nội dung đoạn văn</label>
            <textarea id="eadmin-passage-content" class="eadmin-textarea" rows="6" placeholder="Nhập hoặc dán đoạn văn đọc hiểu / điền từ...">${esc(
              ctx,
              existingPassage ? existingPassage.content : ''
            )}</textarea>
          </div>
          <div class="eadmin-field-grid">
            <div class="eadmin-field">
              <label for="eadmin-passage-from" class="eadmin-field-label">Áp dụng từ câu</label>
              <input id="eadmin-passage-from" type="number" min="1" max="${Math.max(1, questions.length)}" value="${initFrom}" class="eadmin-input tabular-nums" />
            </div>
            <div class="eadmin-field">
              <label for="eadmin-passage-to" class="eadmin-field-label">Đến câu</label>
              <input id="eadmin-passage-to" type="number" min="1" max="${Math.max(1, questions.length)}" value="${initTo}" class="eadmin-input tabular-nums" />
            </div>
          </div>
          <div class="flex flex-wrap items-center justify-between gap-2.5 pt-2">
            <div>
              ${
                existingPassage
                  ? `<button type="button" id="eadmin-passage-unlink" class="eadmin-btn-danger eadmin-btn-sm">Gỡ liên kết</button>`
                  : ''
              }
            </div>
            <div class="flex flex-wrap items-center gap-2.5">
              <button type="button" id="eadmin-passage-cancel" class="eadmin-btn-outline">Hủy</button>
              <button type="button" id="eadmin-passage-save" class="eadmin-btn-primary">Lưu đoạn văn</button>
            </div>
          </div>
        </div>
      `,
      'max-w-xl'
    );

    const pickEl = document.getElementById('eadmin-passage-pick');
    const titleEl = document.getElementById('eadmin-passage-title');
    const contentEl = document.getElementById('eadmin-passage-content');
    const fromEl = document.getElementById('eadmin-passage-from');
    const toEl = document.getElementById('eadmin-passage-to');
    const saveBtn = document.getElementById('eadmin-passage-save');
    const cancelBtn = document.getElementById('eadmin-passage-cancel');
    const unlinkBtn = document.getElementById('eadmin-passage-unlink');
    const quickDetails = document.getElementById('eadmin-passage-quick-details');
    const quickTextEl = document.getElementById('eadmin-passage-quick-text');
    const quickPreviewEl = document.getElementById('eadmin-passage-quick-preview');
    const quickModeEl = document.getElementById('eadmin-passage-quick-mode');
    const quickApplyBtn = document.getElementById('eadmin-passage-quick-apply');
    const autoDetectBtn = document.getElementById('eadmin-passage-auto-detect');

    const linkPassageRange = (passageObj, fromN, toN, targetPassageId) => {
      let tid = targetPassageId;
      if (tid) {
        const targetP = draft.passages.find((p) => p.id === tid);
        if (targetP) {
          targetP.title = passageObj.title;
          targetP.content = passageObj.content;
        }
      } else {
        tid = `p-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 5)}`;
        draft.passages.push({
          id: tid,
          title: passageObj.title,
          content: passageObj.content,
          audioUrl: '',
          imageUrl: '',
        });
      }
      for (let i = 0; i < draft.questions.length; i += 1) {
        const qNum = i + 1;
        if (qNum >= fromN && qNum <= toN) {
          draft.questions[i].passageId = tid;
        } else if (existingPassage && draft.questions[i].passageId === tid) {
          draft.questions[i].passageId = '';
        }
      }
      return tid;
    };

    const analyzePastedPassage = (raw) => {
      const text = String(raw || '').trim();
      if (!text) return null;
      const parser = global.MS_MAI_PARSER;
      const parsed =
        parser && typeof parser.parseExamDocument === 'function'
          ? parser.parseExamDocument(text, {
              autoDetectAnswers: st.autoDetectAnswers !== false,
              autoDetectPassages: true,
              totalScore: 10,
            })
          : null;
      const parsedPassages = Array.isArray(parsed?.passages) ? parsed.passages : [];
      const parsedQuestions = Array.isArray(parsed?.questions) ? parsed.questions : [];
      const fallback = extractStandalonePassageText(text);
      const passageContent = parsedPassages[0]?.content || fallback.content;
      const range =
        inferPassageRangeFromText(text, currentQNum, Math.max(questions.length, parsedQuestions.length || questions.length)) ||
        inferPassageRangeFromText(passageContent, currentQNum, Math.max(questions.length, parsedQuestions.length || questions.length));
      const passageTitle =
        parsedPassages[0]?.title ||
        (fallback.title ? `Đoạn văn ${draft.passages.length + 1}: ${fallback.title}` : `Đoạn văn ${draft.passages.length + 1}`);
      return {
        parsedPassages,
        parsedQuestions,
        passageTitle,
        passageContent,
        range,
      };
    };

    if (quickTextEl && quickPreviewEl) {
      quickTextEl.oninput = () => {
        const info = analyzePastedPassage(quickTextEl.value);
        if (!info || !info.passageContent) {
          quickPreviewEl.textContent = '';
          return;
        }
        const parts = [`Nhận diện được ${Math.max(1, info.parsedPassages.length)} đoạn văn`];
        if (info.range) parts.push(`phạm vi Câu ${info.range.start}–${info.range.end}`);
        if (info.parsedQuestions.length > 0) parts.push(`${info.parsedQuestions.length} câu hỏi kèm theo`);
        quickPreviewEl.textContent = parts.join(' · ');
      };
    }

    if (autoDetectBtn) {
      autoDetectBtn.onclick = () => {
        const parser = global.MS_MAI_PARSER;
        // 1. Try re-parsing ocrRawText if available
        if (st.ocrRawText && st.ocrRawText.trim() && parser && typeof parser.parseExamDocument === 'function') {
          const parsed = parser.parseExamDocument(st.ocrRawText, {
            autoDetectAnswers: st.autoDetectAnswers !== false,
            autoDetectPassages: true,
            totalScore: 10,
          });
          const detectedPassages = Array.isArray(parsed?.passages) ? parsed.passages : [];
          if (detectedPassages.length > 0) {
            const parsedQs = Array.isArray(parsed.questions) ? parsed.questions : [];
            const activeParsedQ = parsedQs[st.selectedQIdx];
            let targetDp =
              (activeParsedQ?.passageId && detectedPassages.find((p) => p.id === activeParsedQ.passageId)) ||
              detectedPassages.find(
                (dp) => !draft.passages.some((ep) => String(ep.content || '').slice(0, 60) === String(dp.content || '').slice(0, 60))
              ) ||
              detectedPassages[0];

            if (targetDp) {
              const linkedIndices = parsedQs
                .map((pq, idx) => (pq.passageId === targetDp.id ? idx : -1))
                .filter((idx) => idx >= 0);
              let fromN = currentQNum;
              let toN = currentQNum;
              if (linkedIndices.length > 0 && parsedQs.length === questions.length) {
                fromN = linkedIndices[0] + 1;
                toN = linkedIndices[linkedIndices.length - 1] + 1;
                linkedIndices.forEach((idx) => {
                  if (!questions[idx].question.trim() || questions[idx].question.length > parsedQs[idx].question.length + 80) {
                    questions[idx].question = parsedQs[idx].question;
                  }
                });
              } else {
                const rng = inferPassageRangeFromText(
                  `${targetDp.title || ''}\n${targetDp.content || ''}`,
                  currentQNum,
                  questions.length
                );
                if (rng) {
                  fromN = rng.start;
                  toN = rng.end;
                } else if (linkedIndices.length > 1) {
                  fromN = currentQNum;
                  toN = Math.min(questions.length, currentQNum + linkedIndices.length - 1);
                }
              }
              linkPassageRange(
                {
                  title: targetDp.title || `Đoạn văn ${draft.passages.length + 1}`,
                  content: targetDp.content || '',
                },
                fromN,
                toN,
                existingPassage?.id || null
              );
              st.selectedQIdx = Math.max(0, fromN - 1);
              ctx.closeModal();
              ctx.render();
              ctx.showToast(`Đã tự nhận đoạn văn và liên kết Câu ${fromN}–${toN}!`, 'success');
              return;
            }
          }
        }

        // 2. Scan current questions for an embedded passage in stem
        const scanOrder = [st.selectedQIdx, ...questions.map((_, i) => i).filter((i) => i !== st.selectedQIdx)];
        for (const idx of scanOrder) {
          const item = questions[idx];
          if (!item || item.passageId) continue;
          const stem = String(item.question || '').trim();
          const hasEmbeddedCue =
            /(?:Read\s+the\s+following|Đọc\s+(?:đoạn\s+văn|bài\s+đọc)|PASSAGE\s*\d+)/i.test(stem) ||
            (stem.match(/\(\d{1,2}\)\s*(?:_{2,}|\.{4,}|…{2,})/g) || []).length >= 2 ||
            (stem.includes('\n') && stem.length > 220);
          if (!hasEmbeddedCue) continue;

          const extracted = extractStandalonePassageText(stem);
          let passageBody = extracted.content || stem;
          let cleanedStem = '';
          const splitLines = passageBody.split('\n');
          if (
            splitLines.length >= 2 &&
            !(stem.match(/\(\d{1,2}\)\s*(?:_{2,}|\.{4,}|…{2,})/g) || []).length &&
            splitLines[splitLines.length - 1].length < 160 &&
            /(?:\?|____|\.\.\.\.|Question\s+\d+)/i.test(splitLines[splitLines.length - 1])
          ) {
            cleanedStem = splitLines.pop().trim();
            passageBody = splitLines.join('\n').trim();
          } else if ((stem.match(/\(\d{1,2}\)\s*(?:_{2,}|\.{4,}|…{2,})/g) || []).length >= 2) {
            cleanedStem = `Question ${idx + 1} — Chỗ trống (${idx + 1})`;
          }

          if (!passageBody) continue;
          const rng = inferPassageRangeFromText(stem, idx + 1, questions.length);
          const fromN = rng ? rng.start : idx + 1;
          let toN = rng ? rng.end : idx + 1;
          if (!rng) {
            for (let j = idx + 1; j < questions.length; j += 1) {
              const nxt = questions[j];
              if (!nxt || nxt.passageId) break;
              const nxtStem = String(nxt.question || '').trim();
              if (
                !nxtStem ||
                /^Question\s+\d+\s*[—\-]/i.test(nxtStem) ||
                /(?:passage|paragraph|author|main\s+idea|best\s+title|according\s+to|đoạn\s+văn)/i.test(nxtStem)
              ) {
                toN = j + 1;
              } else {
                break;
              }
            }
          }
          if (cleanedStem) item.question = cleanedStem;
          const pTitle = extracted.title
            ? `Đoạn văn ${draft.passages.length + 1}: ${extracted.title}`
            : `Đoạn văn ${draft.passages.length + 1}`;
          linkPassageRange({ title: pTitle, content: passageBody }, fromN, toN, existingPassage?.id || null);
          st.selectedQIdx = Math.max(0, fromN - 1);
          ctx.closeModal();
          ctx.render();
          ctx.showToast(`Đã tách đoạn văn từ Câu ${idx + 1} và liên kết Câu ${fromN}–${toN}!`, 'success');
          return;
        }

        // 3. Detect contiguous unlinked cloze/reading questions to pre-fill range
        let detectedStart = -1;
        let detectedEnd = -1;
        for (let i = 0; i < questions.length; i += 1) {
          if (questions[i].passageId) {
            if (detectedStart >= 0) break;
            continue;
          }
          const s = String(questions[i].question || '').trim();
          const looksGroupable =
            !s ||
            /^Question\s+\d+(?:\s*[—\-]\s*Chỗ trống.*)?$/i.test(s) ||
            /(?:passage|paragraph|author|writer|main\s+idea|best\s+title|according\s+to|inferred|đoạn\s+văn|bài\s+đọc)/i.test(s);
          if (looksGroupable) {
            if (detectedStart < 0) detectedStart = i + 1;
            detectedEnd = i + 1;
          } else if (detectedStart >= 0) {
            break;
          }
        }
        if (detectedStart > 0 && detectedEnd >= detectedStart) {
          if (fromEl) fromEl.value = String(detectedStart);
          if (toEl) toEl.value = String(detectedEnd);
          if (contentEl) contentEl.focus();
          ctx.showToast(
            `Gợi ý phạm vi Câu ${detectedStart}–${detectedEnd}. Dán nội dung đoạn văn rồi bấm Lưu hoặc dùng ô tách nhanh.`,
            'info'
          );
          return;
        }

        if (quickDetails) quickDetails.open = true;
        if (quickTextEl) quickTextEl.focus();
        ctx.showToast('Chưa tìm thấy đoạn văn ẩn trong đề hiện tại. Hãy dán văn bản vào ô tách nhanh.', 'info');
      };
    }

    if (quickApplyBtn) {
      quickApplyBtn.onclick = () => {
        const raw = String(quickTextEl?.value || '').trim();
        if (!raw) {
          ctx.showToast('Vui lòng dán đoạn văn hoặc đoạn văn kèm câu hỏi trước khi tách.', 'warning');
          return;
        }
        const info = analyzePastedPassage(raw);
        if (!info || !info.passageContent) {
          ctx.showToast('Chưa nhận diện được nội dung đoạn văn hợp lệ.', 'warning');
          return;
        }
        const mode = quickModeEl?.value || 'auto';
        const hasParsedQs = info.parsedQuestions.length > 0;
        const shouldAppendQuestions =
          hasParsedQs && (mode === 'append_questions' || (mode === 'auto' && info.parsedPassages.length > 0));

        if (shouldAppendQuestions) {
          const passageIdMap = {};
          const sourcePassages =
            info.parsedPassages.length > 0
              ? info.parsedPassages
              : [{ id: 'p-quick', title: info.passageTitle, content: info.passageContent }];
          sourcePassages.forEach((sp, idx) => {
            const newId = `p-${Date.now().toString(36)}-${idx}`;
            passageIdMap[sp.id] = newId;
            draft.passages.push({
              id: newId,
              title: sp.title || `Đoạn văn ${draft.passages.length + 1}`,
              content: sp.content || info.passageContent,
              audioUrl: '',
              imageUrl: '',
            });
          });
          const defaultPid = passageIdMap[sourcePassages[0].id];
          const mappedQs = info.parsedQuestions.map((pq) => ({
            ...pq,
            passageId: (pq.passageId && passageIdMap[pq.passageId]) || defaultPid,
          }));
          // Replace single untouched placeholder question if that's all that exists
          const isSinglePlaceholder =
            draft.questions.length === 1 &&
            !draft.questions[0].passageId &&
            (!String(draft.questions[0].question || '').trim() ||
              draft.questions[0].question === 'She ____ to school every day.');
          if (isSinglePlaceholder) {
            draft.questions = [];
            st.selectedQIdx = 0;
          }
          const added = insertQuestionsIntoDraft(draft, st, mappedQs, 'end');
          ctx.closeModal();
          ctx.render();
          ctx.showToast(`Đã tách ${sourcePassages.length} đoạn văn và thêm ${added} câu hỏi!`, 'success');
          return;
        }

        const fallbackFrom = Math.max(
          1,
          Math.min(questions.length, parseInt(fromEl?.value || String(currentQNum), 10) || currentQNum)
        );
        const fallbackTo = Math.max(
          fallbackFrom,
          Math.min(questions.length, parseInt(toEl?.value || String(fallbackFrom), 10) || fallbackFrom)
        );
        const fromN = info.range ? Math.max(1, Math.min(questions.length, info.range.start)) : fallbackFrom;
        const toN = info.range ? Math.max(fromN, Math.min(questions.length, info.range.end)) : fallbackTo;

        linkPassageRange(
          { title: info.passageTitle, content: info.passageContent },
          fromN,
          toN,
          existingPassage?.id || null
        );
        st.selectedQIdx = Math.max(0, fromN - 1);
        ctx.closeModal();
        ctx.render();
        ctx.showToast(`Đã tạo đoạn văn và liên kết Câu ${fromN}–${toN}!`, 'success');
      };
    }

    if (pickEl) {
      pickEl.onchange = () => {
        const val = pickEl.value;
        if (val === '__new__') {
          if (titleEl) titleEl.value = `Đoạn văn ${draft.passages.length + 1}`;
          if (contentEl) contentEl.value = '';
          if (fromEl) fromEl.value = String(currentQNum);
          if (toEl) toEl.value = String(currentQNum);
        } else {
          const found = draft.passages.find((p) => p.id === val);
          if (found) {
            if (titleEl) titleEl.value = found.title || '';
            if (contentEl) contentEl.value = found.content || '';
            const foundLinked = questions
              .map((q, idx) => (q.passageId === found.id ? idx + 1 : null))
              .filter(Boolean);
            if (foundLinked.length > 0) {
              if (fromEl) fromEl.value = String(foundLinked[0]);
              if (toEl) toEl.value = String(foundLinked[foundLinked.length - 1]);
            }
          }
        }
      };
    }

    if (cancelBtn) cancelBtn.onclick = () => ctx.closeModal();

    if (unlinkBtn && existingPassage) {
      unlinkBtn.onclick = () => {
        questions[st.selectedQIdx].passageId = '';
        ctx.closeModal();
        ctx.render();
        ctx.showToast('Đã gỡ câu hỏi khỏi đoạn văn.', 'info');
      };
    }

    if (saveBtn) {
      saveBtn.onclick = () => {
        const title = (titleEl?.value || '').trim() || `Đoạn văn ${draft.passages.length + 1}`;
        const content = (contentEl?.value || '').trim();
        if (!content) {
          ctx.showToast('Vui lòng nhập nội dung đoạn văn.', 'warning');
          return;
        }
        const fromN = Math.max(
          1,
          Math.min(questions.length, parseInt(fromEl?.value || String(currentQNum), 10) || currentQNum)
        );
        const toN = Math.max(
          fromN,
          Math.min(questions.length, parseInt(toEl?.value || String(fromN), 10) || fromN)
        );

        let targetId = existingPassage?.id;
        if (!targetId && pickEl && pickEl.value !== '__new__') {
          targetId = pickEl.value;
        }

        linkPassageRange({ title, content }, fromN, toN, targetId);
        ctx.closeModal();
        ctx.render();
        ctx.showToast('Đã lưu đoạn văn thành công!', 'success');
      };
    }
  }

  function openOrderingGeneratorModal(ctx, st) {
    const draft = st.draft;
    if (!draft) return;
    const questions = draft.questions || [];
    const q = questions[st.selectedQIdx];
    const currentStem = String(q?.question || '').trim();
    const isCurrentOrdering = /(?:^|\n)\s*[a-f][.)]\s+/i.test(currentStem);

    let initLines = '';
    let initSource = '';
    let initCorrect = '';
    if (isCurrentOrdering) {
      const lines = currentStem.split('\n');
      const citeIdx = lines.findIndex((l) => /^\[(?:Adapted|Source|Nguồn)[^\]]*\]_?$/i.test(l.trim()));
      if (citeIdx >= 0) {
        initSource = lines[citeIdx].trim();
        initLines = lines
          .filter((_, i) => i !== citeIdx)
          .join('\n')
          .trim();
      } else {
        initLines = currentStem;
      }
      const corrIdx = LETTERS.indexOf(String(q?.correct || '').toUpperCase());
      if (corrIdx >= 0 && q?.options?.[corrIdx]) {
        initCorrect = stripOptionPrefix(q.options[corrIdx], corrIdx);
      }
    }

    const isPlaceholderCurrent =
      !currentStem || currentStem === 'She ____ to school every day.' || isCurrentOrdering;

    ctx.openModal(
      'Tạo câu Sắp xếp (a-b-c-d)',
      `
        <div class="eadmin-shell eadmin-modal-scope">
          <div class="eadmin-field">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <label for="eadmin-ordering-lines" class="eadmin-field-label">Các câu / lượt hội thoại cần sắp xếp (tự đánh a. b. c... nếu chưa có nhãn)</label>
              <button type="button" id="eadmin-ordering-autolabel" class="eadmin-btn-soft eadmin-btn-sm">
                Tự đánh nhãn a. b. c...
              </button>
            </div>
            <textarea
              id="eadmin-ordering-lines"
              class="eadmin-textarea"
              rows="6"
              placeholder="Dán mỗi câu 1 dòng (không cần gõ sẵn a. b. c. cũng được):&#10;This can include walking, cycling, or playing a sport.&#10;First, try to get at least 30 minutes of physical activity.&#10;Besides exercise, eating a balanced diet is important.&#10;Finally, ensure you get 7-8 hours of sleep each night."
            >${esc(ctx, initLines)}</textarea>
          </div>

          <div class="eadmin-field-grid">
            <div class="eadmin-field">
              <label for="eadmin-ordering-source" class="eadmin-field-label">Nguồn trích dẫn (không bắt buộc)</label>
              <input
                id="eadmin-ordering-source"
                type="text"
                class="eadmin-input"
                placeholder="VD: [Adapted from Global Success]"
                value="${esc(ctx, initSource)}"
              />
            </div>
            <div class="eadmin-field">
              <label for="eadmin-ordering-correct" class="eadmin-field-label">Thứ tự đúng (VD: d-b-c-e-a-f)</label>
              <div class="flex items-center gap-2">
                <input
                  id="eadmin-ordering-correct"
                  type="text"
                  class="eadmin-input font-mono"
                  placeholder="d-b-c-e-a-f"
                  value="${esc(ctx, initCorrect)}"
                />
                <button type="button" id="eadmin-ordering-clear-seq" class="eadmin-btn-outline eadmin-btn-sm">Xóa</button>
              </div>
            </div>
          </div>

          <div class="eadmin-field">
            <span class="eadmin-field-hint">Hoặc bấm chọn nhanh các chữ cái theo đúng thứ tự:</span>
            <div class="flex flex-wrap items-center gap-1.5" id="eadmin-ordering-chips">
              ${['a', 'b', 'c', 'd', 'e', 'f']
                .map(
                  (ch) =>
                    `<button type="button" data-eadmin-order-chip="${ch}" class="eadmin-tool-pill">${ch}.</button>`
                )
                .join('')}
            </div>
          </div>

          <div class="eadmin-field">
            <div class="eadmin-field-label">Cách áp dụng vào đề thi</div>
            <div class="eadmin-radio-group">
              <label class="eadmin-radio-row ${isPlaceholderCurrent ? 'is-selected' : ''}">
                <input type="radio" name="eadmin-ordering-target" value="current" ${isPlaceholderCurrent ? 'checked' : ''} />
                <span>Áp dụng cho câu đang sửa (Câu ${st.selectedQIdx + 1})</span>
              </label>
              <label class="eadmin-radio-row ${!isPlaceholderCurrent ? 'is-selected' : ''}">
                <input type="radio" name="eadmin-ordering-target" value="new" ${!isPlaceholderCurrent ? 'checked' : ''} />
                <span>Thêm thành câu mới</span>
              </label>
            </div>
          </div>

          <div id="eadmin-ordering-preview" class="eadmin-note-box space-y-2"></div>

          <div class="flex flex-wrap items-center justify-end gap-2.5 pt-1">
            <button type="button" id="eadmin-ordering-cancel" class="eadmin-btn-outline">Hủy</button>
            <button type="button" id="eadmin-ordering-apply" class="eadmin-btn-primary">Tạo câu sắp xếp</button>
          </div>
        </div>
      `,
      'max-w-2xl'
    );

    const linesEl = document.getElementById('eadmin-ordering-lines');
    const autoLabelBtn = document.getElementById('eadmin-ordering-autolabel');
    const sourceEl = document.getElementById('eadmin-ordering-source');
    const correctEl = document.getElementById('eadmin-ordering-correct');
    const clearSeqBtn = document.getElementById('eadmin-ordering-clear-seq');
    const previewEl = document.getElementById('eadmin-ordering-preview');
    const cancelBtn = document.getElementById('eadmin-ordering-cancel');
    const applyBtn = document.getElementById('eadmin-ordering-apply');

    const updateOrderingPreview = () => {
      if (correctEl) {
        const activeSet = new Set(
          String(correctEl.value || '')
            .toLowerCase()
            .split(/[^a-f]+/)
            .filter(Boolean)
        );
        document.querySelectorAll('[data-eadmin-order-chip]').forEach((chip) => {
          const ch = chip.getAttribute('data-eadmin-order-chip');
          chip.classList.toggle('is-active', activeSet.has(ch));
        });
      }
      if (!previewEl) return;
      const prepared = prepareOrderingRawText(linesEl?.value || '', sourceEl?.value || '');
      if (!prepared) {
        previewEl.innerHTML = '<span>Nhập các câu ở trên để xem trước đề bài và 4 phương án A–D tự động.</span>';
        return;
      }
      const parser = global.MS_MAI_PARSER;
      if (!parser || typeof parser.formatOrderingQuestion !== 'function') {
        previewEl.innerHTML = `<span style="color:var(--eadmin-warn-ink)">Parser chưa hỗ trợ <code>formatOrderingQuestion</code>.</span>`;
        return;
      }
      try {
        const res = parser.formatOrderingQuestion(prepared, correctEl?.value || '');
        const stemHtml =
          typeof ctx.formatExamQuestionHtml === 'function'
            ? ctx.formatExamQuestionHtml(res?.stem || prepared)
            : esc(ctx, res?.stem || prepared).replace(/\n/g, '<br>');
        const optsHtml = (res?.options || [])
          .map((opt, idx) => {
            const letter = LETTERS[idx] || String(idx + 1);
            const isCorr = String(res?.correct || '').toUpperCase() === letter;
            return `<div class="text-xs font-bold ${isCorr ? 'underline' : ''}" style="color:${
              isCorr ? 'var(--eadmin-ok-ink)' : 'var(--eadmin-ink)'
            }">${esc(ctx, opt)}${isCorr ? ' ✓' : ''}</div>`;
          })
          .join('');
        previewEl.innerHTML = `
          <div class="text-xs font-extrabold uppercase tracking-wide" style="color:var(--eadmin-muted)">Xem trước câu hỏi</div>
          <div class="text-sm font-semibold leading-relaxed" style="color:var(--eadmin-ink)">${stemHtml}</div>
          <div class="grid grid-cols-2 gap-1.5 pt-1">${optsHtml}</div>
        `;
      } catch (err) {
        previewEl.textContent = err?.message || 'Không thể xem trước câu sắp xếp.';
      }
    };

    if (autoLabelBtn && linesEl) {
      autoLabelBtn.onclick = () => {
        const prepared = prepareOrderingRawText(linesEl.value, '');
        if (!prepared) {
          ctx.showToast('Hãy nhập nội dung các câu trước khi đánh nhãn.', 'warning');
          return;
        }
        linesEl.value = prepared;
        updateOrderingPreview();
      };
    }

    if (linesEl) linesEl.oninput = updateOrderingPreview;
    if (sourceEl) sourceEl.oninput = updateOrderingPreview;
    if (correctEl) correctEl.oninput = updateOrderingPreview;

    document.querySelectorAll('[data-eadmin-order-chip]').forEach((chip) => {
      chip.onclick = () => {
        if (!correctEl) return;
        const ch = chip.getAttribute('data-eadmin-order-chip');
        const currentTokens = String(correctEl.value || '')
          .toLowerCase()
          .split(/[^a-f]+/)
          .filter(Boolean);
        const existingIdx = currentTokens.indexOf(ch);
        if (existingIdx >= 0) {
          currentTokens.splice(existingIdx, 1);
        } else {
          currentTokens.push(ch);
        }
        correctEl.value = currentTokens.join('-');
        updateOrderingPreview();
      };
    });

    if (clearSeqBtn && correctEl) {
      clearSeqBtn.onclick = () => {
        correctEl.value = '';
        updateOrderingPreview();
      };
    }

    document.querySelectorAll('input[name="eadmin-ordering-target"]').forEach((r) => {
      r.onchange = () => {
        document.querySelectorAll('input[name="eadmin-ordering-target"]').forEach((item) => {
          item.closest('.eadmin-radio-row')?.classList.toggle('is-selected', item.checked);
        });
      };
    });

    updateOrderingPreview();

    if (cancelBtn) cancelBtn.onclick = () => ctx.closeModal();

    if (applyBtn) {
      applyBtn.onclick = () => {
        const prepared = prepareOrderingRawText(linesEl?.value || '', sourceEl?.value || '');
        if (!prepared) {
          ctx.showToast('Vui lòng nhập các câu cần sắp xếp.', 'warning');
          return;
        }
        const parser = global.MS_MAI_PARSER;
        if (!parser || typeof parser.formatOrderingQuestion !== 'function') {
          ctx.showToast('Chức năng formatOrderingQuestion trên parser chưa sẵn sàng.', 'error');
          return;
        }
        const res = parser.formatOrderingQuestion(prepared, String(correctEl?.value || '').trim());
        if (!res || !String(res.stem || '').trim()) {
          ctx.showToast('Không thể tạo câu sắp xếp từ nội dung vừa nhập.', 'warning');
          return;
        }
        const opts =
          Array.isArray(res.options) && res.options.length >= 2
            ? res.options.slice(0, 6)
            : ['A. ', 'B. ', 'C. ', 'D. '];
        const corr = LETTERS.includes(String(res.correct || '').toUpperCase())
          ? String(res.correct).toUpperCase()
          : '';
        const target =
          document.querySelector('input[name="eadmin-ordering-target"]:checked')?.value || 'current';

        if (target === 'new') {
          insertQuestionsIntoDraft(
            draft,
            st,
            [
              {
                type: 'mcq',
                question: res.stem,
                options: opts,
                correct: corr,
                acceptedAnswers: [],
              },
            ],
            'end'
          );
          ctx.closeModal();
          ctx.render();
          ctx.showToast('Đã thêm câu Sắp xếp mới vào đề thi!', 'success');
        } else {
          const targetQ = draft.questions[st.selectedQIdx];
          if (targetQ) {
            targetQ.type = 'mcq';
            targetQ.question = res.stem;
            targetQ.options = opts;
            targetQ.correct = corr;
            targetQ.acceptedAnswers = [];
          }
          ctx.closeModal();
          ctx.render();
          ctx.showToast(`Đã áp dụng câu Sắp xếp cho Câu ${st.selectedQIdx + 1}!`, 'success');
        }
      };
    }
  }

  function openTrueFalseBatchModal(ctx, st) {
    const draft = st.draft;
    if (!draft) return;
    const questions = draft.questions || [];
    let selectedLang = 'en';

    ctx.openModal(
      'Nhập nhanh bảng Đúng / Sai',
      `
        <div class="eadmin-shell eadmin-modal-scope">
          <div class="eadmin-field-grid">
            <div class="eadmin-field">
              <div class="eadmin-field-label">Ngôn ngữ nhãn lựa chọn</div>
              <div class="eadmin-segmented" role="group" aria-label="Chọn nhãn True/False hoặc Đúng/Sai">
                <button type="button" data-eadmin-tf-lang="en" class="eadmin-seg-btn is-active">True / False</button>
                <button type="button" data-eadmin-tf-lang="vi" class="eadmin-seg-btn">Đúng / Sai</button>
              </div>
            </div>
            <div class="eadmin-field">
              <label for="eadmin-tf-pos" class="eadmin-field-label">Vị trí thêm vào đề</label>
              <select id="eadmin-tf-pos" class="eadmin-select">
                <option value="end">Thêm vào cuối đề (sau Câu ${questions.length})</option>
                <option value="after">Chèn ngay sau Câu ${st.selectedQIdx + 1}</option>
              </select>
            </div>
          </div>

          <div class="eadmin-field">
            <label for="eadmin-tf-input" class="eadmin-field-label">Dán danh sách câu phát biểu hoặc bảng copy từ Word</label>
            <textarea
              id="eadmin-tf-input"
              class="eadmin-textarea font-mono text-xs"
              rows="7"
              placeholder="Hỗ trợ cả 2 dạng:&#10;1) Đúng / Sai nhiều ý (THPT 2025):&#10;Các phát biểu về dung dịch methylamine:&#10;a) Phản ứng với HCl tạo thành CH3NH3Cl. (Đ)&#10;b) Hoà tan Cu(OH)2 tạo thành [Cu(CH3NH2)4](OH)2. (Đ)&#10;c) Phản ứng với FeCl3 tạo thành kết tủa Fe(OH)3. (Đ)&#10;d) Làm quỳ tím hóa đỏ. (S)&#10;&#10;2) Danh sách từng câu đơn hoặc bảng Word:&#10;1. Câu phát biểu thứ nhất | True"
            ></textarea>
          </div>

          <div id="eadmin-tf-preview" class="eadmin-note-box space-y-1.5">
            <span>Dán nội dung ở trên để hệ thống nhận diện tự động số câu Đúng / Sai.</span>
          </div>

          <div class="flex flex-wrap items-center justify-end gap-2.5 pt-1">
            <button type="button" id="eadmin-tf-cancel" class="eadmin-btn-outline">Hủy</button>
            <button type="button" id="eadmin-tf-submit" class="eadmin-btn-primary">Thêm vào đề thi</button>
          </div>
        </div>
      `,
      'max-w-2xl'
    );

    const inputEl = document.getElementById('eadmin-tf-input');
    const posEl = document.getElementById('eadmin-tf-pos');
    const previewEl = document.getElementById('eadmin-tf-preview');
    const cancelBtn = document.getElementById('eadmin-tf-cancel');
    const submitBtn = document.getElementById('eadmin-tf-submit');

    const updateTfPreview = () => {
      if (!previewEl) return;
      const raw = String(inputEl?.value || '');
      if (!raw.trim()) {
        previewEl.innerHTML = '<span>Dán nội dung ở trên để hệ thống nhận diện tự động số câu Đúng / Sai.</span>';
        return;
      }
      const parser = global.MS_MAI_PARSER;
      if (!parser || typeof parser.parseTrueFalseBatchText !== 'function') {
        previewEl.innerHTML = `<span style="color:var(--eadmin-warn-ink)">Parser chưa hỗ trợ <code>parseTrueFalseBatchText</code>.</span>`;
        return;
      }
      const items = parser.parseTrueFalseBatchText(raw, selectedLang) || [];
      if (items.length === 0) {
        previewEl.innerHTML = `<span style="color:var(--eadmin-warn-ink)">Chưa nhận diện được câu Đúng / Sai nào. Thử đánh số 1. 2. 3. mỗi dòng.</span>`;
        return;
      }
      const answeredCount = items.filter((it) => isQuestionAnswered(it)).length;
      const previewRows = items
        .slice(0, 8)
        .map((it, idx) => {
          if (String(it.type || '').toLowerCase() === 'tf_group') {
            const stmts = Array.isArray(it.statements) ? it.statements : [];
            const keyStr = stmts
              .map((s) => `${s.key}:${s.correct === 'TRUE' ? 'Đ' : s.correct === 'FALSE' ? 'S' : '?'}`)
              .join(' ');
            return `<div class="text-xs truncate"><strong>${idx + 1}. [Nhiều ý · ${stmts.length} ý]</strong> ${esc(ctx, it.question)} <span class="font-bold" style="color:${
              isQuestionAnswered(it) ? 'var(--eadmin-ok-ink)' : 'var(--eadmin-warn-ink)'
            }">[${esc(ctx, keyStr)}]</span></div>`;
          }
          const optLabel =
            it.correct === 'A'
              ? it.options?.[0] || (selectedLang === 'vi' ? 'A. Đúng' : 'A. True')
              : it.correct === 'B'
              ? it.options?.[1] || (selectedLang === 'vi' ? 'B. Sai' : 'B. False')
              : 'Chưa có đáp án';
          return `<div class="text-xs truncate"><strong>${idx + 1}.</strong> ${esc(ctx, it.question)} <span class="font-bold" style="color:${
            it.correct ? 'var(--eadmin-ok-ink)' : 'var(--eadmin-warn-ink)'
          }">[${esc(ctx, optLabel)}]</span></div>`;
        })
        .join('');
      const moreNote =
        items.length > 8 ? `<div class="text-xs" style="color:var(--eadmin-muted)">... và ${items.length - 8} câu khác.</div>` : '';
      previewEl.innerHTML = `
        <div class="text-xs font-extrabold" style="color:var(--eadmin-ink)">Đã nhận diện ${items.length} câu (${answeredCount} câu có sẵn đáp án)</div>
        ${previewRows}
        ${moreNote}
      `;
    };

    document.querySelectorAll('[data-eadmin-tf-lang]').forEach((btn) => {
      btn.onclick = () => {
        selectedLang = btn.getAttribute('data-eadmin-tf-lang') === 'vi' ? 'vi' : 'en';
        document.querySelectorAll('[data-eadmin-tf-lang]').forEach((b) => {
          b.classList.toggle('is-active', b === btn);
        });
        updateTfPreview();
      };
    });

    if (inputEl) inputEl.oninput = updateTfPreview;
    if (cancelBtn) cancelBtn.onclick = () => ctx.closeModal();

    if (submitBtn) {
      submitBtn.onclick = () => {
        const parser = global.MS_MAI_PARSER;
        if (!parser || typeof parser.parseTrueFalseBatchText !== 'function') {
          ctx.showToast('Chức năng parseTrueFalseBatchText trên parser chưa sẵn sàng.', 'error');
          return;
        }
        const raw = String(inputEl?.value || '');
        const items = parser.parseTrueFalseBatchText(raw, selectedLang) || [];
        if (items.length === 0) {
          ctx.showToast('Chưa nhận diện được câu Đúng / Sai nào từ nội dung đã dán.', 'warning');
          return;
        }
        const pos = posEl?.value === 'after' ? 'after' : 'end';
        const added = insertQuestionsIntoDraft(draft, st, items, pos);
        ctx.closeModal();
        ctx.render();
        ctx.showToast(`Đã thêm ${added} câu Đúng / Sai vào đề thi!`, 'success');
      };
    }
  }

  function openFillBatchModal(ctx, st) {
    const draft = st.draft;
    if (!draft) return;
    const questions = draft.questions || [];

    ctx.openModal(
      'Nhập nhanh Điền từ / Trả lời ngắn',
      `
        <div class="eadmin-shell eadmin-modal-scope">
          <div class="eadmin-field">
            <label for="eadmin-fill-pos" class="eadmin-field-label">Vị trí thêm vào đề</label>
            <select id="eadmin-fill-pos" class="eadmin-select">
              <option value="end">Thêm vào cuối đề (sau Câu ${questions.length})</option>
              <option value="after">Chèn ngay sau Câu ${st.selectedQIdx + 1}</option>
            </select>
          </div>

          <div class="eadmin-field">
            <label for="eadmin-fill-input" class="eadmin-field-label">Dán danh sách câu điền từ / trả lời ngắn</label>
            <textarea
              id="eadmin-fill-input"
              class="eadmin-textarea font-mono text-xs"
              rows="7"
              placeholder="1. The artisan made this conical hat ________ bamboo. | from&#10;2. We decided to ________ the trip because of the rain. [postpone]&#10;3. She works as a ________ at a local school. (Đáp án: teacher)"
            ></textarea>
          </div>

          <div id="eadmin-fill-preview" class="eadmin-note-box space-y-1.5">
            <span>Dán các câu có chỗ trống ________ kèm đáp án (| answer hoặc [answer]) để xem trước.</span>
          </div>

          <div class="flex flex-wrap items-center justify-end gap-2.5 pt-1">
            <button type="button" id="eadmin-fill-cancel" class="eadmin-btn-outline">Hủy</button>
            <button type="button" id="eadmin-fill-submit" class="eadmin-btn-primary">Thêm vào đề thi</button>
          </div>
        </div>
      `,
      'max-w-2xl'
    );

    const inputEl = document.getElementById('eadmin-fill-input');
    const posEl = document.getElementById('eadmin-fill-pos');
    const previewEl = document.getElementById('eadmin-fill-preview');
    const cancelBtn = document.getElementById('eadmin-fill-cancel');
    const submitBtn = document.getElementById('eadmin-fill-submit');

    const updateFillPreview = () => {
      if (!previewEl) return;
      const raw = String(inputEl?.value || '');
      if (!raw.trim()) {
        previewEl.innerHTML =
          '<span>Dán các câu có chỗ trống ________ kèm đáp án (| answer hoặc [answer]) để xem trước.</span>';
        return;
      }
      const parser = global.MS_MAI_PARSER;
      if (!parser || typeof parser.parseShortAnswerBatchText !== 'function') {
        previewEl.innerHTML = `<span style="color:var(--eadmin-warn-ink)">Parser chưa hỗ trợ <code>parseShortAnswerBatchText</code>.</span>`;
        return;
      }
      const items = parser.parseShortAnswerBatchText(raw) || [];
      if (items.length === 0) {
        previewEl.innerHTML = `<span style="color:var(--eadmin-warn-ink)">Chưa nhận diện được câu Điền từ nào. Hãy đánh số 1. 2. 3. mỗi dòng.</span>`;
        return;
      }
      const answeredCount = items.filter(
        (it) => (Array.isArray(it.acceptedAnswers) && it.acceptedAnswers.length > 0) || Boolean(it.correct)
      ).length;
      const previewRows = items
        .slice(0, 8)
        .map((it, idx) => {
          const ansText = (it.acceptedAnswers || []).join(' | ') || it.correct || '';
          return `<div class="text-xs truncate"><strong>${idx + 1}.</strong> ${esc(ctx, it.question)} <span class="font-bold" style="color:${
            ansText ? 'var(--eadmin-ok-ink)' : 'var(--eadmin-warn-ink)'
          }">[${esc(ctx, ansText || 'Chưa có đáp án')}]</span></div>`;
        })
        .join('');
      const moreNote =
        items.length > 8 ? `<div class="text-xs" style="color:var(--eadmin-muted)">... và ${items.length - 8} câu khác.</div>` : '';
      previewEl.innerHTML = `
        <div class="text-xs font-extrabold" style="color:var(--eadmin-ink)">Đã nhận diện ${items.length} câu Điền từ (${answeredCount} câu có sẵn đáp án)</div>
        ${previewRows}
        ${moreNote}
      `;
    };

    if (inputEl) inputEl.oninput = updateFillPreview;
    if (cancelBtn) cancelBtn.onclick = () => ctx.closeModal();

    if (submitBtn) {
      submitBtn.onclick = () => {
        const parser = global.MS_MAI_PARSER;
        if (!parser || typeof parser.parseShortAnswerBatchText !== 'function') {
          ctx.showToast('Chức năng parseShortAnswerBatchText trên parser chưa sẵn sàng.', 'error');
          return;
        }
        const raw = String(inputEl?.value || '');
        const items = parser.parseShortAnswerBatchText(raw) || [];
        if (items.length === 0) {
          ctx.showToast('Chưa nhận diện được câu Điền từ nào từ nội dung đã dán.', 'warning');
          return;
        }
        const pos = posEl?.value === 'after' ? 'after' : 'end';
        const added = insertQuestionsIntoDraft(draft, st, items, pos);
        ctx.closeModal();
        ctx.render();
        ctx.showToast(`Đã thêm ${added} câu Điền từ / Trả lời ngắn vào đề thi!`, 'success');
      };
    }
  }

  // =========================================================================
  // EVENT BINDINGS
  // =========================================================================

  function openExamInWizard(ctx, st, examId, targetStep = 2) {
    const ex = (ctx.appState?.data?.exams || []).find((e) => e.id === examId);
    if (!ex) return;
    st.view = 'wizard';
    st.editingExamId = ex.id;
    st.draft = normalizeExamToDraft(ex, ctx);
    st.step = st.draft.questions.length > 0 ? targetStep : 1;
    st.selectedQIdx = 0;
    st.showAllOverview = false;
    st.openMenuExamId = null;
    st.ocrProgress = null;
    st.ocrPreviews = [];
    st.ocrRawText = '';
    st.attachKeyName = '';
    st.attachKeyMap = {};
    st.pdfSheetMode = st.draft.mode === 'pdf_sheet';
    if (typeof ctx.persistSession === 'function') ctx.persistSession();
    ctx.render();
  }

  function bindHubListEvents(ctx, st) {
    const listEl = document.getElementById('eadmin-exam-list');
    if (!listEl) return;

    listEl.querySelectorAll('[data-eadmin-open-row]').forEach((el) => {
      const openHandler = () => openExamInWizard(ctx, st, el.getAttribute('data-eadmin-open-row'), 2);
      el.onclick = openHandler;
      el.onkeydown = (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openHandler();
        }
      };
    });

    listEl.querySelectorAll('[data-eadmin-copy-link]').forEach((btn) => {
      btn.onclick = (e) => {
        e.stopPropagation();
        const id = btn.getAttribute('data-eadmin-copy-link');
        copyTextToClipboard(ctx, getShareUrl(id));
      };
    });

    listEl.querySelectorAll('[data-eadmin-menu-toggle]').forEach((btn) => {
      btn.onclick = (e) => {
        e.stopPropagation();
        const id = btn.getAttribute('data-eadmin-menu-toggle');
        st.openMenuExamId = st.openMenuExamId === id ? null : id;
        ctx.render();
      };
    });

    listEl.querySelectorAll('[data-eadmin-menu-action]').forEach((btn) => {
      btn.onclick = async (e) => {
        e.stopPropagation();
        const action = btn.getAttribute('data-eadmin-menu-action');
        const id = btn.getAttribute('data-exam-id');
        st.openMenuExamId = null;
        const exams = ctx.appState?.data?.exams || [];
        const ex = exams.find((item) => item.id === id);
        if (!ex) return;

        if (action === 'edit') {
          openExamInWizard(ctx, st, id, 2);
          return;
        }
        if (action === 'duplicate') {
          const clone = JSON.parse(JSON.stringify(ex));
          clone.id = createUniqueExamId('exam');
          clone.title = `${ex.title || 'Đề thi'} (Bản sao)`;
          clone.status = 'draft';
          clone.createdAt = new Date().toISOString().slice(0, 10);
          exams.unshift(clone);
          await ctx.saveState();
          ctx.render();
          ctx.showToast(`Đã nhân bản "${clone.title}".`, 'success');
          return;
        }
        if (action === 'preview') {
          if (typeof ctx.openExamLobby === 'function') {
            ctx.openExamLobby(id, 'info');
          } else if (typeof ctx.startExam === 'function') {
            ctx.startExam(id);
          }
          return;
        }
        if (action === 'grades') {
          if (typeof ctx.navigateToGradesExam === 'function') {
            ctx.navigateToGradesExam(id);
          } else {
            ctx.appState.teacherTab = 'grades';
            ctx.appState.teacherGradeExamFilter = id;
            if (typeof ctx.persistSession === 'function') ctx.persistSession();
            ctx.render();
          }
          return;
        }
        if (action === 'toggle_status') {
          const cur = getExamStatus(ex);
          ex.status = cur === 'published' ? 'closed' : 'published';
          await ctx.saveState();
          ctx.render();
          ctx.showToast(
            ex.status === 'published' ? `Đã mở đề "${ex.title}".` : `Đã đóng đề "${ex.title}".`,
            'info'
          );
          return;
        }
        if (action === 'delete') {
          ctx.openConfirmModal({
            title: 'Xác nhận xóa đề thi',
            message: `Bạn có chắc chắn muốn xóa đề thi "${ex.title}" không? Thao tác này không thể hoàn tác.`,
            confirmLabel: 'Xóa đề thi',
            cancelLabel: 'Hủy',
            danger: true,
            onConfirm: async () => {
              ctx.appState.data.exams = (ctx.appState.data.exams || []).filter((item) => item.id !== id);
              await ctx.saveState();
              ctx.render();
              ctx.showToast(`Đã xóa đề thi "${ex.title}".`, 'info');
            },
          });
        }
      };
    });
  }

  function bindHubEvents(ctx, st) {
    const createBtn = document.getElementById('eadmin-btn-create');
    if (createBtn) {
      createBtn.onclick = () => {
        st.view = 'wizard';
        st.step = 1;
        st.inputMode = 'file';
        st.settingsGroup = 'general';
        st.selectedQIdx = 0;
        st.showAllOverview = false;
        st.openMenuExamId = null;
        st.ocrProgress = null;
        st.ocrPreviews = [];
        st.ocrRawText = '';
        st.attachKeyName = '';
        st.attachKeyMap = {};
        st.pdfSheetMode = false;
        st.editingExamId = null;
        st.draft = createEmptyDraft();
        st._pasteQuickKey = '';
        st._quickKeyDraft = '';
        st._pdfQuickKey = '';
        ctx.render();
      };
    }

    const searchEl = document.getElementById('eadmin-search-input');
    if (searchEl) {
      searchEl.oninput = (e) => {
        st.search = e.target.value;
        const listEl = document.getElementById('eadmin-exam-list');
        if (listEl) {
          listEl.innerHTML = renderExamListRowsHtml(ctx, st);
          bindHubListEvents(ctx, st);
        }
      };
    }

    document.querySelectorAll('[data-eadmin-status]').forEach((btn) => {
      btn.onclick = () => {
        st.statusFilter = btn.getAttribute('data-eadmin-status') || 'all';
        ctx.render();
      };
    });

    const classSel = document.getElementById('eadmin-class-filter');
    if (classSel) {
      classSel.onchange = (e) => {
        st.classFilter = e.target.value || 'ALL';
        ctx.render();
      };
    }

    bindHubListEvents(ctx, st);
  }

  async function handleExamFilesSelected(ctx, st, fileList) {
    const files = Array.from(fileList || []).filter(Boolean);
    if (!files.length) return;
    if (!global.MS_MAI_RECOGNIZER || typeof global.MS_MAI_RECOGNIZER.extractFromFiles !== 'function') {
      ctx.showToast('Chức năng đọc file / OCR chưa sẵn sàng.', 'error');
      return;
    }
    const maxBytes = 20 * 1024 * 1024;
    const tooBig = files.find((f) => f.size > maxBytes);
    if (tooBig) {
      ctx.showToast(`File "${tooBig.name}" vượt quá giới hạn 20 MB.`, 'error');
      return;
    }

    st.ocrProgress = { pct: 5, stage: 'init', message: `Đang chuẩn bị ${files.length} file...` };
    ctx.render();

    try {
      const result = await global.MS_MAI_RECOGNIZER.extractFromFiles(files, {
        token: ctx.appState?.sessionToken || '',
        allowServerOcr: true,
        onProgress: (info) => {
          const pct = Math.max(0, Math.min(100, Math.round(Number(info?.pct || 0))));
          const message = String(info?.message || 'Đang nhận diện tài liệu...');
          st.ocrProgress = { pct, stage: info?.stage || 'ocr', message };
          const fill = document.getElementById('eadmin-ocr-progress-fill');
          const pctEl = document.getElementById('eadmin-ocr-progress-pct');
          const msgEl = document.getElementById('eadmin-ocr-progress-msg');
          if (fill) fill.style.width = `${pct}%`;
          if (pctEl) pctEl.textContent = `${pct}%`;
          if (msgEl) msgEl.textContent = message;
        },
      });

      st.ocrProgress = null;
      st.ocrPreviews = Array.isArray(result?.previews) ? result.previews : [];
      st.ocrRawText = String(result?.rawText || '');

      if (!st.draft) st.draft = createEmptyDraft();
      if (!String(st.draft.title || '').trim()) {
        st.draft.title = files[0].name.replace(/\.[^.]+$/, '');
      }
      st.draft._sourceFileName =
        files.length > 1 ? `${files[0].name} (+${files.length - 1} file)` : files[0].name;

      if (st.ocrRawText.trim()) {
        const count = applyParsedDocumentToDraft(ctx, st, st.ocrRawText);
        if (count > 0) {
          st.step = 2;
          st.selectedQIdx = 0;
          st.showAllOverview = false;
          ctx.render();
          const engine = String(result?.engine || '');
          const engineTag =
            engine === 'ai-vision' || engine === 'gemini-vision'
              ? ' (AI Vision)'
              : engine === 'tesseract'
              ? ' (OCR)'
              : '';
          ctx.showToast(`Đã tách thành công ${count} câu hỏi${engineTag}!`, 'success');
          return;
        }
      }
      ctx.render();
      ctx.showToast('Đã trích xuất văn bản. Kiểm tra lại và nhấn "Phân tích & tiếp tục".', 'warning');
    } catch (err) {
      st.ocrProgress = null;
      ctx.render();
      ctx.showToast(err?.message || 'Không thể đọc file đề thi.', 'error');
    }
  }

  function bindStep1Events(ctx, st) {
    document.querySelectorAll('[data-eadmin-mode]').forEach((btn) => {
      btn.onclick = () => {
        st.inputMode = btn.getAttribute('data-eadmin-mode') || 'file';
        ctx.render();
      };
    });

    const togglePdfSheetBtn = document.getElementById('eadmin-toggle-pdf-sheet');
    if (togglePdfSheetBtn) {
      togglePdfSheetBtn.onclick = () => {
        st.pdfSheetMode = !st.pdfSheetMode;
        ctx.render();
      };
    }

    const pickFilesBtn = document.getElementById('eadmin-btn-pick-files');
    const fileInput = document.getElementById('eadmin-file-input');
    const dropzone = document.getElementById('eadmin-dropzone');
    if (pickFilesBtn && fileInput) {
      pickFilesBtn.onclick = (e) => {
        e.stopPropagation();
        fileInput.click();
      };
    }
    if (dropzone && fileInput) {
      dropzone.onclick = (e) => {
        if (e.target.closest('button, a, input')) return;
        fileInput.click();
      };
      dropzone.ondragover = (e) => {
        e.preventDefault();
        dropzone.classList.add('is-dragover');
      };
      dropzone.ondragleave = () => {
        dropzone.classList.remove('is-dragover');
      };
      dropzone.ondrop = (e) => {
        e.preventDefault();
        dropzone.classList.remove('is-dragover');
        if (e.dataTransfer?.files?.length) {
          handleExamFilesSelected(ctx, st, e.dataTransfer.files);
        }
      };
    }
    if (fileInput) {
      fileInput.onchange = (e) => {
        if (e.target.files?.length) {
          handleExamFilesSelected(ctx, st, e.target.files);
        }
        e.target.value = '';
      };
    }

    const ocrPreviewTa = document.getElementById('eadmin-ocr-raw-preview');
    if (ocrPreviewTa) {
      ocrPreviewTa.oninput = (e) => {
        st.ocrRawText = e.target.value;
      };
    }

    const analyzeOcrBtn = document.getElementById('eadmin-btn-analyze-ocr');
    if (analyzeOcrBtn) {
      analyzeOcrBtn.onclick = () => {
        const text = String(st.ocrRawText || '');
        if (!text.trim()) {
          ctx.showToast('Chưa có nội dung văn bản để phân tích.', 'warning');
          return;
        }
        const count = applyParsedDocumentToDraft(ctx, st, text);
        if (count === 0) {
          ctx.showToast(
            'Chưa nhận diện được câu hỏi. Kiểm tra lại định dạng "Question 1: ..." và A. B. C. D.',
            'warning'
          );
          return;
        }
        st.step = 2;
        st.selectedQIdx = 0;
        st.showAllOverview = false;
        ctx.render();
        ctx.showToast(`Đã tách ${count} câu hỏi!`, 'success');
      };
    }

    const pdfCreateBtn = document.getElementById('eadmin-btn-create-pdf-sheet');
    if (pdfCreateBtn) {
      pdfCreateBtn.onclick = async () => {
        const pdfFileEl = document.getElementById('eadmin-pdf-sheet-file');
        const countEl = document.getElementById('eadmin-pdf-sheet-count');
        const keyEl = document.getElementById('eadmin-pdf-sheet-key');
        const file = pdfFileEl?.files?.[0];
        const count = Math.max(1, Math.min(120, parseInt(countEl?.value || '40', 10) || 40));
        const keyRaw = keyEl?.value || '';
        st._pdfQuickKey = keyRaw;

        if (!st.draft) st.draft = createEmptyDraft();
        if (!file && !st.draft.fileUrl) {
          ctx.showToast('Vui lòng chọn file đề PDF hoặc ảnh chụp đề.', 'warning');
          return;
        }
        if (file) {
          pdfCreateBtn.disabled = true;
          pdfCreateBtn.textContent = 'Đang tải file...';
          try {
            const up = await ctx.uploadFileToServer(file);
            st.draft.fileUrl = up.url;
            st.draft.fileType = /\.(png|jpg|jpeg|webp)$/i.test(file.name) ? 'IMAGE' : 'PDF';
            st.draft._sourceFileName = file.name;
            if (!String(st.draft.title || '').trim()) {
              st.draft.title = file.name.replace(/\.[^.]+$/, '');
            }
          } catch (err) {
            pdfCreateBtn.disabled = false;
            pdfCreateBtn.textContent = 'Tạo phiếu tô & tiếp tục →';
            ctx.showToast(err?.message || 'Lỗi tải file lên server.', 'error');
            return;
          }
        }

        const keyMap = {};
        if (st.attachKeyMap) Object.assign(keyMap, st.attachKeyMap);
        if (keyRaw.trim() && global.MS_MAI_PARSER?.parseQuickAnswerKey) {
          Object.assign(keyMap, global.MS_MAI_PARSER.parseQuickAnswerKey(keyRaw, count) || {});
        }
        const pts = round2(10 / count);
        st.draft.mode = 'pdf_sheet';
        st.draft.passages = [];
        st.draft.questions = Array.from({ length: count }, (_, idx) => ({
          id: idx + 1,
          type: 'mcq',
          question: `Câu ${idx + 1} (Xem đề PDF/Ảnh)`,
          options: ['A', 'B', 'C', 'D'],
          correct: String(keyMap[idx + 1] || '').toUpperCase(),
          acceptedAnswers: [],
          points: pts,
          passageId: '',
          imageUrl: '',
          audioUrl: '',
          explanation: '',
        }));
        st.step = 2;
        st.selectedQIdx = 0;
        st.showAllOverview = false;
        ctx.render();
        ctx.showToast(`Đã tạo phiếu tô ${count} câu!`, 'success');
      };
    }

    const attachKeyRow = document.getElementById('eadmin-btn-attach-key');
    const keyFileInput = document.getElementById('eadmin-key-file-input');
    if (attachKeyRow && keyFileInput) {
      const openKeyPicker = (e) => {
        if (e.target.closest('#eadmin-btn-clear-key')) return;
        keyFileInput.click();
      };
      attachKeyRow.onclick = openKeyPicker;
      attachKeyRow.onkeydown = (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openKeyPicker(e);
        }
      };
      keyFileInput.onchange = async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        try {
          if (!global.MS_MAI_RECOGNIZER?.extractAnswerKeyFile) {
            throw new Error('Không hỗ trợ đọc file đáp án.');
          }
          const res = await global.MS_MAI_RECOGNIZER.extractAnswerKeyFile(file);
          st.attachKeyName = file.name;
          st.attachKeyMap = res?.keyMap || {};
          const count = Object.keys(st.attachKeyMap).length;
          if (st.draft?.questions?.length) {
            Object.keys(st.attachKeyMap).forEach((k) => {
              const q = st.draft.questions[parseInt(k, 10) - 1];
              if (q && st.attachKeyMap[k]) q.correct = String(st.attachKeyMap[k]).toUpperCase();
            });
          }
          ctx.render();
          ctx.showToast(`Đã đọc ${count} đáp án từ file "${file.name}".`, 'success');
        } catch (err) {
          ctx.showToast(err?.message || 'Không thể đọc file đáp án.', 'error');
        }
        e.target.value = '';
      };
    }

    const clearKeyBtn = document.getElementById('eadmin-btn-clear-key');
    if (clearKeyBtn) {
      clearKeyBtn.onclick = (e) => {
        e.stopPropagation();
        st.attachKeyName = '';
        st.attachKeyMap = {};
        ctx.render();
      };
    }

    const swAutoAns = document.getElementById('eadmin-sw-auto-answers');
    if (swAutoAns) {
      swAutoAns.onclick = () => {
        st.autoDetectAnswers = !(st.autoDetectAnswers !== false);
        ctx.render();
      };
    }

    const swAutoPassages = document.getElementById('eadmin-sw-auto-passages');
    if (swAutoPassages) {
      swAutoPassages.onclick = () => {
        st.autoDetectPassages = !(st.autoDetectPassages !== false);
        ctx.render();
      };
    }

    const dlWordTpl = document.getElementById('eadmin-btn-dl-word-tpl');
    if (dlWordTpl) {
      dlWordTpl.onclick = async () => {
        if (!global.MS_MAI_EXAM_IO?.downloadSampleWordTemplate) {
          ctx.showToast('Chức năng tải mẫu chưa sẵn sàng.', 'error');
          return;
        }
        try {
          await global.MS_MAI_EXAM_IO.downloadSampleWordTemplate();
          ctx.showToast('Đã tải xuống đề Word mẫu!', 'success');
        } catch (err) {
          ctx.showToast(err?.message || 'Không thể tạo file Word mẫu.', 'error');
        }
      };
    }

    const dlExcelTpl = document.getElementById('eadmin-btn-dl-excel-tpl');
    if (dlExcelTpl) {
      dlExcelTpl.onclick = async () => {
        if (!global.MS_MAI_EXAM_IO?.downloadSampleExcelKeyTemplate) {
          ctx.showToast('Chức năng tải mẫu chưa sẵn sàng.', 'error');
          return;
        }
        try {
          await global.MS_MAI_EXAM_IO.downloadSampleExcelKeyTemplate();
          ctx.showToast('Đã tải xuống file đáp án mẫu (Excel)!', 'success');
        } catch (err) {
          ctx.showToast(err?.message || 'Không thể tạo file Excel mẫu.', 'error');
        }
      };
    }

    const pasteTitleEl = document.getElementById('eadmin-paste-title');
    if (pasteTitleEl) {
      pasteTitleEl.oninput = (e) => {
        if (!st.draft) st.draft = createEmptyDraft();
        st.draft.title = e.target.value;
      };
    }
    const pasteKeyEl = document.getElementById('eadmin-paste-quick-key');
    if (pasteKeyEl) {
      pasteKeyEl.oninput = (e) => {
        st._pasteQuickKey = e.target.value;
      };
    }
    const pasteTaEl = document.getElementById('eadmin-paste-textarea');
    if (pasteTaEl) {
      pasteTaEl.oninput = (e) => {
        st.ocrRawText = e.target.value;
      };
    }
    const parsePasteBtn = document.getElementById('eadmin-btn-parse-paste');
    if (parsePasteBtn) {
      parsePasteBtn.onclick = () => {
        const raw = String(st.ocrRawText || '');
        if (!raw.trim()) {
          ctx.showToast('Vui lòng dán nội dung đề thi trước khi phân tích.', 'warning');
          return;
        }
        const count = applyParsedDocumentToDraft(ctx, st, raw, st._pasteQuickKey || '');
        if (count === 0) {
          ctx.showToast('Chưa nhận diện được câu hỏi. Hãy viết theo dạng "Question 1: ..." và A. B. C. D.', 'warning');
          return;
        }
        st.draft._sourceFileName = st.draft.title || 'Đề dán văn bản';
        st.step = 2;
        st.selectedQIdx = 0;
        st.showAllOverview = false;
        ctx.render();
        ctx.showToast(`Đã tách tự động ${count} câu hỏi!`, 'success');
      };
    }

    const manualBlankBtn = document.getElementById('eadmin-btn-manual-blank');
    if (manualBlankBtn) {
      manualBlankBtn.onclick = () => {
        if (!st.draft) st.draft = createEmptyDraft();
        st.draft.mode = 'standard';
        st.draft.passages = [];
        st.draft.questions = [createSampleQuestion(0, 10)];
        st.draft._sourceFileName = st.draft.title || 'Đề soạn thủ công';
        st.step = 2;
        st.selectedQIdx = 0;
        st.showAllOverview = false;
        ctx.render();
      };
    }

    const manualCountEl = document.getElementById('eadmin-manual-count');
    if (manualCountEl) {
      manualCountEl.oninput = (e) => {
        st._manualCount = e.target.value;
      };
    }
    const manualBatchBtn = document.getElementById('eadmin-btn-manual-batch');
    if (manualBatchBtn) {
      manualBatchBtn.onclick = () => {
        const n = Math.max(1, Math.min(100, parseInt(manualCountEl?.value || st._manualCount || '10', 10) || 10));
        if (!st.draft) st.draft = createEmptyDraft();
        const pts = round2(10 / n);
        st.draft.mode = 'standard';
        st.draft.passages = [];
        st.draft.questions = Array.from({ length: n }, (_, idx) => createSampleQuestion(idx, pts));
        st.draft._sourceFileName = st.draft.title || `Đề ${n} câu`;
        st.step = 2;
        st.selectedQIdx = 0;
        st.showAllOverview = false;
        ctx.render();
        ctx.showToast(`Đã khởi tạo ${n} câu hỏi trống.`, 'success');
      };
    }

    const openBankBtn = document.getElementById('eadmin-btn-open-qbank');
    if (openBankBtn) {
      openBankBtn.onclick = () => openQuestionBankModal(ctx, st);
    }
  }

  function bindStep2Events(ctx, st) {
    const draft = st.draft;
    if (!draft) return;

    const toggleOverviewBtn = document.getElementById('eadmin-btn-toggle-overview');
    if (toggleOverviewBtn) {
      toggleOverviewBtn.onclick = () => {
        st.showAllOverview = !st.showAllOverview;
        ctx.render();
      };
    }

    const jumpMissingBtn = document.getElementById('eadmin-btn-jump-missing');
    if (jumpMissingBtn) {
      jumpMissingBtn.onclick = () => {
        const stats = getDraftStats(draft);
        if (stats.missingIndices.length > 0) {
          st.selectedQIdx = stats.missingIndices[0];
          st.showAllOverview = false;
          ctx.render();
        }
      };
    }

    document.querySelectorAll('[data-eadmin-edit-q]').forEach((btn) => {
      btn.onclick = () => {
        const idx = parseInt(btn.getAttribute('data-eadmin-edit-q'), 10);
        if (Number.isInteger(idx)) {
          st.selectedQIdx = idx;
          st.showAllOverview = false;
          ctx.render();
        }
      };
    });

    document.querySelectorAll('[data-eadmin-overview-pick]').forEach((btn) => {
      btn.onclick = () => {
        const idx = parseInt(btn.getAttribute('data-eadmin-overview-pick'), 10);
        const letter = btn.getAttribute('data-letter');
        const target = draft.questions[idx];
        if (target && letter) {
          target.correct = letter;
          ctx.render();
        }
      };
    });

    document.querySelectorAll('[data-eadmin-pick-q]').forEach((btn) => {
      btn.onclick = () => {
        const idx = parseInt(btn.getAttribute('data-eadmin-pick-q'), 10);
        if (Number.isInteger(idx)) {
          st.selectedQIdx = idx;
          ctx.render();
        }
      };
    });

    const addQBtn = document.getElementById('eadmin-btn-add-q');
    if (addQBtn) {
      addQBtn.onclick = () => {
        const nextIdx = draft.questions.length;
        const pts = draft.questions[st.selectedQIdx]?.points ?? 0.25;
        draft.questions.push(createSampleQuestion(nextIdx, pts));
        st.selectedQIdx = nextIdx;
        ctx.render();
      };
    }

    const quickKeyTa = document.getElementById('eadmin-quick-key-input');
    if (quickKeyTa) {
      quickKeyTa.oninput = (e) => {
        st._quickKeyDraft = e.target.value;
      };
    }

    const applyQuickKeyBtn = document.getElementById('eadmin-btn-apply-quick-key');
    if (applyQuickKeyBtn) {
      applyQuickKeyBtn.onclick = () => {
        const raw = quickKeyTa ? quickKeyTa.value : st._quickKeyDraft || '';
        if (!raw.trim()) {
          ctx.showToast('Vui lòng nhập hoặc dán chuỗi đáp án trước khi áp dụng.', 'warning');
          return;
        }
        const applied = applyQuickAnswerKeyString(ctx, st, raw);
        ctx.render();
        if (applied > 0) {
          ctx.showToast(`Đã áp dụng đáp án cho ${applied} câu hỏi!`, 'success');
        } else {
          ctx.showToast('Chưa khớp được đáp án nào. Kiểm tra lại định dạng (VD: 1B 2A 3C...).', 'warning');
        }
      };
    }

    const editPassageBtn = document.getElementById('eadmin-btn-edit-passage');
    if (editPassageBtn) {
      editPassageBtn.onclick = () => {
        const q = draft.questions[st.selectedQIdx];
        const p = q?.passageId ? (draft.passages || []).find((item) => item.id === q.passageId) : null;
        openPassageModal(ctx, st, p);
      };
    }
    const linkPassageBtn = document.getElementById('eadmin-btn-link-passage');
    if (linkPassageBtn) {
      linkPassageBtn.onclick = () => openPassageModal(ctx, st, null);
    }

    const toolPassageBtn = document.getElementById('eadmin-tool-passage');
    if (toolPassageBtn) {
      toolPassageBtn.onclick = () => openPassageModal(ctx, st, null);
    }
    const toolOrderingBtn = document.getElementById('eadmin-tool-ordering');
    if (toolOrderingBtn) {
      toolOrderingBtn.onclick = () => openOrderingGeneratorModal(ctx, st);
    }
    const toolTfBatchBtn = document.getElementById('eadmin-tool-tf-batch');
    if (toolTfBatchBtn) {
      toolTfBatchBtn.onclick = () => openTrueFalseBatchModal(ctx, st);
    }
    const toolFillBatchBtn = document.getElementById('eadmin-tool-fill-batch');
    if (toolFillBatchBtn) {
      toolFillBatchBtn.onclick = () => openFillBatchModal(ctx, st);
    }

    const q = draft.questions[st.selectedQIdx];
    if (q) {
      const qTypeSel = document.getElementById('eadmin-q-type');
      if (qTypeSel) {
        qTypeSel.onchange = (e) => {
          const nextType = e.target.value;
          q.type = nextType;
          if (nextType === 'tf_group') {
            const parser = global.MS_MAI_PARSER;
            const extracted =
              parser && typeof parser.extractTfGroupFromLines === 'function'
                ? parser.extractTfGroupFromLines(String(q.question || '').split('\n'))
                : null;
            if (extracted && Array.isArray(extracted.statements) && extracted.statements.length >= 2) {
              q.question = extracted.stem || q.question;
              q.statements = normalizeTfGroupStatements(extracted.statements);
            } else if (!Array.isArray(q.statements) || q.statements.length < 2) {
              if (Array.isArray(q.options) && q.options.length >= 2) {
                q.statements = q.options.slice(0, 6).map((opt, idx) => ({
                  key: SUB_KEYS[idx] || 'a',
                  text: stripOptionPrefix(opt, idx),
                  correct: '',
                }));
              } else {
                q.statements = normalizeTfGroupStatements([]);
              }
            } else {
              q.statements = normalizeTfGroupStatements(q.statements);
            }
            q.options = [];
            q.correct = '';
            q.acceptedAnswers = [];
          } else if (nextType === 'tf') {
            q.statements = [];
            q.options = ['A. Đúng', 'B. Sai'];
            if (!['A', 'B'].includes(String(q.correct || '').toUpperCase())) q.correct = '';
          } else if (nextType === 'fill') {
            q.statements = [];
            q.options = [];
            if (!Array.isArray(q.acceptedAnswers) || q.acceptedAnswers.length === 0) {
              q.acceptedAnswers = q.correct && !/^[A-F]$/i.test(q.correct) ? [q.correct] : [];
              q.correct = q.acceptedAnswers[0] || '';
            }
          } else {
            q.statements = [];
            if (!Array.isArray(q.options) || q.options.length < 2) {
              q.options = ['A. ', 'B. ', 'C. ', 'D. '];
            }
          }
          ctx.render();
        };
      }

      const qPointsEl = document.getElementById('eadmin-q-points');
      if (qPointsEl) {
        qPointsEl.oninput = (e) => {
          const v = Number(e.target.value);
          if (Number.isFinite(v) && v >= 0) q.points = round2(v);
        };
      }

      const dupQBtn = document.getElementById('eadmin-btn-dup-q');
      if (dupQBtn) {
        dupQBtn.onclick = () => {
          const clone = normalizeQuestionItem(JSON.parse(JSON.stringify(q)), st.selectedQIdx + 1, q.points);
          draft.questions.splice(st.selectedQIdx + 1, 0, clone);
          draft.questions.forEach((item, i) => {
            item.id = i + 1;
          });
          st.selectedQIdx += 1;
          ctx.render();
          ctx.showToast('Đã nhân bản câu hỏi.', 'info');
        };
      }

      const delQBtn = document.getElementById('eadmin-btn-del-q');
      if (delQBtn) {
        delQBtn.onclick = () => {
          if (draft.questions.length <= 1) {
            ctx.showToast('Đề thi cần giữ lại ít nhất 1 câu hỏi.', 'warning');
            return;
          }
          draft.questions.splice(st.selectedQIdx, 1);
          draft.questions.forEach((item, i) => {
            item.id = i + 1;
          });
          st.selectedQIdx = Math.max(0, Math.min(st.selectedQIdx, draft.questions.length - 1));
          ctx.render();
          ctx.showToast('Đã xóa câu hỏi.', 'info');
        };
      }

      const handleSplitStuckOptions = () => {
        const parser = global.MS_MAI_PARSER;
        if (!parser || typeof parser.splitStuckInlineOptionsFromStem !== 'function') {
          ctx.showToast('Chức năng tách phương án tự động chưa sẵn sàng.', 'error');
          return;
        }
        const res = parser.splitStuckInlineOptionsFromStem(String(q.question || ''));
        if (!res || !Array.isArray(res.options) || res.options.length < 2) {
          ctx.showToast('Không phát hiện cụm phương án A. B. C. D. nằm trong nội dung câu hỏi.', 'warning');
          return;
        }
        q.type = 'mcq';
        q.question = String(res.question || '').trim();
        q.options = res.options.slice(0, 6).map((opt, idx) => {
          const letter = LETTERS[idx] || String(idx + 1);
          const body = stripOptionPrefix(opt, idx);
          return `${letter}. ${body}`;
        });
        q.acceptedAnswers = [];
        const detected = String(res.detectedCorrect || res.correct || '').trim().toUpperCase();
        if (detected && LETTERS.includes(detected)) {
          q.correct = detected;
        } else if (!LETTERS.includes(String(q.correct || '').trim().toUpperCase())) {
          q.correct = '';
        }
        ctx.render();
        const nextStemEl = document.getElementById('eadmin-q-stem');
        if (nextStemEl) nextStemEl.focus();
        ctx.showToast(`Đã tách ${q.options.length} phương án từ nội dung câu!`, 'success');
      };

      const qStemEl = document.getElementById('eadmin-q-stem');
      if (qStemEl) {
        const markStemCursorReady = () => {
          qStemEl.dataset.cursorReady = '1';
        };
        qStemEl.onfocus = markStemCursorReady;
        qStemEl.onclick = markStemCursorReady;
        qStemEl.onkeyup = markStemCursorReady;
        qStemEl.oninput = (e) => {
          qStemEl.dataset.cursorReady = '1';
          q.question = e.target.value;
          qStemEl.rows = q.question.includes('\n') ? 6 : 3;
          const mediaPillsEl = document.querySelector('.eadmin-media-pills');
          if (mediaPillsEl && String(q.type || 'mcq').toLowerCase() !== 'fill') {
            const existingSplit = document.getElementById('eadmin-btn-split-stuck-opts');
            const shouldShow = hasStuckInlineOptions(q.question);
            if (shouldShow && !existingSplit) {
              const btn = document.createElement('button');
              btn.type = 'button';
              btn.id = 'eadmin-btn-split-stuck-opts';
              btn.className = 'eadmin-media-pill';
              btn.textContent = 'Tách phương án A/B/C/D trong câu';
              btn.onclick = handleSplitStuckOptions;
              mediaPillsEl.appendChild(btn);
            } else if (!shouldShow && existingSplit) {
              existingSplit.remove();
            }
          }
        };
      }

      const splitStuckBtn = document.getElementById('eadmin-btn-split-stuck-opts');
      if (splitStuckBtn) {
        splitStuckBtn.onclick = handleSplitStuckOptions;
      }

      const insertBlankBtn = document.getElementById('eadmin-btn-insert-blank');
      if (insertBlankBtn) {
        insertBlankBtn.onclick = () => {
          const stemEl = document.getElementById('eadmin-q-stem');
          const blank = '________';
          if (!stemEl) {
            q.question = `${String(q.question || '')}${q.question ? ' ' : ''}${blank}`;
            ctx.render();
            return;
          }
          const val = String(stemEl.value || '');
          const cursorReady = stemEl.dataset.cursorReady === '1';
          let start = typeof stemEl.selectionStart === 'number' ? stemEl.selectionStart : val.length;
          let end = typeof stemEl.selectionEnd === 'number' ? stemEl.selectionEnd : start;
          let insertText = blank;
          if (!cursorReady && val.length > 0 && start === 0 && end === 0) {
            start = val.length;
            end = val.length;
            insertText = (val.endsWith(' ') || val.endsWith('\n') ? '' : ' ') + blank;
          }
          const nextVal = `${val.slice(0, start)}${insertText}${val.slice(end)}`;
          stemEl.value = nextVal;
          stemEl.dataset.cursorReady = '1';
          q.question = nextVal;
          stemEl.rows = nextVal.includes('\n') ? 6 : 3;
          stemEl.focus();
          const caret = start + insertText.length;
          try {
            stemEl.setSelectionRange(caret, caret);
          } catch (_) {}
        };
      }

      const formatOrderingBtn = document.getElementById('eadmin-btn-format-ordering');
      if (formatOrderingBtn) {
        formatOrderingBtn.onclick = () => {
          const parser = global.MS_MAI_PARSER;
          if (!parser || typeof parser.formatOrderingQuestion !== 'function') {
            ctx.showToast('Chức năng định dạng câu sắp xếp chưa sẵn sàng.', 'error');
            return;
          }
          const rawStem = String(q.question || '').trim();
          if (!rawStem) {
            ctx.showToast('Vui lòng nhập nội dung câu sắp xếp trước khi định dạng.', 'warning');
            return;
          }
          const emptyOpts = areOptionsEmptyPlaceholders(q.options);
          const hasInlineOrLineAf = /(?:^|[\s\n])[a-f][.)]\s+/i.test(rawStem);
          const stemWithCiteBreak = rawStem.replace(/\s+(\[(?:Adapted|Source|Nguồn)[^\]]*\]_?)$/i, '\n$1');
          const preparedStem = hasInlineOrLineAf ? stemWithCiteBreak : prepareOrderingRawText(stemWithCiteBreak, '');
          const corrIdx = LETTERS.indexOf(String(q.correct || '').toUpperCase());
          const currentSeq =
            !emptyOpts && corrIdx >= 0 && q.options?.[corrIdx]
              ? stripOptionPrefix(q.options[corrIdx], corrIdx)
              : '';
          const res = parser.formatOrderingQuestion(preparedStem, currentSeq);
          if (!res || !String(res.stem || '').trim()) {
            ctx.showToast('Không thể định dạng câu sắp xếp từ nội dung hiện tại.', 'warning');
            return;
          }
          const nextStem = String(res.stem).trim();
          if (!hasInlineOrLineAf && nextStem.split('\n').filter(Boolean).length < 2) {
            ctx.showToast('Chưa thấy các dòng a. b. c. d. để định dạng sắp xếp.', 'warning');
            return;
          }
          q.question = nextStem;
          if (emptyOpts && Array.isArray(res.options) && res.options.length >= 2) {
            q.options = res.options.slice(0, 6);
            if (res.correct && LETTERS.includes(String(res.correct).toUpperCase())) {
              q.correct = String(res.correct).toUpperCase();
            }
          }
          ctx.render();
          const nextStemEl = document.getElementById('eadmin-q-stem');
          if (nextStemEl) nextStemEl.focus();
          ctx.showToast(
            emptyOpts
              ? 'Đã chuẩn hóa câu sắp xếp & tạo 4 phương án A–D!'
              : 'Đã chuẩn hóa các dòng a. b. c. d. cho câu sắp xếp!',
            'success'
          );
        };
      }

      const toggleTfLangBtn = document.getElementById('eadmin-btn-toggle-tf-lang');
      if (toggleTfLangBtn) {
        toggleTfLangBtn.onclick = () => {
          const firstOpt = stripOptionPrefix(q.options?.[0] || '', 0).toLowerCase();
          const isCurrentlyEn = firstOpt === 'true' || firstOpt === 't';
          q.options = isCurrentlyEn ? ['A. Đúng', 'B. Sai'] : ['A. True', 'B. False'];
          ctx.render();
          ctx.showToast(
            isCurrentlyEn ? 'Đã đổi nhãn sang Đúng / Sai.' : 'Đã đổi nhãn sang True / False.',
            'info'
          );
        };
      }

      const qImgBtn = document.getElementById('eadmin-btn-q-img');
      const qImgInput = document.getElementById('eadmin-q-img-input');
      if (qImgBtn && qImgInput) {
        qImgBtn.onclick = () => qImgInput.click();
        qImgInput.onchange = async (e) => {
          const file = e.target.files?.[0];
          if (!file) return;
          qImgBtn.disabled = true;
          try {
            const up = await ctx.uploadFileToServer(file);
            q.imageUrl = up.url;
            ctx.render();
            ctx.showToast('Đã chèn ảnh vào câu hỏi.', 'success');
          } catch (err) {
            qImgBtn.disabled = false;
            ctx.showToast(err?.message || 'Lỗi tải ảnh.', 'error');
          }
          e.target.value = '';
        };
      }

      const clearQImgBtn = document.getElementById('eadmin-btn-clear-q-img');
      if (clearQImgBtn) {
        clearQImgBtn.onclick = () => {
          q.imageUrl = '';
          ctx.render();
        };
      }

      const qAudioBtn = document.getElementById('eadmin-btn-q-audio');
      const qAudioInput = document.getElementById('eadmin-q-audio-input');
      if (qAudioBtn && qAudioInput) {
        qAudioBtn.onclick = () => qAudioInput.click();
        qAudioInput.onchange = async (e) => {
          const file = e.target.files?.[0];
          if (!file) return;
          qAudioBtn.disabled = true;
          try {
            const up = await ctx.uploadFileToServer(file);
            q.audioUrl = up.url;
            ctx.render();
            ctx.showToast('Đã thêm audio vào câu hỏi.', 'success');
          } catch (err) {
            qAudioBtn.disabled = false;
            ctx.showToast(err?.message || 'Lỗi tải audio.', 'error');
          }
          e.target.value = '';
        };
      }

      const clearQAudioBtn = document.getElementById('eadmin-btn-clear-q-audio');
      if (clearQAudioBtn) {
        clearQAudioBtn.onclick = () => {
          q.audioUrl = '';
          ctx.render();
        };
      }

      const addTfgBtn = document.getElementById('eadmin-btn-add-tfg');
      if (addTfgBtn) {
        addTfgBtn.onclick = () => {
          q.statements = normalizeTfGroupStatements(q.statements);
          if (q.statements.length >= 6) return;
          const nextIdx = q.statements.length;
          q.statements.push({ key: SUB_KEYS[nextIdx] || 'f', text: '', correct: '' });
          ctx.render();
        };
      }

      const splitTfgBtn = document.getElementById('eadmin-btn-split-tfg');
      if (splitTfgBtn) {
        splitTfgBtn.onclick = () => {
          const parser = global.MS_MAI_PARSER;
          if (!parser || typeof parser.extractTfGroupFromLines !== 'function') {
            ctx.showToast('Chức năng tách ý chưa sẵn sàng.', 'error');
            return;
          }
          const extracted = parser.extractTfGroupFromLines(String(q.question || '').split('\n'));
          if (!extracted || !Array.isArray(extracted.statements) || extracted.statements.length < 2) {
            ctx.showToast('Chưa thấy các dòng ý a) b) c) d) trong nội dung câu hỏi.', 'warning');
            return;
          }
          q.type = 'tf_group';
          q.question = extracted.stem || 'Chọn Đúng hoặc Sai cho mỗi ý sau:';
          q.statements = normalizeTfGroupStatements(extracted.statements);
          q.options = [];
          q.correct = '';
          q.acceptedAnswers = [];
          ctx.render();
          ctx.showToast(`Đã tách ${q.statements.length} ý Đúng / Sai từ nội dung câu!`, 'success');
        };
      }

      document.querySelectorAll('[data-eadmin-tfg-text]').forEach((inputEl) => {
        inputEl.oninput = (e) => {
          const sIdx = parseInt(inputEl.getAttribute('data-eadmin-tfg-text'), 10);
          if (!Array.isArray(q.statements) || Number.isNaN(sIdx) || !q.statements[sIdx]) return;
          q.statements[sIdx].text = e.target.value;
        };
      });

      document.querySelectorAll('[data-eadmin-tfg-set]').forEach((btn) => {
        btn.onclick = (e) => {
          e.stopPropagation();
          const sIdx = parseInt(btn.getAttribute('data-eadmin-tfg-set'), 10);
          const val = btn.getAttribute('data-eadmin-tfg-val');
          if (!Array.isArray(q.statements) || Number.isNaN(sIdx) || !q.statements[sIdx]) return;
          if (val !== 'TRUE' && val !== 'FALSE') return;
          q.statements[sIdx].correct = val;
          ctx.render();
        };
      });

      document.querySelectorAll('[data-eadmin-tfg-del]').forEach((btn) => {
        btn.onclick = (e) => {
          e.stopPropagation();
          const sIdx = parseInt(btn.getAttribute('data-eadmin-tfg-del'), 10);
          if (!Array.isArray(q.statements) || q.statements.length <= 2 || Number.isNaN(sIdx)) return;
          q.statements.splice(sIdx, 1);
          q.statements = normalizeTfGroupStatements(q.statements);
          ctx.render();
        };
      });

      const addOptBtn = document.getElementById('eadmin-btn-add-opt');
      if (addOptBtn) {
        addOptBtn.onclick = () => {
          if (!Array.isArray(q.options)) q.options = [];
          if (q.options.length >= 6) return;
          const letter = LETTERS[q.options.length] || 'F';
          q.options.push(`${letter}. `);
          ctx.render();
        };
      }

      document.querySelectorAll('[data-eadmin-set-correct]').forEach((btn) => {
        btn.onclick = (e) => {
          if (e.target.tagName === 'INPUT') return;
          e.stopPropagation();
          q.correct = btn.getAttribute('data-eadmin-set-correct') || '';
          ctx.render();
        };
      });

      document.querySelectorAll('[data-eadmin-opt-idx]').forEach((inputEl) => {
        inputEl.oninput = (e) => {
          const oIdx = parseInt(inputEl.getAttribute('data-eadmin-opt-idx'), 10);
          const letter = LETTERS[oIdx] || 'A';
          q.options[oIdx] = formatOptionWithPrefix(letter, e.target.value, draft.mode === 'pdf_sheet');
        };
      });

      document.querySelectorAll('[data-eadmin-del-opt]').forEach((btn) => {
        btn.onclick = (e) => {
          e.stopPropagation();
          const oIdx = parseInt(btn.getAttribute('data-eadmin-del-opt'), 10);
          if (!Array.isArray(q.options) || q.options.length <= 2) return;
          q.options.splice(oIdx, 1);
          q.options = q.options.map((text, idx) =>
            formatOptionWithPrefix(LETTERS[idx] || 'A', stripOptionPrefix(text, idx), draft.mode === 'pdf_sheet')
          );
          const curIdx = LETTERS.indexOf(String(q.correct || '').toUpperCase());
          if (curIdx === oIdx) q.correct = '';
          else if (curIdx > oIdx) q.correct = LETTERS[curIdx - 1] || '';
          ctx.render();
        };
      });

      const fillAnsEl = document.getElementById('eadmin-fill-answers');
      if (fillAnsEl) {
        fillAnsEl.oninput = (e) => {
          const parts = String(e.target.value || '')
            .split('|')
            .map((s) => s.trim())
            .filter(Boolean);
          q.acceptedAnswers = parts;
          q.correct = parts[0] || '';
          const activeDot = document.querySelector(`.eadmin-qdot[data-eadmin-pick-q="${st.selectedQIdx}"]`);
          if (activeDot) {
            activeDot.classList.toggle('is-answered', parts.length > 0);
            activeDot.classList.toggle('is-missing', parts.length === 0);
          }
        };
      }

      const qExplainEl = document.getElementById('eadmin-q-explain');
      if (qExplainEl) {
        qExplainEl.oninput = (e) => {
          q.explanation = e.target.value;
        };
      }
    }

    const prevQBtn = document.getElementById('eadmin-btn-prev-q');
    if (prevQBtn) {
      prevQBtn.onclick = () => {
        if (st.selectedQIdx > 0) {
          st.selectedQIdx -= 1;
          ctx.render();
        }
      };
    }
    const nextQBtn = document.getElementById('eadmin-btn-next-q');
    if (nextQBtn) {
      nextQBtn.onclick = () => {
        if (st.selectedQIdx < draft.questions.length - 1) {
          st.selectedQIdx += 1;
          ctx.render();
        }
      };
    }

    const step2BackBtn = document.getElementById('eadmin-btn-step2-back');
    if (step2BackBtn) {
      step2BackBtn.onclick = () => {
        st.step = 1;
        ctx.render();
      };
    }
    const step2NextBtn = document.getElementById('eadmin-btn-step2-next');
    if (step2NextBtn) {
      step2NextBtn.onclick = () => {
        st.step = 3;
        ctx.render();
      };
    }
  }

  function bindStep3Events(ctx, st) {
    const draft = st.draft;
    if (!draft) return;

    document.querySelectorAll('[data-eadmin-sgroup]').forEach((btn) => {
      btn.onclick = () => {
        st.settingsGroup = btn.getAttribute('data-eadmin-sgroup') || 'general';
        ctx.render();
      };
    });

    const titleEl = document.getElementById('eadmin-s-title');
    if (titleEl) {
      titleEl.oninput = (e) => {
        draft.title = e.target.value;
      };
    }
    const gradeEl = document.getElementById('eadmin-s-grade');
    if (gradeEl) {
      gradeEl.onchange = (e) => {
        draft.grade = e.target.value;
      };
    }
    const subjectEl = document.getElementById('eadmin-s-subject');
    if (subjectEl) {
      subjectEl.oninput = (e) => {
        draft.subject = e.target.value;
      };
    }
    const descEl = document.getElementById('eadmin-s-desc');
    if (descEl) {
      descEl.oninput = (e) => {
        draft.description = e.target.value;
      };
    }
    const audioUrlEl = document.getElementById('eadmin-s-audio-url');
    if (audioUrlEl) {
      audioUrlEl.oninput = (e) => {
        draft.audioUrl = e.target.value;
      };
    }
    const examAudioBtn = document.getElementById('eadmin-btn-exam-audio');
    const examAudioInput = document.getElementById('eadmin-exam-audio-input');
    if (examAudioBtn && examAudioInput) {
      examAudioBtn.onclick = () => examAudioInput.click();
      examAudioInput.onchange = async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        examAudioBtn.disabled = true;
        examAudioBtn.textContent = 'Đang tải...';
        try {
          const up = await ctx.uploadFileToServer(file);
          draft.audioUrl = up.url;
          ctx.render();
          ctx.showToast('Đã tải file nghe cho đề thi!', 'success');
        } catch (err) {
          examAudioBtn.disabled = false;
          examAudioBtn.textContent = 'Tải file nghe';
          ctx.showToast(err?.message || 'Lỗi tải file nghe.', 'error');
        }
        e.target.value = '';
      };
    }
    const clearExamAudioBtn = document.getElementById('eadmin-btn-clear-exam-audio');
    if (clearExamAudioBtn) {
      clearExamAudioBtn.onclick = () => {
        draft.audioUrl = '';
        ctx.render();
      };
    }

    const existingExam = getExistingExamForDraft(ctx, st);
    const hasSubs = existingExam ? getExamSubmissionCount(ctx, existingExam.id) > 0 : false;

    const durEl = document.getElementById('eadmin-s-duration');
    if (durEl) {
      durEl.oninput = (e) => {
        const val = parseInt(e.target.value || '0', 10);
        if (!Number.isNaN(val) && val >= 0) draft.durationMinutes = val;
      };
      durEl.onchange = () => {
        if (hasSubs && existingExam && Number(existingExam.durationMinutes || 0) > 0) {
          if (draft.durationMinutes < existingExam.durationMinutes) {
            draft.durationMinutes = existingExam.durationMinutes;
            durEl.value = String(existingExam.durationMinutes);
            ctx.showToast('Đề đã có học sinh làm bài, không được rút ngắn thời gian làm bài.', 'warning');
          }
        }
      };
    }
    const openAtEl = document.getElementById('eadmin-s-open-at');
    if (openAtEl) {
      openAtEl.onchange = (e) => {
        draft.openAt = e.target.value;
      };
    }
    const closeAtEl = document.getElementById('eadmin-s-close-at');
    if (closeAtEl) {
      closeAtEl.onchange = (e) => {
        const nextVal = e.target.value;
        if (hasSubs && existingExam?.closeAt) {
          const prevMs = parseLocalDateTimeMs(existingExam.closeAt);
          const nextMs = parseLocalDateTimeMs(nextVal);
          if (prevMs !== null && nextMs !== null && nextMs < prevMs) {
            closeAtEl.value = existingExam.closeAt;
            draft.closeAt = existingExam.closeAt;
            ctx.showToast('Đề đã có bài nộp, không được kéo hạn nộp sớm hơn trước.', 'warning');
            return;
          }
        }
        draft.closeAt = nextVal;
      };
    }

    document.querySelectorAll('[data-eadmin-access-mode]').forEach((btn) => {
      btn.onclick = () => {
        draft.accessMode = btn.getAttribute('data-eadmin-access-mode') || 'all';
        syncDraftTargetClassField(draft);
        ctx.render();
      };
    });

    document.querySelectorAll('[data-eadmin-pick-class]').forEach((btn) => {
      btn.onclick = () => {
        const cls = btn.getAttribute('data-eadmin-pick-class');
        if (!cls) return;
        const list = Array.isArray(draft.targetClasses) ? draft.targetClasses : [];
        const existingIdx = list.findIndex((c) => c.toUpperCase() === cls.toUpperCase());
        if (existingIdx >= 0) list.splice(existingIdx, 1);
        else list.push(cls);
        draft.targetClasses = list;
        syncDraftTargetClassField(draft);
        ctx.render();
      };
    });

    const bindStuCheckboxes = () => {
      document.querySelectorAll('[data-eadmin-pick-stu]').forEach((cb) => {
        cb.onchange = () => {
          const code = cb.getAttribute('data-eadmin-pick-stu');
          if (!code) return;
          const list = Array.isArray(draft.allowedStudentCodes) ? draft.allowedStudentCodes : [];
          const idx = list.findIndex((c) => c.toUpperCase() === code.toUpperCase());
          if (cb.checked && idx < 0) list.push(code);
          else if (!cb.checked && idx >= 0) list.splice(idx, 1);
          draft.allowedStudentCodes = list;
          syncDraftTargetClassField(draft);
          const callout = document.querySelector('.eadmin-stu-picker-wrap .eadmin-callout-warn');
          if (callout) {
            callout.innerHTML = `Đã chọn <strong>${list.length} học sinh</strong> được phép làm đề thi này.`;
          }
        };
      });
    };

    const stuSearchEl = document.getElementById('eadmin-stu-pick-search');
    if (stuSearchEl) {
      stuSearchEl.oninput = (e) => {
        st._stuPickSearch = e.target.value;
        const listWrap = document.querySelector('.eadmin-student-picker');
        if (!listWrap) return;
        const qLower = String(st._stuPickSearch || '').trim().toLowerCase();
        const allStudents = Array.isArray(ctx.appState?.data?.students) ? ctx.appState.data.students : [];
        const selected = Array.isArray(draft.allowedStudentCodes) ? draft.allowedStudentCodes : [];
        const filtered = allStudents.filter(
          (s) => !qLower || `${s.name || ''} ${s.code || ''} ${s.className || ''}`.toLowerCase().includes(qLower)
        );
        listWrap.innerHTML =
          filtered.length === 0
            ? `<p class="eadmin-field-hint">Không có học sinh nào khớp từ khóa.</p>`
            : filtered
                .slice(0, 60)
                .map((s) => {
                  const checked = selected.some((c) => c.toUpperCase() === String(s.code || '').toUpperCase());
                  return `
                    <label class="eadmin-student-check-row">
                      <span class="flex items-center gap-2.5 min-w-0">
                        <input type="checkbox" data-eadmin-pick-stu="${esc(ctx, s.code)}" ${checked ? 'checked' : ''} />
                        <span class="truncate"><strong>${esc(ctx, s.name)}</strong> · ${esc(ctx, s.code)}</span>
                      </span>
                      <span class="text-xs shrink-0" style="color:var(--eadmin-muted)">${esc(ctx, s.className || '')}</span>
                    </label>
                  `;
                })
                .join('');
        bindStuCheckboxes();
      };
    }
    bindStuCheckboxes();

    const swLabLogout = document.getElementById('eadmin-sw-lab-logout');
    if (swLabLogout) {
      swLabLogout.onclick = () => {
        draft.computerLabAutoLogout = !draft.computerLabAutoLogout;
        ctx.render();
      };
    }

    const maxAttemptsEl = document.getElementById('eadmin-s-max-attempts');
    if (maxAttemptsEl) {
      maxAttemptsEl.oninput = (e) => {
        const v = parseInt(e.target.value || '0', 10);
        draft.maxAttempts = Number.isNaN(v) || v < 0 ? 0 : v;
      };
    }
    const passwordEl = document.getElementById('eadmin-s-password');
    if (passwordEl) {
      passwordEl.oninput = (e) => {
        draft.password = e.target.value;
      };
    }
    document.querySelectorAll('input[name="eadmin-proctor"]').forEach((r) => {
      r.onchange = () => {
        if (r.checked) {
          draft.proctorMode = r.value === 'fullscreen' ? 'fullscreen' : 'off';
          ctx.render();
        }
      };
    });

    const toggleFlag = (id, key) => {
      const btn = document.getElementById(id);
      if (!btn) return;
      btn.onclick = () => {
        draft[key] = !draft[key];
        ctx.render();
      };
    };
    toggleFlag('eadmin-sw-verify', 'requireStudentVerify');
    toggleFlag('eadmin-sw-app-only', 'appOnly');
    toggleFlag('eadmin-sw-shuffle', 'shuffleQuestions');
    toggleFlag('eadmin-sw-hide-groups', 'hideGroupTitles');
    toggleFlag('eadmin-sw-explain', 'showExplanations');
    toggleFlag('eadmin-sw-leaderboard', 'showLeaderboard');
    toggleFlag('eadmin-sw-sync-course', 'autoSyncCourseProgress');

    document.querySelectorAll('input[name="eadmin-reveal-score"]').forEach((r) => {
      r.onchange = () => {
        if (r.checked) {
          draft.revealScoreMode = r.value;
          ctx.render();
        }
      };
    });
    document.querySelectorAll('input[name="eadmin-reveal-answers"]').forEach((r) => {
      r.onchange = () => {
        if (r.checked) {
          draft.revealAnswersMode = r.value;
          draft.revealAnswers = r.value === 'immediate';
          ctx.render();
        }
      };
    });

    const scorePolEl = document.getElementById('eadmin-s-score-policy');
    if (scorePolEl) {
      scorePolEl.onchange = (e) => {
        draft.scorePolicy = e.target.value || 'highest';
      };
    }

    const step3Back = document.getElementById('eadmin-btn-step3-back');
    if (step3Back) {
      step3Back.onclick = () => {
        st.step = 2;
        ctx.render();
      };
    }
    const saveDraftBtn = document.getElementById('eadmin-btn-save-draft');
    if (saveDraftBtn) {
      saveDraftBtn.onclick = () => saveDraftToServer(ctx, st, 'draft', 'Đã lưu bản nháp đề thi.', false);
    }
    const step3Next = document.getElementById('eadmin-btn-step3-next');
    if (step3Next) {
      step3Next.onclick = async () => {
        if (!String(draft.title || '').trim()) {
          draft.title = draft._sourceFileName || 'Đề kiểm tra Tiếng Anh mới';
        }
        commitDraftToStateList(ctx, st, getExamStatus(draft));
        await ctx.saveState(true);
        st.step = 4;
        if (typeof ctx.persistSession === 'function') ctx.persistSession();
        ctx.render();
      };
    }
  }

  function bindStep4Events(ctx, st) {
    const draft = st.draft;
    if (!draft) return;
    const shareUrl = getShareUrl(draft.id);

    const editSettingsBtn = document.getElementById('eadmin-btn-edit-settings');
    if (editSettingsBtn) {
      editSettingsBtn.onclick = () => {
        st.step = 3;
        ctx.render();
      };
    }

    const copyBtn = document.getElementById('eadmin-btn-copy-link');
    const copyIconBtn = document.getElementById('eadmin-btn-copy-icon');
    const shareInput = document.getElementById('eadmin-share-url-input');
    if (copyBtn) copyBtn.onclick = () => copyTextToClipboard(ctx, shareUrl);
    if (copyIconBtn) copyIconBtn.onclick = () => copyTextToClipboard(ctx, shareUrl);
    if (shareInput) shareInput.onclick = () => shareInput.select();

    const dlQrBtn = document.getElementById('eadmin-btn-dl-qr');
    if (dlQrBtn) {
      dlQrBtn.onclick = async () => {
        if (!global.MS_MAI_EXAM_IO?.downloadQrCodePng) {
          ctx.showToast('Chức năng tải mã QR chưa sẵn sàng.', 'error');
          return;
        }
        try {
          const slug =
            String(draft.title || 'de-thi')
              .toLowerCase()
              .replace(/[^a-z0-9]+/gi, '-')
              .replace(/^-+|-+$/g, '')
              .slice(0, 32) || 'de-thi';
          await global.MS_MAI_EXAM_IO.downloadQrCodePng(shareUrl, `qr-${slug}.png`, 512);
          ctx.showToast('Đã tải ảnh mã QR!', 'success');
        } catch (err) {
          ctx.showToast(err?.message || 'Không thể tải ảnh mã QR.', 'error');
        }
      };
    }

    const sendRemindBtn = document.getElementById('eadmin-btn-send-remind');
    if (sendRemindBtn) {
      sendRemindBtn.onclick = async () => {
        if (st._isReminding) return;
        st._isReminding = true;
        ctx.render();
        try {
          const committed = commitDraftToStateList(ctx, st, getExamStatus(draft));
          await ctx.saveState(true);
          const targetClass =
            committed.accessMode === 'class'
              ? (committed.targetClasses || []).join(', ')
              : committed.accessMode === 'all'
              ? 'Tất cả lớp'
              : '';
          const studentCodes =
            committed.accessMode === 'students' ? committed.allowedStudentCodes || [] : [];
          const message = `Cô Mai đã giao đề thi "${committed.title}" (${committed.questions.length} câu, ${
            committed.durationMinutes > 0 ? `${committed.durationMinutes} phút` : 'không giới hạn giờ'
          }). Các em mở mục Đề thi để làm bài nhé!`;

          const res = await apiPostJson(ctx, '/api/exam/remind', {
            examId: committed.id,
            targetClass,
            studentCodes,
            message,
          });
          if (!res || !res.ok) {
            ctx.showToast(res?.error || 'Không thể gửi thông báo lúc này.', 'error');
          } else {
            if (ctx.appState.data) {
              if (Array.isArray(res.examReminders)) {
                ctx.appState.data.examReminders = res.examReminders;
              } else {
                ctx.appState.data.examReminders = Array.isArray(ctx.appState.data.examReminders)
                  ? ctx.appState.data.examReminders
                  : [];
                if (res.reminder) ctx.appState.data.examReminders.unshift(res.reminder);
              }
            }
            ctx.showToast(`Đã gửi thông báo đề thi tới ${formatExamTargetSummary(ctx, committed)}!`, 'success');
          }
        } catch (err) {
          ctx.showToast(err?.message || 'Lỗi gửi thông báo.', 'error');
        } finally {
          st._isReminding = false;
          ctx.render();
        }
      };
    }

    const previewBtn = document.getElementById('eadmin-btn-preview-student');
    if (previewBtn) {
      previewBtn.onclick = async () => {
        const committed = commitDraftToStateList(ctx, st, getExamStatus(draft));
        await ctx.saveState(true);
        if (typeof ctx.openExamLobby === 'function') {
          ctx.openExamLobby(committed.id, 'info');
        } else if (typeof ctx.startExam === 'function') {
          ctx.startExam(committed.id);
        }
      };
    }

    const courseSel = document.getElementById('eadmin-course-unit-select');
    if (courseSel) {
      courseSel.onchange = (e) => {
        st._selectedCourseUnit = e.target.value;
      };
    }

    const addToCourseBtn = document.getElementById('eadmin-btn-add-to-course');
    if (addToCourseBtn) {
      addToCourseBtn.onclick = async () => {
        const val = courseSel?.value || st._selectedCourseUnit || '';
        const [courseId, unitId] = val.split(':::');
        const courses = ctx.appState?.data?.courses || [];
        const course = courses.find((c) => c.id === courseId);
        if (!course) {
          ctx.showToast('Vui lòng chọn khóa học hợp lệ.', 'warning');
          return;
        }
        const committed = commitDraftToStateList(ctx, st, getExamStatus(draft));
        if (!Array.isArray(course.units)) course.units = [];
        let unit = unitId === '__new_unit__' ? null : course.units.find((u) => u.id === unitId);
        if (!unit) {
          unit = {
            id: `unit-${Date.now()}`,
            title: 'UNIT 1',
            visible: true,
            items: [],
          };
          course.units.push(unit);
        }
        if (!Array.isArray(unit.items)) unit.items = [];

        const alreadyExists = unit.items.some((it) => it.type === 'exam' && it.examId === committed.id);
        if (alreadyExists) {
          ctx.showToast(`Đề "${committed.title}" đã nằm trong ${course.title} · ${unit.title}.`, 'info');
          return;
        }

        unit.items.push({
          id: `item-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
          type: 'exam',
          title: committed.title,
          duration: committed.durationMinutes > 0 ? `${committed.durationMinutes} phút` : 'Không giới hạn',
          questionCount: committed.questions.length,
          examId: committed.id,
          dueDate: committed.closeAt || '',
          maxAttempts: committed.maxAttempts || 0,
          required: true,
          visible: true,
          url: '',
          rawContent: committed.description || '',
          content: '',
          attachment: null,
        });

        const flattened = [];
        course.units.forEach((u) => {
          if (u.visible === false) return;
          (u.items || []).forEach((it) => {
            if (it.visible === false) return;
            flattened.push({
              id: it.id,
              title: it.title,
              duration: it.duration || '15 phút',
              rawContent: it.rawContent || '',
              content: it.content || '',
              attachment: it.attachment || null,
              type: it.type,
              examId: it.examId || '',
              url: it.url || '',
            });
          });
        });
        course.lessons = flattened;

        const ok = await ctx.saveState();
        if (ok) {
          ctx.showToast(`Đã thêm đề vào ${course.title} · ${unit.title}!`, 'success');
        }
      };
    }

    const printBtn = document.getElementById('eadmin-btn-print-exam');
    if (printBtn) {
      printBtn.onclick = () => {
        if (!global.MS_MAI_EXAM_IO?.printExamWithAnswerSheet) {
          ctx.showToast('Chức năng in đề chưa sẵn sàng.', 'error');
          return;
        }
        try {
          global.MS_MAI_EXAM_IO.printExamWithAnswerSheet(buildFinalExamObject(draft, getExamStatus(draft)));
        } catch (err) {
          ctx.showToast(err?.message || 'Không thể mở cửa sổ in đề.', 'warning');
        }
      };
    }

    const wordBtn = document.getElementById('eadmin-btn-export-word');
    if (wordBtn) {
      wordBtn.onclick = async () => {
        if (!global.MS_MAI_EXAM_IO?.exportExamToWord) {
          ctx.showToast('Chức năng xuất Word chưa sẵn sàng.', 'error');
          return;
        }
        try {
          await global.MS_MAI_EXAM_IO.exportExamToWord(buildFinalExamObject(draft, getExamStatus(draft)));
          ctx.showToast('Đã xuất file Word đề thi!', 'success');
        } catch (err) {
          ctx.showToast(err?.message || 'Không thể xuất file Word.', 'error');
        }
      };
    }

    const finishDraftBtn = document.getElementById('eadmin-btn-finish-draft');
    if (finishDraftBtn) {
      finishDraftBtn.onclick = () =>
        saveDraftToServer(ctx, st, 'draft', 'Đã lưu đề thi ở trạng thái Bản nháp.', true);
    }

    const finishPublishBtn = document.getElementById('eadmin-btn-finish-publish');
    if (finishPublishBtn) {
      finishPublishBtn.onclick = () =>
        saveDraftToServer(
          ctx,
          st,
          'published',
          'Đã xuất bản đề thi thành công! Học sinh có thể vào làm bài ngay.',
          true
        );
    }
  }

  function bindWizardShellEvents(ctx, st) {
    const backListBtn = document.getElementById('eadmin-btn-back-list');
    if (backListBtn) {
      backListBtn.onclick = () => {
        st.view = 'list';
        st.openMenuExamId = null;
        if (typeof ctx.persistSession === 'function') ctx.persistSession();
        ctx.render();
      };
    }

    document.querySelectorAll('[data-eadmin-goto-step]').forEach((btn) => {
      btn.onclick = () => {
        const target = parseInt(btn.getAttribute('data-eadmin-goto-step'), 10);
        if (!Number.isInteger(target) || target < 1 || target > 4) return;
        if (target > 1 && !(st.draft?.questions?.length > 0)) return;
        st.step = target;
        if (target === 4) {
          commitDraftToStateList(ctx, st, getExamStatus(st.draft));
          ctx.saveState(true);
        }
        ctx.render();
      };
    });
  }

  function bind(ctx) {
    const st = ensureStudioState(ctx);
    if (docMenuOutsideHandler) {
      document.removeEventListener('click', docMenuOutsideHandler);
      docMenuOutsideHandler = null;
    }

    if (st.view === 'wizard') {
      bindWizardShellEvents(ctx, st);
      if (st.step === 1) bindStep1Events(ctx, st);
      else if (st.step === 2) bindStep2Events(ctx, st);
      else if (st.step === 3) bindStep3Events(ctx, st);
      else if (st.step === 4) bindStep4Events(ctx, st);
      return;
    }

    bindHubEvents(ctx, st);

    if (st.openMenuExamId) {
      docMenuOutsideHandler = (e) => {
        if (!e.target.closest('.eadmin-more-wrap')) {
          st.openMenuExamId = null;
          document.removeEventListener('click', docMenuOutsideHandler);
          docMenuOutsideHandler = null;
          ctx.render();
        }
      };
      document.addEventListener('click', docMenuOutsideHandler);
    }
  }

  global.MS_MAI_EXAM_STUDIO = {
    createInitialState,
    render,
    bind,
  };
})(window);
