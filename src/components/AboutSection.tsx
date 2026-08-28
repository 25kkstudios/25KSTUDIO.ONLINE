import React from 'react';
import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="relative py-28 sm:py-36 px-4 sm:px-6 max-w-4xl mx-auto text-center z-10">
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col items-center"
      >
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-[11px] font-mono tracking-widest text-neutral-300 uppercase mb-6">
          <Sparkles className="w-3.5 h-3.5 text-white" />
          BRAND PHILOSOPHY
        </div>

        <h2 className="font-display text-4xl sm:text-6xl font-bold tracking-tight text-white leading-tight mb-8 text-balance">
          Freedom comes from <br className="hidden sm:inline" />
          <span className="text-transparent bg-clip-text bg-gradient-to-b from-white via-neutral-100 to-neutral-500">
            better systems.
          </span>
        </h2>

        <p className="text-lg sm:text-xl text-neutral-300 font-light max-w-2xl leading-relaxed text-balance">
          25KSTUDIOS is a digital creative studio focused on marketing, website design, and digital products. We engineer systems that reduce noise, communicate clearly, and liberate potential.
        </p>

        {/* Minimal horizontal line */}
        <div className="mt-14 pt-8 border-t border-white/10 w-full max-w-xl flex flex-wrap items-center justify-center gap-6 text-xs font-mono text-neutral-400 uppercase tracking-widest">
          <span>MARKETING</span>
          <span className="text-neutral-700">•</span>
          <span>WEBSITES</span>
          <span className="text-neutral-700">•</span>
          <span>PRODUCTS</span>
          <span className="text-neutral-700">•</span>
          <span>SYSTEMS</span>
        </div>
      </motion.div>
    </section>
  );
};
