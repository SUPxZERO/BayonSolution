(function () {
  'use strict';

  var cfg = window.BAYON_CONFIG || {};
  var KHR_RATE = Number(cfg.khrRate) > 0 ? Number(cfg.khrRate) : 4050;
  var TELEGRAM_URL = cfg.telegramUrl || 'https://t.me/BayonSolution';
  var TELEGRAM_HANDLE = cfg.telegramHandle || '@BayonSolution';
  var PHONE_DISPLAY = cfg.phoneDisplay || '+855 12 888 999';
  var PHONE_HREF = cfg.phoneHref || 'tel:+85512888999';
  var LOCATION_TEXT = cfg.location || 'Toul Tom Poung, Chamkarmon, Phnom Penh, Cambodia';

  var EXPECTED_SHIFT_USD = 1570;

  function round2(val) {
    return Math.round((val + Number.EPSILON) * 100) / 100;
  }

  function formatUsd(val) {
    var abs = Math.abs(val);
    var sign = val < -0.005 ? '-' : '';
    return (
      sign +
      '$' +
      abs.toLocaleString('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })
    );
  }

  function formatUsdSigned(val) {
    if (Math.abs(val) < 0.005) {
      return '$0.00';
    }
    var prefix = val > 0 ? '+' : '-';
    return (
      prefix +
      '$' +
      Math.abs(val).toLocaleString('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })
    );
  }

  function formatKhr(usdVal) {
    var riel = Math.round(usdVal * KHR_RATE);
    var sign = riel < 0 ? '-' : '';
    return sign + Math.abs(riel).toLocaleString('en-US') + ' \u17DB';
  }

  function formatKhrExact(rielVal) {
    var riel = Math.round(rielVal);
    var sign = riel < 0 ? '-' : '';
    return sign + Math.abs(riel).toLocaleString('en-US') + ' \u17DB';
  }

  function formatKhrSigned(rielVal) {
    var riel = Math.round(rielVal);
    if (riel === 0) {
      return '0 \u17DB';
    }
    var prefix = riel > 0 ? '+' : '-';
    return prefix + Math.abs(riel).toLocaleString('en-US') + ' \u17DB';
  }

  function hydrateConfigBindings() {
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
      el.textContent = LOCATION_TEXT;
    });
    document.querySelectorAll('[data-bayon-rate-text]').forEach(function (el) {
      el.textContent = '1 USD = ' + KHR_RATE.toLocaleString('en-US') + ' \u17DB';
    });
    document.querySelectorAll('[data-bayon-rate-full]').forEach(function (el) {
      el.textContent = '1.00 USD = ' + KHR_RATE.toLocaleString('en-US') + ' \u17DB \u00B7 KHQR / CASH';
    });
  }

  function initMobileNav() {
    var toggleBtn = document.getElementById('mobile-menu-toggle');
    var mobileNav = document.getElementById('mobile-nav');
    var iconOpen = document.getElementById('menu-icon-open');
    var iconClose = document.getElementById('menu-icon-close');

    if (!toggleBtn || !mobileNav) {
      return;
    }

    function setOpen(isOpen) {
      mobileNav.hidden = !isOpen;
      toggleBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      toggleBtn.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
      if (iconOpen && iconClose) {
        iconOpen.classList.toggle('hidden', isOpen);
        iconClose.classList.toggle('hidden', !isOpen);
      }
    }

    toggleBtn.addEventListener('click', function () {
      var expanded = toggleBtn.getAttribute('aria-expanded') === 'true';
      setOpen(!expanded);
    });

    mobileNav.querySelectorAll('.mobile-nav-link').forEach(function (link) {
      link.addEventListener('click', function () {
        setOpen(false);
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !mobileNav.hidden) {
        setOpen(false);
        toggleBtn.focus();
      }
    });
  }

  function initSimulatorTabs() {
    var tabs = Array.prototype.slice.call(document.querySelectorAll('.sim-tab[role="tab"]'));
    var panels = {
      'panel-loan': document.getElementById('panel-loan'),
      'panel-drawer': document.getElementById('panel-drawer'),
    };

    if (!tabs.length) {
      return;
    }

    function activateTab(nextTab, moveFocus) {
      tabs.forEach(function (tab) {
        var selected = tab === nextTab;
        var panelId = tab.getAttribute('aria-controls');
        var panel = panels[panelId];

        tab.setAttribute('aria-selected', selected ? 'true' : 'false');
        tab.setAttribute('tabindex', selected ? '0' : '-1');
        tab.classList.toggle('bg-ledger', selected);
        tab.classList.toggle('text-ink', selected);
        tab.classList.toggle('bg-header', !selected);
        tab.classList.toggle('text-ink-secondary', !selected);

        if (panel) {
          panel.hidden = !selected;
        }
      });

      if (moveFocus) {
        nextTab.focus();
      }
    }

    tabs.forEach(function (tab, index) {
      tab.addEventListener('click', function () {
        activateTab(tab, false);
      });

      tab.addEventListener('keydown', function (event) {
        var nextIndex = null;
        if (event.key === 'ArrowRight') {
          nextIndex = (index + 1) % tabs.length;
        } else if (event.key === 'ArrowLeft') {
          nextIndex = (index - 1 + tabs.length) % tabs.length;
        } else if (event.key === 'Home') {
          nextIndex = 0;
        } else if (event.key === 'End') {
          nextIndex = tabs.length - 1;
        }

        if (nextIndex !== null) {
          event.preventDefault();
          activateTab(tabs[nextIndex], true);
        }
      });
    });
  }

  function initLoanSimulator() {
    var principalInput = document.getElementById('loan-principal-input');
    var principalRange = document.getElementById('loan-principal-range');
    var principalKhr = document.getElementById('loan-principal-khr');
    var termInput = document.getElementById('loan-term-input');
    var termRange = document.getElementById('loan-term-range');
    var termLabel = document.getElementById('loan-term-label');
    var rateSelect = document.getElementById('loan-rate-select');
    var freqButtons = Array.prototype.slice.call(document.querySelectorAll('.freq-btn'));
    var methodButtons = Array.prototype.slice.call(document.querySelectorAll('.method-btn'));

    var kpiInstallment = document.getElementById('loan-kpi-installment');
    var kpiInstallmentKhr = document.getElementById('loan-kpi-installment-khr');
    var kpiInterest = document.getElementById('loan-kpi-interest');
    var kpiInterestKhr = document.getElementById('loan-kpi-interest-khr');
    var kpiTotal = document.getElementById('loan-kpi-total');
    var kpiTotalKhr = document.getElementById('loan-kpi-total-khr');
    var kpiRate = document.getElementById('loan-kpi-rate');
    var kpiMethodTag = document.getElementById('loan-kpi-method-tag');
    var lateRuleNote = document.getElementById('loan-late-rule-note');
    var tbody = document.getElementById('loan-schedule-body');
    var tfoot = document.getElementById('loan-schedule-foot');

    if (!principalInput || !termInput || !tbody || !tfoot) {
      return;
    }

    var state = {
      principal: 5000,
      term: 12,
      frequency: 'monthly',
      method: 'reducing',
      monthlyRate: 0.015,
    };

    function clamp(val, min, max, fallback) {
      var num = Number(val);
      if (Number.isNaN(num)) {
        return fallback;
      }
      return Math.min(max, Math.max(min, num));
    }

    function getFrequencyConfig(freq, monthlyRate) {
      if (freq === 'daily') {
        return {
          periodRate: monthlyRate / 30,
          unitSingular: 'Day',
          unitPlural: 'days',
          rateLabel: ((monthlyRate / 30) * 100).toFixed(3) + '% / day',
          graceText: 'Grace: 1 day \u00B7 Penalty: $2.00 (' + formatKhrExact(2 * KHR_RATE) + ') + 0.50%/day overdue',
        };
      }
      if (freq === 'weekly') {
        return {
          periodRate: (monthlyRate * 12) / 52,
          unitSingular: 'Week',
          unitPlural: 'weeks',
          rateLabel: (((monthlyRate * 12) / 52) * 100).toFixed(2) + '% / wk',
          graceText: 'Grace: 2 days \u00B7 Penalty: $5.00 (' + formatKhrExact(5 * KHR_RATE) + ') + 0.50%/day overdue',
        };
      }
      return {
        periodRate: monthlyRate,
        unitSingular: 'Month',
        unitPlural: 'months',
        rateLabel: (monthlyRate * 100).toFixed(2) + '% / mo',
        graceText: 'Grace: 2 days \u00B7 Penalty: $5.00 (' + formatKhrExact(5 * KHR_RATE) + ') + 0.50%/day overdue',
      };
    }

    function buildSchedule() {
      var P = state.principal;
      var n = state.term;
      var fcfg = getFrequencyConfig(state.frequency, state.monthlyRate);
      var r = fcfg.periodRate;

      var rows = [];
      var balance = P;
      var totalInterest = 0;
      var totalPayment = 0;

      if (state.method === 'reducing') {
        var pmt = (P * r) / (1 - Math.pow(1 + r, -n));
        for (var i = 1; i <= n; i += 1) {
          var interest = round2(balance * r);
          var principalPart;
          if (i === n) {
            principalPart = round2(balance);
          } else {
            principalPart = round2(pmt - interest);
            if (principalPart > balance) {
              principalPart = round2(balance);
            }
          }
          var payment = round2(principalPart + interest);
          balance = round2(Math.max(0, balance - principalPart));

          totalInterest = round2(totalInterest + interest);
          totalPayment = round2(totalPayment + payment);

          rows.push({
            index: i,
            periodLabel: fcfg.unitSingular + ' ' + i,
            principalPart: principalPart,
            interest: interest,
            payment: payment,
            balance: balance,
          });
        }
      } else {
        var flatTotalInterest = round2(P * r * n);
        var basePrincipal = round2(P / n);
        var baseInterest = round2(flatTotalInterest / n);
        var cumPrincipal = 0;
        var cumInterest = 0;

        for (var j = 1; j <= n; j += 1) {
          var pPart = j === n ? round2(P - cumPrincipal) : basePrincipal;
          var iPart = j === n ? round2(flatTotalInterest - cumInterest) : baseInterest;
          cumPrincipal = round2(cumPrincipal + pPart);
          cumInterest = round2(cumInterest + iPart);

          var pay = round2(pPart + iPart);
          balance = round2(Math.max(0, P - cumPrincipal));

          totalInterest = round2(totalInterest + iPart);
          totalPayment = round2(totalPayment + pay);

          rows.push({
            index: j,
            periodLabel: fcfg.unitSingular + ' ' + j,
            principalPart: pPart,
            interest: iPart,
            payment: pay,
            balance: balance,
          });
        }
      }

      return {
        rows: rows,
        totalPrincipal: P,
        totalInterest: totalInterest,
        totalPayment: totalPayment,
        fcfg: fcfg,
      };
    }

    function createCell(text, className) {
      var td = document.createElement('td');
      td.className = className;
      td.textContent = text;
      return td;
    }

    function render() {
      var result = buildSchedule();
      var firstPayment = result.rows.length ? result.rows[0].payment : 0;

      if (principalKhr) {
        principalKhr.textContent = formatKhr(state.principal);
      }
      if (termLabel) {
        termLabel.textContent = state.term + ' ' + result.fcfg.unitPlural;
      }
      if (lateRuleNote) {
        lateRuleNote.textContent = result.fcfg.graceText;
      }

      if (kpiInstallment) kpiInstallment.textContent = formatUsd(firstPayment);
      if (kpiInstallmentKhr) kpiInstallmentKhr.textContent = formatKhr(firstPayment);
      if (kpiInterest) kpiInterest.textContent = formatUsd(result.totalInterest);
      if (kpiInterestKhr) kpiInterestKhr.textContent = formatKhr(result.totalInterest);
      if (kpiTotal) kpiTotal.textContent = formatUsd(result.totalPayment);
      if (kpiTotalKhr) kpiTotalKhr.textContent = formatKhr(result.totalPayment);
      if (kpiRate) kpiRate.textContent = result.fcfg.rateLabel;
      if (kpiMethodTag) {
        kpiMethodTag.textContent =
          state.method === 'reducing' ? 'Reducing-Balance Schedule' : 'Flat Interest Schedule';
      }

      tbody.textContent = '';
      result.rows.forEach(function (row) {
        var tr = document.createElement('tr');
        tr.className = 'hover:bg-limestone/60';

        tr.appendChild(createCell(String(row.index).padStart(2, '0'), 'px-4 py-2.5 border-r border-gridline text-ink-muted'));
        tr.appendChild(createCell(row.periodLabel, 'px-4 py-2.5 border-r border-gridline text-ink font-medium'));
        tr.appendChild(createCell(formatUsd(row.principalPart), 'px-4 py-2.5 border-r border-gridline text-right text-ink'));
        tr.appendChild(createCell(formatUsd(row.interest), 'px-4 py-2.5 border-r border-gridline text-right text-ink-secondary'));
        tr.appendChild(createCell(formatUsd(row.payment), 'px-4 py-2.5 border-r border-gridline text-right text-ink font-medium'));
        tr.appendChild(createCell(formatKhr(row.payment), 'px-4 py-2.5 border-r border-gridline text-right text-ink-secondary'));
        tr.appendChild(createCell(formatUsd(row.balance), 'px-4 py-2.5 border-r border-gridline text-right text-ink'));
        tr.appendChild(createCell(formatKhr(row.balance), 'px-4 py-2.5 text-right text-ink-muted'));

        tbody.appendChild(tr);
      });

      tfoot.textContent = '';
      var footRow = document.createElement('tr');
      footRow.appendChild(createCell('SUM', 'px-4 py-3 border-r border-gridline text-ink'));
      footRow.appendChild(createCell(state.term + ' ' + result.fcfg.unitPlural, 'px-4 py-3 border-r border-gridline text-ink'));
      footRow.appendChild(createCell(formatUsd(result.totalPrincipal), 'px-4 py-3 border-r border-gridline text-right text-ink'));
      footRow.appendChild(createCell(formatUsd(result.totalInterest), 'px-4 py-3 border-r border-gridline text-right text-ink'));
      footRow.appendChild(createCell(formatUsd(result.totalPayment), 'px-4 py-3 border-r border-gridline text-right text-forest'));
      footRow.appendChild(createCell(formatKhr(result.totalPayment), 'px-4 py-3 border-r border-gridline text-right text-forest'));
      footRow.appendChild(createCell('$0.00', 'px-4 py-3 border-r border-gridline text-right text-ink-muted'));
      footRow.appendChild(createCell('0 \u17DB', 'px-4 py-3 text-right text-ink-muted'));
      tfoot.appendChild(footRow);
    }

    function syncPrincipal(rawVal) {
      var val = Math.round(clamp(rawVal, 500, 25000, 5000) / 100) * 100;
      state.principal = val;
      principalInput.value = String(val);
      if (principalRange) principalRange.value = String(val);
      render();
    }

    function syncTerm(rawVal) {
      var val = Math.round(clamp(rawVal, 3, 24, 12));
      state.term = val;
      termInput.value = String(val);
      if (termRange) termRange.value = String(val);
      render();
    }

    principalRange.addEventListener('input', function () {
      state.principal = Number(principalRange.value);
      principalInput.value = principalRange.value;
      render();
    });

    principalInput.addEventListener('change', function () {
      syncPrincipal(principalInput.value);
    });

    termRange.addEventListener('input', function () {
      state.term = Number(termRange.value);
      termInput.value = termRange.value;
      render();
    });

    termInput.addEventListener('change', function () {
      syncTerm(termInput.value);
    });

    if (rateSelect) {
      rateSelect.addEventListener('change', function () {
        state.monthlyRate = Number(rateSelect.value) || 0.015;
        render();
      });
    }

    freqButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.frequency = btn.getAttribute('data-frequency') || 'monthly';
        freqButtons.forEach(function (other) {
          var active = other === btn;
          other.setAttribute('aria-pressed', active ? 'true' : 'false');
          other.classList.toggle('bg-banknote', active);
          other.classList.toggle('text-ink-inverse', active);
          other.classList.toggle('font-medium', active);
          other.classList.toggle('bg-ledger', !active);
          other.classList.toggle('text-ink-secondary', !active);
        });
        render();
      });
    });

    methodButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.method = btn.getAttribute('data-method') || 'reducing';
        methodButtons.forEach(function (other) {
          var active = other === btn;
          other.setAttribute('aria-pressed', active ? 'true' : 'false');
          other.classList.toggle('bg-banknote', active);
          other.classList.toggle('text-ink-inverse', active);
          other.classList.toggle('font-medium', active);
          other.classList.toggle('bg-ledger', !active);
          other.classList.toggle('text-ink-secondary', !active);
        });
        render();
      });
    });

    render();
  }

  function initDrawerReconciliation() {
    var usdInputs = Array.prototype.slice.call(document.querySelectorAll('[data-denom-usd]'));
    var khrInputs = Array.prototype.slice.call(document.querySelectorAll('[data-denom-khr]'));
    var khqrInput = document.getElementById('drawer-khqr');
    var bankInput = document.getElementById('drawer-bank');

    var usdSubtotalEl = document.getElementById('drawer-usd-subtotal');
    var khrSubtotalEl = document.getElementById('drawer-khr-subtotal');
    var digitalSubtotalEl = document.getElementById('drawer-digital-subtotal');

    var sheetUsdCash = document.getElementById('sheet-usd-cash');
    var sheetKhrCash = document.getElementById('sheet-khr-cash');
    var sheetDigital = document.getElementById('sheet-digital');
    var sheetTotalCounted = document.getElementById('sheet-total-counted');

    var varianceBox = document.getElementById('drawer-variance-box');
    var varianceBadge = document.getElementById('drawer-variance-badge');
    var varianceUsd = document.getElementById('drawer-variance-usd');
    var varianceKhr = document.getElementById('drawer-variance-khr');
    var varianceAction = document.getElementById('drawer-variance-action');

    var btnBalanced = document.getElementById('drawer-preset-balanced');
    var btnShortage = document.getElementById('drawer-preset-shortage');
    var btnOverage = document.getElementById('drawer-preset-overage');

    if (!usdInputs.length || !varianceBox) {
      return;
    }

    function readCount(input) {
      var val = Number(input.value);
      if (Number.isNaN(val) || val < 0) {
        return 0;
      }
      return val;
    }

    function updateDrawer() {
      var usdCash = 0;
      usdInputs.forEach(function (inp) {
        var denom = Number(inp.getAttribute('data-denom-usd')) || 0;
        usdCash += readCount(inp) * denom;
      });
      usdCash = round2(usdCash);

      var khrCash = 0;
      khrInputs.forEach(function (inp) {
        var denom = Number(inp.getAttribute('data-denom-khr')) || 0;
        khrCash += readCount(inp) * denom;
      });
      khrCash = Math.round(khrCash);
      var khrAsUsd = round2(khrCash / KHR_RATE);

      var khqr = khqrInput ? round2(readCount(khqrInput)) : 0;
      var bank = bankInput ? round2(readCount(bankInput)) : 0;
      var digital = round2(khqr + bank);

      var totalCounted = round2(usdCash + khrAsUsd + digital);
      var varianceUsdVal = round2(totalCounted - EXPECTED_SHIFT_USD);
      var varianceKhrVal = Math.round(varianceUsdVal * KHR_RATE);

      if (usdSubtotalEl) usdSubtotalEl.textContent = formatUsd(usdCash);
      if (khrSubtotalEl) khrSubtotalEl.textContent = formatKhrExact(khrCash) + ' (' + formatUsd(khrAsUsd) + ')';
      if (digitalSubtotalEl) digitalSubtotalEl.textContent = formatUsd(digital);

      if (sheetUsdCash) sheetUsdCash.textContent = formatUsd(usdCash);
      if (sheetKhrCash) sheetKhrCash.textContent = formatUsd(khrAsUsd);
      if (sheetDigital) sheetDigital.textContent = formatUsd(digital);
      if (sheetTotalCounted) sheetTotalCounted.textContent = formatUsd(totalCounted);

      varianceUsd.textContent = formatUsdSigned(varianceUsdVal);
      varianceKhr.textContent = formatKhrSigned(varianceKhrVal);

      varianceBox.classList.remove(
        'border-forest',
        'bg-forest-tint',
        'border-risk',
        'bg-risk-tint',
        'border-brass',
        'bg-brass-tint'
      );
      varianceBadge.classList.remove('bg-forest', 'bg-risk', 'bg-brass', 'text-ink-inverse', 'text-ink');
      varianceUsd.classList.remove('text-forest', 'text-risk', 'text-ink');

      if (Math.abs(varianceUsdVal) <= 0.05) {
        varianceBox.classList.add('border-forest', 'bg-forest-tint');
        varianceBadge.classList.add('bg-forest', 'text-ink-inverse');
        varianceBadge.textContent = 'BALANCED';
        varianceUsd.classList.add('text-forest');
        varianceAction.textContent =
          'Drawer matches POS system ledger. Ready for supervisor sign-off and automated Telegram close report.';
      } else if (varianceUsdVal < 0) {
        varianceBox.classList.add('border-risk', 'bg-risk-tint');
        varianceBadge.classList.add('bg-risk', 'text-ink-inverse');
        varianceBadge.textContent = 'SHORTAGE';
        varianceUsd.classList.add('text-risk');
        varianceAction.textContent =
          'Cash shortage flagged. Shift close requires manager PIN override, reason code, and instant Telegram alert to owner.';
      } else {
        varianceBox.classList.add('border-brass', 'bg-brass-tint');
        varianceBadge.classList.add('bg-brass', 'text-ink');
        varianceBadge.textContent = 'OVERAGE';
        varianceUsd.classList.add('text-ink');
        varianceAction.textContent =
          'Drawer overage detected. Verify unmatched Bakong KHQR or unposted customer deposits before closing shift.';
      }
    }

    function applyPreset(preset) {
      var map = {
        'usd-100': 4,
        'usd-50': 4,
        'usd-20': 7,
        'usd-10': 5,
        'usd-5': 4,
        'usd-1': 10,
        'khr-50000': 10,
        'khr-20000': 15,
        'khr-10000': 15,
        'khr-5000': 10,
        'khr-1000': 12.5,
        'drawer-khqr': 320,
        'drawer-bank': 180,
      };

      if (preset === 'shortage') {
        map['usd-10'] = 4;
        map['usd-5'] = 3;
        map['usd-1'] = 12.5;
      } else if (preset === 'overage') {
        map['khr-20000'] = 16;
      }

      Object.keys(map).forEach(function (id) {
        var el = document.getElementById(id);
        if (el) {
          el.value = String(map[id]);
        }
      });

      updateDrawer();
    }

    document.querySelectorAll('.drawer-input').forEach(function (input) {
      input.addEventListener('input', updateDrawer);
      input.addEventListener('change', updateDrawer);
    });

    if (btnBalanced) {
      btnBalanced.addEventListener('click', function () {
        applyPreset('balanced');
      });
    }
    if (btnShortage) {
      btnShortage.addEventListener('click', function () {
        applyPreset('shortage');
      });
    }
    if (btnOverage) {
      btnOverage.addEventListener('click', function () {
        applyPreset('overage');
      });
    }

    updateDrawer();
  }

  function initConsultationForm() {
    var form = document.getElementById('consultation-form');
    var confirmation = document.getElementById('form-confirmation');
    var summaryList = document.getElementById('form-summary-list');
    var telegramPrefillLink = document.getElementById('telegram-prefill-link');
    var resetBtn = document.getElementById('form-reset-btn');

    if (!form || !confirmation || !summaryList) {
      return;
    }

    var fields = [
      {
        input: document.getElementById('field-business'),
        error: document.getElementById('error-business'),
        label: 'Business Name',
        message: 'Enter your company or shop name.',
      },
      {
        input: document.getElementById('field-branch'),
        error: document.getElementById('error-branch'),
        label: 'Business Type & Branch Count',
        message: 'Specify your business type and number of branches.',
      },
      {
        input: document.getElementById('field-pain'),
        error: document.getElementById('error-pain'),
        label: 'Primary Pain or Workflow',
        message: 'Describe the main workflow or reconciliation issue to review.',
      },
      {
        input: document.getElementById('field-contact'),
        error: document.getElementById('error-contact'),
        label: 'Telegram or Phone',
        message: 'Provide a Telegram handle or phone number for reply.',
      },
    ];

    function setFieldError(field, msg) {
      if (!field.input || !field.error) return;
      if (msg) {
        field.error.textContent = msg;
        field.error.hidden = false;
        field.input.setAttribute('aria-invalid', 'true');
        field.input.classList.add('border-risk');
        field.input.classList.remove('border-gridline');
      } else {
        field.error.textContent = '';
        field.error.hidden = true;
        field.input.removeAttribute('aria-invalid');
        field.input.classList.remove('border-risk');
        field.input.classList.add('border-gridline');
      }
    }

    fields.forEach(function (field) {
      if (!field.input) return;
      field.input.addEventListener('input', function () {
        if (field.input.value.trim().length > 0) {
          setFieldError(field, '');
        }
      });
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      var firstInvalid = null;
      fields.forEach(function (field) {
        var val = field.input ? field.input.value.trim() : '';
        if (!val) {
          setFieldError(field, field.message);
          if (!firstInvalid && field.input) {
            firstInvalid = field.input;
          }
        } else {
          setFieldError(field, '');
        }
      });

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      summaryList.textContent = '';
      var lines = ['BayonSolution Consultation Request:'];
      fields.forEach(function (field) {
        var val = field.input.value.trim();
        lines.push('- ' + field.label + ': ' + val);

        var row = document.createElement('div');
        row.className = 'p-3 sm:px-4 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1';

        var dt = document.createElement('dt');
        dt.className = 'text-ink-muted uppercase text-xs shrink-0';
        dt.textContent = field.label;

        var dd = document.createElement('dd');
        dd.className = 'text-ink sm:text-right break-words';
        dd.textContent = val;

        row.appendChild(dt);
        row.appendChild(dd);
        summaryList.appendChild(row);
      });

      if (telegramPrefillLink) {
        var base = TELEGRAM_URL.replace(/\/+$/, '');
        telegramPrefillLink.setAttribute('href', base + '?text=' + encodeURIComponent(lines.join('\n')));
      }

      form.hidden = true;
      confirmation.hidden = false;
      confirmation.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        confirmation.hidden = true;
        form.hidden = false;
        if (fields[0].input) {
          fields[0].input.focus();
        }
      });
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    hydrateConfigBindings();
    initMobileNav();
    initSimulatorTabs();
    initLoanSimulator();
    initDrawerReconciliation();
    initConsultationForm();
  });
})();
