/* script.js — Commit 2: OS browser frame + scroll-spy folder tabs + typography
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
    name:         'Ishita',
    headline:     'I design software that\ngets out of your way.',
    tagline:      'Product designer & creative technologist',
    location:     'Mumbai, India 🇮🇳',
    availability: 'Open to opportunities',
    pronouns:     'she / her',
    email:        'hello@ishita.design',
    resumeUrl:    '#',
  },

  /* ── Social / Links ────────────────────────────────────────────────────── */
  socials: [
    { label: 'GitHub',   href: 'https://github.com/',    icon: 'github'   },
    { label: 'Dribbble', href: 'https://dribbble.com/',  icon: 'dribbble' },
    { label: 'LinkedIn', href: 'https://linkedin.com/',  icon: 'linkedin' },
    { label: 'Twitter',  href: 'https://twitter.com/',   icon: 'twitter'  },
  ],

  /* ── About Section ─────────────────────────────────────────────────────── */
  about: {
    sectionLabel: 'What\'s up',
    bio: [
      'I\'m a product designer who gets a little too excited about making complicated things feel simple.',
      'I care about the small details, the edge cases, emergent insights, and staying calm that someone\'s day wasn\'t ruined.',
    ],
    role:         'Interaction Design',
    skills: [
      { label: 'Figma',         color: 'blue'     },
      { label: 'Prototyping',   color: 'yellow'   },
      { label: 'React',         color: 'mint'     },
      { label: 'TypeScript',    color: 'lavender' },
      { label: 'CSS / Animation', color: 'coral' },
      { label: 'User Research', color: 'blue'     },
      { label: 'Design Systems',color: 'yellow'   },
    ],
    /* Stats / metrics displayed in the about section */
    stats: [
      { value: '47%',  label: 'avg. task-completion lift' },
      { value: '-55%', label: 'support ticket reduction'  },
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
   8. SECTION RENDER STUBS
   ───────────────────────────────────────────────────────────────────────────
   Placeholder render functions — each will be fully fleshed out in
   Commits 2–5. For Commit 1 we just insert a minimal content stub so
   the page isn't blank and anchor links work.
═══════════════════════════════════════════════════════════════════════════ */

/**
 * Render hero section stub.
 * Full implementation: Commit 2.
 */
function renderHero() {
  const container = $('.hero__inner');
  if (!container) return;

  /* Minimal content so section is taller than viewport for scrolling */
  container.innerHTML = `
    <div class="hero-stub">
      <p class="eyebrow chip chip--yellow" style="margin-bottom: 1rem;">
        ${PORTFOLIO_DATA.meta.location} · ${PORTFOLIO_DATA.meta.availability}
      </p>
      <h1 class="heading-display hero-stub__name">${PORTFOLIO_DATA.meta.name.toUpperCase()}</h1>
      <p class="text-hand hero-stub__tagline" style="margin-top: 1.5rem; max-width: 42ch;">
        ${PORTFOLIO_DATA.meta.headline.replace(/\n/g, '<br>')}
      </p>
      <div style="display:flex; gap: 1rem; margin-top: 2rem; flex-wrap: wrap;">
        <a href="#work"    class="btn btn--primary">View Work</a>
        <a href="#contact" class="btn btn--ghost">Get in touch</a>
      </div>
    </div>
  `;
}

/**
 * Render about section stub.
 * Full implementation: Commit 2.
 */
function renderAbout() {
  const container = $('.about__inner');
  if (!container) return;

  container.innerHTML = `
    <div class="about-stub">
      <p class="eyebrow chip chip--blue">${PORTFOLIO_DATA.about.sectionLabel}</p>
      <h2 class="heading-section" style="margin-top: 1rem; margin-bottom: 1.5rem;">ABOUT</h2>
      ${PORTFOLIO_DATA.about.bio.map(p => `<p style="margin-bottom: 1rem; max-width: 55ch;">${p}</p>`).join('')}
      <div style="display: flex; flex-wrap: wrap; gap: 0.5rem; margin-top: 1.5rem;">
        ${PORTFOLIO_DATA.about.skills.map(s => `<span class="chip chip--${s.color}">${s.label}</span>`).join('')}
      </div>
    </div>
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
    '%c✦ Portfolio loaded — Commit 2: OS browser frame + scroll-spy tabs.',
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
