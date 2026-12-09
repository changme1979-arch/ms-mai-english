(function (global) {
  'use strict';

  const PAGE_SIZE = 8;
  const AVATAR_TONE_COUNT = 8;

  const ACC_ICONS = {
    users: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z"/></svg>`,
    hourglass: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M6.75 3h10.5M6.75 21h10.5M8.25 3v3.25c0 1.48.72 2.86 1.93 3.71L12 11.25l1.82-1.29a4.53 4.53 0 0 0 1.93-3.71V3M8.25 21v-3.25c0-1.48.72-2.86 1.93-3.71L12 12.75l1.82 1.29a4.53 4.53 0 0 1 1.93 3.71V21"/></svg>`,
    folder: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M2.25 12.75V12A2.25 2.25 0 0 1 4.5 9.75h15A2.25 2.25 0 0 1 21.75 12v.75m-8.69-6.44-2.12-2.12a1.5 1.5 0 0 0-1.061-.44H4.5A2.25 2.25 0 0 0 2.25 6v12a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9a2.25 2.25 0 0 0-2.25-2.25h-5.379a1.5 1.5 0 0 1-1.06-.44Z"/></svg>`,
    excel: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="2.5"/><path stroke-linecap="round" stroke-linejoin="round" d="M9.5 9.5 14.5 14.5M14.5 9.5 9.5 14.5"/></svg>`,
    excelBig: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-6 h-6 shrink-0" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="2.5"/><path stroke-linecap="round" stroke-linejoin="round" d="M9.5 9.5 14.5 14.5M14.5 9.5 9.5 14.5"/></svg>`,
    plus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15"/></svg>`,
    search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"/></svg>`,
    more: `<svg viewBox="0 0 24 24" fill="currentColor" class="w-4 h-4 shrink-0" aria-hidden="true"><circle cx="5" cy="12" r="1.75"/><circle cx="12" cy="12" r="1.75"/><circle cx="19" cy="12" r="1.75"/></svg>`,
    copy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path stroke-linecap="round" stroke-linejoin="round" d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
    download: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3"/></svg>`,
    upload: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-6 h-6 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5m-13.5-9L12 3m0 0 4.5 4.5M12 3v13.5"/></svg>`,
    check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m4.5 12.75 6 6 9-13.5"/></svg>`,
    chevronLeft: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5"/></svg>`,
    chevronRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5"/></svg>`,
    chevronDown: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5"/></svg>`,
    edit: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L6.832 19.82a4.5 4.5 0 0 1-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 0 1 1.13-1.897L16.863 4.487Z"/></svg>`,
    trash: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"/></svg>`,
    switchClass: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M7.5 21 3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5"/></svg>`,
    key: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25a3 3 0 0 1 3 3m3 0a6 6 0 0 1-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1 1 21.75 8.25Z"/></svg>`,
  };

  let docMenuOutsideHandler = null;
  const ensuredJoinCodeAttempted = new Set();

  function createInitialImportState() {
    return {
      step: 1,
      fileName: '',
      sheetCount: 1,
      rawRows: [],
      headers: [],
      hasHeaderRow: true,
      targetClass: '',
      updateExisting: true,
      sendLoginReminder: false,
      columnMap: {},
      resolvedRows: [],
      skippedRows: {},
    };
  }

  function createInitialState() {
    return {
      view: 'main', // 'main' | 'import'
      tab: 'students', // 'students' | 'pending' | 'classes' (NO 'teachers' tab!)
      selectedClass: 'ALL',
      search: '',
      page: 1,
      selectedIds: [],
      openMenuStudentId: null,
      pendingCodeClass: '',
      collapsedGroups: {},
      importState: createInitialImportState(),
    };
  }

  function ensureStudioState(ctx) {
    if (!ctx.appState.accountsStudio || typeof ctx.appState.accountsStudio !== 'object') {
      ctx.appState.accountsStudio = createInitialState();
    }
    const st = ctx.appState.accountsStudio;
    if (!['main', 'import'].includes(st.view)) st.view = 'main';
    if (!['students', 'pending', 'classes'].includes(st.tab)) st.tab = 'students';
    if (!Array.isArray(st.selectedIds)) st.selectedIds = [];
    if (!st.importState || typeof st.importState !== 'object') {
      st.importState = createInitialImportState();
    }
    if (!st.importState.skippedRows || typeof st.importState.skippedRows !== 'object') {
      st.importState.skippedRows = {};
    }
    if (!st.importState.columnMap || typeof st.importState.columnMap !== 'object') {
      st.importState.columnMap = {};
    }
    if (!st.collapsedGroups || typeof st.collapsedGroups !== 'object') {
      st.collapsedGroups = {};
    }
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

  function normalizeText(str) {
    return String(str || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/Đ/g, 'D')
      .toLowerCase()
      .trim();
  }

  function normalizeEmail(str) {
    return String(str || '').trim().toLowerCase();
  }

  function isValidEmail(email) {
    const e = normalizeEmail(email);
    if (!e || e.length > 254) return false;
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e);
  }

  function formatVnDateTime(date = new Date()) {
    const d = date instanceof Date ? date : new Date(date);
    if (Number.isNaN(d.getTime())) return '';
    const pad = (n) => String(n).padStart(2, '0');
    return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }

  function formatRelativeTimeVi(createdAtMs, createdAtStr) {
    let ts = Number(createdAtMs || 0);
    if (!ts && createdAtStr) {
      const m = String(createdAtStr).match(/(\d{1,2})\/(\d{1,2})\/(\d{4})(?:\s+(\d{1,2}):(\d{2}))?/);
      if (m) {
        ts = new Date(
          Number(m[3]),
          Number(m[2]) - 1,
          Number(m[1]),
          Number(m[4] || 0),
          Number(m[5] || 0)
        ).getTime();
      } else {
        const parsed = Date.parse(createdAtStr);
        if (!Number.isNaN(parsed)) ts = parsed;
      }
    }
    if (!ts) return 'Vừa xong';
    const diffMs = Math.max(0, Date.now() - ts);
    const diffMin = Math.floor(diffMs / 60000);
    if (diffMin < 1) return 'Vừa xong';
    if (diffMin < 60) return `${diffMin} phút trước`;
    const diffHours = Math.floor(diffMin / 60);
    if (diffHours < 24) return `${diffHours} giờ trước`;
    const diffDays = Math.floor(diffHours / 24);
    if (diffDays === 1) return 'Hôm qua';
    return `${diffDays} ngày trước`;
  }

  function getInitials(name) {
    const parts = String(name || '')
      .trim()
      .split(/\s+/)
      .filter(Boolean);
    if (!parts.length) return 'HS';
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    const last = parts[parts.length - 1];
    const first = parts[0];
    return `${last[0] || ''}${first[0] || ''}`.toUpperCase();
  }

  function getAvatarToneClass(seedStr) {
    const s = String(seedStr || 'hs');
    let hash = 0;
    for (let i = 0; i < s.length; i += 1) {
      hash = (hash * 31 + s.charCodeAt(i)) >>> 0;
    }
    return `is-tone-${hash % AVATAR_TONE_COUNT}`;
  }

  function getManagedClasses(data) {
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
    const baseA = Array.isArray(data?.classInfo?.classes) ? data.classInfo.classes : [];
    const baseB = Array.isArray(data?.classes) ? data.classes : [];
    baseA.forEach(pushCls);
    baseB.forEach(pushCls);
    (Array.isArray(data?.students) ? data.students : []).forEach((s) => pushCls(s?.className));
    (Array.isArray(data?.joinRequests) ? data.joinRequests : []).forEach((r) => pushCls(r?.className));
    if (data?.classJoinCodes && typeof data.classJoinCodes === 'object') {
      Object.keys(data.classJoinCodes).forEach(pushCls);
    }
    return list;
  }

  function ensureClassInData(data, className) {
    const clean = String(className || '').trim();
    if (!clean || !data) return '';
    if (!data.classInfo || typeof data.classInfo !== 'object') {
      data.classInfo = { classes: [] };
    }
    if (!Array.isArray(data.classInfo.classes)) {
      data.classInfo.classes = [];
    }
    const exists = data.classInfo.classes.some(
      (c) => String(c || '').trim().toUpperCase() === clean.toUpperCase()
    );
    if (!exists) {
      data.classInfo.classes.push(clean);
    }
    if (Array.isArray(data.classes)) {
      const existsB = data.classes.some(
        (c) => String(c || '').trim().toUpperCase() === clean.toUpperCase()
      );
      if (!existsB) data.classes.push(clean);
    }
    return clean;
  }

  function ensureClassGroupsArray(data) {
    if (!data || typeof data !== 'object') return [];
    if (!data.classInfo || typeof data.classInfo !== 'object') {
      data.classInfo = { classes: [], classGroups: [] };
    }
    if (!Array.isArray(data.classInfo.classGroups)) {
      data.classInfo.classGroups = [];
    }
    return data.classInfo.classGroups;
  }

  function getClassGroups(data) {
    const raw = Array.isArray(data?.classInfo?.classGroups) ? data.classInfo.classGroups : [];
    const seenGroupNames = new Set();
    const seenClasses = new Set();
    const groups = [];
    raw.forEach((g, idx) => {
      if (!g || typeof g !== 'object') return;
      const name = String(g.name || '').trim();
      if (!name) return;
      const nameKey = name.toUpperCase();
      if (seenGroupNames.has(nameKey)) return;
      seenGroupNames.add(nameKey);
      const id = String(g.id || `grp_${idx + 1}`).trim() || `grp_${idx + 1}`;
      const classes = [];
      (Array.isArray(g.classes) ? g.classes : []).forEach((c) => {
        const clsName = String(c || '').trim();
        if (!clsName) return;
        const clsKey = clsName.toUpperCase();
        if (seenClasses.has(clsKey)) return;
        seenClasses.add(clsKey);
        classes.push(clsName);
      });
      groups.push({ id, name, classes });
    });
    return groups;
  }

  function getClassGroupForClass(data, className) {
    const targetUpper = String(className || '').trim().toUpperCase();
    if (!targetUpper) return null;
    const groups = getClassGroups(data);
    for (const g of groups) {
      if (g.classes.some((c) => c.toUpperCase() === targetUpper)) return g;
    }
    return null;
  }

  function setClassGroupForClass(data, className, groupId) {
    const cleanCls = String(className || '').trim();
    if (!cleanCls || !data) return;
    const clsUpper = cleanCls.toUpperCase();
    const rawGroups = ensureClassGroupsArray(data);
    rawGroups.forEach((g) => {
      if (!g || typeof g !== 'object') return;
      const list = Array.isArray(g.classes) ? g.classes : [];
      g.classes = list.filter((c) => String(c || '').trim().toUpperCase() !== clsUpper);
    });
    if (groupId) {
      const target = rawGroups.find((g) => g && String(g.id || '').trim() === String(groupId).trim());
      if (target) {
        if (!Array.isArray(target.classes)) target.classes = [];
        if (!target.classes.some((c) => String(c || '').trim().toUpperCase() === clsUpper)) {
          target.classes.push(cleanCls);
        }
      }
    }
  }

  function buildGroupedClassBuckets(data) {
    const managed = getManagedClasses(data);
    const managedMap = new Map();
    managed.forEach((cls) => {
      managedMap.set(cls.toUpperCase(), cls);
    });
    const groups = getClassGroups(data);
    const assignedUpper = new Set();
    const normalizedGroups = groups.map((g) => {
      const resolvedClasses = [];
      g.classes.forEach((rawCls) => {
        const key = String(rawCls || '').trim().toUpperCase();
        const canonical = managedMap.get(key);
        if (canonical && !assignedUpper.has(key)) {
          assignedUpper.add(key);
          resolvedClasses.push(canonical);
        }
      });
      return { id: g.id, name: g.name, classes: resolvedClasses };
    });
    const ungrouped = managed.filter((cls) => !assignedUpper.has(cls.toUpperCase()));
    return { groups: normalizedGroups, ungrouped };
  }

  function renderGroupedClassOptionsHtml(ctx, data, selectedClass, opts = {}) {
    const prefixLabel = opts && typeof opts.prefixLabel === 'string' ? opts.prefixLabel : '';
    const selectedUpper = String(selectedClass || '').trim().toUpperCase();
    const { groups, ungrouped } = buildGroupedClassBuckets(data);
    const renderOpt = (cls) =>
      `<option value="${esc(ctx, cls)}" ${cls.toUpperCase() === selectedUpper ? 'selected' : ''}>${esc(
        ctx,
        `${prefixLabel}${cls}`
      )}</option>`;

    if (groups.length === 0) {
      return ungrouped.map(renderOpt).join('');
    }
    const parts = [];
    groups.forEach((g) => {
      if (!g.classes.length) return;
      parts.push(`<optgroup label="${esc(ctx, g.name)}">${g.classes.map(renderOpt).join('')}</optgroup>`);
    });
    if (ungrouped.length > 0) {
      parts.push(`<optgroup label="Chưa phân nhóm">${ungrouped.map(renderOpt).join('')}</optgroup>`);
    }
    return parts.join('');
  }

  function getStudentStatus(student) {
    if (!student) return 'never';
    if (student.status === 'pending') return 'pending';
    if (
      student.status === 'active' ||
      Boolean(student.lastLoginAt) ||
      Boolean(student.claimedBy && student.claimedBy.claimedAt)
    ) {
      return 'active';
    }
    return 'never';
  }

  function getStudentEmail(student) {
    return normalizeEmail(student?.email || student?.claimedBy?.socialId || '');
  }

  function getPendingRequests(data) {
    const list = Array.isArray(data?.joinRequests) ? data.joinRequests : [];
    return list.filter((r) => r && r.status !== 'approved' && r.status !== 'rejected');
  }

  function getClassJoinCodeRecord(data, className) {
    if (!data?.classJoinCodes || typeof data.classJoinCodes !== 'object' || !className) return null;
    if (data.classJoinCodes[className]) return data.classJoinCodes[className];
    const targetKey = String(className).trim().toUpperCase();
    const matchedKey = Object.keys(data.classJoinCodes).find(
      (k) => String(k).trim().toUpperCase() === targetKey
    );
    return matchedKey ? data.classJoinCodes[matchedKey] : null;
  }

  function createStudentId() {
    return `stu-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
  }

  function generateNextStudentCode(students) {
    const used = new Set(
      (Array.isArray(students) ? students : []).map((s) => String(s?.code || '').trim().toUpperCase())
    );
    let idx = (Array.isArray(students) ? students.length : 0) + 1;
    while (idx < 100000) {
      const candidate = `HS${String(idx).padStart(4, '0')}`;
      if (!used.has(candidate)) return candidate;
      idx += 1;
    }
    return `HS${Date.now().toString().slice(-5)}`;
  }

  function generateNextSbd(students) {
    const used = new Set(
      (Array.isArray(students) ? students : []).map((s) => String(s?.sbd || '').trim())
    );
    let idx = (Array.isArray(students) ? students.length : 0) + 1;
    while (idx < 100000) {
      const candidate = String(idx).padStart(8, '0');
      if (!used.has(candidate)) return candidate;
      idx += 1;
    }
    return String(Date.now()).slice(-8);
  }

  async function refreshStateFromServer(ctx) {
    if (ctx && typeof ctx.loadState === 'function') {
      return ctx.loadState();
    }
    if (ctx && typeof ctx.apiFetch === 'function') {
      const res = await ctx.apiFetch('/api/state');
      if (res && res.exists && res.state) {
        ctx.appState.data = res.state;
        return true;
      }
    }
    return false;
  }

  async function copyToClipboard(text) {
    const str = String(text || '');
    if (!str) return false;
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(str);
        return true;
      }
    } catch (_) {}
    try {
      const ta = document.createElement('textarea');
      ta.value = str;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return Boolean(ok);
    } catch (_) {
      return false;
    }
  }

  // =========================================================================
  // BUILT-IN EXCEL (.xlsx) & CSV/TSV PARSER + .xlsx GENERATOR (via JSZip)
  // =========================================================================

  function indexToColLetters(idx) {
    let n = Number(idx) || 0;
    let out = '';
    while (n >= 0) {
      out = String.fromCharCode((n % 26) + 65) + out;
      n = Math.floor(n / 26) - 1;
    }
    return out;
  }

  function colLettersToIndex(letters) {
    const s = String(letters || '').toUpperCase().replace(/[^A-Z]/g, '');
    let idx = 0;
    for (let i = 0; i < s.length; i += 1) {
      idx = idx * 26 + (s.charCodeAt(i) - 64);
    }
    return Math.max(0, idx - 1);
  }

  function xmlEscape(val) {
    return String(val ?? '')
      .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g, '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&apos;');
  }

  function formatExcelSerialDate(serial) {
    const num = Number(serial);
    if (!Number.isFinite(num) || num < 10000 || num > 90000) return String(serial);
    const ms = Date.UTC(1899, 11, 30) + Math.round(num) * 86400000;
    const d = new Date(ms);
    if (Number.isNaN(d.getTime())) return String(serial);
    return `${d.getUTCDate()}/${d.getUTCMonth() + 1}/${d.getUTCFullYear()}`;
  }

  function parseCsvText(text) {
    const clean = String(text || '').replace(/^\uFEFF/, '');
    const firstNonEmpty = clean.split(/\r?\n/).find((l) => l.trim().length > 0) || '';
    const countDelim = (ch) => {
      let inQ = false;
      let count = 0;
      for (let i = 0; i < firstNonEmpty.length; i += 1) {
        const c = firstNonEmpty[i];
        if (c === '"') inQ = !inQ;
        else if (!inQ && c === ch) count += 1;
      }
      return count;
    };
    const tabCount = countDelim('\t');
    const semiCount = countDelim(';');
    const commaCount = countDelim(',');
    let delim = ',';
    if (tabCount > commaCount && tabCount >= semiCount) delim = '\t';
    else if (semiCount > commaCount) delim = ';';

    const rows = [];
    let row = [];
    let field = '';
    let inQuotes = false;

    for (let i = 0; i < clean.length; i += 1) {
      const ch = clean[i];
      if (inQuotes) {
        if (ch === '"') {
          if (clean[i + 1] === '"') {
            field += '"';
            i += 1;
          } else {
            inQuotes = false;
          }
        } else {
          field += ch;
        }
      } else if (ch === '"') {
        inQuotes = true;
      } else if (ch === delim) {
        row.push(field.trim());
        field = '';
      } else if (ch === '\r') {
        if (clean[i + 1] === '\n') i += 1;
        row.push(field.trim());
        rows.push(row);
        row = [];
        field = '';
      } else if (ch === '\n') {
        row.push(field.trim());
        rows.push(row);
        row = [];
        field = '';
      } else {
        field += ch;
      }
    }
    if (field.length > 0 || row.length > 0) {
      row.push(field.trim());
      rows.push(row);
    }

    const nonEmpty = rows.filter((r) => r.some((cell) => String(cell || '').trim() !== ''));
    const maxCols = nonEmpty.reduce((m, r) => Math.max(m, r.length), 0);
    return nonEmpty.map((r) => {
      const padded = r.slice();
      while (padded.length < maxCols) padded.push('');
      return padded;
    });
  }

  function extractDateStyleIndices(stylesXmlText) {
    const dateStyles = new Set();
    if (!stylesXmlText) return dateStyles;
    try {
      const parser = new DOMParser();
      const doc = parser.parseFromString(stylesXmlText, 'application/xml');
      const customDateFmtIds = new Set();
      const numFmts = doc.getElementsByTagName('numFmt');
      for (let i = 0; i < numFmts.length; i += 1) {
        const id = Number(numFmts[i].getAttribute('numFmtId') || 0);
        const code = String(numFmts[i].getAttribute('formatCode') || '').toLowerCase();
        if (/[dmy]/.test(code) && !/[#0]\.[0#]/.test(code)) {
          customDateFmtIds.add(id);
        }
      }
      const builtInDateIds = new Set([14, 15, 16, 17, 18, 19, 20, 21, 22, 27, 30, 36, 45, 46, 47, 50, 57]);
      const cellXfs = doc.getElementsByTagName('cellXfs')[0];
      if (cellXfs) {
        const xfs = cellXfs.getElementsByTagName('xf');
        for (let i = 0; i < xfs.length; i += 1) {
          const fmtId = Number(xfs[i].getAttribute('numFmtId') || 0);
          if (builtInDateIds.has(fmtId) || customDateFmtIds.has(fmtId)) {
            dateStyles.add(i);
          }
        }
      }
    } catch (_) {}
    return dateStyles;
  }

  async function parseXlsxBuffer(arrayBuffer) {
    if (!global.JSZip) {
      throw new Error('Không tìm thấy thư viện đọc Excel (JSZip). Vui lòng tải lại trang hoặc dùng file CSV.');
    }
    const zip = await global.JSZip.loadAsync(arrayBuffer);
    const sheetPaths = Object.keys(zip.files)
      .filter((p) => /^xl\/worksheets\/sheet\d+\.xml$/i.test(p))
      .sort((a, b) => {
        const na = Number((a.match(/sheet(\d+)/i) || [])[1] || 0);
        const nb = Number((b.match(/sheet(\d+)/i) || [])[1] || 0);
        return na - nb;
      });
    if (!sheetPaths.length) {
      throw new Error('File Excel không có trang tính hợp lệ.');
    }

    const parser = new DOMParser();

    const sharedStrings = [];
    const ssEntry =
      zip.file('xl/sharedStrings.xml') ||
      zip.file(Object.keys(zip.files).find((k) => k.toLowerCase() === 'xl/sharedstrings.xml') || '');
    if (ssEntry) {
      const ssXml = await ssEntry.async('text');
      const ssDoc = parser.parseFromString(ssXml, 'application/xml');
      const siNodes = ssDoc.getElementsByTagName('si');
      for (let i = 0; i < siNodes.length; i += 1) {
        const tNodes = siNodes[i].getElementsByTagName('t');
        let text = '';
        for (let j = 0; j < tNodes.length; j += 1) {
          text += tNodes[j].textContent || '';
        }
        sharedStrings.push(text);
      }
    }

    let dateStyleSet = new Set();
    const stylesEntry =
      zip.file('xl/styles.xml') ||
      zip.file(Object.keys(zip.files).find((k) => k.toLowerCase() === 'xl/styles.xml') || '');
    if (stylesEntry) {
      const stylesXml = await stylesEntry.async('text');
      dateStyleSet = extractDateStyleIndices(stylesXml);
    }

    const sheetXml = await zip.file(sheetPaths[0]).async('text');
    const sheetDoc = parser.parseFromString(sheetXml, 'application/xml');
    const rowNodes = sheetDoc.getElementsByTagName('row');
    const rawRows = [];
    let maxCols = 0;

    for (let r = 0; r < rowNodes.length; r += 1) {
      const cellNodes = rowNodes[r].getElementsByTagName('c');
      const rowArr = [];
      let fallbackCol = 0;
      for (let c = 0; c < cellNodes.length; c += 1) {
        const cell = cellNodes[c];
        const ref = cell.getAttribute('r') || '';
        const colMatch = ref.match(/^([A-Z]+)/i);
        const colIdx = colMatch ? colLettersToIndex(colMatch[1]) : fallbackCol;
        fallbackCol = colIdx + 1;

        const type = cell.getAttribute('t') || '';
        const styleIdx = cell.getAttribute('s');
        let val = '';

        if (type === 's') {
          const vNode = cell.getElementsByTagName('v')[0];
          const ssIdx = vNode ? Number(vNode.textContent) : -1;
          val = ssIdx >= 0 && ssIdx < sharedStrings.length ? sharedStrings[ssIdx] : '';
        } else if (type === 'inlineStr') {
          const tNodes = cell.getElementsByTagName('t');
          for (let k = 0; k < tNodes.length; k += 1) {
            val += tNodes[k].textContent || '';
          }
        } else if (type === 'b') {
          const vNode = cell.getElementsByTagName('v')[0];
          val = vNode && vNode.textContent === '1' ? 'TRUE' : 'FALSE';
        } else if (type === 'str' || type === 'e') {
          const vNode = cell.getElementsByTagName('v')[0];
          val = vNode ? vNode.textContent || '' : '';
        } else {
          const vNode = cell.getElementsByTagName('v')[0];
          const rawV = vNode ? (vNode.textContent || '').trim() : '';
          if (rawV && styleIdx !== null && dateStyleSet.has(Number(styleIdx))) {
            val = formatExcelSerialDate(rawV);
          } else {
            val = rawV;
          }
        }

        rowArr[colIdx] = String(val || '').trim();
        if (colIdx + 1 > maxCols) maxCols = colIdx + 1;
      }

      if (rowArr.some((x) => x && String(x).trim() !== '')) {
        rawRows.push(rowArr);
      }
    }

    const normalizedRows = rawRows.map((r) => {
      const out = [];
      for (let i = 0; i < maxCols; i += 1) {
        out.push(r[i] !== undefined ? String(r[i]) : '');
      }
      return out;
    });

    return {
      sheetCount: sheetPaths.length,
      rawRows: normalizedRows,
    };
  }

  async function parseSpreadsheetFile(file) {
    if (!file) throw new Error('Chưa chọn file.');
    const fileName = String(file.name || 'danh-sach.xlsx');
    const lower = fileName.toLowerCase();

    if (lower.endsWith('.csv') || lower.endsWith('.tsv') || lower.endsWith('.txt')) {
      const text = await file.text();
      const rawRows = parseCsvText(text);
      if (!rawRows.length) throw new Error('File trống, không có dữ liệu học sinh.');
      return { fileName, sheetCount: 1, rawRows };
    }

    if (lower.endsWith('.xlsx')) {
      const buf = await file.arrayBuffer();
      const parsed = await parseXlsxBuffer(buf);
      if (!parsed.rawRows.length) throw new Error('File Excel trống, không có dữ liệu học sinh.');
      return {
        fileName,
        sheetCount: parsed.sheetCount || 1,
        rawRows: parsed.rawRows,
      };
    }

    throw new Error('Định dạng chưa hỗ trợ. Vui lòng chọn file Excel (.xlsx) hoặc CSV (.csv).');
  }

  function triggerBlobDownload(blob, fileName) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      try {
        document.body.removeChild(a);
      } catch (_) {}
      URL.revokeObjectURL(url);
    }, 300);
  }

  async function buildAndDownloadXlsx(fileName, sheetName, rows) {
    const safeSheet = xmlEscape(String(sheetName || 'DanhSach').slice(0, 31));
    if (!global.JSZip) {
      const csv =
        '\uFEFF' +
        rows
          .map((r) => r.map((v) => `"${String(v ?? '').replace(/"/g, '""')}"`).join(','))
          .join('\r\n');
      triggerBlobDownload(
        new Blob([csv], { type: 'text/csv;charset=utf-8' }),
        fileName.replace(/\.xlsx$/i, '.csv')
      );
      return;
    }

    const rowXml = rows
      .map((row, rIdx) => {
        const rowNum = rIdx + 1;
        const styleId = rIdx === 0 ? '1' : '0';
        const cells = row
          .map((val, cIdx) => {
            const ref = `${indexToColLetters(cIdx)}${rowNum}`;
            return `<c r="${ref}" t="inlineStr" s="${styleId}"><is><t xml:space="preserve">${xmlEscape(val)}</t></is></c>`;
          })
          .join('');
        return `<row r="${rowNum}">${cells}</row>`;
      })
      .join('');

    const colWidthsXml = (rows[0] || [])
      .map((_, cIdx) => {
        const maxLen = rows.reduce((m, r) => Math.max(m, String(r[cIdx] ?? '').length), 10);
        const w = Math.min(38, Math.max(12, maxLen + 4));
        return `<col min="${cIdx + 1}" max="${cIdx + 1}" width="${w}" customWidth="1"/>`;
      })
      .join('');

    const zip = new global.JSZip();
    zip.file(
      '[Content_Types].xml',
      `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>
  <Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>
  <Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>
</Types>`
    );

    zip.file(
      '_rels/.rels',
      `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>
</Relationships>`
    );

    zip.file(
      'xl/workbook.xml',
      `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <sheets>
    <sheet name="${safeSheet}" sheetId="1" r:id="rId1"/>
  </sheets>
</workbook>`
    );

    zip.file(
      'xl/_rels/workbook.xml.rels',
      `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
</Relationships>`
    );

    zip.file(
      'xl/styles.xml',
      `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  <fonts count="2">
    <font><sz val="11"/><name val="Calibri"/></font>
    <font><b/><sz val="11"/><name val="Calibri"/></font>
  </fonts>
  <fills count="2">
    <fill><patternFill patternType="none"/></fill>
    <fill><patternFill patternType="gray125"/></fill>
  </fills>
  <borders count="1">
    <border><left/><right/><top/><bottom/><diagonal/></border>
  </borders>
  <cellStyleXfs count="1">
    <xf numFmtId="0" fontId="0" fillId="0" borderId="0"/>
  </cellStyleXfs>
  <cellXfs count="2">
    <xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>
    <xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1"/>
  </cellXfs>
</styleSheet>`
    );

    zip.file(
      'xl/worksheets/sheet1.xml',
      `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  <cols>${colWidthsXml}</cols>
  <sheetData>${rowXml}</sheetData>
</worksheet>`
    );

    const blob = await zip.generateAsync({
      type: 'blob',
      mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    });
    triggerBlobDownload(blob, fileName);
  }

  async function downloadSampleStudentExcel() {
    const rows = [
      ['Họ và tên', 'Email Google', 'Ngày sinh', 'Giới tính', 'Số báo danh', 'Lớp'],
      ['Nguyễn Minh An', 'minhan.2009@gmail.com', '16/06/2009', 'Nam', '00000001', '12A1'],
      ['Trần Gia Bảo', 'giabao0309@gmail.com', '01/12/2009', 'Nam', '00000002', '12A1'],
      ['Lê Ngọc Châu', 'ngocchau.le@gmail.com', '17/11/2009', 'Nữ', '00000003', '12A1'],
    ];
    await buildAndDownloadXlsx('Mau-Danh-Sach-Hoc-Sinh.xlsx', 'DanhSachHocSinh', rows);
  }

  async function downloadImportErrorsExcel(errorRows) {
    const rows = [['Dòng', 'Họ và tên', 'Email', 'Lý do lỗi']];
    (Array.isArray(errorRows) ? errorRows : []).forEach((r) => {
      rows.push([
        String(r?.rowNum ?? ''),
        String(r?.name ?? ''),
        String(r?.email ?? ''),
        String(r?.errorText ?? ''),
      ]);
    });
    await buildAndDownloadXlsx('Danh-Sach-Loi-Nhap-Excel.xlsx', 'DanhSachLoi', rows);
  }

  // =========================================================================
  // COLUMN AUTO-MAPPING & STEP 3 VALIDATION ENGINE
  // =========================================================================

  function isSecurityHeader(headerTitle) {
    const h = normalizeText(headerTitle).replace(/[()_\-./]+/g, ' ').replace(/\s+/g, ' ').trim();
    if (!h) return false;
    return (
      /\b(phone|sdt|so dien thoai|dien thoai|tel|telephone|mobile|cell|zalo)\b/.test(h) ||
      /\b(mat khau|password|pass|pwd|mk|passcode)\b/.test(h) ||
      h === 'dt' ||
      h === 'sdt'
    );
  }

  function isExplicitSkipHeader(headerTitle) {
    const h = normalizeText(headerTitle).replace(/[()_\-./]+/g, ' ').replace(/\s+/g, ' ').trim();
    if (!h) return false;
    return (
      /\b(stt|so thu tu|no|index|username|user name|tai khoan|ten dang nhap|login)\b/.test(h) ||
      h === '#'
    );
  }

  function autoMapHeaders(headers) {
    const map = {};
    const assigned = new Set();

    const tryAssign = (idx, field) => {
      if (assigned.has(field)) return false;
      assigned.add(field);
      map[String(idx)] = field;
      return true;
    };

    headers.forEach((rawHeader, idx) => {
      const h = normalizeText(rawHeader).replace(/[()_\-./]+/g, ' ').replace(/\s+/g, ' ').trim();
      if (!h || isSecurityHeader(rawHeader) || isExplicitSkipHeader(rawHeader)) {
        map[String(idx)] = 'ignore';
        return;
      }

      if (/\b(email|gmail|e mail|mail)\b/.test(h)) {
        if (!tryAssign(idx, 'email')) map[String(idx)] = 'ignore';
      } else if (/\b(ho va ten|ho ten|full name|fullname|ten hoc sinh|hoc sinh|name|ten)\b/.test(h)) {
        if (!tryAssign(idx, 'name')) map[String(idx)] = 'ignore';
      } else if (/\b(ngay sinh|sinh nhat|nam sinh|dob|birth|birthday|date of birth)\b/.test(h)) {
        if (!tryAssign(idx, 'dob')) map[String(idx)] = 'ignore';
      } else if (h === 'gt' || /\b(gioi tinh|gender|sex)\b/.test(h)) {
        if (!tryAssign(idx, 'gender')) map[String(idx)] = 'ignore';
      } else if (/\b(so bao danh|sbd|ma hs|ma hoc sinh|student id|student code|code|id)\b/.test(h)) {
        if (!tryAssign(idx, 'sbd')) map[String(idx)] = 'ignore';
      } else if (/\b(lop|lop hoc|ten lop|class|classname|grade)\b/.test(h)) {
        if (!tryAssign(idx, 'className')) map[String(idx)] = 'ignore';
      } else {
        map[String(idx)] = 'ignore';
      }
    });

    return map;
  }

  function getImportDataRows(imp) {
    const raw = Array.isArray(imp?.rawRows) ? imp.rawRows : [];
    if (!raw.length) return [];
    return imp.hasHeaderRow ? raw.slice(1) : raw;
  }

  function syncImportHeadersAndMap(imp, forceAutoMap = false) {
    const raw = Array.isArray(imp.rawRows) ? imp.rawRows : [];
    if (!raw.length) {
      imp.headers = [];
      imp.columnMap = {};
      return;
    }
    const colCount = raw.reduce((m, r) => Math.max(m, r.length), 0);
    if (imp.hasHeaderRow) {
      imp.headers = Array.from({ length: colCount }, (_, i) => {
        const label = String(raw[0][i] || '').trim();
        return label || `Cột ${indexToColLetters(i)}`;
      });
    } else {
      imp.headers = Array.from({ length: colCount }, (_, i) => `Cột ${indexToColLetters(i)}`);
    }
    if (forceAutoMap || Object.keys(imp.columnMap || {}).length !== colCount) {
      imp.columnMap = autoMapHeaders(imp.headers);
    }
  }

  function getMappedColIdx(columnMap, field) {
    const keys = Object.keys(columnMap || {});
    for (let i = 0; i < keys.length; i += 1) {
      if (columnMap[keys[i]] === field) return Number(keys[i]);
    }
    return -1;
  }

  function buildResolvedRowsFromMapping(imp) {
    const dataRows = getImportDataRows(imp);
    const colName = getMappedColIdx(imp.columnMap, 'name');
    const colEmail = getMappedColIdx(imp.columnMap, 'email');
    const colDob = getMappedColIdx(imp.columnMap, 'dob');
    const colGender = getMappedColIdx(imp.columnMap, 'gender');
    const colSbd = getMappedColIdx(imp.columnMap, 'sbd');
    const colClass = getMappedColIdx(imp.columnMap, 'className');

    const startExcelRow = imp.hasHeaderRow ? 2 : 1;
    imp.skippedRows = {};
    imp.resolvedRows = dataRows.map((row, idx) => ({
      rowNum: startExcelRow + idx,
      rawIndex: idx,
      name: colName >= 0 ? String(row[colName] || '').trim() : '',
      email: colEmail >= 0 ? String(row[colEmail] || '').trim() : '',
      dob: colDob >= 0 ? String(row[colDob] || '').trim() : '',
      gender: colGender >= 0 ? String(row[colGender] || '').trim() : '',
      sbd: colSbd >= 0 ? String(row[colSbd] || '').trim() : '',
      className: colClass >= 0 ? String(row[colClass] || '').trim() : '',
    }));
  }

  function evaluateImportRows(ctx) {
    const st = ensureStudioState(ctx);
    const imp = st.importState;
    const existingEmails = new Set(
      (Array.isArray(ctx.appState.data?.students) ? ctx.appState.data.students : [])
        .map((s) => getStudentEmail(s))
        .filter(Boolean)
    );

    const seenEmailsInFile = new Map();
    const validNewRows = [];
    const validUpdateRows = [];
    const issueRows = [];
    let skippedCount = 0;

    (imp.resolvedRows || []).forEach((row) => {
      if (imp.skippedRows && imp.skippedRows[row.rowNum]) {
        skippedCount += 1;
        return;
      }
      const name = String(row.name || '').trim();
      const rawEmail = String(row.email || '').trim();
      const email = normalizeEmail(rawEmail);

      let errorType = '';
      let errorText = '';
      let editField = 'email';

      if (!name) {
        errorType = 'err';
        errorText = 'Thiếu họ và tên';
        editField = 'name';
      } else if (!email) {
        errorType = 'err';
        errorText = 'Email trống';
        editField = 'email';
      } else if (!isValidEmail(email)) {
        errorType = 'warn';
        errorText = email.includes('@')
          ? 'Email không đúng định dạng'
          : 'Email không đúng định dạng (thiếu @)';
        editField = 'email';
      } else if (seenEmailsInFile.has(email)) {
        errorType = 'err';
        errorText = `Email trùng với dòng ${seenEmailsInFile.get(email)}`;
        editField = 'email';
      } else {
        seenEmailsInFile.set(email, row.rowNum);
        const isExisting = existingEmails.has(email);
        if (isExisting && !imp.updateExisting) {
          errorType = 'warn';
          errorText = 'Email đã có trong hệ thống';
          editField = 'email';
        } else if (isExisting) {
          validUpdateRows.push({ ...row, name, email, isExisting: true });
        } else {
          validNewRows.push({ ...row, name, email, isExisting: false });
        }
      }

      if (errorType) {
        issueRows.push({
          ...row,
          name,
          email: rawEmail,
          errorType,
          errorText,
          editField,
        });
      }
    });

    return {
      totalRows: (imp.resolvedRows || []).length,
      activeRows: (imp.resolvedRows || []).length - skippedCount,
      skippedCount,
      validNewRows,
      validUpdateRows,
      validRows: [...validNewRows, ...validUpdateRows],
      issueRows,
    };
  }

  // =========================================================================
  // RENDERERS: MAIN HEADER + 3 SUB-TABS (students | pending | classes)
  // =========================================================================

  function renderMainHeaderAndTabs(ctx, st, classes, students, pendingRequests) {
    let subtitle = 'Học sinh đăng nhập bằng Google. Thêm email để cho phép vào lớp.';
    let rightActions = `
      <button type="button" id="btn-acc-open-import" class="accadmin-btn-outline">
        ${ACC_ICONS.excel}
        <span>Nhập từ Excel</span>
      </button>
      <button type="button" id="btn-acc-add-student" class="accadmin-btn-primary">
        ${ACC_ICONS.plus}
        <span>Thêm học sinh</span>
      </button>
    `;

    if (st.tab === 'pending') {
      subtitle = 'Duyệt học sinh xin vào lớp bằng mã tham gia.';
      const pCount = pendingRequests.length;
      rightActions = `
        <button type="button" id="btn-acc-approve-all" class="accadmin-btn-primary" ${pCount === 0 ? 'disabled' : ''}>
          <span>Duyệt tất cả (${pCount})</span>
        </button>
      `;
    } else if (st.tab === 'classes') {
      subtitle = 'Tổ chức lớp học theo thư mục mẹ (VD: HIGH SCHOOL, CAMBRIDGE EXAMS) và quản lý mã tham gia.';
      rightActions = `
        <button type="button" id="btn-acc-add-group" class="accadmin-btn-outline">
          ${ACC_ICONS.folder}
          <span>Thêm thư mục</span>
        </button>
        <button type="button" id="btn-acc-add-class" class="accadmin-btn-primary">
          ${ACC_ICONS.plus}
          <span>Thêm lớp mới</span>
        </button>
      `;
    }

    // Strictly 3 sub-tabs: Học sinh, Chờ duyệt, Lớp
    return `
      <div class="accadmin-header">
        <div class="accadmin-header-copy mob-hide">
          <h2 class="accadmin-title">Quản lý tài khoản</h2>
          <p class="accadmin-subtitle">${esc(ctx, subtitle)}</p>
        </div>
        <div class="accadmin-header-actions">${rightActions}</div>
      </div>

      <div class="accadmin-tabs mob-chip-rail" role="tablist" aria-label="Phân mục quản lý tài khoản">
        <button type="button" role="tab" aria-selected="${st.tab === 'students'}" data-acc-tab="students" class="accadmin-tab ${st.tab === 'students' ? 'is-active' : ''}">
          ${ACC_ICONS.users}
          <span>Học sinh</span>
          <span class="accadmin-tab-badge">${students.length}</span>
        </button>
        <button type="button" role="tab" aria-selected="${st.tab === 'pending'}" data-acc-tab="pending" class="accadmin-tab ${st.tab === 'pending' ? 'is-active' : ''}">
          ${ACC_ICONS.hourglass}
          <span>Chờ duyệt</span>
          <span class="accadmin-tab-badge">${pendingRequests.length}</span>
        </button>
        <button type="button" role="tab" aria-selected="${st.tab === 'classes'}" data-acc-tab="classes" class="accadmin-tab ${st.tab === 'classes' ? 'is-active' : ''}">
          ${ACC_ICONS.folder}
          <span>Lớp</span>
          <span class="accadmin-tab-badge">${classes.length}</span>
        </button>
      </div>
    `;
  }

  // =========================================================================
  // TAB 1: HỌC SINH (KPIs + Search/Pills + Reminder + Paginated Table/Cards)
  // =========================================================================

  function computeStudentsViewData(ctx, st) {
    const data = ctx.appState.data || {};
    const allStudents = Array.isArray(data.students) ? data.students : [];
    const pendingRequests = getPendingRequests(data);
    const classes = getManagedClasses(data);

    if (
      st.selectedClass &&
      st.selectedClass !== 'ALL' &&
      !classes.some((c) => c.toUpperCase() === String(st.selectedClass).toUpperCase())
    ) {
      st.selectedClass = 'ALL';
    }

    const inScopeStudents =
      st.selectedClass === 'ALL'
        ? allStudents
        : allStudents.filter(
            (s) => String(s?.className || '').trim().toUpperCase() === String(st.selectedClass).toUpperCase()
          );

    const inScopePendingReqs =
      st.selectedClass === 'ALL'
        ? pendingRequests
        : pendingRequests.filter(
            (r) => String(r?.className || '').trim().toUpperCase() === String(st.selectedClass).toUpperCase()
          );

    let activeCount = 0;
    let neverCount = 0;
    let pendingStudentCount = 0;
    const neverEmails = [];

    inScopeStudents.forEach((s) => {
      const status = getStudentStatus(s);
      if (status === 'active') activeCount += 1;
      else if (status === 'pending') pendingStudentCount += 1;
      else {
        neverCount += 1;
        const em = getStudentEmail(s);
        if (em) neverEmails.push(em);
      }
    });

    const totalPendingInScope = pendingStudentCount + inScopePendingReqs.length;

    const q = normalizeText(st.search);
    const filteredStudents = q
      ? inScopeStudents.filter((s) => {
          const hay = normalizeText(
            `${s?.name || ''} ${getStudentEmail(s)} ${s?.sbd || ''} ${s?.code || ''} ${s?.className || ''}`
          );
          return hay.includes(q);
        })
      : inScopeStudents;

    const totalPages = Math.max(1, Math.ceil(filteredStudents.length / PAGE_SIZE));
    if (st.page > totalPages) st.page = totalPages;
    if (st.page < 1) st.page = 1;

    const startIdx = (st.page - 1) * PAGE_SIZE;
    const pageStudents = filteredStudents.slice(startIdx, startIdx + PAGE_SIZE);

    return {
      allStudents,
      classes,
      pendingRequests,
      inScopeStudents,
      activeCount,
      neverCount,
      neverEmails,
      totalPendingInScope,
      filteredStudents,
      pageStudents,
      totalPages,
      startIdx,
    };
  }

  function renderStatusPill(status) {
    if (status === 'active') {
      return `<span class="accadmin-st-pill is-active">Đã vào lớp</span>`;
    }
    if (status === 'pending') {
      return `<span class="accadmin-st-pill is-pending">Chờ duyệt</span>`;
    }
    return `<span class="accadmin-st-pill is-never">Chưa đăng nhập</span>`;
  }

  function renderStudentsListZoneHtml(ctx, st, viewData) {
    const { filteredStudents, pageStudents, totalPages, startIdx } = viewData;
    const selectedSet = new Set(st.selectedIds || []);
    const allPageSelected =
      pageStudents.length > 0 && pageStudents.every((s) => selectedSet.has(s.id));

    const bulkBarHtml =
      selectedSet.size > 0
        ? `
        <div class="accadmin-bulk-bar">
          <div>Đã chọn <strong>${selectedSet.size}</strong> học sinh</div>
          <div class="accadmin-bulk-actions">
            <button type="button" id="btn-acc-bulk-move" class="accadmin-btn-outline accadmin-btn-sm">
              ${ACC_ICONS.switchClass}
              <span>Đổi lớp</span>
            </button>
            <button type="button" id="btn-acc-bulk-delete" class="accadmin-btn-danger accadmin-btn-sm">
              ${ACC_ICONS.trash}
              <span>Xóa đã chọn</span>
            </button>
            <button type="button" id="btn-acc-bulk-clear" class="accadmin-btn-ghost accadmin-btn-sm">Bỏ chọn</button>
          </div>
        </div>
      `
        : '';

    if (!filteredStudents.length) {
      const emptyMsg = st.search
        ? `Không tìm thấy học sinh nào khớp với "${esc(ctx, st.search)}".`
        : st.selectedClass !== 'ALL'
        ? `Lớp ${esc(ctx, st.selectedClass)} chưa có học sinh nào. Bấm "+ Thêm học sinh" hoặc "Nhập từ Excel" để thêm.`
        : 'Chưa có học sinh nào trong hệ thống. Bấm "+ Thêm học sinh" hoặc "Nhập từ Excel" để bắt đầu.';
      return `
        ${bulkBarHtml}
        <div class="accadmin-empty">
          <p>${emptyMsg}</p>
        </div>
      `;
    }

    const desktopRows = pageStudents
      .map((student, idx) => {
        const stt = startIdx + idx + 1;
        const email = getStudentEmail(student);
        const sbd = String(student.sbd || student.code || '—');
        const status = getStudentStatus(student);
        const checked = selectedSet.has(student.id);
        const initials = getInitials(student.name);
        const toneCls = getAvatarToneClass(student.name || email || student.id);
        const menuOpen = st.openMenuStudentId === student.id;

        return `
          <tr data-student-row="${esc(ctx, student.id)}">
            <td>
              <input type="checkbox" class="accadmin-check" data-acc-select-id="${esc(ctx, student.id)}" ${checked ? 'checked' : ''} aria-label="Chọn ${esc(ctx, student.name)}" />
            </td>
            <td>${stt}</td>
            <td>
              <div class="accadmin-student-cell">
                <span class="accadmin-avatar ${toneCls}">${esc(ctx, initials)}</span>
                <span class="accadmin-student-name">${esc(ctx, student.name || 'Chưa có tên')}</span>
              </div>
            </td>
            <td>
              <span class="accadmin-student-email">${email ? esc(ctx, email) : 'Chưa có email'}</span>
            </td>
            <td><span class="accadmin-sbd">${esc(ctx, sbd)}</span></td>
            <td>
              <span class="accadmin-cls-pill">${esc(ctx, student.className || 'Chưa xếp lớp')}</span>
            </td>
            <td>${renderStatusPill(status)}</td>
            <td style="text-align:right;">
              <div class="accadmin-menu-wrap">
                <button type="button" class="accadmin-menu-btn" data-acc-menu-toggle="${esc(ctx, student.id)}" aria-label="Tác vụ cho ${esc(ctx, student.name)}" aria-expanded="${menuOpen}">
                  ${ACC_ICONS.more}
                </button>
                ${
                  menuOpen
                    ? `
                  <div class="accadmin-menu-pop" role="menu">
                    <button type="button" class="accadmin-menu-item" data-acc-edit-id="${esc(ctx, student.id)}">
                      ${ACC_ICONS.edit}
                      <span>Chỉnh sửa</span>
                    </button>
                    <button type="button" class="accadmin-menu-item" data-acc-move-id="${esc(ctx, student.id)}">
                      ${ACC_ICONS.switchClass}
                      <span>Đổi lớp</span>
                    </button>
                    <button type="button" class="accadmin-menu-item is-danger" data-acc-delete-id="${esc(ctx, student.id)}">
                      ${ACC_ICONS.trash}
                      <span>Xóa học sinh</span>
                    </button>
                  </div>
                `
                    : ''
                }
              </div>
            </td>
          </tr>
        `;
      })
      .join('');

    const mobileCards = pageStudents
      .map((student, idx) => {
        const stt = startIdx + idx + 1;
        const email = getStudentEmail(student);
        const sbd = String(student.sbd || student.code || '—');
        const status = getStudentStatus(student);
        const checked = selectedSet.has(student.id);
        const initials = getInitials(student.name);
        const toneCls = getAvatarToneClass(student.name || email || student.id);

        return `
          <div class="accadmin-mobile-card" data-student-card="${esc(ctx, student.id)}">
            <div class="accadmin-mcard-row1">
              <input type="checkbox" class="accadmin-check" data-acc-select-id="${esc(ctx, student.id)}" ${checked ? 'checked' : ''} aria-label="Chọn ${esc(ctx, student.name)}" />
              <span class="accadmin-avatar ${toneCls}">${esc(ctx, initials)}</span>
              <span class="accadmin-student-name" style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(ctx, student.name || 'Chưa có tên')}</span>
              <span class="accadmin-cls-pill">${esc(ctx, student.className || 'Chưa xếp lớp')}</span>
              ${renderStatusPill(status)}
            </div>
            <div class="accadmin-mcard-row2">
              <div class="accadmin-mcard-sub" style="min-width:0;flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">#${stt} · ${esc(ctx, sbd)}${email ? ` · ${esc(ctx, email)}` : ''}</div>
              <div class="accadmin-mcard-actions">
                <button type="button" class="accadmin-btn-outline accadmin-btn-sm" data-acc-edit-id="${esc(ctx, student.id)}">Sửa</button>
                <button type="button" class="accadmin-btn-outline accadmin-btn-sm" data-acc-move-id="${esc(ctx, student.id)}">Lớp</button>
                <button type="button" class="accadmin-btn-danger accadmin-btn-sm" data-acc-delete-id="${esc(ctx, student.id)}">Xóa</button>
              </div>
            </div>
          </div>
        `;
      })
      .join('');

    const pageButtons = [];
    for (let p = 1; p <= totalPages; p += 1) {
      if (totalPages <= 7 || p === 1 || p === totalPages || Math.abs(p - st.page) <= 1) {
        pageButtons.push(
          `<button type="button" class="accadmin-page-btn ${p === st.page ? 'is-active' : ''}" data-acc-page="${p}" aria-label="Trang ${p}">${p}</button>`
        );
      } else if (pageButtons[pageButtons.length - 1] !== '<span style="padding:0 4px;">…</span>') {
        pageButtons.push('<span style="padding:0 4px;">…</span>');
      }
    }

    const showingText =
      st.page === 1
        ? `Hiển thị ${pageStudents.length} / ${filteredStudents.length} học sinh`
        : `Hiển thị ${startIdx + 1}–${startIdx + pageStudents.length} / ${filteredStudents.length} học sinh`;

    return `
      ${bulkBarHtml}
      <div class="accadmin-table-wrap">
        <table class="accadmin-table">
          <thead>
            <tr>
              <th style="width:36px;">
                <input type="checkbox" id="acc-select-all-page" class="accadmin-check" ${allPageSelected ? 'checked' : ''} aria-label="Chọn tất cả trang này" />
              </th>
              <th style="width:52px;">STT</th>
              <th>HỌC SINH</th>
              <th>EMAIL GOOGLE</th>
              <th>SỐ BÁO DANH</th>
              <th>LỚP</th>
              <th>TRẠNG THÁI</th>
              <th style="width:44px;" aria-label="Tác vụ"></th>
            </tr>
          </thead>
          <tbody>${desktopRows}</tbody>
        </table>
      </div>

      <div class="accadmin-mobile-cards">${mobileCards}</div>

      <div class="accadmin-pager">
        <div>${showingText}</div>
        <div class="accadmin-page-btns">${pageButtons.join('')}</div>
      </div>
    `;
  }

  function renderStudentsTab(ctx, st) {
    const viewData = computeStudentsViewData(ctx, st);
    const { allStudents, classes, inScopeStudents, activeCount, neverCount, totalPendingInScope } = viewData;

    const totalLabel =
      st.selectedClass && st.selectedClass !== 'ALL'
        ? `Tổng học sinh lớp ${st.selectedClass}`
        : 'Tổng học sinh';

    const classCounts = {};
    allStudents.forEach((s) => {
      const k = String(s?.className || '').trim().toUpperCase();
      if (k) classCounts[k] = (classCounts[k] || 0) + 1;
    });

    const classPillsHtml = [
      ...classes.map((cls) => {
        const count = classCounts[cls.toUpperCase()] || 0;
        const active = st.selectedClass !== 'ALL' && String(st.selectedClass).toUpperCase() === cls.toUpperCase();
        return `
          <button type="button" class="accadmin-class-pill ${active ? 'is-active' : ''}" data-acc-class-filter="${esc(ctx, cls)}">
            ${esc(ctx, cls)} · ${count}
          </button>
        `;
      }),
      `
        <button type="button" class="accadmin-class-pill ${st.selectedClass === 'ALL' ? 'is-active' : ''}" data-acc-class-filter="ALL">
          Tất cả${classes.length > 0 ? ` · ${allStudents.length}` : ''}
        </button>
      `,
    ].join('');

    const reminderBannerHtml =
      neverCount > 0
        ? `
        <div class="accadmin-remind-banner">
          <div class="accadmin-remind-text">
            <span class="mob-hide"><strong>${neverCount} học sinh chưa đăng nhập lần nào.</strong>
            Gửi lời nhắc cho các em để vào lớp sớm.</span>
            <span class="mob-only"><strong>${neverCount} HS</strong> chưa vào lớp</span>
          </div>
          <button type="button" id="btn-acc-send-reminder" class="accadmin-btn-amber">
            <span class="mob-hide">Gửi lời nhắc (${neverCount})</span>
            <span class="mob-only">Nhắc (${neverCount})</span>
          </button>
        </div>
      `
        : '';

    return `
      <div class="accadmin-kpi-grid">
        <div class="accadmin-kpi-card">
          <div class="accadmin-kpi-val">${inScopeStudents.length}</div>
          <div class="accadmin-kpi-label"><span class="mob-hide">${esc(ctx, totalLabel)}</span><span class="mob-only">Tổng HS</span></div>
        </div>
        <div class="accadmin-kpi-card">
          <div class="accadmin-kpi-val">${activeCount}</div>
          <div class="accadmin-kpi-label"><span class="mob-hide">Đã vào lớp</span><span class="mob-only">Đã vào</span></div>
        </div>
        <div class="accadmin-kpi-card">
          <div class="accadmin-kpi-val">${neverCount}</div>
          <div class="accadmin-kpi-label"><span class="mob-hide">Chưa đăng nhập lần nào</span><span class="mob-only">Chưa vào</span></div>
        </div>
        <div class="accadmin-kpi-card">
          <div class="accadmin-kpi-val">${totalPendingInScope}</div>
          <div class="accadmin-kpi-label"><span class="mob-hide">Chờ cô duyệt</span><span class="mob-only">Chờ duyệt</span></div>
        </div>
      </div>

      <div class="accadmin-table-card">
        <div class="accadmin-toolbar">
          <div class="accadmin-search-wrap">
            <span class="accadmin-search-icon">${ACC_ICONS.search}</span>
            <input
              type="text"
              id="acc-search-input"
              class="accadmin-search-input"
              value="${esc(ctx, st.search || '')}"
              placeholder="Tìm theo tên hoặc email..."
              autocomplete="off"
            />
          </div>
          <div class="accadmin-class-pills mob-chip-rail">${classPillsHtml}</div>
        </div>

        ${reminderBannerHtml}

        <div id="acc-students-list-zone">
          ${renderStudentsListZoneHtml(ctx, st, viewData)}
        </div>
      </div>
    `;
  }

  // =========================================================================
  // TAB 2: CHỜ DUYỆT & MÃ THAM GIA LỚP
  // =========================================================================

  function renderCodeDigitBoxes(codeStr) {
    const clean = String(codeStr || '').trim().toUpperCase();
    let left = '';
    let right = '';
    if (clean.includes('-')) {
      const parts = clean.split('-');
      left = (parts[0] || '').slice(0, 4);
      right = (parts.slice(1).join('') || '').slice(0, 6);
    } else {
      left = clean.slice(0, 4);
      right = clean.slice(4, 10);
    }
    const leftChars = left.padEnd(4, '·').split('');
    const rightChars = right.padEnd(6, '·').split('');
    return `
      <div class="accadmin-code-digits" aria-label="Mã tham gia ${clean}">
        ${leftChars.map((ch) => `<span class="accadmin-code-box">${ch}</span>`).join('')}
        <span class="accadmin-code-dash" aria-hidden="true">-</span>
        ${rightChars.map((ch) => `<span class="accadmin-code-box">${ch}</span>`).join('')}
      </div>
    `;
  }

  function renderPendingTab(ctx, st) {
    const data = ctx.appState.data || {};
    const classes = getManagedClasses(data);
    const pendingRequests = getPendingRequests(data);

    let activeCodeClass = st.pendingCodeClass;
    if (
      !activeCodeClass ||
      !classes.some((c) => c.toUpperCase() === String(activeCodeClass).toUpperCase())
    ) {
      if (st.selectedClass && st.selectedClass !== 'ALL') {
        activeCodeClass = st.selectedClass;
      } else {
        activeCodeClass = classes[0] || '';
      }
      st.pendingCodeClass = activeCodeClass;
    }

    const codeRec = activeCodeClass ? getClassJoinCodeRecord(data, activeCodeClass) : null;

    let expiryDesc = 'Đang khởi tạo mã tham gia...';
    if (codeRec) {
      const used = Number(codeRec.usedCount || 0);
      const maxUses = Number(codeRec.maxUses || 45);
      let daysText = 'Không giới hạn ngày';
      if (codeRec.expiresAt) {
        const expMs = typeof codeRec.expiresAt === 'number' ? codeRec.expiresAt : Date.parse(codeRec.expiresAt);
        if (!Number.isNaN(expMs)) {
          const diffDays = Math.ceil((expMs - Date.now()) / 86400000);
          daysText = diffDays > 0 ? `Hết hạn sau ${diffDays} ngày` : 'Đã hết hạn';
        }
      }
      expiryDesc =
        codeRec.active === false
          ? `Đang tạm tắt · đã dùng ${used}/${maxUses} lượt`
          : `${daysText} · đã dùng ${used}/${maxUses} lượt`;
    }

    const pendingRowsHtml = pendingRequests.length
      ? pendingRequests
          .map((req) => {
            const fullName = String(req.name || req.email || 'Học sinh').trim();
            const initials = getInitials(fullName);
            const toneCls = getAvatarToneClass(fullName || req.id);
            const relTime = formatRelativeTimeVi(req.createdAtMs, req.createdAt);
            const googleName = String(req.googleDisplayName || '').trim();
            const showGoogleNick =
              googleName && googleName.toLowerCase() !== fullName.toLowerCase();
            const avatarHtml = req.avatarUrl
              ? `<img src="${esc(ctx, req.avatarUrl)}" alt="${esc(ctx, fullName)}" class="accadmin-pending-avatar-img" referrerpolicy="no-referrer" />`
              : `<span class="accadmin-avatar is-lg ${toneCls}">${esc(ctx, initials)}</span>`;
            return `
              <div class="accadmin-pending-card" data-pending-id="${esc(ctx, req.id)}">
                <div class="accadmin-pending-card-top">
                  <div class="accadmin-pending-info">
                    ${avatarHtml}
                    <div class="accadmin-pending-meta">
                      <div class="accadmin-pending-name-row">
                        <span class="accadmin-student-name">${esc(ctx, fullName)}</span>
                        ${
                          req.className
                            ? `<span class="accadmin-class-pill">Lớp ${esc(ctx, req.className)}</span>`
                            : ''
                        }
                      </div>
                      <div class="accadmin-pending-sub">
                        <span>${esc(ctx, req.email || '')}</span>
                        ${
                          showGoogleNick
                            ? `<span class="accadmin-pending-gnick">· Tên Google: ${esc(ctx, googleName)}</span>`
                            : ''
                        }
                      </div>
                      <div class="accadmin-pending-card-tags">
                        ${
                          req.joinCode
                            ? `<span class="accadmin-pending-code-chip">Mã ${esc(ctx, req.joinCode)}</span>`
                            : ''
                        }
                        <span class="accadmin-pending-time">${esc(ctx, relTime)}</span>
                      </div>
                    </div>
                  </div>
                  <div class="accadmin-pending-actions">
                    <button type="button" class="accadmin-btn-approve" data-acc-approve-id="${esc(ctx, req.id)}">
                      ${ACC_ICONS.check}
                      <span>Duyệt vào lớp</span>
                    </button>
                    <button type="button" class="accadmin-btn-reject" data-acc-reject-id="${esc(ctx, req.id)}">Từ chối</button>
                  </div>
                </div>
              </div>
            `;
          })
          .join('')
      : `
        <div class="accadmin-empty">
          <p style="font-weight:700;">Chưa có yêu cầu nào đang chờ duyệt.</p>
          <p class="mob-hide" style="font-size:0.84rem;">Khi học sinh nhập mã lớp và họ tên thật, yêu cầu sẽ hiện rõ tại đây để cô duyệt.</p>
        </div>
      `;

    const classSelectorHtml =
      classes.length > 1
        ? `
        <select id="acc-pending-class-select" class="accadmin-select" style="width:auto;min-width:120px;min-height:36px;padding:4px 12px;" aria-label="Chọn lớp cho mã tham gia">
          ${renderGroupedClassOptionsHtml(ctx, data, activeCodeClass, { prefixLabel: 'Lớp ' })}
        </select>
      `
        : '';

    const joinCodePanelBody = !activeCodeClass
      ? `
        <div class="accadmin-empty">
          <p style="font-weight:700;">Chưa có lớp học nào.</p>
          <p style="font-size:0.84rem;">Tạo lớp đầu tiên để sinh mã tham gia lớp cho học sinh.</p>
          <button type="button" id="btn-acc-pending-add-class" class="accadmin-btn-primary accadmin-btn-sm" style="margin-top:6px;">
            ${ACC_ICONS.plus}
            <span>Thêm lớp mới</span>
          </button>
        </div>
      `
      : `
        ${renderCodeDigitBoxes(codeRec ? codeRec.code : '')}
        <div class="accadmin-code-actions">
          <button type="button" id="btn-acc-copy-code" class="accadmin-btn-primary" ${!codeRec?.code ? 'disabled' : ''}>
            ${ACC_ICONS.copy}
            <span>Sao chép</span>
          </button>
          <button type="button" id="btn-acc-regen-code" class="accadmin-btn-outline">
            Tạo mã mới
          </button>
        </div>

        <div>
          <div class="accadmin-toggle-row">
            <div class="accadmin-toggle-copy">
              <div class="accadmin-toggle-title">Mã còn dùng được</div>
              <div class="accadmin-toggle-desc">${esc(ctx, expiryDesc)}</div>
            </div>
            <button
              type="button"
              role="switch"
              id="btn-acc-toggle-code-active"
              aria-checked="${codeRec ? codeRec.active !== false : true}"
              class="accadmin-switch ${codeRec && codeRec.active === false ? '' : 'is-on'}"
              aria-label="Bật hoặc tắt mã tham gia"
            ></button>
          </div>

          <div class="accadmin-toggle-row">
            <div class="accadmin-toggle-copy">
              <div class="accadmin-toggle-title">Cần cô duyệt trước khi vào lớp</div>
              <div class="accadmin-toggle-desc mob-hide">Khuyến nghị bật để tránh người lạ vào</div>
            </div>
            <button
              type="button"
              role="switch"
              id="btn-acc-toggle-require-approval"
              aria-checked="${codeRec ? codeRec.requireApproval !== false : true}"
              class="accadmin-switch ${codeRec && codeRec.requireApproval === false ? '' : 'is-on'}"
              aria-label="Yêu cầu cô duyệt trước khi vào lớp"
            ></button>
          </div>
        </div>
      `;

    return `
      <div class="accadmin-pending-grid">
        <div class="accadmin-card">
          <div class="accadmin-card-head">
            <div>
              <h3 class="accadmin-card-title">Đang chờ cô duyệt</h3>
              <p class="accadmin-card-sub mob-hide">Xem họ tên thật học sinh tự điền trước khi duyệt vào lớp.</p>
            </div>
            <span class="accadmin-pending-count-pill">${pendingRequests.length} chờ duyệt</span>
          </div>
          <div class="accadmin-pending-list">${pendingRowsHtml}</div>
          <div class="accadmin-pending-foot mob-hide">
            Học sinh được duyệt sẽ tự động nhận tên và vào lớp ${esc(ctx, activeCodeClass || 'học')} ngay lần đăng nhập tiếp theo.
          </div>
        </div>

        <div class="accadmin-card">
          <div class="accadmin-card-head">
            <div>
              <h3 class="accadmin-card-title">Mã tham gia lớp ${esc(ctx, activeCodeClass || '')}</h3>
              <p class="accadmin-card-sub mob-hide">Gửi mã này cho học sinh chưa có tên trong danh sách.</p>
            </div>
            ${classSelectorHtml}
          </div>
          ${joinCodePanelBody}
        </div>
      </div>
    `;
  }

  // =========================================================================
  // TAB 3: LỚP
  // =========================================================================

  function renderClassCard(ctx, data, cls, students, pendingRequests, hasGroups) {
    const clsUpper = cls.toUpperCase();
    const clsStudents = students.filter(
      (s) => String(s?.className || '').trim().toUpperCase() === clsUpper
    );
    const activeInCls = clsStudents.filter((s) => getStudentStatus(s) === 'active').length;
    const pendingInCls = pendingRequests.filter(
      (r) => String(r?.className || '').trim().toUpperCase() === clsUpper
    ).length;
    const codeRec = getClassJoinCodeRecord(data, cls);

    return `
      <div class="accadmin-class-card">
        <div class="accadmin-class-card-head">
          <div>
            <h3 class="accadmin-class-card-name">${esc(ctx, cls)}</h3>
            <div class="accadmin-class-card-stats">
              <span>${clsStudents.length} <span class="mob-hide">học sinh</span><span class="mob-only">HS</span></span>
              <span>·</span>
              <span>${activeInCls} <span class="mob-hide">đã vào lớp</span><span class="mob-only">đã vào</span></span>
            </div>
          </div>
          ${
            pendingInCls > 0
              ? `<span class="accadmin-st-pill is-pending">${pendingInCls} chờ duyệt</span>`
              : `<span class="accadmin-cls-pill">${esc(ctx, cls)}</span>`
          }
        </div>

        <div class="accadmin-class-card-code">
          ${ACC_ICONS.key}
          <span>${esc(ctx, codeRec?.code || 'Chưa tạo mã')}</span>
        </div>

        <div class="accadmin-class-card-actions">
          <button type="button" class="accadmin-btn-outline accadmin-btn-sm" data-acc-class-view="${esc(ctx, cls)}"><span class="mob-hide">Xem học sinh</span><span class="mob-only">Học sinh</span></button>
          <button type="button" class="accadmin-btn-outline accadmin-btn-sm" data-acc-class-code="${esc(ctx, cls)}"><span class="mob-hide">Mã tham gia</span><span class="mob-only">Mã lớp</span></button>
          ${
            hasGroups
              ? `<button type="button" class="accadmin-btn-outline accadmin-btn-sm" data-acc-class-group="${esc(ctx, cls)}"><span class="mob-hide">Xếp nhóm</span><span class="mob-only">Nhóm</span></button>`
              : ''
          }
          <button type="button" class="accadmin-btn-outline accadmin-btn-sm" data-acc-class-rename="${esc(ctx, cls)}">Đổi tên</button>
          <button type="button" class="accadmin-btn-danger accadmin-btn-sm" data-acc-class-delete="${esc(ctx, cls)}"><span class="mob-hide">Xóa lớp</span><span class="mob-only">Xóa</span></button>
        </div>
      </div>
    `;
  }

  function renderClassesTab(ctx, st) {
    const data = ctx.appState.data || {};
    const studioState = st || ensureStudioState(ctx);
    const classes = getManagedClasses(data);
    const students = Array.isArray(data.students) ? data.students : [];
    const pendingRequests = getPendingRequests(data);
    const { groups, ungrouped } = buildGroupedClassBuckets(data);
    const hasGroups = groups.length > 0;

    if (!hasGroups) {
      const quickBanner = `
        <div class="accadmin-folder-banner">
          <div class="accadmin-folder-banner-copy">
            <strong>Gom các lớp vào thư mục mẹ (VD: HIGH SCHOOL, CAMBRIDGE EXAMS)</strong>
            <span>Tạo thư mục mẹ để xếp gọn các lớp 1–12 vào HIGH SCHOOL, hoặc FCE, IELTS, MOVERS vào CAMBRIDGE EXAMS.</span>
          </div>
          <div class="accadmin-folder-banner-actions">
            <button type="button" class="accadmin-btn-outline accadmin-btn-sm" data-acc-quick-group="HIGH SCHOOL">+ HIGH SCHOOL</button>
            <button type="button" class="accadmin-btn-outline accadmin-btn-sm" data-acc-quick-group="CAMBRIDGE EXAMS">+ CAMBRIDGE EXAMS</button>
            <button type="button" id="btn-acc-banner-add-group" class="accadmin-btn-primary accadmin-btn-sm">+ Tự đặt tên thư mục</button>
          </div>
        </div>
      `;

      if (!classes.length) {
        return `
          ${quickBanner}
          <div class="accadmin-card">
            <div class="accadmin-empty">
              <p style="font-weight:700;">Chưa có lớp học nào.</p>
              <p class="mob-hide" style="font-size:0.86rem;">Tạo lớp đầu tiên (ví dụ: 12A1, 12A2, 11B3) để quản lý danh sách học sinh và mã tham gia.</p>
              <button type="button" id="btn-acc-empty-add-class" class="accadmin-btn-primary" style="margin-top:8px;">
                ${ACC_ICONS.plus}
                <span>Thêm lớp mới</span>
              </button>
            </div>
          </div>
        `;
      }

      const cards = classes.map((cls) => renderClassCard(ctx, data, cls, students, pendingRequests, false)).join('');
      return `${quickBanner}<div class="accadmin-class-grid">${cards}</div>`;
    }

    const renderSection = (groupObj, isUngrouped) => {
      const gid = isUngrouped ? '__ungrouped__' : groupObj.id;
      const gName = isUngrouped ? 'Chưa phân nhóm' : groupObj.name;
      const gClasses = groupObj.classes || [];
      const isCollapsed = Boolean(studioState.collapsedGroups?.[gid]);
      const clsUpperSet = new Set(gClasses.map((c) => c.toUpperCase()));
      const groupStudentCount = students.filter((s) =>
        clsUpperSet.has(String(s?.className || '').trim().toUpperCase())
      ).length;

      const bodyHtml = gClasses.length
        ? `<div class="accadmin-class-grid">${gClasses
            .map((cls) => renderClassCard(ctx, data, cls, students, pendingRequests, true))
            .join('')}</div>`
        : `<div class="accadmin-folder-empty">Chưa có lớp nào trong thư mục này. Bấm <strong>+ Thêm lớp</strong> hoặc <strong>Chọn lớp / Sửa</strong> để xếp lớp vào.</div>`;

      const actionsHtml = isUngrouped
        ? `
          <div class="accadmin-folder-actions">
            <button type="button" class="accadmin-btn-outline accadmin-btn-sm" data-acc-group-add-class="">+ Thêm lớp</button>
          </div>
        `
        : `
          <div class="accadmin-folder-actions">
            <button type="button" class="accadmin-btn-outline accadmin-btn-sm" data-acc-group-add-class="${esc(ctx, gid)}">+ Thêm lớp</button>
            <button type="button" class="accadmin-btn-outline accadmin-btn-sm" data-acc-group-edit="${esc(ctx, gid)}"><span class="mob-hide">Chọn lớp / Sửa</span><span class="mob-only">Sửa</span></button>
            <button type="button" class="accadmin-btn-danger accadmin-btn-sm" data-acc-group-delete="${esc(ctx, gid)}">Xóa</button>
          </div>
        `;

      return `
        <section class="accadmin-folder-section ${isUngrouped ? 'is-ungrouped' : ''} ${isCollapsed ? 'is-collapsed' : ''}" data-acc-group-id="${esc(ctx, gid)}">
          <div class="accadmin-folder-head" role="button" tabindex="0" aria-expanded="${!isCollapsed}" data-acc-group-toggle="${esc(ctx, gid)}">
            <div class="accadmin-folder-head-left">
              <span class="accadmin-folder-chevron">${ACC_ICONS.chevronDown}</span>
              <span class="accadmin-folder-icon">${ACC_ICONS.folder}</span>
              <h3 class="accadmin-folder-title">${esc(ctx, gName)}</h3>
              <span class="accadmin-folder-badge">${gClasses.length} lớp · ${groupStudentCount} HS</span>
            </div>
            ${actionsHtml}
          </div>
          <div class="accadmin-folder-body">${bodyHtml}</div>
        </section>
      `;
    };

    const sections = groups.map((g) => renderSection(g, false));
    if (ungrouped.length > 0) {
      sections.push(renderSection({ id: '__ungrouped__', name: 'Chưa phân nhóm', classes: ungrouped }, true));
    }
    return `<div class="accadmin-folder-stack">${sections.join('')}</div>`;
  }

  // =========================================================================
  // 3-STEP EXCEL IMPORT WIZARD (view === 'import')
  // =========================================================================

  function renderImportStepper(step) {
    const stepItem = (num, label) => {
      const stateCls = step > num ? 'is-done' : step === num ? 'is-active' : '';
      const iconOrNum = step > num ? ACC_ICONS.check : String(num);
      return `
        <div class="accadmin-step ${stateCls}">
          <span class="accadmin-step-dot">${iconOrNum}</span>
          <span>${label}</span>
        </div>
      `;
    };
    return `
      <div class="accadmin-stepper" role="list" aria-label="Tiến trình nhập Excel">
        ${stepItem(1, 'Tải file lên')}
        <span class="accadmin-step-line ${step > 1 ? 'is-done' : ''}" aria-hidden="true"></span>
        ${stepItem(2, 'Ghép cột dữ liệu')}
        <span class="accadmin-step-line ${step > 2 ? 'is-done' : ''}" aria-hidden="true"></span>
        ${stepItem(3, 'Kiểm tra & nạp học sinh')}
      </div>
    `;
  }

  function renderImportStep1(ctx, st) {
    const imp = st.importState;
    const classes = getManagedClasses(ctx.appState.data || {});
    if (!imp.targetClass && classes.length) {
      imp.targetClass = st.selectedClass !== 'ALL' ? st.selectedClass : classes[0];
    }

    const dataRowCount = getImportDataRows(imp).length;
    const colCount = (imp.headers || []).length;
    const hasFile = Boolean(imp.fileName && imp.rawRows && imp.rawRows.length > 0);

    const fileBoxHtml = hasFile
      ? `
        <div class="accadmin-file-done-card">
          <div class="accadmin-file-meta">
            <div class="accadmin-file-icon">${ACC_ICONS.excelBig}</div>
            <div style="min-width:0;">
              <div class="accadmin-file-name">${esc(ctx, imp.fileName)}</div>
              <div class="accadmin-file-sub">
                Đã đọc xong · ${dataRowCount} dòng · ${colCount} cột · ${imp.sheetCount || 1} trang tính
              </div>
            </div>
          </div>
          <button type="button" id="btn-acc-change-file" class="accadmin-btn-outline accadmin-btn-sm">Đổi file</button>
        </div>
      `
      : `
        <div id="acc-excel-dropzone" class="accadmin-dropzone" role="button" tabindex="0">
          <div class="accadmin-dropzone-icon">${ACC_ICONS.upload}</div>
          <div class="accadmin-dropzone-title">Chọn hoặc kéo thả file Excel (.xlsx, .csv) vào đây</div>
          <div class="accadmin-dropzone-sub">Hỗ trợ danh sách học sinh tiếng Việt chuẩn UTF-8, tự bỏ qua cột SĐT & Mật khẩu.</div>
        </div>
      `;

    const classChipsHtml = [
      ...classes.map((cls) => {
        const active = String(imp.targetClass || '').toUpperCase() === cls.toUpperCase();
        return `
          <button type="button" class="accadmin-class-pill ${active ? 'is-active' : ''}" data-acc-imp-class="${esc(ctx, cls)}">
            ${esc(ctx, cls)}
          </button>
        `;
      }),
      `<button type="button" id="btn-acc-imp-add-class" class="accadmin-class-pill is-dashed">+ Lớp mới</button>`,
    ].join('');

    return `
      <div class="accadmin-import-grid">
        <div class="accadmin-card">
          <h3 class="accadmin-card-title">File danh sách</h3>
          <input type="file" id="acc-excel-file-input" accept=".xlsx,.csv,.tsv" style="display:none;" />
          ${fileBoxHtml}

          <div style="display:flex;flex-direction:column;gap:8px;">
            <div class="accadmin-label">Nạp vào lớp</div>
            <div class="accadmin-class-pills">${classChipsHtml}</div>
          </div>

          <div>
            <div class="accadmin-toggle-row">
              <div class="accadmin-toggle-copy">
                <div class="accadmin-toggle-title">Dòng đầu tiên là tiêu đề cột</div>
                <div class="accadmin-toggle-desc">Bỏ qua dòng tiêu đề khi nạp</div>
              </div>
              <button type="button" role="switch" id="btn-acc-imp-header-row" aria-checked="${imp.hasHeaderRow}" class="accadmin-switch ${imp.hasHeaderRow ? 'is-on' : ''}"></button>
            </div>

            <div class="accadmin-toggle-row">
              <div class="accadmin-toggle-copy">
                <div class="accadmin-toggle-title">Cập nhật nếu email đã có trong hệ thống</div>
                <div class="accadmin-toggle-desc">Không tạo trùng học sinh cũ</div>
              </div>
              <button type="button" role="switch" id="btn-acc-imp-update-existing" aria-checked="${imp.updateExisting}" class="accadmin-switch ${imp.updateExisting ? 'is-on' : ''}"></button>
            </div>

            <div class="accadmin-toggle-row">
              <div class="accadmin-toggle-copy">
                <div class="accadmin-toggle-title">Gửi lời nhắc đăng nhập sau khi nạp</div>
                <div class="accadmin-toggle-desc">Gửi qua thông báo trên web, không gửi tin nhắn riêng</div>
              </div>
              <button type="button" role="switch" id="btn-acc-imp-send-reminder" aria-checked="${imp.sendLoginReminder}" class="accadmin-switch ${imp.sendLoginReminder ? 'is-on' : ''}"></button>
            </div>
          </div>
        </div>

        <div class="accadmin-import-col">
          <div class="accadmin-sample-card">
            <div>
              <h3 class="accadmin-card-title">File mẫu</h3>
              <p class="accadmin-card-sub">Các cột hệ thống nhận. Không cần đúng thứ tự.</p>
            </div>
            <div class="accadmin-sample-list">
              <div class="accadmin-sample-row">
                <span class="accadmin-sample-badge is-req">Bắt buộc</span>
                <span>Họ và tên</span>
              </div>
              <div class="accadmin-sample-row">
                <span class="accadmin-sample-badge is-req">Bắt buộc</span>
                <span>Email Google</span>
              </div>
              <div class="accadmin-sample-row">
                <span class="accadmin-sample-badge is-opt">Tùy chọn</span>
                <span>Ngày sinh, giới tính</span>
              </div>
              <div class="accadmin-sample-row">
                <span class="accadmin-sample-badge is-opt">Tùy chọn</span>
                <span>Số báo danh</span>
              </div>
              <div class="accadmin-sample-row">
                <span class="accadmin-sample-badge is-opt">Tùy chọn</span>
                <span>Lớp (nếu file có nhiều lớp)</span>
              </div>
            </div>
            <button type="button" id="btn-acc-download-sample" class="accadmin-btn-outline" style="width:100%;">
              ${ACC_ICONS.download}
              <span>Tải file Excel mẫu</span>
            </button>
          </div>

          <div class="accadmin-privacy-callout">
            <strong>Bảo vệ thông tin học sinh.</strong> Web không cần số điện thoại và mật khẩu. Hệ thống sẽ bỏ qua hai cột này khi nạp. Nên xóa chúng khỏi file trước khi lưu trữ.
          </div>
        </div>
      </div>

      <div class="accadmin-footer-bar">
        <div class="accadmin-footer-right">
          <button type="button" id="btn-acc-imp-cancel" class="accadmin-btn-outline">Hủy</button>
          <button type="button" id="btn-acc-imp-to-step2" class="accadmin-btn-primary" ${!hasFile || dataRowCount === 0 ? 'disabled' : ''}>
            <span>Tiếp tục: Ghép cột</span>
            ${ACC_ICONS.chevronRight}
          </button>
        </div>
      </div>
    `;
  }

  function renderImportStep2(ctx, st) {
    const imp = st.importState;
    syncImportHeadersAndMap(imp, false);
    const headers = imp.headers || [];
    const dataRows = getImportDataRows(imp);
    const previewRows = dataRows.slice(0, 4);

    let mappedCount = 0;
    const skippedNames = [];

    const FIELD_OPTIONS = [
      { value: 'ignore', label: 'Không nhập' },
      { value: 'name', label: 'Họ và tên' },
      { value: 'email', label: 'Email Google' },
      { value: 'dob', label: 'Ngày sinh' },
      { value: 'gender', label: 'Giới tính' },
      { value: 'sbd', label: 'Số báo danh' },
      { value: 'className', label: 'Lớp' },
    ];

    const mapRowsHtml = headers
      .map((hdr, idx) => {
        const val = imp.columnMap[String(idx)] || 'ignore';
        const secSkip = isSecurityHeader(hdr);
        if (val !== 'ignore') mappedCount += 1;
        else skippedNames.push(hdr);

        let tagHtml = `<span class="accadmin-map-tag is-skip">Không dùng</span>`;
        if (val === 'name' || val === 'email') {
          tagHtml = `<span class="accadmin-map-tag is-req">Bắt buộc</span>`;
        } else if (val !== 'ignore') {
          tagHtml = `<span class="accadmin-map-tag is-auto">Tự nhận</span>`;
        } else if (secSkip) {
          tagHtml = `<span class="accadmin-map-tag is-sec">Bỏ qua để bảo mật</span>`;
        }

        const optionsHtml = FIELD_OPTIONS.map(
          (opt) => `<option value="${opt.value}" ${val === opt.value ? 'selected' : ''}>${opt.label}</option>`
        ).join('');

        return `
          <div class="accadmin-map-row">
            <span class="accadmin-col-badge">${indexToColLetters(idx)}</span>
            <span class="accadmin-map-src">${esc(ctx, hdr)}</span>
            <span class="accadmin-map-arrow" aria-hidden="true">→</span>
            <select class="accadmin-map-select ${val === 'ignore' ? 'is-skip' : ''}" data-acc-map-col="${idx}" aria-label="Ghép cột ${esc(ctx, hdr)}">
              ${optionsHtml}
            </select>
            ${tagHtml}
          </div>
        `;
      })
      .join('');

    const colName = getMappedColIdx(imp.columnMap, 'name');
    const colEmail = getMappedColIdx(imp.columnMap, 'email');
    const colDob = getMappedColIdx(imp.columnMap, 'dob');

    const previewBodyHtml = previewRows.length
      ? previewRows
          .map((row) => {
            const pName = colName >= 0 ? row[colName] || '—' : '—';
            const pEmail = colEmail >= 0 ? row[colEmail] || '—' : '—';
            const pDob = colDob >= 0 ? row[colDob] || '—' : '—';
            return `
              <tr>
                <td style="font-weight:700;">${esc(ctx, pName)}</td>
                <td>${esc(ctx, pEmail)}</td>
                <td>${esc(ctx, pDob)}</td>
              </tr>
            `;
          })
          .join('')
      : `<tr><td colspan="3" style="text-align:center;">Không có dòng dữ liệu để xem trước.</td></tr>`;

    const skippedSummaryText = skippedNames.length
      ? `<strong>Hệ thống bỏ qua ${skippedNames.length} cột:</strong> ${esc(
          ctx,
          skippedNames.slice(0, 5).join(', ')
        )}${skippedNames.length > 5 ? '...' : ''}. Học sinh không còn dùng mật khẩu riêng. Các em đăng nhập bằng Google.`
      : 'Tất cả các cột đã được ghép. Học sinh sẽ đăng nhập bằng Google, không cần mật khẩu riêng.';

    return `
      <div class="accadmin-import-grid">
        <div class="accadmin-card">
          <div class="accadmin-card-head">
            <h3 class="accadmin-card-title">Ghép cột trong file với thông tin trên web</h3>
            <span class="accadmin-auto-badge">Tự nhận ${mappedCount}/${headers.length} cột</span>
          </div>

          <div class="accadmin-map-table">
            <div class="accadmin-map-head">
              <span>CỘT</span>
              <span>TIÊU ĐỀ TRONG FILE</span>
              <span></span>
              <span>THÔNG TIN TRÊN WEB</span>
              <span></span>
            </div>
            ${mapRowsHtml}
          </div>
        </div>

        <div class="accadmin-import-col">
          <div class="accadmin-card">
            <h3 class="accadmin-card-title">Xem trước 4 dòng đầu</h3>
            <div class="accadmin-preview-wrap">
              <table class="accadmin-preview-table">
                <thead>
                  <tr>
                    <th>HỌ VÀ TÊN</th>
                    <th>EMAIL</th>
                    <th>NGÀY SINH</th>
                  </tr>
                </thead>
                <tbody>${previewBodyHtml}</tbody>
              </table>
            </div>
          </div>

          <div class="accadmin-warn-note">${skippedSummaryText}</div>
        </div>
      </div>

      <div class="accadmin-footer-bar">
        <button type="button" id="btn-acc-imp-back-step1" class="accadmin-btn-outline">
          ${ACC_ICONS.chevronLeft}
          <span>Quay lại</span>
        </button>
        <div class="accadmin-footer-right">
          <button type="button" id="btn-acc-imp-to-step3" class="accadmin-btn-primary">
            <span>Tiếp tục: Kiểm tra</span>
            ${ACC_ICONS.chevronRight}
          </button>
        </div>
      </div>
    `;
  }

  function renderImportStep3(ctx, st) {
    const imp = st.importState;
    const summary = evaluateImportRows(ctx);
    const targetClsLabel = imp.targetClass || 'học';

    const errorsSectionHtml =
      summary.issueRows.length > 0
        ? `
        <div class="accadmin-card">
          <div class="accadmin-card-head">
            <h3 class="accadmin-card-title">${summary.issueRows.length} dòng cần xem lại</h3>
            <button type="button" id="btn-acc-download-errors" class="accadmin-btn-outline accadmin-btn-sm">
              ${ACC_ICONS.download}
              <span>Tải danh sách lỗi</span>
            </button>
          </div>
          <div class="accadmin-error-list">
            ${summary.issueRows
              .map((row) => {
                const pillCls = row.errorType === 'warn' ? 'is-warn' : 'is-err';
                const editVal = row.editField === 'name' ? row.name : row.email;
                const placeholder = row.editField === 'name' ? 'Nhập họ và tên...' : 'Nhập email...';
                return `
                  <div class="accadmin-error-row" data-error-row="${row.rowNum}">
                    <span class="accadmin-row-num">Dòng ${row.rowNum}</span>
                    <span class="accadmin-error-name">${esc(ctx, row.name || '(Chưa có tên)')}</span>
                    <span class="accadmin-error-pill ${pillCls}">${esc(ctx, row.errorText)}</span>
                    <div class="accadmin-error-fix">
                      <input
                        type="text"
                        class="accadmin-input"
                        data-acc-fix-input="${row.rowNum}"
                        data-acc-fix-field="${row.editField}"
                        value="${esc(ctx, editVal)}"
                        placeholder="${placeholder}"
                        aria-label="Sửa ${row.editField === 'name' ? 'họ tên' : 'email'} dòng ${row.rowNum}"
                      />
                      <button type="button" class="accadmin-btn-outline accadmin-btn-sm" data-acc-apply-fix="${row.rowNum}">Sửa</button>
                      <button type="button" class="accadmin-btn-outline accadmin-btn-sm" data-acc-skip-row="${row.rowNum}">Bỏ qua dòng</button>
                    </div>
                  </div>
                `;
              })
              .join('')}
          </div>
        </div>
      `
        : `
        <div class="accadmin-file-done-card">
          <div class="accadmin-file-meta">
            <div class="accadmin-file-icon">${ACC_ICONS.check}</div>
            <div>
              <div class="accadmin-file-name">Tất cả ${summary.validRows.length} dòng đều hợp lệ!</div>
              <div class="accadmin-file-sub">Bấm nút bên dưới để nạp danh sách vào lớp ${esc(ctx, targetClsLabel)}.</div>
            </div>
          </div>
        </div>
      `;

    const commitBtnsHtml =
      summary.issueRows.length > 0
        ? `
          <button type="button" id="btn-acc-fix-all-hint" class="accadmin-btn-outline">
            Sửa hết rồi nạp ${summary.activeRows} học sinh
          </button>
          <button type="button" id="btn-acc-commit-import" class="accadmin-btn-primary" ${summary.validRows.length === 0 ? 'disabled' : ''}>
            Bỏ qua dòng lỗi và nạp ${summary.validRows.length} học sinh
          </button>
        `
        : `
          <button type="button" id="btn-acc-commit-import" class="accadmin-btn-primary" ${summary.validRows.length === 0 ? 'disabled' : ''}>
            Nạp ${summary.validRows.length} học sinh vào lớp
          </button>
        `;

    return `
      <div class="accadmin-kpi-grid">
        <div class="accadmin-kpi-card is-green">
          <div class="accadmin-kpi-val">${summary.validNewRows.length}</div>
          <div class="accadmin-kpi-label">Sẵn sàng nạp mới</div>
        </div>
        <div class="accadmin-kpi-card is-neutral">
          <div class="accadmin-kpi-val">${summary.validUpdateRows.length}</div>
          <div class="accadmin-kpi-label">Đã có, sẽ cập nhật</div>
        </div>
        <div class="accadmin-kpi-card is-amber">
          <div class="accadmin-kpi-val">${summary.issueRows.length}</div>
          <div class="accadmin-kpi-label">Cần xem lại</div>
        </div>
        <div class="accadmin-kpi-card is-neutral">
          <div class="accadmin-kpi-val">${summary.totalRows}</div>
          <div class="accadmin-kpi-label">Tổng số dòng trong file</div>
        </div>
      </div>

      ${errorsSectionHtml}

      <div class="accadmin-privacy-callout">
        Nạp xong, học sinh nào có email trong danh sách sẽ vào được lớp <strong>${esc(ctx, targetClsLabel)}</strong> khi đăng nhập Google. Học sinh chưa có tên trong danh sách sẽ bị chặn.
      </div>

      <div class="accadmin-footer-bar">
        <button type="button" id="btn-acc-imp-back-step2" class="accadmin-btn-outline">
          ${ACC_ICONS.chevronLeft}
          <span>Quay lại</span>
        </button>
        <div class="accadmin-footer-right">${commitBtnsHtml}</div>
      </div>
    `;
  }

  function renderImportWizard(ctx, st) {
    const imp = st.importState;
    const step = Number(imp.step || 1);
    const totalRows = (imp.resolvedRows || []).length || getImportDataRows(imp).length;

    let sub = 'Tải file danh sách lớp của cô Mai, hệ thống tự đọc và nạp vào lớp.';
    if (step === 2) sub = 'Hệ thống đã tự nhận cột. Kiểm tra lại trước khi tiếp tục.';
    else if (step === 3) {
      sub = `Đã kiểm tra xong ${totalRows} dòng. Sửa các dòng có vấn đề hoặc bỏ qua để nạp phần còn lại.`;
    }

    let stepBody = '';
    if (step === 1) stepBody = renderImportStep1(ctx, st);
    else if (step === 2) stepBody = renderImportStep2(ctx, st);
    else stepBody = renderImportStep3(ctx, st);

    return `
      <div class="accadmin-shell">
        <div class="accadmin-header">
          <div class="accadmin-header-copy">
            <h2 class="accadmin-title">Nhập học sinh từ Excel</h2>
            <p class="accadmin-subtitle">${esc(ctx, sub)}</p>
          </div>
        </div>
        ${renderImportStepper(step)}
        ${stepBody}
      </div>
    `;
  }

  // =========================================================================
  // MAIN RENDER ENTRYPOINT
  // =========================================================================

  function render(ctx) {
    const st = ensureStudioState(ctx);
    if (st.view === 'import') {
      return renderImportWizard(ctx, st);
    }

    const data = ctx.appState.data || {};
    const classes = getManagedClasses(data);
    const students = Array.isArray(data.students) ? data.students : [];
    const pendingRequests = getPendingRequests(data);

    let tabBody = '';
    if (st.tab === 'pending') tabBody = renderPendingTab(ctx, st);
    else if (st.tab === 'classes') tabBody = renderClassesTab(ctx, st);
    else tabBody = renderStudentsTab(ctx, st);

    return `
      <div class="accadmin-shell">
        ${renderMainHeaderAndTabs(ctx, st, classes, students, pendingRequests)}
        ${tabBody}
      </div>
    `;
  }

  // =========================================================================
  // MODALS: ADD / EDIT STUDENT, MOVE CLASS, ADD / RENAME CLASS
  // =========================================================================

  function openStudentEditorModal(ctx, existingStudent = null) {
    const st = ensureStudioState(ctx);
    const data = ctx.appState.data || {};
    const classes = getManagedClasses(data);
    const isEdit = Boolean(existingStudent);
    const defaultCls =
      existingStudent?.className ||
      (st.selectedClass !== 'ALL' ? st.selectedClass : classes[0] || '');

    const bodyHtml = `
      <div class="accadmin-modal-scope">
        <form id="acc-student-form" style="display:flex;flex-direction:column;gap:14px;">
          <div class="accadmin-form-grid">
            <div class="accadmin-field">
              <label class="accadmin-label" for="acc-stu-name">Họ và tên *</label>
              <input type="text" id="acc-stu-name" class="accadmin-input" value="${esc(ctx, existingStudent?.name || '')}" placeholder="VD: Nguyễn Minh An" required />
            </div>
            <div class="accadmin-field">
              <label class="accadmin-label" for="acc-stu-email">Email Google *</label>
              <input type="email" id="acc-stu-email" class="accadmin-input" value="${esc(ctx, getStudentEmail(existingStudent))}" placeholder="VD: minhan.2009@gmail.com" required />
            </div>
            <div class="accadmin-field">
              <label class="accadmin-label" for="acc-stu-class">Lớp</label>
              <input type="text" id="acc-stu-class" list="acc-stu-class-list" class="accadmin-input" value="${esc(ctx, defaultCls)}" placeholder="VD: 12A1" />
              <datalist id="acc-stu-class-list">
                ${classes.map((c) => `<option value="${esc(ctx, c)}"></option>`).join('')}
              </datalist>
            </div>
            <div class="accadmin-field">
              <label class="accadmin-label" for="acc-stu-sbd">Số báo danh</label>
              <input type="text" id="acc-stu-sbd" class="accadmin-input" value="${esc(ctx, existingStudent?.sbd || existingStudent?.code || '')}" placeholder="Tự tạo nếu bỏ trống" />
            </div>
            <div class="accadmin-field">
              <label class="accadmin-label" for="acc-stu-dob">Ngày sinh</label>
              <input type="text" id="acc-stu-dob" class="accadmin-input" value="${esc(ctx, existingStudent?.dob || '')}" placeholder="VD: 16/06/2009" />
            </div>
            <div class="accadmin-field">
              <label class="accadmin-label" for="acc-stu-gender">Giới tính</label>
              <select id="acc-stu-gender" class="accadmin-select">
                <option value="">-- Chọn --</option>
                <option value="Nam" ${existingStudent?.gender === 'Nam' ? 'selected' : ''}>Nam</option>
                <option value="Nữ" ${existingStudent?.gender === 'Nữ' ? 'selected' : ''}>Nữ</option>
                <option value="Khác" ${existingStudent?.gender === 'Khác' ? 'selected' : ''}>Khác</option>
              </select>
            </div>
          </div>

          <div class="accadmin-privacy-callout">
            Học sinh đăng nhập trực tiếp bằng <strong>tài khoản Google</strong> này, không cần mật khẩu riêng.
          </div>

          <div class="accadmin-footer-bar">
            <div class="accadmin-footer-right">
              <button type="button" id="btn-acc-stu-cancel" class="accadmin-btn-outline">Hủy</button>
              <button type="submit" id="btn-acc-stu-save" class="accadmin-btn-primary">
                ${isEdit ? 'Lưu thay đổi' : 'Thêm học sinh'}
              </button>
            </div>
          </div>
        </form>
      </div>
    `;

    ctx.openModal(isEdit ? 'Chỉnh sửa học sinh' : 'Thêm học sinh mới', bodyHtml, 'max-w-lg');
    const cancelBtn = document.getElementById('btn-acc-stu-cancel');
    if (cancelBtn) cancelBtn.onclick = () => ctx.closeModal();

    const form = document.getElementById('acc-student-form');
    if (form) {
      form.onsubmit = async (e) => {
        e.preventDefault();
        const name = String(document.getElementById('acc-stu-name')?.value || '').trim();
        const email = normalizeEmail(document.getElementById('acc-stu-email')?.value || '');
        const className = String(document.getElementById('acc-stu-class')?.value || '').trim();
        const sbdInput = String(document.getElementById('acc-stu-sbd')?.value || '').trim();
        const dob = String(document.getElementById('acc-stu-dob')?.value || '').trim();
        const gender = String(document.getElementById('acc-stu-gender')?.value || '').trim();

        if (!name) {
          ctx.showToast('Vui lòng nhập họ và tên học sinh.', 'warning');
          return;
        }
        if (!isValidEmail(email)) {
          ctx.showToast('Vui lòng nhập địa chỉ Email Google hợp lệ.', 'warning');
          return;
        }

        if (!Array.isArray(ctx.appState.data.students)) ctx.appState.data.students = [];
        const duplicate = ctx.appState.data.students.find(
          (s) => s.id !== existingStudent?.id && getStudentEmail(s) === email
        );
        if (duplicate) {
          ctx.showToast(`Email ${email} đã thuộc về học sinh "${duplicate.name}".`, 'warning');
          return;
        }

        if (className) ensureClassInData(ctx.appState.data, className);

        if (isEdit) {
          existingStudent.name = name;
          existingStudent.email = email;
          existingStudent.className = className || existingStudent.className || '';
          existingStudent.sbd = sbdInput || existingStudent.sbd || '';
          existingStudent.dob = dob;
          existingStudent.gender = gender;
        } else {
          const finalCls = className || classes[0] || '12A1';
          const sbd = sbdInput || generateNextSbd(ctx.appState.data.students);
          ctx.appState.data.students.push({
            id: createStudentId(),
            code: generateNextStudentCode(ctx.appState.data.students),
            sbd,
            name,
            email,
            dob,
            gender,
            className: finalCls,
            status: 'never_logged_in',
            createdAt: formatVnDateTime(new Date()),
          });
          ensureClassInData(ctx.appState.data, finalCls);
        }

        const saveBtn = document.getElementById('btn-acc-stu-save');
        if (saveBtn) saveBtn.disabled = true;
        const ok = await ctx.saveState();
        ctx.closeModal();
        if (ok) {
          ctx.showToast(isEdit ? `Đã cập nhật thông tin ${name}.` : `Đã thêm học sinh ${name} vào lớp!`, 'success');
        }
        ctx.render();
      };
    }
  }

  function openMoveClassModal(ctx, studentIds) {
    const ids = Array.isArray(studentIds) ? studentIds : [studentIds];
    const data = ctx.appState.data || {};
    const classes = getManagedClasses(data);
    if (!ids.length) return;

    const bodyHtml = `
      <div class="accadmin-modal-scope">
        <form id="acc-move-class-form" style="display:flex;flex-direction:column;gap:14px;">
          <p class="accadmin-card-sub">Chọn lớp mới cho <strong>${ids.length}</strong> học sinh đã chọn:</p>
          <div class="accadmin-field">
            <label class="accadmin-label" for="acc-move-target-class">Lớp đích *</label>
            <input type="text" id="acc-move-target-class" list="acc-move-class-list" class="accadmin-input" value="${esc(ctx, classes[0] || '')}" placeholder="VD: 12A2" required />
            <datalist id="acc-move-class-list">
              ${classes.map((c) => `<option value="${esc(ctx, c)}"></option>`).join('')}
            </datalist>
          </div>
          <div class="accadmin-footer-bar">
            <div class="accadmin-footer-right">
              <button type="button" id="btn-acc-move-cancel" class="accadmin-btn-outline">Hủy</button>
              <button type="submit" class="accadmin-btn-primary">Chuyển lớp</button>
            </div>
          </div>
        </form>
      </div>
    `;

    ctx.openModal('Đổi lớp học sinh', bodyHtml, 'max-w-md');
    const cancelBtn = document.getElementById('btn-acc-move-cancel');
    if (cancelBtn) cancelBtn.onclick = () => ctx.closeModal();
    const form = document.getElementById('acc-move-class-form');
    if (form) {
      form.onsubmit = async (e) => {
        e.preventDefault();
        const target = String(document.getElementById('acc-move-target-class')?.value || '').trim();
        if (!target) {
          ctx.showToast('Vui lòng nhập tên lớp đích.', 'warning');
          return;
        }
        ensureClassInData(ctx.appState.data, target);
        const idSet = new Set(ids);
        (ctx.appState.data.students || []).forEach((s) => {
          if (idSet.has(s.id)) s.className = target;
        });
        const st = ensureStudioState(ctx);
        st.selectedIds = [];
        const ok = await ctx.saveState();
        ctx.closeModal();
        if (ok) ctx.showToast(`Đã chuyển ${ids.length} học sinh sang lớp ${target}.`, 'success');
        ctx.render();
      };
    }
  }

  function openGroupModal(ctx, existingGroup = null, presetName = '') {
    const data = ctx.appState.data || {};
    const managed = getManagedClasses(data);
    const allGroups = getClassGroups(data);
    const isEdit = Boolean(existingGroup && existingGroup.id);
    const currentSet = new Set(
      (existingGroup && Array.isArray(existingGroup.classes) ? existingGroup.classes : []).map((c) =>
        c.toUpperCase()
      )
    );

    const otherOwnerByCls = new Map();
    allGroups.forEach((g) => {
      if (isEdit && g.id === existingGroup.id) return;
      g.classes.forEach((c) => otherOwnerByCls.set(c.toUpperCase(), g.name));
    });

    const checklistHtml = managed.length
      ? `
        <div class="accadmin-field">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <label class="accadmin-label" style="margin:0;">Chọn các lớp thuộc thư mục này (${managed.length} lớp)</label>
            <div style="display:flex;gap:6px;">
              <button type="button" id="btn-acc-grp-pick-all" class="accadmin-btn-outline accadmin-btn-sm">Chọn tất cả</button>
              <button type="button" id="btn-acc-grp-clear-all" class="accadmin-btn-outline accadmin-btn-sm">Bỏ chọn</button>
            </div>
          </div>
          ${
            managed.length > 6
              ? `<input type="text" id="acc-grp-filter-input" class="accadmin-input" placeholder="Tìm nhanh tên lớp (VD: ENGLISH, IELTS...)..." style="min-height:36px;font-size:0.84rem;" />`
              : ''
          }
          <div id="acc-group-checklist" class="accadmin-group-checklist">
            ${managed
              .map((cls) => {
                const clsUpper = cls.toUpperCase();
                const checked = currentSet.has(clsUpper);
                const otherGroup = otherOwnerByCls.get(clsUpper);
                return `
                  <label class="accadmin-group-check-item" data-grp-cls-label="${esc(ctx, cls.toLowerCase())}">
                    <input type="checkbox" class="acc-grp-cls-cb" value="${esc(ctx, cls)}" ${checked ? 'checked' : ''} />
                    <span class="accadmin-group-check-name">${esc(ctx, cls)}</span>
                    ${
                      otherGroup
                        ? `<span class="accadmin-group-check-meta">đang ở: ${esc(ctx, otherGroup)}</span>`
                        : ''
                    }
                  </label>
                `;
              })
              .join('')}
          </div>
        </div>
      `
      : `
        <p style="font-size:0.84rem;color:var(--accadmin-muted);margin:0;">
          Chưa có lớp nào. Sau khi tạo thư mục, cô có thể bấm <strong>+ Thêm lớp</strong> ngay trong thư mục này.
        </p>
      `;

    const bodyHtml = `
      <div class="accadmin-modal-scope">
        <form id="acc-group-form" style="display:flex;flex-direction:column;gap:14px;">
          <div class="accadmin-field">
            <label class="accadmin-label" for="acc-group-name">Tên thư mục mẹ *</label>
            <input type="text" id="acc-group-name" class="accadmin-input" value="${esc(ctx, existingGroup?.name || presetName || '')}" placeholder="VD: HIGH SCHOOL, CAMBRIDGE EXAMS..." required />
          </div>
          ${checklistHtml}
          <div class="accadmin-footer-bar">
            <div class="accadmin-footer-right">
              <button type="button" id="btn-acc-grp-cancel" class="accadmin-btn-outline">Hủy</button>
              <button type="submit" class="accadmin-btn-primary">${isEdit ? 'Lưu thư mục' : 'Tạo thư mục'}</button>
            </div>
          </div>
        </form>
      </div>
    `;
    ctx.openModal(isEdit ? `Chỉnh sửa thư mục ${existingGroup.name}` : 'Tạo thư mục mẹ mới', bodyHtml, 'max-w-lg');

    const cancelBtn = document.getElementById('btn-acc-grp-cancel');
    if (cancelBtn) cancelBtn.onclick = () => ctx.closeModal();

    const pickAll = document.getElementById('btn-acc-grp-pick-all');
    if (pickAll) {
      pickAll.onclick = () => {
        document.querySelectorAll('#acc-group-checklist .accadmin-group-check-item').forEach((row) => {
          if (row.style.display === 'none') return;
          const cb = row.querySelector('.acc-grp-cls-cb');
          if (cb) cb.checked = true;
        });
      };
    }

    const clearAll = document.getElementById('btn-acc-grp-clear-all');
    if (clearAll) {
      clearAll.onclick = () => {
        document.querySelectorAll('#acc-group-checklist .acc-grp-cls-cb').forEach((cb) => {
          cb.checked = false;
        });
      };
    }

    const filterInput = document.getElementById('acc-grp-filter-input');
    if (filterInput) {
      filterInput.oninput = () => {
        const q = String(filterInput.value || '').trim().toLowerCase();
        document.querySelectorAll('#acc-group-checklist .accadmin-group-check-item').forEach((row) => {
          const lbl = row.getAttribute('data-grp-cls-label') || '';
          row.style.display = !q || lbl.includes(q) ? '' : 'none';
        });
      };
    }

    const form = document.getElementById('acc-group-form');
    if (form) {
      form.onsubmit = async (e) => {
        e.preventDefault();
        const name = String(document.getElementById('acc-group-name')?.value || '').trim();
        if (!name) {
          ctx.showToast('Vui lòng nhập tên thư mục mẹ.', 'warning');
          return;
        }
        const groupsList = ensureClassGroupsArray(ctx.appState.data);
        const dup = groupsList.find(
          (g) =>
            g &&
            String(g.name || '').trim().toUpperCase() === name.toUpperCase() &&
            (!isEdit || String(g.id || '').trim() !== String(existingGroup.id || '').trim())
        );
        if (dup) {
          ctx.showToast(`Thư mục "${name}" đã tồn tại.`, 'warning');
          return;
        }

        const chosen = Array.from(document.querySelectorAll('#acc-group-checklist .acc-grp-cls-cb:checked'))
          .map((cb) => String(cb.value || '').trim())
          .filter(Boolean);
        const chosenUpper = new Set(chosen.map((c) => c.toUpperCase()));

        // Enforce 1 parent folder per child class
        groupsList.forEach((g) => {
          if (!g || typeof g !== 'object') return;
          if (isEdit && String(g.id || '').trim() === String(existingGroup.id || '').trim()) return;
          const prev = Array.isArray(g.classes) ? g.classes : [];
          g.classes = prev.filter((c) => !chosenUpper.has(String(c || '').trim().toUpperCase()));
        });

        if (isEdit) {
          const target = groupsList.find((g) => g && String(g.id || '').trim() === String(existingGroup.id || '').trim());
          if (target) {
            target.name = name;
            target.classes = chosen;
          }
        } else {
          groupsList.push({
            id: `grp_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
            name,
            classes: chosen,
          });
        }

        const ok = await ctx.saveState();
        ctx.closeModal();
        if (ok) ctx.showToast(isEdit ? `Đã cập nhật thư mục ${name}.` : `Đã tạo thư mục ${name}!`, 'success');
        ctx.render();
      };
    }
  }

  function openMoveClassGroupModal(ctx, className) {
    const data = ctx.appState.data || {};
    const groups = getClassGroups(data);
    const currentGroup = getClassGroupForClass(data, className);
    const bodyHtml = `
      <div class="accadmin-modal-scope">
        <form id="acc-move-cls-group-form" style="display:flex;flex-direction:column;gap:14px;">
          <div class="accadmin-field">
            <label class="accadmin-label" for="acc-move-cls-group-select">Chọn thư mục mẹ cho lớp ${esc(ctx, className)}</label>
            <select id="acc-move-cls-group-select" class="accadmin-select">
              <option value="" ${!currentGroup ? 'selected' : ''}>Chưa phân nhóm</option>
              ${groups
                .map(
                  (g) =>
                    `<option value="${esc(ctx, g.id)}" ${currentGroup && currentGroup.id === g.id ? 'selected' : ''}>${esc(ctx, g.name)}</option>`
                )
                .join('')}
            </select>
          </div>
          <div class="accadmin-footer-bar">
            <div class="accadmin-footer-right">
              <button type="button" id="btn-acc-move-grp-cancel" class="accadmin-btn-outline">Hủy</button>
              <button type="submit" class="accadmin-btn-primary">Lưu xếp nhóm</button>
            </div>
          </div>
        </form>
      </div>
    `;
    ctx.openModal(`Xếp nhóm cho ${className}`, bodyHtml, 'max-w-md');
    const cancelBtn = document.getElementById('btn-acc-move-grp-cancel');
    if (cancelBtn) cancelBtn.onclick = () => ctx.closeModal();
    const form = document.getElementById('acc-move-cls-group-form');
    if (form) {
      form.onsubmit = async (e) => {
        e.preventDefault();
        const nextGroupId = String(document.getElementById('acc-move-cls-group-select')?.value || '').trim();
        setClassGroupForClass(ctx.appState.data, className, nextGroupId);
        const ok = await ctx.saveState();
        ctx.closeModal();
        if (ok) {
          const targetGrp = groups.find((g) => g.id === nextGroupId);
          ctx.showToast(
            targetGrp
              ? `Đã xếp ${className} vào thư mục ${targetGrp.name}.`
              : `Đã chuyển ${className} về Chưa phân nhóm.`,
            'success'
          );
        }
        ctx.render();
      };
    }
  }

  function openAddClassModal(ctx, onAdded = null, presetGroupId = '') {
    const groups = getClassGroups(ctx.appState.data || {});
    const groupSelectHtml = groups.length
      ? `
        <div class="accadmin-field">
          <label class="accadmin-label" for="acc-new-class-group">Thuộc thư mục mẹ</label>
          <select id="acc-new-class-group" class="accadmin-select">
            <option value="" ${!presetGroupId ? 'selected' : ''}>Chưa phân nhóm</option>
            ${groups
              .map(
                (g) =>
                  `<option value="${esc(ctx, g.id)}" ${presetGroupId === g.id ? 'selected' : ''}>${esc(ctx, g.name)}</option>`
              )
              .join('')}
          </select>
        </div>
      `
      : '';
    const bodyHtml = `
      <div class="accadmin-modal-scope">
        <form id="acc-add-class-form" style="display:flex;flex-direction:column;gap:14px;">
          <div class="accadmin-field">
            <label class="accadmin-label" for="acc-new-class-name">Tên lớp mới *</label>
            <input type="text" id="acc-new-class-name" class="accadmin-input" placeholder="VD: 12A1, 12A2, 11B3..." required />
          </div>
          ${groupSelectHtml}
          <div class="accadmin-footer-bar">
            <div class="accadmin-footer-right">
              <button type="button" id="btn-acc-cls-cancel" class="accadmin-btn-outline">Hủy</button>
              <button type="submit" class="accadmin-btn-primary">Tạo lớp</button>
            </div>
          </div>
        </form>
      </div>
    `;
    ctx.openModal('Thêm lớp học mới', bodyHtml, 'max-w-md');
    const cancelBtn = document.getElementById('btn-acc-cls-cancel');
    if (cancelBtn) cancelBtn.onclick = () => ctx.closeModal();
    const form = document.getElementById('acc-add-class-form');
    if (form) {
      form.onsubmit = async (e) => {
        e.preventDefault();
        const name = String(document.getElementById('acc-new-class-name')?.value || '').trim();
        if (!name) {
          ctx.showToast('Vui lòng nhập tên lớp.', 'warning');
          return;
        }
        const existing = getManagedClasses(ctx.appState.data || {});
        if (existing.some((c) => c.toUpperCase() === name.toUpperCase())) {
          ctx.showToast(`Lớp "${name}" đã tồn tại.`, 'warning');
          return;
        }
        ensureClassInData(ctx.appState.data, name);
        const chosenGroupId = String(document.getElementById('acc-new-class-group')?.value || presetGroupId || '').trim();
        if (chosenGroupId) {
          setClassGroupForClass(ctx.appState.data, name, chosenGroupId);
        }
        const ok = await ctx.saveState();
        ctx.closeModal();
        if (ok) ctx.showToast(`Đã thêm lớp ${name}!`, 'success');
        if (typeof onAdded === 'function') onAdded(name);
        ctx.render();
      };
    }
  }

  function openRenameClassModal(ctx, oldClassName) {
    const groups = getClassGroups(ctx.appState.data || {});
    const currentGroup = getClassGroupForClass(ctx.appState.data || {}, oldClassName);
    const groupSelectHtml = groups.length
      ? `
        <div class="accadmin-field">
          <label class="accadmin-label" for="acc-rename-class-group">Thuộc thư mục mẹ</label>
          <select id="acc-rename-class-group" class="accadmin-select">
            <option value="" ${!currentGroup ? 'selected' : ''}>Chưa phân nhóm</option>
            ${groups
              .map(
                (g) =>
                  `<option value="${esc(ctx, g.id)}" ${currentGroup && currentGroup.id === g.id ? 'selected' : ''}>${esc(ctx, g.name)}</option>`
              )
              .join('')}
          </select>
        </div>
      `
      : '';
    const bodyHtml = `
      <div class="accadmin-modal-scope">
        <form id="acc-rename-class-form" style="display:flex;flex-direction:column;gap:14px;">
          <div class="accadmin-field">
            <label class="accadmin-label" for="acc-rename-class-input">Tên mới cho lớp ${esc(ctx, oldClassName)}</label>
            <input type="text" id="acc-rename-class-input" class="accadmin-input" value="${esc(ctx, oldClassName)}" required />
          </div>
          ${groupSelectHtml}
          <div class="accadmin-footer-bar">
            <div class="accadmin-footer-right">
              <button type="button" id="btn-acc-rename-cancel" class="accadmin-btn-outline">Hủy</button>
              <button type="submit" class="accadmin-btn-primary">Lưu thay đổi</button>
            </div>
          </div>
        </form>
      </div>
    `;
    ctx.openModal('Đổi tên lớp', bodyHtml, 'max-w-md');
    const cancelBtn = document.getElementById('btn-acc-rename-cancel');
    if (cancelBtn) cancelBtn.onclick = () => ctx.closeModal();
    const form = document.getElementById('acc-rename-class-form');
    if (form) {
      form.onsubmit = async (e) => {
        e.preventDefault();
        const rawNextName = String(document.getElementById('acc-rename-class-input')?.value || '').trim();
        const nextName = rawNextName || oldClassName;
        const nextGroupEl = document.getElementById('acc-rename-class-group');
        const nextGroupId = nextGroupEl ? String(nextGroupEl.value || '').trim() : currentGroup?.id || '';
        const prevGroupId = currentGroup?.id || '';
        if (nextName === oldClassName && nextGroupId === prevGroupId) {
          ctx.closeModal();
          return;
        }
        const data = ctx.appState.data;
        const oldUpper = oldClassName.toUpperCase();
        if (nextName !== oldClassName) {
          if (Array.isArray(data.classInfo?.classes)) {
            data.classInfo.classes = data.classInfo.classes.map((c) =>
              String(c || '').trim().toUpperCase() === oldUpper ? nextName : c
            );
          }
          if (Array.isArray(data.classInfo?.classGroups)) {
            data.classInfo.classGroups.forEach((g) => {
              if (!g || !Array.isArray(g.classes)) return;
              g.classes = g.classes.map((c) =>
                String(c || '').trim().toUpperCase() === oldUpper ? nextName : c
              );
            });
          }
          if (Array.isArray(data.classes)) {
            data.classes = data.classes.map((c) =>
              String(c || '').trim().toUpperCase() === oldUpper ? nextName : c
            );
          }
          (data.students || []).forEach((s) => {
            if (String(s?.className || '').trim().toUpperCase() === oldUpper) s.className = nextName;
          });
          (data.joinRequests || []).forEach((r) => {
            if (String(r?.className || '').trim().toUpperCase() === oldUpper) r.className = nextName;
          });
          if (data.classJoinCodes && data.classJoinCodes[oldClassName]) {
            data.classJoinCodes[nextName] = data.classJoinCodes[oldClassName];
            delete data.classJoinCodes[oldClassName];
          }
        }
        if (nextGroupEl && nextGroupId !== prevGroupId) {
          setClassGroupForClass(data, nextName, nextGroupId);
        }
        const st = ensureStudioState(ctx);
        if (st.selectedClass.toUpperCase() === oldUpper) st.selectedClass = nextName;
        if (st.pendingCodeClass.toUpperCase() === oldUpper) st.pendingCodeClass = nextName;
        const ok = await ctx.saveState();
        ctx.closeModal();
        if (ok) {
          ctx.showToast(
            nextName !== oldClassName
              ? `Đã đổi tên lớp ${oldClassName} → ${nextName}.`
              : `Đã cập nhật nhóm cho lớp ${nextName}.`,
            'success'
          );
        }
        ctx.render();
      };
    }
  }

  // =========================================================================
  // EVENT BINDING
  // =========================================================================

  function bindStudentsListZone(ctx, st) {
    const zone = document.getElementById('acc-students-list-zone');
    if (!zone) return;

    const selectAll = document.getElementById('acc-select-all-page');
    if (selectAll) {
      selectAll.onchange = () => {
        const viewData = computeStudentsViewData(ctx, st);
        const set = new Set(st.selectedIds || []);
        viewData.pageStudents.forEach((s) => {
          if (selectAll.checked) set.add(s.id);
          else set.delete(s.id);
        });
        st.selectedIds = Array.from(set);
        updateStudentsListInPlace(ctx, st);
      };
    }

    zone.querySelectorAll('[data-acc-select-id]').forEach((cb) => {
      cb.onchange = () => {
        const id = cb.getAttribute('data-acc-select-id');
        const set = new Set(st.selectedIds || []);
        if (cb.checked) set.add(id);
        else set.delete(id);
        st.selectedIds = Array.from(set);
        updateStudentsListInPlace(ctx, st);
      };
    });

    const bulkMove = document.getElementById('btn-acc-bulk-move');
    if (bulkMove) {
      bulkMove.onclick = () => openMoveClassModal(ctx, st.selectedIds);
    }

    const bulkDelete = document.getElementById('btn-acc-bulk-delete');
    if (bulkDelete) {
      bulkDelete.onclick = () => {
        const count = (st.selectedIds || []).length;
        if (!count) return;
        ctx.openConfirmModal({
          title: `Xóa ${count} học sinh?`,
          message: `Bạn có chắc muốn xóa ${count} học sinh đã chọn khỏi danh sách? Các em sẽ không thể đăng nhập bằng Google cho đến khi được thêm lại.`,
          confirmLabel: 'Xóa đã chọn',
          danger: true,
          onConfirm: async () => {
            const removeSet = new Set(st.selectedIds || []);
            ctx.appState.data.students = (ctx.appState.data.students || []).filter(
              (s) => !removeSet.has(s.id)
            );
            st.selectedIds = [];
            const ok = await ctx.saveState();
            if (ok) ctx.showToast(`Đã xóa ${count} học sinh.`, 'success');
            ctx.render();
          },
        });
      };
    }

    const bulkClear = document.getElementById('btn-acc-bulk-clear');
    if (bulkClear) {
      bulkClear.onclick = () => {
        st.selectedIds = [];
        updateStudentsListInPlace(ctx, st);
      };
    }

    zone.querySelectorAll('[data-acc-menu-toggle]').forEach((btn) => {
      btn.onclick = (e) => {
        e.stopPropagation();
        const id = btn.getAttribute('data-acc-menu-toggle');
        st.openMenuStudentId = st.openMenuStudentId === id ? null : id;
        updateStudentsListInPlace(ctx, st);
      };
    });

    zone.querySelectorAll('[data-acc-edit-id]').forEach((btn) => {
      btn.onclick = (e) => {
        e.stopPropagation();
        const id = btn.getAttribute('data-acc-edit-id');
        st.openMenuStudentId = null;
        const student = (ctx.appState.data.students || []).find((s) => s.id === id);
        if (student) openStudentEditorModal(ctx, student);
      };
    });

    zone.querySelectorAll('[data-acc-move-id]').forEach((btn) => {
      btn.onclick = (e) => {
        e.stopPropagation();
        const id = btn.getAttribute('data-acc-move-id');
        st.openMenuStudentId = null;
        openMoveClassModal(ctx, [id]);
      };
    });

    zone.querySelectorAll('[data-acc-delete-id]').forEach((btn) => {
      btn.onclick = (e) => {
        e.stopPropagation();
        const id = btn.getAttribute('data-acc-delete-id');
        st.openMenuStudentId = null;
        const student = (ctx.appState.data.students || []).find((s) => s.id === id);
        if (!student) return;
        ctx.openConfirmModal({
          title: 'Xóa học sinh khỏi lớp?',
          message: `Xóa "${student.name}" (${getStudentEmail(student) || 'không có email'}) khỏi lớp ${student.className || ''}?`,
          confirmLabel: 'Xóa học sinh',
          danger: true,
          onConfirm: async () => {
            ctx.appState.data.students = (ctx.appState.data.students || []).filter((s) => s.id !== id);
            st.selectedIds = (st.selectedIds || []).filter((x) => x !== id);
            const ok = await ctx.saveState();
            if (ok) ctx.showToast(`Đã xóa học sinh ${student.name}.`, 'success');
            ctx.render();
          },
        });
      };
    });

    zone.querySelectorAll('[data-acc-page]').forEach((btn) => {
      btn.onclick = () => {
        st.page = Number(btn.getAttribute('data-acc-page') || 1);
        st.openMenuStudentId = null;
        updateStudentsListInPlace(ctx, st);
      };
    });
  }

  function updateStudentsListInPlace(ctx, st) {
    const zone = document.getElementById('acc-students-list-zone');
    if (!zone) {
      ctx.render();
      return;
    }
    const viewData = computeStudentsViewData(ctx, st);
    zone.innerHTML = renderStudentsListZoneHtml(ctx, st, viewData);
    bindStudentsListZone(ctx, st);
  }

  async function ensureJoinCodeForClass(ctx, className) {
    if (!className || !ctx.apiFetch) return;
    const key = className.toUpperCase();
    if (ensuredJoinCodeAttempted.has(key)) return;
    ensuredJoinCodeAttempted.add(key);

    const res = await ctx.apiFetch('/api/class/join-code', {
      method: 'POST',
      body: { className, action: 'ensure' },
    });
    if (res && res.ok && res.joinCode) {
      if (!ctx.appState.data.classJoinCodes || typeof ctx.appState.data.classJoinCodes !== 'object') {
        ctx.appState.data.classJoinCodes = {};
      }
      ctx.appState.data.classJoinCodes[className] = res.joinCode;
      ctx.render();
    }
  }

  function bindImportWizard(ctx, st) {
    const imp = st.importState;
    const step = Number(imp.step || 1);

    if (step === 1) {
      const fileInput = document.getElementById('acc-excel-file-input');
      const handleFile = async (file) => {
        if (!file) return;
        try {
          const parsed = await parseSpreadsheetFile(file);
          imp.fileName = parsed.fileName;
          imp.sheetCount = parsed.sheetCount;
          imp.rawRows = parsed.rawRows;
          imp.columnMap = {};
          imp.resolvedRows = [];
          imp.skippedRows = {};
          syncImportHeadersAndMap(imp, true);
          ctx.showToast(`Đã đọc xong file ${parsed.fileName}!`, 'success');
          ctx.render();
        } catch (err) {
          ctx.showToast(err?.message || 'Không thể đọc file Excel này.', 'error');
        }
      };

      if (fileInput) {
        fileInput.onchange = () => {
          const file = fileInput.files && fileInput.files[0];
          if (file) handleFile(file);
          fileInput.value = '';
        };
      }

      const dropzone = document.getElementById('acc-excel-dropzone');
      if (dropzone) {
        dropzone.onclick = () => fileInput && fileInput.click();
        dropzone.onkeydown = (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            if (fileInput) fileInput.click();
          }
        };
        dropzone.ondragover = (e) => {
          e.preventDefault();
          dropzone.classList.add('is-dragover');
        };
        dropzone.ondragleave = () => dropzone.classList.remove('is-dragover');
        dropzone.ondrop = (e) => {
          e.preventDefault();
          dropzone.classList.remove('is-dragover');
          const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
          if (file) handleFile(file);
        };
      }

      const changeFileBtn = document.getElementById('btn-acc-change-file');
      if (changeFileBtn) changeFileBtn.onclick = () => fileInput && fileInput.click();

      document.querySelectorAll('[data-acc-imp-class]').forEach((btn) => {
        btn.onclick = () => {
          imp.targetClass = btn.getAttribute('data-acc-imp-class') || '';
          ctx.render();
        };
      });

      const addClassBtn = document.getElementById('btn-acc-imp-add-class');
      if (addClassBtn) {
        addClassBtn.onclick = () => {
          openAddClassModal(ctx, (created) => {
            imp.targetClass = created;
          });
        };
      }

      const hdrToggle = document.getElementById('btn-acc-imp-header-row');
      if (hdrToggle) {
        hdrToggle.onclick = () => {
          imp.hasHeaderRow = !imp.hasHeaderRow;
          syncImportHeadersAndMap(imp, true);
          ctx.render();
        };
      }

      const updToggle = document.getElementById('btn-acc-imp-update-existing');
      if (updToggle) {
        updToggle.onclick = () => {
          imp.updateExisting = !imp.updateExisting;
          ctx.render();
        };
      }

      const remToggle = document.getElementById('btn-acc-imp-send-reminder');
      if (remToggle) {
        remToggle.onclick = () => {
          imp.sendLoginReminder = !imp.sendLoginReminder;
          ctx.render();
        };
      }

      const sampleBtn = document.getElementById('btn-acc-download-sample');
      if (sampleBtn) {
        sampleBtn.onclick = async () => {
          await downloadSampleStudentExcel();
          ctx.showToast('Đã tải file Excel mẫu (Mau-Danh-Sach-Hoc-Sinh.xlsx).', 'success');
        };
      }

      const cancelBtn = document.getElementById('btn-acc-imp-cancel');
      if (cancelBtn) {
        cancelBtn.onclick = () => {
          st.view = 'main';
          ctx.render();
        };
      }

      const nextBtn = document.getElementById('btn-acc-imp-to-step2');
      if (nextBtn) {
        nextBtn.onclick = () => {
          if (!imp.rawRows.length) {
            ctx.showToast('Vui lòng tải file Excel lên trước.', 'warning');
            return;
          }
          syncImportHeadersAndMap(imp, false);
          imp.step = 2;
          ctx.render();
        };
      }
      return;
    }

    if (step === 2) {
      document.querySelectorAll('[data-acc-map-col]').forEach((sel) => {
        sel.onchange = () => {
          const colIdx = String(sel.getAttribute('data-acc-map-col'));
          const nextField = sel.value;
          if (nextField !== 'ignore') {
            Object.keys(imp.columnMap).forEach((k) => {
              if (k !== colIdx && imp.columnMap[k] === nextField) {
                imp.columnMap[k] = 'ignore';
              }
            });
          }
          imp.columnMap[colIdx] = nextField;
          ctx.render();
        };
      });

      const backBtn = document.getElementById('btn-acc-imp-back-step1');
      if (backBtn) {
        backBtn.onclick = () => {
          imp.step = 1;
          ctx.render();
        };
      }

      const nextBtn = document.getElementById('btn-acc-imp-to-step3');
      if (nextBtn) {
        nextBtn.onclick = () => {
          if (getMappedColIdx(imp.columnMap, 'name') < 0) {
            ctx.showToast('Vui lòng ghép cột bắt buộc: Họ và tên.', 'warning');
            return;
          }
          if (getMappedColIdx(imp.columnMap, 'email') < 0) {
            ctx.showToast('Vui lòng ghép cột bắt buộc: Email Google.', 'warning');
            return;
          }
          buildResolvedRowsFromMapping(imp);
          imp.step = 3;
          ctx.render();
        };
      }
      return;
    }

    if (step === 3) {
      const dlErrBtn = document.getElementById('btn-acc-download-errors');
      if (dlErrBtn) {
        dlErrBtn.onclick = async () => {
          const summary = evaluateImportRows(ctx);
          await downloadImportErrorsExcel(summary.issueRows);
          ctx.showToast('Đã tải danh sách lỗi (Danh-Sach-Loi-Nhap-Excel.xlsx).', 'success');
        };
      }

      const applyFixForRow = (rowNum) => {
        const input = document.querySelector(`[data-acc-fix-input="${rowNum}"]`);
        if (!input) return;
        const field = input.getAttribute('data-acc-fix-field') || 'email';
        const val = String(input.value || '').trim();
        const target = (imp.resolvedRows || []).find((r) => r.rowNum === rowNum);
        if (!target) return;
        if (field === 'name') target.name = val;
        else target.email = val;

        const nextSummary = evaluateImportRows(ctx);
        const stillError = nextSummary.issueRows.find((r) => r.rowNum === rowNum);
        if (stillError) {
          ctx.showToast(`Dòng ${rowNum}: ${stillError.errorText}`, 'warning');
        } else {
          ctx.showToast(`Đã sửa xong dòng ${rowNum}!`, 'success');
        }
        ctx.render();
      };

      document.querySelectorAll('[data-acc-apply-fix]').forEach((btn) => {
        btn.onclick = () => applyFixForRow(Number(btn.getAttribute('data-acc-apply-fix')));
      });

      document.querySelectorAll('[data-acc-fix-input]').forEach((inp) => {
        inp.onkeydown = (e) => {
          if (e.key === 'Enter') {
            e.preventDefault();
            applyFixForRow(Number(inp.getAttribute('data-acc-fix-input')));
          }
        };
      });

      document.querySelectorAll('[data-acc-skip-row]').forEach((btn) => {
        btn.onclick = () => {
          const rowNum = Number(btn.getAttribute('data-acc-skip-row'));
          imp.skippedRows[rowNum] = true;
          ctx.render();
        };
      });

      const backBtn = document.getElementById('btn-acc-imp-back-step2');
      if (backBtn) {
        backBtn.onclick = () => {
          imp.step = 2;
          ctx.render();
        };
      }

      const fixAllHintBtn = document.getElementById('btn-acc-fix-all-hint');
      if (fixAllHintBtn) {
        fixAllHintBtn.onclick = () => {
          const firstInput = document.querySelector('[data-acc-fix-input]');
          if (firstInput) {
            firstInput.focus();
            firstInput.select();
          }
          ctx.showToast('Hãy nhập giá trị đúng và bấm "Sửa" cho từng dòng lỗi bên trên.', 'info');
        };
      }

      const commitBtn = document.getElementById('btn-acc-commit-import');
      if (commitBtn) {
        commitBtn.onclick = async () => {
          const summary = evaluateImportRows(ctx);
          if (!summary.validRows.length) {
            ctx.showToast('Không có dòng hợp lệ nào để nạp.', 'warning');
            return;
          }
          commitBtn.disabled = true;

          if (!Array.isArray(ctx.appState.data.students)) ctx.appState.data.students = [];
          const existingByEmail = new Map();
          ctx.appState.data.students.forEach((s) => {
            const em = getStudentEmail(s);
            if (em) existingByEmail.set(em, s);
          });

          const classes = getManagedClasses(ctx.appState.data);
          const fallbackClass = imp.targetClass || classes[0] || '12A1';
          const importedEmails = [];
          let addedCount = 0;
          let updatedCount = 0;

          summary.validRows.forEach((row) => {
            const cls = String(row.className || fallbackClass).trim() || fallbackClass;
            ensureClassInData(ctx.appState.data, cls);
            const email = normalizeEmail(row.email);
            const existing = existingByEmail.get(email);

            if (existing) {
              existing.name = row.name || existing.name;
              existing.className = cls;
              if (row.dob) existing.dob = row.dob;
              if (row.gender) existing.gender = row.gender;
              if (row.sbd) existing.sbd = row.sbd;
              updatedCount += 1;
            } else {
              const newStu = {
                id: createStudentId(),
                code: generateNextStudentCode(ctx.appState.data.students),
                sbd: row.sbd || generateNextSbd(ctx.appState.data.students),
                name: row.name,
                email,
                dob: row.dob || '',
                gender: row.gender || '',
                className: cls,
                status: 'never_logged_in',
                createdAt: formatVnDateTime(new Date()),
              };
              ctx.appState.data.students.push(newStu);
              existingByEmail.set(email, newStu);
              addedCount += 1;
              importedEmails.push(email);
            }
          });

          const ok = await ctx.saveState();
          if (ok && imp.sendLoginReminder && importedEmails.length > 0 && ctx.apiFetch) {
            ctx.apiFetch('/api/students/remind-login', {
              method: 'POST',
              body: {
                className: imp.targetClass || '',
                studentEmails: importedEmails,
              },
            }).catch(() => {});
          }

          const finalTargetClass = imp.targetClass || 'ALL';
          st.importState = createInitialImportState();
          st.view = 'main';
          st.tab = 'students';
          st.selectedClass = finalTargetClass;
          st.page = 1;
          ctx.render();

          if (ok) {
            const parts = [];
            if (addedCount > 0) parts.push(`thêm mới ${addedCount}`);
            if (updatedCount > 0) parts.push(`cập nhật ${updatedCount}`);
            ctx.showToast(`Đã nạp danh sách thành công (${parts.join(', ')} học sinh)!`, 'success');
          }
        };
      }
    }
  }

  function bind(ctx) {
    const st = ensureStudioState(ctx);

    if (docMenuOutsideHandler) {
      document.removeEventListener('click', docMenuOutsideHandler);
      docMenuOutsideHandler = null;
    }

    if (st.view === 'import') {
      bindImportWizard(ctx, st);
      return;
    }

    // 3 sub-tab switchers (students | pending | classes)
    document.querySelectorAll('[data-acc-tab]').forEach((btn) => {
      btn.onclick = () => {
        const nextTab = btn.getAttribute('data-acc-tab');
        if (['students', 'pending', 'classes'].includes(nextTab) && st.tab !== nextTab) {
          st.tab = nextTab;
          st.openMenuStudentId = null;
          ctx.render();
        }
      };
    });

    const openImportBtn = document.getElementById('btn-acc-open-import');
    if (openImportBtn) {
      openImportBtn.onclick = () => {
        const classes = getManagedClasses(ctx.appState.data || {});
        st.importState = createInitialImportState();
        st.importState.targetClass = st.selectedClass !== 'ALL' ? st.selectedClass : classes[0] || '';
        st.view = 'import';
        ctx.render();
      };
    }

    const addStudentBtn = document.getElementById('btn-acc-add-student');
    if (addStudentBtn) {
      addStudentBtn.onclick = () => openStudentEditorModal(ctx, null);
    }

    const addClassBtn = document.getElementById('btn-acc-add-class');
    if (addClassBtn) {
      addClassBtn.onclick = () => openAddClassModal(ctx);
    }

    if (st.tab === 'students') {
      const searchInput = document.getElementById('acc-search-input');
      if (searchInput) {
        let composing = false;
        searchInput.addEventListener('compositionstart', () => {
          composing = true;
        });
        searchInput.addEventListener('compositionend', () => {
          composing = false;
          st.search = searchInput.value;
          st.page = 1;
          updateStudentsListInPlace(ctx, st);
        });
        searchInput.addEventListener('input', () => {
          if (composing) return;
          st.search = searchInput.value;
          st.page = 1;
          updateStudentsListInPlace(ctx, st);
        });
      }

      document.querySelectorAll('[data-acc-class-filter]').forEach((btn) => {
        btn.onclick = () => {
          st.selectedClass = btn.getAttribute('data-acc-class-filter') || 'ALL';
          st.page = 1;
          st.selectedIds = [];
          st.openMenuStudentId = null;
          ctx.render();
        };
      });

      const remindBtn = document.getElementById('btn-acc-send-reminder');
      if (remindBtn) {
        remindBtn.onclick = async () => {
          const viewData = computeStudentsViewData(ctx, st);
          if (!viewData.neverCount) return;
          remindBtn.disabled = true;
          const res = await ctx.apiFetch('/api/students/remind-login', {
            method: 'POST',
            body: {
              className: st.selectedClass === 'ALL' ? '' : st.selectedClass,
              studentEmails: viewData.neverEmails,
            },
          });
          remindBtn.disabled = false;
          if (res && res.ok) {
            ctx.showToast(
              `Đã ghi nhận lời nhắc đăng nhập cho ${res.count || viewData.neverCount} học sinh!`,
              'success'
            );
          } else {
            ctx.showToast(res?.error || 'Không thể gửi lời nhắc lúc này.', 'error');
          }
        };
      }

      bindStudentsListZone(ctx, st);

      docMenuOutsideHandler = (e) => {
        if (!st.openMenuStudentId) return;
        if (!e.target.closest('.accadmin-menu-wrap')) {
          st.openMenuStudentId = null;
          updateStudentsListInPlace(ctx, st);
        }
      };
      document.addEventListener('click', docMenuOutsideHandler);
      return;
    }

    if (st.tab === 'pending') {
      const data = ctx.appState.data || {};
      const activeCodeClass = st.pendingCodeClass;

      if (activeCodeClass && !getClassJoinCodeRecord(data, activeCodeClass)) {
        ensureJoinCodeForClass(ctx, activeCodeClass);
      }

      const approveAllBtn = document.getElementById('btn-acc-approve-all');
      if (approveAllBtn) {
        approveAllBtn.onclick = async () => {
          const pending = getPendingRequests(ctx.appState.data || {});
          if (!pending.length) return;
          approveAllBtn.disabled = true;
          const res = await ctx.apiFetch('/api/join/approve', {
            method: 'POST',
            body: { approveAll: true },
          });
          if (res && res.ok) {
            await refreshStateFromServer(ctx);
            ctx.showToast(`Đã duyệt tất cả ${res.approvedCount || pending.length} học sinh vào lớp!`, 'success');
            ctx.render();
          } else {
            approveAllBtn.disabled = false;
            ctx.showToast(res?.error || 'Không thể duyệt yêu cầu lúc này.', 'error');
          }
        };
      }

      document.querySelectorAll('[data-acc-approve-id]').forEach((btn) => {
        btn.onclick = async () => {
          const requestId = btn.getAttribute('data-acc-approve-id');
          btn.disabled = true;
          const res = await ctx.apiFetch('/api/join/approve', {
            method: 'POST',
            body: { requestId },
          });
          if (res && res.ok) {
            await refreshStateFromServer(ctx);
            ctx.showToast('Đã duyệt học sinh vào lớp!', 'success');
            ctx.render();
          } else {
            btn.disabled = false;
            ctx.showToast(res?.error || 'Không thể duyệt yêu cầu.', 'error');
          }
        };
      });

      document.querySelectorAll('[data-acc-reject-id]').forEach((btn) => {
        btn.onclick = async () => {
          const requestId = btn.getAttribute('data-acc-reject-id');
          btn.disabled = true;
          const res = await ctx.apiFetch('/api/join/reject', {
            method: 'POST',
            body: { requestId },
          });
          if (res && res.ok) {
            await refreshStateFromServer(ctx);
            ctx.showToast('Đã từ chối yêu cầu tham gia lớp.', 'info');
            ctx.render();
          } else {
            btn.disabled = false;
            ctx.showToast(res?.error || 'Không thể từ chối yêu cầu.', 'error');
          }
        };
      });

      const classSel = document.getElementById('acc-pending-class-select');
      if (classSel) {
        classSel.onchange = () => {
          st.pendingCodeClass = classSel.value;
          ctx.render();
        };
      }

      const addClsPending = document.getElementById('btn-acc-pending-add-class');
      if (addClsPending) {
        addClsPending.onclick = () => {
          openAddClassModal(ctx, (created) => {
            st.pendingCodeClass = created;
          });
        };
      }

      const copyBtn = document.getElementById('btn-acc-copy-code');
      if (copyBtn) {
        copyBtn.onclick = async () => {
          const rec = getClassJoinCodeRecord(ctx.appState.data || {}, st.pendingCodeClass);
          if (!rec?.code) return;
          const copied = await copyToClipboard(rec.code);
          ctx.showToast(
            copied ? `Đã sao chép mã tham gia ${rec.code}!` : `Mã tham gia lớp: ${rec.code}`,
            'success'
          );
        };
      }

      const regenBtn = document.getElementById('btn-acc-regen-code');
      if (regenBtn) {
        regenBtn.onclick = () => {
          if (!st.pendingCodeClass) return;
          const targetClass = st.pendingCodeClass;
          const rec = getClassJoinCodeRecord(ctx.appState.data || {}, targetClass);
          const oldCodeMsg = rec?.code ? ` Mã cũ (${rec.code}) sẽ ngừng hoạt động ngay.` : '';
          ctx.openConfirmModal({
            title: `Tạo mã tham gia mới cho lớp ${targetClass}?`,
            message: `Hệ thống sẽ sinh một mã mời ngẫu nhiên mới cho lớp ${targetClass}.${oldCodeMsg} Học sinh cần nhập mã mới nếu chưa vào lớp.`,
            confirmLabel: 'Tạo mã mới',
            danger: true,
            onConfirm: async () => {
              regenBtn.disabled = true;
              const res = await ctx.apiFetch('/api/class/join-code', {
                method: 'POST',
                body: { className: targetClass, action: 'regenerate' },
              });
              regenBtn.disabled = false;
              if (res && res.ok && res.joinCode) {
                if (!ctx.appState.data.classJoinCodes) ctx.appState.data.classJoinCodes = {};
                ctx.appState.data.classJoinCodes[targetClass] = res.joinCode;
                ctx.showToast(`Đã tạo mã mới cho lớp ${targetClass}: ${res.joinCode.code}`, 'success');
                ctx.render();
              } else {
                ctx.showToast(res?.error || 'Không thể tạo mã mới.', 'error');
              }
            },
          });
        };
      }

      const activeToggle = document.getElementById('btn-acc-toggle-code-active');
      if (activeToggle) {
        activeToggle.onclick = async () => {
          if (!st.pendingCodeClass) return;
          const rec = getClassJoinCodeRecord(ctx.appState.data || {}, st.pendingCodeClass);
          const nextActive = rec ? rec.active === false : false;
          const res = await ctx.apiFetch('/api/class/join-code', {
            method: 'POST',
            body: { className: st.pendingCodeClass, action: 'update', active: nextActive },
          });
          if (res && res.ok && res.joinCode) {
            if (!ctx.appState.data.classJoinCodes) ctx.appState.data.classJoinCodes = {};
            ctx.appState.data.classJoinCodes[st.pendingCodeClass] = res.joinCode;
            ctx.showToast(nextActive ? 'Đã bật mã tham gia lớp.' : 'Đã tạm tắt mã tham gia lớp.', 'info');
            ctx.render();
          } else {
            ctx.showToast(res?.error || 'Không thể cập nhật trạng thái mã.', 'error');
          }
        };
      }

      const reqAppToggle = document.getElementById('btn-acc-toggle-require-approval');
      if (reqAppToggle) {
        reqAppToggle.onclick = async () => {
          if (!st.pendingCodeClass) return;
          const rec = getClassJoinCodeRecord(ctx.appState.data || {}, st.pendingCodeClass);
          const nextReq = rec ? rec.requireApproval === false : false;
          const res = await ctx.apiFetch('/api/class/join-code', {
            method: 'POST',
            body: { className: st.pendingCodeClass, action: 'update', requireApproval: nextReq },
          });
          if (res && res.ok && res.joinCode) {
            if (!ctx.appState.data.classJoinCodes) ctx.appState.data.classJoinCodes = {};
            ctx.appState.data.classJoinCodes[st.pendingCodeClass] = res.joinCode;
            ctx.showToast(
              nextReq
                ? 'Đã bật chế độ cần cô duyệt trước khi vào lớp.'
                : 'Đã tắt duyệt trước — học sinh có mã sẽ vào lớp ngay.',
              'info'
            );
            ctx.render();
          } else {
            ctx.showToast(res?.error || 'Không thể cập nhật cài đặt duyệt.', 'error');
          }
        };
      }
      return;
    }

    if (st.tab === 'classes') {
      const addGroupBtn = document.getElementById('btn-acc-add-group');
      if (addGroupBtn) addGroupBtn.onclick = () => openGroupModal(ctx);

      const bannerAddGroupBtn = document.getElementById('btn-acc-banner-add-group');
      if (bannerAddGroupBtn) bannerAddGroupBtn.onclick = () => openGroupModal(ctx);

      document.querySelectorAll('[data-acc-quick-group]').forEach((btn) => {
        btn.onclick = () => {
          const presetName = btn.getAttribute('data-acc-quick-group') || '';
          openGroupModal(ctx, null, presetName);
        };
      });

      document.querySelectorAll('[data-acc-group-toggle]').forEach((head) => {
        const handleToggle = (e) => {
          if (e.target.closest('.accadmin-folder-actions')) return;
          const gid = head.getAttribute('data-acc-group-toggle');
          if (!gid) return;
          if (!st.collapsedGroups || typeof st.collapsedGroups !== 'object') {
            st.collapsedGroups = {};
          }
          st.collapsedGroups[gid] = !st.collapsedGroups[gid];
          ctx.render();
        };
        head.onclick = handleToggle;
        head.onkeydown = (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            if (e.target.closest('.accadmin-folder-actions')) return;
            e.preventDefault();
            handleToggle(e);
          }
        };
      });

      document.querySelectorAll('[data-acc-group-add-class]').forEach((btn) => {
        btn.onclick = (e) => {
          e.stopPropagation();
          const gid = btn.getAttribute('data-acc-group-add-class') || '';
          openAddClassModal(ctx, null, gid);
        };
      });

      document.querySelectorAll('[data-acc-group-edit]').forEach((btn) => {
        btn.onclick = (e) => {
          e.stopPropagation();
          const gid = btn.getAttribute('data-acc-group-edit') || '';
          const group = getClassGroups(ctx.appState.data || {}).find((g) => g.id === gid);
          if (group) openGroupModal(ctx, group);
        };
      });

      document.querySelectorAll('[data-acc-group-delete]').forEach((btn) => {
        btn.onclick = (e) => {
          e.stopPropagation();
          const gid = btn.getAttribute('data-acc-group-delete') || '';
          const group = getClassGroups(ctx.appState.data || {}).find((g) => g.id === gid);
          if (!group) return;
          ctx.openConfirmModal({
            title: `Xóa thư mục "${group.name}"?`,
            message:
              group.classes.length > 0
                ? `Thư mục "${group.name}" đang chứa ${group.classes.length} lớp con. Xóa thư mục KHÔNG xóa lớp hay học sinh — các lớp con sẽ chuyển về "Chưa phân nhóm". Tiếp tục?`
                : `Bạn có chắc muốn xóa thư mục "${group.name}"?`,
            confirmLabel: 'Xóa thư mục',
            danger: true,
            onConfirm: async () => {
              const rawGroups = ensureClassGroupsArray(ctx.appState.data);
              ctx.appState.data.classInfo.classGroups = rawGroups.filter(
                (g) => g && String(g.id || '').trim() !== gid
              );
              if (st.collapsedGroups) delete st.collapsedGroups[gid];
              const ok = await ctx.saveState();
              if (ok) ctx.showToast(`Đã xóa thư mục ${group.name}.`, 'success');
              ctx.render();
            },
          });
        };
      });

      const emptyAdd = document.getElementById('btn-acc-empty-add-class');
      if (emptyAdd) emptyAdd.onclick = () => openAddClassModal(ctx);

      document.querySelectorAll('[data-acc-class-view]').forEach((btn) => {
        btn.onclick = () => {
          st.selectedClass = btn.getAttribute('data-acc-class-view') || 'ALL';
          st.tab = 'students';
          st.page = 1;
          ctx.render();
        };
      });

      document.querySelectorAll('[data-acc-class-code]').forEach((btn) => {
        btn.onclick = () => {
          st.pendingCodeClass = btn.getAttribute('data-acc-class-code') || '';
          st.tab = 'pending';
          ctx.render();
        };
      });

      document.querySelectorAll('[data-acc-class-group]').forEach((btn) => {
        btn.onclick = () => {
          const cls = btn.getAttribute('data-acc-class-group');
          if (cls) openMoveClassGroupModal(ctx, cls);
        };
      });

      document.querySelectorAll('[data-acc-class-rename]').forEach((btn) => {
        btn.onclick = () => {
          const cls = btn.getAttribute('data-acc-class-rename');
          if (cls) openRenameClassModal(ctx, cls);
        };
      });

      document.querySelectorAll('[data-acc-class-delete]').forEach((btn) => {
        btn.onclick = () => {
          const cls = btn.getAttribute('data-acc-class-delete');
          if (!cls) return;
          const clsUpper = cls.toUpperCase();
          const stuCount = (ctx.appState.data.students || []).filter(
            (s) => String(s?.className || '').trim().toUpperCase() === clsUpper
          ).length;

          ctx.openConfirmModal({
            title: `Xóa lớp ${cls}?`,
            message:
              stuCount > 0
                ? `Lớp ${cls} đang có ${stuCount} học sinh. Xóa lớp sẽ gỡ nhãn lớp khỏi danh sách lớp (học sinh vẫn được giữ trong danh sách chung). Tiếp tục?`
                : `Bạn có chắc muốn xóa lớp ${cls} và mã tham gia của lớp này?`,
            confirmLabel: 'Xóa lớp',
            danger: true,
            onConfirm: async () => {
              const data = ctx.appState.data;
              if (Array.isArray(data.classInfo?.classes)) {
                data.classInfo.classes = data.classInfo.classes.filter(
                  (c) => String(c || '').trim().toUpperCase() !== clsUpper
                );
              }
              if (Array.isArray(data.classInfo?.classGroups)) {
                data.classInfo.classGroups.forEach((g) => {
                  if (!g || !Array.isArray(g.classes)) return;
                  g.classes = g.classes.filter(
                    (c) => String(c || '').trim().toUpperCase() !== clsUpper
                  );
                });
              }
              if (Array.isArray(data.classes)) {
                data.classes = data.classes.filter(
                  (c) => String(c || '').trim().toUpperCase() !== clsUpper
                );
              }
              if (data.classJoinCodes) {
                Object.keys(data.classJoinCodes).forEach((k) => {
                  if (k.toUpperCase() === clsUpper) delete data.classJoinCodes[k];
                });
              }
              if (st.selectedClass.toUpperCase() === clsUpper) st.selectedClass = 'ALL';
              if (st.pendingCodeClass.toUpperCase() === clsUpper) st.pendingCodeClass = '';
              const ok = await ctx.saveState();
              if (ok) ctx.showToast(`Đã xóa lớp ${cls}.`, 'success');
              ctx.render();
            },
          });
        };
      });
    }
  }

  global.MS_MAI_ACCOUNTS_STUDIO = {
    createInitialState,
    render,
    bind,
    buildGroupedClassBuckets,
    parseSpreadsheetFile,
    downloadSampleStudentExcel,
    downloadImportErrorsExcel,
  };
})(window);
