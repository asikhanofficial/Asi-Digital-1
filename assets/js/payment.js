/* ==========================================================================
   Asi Digital — Dedicated Payment Page Module
   STRICT LOCATION: Payoneer & Binance Pay details appear ONLY on /payment/
   and ONLY after a customer places an order.
   ========================================================================== */
(function () {
  'use strict';

  var ORDER_KEY = 'asi_digital_active_order_v1';
  var PAYONEER_EMAIL = 'asifk8833@gmail.com';
  var BINANCE_PAY_UID = '535667359';

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function loadActiveOrder() {
    try {
      var raw = localStorage.getItem(ORDER_KEY);
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      if (!parsed || !parsed.orderId || !Array.isArray(parsed.items) || !parsed.items.length) {
        return null;
      }
      return parsed;
    } catch (e) {
      return null;
    }
  }

  function copyToClipboard(text, btn) {
    var original = btn.textContent;
    function done() {
      btn.textContent = 'Copied';
      setTimeout(function () { btn.textContent = original; }, 1800);
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(function () {
        fallbackCopy(text, done);
      });
    } else {
      fallbackCopy(text, done);
    }
  }

  function fallbackCopy(text, done) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      done();
    } catch (e) {
      // Ignore
    }
    document.body.removeChild(ta);
  }

  document.addEventListener('DOMContentLoaded', function () {
    var noOrderEl = document.getElementById('paymentNoOrder');
    var activeEl = document.getElementById('paymentActiveOrder');
    if (!noOrderEl || !activeEl || !window.ASI_SERVICES) return;

    var order = loadActiveOrder();
    if (!order) {
      noOrderEl.hidden = false;
      activeEl.hidden = true;
      return;
    }

    noOrderEl.hidden = true;
    activeEl.hidden = false;

    var formatUSD = window.ASI_SERVICES.formatUSD;
    var selectedMethod = 'payoneer';

    var orderIdEl = document.getElementById('payOrderId');
    var summaryEl = document.getElementById('payOrderSummary');
    var methodBoxEl = document.getElementById('paymentMethodDetails');
    var methodBtns = document.querySelectorAll('[data-pay-method]');
    var txnInput = document.getElementById('payTxnRef');
    var confirmBtn = document.getElementById('confirmPaymentWaBtn');
    var confirmHint = document.getElementById('paymentConfirmNotice');

    if (orderIdEl) orderIdEl.textContent = order.orderId;

    var itemsHtml = order.items.map(function (item) {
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

    if (summaryEl) {
      summaryEl.innerHTML =
        '<h3>Order Details</h3>' +
        '<div style="font-size:0.875rem; color:var(--muted); margin-bottom:14px;">' +
          '<div><strong style="color:var(--ink);">Order ID:</strong> ' + escapeHtml(order.orderId) + '</div>' +
          '<div><strong style="color:var(--ink);">Customer:</strong> ' + escapeHtml(order.customer.fullName) + '</div>' +
          '<div><strong style="color:var(--ink);">Email:</strong> ' + escapeHtml(order.customer.email) + '</div>' +
          '<div><strong style="color:var(--ink);">WhatsApp:</strong> ' + escapeHtml(order.customer.whatsapp) + '</div>' +
          (order.customer.business ? '<div><strong style="color:var(--ink);">Business:</strong> ' + escapeHtml(order.customer.business) + '</div>' : '') +
          (order.customer.website ? '<div><strong style="color:var(--ink);">Website:</strong> ' + escapeHtml(order.customer.website) + '</div>' : '') +
        '</div>' +
        itemsHtml +
        '<div class="summary-row summary-total"><span>Total Due (USD)</span><span>' + formatUSD(order.totalUSD) + '</span></div>';
    }

    function renderMethodInstructions() {
      if (!methodBoxEl) return;
      if (selectedMethod === 'payoneer') {
        methodBoxEl.innerHTML =
          '<h4 style="margin-bottom:6px;">Payoneer Payment Instructions</h4>' +
          '<p style="font-size:0.9rem; margin-bottom:12px;">Send exactly <strong>' + formatUSD(order.totalUSD) + ' USD</strong> via Payoneer to the email below. Carefully verify the recipient email before sending.</p>' +
          '<div style="font-size:0.8125rem; font-weight:600; color:var(--muted);">Payoneer Email</div>' +
          '<div class="copy-value-row">' +
            '<span class="copy-value-text">' + PAYONEER_EMAIL + '</span>' +
            '<button type="button" class="btn btn-secondary btn-sm" id="copyRecipientBtn">Copy Email</button>' +
          '</div>' +
          '<p style="font-size:0.85rem; color:var(--muted); margin-bottom:0;">Include your Order ID <strong>' + escapeHtml(order.orderId) + '</strong> in the payment note if available. Payments are not verified automatically — please send your payment screenshot and reference ID through WhatsApp below.</p>';

        var copyBtn = document.getElementById('copyRecipientBtn');
        if (copyBtn) {
          copyBtn.addEventListener('click', function () {
            copyToClipboard(PAYONEER_EMAIL, copyBtn);
          });
        }
      } else {
        methodBoxEl.innerHTML =
          '<h4 style="margin-bottom:6px;">Binance Pay Instructions</h4>' +
          '<p style="font-size:0.9rem; margin-bottom:12px;">Send exactly <strong>' + formatUSD(order.totalUSD) + ' USD (equivalent)</strong> via Binance Pay to the UID below. Double-check the UID digits before confirming the transfer.</p>' +
          '<div style="font-size:0.8125rem; font-weight:600; color:var(--muted);">Binance Pay UID</div>' +
          '<div class="copy-value-row">' +
            '<span class="copy-value-text tabular-nums">' + BINANCE_PAY_UID + '</span>' +
            '<button type="button" class="btn btn-secondary btn-sm" id="copyRecipientBtn">Copy UID</button>' +
          '</div>' +
          '<p style="font-size:0.85rem; color:var(--muted); margin-bottom:0;">Add your Order ID <strong>' + escapeHtml(order.orderId) + '</strong> as a note if supported. Payments are verified manually — after sending, click the WhatsApp button below and attach your payment screenshot.</p>';

        var copyUidBtn = document.getElementById('copyRecipientBtn');
        if (copyUidBtn) {
          copyUidBtn.addEventListener('click', function () {
            copyToClipboard(BINANCE_PAY_UID, copyUidBtn);
          });
        }
      }
    }

    methodBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        selectedMethod = btn.getAttribute('data-pay-method');
        methodBtns.forEach(function (b) {
          b.classList.toggle('is-selected', b === btn);
          b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
        });
        renderMethodInstructions();
      });
    });

    if (confirmBtn) {
      confirmBtn.addEventListener('click', function () {
        var txnRef = txnInput ? txnInput.value.trim() : '';
        var methodLabel = selectedMethod === 'payoneer'
          ? 'Payoneer (' + PAYONEER_EMAIL + ')'
          : 'Binance Pay (UID: ' + BINANCE_PAY_UID + ')';

        var lines = [
          'Hello Asi Digital, I have placed an order and want to confirm my payment:',
          '',
          'Order ID: ' + order.orderId,
          'Customer Name: ' + order.customer.fullName,
          'Email: ' + order.customer.email,
          'WhatsApp: ' + order.customer.whatsapp
        ];

        if (order.customer.business) lines.push('Business Name: ' + order.customer.business);
        if (order.customer.website) lines.push('Website URL: ' + order.customer.website);

        lines.push('');
        lines.push('Selected Services:');
        order.items.forEach(function (item) {
          lines.push('- ' + item.serviceName + ' — ' + item.label + ' (Qty: ' + item.quantity + ') = ' + formatUSD(item.lineTotal));
        });

        lines.push('');
        lines.push('Total Amount: ' + formatUSD(order.totalUSD) + ' USD');
        lines.push('Payment Method: ' + methodLabel);
        lines.push('Transaction / Reference ID: ' + (txnRef || 'Not entered yet (will attach screenshot)'));
        lines.push('');
        lines.push('Order Requirements:');
        lines.push(order.customer.requirements);
        lines.push('');
        lines.push('I will attach my payment screenshot manually in this WhatsApp chat.');

        var waUrl = window.ASI_SERVICES.buildWhatsAppUrl(lines.join('\n'));
        if (confirmHint) {
          confirmHint.className = 'notice-box notice-box-success';
          confirmHint.innerHTML = '<strong>WhatsApp message ready.</strong> Click the link below if WhatsApp does not open automatically, then send the message and manually attach your payment screenshot.<div style="margin-top:10px;"><a class="btn btn-whatsapp btn-sm" href="' + waUrl + '" target="_blank" rel="noopener noreferrer">Open WhatsApp Confirmation</a></div>';
          confirmHint.hidden = false;
        }
        window.open(waUrl, '_blank', 'noopener,noreferrer');
      });
    }

    var startNewBtn = document.getElementById('paymentClearOrderBtn');
    if (startNewBtn) {
      startNewBtn.addEventListener('click', function () {
        try { localStorage.removeItem(ORDER_KEY); } catch (e) {}
        noOrderEl.hidden = false;
        activeEl.hidden = true;
      });
    }

    renderMethodInstructions();
  });
})();
