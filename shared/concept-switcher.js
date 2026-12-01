(function () {
  'use strict';

  var params = new URLSearchParams(window.location.search);
  if (params.get('clean') === '1') {
    return;
  }

  var DEFAULT_CONCEPTS = [
    { num: '01', name: 'Precision Financial Infrastructure', path: '/concepts/01-precision-infrastructure/' },
    { num: '02', name: 'Shop-Floor Operational Command', path: '/concepts/02-shop-floor-command/' },
    { num: '03', name: 'Cashflow & Leakage Control', path: '/concepts/03-cashflow-control/' },
    { num: '04', name: 'Anti-Bloat Ownership Manifesto', path: '/concepts/04-ownership-manifesto/' },
    { num: '05', name: 'Dark Precision Telemetry', path: '/concepts/05-dark-telemetry/' },
    { num: '06', name: 'Swiss Bank-Ledger Grid', path: '/concepts/06-swiss-ledger/' },
  ];

  var STORAGE_KEY = 'bayon_switcher_collapsed';

  function normalizePath(pathname) {
    var clean = (pathname || '/').replace(/\/index\.html$/i, '/');
    if (!clean.endsWith('/')) {
      clean += '/';
    }
    return clean;
  }

  function readCollapsedState() {
    try {
      return window.sessionStorage.getItem(STORAGE_KEY) === '1';
    } catch {
      return false;
    }
  }

  function writeCollapsedState(collapsed) {
    try {
      window.sessionStorage.setItem(STORAGE_KEY, collapsed ? '1' : '0');
    } catch {
      // Ignore storage restrictions
    }
  }

  function initSwitcher() {
    if (!document.body || document.getElementById('bayon-concept-switcher')) {
      return;
    }

    var concepts =
      window.BAYON_CONFIG && Array.isArray(window.BAYON_CONFIG.concepts) && window.BAYON_CONFIG.concepts.length
        ? window.BAYON_CONFIG.concepts
        : DEFAULT_CONCEPTS;

    var currentPath = normalizePath(window.location.pathname);

    var root = document.createElement('nav');
    root.id = 'bayon-concept-switcher';
    root.setAttribute('aria-label', 'BayonSolution concept switcher');
    root.style.cssText = [
      'position:fixed',
      'right:16px',
      'bottom:16px',
      'z-index:9999',
      'font-family:system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif',
      'font-size:12px',
      'line-height:1',
      'color:#F8FAFC',
      'background:#0F172A',
      'border:1px solid rgba(255,255,255,0.2)',
      'border-radius:10px',
      'box-shadow:0 12px 32px rgba(0,0,0,0.38)',
      'padding:6px',
      'display:flex',
      'align-items:center',
      'gap:4px',
      'max-width:calc(100vw - 32px)',
      'overflow-x:auto',
    ].join(';');

    var linksWrap = document.createElement('div');
    linksWrap.style.cssText = 'display:flex;align-items:center;gap:4px;';

    var navLinks = [];

    function styleLink(el, isActive) {
      el.style.cssText = [
        'display:inline-flex',
        'align-items:center',
        'justify-content:center',
        'min-height:28px',
        'padding:0 9px',
        'border-radius:6px',
        'text-decoration:none',
        'font-weight:' + (isActive ? '700' : '600'),
        'font-variant-numeric:tabular-nums',
        'white-space:nowrap',
        'transition:background-color 120ms ease,color 120ms ease',
        'outline:none',
        isActive
          ? 'background:#F8FAFC;color:#0F172A;'
          : 'background:rgba(255,255,255,0.08);color:#F8FAFC;',
      ].join(';');
    }

    function attachFocusStyle(el, isActive) {
      el.addEventListener('focus', function () {
        el.style.boxShadow = '0 0 0 2px #38BDF8';
      });
      el.addEventListener('blur', function () {
        el.style.boxShadow = 'none';
      });
      el.addEventListener('mouseenter', function () {
        if (!isActive) {
          el.style.background = 'rgba(255,255,255,0.18)';
        }
      });
      el.addEventListener('mouseleave', function () {
        if (!isActive) {
          el.style.background = 'rgba(255,255,255,0.08)';
        }
      });
    }

    var galleryLink = document.createElement('a');
    galleryLink.href = '/';
    galleryLink.textContent = 'Gallery';
    var isGalleryActive = currentPath === '/';
    if (isGalleryActive) {
      galleryLink.setAttribute('aria-current', 'page');
    }
    styleLink(galleryLink, isGalleryActive);
    attachFocusStyle(galleryLink, isGalleryActive);
    linksWrap.appendChild(galleryLink);
    navLinks.push(galleryLink);

    concepts.forEach(function (concept) {
      var link = document.createElement('a');
      link.href = concept.path;
      link.textContent = concept.num;
      link.title = concept.num + ' — ' + concept.name;
      link.setAttribute('aria-label', 'Concept ' + concept.num + ': ' + concept.name);

      var targetPath = normalizePath(concept.path);
      var isActive = currentPath === targetPath;
      if (isActive) {
        link.setAttribute('aria-current', 'page');
      }
      styleLink(link, isActive);
      attachFocusStyle(link, isActive);
      linksWrap.appendChild(link);
      navLinks.push(link);
    });

    var toggleBtn = document.createElement('button');
    toggleBtn.type = 'button';
    toggleBtn.style.cssText = [
      'display:inline-flex',
      'align-items:center',
      'justify-content:center',
      'min-height:28px',
      'padding:0 10px',
      'border:1px solid rgba(255,255,255,0.22)',
      'border-radius:6px',
      'background:transparent',
      'color:#E2E8F0',
      'font:inherit',
      'font-weight:600',
      'cursor:pointer',
      'white-space:nowrap',
      'outline:none',
    ].join(';');

    toggleBtn.addEventListener('focus', function () {
      toggleBtn.style.boxShadow = '0 0 0 2px #38BDF8';
    });
    toggleBtn.addEventListener('blur', function () {
      toggleBtn.style.boxShadow = 'none';
    });
    toggleBtn.addEventListener('mouseenter', function () {
      toggleBtn.style.background = 'rgba(255,255,255,0.12)';
    });
    toggleBtn.addEventListener('mouseleave', function () {
      toggleBtn.style.background = 'transparent';
    });

    function applyCollapsed(collapsed) {
      linksWrap.style.display = collapsed ? 'none' : 'flex';
      toggleBtn.textContent = collapsed ? 'Concepts (1\u20136)' : 'Hide';
      toggleBtn.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
      toggleBtn.setAttribute(
        'aria-label',
        collapsed ? 'Show concept switcher (Concepts 1 to 6)' : 'Hide concept switcher'
      );
    }

    var collapsed = readCollapsedState();
    applyCollapsed(collapsed);

    toggleBtn.addEventListener('click', function () {
      collapsed = !collapsed;
      writeCollapsedState(collapsed);
      applyCollapsed(collapsed);
    });

    root.addEventListener('keydown', function (event) {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') {
        return;
      }
      var activeIndex = navLinks.indexOf(document.activeElement);
      if (activeIndex === -1) {
        return;
      }
      event.preventDefault();
      var delta = event.key === 'ArrowRight' ? 1 : -1;
      var nextIndex = (activeIndex + delta + navLinks.length) % navLinks.length;
      navLinks[nextIndex].focus();
    });

    root.appendChild(linksWrap);
    root.appendChild(toggleBtn);
    document.body.appendChild(root);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSwitcher);
  } else {
    initSwitcher();
  }
})();
