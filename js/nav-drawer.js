/**
 * FORMA Specialty Coffee — Editorial Fullscreen Navigation Drawer Controller
 * Handles choreographed GSAP entrance/exit, split-screen interactive visual previews,
 * 3D frame perspective tilt, scroll lock, and keyboard/touch navigation.
 */

(function () {
  'use strict';

  function initFormaNavDrawer() {
    const drawer = document.querySelector('.mobile-nav-drawer');
    if (!drawer) return;

    window.FormaNavDrawerLoaded = true;

    // Trigger buttons (homepage hamburger or subpage menu toggle)
    const toggleButtons = document.querySelectorAll(
      '.mobile-menu-toggle, .bar-hamburger, .subpage-menu-toggle, [data-open-drawer]'
    );
    const closeBtn = drawer.querySelector('.drawer-close-btn');
    const navItems = drawer.querySelectorAll('.drawer-nav-item');
    const previewColumn = drawer.querySelector('.drawer-preview-column');
    const previewFrame = drawer.querySelector('.drawer-preview-frame');
    const previewSlides = drawer.querySelectorAll('.preview-slide');
    const header = drawer.querySelector('.drawer-header');
    const footer = drawer.querySelector('.drawer-footer');

    let isOpen = false;
    let isAnimating = false;

    // Detect Active Page
    function setActivePage() {
      const path = window.location.pathname.toLowerCase();
      const hash = window.location.hash.toLowerCase();

      let activeIndex = 0; // Default to Home

      if (hash.includes('craftsmanship')) {
        activeIndex = 3;
      } else if (path.includes('product')) {
        activeIndex = 1;
      } else if (path.includes('about')) {
        activeIndex = 2;
      } else if (path.includes('contact')) {
        activeIndex = 4;
      } else if (path.includes('faq')) {
        activeIndex = 5;
      }

      switchSlide(activeIndex);
    }

    // Switch Preview Slide
    function switchSlide(index) {
      navItems.forEach((item) => {
        const itemIdx = parseInt(item.getAttribute('data-index'), 10);
        if (itemIdx === index) {
          item.classList.add('is-active');
        } else {
          item.classList.remove('is-active');
        }
      });

      previewSlides.forEach((slide) => {
        const slideIdx = parseInt(slide.getAttribute('data-index'), 10);
        if (slideIdx === index) {
          slide.classList.add('is-active');
        } else {
          slide.classList.remove('is-active');
        }
      });
    }

    // Open Navigation Menu
    function openMenu() {
      if (isOpen || isAnimating) return;
      isOpen = true;
      isAnimating = true;

      drawer.classList.add('open');
      drawer.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';

      setActivePage();

      if (window.gsap && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        drawer.style.transition = 'none';
        gsap.killTweensOf([drawer, header, navItems, previewFrame, closeBtn]);

        // Master Opening Timeline
        const tl = gsap.timeline({
          onComplete: () => {
            gsap.set(navItems, { clearProps: 'transform' });
            gsap.set([header, previewFrame, closeBtn], { clearProps: 'transform' });
            isAnimating = false;
          }
        });

        tl.fromTo(
          drawer,
          { yPercent: -100 },
          { yPercent: 0, duration: 0.65, ease: 'power3.out' }
        )
          .fromTo(
            header,
            { y: -20, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.45, ease: 'power2.out' },
            '-=0.35'
          )
          .fromTo(
            navItems,
            { y: 32, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.5, stagger: 0.05, ease: 'power2.out' },
            '-=0.35'
          )
          .fromTo(
            previewFrame,
            { scale: 0.94, opacity: 0, y: 15 },
            { scale: 1, opacity: 1, y: 0, duration: 0.55, ease: 'power2.out' },
            '-=0.45'
          )
          .fromTo(
            closeBtn,
            { scale: 0.75, opacity: 0, rotate: -45 },
            { scale: 1, opacity: 1, rotate: 0, duration: 0.45, ease: 'back.out(1.5)' },
            '-=0.45'
          );
      } else {
        isAnimating = false;
      }
    }

    // Close Navigation Menu
    function closeMenu(callback) {
      if (!isOpen || isAnimating) return;
      isAnimating = true;

      if (window.gsap && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        drawer.style.transition = 'none';
        gsap.killTweensOf([drawer, header, navItems, previewFrame, closeBtn]);

        const tl = gsap.timeline({
          onComplete: () => {
            drawer.classList.remove('open');
            drawer.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = '';
            isOpen = false;
            isAnimating = false;
            if (typeof callback === 'function') callback();
          }
        });

        tl.to([navItems, previewFrame], {
          opacity: 0,
          y: -12,
          duration: 0.22,
          ease: 'power2.in'
        }).to(
          drawer,
          {
            yPercent: -100,
            duration: 0.45,
            ease: 'power3.inOut'
          },
          '-=0.08'
        );
      } else {
        drawer.classList.remove('open');
        drawer.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        isOpen = false;
        isAnimating = false;
        if (typeof callback === 'function') callback();
      }
    }

    // Attach Toggle Listeners
    toggleButtons.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (isOpen) {
          closeMenu();
        } else {
          openMenu();
        }
      });
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', (e) => {
        e.preventDefault();
        closeMenu();
      });
    }

    // Nav Item Hover and Click
    navItems.forEach((item) => {
      const idx = parseInt(item.getAttribute('data-index'), 10);

      item.addEventListener('mouseenter', () => {
        switchSlide(idx);
      });

      item.addEventListener('focus', () => {
        switchSlide(idx);
      });

      item.addEventListener('click', (e) => {
        const href = item.getAttribute('href');
        if (href && href.startsWith('#')) {
          e.preventDefault();
          closeMenu(() => {
            const target = document.querySelector(href);
            if (target) {
              target.scrollIntoView({ behavior: 'smooth' });
            }
          });
        } else {
          closeMenu();
        }
      });
    });

    // Close on Escape Key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && isOpen) {
        closeMenu();
      }
    });

    // Close if clicking outside main content areas
    drawer.addEventListener('click', (e) => {
      if (e.target === drawer) {
        closeMenu();
      }
    });

    // 3D Perspective Tilt on Preview Frame (Desktop only)
    if (previewColumn && previewFrame) {
      previewColumn.addEventListener('mousemove', (e) => {
        if (window.matchMedia('(max-width: 991px)').matches) return;

        const rect = previewFrame.getBoundingClientRect();
        const frameX = e.clientX - rect.left;
        const frameY = e.clientY - rect.top;

        const xNorm = (frameX / rect.width) * 2 - 1; // -1 to +1
        const yNorm = (frameY / rect.height) * 2 - 1; // -1 to +1

        const rotateX = -yNorm * 7; // deg
        const rotateY = xNorm * 7; // deg

        previewFrame.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
      });

      previewColumn.addEventListener('mouseleave', () => {
        previewFrame.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
      });
    }

    // Initial state check
    setActivePage();
  }

  // Self-initialize
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initFormaNavDrawer);
  } else {
    initFormaNavDrawer();
  }
})();
