import React, { useRef, useState } from 'react';

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  accentColor?: string;
  onClick?: () => void;
}

export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  className = '',
  accentColor = 'rgba(56, 189, 248, 0.16)',
  onClick,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <div
      ref={cardRef}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`glass-card ${onClick ? 'glass-card-clickable' : ''} ${className}`}
      style={
        {
          '--spot-x': `${coords.x}px`,
          '--spot-y': `${coords.y}px`,
          '--spot-opacity': isHovered ? 1 : 0,
          '--spot-color': accentColor,
        } as React.CSSProperties
      }
    >
      <div className="glass-spotlight" aria-hidden="true" />
      <div className="glass-card-inner">{children}</div>
    </div>
  );
};
