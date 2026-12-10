(() => {
  "use strict";

  // Hides only elements that start below the viewport, then reveals each one
  // once as it scrolls in. Without IntersectionObserver nothing is hidden.
  function initReveal() {
    if (!("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      (entries, obs) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("isVisible");
          obs.unobserve(entry.target);
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -5% 0px" },
    );

    for (const node of document.querySelectorAll("[data-reveal]")) {
      if (node.getBoundingClientRect().top < window.innerHeight) continue;
      node.classList.add("willReveal");
      observer.observe(node);
    }
  }

  function init() {
    const year = document.getElementById("year");
    if (year) year.textContent = String(new Date().getFullYear());
    initReveal();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
