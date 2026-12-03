import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Global smooth-scrolling controller powered by Lenis and synchronized with
 * GSAP ScrollTrigger. Respects prefers-reduced-motion cleanly.
 */
function SmoothScrollProvider() {
  const { pathname } = useLocation();

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      window.__lenis = null;
      return undefined;
    }

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.1,
    });

    window.__lenis = lenis;

    const handleScroll = () => {
      ScrollTrigger.update();
    };
    lenis.on("scroll", handleScroll);

    const updateRaf = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateRaf);
    gsap.ticker.lagSmoothing(0);

    const handleReducedMotionChange = (e) => {
      if (e.matches) {
        gsap.ticker.remove(updateRaf);
        lenis.off("scroll", handleScroll);
        lenis.destroy();
        if (window.__lenis === lenis) window.__lenis = null;
      }
    };
    mq.addEventListener("change", handleReducedMotionChange);

    return () => {
      mq.removeEventListener("change", handleReducedMotionChange);
      gsap.ticker.remove(updateRaf);
      lenis.off("scroll", handleScroll);
      lenis.destroy();
      if (window.__lenis === lenis) {
        window.__lenis = null;
      }
    };
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (window.__lenis) {
        window.__lenis.resize();
      }
      ScrollTrigger.refresh();
    }, 120);
    return () => clearTimeout(timer);
  }, [pathname]);

  return null;
}

export default SmoothScrollProvider;
