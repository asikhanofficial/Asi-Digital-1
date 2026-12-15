/* ==========================================================================
   Asi Digital — Hero Background Slider (4 Automatic Slides)
   ========================================================================== */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    var hero = document.querySelector('[data-hero-slider]');
    if (!hero) return;

    var slides = hero.querySelectorAll('.hero-slide');
    var dots = hero.querySelectorAll('.hero-dot');
    var prevBtn = hero.querySelector('[data-slide-prev]');
    var nextBtn = hero.querySelector('[data-slide-next]');
    var labelEl = hero.querySelector('[data-slide-label]');
    var titleEl = hero.querySelector('[data-slide-title]');
    var descEl = hero.querySelector('[data-slide-desc]');

    if (!slides.length) return;

    var current = 0;
    var timer = null;
    var intervalMs = 6000;
    var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function goTo(index) {
      current = (index + slides.length) % slides.length;
      slides.forEach(function (slide, idx) {
        var active = idx === current;
        slide.classList.toggle('is-active', active);
        slide.setAttribute('aria-hidden', active ? 'false' : 'true');
      });
      dots.forEach(function (dot, idx) {
        var active = idx === current;
        dot.classList.toggle('is-active', active);
        dot.setAttribute('aria-selected', active ? 'true' : 'false');
      });

      var activeSlide = slides[current];
      if (labelEl && activeSlide.dataset.label) {
        labelEl.textContent = activeSlide.dataset.label;
      }
      if (titleEl && activeSlide.dataset.title) {
        titleEl.textContent = activeSlide.dataset.title;
      }
      if (descEl && activeSlide.dataset.desc) {
        descEl.textContent = activeSlide.dataset.desc;
      }
    }

    function start() {
      if (prefersReduced) return;
      stop();
      timer = window.setInterval(function () {
        goTo(current + 1);
      }, intervalMs);
    }

    function stop() {
      if (timer) {
        window.clearInterval(timer);
        timer = null;
      }
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        goTo(current - 1);
        start();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        goTo(current + 1);
        start();
      });
    }

    dots.forEach(function (dot, idx) {
      dot.addEventListener('click', function () {
        goTo(idx);
        start();
      });
    });

    hero.addEventListener('mouseenter', stop);
    hero.addEventListener('mouseleave', start);

    /* Touch swipe support */
    var touchStartX = 0;
    hero.addEventListener('touchstart', function (e) {
      if (e.touches && e.touches.length) {
        touchStartX = e.touches[0].clientX;
      }
    }, { passive: true });

    hero.addEventListener('touchend', function (e) {
      if (e.changedTouches && e.changedTouches.length) {
        var diff = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(diff) > 50) {
          goTo(diff > 0 ? current - 1 : current + 1);
          start();
        }
      }
    }, { passive: true });

    goTo(0);
    start();
  });
})();
