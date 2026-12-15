/* ==========================================================================
   Asi Digital AI Assistant — Rule-Based FAQ Chatbot
   Note: Not connected to a live AI API. Provides instant answers from
   predefined FAQ data and exact service pricing.
   STRICT RULE: Does NOT expose payment account details globally.
   ========================================================================== */
(function () {
  'use strict';

  var basePrefix = typeof window.ASI_BASE === 'string' ? window.ASI_BASE : '';

  var QUICK_QUESTIONS = [
    'Services & pricing',
    'How to order',
    'Payment instructions',
    'WhatsApp contact',
    'GBP verification'
  ];

  function pageLink(path) {
    return (window.location.protocol === 'file:') ? basePrefix + path + 'index.html' : basePrefix + path;
  }

  function getReply(input) {
    var q = input.toLowerCase();

    if (/price|pricing|cost|rate|package|how much|service/.test(q)) {
      return (
        'Here is our exact pricing in USD:\n\n' +
        '• Citation Building: 30 ($5), 100 ($15), 150 ($20), 200 ($25), 350 ($40)\n' +
        '• Google Entity Stacking: 30 Properties ($50)\n' +
        '• Google Maps Pins: 10,000 Pins ($15)\n' +
        '• Web 2.0 Backlinks: 100 Backlinks ($20)\n' +
        '• Social Bookmarking: 100 Bookmarks ($20)\n' +
        '• Website Development: 1 Page ($50), 5 Pages ($100), 8–15 Pages ($200)\n' +
        '• Google Business Profile: Creation & Verification ($100)\n\n' +
        'Browse all packages on our Services page: ' + pageLink('services/')
      );
    }

    if (/citation|directory|nap/.test(q)) {
      return (
        'Citation Building packages:\n' +
        '• 30 Citations — $5\n' +
        '• 100 Citations — $15\n' +
        '• 150 Citations — $20\n' +
        '• 200 Citations — $25\n' +
        '• 350 Citations — $40\n\n' +
        'All listings focus on consistent Name, Address, and Phone details across directories.'
      );
    }

    if (/entity|stack/.test(q)) {
      return 'Our Google Entity Stacking package builds 30 interlinked branded properties for $50 to reinforce your business identity online.';
    }

    if (/map|pin/.test(q)) {
      return 'Our Google Maps Pins / Map Backlinks package delivers 10,000 geo-referenced map pins for $15.';
    }

    if (/web 2|backlink/.test(q)) {
      return 'Our Web 2.0 Backlinks package includes 100 placements for $20 with a detailed spreadsheet report.';
    }

    if (/bookmark/.test(q)) {
      return 'Our Social Bookmarking package provides 100 bookmark submissions for $20.';
    }

    if (/website|web dev|page/.test(q)) {
      return (
        'Website Development packages:\n' +
        '• 1 Page Normal Website — $50\n' +
        '• 5 Pages Website — $100\n' +
        '• 8–15 Pages Website — $200\n\n' +
        'Every site is responsive, clean, and built for both desktop and mobile devices.'
      );
    }

    if (/gbp|google business|verify|verification/.test(q)) {
      return (
        'Google Business Profile Creation and Verification assistance is $100.\n\n' +
        'Important: Asi Digital does not guarantee Google approval or verification. Final outcomes depend entirely on business eligibility and Google policies.'
      );
    }

    if (/pay|payment|payoneer|binance|transfer|account/.test(q)) {
      return (
        'For security and order accuracy, payment instructions are shown exclusively on the dedicated Payment Page after you place an order through Checkout.\n\n' +
        '1. Add your service package(s) to the Cart.\n' +
        '2. Complete Checkout with your order details.\n' +
        '3. You will be redirected to the Payment Page with your Order ID and instructions.\n\n' +
        'Note: Payments are not verified automatically; you will confirm your payment screenshot manually on WhatsApp.'
      );
    }

    if (/order|buy|cart|checkout|start/.test(q)) {
      return (
        'Ordering takes 4 quick steps:\n' +
        '1. Choose a service package and click Add to Cart.\n' +
        '2. Open your Cart to review quantities and total in USD.\n' +
        '3. Submit your details on the Checkout page to generate an Order ID.\n' +
        '4. Follow the instructions on the dedicated Payment Page and confirm on WhatsApp (+92 346 3008804).'
      );
    }

    if (/whatsapp|contact|phone|number|support|talk/.test(q)) {
      return 'You can message Asi Digital directly on WhatsApp at +92 346 3008804 (https://wa.me/923463008804) or use our Contact page.';
    }

    if (/review|feedback|rating/.test(q)) {
      return 'You can click "Write a Review" in the Reviews section on our homepage to rate your experience (1–5 stars) and send it to Asi Digital via WhatsApp. Reviews are published only after verification.';
    }

    return (
      'I am the Asi Digital FAQ Assistant (rule-based, not a live AI API). I can help with:\n' +
      '• Services & exact USD pricing\n' +
      '• How to order through Cart & Checkout\n' +
      '• Payment instructions policy\n' +
      '• Google Business Profile policy\n' +
      '• WhatsApp contact (+92 346 3008804)\n\n' +
      'Tap a quick question below or message us directly on WhatsApp.'
    );
  }

  document.addEventListener('DOMContentLoaded', function () {
    var toggleBtn = document.querySelector('[data-chatbot-toggle]');
    var panel = document.getElementById('asiChatbotPanel');
    var closeBtn = document.querySelector('[data-chatbot-close]');
    var messagesEl = document.getElementById('chatbotMessages');
    var quickEl = document.getElementById('chatbotQuick');
    var form = document.getElementById('chatbotForm');
    var input = document.getElementById('chatbotInput');

    if (!toggleBtn || !panel || !messagesEl || !form || !input) return;

    function addMessage(text, role) {
      var div = document.createElement('div');
      div.className = 'chat-msg ' + (role === 'user' ? 'chat-msg-user' : 'chat-msg-bot');
      div.textContent = text;
      messagesEl.appendChild(div);
      messagesEl.scrollTop = messagesEl.scrollHeight;
    }

    function handleQuery(text) {
      var clean = text.trim();
      if (!clean) return;
      addMessage(clean, 'user');
      var reply = getReply(clean);
      setTimeout(function () {
        addMessage(reply, 'bot');
      }, 180);
    }

    /* Seed welcome message once */
    addMessage(
      'Welcome to Asi Digital. I am a rule-based FAQ assistant (no live AI API). Ask about our services, exact pricing, ordering steps, or WhatsApp contact.',
      'bot'
    );

    if (quickEl) {
      QUICK_QUESTIONS.forEach(function (label) {
        var chip = document.createElement('button');
        chip.type = 'button';
        chip.className = 'quick-chip';
        chip.textContent = label;
        chip.addEventListener('click', function () {
          handleQuery(label);
        });
        quickEl.appendChild(chip);
      });
    }

    function openChat() {
      panel.classList.add('is-open');
      panel.setAttribute('aria-hidden', 'false');
      toggleBtn.setAttribute('aria-expanded', 'true');
      setTimeout(function () { input.focus(); }, 60);
    }

    function closeChat() {
      panel.classList.remove('is-open');
      panel.setAttribute('aria-hidden', 'true');
      toggleBtn.setAttribute('aria-expanded', 'false');
    }

    toggleBtn.addEventListener('click', function () {
      if (panel.classList.contains('is-open')) {
        closeChat();
      } else {
        openChat();
      }
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', closeChat);
    }

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && panel.classList.contains('is-open')) {
        closeChat();
      }
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var val = input.value;
      input.value = '';
      handleQuery(val);
    });
  });
})();
