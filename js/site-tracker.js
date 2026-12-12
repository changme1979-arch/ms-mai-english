/* ==========================================================================
   Ms. Mai Huynh English — Lightweight First-Party Visit Tracker
   Privacy-friendly (zero tracking cookies, read-only session check), zero deps.
   ========================================================================== */
(function (global) {
  'use strict';

  if (!global || global.__MS_MAI_SITE_TRACKER_INIT__) return;
  global.__MS_MAI_SITE_TRACKER_INIT__ = true;

  var ENDPOINT = '/api/analytics/track';
  var pageviewSent = false;

  function cleanStr(val, maxLen) {
    try {
      return String(val == null ? '' : val).trim().slice(0, maxLen);
    } catch (_) {
      return '';
    }
  }

  function normalizePath(raw) {
    try {
      var p = String(
        raw == null ? (global.location && global.location.pathname) || '/' : raw
      ).trim();
      p = p.split(/[?#]/)[0] || '/';
      if (p.charAt(0) !== '/') p = '/' + p;
      p = p.replace(/\/{2,}/g, '/');
      if (/^\/index\.html?$/i.test(p)) return '/';
      if (/\/index\.html?$/i.test(p)) return p.replace(/\/index\.html?$/i, '/');
      if (p === '/lop-hoc') return '/lop-hoc/';
      return p.slice(0, 200);
    } catch (_) {
      return '/';
    }
  }

  function readSessionToken() {
    var storages = ['sessionStorage', 'localStorage'];
    for (var i = 0; i < storages.length; i += 1) {
      try {
        var st = global[storages[i]];
        if (!st || typeof st.getItem !== 'function') continue;
        var raw = st.getItem('ms_mai_session_v2');
        if (!raw) continue;
        var parsed = JSON.parse(raw);
        var token = parsed && parsed.sessionToken ? String(parsed.sessionToken).trim() : '';
        if (token && token.length <= 512) return token;
      } catch (_) {}
    }
    return '';
  }

  function sendPayload(payload) {
    try {
      if (typeof global.fetch !== 'function') return;
      if (global.location && !/^https?:$/i.test(global.location.protocol || '')) return;

      var src = payload && typeof payload === 'object' ? payload : {};
      var eventType = src.eventType === 'item_open' ? 'item_open' : 'pageview';
      var body = {
        eventType: eventType,
        path: normalizePath(src.path),
        pageTitle: cleanStr(
          src.pageTitle != null ? src.pageTitle : document.title,
          200
        ),
        referrer: cleanStr(
          src.referrer != null ? src.referrer : document.referrer,
          500
        )
      };

      if (eventType === 'item_open') {
        var itemId = cleanStr(src.itemId, 120);
        var itemTitle = cleanStr(src.itemTitle, 200);
        if (itemId) body.itemId = itemId;
        if (itemTitle) body.itemTitle = itemTitle;
      }

      var headers = { 'Content-Type': 'application/json' };
      var token = readSessionToken();
      if (token) headers.Authorization = 'Bearer ' + token;

      global
        .fetch(ENDPOINT, {
          method: 'POST',
          headers: headers,
          body: JSON.stringify(body),
          keepalive: true,
          credentials: 'same-origin'
        })
        .catch(function () {});
    } catch (_) {
      // Never throw or block page rendering
    }
  }

  function trackVisit(payload) {
    sendPayload(payload);
  }

  function trackItem(itemId, itemTitle) {
    try {
      var id = cleanStr(itemId, 120);
      var title = cleanStr(itemTitle, 200);
      if (!id && !title) return;
      sendPayload({
        eventType: 'item_open',
        itemId: id,
        itemTitle: title
      });
    } catch (_) {}
  }

  function trackInitialPageview() {
    if (pageviewSent) return;
    pageviewSent = true;
    sendPayload({
      eventType: 'pageview',
      path: normalizePath(),
      pageTitle: cleanStr(document.title, 200),
      referrer: cleanStr(document.referrer, 500)
    });
  }

  global.MS_MAI_TRACK_VISIT = trackVisit;
  global.MS_MAI_TRACK_ITEM = trackItem;

  try {
    if (document.visibilityState === 'prerender') {
      document.addEventListener('prerenderingchange', trackInitialPageview, { once: true });
    } else {
      trackInitialPageview();
    }
  } catch (_) {
    trackInitialPageview();
  }
})(window);
