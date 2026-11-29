/* script.js — Commit 3: Hero sticker physics · About notepad/polaroid · Skill Matrix
 * Zero frameworks · Zero npm · ES6+ Vanilla JS
 * ─────────────────────────────────────────────────────────────────────────── */

'use strict';

/* ═══════════════════════════════════════════════════════════════════════════
   1. PORTFOLIO DATA CONFIG
   ───────────────────────────────────────────────────────────────────────────
   Central source of truth for all content rendered by JS in later commits.
   Each key maps to a section. Shapes are intentionally flat so the render
   functions (added per-commit) can iterate without deep traversal.
═══════════════════════════════════════════════════════════════════════════ */

const PORTFOLIO_DATA = {

  /* ── Personal / Meta ───────────────────────────────────────────────────── */
  meta: {
    name:         'Ishita Agarwal',
    headline:     'I build backend & AI systems\nthat get out of the way.',
    tagline:      'CSE student · Backend & AI systems engineer',
    location:     'Bangalore, India 🇮🇳',
    availability: 'Open to opportunities',
    pronouns:     'she / her',
    email:        'ishitaagarwal3004@gmail.com',
    github:       'https://github.com/ishitaA0704',
    linkedin:     'https://linkedin.com/in/ishita-agarwal-aa854536a',
    resumeUrl:    '#',
  },

  /* ── Social / Links ────────────────────────────────────────────────────── */
  socials: [
    { label: 'github.com/ishitaA0704',                        href: 'https://github.com/ishitaA0704',                       icon: 'github'   },
    { label: 'linkedin.com/in/ishita-agarwal-aa854536a',      href: 'https://linkedin.com/in/ishita-agarwal-aa854536a',     icon: 'linkedin' },
    { label: 'ishitaagarwal3004@gmail.com',                   href: 'mailto:ishitaagarwal3004@gmail.com',                   icon: 'email'    },
  ],

  /* ── Hero Stickers ─────────────────────────────────────────────────────── */
  heroStickers: [
    { text: 'Python',          color: 'yellow',   top: '12%', left: '6%',   rotate: '-8deg'  },
    { text: 'Multi-Agent AI',  color: 'blue',     top: '8%',  left: '72%',  rotate: '6deg'   },
    { text: 'Backend & APIs',  color: 'mint',     top: '72%', left: '5%',   rotate: '-5deg'  },
    { text: 'RITB CSE \'29',   color: 'coral',    top: '76%', left: '70%',  rotate: '7deg'   },
    { text: 'Flask',           color: 'lavender', top: '22%', left: '82%',  rotate: '-4deg'  },
    { text: 'Open Source',     color: 'yellow',   top: '60%', left: '80%',  rotate: '5deg'   },
    { text: 'Gemini API',      color: 'mint',     top: '15%', left: '18%',  rotate: '3deg'   },
    { text: 'WebSockets',      color: 'blue',     top: '80%', left: '40%',  rotate: '-6deg'  },
  ],

  /* ── About Section ─────────────────────────────────────────────────────── */
  about: {
    sectionLabel: 'what I\'m building right now',
    bio: [
      'I build fault-tolerant Python/Flask backends and multi-agent Gemini workflows. I care about the architecture holding up under real load, the edge cases that crash production at 2am, and the feedback loop that makes systems feel instantaneous.',
      'Currently a Semester III CSE student at Ramaiah Institute of Technology, Bangalore — self-teaching DSA in parallel with coursework, shipping open-source projects, and obsessing over multi-agent AI pipelines.',
    ],
    education: {
      school:   'Ramaiah Institute of Technology',
      degree:   'B.E. in Computer Science Engineering',
      semester: 'Semester III',
      expected: 'Expected Aug 2029',
      location: 'Bangalore, India',
      courses:  [
        'Data Structures (Self-taught, Python)',
        'Digital Circuit Design',
        'Analog Circuit Design',
        'Signals and Systems',
      ],
    },
    /* Terminal code card — DSA progress & currently learning */
    terminal: {
      prompt:  'ishita@ritb:~$ cat focus.json',
      dsa: {
        done: ['Arrays', 'Sorting', 'Searching', 'Hashing'],
        next: ['Trees', 'Graphs', 'DP'],
      },
      learning: [
        'NumPy', 'Pandas', 'Matplotlib', 'SQL',
        'Large Language Models (LLMs)', 'RAG',
        'Machine Learning basics', 'Deployment',
      ],
    },
  },

  /* ── Skill Matrix ───────────────────────────────────────────────────────── */
  skills: {
    languages: ['Python', 'Java', 'C', 'SQL', 'JavaScript', 'HTML/CSS'],
    technologies: [
      'Flask', 'SQLAlchemy', 'Pandas', 'NumPy', 'Matplotlib',
      'Streamlit', 'Git/GitHub', 'VS Code', 'Supabase', 'Render',
    ],
    concepts: [
      'REST APIs', 'WebSockets', 'Multi-threading', 'RAG Pipelines',
      'Prompt Engineering', 'JSON Schema Function Calling',
      'OTP Authentication', 'IPC', 'Database Normalization',
    ],
    aiTools: [
      { label: 'Google Gemini API (2.5 Flash & Pro)', color: 'coral' },
      { label: 'Bhashini STT/TTS API',               color: 'coral' },
      { label: 'Claude',                             color: 'lavender' },
      { label: 'Antigravity',                        color: 'lavender' },
      { label: 'Pydeck',                             color: 'coral' },
      { label: 'Plotly',                             color: 'coral' },
      { label: 'ReportLab',                          color: 'coral' },
      { label: 'Chart.js',                           color: 'coral' },
    ],
  },

  /* ── Featured Works ────────────────────────────────────────────────────── */
  work: {
    sectionLabel: 'Featured Works',
    projects: [
      {
        id:          'wayline',
        title:       'Wayline',
        subtitle:    'Mobile navigation re-imagined',
        description: 'Redesigned the core wayfinding experience for a B2C mobility app. Led end-to-end UX from research to production handoff.',
        tags:        ['UX Research', 'iOS', 'Maps'],
        accentColor: '--coral',
        chipColor:   'coral',
        date:        'Jan 2024',
        imageAlt:    'Wayline app screens showing map interface',
        imagePlaceholder: true,
        caseStudyUrl: '#',
      },
      {
        id:          'tandem',
        title:       'Tandem',
        subtitle:    'Collaborative design tool',
        description: 'Built real-time collaborative whiteboarding features for a design tool. Obsessed over latency, conflict resolution UX, and multiplayer cursors.',
        tags:        ['Product Design', 'Web App', 'Real-time'],
        accentColor: '--yellow',
        chipColor:   'yellow',
        date:        'Aug 2023',
        imageAlt:    'Tandem collaborative whiteboard interface',
        imagePlaceholder: true,
        caseStudyUrl: '#',
      },
      {
        id:          'forge',
        title:       'Forge',
        subtitle:    'Developer onboarding platform',
        description: 'Designed a contextual onboarding system that reduced time-to-first-PR from 4 days to under 6 hours. Data-driven iteration with eng partnership.',
        tags:        ['Systems Design', 'B2B SaaS', 'Onboarding'],
        accentColor: '--mint',
        chipColor:   'mint',
        date:        'Mar 2023',
        imageAlt:    'Forge developer dashboard interface',
        imagePlaceholder: true,
        caseStudyUrl: '#',
      },
    ],
  },

  /* ── Open Source Contributions ─────────────────────────────────────────── */
  openSource: {
    sectionLabel: 'Open Source',
    introText:    'Trusted by',
    contributions: [
      {
        id:          'oss-1',
        repo:        'radix-ui/primitives',
        description: 'Accessibility improvements to Dialog and Tooltip primitives. Merged ~12 PRs.',
        stars:       '14.2k',
        language:    'TypeScript',
        languageColor: '--blue',
        prCount:     12,
        orgLogo:     null,
      },
      {
        id:          'oss-2',
        repo:        'framer/motion',
        description: 'Contributed layout animation fixes and new spring presets.',
        stars:       '23.1k',
        language:    'TypeScript',
        languageColor: '--lavender',
        prCount:     5,
        orgLogo:     null,
      },
      {
        id:          'oss-3',
        repo:        'storybook/storybook',
        description: 'UX audit and redesign proposals for the Docs tab; shipped in v7.4.',
        stars:       '82.9k',
        language:    'JavaScript',
        languageColor: '--yellow',
        prCount:     8,
        orgLogo:     null,
      },
    ],
    /* Logos/wordmarks of orgs that use the OSS work (rendered as trust strip) */
    trustedBy: [
      { name: 'Formula 1', logo: null },
      { name: 'Figma',     logo: null },
      { name: 'Vercel',    logo: null },
      { name: 'Linear',    logo: null },
    ],
  },

  /* ── Leadership & Speaking ─────────────────────────────────────────────── */
  leadership: {
    sectionLabel: 'Leadership',
    introText:    'Let\'s talk',
    smileyAlt:    'Yellow smiley sticker',
    items: [
      {
        id:    'talk-1',
        type:  'talk',
        title: 'Design Systems at Scale',
        event: 'Config 2024, San Francisco',
        date:  'June 2024',
        chip:  { label: 'Keynote', color: 'yellow' },
        description: 'Shared lessons from maintaining a cross-platform design system used by 400+ engineers.',
      },
      {
        id:    'talk-2',
        type:  'workshop',
        title: 'Prototyping with Real Data',
        event: 'UX London, London',
        date:  'May 2024',
        chip:  { label: 'Workshop', color: 'mint' },
        description: 'Half-day hands-on workshop on connecting Figma prototypes to live APIs.',
      },
      {
        id:    'talk-3',
        type:  'mentorship',
        title: 'ADPList Mentor',
        event: 'ADPList · Global',
        date:  'Ongoing',
        chip:  { label: 'Mentorship', color: 'lavender' },
        description: '70+ 1:1 sessions with junior designers across 25 countries.',
      },
    ],
  },

  /* ── Contact Section ───────────────────────────────────────────────────── */
  contact: {
    sectionLabel: 'Contact',
    headline:     'CONTACT',
    subheadline:  'Let\'s make something\nremarkable together.',
    cta: {
      primary:   { label: 'Email me',         href: 'mailto:hello@ishita.design' },
      secondary: { label: 'Download résumé',  href: '#'                          },
    },
    polaroidCaption: 'available for work',
  },

};


/* ═══════════════════════════════════════════════════════════════════════════
   2. APP STATE
   ───────────────────────────────────────────────────────────────────────────
   Minimal reactive state bag. Expanded per commit as features are added.
═══════════════════════════════════════════════════════════════════════════ */

const STATE = {
  mobileMenuOpen:    false,
  activeSection:     'hero',
  reducedMotion:     window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  scrollY:           0,
};


/* ═══════════════════════════════════════════════════════════════════════════
   3. UTILITY HELPERS
═══════════════════════════════════════════════════════════════════════════ */

/**
 * Lightweight querySelector alias.
 * @param {string} selector
 * @param {Element|Document} [root=document]
 * @returns {Element|null}
 */
const $ = (selector, root = document) => root.querySelector(selector);

/**
 * querySelectorAll → NodeList → Array alias.
 * @param {string} selector
 * @param {Element|Document} [root=document]
 * @returns {Element[]}
 */
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

/**
 * Create a DOM element with optional attributes and children.
 * @param {string} tag
 * @param {Object} [attrs={}]
 * @param {...(string|Element)} children
 * @returns {Element}
 */
function createElement(tag, attrs = {}, ...children) {
  const el = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) {
    if (key === 'className') {
      el.className = value;
    } else if (key === 'textContent') {
      el.textContent = value;
    } else if (key === 'innerHTML') {
      el.innerHTML = value;
    } else if (key.startsWith('data-')) {
      el.setAttribute(key, value);
    } else if (key.startsWith('aria-') || key === 'role' || key === 'href' || key === 'src' || key === 'alt' || key === 'type' || key === 'id' || key === 'for' || key === 'name' || key === 'placeholder' || key === 'required' || key === 'target' || key === 'rel') {
      el.setAttribute(key, value);
    } else {
      el[key] = value;
    }
  }
  for (const child of children) {
    if (typeof child === 'string') {
      el.appendChild(document.createTextNode(child));
    } else if (child instanceof Element || child instanceof DocumentFragment) {
      el.appendChild(child);
    }
  }
  return el;
}

/**
 * Debounce a function call.
 * @param {Function} fn
 * @param {number} wait  ms
 * @returns {Function}
 */
function debounce(fn, wait = 100) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), wait);
  };
}

/**
 * Clamp a number between min and max.
 * @param {number} val
 * @param {number} min
 * @param {number} max
 * @returns {number}
 */
const clamp = (val, min, max) => Math.min(Math.max(val, min), max);


/* ═══════════════════════════════════════════════════════════════════════════
   4. NAVIGATION CONTROLLER
═══════════════════════════════════════════════════════════════════════════ */

function initNavigation() {
  const hamburger  = $('#nav-hamburger');
  const mobileMenu = $('#mobile-menu');
  const mobileLinks = $$('.mobile-link');

  if (!hamburger || !mobileMenu) return;

  /** Toggle mobile drawer open/closed */
  function toggleMobileMenu(force) {
    STATE.mobileMenuOpen = typeof force === 'boolean' ? force : !STATE.mobileMenuOpen;

    hamburger.setAttribute('aria-expanded', String(STATE.mobileMenuOpen));
    mobileMenu.setAttribute('aria-hidden',  String(!STATE.mobileMenuOpen));
    mobileMenu.classList.toggle('is-open', STATE.mobileMenuOpen);
  }

  hamburger.addEventListener('click', () => toggleMobileMenu());

  /* Close drawer when a link is clicked */
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => toggleMobileMenu(false));
  });

  /* Close on Escape key */
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && STATE.mobileMenuOpen) toggleMobileMenu(false);
  });

  /* Close drawer on outside click */
  document.addEventListener('click', (e) => {
    if (
      STATE.mobileMenuOpen &&
      !mobileMenu.contains(e.target) &&
      !hamburger.contains(e.target)
    ) {
      toggleMobileMenu(false);
    }
  });
}


/* ═══════════════════════════════════════════════════════════════════════════
   5. OS FOLDER-TAB SCROLL-SPY  (Commit 2 — replaces old initSectionObserver)
   ───────────────────────────────────────────────────────────────────────────
   Uses IntersectionObserver to detect which section is in view, then
   highlights the matching .os-tab folder tab with class 'is-active' and
   aria-current="true". Deactivates all other tabs at the same time.
   The observer root is the .os-window__body div so intersection is relative
   to the scrollable viewport inside the browser chrome.
═══════════════════════════════════════════════════════════════════════════ */

function initOsTabScrollSpy() {
  const sections  = $$('main > section[id]');
  const allTabs   = $$('.os-tab');              /* all folder tabs         */
  const mobileLks = $$('.mobile-link');         /* mobile nav links        */

  if (!sections.length || !allTabs.length) return;

  /**
   * Map sectionId → { tab: Element, mobileLk: Element|undefined }
   * Tabs carry data-section attributes matching section IDs.
   */
  const tabMap = new Map();
  allTabs.forEach(tab => {
    const sectionId = tab.dataset.section;      /* e.g. 'about', 'work'   */
    if (sectionId) tabMap.set(sectionId, tab);
  });

  /** Activate a tab and deactivate all others */
  function activateTab(sectionId) {
    if (STATE.activeSection === sectionId) return; /* no-op if same        */
    STATE.activeSection = sectionId;

    allTabs.forEach(tab => {
      const isActive = tab.dataset.section === sectionId;
      tab.classList.toggle('is-active', isActive);
      tab.setAttribute('aria-current', isActive ? 'true' : 'false');
    });

    /* Sync mobile links too — bold active item */
    mobileLks.forEach(link => {
      const href = link.getAttribute('href'); /* e.g. '#about' */
      link.style.fontWeight = href === `#${sectionId}` ? '800' : '';
    });
  }

  /* Hero section is special — no tab, so deactivate all */
  function deactivateAllTabs() {
    STATE.activeSection = 'hero';
    allTabs.forEach(tab => {
      tab.classList.remove('is-active');
      tab.setAttribute('aria-current', 'false');
    });
    mobileLks.forEach(link => { link.style.fontWeight = ''; });
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id; /* section id */
        if (id === 'hero') {
          deactivateAllTabs();
        } else {
          activateTab(id);
        }
      });
    },
    {
      /* Fire when the top 15–45% of the section enters the viewport */
      rootMargin: '-10% 0px -55% 0px',
      threshold:  0,
    }
  );

  sections.forEach(section => observer.observe(section));
}


/* ═══════════════════════════════════════════════════════════════════════════
   6. FOOTER — DYNAMIC YEAR
═══════════════════════════════════════════════════════════════════════════ */

function initFooter() {
  const yearEl = $('#footer-year');
  if (yearEl) {
    yearEl.textContent = `© ${new Date().getFullYear()}`;
  }
}


/* ═══════════════════════════════════════════════════════════════════════════
   8. HERO STICKER SPRING PHYSICS  (Commit 3)
   ───────────────────────────────────────────────────────────────────────────
   Tracks mouse position relative to each sticker's centre and applies a
   spring-attracted transform so stickers subtly lean toward the cursor.
   Uses CSS cubic-bezier(0.34, 1.56, 0.64, 1) spring for bounce-back.
═══════════════════════════════════════════════════════════════════════════ */

function initHeroStickerPhysics() {
  const section  = $('.section--hero');
  const stickers = $$('.hero-sticker');
  if (!section || !stickers.length || STATE.reducedMotion) return;

  /* Max displacement in px — stickers don't wander too far */
  const MAX_SHIFT = 14;
  /* Spring ease applied via inline style transition */
  const SPRING = `cubic-bezier(0.34, 1.56, 0.64, 1)`;

  /**
   * Map sticker base position (centre of element) so we can compute
   * vector from cursor to each sticker.
   */
  function getStickerCenter(el) {
    const r = el.getBoundingClientRect();
    return { x: r.left + r.width  / 2,
             y: r.top  + r.height / 2 };
  }

  /* Throttled mousemove handler */
  let rafId = null;

  function onMouseMove(e) {
    if (rafId) return; /* skip if previous frame still pending */
    rafId = requestAnimationFrame(() => {
      rafId = null;
      stickers.forEach(sticker => {
        const center = getStickerCenter(sticker);
        /* Vector from sticker-centre to cursor */
        const dx = e.clientX - center.x;
        const dy = e.clientY - center.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        /* Attraction falls off with distance — closest stickers move most */
        const influence = Math.max(0, 1 - dist / 420);
        const shiftX = clamp(dx * influence * 0.18, -MAX_SHIFT, MAX_SHIFT);
        const shiftY = clamp(dy * influence * 0.18, -MAX_SHIFT, MAX_SHIFT);

        /* Keep original CSS rotation, only add translate */
        const baseRotate = sticker.style.rotate || '0deg';
        sticker.style.transition = `transform 350ms ${SPRING}`;
        sticker.style.transform  = `translate(${shiftX}px, ${shiftY}px)`;
      });
    });
  }

  /* Spring-snap stickers back to origin on mouse leave */
  function onMouseLeave() {
    stickers.forEach(sticker => {
      sticker.style.transition = `transform 600ms ${SPRING}`;
      sticker.style.transform  = 'translate(0px, 0px)';
    });
  }

  /* Individual sticker hover — pop-up spring */
  stickers.forEach(sticker => {
    sticker.addEventListener('mouseenter', () => {
      sticker.style.transition = `transform 220ms ${SPRING}, box-shadow 120ms ease`;
      sticker.style.transform  = `translate(0px, -6px) scale(1.08)`;
    });
    sticker.addEventListener('mouseleave', () => {
      sticker.style.transition = `transform 400ms ${SPRING}`;
      sticker.style.transform  = 'translate(0px, 0px) scale(1)';
    });
  });

  section.addEventListener('mousemove',  onMouseMove,  { passive: true });
  section.addEventListener('mouseleave', onMouseLeave, { passive: true });
}


/* ═══════════════════════════════════════════════════════════════════════════
   7. OS TITLEBAR SCROLL SHADOW  (Commit 2)
   ───────────────────────────────────────────────────────────────────────────
   Applies a frosted-glass backdrop to the OS titlebar once the user
   scrolls. Targets .os-titlebar (not the old .site-header).
═══════════════════════════════════════════════════════════════════════════ */

function initNavScrollShadow() {
  const titlebar = $('.os-titlebar');
  if (!titlebar) return;

  const handleScroll = debounce(() => {
    STATE.scrollY = window.scrollY;
    titlebar.classList.toggle('os-titlebar--scrolled', STATE.scrollY > 10);
  }, 20);

  window.addEventListener('scroll', handleScroll, { passive: true });
}


/* ═══════════════════════════════════════════════════════════════════════════
   8. SECTION RENDER FUNCTIONS
   ───────────────────────────────────────────────────────────────────────────
   Commit 3: renderHero + renderAbout fully implemented.
   Commits 4–5: work, oss, leadership, contact stubs replaced next.
═══════════════════════════════════════════════════════════════════════════ */

/**
 * Render hero section — Commit 3 full implementation.
 * Nameplate · Floating stickers · Headline · Subtext · CTAs · Links
 */
function renderHero() {
  const container = $('.hero__inner');
  if (!container) return;

  const { meta, socials, heroStickers } = PORTFOLIO_DATA;

  /* Build sticker HTML */
  const stickersHTML = heroStickers.map((s, i) => `
    <span
      class="hero-sticker hero-sticker--${s.color}"
      data-sticker="${i}"
      style="top:${s.top}; left:${s.left}; rotate:${s.rotate};"
      aria-hidden="true"
    >${s.text}</span>
  `).join('');

  /* Social links row */
  const linksHTML = socials.map(s => `
    <a href="${s.href}" class="hero-link"
       ${s.href.startsWith('http') ? 'target="_blank" rel="noopener noreferrer"' : ''}>
      ${s.label}
    </a>
  `).join('');

  container.innerHTML = `
    <!-- Floating sticker cloud -->
    <div class="hero-stickers" aria-hidden="true">
      ${stickersHTML}
    </div>

    <!-- Central content -->
    <div class="hero-content">

      <!-- White nameplate box -->
      <div class="hero-nameplate" id="hero-nameplate">
        <h1 class="hero-nameplate__name">${meta.name.toUpperCase()}</h1>
      </div>

      <!-- Headline -->
      <p class="hero-headline">
        I build <mark>backend &amp; AI</mark> systems<br>that get out of the way.
      </p>

      <!-- Subtext -->
      <p class="hero-subtext">
        Computer Science Engineering student at Ramaiah Institute of Technology,
        Bangalore (Expected Aug 2029). Focused on multi-agent pipelines,
        real-time WebSocket architectures, and open-source software.
      </p>

      <!-- CTA row -->
      <div class="hero-cta-row">
        <a href="#work" class="btn btn--dark" id="hero-cta-work">
          Explore Selected Work ↓
        </a>
      </div>

      <!-- Social links -->
      <div class="hero-links">
        ${linksHTML}
      </div>

    </div><!-- /.hero-content -->
  `;

  /* Boot sticker mouse-tilt physics after DOM is ready */
  requestAnimationFrame(initHeroStickerPhysics);
}

/**
 * Render About section — Commit 3 full implementation.
 * Left: Lined notepad card (bio + education)
 * Right: Dark terminal polaroid (DSA progress + currently learning)
 * Bottom: Colour-coded Skill Matrix
 */
function renderAbout() {
  const container = $('.about__inner');
  if (!container) return;

  const { about, skills } = PORTFOLIO_DATA;
  const edu = about.education;
  const term = about.terminal;

  /* ── Build spiral holes (decorative) ── */
  const holes = Array.from({ length: 8 }, () =>
    `<span class="notepad-hole"></span>`
  ).join('');

  /* ── Build course chips ── */
  const courseChips = edu.courses.map(c =>
    `<span class="skill-pill" style="background:rgba(165,216,255,0.22);">${c}</span>`
  ).join('');

  /* ── Build terminal DSA section ── */
  const doneArr  = term.dsa.done.map(d => `<span class="t-str">"${d}"</span>`).join(`<span class="t-punc">, </span>`);
  const nextArr  = term.dsa.next.map(n => `<span class="t-str">"${n}"</span>`).join(`<span class="t-punc">, </span>`);
  const learnArr = term.learning.map(l => `<span class="t-str">"${l}"</span>`).join(`<span class="t-punc">, </span>`);

  /* ── Build skill matrix columns ── */
  const langPills    = skills.languages.map(s =>
    `<span class="skill-pill">${s}</span>`).join('');
  const techPills    = skills.technologies.map(s =>
    `<span class="skill-pill">${s}</span>`).join('');
  const conceptPills = skills.concepts.map(s =>
    `<span class="skill-pill">${s}</span>`).join('');
  const aiPills      = skills.aiTools.map(s =>
    `<span class="skill-pill ${s.color === 'lavender' ? 'skill-pill--lavender' : ''}">${s.label}</span>`
  ).join('');

  container.innerHTML = `
    <!-- Section eyebrow -->
    <div class="about-eyebrow">
      <span class="about-eyebrow__num">01</span>
      <span class="about-eyebrow__slash">//</span>
      <span>ABOUT</span>
    </div>

    <!-- Split layout -->
    <div class="about-split">

      <!-- ── LEFT: Lined notepad card ── -->
      <div class="notepad-card">
        <!-- Spiral holes -->
        <div class="notepad-holes" aria-hidden="true">${holes}</div>

        <!-- Handwritten header with inline SVG arrow -->
        <div class="notepad-header">
          what I'm building right now
          <!-- Hand-drawn arrow SVG -->
          <svg class="notepad-arrow" viewBox="0 0 36 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="M2 12 C8 6, 20 6, 30 12" stroke="#141414" stroke-width="1.8"
              stroke-linecap="round" fill="none"
              style="stroke-dasharray:32; stroke-dashoffset:0"/>
            <path d="M25 7 L30 12 L25 17" stroke="#141414" stroke-width="1.8"
              stroke-linecap="round" stroke-linejoin="round" fill="none"/>
          </svg>
        </div>

        <!-- Bio paragraphs -->
        <div class="notepad-body">
          ${about.bio.map(p => `<p>${p}</p>`).join('')}
        </div>

        <!-- Education card -->
        <div class="edu-card">
          <div class="edu-card__school">${edu.school}</div>
          <div class="edu-card__degree">${edu.degree}</div>
          <div class="edu-card__meta">
            <span class="edu-card__meta-item">📅 ${edu.expected}</span>
            <span class="edu-card__meta-item">🏛 ${edu.semester}</span>
            <span class="edu-card__meta-item">📍 ${edu.location}</span>
          </div>
          <div class="edu-card__coursework">
            <div class="edu-card__coursework-label">Relevant Coursework</div>
            <div class="edu-card__courses">${courseChips}</div>
          </div>
        </div>
      </div><!-- /.notepad-card -->

      <!-- ── RIGHT: Dark terminal polaroid ── -->
      <div class="polaroid-card">
        <!-- Terminal title bar -->
        <div class="terminal-bar">
          <div class="terminal-bar__dots">
            <span class="terminal-bar__dot terminal-bar__dot--red"></span>
            <span class="terminal-bar__dot terminal-bar__dot--amber"></span>
            <span class="terminal-bar__dot terminal-bar__dot--green"></span>
          </div>
          <span class="terminal-bar__title">${term.prompt}</span>
        </div>

        <!-- Terminal body -->
        <div class="terminal-body" id="about-terminal">
          <span class="terminal-prompt"><span>ishita@ritb</span>:~$ cat focus.json</span>

<span class="t-punc">{</span>
  <span class="t-key">"dsa_progress"</span><span class="t-punc">: {</span>
    <span class="t-key">"done"</span><span class="t-punc">: [</span>${doneArr}<span class="t-punc">],</span>
    <span class="t-next">"next"</span><span class="t-punc">: [</span>${nextArr}<span class="t-punc">]</span>
  <span class="t-punc">},</span>
  <span class="t-key">"currently_learning"</span><span class="t-punc">: [</span>
    ${learnArr}
  <span class="t-punc">]</span>
<span class="t-punc">}</span>

          <span class="terminal-prompt"><span>ishita@ritb</span>:~$ <span class="terminal-cursor"></span></span>
        </div><!-- /.terminal-body -->

        <!-- Polaroid caption -->
        <div class="polaroid-caption">currently learning ✦</div>
      </div><!-- /.polaroid-card -->

    </div><!-- /.about-split -->

    <!-- ══ SKILL MATRIX ══════════════════════════════════════════ -->
    <div class="skill-matrix">
      <p class="skill-matrix__eyebrow">Technical Skills &amp; Stack</p>
      <div class="skill-matrix__grid">

        <!-- Languages -->
        <div class="skill-col skill-col--lang">
          <span class="skill-col__label">Languages</span>
          <div class="skill-col__tags">${langPills}</div>
        </div>

        <!-- Technologies -->
        <div class="skill-col skill-col--tech">
          <span class="skill-col__label">Technologies</span>
          <div class="skill-col__tags">${techPills}</div>
        </div>

        <!-- Concepts -->
        <div class="skill-col skill-col--concept">
          <span class="skill-col__label">Concepts</span>
          <div class="skill-col__tags">${conceptPills}</div>
        </div>

        <!-- AI & Tools -->
        <div class="skill-col skill-col--ai">
          <span class="skill-col__label">AI &amp; Tools</span>
          <div class="skill-col__tags">${aiPills}</div>
        </div>

      </div><!-- /.skill-matrix__grid -->
    </div><!-- /.skill-matrix -->
  `;
}

/**
 * Render work section stub.
 * Full implementation: Commit 3.
 */
function renderWork() {
  const container = $('.work__inner');
  if (!container) return;

  container.innerHTML = `
    <p class="eyebrow chip chip--yellow">${PORTFOLIO_DATA.work.sectionLabel}</p>
    <h2 class="heading-section" style="margin-top: 1rem; margin-bottom: 2rem;">FEATURED WORKS</h2>
    <div style="display: grid; gap: 1.5rem;">
      ${PORTFOLIO_DATA.work.projects.map(p => `
        <article class="card" style="padding: 2rem;">
          <div style="display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 1rem;">
            <div>
              <h3 class="heading-section" style="font-size: var(--step-3);">${p.title}</h3>
              <p class="text-mono" style="margin-top: 0.25rem; opacity: 0.6;">${p.subtitle}</p>
            </div>
            <span class="chip chip--${p.chipColor}">${p.date}</span>
          </div>
          <p style="margin-top: 1rem; max-width: 60ch;">${p.description}</p>
          <div style="display: flex; gap: 0.5rem; flex-wrap: wrap; margin-top: 1rem;">
            ${p.tags.map(t => `<span class="chip chip--dark">${t}</span>`).join('')}
          </div>
          <a href="${p.caseStudyUrl}" class="btn btn--primary" style="margin-top: 1.5rem;">Case Study →</a>
        </article>
      `).join('')}
    </div>
  `;
}

/**
 * Render open source section stub.
 * Full implementation: Commit 4.
 */
function renderOpenSource() {
  const container = $('.oss__inner');
  if (!container) return;

  container.innerHTML = `
    <p class="eyebrow chip chip--mint">${PORTFOLIO_DATA.openSource.sectionLabel}</p>
    <h2 class="heading-section" style="margin-top: 1rem; margin-bottom: 2rem;">OPEN SOURCE</h2>
    <div style="display: grid; gap: 1.5rem;">
      ${PORTFOLIO_DATA.openSource.contributions.map(c => `
        <article class="card" style="padding: 1.5rem;">
          <code class="text-mono" style="font-size: var(--step-1); font-weight: 600;">${c.repo}</code>
          <p style="margin-top: 0.75rem;">${c.description}</p>
          <div style="display: flex; gap: 0.75rem; margin-top: 1rem; flex-wrap: wrap; align-items: center;">
            <span class="chip chip--dark">★ ${c.stars}</span>
            <span class="chip" style="background: var(${c.languageColor});">${c.language}</span>
            <span class="chip chip--mint">${c.prCount} PRs merged</span>
          </div>
        </article>
      `).join('')}
    </div>
  `;
}

/**
 * Render leadership section stub.
 * Full implementation: Commit 4.
 */
function renderLeadership() {
  const container = $('.leadership__inner');
  if (!container) return;

  container.innerHTML = `
    <p class="eyebrow chip chip--lavender">${PORTFOLIO_DATA.leadership.sectionLabel}</p>
    <h2 class="heading-section" style="margin-top: 1rem; margin-bottom: 2rem;">LEADERSHIP</h2>
    <div style="display: grid; gap: 1.5rem;">
      ${PORTFOLIO_DATA.leadership.items.map(item => `
        <article class="card" style="padding: 1.5rem;">
          <div style="display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 1rem;">
            <h3 style="font-weight: 700; font-size: var(--step-1);">${item.title}</h3>
            <span class="chip chip--${item.chip.color}">${item.chip.label}</span>
          </div>
          <p class="text-mono" style="margin-top: 0.25rem; opacity: 0.6;">${item.event} · ${item.date}</p>
          <p style="margin-top: 0.75rem;">${item.description}</p>
        </article>
      `).join('')}
    </div>
  `;
}

/**
 * Render contact section stub.
 * Full implementation: Commit 5.
 */
function renderContact() {
  const container = $('.contact__inner');
  if (!container) return;

  container.innerHTML = `
    <div style="text-align: center; padding-block: var(--space-2xl);">
      <p class="eyebrow chip chip--coral" style="margin-bottom: 1.5rem;">${PORTFOLIO_DATA.contact.sectionLabel}</p>
      <h2 class="heading-display">${PORTFOLIO_DATA.contact.headline}</h2>
      <p class="text-hand" style="margin-top: 1rem; margin-inline: auto;">
        ${PORTFOLIO_DATA.contact.subheadline.replace(/\n/g, '<br>')}
      </p>
      <div style="display: flex; gap: 1rem; justify-content: center; margin-top: 2rem; flex-wrap: wrap;">
        <a href="${PORTFOLIO_DATA.contact.cta.primary.href}"  class="btn btn--primary">${PORTFOLIO_DATA.contact.cta.primary.label}</a>
        <a href="${PORTFOLIO_DATA.contact.cta.secondary.href}" class="btn btn--ghost">${PORTFOLIO_DATA.contact.cta.secondary.label}</a>
      </div>
    </div>
  `;
}


/* ═══════════════════════════════════════════════════════════════════════════
   9. MAIN INIT — DOMContentLoaded
   ───────────────────────────────────────────────────────────────────────────
   Everything wired together here. Called once when the DOM is ready.
═══════════════════════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── Render all section content (stubs, progressively replaced per commit) ── */
  renderHero();
  renderAbout();
  renderWork();
  renderOpenSource();
  renderLeadership();
  renderContact();

  /* ── Bootstrap UI controllers ── */
  initNavigation();           /* hamburger + mobile drawer                */
  initOsTabScrollSpy();       /* Commit 2: folder tab IntersectionObserver */
  initNavScrollShadow();      /* Commit 2: frosted titlebar on scroll      */
  initFooter();               /* dynamic year                             */

  /* ── Log success ── */
  console.info(
    '%c✦ Portfolio loaded — Commit 3: Hero · About · Skill Matrix.',
    'font-family: monospace; font-size: 13px; color: #F6D55C; background: #141414; padding: 6px 12px; border-radius: 4px;'
  );

});


/* ═══════════════════════════════════════════════════════════════════════════
   10. MODULE EXPORTS (future-proofing — no bundler, but keeps code tidy)
   ─────────────────────────────────────────────────────────────────────────
   These will be used by later commit scripts if we ever extract modules.
   For now they're just reference guards.
═══════════════════════════════════════════════════════════════════════════ */

// Intentionally not using ES modules (type="module") to keep zero build-step
// requirement and maintain maximum browser compatibility without a bundler.
// PORTFOLIO_DATA and helpers are global — that's intentional for this project.
