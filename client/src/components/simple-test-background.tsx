import { useEffect, useRef } from 'react';

export function SimpleTestBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // Simple test animation
    let frame = 0;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Draw a simple moving circle to test
      ctx.fillStyle = '#9ca3af';
      ctx.beginPath();
      ctx.arc(
        canvas.width / 2 + Math.sin(frame * 0.05) * 100,
        canvas.height / 2 + Math.cos(frame * 0.05) * 50,
        20,
        0,
        Math.PI * 2
      );
      ctx.fill();

      // Draw some static particles
      for (let i = 0; i < 50; i++) {
        ctx.fillStyle = `rgba(156, 163, 175, ${0.3 + Math.sin(frame * 0.1 + i) * 0.3})`;
        ctx.beginPath();
        ctx.arc(
          (i * 30) % canvas.width,
          100 + Math.sin(frame * 0.02 + i) * 50,
          3,
          0,
          Math.PI * 2
        );
        ctx.fill();
      }

      frame++;
      requestAnimationFrame(animate);
    };

    animate();
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none"
      style={{ 
        background: 'transparent',
        zIndex: 2,
        border: '2px solid red' // Debug border
      }}
    />
  );
}