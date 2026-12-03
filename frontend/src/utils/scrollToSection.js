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
    window.__lenis.scrollTo(targetOrY, {
      offset,
      duration: 1.1,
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

  const header = document.querySelector("header") || document.querySelector("nav");
  const headerHeight = header ? header.offsetHeight : 80;

  smoothScrollTo(target, { offset: -headerHeight + 2 });

  if (window.location.pathname === "/") {
    const nextHash = id === "home" ? "" : `#${id}`;
    window.history.replaceState(null, "", `/${nextHash}`);
  }

  return true;
}
