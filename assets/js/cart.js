/* ==========================================================================
   Asi Digital — Shopping Cart Module (localStorage + Accurate USD Math)
   ========================================================================== */
(function (global) {
  'use strict';

  var STORAGE_KEY = 'asi_digital_cart_v1';
  var basePrefix = typeof global.ASI_BASE === 'string' ? global.ASI_BASE : '';

  function readCart() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      var parsed = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(parsed)) return [];
      return parsed.filter(function (entry) {
        return entry && entry.packageId && global.ASI_SERVICES && global.ASI_SERVICES.getPackageById(entry.packageId);
      });
    } catch (e) {
      return [];
    }
  }

  function writeCart(items) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (e) {
      // Storage unavailable
    }
    syncHeaderBadges();
  }

  function getDetailedItems() {
    var raw = readCart();
    return raw.map(function (entry) {
      var pkg = global.ASI_SERVICES.getPackageById(entry.packageId);
      var qty = Math.max(1, Math.min(50, parseInt(entry.quantity, 10) || 1));
      return {
        packageId: pkg.id,
        serviceId: pkg.serviceId,
        serviceName: pkg.serviceName,
        label: pkg.label,
        unitPrice: pkg.price,
        quantity: qty,
        lineTotal: pkg.price * qty
      };
    });
  }

  function getCount() {
    return getDetailedItems().reduce(function (sum, item) {
      return sum + item.quantity;
    }, 0);
  }

  function getTotal() {
    return getDetailedItems().reduce(function (sum, item) {
      return sum + item.lineTotal;
    }, 0);
  }

  function addItem(packageId, qty) {
    if (!global.ASI_SERVICES) return null;
    var pkg = global.ASI_SERVICES.getPackageById(packageId);
    if (!pkg) return null;

    var amount = Math.max(1, parseInt(qty, 10) || 1);
    var items = readCart();
    var existing = null;
    for (var i = 0; i < items.length; i++) {
      if (items[i].packageId === packageId) {
        existing = items[i];
        break;
      }
    }

    if (existing) {
      existing.quantity = Math.min(50, (parseInt(existing.quantity, 10) || 1) + amount);
    } else {
      items.push({ packageId: packageId, quantity: amount });
    }

    writeCart(items);
    return pkg;
  }

  function updateQuantity(packageId, quantity) {
    var q = parseInt(quantity, 10) || 0;
    var items = readCart();
    if (q <= 0) {
      items = items.filter(function (item) {
        return item.packageId !== packageId;
      });
    } else {
      items.forEach(function (item) {
        if (item.packageId === packageId) {
          item.quantity = Math.min(50, q);
        }
      });
    }
    writeCart(items);
  }

  function removeItem(packageId) {
    var items = readCart().filter(function (item) {
      return item.packageId !== packageId;
    });
    writeCart(items);
  }

  function clearCart() {
    writeCart([]);
  }

  function syncHeaderBadges() {
    var count = getCount();
    document.querySelectorAll('[data-cart-count]').forEach(function (badge) {
      badge.textContent = String(count);
      badge.classList.toggle('is-empty', count === 0);
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderCartPage() {
    var listEl = document.getElementById('cartItemsContainer');
    var summaryEl = document.getElementById('cartSummaryContainer');
    if (!listEl || !summaryEl) return;

    var items = getDetailedItems();
    var formatUSD = global.ASI_SERVICES.formatUSD;
    var servicesHref = (window.location.protocol === 'file:') ? basePrefix + 'services/index.html' : basePrefix + 'services/';
    var checkoutHref = (window.location.protocol === 'file:') ? basePrefix + 'checkout/index.html' : basePrefix + 'checkout/';

    if (!items.length) {
      listEl.innerHTML =
        '<div style="text-align:center; padding: 36px 16px;">' +
        '<h3 style="margin-bottom: 10px;">Your cart is empty</h3>' +
        '<p style="max-width:44ch; margin: 0 auto 24px;">Browse our SEO, local visibility, backlink, and website development packages to start your order.</p>' +
        '<a href="' + servicesHref + '" class="btn btn-primary">Explore Services</a>' +
        '</div>';

      summaryEl.innerHTML =
        '<h3>Order Summary</h3>' +
        '<div class="summary-row"><span>Selected Packages</span><span class="tabular-nums">0</span></div>' +
        '<div class="summary-row"><span>Subtotal</span><span class="tabular-nums">$0</span></div>' +
        '<div class="summary-row summary-total"><span>Total (USD)</span><span>$0</span></div>' +
        '<p style="font-size:0.85rem; margin-top:16px;">Add at least one package to proceed to checkout.</p>';
      return;
    }

    var rowsHtml = items.map(function (item) {
      return (
        '<div class="cart-row" data-row-id="' + escapeHtml(item.packageId) + '">' +
          '<div>' +
            '<div class="cart-row-title">' + escapeHtml(item.serviceName) + '</div>' +
            '<div class="cart-row-sub">' + escapeHtml(item.label) + ' · ' + formatUSD(item.unitPrice) + ' each</div>' +
          '</div>' +
          '<div class="qty-control" aria-label="Quantity for ' + escapeHtml(item.label) + '">' +
            '<button type="button" class="qty-btn" data-qty-dec="' + escapeHtml(item.packageId) + '" aria-label="Decrease quantity">−</button>' +
            '<span class="qty-value">' + item.quantity + '</span>' +
            '<button type="button" class="qty-btn" data-qty-inc="' + escapeHtml(item.packageId) + '" aria-label="Increase quantity">+</button>' +
          '</div>' +
          '<div class="cart-line-total">' + formatUSD(item.lineTotal) + '</div>' +
          '<button type="button" class="btn-remove" data-remove-id="' + escapeHtml(item.packageId) + '">Remove</button>' +
        '</div>'
      );
    }).join('');

    listEl.innerHTML = '<div class="cart-list">' + rowsHtml + '</div>' +
      '<div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-top:24px; padding-top:18px; border-top:1px solid var(--border);">' +
        '<a href="' + servicesHref + '" class="text-link">← Continue browsing services</a>' +
        '<button type="button" class="btn btn-secondary btn-sm" id="clearCartBtn">Clear Cart</button>' +
      '</div>';

    var total = getTotal();
    var count = getCount();

    summaryEl.innerHTML =
      '<h3>Order Summary</h3>' +
      '<div class="summary-row"><span>Items</span><span class="tabular-nums">' + count + '</span></div>' +
      '<div class="summary-row"><span>Subtotal</span><span class="tabular-nums">' + formatUSD(total) + '</span></div>' +
      '<div class="summary-row summary-total"><span>Total (USD)</span><span>' + formatUSD(total) + '</span></div>' +
      '<div style="margin-top:24px; display:flex; flex-direction:column; gap:10px;">' +
        '<a href="' + checkoutHref + '" class="btn btn-primary btn-block">Proceed to Checkout</a>' +
      '</div>' +
      '<p style="font-size:0.8125rem; color:var(--muted); margin-top:14px;">All prices are in USD. You will review your details and place your order on the next page.</p>';

    listEl.querySelectorAll('[data-qty-dec]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-qty-dec');
        var item = items.filter(function (x) { return x.packageId === id; })[0];
        if (item) {
          updateQuantity(id, item.quantity - 1);
          renderCartPage();
        }
      });
    });

    listEl.querySelectorAll('[data-qty-inc]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-qty-inc');
        var item = items.filter(function (x) { return x.packageId === id; })[0];
        if (item) {
          updateQuantity(id, item.quantity + 1);
          renderCartPage();
        }
      });
    });

    listEl.querySelectorAll('[data-remove-id]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        removeItem(btn.getAttribute('data-remove-id'));
        renderCartPage();
      });
    });

    var clearBtn = document.getElementById('clearCartBtn');
    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        clearCart();
        renderCartPage();
      });
    }
  }

  global.ASI_CART = {
    addItem: addItem,
    updateQuantity: updateQuantity,
    removeItem: removeItem,
    clearCart: clearCart,
    getDetailedItems: getDetailedItems,
    getCount: getCount,
    getTotal: getTotal,
    syncHeaderBadges: syncHeaderBadges,
    renderCartPage: renderCartPage
  };

  document.addEventListener('DOMContentLoaded', function () {
    syncHeaderBadges();
    renderCartPage();
  });
})(window);
