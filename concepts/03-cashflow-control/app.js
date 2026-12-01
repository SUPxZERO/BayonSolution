(function () {
  'use strict';

  var cfg = window.BAYON_CONFIG || {};
  var KHR_RATE = Number(cfg.khrRate) > 0 ? Number(cfg.khrRate) : 4050;
  var TELEGRAM_URL = cfg.telegramUrl || 'https://t.me/BayonSolution';
  var TELEGRAM_HANDLE = cfg.telegramHandle || '@BayonSolution';
  var PHONE_DISPLAY = cfg.phoneDisplay || '+855 12 888 999';
  var PHONE_HREF = cfg.phoneHref || 'tel:+85512888999';
  var LOCATION = cfg.location || 'Toul Tom Poung, Chamkarmon, Phnom Penh, Cambodia';

  function formatUsd(amount, decimals) {
    var digits = typeof decimals === 'number' ? decimals : 0;
    return '$' + Number(amount).toLocaleString('en-US', {
      minimumFractionDigits: digits,
      maximumFractionDigits: digits,
    });
  }

  function formatKhr(usdAmount) {
    var riel = Math.round(Number(usdAmount) * KHR_RATE);
    return riel.toLocaleString('en-US') + ' \u17DB';
  }

  function hydrateBrandConfig() {
    document.querySelectorAll('[data-bayon-telegram-link]').forEach(function (el) {
      el.setAttribute('href', TELEGRAM_URL);
    });
    document.querySelectorAll('[data-bayon-telegram-handle]').forEach(function (el) {
      el.textContent = TELEGRAM_HANDLE;
    });
    document.querySelectorAll('[data-bayon-phone-link]').forEach(function (el) {
      el.setAttribute('href', PHONE_HREF);
    });
    document.querySelectorAll('[data-bayon-phone-display]').forEach(function (el) {
      el.textContent = PHONE_DISPLAY;
    });
    document.querySelectorAll('[data-bayon-location]').forEach(function (el) {
      el.textContent = LOCATION;
    });
    document.querySelectorAll('[data-bayon-khr-rate]').forEach(function (el) {
      el.textContent = KHR_RATE.toLocaleString('en-US');
    });
  }

  function initMobileNav() {
    var toggle = document.getElementById('mobile-menu-toggle');
    var drawer = document.getElementById('mobile-nav-drawer');
    var iconOpen = document.getElementById('mobile-icon-open');
    var iconClose = document.getElementById('mobile-icon-close');

    if (!toggle || !drawer) return;

    function setOpen(open) {
      drawer.classList.toggle('hidden', !open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
      if (iconOpen) iconOpen.classList.toggle('hidden', open);
      if (iconClose) iconClose.classList.toggle('hidden', !open);
    }

    toggle.addEventListener('click', function () {
      var isOpen = toggle.getAttribute('aria-expanded') === 'true';
      setOpen(!isOpen);
    });

    drawer.querySelectorAll('.mobile-nav-link').forEach(function (link) {
      link.addEventListener('click', function () {
        setOpen(false);
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        toggle.focus();
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth >= 1024 && toggle.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
      }
    });
  }

  function initHeroFocusSelector() {
    var tabs = Array.prototype.slice.call(document.querySelectorAll('[data-focus-tab]'));
    var panel = document.getElementById('hero-focus-panel');
    var titleEl = document.getElementById('focus-panel-title');
    var badgeEl = document.getElementById('focus-panel-badge');
    var listEl = document.getElementById('focus-leak-list');
    var ruleEl = document.getElementById('focus-panel-rule');

    if (!tabs.length || !panel || !titleEl || !badgeEl || !listEl || !ruleEl) return;

    var FOCUS_DATA = {
      retail: {
        title: 'Retail & POS counter controls',
        badge: 'PIN + Blind Close',
        rule: 'Close output: POS + KHQR + Drawer Delta',
        leaks: [
          {
            title: 'Unapproved cashier voids and manual price edits',
            detail: 'Requires manager PIN, reason code, and timestamp before any ticket can be cleared.',
          },
          {
            title: 'Bakong KHQR transfers mixed with drawer cash',
            detail: 'Splits USD, KHR (' + KHR_RATE.toLocaleString('en-US') + ' \u17DB), and bank transfers at shift close.',
          },
          {
            title: 'Missing counter stock hidden between monthly counts',
            detail: 'Logs every sale, return, and stock adjustment against the active shift operator.',
          },
        ],
      },
      loan: {
        title: 'Loan & pawn collection controls',
        badge: 'Auto Telegram Due',
        rule: 'Close output: Principal + Interest + Overdue Queue',
        leaks: [
          {
            title: 'Missed interest installments tracked in manual sheets',
            detail: 'Sends automated Telegram reminders on Day -1, due date, and overdue thresholds.',
          },
          {
            title: 'Collector cash lag between field pickup and office post',
            detail: 'Records field receipts immediately against borrower accounts and collector shifts.',
          },
          {
            title: 'Unverified collateral release or waived late penalties',
            detail: 'Locks fee waivers and pawn release approvals behind owner or supervisor permissions.',
          },
        ],
      },
      warehouse: {
        title: 'Warehouse & multi-branch ERP controls',
        badge: 'Transfer Sign-Off',
        rule: 'Close output: Branch Stock + PO Cost Variance',
        leaks: [
          {
            title: 'Inter-branch transfers missing receiving confirmation',
            detail: 'Holds stock in transit until the destination warehouse scans and signs received units.',
          },
          {
            title: 'Dead capital sitting in slow-moving shelf inventory',
            detail: 'Flags aging SKUs alongside fast movers running low across every Phnom Penh branch.',
          },
          {
            title: 'Supplier bills paid above agreed purchase order rates',
            detail: 'Matches supplier invoices to approved PO quantities and unit prices before payout.',
          },
        ],
      },
    };

    function renderFocus(key) {
      var data = FOCUS_DATA[key] || FOCUS_DATA.retail;

      tabs.forEach(function (tab) {
        var isActive = tab.getAttribute('data-focus-tab') === key;
        tab.setAttribute('aria-selected', isActive ? 'true' : 'false');
        tab.classList.toggle('bg-citron', isActive);
        tab.classList.toggle('text-ink', isActive);
        tab.classList.toggle('border-ink/25', isActive);

        tab.classList.toggle('bg-canvas', !isActive);
        tab.classList.toggle('text-ink/75', !isActive);
        tab.classList.toggle('border-rule', !isActive);

        if (isActive) {
          panel.setAttribute('aria-labelledby', tab.id);
        }
      });

      titleEl.textContent = data.title;
      badgeEl.textContent = data.badge;
      ruleEl.textContent = data.rule;

      listEl.innerHTML = '';
      data.leaks.forEach(function (item, idx) {
        var li = document.createElement('li');
        li.className = 'py-3.5 flex items-start gap-3';

        var num = document.createElement('span');
        num.className = 'mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-[6px] bg-stone border border-rule font-mono text-xs font-medium tabular-nums text-ink';
        num.textContent = '0' + (idx + 1);

        var body = document.createElement('div');
        var pTitle = document.createElement('p');
        pTitle.className = 'text-sm font-medium text-ink';
        pTitle.textContent = item.title;

        var pDetail = document.createElement('p');
        pDetail.className = 'mt-0.5 text-sm text-muted';
        pDetail.textContent = item.detail;

        body.appendChild(pTitle);
        body.appendChild(pDetail);
        li.appendChild(num);
        li.appendChild(body);
        listEl.appendChild(li);
      });
    }

    tabs.forEach(function (tab, index) {
      tab.addEventListener('click', function () {
        renderFocus(tab.getAttribute('data-focus-tab'));
      });

      tab.addEventListener('keydown', function (event) {
        var nextIndex = -1;
        if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
        else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
        else if (event.key === 'Home') nextIndex = 0;
        else if (event.key === 'End') nextIndex = tabs.length - 1;

        if (nextIndex !== -1) {
          event.preventDefault();
          tabs[nextIndex].focus();
          renderFocus(tabs[nextIndex].getAttribute('data-focus-tab'));
        }
      });
    });
  }

  function initSimulator() {
    var txRange = document.getElementById('sim-tx-range');
    var txDec = document.getElementById('sim-tx-dec');
    var txInc = document.getElementById('sim-tx-inc');
    var txValue = document.getElementById('sim-tx-value');

    var loansRange = document.getElementById('sim-loans-range');
    var loansDec = document.getElementById('sim-loans-dec');
    var loansInc = document.getElementById('sim-loans-inc');
    var loansValue = document.getElementById('sim-loans-value');

    var toggles = Array.prototype.slice.call(document.querySelectorAll('[data-sim-toggle]'));
    var presets = Array.prototype.slice.call(document.querySelectorAll('[data-sim-preset]'));
    var resetBtn = document.getElementById('sim-reset');

    if (!txRange || !loansRange || !toggles.length) return;

    var DEFAULTS = {
      dailyTx: 140,
      loanAccounts: 85,
      rules: {
        pinVoid: true,
        loanAlerts: true,
        shiftLock: true,
        stockThreshold: true,
      },
    };

    var state = {
      dailyTx: DEFAULTS.dailyTx,
      loanAccounts: DEFAULTS.loanAccounts,
      rules: Object.assign({}, DEFAULTS.rules),
    };

    function clamp(val, min, max) {
      return Math.min(max, Math.max(min, val));
    }

    function setBadgeTone(el, tone) {
      el.classList.remove(
        'bg-forest-soft', 'border-forest-border', 'text-forest',
        'bg-alert-soft', 'border-alert-border', 'text-alert'
      );
      if (tone === 'alert') {
        el.classList.add('bg-alert-soft', 'border-alert-border', 'text-alert');
      } else {
        el.classList.add('bg-forest-soft', 'border-forest-border', 'text-forest');
      }
    }

    function updateSimulatorUI() {
      txRange.value = String(state.dailyTx);
      loansRange.value = String(state.loanAccounts);
      txValue.textContent = String(state.dailyTx);
      loansValue.textContent = String(state.loanAccounts);

      toggles.forEach(function (btn) {
        var key = btn.getAttribute('data-sim-toggle');
        var enabled = Boolean(state.rules[key]);
        btn.setAttribute('aria-checked', enabled ? 'true' : 'false');

        var track = btn.querySelector('.toggle-track');
        var thumb = btn.querySelector('.toggle-thumb');
        if (track) {
          track.classList.toggle('bg-forest', enabled);
          track.classList.toggle('bg-rule', !enabled);
        }
        if (thumb) {
          thumb.classList.toggle('translate-x-6', enabled);
          thumb.classList.toggle('translate-x-1', !enabled);
        }
      });

      // Modeled daily & monthly operational calculations
      var grossPosDaily = state.dailyTx * 18;
      var khqrDaily = grossPosDaily * 0.42;
      var loanCollectedDaily = state.loanAccounts * 14.5;

      // Monthly exposure & recovery calculations (30-day cycle)
      var voidExposureMo = state.dailyTx * 30 * 0.24;
      var drawerExposureMo = state.dailyTx * 30 * 0.16;
      var loanExposureMo = state.loanAccounts * 16.5;
      var stockExposureMo = state.dailyTx * 30 * 0.14;

      var voidRecovered = state.rules.pinVoid ? voidExposureMo * 0.88 : 0;
      var drawerRecovered = state.rules.shiftLock ? drawerExposureMo * 0.92 : 0;
      var loanRecovered = state.rules.loanAlerts ? loanExposureMo * 0.85 : 0;
      var stockRecovered = state.rules.stockThreshold ? stockExposureMo * 0.80 : 0;

      var posDrawerRecovered = Math.round(voidRecovered + drawerRecovered);
      var loanRecoveredRounded = Math.round(loanRecovered);
      var stockRecoveredRounded = Math.round(stockRecovered);

      var totalExposure = voidExposureMo + drawerExposureMo + loanExposureMo + stockExposureMo;
      var totalRecovered = posDrawerRecovered + loanRecoveredRounded + stockRecoveredRounded;
      var residualRisk = Math.max(0, Math.round(totalExposure - totalRecovered));

      var activeCount = Object.keys(state.rules).filter(function (k) {
        return state.rules[k];
      }).length;

      // Daily variance & net daily reconciled close
      var dailyUncheckedLoss =
        (state.rules.pinVoid ? 0 : voidExposureMo / 30) +
        (state.rules.shiftLock ? 0 : drawerExposureMo / 30);

      var netDailyCashflow = Math.max(0, grossPosDaily + loanCollectedDaily - dailyUncheckedLoss);

      // Update Monthly Recovery Summary
      var statusBadge = document.getElementById('sim-status-badge');
      var recoveredUsdEl = document.getElementById('sim-recovered-usd');
      var recoveredKhrEl = document.getElementById('sim-recovered-khr');
      var residualUsdEl = document.getElementById('sim-residual-usd');
      var residualKhrEl = document.getElementById('sim-residual-khr');

      if (statusBadge) {
        statusBadge.textContent = activeCount + ' of 4 controls active';
        setBadgeTone(statusBadge, activeCount === 4 ? 'forest' : 'alert');
      }
      if (recoveredUsdEl) {
        recoveredUsdEl.textContent = formatUsd(totalRecovered, 0);
        recoveredUsdEl.classList.toggle('text-forest', totalRecovered > 0);
        recoveredUsdEl.classList.toggle('text-muted', totalRecovered === 0);
      }
      if (recoveredKhrEl) recoveredKhrEl.textContent = formatKhr(totalRecovered);
      if (residualUsdEl) {
        residualUsdEl.textContent = formatUsd(residualRisk, 0);
        residualUsdEl.classList.toggle('text-alert', activeCount < 4);
        residualUsdEl.classList.toggle('text-ink', activeCount === 4);
      }
      if (residualKhrEl) residualKhrEl.textContent = formatKhr(residualRisk);

      document.getElementById('sim-break-pos').textContent = formatUsd(posDrawerRecovered, 0) + ' / mo';
      document.getElementById('sim-break-loan').textContent = formatUsd(loanRecoveredRounded, 0) + ' / mo';
      document.getElementById('sim-break-stock').textContent = formatUsd(stockRecoveredRounded, 0) + ' / mo';

      // Update Owner's 10-Second Evening Close Ledger
      document.getElementById('ledger-gross-pos').textContent = formatUsd(grossPosDaily, 2);
      document.getElementById('ledger-khqr').textContent = formatUsd(khqrDaily, 2);
      document.getElementById('ledger-loans').textContent = formatUsd(loanCollectedDaily, 2);

      var varianceEl = document.getElementById('ledger-variance');
      if (state.rules.pinVoid && state.rules.shiftLock) {
        varianceEl.textContent = '$0.00 (Locked)';
        varianceEl.classList.remove('text-alert');
        varianceEl.classList.add('text-forest');
      } else {
        varianceEl.textContent = '-' + formatUsd(dailyUncheckedLoss, 2) + ' (Unverified)';
        varianceEl.classList.remove('text-forest');
        varianceEl.classList.add('text-alert');
      }

      var overdueEl = document.getElementById('ledger-overdue');
      var dueToday = state.loanAccounts === 0 ? 0 : Math.max(1, Math.round(state.loanAccounts * 0.03));
      var unmonitoredOverdue = state.loanAccounts === 0 ? 0 : Math.max(1, Math.round(state.loanAccounts * 0.14));
      if (state.loanAccounts === 0) {
        overdueEl.textContent = '0 active loans';
        overdueEl.classList.remove('text-alert');
        overdueEl.classList.add('text-muted');
      } else if (state.rules.loanAlerts) {
        overdueEl.textContent = dueToday + ' due \u00B7 Telegram sent';
        overdueEl.classList.remove('text-alert', 'text-muted');
        overdueEl.classList.add('text-forest');
      } else {
        overdueEl.textContent = unmonitoredOverdue + ' overdue unalerted';
        overdueEl.classList.remove('text-forest', 'text-muted');
        overdueEl.classList.add('text-alert');
      }

      var stockEl = document.getElementById('ledger-stock');
      if (state.rules.stockThreshold) {
        stockEl.textContent = '0 unverified pulls';
        stockEl.classList.remove('text-alert');
        stockEl.classList.add('text-forest');
      } else {
        stockEl.textContent = 'Blind count disabled';
        stockEl.classList.remove('text-forest');
        stockEl.classList.add('text-alert');
      }

      var closePill = document.getElementById('sim-close-pill');
      var netBox = document.getElementById('ledger-net-box');
      var netSub = document.getElementById('ledger-net-sub');
      var netTitle = netBox ? netBox.querySelector('div > div:first-child') : null;

      if (activeCount === 4) {
        closePill.textContent = 'Reconciled \u00B7 9 sec';
        setBadgeTone(closePill, 'forest');
        netBox.classList.remove('border-alert-border', 'bg-alert-soft');
        netBox.classList.add('border-forest-border', 'bg-forest-soft');
        if (netTitle) {
          netTitle.classList.remove('text-alert');
          netTitle.classList.add('text-forest');
        }
        netSub.textContent = 'Ready for owner sign-off';
      } else if (activeCount >= 2) {
        closePill.textContent = 'Partial audit \u00B7 4 min';
        setBadgeTone(closePill, 'alert');
        netBox.classList.remove('border-forest-border', 'bg-forest-soft');
        netBox.classList.add('border-alert-border', 'bg-alert-soft');
        if (netTitle) {
          netTitle.classList.remove('text-forest');
          netTitle.classList.add('text-alert');
        }
        netSub.textContent = 'Enable remaining locks to eliminate manual review';
      } else {
        closePill.textContent = 'Variance Alert \u00B7 35 min';
        setBadgeTone(closePill, 'alert');
        netBox.classList.remove('border-forest-border', 'bg-forest-soft');
        netBox.classList.add('border-alert-border', 'bg-alert-soft');
        if (netTitle) {
          netTitle.classList.remove('text-forest');
          netTitle.classList.add('text-alert');
        }
        netSub.textContent = 'Manual cash and Excel verification required';
      }

      document.getElementById('ledger-net-usd').textContent = formatUsd(netDailyCashflow, 2);
      document.getElementById('ledger-net-khr').textContent = formatKhr(netDailyCashflow);
    }

    txRange.addEventListener('input', function () {
      state.dailyTx = clamp(parseInt(txRange.value, 10) || 20, 20, 600);
      updateSimulatorUI();
    });
    txDec.addEventListener('click', function () {
      state.dailyTx = clamp(state.dailyTx - 10, 20, 600);
      updateSimulatorUI();
    });
    txInc.addEventListener('click', function () {
      state.dailyTx = clamp(state.dailyTx + 10, 20, 600);
      updateSimulatorUI();
    });

    loansRange.addEventListener('input', function () {
      state.loanAccounts = clamp(parseInt(loansRange.value, 10) || 0, 0, 500);
      updateSimulatorUI();
    });
    loansDec.addEventListener('click', function () {
      state.loanAccounts = clamp(state.loanAccounts - 10, 0, 500);
      updateSimulatorUI();
    });
    loansInc.addEventListener('click', function () {
      state.loanAccounts = clamp(state.loanAccounts + 10, 0, 500);
      updateSimulatorUI();
    });

    toggles.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var key = btn.getAttribute('data-sim-toggle');
        state.rules[key] = !state.rules[key];
        updateSimulatorUI();
      });
    });

    presets.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var mode = btn.getAttribute('data-sim-preset');
        if (mode === 'retail') {
          state.dailyTx = 220;
          state.loanAccounts = 0;
        } else if (mode === 'pawn') {
          state.dailyTx = 45;
          state.loanAccounts = 210;
        } else {
          state.dailyTx = 280;
          state.loanAccounts = 115;
        }
        state.rules = Object.assign({}, DEFAULTS.rules);
        updateSimulatorUI();
      });
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        state.dailyTx = DEFAULTS.dailyTx;
        state.loanAccounts = DEFAULTS.loanAccounts;
        state.rules = Object.assign({}, DEFAULTS.rules);
        updateSimulatorUI();
      });
    }

    updateSimulatorUI();
  }

  function initConsultationForm() {
    var form = document.getElementById('consultation-form');
    var confirmation = document.getElementById('consultation-confirmation');
    var resetBtn = document.getElementById('consultation-reset');

    if (!form || !confirmation) return;

    var fields = [
      {
        input: document.getElementById('field-business'),
        error: document.getElementById('error-business'),
        validate: function (val) {
          return val.trim().length >= 2 ? '' : 'Enter your business or shop name.';
        },
      },
      {
        input: document.getElementById('field-type'),
        error: document.getElementById('error-type'),
        validate: function (val) {
          return val.trim().length >= 3 ? '' : 'Enter your business type and branch count.';
        },
      },
      {
        input: document.getElementById('field-pain'),
        error: document.getElementById('error-pain'),
        validate: function (val) {
          return val.trim().length >= 6 ? '' : 'Describe the workflow or leak you want to fix.';
        },
      },
      {
        input: document.getElementById('field-contact'),
        error: document.getElementById('error-contact'),
        validate: function (val) {
          var clean = val.trim();
          var digits = clean.replace(/\D/g, '');
          var isHandle = /^@[A-Za-z0-9_]{3,}$/.test(clean);
          var isPhone = digits.length >= 7;
          return isHandle || isPhone
            ? ''
            : 'Enter a valid Telegram @username or phone number.';
        },
      },
    ];

    function setFieldError(field, message) {
      if (!field.input || !field.error) return;
      if (message) {
        field.input.setAttribute('aria-invalid', 'true');
        field.input.setAttribute('aria-describedby', field.error.id);
        field.input.classList.add('border-alert');
        field.input.classList.remove('border-rule');
        field.error.textContent = message;
        field.error.classList.remove('hidden');
      } else {
        field.input.removeAttribute('aria-invalid');
        field.input.removeAttribute('aria-describedby');
        field.input.classList.remove('border-alert');
        field.input.classList.add('border-rule');
        field.error.textContent = '';
        field.error.classList.add('hidden');
      }
    }

    fields.forEach(function (field) {
      if (!field.input) return;
      field.input.addEventListener('input', function () {
        if (field.input.getAttribute('aria-invalid') === 'true') {
          setFieldError(field, field.validate(field.input.value));
        }
      });
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      var firstInvalid = null;
      fields.forEach(function (field) {
        var msg = field.validate(field.input ? field.input.value : '');
        setFieldError(field, msg);
        if (msg && !firstInvalid && field.input) {
          firstInvalid = field.input;
        }
      });

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      var business = fields[0].input.value.trim();
      var type = fields[1].input.value.trim();
      var pain = fields[2].input.value.trim();
      var contact = fields[3].input.value.trim();

      document.getElementById('confirm-business').textContent = business;
      document.getElementById('confirm-type').textContent = type;
      document.getElementById('confirm-pain').textContent = pain;
      document.getElementById('confirm-contact').textContent = contact;

      var messageText = [
        'Hello BayonSolution, I would like a consultation:',
        'Business: ' + business,
        'Type & Branches: ' + type,
        'Primary Pain: ' + pain,
        'Reply Contact: ' + contact,
      ].join('\n');

      var prefillLink = document.getElementById('confirm-telegram-prefill');
      if (prefillLink) {
        prefillLink.setAttribute('href', TELEGRAM_URL + '?text=' + encodeURIComponent(messageText));
      }

      form.classList.add('hidden');
      confirmation.classList.remove('hidden');
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        confirmation.classList.add('hidden');
        form.classList.remove('hidden');
        if (fields[0].input) fields[0].input.focus();
      });
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    hydrateBrandConfig();
    initMobileNav();
    initHeroFocusSelector();
    initSimulator();
    initConsultationForm();
  });
})();
