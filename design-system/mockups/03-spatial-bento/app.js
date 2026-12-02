/* ============================================================================
   Vektor Foundry — Mockup 03: Spatial Bento Telemetry
   Plain-English Role Lens Switcher + Everyday Event Sync Simulator +
   GSAP 3.12.5 & Lenis 1.1.18 Choreography + Bottom Tech Team Constellation
   Canvas & Node Inspector + Team Pricing Estimator & Setup Form.
   ============================================================================ */

(() => {
  'use strict';

  const prefersReducedMotion = () =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const hasGSAP =
    typeof window.gsap !== 'undefined' &&
    typeof window.ScrollTrigger !== 'undefined';
  const hasLenis = typeof window.Lenis !== 'undefined';

  if (hasGSAP) {
    window.gsap.registerPlugin(window.ScrollTrigger);
  }

  // --------------------------------------------------------------------------
  // 1. Lenis Smooth Scroll + GSAP Ticker Sync
  // --------------------------------------------------------------------------
  let lenisInstance = null;

  if (hasLenis && !prefersReducedMotion()) {
    lenisInstance = new window.Lenis({
      duration: 1.05,
      smoothWheel: true,
    });

    if (hasGSAP) {
      lenisInstance.on('scroll', window.ScrollTrigger.update);
      window.gsap.ticker.add((time) => {
        lenisInstance.raf(time * 1000);
      });
      window.gsap.ticker.lagSmoothing(0);
    } else {
      const rafLoop = (time) => {
        lenisInstance.raf(time);
        requestAnimationFrame(rafLoop);
      };
      requestAnimationFrame(rafLoop);
    }
  }

  if (hasGSAP && document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      window.ScrollTrigger.refresh();
    });
  }

  // --------------------------------------------------------------------------
  // 2. Mobile Navigation Drawer (Escape key + scrim + focus return)
  // --------------------------------------------------------------------------
  const menuBtn = document.getElementById('mobile-menu-btn');
  const drawer = document.getElementById('mobile-drawer');
  const drawerScrim = document.getElementById('mobile-drawer-scrim');
  const drawerClose = document.getElementById('mobile-drawer-close');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  function openDrawer() {
    if (!drawer || !menuBtn) return;
    drawer.classList.remove('hidden');
    menuBtn.setAttribute('aria-expanded', 'true');
    if (drawerClose) drawerClose.focus();
  }

  function closeDrawer(restoreFocus = true) {
    if (!drawer || !menuBtn || drawer.classList.contains('hidden')) return;
    drawer.classList.add('hidden');
    menuBtn.setAttribute('aria-expanded', 'false');
    if (restoreFocus) menuBtn.focus();
  }

  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', () => {
      const expanded = menuBtn.getAttribute('aria-expanded') === 'true';
      if (expanded) closeDrawer(true);
      else openDrawer();
    });

    if (drawerClose) {
      drawerClose.addEventListener('click', () => closeDrawer(true));
    }

    if (drawerScrim) {
      drawerScrim.addEventListener('click', () => closeDrawer(true));
    }

    mobileLinks.forEach((link) => {
      link.addEventListener('click', () => closeDrawer(false));
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !drawer.classList.contains('hidden')) {
        closeDrawer(true);
      }
    });
  }

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;

      if (lenisInstance) {
        event.preventDefault();
        lenisInstance.scrollTo(target, { offset: -64 });
      }
    });
  });

  // --------------------------------------------------------------------------
  // 3. Cursor-Tracked 1px Radial Border Sheen (zero box-shadow)
  // --------------------------------------------------------------------------
  const bentoTiles = document.querySelectorAll('.vf-bento-tile');
  const canHoverFine = window.matchMedia(
    '(hover: hover) and (pointer: fine)'
  ).matches;

  if (canHoverFine && !prefersReducedMotion()) {
    bentoTiles.forEach((tile) => {
      tile.addEventListener('pointermove', (event) => {
        const rect = tile.getBoundingClientRect();
        const x = Math.round(event.clientX - rect.left);
        const y = Math.round(event.clientY - rect.top);
        tile.style.setProperty('--mx', `${x}px`);
        tile.style.setProperty('--my', `${y}px`);
      });

      tile.addEventListener('pointerleave', () => {
        tile.style.setProperty('--mx', '-999px');
        tile.style.setProperty('--my', '-999px');
      });
    });
  }

  // --------------------------------------------------------------------------
  // 4. GSAP Outcome Counters + Scroll-Velocity Tilt & Perspective Bento Unfold
  // --------------------------------------------------------------------------
  const outcomeCounters = document.querySelectorAll('[data-count-to]');

  function formatCounterValue(value, decimals, suffix) {
    return `${value.toFixed(decimals)}${suffix}`;
  }

  function animateCounter(el) {
    if (el.dataset.counted === 'true') return;
    el.dataset.counted = 'true';

    const target = Number.parseFloat(el.dataset.countTo || '0');
    const decimals = Number.parseInt(el.dataset.decimals || '0', 10);
    const suffix = el.dataset.suffix || '';

    if (prefersReducedMotion()) {
      el.textContent = formatCounterValue(target, decimals, suffix);
      return;
    }

    if (hasGSAP) {
      const proxy = { val: 0 };
      window.gsap.to(proxy, {
        val: target,
        duration: 0.9,
        ease: 'power3.out',
        onUpdate: () => {
          el.textContent = formatCounterValue(proxy.val, decimals, suffix);
        },
        onComplete: () => {
          el.textContent = formatCounterValue(target, decimals, suffix);
        },
      });
      return;
    }

    const duration = 850;
    const startTime = performance.now();
    function tick(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = formatCounterValue(target * eased, decimals, suffix);
      if (progress < 1) requestAnimationFrame(tick);
      else el.textContent = formatCounterValue(target, decimals, suffix);
    }
    requestAnimationFrame(tick);
  }

  if (prefersReducedMotion()) {
    outcomeCounters.forEach(animateCounter);
  } else if (hasGSAP) {
    outcomeCounters.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95) {
        animateCounter(el);
      } else {
        window.ScrollTrigger.create({
          trigger: el,
          start: 'top 92%',
          once: true,
          onEnter: () => animateCounter(el),
        });
      }
    });

    const mm = window.gsap.matchMedia();
    mm.add(
      '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
      () => {
        const gsap = window.gsap;
        const ScrollTrigger = window.ScrollTrigger;

        gsap.from('.vf-bento-row-1', {
          transformPerspective: 1200,
          rotationX: 4,
          y: 16,
          duration: 0.55,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform',
        });

        gsap.utils.toArray('.vf-bento-scrub').forEach((tile) => {
          gsap.fromTo(
            tile,
            {
              transformPerspective: 1200,
              rotationX: 6,
              y: 24,
              scale: 0.985,
            },
            {
              rotationX: 0,
              y: 0,
              scale: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: tile,
                start: 'top 96%',
                end: 'top 58%',
                scrub: 0.6,
              },
            }
          );
        });

        const bentoGrid = document.getElementById('bento-mosaic');
        let cleanupScrollEnd = null;

        if (bentoGrid) {
          const skewTo = gsap.quickTo(bentoGrid, 'skewY', {
            duration: 0.25,
            ease: 'power3.out',
          });

          ScrollTrigger.create({
            trigger: bentoGrid,
            start: 'top bottom',
            end: 'bottom top',
            onUpdate(self) {
              const clamped = gsap.utils.clamp(
                -1.8,
                1.8,
                self.getVelocity() / -240
              );
              skewTo(clamped);
            },
            onLeave: () => skewTo(0),
            onLeaveBack: () => skewTo(0),
          });

          const resetSkew = () => skewTo(0);
          ScrollTrigger.addEventListener('scrollEnd', resetSkew);
          cleanupScrollEnd = () =>
            ScrollTrigger.removeEventListener('scrollEnd', resetSkew);
        }

        return () => {
          if (cleanupScrollEnd) cleanupScrollEnd();
        };
      }
    );
  } else {
    outcomeCounters.forEach(animateCounter);
  }

  // --------------------------------------------------------------------------
  // 5. Interactive Action #1 — "Pick Your Role" Lens Switcher
  // --------------------------------------------------------------------------
  const ROLE_LENSES = {
    owner: {
      heading: 'Owner Morning Brief · Today at 8:00 AM',
      pill: 'All 4 Teams Synced',
      pillTone: 'success',
      summary:
        'Your open approvals, shipment progress, and cleared customer payments line up automatically before the workday begins.',
      cards: [
        {
          badge: '2 Waiting',
          badgeClass: 'bg-accent-soft text-accent-ink',
          value: '$18,400',
          valueClass: 'text-ink-primary',
          note: 'Two repeat client quotes ready for one-tap sign-off.',
        },
        {
          badge: '1 Low Item',
          badgeClass: 'bg-status-warning-soft text-status-warning-ink',
          value: '14 On Track',
          valueClass: 'text-ink-primary',
          note: 'Shipping boxes flagged early so restock ships today.',
        },
        {
          badge: 'Cleared',
          badgeClass: 'bg-status-success-soft text-status-success-ink',
          value: '$42,150',
          valueClass: 'text-status-success-ink',
          note: 'Every bank deposit matched to its customer order.',
        },
      ],
    },
    ops: {
      heading: 'Operations Morning Brief · Today at 8:00 AM',
      pill: 'Warehouse & Dispatch Live',
      pillTone: 'accent',
      summary:
        'See rush dispatches waiting on approval, live shelf counts across locations, and vendor deliveries cleared to receive.',
      cards: [
        {
          badge: '1 Rush Order',
          badgeClass: 'bg-status-warning-soft text-status-warning-ink',
          value: 'Same-Day',
          valueClass: 'text-ink-primary',
          note: 'Northside clinic priority pack queued at Dock 2.',
        },
        {
          badge: 'Restock Sent',
          badgeClass: 'bg-accent-soft text-accent-ink',
          value: '3 Trucks Out',
          valueClass: 'text-ink-primary',
          note: 'Packaging tape at 14% — supplier reorder auto-drafted.',
        },
        {
          badge: 'Cleared to Ship',
          badgeClass: 'bg-status-success-soft text-status-success-ink',
          value: 'PO #408',
          valueClass: 'text-status-success-ink',
          note: 'Invoice settled so inbound stock releases on arrival.',
        },
      ],
    },
    finance: {
      heading: 'Finance Morning Brief · Today at 8:00 AM',
      pill: 'Books Balanced · 0 Duplicates',
      pillTone: 'success',
      summary:
        'Every shipped order, supplier bill, and bank deposit reconciles automatically with a clean approval trail.',
      cards: [
        {
          badge: 'All Clear',
          badgeClass: 'bg-status-success-soft text-status-success-ink',
          value: '0 Unapproved',
          valueClass: 'text-status-success-ink',
          note: 'Zero unbudgeted expenses or unsigned vendor bills.',
        },
        {
          badge: '100% Matched',
          badgeClass: 'bg-accent-soft text-accent-ink',
          value: '14 / 14 Slips',
          valueClass: 'text-ink-primary',
          note: 'Every packing slip links directly to its customer invoice.',
        },
        {
          badge: 'Reconciled',
          badgeClass: 'bg-status-success-soft text-status-success-ink',
          value: '$42,150',
          valueClass: 'text-status-success-ink',
          note: 'Zero duplicate charges and 0 overdue follow-ups.',
        },
      ],
    },
  };

  const roleTablist = document.getElementById('role-tablist');
  const roleIndicator = document.getElementById('role-tab-indicator');
  const roleTabs = roleTablist
    ? Array.from(roleTablist.querySelectorAll('[role="tab"]'))
    : [];
  const roleBriefHeading = document.getElementById('role-brief-heading');
  const roleBriefPill = document.getElementById('role-brief-pill');
  const roleBriefSummary = document.getElementById('role-brief-summary');
  const roleMiniCards = document.getElementById('role-mini-cards');

  let activeRole = 'owner';

  function positionSlidingIndicator(indicator, tab) {
    if (!indicator || !tab) return;
    indicator.style.width = `${tab.offsetWidth}px`;
    indicator.style.transform = `translateX(${tab.offsetLeft}px)`;
  }

  function applyRoleLens(roleKey) {
    const data = ROLE_LENSES[roleKey];
    if (!data) return;
    activeRole = roleKey;

    roleTabs.forEach((tab) => {
      const selected = tab.dataset.role === roleKey;
      tab.setAttribute('aria-selected', selected ? 'true' : 'false');
      tab.classList.toggle('text-ink-primary', selected);
      tab.classList.toggle('text-ink-secondary', !selected);
      if (selected) positionSlidingIndicator(roleIndicator, tab);
    });

    if (roleBriefHeading) roleBriefHeading.textContent = data.heading;
    if (roleBriefSummary) roleBriefSummary.textContent = data.summary;
    if (roleBriefPill) {
      roleBriefPill.textContent = data.pill;
      roleBriefPill.className =
        data.pillTone === 'accent'
          ? 'inline-flex items-center gap-1.5 rounded-pill bg-accent-soft border border-accent-border px-2.5 py-1 ds-mono-micro text-accent-ink'
          : 'inline-flex items-center gap-1.5 rounded-pill bg-status-success-soft border border-status-success-border px-2.5 py-1 ds-mono-micro text-status-success-ink';
    }

    data.cards.forEach((card, idx) => {
      const num = idx + 1;
      const badgeEl = document.getElementById(`role-card-${num}-badge`);
      const valueEl = document.getElementById(`role-card-${num}-value`);
      const noteEl = document.getElementById(`role-card-${num}-note`);

      if (badgeEl) {
        badgeEl.textContent = card.badge;
        badgeEl.className = `ds-mono-micro px-2 py-0.5 rounded-pill ${card.badgeClass}`;
      }
      if (valueEl) {
        valueEl.textContent = card.value;
        valueEl.className = `font-mono text-heading-2 font-medium ds-tabular mt-2 ${card.valueClass}`;
      }
      if (noteEl) noteEl.textContent = card.note;
    });

    if (hasGSAP && roleMiniCards && !prefersReducedMotion()) {
      window.gsap.fromTo(
        roleMiniCards.children,
        { y: 8, opacity: 0.72 },
        {
          y: 0,
          opacity: 1,
          duration: 0.3,
          stagger: 0.05,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        }
      );
    }
  }

  if (roleTablist && roleTabs.length > 0) {
    const initialRoleTab =
      roleTabs.find((t) => t.getAttribute('aria-selected') === 'true') ||
      roleTabs[0];
    positionSlidingIndicator(roleIndicator, initialRoleTab);

    window.addEventListener('resize', () => {
      const current =
        roleTabs.find((t) => t.dataset.role === activeRole) || roleTabs[0];
      positionSlidingIndicator(roleIndicator, current);
    });

    roleTabs.forEach((tab, index) => {
      tab.addEventListener('click', () => {
        applyRoleLens(tab.dataset.role || 'owner');
      });

      tab.addEventListener('keydown', (event) => {
        let nextIndex = null;
        if (event.key === 'ArrowRight')
          nextIndex = (index + 1) % roleTabs.length;
        else if (event.key === 'ArrowLeft')
          nextIndex = (index - 1 + roleTabs.length) % roleTabs.length;
        else if (event.key === 'Home') nextIndex = 0;
        else if (event.key === 'End') nextIndex = roleTabs.length - 1;

        if (nextIndex !== null) {
          event.preventDefault();
          const nextTab = roleTabs[nextIndex];
          nextTab.focus();
          applyRoleLens(nextTab.dataset.role || 'owner');
        }
      });
    });
  }

  // --------------------------------------------------------------------------
  // 6. Interactive Action #2 — "Simulate an Everyday Event" Sync Simulator
  // --------------------------------------------------------------------------
  const eventTriggers = document.querySelectorAll('.event-trigger-btn');
  const eventResetBtn = document.getElementById('event-reset-btn');
  const liveFeedList = document.getElementById('live-activity-feed');
  const feedCountBadge = document.getElementById('feed-count-badge');

  const deptSales = document.getElementById('dept-sales');
  const deptSalesPill = document.getElementById('dept-sales-pill');
  const deptSalesCopy = document.getElementById('dept-sales-copy');

  const deptStock = document.getElementById('dept-stock');
  const deptStockPill = document.getElementById('dept-stock-pill');
  const deptStockCopy = document.getElementById('dept-stock-copy');

  const deptFinance = document.getElementById('dept-finance');
  const deptFinancePill = document.getElementById('dept-finance-pill');
  const deptFinanceCopy = document.getElementById('dept-finance-copy');

  const INITIAL_FEED_HTML = liveFeedList ? liveFeedList.innerHTML : '';
  let eventTotalCount = 3;

  function setDeptCardState(card, pill, copy, tone, pillText, copyText) {
    if (!card || !pill || !copy) return;
    const toneMap = {
      default: {
        card: 'rounded-lg border border-subtle bg-surface-subtle p-5 transition-colors',
        pill: 'ds-mono-micro px-2.5 py-1 rounded-pill bg-surface-base border border-subtle text-ink-secondary',
      },
      accent: {
        card: 'rounded-lg border border-accent-border bg-accent-soft p-5 transition-colors',
        pill: 'ds-mono-micro px-2.5 py-1 rounded-pill bg-surface-base border border-accent-border text-accent-ink',
      },
      success: {
        card: 'rounded-lg border border-status-success-border bg-status-success-soft p-5 transition-colors',
        pill: 'ds-mono-micro px-2.5 py-1 rounded-pill bg-surface-base border border-status-success-border text-status-success-ink',
      },
      warning: {
        card: 'rounded-lg border border-status-warning-border bg-status-warning-soft p-5 transition-colors',
        pill: 'ds-mono-micro px-2.5 py-1 rounded-pill bg-surface-base border border-status-warning-border text-status-warning-ink',
      },
    };
    const style = toneMap[tone] || toneMap.default;
    card.className = style.card;
    pill.className = style.pill;
    pill.textContent = pillText;
    copy.textContent = copyText;
  }

  function prependFeedRow(title, subtitle, timeLabel, colorClass) {
    if (!liveFeedList) return;
    const li = document.createElement('li');
    li.className =
      'flex items-start justify-between gap-3 pb-3 border-b border-inverse';

    const textWrap = document.createElement('div');
    const titleEl = document.createElement('span');
    titleEl.className = 'font-medium text-ink-inverse block';
    titleEl.textContent = title;

    const subEl = document.createElement('span');
    subEl.className = 'text-ink-inverse-muted';
    subEl.textContent = subtitle;

    textWrap.appendChild(titleEl);
    textWrap.appendChild(subEl);

    const timeEl = document.createElement('span');
    timeEl.className = `ds-mono-micro shrink-0 ds-tabular ${colorClass}`;
    timeEl.textContent = timeLabel;

    li.appendChild(textWrap);
    li.appendChild(timeEl);

    liveFeedList.prepend(li);
    while (liveFeedList.children.length > 4) {
      liveFeedList.removeChild(liveFeedList.lastElementChild);
    }

    eventTotalCount += 1;
    if (feedCountBadge) {
      feedCountBadge.textContent = `${eventTotalCount} Events Today`;
    }

    if (hasGSAP && !prefersReducedMotion()) {
      window.gsap.fromTo(
        li,
        { y: -10, opacity: 0.2 },
        {
          y: 0,
          opacity: 1,
          duration: 0.32,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        }
      );
    }
  }

  function triggerEverydayEvent(type) {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const stamp = `${hh}:${mm}`;

    if (type === 'reorder') {
      setDeptCardState(
        deptSales,
        deptSalesPill,
        deptSalesCopy,
        'accent',
        'New Order · +$3,200',
        'Oakridge Supply reorder confirmed; pick ticket queued for warehouse automatically.'
      );
      setDeptCardState(
        deptStock,
        deptStockPill,
        deptStockCopy,
        'success',
        'Reserved · 24 Units',
        'Warehouse shelf count reserved right away so nothing gets oversold.'
      );
      setDeptCardState(
        deptFinance,
        deptFinancePill,
        deptFinanceCopy,
        'accent',
        'Draft Invoice Ready',
        'Invoice #4105 prepared from order line items with zero re-typing.'
      );
      prependFeedRow(
        'Customer Reorder · $3,200',
        'Stock reserved & draft invoice queued across 3 teams',
        stamp,
        'text-accent-on-dark'
      );
    } else if (type === 'lowstock') {
      setDeptCardState(
        deptSales,
        deptSalesPill,
        deptSalesCopy,
        'warning',
        'Lead Time Updated',
        'Sales quotes automatically show 2-day restock window for heavy cartons.'
      );
      setDeptCardState(
        deptStock,
        deptStockPill,
        deptStockCopy,
        'warning',
        'Alert · 14% Remaining',
        'Low inventory warning triggered early; supplier restock PO waiting for 1-tap approval.'
      );
      setDeptCardState(
        deptFinance,
        deptFinancePill,
        deptFinanceCopy,
        'default',
        'Restock Budget Checked',
        'Supplier pricing matches last approved purchase order ($1,180).'
      );
      prependFeedRow(
        'Low Inventory Warning · Cartons',
        'Restock drafted & sales delivery dates updated automatically',
        stamp,
        'text-status-warning-on-dark'
      );
    } else if (type === 'paid') {
      setDeptCardState(
        deptSales,
        deptSalesPill,
        deptSalesCopy,
        'success',
        'Account Cleared',
        'Customer marked in good standing for instant next-order shipping.'
      );
      setDeptCardState(
        deptStock,
        deptStockPill,
        deptStockCopy,
        'success',
        'Hold Lifted · Ready',
        'Outbound order #812 cleared for afternoon courier pickup.'
      );
      setDeptCardState(
        deptFinance,
        deptFinancePill,
        deptFinanceCopy,
        'success',
        'Paid · +$6,850 Cleared',
        'Bank transfer matched to Invoice #4098 with zero duplicate entries.'
      );
      prependFeedRow(
        'Invoice #4098 Paid · $6,850',
        'Payment matched, order released to dock, books balanced',
        stamp,
        'text-status-success-on-dark'
      );
    }
  }

  eventTriggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      triggerEverydayEvent(btn.dataset.eventType || 'reorder');
    });
  });

  if (eventResetBtn) {
    eventResetBtn.addEventListener('click', () => {
      if (liveFeedList) liveFeedList.innerHTML = INITIAL_FEED_HTML;
      eventTotalCount = 3;
      if (feedCountBadge) feedCountBadge.textContent = '3 Events Today';
      setDeptCardState(
        deptSales,
        deptSalesPill,
        deptSalesCopy,
        'default',
        'Steady · 14 Active',
        'Repeat order quotes and customer sign-offs flow straight to packing without manual re-entry.'
      );
      setDeptCardState(
        deptStock,
        deptStockPill,
        deptStockCopy,
        'default',
        'Stocked · 2 Locations',
        'Counts adjust automatically on every new order and raise early alerts before shelves run dry.'
      );
      setDeptCardState(
        deptFinance,
        deptFinancePill,
        deptFinanceCopy,
        'default',
        'Matched · $42,150',
        'Invoices generate from confirmed shipments and mark paid the second funds clear.'
      );
    });
  }

  // --------------------------------------------------------------------------
  // 7. Bottom "For Your Tech Team" — 2x-DPI Force-Directed Constellation Canvas
  // --------------------------------------------------------------------------
  const constellationCanvas = document.getElementById('vf-constellation-canvas');
  const constellationFilterLabel = document.getElementById(
    'constellation-filter-label'
  );

  const constellation = {
    filter: 'all',
    bursts: [],
    triggerBurst: () => {},
    setFilter: () => {},
  };

  if (constellationCanvas && constellationCanvas.getContext) {
    const ctx = constellationCanvas.getContext('2d');
    const SEED_NODES = [
      { id: 'hub', cat: 'hub', rx: 0.5, ry: 0.5, r: 5.5, phase: 0.0, color: '#FFFFFF' },
      { id: 'r1', cat: 'router', rx: 0.22, ry: 0.28, r: 4.2, phase: 0.7, color: '#60A5FA' },
      { id: 'r2', cat: 'router', rx: 0.36, ry: 0.76, r: 4.0, phase: 1.4, color: '#006AFF' },
      { id: 'r3', cat: 'router', rx: 0.66, ry: 0.24, r: 4.2, phase: 2.1, color: '#FBBF24' },
      { id: 'r4', cat: 'router', rx: 0.8, ry: 0.66, r: 4.0, phase: 2.9, color: '#60A5FA' },
      { id: 'c1', cat: 'cache', rx: 0.14, ry: 0.62, r: 4.0, phase: 3.6, color: '#4ADE80' },
      { id: 'c2', cat: 'cache', rx: 0.42, ry: 0.2, r: 3.8, phase: 4.3, color: '#4ADE80' },
      { id: 'c3', cat: 'cache', rx: 0.64, ry: 0.78, r: 4.2, phase: 5.0, color: '#60A5FA' },
      { id: 'c4', cat: 'cache', rx: 0.86, ry: 0.32, r: 4.0, phase: 5.7, color: '#4ADE80' },
      { id: 'c5', cat: 'cache', rx: 0.28, ry: 0.48, r: 3.5, phase: 1.1, color: '#FBBF24' },
    ];

    const EDGES = [
      [0, 1], [0, 2], [0, 3], [0, 4], [0, 6], [0, 7], [0, 9],
      [1, 6], [1, 9], [2, 5], [2, 9], [3, 6], [3, 8], [4, 7], [4, 8], [5, 9],
    ];

    const nodes = SEED_NODES.map((n) => ({
      ...n,
      x: 160,
      y: 96,
      vx: 0,
      vy: 0,
      initialized: false,
    }));

    const packets = EDGES.map((edge, idx) => ({
      edgeIdx: idx,
      t: (idx * 0.17) % 1,
      speed: 0.0065 + (idx % 4) * 0.0018,
      color: idx % 3 === 0 ? '#006AFF' : idx % 3 === 1 ? '#4ADE80' : '#FBBF24',
    }));

    let width = 320;
    let height = 192;
    let pointerX = -999;
    let pointerY = -999;
    let pointerActive = false;
    let isCanvasVisible = false;
    let rafId = null;
    let tickTime = 0;

    function syncSize() {
      const rect = constellationCanvas.getBoundingClientRect();
      const nextW = Math.max(
        240,
        Math.round(rect.width || constellationCanvas.clientWidth || 320)
      );
      const nextH = Math.max(
        140,
        Math.round(rect.height || constellationCanvas.clientHeight || 192)
      );
      width = nextW;
      height = nextH;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      constellationCanvas.width = Math.round(width * dpr);
      constellationCanvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      nodes.forEach((n) => {
        if (!n.initialized) {
          n.x = n.rx * width;
          n.y = n.ry * height;
          n.initialized = true;
        }
      });
    }

    function nodeMatchesFilter(node) {
      if (constellation.filter === 'all') return true;
      if (node.cat === 'hub') return true;
      return node.cat === constellation.filter;
    }

    function stepPhysics() {
      tickTime += 0.022;

      nodes.forEach((n, idx) => {
        const orbitX = idx === 0 ? 0 : Math.cos(tickTime + n.phase) * 10;
        const orbitY = idx === 0 ? 0 : Math.sin(tickTime * 1.15 + n.phase) * 7;
        const anchorX = n.rx * width + orbitX;
        const anchorY = n.ry * height + orbitY;

        n.vx += (anchorX - n.x) * 0.04;
        n.vy += (anchorY - n.y) * 0.04;

        if (pointerActive) {
          const dx = pointerX - n.x;
          const dy = pointerY - n.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 8 && dist < 96) {
            const pull = (1 - dist / 96) * 0.55;
            n.vx += (dx / dist) * pull;
            n.vy += (dy / dist) * pull;
          }
        }

        for (let j = idx + 1; j < nodes.length; j += 1) {
          const other = nodes[j];
          const dx = n.x - other.x;
          const dy = n.y - other.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 0.1 && dist < 34) {
            const push = (34 - dist) * 0.015;
            const nx = (dx / dist) * push;
            const ny = (dy / dist) * push;
            n.vx += nx;
            n.vy += ny;
            other.vx -= nx;
            other.vy -= ny;
          }
        }

        n.vx *= 0.84;
        n.vy *= 0.84;
        n.x = Math.max(14, Math.min(width - 14, n.x + n.vx));
        n.y = Math.max(14, Math.min(height - 14, n.y + n.vy));
      });

      const hasActiveBurst = constellation.bursts.length > 0;
      packets.forEach((p) => {
        p.t += p.speed * (hasActiveBurst ? 2.2 : 1);
        if (p.t >= 1) p.t -= 1;
      });

      for (let i = constellation.bursts.length - 1; i >= 0; i -= 1) {
        const b = constellation.bursts[i];
        b.radius += 3.8;
        b.alpha -= 0.016;
        if (b.alpha <= 0) constellation.bursts.splice(i, 1);
      }
    }

    function drawFrame() {
      ctx.clearRect(0, 0, width, height);

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
      ctx.lineWidth = 1;
      for (let x = 32; x < width; x += 32) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 32; y < height; y += 32) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      EDGES.forEach(([aIdx, bIdx]) => {
        const a = nodes[aIdx];
        const b = nodes[bIdx];
        const active = nodeMatchesFilter(a) && nodeMatchesFilter(b);

        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = active
          ? 'rgba(255, 255, 255, 0.22)'
          : 'rgba(255, 255, 255, 0.06)';
        ctx.lineWidth = 1;
        ctx.stroke();
      });

      if (pointerActive) {
        nodes.forEach((n) => {
          const dist = Math.hypot(pointerX - n.x, pointerY - n.y);
          if (dist < 85 && nodeMatchesFilter(n)) {
            ctx.beginPath();
            ctx.moveTo(pointerX, pointerY);
            ctx.lineTo(n.x, n.y);
            ctx.strokeStyle = 'rgba(96, 165, 250, 0.35)';
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        });
      }

      constellation.bursts.forEach((b) => {
        const progress = Math.min(1, b.radius / Math.max(width * 0.7, 180));
        const strokeColor =
          progress < 0.45
            ? `rgba(255, 138, 91, ${Math.max(0, b.alpha).toFixed(2)})`
            : `rgba(74, 222, 128, ${Math.max(0, b.alpha).toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2);
        ctx.strokeStyle = strokeColor;
        ctx.lineWidth = 1.6;
        ctx.stroke();
      });

      packets.forEach((p) => {
        const [aIdx, bIdx] = EDGES[p.edgeIdx];
        const a = nodes[aIdx];
        const b = nodes[bIdx];
        const active = nodeMatchesFilter(a) && nodeMatchesFilter(b);
        if (!active) return;

        const px = a.x + (b.x - a.x) * p.t;
        const py = a.y + (b.y - a.y) * p.t;

        ctx.beginPath();
        ctx.arc(px, py, 2.2, 0, Math.PI * 2);
        ctx.fillStyle = constellation.bursts.length > 0 ? '#FF8A5B' : p.color;
        ctx.fill();
      });

      nodes.forEach((n) => {
        const active = nodeMatchesFilter(n);
        ctx.globalAlpha = active ? 1 : 0.22;

        if (n.cat === 'hub') {
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r + 4, 0, Math.PI * 2);
          ctx.strokeStyle = 'rgba(0, 106, 255, 0.65)';
          ctx.lineWidth = 1.4;
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = n.color;
        ctx.fill();

        ctx.globalAlpha = 1;
      });
    }

    function renderLoop() {
      if (!isCanvasVisible || prefersReducedMotion()) {
        rafId = null;
        return;
      }
      stepPhysics();
      drawFrame();
      rafId = requestAnimationFrame(renderLoop);
    }

    function startLoop() {
      if (prefersReducedMotion()) {
        syncSize();
        drawFrame();
        return;
      }
      if (!rafId && isCanvasVisible) {
        rafId = requestAnimationFrame(renderLoop);
      }
    }

    constellation.triggerBurst = (originX, originY) => {
      const bx = typeof originX === 'number' ? originX : width * 0.5;
      const by = typeof originY === 'number' ? originY : height * 0.5;
      constellation.bursts.push({ x: bx, y: by, radius: 6, alpha: 0.92 });
      if (prefersReducedMotion()) drawFrame();
    };

    constellation.setFilter = (filter) => {
      constellation.filter = filter;
      if (constellationFilterLabel) {
        const labels = {
          all: 'Plane: All Nodes',
          router: 'Plane: LLM Router',
          cache: 'Plane: Edge Cache',
        };
        constellationFilterLabel.textContent = labels[filter] || labels.all;
      }
      drawFrame();
    };

    syncSize();
    drawFrame();

    if ('ResizeObserver' in window) {
      const ro = new ResizeObserver(() => {
        syncSize();
        drawFrame();
      });
      ro.observe(constellationCanvas);
    }

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            isCanvasVisible = entry.isIntersecting;
            if (isCanvasVisible) {
              syncSize();
              drawFrame();
              startLoop();
            }
          });
        },
        { threshold: 0.02 }
      );
      io.observe(constellationCanvas);
    } else {
      isCanvasVisible = true;
      startLoop();
    }

    if (canHoverFine) {
      constellationCanvas.addEventListener('pointermove', (event) => {
        const rect = constellationCanvas.getBoundingClientRect();
        pointerX = event.clientX - rect.left;
        pointerY = event.clientY - rect.top;
        pointerActive = true;
      });

      constellationCanvas.addEventListener('pointerleave', () => {
        pointerActive = false;
      });
    }

    constellationCanvas.addEventListener('click', (event) => {
      const rect = constellationCanvas.getBoundingClientRect();
      constellation.triggerBurst(
        event.clientX - rect.left,
        event.clientY - rect.top
      );
    });
  }

  // --------------------------------------------------------------------------
  // 8. Bottom "For Your Tech Team" — Pipeline Filter & Node Inspector
  // --------------------------------------------------------------------------
  const PIPELINE_NODES = {
    ingress: {
      name: 'Ingress Edge Gate',
      category: 'cache',
      badge: 'Healthy · Active',
      meta: 'VF-ING-01 · Anycast TLS + QUIC Termination',
      summary:
        'Terminates encrypted client sync streams at the nearest PoP and verifies tenant JWT capability tokens before routing into the orchestration graph.',
      latency: '1.8 ms',
      throughput: '142k req/s',
      queue: '0.4%',
      efficiency: '99.94%',
      protocol: 'quic-0rtt',
      digest: '0x84a2..f91c',
    },
    router: {
      name: 'Semantic LLM Router',
      category: 'router',
      badge: 'Routing · Speculative',
      meta: 'VF-RTR-02 · iad-east · Intent Classifier',
      summary:
        'Dispatches prompt graphs across frontier and quantized edge models using latency-aware speculative routing and deterministic schema validation.',
      latency: '6.4 ms',
      throughput: '88k req/s',
      queue: '1.2%',
      efficiency: '97.80%',
      protocol: 'grpc-stream',
      digest: '0x3c19..b04e',
    },
    guardrail: {
      name: 'Policy Guardrail Eval',
      category: 'router',
      badge: 'Enforced · Zero Bypass',
      meta: 'VF-GRD-03 · fra-central · Schema & PII Filter',
      summary:
        'Evaluates tool-call arguments, egress permissions, and tenant policy constraints inline before any external side effect executes.',
      latency: '3.1 ms',
      throughput: '76k req/s',
      queue: '0.6%',
      efficiency: '99.98%',
      protocol: 'wasm-policy',
      digest: '0x71d8..42aa',
    },
    sandbox: {
      name: 'MicroVM Tool Sandbox',
      category: 'router',
      badge: 'Isolated · Firecracker',
      meta: 'VF-SBX-04 · sin-edge · Ephemeral Worker Pool',
      summary:
        'Executes untrusted code and API tool invocations inside snapshot-warmed microVMs with strict memory ceilings and deterministic replay capture.',
      latency: '9.2 ms',
      throughput: '64k req/s',
      queue: '2.1%',
      efficiency: '98.50%',
      protocol: 'vsock-rpc',
      digest: '0x55e0..19bc',
    },
    crdt: {
      name: 'CRDT State Cache',
      category: 'cache',
      badge: 'Synced · 14 ms p99',
      meta: 'VF-CRD-05 · nrt-edge · OPFS + SQLite WAL',
      summary:
        'Maintains convergent local-first state deltas across offline clients and edge shards with automatic conflict-free merge resolution.',
      latency: '2.3 ms',
      throughput: '190k req/s',
      queue: '0.2%',
      efficiency: '99.42%',
      protocol: 'crdt-delta',
      digest: '0x19f4..c308',
    },
    audit: {
      name: 'Immutable Audit Sink',
      category: 'cache',
      badge: 'Committed · WORM',
      meta: 'VF-AUD-06 · multi-wal · Cryptographic Log',
      summary:
        'Streams signed execution traces and state mutation hashes into append-only regional cold storage for 30-day instant deterministic replay.',
      latency: '4.0 ms',
      throughput: '115k req/s',
      queue: '0.5%',
      efficiency: '100.0%',
      protocol: 'merkle-wal',
      digest: '0x9f4c..e81b',
    },
  };

  const tablist = document.getElementById('pipeline-tablist');
  const tabIndicator = document.getElementById('pipeline-tab-indicator');
  const filterTabs = tablist
    ? Array.from(tablist.querySelectorAll('[role="tab"]'))
    : [];
  const nodeButtons = Array.from(
    document.querySelectorAll('#pipeline-nodes-grid [data-node-id]')
  );
  const burstTrigger = document.getElementById('burst-trigger');

  const inspectorName = document.getElementById('inspector-name');
  const inspectorBadge = document.getElementById('inspector-badge');
  const inspectorMeta = document.getElementById('inspector-meta');
  const inspectorSummary = document.getElementById('inspector-summary');
  const inspectorLatency = document.getElementById('inspector-latency');
  const inspectorThroughput = document.getElementById('inspector-throughput');
  const inspectorQueue = document.getElementById('inspector-queue');
  const inspectorEfficiency = document.getElementById('inspector-efficiency');
  const inspectorTrace = document.getElementById('inspector-trace');
  const inspectorNextBtn = document.getElementById('inspector-next-btn');

  let activeFilter = 'all';
  let activeNodeId = 'ingress';
  let burstCounter = 0;

  function updateInspector(nodeId, burstActive = false) {
    const data = PIPELINE_NODES[nodeId];
    if (!data) return;
    activeNodeId = nodeId;

    if (inspectorName) inspectorName.textContent = data.name;
    if (inspectorBadge)
      inspectorBadge.textContent = burstActive
        ? 'Burst Verified · Active'
        : data.badge;
    if (inspectorMeta) inspectorMeta.textContent = data.meta;
    if (inspectorSummary) inspectorSummary.textContent = data.summary;
    if (inspectorLatency) inspectorLatency.textContent = data.latency;
    if (inspectorThroughput) inspectorThroughput.textContent = data.throughput;
    if (inspectorQueue) inspectorQueue.textContent = data.queue;
    if (inspectorEfficiency) inspectorEfficiency.textContent = data.efficiency;

    if (inspectorTrace) {
      const seq = 4810 + burstCounter;
      inspectorTrace.textContent = JSON.stringify(
        {
          node: data.meta.split(' · ')[0],
          protocol: data.protocol,
          frameSeq: seq,
          digest: data.digest,
          status: burstActive ? 'BURST_OK' : 'NOMINAL',
        },
        null,
        2
      );
    }

    nodeButtons.forEach((btn) => {
      const isMatch = btn.dataset.nodeId === nodeId;
      btn.classList.toggle('is-selected', isMatch);
      btn.setAttribute('aria-selected', isMatch ? 'true' : 'false');
    });
  }

  function applyPipelineFilter(filter) {
    activeFilter = filter;
    let firstMatchingNode = null;

    filterTabs.forEach((tab) => {
      const selected = tab.dataset.filter === filter;
      tab.setAttribute('aria-selected', selected ? 'true' : 'false');
      tab.classList.toggle('text-ink-primary', selected);
      tab.classList.toggle('text-ink-secondary', !selected);
      if (selected) positionSlidingIndicator(tabIndicator, tab);
    });

    nodeButtons.forEach((btn) => {
      const matches = filter === 'all' || btn.dataset.category === filter;
      btn.classList.toggle('is-dimmed', !matches);
      if (matches && !firstMatchingNode) {
        firstMatchingNode = btn.dataset.nodeId;
      }
    });

    constellation.setFilter(filter);

    if (
      firstMatchingNode &&
      filter !== 'all' &&
      PIPELINE_NODES[activeNodeId]?.category !== filter
    ) {
      updateInspector(firstMatchingNode);
    }
  }

  if (tablist && filterTabs.length > 0) {
    const initialTab =
      filterTabs.find((t) => t.getAttribute('aria-selected') === 'true') ||
      filterTabs[0];
    positionSlidingIndicator(tabIndicator, initialTab);
    window.addEventListener('resize', () => {
      const currentTab =
        filterTabs.find((t) => t.dataset.filter === activeFilter) ||
        filterTabs[0];
      positionSlidingIndicator(tabIndicator, currentTab);
    });

    filterTabs.forEach((tab, index) => {
      tab.addEventListener('click', () => {
        applyPipelineFilter(tab.dataset.filter || 'all');
      });

      tab.addEventListener('keydown', (event) => {
        let nextIndex = null;
        if (event.key === 'ArrowRight')
          nextIndex = (index + 1) % filterTabs.length;
        else if (event.key === 'ArrowLeft')
          nextIndex = (index - 1 + filterTabs.length) % filterTabs.length;
        else if (event.key === 'Home') nextIndex = 0;
        else if (event.key === 'End') nextIndex = filterTabs.length - 1;

        if (nextIndex !== null) {
          event.preventDefault();
          const nextTab = filterTabs[nextIndex];
          nextTab.focus();
          applyPipelineFilter(nextTab.dataset.filter || 'all');
        }
      });
    });
  }

  nodeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.dataset.nodeId) updateInspector(btn.dataset.nodeId);
    });
  });

  if (inspectorNextBtn) {
    inspectorNextBtn.addEventListener('click', () => {
      const keys = Object.keys(PIPELINE_NODES).filter(
        (k) =>
          activeFilter === 'all' || PIPELINE_NODES[k].category === activeFilter
      );
      const currentIdx = keys.indexOf(activeNodeId);
      const nextKey = keys[(currentIdx + 1) % keys.length] || 'ingress';
      updateInspector(nextKey);
    });
  }

  if (burstTrigger) {
    burstTrigger.addEventListener('click', () => {
      burstCounter += 1;
      updateInspector(activeNodeId, true);
      constellation.triggerBurst();
    });
  }

  // --------------------------------------------------------------------------
  // 9. Interactive Team-Size SaaS Estimator & Custom Pod Selector
  // --------------------------------------------------------------------------
  const slider = document.getElementById('throughput-slider');
  const throughputReadout = document.getElementById('throughput-readout');
  const presetBtns = document.querySelectorAll('.preset-btn');
  const densityBtns = document.querySelectorAll('.node-density-btn');
  const tierCards = document.querySelectorAll('.tier-card');
  const podBtns = document.querySelectorAll('.pod-btn');

  const estTierBadge = document.getElementById('est-tier-badge');
  const estMonthlyPrice = document.getElementById('est-monthly-price');
  const estPodNote = document.getElementById('est-pod-note');
  const estSummaryReq = document.getElementById('est-summary-req');
  const estSummaryNodes = document.getElementById('est-summary-nodes');
  const estSummarySla = document.getElementById('est-summary-sla');
  const estSummaryPod = document.getElementById('est-summary-pod');
  const briefScopePreview = document.getElementById('brief-scope-preview');
  const lockScopeBtn = document.getElementById('lock-scope-btn');

  const TIERS = {
    sandbox: { label: 'Sandbox Free', price: '$0', sla: 'Email · Best-effort' },
    pro: { label: 'Team Pro', price: '$149', sla: 'Priority · 99.95% SLA' },
    scale: {
      label: 'Scale Cluster',
      price: '$590',
      sla: 'Dedicated · 99.99% SLA',
    },
  };

  let state = {
    sliderVal: 28,
    reqThousands: 75,
    nodes: 12,
    tier: 'pro',
    pod: 'none',
  };

  function mapSliderToThousands(val) {
    const norm = (val - 1) / 99;
    return Math.max(1, Math.round(1 + Math.pow(norm, 1.85) * 749));
  }

  function resolveTier(reqK, nodes) {
    if (reqK <= 10 && nodes <= 3) return 'sandbox';
    if (reqK <= 150 && nodes <= 24) return 'pro';
    return 'scale';
  }

  function renderEstimator() {
    state.reqThousands = mapSliderToThousands(state.sliderVal);
    state.tier = resolveTier(state.reqThousands, state.nodes);
    const tierInfo = TIERS[state.tier];

    if (slider) {
      slider.value = String(state.sliderVal);
      slider.style.setProperty('--slider-pct', `${state.sliderVal}%`);
      slider.setAttribute(
        'aria-valuetext',
        `${state.reqThousands} thousand monthly updates`
      );
    }

    const reqText = `${state.reqThousands}k updates/mo`;
    const siteText =
      state.nodes >= 48 ? '25+ Active Sites' : `Up to ${state.nodes} Sites`;

    if (throughputReadout) throughputReadout.textContent = reqText;
    if (estTierBadge) estTierBadge.textContent = tierInfo.label;
    if (estMonthlyPrice) estMonthlyPrice.textContent = tierInfo.price;
    if (estSummaryReq) estSummaryReq.textContent = reqText;
    if (estSummaryNodes) estSummaryNodes.textContent = siteText;
    if (estSummarySla) estSummarySla.textContent = tierInfo.sla;

    if (estSummaryPod && estPodNote) {
      if (state.pod === 'none') {
        estSummaryPod.textContent = 'Self-Serve';
        estPodNote.textContent =
          'Ready out of the box with guided morning brief setup.';
      } else {
        estSummaryPod.textContent = state.pod;
        estPodNote.textContent = `Includes hands-on ${state.pod} onboarding & migration.`;
      }
    }

    if (briefScopePreview) {
      const podSuffix = state.pod === 'none' ? '' : ` · +${state.pod}`;
      briefScopePreview.textContent = `${tierInfo.label} · ${state.nodes} Sites${podSuffix}`;
    }

    densityBtns.forEach((btn) => {
      const isSelected = Number(btn.dataset.nodes) === state.nodes;
      btn.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
      btn.classList.toggle('border-accent-primary', isSelected);
      btn.classList.toggle('bg-accent-soft', isSelected);
      btn.classList.toggle('text-accent-ink', isSelected);
      btn.classList.toggle('font-semibold', isSelected);
      btn.classList.toggle('border-subtle', !isSelected);
      btn.classList.toggle('bg-surface-base', !isSelected);
      btn.classList.toggle('text-ink-primary', !isSelected);
      btn.classList.toggle('font-medium', !isSelected);
    });

    tierCards.forEach((card) => {
      const isSelected = card.dataset.tier === state.tier;
      card.classList.toggle('border-accent-primary', isSelected);
      card.classList.toggle('bg-accent-soft', isSelected);
      card.classList.toggle('border-subtle', !isSelected);
      card.classList.toggle('bg-surface-base', !isSelected);
    });

    podBtns.forEach((btn) => {
      const isSelected = btn.dataset.pod === state.pod;
      btn.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
      btn.classList.toggle('border-accent-primary', isSelected);
      btn.classList.toggle('bg-accent-soft', isSelected);
      btn.classList.toggle('text-accent-ink', isSelected);
      btn.classList.toggle('font-semibold', isSelected);
      btn.classList.toggle('border-subtle', !isSelected);
      btn.classList.toggle('bg-surface-base', !isSelected);
      btn.classList.toggle('text-ink-primary', !isSelected);
      btn.classList.toggle('font-medium', !isSelected);
    });
  }

  if (slider) {
    slider.addEventListener('input', () => {
      state.sliderVal = Number(slider.value);
      renderEstimator();
    });
  }

  presetBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.sliderVal = Number(btn.dataset.sliderPreset || 28);
      state.nodes = Number(btn.dataset.nodePreset || 12);
      renderEstimator();
    });
  });

  densityBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.nodes = Number(btn.dataset.nodes || 12);
      renderEstimator();
    });
  });

  tierCards.forEach((card) => {
    card.addEventListener('click', () => {
      const tier = card.dataset.tier;
      if (tier === 'sandbox') {
        state.sliderVal = 6;
        state.nodes = 3;
      } else if (tier === 'pro') {
        state.sliderVal = 30;
        state.nodes = 12;
      } else {
        state.sliderVal = 78;
        state.nodes = 48;
      }
      renderEstimator();
    });
  });

  podBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.pod = btn.dataset.pod || 'none';
      renderEstimator();
    });
  });

  // --------------------------------------------------------------------------
  // 10. Consultation Brief Form & Scope Lock
  // --------------------------------------------------------------------------
  const consultForm = document.getElementById('consult-form');
  const leadName = document.getElementById('lead-name');
  const leadEmail = document.getElementById('lead-email');
  const leadDomain = document.getElementById('lead-domain');
  const leadBrief = document.getElementById('lead-brief');
  const consultResetBtn = document.getElementById('consult-reset-btn');
  const consultSuccess = document.getElementById('consult-success');
  const consultRefId = document.getElementById('consult-ref-id');
  const consultManifest = document.getElementById('consult-manifest');

  if (lockScopeBtn) {
    lockScopeBtn.addEventListener('click', () => {
      const tierInfo = TIERS[state.tier];
      if (leadDomain && state.pod !== 'none') {
        leadDomain.value = state.pod;
      }
      if (leadBrief) {
        const podClause =
          state.pod === 'none'
            ? 'Self-serve workspace setup'
            : `Hands-on ${state.pod}`;
        leadBrief.value = `Team activity: ~${state.reqThousands}k updates/mo across ${state.nodes} sites (${tierInfo.label} at ${tierInfo.price}/mo). Setup: ${podClause}.`;
      }
      const consultSection = document.getElementById('consult');
      if (consultSection) {
        if (lenisInstance) {
          lenisInstance.scrollTo(consultSection, { offset: -64 });
        } else {
          consultSection.scrollIntoView({
            behavior: prefersReducedMotion() ? 'auto' : 'smooth',
          });
        }
      }
      if (leadName) leadName.focus({ preventScroll: true });
    });
  }

  function setFieldError(input, errorId, message) {
    const errEl = document.getElementById(errorId);
    if (!input || !errEl) return;
    if (message) {
      input.classList.add('vf-input-invalid');
      input.setAttribute('aria-invalid', 'true');
      errEl.textContent = message;
      errEl.classList.remove('hidden');
    } else {
      input.classList.remove('vf-input-invalid');
      input.removeAttribute('aria-invalid');
      errEl.textContent = '';
      errEl.classList.add('hidden');
    }
  }

  if (consultForm) {
    [
      { el: leadName, err: 'lead-name-error' },
      { el: leadEmail, err: 'lead-email-error' },
      { el: leadBrief, err: 'lead-brief-error' },
    ].forEach(({ el, err }) => {
      if (el) {
        el.addEventListener('input', () => setFieldError(el, err, ''));
      }
    });

    consultForm.addEventListener('submit', (event) => {
      event.preventDefault();
      let firstInvalid = null;

      const nameVal = leadName ? leadName.value.trim() : '';
      const emailVal = leadEmail ? leadEmail.value.trim() : '';
      const domainVal = leadDomain
        ? leadDomain.value
        : 'Sales & Order Automation Pod';
      const briefVal = leadBrief ? leadBrief.value.trim() : '';

      if (nameVal.length < 2) {
        setFieldError(
          leadName,
          'lead-name-error',
          'Enter your name so we know who to reach.'
        );
        firstInvalid = firstInvalid || leadName;
      } else {
        setFieldError(leadName, 'lead-name-error', '');
      }

      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal);
      if (!emailOk) {
        setFieldError(
          leadEmail,
          'lead-email-error',
          'Enter a valid work email address.'
        );
        firstInvalid = firstInvalid || leadEmail;
      } else {
        setFieldError(leadEmail, 'lead-email-error', '');
      }

      if (briefVal.length < 12) {
        setFieldError(
          leadBrief,
          'lead-brief-error',
          'Share at least 12 characters about your team and daily workflow.'
        );
        firstInvalid = firstInvalid || leadBrief;
      } else {
        setFieldError(leadBrief, 'lead-brief-error', '');
      }

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      const tierInfo = TIERS[state.tier];
      const refNum = Math.floor(1000 + Math.random() * 9000);
      if (consultRefId) consultRefId.textContent = `VF-BRIEF-${refNum}`;
      if (consultManifest) {
        consultManifest.textContent = [
          `Contact:   ${nameVal} <${emailVal}>`,
          `First Step: ${domainVal}`,
          `Plan:      ${tierInfo.label} (${tierInfo.price}/mo · ${state.reqThousands}k/mo · ${state.nodes} sites)`,
          `Setup Pod: ${state.pod === 'none' ? 'Self-Serve Workspace' : state.pod}`,
          `Next:      Clear setup walkthrough reply within 24h`,
        ].join('\n');
      }
      if (consultSuccess) consultSuccess.classList.remove('hidden');
    });

    if (consultResetBtn) {
      consultResetBtn.addEventListener('click', () => {
        setFieldError(leadName, 'lead-name-error', '');
        setFieldError(leadEmail, 'lead-email-error', '');
        setFieldError(leadBrief, 'lead-brief-error', '');
        if (consultSuccess) consultSuccess.classList.add('hidden');
      });
    }
  }

  // Initialize dynamic states
  updateInspector('ingress');
  renderEstimator();
})();
