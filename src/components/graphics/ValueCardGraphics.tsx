import React from 'react';

interface ValueCardGraphicProps {
  type: 'systems' | 'growth';
  className?: string;
  isHovered?: boolean;
}

export const ValueCardGraphic: React.FC<ValueCardGraphicProps> = ({ type, className = 'w-full h-full', isHovered = false }) => {
  if (type === 'systems') {
    return (
      <svg
        viewBox="0 0 440 140"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${className} transition-all duration-700`}
      >
        <defs>
          <pattern id="valSysGrid" width="14" height="14" patternUnits="userSpaceOnUse">
            <path d="M 14 0 L 0 0 0 14" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="0.6" />
          </pattern>
        </defs>

        <rect width="440" height="140" fill="url(#valSysGrid)" />

        {/* Global Pipeline Axis */}
        <line x1="20" y1="70" x2="420" y2="70" stroke="rgba(255,255,255,0.2)" strokeDasharray="3 3" />
        <line x1="90" y1="20" x2="90" y2="120" stroke="rgba(255,255,255,0.1)" />
        <line x1="220" y1="10" x2="220" y2="130" stroke="rgba(255,255,255,0.1)" />
        <line x1="350" y1="20" x2="350" y2="120" stroke="rgba(255,255,255,0.1)" />

        {/* Node West */}
        <circle cx="90" cy="70" r="18" stroke="rgba(255,255,255,0.4)" fill="#0d0d0d" strokeWidth="1.2" />
        <circle cx="90" cy="70" r="4.5" fill="#ffffff" />

        {/* Center Logic Module */}
        <rect
          x="190"
          y="42"
          width="60"
          height="56"
          rx="10"
          stroke="#ffffff"
          strokeWidth="1.8"
          fill="#141414"
          className={`transition-transform duration-500 ${isHovered ? 'scale-105' : ''}`}
          style={{ transformOrigin: '220px 70px' }}
        />
        <line x1="205" y1="70" x2="235" y2="70" stroke="#ffffff" strokeWidth="1.5" />
        <line x1="220" y1="55" x2="220" y2="85" stroke="#ffffff" strokeWidth="1.5" />
        <circle cx="220" cy="70" r="3" fill="#0c0c0c" stroke="#ffffff" strokeWidth="1.5" />

        {/* Node East */}
        <circle cx="350" cy="70" r="18" stroke="rgba(255,255,255,0.4)" fill="#0d0d0d" strokeWidth="1.2" />
        <polygon points="345,64 357,70 345,76" fill="#ffffff" />

        {/* Smooth Connecting Flow Wave */}
        <path
          d="M 108 70 C 145 70, 155 70, 190 70 M 250 70 C 285 70, 315 70, 332 70"
          stroke="#ffffff"
          strokeWidth="1.8"
          strokeLinecap="round"
        />

        {/* Micro-telemetry annotation */}
        <text x="20" y="125" fill="rgba(255,255,255,0.4)" fontSize="8" fontFamily="monospace">
          AUTONOMOUS DISPATCH ENGINE // LATENCY: &lt; 0.8MS
        </text>
      </svg>
    );
  }

  // GROWTH Card
  return (
    <svg
      viewBox="0 0 440 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} transition-all duration-700`}
    >
      <defs>
        <linearGradient id="valGrowthGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Baseline Grid */}
      <line x1="20" y1="110" x2="420" y2="110" stroke="rgba(255,255,255,0.25)" />
      <line x1="20" y1="70" x2="420" y2="70" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
      <line x1="20" y1="30" x2="420" y2="30" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />

      {/* Stepped Compound Curve */}
      <path
        d="M 30 105 Q 140 100, 210 70 T 360 25 L 410 18"
        stroke="#ffffff"
        strokeWidth="2.2"
        strokeLinecap="round"
        fill="none"
      />

      {/* Fill Under Curve */}
      <path
        d="M 30 105 Q 140 100, 210 70 T 360 25 L 410 18 L 410 110 L 30 110 Z"
        fill="url(#valGrowthGrad)"
      />

      {/* Key Markers */}
      <circle cx="210" cy="70" r="4" fill="#ffffff" />
      <circle cx="360" cy="25" r="6" fill="#ffffff" stroke="#0d0d0d" strokeWidth="2" />
      <circle cx="360" cy="25" r="14" stroke="rgba(255,255,255,0.25)" strokeWidth="1" strokeDasharray="2 2" />

      <text x="20" y="128" fill="rgba(255,255,255,0.4)" fontSize="8" fontFamily="monospace">
        ACQUISITION COMPOUND ENGINE // 3.8X SCALED ROAS
      </text>
    </svg>
  );
};
