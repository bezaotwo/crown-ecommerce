import React, { useState, useRef, useCallback } from 'react';

interface LogoProps {
  className?: string;
  onAdminClick?: () => void;
}

export const Logo: React.FC<LogoProps> = ({ className, onAdminClick }) => {
  const [clickCount, setClickCount] = useState(0);
  const clickTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleLogoClick = useCallback(() => {
    // Clear existing timeout
    if (clickTimeoutRef.current) {
      clearTimeout(clickTimeoutRef.current);
    }

    const newCount = clickCount + 1;
    setClickCount(newCount);

    if (newCount === 3) {
      // Triple-click detected - trigger admin portal
      onAdminClick?.();
      setClickCount(0);
    } else {
      // Reset counter after 2 seconds of inactivity
      clickTimeoutRef.current = setTimeout(() => {
        setClickCount(0);
      }, 2000);
    }
  }, [clickCount, onAdminClick]);

  return (
    <svg 
      viewBox="0 0 200 50" 
      className={className} 
      xmlns="http://www.w3.org/2000/svg"
      aria-label="CROWN Logo"
      onClick={handleLogoClick}
      style={{ cursor: 'pointer', transition: 'opacity 0.2s' }}
      onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.8')}
      onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
    >
      <g transform="translate(10, 10)">
        {/* Minimal Crown Symbol */}
        <path 
          d="M5 25 L5 10 L15 20 L25 5 L35 20 L45 10 L45 25 Z" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2.5"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        {/* Base line */}
        <line x1="5" y1="29" x2="45" y2="29" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      </g>
      
      {/* Main Text */}
      <text 
        x="70" 
        y="34" 
        fontFamily="'Playfair Display', serif" 
        fontSize="24" 
        fontWeight="bold" 
        fill="currentColor" 
        letterSpacing="0.2em"
      >
        CROWN
      </text>
    </svg>
  );
};

export default Logo;