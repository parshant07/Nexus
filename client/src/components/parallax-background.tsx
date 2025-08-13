import { useEffect, useState } from "react";
import { FluidBackground } from './fluid-background';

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
          backgroundImage: "url('https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2074&q=80')",
          transform: `translateY(${scrollY * 0.3}px) scale(1.1)`,
          filter: "blur(1px) brightness(0.9) contrast(1.1) saturate(0.3)",
        }}
      />
      
      {/* Light grey gradient overlay */}
      <div 
        className="fixed inset-0 w-full h-screen z-1"
        style={{
          background: `linear-gradient(
            135deg, 
            rgba(var(--nexus-bg-rgb), 0.9) 0%, 
            rgba(229, 231, 235, 0.25) 25%,
            rgba(var(--nexus-bg-rgb), 0.7) 50%, 
            rgba(249, 250, 251, 0.15) 75%,
            rgba(var(--nexus-bg-rgb), 0.95) 100%
          )`,
          transform: `translateY(${scrollY * 0.1}px)`,
        }}
      />

      {/* Fluid gradient wave and particle effects */}
      <FluidBackground />

      {/* Animated purple accent elements */}
      <div 
        className="fixed inset-0 w-full h-screen"
        style={{
          transform: `translateY(${scrollY * 0.2}px)`,
          zIndex: 3
        }}
      >
        <div className="absolute top-20 right-20 w-96 h-96 bg-gradient-to-br from-gray-200/15 to-gray-300/8 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-40 left-20 w-80 h-80 bg-gradient-to-tr from-gray-100/12 to-gray-200/8 rounded-full blur-2xl animate-pulse animation-delay-3000" />
      </div>
    </>
  );
}