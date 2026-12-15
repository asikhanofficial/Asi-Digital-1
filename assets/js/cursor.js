/* ==========================================================================
   Asi Digital — Custom Animated Mouse Cursor
   Lightweight RAF interpolation, dark/light polarity, interactive hover states.
   Strictly pointer-events: none, disabled on touch devices and reduced-motion.
   ========================================================================== */
(function () {
  'use strict';

  var supportsFinePointer = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!supportsFinePointer || prefersReducedMotion) {
    return;
  }

  document.addEventListener('DOMContentLoaded', function () {
    var dot = document.createElement('div');
    dot.className = 'custom-cursor-dot';
    dot.setAttribute('aria-hidden', 'true');

    var ring = document.createElement('div');
    ring.className = 'custom-cursor-ring';
    ring.setAttribute('aria-hidden', 'true');

    var glow = document.createElement('div');
    glow.className = 'custom-cursor-glow';
    glow.setAttribute('aria-hidden', 'true');

    document.body.appendChild(glow);
    document.body.appendChild(ring);
    document.body.appendChild(dot);
    document.body.classList.add('has-custom-cursor');

    /* Subtle trailing glow dots */
    var trailCount = 5;
    var trail = [];
    for (var i = 0; i < trailCount; i++) {
      var td = document.createElement('div');
      td.className = 'cursor-trail-dot';
      td.setAttribute('aria-hidden', 'true');
      td.style.opacity = '0';
      document.body.appendChild(td);
      trail.push({ el: td, x: -100, y: -100 });
    }

    var mouseX = -100;
    var mouseY = -100;
    var dotX = -100;
    var dotY = -100;
    var ringX = -100;
    var ringY = -100;
    var glowX = -100;
    var glowY = -100;
    var isVisible = false;
    var isOnDark = false;
    var rafId = null;

    function checkSurface(target) {
      if (!target || !target.closest) return false;
      return Boolean(
        target.closest('.section-dark, .hero, .page-hero, .cta-band, .site-footer, .chatbot-head, .package-card.is-featured, [data-theme="dark"]')
      );
    }

    function updateHoverState(target) {
      ring.classList.remove('is-hover-btn', 'is-hover-link', 'is-hover-card', 'is-hover-image');
      dot.classList.remove('is-hover-btn', 'is-hover-card');

      if (!target || !target.closest) return;

      if (target.closest('button, .btn, .fab-btn, .hero-arrow, .quick-chip, .filter-tab, .payment-option')) {
        ring.classList.add('is-hover-btn');
        dot.classList.add('is-hover-btn');
      } else if (target.closest('.service-card, .package-card, .blog-card, .review-card, .process-step')) {
        ring.classList.add('is-hover-card');
        dot.classList.add('is-hover-card');
      } else if (target.closest('a')) {
        ring.classList.add('is-hover-link');
      } else if (target.closest('img, .split-media, .service-card-media, .blog-card-media')) {
        ring.classList.add('is-hover-image');
      }
    }

    function applyPolarity(dark) {
      if (dark === isOnDark) return;
      isOnDark = dark;
      dot.classList.toggle('is-on-dark', dark);
      ring.classList.toggle('is-on-dark', dark);
      glow.classList.toggle('is-on-dark', dark);
      trail.forEach(function (t) {
        t.el.classList.toggle('is-on-dark', dark);
      });
    }

    function animate() {
      /* Fast dot follow */
      dotX += (mouseX - dotX) * 0.42;
      dotY += (mouseY - dotY) * 0.42;

      /* Smooth delayed ring follow */
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;

      /* Soft ambient glow */
      glowX += (mouseX - glowX) * 0.09;
      glowY += (mouseY - glowY) * 0.09;

      dot.style.transform = 'translate3d(' + dotX.toFixed(1) + 'px,' + dotY.toFixed(1) + 'px,0) translate(-50%,-50%)';
      ring.style.transform = 'translate3d(' + ringX.toFixed(1) + 'px,' + ringY.toFixed(1) + 'px,0) translate(-50%,-50%)';
      glow.style.transform = 'translate3d(' + glowX.toFixed(1) + 'px,' + glowY.toFixed(1) + 'px,0) translate(-50%,-50%)';

      /* Trailing particles follow in sequence */
      var prevX = dotX;
      var prevY = dotY;
      for (var i = 0; i < trail.length; i++) {
        var pt = trail[i];
        var ease = 0.28 - i * 0.03;
        pt.x += (prevX - pt.x) * ease;
        pt.y += (prevY - pt.y) * ease;
        var scale = 1 - (i / trail.length) * 0.65;
        pt.el.style.transform = 'translate3d(' + pt.x.toFixed(1) + 'px,' + pt.y.toFixed(1) + 'px,0) translate(-50%,-50%) scale(' + scale.toFixed(2) + ')';
        if (isVisible) {
          pt.el.style.opacity = ((1 - i / trail.length) * 0.34).toFixed(2);
        }
        prevX = pt.x;
        prevY = pt.y;
      }

      rafId = window.requestAnimationFrame(animate);
    }

    document.addEventListener('mousemove', function (e) {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (!isVisible) {
        isVisible = true;
        dotX = ringX = glowX = mouseX;
        dotY = ringY = glowY = mouseY;
        trail.forEach(function (t) { t.x = mouseX; t.y = mouseY; });
        dot.classList.add('is-visible');
        ring.classList.add('is-visible');
        glow.classList.add('is-visible');
      }

      applyPolarity(checkSurface(e.target));
      updateHoverState(e.target);
    }, { passive: true });

    document.addEventListener('mousedown', function () {
      ring.classList.add('is-pressed');
    }, { passive: true });

    document.addEventListener('mouseup', function () {
      ring.classList.remove('is-pressed');
    }, { passive: true });

    document.addEventListener('mouseleave', function () {
      isVisible = false;
      dot.classList.remove('is-visible');
      ring.classList.remove('is-visible');
      glow.classList.remove('is-visible');
      trail.forEach(function (t) { t.el.style.opacity = '0'; });
    });

    rafId = window.requestAnimationFrame(animate);

    window.addEventListener('beforeunload', function () {
      if (rafId) window.cancelAnimationFrame(rafId);
    });
  });
})();
