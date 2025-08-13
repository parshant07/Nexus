export function AdvancedNeuralNetwork() {
  const nodes = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 8 + 4,
    pulseDelay: Math.random() * 3,
  }));

  return (
    <div className="absolute inset-0 pointer-events-none opacity-40">
      {/* Animated neural nodes */}
      {nodes.map(node => (
        <div
          key={node.id}
          className="absolute bg-nexus-primary rounded-full animate-neural-pulse"
          style={{
            left: `${node.x}%`,
            top: `${node.y}%`,
            width: `${node.size}px`,
            height: `${node.size}px`,
            animationDelay: `${node.pulseDelay}s`,
          }}
        />
      ))}
      
      {/* SVG connections */}
      <svg className="absolute inset-0 w-full h-full">
        {nodes.map((node, i) =>
          nodes.slice(i + 1).map((other, j) => {
            const distance = Math.sqrt(
              Math.pow(other.x - node.x, 2) + Math.pow(other.y - node.y, 2)
            );
            if (distance < 40) {
              return (
                <line
                  key={`${i}-${j}`}
                  x1={`${node.x}%`}
                  y1={`${node.y}%`}
                  x2={`${other.x}%`}
                  y2={`${other.y}%`}
                  stroke="var(--nexus-primary)"
                  strokeWidth="1"
                  opacity={0.3}
                  className="animate-neural-pulse"
                  style={{ animationDelay: `${(i + j) * 0.2}s` }}
                />
              );
            }
            return null;
          })
        )}
      </svg>
    </div>
  );
}

export function FloatingGeometry() {
  const shapes = Array.from({ length: 8 }, (_, i) => ({
    id: i,
    size: Math.random() * 100 + 50,
    x: Math.random() * 100,
    y: Math.random() * 100,
    rotation: Math.random() * 360,
    duration: Math.random() * 20 + 10,
    delay: Math.random() * 5,
    shape: ['triangle', 'square', 'circle', 'hexagon'][Math.floor(Math.random() * 4)]
  }));

  const getShapeElement = (shape: string, size: number) => {
    const baseClasses = "absolute opacity-10 border border-nexus-primary";
    
    switch (shape) {
      case 'triangle':
        return (
          <div
            className={`${baseClasses} border-transparent border-b-nexus-primary`}
            style={{
              width: 0,
              height: 0,
              borderLeftWidth: size / 2,
              borderRightWidth: size / 2,
              borderBottomWidth: size,
            }}
          />
        );
      case 'square':
        return (
          <div
            className={baseClasses}
            style={{ width: size, height: size }}
          />
        );
      case 'circle':
        return (
          <div
            className={`${baseClasses} rounded-full`}
            style={{ width: size, height: size }}
          />
        );
      case 'hexagon':
        return (
          <div
            className={`${baseClasses} hexagon`}
            style={{ width: size, height: size }}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="absolute inset-0 pointer-events-none">
      {shapes.map(shape => (
        <div
          key={shape.id}
          className="animate-float"
          style={{
            position: 'absolute',
            left: `${shape.x}%`,
            top: `${shape.y}%`,
            transform: `rotate(${shape.rotation}deg)`,
            animationDuration: `${shape.duration}s`,
            animationDelay: `${shape.delay}s`,
          }}
        >
          {getShapeElement(shape.shape, shape.size)}
        </div>
      ))}
    </div>
  );
}

export function CodeRain() {
  const codeSnippets = [
    'if (ai.learning)',
    'function neural()',
    'const brain = new AI()',
    'model.train(data)',
    'prediction.accuracy',
    'algorithm.optimize()',
    'data.transform()',
    'ai.intelligence++',
    'deep.learning.mode',
    'neural.network.active'
  ];

  const drops = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    text: codeSnippets[i % codeSnippets.length],
    left: (i * 7) % 100,
    animationDelay: (i * 0.3) % 5,
    duration: 4 + (i % 3)
  }));

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-20">
      {drops.map(drop => (
        <div
          key={drop.id}
          className="absolute text-nexus-primary text-xs font-mono animate-matrix-rain"
          style={{
            left: `${drop.left}%`,
            animationDelay: `${drop.animationDelay}s`,
            animationDuration: `${drop.duration}s`,
            fontFamily: 'Fira Code, monospace'
          }}
        >
          {drop.text}
        </div>
      ))}
    </div>
  );
}

export function AIWaveform() {
  return (
    <div className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none overflow-hidden opacity-30">
      <svg width="100%" height="100%" viewBox="0 0 1200 200" className="animate-pulse-glow">
        <defs>
          <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style={{ stopColor: 'var(--nexus-primary)', stopOpacity: 0 }} />
            <stop offset="50%" style={{ stopColor: 'var(--nexus-primary)', stopOpacity: 0.8 }} />
            <stop offset="100%" style={{ stopColor: 'var(--nexus-primary)', stopOpacity: 0 }} />
          </linearGradient>
        </defs>
        
        {/* Multiple wave paths for AI waveform effect */}
        <path
          d="M0,100 Q150,50 300,100 T600,100 T900,100 T1200,100"
          stroke="url(#waveGradient)"
          strokeWidth="2"
          fill="none"
          className="animate-pulse-glow"
        />
        <path
          d="M0,120 Q200,80 400,120 T800,120 T1200,120"
          stroke="url(#waveGradient)"
          strokeWidth="1.5"
          fill="none"
          className="animate-pulse-glow animation-delay-1000"
          opacity="0.7"
        />
        <path
          d="M0,80 Q100,40 200,80 T400,80 T600,80 T800,80 T1000,80 T1200,80"
          stroke="url(#waveGradient)"
          strokeWidth="1"
          fill="none"
          className="animate-pulse-glow animation-delay-2000"
          opacity="0.5"
        />
      </svg>
    </div>
  );
}