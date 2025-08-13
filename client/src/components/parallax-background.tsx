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

  // Calculate rotation and movement based on scroll
  const rotateX = scrollY * 0.05; // Subtle X rotation
  const rotateY = scrollY * 0.02; // Subtle Y rotation
  const translateZ = Math.sin(scrollY * 0.001) * 50; // Oscillating Z movement

  return (
    <>
      {/* Main 3D Background */}
      <div 
        className="fixed inset-0 w-full h-full z-0 overflow-hidden"
        style={{
          perspective: "2000px",
          perspectiveOrigin: "center center",
          minHeight: "100vh",
          height: "100%",
        }}
      >
        <div
          className="absolute inset-0 w-full h-full"
          style={{
            background: `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.5)), url('https://images.unsplash.com/photo-1639762681485-074b7f938ba0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2832&q=80')`,
            backgroundSize: "120% 120%",
            backgroundPosition: `${50 + scrollY * 0.02}% ${50 + scrollY * 0.01}%`,
            backgroundRepeat: "no-repeat",
            transform: `
              translateY(${scrollY * 0.3}px) 
              translateZ(${translateZ}px)
              rotateX(${rotateX}deg) 
              rotateY(${rotateY}deg)
              scale(1.1)
            `,
            transformStyle: "preserve-3d",
            willChange: "transform, background-position",
            minHeight: "120vh",
          }}
        />
        
        {/* Secondary layer for depth */}
        <div
          className="absolute inset-0 w-full h-full opacity-20"
          style={{
            background: `url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2952&q=80')`,
            backgroundSize: "cover",
            backgroundPosition: `${50 - scrollY * 0.01}% ${50 - scrollY * 0.005}%`,
            backgroundRepeat: "no-repeat",
            transform: `
              translateY(${scrollY * 0.1}px) 
              translateZ(${translateZ * 0.5}px)
              rotateX(${-rotateX * 0.5}deg) 
              rotateY(${-rotateY * 0.5}deg)
            `,
            transformStyle: "preserve-3d",
            willChange: "transform, background-position",
          }}
        />
      </div>
      
      {/* Animated particles overlay */}
      <div 
        className="fixed inset-0 w-full h-full z-0 pointer-events-none opacity-30"
        style={{
          background: `radial-gradient(circle at ${50 + Math.sin(scrollY * 0.001) * 20}% ${50 + Math.cos(scrollY * 0.001) * 20}%, rgba(0, 255, 255, 0.1) 0%, transparent 50%)`,
          animation: "pulse 4s ease-in-out infinite",
        }}
      />
    </>
  );
}