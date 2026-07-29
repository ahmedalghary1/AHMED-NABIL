(function () {
  "use strict";

  let activeFilter = "All";
  let activeProjectId = null;
  let lastFocusedElement = null;

  const lang = () => window.PortfolioLanguage;
  const esc = (value = "") => String(value).replace(/[&<>'"]/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" }[character]));

  function getProjects() {
    return Array.isArray(window.portfolioData?.projects) ? window.portfolioData.projects : [];
  }

  function getFilters() {
    return Array.isArray(window.portfolioData?.projectFilters) ? window.portfolioData.projectFilters : ["All"];
  }

  function projectCard(project, index) {
    const l = lang();
    const title = l.localized(project.title);
    const description = l.localized(project.description);
    const featured = Boolean(project.featured);
    const tags = (project.technologies || []).slice(0, 4).map((item) => `<span>${esc(item)}</span>`).join("");
    return `<article class="project-card ${featured ? "project-card--featured" : ""} reveal" data-project-card data-project-id="${esc(project.id)}" style="--project-order:${index}">
      <button class="project-card__action" type="button" data-open-project="${esc(project.id)}" aria-label="${esc(`${l.translate("openProject")}: ${title}`)}">
        <div class="project-card__media"><img src="${esc(project.image || "assets/images/project-placeholder-1.jpg")}" alt="${esc(title)}" loading="lazy" width="960" height="640"><span class="project-card__index">${String(index + 1).padStart(2, "0")}</span>${featured ? `<span class="project-card__featured">${esc(l.translate("featured"))}</span>` : ""}</div>
        <div class="project-card__body"><div class="project-card__meta"><span>${esc(project.type || "Infrastructure")}</span><span>${esc(project.year || "")}</span><span class="status-label">${esc(l.localized(project.status))}</span></div><h3>${esc(title)}</h3><p>${esc(description)}</p><div class="tag-list">${tags}</div><span class="project-card__link">${esc(l.translate("openProject"))}<i aria-hidden="true">↗</i></span></div>
      </button>
    </article>`;
  }

  function filterLabel(filter) {
    if (filter === "All") return lang().translate("all");
    const labels = {
      Networking: { en: "Networking", ar: "الشبكات" }, Cisco: { en: "Cisco", ar: "سيسكو" },
      "Windows Server": { en: "Windows Server", ar: "Windows Server" }, Security: { en: "Security", ar: "الأمان" }, Virtualization: { en: "Virtualization", ar: "الافتراضية" }
    };
    return lang().localized(labels[filter] || filter);
  }

  function renderProjectsContent() {
    const filterRoot = document.getElementById("project-filters");
    const grid = document.getElementById("projects-grid");
    if (!filterRoot || !grid) return;
    if (!getFilters().includes(activeFilter)) activeFilter = "All";
    filterRoot.innerHTML = getFilters().map((filter) => `<button type="button" class="filter-button ${filter === activeFilter ? "is-active" : ""}" data-project-filter="${esc(filter)}" aria-pressed="${filter === activeFilter}">${esc(filterLabel(filter))}</button>`).join("");
    const visible = getProjects().filter((project) => activeFilter === "All" || (project.categories || []).includes(activeFilter));
    grid.classList.add("is-filtering");
    window.setTimeout(() => {
      grid.innerHTML = visible.map(projectCard).join("");
      grid.classList.remove("is-filtering");
      if (window.PortfolioAnimations) window.PortfolioAnimations.observeNew(grid);
    }, window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 170);
  }

  function modalMarkup(project) {
    const l = lang();
    const list = (project.outcomes ? l.localized(project.outcomes) : []) || [];
    const technologies = (project.technologies || []).map((item) => `<span>${esc(item)}</span>`).join("");
    return `<div class="modal-hero"><img src="${esc(project.image || "")}" alt="${esc(l.localized(project.title))}"><div class="modal-hero__shade"></div><div class="modal-hero__copy"><span>${esc(l.translate("caseStudy"))} · ${esc(project.year || "")}</span><h2 id="modal-title">${esc(l.localized(project.title))}</h2></div></div>
      <div class="modal-content"><div class="modal-content__summary"><div><span>${esc(project.type || "")}</span><strong>${esc(l.localized(project.status))}</strong></div><div class="tag-list">${technologies}</div></div>
      <div class="modal-content__grid"><section><span class="modal-kicker">01</span><h3>${esc(l.translate("overview"))}</h3><p>${esc(l.localized(project.description))}</p></section><section><span class="modal-kicker">02</span><h3>${esc(l.translate("challenge"))}</h3><p>${esc(l.localized(project.problem))}</p></section><section><span class="modal-kicker">03</span><h3>${esc(l.translate("solution"))}</h3><p>${esc(l.localized(project.solution))}</p></section><section><span class="modal-kicker">04</span><h3>${esc(l.translate("outcomes"))}</h3><ul>${list.map((item) => `<li>${esc(item)}</li>`).join("")}</ul></section></div>
      <div class="modal-content__actions"><a class="button button--primary" href="${esc(project.github || "#")}" target="_blank" rel="noreferrer">${esc(l.translate("viewRepository"))}<span aria-hidden="true">↗</span></a></div></div>`;
  }

  function focusableElements(container) {
    return [...container.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')].filter((element) => !element.hasAttribute("hidden"));
  }

  function openProject(projectId) {
    const modal = document.getElementById("project-modal");
    const content = document.getElementById("project-modal-content");
    const project = getProjects().find((item) => item.id === projectId);
    if (!modal || !content || !project) return;
    activeProjectId = projectId;
    lastFocusedElement = document.activeElement;
    content.innerHTML = modalMarkup(project);
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    window.setTimeout(() => modal.querySelector(".project-modal__close")?.focus(), 20);
  }

  function closeProject() {
    const modal = document.getElementById("project-modal");
    if (!modal?.classList.contains("is-open")) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    activeProjectId = null;
    window.setTimeout(() => lastFocusedElement?.focus(), 180);
  }

  function handleKeydown(event) {
    const modal = document.getElementById("project-modal");
    if (!modal?.classList.contains("is-open")) return;
    if (event.key === "Escape") return closeProject();
    if (event.key !== "Tab") return;
    const items = focusableElements(modal);
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  }

  function initProjects() {
    document.addEventListener("click", (event) => {
      const filter = event.target.closest("[data-project-filter]");
      if (filter) { activeFilter = filter.dataset.projectFilter; renderProjectsContent(); return; }
      const trigger = event.target.closest("[data-open-project]");
      if (trigger) { openProject(trigger.dataset.openProject); return; }
      if (event.target.closest("[data-close-modal]")) closeProject();
    });
    document.addEventListener("keydown", handleKeydown);
  }

  document.addEventListener("portfolio:languagechange", () => {
    renderProjectsContent();
    if (activeProjectId) {
      const project = getProjects().find((item) => item.id === activeProjectId);
      const content = document.getElementById("project-modal-content");
      if (project && content) content.innerHTML = modalMarkup(project);
    }
  });

  window.PortfolioProjects = { init: initProjects, render: renderProjectsContent, open: openProject, close: closeProject };
})();
