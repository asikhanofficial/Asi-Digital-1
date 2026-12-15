/* ==========================================================================
   Asi Digital — Checkout Logic (NO Payment Options Shown Here)
   Generates unique order reference, saves to localStorage, redirects to /payment/
   ========================================================================== */
(function () {
  'use strict';

  var ORDER_KEY = 'asi_digital_active_order_v1';
  var basePrefix = typeof window.ASI_BASE === 'string' ? window.ASI_BASE : '';

  function generateOrderId() {
    var now = new Date();
    var y = now.getFullYear();
    var m = String(now.getMonth() + 1).padStart(2, '0');
    var d = String(now.getDate()).padStart(2, '0');
    var chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    var rand = '';
    for (var i = 0; i < 4; i++) {
      rand += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return 'ASI-' + y + m + d + '-' + rand;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  document.addEventListener('DOMContentLoaded', function () {
    var form = document.getElementById('checkoutForm');
    var summaryEl = document.getElementById('checkoutSummary');
    var emptyEl = document.getElementById('checkoutEmptyState');
    var layoutEl = document.getElementById('checkoutLayout');
    if (!form || !summaryEl || !window.ASI_CART || !window.ASI_SERVICES) return;

    var items = window.ASI_CART.getDetailedItems();
    var formatUSD = window.ASI_SERVICES.formatUSD;

    if (!items.length) {
      if (emptyEl) emptyEl.hidden = false;
      if (layoutEl) layoutEl.hidden = true;
      return;
    }

    if (emptyEl) emptyEl.hidden = true;
    if (layoutEl) layoutEl.hidden = false;

    var total = window.ASI_CART.getTotal();

    var rowsHtml = items.map(function (item) {
      return (
        '<div class="summary-row">' +
          '<div>' +
            '<div style="font-weight:700; color:var(--ink);">' + escapeHtml(item.serviceName) + '</div>' +
            '<div style="font-size:0.8125rem; color:var(--muted);">' + escapeHtml(item.label) + ' × ' + item.quantity + '</div>' +
          '</div>' +
          '<span class="tabular-nums" style="font-weight:700; color:var(--ink);">' + formatUSD(item.lineTotal) + '</span>' +
        '</div>'
      );
    }).join('');

    summaryEl.innerHTML =
      '<h3>Order Summary</h3>' +
      rowsHtml +
      '<div class="summary-row summary-total"><span>Total (USD)</span><span>' + formatUSD(total) + '</span></div>' +
      '<p style="font-size:0.8125rem; color:var(--muted); margin-top:16px;">After placing your order, you will be redirected to the dedicated Payment Page with your unique order reference and instructions.</p>';

    function setFieldError(id, msg) {
      var input = document.getElementById(id);
      var field = input ? input.closest('.form-field') : null;
      var err = field ? field.querySelector('.form-error') : null;
      if (field) field.classList.toggle('field-invalid', Boolean(msg));
      if (err) err.textContent = msg || '';
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var fullName = document.getElementById('chkName').value.trim();
      var email = document.getElementById('chkEmail').value.trim();
      var whatsapp = document.getElementById('chkWhatsapp').value.trim();
      var website = document.getElementById('chkWebsite').value.trim();
      var business = document.getElementById('chkBusiness').value.trim();
      var requirements = document.getElementById('chkRequirements').value.trim();

      var valid = true;

      if (fullName.length < 2) {
        setFieldError('chkName', 'Please enter your full name.');
        valid = false;
      } else {
        setFieldError('chkName', '');
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setFieldError('chkEmail', 'Please enter a valid email address.');
        valid = false;
      } else {
        setFieldError('chkEmail', '');
      }

      if (whatsapp.replace(/\D/g, '').length < 7) {
        setFieldError('chkWhatsapp', 'Please enter a valid WhatsApp number with country code.');
        valid = false;
      } else {
        setFieldError('chkWhatsapp', '');
      }

      if (website && !/^(https?:\/\/)?[^\s.]+\.[^\s]{2,}/i.test(website)) {
        setFieldError('chkWebsite', 'Please enter a valid website URL or leave blank.');
        valid = false;
      } else {
        setFieldError('chkWebsite', '');
      }

      if (requirements.length < 5) {
        setFieldError('chkRequirements', 'Please briefly share your target URLs, location, or order requirements.');
        valid = false;
      } else {
        setFieldError('chkRequirements', '');
      }

      if (!valid) return;

      var latestItems = window.ASI_CART.getDetailedItems();
      if (!latestItems.length) {
        if (emptyEl) emptyEl.hidden = false;
        if (layoutEl) layoutEl.hidden = true;
        return;
      }

      var latestTotal = window.ASI_CART.getTotal();
      var order = {
        orderId: generateOrderId(),
        createdAt: new Date().toISOString(),
        customer: {
          fullName: fullName,
          email: email,
          whatsapp: whatsapp,
          website: website,
          business: business,
          requirements: requirements
        },
        items: latestItems,
        totalUSD: latestTotal,
        status: 'awaiting_payment_confirmation'
      };

      try {
        localStorage.setItem(ORDER_KEY, JSON.stringify(order));
      } catch (err) {
        // Fallback if storage fails
        if (window.asiToast) {
          window.asiToast('Unable to save order in this browser. Please allow local storage and try again.');
        }
        return;
      }

      window.ASI_CART.clearCart();

      var paymentHref = (window.location.protocol === 'file:')
        ? basePrefix + 'payment/index.html'
        : basePrefix + 'payment/';
      window.location.href = paymentHref;
    });
  });
})();
