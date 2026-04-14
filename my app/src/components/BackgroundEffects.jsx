import React, { useState, useEffect } from 'react';

const BackgroundEffects = ({ theme, dm }) => {
  const [mousePos, setMousePos] = useState({ x: window.innerWidth / 2, y: window.innerHeight / 2 });

  useEffect(() => {
    // Throttled mouse tracking for high-performance trailing glow
    let timeoutId;
    const handleMouseMove = (e) => {
      if (!timeoutId) {
        timeoutId = setTimeout(() => {
          setMousePos({ x: e.clientX, y: e.clientY });
          timeoutId = null;
        }, 15); // Roughly 60 frames per second
      }
    };
    
    // Fallback if cursor leaves window to center it smoothly
    const handleMouseLeave = () => {
      setMousePos({ x: window.innerWidth / 2, y: window.innerHeight / 2 });
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.body.addEventListener('mouseleave', handleMouseLeave);
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.body.removeEventListener('mouseleave', handleMouseLeave);
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, []);

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
      zIndex: 0, pointerEvents: 'none', overflow: 'hidden'
    }}>
      {/* Infinite Scrolling Dot-Matrix Pattern (Blackbox AI / Vercel style) */}
      <div 
        style={{
          position: 'absolute', top: '-10%', left: '-10%', width: '120%', height: '120%',
          backgroundImage: dm 
            ? 'radial-gradient(rgba(255, 255, 255, 0.12) 1px, transparent 1px)'
            : 'radial-gradient(rgba(0, 0, 0, 0.08) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
          animation: 'matrixScroll 20s linear infinite',
        }}
      />
      
      {/* Dynamic Cursor-Tracking Glow Orb */}
      <div 
        style={{
          position: 'absolute',
          top: 0, left: 0,
          width: '700px', height: '700px',
          borderRadius: '50%',
          background: dm 
            ? 'radial-gradient(circle, rgba(59, 130, 246, 0.15) 0%, rgba(139, 92, 246, 0.06) 40%, transparent 70%)' 
            : 'radial-gradient(circle, rgba(59, 130, 246, 0.08) 0%, rgba(139, 92, 246, 0.03) 40%, transparent 70%)',
          filter: 'blur(50px)',
          // Mathematical center offset so cursor is perfectly middle of the orb
          transform: `translate(${mousePos.x - 350}px, ${mousePos.y - 350}px)`,
          // Custom cubic-bezier creates a "trailing/elastic" physics delay effect
          transition: 'transform 0.6s cubic-bezier(0.1, 0.9, 0.2, 1)', 
          willChange: 'transform',
        }}
      />

      {/* Cyberpunk Render Scanlines Overlay (Subtle Tech Texture) */}
      <div 
        style={{
          position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
          background: 'linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.03) 50%)',
          backgroundSize: '100% 4px',
          opacity: dm ? 1 : 0.3,
        }}
      />

      <style>{`
        @keyframes matrixScroll {
          0% { transform: translateY(0px) translateX(0px); }
          100% { transform: translateY(-32px) translateX(-32px); }
        }
      `}</style>
    </div>
  );
};

export default BackgroundEffects;
