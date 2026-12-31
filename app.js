(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const hasGSAP = typeof window.gsap !== 'undefined';

  if (hasGSAP && typeof window.ScrollTrigger !== 'undefined') {
    window.gsap.registerPlugin(window.ScrollTrigger);
  }

  const formatKRW = (n) => `${Math.round(Number(n)).toLocaleString('ko-KR')}원`;

  /* ========================================================================
     Brand Catalog Data (Beans, Topographic Map Profiles, Tasting Scores)
     ======================================================================== */
  const BEANS = {
    '01': {
      id: '01',
      code: 'NO. 01 · LIGHT',
      name: '01 에티오피아 구지 우라가',
      shortName: '에티오피아 구지 우라가',
      en: 'Ethiopia Guji Uraga Washed',
      coords: "06°01'N, 38°38'E · 2,150M",
      img: 'assets/images/bean-01.jpg',
      price200: 18000,
      price500: 42000,
      notes: '백도 · 베르가못 · 볶은 보리차의 맑은 여운',
      story:
        '에티오피아 남부 구지 우라가 고지대의 소농들이 해발 2,150m 이상에서 수확한 체리를 72시간 수세 발효했습니다. 낮과 밤의 큰 일교차 덕분에 당도가 응축되어 있으며, 주철 드럼의 초반 열량을 낮춰 꽃향과 핵과의 맑은 산미를 살렸습니다.',
      meta: [
        ['산지', '에티오피아 오로미아 구지 우라가'],
        ['고도', '2,150m'],
        ['품종 / 가공', '헤이룸 · 72시간 워시드'],
        ['배전도', '약배전 (Agtron 72)'],
      ],
      roastNote:
        '예열 182°C 투입, 1차 크랙 8분 15초, 디벨롭 55초 배출. 권장 추출: 원두 18g · 93°C 물 288ml · 2분 40초.',
      scores: [
        { label: '산미 Acidity', val: 88 },
        { label: '단맛 Sweetness', val: 84 },
        { label: '바디 Body', val: 62 },
        { label: '여운 Aftertaste', val: 86 },
        { label: '향미 Aroma', val: 92 },
      ],
      mapSeed: 1,
      preset: { dose: 18, ratio: 16, temp: 93 },
    },
    '02': {
      id: '02',
      code: 'NO. 02 · LIGHT-MEDIUM',
      name: '02 콜롬비아 우일라 라 프라데라',
      shortName: '콜롬비아 우일라 라 프라데라',
      en: 'Colombia Huila La Pradera',
      coords: "01°48'N, 75°53'W · 1,820M",
      img: 'assets/images/bean-02.jpg',
      price200: 19500,
      price500: 45500,
      notes: '자두 · 황설탕 · 홍차의 단정한 질감',
      story:
        '콜롬비아 우일라 아세베도 지역의 라 프라데라 농장에서 재배한 핑크 버번 단일 품종입니다. 1차 크랙 직후 화력을 낮추고 주철 드럼의 잔열로 1분 10초간 천천히 익혀, 뜨거울 때는 홍차처럼 단정하고 식을수록 자두와 황설탕의 무게감이 올라옵니다.',
      meta: [
        ['산지', '콜롬비아 우일라 아세베도'],
        ['고도', '1,820m'],
        ['품종 / 가공', '핑크 버번 · 워시드'],
        ['배전도', '중약배전 (Agtron 65)'],
      ],
      roastNote:
        '예열 185°C 투입, 1차 크랙 8분 40초, 디벨롭 1분 10초 배출. 권장 추출: 원두 18g · 92°C 물 288ml · 2분 40초.',
      scores: [
        { label: '산미 Acidity', val: 76 },
        { label: '단맛 Sweetness', val: 90 },
        { label: '바디 Body', val: 78 },
        { label: '여운 Aftertaste', val: 85 },
        { label: '향미 Aroma', val: 84 },
      ],
      mapSeed: 2,
      preset: { dose: 18, ratio: 16, temp: 92 },
    },
    '03': {
      id: '03',
      code: 'NO. 03 · MEDIUM',
      name: '03 과테말라 우에우에테낭고',
      shortName: '과테말라 우에우에테낭고',
      en: 'Guatemala Huehuetenango El Injerto',
      coords: "15°31'N, 91°54'W · 1,740M",
      img: 'assets/images/bean-03.jpg',
      price200: 17000,
      price500: 39500,
      notes: '구운 헤이즐넛 · 다크 카카오 · 말린 무화과',
      story:
        '과테말라 북서부 석회암 고산지대 라 리베르타드 계곡의 카투라·버번 원두입니다. 산미보다 묵직한 단맛과 깨끗한 끝맛을 선호하는 분을 위해 주철 드럼의 복사열로 표면 탄 맛 없이 깊은 고소함을 끌어냈습니다.',
      meta: [
        ['산지', '과테말라 우에우에테낭고 라 리베르타드'],
        ['고도', '1,740m'],
        ['품종 / 가공', '카투라 · 버번 · 워시드'],
        ['배전도', '중배전 (Agtron 56)'],
      ],
      roastNote:
        '예열 188°C 투입, 1차 크랙 9분 05초, 디벨롭 1분 25초 배출. 필터(90°C, 1:15)와 에스프레소 모두에 안정적입니다.',
      scores: [
        { label: '산미 Acidity', val: 54 },
        { label: '단맛 Sweetness', val: 88 },
        { label: '바디 Body', val: 92 },
        { label: '여운 Aftertaste', val: 84 },
        { label: '향미 Aroma', val: 80 },
      ],
      mapSeed: 3,
      preset: { dose: 18, ratio: 15, temp: 90 },
    },
  };

  /* ========================================================================
     8. Time-of-Day Theme Engine (morning / day / evening / night)
     ======================================================================== */
  const TIME_META = {
    morning: 'MORNING · 07:00 배전 시작, 이른 아침 채광',
    day: 'DAYLIGHT · 13:00 시음 바 개점, 정오의 자연광',
    evening: 'EVENING · 18:00 해 질 녘, 잔열의 시간',
    night: 'NIGHT · 22:00 배전실 마감, 식어가는 주철',
  };

  function detectThemeByClock() {
    const h = new Date().getHours();
    if (h >= 5 && h < 11) return 'morning';
    if (h >= 11 && h < 17) return 'day';
    if (h >= 17 && h < 21) return 'evening';
    return 'night';
  }

  function applyTimeTheme(theme, persist = false) {
    const valid = TIME_META[theme] ? theme : 'day';
    document.documentElement.setAttribute('data-time-theme', valid);

    document.querySelectorAll('[data-theme-set]').forEach((btn) => {
      const active = btn.dataset.themeSet === valid;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    const statusEl = document.getElementById('hero-time-status');
    if (statusEl) {
      statusEl.textContent = TIME_META[valid];
    }

    if (persist) {
      try {
        localStorage.setItem('musoe_v2_theme', valid);
      } catch (_) {}
    }
  }

  (function initTimeTheme() {
    let saved = null;
    try {
      saved = localStorage.getItem('musoe_v2_theme');
    } catch (_) {}
    applyTimeTheme(saved || detectThemeByClock(), false);

    document.querySelectorAll('[data-theme-set]').forEach((btn) => {
      btn.addEventListener('click', () => applyTimeTheme(btn.dataset.themeSet, true));
    });
  })();

  /* ========================================================================
     7. Intro Loading Curtain (SVG Logo Draw <= 1.3s -> Hero Reveal)
     ======================================================================== */
  function runIntroAndHeroReveal() {
    const overlay = document.getElementById('intro-overlay');
    const titleLines = document.querySelectorAll('.title-line-inner');

    if (prefersReducedMotion || !hasGSAP || !overlay) {
      if (overlay) overlay.classList.add('is-done');
      return;
    }

    const drawPaths = overlay.querySelectorAll('.intro-draw');
    drawPaths.forEach((el) => {
      const len = typeof el.getTotalLength === 'function' ? el.getTotalLength() : 400;
      el.style.strokeDasharray = `${len}`;
      el.style.strokeDashoffset = `${len}`;
    });

    window.gsap.set(titleLines, { yPercent: 105, opacity: 0 });
    window.gsap.set('.hero-layer-product', { opacity: 0, y: 56 });
    window.gsap.set('.hero-layer-bg', { opacity: 0 });

    const tl = window.gsap.timeline({
      defaults: { ease: 'power3.out' },
      onComplete: () => {
        overlay.classList.add('is-done');
      },
    });

    tl.to(drawPaths, {
      strokeDashoffset: 0,
      duration: 0.58,
      stagger: 0.08,
      ease: 'power2.inOut',
    })
      .to(
        '.intro-wordmark',
        { opacity: 1, y: 0, duration: 0.3 },
        '-=0.25'
      )
      .to(
        overlay,
        { yPercent: -100, duration: 0.45, ease: 'power3.inOut' },
        '+=0.08'
      )
      .to(
        '.hero-layer-bg',
        { opacity: 1, duration: 0.55 },
        '-=0.25'
      )
      .to(
        titleLines,
        { yPercent: 0, opacity: 1, duration: 0.6, stagger: 0.07 },
        '-=0.45'
      )
      .to(
        '.hero-layer-product',
        { opacity: 1, y: 32, duration: 0.6 },
        '-=0.45'
      );
  }

  /* ========================================================================
     1. Hero Multi-layer Parallax (Mouse on Desktop, Tilt/Scroll on Mobile)
     ======================================================================== */
  function initHeroParallax() {
    if (prefersReducedMotion) return;
    const stage = document.getElementById('hero-stage');
    if (!stage) return;

    const layers = Array.from(stage.querySelectorAll('.hero-layer'));
    if (layers.length === 0) return;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let scrollFactor = 0;
    let rafId = null;

    function tick() {
      currentX += (targetX - currentX) * 0.085;
      currentY += (targetY - currentY) * 0.085;

      layers.forEach((layer) => {
        const px = Number(layer.dataset.parallaxX || 0);
        const py = Number(layer.dataset.parallaxY || 0);
        const sy = Number(layer.dataset.scrollY || 0);
        const baseOffsetY = layer.classList.contains('hero-layer-product') && window.innerWidth > 1080 ? 32 : 0;

        const tx = currentX * px;
        const ty = currentY * py + scrollFactor * sy + baseOffsetY;
        layer.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0)`;
      });

      rafId = window.requestAnimationFrame(tick);
    }

    if (isFinePointer) {
      stage.addEventListener('pointermove', (e) => {
        const rect = stage.getBoundingClientRect();
        targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      });

      stage.addEventListener('pointerleave', () => {
        targetX = 0;
        targetY = 0;
      });
    } else {
      // Mobile fallback: device orientation when available
      window.addEventListener(
        'deviceorientation',
        (e) => {
          if (typeof e.gamma === 'number' && typeof e.beta === 'number') {
            targetX = Math.max(-1, Math.min(1, e.gamma / 30));
            targetY = Math.max(-1, Math.min(1, (e.beta - 45) / 30));
          }
        },
        { passive: true }
      );
    }

    // Scroll parallax fallback (works on mobile & desktop)
    function updateScrollFactor() {
      const rect = stage.getBoundingClientRect();
      const progress = Math.max(-0.5, Math.min(1.5, -rect.top / Math.max(window.innerHeight, 1)));
      scrollFactor = progress;
    }

    window.addEventListener('scroll', updateScrollFactor, { passive: true });
    updateScrollFactor();
    rafId = window.requestAnimationFrame(tick);

    window.addEventListener('beforeunload', () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    });
  }

  /* ========================================================================
     2. ScrollTrigger Stagger, Image Mask Reveal & Number Count-Up
     ======================================================================== */
  function initScrollAnimations() {
    if (prefersReducedMotion || !hasGSAP || typeof window.ScrollTrigger === 'undefined') {
      return;
    }

    // Stagger groups (transform + opacity only)
    document.querySelectorAll('[data-stagger-group]').forEach((group) => {
      const items = group.querySelectorAll('[data-stagger-item]');
      if (!items.length) return;
      window.gsap.fromTo(
        items,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: group,
            start: 'top 86%',
            once: true,
          },
        }
      );
    });

    // Image mask reveal via GPU scaleY curtain + image scale (transform/opacity only)
    document.querySelectorAll('[data-mask-reveal]').forEach((frame) => {
      const curtain = frame.querySelector('.reveal-curtain');
      const img = frame.querySelector('img');
      if (!curtain || !img) return;

      window.gsap.set(curtain, { scaleY: 1, transformOrigin: 'top center' });
      window.gsap.set(img, { scale: 1.08 });

      const tl = window.gsap.timeline({
        scrollTrigger: {
          trigger: frame,
          start: 'top 86%',
          once: true,
        },
      });

      tl.to(curtain, { scaleY: 0, duration: 0.8, ease: 'power3.inOut' })
        .to(img, { scale: 1, duration: 0.9, ease: 'power2.out' }, '-=0.7');
    });

    // Number count-up
    document.querySelectorAll('[data-count-to]').forEach((el) => {
      const target = Number(el.dataset.countTo || 0);
      const decimals = Number(el.dataset.countDecimals || 0);
      const suffix = el.dataset.countSuffix || '';
      const counter = { val: 0 };

      window.ScrollTrigger.create({
        trigger: el,
        start: 'top 88%',
        once: true,
        onEnter: () => {
          window.gsap.to(counter, {
            val: target,
            duration: 1.15,
            ease: 'power2.out',
            onUpdate: () => {
              const formatted =
                decimals > 0
                  ? counter.val.toFixed(decimals)
                  : Math.round(counter.val).toLocaleString('ko-KR');
              el.textContent = `${formatted}${suffix}`;
            },
          });
        },
      });
    });
  }

  /* ========================================================================
     3. Bean Cards — 3D Tilt + Neutral Specular Glare & Detail Modal
     ======================================================================== */
  function initBeanTilt() {
    if (prefersReducedMotion || !isFinePointer) return;

    document.querySelectorAll('[data-tilt-card]').forEach((card) => {
      const surface = card.querySelector('.bean-card-surface');
      const glare = card.querySelector('.card-glare');
      if (!surface || !glare) return;

      card.addEventListener('pointermove', (e) => {
        const rect = surface.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        const rotY = nx * 8;
        const rotX = -ny * 7;

        surface.style.transform = `rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translate3d(0, -3px, 0)`;
        glare.style.opacity = '1';
        glare.style.transform = `translate3d(${(nx * 44).toFixed(1)}%, ${(ny * 44).toFixed(1)}%, 0)`;
      });

      card.addEventListener('pointerleave', () => {
        surface.style.transform = 'rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)';
        glare.style.opacity = '0';
      });
    });
  }

  // Generate Topographic Contour SVG for Origin Modal
  function renderOriginMapSVG(seed) {
    const svg = document.getElementById('modal-map-svg');
    if (!svg) return;

    const offsets = [
      { cx: 580, cy: 210, shift: 0 },
      { cx: 520, cy: 250, shift: 24 },
      { cx: 610, cy: 190, shift: -18 },
    ][seed - 1] || { cx: 560, cy: 220, shift: 0 };

    let paths = '';
    for (let i = 1; i <= 7; i += 1) {
      const rx = 55 * i + offsets.shift;
      const ry = 34 * i + (i % 2 === 0 ? 12 : -6);
      paths += `<ellipse cx="${offsets.cx}" cy="${offsets.cy}" rx="${rx}" ry="${ry}" stroke="currentColor" stroke-width="1" stroke-dasharray="${i === 4 ? '4 4' : 'none'}" opacity="${(0.65 - i * 0.06).toFixed(2)}"/>`;
    }

    svg.innerHTML = `
      <g stroke="currentColor" opacity="0.35" stroke-width="0.75">
        <line x1="0" y1="${offsets.cy}" x2="800" y2="${offsets.cy}" stroke-dasharray="3 5"/>
        <line x1="${offsets.cx}" y1="0" x2="${offsets.cx}" y2="520" stroke-dasharray="3 5"/>
      </g>
      ${paths}
      <circle cx="${offsets.cx}" cy="${offsets.cy}" r="5" fill="var(--accent)"/>
      <circle cx="${offsets.cx}" cy="${offsets.cy}" r="14" stroke="var(--accent)" stroke-width="1.2"/>
    `;
  }

  // Focus trap helper for modal & drawer accessibility (#10)
  function createFocusTrap(container, onEscape) {
    let lastFocused = null;

    function getFocusable() {
      return Array.from(
        container.querySelectorAll(
          'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter((el) => el.offsetParent !== null);
    }

    function handleKeydown(e) {
      if (e.key === 'Escape') {
        e.preventDefault();
        onEscape();
        return;
      }
      if (e.key !== 'Tab') return;

      const list = getFocusable();
      if (!list.length) return;
      const first = list[0];
      const last = list[list.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }

    return {
      activate() {
        lastFocused = document.activeElement;
        document.addEventListener('keydown', handleKeydown);
        const list = getFocusable();
        if (list[0]) list[0].focus();
      },
      deactivate() {
        document.removeEventListener('keydown', handleKeydown);
        if (lastFocused && typeof lastFocused.focus === 'function') {
          lastFocused.focus();
        }
      },
    };
  }

  // Bean Detail Modal Controller
  const beanModal = document.getElementById('bean-modal');
  const beanModalBackdrop = document.getElementById('bean-modal-backdrop');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalAddCartBtn = document.getElementById('modal-add-cart-btn');
  const modalLoadTimerBtn = document.getElementById('modal-load-timer-btn');
  let activeModalBeanId = '01';

  const modalTrap = createFocusTrap(beanModal, closeBeanModal);

  function openBeanModal(beanId) {
    const bean = BEANS[beanId];
    if (!bean || !beanModal) return;
    activeModalBeanId = beanId;

    document.getElementById('modal-bean-code').textContent = bean.code;
    document.getElementById('modal-bean-title').textContent = bean.shortName;
    document.getElementById('modal-bean-coords').textContent = bean.coords;
    const modalImg = document.getElementById('modal-bean-img');
    modalImg.src = bean.img;
    modalImg.alt = `${bean.shortName} 원두 패키지`;
    document.getElementById('modal-bean-story').textContent = bean.story;
    document.getElementById('modal-bean-notes').textContent = bean.notes;
    document.getElementById('modal-roast-note').textContent = bean.roastNote;
    document.getElementById('modal-bean-price').textContent = formatKRW(bean.price200);

    document.getElementById('modal-meta-list').innerHTML = bean.meta
      .map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`)
      .join('');

    const barsContainer = document.getElementById('modal-tasting-bars');
    barsContainer.innerHTML = bean.scores
      .map(
        (s) => `
      <div class="bar-row">
        <div class="bar-row-head">
          <span>${s.label}</span>
          <span class="mono">${s.val} / 100</span>
        </div>
        <div class="bar-track">
          <span class="bar-fill" data-score="${(s.val / 100).toFixed(2)}"></span>
        </div>
      </div>`
      )
      .join('');

    renderOriginMapSVG(bean.mapSeed);

    beanModal.hidden = false;
    beanModalBackdrop.hidden = false;
    document.body.style.overflow = 'hidden';

    const fills = barsContainer.querySelectorAll('.bar-fill');
    if (prefersReducedMotion || !hasGSAP) {
      fills.forEach((f) => {
        f.style.transform = `scaleX(${f.dataset.score})`;
      });
    } else {
      window.gsap.fromTo(
        beanModal,
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.28, ease: 'power2.out' }
      );
      window.gsap.fromTo(
        fills,
        { scaleX: 0 },
        {
          scaleX: (_, el) => Number(el.dataset.score),
          duration: 0.72,
          stagger: 0.08,
          delay: 0.12,
          ease: 'power3.out',
        }
      );
    }

    modalTrap.activate();
  }

  function closeBeanModal() {
    if (beanModal.hidden) return;
    beanModal.hidden = true;
    beanModalBackdrop.hidden = true;
    if (cartDrawer.hidden) {
      document.body.style.overflow = '';
    }
    modalTrap.deactivate();
  }

  document.querySelectorAll('[data-open-bean]').forEach((btn) => {
    btn.addEventListener('click', () => openBeanModal(btn.dataset.openBean));
  });

  modalCloseBtn.addEventListener('click', closeBeanModal);
  beanModalBackdrop.addEventListener('click', closeBeanModal);

  modalAddCartBtn.addEventListener('click', (e) => {
    const bean = BEANS[activeModalBeanId];
    if (!bean) return;
    flyToCart(e.currentTarget, bean.img);
    addToCart({
      key: `bean-${bean.id}-200g-홀빈`,
      name: bean.name,
      meta: '200g · 홀빈',
      price: bean.price200,
      isSubscription: false,
    });
    closeBeanModal();
    openDrawer();
  });

  modalLoadTimerBtn.addEventListener('click', () => {
    applyDripPreset(activeModalBeanId);
    closeBeanModal();
    const timerSec = document.getElementById('timer');
    if (timerSec) {
      timerSec.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  });

  /* ========================================================================
     4. Cart Drawer + localStorage Persistence + Fly-to-Cart Animation
     ======================================================================== */
  const CART_STORAGE_KEY = 'musoe_v2_cart';
  let cart = [];

  function loadCart() {
    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) cart = parsed;
      }
    } catch (_) {
      cart = [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch (_) {}
  }

  const cartOpenBtn = document.getElementById('cart-open-btn');
  const cartCloseBtn = document.getElementById('cart-close-btn');
  const cartClearBtn = document.getElementById('cart-clear-btn');
  const cartDrawer = document.getElementById('cart-drawer');
  const drawerBackdrop = document.getElementById('drawer-backdrop');
  const cartCountEl = document.getElementById('cart-count');
  const cartItemsEl = document.getElementById('cart-items');
  const cartSubtotalEl = document.getElementById('cart-subtotal');
  const cartShippingEl = document.getElementById('cart-shipping');
  const cartTotalEl = document.getElementById('cart-total');
  const checkoutBtn = document.getElementById('checkout-btn');
  const checkoutNotice = document.getElementById('checkout-notice');

  const drawerTrap = createFocusTrap(cartDrawer, closeDrawer);

  function flyToCart(originEl, imgSrc) {
    if (prefersReducedMotion || !hasGSAP || !originEl || !cartOpenBtn) return;

    const from = originEl.getBoundingClientRect();
    const to = cartOpenBtn.getBoundingClientRect();

    const ghost = document.createElement('div');
    ghost.className = imgSrc ? 'fly-ghost' : 'fly-ghost fly-ghost-dot';
    if (imgSrc) {
      const img = document.createElement('img');
      img.src = imgSrc;
      img.alt = '';
      ghost.appendChild(img);
    }
    document.body.appendChild(ghost);

    const startX = from.left + from.width / 2 - 23;
    const startY = from.top + from.height / 2 - 29;
    const endX = to.left + to.width / 2 - 12;
    const endY = to.top + to.height / 2 - 12;

    window.gsap.set(ghost, { x: startX, y: startY, scale: 1, opacity: 0.96 });
    window.gsap.to(ghost, {
      x: endX,
      y: endY,
      scale: 0.25,
      opacity: 0.15,
      duration: 0.62,
      ease: 'power3.inOut',
      onComplete: () => {
        ghost.remove();
        window.gsap.fromTo(
          cartOpenBtn,
          { scale: 1.09 },
          { scale: 1, duration: 0.28, ease: 'power2.out' }
        );
      },
    });
  }

  function addToCart(entry) {
    const existing = cart.find((c) => c.key === entry.key);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ ...entry, qty: 1 });
    }
    checkoutNotice.textContent = '';
    saveCart();
    renderCart();
  }

  function updateQty(key, delta) {
    const idx = cart.findIndex((c) => c.key === key);
    if (idx === -1) return;
    cart[idx].qty += delta;
    if (cart[idx].qty <= 0) cart.splice(idx, 1);
    checkoutNotice.textContent = '';
    saveCart();
    renderCart();
  }

  function renderCart() {
    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
    cartCountEl.textContent = String(totalCount);

    if (cart.length === 0) {
      cartItemsEl.innerHTML = '<p class="cart-empty">담긴 원두가 없습니다.</p>';
      cartSubtotalEl.textContent = '0원';
      cartShippingEl.textContent = '0원';
      cartTotalEl.textContent = '0원';
      checkoutBtn.disabled = true;
      return;
    }

    cartItemsEl.innerHTML = cart
      .map(
        (item) => `
      <div class="cart-item" data-key="${item.key}">
        <div class="cart-item-top">
          <span class="cart-item-name">${item.name}</span>
          <span class="mono">${formatKRW(item.price * item.qty)}</span>
        </div>
        <div class="cart-item-meta">${item.meta}</div>
        <div class="cart-item-bottom">
          <div class="qty-box">
            <button type="button" class="qty-btn" data-action="dec" aria-label="수량 감소">&minus;</button>
            <span class="qty-num mono">${item.qty}</span>
            <button type="button" class="qty-btn" data-action="inc" aria-label="수량 증가">+</button>
          </div>
          <button type="button" class="remove-btn" data-action="remove">삭제</button>
        </div>
      </div>`
      )
      .join('');

    cartItemsEl.querySelectorAll('.cart-item').forEach((row) => {
      const key = row.dataset.key;
      row.querySelector('[data-action="dec"]').addEventListener('click', () => updateQty(key, -1));
      row.querySelector('[data-action="inc"]').addEventListener('click', () => updateQty(key, 1));
      row.querySelector('[data-action="remove"]').addEventListener('click', () => {
        const idx = cart.findIndex((c) => c.key === key);
        if (idx !== -1) {
          cart.splice(idx, 1);
          saveCart();
          renderCart();
        }
      });
    });

    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const hasSub = cart.some((item) => item.isSubscription);
    const shipping = subtotal >= 40000 || hasSub ? 0 : 3000;

    cartSubtotalEl.textContent = formatKRW(subtotal);
    cartShippingEl.textContent = shipping === 0 ? '무료' : formatKRW(shipping);
    cartTotalEl.textContent = formatKRW(subtotal + shipping);
    checkoutBtn.disabled = false;
  }

  function openDrawer() {
    cartDrawer.hidden = false;
    drawerBackdrop.hidden = false;
    document.body.style.overflow = 'hidden';

    if (!prefersReducedMotion && hasGSAP) {
      window.gsap.fromTo(
        cartDrawer,
        { xPercent: 100 },
        { xPercent: 0, duration: 0.34, ease: 'power3.out' }
      );
    }
    drawerTrap.activate();
  }

  function closeDrawer() {
    if (cartDrawer.hidden) return;
    cartDrawer.hidden = true;
    drawerBackdrop.hidden = true;
    if (beanModal.hidden) {
      document.body.style.overflow = '';
    }
    drawerTrap.deactivate();
  }

  cartOpenBtn.addEventListener('click', openDrawer);
  cartCloseBtn.addEventListener('click', closeDrawer);
  drawerBackdrop.addEventListener('click', closeDrawer);
  cartClearBtn.addEventListener('click', () => {
    cart = [];
    checkoutNotice.textContent = '';
    saveCart();
    renderCart();
  });

  checkoutBtn.addEventListener('click', () => {
    checkoutNotice.textContent =
      '주문 내역이 브라우저에 저장되었습니다. 실제 결제는 연동되지 않은 안내 페이지입니다.';
  });

  // Bean Catalog Add-to-Cart & Weight/Grind Selectors
  document.querySelectorAll('.bean-item').forEach((item) => {
    const state = { weight: '200g', grind: '홀빈' };
    const priceDisplay = item.querySelector('[data-price-display]');
    const beanId = item.getAttribute('data-bean-id');
    const getUnitPrice = () =>
      state.weight === '500g'
        ? Number(item.getAttribute('data-price-500'))
        : Number(item.getAttribute('data-price-200'));

    item.querySelectorAll('.opt-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state[btn.dataset.opt] = btn.dataset.val;
        const group = btn.closest('.option-group');
        group.querySelectorAll('.opt-btn').forEach((sibling) => {
          const active = sibling === btn;
          sibling.classList.toggle('is-active', active);
          sibling.setAttribute('aria-pressed', String(active));
        });
        priceDisplay.textContent = formatKRW(getUnitPrice());
      });
    });

    const addBtn = item.querySelector('.add-bean-btn');
    addBtn.addEventListener('click', () => {
      const unitPrice = getUnitPrice();
      const beanInfo = BEANS[beanId];
      flyToCart(addBtn, beanInfo ? beanInfo.img : null);
      addToCart({
        key: `bean-${beanId}-${state.weight}-${state.grind}`,
        name: item.getAttribute('data-name'),
        meta: `${state.weight} · ${state.grind}`,
        price: unitPrice,
        isSubscription: false,
      });
    });
  });

  /* ========================================================================
     5. Real-time Subscription Price Calculator
     ======================================================================== */
  const subState = {
    cadenceWeeks: 2,
    bags: 2,
    profile: '배전사 추천 (계절 단일 원산지)',
    grind: '홀빈',
  };

  const subQtyReadout = document.getElementById('sub-qty-readout');
  const subDiscountBadge = document.getElementById('sub-discount-badge');
  const subMonthlyGrams = document.getElementById('sub-monthly-grams');
  const subMonthlyCost = document.getElementById('sub-monthly-cost');
  const subCupCost = document.getElementById('sub-cup-cost');
  const subSummaryDesc = document.getElementById('sub-summary-desc');
  const subNextDateEl = document.getElementById('sub-next-date');
  const subOriginalPriceEl = document.getElementById('sub-original-price');
  const subPriceEl = document.getElementById('sub-price');
  const addSubBtn = document.getElementById('add-sub-btn');

  function getNextTuesdayLabel() {
    const now = new Date();
    const day = now.getDay();
    let diff = (2 - day + 7) % 7;
    if (diff === 0 && now.getHours() >= 7) diff = 7;
    const target = new Date(now);
    target.setDate(now.getDate() + diff);
    return `다음 배전 및 발송 예정: ${target.getMonth() + 1}월 ${target.getDate()}일 (화) 오후 출고`;
  }

  if (subNextDateEl) subNextDateEl.textContent = getNextTuesdayLabel();

  function renderSubscriptionCalculator() {
    const baseBagPrice = 18000;
    const discountRate = subState.bags >= 3 ? 0.15 : 0.1;
    const original = baseBagPrice * subState.bags;
    const perDelivery = Math.round(original * (1 - discountRate));
    const deliveriesPerMonth = 4 / subState.cadenceWeeks;
    const monthlyGrams = subState.bags * 200 * deliveriesPerMonth;
    const monthlyCups = Math.round(monthlyGrams / 18);
    const monthlyCost = Math.round(perDelivery * deliveriesPerMonth);
    const cupCost = Math.round(perDelivery / ((subState.bags * 200) / 18));

    const cadenceLabel =
      subState.cadenceWeeks === 1
        ? '매주'
        : subState.cadenceWeeks === 2
        ? '2주마다'
        : '4주마다';

    subQtyReadout.textContent = `${subState.bags}봉 (${subState.bags * 200}g)`;
    subDiscountBadge.textContent = `${Math.round(discountRate * 100)}% 구독 할인`;
    subMonthlyGrams.textContent = `${monthlyGrams.toLocaleString('ko-KR')}g · 약 ${monthlyCups}잔`;
    subMonthlyCost.textContent = formatKRW(monthlyCost);
    subCupCost.textContent = formatKRW(cupCost);
    subSummaryDesc.textContent = `${cadenceLabel} · 200g × ${subState.bags}봉 · ${subState.profile} · ${subState.grind}`;
    subOriginalPriceEl.textContent = formatKRW(original);
    subPriceEl.textContent = formatKRW(perDelivery);
  }

  document.getElementById('sub-qty-dec').addEventListener('click', () => {
    if (subState.bags > 1) {
      subState.bags -= 1;
      renderSubscriptionCalculator();
    }
  });

  document.getElementById('sub-qty-inc').addEventListener('click', () => {
    if (subState.bags < 4) {
      subState.bags += 1;
      renderSubscriptionCalculator();
    }
  });

  document.querySelectorAll('[data-sub-key]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.subKey;
      const val = btn.dataset.subVal;
      if (key === 'cadence') subState.cadenceWeeks = Number(val);
      else subState[key] = val;

      const group = btn.closest('.sub-choices');
      group.querySelectorAll('[data-sub-key]').forEach((sibling) => {
        const active = sibling === btn;
        sibling.classList.toggle('is-active', active);
        sibling.setAttribute('aria-pressed', String(active));
      });
      renderSubscriptionCalculator();
    });
  });

  addSubBtn.addEventListener('click', () => {
    const discountRate = subState.bags >= 3 ? 0.15 : 0.1;
    const perDelivery = Math.round(18000 * subState.bags * (1 - discountRate));
    const cadenceLabel =
      subState.cadenceWeeks === 1
        ? '매주'
        : subState.cadenceWeeks === 2
        ? '2주마다'
        : '4주마다';

    flyToCart(addSubBtn, 'assets/images/package-lineup.jpg');
    addToCart({
      key: `sub-${subState.cadenceWeeks}-${subState.bags}-${subState.profile}-${subState.grind}`,
      name: `정기구독 (${cadenceLabel})`,
      meta: `200g × ${subState.bags}봉 · ${subState.profile} · ${subState.grind}`,
      price: perDelivery,
      isSubscription: true,
    });
  });

  /* ========================================================================
     9. Interactive Pour-Over Drip Timer & Recipe Calculator
     ======================================================================== */
  const dripState = {
    dose: 18,
    ratio: 16,
    temp: 93,
    running: false,
    elapsedMs: 0,
    lastFrameTs: 0,
    rafId: null,
    soundEnabled: false,
    lastPhaseIdx: -1,
  };

  const doseRange = document.getElementById('dose-range');
  const doseNumber = document.getElementById('dose-number');
  const dripTotalWaterEl = document.getElementById('drip-total-water');
  const dripTempEl = document.getElementById('drip-temp');
  const dripTargetTimeEl = document.getElementById('drip-target-time');
  const clockPhaseEl = document.getElementById('clock-phase');
  const clockReadoutEl = document.getElementById('clock-readout');
  const clockInstructionEl = document.getElementById('clock-instruction');
  const clockProgressBar = document.getElementById('clock-progress-bar');
  const pourStepsEl = document.getElementById('pour-steps');
  const timerStartBtn = document.getElementById('timer-start-btn');
  const timerResetBtn = document.getElementById('timer-reset-btn');
  const soundToggleBtn = document.getElementById('sound-toggle');

  function playSoftChime() {
    if (!dripState.soundEnabled) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = 528;
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.36);
    } catch (_) {}
  }

  function computePourSchedule() {
    const total = Math.round(dripState.dose * dripState.ratio);
    const bloom = Math.round(dripState.dose * 2.2);
    const rem = total - bloom;
    const p1 = Math.round(rem * 0.36);
    const p2 = Math.round(rem * 0.34);
    const p3 = total - bloom - p1 - p2;

    return [
      {
        name: '뜸들이기 (Bloom)',
        startSec: 0,
        endSec: 35,
        pourMl: bloom,
        cumMl: bloom,
        tip: `중심에서 바깥으로 ${bloom}ml를 고르게 적시고 가스가 빠지기를 기다립니다.`,
      },
      {
        name: '1차 추출',
        startSec: 35,
        endSec: 75,
        pourMl: p1,
        cumMl: bloom + p1,
        tip: `${p1}ml를 천천히 부어 누적 ${bloom + p1}ml까지 맞춥니다.`,
      },
      {
        name: '2차 추출',
        startSec: 75,
        endSec: 115,
        pourMl: p2,
        cumMl: bloom + p1 + p2,
        tip: `수위가 절반 내려왔을 때 ${p2}ml를 더해 누적 ${bloom + p1 + p2}ml를 채웁니다.`,
      },
      {
        name: '3차 마무리',
        startSec: 115,
        endSec: 160,
        pourMl: p3,
        cumMl: total,
        tip: `마지막 ${p3}ml를 중심에 가늘게 붓고 누적 ${total}ml에서 물이 다 빠지면 종료합니다.`,
      },
    ];
  }

  function fmtSec(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    return `${m}:${s}`;
  }

  function fmtClock(ms) {
    const totalSec = Math.floor(ms / 1000);
    const tenths = Math.floor((ms % 1000) / 100);
    const m = String(Math.floor(totalSec / 60)).padStart(2, '0');
    const s = String(totalSec % 60).padStart(2, '0');
    return `${m}:${s}.${tenths}`;
  }

  function renderPourSteps() {
    const steps = computePourSchedule();
    const total = steps[steps.length - 1].cumMl;
    const totalDuration = steps[steps.length - 1].endSec;

    dripTotalWaterEl.textContent = `${total}ml`;
    dripTempEl.textContent = `${dripState.temp}°C`;
    dripTargetTimeEl.textContent = fmtSec(totalDuration);

    const currentSec = dripState.elapsedMs / 1000;
    const isStarted = dripState.running || dripState.elapsedMs > 0;
    pourStepsEl.innerHTML = steps
      .map((st, idx) => {
        const isActive = isStarted && currentSec >= st.startSec && currentSec < st.endSec;
        const isComplete = isStarted && currentSec >= st.endSec;
        return `
        <li class="pour-step ${isActive ? 'is-active' : ''} ${isComplete ? 'is-complete' : ''}" data-step-idx="${idx}">
          <span class="pour-step-time mono">${fmtSec(st.startSec)}&ndash;${fmtSec(st.endSec)}</span>
          <span>${st.name}</span>
          <span class="pour-step-water mono">+${st.pourMl}ml (${st.cumMl}ml)</span>
        </li>`;
      })
      .join('');

    if (!isStarted) {
      clockPhaseEl.textContent = 'READY · 뜸들이기 준비';
      clockInstructionEl.textContent = `필터를 뜨거운 물로 적신 뒤 원두 ${dripState.dose}g을 평평하게 담고 시작을 누르세요.`;
      clockProgressBar.style.transform = 'scaleX(0)';
    }
  }

  function updateClockUI() {
    const steps = computePourSchedule();
    const totalDuration = steps[steps.length - 1].endSec;
    const sec = dripState.elapsedMs / 1000;
    const ratio = Math.min(1, sec / totalDuration);

    clockReadoutEl.textContent = fmtClock(dripState.elapsedMs);
    clockProgressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;

    let activeIdx = steps.findIndex((s) => sec >= s.startSec && sec < s.endSec);
    if (sec >= totalDuration) {
      activeIdx = steps.length;
      clockPhaseEl.textContent = 'DONE · 추출 완료';
      clockInstructionEl.textContent = `목표 시간(${fmtSec(totalDuration)})에 도달했습니다. 드리퍼를 내려 추출을 마무리하세요.`;
      if (dripState.lastPhaseIdx !== activeIdx) {
        dripState.lastPhaseIdx = activeIdx;
        playSoftChime();
        renderPourSteps();
      }
      return;
    }

    if (activeIdx !== -1 && activeIdx !== dripState.lastPhaseIdx) {
      dripState.lastPhaseIdx = activeIdx;
      if (activeIdx > 0) playSoftChime();
      const st = steps[activeIdx];
      clockPhaseEl.textContent = `STEP 0${activeIdx + 1} · ${st.name}`;
      clockInstructionEl.textContent = st.tip;
      renderPourSteps();
    }
  }

  function timerTick(ts) {
    if (!dripState.running) return;
    const delta = ts - dripState.lastFrameTs;
    dripState.lastFrameTs = ts;
    dripState.elapsedMs += delta;
    updateClockUI();
    dripState.rafId = window.requestAnimationFrame(timerTick);
  }

  function applyDripPreset(beanId) {
    const bean = BEANS[beanId];
    if (!bean) return;
    dripState.dose = bean.preset.dose;
    dripState.ratio = bean.preset.ratio;
    dripState.temp = bean.preset.temp;
    doseRange.value = String(dripState.dose);
    doseNumber.value = String(dripState.dose);

    document.querySelectorAll('[data-preset]').forEach((btn) => {
      const active = btn.dataset.preset === beanId;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    document.querySelectorAll('[data-ratio]').forEach((btn) => {
      const active = Number(btn.dataset.ratio) === dripState.ratio;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    renderPourSteps();
  }

  document.querySelectorAll('[data-preset]').forEach((btn) => {
    btn.addEventListener('click', () => applyDripPreset(btn.dataset.preset));
  });

  function setDose(val) {
    const clamped = Math.max(10, Math.min(40, Math.round(Number(val) || 18)));
    dripState.dose = clamped;
    doseRange.value = String(clamped);
    doseNumber.value = String(clamped);
    renderPourSteps();
  }

  doseRange.addEventListener('input', (e) => setDose(e.target.value));
  doseNumber.addEventListener('change', (e) => setDose(e.target.value));

  document.querySelectorAll('[data-ratio]').forEach((btn) => {
    btn.addEventListener('click', () => {
      dripState.ratio = Number(btn.dataset.ratio);
      document.querySelectorAll('[data-ratio]').forEach((s) => {
        const active = s === btn;
        s.classList.toggle('is-active', active);
        s.setAttribute('aria-pressed', String(active));
      });
      renderPourSteps();
    });
  });

  soundToggleBtn.addEventListener('click', () => {
    dripState.soundEnabled = !dripState.soundEnabled;
    soundToggleBtn.setAttribute('aria-pressed', String(dripState.soundEnabled));
    soundToggleBtn.textContent = dripState.soundEnabled ? '알림음 켜짐' : '알림음 꺼짐';
  });

  timerStartBtn.addEventListener('click', () => {
    if (!dripState.running) {
      dripState.running = true;
      dripState.lastFrameTs = performance.now();
      timerStartBtn.textContent = '일시정지';
      updateClockUI();
      dripState.rafId = window.requestAnimationFrame(timerTick);
    } else {
      dripState.running = false;
      timerStartBtn.textContent = '계속 추출';
      if (dripState.rafId) window.cancelAnimationFrame(dripState.rafId);
    }
  });

  timerResetBtn.addEventListener('click', () => {
    dripState.running = false;
    if (dripState.rafId) window.cancelAnimationFrame(dripState.rafId);
    dripState.elapsedMs = 0;
    dripState.lastPhaseIdx = -1;
    clockReadoutEl.textContent = '00:00.0';
    timerStartBtn.textContent = '추출 시작';
    renderPourSteps();
  });

  /* ========================================================================
     6. Custom Brand Cursor (Desktop fine pointer only, transform/opacity)
     ======================================================================== */
  function initCustomCursor() {
    if (prefersReducedMotion || !isFinePointer) return;
    const cursorEl = document.getElementById('custom-cursor');
    const dotEl = document.getElementById('cursor-dot');
    const ringEl = document.getElementById('cursor-ring');
    const labelEl = document.getElementById('cursor-label');
    if (!cursorEl || !dotEl || !ringEl || !labelEl) return;

    document.body.classList.add('has-custom-cursor');

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let currentScale = 0.45;
    let targetScale = 0.45;
    let visible = false;

    function loop() {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      currentScale += (targetScale - currentScale) * 0.18;

      if (visible) {
        dotEl.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
        ringEl.style.transform = `translate3d(${ringX.toFixed(1)}px, ${ringY.toFixed(1)}px, 0) scale(${currentScale.toFixed(3)})`;
      }
      window.requestAnimationFrame(loop);
    }

    function updateHoverFromElement(el) {
      const target = el && typeof el.closest === 'function' ? el.closest('[data-cursor]') : null;
      cursorEl.classList.remove('is-link', 'is-view', 'is-action');
      if (target) {
        const mode = target.dataset.cursor;
        const label = target.dataset.cursorLabel || '';
        if (mode === 'view') {
          cursorEl.classList.add('is-view');
          labelEl.textContent = label || '자세히';
          targetScale = 1;
        } else if (mode === 'action') {
          cursorEl.classList.add('is-action');
          labelEl.textContent = label || '선택';
          targetScale = 0.88;
        } else {
          cursorEl.classList.add('is-link');
          labelEl.textContent = '';
          targetScale = 0.65;
        }
      } else {
        labelEl.textContent = '';
        targetScale = 0.45;
      }
    }

    document.addEventListener('pointermove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!visible) {
        visible = true;
        ringX = mouseX;
        ringY = mouseY;
        dotEl.style.opacity = '1';
        ringEl.style.opacity = '1';
      }
      updateHoverFromElement(e.target);
    });

    window.addEventListener(
      'scroll',
      () => {
        if (!visible) return;
        updateHoverFromElement(document.elementFromPoint(mouseX, mouseY));
      },
      { passive: true }
    );

    document.addEventListener('pointerleave', () => {
      visible = false;
      dotEl.style.opacity = '0';
      ringEl.style.opacity = '0';
    });

    window.requestAnimationFrame(loop);
  }

  /* ========================================================================
     Bootstrap
     ======================================================================== */
  loadCart();
  renderCart();
  renderSubscriptionCalculator();
  renderPourSteps();
  runIntroAndHeroReveal();
  initHeroParallax();
  initScrollAnimations();
  initBeanTilt();
  initCustomCursor();
})();
