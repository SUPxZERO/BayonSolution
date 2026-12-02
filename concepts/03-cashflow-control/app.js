(function () {
  'use strict';

  var cfg = window.BAYON_CONFIG || {};
  var KHR_RATE = Number(cfg.khrRate) > 0 ? Number(cfg.khrRate) : 4050;
  var TELEGRAM_URL = cfg.telegramUrl || 'https://t.me/BayonSolution';
  var TELEGRAM_HANDLE = cfg.telegramHandle || '@BayonSolution';
  var PHONE_DISPLAY = cfg.phoneDisplay || '+855 12 888 999';
  var PHONE_HREF = cfg.phoneHref || 'tel:+85512888999';
  var LOCATION = cfg.location || 'Toul Tom Poung, Chamkarmon, Phnom Penh, Cambodia';

  var prefersReducedMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function formatUsd(amount, decimals) {
    var digits = typeof decimals === 'number' ? decimals : 0;
    return '$' + Math.abs(Number(amount)).toLocaleString('en-US', {
      minimumFractionDigits: digits,
      maximumFractionDigits: digits,
    });
  }

  function formatSignedUsd(amount, sign, decimals) {
    return sign + formatUsd(amount, decimals);
  }

  function formatKhr(usdAmount) {
    var riel = Math.round(Math.abs(Number(usdAmount)) * KHR_RATE);
    return riel.toLocaleString('en-US') + ' \u17DB';
  }

  function formatSignedKhr(usdAmount, sign) {
    return sign + formatKhr(usdAmount);
  }

  function animateValue(el, fromVal, toVal, formatter, duration) {
    if (!el) return;
    if (el._rafId) {
      window.cancelAnimationFrame(el._rafId);
      el._rafId = null;
    }
    if (prefersReducedMotion || fromVal === toVal) {
      el.textContent = formatter(toVal);
      return;
    }
    var start = null;
    var ms = duration || 280;
    function step(ts) {
      if (start === null) start = ts;
      var progress = Math.min(1, (ts - start) / ms);
      var eased = 1 - Math.pow(1 - progress, 3);
      var current = fromVal + (toVal - fromVal) * eased;
      el.textContent = formatter(current);
      if (progress < 1) {
        el._rafId = window.requestAnimationFrame(step);
      } else {
        el._rafId = null;
        el.textContent = formatter(toVal);
      }
    }
    el._rafId = window.requestAnimationFrame(step);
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

  function initHeroExposureBoard() {
    var modeButtons = Array.prototype.slice.call(document.querySelectorAll('[data-hero-mode]'));
    var branchButtons = Array.prototype.slice.call(document.querySelectorAll('[data-hero-branches]'));

    var metricLabel = document.getElementById('hero-metric-label');
    var modePill = document.getElementById('hero-mode-pill');
    var closeBadge = document.getElementById('hero-close-badge');
    var metricUsd = document.getElementById('hero-metric-usd');
    var metricKhr = document.getElementById('hero-metric-khr');

    var voidsSub = document.getElementById('hero-row-voids-sub');
    var voidsUsd = document.getElementById('hero-row-voids-usd');
    var voidsKhr = document.getElementById('hero-row-voids-khr');

    var khqrSub = document.getElementById('hero-row-khqr-sub');
    var khqrUsd = document.getElementById('hero-row-khqr-usd');
    var khqrKhr = document.getElementById('hero-row-khqr-khr');

    var loansSub = document.getElementById('hero-row-loans-sub');
    var loansUsd = document.getElementById('hero-row-loans-usd');
    var loansKhr = document.getElementById('hero-row-loans-khr');

    var splitTitle = document.getElementById('hero-split-title');
    var barUsd = document.getElementById('hero-bar-usd');
    var barKhr = document.getElementById('hero-bar-khr');
    var barKhqr = document.getElementById('hero-bar-khqr');
    var legUsd = document.getElementById('hero-leg-usd');
    var legKhr = document.getElementById('hero-leg-khr');
    var legKhqr = document.getElementById('hero-leg-khqr');
    var boardFoot = document.getElementById('hero-board-foot');

    if (!modeButtons.length || !branchButtons.length || !metricUsd) return;

    var BRANCH_MODELS = {
      '1': {
        label: '1 Branch',
        voids: 210,
        khqr: 140,
        loans: 210,
        dailyVolume: 1850,
        split: { usd: 46, khr: 26, khqr: 28 },
      },
      '3': {
        label: '3 Branches',
        voids: 540,
        khqr: 380,
        loans: 560,
        dailyVolume: 5250,
        split: { usd: 44, khr: 24, khqr: 32 },
      },
      '6': {
        label: '6+ Branches',
        voids: 1140,
        khqr: 820,
        loans: 1220,
        dailyVolume: 11400,
        split: { usd: 41, khr: 22, khqr: 37 },
      },
    };

    var heroState = {
      mode: 'uncontrolled',
      branches: '3',
      prevTotal: 1480,
      prevVoids: 540,
      prevKhqr: 380,
      prevLoans: 560,
    };

    function applyTextTone(el, isControlled) {
      if (!el) return;
      el.classList.toggle('text-forest', isControlled);
      el.classList.toggle('text-alert', !isControlled);
    }

    function applyBadgeTone(el, isControlled) {
      if (!el) return;
      el.classList.toggle('border-forest-border', isControlled);
      el.classList.toggle('bg-forest-soft', isControlled);
      el.classList.toggle('text-forest', isControlled);
      el.classList.toggle('border-alert-border', !isControlled);
      el.classList.toggle('bg-alert-soft', !isControlled);
      el.classList.toggle('text-alert', !isControlled);
    }

    function renderHeroBoard(shouldAnimate) {
      var isControlled = heroState.mode === 'controlled';
      var model = BRANCH_MODELS[heroState.branches] || BRANCH_MODELS['3'];
      var total = model.voids + model.khqr + model.loans;
      var sign = isControlled ? '+' : '-';

      modeButtons.forEach(function (btn) {
        var btnMode = btn.getAttribute('data-hero-mode');
        var active = btnMode === heroState.mode;
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        btn.classList.remove('bg-alert', 'bg-forest', 'text-white', 'text-ink/75', 'hover:text-ink');
        if (active) {
          btn.classList.add(btnMode === 'controlled' ? 'bg-forest' : 'bg-alert', 'text-white');
        } else {
          btn.classList.add('text-ink/75', 'hover:text-ink');
        }
      });

      branchButtons.forEach(function (btn) {
        var active = btn.getAttribute('data-hero-branches') === heroState.branches;
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        btn.classList.toggle('bg-ink', active);
        btn.classList.toggle('text-canvas', active);
        btn.classList.toggle('text-ink/75', !active);
        btn.classList.toggle('hover:text-ink', !active);
      });

      if (metricLabel) {
        metricLabel.textContent = isControlled
          ? 'Monthly Cashflow Recovered (Bayon Control)'
          : 'Monthly Leakage Exposed (Excel + Chat)';
        applyTextTone(metricLabel, isControlled);
      }

      if (modePill) {
        modePill.textContent = isControlled
          ? 'PIN + Blind Close + Auto Alerts'
          : 'Unverified shift close';
        applyBadgeTone(modePill, isControlled);
      }

      if (closeBadge) {
        closeBadge.textContent = isControlled
          ? 'Close time: 38 min -> 9 sec (Active)'
          : 'Close time: 38 min -> 9 sec';
        applyBadgeTone(closeBadge, isControlled);
      }

      applyTextTone(metricUsd, isControlled);
      applyTextTone(voidsUsd, isControlled);
      applyTextTone(khqrUsd, isControlled);
      applyTextTone(loansUsd, isControlled);

      if (voidsSub) {
        voidsSub.textContent = isControlled
          ? 'Manager PIN + reason code + shift ID locked'
          : 'Silent item removals before shift handover';
      }
      if (khqrSub) {
        khqrSub.textContent = isControlled
          ? 'Auto-split USD, KHR (' + KHR_RATE.toLocaleString('en-US') + ' \u17DB), and Bakong KHQR'
          : 'Screenshots mixed with USD and Riel till counts';
      }
      if (loansSub) {
        loansSub.textContent = isControlled
          ? 'Automated Day -1, due date, and +3d Telegram alerts'
          : 'Late installments missed in manual spreadsheets';
      }

      var duration = shouldAnimate ? 280 : 0;
      animateValue(metricUsd, heroState.prevTotal, total, function (v) {
        return formatSignedUsd(Math.round(v), sign, 0) + ' / mo';
      }, duration);
      animateValue(metricKhr, heroState.prevTotal, total, function (v) {
        return formatSignedKhr(Math.round(v), sign);
      }, duration);

      animateValue(voidsUsd, heroState.prevVoids, model.voids, function (v) {
        return formatSignedUsd(Math.round(v), sign, 0) + ' / mo';
      }, duration);
      if (voidsKhr) voidsKhr.textContent = formatSignedKhr(model.voids, sign);

      animateValue(khqrUsd, heroState.prevKhqr, model.khqr, function (v) {
        return formatSignedUsd(Math.round(v), sign, 0) + ' / mo';
      }, duration);
      if (khqrKhr) khqrKhr.textContent = formatSignedKhr(model.khqr, sign);

      animateValue(loansUsd, heroState.prevLoans, model.loans, function (v) {
        return formatSignedUsd(Math.round(v), sign, 0) + ' / mo';
      }, duration);
      if (loansKhr) loansKhr.textContent = formatSignedKhr(model.loans, sign);

      heroState.prevTotal = total;
      heroState.prevVoids = model.voids;
      heroState.prevKhqr = model.khqr;
      heroState.prevLoans = model.loans;

      // Wise-style proportional tender split bar
      var usdDaily = Math.round((model.dailyVolume * model.split.usd) / 100);
      var khrDailyUsd = Math.round((model.dailyVolume * model.split.khr) / 100);
      var khqrDaily = Math.round((model.dailyVolume * model.split.khqr) / 100);

      if (splitTitle) splitTitle.textContent = 'Modeled Daily Tender Split · ' + model.label;
      if (barUsd) barUsd.style.width = model.split.usd + '%';
      if (barKhr) barKhr.style.width = model.split.khr + '%';
      if (barKhqr) barKhqr.style.width = model.split.khqr + '%';

      if (legUsd) legUsd.textContent = 'USD Cash ' + model.split.usd + '% (' + formatUsd(usdDaily, 0) + ')';
      if (legKhr) legKhr.textContent = 'KHR Drawer ' + model.split.khr + '% (' + formatKhr(khrDailyUsd) + ')';
      if (legKhqr) legKhqr.textContent = 'Bakong KHQR ' + model.split.khqr + '% (' + formatUsd(khqrDaily, 0) + ')';

      if (boardFoot) {
        boardFoot.textContent = isControlled
          ? 'Close time: 9 sec verified digest to owner Telegram'
          : 'Close time: 38 min manual -> 9 sec with Bayon';
      }
    }

    modeButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var nextMode = btn.getAttribute('data-hero-mode');
        if (nextMode && nextMode !== heroState.mode) {
          heroState.mode = nextMode;
          renderHeroBoard(true);
        }
      });
    });

    branchButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var nextBranches = btn.getAttribute('data-hero-branches');
        if (nextBranches && nextBranches !== heroState.branches) {
          heroState.branches = nextBranches;
          renderHeroBoard(true);
        }
      });
    });

    renderHeroBoard(false);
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
    var compareBtns = Array.prototype.slice.call(document.querySelectorAll('[data-sim-compare]'));
    var resetBtn = document.getElementById('sim-reset');

    var digestToggle = document.getElementById('sim-digest-toggle');
    var digestPanel = document.getElementById('sim-digest-panel');
    var useProfileBtn = document.getElementById('sim-use-profile');

    if (!txRange || !loansRange || !toggles.length) return;

    var DEFAULTS = {
      dailyTx: 140,
      loanAccounts: 85,
      preset: 'hybrid',
      rules: {
        pinVoid: false,
        loanAlerts: false,
        shiftLock: false,
        stockThreshold: false,
      },
    };

    var PRESET_LABELS = {
      retail: 'Retail Shop',
      pawn: 'Loan & Pawn',
      hybrid: 'Multi-Branch SME',
    };

    var state = {
      dailyTx: DEFAULTS.dailyTx,
      loanAccounts: DEFAULTS.loanAccounts,
      preset: DEFAULTS.preset,
      rules: Object.assign({}, DEFAULTS.rules),
      latestSummary: null,
    };

    function clamp(val, min, max) {
      return Math.min(max, Math.max(min, val));
    }

    function setBadgeTone(el, tone) {
      if (!el) return;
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

    function updatePresetButtons() {
      presets.forEach(function (btn) {
        var mode = btn.getAttribute('data-sim-preset');
        var isActive = Boolean(state.preset && mode === state.preset);
        btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
        btn.classList.toggle('bg-ink', isActive);
        btn.classList.toggle('text-canvas', isActive);
        btn.classList.toggle('border-ink', isActive);
        btn.classList.toggle('bg-card', !isActive);
        btn.classList.toggle('text-ink', !isActive);
        btn.classList.toggle('border-rule', !isActive);
        btn.classList.toggle('hover:bg-stone', !isActive);
      });
    }

    function updateCompareButtons(activeCount) {
      var mode = activeCount === 0 ? 'unprotected' : activeCount === 4 ? 'protected' : 'mixed';
      compareBtns.forEach(function (btn) {
        var btnMode = btn.getAttribute('data-sim-compare');
        var active = btnMode === mode;
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        btn.classList.remove('bg-alert', 'bg-forest', 'text-white', 'text-ink/80', 'hover:text-ink');
        if (active) {
          btn.classList.add(btnMode === 'protected' ? 'bg-forest' : 'bg-alert', 'text-white');
        } else {
          btn.classList.add('text-ink/80', 'hover:text-ink');
        }
      });
    }

    function updateSimulatorUI() {
      txRange.value = String(state.dailyTx);
      loansRange.value = String(state.loanAccounts);
      txValue.textContent = String(state.dailyTx);
      loansValue.textContent = String(state.loanAccounts);

      updatePresetButtons();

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

      var posExposureMo = Math.round(voidExposureMo + drawerExposureMo);
      var loanExposureRounded = Math.round(loanExposureMo);
      var stockExposureRounded = Math.round(stockExposureMo);
      var totalExposure = posExposureMo + loanExposureRounded + stockExposureRounded;

      var voidRecovered = state.rules.pinVoid ? voidExposureMo * 0.88 : 0;
      var drawerRecovered = state.rules.shiftLock ? drawerExposureMo * 0.92 : 0;
      var loanRecovered = state.rules.loanAlerts ? loanExposureMo * 0.85 : 0;
      var stockRecovered = state.rules.stockThreshold ? stockExposureMo * 0.80 : 0;

      var posDrawerRecovered = Math.round(voidRecovered + drawerRecovered);
      var loanRecoveredRounded = Math.round(loanRecovered);
      var stockRecoveredRounded = Math.round(stockRecovered);

      var maxPossibleRecovery = Math.round(
        voidExposureMo * 0.88 +
        drawerExposureMo * 0.92 +
        loanExposureMo * 0.85 +
        stockExposureMo * 0.80
      );

      var totalRecovered = posDrawerRecovered + loanRecoveredRounded + stockRecoveredRounded;
      var residualRisk = Math.max(0, Math.round(totalExposure - totalRecovered));

      var activeCount = Object.keys(state.rules).filter(function (k) {
        return state.rules[k];
      }).length;

      updateCompareButtons(activeCount);

      var isUnprotected = activeCount === 0;

      // Daily variance & net daily reconciled close
      var dailyUncheckedLoss =
        (state.rules.pinVoid ? 0 : voidExposureMo / 30) +
        (state.rules.shiftLock ? 0 : drawerExposureMo / 30);

      var netDailyCashflow = Math.max(0, grossPosDaily + loanCollectedDaily - dailyUncheckedLoss);

      // Update Monthly Recovery / Exposure Summary
      var summaryLabel = document.getElementById('sim-summary-label');
      var statusBadge = document.getElementById('sim-status-badge');
      var recoveredUsdEl = document.getElementById('sim-recovered-usd');
      var recoveredKhrEl = document.getElementById('sim-recovered-khr');
      var exposureRowEl = document.getElementById('sim-exposure-row');

      if (statusBadge) {
        statusBadge.textContent = activeCount + ' of 4 controls active';
        setBadgeTone(statusBadge, activeCount === 4 ? 'forest' : 'alert');
      }

      if (isUnprotected) {
        if (summaryLabel) {
          summaryLabel.textContent = 'Modeled Monthly Leakage Exposed (Unprotected)';
          summaryLabel.classList.remove('text-forest', 'text-muted');
          summaryLabel.classList.add('text-alert');
        }
        if (recoveredUsdEl) {
          recoveredUsdEl.textContent = '-' + formatUsd(totalExposure, 0);
          recoveredUsdEl.classList.remove('text-forest', 'text-muted');
          recoveredUsdEl.classList.add('text-alert');
        }
        if (recoveredKhrEl) {
          recoveredKhrEl.textContent = '-' + formatKhr(totalExposure);
        }
        if (exposureRowEl) {
          exposureRowEl.innerHTML =
            'Recoverable with all 4 Bayon controls: <span id="sim-residual-usd" class="text-forest font-medium">' +
            formatUsd(maxPossibleRecovery, 0) +
            '</span> (<span id="sim-residual-khr">' +
            formatKhr(maxPossibleRecovery) +
            '</span>)';
        }
      } else {
        if (summaryLabel) {
          summaryLabel.textContent = 'Modeled Monthly Leakage Recovered';
          summaryLabel.classList.remove('text-alert', 'text-muted');
          summaryLabel.classList.add('text-forest');
        }
        if (recoveredUsdEl) {
          recoveredUsdEl.textContent = '+' + formatUsd(totalRecovered, 0);
          recoveredUsdEl.classList.remove('text-alert', 'text-muted');
          recoveredUsdEl.classList.add('text-forest');
        }
        if (recoveredKhrEl) {
          recoveredKhrEl.textContent = formatKhr(totalRecovered);
        }
        if (exposureRowEl) {
          var toneClass = activeCount < 4 ? 'text-alert' : 'text-ink';
          exposureRowEl.innerHTML =
            'Remaining unguarded leakage risk: <span id="sim-residual-usd" class="' +
            toneClass +
            ' font-medium">' +
            formatUsd(residualRisk, 0) +
            '</span> (<span id="sim-residual-khr">' +
            formatKhr(residualRisk) +
            '</span>)';
        }
      }

      // Breakdown cards & Wise-style stacked bar
      var posEl = document.getElementById('sim-break-pos');
      var loanEl = document.getElementById('sim-break-loan');
      var stockEl = document.getElementById('sim-break-stock');

      var barPosVal = isUnprotected ? posExposureMo : posDrawerRecovered;
      var barLoanVal = isUnprotected ? loanExposureRounded : loanRecoveredRounded;
      var barStockVal = isUnprotected ? stockExposureRounded : stockRecoveredRounded;
      var barTotal = Math.max(1, barPosVal + barLoanVal + barStockVal);

      if (posEl) {
        posEl.textContent = (isUnprotected ? '-' : '+') + formatUsd(barPosVal, 0) + ' / mo';
        posEl.classList.toggle('text-alert', isUnprotected);
        posEl.classList.toggle('text-ink', !isUnprotected);
      }
      if (loanEl) {
        loanEl.textContent = (isUnprotected ? '-' : '+') + formatUsd(barLoanVal, 0) + ' / mo';
        loanEl.classList.toggle('text-alert', isUnprotected);
        loanEl.classList.toggle('text-ink', !isUnprotected);
      }
      if (stockEl) {
        stockEl.textContent = (isUnprotected ? '-' : '+') + formatUsd(barStockVal, 0) + ' / mo';
        stockEl.classList.toggle('text-alert', isUnprotected);
        stockEl.classList.toggle('text-ink', !isUnprotected);
      }

      var pctPos = Math.round((barPosVal / barTotal) * 100);
      var pctLoan = Math.round((barLoanVal / barTotal) * 100);
      var pctStock = Math.max(0, 100 - pctPos - pctLoan);

      var barPos = document.getElementById('sim-bar-pos');
      var barLoan = document.getElementById('sim-bar-loan');
      var barStock = document.getElementById('sim-bar-stock');
      var barTitle = document.getElementById('sim-bar-title');
      var barPctSummary = document.getElementById('sim-bar-pct-summary');
      var dotPos = document.getElementById('sim-dot-pos');
      var dotLoan = document.getElementById('sim-dot-loan');
      var dotStock = document.getElementById('sim-dot-stock');
      var legPos = document.getElementById('sim-leg-pos');
      var legLoan = document.getElementById('sim-leg-loan');
      var legStock = document.getElementById('sim-leg-stock');

      if (barPos) {
        barPos.style.width = pctPos + '%';
        barPos.classList.toggle('bg-alert', isUnprotected);
        barPos.classList.toggle('bg-forest', !isUnprotected);
      }
      if (barLoan) {
        barLoan.style.width = pctLoan + '%';
        barLoan.classList.toggle('bg-ink/75', isUnprotected);
        barLoan.classList.toggle('bg-citron', !isUnprotected);
      }
      if (barStock) {
        barStock.style.width = pctStock + '%';
        barStock.classList.toggle('bg-muted/60', isUnprotected);
        barStock.classList.toggle('bg-ink', !isUnprotected);
      }

      if (dotPos) {
        dotPos.classList.toggle('bg-alert', isUnprotected);
        dotPos.classList.toggle('bg-forest', !isUnprotected);
      }
      if (dotLoan) {
        dotLoan.classList.toggle('bg-ink/75', isUnprotected);
        dotLoan.classList.toggle('bg-citron', !isUnprotected);
        dotLoan.classList.toggle('border', !isUnprotected);
        dotLoan.classList.toggle('border-ink/25', !isUnprotected);
      }
      if (dotStock) {
        dotStock.classList.toggle('bg-muted/60', isUnprotected);
        dotStock.classList.toggle('bg-ink', !isUnprotected);
      }

      if (barTitle) {
        barTitle.textContent = isUnprotected
          ? 'Monthly Leakage Breakdown by Source'
          : 'Monthly Recovery Mix by Control Source';
      }
      if (barPctSummary) barPctSummary.textContent = pctPos + '% · ' + pctLoan + '% · ' + pctStock + '%';
      if (legPos) legPos.textContent = 'POS & Drawer ' + pctPos + '%';
      if (legLoan) legLoan.textContent = 'Overdue Loans ' + pctLoan + '%';
      if (legStock) legStock.textContent = 'Stock Shrinkage ' + pctStock + '%';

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
        overdueEl.classList.remove('text-alert', 'text-forest');
        overdueEl.classList.add('text-muted');
      } else if (state.rules.loanAlerts) {
        overdueEl.textContent = dueToday + ' due · Telegram sent';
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
        closePill.textContent = 'Reconciled · 9 sec';
        setBadgeTone(closePill, 'forest');
        netBox.classList.remove('border-alert-border', 'bg-alert-soft');
        netBox.classList.add('border-forest-border', 'bg-forest-soft');
        if (netTitle) {
          netTitle.classList.remove('text-alert');
          netTitle.classList.add('text-forest');
        }
        netSub.textContent = 'Ready for owner sign-off';
      } else if (activeCount >= 2) {
        closePill.textContent = 'Partial audit · 4 min';
        setBadgeTone(closePill, 'alert');
        netBox.classList.remove('border-forest-border', 'bg-forest-soft');
        netBox.classList.add('border-alert-border', 'bg-alert-soft');
        if (netTitle) {
          netTitle.classList.remove('text-forest');
          netTitle.classList.add('text-alert');
        }
        netSub.textContent = 'Enable remaining locks to eliminate manual review';
      } else {
        closePill.textContent = 'Variance Alert · 35 min';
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

      // Update Expandable 19:00 Telegram Digest Slip
      var profileName = PRESET_LABELS[state.preset] || 'Custom Operations';
      var digestTag = document.getElementById('digest-status-tag');
      var digestBranch = document.getElementById('digest-line-branch');
      var digestSales = document.getElementById('digest-line-sales');
      var digestRisk = document.getElementById('digest-line-risk');
      var digestNet = document.getElementById('digest-line-net');

      if (digestTag) {
        digestTag.textContent = activeCount === 4 ? 'VERIFIED CLOSE (9s)' : activeCount === 0 ? 'UNPROTECTED DRAFT' : 'PARTIAL AUDIT';
      }
      if (digestBranch) {
        digestBranch.textContent = 'Profile: ' + profileName + ' · ' + state.dailyTx + ' tx/day · ' + state.loanAccounts + ' loans';
      }
      if (digestSales) {
        digestSales.textContent =
          'Gross POS: ' + formatUsd(grossPosDaily, 2) +
          ' | KHQR: ' + formatUsd(khqrDaily, 2) +
          ' | Loans: ' + formatUsd(loanCollectedDaily, 2);
      }
      if (digestRisk) {
        digestRisk.textContent = isUnprotected
          ? 'Controls: 0/4 active · Monthly exposure: -' + formatUsd(totalExposure, 0) + ' (-' + formatKhr(totalExposure) + ')'
          : 'Controls: ' + activeCount + '/4 active · Monthly recovered: +' + formatUsd(totalRecovered, 0) + ' (' + formatKhr(totalRecovered) + ')';
      }
      if (digestNet) {
        digestNet.textContent = 'Net Close: ' + formatUsd(netDailyCashflow, 2) + ' (' + formatKhr(netDailyCashflow) + ')';
      }

      state.latestSummary = {
        profileName: profileName,
        dailyTx: state.dailyTx,
        loanAccounts: state.loanAccounts,
        activeCount: activeCount,
        totalExposure: totalExposure,
        totalRecovered: totalRecovered,
        maxPossibleRecovery: maxPossibleRecovery,
      };
    }

    txRange.addEventListener('input', function () {
      state.dailyTx = clamp(parseInt(txRange.value, 10) || 20, 20, 600);
      state.preset = null;
      updateSimulatorUI();
    });
    txDec.addEventListener('click', function () {
      state.dailyTx = clamp(state.dailyTx - 10, 20, 600);
      state.preset = null;
      updateSimulatorUI();
    });
    txInc.addEventListener('click', function () {
      state.dailyTx = clamp(state.dailyTx + 10, 20, 600);
      state.preset = null;
      updateSimulatorUI();
    });

    loansRange.addEventListener('input', function () {
      state.loanAccounts = clamp(parseInt(loansRange.value, 10) || 0, 0, 500);
      state.preset = null;
      updateSimulatorUI();
    });
    loansDec.addEventListener('click', function () {
      state.loanAccounts = clamp(state.loanAccounts - 10, 0, 500);
      state.preset = null;
      updateSimulatorUI();
    });
    loansInc.addEventListener('click', function () {
      state.loanAccounts = clamp(state.loanAccounts + 10, 0, 500);
      state.preset = null;
      updateSimulatorUI();
    });

    toggles.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var key = btn.getAttribute('data-sim-toggle');
        state.rules[key] = !state.rules[key];
        updateSimulatorUI();
      });
    });

    compareBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var mode = btn.getAttribute('data-sim-compare');
        var nextVal = mode === 'protected';
        Object.keys(state.rules).forEach(function (k) {
          state.rules[k] = nextVal;
        });
        updateSimulatorUI();
      });
    });

    presets.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var mode = btn.getAttribute('data-sim-preset');
        state.preset = mode;
        if (mode === 'retail') {
          state.dailyTx = 220;
          state.loanAccounts = 0;
        } else if (mode === 'pawn') {
          state.dailyTx = 45;
          state.loanAccounts = 210;
        } else {
          state.dailyTx = 140;
          state.loanAccounts = 85;
        }
        updateSimulatorUI();
      });
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        state.dailyTx = DEFAULTS.dailyTx;
        state.loanAccounts = DEFAULTS.loanAccounts;
        state.preset = DEFAULTS.preset;
        state.rules = Object.assign({}, DEFAULTS.rules);
        updateSimulatorUI();
      });
    }

    if (digestToggle && digestPanel) {
      digestToggle.addEventListener('click', function () {
        var isExpanded = digestToggle.getAttribute('aria-expanded') === 'true';
        var next = !isExpanded;
        digestToggle.setAttribute('aria-expanded', next ? 'true' : 'false');
        digestPanel.classList.toggle('hidden', !next);
      });
    }

    if (useProfileBtn) {
      useProfileBtn.addEventListener('click', function () {
        var s = state.latestSummary;
        if (!s) return;
        var fieldType = document.getElementById('field-type');
        var fieldPain = document.getElementById('field-pain');
        var fieldBusiness = document.getElementById('field-business');
        var contactSec = document.getElementById('contact');

        if (fieldType && !fieldType.value.trim()) {
          fieldType.value = s.profileName + ' (' + s.dailyTx + ' tx/day, ' + s.loanAccounts + ' active loans)';
        }
        if (fieldPain) {
          var modeNote =
            s.activeCount === 0
              ? 'Currently unprotected (' + formatUsd(s.totalExposure, 0) + '/mo modeled leak exposure; targeting ' + formatUsd(s.maxPossibleRecovery, 0) + '/mo recovery)'
              : 'Testing ' + s.activeCount + '/4 Bayon controls (' + formatUsd(s.totalRecovered, 0) + '/mo modeled recovery)';
          fieldPain.value =
            'Simulator profile: ' +
            s.dailyTx + ' daily tx, ' +
            s.loanAccounts + ' loan accounts. ' +
            modeNote +
            '. Need void PIN locks, KHQR/KHR (' + KHR_RATE.toLocaleString('en-US') + ' \u17DB) closeout, and 19:00 Telegram digest.';
          fieldPain.dispatchEvent(new Event('input', { bubbles: true }));
        }

        if (contactSec) {
          contactSec.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        }
        window.setTimeout(function () {
          if (fieldBusiness && !fieldBusiness.value.trim()) {
            fieldBusiness.focus();
          } else if (fieldPain) {
            fieldPain.focus();
          }
        }, prefersReducedMotion ? 0 : 250);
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
    initHeroExposureBoard();
    initSimulator();
    initConsultationForm();
  });
})();
