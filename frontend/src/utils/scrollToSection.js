/**
 * Smoothly scroll to an in-page section ID while accounting for the fixed header
 * and respecting prefers-reduced-motion without triggering page reloads.
 */
export function scrollToSection(sectionId) {
  const id = String(sectionId || "").replace(/^#/, "");
  if (!id) return false;

  const target = document.getElementById(id);
  if (!target) return false;

  const prefersReduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const header = document.querySelector("header") || document.querySelector("nav");
  const offset = header ? header.offsetHeight : 80;
  const top = Math.max(0, window.scrollY + target.getBoundingClientRect().top - offset + 2);

  window.scrollTo({
    top,
    behavior: prefersReduced ? "auto" : "smooth",
  });

  if (window.location.pathname === "/") {
    const nextHash = id === "home" ? "" : `#${id}`;
    window.history.replaceState(null, "", `/${nextHash}`);
  }

  return true;
}
