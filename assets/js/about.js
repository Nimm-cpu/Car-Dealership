// ============================================================
//  Victorline Motors Mombasa — about.js
//  Interactions:
//   1. Animated number counters (stats)
//   2. Scroll-triggered fade-in for section blocks
//   3. Staggered reveal for Why Choose Us list items
// ============================================================

(function () {
  "use strict";

  // ─────────────────────────────────────────────────────────
  //  1. ANIMATED NUMBER COUNTERS
  //  Counts up to the target number when the stat enters view
  // ─────────────────────────────────────────────────────────

  /**
   * Easing: ease-out cubic — fast start, slow finish
   */
  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  /**
   * Animate a single stat element from 0 → target
   * @param {HTMLElement} el       - the <strong> element
   * @param {number}      target   - end number
   * @param {string}      suffix   - e.g. "+" or ""
   * @param {number}      duration - ms
   */
  function animateCounter(el, target, suffix, duration) {
    const startTime = performance.now();

    function tick(now) {
      const elapsed  = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased    = easeOutCubic(progress);
      const current  = Math.round(eased * target);

      el.textContent = current + suffix;

      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        el.textContent = target + suffix; // ensure exact final value
      }
    }

    requestAnimationFrame(tick);
  }

  /**
   * Parse a stat element's text to extract number + suffix
   * e.g. "100+" → { value: 100, suffix: "+" }
   *      "10+"  → { value: 10,  suffix: "+" }
   */
  function parseStatText(text) {
    const match = text.trim().match(/^(\d+)(\D*)$/);
    if (!match) return { value: 0, suffix: "" };
    return { value: parseInt(match[1], 10), suffix: match[2] };
  }

  /**
   * Initialise counters — observe each .stat element,
   * fire the animation once when it enters the viewport.
   */
  function initCounters() {
    const stats = document.querySelectorAll("#about .stat strong");
    if (!stats.length) return;

    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const el             = entry.target;
          const { value, suffix } = parseStatText(el.dataset.target || el.textContent);

          // Store original so we can re-use on re-entry (optional)
          if (!el.dataset.target) {
            el.dataset.target = el.textContent.trim();
          }

          // Stagger based on sibling index
          const statEl  = el.closest(".stat");
          const siblings = Array.from(statEl.parentElement.children);
          const index    = siblings.indexOf(statEl);
          const delay    = index * 150; // 150ms between each counter

          setTimeout(() => animateCounter(el, value, suffix, 1800), delay);

          counterObserver.unobserve(el);
        });
      },
      { threshold: 0.5 }
    );

    stats.forEach((el) => counterObserver.observe(el));
  }


  // ─────────────────────────────────────────────────────────
  //  2. SCROLL-TRIGGERED FADE-IN FOR SECTION BLOCKS
  //  Each major block in #about fades + slides up into view
  // ─────────────────────────────────────────────────────────

  /**
   * Elements to animate — in document order.
   * We select them broadly so new blocks added to the HTML
   * are automatically picked up.
   */
  const FADE_SELECTORS = [
    "#about .about-image-wrap",
    "#about .about-label",
    "#about .about-lead",
    "#about .about-body",
    "#about .about-badges",
    "#about .about-divider",
    "#about .about-stats",
    "#about .about-why",
    "#about .about-location",
  ].join(", ");

  function initFadeIns() {
    const blocks = document.querySelectorAll(FADE_SELECTORS);
    if (!blocks.length) return;

    // Set initial hidden state via inline style
    // (keeps CSS clean — no extra class needed at page load)
    blocks.forEach((el, i) => {
      el.style.opacity    = "0";
      el.style.transform  = "translateY(22px)";
      el.style.transition = `opacity 0.65s ease ${i * 0.04}s, transform 0.65s ease ${i * 0.04}s`;
      el.style.willChange = "opacity, transform";
    });

    const fadeObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const el = entry.target;
          el.style.opacity   = "1";
          el.style.transform = "translateY(0)";

          fadeObserver.unobserve(el);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    blocks.forEach((el) => fadeObserver.observe(el));
  }


  // ─────────────────────────────────────────────────────────
  //  3. STAGGERED REVEAL — WHY CHOOSE US LIST ITEMS
  //  Each row slides in from the left one after the other
  // ─────────────────────────────────────────────────────────

  function initWhyReveal() {
    const items = document.querySelectorAll("#about .about-why-item");
    if (!items.length) return;

    // Initial hidden state
    items.forEach((item) => {
      item.style.opacity   = "0";
      item.style.transform = "translateX(-20px)";
      item.style.transition = "opacity 0.55s ease, transform 0.55s ease";
    });

    const whyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          // Reveal all items with a stagger when the container enters view
          items.forEach((item, i) => {
            setTimeout(() => {
              item.style.opacity   = "1";
              item.style.transform = "translateX(0)";
            }, i * 120);
          });

          whyObserver.disconnect(); // fire once only
        });
      },
      { threshold: 0.2 }
    );

    // Observe the container, not each item individually
    const container = document.querySelector("#about .about-why");
    if (container) whyObserver.observe(container);
  }


  // ─────────────────────────────────────────────────────────
  //  BADGE HOVER — subtle icon spin on hover
  // ─────────────────────────────────────────────────────────
  function initBadgeEffects() {
    const badges = document.querySelectorAll("#about .badge");
    badges.forEach((badge) => {
      const icon = badge.querySelector("i");
      if (!icon) return;

      badge.addEventListener("mouseenter", () => {
        icon.style.transition  = "transform 0.4s cubic-bezier(0.34,1.56,0.64,1)";
        icon.style.transform   = "rotate(15deg) scale(1.2)";
      });

      badge.addEventListener("mouseleave", () => {
        icon.style.transform = "rotate(0deg) scale(1)";
      });
    });
  }


  // ─────────────────────────────────────────────────────────
  //  STAT HOVER — number re-counts on hover (easter egg)
  // ─────────────────────────────────────────────────────────
  function initStatHover() {
    const stats = document.querySelectorAll("#about .stat");
    stats.forEach((stat) => {
      const strong = stat.querySelector("strong");
      if (!strong || !strong.dataset.target) return;

      let hovered = false;
      stat.addEventListener("mouseenter", () => {
        if (hovered) return;
        hovered = true;
        const { value, suffix } = parseStatText(strong.dataset.target);
        animateCounter(strong, value, suffix, 900);
        setTimeout(() => { hovered = false; }, 1000);
      });
    });
  }


  // ─────────────────────────────────────────────────────────
  //  DIMENSION TEMPLATE INTEGRATION
  //  #about is hidden until the user clicks "About" in nav.
  //  We watch for it becoming active, then initialise.
  // ─────────────────────────────────────────────────────────
  let aboutReady = false;

  function initAbout() {
    if (aboutReady) return;
    aboutReady = true;

    // Small delay so Dimension finishes its CSS transition
    // before we measure element positions
    setTimeout(() => {
      initFadeIns();
      initWhyReveal();
      initCounters();
      initBadgeEffects();
      initStatHover();
    }, 180);
  }

  function watchForAbout() {
    const article = document.getElementById("about");
    if (!article) return;

    // Already active on page load
    if (article.classList.contains("active")) {
      initAbout();
      return;
    }

    const observer = new MutationObserver(() => {
      if (article.classList.contains("active")) {
        initAbout();
        observer.disconnect();
      }
    });

    observer.observe(article, {
      attributes: true,
      attributeFilter: ["class", "style"],
    });
  }

  // ─── Entry point ───────────────────────────────────────
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", watchForAbout);
  } else {
    watchForAbout();
  }

})();