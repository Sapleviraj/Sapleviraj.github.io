/**
 * Main JavaScript for Saple Viraj Portfolio
 * Vanilla JS, no dependencies
 */

(function() {
  'use strict';

  // ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const headerHeight = document.querySelector('header.top')?.offsetHeight || 0;
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
        window.scrollTo({ top: targetPosition, behavior: 'smooth' });
      }
    });
  });

  // ===== ACTIVE NAV HIGHLIGHTING =====
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('nav a[href^="#"]');

  function updateActiveNav() {
    const scrollPos = window.scrollY + 120;
    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');
      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(link => {
          link.setAttribute('aria-current', link.getAttribute('href') === '#' + id ? 'page' : 'false');
        });
      }
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav();

  // ===== HEADER SHADOW ON SCROLL =====
  const header = document.querySelector('header.top');
  let lastScroll = 0;
  function handleHeaderScroll() {
    const currentScroll = window.pageYOffset;
    if (currentScroll > 20) {
      header.style.boxShadow = '0 4px 24px rgba(0,0,0,0.06)';
    } else {
      header.style.boxShadow = 'none';
    }
    lastScroll = currentScroll;
  }
  window.addEventListener('scroll', handleHeaderScroll, { passive: true });

  // ===== PROJECT FILTERING (for work.html) =====
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectTiles = document.querySelectorAll('[data-status-grid] .tile');

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      document.querySelectorAll('[data-status-grid]').forEach(grid => {
        const gridStatus = grid.dataset.statusGrid;
        const shouldShow = filter === 'all' || filter === gridStatus;
        grid.style.display = shouldShow ? 'grid' : 'none';
      });
    });
  });

  // ===== IMAGE LAZY LOADING =====
  if ('IntersectionObserver' in window) {
    const imgObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          if (img.dataset.src) {
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
          }
          img.classList.add('loaded');
          observer.unobserve(img);
        }
      });
    }, { rootMargin: '100px 0px', threshold: 0.01 });

    document.querySelectorAll('img[data-src]').forEach(img => imgObserver.observe(img));
  }

  // ===== THEME TOGGLE (optional - for future dark/light toggle) =====
  function initThemeToggle() {
    const toggle = document.querySelector('[data-theme-toggle]');
    if (!toggle) return;

    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initialTheme = savedTheme || (prefersDark ? 'dark' : 'light');

    document.documentElement.setAttribute('data-theme', initialTheme);
    toggle.setAttribute('aria-pressed', initialTheme === 'dark');

    toggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('theme', next);
      toggle.setAttribute('aria-pressed', next === 'dark');
    });
  }
  initThemeToggle();

  // ===== EXTERNAL LINKS: ADD REL=NOOPENER =====
  document.querySelectorAll('a[href^="http"]').forEach(link => {
    if (!link.hostname.includes(window.location.hostname)) {
      link.setAttribute('rel', 'noopener noreferrer');
    }
  });

  // ===== COPY EMAIL TO CLIPBOARD =====
  document.querySelectorAll('a[href^="mailto:"]').forEach(link => {
    link.addEventListener('click', function(e) {
      if (navigator.clipboard && e.ctrlKey) {
        e.preventDefault();
        const email = this.href.replace('mailto:', '');
        navigator.clipboard.writeText(email).then(() => {
          const original = this.textContent;
          this.textContent = 'Copied!';
          setTimeout(() => this.textContent = original, 2000);
        });
      }
    });
  });

  // ===== SCROLL REVEAL ANIMATIONS =====
  const revealElements = document.querySelectorAll('.block, .status-section, .tile, .about-grid > *, .newsletter, .cv-section, .content-grid > *, .project-gallery .gallery-item');

  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    revealElements.forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(20px)';
      el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
      revealObserver.observe(el);
    });
  } else {
    revealElements.forEach(el => {
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    });
  }

  // ===== KEYBOARD NAVIGATION FOR PROJECT GRIDS =====
  document.querySelectorAll('.grid').forEach(grid => {
    const tiles = grid.querySelectorAll('.tile');
    tiles.forEach((tile, index) => {
      tile.addEventListener('keydown', (e) => {
        let targetIndex = index;
        if (e.key === 'ArrowRight') targetIndex = (index + 1) % tiles.length;
        else if (e.key === 'ArrowLeft') targetIndex = (index - 1 + tiles.length) % tiles.length;
        else if (e.key === 'ArrowDown') targetIndex = Math.min(index + 3, tiles.length - 1);
        else if (e.key === 'ArrowUp') targetIndex = Math.max(index - 3, 0);
        else return;

        e.preventDefault();
        tiles[targetIndex].focus();
      });
    });
  });

  // ===== PERFORMANCE: PREFETCH LINKS ON HOVER =====
  let prefetchTimer;
  document.querySelectorAll('a[href$=".html"]').forEach(link => {
    link.addEventListener('mouseenter', () => {
      prefetchTimer = setTimeout(() => {
        const linkEl = document.createElement('link');
        linkEl.rel = 'prefetch';
        linkEl.href = link.href;
        document.head.appendChild(linkEl);
      }, 200);
    });
    link.addEventListener('mouseleave', () => {
      clearTimeout(prefetchTimer);
    });
  });

})();