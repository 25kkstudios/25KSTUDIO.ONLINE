import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search,
  Users,
  Target,
  Layers,
  Zap,
  Globe,
  CheckCircle2,
  BarChart3,
  TrendingUp,
  Repeat,
  ArrowRight,
  Play,
  Pause,
  ChevronRight,
  ShieldCheck,
  Filter,
} from 'lucide-react';

export interface StrategyStep {
  id: string;
  number: string;
  stepIndex: number;
  name: string;
  category: string;
  icon: React.ComponentType<{ className?: string }>;
  shortDescription: string;
  howWeExecute: string;
  businessOutcome: string;
  deliverables: string[];
  nodeCoord: { x: number; y: number };
  roleInFunnel: 'Foundation' | 'Acquisition' | 'Conversion' | 'Growth';
}

export const STRATEGY_STEPS: StrategyStep[] = [
  {
    id: 'research',
    number: '01',
    stepIndex: 0,
    name: 'Market Research',
    category: 'FOUNDATION',
    icon: Search,
    shortDescription: 'Understand the business, offer, competitors, and market landscape.',
    howWeExecute: 'We audit your competitor landscape, pricing strategy, customer friction points, and unit economics before drafting ad creative or spending budget.',
    businessOutcome: 'Eliminates wasted marketing spend and pinpoints high-margin competitive advantages.',
    deliverables: ['Competitor Benchmark Matrix', 'Offer Stress-Test', 'Unit Economics & Margin Audit'],
    nodeCoord: { x: 90, y: 70 },
    roleInFunnel: 'Foundation'
  },
  {
    id: 'audience',
    number: '02',
    stepIndex: 1,
    name: 'Audience Identification',
    category: 'DISCOVERY',
    icon: Users,
    shortDescription: 'Identify the exact buyers most likely to need and purchase your offer.',
    howWeExecute: 'We define precise ideal customer profiles (ICPs) based on active pain triggers, demographic signals, and verified search intent.',
    businessOutcome: 'Pins your messaging directly to people who are already problem-aware and ready to act.',
    deliverables: ['ICP & Buyer Persona Dossier', 'Trigger-Based Segments', 'Customer Journey Blueprint'],
    nodeCoord: { x: 230, y: 70 },
    roleInFunnel: 'Foundation'
  },
  {
    id: 'targeting',
    number: '03',
    stepIndex: 2,
    name: 'Channel & Audience Targeting',
    category: 'DISTRIBUTION',
    icon: Target,
    shortDescription: 'Select high-efficiency channels and targeted audience parameters.',
    howWeExecute: 'We match search intent with Google Ads and targeted demographic demand with Meta & LinkedIn channels to maximize relevance.',
    businessOutcome: 'Ensures your marketing budget reaches decision-makers across the platforms they trust.',
    deliverables: ['Cross-Channel Media Plan', 'Custom & Lookalike Audiences', 'Search Intent Keywords'],
    nodeCoord: { x: 370, y: 70 },
    roleInFunnel: 'Acquisition'
  },
  {
    id: 'campaign',
    number: '04',
    stepIndex: 3,
    name: 'Campaign & Creative Messaging',
    category: 'MESSAGING',
    icon: Layers,
    shortDescription: 'Build high-contrast ad creative and direct-response value propositions.',
    howWeExecute: 'We produce arresting visual assets, benefit-first copywriting, and multiple angle variations tailored to address buyer hesitations.',
    businessOutcome: 'Drives high click-through rates (CTR) and creates immediate brand credibility.',
    deliverables: ['Direct-Response Ad Copy', 'High-Impact Visual Assets', 'Angle & Hook A/B Matrices'],
    nodeCoord: { x: 510, y: 70 },
    roleInFunnel: 'Acquisition'
  },
  {
    id: 'traffic',
    number: '05',
    stepIndex: 4,
    name: 'Qualified Traffic Generation',
    category: 'ACQUISITION',
    icon: Zap,
    shortDescription: 'Direct qualified, intent-verified visitors through Google Ads & Social Media.',
    howWeExecute: 'We deploy dual-engine media buying: Search Ads capture active buyers seeking solutions; Social campaigns build targeted brand demand.',
    businessOutcome: 'Creates a consistent, predictable flow of qualified prospective customers to your site.',
    deliverables: ['Google Search & Performance Max', 'Meta / Paid Social Campaigns', 'Bid & Placement Management'],
    nodeCoord: { x: 650, y: 70 },
    roleInFunnel: 'Acquisition'
  },
  {
    id: 'landing-page',
    number: '06',
    stepIndex: 5,
    name: 'Landing Page Experience',
    category: 'CONVERSION',
    icon: Globe,
    shortDescription: 'Give visitors a high-speed, distraction-free destination built to convert.',
    howWeExecute: 'We design bespoke, lightning-fast landing pages with singular calls-to-action, social proof, and streamlined narrative hierarchy.',
    businessOutcome: 'Significantly increases the percentage of ad clicks that convert into leads or paying clients.',
    deliverables: ['Sub-Second Load Architecture', 'Conversion-Focused Layout', 'Mobile-Responsive UX'],
    nodeCoord: { x: 650, y: 220 },
    roleInFunnel: 'Conversion'
  },
  {
    id: 'conversion',
    number: '07',
    stepIndex: 6,
    name: 'Conversion Capture',
    category: 'ACTION',
    icon: CheckCircle2,
    shortDescription: 'Turn attention into real leads, calendar bookings, purchases, and inquiries.',
    howWeExecute: 'We remove form friction, implement instant calendar scheduling, frictionless checkout, and instant inquiry confirmation loops.',
    businessOutcome: 'Converts traffic into real revenue, verified sales pipeline, and qualified customer accounts.',
    deliverables: ['Frictionless Lead Capture', 'Automated Booking Links', 'Instant Notification Relays'],
    nodeCoord: { x: 510, y: 220 },
    roleInFunnel: 'Conversion'
  },
  {
    id: 'measurement',
    number: '08',
    stepIndex: 7,
    name: 'Measurement & Attribution',
    category: 'DATA',
    icon: BarChart3,
    shortDescription: 'Track meaningful revenue metrics and conversion value, not vanity clicks.',
    howWeExecute: 'We implement server-side tracking (Meta CAPI, Google Enhanced Conversions) and multi-touch analytics to measure exact CPA and ROAS.',
    businessOutcome: 'Complete transparency into which campaigns generate real profit and pipeline.',
    deliverables: ['Server-Side CAPI Setup', 'Cost-Per-Lead (CPA) Dashboards', 'Multi-Touch Attribution'],
    nodeCoord: { x: 370, y: 220 },
    roleInFunnel: 'Growth'
  },
  {
    id: 'optimization',
    number: '09',
    stepIndex: 8,
    name: 'Performance Optimization',
    category: 'SCALE',
    icon: TrendingUp,
    shortDescription: 'Improve campaigns and lower acquisition costs based on live data.',
    howWeExecute: 'We cut underperforming ad sets, reallocate capital to winning angles, and continuously A/B test headlines, bids, and landing page copy.',
    businessOutcome: 'Compounds return on ad spend (ROAS) and drives down customer acquisition costs over time.',
    deliverables: ['Weekly Budget Rebalancing', 'Creative Fatigue Rotation', 'Split-Testing Iterations'],
    nodeCoord: { x: 230, y: 220 },
    roleInFunnel: 'Growth'
  },
  {
    id: 'retention',
    number: '10',
    stepIndex: 9,
    name: 'Retention & LTV Expansion',
    category: 'LIFETIME VALUE',
    icon: Repeat,
    shortDescription: 'Turn first-time buyers into repeat clients through automated nurture.',
    howWeExecute: 'We build automated post-purchase email/SMS follow-up, retargeting sequences, and loyalty touchpoints to extend customer lifetime value.',
    businessOutcome: 'Generates recurring, compounding revenue from existing customers without paying ad fees twice.',
    deliverables: ['Automated Email Sequences', 'Customer Re-engagement', 'Referral & Upsell Pathways'],
    nodeCoord: { x: 90, y: 220 },
    roleInFunnel: 'Growth'
  }
];

export type FunnelCategory = 'ALL' | 'FOUNDATION' | 'ACQUISITION' | 'CONVERSION' | 'GROWTH';

interface MarketingStrategyMapProps {
  onOpenProjectModal?: (service?: string) => void;
}

export const MarketingStrategyMap: React.FC<MarketingStrategyMapProps> = ({ onOpenProjectModal }) => {
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);
  const [isPlayingTour, setIsPlayingTour] = useState<boolean>(false);
  const [filterCategory, setFilterCategory] = useState<FunnelCategory>('ALL');

  const currentStep = STRATEGY_STEPS[activeStepIndex] || STRATEGY_STEPS[0];

  // Auto-play tour effect
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlayingTour) {
      interval = setInterval(() => {
        setActiveStepIndex((prev) => (prev + 1) % STRATEGY_STEPS.length);
      }, 3600);
    }
    return () => clearInterval(interval);
  }, [isPlayingTour]);

  const handleSelectStep = (index: number) => {
    setIsPlayingTour(false);
    setActiveStepIndex(index);
  };

  const handleNextStep = () => {
    setIsPlayingTour(false);
    setActiveStepIndex((prev) => (prev + 1) % STRATEGY_STEPS.length);
  };

  const handlePrevStep = () => {
    setIsPlayingTour(false);
    setActiveStepIndex((prev) => (prev - 1 + STRATEGY_STEPS.length) % STRATEGY_STEPS.length);
  };

  // Robust category filter handler
  const handleCategoryFilter = (cat: FunnelCategory) => {
    setFilterCategory(cat);
    setIsPlayingTour(false);

    if (cat !== 'ALL') {
      // Find first step belonging to this category
      const targetStep = STRATEGY_STEPS.find(
        (s) => s.roleInFunnel.toUpperCase() === cat
      );
      if (targetStep && currentStep.roleInFunnel.toUpperCase() !== cat) {
        setActiveStepIndex(targetStep.stepIndex);
      }
    }
  };

  const filteredSteps =
    filterCategory === 'ALL'
      ? STRATEGY_STEPS
      : STRATEGY_STEPS.filter((s) => s.roleInFunnel.toUpperCase() === filterCategory);

  const getCategoryCount = (cat: FunnelCategory) => {
    if (cat === 'ALL') return STRATEGY_STEPS.length;
    return STRATEGY_STEPS.filter((s) => s.roleInFunnel.toUpperCase() === cat).length;
  };

  return (
    <div className="w-full space-y-8">
      {/* 1. Header & Category Filter Controls */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-[11px] font-mono tracking-widest text-neutral-300 uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
            <span>END-TO-END GROWTH ARCHITECTURE</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsPlayingTour(!isPlayingTour)}
              id="marketing-tour-toggle-btn"
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono border transition-all cursor-pointer ${
                isPlayingTour
                  ? 'bg-white text-black border-white shadow-[0_0_15px_rgba(255,255,255,0.2)] font-bold'
                  : 'bg-white/[0.04] text-neutral-300 border-white/15 hover:border-white/40 hover:text-white'
              }`}
            >
              {isPlayingTour ? (
                <>
                  <Pause className="w-3.5 h-3.5 text-black" />
                  <span>PAUSE WALKTHROUGH</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5" />
                  <span>PLAY WALKTHROUGH</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-7 space-y-2">
            <h3 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight">
              A Real, Methodical Marketing Campaign Process
            </h3>
            <p className="text-sm sm:text-base text-neutral-300 font-light leading-relaxed max-w-2xl">
              We replace guesswork with an orchestrated 10-stage system designed to turn raw attention into qualified inquiries, bookings, and recurring revenue.
            </p>
          </div>

          {/* Category Filter Tabs with Count Indicators */}
          <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-1.5">
            {(
              [
                { id: 'ALL', label: 'ALL' },
                { id: 'FOUNDATION', label: 'FOUNDATION' },
                { id: 'ACQUISITION', label: 'ACQUISITION' },
                { id: 'CONVERSION', label: 'CONVERSION' },
                { id: 'GROWTH', label: 'GROWTH' },
              ] as const
            ).map((cat) => {
              const isSelected = filterCategory === cat.id;
              const count = getCategoryCount(cat.id);

              return (
                <button
                  key={cat.id}
                  onClick={() => handleCategoryFilter(cat.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-mono uppercase tracking-wider transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-white text-black font-bold shadow-[0_0_12px_rgba(255,255,255,0.3)]'
                      : 'bg-white/[0.04] text-neutral-400 border border-white/10 hover:text-white hover:bg-white/[0.08] hover:border-white/20'
                  }`}
                >
                  <span>{cat.label}</span>
                  <span
                    className={`text-[9px] px-1.5 py-0.2 rounded-full ${
                      isSelected ? 'bg-black/20 text-black font-extrabold' : 'bg-white/10 text-neutral-400'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 2. Interactive Network Map Canvas (Clean SVG Topology Circuit Flow) */}
      <div className="relative rounded-2xl bg-[#060606] border border-white/15 p-4 sm:p-6 overflow-hidden shadow-2xl">
        {/* Ambient Matrix Grid Background */}
        <div
          className="absolute inset-0 opacity-15 pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(rgba(255, 255, 255, 0.2) 1px, transparent 1px)`,
            backgroundSize: '24px 24px'
          }}
        />

        {/* Top Strategy Status Bar */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-white/10">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-mono text-xs text-neutral-200 font-medium tracking-wider">
              CAMPAIGN TOPOLOGY // STAGE FLOW ENGINE
            </span>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-neutral-300">
            <span className="text-neutral-500">PHASE {currentStep.number} OF 10:</span>
            <span className="text-white font-semibold">{currentStep.name.toUpperCase()}</span>
          </div>
        </div>

        {/* SVG Strategy Circuit Flow with Generous Spacing and Zero Text Collisions */}
        <div className="relative w-full overflow-x-auto pb-3 scrollbar-thin">
          <div className="min-w-[840px] w-full">
            <svg
              viewBox="0 0 880 340"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-auto select-none"
              style={{ maxHeight: '360px' }}
            >
              <defs>
                <filter id="mktActiveGlow" x="-40%" y="-40%" width="180%" height="180%">
                  <feGaussianBlur stdDeviation="6" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>

              {/* Central Business Anchor in Center of Loop */}
              <g transform="translate(410, 153)">
                <rect
                  x="-85"
                  y="-22"
                  width="170"
                  height="44"
                  rx="22"
                  fill="#0c0c0c"
                  stroke="#ffffff"
                  strokeWidth="1.5"
                  strokeDasharray={isPlayingTour ? '4 2' : 'none'}
                />
                <circle cx="-58" cy="0" r="3" fill="#ffffff" />
                <text
                  x="0"
                  y="4"
                  textAnchor="middle"
                  fill="#ffffff"
                  fontSize="10.5"
                  fontFamily="monospace"
                  fontWeight="bold"
                  letterSpacing="1.2"
                >
                  YOUR BUSINESS
                </text>
                <circle cx="58" cy="0" r="3" fill="#ffffff" />
              </g>

              {/* Upper Loop Conduits (Acquisition Stream: 1 -> 2 -> 3 -> 4 -> 5) */}
              <path
                d="M 90 78 L 250 78 L 410 78 L 570 78 L 730 78"
                stroke="rgba(255,255,255,0.2)"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />

              {/* Right Bend (Traffic to Landing Page: 5 -> 6) */}
              <path
                d="M 730 78 C 800 78, 800 228, 730 228"
                stroke="rgba(255,255,255,0.25)"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />

              {/* Lower Loop Conduits (Conversion to Retention: 6 -> 7 -> 8 -> 9 -> 10) */}
              <path
                d="M 730 228 L 570 228 L 410 228 L 250 228 L 90 228"
                stroke="rgba(255,255,255,0.2)"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />

              {/* Left Bend (Retention compounding back to Business Foundation: 10 -> 1) */}
              <path
                d="M 90 228 C 20 228, 20 78, 90 78"
                stroke="rgba(255,255,255,0.25)"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />

              {/* Center spokes from Business Hub to Core Operations */}
              <line x1="410" y1="131" x2="410" y2="98" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
              <line x1="410" y1="175" x2="410" y2="208" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />

              {/* Active Flow Conduit Highlight */}
              {activeStepIndex < 4 && (
                <line
                  x1={[90, 250, 410, 570, 730][activeStepIndex]}
                  y1={78}
                  x2={[90, 250, 410, 570, 730][activeStepIndex + 1]}
                  y2={78}
                  stroke="#ffffff"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              )}
              {activeStepIndex === 4 && (
                <path
                  d="M 730 78 C 800 78, 800 228, 730 228"
                  stroke="#ffffff"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  fill="none"
                />
              )}
              {activeStepIndex >= 5 && activeStepIndex < 9 && (
                <line
                  x1={[730, 570, 410, 250, 90][activeStepIndex - 5]}
                  y1={228}
                  x2={[730, 570, 410, 250, 90][activeStepIndex - 4]}
                  y2={228}
                  stroke="#ffffff"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              )}
              {activeStepIndex === 9 && (
                <path
                  d="M 90 228 C 20 228, 20 78, 90 78"
                  stroke="#ffffff"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  fill="none"
                />
              )}

              {/* Render All 10 Interactive Strategy Nodes with Dedicated Non-Overlapping Coordinates */}
              {STRATEGY_STEPS.map((step, idx) => {
                const isActive = activeStepIndex === idx;
                const isPast = idx < activeStepIndex;
                const isCategoryMatch =
                  filterCategory === 'ALL' || step.roleInFunnel.toUpperCase() === filterCategory;

                // Calibrated coordinates with 160px horizontal space
                const x = idx < 5 ? 90 + idx * 160 : 730 - (idx - 5) * 160;
                const y = idx < 5 ? 78 : 228;

                // Two-line clean label parsing
                const words = step.name.toUpperCase().split(' ');
                const line1 = words.length > 2 ? words.slice(0, 2).join(' ') : words[0];
                const line2 = words.length > 2 ? words.slice(2).join(' ') : words.slice(1).join(' ');

                return (
                  <g
                    key={step.id}
                    onClick={() => handleSelectStep(idx)}
                    className="cursor-pointer group"
                    tabIndex={0}
                    role="button"
                    aria-label={`Select stage ${step.number}: ${step.name}`}
                    opacity={isCategoryMatch ? 1 : 0.3}
                  >
                    {/* Node Hover Hit Target */}
                    <circle cx={x} cy={y} r="28" fill="transparent" />

                    {/* Active Halo Glow */}
                    {isActive && (
                      <circle
                        cx={x}
                        cy={y}
                        r="24"
                        fill="rgba(255,255,255,0.15)"
                        stroke="#ffffff"
                        strokeWidth="1"
                        filter="url(#mktActiveGlow)"
                      />
                    )}

                    {/* Outer Circle Ring */}
                    <circle
                      cx={x}
                      cy={y}
                      r={isActive ? 18 : 14}
                      fill={isActive ? '#ffffff' : '#0e0e0e'}
                      stroke={isActive ? '#ffffff' : isPast ? 'rgba(255,255,255,0.7)' : 'rgba(255,255,255,0.3)'}
                      strokeWidth={isActive ? 2 : 1.2}
                      className="transition-all duration-300"
                    />

                    {/* Step Number inside circle */}
                    <text
                      x={x}
                      y={y + 3.5}
                      textAnchor="middle"
                      fill={isActive ? '#000000' : '#ffffff'}
                      fontSize={isActive ? '9.5' : '8'}
                      fontFamily="monospace"
                      fontWeight="bold"
                    >
                      {step.number}
                    </text>

                    {/* Clean SVG Label with Generous Vertical Clearance to Avoid Text Collision */}
                    {idx < 5 ? (
                      <g>
                        {line2 ? (
                          <>
                            <text
                              x={x}
                              y={y - 32}
                              textAnchor="middle"
                              fill={isActive ? '#ffffff' : 'rgba(255,255,255,0.75)'}
                              fontSize="8"
                              fontFamily="monospace"
                              fontWeight={isActive ? 'bold' : 'normal'}
                              letterSpacing="0.4"
                              className="transition-colors group-hover:fill-white"
                            >
                              {line1}
                            </text>
                            <text
                              x={x}
                              y={y - 20}
                              textAnchor="middle"
                              fill={isActive ? '#ffffff' : 'rgba(255,255,255,0.75)'}
                              fontSize="8"
                              fontFamily="monospace"
                              fontWeight={isActive ? 'bold' : 'normal'}
                              letterSpacing="0.4"
                              className="transition-colors group-hover:fill-white"
                            >
                              {line2}
                            </text>
                          </>
                        ) : (
                          <text
                            x={x}
                            y={y - 24}
                            textAnchor="middle"
                            fill={isActive ? '#ffffff' : 'rgba(255,255,255,0.75)'}
                            fontSize="8.5"
                            fontFamily="monospace"
                            fontWeight={isActive ? 'bold' : 'normal'}
                            letterSpacing="0.4"
                            className="transition-colors group-hover:fill-white"
                          >
                            {line1}
                          </text>
                        )}
                      </g>
                    ) : (
                      <g>
                        {line2 ? (
                          <>
                            <text
                              x={x}
                              y={y + 26}
                              textAnchor="middle"
                              fill={isActive ? '#ffffff' : 'rgba(255,255,255,0.75)'}
                              fontSize="8"
                              fontFamily="monospace"
                              fontWeight={isActive ? 'bold' : 'normal'}
                              letterSpacing="0.4"
                              className="transition-colors group-hover:fill-white"
                            >
                              {line1}
                            </text>
                            <text
                              x={x}
                              y={y + 38}
                              textAnchor="middle"
                              fill={isActive ? '#ffffff' : 'rgba(255,255,255,0.75)'}
                              fontSize="8"
                              fontFamily="monospace"
                              fontWeight={isActive ? 'bold' : 'normal'}
                              letterSpacing="0.4"
                              className="transition-colors group-hover:fill-white"
                            >
                              {line2}
                            </text>
                          </>
                        ) : (
                          <text
                            x={x}
                            y={y + 30}
                            textAnchor="middle"
                            fill={isActive ? '#ffffff' : 'rgba(255,255,255,0.75)'}
                            fontSize="8.5"
                            fontFamily="monospace"
                            fontWeight={isActive ? 'bold' : 'normal'}
                            letterSpacing="0.4"
                            className="transition-colors group-hover:fill-white"
                          >
                            {line1}
                          </text>
                        )}
                      </g>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Step Indicator Progress Pills */}
        <div className="pt-4 mt-2 border-t border-white/10 flex items-center justify-between gap-2 overflow-x-auto">
          <div className="flex items-center gap-1.5">
            {STRATEGY_STEPS.map((s, idx) => (
              <button
                key={s.id}
                onClick={() => handleSelectStep(idx)}
                title={`${s.number} ${s.name}`}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  activeStepIndex === idx
                    ? 'w-8 bg-white'
                    : idx < activeStepIndex
                    ? 'w-3 bg-white/60'
                    : 'w-2 bg-white/20 hover:bg-white/40'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrevStep}
              className="px-3 py-1 rounded-lg bg-white/[0.04] border border-white/15 hover:border-white/40 text-xs font-mono text-neutral-300 hover:text-white transition-colors cursor-pointer"
            >
              PREV
            </button>
            <button
              onClick={handleNextStep}
              className="px-3 py-1 rounded-lg bg-white text-black font-semibold text-xs font-mono hover:bg-neutral-200 transition-colors cursor-pointer"
            >
              NEXT
            </button>
          </div>
        </div>
      </div>

      {/* 3. Deep-Dive Strategy Stage Inspector Card (Clean Responsive Grid, Zero Text Collisions) */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep.id}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-3xl bg-[#090909] border border-white/15 p-6 sm:p-8 lg:p-10 shadow-2xl relative overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            {/* Left Column: Stage Identity & Execution Method */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="px-3 py-1 rounded-full bg-white text-black font-mono text-xs font-bold">
                  PHASE {currentStep.number}
                </span>

                <span className="px-3 py-1 rounded-full bg-white/[0.05] border border-white/15 text-neutral-300 font-mono text-xs uppercase tracking-wider">
                  {currentStep.category}
                </span>

                <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-mono text-xs font-semibold">
                  {currentStep.roleInFunnel.toUpperCase()} STAGE
                </span>
              </div>

              <div>
                <h4 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight">
                  {currentStep.name}
                </h4>
                <p className="mt-2 text-base sm:text-lg text-neutral-200 font-normal leading-relaxed">
                  {currentStep.shortDescription}
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-2">
                <span className="text-xs font-mono uppercase tracking-widest text-neutral-400 block font-semibold">
                  HOW 25KSTUDIOS EXECUTES THIS
                </span>
                <p className="text-sm text-neutral-200 font-light leading-relaxed">
                  {currentStep.howWeExecute}
                </p>
              </div>

              {/* Deliverables Tags */}
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-neutral-400 block mb-3 font-semibold">
                  SYSTEM DELIVERABLES
                </span>
                <div className="flex flex-wrap gap-2">
                  {currentStep.deliverables.map((item) => (
                    <div
                      key={item}
                      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/[0.04] border border-white/10 text-xs font-mono text-neutral-200"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-white shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Real Business Outcome & Next Action */}
            <div className="lg:col-span-5 flex flex-col justify-between p-6 sm:p-7 rounded-2xl bg-[#0e0e0e] border border-white/15 space-y-6">
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-white">
                  <ShieldCheck className="w-5 h-5 text-white" />
                  <span className="text-xs font-mono tracking-widest uppercase font-bold">
                    THE BUSINESS VALUE
                  </span>
                </div>

                <p className="text-sm sm:text-base text-neutral-100 font-medium leading-relaxed">
                  "{currentStep.businessOutcome}"
                </p>

                <div className="pt-4 border-t border-white/10 space-y-2.5 text-xs text-neutral-300 font-light">
                  <div className="flex items-center justify-between">
                    <span className="text-neutral-400">Accountability:</span>
                    <span className="font-mono text-neutral-100 font-medium">100% Transparent Data</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-neutral-400">Target Focus:</span>
                    <span className="font-mono text-neutral-100 font-medium">Revenue & Unit Economics</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-neutral-400">Engagement:</span>
                    <span className="font-mono text-neutral-100 font-medium">Dedicated Campaign Pod</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenProjectModal?.(`Marketing - ${currentStep.name}`)}
                  className="w-full sm:flex-1 py-3 px-5 rounded-xl bg-white text-black font-semibold text-xs tracking-wider uppercase flex items-center justify-center gap-2 hover:bg-neutral-200 transition-colors shadow-lg cursor-pointer"
                >
                  <span>Build This Campaign</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={handleNextStep}
                  className="w-full sm:w-auto py-3 px-4 rounded-xl bg-white/[0.05] hover:bg-white/10 border border-white/15 text-neutral-300 hover:text-white font-mono text-xs transition-colors flex items-center justify-center gap-1 cursor-pointer"
                >
                  <span>Next Phase</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* 4. Full 10-Step Interactive Grid (Filter-Aware) */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-mono text-neutral-400 uppercase tracking-widest flex items-center gap-1.5">
            <Filter className="w-3.5 h-3.5 text-neutral-400" />
            <span>
              {filterCategory === 'ALL' ? 'ALL 10 CAMPAIGN PHASES' : `${filterCategory} PHASES (${filteredSteps.length})`}
            </span>
          </span>
          <span className="text-xs font-mono text-neutral-500">
            CLICK TO INSPECT
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5">
          {filteredSteps.map((step) => {
            const isSelected = activeStepIndex === step.stepIndex;
            const IconComp = step.icon;

            return (
              <button
                key={step.id}
                onClick={() => handleSelectStep(step.stepIndex)}
                className={`p-3.5 rounded-2xl text-left border transition-all duration-300 flex flex-col justify-between min-h-[112px] h-auto cursor-pointer min-w-0 ${
                  isSelected
                    ? 'bg-white text-black border-white shadow-[0_0_20px_rgba(255,255,255,0.18)]'
                    : 'bg-[#080808] text-neutral-300 border-white/10 hover:border-white/30 hover:bg-[#0e0e0e]'
                }`}
              >
                <div className="flex items-center justify-between w-full mb-2">
                  <span className={`font-mono text-xs ${isSelected ? 'text-black font-bold' : 'text-neutral-400'}`}>
                    {step.number}
                  </span>
                  <IconComp className={`w-4 h-4 shrink-0 ${isSelected ? 'text-black' : 'text-neutral-300'}`} />
                </div>

                <div className="min-w-0 w-full">
                  <span className={`font-display text-xs font-bold truncate block ${isSelected ? 'text-black' : 'text-white'}`}>
                    {step.name}
                  </span>
                  <span className={`text-[10px] font-mono truncate block mt-0.5 ${isSelected ? 'text-neutral-700 font-semibold' : 'text-neutral-400'}`}>
                    {step.category}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
