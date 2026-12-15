/**
 * Smoothly scroll to a numeric Y coordinate or DOM element using Lenis when active,
 * falling back to native smooth/instant window scrolling.
 */
export function smoothScrollTo(targetOrY, { offset = 0, immediate = false } = {}) {
  const prefersReduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const shouldInstant = immediate || prefersReduced;

  if (typeof window !== "undefined" && window.__lenis && !shouldInstant) {
    window.__lenis.resize();
    window.__lenis.scrollTo(targetOrY, {
      offset,
      duration: 1.05,
      force: true,
      easing: (t) => 1 - Math.pow(1 - t, 4),
    });
    return;
  }

  let top = 0;
  if (typeof targetOrY === "number") {
    top = Math.max(0, targetOrY + offset);
  } else if (targetOrY && typeof targetOrY.getBoundingClientRect === "function") {
    top = Math.max(0, window.scrollY + targetOrY.getBoundingClientRect().top + offset);
  }

  window.scrollTo({
    top,
    behavior: shouldInstant ? "auto" : "smooth",
  });
}

/**
 * Smoothly scroll to an in-page section ID while accounting for the fixed header
 * and respecting prefers-reduced-motion without triggering page reloads.
 */
export function scrollToSection(sectionId) {
  const id = String(sectionId || "").replace(/^#/, "");
  if (!id) return false;

  const target = document.getElementById(id);
  if (!target) return false;

  if (id === "home") {
    smoothScrollTo(0);
    if (window.location.pathname === "/") {
      window.history.replaceState(null, "", "/");
    }
    return true;
  }

  if (typeof window !== "undefined" && window.__lenis) {
    window.__lenis.resize();
  }

  const header = document.querySelector("header") || document.querySelector("nav");
  const headerHeight = header ? header.offsetHeight : 80;
  const isStickyTopSection = id === "services" || target.classList.contains("of3d-section");
  const top = Math.max(
    0,
    window.scrollY +
      target.getBoundingClientRect().top -
      (isStickyTopSection ? 0 : headerHeight - 2)
  );

  smoothScrollTo(top);

  if (window.location.pathname === "/") {
    const nextHash = id === "home" ? "" : `#${id}`;
    window.history.replaceState(null, "", `/${nextHash}`);
  }

  return true;
}

/**
 * Retry scrolling to a section after cross-route navigation (e.g. while AnimatePresence exits).
 * Returns a cleanup function to cancel pending timers.
 */
export function scrollToSectionWithRetry(sectionId, maxWaitMs = 900) {
  if (scrollToSection(sectionId)) {
    return () => {};
  }

  const startedAt = performance.now();
  let timerId = 0;

  const attempt = () => {
    if (scrollToSection(sectionId)) return;
    if (performance.now() - startedAt < maxWaitMs) {
      timerId = window.setTimeout(attempt, 60);
    }
  };

  timerId = window.setTimeout(attempt, 60);
  return () => window.clearTimeout(timerId);
}
