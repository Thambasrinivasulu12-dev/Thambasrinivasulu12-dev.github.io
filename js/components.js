/**
 * Reusable UI Component Renderers
 * -------------------------------
 * Renders dynamic portfolio sections from window.PORTFOLIO_DATA
 * using safe DOM creation (no untrusted raw HTML injection).
 */

(function () {
  const ICONS = {
    python: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2c-3 0-4.5 1.3-4.5 3.5V8h4.5v1H6.5C4.3 9 3 10.5 3 13s1.3 4 3.5 4H8v-2.2c0-2 1.5-3.3 3.5-3.3h5c1.6 0 2.5-1 2.5-2.5V5.5C19 3.3 16 2 12 2z"/><path d="M12 22c3 0 4.5-1.3 4.5-3.5V16H12v-1h5.5c2.2 0 3.5-1.5 3.5-4s-1.3-4-3.5-4H16v2.2c0 2-1.5 3.3-3.5 3.3h-5c-1.6 0-2.5 1-2.5 2.5v3.5C5 20.7 8 22 12 22z"/></svg>`,
    django: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M9 7v7.5a2.5 2.5 0 0 1-2.5 2.5H6"/><path d="M14 10v5.5a2.5 2.5 0 0 1-2.5 2.5"/><circle cx="14" cy="7" r="0.8" fill="currentColor"/></svg>`,
    sql: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v6c0 1.66 3.58 3 8 3s8-1.34 8-3V5"/><path d="M4 11v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6"/></svg>`,
    html: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/><line x1="14" y1="4" x2="10" y2="20"/></svg>`,
    css: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z"/><path d="M12 12l8-4.5"/><path d="M12 12v9"/><path d="M12 12L4 7.5"/></svg>`,
    excel: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/><line x1="9" y1="3" x2="9" y2="21"/><line x1="15" y1="3" x2="15" y2="21"/></svg>`,
    git: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="6" r="3"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M6 9v6"/><path d="M18 9a6 6 0 0 1-6 6H9"/></svg>`
  };

  function el(tag, className, textContent) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (textContent !== undefined) node.textContent = textContent;
    return node;
  }

  function bindProfileData(profile) {
    document.querySelectorAll("[data-bind]").forEach((node) => {
      const key = node.getAttribute("data-bind");
      if (profile[key] !== undefined) {
        node.textContent = profile[key];
      }
    });

    document.querySelectorAll("[data-bind-href]").forEach((node) => {
      const key = node.getAttribute("data-bind-href");
      if (profile[key]) {
        node.setAttribute("href", profile[key]);
      }
    });

    document.querySelectorAll("[data-bind-src]").forEach((node) => {
      const key = node.getAttribute("data-bind-src");
      if (profile[key]) {
        node.setAttribute("src", profile[key]);
      }
    });

    if (profile.fullName && profile.fullName !== "Your Name") {
      document.title = `${profile.fullName} | Python Developer & B.Tech ECE 2026 Graduate`;
    }
  }

  function renderAboutHighlights(highlights) {
    const container = document.getElementById("about-highlights");
    if (!container) return;
    container.innerHTML = "";

    highlights.forEach((item) => {
      const card = el("div", "glass-card highlight-card");
      card.appendChild(el("span", "highlight-card__label", item.label));
      card.appendChild(el("strong", "highlight-card__value", item.value));
      card.appendChild(el("p", "highlight-card__detail", item.detail));
      container.appendChild(card);
    });
  }

  function renderSkills(skills, filter = "all") {
    const container = document.getElementById("skills-grid");
    if (!container) return;
    container.innerHTML = "";

    const filtered =
      filter === "all" ? skills : skills.filter((s) => s.category === filter);

    filtered.forEach((skill, idx) => {
      const card = el("article", "glass-card skill-card reveal is-visible");
      card.style.transitionDelay = `${idx * 45}ms`;

      const top = el("div", "skill-card__top");
      const titleGroup = el("div", "skill-card__title-group");
      const iconBox = el("div", "skill-card__icon");
      iconBox.innerHTML = ICONS[skill.icon] || ICONS.python;
      titleGroup.appendChild(iconBox);

      const nameWrap = el("div");
      nameWrap.appendChild(el("h3", "skill-card__name", skill.name));
      nameWrap.appendChild(el("span", "skill-card__level-label", skill.levelLabel));
      titleGroup.appendChild(nameWrap);

      top.appendChild(titleGroup);
      top.appendChild(el("span", "skill-card__percent", `${skill.level}%`));
      card.appendChild(top);

      card.appendChild(el("p", "skill-card__desc", skill.description));

      const barTrack = el("div", "skill-bar");
      barTrack.setAttribute("role", "progressbar");
      barTrack.setAttribute("aria-valuenow", String(skill.level));
      barTrack.setAttribute("aria-valuemin", "0");
      barTrack.setAttribute("aria-valuemax", "100");
      barTrack.setAttribute("aria-label", `${skill.name} proficiency ${skill.level}%`);

      const barFill = el("div", "skill-bar__fill");
      barFill.style.width = `${skill.level}%`;
      barTrack.appendChild(barFill);
      card.appendChild(barTrack);

      container.appendChild(card);
    });
  }

  function renderProjects(projects, onViewProject) {
    const container = document.getElementById("projects-grid");
    if (!container) return;
    container.innerHTML = "";

    projects.forEach((project) => {
      const card = el("article", "glass-card project-card reveal");

      const media = el("div", "project-card__media");
      const img = document.createElement("img");
      img.src = project.image;
      img.alt = project.imageAlt;
      img.loading = "lazy";
      media.appendChild(img);

      const overlay = el("div", "project-card__badge", project.category);
      media.appendChild(overlay);
      card.appendChild(media);

      const body = el("div", "project-card__body");
      body.appendChild(el("h3", "project-card__title", project.title));
      body.appendChild(el("p", "project-card__desc", project.shortDescription));

      const tags = el("div", "project-card__tags");
      project.technologies.forEach((tech) => {
        tags.appendChild(el("span", "tech-tag", tech));
      });
      body.appendChild(tags);

      const actions = el("div", "project-card__actions");

      const viewBtn = el("button", "btn btn--primary btn--sm", "View Project");
      viewBtn.type = "button";
      viewBtn.addEventListener("click", () => onViewProject(project));
      actions.appendChild(viewBtn);

      const ghLink = el("a", "btn btn--secondary btn--sm", "GitHub Repo");
      ghLink.href = project.githubUrl;
      ghLink.target = "_blank";
      ghLink.rel = "noopener noreferrer";
      actions.appendChild(ghLink);

      body.appendChild(actions);
      card.appendChild(body);
      container.appendChild(card);
    });
  }

  function renderEducation(educationList) {
    const container = document.getElementById("education-timeline");
    if (!container) return;
    container.innerHTML = "";

    educationList.forEach((item) => {
      const card = el("article", "glass-card timeline-card reveal");
      const marker = el("div", "timeline-card__marker");
      card.appendChild(marker);

      const header = el("div", "timeline-card__header");
      header.appendChild(el("span", "timeline-card__badge", item.badge));
      header.appendChild(el("span", "timeline-card__year", item.year));
      card.appendChild(header);

      card.appendChild(el("h3", "timeline-card__degree", item.degree));
      card.appendChild(el("p", "timeline-card__institution", item.institution));

      const list = el("ul", "timeline-card__list");
      item.details.forEach((line) => {
        list.appendChild(el("li", "", line));
      });
      card.appendChild(list);

      container.appendChild(card);
    });
  }

  function renderExperienceAndCerts(internships, certifications) {
    const container = document.getElementById("experience-container");
    if (!container) return;
    container.innerHTML = "";

    // Internships & Training Column
    const internCol = el("div", "glass-card exp-column reveal");
    const internHead = el("div", "exp-column__header");
    internHead.appendChild(el("span", "exp-tag", "Internships & Training"));
    internHead.appendChild(el("h3", "", "Industry Experience"));
    internCol.appendChild(internHead);

    if (internships && internships.length > 0) {
      const list = el("div", "exp-list");
      internships.forEach((item) => {
        const entry = el("div", "exp-item");
        entry.appendChild(el("h4", "", item.role));
        entry.appendChild(el("p", "exp-meta", `${item.organization} • ${item.duration}`));
        entry.appendChild(el("p", "exp-desc", item.description));
        list.appendChild(entry);
      });
      internCol.appendChild(list);
    } else {
      const emptyBox = el("div", "exp-empty");
      emptyBox.appendChild(
        el("strong", "", "2026 Fresher — Ready for First Industry Role or Internship")
      );
      emptyBox.appendChild(
        el(
          "p",
          "",
          "No external internships are listed yet. Practical experience is currently demonstrated through full-stack Python & Django projects (StockPulse IMS and JobConnect). New internships or training programs can be added anytime via js/data.js."
        )
      );
      internCol.appendChild(emptyBox);
    }

    // Certifications Column
    const certCol = el("div", "glass-card exp-column reveal");
    const certHead = el("div", "exp-column__header");
    certHead.appendChild(el("span", "exp-tag", "Certifications"));
    certHead.appendChild(el("h3", "", "Credentials & Courses"));
    certCol.appendChild(certHead);

    if (certifications && certifications.length > 0) {
      const list = el("div", "exp-list");
      certifications.forEach((cert) => {
        const entry = el("div", "exp-item");
        entry.appendChild(el("h4", "", cert.title));
        entry.appendChild(el("p", "exp-meta", `${cert.issuer} • ${cert.date}`));
        if (cert.credentialUrl) {
          const link = el("a", "exp-link", "Verify Credential →");
          link.href = cert.credentialUrl;
          link.target = "_blank";
          link.rel = "noopener noreferrer";
          entry.appendChild(link);
        }
        list.appendChild(entry);
      });
      certCol.appendChild(list);
    } else {
      const emptyBox = el("div", "exp-empty");
      emptyBox.appendChild(el("strong", "", "Certifications Section Ready for Updates"));
      emptyBox.appendChild(
        el(
          "p",
          "",
          "Verified certificates and technical training records will appear here as they are earned. Add entries directly to the certifications array in js/data.js."
        )
      );
      certCol.appendChild(emptyBox);
    }

    container.appendChild(internCol);
    container.appendChild(certCol);
  }

  function renderProjectModal(project) {
    const body = document.getElementById("project-modal-body");
    if (!body) return;
    body.innerHTML = "";

    const img = document.createElement("img");
    img.src = project.image;
    img.alt = project.imageAlt;
    img.className = "modal__img";
    body.appendChild(img);

    body.appendChild(el("span", "project-card__badge modal__badge", project.category));

    const title = el("h3", "modal__title", project.title);
    title.id = "modal-title";
    body.appendChild(title);

    body.appendChild(el("p", "modal__desc", project.fullDescription));

    body.appendChild(el("h4", "modal__subhead", "Key Features Implemented"));
    const list = el("ul", "modal__features");
    project.features.forEach((feat) => {
      list.appendChild(el("li", "", feat));
    });
    body.appendChild(list);

    body.appendChild(el("h4", "modal__subhead", "Technologies Used"));
    const tags = el("div", "project-card__tags");
    project.technologies.forEach((tech) => {
      tags.appendChild(el("span", "tech-tag", tech));
    });
    body.appendChild(tags);

    const actions = el("div", "modal__actions");
    const ghBtn = el("a", "btn btn--primary", "View Source on GitHub");
    ghBtn.href = project.githubUrl;
    ghBtn.target = "_blank";
    ghBtn.rel = "noopener noreferrer";
    actions.appendChild(ghBtn);

    const closeBtn = el("button", "btn btn--secondary", "Close");
    closeBtn.type = "button";
    closeBtn.setAttribute("data-close-modal", "");
    actions.appendChild(closeBtn);

    body.appendChild(actions);
  }

  window.PortfolioComponents = {
    bindProfileData,
    renderAboutHighlights,
    renderSkills,
    renderProjects,
    renderEducation,
    renderExperienceAndCerts,
    renderProjectModal
  };
})();
