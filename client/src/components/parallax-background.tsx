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
      {/* Fixed Background - Never moves */}
      <div className="fixed inset-0 w-full h-full z-0">
        <div
          className="absolute inset-0 w-full h-full"
          style={{
            backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.6)), url('https://images.unsplash.com/photo-1639762681485-074b7f938ba0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2832&q=80')`,
            backgroundSize: "cover",
            backgroundPosition: "center center",
            backgroundRepeat: "no-repeat",
            backgroundAttachment: "fixed",
          }}
        />
      </div>

      {/* Parallax Layer 1 - Slow movement */}
      <div 
        className="fixed inset-0 w-full h-full z-1 pointer-events-none opacity-30"
        style={{
          transform: `translateY(${scrollY * 0.1}px)`,
          willChange: "transform",
        }}
      >
        <div
          className="absolute inset-0 w-full h-full"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2952&q=80')`,
            backgroundSize: "120% 120%",
            backgroundPosition: "center center",
            backgroundRepeat: "no-repeat",
          }}
        />
      </div>

      {/* Parallax Layer 2 - Medium movement with rotation */}
      <div 
        className="fixed inset-0 w-full h-full z-2 pointer-events-none opacity-20"
        style={{
          transform: `translateY(${scrollY * 0.2}px) rotate(${scrollY * 0.01}deg)`,
          willChange: "transform",
        }}
      >
        <div className="absolute inset-0 w-full h-full">
          {/* Floating geometric shapes */}
          <div 
            className="absolute w-32 h-32 border-2 border-cyan-400/30 rotate-45"
            style={{
              left: "20%",
              top: "30%",
              transform: `rotate(${45 + scrollY * 0.05}deg)`,
            }}
          />
          <div 
            className="absolute w-24 h-24 border border-purple-400/30 rounded-full"
            style={{
              right: "25%",
              top: "50%",
              transform: `scale(${1 + Math.sin(scrollY * 0.002) * 0.2})`,
            }}
          />
          <div 
            className="absolute w-16 h-16 bg-gradient-to-r from-cyan-400/20 to-blue-400/20 transform rotate-45"
            style={{
              left: "70%",
              top: "70%",
              transform: `rotate(${scrollY * 0.03}deg) translateY(${Math.sin(scrollY * 0.001) * 20}px)`,
            }}
          />
        </div>
      </div>

      {/* Parallax Layer 3 - Fast movement for particles */}
      <div 
        className="fixed inset-0 w-full h-full z-3 pointer-events-none opacity-40"
        style={{
          transform: `translateY(${scrollY * 0.5}px)`,
          willChange: "transform",
        }}
      >
        {/* Moving particles */}
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute bg-cyan-400/60 rounded-full"
            style={{
              width: Math.random() * 4 + 2 + "px",
              height: Math.random() * 4 + 2 + "px",
              left: Math.random() * 100 + "%",
              top: Math.random() * 200 + "%",
              transform: `translateY(${scrollY * (0.3 + Math.random() * 0.4)}px)`,
              animation: `twinkle ${Math.random() * 3 + 2}s ease-in-out infinite`,
              animationDelay: Math.random() * 2 + "s",
            }}
          />
        ))}
      </div>

      {/* Dynamic gradient overlay that changes with scroll */}
      <div 
        className="fixed inset-0 w-full h-full z-4 pointer-events-none"
        style={{
          background: `radial-gradient(circle at ${50 + Math.sin(scrollY * 0.001) * 30}% ${50 + Math.cos(scrollY * 0.001) * 30}%, rgba(0, 255, 255, ${0.1 + Math.sin(scrollY * 0.002) * 0.05}) 0%, transparent 70%)`,
          opacity: 0.6,
        }}
      />
    </>
  );
}