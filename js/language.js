(function () {
  "use strict";

  const STORAGE_KEY = "ahmedPortfolioLanguage";
  let currentLanguage = "en";

  function localized(value, language = currentLanguage) {
    if (value == null) return "";
    if (typeof value === "string" || typeof value === "number") return String(value);
    return value[language] || value.en || value.ar || "";
  }

  function translate(key) {
    return localized(window.portfolioData?.translations?.[key]);
  }

  function validLanguage(language) {
    return language === "ar" || language === "en";
  }

  function savedLanguage() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return validLanguage(stored) ? stored : null;
    } catch (_) {
      return null;
    }
  }

  function updateDocument(language) {
    const isArabic = language === "ar";
    document.documentElement.lang = language;
    document.documentElement.dir = isArabic ? "rtl" : "ltr";
    document.body.classList.toggle("is-rtl", isArabic);

    document.querySelectorAll("[data-i18n]").forEach((element) => {
      const value = translate(element.dataset.i18n);
      if (value) element.textContent = value;
    });

    const toggle = document.getElementById("language-toggle");
    if (toggle) toggle.setAttribute("aria-label", isArabic ? "Switch to English" : "التبديل إلى العربية");

    const menuToggle = document.getElementById("menu-toggle");
    if (menuToggle) menuToggle.setAttribute("aria-label", translate("openMenu"));
    const menuClose = document.getElementById("menu-close");
    if (menuClose) menuClose.setAttribute("aria-label", translate("closeMenu"));
    const modalClose = document.querySelector(".project-modal__close");
    if (modalClose) modalClose.setAttribute("aria-label", translate("closeModal"));
  }

  function updateMetadata(language) {
    const data = window.portfolioData;
    if (!data) return;
    const name = localized(data.personal.name, language);
    const title = localized(data.personal.title, language);
    const bio = localized(data.personal.shortBio, language);
    const pageTitle = `${name} | ${title}`;
    document.title = pageTitle;
    const selectors = {
      'meta[name="description"]': bio,
      'meta[property="og:title"]': pageTitle,
      'meta[property="og:description"]': bio,
      'meta[name="twitter:title"]': pageTitle,
      'meta[name="twitter:description"]': bio
    };
    Object.entries(selectors).forEach(([selector, value]) => {
      document.querySelector(selector)?.setAttribute("content", value);
    });
  }

  function setLanguage(language, options = {}) {
    currentLanguage = validLanguage(language) ? language : "en";
    if (options.persist !== false) {
      try { localStorage.setItem(STORAGE_KEY, currentLanguage); } catch (_) { /* preference remains session-only */ }
    }
    updateDocument(currentLanguage);
    updateMetadata(currentLanguage);
    if (options.render !== false && typeof window.renderPortfolio === "function") window.renderPortfolio();
    document.dispatchEvent(new CustomEvent("portfolio:languagechange", { detail: { language: currentLanguage } }));
  }

  function initializeLanguage() {
    const fallback = window.portfolioData?.settings?.defaultLanguage || "en";
    currentLanguage = savedLanguage() || (validLanguage(fallback) ? fallback : "en");
    updateDocument(currentLanguage);
    updateMetadata(currentLanguage);
    return currentLanguage;
  }

  window.PortfolioLanguage = {
    get current() { return currentLanguage; },
    localized,
    translate,
    setLanguage,
    initializeLanguage
  };
})();
