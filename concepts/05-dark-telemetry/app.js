(function () {
  'use strict';

  var config = window.BAYON_CONFIG || {
    brand: 'BayonSolution',
    location: 'Toul Tom Poung, Chamkarmon, Phnom Penh, Cambodia',
    telegramUrl: 'https://t.me/BayonSolution',
    telegramHandle: '@BayonSolution',
    phoneDisplay: '+855 12 888 999',
    phoneHref: 'tel:+85512888999',
    khrRate: 4050,
  };

  var KHR_RATE = Number(config.khrRate) || 4050;

  var sharedApi = {
    currencyMode: 'dual',
    setCurrencyMode: null,
    switchInspectorTab: null,
    simulateVoidPin: null,
    simulateOfflineSync: null,
    selectScopeModule: null,
  };

  function hydrateBayonConfig() {
    document.querySelectorAll('[data-bayon-telegram]').forEach(function (el) {
      el.setAttribute('href', config.telegramUrl);
    });
    document.querySelectorAll('[data-bayon-telegram-handle]').forEach(function (el) {
      el.textContent = config.telegramHandle;
    });
    document.querySelectorAll('[data-bayon-phone]').forEach(function (el) {
      el.setAttribute('href', config.phoneHref);
    });
    document.querySelectorAll('[data-bayon-phone-display]').forEach(function (el) {
      el.textContent = config.phoneDisplay;
    });
    document.querySelectorAll('[data-bayon-location]').forEach(function (el) {
      el.textContent = config.location;
    });
  }

  function formatUsd(amount) {
    return '$' + Number(amount).toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  }

  function formatKhr(usdAmount) {
    var riel = Math.round((Number(usdAmount) * KHR_RATE) / 100) * 100;
    return riel.toLocaleString('en-US') + ' ៛';
  }

  function formatAmount(usdAmount, currencyMode) {
    if (currencyMode === 'usd') {
      return formatUsd(usdAmount);
    }
    return formatUsd(usdAmount) + ' / ' + formatKhr(usdAmount);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getTimeNow() {
    return new Date().toTimeString().slice(0, 8);
  }

  function getToneClasses(tone) {
    if (tone === 'emerald') {
      return 'border-emerald-telemetry/30 bg-emerald-telemetry/10 text-emerald-telemetry';
    }
    if (tone === 'amber') {
      return 'border-amber-telemetry/30 bg-amber-telemetry/10 text-amber-telemetry';
    }
    if (tone === 'alert') {
      return 'border-alert-telemetry/35 bg-alert-telemetry/10 text-alert-telemetry';
    }
    return 'border-cyan/35 bg-cyan/10 text-cyan';
  }

  function initMobileNav() {
    var toggleBtn = document.getElementById('mobile-menu-toggle');
    var mobileMenu = document.getElementById('mobile-menu');
    var openIcon = document.getElementById('mobile-menu-icon-open');
    var closeIcon = document.getElementById('mobile-menu-icon-close');
    if (!toggleBtn || !mobileMenu) return;

    function setMenuOpen(isOpen) {
      toggleBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      toggleBtn.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
      mobileMenu.classList.toggle('hidden', !isOpen);
      if (openIcon) openIcon.classList.toggle('hidden', isOpen);
      if (closeIcon) closeIcon.classList.toggle('hidden', !isOpen);
    }

    toggleBtn.addEventListener('click', function () {
      var currentlyOpen = toggleBtn.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!currentlyOpen);
    });

    mobileMenu.querySelectorAll('.mobile-nav-link').forEach(function (link) {
      link.addEventListener('click', function () {
        setMenuOpen(false);
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && toggleBtn.getAttribute('aria-expanded') === 'true') {
        setMenuOpen(false);
        toggleBtn.focus();
      }
    });
  }

  // ---------------------------------------------------------------------------
  // Hero: Live Branch Event Stream & KPI Telemetry Console
  // ---------------------------------------------------------------------------
  function initHeroConsole() {
    var streamEl = document.getElementById('hero-event-stream');
    var settledEl = document.getElementById('kpi-settled');
    var overdueEl = document.getElementById('kpi-overdue');
    var queueTextEl = document.getElementById('kpi-queue-text');
    var queueWrapEl = document.getElementById('kpi-queue');
    var queueDotEl = document.getElementById('kpi-queue-dot');
    var pauseBtn = document.getElementById('stream-pause-btn');
    var pauseLabel = document.getElementById('stream-pause-label');
    var liveDot = document.getElementById('stream-live-dot');
    var simVoidBtn = document.getElementById('sim-void-btn');
    var simOfflineBtn = document.getElementById('sim-offline-btn');
    var branchButtons = Array.prototype.slice.call(document.querySelectorAll('[data-branch-filter]'));

    if (!streamEl) return;

    var heroState = {
      paused: false,
      branchFilter: 'all',
      settledUsd: 4892.50,
      overdueCount: 2,
      overdueUsd: 2150.00,
      queueCount: 0,
      queueTone: 'emerald',
      queueLabel: '0 queued · Mesh Synced',
      offlineTimer: null,
      tickCursor: 0,
      events: [
        {
          time: '14:22:08',
          branch: 'Toul Tom Poung HQ',
          event: 'POS-8891 · Bakong KHQR + KHR change (3,700 ៛)',
          amountUsd: 148.50,
          status: 'Settled',
          tone: 'emerald',
        },
        {
          time: '14:15:40',
          branch: 'Daun Penh',
          event: 'POS-8890 · Cash USD ($70) -> 23,300 ៛ change',
          amountUsd: 64.25,
          status: 'Settled',
          tone: 'emerald',
        },
        {
          time: '13:58:12',
          branch: 'Sen Sok',
          event: 'POS-8889 · Void override authorized by PIN #0102',
          amountUsd: 38.00,
          status: 'PIN Log',
          tone: 'amber',
        },
        {
          time: '13:44:29',
          branch: 'Tuol Kork',
          event: 'POS-8888 · Offline queue #Q-19 checksum reconciled',
          amountUsd: 215.00,
          status: 'Synced',
          tone: 'cyan',
        },
      ],
    };

    var STREAM_ROTATION = [
      {
        branch: 'Daun Penh',
        event: 'ABA PayWay QR verified · PVC conduit order',
        amountUsd: 92.00,
        status: 'Settled',
        tone: 'emerald',
        addSettled: true,
      },
      {
        branch: 'Tuol Kork',
        event: 'LN-1039 · Gold pawn interest receipt posted',
        amountUsd: 483.31,
        status: 'Paid',
        tone: 'emerald',
        addSettled: true,
      },
      {
        branch: 'Sen Sok',
        event: 'TR-508 · 24 barcode scans verified at receiving bay',
        amountUsd: 310.00,
        status: 'Synced',
        tone: 'cyan',
        addSettled: false,
      },
      {
        branch: 'Toul Tom Poung HQ',
        event: 'Wholesale batch POS · Mixed $200 + 202,500 ៛',
        amountUsd: 250.00,
        status: 'Settled',
        tone: 'emerald',
        addSettled: true,
      },
    ];

    function renderKpis() {
      if (settledEl) {
        settledEl.textContent =
          sharedApi.currencyMode === 'usd'
            ? formatUsd(heroState.settledUsd)
            : formatUsd(heroState.settledUsd) + ' · ' + formatKhr(heroState.settledUsd);
      }
      if (overdueEl) {
        overdueEl.textContent =
          heroState.overdueCount + ' loans · ' + formatUsd(heroState.overdueUsd);
      }
      if (queueTextEl && queueWrapEl && queueDotEl) {
        queueTextEl.textContent = heroState.queueLabel;
        if (heroState.queueTone === 'amber') {
          queueWrapEl.className = 'mt-0.5 flex items-center gap-2 font-mono text-base font-medium text-amber-telemetry tabular-nums';
          queueDotEl.className = 'h-2 w-2 rounded-full bg-amber-telemetry';
        } else {
          queueWrapEl.className = 'mt-0.5 flex items-center gap-2 font-mono text-base font-medium text-emerald-telemetry tabular-nums';
          queueDotEl.className = 'h-2 w-2 rounded-full bg-emerald-telemetry';
        }
      }
    }

    function renderStream(animateFirst) {
      var list = heroState.events.filter(function (item) {
        return heroState.branchFilter === 'all' || item.branch === heroState.branchFilter;
      }).slice(0, 4);

      if (!list.length) {
        streamEl.innerHTML =
          '<div class="px-4 py-5 font-mono text-xs text-secondary sm:px-5">No recent events for ' +
          escapeHtml(heroState.branchFilter) +
          '.</div>';
        return;
      }

      streamEl.innerHTML = list.map(function (row, idx) {
        var amountStr =
          sharedApi.currencyMode === 'usd'
            ? formatUsd(row.amountUsd)
            : formatUsd(row.amountUsd) + ' · ' + formatKhr(row.amountUsd);
        var enterClass = animateFirst && idx === 0 ? ' stream-row-enter' : '';
        return (
          '<div class="grid grid-cols-12 items-center gap-2 px-4 py-2.5 text-xs sm:px-5' + enterClass + '">' +
            '<div class="col-span-3 sm:col-span-2 font-mono text-tertiary tabular-nums">' + escapeHtml(row.time) + '</div>' +
            '<div class="col-span-4 sm:col-span-3 truncate font-mono text-mercury">' + escapeHtml(row.branch) + '</div>' +
            '<div class="col-span-5 sm:col-span-4 truncate text-secondary">' + escapeHtml(row.event) + '</div>' +
            '<div class="hidden sm:col-span-2 sm:block text-right font-mono text-mercury tabular-nums">' + escapeHtml(amountStr) + '</div>' +
            '<div class="hidden sm:col-span-1 sm:flex sm:justify-end">' +
              '<span class="rounded border px-1.5 py-0.5 font-mono text-[10px] ' + getToneClasses(row.tone) + '">' + escapeHtml(row.status) + '</span>' +
            '</div>' +
          '</div>'
        );
      }).join('');
    }

    function prependEvent(entry) {
      heroState.events.unshift(entry);
      if (heroState.events.length > 24) {
        heroState.events.length = 24;
      }
      renderKpis();
      renderStream(true);
    }

    function updatePauseButton() {
      if (!pauseBtn || !pauseLabel || !liveDot) return;
      pauseBtn.setAttribute('aria-pressed', heroState.paused ? 'true' : 'false');
      if (heroState.paused) {
        pauseLabel.textContent = 'Paused';
        pauseBtn.className = 'inline-flex min-h-[34px] items-center gap-1.5 rounded-btn border border-white/[0.14] bg-surface px-2.5 font-mono text-xs font-medium text-secondary hover:text-mercury transition-colors';
        liveDot.className = 'h-1.5 w-1.5 rounded-full bg-tertiary';
      } else {
        pauseLabel.textContent = 'Live';
        pauseBtn.className = 'inline-flex min-h-[34px] items-center gap-1.5 rounded-btn border border-emerald-telemetry/35 bg-emerald-telemetry/10 px-2.5 font-mono text-xs font-medium text-emerald-telemetry hover:bg-emerald-telemetry/20 transition-colors';
        liveDot.className = 'h-1.5 w-1.5 rounded-full bg-emerald-telemetry';
      }
    }

    if (pauseBtn) {
      pauseBtn.addEventListener('click', function () {
        heroState.paused = !heroState.paused;
        updatePauseButton();
      });
    }

    branchButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        heroState.branchFilter = btn.getAttribute('data-branch-filter') || 'all';
        branchButtons.forEach(function (other) {
          var active = other === btn;
          other.setAttribute('aria-pressed', active ? 'true' : 'false');
          other.className = active
            ? 'min-h-[30px] rounded border border-cyan bg-cyan/15 px-2 font-mono text-[11px] font-medium text-cyan transition-colors'
            : 'min-h-[30px] rounded border border-white/[0.10] bg-surface px-2 font-mono text-[11px] text-secondary hover:text-mercury transition-colors';
        });
        renderStream(false);
      });
    });

    function runVoidSimulation() {
      prependEvent({
        time: getTimeNow(),
        branch: 'Sen Sok',
        event: 'VOID PIN #0102 · Line item removed + Telegram alert sent',
        amountUsd: 42.50,
        status: 'PIN Log',
        tone: 'amber',
      });
    }

    function runOfflineSyncSimulation() {
      if (heroState.offlineTimer) {
        clearTimeout(heroState.offlineTimer);
      }
      heroState.queueCount = 3;
      heroState.queueTone = 'amber';
      heroState.queueLabel = '3 queued · Local SQLite';
      prependEvent({
        time: getTimeNow(),
        branch: 'Tuol Kork',
        event: 'ISP Drop detected · 3 POS receipts buffered locally',
        amountUsd: 164.00,
        status: 'Queued',
        tone: 'amber',
      });

      heroState.offlineTimer = setTimeout(function () {
        heroState.queueCount = 0;
        heroState.queueTone = 'emerald';
        heroState.queueLabel = '0 queued · Mesh Synced';
        heroState.settledUsd += 164.00;
        prependEvent({
          time: getTimeNow(),
          branch: 'Tuol Kork',
          event: 'Reconnected · 3 queued receipts reconciled to HQ',
          amountUsd: 164.00,
          status: 'Synced',
          tone: 'cyan',
        });
      }, 3000);
    }

    if (simVoidBtn) {
      simVoidBtn.addEventListener('click', runVoidSimulation);
    }
    if (simOfflineBtn) {
      simOfflineBtn.addEventListener('click', runOfflineSyncSimulation);
    }

    setInterval(function () {
      if (heroState.paused || heroState.queueCount > 0) return;
      var next = STREAM_ROTATION[heroState.tickCursor % STREAM_ROTATION.length];
      heroState.tickCursor += 1;
      if (next.addSettled) {
        heroState.settledUsd += next.amountUsd;
      }
      prependEvent({
        time: getTimeNow(),
        branch: next.branch,
        event: next.event,
        amountUsd: next.amountUsd,
        status: next.status,
        tone: next.tone,
      });
    }, 4500);

    sharedApi.simulateVoidPin = runVoidSimulation;
    sharedApi.simulateOfflineSync = runOfflineSyncSimulation;
    sharedApi.refreshHeroCurrency = function () {
      renderKpis();
      renderStream(false);
    };
    sharedApi.addHeroSale = function (branch, amountUsd, label) {
      heroState.settledUsd += amountUsd;
      prependEvent({
        time: getTimeNow(),
        branch: branch,
        event: label,
        amountUsd: amountUsd,
        status: 'Settled',
        tone: 'emerald',
      });
    };

    renderKpis();
    renderStream(false);
  }

  // ---------------------------------------------------------------------------
  // Section 2 (#solutions): Interactive Bento Controls
  // ---------------------------------------------------------------------------
  function initSolutionsBento() {
    // Panel 1: PIN Void Telegram Alert toggle
    var voidBtn = document.getElementById('toggle-void-alert-btn');
    var voidPreview = document.getElementById('void-alert-preview');
    if (voidBtn && voidPreview) {
      voidBtn.addEventListener('click', function () {
        var isHidden = voidPreview.hasAttribute('hidden');
        if (isHidden) {
          voidPreview.removeAttribute('hidden');
          voidBtn.setAttribute('aria-expanded', 'true');
          voidBtn.textContent = 'Hide PIN Void Telegram Alert';
        } else {
          voidPreview.setAttribute('hidden', '');
          voidBtn.setAttribute('aria-expanded', 'false');
          voidBtn.textContent = 'Preview PIN Void Telegram Alert';
        }
      });
    }

    // Panel 2: Loan-aging bucket readout
    var agingReadout = document.getElementById('loan-aging-readout');
    var agingButtons = Array.prototype.slice.call(document.querySelectorAll('[data-aging-bucket]'));
    var AGING_COPY = {
      current: { text: 'Current: 80% · $18,450 (24 active contracts)', tone: 'text-emerald-telemetry' },
      due: { text: 'Due Today: 11% · $2,400 (Telegram reminders sent)', tone: 'text-amber-telemetry' },
      overdue: { text: 'Overdue 3d+: 9% · $2,150 (Collector escalated)', tone: 'text-alert-telemetry' },
    };

    agingButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var bucket = btn.getAttribute('data-aging-bucket');
        var info = AGING_COPY[bucket];
        if (!info || !agingReadout) return;

        agingReadout.textContent = info.text;
        agingReadout.className = 'tabular-nums ' + info.tone;

        agingButtons.forEach(function (other) {
          var active = other === btn;
          other.setAttribute('aria-pressed', active ? 'true' : 'false');
          var ob = other.getAttribute('data-aging-bucket');
          if (active) {
            var activeStyle =
              ob === 'current'
                ? 'border-emerald-telemetry/35 bg-emerald-telemetry/10 text-emerald-telemetry'
                : ob === 'due'
                  ? 'border-amber-telemetry/35 bg-amber-telemetry/10 text-amber-telemetry'
                  : 'border-alert-telemetry/35 bg-alert-telemetry/10 text-alert-telemetry';
            other.className = 'rounded border px-2 py-1.5 text-left transition-colors ' + activeStyle;
          } else {
            other.className = 'rounded border border-white/[0.10] bg-surface px-2 py-1.5 text-left text-secondary hover:text-mercury transition-colors';
          }
        });
      });
    });

    // Panel 3: 3-state stock transfer stepper
    var stepButtons = Array.prototype.slice.call(document.querySelectorAll('[data-transfer-step]'));
    var stepBadge = document.getElementById('transfer-step-badge');
    var stepDetail = document.getElementById('transfer-step-detail');
    var TRANSFER_STEPS = [
      '13:52:00 ICT · Transfer request #TR-508 created for 24 units; awaiting HQ dispatch scan.',
      '13:58:44 ICT · 24/24 SKU barcodes scanned onto van by Sokha Chan (HQ Warehouse Bay).',
      '14:05:19 ICT · Received & locked at Sen Sok (+24 units) with Vanna Meas PIN #0102 sign-off.',
    ];

    stepButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var idx = Number(btn.getAttribute('data-transfer-step')) || 0;
        if (stepBadge) {
          stepBadge.textContent = 'Step ' + (idx + 1) + ' of 3';
        }
        if (stepDetail) {
          stepDetail.textContent = TRANSFER_STEPS[idx] || TRANSFER_STEPS[0];
        }
        stepButtons.forEach(function (other, oIdx) {
          if (oIdx === idx) {
            other.setAttribute('aria-current', 'step');
            other.className = 'min-h-[38px] rounded-btn border border-cyan bg-cyan/15 px-2.5 font-mono text-xs font-medium text-cyan transition-colors';
          } else {
            other.removeAttribute('aria-current');
            other.className = 'min-h-[38px] rounded-btn border border-white/[0.10] bg-surface px-2.5 font-mono text-xs font-medium text-secondary hover:text-mercury transition-colors';
          }
        });
      });
    });
  }

  // ---------------------------------------------------------------------------
  // Section 3 (#previews): Keyboard & Tab-Driven ERP Inspector
  // ---------------------------------------------------------------------------
  var TELEMETRY_DATA = {
    pos: [
      {
        id: 'POS-8891',
        title: 'Toul Tom Poung HQ · Counter 01',
        subtitle: 'Mixed USD + KHR · Bakong KHQR',
        amountUsd: 148.50,
        status: 'Settled',
        tone: 'emerald',
        timestamp: '2026-12-01 14:22:08 ICT',
        cashier: 'Sokha Chan (PIN #4412)',
        rail: 'Bakong KHQR ($100.00) + Cash KHR (200,000 ៛)',
        changeIssued: '3,700 ៛ returned from drawer',
        backupSync: 'Cloud + Local NAS · 14:22:11 ICT',
        items: [
          { sku: 'SKU-4012', name: 'Makita Cordless Drill 18V', qty: 1, totalUsd: 112.00 },
          { sku: 'SKU-1189', name: 'Heavy Brass Padlock 60mm', qty: 3, totalUsd: 36.50 },
        ],
        auditTrail: [
          '14:21:54 · Barcode scan completed by Sokha Chan',
          '14:22:04 · KHQR reference #BK-903182 verified via ABA',
          '14:22:08 · Dual-currency receipt printed (rate 4,050 ៛)',
        ],
      },
      {
        id: 'POS-8890',
        title: 'Daun Penh Branch · Counter 02',
        subtitle: 'Cash USD + Riel Change',
        amountUsd: 64.25,
        status: 'Settled',
        tone: 'emerald',
        timestamp: '2026-12-01 14:15:40 ICT',
        cashier: 'Bopha Lim (PIN #2190)',
        rail: 'Cash USD ($70.00 tendered)',
        changeIssued: '23,300 ៛ returned ($5.75 equiv.)',
        backupSync: 'Cloud + Local NAS · 14:15:43 ICT',
        items: [
          { sku: 'SKU-2204', name: 'PVC Conduit Bundle 20mm', qty: 5, totalUsd: 42.50 },
          { sku: 'SKU-3091', name: 'LED Floodlight 50W IP65', qty: 1, totalUsd: 21.75 },
        ],
        auditTrail: [
          '14:15:21 · Retail basket priced in USD/KHR',
          '14:15:36 · Cash drawer opened once for change',
          '14:15:40 · Inventory deducted at Daun Penh warehouse',
        ],
      },
      {
        id: 'POS-8889',
        title: 'Sen Sok Counter · Counter 01',
        subtitle: 'Void Override · Manager PIN',
        amountUsd: 38.00,
        status: 'PIN Logged',
        tone: 'amber',
        timestamp: '2026-12-01 13:58:12 ICT',
        cashier: 'Dara Kim (PIN #1084) -> Auth: Vanna Meas (PIN #0102)',
        rail: 'Line-item void before tender',
        changeIssued: '0 ៛ (Voided before drawer open)',
        backupSync: 'Cloud + Local NAS · 13:58:14 ICT',
        items: [
          { sku: 'SKU-8840', name: 'Water Pump Pressure Switch (Voided)', qty: 2, totalUsd: 38.00 },
        ],
        auditTrail: [
          '13:57:50 · Void requested by Dara Kim (reason: wrong spec)',
          '13:58:09 · Manager PIN #0102 entered by Vanna Meas',
          '13:58:12 · Immutable void alert sent to Owner Telegram',
        ],
      },
      {
        id: 'POS-8888',
        title: 'Tuol Kork Outlet · Counter 03',
        subtitle: 'Offline Queue Reconciled',
        amountUsd: 215.00,
        status: 'Synced',
        tone: 'cyan',
        timestamp: '2026-12-01 13:41:05 ICT',
        cashier: 'Rithy Seng (PIN #3319)',
        rail: 'Wing Transfer ($215.00)',
        changeIssued: '0 ៛ (Exact transfer match)',
        backupSync: 'Reconnected & Synced · 13:44:29 ICT',
        items: [
          { sku: 'SKU-5501', name: 'Commercial Rice Cooker 10L', qty: 2, totalUsd: 168.00 },
          { sku: 'SKU-5518', name: 'Stainless Prep Tray Set', qty: 4, totalUsd: 47.00 },
        ],
        auditTrail: [
          '13:41:05 · Recorded offline during ISP drop (queue #Q-19)',
          '13:41:06 · Thermal receipt printed locally on LAN',
          '13:44:29 · Auto-reconciled to HQ server with checksum match',
        ],
      },
      {
        id: 'POS-8887',
        title: 'Toul Tom Poung HQ · Wholesale Desk',
        subtitle: 'ABA Bank Match · Net 0',
        amountUsd: 640.00,
        status: 'Settled',
        tone: 'emerald',
        timestamp: '2026-12-01 13:12:49 ICT',
        cashier: 'Sokha Chan (PIN #4412)',
        rail: 'ABA PayWay Corporate Transfer',
        changeIssued: '0 ៛',
        backupSync: 'Cloud + Local NAS · 13:12:52 ICT',
        items: [
          { sku: 'SKU-7100', name: 'Copper Wiring Spool 2.5mm (Box)', qty: 8, totalUsd: 640.00 },
        ],
        auditTrail: [
          '13:12:18 · Wholesale tier price rule applied automatically',
          '13:12:44 · ABA transfer #ABA-774129 matched to invoice',
          '13:12:49 · Stock batch deducted from HQ Main Bay',
        ],
      },
    ],
    loans: [
      {
        id: 'LN-1042',
        title: 'Motorbike Collateral · Daun Penh',
        subtitle: 'Honda Dream 2024 · 3d Overdue',
        amountUsd: 1200.00,
        status: 'Overdue 3d',
        tone: 'alert',
        timestamp: 'Due 2026-11-28 · Accrual active',
        borrower: 'Chenda K. · Collector: Dara Kim',
        terms: '1.8% monthly flat · 6 installments · Late fee $2.00/day',
        collateral: 'Original Moto Card + Plate #PP-1KR-4821 (Vault B2)',
        backupSync: 'Cloud + Local NAS · 14:20:00 ICT',
        schedule: [
          { num: '#01', due: '2026-10-28', principal: 200.00, interest: 21.60, status: 'Paid' },
          { num: '#02', due: '2026-11-28', principal: 200.00, interest: 21.60, status: 'Overdue (+$6.00 fee)' },
          { num: '#03', due: '2026-12-28', principal: 200.00, interest: 21.60, status: 'Upcoming' },
        ],
        auditTrail: [
          '2026-11-29 · Day 1 overdue Telegram alert sent to collector',
          '2026-12-01 · 3-day late accrual ($6.00) computed automatically',
        ],
      },
      {
        id: 'LN-1039',
        title: 'Gold Pawn · Toul Tom Poung HQ',
        subtitle: '18K Gold Chain (22.5g) · Current',
        amountUsd: 1850.00,
        status: 'Current',
        tone: 'emerald',
        timestamp: 'Next due 2026-12-10',
        borrower: 'Sovann P. · Officer: Sokha Chan',
        terms: '1.5% monthly reducing · 4 installments',
        collateral: 'Sealed Pouch #GP-904 · Weight verified 22.5g',
        backupSync: 'Cloud + Local NAS · 14:20:00 ICT',
        schedule: [
          { num: '#01', due: '2026-11-10', principal: 462.50, interest: 27.75, status: 'Paid' },
          { num: '#02', due: '2026-12-10', principal: 462.50, interest: 20.81, status: 'Due in 9d' },
          { num: '#03', due: '2027-01-10', principal: 462.50, interest: 13.88, status: 'Upcoming' },
        ],
        auditTrail: [
          '2026-11-10 · Installment #01 paid via KHQR ($490.25)',
          '2026-12-01 · Vault barcode verified during morning audit',
        ],
      },
      {
        id: 'LN-1035',
        title: 'Working Capital · Sen Sok',
        subtitle: 'Shop Inventory Line · Due Today',
        amountUsd: 2400.00,
        status: 'Due Today',
        tone: 'amber',
        timestamp: 'Due 2026-12-01 17:00 ICT',
        borrower: 'Malis T. · Collector: Rithy Seng',
        terms: '1.6% monthly reducing · 6 installments',
        collateral: 'Land Title Copy + Guarantor Signature',
        backupSync: 'Cloud + Local NAS · 14:20:00 ICT',
        schedule: [
          { num: '#01', due: '2026-11-01', principal: 400.00, interest: 38.40, status: 'Paid' },
          { num: '#02', due: '2026-12-01', principal: 400.00, interest: 32.00, status: 'Due Today' },
          { num: '#03', due: '2027-01-01', principal: 400.00, interest: 25.60, status: 'Upcoming' },
        ],
        auditTrail: [
          '2026-12-01 08:30 · Morning Telegram reminder delivered',
          '2026-12-01 13:10 · Collector assigned for 16:00 pickup',
        ],
      },
      {
        id: 'LN-1028',
        title: 'Equipment Loan · Tuol Kork',
        subtitle: 'Commercial Oven Set · 7d Overdue',
        amountUsd: 950.00,
        status: 'Overdue 7d',
        tone: 'alert',
        timestamp: 'Due 2026-11-24 · Escalated',
        borrower: 'Pisal N. · Collector: Vanna Meas',
        terms: '2.0% monthly flat · 5 installments · Late fee $1.50/day',
        collateral: 'Equipment Serial #OV-88219 + Post-dated Check',
        backupSync: 'Cloud + Local NAS · 14:20:00 ICT',
        schedule: [
          { num: '#02', due: '2026-10-24', principal: 190.00, interest: 19.00, status: 'Paid' },
          { num: '#03', due: '2026-11-24', principal: 190.00, interest: 19.00, status: 'Overdue (+$10.50 fee)' },
          { num: '#04', due: '2026-12-24', principal: 190.00, interest: 19.00, status: 'Upcoming' },
        ],
        auditTrail: [
          '2026-11-27 · Collector field visit note logged',
          '2026-12-01 · Branch manager escalation flag active',
        ],
      },
      {
        id: 'LN-1021',
        title: 'Inventory Bridge · Toul Tom Poung HQ',
        subtitle: 'Wholesale Restock · Settled',
        amountUsd: 3100.00,
        status: 'Settled',
        tone: 'emerald',
        timestamp: 'Closed 2026-11-30 16:40 ICT',
        borrower: 'Kosal V. · Officer: Sokha Chan',
        terms: '1.4% monthly flat · 3 installments',
        collateral: 'Released · Collateral receipt signed',
        backupSync: 'Archived & Locked · 2026-11-30 16:40:05 ICT',
        schedule: [
          { num: '#01', due: '2026-09-30', principal: 1033.33, interest: 43.40, status: 'Paid' },
          { num: '#02', due: '2026-10-30', principal: 1033.33, interest: 43.40, status: 'Paid' },
          { num: '#03', due: '2026-11-30', principal: 1033.34, interest: 43.40, status: 'Paid' },
        ],
        auditTrail: [
          '2026-11-30 · Final payoff cleared via ACLEDA transfer',
          '2026-11-30 · Collateral vault release signed with PIN #4412',
        ],
      },
    ],
    audit: [
      {
        id: 'AUD-0419',
        title: 'Stock Transfer · HQ -> Sen Sok',
        subtitle: '24 Units · Barcode Verified',
        deltaLabel: '-24 HQ / +24 SS',
        status: 'Verified',
        tone: 'emerald',
        timestamp: '2026-12-01 14:05:19 ICT',
        actor: 'Vanna Meas (Manager PIN #0102)',
        terminal: 'WH-SCANNER-04 · Toul Tom Poung Bay',
        beforeAfter: 'HQ Qty: 112 -> 88 units | Sen Sok Qty: 6 -> 30 units',
        backupSync: 'Snapshot #BK-20261201-1405 · Cloud + Local',
        auditTrail: [
          '13:52:00 · Transfer request #TR-508 approved by HQ',
          '14:05:19 · 24 barcodes scanned on arrival at Sen Sok',
        ],
      },
      {
        id: 'AUD-0418',
        title: 'Manager PIN Void Override',
        subtitle: 'Invoice POS-8889 · $38.00',
        deltaLabel: '-$38.00 Void',
        status: 'PIN Auth',
        tone: 'amber',
        timestamp: '2026-12-01 13:58:12 ICT',
        actor: 'Vanna Meas (Manager PIN #0102) for Dara Kim',
        terminal: 'TERM-SS-01 · Sen Sok Counter',
        beforeAfter: 'Ticket #8889: 2x Pressure Switch removed prior to payment',
        backupSync: 'Immutable Audit Row #99412 · Synced',
        auditTrail: [
          '13:57:50 · Void reason code [WRONG_SPEC] logged',
          '13:58:12 · Owner Telegram alert dispatched automatically',
        ],
      },
      {
        id: 'AUD-0417',
        title: 'Blind Shift Cash Closeout',
        subtitle: 'Daun Penh · Morning Shift',
        deltaLabel: '$0.00 Variance',
        status: 'Balanced',
        tone: 'emerald',
        timestamp: '2026-12-01 12:04:33 ICT',
        actor: 'Bopha Lim (Cashier PIN #2190)',
        terminal: 'TERM-DP-02 · Daun Penh Branch',
        beforeAfter: 'Counted: $1,140.00 + 810,000 ៛ ($1,340.00 total) = Expected',
        backupSync: 'Shift Ledger #SH-882 · Cloud + Local',
        auditTrail: [
          '12:02:11 · Blind count submitted without expected total preview',
          '12:04:33 · Zero variance confirmed; drawer sealed',
        ],
      },
      {
        id: 'AUD-0416',
        title: 'Daily FX Rate Confirmation',
        subtitle: 'All 4 Branches · 4,050 ៛',
        deltaLabel: '1 USD = 4,050 ៛',
        status: 'Locked',
        tone: 'cyan',
        timestamp: '2026-12-01 07:30:00 ICT',
        actor: 'Owner Policy Rule (Auto-Apply)',
        terminal: 'HQ-CORE-01 · Phnom Penh',
        beforeAfter: 'Active rate locked at 4,050 ៛ with 100 ៛ receipt rounding',
        backupSync: 'Config Revision #FX-335 · Replicated',
        auditTrail: [
          '07:30:00 · Rate pushed to HQ, Daun Penh, Sen Sok, Tuol Kork',
          '07:30:04 · All 4 branch terminals acknowledged rate hash',
        ],
      },
      {
        id: 'AUD-0415',
        title: 'Encrypted Cloud + Local Backup',
        subtitle: 'Full Ledger & Collateral Vault',
        deltaLabel: '100% Checksum',
        status: 'Healthy',
        tone: 'emerald',
        timestamp: '2026-12-01 14:00:00 ICT',
        actor: 'Automated Telemetry Daemon',
        terminal: 'BACKUP-NODE-PP · AES-256',
        beforeAfter: '14,820 transactions + 312 active loan schedules verified',
        backupSync: 'Snapshot #SN-20261201-1400 · Verified',
        auditTrail: [
          '14:00:00 · Incremental snapshot written to local encrypted NAS',
          '14:00:06 · Cloud mirror checksum verified without drift',
        ],
      },
    ],
  };

  var SIM_SALE_TEMPLATES = [
    {
      branch: 'Toul Tom Poung HQ · Counter 02',
      heroBranch: 'Toul Tom Poung HQ',
      subtitle: 'Bakong KHQR + KHR Change',
      amountUsd: 86.50,
      cashier: 'Sokha Chan (PIN #4412)',
      rail: 'Bakong KHQR ($60.00) + Cash KHR (120,000 ៛)',
      changeIssued: '12,700 ៛ returned from drawer',
      items: [
        { sku: 'SKU-6210', name: 'Schneider Breaker 32A 2P', qty: 4, totalUsd: 62.00 },
        { sku: 'SKU-1044', name: 'Insulated Pliers Set', qty: 1, totalUsd: 24.50 },
      ],
    },
    {
      branch: 'Daun Penh Branch · Counter 01',
      heroBranch: 'Daun Penh',
      subtitle: 'ABA Transfer + Barcode Print',
      amountUsd: 134.00,
      cashier: 'Bopha Lim (PIN #2190)',
      rail: 'ABA Instant QR ($134.00 exact)',
      changeIssued: '0 ៛ (Exact digital match)',
      items: [
        { sku: 'SKU-3190', name: 'Submersible Water Pump 0.5HP', qty: 1, totalUsd: 118.00 },
        { sku: 'SKU-2219', name: 'Check Valve Brass 1in', qty: 2, totalUsd: 16.00 },
      ],
    },
    {
      branch: 'Sen Sok Counter · Counter 02',
      heroBranch: 'Sen Sok',
      subtitle: 'Mixed USD Cash + Riel Tender',
      amountUsd: 49.75,
      cashier: 'Dara Kim (PIN #1084)',
      rail: 'Cash USD ($40.00) + Cash KHR (40,000 ៛)',
      changeIssued: '500 ៛ returned from drawer',
      items: [
        { sku: 'SKU-4402', name: 'Ceramic Tile Blade 110mm', qty: 5, totalUsd: 35.00 },
        { sku: 'SKU-1018', name: 'Safety Goggles Anti-Fog', qty: 3, totalUsd: 14.75 },
      ],
    },
  ];

  function initInspector() {
    var previewsSection = document.getElementById('previews');
    var tabButtons = Array.prototype.slice.call(document.querySelectorAll('[data-feed-tab]'));
    var panelEl = document.getElementById('inspector-panel');
    var rowsContainer = document.getElementById('inspector-rows');
    var detailContainer = document.getElementById('inspector-detail');
    var dualBtn = document.getElementById('currency-dual-btn');
    var usdBtn = document.getElementById('currency-usd-btn');
    var filterInput = document.getElementById('inspector-filter');
    var filterClearBtn = document.getElementById('inspector-filter-clear');
    var simNewSaleBtn = document.getElementById('sim-new-sale-btn');

    if (!tabButtons.length || !panelEl || !rowsContainer || !detailContainer) return;

    var state = {
      activeTab: 'pos',
      selectedIndex: 0,
      currencyMode: 'dual',
      filterQuery: '',
      saleSeq: 8892,
      saleCursor: 0,
      actionNotes: {},
    };

    function getFilteredList() {
      var list = TELEMETRY_DATA[state.activeTab] || [];
      var q = state.filterQuery.trim().toLowerCase();
      if (!q) return list;

      return list.filter(function (row) {
        var haystack = [
          row.id,
          row.title,
          row.subtitle,
          row.status,
          row.cashier || '',
          row.borrower || '',
          row.actor || '',
          row.rail || '',
          row.collateral || '',
          row.beforeAfter || '',
        ].join(' ').toLowerCase();
        return haystack.indexOf(q) !== -1;
      });
    }

    function updateCurrencyButtons() {
      var isDual = state.currencyMode === 'dual';
      if (dualBtn) {
        dualBtn.setAttribute('aria-pressed', isDual ? 'true' : 'false');
        dualBtn.className = isDual
          ? 'min-h-[36px] rounded-btn border border-cyan bg-cyan/15 px-3 font-mono text-xs font-medium text-cyan transition-colors'
          : 'min-h-[36px] rounded-btn border border-white/[0.12] bg-floor px-3 font-mono text-xs font-medium text-secondary hover:bg-active hover:text-mercury transition-colors';
      }
      if (usdBtn) {
        usdBtn.setAttribute('aria-pressed', !isDual ? 'true' : 'false');
        usdBtn.className = !isDual
          ? 'min-h-[36px] rounded-btn border border-cyan bg-cyan/15 px-3 font-mono text-xs font-medium text-cyan transition-colors'
          : 'min-h-[36px] rounded-btn border border-white/[0.12] bg-floor px-3 font-mono text-xs font-medium text-secondary hover:bg-active hover:text-mercury transition-colors';
      }
    }

    function renderTabs() {
      tabButtons.forEach(function (btn) {
        var isSelected = btn.getAttribute('data-feed-tab') === state.activeTab;
        btn.setAttribute('aria-selected', isSelected ? 'true' : 'false');
        btn.setAttribute('tabindex', isSelected ? '0' : '-1');
        btn.className = isSelected
          ? 'min-h-[44px] rounded-btn border border-white/[0.12] bg-panel px-3.5 text-sm font-medium text-cyan transition-colors'
          : 'min-h-[44px] rounded-btn border border-transparent px-3.5 text-sm font-medium text-secondary hover:bg-active hover:text-mercury transition-colors';
        if (isSelected) {
          panelEl.setAttribute('aria-labelledby', btn.id);
        }
      });
    }

    function renderDetail(record) {
      if (!record) {
        detailContainer.innerHTML =
          '<div class="rounded-bento border border-white/[0.08] bg-surface p-5 font-mono text-xs text-secondary">' +
            'No matching record selected. Adjust or clear the filter to inspect branch telemetry.' +
          '</div>';
        return;
      }

      var badgeClass = getToneClasses(record.tone);
      var noteKey = state.activeTab + ':' + record.id;
      var actionNote = state.actionNotes[noteKey] || '';
      var bodyHtml = '';

      if (state.activeTab === 'pos') {
        var itemRows = record.items.map(function (item) {
          return (
            '<div class="flex items-center justify-between gap-3 py-1.5 text-xs">' +
              '<span class="text-secondary"><span class="font-mono text-mercury tabular-nums">' + item.qty + 'x</span> ' + escapeHtml(item.name) + '</span>' +
              '<span class="font-mono text-mercury tabular-nums">' + formatAmount(item.totalUsd, state.currencyMode) + '</span>' +
            '</div>'
          );
        }).join('');

        bodyHtml =
          '<dl class="mt-4 space-y-2.5 border-y border-white/[0.08] py-4 text-xs">' +
            '<div class="flex items-start justify-between gap-3">' +
              '<dt class="text-secondary">Tender &amp; Rail</dt>' +
              '<dd class="text-right font-mono text-mercury">' + escapeHtml(record.rail) + '</dd>' +
            '</div>' +
            '<div class="flex items-start justify-between gap-3">' +
              '<dt class="text-secondary">Riel Change</dt>' +
              '<dd class="text-right font-mono text-mercury tabular-nums">' + escapeHtml(record.changeIssued) + '</dd>' +
            '</div>' +
            '<div class="flex items-start justify-between gap-3">' +
              '<dt class="text-secondary">Staff PIN</dt>' +
              '<dd class="text-right font-mono text-mercury">' + escapeHtml(record.cashier) + '</dd>' +
            '</div>' +
          '</dl>' +
          '<div class="mt-4">' +
            '<div class="font-mono text-xs text-secondary">Receipt Line Items</div>' +
            '<div class="mt-1.5 divide-y divide-white/[0.06] rounded-btn border border-white/[0.08] bg-surface px-3 py-1">' +
              itemRows +
            '</div>' +
          '</div>';
      } else if (state.activeTab === 'loans') {
        var scheduleRows = record.schedule.map(function (row) {
          var rowTotal = row.principal + row.interest;
          return (
            '<tr class="border-t border-white/[0.06]">' +
              '<td class="px-2.5 py-2 font-mono text-mercury tabular-nums">' + escapeHtml(row.num) + '</td>' +
              '<td class="px-2.5 py-2 font-mono text-secondary tabular-nums">' + escapeHtml(row.due) + '</td>' +
              '<td class="px-2.5 py-2 text-right font-mono text-mercury tabular-nums">' + formatAmount(rowTotal, state.currencyMode) + '</td>' +
              '<td class="px-2.5 py-2 text-right font-mono text-secondary">' + escapeHtml(row.status) + '</td>' +
            '</tr>'
          );
        }).join('');

        bodyHtml =
          '<dl class="mt-4 space-y-2.5 border-y border-white/[0.08] py-4 text-xs">' +
            '<div class="flex items-start justify-between gap-3">' +
              '<dt class="text-secondary">Borrower / Collector</dt>' +
              '<dd class="text-right font-mono text-mercury">' + escapeHtml(record.borrower) + '</dd>' +
            '</div>' +
            '<div class="flex items-start justify-between gap-3">' +
              '<dt class="text-secondary">Schedule Rule</dt>' +
              '<dd class="text-right font-mono text-mercury tabular-nums">' + escapeHtml(record.terms) + '</dd>' +
            '</div>' +
            '<div class="flex items-start justify-between gap-3">' +
              '<dt class="text-secondary">Collateral Vault</dt>' +
              '<dd class="text-right font-mono text-mercury">' + escapeHtml(record.collateral) + '</dd>' +
            '</div>' +
          '</dl>' +
          '<div class="mt-4">' +
            '<div class="font-mono text-xs text-secondary">Installment Amortization Schedule</div>' +
            '<div class="mt-1.5 overflow-x-auto rounded-btn border border-white/[0.08] bg-surface">' +
              '<table class="w-full text-left text-xs">' +
                '<thead>' +
                  '<tr class="bg-floor/70 font-mono text-secondary">' +
                    '<th class="px-2.5 py-2 font-medium">#</th>' +
                    '<th class="px-2.5 py-2 font-medium">Due Date</th>' +
                    '<th class="px-2.5 py-2 text-right font-medium">Installment</th>' +
                    '<th class="px-2.5 py-2 text-right font-medium">Status</th>' +
                  '</tr>' +
                '</thead>' +
                '<tbody>' + scheduleRows + '</tbody>' +
              '</table>' +
            '</div>' +
          '</div>';
      } else {
        bodyHtml =
          '<dl class="mt-4 space-y-2.5 border-y border-white/[0.08] py-4 text-xs">' +
            '<div class="flex items-start justify-between gap-3">' +
              '<dt class="text-secondary">Authorizing Actor</dt>' +
              '<dd class="text-right font-mono text-mercury">' + escapeHtml(record.actor) + '</dd>' +
            '</div>' +
            '<div class="flex items-start justify-between gap-3">' +
              '<dt class="text-secondary">Terminal ID</dt>' +
              '<dd class="text-right font-mono text-mercury">' + escapeHtml(record.terminal) + '</dd>' +
            '</div>' +
            '<div class="flex items-start justify-between gap-3">' +
              '<dt class="text-secondary">Ledger Delta</dt>' +
              '<dd class="text-right font-mono text-cyan tabular-nums">' + escapeHtml(record.beforeAfter) + '</dd>' +
            '</div>' +
          '</dl>';
      }

      var auditItems = record.auditTrail.map(function (entry) {
        return '<li class="font-mono text-xs text-secondary tabular-nums">' + escapeHtml(entry) + '</li>';
      }).join('');

      var primaryAmountDisplay =
        state.activeTab === 'audit'
          ? escapeHtml(record.deltaLabel)
          : formatAmount(record.amountUsd, state.currencyMode);

      var actionButtonLabel =
        state.activeTab === 'loans' ? 'Dispatch Telegram Reminder' : 'Verify Backup Checksum';

      detailContainer.innerHTML =
        '<div class="flex flex-wrap items-start justify-between gap-3">' +
          '<div>' +
            '<div class="flex items-center gap-2">' +
              '<span class="font-mono text-sm font-medium text-cyan tabular-nums">' + escapeHtml(record.id) + '</span>' +
              '<span class="rounded border px-2 py-0.5 font-mono text-xs ' + badgeClass + '">' + escapeHtml(record.status) + '</span>' +
            '</div>' +
            '<h3 class="mt-1.5 font-display text-base font-medium text-mercury">' + escapeHtml(record.title) + '</h3>' +
            '<p class="mt-0.5 font-mono text-xs text-secondary tabular-nums">' + escapeHtml(record.timestamp) + '</p>' +
          '</div>' +
          '<div class="text-right">' +
            '<div class="font-mono text-xs text-secondary">' + (state.activeTab === 'loans' ? 'Principal' : state.activeTab === 'pos' ? 'Total' : 'Delta') + '</div>' +
            '<div class="mt-0.5 font-mono text-sm font-medium text-mercury tabular-nums">' + primaryAmountDisplay + '</div>' +
          '</div>' +
        '</div>' +
        bodyHtml +
        '<div class="mt-4">' +
          '<div class="font-mono text-xs text-secondary">Immutable Action Log</div>' +
          '<ul class="mt-1.5 space-y-1 rounded-btn border border-white/[0.08] bg-surface p-3">' +
            auditItems +
          '</ul>' +
        '</div>' +
        '<div class="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-4">' +
          '<div class="font-mono text-xs text-secondary tabular-nums">' +
            '<span class="text-emerald-telemetry">Backup:</span> ' + escapeHtml(record.backupSync) +
          '</div>' +
          '<button id="inspector-action-btn" type="button" class="min-h-[36px] rounded-btn border border-white/[0.16] bg-surface px-3 font-mono text-xs font-medium text-mercury hover:bg-active hover:border-cyan transition-colors">' +
            actionButtonLabel +
          '</button>' +
        '</div>' +
        (actionNote
          ? '<p class="mt-3 rounded-btn border border-emerald-telemetry/30 bg-emerald-telemetry/10 px-3 py-2 font-mono text-xs text-emerald-telemetry tabular-nums">' + escapeHtml(actionNote) + '</p>'
          : '');

      var actionBtn = document.getElementById('inspector-action-btn');
      if (actionBtn) {
        actionBtn.addEventListener('click', function () {
          var timeStr = getTimeNow();
          state.actionNotes[noteKey] =
            state.activeTab === 'loans'
              ? 'Telegram payment reminder queued for ' + record.id + ' at ' + timeStr + ' ICT.'
              : 'Checksum verified for ' + record.id + ' across local NAS & cloud mirror at ' + timeStr + ' ICT.';
          renderDetail(record);
        });
      }
    }

    function renderRows(focusSelected) {
      var list = getFilteredList();
      if (state.selectedIndex >= list.length) {
        state.selectedIndex = 0;
      }

      rowsContainer.innerHTML = '';

      if (!list.length) {
        rowsContainer.innerHTML =
          '<div class="px-4 py-8 text-center">' +
            '<p class="font-mono text-xs text-secondary">No telemetry rows match "' + escapeHtml(state.filterQuery) + '".</p>' +
            '<button id="inspector-empty-reset" type="button" class="mt-3 min-h-[36px] rounded-btn border border-white/[0.14] bg-panel px-3 font-mono text-xs text-cyan hover:bg-active">Reset filter</button>' +
          '</div>';
        var emptyReset = document.getElementById('inspector-empty-reset');
        if (emptyReset && filterInput) {
          emptyReset.addEventListener('click', function () {
            state.filterQuery = '';
            filterInput.value = '';
            if (filterClearBtn) filterClearBtn.classList.add('hidden');
            state.selectedIndex = 0;
            renderRows(false);
            filterInput.focus();
          });
        }
        renderDetail(null);
        return;
      }

      list.forEach(function (row, idx) {
        var isSelected = idx === state.selectedIndex;
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.setAttribute('role', 'option');
        btn.setAttribute('aria-selected', isSelected ? 'true' : 'false');
        btn.setAttribute('data-row-index', String(idx));
        btn.className = 'inspector-row grid w-full grid-cols-12 items-center gap-2 px-4 py-3.5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan focus-visible:ring-inset';

        var rightValue =
          state.activeTab === 'audit'
            ? escapeHtml(row.deltaLabel)
            : state.currencyMode === 'usd'
              ? formatUsd(row.amountUsd)
              : formatUsd(row.amountUsd) + '<span class="block text-[11px] text-secondary">' + formatKhr(row.amountUsd) + '</span>';

        var badgeClass = getToneClasses(row.tone);

        btn.innerHTML =
          '<div class="col-span-3 sm:col-span-3">' +
            '<span class="font-mono text-xs font-medium text-cyan tabular-nums">' + escapeHtml(row.id) + '</span>' +
          '</div>' +
          '<div class="col-span-5 sm:col-span-4 min-w-0">' +
            '<div class="truncate text-sm font-medium text-mercury">' + escapeHtml(row.title) + '</div>' +
            '<div class="truncate font-mono text-xs text-secondary">' + escapeHtml(row.subtitle) + '</div>' +
          '</div>' +
          '<div class="col-span-4 sm:col-span-3 text-right font-mono text-xs font-medium text-mercury tabular-nums">' +
            rightValue +
          '</div>' +
          '<div class="hidden sm:col-span-2 sm:flex sm:justify-end">' +
            '<span class="rounded border px-2 py-0.5 font-mono text-[11px] ' + badgeClass + '">' + escapeHtml(row.status) + '</span>' +
          '</div>';

        btn.addEventListener('click', function () {
          state.selectedIndex = idx;
          renderRows(false);
          renderDetail(row);
        });

        rowsContainer.appendChild(btn);

        if (focusSelected && isSelected) {
          btn.focus();
        }
      });

      renderDetail(list[state.selectedIndex]);
    }

    function switchTab(tabName) {
      state.activeTab = tabName;
      state.selectedIndex = 0;
      renderTabs();
      renderRows(false);
    }

    function setCurrencyMode(mode) {
      state.currencyMode = mode === 'usd' ? 'usd' : 'dual';
      sharedApi.currencyMode = state.currencyMode;
      updateCurrencyButtons();
      renderRows(false);
      if (sharedApi.refreshHeroCurrency) {
        sharedApi.refreshHeroCurrency();
      }
    }

    tabButtons.forEach(function (btn, idx) {
      btn.addEventListener('click', function () {
        switchTab(btn.getAttribute('data-feed-tab'));
      });

      btn.addEventListener('keydown', function (event) {
        var nextIdx = null;
        if (event.key === 'ArrowRight') nextIdx = (idx + 1) % tabButtons.length;
        else if (event.key === 'ArrowLeft') nextIdx = (idx - 1 + tabButtons.length) % tabButtons.length;
        else if (event.key === 'Home') nextIdx = 0;
        else if (event.key === 'End') nextIdx = tabButtons.length - 1;

        if (nextIdx !== null) {
          event.preventDefault();
          var targetTab = tabButtons[nextIdx];
          switchTab(targetTab.getAttribute('data-feed-tab'));
          targetTab.focus();
        }
      });
    });

    function moveSelection(delta, focusRow) {
      var list = getFilteredList();
      if (!list.length) return;
      state.selectedIndex = (state.selectedIndex + delta + list.length) % list.length;
      renderRows(focusRow);
    }

    rowsContainer.addEventListener('keydown', function (event) {
      var list = getFilteredList();
      if (!list.length) return;

      var handled = true;
      if (event.key === 'ArrowDown' || event.key === 'j' || event.key === 'J') {
        moveSelection(1, true);
      } else if (event.key === 'ArrowUp' || event.key === 'k' || event.key === 'K') {
        moveSelection(-1, true);
      } else if (event.key === 'Home') {
        state.selectedIndex = 0;
        renderRows(true);
      } else if (event.key === 'End') {
        state.selectedIndex = list.length - 1;
        renderRows(true);
      } else {
        handled = false;
      }

      if (handled) {
        event.preventDefault();
      }
    });

    // Allow J / K row navigation anywhere inside #previews when not typing in filter input
    if (previewsSection) {
      previewsSection.addEventListener('keydown', function (event) {
        var tag = event.target && event.target.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
        if (rowsContainer.contains(event.target)) return;
        if (event.key === 'j' || event.key === 'J') {
          event.preventDefault();
          moveSelection(1, false);
        } else if (event.key === 'k' || event.key === 'K') {
          event.preventDefault();
          moveSelection(-1, false);
        }
      });
    }

    if (filterInput) {
      filterInput.addEventListener('input', function () {
        state.filterQuery = filterInput.value;
        state.selectedIndex = 0;
        if (filterClearBtn) {
          filterClearBtn.classList.toggle('hidden', !state.filterQuery.trim());
        }
        renderRows(false);
      });
    }

    if (filterClearBtn && filterInput) {
      filterClearBtn.addEventListener('click', function () {
        state.filterQuery = '';
        filterInput.value = '';
        filterClearBtn.classList.add('hidden');
        state.selectedIndex = 0;
        renderRows(false);
        filterInput.focus();
      });
    }

    if (simNewSaleBtn) {
      simNewSaleBtn.addEventListener('click', function () {
        var tpl = SIM_SALE_TEMPLATES[state.saleCursor % SIM_SALE_TEMPLATES.length];
        var saleId = 'POS-' + state.saleSeq;
        var timeNow = getTimeNow();
        state.saleSeq += 1;
        state.saleCursor += 1;

        var newSale = {
          id: saleId,
          title: tpl.branch,
          subtitle: tpl.subtitle,
          amountUsd: tpl.amountUsd,
          status: 'Settled',
          tone: 'emerald',
          timestamp: '2026-12-01 ' + timeNow + ' ICT',
          cashier: tpl.cashier,
          rail: tpl.rail,
          changeIssued: tpl.changeIssued,
          backupSync: 'Cloud + Local NAS · ' + timeNow + ' ICT',
          items: tpl.items,
          auditTrail: [
            timeNow + ' · Barcode basket totaled at 4,050 ៛ rate',
            timeNow + ' · Payment verified and drawer reconciled',
            timeNow + ' · Thermal receipt printed + backup mirrored',
          ],
        };

        TELEMETRY_DATA.pos.unshift(newSale);
        state.filterQuery = '';
        if (filterInput) filterInput.value = '';
        if (filterClearBtn) filterClearBtn.classList.add('hidden');
        state.activeTab = 'pos';
        state.selectedIndex = 0;
        renderTabs();
        renderRows(false);

        if (sharedApi.addHeroSale) {
          sharedApi.addHeroSale(tpl.heroBranch, tpl.amountUsd, saleId + ' · ' + tpl.subtitle);
        }
      });
    }

    if (dualBtn) {
      dualBtn.addEventListener('click', function () {
        setCurrencyMode('dual');
      });
    }

    if (usdBtn) {
      usdBtn.addEventListener('click', function () {
        setCurrencyMode('usd');
      });
    }

    sharedApi.switchInspectorTab = switchTab;
    sharedApi.setCurrencyMode = setCurrencyMode;

    renderTabs();
    updateCurrencyButtons();
    renderRows(false);
  }

  // ---------------------------------------------------------------------------
  // Section 4 (#process): Interactive 4-Phase Cycle Bar
  // ---------------------------------------------------------------------------
  function initProcessCycle() {
    var phaseButtons = Array.prototype.slice.call(document.querySelectorAll('[data-cycle-phase]'));
    var progressBar = document.getElementById('cycle-progress-bar');
    var progressLabel = document.getElementById('cycle-progress-label');
    var deliverablePanel = document.getElementById('process-deliverable-panel');
    if (!phaseButtons.length || !deliverablePanel) return;

    var PHASES = [
      {
        title: 'Phase 01 Deliverable · Signed Rule Matrix',
        desc: 'Complete inventory of branch roles, 4,050 ៛ rounding rules, collateral interest math, and Excel column mapping before build begins.',
        gate: 'Gate: Owner Rule Sign-Off',
        width: '25%',
        counter: 'Phase 01 / 04 Active',
      },
      {
        title: 'Phase 02 Deliverable · Screen & Receipt Blueprint',
        desc: 'Approved Khmer and English 80mm thermal receipt layout, cashier void PIN prompts, and branch warehouse permission tree.',
        gate: 'Gate: Layout & PIN Tree Approval',
        width: '50%',
        counter: 'Phase 02 / 04 Active',
      },
      {
        title: 'Phase 03 Deliverable · Staging Build & Clean Migration',
        desc: 'Working software loaded with your cleaned opening balances, verified against offline LAN queueing and dual-currency drawer math.',
        gate: 'Gate: Parallel Balance Check',
        width: '75%',
        counter: 'Phase 03 / 04 Active',
      },
      {
        title: 'Phase 04 Deliverable · Branch Cutover & Direct SLA',
        desc: 'On-site cashier and collector training across your Phnom Penh outlets, live evening Telegram closeouts, and direct engineer support.',
        gate: 'Gate: Live Drawer Reconciliation',
        width: '100%',
        counter: 'Phase 04 / 04 Active',
      },
    ];

    function selectPhase(index) {
      var phase = PHASES[index] || PHASES[0];
      if (progressBar) progressBar.style.width = phase.width;
      if (progressLabel) progressLabel.textContent = phase.counter;

      phaseButtons.forEach(function (btn, idx) {
        var active = idx === index;
        btn.setAttribute('aria-selected', active ? 'true' : 'false');
        btn.className = active
          ? 'flex h-full w-full flex-col items-start bg-panel p-6 text-left transition-colors'
          : 'flex h-full w-full flex-col items-start p-6 text-left transition-colors hover:bg-panel/80';
        var labelSpan = btn.querySelector('span');
        if (labelSpan) {
          labelSpan.className = active
            ? 'font-mono text-xs font-medium text-cyan tabular-nums'
            : 'font-mono text-xs font-medium text-tertiary tabular-nums';
        }
      });

      deliverablePanel.innerHTML =
        '<div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">' +
          '<div>' +
            '<div class="font-mono text-xs text-cyan">' + escapeHtml(phase.title) + '</div>' +
            '<p class="mt-1 text-sm text-mercury">' + escapeHtml(phase.desc) + '</p>' +
          '</div>' +
          '<div class="shrink-0 rounded border border-white/[0.10] bg-surface px-3 py-1.5 font-mono text-xs text-emerald-telemetry">' +
            escapeHtml(phase.gate) +
          '</div>' +
        '</div>';
    }

    phaseButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var idx = Number(btn.getAttribute('data-cycle-phase')) || 0;
        selectPhase(idx);
      });
    });
  }

  // ---------------------------------------------------------------------------
  // Section 5 (#why-us): Continuity Micro-Controls
  // ---------------------------------------------------------------------------
  function initContinuityControls() {
    var verifyBtn = document.getElementById('verify-backup-btn');
    var backupOut = document.getElementById('backup-hash-output');
    var offlineBtn = document.getElementById('test-offline-queue-btn');
    var offlineOut = document.getElementById('offline-queue-output');
    var offlineCountdownTimer = null;

    if (verifyBtn && backupOut) {
      verifyBtn.addEventListener('click', function () {
        var timeNow = getTimeNow();
        backupOut.className = 'font-mono text-xs text-emerald-telemetry tabular-nums';
        backupOut.textContent = 'Verified sha256:4c8e...91a0 · Match 100% (' + timeNow + ' ICT)';
      });
    }

    if (offlineBtn && offlineOut) {
      offlineBtn.addEventListener('click', function () {
        if (offlineCountdownTimer) {
          clearInterval(offlineCountdownTimer);
        }
        var remaining = 3;
        offlineBtn.disabled = true;
        offlineOut.className = 'font-mono text-xs text-amber-telemetry tabular-nums';
        offlineOut.textContent = 'ISP Offline · Queued 3 receipts locally (' + remaining + 's)...';

        if (sharedApi.simulateOfflineSync) {
          sharedApi.simulateOfflineSync();
        }

        offlineCountdownTimer = setInterval(function () {
          remaining -= 1;
          if (remaining > 0) {
            offlineOut.textContent = 'ISP Offline · Queued 3 receipts locally (' + remaining + 's)...';
          } else {
            clearInterval(offlineCountdownTimer);
            offlineCountdownTimer = null;
            offlineBtn.disabled = false;
            offlineOut.className = 'font-mono text-xs text-emerald-telemetry tabular-nums';
            offlineOut.textContent = 'Reconnected · 3/3 queued receipts synced with 0 drift';
          }
        }, 1000);
      });
    }
  }

  // ---------------------------------------------------------------------------
  // Section 7 (#contact): Scope Chips & Consultation Form
  // ---------------------------------------------------------------------------
  function initConsultationForm() {
    var form = document.getElementById('consultation-form');
    var confirmation = document.getElementById('form-confirmation');
    var summaryList = document.getElementById('confirmation-summary');
    var telegramBtn = document.getElementById('prefilled-telegram-link');
    var resetBtn = document.getElementById('reset-form-btn');
    var scopeChips = Array.prototype.slice.call(document.querySelectorAll('[data-scope-chip]'));
    var workflowInput = document.getElementById('field-workflow');
    if (!form || !confirmation || !summaryList) return;

    var selectedModules = [];

    function syncWorkflowModules() {
      if (!workflowInput) return;
      var current = workflowInput.value.replace(/^Selected modules:[^\n]*\n?/i, '').trim();
      if (selectedModules.length) {
        var prefix = 'Selected modules: ' + selectedModules.join(', ');
        workflowInput.value = current ? prefix + '\n' + current : prefix;
      } else {
        workflowInput.value = current;
      }
      workflowInput.dispatchEvent(new Event('input', { bubbles: true }));
    }

    function toggleScopeChip(chipName, forceOn) {
      var targetChip = scopeChips.find(function (el) {
        return el.getAttribute('data-scope-chip') === chipName;
      });
      if (!targetChip) return;

      var idx = selectedModules.indexOf(chipName);
      var shouldSelect = typeof forceOn === 'boolean' ? forceOn : idx === -1;

      if (shouldSelect && idx === -1) {
        selectedModules.push(chipName);
        targetChip.setAttribute('aria-pressed', 'true');
      } else if (!shouldSelect && idx !== -1) {
        selectedModules.splice(idx, 1);
        targetChip.setAttribute('aria-pressed', 'false');
      }
      syncWorkflowModules();
    }

    scopeChips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        toggleScopeChip(chip.getAttribute('data-scope-chip'));
      });
    });

    sharedApi.selectScopeModule = function (moduleName) {
      toggleScopeChip(moduleName, true);
      var contactSection = document.getElementById('contact');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      }
      var businessInput = document.getElementById('field-business');
      if (businessInput) {
        setTimeout(function () {
          businessInput.focus();
        }, 250);
      }
    };

    var fields = [
      {
        input: document.getElementById('field-business'),
        error: document.getElementById('error-business'),
        message: 'Enter your business or shop name.',
      },
      {
        input: document.getElementById('field-scope'),
        error: document.getElementById('error-scope'),
        message: 'Enter your business type and number of branches.',
      },
      {
        input: document.getElementById('field-workflow'),
        error: document.getElementById('error-workflow'),
        message: 'Describe the main POS, loan, or ERP workflow you want fixed.',
      },
      {
        input: document.getElementById('field-contact'),
        error: document.getElementById('error-contact'),
        message: 'Enter a valid Telegram handle or Cambodia phone number.',
      },
    ];

    function setFieldError(fieldObj, msg) {
      if (!fieldObj.input || !fieldObj.error) return;
      if (msg) {
        fieldObj.input.setAttribute('aria-invalid', 'true');
        fieldObj.error.textContent = msg;
        fieldObj.error.classList.remove('hidden');
      } else {
        fieldObj.input.removeAttribute('aria-invalid');
        fieldObj.error.textContent = '';
        fieldObj.error.classList.add('hidden');
      }
    }

    fields.forEach(function (fieldObj) {
      if (!fieldObj.input) return;
      fieldObj.input.addEventListener('input', function () {
        if (fieldObj.input.value.trim().length > 0) {
          setFieldError(fieldObj, '');
        }
      });
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var firstInvalid = null;

      fields.forEach(function (fieldObj) {
        if (!fieldObj.input) return;
        var val = fieldObj.input.value.trim();
        var invalid = val.length < 2;
        if (fieldObj.input.id === 'field-contact' && val.length < 5) {
          invalid = true;
        }
        if (invalid) {
          setFieldError(fieldObj, fieldObj.message);
          if (!firstInvalid) firstInvalid = fieldObj.input;
        } else {
          setFieldError(fieldObj, '');
        }
      });

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      var businessName = fields[0].input.value.trim();
      var businessScope = fields[1].input.value.trim();
      var workflowPain = fields[2].input.value.trim();
      var contactInfo = fields[3].input.value.trim();

      summaryList.innerHTML =
        '<div class="flex flex-col sm:flex-row sm:justify-between gap-1 border-b border-white/[0.08] pb-2">' +
          '<dt class="font-mono text-xs text-secondary">Business Name</dt>' +
          '<dd class="font-medium text-mercury">' + escapeHtml(businessName) + '</dd>' +
        '</div>' +
        '<div class="flex flex-col sm:flex-row sm:justify-between gap-1 border-b border-white/[0.08] pb-2">' +
          '<dt class="font-mono text-xs text-secondary">Type &amp; Branches</dt>' +
          '<dd class="font-medium text-mercury">' + escapeHtml(businessScope) + '</dd>' +
        '</div>' +
        '<div class="flex flex-col sm:flex-row sm:justify-between gap-1 border-b border-white/[0.08] pb-2">' +
          '<dt class="font-mono text-xs text-secondary">Primary Workflow</dt>' +
          '<dd class="font-medium text-mercury whitespace-pre-line">' + escapeHtml(workflowPain) + '</dd>' +
        '</div>' +
        '<div class="flex flex-col sm:flex-row sm:justify-between gap-1">' +
          '<dt class="font-mono text-xs text-secondary">Reply Contact</dt>' +
          '<dd class="font-mono text-cyan">' + escapeHtml(contactInfo) + '</dd>' +
        '</div>';

      if (telegramBtn) {
        var prefillText = [
          'BayonSolution Consultation Request',
          'Business: ' + businessName,
          'Scope: ' + businessScope,
          'Workflow: ' + workflowPain,
          'Contact: ' + contactInfo,
        ].join('\n');
        telegramBtn.setAttribute(
          'href',
          config.telegramUrl + '?text=' + encodeURIComponent(prefillText)
        );
      }

      form.classList.add('hidden');
      confirmation.hidden = false;
      confirmation.focus();
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        form.reset();
        selectedModules = [];
        scopeChips.forEach(function (chip) {
          chip.setAttribute('aria-pressed', 'false');
        });
        fields.forEach(function (fieldObj) {
          setFieldError(fieldObj, '');
        });
        confirmation.hidden = true;
        form.classList.remove('hidden');
        if (fields[0] && fields[0].input) {
          fields[0].input.focus();
        }
      });
    }
  }

  // ---------------------------------------------------------------------------
  // Global Ctrl+K / '/' Command Palette Modal
  // ---------------------------------------------------------------------------
  function initCommandPalette() {
    var modal = document.getElementById('cmd-palette-modal');
    var dialog = document.getElementById('cmd-palette-dialog');
    var input = document.getElementById('cmd-palette-input');
    var listEl = document.getElementById('cmd-palette-list');
    var closeBtn = document.getElementById('cmd-palette-close');
    var triggers = [
      document.getElementById('nav-cmd-trigger'),
      document.getElementById('hero-cmd-trigger'),
      document.getElementById('mobile-cmd-trigger'),
    ].filter(Boolean);

    if (!modal || !dialog || !input || !listEl) return;

    var lastFocusEl = null;
    var activeIndex = 0;

    function scrollToSection(id) {
      var target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }

    var COMMANDS = [
      {
        id: 'sim-offline',
        group: 'Simulate',
        label: 'Simulate ISP Drop (3s Local Queue)',
        hint: 'Hero + Sync',
        run: function () {
          scrollToSection('hero');
          if (sharedApi.simulateOfflineSync) sharedApi.simulateOfflineSync();
        },
      },
      {
        id: 'sim-void',
        group: 'Simulate',
        label: 'Inject Void Override (Manager PIN #0102)',
        hint: 'Audit Alert',
        run: function () {
          scrollToSection('hero');
          if (sharedApi.simulateVoidPin) sharedApi.simulateVoidPin();
        },
      },
      {
        id: 'tab-pos',
        group: 'Inspector',
        label: 'Switch Inspector to Branch POS Feed',
        hint: '#previews · POS',
        run: function () {
          if (sharedApi.switchInspectorTab) sharedApi.switchInspectorTab('pos');
          scrollToSection('previews');
        },
      },
      {
        id: 'tab-loans',
        group: 'Inspector',
        label: 'Switch Inspector to Loan Portfolio & Overdue Watch',
        hint: '#previews · Loans',
        run: function () {
          if (sharedApi.switchInspectorTab) sharedApi.switchInspectorTab('loans');
          scrollToSection('previews');
        },
      },
      {
        id: 'tab-audit',
        group: 'Inspector',
        label: 'Switch Inspector to Inventory & Staff Audit Log',
        hint: '#previews · Audit',
        run: function () {
          if (sharedApi.switchInspectorTab) sharedApi.switchInspectorTab('audit');
          scrollToSection('previews');
        },
      },
      {
        id: 'fx-toggle',
        group: 'Currency',
        label: 'Toggle Dual $ + ៛ vs USD $ Display',
        hint: '4,050 ៛ Rate',
        run: function () {
          var nextMode = sharedApi.currencyMode === 'dual' ? 'usd' : 'dual';
          if (sharedApi.setCurrencyMode) sharedApi.setCurrencyMode(nextMode);
        },
      },
      {
        id: 'scope-pos',
        group: 'Scope',
        label: 'Book Consultation: Multi-Branch POS',
        hint: '#contact',
        run: function () {
          if (sharedApi.selectScopeModule) sharedApi.selectScopeModule('Multi-Branch POS');
        },
      },
      {
        id: 'scope-loan',
        group: 'Scope',
        label: 'Book Consultation: Loan & Pawn Ledger',
        hint: '#contact',
        run: function () {
          if (sharedApi.selectScopeModule) sharedApi.selectScopeModule('Loan & Pawn');
        },
      },
      {
        id: 'scope-erp',
        group: 'Scope',
        label: 'Book Consultation: Warehouse ERP',
        hint: '#contact',
        run: function () {
          if (sharedApi.selectScopeModule) sharedApi.selectScopeModule('Warehouse ERP');
        },
      },
      {
        id: 'jump-solutions',
        group: 'Navigate',
        label: 'Jump to Operational Modules (#solutions)',
        hint: 'Section 02',
        run: function () { scrollToSection('solutions'); },
      },
      {
        id: 'jump-process',
        group: 'Navigate',
        label: 'Jump to 4-Phase Delivery Cycle (#process)',
        hint: 'Section 04',
        run: function () { scrollToSection('process'); },
      },
      {
        id: 'jump-why',
        group: 'Navigate',
        label: 'Jump to Offline & Backup Guarantees (#why-us)',
        hint: 'Section 05',
        run: function () { scrollToSection('why-us'); },
      },
      {
        id: 'jump-about',
        group: 'Navigate',
        label: 'Jump to Toul Tom Poung Studio (#about)',
        hint: 'Section 06',
        run: function () { scrollToSection('about'); },
      },
    ];

    function getMatches() {
      var q = input.value.trim().toLowerCase();
      if (!q) return COMMANDS;
      return COMMANDS.filter(function (cmd) {
        return (cmd.label + ' ' + cmd.group + ' ' + cmd.hint).toLowerCase().indexOf(q) !== -1;
      });
    }

    function renderCommands() {
      var matches = getMatches();
      if (activeIndex >= matches.length) {
        activeIndex = 0;
      }

      if (!matches.length) {
        listEl.innerHTML =
          '<div class="px-3 py-6 text-center font-mono text-xs text-secondary">No commands match "' +
          escapeHtml(input.value) +
          '".</div>';
        return;
      }

      listEl.innerHTML = matches.map(function (cmd, idx) {
        var selected = idx === activeIndex;
        return (
          '<button type="button" role="option" data-cmd-idx="' + idx + '" aria-selected="' + (selected ? 'true' : 'false') + '" class="cmd-item">' +
            '<span class="flex items-center gap-2.5 min-w-0">' +
              '<span class="rounded border border-white/[0.10] bg-panel px-1.5 py-0.5 font-mono text-[10px] text-cyan shrink-0">' + escapeHtml(cmd.group) + '</span>' +
              '<span class="truncate text-sm font-medium">' + escapeHtml(cmd.label) + '</span>' +
            '</span>' +
            '<span class="font-mono text-xs text-tertiary shrink-0">' + escapeHtml(cmd.hint) + '</span>' +
          '</button>'
        );
      }).join('');

      listEl.querySelectorAll('[data-cmd-idx]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var idx = Number(btn.getAttribute('data-cmd-idx'));
          executeCommand(matches[idx]);
        });
      });
    }

    function closePalette(restoreFocus) {
      if (modal.hasAttribute('hidden')) return;
      modal.setAttribute('hidden', '');
      modal.classList.add('hidden');
      if (restoreFocus && lastFocusEl && typeof lastFocusEl.focus === 'function') {
        lastFocusEl.focus();
      }
    }

    function executeCommand(cmd) {
      if (!cmd) return;
      closePalette(false);
      cmd.run();
    }

    function openPalette() {
      lastFocusEl = document.activeElement;
      input.value = '';
      activeIndex = 0;
      modal.removeAttribute('hidden');
      modal.classList.remove('hidden');
      renderCommands();
      input.focus();
    }

    triggers.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var mobileMenu = document.getElementById('mobile-menu');
        var toggleBtn = document.getElementById('mobile-menu-toggle');
        if (mobileMenu && !mobileMenu.classList.contains('hidden') && toggleBtn) {
          mobileMenu.classList.add('hidden');
          toggleBtn.setAttribute('aria-expanded', 'false');
        }
        openPalette();
      });
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', function () {
        closePalette(true);
      });
    }

    modal.addEventListener('click', function (event) {
      if (!dialog.contains(event.target)) {
        closePalette(true);
      }
    });

    input.addEventListener('input', function () {
      activeIndex = 0;
      renderCommands();
    });

    input.addEventListener('keydown', function (event) {
      var matches = getMatches();
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        if (matches.length) {
          activeIndex = (activeIndex + 1) % matches.length;
          renderCommands();
        }
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        if (matches.length) {
          activeIndex = (activeIndex - 1 + matches.length) % matches.length;
          renderCommands();
        }
      } else if (event.key === 'Enter') {
        event.preventDefault();
        if (matches[activeIndex]) {
          executeCommand(matches[activeIndex]);
        }
      } else if (event.key === 'Escape') {
        event.preventDefault();
        closePalette(true);
      }
    });

    document.addEventListener('keydown', function (event) {
      var isCmdK = (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k';
      var activeEl = document.activeElement;
      var inField =
        activeEl &&
        (activeEl.tagName === 'INPUT' ||
          activeEl.tagName === 'TEXTAREA' ||
          activeEl.tagName === 'SELECT' ||
          activeEl.isContentEditable);

      if (isCmdK) {
        event.preventDefault();
        if (modal.hasAttribute('hidden')) openPalette();
        else closePalette(true);
        return;
      }

      if (event.key === '/' && !event.ctrlKey && !event.metaKey && !event.altKey && !inField) {
        event.preventDefault();
        openPalette();
        return;
      }

      if (event.key === 'Escape' && !modal.hasAttribute('hidden')) {
        event.preventDefault();
        closePalette(true);
      }
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    hydrateBayonConfig();
    initMobileNav();
    initHeroConsole();
    initSolutionsBento();
    initInspector();
    initProcessCycle();
    initContinuityControls();
    initConsultationForm();
    initCommandPalette();
  });
})();
