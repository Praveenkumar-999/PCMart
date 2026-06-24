import React from 'react';

interface LogoProps {
  className?: string;
  width?: number;
  height?: number;
}

export const Logo: React.FC<LogoProps> = ({ className = '', width = 200, height = 60 }) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 200 60"
      xmlns="http://www.w3.org/2000/svg"
      className={`logo-svg ${className}`}
    >
      <style dangerouslySetInnerHTML={{ __html: `
        .logo-svg {
          cursor: pointer;
        }
        .logo-basket {
          transform: translate(10px, 12px);
          transform-origin: 28px 31px;
          transition: transform 0.3s ease;
        }
        @keyframes logoWiggle {
          0% { transform: translate(10px, 12px) rotate(0deg); }
          15% { transform: translate(10px, 12px) rotate(-8deg); }
          30% { transform: translate(10px, 12px) rotate(6deg); }
          45% { transform: translate(10px, 12px) rotate(-6deg); }
          60% { transform: translate(10px, 12px) rotate(4deg); }
          75% { transform: translate(10px, 12px) rotate(-2deg); }
          100% { transform: translate(10px, 12px) rotate(0deg); }
        }
        .logo-svg:hover .logo-basket {
          animation: logoWiggle 0.8s ease-in-out;
        }
        .logo-text {
          transition: fill 0.3s ease;
        }
        .logo-svg:hover .logo-text {
          fill: #268549;
        }
      `}} />
      {/* Basket Icon */}
      <g className="logo-basket">
        <path
          d="M4 14H32L29 34H7L4 14Z"
          fill="none"
          stroke="#2d8a4e"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path
          d="M10 14L14 4H22L26 14"
          fill="none"
          stroke="#2d8a4e"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="12" y="18" width="12" height="2" rx="1" fill="#f57c00" />
      </g>
      {/* Text */}
      <text
        x="55"
        y="42"
        fontFamily="Plus Jakarta Sans, sans-serif"
        fontWeight="800"
        fontSize="32"
        fill="#2d8a4e"
        letterSpacing="-1"
        className="logo-text"
      >
        PCMart
      </text>
    </svg>
  );
};
