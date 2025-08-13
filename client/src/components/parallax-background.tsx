export function ParallaxBackground() {
  return (
    <div 
      className="fixed inset-0 w-full h-full z-0"
      style={{
        background: `
          linear-gradient(135deg, 
            rgba(0, 0, 0, 0.95) 0%, 
            rgba(15, 23, 42, 0.9) 50%, 
            rgba(0, 0, 0, 0.98) 100%
          )
        `,
      }}
    />
  );
}