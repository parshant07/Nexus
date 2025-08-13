import { useEffect, useState } from "react";
import { SimpleTestBackground } from './simple-test-background';

export function ParallaxBackground() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    // Use passive listener for better performance
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Main parallax background */}
      <div 
        className="fixed inset-0 w-full h-screen z-0 bg-cover bg-center bg-no-repeat parallax-bg"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1518837695005-2083093ee35b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')",
          transform: `translateY(${scrollY * 0.3}px) scale(1.1)`,
          filter: "blur(1px) brightness(0.2) contrast(1.2) hue-rotate(240deg)",
        }}
      />
      
      {/* Purple gradient overlay */}
      <div 
        className="fixed inset-0 w-full h-screen z-1"
        style={{
          background: `linear-gradient(
            135deg, 
            rgba(var(--nexus-bg-rgb), 0.9) 0%, 
            rgba(88, 28, 135, 0.3) 25%,
            rgba(var(--nexus-bg-rgb), 0.7) 50%, 
            rgba(124, 58, 237, 0.2) 75%,
            rgba(var(--nexus-bg-rgb), 0.95) 100%
          )`,
          transform: `translateY(${scrollY * 0.1}px)`,
        }}
      />

      {/* Fluid gradient wave and particle effects */}
      <SimpleTestBackground />

      {/* Animated purple accent elements */}
      <div 
        className="fixed inset-0 w-full h-screen"
        style={{
          transform: `translateY(${scrollY * 0.2}px)`,
          zIndex: 3
        }}
      >
        <div className="absolute top-20 right-20 w-96 h-96 bg-gradient-to-br from-purple-500/10 to-violet-600/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-40 left-20 w-80 h-80 bg-gradient-to-tr from-indigo-500/10 to-purple-500/5 rounded-full blur-2xl animate-pulse animation-delay-3000" />
      </div>
    </>
  );
}