(() => {
  'use strict';

  const SPACES = [
    {
      id: 'velvet-chandelier',
      category: 'stage',
      badge: 'UP TO 500+ GUESTS',
      kicker: 'INDOOR DRAPERY & LIGHTING',
      title: 'Velvet & Chandelier Hall',
      portrait: './part-1-instagram-photos/instagram/photos/001_2026-06-22_DZ47sUiH9rJ.jpg',
      landscape: './part-1-instagram-photos/instagram/photos/001_2026-06-22_DZ47sUiH9rJ.jpg',
      pos: 'center 26%',
      desc: 'Rich pleated crimson velvet ceiling drapes crowned with warm crystal chandeliers create an opulent indoor sanctuary for sangeet nights, receptions, and ceremonies.',
      meta: 'Capacity: 150–500+ guests · Crimson drapery · Crystal chandeliers'
    },
    {
      id: 'lantern-tunnel',
      category: 'arrival',
      badge: 'EVENING LIGHTING',
      kicker: 'ARRIVAL CORRIDOR',
      title: 'Geometric Lantern Tunnel',
      portrait: './part-1-instagram-photos/instagram/photos/023_2023-02-11_Coh1AZWoYqy.jpg',
      landscape: './part-1-instagram-photos/instagram/photos/023_2023-02-11_Coh1AZWoYqy.jpg',
      pos: 'center center',
      desc: 'Warm suspended fairy-light orbs, glowing candle shelves, fresh floral borders, and a sweeping chevron welcome runner orchestrate an unforgettable baraat arrival.',
      meta: 'Evening ambiance · Candlelit corridor · Grand VIP welcome'
    },
    {
      id: 'starlight-canopy',
      category: 'stage',
      badge: 'OPEN-AIR GALA',
      kicker: 'EVENING CANOPY',
      title: 'Starlight Canopy Lawn',
      portrait: './part-1-instagram-photos/instagram/photos/024_2023-02-11_Coh09wrIcp0.jpg',
      landscape: './part-1-instagram-photos/instagram/photos/024_2023-02-11_Coh09wrIcp0.jpg',
      pos: 'center center',
      desc: 'Hundreds of cascading golden fairy-light strings stretched overhead across the main evening lawn lead guests directly toward the illuminated celebration stage.',
      meta: '500+ guest lawn · Overhead starlight canopy · Warm pin-spots'
    },
    {
      id: 'timber-dining',
      category: 'dining',
      badge: 'WARM PAVILION',
      kicker: 'BANQUET SEATING',
      title: 'Carved Timber Pavilion',
      portrait: './part-1-instagram-photos/instagram/photos/095_2019-05-27_Bx-JTT6BZv7.jpg',
      landscape: './part-1-instagram-photos/instagram/photos/095_2019-05-27_Bx-JTT6BZv7.jpg',
      pos: 'center center',
      desc: 'Open-sided verandah furnished with carved wooden-and-rattan chairs, marble-top banquet tables, woven ceiling lighting, and palm views for relaxed hospitality.',
      meta: 'Covered verandah · Formal sit-down dining · Palm perimeter'
    },
    {
      id: 'fountain-verandah',
      category: 'arrival',
      badge: 'DAYLIGHT VENUE',
      kicker: 'COURTYARD FOUNTAIN',
      title: 'Fountain Verandah Lawn',
      portrait: './part-1-instagram-photos/instagram/photos/096_2019-05-27_Bx-Ig5OhjSh.jpg',
      landscape: './part-1-instagram-photos/instagram/photos/096_2019-05-27_Bx-Ig5OhjSh.jpg',
      pos: 'center 52%',
      desc: 'A sculpted three-tier white marble fountain rises on manicured grass before the stone-pillared verandah—crafted for bright haldi welcomes and twilight receptions.',
      meta: 'Natural daylight · Covered verandah · Sculpted lawn fountain'
    },
    {
      id: 'garden-gazebo',
      category: 'dining',
      badge: 'GAZEBO LOUNGE',
      kicker: 'GARDEN PAVILION',
      title: 'Illuminated Garden Gazebo',
      portrait: './part-1-instagram-photos/instagram/photos/087_2019-06-06_ByX6CDGhKpI.jpg',
      landscape: './part-1-instagram-photos/instagram/photos/086_2019-06-20_By9Zp11BdFF.jpg',
      pos: 'center center',
      desc: 'An open stone garden pavilion nestled beneath mature canopy trees, glowing warmly after dusk for live chaat stations, cocktail conversations, and family seating.',
      meta: 'Day-to-night lawn · Open-air pavilion · Cozy lounge seating'
    },
    {
      id: 'blossom-promenade',
      category: 'arrival',
      badge: 'SIGNATURE WALK',
      kicker: 'FLORAL BRIDGE',
      title: 'Blossom Gate Promenade',
      portrait: './part-1-instagram-photos/instagram/photos/093_2019-05-28_Bx_4F-EB8dr.jpg',
      landscape: './part-1-instagram-photos/instagram/photos/093_2019-05-28_Bx_4F-EB8dr.jpg',
      pos: 'center center',
      desc: 'Crisp white illuminated railings bordered with seasonal blossoms guide wedding processions straight toward the carved stone welcome archway gates.',
      meta: 'Symmetrical promenade · Illuminated borders · Floral welcome walk'
    },
    {
      id: 'waterfront-deck',
      category: 'dining',
      badge: 'WATERSIDE VIEW',
      kicker: 'SUNSET & TWILIGHT',
      title: 'Waterside Sunset Promenade',
      portrait: './part-1-instagram-photos/instagram/photos/085_2019-09-15_B2bceD6Aga-.jpg',
      landscape: './part-1-instagram-photos/instagram/photos/088_2019-06-03_ByPcUyZhmJ_.jpg',
      pos: 'center center',
      desc: 'Tranquil reflective waters bordered by frangipani blooms and lit evening walkways offer a breezy scenic backdrop for dusk dining and live dessert counters.',
      meta: 'Lakeside breeze · Sunset glow · Illuminated night reflection'
    },
    {
      id: 'filigree-garden-walk',
      category: 'stage',
      badge: 'GARDEN SANCTUARY',
      kicker: 'EVENING PATHWAY',
      title: 'Jali Lantern Garden Walk',
      portrait: './part-1-instagram-photos/instagram/photos/090_2019-05-31_ByIf9_GhBb8.jpg',
      landscape: './part-1-instagram-photos/instagram/photos/090_2019-05-31_ByIf9_GhBb8.jpg',
      pos: 'center center',
      desc: 'Intricately carved jali bollard lanterns along the stone garden path frame warm twilight walks from reception lawns into evening celebration courts.',
      meta: 'Filigree lantern bollards · Stone path · Evening lawn access'
    }
  ];

  const ROUTE_PRESETS = [
    { code: 'WED', sub: 'The Milestone & Lawn', seats: '1,500+' },
    { code: 'REC', sub: 'Evening Gala & Lounge', seats: '800+' },
    { code: 'BDY', sub: 'The Island & Gazebo', seats: '450' },
    { code: 'FST', sub: 'Timber Pavilion & Dining', seats: '500+' }
  ];

  const CELEBRATION_PANES = [
    {
      badge: 'VISHWANATH ARRIVAL',
      title: 'Geometric Lantern Tunnel',
      img: './part-1-instagram-photos/instagram/photos/023_2023-02-11_Coh1AZWoYqy.jpg',
      pos: 'center center',
      desc: 'Warm suspended fairy-light orbs, glowing candle shelves, fresh floral borders, and a sweeping chevron runner welcome baraat and VIP processions.',
      meta: 'Grand baraat welcome · Orb lights & candle corridor'
    },
    {
      badge: 'INDOOR SANCTUARY',
      title: 'Velvet & Chandelier Hall',
      img: './part-1-instagram-photos/instagram/photos/001_2026-06-22_DZ47sUiH9rJ.jpg',
      pos: 'center 26%',
      desc: 'Rich pleated crimson velvet ceiling drapes paired with warm crystal chandeliers create an intimate, regal setting for sangeet nights and ceremonies.',
      meta: 'Crimson canopy drapery · Up to 500+ guests'
    },
    {
      badge: 'OPEN-AIR GALA',
      title: 'Starlight Canopy Lawn',
      img: './part-1-instagram-photos/instagram/photos/024_2023-02-11_Coh09wrIcp0.jpg',
      pos: 'center center',
      desc: 'Hundreds of cascading golden fairy-light strings stretched overhead across the main evening lawn frame lively receptions under open skies.',
      meta: 'Evening receptions & sangeet · Illuminated lawn'
    },
    {
      badge: 'HOSPITALITY & FEAST',
      title: 'Carved Timber Pavilion',
      img: './part-1-instagram-photos/instagram/photos/095_2019-05-27_Bx-JTT6BZv7.jpg',
      pos: 'center center',
      desc: 'Open-sided verandah dining with carved wooden-and-rattan chairs, marble tables, warm lighting, and green palm views for relaxed hospitality.',
      meta: 'Covered verandah dining · Palm-lined seating'
    },
    {
      badge: 'DAYLIGHT VENUE',
      title: 'Fountain Verandah Lawn',
      img: './part-1-instagram-photos/instagram/photos/096_2019-05-27_Bx-Ig5OhjSh.jpg',
      pos: 'center 52%',
      desc: 'Three-tier white carved fountain centered on manicured lawns before the stone verandah—crafted for bright morning pheras, haldi, and golden-hour portraits.',
      meta: 'Morning pheras & haldi · Golden-hour portico'
    },
    {
      badge: 'LAWN LOUNGE',
      title: 'Illuminated Garden Gazebo',
      img: './part-1-instagram-photos/instagram/photos/086_2019-06-20_By9Zp11BdFF.jpg',
      pos: 'center center',
      desc: 'Open-air stone gazebo illuminated warmly beside sculpted statues and emerald lawns—ideal for live starters, lounge seating, and intimate family toasts.',
      meta: 'Open-air cocktail pavilion · Sculpted greenery'
    },
    {
      badge: 'SIGNATURE WALK',
      title: 'Blossom Gate Promenade',
      img: './part-1-instagram-photos/instagram/photos/093_2019-05-28_Bx_4F-EB8dr.jpg',
      pos: 'center center',
      desc: 'Symmetrical glowing white walkways lined with colourful floral planters guide guests smoothly through the stone welcome archway into celebration lawns.',
      meta: 'Floral-bordered bridge · Grand evening entry'
    },
    {
      badge: 'LAKESIDE AMBIANCE',
      title: 'Waterside Night Deck',
      img: './part-1-instagram-photos/instagram/photos/088_2019-06-03_ByPcUyZhmJ_.jpg',
      pos: 'center center',
      desc: 'Shimmering lakeside waters mirroring illuminated picket rails and grove lights create a tranquil twilight atmosphere for evening receptions and buffets.',
      meta: 'Shimmering reflection · Breezy twilight setting'
    },
    {
      badge: 'PORTRAIT SANCTUARY',
      title: 'Canopy Grove & Lawn',
      img: './part-1-instagram-photos/instagram/photos/094_2019-05-27_Bx-JeG7Bx9c.jpg',
      pos: 'center center',
      desc: 'Ornate white wrought-iron garden bench tucked beneath mature estate shade trees—providing calm sunlit frames for bridal portraits and family gatherings.',
      meta: 'Mature shade trees · Timeless family portraits'
    }
  ];

  const state = {
    routeIdx: 0,
    activeFilter: 'all',
    occasion: 'Wedding',
    ambience: 'Evening Gala',
    guests: 250,
    dining: 'Royal Veg',
    lightboxItems: [],
    lightboxIndex: 0
  };

  // DOM Elements
  const navbar = document.getElementById('navbar');
  const mobileMenuToggle = document.getElementById('mobileMenuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');

  const heroRunway = document.getElementById('hero');
  const heroMediaLayer = document.getElementById('heroMediaLayer');
  const heroCanvas = document.getElementById('heroCanvas');
  const heroVideoScrim = document.getElementById('heroVideoScrim');
  const heroMastheadScrim = document.getElementById('heroMastheadScrim');
  const heroMastheadUi = document.getElementById('heroMastheadUi');
  const heroMastheadGrid = document.getElementById('heroMastheadGrid');
  const mastheadTopLine = document.getElementById('mastheadTopLine');
  const portalFrame = document.getElementById('portalFrame');
  const portalSpacer = document.querySelector('.hero-portal-spacer');
  const heroInitialUi = document.getElementById('heroInitialUi');
  const heroSplitLeft = document.getElementById('heroSplitLeft');
  const heroSplitRight = document.getElementById('heroSplitRight');
  const heroExpandedUi = document.getElementById('heroExpandedUi');
  const heroSceneHud = document.getElementById('heroSceneHud');
  const heroSceneKicker = document.getElementById('heroSceneKicker');
  const heroSceneTitle = document.getElementById('heroSceneTitle');
  const heroSceneDesc = document.getElementById('heroSceneDesc');
  const heroSceneBars = document.getElementById('heroSceneBars');
  const heroMagentaLedge = document.getElementById('heroMagentaLedge');
  const heroDomeCurtain = document.getElementById('heroDomeCurtain');
  const domeCenterStage = document.getElementById('domeCenterStage');

  const routeCycler = document.getElementById('routeCycler');
  const routeTargetCode = document.getElementById('routeTargetCode');
  const routeTargetSub = document.getElementById('routeTargetSub');
  const routeCapacityVal = document.getElementById('routeCapacityVal');

  const spacesRunway = document.getElementById('spaces');
  const spacesRail = document.getElementById('spacesRail');
  const spacesCards = document.getElementById('spacesCards');
  const spacesProgressFill = document.getElementById('spacesProgressFill');
  const spacesPrevBtn = document.getElementById('spacesPrevBtn');
  const spacesNextBtn = document.getElementById('spacesNextBtn');

  const moodDeckTrack = document.getElementById('moodDeckTrack');
  const moodPrevBtn = document.getElementById('moodPrevBtn');
  const moodNextBtn = document.getElementById('moodNextBtn');

  const guestCountDisplay = document.getElementById('guestCountDisplay');
  const guestsMinus = document.getElementById('guestsMinus');
  const guestsPlus = document.getElementById('guestsPlus');
  const showPlanBtn = document.getElementById('showPlanBtn');
  const plannerResults = document.getElementById('plannerResults');
  const plannerResultsHeading = document.getElementById('plannerResultsHeading');
  const plannerResultsGrid = document.getElementById('plannerResultsGrid');

  const bookingModal = document.getElementById('bookingModal');
  const bookingForm = document.getElementById('bookingForm');
  const bookingFeedback = document.getElementById('bookingFeedback');
  const bookOccasion = document.getElementById('bookOccasion');
  const bookNotes = document.getElementById('bookNotes');

  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxBadge = document.getElementById('lightboxBadge');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxDesc = document.getElementById('lightboxDesc');
  const lightboxMeta = document.getElementById('lightboxMeta');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');
  const lightboxBookBtn = document.getElementById('lightboxBookBtn');

  const callbackForm = document.getElementById('callbackForm');
  const callbackInput = document.getElementById('callbackInput');
  const callbackFeedback = document.getElementById('callbackFeedback');

  // Helpers
  const clamp = (val, min, max) => Math.min(max, Math.max(min, val));
  const lerp = (a, b, t) => a + (b - a) * t;
  const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  // Mobile Menu
  mobileMenuToggle?.addEventListener('click', () => {
    const open = mobileDrawer.classList.toggle('is-open');
    mobileMenuToggle.setAttribute('aria-expanded', String(open));
    mobileDrawer.setAttribute('aria-hidden', String(!open));
  });

  mobileDrawer?.querySelectorAll('a, button').forEach((el) => {
    el.addEventListener('click', () => {
      mobileDrawer.classList.remove('is-open');
      mobileMenuToggle.setAttribute('aria-expanded', 'false');
      mobileDrawer.setAttribute('aria-hidden', 'true');
    });
  });

  // Hero Route Preset Cycler
  function setRoutePreset(idx) {
    state.routeIdx = idx % ROUTE_PRESETS.length;
    const preset = ROUTE_PRESETS[state.routeIdx];
    routeTargetCode.textContent = preset.code;
    routeTargetSub.textContent = preset.sub;
    routeCapacityVal.textContent = preset.seats;
  }

  routeCycler?.addEventListener('click', () => {
    setRoutePreset(state.routeIdx + 1);
  });

  setInterval(() => {
    if (window.scrollY < 80) {
      setRoutePreset(state.routeIdx + 1);
    }
  }, 3600);

  // 60fps 1280x720 WebP Scroll-Driven Walkthrough Frame Sequence Engine (299 frames)
  const TOTAL_FRAMES = 299;
  const FRAME_PREFIX = './vishwanath-hero-frames-web/hero-frames-web/frame_';
  const HERO_WALKTHROUGH_SECTIONS = [
    {
      maxFrame: 70,
      kicker: '01 / 04 · PALACE STAGE FACADE',
      title: 'Heritage Palace Backdrop & Stage',
      desc: 'Two-story illuminated carved facade & main royal celebration stage'
    },
    {
      maxFrame: 155,
      kicker: '02 / 04 · GRAND ENTRY CANOPY',
      title: 'Circular Floral Dome & Entry Passage',
      desc: 'Hanging jasmine strings, brass bells & red carpet walkway'
    },
    {
      maxFrame: 230,
      kicker: '03 / 04 · LAWN & CEREMONIAL AISLE',
      title: 'Garden Seating & Red Carpet Walk',
      desc: 'Draped banquet seating framing the straight aisle toward stage'
    },
    {
      maxFrame: 299,
      kicker: '04 / 04 · CHANDELIER CORRIDOR',
      title: 'Crystal Chandelier & Rose Tunnel',
      desc: 'White rose floral arches & lotus-pillar chandelier walkway'
    }
  ];
  let activeHeroSceneIdx = -1;
  let lastHeroProgress = 0;
  const heroSceneBarEls = heroSceneBars ? Array.from(heroSceneBars.querySelectorAll('span')) : [];

  function updateHeroSceneHud(frameIdx, p) {
    if (!heroSceneHud) return;
    const fadeIn = easeInOutCubic(clamp((p - 0.16) / 0.05, 0, 1));
    const fadeOut = 1 - easeInOutCubic(clamp((p - 0.615) / 0.045, 0, 1));
    const hudOpacity = fadeIn * fadeOut;
    heroSceneHud.style.opacity = hudOpacity.toFixed(3);
    heroSceneHud.style.transform = `translate3d(-50%, ${lerp(16, 0, fadeIn).toFixed(1)}px, 0)`;

    let nextIdx = HERO_WALKTHROUGH_SECTIONS.length - 1;
    for (let i = 0; i < HERO_WALKTHROUGH_SECTIONS.length; i++) {
      if (frameIdx <= HERO_WALKTHROUGH_SECTIONS[i].maxFrame) {
        nextIdx = i;
        break;
      }
    }

    if (nextIdx !== activeHeroSceneIdx) {
      activeHeroSceneIdx = nextIdx;
      const scene = HERO_WALKTHROUGH_SECTIONS[nextIdx];
      if (heroSceneKicker) heroSceneKicker.textContent = scene.kicker;
      if (heroSceneTitle) heroSceneTitle.textContent = scene.title;
      if (heroSceneDesc) heroSceneDesc.textContent = scene.desc;
      heroSceneBarEls.forEach((bar, idx) => bar.classList.toggle('is-active', idx === nextIdx));
      if (!prefersReducedMotion) {
        heroSceneHud.classList.remove('is-swapping');
        void heroSceneHud.offsetWidth;
        heroSceneHud.classList.add('is-swapping');
      }
    }
  }

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function drawImageCover(ctx, cw, ch, img) {
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;
    if (!iw || !ih) return;
    const imgRatio = iw / ih;
    const cRatio = cw / ch;
    let dw, dh, dx, dy;
    if (cRatio > imgRatio) {
      dw = cw;
      dh = cw / imgRatio;
      dx = 0;
      dy = (ch - dh) / 2;
    } else {
      dh = ch;
      dw = ch * imgRatio;
      dx = (cw - dw) / 2;
      dy = 0;
    }
    ctx.drawImage(img, dx, dy, dw, dh);
  }

  /**
   * Reusable scroll-driven WebP image sequence renderer with keyframe preloading and lerp smoothing.
   */
  function createFrameSequence({ total, prefix, canvas, getRect, lerpFactor = 0.08, onDraw }) {
    const ctx = canvas ? canvas.getContext('2d', { alpha: false }) : null;
    const seqFrames = new Array(total).fill(null);
    const requested = new Array(total).fill(false);
    let targetFloat = 0;
    let currentFloat = 0;
    let lastDrawn = -1;
    let cw = 0;
    let ch = 0;
    let rafActive = false;
    let preloadStarted = false;

    function findReady(idx) {
      const clamped = clamp(idx, 0, total - 1);
      const exact = seqFrames[clamped];
      if (exact && exact.complete && exact.naturalWidth > 0) return exact;
      for (let offset = 1; offset < total; offset++) {
        const fwd = clamped + offset;
        if (fwd < total && seqFrames[fwd]?.complete && seqFrames[fwd].naturalWidth > 0) {
          return seqFrames[fwd];
        }
        const bwd = clamped - offset;
        if (bwd >= 0 && seqFrames[bwd]?.complete && seqFrames[bwd].naturalWidth > 0) {
          return seqFrames[bwd];
        }
      }
      return null;
    }

    function draw(idx) {
      if (!ctx || !cw || !ch) return;
      const img = findReady(idx);
      if (!img) return;
      const imgIdx = seqFrames.indexOf(img);
      if (imgIdx !== lastDrawn || lastDrawn === -1) {
        lastDrawn = imgIdx;
        drawImageCover(ctx, cw, ch, img);
      }
      if (onDraw) onDraw(Math.round(currentFloat));
    }

    function resize() {
      if (!canvas) return;
      const rect = getRect();
      if (!rect) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.round(rect.width * dpr));
      const h = Math.max(1, Math.round(rect.height * dpr));
      if (w !== cw || h !== ch) {
        cw = w;
        ch = h;
        canvas.width = w;
        canvas.height = h;
        lastDrawn = -1;
        draw(Math.round(currentFloat));
      }
    }

    function loadSingle(idx) {
      if (idx < 0 || idx >= total || requested[idx]) return Promise.resolve();
      requested[idx] = true;
      return new Promise((resolve) => {
        const img = new Image();
        img.decoding = 'async';
        img.onload = () => {
          seqFrames[idx] = img;
          if (idx === 0 || Math.abs(idx - Math.round(currentFloat)) <= 2) {
            lastDrawn = -1;
            draw(Math.round(currentFloat));
          }
          resolve();
        };
        img.onerror = () => resolve();
        img.src = `${prefix}${String(idx + 1).padStart(4, '0')}.webp`;
      });
    }

    async function runQueue(indices, concurrency) {
      let cursor = 0;
      async function worker() {
        while (cursor < indices.length) {
          const nextIdx = indices[cursor++];
          await loadSingle(nextIdx);
        }
      }
      await Promise.all(
        Array.from({ length: Math.min(concurrency, indices.length) }, worker)
      );
    }

    async function preload(onPass1Done) {
      if (preloadStarted) return;
      preloadStarted = true;
      const isLowMem = navigator.deviceMemory && navigator.deviceMemory < 4;

      const pass1 = [0, total - 1];
      for (let i = 1; i < Math.min(20, total); i++) pass1.push(i);
      for (let i = 24; i < total; i += 8) pass1.push(i);
      await runQueue(pass1, 8);
      if (onPass1Done) onPass1Done();

      const pass2Step = isLowMem ? 3 : 2;
      const pass2 = [];
      for (let i = 0; i < total; i += pass2Step) {
        if (!requested[i]) pass2.push(i);
      }
      await runQueue(pass2, 6);

      if (!isLowMem) {
        const pass3 = [];
        for (let i = 1; i < total; i += 2) {
          if (!requested[i]) pass3.push(i);
        }
        await runQueue(pass3, 4);
      }
    }

    function stepLerp() {
      if (prefersReducedMotion) {
        currentFloat = targetFloat;
        draw(Math.round(currentFloat));
        rafActive = false;
        return;
      }
      const diff = targetFloat - currentFloat;
      if (Math.abs(diff) <= 0.03) {
        currentFloat = targetFloat;
        draw(Math.round(currentFloat));
        rafActive = false;
        return;
      }
      currentFloat += diff * lerpFactor;
      draw(Math.round(currentFloat));
      requestAnimationFrame(stepLerp);
    }

    function setProgress(norm) {
      targetFloat = clamp(norm, 0, 1) * (total - 1);
      if (!rafActive) {
        rafActive = true;
        requestAnimationFrame(stepLerp);
      }
    }

    return {
      frames: seqFrames,
      resize,
      loadFirst: () => loadSingle(0),
      preload,
      setProgress,
      getCurrentIdx: () => Math.round(currentFloat)
    };
  }

  const heroSeq = createFrameSequence({
    total: TOTAL_FRAMES,
    prefix: FRAME_PREFIX,
    canvas: heroCanvas,
    getRect: () => heroMediaLayer?.getBoundingClientRect(),
    lerpFactor: 0.08,
    onDraw: (frameIdx) => updateHeroSceneHud(frameIdx, lastHeroProgress)
  });

  function resizeHeroCanvas() {
    heroSeq.resize();
  }

  // Scroll-Driven Hero Portal + Spaces Rail
  let spacesMaxTranslate = 0;

  const spacesSticky = document.querySelector('.spaces-sticky');

  function computeSpacesLayout() {
    if (!spacesRunway || !spacesRail) return;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    if (vw <= 980 && spacesCards) {
      spacesRail.style.transform = '';
      const stickyH = spacesSticky ? spacesSticky.offsetHeight : vh;
      const padLeft = vw <= 600 ? 16 : 24;
      spacesMaxTranslate = Math.max(0, spacesCards.scrollWidth - (vw - padLeft));
      spacesRunway.style.height = `${Math.round(stickyH + spacesMaxTranslate * 1.1)}px`;
      return;
    }
    if (spacesCards) {
      spacesCards.style.transform = '';
    }
    const railWidth = spacesRail.scrollWidth;
    spacesMaxTranslate = Math.max(0, railWidth - vw + 48);
    spacesRunway.style.height = `${Math.round(vh + spacesMaxTranslate * 1.15)}px`;
  }

  const heroSticky = document.querySelector('.hero-sticky');

  let navDarkHero = false;
  let navDarkArch = false;
  function syncNavbarContrast() {
    if (navDarkHero || navDarkArch) {
      navbar.classList.add('navbar--dark');
    } else {
      navbar.classList.remove('navbar--dark');
    }
  }

  function updateHeroPortal() {
    if (!heroRunway || !heroSticky || !heroMediaLayer || !portalSpacer || !portalFrame) return;

    const vh = window.innerHeight;
    const vw = window.innerWidth;
    const runwayTop = heroRunway.offsetTop;
    const maxScroll = Math.max(1, heroRunway.offsetHeight - vh);
    const p = clamp((window.scrollY - runwayTop) / maxScroll, 0, 1);

    // Measure spacer rect and container bounds using stickyRect (excludes scrollbar width!)
    const stickyRect = heroSticky.getBoundingClientRect();
    const sw = stickyRect.width || document.documentElement.clientWidth;
    const sh = stickyRect.height || window.innerHeight;
    const spacerRect = portalSpacer.getBoundingClientRect();
    const w0 = spacerRect.width || clamp(sw * 0.21, 230, 315);
    const h0 = spacerRect.height || clamp(sh * 0.47, 320, 450);
    const cx = spacerRect.left - stickyRect.left + w0 / 2;
    const cy = spacerRect.top - stickyRect.top + h0 / 2;

    const top0 = clamp(cy - h0 / 2, 0, sh);
    const left0 = clamp(cx - w0 / 2, 0, sw);
    const right0 = clamp(sw - (cx + w0 / 2), 0, sw);
    const bottom0 = clamp(sh - (cy + h0 / 2), 0, sh);
    const r0 = Math.min(w0, h0) / 2;

    // Fade out initial flanking text & bottom bar first, then expand portal cleanly
    const initialFade = clamp(1 - p / 0.05, 0, 1);
    heroInitialUi.style.opacity = initialFade.toFixed(3);
    heroInitialUi.style.pointerEvents = initialFade > 0.15 ? 'auto' : 'none';

    const splitOffset = lerp(0, 120, clamp(p / 0.07, 0, 1));
    heroSplitLeft.style.transform = `translate3d(${-splitOffset}px, 0, 0)`;
    heroSplitRight.style.transform = `translate3d(${splitOffset}px, 0, 0)`;

    // Expand portal window smoothly from p=0.03 to p=0.14
    const expandT = easeInOutCubic(clamp((p - 0.03) / 0.11, 0, 1));
    const top = lerp(top0, 0, expandT);
    const right = lerp(right0, 0, expandT);
    const bottom = lerp(bottom0, 0, expandT);
    const left = lerp(left0, 0, expandT);
    const radius = lerp(r0, 0, expandT);

    heroMediaLayer.style.clipPath = `inset(${top.toFixed(1)}px ${right.toFixed(1)}px ${bottom.toFixed(1)}px ${left.toFixed(1)}px round ${radius.toFixed(1)}px)`;

    // Map scroll progress (p=0.19 -> p=0.68) to frame 0..298 with lerp smoothing
    lastHeroProgress = p;
    const flyP = clamp((p - 0.19) / 0.49, 0, 1);
    heroSeq.setProgress(flyP);
    updateHeroSceneHud(heroSeq.getCurrentIdx(), p);

    // Frame the illuminated palace arch facade cleanly inside closed portal, then expand to 1:1
    if (heroCanvas) {
      const isPortrait = sw < sh;
      const scaleT = Math.min(1, expandT * 1.35);
      const minScale = isPortrait ? clamp((w0 + 24) / Math.max(1, sw), 0.66, 0.75) : 0.72;
      const portalBiasPct = isPortrait ? clamp(((cy - sh * 0.5) / sh) * 100 - 4.0, -14, -1) : -4.2;
      const canvasScale = lerp(minScale, 1, scaleT);
      const canvasShiftY = lerp(portalBiasPct, 0, scaleT);
      heroCanvas.style.transform = `translate3d(0, ${canvasShiftY.toFixed(2)}%, 0) scale(${canvasScale.toFixed(4)})`;
    }

    // Lock Portal Frame Bezel directly to the current expanded portal bounds so it never floats inside
    const currentW = Math.max(1, sw - left - right);
    const currentH = Math.max(1, sh - top - bottom);
    const currentCx = left + currentW / 2;
    const currentCy = top + currentH / 2;
    portalFrame.style.width = `${Math.max(1, currentW - 2).toFixed(1)}px`;
    portalFrame.style.height = `${Math.max(1, currentH - 2).toFixed(1)}px`;
    portalFrame.style.left = `${currentCx.toFixed(1)}px`;
    portalFrame.style.top = `${currentCy.toFixed(1)}px`;
    portalFrame.style.borderRadius = `${radius.toFixed(1)}px`;
    portalFrame.style.opacity = clamp(1 - (expandT - 0.7) / 0.3, 0, 1).toFixed(3);
    portalFrame.style.transform = 'translate(-50%, -50%)';

    // Fullscreen Entry Display Masthead ("VISHWANATH / THE FARMS / Patna") enters cleanly as portal opens,
    // holds over the facade, and rises up off the top edge as soon as the walkthrough scene begins
    const mastIn = easeInOutCubic(clamp((p - 0.09) / 0.06, 0, 1));
    const mastOut = easeInOutCubic(clamp((p - 0.19) / 0.14, 0, 1));
    const mastOpacity = mastIn * (1 - clamp((mastOut - 0.52) / 0.48, 0, 1));
    const mastGridLift = lerp(26, 0, mastIn) - mastOut * sh * 0.46;
    const mastTopExtraLift = -mastOut * sh * 0.14;
    if (heroMastheadScrim) {
      heroMastheadScrim.style.opacity = (mastIn * (1 - clamp(mastOut * 1.15, 0, 1))).toFixed(3);
    }
    if (heroMastheadUi) {
      heroMastheadUi.style.opacity = mastOpacity.toFixed(3);
    }
    if (heroMastheadGrid) {
      heroMastheadGrid.style.transform = `translate3d(0, ${mastGridLift.toFixed(1)}px, 0)`;
    }
    if (mastheadTopLine) {
      mastheadTopLine.style.transform = `translate3d(0, ${mastTopExtraLift.toFixed(1)}px, 0)`;
    }

    // Stage Arrival Overlay ("Where Patna Celebrates" + Call Button) rises cleanly and fades before dome covers it
    const revealIn = easeInOutCubic(clamp((p - 0.61) / 0.08, 0, 1));
    const revealOut = 1 - clamp((p - 0.78) / 0.09, 0, 1);
    const stageOpacity = revealIn * revealOut;
    heroVideoScrim.style.opacity = revealIn.toFixed(3);
    heroExpandedUi.style.opacity = stageOpacity.toFixed(3);
    heroExpandedUi.style.pointerEvents = stageOpacity > 0.55 ? 'auto' : 'none';
    heroExpandedUi.style.transform = `translate3d(0, ${lerp(28, 0, revealIn).toFixed(1)}px, 0)`;

    // Post-Hero Magenta Ledge slides into bottom 15vh, then fades once cream dome covers it
    const ledgeT = easeInOutCubic(clamp((p - 0.65) / 0.08, 0, 1));
    const ledgeFadeOut = 1 - clamp((p - 0.84) / 0.08, 0, 1);
    if (heroMagentaLedge) {
      heroMagentaLedge.style.transform = `translate3d(0, ${((1 - ledgeT) * 100).toFixed(2)}%, 0)`;
      heroMagentaLedge.style.opacity = ledgeFadeOut.toFixed(3);
    }

    // Fade dark media layer once the cream dome seals full viewport so zero subpixel bleed occurs below
    if (heroMediaLayer) {
      const mediaFadeOut = 1 - clamp((p - 0.92) / 0.06, 0, 1);
      heroMediaLayer.style.opacity = mediaFadeOut.toFixed(3);
    }

    // Curved Alabaster Dome rises from bottom center over hero (Images 1 -> 4)
    const domeT = easeInOutCubic(clamp((p - 0.69) / 0.28, 0, 1));
    const isPortraitScreen = sw < sh;
    const domeTopVh = lerp(102, isPortraitScreen ? -5 : -22, domeT);
    const cornerBlend = clamp((p - (isPortraitScreen ? 0.90 : 0.94)) / 0.08, 0, 1);
    const rPct = lerp(50, 0, cornerBlend).toFixed(1);
    if (heroDomeCurtain) {
      heroDomeCurtain.style.transform = `translate3d(-50%, ${domeTopVh.toFixed(2)}vh, 0)`;
      heroDomeCurtain.style.borderRadius = `${rPct}% ${rPct}% 0 0`;
    }
    if (domeCenterStage) {
      const innerT = easeInOutCubic(clamp((p - 0.78) / 0.14, 0, 1));
      domeCenterStage.style.opacity = innerT.toFixed(3);
      domeCenterStage.style.pointerEvents = innerT > 0.55 ? 'auto' : 'none';
      domeCenterStage.style.transform = `translate3d(0, ${lerp(28, 0, innerT).toFixed(1)}px, 0)`;
    }

    // Navbar switches to dark-ink mode again as soon as white dome passes behind top bar
    const heroExitY = runwayTop + heroRunway.offsetHeight - 68;
    const domeAboveNavbar = domeTopVh <= 8;
    navDarkHero = p >= 0.10 && !domeAboveNavbar && window.scrollY < heroExitY;
  }

  const archSection = document.getElementById('architecture');
  const archSticky = document.getElementById('archSticky');
  const archSplitBox = document.getElementById('archSplitBox');
  const archHalfLeft = document.getElementById('archHalfLeft');
  const archHalfRight = document.getElementById('archHalfRight');
  const archFullLayer = document.getElementById('archFullLayer');
  const archScrim = document.getElementById('archScrim');
  const archIntro = document.getElementById('archIntro');
  const archHint = document.getElementById('archHint');
  const archTitle = document.getElementById('archTitle');
  const archCaption = document.getElementById('archCaption');

  function updateArchitectureSequence() {
    if (!archSection || !archSticky || !archSplitBox || !archFullLayer) return;

    const vh = window.innerHeight;
    const runwayTop = archSection.offsetTop;
    const maxScroll = Math.max(1, archSection.offsetHeight - vh);
    const p = clamp((window.scrollY - runwayTop) / maxScroll, 0, 1);

    const stickyRect = archSticky.getBoundingClientRect();
    const sw = stickyRect.width || document.documentElement.clientWidth;
    const sh = stickyRect.height || vh;
    const isCompact = sw <= 760;

    const boxRect = archSplitBox.getBoundingClientRect();
    const boxW = Math.max(1, boxRect.width);
    const top0 = clamp(boxRect.top - stickyRect.top, 0, sh);
    const left0 = clamp(boxRect.left - stickyRect.left, 0, sw);
    const right0 = clamp(stickyRect.right - boxRect.right, 0, sw);
    const bottom0 = clamp(stickyRect.bottom - boxRect.bottom, 0, sh);

    // Phase 1 (0 -> 0.24): vertically align the two staggered split panes
    const alignT = prefersReducedMotion ? 1 : easeInOutCubic(clamp(p / 0.24, 0, 1));
    // Phase 2 (0.24 -> 0.38): close the center gap cleanly before full expansion
    const mergeT = prefersReducedMotion
      ? 1
      : easeInOutCubic(clamp((p - 0.24) / 0.14, 0, 1));
    // Phase 3 (0.38 -> 0.62): expand merged portico frame into fullscreen showcase
    const expandT = prefersReducedMotion
      ? 1
      : easeInOutCubic(clamp((p - 0.38) / 0.24, 0, 1));

    const splitRadius = isCompact ? 14 : 18;
    const staggerY = lerp(isCompact ? 22 : 44, 0, alignT);
    const splitGap = lerp(isCompact ? 8 : 16, 0, mergeT);

    if (archHalfLeft && archHalfRight) {
      const halfCenterGap = lerp(2, 0, mergeT);
      const halfWidthInset = boxW * 0.5 + halfCenterGap;
      const showHalves = expandT < 0.02 && mergeT < 0.995;

      archHalfLeft.style.opacity = showHalves ? '1' : '0';
      archHalfRight.style.opacity = showHalves ? '1' : '0';

      archHalfLeft.style.clipPath = `inset(${top0.toFixed(1)}px ${(right0 + halfWidthInset).toFixed(1)}px ${bottom0.toFixed(1)}px ${left0.toFixed(1)}px round ${splitRadius}px)`;
      archHalfLeft.style.transform = `translate3d(${(-splitGap).toFixed(1)}px, ${staggerY.toFixed(1)}px, 0)`;

      archHalfRight.style.clipPath = `inset(${top0.toFixed(1)}px ${right0.toFixed(1)}px ${bottom0.toFixed(1)}px ${(left0 + halfWidthInset).toFixed(1)}px round ${splitRadius}px)`;
      archHalfRight.style.transform = `translate3d(${splitGap.toFixed(1)}px, ${(-staggerY).toFixed(1)}px, 0)`;
    }

    const curTop = lerp(top0, 0, expandT);
    const curRight = lerp(right0, 0, expandT);
    const curBottom = lerp(bottom0, 0, expandT);
    const curLeft = lerp(left0, 0, expandT);
    const curRadius = lerp(splitRadius, 0, expandT);

    archFullLayer.style.opacity = mergeT >= 0.995 || expandT > 0 ? '1' : '0';
    archFullLayer.style.clipPath = `inset(${curTop.toFixed(1)}px ${curRight.toFixed(1)}px ${curBottom.toFixed(1)}px ${curLeft.toFixed(1)}px round ${curRadius.toFixed(1)}px)`;

    const introFade = prefersReducedMotion
      ? 0
      : 1 - clamp((p - 0.34) / 0.14, 0, 1);

    if (archIntro) {
      archIntro.style.opacity = introFade.toFixed(3);
      archIntro.style.transform = `translate3d(0, ${lerp(-22, 0, introFade).toFixed(1)}px, 0)`;
    }

    if (archHint) {
      archHint.style.opacity = introFade.toFixed(3);
    }

    if (archScrim) {
      const scrimT = prefersReducedMotion ? 1 : clamp((p - 0.52) / 0.16, 0, 1);
      archScrim.style.opacity = scrimT.toFixed(3);
    }

    if (archTitle) {
      const sweepT = prefersReducedMotion ? 1 : easeInOutCubic(clamp((p - 0.56) / 0.32, 0, 1));
      const fadeIn = prefersReducedMotion ? 1 : clamp((p - 0.56) / 0.08, 0, 1);
      const clipRight = lerp(100, 0, sweepT);
      const liftY = lerp(24, 0, sweepT);
      archTitle.style.opacity = fadeIn.toFixed(3);
      archTitle.style.clipPath = `inset(0 ${clipRight.toFixed(1)}% 0 0)`;
      archTitle.style.transform = `translate3d(0, ${liftY.toFixed(1)}px, 0)`;
    }

    if (archCaption) {
      const capT = prefersReducedMotion
        ? 1
        : easeInOutCubic(clamp((p - 0.78) / 0.14, 0, 1));
      archCaption.style.opacity = capT.toFixed(3);
      archCaption.style.transform = `translate3d(0, ${lerp(28, 0, capT).toFixed(1)}px, 0)`;
    }

    const archExitY = runwayTop + archSection.offsetHeight - 68;
    navDarkArch = expandT >= 0.86 && window.scrollY >= runwayTop && window.scrollY < archExitY;
  }

  function updateSpacesScroll() {
    if (!spacesRunway || !spacesRail) return;

    const isCompact = window.innerWidth <= 980;
    const stickyH = isCompact && spacesSticky ? spacesSticky.offsetHeight : window.innerHeight;
    const runwayTop = spacesRunway.offsetTop;
    const maxScroll = Math.max(1, spacesRunway.offsetHeight - stickyH);
    const p = clamp((window.scrollY - runwayTop) / maxScroll, 0, 1);
    const tx = p * spacesMaxTranslate;

    if (isCompact) {
      if (spacesCards) {
        spacesCards.style.transform = `translate3d(${-tx.toFixed(1)}px, 0, 0)`;
      }
    } else {
      spacesRail.style.transform = `translate3d(${-tx.toFixed(1)}px, 0, 0)`;
    }

    if (spacesProgressFill) {
      spacesProgressFill.style.width = spacesMaxTranslate <= 10 ? '100%' : `${(p * 100).toFixed(1)}%`;
    }
    if (spacesPrevBtn && spacesNextBtn) {
      const noScroll = spacesMaxTranslate <= 10;
      spacesPrevBtn.disabled = noScroll || p <= 0.01;
      spacesNextBtn.disabled = noScroll || p >= 0.99;
    }
  }

  const scrollRailThumb = document.getElementById('scrollRailThumb');
  const plannerCardBg = document.querySelector('.planner-card-bg');
  const plannerBgImg = document.querySelector('.planner-bg-img');

  function updatePlannerParallax() {
    if (!plannerCardBg || !plannerBgImg || prefersReducedMotion) return;
    const vh = window.innerHeight || 800;
    const rect = plannerCardBg.getBoundingClientRect();
    if (rect.bottom < -60 || rect.top > vh + 60) return;
    const midProgress = clamp((vh - rect.top) / (vh + rect.height), 0, 1);
    const offsetY = lerp(-18, 18, midProgress);
    plannerBgImg.style.transform = `translate3d(0, ${offsetY.toFixed(1)}px, 0) scale(1.06)`;
  }

  function updateGlobalProgress() {
    const docMax = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const docP = clamp(window.scrollY / docMax, 0, 1);
    if (scrollRailThumb) {
      scrollRailThumb.style.transform = `translate(-50%, ${(docP * 162).toFixed(1)}px)`;
    }
  }

  function onScrollFrame() {
    updateHeroPortal();
    updateSpacesScroll();
    updateArchitectureSequence();
    updatePlannerParallax();
    updateCelebrationsScroll();
    updateGlobalProgress();
    syncNavbarContrast();
  }

  let ticking = false;
  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(() => {
          onScrollFrame();
          ticking = false;
        });
      }
    },
    { passive: true }
  );

  window.addEventListener('resize', () => {
    resizeHeroCanvas();
    computeSpacesLayout();
    onScrollFrame();
    if (celebrationAccordion) {
      applyCelebrationCursor(smoothCelebrationCursor);
    }
  });

  // Render Section 2: Spaces Cards
  function renderSpaces() {
    if (!spacesCards) return;
    const items =
      state.activeFilter === 'all'
        ? SPACES
        : SPACES.filter((s) => s.category === state.activeFilter);

    spacesCards.innerHTML = items
      .map(
        (space, idx) => `
      <article class="space-card" data-space-id="${space.id}" tabindex="0" role="button" aria-label="Inspect ${space.title}">
        <img src="${space.portrait}" alt="${space.title}" loading="${idx < 4 ? 'eager' : 'lazy'}" />
        <div class="space-card__scrim"></div>
        <div class="space-card__top">
          <span class="orange-badge">${space.badge}</span>
        </div>
        <div class="space-card__bottom">
          <div>
            <span class="space-card__kicker">${space.kicker}</span>
            <h3 class="space-card__title">${space.title}</h3>
          </div>
          <span class="space-card__arrow" aria-hidden="true">→</span>
        </div>
      </article>
    `
      )
      .join('');

    spacesCards.querySelectorAll('.space-card').forEach((card) => {
      const openHandler = () => {
        const id = card.getAttribute('data-space-id');
        const idx = items.findIndex((i) => i.id === id);
        openLightbox(
          items.map((item) => ({
            img: item.landscape,
            pos: item.pos || 'center center',
            badge: item.badge,
            title: item.title,
            desc: item.desc,
            meta: item.meta
          })),
          idx >= 0 ? idx : 0
        );
      };
      card.addEventListener('click', openHandler);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openHandler();
        }
      });
    });

    computeSpacesLayout();
    updateSpacesScroll();
  }

  // Horizontal touch swipe on mobile translates cleanly into vertical runway scroll
  if (spacesCards) {
    let touchStartX = 0;
    let touchStartY = 0;
    let lastTouchX = 0;
    let lockedHorizontal = false;

    spacesCards.addEventListener(
      'touchstart',
      (e) => {
        if (window.innerWidth > 980 || e.touches.length !== 1) return;
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
        lastTouchX = touchStartX;
        lockedHorizontal = false;
      },
      { passive: true }
    );

    spacesCards.addEventListener(
      'touchmove',
      (e) => {
        if (window.innerWidth > 980 || e.touches.length !== 1) return;
        const x = e.touches[0].clientX;
        const y = e.touches[0].clientY;
        if (!lockedHorizontal) {
          const absDx = Math.abs(x - touchStartX);
          const absDy = Math.abs(y - touchStartY);
          if (absDx > 8 && absDx > absDy * 1.1) {
            lockedHorizontal = true;
          } else {
            return;
          }
        }
        e.preventDefault();
        const dx = x - lastTouchX;
        lastTouchX = x;
        window.scrollBy(0, -dx * 1.1);
      },
      { passive: false }
    );
  }

  document.querySelectorAll('.filter-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.filter-chip').forEach((c) => c.classList.remove('is-active'));
      chip.classList.add('is-active');
      state.activeFilter = chip.getAttribute('data-filter') || 'all';
      renderSpaces();
      if (spacesRunway) {
        window.scrollTo({ top: spacesRunway.offsetTop, behavior: 'smooth' });
      }
    });
  });

  function stepSpaces(dir) {
    if (!spacesRunway) return;
    const isCompact = window.innerWidth <= 980;
    const stickyH = isCompact && spacesSticky ? spacesSticky.offsetHeight : window.innerHeight;
    const runwayTop = spacesRunway.offsetTop;
    const maxScroll = Math.max(1, spacesRunway.offsetHeight - stickyH);
    const current = clamp(window.scrollY, runwayTop, runwayTop + maxScroll);
    const delta = dir * (isCompact ? 280 : 320);
    window.scrollTo({
      top: clamp(current + delta, runwayTop, runwayTop + maxScroll),
      behavior: 'smooth'
    });
  }

  spacesPrevBtn?.addEventListener('click', () => stepSpaces(-1));
  spacesNextBtn?.addEventListener('click', () => stepSpaces(1));

  // Section 4: Interactive Planner
  function bindPillGroup(groupId, stateKey) {
    const group = document.getElementById(groupId);
    if (!group) return;
    group.querySelectorAll('.pill-opt').forEach((btn) => {
      btn.addEventListener('click', () => {
        group.querySelectorAll('.pill-opt').forEach((b) => b.classList.remove('is-selected'));
        btn.classList.add('is-selected');
        state[stateKey] = btn.getAttribute('data-value') || state[stateKey];
      });
    });
  }

  bindPillGroup('occasionGroup', 'occasion');
  bindPillGroup('ambienceGroup', 'ambience');
  bindPillGroup('diningGroup', 'dining');

  function bumpGuestCounter() {
    if (!guestCountDisplay || prefersReducedMotion) return;
    guestCountDisplay.classList.remove('is-bumping');
    void guestCountDisplay.offsetWidth;
    guestCountDisplay.classList.add('is-bumping');
  }

  guestsMinus?.addEventListener('click', () => {
    state.guests = Math.max(50, state.guests - 50);
    guestCountDisplay.textContent = String(state.guests);
    bumpGuestCounter();
  });

  guestsPlus?.addEventListener('click', () => {
    state.guests = Math.min(600, state.guests + 50);
    guestCountDisplay.textContent = String(state.guests);
    bumpGuestCounter();
  });

  showPlanBtn?.addEventListener('click', () => {
    const { occasion, ambience, guests, dining } = state;
    const roundTables = Math.ceil(guests / 10);

    const setups = [
      {
        badge: `${occasion.toUpperCase()} CORE`,
        title: `${ambience} Main Hall & Canopy Arrangement`,
        img:
          occasion === 'Birthday'
            ? './part-1-instagram-photos/instagram/photos/024_2023-02-11_Coh09wrIcp0.jpg'
            : './part-1-instagram-photos/instagram/photos/001_2026-06-22_DZ47sUiH9rJ.jpg',
        desc: `Configured for ${guests} guests with ${roundTables} draped banquet rounds, crystal chandelier or starlight lighting, and clear stage sightlines.`,
        meta: `Includes velvet canopy or lawn lighting · ${ambience}`
      },
      {
        badge: 'STAGE & ENTRY',
        title:
          ambience === 'Daylight Portico'
            ? 'Fountain Verandah Welcome & Courtyard'
            : 'Geometric Lantern Tunnel & Illuminated Entry',
        img:
          ambience === 'Daylight Portico'
            ? './part-1-instagram-photos/instagram/photos/096_2019-05-27_Bx-Ig5OhjSh.jpg'
            : './part-1-instagram-photos/instagram/photos/023_2023-02-11_Coh1AZWoYqy.jpg',
        desc: `Dedicated welcome corridor styled around our ${ambience.toLowerCase()} flow, opening smoothly onto your ${occasion.toLowerCase()} gathering lawns.`,
        meta: 'Valet arrival + illuminated photo backdrop included'
      },
      {
        badge: `${dining.toUpperCase()} MENU`,
        title: `${dining} Timber Pavilion & Garden Dining`,
        img:
          guests > 300
            ? './part-1-instagram-photos/instagram/photos/095_2019-05-27_Bx-JTT6BZv7.jpg'
            : './part-1-instagram-photos/instagram/photos/086_2019-06-20_By9Zp11BdFF.jpg',
        desc: `Dual-lane live counters tailored for ${guests} plates under our ${dining} curation—paired with covered timber verandah seating and evening gazebo lounges.`,
        meta: 'Pre-event family food tasting available'
      }
    ];

    plannerResultsHeading.textContent = `3 curated ${occasion} setups for ${guests} guests (${dining})`;
    plannerResultsGrid.innerHTML = setups
      .map(
        (rec, idx) => `
      <article class="rec-card" style="--rec-i: ${idx};">
        <div class="rec-card__media">
          <img src="${rec.img}" alt="${rec.title}" />
          <span class="orange-badge">${rec.badge}</span>
        </div>
        <div class="rec-card__body">
          <h4>${rec.title}</h4>
          <p>${rec.desc}</p>
          <div class="rec-card__meta">${rec.meta}</div>
        </div>
      </article>
    `
      )
      .join('');

    plannerResults.hidden = false;
    plannerResults.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });

  // Section 5: Animated Stat Counters
  const statEls = document.querySelectorAll('.stat-number');
  if ('IntersectionObserver' in window) {
    const statObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = parseInt(el.getAttribute('data-target') || '0', 10);
          const suffix = el.getAttribute('data-suffix') || '';
          const duration = 1350;
          const start = performance.now();

          function tick(now) {
            const t = clamp((now - start) / duration, 0, 1);
            const eased = 1 - Math.pow(1 - t, 4);
            el.textContent = `${Math.round(target * eased)}${suffix}`;
            if (t < 1) {
              requestAnimationFrame(tick);
            } else {
              el.classList.add('is-counted');
            }
          }
          requestAnimationFrame(tick);
          observer.unobserve(el);
        });
      },
      { threshold: 0.35 }
    );
    statEls.forEach((el) => statObserver.observe(el));
  } else {
    statEls.forEach((el) => {
      el.textContent = `${el.getAttribute('data-target')}${el.getAttribute('data-suffix') || ''}`;
    });
  }

  // Section 7: Signature Celebrations Smooth Continuous Scroll Accordion
  const celebrationAccordion = document.getElementById('celebrationsAccordion');
  const celebrationPanes = celebrationAccordion
    ? Array.from(celebrationAccordion.querySelectorAll('.celebration-pane'))
    : [];
  const celebrationPaneNodes = celebrationPanes.map((pane) => ({
    pane,
    media: pane.querySelector('.celebration-pane__media'),
    stripTitle: pane.querySelector('.celebration-pane__strip-title'),
    body: pane.querySelector('.celebration-pane__body')
  }));

  if (celebrationAccordion && !prefersReducedMotion) {
    celebrationAccordion.classList.add('is-js-driven');
  }

  let activeCelebrationIdx = 0;
  let hoveredCelebrationIdx = -1;
  let manualCelebrationIdx = -1;
  let manualCelebrationScrollY = window.scrollY;
  let lastCelebrationScrollY = window.scrollY;
  let targetCelebrationCursor = 0;
  let smoothCelebrationCursor = 0;
  let celebrationRafId = null;
  let lastCelebrationFrameTime = 0;
  let lastCelebrationStacked = null;

  function applyCelebrationCursor(cursor) {
    if (!celebrationPaneNodes.length) return;
    const vw = window.innerWidth || document.documentElement.clientWidth || 390;
    const isStacked = vw <= 900;
    const minH = clamp(vw * 0.118, 44, 50);
    const maxH = clamp(vw * 0.65, 242, 286);

    if (lastCelebrationStacked !== null && lastCelebrationStacked !== isStacked) {
      celebrationPaneNodes.forEach(({ pane }) => {
        pane.style.height = '';
        pane.style.flex = '';
        pane.style.borderRadius = '';
      });
    }
    lastCelebrationStacked = isStacked;

    const nearestIdx = clamp(Math.round(cursor), 0, celebrationPaneNodes.length - 1);
    activeCelebrationIdx = nearestIdx;

    celebrationPaneNodes.forEach(({ pane, media, stripTitle, body }, idx) => {
      const isActive = idx === nearestIdx;
      pane.classList.toggle('is-active', isActive);
      pane.setAttribute('aria-expanded', isActive ? 'true' : 'false');

      if (prefersReducedMotion) return;

      const raw = clamp(1 - Math.abs(idx - cursor), 0, 1);
      const t = raw * raw * (3 - 2 * raw);

      if (isStacked) {
        pane.style.height = `${(minH + (maxH - minH) * raw).toFixed(2)}px`;
        pane.style.borderRadius = `${(15 + 3 * t).toFixed(2)}px`;
      } else {
        pane.style.flex = `${(0.46 + (4.9 - 0.46) * raw).toFixed(3)} 1 0%`;
      }

      if (stripTitle) {
        stripTitle.style.opacity = clamp(1 - raw * 2.6, 0, 1).toFixed(3);
      }
      if (body) {
        const bodyP = clamp((raw - 0.56) / 0.34, 0, 1);
        const bodyEased = bodyP * bodyP * (3 - 2 * bodyP);
        body.style.opacity = bodyEased.toFixed(3);
        body.style.transform = `translate3d(0, ${lerp(12, 0, bodyEased).toFixed(1)}px, 0)`;
      }
      if (media) {
        media.style.transform = `scale(${lerp(1.06, 1.0, t).toFixed(4)})`;
      }
    });
  }

  function stepCelebrationsAnimation(now) {
    if (!lastCelebrationFrameTime) lastCelebrationFrameTime = now;
    const dt = clamp((now - lastCelebrationFrameTime) / 1000, 0.001, 0.05);
    lastCelebrationFrameTime = now;

    const diff = targetCelebrationCursor - smoothCelebrationCursor;
    if (Math.abs(diff) <= 0.0015) {
      smoothCelebrationCursor = targetCelebrationCursor;
      applyCelebrationCursor(smoothCelebrationCursor);
      celebrationRafId = null;
      lastCelebrationFrameTime = 0;
      return;
    }

    const factor = 1 - Math.exp(-8.5 * dt);
    smoothCelebrationCursor += diff * factor;
    applyCelebrationCursor(smoothCelebrationCursor);
    celebrationRafId = requestAnimationFrame(stepCelebrationsAnimation);
  }

  function setCelebrationTargetCursor(cursorVal) {
    const maxIdx = Math.max(0, celebrationPaneNodes.length - 1);
    targetCelebrationCursor = clamp(cursorVal, 0, maxIdx);

    if (prefersReducedMotion) {
      const snapped = Math.round(targetCelebrationCursor);
      smoothCelebrationCursor = snapped;
      applyCelebrationCursor(snapped);
      return;
    }

    if (!celebrationRafId) {
      lastCelebrationFrameTime = 0;
      celebrationRafId = requestAnimationFrame(stepCelebrationsAnimation);
    }
  }

  function updateCelebrationsScroll() {
    if (!celebrationAccordion || !celebrationPaneNodes.length) return;
    if (Math.abs(window.scrollY - lastCelebrationScrollY) > 6) {
      hoveredCelebrationIdx = -1;
      lastCelebrationScrollY = window.scrollY;
    }
    if (manualCelebrationIdx >= 0 && Math.abs(window.scrollY - manualCelebrationScrollY) > 28) {
      manualCelebrationIdx = -1;
    }

    if (hoveredCelebrationIdx >= 0 && window.innerWidth > 900) return;
    if (manualCelebrationIdx >= 0) return;

    const vh = window.innerHeight || 800;
    const accTop = celebrationAccordion.getBoundingClientRect().top;
    const isStacked = window.innerWidth <= 900;
    const startY = vh * (isStacked ? 0.84 : 0.82);
    const endY = vh * (isStacked ? -0.52 : 0.04);
    const p = clamp((startY - accTop) / Math.max(1, startY - endY), 0, 1);
    setCelebrationTargetCursor(p * (celebrationPaneNodes.length - 1));
  }

  function activateOrOpenCelebrationPane(idx) {
    if (idx === activeCelebrationIdx && Math.abs(smoothCelebrationCursor - idx) < 0.25) {
      openLightbox(CELEBRATION_PANES, idx);
      return;
    }
    hoveredCelebrationIdx = -1;
    manualCelebrationIdx = idx;
    manualCelebrationScrollY = window.scrollY;
    setCelebrationTargetCursor(idx);
  }

  celebrationAccordion?.addEventListener('pointerleave', () => {
    if (hoveredCelebrationIdx >= 0) {
      hoveredCelebrationIdx = -1;
      updateCelebrationsScroll();
    }
  });

  celebrationPanes.forEach((pane, idx) => {
    pane.addEventListener('click', () => activateOrOpenCelebrationPane(idx));

    pane.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'mouse' && window.innerWidth > 900) {
        hoveredCelebrationIdx = idx;
        setCelebrationTargetCursor(idx);
      }
    });

    pane.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        activateOrOpenCelebrationPane(idx);
      }
    });
  });

  // Lightbox Modal
  function renderLightboxItem() {
    const item = state.lightboxItems[state.lightboxIndex];
    if (!item) return;
    lightboxImg.src = item.img;
    lightboxImg.alt = item.title;
    lightboxImg.style.objectPosition = item.pos || 'center center';
    lightboxBadge.textContent = item.badge;
    lightboxTitle.textContent = item.title;
    lightboxDesc.textContent = item.desc;
    lightboxMeta.textContent = item.meta;
  }

  function openLightbox(items, index = 0) {
    state.lightboxItems = items;
    state.lightboxIndex = clamp(index, 0, items.length - 1);
    renderLightboxItem();
    lightboxModal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightboxModal.hidden = true;
    document.body.style.overflow = '';
  }

  lightboxPrev?.addEventListener('click', () => {
    state.lightboxIndex =
      (state.lightboxIndex - 1 + state.lightboxItems.length) % state.lightboxItems.length;
    renderLightboxItem();
  });

  lightboxNext?.addEventListener('click', () => {
    state.lightboxIndex = (state.lightboxIndex + 1) % state.lightboxItems.length;
    renderLightboxItem();
  });

  document.querySelector('[data-close-lightbox]')?.addEventListener('click', closeLightbox);
  lightboxModal?.addEventListener('click', (e) => {
    if (e.target === lightboxModal) closeLightbox();
  });

  lightboxBookBtn?.addEventListener('click', () => {
    const current = state.lightboxItems[state.lightboxIndex];
    closeLightbox();
    openBookingModal(
      state.occasion,
      current ? `Interested in: ${current.title} (${state.guests} guests)` : ''
    );
  });

  // Booking Modal
  function openBookingModal(prefillOccasion, prefillNotes) {
    if (prefillOccasion && bookOccasion) {
      bookOccasion.value = prefillOccasion;
    }
    if (bookNotes) {
      bookNotes.value =
        prefillNotes ||
        `Planning a ${state.occasion} (${state.ambience}) for approx. ${state.guests} guests with ${state.dining} catering.`;
    }
    bookingFeedback.textContent = '';
    bookingModal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeBookingModal() {
    bookingModal.hidden = true;
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-open-booking]').forEach((btn) => {
    btn.addEventListener('click', () => openBookingModal(state.occasion, ''));
  });

  document.querySelector('[data-close-modal]')?.addEventListener('click', closeBookingModal);
  bookingModal?.addEventListener('click', (e) => {
    if (e.target === bookingModal) closeBookingModal();
  });

  bookingForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('bookName')?.value.trim() || 'Guest';
    const occasion = bookOccasion?.value || 'Celebration';
    bookingFeedback.textContent = `Thank you, ${name}! Your ${occasion} walkthrough request at The Vishwanath Farms has been noted. For urgent dates, call 99559 97964.`;
    bookingForm.reset();
  });

  // Footer Callback Form
  callbackForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = callbackInput?.value.trim();
    if (!val) return;
    callbackFeedback.textContent = `Received (${val}). We will send available Vishwanath Farms dates and estate packages shortly.`;
    callbackInput.value = '';
  });

  // Global Keyboard Shortcuts
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!lightboxModal.hidden) closeLightbox();
      if (!bookingModal.hidden) closeBookingModal();
    } else if (!lightboxModal.hidden) {
      if (e.key === 'ArrowLeft') lightboxPrev?.click();
      if (e.key === 'ArrowRight') lightboxNext?.click();
    }
  });

  // Straight Silk Ribbon with Live Traveling Wavy Motion + Running Text
  const wavyRibbonBand = document.querySelector('.wavy-ribbon-band');
  const wavyRibbonCenter = document.getElementById('wavyRibbonCenter');
  const wavyRibbonTop = document.getElementById('wavyRibbonTop');
  const wavyRibbonBottom = document.getElementById('wavyRibbonBottom');
  const wavyRibbonText = document.getElementById('wavyRibbonText');
  const wavyRibbonTextPath = document.getElementById('wavyRibbonTextPath');
  if (wavyRibbonText && wavyRibbonTextPath) {
    const unit =
      'THE VISHWANATH FARMS   ✦   BAIRIYA, PATNA   ✦   1,500+ GUEST CAPACITY   ✦   STARLIGHT LAWNS & PAVILIONS   ✦   200+ CAR PARKING   ✦   CALL 99559 97964   ✦   ';
    wavyRibbonTextPath.textContent = '';
    const firstSpan = document.createElementNS('http://www.w3.org/2000/svg', 'tspan');
    firstSpan.textContent = unit;
    wavyRibbonTextPath.appendChild(firstSpan);
    for (let i = 0; i < 3; i++) {
      const span = document.createElementNS('http://www.w3.org/2000/svg', 'tspan');
      span.textContent = unit;
      wavyRibbonTextPath.appendChild(span);
    }

    let unitWidth = 1520;
    let waveOffset = 0;
    let wavePhase = 0;
    let ribbonInView = false;
    let ribbonRafId = null;
    let lastTs = performance.now();

    const buildSmoothWavePath = (baseY, phase, amp, wavelength) => {
      const xStart = -720;
      const xEnd = 2160;
      const step = 48;
      const twoPiOverLambda = (Math.PI * 2) / wavelength;
      const ys = [];
      const xs = [];
      for (let x = xStart; x <= xEnd; x += step) {
        xs.push(x);
        ys.push(baseY + amp * Math.sin(x * twoPiOverLambda - phase));
      }
      let d = `M ${xs[0]},${ys[0].toFixed(2)}`;
      for (let i = 1; i < xs.length - 1; i++) {
        const midX = ((xs[i] + xs[i + 1]) * 0.5).toFixed(1);
        const midY = ((ys[i] + ys[i + 1]) * 0.5).toFixed(2);
        d += ` Q ${xs[i]},${ys[i].toFixed(2)} ${midX},${midY}`;
      }
      const last = xs.length - 1;
      d += ` L ${xs[last]},${ys[last].toFixed(2)}`;
      return d;
    };

    const updateWavePaths = (phase, amp) => {
      if (!wavyRibbonCenter || !wavyRibbonTop || !wavyRibbonBottom) return;
      const wavelength = 576;
      wavyRibbonCenter.setAttribute('d', buildSmoothWavePath(34, phase, amp, wavelength));
      wavyRibbonTop.setAttribute('d', buildSmoothWavePath(6, phase, amp, wavelength));
      wavyRibbonBottom.setAttribute('d', buildSmoothWavePath(62, phase, amp, wavelength));
    };

    const measureRibbon = () => {
      try {
        const w = firstSpan.getComputedTextLength();
        if (w > 100) unitWidth = w;
      } catch {
        unitWidth = 1520;
      }
    };
    measureRibbon();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(measureRibbon);
    }
    window.addEventListener('resize', measureRibbon);

    const stopRibbonLoop = () => {
      if (ribbonRafId !== null) {
        cancelAnimationFrame(ribbonRafId);
        ribbonRafId = null;
      }
    };

    const tickWave = (now) => {
      const dt = Math.min(0.05, Math.max(0, (now - lastTs) / 1000));
      lastTs = now;
      if (unitWidth > 0) {
        waveOffset -= dt * 78;
        if (waveOffset <= -unitWidth) {
          waveOffset += unitWidth;
        }
        wavyRibbonTextPath.setAttribute('startOffset', waveOffset.toFixed(1));
      }
      wavePhase = (wavePhase + dt * 2.15) % (Math.PI * 2);
      updateWavePaths(wavePhase, 2.4);

      if (ribbonInView) {
        ribbonRafId = requestAnimationFrame(tickWave);
      } else {
        ribbonRafId = null;
      }
    };

    const startRibbonLoop = () => {
      if (prefersReducedMotion || !ribbonInView || ribbonRafId !== null) return;
      lastTs = performance.now();
      ribbonRafId = requestAnimationFrame(tickWave);
    };

    if (!prefersReducedMotion) {
      if ('IntersectionObserver' in window && wavyRibbonBand) {
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              ribbonInView = entry.isIntersecting;
              if (ribbonInView) {
                measureRibbon();
                startRibbonLoop();
              } else {
                stopRibbonLoop();
              }
            });
          },
          { rootMargin: '120px 0px' }
        );
        observer.observe(wavyRibbonBand);
      } else {
        ribbonInView = true;
        startRibbonLoop();
      }
    }
  }

  // Section 6: Interactive Celebration Mood Deck inside Story Section
  const MOOD_DECK = [
    {
      tag: 'EVENINGS',
      title: 'Velvet Chandelier',
      metaKey: 'Capacity',
      metaVal: 'UP TO 1,500+ GUESTS',
      desc: 'Pleated crimson velvet drapery beneath warm crystal chandeliers crafted for regal indoor receptions and sangeet nights.',
      spaceIndex: 0
    },
    {
      tag: 'CEREMONIES',
      title: 'Starlight Canopy',
      metaKey: 'Setting',
      metaVal: 'OPEN-AIR LAWN GALA',
      desc: 'Radiant fairy-light strings stretched overhead across expansive evening lawns toward the main illuminated celebration stage.',
      spaceIndex: 2
    },
    {
      tag: 'DINING',
      title: 'Timber Pavilion',
      metaKey: 'Service',
      metaVal: 'CUSTOM CATERING FLOW',
      desc: 'Covered verandah dining furnished with carved wooden chairs and marble tables for relaxed multi-cuisine family hospitality.',
      spaceIndex: 3
    },
    {
      tag: 'GATHERINGS',
      title: 'Garden Gazebo',
      metaKey: 'Format',
      metaVal: 'THE ISLAND · 300–450 GUESTS',
      desc: 'Open-air illuminated stone pavilion nestled beneath mature estate canopy trees for haldi welcomes, cocktails, and toasts.',
      spaceIndex: 5
    },
    {
      tag: 'ARRIVALS',
      title: 'Lantern Tunnel',
      metaKey: 'Parking',
      metaVal: '200+ CARS · 9 AM–7 PM VISITS',
      desc: 'Warm geometric orb lanterns, candle shelves, and floral borders creating an unforgettable grand baraat entry.',
      spaceIndex: 1
    }
  ];

  let moodLoopWidth = 0;

  function renderMoodCards() {
    if (!moodDeckTrack) return;
    const repeatedMoods = [];
    for (let copy = 0; copy < 3; copy++) {
      MOOD_DECK.forEach((mood, idx) => repeatedMoods.push({ mood, idx }));
    }

    moodDeckTrack.innerHTML = repeatedMoods
      .map(({ mood, idx }) => {
        const space = SPACES[mood.spaceIndex] || SPACES[0];
        return `
        <article class="mood-card" data-mood-idx="${idx}" tabindex="0">
          <div class="mood-card__media">
            <img src="${space.landscape}" alt="${mood.title}" decoding="async" />
            <span class="mood-card__tag">${mood.tag}</span>
          </div>
          <div class="mood-card__head">
            <h3 class="mood-card__title">${mood.title}</h3>
            <button type="button" class="mood-card__btn" aria-expanded="false" aria-label="Toggle ${mood.title} details">↗</button>
          </div>
          <div class="mood-card__details">
            <div class="mood-card__details-inner">
              <div class="mood-card__meta">
                <span class="mood-card__meta-key">${mood.metaKey}</span>
                <span class="mood-card__meta-val">${mood.metaVal}</span>
              </div>
              <p class="mood-card__desc">${mood.desc}</p>
              <button type="button" class="mood-card__lightbox" data-space-idx="${mood.spaceIndex}">
                Inspect full frame ↗
              </button>
            </div>
          </div>
        </article>
      `;
      })
      .join('');

    const measureMoodLoop = () => {
      const cards = moodDeckTrack.querySelectorAll('.mood-card');
      if (cards.length >= MOOD_DECK.length * 2 + 1) {
        moodLoopWidth = cards[MOOD_DECK.length * 2].offsetLeft - cards[0].offsetLeft;
      }
    };
    measureMoodLoop();
    window.addEventListener('resize', measureMoodLoop);

    let isDown = false;
    let isTouching = false;
    let startX = 0;
    let scrollStart = 0;
    let dragged = false;
    let manualUntil = 0;
    let autoMoodX = 0;
    let moodInView = false;
    let moodRafId = null;
    let lastMoodTs = performance.now();

    const pauseMoodBriefly = (ms) => {
      manualUntil = performance.now() + ms;
    };

    moodDeckTrack.scrollLeft = 0;

    moodDeckTrack.addEventListener('mousedown', (e) => {
      if (e.target.closest('button')) return;
      isDown = true;
      dragged = false;
      startX = e.pageX - moodDeckTrack.offsetLeft;
      scrollStart = moodDeckTrack.scrollLeft;
    });
    window.addEventListener('mouseup', () => {
      if (!isDown) return;
      isDown = false;
      autoMoodX = moodDeckTrack.scrollLeft;
      lastMoodTs = performance.now();
    });
    moodDeckTrack.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      const x = e.pageX - moodDeckTrack.offsetLeft;
      if (Math.abs(x - startX) > 6) dragged = true;
      e.preventDefault();
      let next = scrollStart - (x - startX) * 1.2;
      if (moodLoopWidth > 0) {
        if (next < 0) next += moodLoopWidth;
        else if (next >= moodLoopWidth) next -= moodLoopWidth;
      }
      moodDeckTrack.scrollLeft = next;
      autoMoodX = moodDeckTrack.scrollLeft;
    });

    moodDeckTrack.addEventListener(
      'touchstart',
      () => {
        isTouching = true;
      },
      { passive: true }
    );
    moodDeckTrack.addEventListener(
      'touchend',
      () => {
        isTouching = false;
        pauseMoodBriefly(500);
        autoMoodX = moodDeckTrack.scrollLeft;
      },
      { passive: true }
    );
    moodDeckTrack.addEventListener(
      'wheel',
      (e) => {
        if (Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey) {
          pauseMoodBriefly(700);
        }
      },
      { passive: true }
    );

    const toggleCard = (card) => {
      const targetIdx = card.getAttribute('data-mood-idx');
      const wasExpanded = card.classList.contains('is-expanded');
      moodDeckTrack.querySelectorAll('.mood-card').forEach((c) => {
        c.classList.remove('is-expanded');
        c.querySelector('.mood-card__btn')?.setAttribute('aria-expanded', 'false');
      });
      if (!wasExpanded && targetIdx !== null) {
        moodDeckTrack.querySelectorAll(`.mood-card[data-mood-idx="${targetIdx}"]`).forEach((c) => {
          c.classList.add('is-expanded');
          c.querySelector('.mood-card__btn')?.setAttribute('aria-expanded', 'true');
        });
        pauseMoodBriefly(550);
        const targetLeft = card.offsetLeft - (moodDeckTrack.clientWidth - card.offsetWidth) / 2;
        moodDeckTrack.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
      }
    };

    moodDeckTrack.querySelectorAll('.mood-card').forEach((card) => {
      card.addEventListener('click', (e) => {
        if (dragged) return;
        const lightboxBtn = e.target.closest('.mood-card__lightbox');
        if (lightboxBtn) {
          e.stopPropagation();
          const sIdx = parseInt(lightboxBtn.getAttribute('data-space-idx') || '0', 10);
          openLightbox(
            SPACES.map((s) => ({
              img: s.landscape,
              badge: s.badge,
              title: s.title,
              desc: s.desc,
              meta: s.meta
            })),
            sIdx
          );
          return;
        }
        toggleCard(card);
      });

      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          if (e.target.closest('.mood-card__lightbox')) return;
          e.preventDefault();
          toggleCard(card);
        }
      });
    });

    const tickMoodDeck = (now) => {
      const dt = Math.min(0.05, Math.max(0, (now - lastMoodTs) / 1000));
      lastMoodTs = now;
      if (!isDown && !isTouching && now >= manualUntil && moodLoopWidth > 0) {
        if (Math.abs(moodDeckTrack.scrollLeft - autoMoodX) > 3) {
          autoMoodX = moodDeckTrack.scrollLeft;
        }
        autoMoodX += dt * 38;
        if (autoMoodX >= moodLoopWidth) {
          autoMoodX -= moodLoopWidth;
        }
        moodDeckTrack.scrollLeft = autoMoodX;
      } else {
        autoMoodX = moodDeckTrack.scrollLeft;
      }
      if (moodInView) {
        moodRafId = requestAnimationFrame(tickMoodDeck);
      } else {
        moodRafId = null;
      }
    };

    const startMoodLoop = () => {
      if (prefersReducedMotion || !moodInView || moodRafId !== null) return;
      lastMoodTs = performance.now();
      autoMoodX = moodDeckTrack.scrollLeft;
      moodRafId = requestAnimationFrame(tickMoodDeck);
    };

    const stopMoodLoop = () => {
      if (moodRafId !== null) {
        cancelAnimationFrame(moodRafId);
        moodRafId = null;
      }
    };

    if (!prefersReducedMotion) {
      if ('IntersectionObserver' in window) {
        const moodObserver = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              moodInView = entry.isIntersecting;
              if (moodInView) {
                measureMoodLoop();
                startMoodLoop();
              } else {
                stopMoodLoop();
              }
            });
          },
          { rootMargin: '140px 0px' }
        );
        moodObserver.observe(moodDeckTrack);
      } else {
        moodInView = true;
        startMoodLoop();
      }
    }

    moodPrevBtn?.addEventListener('click', () => {
      if (moodLoopWidth > 0 && moodDeckTrack.scrollLeft < 280) {
        moodDeckTrack.scrollLeft += moodLoopWidth;
      }
      pauseMoodBriefly(650);
      moodDeckTrack.scrollBy({ left: -250, behavior: 'smooth' });
    });
    moodNextBtn?.addEventListener('click', () => {
      pauseMoodBriefly(650);
      moodDeckTrack.scrollBy({ left: 250, behavior: 'smooth' });
    });
  }

  // Global Editorial Scroll Reveal Choreography
  function initScrollReveals() {
    if (prefersReducedMotion || !('IntersectionObserver' in window)) return;
    const plan = [
      ['.planner-intro', 'left', 0],
      ['.planner-widget', 'up', 110],
      ['.stats-grid', 'scale', 0],
      ['.story-plum-frame', 'scale', 0],
      ['.celebrations-head', 'up', 0],
      ['.celebrations-accordion', 'up', 90],
      ['.location-info', 'left', 0],
      ['.location-map-wrap', 'right', 110],
      ['.footer-crest-hero', 'up', 0],
      ['.footer-concierge', 'scale', 100],
      ['.footer-columns', 'up', 150]
    ];

    const targets = [];
    plan.forEach(([sel, dir, delay]) => {
      const el = document.querySelector(sel);
      if (!el) return;
      el.setAttribute('data-reveal', dir);
      if (delay > 0) el.style.setProperty('--reveal-delay', `${delay}ms`);
      targets.push(el);
    });

    document.querySelectorAll('.stat-item').forEach((el, idx) => {
      el.setAttribute('data-reveal', 'up');
      el.style.setProperty('--reveal-delay', `${idx * 95}ms`);
      targets.push(el);
    });

    if (!targets.length) return;
    document.documentElement.classList.add('reveal-ready');

    const vh = window.innerHeight || 800;
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );

    targets.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < vh * 0.96) {
        el.classList.add('is-revealed');
      } else {
        revealObserver.observe(el);
      }
    });
  }

  // Opening Royal Velvet Curtain Intro
  function initSiteIntro() {
    const siteIntro = document.getElementById('siteIntro');
    const introSkipBtn = document.getElementById('introSkipBtn');
    if (!siteIntro) return;

    if (prefersReducedMotion || window.scrollY > 120) {
      siteIntro.hidden = true;
      return;
    }

    document.body.classList.add('is-intro-locked');
    let parted = false;
    let partTimer = null;

    function partCurtains() {
      if (parted) return;
      parted = true;
      clearTimeout(partTimer);
      siteIntro.classList.add('is-parting');
      document.body.classList.remove('is-intro-locked');
      setTimeout(() => {
        siteIntro.hidden = true;
      }, 1080);
    }

    introSkipBtn?.addEventListener('click', partCurtains);
    partTimer = setTimeout(partCurtains, 2250);
    setTimeout(() => {
      if (!siteIntro.hidden) {
        partCurtains();
      }
    }, 3150);
  }

  // Init
  initSiteIntro();
  resizeHeroCanvas();
  heroSeq.preload();
  renderSpaces();
  renderMoodCards();
  initScrollReveals();
  onScrollFrame();
  window.addEventListener('load', () => {
    resizeHeroCanvas();
    onScrollFrame();
  });
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      onScrollFrame();
    });
  }
})();
