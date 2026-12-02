document.documentElement.classList.add('js-anim-ready');

(() => {
  const prefersReducedMotion = () =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const hasGsap = () => typeof window.gsap !== 'undefined';
  const hasScrollTrigger = () => typeof window.ScrollTrigger !== 'undefined';

  if (hasGsap() && hasScrollTrigger()) {
    window.gsap.registerPlugin(window.ScrollTrigger);
  }

  /* -------------------------------------------------------------------------
     1. Mobile Navigation Drawer (Escape + scrim + focus restore)
     ------------------------------------------------------------------------- */
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileScrim = document.getElementById('mobile-menu-scrim');
  const iconOpen = document.getElementById('menu-icon-open');
  const iconClose = document.getElementById('menu-icon-close');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  const setDrawerOpen = (open, restoreFocus = false) => {
    if (!menuBtn || !mobileMenu || !mobileScrim) return;
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    mobileMenu.classList.toggle('hidden', !open);
    mobileScrim.classList.toggle('hidden', !open);
    if (iconOpen && iconClose) {
      iconOpen.classList.toggle('hidden', open);
      iconClose.classList.toggle('hidden', !open);
    }
    if (!open && restoreFocus) {
      menuBtn.focus();
    }
  };

  if (menuBtn) {
    menuBtn.addEventListener('click', () => {
      const isExpanded = menuBtn.getAttribute('aria-expanded') === 'true';
      setDrawerOpen(!isExpanded);
    });
  }

  if (mobileScrim) {
    mobileScrim.addEventListener('click', () => setDrawerOpen(false));
  }

  mobileLinks.forEach((link) => {
    link.addEventListener('click', () => setDrawerOpen(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuBtn?.getAttribute('aria-expanded') === 'true') {
      setDrawerOpen(false, true);
    }
  });

  /* -------------------------------------------------------------------------
     2. Floating Desktop Scroll-Spy Step-Rail (GSAP gliding active pill)
     ------------------------------------------------------------------------- */
  const stepLinks = Array.from(document.querySelectorAll('.vf-step-link'));
  const stepIndicator = document.getElementById('step-rail-indicator');
  const stepSections = stepLinks
    .map((link) => {
      const id = link.getAttribute('data-step-target');
      const el = id ? document.getElementById(id) : null;
      return el ? { id, el, link } : null;
    })
    .filter(Boolean);

  let activeStepId = stepSections[0]?.id || 'story';
  let hasInitializedIndicator = false;

  const positionStepIndicator = (activeLink, immediate = false) => {
    if (!stepIndicator || !activeLink) return;
    const x = activeLink.offsetLeft;
    const w = activeLink.offsetWidth;
    if (w <= 0) return;

    if (hasGsap() && !prefersReducedMotion() && !immediate) {
      window.gsap.to(stepIndicator, {
        x,
        width: w,
        duration: 0.28,
        ease: 'power3.out',
        overwrite: 'auto',
      });
    } else if (hasGsap()) {
      window.gsap.set(stepIndicator, { x, width: w });
    } else {
      stepIndicator.style.width = `${w}px`;
      stepIndicator.style.transform = `translateX(${x}px)`;
    }
  };

  const setActiveStep = (nextId, immediate = false) => {
    if (!nextId) return;
    activeStepId = nextId;
    let activeLink = null;

    stepSections.forEach(({ id, link }) => {
      const isCurrent = id === activeStepId;
      link.setAttribute('aria-current', isCurrent ? 'location' : 'false');
      link.classList.toggle('text-ink-inverse', isCurrent);
      link.classList.toggle('text-ink-secondary', !isCurrent);
      link.classList.toggle('hover:text-ink-primary', !isCurrent);
      if (isCurrent) activeLink = link;
    });

    if (activeLink) {
      positionStepIndicator(activeLink, immediate || !hasInitializedIndicator);
      hasInitializedIndicator = true;
    }
  };

  const computeScrollSpy = () => {
    if (!stepSections.length) return;
    const anchorY = window.scrollY + window.innerHeight * 0.32;
    let current = stepSections[0].id;

    for (const section of stepSections) {
      if (section.el.offsetTop <= anchorY) {
        current = section.id;
      }
    }

    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 48) {
      current = stepSections[stepSections.length - 1].id;
    }

    if (current !== activeStepId) {
      setActiveStep(current, false);
    } else {
      const activeObj = stepSections.find((s) => s.id === activeStepId);
      if (activeObj) positionStepIndicator(activeObj.link, true);
    }
  };

  let scrollTick = false;
  const onScrollOrResize = () => {
    if (scrollTick) return;
    scrollTick = true;
    window.requestAnimationFrame(() => {
      computeScrollSpy();
      scrollTick = false;
    });
  };

  window.addEventListener('scroll', onScrollOrResize, { passive: true });
  window.addEventListener('resize', onScrollOrResize);
  setActiveStep(activeStepId, true);

  /* -------------------------------------------------------------------------
     3. Lenis Smooth Scroll + GSAP ScrollTrigger Sync & Anchor Routing
     ------------------------------------------------------------------------- */
  let lenis = null;

  if (!prefersReducedMotion() && typeof window.Lenis !== 'undefined' && hasGsap() && hasScrollTrigger()) {
    lenis = new window.Lenis({
      duration: 1.05,
      smoothWheel: true,
    });

    lenis.on('scroll', () => {
      window.ScrollTrigger.update();
      onScrollOrResize();
    });

    window.gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    window.gsap.ticker.lagSmoothing(0);
  }

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const targetEl = document.getElementById(href.slice(1));
      if (!targetEl) return;

      event.preventDefault();
      setDrawerOpen(false);

      if (lenis && !prefersReducedMotion()) {
        lenis.scrollTo(targetEl, { offset: -64 });
      } else {
        targetEl.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
      }
    });
  });

  /* -------------------------------------------------------------------------
     4. Staggered IntersectionObserver Card Reveals (never stuck invisible)
     ------------------------------------------------------------------------- */
  const revealCards = Array.from(document.querySelectorAll('.vf-reveal-card'));
  const revealVisibleInViewport = () => {
    const thresholdY = window.innerHeight * 1.05;
    revealCards.forEach((card) => {
      const rect = card.getBoundingClientRect();
      if (rect.top <= thresholdY) {
        card.classList.add('is-visible');
      }
    });
  };

  if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
    revealCards.forEach((card) => card.classList.add('is-visible'));
  } else {
    revealVisibleInViewport();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );
    revealCards.forEach((card) => {
      if (!card.classList.contains('is-visible')) {
        observer.observe(card);
      }
    });
    window.addEventListener('scroll', revealVisibleInViewport, { passive: true });
  }

  /* -------------------------------------------------------------------------
     5. Hero Unique Action #1: "Hold to Approve Order" + Cascading Green Badges
     ------------------------------------------------------------------------- */
  const holdBtn = document.getElementById('hold-approve-btn');
  const holdResetBtn = document.getElementById('hold-reset-btn');
  const holdProgressBar = document.getElementById('hold-progress-bar');
  const holdLabel = document.getElementById('hold-approve-label');
  const holdHelper = document.getElementById('hold-helper-text');
  const heroDeskStatus = document.getElementById('hero-desk-status');
  const slipStatus = document.getElementById('slip-status');
  const slipLinkState = document.getElementById('slip-link-state');
  const slipPayState = document.getElementById('slip-pay-state');
  const slipDriverState = document.getElementById('slip-driver-state');
  const manifestSlip = document.getElementById('manifest-slip');

  const wfCards = [0, 1, 2].map((i) => document.getElementById(`wf-card-${i}`));
  const wfBadges = [0, 1, 2].map((i) => document.getElementById(`wf-badge-${i}`));

  const DEFAULT_BADGES = [
    { text: 'Received 9:14 PM', cls: 'text-accent-on-dark' },
    { text: 'Ready for Review', cls: 'text-status-warning-on-dark' },
    { text: 'Needs One Tap', cls: 'text-ink-inverse-secondary' },
  ];

  let approvalCompleted = false;
  let holdRafId = null;
  let holdStartTs = 0;
  let suppressNextClick = false;
  const HOLD_DURATION_MS = 550;

  const setHoldProgress = (ratio) => {
    if (!holdProgressBar) return;
    holdProgressBar.style.transform = `scaleX(${Math.min(1, Math.max(0, ratio)).toFixed(4)})`;
  };

  const completeApproval = () => {
    if (approvalCompleted) return;
    approvalCompleted = true;
    setHoldProgress(1);

    if (holdLabel) holdLabel.textContent = 'Order #4812 Approved';
    if (holdBtn) {
      holdBtn.classList.remove('bg-accent-primary', 'hover:bg-accent-hover');
      holdBtn.classList.add('bg-status-success-fill');
    }
    if (holdHelper) {
      holdHelper.textContent = 'Approved! Payment link sent to buyer and Route B scheduled for 7:00 AM.';
    }
    if (heroDeskStatus) {
      heroDeskStatus.textContent = 'APPROVED & SENT';
      heroDeskStatus.className =
        'inline-flex items-center rounded-pill bg-surface-inverse-raised border border-inverse px-3 py-1 ds-mono-micro text-status-success-on-dark';
    }

    wfBadges.forEach((badge, idx) => {
      if (!badge) return;
      const delayMs = prefersReducedMotion() ? 0 : idx * 90;
      window.setTimeout(() => {
        badge.textContent = 'Approved & Sent';
        badge.className =
          'inline-flex items-center rounded-pill bg-surface-inverse-recessed border border-inverse px-2.5 py-0.5 ds-mono-micro text-status-success-on-dark';
        const card = wfCards[idx];
        if (card) {
          card.classList.add('border-inverse-strong');
          if (hasGsap() && !prefersReducedMotion()) {
            window.gsap.fromTo(
              card,
              { scale: 0.94 },
              { scale: 1, duration: 0.32, ease: 'back.out(1.8)', overwrite: 'auto', clearProps: 'transform' }
            );
          }
        }
      }, delayMs);
    });

    if (slipStatus) {
      slipStatus.textContent = 'APPROVED & SENT';
      slipStatus.className =
        'inline-flex items-center rounded-pill bg-status-success-soft border border-status-success-border px-2.5 py-0.5 ds-mono-micro text-status-success-ink';
    }
    if (slipLinkState) slipLinkState.textContent = 'Sent via WhatsApp';
    if (slipPayState) slipPayState.textContent = 'Payment Link Live';
    if (slipDriverState) slipDriverState.textContent = 'Route B · Scheduled';

    if (manifestSlip && hasGsap() && !prefersReducedMotion()) {
      window.gsap.fromTo(
        manifestSlip,
        { y: -8, opacity: 0.78 },
        { y: 0, opacity: 1, duration: 0.28, ease: 'power3.out', overwrite: 'auto' }
      );
    }
  };

  const resetApproval = () => {
    if (holdRafId !== null) {
      window.cancelAnimationFrame(holdRafId);
      holdRafId = null;
    }
    approvalCompleted = false;
    setHoldProgress(0);

    if (holdLabel) holdLabel.textContent = 'Hold to Approve Order';
    if (holdBtn) {
      holdBtn.classList.remove('bg-status-success-fill');
      holdBtn.classList.add('bg-accent-primary', 'hover:bg-accent-hover');
    }
    if (holdHelper) {
      holdHelper.textContent =
        'Press and hold (or click) the blue button to approve Order #4812 and notify your morning team.';
    }
    if (heroDeskStatus) {
      heroDeskStatus.textContent = 'WAITING FOR OK';
      heroDeskStatus.className =
        'inline-flex items-center rounded-pill bg-surface-inverse-raised border border-inverse px-3 py-1 ds-mono-micro text-status-warning-on-dark';
    }

    wfBadges.forEach((badge, idx) => {
      if (!badge) return;
      const def = DEFAULT_BADGES[idx];
      badge.textContent = def.text;
      badge.className = `inline-flex items-center rounded-pill bg-surface-inverse-recessed border border-inverse px-2.5 py-0.5 ds-mono-micro ${def.cls}`;
      wfCards[idx]?.classList.remove('border-inverse-strong');
    });

    if (slipStatus) {
      slipStatus.textContent = 'AWAITING APPROVAL';
      slipStatus.className =
        'inline-flex items-center rounded-pill bg-status-warning-soft border border-status-warning-border px-2.5 py-0.5 ds-mono-micro text-status-warning-ink';
    }
    if (slipLinkState) slipLinkState.textContent = 'Prepared · Not Sent';
    if (slipPayState) slipPayState.textContent = 'Pending Invoice';
    if (slipDriverState) slipDriverState.textContent = 'Route B · On Hold';
  };

  const runFillAnimation = (durationMs) => {
    if (holdRafId !== null) window.cancelAnimationFrame(holdRafId);
    if (prefersReducedMotion()) {
      completeApproval();
      return;
    }
    holdStartTs = performance.now();
    const step = (now) => {
      if (approvalCompleted) return;
      const progress = (now - holdStartTs) / durationMs;
      if (progress >= 1) {
        holdRafId = null;
        suppressNextClick = true;
        completeApproval();
      } else {
        setHoldProgress(progress);
        holdRafId = window.requestAnimationFrame(step);
      }
    };
    holdRafId = window.requestAnimationFrame(step);
  };

  if (holdBtn) {
    holdBtn.addEventListener('pointerdown', (event) => {
      if (approvalCompleted || event.button !== 0) return;
      suppressNextClick = false;
      runFillAnimation(HOLD_DURATION_MS);
    });

    const cancelEarlyHold = () => {
      if (!approvalCompleted && holdRafId !== null) {
        window.cancelAnimationFrame(holdRafId);
        holdRafId = null;
        setHoldProgress(0);
      }
    };

    holdBtn.addEventListener('pointercancel', cancelEarlyHold);
    holdBtn.addEventListener('pointerleave', cancelEarlyHold);

    holdBtn.addEventListener('click', () => {
      if (suppressNextClick) {
        suppressNextClick = false;
        return;
      }
      if (!approvalCompleted) {
        runFillAnimation(320);
      }
    });
  }

  if (holdResetBtn) {
    holdResetBtn.addEventListener('click', resetApproval);
  }

  /* -------------------------------------------------------------------------
     6. Pinned Horizontal 4-Frame Storyboard Filmstrip (>= 1024px)
     ------------------------------------------------------------------------- */
  if (hasGsap() && hasScrollTrigger()) {
    const mm = window.gsap.matchMedia();

    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const timelineSection = document.getElementById('timeline');
      const rackViewport = document.getElementById('rack-viewport');
      const rackTrack = document.getElementById('rack-track');
      const progressFill = document.getElementById('rack-progress-fill');
      const rackCounter = document.getElementById('rack-counter');
      if (!timelineSection || !rackViewport || !rackTrack) return undefined;

      const getScrollDistance = () =>
        Math.max(0, rackTrack.scrollWidth - rackViewport.clientWidth);

      const tl = window.gsap.timeline({
        scrollTrigger: {
          trigger: timelineSection,
          start: 'top 64px',
          end: () => `+=${Math.max(getScrollDistance() + 260, 520)}`,
          pin: true,
          scrub: 0.9,
          pinSpacing: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const p = self.progress;
            if (progressFill) {
              progressFill.style.transform = `scaleX(${(0.25 + p * 0.75).toFixed(4)})`;
            }
            if (rackCounter) {
              const stage = Math.min(4, Math.max(1, Math.floor(p * 3.99) + 1));
              rackCounter.textContent = `STEP 0${stage}/04`;
            }
          },
        },
      });

      tl.to(rackTrack, {
        x: () => -getScrollDistance(),
        ease: 'none',
      });

      return () => {
        window.gsap.set(rackTrack, { clearProps: 'transform' });
        if (progressFill) progressFill.style.transform = 'scaleX(0.25)';
        if (rackCounter) rackCounter.textContent = 'STEP 01/04';
      };
    });

    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        window.ScrollTrigger.refresh();
        computeScrollSpy();
      });
    }
  }

  /* -------------------------------------------------------------------------
     7. Hero/Mid Unique Action #2: "Cut Office Wi-Fi" Plain-English Resilience
     ------------------------------------------------------------------------- */
  const cutWifiBtn = document.getElementById('cut-wifi-btn');
  const addWalkinBtn = document.getElementById('add-walkin-btn');
  const offlineOrdersList = document.getElementById('offline-orders-list');
  const wifiBannerDot = document.getElementById('wifi-banner-dot');
  const wifiBannerText = document.getElementById('wifi-banner-text');
  const wifiBannerSub = document.getElementById('wifi-banner-sub');
  const offlineSummaryPill = document.getElementById('offline-summary-pill');
  const offlineConnReadout = document.getElementById('offline-conn-readout');
  const offlineQueueReadout = document.getElementById('offline-queue-readout');
  const offlineTotalReadout = document.getElementById('offline-total-readout');
  const offlineActivityLog = document.getElementById('offline-activity-log');
  const headerBadgeDot = document.getElementById('header-badge-dot');
  const headerBadgeLabel = document.getElementById('header-badge-label');

  const WALKIN_CUSTOMERS = [
    { name: 'Harbor Bistro', total: '$245.00' },
    { name: 'Sunset Grocer', total: '$410.00' },
    { name: 'Midtown Deli', total: '$195.00' },
    { name: 'Canal Fresh Market', total: '$520.00' },
  ];

  let wifiState = {
    isOffline: false,
    nextOrderNum: 504,
    walkinIdx: 0,
    orders: [
      { id: '#501', customer: 'Riverfront Cafe', total: '$340.00', queued: false },
      { id: '#502', customer: 'Oak Street Bakery', total: '$615.00', queued: false },
      { id: '#503', customer: 'Central Market', total: '$490.00', queued: false },
    ],
    logs: [
      { tone: 'success', text: '9:10 AM — All 3 morning orders synced with office cloud.' },
      { tone: 'info', text: '9:12 AM — Counter tablet connected on Office Wi-Fi.' },
    ],
  };

  const toneClassOnDark = (tone) => {
    if (tone === 'danger') return 'text-status-danger-on-dark';
    if (tone === 'warning') return 'text-status-warning-on-dark';
    if (tone === 'info') return 'text-status-info-on-dark';
    return 'text-status-success-on-dark';
  };

  const pushOfflineLog = (tone, message) => {
    const now = new Date();
    const hh = now.getHours() % 12 || 12;
    const mm = String(now.getMinutes()).padStart(2, '0');
    const ampm = now.getHours() >= 12 ? 'PM' : 'AM';
    wifiState.logs.unshift({ tone, text: `${hh}:${mm} ${ampm} — ${message}` });
    if (wifiState.logs.length > 6) wifiState.logs.length = 6;
  };

  const renderOfflineTest = () => {
    const queuedCount = wifiState.orders.filter((o) => o.queued).length;

    if (offlineOrdersList) {
      offlineOrdersList.innerHTML = wifiState.orders
        .map((order) => {
          const statusLabel = order.queued ? 'Saved on Device' : 'Synced';
          const statusCls = order.queued ? 'text-status-warning-on-dark' : 'text-status-success-on-dark';
          return `
            <tr class="border-b border-inverse hover:bg-surface-inverse-raised transition-colors">
              <td class="px-4 py-3 font-medium text-ink-inverse">${order.id}</td>
              <td class="px-4 py-3 text-ink-inverse-secondary">${order.customer}</td>
              <td class="px-4 py-3 text-ink-inverse">${order.total}</td>
              <td class="px-4 py-3 text-right">
                <span class="ds-mono-micro ${statusCls}">${statusLabel}</span>
              </td>
            </tr>
          `;
        })
        .join('');
    }

    if (wifiBannerDot && wifiBannerText && wifiBannerSub) {
      if (wifiState.isOffline) {
        wifiBannerDot.className = 'w-2.5 h-2.5 rounded-pill bg-status-warning-on-dark shrink-0';
        wifiBannerText.textContent = 'Saved Safely Offline · Waiting for Wi-Fi';
        wifiBannerText.className = 'text-body-sm font-medium text-status-warning-on-dark';
        wifiBannerSub.textContent = 'Wi-Fi Disconnected';
      } else {
        wifiBannerDot.className = 'w-2.5 h-2.5 rounded-pill bg-status-success-on-dark shrink-0';
        wifiBannerText.textContent = 'All Caught Up · 0 Orders Lost';
        wifiBannerText.className = 'text-body-sm font-medium text-status-success-on-dark';
        wifiBannerSub.textContent = 'Office Wi-Fi Online';
      }
    }

    if (cutWifiBtn) {
      cutWifiBtn.setAttribute('aria-pressed', String(wifiState.isOffline));
      cutWifiBtn.textContent = wifiState.isOffline ? 'Reconnect Office Wi-Fi' : 'Cut Office Wi-Fi';
      cutWifiBtn.classList.toggle('bg-status-danger-fill', !wifiState.isOffline);
      cutWifiBtn.classList.toggle('hover:bg-status-danger-hover', !wifiState.isOffline);
      cutWifiBtn.classList.toggle('bg-accent-primary', wifiState.isOffline);
      cutWifiBtn.classList.toggle('hover:bg-accent-hover', wifiState.isOffline);
    }

    if (offlineSummaryPill) {
      offlineSummaryPill.textContent = wifiState.isOffline ? 'OFFLINE SAFE' : 'ONLINE';
      offlineSummaryPill.className = wifiState.isOffline
        ? 'inline-flex items-center rounded-pill bg-surface-inverse-raised border border-inverse px-2.5 py-0.5 ds-mono-micro text-status-warning-on-dark'
        : 'inline-flex items-center rounded-pill bg-surface-inverse-raised border border-inverse px-2.5 py-0.5 ds-mono-micro text-status-success-on-dark';
    }

    if (offlineConnReadout) {
      offlineConnReadout.textContent = wifiState.isOffline ? 'Disconnected' : 'Connected';
      offlineConnReadout.className = wifiState.isOffline
        ? 'mt-1 text-status-warning-on-dark'
        : 'mt-1 text-status-success-on-dark';
    }

    if (offlineQueueReadout) {
      offlineQueueReadout.textContent = `${queuedCount} ${queuedCount === 1 ? 'order' : 'orders'}`;
      offlineQueueReadout.className =
        queuedCount > 0 ? 'mt-1 text-status-warning-on-dark' : 'mt-1 text-ink-inverse';
    }

    if (offlineTotalReadout) {
      offlineTotalReadout.textContent = `${wifiState.orders.length} orders`;
    }

    if (headerBadgeDot && headerBadgeLabel) {
      headerBadgeDot.className = wifiState.isOffline
        ? 'w-2 h-2 rounded-pill bg-status-warning-fill shrink-0'
        : 'w-2 h-2 rounded-pill bg-status-success-fill shrink-0';
      headerBadgeLabel.textContent = wifiState.isOffline ? 'Offline Safe' : '24/7 Auto-Ops';
    }

    if (offlineActivityLog) {
      offlineActivityLog.innerHTML = wifiState.logs
        .map((entry) => `<li class="${toneClassOnDark(entry.tone)}">${entry.text}</li>`)
        .join('');
    }
  };

  if (cutWifiBtn) {
    cutWifiBtn.addEventListener('click', () => {
      wifiState.isOffline = !wifiState.isOffline;
      if (wifiState.isOffline) {
        pushOfflineLog('warning', 'Office Wi-Fi dropped. New orders are saving safely on this device.');
      } else {
        const queuedCount = wifiState.orders.filter((o) => o.queued).length;
        wifiState.orders.forEach((o) => {
          o.queued = false;
        });
        pushOfflineLog(
          'success',
          queuedCount > 0
            ? `Wi-Fi reconnected! Auto-synced ${queuedCount} waiting order${queuedCount === 1 ? '' : 's'} with 0 lost.`
            : 'Wi-Fi reconnected! All Caught Up · 0 Orders Lost.'
        );
      }
      renderOfflineTest();
    });
  }

  if (addWalkinBtn) {
    addWalkinBtn.addEventListener('click', () => {
      const sample = WALKIN_CUSTOMERS[wifiState.walkinIdx % WALKIN_CUSTOMERS.length];
      wifiState.walkinIdx += 1;
      const orderId = `#${wifiState.nextOrderNum}`;
      wifiState.nextOrderNum += 1;
      wifiState.orders.unshift({
        id: orderId,
        customer: sample.name,
        total: sample.total,
        queued: wifiState.isOffline,
      });
      if (wifiState.orders.length > 6) wifiState.orders.length = 6;

      if (wifiState.isOffline) {
        pushOfflineLog('warning', `Walk-in ${orderId} (${sample.name}) saved safely offline.`);
      } else {
        pushOfflineLog('success', `Walk-in ${orderId} (${sample.name}) added and synced.`);
      }
      renderOfflineTest();
    });
  }

  renderOfflineTest();

  /* -------------------------------------------------------------------------
     8. Bottom "For Your Tech Team" 2x-DPI Isometric Cluster Canvas (#vf-iso-canvas)
     ------------------------------------------------------------------------- */
  const isoCanvas = document.getElementById('vf-iso-canvas');
  const isoModeTag = document.getElementById('vf-iso-mode-tag');
  const isoModeLabels = {
    agent: 'DAG COMPUTE',
    edge: 'CRDT EDGE SYNC',
    cutover: 'CANARY CUTOVER',
  };

  let isoActiveMode = 'agent';
  let isoShockwaveStart = -1;
  let isoPointerTarget = { x: 0, y: 0 };
  let isoPointerCurrent = { x: 0, y: 0 };
  let isoRafId = null;
  let isoVisible = false;
  let isoCssWidth = 520;
  let isoCssHeight = 200;

  const drawIsoFrame = (nowMs) => {
    if (!isoCanvas) return;
    const ctx = isoCanvas.getContext('2d');
    if (!ctx) return;

    const w = isoCssWidth;
    const h = isoCssHeight;
    if (w <= 0 || h <= 0) return;

    ctx.fillStyle = '#0B0A0A';
    ctx.fillRect(0, 0, w, h);

    const t = prefersReducedMotion() ? 1.2 : nowMs * 0.001;
    isoPointerCurrent.x += (isoPointerTarget.x - isoPointerCurrent.x) * 0.12;
    isoPointerCurrent.y += (isoPointerTarget.y - isoPointerCurrent.y) * 0.12;

    const tileW = Math.min(w * 0.12, 56);
    const tileH = tileW * 0.52;
    const originX = w * 0.5 + isoPointerCurrent.x * 10;
    const originY = h * 0.35 + isoPointerCurrent.y * 6;
    const tiltFactor = 1 + isoPointerCurrent.y * 0.08;

    const isoProject = (gx, gy, gz) => {
      const dx = gx - 1;
      const dy = gy - 1;
      const sx = originX + (dx - dy) * tileW;
      const sy = originY + (dx + dy) * tileH * tiltFactor - gz;
      return { x: sx, y: sy };
    };

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.lineWidth = 1;
    for (let i = -1; i <= 3; i += 1) {
      const a = isoProject(i, -0.5, -18);
      const b = isoProject(i, 2.5, -18);
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();

      const c = isoProject(-0.5, i, -18);
      const d = isoProject(2.5, i, -18);
      ctx.beginPath();
      ctx.moveTo(c.x, c.y);
      ctx.lineTo(d.x, d.y);
      ctx.stroke();
    }

    const drawPrism = (gx, gy, heightVal, accentColor, isLit) => {
      const halfW = tileW * 0.44;
      const halfH = tileH * 0.44 * tiltFactor;
      const top = isoProject(gx, gy, heightVal);

      ctx.beginPath();
      ctx.moveTo(top.x - halfW, top.y);
      ctx.lineTo(top.x, top.y + halfH);
      ctx.lineTo(top.x, top.y + halfH + 14 + heightVal * 0.35);
      ctx.lineTo(top.x - halfW, top.y + 14 + heightVal * 0.35);
      ctx.closePath();
      ctx.fillStyle = '#0F0E0D';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(top.x + halfW, top.y);
      ctx.lineTo(top.x, top.y + halfH);
      ctx.lineTo(top.x, top.y + halfH + 14 + heightVal * 0.35);
      ctx.lineTo(top.x + halfW, top.y + 14 + heightVal * 0.35);
      ctx.closePath();
      ctx.fillStyle = '#161514';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(top.x, top.y - halfH);
      ctx.lineTo(top.x + halfW, top.y);
      ctx.lineTo(top.x, top.y + halfH);
      ctx.lineTo(top.x - halfW, top.y);
      ctx.closePath();
      ctx.fillStyle = isLit ? '#1E2430' : '#161514';
      ctx.fill();
      ctx.strokeStyle = isLit ? accentColor : 'rgba(255, 255, 255, 0.24)';
      ctx.lineWidth = isLit ? 1.4 : 1;
      ctx.stroke();
      ctx.lineWidth = 1;

      if (isLit) {
        ctx.beginPath();
        ctx.arc(top.x, top.y, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = accentColor;
        ctx.fill();
      }
      return top;
    };

    const tops = [];
    for (let gy = 0; gy < 3; gy += 1) {
      for (let gx = 0; gx < 3; gx += 1) {
        const idx = gy * 3 + gx;
        const isCenter = gx === 1 && gy === 1;
        let elev = 6;
        let accent = '#60A5FA';
        let lit = false;

        if (isoActiveMode === 'agent') {
          const wave = Math.sin(t * 2.4 - (gx + gy) * 0.8);
          elev = isCenter ? 18 : 6 + Math.max(0, wave) * 14;
          lit = isCenter || wave > 0.35;
          accent = isCenter ? '#006AFF' : '#60A5FA';
        } else if (isoActiveMode === 'edge') {
          const isEdge = gx === 0 || gx === 2 || gy === 0 || gy === 2;
          const pulse = Math.sin(t * 2.0 + idx * 0.7);
          elev = isCenter ? 16 : 6 + (pulse * 0.5 + 0.5) * 9;
          lit = isCenter || (isEdge && pulse > 0.1);
          accent = isCenter ? '#006AFF' : '#4ADE80';
        } else {
          const isPrimaryPlane = gy === 0 || isCenter;
          elev = isPrimaryPlane ? 17 : 8 + Math.sin(t * 2.2 + gx) * 5;
          lit = isPrimaryPlane || gy === 2;
          accent = gy === 2 ? '#FBBF24' : '#60A5FA';
        }

        tops.push(drawPrism(gx, gy, elev, accent, lit));
      }
    }

    const centerTop = tops[4];
    const arcTargets = isoActiveMode === 'edge' ? [0, 2, 6, 8] : isoActiveMode === 'cutover' ? [1, 3, 5, 7] : [1, 2, 5, 6];
    const arcColor = isoActiveMode === 'edge' ? '#4ADE80' : isoActiveMode === 'cutover' ? '#FBBF24' : '#60A5FA';

    arcTargets.forEach((targetIdx, i) => {
      const target = tops[targetIdx];
      if (!centerTop || !target) return;
      const midX = (centerTop.x + target.x) * 0.5;
      const midY = Math.min(centerTop.y, target.y) - 18;

      ctx.beginPath();
      ctx.moveTo(centerTop.x, centerTop.y);
      ctx.quadraticCurveTo(midX, midY, target.x, target.y);
      ctx.strokeStyle = 'rgba(96, 165, 250, 0.32)';
      ctx.lineWidth = 1.1;
      ctx.stroke();

      const prog = ((t * 0.65 + i * 0.25) % 1);
      const inv = 1 - prog;
      const px = inv * inv * centerTop.x + 2 * inv * prog * midX + prog * prog * target.x;
      const py = inv * inv * centerTop.y + 2 * inv * prog * midY + prog * prog * target.y;

      ctx.beginPath();
      ctx.arc(px, py, 2.4, 0, Math.PI * 2);
      ctx.fillStyle = arcColor;
      ctx.fill();
    });

    if (isoShockwaveStart > 0) {
      const elapsed = (nowMs - isoShockwaveStart) / 1100;
      if (elapsed <= 1 && elapsed >= 0) {
        const radiusX = tileW * (0.5 + elapsed * 2.5);
        const radiusY = tileH * (0.5 + elapsed * 2.5) * tiltFactor;
        const alpha = Math.max(0, 1 - elapsed);
        ctx.beginPath();
        ctx.moveTo(centerTop.x, centerTop.y - radiusY);
        ctx.lineTo(centerTop.x + radiusX, centerTop.y);
        ctx.lineTo(centerTop.x, centerTop.y + radiusY);
        ctx.lineTo(centerTop.x - radiusX, centerTop.y);
        ctx.closePath();
        ctx.strokeStyle = `rgba(255, 76, 0, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.lineWidth = 1;
      } else if (elapsed > 1) {
        isoShockwaveStart = -1;
      }
    }
  };

  const triggerIsoShockwave = () => {
    isoShockwaveStart = performance.now();
    drawIsoFrame(isoShockwaveStart + 320);
  };

  const startIsoLoop = () => {
    if (prefersReducedMotion() || isoRafId !== null || !isoVisible || document.hidden) return;
    const tick = (now) => {
      if (!isoVisible || document.hidden || prefersReducedMotion()) {
        isoRafId = null;
        return;
      }
      drawIsoFrame(now);
      isoRafId = window.requestAnimationFrame(tick);
    };
    isoRafId = window.requestAnimationFrame(tick);
  };

  const stopIsoLoop = () => {
    if (isoRafId !== null) {
      window.cancelAnimationFrame(isoRafId);
      isoRafId = null;
    }
  };

  const resizeIsoCanvas = () => {
    if (!isoCanvas) return;
    const rect = isoCanvas.getBoundingClientRect();
    const w = Math.max(1, Math.round(rect.width || isoCanvas.clientWidth || 520));
    const h = Math.max(1, Math.round(rect.height || isoCanvas.clientHeight || 200));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    isoCssWidth = w;
    isoCssHeight = h;
    isoCanvas.width = Math.round(w * dpr);
    isoCanvas.height = Math.round(h * dpr);
    const ctx = isoCanvas.getContext('2d');
    if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawIsoFrame(performance.now());
  };

  if (isoCanvas) {
    resizeIsoCanvas();

    if ('ResizeObserver' in window) {
      const ro = new ResizeObserver(() => resizeIsoCanvas());
      ro.observe(isoCanvas);
    }

    if ('IntersectionObserver' in window) {
      const isoObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            isoVisible = entry.isIntersecting;
            if (isoVisible) {
              resizeIsoCanvas();
              startIsoLoop();
            } else {
              stopIsoLoop();
            }
          });
        },
        { threshold: 0.02 }
      );
      isoObserver.observe(isoCanvas);
    } else {
      isoVisible = true;
      startIsoLoop();
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stopIsoLoop();
      else if (isoVisible) startIsoLoop();
    });

    isoCanvas.addEventListener('pointermove', (event) => {
      const rect = isoCanvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
      isoPointerTarget = { x: nx, y: ny };
    });

    isoCanvas.addEventListener('pointerleave', () => {
      isoPointerTarget = { x: 0, y: 0 };
    });

    isoCanvas.addEventListener('click', () => {
      triggerIsoShockwave();
    });
  }

  /* -------------------------------------------------------------------------
     9. Tech Team Mode Tabs & Region Failover Drill
     ------------------------------------------------------------------------- */
  const TECH_PLANES = {
    agent: {
      title: 'Agent Mesh v4.2 · SLA Spec',
      desc: 'Deterministic WASM-isolated DAG execution with step-hash replay, bounded token budgets, and human-in-the-loop mutation gates.',
    },
    edge: {
      title: 'Edge Sync SDK v3.8 · CRDT Spec',
      desc: 'Hybrid Logical Clock CRDT replication backed by SQLite & IndexedDB WAL logs, 72-hour offline queues, and zstd frame compaction.',
    },
    cutover: {
      title: 'Cutover Controller v2.5 · Traffic Spec',
      desc: 'Dual-write shadow verification, 10% canary routing, and 340 ms automatic rollback triggers tied to live p99 SLO budgets.',
    },
  };

  const REGIONS = {
    'sgp-01': { p99: '11.4 ms' },
    'tok-02': { p99: '13.8 ms' },
    'fra-01': { p99: '15.2 ms' },
    'iad-04': { p99: '12.6 ms' },
  };

  const deckTabs = Array.from(document.querySelectorAll('#deck-tablist [role="tab"]'));
  const techPlanePanel = document.getElementById('tech-plane-panel');
  const techPlaneTitle = document.getElementById('tech-plane-title');
  const techPlaneDesc = document.getElementById('tech-plane-desc');
  const regionBtns = Array.from(document.querySelectorAll('.region-btn'));
  const failoverBtn = document.getElementById('failover-drill-btn');
  const techClusterPill = document.getElementById('tech-cluster-pill');
  const techP99 = document.getElementById('tech-p99');
  const techQuorum = document.getElementById('tech-quorum');
  const techEventLog = document.getElementById('tech-event-log');

  let activeDeckIndex = 0;
  let techState = {
    region: 'sgp-01',
    failoverActive: false,
    logs: [
      { tone: 'success', text: '[08:52:10] sgp-01 raft quorum 3/3 locked (11.4 ms p99)' },
      { tone: 'info', text: '[08:52:44] crdt delta compaction verified (0 conflicts)' },
    ],
  };

  const pushTechLog = (tone, message) => {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const ss = String(now.getSeconds()).padStart(2, '0');
    techState.logs.unshift({ tone, text: `[${hh}:${mm}:${ss}] ${message}` });
    if (techState.logs.length > 5) techState.logs.length = 5;
  };

  const renderTechTelemetry = () => {
    const reg = REGIONS[techState.region];
    if (!reg) return;

    regionBtns.forEach((btn) => {
      const active = btn.getAttribute('data-region') === techState.region;
      btn.setAttribute('aria-pressed', String(active));
      btn.classList.toggle('bg-accent-on-dark-tint', active);
      btn.classList.toggle('text-ink-inverse', active);
      btn.classList.toggle('border-inverse-strong', active);
      btn.classList.toggle('bg-surface-inverse-raised', !active);
      btn.classList.toggle('text-ink-inverse-secondary', !active);
      btn.classList.toggle('hover:bg-surface-inverse-hover', !active);
      btn.classList.toggle('hover:text-ink-inverse', !active);
      btn.classList.toggle('border-inverse', !active);
    });

    if (techClusterPill && techP99 && techQuorum) {
      if (techState.failoverActive) {
        techClusterPill.textContent = 'REROUTED';
        techClusterPill.className =
          'inline-flex items-center rounded-pill bg-surface-inverse-raised border border-inverse px-2.5 py-0.5 ds-mono-micro text-status-warning-on-dark';
        techP99.textContent = '19.1 ms';
        techQuorum.textContent = '2/3 Replica Promoted';
      } else {
        techClusterPill.textContent = 'NOMINAL';
        techClusterPill.className =
          'inline-flex items-center rounded-pill bg-surface-inverse-raised border border-inverse px-2.5 py-0.5 ds-mono-micro text-status-success-on-dark';
        techP99.textContent = reg.p99;
        techQuorum.textContent = '3/3 Raft · 99.99%';
      }
    }

    if (failoverBtn) {
      failoverBtn.textContent = techState.failoverActive ? 'Restore Primary Node' : 'Trigger Failover Drill';
      failoverBtn.classList.toggle('bg-status-danger-fill', !techState.failoverActive);
      failoverBtn.classList.toggle('hover:bg-status-danger-hover', !techState.failoverActive);
      failoverBtn.classList.toggle('bg-accent-primary', techState.failoverActive);
      failoverBtn.classList.toggle('hover:bg-accent-hover', techState.failoverActive);
    }

    if (techEventLog) {
      techEventLog.innerHTML = techState.logs
        .map((entry) => `<li class="${toneClassOnDark(entry.tone)}">${entry.text}</li>`)
        .join('');
    }
  };

  const selectDeckTab = (nextIndex, focusTab = false) => {
    const prevIndex = activeDeckIndex;
    const bounded = (nextIndex + deckTabs.length) % deckTabs.length;
    activeDeckIndex = bounded;

    const targetTab = deckTabs[bounded];
    const deckKey = targetTab?.getAttribute('data-deck-key') || 'agent';

    isoActiveMode = deckKey;
    if (isoModeTag) {
      isoModeTag.textContent = isoModeLabels[deckKey] || 'DAG COMPUTE';
    }
    drawIsoFrame(performance.now());

    const plane = TECH_PLANES[deckKey];
    if (plane) {
      if (techPlaneTitle) techPlaneTitle.textContent = plane.title;
      if (techPlaneDesc) techPlaneDesc.textContent = plane.desc;
    }

    deckTabs.forEach((tab, idx) => {
      const isSelected = idx === bounded;
      tab.setAttribute('aria-selected', String(isSelected));
      tab.setAttribute('tabindex', isSelected ? '0' : '-1');
      tab.classList.toggle('bg-accent-on-dark-tint', isSelected);
      tab.classList.toggle('text-ink-inverse', isSelected);
      tab.classList.toggle('border-inverse-strong', isSelected);
      tab.classList.toggle('bg-surface-inverse-raised', !isSelected);
      tab.classList.toggle('text-ink-inverse-secondary', !isSelected);
      tab.classList.toggle('hover:bg-surface-inverse-hover', !isSelected);
      tab.classList.toggle('hover:text-ink-inverse', !isSelected);
      tab.classList.toggle('border-inverse', !isSelected);
    });

    if (techPlanePanel && targetTab) {
      techPlanePanel.setAttribute('aria-labelledby', targetTab.id);
      if (hasGsap() && !prefersReducedMotion() && prevIndex !== bounded) {
        const direction = bounded > prevIndex ? 1 : -1;
        window.gsap.fromTo(
          techPlanePanel,
          { x: direction * 20, opacity: 0.45 },
          {
            x: 0,
            opacity: 1,
            duration: 0.28,
            ease: 'power3.out',
            overwrite: 'auto',
            clearProps: 'transform',
          }
        );
      }
    }

    if (focusTab && targetTab) targetTab.focus();
  };

  deckTabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => selectDeckTab(idx));
    tab.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        selectDeckTab(idx + 1, true);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        selectDeckTab(idx - 1, true);
      } else if (event.key === 'Home') {
        event.preventDefault();
        selectDeckTab(0, true);
      } else if (event.key === 'End') {
        event.preventDefault();
        selectDeckTab(deckTabs.length - 1, true);
      }
    });
  });

  regionBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextRegion = btn.getAttribute('data-region');
      if (!nextRegion || nextRegion === techState.region) return;
      techState.region = nextRegion;
      pushTechLog('info', `pinned telemetry focus to ${nextRegion} (${REGIONS[nextRegion].p99} p99)`);
      renderTechTelemetry();
    });
  });

  if (failoverBtn) {
    failoverBtn.addEventListener('click', () => {
      techState.failoverActive = !techState.failoverActive;
      if (techState.failoverActive) {
        pushTechLog('danger', `${techState.region} primary isolated; replica promoted in 340 ms`);
        triggerIsoShockwave();
      } else {
        pushTechLog('success', `${techState.region} primary rejoined; 3/3 quorum nominal`);
      }
      renderTechTelemetry();
    });
  }

  renderTechTelemetry();

  /* -------------------------------------------------------------------------
     10. Hybrid SaaS Billing Toggle (-20% Annual) & Plan Sync
     ------------------------------------------------------------------------- */
  const monthlyBtn = document.getElementById('billing-monthly-btn');
  const annualBtn = document.getElementById('billing-annual-btn');
  const pricePro = document.getElementById('price-pro');
  const priceScale = document.getElementById('price-scale');
  const notePro = document.getElementById('note-pro');
  const noteScale = document.getElementById('note-scale');
  const selectedPlanDisplay = document.getElementById('selected-plan-display');
  const briefScaleSelect = document.getElementById('brief-scale');
  const planButtons = Array.from(document.querySelectorAll('.plan-select-btn'));

  let isAnnualBilling = false;

  const updateBillingDisplay = (annual) => {
    isAnnualBilling = annual;
    if (monthlyBtn && annualBtn) {
      monthlyBtn.setAttribute('aria-pressed', String(!annual));
      annualBtn.setAttribute('aria-pressed', String(annual));
      monthlyBtn.classList.toggle('bg-accent-primary', !annual);
      monthlyBtn.classList.toggle('text-ink-inverse', !annual);
      monthlyBtn.classList.toggle('text-ink-secondary', annual);

      annualBtn.classList.toggle('bg-accent-primary', annual);
      annualBtn.classList.toggle('text-ink-inverse', annual);
      annualBtn.classList.toggle('text-ink-secondary', !annual);
    }

    if (pricePro) pricePro.textContent = annual ? '$119' : '$149';
    if (notePro) {
      notePro.textContent = annual
        ? 'Billed annually ($1,428/yr · save $360)'
        : 'Billed monthly · switch to save 20%';
    }

    if (priceScale) priceScale.textContent = annual ? '$472' : '$590';
    if (noteScale) {
      noteScale.textContent = annual
        ? 'Billed annually ($5,664/yr · save $1,416)'
        : 'Billed monthly · private VPC included';
    }
  };

  if (monthlyBtn) monthlyBtn.addEventListener('click', () => updateBillingDisplay(false));
  if (annualBtn) annualBtn.addEventListener('click', () => updateBillingDisplay(true));

  planButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      let label = btn.getAttribute('data-plan-select') || 'Team Pro';
      if (label.includes('Team Pro')) {
        label = isAnnualBilling ? 'Team Pro ($119/mo · Annual)' : 'Team Pro ($149/mo · Monthly)';
        if (briefScaleSelect) briefScaleSelect.value = 'SaaS Team Pro + 2-Week Setup Sprint';
      } else if (label.includes('Scale Cluster')) {
        label = isAnnualBilling ? 'Scale Cluster ($472/mo · Annual)' : 'Scale Cluster ($590/mo · Monthly)';
        if (briefScaleSelect) briefScaleSelect.value = 'SaaS Scale Cluster + Embedded Engineering Pod';
      } else if (label.includes('Sandbox') && briefScaleSelect) {
        briefScaleSelect.value = 'Pilot Evaluation & Walkthrough';
      }

      if (selectedPlanDisplay) selectedPlanDisplay.textContent = label;
      const consultSection = document.getElementById('consult');
      if (consultSection) {
        if (lenis && !prefersReducedMotion()) {
          lenis.scrollTo(consultSection, { offset: -64 });
        } else {
          consultSection.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
        }
      }
    });
  });

  /* -------------------------------------------------------------------------
     11. Multi-Select Scope Chips & 4-Field Consultation Form Validation
     ------------------------------------------------------------------------- */
  const scopeChips = Array.from(document.querySelectorAll('.scope-chip'));
  scopeChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const pressed = chip.getAttribute('aria-pressed') === 'true';
      const next = !pressed;
      chip.setAttribute('aria-pressed', String(next));
      chip.classList.toggle('bg-accent-soft', next);
      chip.classList.toggle('border-accent-border', next);
      chip.classList.toggle('text-accent-ink', next);
      chip.classList.toggle('bg-surface-base', !next);
      chip.classList.toggle('border-subtle', !next);
      chip.classList.toggle('text-ink-secondary', !next);
    });
  });

  const consultForm = document.getElementById('consult-form');
  const briefName = document.getElementById('brief-name');
  const briefEmail = document.getElementById('brief-email');
  const briefNotes = document.getElementById('brief-notes');
  const receiptWell = document.getElementById('brief-receipt-well');
  const receiptRef = document.getElementById('receipt-ref');
  const receiptBody = document.getElementById('receipt-body');
  const resetBriefBtn = document.getElementById('reset-brief-btn');

  const fieldDefs = [
    {
      el: briefName,
      errEl: document.getElementById('error-name'),
      validate: (v) => (v.trim().length >= 2 ? '' : 'Enter your full name (at least 2 characters).'),
    },
    {
      el: briefEmail,
      errEl: document.getElementById('error-email'),
      validate: (v) =>
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? '' : 'Enter a valid work email address.',
    },
    {
      el: briefScaleSelect,
      errEl: document.getElementById('error-scale'),
      validate: (v) => (v.trim() !== '' ? '' : 'Select a team size or setup option.'),
    },
    {
      el: briefNotes,
      errEl: document.getElementById('error-notes'),
      validate: (v) =>
        v.trim().length >= 12 ? '' : 'Provide at least 12 characters describing what you want to automate.',
    },
  ];

  const setFieldError = (el, errEl, message) => {
    if (!el || !errEl) return;
    const hasError = Boolean(message);
    el.setAttribute('aria-invalid', String(hasError));
    el.classList.toggle('vf-input-invalid', hasError);
    errEl.textContent = message;
    errEl.classList.toggle('hidden', !hasError);
  };

  fieldDefs.forEach(({ el, errEl }) => {
    if (!el) return;
    const eventName = el.tagName === 'SELECT' ? 'change' : 'input';
    el.addEventListener(eventName, () => {
      if (el.getAttribute('aria-invalid') === 'true') {
        setFieldError(el, errEl, '');
      }
    });
  });

  if (consultForm) {
    consultForm.addEventListener('submit', (event) => {
      event.preventDefault();
      let firstInvalid = null;

      fieldDefs.forEach(({ el, errEl, validate }) => {
        if (!el) return;
        const msg = validate(el.value);
        setFieldError(el, errEl, msg);
        if (msg && !firstInvalid) {
          firstInvalid = el;
        }
      });

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      const activeScopes = scopeChips
        .filter((c) => c.getAttribute('aria-pressed') === 'true')
        .map((c) => c.getAttribute('data-scope-chip'));

      const refNum = Math.floor(1000 + Math.random() * 9000);
      if (receiptRef) receiptRef.textContent = `VF-POD-${refNum}`;
      if (receiptBody) {
        receiptBody.textContent = [
          `CONTACT     : ${briefName.value.trim()} <${briefEmail.value.trim()}>`,
          `PLAN_TIER   : ${selectedPlanDisplay?.textContent || 'Team Pro'}`,
          `SETUP_PATH  : ${briefScaleSelect.value}`,
          `FOCUS       : ${activeScopes.length ? activeScopes.join(', ') : 'General Workflow Automation'}`,
          `GOAL        : ${briefNotes.value.trim()}`,
        ].join('\n');
      }

      consultForm.classList.add('hidden');
      receiptWell?.classList.remove('hidden');
      if (hasScrollTrigger()) window.ScrollTrigger.refresh();
    });
  }

  if (resetBriefBtn && consultForm && receiptWell) {
    resetBriefBtn.addEventListener('click', () => {
      receiptWell.classList.add('hidden');
      consultForm.classList.remove('hidden');
      if (hasScrollTrigger()) window.ScrollTrigger.refresh();
      briefName?.focus();
    });
  }
})();
