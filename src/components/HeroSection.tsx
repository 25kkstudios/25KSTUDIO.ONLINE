import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { HeroCanvas } from './HeroCanvas';

interface HeroSectionProps {
  onOpenProjectModal: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenProjectModal }) => {
  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-[92vh] lg:min-h-screen flex flex-col justify-between items-center text-center px-4 sm:px-6 pt-36 sm:pt-44 pb-16 overflow-hidden bg-black"
    >
      {/* Background Canvas with high-definition visibility & interactivity */}
      <HeroCanvas />

      {/* Atmospheric Luminous Backlight directly behind 'SYSTEMS THAT LIBERATE' (from 2nd design) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[42%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] sm:w-[900px] md:w-[1100px] h-[350px] sm:h-[500px] bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.08)_0%,rgba(255,255,255,0.02)_45%,transparent_75%)] blur-3xl z-1"
      />

      {/* Subtle Radial Edge Vignette to keep outer margins clean while preserving center clarity (from 2nd design) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_85%_65%_at_50%_45%,transparent_30%,rgba(0,0,0,0.4)_70%,rgba(0,0,0,0.9)_100%)] pointer-events-none z-1"
      />

      {/* Brand Subtitle Pill */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.1 }}
        className="relative z-10 inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-neutral-950/80 border border-white/15 backdrop-blur-xl mb-8 sm:mb-12 shadow-[0_4px_20px_rgba(0,0,0,0.7)]"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
        <span className="font-mono text-[11px] sm:text-xs tracking-[0.25em] text-neutral-200 uppercase font-medium">
          25KSTUDIOS
        </span>
      </motion.div>

      {/* Center Hero Headline with Optical Contrast Shadows */}
      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-[92px] font-extrabold tracking-tight text-white leading-[0.98] text-balance mb-6 drop-shadow-[0_4px_28px_rgba(0,0,0,0.95)] drop-shadow-[0_1px_3px_rgba(0,0,0,1)] select-none"
        >
          SYSTEMS THAT <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-b from-white via-neutral-100 to-neutral-300 drop-shadow-[0_6px_32px_rgba(0,0,0,0.95)]">
            LIBERATE.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="text-base sm:text-lg md:text-xl text-neutral-200 max-w-2xl font-light leading-relaxed mb-10 sm:mb-12 text-balance drop-shadow-[0_2px_14px_rgba(0,0,0,0.9)]"
        >
          Digital experiences, marketing and products built for what comes next.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
        >
          <button
            id="hero-primary-cta-btn"
            onClick={() => handleScrollTo('services')}
            className="group relative w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-sm font-semibold tracking-wider uppercase text-black bg-white rounded-full transition-all duration-300 hover:bg-neutral-200 hover:scale-[1.02] active:scale-[0.98] shadow-[0_0_35px_rgba(255,255,255,0.25)] hover:shadow-[0_0_45px_rgba(255,255,255,0.4)] cursor-pointer"
          >
            <span>Explore</span>
            <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>

          <button
            id="hero-secondary-cta-btn"
            onClick={onOpenProjectModal}
            className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-sm font-medium tracking-wider uppercase text-neutral-100 hover:text-white bg-neutral-900/80 hover:bg-neutral-800/90 border border-white/20 hover:border-white/40 backdrop-blur-xl rounded-full transition-all duration-200 active:scale-[0.98] shadow-[0_4px_20px_rgba(0,0,0,0.6)] cursor-pointer"
          >
            <span>Start a project</span>
          </button>
        </motion.div>
      </div>

      {/* Bottom Minimal Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.8 }}
        className="relative z-10 mt-16 sm:mt-24 w-full max-w-5xl flex items-center justify-between border-t border-white/[0.06] pt-6 text-[11px] font-mono text-neutral-500 uppercase"
      >
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
          <span>25KSTUDIOS</span>
        </div>

        <button
          onClick={() => handleScrollTo('brain')}
          className="hidden sm:flex items-center gap-1.5 text-neutral-400 hover:text-white transition-colors cursor-pointer"
        >
          <span>INTERACTIVE BRAIN</span>
          <ChevronDown className="w-3.5 h-3.5 animate-bounce" />
        </button>

        <div className="flex items-center gap-3">
          <span className="text-neutral-400">MARKETING • WEBSITES • PRODUCTS</span>
        </div>
      </motion.div>
    </section>
  );
};
