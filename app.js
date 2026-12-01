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

    // Synchronize concept card titles, numbers, DNA, paths, and accent swatches from window.BAYON_CONFIG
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

    // Synchronize comparison matrix links
    document.querySelectorAll('[data-matrix-row]').forEach(function (row) {
      var id = row.getAttribute('data-matrix-row');
      var data = conceptMap.get(id);
      if (!data) return;
      var openLink = row.querySelector('a[href]');
      if (openLink) openLink.setAttribute('href', data.path);
    });
  }

  // Filter pills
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

  // Split Preview Drawer / Modal
  function initPreviewModal() {
    var modal = document.getElementById('preview-modal');
    if (!modal) return;

    var closeBtn = document.getElementById('preview-close-btn');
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

    var currentSlug = null;
    var currentViewport = 'desktop';
    var lastTrigger = null;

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

      if (event.key === 'Tab') {
        var focusable = Array.from(
          modal.querySelectorAll(
            'a[href], button:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])'
          )
        ).filter(function (el) {
          return el.offsetParent !== null;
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
    });

    window.addEventListener('resize', applyViewportSize);
  }

  function init() {
    syncGlobalConfig();
    initFilters();
    initFunnelToggle();
    initPreviewModal();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
