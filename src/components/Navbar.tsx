import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, Menu, X, Sparkles } from 'lucide-react';
import { Logo } from './Logo';

interface NavbarProps {
  onOpenProjectModal: () => void;
  onToggleAIChat?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenProjectModal, onToggleAIChat }) => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      // Section spy
      const sections = ['home', 'services', 'products', 'about', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', href: '#home', id: 'home' },
    { label: 'Services', href: '#services', id: 'services' },
    { label: 'Products', href: '#products', id: 'products' },
    { label: 'About', href: '#about', id: 'about' },
    { label: 'Contact', href: '#contact', id: 'contact' },
  ];

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 sm:px-6 pt-4 sm:pt-6 pointer-events-none">
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className={`pointer-events-auto w-full max-w-5xl transition-all duration-300 rounded-full px-4 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between border ${
            scrolled
              ? 'bg-[#090909]/90 backdrop-blur-xl border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.8)]'
              : 'bg-[#0a0a0a]/60 backdrop-blur-lg border-white/5 shadow-[0_4px_24px_rgba(0,0,0,0.4)]'
          }`}
        >
          {/* Brand */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#home');
            }}
            className="flex items-center group cursor-pointer"
            id="brand-logo-link"
          >
            <Logo size="sm" showText={true} />
          </a>

          {/* Center Links (Desktop) */}
          <nav className="hidden md:flex items-center gap-1 bg-white/[0.03] border border-white/[0.04] rounded-full px-2 py-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-link-${item.id}`}
                  onClick={() => handleNavClick(item.href)}
                  className={`relative px-4 py-1.5 text-xs font-medium tracking-wider uppercase transition-all duration-200 rounded-full cursor-pointer ${
                    isActive
                      ? 'text-white'
                      : 'text-neutral-400 hover:text-white hover:bg-white/[0.04]'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute inset-0 bg-white/10 border border-white/15 rounded-full"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Action */}
          <div className="flex items-center gap-2">
            {onToggleAIChat && (
              <button
                id="nav-ai-chat-btn"
                onClick={onToggleAIChat}
                title="Open 25K AI Assistant"
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-mono text-neutral-300 hover:text-white bg-white/[0.05] hover:bg-white/10 border border-white/10 rounded-full transition-all duration-200 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                <span className="tracking-wider">AI</span>
              </button>
            )}

            <button
              id="nav-cta-project-btn"
              onClick={onOpenProjectModal}
              className="group relative inline-flex items-center justify-center gap-1.5 px-4 sm:px-5 py-2 text-xs font-semibold tracking-wider uppercase text-black bg-white rounded-full transition-all duration-200 hover:bg-neutral-200 active:scale-95 cursor-pointer shadow-[0_0_20px_rgba(255,255,255,0.15)]"
            >
              <span>Start a project</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            {/* Mobile Menu Toggle */}
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-neutral-400 hover:text-white rounded-full bg-white/[0.05] border border-white/10 cursor-pointer"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </motion.div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-4 top-20 z-40 md:hidden bg-[#0a0a0a]/95 backdrop-blur-2xl border border-white/10 rounded-2xl p-6 shadow-2xl space-y-4"
          >
            <div className="flex flex-col space-y-1.5">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.href)}
                  className={`text-left py-2.5 px-4 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                    activeSection === item.id
                      ? 'bg-white/10 text-white font-semibold'
                      : 'text-neutral-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="pt-4 border-t border-white/10 flex flex-col gap-2.5">
              {onToggleAIChat && (
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onToggleAIChat();
                  }}
                  className="w-full py-2.5 px-4 bg-white/[0.06] hover:bg-white/10 border border-white/10 text-white font-mono text-xs tracking-wider uppercase rounded-xl flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Chat with 25K AI</span>
                </button>
              )}

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenProjectModal();
                }}
                className="w-full py-3 px-4 bg-white text-black font-semibold text-xs tracking-wider uppercase rounded-xl flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Start a project</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
