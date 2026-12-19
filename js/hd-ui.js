/* ==========================================================================
   Ms. Mai Huynh English — Adaptive GPU Motion Engine (js/hd-ui.js)
   3-Tier Hardware Adaptation: full | lite | reduced (100% GPU transform/opacity)
   Zero layout thrashing · Off-screen ambient pause · Smooth page transitions
   ========================================================================== */

(() => {
  'use strict';

  const root = document.documentElement;
  root.classList.add('hd-js');

  try {
    const declined =
      /(?:^|;\s*)ms_mai_cookie_consent=declined(?:;|$)/.test(document.cookie || '') ||
      sessionStorage.getItem('ms_mai_cookie_consent') === 'declined';
    if (!declined) {
      const us = JSON.parse(localStorage.getItem('ms_mai_user_settings_v1') || '{}');
      if (us && (us.fontScale === 'large' || us.fontScale === 'xlarge')) {
        root.setAttribute('data-font-scale', us.fontScale);
      }
    }
  } catch (_) {}

  const mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const mqCoarseMobile = window.matchMedia('(pointer: coarse) and (max-width: 768px)');
  const mqFineHover = window.matchMedia('(hover: hover) and (pointer: fine)');

  /* ------------------------------------------------------------------------
     1. 3-Tier Automatic Hardware & Preference Detection
     ------------------------------------------------------------------------ */
  function detectMotionTier() {
    if (mqReduce.matches) return 'reduced';

    const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    const saveData = Boolean(conn && conn.saveData === true);
    const lowMemory = typeof navigator.deviceMemory === 'number' && navigator.deviceMemory <= 2;
    const lowCpu = typeof navigator.hardwareConcurrency === 'number' && navigator.hardwareConcurrency <= 2;

    if (saveData || lowMemory || lowCpu) {
      return 'lite';
    }
    return 'full';
  }

  let motionTier = detectMotionTier();
  root.dataset.motion = motionTier;
  window.hdMotionTier = motionTier;

  mqReduce.addEventListener?.('change', () => {
    motionTier = detectMotionTier();
    root.dataset.motion = motionTier;
    window.hdMotionTier = motionTier;
    if (motionTier === 'reduced') {
      document.querySelectorAll('[data-reveal], .hd-reveal, [data-stagger] > *').forEach((el) => {
        el.classList.add('is-visible');
        el.style.willChange = 'auto';
      });
    }
  });

  /* ------------------------------------------------------------------------
     2. Smooth Page Curtain Load & Same-Origin Navigation
     ------------------------------------------------------------------------ */
  function hideTransitionOverlay() {
    const overlay = document.getElementById('hd-transition-overlay');
    if (!overlay) return;
    overlay.classList.remove('is-leaving');
    requestAnimationFrame(() => {
      overlay.classList.add('is-hidden');
    });
  }

  function initPageCurtainLinks() {
    const overlay = document.getElementById('hd-transition-overlay');
    if (!overlay) return;

    document.addEventListener('click', (event) => {
      if (motionTier === 'reduced') return;
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const link = event.target.closest('a[href]');
      if (!link) return;
      if (link.hasAttribute('download')) return;
      if (link.target && link.target !== '_self') return;

      const rawHref = link.getAttribute('href');
      if (!rawHref || rawHref.startsWith('#') || rawHref.startsWith('mailto:') || rawHref.startsWith('tel:') || rawHref.startsWith('javascript:')) {
        return;
      }

      let dest;
      try {
        dest = new URL(link.href, window.location.href);
      } catch (_) {
        return;
      }
      if (dest.origin !== window.location.origin) return;
      if (dest.pathname === window.location.pathname && dest.search === window.location.search && dest.hash) {
        return;
      }

      event.preventDefault();
      overlay.classList.remove('is-hidden');
      overlay.classList.add('is-leaving');
      window.setTimeout(() => {
        window.location.href = dest.href;
      }, 150);
    });
  }

  /* ------------------------------------------------------------------------
     3. Floating Navbar Scroll State, Mobile Drawer & Tri-Color Scroll Progress
     ------------------------------------------------------------------------ */
  function initNavbarAndProgress() {
    const navWrap = document.querySelector('.hd-nav-wrap');
    const nav = document.querySelector('.hd-nav');
    const toggle = document.querySelector('.hd-nav-toggle');
    const drawer = document.querySelector('.hd-mobile-drawer');
    const progressBar = document.querySelector('.hd-scroll-progress');

    let scrollTicking = false;

    const updateOnScroll = () => {
      scrollTicking = false;
      const y = window.scrollY || window.pageYOffset || 0;
      if (nav) {
        nav.classList.toggle('is-scrolled', y > 24);
      }
      if (progressBar && motionTier === 'full') {
        const doc = document.documentElement;
        const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
        const ratio = Math.min(1, Math.max(0, y / maxScroll));
        progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
      }
    };

    const scheduleScrollUpdate = () => {
      if (!scrollTicking) {
        scrollTicking = true;
        requestAnimationFrame(updateOnScroll);
      }
    };

    updateOnScroll();
    window.addEventListener('scroll', scheduleScrollUpdate, { passive: true });
    window.addEventListener('resize', scheduleScrollUpdate, { passive: true });

    if (!toggle || !drawer) return;

    const closeDrawer = (restoreFocus = false) => {
      if (!drawer.classList.contains('is-open')) return;
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Mở menu điều hướng');
      if (restoreFocus) toggle.focus();
    };

    const openDrawer = () => {
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      toggle.setAttribute('aria-expanded', 'true');
      toggle.setAttribute('aria-label', 'Đóng menu điều hướng');
    };

    toggle.addEventListener('click', () => {
      const expanded = toggle.getAttribute('aria-expanded') === 'true';
      if (expanded) closeDrawer(false);
      else openDrawer();
    });

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => closeDrawer(false));
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && drawer.classList.contains('is-open')) {
        closeDrawer(true);
      }
    });

    document.addEventListener('click', (event) => {
      if (!drawer.classList.contains('is-open')) return;
      if (navWrap && !navWrap.contains(event.target)) {
        closeDrawer(false);
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 820) closeDrawer(false);
    });
  }

  /* ------------------------------------------------------------------------
     4. Hero Choreographed Entrance & Subtle Desktop Pointer Drift (full only)
     ------------------------------------------------------------------------ */
  function initHeroChoreography() {
    const hero = document.querySelector('.hd-hero');
    if (!hero) return;

    // Stamp .is-hero-ready on next animation frame so entrance plays cleanly
    requestAnimationFrame(() => {
      hero.classList.add('is-hero-ready');
    });

    if (motionTier !== 'full' || !mqFineHover.matches) return;

    const photo = hero.querySelector('.hd-hero-photo');
    const birds = hero.querySelectorAll('.hd-origami-bird');
    if (!photo && !birds.length) return;

    let heroInView = true;
    if ('IntersectionObserver' in window) {
      const heroObs = new IntersectionObserver(
        (entries) => {
          heroInView = entries[0]?.isIntersecting ?? true;
        },
        { threshold: 0.02 }
      );
      heroObs.observe(hero);
    }

    let driftTicking = false;
    let targetNx = 0;
    let targetNy = 0;

    const applyDrift = () => {
      driftTicking = false;
      if (!heroInView || window.innerWidth <= 820) return;

      if (photo) {
        const px = (targetNx * 6).toFixed(2);
        const py = (targetNy * 5).toFixed(2);
        photo.style.translate = `${px}px ${py}px`;
      }

      birds.forEach((bird, idx) => {
        const factor = idx % 2 === 0 ? -3.2 : 2.6;
        const bx = (targetNx * factor).toFixed(2);
        const by = (targetNy * factor).toFixed(2);
        bird.style.translate = `${bx}px ${by}px`;
      });
    };

    hero.addEventListener(
      'pointermove',
      (event) => {
        if (!heroInView || window.innerWidth <= 820) return;
        const rect = hero.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        targetNx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
        targetNy = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
        if (!driftTicking) {
          driftTicking = true;
          requestAnimationFrame(applyDrift);
        }
      },
      { passive: true }
    );

    hero.addEventListener('pointerleave', () => {
      if (photo) photo.style.translate = '';
      birds.forEach((bird) => {
        bird.style.translate = '';
      });
    });

    // Subtle scroll parallax for desktop hero photo (full tier only)
    if (photo) {
      let parallaxTicking = false;
      const updateParallax = () => {
        parallaxTicking = false;
        if (!heroInView || window.innerWidth <= 820) {
          photo.style.transform = '';
          return;
        }
        const rect = hero.getBoundingClientRect();
        const progress = Math.min(1, Math.max(0, -rect.top / Math.max(1, rect.height)));
        const shiftY = (progress * 22).toFixed(2);
        photo.style.transform = `translate3d(0, ${shiftY}px, 0) scale(1.04)`;
      };

      window.addEventListener(
        'scroll',
        () => {
          if (!heroInView) return;
          if (!parallaxTicking) {
            parallaxTicking = true;
            requestAnimationFrame(updateParallax);
          }
        },
        { passive: true }
      );
    }
  }

  /* ------------------------------------------------------------------------
     5. Tactile Magnetic Hand-Cut Buttons (full + fine hover pointer ONLY)
     ------------------------------------------------------------------------ */
  function bindMagneticButtons(scope = document) {
    if (motionTier !== 'full' || !mqFineHover.matches) return;

    scope.querySelectorAll('.hd-btn').forEach((btn) => {
      if (btn.dataset.hdMagneticBound) return;
      btn.dataset.hdMagneticBound = '1';

      btn.addEventListener(
        'pointermove',
        (event) => {
          const rect = btn.getBoundingClientRect();
          if (!rect.width || !rect.height) return;
          const nx = (event.clientX - rect.left) / rect.width - 0.5;
          const ny = (event.clientY - rect.top) / rect.height - 0.5;
          const tx = (nx * 6).toFixed(2); // max ±3px
          const ty = (ny * 5).toFixed(2); // max ±2.5px
          btn.style.translate = `${tx}px ${ty}px`;
        },
        { passive: true }
      );

      const reset = () => {
        btn.style.translate = '';
      };
      btn.addEventListener('pointerleave', reset);
      btn.addEventListener('pointerdown', reset);
    });
  }

  /* ------------------------------------------------------------------------
     6. IntersectionObserver Scroll Reveals ([data-reveal], [data-stagger])
        + Pause Off-Screen Ambient Animations (.is-in-view)
     ------------------------------------------------------------------------ */
  let revealObserver = null;
  let ambientObserver = null;
  let revealListenersBound = false;
  let revealFallbackTimer = null;

  function settleWillChange(el) {
    const clear = () => {
      el.style.willChange = 'auto';
    };
    el.addEventListener('transitionend', clear, { once: true });
    window.setTimeout(clear, 750);
  }

  function revealElement(el) {
    if (!el || el.classList.contains('is-visible')) return;
    el.classList.add('is-visible');
    settleWillChange(el);
    if (revealObserver) {
      try {
        revealObserver.unobserve(el);
      } catch (_) {}
    }
  }

  function revealVisibleInViewport() {
    const vh = window.innerHeight || document.documentElement.clientHeight || 800;
    document
      .querySelectorAll('[data-reveal]:not(.is-visible), .hd-reveal:not(.is-visible), .hd-split-words:not(.is-visible)')
      .forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top <= vh + 220) {
          revealElement(el);
        }
      });
  }

  function ensureRevealFallbacks() {
    if (!revealListenersBound) {
      revealListenersBound = true;
      let tick = false;
      const onScrollOrResize = () => {
        if (tick) return;
        tick = true;
        requestAnimationFrame(() => {
          tick = false;
          revealVisibleInViewport();
        });
      };
      window.addEventListener('scroll', onScrollOrResize, { passive: true });
      window.addEventListener('resize', onScrollOrResize, { passive: true });
      window.addEventListener('load', revealVisibleInViewport, { once: true });
    }

    if (revealFallbackTimer) {
      window.clearTimeout(revealFallbackTimer);
    }
    revealFallbackTimer = window.setTimeout(() => {
      document
        .querySelectorAll('[data-reveal]:not(.is-visible), .hd-reveal:not(.is-visible), .hd-split-words:not(.is-visible)')
        .forEach(revealElement);
    }, 1800);
  }

  function observeMotionScope(scope = document) {
    // 6a. Stagger container children
    scope.querySelectorAll('[data-stagger]').forEach((container) => {
      const children = Array.from(container.children);
      children.forEach((child, idx) => {
        if (!child.hasAttribute('data-reveal')) {
          child.setAttribute('data-reveal', '');
        }
        if (motionTier === 'full') {
          child.style.setProperty('--hd-stagger-delay', `${Math.min(idx, 6) * 60}ms`);
        } else {
          child.style.setProperty('--hd-stagger-delay', '0ms');
        }
      });
    });

    // 6b. Scroll Reveals
    const revealTargets = scope.querySelectorAll('[data-reveal], .hd-reveal, .hd-split-words');
    if (revealTargets.length) {
      if (motionTier === 'reduced' || !('IntersectionObserver' in window)) {
        revealTargets.forEach((el) => el.classList.add('is-visible'));
      } else {
        if (!revealObserver) {
          revealObserver = new IntersectionObserver(
            (entries) => {
              entries.forEach((entry) => {
                if (entry.isIntersecting) {
                  revealElement(entry.target);
                }
              });
            },
            {
              threshold: 0.01,
              rootMargin: '0px 0px 320px 0px'
            }
          );
        }

        const vh = window.innerHeight || document.documentElement.clientHeight || 800;
        revealTargets.forEach((el) => {
          if (el.classList.contains('is-visible')) return;
          const rect = el.getBoundingClientRect();
          if (rect.top <= vh + 220) {
            revealElement(el);
          } else {
            revealObserver.observe(el);
          }
        });

        ensureRevealFallbacks();
      }
    }

    // 6c. Pause off-screen ambient animations (full tier ONLY)
    const ambientTargets = scope.querySelectorAll(
      '.hd-ambient-float, .hd-origami-bird, .hd-footer-mascot, .hd-live-dot, .hd-story-leaf'
    );
    if (ambientTargets.length && motionTier === 'full' && 'IntersectionObserver' in window) {
      if (!ambientObserver) {
        ambientObserver = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              entry.target.classList.toggle('is-in-view', entry.isIntersecting);
            });
          },
          { rootMargin: '60px 0px' }
        );
      }
      ambientTargets.forEach((el) => {
        if (el.dataset.hdAmbientBound) return;
        el.dataset.hdAmbientBound = '1';
        ambientObserver.observe(el);
      });
    }

    // 6d. Bind magnetic hover on any newly mounted .hd-btn elements
    bindMagneticButtons(scope);
  }

  // Expose hook so js/html-hub.js can register dynamically rendered cards/dots/buttons
  window.hdObserveMotion = observeMotionScope;

  /* ------------------------------------------------------------------------
     7. Horizontal Carousels ([data-hd-carousel])
     ------------------------------------------------------------------------ */
  function initCarousels() {
    const carousels = document.querySelectorAll('[data-hd-carousel]');
    if (!carousels.length) return;

    carousels.forEach((carousel) => {
      const track = carousel.querySelector('.hd-carousel-track, .hd-quote-track, [data-hd-track]');
      if (!track) return;

      const prevBtn = carousel.querySelector('.hd-arrow-btn[data-dir="-1"]');
      const nextBtn = carousel.querySelector('.hd-arrow-btn[data-dir="1"]');

      const getStep = () => {
        const firstCard = track.firstElementChild;
        if (!firstCard) return Math.round(track.clientWidth * 0.8);
        const styles = window.getComputedStyle(track);
        const gap = parseFloat(styles.columnGap || styles.gap || '24') || 24;
        return Math.round(firstCard.getBoundingClientRect().width + gap);
      };

      const updateArrowState = () => {
        const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
        if (prevBtn) prevBtn.disabled = track.scrollLeft <= 4;
        if (nextBtn) nextBtn.disabled = track.scrollLeft >= maxScroll - 4;
      };

      const scrollByDir = (dir) => {
        track.scrollBy({
          left: dir * getStep(),
          behavior: motionTier === 'reduced' ? 'auto' : 'smooth'
        });
      };

      prevBtn?.addEventListener('click', () => scrollByDir(-1));
      nextBtn?.addEventListener('click', () => scrollByDir(1));

      let isPointerDown = false;
      let startX = 0;
      let startScrollLeft = 0;
      let hasDragged = false;

      track.addEventListener('mousedown', (event) => {
        if (event.button !== 0) return;
        isPointerDown = true;
        hasDragged = false;
        startX = event.pageX;
        startScrollLeft = track.scrollLeft;
        track.classList.add('is-dragging');
      });

      window.addEventListener('mousemove', (event) => {
        if (!isPointerDown) return;
        const delta = event.pageX - startX;
        if (Math.abs(delta) > 6) {
          hasDragged = true;
          event.preventDefault();
          track.scrollLeft = startScrollLeft - delta;
        }
      });

      const endDrag = () => {
        if (!isPointerDown) return;
        isPointerDown = false;
        track.classList.remove('is-dragging');
        if (hasDragged) {
          window.setTimeout(() => {
            hasDragged = false;
          }, 80);
        }
      };

      window.addEventListener('mouseup', endDrag);
      track.addEventListener('mouseleave', endDrag);

      track.addEventListener(
        'click',
        (event) => {
          if (hasDragged) {
            event.preventDefault();
            event.stopPropagation();
          }
        },
        true
      );

      track.addEventListener('scroll', updateArrowState, { passive: true });
      window.addEventListener('resize', updateArrowState);
      updateArrowState();
    });
  }

  /* ------------------------------------------------------------------------
     8. Smooth Same-Page Anchor Scrolling (accounting for floating navbar)
     ------------------------------------------------------------------------ */
  function initSmoothAnchors() {
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (event) => {
        const hash = anchor.getAttribute('href');
        if (!hash || hash === '#') return;

        if (hash === '#top') {
          event.preventDefault();
          window.scrollTo({
            top: 0,
            behavior: motionTier === 'reduced' ? 'auto' : 'smooth'
          });
          return;
        }

        const target = document.querySelector(hash);
        if (!target) return;

        event.preventDefault();
        const navOffset = 96;
        const top = target.getBoundingClientRect().top + window.scrollY - navOffset;
        window.scrollTo({
          top: Math.max(0, top),
          behavior: motionTier === 'reduced' ? 'auto' : 'smooth'
        });

        if (history.pushState) {
          history.pushState(null, '', hash);
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  const boot = () => {
    hideTransitionOverlay();
    initPageCurtainLinks();
    initNavbarAndProgress();
    initHeroChoreography();
    observeMotionScope(document);
    initCarousels();
    initSmoothAnchors();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  window.addEventListener('pageshow', hideTransitionOverlay);
})();
