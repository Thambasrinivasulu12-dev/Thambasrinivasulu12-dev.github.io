/**
 * Portfolio Interactive Controller
 * --------------------------------
 * Handles theme toggling, typing animation, scroll reveal,
 * active nav tracking, modals, skill filtering, and contact form.
 */

(function () {
  const THEME_STORAGE_KEY = "portfolio_theme";

  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      toast.hidden = true;
    }, 3200);
  }

  function initThemeToggle() {
    const root = document.documentElement;
    const toggleBtn = document.getElementById("theme-toggle");
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
    const initialTheme = savedTheme === "light" || savedTheme === "dark" ? savedTheme : "dark";
    root.setAttribute("data-theme", initialTheme);

    if (!toggleBtn) return;
    toggleBtn.addEventListener("click", () => {
      const current = root.getAttribute("data-theme");
      const next = current === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      localStorage.setItem(THEME_STORAGE_KEY, next);
      showToast(`Switched to ${next} mode`);
    });
  }

  function initTypingEffect(roles) {
    const target = document.getElementById("typing-role");
    if (!target || !Array.isArray(roles) || roles.length === 0) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      target.textContent = roles[0];
      return;
    }

    let roleIndex = 0;
    let charIndex = roles[0].length;
    let isDeleting = false;

    function tick() {
      const currentWord = roles[roleIndex];

      if (isDeleting) {
        charIndex -= 1;
        target.textContent = currentWord.slice(0, charIndex);
        if (charIndex === 0) {
          isDeleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
          setTimeout(tick, 320);
          return;
        }
        setTimeout(tick, 48);
      } else {
        if (charIndex < currentWord.length) {
          charIndex += 1;
          target.textContent = currentWord.slice(0, charIndex);
          setTimeout(tick, 82);
        } else {
          isDeleting = true;
          setTimeout(tick, 1850);
        }
      }
    }

    // Start deleting after initial pause so "Python Developer." is visible immediately
    setTimeout(() => {
      isDeleting = true;
      tick();
    }, 2000);
  }

  function initMobileMenu() {
    const toggle = document.getElementById("menu-toggle");
    const drawer = document.getElementById("mobile-drawer");
    if (!toggle || !drawer) return;

    function closeDrawer() {
      drawer.hidden = true;
      toggle.setAttribute("aria-expanded", "false");
    }

    toggle.addEventListener("click", () => {
      const isOpen = !drawer.hidden;
      drawer.hidden = isOpen;
      toggle.setAttribute("aria-expanded", String(!isOpen));
    });

    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeDrawer);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !drawer.hidden) {
        closeDrawer();
      }
    });
  }

  function initScrollBehavior() {
    const progressBar = document.getElementById("scroll-progress");
    const navbar = document.getElementById("navbar");
    const backToTop = document.getElementById("back-to-top");
    const navLinks = Array.from(document.querySelectorAll(".nav-link"));
    const sections = Array.from(document.querySelectorAll("main section[id]"));

    function onScroll() {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

      if (progressBar) {
        progressBar.style.width = `${Math.min(100, Math.max(0, progress))}%`;
      }
      if (navbar) {
        navbar.classList.toggle("is-scrolled", scrollTop > 20);
      }
      if (backToTop) {
        backToTop.classList.toggle("is-visible", scrollTop > 420);
      }

      // Active navigation spy
      let activeId = sections[0]?.id || "home";
      const offset = 130;
      for (const sec of sections) {
        if (scrollTop + offset >= sec.offsetTop) {
          activeId = sec.id;
        }
      }
      navLinks.forEach((link) => {
        const href = link.getAttribute("href");
        link.classList.toggle("active", href === `#${activeId}`);
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if (backToTop) {
      backToTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }

  function initScrollReveal() {
    const revealEls = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    revealEls.forEach((el) => observer.observe(el));
  }

  function initModals(components) {
    const projectModal = document.getElementById("project-modal");
    const resumeModal = document.getElementById("resume-modal");
    const previewResumeBtn = document.getElementById("preview-resume-btn");

    function openModal(modal) {
      if (!modal) return;
      modal.hidden = false;
      document.body.style.overflow = "hidden";
    }

    function closeModal(modal) {
      if (!modal) return;
      modal.hidden = true;
      document.body.style.overflow = "";
    }

    if (projectModal) {
      projectModal.addEventListener("click", (event) => {
        if (event.target.hasAttribute("data-close-modal")) {
          closeModal(projectModal);
        }
      });
    }

    if (previewResumeBtn && resumeModal) {
      previewResumeBtn.addEventListener("click", () => openModal(resumeModal));
      resumeModal.addEventListener("click", (event) => {
        if (event.target.hasAttribute("data-close-resume-modal")) {
          closeModal(resumeModal);
        }
      });
    }

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeModal(projectModal);
        closeModal(resumeModal);
      }
    });

    return {
      openProjectModal: (project) => {
        components.renderProjectModal(project);
        openModal(projectModal);
      }
    };
  }

  function initSkillFilters(skills, components) {
    const filterButtons = document.querySelectorAll("[data-skill-filter]");
    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        filterButtons.forEach((b) => {
          b.classList.remove("active");
          b.setAttribute("aria-selected", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-selected", "true");
        const filter = btn.getAttribute("data-skill-filter");
        components.renderSkills(skills, filter);
      });
    });
  }

  function initCopyEmail(email) {
    const copyBtn = document.getElementById("copy-email-btn");
    if (!copyBtn) return;

    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(email);
        copyBtn.textContent = "Copied!";
        showToast("Email address copied to clipboard");
        setTimeout(() => {
          copyBtn.textContent = "Copy";
        }, 1800);
      } catch {
        showToast(`Email: ${email}`);
      }
    });
  }

  function initContactForm(profile) {
    const form = document.getElementById("contact-form");
    if (!form) return;

    const nameInput = document.getElementById("contact-name");
    const emailInput = document.getElementById("contact-email");
    const subjectInput = document.getElementById("contact-subject");
    const messageInput = document.getElementById("contact-message");
    const statusEl = document.getElementById("form-status");

    const errors = {
      name: document.getElementById("error-name"),
      email: document.getElementById("error-email"),
      subject: document.getElementById("error-subject"),
      message: document.getElementById("error-message")
    };

    function clearErrors() {
      Object.values(errors).forEach((node) => {
        if (node) node.textContent = "";
      });
      if (statusEl) statusEl.textContent = "";
    }

    function validate() {
      clearErrors();
      let valid = true;
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!nameInput.value.trim()) {
        errors.name.textContent = "Please enter your name.";
        valid = false;
      }
      if (!emailPattern.test(emailInput.value.trim())) {
        errors.email.textContent = "Please enter a valid email address.";
        valid = false;
      }
      if (!subjectInput.value.trim()) {
        errors.subject.textContent = "Please enter a subject.";
        valid = false;
      }
      if (messageInput.value.trim().length < 10) {
        errors.message.textContent = "Please write a message (at least 10 characters).";
        valid = false;
      }

      return valid;
    }

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (!validate()) return;

      const payload = {
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        subject: subjectInput.value.trim(),
        message: messageInput.value.trim()
      };

      if (profile.formEndpoint) {
        try {
          const response = await fetch(profile.formEndpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify(payload)
          });
          if (!response.ok) throw new Error("Submission failed");
          form.reset();
          statusEl.textContent = "Thank you! Your message has been sent.";
          showToast("Message sent successfully!");
          return;
        } catch {
          // Fall back to mailto draft if endpoint fails
        }
      }

      const mailtoBody = `Hi ${profile.fullName},\n\nFrom: ${payload.name} (${payload.email})\n\n${payload.message}`;
      const mailtoUrl = `mailto:${encodeURIComponent(profile.email)}?subject=${encodeURIComponent(
        payload.subject
      )}&body=${encodeURIComponent(mailtoBody)}`;

      window.location.href = mailtoUrl;
      statusEl.textContent = `Opening your email client to send "${payload.subject}".`;
      showToast("Prepared email draft in your mail client!");
      form.reset();
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    const data = window.PORTFOLIO_DATA;
    const components = window.PortfolioComponents;
    if (!data || !components) return;

    // Bind profile info & render dynamic sections
    components.bindProfileData(data.profile);
    components.renderAboutHighlights(data.aboutHighlights);
    components.renderSkills(data.skills, "all");

    const modalController = initModals(components);
    components.renderProjects(data.projects, modalController.openProjectModal);
    components.renderEducation(data.education);
    components.renderExperienceAndCerts(data.internships, data.certifications);

    // Initialize interactive features
    initThemeToggle();
    initTypingEffect(data.profile.typingRoles);
    initSkillFilters(data.skills, components);
    initMobileMenu();
    initScrollReveal();
    initScrollBehavior();
    initCopyEmail(data.profile.email);
    initContactForm(data.profile);

    const yearEl = document.getElementById("current-year");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  });
})();
