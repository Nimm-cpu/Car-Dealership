// ============================================================
//  Victorline Motors Mombasa — contact.js
//  Interactions:
//   1. Real-time form validation with inline feedback
//   2. Form submission — sends enquiry via WhatsApp
//   3. Scroll-triggered fade-in for contact blocks
//   4. Info card entrance animations
//   5. Character counter on message textarea
//   6. Input focus effects & field completion checkmarks
// ============================================================

(function () {
  "use strict";

  const WA_NUMBER = "254723909723";

  // ─────────────────────────────────────────────────────────
  //  UTILITIES
  // ─────────────────────────────────────────────────────────

  function $(sel, ctx) {
    return (ctx || document).querySelector(sel);
  }

  function $$(sel, ctx) {
    return Array.from((ctx || document).querySelectorAll(sel));
  }

  function isEmpty(val) {
    return !val || val.trim() === "";
  }

  function isValidEmail(val) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim());
  }

  function isValidPhone(val) {
    // Accepts Kenyan formats: 07xx, +2547xx, 2547xx
    return /^(\+?254|0)[17]\d{8}$/.test(val.replace(/\s/g, ""));
  }


  // ─────────────────────────────────────────────────────────
  //  1. REAL-TIME FORM VALIDATION
  // ─────────────────────────────────────────────────────────

  /**
   * Show an error message below a field
   */
  function showError(field, msg) {
    clearError(field);
    field.classList.add("field-error");
    field.classList.remove("field-success");

    const err = document.createElement("span");
    err.className  = "field-msg field-msg--error";
    err.textContent = msg;
    field.parentNode.appendChild(err);
  }

  /**
   * Show a success tick on a field
   */
  function showSuccess(field) {
    clearError(field);
    field.classList.remove("field-error");
    field.classList.add("field-success");

    const ok = document.createElement("span");
    ok.className  = "field-msg field-msg--ok";
    ok.textContent = "✓";
    field.parentNode.appendChild(ok);
  }

  /**
   * Remove any existing feedback from a field
   */
  function clearError(field) {
    const existing = field.parentNode.querySelector(".field-msg");
    if (existing) existing.remove();
    field.classList.remove("field-error", "field-success");
  }

  /**
   * Validate a single field — returns true if valid
   */
  function validateField(field) {
    const id  = field.id;
    const val = field.value;

    if (id === "name") {
      if (isEmpty(val)) {
        showError(field, "Please enter your full name.");
        return false;
      }
      if (val.trim().length < 2) {
        showError(field, "Name must be at least 2 characters.");
        return false;
      }
      showSuccess(field);
      return true;
    }

    if (id === "phone") {
      if (!isEmpty(val) && !isValidPhone(val)) {
        showError(field, "Enter a valid Kenyan number e.g. 0712 345 678.");
        return false;
      }
      if (!isEmpty(val)) showSuccess(field);
      return true;
    }

    if (id === "email") {
      if (!isEmpty(val) && !isValidEmail(val)) {
        showError(field, "Please enter a valid email address.");
        return false;
      }
      if (!isEmpty(val)) showSuccess(field);
      return true;
    }

    if (id === "message") {
      if (isEmpty(val)) {
        showError(field, "Please write a short message.");
        return false;
      }
      if (val.trim().length < 10) {
        showError(field, "Message is too short — tell us a bit more.");
        return false;
      }
      showSuccess(field);
      return true;
    }

    return true;
  }

  /**
   * Attach blur-time validation to all form fields
   */
  function attachValidation(form) {
    const fields = $$("input, select, textarea", form);

    fields.forEach((field) => {
      // Validate on blur (leaving the field)
      field.addEventListener("blur", () => validateField(field));

      // Clear error as user types / changes
      field.addEventListener("input", () => {
        if (field.classList.contains("field-error")) {
          clearError(field);
        }
      });

      field.addEventListener("change", () => {
        if (field.classList.contains("field-error")) {
          clearError(field);
        }
      });
    });
  }


  // ─────────────────────────────────────────────────────────
  //  2. FORM SUBMISSION — WhatsApp redirect
  //  Validates all fields, builds a formatted WA message,
  //  opens WhatsApp and shows a success banner in the page.
  // ─────────────────────────────────────────────────────────

  function buildWhatsAppMessage(data) {
    const lines = [
      `👋 *New Enquiry — Victorline Motors*`,
      ``,
      `*Name:* ${data.name}`,
      data.phone    ? `*Phone:* ${data.phone}`       : null,
      data.email    ? `*Email:* ${data.email}`       : null,
      data.interest ? `*Interest:* ${data.interest}` : null,
      ``,
      `*Message:*`,
      data.message,
    ];
    return lines.filter((l) => l !== null).join("\n");
  }

  function showFormSuccess(form) {
    // Hide form
    form.style.transition = "opacity 0.4s ease, transform 0.4s ease";
    form.style.opacity    = "0";
    form.style.transform  = "translateY(10px)";

    setTimeout(() => {
      form.style.display = "none";

      const successEl = document.createElement("div");
      successEl.className = "form-success-msg";
      successEl.innerHTML = `
        <div class="form-success-icon"><i class="fab fa-whatsapp"></i></div>
        <h3>Message Sent!</h3>
        <p>Your enquiry has been forwarded to WhatsApp. Victor will get back to you shortly. 🚗</p>
        <button class="form-success-reset" type="button">Send Another Enquiry</button>
      `;

      form.parentNode.insertBefore(successEl, form.nextSibling);

      // Animate success card in
      requestAnimationFrame(() => {
        successEl.style.opacity   = "0";
        successEl.style.transform = "translateY(16px)";
        successEl.style.transition = "opacity 0.5s ease, transform 0.5s ease";
        requestAnimationFrame(() => {
          successEl.style.opacity   = "1";
          successEl.style.transform = "translateY(0)";
        });
      });

      // Reset button
      successEl.querySelector(".form-success-reset").addEventListener("click", () => {
        successEl.remove();
        form.reset();
        $$(".field-msg", form).forEach((el) => el.remove());
        $$("input, select, textarea", form).forEach((el) => {
          el.classList.remove("field-error", "field-success");
        });
        form.style.display  = "";
        form.style.opacity  = "1";
        form.style.transform = "translateY(0)";
      });
    }, 400);
  }

  function attachFormSubmit(form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      // Validate all required fields
      const nameField    = $("#name",     form);
      const messageField = $("#message",  form);
      const phoneField   = $("#phone",    form);
      const emailField   = $("#email",    form);

      const validName    = validateField(nameField);
      const validPhone   = validateField(phoneField);
      const validEmail   = validateField(emailField);
      const validMessage = validateField(messageField);

      if (!validName || !validPhone || !validEmail || !validMessage) {
        // Scroll to first error
        const firstError = $(".field-error", form);
        if (firstError) {
          firstError.scrollIntoView({ behavior: "smooth", block: "center" });
          firstError.focus();
        }
        return;
      }

      // Build data object
      const data = {
        name:     nameField.value.trim(),
        phone:    phoneField.value.trim(),
        email:    emailField.value.trim(),
        interest: ($("#interest", form) || {}).value || "",
        message:  messageField.value.trim(),
      };

      // Open WhatsApp
      const waMsg = buildWhatsAppMessage(data);
      const waURL = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(waMsg)}`;
      window.open(waURL, "_blank", "noopener,noreferrer");

      // Show success state
      showFormSuccess(form);
    });
  }


  // ─────────────────────────────────────────────────────────
  //  3. CHARACTER COUNTER ON TEXTAREA
  // ─────────────────────────────────────────────────────────

  function attachCharCounter(textarea) {
    if (!textarea) return;

    const MAX = 500;
    const counter = document.createElement("span");
    counter.className = "char-counter";
    counter.textContent = `0 / ${MAX}`;
    textarea.parentNode.appendChild(counter);

    textarea.addEventListener("input", () => {
      const len = textarea.value.length;
      counter.textContent = `${len} / ${MAX}`;

      counter.classList.remove("char-warn", "char-limit");
      if (len > MAX * 0.85) counter.classList.add("char-warn");
      if (len >= MAX)        counter.classList.add("char-limit");

      if (len >= MAX) {
        textarea.value = textarea.value.substring(0, MAX);
      }
    });
  }


  // ─────────────────────────────────────────────────────────
  //  4. SCROLL-TRIGGERED FADE-IN FOR CONTACT BLOCKS
  // ─────────────────────────────────────────────────────────

  const CONTACT_FADE_SELECTORS = [
    "#contact .contact-label",
    "#contact .contact-info-card",
    "#contact .contact-wa-banner",
    "#contact .contact-form-wrap",
    "#contact .contact-social",
    "#contact .map-wrap",
  ].join(", ");

  function initContactFadeIns() {
    const blocks = $$(CONTACT_FADE_SELECTORS);
    if (!blocks.length) return;

    blocks.forEach((el, i) => {
      el.style.opacity    = "0";
      el.style.transform  = "translateY(20px)";
      el.style.transition = `opacity 0.6s ease ${i * 0.07}s, transform 0.6s ease ${i * 0.07}s`;
      el.style.willChange = "opacity, transform";
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          el.style.opacity   = "1";
          el.style.transform = "translateY(0)";
          observer.unobserve(el);
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -20px 0px" }
    );

    blocks.forEach((el) => observer.observe(el));
  }


  // ─────────────────────────────────────────────────────────
  //  5. INFO CARD ENTRANCE — staggered slide-in from left
  // ─────────────────────────────────────────────────────────

  function initCardEntrance() {
    const cards = $$("#contact .contact-info-card");
    if (!cards.length) return;

    cards.forEach((card) => {
      card.style.opacity   = "0";
      card.style.transform = "translateX(-16px)";
      card.style.transition = "opacity 0.5s ease, transform 0.5s ease";
    });

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;

        cards.forEach((card, i) => {
          setTimeout(() => {
            card.style.opacity   = "1";
            card.style.transform = "translateX(0)";
          }, i * 110);
        });

        observer.disconnect();
      },
      { threshold: 0.2 }
    );

    const grid = $("#contact .contact-info-cards");
    if (grid) observer.observe(grid);
  }


  // ─────────────────────────────────────────────────────────
  //  6. PHONE NUMBER FORMATTER
  //  Auto-formats Kenyan numbers as user types: 0712 345 678
  // ─────────────────────────────────────────────────────────

  function attachPhoneFormatter(phoneInput) {
    if (!phoneInput) return;

    phoneInput.addEventListener("input", (e) => {
      let val = e.target.value.replace(/\D/g, ""); // digits only

      // Format: 0712 345 678 (local) or leave +254... as-is
      if (val.startsWith("0") && val.length <= 10) {
        val = val.replace(/^(\d{4})(\d{0,3})(\d{0,3})$/, (_, a, b, c) =>
          [a, b, c].filter(Boolean).join(" ")
        );
      }

      e.target.value = val.startsWith("254") || val.startsWith("+254")
        ? e.target.value // leave international format alone
        : val;
    });
  }


  // ─────────────────────────────────────────────────────────
  //  7. INJECT DYNAMIC CSS for validation states & success
  // ─────────────────────────────────────────────────────────

  function injectStyles() {
    if (document.getElementById("contact-js-styles")) return;

    const style = document.createElement("style");
    style.id = "contact-js-styles";
    style.textContent = `
      /* Field states */
      #contact input.field-error,
      #contact select.field-error,
      #contact textarea.field-error {
        border-color: #e05252 !important;
        box-shadow: 0 0 0 3px rgba(224,82,82,0.12) !important;
      }
      #contact input.field-success,
      #contact select.field-success,
      #contact textarea.field-success {
        border-color: #25d366 !important;
        box-shadow: 0 0 0 3px rgba(37,211,102,0.1) !important;
      }

      /* Inline feedback messages */
      .field-msg {
        display: block;
        font-family: 'DM Sans', sans-serif;
        font-size: 0.7rem;
        margin-top: 0.3rem;
        letter-spacing: 0.02em;
      }
      .field-msg--error { color: #e05252; }
      .field-msg--ok    { color: #25d366; font-weight: 600; }

      /* Character counter */
      .char-counter {
        display: block;
        text-align: right;
        font-family: 'DM Sans', sans-serif;
        font-size: 0.68rem;
        color: #5c6478;
        margin-top: 0.3rem;
        letter-spacing: 0.04em;
        transition: color 0.3s ease;
      }
      .char-counter.char-warn  { color: #e8a84c; }
      .char-counter.char-limit { color: #e05252; font-weight: 600; }

      /* Form success card */
      .form-success-msg {
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
        gap: 0.75rem;
        padding: 2rem 1.5rem;
        background: #1e2230;
        border: 1px solid rgba(37,211,102,0.25);
        border-radius: 18px;
        margin-top: 0.5rem;
        position: relative;
        overflow: hidden;
      }
      .form-success-msg::before {
        content: '';
        position: absolute;
        top: 0; left: 0; right: 0;
        height: 2px;
        background: linear-gradient(90deg, transparent, #25d366, transparent);
      }
      .form-success-icon {
        width: 3.5rem;
        height: 3.5rem;
        border-radius: 50%;
        background: rgba(37,211,102,0.12);
        border: 1px solid rgba(37,211,102,0.3);
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 1.6rem;
        color: #25d366;
      }
      .form-success-msg h3 {
        font-family: 'Playfair Display', serif;
        font-size: 1.2rem;
        color: #f0ece2;
        margin: 0;
        border: none;
      }
      .form-success-msg p {
        font-family: 'DM Sans', sans-serif;
        font-size: 0.85rem;
        color: #9ea8bb;
        margin: 0;
        line-height: 1.65;
      }
      .form-success-reset {
        margin-top: 0.5rem;
        padding: 0.6rem 1.4rem;
        background: transparent;
        border: 1px solid rgba(201,168,76,0.3);
        border-radius: 10px;
        color: #c9a84c;
        font-family: 'DM Sans', sans-serif;
        font-size: 0.8rem;
        font-weight: 600;
        letter-spacing: 0.05em;
        cursor: pointer;
        transition: background 0.3s ease, border-color 0.3s ease;
      }
      .form-success-reset:hover {
        background: rgba(201,168,76,0.08);
        border-color: #c9a84c;
      }
    `;

    document.head.appendChild(style);
  }


  // ─────────────────────────────────────────────────────────
  //  INIT — wire everything up
  // ─────────────────────────────────────────────────────────

  let contactReady = false;

  function initContact() {
    if (contactReady) return;
    contactReady = true;

    injectStyles();

    setTimeout(() => {
      const form = document.getElementById("contactForm");

      if (form) {
        attachValidation(form);
        attachFormSubmit(form);
        attachCharCounter($("#message", form));
        attachPhoneFormatter($("#phone", form));
      }

      initContactFadeIns();
      initCardEntrance();
    }, 180);
  }


  // ─────────────────────────────────────────────────────────
  //  DIMENSION TEMPLATE INTEGRATION
  //  Watch for #contact becoming active in the nav
  // ─────────────────────────────────────────────────────────

  function watchForContact() {
    const article = document.getElementById("contact");
    if (!article) return;

    if (article.classList.contains("active")) {
      initContact();
      return;
    }

    const observer = new MutationObserver(() => {
      if (article.classList.contains("active")) {
        initContact();
        observer.disconnect();
      }
    });

    observer.observe(article, {
      attributes: true,
      attributeFilter: ["class", "style"],
    });
  }

  // ── Entry point ──
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", watchForContact);
  } else {
    watchForContact();
  }

})();