/* ==========================================================================
   Asi Digital — Core Navigation, Interactions, FAQ, Reveal & Toasts
   ========================================================================== */
(function () {
  'use strict';

  document.documentElement.classList.add('js-enabled');

  var basePrefix = typeof window.ASI_BASE === 'string' ? window.ASI_BASE : '';

  /* Make folder-based clean URLs work even when opened via file:// on Windows */
  function initFileProtocolLinks() {
    if (window.location.protocol !== 'file:') return;
    document.addEventListener('click', function (e) {
      var link = e.target.closest('a[href]');
      if (!link) return;
      var href = link.getAttribute('href');
      if (!href || /^(https?:|mailto:|tel:|#|javascript:)/i.test(href)) return;
      var parts = href.split('#');
      var pathPart = parts[0];
      var hashPart = parts[1] ? '#' + parts[1] : '';
      if (pathPart.endsWith('/')) {
        e.preventDefault();
        window.location.href = pathPart + 'index.html' + hashPart;
      } else if (pathPart === '.' || pathPart === '..') {
        e.preventDefault();
        window.location.href = pathPart + '/index.html' + hashPart;
      }
    });
  }

  /* Sticky header elevation on scroll */
  function initHeaderScroll() {
    var header = document.querySelector('.site-header');
    if (!header) return;
    function update() {
      header.classList.toggle('is-scrolled', window.scrollY > 12);
    }
    update();
    window.addEventListener('scroll', update, { passive: true });
  }

  /* Accessible desktop dropdown toggle */
  function initDropdowns() {
    var dropdowns = document.querySelectorAll('.nav-dropdown');
    dropdowns.forEach(function (dd) {
      var trigger = dd.querySelector('.nav-dropdown-trigger');
      if (!trigger) return;
      trigger.addEventListener('click', function (e) {
        e.preventDefault();
        var isOpen = dd.classList.toggle('is-open');
        trigger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      });
    });

    document.addEventListener('click', function (e) {
      dropdowns.forEach(function (dd) {
        if (!dd.contains(e.target)) {
          dd.classList.remove('is-open');
          var trigger = dd.querySelector('.nav-dropdown-trigger');
          if (trigger) trigger.setAttribute('aria-expanded', 'false');
        }
      });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        dropdowns.forEach(function (dd) {
          dd.classList.remove('is-open');
          var trigger = dd.querySelector('.nav-dropdown-trigger');
          if (trigger) trigger.setAttribute('aria-expanded', 'false');
        });
      }
    });
  }

  /* Mobile navigation drawer */
  function initMobileNav() {
    var toggle = document.querySelector('.menu-toggle');
    var drawer = document.querySelector('.mobile-nav');
    if (!toggle || !drawer) return;

    var closeBtns = drawer.querySelectorAll('[data-close-drawer]');

    function open() {
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      toggle.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
    }

    function close() {
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }

    toggle.addEventListener('click', open);
    closeBtns.forEach(function (btn) {
      btn.addEventListener('click', close);
    });

    drawer.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', close);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
        close();
      }
    });
  }

  /* FAQ Accordions */
  function initFaq() {
    var items = document.querySelectorAll('.faq-item');
    items.forEach(function (item) {
      var btn = item.querySelector('.faq-question');
      if (!btn) return;
      btn.addEventListener('click', function () {
        var isOpen = item.classList.contains('is-open');
        var list = item.closest('.faq-list');
        if (list) {
          list.querySelectorAll('.faq-item.is-open').forEach(function (other) {
            if (other !== item) {
              other.classList.remove('is-open');
              var ob = other.querySelector('.faq-question');
              if (ob) ob.setAttribute('aria-expanded', 'false');
            }
          });
        }
        item.classList.toggle('is-open', !isOpen);
        btn.setAttribute('aria-expanded', !isOpen ? 'true' : 'false');
      });
    });
  }

  /* Scroll Reveal Observer */
  function initReveal() {
    var targets = document.querySelectorAll('[data-reveal]');
    if (!targets.length) return;

    var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !('IntersectionObserver' in window)) {
      targets.forEach(function (el) {
        el.classList.add('is-revealed');
      });
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });

    targets.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* Package category filter tabs on services/index.html or homepage */
  function initFilterTabs() {
    var bars = document.querySelectorAll('[data-filter-bar]');
    bars.forEach(function (bar) {
      var targetSelector = bar.getAttribute('data-filter-bar');
      var container = document.querySelector(targetSelector);
      if (!container) return;
      var items = container.querySelectorAll('[data-category]');
      var buttons = bar.querySelectorAll('[data-filter]');

      buttons.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var filter = btn.getAttribute('data-filter');
          buttons.forEach(function (b) {
            b.classList.toggle('is-active', b === btn);
          });
          items.forEach(function (item) {
            var cat = item.getAttribute('data-category');
            var show = filter === 'all' || cat === filter;
            item.style.display = show ? '' : 'none';
          });
        });
      });
    });
  }

  /* Contact Form -> WhatsApp handoff */
  function initContactForm() {
    var form = document.getElementById('contactForm');
    if (!form) return;
    var status = document.getElementById('contactFormStatus');

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = form.querySelector('#contactName').value.trim();
      var email = form.querySelector('#contactEmail').value.trim();
      var phone = form.querySelector('#contactPhone').value.trim();
      var service = form.querySelector('#contactService').value;
      var message = form.querySelector('#contactMessage').value.trim();

      var errors = [];
      if (name.length < 2) errors.push('Please enter your full name.');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push('Please enter a valid email address.');
      if (message.length < 10) errors.push('Please describe your project or inquiry (at least 10 characters).');

      if (errors.length) {
        if (status) {
          status.className = 'notice-box notice-box-error';
          status.innerHTML = '<strong>Please fix the following:</strong> ' + errors.join(' ');
          status.hidden = false;
        }
        return;
      }

      var waMsg = [
        'Hello Asi Digital, I have a new inquiry from the website:',
        '',
        'Name: ' + name,
        'Email: ' + email,
        phone ? 'WhatsApp / Phone: ' + phone : null,
        'Service Interested In: ' + service,
        '',
        'Message:',
        message
      ].filter(Boolean).join('\n');

      var url = window.ASI_SERVICES
        ? window.ASI_SERVICES.buildWhatsAppUrl(waMsg)
        : 'https://wa.me/923463008804?text=' + encodeURIComponent(waMsg);

      if (status) {
        status.className = 'notice-box notice-box-success';
        status.innerHTML = '<strong>Message ready for WhatsApp.</strong> Click below to open WhatsApp and send your inquiry directly to Asi Digital (+92 346 3008804).<div style="margin-top:12px;"><a class="btn btn-whatsapp btn-sm" href="' + url + '" target="_blank" rel="noopener noreferrer">Send Inquiry on WhatsApp</a></div>';
        status.hidden = false;
      }

      if (window.asiToast) {
        window.asiToast('Inquiry formatted for WhatsApp.', url, 'Open WhatsApp');
      }
    });
  }

  /* Toast utility */
  function showToast(message, linkHref, linkLabel) {
    var container = document.querySelector('.toast-container');
    if (!container) {
      container = document.createElement('div');
      container.className = 'toast-container';
      container.setAttribute('aria-live', 'polite');
      document.body.appendChild(container);
    }

    var toast = document.createElement('div');
    toast.className = 'toast';
    var textSpan = document.createElement('span');
    textSpan.textContent = message;
    toast.appendChild(textSpan);

    if (linkHref && linkLabel) {
      var a = document.createElement('a');
      a.href = linkHref;
      if (/^https?:\/\//i.test(linkHref)) {
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
      }
      a.textContent = linkLabel;
      toast.appendChild(a);
    }

    container.appendChild(toast);
    setTimeout(function () {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      toast.style.transition = 'opacity 220ms ease, transform 220ms ease';
      setTimeout(function () {
        if (toast.parentNode) toast.parentNode.removeChild(toast);
      }, 240);
    }, 3600);
  }

  /* Update footer year */
  function initYear() {
    var year = new Date().getFullYear();
    document.querySelectorAll('[data-current-year]').forEach(function (el) {
      el.textContent = String(year);
    });
  }

  /* Global Add-to-Cart button hook */
  function initQuickAddButtons() {
    document.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-add-package]');
      if (!btn) return;
      e.preventDefault();
      var pkgId = btn.getAttribute('data-add-package');
      var redirect = btn.getAttribute('data-redirect-cart') === 'true';
      if (!window.ASI_CART) return;
      var added = window.ASI_CART.addItem(pkgId, 1);
      if (added) {
        if (redirect) {
          window.location.href = (window.location.protocol === 'file:')
            ? basePrefix + 'cart/index.html'
            : basePrefix + 'cart/';
        } else {
          showToast(
            'Added "' + added.label + '" to your cart.',
            (window.location.protocol === 'file:' ? basePrefix + 'cart/index.html' : basePrefix + 'cart/'),
            'View Cart'
          );
        }
      }
    });
  }

  window.asiToast = showToast;

  document.addEventListener('DOMContentLoaded', function () {
    initFileProtocolLinks();
    initHeaderScroll();
    initDropdowns();
    initMobileNav();
    initFaq();
    initReveal();
    initFilterTabs();
    initContactForm();
    initQuickAddButtons();
    initYear();
  });
})();
