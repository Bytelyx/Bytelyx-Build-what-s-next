import React, { useRef, useState } from 'react';

export function SpecialCard({ children, className = '', onClick }) {
  const cardRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
      className={`bytelyx-special-card relative overflow-hidden rounded-3xl border backdrop-blur-xl transition-all duration-300 ${className}`}>
      {/* Interactive mouse spotlight */}
      <div
        className="bytelyx-special-card__spotlight pointer-events-none absolute -z-10 h-32 w-32 rounded-full blur-xl transition-opacity duration-300"
        style={{
          '--spotlight-x': `${mousePos.x}px`,
          '--spotlight-y': `${mousePos.y}px`,
          opacity: isHovered ? 1 : 0,
        }}/>

      {/* Gradient border mask */}
      <div className="bytelyx-special-card__border-mask pointer-events-none absolute inset-0 rounded-inherit border-transparent bg-clip-border bg-origin-border border-t border-b opacity-80" />

      {/* Ambient background glow */}
      <span className="bytelyx-special-card__ambient pointer-events-none absolute -left-20 -top-24 -z-20 h-40 w-full blur-3xl" />

      {/* Card Content */}
      {children}
    </div>
  );
}

export default SpecialCard;