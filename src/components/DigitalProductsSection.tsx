import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, ArrowUpRight, Target, Repeat, CheckSquare, Calendar, ShoppingBag, ExternalLink } from 'lucide-react';
import { OSProductName } from './OSRedirectFeedbackModal';

interface DigitalProductsSectionProps {
  onOpenOSModal?: (productName: OSProductName) => void;
}

export const DigitalProductsSection: React.FC<DigitalProductsSectionProps> = ({
  onOpenOSModal,
}) => {
  return (
    <section id="products" className="relative py-28 sm:py-36 px-4 sm:px-6 max-w-6xl mx-auto z-10">
      {/* Section Header */}
      <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-14 sm:mb-18">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-[11px] font-mono tracking-widest text-neutral-300 uppercase mb-5">
          <Sparkles className="w-3.5 h-3.5 text-white" />
          SYSTEMS & SOFTWARE
        </div>

        <h2 className="font-display text-4xl sm:text-6xl font-bold tracking-tight text-white leading-tight">
          DIGITAL PRODUCTS
        </h2>

        <p className="mt-4 text-neutral-400 text-base sm:text-lg max-w-xl font-light leading-relaxed">
          Proprietary digital engines, operating systems, and frameworks designed to liberate focus and accelerate compounding execution.
        </p>
      </div>

      <div className="space-y-8">
        {/* 1. LIFEOS — DIRECT SUBDOMAIN LINK */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-3xl bg-[#090909] border border-white/20 p-6 sm:p-12 shadow-2xl relative overflow-hidden group hover:border-white/40 transition-colors"
        >
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="space-y-4 max-w-2xl">
              <div className="flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-[11px] font-mono text-emerald-400 uppercase tracking-widest font-semibold">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  AVAILABLE NOW
                </div>

                <span className="text-xs font-mono text-neutral-400">
                  PORTAL: <strong className="text-white font-mono">lifeos.25kstudio.online</strong>
                </span>

                <span className="text-xs font-mono text-neutral-500">
                  DESK: <strong className="text-neutral-300 font-mono">lifeos@25kstudio.online</strong>
                </span>
              </div>

              <h3 className="font-display text-3xl sm:text-5xl font-bold text-white tracking-tight">
                LIFEOS
              </h3>

              <p className="text-neutral-300 text-base sm:text-lg font-light leading-relaxed">
                A complete operating system for life, focus & compounding growth. Engineered entirely as a self-contained proprietary application that unifies long-term horizons, weekly rituals, daily habits, and high-impact tasks without tool fragmentation.
              </p>

              {/* Feedback reassurance */}
              <p className="text-xs font-mono text-emerald-400/90 pt-1">
                * All feedbacks are accepted and worked on immediately to tailor LifeOS to user demands.
              </p>

              {/* Pillars list */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                {[
                  { icon: Target, label: 'Horizon Goals' },
                  { icon: Repeat, label: 'Compound Habits' },
                  { icon: CheckSquare, label: 'Daily Top-3 Focus' },
                  { icon: Calendar, label: 'Weekly Rituals' },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-white/[0.03] border border-white/10 flex items-center gap-2.5 text-xs font-mono text-neutral-300"
                  >
                    <item.icon className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="shrink-0 w-full lg:w-auto flex flex-col sm:flex-row lg:flex-col gap-3">
              <button
                onClick={() => {
                  if (onOpenOSModal) {
                    onOpenOSModal('LifeOS');
                  } else {
                    window.open('https://lifeos.25kstudio.online', '_blank');
                  }
                }}
                id="digital-products-lifeos-btn"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-white text-black font-bold text-xs tracking-wider uppercase hover:bg-neutral-200 transition-colors shadow-[0_0_35px_rgba(255,255,255,0.2)] cursor-pointer"
              >
                <span>OPEN LIFEOS // lifeos.25kstudio.online</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <a
                href="https://lifeos.25kstudio.online"
                target="_blank"
                rel="noopener noreferrer"
                className="text-center text-xs font-mono text-neutral-400 hover:text-white underline underline-offset-4 pt-1"
              >
                Direct Link: lifeos.25kstudio.online
              </a>
            </div>
          </div>
        </motion.div>

        {/* 2. DIGITAL PRODUCT STORE */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-3xl bg-[#090909] border border-white/20 p-6 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl relative overflow-hidden group hover:border-white/40 transition-colors"
        >
          <div className="space-y-3 text-center md:text-left max-w-xl">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-[10px] font-mono text-emerald-400 uppercase tracking-widest font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                ONLINE STORE
              </div>

              <span className="text-xs font-mono text-neutral-400">
                PORTAL: <strong className="text-white font-mono">digipro.25kstudio.online</strong>
              </span>
            </div>

            <h3 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
              DIGITAL PRODUCT STORE
            </h3>

            <p className="text-neutral-300 text-sm sm:text-base font-light leading-relaxed">
              A curated suite of digital systems, templates, tools and playbooks built to accelerate execution for founders, creators, and modern teams.
            </p>
          </div>

          <div className="shrink-0 w-full md:w-auto">
            <a
              href="https://digipro.25kstudio.online"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full md:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-white text-black font-bold text-xs tracking-wider uppercase hover:bg-neutral-200 transition-colors shadow-[0_0_30px_rgba(255,255,255,0.15)] cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>VISIT STORE // digipro.25kstudio.online</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

