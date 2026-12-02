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
    concepts: [],
  };

  var concepts = Array.isArray(config.concepts) ? config.concepts : [];
  var conceptMap = new Map();
  concepts.forEach(function (item) {
    conceptMap.set(item.id, item);
    conceptMap.set(item.slug, item);
  });

  // Concept 02 Multi-Page Variations (2.1-2.5): resolvable by id ('2.1') or slug for preview + spec modals
  var variations = Array.isArray(config.variations2x) ? config.variations2x : [];
  variations.forEach(function (item) {
    conceptMap.set(item.id, item);
    conceptMap.set(item.slug, item);
  });

  var HERO_SILHOUETTES = {
    '01-precision-infrastructure':
      '5/7 settlement topology stage with inline branch-to-HQ SVG routing, rail filters (All, KHQR, Cash ៛), and floating Anomaly & Void Guard.',
    '02-shop-floor-command':
      'Matte-black counter hardware rig (#161514) with 1-tap quick-ring items, Bakong KHQR pulse, and a serrated 80mm thermal receipt slot.',
    '03-cashflow-control':
      '12-column asymmetric ROI exposure board contrasting Excel + Chat drift against Bayon Control in USD and Khmer Riel.',
    '04-ownership-manifesto':
      'Centered Newsreader broadsheet manifesto paired with the 3-tab Redline the SaaS Trap paper comparison card.',
    '05-dark-telemetry':
      'Command-first header with Ctrl+K palette launcher directly above a layered dark ERP telemetry console and live branch stream.',
    '06-swiss-ledger':
      'Full-width FX & Gold LTV ticker strip above a 0px serialized private-banking dossier with A4 print sheet and verifiable SLA seal.',
  };

  var MATCH_MATRIX = {
    'pos:speed': {
      slugs: ['02-shop-floor-command', '01-precision-infrastructure'],
      headline: 'Recommended: 02 Shop-Floor Command (Primary) · 01 Precision Infra',
      reason:
        'Concept 02 prioritizes 4-second counter checkouts, 80mm thermal slips, and Wi-Fi Drop offline queueing; Concept 01 backs multi-branch POS rollouts.',
    },
    'pos:theft': {
      slugs: ['03-cashflow-control', '02-shop-floor-command'],
      headline: 'Recommended: 03 Cashflow Control (Primary) · 02 Shop-Floor Command',
      reason:
        'Concept 03 quantifies void, discount, and drawer drift in USD/KHR with 19:00 Telegram closeouts; Concept 02 enforces the 4-digit Manager PIN lock at the till.',
    },
    'pos:audit': {
      slugs: ['01-precision-infrastructure', '04-ownership-manifesto'],
      headline: 'Recommended: 01 Precision Infra (Primary) · 04 Ownership Manifesto',
      reason:
        'Concept 01 reconciles KHQR, ABA, and cash rails per branch; Concept 04 locks custom void and receipt rounding rules into an auditable rule binder.',
    },
    'loan:speed': {
      slugs: ['02-shop-floor-command', '05-dark-telemetry'],
      headline: 'Recommended: 02 Shop-Floor Command (Primary) · 05 Dark Telemetry',
      reason:
        'Concept 02 handles fast front-counter pawn ticket rings and receipts; Concept 05 gives loan officers keyboard-driven J/K and Ctrl+K lookup.',
    },
    'loan:theft': {
      slugs: ['03-cashflow-control', '04-ownership-manifesto'],
      headline: 'Recommended: 03 Cashflow Control (Primary) · 04 Ownership Manifesto',
      reason:
        'Concept 03 exposes unalerted late loans and collector cash leakage; Concept 04 stamps ENFORCED rules onto printed collateral cards and void slips.',
    },
    'loan:audit': {
      slugs: ['06-swiss-ledger', '05-dark-telemetry'],
      headline: 'Recommended: 06 Swiss Bank-Ledger (Primary) · 05 Dark Telemetry',
      reason:
        'Concept 06 pairs 0px amortization schedules, 18K Gold/Moto LTV presets, and verifiable SLAs; Concept 05 provides live audit event telemetry.',
    },
    'erp:speed': {
      slugs: ['05-dark-telemetry', '01-precision-infrastructure'],
      headline: 'Recommended: 05 Dark Telemetry (Primary) · 01 Precision Infra',
      reason:
        'Concept 05 accelerates multi-warehouse transfers and stock lookup via Ctrl+K and J/K shortcuts; Concept 01 tracks branch closeouts in one topology.',
    },
    'erp:theft': {
      slugs: ['03-cashflow-control', '01-precision-infrastructure'],
      headline: 'Recommended: 03 Cashflow Control (Primary) · 01 Precision Infra',
      reason:
        'Concept 03 surfaces branch shrinkage and unapproved adjustments immediately; Concept 01 guards void permissions and settlement totals.',
    },
    'erp:audit': {
      slugs: ['06-swiss-ledger', '01-precision-infrastructure'],
      headline: 'Recommended: 06 Swiss Bank-Ledger (Primary) · 01 Precision Infra',
      reason:
        'Concept 06 delivers A4 printable specs, serialized BS-PHN dossier references, and zero-drift Riel balance sheets backed by Concept 01 branch topology.',
    },
  };

  function getConcept(slug) {
    return (
      conceptMap.get(slug) || {
        id: slug,
        slug: slug,
        num: '01',
        name: slug,
        dna: '',
        path: '/concepts/' + slug + '/',
      }
    );
  }

  function syncGlobalConfig() {
    document.querySelectorAll('[data-brand-name]').forEach(function (el) {
      el.textContent = config.brand;
    });
    document.querySelectorAll('[data-config-location]').forEach(function (el) {
      el.textContent = config.location;
    });
    document.querySelectorAll('[data-config-telegram]').forEach(function (el) {
      el.setAttribute('href', config.telegramUrl);
    });
    document.querySelectorAll('[data-config-telegram-handle]').forEach(function (el) {
      el.textContent = config.telegramHandle;
    });
    document.querySelectorAll('[data-config-phone]').forEach(function (el) {
      el.setAttribute('href', config.phoneHref);
    });
    document.querySelectorAll('[data-config-phone-display]').forEach(function (el) {
      el.textContent = config.phoneDisplay;
    });
    var rateText = '1 USD = ' + Number(config.khrRate || 4050).toLocaleString('en-US') + ' \u17DB';
    document.querySelectorAll('[data-config-rate]').forEach(function (el) {
      el.textContent = rateText;
    });

    document.querySelectorAll('[data-concept-card]').forEach(function (card) {
      var id = card.getAttribute('data-concept-id');
      var data = conceptMap.get(id);
      if (!data) return;

      var numEl = card.querySelector('[data-field="num"]');
      var dnaEl = card.querySelector('[data-field="dna"]');
      var nameEl = card.querySelector('[data-field="name"]');
      var openEl = card.querySelector('[data-field="open-link"]');
      var swatchEl = card.querySelector('[data-field="accent-swatch"]');
      var hexEl = card.querySelector('[data-field="accent-hex"]');

      if (numEl) numEl.textContent = data.num;
      if (dnaEl) dnaEl.textContent = data.dna;
      if (nameEl) nameEl.textContent = data.name;
      if (openEl) openEl.setAttribute('href', data.path);
      if (swatchEl) swatchEl.style.backgroundColor = data.accent;
      if (hexEl) hexEl.textContent = data.accent;
    });

    document.querySelectorAll('[data-matrix-row]').forEach(function (row) {
      var id = row.getAttribute('data-matrix-row');
      var data = conceptMap.get(id);
      if (!data) return;
      var openLink = row.querySelector('a[href]');
      if (openLink) openLink.setAttribute('href', data.path);
    });
  }

  // Sync the 2.1-2.5 showcase band with window.BAYON_CONFIG.variations2x
  function syncVariations() {
    var countEl = document.getElementById('variations-count');
    if (countEl && variations.length) {
      countEl.textContent = variations.length + ' variations \u00B7 ' + variations.length * 5 + ' pages';
    }

    document.querySelectorAll('[data-variation-card]').forEach(function (card) {
      var data = conceptMap.get(card.getAttribute('data-variation-id'));
      if (!data) return;

      var base = data.path || '/concepts/' + data.slug + '/';
      if (!base.endsWith('/')) base += '/';

      var fields = {
        num: data.num,
        dna: data.dna,
        name: data.name,
        'name-km': data.nameKm,
        focus: data.focus,
      };
      Object.keys(fields).forEach(function (key) {
        var el = card.querySelector('[data-field="' + key + '"]');
        if (el && fields[key]) el.textContent = fields[key];
      });

      var swatchEl = card.querySelector('[data-field="accent-swatch"]');
      if (swatchEl && data.accent) swatchEl.style.backgroundColor = data.accent;

      card.querySelectorAll('[data-var-page]').forEach(function (link) {
        link.setAttribute('href', base + (link.getAttribute('data-var-page') || ''));
      });
      card.querySelectorAll('[data-preview-btn]').forEach(function (btn) {
        btn.setAttribute('data-preview-btn', data.slug);
      });
      card.querySelectorAll('[data-spec-btn]').forEach(function (btn) {
        btn.setAttribute('data-spec-btn', data.slug);
      });
    });
  }

  // 6-Column True-DNA Interactive Silhouette Strip + Quick Focus Strip
  function initDnaStrip(previewApi, specApi) {
    var tiles = Array.from(document.querySelectorAll('[data-dna-tile]'));
    var numEl = document.getElementById('focus-num');
    var nameEl = document.getElementById('focus-name');
    var dnaEl = document.getElementById('focus-dna');
    var summaryEl = document.getElementById('focus-summary');
    var openLink = document.getElementById('focus-open-link');
    var previewBtn = document.getElementById('focus-preview-btn');
    var specBtn = document.getElementById('focus-spec-btn');

    if (!tiles.length) return;

    var activeSlug = tiles[0].getAttribute('data-dna-tile') || '01-precision-infrastructure';

    function selectTile(slug) {
      activeSlug = slug;
      var data = getConcept(slug);

      tiles.forEach(function (tile) {
        var isMatch = tile.getAttribute('data-dna-tile') === slug;
        tile.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
      });

      if (numEl) numEl.textContent = data.num;
      if (nameEl) nameEl.textContent = data.name;
      if (dnaEl) dnaEl.textContent = data.dna;
      if (summaryEl) {
        summaryEl.textContent = HERO_SILHOUETTES[slug] || data.focus || '';
      }
      if (openLink) {
        openLink.setAttribute('href', data.path || '/concepts/' + slug + '/');
      }
    }

    tiles.forEach(function (tile, idx) {
      tile.addEventListener('click', function () {
        var slug = tile.getAttribute('data-dna-tile');
        if (slug) selectTile(slug);
      });

      tile.addEventListener('keydown', function (event) {
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
        event.preventDefault();
        var delta = event.key === 'ArrowRight' ? 1 : -1;
        var next = tiles[(idx + delta + tiles.length) % tiles.length];
        if (next) {
          var nextSlug = next.getAttribute('data-dna-tile');
          if (nextSlug) selectTile(nextSlug);
          next.focus();
        }
      });
    });

    if (previewBtn && previewApi) {
      previewBtn.addEventListener('click', function () {
        previewApi.open(activeSlug, previewBtn);
      });
    }

    if (specBtn && specApi) {
      specBtn.addEventListener('click', function () {
        specApi.open(activeSlug, specBtn);
      });
    }

    selectTile(activeSlug);
  }

  // 2-Click "Which Concept Fits My Business?" Matcher
  function initMatcher(previewApi, specApi) {
    var opButtons = Array.from(document.querySelectorAll('[data-match-op]'));
    var prioButtons = Array.from(document.querySelectorAll('[data-match-priority]'));
    var resultBox = document.getElementById('matcher-result');
    var headlineEl = document.getElementById('matcher-result-headline');
    var reasonEl = document.getElementById('matcher-result-reason');
    var linksWrap = document.getElementById('matcher-result-links');
    var resetBtn = document.getElementById('matcher-reset-btn');
    var cards = Array.from(document.querySelectorAll('[data-concept-card]'));

    if (!opButtons.length || !prioButtons.length) return;

    var selectedOp = null;
    var selectedPriority = null;

    function clearCardStates() {
      cards.forEach(function (card) {
        card.removeAttribute('data-matched');
        var badge = card.querySelector('[data-match-badge]');
        if (badge) badge.hidden = true;
      });
    }

    function renderMatcher() {
      opButtons.forEach(function (btn) {
        btn.setAttribute('aria-pressed', btn.getAttribute('data-match-op') === selectedOp ? 'true' : 'false');
      });
      prioButtons.forEach(function (btn) {
        btn.setAttribute(
          'aria-pressed',
          btn.getAttribute('data-match-priority') === selectedPriority ? 'true' : 'false'
        );
      });

      var hasAny = Boolean(selectedOp || selectedPriority);
      if (resetBtn) resetBtn.hidden = !hasAny;

      if (!selectedOp && !selectedPriority) {
        if (resultBox) resultBox.hidden = true;
        clearCardStates();
        return;
      }

      if (!selectedOp || !selectedPriority) {
        clearCardStates();
        if (resultBox && headlineEl && reasonEl && linksWrap) {
          resultBox.hidden = false;
          headlineEl.textContent = selectedOp
            ? 'Step 2 of 2: Pick your top operational priority.'
            : 'Step 2 of 2: Pick your daily operation type.';
          reasonEl.textContent =
            'One more click highlights the 1–2 best-matched concepts below without hiding the other options.';
          linksWrap.innerHTML = '';
        }
        return;
      }

      var match = MATCH_MATRIX[selectedOp + ':' + selectedPriority];
      if (!match) return;

      cards.forEach(function (card) {
        var id = card.getAttribute('data-concept-id');
        var isMatch = match.slugs.indexOf(id) !== -1;
        card.setAttribute('data-matched', isMatch ? 'true' : 'dim');
        var badge = card.querySelector('[data-match-badge]');
        if (badge) badge.hidden = !isMatch;
      });

      if (resultBox && headlineEl && reasonEl && linksWrap) {
        resultBox.hidden = false;
        headlineEl.textContent = match.headline;
        reasonEl.textContent = match.reason;
        linksWrap.innerHTML = '';

        match.slugs.forEach(function (slug, idx) {
          var data = getConcept(slug);
          var btn = document.createElement('button');
          btn.type = 'button';
          btn.className =
            idx === 0
              ? 'px-3 py-1.5 rounded-md bg-ink text-surface text-xs font-mono font-medium hover:bg-muted transition-colors whitespace-nowrap'
              : 'px-3 py-1.5 rounded-md border border-hairline bg-surface text-ink text-xs font-mono font-medium hover:border-ink transition-colors whitespace-nowrap';
          btn.textContent = 'Preview ' + data.num;
          btn.addEventListener('click', function () {
            if (previewApi) previewApi.open(slug, btn);
          });
          linksWrap.appendChild(btn);
        });

        var primarySpecBtn = document.createElement('button');
        primarySpecBtn.type = 'button';
        primarySpecBtn.className =
          'px-3 py-1.5 rounded-md border border-hairline bg-surface text-ink text-xs font-mono font-medium hover:border-ink transition-colors whitespace-nowrap';
        primarySpecBtn.textContent = 'Spec ' + getConcept(match.slugs[0]).num;
        primarySpecBtn.addEventListener('click', function () {
          if (specApi) specApi.open(match.slugs[0], primarySpecBtn);
        });
        linksWrap.appendChild(primarySpecBtn);
      }
    }

    opButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var val = btn.getAttribute('data-match-op');
        selectedOp = selectedOp === val ? null : val;
        renderMatcher();
      });
    });

    prioButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var val = btn.getAttribute('data-match-priority');
        selectedPriority = selectedPriority === val ? null : val;
        renderMatcher();
      });
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        selectedOp = null;
        selectedPriority = null;
        renderMatcher();
      });
    }

    renderMatcher();
  }

  // Visual Style Filter Pills
  function initFilters() {
    var filterButtons = Array.from(document.querySelectorAll('[data-filter]'));
    var cards = Array.from(document.querySelectorAll('[data-concept-card]'));
    var countStatus = document.getElementById('concept-count-status');

    function applyFilter(filterKey) {
      var visibleCount = 0;

      cards.forEach(function (card) {
        var cats = (card.getAttribute('data-categories') || '').split(/\s+/).filter(Boolean);
        var match = filterKey === 'all' || cats.indexOf(filterKey) !== -1;
        card.hidden = !match;
        if (match) visibleCount += 1;
      });

      filterButtons.forEach(function (btn) {
        var active = btn.getAttribute('data-filter') === filterKey;
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      });

      if (countStatus) {
        countStatus.textContent =
          'Showing ' + visibleCount + ' of ' + cards.length + ' concept' + (cards.length === 1 ? '' : 's');
      }
    }

    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyFilter(btn.getAttribute('data-filter') || 'all');
      });
    });

    applyFilter('all');
  }

  // 7-Section Funnel Reference toggle
  function initFunnelToggle() {
    var toggleBtn = document.getElementById('funnel-toggle');
    var panel = document.getElementById('funnel-reference-panel');
    var icon = document.getElementById('funnel-toggle-icon');
    if (!toggleBtn || !panel) return;

    toggleBtn.addEventListener('click', function () {
      var isOpen = toggleBtn.getAttribute('aria-expanded') === 'true';
      var nextOpen = !isOpen;
      toggleBtn.setAttribute('aria-expanded', nextOpen ? 'true' : 'false');
      panel.hidden = !nextOpen;
      if (icon) icon.textContent = nextOpen ? '-' : '+';
    });
  }

  // Focus trap helper shared by modals
  function trapModalTab(modalEl, event) {
    var focusable = Array.from(
      modalEl.querySelectorAll(
        'a[href], button:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])'
      )
    ).filter(function (el) {
      return !el.hidden && el.offsetParent !== null;
    });
    if (!focusable.length) return;
    var first = focusable[0];
    var last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  // Split Preview Drawer / Modal with Left/Right arrow cycling
  function initPreviewModal() {
    var modal = document.getElementById('preview-modal');
    if (!modal) return null;

    var closeBtn = document.getElementById('preview-close-btn');
    var prevBtn = document.getElementById('preview-prev-btn');
    var nextBtn = document.getElementById('preview-next-btn');
    var modalNum = document.getElementById('preview-modal-num');
    var modalTitle = document.getElementById('preview-modal-title');
    var modalDna = document.getElementById('preview-modal-dna');
    var openTabLink = document.getElementById('preview-open-tab');
    var desktopBtn = document.getElementById('viewport-desktop-btn');
    var mobileBtn = document.getElementById('viewport-mobile-btn');
    var stage = document.getElementById('preview-stage');
    var shell = document.getElementById('preview-frame-shell');
    var iframe = document.getElementById('preview-iframe');
    var loadingEl = document.getElementById('preview-loading');
    var switchButtons = Array.from(document.querySelectorAll('[data-modal-switch]'));

    var orderedSlugs = switchButtons.map(function (btn) {
      return btn.getAttribute('data-modal-switch');
    });
    if (!orderedSlugs.length) {
      orderedSlugs = concepts.map(function (c) {
        return c.slug;
      });
    }

    var currentSlug = null;
    var currentViewport = 'desktop';
    var lastTrigger = null;

    function applyViewportSize() {
      if (!stage || !shell || !iframe || modal.getAttribute('data-open') !== 'true') return;

      var rect = stage.getBoundingClientRect();
      var padX = window.innerWidth < 640 ? 16 : 32;
      var padY = window.innerWidth < 640 ? 16 : 32;
      var availW = Math.max(280, rect.width - padX);
      var availH = Math.max(320, rect.height - padY);

      if (currentViewport === 'mobile') {
        var mobileW = Math.min(availW, 390);
        var mobileH = Math.min(availH, 844);
        shell.style.width = mobileW + 'px';
        shell.style.height = mobileH + 'px';
        shell.style.borderRadius = '18px';
        shell.style.borderWidth = '2px';
        shell.style.borderColor = '#111315';

        iframe.style.width = '100%';
        iframe.style.height = '100%';
        iframe.style.transform = 'none';
        iframe.style.transformOrigin = 'top left';
      } else {
        var targetW = 1440;
        var scale = Math.min(1, availW / targetW);
        var shellW = Math.floor(targetW * scale);
        var shellH = Math.floor(availH);

        shell.style.width = shellW + 'px';
        shell.style.height = shellH + 'px';
        shell.style.borderRadius = '6px';
        shell.style.borderWidth = '1px';
        shell.style.borderColor = '#CBC6BB';

        iframe.style.width = targetW + 'px';
        iframe.style.height = Math.ceil(shellH / scale) + 'px';
        iframe.style.transform = scale < 0.999 ? 'scale(' + scale + ')' : 'none';
        iframe.style.transformOrigin = 'top left';
      }
    }

    function setViewport(mode) {
      currentViewport = mode === 'mobile' ? 'mobile' : 'desktop';
      if (desktopBtn) desktopBtn.setAttribute('aria-pressed', currentViewport === 'desktop' ? 'true' : 'false');
      if (mobileBtn) mobileBtn.setAttribute('aria-pressed', currentViewport === 'mobile' ? 'true' : 'false');
      applyViewportSize();
    }

    function loadConcept(slug) {
      var data = getConcept(slug);
      currentSlug = data.slug || slug;

      if (modalNum) modalNum.textContent = data.num;
      if (modalTitle) modalTitle.textContent = data.name;
      if (modalDna) modalDna.textContent = data.dna;

      var basePath = data.path || '/concepts/' + currentSlug + '/';
      if (!basePath.endsWith('/')) basePath += '/';

      if (openTabLink) {
        openTabLink.setAttribute('href', basePath);
      }

      switchButtons.forEach(function (btn) {
        var isCurrent = btn.getAttribute('data-modal-switch') === currentSlug;
        btn.style.backgroundColor = isCurrent ? '#111315' : '#FFFFFF';
        btn.style.color = isCurrent ? '#FFFFFF' : '#111315';
        btn.style.borderColor = isCurrent ? '#111315' : '#E2DFD7';
        btn.setAttribute('aria-pressed', isCurrent ? 'true' : 'false');
      });

      if (loadingEl) loadingEl.style.display = 'flex';
      if (iframe) {
        iframe.src = basePath + '?clean=1';
      }
    }

    function cycleConcept(delta) {
      if (!orderedSlugs.length) return;
      var idx = orderedSlugs.indexOf(currentSlug);
      var nextIdx = idx === -1 ? 0 : (idx + delta + orderedSlugs.length) % orderedSlugs.length;
      loadConcept(orderedSlugs[nextIdx]);
    }

    function openModal(slug, triggerEl) {
      lastTrigger = triggerEl || document.activeElement;
      modal.hidden = false;
      modal.setAttribute('data-open', 'true');
      document.body.style.overflow = 'hidden';

      loadConcept(slug);
      setViewport(currentViewport);

      if (closeBtn) {
        closeBtn.focus();
      }
    }

    function closeModal() {
      modal.setAttribute('data-open', 'false');
      modal.hidden = true;
      document.body.style.overflow = '';
      if (iframe) {
        iframe.src = 'about:blank';
      }
      if (lastTrigger && typeof lastTrigger.focus === 'function') {
        lastTrigger.focus();
      }
      lastTrigger = null;
    }

    if (iframe) {
      iframe.addEventListener('load', function () {
        if (loadingEl && iframe.getAttribute('src') !== 'about:blank') {
          loadingEl.style.display = 'none';
        }
      });
    }

    document.querySelectorAll('[data-preview-btn]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var slug = btn.getAttribute('data-preview-btn');
        if (slug) openModal(slug, btn);
      });
    });

    switchButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var slug = btn.getAttribute('data-modal-switch');
        if (slug) loadConcept(slug);
      });
    });

    if (prevBtn) prevBtn.addEventListener('click', function () { cycleConcept(-1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { cycleConcept(1); });

    if (desktopBtn) {
      desktopBtn.addEventListener('click', function () {
        setViewport('desktop');
      });
    }

    if (mobileBtn) {
      mobileBtn.addEventListener('click', function () {
        setViewport('mobile');
      });
    }

    if (closeBtn) {
      closeBtn.addEventListener('click', closeModal);
    }

    modal.addEventListener('click', function (event) {
      if (event.target === modal) {
        closeModal();
      }
    });

    document.addEventListener('keydown', function (event) {
      if (modal.getAttribute('data-open') !== 'true') return;

      if (event.key === 'Escape') {
        event.preventDefault();
        closeModal();
        return;
      }

      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        cycleConcept(-1);
        return;
      }

      if (event.key === 'ArrowRight') {
        event.preventDefault();
        cycleConcept(1);
        return;
      }

      if (event.key === 'Tab') {
        trapModalTab(modal, event);
      }
    });

    window.addEventListener('resize', applyViewportSize);

    return {
      open: openModal,
      close: closeModal,
    };
  }

  // Safe HTML-escaped Markdown renderer for Design Spec Reader Modal
  function escapeHtml(text) {
    return String(text || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function isSafeHref(rawUrl) {
    var trimmed = String(rawUrl || '').trim();
    if (!trimmed) return false;
    return /^(https?:\/\/|\/|\.\/|\.\.\/|#)/i.test(trimmed);
  }

  function resolveRelativeHref(rawUrl, baseDir) {
    if (/^(https?:\/\/|\/|#)/i.test(rawUrl)) return rawUrl;
    try {
      var u = new URL(rawUrl, 'http://localhost' + baseDir);
      return u.pathname + u.search + u.hash;
    } catch {
      return rawUrl;
    }
  }

  function formatInlineMarkdown(rawText, baseDir) {
    var codeTokens = [];
    var withPlaceholders = String(rawText || '').replace(/`([^`]+)`/g, function (_, code) {
      var token = '\u0000CODE' + codeTokens.length + '\u0000';
      codeTokens.push('<code>' + escapeHtml(code) + '</code>');
      return token;
    });

    var escaped = escapeHtml(withPlaceholders);

    // Markdown links: [text](url)
    escaped = escaped.replace(/\[([^\]]+)\]\(([^)\s]+)(?:\s+&quot;[^&]*&quot;)?\)/g, function (_, label, url) {
      var unescapedUrl = url.replace(/&amp;/g, '&');
      if (!isSafeHref(unescapedUrl)) return label;
      var resolved = resolveRelativeHref(unescapedUrl, baseDir);
      var isExternal = /^https?:\/\//i.test(resolved);
      var specAttr = '';
      if (/\/docs\/CONCEPTS_OVERVIEW\.md$/i.test(resolved)) {
        specAttr = ' data-inline-spec="overview"';
      } else {
        var m = resolved.match(/\/concepts\/([^/]+)\/DESIGN\.md$/i);
        if (m) specAttr = ' data-inline-spec="' + escapeHtml(m[1]) + '"';
      }
      var targetAttrs = isExternal || !specAttr ? ' target="_blank" rel="noopener noreferrer"' : '';
      return '<a href="' + escapeHtml(resolved) + '"' + specAttr + targetAttrs + '>' + label + '</a>';
    });

    // Bold (**text**) and italic (*text*)
    escaped = escaped.replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>');
    escaped = escaped.replace(/(^|[^*])\*([^*\n]+)\*/g, '$1<em>$2</em>');

    return escaped.replace(/\u0000CODE(\d+)\u0000/g, function (_, idx) {
      return codeTokens[Number(idx)] || '';
    });
  }

  function splitTableRow(line) {
    var trimmed = line.trim().replace(/^\|/, '').replace(/\|$/, '');
    return trimmed.split('|').map(function (cell) {
      return cell.trim();
    });
  }

  function isTableSeparator(line) {
    var trimmed = line.trim();
    if (!trimmed.includes('|') && !trimmed.includes('-')) return false;
    var cells = splitTableRow(trimmed);
    return cells.length > 0 && cells.every(function (c) {
      return /^:?-{2,}:?$/.test(c);
    });
  }

  function renderSafeMarkdown(markdown, baseDir) {
    var normalized = String(markdown || '').replace(/\r\n?/g, '\n');
    var codeBlocks = [];

    // Extract fenced code blocks safely before block parsing
    var withoutFences = normalized.replace(/```([^\n`]*)\n([\s\S]*?)```/g, function (_, langRaw, body) {
      var lang = String(langRaw || '').trim();
      var label = lang
        ? lang.toLowerCase() === 'mermaid'
          ? 'Mermaid Diagram'
          : lang.toUpperCase()
        : 'Code';
      var token = '\u0000FENCE' + codeBlocks.length + '\u0000';
      codeBlocks.push(
        '<div class="md-code-block"><div class="md-code-header"><span>' +
          escapeHtml(label) +
          '</span></div><pre><code>' +
          escapeHtml(body.replace(/\n$/, '')) +
          '</code></pre></div>'
      );
      return '\n' + token + '\n';
    });

    var lines = withoutFences.split('\n');
    var out = [];
    var i = 0;

    while (i < lines.length) {
      var line = lines[i];
      var trimmed = line.trim();

      if (!trimmed) {
        i += 1;
        continue;
      }

      if (/^\u0000FENCE\d+\u0000$/.test(trimmed)) {
        out.push(trimmed);
        i += 1;
        continue;
      }

      // Horizontal rule
      if (/^([-*_])\s*\1\s*\1[\s\1]*$/.test(trimmed)) {
        out.push('<hr />');
        i += 1;
        continue;
      }

      // Heading
      var hMatch = trimmed.match(/^(#{1,6})\s+(.*)$/);
      if (hMatch) {
        var lvl = hMatch[1].length;
        out.push('<h' + lvl + '>' + formatInlineMarkdown(hMatch[2], baseDir) + '</h' + lvl + '>');
        i += 1;
        continue;
      }

      // Blockquote / GitHub Alert
      if (/^>\s?/.test(trimmed)) {
        var quoteLines = [];
        while (i < lines.length && /^>\s?/.test(lines[i].trim())) {
          quoteLines.push(lines[i].trim().replace(/^>\s?/, ''));
          i += 1;
        }
        var alertClass = '';
        if (quoteLines.length) {
          var alertMatch = quoteLines[0].match(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]$/i);
          if (alertMatch) {
            var kind = alertMatch[1].toLowerCase();
            alertClass = ' class="md-alert-' + kind + '"';
            quoteLines[0] = '**' + alertMatch[1].toUpperCase() + '**';
          }
        }
        var quoteBody = quoteLines
          .filter(Boolean)
          .map(function (ql) {
            return '<p>' + formatInlineMarkdown(ql, baseDir) + '</p>';
          })
          .join('');
        out.push('<blockquote' + alertClass + '>' + quoteBody + '</blockquote>');
        continue;
      }

      // GFM Table
      if (
        trimmed.includes('|') &&
        i + 1 < lines.length &&
        isTableSeparator(lines[i + 1])
      ) {
        var headers = splitTableRow(trimmed);
        i += 2;
        var rows = [];
        while (i < lines.length && lines[i].trim().includes('|')) {
          rows.push(splitTableRow(lines[i]));
          i += 1;
        }
        var thead =
          '<thead><tr>' +
          headers
            .map(function (h) {
              return '<th>' + formatInlineMarkdown(h, baseDir) + '</th>';
            })
            .join('') +
          '</tr></thead>';
        var tbody =
          '<tbody>' +
          rows
            .map(function (r) {
              return (
                '<tr>' +
                headers
                  .map(function (_, cIdx) {
                    return '<td>' + formatInlineMarkdown(r[cIdx] || '', baseDir) + '</td>';
                  })
                  .join('') +
                '</tr>'
              );
            })
            .join('') +
          '</tbody>';
        out.push('<div class="md-table-wrap"><table>' + thead + tbody + '</table></div>');
        continue;
      }

      // Unordered List
      if (/^[-*+]\s+/.test(trimmed)) {
        var ulItems = [];
        while (i < lines.length && /^\s*[-*+]\s+/.test(lines[i])) {
          ulItems.push(lines[i].replace(/^\s*[-*+]\s+/, ''));
          i += 1;
        }
        out.push(
          '<ul>' +
            ulItems
              .map(function (item) {
                return '<li>' + formatInlineMarkdown(item, baseDir) + '</li>';
              })
              .join('') +
            '</ul>'
        );
        continue;
      }

      // Ordered List
      if (/^\d+\.\s+/.test(trimmed)) {
        var olItems = [];
        while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
          olItems.push(lines[i].replace(/^\s*\d+\.\s+/, ''));
          i += 1;
        }
        out.push(
          '<ol>' +
            olItems
              .map(function (item) {
                return '<li>' + formatInlineMarkdown(item, baseDir) + '</li>';
              })
              .join('') +
            '</ol>'
        );
        continue;
      }

      // Paragraph
      var paraLines = [];
      while (
        i < lines.length &&
        lines[i].trim() &&
        !/^(#{1,6}\s|>\s?|[-*+]\s|\d+\.\s|\u0000FENCE\d+\u0000|([-*_])\s*\1\s*\1)/.test(lines[i].trim())
      ) {
        if (
          lines[i].trim().includes('|') &&
          i + 1 < lines.length &&
          isTableSeparator(lines[i + 1])
        ) {
          break;
        }
        paraLines.push(lines[i].trim());
        i += 1;
      }
      if (paraLines.length) {
        out.push('<p>' + formatInlineMarkdown(paraLines.join(' '), baseDir) + '</p>');
      } else {
        i += 1;
      }
    }

    return out
      .join('\n')
      .replace(/\u0000FENCE(\d+)\u0000/g, function (_, idx) {
        return codeBlocks[Number(idx)] || '';
      });
  }

  // Accessible Design Spec Reader Modal
  function initSpecModal() {
    var modal = document.getElementById('spec-modal');
    if (!modal) return null;

    var closeBtn = document.getElementById('spec-close-btn');
    var badgeEl = document.getElementById('spec-modal-badge');
    var titleEl = document.getElementById('spec-modal-title');
    var pathEl = document.getElementById('spec-modal-path');
    var rawLink = document.getElementById('spec-raw-link');
    var downloadLink = document.getElementById('spec-download-link');
    var scrollContainer = document.getElementById('spec-modal-scroll');
    var loadingEl = document.getElementById('spec-loading');
    var errorEl = document.getElementById('spec-error');
    var errorDetailEl = document.getElementById('spec-error-detail');
    var bodyEl = document.getElementById('spec-markdown-body');
    var switchButtons = Array.from(document.querySelectorAll('[data-spec-switch]'));

    var lastTrigger = null;
    var activeRequestId = 0;

    function resolveSpecMeta(target) {
      if (!target || target === 'overview') {
        return {
          key: 'overview',
          badge: 'OVERVIEW',
          title: 'BayonSolution — Master Concepts Overview',
          path: '/docs/CONCEPTS_OVERVIEW.md',
          baseDir: '/docs/',
          filename: 'CONCEPTS_OVERVIEW.md',
        };
      }
      var data = getConcept(target);
      return {
        key: data.slug || target,
        badge: data.num || 'SPEC',
        title: (data.name || target) + ' — Design Spec',
        path: '/concepts/' + (data.slug || target) + '/DESIGN.md',
        baseDir: '/concepts/' + (data.slug || target) + '/',
        filename: (data.slug || target) + '-DESIGN.md',
      };
    }

    function loadSpec(target) {
      var meta = resolveSpecMeta(target);
      activeRequestId += 1;
      var requestId = activeRequestId;

      if (badgeEl) badgeEl.textContent = meta.badge;
      if (titleEl) titleEl.textContent = meta.title;
      if (pathEl) pathEl.textContent = meta.path;
      if (rawLink) rawLink.setAttribute('href', meta.path);
      if (downloadLink) {
        downloadLink.setAttribute('href', meta.path);
        downloadLink.setAttribute('download', meta.filename);
      }

      switchButtons.forEach(function (btn) {
        var isCurrent = btn.getAttribute('data-spec-switch') === meta.key;
        btn.style.backgroundColor = isCurrent ? '#111315' : '#FFFFFF';
        btn.style.color = isCurrent ? '#FFFFFF' : '#111315';
        btn.style.borderColor = isCurrent ? '#111315' : '#E2DFD7';
        btn.setAttribute('aria-pressed', isCurrent ? 'true' : 'false');
      });

      if (loadingEl) loadingEl.hidden = false;
      if (errorEl) errorEl.hidden = true;
      if (bodyEl) bodyEl.innerHTML = '';
      if (scrollContainer) scrollContainer.scrollTop = 0;

      fetch(meta.path, { cache: 'no-store' })
        .then(function (res) {
          if (!res.ok) {
            throw new Error('HTTP ' + res.status + ' while fetching ' + meta.path);
          }
          return res.text();
        })
        .then(function (markdown) {
          if (requestId !== activeRequestId) return;
          if (loadingEl) loadingEl.hidden = true;
          if (bodyEl) {
            bodyEl.innerHTML = renderSafeMarkdown(markdown, meta.baseDir);
          }
        })
        .catch(function (err) {
          if (requestId !== activeRequestId) return;
          if (loadingEl) loadingEl.hidden = true;
          if (errorEl) errorEl.hidden = false;
          if (errorDetailEl) {
            errorDetailEl.textContent = (err && err.message ? err.message : 'Fetch failed') + ' — Raw path: ' + meta.path;
          }
        });
    }

    function openSpecModal(target, triggerEl) {
      lastTrigger = triggerEl || document.activeElement;
      modal.hidden = false;
      modal.setAttribute('data-open', 'true');
      document.body.style.overflow = 'hidden';

      loadSpec(target);

      if (closeBtn) {
        closeBtn.focus();
      }
    }

    function closeSpecModal() {
      modal.setAttribute('data-open', 'false');
      modal.hidden = true;
      document.body.style.overflow = '';
      if (lastTrigger && typeof lastTrigger.focus === 'function') {
        lastTrigger.focus();
      }
      lastTrigger = null;
    }

    document.querySelectorAll('[data-spec-btn]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var target = btn.getAttribute('data-spec-btn');
        if (target) openSpecModal(target, btn);
      });
    });

    switchButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var target = btn.getAttribute('data-spec-switch');
        if (target) loadSpec(target);
      });
    });

    if (bodyEl) {
      bodyEl.addEventListener('click', function (event) {
        var link = event.target.closest('a[data-inline-spec]');
        if (!link) return;
        event.preventDefault();
        var target = link.getAttribute('data-inline-spec');
        if (target) loadSpec(target);
      });
    }

    if (closeBtn) {
      closeBtn.addEventListener('click', closeSpecModal);
    }

    modal.addEventListener('click', function (event) {
      if (event.target === modal) {
        closeSpecModal();
      }
    });

    document.addEventListener('keydown', function (event) {
      if (modal.getAttribute('data-open') !== 'true') return;

      if (event.key === 'Escape') {
        event.preventDefault();
        closeSpecModal();
        return;
      }

      if (event.key === 'Tab') {
        trapModalTab(modal, event);
      }
    });

    return {
      open: openSpecModal,
      close: closeSpecModal,
    };
  }

  function init() {
    syncGlobalConfig();
    syncVariations();
    var previewApi = initPreviewModal();
    var specApi = initSpecModal();
    initDnaStrip(previewApi, specApi);
    initMatcher(previewApi, specApi);
    initFilters();
    initFunnelToggle();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
