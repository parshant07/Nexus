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

  // Calculate transformations based on scroll
  const robotRotateY = scrollY * 0.1;
  const robotRotateX = Math.sin(scrollY * 0.002) * 15;
  const humanRotateY = -scrollY * 0.08;
  const humanRotateX = Math.cos(scrollY * 0.002) * 10;
  const floatOffset = Math.sin(scrollY * 0.003) * 30;

  return (
    <>
      {/* Dark space background with stars */}
      <div className="fixed inset-0 w-full h-full z-0 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        {/* Animated stars */}
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="absolute bg-white rounded-full opacity-60"
            style={{
              width: Math.random() * 3 + 1 + "px",
              height: Math.random() * 3 + 1 + "px",
              left: Math.random() * 100 + "%",
              top: Math.random() * 100 + "%",
              animation: `twinkle ${Math.random() * 3 + 2}s ease-in-out infinite`,
              animationDelay: Math.random() * 2 + "s",
            }}
          />
        ))}
      </div>

      {/* Main 3D Scene Container */}
      <div 
        className="fixed inset-0 w-full h-full z-0 overflow-hidden pointer-events-none"
        style={{
          perspective: "1500px",
          perspectiveOrigin: "center center",
        }}
      >
        {/* Robot Figure */}
        <div
          className="absolute"
          style={{
            left: "20%",
            top: "30%",
            transform: `
              translateY(${scrollY * 0.2 + floatOffset}px)
              translateX(${scrollY * 0.1}px)
              rotateY(${robotRotateY}deg)
              rotateX(${robotRotateX}deg)
              translateZ(100px)
              scale(${1 + scrollY * 0.0002})
            `,
            transformStyle: "preserve-3d",
            willChange: "transform",
          }}
        >
          <svg width="200" height="300" viewBox="0 0 200 300" className="drop-shadow-2xl">
            {/* Robot Body */}
            <rect x="60" y="100" width="80" height="100" rx="10" fill="url(#robotGradient)" stroke="#00ffff" strokeWidth="2"/>
            {/* Robot Head */}
            <rect x="70" y="40" width="60" height="70" rx="15" fill="url(#robotGradient)" stroke="#00ffff" strokeWidth="2"/>
            {/* Robot Eyes */}
            <circle cx="85" cy="70" r="8" fill="#00ffff" className="animate-pulse"/>
            <circle cx="115" cy="70" r="8" fill="#00ffff" className="animate-pulse"/>
            {/* Robot Arms */}
            <rect x="30" y="110" width="25" height="60" rx="12" fill="url(#robotGradient)" stroke="#00ffff" strokeWidth="2"/>
            <rect x="145" y="110" width="25" height="60" rx="12" fill="url(#robotGradient)" stroke="#00ffff" strokeWidth="2"/>
            {/* Robot Legs */}
            <rect x="70" y="200" width="20" height="80" rx="10" fill="url(#robotGradient)" stroke="#00ffff" strokeWidth="2"/>
            <rect x="110" y="200" width="20" height="80" rx="10" fill="url(#robotGradient)" stroke="#00ffff" strokeWidth="2"/>
            
            <defs>
              <linearGradient id="robotGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1a365d"/>
                <stop offset="50%" stopColor="#2d5a87"/>
                <stop offset="100%" stopColor="#1a365d"/>
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Human Figure */}
        <div
          className="absolute"
          style={{
            right: "20%",
            top: "35%",
            transform: `
              translateY(${scrollY * -0.15 - floatOffset * 0.7}px)
              translateX(${-scrollY * 0.08}px)
              rotateY(${humanRotateY}deg)
              rotateX(${humanRotateX}deg)
              translateZ(50px)
              scale(${1 + scrollY * 0.0001})
            `,
            transformStyle: "preserve-3d",
            willChange: "transform",
          }}
        >
          <svg width="180" height="280" viewBox="0 0 180 280" className="drop-shadow-2xl">
            {/* Human Body */}
            <ellipse cx="90" cy="140" rx="35" ry="60" fill="url(#humanGradient)"/>
            {/* Human Head */}
            <circle cx="90" cy="50" r="30" fill="url(#skinGradient)"/>
            {/* Human Hair */}
            <path d="M60 35 Q90 20 120 35 Q115 45 105 40 Q90 35 75 40 Q65 45 60 35" fill="#8B4513"/>
            {/* Human Eyes */}
            <circle cx="80" cy="45" r="3" fill="#333"/>
            <circle cx="100" cy="45" r="3" fill="#333"/>
            {/* Human Arms */}
            <ellipse cx="55" cy="120" rx="12" ry="40" fill="url(#skinGradient)" transform="rotate(-20 55 120)"/>
            <ellipse cx="125" cy="120" rx="12" ry="40" fill="url(#skinGradient)" transform="rotate(20 125 120)"/>
            {/* Human Legs */}
            <ellipse cx="75" cy="220" rx="12" ry="50" fill="url(#humanGradient)"/>
            <ellipse cx="105" cy="220" rx="12" ry="50" fill="url(#humanGradient)"/>
            
            <defs>
              <linearGradient id="humanGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#4a90e2"/>
                <stop offset="100%" stopColor="#2c5282"/>
              </linearGradient>
              <linearGradient id="skinGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fdbcb4"/>
                <stop offset="100%" stopColor="#f7a399"/>
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Floating Connection Lines */}
        <svg 
          className="absolute inset-0 w-full h-full opacity-40"
          style={{
            transform: `rotateZ(${scrollY * 0.02}deg)`,
          }}
        >
          <defs>
            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00ffff" stopOpacity="0"/>
              <stop offset="50%" stopColor="#00ffff" stopOpacity="0.8"/>
              <stop offset="100%" stopColor="#00ffff" stopOpacity="0"/>
            </linearGradient>
          </defs>
          {/* Animated connection lines */}
          <line x1="25%" y1="40%" x2="75%" y2="50%" stroke="url(#lineGradient)" strokeWidth="2" className="animate-pulse"/>
          <line x1="30%" y1="60%" x2="70%" y2="70%" stroke="url(#lineGradient)" strokeWidth="1" className="animate-pulse" style={{animationDelay: '1s'}}/>
        </svg>

        {/* Floating Geometric Shapes */}
        <div
          className="absolute opacity-20"
          style={{
            left: "10%",
            top: "60%",
            transform: `
              translateY(${scrollY * 0.3}px)
              rotateZ(${scrollY * 0.5}deg)
              scale(${0.8 + Math.sin(scrollY * 0.001) * 0.2})
            `,
          }}
        >
          <div className="w-16 h-16 border-2 border-cyan-400 transform rotate-45 animate-spin" style={{animationDuration: '8s'}}></div>
        </div>

        <div
          className="absolute opacity-20"
          style={{
            right: "10%",
            top: "70%",
            transform: `
              translateY(${-scrollY * 0.2}px)
              rotateZ(${-scrollY * 0.3}deg)
              scale(${0.6 + Math.cos(scrollY * 0.001) * 0.2})
            `,
          }}
        >
          <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full animate-bounce" style={{animationDuration: '3s'}}></div>
        </div>
      </div>
    </>
  );
}