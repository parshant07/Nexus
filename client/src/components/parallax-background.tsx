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

  // 7D object calculations - multi-dimensional rotations
  const rotateX = scrollY * 0.1;
  const rotateY = scrollY * 0.08;
  const rotateZ = scrollY * 0.05;
  const rotateW = Math.sin(scrollY * 0.003) * 30; // 4th dimension
  const rotateV = Math.cos(scrollY * 0.002) * 25; // 5th dimension
  const rotateU = Math.sin(scrollY * 0.004) * 20; // 6th dimension
  const rotateT = Math.cos(scrollY * 0.005) * 15; // 7th dimension
  
  const translateZ = Math.sin(scrollY * 0.001) * 100;
  const scale = 1 + Math.sin(scrollY * 0.002) * 0.3;

  return (
    <>
      {/* Dark space background */}
      <div className="fixed inset-0 w-full h-full z-0 bg-gradient-to-br from-black via-purple-900 to-black">
        {/* Animated starfield */}
        {[...Array(100)].map((_, i) => (
          <div
            key={i}
            className="absolute bg-white rounded-full"
            style={{
              width: Math.random() * 2 + 1 + "px",
              height: Math.random() * 2 + 1 + "px",
              left: Math.random() * 100 + "%",
              top: Math.random() * 100 + "%",
              opacity: Math.random() * 0.8 + 0.2,
              animation: `twinkle ${Math.random() * 4 + 2}s ease-in-out infinite`,
              animationDelay: Math.random() * 3 + "s",
            }}
          />
        ))}
      </div>

      {/* 7D Hyperdimensional Object */}
      <div 
        className="fixed inset-0 w-full h-full z-0 overflow-hidden pointer-events-none"
        style={{
          perspective: "2000px",
          perspectiveOrigin: "center center",
        }}
      >
        {/* Central 7D Core */}
        <div
          className="absolute left-1/2 top-1/2 w-96 h-96"
          style={{
            transform: `
              translate(-50%, -50%)
              translateY(${scrollY * 0.2}px)
              translateZ(${translateZ}px)
              rotateX(${rotateX + rotateW}deg)
              rotateY(${rotateY + rotateV}deg)
              rotateZ(${rotateZ + rotateU}deg)
              scale(${scale})
            `,
            transformStyle: "preserve-3d",
            willChange: "transform",
          }}
        >
          {/* Multi-layered hypercube structure */}
          {[...Array(7)].map((_, i) => (
            <div
              key={i}
              className="absolute inset-0 border-2 rounded-lg"
              style={{
                borderColor: `hsl(${180 + i * 30}, 70%, 50%)`,
                transform: `
                  rotateX(${i * 25 + rotateX}deg)
                  rotateY(${i * 30 + rotateY}deg)
                  rotateZ(${i * 20 + rotateZ}deg)
                  translateZ(${i * 20 - 60}px)
                  scale(${1 - i * 0.1})
                `,
                opacity: 0.7 - i * 0.08,
                transformStyle: "preserve-3d",
                animation: `float3d ${6 + i}s ease-in-out infinite`,
                animationDelay: `${i * 0.5}s`,
              }}
            >
              {/* Inner geometric patterns */}
              <div 
                className="absolute inset-4 border border-current rounded-full opacity-60"
                style={{
                  transform: `rotateX(${rotateV}deg) rotateY(${rotateU}deg)`,
                }}
              />
              <div 
                className="absolute inset-8 border border-current transform rotate-45 opacity-40"
                style={{
                  transform: `rotateZ(${rotateT}deg) rotateX(${rotateW}deg)`,
                }}
              />
            </div>
          ))}
          
          {/* Energy core */}
          <div
            className="absolute inset-1/3 bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 rounded-full opacity-60"
            style={{
              transform: `rotateX(${rotateW}deg) rotateY(${rotateV}deg) rotateZ(${rotateU + rotateT}deg)`,
              filter: "blur(2px)",
              animation: "pulse 3s ease-in-out infinite",
            }}
          />
        </div>

        {/* Orbital 7D Elements */}
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute"
            style={{
              left: "50%",
              top: "50%",
              transform: `
                translate(-50%, -50%)
                rotateX(${i * 30 + rotateX}deg)
                rotateY(${i * 45 + rotateY}deg)
                rotateZ(${i * 60 + rotateZ}deg)
                translateZ(${200 + i * 30}px)
                translateX(${Math.sin(scrollY * 0.001 + i) * 200}px)
                translateY(${Math.cos(scrollY * 0.001 + i) * 150}px)
              `,
              transformStyle: "preserve-3d",
            }}
          >
            <div
              className="w-8 h-8 border-2 border-cyan-400 rounded-full"
              style={{
                background: `hsl(${i * 30 + scrollY * 0.1}, 70%, 50%)`,
                opacity: 0.6,
                animation: `twinkle ${2 + i * 0.3}s ease-in-out infinite`,
              }}
            />
          </div>
        ))}

        {/* Dimensional rifts */}
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 bg-gradient-to-b from-transparent via-cyan-400 to-transparent opacity-30"
            style={{
              height: "200vh",
              left: `${20 + i * 15}%`,
              top: "-50%",
              transform: `
                rotateZ(${i * 15 + scrollY * 0.02}deg)
                translateX(${Math.sin(scrollY * 0.001 + i) * 50}px)
              `,
              animation: `pulse ${4 + i}s ease-in-out infinite`,
            }}
          />
        ))}
      </div>

      {/* Dynamic energy field */}
      <div 
        className="fixed inset-0 w-full h-full z-0 pointer-events-none opacity-20"
        style={{
          background: `
            radial-gradient(circle at ${50 + Math.sin(scrollY * 0.001) * 30}% ${50 + Math.cos(scrollY * 0.001) * 30}%, 
            rgba(0, 255, 255, 0.3) 0%, 
            rgba(128, 0, 255, 0.2) 30%, 
            rgba(255, 0, 128, 0.1) 60%, 
            transparent 80%)
          `,
        }}
      />
    </>
  );
}