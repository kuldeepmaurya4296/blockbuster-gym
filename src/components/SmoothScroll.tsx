import { useEffect, useRef } from "react";
import Lenis from "lenis";
import { useLocation } from "react-router-dom";

export const SmoothScroll = () => {
  const location = useLocation();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
      autoRaf: true,
    });

    lenisRef.current = lenis;

    // Only enable on desktop for better mobile performance
    const isMobile = window.innerWidth < 768;

    if (isMobile) {
      lenis.destroy();
      document.documentElement.style.scrollBehavior = 'smooth';
    }

    return () => {
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    // Reset scroll on route change
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);

  return null;
};
