import React from 'react';
import { ArrowUpRight, Play, Sparkles, Cpu, Briefcase, Heart, ShoppingBag } from 'lucide-react';
import { Logo } from './Logo';
import { OSProductName } from './OSRedirectFeedbackModal';

interface FooterProps {
  onOpenProjectModal: () => void;
  onOpenOSModal?: (productName: OSProductName) => void;
  onOpenLifeOSModal?: () => void;
  onReplayIntro?: () => void;
  onToggleAIChat?: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenProjectModal,
  onOpenOSModal,
  onOpenLifeOSModal,
  onReplayIntro,
  onToggleAIChat,
}) => {
  const handleNavClick = (href: string) => {
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative bg-[#050505] border-t border-white/10 pt-16 sm:pt-20 pb-12 px-4 sm:px-6 z-10 text-white">
      <div className="max-w-6xl mx-auto flex flex-col justify-between">
        {/* Main Footer Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-white/[0.08]">
          {/* Brand Col (4 cols) */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center">
              <Logo size="md" showText={true} showTagline={true} />
            </div>

            <p className="text-xs sm:text-sm text-neutral-400 max-w-sm font-light leading-relaxed pt-2">
              A digital creative studio focused on marketing, website design, and digital products. Systems that liberate. All feedbacks are accepted and worked on immediately.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.03] border border-white/10 text-[11px] font-mono text-neutral-400">
                <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
                <span>25KSTUDIOS // GLOBAL</span>
              </div>

              {onToggleAIChat && (
                <button
                  onClick={onToggleAIChat}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-[11px] font-mono text-emerald-400 hover:text-emerald-300 transition-colors cursor-pointer"
                >
                  <Sparkles className="w-3 h-3 text-emerald-400" />
                  <span>25K AI ONLINE</span>
                </button>
              )}

              {onReplayIntro && (
                <button
                  onClick={onReplayIntro}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.05] hover:bg-white/10 border border-white/10 text-[11px] font-mono text-neutral-300 hover:text-white transition-colors cursor-pointer"
                >
                  <Play className="w-2.5 h-2.5 fill-current" />
                  <span>REPLAY INTRO</span>
                </button>
              )}
            </div>
          </div>

          {/* Navigation Links Column (2 cols) */}
          <div className="md:col-span-2 space-y-3">
            <div className="text-xs font-mono text-neutral-400 uppercase tracking-widest mb-4">
              STUDIO
            </div>
            <ul className="space-y-2.5 text-sm font-medium">
              <li>
                <button
                  onClick={() => handleNavClick('#home')}
                  className="text-neutral-400 hover:text-white transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('#services')}
                  className="text-neutral-400 hover:text-white transition-colors cursor-pointer"
                >
                  Services
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('#products')}
                  className="text-neutral-400 hover:text-white transition-colors cursor-pointer"
                >
                  Products
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('#future')}
                  className="text-neutral-400 hover:text-white transition-colors cursor-pointer"
                >
                  What's Next
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('#about')}
                  className="text-neutral-400 hover:text-white transition-colors cursor-pointer"
                >
                  About
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('#contact')}
                  className="text-neutral-400 hover:text-white transition-colors cursor-pointer"
                >
                  Contact Us
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenProjectModal}
                  className="text-white hover:underline flex items-center gap-1 cursor-pointer pt-1"
                >
                  <span>Start a Project</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </li>
            </ul>
          </div>

          {/* OS Systems Column (3 cols) */}
          <div className="md:col-span-3 space-y-3">
            <div className="text-xs font-mono text-neutral-400 uppercase tracking-widest mb-4">
              OS PRODUCTS & STORE
            </div>
            <ul className="space-y-3 text-sm font-medium">
              <li>
                <button
                  onClick={() => {
                    if (onOpenOSModal) onOpenOSModal('LifeOS');
                    else window.open('https://lifeos.25kstudio.online', '_blank');
                  }}
                  className="text-emerald-400 hover:text-emerald-300 transition-colors flex items-center justify-between w-full group cursor-pointer"
                >
                  <span className="font-mono text-xs">LifeOS (lifeos.25kstudio.online)</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100" />
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    if (onOpenOSModal) onOpenOSModal('BusinessOS');
                    else window.open('https://buisos.25kstudio.online', '_blank');
                  }}
                  className="text-blue-400 hover:text-blue-300 transition-colors flex items-center justify-between w-full group cursor-pointer"
                >
                  <span className="font-mono text-xs">BusinessOS (buisos.25kstudio.online)</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100" />
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    if (onOpenOSModal) onOpenOSModal('HeartOS');
                    else window.open('https://heartos.25kstudio.online', '_blank');
                  }}
                  className="text-rose-400 hover:text-rose-300 transition-colors flex items-center justify-between w-full group cursor-pointer"
                >
                  <span className="font-mono text-xs">HeartOS (heartos.25kstudio.online)</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100" />
                </button>
              </li>
              <li className="pt-1">
                <a
                  href="https://digipro.25kstudio.online"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neutral-300 hover:text-white transition-colors flex items-center justify-between group"
                >
                  <span className="font-mono text-xs">Digital Store (digipro.25kstudio.online)</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100" />
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Column (3 cols) */}
          <div className="md:col-span-3 space-y-3">
            <div className="text-xs font-mono text-neutral-400 uppercase tracking-widest mb-4">
              COMMUNICATION DESKS
            </div>
            <ul className="space-y-3 text-sm font-medium">
              <li>
                <span className="text-[10px] font-mono text-neutral-500 block uppercase">General, Marketing & Web Building</span>
                <a
                  href="mailto:wangchuk@25kstudio.online"
                  className="text-neutral-300 hover:text-white transition-colors flex items-center justify-between group mt-0.5"
                >
                  <span className="font-mono text-xs truncate">wangchuk@25kstudio.online</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 transition-opacity shrink-0" />
                </a>
              </li>

              <li>
                <span className="text-[10px] font-mono text-neutral-500 block uppercase">LifeOS Desk</span>
                <a
                  href="mailto:lifeos@25kstudio.online"
                  className="text-neutral-300 hover:text-white transition-colors flex items-center justify-between group mt-0.5"
                >
                  <span className="font-mono text-xs truncate">lifeos@25kstudio.online</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 transition-opacity shrink-0" />
                </a>
              </li>

              <li>
                <span className="text-[10px] font-mono text-neutral-500 block uppercase">BusinessOS Desk</span>
                <a
                  href="mailto:buisos@25kstudio.online"
                  className="text-neutral-300 hover:text-white transition-colors flex items-center justify-between group mt-0.5"
                >
                  <span className="font-mono text-xs truncate">buisos@25kstudio.online</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 transition-opacity shrink-0" />
                </a>
              </li>

              <li>
                <span className="text-[10px] font-mono text-neutral-500 block uppercase">HeartOS Desk</span>
                <a
                  href="mailto:heartos@25kstudio.online"
                  className="text-neutral-300 hover:text-white transition-colors flex items-center justify-between group mt-0.5"
                >
                  <span className="font-mono text-xs truncate">heartos@25kstudio.online</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 transition-opacity shrink-0" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-neutral-500">
          <div>
            © 2026 25KSTUDIOS. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <span>SYSTEMS THAT LIBERATE</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
