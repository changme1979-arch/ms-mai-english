(function () {
  'use strict';
  var wrap = document.querySelector('.hd-nav-wrap');
  if (!wrap) return;
  var TOP_ZONE = 80;
  var mobile = window.matchMedia('(max-width: 820px)');
  var ticking = false;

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
    var y = Math.max(0, window.scrollY || 0);
    setTucked(y > TOP_ZONE);
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  wrap.addEventListener('focusin', function () { setTucked(false); });
  document.addEventListener('click', function (e) {
    if (e.target.closest && e.target.closest('.hd-nav-toggle')) setTucked(false);
  });
  var onMQ = function () { if (!mobile.matches) setTucked(false); else onScroll(); };
  if (mobile.addEventListener) mobile.addEventListener('change', onMQ);
  else if (mobile.addListener) mobile.addListener(onMQ);
  onScroll();
})();
