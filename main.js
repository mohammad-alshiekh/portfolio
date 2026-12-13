(() => {
  'use strict';

  document.documentElement.classList.add('js-ready');

  const THEME_STORAGE_KEY = 'portfolio_theme';

  function initTheme() {
    const toggle = document.getElementById('themeToggle');
    const metaTheme = document.querySelector('meta[name="theme-color"]');

    const applyTheme = (theme) => {
      if (theme === 'light') {
        document.documentElement.setAttribute('data-theme', 'light');
      } else {
        document.documentElement.removeAttribute('data-theme');
      }
      if (metaTheme) {
        metaTheme.setAttribute('content', theme === 'light' ? '#f8fafc' : '#080b12');
      }
    };

    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'light' || saved === 'dark') {
        applyTheme(saved);
      }
    } catch {
      // Ignore storage restrictions
    }

    if (!toggle) return;

    toggle.addEventListener('click', () => {
      const isLight = document.documentElement.getAttribute('data-theme') === 'light';
      const nextTheme = isLight ? 'dark' : 'light';
      applyTheme(nextTheme);
      try {
        localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
      } catch {
        // Ignore storage restrictions
      }
    });
  }

  const CONSOLE_PROFILES = {
    overview: [
      ['mobile.engineering', 'Flutter · Dart · Bloc'],
      ['backend.systems', 'NestJS · FastAPI'],
      ['application.security', 'WAF · DDoS · RBAC'],
      ['ai.integration', 'RAG · ChromaDB · LLMs']
    ],
    mobile: [
      ['architecture', 'Clean Arch · TDD'],
      ['state.management', 'Bloc / Cubit · GetX'],
      ['local.storage', 'Hive · SQLite · Secure'],
      ['production.apps', 'Safferny · Cryomain · Sakba']
    ],
    security: [
      ['certification', 'CompTIA Security+ (2025)'],
      ['tryhackme', 'Pre Security & Cyber Security 101'],
      ['traffic.defense', 'Reverse-Proxy WAF · Redis'],
      ['observability', 'Prometheus · Grafana']
    ],
    ai: [
      ['retrieval', 'RAG · ChromaDB (873 items)'],
      ['vision.models', 'GPT-4o Meal Analysis'],
      ['orchestration', 'FastAPI · Structured Output'],
      ['llm.apis', 'OpenAI · Claude']
    ]
  };

  function initNavigation() {
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    if (!menuToggle || !navLinks) return;

    const closeMenu = () => {
      navLinks.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    };

    menuToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && navLinks.classList.contains('open')) {
        closeMenu();
        menuToggle.focus();
      }
    });

    document.addEventListener('click', (event) => {
      if (
        navLinks.classList.contains('open') &&
        !navLinks.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        closeMenu();
      }
    });
  }

  function initScrollEffects() {
    const header = document.querySelector('.site-header');
    const progressBar = document.getElementById('scrollProgress');
    const navAnchors = document.querySelectorAll('.nav-links a[data-nav]');
    const sections = Array.from(document.querySelectorAll('main section[id]'));

    let ticking = false;

    const updateOnScroll = () => {
      const scrollY = window.scrollY;
      if (header) {
        header.classList.toggle('scrolled', scrollY > 20);
      }

      if (progressBar) {
        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        const ratio = scrollable > 0 ? Math.min(1, Math.max(0, scrollY / scrollable)) : 0;
        progressBar.style.transform = `scaleX(${ratio})`;
      }

      ticking = false;
    };

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          window.requestAnimationFrame(updateOnScroll);
          ticking = true;
        }
      },
      { passive: true }
    );
    updateOnScroll();

    if ('IntersectionObserver' in window && sections.length && navAnchors.length) {
      const navObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.getAttribute('id');
            navAnchors.forEach((anchor) => {
              anchor.classList.toggle('active', anchor.dataset.nav === id);
            });
          });
        },
        { rootMargin: '-35% 0px -55% 0px' }
      );

      sections.forEach((section) => navObserver.observe(section));
    }
  }

  function initHeroConsole() {
    const tabs = document.querySelectorAll('[data-console-tab]');
    const panel = document.getElementById('consolePanel');
    if (!tabs.length || !panel) return;

    const renderProfile = (key) => {
      const rows = CONSOLE_PROFILES[key] || CONSOLE_PROFILES.overview;
      const fragment = document.createDocumentFragment();

      rows.forEach(([label, value]) => {
        const row = document.createElement('div');
        row.className = 'code-line';

        const span = document.createElement('span');
        span.textContent = label;

        const strong = document.createElement('b');
        strong.textContent = value;

        row.append(span, strong);
        fragment.appendChild(row);
      });

      panel.replaceChildren(fragment);
    };

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        tabs.forEach((item) => {
          item.classList.remove('active');
          item.setAttribute('aria-selected', 'false');
        });
        tab.classList.add('active');
        tab.setAttribute('aria-selected', 'true');
        renderProfile(tab.dataset.consoleTab);
      });
    });
  }

  function initProjectFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = Array.from(document.querySelectorAll('.project-card'));
    const counter = document.getElementById('projectCounter');
    if (!filterButtons.length || !projectCards.length) return;

    const total = projectCards.length;

    const applyFilter = (filter) => {
      let visibleCount = 0;

      projectCards.forEach((card) => {
        const categories = (card.dataset.category || '').split(' ');
        const isVisible = filter === 'all' || categories.includes(filter);
        card.hidden = !isVisible;
        if (isVisible) {
          visibleCount += 1;
          card.classList.add('visible');
        }
      });

      if (counter) {
        counter.textContent = `Showing ${visibleCount} of ${total}`;
      }
    };

    filterButtons.forEach((button) => {
      button.addEventListener('click', () => {
        filterButtons.forEach((item) => {
          item.classList.remove('active');
          item.setAttribute('aria-pressed', 'false');
        });
        button.classList.add('active');
        button.setAttribute('aria-pressed', 'true');
        applyFilter(button.dataset.filter || 'all');
      });
    });
  }

  function initSpotlightCards() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    document.querySelectorAll('.spotlight-card').forEach((card) => {
      card.addEventListener('pointermove', (event) => {
        const rect = card.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        card.style.setProperty('--mx', `${x}px`);
        card.style.setProperty('--my', `${y}px`);
      });
    });
  }

  function initCopyActions() {
    const copyButtons = document.querySelectorAll('[data-copy]');
    const toast = document.getElementById('toast');
    if (!copyButtons.length) return;

    let toastTimer = null;

    const showToast = (message) => {
      if (!toast) return;
      toast.textContent = message;
      toast.classList.add('show');
      window.clearTimeout(toastTimer);
      toastTimer = window.setTimeout(() => {
        toast.classList.remove('show');
      }, 2400);
    };

    copyButtons.forEach((button) => {
      button.addEventListener('click', async () => {
        const value = button.dataset.copy;
        if (!value) return;

        try {
          await navigator.clipboard.writeText(value);
          showToast(`Copied ${value} to clipboard`);
        } catch {
          showToast(`Email: ${value}`);
        }
      });
    });
  }

  function initRevealObserver() {
    const revealItems = document.querySelectorAll('.reveal');
    if (!revealItems.length) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if ('IntersectionObserver' in window && !prefersReducedMotion) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08 }
      );
      revealItems.forEach((item) => observer.observe(item));
    } else {
      revealItems.forEach((item) => item.classList.add('visible'));
    }
  }

  const CERTIFICATES = [
    {
      id: 'thm-pre-security',
      issuer: 'TRYHACKME · 3 DEC 2026',
      title: 'Pre Security Learning Path',
      caption: 'Certificate of Completion · Course duration: 19 hours 10 mins',
      src: 'assets/certificates/thm-pre-security.webp',
      alt: 'TryHackMe Pre Security Learning Path certificate awarded to Mohamad Alshiekh',
      externalUrl: 'https://tryhackme-certificates.s3-eu-west-1.amazonaws.com/THM-DMJFVKL4IC.pdf'
    },
    {
      id: 'thm-cyber-security-101',
      issuer: 'TRYHACKME · 15 JUN 2025',
      title: 'Cyber Security 101 Learning Path',
      caption: 'Certificate of Completion · Course duration: 19 hours 10 mins',
      src: 'assets/certificates/thm-cyber-security-101.webp',
      alt: 'TryHackMe Cyber Security 101 Learning Path certificate awarded to Mohamad Alshiekh'
    },
    {
      id: 'hcia-scs',
      issuer: 'HUAWEI / SYRIAN COMPUTER SOCIETY · AUG 2025',
      title: 'HCIA — Huawei Certified ICT Associate',
      caption: 'Certificate of Attendance · 51 hrs (19 Jun – 3 Aug 2025) · Serial 011-01-09897',
      src: 'assets/certificates/hcia-scs-attendance.webp',
      alt: 'HCIA Huawei Certified ICT Associate Certificate of Attendance from Syrian Computer Society'
    },
    {
      id: 'layer-experience',
      issuer: 'LAYER TECHNOLOGIES L.L.C · APR–SEP 2025',
      title: 'Experience Certificate — Flutter Developer',
      caption: 'Official stamped experience certificate (English & Arabic versions)',
      variants: {
        en: {
          src: 'assets/certificates/layer-experience-en.webp',
          alt: 'Layer Technologies English Experience Certificate for Mohammad Alshiekh'
        },
        ar: {
          src: 'assets/certificates/layer-experience-ar.webp',
          alt: 'Layer Technologies Arabic Experience Certificate for Mohammad Alshiekh'
        }
      }
    },
    {
      id: 'layer-recommendation',
      issuer: 'LAYER TECHNOLOGIES L.L.C · APR–SEP 2025',
      title: 'Recommendation Letter — Flutter Developer',
      caption: 'Official recommendation letter recognizing engineering quality and delivery',
      src: 'assets/certificates/layer-recommendation.webp',
      alt: 'Layer Technologies Recommendation Letter for Mohammad Alshiekh'
    },
    {
      id: 'layer-appreciation',
      issuer: 'LAYER TECHNOLOGIES L.L.C · 29 JUN 2025',
      title: 'Certificate of Appreciation',
      caption: 'Awarded for outstanding contributions and commitment to team goals',
      src: 'assets/certificates/layer-appreciation.webp',
      alt: 'Layer Technologies Certificate of Appreciation awarded to Mohamad Alshiekh'
    }
  ];

  function initCertificateModal() {
    const modal = document.getElementById('certModal');
    const triggers = document.querySelectorAll('[data-cert-id]');
    if (!modal || !triggers.length) return;

    const titleEl = document.getElementById('certModalTitle');
    const issuerEl = document.getElementById('certModalIssuer');
    const imageEl = document.getElementById('certModalImage');
    const captionEl = document.getElementById('certModalCaption');
    const counterEl = document.getElementById('certModalCounter');
    const externalEl = document.getElementById('certModalExternal');
    const langSwitch = document.getElementById('certLangSwitch');
    const langButtons = langSwitch ? langSwitch.querySelectorAll('[data-cert-lang]') : [];
    const prevBtn = document.getElementById('certPrev');
    const nextBtn = document.getElementById('certNext');
    const closeEls = modal.querySelectorAll('[data-cert-close]');

    let activeIndex = 0;
    let activeLang = 'en';
    let lastFocused = null;

    const render = () => {
      const cert = CERTIFICATES[activeIndex];
      if (!cert) return;

      issuerEl.textContent = cert.issuer;
      titleEl.textContent = cert.title;
      captionEl.textContent = cert.caption;
      counterEl.textContent = `${activeIndex + 1} / ${CERTIFICATES.length}`;

      if (cert.variants) {
        const variant = cert.variants[activeLang] || cert.variants.en;
        imageEl.src = variant.src;
        imageEl.alt = variant.alt;
        if (langSwitch) {
          langSwitch.hidden = false;
          langButtons.forEach((btn) => {
            btn.classList.toggle('active', btn.dataset.certLang === activeLang);
          });
        }
      } else {
        imageEl.src = cert.src;
        imageEl.alt = cert.alt;
        if (langSwitch) langSwitch.hidden = true;
      }

      if (externalEl) {
        if (cert.externalUrl) {
          externalEl.href = cert.externalUrl;
          externalEl.hidden = false;
        } else {
          externalEl.hidden = true;
        }
      }
    };

    const openById = (id, trigger) => {
      const idx = CERTIFICATES.findIndex((item) => item.id === id);
      if (idx === -1) return;
      activeIndex = idx;
      activeLang = 'en';
      lastFocused = trigger || document.activeElement;
      render();
      modal.hidden = false;
      document.body.style.overflow = 'hidden';
      const closeBtn = modal.querySelector('.cert-close-btn');
      if (closeBtn) closeBtn.focus();
    };

    const closeModal = () => {
      if (modal.hidden) return;
      modal.hidden = true;
      document.body.style.overflow = '';
      if (lastFocused && typeof lastFocused.focus === 'function') {
        lastFocused.focus();
      }
    };

    const step = (delta) => {
      activeIndex = (activeIndex + delta + CERTIFICATES.length) % CERTIFICATES.length;
      activeLang = 'en';
      render();
    };

    triggers.forEach((trigger) => {
      trigger.addEventListener('click', () => {
        openById(trigger.dataset.certId, trigger);
      });
    });

    closeEls.forEach((el) => el.addEventListener('click', closeModal));
    if (prevBtn) prevBtn.addEventListener('click', () => step(-1));
    if (nextBtn) nextBtn.addEventListener('click', () => step(1));

    langButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeLang = btn.dataset.certLang || 'en';
        render();
      });
    });

    document.addEventListener('keydown', (event) => {
      if (modal.hidden) return;
      if (event.key === 'Escape') {
        closeModal();
      } else if (event.key === 'ArrowLeft') {
        step(-1);
      } else if (event.key === 'ArrowRight') {
        step(1);
      }
    });
  }

  function initYear() {
    const yearEl = document.getElementById('year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  initTheme();
  initNavigation();
  initScrollEffects();
  initHeroConsole();
  initProjectFilters();
  initSpotlightCards();
  initCopyActions();
  initRevealObserver();
  initCertificateModal();
  initYear();
})();
