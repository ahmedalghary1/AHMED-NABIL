(function () {
  "use strict";

  const data = window.portfolioData;
  const language = window.PortfolioLanguage;
  const esc = (value = "") => String(value).replace(/[&<>'"]/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" }[character]));
  const icon = (name) => {
    const paths = {
      linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/>',
      github: '<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3.3-.4 6.8-1.6 6.8-7A5.4 5.4 0 0 0 19.3 4 5 5 0 0 0 19.2.5S18 0 15 2a13.4 13.4 0 0 0-7 0C5 .1 3.8.5 3.8.5A5 5 0 0 0 3.7 4a5.4 5.4 0 0 0-1.5 3.7c0 5.4 3.5 6.6 6.8 7A4.8 4.8 0 0 0 8 18v4"/><path d="M8 19c-3 .9-3-1.5-4-2"/>',
      mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-10 6L2 7"/>',
      phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5 13 13 0 0 0 2.8.7A2 2 0 0 1 22 16.9z"/>',
      location: '<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/>'
    };
    return `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${paths[name] || ""}</svg>`;
  };

  function sectionHeading(number, key, leadKey) {
    return `<div class="section-heading reveal"><div class="section-heading__index"><span>${number}</span><i></i></div><div><p>${esc(language.translate(key))}</p><h2>${esc(language.translate(key))}</h2>${leadKey ? `<div class="section-heading__lead">${esc(language.translate(leadKey))}</div>` : ""}</div></div>`;
  }

  function renderNavigation() {
    const available = new Set(data.settings.sectionOrder.filter((id) => sectionHasContent(id)));
    const links = (data.navigation || []).filter((item) => available.has(item.id));
    const markup = links.map((item) => `<a href="#${esc(item.id)}" data-nav-link="${esc(item.id)}">${esc(language.localized(item.label))}</a>`).join("");
    document.getElementById("desktop-nav-links").innerHTML = markup;
    document.getElementById("mobile-nav-links").innerHTML = links.map((item, index) => `<a href="#${esc(item.id)}" data-nav-link="${esc(item.id)}"><span>${String(index + 1).padStart(2, "0")}</span>${esc(language.localized(item.label))}<i aria-hidden="true">↗</i></a>`).join("");
    document.getElementById("footer-links").innerHTML = links.slice(0, 6).map((item) => `<a href="#${esc(item.id)}">${esc(language.localized(item.label))}</a>`).join("");
  }

  function sectionHasContent(id) {
    if (!data.settings?.sections?.[id]) return false;
    const contentMap = { skills: data.skillGroups, projects: data.projects, certificates: data.certificates, experience: data.experience, education: data.education };
    return contentMap[id] ? Array.isArray(contentMap[id]) && contentMap[id].length > 0 : true;
  }

  function renderHero() {
    const personal = data.personal || {};
    const set = (id, value) => { const element = document.getElementById(id); if (element) element.textContent = value; };
    set("brand-mark", personal.initials || "AM");
    document.querySelectorAll(".brand__mark").forEach((item) => { item.textContent = personal.initials || "AM"; });
    set("hero-availability", language.localized(personal.availability));
    set("hero-eyebrow", language.localized(personal.eyebrow));
    set("hero-title", language.localized(personal.name));
    set("hero-role", language.localized(personal.title));
    set("hero-bio", language.localized(personal.shortBio));
    const image = document.getElementById("profile-image");
    if (image) { image.src = personal.image || "assets/images/profile-placeholder.jpg"; image.alt = language.current === "ar" ? `صورة شخصية لـ ${language.localized(personal.name)}` : `Portrait of ${language.localized(personal.name)}`; }
    ["header-cv", "mobile-cv", "hero-cv"].forEach((id) => { const link = document.getElementById(id); if (link) { link.href = personal.cv || "assets/cv/Ahmed-Nabil-CV.pdf"; link.download = "Ahmed-Nabil-CV.pdf"; } });
    const socials = [
      personal.linkedin ? `<a href="${esc(personal.linkedin)}" target="_blank" rel="noreferrer" aria-label="LinkedIn">${icon("linkedin")}<span>LinkedIn</span></a>` : "",
      personal.github ? `<a href="${esc(personal.github)}" target="_blank" rel="noreferrer" aria-label="GitHub">${icon("github")}<span>GitHub</span></a>` : "",
      personal.email ? `<a href="mailto:${esc(personal.email)}" aria-label="Email">${icon("mail")}<span>${esc(personal.email)}</span></a>` : ""
    ].join("");
    document.getElementById("hero-socials").innerHTML = socials;
    document.getElementById("hero-stats").innerHTML = (data.stats || []).map((stat) => `<div><strong data-counter="${Number(stat.value) || 0}" data-suffix="${esc(stat.suffix || "")}">0${esc(stat.suffix || "")}</strong><span>${esc(language.localized(stat.label))}</span></div>`).join("");
    const tech = ["Windows Server", "Active Directory", "Group Policy", "TCP/IP", "DNS", "DHCP", "VMware", "CCTV"];
    document.getElementById("tech-marquee-track").innerHTML = [...tech, ...tech].map((item) => `<span><i></i>${esc(item)}</span>`).join("");
  }

  function renderAbout(number) {
    const p = data.personal;
    const values = (data.values || []).map((value) => `<article class="mindset-item reveal"><span>${esc(value.number)}</span><div><h3>${esc(language.localized(value.title))}</h3><p>${esc(language.localized(value.text))}</p></div></article>`).join("");
    return `<section class="section about" id="about" aria-labelledby="about-title"><div class="container">${sectionHeading(number, "sectionAbout")}
      <div class="about__layout"><div class="about__narrative reveal"><p class="about__lead" id="about-title">${esc(language.translate("aboutLead"))}</p><p>${esc(language.localized(p.about))}</p><div class="specialty-strip"><span>Routing</span><i></i><span>Systems</span><i></i><span>Security</span><i></i><span>Operations</span></div></div>
      <aside class="quick-facts reveal"><p class="micro-title">${esc(language.translate("quickFacts"))}</p><dl><div><dt>${esc(language.translate("location"))}</dt><dd>${esc(language.localized(p.location))}</dd></div><div><dt>${esc(language.translate("availability"))}</dt><dd><span class="status-dot"></span>${esc(language.localized(p.availability))}</dd></div><div><dt>${esc(language.translate("email"))}</dt><dd><a href="mailto:${esc(p.email)}">${esc(p.email)}</a></dd></div><div><dt>${esc(language.translate("languages"))}</dt><dd>${esc(language.localized(p.languages))}</dd></div></dl></aside></div>
      <div class="mindset"><div class="mindset__title reveal"><span>// PRINCIPLES</span><h3>${esc(language.translate("mindset"))}</h3></div><div class="mindset__list">${values}</div></div>
    </div></section>`;
  }

  function renderSkills(number) {
    const groups = (data.skillGroups || []).map((group, groupIndex) => `<article class="skill-group reveal"><header><span>${esc(group.code || `0${groupIndex + 1}`)}</span><h3>${esc(language.localized(group.name))}</h3></header><div class="skill-matrix">${(group.skills || []).map((skill) => `<button class="skill-node" type="button" aria-describedby="skill-tip-${groupIndex}-${esc(skill.name).replace(/\W/g, "")}"><span>${esc(skill.name)}</span><small>${esc(skill.level)}</small><i class="skill-node__signal" aria-hidden="true"></i><span class="skill-tooltip" role="tooltip" id="skill-tip-${groupIndex}-${esc(skill.name).replace(/\W/g, "")}">${esc(language.localized(skill.description))}</span></button>`).join("")}</div></article>`).join("");
    return `<section class="section skills" id="skills" aria-labelledby="skills-title"><div class="skills__subnet" aria-hidden="true">10.10.0.0/16&nbsp;&nbsp; 172.16.24.0/24&nbsp;&nbsp; FE80::/10</div><div class="container">${sectionHeading(number, "sectionSkills", "skillsLead")}<div class="skills__groups" id="skills-title">${groups}</div></div></section>`;
  }

  function topologySvg() {
    const nodes = data.expertise?.nodes || [];
    const nodeMap = Object.fromEntries(nodes.map((node) => [node.id, node]));
    return (data.expertise?.links || []).map(([from, to]) => {
      const a = nodeMap[from], b = nodeMap[to];
      if (!a || !b) return "";
      return `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" data-link-from="${esc(from)}" data-link-to="${esc(to)}" vector-effect="non-scaling-stroke"/>`;
    }).join("");
  }

  function renderExpertise(number) {
    const expertise = data.expertise || {};
    const nodes = (expertise.nodes || []).map((node) => `<button class="topology-node topology-node--${esc(node.id)}" type="button" style="--x:${node.x}%;--y:${node.y}%" data-topology-node="${esc(node.id)}" aria-label="${esc(language.localized(node.label))}: ${esc(language.localized(node.info))}"><span class="topology-node__dot"></span><strong>${esc(language.localized(node.label))}</strong><span class="topology-tooltip" role="tooltip">${esc(language.localized(node.info))}</span></button>`).join("");
    const points = (expertise.points || []).map((point, index) => `<article class="expertise-point reveal"><span>0${index + 1}</span><div><h3>${esc(language.localized(point.title))}</h3><p>${esc(language.localized(point.text))}</p></div></article>`).join("");
    return `<section class="section expertise" id="expertise" aria-labelledby="expertise-title"><div class="container">${sectionHeading(number, "sectionExpertise")}<div class="expertise__layout"><div class="topology reveal" id="expertise-title"><div class="topology__header"><span>LIVE TOPOLOGY / LAB-01</span><span><i class="status-dot"></i>${esc(language.translate("stable"))}</span></div><div class="topology__canvas"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${topologySvg()}</svg>${nodes}</div><p class="topology__hint">${esc(language.translate("topologyHint"))}</p></div><div class="expertise__copy reveal"><p class="expertise__intro">${esc(language.localized(expertise.intro))}</p><div class="expertise__points">${points}</div></div></div></div></section>`;
  }

  function renderProjects(number) {
    return `<section class="section projects" id="projects" aria-labelledby="projects-title"><div class="container">${sectionHeading(number, "sectionProjects", "projectsLead")}<div class="project-filters reveal" id="project-filters" aria-label="Project filters"></div><div class="projects-grid" id="projects-grid" aria-live="polite"></div></div></section>`;
  }

  function renderCertificates(number) {
    const gallery = (data.credentialImages || []).map((credential, index) => `<a class="credential-card credential-card--${index === 0 ? "certificate" : "badge"} reveal" href="${esc(credential.image)}" target="_blank" rel="noreferrer" aria-label="${esc(language.translate("openCredential"))}: ${esc(language.localized(credential.name))}"><div class="credential-card__media"><img src="${esc(credential.image)}" alt="${esc(language.localized(credential.type))}: ${esc(language.localized(credential.name))} — ${esc(credential.issuer)}" loading="lazy" decoding="async" width="${esc(credential.width)}" height="${esc(credential.height)}"></div><div class="credential-card__content"><span>${esc(language.localized(credential.type))} · ${esc(credential.issuer)}</span><h3>${esc(language.localized(credential.name))}</h3><span class="credential-card__action">${esc(language.translate("openCredential"))}<i aria-hidden="true">↗</i></span></div></a>`).join("");
    const items = (data.certificates || []).map((certificate, index) => `<article class="certificate reveal"><div class="certificate__date">${esc(language.localized(certificate.date))}</div><div class="certificate__marker"><span>${String(index + 1).padStart(2, "0")}</span></div><div class="certificate__body"><div><span>${esc(certificate.issuer)}</span><h3>${esc(language.localized(certificate.name))}</h3></div><dl>${certificate.credential ? `<div><dt>${esc(language.translate("credential"))}</dt><dd>${esc(certificate.credential)}</dd></div>` : ""}<div><dt>Status</dt><dd class="status-label">${esc(language.localized(certificate.status))}</dd></div></dl>${certificate.verify && certificate.verify !== "#" ? `<a href="${esc(certificate.verify)}" target="_blank" rel="noreferrer" aria-label="${esc(language.translate("verify"))}: ${esc(language.localized(certificate.name))}">${esc(language.translate("verify"))}<span aria-hidden="true">↗</span></a>` : ""}</div></article>`).join("");
    return `<section class="section certificates" id="certificates" aria-labelledby="certificates-title"><div class="container">${sectionHeading(number, "sectionCertificates", "certificatesLead")}<div class="credential-gallery" aria-label="${esc(language.translate("credentialGallery"))}">${gallery}</div><div class="certificate-timeline" id="certificates-title">${items}</div></div></section>`;
  }

  function renderExperience(number) {
    const items = (data.experience || []).map((job, index) => `<article class="experience-item reveal"><div class="experience-item__rail"><span>${String(index + 1).padStart(2, "0")}</span><i></i></div><div class="experience-item__date"><strong>${esc(job.start)} — ${esc(language.localized(job.end))}</strong><span>${esc(language.localized(job.type))}</span></div><div class="experience-item__body"><p>${esc(language.localized(job.company))} · ${esc(language.localized(job.location))}</p><h3>${esc(language.localized(job.role))}</h3><p>${esc(language.localized(job.description))}</p><ul>${(language.localized(job.responsibilities) || []).map((item) => `<li>${esc(item)}</li>`).join("")}</ul><div class="tag-list">${(job.technologies || []).map((item) => `<span>${esc(item)}</span>`).join("")}</div></div></article>`).join("");
    return `<section class="section experience" id="experience" aria-labelledby="experience-title"><div class="container">${sectionHeading(number, "sectionExperience", "experienceLead")}<div class="experience-list" id="experience-title">${items}</div></div></section>`;
  }

  function renderEducation(number) {
    const items = (data.education || []).map((item) => `<article class="education-record reveal"><div class="education-record__year">${esc(item.year)}</div><div><span>${esc(language.localized(item.institution))}</span><h3>${esc(language.localized(item.degree))}</h3><p class="education-record__field">${esc(language.localized(item.field))}</p><p>${esc(language.localized(item.description))}</p><div class="education-record__topics"><strong>${esc(language.translate("relatedTopics"))}</strong>${(item.topics || []).map((topic) => `<span>${esc(topic)}</span>`).join("")}</div></div></article>`).join("");
    return `<section class="section education" id="education" aria-labelledby="education-title"><div class="container">${sectionHeading(number, "sectionEducation", "educationLead")}<div class="education-list" id="education-title">${items}</div></div></section>`;
  }

  function inputField(name, type, labelKey, placeholderKey) {
    return `<div class="form-field"><label for="contact-${name}">${esc(language.translate(labelKey))}</label>${name === "message" ? `<textarea id="contact-${name}" name="${name}" rows="5" placeholder="${esc(language.translate(placeholderKey))}" aria-describedby="error-${name}" required></textarea>` : `<input id="contact-${name}" name="${name}" type="${type}" placeholder="${esc(language.translate(placeholderKey))}" aria-describedby="error-${name}" required>`}<span class="form-error" id="error-${name}"></span></div>`;
  }

  function renderContact(number) {
    const p = data.personal;
    return `<section class="section contact" id="contact" aria-labelledby="contact-title"><div class="contact__grid-bg" aria-hidden="true"></div><div class="container">${sectionHeading(number, "sectionContact")}<div class="contact__layout"><div class="contact__copy reveal"><span class="contact__eyebrow"><i class="status-dot status-dot--pulse"></i>${esc(language.translate("contactEyebrow"))}</span><h3 id="contact-title">${esc(language.translate("contactLead"))}</h3><div class="contact__details"><a href="mailto:${esc(p.email)}">${icon("mail")}<span><small>${esc(language.translate("email"))}</small>${esc(p.email)}</span></a><a href="tel:${esc(p.phone)}">${icon("phone")}<span><small>${esc(language.translate("phone"))}</small>${esc(p.phone)}</span></a><div>${icon("location")}<span><small>${esc(language.translate("location"))}</small>${esc(language.localized(p.location))}</span></div></div></div><form class="contact-form reveal" id="contact-form" novalidate><div class="contact-form__row">${inputField("name", "text", "fullName", "namePlaceholder")}${inputField("email", "email", "email", "emailPlaceholder")}</div>${inputField("subject", "text", "subject", "subjectPlaceholder")}${inputField("message", "textarea", "message", "messagePlaceholder")}<button class="button button--primary contact-form__submit" type="submit"><span data-submit-text>${esc(language.translate("sendMessage"))}</span><i aria-hidden="true">↗</i></button><p class="contact-form__note">STATIC DEMO / NO DATA IS TRANSMITTED</p></form></div></div></section>`;
  }

  function renderSections() {
    const renderers = { about: renderAbout, skills: renderSkills, expertise: renderExpertise, projects: renderProjects, certificates: renderCertificates, experience: renderExperience, education: renderEducation, contact: renderContact };
    let visibleIndex = 0;
    const html = (data.settings?.sectionOrder || []).map((id) => {
      if (!sectionHasContent(id) || !renderers[id]) return "";
      visibleIndex += 1;
      return renderers[id](String(visibleIndex).padStart(2, "0"));
    }).join("");
    document.getElementById("dynamic-sections").innerHTML = html;
  }

  function renderFooter() {
    const p = data.personal;
    document.getElementById("footer-name").textContent = language.localized(p.name);
    document.getElementById("footer-role").textContent = language.localized(p.title);
    document.getElementById("copyright-name").textContent = language.localized(p.name);
    document.getElementById("current-year").textContent = new Date().getFullYear();
    document.getElementById("footer-socials").innerHTML = `${p.linkedin ? `<a href="${esc(p.linkedin)}" target="_blank" rel="noreferrer">${icon("linkedin")}<span>LinkedIn</span></a>` : ""}${p.github ? `<a href="${esc(p.github)}" target="_blank" rel="noreferrer">${icon("github")}<span>GitHub</span></a>` : ""}<a href="mailto:${esc(p.email)}">${icon("mail")}<span>${esc(language.translate("email"))}</span></a>`;
  }

  function updateSchema() {
    const p = data.personal;
    document.getElementById("person-schema").textContent = JSON.stringify({ "@context": "https://schema.org", "@type": "Person", name: language.localized(p.name), jobTitle: language.localized(p.title), description: language.localized(p.shortBio), email: p.email, telephone: p.phone, address: { "@type": "PostalAddress", addressLocality: language.localized(p.location) }, sameAs: [p.linkedin, p.github].filter(Boolean) });
  }

  function renderPortfolio() {
    renderHero();
    renderSections();
    renderNavigation();
    renderFooter();
    updateSchema();
    language.setLanguage(language.current, { persist: false, render: false });
    window.PortfolioProjects?.render();
    initTopology();
    initContactForm();
    document.dispatchEvent(new CustomEvent("portfolio:rendered"));
  }

  function initMobileMenu() {
    const toggle = document.getElementById("menu-toggle"), close = document.getElementById("menu-close"), menu = document.getElementById("mobile-menu"), overlay = document.getElementById("menu-overlay");
    const openMenu = () => { overlay.hidden = false; requestAnimationFrame(() => { menu.classList.add("is-open"); overlay.classList.add("is-open"); }); menu.setAttribute("aria-hidden", "false"); toggle.setAttribute("aria-expanded", "true"); document.body.classList.add("menu-open"); close.focus(); };
    const closeMenu = () => { menu.classList.remove("is-open"); overlay.classList.remove("is-open"); menu.setAttribute("aria-hidden", "true"); toggle.setAttribute("aria-expanded", "false"); document.body.classList.remove("menu-open"); window.setTimeout(() => { overlay.hidden = true; }, 250); };
    toggle.addEventListener("click", openMenu); close.addEventListener("click", closeMenu); overlay.addEventListener("click", closeMenu);
    menu.addEventListener("click", (event) => { if (event.target.closest("a")) closeMenu(); });
    document.addEventListener("keydown", (event) => { if (event.key === "Escape" && menu.classList.contains("is-open")) { closeMenu(); toggle.focus(); } });
  }

  function initNavigation() {
    const header = document.getElementById("site-header");
    const backToTop = document.getElementById("back-to-top");
    let scrollQueued = false;
    function onScroll() { if (scrollQueued) return; scrollQueued = true; requestAnimationFrame(() => { header.classList.toggle("is-scrolled", window.scrollY > 24); backToTop.classList.toggle("is-visible", window.scrollY > 650); scrollQueued = false; }); }
    window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
    backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    document.addEventListener("click", (event) => { const link = event.target.closest('a[href^="#"]'); if (!link) return; const id = link.getAttribute("href"); if (id === "#") { event.preventDefault(); return; } const target = document.querySelector(id); if (target) { event.preventDefault(); target.scrollIntoView({ behavior: "smooth", block: "start" }); } });
    if ("IntersectionObserver" in window) {
      const sectionObserver = new IntersectionObserver((entries) => entries.forEach((entry) => { if (entry.isIntersecting) setActiveNav(entry.target.id); }), { rootMargin: "-25% 0px -65%", threshold: 0 });
      const observeSections = () => document.querySelectorAll("main section[id]").forEach((section) => sectionObserver.observe(section));
      observeSections(); document.addEventListener("portfolio:rendered", observeSections);
    }
  }

  function setActiveNav(id) {
    document.querySelectorAll("[data-nav-link]").forEach((link) => { const active = link.dataset.navLink === id; link.classList.toggle("is-active", active); if (active) link.setAttribute("aria-current", "page"); else link.removeAttribute("aria-current"); });
    const active = document.querySelector(`.desktop-nav [data-nav-link="${CSS.escape(id)}"]`), indicator = document.getElementById("nav-indicator"), nav = document.querySelector(".desktop-nav");
    if (active && indicator && nav) { const linkRect = active.getBoundingClientRect(), navRect = nav.getBoundingClientRect(); indicator.style.width = `${linkRect.width}px`; indicator.style.transform = `translateX(${linkRect.left - navRect.left}px)`; }
  }

  function initTopology() {
    const topology = document.querySelector(".topology");
    if (!topology) return;
    function activate(id) { topology.dataset.activeNode = id; topology.querySelectorAll("[data-topology-node]").forEach((node) => node.classList.toggle("is-active", node.dataset.topologyNode === id)); topology.querySelectorAll("line").forEach((line) => line.classList.toggle("is-active", line.dataset.linkFrom === id || line.dataset.linkTo === id)); }
    topology.addEventListener("pointerover", (event) => { const node = event.target.closest("[data-topology-node]"); if (node) activate(node.dataset.topologyNode); });
    topology.addEventListener("focusin", (event) => { const node = event.target.closest("[data-topology-node]"); if (node) activate(node.dataset.topologyNode); });
    topology.addEventListener("click", (event) => { const node = event.target.closest("[data-topology-node]"); if (node) activate(node.dataset.topologyNode); });
    topology.addEventListener("pointerleave", () => { delete topology.dataset.activeNode; topology.querySelectorAll(".is-active").forEach((item) => item.classList.remove("is-active")); });
  }

  function initContactForm() {
    const form = document.getElementById("contact-form");
    if (!form || form.dataset.initialized) return;
    form.dataset.initialized = "true";
    const validate = (field) => {
      const value = field.value.trim(); let error = "";
      if (!value) error = language.translate("requiredError");
      else if (field.name === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) error = language.translate("emailError");
      else if (field.name === "message" && value.length < 20) error = language.translate("messageError");
      const errorElement = document.getElementById(`error-${field.name}`); if (errorElement) errorElement.textContent = error;
      field.setAttribute("aria-invalid", error ? "true" : "false"); return !error;
    };
    form.addEventListener("blur", (event) => { if (event.target.matches("input, textarea")) validate(event.target); }, true);
    form.addEventListener("submit", (event) => { event.preventDefault(); const fields = [...form.querySelectorAll("input, textarea")]; const valid = fields.map(validate).every(Boolean); if (!valid || form.dataset.submitting === "true") { form.querySelector('[aria-invalid="true"]')?.focus(); return; } form.dataset.submitting = "true"; const button = form.querySelector("button[type='submit']"), label = button.querySelector("[data-submit-text]"); button.disabled = true; label.textContent = language.translate("sending"); window.setTimeout(() => { form.reset(); fields.forEach((field) => field.removeAttribute("aria-invalid")); form.dataset.submitting = "false"; button.disabled = false; label.textContent = language.translate("sendMessage"); showToast(language.translate("formSuccess")); }, 900); });
  }

  function showToast(message) { const toast = document.getElementById("toast"); toast.textContent = message; toast.classList.add("is-visible"); window.clearTimeout(showToast.timer); showToast.timer = window.setTimeout(() => toast.classList.remove("is-visible"), 5000); }

  function init() {
    if (!data || !language) { console.error("Portfolio data could not be loaded."); return; }
    language.initializeLanguage();
    renderPortfolio();
    initMobileMenu();
    initNavigation();
    window.PortfolioProjects?.init();
    window.PortfolioAnimations?.init();
    document.getElementById("language-toggle")?.addEventListener("click", () => language.setLanguage(language.current === "en" ? "ar" : "en"));
  }

  window.renderPortfolio = renderPortfolio;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
