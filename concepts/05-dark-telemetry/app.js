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

  function initInspector() {
    var tabButtons = Array.prototype.slice.call(document.querySelectorAll('[data-feed-tab]'));
    var panelEl = document.getElementById('inspector-panel');
    var rowsContainer = document.getElementById('inspector-rows');
    var detailContainer = document.getElementById('inspector-detail');
    var dualBtn = document.getElementById('currency-dual-btn');
    var usdBtn = document.getElementById('currency-usd-btn');

    if (!tabButtons.length || !panelEl || !rowsContainer || !detailContainer) return;

    var state = {
      activeTab: 'pos',
      selectedIndex: 0,
      currencyMode: 'dual',
      actionNotes: {},
    };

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
      if (!record) return;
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
          var now = new Date();
          var timeStr = now.toTimeString().slice(0, 8);
          state.actionNotes[noteKey] =
            state.activeTab === 'loans'
              ? 'Telegram payment reminder queued for ' + record.id + ' at ' + timeStr + ' ICT.'
              : 'Checksum verified for ' + record.id + ' across local NAS & cloud mirror at ' + timeStr + ' ICT.';
          renderDetail(record);
        });
      }
    }

    function renderRows(focusSelected) {
      var list = TELEMETRY_DATA[state.activeTab] || [];
      if (state.selectedIndex >= list.length) {
        state.selectedIndex = 0;
      }

      rowsContainer.innerHTML = '';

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

    tabButtons.forEach(function (btn, idx) {
      btn.addEventListener('click', function () {
        state.activeTab = btn.getAttribute('data-feed-tab');
        state.selectedIndex = 0;
        renderTabs();
        renderRows(false);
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
          state.activeTab = targetTab.getAttribute('data-feed-tab');
          state.selectedIndex = 0;
          renderTabs();
          renderRows(false);
          targetTab.focus();
        }
      });
    });

    rowsContainer.addEventListener('keydown', function (event) {
      var list = TELEMETRY_DATA[state.activeTab] || [];
      if (!list.length) return;

      var nextIndex = null;
      if (event.key === 'ArrowDown') {
        nextIndex = (state.selectedIndex + 1) % list.length;
      } else if (event.key === 'ArrowUp') {
        nextIndex = (state.selectedIndex - 1 + list.length) % list.length;
      } else if (event.key === 'Home') {
        nextIndex = 0;
      } else if (event.key === 'End') {
        nextIndex = list.length - 1;
      }

      if (nextIndex !== null) {
        event.preventDefault();
        state.selectedIndex = nextIndex;
        renderRows(true);
      }
    });

    if (dualBtn) {
      dualBtn.addEventListener('click', function () {
        state.currencyMode = 'dual';
        updateCurrencyButtons();
        renderRows(false);
      });
    }

    if (usdBtn) {
      usdBtn.addEventListener('click', function () {
        state.currencyMode = 'usd';
        updateCurrencyButtons();
        renderRows(false);
      });
    }

    renderTabs();
    updateCurrencyButtons();
    renderRows(false);
  }

  function initConsultationForm() {
    var form = document.getElementById('consultation-form');
    var confirmation = document.getElementById('form-confirmation');
    var summaryList = document.getElementById('confirmation-summary');
    var telegramBtn = document.getElementById('prefilled-telegram-link');
    var resetBtn = document.getElementById('reset-form-btn');
    if (!form || !confirmation || !summaryList) return;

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
          '<dd class="font-medium text-mercury">' + escapeHtml(workflowPain) + '</dd>' +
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

  document.addEventListener('DOMContentLoaded', function () {
    hydrateBayonConfig();
    initMobileNav();
    initInspector();
    initConsultationForm();
  });
})();
