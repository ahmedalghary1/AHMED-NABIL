(function () {
  "use strict";

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let revealObserver;
  let countersStarted = new WeakSet();

  function setupRevealObserver() {
    if (revealObserver) revealObserver.disconnect();
    if (reducedMotion.matches || !("IntersectionObserver" in window)) {
      document.querySelectorAll(".reveal").forEach((item) => item.classList.add("is-visible"));
      return;
    }
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -45px" });
    document.querySelectorAll(".reveal").forEach((item) => revealObserver.observe(item));
  }

  function observeNew(root) {
    const items = root.querySelectorAll(".reveal");
    if (reducedMotion.matches || !revealObserver) items.forEach((item) => item.classList.add("is-visible"));
    else items.forEach((item) => revealObserver.observe(item));
  }

  function animateCounter(element) {
    if (countersStarted.has(element)) return;
    countersStarted.add(element);
    const target = Number(element.dataset.counter || 0);
    const suffix = element.dataset.suffix || "";
    if (reducedMotion.matches) { element.textContent = `${target}${suffix}`; return; }
    const duration = 1100;
    const start = performance.now();
    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      element.textContent = `${Math.round(target * eased)}${suffix}`;
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  function setupCounters() {
    const elements = document.querySelectorAll("[data-counter]");
    if (!("IntersectionObserver" in window)) return elements.forEach(animateCounter);
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { animateCounter(entry.target); observer.unobserve(entry.target); }
    }), { threshold: 0.5 });
    elements.forEach((element) => observer.observe(element));
  }

  function initParallax() {
    if (reducedMotion.matches || window.matchMedia("(max-width: 1024px)").matches) return;
    const elements = [...document.querySelectorAll("[data-parallax]")];
    if (!elements.length) return;
    let queued = false;
    window.addEventListener("pointermove", (event) => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        const x = event.clientX / window.innerWidth - 0.5;
        const y = event.clientY / window.innerHeight - 0.5;
        elements.forEach((element) => {
          const strength = Number(element.dataset.parallax || 0.02) * 1000;
          element.style.transform = `translate3d(${x * strength}px, ${y * strength}px, 0)`;
        });
        queued = false;
      });
    }, { passive: true });
  }

  function initMagnetic() {
    if (reducedMotion.matches || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    document.querySelectorAll(".magnetic").forEach((button) => {
      button.addEventListener("pointermove", (event) => {
        const rect = button.getBoundingClientRect();
        button.style.transform = `translate(${(event.clientX - rect.left - rect.width / 2) * 0.1}px, ${(event.clientY - rect.top - rect.height / 2) * 0.1}px)`;
      });
      button.addEventListener("pointerleave", () => { button.style.transform = ""; });
    });
  }

  function initCursorHalo() {
    const halo = document.querySelector(".cursor-halo");
    if (!halo || reducedMotion.matches || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let x = -100, y = -100, targetX = -100, targetY = -100;
    window.addEventListener("pointermove", (event) => { targetX = event.clientX; targetY = event.clientY; halo.classList.add("is-visible"); }, { passive: true });
    function frame() { x += (targetX - x) * 0.16; y += (targetY - y) * 0.16; halo.style.transform = `translate3d(${x}px, ${y}px, 0)`; requestAnimationFrame(frame); }
    requestAnimationFrame(frame);
  }

  function init() {
    setupRevealObserver();
    setupCounters();
    initParallax();
    initMagnetic();
    initCursorHalo();
  }

  document.addEventListener("portfolio:rendered", () => { setupRevealObserver(); setupCounters(); });
  reducedMotion.addEventListener?.("change", setupRevealObserver);
  window.PortfolioAnimations = { init, observeNew };
})();
