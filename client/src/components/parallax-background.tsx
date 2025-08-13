import { useEffect, useState } from "react";

export function ParallaxBackground() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Primary Background Layer */}
      <div 
        className="fixed inset-0 w-full h-full z-0 overflow-hidden"
        style={{
          background: `
            linear-gradient(135deg, 
              rgba(0, 0, 0, 0.9) 0%, 
              rgba(15, 23, 42, 0.8) 50%, 
              rgba(0, 0, 0, 0.95) 100%
            )
          `,
        }}
      >
        {/* Moving Gradient Layer */}
        <div
          className="absolute inset-0 w-full h-full"
          style={{
            background: `
              radial-gradient(circle at 30% 20%, rgba(0, 255, 255, 0.15) 0%, transparent 50%),
              radial-gradient(circle at 70% 80%, rgba(147, 51, 234, 0.1) 0%, transparent 50%),
              radial-gradient(circle at 20% 70%, rgba(59, 130, 246, 0.1) 0%, transparent 50%)
            `,
            transform: `translateY(${scrollY * 0.5}px)`,
            willChange: "transform",
          }}
        />
        
        {/* Floating Particles */}
        <div
          className="absolute inset-0 w-full h-full"
          style={{
            backgroundImage: `
              radial-gradient(circle, rgba(0, 255, 255, 0.6) 1px, transparent 1px),
              radial-gradient(circle, rgba(147, 51, 234, 0.4) 1px, transparent 1px),
              radial-gradient(circle, rgba(59, 130, 246, 0.5) 1px, transparent 1px)
            `,
            backgroundSize: "100px 100px, 150px 150px, 200px 200px",
            backgroundPosition: `0 ${scrollY * -0.3}px, 50px ${scrollY * -0.2}px, 25px ${scrollY * -0.4}px`,
            willChange: "background-position",
            opacity: 0.7,
          }}
        />
        
        {/* Grid Pattern */}
        <div
          className="absolute inset-0 w-full h-full"
          style={{
            backgroundImage: `
              linear-gradient(rgba(0, 255, 255, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0, 255, 255, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: "50px 50px",
            backgroundPosition: `0 ${scrollY * -0.1}px`,
            willChange: "background-position",
            opacity: 0.3,
          }}
        />
      </div>
    </>
  );
}