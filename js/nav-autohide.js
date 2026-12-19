(function () {
  'use strict';
  var wrap = document.querySelector('.hd-nav-wrap');
  if (!wrap) return;
  var SHOW_ZONE = 120, HIDE_AFTER = 60, SHOW_AFTER = 4;
  var mobile = window.matchMedia('(max-width: 820px)');
  var lastY = window.scrollY || 0, downDist = 0, upDist = 0, ticking = false;

  function menuOpen() {
    var t = document.querySelector('.hd-nav-toggle');
    return t && t.getAttribute('aria-expanded') === 'true';
  }
  function setTucked(on) {
    if (!mobile.matches) on = false;
    if (on && (menuOpen() || wrap.contains(document.activeElement))) on = false;
    wrap.classList.toggle('is-tucked', on);
  }
  function onScroll() {
    ticking = false;
    var y = Math.max(0, window.scrollY || 0), dy = y - lastY;
    lastY = y;
    if (y < SHOW_ZONE) { downDist = upDist = 0; setTucked(false); return; }
    if (dy > 0) { downDist += dy; upDist = 0; if (downDist > HIDE_AFTER) setTucked(true); }
    else if (dy < 0) { upDist -= dy; downDist = 0; if (upDist > SHOW_AFTER) setTucked(false); }
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  wrap.addEventListener('focusin', function () { setTucked(false); });
  document.addEventListener('click', function (e) {
    if (e.target.closest && e.target.closest('.hd-nav-toggle')) setTucked(false);
  });
  var onMQ = function () { if (!mobile.matches) setTucked(false); };
  if (mobile.addEventListener) mobile.addEventListener('change', onMQ);
  else if (mobile.addListener) mobile.addListener(onMQ);
})();
