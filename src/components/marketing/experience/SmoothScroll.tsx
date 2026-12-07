import { useEffect } from "react";
import { useMotionPrefs } from "./prefs";

/**
 * Lenis smooth scrolling for marketing routes only, desktop + motion allowed.
 * Synced with GSAP ScrollTrigger through gsap.ticker. Loaded lazily.
 */
export const SmoothScroll = () => {
  const { reduced, desktop } = useMotionPrefs();
  useEffect(() => {
    if (reduced || !desktop) return;
    let cleanup = () => {};
    let cancelled = false;
    Promise.all([import("lenis"), import("gsap"), import("gsap/ScrollTrigger")]).then(
      ([{ default: Lenis }, { gsap }, { ScrollTrigger }]) => {
        if (cancelled) return;
        gsap.registerPlugin(ScrollTrigger);
        const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
        lenis.on("scroll", ScrollTrigger.update);
        const tick = (t: number) => lenis.raf(t * 1000);
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);
        cleanup = () => {
          gsap.ticker.remove(tick);
          lenis.destroy();
        };
      },
    );
    return () => {
      cancelled = true;
      cleanup();
    };
  }, [reduced, desktop]);
  return null;
};
