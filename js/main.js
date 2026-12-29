(() => {
  "use strict";

  // Automatisch actueel copyrightjaar
  const yearEl = document.getElementById("copyright-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Mobiel hamburger-menu
  const menuToggle = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  const iconOpen = document.getElementById("menu-icon-open");
  const iconClose = document.getElementById("menu-icon-close");

  function setMenuOpen(isOpen) {
    if (!menuToggle || !mobileMenu || !iconOpen || !iconClose) return;
    mobileMenu.classList.toggle("hidden", !isOpen);
    iconOpen.classList.toggle("hidden", isOpen);
    iconClose.classList.toggle("hidden", !isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Menu sluiten" : "Menu openen");
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
      const currentlyOpen = menuToggle.getAttribute("aria-expanded") === "true";
      setMenuOpen(!currentlyOpen);
    });

    mobileMenu.querySelectorAll(".mobile-nav-link").forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });
  }

  // E-mailadres kopiëren naar klembord
  const copyEmailBtn = document.getElementById("copy-email-btn");
  const copyEmailLabel = document.getElementById("copy-email-label");
  const copyEmailStatus = document.getElementById("copy-email-status");

  if (copyEmailBtn && copyEmailLabel) {
    let resetTimer;
    copyEmailBtn.addEventListener("click", async () => {
      const email = copyEmailBtn.getAttribute("data-copy-email");
      if (!email) return;

      try {
        await navigator.clipboard.writeText(email);
      } catch {
        const tempInput = document.createElement("input");
        tempInput.value = email;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand("copy");
        document.body.removeChild(tempInput);
      }

      copyEmailLabel.textContent = "Gekopieerd!";
      copyEmailBtn.classList.add("border-emerald-300", "bg-emerald-50", "text-emerald-700");
      if (copyEmailStatus) {
        copyEmailStatus.textContent = `${email} is gekopieerd naar het klembord.`;
      }

      window.clearTimeout(resetTimer);
      resetTimer = window.setTimeout(() => {
        copyEmailLabel.textContent = "Kopieer";
        copyEmailBtn.classList.remove("border-emerald-300", "bg-emerald-50", "text-emerald-700");
        if (copyEmailStatus) copyEmailStatus.textContent = "";
      }, 2000);
    });
  }

  // Actieve navigatielink highlighten tijdens scrollen
  const navLinks = document.querySelectorAll('header nav a.nav-link[href^="#"], #mobile-menu a.mobile-nav-link[href^="#"]');
  const observedSections = document.querySelectorAll("main section[id]");

  if (navLinks.length > 0 && observedSections.length > 0 && "IntersectionObserver" in window) {
    function setActiveLink(sectionId) {
      navLinks.forEach((link) => {
        const isActive = link.getAttribute("href") === `#${sectionId}`;
        link.classList.toggle("text-brand-accent", isActive);
        link.classList.toggle("font-semibold", isActive);
        link.classList.toggle("text-text-body", !isActive);
        if (isActive) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveLink(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    observedSections.forEach((section) => observer.observe(section));
  }

  // Automatische voorselectie in het contactformulier vanuit pakketknoppen
  const onderwerpSelect = document.getElementById("onderwerp");
  const berichtTextarea = document.getElementById("bericht");
  const naamVeld = document.getElementById("naam");

  document.querySelectorAll("[data-subject]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const subject = trigger.getAttribute("data-subject");
      const prefill = trigger.getAttribute("data-prefill");

      if (onderwerpSelect && subject) {
        onderwerpSelect.value = subject;
      }
      if (berichtTextarea && prefill && !berichtTextarea.value.trim()) {
        berichtTextarea.value = prefill;
      }
      // Geef browser even tijd om naar #contact te scrollen en focus daarna op naam
      window.setTimeout(() => {
        naamVeld?.focus({ preventScroll: true });
      }, 350);
    });
  });

  // Client-side validatie + bevestiging voor contactformulier
  const form = document.getElementById("contact-form");
  const successBox = document.getElementById("form-success");
  const resetBtn = document.getElementById("form-reset");

  function setFieldError(input, errorEl, message) {
    if (!input || !errorEl) return;
    if (message) {
      input.setAttribute("aria-invalid", "true");
      input.setAttribute("aria-describedby", errorEl.id);
      errorEl.textContent = message;
      errorEl.classList.remove("hidden");
    } else {
      input.removeAttribute("aria-invalid");
      input.removeAttribute("aria-describedby");
      errorEl.textContent = "";
      errorEl.classList.add("hidden");
    }
  }

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
  }

  if (form && successBox) {
    const naamInput = document.getElementById("naam");
    const emailInput = document.getElementById("email");
    const berichtInput = document.getElementById("bericht");
    const naamError = document.getElementById("naam-error");
    const emailError = document.getElementById("email-error");
    const berichtError = document.getElementById("bericht-error");

    function validateField(input) {
      if (!input) return true;
      const value = input.value.trim();

      if (input === naamInput) {
        if (!value) {
          setFieldError(naamInput, naamError, "Vul je naam in.");
          return false;
        }
        setFieldError(naamInput, naamError, "");
        return true;
      }

      if (input === emailInput) {
        if (!value) {
          setFieldError(emailInput, emailError, "Vul je e-mailadres in.");
          return false;
        }
        if (!isValidEmail(value)) {
          setFieldError(emailInput, emailError, "Vul een geldig e-mailadres in.");
          return false;
        }
        setFieldError(emailInput, emailError, "");
        return true;
      }

      if (input === berichtInput) {
        if (!value) {
          setFieldError(berichtInput, berichtError, "Schrijf kort waar we je mee kunnen helpen.");
          return false;
        }
        setFieldError(berichtInput, berichtError, "");
        return true;
      }

      return true;
    }

    [naamInput, emailInput, berichtInput].forEach((input) => {
      if (!input) return;
      input.addEventListener("blur", () => validateField(input));
      input.addEventListener("input", () => {
        if (input.getAttribute("aria-invalid") === "true") {
          validateField(input);
        }
      });
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      // Honeypot check tegen spambots
      const honeypot = document.getElementById("website");
      if (honeypot && honeypot.value.trim() !== "") {
        form.classList.add("hidden");
        successBox.classList.remove("hidden");
        return;
      }

      const validNaam = validateField(naamInput);
      const validEmail = validateField(emailInput);
      const validBericht = validateField(berichtInput);

      if (!validNaam) {
        naamInput?.focus();
        return;
      }
      if (!validEmail) {
        emailInput?.focus();
        return;
      }
      if (!validBericht) {
        berichtInput?.focus();
        return;
      }

      // Simuleer directe verzending (koppel desgewenst een echte fetch naar Formspree / API)
      form.classList.add("hidden");
      successBox.classList.remove("hidden");
      successBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        form.reset();
        setFieldError(naamInput, naamError, "");
        setFieldError(emailInput, emailError, "");
        setFieldError(berichtInput, berichtError, "");
        successBox.classList.add("hidden");
        form.classList.remove("hidden");
        naamInput?.focus();
      });
    }
  }

  // Modals voor Privacyverklaring en Algemene voorwaarden
  let lastFocusedElement = null;

  function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    lastFocusedElement = document.activeElement;
    modal.classList.remove("hidden");
    modal.classList.add("flex");
    document.body.classList.add("overflow-hidden");
    const closeBtn = modal.querySelector("[data-modal-close]");
    closeBtn?.focus();
  }

  function closeModal(modal) {
    if (!modal) return;
    modal.classList.add("hidden");
    modal.classList.remove("flex");
    document.body.classList.remove("overflow-hidden");
    if (lastFocusedElement instanceof HTMLElement) {
      lastFocusedElement.focus();
    }
  }

  document.querySelectorAll("[data-modal-open]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const targetId = trigger.getAttribute("data-modal-open");
      if (targetId) openModal(targetId);
    });
  });

  document.querySelectorAll("[data-modal-close]").forEach((closeBtn) => {
    closeBtn.addEventListener("click", () => {
      const modal = closeBtn.closest('[role="dialog"]');
      closeModal(modal);
    });
  });

  document.querySelectorAll('[role="dialog"]').forEach((modal) => {
    modal.addEventListener("click", (event) => {
      if (event.target === modal) closeModal(modal);
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    const openDialog = document.querySelector('[role="dialog"].flex');
    if (openDialog) {
      closeModal(openDialog);
      return;
    }
    if (menuToggle?.getAttribute("aria-expanded") === "true") {
      setMenuOpen(false);
    }
  });
})();
