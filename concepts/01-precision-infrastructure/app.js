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

  function formatUsd(amount) {
    return '$' + amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function formatKhr(usdAmount) {
    var riel = Math.round((usdAmount * KHR_RATE) / 100) * 100;
    return riel.toLocaleString('en-US') + ' \u17DB';
  }

  function formatAmount(usdAmount, currencyMode) {
    if (currencyMode === 'dual') {
      return formatUsd(usdAmount) + ' (' + formatKhr(usdAmount) + ')';
    }
    return formatUsd(usdAmount);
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
          nextInvNum: 419,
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
            { time: '14:12', ref: 'INV-2026-0418', source: 'POS Terminal', method: 'Bakong KHQR', amount: 86.5, isNew: false },
            { time: '13:45', ref: 'LN-2394-P4', source: 'Loan Schedule', method: 'ABA Transfer', amount: 325.0, isNew: false },
            { time: '11:20', ref: 'INV-2026-0417', source: 'POS Terminal', method: 'Cash USD + KHR', amount: 142.0, isNew: false },
            { time: '09:50', ref: 'LN-2381-P2', source: 'Loan Schedule', method: 'Bakong KHQR', amount: 218.0, isNew: false },
          ],
        },
        sr: {
          name: 'Siem Reap Branch',
          register: 'Counter #02',
          openingFloat: 350,
          posTotal: 2645.5,
          loanTotal: 1130,
          nextInvNum: 208,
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
            { time: '14:04', ref: 'INV-2026-0207', source: 'POS Terminal', method: 'Cash USD + KHR', amount: 68.5, isNew: false },
            { time: '12:30', ref: 'LN-1830-P3', source: 'Loan Schedule', method: 'Bakong KHQR', amount: 265.0, isNew: false },
            { time: '10:15', ref: 'INV-2026-0206', source: 'POS Terminal', method: 'Bakong KHQR', amount: 112.0, isNew: false },
            { time: '09:10', ref: 'INV-2026-0205', source: 'POS Terminal', method: 'ABA Transfer', amount: 94.0, isNew: false },
          ],
        },
        btb: {
          name: 'Battambang Branch',
          register: 'Warehouse #01',
          openingFloat: 300,
          posTotal: 1415,
          loanTotal: 570,
          nextInvNum: 114,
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
            { time: '13:55', ref: 'INV-2026-0113', source: 'POS Terminal', method: 'ABA Transfer', amount: 153.0, isNew: false },
            { time: '11:40', ref: 'LN-0908-P5', source: 'Loan Schedule', method: 'Cash USD + KHR', amount: 285.0, isNew: false },
            { time: '10:05', ref: 'INV-2026-0112', source: 'POS Terminal', method: 'Bakong KHQR', amount: 76.0, isNew: false },
            { time: '08:45', ref: 'LN-0901-P2', source: 'Loan Schedule', method: 'ABA Transfer', amount: 285.0, isNew: false },
          ],
        },
      },
    };

    function getBranch() {
      return state.branches[state.branchKey];
    }

    function setActiveTab(tabKey, focusTab) {
      state.activeTab = tabKey;
      tabs.forEach(function (tab) {
        var key = tab.getAttribute('data-module-tab');
        var isSelected = key === tabKey;
        tab.setAttribute('aria-selected', isSelected ? 'true' : 'false');
        tab.setAttribute('tabindex', isSelected ? '0' : '-1');
        if (isSelected) {
          tab.className = 'min-h-[40px] rounded-[6px] bg-cobalt px-3.5 py-2 text-[13px] font-medium text-white transition-colors';
        } else {
          tab.className = 'min-h-[40px] rounded-[6px] bg-transparent px-3.5 py-2 text-[13px] font-medium text-ink-secondary transition-colors hover:bg-recessed hover:text-ink-primary';
        }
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
        if (branch.selectedMethod === 'Cash USD + KHR' && subtotal > 0) {
          var tenderedUsd = Math.ceil(subtotal / 10) * 10;
          if (tenderedUsd === subtotal) tenderedUsd += 10;
          var changeUsd = tenderedUsd - subtotal;
          changeNoteEl.textContent = 'Sample Tender: ' + formatUsd(tenderedUsd) + ' Cash -> Change due: ' + formatKhr(changeUsd) + ' (' + formatUsd(changeUsd) + ')';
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
          tr.innerHTML =
            '<td class="py-3 pr-3 font-mono text-ink-muted">' + entry.time + '</td>' +
            '<td class="py-3 px-3 font-mono font-medium text-ink-primary">' + entry.ref + '</td>' +
            '<td class="py-3 px-3 text-ink-secondary">' + entry.source + '</td>' +
            '<td class="py-3 px-3 text-ink-secondary">' + entry.method + '</td>' +
            '<td class="py-3 px-3 text-right font-mono font-medium text-ink-primary">' + formatAmount(entry.amount, state.currencyMode) + '</td>' +
            '<td class="py-3 pl-3 text-right"><span class="status-pill bg-positive-tint text-positive">Reconciled</span></td>';
          tbody.appendChild(tr);
        });
      }

      if (txCounterEl) {
        txCounterEl.textContent = 'Branch Journal Entries: ' + branch.entries.length + ' (' + branch.name + ')';
      }
    }

    function renderAll() {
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
      branch.entries.forEach(function (e) { e.isNew = false; });
      branch.entries.unshift({
        time: currentTimeLabel(),
        ref: ref,
        source: 'POS Terminal',
        method: branch.selectedMethod,
        amount: saleTotal,
        isNew: true,
      });

      return {
        type: 'POS Sale',
        ref: ref,
        amount: saleTotal,
        detail: itemCount + ' item(s) via ' + branch.selectedMethod + ' deducted stock & posted to ' + branch.name + ' ledger.',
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
      branch.entries.forEach(function (e) { e.isNew = false; });
      branch.entries.unshift({
        time: currentTimeLabel(),
        ref: ref,
        source: 'Loan Schedule',
        method: 'Bakong KHQR',
        amount: totalPaid,
        isNew: true,
      });

      return {
        type: 'Loan Repayment',
        ref: ref,
        amount: totalPaid,
        detail: 'Installment ' + target.period + ' (' + formatUsd(target.principal) + ' principal + ' + formatUsd(target.interest) + ' interest) reconciled in ' + branch.name + ' ledger.',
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
        flowMsg.textContent = 'Switched to ' + branch.name + '. Ready to simulate POS checkout or loan repayment.';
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

      if (flowMsg) {
        flowMsg.textContent = result.type + ' ' + result.ref + ' (' + formatAmount(result.amount, state.currencyMode) + '): ' + result.detail;
      }
      if (flowDot) {
        flowDot.classList.remove('bg-positive-dot');
        flowDot.classList.add('bg-cobalt');
        window.setTimeout(function () {
          flowDot.classList.remove('bg-cobalt');
          flowDot.classList.add('bg-positive-dot');
        }, 900);
      }
      if (jumpLedgerBtn) {
        jumpLedgerBtn.classList.toggle('hidden', state.activeTab === 'ledger');
      }
    });

    if (jumpLedgerBtn) {
      jumpLedgerBtn.addEventListener('click', function () {
        setActiveTab('ledger', true);
      });
    }

    renderAll();
  }

  function initConsultationForm() {
    var form = document.getElementById('consultation-form');
    var confirmation = document.getElementById('consult-confirmation');
    var summaryBox = document.getElementById('consult-summary-box');
    var prefilledLink = document.getElementById('consult-prefilled-telegram');
    var resetBtn = document.getElementById('consult-reset-btn');
    if (!form || !confirmation) return;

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

      if (summaryBox) {
        summaryBox.innerHTML = '';
        [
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
    initSimulator();
    initConsultationForm();
  });
})();
