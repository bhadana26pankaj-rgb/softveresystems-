/* ====================================
   SOFTVERSE SYSTEMS — INTERACTIVE JS
   ==================================== */

document.addEventListener('DOMContentLoaded', () => {
  // ───────────────────────────────
  // NAVBAR — Scroll & Toggle
  // ───────────────────────────────
  const navbar   = document.getElementById('navbar');
  const navMenu  = document.getElementById('nav-menu');
  const navToggle = document.getElementById('nav-toggle');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('.section');
  const hero     = document.querySelector('.hero');
  const backToTop = document.getElementById('back-to-top');
  let lastScrollY = window.scrollY;

  // ───────────────────────────────
  // PERFORMANCE — Cached Measurements & Unified Scroll
  // ───────────────────────────────
  let cachedSections = [];
  function recacheSections() {
    cachedSections = Array.from(sections).map(section => ({
      id: section.getAttribute('id'),
      top: section.offsetTop,
      height: section.offsetHeight
    }));
  }

  function handleNavVisibleState(currentScrollY) {
    // Apply frosted glass/scrolled visual state
    if (currentScrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Auto-hide logic: Hide when scrolling down, Show when scrolling up
    if (currentScrollY > lastScrollY && currentScrollY > 100) {
      navbar.classList.add('nav-hidden');
      if (navMenu.classList.contains('open')) {
          navMenu.classList.remove('open');
          navToggle.classList.remove('active');
      }
    } else {
      navbar.classList.remove('nav-hidden');
    }
    lastScrollY = currentScrollY;
  }

  function updateActiveLinkState(currentScrollY) {
    const threshold = currentScrollY + 120;
    let currentId = '';
    
    for (const section of cachedSections) {
      if (threshold >= section.top && threshold < section.top + section.height) {
        currentId = section.id;
        break;
      }
    }

    if (currentId) {
      navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
      });
    }
  }

  function updateParallaxDepth(currentScrollY) {
    const windowHeight = window.innerHeight;

    // 1. Receding Hero Effect
    if (hero && currentScrollY < windowHeight) {
      const progress = currentScrollY / windowHeight;
      const scale = 1 - (progress * 0.08); 
      hero.style.transform = `scale(${scale})`;
      
      const hContent = hero.querySelector('.hero-content');
      if (hContent) hContent.style.transform = `translateY(${currentScrollY * 0.3}px)`;
      
      const heroBgShapes = hero.querySelector('.hero-bg-shapes');
      if (heroBgShapes) heroBgShapes.style.transform = `translateY(${currentScrollY * 0.2}px)`;
    }

    // 2. Global Decoration Parallax
    const gLayer = document.querySelector('.global-decor-layer');
    if (gLayer) {
      gLayer.style.transform = `translateY(${currentScrollY * 0.3}px)`;
    }

    // 3. Simple Hero BG Parallax
    const heroBg = document.querySelector('.hero-bg img');
    if (heroBg && currentScrollY < windowHeight) {
      const offset = currentScrollY * 0.3;
      heroBg.style.transform = `translateY(${offset}px) scale(1.05)`;
    }
  }

  // Unified Scroll Tick
  let scrollTicked = false;
  window.addEventListener('scroll', () => {
    if (!scrollTicked) {
      window.requestAnimationFrame(() => {
        const currentScrollY = window.scrollY;
        handleNavVisibleState(currentScrollY);
        updateActiveLinkState(currentScrollY);
        updateParallaxDepth(currentScrollY);
        
        // Back to top visibility
        if (currentScrollY > 500) {
          backToTop.classList.add('visible');
        } else {
          backToTop.classList.remove('visible');
        }
        
        scrollTicked = false;
      });
      scrollTicked = true;
    }
  }, { passive: true });

  // Re-run measurements on window resize
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      recacheSections();
      initGlobalDecorations();
    }, 250);
  }, { passive: true });

  // ───────────────────────────────
  // DECORATIONS — Interactive Elements
  // ───────────────────────────────
  function initGlobalDecorations() {
    const layer = document.querySelector('.global-decor-layer');
    if (!layer) return;
    
    // Clear existing
    layer.innerHTML = '';
    
    // Create random background nodes for visual depth
    for (let i = 0; i < 8; i++) {
        const node = document.createElement('div');
        node.className = 'decor-node';
        node.style.left = `${Math.random() * 100}%`;
        node.style.top = `${Math.random() * 100}%`;
        node.style.width = `${Math.random() * 300 + 100}px`;
        node.style.height = node.style.width;
        node.style.opacity = Math.random() * 0.1;
        layer.appendChild(node);
    }
  }

  // Initial setup
  recacheSections();
  initGlobalDecorations();

  // Mobile Toggle logic
  if (navToggle) {
    navToggle.addEventListener('click', () => {
      navToggle.classList.toggle('active');
      navMenu.classList.toggle('open');
    });
  }

  // Smooth Scroll for Nav Links
  navLinks.forEach(link => {
    link.addEventListener('click', e => {
      const href = link.getAttribute('href');
      if (href.startsWith('#')) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          window.scrollTo({
            top: target.offsetTop - 80,
            behavior: 'smooth'
          });
        }
      }
    });
  });

  // ───────────────────────────────
  // REVEAL ANIMATIONS — Intersection Observer
  // ───────────────────────────────
  const animateCounter = (el) => {
    const target = +el.getAttribute('data-target');
    const duration = 2000;
    if (isNaN(target)) return;

    let startTime = null;

    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      // Ease out quad
      const easeProgress = progress * (2 - progress);
      el.innerText = Math.floor(easeProgress * target);
      
      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        el.innerText = target;
      }
    };

    window.requestAnimationFrame(step);
  };

  const revealCallback = (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        
        // If this is a stat card, trigger its counter
        const counter = entry.target.querySelector('.stat-number');
        if (counter) animateCounter(counter);

        observer.unobserve(entry.target);
      }
    });
  };

  const revealObserver = new IntersectionObserver(revealCallback, {
    root: null,
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  const reveals = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right, .reveal-scale');
  reveals.forEach(el => revealObserver.observe(el));

  // Back to top click
  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

});
