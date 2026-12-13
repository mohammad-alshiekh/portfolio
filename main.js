(() => {
  'use strict';

  const root = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const menuToggle = document.getElementById('menuToggle');
  const siteNav = document.getElementById('siteNav');
  const header = document.querySelector('.site-header');
  const progressBar = document.getElementById('scrollProgress');
  const toast = document.getElementById('toast');

  const THEME_KEY = 'mohamad-portfolio-theme';
  let toastTimer = null;

  function applyTheme(theme) {
    const nextTheme = theme === 'light' ? 'light' : 'dark';
    root.setAttribute('data-theme', nextTheme);

    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute('content', nextTheme === 'light' ? '#f4f7f7' : '#0a1018');
    }

    if (themeToggle) {
      const action = nextTheme === 'dark' ? 'light' : 'dark';
      themeToggle.setAttribute('aria-label', `Switch to ${action} theme`);
      themeToggle.setAttribute('title', `Switch to ${action} theme`);
    }
  }

  function initTheme() {
    let savedTheme = null;
    try {
      savedTheme = localStorage.getItem(THEME_KEY);
    } catch (error) {
      // Storage can be unavailable in private browsing or restricted contexts.
    }

    const preferredTheme = window.matchMedia?.('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
    applyTheme(savedTheme || preferredTheme);

    themeToggle?.addEventListener('click', () => {
      const nextTheme = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      applyTheme(nextTheme);
      try {
        localStorage.setItem(THEME_KEY, nextTheme);
      } catch (error) {
        // Theme still changes for the current page view.
      }
    });
  }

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

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && siteNav.classList.contains('is-open')) {
        closeMenu();
        menuToggle.focus();
      }
    });

    document.addEventListener('click', (event) => {
      if (!siteNav.classList.contains('is-open')) return;
      if (!siteNav.contains(event.target) && !menuToggle.contains(event.target)) closeMenu();
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 760) closeMenu();
    }, { passive: true });
  }

  function updateScrollUI() {
    const scrollTop = window.scrollY || root.scrollTop;
    const scrollable = Math.max(1, root.scrollHeight - window.innerHeight);
    const progress = Math.min(1, Math.max(0, scrollTop / scrollable));

    header?.classList.toggle('is-scrolled', scrollTop > 12);
    if (progressBar) progressBar.style.transform = `scaleX(${progress})`;
  }

  function initScrollEffects() {
    let scheduled = false;
    window.addEventListener('scroll', () => {
      if (scheduled) return;
      scheduled = true;
      window.requestAnimationFrame(() => {
        updateScrollUI();
        scheduled = false;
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
          const isCurrent = link.dataset.nav === entry.target.id;
          link.classList.toggle('is-active', isCurrent);
          if (isCurrent) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-35% 0px -55% 0px', threshold: 0 });

    sections.forEach((section) => observer.observe(section));
  }

  function initProjectFilters() {
    const filterButtons = [...document.querySelectorAll('[data-filter]')];
    const projectCards = [...document.querySelectorAll('.project-card[data-category]')];
    const projectCount = document.getElementById('projectCount');
    if (!filterButtons.length || !projectCards.length) return;

    const setFilter = (filter) => {
      let visibleCount = 0;
      projectCards.forEach((card) => {
        const categories = (card.dataset.category || '').split(/\s+/).filter(Boolean);
        const visible = filter === 'all' || categories.includes(filter);
        card.hidden = !visible;
        if (visible) visibleCount += 1;
      });

      filterButtons.forEach((button) => {
        const active = button.dataset.filter === filter;
        button.classList.toggle('is-active', active);
        button.setAttribute('aria-pressed', String(active));
      });

      if (projectCount) {
        projectCount.textContent = `${String(visibleCount).padStart(2, '0')} PROJECT${visibleCount === 1 ? '' : 'S'}`;
      }
    };

    filterButtons.forEach((button) => {
      button.addEventListener('click', () => setFilter(button.dataset.filter || 'all'));
    });
    setFilter('all');
  }

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 2400);
  }

  function initCopyActions() {
    document.querySelectorAll('[data-copy]').forEach((button) => {
      button.addEventListener('click', async () => {
        const value = button.getAttribute('data-copy');
        if (!value) return;

        try {
          if (!navigator.clipboard?.writeText) throw new Error('Clipboard API unavailable');
          await navigator.clipboard.writeText(value);
          showToast('Email address copied to clipboard.');
        } catch (error) {
          // Provide a useful fallback rather than silently failing.
          window.location.href = `mailto:${encodeURIComponent(value)}`;
        }
      });
    });
  }

  function initReveal() {
    const revealItems = [...document.querySelectorAll('.reveal')];
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (!revealItems.length) return;

    if (reducedMotion || !('IntersectionObserver' in window)) {
      revealItems.forEach((item) => item.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver((entries, revealObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -35px 0px' });

    revealItems.forEach((item) => observer.observe(item));
  }


  async function localAssetExists(path) {
    if (!path) return false;
    try {
      const response = await fetch(path, { method: 'HEAD', cache: 'no-store' });
      return response.ok;
    } catch (error) {
      return false;
    }
  }

  function initLocalOriginalAssets() {
    // The ZIP ships with labelled local SVG previews. If the user runs
    // scripts/fetch-assets.sh, these are upgraded to the original image files.
    document.querySelectorAll('img[data-asset-candidate]').forEach(async (image) => {
      const candidate = image.dataset.assetCandidate;
      if (await localAssetExists(candidate)) {
        image.src = candidate;
        if (image.dataset.originalAlt) image.alt = image.dataset.originalAlt;
        image.classList.add('is-original-asset');
      }
    });

    document.querySelectorAll('a[data-document-candidate]').forEach(async (link) => {
      const candidate = link.dataset.documentCandidate;
      if (await localAssetExists(candidate)) {
        link.href = candidate;
        link.dataset.localDocumentReady = 'true';
      }
    });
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
    initLocalOriginalAssets();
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
