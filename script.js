/* ==========================================================================
   SportsVillage — Interazioni (Vanilla JS)
   ========================================================================== */

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

const prefersReducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;

/* ------------------------------
   Footer year
--------------------------------- */
const yearEl = $("[data-year]");
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

/* ------------------------------
   Header state on scroll
--------------------------------- */
const headerEl = $("[data-header]");
const setHeaderState = () => {
  if (!headerEl) return;
  headerEl.classList.toggle("is-scrolled", window.scrollY > 12);
};
setHeaderState();
window.addEventListener("scroll", setHeaderState, { passive: true });

/* ------------------------------
   Mobile menu (hamburger)
--------------------------------- */
const menuButton = $("[data-menu-button]");
const mobileMenu = $("[data-mobile-menu]");

let previousBodyOverflow = "";
const setMenuOpen = (open) => {
  if (!menuButton || !mobileMenu) return;

  menuButton.setAttribute("aria-expanded", open ? "true" : "false");
  menuButton.setAttribute("aria-label", open ? "Chiudi menu" : "Apri menu");
  mobileMenu.setAttribute("aria-hidden", open ? "false" : "true");
  mobileMenu.classList.toggle("is-open", open);
  menuButton.classList.toggle("is-open", open);

  if (open) {
    previousBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
  } else {
    document.body.style.overflow = previousBodyOverflow;
  }
};

if (menuButton && mobileMenu) {
  menuButton.addEventListener("click", () => {
    const isOpen = mobileMenu.classList.contains("is-open");
    setMenuOpen(!isOpen);
  });

  mobileMenu.addEventListener("click", (e) => {
    const panel = $(".mobile-menu__panel", mobileMenu);
    if (!panel) return;
    if (!panel.contains(e.target)) setMenuOpen(false);
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setMenuOpen(false);
  });

  $$("[data-close-menu]").forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });
}

/* ------------------------------
   Smooth scroll con offset header
--------------------------------- */
const scrollToHash = (hash) => {
  if (!hash || hash === "#") return;
  const target = document.getElementById(hash.replace("#", ""));
  if (!target) return;

  const headerH = headerEl?.getBoundingClientRect().height ?? 0;
  const y = window.scrollY + target.getBoundingClientRect().top - headerH - 10;

  window.scrollTo({
    top: Math.max(0, y),
    behavior: prefersReducedMotion ? "auto" : "smooth",
  });
};

$$('a[href^="#"]').forEach((a) => {
  a.addEventListener("click", (e) => {
    const href = a.getAttribute("href");
    if (!href || href === "#") return;
    if (!document.getElementById(href.replace("#", ""))) return;

    e.preventDefault();
    scrollToHash(href);
    history.pushState(null, "", href);
  });
});

/* ------------------------------
   Reveal allo scroll
--------------------------------- */
const revealEls = $$(".reveal");
if (revealEls.length > 0 && "IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("is-visible"));
}

/* ------------------------------
   Contatori (opzionali)
--------------------------------- */
const counterEls = $$("[data-counter]");
const animateCounter = (wrapper) => {
  const valueEl = $(".stat__number", wrapper);
  const target = Number(wrapper.getAttribute("data-counter") || "0");
  if (!valueEl || !Number.isFinite(target)) return;

  const duration = prefersReducedMotion ? 0 : 950;
  const start = performance.now();

  const tick = (now) => {
    const t = duration === 0 ? 1 : Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - t, 3);
    valueEl.textContent = String(Math.round(target * eased));
    if (t < 1) requestAnimationFrame(tick);
  };

  requestAnimationFrame(tick);
};

if (counterEls.length > 0 && "IntersectionObserver" in window) {
  const ioCounter = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          ioCounter.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.4 }
  );

  counterEls.forEach((el) => ioCounter.observe(el));
}

/* ------------------------------
   Lightbox galleria
--------------------------------- */
const lightbox = $("[data-lightbox]");
const lightboxImg = $("[data-lightbox-img]");
const lightboxCaption = $("[data-lightbox-caption]");
const lightboxPrev = $("[data-lightbox-prev]");
const lightboxNext = $("[data-lightbox-next]");
const lightboxCloseEls = $$("[data-lightbox-close]");
const galleryItems = $$("[data-lightbox-item]");

const galleryData = galleryItems
  .map((btn) => $("img", btn))
  .filter(Boolean)
  .map((img) => ({
    src: img.getAttribute("data-full") || img.currentSrc || img.getAttribute("src") || "",
    alt: img.getAttribute("alt") || "",
  }))
  .filter((x) => x.src);

let activeIndex = 0;
let previousOverflow = "";

const setLightboxOpen = (open) => {
  if (!lightbox) return;
  lightbox.classList.toggle("is-open", open);
  lightbox.setAttribute("aria-hidden", open ? "false" : "true");

  if (open) {
    previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
  } else {
    document.body.style.overflow = previousOverflow;
  }
};

const renderLightbox = () => {
  const item = galleryData[activeIndex];
  if (!item || !lightboxImg) return;

  lightboxImg.setAttribute("src", item.src);
  lightboxImg.setAttribute("alt", item.alt);
  if (lightboxCaption) lightboxCaption.textContent = item.alt;
};

const clampIndex = (idx) => {
  if (galleryData.length === 0) return 0;
  return (idx + galleryData.length) % galleryData.length;
};

const openLightboxAt = (idx) => {
  activeIndex = clampIndex(idx);
  renderLightbox();
  setLightboxOpen(true);

  const closeBtn = $(".lightbox__close", lightbox);
  closeBtn?.focus?.();
};

const stepLightbox = (dir) => openLightboxAt(activeIndex + dir);

galleryItems.forEach((btn) => {
  btn.addEventListener("click", () => {
    const idx = Number(btn.getAttribute("data-index") || "0");
    openLightboxAt(Number.isFinite(idx) ? idx : 0);
  });
});

lightboxCloseEls.forEach((el) => el.addEventListener("click", () => setLightboxOpen(false)));
lightboxPrev?.addEventListener("click", () => stepLightbox(-1));
lightboxNext?.addEventListener("click", () => stepLightbox(1));

window.addEventListener("keydown", (e) => {
  if (!lightbox || !lightbox.classList.contains("is-open")) return;

  if (e.key === "Escape") setLightboxOpen(false);
  if (e.key === "ArrowLeft") stepLightbox(-1);
  if (e.key === "ArrowRight") stepLightbox(1);
});

/* ------------------------------
   Form (solo frontend)
--------------------------------- */
const form = $("[data-contact-form]");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const submitBtn = $('button[type="submit"]', form);
    const previous = submitBtn?.textContent ?? "";
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Inviato (demo)";
    }

    setTimeout(() => {
      form.reset();
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = previous;
      }
    }, 850);
  });
}
