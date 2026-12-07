/**
 * FORMA — Premium Specialty Coffee Shop
 * animations.js: GSAP Timelines, ScrollTrigger Sequences & Motion Choreography
 */

class FormaAnimations {
  constructor() {
    this.init();
  }

  init() {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
      console.warn('GSAP or ScrollTrigger not loaded');
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    this.initHeaderScroll();
    this.initHeroEntrance();
    this.initBrandIntro();
    this.initMenuScroll();
    this.initCraftSequence();
    this.initBakeryScroll();
    this.initAtmosphereQuote();
    this.initDarkSectionObserver();
  }

  /* ------------------------------------------------------------------------
     1. Header Scroll Shrink & Blur
     ------------------------------------------------------------------------ */
  initHeaderScroll() {
    const header = document.querySelector('.site-header');
    if (!header) return;

    ScrollTrigger.create({
      start: 'top -50',
      onUpdate: (self) => {
        if (self.progress > 0) {
          header.classList.add('scrolled');
        } else {
          header.classList.remove('scrolled');
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. Hero Section Entrance Animation (Sablemoor / Brisa style)
     ------------------------------------------------------------------------ */
  initHeroEntrance() {
    if (!document.querySelector('.hero-text-block')) return;
    const tl = gsap.timeline({ delay: 0.15 });

    // Watermark watermark scale in
    tl.fromTo('.hero-bg-monogram',
      { opacity: 0, scale: 0.9 },
      { opacity: 0.045, scale: 1, duration: 1.4, ease: 'power2.out' },
      0
    );

    // Eyebrow and headlines
    tl.fromTo('.hero-text-block .eyebrow', 
      { opacity: 0, y: 20 }, 
      { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }, 
      0.2
    );

    tl.fromTo('.hero-title', 
      { opacity: 0, y: 35 }, 
      { opacity: 1, y: 0, duration: 1.1, ease: 'power3.out' }, 
      0.35
    );

    tl.fromTo('.hero-text-block .subtitle', 
      { opacity: 0, y: 20 }, 
      { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }, 
      0.55
    );

    tl.fromTo('.hero-buttons', 
      { opacity: 0, y: 20 }, 
      { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }, 
      0.7
    );

    // Floating badges pop-in staggered
    tl.fromTo('.hero-badge-pill', 
      { opacity: 0, scale: 0.8, y: 25 }, 
      { opacity: 1, scale: 1, y: 0, duration: 0.8, stagger: 0.12, ease: 'back.out(1.5)' }, 
      0.65
    );

    tl.fromTo('.hero-drag-hint', 
      { opacity: 0, y: 15 }, 
      { opacity: 0.7, y: 0, duration: 0.8, ease: 'power2.out' }, 
      1.0
    );

    tl.fromTo('.hero-scroll-indicator', 
      { opacity: 0 }, 
      { opacity: 0.85, duration: 1, ease: 'power2.out' }, 
      1.1
    );
  }

  /* ------------------------------------------------------------------------
     3. Section 01: Brand Intro & Numerical Counters
     ------------------------------------------------------------------------ */
  initBrandIntro() {
    gsap.fromTo('#brand-intro .section-title, #brand-intro .eyebrow', {
      opacity: 0,
      y: 40
    }, {
      scrollTrigger: {
        trigger: '#brand-intro',
        start: 'top 80%'
      },
      opacity: 1,
      y: 0,
      duration: 1,
      stagger: 0.15,
      ease: 'power3.out'
    });

    const galleryCards = document.querySelectorAll('.gallery-card');
    galleryCards.forEach((card, idx) => {
      gsap.fromTo(card, {
        opacity: 0,
        y: 50
      }, {
        scrollTrigger: {
          trigger: card,
          start: 'top 85%'
        },
        opacity: 1,
        y: 0,
        duration: 1,
        delay: idx * 0.15,
        ease: 'power3.out'
      });
    });

    gsap.fromTo('.pillar-item', {
      opacity: 0,
      y: 35
    }, {
      scrollTrigger: {
        trigger: '.pillars-grid',
        start: 'top 85%'
      },
      opacity: 1,
      y: 0,
      duration: 0.75,
      stagger: 0.1,
      ease: 'power2.out'
    });
  }

  /* ------------------------------------------------------------------------
     4. Section 02: Signature Menu Entrance
     ------------------------------------------------------------------------ */
  initMenuScroll() {
    gsap.fromTo('#signature-menu .section-title, #signature-menu .eyebrow, #signature-menu .subtitle', {
      opacity: 0,
      y: 30
    }, {
      scrollTrigger: {
        trigger: '#signature-menu',
        start: 'top 80%'
      },
      opacity: 1,
      y: 0,
      duration: 0.9,
      stagger: 0.12,
      ease: 'power3.out'
    });

    gsap.fromTo('.product-card', {
      opacity: 0,
      y: 45
    }, {
      scrollTrigger: {
        trigger: '.menu-grid',
        start: 'top 85%'
      },
      opacity: 1,
      y: 0,
      duration: 0.75,
      stagger: 0.08,
      ease: 'power2.out'
    });
  }

  /* ------------------------------------------------------------------------
     5. Section 03: Craftsmanship (Click-Only Tab Selection — No Scroll Hijacking)
     ------------------------------------------------------------------------ */
  initCraftSequence() {
    const craftSection = document.querySelector('#craftsmanship');
    const stepItems = document.querySelectorAll('.craft-step-item');
    const slideImgs = document.querySelectorAll('.craft-slide-img');
    const trackerNum = document.querySelector('.craft-tracker-num');
    const progressBar = document.querySelector('.craft-tracker-progress');

    if (!craftSection || stepItems.length === 0) return;

    window.switchCraftStep = (index) => {
      stepItems.forEach((item, idx) => {
        if (idx === index) {
          item.classList.add('active');
        } else {
          item.classList.remove('active');
        }
      });

      slideImgs.forEach((img, idx) => {
        if (idx === index) {
          img.classList.add('active');
        } else {
          img.classList.remove('active');
        }
      });

      if (trackerNum) {
        trackerNum.textContent = `0${index + 1}`;
      }

      if (progressBar) {
        progressBar.style.width = `${((index + 1) / stepItems.length) * 100}%`;
      }
    };

    // Click handler: only switch tab and image when explicitly clicked
    stepItems.forEach((item, idx) => {
      item.addEventListener('click', () => {
        window.switchCraftStep(idx);
      });
    });
  }

  /* ------------------------------------------------------------------------
     6. Section 04: Bakery & Desserts Staggered Reveal
     ------------------------------------------------------------------------ */
  initBakeryScroll() {
    gsap.fromTo('#bakery .section-title, #bakery .eyebrow', {
      opacity: 0,
      y: 35
    }, {
      scrollTrigger: {
        trigger: '#bakery',
        start: 'top 80%'
      },
      opacity: 1,
      y: 0,
      duration: 0.9,
      stagger: 0.12,
      ease: 'power3.out'
    });

    gsap.fromTo('.bakery-card-item', {
      opacity: 0,
      y: 40
    }, {
      scrollTrigger: {
        trigger: '.bakery-cards-grid',
        start: 'top 85%'
      },
      opacity: 1,
      y: 0,
      duration: 0.75,
      stagger: 0.1,
      ease: 'power2.out'
    });

    gsap.fromTo('.schedule-ribbon', {
      opacity: 0,
      y: 30
    }, {
      scrollTrigger: {
        trigger: '.schedule-ribbon',
        start: 'top 90%'
      },
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'power2.out'
    });
  }

  /* ------------------------------------------------------------------------
     7. Editorial Quote Fade & Reveal
     ------------------------------------------------------------------------ */
  initAtmosphereQuote() {
    gsap.fromTo('.quote-text', {
      opacity: 0,
      y: 35
    }, {
      scrollTrigger: {
        trigger: '.atmosphere-section',
        start: 'top 75%'
      },
      opacity: 1,
      y: 0,
      duration: 1.1,
      ease: 'power3.out'
    });
  }

  /* ------------------------------------------------------------------------
     8. Dark Section Observer (Custom Cursor Color Shift)
     ------------------------------------------------------------------------ */
  initDarkSectionObserver() {
    const darkSections = document.querySelectorAll('.section-dark, .site-footer');
    if (!darkSections.length) return;

    darkSections.forEach((section) => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top 15%',
        end: 'bottom 15%',
        onEnter: () => document.body.classList.add('on-dark-section'),
        onLeave: () => document.body.classList.remove('on-dark-section'),
        onEnterBack: () => document.body.classList.add('on-dark-section'),
        onLeaveBack: () => document.body.classList.remove('on-dark-section')
      });
    });
  }
}

// Global hook
window.FormaAnimations = FormaAnimations;
