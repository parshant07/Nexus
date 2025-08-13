import { useEffect, useState } from "react";

export function ParallaxBackground() {
  const [scrollY, setScrollY] = useState(0);
  const [time, setTime] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    const animationTimer = setInterval(() => {
      setTime(prev => prev + 0.1);
    }, 50);

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearInterval(animationTimer);
    };
  }, []);

  // Calculate 3D transformations based on scroll
  const rotateX = scrollY * 0.05;
  const rotateY = scrollY * 0.02;
  const translateZ = Math.sin(scrollY * 0.001) * 50;

  return (
    <>
      {/* AI Animated 3D Background */}
      <div 
        className="fixed inset-0 w-full h-full z-0 overflow-hidden"
        style={{
          perspective: "2000px",
          perspectiveOrigin: "center center",
          minHeight: "100vh",
          height: "100%",
        }}
      >
        {/* Main AI Animation Layer */}
        <div
          className="absolute inset-0 w-full h-full ai-neural-network"
          style={{
            transform: `
              translateY(${scrollY * 0.3}px) 
              translateZ(${translateZ}px)
              rotateX(${rotateX}deg) 
              rotateY(${rotateY}deg)
              scale(1.1)
            `,
            transformStyle: "preserve-3d",
            willChange: "transform",
            minHeight: "120vh",
            background: `
              radial-gradient(circle at ${20 + Math.sin(time) * 30}% ${30 + Math.cos(time) * 40}%, 
                rgba(0, 255, 255, 0.3) 0%, transparent 40%),
              radial-gradient(circle at ${70 + Math.cos(time * 0.7) * 25}% ${60 + Math.sin(time * 0.8) * 35}%, 
                rgba(147, 51, 234, 0.2) 0%, transparent 50%),
              radial-gradient(circle at ${40 + Math.sin(time * 1.2) * 20}% ${80 + Math.cos(time * 0.9) * 30}%, 
                rgba(59, 130, 246, 0.25) 0%, transparent 45%),
              linear-gradient(45deg, 
                rgba(0, 0, 0, 0.9) 0%, 
                rgba(15, 23, 42, 0.8) 50%, 
                rgba(0, 0, 0, 0.95) 100%)
            `,
          }}
        />
        
        {/* AI Circuit Pattern Layer */}
        <div
          className="absolute inset-0 w-full h-full ai-circuit-pattern"
          style={{
            transform: `
              translateY(${scrollY * 0.15}px) 
              translateZ(${translateZ * 0.3}px)
              rotateX(${-rotateX * 0.3}deg) 
              rotateY(${-rotateY * 0.3}deg)
            `,
            transformStyle: "preserve-3d",
            willChange: "transform",
            opacity: 0.4,
          }}
        />
        
        {/* Floating AI Particles */}
        <div
          className="absolute inset-0 w-full h-full ai-particles"
          style={{
            transform: `
              translateY(${scrollY * 0.1}px) 
              translateZ(${translateZ * 0.7}px)
              rotateX(${rotateX * 0.2}deg) 
              rotateY(${rotateY * 0.5}deg)
            `,
            transformStyle: "preserve-3d",
            willChange: "transform",
            opacity: 0.6,
          }}
        />
        
        {/* Neural Network Grid */}
        <div
          className="absolute inset-0 w-full h-full ai-neural-grid"
          style={{
            transform: `
              translateY(${scrollY * 0.2}px) 
              translateZ(${translateZ * 0.4}px)
              rotateX(${-rotateX * 0.4}deg) 
              rotateY(${rotateY * 0.3}deg)
            `,
            transformStyle: "preserve-3d",
            willChange: "transform",
            opacity: 0.3,
          }}
        />
      </div>
      
      {/* Dynamic Light Rays */}
      <div 
        className="fixed inset-0 w-full h-full z-0 pointer-events-none ai-light-rays"
        style={{
          opacity: 0.5,
          transform: `rotate(${time * 2}deg)`,
        }}
      />
    </>
  );
}