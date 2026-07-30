// main.js - Project Aurora
// Production-quality vanilla JavaScript
'use strict';

/* ── Bootstrap ──────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  // Prevent CSS transition flicker on load
  setTimeout(() => {
    document.body.classList.remove('preload');
  }, 100);

  // Initialize Lucide icons first so SVGs are in DOM
  if (typeof lucide !== 'undefined') lucide.createIcons();

  initStickyNav();
  initMobileMenu();
  initScrollReveal();
  initCountUp();
  initFAQAccordion();
  initGalleryLightbox();
  initCaseStudyFilter();
  initGalleryFilter();
  initContactForm();
  initTextRotator();
  initImageProtection();
  initViewfinderTabs();
  initSectionIndexObserver();
  initCinematicExperience();
  initScrollProgress();
  initROICalculator();
  initMotionHero();
});

/* ── Smooth 60fps Motion Hero Engine ─────────────────────── */
function initMotionHero() {
  const layers = document.querySelectorAll('.motion-layer');
  if (!layers.length) return;

  let current = 0;
  setInterval(() => {
    layers[current].classList.remove('is-active');
    current = (current + 1) % layers.length;
    layers[current].classList.add('is-active');
  }, 6000);
}

/* ── Interactive ROI & Savings Calculator ───────────────── */
function initROICalculator() {
  const acresInput = document.getElementById('roi-acres');
  const acresVal = document.getElementById('roi-acres-val');
  const waterSavedVal = document.getElementById('roi-water-saved');
  const lkrSavedVal = document.getElementById('roi-lkr-saved');

  if (!acresInput || !acresVal || !waterSavedVal || !lkrSavedVal) return;

  function updateROI() {
    const acres = parseInt(acresInput.value, 10);
    acresVal.textContent = `${acres} Acres`;

    // 1 Acre saves approx 45,000 Liters annually with smart drip & IoT
    const waterSaved = acres * 45000;
    // 1 Acre saves approx LKR 180,000 annually in water, labor, & fertilizer
    const lkrSaved = acres * 180000;

    waterSavedVal.textContent = `${waterSaved.toLocaleString()} Liters`;
    lkrSavedVal.textContent = `LKR ${lkrSaved.toLocaleString()}`;
  }

  acresInput.addEventListener('input', updateROI);
  updateROI();
}

/* ── Scroll Progress Bar ───────────────────────────────── */
function initScrollProgress() {
  const progressBar = document.querySelector('.scroll-progress');
  if (!progressBar) return;

  window.addEventListener('scroll', () => {
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (totalHeight <= 0) return;
    const progress = (window.scrollY / totalHeight) * 100;
    progressBar.style.width = `${Math.min(progress, 100)}%`;
  }, { passive: true });
}

/* ── Image Protection ───────────────────────────────────── */
function initImageProtection() {
  document.addEventListener('contextmenu', e => {
    if (e.target.tagName === 'IMG') {
      e.preventDefault();
    }
  });
}

/* ── Sticky Nav ─────────────────────────────────────────── */
function initStickyNav() {
  const nav = document.querySelector('.nav');
  if (!nav) return;

  const onScroll = () => {
    if (nav.classList.contains('nav--open')) {
      return;
    }
    nav.classList.toggle('nav--scrolled', window.scrollY > 50);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once on load
}

/* ── Mobile Menu ────────────────────────────────────────── */
function initMobileMenu() {
  const toggle = document.querySelector('.nav__toggle');
  const nav    = document.querySelector('.nav');
  if (!toggle || !nav) return;

  const openMenu  = () => {
    nav.classList.add('nav--open');
    toggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  };

  const closeMenu = () => {
    nav.classList.remove('nav--open');
    toggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  };

  toggle.addEventListener('click', () => {
    nav.classList.contains('nav--open') ? closeMenu() : openMenu();
  });

  // Close when any nav link is clicked
  document.querySelectorAll('.nav__link').forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  // Close on ESC
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('nav--open')) {
      closeMenu();
      toggle.focus();
    }
  });

  // Reset menu state if resized to desktop breakpoint
  window.addEventListener('resize', () => {
    if (window.innerWidth >= 768 && nav.classList.contains('nav--open')) {
      closeMenu();
    }
  });
}

/* ── Scroll Reveal (IntersectionObserver) ────────────────── */
function initScrollReveal() {
  const els = document.querySelectorAll('.js-reveal');
  if (!els.length) return;

  // Respect prefers-reduced-motion — just reveal everything instantly
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    els.forEach(el => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          observer.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  els.forEach(el => observer.observe(el));
}

/* ── Text Rotator ───────────────────────────────────────── */
function initTextRotator() {
  const rotator = document.querySelector('.text-rotator');
  if (!rotator) return;
  
  const words = rotator.querySelectorAll('.text-rotator__word');
  if (words.length <= 1) return;
  
  // Respect prefers-reduced-motion
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }
  
  let currentIndex = 0;
  
  setInterval(() => {
    const currentWord = words[currentIndex];
    const nextIndex = (currentIndex + 1) % words.length;
    const nextWord = words[nextIndex];
    
    currentWord.classList.remove('is-active');
    currentWord.classList.add('is-exiting');
    
    nextWord.classList.remove('is-exiting');
    nextWord.classList.add('is-active');
    
    setTimeout(() => {
      currentWord.classList.remove('is-exiting');
    }, 500);
    
    currentIndex = nextIndex;
  }, 2500);
}

/* ── Count-Up Animation ─────────────────────────────────── */
function initCountUp() {
  const numbers = document.querySelectorAll('.stats-bar__number[data-target]');
  if (!numbers.length) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        const el     = e.target;
        const target = parseFloat(el.dataset.target);
        const suffix = el.dataset.suffix || '';

        if (prefersReduced) {
          el.textContent = target + suffix;
          observer.unobserve(el);
          return;
        }

        const duration = 2000;
        const start    = performance.now();

        const step = (now) => {
          const progress = Math.min((now - start) / duration, 1);
          // Ease-out cubic
          const eased = 1 - Math.pow(1 - progress, 3);
          const value  = target < 100
            ? Math.round(eased * target * 10) / 10
            : Math.round(eased * target);
          el.textContent = value + suffix;
          if (progress < 1) requestAnimationFrame(step);
        };

        requestAnimationFrame(step);
        observer.unobserve(el);
      });
    },
    { threshold: 0.5 }
  );

  numbers.forEach(n => observer.observe(n));
}

/* ── FAQ Accordion ──────────────────────────────────────── */
function initFAQAccordion() {
  document.querySelectorAll('.faq__item').forEach(item => {
    const btn = item.querySelector('.faq__question');
    if (!btn) return;

    btn.addEventListener('click', () => {
      const isOpen = item.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(isOpen));
    });
  });
}

/* ── Gallery Lightbox ───────────────────────────────────── */
function initGalleryLightbox() {
  const dialog   = document.getElementById('lightbox');
  if (!dialog) return;

  const imgEl    = dialog.querySelector('.lightbox__img');
  const closeBtn = dialog.querySelector('.lightbox__close');
  const prevBtn  = dialog.querySelector('.lightbox__nav--prev');
  const nextBtn  = dialog.querySelector('.lightbox__nav--next');
  const btns     = document.querySelectorAll('.gallery__open-btn');

  let currentIndex = 0;
  const sources = Array.from(btns).map(b => ({
    src: b.dataset.src,
    alt: b.dataset.alt || ''
  }));

  function openAt(idx) {
    if (!sources.length) return;
    currentIndex = (idx + sources.length) % sources.length;
    imgEl.src    = sources[currentIndex].src;
    imgEl.alt    = sources[currentIndex].alt;
    if (!dialog.open) {
      dialog.showModal();
      closeBtn && closeBtn.focus();
    }
  }

  btns.forEach((btn, idx) => {
    btn.addEventListener('click', () => openAt(idx));
    btn.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openAt(idx);
      }
    });
  });

  closeBtn && closeBtn.addEventListener('click', () => dialog.close());
  prevBtn  && prevBtn.addEventListener('click', () =>  openAt(currentIndex - 1));
  nextBtn  && nextBtn.addEventListener('click', () =>  openAt(currentIndex + 1));

  dialog.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft')  openAt(currentIndex - 1);
    if (e.key === 'ArrowRight') openAt(currentIndex + 1);
    // ESC is handled natively by <dialog>
  });

  // Click backdrop to close
  dialog.addEventListener('click', e => {
    if (e.target === dialog) dialog.close();
  });
}

/* ── Case Study Filter ──────────────────────────────────── */
function initCaseStudyFilter() {
  const bar = document.querySelector('#case-filter-bar');
  if (!bar) return;

  const cards = document.querySelectorAll('.case-card[data-category]');

  bar.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active state
      bar.querySelectorAll('.filter-btn').forEach(b => {
        b.classList.remove('is-active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-pressed', 'true');

      const filter = btn.dataset.filter;
      cards.forEach(card => {
        const visible = filter === 'all' || card.dataset.category === filter;
        card.style.display = visible ? '' : 'none';
      });
    });
  });
}

/* ── Gallery Filter ─────────────────────────────────────── */
function initGalleryFilter() {
  const bar = document.querySelector('#gallery-filter-bar');
  if (!bar) return;

  const items = document.querySelectorAll('.gallery__item[data-category]');

  bar.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      bar.querySelectorAll('.filter-btn').forEach(b => {
        b.classList.remove('is-active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-pressed', 'true');

      const filter = btn.dataset.filter;
      items.forEach(item => {
        const visible = filter === 'all' || item.dataset.category === filter;
        item.style.display = visible ? '' : 'none';
      });
    });
  });
}

/* ── Contact Form ───────────────────────────────────────── */
function initContactForm() {
  const form    = document.getElementById('contact-form');
  if (!form) return;

  const success = document.getElementById('form-success');

  // Live validation on blur
  form.querySelectorAll('[required]').forEach(input => {
    input.addEventListener('blur', () => validateField(input));
    input.addEventListener('input', () => {
      if (input.classList.contains('form__input--error')) validateField(input);
    });
  });

  form.addEventListener('submit', e => {
    e.preventDefault();

    let valid = true;
    form.querySelectorAll('[required]').forEach(input => {
      if (!validateField(input)) valid = false;
    });

    if (valid) {
      form.style.display = 'none';
      if (success) {
        success.classList.add('is-visible');
        success.setAttribute('role', 'status');
        success.setAttribute('aria-live', 'polite');
        success.focus();
      }
    }
  });
}

function validateField(input) {
  const errEl = input.parentElement.querySelector('.form__error');
  const value = input.value.trim();
  let   msg   = '';

  if (!value) {
    msg = 'This field is required.';
  } else if (input.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    msg = 'Please enter a valid email address.';
  } else if (input.type === 'tel' && value.length < 7) {
    msg = 'Please enter a valid phone number.';
  }

  if (msg) {
    input.classList.add('form__input--error');
    input.setAttribute('aria-invalid', 'true');
    if (errEl) errEl.textContent = msg;
    return false;
  } else {
    input.classList.remove('form__input--error');
    input.setAttribute('aria-invalid', 'false');
    if (errEl) errEl.textContent = '';
    return true;
  }
}

/* ── Viewfinder Tabs ───────────────────────────────────── */
function initViewfinderTabs() {
  const tabs = document.querySelectorAll('.hero-tab');
  const frame = document.querySelector('.viewfinder-frame');
  if (!tabs.length || !frame) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('is-active'));
      tab.classList.add('is-active');

      const bg = tab.getAttribute('data-bg');
      if (bg) {
        frame.style.backgroundImage = `url('${bg}')`;
      }
    });
  });
}

/* ── Section Index Observer ──────────────────────────────── */
function initSectionIndexObserver() {
  const sections = document.querySelectorAll('section, aside');
  const indexEl = document.querySelector('.floating-index');
  if (!sections.length || !indexEl) return;

  const total = String(sections.length).padStart(2, '0');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const index = Array.from(sections).indexOf(entry.target) + 1;
        const current = String(index).padStart(2, '0');
        indexEl.textContent = `${current} / ${total}`;
      }
    });
  }, { threshold: 0.3 });

  sections.forEach(s => observer.observe(s));
}

/* ── Fullscreen Navigation Overlay ───────────────────────── */
function initFullscreenNav() {
  const trigger = document.querySelector('.floating-menu-trigger');
  const overlay = document.querySelector('.fullscreen-nav-overlay');
  if (!trigger || !overlay) return;

  trigger.addEventListener('click', () => {
    overlay.classList.toggle('is-open');
    const isOpen = overlay.classList.contains('is-open');
    trigger.setAttribute('aria-expanded', isOpen);
    trigger.querySelector('.trigger-text').textContent = isOpen ? 'Close' : 'Menu ≡';
  });
}

/* ── Fullscreen Cinematic Slideshow ──────────────────────── */
function initCinematicExperience() {
  const slides = document.querySelectorAll('.cinematic-slide');
  const indexEl = document.querySelector('.cinematic-index');
  const prevBtn = document.querySelector('.cinematic-prev');
  const nextBtn = document.querySelector('.cinematic-next');

  if (!slides.length) return;

  let currentIndex = 0;
  let isScrolling = false;

  function goToSlide(index) {
    if (index < 0 || index >= slides.length) return;

    slides.forEach((s, i) => {
      s.classList.toggle('is-active', i === index);
    });

    currentIndex = index;
    if (indexEl) {
      indexEl.textContent = `${String(currentIndex + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
    }
  }

  if (prevBtn) prevBtn.addEventListener('click', () => goToSlide(currentIndex - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => goToSlide(currentIndex + 1));

  // Handle Mouse Wheel Slide Transition
  window.addEventListener('wheel', (e) => {
    if (isScrolling || document.querySelector('.fullscreen-nav-overlay.is-open')) return;

    if (e.deltaY > 30) {
      if (currentIndex < slides.length - 1) {
        isScrolling = true;
        goToSlide(currentIndex + 1);
        setTimeout(() => { isScrolling = false; }, 800);
      }
    } else if (e.deltaY < -30) {
      if (currentIndex > 0) {
        isScrolling = true;
        goToSlide(currentIndex - 1);
        setTimeout(() => { isScrolling = false; }, 800);
      }
    }
  }, { passive: true });

  // Handle Keyboard Arrow Navigation
  window.addEventListener('keydown', (e) => {
    if (document.querySelector('.fullscreen-nav-overlay.is-open')) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      goToSlide(currentIndex + 1);
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      goToSlide(currentIndex - 1);
    }
  });
}
