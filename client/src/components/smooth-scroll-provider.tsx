import { useEffect } from "react";

declare global {
  interface Window {
    Lenis?: any;
  }
}

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const initLenis = async () => {
      if (typeof window === "undefined") return;
      
      // Load Lenis from CDN
      if (!window.Lenis) {
        const script = document.createElement("script");
        script.src = "https://unpkg.com/@lenis/core@1.1.0/dist/lenis.min.js";
        script.async = true;
        document.head.appendChild(script);
        
        return new Promise<void>((resolve) => {
          script.onload = () => resolve();
        });
      }
    };

    const setupLenis = () => {
      if (!window.Lenis) return;
      
      const lenis = new window.Lenis({
        duration: 1.2,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        direction: "vertical",
        gestureDirection: "vertical",
        smooth: true,
        mouseMultiplier: 1,
        smoothTouch: false,
        touchMultiplier: 2,
        infinite: false,
      });

      function raf(time: number) {
        lenis.raf(time);
        requestAnimationFrame(raf);
      }
      requestAnimationFrame(raf);

      // Handle anchor clicks for smooth scrolling
      document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener("click", function (e) {
          e.preventDefault();
          const href = this.getAttribute("href");
          if (href) {
            const target = document.querySelector(href);
            if (target) {
              lenis.scrollTo(target);
            }
          }
        });
      });

      return () => {
        lenis.destroy();
      };
    };

    initLenis().then(() => {
      setTimeout(setupLenis, 100);
    });
  }, []);

  return <>{children}</>;
}
