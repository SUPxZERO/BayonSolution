(function () {
  'use strict';

  var cfg = window.BAYON_CONFIG || {};
  var KHR_RATE = Number(cfg.khrRate) || 4050;
  var TELEGRAM_URL = cfg.telegramUrl || 'https://t.me/BayonSolution';
  var TELEGRAM_HANDLE = cfg.telegramHandle || '@BayonSolution';
  var PHONE_DISPLAY = cfg.phoneDisplay || '+855 12 888 999';
  var PHONE_HREF = cfg.phoneHref || 'tel:+85512888999';
  var LOCATION_TEXT = cfg.location || 'Toul Tom Poung, Chamkarmon, Phnom Penh, Cambodia';

  function formatUsd(amount) {
    return '$' + Number(amount).toFixed(2);
  }

  function formatKhr(usdAmount) {
    var riel = Math.round((usdAmount * KHR_RATE) / 100) * 100;
    return riel.toLocaleString('en-US') + ' ៛';
  }

  function formatRielExact(rielAmount) {
    return Math.round(rielAmount).toLocaleString('en-US') + ' ៛';
  }

  function nowTimeLabel() {
    var d = new Date();
    var hh = String(d.getHours()).padStart(2, '0');
    var mm = String(d.getMinutes()).padStart(2, '0');
    var ss = String(d.getSeconds()).padStart(2, '0');
    return hh + ':' + mm + ':' + ss;
  }

  // 1. Hydrate global BayonSolution contact points from window.BAYON_CONFIG
  function applyBayonConfig() {
    document.querySelectorAll('[data-bayon-telegram]').forEach(function (el) {
      el.textContent = TELEGRAM_HANDLE;
    });
    document.querySelectorAll('[data-bayon-telegram-link]').forEach(function (el) {
      el.setAttribute('href', TELEGRAM_URL);
    });
    document.querySelectorAll('[data-bayon-phone]').forEach(function (el) {
      el.textContent = PHONE_DISPLAY;
    });
    document.querySelectorAll('[data-bayon-phone-link]').forEach(function (el) {
      el.setAttribute('href', PHONE_HREF);
    });
    document.querySelectorAll('[data-bayon-location]').forEach(function (el) {
      el.textContent = LOCATION_TEXT;
    });
    document.querySelectorAll('[data-bayon-rate]').forEach(function (el) {
      el.textContent = KHR_RATE.toLocaleString('en-US');
    });
  }

  // 2. Mobile navigation drawer
  function initMobileNav() {
    var btn = document.getElementById('mobile-menu-btn');
    var menu = document.getElementById('mobile-menu');
    var iconOpen = document.getElementById('menu-icon-open');
    var iconClose = document.getElementById('menu-icon-close');
    if (!btn || !menu) return;

    function setOpen(open) {
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
      menu.classList.toggle('hidden', !open);
      if (iconOpen) iconOpen.classList.toggle('hidden', open);
      if (iconClose) iconClose.classList.toggle('hidden', !open);
    }

    btn.addEventListener('click', function () {
      var isOpen = btn.getAttribute('aria-expanded') === 'true';
      setOpen(!isOpen);
    });

    menu.querySelectorAll('.mobile-nav-link').forEach(function (link) {
      link.addEventListener('click', function () {
        setOpen(false);
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        btn.focus();
      }
    });
  }

  // 3. Hero Vertical Industry Selector
  function initHeroVerticalTabs() {
    var tabs = Array.prototype.slice.call(document.querySelectorAll('[data-vertical-tab]'));
    if (!tabs.length) return;

    var panel = document.getElementById('hero-promise-panel');
    var headlineEl = document.getElementById('hero-pain-headline');
    var promiseEl = document.getElementById('hero-pain-promise');
    var branchEl = document.getElementById('hero-terminal-branch');
    var subEl = document.getElementById('hero-terminal-sub');
    var badgeEl = document.getElementById('hero-terminal-badge');
    var metricsEl = document.getElementById('hero-terminal-metrics');
    var auditEl = document.getElementById('hero-terminal-audit');

    var DATA = {
      retail: {
        tabId: 'tab-retail',
        headline: 'Stop blind drawer variances and queue slowdowns during rush hour.',
        promise:
          'Scan barcodes, take split USD and Khmer Riel at 1 USD = ' +
          KHR_RATE.toLocaleString('en-US') +
          ' ៛, verify KHQR payments, and keep ringing sales locally when shop Wi-Fi drops.',
        branch: 'TTP Flagship Counter · Register 01',
        sub: 'Shift #02 · Dual-Currency Drawer',
        badge: 'LIVE SYNC',
        audit: 'Zero-deletion audit active · Daily Telegram summary',
        rows: [
          {
            title: 'Mixed-Tender Checkout',
            desc: 'Accept USD + KHR bills, give Riel change',
            tag: KHR_RATE.toLocaleString('en-US') + ' ៛',
            tone: 'plain',
          },
          {
            title: 'Void & Discount Control',
            desc: 'Manager PIN required above 5%',
            tag: 'PIN LOCKED',
            tone: 'signal',
          },
          {
            title: 'Wi-Fi Drop Protection',
            desc: 'Local encrypted receipt queue',
            tag: 'AUTO SYNC',
            tone: 'safe',
          },
        ],
      },
      pharmacy: {
        tabId: 'tab-pharmacy',
        headline: 'Control batch expiry dates and box-to-strip unit pricing across branches.',
        promise:
          'Sell full boxes, blister strips, or single tablets from one synced inventory count. Flag batches expiring within 60 days and print clear Khmer and English dosing labels.',
        branch: 'Psar Kab Ko Pharmacy · Counter 02',
        sub: 'FEFO Batch Lock · Unit Conversion Active',
        badge: 'EXPIRY GUARD',
        audit: 'Batch #KH-4091 cleared · Branch stock synced',
        rows: [
          {
            title: 'Box / Strip / Tablet Split',
            desc: 'Auto-deduct base units from warehouse',
            tag: '1 BOX = 10 STRIPS',
            tone: 'plain',
          },
          {
            title: '60-Day Expiry Alert',
            desc: 'Blocks sale of expired medical stock',
            tag: 'FEFO LOCKED',
            tone: 'signal',
          },
          {
            title: 'Khmer / English Labels',
            desc: 'Dosage instructions printed on 80mm thermal',
            tag: 'READY',
            tone: 'safe',
          },
        ],
      },
      pawn: {
        tabId: 'tab-pawn',
        headline: 'Track pawn collateral photos, exact interest schedules, and collector reminders.',
        promise:
          'Store customer ID and collateral photos on every ticket, enforce flat or reducing-balance rules, and send automated Telegram or SMS payment reminders before due dates.',
        branch: 'Olympic Pawn & Loan · Desk 01',
        sub: 'Collateral Vault · Collector Ledger',
        badge: 'REMINDERS ON',
        audit: '14 due reminders scheduled · Zero missed contracts',
        rows: [
          {
            title: 'Collateral Photo & Serial ID',
            desc: 'Moto plates, gold weight, and phone IMEI',
            tag: 'VERIFIED',
            tone: 'safe',
          },
          {
            title: 'Overdue Late-Fee Rule',
            desc: 'Flagged for collector follow-up at day 1',
            tag: 'ALERT DAY +1',
            tone: 'signal',
          },
          {
            title: 'Telegram Due Notifications',
            desc: 'Scheduled 3 days prior to maturity',
            tag: 'AUTO SEND',
            tone: 'plain',
          },
        ],
      },
    };

    function renderVertical(key) {
      var item = DATA[key] || DATA.retail;
      tabs.forEach(function (tab) {
        var active = tab.getAttribute('data-vertical-tab') === key;
        tab.setAttribute('aria-selected', active ? 'true' : 'false');
        tab.classList.toggle('bg-ink', active);
        tab.classList.toggle('text-white', active);
        tab.classList.toggle('text-ink-secondary', !active);
        tab.classList.toggle('hover:text-ink', !active);
      });

      if (panel) panel.setAttribute('aria-labelledby', item.tabId);
      if (headlineEl) headlineEl.textContent = item.headline;
      if (promiseEl) promiseEl.textContent = item.promise;
      if (branchEl) branchEl.textContent = item.branch;
      if (subEl) subEl.textContent = item.sub;
      if (badgeEl) badgeEl.textContent = item.badge;
      if (auditEl) auditEl.textContent = item.audit;

      if (metricsEl) {
        metricsEl.textContent = '';
        item.rows.forEach(function (row) {
          var rowEl = document.createElement('div');
          rowEl.className = 'p-4 flex items-center justify-between gap-4';

          var left = document.createElement('div');
          var title = document.createElement('p');
          title.className = 'text-sm font-medium text-ink';
          title.textContent = row.title;
          var desc = document.createElement('p');
          desc.className = 'text-xs text-ink-secondary';
          desc.textContent = row.desc;
          left.appendChild(title);
          left.appendChild(desc);

          var badge = document.createElement('span');
          badge.className = 'font-mono text-xs font-medium tabular-nums shrink-0';
          if (row.tone === 'signal') {
            badge.className += ' text-signal-ink bg-stone border border-rule px-2.5 py-1 rounded-full';
          } else if (row.tone === 'safe') {
            badge.className += ' text-safe bg-stone border border-rule px-2.5 py-1 rounded-full';
          } else {
            badge.className += ' text-ink';
          }
          badge.textContent = row.tag;

          rowEl.appendChild(left);
          rowEl.appendChild(badge);
          metricsEl.appendChild(rowEl);
        });
      }
    }

    tabs.forEach(function (tab, index) {
      tab.addEventListener('click', function () {
        renderVertical(tab.getAttribute('data-vertical-tab'));
      });

      tab.addEventListener('keydown', function (event) {
        var nextIndex = null;
        if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
        else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
        else if (event.key === 'Home') nextIndex = 0;
        else if (event.key === 'End') nextIndex = tabs.length - 1;

        if (nextIndex !== null) {
          event.preventDefault();
          tabs[nextIndex].focus();
          renderVertical(tabs[nextIndex].getAttribute('data-vertical-tab'));
        }
      });
    });

    renderVertical('retail');
  }

  // 4. Live Touch-POS Register + Thermal Receipt & Stock Deduction Simulator
  function initPosSimulator() {
    var skuGrid = document.getElementById('pos-sku-grid');
    if (!skuGrid) return;

    var INITIAL_CATALOG = [
      { sku: 'SKU-101', name: 'Angkor Pure Milk 1L', priceUsd: 2.40, stock: 24 },
      { sku: 'SKU-102', name: 'Vital Water 1.5L (6-Pack)', priceUsd: 3.00, stock: 18 },
      { sku: 'SKU-103', name: 'Mondulkiri Coffee 250g', priceUsd: 4.80, stock: 14 },
      { sku: 'SKU-104', name: 'Kampot Black Pepper 100g', priceUsd: 3.50, stock: 19 },
      { sku: 'SKU-105', name: 'Phka Rumduol Rice 5kg', priceUsd: 6.20, stock: 12 },
      { sku: 'SKU-106', name: 'Oishi Green Tea 500ml', priceUsd: 0.90, stock: 36 },
      { sku: 'SKU-107', name: 'Tiffy Cold Relief Box', priceUsd: 1.80, stock: 22 },
      { sku: 'SKU-108', name: 'Alkaline AA Pack (4)', priceUsd: 2.10, stock: 16 },
    ];

    var state = {
      catalog: [],
      cart: [],
      discountKey: 'none',
      payMode: 'cash',
      tenderPreset: 'exact',
      tenderedUsd: 0,
      tenderedKhr: 0,
      isOffline: false,
      receiptSeq: 1042,
      receiptLog: [
        {
          id: 'RCP-1041',
          time: '14:18:04',
          totalUsd: 9.60,
          method: 'KHQR',
          status: 'SYNCED',
        },
      ],
      committedReceipt: null,
    };

    var cartEl = document.getElementById('pos-cart-items');
    var ticketIdEl = document.getElementById('pos-ticket-id');
    var discountAuditEl = document.getElementById('pos-discount-audit');
    var discountBtns = Array.prototype.slice.call(document.querySelectorAll('[data-discount]'));
    var payTabs = Array.prototype.slice.call(document.querySelectorAll('[data-pay-mode]'));
    var payPanelCash = document.getElementById('pay-panel-cash');
    var payPanelKhqr = document.getElementById('pay-panel-khqr');
    var tenderBtns = Array.prototype.slice.call(document.querySelectorAll('[data-tender-usd]'));
    var tenderAddKhrBtn = document.getElementById('tender-add-khr');
    var tenderedDisplayEl = document.getElementById('pos-tendered-display');
    var changeDisplayEl = document.getElementById('pos-change-display');
    var khqrAmountEl = document.getElementById('pos-khqr-amount');
    var chargeBtn = document.getElementById('pos-charge-btn');
    var clearBtn = document.getElementById('pos-clear-btn');
    var resetBtn = document.getElementById('pos-reset-btn');
    var wifiToggleBtn = document.getElementById('wifi-drop-toggle');
    var wifiToggleDot = document.getElementById('wifi-toggle-dot');
    var wifiToggleLabel = document.getElementById('wifi-toggle-label');
    var connPill = document.getElementById('pos-connection-pill');
    var connText = document.getElementById('pos-connection-text');
    var syncNowBtn = document.getElementById('pos-sync-now-btn');
    var queueCountBtnEl = document.getElementById('pos-queue-count-btn');
    var queueBadgeEl = document.getElementById('pos-queue-badge');
    var queueLogEl = document.getElementById('pos-queue-log');
    var thermalReceiptEl = document.getElementById('pos-thermal-receipt');
    var receiptStampEl = document.getElementById('receipt-stamp');
    var bannerEl = document.getElementById('pos-status-banner');
    var bannerTextEl = document.getElementById('pos-status-banner-text');
    var bannerMetaEl = document.getElementById('pos-status-banner-meta');

    function showBanner(message, meta, tone) {
      if (!bannerEl || !bannerTextEl || !bannerMetaEl) return;
      bannerEl.className = 'mb-4 rounded-tile px-4 py-3 text-sm font-medium flex flex-wrap items-center justify-between gap-2 border';
      if (tone === 'offline') {
        bannerEl.className += ' bg-signal-fill text-white border-signal-fill';
      } else if (tone === 'warn') {
        bannerEl.className += ' bg-amber text-white border-amber';
      } else {
        bannerEl.className += ' bg-safe text-white border-safe';
      }
      bannerTextEl.textContent = message;
      bannerMetaEl.textContent = meta || '';
    }

    function hideBanner() {
      if (bannerEl) {
        bannerEl.className = 'hidden mb-4 rounded-tile px-4 py-3 text-sm font-medium flex flex-wrap items-center justify-between gap-2';
      }
    }

    function getTotals() {
      var subtotal = state.cart.reduce(function (sum, item) {
        return sum + item.priceUsd * item.qty;
      }, 0);

      var discountUsd = 0;
      var discountLabel = '0% applied';
      if (state.discountKey === 'pct5') {
        discountUsd = subtotal * 0.05;
        discountLabel = '5% staff · PIN logged';
      } else if (state.discountKey === 'pct10') {
        discountUsd = subtotal * 0.10;
        discountLabel = '10% VIP · PIN logged';
      } else if (state.discountKey === 'usd1') {
        discountUsd = Math.min(subtotal, 1.0);
        discountLabel = '-$1.00 promo · PIN logged';
      }

      var netTotal = Math.max(0, subtotal - discountUsd);
      return {
        subtotal: subtotal,
        discountUsd: discountUsd,
        discountLabel: discountLabel,
        netTotal: netTotal,
      };
    }

    function getPaymentSummary(netTotal) {
      if (state.payMode === 'khqr') {
        return {
          tenderedUsd: netTotal,
          tenderedKhr: 0,
          totalTenderedUsd: netTotal,
          changeUsd: 0,
          changeKhr: 0,
          shortfallUsd: 0,
          label: 'KHQR Scan (Bakong)',
        };
      }

      var baseUsd = state.tenderPreset === 'exact' ? netTotal : state.tenderedUsd;
      var khrInUsd = state.tenderedKhr / KHR_RATE;
      var totalTenderedUsd = baseUsd + khrInUsd;
      var diff = totalTenderedUsd - netTotal;
      var changeUsd = diff > 0 ? diff : 0;
      var changeKhr = Math.round((changeUsd * KHR_RATE) / 100) * 100;
      var shortfallUsd = diff < -0.005 ? Math.abs(diff) : 0;

      return {
        tenderedUsd: baseUsd,
        tenderedKhr: state.tenderedKhr,
        totalTenderedUsd: totalTenderedUsd,
        changeUsd: changeUsd,
        changeKhr: changeKhr,
        shortfallUsd: shortfallUsd,
        label: 'Cash USD / KHR Split',
      };
    }

    function seedInitialState() {
      state.catalog = INITIAL_CATALOG.map(function (item) {
        return {
          sku: item.sku,
          name: item.name,
          priceUsd: item.priceUsd,
          stock: item.stock,
          initialStock: item.stock,
        };
      });
      state.cart = [];
      state.discountKey = 'none';
      state.payMode = 'cash';
      state.tenderPreset = 'exact';
      state.tenderedUsd = 0;
      state.tenderedKhr = 0;
      state.isOffline = false;
      state.receiptSeq = 1042;
      state.committedReceipt = null;
      state.receiptLog = [
        {
          id: 'RCP-1041',
          time: '14:18:04',
          totalUsd: 9.60,
          method: 'KHQR',
          status: 'SYNCED',
        },
      ];

      // Pre-load 2 realistic items so the register starts populated
      addSkuToCart('SKU-101');
      addSkuToCart('SKU-103');
      hideBanner();
    }

    function findCatalogItem(sku) {
      return state.catalog.find(function (item) {
        return item.sku === sku;
      });
    }

    function addSkuToCart(sku) {
      var catalogItem = findCatalogItem(sku);
      if (!catalogItem || catalogItem.stock <= 0) return;

      state.committedReceipt = null;
      catalogItem.stock -= 1;

      var existing = state.cart.find(function (line) {
        return line.sku === sku;
      });
      if (existing) {
        existing.qty += 1;
      } else {
        state.cart.push({
          sku: catalogItem.sku,
          name: catalogItem.name,
          priceUsd: catalogItem.priceUsd,
          qty: 1,
        });
      }
      renderAll();
    }

    function changeCartQty(sku, delta) {
      var catalogItem = findCatalogItem(sku);
      var lineIndex = state.cart.findIndex(function (line) {
        return line.sku === sku;
      });
      if (lineIndex === -1 || !catalogItem) return;

      state.committedReceipt = null;
      var line = state.cart[lineIndex];

      if (delta > 0) {
        if (catalogItem.stock <= 0) return;
        catalogItem.stock -= 1;
        line.qty += 1;
      } else if (delta < 0) {
        catalogItem.stock += 1;
        line.qty -= 1;
        if (line.qty <= 0) {
          state.cart.splice(lineIndex, 1);
        }
      }
      renderAll();
    }

    function removeCartLine(sku) {
      var catalogItem = findCatalogItem(sku);
      var lineIndex = state.cart.findIndex(function (line) {
        return line.sku === sku;
      });
      if (lineIndex === -1) return;

      state.committedReceipt = null;
      if (catalogItem) {
        catalogItem.stock += state.cart[lineIndex].qty;
      }
      state.cart.splice(lineIndex, 1);
      renderAll();
    }

    function clearCart() {
      state.cart.forEach(function (line) {
        var catalogItem = findCatalogItem(line.sku);
        if (catalogItem) {
          catalogItem.stock += line.qty;
        }
      });
      state.cart = [];
      state.discountKey = 'none';
      state.tenderPreset = 'exact';
      state.tenderedUsd = 0;
      state.tenderedKhr = 0;
      state.committedReceipt = null;
      renderAll();
    }

    function flushOfflineQueue(reason) {
      var flushed = 0;
      state.receiptLog.forEach(function (entry) {
        if (entry.status === 'QUEUED OFFLINE') {
          entry.status = 'SYNCED';
          flushed += 1;
        }
      });
      if (state.committedReceipt && state.committedReceipt.status === 'QUEUED OFFLINE') {
        state.committedReceipt.status = 'SYNCED';
      }
      if (flushed > 0) {
        showBanner(
          reason + ': ' + flushed + ' encrypted offline receipt' + (flushed > 1 ? 's' : '') + ' synced to branch ledger.',
          'SYNCED @ ' + nowTimeLabel(),
          'safe'
        );
      }
      renderAll();
    }

    function completeSale() {
      if (!state.cart.length) {
        showBanner('Add at least one SKU tile before printing a receipt.', 'EMPTY TICKET', 'warn');
        return;
      }

      var totals = getTotals();
      var pay = getPaymentSummary(totals.netTotal);

      if (state.payMode === 'cash' && pay.shortfallUsd > 0) {
        showBanner(
          'Tendered cash is short by ' + formatUsd(pay.shortfallUsd) + '. Tap Exact or add USD/KHR.',
          'BALANCE DUE',
          'warn'
        );
        return;
      }

      var receiptId = (state.isOffline ? 'OFF-' : 'RCP-') + state.receiptSeq;
      var status = state.isOffline ? 'QUEUED OFFLINE' : 'SYNCED';
      var timestamp = nowTimeLabel();

      state.committedReceipt = {
        id: receiptId,
        time: timestamp,
        lines: state.cart.map(function (l) {
          return { sku: l.sku, name: l.name, priceUsd: l.priceUsd, qty: l.qty };
        }),
        subtotal: totals.subtotal,
        discountUsd: totals.discountUsd,
        discountLabel: totals.discountLabel,
        netTotal: totals.netTotal,
        payMethod: pay.label,
        tenderedUsd: pay.tenderedUsd,
        tenderedKhr: pay.tenderedKhr,
        changeUsd: pay.changeUsd,
        changeKhr: pay.changeKhr,
        status: status,
      };

      state.receiptLog.unshift({
        id: receiptId,
        time: timestamp,
        totalUsd: totals.netTotal,
        method: state.payMode === 'khqr' ? 'KHQR' : 'CASH',
        status: status,
      });
      if (state.receiptLog.length > 5) {
        state.receiptLog.length = 5;
      }

      state.receiptSeq += 1;
      state.cart = [];
      state.discountKey = 'none';
      state.tenderPreset = 'exact';
      state.tenderedUsd = 0;
      state.tenderedKhr = 0;

      if (state.isOffline) {
        showBanner(
          'Wi-Fi offline: Receipt #' + receiptId + ' encrypted in local queue. Stock deducted.',
          'LOCAL QUEUE SAVED',
          'offline'
        );
      } else {
        showBanner(
          'Receipt #' + receiptId + ' printed and synced to branch ledger.',
          'WAREHOUSE UPDATED',
          'safe'
        );
      }
      renderAll();
    }

    function renderSkuGrid() {
      skuGrid.textContent = '';
      state.catalog.forEach(function (item) {
        var btn = document.createElement('button');
        btn.type = 'button';
        var depleted = item.stock <= 0;
        btn.disabled = depleted;
        btn.className =
          'min-h-[88px] rounded-tile border p-3 text-left flex flex-col justify-between gap-2 transition-colors active:scale-[0.99] ' +
          (depleted
            ? 'bg-panel/60 border-rule opacity-60 cursor-not-allowed'
            : 'bg-canvas border-rule hover:border-electric');

        var topRow = document.createElement('div');
        topRow.className = 'flex items-center justify-between gap-2 w-full';

        var skuTag = document.createElement('span');
        skuTag.className = 'font-mono text-[11px] font-medium text-ink-secondary tabular-nums';
        skuTag.textContent = item.sku;

        var stockTag = document.createElement('span');
        stockTag.className = 'font-mono text-[11px] font-medium px-2 py-0.5 rounded-full tabular-nums ';
        if (item.stock === 0) {
          stockTag.className += 'bg-signal-fill text-white';
          stockTag.textContent = 'Out of Stock';
        } else if (item.stock <= 5) {
          stockTag.className += 'bg-amber text-white';
          stockTag.textContent = 'Stock: ' + item.stock;
        } else {
          stockTag.className += 'bg-stone border border-rule text-ink';
          stockTag.textContent = 'Stock: ' + item.stock;
        }

        topRow.appendChild(skuTag);
        topRow.appendChild(stockTag);

        var nameEl = document.createElement('p');
        nameEl.className = 'font-display font-semibold text-sm text-ink leading-snug';
        nameEl.textContent = item.name;

        var priceRow = document.createElement('div');
        priceRow.className = 'flex items-baseline justify-between gap-2 font-mono text-xs tabular-nums';
        var usdSpan = document.createElement('span');
        usdSpan.className = 'font-medium text-electric-ink';
        usdSpan.textContent = formatUsd(item.priceUsd);
        var khrSpan = document.createElement('span');
        khrSpan.className = 'text-ink-secondary';
        khrSpan.textContent = formatKhr(item.priceUsd);
        priceRow.appendChild(usdSpan);
        priceRow.appendChild(khrSpan);

        btn.appendChild(topRow);
        btn.appendChild(nameEl);
        btn.appendChild(priceRow);

        btn.addEventListener('click', function () {
          addSkuToCart(item.sku);
        });

        skuGrid.appendChild(btn);
      });
    }

    function renderCart(totals) {
      if (ticketIdEl) {
        ticketIdEl.textContent = state.committedReceipt
          ? 'Printed #' + state.committedReceipt.id
          : 'Draft #RCP-' + state.receiptSeq;
      }

      cartEl.textContent = '';
      if (!state.cart.length) {
        var empty = document.createElement('p');
        empty.className = 'text-sm text-ink-secondary py-4 text-center border border-dashed border-rule rounded-tile bg-stone/50';
        empty.textContent = state.committedReceipt
          ? 'Ticket completed. Tap any SKU tile to start the next customer.'
          : 'Ticket empty. Tap an item tile on the left to add it.';
        cartEl.appendChild(empty);
      } else {
        state.cart.forEach(function (line) {
          var row = document.createElement('div');
          row.className = 'rounded-tile bg-stone border border-rule px-3 py-2 flex items-center justify-between gap-2';

          var info = document.createElement('div');
          info.className = 'min-w-0';
          var name = document.createElement('p');
          name.className = 'text-sm font-medium text-ink truncate';
          name.textContent = line.name;
          var unit = document.createElement('p');
          unit.className = 'font-mono text-xs text-ink-secondary tabular-nums';
          unit.textContent = formatUsd(line.priceUsd) + ' × ' + line.qty + ' = ' + formatUsd(line.priceUsd * line.qty);
          info.appendChild(name);
          info.appendChild(unit);

          var controls = document.createElement('div');
          controls.className = 'flex items-center gap-1 shrink-0';

          var minusBtn = document.createElement('button');
          minusBtn.type = 'button';
          minusBtn.className = 'w-9 h-9 rounded-lg border border-rule bg-canvas hover:bg-panel font-mono text-sm font-medium text-ink';
          minusBtn.setAttribute('aria-label', 'Decrease quantity of ' + line.name);
          minusBtn.textContent = '-';
          minusBtn.addEventListener('click', function () {
            changeCartQty(line.sku, -1);
          });

          var qtyLabel = document.createElement('span');
          qtyLabel.className = 'w-6 text-center font-mono text-xs font-medium text-ink tabular-nums';
          qtyLabel.textContent = String(line.qty);

          var plusBtn = document.createElement('button');
          plusBtn.type = 'button';
          plusBtn.className = 'w-9 h-9 rounded-lg border border-rule bg-canvas hover:bg-panel font-mono text-sm font-medium text-ink';
          plusBtn.setAttribute('aria-label', 'Increase quantity of ' + line.name);
          plusBtn.textContent = '+';
          plusBtn.addEventListener('click', function () {
            changeCartQty(line.sku, 1);
          });

          var rmBtn = document.createElement('button');
          rmBtn.type = 'button';
          rmBtn.className = 'w-9 h-9 rounded-lg border border-rule bg-canvas hover:bg-panel font-mono text-xs font-medium text-signal-ink';
          rmBtn.setAttribute('aria-label', 'Remove ' + line.name);
          rmBtn.textContent = '×';
          rmBtn.addEventListener('click', function () {
            removeCartLine(line.sku);
          });

          controls.appendChild(minusBtn);
          controls.appendChild(qtyLabel);
          controls.appendChild(plusBtn);
          controls.appendChild(rmBtn);

          row.appendChild(info);
          row.appendChild(controls);
          cartEl.appendChild(row);
        });
      }

      if (discountAuditEl) discountAuditEl.textContent = totals.discountLabel;
      discountBtns.forEach(function (btn) {
        var active = btn.getAttribute('data-discount') === state.discountKey;
        btn.classList.toggle('bg-ink', active);
        btn.classList.toggle('text-white', active);
        btn.classList.toggle('bg-stone', !active);
        btn.classList.toggle('text-ink', !active);
        btn.classList.toggle('hover:bg-panel', !active);
      });
    }

    function renderPaymentAndCharge(totals, pay) {
      payTabs.forEach(function (tab) {
        var active = tab.getAttribute('data-pay-mode') === state.payMode;
        tab.setAttribute('aria-selected', active ? 'true' : 'false');
        tab.classList.toggle('bg-electric', active);
        tab.classList.toggle('text-white', active);
        tab.classList.toggle('text-ink-secondary', !active);
        tab.classList.toggle('hover:text-ink', !active);
      });

      if (payPanelCash) payPanelCash.classList.toggle('hidden', state.payMode !== 'cash');
      if (payPanelKhqr) payPanelKhqr.classList.toggle('hidden', state.payMode !== 'khqr');

      tenderBtns.forEach(function (btn) {
        var key = btn.getAttribute('data-tender-usd');
        var active =
          (key === 'exact' && state.tenderPreset === 'exact') ||
          (key !== 'exact' && state.tenderPreset === 'preset' && Number(key) === state.tenderedUsd);
        btn.classList.toggle('bg-ink', active);
        btn.classList.toggle('text-white', active);
        btn.classList.toggle('bg-canvas', !active);
        btn.classList.toggle('text-ink', !active);
      });

      if (tenderedDisplayEl) {
        tenderedDisplayEl.textContent =
          formatUsd(pay.tenderedUsd) + ' + ' + formatRielExact(pay.tenderedKhr);
      }

      if (changeDisplayEl) {
        if (pay.shortfallUsd > 0) {
          changeDisplayEl.className = 'font-medium text-signal-ink';
          changeDisplayEl.textContent = 'Short ' + formatUsd(pay.shortfallUsd);
        } else {
          changeDisplayEl.className = 'font-medium text-safe';
          changeDisplayEl.textContent = formatUsd(pay.changeUsd) + ' / ' + formatRielExact(pay.changeKhr);
        }
      }

      if (khqrAmountEl) {
        khqrAmountEl.textContent = formatUsd(totals.netTotal) + ' · ' + formatKhr(totals.netTotal);
      }

      if (chargeBtn) {
        chargeBtn.disabled = !state.cart.length;
        chargeBtn.classList.toggle('opacity-60', !state.cart.length);
        chargeBtn.classList.toggle('cursor-not-allowed', !state.cart.length);
        chargeBtn.textContent =
          (state.isOffline ? 'Queue Offline Receipt · ' : 'Complete & Print Receipt · ') +
          formatUsd(totals.netTotal);
      }
    }

    function renderConnectionAndLog() {
      var queuedCount = state.receiptLog.filter(function (item) {
        return item.status === 'QUEUED OFFLINE';
      }).length;

      if (wifiToggleBtn) {
        wifiToggleBtn.setAttribute('aria-checked', state.isOffline ? 'true' : 'false');
        wifiToggleBtn.classList.toggle('bg-signal-fill', state.isOffline);
        wifiToggleBtn.classList.toggle('border-signal-fill', state.isOffline);
        wifiToggleBtn.classList.toggle('bg-white/10', !state.isOffline);
        wifiToggleBtn.classList.toggle('border-white/25', !state.isOffline);
      }
      if (wifiToggleDot) {
        wifiToggleDot.className = state.isOffline
          ? 'w-3 h-3 rounded-full bg-white'
          : 'w-3 h-3 rounded-full bg-white/40 border border-white/60';
      }
      if (wifiToggleLabel) {
        wifiToggleLabel.textContent = state.isOffline
          ? 'Wi-Fi Dropped (Click to Reconnect)'
          : 'Simulate Wi-Fi Drop (Offline Queue)';
      }

      if (connPill && connText) {
        if (state.isOffline) {
          connPill.className =
            'inline-flex items-center gap-2 rounded-full bg-signal-fill px-3 py-1 font-mono text-xs font-medium text-white tabular-nums';
          connText.textContent = 'OFFLINE QUEUE · LOCAL ENCRYPTED';
        } else {
          connPill.className =
            'inline-flex items-center gap-2 rounded-full bg-safe px-3 py-1 font-mono text-xs font-medium text-white tabular-nums';
          connText.textContent = 'WI-FI CONNECTED · LIVE SYNC';
        }
      }

      if (syncNowBtn && queueCountBtnEl) {
        var showManualSync = !state.isOffline && queuedCount > 0;
        syncNowBtn.classList.toggle('hidden', !showManualSync);
        syncNowBtn.classList.toggle('inline-flex', showManualSync);
        queueCountBtnEl.textContent = String(queuedCount);
      }

      if (queueBadgeEl) {
        queueBadgeEl.textContent = queuedCount + ' queued offline';
        if (queuedCount > 0) {
          queueBadgeEl.className =
            'font-mono text-xs font-medium px-2.5 py-1 rounded-full bg-amber text-white tabular-nums';
        } else {
          queueBadgeEl.className =
            'font-mono text-xs font-medium px-2.5 py-1 rounded-full bg-canvas border border-rule text-ink-secondary tabular-nums';
        }
      }

      if (queueLogEl) {
        queueLogEl.textContent = '';
        state.receiptLog.forEach(function (entry) {
          var row = document.createElement('div');
          row.className =
            'rounded-tile bg-canvas border border-rule px-3 py-2 flex flex-wrap items-center justify-between gap-2';

          var left = document.createElement('span');
          left.className = 'text-ink';
          left.textContent = '#' + entry.id + ' · ' + entry.time + ' · ' + entry.method;

          var right = document.createElement('div');
          right.className = 'flex items-center gap-2';

          var amt = document.createElement('span');
          amt.className = 'font-medium text-ink';
          amt.textContent = formatUsd(entry.totalUsd);

          var statusBadge = document.createElement('span');
          statusBadge.className = 'px-2 py-0.5 rounded-full text-[11px] font-medium ';
          if (entry.status === 'QUEUED OFFLINE') {
            statusBadge.className += 'bg-signal-fill text-white';
          } else {
            statusBadge.className += 'bg-safe text-white';
          }
          statusBadge.textContent = entry.status;

          right.appendChild(amt);
          right.appendChild(statusBadge);
          row.appendChild(left);
          row.appendChild(right);
          queueLogEl.appendChild(row);
        });
      }
    }

    function renderReceipt(totals, pay) {
      if (!thermalReceiptEl) return;

      var source = state.committedReceipt || {
        id: 'RCP-' + state.receiptSeq,
        time: nowTimeLabel(),
        lines: state.cart,
        subtotal: totals.subtotal,
        discountUsd: totals.discountUsd,
        discountLabel: totals.discountLabel,
        netTotal: totals.netTotal,
        payMethod: pay.label,
        tenderedUsd: pay.tenderedUsd,
        tenderedKhr: pay.tenderedKhr,
        changeUsd: pay.changeUsd,
        changeKhr: pay.changeKhr,
        status: state.isOffline ? 'OFFLINE READY' : 'LIVE DRAFT',
      };

      if (receiptStampEl) {
        receiptStampEl.textContent = source.status;
        if (source.status === 'QUEUED OFFLINE') {
          receiptStampEl.className = 'font-mono text-xs font-medium px-2.5 py-0.5 rounded-full bg-signal-fill text-white';
        } else if (source.status === 'SYNCED') {
          receiptStampEl.className = 'font-mono text-xs font-medium px-2.5 py-0.5 rounded-full bg-safe text-white';
        } else {
          receiptStampEl.className = 'font-mono text-xs font-medium px-2.5 py-0.5 rounded-full bg-canvas border border-rule text-ink';
        }
      }

      thermalReceiptEl.textContent = '';

      function addLine(leftText, rightText, strong) {
        var div = document.createElement('div');
        div.className = 'flex items-baseline justify-between gap-2' + (strong ? ' font-medium text-ink' : ' text-ink-secondary');
        var l = document.createElement('span');
        l.textContent = leftText;
        var r = document.createElement('span');
        r.className = 'shrink-0';
        r.textContent = rightText;
        div.appendChild(l);
        div.appendChild(r);
        thermalReceiptEl.appendChild(div);
      }

      var header = document.createElement('div');
      header.className = 'text-center pb-2 border-b border-dashed border-rule';
      var store = document.createElement('p');
      store.className = 'font-medium text-ink';
      store.textContent = 'BAYON MINI-MART · TOUL TOM POUNG';
      var meta = document.createElement('p');
      meta.className = 'text-[11px] text-ink-secondary';
      meta.textContent = 'Receipt #' + source.id + ' · ' + source.time + ' · 1 USD = ' + KHR_RATE.toLocaleString('en-US') + ' ៛';
      header.appendChild(store);
      header.appendChild(meta);
      thermalReceiptEl.appendChild(header);

      var itemsWrap = document.createElement('div');
      itemsWrap.className = 'py-2 border-b border-dashed border-rule space-y-1';
      if (!source.lines.length) {
        var none = document.createElement('p');
        none.className = 'text-ink-secondary';
        none.textContent = 'No items on ticket';
        itemsWrap.appendChild(none);
      } else {
        source.lines.forEach(function (line) {
          var row = document.createElement('div');
          row.className = 'flex items-baseline justify-between gap-2 text-ink';
          var l = document.createElement('span');
          l.textContent = line.qty + 'x ' + line.name;
          var r = document.createElement('span');
          r.className = 'shrink-0';
          r.textContent = formatUsd(line.priceUsd * line.qty);
          row.appendChild(l);
          row.appendChild(r);
          itemsWrap.appendChild(row);
        });
      }
      thermalReceiptEl.appendChild(itemsWrap);

      var totalsWrap = document.createElement('div');
      totalsWrap.className = 'py-2 border-b border-dashed border-rule space-y-1';
      thermalReceiptEl.appendChild(totalsWrap);

      addLine('Subtotal', formatUsd(source.subtotal), false);
      if (source.discountUsd > 0) {
        addLine('Discount (' + source.discountLabel.split(' · ')[0] + ')', '-' + formatUsd(source.discountUsd), false);
      }
      addLine('TOTAL (USD)', formatUsd(source.netTotal), true);
      addLine('TOTAL (KHR)', formatKhr(source.netTotal), true);
      addLine('Method', source.payMethod, false);
      addLine('Tendered', formatUsd(source.tenderedUsd) + ' + ' + formatRielExact(source.tenderedKhr), false);
      addLine('Change Due', formatUsd(source.changeUsd) + ' / ' + formatRielExact(source.changeKhr), true);
    }

    function renderAll() {
      var totals = getTotals();
      var pay = getPaymentSummary(totals.netTotal);
      renderSkuGrid();
      renderCart(totals);
      renderPaymentAndCharge(totals, pay);
      renderConnectionAndLog();
      renderReceipt(totals, pay);
    }

    discountBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.committedReceipt = null;
        state.discountKey = btn.getAttribute('data-discount');
        renderAll();
      });
    });

    payTabs.forEach(function (tab, index) {
      tab.addEventListener('click', function () {
        state.committedReceipt = null;
        state.payMode = tab.getAttribute('data-pay-mode');
        renderAll();
      });
      tab.addEventListener('keydown', function (event) {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault();
          var next = payTabs[(index + 1) % payTabs.length];
          next.focus();
          state.committedReceipt = null;
          state.payMode = next.getAttribute('data-pay-mode');
          renderAll();
        }
      });
    });

    tenderBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var val = btn.getAttribute('data-tender-usd');
        state.committedReceipt = null;
        if (val === 'exact') {
          state.tenderPreset = 'exact';
          state.tenderedUsd = 0;
          state.tenderedKhr = 0;
        } else {
          state.tenderPreset = 'preset';
          state.tenderedUsd = Number(val);
        }
        renderAll();
      });
    });

    if (tenderAddKhrBtn) {
      tenderAddKhrBtn.addEventListener('click', function () {
        state.committedReceipt = null;
        if (state.tenderPreset === 'exact') {
          var totals = getTotals();
          state.tenderPreset = 'preset';
          state.tenderedUsd = Math.floor(totals.netTotal);
        }
        state.tenderedKhr += 10000;
        renderAll();
      });
    }

    if (wifiToggleBtn) {
      wifiToggleBtn.addEventListener('click', function () {
        state.isOffline = !state.isOffline;
        if (state.isOffline) {
          showBanner(
            'Wi-Fi dropped. Terminal switched to encrypted local queue mode.',
            'OFFLINE MODE ACTIVE',
            'offline'
          );
          renderAll();
        } else {
          var queued = state.receiptLog.filter(function (entry) {
            return entry.status === 'QUEUED OFFLINE';
          }).length;
          if (queued > 0) {
            flushOfflineQueue('Wi-Fi restored');
          } else {
            showBanner('Wi-Fi restored. Terminal synced with branch ledger.', 'ONLINE', 'safe');
            renderAll();
          }
        }
      });
    }

    if (syncNowBtn) {
      syncNowBtn.addEventListener('click', function () {
        flushOfflineQueue('Manual sync');
      });
    }

    if (chargeBtn) {
      chargeBtn.addEventListener('click', completeSale);
    }

    if (clearBtn) {
      clearBtn.addEventListener('click', clearCart);
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        seedInitialState();
        renderAll();
      });
    }

    seedInitialState();
    renderAll();
  }

  // 5. 4-Field Consultation Form Validation & Prefilled Telegram Link
  function initConsultationForm() {
    var form = document.getElementById('consultation-form');
    var confirmation = document.getElementById('form-confirmation');
    var summaryBox = document.getElementById('form-summary-box');
    var telegramPrefillLink = document.getElementById('telegram-prefill-link');
    var resetBtn = document.getElementById('form-reset-btn');
    if (!form || !confirmation) return;

    var fields = [
      {
        id: 'businessName',
        min: 2,
        msg: 'Enter your business or shop name (at least 2 characters).',
      },
      {
        id: 'branchScope',
        min: 2,
        msg: 'Enter your business type and branch count (for example: Mini-mart, 2 branches).',
      },
      {
        id: 'primaryPain',
        min: 5,
        msg: 'Describe the counter, stock, or loan workflow you want to fix.',
      },
      {
        id: 'contactChannel',
        min: 6,
        msg: 'Enter a valid Telegram handle (starting with @) or phone number.',
      },
    ];

    function setFieldError(id, message) {
      var input = document.getElementById(id);
      var err = document.getElementById(id + '-error');
      if (!input || !err) return;
      if (message) {
        input.setAttribute('aria-invalid', 'true');
        input.classList.add('border-signal-fill');
        err.textContent = message;
        err.classList.remove('hidden');
      } else {
        input.removeAttribute('aria-invalid');
        input.classList.remove('border-signal-fill');
        err.textContent = '';
        err.classList.add('hidden');
      }
    }

    fields.forEach(function (field) {
      var input = document.getElementById(field.id);
      if (input) {
        input.addEventListener('input', function () {
          setFieldError(field.id, '');
        });
      }
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var values = {};
      var firstInvalid = null;

      fields.forEach(function (field) {
        var input = document.getElementById(field.id);
        var val = input ? input.value.trim() : '';
        values[field.id] = val;

        var invalid = val.length < field.min;
        if (!invalid && field.id === 'contactChannel') {
          var isHandle = /^@[a-zA-Z0-9_]{4,}$/.test(val);
          var digits = val.replace(/\D/g, '');
          invalid = !isHandle && digits.length < 7;
        }

        if (invalid) {
          setFieldError(field.id, field.msg);
          if (!firstInvalid && input) firstInvalid = input;
        } else {
          setFieldError(field.id, '');
        }
      });

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      if (summaryBox) {
        summaryBox.textContent = '';
        [
          ['Business', values.businessName],
          ['Type & Branches', values.branchScope],
          ['Workflow Focus', values.primaryPain],
          ['Reply Contact', values.contactChannel],
        ].forEach(function (pair) {
          var row = document.createElement('p');
          row.textContent = pair[0] + ': ' + pair[1];
          summaryBox.appendChild(row);
        });
      }

      if (telegramPrefillLink) {
        var message = [
          'BayonSolution Consultation Request',
          'Business: ' + values.businessName,
          'Scope: ' + values.branchScope,
          'Workflow: ' + values.primaryPain,
          'Contact: ' + values.contactChannel,
        ].join('\n');
        var separator = TELEGRAM_URL.indexOf('?') === -1 ? '?' : '&';
        telegramPrefillLink.setAttribute('href', TELEGRAM_URL + separator + 'text=' + encodeURIComponent(message));
      }

      form.classList.add('hidden');
      confirmation.classList.remove('hidden');
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        confirmation.classList.add('hidden');
        form.classList.remove('hidden');
        var first = document.getElementById('businessName');
        if (first) first.focus();
      });
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    applyBayonConfig();
    initMobileNav();
    initHeroVerticalTabs();
    initPosSimulator();
    initConsultationForm();
  });
})();
