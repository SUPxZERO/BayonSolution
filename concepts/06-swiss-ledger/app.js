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

  function copyToClipboard(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      return navigator.clipboard.writeText(text).catch(function () {
        fallbackCopy(text);
      });
    }
    fallbackCopy(text);
    return Promise.resolve();
  }

  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
    } catch (_err) {
      // Clipboard fallback ignored if blocked
    }
    document.body.removeChild(ta);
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

  function initTickerCalculator() {
    var input = document.getElementById('ticker-usd-input');
    var presetBtns = Array.prototype.slice.call(document.querySelectorAll('.ticker-preset-btn'));
    var khrOut = document.getElementById('ticker-khr-out');
    var ltvOut = document.getElementById('ticker-ltv-out');
    var roundedOut = document.getElementById('ticker-rounded-out');

    if (!input || !khrOut || !ltvOut || !roundedOut) {
      return;
    }

    function updateReadout(rawAmount) {
      var usd = Number(rawAmount);
      if (Number.isNaN(usd) || usd < 0) {
        usd = 0;
      }
      var khrExact = usd * KHR_RATE;
      var khrRounded100 = Math.round(khrExact / 100) * 100;
      var ltvUsd = round2(usd * 0.7);
      var ltvKhr = Math.round((ltvUsd * KHR_RATE) / 100) * 100;

      khrOut.textContent = formatKhrExact(khrExact);
      ltvOut.textContent = formatUsd(ltvUsd) + ' / ' + formatKhrExact(ltvKhr);
      roundedOut.textContent = formatKhrExact(khrRounded100);

      presetBtns.forEach(function (btn) {
        var presetVal = Number(btn.getAttribute('data-ticker-usd'));
        var active = Math.abs(presetVal - usd) < 0.01;
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        btn.classList.toggle('bg-forest', active);
        btn.classList.toggle('text-ink-inverse', active);
        btn.classList.toggle('font-medium', active);
        btn.classList.toggle('bg-[#142D22]', !active);
        btn.classList.toggle('text-ink-inverse-muted', !active);
      });
    }

    presetBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var presetVal = Number(btn.getAttribute('data-ticker-usd')) || 2500;
        input.value = String(presetVal);
        updateReadout(presetVal);
      });
    });

    input.addEventListener('input', function () {
      updateReadout(input.value);
    });

    input.addEventListener('change', function () {
      var val = Math.max(0, Number(input.value) || 0);
      input.value = String(val);
      updateReadout(val);
    });

    updateReadout(input.value || 2500);
  }

  function initHeroSlaSeal() {
    var tabs = Array.prototype.slice.call(document.querySelectorAll('.sla-tab[role="tab"]'));
    var panel = document.getElementById('sla-stamp-panel');
    var stampIdEl = document.getElementById('sla-stamp-id');
    var stampToleranceEl = document.getElementById('sla-stamp-tolerance');
    var stampRpoEl = document.getElementById('sla-stamp-rpo');
    var panelTitleEl = document.getElementById('sla-panel-title');
    var panelDescEl = document.getElementById('sla-panel-desc');
    var panelMetricEl = document.getElementById('sla-panel-metric');
    var panelControlEl = document.getElementById('sla-panel-control');
    var printSpecBtn = document.getElementById('hero-print-spec');

    var specs = {
      '01': {
        stampId: 'STAMP // 01 LOAN MATH',
        tolerance: '0.01 USD / 100 \u17DB Parity',
        rpo: '\u00B1$0.05 close \u00B7 RPO 15m local',
        title: 'Dual-Currency Amortization Lock',
        desc: 'Exact flat or reducing-balance schedules compute principal, interest, and 100 \u17DB rounding residuals on the final period with zero unposted cents.',
        metric: '\u00B1$0.05 close tolerance',
        control: 'Immutable Journal Entry',
      },
      '02': {
        stampId: 'STAMP // 02 BLIND CLOSE',
        tolerance: '\u00B1$0.05 Close Tolerance',
        rpo: 'PIN override \u00B7 Telegram alert',
        title: 'Blind Shift Cash-Drawer Audit',
        desc: 'Expected drawer balances remain masked until cashiers count physical USD, KHR notes, and KHQR references, surfacing variances immediately.',
        metric: '\u00B1$0.05 / 200 \u17DB threshold',
        control: 'Supervisor PIN + Reason Code',
      },
      '03': {
        stampId: 'STAMP // 03 OFFLINE QUEUE',
        tolerance: '0s Checkout Pause',
        rpo: 'FIFO local WAL queue',
        title: 'Offline Counter Continuity',
        desc: 'Counters continue scanning barcodes and printing Khmer/English dual-currency receipts when shop Wi-Fi drops, syncing chronologically on reconnect.',
        metric: '0 dropped receipts on outage',
        control: 'Encrypted Local IndexedDB',
      },
      '04': {
        stampId: 'STAMP // 04 DUAL BACKUP',
        tolerance: 'RPO 15m Local Snapshot',
        rpo: 'AES-256 NAS + off-site cloud',
        title: 'Dual-Site Encrypted Recovery',
        desc: 'Automated encrypted ledger snapshots replicate to local branch NAS hardware every 15 minutes plus daily off-site cloud storage.',
        metric: 'RPO 15m local \u00B7 RTO < 30m',
        control: 'Chamkarmon Engineer SLA',
      },
    };

    if (tabs.length && panel) {
      function selectSlaTab(nextTab, moveFocus) {
        var key = nextTab.getAttribute('data-sla-key') || '01';
        var data = specs[key] || specs['01'];

        tabs.forEach(function (tab) {
          var active = tab === nextTab;
          tab.setAttribute('aria-selected', active ? 'true' : 'false');
          tab.setAttribute('tabindex', active ? '0' : '-1');
          tab.classList.toggle('bg-ledger', active);
          tab.classList.toggle('text-ink', active);
          tab.classList.toggle('font-medium', active);
          tab.classList.toggle('bg-header', !active);
          tab.classList.toggle('text-ink-secondary', !active);
        });

        panel.setAttribute('aria-labelledby', nextTab.id);
        if (stampIdEl) stampIdEl.textContent = data.stampId;
        if (stampToleranceEl) stampToleranceEl.textContent = data.tolerance;
        if (stampRpoEl) stampRpoEl.textContent = data.rpo;
        if (panelTitleEl) panelTitleEl.textContent = data.title;
        if (panelDescEl) panelDescEl.textContent = data.desc;
        if (panelMetricEl) panelMetricEl.textContent = data.metric;
        if (panelControlEl) panelControlEl.textContent = data.control;

        if (moveFocus) {
          nextTab.focus();
        }
      }

      tabs.forEach(function (tab, index) {
        tab.addEventListener('click', function () {
          selectSlaTab(tab, false);
        });

        tab.addEventListener('keydown', function (event) {
          var nextIdx = null;
          if (event.key === 'ArrowRight') nextIdx = (index + 1) % tabs.length;
          else if (event.key === 'ArrowLeft') nextIdx = (index - 1 + tabs.length) % tabs.length;
          else if (event.key === 'Home') nextIdx = 0;
          else if (event.key === 'End') nextIdx = tabs.length - 1;

          if (nextIdx !== null) {
            event.preventDefault();
            selectSlaTab(tabs[nextIdx], true);
          }
        });
      });
    }

    if (printSpecBtn) {
      printSpecBtn.addEventListener('click', function () {
        window.print();
      });
    }
  }

  function initSolutionsMatrix() {
    var filterBtns = Array.prototype.slice.call(document.querySelectorAll('.sector-filter-btn'));
    var rows = Array.prototype.slice.call(document.querySelectorAll('.solution-row'));
    var countEl = document.getElementById('solutions-filter-count');
    var ruleToggles = Array.prototype.slice.call(document.querySelectorAll('.rule-toggle-btn'));

    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var targetSector = btn.getAttribute('data-sector-filter') || 'all';
        var visibleCount = 0;

        filterBtns.forEach(function (other) {
          var active = other === btn;
          other.setAttribute('aria-pressed', active ? 'true' : 'false');
          other.classList.toggle('bg-banknote', active);
          other.classList.toggle('text-ink-inverse', active);
          other.classList.toggle('font-medium', active);
          other.classList.toggle('bg-ledger', !active);
          other.classList.toggle('text-ink-secondary', !active);
        });

        rows.forEach(function (row) {
          var sectors = (row.getAttribute('data-sectors') || 'all').split(/\s+/);
          var show = targetSector === 'all' || sectors.indexOf(targetSector) !== -1;
          row.hidden = !show;
          if (show) {
            visibleCount += 1;
          }
        });

        if (countEl) {
          countEl.textContent = 'Showing ' + visibleCount + ' of ' + rows.length + ' modules';
        }
      });
    });

    ruleToggles.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var targetId = btn.getAttribute('data-rule-toggle');
        var drawer = targetId ? document.getElementById(targetId) : null;
        if (!drawer) return;

        var willOpen = drawer.hidden;
        drawer.hidden = !willOpen;
        btn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
        btn.classList.toggle('bg-header', willOpen);
        btn.classList.toggle('bg-limestone', !willOpen);
        var chevron = btn.querySelector('.rule-chevron');
        if (chevron) {
          chevron.textContent = willOpen ? '\u2212' : '+';
        }
      });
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

  var activeLoanScheduleExport = '';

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
    var presetButtons = Array.prototype.slice.call(document.querySelectorAll('.loan-preset-btn'));
    var presetNote = document.getElementById('loan-preset-note');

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

    var PRESETS = {
      gold: {
        principal: 1850,
        term: 6,
        frequency: 'monthly',
        method: 'reducing',
        monthlyRate: 0.015,
        label: 'Active Preset: 18K Gold Pawn \u00B7 6 Monthly Periods (70% LTV Cap)',
      },
      moto: {
        principal: 1200,
        term: 12,
        frequency: 'weekly',
        method: 'flat',
        monthlyRate: 0.020,
        label: 'Active Preset: Moto Collateral \u00B7 12 Weekly Periods (Flat)',
      },
      wholesale: {
        principal: 5000,
        term: 12,
        frequency: 'monthly',
        method: 'reducing',
        monthlyRate: 0.015,
        label: 'Active Preset: Wholesale Bridge \u00B7 12 Monthly Periods',
      },
    };

    var state = {
      principal: 5000,
      term: 12,
      frequency: 'monthly',
      method: 'reducing',
      monthlyRate: 0.015,
      activePreset: 'wholesale',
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

    function updateGroupButtons() {
      freqButtons.forEach(function (btn) {
        var active = btn.getAttribute('data-frequency') === state.frequency;
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        btn.classList.toggle('bg-banknote', active);
        btn.classList.toggle('text-ink-inverse', active);
        btn.classList.toggle('font-medium', active);
        btn.classList.toggle('bg-ledger', !active);
        btn.classList.toggle('text-ink-secondary', !active);
      });

      methodButtons.forEach(function (btn) {
        var active = btn.getAttribute('data-method') === state.method;
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        btn.classList.toggle('bg-banknote', active);
        btn.classList.toggle('text-ink-inverse', active);
        btn.classList.toggle('font-medium', active);
        btn.classList.toggle('bg-ledger', !active);
        btn.classList.toggle('text-ink-secondary', !active);
      });

      presetButtons.forEach(function (btn) {
        var active = btn.getAttribute('data-loan-preset') === state.activePreset;
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        btn.classList.toggle('bg-banknote', active);
        btn.classList.toggle('text-ink-inverse', active);
        btn.classList.toggle('font-medium', active);
        btn.classList.toggle('bg-ledger', !active);
        btn.classList.toggle('text-ink', !active);
      });

      if (presetNote) {
        if (state.activePreset && PRESETS[state.activePreset]) {
          presetNote.textContent = PRESETS[state.activePreset].label;
        } else {
          presetNote.textContent = 'Custom Schedule: ' + formatUsd(state.principal) + ' \u00B7 ' + state.term + ' ' + state.frequency;
        }
      }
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
      updateGroupButtons();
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
      var tsvLines = [
        'BayonSolution Loan Amortization Schedule (1 USD = ' + KHR_RATE + ' KHR)',
        'Principal: ' + formatUsd(state.principal) + '\tMethod: ' + state.method + '\tRate: ' + result.fcfg.rateLabel,
        ['#', 'Period', 'Principal (USD)', 'Interest (USD)', 'Installment (USD)', 'Installment (KHR)', 'Balance (USD)', 'Balance (KHR)'].join('\t'),
      ];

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

        tsvLines.push(
          [
            String(row.index).padStart(2, '0'),
            row.periodLabel,
            formatUsd(row.principalPart),
            formatUsd(row.interest),
            formatUsd(row.payment),
            formatKhr(row.payment),
            formatUsd(row.balance),
            formatKhr(row.balance),
          ].join('\t')
        );
      });

      tsvLines.push(
        [
          'SUM',
          state.term + ' ' + result.fcfg.unitPlural,
          formatUsd(result.totalPrincipal),
          formatUsd(result.totalInterest),
          formatUsd(result.totalPayment),
          formatKhr(result.totalPayment),
          '$0.00',
          '0 \u17DB',
        ].join('\t')
      );
      activeLoanScheduleExport = tsvLines.join('\n');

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
      var val = Math.round(clamp(rawVal, 500, 25000, 5000) / 50) * 50;
      state.principal = val;
      state.activePreset = '';
      principalInput.value = String(val);
      if (principalRange) principalRange.value = String(val);
      render();
    }

    function syncTerm(rawVal) {
      var val = Math.round(clamp(rawVal, 3, 24, 12));
      state.term = val;
      state.activePreset = '';
      termInput.value = String(val);
      if (termRange) termRange.value = String(val);
      render();
    }

    principalRange.addEventListener('input', function () {
      state.principal = Number(principalRange.value);
      state.activePreset = '';
      principalInput.value = principalRange.value;
      render();
    });

    principalInput.addEventListener('change', function () {
      syncPrincipal(principalInput.value);
    });

    termRange.addEventListener('input', function () {
      state.term = Number(termRange.value);
      state.activePreset = '';
      termInput.value = termRange.value;
      render();
    });

    termInput.addEventListener('change', function () {
      syncTerm(termInput.value);
    });

    if (rateSelect) {
      rateSelect.addEventListener('change', function () {
        state.monthlyRate = Number(rateSelect.value) || 0.015;
        state.activePreset = '';
        render();
      });
    }

    freqButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.frequency = btn.getAttribute('data-frequency') || 'monthly';
        state.activePreset = '';
        render();
      });
    });

    methodButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.method = btn.getAttribute('data-method') || 'reducing';
        state.activePreset = '';
        render();
      });
    });

    presetButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var key = btn.getAttribute('data-loan-preset');
        var preset = key ? PRESETS[key] : null;
        if (!preset) return;

        state.principal = preset.principal;
        state.term = preset.term;
        state.frequency = preset.frequency;
        state.method = preset.method;
        state.monthlyRate = preset.monthlyRate;
        state.activePreset = key;

        principalInput.value = String(preset.principal);
        if (principalRange) principalRange.value = String(preset.principal);
        termInput.value = String(preset.term);
        if (termRange) termRange.value = String(preset.term);
        if (rateSelect) rateSelect.value = preset.monthlyRate.toFixed(3);

        render();
      });
    });

    render();
  }

  var activeDrawerExport = '';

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

      var statusLabel = 'BALANCED';
      if (Math.abs(varianceUsdVal) <= 0.05) {
        varianceBox.classList.add('border-forest', 'bg-forest-tint');
        varianceBadge.classList.add('bg-forest', 'text-ink-inverse');
        varianceBadge.textContent = 'BALANCED';
        varianceUsd.classList.add('text-forest');
        varianceAction.textContent =
          'Drawer matches POS system ledger. Ready for supervisor sign-off and automated Telegram close report.';
      } else if (varianceUsdVal < 0) {
        statusLabel = 'SHORTAGE';
        varianceBox.classList.add('border-risk', 'bg-risk-tint');
        varianceBadge.classList.add('bg-risk', 'text-ink-inverse');
        varianceBadge.textContent = 'SHORTAGE';
        varianceUsd.classList.add('text-risk');
        varianceAction.textContent =
          'Cash shortage flagged. Shift close requires manager PIN override, reason code, and instant Telegram alert to owner.';
      } else {
        statusLabel = 'OVERAGE';
        varianceBox.classList.add('border-brass', 'bg-brass-tint');
        varianceBadge.classList.add('bg-brass', 'text-ink');
        varianceBadge.textContent = 'OVERAGE';
        varianceUsd.classList.add('text-ink');
        varianceAction.textContent =
          'Drawer overage detected. Verify unmatched Bakong KHQR or unposted customer deposits before closing shift.';
      }

      activeDrawerExport = [
        'BayonSolution Shift Cash-Drawer Balance Sheet (SHIFT-2026-PM-04)',
        'Expected System Total:\t$1,570.00',
        'Counted USD Cash:\t' + formatUsd(usdCash),
        'Counted KHR Cash:\t' + formatKhrExact(khrCash) + ' (' + formatUsd(khrAsUsd) + ')',
        'Matched KHQR & Bank:\t' + formatUsd(digital),
        'Total Counted Drawer:\t' + formatUsd(totalCounted),
        'Live Variance (' + statusLabel + '):\t' + formatUsdSigned(varianceUsdVal) + ' (' + formatKhrSigned(varianceKhrVal) + ')',
      ].join('\n');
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

  function initSimulatorExport() {
    var copyBtn = document.getElementById('sim-copy-btn');
    var printCopyBtn = document.getElementById('sim-print-copy-btn');
    var statusEl = document.getElementById('sim-export-status');
    var loanTab = document.getElementById('tab-loan');
    var timer = null;

    function getActivePayload() {
      var isLoan = loanTab && loanTab.getAttribute('aria-selected') === 'true';
      return isLoan ? activeLoanScheduleExport : activeDrawerExport;
    }

    function showStatus(message) {
      if (!statusEl) return;
      statusEl.textContent = message;
      if (timer) {
        window.clearTimeout(timer);
      }
      timer = window.setTimeout(function () {
        statusEl.textContent = '';
      }, 3000);
    }

    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        var payload = getActivePayload();
        copyToClipboard(payload).then(function () {
          showStatus('Copied TSV to clipboard');
        });
      });
    }

    if (printCopyBtn) {
      printCopyBtn.addEventListener('click', function () {
        var payload = getActivePayload();
        copyToClipboard(payload).then(function () {
          showStatus('Copied ledger · Opening A4 Print');
          window.print();
        });
      });
    }
  }

  function initProcessGates() {
    var cards = Array.prototype.slice.call(document.querySelectorAll('.milestone-card'));
    var totalEl = document.getElementById('process-gate-total');

    if (!cards.length) {
      return;
    }

    function refreshGates() {
      var totalChecked = 0;
      var totalGates = 0;

      cards.forEach(function (card) {
        var checks = Array.prototype.slice.call(card.querySelectorAll('.gate-check'));
        var badge = card.querySelector('.milestone-status-badge');
        var checkedCount = checks.filter(function (c) {
          return c.checked;
        }).length;

        totalChecked += checkedCount;
        totalGates += checks.length;

        if (badge) {
          var allSigned = checks.length > 0 && checkedCount === checks.length;
          badge.textContent = allSigned ? checkedCount + ' / ' + checks.length + ' GATE SIGNED' : checkedCount + ' / ' + checks.length + ' GATES';
          badge.classList.toggle('bg-forest', allSigned);
          badge.classList.toggle('text-ink-inverse', allSigned);
          badge.classList.toggle('border-forest', allSigned);
          badge.classList.toggle('bg-header', !allSigned);
          badge.classList.toggle('text-ink-secondary', !allSigned);
          badge.classList.toggle('border-gridline', !allSigned);
        }
      });

      if (totalEl) {
        totalEl.textContent = totalChecked + ' / ' + totalGates + ' Verified';
      }
    }

    cards.forEach(function (card) {
      card.querySelectorAll('.gate-check').forEach(function (chk) {
        chk.addEventListener('change', refreshGates);
      });
    });

    refreshGates();
  }

  function initSlaVerification() {
    var buttons = Array.prototype.slice.call(document.querySelectorAll('.sla-verify-btn'));

    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var targetId = btn.getAttribute('data-sla-verify');
        var detail = targetId ? document.getElementById(targetId) : null;
        if (!detail) return;

        var willOpen = detail.hidden;
        detail.hidden = !willOpen;
        btn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
        btn.textContent = willOpen ? 'SLA Verified \u2713' : 'Verify SLA Target';
        btn.classList.toggle('bg-forest', willOpen);
        btn.classList.toggle('text-ink-inverse', willOpen);
        btn.classList.toggle('bg-limestone', !willOpen);
        btn.classList.toggle('text-ink', !willOpen);
      });
    });
  }

  function generateDossierId(businessName) {
    var hash = 0;
    for (var i = 0; i < businessName.length; i += 1) {
      hash = (hash * 31 + businessName.charCodeAt(i)) % 900;
    }
    var seq = 100 + ((hash + (Date.now() % 900)) % 900);
    return 'BS-PHN-2026-' + String(seq).padStart(3, '0');
  }

  function initConsultationForm() {
    var form = document.getElementById('consultation-form');
    var confirmation = document.getElementById('form-confirmation');
    var summaryList = document.getElementById('form-summary-list');
    var telegramPrefillLink = document.getElementById('telegram-prefill-link');
    var resetBtn = document.getElementById('form-reset-btn');
    var printBriefBtn = document.getElementById('print-brief-btn');
    var dossierRefEl = document.getElementById('dossier-ref-id');
    var dossierInlineEl = document.getElementById('dossier-ref-inline');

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

      var businessVal = fields[0].input.value.trim();
      var dossierRef = generateDossierId(businessVal);

      if (dossierRefEl) dossierRefEl.textContent = dossierRef;
      if (dossierInlineEl) dossierInlineEl.textContent = dossierRef;

      summaryList.textContent = '';
      var lines = ['BayonSolution Consultation Brief [' + dossierRef + ']:'];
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

    if (printBriefBtn) {
      printBriefBtn.addEventListener('click', function () {
        window.print();
      });
    }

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
    initTickerCalculator();
    initHeroSlaSeal();
    initSolutionsMatrix();
    initSimulatorTabs();
    initLoanSimulator();
    initDrawerReconciliation();
    initSimulatorExport();
    initProcessGates();
    initSlaVerification();
    initConsultationForm();
  });
})();
