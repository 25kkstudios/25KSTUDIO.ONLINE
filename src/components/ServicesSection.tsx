import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Sparkles, Target, Users, Zap, CheckCircle2, Layers, Globe, BarChart3, ShieldCheck } from 'lucide-react';
import { MarketingStrategyMap } from './MarketingStrategyMap';
import { DigitalProductsGraphic } from './graphics/ServiceGraphics';

interface ServicesSectionProps {
  onOpenProjectModal: (service?: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onOpenProjectModal }) => {
  const [hoveredDesignCard, setHoveredDesignCard] = useState(false);

  const quickFlowSummary = [
    { label: 'WHAT WE DO', desc: 'Growth Strategy & Paid Media' },
    { label: 'WHO WE TARGET', desc: 'High-Intent Decision Makers' },
    { label: 'HOW WE REACH THEM', desc: 'Google Search & Paid Social' },
    { label: 'HOW WE CONVERT THEM', desc: 'Frictionless Landing Pages' },
    { label: 'HOW WE MEASURE', desc: 'Server-Side Attribution & ROAS' }
  ];

  return (
    <section id="services" className="relative py-24 sm:py-32 px-4 sm:px-6 max-w-6xl mx-auto z-10">
      {/* 1. Section Header */}
      <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16 sm:mb-20">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-[11px] font-mono tracking-widest text-neutral-300 uppercase mb-5">
          <Sparkles className="w-3.5 h-3.5 text-white" />
          SERVICES // 01 MARKETING
        </div>

        <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-tight">
          MARKETING
        </h2>

        <div className="mt-4 space-y-1 text-base sm:text-xl text-neutral-300 font-light max-w-xl">
          <p className="font-medium text-white">Reach the right audience.</p>
          <p className="text-neutral-300">Build the right campaign.</p>
          <p className="text-neutral-400">Turn attention into measurable growth.</p>
        </div>

        {/* 5-Step Logic Ribbon */}
        <div className="w-full mt-10 p-4 sm:p-6 rounded-2xl bg-[#080808] border border-white/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 text-left">
          {quickFlowSummary.map((item, idx) => (
            <div key={item.label} className="p-3 sm:p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06] flex flex-col justify-between min-h-[75px]">
              <span className="text-[10px] font-mono text-neutral-400 uppercase block tracking-wider font-semibold">
                0{idx + 1} // {item.label}
              </span>
              <span className="text-xs sm:text-sm font-medium text-neutral-200 mt-1.5 block leading-snug">
                {item.desc}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Interactive Real Marketing Strategy Map */}
      <div className="mb-20 sm:mb-28">
        <MarketingStrategyMap onOpenProjectModal={onOpenProjectModal} />
      </div>

      {/* 3. Website Design Companion Capability */}
      <div className="pt-12 border-t border-white/10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-[11px] font-mono tracking-widest text-neutral-400 uppercase mb-3">
              SERVICES // 02 WEBSITE DESIGN
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
              High-Speed Web Architecture
            </h3>
          </div>

          <p className="text-xs sm:text-sm text-neutral-400 max-w-md font-light leading-relaxed">
            Bespoke interactive websites engineered to communicate clearly and turn inbound traffic into qualified business outcomes.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5 }}
          onMouseEnter={() => setHoveredDesignCard(true)}
          onMouseLeave={() => setHoveredDesignCard(false)}
          onClick={() => onOpenProjectModal('Website Design')}
          className="group relative rounded-3xl bg-[#090909] border border-white/10 hover:border-white/30 p-6 sm:p-8 md:p-10 transition-all duration-500 hover:bg-[#0c0c0c] cursor-pointer shadow-2xl overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Content */}
            <div className="lg:col-span-6 space-y-6">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-neutral-500">02 // BESPOKE DIGITAL CREATIVE</span>
                <span className="px-3 py-1 rounded-full bg-white/[0.05] border border-white/10 text-[10px] font-mono text-neutral-300 uppercase tracking-widest">
                  PRODUCTION READY
                </span>
              </div>

              <div>
                <h4 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  Modern, Interactive & High-Converting Websites
                </h4>
                <p className="mt-3 text-sm sm:text-base text-neutral-300 font-light leading-relaxed">
                  We build custom web experiences with fluid motion, instant edge loading, and structured conversion paths tailored specifically for your target audience.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2.5 pt-2">
                {[
                  'Bespoke Visual Identity',
                  'Lightning-Fast Edge Hosting',
                  'Frictionless Conversion UI',
                  'Mobile-First Responsive Precision'
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2 p-2 rounded-lg bg-white/[0.02] border border-white/[0.06] text-xs font-mono text-neutral-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-white shrink-0" />
                    <span className="line-clamp-1">{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4 flex items-center justify-between border-t border-white/[0.08]">
                <span className="text-xs font-mono text-neutral-400 group-hover:text-white transition-colors">
                  TURNKEY DELIVERY
                </span>

                <button
                  type="button"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-black font-semibold text-xs tracking-wider uppercase group-hover:bg-neutral-200 transition-colors shadow-lg"
                >
                  <span>Build a Website</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Right Graphic Preview */}
            <div className="lg:col-span-6 h-56 sm:h-64 rounded-2xl bg-[#040404] border border-white/[0.08] overflow-hidden flex items-center justify-center p-4 group-hover:border-white/20 transition-all duration-500">
              <DigitalProductsGraphic className="w-full h-full" isHovered={hoveredDesignCard} />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
