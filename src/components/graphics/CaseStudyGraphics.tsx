import React from 'react';

interface CaseStudyGraphicProps {
  type: 'matrix' | 'flow' | 'network' | 'lattice' | 'brain' | 'store';
  className?: string;
  isHovered?: boolean;
}

/**
 * 4K Sharp Architectural Procedural SVG Schematics for Case Studies & Ecosystem Products
 */
export const CaseStudyGraphic: React.FC<CaseStudyGraphicProps> = ({ type, className = 'w-full h-full', isHovered = false }) => {
  switch (type) {
    case 'brain': // LifeOS Personal Operating System
      return (
        <svg viewBox="0 0 500 280" fill="none" xmlns="http://www.w3.org/2000/svg" className={`${className} transition-all duration-700`}>
          <defs>
            <radialGradient id="csBrainGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Concentric neural guide orbits */}
          <ellipse cx="250" cy="140" rx="190" ry="110" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
          <ellipse cx="250" cy="140" rx="130" ry="75" stroke="rgba(255,255,255,0.1)" strokeWidth="1" strokeDasharray="4 4" />
          <ellipse cx="250" cy="140" rx="70" ry="40" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />

          {/* Central Neural Synapse Glow */}
          <circle cx="250" cy="140" r="50" fill="url(#csBrainGlow)" />

          {/* Left Hemisphere (Goals & Planning) */}
          <g className={`transition-transform duration-500 ${isHovered ? '-translate-x-2' : ''}`}>
            <path d="M 120 140 Q 180 80 250 140" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" fill="none" />
            <path d="M 140 180 Q 190 140 250 140" stroke="rgba(255,255,255,0.4)" strokeWidth="1.2" fill="none" />
            <path d="M 160 100 Q 210 120 250 140" stroke="rgba(255,255,255,0.6)" strokeWidth="1.5" fill="none" />

            <circle cx="120" cy="140" r="8" fill="#0d0d0d" stroke="#ffffff" strokeWidth="1.5" />
            <circle cx="120" cy="140" r="2.5" fill="#ffffff" />
            <text x="75" y="143" fill="rgba(255,255,255,0.6)" fontSize="8.5" fontFamily="monospace">GOALS</text>

            <circle cx="160" cy="100" r="7" fill="#0d0d0d" stroke="rgba(255,255,255,0.7)" strokeWidth="1.2" />
            <circle cx="160" cy="100" r="2" fill="#ffffff" />
            <text x="110" y="95" fill="rgba(255,255,255,0.5)" fontSize="8" fontFamily="monospace">HABITS</text>

            <circle cx="140" cy="180" r="7" fill="#0d0d0d" stroke="rgba(255,255,255,0.7)" strokeWidth="1.2" />
            <circle cx="140" cy="180" r="2" fill="#ffffff" />
            <text x="95" y="195" fill="rgba(255,255,255,0.5)" fontSize="8" fontFamily="monospace">TASKS</text>
          </g>

          {/* Right Hemisphere (Knowledge & Execution) */}
          <g className={`transition-transform duration-500 ${isHovered ? 'translate-x-2' : ''}`}>
            <path d="M 380 140 Q 320 80 250 140" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" fill="none" />
            <path d="M 360 180 Q 310 140 250 140" stroke="rgba(255,255,255,0.4)" strokeWidth="1.2" fill="none" />
            <path d="M 340 100 Q 290 120 250 140" stroke="rgba(255,255,255,0.6)" strokeWidth="1.5" fill="none" />

            <circle cx="380" cy="140" r="8" fill="#0d0d0d" stroke="#ffffff" strokeWidth="1.5" />
            <circle cx="380" cy="140" r="2.5" fill="#ffffff" />
            <text x="395" y="143" fill="rgba(255,255,255,0.6)" fontSize="8.5" fontFamily="monospace">SYSTEMS</text>

            <circle cx="340" cy="100" r="7" fill="#0d0d0d" stroke="rgba(255,255,255,0.7)" strokeWidth="1.2" />
            <circle cx="340" cy="100" r="2" fill="#ffffff" />
            <text x="355" y="95" fill="rgba(255,255,255,0.5)" fontSize="8" fontFamily="monospace">TELEMETRY</text>

            <circle cx="360" cy="180" r="7" fill="#0d0d0d" stroke="rgba(255,255,255,0.7)" strokeWidth="1.2" />
            <circle cx="360" cy="180" r="2" fill="#ffffff" />
            <text x="375" y="195" fill="rgba(255,255,255,0.5)" fontSize="8" fontFamily="monospace">REVIEWS</text>
          </g>

          {/* Central Apex Core Hub */}
          <circle cx="250" cy="140" r="16" fill="#141414" stroke="#ffffff" strokeWidth="2" />
          <circle cx="250" cy="140" r="5" fill="#ffffff" />

          <text x="40" y="265" fill="rgba(255,255,255,0.5)" fontSize="9" fontFamily="monospace">
            LIFEOS // PERSONAL_OPERATING_SYSTEM // AVAILABLE
          </text>
          <text x="365" y="265" fill="rgba(255,255,255,0.5)" fontSize="9" fontFamily="monospace">
            CONSISTENCY: 94.8%
          </text>
        </svg>
      );

    case 'matrix': // Business Intelligence System
      return (
        <svg viewBox="0 0 500 280" fill="none" xmlns="http://www.w3.org/2000/svg" className={`${className} transition-all duration-700`}>
          <defs>
            <pattern id="csMatrixGrid" width="25" height="25" patternUnits="userSpaceOnUse">
              <path d="M 25 0 L 0 0 0 25" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="0.8" />
            </pattern>
            <linearGradient id="csBarGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0.1" />
            </linearGradient>
          </defs>

          <rect width="500" height="280" fill="url(#csMatrixGrid)" />

          {/* Coordinate Frame & Axes */}
          <line x1="40" y1="240" x2="460" y2="240" stroke="rgba(255,255,255,0.2)" strokeWidth="1.2" />
          <line x1="40" y1="30" x2="40" y2="240" stroke="rgba(255,255,255,0.2)" strokeWidth="1.2" />

          {/* Stepped Reference Isobars */}
          <line x1="40" y1="180" x2="460" y2="180" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
          <line x1="40" y1="120" x2="460" y2="120" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
          <line x1="40" y1="60" x2="460" y2="60" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />

          {/* Multi-Channel Telemetry Columns */}
          <g className={`transition-transform duration-500 ${isHovered ? 'scale-y-105' : ''}`} style={{ transformOrigin: '0 240px' }}>
            <rect x="70" y="110" width="24" height="130" rx="3" fill="#0c0c0c" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
            <rect x="130" y="70" width="24" height="170" rx="3" fill="#0c0c0c" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
            <rect x="190" y="130" width="24" height="110" rx="3" fill="#0c0c0c" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
            
            {/* Focal Highlight Spike */}
            <rect x="250" y="40" width="28" height="200" rx="4" fill="url(#csBarGrad)" stroke="#ffffff" strokeWidth="1.5" />
            
            <rect x="320" y="90" width="24" height="150" rx="3" fill="#0c0c0c" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
            <rect x="380" y="60" width="24" height="180" rx="3" fill="#0c0c0c" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
            <rect x="430" y="120" width="24" height="120" rx="3" fill="#0c0c0c" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
          </g>

          {/* Interpolated Trend Line */}
          <path
            d="M 82 110 L 142 70 L 202 130 L 264 40 L 332 90 L 392 60 L 442 120"
            stroke="#ffffff"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />

          {/* Peak Milestone Coordinates */}
          <circle cx="264" cy="40" r="5" fill="#ffffff" />
          <circle cx="264" cy="40" r="14" stroke="rgba(255,255,255,0.3)" strokeWidth="1" strokeDasharray="3 2" />

          <text x="50" y="265" fill="rgba(255,255,255,0.5)" fontSize="9" fontFamily="monospace">
            SCHEMA: AGGREGATED_LAKEHOUSE // SUB_SECOND_D3
          </text>
          <text x="360" y="265" fill="rgba(255,255,255,0.5)" fontSize="9" fontFamily="monospace">
            LATENCY: 2.4S
          </text>
        </svg>
      );

    case 'flow': // CRM OS
      return (
        <svg viewBox="0 0 500 280" fill="none" xmlns="http://www.w3.org/2000/svg" className={`${className} transition-all duration-700`}>
          <defs>
            <pattern id="csFlowGrid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="0.7" />
            </pattern>
          </defs>

          <rect width="500" height="280" fill="url(#csFlowGrid)" />

          {/* Step 1: Intake Buffer */}
          <g transform="translate(40, 90)">
            <rect width="90" height="90" rx="12" fill="#080808" stroke="rgba(255,255,255,0.4)" strokeWidth="1.2" />
            <circle cx="45" cy="35" r="12" stroke="rgba(255,255,255,0.6)" strokeWidth="1" />
            <circle cx="45" cy="35" r="3.5" fill="#ffffff" />
            <text x="18" y="68" fill="rgba(255,255,255,0.6)" fontSize="8.5" fontFamily="monospace">
              LEAD_INTAKE
            </text>
          </g>

          {/* Conduit 1 -> 2 */}
          <path d="M 130 135 L 200 135" stroke="#ffffff" strokeWidth="2" strokeDasharray="4 4" />
          <polygon points="196,130 206,135 196,140" fill="#ffffff" />

          {/* Step 2: Main Autonomous Core */}
          <g transform="translate(200, 60)">
            <rect width="130" height="150" rx="16" fill="#111111" stroke="#ffffff" strokeWidth="1.8" />
            
            {/* Logic Rows */}
            <rect x="15" y="20" width="100" height="24" rx="6" fill="#080808" stroke="rgba(255,255,255,0.2)" />
            <circle cx="30" cy="32" r="3" fill="#ffffff" />
            <text x="42" y="36" fill="rgba(255,255,255,0.8)" fontSize="8" fontFamily="monospace">DOC_VERIFY</text>

            <rect x="15" y="55" width="100" height="24" rx="6" fill="#080808" stroke="rgba(255,255,255,0.2)" />
            <circle cx="30" cy="67" r="3" fill="#ffffff" />
            <text x="42" y="71" fill="rgba(255,255,255,0.8)" fontSize="8" fontFamily="monospace">SMART_SEQUENCE</text>

            <rect x="15" y="90" width="100" height="24" rx="6" fill="#080808" stroke="#ffffff" strokeWidth="1" />
            <circle cx="30" cy="102" r="3" fill="#ffffff" />
            <text x="42" y="106" fill="#ffffff" fontSize="8" fontFamily="monospace" fontWeight="bold">CLIENT_PORTAL</text>
          </g>

          {/* Conduit 2 -> 3 */}
          <path d="M 330 135 L 390 135" stroke="#ffffff" strokeWidth="2" strokeDasharray="4 4" />
          <polygon points="386,130 396,135 386,140" fill="#ffffff" />

          {/* Step 3: Fulfilled Settlement */}
          <g transform="translate(390, 90)">
            <rect width="80" height="90" rx="12" fill="#080808" stroke="rgba(255,255,255,0.4)" strokeWidth="1.2" />
            <polygon points="430,120 442,132 430,144" stroke="#ffffff" strokeWidth="1.5" fill="#0f0f0f" />
            <circle cx="426" cy="132" r="3" fill="#ffffff" />
            <text x="402" y="165" fill="rgba(255,255,255,0.6)" fontSize="8.5" fontFamily="monospace">
              COMPLETED
            </text>
          </g>

          <text x="40" y="265" fill="rgba(255,255,255,0.45)" fontSize="9" fontFamily="monospace">
            CRM_OS // ONBOARDING_TIME: 4 MIN
          </text>
          <text x="350" y="265" fill="rgba(255,255,255,0.45)" fontSize="9" fontFamily="monospace">
            OPS_LOAD: -68%
          </text>
        </svg>
      );

    case 'network': // Growth Engine
      return (
        <svg viewBox="0 0 500 280" fill="none" xmlns="http://www.w3.org/2000/svg" className={`${className} transition-all duration-700`}>
          <defs>
            <radialGradient id="csNetCoreGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Deep Mesh Background */}
          <line x1="60" y1="60" x2="200" y2="140" stroke="rgba(255,255,255,0.18)" />
          <line x1="60" y1="220" x2="200" y2="140" stroke="rgba(255,255,255,0.18)" />
          <line x1="60" y1="140" x2="200" y2="140" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" />
          
          <line x1="200" y1="140" x2="340" y2="70" stroke="rgba(255,255,255,0.35)" />
          <line x1="200" y1="140" x2="340" y2="210" stroke="rgba(255,255,255,0.35)" />
          <line x1="340" y1="70" x2="440" y2="140" stroke="#ffffff" strokeWidth="2" />
          <line x1="340" y1="210" x2="440" y2="140" stroke="#ffffff" strokeWidth="2" />

          {/* Vertices */}
          <circle cx="60" cy="60" r="14" fill="#0a0a0a" stroke="rgba(255,255,255,0.4)" strokeWidth="1.2" />
          <circle cx="60" cy="60" r="3.5" fill="#ffffff" />

          <circle cx="60" cy="140" r="16" fill="#0a0a0a" stroke="rgba(255,255,255,0.7)" strokeWidth="1.5" />
          <circle cx="60" cy="140" r="4.5" fill="#ffffff" />

          <circle cx="60" cy="220" r="14" fill="#0a0a0a" stroke="rgba(255,255,255,0.4)" strokeWidth="1.2" />
          <circle cx="60" cy="220" r="3.5" fill="#ffffff" />

          {/* Central Router Node */}
          <circle cx="200" cy="140" r="38" fill="url(#csNetCoreGlow)" />
          <circle cx="200" cy="140" r="22" fill="#121212" stroke="#ffffff" strokeWidth="1.5" />
          <circle cx="200" cy="140" r="6" fill="#ffffff" />

          {/* Mid Layer Attributions */}
          <circle cx="340" cy="70" r="18" fill="#0a0a0a" stroke="rgba(255,255,255,0.6)" strokeWidth="1.2" />
          <circle cx="340" cy="70" r="4" fill="#ffffff" />

          <circle cx="340" cy="210" r="18" fill="#0a0a0a" stroke="rgba(255,255,255,0.6)" strokeWidth="1.2" />
          <circle cx="340" cy="210" r="4" fill="#ffffff" />

          {/* Target Terminal Apex Node */}
          <circle cx="440" cy="140" r="28" fill="#161616" stroke="#ffffff" strokeWidth="2.5" />
          <circle cx="440" cy="140" r="8" fill="#ffffff" />

          <text x="40" y="265" fill="rgba(255,255,255,0.45)" fontSize="9" fontFamily="monospace">
            GROWTH_ENGINE // ROAS: 3.8X
          </text>
          <text x="340" y="265" fill="rgba(255,255,255,0.45)" fontSize="9" fontFamily="monospace">
            PIPELINE: +$4.2M
          </text>
        </svg>
      );

    case 'lattice': // 25KSTUDIOS Experience / Isometric System
    default:
      return (
        <svg viewBox="0 0 500 280" fill="none" xmlns="http://www.w3.org/2000/svg" className={`${className} transition-all duration-700`}>
          {/* Isometric High-Throughput Edge Architecture */}
          <g transform="translate(250, 130)">
            {/* Lower Base Plane */}
            <polygon points="0,-60 130,-5 0,50 -130,-5" fill="#080808" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />

            {/* Mid Isometric Core Box */}
            <polygon points="-80,-5 0,35 0,105 -80,65" fill="#111111" stroke="rgba(255,255,255,0.6)" strokeWidth="1.2" />
            <polygon points="0,35 80,-5 80,65 0,105" fill="#0a0a0a" stroke="rgba(255,255,255,0.4)" strokeWidth="1.2" />
            <polygon points="0,-35 80,-5 0,35 -80,-5" fill="#1c1c1c" stroke="#ffffff" strokeWidth="1.8" />

            {/* Floating Top Interface Plate */}
            <g className={`transition-transform duration-500 ${isHovered ? '-translate-y-4' : ''}`}>
              <polygon points="0,-85 60,-60 0,-35 -60,-60" fill="#161616" stroke="#ffffff" strokeWidth="1.5" />
              <circle cx="0" cy="-60" r="3.5" fill="#ffffff" />
            </g>

            {/* Orbital Guide Rings */}
            <ellipse cx="0" cy="15" rx="160" ry="55" stroke="rgba(255,255,255,0.12)" strokeDasharray="4 4" />
          </g>

          <text x="40" y="265" fill="rgba(255,255,255,0.45)" fontSize="9" fontFamily="monospace">
            25K_ECOSYSTEM // 60FPS_CANVAS_3D
          </text>
          <text x="360" y="265" fill="rgba(255,255,255,0.45)" fontSize="9" fontFamily="monospace">
            PERFORMANCE: 100/100
          </text>
        </svg>
      );
  }
};
