(() => {
  'use strict';

  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let prefersReducedMotion = reducedMotionQuery.matches;

  const hasGsap = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
  if (hasGsap) {
    window.gsap.registerPlugin(window.ScrollTrigger);
  }

  /* --------------------------------------------------------------------------
     0. Lenis Smooth Scroll + GSAP Ticker Sync
     -------------------------------------------------------------------------- */
  let lenis = null;
  if (typeof window.Lenis === 'function') {
    lenis = new window.Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: !prefersReducedMotion,
    });
    window.__vfLenis = lenis;

    if (hasGsap) {
      lenis.on('scroll', window.ScrollTrigger.update);
      window.gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
      });
      window.gsap.ticker.lagSmoothing(0);
    }
  }

  /* --------------------------------------------------------------------------
     1. Mobile Navigation Drawer (Escape + focus restore)
     -------------------------------------------------------------------------- */
  const menuBtn = document.getElementById('vf-mobile-menu-btn');
  const mobileDrawer = document.getElementById('vf-mobile-drawer');
  const mobileScrim = document.getElementById('vf-mobile-scrim');
  const iconOpen = document.getElementById('vf-menu-icon-open');
  const iconClose = document.getElementById('vf-menu-icon-close');
  const mobileLinks = document.querySelectorAll('.vf-mobile-link');

  function setDrawerOpen(isOpen, restoreFocus = false) {
    if (!menuBtn || !mobileDrawer || !mobileScrim) return;
    menuBtn.setAttribute('aria-expanded', String(isOpen));
    menuBtn.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    mobileDrawer.classList.toggle('hidden', !isOpen);
    mobileScrim.classList.toggle('hidden', !isOpen);
    if (iconOpen && iconClose) {
      iconOpen.classList.toggle('hidden', isOpen);
      iconClose.classList.toggle('hidden', !isOpen);
    }
    if (!isOpen && restoreFocus) {
      menuBtn.focus();
    }
  }

  if (menuBtn) {
    menuBtn.addEventListener('click', () => {
      const expanded = menuBtn.getAttribute('aria-expanded') === 'true';
      setDrawerOpen(!expanded, false);
    });
  }

  if (mobileScrim) {
    mobileScrim.addEventListener('click', () => setDrawerOpen(false, true));
  }

  mobileLinks.forEach((link) => {
    link.addEventListener('click', () => setDrawerOpen(false, false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuBtn && menuBtn.getAttribute('aria-expanded') === 'true') {
      setDrawerOpen(false, true);
    }
  });

  function scrollToTarget(targetEl) {
    if (!targetEl) return;
    if (lenis) {
      lenis.scrollTo(targetEl, {
        offset: -64,
        immediate: prefersReducedMotion,
      });
    } else {
      targetEl.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  }

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;
      event.preventDefault();
      setDrawerOpen(false, false);
      scrollToTarget(target);
    });
  });

  /* --------------------------------------------------------------------------
     2. Hero 4-Station Animated Customer Journey Mini-UI Map
     -------------------------------------------------------------------------- */
  const JOURNEY_STATIONS = [
    {
      badge: 'STEP 1 OF 4',
      kicker: 'CUSTOMER MESSAGE RECEIVED · 09:14 AM',
      status: 'REPLIED IN 4 SEC',
      statusTone: 'text-status-success-on-dark',
      title: '“Hi! Can we book 450 cases for Friday morning delivery?”',
      body: 'Your inbox captures the item, quantity, and delivery date automatically, then sends a polite confirmation right away—even after business hours.',
      rows: [
        { label: 'CUSTOMER', value: 'Narin Fresh Market', tone: 'text-ink-inverse' },
        { label: 'REQUESTED', value: '450 Cases · Friday', tone: 'text-ink-inverse' },
        { label: 'NEXT ACTION', value: 'Check stock & price', tone: 'text-status-success-on-dark' },
      ],
    },
    {
      badge: 'STEP 2 OF 4',
      kicker: 'AUTOMATED QUOTE & STOCK CHECK · 09:14 AM',
      status: 'MARGIN VERIFIED',
      statusTone: 'text-status-success-on-dark',
      title: 'Quote #Q-204 checked: 620 cases in warehouse, $4,950 total.',
      body: 'Every line item is checked against your current price list and warehouse stock so wrong prices or out-of-stock promises never leave your desk.',
      rows: [
        { label: 'STOCK CHECK', value: '620 Ready (Pass)', tone: 'text-status-success-on-dark' },
        { label: 'QUOTE TOTAL', value: '$4,950.00', tone: 'text-ink-inverse' },
        { label: 'MISTAKES FOUND', value: '0 Flagged', tone: 'text-accent-on-dark' },
      ],
    },
    {
      badge: 'STEP 3 OF 4',
      kicker: 'ONE-TAP OWNER SIGN-OFF · 09:16 AM',
      status: '1-TAP APPROVAL',
      statusTone: 'text-accent-on-dark',
      title: 'Order #VF-204 is ready for your quick green light.',
      body: 'Orders above your routine threshold ping your phone with all the numbers verified—one tap approves dispatch without a phone call.',
      rows: [
        { label: 'DISPATCH ROUTE', value: 'Central -> Branch 2', tone: 'text-ink-inverse' },
        { label: 'PROFIT MARGIN', value: '28.4% On Target', tone: 'text-status-success-on-dark' },
        { label: 'APPROVAL', value: 'Tap to Release', tone: 'text-accent-on-dark' },
      ],
    },
    {
      badge: 'STEP 4 OF 4',
      kicker: 'PAID RECEIPT & BRANCH LEDGER SYNCED · 09:22 AM',
      status: 'PAID & LOGGED',
      statusTone: 'text-status-success-on-dark',
      title: 'Invoice #INV-8841 paid and synced across all 3 branches.',
      body: 'The receipt goes straight to the customer, inventory adjusts in every store, and the sale appears in your 7 PM Daily Profit Digest.',
      rows: [
        { label: 'PAYMENT', value: '$4,950 Settled', tone: 'text-status-success-on-dark' },
        { label: 'BRANCH STOCK', value: '3/3 Updated', tone: 'text-ink-inverse' },
        { label: '7 PM DIGEST', value: 'Logged Automatically', tone: 'text-accent-on-dark' },
      ],
    },
  ];

  const journeyTabs = Array.from(document.querySelectorAll('.vf-journey-tab'));
  const journeyCards = Array.from(document.querySelectorAll('.vf-journey-card'));
  const journeyBadgeEl = document.getElementById('vf-journey-badge');
  const previewContainer = document.getElementById('vf-journey-preview');
  const previewKickerEl = document.getElementById('vf-preview-kicker');
  const previewStatusEl = document.getElementById('vf-preview-status');
  const previewTitleEl = document.getElementById('vf-preview-title');
  const previewBodyEl = document.getElementById('vf-preview-body');
  const previewRowsEl = document.getElementById('vf-preview-rows');

  function selectJourneyStation(stepIdx) {
    const idx = Math.max(0, Math.min(JOURNEY_STATIONS.length - 1, Number(stepIdx)));
    const station = JOURNEY_STATIONS[idx];
    if (!station) return;

    journeyTabs.forEach((tab, i) => {
      const selected = i === idx;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      tab.classList.toggle('bg-ink-primary', selected);
      tab.classList.toggle('text-ink-inverse', selected);
      tab.classList.toggle('bg-surface-subtle', !selected);
      tab.classList.toggle('hover:bg-surface-muted', !selected);
      tab.classList.toggle('text-ink-secondary', !selected);
      tab.classList.toggle('hover:text-ink-primary', !selected);
    });

    journeyCards.forEach((card, i) => {
      const selected = i === idx;
      card.classList.toggle('border-inverse-strong', selected);
      card.classList.toggle('bg-accent-on-dark-tint', selected);
      card.classList.toggle('border-inverse', !selected);
      card.classList.toggle('bg-surface-inverse-raised', !selected);
      card.classList.toggle('hover:bg-surface-inverse-hover', !selected);

      const numSpan = card.querySelector('span:first-child');
      const titleSpan = card.querySelector('span:last-child');
      if (numSpan) {
        numSpan.className = selected ? 'block ds-mono-sm text-accent-on-dark' : 'block ds-mono-sm text-ink-inverse-muted';
      }
      if (titleSpan) {
        titleSpan.className = selected
          ? 'block text-body-sm font-medium text-ink-inverse'
          : 'block text-body-sm font-medium text-ink-inverse-secondary';
      }
    });

    if (journeyBadgeEl) journeyBadgeEl.textContent = station.badge;
    if (previewKickerEl) previewKickerEl.textContent = station.kicker;
    if (previewStatusEl) {
      previewStatusEl.textContent = station.status;
      previewStatusEl.className = `rounded-pill bg-surface-inverse-raised border border-inverse px-2.5 py-0.5 ds-mono-sm ${station.statusTone}`;
    }
    if (previewTitleEl) previewTitleEl.textContent = station.title;
    if (previewBodyEl) previewBodyEl.textContent = station.body;
    if (previewRowsEl) {
      previewRowsEl.innerHTML = station.rows
        .map(
          (row) => `
          <div>
            <dt class="text-ink-inverse-muted">${row.label}</dt>
            <dd class="mt-0.5 ${row.tone}">${row.value}</dd>
          </div>
        `
        )
        .join('');
    }

    if (hasGsap && !prefersReducedMotion && previewContainer) {
      window.gsap.fromTo(
        previewContainer,
        { y: 8, opacity: 0.72 },
        { y: 0, opacity: 1, duration: 0.28, ease: 'power2.out', clearProps: 'transform,opacity' }
      );
    }
  }

  journeyTabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectJourneyStation(index));
    tab.addEventListener('keydown', (event) => {
      let nextIdx = null;
      if (event.key === 'ArrowRight') nextIdx = (index + 1) % journeyTabs.length;
      if (event.key === 'ArrowLeft') nextIdx = (index - 1 + journeyTabs.length) % journeyTabs.length;
      if (event.key === 'Home') nextIdx = 0;
      if (event.key === 'End') nextIdx = journeyTabs.length - 1;
      if (nextIdx !== null) {
        event.preventDefault();
        journeyTabs[nextIdx].focus();
        selectJourneyStation(nextIdx);
      }
    });
  });

  journeyCards.forEach((card, index) => {
    card.addEventListener('click', () => selectJourneyStation(index));
  });

  /* --------------------------------------------------------------------------
     3. GSAP + ScrollTrigger Pinned Visual Flow Assembly & Parallax
     -------------------------------------------------------------------------- */
  const topologyPathDesktop = document.getElementById('vf-topology-path');
  const topologyBranchesDesktop = Array.from(document.querySelectorAll('[data-svg-branch]'));
  const topologyPathMobile = document.getElementById('vf-topology-path-mobile');
  const topologyCards = Array.from(document.querySelectorAll('.vf-topology-card'));
  const svgNodesDesktop = Array.from(document.querySelectorAll('[data-svg-node]'));
  const svgNodesMobile = Array.from(document.querySelectorAll('[data-svg-node-mobile]'));
  const tracePercentEl = document.getElementById('vf-trace-percent');
  const traceStageEl = document.getElementById('vf-trace-stage');
  const parallaxCards = Array.from(document.querySelectorAll('.vf-parallax-card'));
  const slipEl = document.getElementById('vf-spec-slip');

  const NODE_THRESHOLDS = [0.04, 0.34, 0.64, 0.90];
  const NODE_LABELS = ['01 MESSAGE IN', '02 QUOTE CHECKED', '03 APPROVED', '04 PAID & LOGGED'];

  let desktopLen = 0;
  let mobileLen = 0;
  let branchLens = [];

  function setupSvgLengths() {
    if (topologyPathDesktop && typeof topologyPathDesktop.getTotalLength === 'function') {
      desktopLen = topologyPathDesktop.getTotalLength();
      topologyPathDesktop.style.strokeDasharray = `${desktopLen}`;
    }
    branchLens = topologyBranchesDesktop.map((branch) => {
      const len = typeof branch.getTotalLength === 'function' ? branch.getTotalLength() : 44;
      branch.style.strokeDasharray = `${len}`;
      branch.style.strokeDashoffset = `${len}`;
      return len;
    });
    if (topologyPathMobile && typeof topologyPathMobile.getTotalLength === 'function') {
      mobileLen = topologyPathMobile.getTotalLength();
      topologyPathMobile.style.strokeDasharray = `${mobileLen}`;
    }
  }

  function applyTopologyProgress(progress) {
    const clamped = Math.max(0, Math.min(1, progress));

    if (topologyPathDesktop && desktopLen > 0) {
      topologyPathDesktop.style.strokeDashoffset = `${desktopLen * (1 - clamped)}`;
    }
    if (topologyPathMobile && mobileLen > 0) {
      topologyPathMobile.style.strokeDashoffset = `${mobileLen * (1 - clamped)}`;
    }

    let highestLit = -1;
    NODE_THRESHOLDS.forEach((threshold, idx) => {
      const isLit = clamped >= threshold;
      if (isLit) highestLit = idx;

      const card = topologyCards[idx];
      if (card) {
        card.setAttribute('data-lit', String(isLit));
        const pillText = card.querySelector('.vf-check-pill span');
        if (pillText) {
          pillText.textContent = isLit ? 'DONE' : 'WAITING';
        }
      }

      const branch = topologyBranchesDesktop[idx];
      const branchLen = branchLens[idx] || 44;
      if (branch) {
        const localBranchProgress = Math.max(0, Math.min(1, (clamped - threshold + 0.04) / 0.1));
        branch.style.strokeDashoffset = `${branchLen * (1 - localBranchProgress)}`;
      }

      const dotDesktop = svgNodesDesktop[idx];
      if (dotDesktop) {
        dotDesktop.setAttribute('fill', isLit ? '#006AFF' : '#FFFFFF');
        dotDesktop.setAttribute('stroke', isLit ? '#006AFF' : '#C4BEB4');
      }

      const dotMobile = svgNodesMobile[idx];
      if (dotMobile) {
        dotMobile.setAttribute('fill', isLit ? '#006AFF' : '#FFFFFF');
        dotMobile.setAttribute('stroke', isLit ? '#006AFF' : '#C4BEB4');
      }
    });

    if (tracePercentEl) {
      tracePercentEl.textContent = `${Math.round(clamped * 100)}%`;
    }
    if (traceStageEl) {
      traceStageEl.textContent = highestLit >= 0 ? NODE_LABELS[highestLit] : '01 STANDBY';
    }
  }

  function triggerSlipPrinterFeed() {
    if (!slipEl) return;
    if (prefersReducedMotion || !hasGsap) {
      slipEl.style.clipPath = '';
      slipEl.style.transform = '';
      return;
    }
    window.gsap.fromTo(
      slipEl,
      { clipPath: 'inset(0 0 100% 0)', y: -12 },
      {
        clipPath: 'inset(0 0 0% 0)',
        y: 0,
        duration: 0.42,
        ease: 'power3.out',
        overwrite: 'auto',
        clearProps: 'clipPath,transform',
      }
    );
  }

  setupSvgLengths();

  if (hasGsap) {
    const mm = window.gsap.matchMedia();

    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const initialOffsets = [16, -12, 16, -12];
      topologyCards.forEach((card, i) => {
        window.gsap.set(card, { y: initialOffsets[i] });
      });

      const tl = window.gsap.timeline({
        scrollTrigger: {
          trigger: '#topology',
          start: 'top 64px',
          end: '+=960',
          pin: true,
          scrub: 0.8,
          pinSpacing: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            applyTopologyProgress(self.progress);
          },
        },
      });

      topologyCards.forEach((card, idx) => {
        tl.to(card, { y: 0, duration: 0.22, ease: 'power2.out' }, idx * 0.22);
      });

      parallaxCards.forEach((card) => {
        const dir = Number(card.dataset.parallaxDir || '1');
        window.gsap.fromTo(
          card,
          { y: -12 * dir },
          {
            y: 12 * dir,
            ease: 'none',
            scrollTrigger: {
              trigger: '#specs',
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
              invalidateOnRefresh: true,
            },
          }
        );
      });

      if (slipEl) {
        window.ScrollTrigger.create({
          trigger: '#configurator',
          start: 'top 78%',
          once: true,
          onEnter: () => triggerSlipPrinterFeed(),
        });
      }

      return () => {
        topologyCards.forEach((card) => window.gsap.set(card, { clearProps: 'transform' }));
        parallaxCards.forEach((card) => window.gsap.set(card, { clearProps: 'transform' }));
      };
    });

    mm.add('(max-width: 1023px) and (prefers-reduced-motion: no-preference)', () => {
      window.ScrollTrigger.create({
        trigger: '#topology',
        start: 'top 82%',
        end: 'bottom 35%',
        scrub: true,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          applyTopologyProgress(self.progress);
        },
      });
    });

    mm.add('(prefers-reduced-motion: reduce)', () => {
      applyTopologyProgress(1);
    });
  } else {
    applyTopologyProgress(1);
  }

  /* --------------------------------------------------------------------------
     4. Bottom "For Your Tech Team" Generative Canvas (#vf-blueprint-canvas)
     -------------------------------------------------------------------------- */
  const TECH_DOMAINS = {
    agent: {
      nodeIdx: 0,
      node: 'NODE-01 · ORCHESTRATION',
      title: 'RUNTIME TELEMETRY · LIVE',
      metrics: [
        { label: 'P99 ROUTING', value: '11.4 ms', tone: 'text-ink-inverse' },
        { label: 'REPLAY INTEGRITY', value: '100.0%', tone: 'text-status-success-on-dark' },
        { label: 'ISOLATION', value: 'WASM + mTLS', tone: 'text-accent-on-dark' },
      ],
      file: 'blueprint://vektor/agent-router.toml',
      lines: [
        '<span class="text-accent-on-dark">[01]</span> dag.dispatch(plan_id="vf-9482", timeout_ms=250)',
        '<span class="text-status-info-on-dark">[02]</span> policy.guard(schema="v2_strict", retries=0)',
        '<span class="text-status-success-on-dark">[03]</span> span.commit(replay_hash="0x9e4f...b12a", status="PASS")',
      ],
    },
    edge: {
      nodeIdx: 1,
      node: 'NODE-02 · EDGE CRDT',
      title: 'CRDT ENGINE · SYNCED',
      metrics: [
        { label: 'LOCAL WRITE', value: '0.8 ms', tone: 'text-ink-inverse' },
        { label: 'DELTA RATIO', value: '8.4x', tone: 'text-status-success-on-dark' },
        { label: 'OFFLINE QUEUE', value: 'SQLITE AES', tone: 'text-accent-on-dark' },
      ],
      file: 'blueprint://vektor/edge-crdt.toml',
      lines: [
        '<span class="text-accent-on-dark">[01]</span> sqlite.mutate(table="field_ops", wal_seq=18402)',
        '<span class="text-status-info-on-dark">[02]</span> crdt.pack_delta(bytes=1420, cipher="AES-256-GCM")',
        '<span class="text-status-success-on-dark">[03]</span> mesh.reconcile(conflicts=0, drift_ms=3.2)',
      ],
    },
    cloud: {
      nodeIdx: 2,
      node: 'NODE-03 · RAFT & HNSW',
      title: 'DISTRIBUTED MESH · ACTIVE',
      metrics: [
        { label: 'CROSS-AZ SYNC', value: '31.0 ms', tone: 'text-ink-inverse' },
        { label: 'SHARD HEALTH', value: '16 / 16', tone: 'text-status-success-on-dark' },
        { label: 'CONSENSUS', value: 'RAFT QUORUM', tone: 'text-accent-on-dark' },
      ],
      file: 'blueprint://vektor/mesh-shards.toml',
      lines: [
        '<span class="text-accent-on-dark">[01]</span> raft.heartbeat(term=412, leader="us-east-1a")',
        '<span class="text-status-info-on-dark">[02]</span> hnsw.lookup(shard="vec-04", recall_ms=15.8)',
        '<span class="text-status-success-on-dark">[03]</span> ws.fanout(active_streams=84210, backpressure="0%")',
      ],
    },
    vpc: {
      nodeIdx: 3,
      node: 'NODE-04 · PRIVATE VPC',
      title: 'ENCLAVE ATTESTATION · OK',
      metrics: [
        { label: 'EGRESS DRIFT', value: '0.0 KB', tone: 'text-status-success-on-dark' },
        { label: 'UPTIME SLA', value: '99.99%', tone: 'text-ink-inverse' },
        { label: 'KEY CUSTODY', value: 'BYO-KMS', tone: 'text-accent-on-dark' },
      ],
      file: 'blueprint://vektor/private-vpc.tf',
      lines: [
        '<span class="text-accent-on-dark">[01]</span> terraform.verify(module="vf_enclave", drift=0)',
        '<span class="text-status-info-on-dark">[02]</span> kms.unwrap(arn="arn:aws:kms:us-east-1:key/91a")',
        '<span class="text-status-success-on-dark">[03]</span> audit.sink(format="SOC2-OTel", status="SEALED")',
      ],
    },
  };

  const TECH_KEYS = ['agent', 'edge', 'cloud', 'vpc'];
  let activeTechKey = 'agent';

  const canvasEl = document.getElementById('vf-blueprint-canvas');
  const canvasCtx = canvasEl ? canvasEl.getContext('2d') : null;

  const CANVAS_NODES = [
    { id: 'NODE-01', key: 'agent', u: -0.78, v: 0.32, z: 0.48 },
    { id: 'NODE-02', key: 'edge', u: -0.22, v: -0.45, z: 0.36 },
    { id: 'NODE-03', key: 'cloud', u: 0.28, v: 0.38, z: 0.56 },
    { id: 'NODE-04', key: 'vpc', u: 0.78, v: -0.32, z: 0.68 },
  ];

  const CANVAS_EDGES = [
    { from: 0, to: 1, color: '#006AFF', speed: 0.38, offset: 0.0 },
    { from: 1, to: 2, color: '#006AFF', speed: 0.44, offset: 0.35 },
    { from: 2, to: 3, color: '#4ADE80', speed: 0.36, offset: 0.7 },
    { from: 0, to: 2, color: '#60A5FA', speed: 0.26, offset: 0.2 },
    { from: 1, to: 3, color: '#4ADE80', speed: 0.29, offset: 0.55 },
  ];

  const sonarRings = [];
  let hoveredNodeIdx = -1;
  let canvasWidth = 0;
  let canvasHeight = 0;
  let canvasDpr = 1;
  let canvasVisible = true;
  let canvasRafId = null;

  function spawnSonar(nodeIdx, color = '#60A5FA') {
    sonarRings.push({
      nodeIdx,
      start: performance.now(),
      duration: 1350,
      color,
    });
    if (sonarRings.length > 8) {
      sonarRings.shift();
    }
  }

  function projectIso(u, v, z, w, h) {
    const cx = w * 0.5;
    const cy = h * 0.58;
    const scaleX = w * 0.36;
    const scaleY = h * 0.26;
    const px = cx + (u - v * 0.32) * scaleX;
    const py = cy + (v * 0.68 + u * 0.14) * scaleY - z * h * 0.26;
    return { x: px, y: py };
  }

  function resizeBlueprintCanvas() {
    if (!canvasEl || !canvasCtx) return;
    const rect = canvasEl.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    canvasDpr = Math.min(window.devicePixelRatio || 1, 2);
    canvasWidth = rect.width;
    canvasHeight = rect.height;
    canvasEl.width = Math.round(canvasWidth * canvasDpr);
    canvasEl.height = Math.round(canvasHeight * canvasDpr);
    canvasCtx.setTransform(canvasDpr, 0, 0, canvasDpr, 0, 0);
    renderBlueprintFrame(performance.now());
  }

  function renderBlueprintFrame(now) {
    if (!canvasCtx || canvasWidth <= 0 || canvasHeight <= 0) return;
    const ctx = canvasCtx;
    const w = canvasWidth;
    const h = canvasHeight;

    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#0B0A0A';
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
    ctx.lineWidth = 1;

    const gridSteps = 8;
    for (let i = 0; i <= gridSteps; i += 1) {
      const t = -1 + (2 * i) / gridSteps;
      const a = projectIso(t, -1, 0, w, h);
      const b = projectIso(t, 1, 0, w, h);
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();

      const c = projectIso(-1, t, 0, w, h);
      const d = projectIso(1, t, 0, w, h);
      ctx.beginPath();
      ctx.moveTo(c.x, c.y);
      ctx.lineTo(d.x, d.y);
      ctx.stroke();
    }

    const activeNodeIdx = TECH_DOMAINS[activeTechKey] ? TECH_DOMAINS[activeTechKey].nodeIdx : 0;
    const projected = CANVAS_NODES.map((node) => ({
      ...node,
      top: projectIso(node.u, node.v, node.z, w, h),
      floor: projectIso(node.u, node.v, 0, w, h),
    }));

    projected.forEach((pt, idx) => {
      const isActive = idx === activeNodeIdx || idx === hoveredNodeIdx;
      ctx.strokeStyle = isActive ? 'rgba(96, 165, 250, 0.55)' : 'rgba(255, 255, 255, 0.18)';
      ctx.lineWidth = isActive ? 1.5 : 1;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(pt.floor.x, pt.floor.y);
      ctx.lineTo(pt.top.x, pt.top.y);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = isActive ? '#60A5FA' : 'rgba(255, 255, 255, 0.3)';
      ctx.beginPath();
      ctx.arc(pt.floor.x, pt.floor.y, 2.2, 0, Math.PI * 2);
      ctx.fill();
    });

    const sec = now * 0.001;
    CANVAS_EDGES.forEach((edge) => {
      const a = projected[edge.from].top;
      const b = projected[edge.to].top;

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();

      const progress = prefersReducedMotion
        ? (0.45 + edge.offset) % 1
        : (sec * edge.speed + edge.offset) % 1;
      const tailProgress = Math.max(0, progress - 0.16);
      const px = a.x + (b.x - a.x) * progress;
      const py = a.y + (b.y - a.y) * progress;
      const tx = a.x + (b.x - a.x) * tailProgress;
      const ty = a.y + (b.y - a.y) * tailProgress;

      ctx.strokeStyle = edge.color;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(tx, ty);
      ctx.lineTo(px, py);
      ctx.stroke();

      ctx.fillStyle = edge.color === '#4ADE80' ? '#4ADE80' : '#60A5FA';
      ctx.beginPath();
      ctx.arc(px, py, 3, 0, Math.PI * 2);
      ctx.fill();
    });

    if (prefersReducedMotion) {
      const activePt = projected[activeNodeIdx].top;
      [16, 28].forEach((r, i) => {
        ctx.strokeStyle = i === 0 ? 'rgba(96, 165, 250, 0.55)' : 'rgba(74, 222, 128, 0.28)';
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.ellipse(activePt.x, activePt.y, r, r * 0.56, 0, 0, Math.PI * 2);
        ctx.stroke();
      });
    } else {
      for (let i = sonarRings.length - 1; i >= 0; i -= 1) {
        const ring = sonarRings[i];
        const age = now - ring.start;
        if (age >= ring.duration) {
          sonarRings.splice(i, 1);
          continue;
        }
        const t = age / ring.duration;
        const radius = 8 + t * 34;
        const alpha = (1 - t) * 0.78;
        const pt = projected[ring.nodeIdx].top;

        ctx.strokeStyle = ring.color === '#4ADE80'
          ? `rgba(74, 222, 128, ${alpha.toFixed(3)})`
          : `rgba(96, 165, 250, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.ellipse(pt.x, pt.y, radius, radius * 0.56, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
    }

    projected.forEach((pt, idx) => {
      const isSelected = idx === activeNodeIdx;
      const isHover = idx === hoveredNodeIdx;
      const rx = 12;
      const ry = 7;

      ctx.fillStyle = isSelected ? '#006AFF' : '#161514';
      ctx.strokeStyle = isSelected || isHover ? '#60A5FA' : 'rgba(255, 255, 255, 0.36)';
      ctx.lineWidth = isSelected ? 1.75 : 1.25;

      ctx.beginPath();
      ctx.moveTo(pt.top.x, pt.top.y - ry);
      ctx.lineTo(pt.top.x + rx, pt.top.y);
      ctx.lineTo(pt.top.x, pt.top.y + ry);
      ctx.lineTo(pt.top.x - rx, pt.top.y);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isSelected ? '#FFFFFF' : '#4ADE80';
      ctx.beginPath();
      ctx.arc(pt.top.x, pt.top.y, 2.3, 0, Math.PI * 2);
      ctx.fill();

      ctx.font = '500 11px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillStyle = isSelected ? '#60A5FA' : 'rgba(255, 255, 255, 0.72)';
      ctx.fillText(pt.id, pt.top.x, pt.top.y - 13);
    });

    ctx.font = '500 11px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillStyle = 'rgba(255, 255, 255, 0.52)';
    ctx.fillText('ORTHO-MESH · CLICK NODE FOR SONAR', 10, h - 10);
  }

  function startCanvasLoop() {
    if (canvasRafId || prefersReducedMotion || !canvasVisible || document.hidden) return;
    const tick = (now) => {
      if (prefersReducedMotion || !canvasVisible || document.hidden) {
        canvasRafId = null;
        return;
      }
      renderBlueprintFrame(now);
      canvasRafId = window.requestAnimationFrame(tick);
    };
    canvasRafId = window.requestAnimationFrame(tick);
  }

  function stopCanvasLoop() {
    if (canvasRafId) {
      window.cancelAnimationFrame(canvasRafId);
      canvasRafId = null;
    }
  }

  if (canvasEl && canvasCtx) {
    if (typeof window.ResizeObserver === 'function') {
      const ro = new window.ResizeObserver(() => resizeBlueprintCanvas());
      ro.observe(canvasEl);
    } else {
      window.addEventListener('resize', resizeBlueprintCanvas, { passive: true });
    }

    if (typeof window.IntersectionObserver === 'function') {
      const io = new window.IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          canvasVisible = Boolean(entry && entry.isIntersecting);
          if (canvasVisible) {
            resizeBlueprintCanvas();
            spawnSonar(TECH_DOMAINS[activeTechKey].nodeIdx, '#60A5FA');
            renderBlueprintFrame(performance.now());
            startCanvasLoop();
          } else {
            stopCanvasLoop();
          }
        },
        { threshold: 0.01 }
      );
      io.observe(canvasEl);
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        stopCanvasLoop();
      } else if (canvasVisible) {
        resizeBlueprintCanvas();
        renderBlueprintFrame(performance.now());
        startCanvasLoop();
      }
    });

    function findNearestNode(clientX, clientY) {
      const rect = canvasEl.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      let nearest = -1;
      let bestDist = 34;
      CANVAS_NODES.forEach((node, idx) => {
        const pt = projectIso(node.u, node.v, node.z, rect.width, rect.height);
        const dist = Math.hypot(pt.x - x, pt.y - y);
        if (dist < bestDist) {
          bestDist = dist;
          nearest = idx;
        }
      });
      return nearest;
    }

    canvasEl.addEventListener('mousemove', (event) => {
      const nearest = findNearestNode(event.clientX, event.clientY);
      if (nearest !== hoveredNodeIdx) {
        hoveredNodeIdx = nearest;
        if (nearest >= 0) {
          spawnSonar(nearest, '#60A5FA');
        }
        if (prefersReducedMotion) renderBlueprintFrame(performance.now());
      }
    });

    canvasEl.addEventListener('mouseleave', () => {
      hoveredNodeIdx = -1;
      if (prefersReducedMotion) renderBlueprintFrame(performance.now());
    });

    canvasEl.addEventListener('click', (event) => {
      const nearest = findNearestNode(event.clientX, event.clientY);
      const targetIdx = nearest >= 0 ? nearest : (TECH_DOMAINS[activeTechKey].nodeIdx + 1) % 4;
      spawnSonar(targetIdx, '#4ADE80');
      selectTechDomain(TECH_KEYS[targetIdx], false);
    });

    resizeBlueprintCanvas();
    spawnSonar(0, '#60A5FA');
    if (!prefersReducedMotion) {
      startCanvasLoop();
    }
  }

  /* --- Tech Team Domain Tabs --- */
  const techTabs = Array.from(document.querySelectorAll('.vf-tech-tab'));
  const techTermTitle = document.getElementById('vf-tech-term-title');
  const techTermNode = document.getElementById('vf-tech-term-node');
  const techFile = document.getElementById('vf-tech-file');
  const techTrace = document.getElementById('vf-tech-trace');
  const techMetricEls = [
    { label: document.getElementById('vf-tech-m1-label'), val: document.getElementById('vf-tech-m1-val') },
    { label: document.getElementById('vf-tech-m2-label'), val: document.getElementById('vf-tech-m2-val') },
    { label: document.getElementById('vf-tech-m3-label'), val: document.getElementById('vf-tech-m3-val') },
  ];

  function selectTechDomain(domainKey, emitSonar = true) {
    const data = TECH_DOMAINS[domainKey];
    if (!data) return;
    activeTechKey = domainKey;

    techTabs.forEach((tab) => {
      const selected = tab.dataset.techDomain === domainKey;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      tab.classList.toggle('border-inverse-strong', selected);
      tab.classList.toggle('bg-accent-on-dark-tint', selected);
      tab.classList.toggle('text-ink-inverse', selected);
      tab.classList.toggle('border-inverse', !selected);
      tab.classList.toggle('bg-surface-inverse-raised', !selected);
      tab.classList.toggle('hover:bg-surface-inverse-hover', !selected);
      tab.classList.toggle('text-ink-inverse-secondary', !selected);
    });

    if (techTermTitle) techTermTitle.textContent = data.title;
    if (techTermNode) techTermNode.textContent = data.node;
    if (techFile) techFile.textContent = data.file;

    data.metrics.forEach((metric, idx) => {
      const el = techMetricEls[idx];
      if (!el || !el.label || !el.val) return;
      el.label.textContent = metric.label;
      el.val.textContent = metric.value;
      el.val.className = `mt-1 ds-mono-kpi ds-tabular ${metric.tone}`;
    });

    if (techTrace) {
      techTrace.innerHTML = data.lines.map((line) => `<div>${line}</div>`).join('');
    }

    if (emitSonar) {
      spawnSonar(data.nodeIdx, '#4ADE80');
    }
    if (prefersReducedMotion) {
      renderBlueprintFrame(performance.now());
    }
  }

  techTabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectTechDomain(tab.dataset.techDomain));
    tab.addEventListener('keydown', (event) => {
      let nextIdx = null;
      if (event.key === 'ArrowRight') nextIdx = (index + 1) % techTabs.length;
      if (event.key === 'ArrowLeft') nextIdx = (index - 1 + techTabs.length) % techTabs.length;
      if (event.key === 'Home') nextIdx = 0;
      if (event.key === 'End') nextIdx = techTabs.length - 1;
      if (nextIdx !== null) {
        event.preventDefault();
        techTabs[nextIdx].focus();
        selectTechDomain(techTabs[nextIdx].dataset.techDomain);
      }
    });
  });

  reducedMotionQuery.addEventListener('change', (event) => {
    prefersReducedMotion = event.matches;
    if (lenis) {
      lenis.options.smoothWheel = !prefersReducedMotion;
    }
    if (prefersReducedMotion) {
      stopCanvasLoop();
      renderBlueprintFrame(performance.now());
      applyTopologyProgress(1);
    } else if (canvasVisible) {
      startCanvasLoop();
    }
  });

  if (document.fonts && document.fonts.ready && hasGsap) {
    document.fonts.ready.then(() => {
      window.ScrollTrigger.refresh();
    });
  }

  /* --------------------------------------------------------------------------
     5. Auto-Workflow Switchboard -> Perforated "Weekly Time-Saved Summary" Slip
     -------------------------------------------------------------------------- */
  const AUTOMATIONS = {
    'auto-reply': { name: 'Auto-Reply Customer Inquiries', hours: 6, errors: 6 },
    'flag-pricing': { name: 'Flag Pricing Mistakes', hours: 4, errors: 10 },
    'branch-sync': { name: 'Keep Every Branch Synced', hours: 5, errors: 8 },
    'profit-digest': { name: '7 PM Daily Profit Digest', hours: 2, errors: 4 },
  };

  const TEAM_SIZES = {
    small: { label: '1–10 Staff', mult: 1.0, plan: 'Starter Flow ($190 / mo)', code: 'S1' },
    medium: { label: '11–50 Staff', mult: 1.6, plan: 'Growth Team ($490 / mo)', code: 'S2' },
    large: { label: '50+ Staff', mult: 2.4, plan: 'Multi-Branch Scale ($1,250 / mo)', code: 'S3' },
  };

  const LAUNCH_TRACKS = {
    'guided-setup': {
      name: '2-Week Guided Setup',
      costLabel: '$2,400 one-time',
      timeline: 'Live in 14 days with your real customer messages',
    },
    'dedicated-team': {
      name: 'Done-For-You Team',
      costLabel: '$6,500 / mo',
      timeline: 'Dedicated specialists configure and run updates weekly',
    },
    'branch-rollout': {
      name: 'Multi-Branch Rollout',
      costLabel: '$14,000 one-time',
      timeline: 'Staff training, branch sync & private cloud handoff',
    },
  };

  const state = {
    modules: new Set(['auto-reply', 'flag-pricing']),
    scale: 'small',
    track: 'guided-setup',
    revision: 1,
  };

  const moduleBtns = Array.from(document.querySelectorAll('.vf-module-btn'));
  const scaleBtns = Array.from(document.querySelectorAll('.vf-scale-btn'));
  const trackBtns = Array.from(document.querySelectorAll('.vf-track-btn'));

  const slipIdEl = document.getElementById('vf-slip-id');
  const slipHoursEl = document.getElementById('vf-slip-hours');
  const slipErrorsEl = document.getElementById('vf-slip-errors');
  const slipModulesEl = document.getElementById('vf-slip-modules');
  const slipTrackNameEl = document.getElementById('vf-slip-track-name');
  const slipTrackCostEl = document.getElementById('vf-slip-track-cost');
  const slipTrackTimelineEl = document.getElementById('vf-slip-track-timeline');
  const slipPlanEl = document.getElementById('vf-slip-plan');
  const slipTeamEl = document.getElementById('vf-slip-team');
  const briefConfigPreviewEl = document.getElementById('vf-brief-config-preview');
  const fieldScopeEl = document.getElementById('vf-field-scope');
  const copySlipBtn = document.getElementById('vf-copy-slip-btn');
  const applySlipBtn = document.getElementById('vf-apply-slip-btn');
  const copyStatusEl = document.getElementById('vf-copy-status');

  function buildSummary() {
    const teamObj = TEAM_SIZES[state.scale];
    const trackObj = LAUNCH_TRACKS[state.track];
    const selectedModules = Array.from(state.modules).map((id) => AUTOMATIONS[id]).filter(Boolean);
    const hoursSaved = Math.round(selectedModules.reduce((sum, m) => sum + m.hours * teamObj.mult, 0));
    const errorsPrevented = Math.round(selectedModules.reduce((sum, m) => sum + m.errors * teamObj.mult, 0));

    let recommendedPlan = teamObj.plan;
    if (selectedModules.length >= 3 && state.scale === 'small') {
      recommendedPlan = TEAM_SIZES.medium.plan;
    }

    const modNames = selectedModules.length > 0 ? selectedModules.map((m) => m.name).join(' + ') : 'Manual Walkthrough Only';
    return {
      teamObj,
      trackObj,
      selectedModules,
      hoursSaved,
      errorsPrevented,
      recommendedPlan,
      scopeLine: `${modNames} | ${teamObj.label} | ${trackObj.name}`,
      previewLine: `${hoursSaved} hrs/wk saved · ${teamObj.label} · ${trackObj.name}`,
    };
  }

  function renderSwitchboard(animateSlip = true) {
    moduleBtns.forEach((btn) => {
      const id = btn.dataset.moduleId;
      const active = state.modules.has(id);
      btn.setAttribute('aria-pressed', String(active));
      btn.classList.toggle('border-accent-primary', active);
      btn.classList.toggle('bg-accent-soft', active);
      btn.classList.toggle('border-subtle', !active);
      btn.classList.toggle('bg-surface-base', !active);
      btn.classList.toggle('hover:border-strong', !active);

      const badge = btn.querySelector('.vf-module-badge');
      if (badge) {
        badge.textContent = active ? 'ON' : 'OFF';
        badge.className = active
          ? 'vf-module-badge rounded-pill bg-accent-primary text-ink-inverse px-2 py-0.5 ds-mono-micro shrink-0'
          : 'vf-module-badge rounded-pill bg-surface-subtle border border-subtle text-ink-secondary px-2 py-0.5 ds-mono-micro shrink-0';
      }
    });

    scaleBtns.forEach((btn) => {
      const active = btn.dataset.scaleId === state.scale;
      btn.setAttribute('aria-checked', String(active));
      btn.tabIndex = active ? 0 : -1;
      btn.classList.toggle('border-ink-primary', active);
      btn.classList.toggle('bg-ink-primary', active);
      btn.classList.toggle('text-ink-inverse', active);
      btn.classList.toggle('border-subtle', !active);
      btn.classList.toggle('bg-surface-subtle', !active);
      btn.classList.toggle('hover:bg-surface-muted', !active);
      btn.classList.toggle('text-ink-primary', !active);
    });

    trackBtns.forEach((btn) => {
      const active = btn.dataset.trackId === state.track;
      btn.setAttribute('aria-checked', String(active));
      btn.tabIndex = active ? 0 : -1;
      btn.classList.toggle('border-accent-primary', active);
      btn.classList.toggle('bg-accent-soft', active);
      btn.classList.toggle('border-subtle', !active);
      btn.classList.toggle('bg-surface-base', !active);
      btn.classList.toggle('hover:border-strong', !active);
    });

    const summary = buildSummary();

    if (slipIdEl) slipIdEl.textContent = `EST-${summary.teamObj.code}-${String(state.revision).padStart(2, '0')}`;
    if (slipHoursEl) slipHoursEl.textContent = `${summary.hoursSaved} hrs / wk`;
    if (slipErrorsEl) slipErrorsEl.textContent = `~${summary.errorsPrevented} errors prevented/mo`;

    if (slipModulesEl) {
      if (summary.selectedModules.length === 0) {
        slipModulesEl.innerHTML = `
          <div class="rounded-sm bg-status-warning-soft border border-status-warning-border p-3 text-body-sm text-status-warning-ink">
            <div>No automations turned on yet. Pick at least one to estimate weekly savings.</div>
            <button
              type="button"
              id="vf-restore-module-btn"
              class="mt-2 min-h-tap-min inline-flex items-center rounded-pill border border-status-warning-border bg-surface-base px-3.5 py-1.5 ds-mono-sm text-status-warning-ink hover:bg-surface-subtle"
            >
              Restore Auto-Reply
            </button>
          </div>
        `;
        const restoreBtn = document.getElementById('vf-restore-module-btn');
        if (restoreBtn) {
          restoreBtn.addEventListener('click', () => {
            state.modules.add('auto-reply');
            state.revision += 1;
            renderSwitchboard(true);
          });
        }
      } else {
        slipModulesEl.innerHTML = summary.selectedModules
          .map((mod) => {
            const hrs = Math.round(mod.hours * summary.teamObj.mult);
            return `
              <div class="flex items-center justify-between gap-2">
                <span>${mod.name}</span>
                <span class="font-semibold text-status-success-ink">+${hrs} hrs/wk</span>
              </div>
            `;
          })
          .join('');
      }
    }

    if (slipTrackNameEl) slipTrackNameEl.textContent = summary.trackObj.name;
    if (slipTrackCostEl) slipTrackCostEl.textContent = summary.trackObj.costLabel;
    if (slipTrackTimelineEl) slipTrackTimelineEl.textContent = summary.trackObj.timeline;
    if (slipPlanEl) slipPlanEl.textContent = summary.recommendedPlan;
    if (slipTeamEl) slipTeamEl.textContent = summary.teamObj.label;
    if (briefConfigPreviewEl) briefConfigPreviewEl.textContent = summary.previewLine;
    if (fieldScopeEl && !fieldScopeEl.dataset.userEdited) {
      fieldScopeEl.value = summary.scopeLine;
    }

    if (animateSlip) {
      triggerSlipPrinterFeed();
    }
  }

  moduleBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.moduleId;
      if (!AUTOMATIONS[id]) return;
      if (state.modules.has(id)) {
        state.modules.delete(id);
      } else {
        state.modules.add(id);
      }
      state.revision += 1;
      renderSwitchboard(true);
    });
  });

  function bindRadioGroup(buttons, onSelect) {
    buttons.forEach((btn, idx) => {
      btn.addEventListener('click', () => onSelect(btn));
      btn.addEventListener('keydown', (event) => {
        let next = null;
        if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (idx + 1) % buttons.length;
        if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (idx - 1 + buttons.length) % buttons.length;
        if (next !== null) {
          event.preventDefault();
          buttons[next].focus();
          onSelect(buttons[next]);
        }
      });
    });
  }

  bindRadioGroup(scaleBtns, (btn) => {
    const id = btn.dataset.scaleId;
    if (!TEAM_SIZES[id] || state.scale === id) return;
    state.scale = id;
    state.revision += 1;
    renderSwitchboard(true);
  });

  bindRadioGroup(trackBtns, (btn) => {
    const id = btn.dataset.trackId;
    if (!LAUNCH_TRACKS[id] || state.track === id) return;
    state.track = id;
    state.revision += 1;
    renderSwitchboard(true);
  });

  if (applySlipBtn) {
    applySlipBtn.addEventListener('click', () => {
      const summary = buildSummary();
      if (fieldScopeEl) {
        delete fieldScopeEl.dataset.userEdited;
        fieldScopeEl.value = summary.scopeLine;
      }
      if (briefConfigPreviewEl) {
        briefConfigPreviewEl.textContent = summary.previewLine;
      }
    });
  }

  if (copySlipBtn) {
    copySlipBtn.addEventListener('click', async () => {
      const summary = buildSummary();
      const text = [
        `Vektor Foundry Weekly Time-Saved Summary (${slipIdEl ? slipIdEl.textContent : 'EST'})`,
        `Weekly Hours Saved: ${summary.hoursSaved} hrs / wk`,
        `Errors Prevented: ~${summary.errorsPrevented} / mo`,
        `Automations: ${summary.selectedModules.map((m) => m.name).join(', ') || 'None'}`,
        `Team Size: ${summary.teamObj.label}`,
        `Launch Support: ${summary.trackObj.name} (${summary.trackObj.costLabel})`,
        `Recommended Plan: ${summary.recommendedPlan}`,
      ].join('\n');

      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(text);
        }
        if (copyStatusEl) {
          copyStatusEl.textContent = 'Summary copied to clipboard.';
          window.setTimeout(() => {
            if (copyStatusEl) copyStatusEl.textContent = '';
          }, 2600);
        }
      } catch {
        if (copyStatusEl) {
          copyStatusEl.textContent = 'Summary ready—click Send With Walkthrough Request.';
        }
      }
    });
  }

  /* --------------------------------------------------------------------------
     6. Pricing Plan Buttons -> Sync Switchboard
     -------------------------------------------------------------------------- */
  const TIER_PRESETS = {
    starter: { modules: ['auto-reply', 'flag-pricing', 'profit-digest'], scale: 'small', track: 'guided-setup' },
    growth: { modules: ['auto-reply', 'flag-pricing', 'branch-sync', 'profit-digest'], scale: 'medium', track: 'guided-setup' },
    scale: { modules: ['auto-reply', 'flag-pricing', 'branch-sync', 'profit-digest'], scale: 'large', track: 'branch-rollout' },
  };

  document.querySelectorAll('[data-select-tier]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const preset = TIER_PRESETS[btn.dataset.selectTier];
      if (!preset) return;
      state.modules = new Set(preset.modules);
      state.scale = preset.scale;
      state.track = preset.track;
      state.revision += 1;
      if (fieldScopeEl) delete fieldScopeEl.dataset.userEdited;
      renderSwitchboard(true);
      scrollToTarget(document.getElementById('configurator'));
    });
  });

  renderSwitchboard(false);

  /* --------------------------------------------------------------------------
     7. 4-Field Walkthrough Request Form Validation
     -------------------------------------------------------------------------- */
  const scopingForm = document.getElementById('vf-scoping-form');
  const formSuccessEl = document.getElementById('vf-form-success');
  const dispatchRefEl = document.getElementById('vf-dispatch-ref');
  const dispatchSummaryEl = document.getElementById('vf-dispatch-summary');
  const resetFormBtn = document.getElementById('vf-reset-form-btn');

  const fields = [
    {
      input: document.getElementById('vf-field-name'),
      error: document.getElementById('vf-error-name'),
      validate: (val) => (val.trim().length >= 2 ? '' : 'Enter your name (at least 2 characters).'),
    },
    {
      input: document.getElementById('vf-field-email'),
      error: document.getElementById('vf-error-email'),
      validate: (val) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim()) ? '' : 'Enter a valid work email address.'),
    },
    {
      input: document.getElementById('vf-field-scope'),
      error: document.getElementById('vf-error-scope'),
      validate: (val) => (val.trim().length >= 3 ? '' : 'Describe which automations or team size you need.'),
    },
    {
      input: document.getElementById('vf-field-notes'),
      error: document.getElementById('vf-error-notes'),
      validate: (val) => (val.trim().length >= 10 ? '' : 'Tell us what you want automated first (at least 10 characters).'),
    },
  ];

  if (fieldScopeEl) {
    fieldScopeEl.addEventListener('input', () => {
      fieldScopeEl.dataset.userEdited = 'true';
    });
  }

  function setFieldError(fieldObj, message) {
    const { input, error } = fieldObj;
    if (!input || !error) return;
    const hasError = Boolean(message);
    input.setAttribute('aria-invalid', String(hasError));
    input.classList.toggle('vf-input-invalid', hasError);
    error.textContent = message;
    error.classList.toggle('hidden', !hasError);
    if (hasError) {
      input.setAttribute('aria-describedby', error.id);
    } else {
      input.removeAttribute('aria-describedby');
    }
  }

  fields.forEach((fieldObj) => {
    if (!fieldObj.input) return;
    fieldObj.input.addEventListener('input', () => {
      if (fieldObj.input.getAttribute('aria-invalid') === 'true') {
        const msg = fieldObj.validate(fieldObj.input.value);
        setFieldError(fieldObj, msg);
      }
    });
  });

  if (scopingForm) {
    scopingForm.addEventListener('submit', (event) => {
      event.preventDefault();
      let firstInvalid = null;

      fields.forEach((fieldObj) => {
        if (!fieldObj.input) return;
        const msg = fieldObj.validate(fieldObj.input.value);
        setFieldError(fieldObj, msg);
        if (msg && !firstInvalid) {
          firstInvalid = fieldObj.input;
        }
      });

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      const refNum = 4100 + (state.revision * 17) % 890;
      const estId = slipIdEl ? slipIdEl.textContent : 'EST-S1-01';
      if (dispatchRefEl) dispatchRefEl.textContent = `REF: VF-BRF-${refNum}`;

      if (dispatchSummaryEl) {
        dispatchSummaryEl.textContent = [
          `NAME:    ${fields[0].input.value.trim()}`,
          `EMAIL:   ${fields[1].input.value.trim()}`,
          `EST:     ${estId} (${slipHoursEl ? slipHoursEl.textContent : '10 hrs / wk'})`,
          `SCOPE:   ${fields[2].input.value.trim()}`,
          `NOTES:   ${fields[3].input.value.trim()}`,
          `STATUS:  Sent to hello@vektorfoundry.dev (reply within 1 business day)`,
        ].join('\n');
      }

      scopingForm.classList.add('hidden');
      if (formSuccessEl) {
        formSuccessEl.classList.remove('hidden');
      }
    });
  }

  if (resetFormBtn && scopingForm && formSuccessEl) {
    resetFormBtn.addEventListener('click', () => {
      formSuccessEl.classList.add('hidden');
      scopingForm.classList.remove('hidden');
      if (fields[0].input) fields[0].input.focus();
    });
  }
})();
