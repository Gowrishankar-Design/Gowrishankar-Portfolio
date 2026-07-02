// =========================================================
// Portfolio interactions: mobile nav, scroll reveal,
// active-link highlighting, footer year.
// =========================================================

document.addEventListener('DOMContentLoaded', () => {

  // ---- Theme toggle (light / dark) ----
  const themeToggle = document.getElementById('themeToggle');
  const themeColorMeta = document.querySelector('meta[name="theme-color"]');
  const root = document.documentElement;

  const applyThemeChrome = () => {
    const isLight = root.getAttribute('data-theme') === 'light';
    if (themeToggle) {
      themeToggle.setAttribute('aria-pressed', String(isLight));
      themeToggle.setAttribute('aria-label', isLight ? 'Switch to dark theme' : 'Switch to light theme');
    }
    if (themeColorMeta) themeColorMeta.setAttribute('content', isLight ? '#f7f4ee' : '#0b0b0d');
  };
  applyThemeChrome();

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const isLight = root.getAttribute('data-theme') === 'light';
      if (isLight) {
        root.removeAttribute('data-theme');
        try { localStorage.setItem('theme', 'dark'); } catch (e) {}
      } else {
        root.setAttribute('data-theme', 'light');
        try { localStorage.setItem('theme', 'light'); } catch (e) {}
      }
      applyThemeChrome();
    });
  }

  // ---- Footer year ----
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ---- Mobile menu toggle ----
  const burgerBtn = document.getElementById('burgerBtn');
  const mobileMenu = document.getElementById('mobileMenu');

  if (burgerBtn && mobileMenu) {
    burgerBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('open');
    });

    // Close mobile menu after clicking a link
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => mobileMenu.classList.remove('open'));
    });
  }

  // ---- Scroll reveal ----
  const revealEls = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    revealEls.forEach(el => observer.observe(el));
  } else {
    // Fallback: just show everything
    revealEls.forEach(el => el.classList.add('in-view'));
  }

  // ---- Active nav link on scroll ----
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  if (sections.length && navLinks.length && 'IntersectionObserver' in window) {
    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
          });
        }
      });
    }, { rootMargin: '-45% 0px -45% 0px', threshold: 0 });

    sections.forEach(sec => navObserver.observe(sec));
  }

  // ---- Loading screen ----
  const loader = document.getElementById('loader');
  if (loader) {
    window.addEventListener('load', () => {
      setTimeout(() => loader.classList.add('hide'), 350);
    });
    // Fallback in case 'load' already fired
    setTimeout(() => loader.classList.add('hide'), 2000);
  }

  // ---- Scroll progress bar ----
  const progressBar = document.getElementById('scrollProgress');
  if (progressBar) {
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      progressBar.style.width = pct + '%';
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
  }

  // ---- Cursor spotlight (desktop pointer only) ----
  const cursorGlow = document.getElementById('cursorGlow');
  const isFinePointer = window.matchMedia('(pointer: fine)').matches;
  if (cursorGlow && isFinePointer) {
    window.addEventListener('mousemove', (e) => {
      cursorGlow.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
    }, { passive: true });
  }

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---- Tilt-on-hover for cards (3D perspective tracking) ----
  if (isFinePointer && !reduceMotion) {
    const tiltEls = document.querySelectorAll('.tilt');

    tiltEls.forEach(el => {
      let rect = null;

      el.addEventListener('mouseenter', () => {
        rect = el.getBoundingClientRect();
      });

      el.addEventListener('mousemove', (e) => {
        if (!rect) rect = el.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;   // 0 → 1
        const py = (e.clientY - rect.top) / rect.height;   // 0 → 1
        const rotateY = (px - 0.5) * 14;   // left/right tilt
        const rotateX = (0.5 - py) * 14;   // up/down tilt
        el.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(6px)`;
      });

      el.addEventListener('mouseleave', () => {
        el.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateZ(0)';
        rect = null;
      });
    });

    // ---- ID badge parallax (tracks cursor across the whole hero) ----
    const heroBadgeCol = document.querySelector('.hero-badge-col');
    const idBadge = document.getElementById('idBadge');

    if (heroBadgeCol && idBadge) {
      idBadge.style.animation = 'none'; // hand control over to JS parallax
      heroBadgeCol.addEventListener('mousemove', (e) => {
        const rect = heroBadgeCol.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        const rotateY = (px - 0.5) * 20;
        const rotateX = (0.5 - py) * 20;
        idBadge.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
      });
      heroBadgeCol.addEventListener('mouseleave', () => {
        idBadge.style.transform = 'rotateX(0deg) rotateY(0deg)';
      });
    }

    // ---- Magnetic buttons ----
    const magnets = document.querySelectorAll('.btn, .icon-link, .contact-link, .back-top');
    magnets.forEach(el => {
      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const relX = e.clientX - rect.left - rect.width / 2;
        const relY = e.clientY - rect.top - rect.height / 2;
        el.style.transform = `translate(${relX * 0.18}px, ${relY * 0.35}px)`;
      });
      el.addEventListener('mouseleave', () => {
        el.style.transform = 'translate(0,0)';
      });
    });
  }

});
