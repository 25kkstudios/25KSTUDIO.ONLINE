import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, ArrowUpRight, Heart, Briefcase } from 'lucide-react';
import { OSProductName } from './OSRedirectFeedbackModal';

interface WhatsNextSectionProps {
  onOpenOSModal: (productName: OSProductName) => void;
}

export const WhatsNextSection: React.FC<WhatsNextSectionProps> = ({ onOpenOSModal }) => {
  const futureProducts: Array<{
    id: 'heartos' | 'businessos';
    name: string;
    osKey: OSProductName;
    url: string;
    email: string;
    status: string;
    description: string;
    icon: typeof Heart | typeof Briefcase;
    accent: string;
  }> = [
    {
      id: 'businessos',
      name: 'BUSINESSOS',
      osKey: 'BusinessOS',
      url: 'https://buisos.25kstudio.online',
      email: 'buisos@25kstudio.online',
      status: 'DIRECT ACCESS PORTAL',
      description:
        'A scalable operating system designed to automate team workflows, client pipelines, and founder business operations.',
      icon: Briefcase,
      accent: 'text-blue-400 border-blue-500/30 bg-blue-500/10',
    },
    {
      id: 'heartos',
      name: 'HEARTOS',
      osKey: 'HeartOS',
      url: 'https://heartos.25kstudio.online',
      email: 'heartos@25kstudio.online',
      status: 'CORE ALL-IN-ONE ENGINE',
      description:
        'The heart and core of all OS products. Contains all products in one master system: LifeOS, BusinessOS, trackers, planners, finance, and everything.',
      icon: Heart,
      accent: 'text-rose-400 border-rose-500/30 bg-rose-500/10',
    },
  ];

  return (
    <section id="future" className="relative py-28 sm:py-36 px-4 sm:px-6 max-w-6xl mx-auto z-10">
      {/* Section Header */}
      <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-14 sm:mb-18">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-[11px] font-mono tracking-widest text-neutral-300 uppercase mb-5">
          <Sparkles className="w-3.5 h-3.5 text-white" />
          OPERATING SYSTEMS
        </div>

        <h2 className="font-display text-4xl sm:text-6xl font-bold tracking-tight text-white leading-tight">
          WHAT'S NEXT
        </h2>

        <p className="mt-4 text-neutral-400 text-base sm:text-lg max-w-xl font-light leading-relaxed">
          Architecting the next generation of human and enterprise operating systems. All feedbacks are accepted and worked on immediately to adapt systems to your needs.
        </p>
      </div>

      {/* Two Premium OS Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10">
        {futureProducts.map((product, idx) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.6, delay: idx * 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="group relative rounded-3xl bg-[#080808] border border-white/10 hover:border-white/30 p-8 sm:p-10 flex flex-col justify-between transition-all duration-500 hover:bg-[#0d0d0d] shadow-2xl overflow-hidden"
          >
            {/* Ambient subtle glow background */}
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-48 h-48 bg-white/[0.02] rounded-full blur-3xl group-hover:bg-white/[0.05] transition-colors pointer-events-none" />

            <div>
              {/* Badge & Direct link indicator */}
              <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
                <span className="font-mono text-xs text-neutral-500">
                  DESK: <strong className="text-neutral-300">{product.email}</strong>
                </span>
                <span className="px-3 py-1 rounded-full bg-white/[0.05] border border-white/15 text-[10px] font-mono text-neutral-300 uppercase tracking-widest">
                  {product.status}
                </span>
              </div>

              {/* Title with icon */}
              <div className="flex items-center gap-3 mb-2">
                <div className={`p-2.5 rounded-xl border ${product.accent}`}>
                  <product.icon className="w-5 h-5" />
                </div>
                <h3 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight leading-tight">
                  {product.name}
                </h3>
              </div>

              {/* Direct Subdomain Target */}
              <div className="text-xs font-mono text-neutral-400 mb-4">
                PORTAL: <strong className="text-white font-mono">{product.url.replace('https://', '')}</strong>
              </div>

              {/* Description */}
              <p className="text-neutral-300 text-sm sm:text-base font-light leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Action CTA & Direct Link */}
            <div className="pt-8 mt-8 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4">
              <a
                href={product.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-mono text-neutral-400 hover:text-white underline underline-offset-4"
              >
                {product.url.replace('https://', '')}
              </a>

              <button
                onClick={() => onOpenOSModal(product.osKey)}
                id={`whats-next-${product.id}-btn`}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white text-black font-semibold text-xs tracking-wider uppercase hover:bg-neutral-200 transition-colors shadow-lg cursor-pointer"
              >
                <span>OPEN {product.name}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

