(() => {
  'use strict';

  const root = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const menuToggle = document.getElementById('menuToggle');
  const siteNav = document.getElementById('siteNav');
  const header = document.querySelector('.site-header');
  const progressBar = document.getElementById('scrollProgress');
  const toast = document.getElementById('toast');

  const THEME_KEY = 'mohamad-portfolio-theme-v2';
  let toastTimer = null;
  let lastFocusedElement = null;

  /* ------------------------------------------------------------------------
     Project & document data (mirrors visible page copy — zero invented claims)
     ------------------------------------------------------------------------ */
  const PROJECTS = {
    waf: {
      kicker: 'Security Engineering · Personal Project',
      title: 'WAF & DDoS Protection System',
      summary: 'A reverse-proxy Web Application Firewall exploring layered rate limiting, per-IP connection controls, and behavioral bot detection, paired with traffic simulation and Prometheus/Grafana observability.',
      role: 'Implemented performance tests using the included traffic generator.',
      highlights: [
        'Layered rate limiting and per-IP connection control architecture behind a reverse proxy.',
        'Redis-backed state store for tracking request rates and connection windows.',
        'Metrics exported to Prometheus and visualized in Grafana dashboards.',
        'Performance testing executed with the repository traffic generator.'
      ],
      stack: ['NestJS', 'Redis', 'Next.js', 'Prometheus', 'Grafana', 'Docker'],
      links: [
        { label: 'View repository', href: 'https://github.com/mohammad-alshiekh/WFA_DDOS', primary: true },
        { label: 'Live demo', href: 'https://wfaddos.vercel.app', primary: false }
      ]
    },
    cmcs: {
      kicker: 'Web Platform · Public Repository',
      title: 'Complaint Management System',
      summary: 'A Next.js web platform designed for tracking citizen complaints across multiple agencies, including role-based access control, status lifecycle management, search/filtering, file attachments, and analytics dashboards.',
      role: 'Frontend platform integrated with a RESTful backend.',
      highlights: [
        'Role-based workflows separating citizen submission, triage, and agency assignment.',
        'Lifecycle status tracking with filtering and attachment support.',
        'Operational summary charts built with Recharts.'
      ],
      stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'REST API', 'Recharts'],
      links: [
        { label: 'View repository', href: 'https://github.com/mohammad-alshiekh/complaints_management', primary: true }
      ]
    },
    gym: {
      kicker: 'AI & Data · Development Project',
      title: 'Gym Pro',
      summary: 'An AI-assisted fitness and nutrition project combining structured user inputs, deterministic nutrition calculations, exercise retrieval via ChromaDB, and model-backed recommendations.',
      role: 'Separate dashboard, backend, and model integrations across deployments; the linked dashboard represents one component of the system.',
      highlights: [
        'Structured user profile inputs feeding nutrition calculation logic.',
        'Vector retrieval for exercise information backed by ChromaDB.',
        'Model demo hosted separately on Hugging Face Spaces with Gradio.'
      ],
      stack: ['Python', 'Gradio', 'FastAPI concepts', 'ChromaDB', 'REST APIs'],
      links: [
        { label: 'Open dashboard', href: 'https://gym-pro-web-inky.vercel.app/admin/dashboard', primary: true },
        { label: 'Hugging Face Space', href: 'https://huggingface.co/spaces/mohamad-alshiekh/weekly_woorkout', primary: false }
      ]
    },
    toys101: {
      kicker: 'Mobile Engineering · Published App',
      title: '101 Toys',
      summary: 'A bilingual e-commerce shopping application featuring age-based product discovery, an interactive gift finder, gift registries, address management, and checkout workflows.',
      role: 'Developed assigned Flutter modules and integrated REST API functionality.',
      highlights: [
        'Built Flutter UI modules supporting bilingual discovery and shopping flows.',
        'Integrated REST API endpoints for product and workflow data.',
        'Published on Google Play.'
      ],
      stack: ['Flutter', 'Dart', 'REST APIs', 'Mobile UX'],
      links: [
        { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.techgrowth.toys101', primary: true }
      ]
    },
    sakba: {
      kicker: 'B-wire · Production App',
      title: 'Sakba — Digital Tailoring',
      summary: 'A digital tailoring platform modernizing traditional Kuwaiti dishdasha craftsmanship, connecting customers with tailors for fabric selection, custom measurements, gifting, and order tracking.',
      role: 'Developed mobile workflows for fabric selection, garment customization, and online order management as part of my Flutter Developer role at B-wire.',
      highlights: [
        'Fabric selection and garment customization workflows built in Flutter.',
        'Order management and REST API integration using Clean Architecture practices.',
        'Shipped production app available on Google Play.'
      ],
      stack: ['Flutter', 'Dart', 'REST APIs', 'Clean Architecture'],
      links: [
        { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.sakba', primary: true }
      ]
    },
    cryomain: {
      kicker: 'B-wire · Enterprise App',
      title: 'Cryomain Chat',
      summary: 'An internal communication platform built for teams in the air-separation and cryogenic industries, supporting real-time messaging, document sharing, user management, and cross-department collaboration.',
      role: 'Built Flutter application features for enterprise messaging, secure file sharing, user management, and interdepartmental collaboration at B-wire.',
      highlights: [
        'Enterprise messaging and document-sharing modules built with Flutter.',
        'User management and cross-department communication workflows.',
        'Available on the Apple App Store and APKPure.'
      ],
      stack: ['Flutter', 'Dart', 'REST APIs', 'Messaging'],
      links: [
        { label: 'App Store', href: 'https://apps.apple.com/us/app/cryomain/id6464375035', primary: true },
        { label: 'APKPure', href: 'https://apkpure.com/cryomain/com.line.cryomain', primary: false }
      ]
    },
    weather: {
      kicker: 'Mobile Engineering · Personal Project',
      title: 'Weather Forecast App',
      summary: 'A premium weather forecast app inspired by the iPhone Weather interface, built with Flutter and Clean Architecture. It provides current conditions, hourly and 7-day forecasts, city search, geolocation, and detailed metrics such as humidity, wind speed, UV index, visibility, pressure, and sunrise/sunset.',
      role: 'Personal project implemented with Flutter, BLoC, GetIt, Dio, Hive, and the Open-Meteo API, following a three-layer Clean Architecture structure.',
      highlights: [
        'Current conditions plus 24-hour and 7-day forecasts with weather icons.',
        'City search and automatic geolocation for worldwide locations.',
        'Detailed weather metrics, pull-to-refresh, offline caching, and dark/light themes.',
        'Weather-themed backgrounds, glassmorphism, animations, and responsive layouts.'
      ],
      stack: ['Flutter', 'Dart', 'BLoC', 'GetIt', 'Dio', 'Hive', 'Open-Meteo'],
      links: [
        { label: 'View repository', href: 'https://github.com/mohammad-alshiekh/weather_forecast_app', primary: true }
      ]
    },
    'secure-vault': {
      kicker: 'Mobile Engineering · Personal Project',
      title: 'Secure Vault',
      summary: 'A premium, cross-platform password manager built with Flutter and Clean Architecture, focused on security, privacy, and an enterprise-grade UI/UX. It stores credentials offline with AES-256 encryption, supports biometric unlock, and includes a password generator, strength checker, categories and tags, secure notes, auto-lock, and encrypted backup and restore.',
      role: 'Personal project implementing a secure vault with Flutter, BLoC/Cubit, GetIt, encrypted Hive boxes, Flutter Secure Storage, and AES-256-GCM encryption.',
      highlights: [
        'AES-256-GCM encryption for credentials, usernames, URLs, and secure notes.',
        'Offline-first storage with encrypted Hive boxes and keys protected in Flutter Secure Storage.',
        'Biometric authentication with master-password fallback and automatic locking.',
        'Password generator, real-time strength checker, categories/tags, and encrypted backup/restore.'
      ],
      stack: ['Flutter', 'Dart', 'BLoC/Cubit', 'GetIt', 'Hive', 'Flutter Secure Storage', 'AES-256'],
      links: [
        { label: 'View repository', href: 'https://github.com/mohammad-alshiekh/secure_vault', primary: true }
      ]
    }
  };

  const DOC_ORDER = ['thm', 'hcia', 'layer-exp', 'layer-rec', 'layer-app'];
  const DOCUMENTS = {
    thm: {
      type: 'Learning Path · Completed',
      title: 'TryHackMe — Pre Security',
      src: 'assets/certificates/tryhackme-pre-security-original.png',
      alt: 'Original TryHackMe Pre Security Learning Path completion certificate',
      openUrl: 'https://tryhackme-certificates.s3-eu-west-1.amazonaws.com/THM-DMJFVKL4IC.pdf',
      openLabel: 'Open official PDF ↗',
      caption: 'Completed 3 December 2026 · 19h 10m. Original certificate shown unmodified.'
    },
    hcia: {
      type: 'Training · Attendance Record',
      title: 'HCIA Training — Syrian Computer Society',
      src: 'assets/downloads/hcia-scs-attendance.webp',
      alt: 'Original Huawei Certified ICT Associate training attendance record',
      openUrl: 'assets/downloads/hcia-scs-attendance.webp',
      openLabel: 'Open original image ↗',
      caption: '19 June – 3 August 2025 · 51 hours. Attendance record, not a professional certification.'
    },
    'layer-exp': {
      type: 'Employment Document',
      title: 'Layer Technologies — Experience Certificate',
      src: 'assets/downloads/layer-experience-en.webp',
      alt: 'Original Layer Technologies experience certificate',
      openUrl: 'assets/downloads/layer-experience-en.webp',
      openLabel: 'Open original image ↗',
      caption: 'Flutter Mobile Application Developer · 2025.'
    },
    'layer-rec': {
      type: 'Reference Letter',
      title: 'Layer Technologies — Recommendation',
      src: 'assets/downloads/layer-recommendation.webp',
      alt: 'Original Layer Technologies recommendation letter',
      openUrl: 'assets/downloads/layer-recommendation.webp',
      openLabel: 'Open original image ↗',
      caption: 'Professional reference letter issued by Layer Technologies.'
    },
    'layer-app': {
      type: 'Recognition',
      title: 'Layer Technologies — Appreciation Certificate',
      src: 'assets/downloads/layer-appreciation.webp',
      alt: 'Original Layer Technologies certificate of appreciation in Arabic',
      openUrl: 'assets/downloads/layer-appreciation.webp',
      openLabel: 'Open original image ↗',
      caption: 'Certificate of appreciation · Arabic original document.'
    }
  };

  /* ------------------------------------------------------------------------
     Theme
     ------------------------------------------------------------------------ */
  function applyTheme(theme) {
    const nextTheme = theme === 'light' ? 'light' : 'dark';
    root.setAttribute('data-theme', nextTheme);

    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', nextTheme === 'light' ? '#ffffff' : '#0b1120');

    if (themeToggle) {
      const target = nextTheme === 'dark' ? 'light' : 'dark';
      themeToggle.setAttribute('aria-label', `Switch to ${target} theme`);
      themeToggle.setAttribute('title', `Switch to ${target} theme`);
    }
  }

  function initTheme() {
    let saved = null;
    try {
      saved = localStorage.getItem(THEME_KEY);
    } catch {
      // Storage may be unavailable.
    }
    applyTheme(saved || 'light');

    themeToggle?.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      applyTheme(next);
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch {
        // Ignore storage write failure.
      }
    });
  }

  /* ------------------------------------------------------------------------
     Navigation
     ------------------------------------------------------------------------ */
  function closeMenu() {
    if (!menuToggle || !siteNav) return;
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation menu');
    siteNav.classList.remove('is-open');
  }

  function initNavigation() {
    if (!menuToggle || !siteNav) return;

    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!isOpen));
      menuToggle.setAttribute('aria-label', isOpen ? 'Open navigation menu' : 'Close navigation menu');
      siteNav.classList.toggle('is-open', !isOpen);
    });

    siteNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('click', (event) => {
      if (!siteNav.classList.contains('is-open')) return;
      if (!siteNav.contains(event.target) && !menuToggle.contains(event.target)) closeMenu();
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 760) closeMenu();
    }, { passive: true });
  }

  /* ------------------------------------------------------------------------
     Scroll progress & active section highlighting
     ------------------------------------------------------------------------ */
  function updateScrollUI() {
    const scrollTop = window.scrollY || root.scrollTop;
    const maxScroll = Math.max(1, root.scrollHeight - window.innerHeight);
    const ratio = Math.min(1, Math.max(0, scrollTop / maxScroll));

    header?.classList.toggle('is-scrolled', scrollTop > 8);
    if (progressBar) progressBar.style.transform = `scaleX(${ratio})`;
  }

  function initScrollEffects() {
    let ticking = false;
    window.addEventListener('scroll', () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        updateScrollUI();
        ticking = false;
      });
    }, { passive: true });
    updateScrollUI();

    const navLinks = [...document.querySelectorAll('.site-nav [data-nav]')];
    const sections = [...document.querySelectorAll('main section[id]')];
    if (!('IntersectionObserver' in window) || !navLinks.length || !sections.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          const active = link.dataset.nav === entry.target.id;
          link.classList.toggle('is-active', active);
          if (active) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-32% 0px -56% 0px', threshold: 0 });

    sections.forEach((section) => observer.observe(section));
  }

  /* ------------------------------------------------------------------------
     Project filter tabs
     ------------------------------------------------------------------------ */
  function initProjectFilters() {
    const tabs = [...document.querySelectorAll('[data-filter]')];
    const cards = [...document.querySelectorAll('.project-card[data-category]')];
    const count = document.getElementById('projectCount');
    if (!tabs.length || !cards.length) return;

    const applyFilter = (filter) => {
      let visible = 0;
      cards.forEach((card) => {
        const categories = (card.dataset.category || '').split(/\s+/).filter(Boolean);
        const show = filter === 'all' || categories.includes(filter);
        card.hidden = !show;
        if (show) visible += 1;
      });

      tabs.forEach((tab) => {
        const active = tab.dataset.filter === filter;
        tab.classList.toggle('is-active', active);
        tab.setAttribute('aria-selected', String(active));
      });

      if (count) {
        count.textContent = `${visible} project${visible === 1 ? '' : 's'}`;
      }
    };

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => applyFilter(tab.dataset.filter || 'all'));
    });

    applyFilter('all');
  }

  /* ------------------------------------------------------------------------
     Modals: Project drawer & Document lightbox
     ------------------------------------------------------------------------ */
  const projectModal = document.getElementById('projectModal');
  const projectModalKicker = document.getElementById('projectModalKicker');
  const projectModalBody = document.getElementById('projectModalBody');

  const docModal = document.getElementById('docModal');
  const docModalType = document.getElementById('docModalType');
  const docModalTitle = document.getElementById('docModalTitle');
  const docModalImage = document.getElementById('docModalImage');
  const docModalDownload = document.getElementById('docModalDownload');
  const docModalCaption = document.getElementById('docModalCaption');
  const docPrev = document.getElementById('docPrev');
  const docNext = document.getElementById('docNext');
  let activeDocIndex = 0;

  function openBackdrop(el) {
    lastFocusedElement = document.activeElement;
    el.hidden = false;
    document.body.classList.add('modal-open');
    const closeBtn = el.querySelector('[data-close-modal]');
    closeBtn?.focus();
  }

  function closeAllModals() {
    let closed = false;
    if (projectModal && !projectModal.hidden) {
      projectModal.hidden = true;
      closed = true;
    }
    if (docModal && !docModal.hidden) {
      docModal.hidden = true;
      closed = true;
    }
    if (closed) {
      document.body.classList.remove('modal-open');
      if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
        lastFocusedElement.focus();
      }
      lastFocusedElement = null;
    }
  }

  function renderProject(id) {
    const data = PROJECTS[id];
    if (!data || !projectModal || !projectModalBody) return;

    if (projectModalKicker) projectModalKicker.textContent = data.kicker;

    const highlightsHtml = data.highlights
      .map((item) => `<li>${item}</li>`)
      .join('');
    const stackHtml = data.stack
      .map((tag) => `<span>${tag}</span>`)
      .join('');
    const linksHtml = data.links
      .map((link) => `<a class="btn ${link.primary ? 'btn-primary' : 'btn-outline'}" href="${link.href}" target="_blank" rel="noopener noreferrer">${link.label} ↗</a>`)
      .join('');

    projectModalBody.innerHTML = `
      <h3 id="projectModalTitle">${data.title}</h3>
      <p>${data.summary}</p>
      <div class="drawer-section">
        <h4>My contribution / scope</h4>
        <p>${data.role}</p>
      </div>
      <div class="drawer-section">
        <h4>Key details</h4>
        <ul>${highlightsHtml}</ul>
      </div>
      <div class="drawer-section">
        <h4>Technologies</h4>
        <div class="tag-list mono">${stackHtml}</div>
      </div>
      <div class="drawer-links">${linksHtml}</div>
    `;

    openBackdrop(projectModal);
  }

  function renderDocument(id) {
    const index = DOC_ORDER.indexOf(id);
    if (index === -1 || !docModal) return;
    activeDocIndex = index;
    const doc = DOCUMENTS[id];

    docModalType.textContent = doc.type;
    docModalTitle.textContent = doc.title;
    docModalImage.src = doc.src;
    docModalImage.alt = doc.alt;
    docModalDownload.href = doc.openUrl;
    docModalDownload.textContent = doc.openLabel;
    docModalCaption.textContent = doc.caption;

    if (docModal.hidden) openBackdrop(docModal);
  }

  function initModals() {
    document.querySelectorAll('[data-open-project]').forEach((btn) => {
      btn.addEventListener('click', () => renderProject(btn.dataset.openProject));
    });

    document.querySelectorAll('[data-open-doc]').forEach((btn) => {
      btn.addEventListener('click', () => renderDocument(btn.dataset.openDoc));
    });

    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', closeAllModals);
    });

    [projectModal, docModal].forEach((backdrop) => {
      backdrop?.addEventListener('click', (event) => {
        if (event.target === backdrop) closeAllModals();
      });
    });

    docPrev?.addEventListener('click', () => {
      const next = (activeDocIndex - 1 + DOC_ORDER.length) % DOC_ORDER.length;
      renderDocument(DOC_ORDER[next]);
    });

    docNext?.addEventListener('click', () => {
      const next = (activeDocIndex + 1) % DOC_ORDER.length;
      renderDocument(DOC_ORDER[next]);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        if (siteNav?.classList.contains('is-open')) {
          closeMenu();
          menuToggle?.focus();
          return;
        }
        closeAllModals();
      } else if (docModal && !docModal.hidden) {
        if (event.key === 'ArrowLeft') docPrev?.click();
        if (event.key === 'ArrowRight') docNext?.click();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Copy email toast
     ------------------------------------------------------------------------ */
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 2200);
  }

  function initCopyActions() {
    document.querySelectorAll('[data-copy]').forEach((button) => {
      button.addEventListener('click', async () => {
        const value = button.getAttribute('data-copy');
        if (!value) return;
        try {
          if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
          await navigator.clipboard.writeText(value);
          showToast('Email copied to clipboard.');
        } catch {
          window.location.href = `mailto:${encodeURIComponent(value)}`;
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     Section reveal
     ------------------------------------------------------------------------ */
  function initReveal() {
    const items = [...document.querySelectorAll('.reveal')];
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (!items.length) return;

    if (reduced || !('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.06, rootMargin: '0px 0px -24px 0px' });

    items.forEach((el) => observer.observe(el));
  }

  function initFooterYear() {
    const year = document.getElementById('currentYear');
    if (year) year.textContent = String(new Date().getFullYear());
  }

  function init() {
    root.classList.add('js-ready');
    initTheme();
    initNavigation();
    initScrollEffects();
    initProjectFilters();
    initModals();
    initCopyActions();
    initReveal();
    initFooterYear();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
