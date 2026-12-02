(function () {
  'use strict';

  function initMobileNav() {
    var btn = document.getElementById('mobile-menu-btn');
    var menu = document.getElementById('mobile-menu');
    var scrim = document.getElementById('mobile-menu-scrim');
    var iconOpen = document.getElementById('menu-icon-open');
    var iconClose = document.getElementById('menu-icon-close');
    if (!btn || !menu) return;

    function setOpen(open) {
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
      menu.classList.toggle('hidden', !open);
      if (scrim) scrim.classList.toggle('hidden', !open);
      if (iconOpen) iconOpen.classList.toggle('hidden', open);
      if (iconClose) iconClose.classList.toggle('hidden', !open);
    }

    btn.addEventListener('click', function () {
      var isOpen = btn.getAttribute('aria-expanded') === 'true';
      setOpen(!isOpen);
    });

    if (scrim) {
      scrim.addEventListener('click', function () {
        setOpen(false);
      });
    }

    menu.querySelectorAll('.mobile-nav-link').forEach(function (link) {
      link.addEventListener('click', function () {
        setOpen(false);
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        btn.focus();
      }
    });
  }

  function initPhilosophyFilter() {
    var filterBtns = Array.prototype.slice.call(document.querySelectorAll('[data-philosophy]'));
    var cards = Array.prototype.slice.call(document.querySelectorAll('[data-archetype-card]'));
    var parityCard = document.getElementById('archetype-parity-card');
    var countEl = document.getElementById('archetype-count');
    if (filterBtns.length === 0 || cards.length === 0) return;

    function applyFilter(selected) {
      var visibleCount = 0;

      cards.forEach(function (card) {
        var category = card.getAttribute('data-archetype-card');
        var show = selected === 'all' || category === selected;
        card.classList.toggle('hidden', !show);
        if (show) visibleCount += 1;
      });

      if (parityCard) {
        parityCard.classList.toggle('hidden', selected !== 'all');
      }

      filterBtns.forEach(function (btn) {
        var active = btn.getAttribute('data-philosophy') === selected;
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        btn.className = active
          ? 'vf-pill-tap px-4 py-2 text-body-sm font-medium bg-ink-primary text-ink-inverse border border-dark-frame'
          : 'vf-pill-tap px-4 py-2 text-body-sm font-medium bg-surface-subtle hover:bg-surface-muted text-ink-primary border border-subtle';
      });

      if (countEl) {
        countEl.textContent = 'Showing ' + visibleCount + ' of ' + cards.length + ' archetypes';
      }
    }

    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyFilter(btn.getAttribute('data-philosophy') || 'all');
      });
    });

    applyFilter('all');
  }

  document.addEventListener('DOMContentLoaded', function () {
    initMobileNav();
    initPhilosophyFilter();
  });
})();
