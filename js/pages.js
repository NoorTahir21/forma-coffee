/**
 * FORMA Specialty Coffee
 * pages.js: Interactions for All Subpages
 * Category filtering, gallery switcher, accordions, quantity controls, cart toast.
 */

(function () {
  "use strict";

  // State Management
  const state = {
    cartCount: 0,
    selectedPack: "single", // 'single' | 'sixpack'
    singlePrice: 6.5,
    sixpackPrice: 36.0,
    quantity: 1,
  };

  document.addEventListener("DOMContentLoaded", () => {
    initSubpageNav();
    initCustomCursor();
    initCategoryFilter();
    initProductGallery();
    initQuantityControls();
    initPackToggle();
    initAccordions();
    initAddToCart();
    initBackToTop();
    initContactForm();
    initFAQSearch();
    initLegalTOC();
  });

  /* --------------------------------------------------------------------------
     1. Navigation & Mobile Drawer
     -------------------------------------------------------------------------- */
  function initSubpageNav() {
    // If dedicated nav-drawer controller is present, delegate to it
    if (document.querySelector("#formaNavDrawer")) return;

    const toggle = document.querySelector(".subpage-menu-toggle");
    const drawer = document.querySelector(".mobile-nav-drawer");
    const closeBtn = document.querySelector(".drawer-close-btn");

    if (!toggle || !drawer) return;

    toggle.addEventListener("click", () => {
      drawer.classList.toggle("open");
    });

    if (closeBtn) {
      closeBtn.addEventListener("click", () => {
        drawer.classList.remove("open");
      });
    }

    // Close when clicking outside drawer links
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawer.classList.contains("open")) {
        drawer.classList.remove("open");
      }
    });
  }

  /* --------------------------------------------------------------------------
     2. Custom Cursor
     -------------------------------------------------------------------------- */
  function initCustomCursor() {
    const dot = document.querySelector(".custom-cursor-dot");
    const ring = document.querySelector(".custom-cursor-ring");
    if (!dot || !ring) return;

    let mouseX = -100,
      mouseY = -100;
    let ringX = -100,
      ringY = -100;

    window.addEventListener("mousemove", (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
    });

    function loop() {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      ring.style.transform = `translate(${ringX}px, ${ringY}px)`;
      requestAnimationFrame(loop);
    }
    loop();

    // Hover scales
    const interactives = document.querySelectorAll(
      "a, button, input, select, .shop-card, .gallery-thumb",
    );
    interactives.forEach((el) => {
      el.addEventListener("mouseenter", () =>
        ring.classList.add("is-hovering"),
      );
      el.addEventListener("mouseleave", () =>
        ring.classList.remove("is-hovering"),
      );
    });
  }

  /* --------------------------------------------------------------------------
     3. Category Filter on Shop Page
     -------------------------------------------------------------------------- */
  function initCategoryFilter() {
    const filterPills = document.querySelectorAll(".filter-pill");
    const cards = document.querySelectorAll(".shop-card");

    if (!filterPills.length || !cards.length) return;

    filterPills.forEach((pill) => {
      pill.addEventListener("click", () => {
        filterPills.forEach((p) => p.classList.remove("is-active"));
        pill.classList.add("is-active");

        const category = pill.dataset.filter;

        cards.forEach((card) => {
          const cardCat = card.dataset.category;
          if (category === "all" || cardCat === category) {
            card.style.display = "flex";
            card.style.opacity = "0";
            card.style.transform = "translateY(12px)";
            setTimeout(() => {
              card.style.transition = "opacity 0.4s ease, transform 0.4s ease";
              card.style.opacity = "1";
              card.style.transform = "translateY(0)";
            }, 30);
          } else {
            card.style.display = "none";
          }
        });
      });
    });
  }

  /* --------------------------------------------------------------------------
     4. Product Single Gallery Switcher
     -------------------------------------------------------------------------- */
  function initProductGallery() {
    const mainImg = document.querySelector(".product-main-view img");
    const thumbs = document.querySelectorAll(".gallery-thumb");

    if (!mainImg || !thumbs.length) return;

    thumbs.forEach((thumb) => {
      thumb.addEventListener("click", () => {
        thumbs.forEach((t) => t.classList.remove("is-active"));
        thumb.classList.add("is-active");

        const newSrc = thumb.dataset.img;
        if (!newSrc || mainImg.src.includes(newSrc)) return;

        mainImg.style.opacity = "0.3";
        mainImg.style.transform = "scale(0.98)";
        setTimeout(() => {
          mainImg.src = newSrc;
          mainImg.style.opacity = "1";
          mainImg.style.transform = "scale(1)";
        }, 180);
      });
    });
  }

  /* --------------------------------------------------------------------------
     5. Quantity Controls
     -------------------------------------------------------------------------- */
  function initQuantityControls() {
    const minusBtn = document.querySelector(".stepper-btn.minus");
    const plusBtn = document.querySelector(".stepper-btn.plus");
    const valueEl = document.querySelector(".stepper-value");

    if (!minusBtn || !plusBtn || !valueEl) return;

    minusBtn.addEventListener("click", () => {
      if (state.quantity > 1) {
        state.quantity--;
        valueEl.textContent = state.quantity;
      }
    });

    plusBtn.addEventListener("click", () => {
      if (state.quantity < 24) {
        state.quantity++;
        valueEl.textContent = state.quantity;
      }
    });
  }

  /* --------------------------------------------------------------------------
     6. Pack Toggle Controls (Single vs 6-Pack)
     -------------------------------------------------------------------------- */
  function initPackToggle() {
    const packBtns = document.querySelectorAll(".pack-toggle-btn");
    const priceDisplay = document.querySelector(".product-current-price");
    const priceNote = document.querySelector(".product-price-note");

    if (!packBtns.length || !priceDisplay) return;

    packBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        packBtns.forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");

        const packType = btn.dataset.pack;
        state.selectedPack = packType;

        if (packType === "sixpack") {
          priceDisplay.textContent = "$36.00";
          if (priceNote)
            priceNote.textContent = "Save $3.00 · $6.00 / bottle · Pack of 6";
        } else {
          priceDisplay.textContent = "$6.50";
          if (priceNote) priceNote.textContent = "Standard 330ml amber bottle";
        }
      });
    });
  }

  /* --------------------------------------------------------------------------
     7. Expandable Information Accordions
     -------------------------------------------------------------------------- */
  function initAccordions() {
    const items = document.querySelectorAll(".accordion-item");
    if (!items.length) return;

    items.forEach((item) => {
      const trigger = item.querySelector(".accordion-trigger");
      if (!trigger) return;

      trigger.addEventListener("click", () => {
        const isOpen = item.classList.contains("is-open");

        // Close other items in the same container for clean accordion flow
        items.forEach((other) => other.classList.remove("is-open"));

        if (!isOpen) {
          item.classList.add("is-open");
        }
      });
    });
  }

  /* --------------------------------------------------------------------------
     8. Add to Cart & Toast System
     -------------------------------------------------------------------------- */
  let toastTimer = null;

  function initAddToCart() {
    const addBtns = document.querySelectorAll(
      ".btn-card-add, .btn-add-to-cart, .modal-add-btn",
    );
    const toast = document.querySelector(".cart-toast");
    const badge = document.querySelector(".cart-badge-count");

    addBtns.forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();

        // Increment cart count
        const qtyToAdd = btn.classList.contains("btn-add-to-cart")
          ? state.quantity
          : 1;
        state.cartCount += qtyToAdd;
        if (badge) badge.textContent = state.cartCount;

        // Determine product name
        let productName = "FORMA Specialty Coffee";
        const card = btn.closest(".shop-card");
        if (card) {
          const title = card.querySelector(".shop-card-title");
          if (title) productName = title.textContent.trim();
        } else {
          const detailTitle = document.querySelector(".product-single-title");
          if (detailTitle) productName = detailTitle.textContent.trim();
        }

        // Show Toast
        if (toast) {
          const msgEl = toast.querySelector(".toast-msg");
          if (msgEl) {
            msgEl.innerHTML = `<strong>Added to Your Order</strong>${productName} (${qtyToAdd}x)`;
          }

          toast.classList.add("is-visible");

          if (toastTimer) clearTimeout(toastTimer);
          toastTimer = setTimeout(() => {
            toast.classList.remove("is-visible");
          }, 3500);
        }

        // Tactile button bounce
        btn.style.transform = "scale(0.95)";
        setTimeout(() => {
          btn.style.transform = "";
        }, 150);
      });
    });
  }

  /* --------------------------------------------------------------------------
     9. Back to Top Smooth Scroll
     -------------------------------------------------------------------------- */
  function initBackToTop() {
    const backBtn = document.querySelector(".back-to-top-btn");
    if (!backBtn) return;

    backBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* --------------------------------------------------------------------------
     10. Interactive Contact Form & Validation
     -------------------------------------------------------------------------- */
  function initContactForm() {
    const form = document.getElementById("contact-form");
    if (!form) return;

    const textarea = form.querySelector('textarea[name="message"]');
    const charCount = form.querySelector(".form-char-count");
    const feedbackBanner = document.querySelector(".form-feedback-banner");
    const submitBtn = form.querySelector(".btn-submit-contact");

    // Message character counter
    if (textarea && charCount) {
      textarea.addEventListener("input", () => {
        charCount.textContent = `${textarea.value.length} / 500 characters`;
      });
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();

      let isValid = true;
      const nameInput = form.querySelector('[name="name"]');
      const emailInput = form.querySelector('[name="email"]');
      const typeSelect = form.querySelector('[name="type"]');
      const subjectInput = form.querySelector('[name="subject"]');
      const msgInput = form.querySelector('[name="message"]');

      // Helper validator
      function validateField(field, condition) {
        if (!field) return;
        const group = field.closest(".form-group");
        if (!group) return;
        if (!condition) {
          group.classList.add("has-error");
          isValid = false;
        } else {
          group.classList.remove("has-error");
        }
      }

      validateField(nameInput, nameInput.value.trim().length >= 2);
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      validateField(emailInput, emailRegex.test(emailInput.value.trim()));
      validateField(typeSelect, typeSelect.value !== "");
      validateField(subjectInput, subjectInput.value.trim().length >= 3);
      validateField(msgInput, msgInput.value.trim().length >= 10);

      if (!isValid) return;

      // Simulate sending
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = `<span>Dispatching Note...</span>`;
      }

      setTimeout(() => {
        if (feedbackBanner) {
          feedbackBanner.classList.add("is-visible");
        }
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = `<span>Dispatch Message</span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>`;
        }
        form.reset();
        if (charCount) charCount.textContent = "0 / 500 characters";

        // Trigger toast
        const toast = document.querySelector(".cart-toast");
        if (toast) {
          const msgEl = toast.querySelector(".toast-msg");
          if (msgEl) {
            msgEl.innerHTML = `<strong>Note Dispatched</strong>Thank you. We typically reply within 24 hours.`;
          }
          toast.classList.add("is-visible");
          setTimeout(() => toast.classList.remove("is-visible"), 4000);
        }
      }, 700);
    });
  }

  /* --------------------------------------------------------------------------
     11. FAQ Search Filtering
     -------------------------------------------------------------------------- */
  function initFAQSearch() {
    const searchInput = document.querySelector(".faq-search-input");
    const items = document.querySelectorAll(
      ".faq-accordion-group .accordion-item",
    );

    if (!searchInput || !items.length) return;

    searchInput.addEventListener("input", (e) => {
      const q = e.target.value.toLowerCase().trim();

      items.forEach((item) => {
        const text = item.textContent.toLowerCase();
        if (text.includes(q)) {
          item.style.display = "";
        } else {
          item.style.display = "none";
        }
      });
    });
  }

  /* --------------------------------------------------------------------------
     12. Legal Page Sticky TOC Spy
     -------------------------------------------------------------------------- */
  function initLegalTOC() {
    const tocLinks = document.querySelectorAll(".toc-link");
    const sections = document.querySelectorAll(".legal-section");

    if (!tocLinks.length || !sections.length) return;

    window.addEventListener("scroll", () => {
      let currentId = "";
      const scrollPos = window.scrollY + 160;

      sections.forEach((sec) => {
        if (sec.offsetTop <= scrollPos) {
          currentId = sec.getAttribute("id");
        }
      });

      if (currentId) {
        tocLinks.forEach((link) => {
          if (link.getAttribute("href") === `#${currentId}`) {
            link.classList.add("is-active");
          } else {
            link.classList.remove("is-active");
          }
        });
      }
    });
  }
})();
