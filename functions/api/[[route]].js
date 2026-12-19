import {
  isS3Configured,
  s3PutObject,
  s3DeleteObject,
  s3DeletePrefix,
} from '../../lib/s3-storage.js';

const SESSION_TTL_MS = 14 * 24 * 60 * 60 * 1000; // 14 days
const CLAIM_TOKEN_TTL_MS = 15 * 60 * 1000; // 15 minutes
const PENDING_CLAIM_TOKEN_TTL_MS = 30 * 60 * 1000; // 30 minutes
const MAX_AVATAR_BYTES = 5 * 1024 * 1024;
const MAX_UPLOAD_BYTES = 15 * 1024 * 1024;
const MAX_APP_FILE_BYTES = 10 * 1024 * 1024;
const MAX_APP_BATCH_BYTES = 20 * 1024 * 1024;
const CHUNK_SIZE = 500000; // divisible by 4 so base64 slices concatenate cleanly
const MAX_BATCH_B64_CHARS = 1400000; // <= 1.5 MB per D1 batch RPC
const MAX_BATCH_STMTS = 25;
const MAX_COURSE_PROGRESS_COURSES = 200;
const MAX_COURSE_PROGRESS_ITEMS = 500;
const MAX_OCR_IMAGES = 10;
const MAX_OCR_IMAGE_BYTES = 5 * 1024 * 1024;
const MAX_EXAM_REMINDERS = 200;
const MAX_LOGIN_REMINDERS = 100;
const PBKDF2_ITERATIONS = 100000;
const ADMIN_TEACHER_EMAIL = 'huynhmai.edu@gmail.com';
const JOIN_CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

const GEMINI_OCR_PROMPT =
  'You are an accurate OCR engine for Vietnamese and English THPT English exam papers. ' +
  'Transcribe ALL text from the attached exam image(s) verbatim in reading order. ' +
  'Preserve reading passages (e.g., "Read the following passage...", "PASSAGE 1"), question numbering ("Question 1:", "Câu 1:"), ' +
  'answer options ("A.", "B.", "C.", "D."), fill-in-the-blank underscores ("_____"), and any trailing answer key tables ("ĐÁP ÁN"). ' +
  'If an entire option label/choice is clearly circled or highlighted as an answer key (do not mark short phonetic underlines inside words), prefix it with "*". ' +
  'Output ONLY the extracted plain text without markdown code fences or extra commentary.';

const ALLOWED_AVATAR_EXTS = new Set(['.jpg', '.jpeg', '.png', '.webp']);
const FORBIDDEN_KEYS = new Set([
  '__proto__',
  'constructor',
  'prototype',
  'toString',
  'valueOf',
  'hasOwnProperty',
]);
const APP_KEY_RE = /^[a-zA-Z0-9_-]{4,100}$/;

const ALLOWED_UPLOAD_EXTENSIONS = new Set([
  '.pdf',
  '.doc',
  '.docx',
  '.ppt',
  '.pptx',
  '.xls',
  '.xlsx',
  '.rtf',
  '.odt',
  '.ods',
  '.odp',
  '.txt',
  '.md',
  '.csv',
  '.json',
  '.vtt',
  '.srt',
  '.html',
  '.htm',
  '.png',
  '.jpg',
  '.jpeg',
  '.webp',
  '.gif',
  '.bmp',
  '.ico',
  '.avif',
  '.svg',
  '.mp3',
  '.wav',
  '.ogg',
  '.opus',
  '.flac',
  '.m4a',
  '.aac',
  '.mp4',
  '.webm',
  '.mov',
  '.zip',
  '.rar',
  '.7z',
  '.woff',
  '.woff2',
  '.ttf',
  '.otf',
]);

const BLOCKED_APP_EXTENSIONS = new Set([
  '.exe',
  '.dll',
  '.bat',
  '.cmd',
  '.ps1',
  '.sh',
  '.msi',
  '.vbs',
  '.php',
  '.phtml',
  '.jsp',
  '.jspx',
  '.asp',
  '.aspx',
  '.py',
  '.rb',
  '.pl',
  '.jar',
  '.com',
  '.scr',
  '.xhtml',
  '.xht',
  '.hta',
  '.cpl',
  '.reg',
  '.wsf',
  '.wsh',
  '.lnk',
  '.swf',
]);

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.htm': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.map': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.csv': 'text/csv; charset=utf-8',
  '.xml': 'text/xml; charset=utf-8',
  '.vtt': 'text/vtt; charset=utf-8',
  '.srt': 'text/plain; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.bmp': 'image/bmp',
  '.avif': 'image/avif',
  '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav',
  '.ogg': 'audio/ogg',
  '.opus': 'audio/ogg',
  '.flac': 'audio/flac',
  '.m4a': 'audio/mp4',
  '.aac': 'audio/aac',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.mov': 'video/quicktime',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.otf': 'font/otf',
  '.eot': 'application/vnd.ms-fontobject',
  '.wasm': 'application/wasm',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.gltf': 'model/gltf+json; charset=utf-8',
  '.glb': 'model/gltf-binary',
  '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  '.doc': 'application/msword',
  '.xlsx': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  '.xls': 'application/vnd.ms-excel',
  '.pptx': 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  '.ppt': 'application/vnd.ms-powerpoint',
  '.pdf': 'application/pdf',
  '.rtf': 'application/rtf',
  '.odt': 'application/vnd.oasis.opendocument.text',
  '.ods': 'application/vnd.oasis.opendocument.spreadsheet',
  '.odp': 'application/vnd.oasis.opendocument.presentation',
  '.zip': 'application/zip',
  '.rar': 'application/vnd.rar',
  '.7z': 'application/x-7z-compressed',
};

let claimTableReady = false;
let siteVisitsTableReady = false;
let publicItemReactionsTableReady = false;

const PUBLIC_REACTION_TYPES = ['like', 'love', 'haha', 'wow', 'sad', 'angry', 'dislike'];
const PUBLIC_REACTION_SET = new Set(PUBLIC_REACTION_TYPES);

const ANALYTICS_BOT_UA_RE =
  /googlebot|bingbot|yandexbot|baiduspider|duckduckbot|slurp|facebookexternalhit|semrush|ahrefs|mj12bot|bytespider|gptbot|claudebot|curl\/|wget\/|python-requests/i;
const ANALYTICS_DEDUPE_MS = 15 * 1000;
const ANALYTICS_ONLINE_WINDOW_MS = 5 * 60 * 1000;
const ANALYTICS_RETENTION_MS = 90 * 24 * 60 * 60 * 1000;
const ANALYTICS_MAX_BODY_CHARS = 16384;
const ANALYTICS_PAGE_LABELS = {
  '/': 'Trang chủ',
  '/tai-lieu': 'Tự học · Kho Trò chơi',
  '/tai-lieu.html': 'Tự học · Kho Trò chơi',
  '/lop-hoc': 'Cổng lớp học',
  '/lop-hoc/': 'Cổng lớp học',
  '/khoa-hoc': 'Khóa học',
  '/khoa-hoc.html': 'Khóa học',
  '/tu-hoc': 'Tài liệu (PDF · Word · Ảnh)',
  '/tu-hoc.html': 'Tài liệu (PDF · Word · Ảnh)',
  '/kham-pha': 'Khám phá',
  '/kham-pha.html': 'Khám phá',
  '/bo-suu-tap': 'Bộ sưu tập ưa thích',
  '/bo-suu-tap.html': 'Bộ sưu tập ưa thích',
};

function hasOwn(obj, key) {
  return Boolean(obj) && Object.prototype.hasOwnProperty.call(obj, key);
}

function isPlainObject(val) {
  return Boolean(val) && typeof val === 'object' && !Array.isArray(val);
}

function isAllowedApiOrigin(origin, reqUrl) {
  if (!origin) return false;
  if (reqUrl && origin === reqUrl.origin) return true;
  try {
    const parsed = new URL(origin);
    const host = parsed.hostname.toLowerCase();
    if (
      (parsed.protocol === 'http:' || parsed.protocol === 'https:') &&
      (host === 'localhost' || host === '127.0.0.1')
    ) {
      return true;
    }
    if (
      parsed.protocol === 'https:' &&
      (host === 'ms-mai-english.pages.dev' || host.endsWith('.ms-mai-english.pages.dev'))
    ) {
      return true;
    }
  } catch {}
  return false;
}

function buildApiHeaders(request, reqUrl) {
  const headers = {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store, no-cache, must-revalidate',
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Session-Token, X-Claim-Token',
  };
  const origin = request?.headers?.get('Origin') || '';
  if (origin && isAllowedApiOrigin(origin, reqUrl)) {
    headers['Access-Control-Allow-Origin'] = origin;
    headers['Vary'] = 'Origin';
  }
  return headers;
}

function makeResponder(request, reqUrl) {
  const headers = buildApiHeaders(request, reqUrl);
  return {
    headers,
    json(status, payload) {
      return new Response(JSON.stringify(payload), { status, headers });
    },
  };
}

function randomHex(byteCount) {
  const bytes = new Uint8Array(byteCount);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

function generateToken() {
  return randomHex(24);
}

function hexToBytes(hex) {
  if (typeof hex !== 'string' || hex.length === 0 || hex.length % 2 !== 0 || !/^[0-9a-f]+$/i.test(hex)) {
    return null;
  }
  const out = new Uint8Array(hex.length / 2);
  for (let i = 0; i < out.length; i += 1) {
    out[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  }
  return out;
}

function bytesToHex(bytes) {
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

function timingSafeEqualBytes(a, b) {
  if (!(a instanceof Uint8Array) || !(b instanceof Uint8Array)) return false;
  if (a.byteLength !== b.byteLength) return false;
  if (typeof crypto?.subtle?.timingSafeEqual === 'function') {
    try {
      return crypto.subtle.timingSafeEqual(a, b);
    } catch {}
  }
  let diff = 0;
  for (let i = 0; i < a.byteLength; i += 1) {
    diff |= a[i] ^ b[i];
  }
  return diff === 0;
}

async function sha256Bytes(text) {
  const data = new TextEncoder().encode(String(text || ''));
  const digest = await crypto.subtle.digest('SHA-256', data);
  return new Uint8Array(digest);
}

async function hashPasswordPbkdf2(password, iterations = PBKDF2_ITERATIONS) {
  const salt = new Uint8Array(16);
  crypto.getRandomValues(salt);
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(String(password)),
    'PBKDF2',
    false,
    ['deriveBits']
  );
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', salt, iterations, hash: 'SHA-256' },
    key,
    256
  );
  return `pbkdf2_sha256$${iterations}$${bytesToHex(salt)}$${bytesToHex(new Uint8Array(bits))}`;
}

async function verifyPassword(candidate, stored) {
  const cand = String(candidate || '');
  const ref = String(stored || '');
  if (!cand || !ref) return false;
  if (ref.startsWith('pbkdf2_sha256$')) {
    const parts = ref.split('$');
    if (parts.length !== 4) return false;
    const iterations = parseInt(parts[1], 10);
    if (!Number.isInteger(iterations) || iterations < 10000 || iterations > 500000) return false;
    const salt = hexToBytes(parts[2]);
    const expected = hexToBytes(parts[3]);
    if (!salt || !expected || expected.byteLength !== 32) return false;
    try {
      const key = await crypto.subtle.importKey(
        'raw',
        new TextEncoder().encode(cand),
        'PBKDF2',
        false,
        ['deriveBits']
      );
      const bits = await crypto.subtle.deriveBits(
        { name: 'PBKDF2', salt, iterations, hash: 'SHA-256' },
        key,
        256
      );
      return timingSafeEqualBytes(new Uint8Array(bits), expected);
    } catch {
      return false;
    }
  }
  const [candHash, refHash] = await Promise.all([sha256Bytes(cand), sha256Bytes(ref)]);
  return timingSafeEqualBytes(candHash, refHash);
}

function sanitizeAvatarUrl(raw) {
  const val = String(raw || '').trim();
  if (!val) return '';
  if (val.length > 2048 || /[\s\x00-\x1f\x7f]/.test(val)) return null;
  if (val.startsWith('https://') || val.startsWith('/uploads/')) return val;
  return null;
}

function prefixUpperBound(prefix) {
  return prefix.slice(0, -1) + String.fromCharCode(prefix.charCodeAt(prefix.length - 1) + 1);
}

function extractToken(request) {
  const auth = request.headers.get('Authorization') || '';
  if (auth.toLowerCase().startsWith('bearer ')) {
    const t = auth.slice(7).trim();
    if (t) return t;
  }
  return (request.headers.get('X-Session-Token') || '').trim();
}

async function getSession(env, request) {
  const token = extractToken(request);
  if (!token) return null;
  const row = await env.DB.prepare('SELECT user_json, created_at FROM sessions WHERE token = ?')
    .bind(token)
    .first();
  if (!row || !row.user_json) return null;
  const createdAt = Number(row.created_at || 0);
  if (!createdAt || Date.now() - createdAt > SESSION_TTL_MS) {
    try {
      await env.DB.prepare('DELETE FROM sessions WHERE token = ?').bind(token).run();
    } catch {}
    return null;
  }
  try {
    const user = JSON.parse(row.user_json);
    if (!isPlainObject(user)) return null;
    return { token, user };
  } catch {
    return null;
  }
}

async function pruneExpiredSessions(env) {
  try {
    const cutoff = Date.now() - SESSION_TTL_MS;
    await env.DB.prepare('DELETE FROM sessions WHERE created_at < ?').bind(cutoff).run();
  } catch {}
}

async function syncUserSessions(env, role, codeUpper, updaterFn) {
  try {
    const cutoff = Date.now() - SESSION_TTL_MS;
    const rowsRes = await env.DB.prepare(
      'SELECT token, user_json FROM sessions WHERE created_at >= ?'
    )
      .bind(cutoff)
      .all();
    const stmts = [];
    for (const row of rowsRes?.results || []) {
      if (!row || !row.token || !row.user_json) continue;
      let user;
      try {
        user = JSON.parse(row.user_json);
      } catch {
        continue;
      }
      if (
        isPlainObject(user) &&
        user.role === role &&
        String(user.code || '').trim().toUpperCase() === codeUpper
      ) {
        const nextUser = updaterFn(user);
        stmts.push(
          env.DB.prepare('UPDATE sessions SET user_json = ? WHERE token = ?').bind(
            JSON.stringify(nextUser),
            row.token
          )
        );
      }
    }
    for (let i = 0; i < stmts.length; i += MAX_BATCH_STMTS) {
      await env.DB.batch(stmts.slice(i, i + MAX_BATCH_STMTS));
    }
  } catch {}
}

async function revokeUserSessions(env, role, codeUpper, keepToken = '') {
  try {
    const rowsRes = await env.DB.prepare('SELECT token, user_json FROM sessions').all();
    const stmts = [];
    for (const row of rowsRes?.results || []) {
      if (!row || !row.token || row.token === keepToken) continue;
      let user;
      try {
        user = JSON.parse(row.user_json || '');
      } catch {
        continue;
      }
      if (
        isPlainObject(user) &&
        user.role === role &&
        String(user.code || '').trim().toUpperCase() === codeUpper
      ) {
        stmts.push(env.DB.prepare('DELETE FROM sessions WHERE token = ?').bind(row.token));
      }
    }
    for (let i = 0; i < stmts.length; i += MAX_BATCH_STMTS) {
      await env.DB.batch(stmts.slice(i, i + MAX_BATCH_STMTS));
    }
  } catch {}
}

async function ensureClaimTokensTable(env) {
  if (claimTableReady) return;
  await env.DB.prepare(
    'CREATE TABLE IF NOT EXISTS social_claim_tokens (token TEXT PRIMARY KEY, data TEXT NOT NULL, expires_at INTEGER NOT NULL)'
  ).run();
  claimTableReady = true;
}

async function ensureSiteVisitsTable(env) {
  if (siteVisitsTableReady) return;
  await env.DB.batch([
    env.DB.prepare(
      `CREATE TABLE IF NOT EXISTS site_visits (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        visited_at INTEGER NOT NULL,
        day_key TEXT NOT NULL,
        visitor_hash TEXT NOT NULL,
        event_type TEXT NOT NULL DEFAULT 'pageview',
        path TEXT NOT NULL,
        page_title TEXT DEFAULT '',
        item_id TEXT DEFAULT '',
        item_title TEXT DEFAULT '',
        referrer TEXT DEFAULT '',
        device_type TEXT DEFAULT 'desktop',
        browser TEXT DEFAULT '',
        country TEXT DEFAULT '',
        city TEXT DEFAULT '',
        user_role TEXT DEFAULT 'guest',
        user_name TEXT DEFAULT '',
        user_class TEXT DEFAULT ''
      )`
    ),
    env.DB.prepare('CREATE INDEX IF NOT EXISTS idx_site_visits_time ON site_visits(visited_at DESC)'),
    env.DB.prepare('CREATE INDEX IF NOT EXISTS idx_site_visits_day ON site_visits(day_key)'),
  ]);
  siteVisitsTableReady = true;
}

async function ensurePublicItemReactionsTable(env) {
  if (publicItemReactionsTableReady) return;
  await env.DB.batch([
    env.DB.prepare(
      `CREATE TABLE IF NOT EXISTS public_item_reactions (
        item_id TEXT NOT NULL,
        reactor_hash TEXT NOT NULL,
        reaction TEXT NOT NULL,
        updated_at INTEGER NOT NULL,
        PRIMARY KEY (item_id, reactor_hash)
      )`
    ),
    env.DB.prepare('CREATE INDEX IF NOT EXISTS idx_public_item_reactions_item ON public_item_reactions(item_id)'),
  ]);
  publicItemReactionsTableReady = true;
}

function emptyReactionCounts() {
  const out = { total: 0 };
  for (const k of PUBLIC_REACTION_TYPES) out[k] = 0;
  return out;
}

async function computeReactorHash(env, request, clientReactorId = '') {
  try {
    const sessObj = await getSession(env, request);
    if (sessObj && isPlainObject(sessObj.user) && sessObj.user.code) {
      const code = String(sessObj.user.code).trim().toUpperCase();
      if (code) {
        return bytesToHex(await sha256Bytes(`user:${code}|msmai-react-v1`)).slice(0, 20);
      }
    }
  } catch {}
  const cleanCid = String(clientReactorId || '').trim();
  if (/^[a-zA-Z0-9_-]{8,64}$/.test(cleanCid)) {
    return bytesToHex(await sha256Bytes(`cid:${cleanCid}|msmai-react-v1`)).slice(0, 20);
  }
  const forwardedFor = String(request.headers.get('X-Forwarded-For') || '').split(',')[0].trim();
  const ip = String(request.headers.get('CF-Connecting-IP') || forwardedFor || 'unknown').trim();
  const ua = String(request.headers.get('User-Agent') || '').slice(0, 250);
  return bytesToHex(await sha256Bytes(`ip:${ip}|${ua}|msmai-react-v1`)).slice(0, 20);
}

async function loadPublicReactionsSummary(env, reactorHash = '', targetItemId = '') {
  try {
    await ensurePublicItemReactionsTable(env);
  } catch {
    publicItemReactionsTableReady = false;
    return { counts: {}, mine: {} };
  }

  const filterClause = targetItemId ? 'WHERE item_id = ?' : '';
  const stmt = targetItemId
    ? env.DB.prepare(
        `SELECT item_id, reaction, COUNT(*) AS cnt FROM public_item_reactions ${filterClause} GROUP BY item_id, reaction`
      ).bind(targetItemId)
    : env.DB.prepare(
        'SELECT item_id, reaction, COUNT(*) AS cnt FROM public_item_reactions GROUP BY item_id, reaction'
      );

  const agg = await stmt.all();
  const counts = {};
  for (const row of agg.results || []) {
    const iid = String(row.item_id || '').trim();
    const rx = String(row.reaction || '').trim().toLowerCase();
    const cnt = Number(row.cnt || 0);
    if (!iid || !PUBLIC_REACTION_SET.has(rx) || cnt <= 0) continue;
    if (!counts[iid]) counts[iid] = emptyReactionCounts();
    counts[iid][rx] = cnt;
    counts[iid].total += cnt;
  }

  const mine = {};
  if (reactorHash) {
    const mineStmt = targetItemId
      ? env.DB.prepare(
          'SELECT item_id, reaction FROM public_item_reactions WHERE reactor_hash = ? AND item_id = ?'
        ).bind(reactorHash, targetItemId)
      : env.DB.prepare(
          'SELECT item_id, reaction FROM public_item_reactions WHERE reactor_hash = ?'
        ).bind(reactorHash);
    const mineRes = await mineStmt.all();
    for (const row of mineRes.results || []) {
      const iid = String(row.item_id || '').trim();
      const rx = String(row.reaction || '').trim().toLowerCase();
      if (iid && PUBLIC_REACTION_SET.has(rx)) {
        mine[iid] = rx;
      }
    }
  }
  return { counts, mine };
}

async function handlePublicReactionToggle(env, request, reqUrl, res) {
  const origin = request.headers.get('Origin') || '';
  if (origin && !isAllowedAnalyticsOrigin(origin, reqUrl)) {
    return res.json(403, { ok: false, error: 'Forbidden origin' });
  }
  const parsed = await readJsonObject(request);
  if (!parsed.ok) {
    return res.json(400, { ok: false, error: 'Invalid JSON payload' });
  }
  const body = parsed.payload;
  const itemId = String(body.itemId || '').trim();
  if (!/^[a-zA-Z0-9._-]{1,120}$/.test(itemId)) {
    return res.json(400, { ok: false, error: 'Invalid itemId' });
  }
  const rawReaction = String(body.reaction ?? '').trim().toLowerCase();
  if (rawReaction && !PUBLIC_REACTION_SET.has(rawReaction)) {
    return res.json(400, { ok: false, error: 'Invalid reaction type' });
  }
  const clientReactorId = String(body.reactorId || '').trim();

  try {
    await ensurePublicItemReactionsTable(env);
  } catch {
    publicItemReactionsTableReady = false;
    return res.json(500, { ok: false, error: 'Reaction storage unavailable' });
  }

  try {
    const reactorHash = await computeReactorHash(env, request, clientReactorId);
    const existing = await env.DB.prepare(
      'SELECT reaction FROM public_item_reactions WHERE item_id = ? AND reactor_hash = ? LIMIT 1'
    )
      .bind(itemId, reactorHash)
      .first();
    const prevRx = existing && existing.reaction ? String(existing.reaction).trim().toLowerCase() : '';
    let nextRx = '';

    if (!rawReaction || prevRx === rawReaction) {
      await env.DB.prepare('DELETE FROM public_item_reactions WHERE item_id = ? AND reactor_hash = ?')
        .bind(itemId, reactorHash)
        .run();
      nextRx = '';
    } else {
      const now = Date.now();
      await env.DB.prepare(
        `INSERT INTO public_item_reactions (item_id, reactor_hash, reaction, updated_at)
         VALUES (?, ?, ?, ?)
         ON CONFLICT(item_id, reactor_hash) DO UPDATE SET reaction = excluded.reaction, updated_at = excluded.updated_at`
      )
        .bind(itemId, reactorHash, rawReaction, now)
        .run();
      nextRx = rawReaction;
    }

    const summary = await loadPublicReactionsSummary(env, '', itemId);
    return res.json(200, {
      ok: true,
      itemId,
      myReaction: nextRx,
      counts: summary.counts[itemId] || emptyReactionCounts(),
    });
  } catch {
    return res.json(500, { ok: false, error: 'Không thể lưu cảm xúc.' });
  }
}

function isAllowedAnalyticsOrigin(origin, reqUrl) {
  if (!origin) return true;
  if (isAllowedApiOrigin(origin, reqUrl)) return true;
  try {
    const parsed = new URL(origin);
    const host = parsed.hostname.toLowerCase();
    if (
      parsed.protocol === 'https:' &&
      (host === 'msmaihuynhenglish.com' || host.endsWith('.msmaihuynhenglish.com'))
    ) {
      return true;
    }
  } catch {}
  return false;
}

async function readAnalyticsJsonObject(request) {
  try {
    const rawText = await request.text();
    if (rawText.length > ANALYTICS_MAX_BODY_CHARS) {
      return { ok: false, tooLarge: true, payload: null };
    }
    const trimmed = rawText.trim();
    if (!trimmed) return { ok: true, tooLarge: false, payload: {} };
    const parsed = JSON.parse(trimmed);
    if (!isPlainObject(parsed)) return { ok: false, tooLarge: false, payload: null };
    return { ok: true, tooLarge: false, payload: parsed };
  } catch {
    return { ok: false, tooLarge: false, payload: null };
  }
}

function getVnDayKey(ms = Date.now()) {
  const vn = new Date(Number(ms) + 7 * 3600 * 1000);
  const yyyy = vn.getUTCFullYear();
  const mm = String(vn.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(vn.getUTCDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

function buildVnDayRange(rangeKey, nowMs = Date.now()) {
  const daysCount = rangeKey === 'today' ? 1 : rangeKey === '30d' ? 30 : 7;
  const vnNow = new Date(Number(nowMs) + 7 * 3600 * 1000);
  const baseUtcMidnight = Date.UTC(vnNow.getUTCFullYear(), vnNow.getUTCMonth(), vnNow.getUTCDate());
  const out = [];
  for (let i = daysCount - 1; i >= 0; i -= 1) {
    const d = new Date(baseUtcMidnight - i * 86400 * 1000);
    const yyyy = d.getUTCFullYear();
    const mm = String(d.getUTCMonth() + 1).padStart(2, '0');
    const dd = String(d.getUTCDate()).padStart(2, '0');
    out.push({ day: `${yyyy}-${mm}-${dd}`, label: `${dd}/${mm}` });
  }
  return out;
}

function normalizeAnalyticsPath(rawPath) {
  let s = String(rawPath || '/').trim();
  if (!s) return '/';
  if (/^https?:\/\//i.test(s)) {
    try {
      s = new URL(s).pathname || '/';
    } catch {
      s = '/';
    }
  }
  s = s.split(/[?#]/)[0].trim();
  if (!s) return '/';
  if (!s.startsWith('/')) s = `/${s}`;
  s = s.replace(/\/{2,}/g, '/');
  const lower = s.toLowerCase();
  if (lower === '/index.html' || lower === '/index') return '/';
  if (lower === '/lop-hoc' || lower === '/lop-hoc/index.html') return '/lop-hoc/';
  if (s.length > 1 && s !== '/lop-hoc/' && s.endsWith('/')) {
    s = s.slice(0, -1);
  }
  return s.slice(0, 200) || '/';
}

function getAnalyticsPageLabel(path) {
  const norm = normalizeAnalyticsPath(path);
  return ANALYTICS_PAGE_LABELS[norm] || ANALYTICS_PAGE_LABELS[norm.toLowerCase()] || norm;
}

function detectAnalyticsDevice(ua) {
  const s = String(ua || '');
  if (!s) return 'desktop';
  if (/ipad|tablet|playbook|silk|(android(?!.*mobi))/i.test(s)) return 'tablet';
  if (/mobile|iphone|ipod|android.*mobi|windows phone|blackberry|opera mini|iemobile/i.test(s)) {
    return 'mobile';
  }
  return 'desktop';
}

function detectAnalyticsBrowser(ua) {
  const s = String(ua || '');
  if (!s) return 'Khác';
  if (/zalo/i.test(s)) return 'Zalo';
  if (/coc_coc_browser|coccoc/i.test(s)) return 'Cốc Cốc';
  if (/edg\/|edga\/|edgios\/|edge\//i.test(s)) return 'Edge';
  if (/firefox\/|fxios\//i.test(s)) return 'Firefox';
  if (/chrome\/|crios\//i.test(s) && !/opr\/|opera/i.test(s)) return 'Chrome';
  if (/safari\//i.test(s) && !/chrome\/|crios\/|edg\/|opr\/|opera/i.test(s)) return 'Safari';
  return 'Khác';
}

function normalizeAnalyticsReferrer(rawRef, reqUrl) {
  const clean = String(rawRef || '').trim();
  if (!clean) return 'Trực tiếp';
  let host = '';
  try {
    const parsed = new URL(clean);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return 'Trực tiếp';
    host = parsed.hostname.toLowerCase();
  } catch {
    return 'Trực tiếp';
  }
  if (!host) return 'Trực tiếp';
  const reqHost = reqUrl?.hostname ? reqUrl.hostname.toLowerCase() : '';
  if (
    host === reqHost ||
    host === 'localhost' ||
    host === '127.0.0.1' ||
    host === 'msmaihuynhenglish.com' ||
    host.endsWith('.msmaihuynhenglish.com') ||
    host === 'ms-mai-english.pages.dev' ||
    host.endsWith('.ms-mai-english.pages.dev')
  ) {
    return 'Trực tiếp';
  }
  if (host === 'zalo.me' || host.endsWith('.zalo.me') || host === 'zalo.vn' || host.endsWith('.zalo.vn') || host.includes('zalo')) {
    return 'Zalo';
  }
  if (
    host === 'facebook.com' ||
    host.endsWith('.facebook.com') ||
    host === 'fb.com' ||
    host.endsWith('.fb.com') ||
    host === 'fb.me' ||
    host === 'messenger.com' ||
    host.endsWith('.messenger.com')
  ) {
    return 'Facebook';
  }
  if (/(^|\.)google\.[a-z.]+$/i.test(host)) {
    return 'Google';
  }
  if (host === 'youtube.com' || host.endsWith('.youtube.com') || host === 'youtu.be') {
    return 'YouTube';
  }
  if (host === 'tiktok.com' || host.endsWith('.tiktok.com')) {
    return 'TikTok';
  }
  return host.replace(/^www\./, '').slice(0, 80) || 'Trực tiếp';
}

async function handleAnalyticsTrack(env, request, reqUrl, res) {
  const origin = request.headers.get('Origin') || '';
  if (origin && !isAllowedAnalyticsOrigin(origin, reqUrl)) {
    return res.json(403, { ok: false, error: 'Forbidden origin' });
  }

  const ua = String(request.headers.get('User-Agent') || '').slice(0, 512);
  if (ua && ANALYTICS_BOT_UA_RE.test(ua)) {
    return res.json(200, { ok: true });
  }

  const parsed = await readAnalyticsJsonObject(request);
  if (parsed.tooLarge) {
    return res.json(413, { ok: false, error: 'Payload too large' });
  }
  if (!parsed.ok) {
    return res.json(400, { ok: false, error: 'Invalid JSON payload' });
  }
  const payload = parsed.payload;

  const eventType = payload.eventType === 'item_open' ? 'item_open' : 'pageview';
  const path = normalizeAnalyticsPath(payload.path);
  const pageTitle = String(payload.pageTitle || '').trim().slice(0, 200);
  const itemId = String(payload.itemId || '').trim().slice(0, 120);
  const itemTitle = String(payload.itemTitle || '').trim().slice(0, 200);
  const referrer = normalizeAnalyticsReferrer(payload.referrer, reqUrl);

  const now = Date.now();
  const dayKey = getVnDayKey(now);
  const forwardedFor = String(request.headers.get('X-Forwarded-For') || '')
    .split(',')[0]
    .trim();
  const ip = String(request.headers.get('CF-Connecting-IP') || forwardedFor || 'unknown').trim();
  const hashBytes = await sha256Bytes(`${ip}|${ua}|${dayKey}|msmai-v1`);
  const visitorHash = bytesToHex(hashBytes).slice(0, 16);

  const deviceType = detectAnalyticsDevice(ua);
  const browser = detectAnalyticsBrowser(ua);
  const country = String(request.cf?.country || '').trim().slice(0, 16);
  const city = String(request.cf?.city || '').trim().slice(0, 80);

  let userRole = 'guest';
  let userName = '';
  let userClass = '';
  try {
    const sessObj = await getSession(env, request);
    if (sessObj && isPlainObject(sessObj.user)) {
      userRole = sessObj.user.role === 'teacher' ? 'teacher' : 'student';
      userName = String(sessObj.user.name || '').trim().slice(0, 120);
      userClass = String(sessObj.user.className || '').trim().slice(0, 80);
    }
  } catch {}

  try {
    await ensureSiteVisitsTable(env);
  } catch {
    siteVisitsTableReady = false;
    return res.json(500, { ok: false, error: 'Analytics storage unavailable' });
  }

  try {
    const dupRow = await env.DB.prepare(
      `SELECT id FROM site_visits
       WHERE visitor_hash = ? AND event_type = ? AND path = ? AND item_id = ? AND visited_at > ?
       LIMIT 1`
    )
      .bind(visitorHash, eventType, path, itemId, now - ANALYTICS_DEDUPE_MS)
      .first();
    if (dupRow && dupRow.id) {
      return res.json(200, { ok: true });
    }

    await env.DB.prepare(
      `INSERT INTO site_visits (
        visited_at, day_key, visitor_hash, event_type, path, page_title,
        item_id, item_title, referrer, device_type, browser, country, city,
        user_role, user_name, user_class
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
      .bind(
        now,
        dayKey,
        visitorHash,
        eventType,
        path,
        pageTitle,
        itemId,
        itemTitle,
        referrer,
        deviceType,
        browser,
        country,
        city,
        userRole,
        userName,
        userClass
      )
      .run();

    if (Math.random() < 0.02) {
      try {
        await env.DB.prepare('DELETE FROM site_visits WHERE visited_at < ?')
          .bind(now - ANALYTICS_RETENTION_MS)
          .run();
      } catch {}
    }

    return res.json(200, { ok: true });
  } catch {
    return res.json(500, { ok: false, error: 'Failed to record visit' });
  }
}

async function handleAnalyticsSummary(env, request, reqUrl, res) {
  const sessObj = await getSession(env, request);
  if (!sessObj) {
    return res.json(401, { ok: false, error: 'Unauthorized' });
  }
  if (sessObj.user.role !== 'teacher') {
    return res.json(403, { ok: false, error: 'Forbidden' });
  }

  const rawRange = String(reqUrl.searchParams.get('range') || '7d').trim().toLowerCase();
  const range = rawRange === 'today' || rawRange === '30d' ? rawRange : '7d';
  const includeTeacher = reqUrl.searchParams.get('includeTeacher') === '1';

  try {
    await ensureSiteVisitsTable(env);
  } catch {
    siteVisitsTableReady = false;
    return res.json(500, { ok: false, error: 'Lỗi máy chủ nội bộ. Vui lòng thử lại sau.' });
  }

  const now = Date.now();
  const dayRange = buildVnDayRange(range, now);
  const startDayKey = dayRange[0].day;
  const todayKey = dayRange[dayRange.length - 1].day;
  const onlineSince = now - ANALYTICS_ONLINE_WINDOW_MS;

  const teacherClause = includeTeacher ? '' : " AND user_role != 'teacher'";
  const teacherWhere = includeTeacher ? '' : " WHERE user_role != 'teacher'";

  try {
    const batchResults = await env.DB.batch([
      // 0: onlineNow
      env.DB.prepare(
        `SELECT COUNT(DISTINCT visitor_hash) AS cnt FROM site_visits WHERE visited_at >= ?${teacherClause}`
      ).bind(onlineSince),
      // 1: today summary
      env.DB.prepare(
        `SELECT
          COALESCE(SUM(CASE WHEN event_type = 'pageview' THEN 1 ELSE 0 END), 0) AS views,
          COUNT(DISTINCT visitor_hash) AS uniq
        FROM site_visits WHERE day_key = ?${teacherClause}`
      ).bind(todayKey),
      // 2: range summary
      env.DB.prepare(
        `SELECT
          COALESCE(SUM(CASE WHEN event_type = 'pageview' THEN 1 ELSE 0 END), 0) AS range_views,
          COUNT(DISTINCT visitor_hash) AS range_uniq,
          COALESCE(SUM(CASE WHEN event_type = 'pageview' AND user_role = 'student' THEN 1 ELSE 0 END), 0) AS student_views,
          COALESCE(SUM(CASE WHEN event_type = 'pageview' AND user_role = 'guest' THEN 1 ELSE 0 END), 0) AS guest_views,
          COALESCE(SUM(CASE WHEN event_type = 'item_open' THEN 1 ELSE 0 END), 0) AS item_opens
        FROM site_visits WHERE day_key >= ?${teacherClause}`
      ).bind(startDayKey),
      // 3: all-time total summary
      env.DB.prepare(
        `SELECT
          COALESCE(SUM(CASE WHEN event_type = 'pageview' THEN 1 ELSE 0 END), 0) AS total_views,
          COUNT(DISTINCT visitor_hash) AS total_uniq
        FROM site_visits${teacherWhere}`
      ),
      // 4: dailySeries
      env.DB.prepare(
        `SELECT
          day_key,
          COALESCE(SUM(CASE WHEN event_type = 'pageview' THEN 1 ELSE 0 END), 0) AS views,
          COUNT(DISTINCT visitor_hash) AS uniq
        FROM site_visits
        WHERE day_key >= ?${teacherClause}
        GROUP BY day_key
        ORDER BY day_key ASC`
      ).bind(startDayKey),
      // 5: topPages
      env.DB.prepare(
        `SELECT path, COUNT(*) AS views, COUNT(DISTINCT visitor_hash) AS uniq
        FROM site_visits
        WHERE day_key >= ? AND event_type = 'pageview'${teacherClause}
        GROUP BY path
        ORDER BY views DESC, uniq DESC, path ASC
        LIMIT 10`
      ).bind(startDayKey),
      // 6: topItems
      env.DB.prepare(
        `SELECT
          CASE WHEN item_id != '' THEN item_id ELSE item_title END AS item_key,
          MAX(item_title) AS title,
          COUNT(*) AS opens,
          COUNT(DISTINCT visitor_hash) AS uniq
        FROM site_visits
        WHERE day_key >= ? AND event_type = 'item_open' AND (item_id != '' OR item_title != '')${teacherClause}
        GROUP BY item_key
        ORDER BY opens DESC, uniq DESC
        LIMIT 10`
      ).bind(startDayKey),
      // 7: devices
      env.DB.prepare(
        `SELECT device_type, COUNT(*) AS views
        FROM site_visits
        WHERE day_key >= ? AND event_type = 'pageview'${teacherClause}
        GROUP BY device_type`
      ).bind(startDayKey),
      // 8: referrers
      env.DB.prepare(
        `SELECT
          CASE WHEN referrer = '' THEN 'Trực tiếp' ELSE referrer END AS source,
          COUNT(*) AS views
        FROM site_visits
        WHERE day_key >= ? AND event_type = 'pageview'${teacherClause}
        GROUP BY source
        ORDER BY views DESC, source ASC
        LIMIT 8`
      ).bind(startDayKey),
      // 9: locations
      env.DB.prepare(
        `SELECT city, country, COUNT(*) AS views
        FROM site_visits
        WHERE day_key >= ? AND event_type = 'pageview' AND (city != '' OR country != '')${teacherClause}
        GROUP BY city, country
        ORDER BY views DESC
        LIMIT 8`
      ).bind(startDayKey),
      // 10: recentVisits
      env.DB.prepare(
        `SELECT
          visited_at, day_key, event_type, path, page_title, item_id, item_title,
          device_type, browser, referrer, country, city, user_role, user_name, user_class
        FROM site_visits
        WHERE day_key >= ?${teacherClause}
        ORDER BY visited_at DESC, id DESC
        LIMIT 50`
      ).bind(startDayKey),
    ]);

    const onlineRow = batchResults[0]?.results?.[0] || {};
    const todayRow = batchResults[1]?.results?.[0] || {};
    const rangeRow = batchResults[2]?.results?.[0] || {};
    const totalRow = batchResults[3]?.results?.[0] || {};

    const dailyMap = new Map();
    for (const r of batchResults[4]?.results || []) {
      dailyMap.set(String(r.day_key || ''), {
        views: Number(r.views || 0),
        unique: Number(r.uniq || 0),
      });
    }
    const dailySeries = dayRange.map((d) => {
      const hit = dailyMap.get(d.day);
      return {
        day: d.day,
        label: d.label,
        views: hit ? hit.views : 0,
        unique: hit ? hit.unique : 0,
      };
    });

    const topPages = (batchResults[5]?.results || []).map((r) => {
      const p = String(r.path || '/');
      return {
        path: p,
        label: getAnalyticsPageLabel(p),
        views: Number(r.views || 0),
        unique: Number(r.uniq || 0),
      };
    });

    const topItems = (batchResults[6]?.results || []).map((r) => {
      const itemId = String(r.item_key || '');
      const title = String(r.title || '').trim() || itemId;
      return {
        itemId,
        title,
        opens: Number(r.opens || 0),
        unique: Number(r.uniq || 0),
      };
    });

    const devices = { mobile: 0, desktop: 0, tablet: 0 };
    for (const r of batchResults[7]?.results || []) {
      const dt = String(r.device_type || 'desktop').toLowerCase();
      const cnt = Number(r.views || 0);
      if (dt === 'mobile') devices.mobile += cnt;
      else if (dt === 'tablet') devices.tablet += cnt;
      else devices.desktop += cnt;
    }

    const referrers = (batchResults[8]?.results || []).map((r) => ({
      source: String(r.source || 'Trực tiếp'),
      views: Number(r.views || 0),
    }));

    const locations = (batchResults[9]?.results || []).map((r) => {
      const city = String(r.city || '').trim();
      const country = String(r.country || '').trim();
      const label = city && country ? `${city}, ${country}` : city || country;
      return { label, views: Number(r.views || 0) };
    });

    const recentVisits = (batchResults[10]?.results || []).map((r) => ({
      visitedAt: Number(r.visited_at || 0),
      dayKey: String(r.day_key || ''),
      eventType: String(r.event_type || 'pageview'),
      path: String(r.path || '/'),
      pageTitle: String(r.page_title || ''),
      itemId: String(r.item_id || ''),
      itemTitle: String(r.item_title || ''),
      deviceType: String(r.device_type || 'desktop'),
      browser: String(r.browser || ''),
      referrer: String(r.referrer || 'Trực tiếp') || 'Trực tiếp',
      country: String(r.country || ''),
      city: String(r.city || ''),
      userRole: String(r.user_role || 'guest'),
      userName: String(r.user_name || ''),
      userClass: String(r.user_class || ''),
    }));

    return res.json(200, {
      ok: true,
      range,
      includeTeacher,
      generatedAt: now,
      summary: {
        onlineNow: Number(onlineRow.cnt || 0),
        todayViews: Number(todayRow.views || 0),
        todayUnique: Number(todayRow.uniq || 0),
        rangeViews: Number(rangeRow.range_views || 0),
        rangeUnique: Number(rangeRow.range_uniq || 0),
        totalViews: Number(totalRow.total_views || 0),
        totalUnique: Number(totalRow.total_uniq || 0),
        studentViews: Number(rangeRow.student_views || 0),
        guestViews: Number(rangeRow.guest_views || 0),
        itemOpens: Number(rangeRow.item_opens || 0),
      },
      dailySeries,
      topPages,
      topItems,
      devices,
      referrers,
      locations,
      recentVisits,
    });
  } catch {
    return res.json(500, { ok: false, error: 'Lỗi máy chủ nội bộ. Vui lòng thử lại sau.' });
  }
}

async function createClaimToken(env, profileData, ttlMs = CLAIM_TOKEN_TTL_MS) {
  try {
    await ensureClaimTokensTable(env);
  } catch (err) {
    claimTableReady = false;
    throw err;
  }
  const now = Date.now();
  try {
    await env.DB.prepare('DELETE FROM social_claim_tokens WHERE expires_at <= ?').bind(now).run();
  } catch {}
  const token = generateToken();
  const effectiveTtl = Number.isFinite(ttlMs) && ttlMs > 0 ? ttlMs : CLAIM_TOKEN_TTL_MS;
  const expiresAt = now + effectiveTtl;
  await env.DB.prepare(
    'INSERT INTO social_claim_tokens (token, data, expires_at) VALUES (?, ?, ?)'
  )
    .bind(token, JSON.stringify(profileData), expiresAt)
    .run();
  return token;
}

async function refreshClaimToken(env, token, profileData = null, ttlMs = PENDING_CLAIM_TOKEN_TTL_MS) {
  const clean = String(token || '').trim();
  const now = Date.now();
  const effectiveTtl = Number.isFinite(ttlMs) && ttlMs > 0 ? ttlMs : PENDING_CLAIM_TOKEN_TTL_MS;
  const expiresAt = now + effectiveTtl;
  if (clean && clean.length <= 128) {
    try {
      await ensureClaimTokensTable(env);
      let res;
      if (profileData && isPlainObject(profileData)) {
        res = await env.DB.prepare(
          'UPDATE social_claim_tokens SET data = ?, expires_at = ? WHERE token = ? AND expires_at > ?'
        )
          .bind(JSON.stringify(profileData), expiresAt, clean, now)
          .run();
      } else {
        res = await env.DB.prepare(
          'UPDATE social_claim_tokens SET expires_at = ? WHERE token = ? AND expires_at > ?'
        )
          .bind(expiresAt, clean, now)
          .run();
      }
      if ((res?.meta?.changes ?? 0) === 1) {
        return clean;
      }
    } catch {
      claimTableReady = false;
    }
  }
  if (profileData && isPlainObject(profileData)) {
    return createClaimToken(env, profileData, effectiveTtl);
  }
  return clean;
}

async function peekClaimToken(env, token) {
  const clean = String(token || '').trim();
  if (!clean || clean.length > 128) return null;
  try {
    await ensureClaimTokensTable(env);
  } catch {
    claimTableReady = false;
    return null;
  }
  const row = await env.DB.prepare(
    'SELECT data, expires_at FROM social_claim_tokens WHERE token = ?'
  )
    .bind(clean)
    .first();
  if (!row || !row.data) return null;
  if (Number(row.expires_at || 0) <= Date.now()) {
    try {
      await env.DB.prepare('DELETE FROM social_claim_tokens WHERE token = ?').bind(clean).run();
    } catch {}
    return null;
  }
  try {
    const parsed = JSON.parse(row.data);
    return isPlainObject(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

async function consumeClaimToken(env, token) {
  const clean = String(token || '').trim();
  if (!clean) return false;
  await ensureClaimTokensTable(env);
  const res = await env.DB.prepare(
    'DELETE FROM social_claim_tokens WHERE token = ? AND expires_at > ?'
  )
    .bind(clean, Date.now())
    .run();
  return (res?.meta?.changes ?? 0) === 1;
}

async function constantTimeEqualStrings(a, b) {
  const [hashA, hashB] = await Promise.all([sha256Bytes(String(a ?? '')), sha256Bytes(String(b ?? ''))]);
  return timingSafeEqualBytes(hashA, hashB);
}

function roundHalfUp1(val) {
  return Math.round(Number(val || 0) * 10 + 1e-12) / 10;
}

function createDefaultDb() {
  return {
    version: 1,
    classInfo: {
      teacherName: 'Ms. Mai Huynh',
      brandName: 'Ms. Mai Huynh English',
      tagline: 'Tri thức là chìa khóa mở ra tương lai',
      classes: [],
      classGroups: [],
      defaultTheme: 'cobalt',
    },
    teacherAccount: {
      code: 'COMAI',
      name: 'Cô Mai Huỳnh (Giáo viên)',
      email: ADMIN_TEACHER_EMAIL,
      role: 'teacher',
    },
    students: [],
    classJoinCodes: {},
    joinRequests: [],
    loginReminders: [],
    courses: [],
    courseReminders: [],
    examReminders: [],
    materials: [],
    publicHtmlItems: [],
    publicHtmlCategories: createDefaultPublicHtmlCategories(),
    collectionItems: [],
    collectionCategories: createDefaultCollectionCategories(),
    publicDocItems: [],
    publicDocCategories: createDefaultPublicDocCategories(),
    exams: [],
    submissions: [],
  };
}

function nextVersionToken(prevUpdatedAt) {
  const rand = new Uint16Array(1);
  crypto.getRandomValues(rand);
  const candidate = Date.now() * 1000 + (rand[0] % 1000);
  const prevNum = typeof prevUpdatedAt === 'number' && Number.isFinite(prevUpdatedAt) ? prevUpdatedAt : 0;
  return candidate > prevNum ? candidate : prevNum + 1 + (rand[0] % 97);
}

async function loadDbWithVersion(env) {
  let row = await env.DB.prepare("SELECT data, updated_at FROM app_state WHERE id = 'main'").first();
  if (!row) {
    const fresh = createDefaultDb();
    const initialVer = nextVersionToken(0);
    await env.DB.prepare(
      "INSERT OR IGNORE INTO app_state (id, data, updated_at) VALUES ('main', ?, ?)"
    )
      .bind(JSON.stringify(fresh), initialVer)
      .run();
    row = await env.DB.prepare("SELECT data, updated_at FROM app_state WHERE id = 'main'").first();
  }
  if (!row || typeof row.data !== 'string' || !row.data) {
    throw new Error('Corrupt database state');
  }
  let parsed;
  try {
    parsed = JSON.parse(row.data);
  } catch {
    throw new Error('Corrupt database JSON');
  }
  if (!isPlainObject(parsed)) {
    throw new Error('Invalid database root object');
  }
  if (!Array.isArray(parsed.courseReminders)) {
    parsed.courseReminders = [];
  }
  if (!Array.isArray(parsed.examReminders)) {
    parsed.examReminders = [];
  }
  if (!isPlainObject(parsed.classJoinCodes)) {
    parsed.classJoinCodes = {};
  }
  if (!Array.isArray(parsed.joinRequests)) {
    parsed.joinRequests = [];
  }
  if (!Array.isArray(parsed.loginReminders)) {
    parsed.loginReminders = [];
  }
  if (!Array.isArray(parsed.publicHtmlItems)) {
    parsed.publicHtmlItems = [];
  }
  parsed.publicHtmlCategories = ensurePublicHtmlCategories(parsed.publicHtmlCategories);
  return { data: parsed, updatedAt: row.updated_at };
}

function isTeacherEmail(db, emailLower) {
  const clean = String(emailLower || '').trim().toLowerCase();
  if (!clean) return false;
  if (clean === ADMIN_TEACHER_EMAIL) return true;
  const ta = isPlainObject(db?.teacherAccount) ? db.teacherAccount : {};
  const taEmail = String(ta.email || '').trim().toLowerCase();
  if (taEmail && taEmail === clean) return true;
  if (Array.isArray(ta.allowedEmails)) {
    for (const item of ta.allowedEmails) {
      const allowed = String(item || '').trim().toLowerCase();
      if (allowed && allowed === clean) return true;
    }
  }
  return false;
}

function findStudentByEmail(students, emailLower) {
  const clean = String(emailLower || '').trim().toLowerCase();
  if (!clean || !Array.isArray(students)) return null;
  for (const s of students) {
    if (!isPlainObject(s)) continue;
    const stuEmail = String(s.email || '').trim().toLowerCase();
    const cb = isPlainObject(s.claimedBy) ? s.claimedBy : {};
    const cbId = String(cb.socialId || '').trim().toLowerCase();
    if ((stuEmail && stuEmail === clean) || (cbId && cbId === clean)) {
      return s;
    }
  }
  return null;
}

function findPendingJoinRequestByEmail(joinRequests, emailLower) {
  const clean = String(emailLower || '').trim().toLowerCase();
  if (!clean || !Array.isArray(joinRequests)) return null;
  for (const req of joinRequests) {
    if (!isPlainObject(req)) continue;
    const rEmail = String(req.email || '').trim().toLowerCase();
    const rStatus = String(req.status || 'pending').trim().toLowerCase();
    if (rEmail && rEmail === clean && rStatus === 'pending') {
      return req;
    }
  }
  return null;
}

function normalizeJoinCode(raw) {
  return String(raw || '')
    .trim()
    .toUpperCase()
    .replace(/[\s-]+/g, '');
}

function buildJoinCodePrefix(className) {
  const stripped = String(className || '')
    .trim()
    .replace(/^lớp\s+/i, '')
    .trim()
    .replace(/[đĐ]/g, 'D')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '');
  if (!stripped) return 'CLAS';
  return stripped.slice(0, 4).padEnd(4, 'X');
}

function generateClassJoinCode(className, existingMap = null) {
  const prefix = buildJoinCodePrefix(className);
  const usedNorm = new Set();
  if (isPlainObject(existingMap)) {
    for (const [k, v] of Object.entries(existingMap)) {
      if (k === className || !isPlainObject(v) || !v.code) continue;
      usedNorm.add(normalizeJoinCode(v.code));
    }
  }
  for (let attempt = 0; attempt < 30; attempt += 1) {
    const bytes = new Uint8Array(6);
    crypto.getRandomValues(bytes);
    let suffix = '';
    for (let i = 0; i < 6; i += 1) {
      suffix += JOIN_CODE_CHARS[bytes[i] & 31];
    }
    const candidate = `${prefix}-${suffix}`;
    if (!usedNorm.has(normalizeJoinCode(candidate))) {
      return candidate;
    }
  }
  return `${prefix}-${randomHex(3).toUpperCase()}`;
}

function isJoinCodeExpired(entry, nowMs = Date.now()) {
  if (!isPlainObject(entry)) return false;
  const raw = entry.expiresAt;
  if (raw === null || raw === undefined || raw === '') return false;
  if (typeof raw === 'number' && Number.isFinite(raw)) {
    return nowMs > raw;
  }
  const expMs = parseDateTimeVNMs(raw, 'end');
  return expMs !== null && nowMs > expMs;
}

function generateStudentCode(students) {
  const used = new Set();
  let maxNum = 0;
  for (const s of Array.isArray(students) ? students : []) {
    if (!isPlainObject(s)) continue;
    const c = String(s.code || '').trim().toUpperCase();
    if (!c) continue;
    used.add(c);
    const m = c.match(/^HS(\d+)$/);
    if (m) {
      const n = parseInt(m[1], 10);
      if (Number.isFinite(n) && n > maxNum) maxNum = n;
    }
  }
  let nextNum = maxNum + 1;
  while (true) {
    const cand = `HS${String(nextNum).padStart(3, '0')}`;
    if (!used.has(cand)) return cand;
    nextNum += 1;
  }
}

async function loadDb(env) {
  const { data } = await loadDbWithVersion(env);
  return data;
}

async function mutateDbWithCas(env, mutatorFn, responder, maxRetries = 5) {
  for (let attempt = 0; attempt < maxRetries; attempt += 1) {
    const { data: db, updatedAt } = await loadDbWithVersion(env);
    const outcome = await mutatorFn(db);
    if (outcome && outcome.abortResponse) {
      return { aborted: true, response: outcome.abortResponse };
    }
    const nextDb = outcome && outcome.replaceDb ? outcome.replaceDb : db;
    const serialized = JSON.stringify(nextDb);
    const nextVer = nextVersionToken(updatedAt);
    const res = await env.DB.prepare(
      "UPDATE app_state SET data = ?, updated_at = ? WHERE id = 'main' AND updated_at = ?"
    )
      .bind(serialized, nextVer, updatedAt)
      .run();
    if ((res?.meta?.changes ?? 0) === 1) {
      return { aborted: false, result: outcome, db: nextDb };
    }
  }
  return {
    aborted: true,
    response: responder.json(409, {
      ok: false,
      error: 'Hệ thống đang bận xử lý đồng thời. Vui lòng thử lại.',
    }),
  };
}

async function readJsonObject(request) {
  try {
    const parsed = await request.json();
    if (!isPlainObject(parsed)) return { ok: false, payload: null };
    return { ok: true, payload: parsed };
  } catch {
    return { ok: false, payload: null };
  }
}

function formatDateTimeVN(date = new Date()) {
  const vn = new Date(date.getTime() + 7 * 3600 * 1000);
  const yyyy = vn.getUTCFullYear();
  const mm = String(vn.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(vn.getUTCDate()).padStart(2, '0');
  const hh = String(vn.getUTCHours()).padStart(2, '0');
  const mi = String(vn.getUTCMinutes()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd} ${hh}:${mi}`;
}

function parseDateTimeVNMs(raw, edge = 'start') {
  const clean = String(raw || '').trim();
  if (!clean) return null;

  // ISO naive datetime (e.g. from <input type="datetime-local">: "2026-11-25T08:00" or "2026-11-25 08:00:00")
  const isoNaive = clean.match(/^(\d{4})-(\d{2})-(\d{2})[T ](\d{1,2}):(\d{2})(?::(\d{2}))?$/);
  if (isoNaive) {
    const y = Number(isoNaive[1]);
    const mo = Number(isoNaive[2]) - 1;
    const d = Number(isoNaive[3]);
    const hh = Number(isoNaive[4]);
    const mi = Number(isoNaive[5]);
    const ss = isoNaive[6] !== undefined ? Number(isoNaive[6]) : edge === 'end' ? 59 : 0;
    const utcMs = Date.UTC(y, mo, d, hh, mi, ss) - 7 * 3600 * 1000;
    return Number.isFinite(utcMs) ? utcMs : null;
  }

  // Date-only ISO "YYYY-MM-DD"
  const isoDate = clean.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (isoDate) {
    const y = Number(isoDate[1]);
    const mo = Number(isoDate[2]) - 1;
    const d = Number(isoDate[3]);
    const hh = edge === 'end' ? 23 : 0;
    const mi = edge === 'end' ? 59 : 0;
    const ss = edge === 'end' ? 59 : 0;
    const utcMs = Date.UTC(y, mo, d, hh, mi, ss) - 7 * 3600 * 1000;
    return Number.isFinite(utcMs) ? utcMs : null;
  }

  // Vietnamese DD/MM/YYYY [HH:MM] (matches js/app.js parseCourseDueDateMs in UTC+7)
  const vn = clean.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})(?:[^\d]+(\d{1,2}):(\d{2}))?/);
  if (vn) {
    const d = Number(vn[1]);
    const mo = Number(vn[2]) - 1;
    const y = Number(vn[3]);
    const hh = vn[4] !== undefined ? Number(vn[4]) : edge === 'end' ? 23 : 0;
    const mi = vn[5] !== undefined ? Number(vn[5]) : edge === 'end' ? 59 : 0;
    const ss = edge === 'end' ? 59 : 0;
    const utcMs = Date.UTC(y, mo, d, hh, mi, ss) - 7 * 3600 * 1000;
    return Number.isFinite(utcMs) ? utcMs : null;
  }

  // Timezone-aware ISO string (e.g., "...Z" or "...+07:00")
  const parsed = Date.parse(clean);
  return Number.isFinite(parsed) ? parsed : null;
}

function normalizeClassToken(raw) {
  return String(raw || '')
    .trim()
    .replace(/^lớp\s+/i, '')
    .trim()
    .toUpperCase();
}

function parseTargetClasses(targetClass) {
  const raw = String(targetClass || '').trim();
  if (!raw) return [];
  const rawLow = raw.toLowerCase();
  if (
    rawLow === 'all' ||
    rawLow === 'tất cả' ||
    rawLow === 'tất cả lớp' ||
    rawLow === 'tat ca' ||
    rawLow === 'tat ca lop'
  ) {
    return [];
  }
  const parts = raw.split(',');
  const result = [];
  const seen = new Set();
  for (const part of parts) {
    const cleaned = part.trim().replace(/^lớp\s+/i, '').trim();
    const low = cleaned.toLowerCase();
    if (!cleaned) continue;
    if (
      low === 'all' ||
      low === 'tất cả' ||
      low === 'tất cả lớp' ||
      low === 'tat ca' ||
      low === 'tat ca lop'
    ) {
      return [];
    }
    const upper = cleaned.toUpperCase();
    if (!seen.has(upper)) {
      seen.add(upper);
      result.push(upper);
    }
  }
  return result;
}

function matchesTargetClass(targetClass, studentClassName) {
  const targets = parseTargetClasses(targetClass);
  if (targets.length === 0) return true;
  const stuNorm = normalizeClassToken(studentClassName);
  if (!stuNorm) return false;
  return targets.includes(stuNorm);
}

const IGNORED_CLASS_TOKENS = new Set(['', 'all', 'tất cả', 'tất cả lớp', 'tat ca', 'tat ca lop']);

function matchesExamTargetClasses(exam, studentClassName) {
  if (Array.isArray(exam?.targetClasses) && exam.targetClasses.length > 0) {
    const targets = [];
    const seen = new Set();
    for (const rawItem of exam.targetClasses) {
      const cleaned = String(rawItem || '')
        .trim()
        .replace(/^lớp\s+/i, '')
        .trim();
      const low = cleaned.toLowerCase();
      if (!cleaned || IGNORED_CLASS_TOKENS.has(low)) continue;
      const upper = cleaned.toUpperCase();
      if (!seen.has(upper)) {
        seen.add(upper);
        targets.push(upper);
      }
    }
    if (targets.length === 0) return true;
    const stuNorm = normalizeClassToken(studentClassName);
    if (!stuNorm) return false;
    return targets.includes(stuNorm);
  }
  return matchesTargetClass(exam?.targetClass, studentClassName);
}

function getExamStatus(exam) {
  const raw = String(exam?.status || 'published').trim().toLowerCase();
  return raw || 'published';
}

function isExamClosedNow(exam, nowMs = Date.now()) {
  const exStatus = getExamStatus(exam);
  if (exStatus === 'closed' || exam?.isClosed === true) return true;
  const closeMs = parseDateTimeVNMs(exam?.closeAt, 'end');
  if (closeMs !== null && nowMs > closeMs) return true;
  return false;
}

function canRevealExamScore(exam, nowMs = Date.now()) {
  const mode = String(exam?.revealScoreMode || 'immediate').trim().toLowerCase();
  if (mode === 'never') return false;
  if (mode === 'after_close') return isExamClosedNow(exam, nowMs);
  return true;
}

function canRevealExamAnswers(exam, nowMs = Date.now()) {
  const mode = String(exam?.revealAnswersMode || '').trim().toLowerCase();
  if (mode === 'never') return false;
  if (mode === 'after_close') return isExamClosedNow(exam, nowMs);
  if (mode === 'immediate') return true;
  return Boolean(exam?.revealAnswers);
}

function matchesExamAccess(exam, stuCodeUpper, studentClassName) {
  const mode = String(exam?.accessMode || '').trim().toLowerCase();
  if (mode === 'all') return { ok: true, error: '' };
  if (mode === 'students') {
    const allowed = (Array.isArray(exam?.allowedStudentCodes) ? exam.allowedStudentCodes : [])
      .map((c) => String(c || '').trim().toUpperCase())
      .filter(Boolean);
    if (!stuCodeUpper || !allowed.includes(stuCodeUpper)) {
      return { ok: false, error: 'Em không nằm trong danh sách học sinh được phép làm đề thi này.' };
    }
    return { ok: true, error: '' };
  }
  if (!matchesExamTargetClasses(exam, studentClassName)) {
    return { ok: false, error: 'Đề thi này không thuộc lớp của em.' };
  }
  return { ok: true, error: '' };
}

function matchesExamReminderForStudent(reminder, stuCodeUpper, studentClassName) {
  if (!isPlainObject(reminder)) return false;
  const rawCodes = Array.isArray(reminder.studentCodes)
    ? reminder.studentCodes
    : reminder.studentCode
      ? [reminder.studentCode]
      : [];
  const codes = rawCodes.map((c) => String(c || '').trim().toUpperCase()).filter(Boolean);
  if (codes.length > 0) {
    return Boolean(stuCodeUpper && codes.includes(stuCodeUpper));
  }
  if (hasOwn(reminder, 'targetClass') || reminder.targetClass !== undefined) {
    return matchesTargetClass(reminder.targetClass, studentClassName);
  }
  return false;
}

function normalizeQuestionType(qObj) {
  const raw = String(qObj?.type || 'mcq').trim().toLowerCase();
  if (raw === 'tf_group' || raw === 'true_false_group' || raw === 'tf4' || raw === 'tf_multi') {
    return 'tf_group';
  }
  if (raw === 'tf' || raw === 'true_false' || raw === 'truefalse') return 'tf';
  if (raw === 'fill' || raw === 'fill_blank' || raw === 'short' || raw === 'short_answer') {
    return 'fill';
  }
  return 'mcq';
}

function normalizeTfToken(raw) {
  if (raw === true) return 'TRUE';
  if (raw === false) return 'FALSE';
  const s = String(raw ?? '').trim().toUpperCase();
  if (!s) return '';
  if (s === 'A' || s === 'TRUE' || s === 'T' || s === 'ĐÚNG' || s === 'DUNG' || s === 'Đ') {
    return 'TRUE';
  }
  if (s === 'B' || s === 'FALSE' || s === 'F' || s === 'SAI' || s === 'S') {
    return 'FALSE';
  }
  return '';
}

function normalizeFillText(raw) {
  return String(raw ?? '')
    .trim()
    .replace(/\s+/g, ' ')
    .toLowerCase();
}

function getQuestionPoints(qObj) {
  const raw = qObj?.points;
  if (typeof raw === 'number') {
    return Number.isFinite(raw) && raw > 0 ? raw : 0;
  }
  if (typeof raw === 'string' && raw.trim() !== '') {
    const parsed = Number(raw.trim());
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
  }
  return 0;
}

function getTfGroupEarnedRatio(correctSubs, totalSubs) {
  if (totalSubs === 4) {
    if (correctSubs === 4) return 1.0;
    if (correctSubs === 3) return 0.5;
    if (correctSubs === 2) return 0.25;
    if (correctSubs === 1) return 0.1;
    return 0;
  }
  return totalSubs > 0 ? correctSubs / totalSubs : 0;
}

function gradeExamQuestion(qObj, rawPicked) {
  const qType = normalizeQuestionType(qObj);
  const points = getQuestionPoints(qObj);

  if (qType === 'tf_group') {
    const statements = Array.isArray(qObj?.statements) ? qObj.statements : [];
    const pickedMap = isPlainObject(rawPicked) ? rawPicked : {};
    let correctSubCount = 0;
    const totalSubCount = statements.length;
    const pickedParts = [];
    const correctParts = [];
    const statementDetails = statements.map((st, idx) => {
      const sObj = isPlainObject(st) ? st : {};
      const key = String(sObj.key || String.fromCharCode(97 + idx)).trim().toLowerCase();
      const normPicked = normalizeTfToken(hasOwn(pickedMap, key) ? pickedMap[key] : pickedMap[key.toUpperCase()]);
      const normCorrect = normalizeTfToken(sObj.correct);
      const subCorrect = Boolean(normPicked && normCorrect && normPicked === normCorrect);
      if (subCorrect) correctSubCount += 1;
      if (normPicked) pickedParts.push(`${key}:${normPicked === 'TRUE' ? 'Đ' : 'S'}`);
      if (normCorrect) correctParts.push(`${key}:${normCorrect === 'TRUE' ? 'Đ' : 'S'}`);
      return {
        key,
        text: String(sObj.text || ''),
        picked: normPicked,
        correct: normCorrect,
        isCorrect: subCorrect,
      };
    });
    const earnedRatio = getTfGroupEarnedRatio(correctSubCount, totalSubCount);
    const earnedPoints = Math.round(points * earnedRatio * 10000) / 10000;
    const isCorrect = totalSubCount > 0 && correctSubCount === totalSubCount;
    return {
      qType,
      pickedDisplay: pickedParts.join(', '),
      correctDisplay: correctParts.join(', '),
      isCorrect,
      points,
      earnedRatio,
      earnedPoints,
      correctSubCount,
      totalSubCount,
      statementDetails,
    };
  }

  if (qType === 'fill') {
    const pickedDisplay = rawPicked !== undefined && rawPicked !== null ? String(rawPicked).trim() : '';
    const pickedNorm = normalizeFillText(pickedDisplay);
    const acceptedRaw = Array.isArray(qObj?.acceptedAnswers) ? qObj.acceptedAnswers : [];
    let acceptedNorms = acceptedRaw.map((a) => normalizeFillText(a)).filter(Boolean);
    if (acceptedNorms.length === 0 && qObj?.correct !== undefined && qObj?.correct !== null) {
      acceptedNorms = String(qObj.correct)
        .split('|')
        .map((a) => normalizeFillText(a))
        .filter(Boolean);
    }
    const isCorrect = Boolean(pickedNorm && acceptedNorms.includes(pickedNorm));
    const rawCorrectStr =
      qObj?.correct !== undefined && qObj?.correct !== null ? String(qObj.correct).trim() : '';
    const correctDisplay =
      rawCorrectStr ||
      acceptedRaw
        .map((a) => String(a ?? '').trim())
        .filter(Boolean)
        .join(' | ');
    return {
      qType,
      pickedDisplay,
      correctDisplay,
      isCorrect,
      points,
      earnedRatio: isCorrect ? 1 : 0,
      earnedPoints: isCorrect ? points : 0,
    };
  }

  if (qType === 'tf') {
    const pickedDisplay =
      rawPicked !== undefined && rawPicked !== null ? String(rawPicked).trim().toUpperCase() : '';
    const normPicked = normalizeTfToken(rawPicked);
    const normCorrect = normalizeTfToken(qObj?.correct);
    const isCorrect = Boolean(normPicked && normCorrect && normPicked === normCorrect);
    const correctDisplay =
      qObj?.correct !== undefined && qObj?.correct !== null ? String(qObj.correct).trim() : '';
    return {
      qType,
      pickedDisplay,
      correctDisplay,
      isCorrect,
      points,
      earnedRatio: isCorrect ? 1 : 0,
      earnedPoints: isCorrect ? points : 0,
    };
  }

  const pickedDisplay =
    rawPicked !== undefined && rawPicked !== null ? String(rawPicked).trim().toUpperCase() : '';
  const correctNorm = String(qObj?.correct ?? '').trim().toUpperCase();
  const isCorrect = Boolean(pickedDisplay && /^[A-F]$/.test(pickedDisplay) && pickedDisplay === correctNorm);
  const correctDisplay =
    qObj?.correct !== undefined && qObj?.correct !== null ? String(qObj.correct).trim() : '';
  return {
    qType,
    pickedDisplay,
    correctDisplay,
    isCorrect,
    points,
    earnedRatio: isCorrect ? 1 : 0,
    earnedPoints: isCorrect ? points : 0,
  };
}

function evaluateCourseAccessForStudent(course, studentClassName, nowMs = Date.now()) {
  if (!isPlainObject(course)) return { visible: false, previewOnly: false };
  if (String(course.status || '').trim().toLowerCase() === 'draft') {
    return { visible: false, previewOnly: false };
  }
  if (!matchesTargetClass(course.targetClass, studentClassName)) {
    return { visible: false, previewOnly: false };
  }
  const ps = isPlainObject(course.publishSettings) ? course.publishSettings : {};
  if (ps.showInCatalog === false) {
    return { visible: false, previewOnly: false };
  }
  if (ps.mode === 'scheduled') {
    const openMs = parseDateTimeVNMs(ps.openAt, 'start');
    const closeMs = parseDateTimeVNMs(ps.closeAt, 'end');
    if (closeMs !== null && nowMs > closeMs) {
      return { visible: false, previewOnly: false };
    }
    if (openMs !== null && nowMs < openMs) {
      if (ps.allowPreviewBeforeOpen === true) {
        return { visible: true, previewOnly: true };
      }
      return { visible: false, previewOnly: false };
    }
  }
  return { visible: true, previewOnly: false };
}

function stripCourseItemForPreview(item) {
  const next = { ...item };
  next.rawContent = '';
  next.content = '';
  next.attachment = null;
  next.url = '';
  next.examId = '';
  return next;
}

function buildLessonFromItem(item, previewOnly) {
  if (previewOnly) {
    return {
      id: item.id,
      title: item.title,
      duration: item.duration || '15 phút',
      rawContent: '',
      content: '',
      attachment: null,
      type: item.type,
      examId: '',
      url: '',
    };
  }
  const att = item.attachment
    ? { ...item.attachment }
    : item.url
      ? {
          type: /^https?:\/\/(drive|docs)\.google\.com\//i.test(String(item.url)) ? 'drive' : 'link',
          name: item.title || 'Liên kết học tập',
          url: item.url,
        }
      : null;
  return {
    id: item.id,
    title: item.title,
    duration: item.duration || '15 phút',
    rawContent: item.rawContent || '',
    content: item.content || '',
    attachment: att,
    type: item.type,
    examId: item.examId || '',
    url: item.url || '',
  };
}

function sanitizeCourseForStudent(course, previewOnly) {
  const nextCourse = { ...course };
  if (previewOnly) {
    nextCourse.previewOnly = true;
  }
  if (Array.isArray(course.units)) {
    const visibleUnits = [];
    const rebuiltLessons = [];
    for (const u of course.units) {
      if (!isPlainObject(u) || u.visible === false) continue;
      const unitItems = Array.isArray(u.items)
        ? u.items
            .filter((it) => isPlainObject(it) && it.visible !== false)
            .map((it) => (previewOnly ? stripCourseItemForPreview(it) : { ...it }))
        : [];
      visibleUnits.push({ ...u, items: unitItems });
      for (const it of unitItems) {
        rebuiltLessons.push(buildLessonFromItem(it, previewOnly));
      }
    }
    nextCourse.units = visibleUnits;
    nextCourse.lessons = rebuiltLessons;
  } else if (Array.isArray(course.lessons)) {
    nextCourse.lessons = course.lessons
      .filter((l) => isPlainObject(l) && l.visible !== false)
      .map((l) => (previewOnly ? stripCourseItemForPreview(l) : { ...l }));
  }
  return nextCourse;
}

function findCourseItem(course, itemId, visibleOnly) {
  if (!isPlainObject(course)) return null;
  if (Array.isArray(course.units)) {
    for (const u of course.units) {
      if (!isPlainObject(u)) continue;
      if (visibleOnly && u.visible === false) continue;
      for (const it of Array.isArray(u.items) ? u.items : []) {
        if (!isPlainObject(it)) continue;
        if (visibleOnly && it.visible === false) continue;
        if (String(it.id || '').trim() === itemId) return it;
      }
    }
    return null;
  }
  if (Array.isArray(course.lessons)) {
    for (const l of course.lessons) {
      if (!isPlainObject(l)) continue;
      if (visibleOnly && l.visible === false) continue;
      if (String(l.id || '').trim() === itemId) return l;
    }
  }
  return null;
}

function computeClassLeaderboard(data, currentStudentCode = null, excludedExamIds = null) {
  const students = data.students || [];
  const submissions = data.submissions || [];
  const currentUpper = String(currentStudentCode || '').trim().toUpperCase();

  const subsByCode = new Map();
  for (const sub of submissions) {
    if (!isPlainObject(sub)) continue;
    const exId = String(sub.examId || '').trim();
    if (excludedExamIds && exId && excludedExamIds.has(exId)) continue;
    const sc = String(sub.studentCode || '').trim().toUpperCase();
    if (!sc) continue;
    if (!subsByCode.has(sc)) subsByCode.set(sc, []);
    subsByCode.get(sc).push(sub);
  }

  const entries = students.map((stu) => {
    const code = String(stu.code || '').trim();
    const codeUpper = code.toUpperCase();
    const stuSubs = subsByCode.get(codeUpper) || [];

    // Use best submission per examId so repeated submits cannot farm XP
    const bestByExam = new Map();
    stuSubs.forEach((s, idx) => {
      const exKey = String(s.examId || '').trim() || `__sub_${s.id || idx}`;
      const scoreVal = Number(s.score || 0);
      const prev = bestByExam.get(exKey);
      if (!prev || scoreVal > Number(prev.score || 0)) {
        bestByExam.set(exKey, s);
      }
    });
    const bestSubs = Array.from(bestByExam.values());
    const examCount = bestSubs.length;
    const avgScore =
      examCount > 0
        ? Math.round((bestSubs.reduce((acc, s) => acc + Number(s.score || 0), 0) / examCount) * 10) / 10
        : 0;
    const xp = bestSubs.reduce((acc, s) => acc + 100 + Math.round(Number(s.score || 0) * 10), 0);
    const displayName = stu.name || 'Học sinh';
    return {
      displayName,
      name: displayName,
      code,
      className: stu.className || '',
      examCount,
      avgScore,
      xp,
      isCurrentUser: Boolean(currentUpper && codeUpper === currentUpper),
    };
  });

  entries.sort((a, b) => {
    if (b.xp !== a.xp) return b.xp - a.xp;
    if (b.avgScore !== a.avgScore) return b.avgScore - a.avgScore;
    if (b.examCount !== a.examCount) return b.examCount - a.examCount;
    return a.code.localeCompare(b.code);
  });

  entries.forEach((row, idx) => {
    row.rank = idx + 1;
  });

  const top = entries.slice(0, 8);
  if (currentUpper && !top.some((r) => r.code.toUpperCase() === currentUpper)) {
    const cur = entries.find((r) => r.code.toUpperCase() === currentUpper);
    if (cur) top.push(cur);
  }
  return top;
}

function computeExamStats(data, currentStudentCode = null) {
  const studentsByCode = new Map();
  for (const s of data.students || []) {
    if (s && s.code) studentsByCode.set(String(s.code).trim().toUpperCase(), s);
  }
  const currentUpper = String(currentStudentCode || '').trim().toUpperCase();
  const attemptCounts = {};
  const bestByExamStu = new Map();

  for (const sub of data.submissions || []) {
    if (!isPlainObject(sub)) continue;
    const exId = String(sub.examId || '').trim();
    const sc = String(sub.studentCode || '').trim().toUpperCase();
    if (!exId || !sc) continue;
    attemptCounts[exId] = (attemptCounts[exId] || 0) + 1;
    const scoreVal = Number(sub.score || 0);
    const key = `${exId}::${sc}`;
    const prev = bestByExamStu.get(key);
    if (!prev || scoreVal > prev.bestScore) {
      const stu = studentsByCode.get(sc) || {};
      bestByExamStu.set(key, {
        examId: exId,
        code: stu.code || sub.studentCode || sc,
        name: stu.name || sub.studentCode || 'Học sinh',
        className: stu.className || '',
        bestScore: Math.round(scoreVal * 10) / 10,
        correctCount: Number(sub.correctCount || 0),
        total: Number(sub.total || 0),
        submittedAt: String(sub.submittedAt || ''),
        isCurrentUser: Boolean(currentUpper && sc === currentUpper),
      });
    }
  }

  const leaderboards = {};
  for (const entry of bestByExamStu.values()) {
    if (!leaderboards[entry.examId]) leaderboards[entry.examId] = [];
    leaderboards[entry.examId].push(entry);
  }

  for (const rows of Object.values(leaderboards)) {
    rows.sort((a, b) => {
      if (b.bestScore !== a.bestScore) return b.bestScore - a.bestScore;
      if (b.correctCount !== a.correctCount) return b.correctCount - a.correctCount;
      if (a.submittedAt !== b.submittedAt) return a.submittedAt.localeCompare(b.submittedAt);
      return a.code.localeCompare(b.code);
    });
    rows.forEach((row, idx) => {
      row.rank = idx + 1;
    });
  }

  return { leaderboards, attemptCounts };
}

function buildSocialRoster(data) {
  const classes = [];
  const seen = new Set();
  const rawClasses = [
    ...(Array.isArray(data?.classInfo?.classes) ? data.classInfo.classes : []),
    ...(Array.isArray(data?.classes) ? data.classes : []),
  ];
  for (const c of rawClasses) {
    const clsName = String(typeof c === 'object' && c ? c.name || '' : c || '').trim();
    if (clsName && !seen.has(clsName)) {
      seen.add(clsName);
      classes.push(clsName);
    }
  }
  for (const s of data.students || []) {
    const clsName = String(s.className || '').trim();
    if (clsName && !seen.has(clsName)) {
      seen.add(clsName);
      classes.push(clsName);
    }
  }

  const students = (data.students || []).map((s) => {
    const cb = s.claimedBy || {};
    const claimedId = String(cb.socialId || '').trim();
    return {
      id: s.id,
      code: s.code,
      name: s.name || 'Học sinh',
      className: s.className || '',
      claimed: Boolean(claimedId),
      claimedProvider: String(cb.provider || ''),
      claimedDisplayName: String(cb.displayName || ''),
    };
  });

  return { classes, students };
}

function extractUserProfile(record, fallbackAvatar = '') {
  const rec = isPlainObject(record) ? record : {};
  const cb = isPlainObject(rec.claimedBy) ? rec.claimedBy : {};
  const socialId = String(cb.socialId || '').trim();
  const avatar = String(rec.avatarUrl || cb.avatarUrl || fallbackAvatar || '').trim();
  const email = String(rec.email || (socialId.includes('@') ? socialId : '')).trim();
  return {
    avatarUrl: avatar,
    email,
    dob: String(rec.dob || '').trim(),
    gender: String(rec.gender || '').trim(),
    province: String(rec.province || '').trim(),
    phone: String(rec.phone || '').trim(),
    facebook: String(rec.facebook || '').trim(),
    school: String(rec.school || '').trim(),
    bio: String(rec.bio || '').trim(),
  };
}

function validateAndPadBase64(raw) {
  let s = /\s/.test(raw) ? raw.replace(/\s+/g, '') : raw;
  if (!s) return { ok: true, b64: '', byteLength: 0 };
  if (s.length % 4 === 1) return { ok: false, b64: '', byteLength: 0 };
  if (s.length % 4 === 2) s += '==';
  else if (s.length % 4 === 3) s += '=';
  if (!/^[A-Za-z0-9+/]*={0,2}$/.test(s)) return { ok: false, b64: '', byteLength: 0 };
  const pad = s.endsWith('==') ? 2 : s.endsWith('=') ? 1 : 0;
  return { ok: true, b64: s, byteLength: Math.max(0, (s.length / 4) * 3 - pad) };
}

function base64ToBytes(b64) {
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i += 1) {
    bytes[i] = bin.charCodeAt(i);
  }
  return bytes;
}

function validateAvatarBytes(bytes, origName) {
  if (!bytes || bytes.byteLength === 0) {
    return { status: 400, error: 'Tệp ảnh trống hoặc không đọc được.' };
  }
  if (bytes.byteLength > MAX_AVATAR_BYTES) {
    return { status: 413, error: 'Ảnh đại diện vượt quá giới hạn tối đa 5MB.' };
  }
  const ext = getFileExt(origName);
  if (!ALLOWED_AVATAR_EXTS.has(ext)) {
    return { status: 400, error: 'Chỉ hỗ trợ ảnh JPG, PNG hoặc WEBP.' };
  }
  const u8 = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  const isJpeg =
    (ext === '.jpg' || ext === '.jpeg') &&
    u8.length >= 3 &&
    u8[0] === 0xff &&
    u8[1] === 0xd8 &&
    u8[2] === 0xff;
  const isPng =
    ext === '.png' &&
    u8.length >= 8 &&
    u8[0] === 0x89 &&
    u8[1] === 0x50 &&
    u8[2] === 0x4e &&
    u8[3] === 0x47 &&
    u8[4] === 0x0d &&
    u8[5] === 0x0a &&
    u8[6] === 0x1a &&
    u8[7] === 0x0a;
  const isWebp =
    ext === '.webp' &&
    u8.length >= 12 &&
    u8[0] === 0x52 &&
    u8[1] === 0x49 &&
    u8[2] === 0x46 &&
    u8[3] === 0x46 &&
    u8[8] === 0x57 &&
    u8[9] === 0x45 &&
    u8[10] === 0x42 &&
    u8[11] === 0x50;
  if (!(isJpeg || isPng || isWebp)) {
    return { status: 400, error: 'Chỉ hỗ trợ ảnh JPG, PNG hoặc WEBP.' };
  }
  return null;
}

function normalizeProfilePayload(payload) {
  const src = isPlainObject(payload) ? payload : {};
  const updates = {};
  if (hasOwn(src, 'email')) {
    const val = String(src.email || '').trim();
    if (val.length > 120) return { error: 'Địa chỉ email quá dài (tối đa 120 ký tự).' };
    if (val && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
      return { error: 'Địa chỉ email chưa đúng định dạng.' };
    }
    updates.email = val;
  }
  if (hasOwn(src, 'dob')) {
    const val = String(src.dob || '').trim();
    if (val && !/^\d{4}-\d{2}-\d{2}$/.test(val)) {
      return { error: 'Ngày sinh chưa đúng định dạng.' };
    }
    updates.dob = val;
  }
  if (hasOwn(src, 'gender')) {
    const rawG = String(src.gender || '').trim().toLowerCase();
    const gMap = { '': '', male: 'male', nam: 'male', female: 'female', 'nữ': 'female', nu: 'female' };
    if (!hasOwn(gMap, rawG)) {
      return { error: 'Giới tính không hợp lệ.' };
    }
    updates.gender = gMap[rawG];
  }
  if (hasOwn(src, 'province')) {
    updates.province = String(src.province || '').trim().slice(0, 80);
  }
  if (hasOwn(src, 'phone')) {
    const val = String(src.phone || '').trim();
    if (val.length > 25 || (val && !/^[0-9+\-.\s()]{6,25}$/.test(val))) {
      return { error: 'Số điện thoại chưa hợp lệ.' };
    }
    updates.phone = val;
  }
  if (hasOwn(src, 'facebook')) {
    updates.facebook = String(src.facebook || '').trim().slice(0, 200);
  }
  if (hasOwn(src, 'school')) {
    updates.school = String(src.school || '').trim().slice(0, 150);
  }
  if (hasOwn(src, 'bio')) {
    updates.bio = String(src.bio || '').trim().slice(0, 500);
  }
  if (hasOwn(src, 'avatarUrl')) {
    const safeUrl = sanitizeAvatarUrl(src.avatarUrl);
    if (safeUrl === null) {
      return { error: 'Đường dẫn ảnh đại diện không hợp lệ.' };
    }
    updates.avatarUrl = safeUrl;
  }
  return { updates, error: '' };
}

function sanitizeStateForStudent(data, session) {
  const sanitized = structuredClone(data);
  const stuCodeUpper = String(session.code || '').trim().toUpperCase();
  const teacherOrig = isPlainObject(data.teacherAccount) ? data.teacherAccount : {};
  sanitized.teacherAccount = {
    code: teacherOrig.code || 'COMAI',
    name: teacherOrig.name || 'Cô Mai Huỳnh (Giáo viên)',
    role: 'teacher',
    avatarUrl: String(teacherOrig.avatarUrl || '').trim(),
  };

  let studentClassName = String(session.className || '').trim();
  const filteredStudents = [];
  for (const s of sanitized.students || []) {
    if (s && String(s.code || '').trim().toUpperCase() === stuCodeUpper) {
      studentClassName = String(s.className || studentClassName || '').trim();
      delete s.password;
      filteredStudents.push(s);
    }
  }
  sanitized.students = filteredStudents;

  sanitized.classmates = (data.students || []).map((s) => ({
    code: s.code,
    name: s.name || 'Học sinh',
    className: s.className || '',
  }));

  const nowMs = Date.now();
  const examById = new Map();
  const hiddenScoreExamIds = new Set();
  for (const ex of Array.isArray(data.exams) ? data.exams : []) {
    if (!isPlainObject(ex) || !ex.id) continue;
    const exId = String(ex.id).trim();
    examById.set(exId, ex);
    if (!canRevealExamScore(ex, nowMs)) {
      hiddenScoreExamIds.add(exId);
    }
  }

  const submittedExamIds = new Set();
  sanitized.submissions = (sanitized.submissions || [])
    .filter((sub) => sub && String(sub.studentCode || '').trim().toUpperCase() === stuCodeUpper)
    .map((sub) => {
      const exId = String(sub.examId || '').trim();
      if (exId) submittedExamIds.add(exId);
      if (exId && hiddenScoreExamIds.has(exId)) {
        return { ...sub, score: null, correctCount: null, scoreHidden: true };
      }
      return sub;
    });

  sanitized.courseReminders = (Array.isArray(sanitized.courseReminders) ? sanitized.courseReminders : []).filter(
    (r) => isPlainObject(r) && String(r.studentCode || '').trim().toUpperCase() === stuCodeUpper
  );

  const rawExamReminders = Array.isArray(data.examReminders) ? data.examReminders : [];
  sanitized.examReminders = rawExamReminders
    .map((r, idx) => ({ r, idx }))
    .filter(({ r }) => matchesExamReminderForStudent(r, stuCodeUpper, studentClassName))
    .sort((a, b) => {
      const tDiff = Number(b.r.createdAt || 0) - Number(a.r.createdAt || 0);
      if (tDiff !== 0) return tDiff;
      return b.idx - a.idx;
    })
    .map(({ r }) => structuredClone(r));

  const visibleCourses = [];
  for (const c of Array.isArray(sanitized.courses) ? sanitized.courses : []) {
    const access = evaluateCourseAccessForStudent(c, studentClassName, nowMs);
    if (!access.visible) continue;
    visibleCourses.push(sanitizeCourseForStudent(c, access.previewOnly));
  }
  sanitized.courses = visibleCourses;

  sanitized.materials = (Array.isArray(sanitized.materials) ? sanitized.materials : []).filter(
    (m) => isPlainObject(m) && matchesTargetClass(m.targetClass, studentClassName)
  );

  const visibleExamIds = new Set();
  sanitized.exams = (Array.isArray(sanitized.exams) ? sanitized.exams : [])
    .filter((ex) => {
      if (!isPlainObject(ex)) return false;
      const exStatus = getExamStatus(ex);
      if (exStatus === 'draft') return false;
      const exId = String(ex.id || '').trim();
      if (exStatus === 'closed' && !submittedExamIds.has(exId) && ex.isClosed !== true) {
        return false;
      }
      return matchesExamAccess(ex, stuCodeUpper, studentClassName).ok;
    })
    .map((exam) => {
      if (exam.id) visibleExamIds.add(String(exam.id).trim());
      const hasPassword = Boolean(String(exam.password || '').trim());
      delete exam.password;
      exam.hasPassword = hasPassword;
      for (const q of exam.questions || []) {
        if (isPlainObject(q)) {
          delete q.correct;
          delete q.acceptedAnswers;
          delete q.explanation;
          if (Array.isArray(q.statements)) {
            for (const st of q.statements) {
              if (isPlainObject(st)) {
                delete st.correct;
              }
            }
          }
        }
      }
      return exam;
    });

  sanitized.classLeaderboard = computeClassLeaderboard(data, session.code, hiddenScoreExamIds);
  const { leaderboards, attemptCounts } = computeExamStats(data, session.code);
  const filteredLeaderboards = {};
  const filteredAttemptCounts = {};
  for (const exId of visibleExamIds) {
    const rawEx = examById.get(exId);
    if (
      hasOwn(leaderboards, exId) &&
      !hiddenScoreExamIds.has(exId) &&
      rawEx?.showLeaderboard !== false
    ) {
      filteredLeaderboards[exId] = leaderboards[exId];
    }
    if (hasOwn(attemptCounts, exId)) filteredAttemptCounts[exId] = attemptCounts[exId];
  }
  sanitized.examLeaderboards = filteredLeaderboards;
  sanitized.examAttemptCounts = filteredAttemptCounts;
  delete sanitized.joinRequests;
  delete sanitized.classJoinCodes;
  delete sanitized.loginReminders;
  delete sanitized.publicHtmlItems;
  delete sanitized.publicHtmlCategories;
  return sanitized;
}

async function verifyOAuthProfile(env, provider, accessToken = '', credential = '') {
  const prov = String(provider || 'google').trim().toLowerCase();
  if (prov !== 'google') return null;
  const token = String(accessToken || '').trim();
  const cred = String(credential || '').trim();
  const expectedGoogleClientId = String(env?.GOOGLE_CLIENT_ID || '').trim();

  if (token) {
    try {
      if (expectedGoogleClientId) {
        const tiResp = await fetch(
          'https://oauth2.googleapis.com/tokeninfo?access_token=' + encodeURIComponent(token),
          { headers: { Accept: 'application/json' } }
        );
        if (!tiResp.ok) return null;
        const ti = await tiResp.json();
        const aud = String(ti?.aud || ti?.azp || '').trim();
        if (aud !== expectedGoogleClientId) return null;
      }
      const resp = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
        headers: { Authorization: `Bearer ${token}`, Accept: 'application/json' },
      });
      if (resp.ok) {
        const g = await resp.json();
        const email = String(g.email || '').trim();
        const sub = String(g.sub || '').trim();
        if (email && g.email_verified !== true && String(g.email_verified).toLowerCase() !== 'true') {
          return null;
        }
        const socialId = (email || (sub ? `google_${sub}` : '')).toLowerCase();
        if (socialId) {
          const fallbackName = email.includes('@') ? email.split('@')[0] : 'Học sinh';
          return {
            provider: 'google',
            socialId,
            socialEmail: email.toLowerCase(),
            displayName: String(g.name || fallbackName).trim().slice(0, 120),
            avatarUrl: sanitizeAvatarUrl(g.picture) || '',
          };
        }
      }
    } catch {}
  }

  if (cred) {
    try {
      const resp = await fetch(
        'https://oauth2.googleapis.com/tokeninfo?id_token=' + encodeURIComponent(cred),
        { headers: { Accept: 'application/json' } }
      );
      if (resp.ok) {
        const t = await resp.json();
        if (expectedGoogleClientId && String(t.aud || '').trim() !== expectedGoogleClientId) {
          return null;
        }
        if (t.exp && Number(t.exp) * 1000 <= Date.now()) {
          return null;
        }
        const email = String(t.email || '').trim();
        const sub = String(t.sub || '').trim();
        if (email && t.email_verified !== true && String(t.email_verified).toLowerCase() !== 'true') {
          return null;
        }
        const socialId = (email || (sub ? `google_${sub}` : '')).toLowerCase();
        if (socialId) {
          const fallbackName = email.includes('@') ? email.split('@')[0] : 'Học sinh';
          return {
            provider: 'google',
            socialId,
            socialEmail: email.toLowerCase(),
            displayName: String(t.name || fallbackName).trim().slice(0, 120),
            avatarUrl: sanitizeAvatarUrl(t.picture) || '',
          };
        }
      }
    } catch {}
  }

  return null;
}

function getFileExt(filename) {
  const base = String(filename || '').trim().toLowerCase().split(/[\\/]/).pop() || '';
  const dotIdx = base.lastIndexOf('.');
  return dotIdx >= 0 ? base.slice(dotIdx) : '';
}

function sanitizeFilename(name) {
  const base = String(name || 'file').split(/[\\/]/).pop() || 'file';
  let cleaned = base
    .replace(/[^a-zA-Z0-9._-]/g, '_')
    .replace(/\.{2,}/g, '.')
    .replace(/^\.+/, '')
    .replace(/\.+$/, '');
  if (cleaned.length > 140) {
    const ext = getFileExt(cleaned);
    const stem = ext ? cleaned.slice(0, cleaned.length - ext.length) : cleaned;
    cleaned = stem.slice(0, Math.max(1, 140 - ext.length)) + ext;
  }
  return cleaned || `upload_${Date.now()}.bin`;
}

function arrayBufferToBase64(buffer) {
  const bytes = new Uint8Array(buffer);
  const parts = [];
  const chunkSize = 0x4000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    parts.push(String.fromCharCode(...bytes.subarray(i, i + chunkSize)));
  }
  return btoa(parts.join(''));
}

function isValidAppKey(appKey) {
  return typeof appKey === 'string' && APP_KEY_RE.test(appKey);
}

const PUBLIC_HTML_ALLOWED_TONES = new Set(['crimson', 'cobalt', 'emerald']);
const PUBLIC_HTML_ALLOWED_COVERS = new Set([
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
  '/assets/card-exam-reading.svg',
]);
const PUBLIC_HTML_UPLOAD_COVER_RE = /^\/uploads\/[a-zA-Z0-9._-]+\.(?:png|jpe?g|webp|gif)$/i;
const PUBLIC_HTML_CATEGORY_ID_RE = /^[a-z0-9][a-z0-9_-]{0,47}$/;
const PUBLIC_HTML_RESERVED_CATEGORIES = new Set(['all', 'soon']);
const DEFAULT_PUBLIC_HTML_CATEGORIES = [
  { id: 'game', label: 'Game vui' },
  { id: 'doc', label: 'Tài liệu' },
];

function cleanLegacyPublicHtmlLabel(label) {
  const s = String(label || '').trim().slice(0, 60);
  if (/^game\s+vui\s+html5?$/i.test(s)) return 'Game vui';
  if (/^tài\s+liệu\s+html5?$/i.test(s)) return 'Tài liệu';
  return s;
}

function cleanLegacyPublicHtmlTag(tag) {
  const s = String(tag || '').trim().slice(0, 40);
  if (/^html5?\s+tương\s+tác$/i.test(s)) return 'Tương tác';
  return s;
}

function createDefaultPublicHtmlCategories() {
  return DEFAULT_PUBLIC_HTML_CATEGORIES.map((c) => ({ id: c.id, label: c.label }));
}

function formatPublicHtmlCreatedAtVN(ms = Date.now()) {
  const vn = new Date(Number(ms) + 7 * 3600 * 1000);
  const dd = String(vn.getUTCDate()).padStart(2, '0');
  const mm = String(vn.getUTCMonth() + 1).padStart(2, '0');
  const yyyy = vn.getUTCFullYear();
  const hh = String(vn.getUTCHours()).padStart(2, '0');
  const mi = String(vn.getUTCMinutes()).padStart(2, '0');
  return `${dd}/${mm}/${yyyy} ${hh}:${mi}`;
}

function extractAppKeyFromUrl(rawUrl) {
  if (typeof rawUrl !== 'string') return '';
  const clean = rawUrl.trim();
  if (!clean.startsWith('/html-apps/')) return '';
  const rest = clean.slice('/html-apps/'.length);
  const firstSeg = rest.split(/[/?#]/, 1)[0];
  let decoded = firstSeg;
  try {
    decoded = decodeURIComponent(firstSeg);
  } catch {
    return '';
  }
  decoded = decoded.trim();
  return isValidAppKey(decoded) ? decoded : '';
}

function extractItemAppKey(obj) {
  if (!isPlainObject(obj)) return '';
  if (typeof obj.appKey === 'string') {
    const directClean = obj.appKey.trim();
    if (isValidAppKey(directClean)) return directClean;
  }
  for (const field of ['file', 'fileUrl', 'url']) {
    const found = extractAppKeyFromUrl(obj[field]);
    if (found) return found;
  }
  return '';
}

function recordReferencesAppKey(rec, targetAppKey) {
  if (!isPlainObject(rec)) return false;
  if (extractItemAppKey(rec) === targetAppKey) return true;
  if (isPlainObject(rec.attachment) && extractItemAppKey(rec.attachment) === targetAppKey) return true;
  return false;
}

function isAppKeyReferencedInDb(db, targetAppKey, excludePublicHtmlId = '') {
  if (!isValidAppKey(targetAppKey) || !isPlainObject(db)) return false;
  for (const m of Array.isArray(db.materials) ? db.materials : []) {
    if (recordReferencesAppKey(m, targetAppKey)) return true;
  }
  for (const c of Array.isArray(db.courses) ? db.courses : []) {
    if (!isPlainObject(c)) continue;
    for (const u of Array.isArray(c.units) ? c.units : []) {
      if (!isPlainObject(u)) continue;
      for (const it of Array.isArray(u.items) ? u.items : []) {
        if (recordReferencesAppKey(it, targetAppKey)) return true;
      }
    }
    for (const l of Array.isArray(c.lessons) ? c.lessons : []) {
      if (recordReferencesAppKey(l, targetAppKey)) return true;
    }
  }
  for (const p of Array.isArray(db.publicHtmlItems) ? db.publicHtmlItems : []) {
    if (!isPlainObject(p)) continue;
    if (excludePublicHtmlId && String(p.id || '').trim() === excludePublicHtmlId) continue;
    if (extractItemAppKey(p) === targetAppKey) return true;
  }
  return false;
}

async function deleteHtmlAppBundleFromD1(env, appKey) {
  if (!isValidAppKey(appKey)) return;
  const appPrefix = `app/${appKey}/`;
  const appUpper = prefixUpperBound(appPrefix);
  await env.DB.prepare(
    'DELETE FROM uploads WHERE name >= ? AND name < ? AND substr(name, 1, ?) = ?'
  )
    .bind(appPrefix, appUpper, appPrefix.length, appPrefix)
    .run();
  if (isS3Configured(env)) {
    await s3DeletePrefix(env, appPrefix);
  }
}

const DEFAULT_PUBLIC_DOC_CATEGORIES = [
  { id: 'tai-lieu-hoc-tap', label: 'Tài liệu học tập' },
  { id: 'de-on-tap', label: 'Đề ôn tập' },
  { id: 'ngu-phap-tu-vung', label: 'Ngữ pháp & Từ vựng' },
];
const PUBLIC_DOC_UPLOAD_URL_RE = /^\/uploads\/[a-zA-Z0-9._-]+\.(?:pdf|docx?|pptx?|xlsx?|png|jpe?g|webp|gif)$/i;

function createDefaultPublicDocCategories() {
  return DEFAULT_PUBLIC_DOC_CATEGORIES.map((c) => ({ ...c }));
}

function normalizePublicDocCategories(rawList) {
  return normalizeCollectionCategories(rawList);
}

function ensurePublicDocCategories(rawList) {
  const normalized = normalizePublicDocCategories(rawList);
  return normalized.length > 0 ? normalized : createDefaultPublicDocCategories();
}

function normalizePublicDocUrl(rawUrl) {
  let clean = String(rawUrl || '').trim();
  if (!clean) return '';
  if (clean.startsWith('uploads/')) clean = `/${clean}`;
  if (clean.includes('..') || clean.includes('\\')) return '';
  return PUBLIC_DOC_UPLOAD_URL_RE.test(clean) ? clean : '';
}

function detectPublicDocFileKind(fileUrl, fileName = '') {
  const probe = `${String(fileName || '')} ${String(fileUrl || '')}`.toLowerCase();
  const extMatch = probe.match(/\.(pdf|docx|doc|pptx|ppt|xlsx|xls|png|jpeg|jpg|webp|gif)\b/);
  const ext = extMatch ? `.${extMatch[1]}` : '';
  if (ext === '.pdf') return { fileType: 'PDF', fileExt: '.pdf' };
  if (ext === '.doc' || ext === '.docx') return { fileType: 'WORD', fileExt: ext };
  if (['.png', '.jpg', '.jpeg', '.webp', '.gif'].includes(ext)) return { fileType: 'IMAGE', fileExt: ext };
  return { fileType: 'OTHER', fileExt: ext || '.bin' };
}

function sanitizePublicDocItem(rawItem, categoryMap = null) {
  if (!isPlainObject(rawItem)) return null;
  const id = String(rawItem.id || '').trim();
  const title = String(rawItem.title || '').trim().slice(0, 160);
  const fileUrl = normalizePublicDocUrl(rawItem.fileUrl);
  if (!id || !title || !fileUrl) return null;
  const fileName =
    String(rawItem.fileName || '').trim().slice(0, 160) ||
    fileUrl.split('/').pop() ||
    'tai-lieu';
  const kind = detectPublicDocFileKind(fileUrl, fileName);
  const category = normalizeCollectionCategoryId(rawItem.category) || 'tai-lieu-hoc-tap';
  const mappedLabel = categoryMap instanceof Map ? categoryMap.get(category) : '';
  const categoryLabel =
    String(mappedLabel || rawItem.categoryLabel || '').trim().slice(0, 60) || 'Tài liệu học tập';
  const createdAtMsRaw = Number(rawItem.createdAtMs);
  const createdAtMs =
    Number.isFinite(createdAtMsRaw) && createdAtMsRaw > 0 ? Math.trunc(createdAtMsRaw) : Date.now();
  const updatedAtMsRaw = Number(rawItem.updatedAtMs);
  const updatedAtMs =
    Number.isFinite(updatedAtMsRaw) && updatedAtMsRaw > 0 ? Math.trunc(updatedAtMsRaw) : createdAtMs;
  const createdAt =
    String(rawItem.createdAt || '').trim().slice(0, 40) || formatPublicHtmlCreatedAtVN(createdAtMs);

  return {
    id: id.slice(0, 120),
    title,
    category,
    categoryLabel,
    summary: String(rawItem.summary || '').trim().slice(0, 320),
    fileUrl,
    fileName,
    fileType: kind.fileType,
    fileExt: kind.fileExt,
    fileSize: String(rawItem.fileSize || '').trim().slice(0, 40),
    hidden: Boolean(rawItem.hidden),
    createdAt,
    createdAtMs,
    updatedAtMs,
  };
}

function sortPublicDocItemsDesc(items) {
  return [...(Array.isArray(items) ? items : [])].sort((a, b) => {
    const ma = Number(a?.createdAtMs) || 0;
    const mb = Number(b?.createdAtMs) || 0;
    if (mb !== ma) return mb - ma;
    return String(b?.id || '').localeCompare(String(a?.id || ''));
  });
}

function buildPublicDocCategoriesWithCounts(dbCategories, items) {
  const base = ensurePublicDocCategories(dbCategories);
  const counts = new Map();
  const labelMap = new Map(base.map((c) => [c.id, c.label]));
  for (const it of Array.isArray(items) ? items : []) {
    if (!isPlainObject(it)) continue;
    const catId = normalizeCollectionCategoryId(it.category) || 'tai-lieu-hoc-tap';
    counts.set(catId, (counts.get(catId) || 0) + 1);
    if (!labelMap.has(catId)) {
      labelMap.set(catId, String(it.categoryLabel || '').trim().slice(0, 60) || catId);
    }
  }
  const out = [];
  for (const [id, label] of labelMap.entries()) {
    out.push({ id, label, count: counts.get(id) || 0 });
  }
  out.sort((a, b) => String(a.label || '').localeCompare(String(b.label || ''), 'vi', { sensitivity: 'base' }));
  return out;
}

const DEFAULT_COLLECTION_CATEGORIES = [{ id: 'dong-ho-co', label: 'Đồng hồ cổ' }];
const COLLECTION_CATEGORY_ID_RE = /^[a-z0-9-]{1,48}$/;
const COLLECTION_RESERVED_CATEGORIES = new Set(['all', 'tat-ca', 'featured', 'noi-bat']);
const COLLECTION_UPLOAD_IMAGE_RE = /^\/uploads\/[a-zA-Z0-9._-]+\.(?:png|jpe?g|webp|gif)$/i;
const COLLECTION_ASSET_IMAGE_RE = /^\/assets\/[a-zA-Z0-9._/-]+\.(?:png|jpe?g|webp|gif|svg)$/i;

function createDefaultCollectionCategories() {
  return DEFAULT_COLLECTION_CATEGORIES.map((c) => ({ ...c }));
}

function normalizeCollectionCategoryId(rawCat) {
  const clean = String(rawCat || '').trim().toLowerCase();
  if (!clean || COLLECTION_RESERVED_CATEGORIES.has(clean)) return '';
  return COLLECTION_CATEGORY_ID_RE.test(clean) ? clean : '';
}

function normalizeCollectionCategories(rawList) {
  if (!Array.isArray(rawList)) return [];
  const out = [];
  const seenIds = new Set();
  const seenLabels = new Set();
  for (const entry of rawList) {
    if (!isPlainObject(entry)) continue;
    const id = normalizeCollectionCategoryId(entry.id);
    const label = String(entry.label || '').trim().slice(0, 60);
    if (!id || !label) continue;
    const labelKey = label.toLowerCase();
    if (seenIds.has(id) || seenLabels.has(labelKey)) continue;
    seenIds.add(id);
    seenLabels.add(labelKey);
    out.push({ id, label });
  }
  return out;
}

function ensureCollectionCategories(rawList) {
  const normalized = normalizeCollectionCategories(rawList);
  return normalized.length > 0 ? normalized : createDefaultCollectionCategories();
}

function generateCollectionCategorySlug(label, usedIds = null) {
  const ascii = String(label || '')
    .trim()
    .replace(/[đĐ]/g, 'd')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  let base = ascii.slice(0, 48).replace(/-+$/g, '');
  if (!base || COLLECTION_RESERVED_CATEGORIES.has(base) || !COLLECTION_CATEGORY_ID_RE.test(base)) {
    base = 'bo-suu-tap';
  }
  const taken = usedIds instanceof Set ? usedIds : new Set();
  let candidate = base;
  let counter = 2;
  while (taken.has(candidate) || COLLECTION_RESERVED_CATEGORIES.has(candidate)) {
    const suffix = `-${counter}`;
    const head = base.slice(0, 48 - suffix.length).replace(/-+$/g, '') || 'bo';
    candidate = `${head}${suffix}`;
    counter += 1;
  }
  return candidate;
}

function normalizeCollectionImagePath(rawImg) {
  let clean = String(rawImg || '').trim();
  if (!clean) return '';
  if (clean.startsWith('uploads/') || clean.startsWith('assets/')) {
    clean = `/${clean}`;
  }
  if (clean.includes('..') || clean.includes('\\')) return '';
  if (COLLECTION_UPLOAD_IMAGE_RE.test(clean) || COLLECTION_ASSET_IMAGE_RE.test(clean)) {
    return clean;
  }
  return '';
}

function normalizeCollectionImagesList(rawImages, fallbackCover = '') {
  const list = Array.isArray(rawImages) ? rawImages : [];
  const out = [];
  const seen = new Set();
  for (const entry of list) {
    const img = normalizeCollectionImagePath(entry);
    if (!img || seen.has(img)) continue;
    seen.add(img);
    out.push(img);
    if (out.length >= 6) break;
  }
  const fb = normalizeCollectionImagePath(fallbackCover);
  if (out.length === 0 && fb) out.push(fb);
  return out;
}

function sanitizeCollectionItem(rawItem, categoryMap = null) {
  if (!isPlainObject(rawItem)) return null;
  const id = String(rawItem.id || '').trim();
  const title = String(rawItem.title || '').trim().slice(0, 160);
  if (!id || !title) return null;
  const images = normalizeCollectionImagesList(rawItem.images, rawItem.cover);
  if (images.length === 0) return null;
  const category = normalizeCollectionCategoryId(rawItem.category) || 'dong-ho-co';
  const mappedLabel = categoryMap instanceof Map ? categoryMap.get(category) : '';
  const categoryLabel =
    String(mappedLabel || rawItem.categoryLabel || '').trim().slice(0, 60) ||
    (category === 'dong-ho-co' ? 'Đồng hồ cổ' : category);
  const createdAtMsRaw = Number(rawItem.createdAtMs);
  const createdAtMs =
    Number.isFinite(createdAtMsRaw) && createdAtMsRaw > 0 ? Math.trunc(createdAtMsRaw) : Date.now();
  const updatedAtMsRaw = Number(rawItem.updatedAtMs);
  const updatedAtMs =
    Number.isFinite(updatedAtMsRaw) && updatedAtMsRaw > 0 ? Math.trunc(updatedAtMsRaw) : createdAtMs;
  const createdAt =
    String(rawItem.createdAt || '').trim().slice(0, 40) || formatPublicHtmlCreatedAtVN(createdAtMs);

  return {
    id: id.slice(0, 120),
    title,
    category,
    categoryLabel,
    origin: String(rawItem.origin || '').trim().slice(0, 120),
    era: String(rawItem.era || '').trim().slice(0, 80),
    material: String(rawItem.material || '').trim().slice(0, 160),
    summary: String(rawItem.summary || '').trim().slice(0, 320),
    story: String(rawItem.story || '').trim().slice(0, 8000),
    images,
    cover: images[0],
    featured: Boolean(rawItem.featured),
    createdAt,
    createdAtMs,
    updatedAtMs,
  };
}

function sortCollectionItemsDesc(items) {
  return [...(Array.isArray(items) ? items : [])].sort((a, b) => {
    const fa = a?.featured ? 1 : 0;
    const fb = b?.featured ? 1 : 0;
    if (fa !== fb) return fb - fa;
    const ma = Number(a?.createdAtMs) || 0;
    const mb = Number(b?.createdAtMs) || 0;
    if (mb !== ma) return mb - ma;
    return String(b?.id || '').localeCompare(String(a?.id || ''));
  });
}

function buildCollectionCategoriesWithCounts(dbCategories, items) {
  const base = ensureCollectionCategories(dbCategories);
  const counts = new Map();
  const labelMap = new Map(base.map((c) => [c.id, c.label]));
  for (const it of Array.isArray(items) ? items : []) {
    if (!isPlainObject(it)) continue;
    const catId = normalizeCollectionCategoryId(it.category) || 'dong-ho-co';
    counts.set(catId, (counts.get(catId) || 0) + 1);
    if (!labelMap.has(catId)) {
      labelMap.set(
        catId,
        String(it.categoryLabel || '').trim().slice(0, 60) ||
          (catId === 'dong-ho-co' ? 'Đồng hồ cổ' : catId)
      );
    }
  }
  const out = [];
  for (const [id, label] of labelMap.entries()) {
    out.push({ id, label, count: counts.get(id) || 0 });
  }
  out.sort((a, b) => String(a.label || '').localeCompare(String(b.label || ''), 'vi', { sensitivity: 'base' }));
  return out;
}

function sanitizeCourseForPublicCatalog(course, nowMs = Date.now()) {
  if (!isPlainObject(course)) return null;
  if (String(course.status || '').trim().toLowerCase() === 'draft') return null;
  const ps = isPlainObject(course.publishSettings) ? course.publishSettings : {};
  if (ps.showInCatalog === false) return null;
  if (ps.mode === 'scheduled') {
    const closeMs = parseDateTimeVNMs(ps.closeAt, 'end');
    if (closeMs !== null && nowMs > closeMs) return null;
  }
  const id = String(course.id || '').trim();
  const title = String(course.title || '').trim().slice(0, 180);
  if (!id || !title) return null;

  const rawUnits = Array.isArray(course.units) ? course.units : [];
  const rawLessons = Array.isArray(course.lessons) ? course.lessons : [];
  const itemCounts = { lecture: 0, document: 0, exam: 0, link: 0 };
  const units = [];
  let lessonCount = 0;

  const normalizeItemType = (it) => {
    const t = String(it?.type || '').trim().toLowerCase();
    if (t === 'material') return 'document';
    if (t === 'document' || t === 'lecture' || t === 'exam' || t === 'link') return t;
    if (it?.examId) return 'exam';
    if (it?.url) return 'link';
    return 'lecture';
  };

  if (rawUnits.length > 0) {
    for (let uIdx = 0; uIdx < rawUnits.length; uIdx += 1) {
      const u = rawUnits[uIdx];
      if (!isPlainObject(u) || u.visible === false) continue;
      const visibleItems = [];
      for (const it of Array.isArray(u.items) ? u.items : []) {
        if (!isPlainObject(it) || it.visible === false) continue;
        const type = normalizeItemType(it);
        itemCounts[type] = (itemCounts[type] || 0) + 1;
        lessonCount += 1;
        visibleItems.push({
          id: String(it.id || `item-${lessonCount}`).slice(0, 80),
          title: String(it.title || 'Bài học').trim().slice(0, 160),
          type,
          duration: String(it.duration || '').trim().slice(0, 40),
        });
      }
      units.push({
        id: String(u.id || `unit-${uIdx + 1}`).slice(0, 80),
        title: String(u.title || `Chương ${uIdx + 1}`).trim().slice(0, 160),
        items: visibleItems,
      });
    }
  } else if (rawLessons.length > 0) {
    const visibleItems = [];
    for (const l of rawLessons) {
      if (!isPlainObject(l) || l.visible === false) continue;
      const type = normalizeItemType(l);
      itemCounts[type] = (itemCounts[type] || 0) + 1;
      lessonCount += 1;
      visibleItems.push({
        id: String(l.id || `les-${lessonCount}`).slice(0, 80),
        title: String(l.title || 'Bài học').trim().slice(0, 160),
        type,
        duration: String(l.duration || '').trim().slice(0, 40),
      });
    }
    if (visibleItems.length > 0) {
      units.push({ id: 'unit-1', title: 'Nội dung khóa học', items: visibleItems });
    }
  }

  const coverImage = normalizeCollectionImagePath(course.coverImage || '');
  const schedule = Array.isArray(course.schedule)
    ? course.schedule
        .filter((s) => isPlainObject(s) && String(s.title || '').trim())
        .slice(0, 6)
        .map((s) => ({
          dayLabel: String(s.dayLabel || '').trim().slice(0, 40),
          dayNumber: String(s.dayNumber || '').trim().slice(0, 20),
          time: String(s.time || '').trim().slice(0, 30),
          title: String(s.title || '').trim().slice(0, 120),
          subtitle: String(s.subtitle || '').trim().slice(0, 160),
        }))
    : [];

  return {
    id: id.slice(0, 120),
    title,
    subtitle: String(course.subtitle || '').trim().slice(0, 320),
    targetClass: String(course.targetClass || '').trim().slice(0, 160) || 'Tất cả lớp',
    coverImage,
    gradient: String(course.gradient || 'from-emerald-600 to-teal-700').trim().slice(0, 80),
    instructorName: String(course.instructorName || 'Cô Mai Huỳnh').trim().slice(0, 80),
    weeklySchedule: String(course.weeklySchedule || '').trim().slice(0, 120),
    weekLabel: String(course.weekLabel || '').trim().slice(0, 80),
    rating: String(course.rating || '4,9').trim().slice(0, 16),
    ratingCount: Number.isFinite(Number(course.ratingCount)) ? Math.max(0, Math.trunc(Number(course.ratingCount))) : 0,
    unitCount: units.length,
    lessonCount,
    itemCounts,
    units,
    schedule,
  };
}

function normalizePublicHtmlCategoryId(rawCat) {
  const clean = String(rawCat || '').trim().toLowerCase();
  if (!clean || PUBLIC_HTML_RESERVED_CATEGORIES.has(clean)) return '';
  return PUBLIC_HTML_CATEGORY_ID_RE.test(clean) ? clean : '';
}

function normalizePublicHtmlCategory(rawCat, fallback = 'doc') {
  const clean = normalizePublicHtmlCategoryId(rawCat);
  return clean || fallback;
}

function getDefaultPublicHtmlCategoryLabel(category) {
  if (category === 'game') return 'Game vui';
  if (category === 'doc') return 'Tài liệu';
  return String(category || 'doc');
}

function normalizePublicHtmlCategories(rawList) {
  if (!Array.isArray(rawList)) return [];
  const out = [];
  const seenIds = new Set();
  const seenLabels = new Set();
  for (const entry of rawList) {
    if (!isPlainObject(entry)) continue;
    const id = normalizePublicHtmlCategoryId(entry.id);
    const label = cleanLegacyPublicHtmlLabel(entry.label);
    if (!id || !label) continue;
    const labelKey = label.toLowerCase();
    if (seenIds.has(id) || seenLabels.has(labelKey)) continue;
    seenIds.add(id);
    seenLabels.add(labelKey);
    out.push({ id, label });
  }
  return out;
}

function ensurePublicHtmlCategories(rawList) {
  const normalized = normalizePublicHtmlCategories(rawList);
  return normalized.length > 0 ? normalized : createDefaultPublicHtmlCategories();
}

function generatePublicHtmlCategorySlug(label, usedIds = null) {
  const ascii = String(label || '')
    .trim()
    .replace(/[đĐ]/g, 'd')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  let base = ascii.slice(0, 48).replace(/-+$/g, '');
  if (!base || PUBLIC_HTML_RESERVED_CATEGORIES.has(base) || !PUBLIC_HTML_CATEGORY_ID_RE.test(base)) {
    base = 'category';
  }
  const taken = usedIds instanceof Set ? usedIds : new Set();
  let candidate = base;
  let counter = 2;
  while (taken.has(candidate) || PUBLIC_HTML_RESERVED_CATEGORIES.has(candidate)) {
    const suffix = `-${counter}`;
    const head = base.slice(0, 48 - suffix.length).replace(/-+$/g, '') || 'cat';
    candidate = `${head}${suffix}`;
    counter += 1;
  }
  return candidate;
}

function getPublicHtmlCategoryLabel(category, categories = null, fallbackLabel = '') {
  const catId = normalizePublicHtmlCategory(category);
  if (Array.isArray(categories)) {
    const found = categories.find((c) => isPlainObject(c) && normalizePublicHtmlCategoryId(c.id) === catId);
    if (found && String(found.label || '').trim()) {
      return cleanLegacyPublicHtmlLabel(found.label);
    }
  }
  const fb = cleanLegacyPublicHtmlLabel(fallbackLabel);
  if (fb) return fb;
  return getDefaultPublicHtmlCategoryLabel(catId);
}

function buildPublicHtmlCategoriesFromDb(dbCategories, items) {
  const base = ensurePublicHtmlCategories(dbCategories);
  const out = base.map((c) => ({ id: c.id, label: c.label }));
  const seenIds = new Set(out.map((c) => c.id));
  for (const it of Array.isArray(items) ? items : []) {
    if (!isPlainObject(it)) continue;
    const catId = normalizePublicHtmlCategory(it.category);
    if (seenIds.has(catId)) continue;
    seenIds.add(catId);
    const label =
      String(it.categoryLabel || '').trim().slice(0, 60) || getDefaultPublicHtmlCategoryLabel(catId);
    out.push({ id: catId, label });
  }
  return out;
}

function normalizePublicHtmlTone(rawTone, category) {
  const tone = String(rawTone || '').trim().toLowerCase();
  if (PUBLIC_HTML_ALLOWED_TONES.has(tone)) return tone;
  return category === 'game' ? 'crimson' : 'cobalt';
}

function normalizePublicHtmlCover(rawCover, category) {
  let cover = String(rawCover || '').trim();
  if (cover && !cover.startsWith('/')) {
    cover = '/' + cover.replace(/^\/+/, '');
  }
  if (
    PUBLIC_HTML_ALLOWED_COVERS.has(cover) ||
    (!cover.includes('..') && PUBLIC_HTML_UPLOAD_COVER_RE.test(cover))
  ) {
    return cover;
  }
  return '/assets/cover-speak-english.webp';
}

function normalizePublicHtmlTags(rawTags) {
  if (!Array.isArray(rawTags)) return [];
  const out = [];
  for (const t of rawTags) {
    if (typeof t !== 'string' && typeof t !== 'number') continue;
    const clean = cleanLegacyPublicHtmlTag(t);
    if (clean) {
      out.push(clean);
      if (out.length >= 5) break;
    }
  }
  return out;
}

function derivePublicHtmlFileName(rawFileName, fileUrl) {
  const explicit = String(rawFileName || '').trim().slice(0, 180);
  if (explicit) return explicit;
  const pathOnly = String(fileUrl || '').split(/[?#]/, 1)[0].replace(/\/+$/, '');
  const lastSeg = pathOnly.split('/').pop() || '';
  try {
    return decodeURIComponent(lastSeg).trim().slice(0, 180) || 'index.html';
  } catch {
    return lastSeg.trim().slice(0, 180) || 'index.html';
  }
}

function validatePublicHtmlFileAndAppKey(rawFile, rawAppKey) {
  if (typeof rawFile !== 'string') {
    return { ok: false, file: '', appKey: '', error: 'Thiếu đường dẫn file HTML.' };
  }
  const cleanFile = rawFile.trim();
  if (!cleanFile || cleanFile.length > 1024) {
    return { ok: false, file: '', appKey: '', error: 'Đường dẫn file HTML không hợp lệ.' };
  }
  for (let i = 0; i < cleanFile.length; i += 1) {
    const code = cleanFile.charCodeAt(i);
    const ch = cleanFile[i];
    if (code < 32 || code === 127 || ch === '\\' || ch === '"' || ch === "'" || ch === '<' || ch === '>') {
      return { ok: false, file: '', appKey: '', error: 'Đường dẫn file HTML chứa ký tự không hợp lệ.' };
    }
  }
  const pathOnly = cleanFile.split(/[?#]/, 1)[0];
  const segments = pathOnly.split('/').filter(Boolean);
  if (segments.some((seg) => seg === '.' || seg === '..')) {
    return { ok: false, file: '', appKey: '', error: 'Đường dẫn file HTML không hợp lệ.' };
  }

  let providedKey = '';
  if (rawAppKey !== undefined && rawAppKey !== null) {
    if (typeof rawAppKey !== 'string') {
      return { ok: false, file: '', appKey: '', error: 'appKey không hợp lệ.' };
    }
    providedKey = rawAppKey.trim();
    if (providedKey && !isValidAppKey(providedKey)) {
      return { ok: false, file: '', appKey: '', error: 'appKey không hợp lệ.' };
    }
  }

  if (cleanFile.startsWith('/html-apps/')) {
    const rest = pathOnly.slice('/html-apps/'.length);
    const firstSeg = rest.split('/', 1)[0];
    let extractedKey = '';
    try {
      extractedKey = decodeURIComponent(firstSeg).trim();
    } catch {
      return { ok: false, file: '', appKey: '', error: 'appKey trong đường dẫn file không hợp lệ.' };
    }
    if (!isValidAppKey(extractedKey)) {
      return { ok: false, file: '', appKey: '', error: 'appKey trong đường dẫn file không hợp lệ.' };
    }
    if (providedKey && providedKey !== extractedKey) {
      return { ok: false, file: '', appKey: '', error: 'appKey không khớp với đường dẫn file.' };
    }
    return { ok: true, file: cleanFile, appKey: extractedKey, error: '' };
  }

  if (cleanFile.startsWith('/html-docs/')) {
    const rest = pathOnly.slice('/html-docs/'.length);
    if (!rest || rest.endsWith('/')) {
      return { ok: false, file: '', appKey: '', error: 'Đường dẫn tài liệu HTML không hợp lệ.' };
    }
    return { ok: true, file: cleanFile, appKey: providedKey, error: '' };
  }

  return {
    ok: false,
    file: '',
    appKey: '',
    error: 'Đường dẫn file phải bắt đầu bằng /html-apps/ hoặc /html-docs/.',
  };
}

function sanitizePublicHtmlItem(rawItem, categoryMap = null) {
  if (!isPlainObject(rawItem)) return null;
  const itemId = String(rawItem.id || '').trim();
  const title = String(rawItem.title || '').trim().slice(0, 160);
  const fileUrl = String(rawItem.file || '').trim();
  if (!itemId || !title || (!fileUrl.startsWith('/html-apps/') && !fileUrl.startsWith('/html-docs/'))) {
    return null;
  }
  const category = normalizePublicHtmlCategory(rawItem.category);
  const mappedLabel = categoryMap instanceof Map ? categoryMap.get(category) : '';
  const rawLabel = String(rawItem.categoryLabel || '').trim().slice(0, 60);
  const categoryLabel = mappedLabel || rawLabel || getDefaultPublicHtmlCategoryLabel(category);
  const tone = normalizePublicHtmlTone(rawItem.tone, category);
  const cover = normalizePublicHtmlCover(rawItem.cover, category);
  const summary = String(rawItem.summary || '').trim().slice(0, 320);
  const tags = normalizePublicHtmlTags(rawItem.tags);
  const rawMs = rawItem.createdAtMs;
  const createdAtMs =
    typeof rawMs === 'number' && Number.isFinite(rawMs) ? Math.trunc(rawMs) : 0;
  let createdAt = String(rawItem.createdAt || '').trim();
  if (!createdAt && createdAtMs > 0) {
    createdAt = formatPublicHtmlCreatedAtVN(createdAtMs);
  }
  const fileName = derivePublicHtmlFileName(rawItem.fileName, fileUrl);
  const fileSize = String(rawItem.fileSize || '').trim().slice(0, 40);
  return {
    id: itemId,
    title,
    category,
    categoryLabel,
    status: 'live',
    tone,
    file: fileUrl,
    fileName,
    fileSize,
    cover,
    summary,
    tags,
    hidden: Boolean(rawItem.hidden),
    createdAt,
    createdAtMs,
  };
}

function sortPublicHtmlItemsDesc(items) {
  return (Array.isArray(items) ? items : [])
    .filter((it) => isPlainObject(it))
    .slice()
    .sort((a, b) => {
      const aMs = typeof a.createdAtMs === 'number' && Number.isFinite(a.createdAtMs) ? Math.trunc(a.createdAtMs) : 0;
      const bMs = typeof b.createdAtMs === 'number' && Number.isFinite(b.createdAtMs) ? Math.trunc(b.createdAtMs) : 0;
      return bMs - aMs;
    });
}

function normalizeBundlePath(rawPath) {
  if (typeof rawPath !== 'string' || !rawPath || rawPath.length > 1024) return null;
  if (rawPath.includes('#') || rawPath.includes(':')) return null;
  for (let i = 0; i < rawPath.length; i += 1) {
    const code = rawPath.charCodeAt(i);
    if (code < 32 || code === 127) return null;
  }
  let s = rawPath.replace(/\\/g, '/').replace(/\/+/g, '/');
  while (s.startsWith('/') || s.startsWith('./')) {
    s = s.startsWith('/') ? s.slice(1) : s.slice(2);
  }
  if (!s || s === '.' || s.endsWith('/')) return null;
  const parts = s.split('/');
  for (const part of parts) {
    if (!part || part === '.' || part === '..') return null;
  }
  const normalized = parts.join('/');
  if (normalized.length > 240) return null;
  return normalized;
}

function isBlockedAppExtension(relPath) {
  return BLOCKED_APP_EXTENSIONS.has(getFileExt(relPath));
}

function isAllowedUploadExtension(filename) {
  const ext = getFileExt(filename);
  return Boolean(ext && ALLOWED_UPLOAD_EXTENSIONS.has(ext));
}

function guessContentType(filename) {
  const ext = getFileExt(filename);
  if (ext && MIME_TYPES[ext]) {
    return MIME_TYPES[ext];
  }
  return 'application/octet-stream';
}

async function deleteUploadFromD1(env, storedName) {
  const chunkPrefix = `${storedName}#chunk_`;
  const chunkUpper = prefixUpperBound(chunkPrefix);
  await env.DB.prepare(
    'DELETE FROM uploads WHERE name = ? OR (name >= ? AND name < ? AND substr(name, 1, ?) = ?)'
  )
    .bind(storedName, chunkPrefix, chunkUpper, chunkPrefix.length, chunkPrefix)
    .run();
  if (isS3Configured(env)) {
    await s3DeleteObject(env, storedName);
  }
}

async function flushByteBudgetedBatch(env, items) {
  let batch = [];
  let chars = 0;
  for (const entry of items) {
    const est = entry.estChars || 0;
    if (batch.length > 0 && (batch.length >= MAX_BATCH_STMTS || chars + est > MAX_BATCH_B64_CHARS)) {
      await env.DB.batch(batch);
      batch = [];
      chars = 0;
    }
    batch.push(entry.stmt);
    chars += est;
  }
  if (batch.length > 0) {
    await env.DB.batch(batch);
  }
}

async function maybeCompressBase64ForD1(resolvedType, cleanB64, byteLength) {
  if (
    byteLength < 4096 ||
    typeof CompressionStream !== 'function' ||
    !/^(text\/|application\/(javascript|json|xml)|image\/svg\+xml)/i.test(String(resolvedType || ''))
  ) {
    return { b64: cleanB64, isGzip: false };
  }
  try {
    const rawBytes = base64ToBytes(cleanB64);
    const cs = new CompressionStream('gzip');
    const stream = new Blob([rawBytes]).stream().pipeThrough(cs);
    const gzBuf = await new Response(stream).arrayBuffer();
    const gzB64 = arrayBufferToBase64(gzBuf);
    if (gzB64 && gzB64.length < cleanB64.length * 0.9) {
      return { b64: gzB64, isGzip: true };
    }
  } catch {
    // Fall back to uncompressed storage if CompressionStream fails
  }
  return { b64: cleanB64, isGzip: false };
}

function appendUploadInsertOps(env, ops, storedName, resolvedType, storageB64, isGzip, byteLength, now) {
  const singlePayload = isGzip ? `__GZIP__:${storageB64}` : storageB64;
  if (singlePayload.length <= CHUNK_SIZE) {
    ops.push({
      stmt: env.DB.prepare(
        'INSERT INTO uploads (name, content_type, data_base64, size, created_at) VALUES (?, ?, ?, ?, ?)'
      ).bind(storedName, resolvedType, singlePayload, byteLength, now),
      estChars: singlePayload.length,
    });
    return;
  }

  const totalChunks = Math.ceil(storageB64.length / CHUNK_SIZE);
  for (let i = 0; i < totalChunks; i += 1) {
    const chunkB64 = storageB64.slice(i * CHUNK_SIZE, (i + 1) * CHUNK_SIZE);
    const chunkPad = chunkB64.endsWith('==') ? 2 : chunkB64.endsWith('=') ? 1 : 0;
    const chunkBytes = Math.max(0, Math.floor((chunkB64.length * 3) / 4) - chunkPad);
    ops.push({
      stmt: env.DB.prepare(
        'INSERT INTO uploads (name, content_type, data_base64, size, created_at) VALUES (?, ?, ?, ?, ?)'
      ).bind(`${storedName}#chunk_${i}`, resolvedType, chunkB64, chunkBytes, now),
      estChars: chunkB64.length,
    });
  }
  // Insert header row LAST so readers never observe chunked marker before all chunks exist
  const marker = isGzip ? `__CHUNKED_GZIP__:${totalChunks}` : `__CHUNKED__:${totalChunks}`;
  ops.push({
    stmt: env.DB.prepare(
      'INSERT INTO uploads (name, content_type, data_base64, size, created_at) VALUES (?, ?, ?, ?, ?)'
    ).bind(storedName, resolvedType, marker, byteLength, now),
    estChars: 64,
  });
}

async function writeUploadToD1(env, storedName, resolvedType, cleanB64, byteLength, now) {
  if (isS3Configured(env)) {
    const rawBytes = base64ToBytes(cleanB64);
    await s3PutObject(env, storedName, rawBytes, resolvedType);
    // Remove any legacy D1 copy so readers never serve stale data
    const chunkPrefix = `${storedName}#chunk_`;
    const chunkUpper = prefixUpperBound(chunkPrefix);
    await env.DB.prepare(
      'DELETE FROM uploads WHERE name = ? OR (name >= ? AND name < ? AND substr(name, 1, ?) = ?)'
    )
      .bind(storedName, chunkPrefix, chunkUpper, chunkPrefix.length, chunkPrefix)
      .run();
    return;
  }
  await deleteUploadFromD1(env, storedName);
  const { b64: storageB64, isGzip } = await maybeCompressBase64ForD1(resolvedType, cleanB64, byteLength);
  const ops = [];
  appendUploadInsertOps(env, ops, storedName, resolvedType, storageB64, isGzip, byteLength, now);
  if (ops.length === 1) {
    await ops[0].stmt.run();
    return;
  }
  await flushByteBudgetedBatch(env, ops);
}

function mergeCourseProgress(existingCp, incomingCp) {
  const eMap = isPlainObject(existingCp) ? existingCp : {};
  const iMap = isPlainObject(incomingCp) ? incomingCp : {};
  const out = {};
  const courseIds = new Set([...Object.keys(eMap), ...Object.keys(iMap)]);

  for (const cid of courseIds) {
    if (!cid || FORBIDDEN_KEYS.has(cid)) continue;
    const eC = hasOwn(eMap, cid) && isPlainObject(eMap[cid]) ? eMap[cid] : null;
    const iC = hasOwn(iMap, cid) && isPlainObject(iMap[cid]) ? iMap[cid] : null;
    if (!eC && !iC) continue;

    const eItems = eC && isPlainObject(eC.items) ? eC.items : {};
    const iItems = iC && isPlainObject(iC.items) ? iC.items : {};
    const mergedItems = {};
    let maxExistingTs = -1;
    let maxIncomingTs = -1;
    const itemIds = new Set([...Object.keys(eItems), ...Object.keys(iItems)]);

    for (const iid of itemIds) {
      if (!iid || FORBIDDEN_KEYS.has(iid)) continue;
      const eIt = hasOwn(eItems, iid) && isPlainObject(eItems[iid]) ? eItems[iid] : null;
      const iIt = hasOwn(iItems, iid) && isPlainObject(iItems[iid]) ? iItems[iid] : null;
      const eTs = eIt ? Number(eIt.updatedAt || 0) : -1;
      const iTs = iIt ? Number(iIt.updatedAt || 0) : -1;
      if (eTs > maxExistingTs) maxExistingTs = eTs;
      if (iTs > maxIncomingTs) maxIncomingTs = iTs;

      if (eIt && iIt) {
        mergedItems[iid] = eTs > iTs ? structuredClone(eIt) : structuredClone(iIt);
      } else if (eIt) {
        mergedItems[iid] = structuredClone(eIt);
      } else if (iIt) {
        mergedItems[iid] = structuredClone(iIt);
      }
    }

    const bookmarked =
      iC && typeof iC.bookmarked === 'boolean' ? iC.bookmarked : Boolean(eC?.bookmarked);
    const eLast = eC && typeof eC.lastItemId === 'string' ? eC.lastItemId : '';
    const iLast = iC && typeof iC.lastItemId === 'string' ? iC.lastItemId : '';
    const lastItemId = maxExistingTs > maxIncomingTs && eLast ? eLast : iLast || eLast;

    out[cid] = {
      items: mergedItems,
      lastItemId,
      bookmarked,
    };
  }
  return out;
}

function mergeArrayById(existingArr, incomingArr) {
  const eList = Array.isArray(existingArr) ? existingArr : [];
  const iList = Array.isArray(incomingArr) ? incomingArr : [];
  const seen = new Set();
  const merged = [];
  for (const item of iList) {
    if (!isPlainObject(item)) continue;
    const id = String(item.id || '').trim();
    if (id) seen.add(id);
    merged.push(item);
  }
  for (const item of eList) {
    if (!isPlainObject(item)) continue;
    const id = String(item.id || '').trim();
    if (id && seen.has(id)) continue;
    if (id) seen.add(id);
    merged.push(structuredClone(item));
  }
  return merged;
}

function capLatestExamReminders(list, limit = MAX_EXAM_REMINDERS) {
  const arr = Array.isArray(list) ? list : [];
  if (arr.length <= limit) return arr;
  return arr
    .map((r, idx) => ({ r, idx }))
    .sort((a, b) => {
      const tDiff = Number(a.r?.createdAt || 0) - Number(b.r?.createdAt || 0);
      if (tDiff !== 0) return tDiff;
      return a.idx - b.idx;
    })
    .slice(-limit)
    .map(({ r }) => r);
}

async function checkStudentExamPolicies(db, exam, studentRec, payload = {}, nowMs = Date.now()) {
  const stuCodeUpper = String(studentRec.code || '').trim().toUpperCase();
  const stuClass = String(studentRec.className || '').trim();
  const examId = String(exam.id || '').trim();

  const exStatus = getExamStatus(exam);
  if (exStatus === 'draft' || exStatus === 'closed' || exam.isClosed === true) {
    return { status: 403, error: 'Đề thi này hiện đang đóng hoặc chưa được phát hành.' };
  }

  const openMs = parseDateTimeVNMs(exam.openAt, 'start');
  if (openMs !== null && nowMs < openMs) {
    return { status: 403, error: 'Đề thi chưa đến thời gian mở.' };
  }

  const closeMs = parseDateTimeVNMs(exam.closeAt, 'end');
  if (closeMs !== null && nowMs > closeMs) {
    return { status: 403, error: 'Đề thi đã hết thời gian mở.' };
  }

  const accessCheck = matchesExamAccess(exam, stuCodeUpper, stuClass);
  if (!accessCheck.ok) {
    return { status: 403, error: accessCheck.error };
  }

  const expectedPw = String(exam.password || '').trim();
  if (expectedPw) {
    const providedPw = String(payload?.examPassword ?? '').trim();
    if (!providedPw || !(await constantTimeEqualStrings(providedPw, expectedPw))) {
      return { status: 403, error: 'Mật khẩu đề thi không chính xác.' };
    }
  }

  let effectiveMaxAttempts = 0;
  const examMaxAtt = Number.parseInt(String(exam.maxAttempts ?? ''), 10);
  if (Number.isFinite(examMaxAtt) && examMaxAtt > 0) {
    effectiveMaxAttempts = examMaxAtt;
  }

  let blockedByLateDue = false;
  const examDueMs = parseDateTimeVNMs(exam.dueDate, 'end');
  if (examDueMs !== null && nowMs > examDueMs && String(exam.latePolicy || '') === 'block') {
    blockedByLateDue = true;
  }

  const linkedItems = [];
  for (const c of Array.isArray(db.courses) ? db.courses : []) {
    const access = evaluateCourseAccessForStudent(c, stuClass, nowMs);
    if (!access.visible || access.previewOnly) continue;
    const units = Array.isArray(c.units) ? c.units : [];
    for (const u of units) {
      if (!isPlainObject(u) || u.visible === false) continue;
      for (const it of Array.isArray(u.items) ? u.items : []) {
        if (!isPlainObject(it) || it.visible === false) continue;
        if (String(it.examId || '').trim() === examId) {
          linkedItems.push({ course: c, item: it });
        }
      }
    }
  }

  for (const { course, item } of linkedItems) {
    const itemMaxAtt = Number.parseInt(String(item.maxAttempts ?? ''), 10);
    if (Number.isFinite(itemMaxAtt) && itemMaxAtt > 0) {
      effectiveMaxAttempts =
        effectiveMaxAttempts > 0 ? Math.min(effectiveMaxAttempts, itemMaxAtt) : itemMaxAtt;
    }
    const dueMs = parseDateTimeVNMs(item.dueDate, 'end');
    const latePolicy = String(item.latePolicy || course?.gradingPolicy?.latePolicy || '').trim();
    if (dueMs !== null && nowMs > dueMs && latePolicy === 'block') {
      blockedByLateDue = true;
    }
  }

  if (blockedByLateDue) {
    return { status: 403, error: 'Đã quá hạn nộp bài cho đề thi này.' };
  }

  if (effectiveMaxAttempts > 0) {
    const attemptCount = (Array.isArray(db.submissions) ? db.submissions : []).filter(
      (s) =>
        isPlainObject(s) &&
        String(s.examId || '').trim() === examId &&
        String(s.studentCode || '').trim().toUpperCase() === stuCodeUpper
    ).length;
    if (attemptCount >= effectiveMaxAttempts) {
      return { status: 403, error: 'Em đã hết lượt làm bài cho đề thi này.' };
    }
  }

  return null;
}

export async function onRequest(context) {
  const { request, env } = context;
  const url = new URL(request.url);
  const path = url.pathname;
  const method = request.method.toUpperCase();
  const res = makeResponder(request, url);

  if (method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: res.headers });
  }

  if (method === 'GET' && path === '/api/health') {
    return res.json(200, { ok: true, app: 'Ms. Mai Huynh English', runtime: 'cloudflare-pages' });
  }

  if (method === 'GET' && path === '/api/social/roster') {
    const sessObj = await getSession(env, request);
    if (!sessObj) {
      return res.json(401, { ok: false, error: 'Unauthorized' });
    }
    if (sessObj.user.role !== 'teacher') {
      return res.json(403, { ok: false, error: 'Forbidden' });
    }
    try {
      const db = await loadDb(env);
      return res.json(200, { ok: true, ...buildSocialRoster(db) });
    } catch {
      return res.json(500, { ok: false, error: 'Lỗi máy chủ nội bộ. Vui lòng thử lại sau.' });
    }
  }

  if (method === 'GET' && path === '/api/analytics/summary') {
    return handleAnalyticsSummary(env, request, url, res);
  }

  if (method === 'GET' && path === '/api/public/html-library') {
    try {
      const db = await loadDb(env);
      const baseCategories = ensurePublicHtmlCategories(db.publicHtmlCategories);
      const catMap = new Map(baseCategories.map((c) => [c.id, c.label]));
      const rawItems = Array.isArray(db.publicHtmlItems) ? db.publicHtmlItems : [];
      const sanitizedItems = [];
      for (const it of rawItems) {
        const clean = sanitizePublicHtmlItem(it, catMap);
        if (clean && !clean.hidden) sanitizedItems.push(clean);
      }
      const categories = buildPublicHtmlCategoriesFromDb(baseCategories, sanitizedItems);
      let reactions = {};
      let myReactions = {};
      try {
        const clientReactorId = String(url.searchParams.get('reactorId') || '').trim();
        const sessObj = await getSession(env, request).catch(() => null);
        const hasSession = Boolean(sessObj && sessObj.user && sessObj.user.code);
        const reactorHash =
          hasSession || /^[a-zA-Z0-9_-]{8,64}$/.test(clientReactorId)
            ? await computeReactorHash(env, request, clientReactorId)
            : '';
        const summary = await loadPublicReactionsSummary(env, reactorHash);
        reactions = summary.counts;
        myReactions = summary.mine;
      } catch {}
      return res.json(200, {
        ok: true,
        items: sortPublicHtmlItemsDesc(sanitizedItems),
        categories,
        reactions,
        myReactions,
      });
    } catch {
      return res.json(500, { ok: false, error: 'Lỗi máy chủ nội bộ. Vui lòng thử lại sau.' });
    }
  }

  if (method === 'GET' && path === '/api/public/collections') {
    try {
      const db = await loadDb(env);
      const baseCategories = ensureCollectionCategories(db.collectionCategories);
      const catMap = new Map(baseCategories.map((c) => [c.id, c.label]));
      const rawItems = Array.isArray(db.collectionItems) ? db.collectionItems : [];
      const sanitizedItems = [];
      for (const it of rawItems) {
        const clean = sanitizeCollectionItem(it, catMap);
        if (clean) sanitizedItems.push(clean);
      }
      const sortedItems = sortCollectionItemsDesc(sanitizedItems);
      const categories = buildCollectionCategoriesWithCounts(baseCategories, sortedItems);
      const itemIdSet = new Set(sortedItems.map((it) => it.id));
      let reactions = {};
      let myReactions = {};
      try {
        const clientReactorId = String(url.searchParams.get('reactorId') || '').trim();
        const sessObj = await getSession(env, request).catch(() => null);
        const hasSession = Boolean(sessObj && sessObj.user && sessObj.user.code);
        const reactorHash =
          hasSession || /^[a-zA-Z0-9_-]{8,64}$/.test(clientReactorId)
            ? await computeReactorHash(env, request, clientReactorId)
            : '';
        const summary = await loadPublicReactionsSummary(env, reactorHash);
        for (const [k, v] of Object.entries(summary.counts || {})) {
          if (itemIdSet.has(k)) reactions[k] = v;
        }
        for (const [k, v] of Object.entries(summary.mine || {})) {
          if (itemIdSet.has(k)) myReactions[k] = v;
        }
      } catch {}
      return res.json(200, {
        ok: true,
        categories,
        items: sortedItems,
        reactions,
        myReactions,
      });
    } catch {
      return res.json(500, { ok: false, error: 'Lỗi máy chủ nội bộ. Vui lòng thử lại sau.' });
    }
  }

  if (method === 'GET' && path === '/api/public/courses') {
    try {
      const db = await loadDb(env);
      const rawCourses = Array.isArray(db.courses) ? db.courses : [];
      const nowMs = Date.now();
      const courses = [];
      const classSet = new Set();
      for (const c of rawCourses) {
        const clean = sanitizeCourseForPublicCatalog(c, nowMs);
        if (!clean) continue;
        courses.push(clean);
        const tc = String(clean.targetClass || '').trim();
        if (tc && tc.toLowerCase() !== 'tất cả lớp' && tc.toUpperCase() !== 'ALL') {
          for (const part of tc.split(',')) {
            const p = part.trim();
            if (p) classSet.add(p);
          }
        }
      }
      const classes = Array.from(classSet).sort((a, b) =>
        a.localeCompare(b, 'vi', { numeric: true, sensitivity: 'base' })
      );
      return res.json(200, { ok: true, courses, classes });
    } catch {
      return res.json(500, { ok: false, error: 'Lỗi máy chủ nội bộ. Vui lòng thử lại sau.' });
    }
  }

  if (method === 'GET' && path === '/api/public/docs') {
    try {
      const db = await loadDb(env);
      const includeHiddenParam = url.searchParams.get('includeHidden') === '1';
      let canSeeHidden = false;
      const sessObj = await getSession(env, request).catch(() => null);
      if (includeHiddenParam && sessObj?.user?.role === 'teacher') {
        canSeeHidden = true;
      }
      const baseCategories = ensurePublicDocCategories(db.publicDocCategories);
      const catMap = new Map(baseCategories.map((c) => [c.id, c.label]));
      const rawItems = Array.isArray(db.publicDocItems) ? db.publicDocItems : [];
      const sanitizedItems = [];
      for (const it of rawItems) {
        const clean = sanitizePublicDocItem(it, catMap);
        if (clean && (canSeeHidden || !clean.hidden)) sanitizedItems.push(clean);
      }
      const sortedItems = sortPublicDocItemsDesc(sanitizedItems);
      const categories = buildPublicDocCategoriesWithCounts(baseCategories, sortedItems);
      const itemIdSet = new Set(sortedItems.map((it) => it.id));
      let reactions = {};
      let myReactions = {};
      try {
        const clientReactorId = String(url.searchParams.get('reactorId') || '').trim();
        const hasSession = Boolean(sessObj && sessObj.user && sessObj.user.code);
        const reactorHash =
          hasSession || /^[a-zA-Z0-9_-]{8,64}$/.test(clientReactorId)
            ? await computeReactorHash(env, request, clientReactorId)
            : '';
        const summary = await loadPublicReactionsSummary(env, reactorHash);
        for (const [k, v] of Object.entries(summary.counts || {})) {
          if (itemIdSet.has(k)) reactions[k] = v;
        }
        for (const [k, v] of Object.entries(summary.mine || {})) {
          if (itemIdSet.has(k)) myReactions[k] = v;
        }
      } catch {}
      return res.json(200, {
        ok: true,
        categories,
        items: sortedItems,
        reactions,
        myReactions,
      });
    } catch {
      return res.json(500, { ok: false, error: 'Lỗi máy chủ nội bộ. Vui lòng thử lại sau.' });
    }
  }

  if (method === 'GET' && path === '/api/state') {
    const sessObj = await getSession(env, request);
    if (!sessObj) return res.json(401, { ok: false, error: 'Unauthorized' });
    try {
      const data = await loadDb(env);
      const session = sessObj.user;
      if (session.role === 'teacher') {
        const teacherState = structuredClone(data);
        if (isPlainObject(teacherState.teacherAccount)) {
          delete teacherState.teacherAccount.password;
        }
        if (Array.isArray(teacherState.students)) {
          for (const s of teacherState.students) {
            if (isPlainObject(s)) {
              delete s.password;
            }
          }
        }
        if (!Array.isArray(teacherState.courseReminders)) {
          teacherState.courseReminders = [];
        }
        if (!Array.isArray(teacherState.examReminders)) {
          teacherState.examReminders = [];
        }
        if (!isPlainObject(teacherState.classJoinCodes)) {
          teacherState.classJoinCodes = {};
        }
        if (!Array.isArray(teacherState.joinRequests)) {
          teacherState.joinRequests = [];
        }
        if (!Array.isArray(teacherState.loginReminders)) {
          teacherState.loginReminders = [];
        }
        if (!Array.isArray(teacherState.publicHtmlItems)) {
          teacherState.publicHtmlItems = [];
        }
        teacherState.publicHtmlCategories = ensurePublicHtmlCategories(
          teacherState.publicHtmlCategories
        );
        try {
          teacherState.publicHtmlReactions = (await loadPublicReactionsSummary(env, '')).counts;
        } catch {
          teacherState.publicHtmlReactions = {};
        }
        teacherState.classLeaderboard = computeClassLeaderboard(data, null);
        const { leaderboards, attemptCounts } = computeExamStats(data, null);
        teacherState.examLeaderboards = leaderboards;
        teacherState.examAttemptCounts = attemptCounts;
        return res.json(200, { exists: true, state: teacherState });
      }
      return res.json(200, { exists: true, state: sanitizeStateForStudent(data, session) });
    } catch {
      return res.json(500, { ok: false, error: 'Lỗi máy chủ nội bộ. Vui lòng thử lại sau.' });
    }
  }

  if (method !== 'POST') {
    return res.json(404, { ok: false, error: 'Endpoint not found' });
  }

  if (path === '/api/login') {
    return res.json(403, {
      ok: false,
      error: 'Hệ thống đã chuyển sang đăng nhập bằng Google. Vui lòng dùng tài khoản Google.',
    });
  }

  if (path === '/api/logout') {
    const token = extractToken(request);
    if (token) {
      await env.DB.prepare('DELETE FROM sessions WHERE token = ?').bind(token).run();
    }
    return res.json(200, { ok: true });
  }

  if (path === '/api/analytics/track') {
    return handleAnalyticsTrack(env, request, url, res);
  }

  if (path === '/api/public/reactions') {
    return handlePublicReactionToggle(env, request, url, res);
  }

  if (path === '/api/social/auth') {
    const parsed = await readJsonObject(request);
    if (!parsed.ok) {
      return res.json(400, { ok: false, error: 'Dữ liệu đăng nhập không hợp lệ.' });
    }
    const payload = parsed.payload;
    const rawProvider = String(payload.provider ?? 'google').trim().toLowerCase();
    const provider = rawProvider || 'google';
    if (provider !== 'google') {
      return res.json(400, {
        ok: false,
        error: 'Hệ thống chỉ hỗ trợ đăng nhập bằng Google.',
      });
    }
    const accessToken = String(payload.accessToken || '').trim();
    const credential = String(payload.credential || '').trim();

    if (!accessToken && !credential) {
      return res.json(400, {
        ok: false,
        error: 'Thiếu token xác thực Google. Vui lòng đăng nhập lại.',
      });
    }

    const profile = await verifyOAuthProfile(env, 'google', accessToken, credential);
    if (!profile || !profile.socialId) {
      return res.json(401, {
        ok: false,
        error: 'Không thể xác thực tài khoản Google. Vui lòng thử lại.',
      });
    }

    const socialEmail = String(profile.socialEmail || profile.socialId || '').trim().toLowerCase();
    const displayName = String(
      profile.displayName || (socialEmail.includes('@') ? socialEmail.split('@')[0] : 'Học sinh')
    )
      .trim()
      .slice(0, 120);
    const avatarUrl = sanitizeAvatarUrl(profile.avatarUrl) || '';

    try {
      const db = await loadDb(env);

      // 1. Admin / Teacher Match
      if (isTeacherEmail(db, socialEmail)) {
        const existingTeacher = isPlainObject(db.teacherAccount) ? db.teacherAccount : null;
        const needsTeacherUpdate =
          !existingTeacher ||
          String(existingTeacher.email || '').trim().toLowerCase() !== socialEmail ||
          (!String(existingTeacher.avatarUrl || '').trim() && Boolean(avatarUrl));
        let teacher = existingTeacher
          ? structuredClone(existingTeacher)
          : createDefaultDb().teacherAccount;
        if (needsTeacherUpdate) {
          const cas = await mutateDbWithCas(
            env,
            (mutDb) => {
              if (!isPlainObject(mutDb.teacherAccount)) {
                mutDb.teacherAccount = createDefaultDb().teacherAccount;
              }
              mutDb.teacherAccount.email = socialEmail;
              if (!String(mutDb.teacherAccount.avatarUrl || '').trim() && avatarUrl) {
                mutDb.teacherAccount.avatarUrl = avatarUrl;
              }
              return { teacher: structuredClone(mutDb.teacherAccount) };
            },
            res
          );
          if (cas.aborted) return cas.response;
          teacher = cas.result.teacher;
        }
        await pruneExpiredSessions(env);
        const token = generateToken();
        const userSession = {
          role: 'teacher',
          code: teacher.code || 'COMAI',
          name: teacher.name || 'Cô Mai Huỳnh',
          className: 'Quản trị',
          socialProvider: 'google',
          socialDisplayName: displayName,
          ...extractUserProfile(teacher, avatarUrl),
          createdAt: Date.now() / 1000,
        };
        await env.DB.prepare('INSERT INTO sessions (token, user_json, created_at) VALUES (?, ?, ?)')
          .bind(token, JSON.stringify(userSession), Date.now())
          .run();
        return res.json(200, {
          ok: true,
          status: 'logged_in',
          token,
          user: userSession,
        });
      }

      // 2. Student Roster Match (non-pending)
      const matchedStudent = findStudentByEmail(db.students, socialEmail);
      if (matchedStudent && String(matchedStudent.status || '').trim().toLowerCase() !== 'pending') {
        const cas = await mutateDbWithCas(
          env,
          (mutDb) => {
            const stu = findStudentByEmail(mutDb.students, socialEmail);
            if (!stu || String(stu.status || '').trim().toLowerCase() === 'pending') {
              return { matched: false };
            }
            const nowStr = formatDateTimeVN();
            const prevCb = isPlainObject(stu.claimedBy) ? stu.claimedBy : {};
            stu.status = 'active';
            stu.lastLoginAt = nowStr;
            stu.email = socialEmail;
            stu.claimedBy = {
              provider: 'google',
              socialId: socialEmail,
              displayName,
              avatarUrl: avatarUrl || String(prevCb.avatarUrl || '').trim(),
              claimedAt: String(prevCb.claimedAt || '').trim() || nowStr,
            };
            return { matched: true, stu: structuredClone(stu) };
          },
          res
        );
        if (cas.aborted) return cas.response;
        if (cas.result.matched && cas.result.stu) {
          const stu = cas.result.stu;
          await pruneExpiredSessions(env);
          const token = generateToken();
          const userSession = {
            role: 'student',
            code: stu.code,
            name: stu.name || 'Học sinh',
            className: stu.className || '',
            socialProvider: 'google',
            socialDisplayName: stu.claimedBy?.displayName || displayName,
            ...extractUserProfile(stu, avatarUrl),
            createdAt: Date.now() / 1000,
          };
          await env.DB.prepare('INSERT INTO sessions (token, user_json, created_at) VALUES (?, ?, ?)')
            .bind(token, JSON.stringify(userSession), Date.now())
            .run();
          return res.json(200, {
            ok: true,
            status: 'logged_in',
            token,
            user: userSession,
          });
        }
      }

      // 3. Pending Join Request Check
      const pendingReq = findPendingJoinRequestByEmail(db.joinRequests, socialEmail);
      const claimPayload = {
        provider: 'google',
        socialId: socialEmail,
        socialEmail,
        socialName: displayName,
        displayName,
        avatarUrl,
      };
      if (pendingReq) {
        const claimToken = await createClaimToken(env, claimPayload, PENDING_CLAIM_TOKEN_TTL_MS);
        return res.json(200, {
          ok: true,
          status: 'pending_approval',
          claimToken,
          pendingToken: claimToken,
          email: socialEmail,
          displayName,
          avatarUrl,
          request: structuredClone(pendingReq),
        });
      }

      // 4. Not Enrolled
      const claimToken = await createClaimToken(env, claimPayload, CLAIM_TOKEN_TTL_MS);
      return res.json(200, {
        ok: true,
        status: 'not_enrolled',
        claimToken,
        email: socialEmail,
        displayName,
        avatarUrl,
      });
    } catch (err) {
      const msg = String(err?.message || err || '');
      console.error('[social/auth]', msg);
      if (/SQLITE_FULL|database or disk is full|maximum database size|exceeded/i.test(msg)) {
        return res.json(507, {
          ok: false,
          error: 'Bộ nhớ cơ sở dữ liệu đã đầy. Vui lòng liên hệ quản trị để giải phóng dung lượng.',
        });
      }
      return res.json(500, { ok: false, error: 'Lỗi máy chủ nội bộ. Vui lòng thử lại sau.' });
    }
  }

  if (path === '/api/social/claim') {
    return res.json(403, {
      ok: false,
      error: 'Hệ thống đã chuyển sang đăng nhập bằng email lớp hoặc mã tham gia lớp.',
    });
  }

  if (path === '/api/social/unclaim') {
    const sessObj = await getSession(env, request);
    if (!sessObj) {
      return res.json(401, { ok: false, error: 'Unauthorized' });
    }
    if (sessObj.user.role !== 'teacher') {
      return res.json(403, { ok: false, error: 'Chỉ Cô Mai mới có quyền mở khóa chọn tên học sinh.' });
    }

    const parsed = await readJsonObject(request);
    if (!parsed.ok) {
      return res.json(400, { ok: false, error: 'Dữ liệu không hợp lệ.' });
    }
    const payload = parsed.payload;
    const stuId = String(payload.studentId || '').trim();
    const stuCode = String(payload.studentCode || '').trim().toUpperCase();
    if (!stuId && !stuCode) {
      return res.json(400, { ok: false, error: 'Thiếu thông tin học sinh cần mở khóa.' });
    }

    try {
      const cas = await mutateDbWithCas(
        env,
        (db) => {
          const stu = (db.students || []).find(
            (s) =>
              isPlainObject(s) &&
              ((stuId && String(s.id || '') === stuId) ||
                (stuCode && String(s.code || '').trim().toUpperCase() === stuCode))
          );
          if (!stu) {
            return { abortResponse: res.json(404, { ok: false, error: 'Không tìm thấy học sinh.' }) };
          }
          const targetCodeUpper = String(stu.code || '').trim().toUpperCase();
          delete stu.claimedBy;
          return { targetCodeUpper };
        },
        res
      );
      if (cas.aborted) return cas.response;

      if (cas.result.targetCodeUpper) {
        await revokeUserSessions(env, 'student', cas.result.targetCodeUpper);
      }
      return res.json(200, { ok: true });
    } catch {
      return res.json(500, { ok: false, error: 'Lỗi máy chủ nội bộ. Vui lòng thử lại sau.' });
    }
  }

  if (path === '/api/join/request') {
    const parsed = await readJsonObject(request);
    if (!parsed.ok) {
      return res.json(400, { ok: false, error: 'Dữ liệu yêu cầu tham gia lớp không hợp lệ.' });
    }
    const payload = parsed.payload;
    const claimToken =
      String(payload.claimToken || '').trim() ||
      (request.headers.get('X-Claim-Token') || '').trim();
    if (!claimToken) {
      return res.json(401, {
        ok: false,
        error: 'Phiên đăng nhập Google không hợp lệ hoặc đã hết hạn. Vui lòng đăng nhập lại.',
      });
    }

    const verified = await peekClaimToken(env, claimToken);
    if (!verified || !verified.socialId) {
      return res.json(401, {
        ok: false,
        error: 'Phiên đăng nhập Google không hợp lệ hoặc đã hết hạn. Vui lòng đăng nhập lại.',
      });
    }

    const socialEmail = String(verified.socialEmail || verified.socialId || '').trim().toLowerCase();
    const verifiedAvatar = sanitizeAvatarUrl(verified.avatarUrl) || '';
    const normInputCode = normalizeJoinCode(payload.joinCode);
    if (!normInputCode || normInputCode.length > 32) {
      return res.json(400, { ok: false, error: 'Vui lòng nhập mã tham gia lớp hợp lệ.' });
    }

    const googleDisplayName = String(verified.displayName || verified.socialName || '')
      .trim()
      .slice(0, 100);
    const reqName = String(payload.name || '').trim().slice(0, 100);
    if (reqName.length < 2) {
      return res.json(400, {
        ok: false,
        error: 'Vui lòng nhập họ và tên đầy đủ của em để cô Mai biết và duyệt vào lớp.',
      });
    }

    try {
      const cas = await mutateDbWithCas(
        env,
        (db) => {
          const nowMs = Date.now();
          const nowStr = formatDateTimeVN();

          if (isTeacherEmail(db, socialEmail)) {
            if (!isPlainObject(db.teacherAccount)) {
              db.teacherAccount = createDefaultDb().teacherAccount;
            }
            db.teacherAccount.email = socialEmail;
            if (!String(db.teacherAccount.avatarUrl || '').trim() && verifiedAvatar) {
              db.teacherAccount.avatarUrl = verifiedAvatar;
            }
            return { outcome: 'logged_in', role: 'teacher', teacher: structuredClone(db.teacherAccount) };
          }

          if (!Array.isArray(db.students)) db.students = [];
          if (!Array.isArray(db.joinRequests)) db.joinRequests = [];
          if (!isPlainObject(db.classJoinCodes)) db.classJoinCodes = {};

          const existingStu = findStudentByEmail(db.students, socialEmail);
          if (existingStu && String(existingStu.status || '').trim().toLowerCase() !== 'pending') {
            const prevCb = isPlainObject(existingStu.claimedBy) ? existingStu.claimedBy : {};
            existingStu.status = 'active';
            existingStu.lastLoginAt = nowStr;
            existingStu.email = socialEmail;
            existingStu.claimedBy = {
              provider: 'google',
              socialId: socialEmail,
              displayName: reqName,
              avatarUrl: verifiedAvatar || String(prevCb.avatarUrl || '').trim(),
              claimedAt: String(prevCb.claimedAt || '').trim() || nowStr,
            };
            db.joinRequests = db.joinRequests.filter(
              (r) => !isPlainObject(r) || String(r.email || '').trim().toLowerCase() !== socialEmail
            );
            return { outcome: 'logged_in', role: 'student', stu: structuredClone(existingStu) };
          }

          let matchedClassName = '';
          let matchedEntry = null;
          for (const [clsName, entry] of Object.entries(db.classJoinCodes)) {
            if (!isPlainObject(entry) || !entry.code) continue;
            if (normalizeJoinCode(entry.code) === normInputCode) {
              matchedClassName = clsName;
              matchedEntry = entry;
              break;
            }
          }

          if (!matchedEntry) {
            return {
              abortResponse: res.json(404, {
                ok: false,
                error: 'Mã tham gia lớp không tồn tại. Vui lòng kiểm tra lại với Cô Mai.',
              }),
            };
          }
          if (matchedEntry.active === false) {
            return {
              abortResponse: res.json(403, {
                ok: false,
                error: 'Mã tham gia lớp hiện đang tạm tắt. Vui lòng liên hệ Cô Mai.',
              }),
            };
          }
          if (isJoinCodeExpired(matchedEntry, nowMs)) {
            return {
              abortResponse: res.json(403, {
                ok: false,
                error: 'Mã tham gia lớp đã hết hạn. Vui lòng xin Cô Mai mã mới.',
              }),
            };
          }

          const maxUses = Number(matchedEntry.maxUses || 0);
          const usedCount = Number(matchedEntry.usedCount || 0);

          if (matchedEntry.requireApproval === false) {
            if (maxUses > 0 && usedCount >= maxUses) {
              return {
                abortResponse: res.json(403, {
                  ok: false,
                  error: 'Mã tham gia lớp đã đạt giới hạn lượt sử dụng.',
                }),
              };
            }
            let stuObj;
            if (existingStu) {
              existingStu.name = existingStu.name || reqName;
              existingStu.email = socialEmail;
              existingStu.className = matchedClassName;
              existingStu.status = 'active';
              existingStu.lastLoginAt = nowStr;
              existingStu.claimedBy = {
                provider: 'google',
                socialId: socialEmail,
                displayName: reqName,
                avatarUrl: verifiedAvatar,
                claimedAt: nowStr,
              };
              stuObj = existingStu;
            } else {
              stuObj = {
                id: `stu-${nowMs}-${randomHex(3)}`,
                code: generateStudentCode(db.students),
                name: reqName,
                email: socialEmail,
                className: matchedClassName,
                sbd: '',
                status: 'active',
                lastLoginAt: nowStr,
                createdAt: nowStr,
                claimedBy: {
                  provider: 'google',
                  socialId: socialEmail,
                  displayName: reqName,
                  avatarUrl: verifiedAvatar,
                  claimedAt: nowStr,
                },
              };
              db.students.push(stuObj);
            }
            db.joinRequests = db.joinRequests.filter(
              (r) => !isPlainObject(r) || String(r.email || '').trim().toLowerCase() !== socialEmail
            );
            matchedEntry.usedCount = usedCount + 1;
            return { outcome: 'logged_in', role: 'student', stu: structuredClone(stuObj) };
          }

          const existingReq = findPendingJoinRequestByEmail(db.joinRequests, socialEmail);
          if (existingReq) {
            existingReq.name = reqName;
            existingReq.googleDisplayName = googleDisplayName || String(existingReq.googleDisplayName || '');
            existingReq.avatarUrl = verifiedAvatar || String(existingReq.avatarUrl || '');
            existingReq.className = matchedClassName;
            existingReq.joinCode = matchedEntry.code;
            existingReq.status = 'pending';
            return { outcome: 'pending_approval', request: structuredClone(existingReq) };
          }

          if (maxUses > 0 && usedCount >= maxUses) {
            return {
              abortResponse: res.json(403, {
                ok: false,
                error: 'Mã tham gia lớp đã đạt giới hạn lượt sử dụng.',
              }),
            };
          }

          const reqObj = {
            id: `jreq-${nowMs}-${randomHex(3)}`,
            email: socialEmail,
            name: reqName,
            googleDisplayName,
            avatarUrl: verifiedAvatar,
            className: matchedClassName,
            joinCode: matchedEntry.code,
            status: 'pending',
            createdAt: nowStr,
            createdAtMs: nowMs,
          };
          db.joinRequests.push(reqObj);
          matchedEntry.usedCount = usedCount + 1;
          return { outcome: 'pending_approval', request: structuredClone(reqObj) };
        },
        res
      );
      if (cas.aborted) return cas.response;

      if (cas.result.outcome === 'logged_in') {
        await consumeClaimToken(env, claimToken);
        await pruneExpiredSessions(env);
        const token = generateToken();
        let userSession;
        if (cas.result.role === 'teacher') {
          const teacher = cas.result.teacher;
          userSession = {
            role: 'teacher',
            code: teacher.code || 'COMAI',
            name: teacher.name || 'Cô Mai Huỳnh',
            className: 'Quản trị',
            socialProvider: 'google',
            socialDisplayName: reqName,
            ...extractUserProfile(teacher, verifiedAvatar),
            createdAt: Date.now() / 1000,
          };
        } else {
          const stu = cas.result.stu;
          userSession = {
            role: 'student',
            code: stu.code,
            name: stu.name || 'Học sinh',
            className: stu.className || '',
            socialProvider: 'google',
            socialDisplayName: reqName,
            ...extractUserProfile(stu, verifiedAvatar),
            createdAt: Date.now() / 1000,
          };
        }
        await env.DB.prepare('INSERT INTO sessions (token, user_json, created_at) VALUES (?, ?, ?)')
          .bind(token, JSON.stringify(userSession), Date.now())
          .run();
        return res.json(200, {
          ok: true,
          status: 'logged_in',
          token,
          user: userSession,
        });
      }

      const refreshedToken = await refreshClaimToken(
        env,
        claimToken,
        {
          provider: 'google',
          socialId: socialEmail,
          socialEmail,
          socialName: reqName,
          displayName: reqName,
          avatarUrl: verifiedAvatar,
        },
        PENDING_CLAIM_TOKEN_TTL_MS
      );
      return res.json(200, {
        ok: true,
        status: 'pending_approval',
        claimToken: refreshedToken,
        pendingToken: refreshedToken,
        request: cas.result.request,
      });
    } catch {
      return res.json(500, { ok: false, error: 'Lỗi máy chủ nội bộ. Vui lòng thử lại sau.' });
    }
  }

  if (path === '/api/join/check') {
    const parsed = await readJsonObject(request);
    if (!parsed.ok) {
      return res.json(400, { ok: false, error: 'Dữ liệu kiểm tra trạng thái không hợp lệ.' });
    }
    const payload = parsed.payload;
    const claimToken =
      String(payload.claimToken || '').trim() ||
      (request.headers.get('X-Claim-Token') || '').trim();
    if (!claimToken) {
      return res.json(401, {
        ok: false,
        error: 'Phiên chờ duyệt không hợp lệ hoặc đã hết hạn. Vui lòng đăng nhập lại bằng Google.',
      });
    }

    const verified = await peekClaimToken(env, claimToken);
    if (!verified || !verified.socialId) {
      return res.json(401, {
        ok: false,
        error: 'Phiên chờ duyệt không hợp lệ hoặc đã hết hạn. Vui lòng đăng nhập lại bằng Google.',
      });
    }

    const socialEmail = String(verified.socialEmail || verified.socialId || '').trim().toLowerCase();
    const displayName = String(
      verified.displayName || verified.socialName || (socialEmail.includes('@') ? socialEmail.split('@')[0] : 'Học sinh')
    )
      .trim()
      .slice(0, 120);
    const avatarUrl = sanitizeAvatarUrl(verified.avatarUrl) || '';

    try {
      const db = await loadDb(env);

      if (isTeacherEmail(db, socialEmail)) {
        const cas = await mutateDbWithCas(
          env,
          (mutDb) => {
            if (!isPlainObject(mutDb.teacherAccount)) {
              mutDb.teacherAccount = createDefaultDb().teacherAccount;
            }
            mutDb.teacherAccount.email = socialEmail;
            if (!String(mutDb.teacherAccount.avatarUrl || '').trim() && avatarUrl) {
              mutDb.teacherAccount.avatarUrl = avatarUrl;
            }
            return { teacher: structuredClone(mutDb.teacherAccount) };
          },
          res
        );
        if (cas.aborted) return cas.response;
        await consumeClaimToken(env, claimToken);
        await pruneExpiredSessions(env);
        const teacher = cas.result.teacher;
        const token = generateToken();
        const userSession = {
          role: 'teacher',
          code: teacher.code || 'COMAI',
          name: teacher.name || 'Cô Mai Huỳnh',
          className: 'Quản trị',
          socialProvider: 'google',
          socialDisplayName: displayName,
          ...extractUserProfile(teacher, avatarUrl),
          createdAt: Date.now() / 1000,
        };
        await env.DB.prepare('INSERT INTO sessions (token, user_json, created_at) VALUES (?, ?, ?)')
          .bind(token, JSON.stringify(userSession), Date.now())
          .run();
        return res.json(200, { ok: true, status: 'logged_in', token, user: userSession });
      }

      const matchedStu = findStudentByEmail(db.students, socialEmail);
      if (matchedStu && String(matchedStu.status || '').trim().toLowerCase() !== 'pending') {
        const cas = await mutateDbWithCas(
          env,
          (mutDb) => {
            const stu = findStudentByEmail(mutDb.students, socialEmail);
            if (!stu || String(stu.status || '').trim().toLowerCase() === 'pending') {
              return { matched: false };
            }
            const nowStr = formatDateTimeVN();
            const prevCb = isPlainObject(stu.claimedBy) ? stu.claimedBy : {};
            stu.status = 'active';
            stu.lastLoginAt = nowStr;
            stu.email = socialEmail;
            stu.claimedBy = {
              provider: 'google',
              socialId: socialEmail,
              displayName: displayName || String(stu.name || '').trim(),
              avatarUrl: avatarUrl || String(prevCb.avatarUrl || '').trim(),
              claimedAt: String(prevCb.claimedAt || '').trim() || nowStr,
            };
            return { matched: true, stu: structuredClone(stu) };
          },
          res
        );
        if (cas.aborted) return cas.response;
        if (cas.result.matched && cas.result.stu) {
          await consumeClaimToken(env, claimToken);
          await pruneExpiredSessions(env);
          const stu = cas.result.stu;
          const token = generateToken();
          const userSession = {
            role: 'student',
            code: stu.code,
            name: stu.name || 'Học sinh',
            className: stu.className || '',
            socialProvider: 'google',
            socialDisplayName: stu.claimedBy?.displayName || displayName,
            ...extractUserProfile(stu, avatarUrl),
            createdAt: Date.now() / 1000,
          };
          await env.DB.prepare('INSERT INTO sessions (token, user_json, created_at) VALUES (?, ?, ?)')
            .bind(token, JSON.stringify(userSession), Date.now())
            .run();
          return res.json(200, { ok: true, status: 'logged_in', token, user: userSession });
        }
      }

      const pendingReq = findPendingJoinRequestByEmail(db.joinRequests, socialEmail);
      if (pendingReq) {
        const refreshedToken = await refreshClaimToken(env, claimToken, null, PENDING_CLAIM_TOKEN_TTL_MS);
        return res.json(200, {
          ok: true,
          status: 'pending_approval',
          claimToken: refreshedToken,
          request: structuredClone(pendingReq),
        });
      }

      return res.json(200, {
        ok: true,
        status: 'rejected',
        error: 'Yêu cầu của em chưa được duyệt hoặc đã bị từ chối.',
      });
    } catch {
      return res.json(500, { ok: false, error: 'Lỗi máy chủ nội bộ. Vui lòng thử lại sau.' });
    }
  }

  if (path === '/api/join/approve') {
    const sessObj = await getSession(env, request);
    if (!sessObj) {
      return res.json(401, { ok: false, error: 'Unauthorized' });
    }
    if (sessObj.user.role !== 'teacher') {
      return res.json(403, { ok: false, error: 'Forbidden' });
    }

    const parsed = await readJsonObject(request);
    if (!parsed.ok) {
      return res.json(400, { ok: false, error: 'Dữ liệu duyệt yêu cầu không hợp lệ.' });
    }
    const payload = parsed.payload;
    const approveAll = payload.approveAll === true;
    const requestId = String(payload.requestId || '').trim();
    const filterClass = String(payload.className || '').trim();
    const filterClassNorm =
      filterClass && !IGNORED_CLASS_TOKENS.has(filterClass.toLowerCase())
        ? normalizeClassToken(filterClass)
        : '';

    if (!approveAll && !requestId) {
      return res.json(400, { ok: false, error: 'Thiếu requestId hoặc approveAll.' });
    }

    try {
      const cas = await mutateDbWithCas(
        env,
        (db) => {
          if (!Array.isArray(db.joinRequests)) db.joinRequests = [];
          if (!Array.isArray(db.students)) db.students = [];

          const toApprove = [];
          const remaining = [];
          for (const req of db.joinRequests) {
            if (!isPlainObject(req)) continue;
            const matches = approveAll
              ? !filterClassNorm || normalizeClassToken(req.className) === filterClassNorm
              : String(req.id || '') === requestId;
            if (matches) {
              toApprove.push(req);
            } else {
              remaining.push(req);
            }
          }

          if (!approveAll && toApprove.length === 0) {
            return {
              abortResponse: res.json(404, { ok: false, error: 'Không tìm thấy yêu cầu chờ duyệt.' }),
            };
          }

          const nowMs = Date.now();
          const nowStr = formatDateTimeVN();
          const studentsAdded = [];
          for (let i = 0; i < toApprove.length; i += 1) {
            const req = toApprove[i];
            const reqEmail = String(req.email || '').trim().toLowerCase();
            if (!reqEmail) continue;
            const reqName =
              String(req.name || '').trim() ||
              (reqEmail.includes('@') ? reqEmail.split('@')[0] : 'Học sinh');
            const reqAvatar = sanitizeAvatarUrl(req.avatarUrl) || '';
            const reqClass = String(req.className || '').trim();

            const existingStu = findStudentByEmail(db.students, reqEmail);
            if (existingStu) {
              if (existingStu.status === 'pending' || !existingStu.name) {
                existingStu.name = reqName || existingStu.name;
              }
              existingStu.email = reqEmail;
              if (reqClass && !existingStu.className) existingStu.className = reqClass;
              if (!existingStu.status || existingStu.status === 'pending') {
                existingStu.status = 'never_logged_in';
              }
              existingStu.claimedBy = {
                provider: 'google',
                socialId: reqEmail,
                displayName: reqName,
                avatarUrl: reqAvatar || String(existingStu.claimedBy?.avatarUrl || '').trim(),
                claimedAt: String(existingStu.claimedBy?.claimedAt || '').trim() || nowStr,
              };
              const cleanStu = structuredClone(existingStu);
              delete cleanStu.password;
              studentsAdded.push(cleanStu);
            } else {
              const newStu = {
                id: `stu-${nowMs + i}-${randomHex(3)}`,
                code: generateStudentCode(db.students),
                name: reqName,
                email: reqEmail,
                className: reqClass,
                sbd: '',
                status: 'never_logged_in',
                claimedBy: {
                  provider: 'google',
                  socialId: reqEmail,
                  displayName: reqName,
                  avatarUrl: reqAvatar,
                  claimedAt: nowStr,
                },
                createdAt: nowStr,
              };
              db.students.push(newStu);
              studentsAdded.push(structuredClone(newStu));
            }
          }

          db.joinRequests = remaining;
          return {
            approvedCount: studentsAdded.length,
            studentsAdded,
            joinRequests: structuredClone(db.joinRequests),
          };
        },
        res
      );
      if (cas.aborted) return cas.response;

      return res.json(200, {
        ok: true,
        approvedCount: cas.result.approvedCount,
        studentsAdded: cas.result.studentsAdded,
        joinRequests: cas.result.joinRequests,
      });
    } catch {
      return res.json(500, { ok: false, error: 'Lỗi máy chủ nội bộ. Vui lòng thử lại sau.' });
    }
  }

  if (path === '/api/join/reject') {
    const sessObj = await getSession(env, request);
    if (!sessObj) {
      return res.json(401, { ok: false, error: 'Unauthorized' });
    }
    if (sessObj.user.role !== 'teacher') {
      return res.json(403, { ok: false, error: 'Forbidden' });
    }

    const parsed = await readJsonObject(request);
    if (!parsed.ok) {
      return res.json(400, { ok: false, error: 'Dữ liệu từ chối yêu cầu không hợp lệ.' });
    }
    const requestId = String(parsed.payload.requestId || '').trim();
    if (!requestId) {
      return res.json(400, { ok: false, error: 'Thiếu mã yêu cầu (requestId).' });
    }

    try {
      const cas = await mutateDbWithCas(
        env,
        (db) => {
          if (!Array.isArray(db.joinRequests)) db.joinRequests = [];
          const beforeLen = db.joinRequests.length;
          db.joinRequests = db.joinRequests.filter(
            (r) => !isPlainObject(r) || String(r.id || '') !== requestId
          );
          if (db.joinRequests.length === beforeLen) {
            return {
              abortResponse: res.json(404, { ok: false, error: 'Không tìm thấy yêu cầu chờ duyệt.' }),
            };
          }
          return { joinRequests: structuredClone(db.joinRequests) };
        },
        res
      );
      if (cas.aborted) return cas.response;

      return res.json(200, { ok: true, joinRequests: cas.result.joinRequests });
    } catch {
      return res.json(500, { ok: false, error: 'Lỗi máy chủ nội bộ. Vui lòng thử lại sau.' });
    }
  }

  if (path === '/api/class/join-code') {
    const sessObj = await getSession(env, request);
    if (!sessObj) {
      return res.json(401, { ok: false, error: 'Unauthorized' });
    }
    if (sessObj.user.role !== 'teacher') {
      return res.json(403, { ok: false, error: 'Forbidden' });
    }

    const parsed = await readJsonObject(request);
    if (!parsed.ok) {
      return res.json(400, { ok: false, error: 'Dữ liệu JSON không hợp lệ.' });
    }
    const payload = parsed.payload;
    const className = String(payload.className || '').trim();
    if (!className || className.length > 80 || FORBIDDEN_KEYS.has(className)) {
      return res.json(400, { ok: false, error: 'Tên lớp (className) không hợp lệ.' });
    }

    const action = String(payload.action || 'ensure').trim().toLowerCase();
    if (action !== 'regenerate' && action !== 'update' && action !== 'ensure') {
      return res.json(400, { ok: false, error: 'Hành động (action) không hợp lệ.' });
    }

    let parsedMaxUses = undefined;
    if (hasOwn(payload, 'maxUses')) {
      const rawMax = payload.maxUses;
      if (rawMax === null || rawMax === '') {
        parsedMaxUses = 0;
      } else {
        const n = Number(rawMax);
        if (!Number.isInteger(n) || n < 0 || n > 10000) {
          return res.json(400, { ok: false, error: 'Giới hạn lượt sử dụng (maxUses) không hợp lệ.' });
        }
        parsedMaxUses = n;
      }
    }

    let hasExpiresUpdate = false;
    let computedExpiresAt = null;
    if (hasOwn(payload, 'expiresInDays')) {
      hasExpiresUpdate = true;
      const rawDays = payload.expiresInDays;
      if (rawDays === null || rawDays === '' || rawDays === 0 || rawDays === '0') {
        computedExpiresAt = null;
      } else {
        const d = Number(rawDays);
        if (!Number.isFinite(d) || d < 0 || d > 3650) {
          return res.json(400, { ok: false, error: 'Số ngày hết hạn (expiresInDays) không hợp lệ.' });
        }
        computedExpiresAt = d === 0 ? null : formatDateTimeVN(new Date(Date.now() + d * 86400 * 1000));
      }
    } else if (hasOwn(payload, 'expiresAt')) {
      hasExpiresUpdate = true;
      const rawExp = payload.expiresAt;
      computedExpiresAt = rawExp === null || rawExp === '' ? null : String(rawExp).trim().slice(0, 64);
    }

    try {
      const cas = await mutateDbWithCas(
        env,
        (db) => {
          if (!isPlainObject(db.classJoinCodes)) db.classJoinCodes = {};
          const existing =
            hasOwn(db.classJoinCodes, className) && isPlainObject(db.classJoinCodes[className])
              ? db.classJoinCodes[className]
              : null;

          const nowStr = formatDateTimeVN();
          let entry;

          if (action === 'ensure' && existing && existing.code) {
            entry = {
              code: String(existing.code),
              active: existing.active !== false,
              requireApproval: existing.requireApproval !== false,
              maxUses: Number.isInteger(existing.maxUses) ? existing.maxUses : 100,
              usedCount: Number.isFinite(Number(existing.usedCount)) ? Number(existing.usedCount) : 0,
              expiresAt: existing.expiresAt ?? null,
              createdAt: String(existing.createdAt || nowStr),
            };
          } else if (action === 'regenerate' || !existing || !existing.code) {
            const baseActive =
              typeof payload.active === 'boolean'
                ? payload.active
                : existing
                  ? existing.active !== false
                  : true;
            const baseRequireApproval =
              typeof payload.requireApproval === 'boolean'
                ? payload.requireApproval
                : existing
                  ? existing.requireApproval !== false
                  : true;
            const baseMaxUses =
              parsedMaxUses !== undefined
                ? parsedMaxUses
                : existing && Number.isInteger(existing.maxUses)
                  ? existing.maxUses
                  : 100;
            const baseExpiresAt = hasExpiresUpdate
              ? computedExpiresAt
              : existing
                ? existing.expiresAt ?? null
                : null;
            entry = {
              code: generateClassJoinCode(className, db.classJoinCodes),
              active: baseActive,
              requireApproval: baseRequireApproval,
              maxUses: baseMaxUses,
              usedCount: 0,
              expiresAt: baseExpiresAt,
              createdAt: nowStr,
            };
          } else {
            entry = {
              code: String(existing.code),
              active: typeof payload.active === 'boolean' ? payload.active : existing.active !== false,
              requireApproval:
                typeof payload.requireApproval === 'boolean'
                  ? payload.requireApproval
                  : existing.requireApproval !== false,
              maxUses:
                parsedMaxUses !== undefined
                  ? parsedMaxUses
                  : Number.isInteger(existing.maxUses)
                    ? existing.maxUses
                    : 100,
              usedCount: Number.isFinite(Number(existing.usedCount)) ? Number(existing.usedCount) : 0,
              expiresAt: hasExpiresUpdate ? computedExpiresAt : existing.expiresAt ?? null,
              createdAt: String(existing.createdAt || nowStr),
            };
          }

          db.classJoinCodes[className] = entry;
          return {
            joinCode: structuredClone(entry),
            classJoinCodes: structuredClone(db.classJoinCodes),
          };
        },
        res
      );
      if (cas.aborted) return cas.response;

      return res.json(200, {
        ok: true,
        className,
        joinCode: cas.result.joinCode,
        classJoinCodes: cas.result.classJoinCodes,
      });
    } catch {
      return res.json(500, { ok: false, error: 'Lỗi máy chủ nội bộ. Vui lòng thử lại sau.' });
    }
  }

  if (path === '/api/students/remind-login') {
    const sessObj = await getSession(env, request);
    if (!sessObj) {
      return res.json(401, { ok: false, error: 'Unauthorized' });
    }
    if (sessObj.user.role !== 'teacher') {
      return res.json(403, { ok: false, error: 'Forbidden' });
    }

    const parsed = await readJsonObject(request);
    if (!parsed.ok) {
      return res.json(400, { ok: false, error: 'Dữ liệu JSON không hợp lệ.' });
    }
    const payload = parsed.payload;
    const className = typeof payload.className === 'string' ? payload.className.trim().slice(0, 80) : '';
    const filterClassNorm =
      className && !IGNORED_CLASS_TOKENS.has(className.toLowerCase())
        ? normalizeClassToken(className)
        : '';

    let explicitEmails = null;
    if (hasOwn(payload, 'studentEmails') && payload.studentEmails !== null && payload.studentEmails !== undefined) {
      if (
        !Array.isArray(payload.studentEmails) ||
        payload.studentEmails.length > 500 ||
        !payload.studentEmails.every((e) => typeof e === 'string' && e.trim().length <= 160)
      ) {
        return res.json(400, { ok: false, error: 'Danh sách email học sinh (studentEmails) không hợp lệ.' });
      }
      const seen = new Set();
      explicitEmails = [];
      for (const rawEmail of payload.studentEmails) {
        const clean = rawEmail.trim().toLowerCase();
        if (!clean || seen.has(clean)) continue;
        seen.add(clean);
        explicitEmails.push(clean);
      }
    }

    try {
      const cas = await mutateDbWithCas(
        env,
        (db) => {
          if (!Array.isArray(db.loginReminders)) db.loginReminders = [];
          let targetEmails = explicitEmails;
          if (!targetEmails || targetEmails.length === 0) {
            const seen = new Set();
            targetEmails = [];
            for (const s of Array.isArray(db.students) ? db.students : []) {
              if (!isPlainObject(s)) continue;
              if (filterClassNorm && normalizeClassToken(s.className) !== filterClassNorm) continue;
              const st = String(s.status || '').trim().toLowerCase();
              const isNeverLoggedIn = st === 'never_logged_in' || (!s.lastLoginAt && st !== 'active');
              if (!isNeverLoggedIn) continue;
              const em = String(s.email || s.claimedBy?.socialId || '').trim().toLowerCase();
              if (em && !seen.has(em)) {
                seen.add(em);
                targetEmails.push(em);
              }
            }
          }
          const nowMs = Date.now();
          const reminder = {
            id: `lrem-${nowMs}-${randomHex(3)}`,
            className: className || 'ALL',
            studentEmails: targetEmails,
            count: targetEmails.length,
            sentBy: String(sessObj.user.code || '').trim() || 'COMAI',
            sentAt: formatDateTimeVN(),
            createdAtMs: nowMs,
          };
          db.loginReminders.push(reminder);
          if (db.loginReminders.length > MAX_LOGIN_REMINDERS) {
            db.loginReminders = db.loginReminders.slice(-MAX_LOGIN_REMINDERS);
          }
          return { count: targetEmails.length, reminder };
        },
        res
      );
      if (cas.aborted) return cas.response;

      return res.json(200, {
        ok: true,
        count: cas.result.count,
        reminder: cas.result.reminder,
      });
    } catch {
      return res.json(500, { ok: false, error: 'Lỗi máy chủ nội bộ. Vui lòng thử lại sau.' });
    }
  }

  if (path === '/api/account/avatar') {
    const sessObj = await getSession(env, request);
    if (!sessObj) {
      return res.json(401, { ok: false, error: 'Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.' });
    }

    const contentType = request.headers.get('Content-Type') || '';
    let storedName = '';
    try {
      let origName = 'avatar.png';
      let b64 = '';
      let rawBytes = null;

      if (contentType.includes('application/json')) {
        const parsed = await readJsonObject(request);
        if (!parsed.ok) {
          return res.json(400, { ok: false, error: 'Dữ liệu ảnh JSON không hợp lệ.' });
        }
        const payload = parsed.payload;
        origName = String(payload.filename || 'avatar.png').trim();
        let raw = payload.dataUrl || payload.base64 || '';
        if (typeof raw !== 'string' || !raw.trim()) {
          return res.json(400, { ok: false, error: 'Dữ liệu ảnh trống.' });
        }
        if (raw.startsWith('data:') && raw.includes(',')) {
          raw = raw.slice(raw.indexOf(',') + 1);
        }
        const checked = validateAndPadBase64(raw);
        if (!checked.ok || !checked.b64) {
          return res.json(400, { ok: false, error: 'Không thể đọc dữ liệu ảnh đại diện.' });
        }
        if (checked.byteLength > MAX_AVATAR_BYTES) {
          return res.json(413, { ok: false, error: 'Ảnh đại diện vượt quá giới hạn tối đa 5MB.' });
        }
        b64 = checked.b64;
        try {
          rawBytes = base64ToBytes(b64);
        } catch {
          return res.json(400, { ok: false, error: 'Không thể đọc dữ liệu ảnh đại diện.' });
        }
      } else if (contentType.includes('multipart/form-data')) {
        let formData;
        try {
          formData = await request.formData();
        } catch {
          return res.json(400, { ok: false, error: 'Không thể đọc dữ liệu ảnh đại diện.' });
        }
        let uploadedFile = null;
        for (const val of formData.values()) {
          if (val && typeof val === 'object' && typeof val.arrayBuffer === 'function') {
            uploadedFile = val;
            break;
          }
        }
        if (!uploadedFile) {
          return res.json(400, { ok: false, error: 'Không tìm thấy tệp ảnh tải lên.' });
        }
        if (typeof uploadedFile.size === 'number' && uploadedFile.size > MAX_AVATAR_BYTES) {
          return res.json(413, { ok: false, error: 'Ảnh đại diện vượt quá giới hạn tối đa 5MB.' });
        }
        origName = uploadedFile.name || 'avatar.png';
        const buf = await uploadedFile.arrayBuffer();
        rawBytes = new Uint8Array(buf);
        b64 = arrayBufferToBase64(buf);
      } else {
        return res.json(400, { ok: false, error: 'Định dạng tải lên không được hỗ trợ.' });
      }

      const invalid = validateAvatarBytes(rawBytes, origName);
      if (invalid) {
        return res.json(invalid.status, { ok: false, error: invalid.error });
      }

      const session = sessObj.user;
      const role = session.role;
      const codeUpper = String(session.code || '').trim().toUpperCase();

      // Verify student exists BEFORE writing binary upload rows
      const preDb = await loadDb(env);
      if (role !== 'teacher') {
        const existsStu = (preDb.students || []).some(
          (s) => isPlainObject(s) && String(s.code || '').trim().toUpperCase() === codeUpper
        );
        if (!existsStu) {
          return res.json(404, { ok: false, error: 'Không tìm thấy hồ sơ học sinh.' });
        }
      }

      const safeName = sanitizeFilename(origName);
      const now = Date.now();
      storedName = `avatar_${now}_${randomHex(4)}_${safeName}`;
      const byteLength = rawBytes.byteLength;
      const resolvedType = guessContentType(origName);

      await writeUploadToD1(env, storedName, resolvedType, b64, byteLength, now);

      const avatarUrl = `/uploads/${storedName}`;
      const cas = await mutateDbWithCas(
        env,
        (db) => {
          let targetRec = null;
          if (role === 'teacher') {
            if (!isPlainObject(db.teacherAccount)) db.teacherAccount = createDefaultDb().teacherAccount;
            targetRec = db.teacherAccount;
          } else {
            targetRec = (db.students || []).find(
              (s) => isPlainObject(s) && String(s.code || '').trim().toUpperCase() === codeUpper
            );
            if (!targetRec) {
              return {
                abortResponse: res.json(404, { ok: false, error: 'Không tìm thấy hồ sơ học sinh.' }),
              };
            }
          }
          const prevAvatarUrl = String(targetRec.avatarUrl || '').trim();
          targetRec.avatarUrl = avatarUrl;
          return { profile: extractUserProfile(targetRec), prevAvatarUrl };
        },
        res
      );
      if (cas.aborted) {
        try {
          await deleteUploadFromD1(env, storedName);
        } catch {}
        return cas.response;
      }

      const { profile, prevAvatarUrl } = cas.result;
      if (
        prevAvatarUrl &&
        prevAvatarUrl !== avatarUrl &&
        prevAvatarUrl.startsWith('/uploads/avatar_')
      ) {
        const oldName = prevAvatarUrl.slice('/uploads/'.length);
        if (oldName && !oldName.includes('/') && !oldName.includes('..') && !oldName.includes('#')) {
          try {
            await deleteUploadFromD1(env, oldName);
          } catch {}
        }
      }

      const updatedUser = { ...session, ...profile };
      await syncUserSessions(env, role, codeUpper, (u) => ({ ...u, ...profile }));
      return res.json(200, { ok: true, url: avatarUrl, user: updatedUser });
    } catch {
      if (storedName) {
        try {
          await deleteUploadFromD1(env, storedName);
        } catch {}
      }
      return res.json(500, { ok: false, error: 'Lỗi máy chủ nội bộ. Vui lòng thử lại sau.' });
    }
  }

  if (path === '/api/account/update') {
    const sessObj = await getSession(env, request);
    if (!sessObj) {
      return res.json(401, { ok: false, error: 'Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.' });
    }

    const parsed = await readJsonObject(request);
    if (!parsed.ok) {
      return res.json(400, { ok: false, error: 'Dữ liệu gửi lên không hợp lệ.' });
    }
    const payload = parsed.payload;

    const newName = String(payload.name || '').trim();
    const currentPw = String(payload.currentPassword || '').trim();
    const newPw = String(payload.newPassword || '').trim();
    if (hasOwn(payload, 'name') && !newName) {
      return res.json(400, { ok: false, error: 'Vui lòng nhập họ và tên hiển thị.' });
    }
    if (newName.length > 100) {
      return res.json(400, { ok: false, error: 'Họ và tên quá dài (tối đa 100 ký tự).' });
    }
    if (currentPw.length > 128) {
      return res.json(403, { ok: false, error: 'Mật khẩu hiện tại chưa chính xác.' });
    }

    const { updates: profileUpdates, error: profErr } = normalizeProfilePayload(payload);
    if (profErr) {
      return res.json(400, { ok: false, error: profErr });
    }

    const hasProfileUpdates = Boolean(profileUpdates && Object.keys(profileUpdates).length > 0);
    if (!newName && !newPw && !hasProfileUpdates) {
      return res.json(400, { ok: false, error: 'Không có thông tin mới để cập nhật.' });
    }
    if (newPw && (newPw.length < 4 || newPw.length > 128)) {
      return res.json(400, { ok: false, error: 'Mật khẩu mới cần có từ 4 đến 128 ký tự.' });
    }

    const session = sessObj.user;
    const role = session.role;
    const codeUpper = String(session.code || '').trim().toUpperCase();

    try {
      const hashedNewPw = newPw ? await hashPasswordPbkdf2(newPw) : '';

      const cas = await mutateDbWithCas(
        env,
        async (db) => {
          let targetRec = null;
          if (role === 'teacher') {
            if (!isPlainObject(db.teacherAccount)) db.teacherAccount = createDefaultDb().teacherAccount;
            targetRec = db.teacherAccount;
            if (newPw) {
              const okPw = await verifyPassword(currentPw, String(targetRec.password || '').trim());
              if (!okPw) {
                return {
                  abortResponse: res.json(403, {
                    ok: false,
                    error: 'Mật khẩu hiện tại chưa chính xác.',
                  }),
                };
              }
              targetRec.password = hashedNewPw;
            }
          } else {
            targetRec = (db.students || []).find(
              (s) => isPlainObject(s) && String(s.code || '').trim().toUpperCase() === codeUpper
            );
            if (!targetRec) {
              return {
                abortResponse: res.json(404, { ok: false, error: 'Không tìm thấy hồ sơ học sinh.' }),
              };
            }
            if (newPw) {
              const okPw = await verifyPassword(currentPw, String(targetRec.password || '').trim());
              if (!okPw) {
                return {
                  abortResponse: res.json(403, {
                    ok: false,
                    error: 'Mật khẩu hiện tại chưa chính xác.',
                  }),
                };
              }
              targetRec.password = hashedNewPw;
            }
          }

          if (newName) targetRec.name = newName;
          Object.assign(targetRec, profileUpdates || {});
          const updatedName = targetRec.name || session.name || '';
          const profile = extractUserProfile(targetRec);
          return { updatedName, profile };
        },
        res
      );
      if (cas.aborted) return cas.response;

      const { updatedName, profile } = cas.result;
      if (newPw) {
        // Revoke all other sessions on password change while keeping caller's session active
        await revokeUserSessions(env, role, codeUpper, sessObj.token);
      }
      await syncUserSessions(env, role, codeUpper, (u) => ({
        ...u,
        name: updatedName,
        ...profile,
      }));
      const updatedUser = { ...session, name: updatedName, ...profile };
      return res.json(200, { ok: true, user: updatedUser });
    } catch {
      return res.json(500, { ok: false, error: 'Lỗi máy chủ nội bộ. Vui lòng thử lại sau.' });
    }
  }

  if (path === '/api/submit') {
    const sessObj = await getSession(env, request);
    if (!sessObj) return res.json(401, { ok: false, error: 'Unauthorized' });

    const parsed = await readJsonObject(request);
    if (!parsed.ok) {
      return res.json(400, { ok: false, error: 'Dữ liệu nộp bài không hợp lệ.' });
    }
    const payload = parsed.payload;
    const session = sessObj.user;
    const examId = String(payload.examId || '').trim();
    const answers = isPlainObject(payload.answers) ? payload.answers : {};

    try {
      const cas = await mutateDbWithCas(
        env,
        async (db) => {
          const exam = (db.exams || []).find((ex) => isPlainObject(ex) && ex.id === examId);
          if (!exam) {
            return { abortResponse: res.json(404, { ok: false, error: 'Không tìm thấy đề thi.' }) };
          }

          const nowMs = Date.now();
          let targetStudentCode;
          if (session.role === 'teacher') {
            targetStudentCode =
              String(payload.studentCode || '').trim() || String(session.code || '').trim() || 'COMAI';
          } else {
            const stuCodeUpper = String(session.code || '').trim().toUpperCase();
            const stuRec = (db.students || []).find(
              (s) => isPlainObject(s) && String(s.code || '').trim().toUpperCase() === stuCodeUpper
            );
            if (!stuRec) {
              return {
                abortResponse: res.json(404, { ok: false, error: 'Không tìm thấy hồ sơ học sinh.' }),
              };
            }
            const policyErr = await checkStudentExamPolicies(db, exam, stuRec, payload, nowMs);
            if (policyErr) {
              return {
                abortResponse: res.json(policyErr.status, { ok: false, error: policyErr.error }),
              };
            }
            targetStudentCode = stuRec.code;
          }

          const questions = Array.isArray(exam.questions) ? exam.questions : [];
          const total = questions.length;
          let correctCount = 0;
          let totalPoints = 0;
          let earnedPoints = 0;
          let earnedRatioSum = 0;

          const isTeacher = session.role === 'teacher';
          const canRevealScore = isTeacher || canRevealExamScore(exam, nowMs);
          const canReveal = isTeacher || (canRevealScore && canRevealExamAnswers(exam, nowMs));
          const showExplanations = isTeacher || exam.showExplanations !== false;
          const details = [];

          questions.forEach((q, idx) => {
            const qObj = isPlainObject(q) ? q : {};
            const rawPicked = hasOwn(answers, String(idx)) ? answers[String(idx)] : undefined;
            const graded = gradeExamQuestion(qObj, rawPicked);
            if (graded.isCorrect) correctCount += 1;
            earnedRatioSum += Number(graded.earnedRatio || 0);
            if (graded.points > 0) {
              totalPoints += graded.points;
              earnedPoints += Number(graded.earnedPoints || 0);
            }

            if (canReveal) {
              const qText = hasOwn(qObj, 'q') ? qObj.q : qObj.question || '';
              const detailItem = {
                id: qObj.id ?? idx + 1,
                type: graded.qType,
                points: graded.points,
                q: qText,
                question: qText,
                picked: graded.pickedDisplay,
                chosen: graded.pickedDisplay,
                correct: graded.correctDisplay,
                explanation: showExplanations ? qObj.explanation || '' : '',
                isCorrect: graded.isCorrect,
                isRight: graded.isCorrect,
              };
              if (graded.qType === 'tf_group') {
                detailItem.earnedPoints = graded.earnedPoints;
                detailItem.correctSubCount = graded.correctSubCount;
                detailItem.totalSubCount = graded.totalSubCount;
                detailItem.statementDetails = graded.statementDetails;
              }
              details.push(detailItem);
            }
          });

          const rawScore =
            totalPoints > 0
              ? (earnedPoints / totalPoints) * 10
              : total > 0
                ? (earnedRatioSum / total) * 10
                : 0;
          const score = roundHalfUp1(rawScore);

          let proctorWarnings = 0;
          if (typeof payload.proctorWarnings === 'number' && Number.isFinite(payload.proctorWarnings)) {
            proctorWarnings = Math.max(0, Math.min(999, Math.trunc(payload.proctorWarnings)));
          } else if (
            typeof payload.proctorWarnings === 'string' &&
            payload.proctorWarnings.trim() !== ''
          ) {
            const parsedPw = Number(payload.proctorWarnings.trim());
            if (Number.isFinite(parsedPw)) {
              proctorWarnings = Math.max(0, Math.min(999, Math.trunc(parsedPw)));
            }
          }

          let durationSeconds = 0;
          if (typeof payload.durationSeconds === 'number' && Number.isFinite(payload.durationSeconds)) {
            durationSeconds = Math.max(0, Math.min(86400, Math.round(payload.durationSeconds)));
          } else if (
            typeof payload.durationSeconds === 'string' &&
            payload.durationSeconds.trim() !== ''
          ) {
            const parsedDur = Number(payload.durationSeconds.trim());
            if (Number.isFinite(parsedDur)) {
              durationSeconds = Math.max(0, Math.min(86400, Math.round(parsedDur)));
            }
          }

          const submission = {
            id: `sub-${nowMs}-${randomHex(4)}`,
            studentCode: targetStudentCode,
            examId: exam.id,
            examTitle: exam.title || '',
            score,
            correctCount,
            total,
            proctorWarnings,
            durationSeconds,
            submittedAt: formatDateTimeVN(),
          };

          if (!Array.isArray(db.submissions)) db.submissions = [];
          db.submissions.push(submission);

          const clientSubmission = canRevealScore
            ? submission
            : {
                ...submission,
                score: null,
                correctCount: null,
                scoreHidden: true,
              };

          return {
            submission: clientSubmission,
            result: {
              score: canRevealScore ? score : null,
              correctCount: canRevealScore ? correctCount : null,
              total,
              revealScore: canRevealScore,
              scoreHidden: !canRevealScore,
              revealAnswers: canReveal,
              details,
              proctorWarnings,
              durationSeconds,
            },
          };
        },
        res
      );
      if (cas.aborted) return cas.response;

      return res.json(200, {
        ok: true,
        submission: cas.result.submission,
        result: cas.result.result,
      });
    } catch {
      return res.json(500, { ok: false, error: 'Lỗi máy chủ nội bộ. Vui lòng thử lại sau.' });
    }
  }

  if (path === '/api/course/progress') {
    const sessObj = await getSession(env, request);
    if (!sessObj) {
      return res.json(401, { ok: false, error: 'Unauthorized' });
    }

    const parsed = await readJsonObject(request);
    if (!parsed.ok) {
      return res.json(400, { ok: false, error: 'Dữ liệu JSON không hợp lệ.' });
    }
    const payload = parsed.payload;

    const rawCourseId = payload.courseId;
    const courseId = typeof rawCourseId === 'string' ? rawCourseId.trim() : '';
    if (!courseId || courseId.length > 120 || FORBIDDEN_KEYS.has(courseId)) {
      return res.json(400, { ok: false, error: 'Thiếu hoặc sai mã khóa học (courseId).' });
    }

    const rawItemId = payload.itemId;
    let itemId = '';
    if (rawItemId !== undefined && rawItemId !== null) {
      if (typeof rawItemId !== 'string') {
        return res.json(400, { ok: false, error: 'itemId không hợp lệ.' });
      }
      itemId = rawItemId.trim();
      if (itemId.length > 120 || (itemId && FORBIDDEN_KEYS.has(itemId))) {
        return res.json(400, { ok: false, error: 'itemId không hợp lệ.' });
      }
    }

    if (!itemId && typeof payload.bookmarked !== 'boolean') {
      return res.json(400, { ok: false, error: 'Thiếu thông tin cập nhật tiến độ.' });
    }

    let pctVal = 0;
    let completedVal = false;
    let validatedScore = undefined;
    if (itemId) {
      const rawPct = payload.pct;
      let hasNumericPct = false;
      let numericPct = 0;
      if (typeof rawPct === 'number' && Number.isFinite(rawPct)) {
        hasNumericPct = true;
        numericPct = rawPct;
      } else if (typeof rawPct === 'string' && rawPct.trim() !== '') {
        const parsedPct = Number(rawPct.trim());
        if (Number.isFinite(parsedPct)) {
          hasNumericPct = true;
          numericPct = parsedPct;
        }
      }

      pctVal = hasNumericPct
        ? Math.max(0, Math.min(100, numericPct))
        : payload.completed !== false
          ? 100
          : 0;

      const hasCompleted = payload.completed !== undefined && payload.completed !== null;
      completedVal = Boolean(hasCompleted ? payload.completed : pctVal >= 100);

      if (hasOwn(payload, 'score')) {
        if (payload.score === null) {
          validatedScore = null;
        } else if (
          typeof payload.score === 'number' &&
          Number.isFinite(payload.score) &&
          payload.score >= 0 &&
          payload.score <= 100
        ) {
          validatedScore = payload.score;
        } else {
          return res.json(400, { ok: false, error: 'Giá trị điểm số (score) không hợp lệ.' });
        }
      }
    }

    const session = sessObj.user;
    const role = session.role;
    const codeUpper = String(session.code || '').trim().toUpperCase();

    try {
      const cas = await mutateDbWithCas(
        env,
        (db) => {
          let targetRec = null;
          if (role === 'teacher') {
            if (!isPlainObject(db.teacherAccount)) db.teacherAccount = createDefaultDb().teacherAccount;
            targetRec = db.teacherAccount;
          } else {
            targetRec = (db.students || []).find(
              (s) => isPlainObject(s) && codeUpper && String(s.code || '').trim().toUpperCase() === codeUpper
            );
            if (!targetRec) {
              return {
                abortResponse: res.json(404, { ok: false, error: 'Không tìm thấy hồ sơ học sinh.' }),
              };
            }
          }

          const course = (Array.isArray(db.courses) ? db.courses : []).find(
            (c) => isPlainObject(c) && String(c.id || '').trim() === courseId
          );
          if (!course) {
            return { abortResponse: res.json(404, { ok: false, error: 'Không tìm thấy khóa học.' }) };
          }

          let matchedItem = null;
          if (role !== 'teacher') {
            const access = evaluateCourseAccessForStudent(course, targetRec.className || '', Date.now());
            if (!access.visible) {
              return { abortResponse: res.json(404, { ok: false, error: 'Không tìm thấy khóa học.' }) };
            }
            if (access.previewOnly && itemId) {
              return {
                abortResponse: res.json(403, { ok: false, error: 'Khóa học chưa đến thời gian mở.' }),
              };
            }
          }

          if (itemId) {
            matchedItem = findCourseItem(course, itemId, role !== 'teacher');
            if (!matchedItem) {
              return {
                abortResponse: res.json(404, {
                  ok: false,
                  error: 'Không tìm thấy bài học trong khóa học.',
                }),
              };
            }
          }

          if (!isPlainObject(targetRec.courseProgress)) {
            targetRec.courseProgress = {};
          }
          const hasCourseEntry = hasOwn(targetRec.courseProgress, courseId);
          if (
            !hasCourseEntry &&
            Object.keys(targetRec.courseProgress).length >= MAX_COURSE_PROGRESS_COURSES
          ) {
            return {
              abortResponse: res.json(400, { ok: false, error: 'Đã đạt giới hạn lưu trữ tiến độ khóa học.' }),
            };
          }

          let cp = hasCourseEntry ? targetRec.courseProgress[courseId] : null;
          if (!isPlainObject(cp)) {
            cp = { items: {}, lastItemId: '', bookmarked: false };
            targetRec.courseProgress[courseId] = cp;
          }
          if (!isPlainObject(cp.items)) cp.items = {};
          if (typeof cp.lastItemId !== 'string') cp.lastItemId = '';
          if (typeof cp.bookmarked !== 'boolean') cp.bookmarked = Boolean(cp.bookmarked);

          if (typeof payload.bookmarked === 'boolean') {
            cp.bookmarked = payload.bookmarked;
          }

          if (itemId) {
            const hasItemEntry = hasOwn(cp.items, itemId);
            if (!hasItemEntry && Object.keys(cp.items).length >= MAX_COURSE_PROGRESS_ITEMS) {
              return {
                abortResponse: res.json(400, { ok: false, error: 'Đã đạt giới hạn mục tiến độ.' }),
              };
            }
            const prevItem = hasItemEntry && isPlainObject(cp.items[itemId]) ? cp.items[itemId] : null;
            const prevScore = prevItem && prevItem.score !== undefined ? prevItem.score : null;
            let finalScore = validatedScore !== undefined ? validatedScore : prevScore;

            // For students on graded exam items, derive score authoritatively from server submissions
            if (role !== 'teacher' && matchedItem && matchedItem.type === 'exam' && matchedItem.examId) {
              const linkedExamId = String(matchedItem.examId).trim();
              const linkedExam = (Array.isArray(db.exams) ? db.exams : []).find(
                (ex) => isPlainObject(ex) && String(ex.id || '').trim() === linkedExamId
              );
              const stuExamSubs = (Array.isArray(db.submissions) ? db.submissions : []).filter(
                (s) =>
                  isPlainObject(s) &&
                  String(s.examId || '').trim() === linkedExamId &&
                  String(s.studentCode || '').trim().toUpperCase() === codeUpper
              );
              if (linkedExam && !canRevealExamScore(linkedExam, Date.now())) {
                finalScore = null;
              } else if (stuExamSubs.length > 0) {
                const policy = String(linkedExam?.scorePolicy || 'latest').trim().toLowerCase();
                if (policy === 'highest' || policy === 'best') {
                  finalScore = Math.max(...stuExamSubs.map((s) => Number(s.score || 0)));
                } else if (policy === 'first') {
                  finalScore = Number(stuExamSubs[0].score || 0);
                } else if (policy === 'average') {
                  const sum = stuExamSubs.reduce((acc, s) => acc + Number(s.score || 0), 0);
                  finalScore = roundHalfUp1(sum / stuExamSubs.length);
                } else {
                  const latestSub = stuExamSubs[stuExamSubs.length - 1];
                  finalScore = Number(latestSub.score || 0);
                }
              } else {
                finalScore = prevScore;
              }
            }

            cp.items[itemId] = {
              pct: pctVal,
              completed: completedVal,
              score: finalScore,
              updatedAt: Date.now(),
            };
            cp.lastItemId = itemId;
          }

          return { courseProgress: structuredClone(targetRec.courseProgress) };
        },
        res
      );
      if (cas.aborted) return cas.response;

      return res.json(200, { ok: true, courseProgress: cas.result.courseProgress });
    } catch {
      return res.json(500, { ok: false, error: 'Lỗi máy chủ nội bộ. Vui lòng thử lại sau.' });
    }
  }

  if (path === '/api/course/remind') {
    const sessObj = await getSession(env, request);
    if (!sessObj) {
      return res.json(401, { ok: false, error: 'Unauthorized' });
    }
    if (sessObj.user.role !== 'teacher') {
      return res.json(403, { ok: false, error: 'Forbidden' });
    }

    const parsed = await readJsonObject(request);
    if (!parsed.ok) {
      return res.json(400, { ok: false, error: 'Dữ liệu JSON không hợp lệ.' });
    }
    const payload = parsed.payload;

    const rawCourseId = payload.courseId;
    const courseId = typeof rawCourseId === 'string' ? rawCourseId.trim() : '';
    if (!courseId || courseId.length > 120) {
      return res.json(400, { ok: false, error: 'Thiếu hoặc sai mã khóa học (courseId).' });
    }

    const rawStudentCodes = payload.studentCodes;
    if (
      !Array.isArray(rawStudentCodes) ||
      rawStudentCodes.length === 0 ||
      rawStudentCodes.length > 500 ||
      !rawStudentCodes.every((c) => typeof c === 'string' && c.trim().length <= 80)
    ) {
      return res.json(400, { ok: false, error: 'Danh sách mã học sinh (studentCodes) không hợp lệ.' });
    }

    const uniqueCodes = [];
    const seenCodes = new Set();
    for (const rawCode of rawStudentCodes) {
      const trimmed = rawCode.trim();
      const upper = trimmed.toUpperCase();
      if (!trimmed || seenCodes.has(upper)) continue;
      seenCodes.add(upper);
      uniqueCodes.push({ trimmed, upper });
    }
    if (uniqueCodes.length === 0) {
      return res.json(400, { ok: false, error: 'Cần chọn ít nhất một học sinh để gửi nhắc nhở.' });
    }

    const rawMessage = typeof payload.message === 'string' ? payload.message.trim() : '';
    const rawReason = typeof payload.reason === 'string' ? payload.reason.trim() : '';
    if (rawMessage.length > 1000) {
      return res.json(400, { ok: false, error: 'Nội dung nhắc nhở quá dài (tối đa 1000 ký tự).' });
    }
    if (rawReason.length > 200) {
      return res.json(400, { ok: false, error: 'Lý do nhắc nhở quá dài (tối đa 200 ký tự).' });
    }
    const messageText = rawMessage || 'Cô Mai nhắc em tiếp tục hoàn thành bài học trong khóa học nhé!';

    try {
      const cas = await mutateDbWithCas(
        env,
        (db) => {
          const course = (Array.isArray(db.courses) ? db.courses : []).find(
            (c) => isPlainObject(c) && String(c.id || '').trim() === courseId
          );
          if (!course) {
            return { abortResponse: res.json(404, { ok: false, error: 'Không tìm thấy khóa học.' }) };
          }

          const studentsByCode = new Map();
          for (const s of Array.isArray(db.students) ? db.students : []) {
            if (!isPlainObject(s)) continue;
            const k = String(s.code || '').trim().toUpperCase();
            if (k) studentsByCode.set(k, s);
          }

          if (!Array.isArray(db.courseReminders)) {
            db.courseReminders = [];
          }

          const ts = Date.now();
          const randTag = randomHex(3);
          const sentAt = formatDateTimeVN();
          const sentBy = String(sessObj.user.code || '').trim() || 'COMAI';
          const courseTitle = String(course.title || '');
          const createdList = uniqueCodes.map(({ trimmed, upper }, idx) => {
            const stu = studentsByCode.get(upper);
            const studentCode = stu && stu.code ? String(stu.code).trim() : trimmed;
            const studentName = stu && stu.name ? String(stu.name).trim() : studentCode;
            return {
              id: `rem-${ts}-${idx}-${randTag}`,
              courseId,
              courseTitle,
              studentCode,
              studentName,
              reason: rawReason || '',
              message: messageText,
              sentBy,
              sentAt,
              readAt: null,
            };
          });

          db.courseReminders.push(...createdList);
          if (db.courseReminders.length > 1000) {
            db.courseReminders = db.courseReminders.slice(-1000);
          }
          return { createdList, courseReminders: structuredClone(db.courseReminders) };
        },
        res
      );
      if (cas.aborted) return cas.response;

      return res.json(200, {
        ok: true,
        sentCount: cas.result.createdList.length,
        reminders: cas.result.createdList,
        courseReminders: cas.result.courseReminders,
      });
    } catch {
      return res.json(500, { ok: false, error: 'Lỗi máy chủ nội bộ. Vui lòng thử lại sau.' });
    }
  }

  if (path === '/api/exam/ocr') {
    const sessObj = await getSession(env, request);
    if (!sessObj) {
      return res.json(401, { ok: false, error: 'Unauthorized' });
    }
    if (sessObj.user.role !== 'teacher') {
      return res.json(403, { ok: false, error: 'Forbidden' });
    }

    const parsed = await readJsonObject(request);
    if (!parsed.ok) {
      return res.json(400, { ok: false, error: 'Dữ liệu JSON không hợp lệ.' });
    }
    const payload = parsed.payload;
    const rawImages = payload.images;
    if (!Array.isArray(rawImages) || rawImages.length === 0 || rawImages.length > MAX_OCR_IMAGES) {
      return res.json(400, {
        ok: false,
        error: `Danh sách ảnh OCR phải có từ 1 đến ${MAX_OCR_IMAGES} ảnh.`,
      });
    }

    const preparedImages = [];
    for (const item of rawImages) {
      if (!isPlainObject(item) || typeof item.dataUrl !== 'string' || !item.dataUrl.trim()) {
        return res.json(400, { ok: false, error: 'Mục ảnh OCR không hợp lệ.' });
      }
      const rawUrl = item.dataUrl.trim();
      let mimeType = 'image/png';
      let b64Part = rawUrl;
      if (rawUrl.startsWith('data:')) {
        const m = rawUrl.match(/^data:(image\/(?:png|jpeg|jpg|webp|gif));base64,([\s\S]+)$/i);
        if (!m) {
          return res.json(400, {
            ok: false,
            error: 'Định dạng ảnh OCR không hợp lệ (chỉ hỗ trợ PNG, JPEG, WEBP, GIF).',
          });
        }
        mimeType = m[1].toLowerCase() === 'image/jpg' ? 'image/jpeg' : m[1].toLowerCase();
        b64Part = m[2];
      }
      const checked = validateAndPadBase64(b64Part);
      if (!checked.ok || !checked.b64 || checked.byteLength === 0) {
        return res.json(400, { ok: false, error: 'Dữ liệu base64 ảnh OCR không hợp lệ.' });
      }
      if (checked.byteLength > MAX_OCR_IMAGE_BYTES) {
        return res.json(413, { ok: false, error: 'Mỗi ảnh OCR không được vượt quá 5MB.' });
      }
      preparedImages.push({
        name: String(item.name || `page_${preparedImages.length + 1}.png`).trim().slice(0, 140),
        mimeType,
        data: checked.b64,
      });
    }

    const apiKey = String(env?.GEMINI_API_KEY || '').trim();
    if (!apiKey) {
      return res.json(200, {
        ok: false,
        fallbackToClient: true,
        reason: 'no_server_ocr_key',
      });
    }

    try {
      const geminiParts = [{ text: GEMINI_OCR_PROMPT }];
      for (const img of preparedImages) {
        geminiParts.push({
          inlineData: {
            mimeType: img.mimeType,
            data: img.data,
          },
        });
      }
      const fetchOpts = {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey,
        },
        body: JSON.stringify({
          contents: [{ role: 'user', parts: geminiParts }],
          generationConfig: { temperature: 0.1 },
        }),
      };
      if (typeof AbortSignal !== 'undefined' && typeof AbortSignal.timeout === 'function') {
        fetchOpts.signal = AbortSignal.timeout(25000);
      }
      const upstream = await fetch(
        'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent',
        fetchOpts
      );
      if (!upstream.ok) {
        return res.json(200, {
          ok: false,
          fallbackToClient: true,
          reason: 'upstream_ocr_failed',
        });
      }
      const gJson = await upstream.json();
      const candParts = gJson?.candidates?.[0]?.content?.parts;
      let rawText = Array.isArray(candParts)
        ? candParts.map((p) => (p && typeof p.text === 'string' ? p.text : '')).join('\n').trim()
        : '';
      rawText = rawText.replace(/^```[a-zA-Z]*\r?\n/, '').replace(/\r?\n```$/, '').trim();
      if (!rawText) {
        return res.json(200, {
          ok: false,
          fallbackToClient: true,
          reason: 'upstream_ocr_failed',
        });
      }
      return res.json(200, {
        ok: true,
        engine: 'gemini-vision',
        rawText,
      });
    } catch {
      return res.json(200, {
        ok: false,
        fallbackToClient: true,
        reason: 'upstream_ocr_failed',
      });
    }
  }

  if (path === '/api/exam/remind') {
    const sessObj = await getSession(env, request);
    if (!sessObj) {
      return res.json(401, { ok: false, error: 'Unauthorized' });
    }
    if (sessObj.user.role !== 'teacher') {
      return res.json(403, { ok: false, error: 'Forbidden' });
    }

    const parsed = await readJsonObject(request);
    if (!parsed.ok) {
      return res.json(400, { ok: false, error: 'Dữ liệu JSON không hợp lệ.' });
    }
    const payload = parsed.payload;

    const rawExamId = payload.examId;
    const examId = typeof rawExamId === 'string' ? rawExamId.trim() : '';
    if (!examId || examId.length > 120) {
      return res.json(400, { ok: false, error: 'Thiếu hoặc sai mã đề thi (examId).' });
    }

    let hasTargetClass =
      hasOwn(payload, 'targetClass') && payload.targetClass !== null && payload.targetClass !== undefined;
    let targetClassClean = '';
    if (hasTargetClass) {
      if (typeof payload.targetClass !== 'string' || payload.targetClass.trim().length > 200) {
        return res.json(400, { ok: false, error: 'Lớp nhận thông báo (targetClass) không hợp lệ.' });
      }
      targetClassClean = payload.targetClass.trim();
    } else if (Array.isArray(payload.targetClasses) && payload.targetClasses.length > 0) {
      if (!payload.targetClasses.every((c) => typeof c === 'string' && c.trim().length <= 80)) {
        return res.json(400, { ok: false, error: 'Danh sách lớp nhận thông báo không hợp lệ.' });
      }
      targetClassClean = payload.targetClasses.map((c) => c.trim()).filter(Boolean).join(', ');
      if (targetClassClean.length > 200) {
        return res.json(400, { ok: false, error: 'Lớp nhận thông báo (targetClass) quá dài.' });
      }
      if (targetClassClean) hasTargetClass = true;
    }

    const hasStudentCodes =
      hasOwn(payload, 'studentCodes') && payload.studentCodes !== null && payload.studentCodes !== undefined;
    const uniqueStudentCodes = [];
    if (hasStudentCodes) {
      if (
        !Array.isArray(payload.studentCodes) ||
        payload.studentCodes.length > 500 ||
        !payload.studentCodes.every((c) => typeof c === 'string' && c.trim().length <= 80)
      ) {
        return res.json(400, { ok: false, error: 'Danh sách mã học sinh (studentCodes) không hợp lệ.' });
      }
      const seenCodes = new Set();
      for (const rawCode of payload.studentCodes) {
        const upper = rawCode.trim().toUpperCase();
        if (!upper || seenCodes.has(upper)) continue;
        seenCodes.add(upper);
        uniqueStudentCodes.push(upper);
      }
    }

    if (!hasTargetClass && uniqueStudentCodes.length === 0) {
      return res.json(400, {
        ok: false,
        error: 'Vui lòng chọn lớp (targetClass) hoặc danh sách học sinh (studentCodes).',
      });
    }

    if (
      hasOwn(payload, 'message') &&
      payload.message !== null &&
      payload.message !== undefined &&
      typeof payload.message !== 'string'
    ) {
      return res.json(400, { ok: false, error: 'Nội dung thông báo (message) không hợp lệ.' });
    }
    const rawMessage = typeof payload.message === 'string' ? payload.message.trim() : '';
    if (rawMessage.length > 1000) {
      return res.json(400, { ok: false, error: 'Nội dung nhắc nhở quá dài (tối đa 1000 ký tự).' });
    }
    const messageText = rawMessage || 'Cô Mai nhắc em vào làm bài thi đúng hạn nhé!';

    try {
      const cas = await mutateDbWithCas(
        env,
        (db) => {
          const exam = (Array.isArray(db.exams) ? db.exams : []).find(
            (ex) => isPlainObject(ex) && String(ex.id || '').trim() === examId
          );
          if (!exam) {
            return { abortResponse: res.json(404, { ok: false, error: 'Không tìm thấy đề thi.' }) };
          }
          if (!Array.isArray(db.examReminders)) {
            db.examReminders = [];
          }
          const ts = Date.now();
          const reminder = {
            id: `exrem-${ts}-${randomHex(3)}`,
            examId,
            examTitle: String(exam.title || ''),
            targetClass: targetClassClean,
            studentCodes: uniqueStudentCodes,
            message: messageText,
            sentBy: String(sessObj.user.code || '').trim() || 'COMAI',
            sentAt: formatDateTimeVN(),
            createdAt: ts,
          };
          db.examReminders.push(reminder);
          db.examReminders = capLatestExamReminders(db.examReminders, MAX_EXAM_REMINDERS);
          return { reminder, examReminders: structuredClone(db.examReminders) };
        },
        res
      );
      if (cas.aborted) return cas.response;

      return res.json(200, {
        ok: true,
        reminder: cas.result.reminder,
        examReminders: cas.result.examReminders,
      });
    } catch {
      return res.json(500, { ok: false, error: 'Lỗi máy chủ nội bộ. Vui lòng thử lại sau.' });
    }
  }

  if (path === '/api/state') {
    const sessObj = await getSession(env, request);
    if (!sessObj) {
      return res.json(401, { ok: false, error: 'Unauthorized' });
    }
    if (sessObj.user.role !== 'teacher') {
      return res.json(403, { ok: false, error: 'Forbidden' });
    }

    const parsed = await readJsonObject(request);
    if (!parsed.ok) {
      return res.json(400, { ok: false, error: 'Invalid state' });
    }
    const rawState = hasOwn(parsed.payload, 'state') ? parsed.payload.state : parsed.payload;
    if (!isPlainObject(rawState)) {
      return res.json(400, { ok: false, error: 'Invalid state' });
    }

    try {
      const cas = await mutateDbWithCas(
        env,
        (existingDb) => {
          const state = structuredClone(rawState);
          const existingTeacher = isPlainObject(existingDb.teacherAccount)
            ? existingDb.teacherAccount
            : createDefaultDb().teacherAccount;
          const existingPw = String(existingTeacher.password || '').trim();

          if (!isPlainObject(state.teacherAccount)) {
            state.teacherAccount = structuredClone(existingTeacher);
          } else {
            if (!state.teacherAccount.password && existingPw) {
              state.teacherAccount.password = existingPw;
            }
            if (!state.teacherAccount.email && existingTeacher.email) {
              state.teacherAccount.email = existingTeacher.email;
            }
            if (!state.teacherAccount.allowedEmails && Array.isArray(existingTeacher.allowedEmails)) {
              state.teacherAccount.allowedEmails = structuredClone(existingTeacher.allowedEmails);
            }
            if (isPlainObject(existingTeacher.courseProgress) || isPlainObject(state.teacherAccount.courseProgress)) {
              state.teacherAccount.courseProgress = mergeCourseProgress(
                existingTeacher.courseProgress,
                state.teacherAccount.courseProgress
              );
            }
          }

          const existingStuPasswords = new Map();
          const existingStuClaims = new Map();
          const existingStuProgress = new Map();
          const existingStuMeta = new Map();
          const existingStudentCodes = new Set();
          for (const s of Array.isArray(existingDb.students) ? existingDb.students : []) {
            if (!isPlainObject(s)) continue;
            const k = String(s.code || '').trim().toUpperCase();
            if (!k) continue;
            existingStudentCodes.add(k);
            if (s.password) existingStuPasswords.set(k, s.password);
            if (s.claimedBy) existingStuClaims.set(k, structuredClone(s.claimedBy));
            if (isPlainObject(s.courseProgress)) {
              existingStuProgress.set(k, structuredClone(s.courseProgress));
            }
            existingStuMeta.set(k, {
              status: s.status || '',
              lastLoginAt: s.lastLoginAt || '',
              email: s.email || '',
            });
          }

          const survivingCodes = new Set();
          const activeStudentEmails = new Set();
          for (const s of Array.isArray(state.students) ? state.students : []) {
            if (!isPlainObject(s)) continue;
            const k = String(s.code || '').trim().toUpperCase();
            if (k) survivingCodes.add(k);
            if (!s.password && existingStuPasswords.has(k)) {
              s.password = existingStuPasswords.get(k);
            }
            if (!s.claimedBy && existingStuClaims.has(k)) s.claimedBy = existingStuClaims.get(k);
            const meta = existingStuMeta.get(k);
            if (meta) {
              if (!s.status && meta.status) s.status = meta.status;
              if (!s.lastLoginAt && meta.lastLoginAt) s.lastLoginAt = meta.lastLoginAt;
              if (!hasOwn(s, 'email') && meta.email) s.email = meta.email;
            }
            if (existingStuProgress.has(k) || isPlainObject(s.courseProgress)) {
              s.courseProgress = mergeCourseProgress(existingStuProgress.get(k), s.courseProgress);
            }
            const stuEmail = String(s.email || s.claimedBy?.socialId || '').trim().toLowerCase();
            if (stuEmail && String(s.status || '').trim().toLowerCase() !== 'pending') {
              activeStudentEmails.add(stuEmail);
            }
          }

          // Preserve concurrent student submissions, reminders, joinRequests & classJoinCodes
          state.submissions = mergeArrayById(existingDb.submissions, state.submissions);
          const mergedReminders = mergeArrayById(existingDb.courseReminders, state.courseReminders);
          state.courseReminders =
            mergedReminders.length > 1000 ? mergedReminders.slice(-1000) : mergedReminders;
          const mergedExamReminders = mergeArrayById(existingDb.examReminders, state.examReminders);
          state.examReminders = capLatestExamReminders(mergedExamReminders, MAX_EXAM_REMINDERS);

          const existingJoinReqs = Array.isArray(existingDb.joinRequests) ? existingDb.joinRequests : [];
          state.joinRequests = existingJoinReqs
            .filter((r) => {
              if (!isPlainObject(r)) return false;
              const em = String(r.email || '').trim().toLowerCase();
              return !em || !activeStudentEmails.has(em);
            })
            .map((r) => structuredClone(r));

          const mergedJoinCodes = {};
          if (isPlainObject(state.classJoinCodes)) {
            for (const [k, v] of Object.entries(state.classJoinCodes)) {
              if (!k || FORBIDDEN_KEYS.has(k) || !isPlainObject(v)) continue;
              mergedJoinCodes[k] = structuredClone(v);
            }
          }
          if (isPlainObject(existingDb.classJoinCodes)) {
            for (const [k, v] of Object.entries(existingDb.classJoinCodes)) {
              if (!k || FORBIDDEN_KEYS.has(k) || !isPlainObject(v)) continue;
              mergedJoinCodes[k] = structuredClone(v);
            }
          }
          state.classJoinCodes = mergedJoinCodes;

          const mergedLoginReminders = mergeArrayById(existingDb.loginReminders, state.loginReminders);
          state.loginReminders =
            mergedLoginReminders.length > MAX_LOGIN_REMINDERS
              ? mergedLoginReminders.slice(-MAX_LOGIN_REMINDERS)
              : mergedLoginReminders;

          if (!hasOwn(rawState, 'publicHtmlItems') || !Array.isArray(state.publicHtmlItems)) {
            state.publicHtmlItems = Array.isArray(existingDb.publicHtmlItems)
              ? structuredClone(existingDb.publicHtmlItems)
              : [];
          }
          const incomingCategories =
            hasOwn(rawState, 'publicHtmlCategories') && Array.isArray(state.publicHtmlCategories)
              ? normalizePublicHtmlCategories(state.publicHtmlCategories)
              : [];
          state.publicHtmlCategories =
            incomingCategories.length > 0
              ? incomingCategories
              : ensurePublicHtmlCategories(existingDb.publicHtmlCategories);

          if (!hasOwn(rawState, 'collectionItems') || !Array.isArray(state.collectionItems)) {
            state.collectionItems = Array.isArray(existingDb.collectionItems)
              ? structuredClone(existingDb.collectionItems)
              : [];
          }
          const incomingColCategories =
            hasOwn(rawState, 'collectionCategories') && Array.isArray(state.collectionCategories)
              ? normalizeCollectionCategories(state.collectionCategories)
              : [];
          state.collectionCategories =
            incomingColCategories.length > 0
              ? incomingColCategories
              : ensureCollectionCategories(existingDb.collectionCategories);

          if (!hasOwn(rawState, 'publicDocItems') || !Array.isArray(state.publicDocItems)) {
            state.publicDocItems = Array.isArray(existingDb.publicDocItems)
              ? structuredClone(existingDb.publicDocItems)
              : [];
          }
          const incomingDocCategories =
            hasOwn(rawState, 'publicDocCategories') && Array.isArray(state.publicDocCategories)
              ? normalizePublicDocCategories(state.publicDocCategories)
              : [];
          state.publicDocCategories =
            incomingDocCategories.length > 0
              ? incomingDocCategories
              : ensurePublicDocCategories(existingDb.publicDocCategories);

          // Time-shortening guard on exams that already have >= 1 student submission
          const teacherCodeUpper = String(existingTeacher.code || 'COMAI').trim().toUpperCase();
          const examsWithStudentSubs = new Set();
          for (const sub of Array.isArray(existingDb.submissions) ? existingDb.submissions : []) {
            if (!isPlainObject(sub)) continue;
            const exId = String(sub.examId || '').trim();
            const sc = String(sub.studentCode || '').trim().toUpperCase();
            if (exId && sc !== teacherCodeUpper) {
              examsWithStudentSubs.add(exId);
            }
          }
          const existingExamsById = new Map();
          for (const ex of Array.isArray(existingDb.exams) ? existingDb.exams : []) {
            if (isPlainObject(ex) && ex.id) {
              existingExamsById.set(String(ex.id).trim(), ex);
            }
          }
          if (Array.isArray(state.exams)) {
            for (const ex of state.exams) {
              if (!isPlainObject(ex) || !ex.id) continue;
              const exId = String(ex.id).trim();
              if (!examsWithStudentSubs.has(exId) || !existingExamsById.has(exId)) continue;
              const prevEx = existingExamsById.get(exId);
              const prevDur = Number(prevEx.durationMinutes);
              const nextDur = Number(ex.durationMinutes);
              if (Number.isFinite(prevDur) && prevDur > 0 && (!Number.isFinite(nextDur) || nextDur < prevDur)) {
                ex.durationMinutes = prevEx.durationMinutes;
              }
              const prevCloseMs = parseDateTimeVNMs(prevEx.closeAt, 'end');
              const nextCloseMs = parseDateTimeVNMs(ex.closeAt, 'end');
              if (prevCloseMs !== null && nextCloseMs !== null && nextCloseMs < prevCloseMs) {
                ex.closeAt = prevEx.closeAt;
              }
            }
          }

          delete state.classLeaderboard;
          delete state.examLeaderboards;
          delete state.examAttemptCounts;

          const deletedStudentCodes = [];
          for (const code of existingStudentCodes) {
            if (!survivingCodes.has(code)) deletedStudentCodes.push(code);
          }

          return { replaceDb: state, deletedStudentCodes };
        },
        res
      );
      if (cas.aborted) return cas.response;

      for (const delCode of cas.result.deletedStudentCodes || []) {
        await revokeUserSessions(env, 'student', delCode);
      }
      return res.json(200, { ok: true });
    } catch {
      return res.json(500, { ok: false, error: 'Lỗi máy chủ nội bộ. Vui lòng thử lại sau.' });
    }
  }

  if (path === '/api/upload') {
    const sessObj = await getSession(env, request);
    if (!sessObj) {
      return res.json(401, { ok: false, error: 'Unauthorized' });
    }
    if (sessObj.user.role !== 'teacher') {
      return res.json(403, { ok: false, error: 'Forbidden' });
    }

    const contentType = request.headers.get('Content-Type') || '';
    let storedName = '';
    try {
      let origName = 'document.bin';
      let b64 = '';
      let byteLength = 0;

      if (contentType.includes('application/json')) {
        const parsed = await readJsonObject(request);
        if (!parsed.ok) {
          return res.json(400, { ok: false, error: 'Invalid JSON payload' });
        }
        const payload = parsed.payload;
        origName = String(payload.filename || 'document.bin').trim();
        let raw = payload.dataUrl || payload.base64 || '';
        if (typeof raw !== 'string') {
          return res.json(400, { ok: false, error: 'Invalid file payload' });
        }
        if (raw.startsWith('data:') && raw.includes(',')) {
          raw = raw.slice(raw.indexOf(',') + 1);
        }
        const checked = validateAndPadBase64(raw);
        if (!checked.ok) {
          return res.json(400, { ok: false, error: 'Invalid base64 payload' });
        }
        if (!checked.b64 || checked.byteLength === 0) {
          return res.json(400, { ok: false, error: 'Empty file data' });
        }
        b64 = checked.b64;
        byteLength = checked.byteLength;
      } else if (contentType.includes('multipart/form-data')) {
        let formData;
        try {
          formData = await request.formData();
        } catch {
          return res.json(400, { ok: false, error: 'Invalid multipart form data' });
        }
        let uploadedFile = null;
        for (const val of formData.values()) {
          if (val && typeof val === 'object' && typeof val.arrayBuffer === 'function') {
            uploadedFile = val;
            break;
          }
        }
        if (!uploadedFile) {
          return res.json(400, { ok: false, error: 'No file part found' });
        }
        if (typeof uploadedFile.size === 'number' && uploadedFile.size > MAX_UPLOAD_BYTES) {
          return res.json(413, { ok: false, error: 'File too large (max 15 MB)' });
        }
        origName = uploadedFile.name || 'upload.bin';
        const buf = await uploadedFile.arrayBuffer();
        byteLength = buf.byteLength;
        if (byteLength === 0) {
          return res.json(400, { ok: false, error: 'Empty file data' });
        }
        if (byteLength > MAX_UPLOAD_BYTES) {
          return res.json(413, { ok: false, error: 'File too large (max 15 MB)' });
        }
        b64 = arrayBufferToBase64(buf);
      } else {
        return res.json(400, { ok: false, error: 'Unsupported Content-Type' });
      }

      if (byteLength > MAX_UPLOAD_BYTES) {
        return res.json(413, { ok: false, error: 'File too large (max 15 MB)' });
      }
      if (!isAllowedUploadExtension(origName)) {
        return res.json(400, { ok: false, error: 'Định dạng tệp không được hỗ trợ tải lên.' });
      }

      const safeName = sanitizeFilename(origName);
      const now = Date.now();
      storedName = `${now}_${randomHex(4)}_${safeName}`;
      const resolvedType = guessContentType(origName);

      await writeUploadToD1(env, storedName, resolvedType, b64, byteLength, now);

      return res.json(200, {
        ok: true,
        url: `/uploads/${storedName}`,
        filename: origName,
        storedName,
        size: byteLength,
      });
    } catch {
      if (storedName) {
        try {
          await deleteUploadFromD1(env, storedName);
        } catch {}
      }
      return res.json(500, { ok: false, error: 'Lỗi máy chủ khi tải tệp lên. Vui lòng thử lại.' });
    }
  }

  if (path === '/api/html-apps/upload-batch') {
    const sessObj = await getSession(env, request);
    if (!sessObj) {
      return res.json(401, { ok: false, error: 'Unauthorized' });
    }
    if (sessObj.user.role !== 'teacher') {
      return res.json(403, { ok: false, error: 'Forbidden' });
    }

    const parsed = await readJsonObject(request);
    if (!parsed.ok) {
      return res.json(400, { ok: false, error: 'Dữ liệu JSON không hợp lệ.' });
    }
    const payload = parsed.payload;

    const appKey = payload.appKey;
    if (!isValidAppKey(appKey)) {
      return res.json(400, { ok: false, error: 'appKey không hợp lệ.' });
    }

    const files = payload.files;
    if (!Array.isArray(files) || files.length < 1 || files.length > 25) {
      return res.json(400, { ok: false, error: 'Danh sách files phải có từ 1 đến 25 mục.' });
    }

    const preparedMap = new Map();
    let totalBatchBytes = 0;
    for (const item of files) {
      if (!isPlainObject(item)) {
        return res.json(400, { ok: false, error: 'Mục file không hợp lệ.' });
      }
      const relPath = normalizeBundlePath(item.path);
      if (!relPath) {
        return res.json(400, { ok: false, error: 'Đường dẫn file trong gói không hợp lệ.' });
      }
      if (isBlockedAppExtension(relPath)) {
        return res.json(400, { ok: false, error: 'Loại file không được phép trong gói ứng dụng' });
      }
      if (typeof item.base64 !== 'string') {
        return res.json(400, { ok: false, error: 'Thiếu dữ liệu base64.' });
      }

      const stripped = item.base64.trimStart().replace(/^data:[^,]*;base64,/i, '');
      const checked = validateAndPadBase64(stripped);
      if (!checked.ok) {
        return res.json(400, { ok: false, error: 'Dữ liệu base64 không hợp lệ.' });
      }
      if (checked.byteLength > MAX_APP_FILE_BYTES) {
        return res.json(413, { ok: false, error: 'File vượt quá giới hạn 10 MB.' });
      }
      totalBatchBytes += checked.byteLength;
      if (totalBatchBytes > MAX_APP_BATCH_BYTES) {
        return res.json(413, { ok: false, error: 'Tổng dung lượng gói tải lên vượt quá giới hạn 20 MB.' });
      }

      const resolvedType = guessContentType(relPath);
      preparedMap.set(relPath, {
        storedName: `app/${appKey}/${relPath}`,
        resolvedType,
        cleanB64: checked.b64,
        byteLength: checked.byteLength,
      });
    }

    const now = Date.now();
    const isReset = payload.reset === true;
    const appPrefix = `app/${appKey}/`;
    const appUpper = prefixUpperBound(appPrefix);

    try {
      if (isS3Configured(env)) {
        if (isReset) {
          await s3DeletePrefix(env, appPrefix);
          await env.DB.prepare(
            'DELETE FROM uploads WHERE name >= ? AND name < ? AND substr(name, 1, ?) = ?'
          )
            .bind(appPrefix, appUpper, appPrefix.length, appPrefix)
            .run();
        }
        const entries = Array.from(preparedMap.values());
        for (let i = 0; i < entries.length; i += 6) {
          await Promise.all(
            entries.slice(i, i + 6).map(async (entry) => {
              const rawBytes = base64ToBytes(entry.cleanB64);
              await s3PutObject(env, entry.storedName, rawBytes, entry.resolvedType);
            })
          );
        }
        if (!isReset) {
          const ops = [];
          for (const entry of entries) {
            const chunkPrefix = `${entry.storedName}#chunk_`;
            const chunkUpper = prefixUpperBound(chunkPrefix);
            ops.push({
              stmt: env.DB.prepare(
                'DELETE FROM uploads WHERE name = ? OR (name >= ? AND name < ? AND substr(name, 1, ?) = ?)'
              ).bind(entry.storedName, chunkPrefix, chunkUpper, chunkPrefix.length, chunkPrefix),
              estChars: 128,
            });
          }
          await flushByteBudgetedBatch(env, ops);
        }
        return res.json(200, {
          ok: true,
          appKey,
          savedCount: preparedMap.size,
          baseUrl: `/html-apps/${appKey}/`,
        });
      }

      if (isReset) {
        await env.DB.prepare(
          'DELETE FROM uploads WHERE name >= ? AND name < ? AND substr(name, 1, ?) = ?'
        )
          .bind(appPrefix, appUpper, appPrefix.length, appPrefix)
          .run();
      }

      const ops = [];
      for (const entry of preparedMap.values()) {
        const { storedName, resolvedType, cleanB64, byteLength } = entry;
        if (!isReset) {
          const chunkPrefix = `${storedName}#chunk_`;
          const chunkUpper = prefixUpperBound(chunkPrefix);
          ops.push({
            stmt: env.DB.prepare(
              'DELETE FROM uploads WHERE name = ? OR (name >= ? AND name < ? AND substr(name, 1, ?) = ?)'
            ).bind(storedName, chunkPrefix, chunkUpper, chunkPrefix.length, chunkPrefix),
            estChars: 128,
          });
        }

        const { b64: storageB64, isGzip } = await maybeCompressBase64ForD1(resolvedType, cleanB64, byteLength);
        appendUploadInsertOps(env, ops, storedName, resolvedType, storageB64, isGzip, byteLength, now);
      }

      await flushByteBudgetedBatch(env, ops);

      return res.json(200, {
        ok: true,
        appKey,
        savedCount: preparedMap.size,
        baseUrl: `/html-apps/${appKey}/`,
      });
    } catch {
      return res.json(500, { ok: false, error: 'Lỗi máy chủ khi lưu gói ứng dụng.' });
    }
  }

  if (path === '/api/public-html/save') {
    const sessObj = await getSession(env, request);
    if (!sessObj) {
      return res.json(401, { ok: false, error: 'Unauthorized' });
    }
    if (sessObj.user.role !== 'teacher') {
      return res.json(403, { ok: false, error: 'Forbidden' });
    }

    const parsed = await readJsonObject(request);
    if (!parsed.ok) {
      return res.json(400, { ok: false, error: 'Dữ liệu JSON không hợp lệ.' });
    }
    const payload = parsed.payload;

    if (typeof payload.title !== 'string') {
      return res.json(400, { ok: false, error: 'Tiêu đề không được để trống.' });
    }
    const title = payload.title.trim().slice(0, 160);
    if (!title) {
      return res.json(400, { ok: false, error: 'Tiêu đề không được để trống.' });
    }

    const fileCheck = validatePublicHtmlFileAndAppKey(payload.file, payload.appKey);
    if (!fileCheck.ok) {
      return res.json(400, { ok: false, error: fileCheck.error });
    }

    const rawCategory = payload.category;
    const rawCategoryLabel = String(payload.categoryLabel || '').trim().slice(0, 60);
    const toneHint = normalizePublicHtmlCategory(rawCategory);
    const tone = normalizePublicHtmlTone(payload.tone, toneHint);
    const cover = normalizePublicHtmlCover(payload.cover, toneHint);
    const summary = String(payload.summary || '').trim().slice(0, 320);
    const tags = normalizePublicHtmlTags(payload.tags);
    const fileName = derivePublicHtmlFileName(payload.fileName, fileCheck.file);
    const fileSize = String(payload.fileSize || '').trim().slice(0, 40);
    const reqId = String(payload.id || '').trim();

    try {
      const cas = await mutateDbWithCas(
        env,
        (db) => {
          const categories = ensurePublicHtmlCategories(db.publicHtmlCategories);
          let category = normalizePublicHtmlCategoryId(rawCategory);
          if (!category) {
            const hasDoc = categories.some((c) => c.id === 'doc');
            category = hasDoc ? 'doc' : categories[0].id;
          }
          let foundCat = categories.find((c) => c.id === category);
          let categoryLabel = '';
          if (foundCat) {
            categoryLabel = foundCat.label;
          } else if (rawCategoryLabel) {
            categoryLabel = rawCategoryLabel;
            const labelLower = rawCategoryLabel.toLowerCase();
            if (!categories.some((c) => c.label.toLowerCase() === labelLower)) {
              categories.push({ id: category, label: rawCategoryLabel });
            }
          } else {
            categoryLabel = getDefaultPublicHtmlCategoryLabel(category);
          }
          db.publicHtmlCategories = categories;

          const items = Array.isArray(db.publicHtmlItems) ? db.publicHtmlItems : [];
          const existingIdx = reqId
            ? items.findIndex((it) => isPlainObject(it) && String(it.id || '').trim() === reqId)
            : -1;

          const nowMs = Date.now();
          let oldAppKey = '';
          let itemId = '';
          let createdAtMs = nowMs;
          let createdAt = '';

          if (existingIdx >= 0) {
            const existingItem = items[existingIdx];
            oldAppKey = extractItemAppKey(existingItem);
            itemId = String(existingItem.id || '').trim();
            const rawMs = existingItem.createdAtMs;
            createdAtMs =
              typeof rawMs === 'number' && Number.isFinite(rawMs) && rawMs > 0
                ? Math.trunc(rawMs)
                : nowMs;
            createdAt =
              String(existingItem.createdAt || '').trim() || formatPublicHtmlCreatedAtVN(createdAtMs);
          } else {
            itemId = `pub-html-${nowMs}-${randomHex(3)}`;
            createdAtMs = nowMs;
            createdAt = formatPublicHtmlCreatedAtVN(nowMs);
          }

          const hidden =
            typeof payload.hidden === 'boolean'
              ? payload.hidden
              : existingIdx >= 0
              ? Boolean(items[existingIdx].hidden)
              : false;

          const savedItem = {
            id: itemId,
            title,
            category,
            categoryLabel,
            status: 'live',
            tone,
            file: fileCheck.file,
            appKey: fileCheck.appKey,
            fileName,
            fileSize,
            cover,
            summary,
            tags,
            hidden,
            createdAt,
            createdAtMs,
          };

          const nextItems = items.slice();
          if (existingIdx >= 0) {
            nextItems[existingIdx] = savedItem;
          } else {
            nextItems.push(savedItem);
          }

          const sortedItems = sortPublicHtmlItemsDesc(nextItems);
          db.publicHtmlItems = sortedItems;

          const oldAppKeyToDelete =
            oldAppKey && oldAppKey !== fileCheck.appKey && !isAppKeyReferencedInDb(db, oldAppKey)
              ? oldAppKey
              : '';

          return { savedItem, sortedItems, categories, oldAppKeyToDelete };
        },
        res
      );
      if (cas.aborted) return cas.response;

      if (cas.result.oldAppKeyToDelete) {
        try {
          await deleteHtmlAppBundleFromD1(env, cas.result.oldAppKeyToDelete);
        } catch {}
      }

      return res.json(200, {
        ok: true,
        item: cas.result.savedItem,
        items: cas.result.sortedItems,
        categories: cas.result.categories,
      });
    } catch {
      return res.json(500, { ok: false, error: 'Lỗi máy chủ nội bộ. Vui lòng thử lại sau.' });
    }
  }

  if (path === '/api/public-html/categories/save') {
    const sessObj = await getSession(env, request);
    if (!sessObj) {
      return res.json(401, { ok: false, error: 'Unauthorized' });
    }
    if (sessObj.user.role !== 'teacher') {
      return res.json(403, { ok: false, error: 'Forbidden' });
    }

    const parsed = await readJsonObject(request);
    if (!parsed.ok) {
      return res.json(400, { ok: false, error: 'Dữ liệu JSON không hợp lệ.' });
    }
    const payload = parsed.payload;

    if (typeof payload.label !== 'string') {
      return res.json(400, { ok: false, error: 'Tên phân loại không được để trống.' });
    }
    const label = payload.label.trim().slice(0, 60);
    if (!label) {
      return res.json(400, { ok: false, error: 'Tên phân loại không được để trống.' });
    }

    const rawIdStr =
      payload.id !== undefined && payload.id !== null ? String(payload.id).trim() : '';
    const reqId = rawIdStr ? normalizePublicHtmlCategoryId(rawIdStr) : '';
    if (rawIdStr && !reqId) {
      return res.json(400, { ok: false, error: 'Mã phân loại không hợp lệ.' });
    }

    try {
      const cas = await mutateDbWithCas(
        env,
        (db) => {
          const categories = ensurePublicHtmlCategories(db.publicHtmlCategories);
          const items = Array.isArray(db.publicHtmlItems) ? db.publicHtmlItems : [];
          const labelLower = label.toLowerCase();

          let savedCategory = null;
          let nextItems = items.filter((it) => isPlainObject(it)).map((it) => ({ ...it }));

          if (reqId) {
            const existingIdx = categories.findIndex((c) => c.id === reqId);
            if (existingIdx < 0) {
              return {
                abortResponse: res.json(404, { ok: false, error: 'Không tìm thấy phân loại.' }),
              };
            }
            const dup = categories.some(
              (c, idx) => idx !== existingIdx && c.label.trim().toLowerCase() === labelLower
            );
            if (dup) {
              return {
                abortResponse: res.json(400, { ok: false, error: 'Tên phân loại đã tồn tại.' }),
              };
            }
            savedCategory = { id: reqId, label };
            categories[existingIdx] = savedCategory;
            for (const it of nextItems) {
              if (normalizePublicHtmlCategory(it.category) === reqId) {
                it.category = reqId;
                it.categoryLabel = label;
              }
            }
          } else {
            const dup = categories.some((c) => c.label.trim().toLowerCase() === labelLower);
            if (dup) {
              return {
                abortResponse: res.json(400, { ok: false, error: 'Tên phân loại đã tồn tại.' }),
              };
            }
            const usedIds = new Set(categories.map((c) => c.id));
            for (const it of nextItems) {
              const itemCat = normalizePublicHtmlCategoryId(it.category);
              if (itemCat) usedIds.add(itemCat);
            }
            const newId = generatePublicHtmlCategorySlug(label, usedIds);
            savedCategory = { id: newId, label };
            categories.push(savedCategory);
          }

          const sortedItems = sortPublicHtmlItemsDesc(nextItems);
          db.publicHtmlCategories = categories;
          db.publicHtmlItems = sortedItems;
          return { savedCategory, categories, sortedItems };
        },
        res
      );
      if (cas.aborted) return cas.response;

      return res.json(200, {
        ok: true,
        category: cas.result.savedCategory,
        categories: cas.result.categories,
        items: cas.result.sortedItems,
      });
    } catch {
      return res.json(500, { ok: false, error: 'Lỗi máy chủ nội bộ. Vui lòng thử lại sau.' });
    }
  }

  if (path === '/api/public-html/categories/delete') {
    const sessObj = await getSession(env, request);
    if (!sessObj) {
      return res.json(401, { ok: false, error: 'Unauthorized' });
    }
    if (sessObj.user.role !== 'teacher') {
      return res.json(403, { ok: false, error: 'Forbidden' });
    }

    const parsed = await readJsonObject(request);
    if (!parsed.ok) {
      return res.json(400, { ok: false, error: 'Dữ liệu JSON không hợp lệ.' });
    }
    const targetId = normalizePublicHtmlCategoryId(parsed.payload.id);
    if (!targetId) {
      return res.json(400, { ok: false, error: 'Thiếu mã phân loại (id).' });
    }

    try {
      const cas = await mutateDbWithCas(
        env,
        (db) => {
          const categories = ensurePublicHtmlCategories(db.publicHtmlCategories);
          const targetIdx = categories.findIndex((c) => c.id === targetId);
          if (targetIdx < 0) {
            return {
              abortResponse: res.json(404, { ok: false, error: 'Không tìm thấy phân loại.' }),
            };
          }
          if (categories.length <= 1) {
            return {
              abortResponse: res.json(400, {
                ok: false,
                error: 'Cần giữ lại ít nhất 1 mục phân loại.',
              }),
            };
          }

          const remainingCategories = categories.filter((c) => c.id !== targetId);
          const fallbackCategory = remainingCategories[0];
          const items = Array.isArray(db.publicHtmlItems) ? db.publicHtmlItems : [];
          const nextItems = items
            .filter((it) => isPlainObject(it))
            .map((it) => {
              const copyIt = { ...it };
              if (normalizePublicHtmlCategory(copyIt.category) === targetId) {
                copyIt.category = fallbackCategory.id;
                copyIt.categoryLabel = fallbackCategory.label;
              }
              return copyIt;
            });

          const sortedItems = sortPublicHtmlItemsDesc(nextItems);
          db.publicHtmlCategories = remainingCategories;
          db.publicHtmlItems = sortedItems;
          return { remainingCategories, sortedItems };
        },
        res
      );
      if (cas.aborted) return cas.response;

      return res.json(200, {
        ok: true,
        categories: cas.result.remainingCategories,
        items: cas.result.sortedItems,
      });
    } catch {
      return res.json(500, { ok: false, error: 'Lỗi máy chủ nội bộ. Vui lòng thử lại sau.' });
    }
  }

  if (path === '/api/public-html/delete') {
    const sessObj = await getSession(env, request);
    if (!sessObj) {
      return res.json(401, { ok: false, error: 'Unauthorized' });
    }
    if (sessObj.user.role !== 'teacher') {
      return res.json(403, { ok: false, error: 'Forbidden' });
    }

    const parsed = await readJsonObject(request);
    if (!parsed.ok) {
      return res.json(400, { ok: false, error: 'Dữ liệu JSON không hợp lệ.' });
    }

    const targetId = String(parsed.payload.id || '').trim();
    if (!targetId) {
      return res.json(400, { ok: false, error: 'Thiếu mã mục HTML (id).' });
    }

    try {
      const cas = await mutateDbWithCas(
        env,
        (db) => {
          const items = Array.isArray(db.publicHtmlItems) ? db.publicHtmlItems : [];
          let targetItem = null;
          const nextItems = [];
          for (const it of items) {
            if (!targetItem && isPlainObject(it) && String(it.id || '').trim() === targetId) {
              targetItem = it;
              continue;
            }
            if (isPlainObject(it)) {
              nextItems.push(it);
            }
          }

          if (!targetItem) {
            return {
              abortResponse: res.json(404, { ok: false, error: 'Không tìm thấy mục HTML.' }),
            };
          }

          const oldAppKey = extractItemAppKey(targetItem);
          const sortedItems = sortPublicHtmlItemsDesc(nextItems);
          db.publicHtmlItems = sortedItems;

          const oldAppKeyToDelete =
            oldAppKey && !isAppKeyReferencedInDb(db, oldAppKey) ? oldAppKey : '';

          return { sortedItems, oldAppKeyToDelete };
        },
        res
      );
      if (cas.aborted) return cas.response;

      if (cas.result.oldAppKeyToDelete) {
        try {
          await deleteHtmlAppBundleFromD1(env, cas.result.oldAppKeyToDelete);
        } catch {}
      }

      return res.json(200, {
        ok: true,
        deletedId: targetId,
        items: cas.result.sortedItems,
      });
    } catch {
      return res.json(500, { ok: false, error: 'Lỗi máy chủ nội bộ. Vui lòng thử lại sau.' });
    }
  }

  if (path === '/api/html-apps/delete') {
    const sessObj = await getSession(env, request);
    if (!sessObj) {
      return res.json(401, { ok: false, error: 'Unauthorized' });
    }
    if (sessObj.user.role !== 'teacher') {
      return res.json(403, { ok: false, error: 'Forbidden' });
    }

    const parsed = await readJsonObject(request);
    if (!parsed.ok) {
      return res.json(400, { ok: false, error: 'Dữ liệu JSON không hợp lệ.' });
    }

    const appKey = parsed.payload.appKey;
    if (!isValidAppKey(appKey)) {
      return res.json(400, { ok: false, error: 'appKey không hợp lệ.' });
    }

    try {
      await deleteHtmlAppBundleFromD1(env, appKey);
      return res.json(200, { ok: true });
    } catch {
      return res.json(500, { ok: false, error: 'Lỗi máy chủ khi xóa gói ứng dụng.' });
    }
  }

  if (path === '/api/collections/save') {
    const sessObj = await getSession(env, request);
    if (!sessObj) return res.json(401, { ok: false, error: 'Unauthorized' });
    if (sessObj.user.role !== 'teacher') return res.json(403, { ok: false, error: 'Forbidden' });

    const parsed = await readJsonObject(request);
    if (!parsed.ok) return res.json(400, { ok: false, error: 'Dữ liệu JSON không hợp lệ.' });
    const payload = parsed.payload;

    const title = typeof payload.title === 'string' ? payload.title.trim().slice(0, 160) : '';
    if (!title) {
      return res.json(400, { ok: false, error: 'Vui lòng nhập tên món đồ sưu tập.' });
    }
    const images = normalizeCollectionImagesList(payload.images, payload.cover);
    if (images.length === 0) {
      return res.json(400, { ok: false, error: 'Vui lòng tải ít nhất 1 ảnh cho món đồ sưu tập.' });
    }
    const origin = String(payload.origin || '').trim().slice(0, 120);
    const era = String(payload.era || '').trim().slice(0, 80);
    const material = String(payload.material || '').trim().slice(0, 160);
    const summary = String(payload.summary || '').trim().slice(0, 320);
    const story = String(payload.story || '').trim().slice(0, 8000);
    const featured = Boolean(payload.featured);
    const rawCat = payload.category;
    const rawCatLabel = String(payload.categoryLabel || '').trim().slice(0, 60);
    const reqId = String(payload.id || '').trim();

    try {
      const cas = await mutateDbWithCas(
        env,
        (db) => {
          const categories = ensureCollectionCategories(db.collectionCategories);
          let catId = normalizeCollectionCategoryId(rawCat) || categories[0].id;
          let foundCat = categories.find((c) => c.id === catId);
          let catLabel = '';
          if (foundCat) {
            catLabel = foundCat.label;
          } else if (rawCatLabel) {
            catLabel = rawCatLabel;
            if (!categories.some((c) => c.label.toLowerCase() === rawCatLabel.toLowerCase())) {
              categories.push({ id: catId, label: rawCatLabel });
            }
          } else {
            catId = categories[0].id;
            catLabel = categories[0].label;
          }

          const items = Array.isArray(db.collectionItems)
            ? db.collectionItems.filter((it) => isPlainObject(it)).map((it) => ({ ...it }))
            : [];
          const existingIdx = reqId ? items.findIndex((it) => String(it.id || '').trim() === reqId) : -1;
          const nowMs = Date.now();
          let itemId = `col-${nowMs}-${randomHex(3)}`;
          let createdAtMs = nowMs;
          let createdAt = formatPublicHtmlCreatedAtVN(nowMs);
          if (existingIdx >= 0) {
            itemId = String(items[existingIdx].id || itemId).trim();
            const rawMs = Number(items[existingIdx].createdAtMs);
            createdAtMs = Number.isFinite(rawMs) && rawMs > 0 ? Math.trunc(rawMs) : nowMs;
            createdAt = String(items[existingIdx].createdAt || '').trim() || formatPublicHtmlCreatedAtVN(createdAtMs);
          }

          const savedItem = {
            id: itemId,
            title,
            category: catId,
            categoryLabel: catLabel,
            origin,
            era,
            material,
            summary,
            story,
            images,
            cover: images[0],
            featured,
            createdAt,
            createdAtMs,
            updatedAtMs: nowMs,
          };
          if (existingIdx >= 0) {
            items[existingIdx] = savedItem;
          } else {
            items.unshift(savedItem);
          }
          const sortedItems = sortCollectionItemsDesc(items);
          db.collectionCategories = categories;
          db.collectionItems = sortedItems;
          return {
            savedItem,
            categories: buildCollectionCategoriesWithCounts(categories, sortedItems),
            items: sortedItems,
          };
        },
        res
      );
      if (cas.aborted) return cas.response;
      return res.json(200, {
        ok: true,
        item: cas.result.savedItem,
        categories: cas.result.categories,
        items: cas.result.items,
      });
    } catch {
      return res.json(500, { ok: false, error: 'Lỗi máy chủ khi lưu bộ sưu tập.' });
    }
  }

  if (path === '/api/collections/delete') {
    const sessObj = await getSession(env, request);
    if (!sessObj) return res.json(401, { ok: false, error: 'Unauthorized' });
    if (sessObj.user.role !== 'teacher') return res.json(403, { ok: false, error: 'Forbidden' });

    const parsed = await readJsonObject(request);
    if (!parsed.ok) return res.json(400, { ok: false, error: 'Dữ liệu JSON không hợp lệ.' });
    const targetId = String(parsed.payload.id || '').trim();
    if (!targetId) return res.json(400, { ok: false, error: 'Thiếu mã mục sưu tập (id).' });

    try {
      const cas = await mutateDbWithCas(
        env,
        (db) => {
          const categories = ensureCollectionCategories(db.collectionCategories);
          const items = Array.isArray(db.collectionItems) ? db.collectionItems : [];
          let found = false;
          const nextItems = [];
          for (const it of items) {
            if (!found && isPlainObject(it) && String(it.id || '').trim() === targetId) {
              found = true;
              continue;
            }
            if (isPlainObject(it)) nextItems.push({ ...it });
          }
          if (!found) {
            return { abortResponse: res.json(404, { ok: false, error: 'Không tìm thấy mục sưu tập.' }) };
          }
          const sortedItems = sortCollectionItemsDesc(nextItems);
          db.collectionCategories = categories;
          db.collectionItems = sortedItems;
          return {
            categories: buildCollectionCategoriesWithCounts(categories, sortedItems),
            items: sortedItems,
          };
        },
        res
      );
      if (cas.aborted) return cas.response;
      try {
        await ensurePublicItemReactionsTable(env);
        await env.DB.prepare('DELETE FROM public_item_reactions WHERE item_id = ?').bind(targetId).run();
      } catch {}
      return res.json(200, {
        ok: true,
        deletedId: targetId,
        categories: cas.result.categories,
        items: cas.result.items,
      });
    } catch {
      return res.json(500, { ok: false, error: 'Lỗi máy chủ khi xóa mục sưu tập.' });
    }
  }

  if (path === '/api/collections/categories/save') {
    const sessObj = await getSession(env, request);
    if (!sessObj) return res.json(401, { ok: false, error: 'Unauthorized' });
    if (sessObj.user.role !== 'teacher') return res.json(403, { ok: false, error: 'Forbidden' });

    const parsed = await readJsonObject(request);
    if (!parsed.ok) return res.json(400, { ok: false, error: 'Dữ liệu JSON không hợp lệ.' });
    const payload = parsed.payload;

    const label = typeof payload.label === 'string' ? payload.label.trim().slice(0, 60) : '';
    if (!label) return res.json(400, { ok: false, error: 'Tên chủ đề sưu tập không được để trống.' });
    const rawIdStr = payload.id !== undefined && payload.id !== null ? String(payload.id).trim() : '';
    const reqId = rawIdStr ? normalizeCollectionCategoryId(rawIdStr) : '';
    if (rawIdStr && !reqId) return res.json(400, { ok: false, error: 'Mã chủ đề không hợp lệ.' });

    try {
      const cas = await mutateDbWithCas(
        env,
        (db) => {
          const categories = ensureCollectionCategories(db.collectionCategories);
          const items = Array.isArray(db.collectionItems)
            ? db.collectionItems.filter((it) => isPlainObject(it)).map((it) => ({ ...it }))
            : [];
          const labelLower = label.toLowerCase();
          let savedCategory = null;

          if (reqId) {
            const idx = categories.findIndex((c) => c.id === reqId);
            if (idx < 0) return { abortResponse: res.json(404, { ok: false, error: 'Không tìm thấy chủ đề.' }) };
            if (categories.some((c, i) => i !== idx && c.label.trim().toLowerCase() === labelLower)) {
              return { abortResponse: res.json(400, { ok: false, error: 'Tên chủ đề đã tồn tại.' }) };
            }
            savedCategory = { id: reqId, label };
            categories[idx] = savedCategory;
            for (const it of items) {
              if (normalizeCollectionCategoryId(it.category) === reqId) {
                it.category = reqId;
                it.categoryLabel = label;
              }
            }
          } else {
            if (categories.some((c) => c.label.trim().toLowerCase() === labelLower)) {
              return { abortResponse: res.json(400, { ok: false, error: 'Tên chủ đề đã tồn tại.' }) };
            }
            const usedIds = new Set(categories.map((c) => c.id));
            for (const it of items) {
              const cid = normalizeCollectionCategoryId(it.category);
              if (cid) usedIds.add(cid);
            }
            savedCategory = { id: generateCollectionCategorySlug(label, usedIds), label };
            categories.push(savedCategory);
          }

          const sortedItems = sortCollectionItemsDesc(items);
          db.collectionCategories = categories;
          db.collectionItems = sortedItems;
          return {
            savedCategory,
            categories: buildCollectionCategoriesWithCounts(categories, sortedItems),
            items: sortedItems,
          };
        },
        res
      );
      if (cas.aborted) return cas.response;
      return res.json(200, {
        ok: true,
        category: cas.result.savedCategory,
        categories: cas.result.categories,
        items: cas.result.items,
      });
    } catch {
      return res.json(500, { ok: false, error: 'Lỗi máy chủ khi lưu chủ đề.' });
    }
  }

  if (path === '/api/collections/categories/delete') {
    const sessObj = await getSession(env, request);
    if (!sessObj) return res.json(401, { ok: false, error: 'Unauthorized' });
    if (sessObj.user.role !== 'teacher') return res.json(403, { ok: false, error: 'Forbidden' });

    const parsed = await readJsonObject(request);
    if (!parsed.ok) return res.json(400, { ok: false, error: 'Dữ liệu JSON không hợp lệ.' });
    const targetId = normalizeCollectionCategoryId(parsed.payload.id);
    if (!targetId) return res.json(400, { ok: false, error: 'Thiếu mã chủ đề (id).' });

    try {
      const cas = await mutateDbWithCas(
        env,
        (db) => {
          const categories = ensureCollectionCategories(db.collectionCategories);
          if (!categories.some((c) => c.id === targetId)) {
            return { abortResponse: res.json(404, { ok: false, error: 'Không tìm thấy chủ đề.' }) };
          }
          if (categories.length <= 1) {
            return { abortResponse: res.json(400, { ok: false, error: 'Cần giữ lại ít nhất 1 chủ đề sưu tập.' }) };
          }
          const remaining = categories.filter((c) => c.id !== targetId);
          const fallbackCat = remaining[0];
          const items = Array.isArray(db.collectionItems)
            ? db.collectionItems.filter((it) => isPlainObject(it)).map((it) => {
                const copy = { ...it };
                if (normalizeCollectionCategoryId(copy.category) === targetId) {
                  copy.category = fallbackCat.id;
                  copy.categoryLabel = fallbackCat.label;
                }
                return copy;
              })
            : [];
          const sortedItems = sortCollectionItemsDesc(items);
          db.collectionCategories = remaining;
          db.collectionItems = sortedItems;
          return {
            fallbackId: fallbackCat.id,
            categories: buildCollectionCategoriesWithCounts(remaining, sortedItems),
            items: sortedItems,
          };
        },
        res
      );
      if (cas.aborted) return cas.response;
      return res.json(200, {
        ok: true,
        deletedId: targetId,
        fallbackId: cas.result.fallbackId,
        categories: cas.result.categories,
        items: cas.result.items,
      });
    } catch {
      return res.json(500, { ok: false, error: 'Lỗi máy chủ khi xóa chủ đề.' });
    }
  }

  if (path === '/api/public-docs/save') {
    const sessObj = await getSession(env, request);
    if (!sessObj) return res.json(401, { ok: false, error: 'Unauthorized' });
    if (sessObj.user.role !== 'teacher') return res.json(403, { ok: false, error: 'Forbidden' });

    const parsed = await readJsonObject(request);
    if (!parsed.ok) return res.json(400, { ok: false, error: 'Dữ liệu JSON không hợp lệ.' });
    const payload = parsed.payload;

    const title = typeof payload.title === 'string' ? payload.title.trim().slice(0, 160) : '';
    if (!title) return res.json(400, { ok: false, error: 'Vui lòng nhập tên tài liệu.' });
    const fileUrl = normalizePublicDocUrl(payload.fileUrl);
    if (!fileUrl) {
      return res.json(400, {
        ok: false,
        error: 'Vui lòng tải file PDF, Word (.doc/.docx) hoặc hình ảnh hợp lệ lên.',
      });
    }
    const fileName =
      String(payload.fileName || '').trim().slice(0, 160) || fileUrl.split('/').pop() || 'tai-lieu';
    const fileSize = String(payload.fileSize || '').trim().slice(0, 40);
    const kind = detectPublicDocFileKind(fileUrl, fileName);
    const summary = String(payload.summary || '').trim().slice(0, 320);
    const rawCat = payload.category;
    const rawCatLabel = String(payload.categoryLabel || '').trim().slice(0, 60);
    const reqId = String(payload.id || '').trim();

    try {
      const cas = await mutateDbWithCas(
        env,
        (db) => {
          const categories = ensurePublicDocCategories(db.publicDocCategories);
          let catId = normalizeCollectionCategoryId(rawCat) || categories[0].id;
          const foundCat = categories.find((c) => c.id === catId);
          let catLabel = '';
          if (foundCat) {
            catLabel = foundCat.label;
          } else if (rawCatLabel) {
            catLabel = rawCatLabel;
            if (!categories.some((c) => c.label.toLowerCase() === rawCatLabel.toLowerCase())) {
              categories.push({ id: catId, label: rawCatLabel });
            }
          } else {
            catId = categories[0].id;
            catLabel = categories[0].label;
          }

          const items = Array.isArray(db.publicDocItems)
            ? db.publicDocItems.filter((it) => isPlainObject(it)).map((it) => ({ ...it }))
            : [];
          const existingIdx = reqId ? items.findIndex((it) => String(it.id || '').trim() === reqId) : -1;
          const nowMs = Date.now();
          let itemId = `pdoc-${nowMs}-${randomHex(3)}`;
          let createdAtMs = nowMs;
          let createdAt = formatPublicHtmlCreatedAtVN(nowMs);
          if (existingIdx >= 0) {
            itemId = String(items[existingIdx].id || itemId).trim();
            const rawMs = Number(items[existingIdx].createdAtMs);
            createdAtMs = Number.isFinite(rawMs) && rawMs > 0 ? Math.trunc(rawMs) : nowMs;
            createdAt =
              String(items[existingIdx].createdAt || '').trim() || formatPublicHtmlCreatedAtVN(createdAtMs);
          }

          const hidden =
            typeof payload.hidden === 'boolean'
              ? payload.hidden
              : existingIdx >= 0
              ? Boolean(items[existingIdx].hidden)
              : false;

          const savedItem = {
            id: itemId,
            title,
            category: catId,
            categoryLabel: catLabel,
            summary,
            fileUrl,
            fileName,
            fileType: kind.fileType,
            fileExt: kind.fileExt,
            fileSize,
            hidden,
            createdAt,
            createdAtMs,
            updatedAtMs: nowMs,
          };
          if (existingIdx >= 0) {
            items[existingIdx] = savedItem;
          } else {
            items.unshift(savedItem);
          }
          const sortedItems = sortPublicDocItemsDesc(items);
          db.publicDocCategories = categories;
          db.publicDocItems = sortedItems;
          return {
            savedItem,
            categories: buildPublicDocCategoriesWithCounts(categories, sortedItems),
            items: sortedItems,
          };
        },
        res
      );
      if (cas.aborted) return cas.response;
      return res.json(200, {
        ok: true,
        item: cas.result.savedItem,
        categories: cas.result.categories,
        items: cas.result.items,
      });
    } catch {
      return res.json(500, { ok: false, error: 'Lỗi máy chủ khi lưu tài liệu.' });
    }
  }

  if (path === '/api/public-docs/delete') {
    const sessObj = await getSession(env, request);
    if (!sessObj) return res.json(401, { ok: false, error: 'Unauthorized' });
    if (sessObj.user.role !== 'teacher') return res.json(403, { ok: false, error: 'Forbidden' });

    const parsed = await readJsonObject(request);
    if (!parsed.ok) return res.json(400, { ok: false, error: 'Dữ liệu JSON không hợp lệ.' });
    const targetId = String(parsed.payload.id || '').trim();
    if (!targetId) return res.json(400, { ok: false, error: 'Thiếu mã tài liệu (id).' });

    try {
      const cas = await mutateDbWithCas(
        env,
        (db) => {
          const categories = ensurePublicDocCategories(db.publicDocCategories);
          const items = Array.isArray(db.publicDocItems) ? db.publicDocItems : [];
          let found = false;
          const nextItems = [];
          for (const it of items) {
            if (!found && isPlainObject(it) && String(it.id || '').trim() === targetId) {
              found = true;
              continue;
            }
            if (isPlainObject(it)) nextItems.push({ ...it });
          }
          if (!found) {
            return { abortResponse: res.json(404, { ok: false, error: 'Không tìm thấy tài liệu.' }) };
          }
          const sortedItems = sortPublicDocItemsDesc(nextItems);
          db.publicDocCategories = categories;
          db.publicDocItems = sortedItems;
          return {
            categories: buildPublicDocCategoriesWithCounts(categories, sortedItems),
            items: sortedItems,
          };
        },
        res
      );
      if (cas.aborted) return cas.response;
      try {
        await ensurePublicItemReactionsTable(env);
        await env.DB.prepare('DELETE FROM public_item_reactions WHERE item_id = ?').bind(targetId).run();
      } catch {}
      return res.json(200, {
        ok: true,
        deletedId: targetId,
        categories: cas.result.categories,
        items: cas.result.items,
      });
    } catch {
      return res.json(500, { ok: false, error: 'Lỗi máy chủ khi xóa tài liệu.' });
    }
  }

  if (path === '/api/public-docs/categories/save') {
    const sessObj = await getSession(env, request);
    if (!sessObj) return res.json(401, { ok: false, error: 'Unauthorized' });
    if (sessObj.user.role !== 'teacher') return res.json(403, { ok: false, error: 'Forbidden' });

    const parsed = await readJsonObject(request);
    if (!parsed.ok) return res.json(400, { ok: false, error: 'Dữ liệu JSON không hợp lệ.' });
    const payload = parsed.payload;

    const label = typeof payload.label === 'string' ? payload.label.trim().slice(0, 60) : '';
    if (!label) return res.json(400, { ok: false, error: 'Tên phân loại tài liệu không được để trống.' });
    const rawIdStr = payload.id !== undefined && payload.id !== null ? String(payload.id).trim() : '';
    const reqId = rawIdStr ? normalizeCollectionCategoryId(rawIdStr) : '';
    if (rawIdStr && !reqId) return res.json(400, { ok: false, error: 'Mã phân loại không hợp lệ.' });

    try {
      const cas = await mutateDbWithCas(
        env,
        (db) => {
          const categories = ensurePublicDocCategories(db.publicDocCategories);
          const items = Array.isArray(db.publicDocItems)
            ? db.publicDocItems.filter((it) => isPlainObject(it)).map((it) => ({ ...it }))
            : [];
          const labelLower = label.toLowerCase();
          let savedCategory = null;

          if (reqId) {
            const idx = categories.findIndex((c) => c.id === reqId);
            if (idx < 0) return { abortResponse: res.json(404, { ok: false, error: 'Không tìm thấy phân loại.' }) };
            if (categories.some((c, i) => i !== idx && c.label.trim().toLowerCase() === labelLower)) {
              return { abortResponse: res.json(400, { ok: false, error: 'Tên phân loại đã tồn tại.' }) };
            }
            savedCategory = { id: reqId, label };
            categories[idx] = savedCategory;
            for (const it of items) {
              if (normalizeCollectionCategoryId(it.category) === reqId) {
                it.category = reqId;
                it.categoryLabel = label;
              }
            }
          } else {
            if (categories.some((c) => c.label.trim().toLowerCase() === labelLower)) {
              return { abortResponse: res.json(400, { ok: false, error: 'Tên phân loại đã tồn tại.' }) };
            }
            const usedIds = new Set(categories.map((c) => c.id));
            for (const it of items) {
              const cid = normalizeCollectionCategoryId(it.category);
              if (cid) usedIds.add(cid);
            }
            savedCategory = { id: generateCollectionCategorySlug(label, usedIds), label };
            categories.push(savedCategory);
          }

          const sortedItems = sortPublicDocItemsDesc(items);
          db.publicDocCategories = categories;
          db.publicDocItems = sortedItems;
          return {
            savedCategory,
            categories: buildPublicDocCategoriesWithCounts(categories, sortedItems),
            items: sortedItems,
          };
        },
        res
      );
      if (cas.aborted) return cas.response;
      return res.json(200, {
        ok: true,
        category: cas.result.savedCategory,
        categories: cas.result.categories,
        items: cas.result.items,
      });
    } catch {
      return res.json(500, { ok: false, error: 'Lỗi máy chủ khi lưu phân loại.' });
    }
  }

  if (path === '/api/public-docs/categories/delete') {
    const sessObj = await getSession(env, request);
    if (!sessObj) return res.json(401, { ok: false, error: 'Unauthorized' });
    if (sessObj.user.role !== 'teacher') return res.json(403, { ok: false, error: 'Forbidden' });

    const parsed = await readJsonObject(request);
    if (!parsed.ok) return res.json(400, { ok: false, error: 'Dữ liệu JSON không hợp lệ.' });
    const targetId = normalizeCollectionCategoryId(parsed.payload.id);
    if (!targetId) return res.json(400, { ok: false, error: 'Thiếu mã phân loại (id).' });

    try {
      const cas = await mutateDbWithCas(
        env,
        (db) => {
          const categories = ensurePublicDocCategories(db.publicDocCategories);
          if (!categories.some((c) => c.id === targetId)) {
            return { abortResponse: res.json(404, { ok: false, error: 'Không tìm thấy phân loại.' }) };
          }
          if (categories.length <= 1) {
            return { abortResponse: res.json(400, { ok: false, error: 'Cần giữ lại ít nhất 1 phân loại tài liệu.' }) };
          }
          const remaining = categories.filter((c) => c.id !== targetId);
          const fallbackCat = remaining[0];
          const items = Array.isArray(db.publicDocItems)
            ? db.publicDocItems.filter((it) => isPlainObject(it)).map((it) => {
                const copy = { ...it };
                if (normalizeCollectionCategoryId(copy.category) === targetId) {
                  copy.category = fallbackCat.id;
                  copy.categoryLabel = fallbackCat.label;
                }
                return copy;
              })
            : [];
          const sortedItems = sortPublicDocItemsDesc(items);
          db.publicDocCategories = remaining;
          db.publicDocItems = sortedItems;
          return {
            fallbackId: fallbackCat.id,
            categories: buildPublicDocCategoriesWithCounts(remaining, sortedItems),
            items: sortedItems,
          };
        },
        res
      );
      if (cas.aborted) return cas.response;
      return res.json(200, {
        ok: true,
        deletedId: targetId,
        fallbackId: cas.result.fallbackId,
        categories: cas.result.categories,
        items: cas.result.items,
      });
    } catch {
      return res.json(500, { ok: false, error: 'Lỗi máy chủ khi xóa phân loại.' });
    }
  }

  if (path === '/api/link-preview') {
    const sessObj = await getSession(env, request);
    if (!sessObj) {
      return res.json(401, { ok: false, error: 'Unauthorized' });
    }
    if (sessObj.user.role !== 'teacher') {
      return res.json(403, { ok: false, error: 'Forbidden' });
    }

    const parsed = await readJsonObject(request);
    if (!parsed.ok) {
      return res.json(400, { ok: false, error: 'Dữ liệu JSON không hợp lệ.' });
    }

    const targetCheck = validateLinkPreviewUrl(parsed.payload.url);
    if (!targetCheck.ok) {
      return res.json(400, { ok: false, error: targetCheck.error });
    }

    const target = targetCheck.url;
    const host = target.hostname.toLowerCase();
    const smartEmbedUrl = getSmartLinkEmbedUrl(target);
    const knownBlocked = isKnownNonEmbeddableDomain(host);
    const defaultSiteName = formatDefaultLinkSiteName(host);
    const favicon = `https://www.google.com/s2/favicons?domain=${encodeURIComponent(host)}&sz=64`;

    let finalUrl = target.toString();
    let finalHost = host;
    let finalSmartEmbed = smartEmbedUrl;
    let finalKnownBlocked = knownBlocked;
    let extracted = { title: '', description: '', image: '', siteName: '' };
    let embeddable = finalSmartEmbed ? true : !finalKnownBlocked;
    let reason = finalSmartEmbed ? 'smart_embed' : finalKnownBlocked ? 'known_blocked' : 'embeddable';

    const controller = new AbortController();
    const timerId = setTimeout(() => controller.abort(), 4500);
    try {
      let currentUrl = finalUrl;
      let resp = null;
      for (let hop = 0; hop <= 3; hop += 1) {
        const hopCheck = validateLinkPreviewUrl(currentUrl);
        if (!hopCheck.ok) {
          resp = null;
          break;
        }
        finalUrl = hopCheck.url.toString();
        finalHost = hopCheck.url.hostname.toLowerCase();
        finalSmartEmbed = finalSmartEmbed || getSmartLinkEmbedUrl(hopCheck.url);
        if (isKnownNonEmbeddableDomain(finalHost)) {
          finalKnownBlocked = true;
        }
        resp = await fetch(finalUrl, {
          method: 'GET',
          redirect: 'manual',
          signal: controller.signal,
          headers: {
            'User-Agent': 'Mozilla/5.0 (compatible; MsMaiEnglishBot/1.0)',
            Accept: 'text/html,application/xhtml+xml;q=0.9,*/*;q=0.8',
            'Accept-Language': 'vi,en-US;q=0.9,en;q=0.8',
          },
        });
        if (resp.status >= 300 && resp.status < 400) {
          const loc = resp.headers.get('location');
          if (!loc || hop === 3) break;
          currentUrl = new URL(loc, finalUrl).toString();
          continue;
        }
        break;
      }

      if (!resp) {
        if (!finalSmartEmbed) {
          embeddable = false;
          reason = finalKnownBlocked ? 'known_blocked' : 'protected';
        }
      } else {
        const headerBlocked = headerBlocksFraming(resp.headers);
        if (finalSmartEmbed) {
          embeddable = true;
          reason = 'smart_embed';
        } else if (finalKnownBlocked) {
          embeddable = false;
          reason = 'known_blocked';
        } else if (headerBlocked) {
          embeddable = false;
          reason = 'frame_blocked';
        } else if (resp.status >= 400) {
          embeddable = false;
          reason = 'protected';
        } else {
          embeddable = true;
          reason = 'embeddable';
        }

        const ctype = String(resp.headers.get('content-type') || '').toLowerCase();
        if (resp.status < 400 && (!ctype || ctype.includes('text/html') || ctype.includes('application/xhtml+xml'))) {
          const headHtml = await readHtmlHeadChunk(resp, 65536);
          if (headHtml) {
            extracted = extractLinkHtmlMetadata(headHtml, finalUrl);
          }
        }
      }
    } catch {
      if (!finalSmartEmbed) {
        embeddable = false;
        reason = finalKnownBlocked ? 'known_blocked' : 'protected';
      }
    } finally {
      clearTimeout(timerId);
    }

    return res.json(200, {
      ok: true,
      url: finalUrl,
      embedUrl: finalSmartEmbed || '',
      host: finalHost,
      title: extracted.title || '',
      description: extracted.description || '',
      image: extracted.image || '',
      siteName: extracted.siteName || formatDefaultLinkSiteName(finalHost) || defaultSiteName,
      favicon: `https://www.google.com/s2/favicons?domain=${encodeURIComponent(finalHost)}&sz=64`,
      embeddable: Boolean(embeddable),
      reason,
    });
  }

  return res.json(404, { ok: false, error: 'Endpoint not found' });
}

const KNOWN_NON_EMBEDDABLE_DOMAINS = [
  'blooket.com',
  'kahoot.it',
  'kahoot.com',
  'quizizz.com',
  'wayground.com',
  'facebook.com',
  'instagram.com',
  'tiktok.com',
  'twitter.com',
  'x.com',
  'notion.so',
  'notion.site',
  'canva.com',
  'forms.gle',
  'github.com',
  'zalo.me',
  'docs.google.com',
  'drive.google.com',
];

function isKnownNonEmbeddableDomain(hostname) {
  const h = String(hostname || '').trim().toLowerCase().replace(/\.$/, '');
  if (!h) return false;
  return KNOWN_NON_EMBEDDABLE_DOMAINS.some((domain) => h === domain || h.endsWith(`.${domain}`));
}

function isBlockedLinkPreviewHost(hostname) {
  const h = String(hostname || '').trim().toLowerCase().replace(/\.$/, '');
  if (!h || !h.includes('.')) return true;
  if (h === 'localhost' || h.endsWith('.localhost') || h.endsWith('.local') || h.endsWith('.internal')) {
    return true;
  }
  if (h.includes(':') || h.startsWith('[') || h.endsWith(']')) {
    return true;
  }
  if (/^\d{1,3}(\.\d{1,3}){3}$/.test(h)) {
    return true;
  }
  return false;
}

function validateLinkPreviewUrl(rawUrl) {
  const raw = String(rawUrl || '').trim();
  if (!raw || raw.length > 2000) {
    return { ok: false, error: 'URL không hợp lệ.' };
  }
  let parsed;
  try {
    parsed = new URL(raw);
  } catch {
    return { ok: false, error: 'URL không hợp lệ.' };
  }
  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    return { ok: false, error: 'Chỉ hỗ trợ liên kết http:// hoặc https://.' };
  }
  if (parsed.username || parsed.password) {
    return { ok: false, error: 'URL không được chứa thông tin đăng nhập.' };
  }
  if (parsed.port && parsed.port !== '80' && parsed.port !== '443') {
    return { ok: false, error: 'Cổng mạng của URL không được hỗ trợ.' };
  }
  if (isBlockedLinkPreviewHost(parsed.hostname)) {
    return { ok: false, error: 'Không thể xem trước địa chỉ mạng nội bộ hoặc IP trực tiếp.' };
  }
  return { ok: true, url: parsed };
}

function getSmartLinkEmbedUrl(parsedUrl) {
  if (!parsedUrl) return '';
  const host = String(parsedUrl.hostname || '').toLowerCase();
  let videoId = '';
  if (host === 'youtu.be') {
    videoId = String(parsedUrl.pathname || '').replace(/^\/+/, '').split('/')[0];
  } else if (host === 'youtube.com' || host.endsWith('.youtube.com')) {
    if (parsedUrl.pathname === '/watch') {
      videoId = parsedUrl.searchParams.get('v') || '';
    } else if (parsedUrl.pathname.startsWith('/shorts/') || parsedUrl.pathname.startsWith('/embed/')) {
      videoId = parsedUrl.pathname.split('/')[2] || '';
    }
  }
  if (videoId && /^[a-zA-Z0-9_-]{6,20}$/.test(videoId)) {
    return `https://www.youtube.com/embed/${videoId}`;
  }
  return '';
}

function formatDefaultLinkSiteName(hostname) {
  const h = String(hostname || '').trim().toLowerCase();
  if (!h) return '';
  if (h === 'blooket.com' || h.endsWith('.blooket.com')) return 'Blooket';
  if (h === 'kahoot.it' || h === 'kahoot.com' || h.endsWith('.kahoot.com')) return 'Kahoot!';
  if (h === 'quizizz.com' || h.endsWith('.quizizz.com')) return 'Quizizz';
  if (h === 'canva.com' || h.endsWith('.canva.com')) return 'Canva';
  if (h === 'youtube.com' || h.endsWith('.youtube.com') || h === 'youtu.be') return 'YouTube';
  const stripped = h.replace(/^(www|dashboard|app|play|create)\./i, '');
  const rootLabel = stripped.split('.')[0] || h;
  return rootLabel.charAt(0).toUpperCase() + rootLabel.slice(1);
}

function headerBlocksFraming(headers) {
  if (!headers) return false;
  const xfo = String(headers.get('x-frame-options') || '').trim();
  if (xfo && /(deny|sameorigin|allow-from)/i.test(xfo)) {
    return true;
  }
  const csp = String(headers.get('content-security-policy') || '');
  const match = csp.match(/frame-ancestors\s+([^;]+)/i);
  if (match) {
    const directive = match[1].toLowerCase();
    if (directive.includes("'none'")) return true;
    const tokens = directive.trim().split(/\s+/);
    const allowsMsMai = tokens.some(
      (t) =>
        t === '*' ||
        t === 'https:' ||
        t.includes('msmaihuynhenglish.com')
    );
    if (!allowsMsMai) return true;
  }
  return false;
}

async function readHtmlHeadChunk(resp, maxBytes = 65536) {
  try {
    if (!resp.body || typeof resp.body.getReader !== 'function') {
      const txt = await resp.text();
      return String(txt || '').slice(0, maxBytes);
    }
    const reader = resp.body.getReader();
    const decoder = new TextDecoder('utf-8', { fatal: false });
    let total = 0;
    let out = '';
    while (total < maxBytes) {
      const { value, done } = await reader.read();
      if (done) break;
      if (value) {
        const remaining = maxBytes - total;
        const chunk = value.byteLength > remaining ? value.subarray(0, remaining) : value;
        out += decoder.decode(chunk, { stream: true });
        total += chunk.byteLength;
        if (total >= maxBytes || /<\/head>/i.test(out)) break;
      }
    }
    out += decoder.decode();
    try {
      await reader.cancel();
    } catch {}
    return out;
  } catch {
    return '';
  }
}

function decodeLinkHtmlEntities(str) {
  return String(str || '')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&#(\d+);/g, (_, num) => {
      const code = Number(num);
      return Number.isFinite(code) && code > 0 && code < 0x10ffff ? String.fromCodePoint(code) : '';
    })
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => {
      const code = parseInt(hex, 16);
      return Number.isFinite(code) && code > 0 && code < 0x10ffff ? String.fromCodePoint(code) : '';
    })
    .replace(/\s+/g, ' ')
    .trim();
}

function readMetaTagContent(headHtml, attrName, attrValue) {
  const escaped = attrValue.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const re1 = new RegExp(
    `<meta[^>]*\\b${attrName}\\s*=\\s*["']${escaped}["'][^>]*\\bcontent\\s*=\\s*(["'])([\\s\\S]*?)\\1[^>]*>`,
    'i'
  );
  const m1 = headHtml.match(re1);
  if (m1 && m1[2]) return decodeLinkHtmlEntities(m1[2]);
  const re2 = new RegExp(
    `<meta[^>]*\\bcontent\\s*=\\s*(["'])([\\s\\S]*?)\\1[^>]*\\b${attrName}\\s*=\\s*["']${escaped}["'][^>]*>`,
    'i'
  );
  const m2 = headHtml.match(re2);
  if (m2 && m2[2]) return decodeLinkHtmlEntities(m2[2]);
  return '';
}

function extractLinkHtmlMetadata(html, finalUrl) {
  const snippet = String(html || '').slice(0, 65536);
  let title =
    readMetaTagContent(snippet, 'property', 'og:title') ||
    readMetaTagContent(snippet, 'name', 'twitter:title');
  if (!title) {
    const tm = snippet.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    if (tm && tm[1]) title = decodeLinkHtmlEntities(tm[1]);
  }
  if (/^(just a moment|attention required|access denied|403 forbidden|cloudflare|security check)/i.test(title)) {
    title = '';
  }

  let description =
    readMetaTagContent(snippet, 'property', 'og:description') ||
    readMetaTagContent(snippet, 'name', 'twitter:description') ||
    readMetaTagContent(snippet, 'name', 'description');
  if (/enable javascript and cookies|attention required/i.test(description)) {
    description = '';
  }

  let image =
    readMetaTagContent(snippet, 'property', 'og:image') ||
    readMetaTagContent(snippet, 'name', 'twitter:image');
  if (image) {
    try {
      const resolvedImg = new URL(image, finalUrl);
      image = resolvedImg.protocol === 'https:' ? resolvedImg.toString().slice(0, 500) : '';
    } catch {
      image = '';
    }
  }

  const siteName = readMetaTagContent(snippet, 'property', 'og:site_name');
  return {
    title: title.slice(0, 160),
    description: description.slice(0, 240),
    image: image.slice(0, 500),
    siteName: siteName.slice(0, 80),
  };
}
