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

  var DEFAULT_VARIATIONS_2X = [
    {
      num: '2.1',
      name: 'Asymmetric Hardware Split',
      nameKm: 'តុបញ្ជរ POS បែងចែកឆ្វេងស្តាំ',
      path: '/concepts/02-1-tactile-counter/',
      accent: '#006AFF',
      bg: '#F7F5F2',
    },
    {
      num: '2.2',
      name: 'Left-Rail Counter Cockpit',
      nameKm: 'ផ្ទាំងបញ្ជារបារចំហៀង',
      path: '/concepts/02-2-night-terminal/',
      accent: '#006AFF',
      bg: '#F7F5F2',
    },
    {
      num: '2.3',
      name: 'Exposed-Grid Counter Ledger',
      nameKm: 'តារាងបញ្ជរក្រឡាច្បាស់ 01/05',
      path: '/concepts/02-3-swiss-audit/',
      accent: '#006AFF',
      bg: '#F7F5F2',
    },
    {
      num: '2.4',
      name: 'Centered Receipt Showcase',
      nameKm: 'បង្កាន់ដៃ 80mm នៅចំកណ្តាល',
      path: '/concepts/02-4-khmer-cafe/',
      accent: '#006AFF',
      bg: '#F7F5F2',
    },
    {
      num: '2.5',
      name: 'High-Density Bento Command',
      nameKm: 'ផ្ទាំងបញ្ជរប្រអប់ Bento',
      path: '/concepts/02-5-bento-cockpit/',
      accent: '#006AFF',
      bg: '#F7F5F2',
    },
  ];

  var SUBPAGES = ['index.html', 'demos.html', 'solutions.html', 'rollout.html', 'contact.html'];
  var VARIATION_PREFIX = /^\/concepts\/02-[1-5](?:-|\/|$)/;

  var STORAGE_KEY = 'bayon_switcher_collapsed';

  function normalizePath(pathname) {
    var clean = (pathname || '/').replace(/\/index\.html$/i, '/');
    if (!clean.endsWith('/')) {
      clean += '/';
    }
    return clean;
  }

  function currentSubpage(pathname) {
    var last = String(pathname || '/').split('/').pop().toLowerCase();
    return SUBPAGES.indexOf(last) !== -1 ? last : 'index.html';
  }

  function isVariationPath(pathname) {
    return VARIATION_PREFIX.test(pathname || '');
  }

  function readCollapsedState() {
    try {
      return window.sessionStorage.getItem(STORAGE_KEY) === '1';
    } catch (e) {
      return false;
    }
  }

  function writeCollapsedState(collapsed) {
    try {
      window.sessionStorage.setItem(STORAGE_KEY, collapsed ? '1' : '0');
    } catch (e) {
      // Ignore storage restrictions
    }
  }

  function initSwitcher() {
    if (!document.body || document.getElementById('bayon-concept-switcher')) {
      return;
    }

    var cfg = window.BAYON_CONFIG || {};
    var concepts = Array.isArray(cfg.concepts) && cfg.concepts.length ? cfg.concepts : DEFAULT_CONCEPTS;
    var variations =
      Array.isArray(cfg.variations2x) && cfg.variations2x.length ? cfg.variations2x : DEFAULT_VARIATIONS_2X;

    var rawPath = window.location.pathname;
    var variationMode = isVariationPath(rawPath);
    var subpage = currentSubpage(rawPath);
    var currentPath = normalizePath(rawPath);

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
        'gap:5px',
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

    function addPill(item, href, isActive, label) {
      var link = document.createElement('a');
      link.href = href;
      link.title = item.num + ' \u2014 ' + item.name + (item.nameKm ? ' (' + item.nameKm + ')' : '');
      link.setAttribute('aria-label', label);
      if (item.accent) {
        link.setAttribute('data-accent', item.accent);
      }
      if (item.bg) {
        link.setAttribute('data-bg', item.bg);
      }
      if (isActive) {
        link.setAttribute('aria-current', 'page');
      }
      styleLink(link, isActive);
      if (item.accent || item.bg) {
        var badge = document.createElement('span');
        badge.setAttribute('aria-hidden', 'true');
        badge.style.cssText = [
          'display:inline-block',
          'width:8px',
          'height:8px',
          'border-radius:9999px',
          'flex-shrink:0',
          'background:' + (item.accent || '#006AFF'),
          'box-shadow:0 0 0 1.5px ' + (item.bg || (isActive ? '#0F172A' : '#F8FAFC')),
        ].join(';');
        link.appendChild(badge);
      }
      link.appendChild(document.createTextNode(item.num));
      attachFocusStyle(link, isActive);
      linksWrap.appendChild(link);
      navLinks.push(link);
      return link;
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

    if (variationMode) {
      // Gallery | 02 | 2.1 2.2 2.3 2.4 2.5 | Hide  (subpage-preserving)
      var parent = null;
      concepts.forEach(function (c) {
        if (c.num === '02') {
          parent = c;
        }
      });
      if (parent) {
        addPill(parent, parent.path, false, 'Concept ' + parent.num + ': ' + parent.name);
      }
      variations.forEach(function (variation) {
        var isActive = currentPath.indexOf(normalizePath(variation.path)) === 0;
        addPill(
          variation,
          variation.path + subpage,
          isActive,
          'Variation ' + variation.num + ': ' + variation.name + ' (' + subpage + ')'
        );
      });
    } else {
      concepts.forEach(function (concept) {
        var isActive = currentPath === normalizePath(concept.path);
        addPill(concept, concept.path, isActive, 'Concept ' + concept.num + ': ' + concept.name);
      });
    }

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
      toggleBtn.textContent = collapsed
        ? variationMode
          ? 'Variations (2.1\u20132.5)'
          : 'Concepts (1\u20136)'
        : 'Hide';
      toggleBtn.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
      toggleBtn.setAttribute(
        'aria-label',
        collapsed
          ? variationMode
            ? 'Show concept switcher (Variations 2.1 to 2.5)'
            : 'Show concept switcher (Concepts 1 to 6)'
          : 'Hide concept switcher'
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
