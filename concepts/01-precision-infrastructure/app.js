(function () {
  'use strict';

  var CONFIG = window.BAYON_CONFIG || {
    brand: 'BayonSolution',
    location: 'Toul Tom Poung, Chamkarmon, Phnom Penh, Cambodia',
    telegramUrl: 'https://t.me/BayonSolution',
    telegramHandle: '@BayonSolution',
    phoneDisplay: '+855 12 888 999',
    phoneHref: 'tel:+85512888999',
    khrRate: 4050,
  };

  var KHR_RATE = Number(CONFIG.khrRate) || 4050;

  function formatUsd(amount) {
    return '$' + amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function roundKhr100(usdAmount) {
    return Math.round((usdAmount * KHR_RATE) / 100) * 100;
  }

  function formatKhr(usdAmount) {
    return roundKhr100(usdAmount).toLocaleString('en-US') + ' \u17DB';
  }

  function formatExactKhr(usdAmount) {
    return Math.round(usdAmount * KHR_RATE).toLocaleString('en-US') + ' \u17DB';
  }

  function formatAmount(usdAmount, currencyMode) {
    if (currencyMode === 'dual') {
      return formatUsd(usdAmount) + ' (' + formatKhr(usdAmount) + ')';
    }
    return formatUsd(usdAmount);
  }

  function buildRoundingTrace(usdAmount) {
    var raw = Math.round(usdAmount * KHR_RATE);
    var rounded = roundKhr100(usdAmount);
    return (
      formatUsd(usdAmount) +
      ' \u00D7 ' +
      KHR_RATE.toLocaleString('en-US') +
      ' = ' +
      raw.toLocaleString('en-US') +
      ' \u17DB \u2192 100\u17DB step: ' +
      rounded.toLocaleString('en-US') +
      ' \u17DB'
    );
  }

  function hydrateBrandConfig() {
    document.querySelectorAll('[data-bayon-telegram]').forEach(function (el) {
      el.setAttribute('href', CONFIG.telegramUrl);
    });
    document.querySelectorAll('[data-bayon-telegram-handle]').forEach(function (el) {
      el.textContent = CONFIG.telegramHandle;
    });
    document.querySelectorAll('[data-bayon-phone]').forEach(function (el) {
      el.setAttribute('href', CONFIG.phoneHref);
    });
    document.querySelectorAll('[data-bayon-phone-text]').forEach(function (el) {
      el.textContent = CONFIG.phoneDisplay;
    });
    document.querySelectorAll('[data-bayon-location]').forEach(function (el) {
      el.textContent = CONFIG.location;
    });
    document.querySelectorAll('[data-bayon-rate]').forEach(function (el) {
      el.textContent = KHR_RATE.toLocaleString('en-US');
    });
    var rateEl = document.getElementById('sim-rate-display');
    if (rateEl) {
      rateEl.textContent = KHR_RATE.toLocaleString('en-US');
    }
  }

  function initMobileNav() {
    var toggleBtn = document.getElementById('mobile-nav-toggle');
    var drawer = document.getElementById('mobile-nav-drawer');
    var openIcon = document.getElementById('menu-icon-open');
    var closeIcon = document.getElementById('menu-icon-close');
    if (!toggleBtn || !drawer) return;

    function setOpen(isOpen) {
      drawer.hidden = !isOpen;
      toggleBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      toggleBtn.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
      if (openIcon && closeIcon) {
        openIcon.classList.toggle('hidden', isOpen);
        closeIcon.classList.toggle('hidden', !isOpen);
      }
    }

    toggleBtn.addEventListener('click', function () {
      var expanded = toggleBtn.getAttribute('aria-expanded') === 'true';
      setOpen(!expanded);
    });

    drawer.querySelectorAll('.mobile-nav-link').forEach(function (link) {
      link.addEventListener('click', function () {
        setOpen(false);
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && toggleBtn.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        toggleBtn.focus();
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth >= 1024 && toggleBtn.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
      }
    });
  }

  function initHeroTopology() {
    var pills = Array.prototype.slice.call(document.querySelectorAll('[data-hero-rail]'));
    if (!pills.length) return;

    var railDatasets = {
      all: {
        subtitle: 'All 3 Settlement Rails',
        totalUsd: 14820.5,
        txLabel: '285 tx',
        pp: { amt: 8410.0, meta: '142 tx \u00B7 POS+Loan' },
        sr: { amt: 4125.5, meta: '89 tx \u00B7 Retail' },
        btb: { amt: 2285.0, meta: '54 tx \u00B7 Synced' },
        activeRails: ['khqr', 'cash', 'aba'],
      },
      khqr: {
        subtitle: 'Bakong KHQR Rail Only',
        totalUsd: 6940.0,
        txLabel: '138 tx',
        pp: { amt: 3920.0, meta: '74 tx \u00B7 KHQR' },
        sr: { amt: 2040.0, meta: '43 tx \u00B7 KHQR' },
        btb: { amt: 980.0, meta: '21 tx \u00B7 KHQR' },
        activeRails: ['khqr'],
      },
      cash: {
        subtitle: 'Cash USD & \u17DB Rail Only',
        totalUsd: 5130.5,
        txLabel: '109 tx',
        pp: { amt: 2690.0, meta: '51 tx \u00B7 Drawer' },
        sr: { amt: 1535.5, meta: '36 tx \u00B7 Drawer' },
        btb: { amt: 905.0, meta: '22 tx \u00B7 Drawer' },
        activeRails: ['cash'],
      },
    };

    var closeoutSubtitle = document.getElementById('hero-closeout-subtitle');
    var closeoutUsd = document.getElementById('hero-closeout-usd');
    var closeoutKhr = document.getElementById('hero-closeout-khr');
    var closeoutTx = document.getElementById('hero-closeout-tx');
    var branchEls = {
      pp: {
        amt: document.getElementById('hero-branch-pp-amt'),
        meta: document.getElementById('hero-branch-pp-meta'),
      },
      sr: {
        amt: document.getElementById('hero-branch-sr-amt'),
        meta: document.getElementById('hero-branch-sr-meta'),
      },
      btb: {
        amt: document.getElementById('hero-branch-btb-amt'),
        meta: document.getElementById('hero-branch-btb-meta'),
      },
    };
    var railNodes = {
      khqr: document.getElementById('hero-rail-node-khqr'),
      cash: document.getElementById('hero-rail-node-cash'),
      aba: document.getElementById('hero-rail-node-aba'),
    };
    var routePaths = Array.prototype.slice.call(document.querySelectorAll('#hero-routing-svg [data-route-rail]'));

    function applyRailFilter(filterKey) {
      var data = railDatasets[filterKey] || railDatasets.all;

      pills.forEach(function (pill) {
        var active = pill.getAttribute('data-hero-rail') === filterKey;
        pill.setAttribute('aria-pressed', active ? 'true' : 'false');
        pill.className = active
          ? 'hero-rail-pill min-h-[32px] rounded-[6px] bg-navy px-2.5 py-1 text-[12px] font-medium text-white transition-colors'
          : 'hero-rail-pill min-h-[32px] rounded-[6px] bg-transparent px-2.5 py-1 text-[12px] font-medium text-ink-secondary transition-colors hover:text-ink-primary';
      });

      if (closeoutSubtitle) closeoutSubtitle.textContent = data.subtitle;
      if (closeoutUsd) closeoutUsd.textContent = formatUsd(data.totalUsd);
      if (closeoutKhr) closeoutKhr.textContent = formatExactKhr(data.totalUsd);
      if (closeoutTx) closeoutTx.textContent = data.txLabel;

      ['pp', 'sr', 'btb'].forEach(function (key) {
        if (branchEls[key].amt) branchEls[key].amt.textContent = formatUsd(data[key].amt);
        if (branchEls[key].meta) branchEls[key].meta.textContent = data[key].meta;
      });

      ['khqr', 'cash', 'aba'].forEach(function (rail) {
        var isActive = data.activeRails.indexOf(rail) !== -1;
        if (railNodes[rail]) {
          railNodes[rail].style.opacity = isActive ? '1' : '0.35';
        }
      });

      routePaths.forEach(function (path) {
        var rail = path.getAttribute('data-route-rail');
        var isActive = data.activeRails.indexOf(rail) !== -1;
        path.style.opacity = isActive ? '1' : '0.16';
        path.classList.toggle('hero-route-active', isActive);
      });
    }

    pills.forEach(function (pill) {
      pill.addEventListener('click', function () {
        applyRailFilter(pill.getAttribute('data-hero-rail'));
      });
    });

    applyRailFilter('all');
  }

  function initSolutionsMode() {
    var modeBtns = Array.prototype.slice.call(document.querySelectorAll('[data-solutions-mode]'));
    var schemaToggles = Array.prototype.slice.call(document.querySelectorAll('[data-schema-toggle]'));

    var modes = {
      bayon: {
        badgeClass: 'inline-flex items-center gap-2 rounded-full bg-positive-tint px-2.5 py-1 font-mono text-[11px] font-medium text-positive',
        rows: [
          {
            outcome: 'Zero Blind Drawer Gaps',
            copy: 'Cashiers scan barcodes, accept split USD and Khmer Riel tender with exact change rounding at 4,050 \u17DB, and print bilingual Khmer/English receipts even offline. Every void or manual discount requires a manager PIN and writes to an append-only audit log.',
            metrics: [
              { label: 'Offline Queue', value: 'Local Encrypted', tone: 'text-positive' },
              { label: 'Shift Count', value: 'Blind Drawer Close', tone: 'text-ink-primary' },
              { label: 'Payment Matching', value: 'KHQR / ABA / Cash', tone: 'text-ink-primary' },
            ],
          },
          {
            outcome: 'Zero Missed Maturity Dates',
            copy: 'Generate flat or reducing-balance repayment schedules in USD or KHR, store collateral photos and serial numbers on every contract, flag late installments automatically, and reconcile every dollar collected by field staff against daily bank deposits.',
            metrics: [
              { label: 'Interest Rules', value: 'Flat / Reducing', tone: 'text-ink-primary' },
              { label: 'Reminders', value: 'Telegram & SMS', tone: 'text-ink-primary' },
              { label: 'Collector Audit', value: 'Receipt Locked', tone: 'text-positive' },
            ],
          },
          {
            outcome: '10-Second Branch P&L',
            copy: 'Approve supplier purchase orders with tiered role permissions, reconcile goods received between central warehouse and retail branches, and inspect real-time gross margin and cash position per branch before closing for the evening.',
            metrics: [
              { label: 'Approvals', value: 'Role-Gated POs', tone: 'text-ink-primary' },
              { label: 'Branch Sync', value: 'Transfer Manifests', tone: 'text-ink-primary' },
              { label: 'Owner Report', value: 'Daily Telegram Digest', tone: 'text-positive' },
            ],
          },
        ],
      },
      excel: {
        badgeClass: 'inline-flex items-center gap-2 rounded-full bg-warning-tint px-2.5 py-1 font-mono text-[11px] font-medium text-warning',
        rows: [
          {
            outcome: 'Excel Chaos: Unverified Cash Variance',
            copy: 'Cashiers track daily sales in separate spreadsheets or send chat photos at closing. Deleted rows leave zero trace, mixed USD/KHR change at 4,000 vs 4,100 \u17DB drifts every shift, and drawer shortages surface weeks later.',
            metrics: [
              { label: 'Offline Sync', value: 'Paper Fallback', tone: 'text-risk' },
              { label: 'Shift Count', value: 'Self-Reported Chat', tone: 'text-warning' },
              { label: 'Void Control', value: 'Unlogged Row Delete', tone: 'text-risk' },
            ],
          },
          {
            outcome: 'Excel Chaos: Missed Loan Follow-Ups',
            copy: 'Paper pawn books and copied Excel tabs break reducing-balance formulas when borrowers pay early or partially. Field collectors carry unverified cash until end-of-week reconciliation and overdue installments slip past due dates.',
            metrics: [
              { label: 'Schedule Math', value: 'Broken Formulas', tone: 'text-risk' },
              { label: 'Reminders', value: 'Manual Phone Check', tone: 'text-warning' },
              { label: 'Collateral Files', value: 'Scattered Chat Photos', tone: 'text-risk' },
            ],
          },
          {
            outcome: 'Excel Chaos: 3-Day Month-End Close',
            copy: 'Warehouse dispatches rely on handwritten transfer slips that rarely match branch shelf counts. Owners wait three to five days after month-end for an accountant to merge branch files before seeing true gross profit.',
            metrics: [
              { label: 'Approvals', value: 'Verbal Chat Sign-Off', tone: 'text-warning' },
              { label: 'Stock Counts', value: 'Branch File Drift', tone: 'text-risk' },
              { label: 'Owner Report', value: 'Delayed Manual Sheet', tone: 'text-risk' },
            ],
          },
        ],
      },
    };

    function setSolutionsMode(modeKey) {
      var mode = modes[modeKey] || modes.bayon;
      modeBtns.forEach(function (btn) {
        var active = btn.getAttribute('data-solutions-mode') === modeKey;
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        btn.className = active
          ? 'solutions-mode-btn min-h-[40px] rounded-[6px] bg-navy px-3.5 py-2 text-[13px] font-medium text-white transition-colors'
          : 'solutions-mode-btn min-h-[40px] rounded-[6px] bg-transparent px-3.5 py-2 text-[13px] font-medium text-ink-secondary transition-colors hover:text-ink-primary';
      });

      mode.rows.forEach(function (row, idx) {
        var num = idx + 1;
        var outcomeEl = document.getElementById('sol-' + num + '-outcome');
        var copyEl = document.getElementById('sol-' + num + '-copy');
        var metricsEl = document.getElementById('sol-' + num + '-metrics');
        if (outcomeEl) {
          outcomeEl.className = mode.badgeClass;
          outcomeEl.textContent = row.outcome;
        }
        if (copyEl) copyEl.textContent = row.copy;
        if (metricsEl) {
          metricsEl.innerHTML = row.metrics
            .map(function (m) {
              return (
                '<div class="flex items-center justify-between gap-2">' +
                '<span class="text-ink-muted">' + m.label + '</span>' +
                '<span class="font-mono font-medium ' + m.tone + '">' + m.value + '</span>' +
                '</div>'
              );
            })
            .join('');
        }
      });
    }

    modeBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        setSolutionsMode(btn.getAttribute('data-solutions-mode'));
      });
    });

    schemaToggles.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var targetId = btn.getAttribute('data-schema-toggle');
        var panel = document.getElementById(targetId);
        if (!panel) return;
        var isExpanded = btn.getAttribute('aria-expanded') === 'true';
        btn.setAttribute('aria-expanded', isExpanded ? 'false' : 'true');
        panel.hidden = isExpanded;
        var indicator = btn.querySelector('span[aria-hidden="true"]');
        if (indicator) indicator.textContent = isExpanded ? '+' : '\u2212';
      });
    });
  }

  function initSimulator() {
    var tabs = Array.prototype.slice.call(document.querySelectorAll('[data-module-tab]'));
    var panels = {
      pos: document.getElementById('panel-pos'),
      loan: document.getElementById('panel-loan'),
      ledger: document.getElementById('panel-ledger'),
    };
    var branchSelect = document.getElementById('sim-branch-select');
    var usdBtn = document.getElementById('currency-usd-btn');
    var dualBtn = document.getElementById('currency-dual-btn');
    var actionBtn = document.getElementById('sim-action-btn');
    var voidBtn = document.getElementById('sim-void-btn');
    var flowMsg = document.getElementById('sim-flow-message');
    var flowDot = document.getElementById('sim-flow-dot');
    var jumpLedgerBtn = document.getElementById('sim-jump-ledger');
    var txCounterEl = document.getElementById('sim-tx-counter');

    if (!tabs.length || !branchSelect || !actionBtn) return;

    var state = {
      activeTab: 'pos',
      branchKey: 'pp',
      currencyMode: 'usd',
      ledgerAltToggle: true,
      branches: {
        pp: {
          name: 'Phnom Penh HQ',
          register: 'Register #01',
          openingFloat: 500,
          posTotal: 4210,
          loanTotal: 3700,
          rails: { khqr: 3920, cash: 2690, aba: 1300 },
          nextInvNum: 419,
          voidSeq: 12,
          selectedMethod: 'Bakong KHQR',
          catalog: [
            { sku: 'SKU-104', name: 'Jasmine Rice 50kg Bag', price: 34.0, stock: 42 },
            { sku: 'SKU-218', name: 'Cooking Oil 5L Case', price: 28.5, stock: 19 },
            { sku: 'SKU-305', name: 'Arabica Beans 1kg', price: 18.0, stock: 31 },
            { sku: 'SKU-412', name: 'Thermal Roll Pack (20x)', price: 14.5, stock: 64 },
          ],
          cart: { 'SKU-104': 1, 'SKU-218': 1 },
          loan: {
            contractId: 'LN-2408',
            collateral: 'Motorbike Collateral',
            collector: 'Sokha P.',
            principalTotal: 2400,
            rateLabel: '1.50%/mo Reducing',
            remainingPrincipal: 1600,
            schedule: [
              { period: '01/06', due: '01 Oct', principal: 400, interest: 36, status: 'Paid' },
              { period: '02/06', due: '01 Nov', principal: 400, interest: 30, status: 'Paid' },
              { period: '03/06', due: '01 Dec', principal: 400, interest: 24, status: 'Due Today' },
              { period: '04/06', due: '01 Jan', principal: 400, interest: 18, status: 'Scheduled' },
            ],
          },
          entries: [
            { time: '14:12', ref: 'INV-2026-0418', source: 'POS Terminal', method: 'Bakong KHQR', amount: 86.5, status: 'Reconciled', isNew: false },
            { time: '13:45', ref: 'LN-2394-P4', source: 'Loan Schedule', method: 'ABA Transfer', amount: 325.0, status: 'Reconciled', isNew: false },
            { time: '11:20', ref: 'INV-2026-0417', source: 'POS Terminal', method: 'Cash USD + KHR', amount: 142.0, status: 'Reconciled', isNew: false },
            { time: '09:50', ref: 'LN-2381-P2', source: 'Loan Schedule', method: 'Bakong KHQR', amount: 218.0, status: 'Reconciled', isNew: false },
          ],
        },
        sr: {
          name: 'Siem Reap Branch',
          register: 'Counter #02',
          openingFloat: 350,
          posTotal: 2645.5,
          loanTotal: 1130,
          rails: { khqr: 2040, cash: 1385.5, aba: 350 },
          nextInvNum: 208,
          voidSeq: 5,
          selectedMethod: 'Cash USD + KHR',
          catalog: [
            { sku: 'SR-110', name: 'Hospitality Linen Set', price: 46.0, stock: 24 },
            { sku: 'SR-204', name: 'Filtered Water 20L (10x)', price: 15.0, stock: 58 },
            { sku: 'SR-319', name: 'Kitchen Degreaser 5L', price: 22.5, stock: 16 },
            { sku: 'SR-402', name: 'POS Barcode Label Pack', price: 12.0, stock: 39 },
          ],
          cart: { 'SR-110': 1, 'SR-319': 1 },
          loan: {
            contractId: 'LN-1842',
            collateral: 'Shop Equipment Pledge',
            collector: 'Dara V.',
            principalTotal: 1800,
            rateLabel: '1.40%/mo Reducing',
            remainingPrincipal: 1200,
            schedule: [
              { period: '01/06', due: '05 Oct', principal: 300, interest: 25.2, status: 'Paid' },
              { period: '02/06', due: '05 Nov', principal: 300, interest: 21.0, status: 'Paid' },
              { period: '03/06', due: '05 Dec', principal: 300, interest: 16.8, status: 'Due Today' },
              { period: '04/06', due: '05 Jan', principal: 300, interest: 12.6, status: 'Scheduled' },
            ],
          },
          entries: [
            { time: '14:04', ref: 'INV-2026-0207', source: 'POS Terminal', method: 'Cash USD + KHR', amount: 68.5, status: 'Reconciled', isNew: false },
            { time: '12:30', ref: 'LN-1830-P3', source: 'Loan Schedule', method: 'Bakong KHQR', amount: 265.0, status: 'Reconciled', isNew: false },
            { time: '10:15', ref: 'INV-2026-0206', source: 'POS Terminal', method: 'Bakong KHQR', amount: 112.0, status: 'Reconciled', isNew: false },
            { time: '09:10', ref: 'INV-2026-0205', source: 'POS Terminal', method: 'ABA Transfer', amount: 94.0, status: 'Reconciled', isNew: false },
          ],
        },
        btb: {
          name: 'Battambang Branch',
          register: 'Warehouse #01',
          openingFloat: 300,
          posTotal: 1415,
          loanTotal: 570,
          rails: { khqr: 980, cash: 605, aba: 400 },
          nextInvNum: 114,
          voidSeq: 3,
          selectedMethod: 'ABA Transfer',
          catalog: [
            { sku: 'BT-501', name: 'Solar Inverter Battery', price: 115.0, stock: 11 },
            { sku: 'BT-514', name: 'PVC Pipe Bundle (10x)', price: 38.0, stock: 27 },
            { sku: 'BT-522', name: 'Fertilizer Sack 50kg', price: 29.5, stock: 45 },
            { sku: 'BT-530', name: 'Heavy Padlock Box', price: 19.0, stock: 33 },
          ],
          cart: { 'BT-514': 1, 'BT-522': 1 },
          loan: {
            contractId: 'LN-0915',
            collateral: 'Agricultural Tractor Title',
            collector: 'Rithy M.',
            principalTotal: 3000,
            rateLabel: '1.35%/mo Reducing',
            remainingPrincipal: 2000,
            schedule: [
              { period: '01/06', due: '10 Oct', principal: 500, interest: 40.5, status: 'Paid' },
              { period: '02/06', due: '10 Nov', principal: 500, interest: 33.75, status: 'Paid' },
              { period: '03/06', due: '10 Dec', principal: 500, interest: 27.0, status: 'Due Today' },
              { period: '04/06', due: '10 Jan', principal: 500, interest: 20.25, status: 'Scheduled' },
            ],
          },
          entries: [
            { time: '13:55', ref: 'INV-2026-0113', source: 'POS Terminal', method: 'ABA Transfer', amount: 153.0, status: 'Reconciled', isNew: false },
            { time: '11:40', ref: 'LN-0908-P5', source: 'Loan Schedule', method: 'Cash USD + KHR', amount: 285.0, status: 'Reconciled', isNew: false },
            { time: '10:05', ref: 'INV-2026-0112', source: 'POS Terminal', method: 'Bakong KHQR', amount: 76.0, status: 'Reconciled', isNew: false },
            { time: '08:45', ref: 'LN-0901-P2', source: 'Loan Schedule', method: 'ABA Transfer', amount: 285.0, status: 'Reconciled', isNew: false },
          ],
        },
      },
    };

    function getBranch() {
      return state.branches[state.branchKey];
    }

    function addRailAmount(branch, method, amount) {
      if (method === 'Bakong KHQR') branch.rails.khqr += amount;
      else if (method === 'Cash USD + KHR') branch.rails.cash += amount;
      else branch.rails.aba += amount;
    }

    function renderRailBreakdown() {
      var branch = getBranch();
      var total = branch.rails.khqr + branch.rails.cash + branch.rails.aba;
      if (total <= 0) return;

      var khqrPct = Math.round((branch.rails.khqr / total) * 100);
      var cashPct = Math.round((branch.rails.cash / total) * 100);
      var abaPct = Math.max(0, 100 - khqrPct - cashPct);

      var khqrLabel = document.getElementById('sim-rail-khqr-label');
      var cashLabel = document.getElementById('sim-rail-cash-label');
      var abaLabel = document.getElementById('sim-rail-aba-label');
      var khqrBar = document.getElementById('sim-rail-bar-khqr');
      var cashBar = document.getElementById('sim-rail-bar-cash');
      var abaBar = document.getElementById('sim-rail-bar-aba');

      if (khqrLabel) khqrLabel.textContent = formatUsd(branch.rails.khqr) + ' (' + khqrPct + '%)';
      if (cashLabel) cashLabel.textContent = formatUsd(branch.rails.cash) + ' (' + cashPct + '%)';
      if (abaLabel) abaLabel.textContent = formatUsd(branch.rails.aba) + ' (' + abaPct + '%)';
      if (khqrBar) khqrBar.style.width = khqrPct + '%';
      if (cashBar) cashBar.style.width = cashPct + '%';
      if (abaBar) abaBar.style.width = abaPct + '%';
    }

    function setActiveTab(tabKey, focusTab) {
      state.activeTab = tabKey;
      tabs.forEach(function (tab) {
        var key = tab.getAttribute('data-module-tab');
        var isSelected = key === tabKey;
        tab.setAttribute('aria-selected', isSelected ? 'true' : 'false');
        tab.setAttribute('tabindex', isSelected ? '0' : '-1');
        tab.className = isSelected
          ? 'min-h-[40px] rounded-[6px] bg-cobalt px-3.5 py-2 text-[13px] font-medium text-white transition-colors'
          : 'min-h-[40px] rounded-[6px] bg-transparent px-3.5 py-2 text-[13px] font-medium text-ink-secondary transition-colors hover:bg-recessed hover:text-ink-primary';
        if (panels[key]) {
          panels[key].hidden = !isSelected;
        }
        if (isSelected && focusTab) {
          tab.focus();
        }
      });

      if (tabKey === 'ledger' && jumpLedgerBtn) {
        jumpLedgerBtn.classList.add('hidden');
      }
    }

    function renderPos() {
      var branch = getBranch();
      var badge = document.getElementById('pos-branch-badge');
      var grid = document.getElementById('pos-items-grid');
      var cartLines = document.getElementById('pos-cart-lines');
      var ticketIdEl = document.getElementById('pos-ticket-id');
      var totalUsdEl = document.getElementById('pos-total-usd');
      var totalKhrEl = document.getElementById('pos-total-khr');
      var selectedMethodEl = document.getElementById('pos-selected-method');
      var changeNoteEl = document.getElementById('pos-change-note');

      if (badge) badge.textContent = branch.name + ' \u00B7 ' + branch.register;
      if (ticketIdEl) ticketIdEl.textContent = 'INV-2026-' + String(branch.nextInvNum).padStart(4, '0');
      if (selectedMethodEl) selectedMethodEl.textContent = branch.selectedMethod;

      document.querySelectorAll('.pos-method-btn').forEach(function (btn) {
        var method = btn.getAttribute('data-pos-method');
        var active = method === branch.selectedMethod;
        btn.className = active
          ? 'pos-method-btn min-h-[36px] rounded-[6px] border border-cobalt bg-cobalt-tint px-3 py-1.5 text-[12px] font-medium text-cobalt'
          : 'pos-method-btn min-h-[36px] rounded-[6px] border border-hairline bg-white px-3 py-1.5 text-[12px] font-medium text-ink-secondary hover:text-ink-primary';
      });

      if (grid) {
        grid.innerHTML = '';
        branch.catalog.forEach(function (item) {
          var qty = branch.cart[item.sku] || 0;
          var btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'flex items-center justify-between gap-3 rounded-[8px] border border-hairline bg-white p-3 text-left transition-colors hover:border-cobalt/50 hover:bg-recessed min-h-[56px]';
          btn.innerHTML =
            '<div>' +
            '<div class="text-[13px] font-medium text-ink-primary">' + item.name + '</div>' +
            '<div class="mt-0.5 font-mono text-[11px] text-ink-muted tabular-nums">' + item.sku + ' &middot; Stock: ' + item.stock + '</div>' +
            '</div>' +
            '<div class="text-right shrink-0">' +
            '<div class="font-mono text-[13px] font-medium text-ink-primary tabular-nums">' + formatUsd(item.price) + '</div>' +
            '<div class="mt-0.5 font-mono text-[11px] ' + (qty > 0 ? 'text-cobalt font-medium' : 'text-ink-muted') + ' tabular-nums">' + (qty > 0 ? 'In cart: ' + qty : '+ Add') + '</div>' +
            '</div>';
          btn.addEventListener('click', function () {
            branch.cart[item.sku] = (branch.cart[item.sku] || 0) + 1;
            renderPos();
          });
          grid.appendChild(btn);
        });
      }

      var subtotal = 0;
      if (cartLines) {
        cartLines.innerHTML = '';
        var hasLines = false;
        branch.catalog.forEach(function (item) {
          var qty = branch.cart[item.sku] || 0;
          if (!qty) return;
          hasLines = true;
          var lineTotal = item.price * qty;
          subtotal += lineTotal;

          var row = document.createElement('div');
          row.className = 'flex items-center justify-between gap-2 py-2';
          row.innerHTML =
            '<div>' +
            '<span class="font-medium text-ink-primary">' + item.name + '</span>' +
            '<span class="ml-1.5 font-mono text-[11px] text-ink-muted tabular-nums">&times;' + qty + '</span>' +
            '</div>' +
            '<div class="flex items-center gap-2 shrink-0">' +
            '<span class="font-mono font-medium text-ink-primary tabular-nums">' + formatAmount(lineTotal, state.currencyMode) + '</span>' +
            '<button type="button" aria-label="Remove one ' + item.name + '" class="inline-flex h-6 w-6 items-center justify-center rounded border border-hairline bg-white font-mono text-[12px] text-ink-muted hover:text-risk">&minus;</button>' +
            '</div>';
          row.querySelector('button').addEventListener('click', function () {
            if (branch.cart[item.sku] > 1) {
              branch.cart[item.sku] -= 1;
            } else {
              delete branch.cart[item.sku];
            }
            renderPos();
          });
          cartLines.appendChild(row);
        });

        if (!hasLines) {
          var empty = document.createElement('div');
          empty.className = 'py-4 text-[13px] text-ink-muted';
          empty.textContent = 'Click any catalog item on the left or press Simulate to ring up the default item.';
          cartLines.appendChild(empty);
        }
      }

      if (totalUsdEl) totalUsdEl.textContent = formatUsd(subtotal);
      if (totalKhrEl) totalKhrEl.textContent = formatKhr(subtotal);

      if (changeNoteEl) {
        if (subtotal > 0 && branch.selectedMethod === 'Cash USD + KHR') {
          var tenderedUsd = Math.ceil(subtotal / 10) * 10;
          if (tenderedUsd === subtotal) tenderedUsd += 10;
          var changeUsd = tenderedUsd - subtotal;
          changeNoteEl.textContent =
            'Tender ' + formatUsd(tenderedUsd) + ' Cash \u2192 Change: ' + formatKhr(changeUsd) + ' (' + buildRoundingTrace(changeUsd) + ')';
        } else if (subtotal > 0) {
          changeNoteEl.textContent = '4,050 \u17DB Trace: ' + buildRoundingTrace(subtotal);
        } else {
          changeNoteEl.textContent = 'Auto-reconciles stock & posts directly to branch ledger on checkout.';
        }
      }
    }

    function renderLoan() {
      var branch = getBranch();
      var loan = branch.loan;
      var titleEl = document.getElementById('loan-contract-title');
      var metaEl = document.getElementById('loan-contract-meta');
      var badgeEl = document.getElementById('loan-status-badge');
      var remEl = document.getElementById('loan-remaining-balance');
      var tbody = document.getElementById('loan-schedule-body');

      if (titleEl) titleEl.textContent = 'Contract ' + loan.contractId + ' \u00B7 ' + loan.collateral;
      if (metaEl) {
        metaEl.textContent =
          'Principal: ' + formatAmount(loan.principalTotal, state.currencyMode) +
          ' \u00B7 Rate: ' + loan.rateLabel +
          ' \u00B7 Collector: ' + loan.collector;
      }
      if (remEl) remEl.textContent = formatAmount(loan.remainingPrincipal, state.currencyMode);

      var hasDue = loan.schedule.some(function (row) {
        return row.status === 'Due Today';
      });
      if (badgeEl) {
        if (hasDue) {
          badgeEl.className = 'status-pill bg-warning-tint text-warning';
          badgeEl.textContent = '1 Installment Due';
        } else if (loan.remainingPrincipal > 0) {
          badgeEl.className = 'status-pill bg-cobalt-tint text-cobalt';
          badgeEl.textContent = 'Current';
        } else {
          badgeEl.className = 'status-pill bg-positive-tint text-positive';
          badgeEl.textContent = 'Settled';
        }
      }

      if (tbody) {
        tbody.innerHTML = '';
        loan.schedule.forEach(function (row) {
          var totalDue = row.principal + row.interest;
          var pillClass = 'bg-recessed text-ink-secondary';
          if (row.status === 'Paid') pillClass = 'bg-positive-tint text-positive';
          else if (row.status === 'Due Today') pillClass = 'bg-warning-tint text-warning';

          var tr = document.createElement('tr');
          tr.innerHTML =
            '<td class="py-3 pr-3 font-mono text-ink-primary">' + row.period + '</td>' +
            '<td class="py-3 px-3 text-ink-secondary">' + row.due + '</td>' +
            '<td class="py-3 px-3 text-right font-mono text-ink-primary">' + formatAmount(row.principal, state.currencyMode) + '</td>' +
            '<td class="py-3 px-3 text-right font-mono text-ink-secondary">' + formatAmount(row.interest, state.currencyMode) + '</td>' +
            '<td class="py-3 px-3 text-right font-mono font-medium text-ink-primary">' + formatAmount(totalDue, state.currencyMode) + '</td>' +
            '<td class="py-3 pl-3 text-right"><span class="status-pill ' + pillClass + '">' + row.status + '</span></td>';
          tbody.appendChild(tr);
        });
      }
    }

    function renderLedger() {
      var branch = getBranch();
      var openingEl = document.getElementById('ledger-opening');
      var posEl = document.getElementById('ledger-pos-total');
      var loanEl = document.getElementById('ledger-loan-total');
      var closingEl = document.getElementById('ledger-closing-total');
      var tbody = document.getElementById('ledger-entries-body');

      var closing = branch.openingFloat + branch.posTotal + branch.loanTotal;
      if (openingEl) openingEl.textContent = formatAmount(branch.openingFloat, state.currencyMode);
      if (posEl) posEl.textContent = formatAmount(branch.posTotal, state.currencyMode);
      if (loanEl) loanEl.textContent = formatAmount(branch.loanTotal, state.currencyMode);
      if (closingEl) closingEl.textContent = formatAmount(closing, state.currencyMode);

      if (tbody) {
        tbody.innerHTML = '';
        branch.entries.forEach(function (entry) {
          var tr = document.createElement('tr');
          if (entry.isNew) {
            tr.className = 'ledger-row-new';
          }
          var pillClass = entry.status === 'PIN Verified'
            ? 'bg-warning-tint text-warning'
            : 'bg-positive-tint text-positive';
          var traceHtml = entry.trace
            ? '<div class="mt-0.5 font-mono text-[11px] text-cobalt">' + entry.trace + '</div>'
            : '';
          var amountLabel = entry.isAuditOnly
            ? '0.00 (Audit)'
            : formatAmount(entry.amount, state.currencyMode);

          tr.innerHTML =
            '<td class="py-3 pr-3 font-mono text-ink-muted align-top">' + entry.time + '</td>' +
            '<td class="py-3 px-3 align-top"><div class="font-mono font-medium text-ink-primary">' + entry.ref + '</div>' + traceHtml + '</td>' +
            '<td class="py-3 px-3 text-ink-secondary align-top">' + entry.source + '</td>' +
            '<td class="py-3 px-3 text-ink-secondary align-top">' + entry.method + '</td>' +
            '<td class="py-3 px-3 text-right font-mono font-medium text-ink-primary align-top">' + amountLabel + '</td>' +
            '<td class="py-3 pl-3 text-right align-top"><span class="status-pill ' + pillClass + '">' + (entry.status || 'Reconciled') + '</span></td>';
          tbody.appendChild(tr);
        });
      }

      if (txCounterEl) {
        txCounterEl.textContent = 'Branch Journal Entries: ' + branch.entries.length + ' (' + branch.name + ')';
      }
    }

    function renderAll() {
      renderRailBreakdown();
      renderPos();
      renderLoan();
      renderLedger();
    }

    function currentTimeLabel() {
      var now = new Date();
      var hh = String(now.getHours()).padStart(2, '0');
      var mm = String(now.getMinutes()).padStart(2, '0');
      return hh + ':' + mm;
    }

    function pulseBanner(message, dotColorClass) {
      if (flowMsg) flowMsg.textContent = message;
      if (flowDot) {
        flowDot.classList.remove('bg-positive-dot', 'bg-cobalt', 'bg-warning-dot');
        flowDot.classList.add(dotColorClass || 'bg-cobalt');
        window.setTimeout(function () {
          flowDot.classList.remove('bg-cobalt', 'bg-warning-dot');
          flowDot.classList.add('bg-positive-dot');
        }, 1000);
      }
      if (jumpLedgerBtn) {
        jumpLedgerBtn.classList.toggle('hidden', state.activeTab === 'ledger');
      }
    }

    function simulatePosSale(branch) {
      var saleTotal = 0;
      var itemCount = 0;
      branch.catalog.forEach(function (item) {
        var qty = branch.cart[item.sku] || 0;
        if (qty > 0) {
          saleTotal += item.price * qty;
          itemCount += qty;
          item.stock = Math.max(0, item.stock - qty);
        }
      });

      if (saleTotal === 0) {
        var fallbackItem = branch.catalog[0];
        saleTotal = fallbackItem.price;
        itemCount = 1;
        fallbackItem.stock = Math.max(0, fallbackItem.stock - 1);
      }

      var ref = 'INV-2026-' + String(branch.nextInvNum).padStart(4, '0');
      branch.nextInvNum += 1;
      branch.posTotal += saleTotal;
      addRailAmount(branch, branch.selectedMethod, saleTotal);
      branch.entries.forEach(function (e) { e.isNew = false; });
      branch.entries.unshift({
        time: currentTimeLabel(),
        ref: ref,
        source: 'POS Terminal',
        method: branch.selectedMethod,
        amount: saleTotal,
        status: 'Reconciled',
        trace: buildRoundingTrace(saleTotal),
        isNew: true,
      });

      return {
        type: 'POS Sale',
        ref: ref,
        amount: saleTotal,
        detail: itemCount + ' item(s) via ' + branch.selectedMethod + ' reconciled with 4,050 \u17DB rounding trace.',
      };
    }

    function simulateLoanRepayment(branch) {
      var loan = branch.loan;
      var target = loan.schedule.find(function (row) {
        return row.status === 'Due Today';
      }) || loan.schedule.find(function (row) {
        return row.status === 'Scheduled';
      });

      if (!target) {
        loan.schedule.forEach(function (row, idx) {
          row.status = idx < 2 ? 'Paid' : (idx === 2 ? 'Due Today' : 'Scheduled');
        });
        loan.remainingPrincipal = loan.principalTotal - (loan.schedule[0].principal + loan.schedule[1].principal);
        target = loan.schedule[2];
      }

      target.status = 'Paid';
      loan.remainingPrincipal = Math.max(0, loan.remainingPrincipal - target.principal);
      var totalPaid = target.principal + target.interest;
      var ref = loan.contractId + '-P' + target.period.slice(0, 2);

      branch.loanTotal += totalPaid;
      addRailAmount(branch, 'Bakong KHQR', totalPaid);
      branch.entries.forEach(function (e) { e.isNew = false; });
      branch.entries.unshift({
        time: currentTimeLabel(),
        ref: ref,
        source: 'Loan Schedule',
        method: 'Bakong KHQR',
        amount: totalPaid,
        status: 'Reconciled',
        trace: buildRoundingTrace(totalPaid),
        isNew: true,
      });

      return {
        type: 'Loan Repayment',
        ref: ref,
        amount: totalPaid,
        detail: 'Installment ' + target.period + ' (' + formatUsd(target.principal) + ' principal + ' + formatUsd(target.interest) + ' interest) posted to ' + branch.name + '.',
      };
    }

    tabs.forEach(function (tab, index) {
      tab.addEventListener('click', function () {
        setActiveTab(tab.getAttribute('data-module-tab'), false);
      });

      tab.addEventListener('keydown', function (event) {
        var nextIndex = null;
        if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
        else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
        else if (event.key === 'Home') nextIndex = 0;
        else if (event.key === 'End') nextIndex = tabs.length - 1;

        if (nextIndex !== null) {
          event.preventDefault();
          var targetTab = tabs[nextIndex];
          setActiveTab(targetTab.getAttribute('data-module-tab'), true);
        }
      });
    });

    branchSelect.addEventListener('change', function () {
      state.branchKey = branchSelect.value;
      var branch = getBranch();
      if (flowMsg) {
        flowMsg.textContent = 'Switched to ' + branch.name + '. Ready to simulate POS checkout, loan repayment, or manager void check.';
      }
      renderAll();
    });

    function setCurrencyMode(mode) {
      state.currencyMode = mode;
      var isDual = mode === 'dual';
      if (usdBtn) {
        usdBtn.setAttribute('aria-pressed', isDual ? 'false' : 'true');
        usdBtn.className = isDual
          ? 'min-h-[36px] rounded-[4px] bg-transparent px-2.5 py-1 text-[12px] font-medium text-ink-secondary transition-colors hover:text-ink-primary'
          : 'min-h-[36px] rounded-[4px] bg-navy px-2.5 py-1 text-[12px] font-medium text-white transition-colors';
      }
      if (dualBtn) {
        dualBtn.setAttribute('aria-pressed', isDual ? 'true' : 'false');
        dualBtn.className = isDual
          ? 'min-h-[36px] rounded-[4px] bg-navy px-2.5 py-1 text-[12px] font-medium text-white transition-colors'
          : 'min-h-[36px] rounded-[4px] bg-transparent px-2.5 py-1 text-[12px] font-medium text-ink-secondary transition-colors hover:text-ink-primary';
      }
      renderAll();
    }

    if (usdBtn) usdBtn.addEventListener('click', function () { setCurrencyMode('usd'); });
    if (dualBtn) dualBtn.addEventListener('click', function () { setCurrencyMode('dual'); });

    document.querySelectorAll('.pos-method-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        getBranch().selectedMethod = btn.getAttribute('data-pos-method');
        renderPos();
      });
    });

    actionBtn.addEventListener('click', function () {
      var branch = getBranch();
      var result;
      if (state.activeTab === 'loan') {
        result = simulateLoanRepayment(branch);
      } else if (state.activeTab === 'pos') {
        result = simulatePosSale(branch);
      } else {
        result = state.ledgerAltToggle ? simulatePosSale(branch) : simulateLoanRepayment(branch);
        state.ledgerAltToggle = !state.ledgerAltToggle;
      }

      renderAll();
      pulseBanner(
        result.type + ' ' + result.ref + ' (' + formatAmount(result.amount, state.currencyMode) + '): ' + result.detail,
        'bg-cobalt'
      );
    });

    if (voidBtn) {
      voidBtn.addEventListener('click', function () {
        var branch = getBranch();
        branch.voidSeq += 1;
        var ref = 'VOID-CHK-' + String(branch.voidSeq).padStart(3, '0');
        var checkedUsd = 28.5;
        branch.entries.forEach(function (e) { e.isNew = false; });
        branch.entries.unshift({
          time: currentTimeLabel(),
          ref: ref,
          source: 'Void Audit Gate',
          method: 'Manager PIN ****',
          amount: checkedUsd,
          status: 'PIN Verified',
          trace: 'Cashier delete blocked \u00B7 PIN signed (' + buildRoundingTrace(checkedUsd) + ')',
          isAuditOnly: true,
          isNew: true,
        });

        renderAll();
        pulseBanner(
          'Manager Void Check ' + ref + ': unauthenticated cashier deletion blocked on ' + branch.name + '; PIN-signed audit row appended.',
          'bg-warning-dot'
        );
      });
    }

    if (jumpLedgerBtn) {
      jumpLedgerBtn.addEventListener('click', function () {
        setActiveTab('ledger', true);
      });
    }

    renderAll();
  }

  function initProcessRail() {
    var stepBtns = Array.prototype.slice.call(document.querySelectorAll('[data-process-step]'));
    var panel = document.getElementById('process-deliverable-panel');
    var progressBar = document.getElementById('process-rail-progress');
    if (!stepBtns.length || !panel) return;

    var deliverables = {
      '1': {
        stepLabel: 'Deliverable 01 · Excel Migration Map',
        title: 'Normalized Sheet-to-PostgreSQL Mapping',
        badge: 'Signed Off Before Build',
        summary: 'We audit your current spreadsheets, paper pawn tickets, and WhatsApp price lists to map every SKU, customer phone, and opening branch float without losing historical balances.',
        rows: [
          ['Legacy Sheet Column', 'Target System Field', 'Validation Rule'],
          ['Sheet1!Price_Mixed', 'sku_catalog.unit_usd', 'Convert 4,050 \u17DB baseline & lock SKU ID'],
          ['Pawn_Book_2025!Item', 'loan_contracts.collateral', 'Require photo upload + serial number'],
          ['Cash_Close!End_Day', 'shift_drawer_floats', 'Separate opening float vs net cash'],
        ],
      },
      '2': {
        stepLabel: 'Deliverable 02 · Bilingual 80mm Template',
        title: 'Khmer + English Thermal Receipt & Role Matrix',
        badge: 'Approved Print Layout',
        summary: 'Your team reviews the exact 80mm thermal slip header, dual USD/KHR change lines rounded to 100 \u17DB, Bakong KHQR verification stamp, and cashier vs manager PIN permissions.',
        rows: [
          ['Receipt / Role Section', 'Configured Behavior', 'Branch Standard'],
          ['80mm Header & Footer', 'Khmer + English shop block', 'Tax ID & Toul Tom Poung phone'],
          ['Dual Currency Total', 'USD total + KHR at 4,050 \u17DB', 'Change rounded cleanly to 100 \u17DB'],
          ['Void / Discount Gate', 'Manager PIN override only', 'Append-only log + Telegram notice'],
        ],
      },
      '3': {
        stepLabel: 'Deliverable 03 · Staging Test Checklist',
        title: 'Verified Staging Gates Loaded With Your Data',
        badge: '4 Mandatory Pass Checks',
        summary: 'Before touching your live counter, cashiers and branch leads run four recorded test scenarios in staging against your actual inventory SKUs and loan contracts.',
        rows: [
          ['Staging Scenario', 'Expected Result', 'Verification Status'],
          ['Mixed $100 Cash Tender', 'Exact Riel change at 4,050 \u17DB', 'Pass Required'],
          ['Bakong KHQR Settlement', 'Matched invoice + ledger row', 'Pass Required'],
          ['15-Min Fiber Disconnect', 'Local queue replays zero drift', 'Pass Required'],
        ],
      },
      '4': {
        stepLabel: 'Deliverable 04 · On-Site Cutover Sign-Off',
        title: 'Phnom Penh Counter Launch & Evening Digest',
        badge: 'Go-Live Sign-Off',
        summary: 'Our engineers deploy on-site, pair barcode scanners and 80mm printers, supervise the first evening blind drawer close, and verify the 19:00 owner Telegram summary.',
        rows: [
          ['Cutover Checkpoint', 'On-Site Owner Action', 'Sign-Off'],
          ['Hardware Pairing', '80mm printer + 2D scanner test', 'Branch Lead'],
          ['First Shift Close', 'Blind cash count matches ledger', 'Cashier + Manager'],
          ['Nightly Backup + Digest', 'Cloud + local copy + Telegram OK', 'Owner Verified'],
        ],
      },
    };

    function selectStep(stepKey, shouldFocus) {
      var item = deliverables[stepKey] || deliverables['1'];
      var pctMap = { '1': '0%', '2': '33%', '3': '66%', '4': '100%' };
      if (progressBar) progressBar.style.width = pctMap[stepKey] || '0%';

      stepBtns.forEach(function (btn) {
        var key = btn.getAttribute('data-process-step');
        var active = key === stepKey;
        btn.setAttribute('aria-selected', active ? 'true' : 'false');
        btn.setAttribute('tabindex', active ? '0' : '-1');
        btn.className = active
          ? 'process-step-btn flex flex-col justify-between rounded-[12px] border-2 border-cobalt bg-white p-5 text-left shadow-card transition-colors'
          : 'process-step-btn flex flex-col justify-between rounded-[12px] border border-hairline bg-white p-5 text-left shadow-card transition-colors hover:border-cobalt/50';
        var numEl = btn.querySelector('span');
        if (numEl) {
          if (active) {
            numEl.className = 'inline-flex h-8 w-8 items-center justify-center rounded-[6px] bg-cobalt font-mono text-[13px] font-medium text-white tabular-nums';
          } else if (key === '4') {
            numEl.className = 'inline-flex h-8 w-8 items-center justify-center rounded-[6px] bg-positive-tint font-mono text-[13px] font-medium text-positive tabular-nums';
          } else {
            numEl.className = 'inline-flex h-8 w-8 items-center justify-center rounded-[6px] bg-cobalt-tint font-mono text-[13px] font-medium text-cobalt tabular-nums';
          }
        }
        if (active && shouldFocus) btn.focus();
      });

      var tableRows = item.rows
        .slice(1)
        .map(function (r) {
          return (
            '<tr class="border-t border-hairline">' +
            '<td class="py-2.5 pr-4 font-mono text-[12px] font-medium text-ink-primary">' + r[0] + '</td>' +
            '<td class="py-2.5 px-4 text-[13px] text-ink-secondary">' + r[1] + '</td>' +
            '<td class="py-2.5 pl-4 text-right font-mono text-[12px] text-positive">' + r[2] + '</td>' +
            '</tr>'
          );
        })
        .join('');

      panel.innerHTML =
        '<div class="flex flex-col gap-2 border-b border-hairline pb-4 sm:flex-row sm:items-center sm:justify-between">' +
        '<div>' +
        '<div class="font-mono text-[12px] font-medium text-cobalt">' + item.stepLabel + '</div>' +
        '<h3 class="mt-1 font-display text-[19px] font-semibold text-ink-primary">' + item.title + '</h3>' +
        '</div>' +
        '<span class="status-pill self-start bg-cobalt-tint font-mono text-cobalt sm:self-center">' + item.badge + '</span>' +
        '</div>' +
        '<p class="mt-3 text-[14px] leading-[1.6] text-ink-secondary">' + item.summary + '</p>' +
        '<div class="mt-4 overflow-x-auto rounded-[8px] border border-hairline bg-recessed px-4 py-2">' +
        '<table class="w-full min-w-[480px] border-collapse text-left">' +
        '<thead>' +
        '<tr class="text-[11px] font-medium uppercase tracking-[0.04em] text-ink-muted">' +
        '<th class="py-2 pr-4">' + item.rows[0][0] + '</th>' +
        '<th class="py-2 px-4">' + item.rows[0][1] + '</th>' +
        '<th class="py-2 pl-4 text-right">' + item.rows[0][2] + '</th>' +
        '</tr>' +
        '</thead>' +
        '<tbody>' + tableRows + '</tbody>' +
        '</table>' +
        '</div>';
    }

    stepBtns.forEach(function (btn, idx) {
      btn.addEventListener('click', function () {
        selectStep(btn.getAttribute('data-process-step'), false);
      });
      btn.addEventListener('keydown', function (event) {
        var nextIdx = null;
        if (event.key === 'ArrowRight') nextIdx = (idx + 1) % stepBtns.length;
        else if (event.key === 'ArrowLeft') nextIdx = (idx - 1 + stepBtns.length) % stepBtns.length;
        if (nextIdx !== null) {
          event.preventDefault();
          selectStep(stepBtns[nextIdx].getAttribute('data-process-step'), true);
        }
      });
    });

    selectStep('1', false);
  }

  function initResilienceDrill() {
    var btns = Array.prototype.slice.call(document.querySelectorAll('[data-resilience-state]'));
    var dot = document.getElementById('resilience-dot');
    var statusText = document.getElementById('resilience-status-text');
    var queuePill = document.getElementById('resilience-queue-pill');
    if (!btns.length || !statusText || !queuePill) return;

    var states = {
      normal: {
        dotClass: 'h-2.5 w-2.5 rounded-full bg-positive-dot',
        text: 'Cloud + Local PostgreSQL synced \u00B7 14ms Phnom Penh LAN',
        pill: '0 Queued \u00B7 0 Drift',
        pillClass: 'rounded-full bg-positive/20 px-2.5 py-0.5 text-[11px] text-[#6EE7B7] tabular-nums',
      },
      offline: {
        dotClass: 'h-2.5 w-2.5 rounded-full bg-warning-dot',
        text: 'ISP fiber disconnected \u00B7 POS ringing & printing via encrypted local queue',
        pill: '3 Tickets Buffered Locally',
        pillClass: 'rounded-full bg-warning/25 px-2.5 py-0.5 text-[11px] text-[#FCD34D] tabular-nums',
      },
      recovered: {
        dotClass: 'h-2.5 w-2.5 rounded-full bg-positive-dot',
        text: 'Fiber restored \u00B7 3 queued receipts replayed in sequence with SHA-256 match',
        pill: '3 Auto-Reconciled \u00B7 0 Drift',
        pillClass: 'rounded-full bg-cobalt/40 px-2.5 py-0.5 text-[11px] text-[#BFDBFE] tabular-nums',
      },
    };

    function applyState(key) {
      var st = states[key] || states.normal;
      btns.forEach(function (btn) {
        var active = btn.getAttribute('data-resilience-state') === key;
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        btn.className = active
          ? 'resilience-btn min-h-[34px] rounded-[6px] bg-cobalt px-2.5 py-1 font-mono text-[11px] font-medium text-white transition-colors'
          : 'resilience-btn min-h-[34px] rounded-[6px] bg-transparent px-2.5 py-1 font-mono text-[11px] font-medium text-ink-inverseMuted transition-colors hover:text-white';
      });
      if (dot) dot.className = st.dotClass;
      statusText.textContent = st.text;
      queuePill.textContent = st.pill;
      queuePill.className = st.pillClass;
    }

    btns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyState(btn.getAttribute('data-resilience-state'));
      });
    });
  }

  function initConsultationForm() {
    var form = document.getElementById('consultation-form');
    var confirmation = document.getElementById('consult-confirmation');
    var summaryBox = document.getElementById('consult-summary-box');
    var prefilledLink = document.getElementById('consult-prefilled-telegram');
    var resetBtn = document.getElementById('consult-reset-btn');
    var rolloutBadge = document.getElementById('consult-rollout-badge');
    var scopeButtons = Array.prototype.slice.call(document.querySelectorAll('[data-scope-chip]'));
    if (!form || !confirmation) return;

    var selectedScopes = ['POS'];

    function updateScopeUi() {
      scopeButtons.forEach(function (btn) {
        var scope = btn.getAttribute('data-scope-chip');
        var active = selectedScopes.indexOf(scope) !== -1;
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        btn.className = active
          ? 'scope-chip-btn min-h-[38px] rounded-[6px] border border-cobalt bg-cobalt-tint px-3.5 py-1.5 text-[13px] font-medium text-cobalt transition-colors'
          : 'scope-chip-btn min-h-[38px] rounded-[6px] border border-hairline bg-white px-3.5 py-1.5 text-[13px] font-medium text-ink-secondary transition-colors hover:text-ink-primary';
      });

      if (rolloutBadge) {
        var count = selectedScopes.length;
        if (count === 0) rolloutBadge.textContent = 'Est. Rollout: Scoped in Discovery';
        else if (count === 1) rolloutBadge.textContent = 'Est. Rollout: 2-3 Weeks';
        else if (count === 2) rolloutBadge.textContent = 'Est. Rollout: 3-5 Weeks';
        else rolloutBadge.textContent = 'Est. Rollout: 5-7 Weeks';
      }

      var businessSelect = document.getElementById('consult-business');
      if (businessSelect && !businessSelect.dataset.userEdited) {
        if (selectedScopes.length > 1) {
          businessSelect.value = 'Mixed POS + Loan / ERP';
        } else if (selectedScopes[0] === 'POS') {
          businessSelect.value = 'Retail / Multi-Branch POS';
        } else if (selectedScopes[0] === 'Loan/Pawn') {
          businessSelect.value = 'Microfinance / Pawn Loan';
        } else if (selectedScopes[0] === 'Warehouse ERP') {
          businessSelect.value = 'Wholesale / Warehouse ERP';
        }
      }
    }

    var businessInput = document.getElementById('consult-business');
    if (businessInput) {
      businessInput.addEventListener('change', function () {
        businessInput.dataset.userEdited = 'true';
      });
    }

    scopeButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var scope = btn.getAttribute('data-scope-chip');
        var idx = selectedScopes.indexOf(scope);
        if (idx === -1) {
          selectedScopes.push(scope);
        } else {
          selectedScopes.splice(idx, 1);
        }
        updateScopeUi();
      });
    });

    updateScopeUi();

    var fields = [
      {
        input: document.getElementById('consult-name'),
        error: document.getElementById('consult-name-error'),
        validate: function (val) {
          return val.trim().length >= 2 ? '' : 'Enter your name or business name.';
        },
      },
      {
        input: document.getElementById('consult-business'),
        error: document.getElementById('consult-business-error'),
        validate: function (val) {
          return val.trim() ? '' : 'Select your primary business operation.';
        },
      },
      {
        input: document.getElementById('consult-size'),
        error: document.getElementById('consult-size-error'),
        validate: function (val) {
          return val.trim() ? '' : 'Select your branch and team size.';
        },
      },
      {
        input: document.getElementById('consult-contact'),
        error: document.getElementById('consult-contact-error'),
        validate: function (val) {
          var trimmed = val.trim();
          if (!trimmed) return 'Enter a Telegram handle or phone number.';
          var digits = trimmed.replace(/\D/g, '');
          var isHandle = /^@[a-zA-Z0-9_]{3,}$/.test(trimmed);
          if (!isHandle && digits.length < 7) {
            return 'Enter a valid Telegram @username or phone number.';
          }
          return '';
        },
      },
    ];

    function setFieldError(field, message) {
      if (!field.input || !field.error) return;
      if (message) {
        field.error.textContent = message;
        field.error.classList.remove('hidden');
        field.input.setAttribute('aria-invalid', 'true');
        field.input.classList.add('border-risk');
      } else {
        field.error.textContent = '';
        field.error.classList.add('hidden');
        field.input.removeAttribute('aria-invalid');
        field.input.classList.remove('border-risk');
      }
    }

    fields.forEach(function (field) {
      if (!field.input) return;
      field.input.addEventListener('input', function () {
        if (field.input.getAttribute('aria-invalid') === 'true') {
          setFieldError(field, field.validate(field.input.value));
        }
      });
      field.input.addEventListener('change', function () {
        if (field.input.getAttribute('aria-invalid') === 'true') {
          setFieldError(field, field.validate(field.input.value));
        }
      });
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var firstInvalid = null;

      fields.forEach(function (field) {
        var err = field.validate(field.input.value);
        setFieldError(field, err);
        if (err && !firstInvalid) {
          firstInvalid = field.input;
        }
      });

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      var name = fields[0].input.value.trim();
      var business = fields[1].input.value.trim();
      var size = fields[2].input.value.trim();
      var contact = fields[3].input.value.trim();
      var scopeTagList = selectedScopes.length ? selectedScopes.join(', ') : 'Custom Discovery';
      var rolloutText = rolloutBadge ? rolloutBadge.textContent : 'Est. Rollout: Scoped in Discovery';

      if (summaryBox) {
        summaryBox.innerHTML = '';
        [
          ['Scope Tags', scopeTagList],
          ['Rollout Window', rolloutText],
          ['Name / Business', name],
          ['Business Type', business],
          ['Branch / Team Size', size],
          ['Telegram / Phone', contact],
        ].forEach(function (pair) {
          var row = document.createElement('div');
          row.className = 'flex flex-wrap justify-between gap-2';
          var k = document.createElement('span');
          k.className = 'text-ink-muted';
          k.textContent = pair[0] + ':';
          var v = document.createElement('span');
          v.className = 'font-medium text-ink-primary';
          v.textContent = pair[1];
          row.appendChild(k);
          row.appendChild(v);
          summaryBox.appendChild(row);
        });
      }

      if (prefilledLink) {
        var msg = [
          'Hello BayonSolution, I would like to book a system walkthrough.',
          'Scope: [' + scopeTagList + '] (' + rolloutText + ')',
          'Name: ' + name,
          'Business Type: ' + business,
          'Scale: ' + size,
          'Contact: ' + contact,
        ].join('\n');
        var baseUrl = CONFIG.telegramUrl || 'https://t.me/BayonSolution';
        var sep = baseUrl.indexOf('?') === -1 ? '?' : '&';
        prefilledLink.setAttribute('href', baseUrl + sep + 'text=' + encodeURIComponent(msg));
      }

      form.hidden = true;
      confirmation.hidden = false;
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        confirmation.hidden = true;
        form.hidden = false;
        fields[0].input.focus();
      });
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    hydrateBrandConfig();
    initMobileNav();
    initHeroTopology();
    initSolutionsMode();
    initSimulator();
    initProcessRail();
    initResilienceDrill();
    initConsultationForm();
  });
})();
