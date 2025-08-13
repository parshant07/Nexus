import { useEffect, useState } from "react";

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
          backgroundImage: "url('https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2134&q=80')",
          transform: `translateY(${scrollY * 0.3}px) scale(1.1)`,
          filter: "blur(1px) brightness(0.4) contrast(1.1)",
        }}
      />
      
      {/* Gradient overlay for better text readability */}
      <div 
        className="fixed inset-0 w-full h-screen z-1"
        style={{
          background: `linear-gradient(
            180deg, 
            rgba(var(--nexus-bg-rgb), 0.7) 0%, 
            rgba(var(--nexus-bg-rgb), 0.5) 50%, 
            rgba(var(--nexus-bg-rgb), 0.8) 100%
          )`,
          transform: `translateY(${scrollY * 0.1}px)`,
        }}
      />
    </>
  );
}