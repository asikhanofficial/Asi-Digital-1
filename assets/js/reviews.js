/* ==========================================================================
   Asi Digital — Customer Review Submission System
   No fake reviews. Unverified submissions are never published automatically.
   Validates input, formats a WhatsApp review message, and offers optional
   private local-browser preview only.
   ========================================================================== */
(function () {
  'use strict';

  var PREVIEW_KEY = 'asi_digital_review_previews_v1';

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function loadLocalPreviews() {
    try {
      var raw = localStorage.getItem(PREVIEW_KEY);
      var parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function saveLocalPreview(review) {
    var list = loadLocalPreviews();
    list.unshift(review);
    try {
      localStorage.setItem(PREVIEW_KEY, JSON.stringify(list.slice(0, 6)));
    } catch (e) {
      // Ignore storage error
    }
  }

  function starsSvg(count) {
    var out = '';
    for (var i = 1; i <= 5; i++) {
      var fill = i <= count ? 'currentColor' : 'none';
      out += '<svg width="16" height="16" viewBox="0 0 24 24" fill="' + fill + '" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>';
    }
    return out;
  }

  function renderLocalPreviews() {
    var wrap = document.getElementById('localReviewPreviewArea');
    if (!wrap) return;
    var list = loadLocalPreviews();
    if (!list.length) {
      wrap.innerHTML = '';
      wrap.hidden = true;
      return;
    }

    wrap.hidden = false;
    wrap.innerHTML =
      '<div class="local-preview-banner">' +
        '<span><strong>Private browser preview:</strong> The draft below is saved only in your browser and is not publicly published until verified and added manually by Asi Digital.</span>' +
        '<button type="button" class="btn btn-secondary btn-sm" id="clearLocalPreviewsBtn">Clear Preview</button>' +
      '</div>' +
      '<div class="reviews-grid">' +
        list.map(function (r) {
          return (
            '<article class="review-card">' +
              '<div class="review-stars" aria-label="' + r.rating + ' out of 5 stars">' + starsSvg(r.rating) + '</div>' +
              '<div class="review-card-title">' + escapeHtml(r.title) + '</div>' +
              '<p>' + escapeHtml(r.text) + '</p>' +
              '<div class="review-card-foot">' +
                '<span class="review-card-author">' + escapeHtml(r.name) + '</span>' +
                '<span class="meta-line"><span>' + escapeHtml(r.service) + '</span><span class="meta-sep">·</span><span>' + escapeHtml(r.date) + '</span><span class="meta-sep">·</span><span>Local preview</span></span>' +
              '</div>' +
            '</article>'
          );
        }).join('') +
      '</div>';

    var clearBtn = document.getElementById('clearLocalPreviewsBtn');
    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        try { localStorage.removeItem(PREVIEW_KEY); } catch (e) {}
        renderLocalPreviews();
      });
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    renderLocalPreviews();

    var modal = document.getElementById('reviewModal');
    var form = document.getElementById('reviewForm');
    if (!modal || !form) return;

    var openBtns = document.querySelectorAll('[data-open-review-modal]');
    var closeBtns = modal.querySelectorAll('[data-close-review-modal]');
    var starBtns = modal.querySelectorAll('.star-btn');
    var ratingInput = document.getElementById('reviewRating');
    var ratingText = document.getElementById('reviewRatingLabel');
    var resultBox = document.getElementById('reviewSubmitResult');

    var selectedRating = 0;

    function updateStars(val) {
      starBtns.forEach(function (btn) {
        var score = parseInt(btn.getAttribute('data-star'), 10);
        btn.classList.toggle('is-active', score <= val);
        btn.setAttribute('aria-checked', score === val ? 'true' : 'false');
      });
      if (ratingText) {
        ratingText.textContent = val ? val + ' out of 5 stars selected' : 'Click or tap a star to rate';
      }
    }

    starBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        selectedRating = parseInt(btn.getAttribute('data-star'), 10);
        ratingInput.value = String(selectedRating);
        updateStars(selectedRating);
      });
      btn.addEventListener('mouseenter', function () {
        var hoverVal = parseInt(btn.getAttribute('data-star'), 10);
        updateStars(hoverVal);
      });
      btn.addEventListener('mouseleave', function () {
        updateStars(selectedRating);
      });
    });

    function openModal() {
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      var firstInput = form.querySelector('#revName');
      if (firstInput) setTimeout(function () { firstInput.focus(); }, 60);
    }

    function closeModal() {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    openBtns.forEach(function (btn) {
      btn.addEventListener('click', openModal);
    });

    closeBtns.forEach(function (btn) {
      btn.addEventListener('click', closeModal);
    });

    modal.addEventListener('click', function (e) {
      if (e.target === modal) closeModal();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal.classList.contains('is-open')) {
        closeModal();
      }
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var name = document.getElementById('revName').value.trim();
      var email = document.getElementById('revEmail').value.trim();
      var service = document.getElementById('revService').value;
      var title = document.getElementById('revTitle').value.trim();
      var text = document.getElementById('revText').value.trim();
      var savePreview = document.getElementById('revSavePreview') ? document.getElementById('revSavePreview').checked : false;

      var errors = [];
      if (name.length < 2) errors.push('Please enter your name.');
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push('Please enter a valid email address or leave it blank.');
      if (!service) errors.push('Please select the service you used.');
      if (selectedRating < 1 || selectedRating > 5) errors.push('Please select a star rating from 1 to 5.');
      if (title.length < 3) errors.push('Please enter a short review title.');
      if (text.length < 15) errors.push('Please write at least 15 characters describing your experience.');

      if (errors.length) {
        resultBox.className = 'notice-box notice-box-error';
        resultBox.innerHTML = '<strong>Please check your review:</strong> ' + errors.join(' ');
        resultBox.hidden = false;
        return;
      }

      var message = [
        'Hello Asi Digital, I would like to submit a customer review:',
        '',
        'Customer Name: ' + name,
        email ? 'Email: ' + email : null,
        'Service Used: ' + service,
        'Star Rating: ' + selectedRating + ' / 5',
        'Review Title: ' + title,
        '',
        'Review:',
        text
      ].filter(Boolean).join('\n');

      var waUrl = window.ASI_SERVICES
        ? window.ASI_SERVICES.buildWhatsAppUrl(message)
        : 'https://wa.me/923463008804?text=' + encodeURIComponent(message);

      if (savePreview) {
        saveLocalPreview({
          name: name,
          service: service,
          rating: selectedRating,
          title: title,
          text: text,
          date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
        });
        renderLocalPreviews();
      }

      resultBox.className = 'notice-box notice-box-success';
      resultBox.innerHTML =
        '<strong>Thank you — WhatsApp is ready to open.</strong> Your review will be sent to Asi Digital only after you press send in WhatsApp. Reviews are published only after verification.' +
        '<div style="margin-top:12px;"><a class="btn btn-whatsapp btn-sm" href="' + waUrl + '" target="_blank" rel="noopener noreferrer">Send Review via WhatsApp</a></div>';
      resultBox.hidden = false;

      form.reset();
      selectedRating = 0;
      ratingInput.value = '';
      updateStars(0);
    });
  });
})();
