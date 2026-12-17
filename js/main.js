/* ==========================================================================
   MIWAI.ORG — Interactive Enhancements (Pure Vanilla JS)
   ========================================================================== */

(function () {
  'use strict';

  const root = document.documentElement;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 1. Theme Toggle (Dark / Light) ---------- */
  const savedTheme = localStorage.getItem('miwai-theme');
  if (savedTheme === 'light' || savedTheme === 'dark') {
    root.setAttribute('data-theme', savedTheme);
  }

  const themeBtn = document.getElementById('theme-toggle');
  if (themeBtn) {
    const syncThemeAria = () => {
      themeBtn.setAttribute('aria-pressed', String(root.getAttribute('data-theme') === 'light'));
    };
    syncThemeAria();
    themeBtn.addEventListener('click', () => {
      const current = root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
      const next = current === 'light' ? 'dark' : 'light';
      root.setAttribute('data-theme', next);
      localStorage.setItem('miwai-theme', next);
      syncThemeAria();
    });
  }

  /* ---------- 2. Accessible Mobile Navigation Drawer ---------- */
  const menuBtn = document.getElementById('menu-toggle');
  const navLinks = document.getElementById('nav-links');
  const siteHeader = document.querySelector('.site-header');
  if (menuBtn && navLinks) {
    const closeNav = (returnFocus = false) => {
      if (!navLinks.classList.contains('open')) return;
      navLinks.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
      if (returnFocus) menuBtn.focus();
    };

    menuBtn.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => closeNav(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navLinks.classList.contains('open')) {
        closeNav(true);
      }
    });

    document.addEventListener('click', (e) => {
      if (navLinks.classList.contains('open') && siteHeader && !siteHeader.contains(e.target)) {
        closeNav(false);
      }
    });
  }

  /* ---------- 3. Scroll Progress Bar & Floating Back-to-Top ---------- */
  let progressBar = null;
  if (siteHeader) {
    progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    progressBar.setAttribute('aria-hidden', 'true');
    siteHeader.appendChild(progressBar);
  }

  const backToTop = document.createElement('button');
  backToTop.id = 'back-to-top';
  backToTop.type = 'button';
  backToTop.className = 'back-to-top';
  backToTop.setAttribute('aria-label', 'Back to top');
  backToTop.textContent = '↑';
  document.body.appendChild(backToTop);

  backToTop.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  });

  let scrollTicking = false;
  function updateScrollUI() {
    scrollTicking = false;
    const scrollY = window.scrollY || window.pageYOffset || 0;
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    if (progressBar) {
      const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, scrollY / maxScroll)) : 0;
      progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }

    backToTop.classList.toggle('visible', scrollY > 400);
  }

  function onScrollOrResize() {
    if (!scrollTicking) {
      scrollTicking = true;
      requestAnimationFrame(updateScrollUI);
    }
  }

  window.addEventListener('scroll', onScrollOrResize, { passive: true });
  window.addEventListener('resize', onScrollOrResize, { passive: true });
  updateScrollUI();

  /* ---------- 4. Live MIWAI 2027 Countdown ---------- */
  const countdownEl = document.querySelector('[data-countdown-target]');
  if (countdownEl) {
    const primaryTarget = Date.parse(countdownEl.getAttribute('data-countdown-target') || '');
    const fallbackAttr = countdownEl.getAttribute('data-countdown-fallback');
    const fallbackTarget = fallbackAttr ? Date.parse(fallbackAttr) : NaN;
    const fallbackLabel = countdownEl.getAttribute('data-countdown-fallback-label') || 'Until Conference Opens';
    const captionEl = countdownEl.querySelector('[data-countdown-caption]');
    const daysEl = countdownEl.querySelector('[data-unit="days"]');
    const hoursEl = countdownEl.querySelector('[data-unit="hours"]');
    const minutesEl = countdownEl.querySelector('[data-unit="minutes"]');
    const secondsEl = countdownEl.querySelector('[data-unit="seconds"]');

    const pad = (n) => String(Math.max(0, n)).padStart(2, '0');

    function updateCountdown() {
      const now = Date.now();
      let target = primaryTarget;
      let usingFallback = false;

      if (!Number.isFinite(target) || now >= target) {
        if (Number.isFinite(fallbackTarget) && now < fallbackTarget) {
          target = fallbackTarget;
          usingFallback = true;
        } else {
          target = now;
        }
      }

      if (usingFallback && captionEl) {
        captionEl.textContent = fallbackLabel;
      }

      const diff = Math.max(0, target - now);
      const totalSeconds = Math.floor(diff / 1000);
      const days = Math.floor(totalSeconds / 86400);
      const hours = Math.floor((totalSeconds % 86400) / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);
      const seconds = totalSeconds % 60;

      if (daysEl) daysEl.textContent = String(days);
      if (hoursEl) hoursEl.textContent = pad(hours);
      if (minutesEl) minutesEl.textContent = pad(minutes);
      if (secondsEl) secondsEl.textContent = pad(seconds);
    }

    updateCountdown();
    setInterval(updateCountdown, prefersReduced ? 60000 : 1000);
  }

  /* ---------- 5. Scroll Reveal Animations ---------- */
  const reveals = document.querySelectorAll('.reveal');
  if (reveals.length && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('visible'));
  }

  /* ---------- 6. Subtle Neural Network Canvas (Hero) ---------- */
  const canvas = document.getElementById('neural-canvas');
  if (canvas && !prefersReduced) {
    const ctx = canvas.getContext('2d');
    const heroEl = canvas.closest('.hero') || canvas.parentElement;
    const aiFaceWrap = heroEl ? heroEl.querySelector('.hero-ai-face') : null;
    const aiStage = aiFaceWrap ? aiFaceWrap.querySelector('.hero-ai-stage') : null;
    let width = 0;
    let height = 0;
    let nodes = [];
    let circuits = [];
    let packets = [];
    let pulses = [];
    let rafId = null;
    let isInViewport = true;
    let pulseTimer = null;
    const mouse = { x: null, y: null, nx: 0, ny: 0 };
    const tilt = { rx: 0, ry: 0, tx: 0, ty: 0 };

    function buildCircuits() {
      circuits = [];
      packets = [];
      const grid = 16;
      const snap = (v) => Math.round(v / grid) * grid;
      const busCount = Math.min(10, Math.max(5, Math.floor(width / 155)));

      for (let i = 0; i < busCount; i++) {
        const fromLeft = i < busCount * 0.72;
        const startX = snap(fromLeft ? width * (0.04 + Math.random() * 0.32) : width * (0.45 + Math.random() * 0.42));
        const startY = snap(height * (0.1 + Math.random() * 0.78));
        const dir = fromLeft ? 1 : (Math.random() < 0.5 ? 1 : -1);
        const lanes = Math.random() < 0.65 ? 2 : 3; // 2-3 parallel copper bus lanes
        const laneGap = 7;

        // Build master orthogonal + exact 45-degree chamfer path
        const segSpec = [];
        const segs = 3 + Math.floor(Math.random() * 3);
        for (let s = 0; s < segs; s++) {
          if (s % 2 === 0) {
            segSpec.push({ type: 'h', len: snap(64 + Math.random() * 128) });
          } else {
            const d45 = snap(32 + Math.random() * 64);
            const signY = Math.random() < 0.5 ? 1 : -1;
            segSpec.push({ type: 'd45', d: d45, signY });
          }
        }

        const hasChip = Math.random() < 0.55;

        for (let lane = 0; lane < lanes; lane++) {
          const offset = (lane - (lanes - 1) / 2) * laneGap;
          let x = startX;
          let y = startY + offset;
          const pts = [{ x, y }];

          for (let s = 0; s < segSpec.length; s++) {
            const sp = segSpec[s];
            if (sp.type === 'h') {
              x += dir * sp.len;
            } else {
              // Exact 45° diagonal: |dx| === |dy|
              x += dir * sp.d;
              y += sp.signY * sp.d;
            }
            if (x < 16 || x > width - 16 || y < 20 || y > height - 20) break;
            pts.push({ x, y });
          }

          if (pts.length < 2) continue;

          let totalLen = 0;
          const segLens = [];
          for (let k = 0; k < pts.length - 1; k++) {
            const d = Math.hypot(pts[k + 1].x - pts[k].x, pts[k + 1].y - pts[k].y);
            segLens.push(d);
            totalLen += d;
          }
          if (totalLen < 48) continue;

          const trace = {
            pts,
            segLens,
            totalLen,
            glow: 0,
            chip: hasChip && lane === 0 && pts.length >= 3 ? pts[1] : null,
          };
          circuits.push(trace);

          packets.push({
            trace,
            dist: (lane * 45 + Math.random() * totalLen) % totalLen,
            speed: 0.9 + (i % 3) * 0.25,
            dir: dir > 0 ? 1 : -1,
            colorIdx: (i + lane) % 3,
          });
        }
      }
    }

    function pointAtDist(trace, dist) {
      let rem = Math.max(0, Math.min(trace.totalLen, dist));
      for (let i = 0; i < trace.segLens.length; i++) {
        const sl = trace.segLens[i];
        if (rem <= sl || i === trace.segLens.length - 1) {
          const t = sl > 0 ? rem / sl : 0;
          const a = trace.pts[i];
          const b = trace.pts[i + 1];
          return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t };
        }
        rem -= sl;
      }
      return trace.pts[0];
    }

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      width = canvas.width = rect.width;
      height = canvas.height = rect.height;
      const count = Math.min(54, Math.max(22, Math.floor((width * height) / 24000)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        r: Math.random() * 1.8 + 1.2,
      }));
      buildCircuits();
    }

    heroEl.addEventListener('mousemove', (e) => {
      const rect = heroEl.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    });

    heroEl.addEventListener('mouseleave', () => {
      mouse.x = null;
      mouse.y = null;
    });

    heroEl.addEventListener('click', (e) => {
      if (e.target.closest('a, button, input')) return;
      const rect = heroEl.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      pulses.push({ x: px, y: py, r: 8, maxR: Math.max(width, height) * 0.45, alpha: 0.75 });
      // Energize nearby circuit traces & spawn fast data surge packets
      circuits.forEach((trace) => {
        const near = trace.pts.some((pt) => Math.hypot(pt.x - px, pt.y - py) < 260);
        if (near) {
          trace.glow = 1;
          if (packets.length < 56) {
            packets.push({
              trace,
              dist: 0,
              speed: 2.8 + Math.random() * 1.4,
              dir: 1,
              colorIdx: Math.floor(Math.random() * 3),
              ephemeral: true,
            });
          }
        }
      });
      if (aiFaceWrap) {
        aiFaceWrap.classList.add('is-pulsing');
        clearTimeout(pulseTimer);
        pulseTimer = setTimeout(() => aiFaceWrap.classList.remove('is-pulsing'), 520);
      }
    });

    function draw() {
      if (document.hidden || !isInViewport) {
        rafId = null;
        return;
      }

      ctx.clearRect(0, 0, width, height);
      const isLight = root.getAttribute('data-theme') === 'light';
      const nodeColor = isLight ? 'rgba(2, 132, 199, 0.55)' : 'rgba(56, 189, 248, 0.65)';
      const lineRGB = isLight ? '79, 70, 229' : '56, 189, 248';
      const packetColors = isLight
        ? ['rgba(2, 132, 199, 0.95)', 'rgba(79, 70, 229, 0.95)', 'rgba(5, 150, 105, 0.95)']
        : ['rgba(56, 189, 248, 1)', 'rgba(129, 140, 248, 1)', 'rgba(52, 211, 153, 0.95)'];
      const maxDist = 145;

      /* 1. Interactive 45°/90° PCB Neural Circuit Traces */
      for (let c = 0; c < circuits.length; c++) {
        const trace = circuits[c];
        let proximity = 0;
        if (mouse.x !== null) {
          for (let k = 0; k < trace.pts.length; k++) {
            const d = Math.hypot(trace.pts[k].x - mouse.x, trace.pts[k].y - mouse.y);
            if (d < 210) {
              proximity = Math.max(proximity, 1 - d / 210);
            }
          }
        }
        trace.glow += (proximity - trace.glow) * 0.08;
        const baseAlpha = isLight ? 0.14 : 0.18;
        const alpha = baseAlpha + trace.glow * (isLight ? 0.42 : 0.55);

        ctx.strokeStyle = `rgba(${lineRGB}, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 1 + trace.glow * 1.1;
        ctx.beginPath();
        ctx.moveTo(trace.pts[0].x, trace.pts[0].y);
        for (let k = 1; k < trace.pts.length; k++) {
          ctx.lineTo(trace.pts[k].x, trace.pts[k].y);
        }
        ctx.stroke();

        // Circuit terminal pads (hollow PCB vias) at start and end
        const ends = [trace.pts[0], trace.pts[trace.pts.length - 1]];
        for (let e = 0; e < ends.length; e++) {
          const pt = ends[e];
          const padR = 3.2 + trace.glow * 1.2;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, padR, 0, Math.PI * 2);
          ctx.fillStyle = isLight ? '#f8fafc' : '#060913';
          ctx.fill();
          ctx.strokeStyle = `rgba(${lineRGB}, ${Math.min(0.95, alpha + 0.3).toFixed(3)})`;
          ctx.lineWidth = 1.4;
          ctx.stroke();

          // Inner drill ring accent
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 1.1, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${lineRGB}, ${Math.min(0.9, alpha + 0.2).toFixed(3)})`;
          ctx.fill();

          // Snap strict 90° + 45° PCB trace bridge to pointer when close
          if (mouse.x !== null) {
            const dx = mouse.x - pt.x;
            const dy = mouse.y - pt.y;
            const d = Math.hypot(dx, dy);
            if (d < 160 && d > 12) {
              const bAlpha = (1 - d / 160) * (isLight ? 0.5 : 0.62);
              const adx = Math.abs(dx);
              const ady = Math.abs(dy);
              const diag = Math.min(adx, ady);
              const midX = adx > ady ? pt.x + Math.sign(dx) * (adx - diag) : pt.x;
              const midY = ady > adx ? pt.y + Math.sign(dy) * (ady - diag) : pt.y;

              ctx.strokeStyle = `rgba(129, 140, 248, ${bAlpha.toFixed(3)})`;
              ctx.lineWidth = 1.25;
              ctx.beginPath();
              ctx.moveTo(pt.x, pt.y);
              ctx.lineTo(midX, midY);
              ctx.lineTo(mouse.x, mouse.y);
              ctx.stroke();
            }
          }
        }

        // Miniature SMD IC Microchip at select PCB junctions
        if (trace.chip) {
          const cx = trace.chip.x;
          const cy = trace.chip.y;
          const cw = 16;
          const ch = 12;
          const chipAlpha = Math.min(0.9, alpha + 0.18);
          ctx.fillStyle = isLight ? 'rgba(248, 250, 252, 0.92)' : 'rgba(6, 9, 19, 0.9)';
          ctx.strokeStyle = `rgba(${lineRGB}, ${chipAlpha.toFixed(3)})`;
          ctx.lineWidth = 1.1;
          ctx.fillRect(cx - cw / 2, cy - ch / 2, cw, ch);
          ctx.strokeRect(cx - cw / 2, cy - ch / 2, cw, ch);
          // IC Pin leads (top & bottom)
          for (let pin = -4; pin <= 4; pin += 4) {
            ctx.beginPath();
            ctx.moveTo(cx + pin, cy - ch / 2);
            ctx.lineTo(cx + pin, cy - ch / 2 - 3);
            ctx.moveTo(cx + pin, cy + ch / 2);
            ctx.lineTo(cx + pin, cy + ch / 2 + 3);
            ctx.stroke();
          }
        }
      }

      /* 2. Traveling Luminous Data Packets along Circuit Traces */
      for (let i = packets.length - 1; i >= 0; i--) {
        const pkt = packets[i];
        const boost = 1 + pkt.trace.glow * 2.2;
        pkt.dist += pkt.speed * boost * pkt.dir;

        if (pkt.dist > pkt.trace.totalLen || pkt.dist < 0) {
          if (pkt.ephemeral) {
            packets.splice(i, 1);
            continue;
          }
          pkt.dist = pkt.dir > 0 ? 0 : pkt.trace.totalLen;
        }

        const head = pointAtDist(pkt.trace, pkt.dist);
        const tail = pointAtDist(pkt.trace, pkt.dist - pkt.dir * (18 + pkt.trace.glow * 14));
        const col = packetColors[pkt.colorIdx];

        const grad = ctx.createLinearGradient(tail.x, tail.y, head.x, head.y);
        grad.addColorStop(0, 'rgba(56, 189, 248, 0)');
        grad.addColorStop(1, col);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2.2 + pkt.trace.glow * 1.1;
        ctx.beginPath();
        ctx.moveTo(tail.x, tail.y);
        ctx.lineTo(head.x, head.y);
        ctx.stroke();

        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.arc(head.x, head.y, 2.3 + pkt.trace.glow * 1.3, 0, Math.PI * 2);
        ctx.fill();
      }

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;

        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dx = n.x - m.x;
          const dy = n.y - m.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.28;
            ctx.strokeStyle = `rgba(${lineRGB}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.stroke();
          }
        }

        if (mouse.x !== null) {
          const md = Math.hypot(n.x - mouse.x, n.y - mouse.y);
          if (md < 170) {
            const alpha = (1 - md / 170) * 0.45;
            ctx.strokeStyle = `rgba(129, 140, 248, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }

        ctx.fillStyle = nodeColor;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      }

      /* Synaptic Pulse Ripples on Hero Click */
      for (let i = pulses.length - 1; i >= 0; i--) {
        const p = pulses[i];
        p.r += 5.5;
        p.alpha *= 0.962;
        if (p.alpha < 0.015 || p.r > p.maxR) {
          pulses.splice(i, 1);
          continue;
        }
        ctx.strokeStyle = `rgba(${lineRGB}, ${p.alpha.toFixed(3)})`;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = `rgba(129, 140, 248, ${(p.alpha * 0.55).toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, Math.max(0, p.r - 14), 0, Math.PI * 2);
        ctx.stroke();
      }

      /* Gentle Vertical Floating Motion for AI Robot */
      if (aiStage && width > 820) {
        const floatY = Math.sin(performance.now() * 0.0014) * 8;
        aiStage.style.transform = `translate3d(0, calc(-50% + ${floatY.toFixed(2)}px), 0)`;
      }

      rafId = requestAnimationFrame(draw);
    }

    function syncAnimationState() {
      if (!document.hidden && isInViewport) {
        if (rafId === null) {
          rafId = requestAnimationFrame(draw);
        }
      } else if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    document.addEventListener('visibilitychange', syncAnimationState);

    if (heroEl && 'IntersectionObserver' in window) {
      const heroObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            isInViewport = entry.isIntersecting;
            syncAnimationState();
          });
        },
        { threshold: 0 }
      );
      heroObserver.observe(heroEl);
    }

    let resizeTimer = null;
    function onCanvasResize() {
      clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(resize, 120);
    }

    resize();
    window.addEventListener('resize', onCanvasResize, { passive: true });
    syncAnimationState();
  }

  /* ---------- 7. Upgraded Search & Category Filter ---------- */
  const filterContainers = document.querySelectorAll('[data-filter-group]');
  filterContainers.forEach((group) => {
    const groupName = group.getAttribute('data-filter-group');
    const items = Array.from(document.querySelectorAll(`[data-filter-item="${groupName}"]`));
    const sections = Array.from(document.querySelectorAll(`[data-filter-section="${groupName}"]`));
    const pills = Array.from(group.querySelectorAll('[data-filter-value]'));
    const searchInput = group.querySelector('[data-filter-search]');
    const emptyState = document.querySelector(`[data-filter-empty="${groupName}"]`);

    let statusEl = document.querySelector(`[data-filter-status="${groupName}"]`);
    if (!statusEl) {
      statusEl = document.createElement('div');
      statusEl.className = 'sr-only';
      statusEl.setAttribute('data-filter-status', groupName);
      statusEl.setAttribute('role', 'status');
      statusEl.setAttribute('aria-live', 'polite');
      group.insertAdjacentElement('afterend', statusEl);
    }

    let activeCategory = 'all';
    let searchTerm = '';

    pills.forEach((pill) => {
      const isActive = pill.classList.contains('active');
      pill.setAttribute('aria-pressed', String(isActive));
      if (isActive) {
        activeCategory = pill.getAttribute('data-filter-value') || 'all';
      }
    });

    function applyFilter(announce = true) {
      let visibleCount = 0;
      const q = searchTerm.trim().toLowerCase();

      items.forEach((item) => {
        const categories = (item.getAttribute('data-category') || '').toLowerCase().split(/\s+/);
        const text = item.textContent.toLowerCase();
        const matchesCat = activeCategory === 'all' || categories.includes(activeCategory);
        const matchesSearch = !q || text.includes(q);

        if (matchesCat && matchesSearch) {
          item.style.display = '';
          visibleCount++;
        } else {
          item.style.display = 'none';
        }
      });

      sections.forEach((section) => {
        const sectionItems = Array.from(section.querySelectorAll(`[data-filter-item="${groupName}"]`));
        const hasVisible = sectionItems.some((item) => item.style.display !== 'none');
        section.style.display = hasVisible ? '' : 'none';
      });

      if (emptyState) {
        emptyState.style.display = visibleCount === 0 ? 'block' : 'none';
      }

      if (announce && statusEl) {
        statusEl.textContent =
          visibleCount === 0
            ? 'No matching items found.'
            : `Showing ${visibleCount} ${visibleCount === 1 ? 'item' : 'items'}.`;
      }
    }

    pills.forEach((pill) => {
      pill.addEventListener('click', () => {
        pills.forEach((p) => {
          p.classList.remove('active');
          p.setAttribute('aria-pressed', 'false');
        });
        pill.classList.add('active');
        pill.setAttribute('aria-pressed', 'true');
        activeCategory = pill.getAttribute('data-filter-value') || 'all';
        applyFilter(true);
      });
    });

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        searchTerm = e.target.value;
        applyFilter(true);
      });
    }
  });

  /* ---------- 8. BibTeX Copy Handler ---------- */
  function copyTextToClipboard(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      return navigator.clipboard.writeText(text).catch(() => fallbackCopyText(text));
    }
    return Promise.resolve(fallbackCopyText(text));
  }

  function fallbackCopyText(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    textarea.style.pointerEvents = 'none';
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand('copy');
    } finally {
      document.body.removeChild(textarea);
    }
  }

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-bibtex]');
    if (!btn) return;
    const raw = btn.getAttribute('data-bibtex') || '';
    if (!raw) return;

    const bibtex = raw.replace(/\\n/g, '\n');
    if (!btn.dataset.originalHtml) {
      btn.dataset.originalHtml = btn.innerHTML;
    }

    copyTextToClipboard(bibtex).then(() => {
      btn.classList.add('is-copied');
      btn.textContent = '✓ Copied BibTeX';
      clearTimeout(Number(btn.dataset.copyTimer || 0));
      const timerId = window.setTimeout(() => {
        btn.classList.remove('is-copied');
        if (btn.dataset.originalHtml) {
          btn.innerHTML = btn.dataset.originalHtml;
        }
      }, 2000);
      btn.dataset.copyTimer = String(timerId);
    });
  });

  /* ---------- 9. Interactive Global Footprint Map Handler ---------- */
  const footprintMaps = document.querySelectorAll('[data-footprint-map]');
  footprintMaps.forEach((mapCard) => {
    const pins = Array.from(mapCard.querySelectorAll('[data-map-pin]'));
    if (!pins.length) return;

    const countryEl = mapCard.querySelector('[data-map-country]') || mapCard.querySelector('.map-info-country');
    const badgeEl = mapCard.querySelector('[data-map-badge]');
    const metaEl = mapCard.querySelector('[data-map-meta]') || mapCard.querySelector('.map-info-meta');
    const yearsEl = mapCard.querySelector('[data-map-years]') || mapCard.querySelector('.map-info-years');
    const linkEl = mapCard.querySelector('[data-map-link]') || mapCard.querySelector('.map-info-actions a');

    function activatePin(pin) {
      pins.forEach((p) => {
        const isCurrent = p === pin;
        p.classList.toggle('is-active', isCurrent);
        p.setAttribute('aria-pressed', String(isCurrent));
      });

      const country = pin.getAttribute('data-country') || '';
      const badge = pin.getAttribute('data-badge') || '';
      const badgeClass = pin.getAttribute('data-badge-class') || 'badge';
      const cities = pin.getAttribute('data-cities') || '';
      const years = pin.getAttribute('data-years') || '';
      const url = pin.getAttribute('data-url') || '';
      const linkLabel = pin.getAttribute('data-link-label') || 'Visit Conference Site ↗';

      if (countryEl) countryEl.textContent = country;
      if (badgeEl) {
        badgeEl.textContent = badge;
        badgeEl.className = badgeClass;
      }
      if (metaEl) metaEl.textContent = cities;
      if (yearsEl) yearsEl.textContent = years;
      if (linkEl && url) {
        linkEl.setAttribute('href', url);
        linkEl.textContent = linkLabel;
      }
    }

    pins.forEach((pin) => {
      pin.setAttribute('aria-pressed', String(pin.classList.contains('is-active')));

      pin.addEventListener('mouseenter', () => activatePin(pin));
      pin.addEventListener('focus', () => activatePin(pin));
      pin.addEventListener('click', () => activatePin(pin));
      pin.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          activatePin(pin);
        }
      });
    });
  });
})();
