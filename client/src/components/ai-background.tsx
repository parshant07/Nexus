import { useEffect, useRef } from "react";

interface AIParticleProps {
  index: number;
}

function AIParticle({ index }: AIParticleProps) {
  const baseDelay = (index * 0.5) % 8;
  
  return (
    <div
      className="ai-particle animate-particle-float"
      style={{
        left: `${(index * 13) % 100}%`,
        top: `${(index * 17) % 100}%`,
        animationDelay: `${baseDelay}s`
      }}
    />
  );
}

interface NeuralNodeProps {
  x: number;
  y: number;
  index: number;
}

function NeuralNode({ x, y, index }: NeuralNodeProps) {
  return (
    <div
      className="neural-node animate-neural-pulse"
      style={{
        left: `${x}%`,
        top: `${y}%`,
        animationDelay: `${index * 0.3}s`
      }}
    />
  );
}

interface NeuralConnectionProps {
  from: { x: number; y: number };
  to: { x: number; y: number };
  index: number;
}

function NeuralConnection({ from, to, index }: NeuralConnectionProps) {
  const length = Math.sqrt(Math.pow(to.x - from.x, 2) + Math.pow(to.y - from.y, 2));
  const angle = Math.atan2(to.y - from.y, to.x - from.x) * (180 / Math.PI);
  
  return (
    <div
      className="neural-connection animate-neural-pulse"
      style={{
        left: `${from.x}%`,
        top: `${from.y}%`,
        width: `${length}%`,
        transform: `rotate(${angle}deg)`,
        animationDelay: `${index * 0.2}s`
      }}
    />
  );
}

export function AIBackground() {
  const particles = Array.from({ length: 20 }, (_, i) => i);
  
  // Neural network nodes positions
  const nodes = [
    { x: 15, y: 20 },
    { x: 35, y: 15 },
    { x: 25, y: 40 },
    { x: 45, y: 35 },
    { x: 60, y: 25 },
    { x: 75, y: 45 },
    { x: 85, y: 20 },
    { x: 70, y: 60 },
    { x: 90, y: 70 },
    { x: 80, y: 85 }
  ];

  // Create connections between nearby nodes
  const connections = nodes.flatMap((node, i) =>
    nodes
      .slice(i + 1)
      .filter(other => {
        const distance = Math.sqrt(Math.pow(other.x - node.x, 2) + Math.pow(other.y - node.y, 2));
        return distance < 30; // Connect nodes within 30% distance
      })
      .map((other, j) => ({ from: node, to: other, index: i + j }))
  );

  return (
    <div className="ai-background">
      {/* Floating AI Particles */}
      <div className="ai-particles">
        {particles.map(index => (
          <AIParticle key={index} index={index} />
        ))}
      </div>

      {/* Neural Network */}
      <div className="ai-neural-network">
        {/* Render connections first (behind nodes) */}
        {connections.map((connection, index) => (
          <NeuralConnection
            key={`connection-${index}`}
            from={connection.from}
            to={connection.to}
            index={index}
          />
        ))}
        
        {/* Render nodes on top */}
        {nodes.map((node, index) => (
          <NeuralNode
            key={`node-${index}`}
            x={node.x}
            y={node.y}
            index={index}
          />
        ))}
      </div>

      {/* Orbiting Elements */}
      <div className="absolute top-1/4 left-1/4 w-32 h-32">
        <div className="animate-orbit">
          <div className="w-3 h-3 bg-nexus-primary rounded-full opacity-60"></div>
        </div>
      </div>
      
      <div className="absolute top-2/3 right-1/3 w-24 h-24">
        <div className="animate-orbit animation-delay-2000">
          <div className="w-2 h-2 bg-nexus-primary-light rounded-full opacity-50"></div>
        </div>
      </div>

      {/* Gradient Shifting Background */}
      <div
        className="absolute inset-0 opacity-20 animate-gradient-shift"
        style={{
          background: `linear-gradient(45deg, 
            var(--nexus-primary), 
            transparent, 
            var(--nexus-primary-light), 
            transparent, 
            var(--nexus-primary)
          )`,
        }}
      />
    </div>
  );
}

export function MatrixRain() {
  const matrixChars = ['0', '1', 'α', 'β', 'γ', 'Δ', 'λ', 'π', 'Σ', 'Ω'];
  const columns = Array.from({ length: 20 }, (_, i) => i);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-30">
      {columns.map(col => (
        <div
          key={col}
          className="absolute text-nexus-primary text-xs font-mono animate-matrix-rain"
          style={{
            left: `${col * 5}%`,
            animationDelay: `${col * 0.2}s`,
            animationDuration: `${3 + (col % 2)}s`
          }}
        >
          {matrixChars[col % matrixChars.length]}
        </div>
      ))}
    </div>
  );
}

export function PulsingOrbs() {
  return (
    <div className="absolute inset-0 pointer-events-none">
      <div className="absolute top-20 left-10 w-72 h-72 bg-nexus-primary opacity-20 rounded-full blur-3xl animate-pulse-glow"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-nexus-primary-light opacity-15 rounded-full blur-3xl animate-pulse-glow animation-delay-2000"></div>
      <div className="absolute top-1/2 left-1/2 w-48 h-48 bg-nexus-primary opacity-10 rounded-full blur-2xl animate-pulse-glow animation-delay-4000 transform -translate-x-1/2 -translate-y-1/2"></div>
    </div>
  );
}