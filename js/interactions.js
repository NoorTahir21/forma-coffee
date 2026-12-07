/**
 * FORMA — Premium Specialty Coffee Shop
 * interactions.js: Navigation, 3D Card Tilt, Category Filtering, Modal Drawer & Cursor
 */

class FormaInteractions {
  constructor() {
    this.initCursor();
    this.initMobileMenu();
    this.initMenuFilter();
    this.initCardTilt();
    this.initProductModal();
    this.initSmoothScroll();
    this.initBackToTop();
    this.initNewsletterForm();
  }

  /* ------------------------------------------------------------------------
     1. Custom Editorial Cursor
     ------------------------------------------------------------------------ */
  initCursor() {
    if (window.matchMedia("(hover: none) and (pointer: coarse)").matches) {
      return;
    }

    const dot = document.querySelector(".custom-cursor-dot");
    const ring = document.querySelector(".custom-cursor-ring");
    if (!dot || !ring) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;

    window.addEventListener(
      "mousemove",
      (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        dot.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
      },
      { passive: true },
    );

    const renderCursor = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      ring.style.transform = `translate(${ringX}px, ${ringY}px)`;
      requestAnimationFrame(renderCursor);
    };
    renderCursor();

    const hoverElements = document.querySelectorAll(
      "a, button, .product-card, .bakery-card-item, .pillar-item, .craft-step-item, input",
    );
    hoverElements.forEach((el) => {
      el.addEventListener("mouseenter", () => {
        ring.classList.add("cursor-hover");
        dot.classList.add("cursor-hover");
      });
      el.addEventListener("mouseleave", () => {
        ring.classList.remove("cursor-hover");
        dot.classList.remove("cursor-hover");
      });
    });
  }

  /* ------------------------------------------------------------------------
     2. Fullscreen Mobile Navigation
     ------------------------------------------------------------------------ */
  initMobileMenu() {
    // If dedicated nav-drawer controller is present, delegate to it
    if (document.querySelector("#formaNavDrawer")) return;

    const toggleBtn = document.querySelector(".mobile-menu-toggle");
    const drawer = document.querySelector(".mobile-nav-drawer");
    const closeBtn = document.querySelector(".drawer-close-btn");
    const links = document.querySelectorAll(".mobile-nav-link");

    if (!toggleBtn || !drawer) return;

    const toggleMenu = () => {
      const isOpen = drawer.classList.contains("open");
      if (isOpen) {
        drawer.classList.remove("open");
        document.body.style.overflow = "";
      } else {
        drawer.classList.add("open");
        document.body.style.overflow = "hidden";
      }
    };

    toggleBtn.addEventListener("click", toggleMenu);

    if (closeBtn) {
      closeBtn.addEventListener("click", () => {
        drawer.classList.remove("open");
        document.body.style.overflow = "";
      });
    }

    links.forEach((link) => {
      link.addEventListener("click", () => {
        drawer.classList.remove("open");
        document.body.style.overflow = "";
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawer.classList.contains("open")) {
        drawer.classList.remove("open");
        document.body.style.overflow = "";
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. Menu Category Filtering (Vanilla JS)
     ------------------------------------------------------------------------ */
  initMenuFilter() {
    const filterButtons = document.querySelectorAll(".filter-btn");
    const productCards = document.querySelectorAll(".product-card");

    if (!filterButtons.length || !productCards.length) return;

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const category = btn.getAttribute("data-filter");

        filterButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        productCards.forEach((card) => {
          const cardCategory = card.getAttribute("data-category");
          if (category === "all" || cardCategory === category) {
            card.style.display = "flex";
            card.style.opacity = "0";
            card.style.transform = "translateY(15px)";
            setTimeout(() => {
              card.style.transition = "opacity 0.4s ease, transform 0.4s ease";
              card.style.opacity = "1";
              card.style.transform = "translateY(0)";
            }, 30);
          } else {
            card.style.display = "none";
          }
        });

        if (typeof ScrollTrigger !== "undefined") {
          ScrollTrigger.refresh();
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     4. Subtle 3D Card Tilt Effect on Hover
     ------------------------------------------------------------------------ */
  initCardTilt() {
    if (window.matchMedia("(hover: none) and (pointer: coarse)").matches) {
      return;
    }

    const tiltCards = document.querySelectorAll(
      ".product-card, .bakery-card-item, .pillar-item",
    );

    tiltCards.forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -6;
        const rotateY = ((x - centerX) / centerX) * 6;

        card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-6px)`;
      });

      card.addEventListener("mouseleave", () => {
        card.style.transform =
          "perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)";
      });
    });
  }

  /* ------------------------------------------------------------------------
     5. Product Details Modal & Quick Order Drawer
     ------------------------------------------------------------------------ */
  initProductModal() {
    const modal = document.querySelector(".modal-overlay");
    const modalClose = document.querySelector(".modal-close-btn");
    const cards = document.querySelectorAll(".product-card");

    if (!modal) return;

    const modalTitle = modal.querySelector(".modal-title");
    const modalCategory = modal.querySelector(".modal-category");
    const modalPrice = modal.querySelector(".modal-price");
    const modalDesc = modal.querySelector(".modal-desc");
    const modalImg = modal.querySelector(".modal-img");
    const modalNotes = modal.querySelector(".modal-notes-val");
    const modalOrigin = modal.querySelector(".modal-origin-val");
    const modalAllergens = modal.querySelector(".modal-allergens-val");
    const addOrderBtn = modal.querySelector(".modal-add-btn");

    cards.forEach((card) => {
      card.addEventListener("click", () => {
        const title = card.querySelector(".product-name")?.textContent || "";
        const price = card.querySelector(".product-price")?.textContent || "";
        const desc = card.querySelector(".product-desc")?.textContent || "";
        const category =
          card.querySelector(".product-category-tag")?.textContent || "";
        const notes = card.querySelector(".taste-notes")?.textContent || "";
        const img = card.querySelector(".product-img-wrap img")?.src || "";
        const origin =
          card.getAttribute("data-origin") || "Artisanal Batch / In-House";
        const allergens =
          card.getAttribute("data-allergens") || "Contains Dairy, Gluten";

        if (modalTitle) modalTitle.textContent = title;
        if (modalPrice) modalPrice.textContent = price;
        if (modalDesc) modalDesc.textContent = desc;
        if (modalCategory) modalCategory.textContent = category;
        if (modalNotes) modalNotes.textContent = notes;
        if (modalOrigin) modalOrigin.textContent = origin;
        if (modalAllergens) modalAllergens.textContent = allergens;
        if (modalImg) modalImg.src = img;

        modal.classList.add("active");
        document.body.style.overflow = "hidden";
      });
    });

    const closeModal = () => {
      modal.classList.remove("active");
      document.body.style.overflow = "";
    };

    if (modalClose) modalClose.addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });

    if (addOrderBtn) {
      addOrderBtn.addEventListener("click", () => {
        closeModal();
        this.showToast("Item added to your morning order");
      });
    }
  }

  /* ------------------------------------------------------------------------
     6. Smooth Scroll Anchors
     ------------------------------------------------------------------------ */
  initSmoothScroll() {
    const anchors = document.querySelectorAll('a[href^="#"]');
    anchors.forEach((anchor) => {
      anchor.addEventListener("click", (e) => {
        const href = anchor.getAttribute("href");
        if (href === "#" || href === "") return;

        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          const targetPos =
            target.getBoundingClientRect().top + window.pageYOffset;
          window.scrollTo({
            top: targetPos,
            behavior: "smooth",
          });
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     7. Back to Top Button
     ------------------------------------------------------------------------ */
  initBackToTop() {
    const btn = document.querySelector(".back-to-top-btn");
    if (btn) {
      btn.addEventListener("click", () => {
        window.scrollTo({
          top: 0,
          behavior: "smooth",
        });
      });
    }
  }

  /* ------------------------------------------------------------------------
     8. Newsletter & Toast Notification
     ------------------------------------------------------------------------ */
  initNewsletterForm() {
    const form = document.querySelector(".newsletter-form");
    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const input = form.querySelector(".newsletter-input");
        if (input && input.value.trim()) {
          input.value = "";
          this.showToast("Welcome to the FORMA Roaster Club.");
        }
      });
    }
  }

  showToast(message) {
    let toast = document.querySelector(".toast-message");
    if (!toast) {
      toast = document.createElement("div");
      toast.className = "toast-message";
      document.body.appendChild(toast);
    }

    toast.innerHTML = `
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M20 6L9 17l-5-5"/>
      </svg>
      <span>${message}</span>
    `;

    toast.classList.add("show");
    setTimeout(() => {
      toast.classList.remove("show");
    }, 3800);
  }
}

// Global hook
window.FormaInteractions = FormaInteractions;
