import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  color: string;
}

export function FluidBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const animationRef = useRef<number>();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const initParticles = () => {
      particlesRef.current = [];
      const particleCount = Math.min(120, Math.floor((canvas.width * canvas.height) / 12000));
      
      for (let i = 0; i < particleCount; i++) {
        const colors = ['#e5e7eb', '#f3f4f6', '#d1d5db', '#f9fafb', '#9ca3af'];
        particlesRef.current.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 1.2,
          vy: (Math.random() - 0.5) * 1.2,
          size: Math.random() * 3 + 0.5,
          opacity: Math.random() * 0.7 + 0.2,
          color: colors[Math.floor(Math.random() * colors.length)]
        });
      }
    };

    const drawGradientWaves = (time: number) => {
      // Create multiple gradient layers for more complex effects
      const gradient1 = ctx.createRadialGradient(canvas.width/2, canvas.height/2, 0, canvas.width/2, canvas.height/2, Math.max(canvas.width, canvas.height));
      gradient1.addColorStop(0, 'rgba(229, 231, 235, 0.25)');
      gradient1.addColorStop(0.4, 'rgba(249, 250, 251, 0.12)');
      gradient1.addColorStop(0.8, 'rgba(209, 213, 219, 0.18)');
      gradient1.addColorStop(1, 'rgba(229, 231, 235, 0.08)');

      const gradient2 = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      gradient2.addColorStop(0, 'rgba(209, 213, 219, 0.18)');
      gradient2.addColorStop(0.3, 'rgba(229, 231, 235, 0.10)');
      gradient2.addColorStop(0.7, 'rgba(249, 250, 251, 0.15)');
      gradient2.addColorStop(1, 'rgba(209, 213, 219, 0.12)');

      const gradient3 = ctx.createLinearGradient(canvas.width, 0, 0, canvas.height);
      gradient3.addColorStop(0, 'rgba(249, 250, 251, 0.15)');
      gradient3.addColorStop(0.5, 'rgba(229, 231, 235, 0.06)');
      gradient3.addColorStop(1, 'rgba(209, 213, 219, 0.12)');

      // First flowing wave layer
      ctx.fillStyle = gradient1;
      ctx.beginPath();
      ctx.moveTo(0, canvas.height);
      
      for (let x = 0; x <= canvas.width; x += 8) {
        const y = canvas.height * 0.6 + 
                  Math.sin((x * 0.008) + (time * 0.002)) * 60 + 
                  Math.sin((x * 0.003) + (time * 0.001)) * 40 +
                  Math.sin((x * 0.015) + (time * 0.003)) * 20;
        ctx.lineTo(x, y);
      }
      
      ctx.lineTo(canvas.width, canvas.height);
      ctx.closePath();
      ctx.fill();

      // Second wave layer
      ctx.fillStyle = gradient2;
      ctx.beginPath();
      ctx.moveTo(0, canvas.height);
      
      for (let x = 0; x <= canvas.width; x += 8) {
        const y = canvas.height * 0.75 + 
                  Math.sin((x * 0.006) + (time * 0.0015)) * 45 + 
                  Math.sin((x * 0.012) + (time * 0.0025)) * 25;
        ctx.lineTo(x, y);
      }
      
      ctx.lineTo(canvas.width, canvas.height);
      ctx.closePath();
      ctx.fill();

      // Third wave layer (subtle top waves)
      ctx.fillStyle = gradient3;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      
      for (let x = 0; x <= canvas.width; x += 8) {
        const y = canvas.height * 0.2 + 
                  Math.sin((x * 0.004) + (time * 0.001)) * 30 + 
                  Math.sin((x * 0.008) + (time * 0.002)) * 15;
        ctx.lineTo(x, y);
      }
      
      ctx.lineTo(canvas.width, 0);
      ctx.closePath();
      ctx.fill();
    };

    const updateParticles = (time: number) => {
      particlesRef.current.forEach((particle, index) => {
        // Add wave-like motion
        const wave = Math.sin((time * 0.001) + (index * 0.1)) * 0.3;
        particle.x += particle.vx + wave;
        particle.y += particle.vy + Math.cos((time * 0.0008) + (index * 0.15)) * 0.2;

        // Wrap around edges with smooth transition
        if (particle.x < -20) particle.x = canvas.width + 20;
        if (particle.x > canvas.width + 20) particle.x = -20;
        if (particle.y < -20) particle.y = canvas.height + 20;
        if (particle.y > canvas.height + 20) particle.y = -20;

        // Add fluid drift
        particle.vx += (Math.random() - 0.5) * 0.02;
        particle.vy += (Math.random() - 0.5) * 0.02;

        // Limit velocity with smoother constraints
        particle.vx = Math.max(-1.5, Math.min(1.5, particle.vx));
        particle.vy = Math.max(-1.5, Math.min(1.5, particle.vy));

        // Pulsing opacity
        particle.opacity = 0.5 + Math.sin((time * 0.002) + (index * 0.1)) * 0.4;
      });
    };

    const drawParticles = () => {
      particlesRef.current.forEach(particle => {
        ctx.save();
        
        // Create glow effect
        const gradient = ctx.createRadialGradient(
          particle.x, particle.y, 0,
          particle.x, particle.y, particle.size * 3
        );
        gradient.addColorStop(0, particle.color + Math.floor(particle.opacity * 255).toString(16).padStart(2, '0'));
        gradient.addColorStop(0.4, particle.color + '40');
        gradient.addColorStop(1, particle.color + '00');
        
        ctx.globalAlpha = particle.opacity;
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size * 3, 0, Math.PI * 2);
        ctx.fill();
        
        // Draw the core particle
        ctx.fillStyle = particle.color;
        ctx.globalAlpha = Math.min(1, particle.opacity * 1.5);
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.restore();
      });
    };

    const drawConnections = () => {
      const maxDistance = 120;
      
      for (let i = 0; i < particlesRef.current.length; i++) {
        for (let j = i + 1; j < particlesRef.current.length; j++) {
          const p1 = particlesRef.current[i];
          const p2 = particlesRef.current[j];
          
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          
          if (distance < maxDistance) {
            const opacity = (1 - distance / maxDistance) * 0.3;
            ctx.save();
            ctx.globalAlpha = opacity;
            ctx.strokeStyle = '#e5e7eb';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
            ctx.restore();
          }
        }
      }
    };

    const animate = (time: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      drawGradientWaves(time);
      updateParticles(time);
      drawParticles();
      drawConnections();
      
      animationRef.current = requestAnimationFrame(animate);
    };

    resizeCanvas();
    initParticles();
    console.log('FluidBackground initialized with', particlesRef.current.length, 'particles');
    animate(0);

    const handleResize = () => {
      resizeCanvas();
      initParticles();
    };

    window.addEventListener('resize', handleResize);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none"
      style={{ 
        background: 'transparent',
        zIndex: 2
      }}
    />
  );
}