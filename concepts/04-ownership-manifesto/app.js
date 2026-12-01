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

  // ---------------------------------------------------------------------------
  // 1. Hydrate Contact Links from window.BAYON_CONFIG
  // ---------------------------------------------------------------------------
  function hydrateConfigLinks() {
    var telegramLinks = document.querySelectorAll('[data-bayon-telegram]');
    telegramLinks.forEach(function (el) {
      el.setAttribute('href', config.telegramUrl);
      if (el.hasAttribute('data-bayon-telegram-text')) {
        el.textContent = config.telegramHandle;
      }
    });

    var phoneLinks = document.querySelectorAll('[data-bayon-phone]');
    phoneLinks.forEach(function (el) {
      el.setAttribute('href', config.phoneHref);
      if (el.hasAttribute('data-bayon-phone-text')) {
        el.textContent = config.phoneDisplay;
      }
    });

    var locationEls = document.querySelectorAll('[data-bayon-location]');
    locationEls.forEach(function (el) {
      el.textContent = config.location;
    });

    var rateEls = document.querySelectorAll('[data-bayon-rate]');
    rateEls.forEach(function (el) {
      el.textContent = KHR_RATE.toLocaleString('en-US') + ' \u17DB';
    });
  }

  // ---------------------------------------------------------------------------
  // 2. Accessible Mobile Navigation Drawer
  // ---------------------------------------------------------------------------
  function initMobileNav() {
    var toggleBtn = document.getElementById('mobile-menu-toggle');
    var mobileMenu = document.getElementById('mobile-menu-drawer');
    if (!toggleBtn || !mobileMenu) {
      return;
    }

    var iconOpen = document.getElementById('menu-icon-open');
    var iconClose = document.getElementById('menu-icon-close');
    var labelEl = document.getElementById('menu-toggle-label');

    function setOpen(open) {
      toggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open) {
        mobileMenu.classList.remove('hidden');
        if (iconOpen) iconOpen.classList.add('hidden');
        if (iconClose) iconClose.classList.remove('hidden');
        if (labelEl) labelEl.textContent = 'Close';
      } else {
        mobileMenu.classList.add('hidden');
        if (iconOpen) iconOpen.classList.remove('hidden');
        if (iconClose) iconClose.classList.add('hidden');
        if (labelEl) labelEl.textContent = 'Menu';
      }
    }

    toggleBtn.addEventListener('click', function () {
      var isOpen = toggleBtn.getAttribute('aria-expanded') === 'true';
      setOpen(!isOpen);
    });

    mobileMenu.querySelectorAll('a').forEach(function (link) {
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
  }

  // ---------------------------------------------------------------------------
  // 3. Section 3 Interactive Business-Rule Configurator + Live System Sheet
  // ---------------------------------------------------------------------------
  function initRuleConfigurator() {
    var state = {
      loanFormula: 'reducing', // 'reducing' | 'flat'
      dualCurrency: true,      // true = USD sale + KHR change auto-rounding at 4,050
      warehouseApproval: true, // true = 2-step branch transfer approval
      voidAlert: true,         // true = void receipt triggers owner Telegram alert
      voidSimulatedCount: 0,
    };

    var loanButtons = document.querySelectorAll('[data-rule-loan]');
    var currencyBtn = document.getElementById('toggle-dual-currency');
    var warehouseBtn = document.getElementById('toggle-warehouse-approval');
    var voidBtn = document.getElementById('toggle-void-alert');
    var simulateVoidBtn = document.getElementById('simulate-void-btn');
    var resetRulesBtn = document.getElementById('reset-rules-btn');
    var copyToFormBtn = document.getElementById('copy-rules-to-form');
    var copyFeedback = document.getElementById('copy-rules-feedback');

    if (!currencyBtn || !warehouseBtn || !voidBtn) {
      return;
    }

    // Output elements inside the crisp proof sheet
    var outLoanTitle = document.getElementById('sheet-loan-title');
    var outLoanBadge = document.getElementById('sheet-loan-badge');
    var outLoanM1 = document.getElementById('sheet-loan-m1');
    var outLoanM3 = document.getElementById('sheet-loan-m3');
    var outLoanM6 = document.getElementById('sheet-loan-m6');
    var outLoanTotalInt = document.getElementById('sheet-loan-total-interest');

    var outCurrBadge = document.getElementById('sheet-currency-badge');
    var outCurrChange = document.getElementById('sheet-currency-change');
    var outCurrRounding = document.getElementById('sheet-currency-rounding');

    var outWhBadge = document.getElementById('sheet-warehouse-badge');
    var outWhStatus = document.getElementById('sheet-warehouse-status');
    var outWhDetail = document.getElementById('sheet-warehouse-detail');

    var outSecBadge = document.getElementById('sheet-security-badge');
    var outSecAction = document.getElementById('sheet-security-action');
    var outSecLog = document.getElementById('sheet-security-log');

    var outSpecCode = document.getElementById('sheet-rule-spec');
    var outActiveCount = document.getElementById('sheet-active-count');

    function formatUsd(val) {
      return '$' + val.toFixed(2);
    }

    function computeLoanPreview(formula) {
      // Sample $2,400 collateralized SME loan, 1.8% monthly rate, 6 months
      var principal = 2400;
      var rate = 0.018;
      var months = 6;
      var principalPerMonth = principal / months; // $400.00

      if (formula === 'reducing') {
        var m1Int = principal * rate; // $43.20
        var m3Int = (principal - principalPerMonth * 2) * rate; // $28.80
        var m6Int = (principal - principalPerMonth * 5) * rate; // $7.20
        var totalInt = 0;
        for (var i = 0; i < months; i++) {
          totalInt += (principal - principalPerMonth * i) * rate;
        }
        return {
          title: 'Reducing-Balance (1.8%/mo on remaining $2,400)',
          badge: 'REDUCING',
          m1: formatUsd(principalPerMonth + m1Int) + ' ($400 + ' + formatUsd(m1Int) + ')',
          m3: formatUsd(principalPerMonth + m3Int) + ' ($400 + ' + formatUsd(m3Int) + ')',
          m6: formatUsd(principalPerMonth + m6Int) + ' ($400 + ' + formatUsd(m6Int) + ')',
          totalInt: formatUsd(totalInt),
        };
      }

      var flatInt = principal * rate; // $43.20 every month
      var flatPayment = principalPerMonth + flatInt; // $443.20
      return {
        title: 'Flat Monthly (1.8%/mo on original $2,400)',
        badge: 'FLAT RATE',
        m1: formatUsd(flatPayment) + ' ($400 + ' + formatUsd(flatInt) + ')',
        m3: formatUsd(flatPayment) + ' ($400 + ' + formatUsd(flatInt) + ')',
        m6: formatUsd(flatPayment) + ' ($400 + ' + formatUsd(flatInt) + ')',
        totalInt: formatUsd(flatInt * months),
      };
    }

    function updateSwitchButton(btn, isOn, labelOn, labelOff) {
      btn.setAttribute('aria-checked', isOn ? 'true' : 'false');
      var card = btn.closest('.rule-toggle-card');
      if (card) {
        card.setAttribute('data-active', isOn ? 'true' : 'false');
      }
      var pill = btn.querySelector('[data-switch-pill]');
      var knob = btn.querySelector('[data-switch-knob]');
      var stateText = btn.querySelector('[data-switch-text]');
      if (pill && knob) {
        if (isOn) {
          pill.classList.remove('bg-rule');
          pill.classList.add('bg-forest');
          knob.style.transform = 'translateX(20px)';
        } else {
          pill.classList.remove('bg-forest');
          pill.classList.add('bg-rule');
          knob.style.transform = 'translateX(0px)';
        }
      }
      if (stateText) {
        stateText.textContent = isOn ? labelOn : labelOff;
      }
    }

    function buildSpecSummary() {
      var lines = [
        'loan_interest_mode: ' + (state.loanFormula === 'reducing' ? 'reducing_balance_monthly' : 'flat_original_principal'),
        'dual_currency_drawer: ' + (state.dualCurrency ? 'usd_sale_khr_change_4050_round_100' : 'usd_exact_only'),
        'branch_stock_transfer: ' + (state.warehouseApproval ? '2_step_receiver_pin_approval' : 'single_step_direct_deduct'),
        'void_receipt_audit: ' + (state.voidAlert ? 'manager_pin_plus_telegram_alert' : 'local_shift_log_only'),
      ];
      return lines.join('\n');
    }

    function render() {
      // Loan radio pills
      loanButtons.forEach(function (btn) {
        var val = btn.getAttribute('data-rule-loan');
        var active = val === state.loanFormula;
        btn.setAttribute('aria-checked', active ? 'true' : 'false');
        if (active) {
          btn.classList.add('bg-ink', 'text-paper', 'border-ink');
          btn.classList.remove('bg-sheet', 'text-ink', 'border-rule');
        } else {
          btn.classList.remove('bg-ink', 'text-paper', 'border-ink');
          btn.classList.add('bg-sheet', 'text-ink', 'border-rule');
        }
      });

      var loanCard = document.getElementById('card-rule-loan');
      if (loanCard) {
        loanCard.setAttribute('data-active', 'true');
      }

      updateSwitchButton(currencyBtn, state.dualCurrency, 'Active (4,050 \u17DB)', 'USD Only');
      updateSwitchButton(warehouseBtn, state.warehouseApproval, '2-Step PIN', 'Direct Deduct');
      updateSwitchButton(voidBtn, state.voidAlert, 'Telegram Alert On', 'Local Log Only');

      // Update Loan preview
      var loan = computeLoanPreview(state.loanFormula);
      if (outLoanTitle) outLoanTitle.textContent = loan.title;
      if (outLoanBadge) {
        outLoanBadge.textContent = loan.badge;
        outLoanBadge.className =
          state.loanFormula === 'reducing'
            ? 'inline-flex items-center px-2 py-0.5 rounded text-xs font-mono font-medium bg-forest text-white'
            : 'inline-flex items-center px-2 py-0.5 rounded text-xs font-mono font-medium bg-ink text-paper';
      }
      if (outLoanM1) outLoanM1.textContent = loan.m1;
      if (outLoanM3) outLoanM3.textContent = loan.m3;
      if (outLoanM6) outLoanM6.textContent = loan.m6;
      if (outLoanTotalInt) outLoanTotalInt.textContent = loan.totalInt;

      // Update Dual Currency preview: Ticket $14.35, Cash Paid $20.00 -> $5.65 change
      // With KHR change rounding at 4,050: $5.00 USD + $0.65 * 4050 = 2,632.5 -> 2,600 KHR
      if (outCurrBadge && outCurrChange && outCurrRounding) {
        if (state.dualCurrency) {
          var exactFractionKhr = 0.65 * KHR_RATE; // 2632.5
          var roundedKhr = Math.round(exactFractionKhr / 100) * 100; // 2600
          outCurrBadge.textContent = '1 USD = ' + KHR_RATE.toLocaleString('en-US') + ' \u17DB';
          outCurrBadge.className =
            'inline-flex items-center px-2 py-0.5 rounded text-xs font-mono font-medium bg-forest text-white tabular-nums';
          outCurrChange.textContent = '$5.00 + ' + roundedKhr.toLocaleString('en-US') + ' \u17DB';
          outCurrRounding.textContent =
            'Bill $14.35, cash $20.00. Exact $0.65 (' +
            Math.round(exactFractionKhr).toLocaleString('en-US') +
            ' \u17DB) auto-rounded to nearest 100 \u17DB.';
        } else {
          outCurrBadge.textContent = 'USD EXACT';
          outCurrBadge.className =
            'inline-flex items-center px-2 py-0.5 rounded text-xs font-mono font-medium bg-highlight text-ink border border-rule tabular-nums';
          outCurrChange.textContent = '$5.65 USD';
          outCurrRounding.textContent =
            'Bill $14.35, cash $20.00. Drawer expects $0.65 in USD coins or manual Riel note conversion.';
        }
      }

      // Update Warehouse Transfer preview
      if (outWhBadge && outWhStatus && outWhDetail) {
        if (state.warehouseApproval) {
          outWhBadge.textContent = '2-STEP HOLD';
          outWhBadge.className =
            'inline-flex items-center px-2 py-0.5 rounded text-xs font-mono font-medium bg-forest text-white';
          outWhStatus.textContent = 'TX-409: In-Transit (Awaiting Sen Sok PIN)';
          outWhDetail.textContent =
            '24 cartons held in transit ledger. Main warehouse deducts only after branch receiver scans receipt.';
        } else {
          outWhBadge.textContent = 'DIRECT';
          outWhBadge.className =
            'inline-flex items-center px-2 py-0.5 rounded text-xs font-mono font-medium bg-highlight text-ink border border-rule';
          outWhStatus.textContent = 'TX-409: Auto-Deducted Immediately';
          outWhDetail.textContent =
            '24 cartons removed from Main warehouse on dispatch without receiver sign-off verification.';
        }
      }

      // Update Security / Void preview
      if (outSecBadge && outSecAction && outSecLog) {
        var voidSuffix = state.voidSimulatedCount > 0 ? ' (Test #' + state.voidSimulatedCount + ')' : '';
        if (state.voidAlert) {
          outSecBadge.textContent = 'TELEGRAM ALERT';
          outSecBadge.className =
            'inline-flex items-center px-2 py-0.5 rounded text-xs font-mono font-medium bg-vermilion text-white';
          outSecAction.textContent = 'INV-8842 Voided ($18.50) -> Owner Notified' + voidSuffix;
          outSecLog.textContent =
            'Sent to @BayonSolution bot: "Counter #2 voided $18.50 (74,925 \u17DB) approved by Manager PIN #04."';
        } else {
          outSecBadge.textContent = 'LOCAL LOG';
          outSecBadge.className =
            'inline-flex items-center px-2 py-0.5 rounded text-xs font-mono font-medium bg-highlight text-ink border border-rule';
          outSecAction.textContent = 'INV-8842 Voided ($18.50) -> Shift Summary Only' + voidSuffix;
          outSecLog.textContent =
            'Stored in end-of-day shift table. Owner sees void only after closing cash count.';
        }
      }

      // Active rule count & spec output
      var enabledCount =
        1 +
        (state.dualCurrency ? 1 : 0) +
        (state.warehouseApproval ? 1 : 0) +
        (state.voidAlert ? 1 : 0);
      if (outActiveCount) {
        outActiveCount.textContent = enabledCount + ' of 4 custom rules active';
      }
      if (outSpecCode) {
        outSpecCode.textContent = buildSpecSummary();
      }
    }

    loanButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.loanFormula = btn.getAttribute('data-rule-loan') || 'reducing';
        render();
      });
      btn.addEventListener('keydown', function (event) {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault();
          state.loanFormula = state.loanFormula === 'reducing' ? 'flat' : 'reducing';
          render();
          var target = document.querySelector('[data-rule-loan="' + state.loanFormula + '"]');
          if (target) target.focus();
        }
      });
    });

    currencyBtn.addEventListener('click', function () {
      state.dualCurrency = !state.dualCurrency;
      render();
    });

    warehouseBtn.addEventListener('click', function () {
      state.warehouseApproval = !state.warehouseApproval;
      render();
    });

    voidBtn.addEventListener('click', function () {
      state.voidAlert = !state.voidAlert;
      render();
    });

    if (simulateVoidBtn) {
      simulateVoidBtn.addEventListener('click', function () {
        state.voidSimulatedCount += 1;
        render();
      });
    }

    if (resetRulesBtn) {
      resetRulesBtn.addEventListener('click', function () {
        state.loanFormula = 'reducing';
        state.dualCurrency = true;
        state.warehouseApproval = true;
        state.voidAlert = true;
        state.voidSimulatedCount = 0;
        render();
      });
    }

    if (copyToFormBtn) {
      copyToFormBtn.addEventListener('click', function () {
        var painField = document.getElementById('field-workflow');
        if (painField) {
          var ruleText =
            'Selected rule spec (' +
            (state.loanFormula === 'reducing' ? 'Reducing-Balance Loan' : 'Flat Monthly Loan') +
            (state.dualCurrency ? ', USD+KHR 4,050 auto-round' : ', USD-only') +
            (state.warehouseApproval ? ', 2-step warehouse PIN' : ', direct stock deduct') +
            (state.voidAlert ? ', Telegram void alert' : ', local void log') +
            ').';
          painField.value = ruleText;
          painField.dispatchEvent(new Event('input', { bubbles: true }));
        }
        if (copyFeedback) {
          copyFeedback.textContent = 'Rule summary added to the consultation form below.';
          copyFeedback.classList.remove('hidden');
        }
        var contactEl = document.getElementById('contact');
        if (contactEl) {
          contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    }

    render();
  }

  // ---------------------------------------------------------------------------
  // 4. 4-Field Consultation Form Validation + Prefilled Telegram Link
  // ---------------------------------------------------------------------------
  function initConsultationForm() {
    var form = document.getElementById('consultation-form');
    if (!form) {
      return;
    }

    var businessInput = document.getElementById('field-business-name');
    var typeInput = document.getElementById('field-business-type');
    var workflowInput = document.getElementById('field-workflow');
    var contactInput = document.getElementById('field-contact');

    var confirmPanel = document.getElementById('form-confirmation');
    var summaryBox = document.getElementById('confirm-summary');
    var telegramCta = document.getElementById('confirm-telegram-link');
    var resetFormBtn = document.getElementById('form-edit-again');

    var fields = [
      {
        input: businessInput,
        errorEl: document.getElementById('error-business-name'),
        validate: function (val) {
          return val.trim().length >= 2
            ? ''
            : 'Enter your shop or company name so we know who is writing.';
        },
      },
      {
        input: typeInput,
        errorEl: document.getElementById('error-business-type'),
        validate: function (val) {
          return val.trim().length >= 2
            ? ''
            : 'Tell us your business type and branch count (for example: Pawn Shop, 2 branches).';
        },
      },
      {
        input: workflowInput,
        errorEl: document.getElementById('error-workflow'),
        validate: function (val) {
          return val.trim().length >= 6
            ? ''
            : 'Describe the main POS, loan, or stock rule you want fixed.';
        },
      },
      {
        input: contactInput,
        errorEl: document.getElementById('error-contact'),
        validate: function (val) {
          var clean = val.trim();
          if (clean.length < 5) {
            return 'Enter a Telegram @handle or phone number we can reach.';
          }
          return '';
        },
      },
    ];

    function showFieldError(fieldObj, msg) {
      if (!fieldObj.input || !fieldObj.errorEl) return;
      if (msg) {
        fieldObj.input.setAttribute('aria-invalid', 'true');
        fieldObj.input.classList.add('border-vermilion');
        fieldObj.errorEl.textContent = msg;
        fieldObj.errorEl.classList.remove('hidden');
      } else {
        fieldObj.input.removeAttribute('aria-invalid');
        fieldObj.input.classList.remove('border-vermilion');
        fieldObj.errorEl.textContent = '';
        fieldObj.errorEl.classList.add('hidden');
      }
    }

    fields.forEach(function (f) {
      if (!f.input) return;
      f.input.addEventListener('input', function () {
        if (f.input.getAttribute('aria-invalid') === 'true') {
          showFieldError(f, f.validate(f.input.value));
        }
      });
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var firstInvalid = null;

      fields.forEach(function (f) {
        if (!f.input) return;
        var err = f.validate(f.input.value);
        showFieldError(f, err);
        if (err && !firstInvalid) {
          firstInvalid = f.input;
        }
      });

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      var bName = businessInput.value.trim();
      var bType = typeInput.value.trim();
      var wFlow = workflowInput.value.trim();
      var cInfo = contactInput.value.trim();

      var tgMessage =
        'Hello BayonSolution, I would like a custom system quote.\n' +
        'Business: ' + bName + '\n' +
        'Type / Branches: ' + bType + '\n' +
        'Workflow / Pain: ' + wFlow + '\n' +
        'Reach me at: ' + cInfo;

      var encodedText = encodeURIComponent(tgMessage);
      var tgHref = config.telegramUrl + '?text=' + encodedText;

      if (summaryBox) {
        summaryBox.textContent = bName + ' (' + bType + ') — ' + wFlow + ' · Contact: ' + cInfo;
      }
      if (telegramCta) {
        telegramCta.setAttribute('href', tgHref);
      }
      if (confirmPanel) {
        form.classList.add('hidden');
        confirmPanel.classList.remove('hidden');
        confirmPanel.focus();
      }
    });

    if (resetFormBtn && confirmPanel) {
      resetFormBtn.addEventListener('click', function () {
        confirmPanel.classList.add('hidden');
        form.classList.remove('hidden');
        businessInput.focus();
      });
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    hydrateConfigLinks();
    initMobileNav();
    initRuleConfigurator();
    initConsultationForm();
  });
})();
