export function FloatingClouds() {
  const clouds = Array.from({ length: 6 }, (_, i) => ({
    id: i,
    size: Math.random() * 120 + 80,
    x: Math.random() * 100,
    y: Math.random() * 100,
    duration: Math.random() * 25 + 15,
    delay: Math.random() * 8,
    opacity: Math.random() * 0.3 + 0.1,
  }));

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {clouds.map(cloud => (
        <div
          key={cloud.id}
          className="absolute animate-cloud-drift"
          style={{
            left: `${cloud.x}%`,
            top: `${cloud.y}%`,
            animationDuration: `${cloud.duration}s`,
            animationDelay: `${cloud.delay}s`,
          }}
        >
          <svg
            width={cloud.size}
            height={cloud.size * 0.6}
            viewBox="0 0 100 60"
            className="opacity-20"
            style={{ filter: 'blur(1px)' }}
          >
            <path
              d="M20,40 Q10,30 20,20 Q30,10 40,15 Q50,5 60,15 Q70,10 80,20 Q90,30 80,40 Q70,50 60,45 Q50,55 40,45 Q30,50 20,40Z"
              fill="var(--nexus-primary)"
              opacity={cloud.opacity}
            />
          </svg>
        </div>
      ))}
    </div>
  );
}

export function AnimatedGridDots() {
  const gridSize = 12;
  const dots = Array.from({ length: gridSize * gridSize }, (_, i) => ({
    id: i,
    x: (i % gridSize) * (100 / gridSize),
    y: Math.floor(i / gridSize) * (100 / gridSize),
    delay: (i * 0.05) % 3,
  }));

  return (
    <div className="absolute inset-0 pointer-events-none opacity-20">
      {dots.map(dot => (
        <div
          key={dot.id}
          className="absolute w-1 h-1 bg-nexus-primary rounded-full animate-dot-pulse"
          style={{
            left: `${dot.x}%`,
            top: `${dot.y}%`,
            animationDelay: `${dot.delay}s`,
          }}
        />
      ))}
    </div>
  );
}

export function SmoothWaves() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      <svg
        className="absolute bottom-0 w-full h-48 opacity-30"
        viewBox="0 0 1200 300"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="waveGradient1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style={{ stopColor: 'var(--nexus-primary)', stopOpacity: 0 }} />
            <stop offset="50%" style={{ stopColor: 'var(--nexus-primary)', stopOpacity: 0.4 }} />
            <stop offset="100%" style={{ stopColor: 'var(--nexus-primary)', stopOpacity: 0 }} />
          </linearGradient>
        </defs>
        
        <path
          d="M0,150 Q300,100 600,150 T1200,150 L1200,300 L0,300 Z"
          fill="url(#waveGradient1)"
          className="animate-wave-gentle"
        />
        
        <path
          d="M0,180 Q200,130 400,180 T800,180 T1200,180 L1200,300 L0,300 Z"
          fill="var(--nexus-primary)"
          opacity="0.1"
          className="animate-wave-gentle animation-delay-1000"
        />
      </svg>
    </div>
  );
}

export function TechCircuits() {
  const circuits = Array.from({ length: 8 }, (_, i) => ({
    id: i,
    x: Math.random() * 80 + 10,
    y: Math.random() * 80 + 10,
    size: Math.random() * 40 + 20,
    rotation: Math.random() * 360,
    delay: Math.random() * 4,
  }));

  return (
    <div className="absolute inset-0 pointer-events-none">
      {circuits.map(circuit => (
        <div
          key={circuit.id}
          className="absolute animate-tech-glow"
          style={{
            left: `${circuit.x}%`,
            top: `${circuit.y}%`,
            transform: `rotate(${circuit.rotation}deg)`,
            animationDelay: `${circuit.delay}s`,
          }}
        >
          <svg
            width={circuit.size}
            height={circuit.size}
            viewBox="0 0 50 50"
            className="opacity-20"
          >
            <circle
              cx="25"
              cy="25"
              r="20"
              fill="none"
              stroke="var(--nexus-primary)"
              strokeWidth="1"
              strokeDasharray="5,5"
            />
            <circle
              cx="25"
              cy="25"
              r="15"
              fill="none"
              stroke="var(--nexus-primary)"
              strokeWidth="0.5"
              opacity="0.6"
            />
            <circle
              cx="25"
              cy="25"
              r="10"
              fill="none"
              stroke="var(--nexus-primary)"
              strokeWidth="0.5"
              opacity="0.4"
            />
            <circle
              cx="25"
              cy="25"
              r="3"
              fill="var(--nexus-primary)"
              opacity="0.8"
            />
          </svg>
        </div>
      ))}
    </div>
  );
}

export function ParallaxShapes() {
  const shapes = Array.from({ length: 5 }, (_, i) => ({
    id: i,
    x: Math.random() * 90 + 5,
    y: Math.random() * 90 + 5,
    size: Math.random() * 60 + 30,
    speed: (i + 1) * 0.5,
    shape: ['diamond', 'triangle', 'pentagon'][i % 3],
  }));

  const getShapePath = (shape: string) => {
    switch (shape) {
      case 'diamond':
        return 'M25,5 L45,25 L25,45 L5,25 Z';
      case 'triangle':
        return 'M25,5 L45,35 L5,35 Z';
      case 'pentagon':
        return 'M25,5 L40,18 L35,38 L15,38 L10,18 Z';
      default:
        return 'M25,5 L45,25 L25,45 L5,25 Z';
    }
  };

  return (
    <div className="absolute inset-0 pointer-events-none">
      {shapes.map(shape => (
        <div
          key={shape.id}
          className="absolute animate-parallax-float"
          style={{
            left: `${shape.x}%`,
            top: `${shape.y}%`,
            animationDuration: `${20 + shape.speed * 2}s`,
            animationDelay: `${shape.speed}s`,
          }}
        >
          <svg
            width={shape.size}
            height={shape.size}
            viewBox="0 0 50 50"
            className="opacity-15"
          >
            <path
              d={getShapePath(shape.shape)}
              fill="none"
              stroke="var(--nexus-primary)"
              strokeWidth="1"
              className="animate-tech-glow"
            />
          </svg>
        </div>
      ))}
    </div>
  );
}