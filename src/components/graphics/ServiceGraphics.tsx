import React from 'react';

interface GraphicProps {
  className?: string;
  isHovered?: boolean;
}

/**
 * SYSTEMS: Connected architecture with central bus routing, 
 * orbital nodes, and data flow conduits.
 */
export const SystemsGraphic: React.FC<GraphicProps> = ({ className = 'w-full h-full', isHovered = false }) => {
  return (
    <svg
      viewBox="0 0 320 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} transition-all duration-700 ease-out`}
    >
      <defs>
        <pattern id="sysGrid" width="16" height="16" patternUnits="userSpaceOnUse">
          <path d="M 16 0 L 0 0 0 16" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="0.75" />
        </pattern>
        <radialGradient id="sysCoreGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Background Matrix Grid */}
      <rect width="320" height="200" fill="url(#sysGrid)" />

      {/* Outer Orbit Guides */}
      <circle cx="160" cy="100" r="76" stroke="rgba(255,255,255,0.08)" strokeWidth="1" strokeDasharray="3 3" />
      <circle cx="160" cy="100" r="48" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />

      {/* Connecting Bus Conduits */}
      <path
        d="M 40 100 L 112 100 M 208 100 L 280 100 M 160 24 L 160 52 M 160 148 L 160 176"
        stroke="rgba(255,255,255,0.25)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M 75 45 L 126 74 M 194 126 L 245 155 M 245 45 L 194 74 M 126 126 L 75 155"
        stroke="rgba(255,255,255,0.18)"
        strokeWidth="1"
        strokeDasharray="2 2"
      />

      {/* Peripheral Satellite Nodes */}
      <g className={`transition-transform duration-500 ${isHovered ? 'scale-105' : ''}`} style={{ transformOrigin: '160px 100px' }}>
        {/* Node West */}
        <circle cx="40" cy="100" r="14" fill="#080808" stroke="rgba(255,255,255,0.4)" strokeWidth="1.2" />
        <circle cx="40" cy="100" r="3" fill="#ffffff" />
        <line x1="40" y1="80" x2="40" y2="86" stroke="rgba(255,255,255,0.3)" />

        {/* Node East */}
        <circle cx="280" cy="100" r="14" fill="#080808" stroke="rgba(255,255,255,0.4)" strokeWidth="1.2" />
        <circle cx="280" cy="100" r="3" fill="#ffffff" />
        <line x1="280" y1="80" x2="280" y2="86" stroke="rgba(255,255,255,0.3)" />

        {/* Node North */}
        <circle cx="160" cy="24" r="12" fill="#080808" stroke="rgba(255,255,255,0.4)" strokeWidth="1.2" />
        <rect x="157" y="21" width="6" height="6" fill="#ffffff" />

        {/* Node South */}
        <circle cx="160" cy="176" r="12" fill="#080808" stroke="rgba(255,255,255,0.4)" strokeWidth="1.2" />
        <polygon points="160,171 165,179 155,179" fill="#ffffff" />

        {/* Node Diagonals */}
        <circle cx="75" cy="45" r="7" fill="#080808" stroke="rgba(255,255,255,0.3)" />
        <circle cx="245" cy="45" r="7" fill="#080808" stroke="rgba(255,255,255,0.3)" />
        <circle cx="75" cy="155" r="7" fill="#080808" stroke="rgba(255,255,255,0.3)" />
        <circle cx="245" cy="155" r="7" fill="#080808" stroke="rgba(255,255,255,0.3)" />
      </g>

      {/* Central Core Hub */}
      <circle cx="160" cy="100" r="32" fill="url(#sysCoreGlow)" />
      <rect x="136" y="76" width="48" height="48" rx="8" fill="#0c0c0c" stroke="#ffffff" strokeWidth="1.5" />
      <circle cx="160" cy="100" r="12" stroke="rgba(255,255,255,0.6)" strokeWidth="1" strokeDasharray="3 2" />
      <circle cx="160" cy="100" r="4" fill="#ffffff" />

      {/* Precision Caliper Ticks */}
      <line x1="160" y1="68" x2="160" y2="72" stroke="#ffffff" strokeWidth="1.5" />
      <line x1="160" y1="128" x2="160" y2="132" stroke="#ffffff" strokeWidth="1.5" />
      <line x1="128" y1="100" x2="132" y2="100" stroke="#ffffff" strokeWidth="1.5" />
      <line x1="188" y1="100" x2="192" y2="100" stroke="#ffffff" strokeWidth="1.5" />

      {/* Technical Labels */}
      <text x="18" y="190" fill="rgba(255,255,255,0.35)" fontSize="7" fontFamily="monospace" letterSpacing="1.5">
        SYS.ARCH // BUS_L1_SYNC
      </text>
      <text x="240" y="190" fill="rgba(255,255,255,0.35)" fontSize="7" fontFamily="monospace">
        6/6 ACTIVE
      </text>
    </svg>
  );
};

/**
 * WEB DESIGN GRAPHIC: A clear, sophisticated illustration of modern
 * responsive web architecture, interface layout, components and UI hierarchy.
 */
export const WebDesignGraphic: React.FC<GraphicProps> = ({ className = 'w-full h-full', isHovered = false }) => {
  return (
    <svg
      viewBox="0 0 340 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} transition-all duration-700 ease-out select-none`}
    >
      <defs>
        <linearGradient id="webScreenGlow" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#141414" />
          <stop offset="100%" stopColor="#080808" />
        </linearGradient>
        <linearGradient id="webCardGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#202020" />
          <stop offset="100%" stopColor="#101010" />
        </linearGradient>
        <filter id="cursorGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      {/* Background Grid Accent */}
      <rect width="340" height="220" fill="#040404" />
      <g opacity="0.12">
        <line x1="20" y1="0" x2="20" y2="220" stroke="#ffffff" strokeDasharray="3 3" />
        <line x1="320" y1="0" x2="320" y2="220" stroke="#ffffff" strokeDasharray="3 3" />
        <line x1="0" y1="20" x2="340" y2="20" stroke="#ffffff" strokeDasharray="3 3" />
        <line x1="0" y1="200" x2="340" y2="200" stroke="#ffffff" strokeDasharray="3 3" />
      </g>

      {/* Outer Browser Window Frame */}
      <rect
        x="18"
        y="14"
        width="304"
        height="192"
        rx="10"
        fill="url(#webScreenGlow)"
        stroke={isHovered ? 'rgba(255,255,255,0.45)' : 'rgba(255,255,255,0.2)'}
        strokeWidth="1.2"
        className="transition-colors duration-500"
      />

      {/* Browser Title Bar */}
      <path
        d="M 18 24 C 18 18.5, 22.5 14, 28 14 L 312 14 C 317.5 14, 322 18.5, 322 24 L 322 36 L 18 36 Z"
        fill="#0e0e0e"
        stroke="rgba(255,255,255,0.12)"
        strokeWidth="0.8"
      />

      {/* Window Controls (Mac/Unix style dots) */}
      <circle cx="32" cy="25" r="3" fill="rgba(255,255,255,0.5)" />
      <circle cx="42" cy="25" r="3" fill="rgba(255,255,255,0.3)" />
      <circle cx="52" cy="25" r="3" fill="rgba(255,255,255,0.3)" />

      {/* URL Address Bar Pill */}
      <rect
        x="72"
        y="18"
        width="168"
        height="14"
        rx="7"
        fill="#181818"
        stroke="rgba(255,255,255,0.15)"
        strokeWidth="0.8"
      />
      {/* SSL Lock icon */}
      <circle cx="82" cy="25" r="2" fill="#ffffff" />
      <text x="89" y="28.5" fill="rgba(255,255,255,0.8)" fontSize="6.5" fontFamily="monospace" letterSpacing="0.4">
        25kstudios.com/system
      </text>

      {/* Performance Metric Badge */}
      <rect x="250" y="19" width="60" height="12" rx="6" fill="#141414" stroke="rgba(255,255,255,0.2)" />
      <circle cx="258" cy="25" r="2" fill="#34d399" />
      <text x="264" y="28" fill="#34d399" fontSize="5.5" fontFamily="monospace" fontWeight="bold">
        100% SPEED
      </text>

      {/* ------------------------------------------------------------- */}
      {/* WEBSITE LAYOUT CONTENT STRUCTURE */}
      {/* ------------------------------------------------------------- */}

      {/* 1. Website Navigation Header */}
      <rect x="28" y="44" width="284" height="18" rx="5" fill="#121212" stroke="rgba(255,255,255,0.1)" />
      {/* Brand Logo mark */}
      <rect x="36" y="48" width="10" height="10" rx="3" fill="#ffffff" />
      <text x="51" y="56" fill="#ffffff" fontSize="7" fontFamily="monospace" fontWeight="bold">
        25K
      </text>
      {/* Nav Menu Links */}
      <text x="140" y="55.5" fill="rgba(255,255,255,0.6)" fontSize="6" fontFamily="monospace">
        WORK
      </text>
      <text x="170" y="55.5" fill="rgba(255,255,255,0.6)" fontSize="6" fontFamily="monospace">
        SYSTEMS
      </text>
      <text x="210" y="55.5" fill="rgba(255,255,255,0.6)" fontSize="6" fontFamily="monospace">
        ABOUT
      </text>
      {/* Nav CTA Pill */}
      <rect x="264" y="47" width="40" height="12" rx="6" fill="#ffffff" />
      <text x="272" y="55" fill="#000000" fontSize="5.5" fontFamily="monospace" fontWeight="bold">
        CONNECT
      </text>

      {/* 2. Hero Section Wireframe Layout */}
      <g transform="translate(28, 70)">
        {/* Category Eyebrow */}
        <rect x="0" y="0" width="60" height="7" rx="3.5" fill="rgba(255,255,255,0.12)" />
        <text x="6" y="5.5" fill="rgba(255,255,255,0.7)" fontSize="4.5" fontFamily="monospace">
          BESPOKE DIGITAL WEB
        </text>

        {/* Large Headline Bars */}
        <rect x="0" y="11" width="160" height="10" rx="3" fill="#ffffff" />
        <rect x="0" y="24" width="115" height="10" rx="3" fill="rgba(255,255,255,0.75)" />

        {/* Subtitle Lines */}
        <rect x="0" y="38" width="140" height="4" rx="2" fill="rgba(255,255,255,0.3)" />
        <rect x="0" y="45" width="110" height="4" rx="2" fill="rgba(255,255,255,0.2)" />

        {/* Primary CTA Button */}
        <rect
          x="0"
          y="54"
          width="68"
          height="16"
          rx="8"
          fill="#ffffff"
          className="transition-transform duration-300"
        />
        <text x="10" y="64.5" fill="#000000" fontSize="6" fontFamily="monospace" fontWeight="bold">
          START PROJECT ↗
        </text>
      </g>

      {/* 3. Hero Visual Preview Card (Right Column on Desktop) */}
      <g
        transform={`translate(206, 70) ${isHovered ? 'scale(1.02)' : ''}`}
        className="transition-transform duration-500"
        style={{ transformOrigin: '256px 105px' }}
      >
        <rect
          x="0"
          y="0"
          width="106"
          height="68"
          rx="6"
          fill="url(#webCardGrad)"
          stroke={isHovered ? '#ffffff' : 'rgba(255,255,255,0.2)'}
          strokeWidth="1"
        />
        {/* Mini Preview Header */}
        <rect x="8" y="8" width="40" height="5" rx="2.5" fill="rgba(255,255,255,0.4)" />
        <circle cx="94" cy="10" r="3" fill="#34d399" />

        {/* Waveform / Live Chart UI */}
        <path
          d="M 8 46 Q 28 22, 48 38 T 88 26 L 98 32"
          stroke="#ffffff"
          strokeWidth="1.5"
          fill="none"
        />
        <circle cx="88" cy="26" r="2.5" fill="#ffffff" />

        {/* Mini Metric Bars */}
        <rect x="8" y="56" width="24" height="4" rx="2" fill="rgba(255,255,255,0.6)" />
        <rect x="36" y="56" width="30" height="4" rx="2" fill="rgba(255,255,255,0.3)" />
      </g>

      {/* 4. Three Responsive UI Feature Cards (Bottom Row) */}
      <g transform="translate(28, 148)">
        {/* Card 1: Speed & Edge Hosting */}
        <rect x="0" y="0" width="90" height="46" rx="6" fill="#101010" stroke="rgba(255,255,255,0.12)" />
        <circle cx="14" cy="14" r="5" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.4)" />
        <text x="24" y="16" fill="#ffffff" fontSize="6" fontFamily="monospace" fontWeight="bold">
          FAST EDGE
        </text>
        <rect x="10" y="24" width="70" height="3" rx="1.5" fill="rgba(255,255,255,0.3)" />
        <rect x="10" y="30" width="50" height="3" rx="1.5" fill="rgba(255,255,255,0.2)" />
        <text x="10" y="41" fill="#34d399" fontSize="5" fontFamily="monospace">
          0.12s TTFB
        </text>

        {/* Card 2: Interactive Motion */}
        <rect x="97" y="0" width="90" height="46" rx="6" fill="#101010" stroke="rgba(255,255,255,0.12)" />
        <circle cx="111" cy="14" r="5" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.4)" />
        <text x="121" y="16" fill="#ffffff" fontSize="6" fontFamily="monospace" fontWeight="bold">
          60FPS MOTION
        </text>
        <rect x="107" y="24" width="70" height="3" rx="1.5" fill="rgba(255,255,255,0.3)" />
        <rect x="107" y="30" width="45" height="3" rx="1.5" fill="rgba(255,255,255,0.2)" />
        <text x="107" y="41" fill="rgba(255,255,255,0.7)" fontSize="5" fontFamily="monospace">
          NATIVE CANVAS
        </text>

        {/* Card 3: Conversion Paths */}
        <rect x="194" y="0" width="90" height="46" rx="6" fill="#101010" stroke="rgba(255,255,255,0.12)" />
        <circle cx="208" cy="14" r="5" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.4)" />
        <text x="218" y="16" fill="#ffffff" fontSize="6" fontFamily="monospace" fontWeight="bold">
          HIGH CONVERT
        </text>
        <rect x="204" y="24" width="70" height="3" rx="1.5" fill="rgba(255,255,255,0.3)" />
        <rect x="204" y="30" width="55" height="3" rx="1.5" fill="rgba(255,255,255,0.2)" />
        <text x="204" y="41" fill="rgba(255,255,255,0.7)" fontSize="5" fontFamily="monospace">
          ZERO FRICTION
        </text>
      </g>

      {/* Interactive Cursor Pointer with Callout */}
      <g
        transform={`translate(${isHovered ? '240' : '220'}, ${isHovered ? '108' : '124'})`}
        className="transition-transform duration-500 ease-out pointer-events-none"
        filter="url(#cursorGlow)"
      >
        <path d="M 0 0 L 0 14 L 4 10 L 8 18 L 11 16 L 7 8 L 12 8 Z" fill="#ffffff" stroke="#000000" strokeWidth="0.75" />
        <rect x="15" y="-6" width="62" height="14" rx="4" fill="#000000" stroke="#ffffff" strokeWidth="0.75" />
        <text x="19" y="3.5" fill="#ffffff" fontSize="6" fontFamily="monospace" fontWeight="bold">
          UX ARCHITECTURE
        </text>
      </g>
    </svg>
  );
};

// Aliased for backward compatibility with existing imports
export const DigitalProductsGraphic = WebDesignGraphic;
export const MarketingGraphic = WebDesignGraphic;
