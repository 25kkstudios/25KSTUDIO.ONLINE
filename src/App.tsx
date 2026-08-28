import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { BrainSection } from './components/BrainSection';
import { ServicesSection } from './components/ServicesSection';
import { DigitalProductsSection } from './components/DigitalProductsSection';
import { WhatsNextSection } from './components/WhatsNextSection';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { WaitlistModal } from './components/WaitlistModal';
import { LifeOSModal } from './components/LifeOSModal';
import { OSRedirectFeedbackModal, OSProductName } from './components/OSRedirectFeedbackModal';
import { CustomCursor } from './components/CustomCursor';
import { IntroVideo } from './components/IntroVideo';
import { AIChatWidget } from './components/AIChatWidget';
import { AnimatePresence, motion } from 'motion/react';

export default function App() {
  const [showIntro, setShowIntro] = useState<boolean>(() => {
    // Only show intro once per browser session
    if (typeof window !== 'undefined') {
      const viewed = sessionStorage.getItem('25k_intro_viewed');
      return viewed !== 'true';
    }
    return false;
  });

  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState<string | undefined>(undefined);
  const [waitlistProduct, setWaitlistProduct] = useState<string | null>(null);
  const [isLifeOSOpen, setIsLifeOSOpen] = useState(false);
  const [osRedirectProduct, setOSRedirectProduct] = useState<OSProductName | null>(null);
  const [isAIChatOpen, setIsAIChatOpen] = useState(false);

  // Check URL hash or query params on load or hashchange for #lifeos, #businessos, #heartos or #chat
  useEffect(() => {
    const checkHash = () => {
      const hash = window.location.hash.toLowerCase();
      const pathname = window.location.pathname.toLowerCase();
      if (hash === '#lifeos' || pathname === '/lifeos') {
        setOSRedirectProduct('LifeOS');
      } else if (hash === '#buisos' || hash === '#businessos' || pathname === '/businessos') {
        setOSRedirectProduct('BusinessOS');
      } else if (hash === '#heartos' || pathname === '/heartos') {
        setOSRedirectProduct('HeartOS');
      } else if (hash === '#chat' || hash === '#ai') {
        setIsAIChatOpen(true);
      }
    };

    checkHash();
    window.addEventListener('hashchange', checkHash);
    return () => window.removeEventListener('hashchange', checkHash);
  }, []);

  const handleToggleAIChat = () => {
    setIsAIChatOpen((prev) => !prev);
  };

  const handleOpenProjectModal = (service?: string) => {
    setPreselectedService(service);
    setIsProjectModalOpen(true);
  };

  const handleCloseProjectModal = () => {
    setIsProjectModalOpen(false);
    setPreselectedService(undefined);
  };

  const handleOpenWaitlistModal = (productName: string) => {
    setWaitlistProduct(productName);
  };

  const handleCloseWaitlistModal = () => {
    setWaitlistProduct(null);
  };

  const handleOpenOSModal = (productName: OSProductName) => {
    setOSRedirectProduct(productName);
  };

  const handleCloseOSModal = () => {
    setOSRedirectProduct(null);
    if (window.location.hash.startsWith('#lifeos') || window.location.hash.startsWith('#heartos') || window.location.hash.startsWith('#businessos') || window.location.hash.startsWith('#buisos')) {
      history.pushState('', document.title, window.location.pathname + window.location.search);
    }
  };

  const handleOpenLifeOSModal = () => {
    setOSRedirectProduct('LifeOS');
  };

  const handleCloseLifeOSModal = () => {
    setIsLifeOSOpen(false);
    if (window.location.hash === '#lifeos') {
      history.pushState('', document.title, window.location.pathname + window.location.search);
    }
  };

  const handleIntroComplete = () => {
    setShowIntro(false);
  };

  const handleReplayIntro = () => {
    setShowIntro(true);
  };

  return (
    <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black relative overflow-x-hidden">
      {/* 25KSTUDIOS Cinematic Opening Video */}
      <AnimatePresence mode="wait">
        {showIntro && (
          <IntroVideo onComplete={handleIntroComplete} />
        )}
      </AnimatePresence>

      {/* Main Website (Smooth entrance once intro completes) */}
      <motion.div
        initial={showIntro ? { opacity: 0 } : { opacity: 1 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="relative"
      >
        {/* Precision Cursor */}
        <CustomCursor />

        {/* Floating Pill Glass Navbar */}
        <Navbar
          onOpenProjectModal={() => handleOpenProjectModal()}
          onToggleAIChat={handleToggleAIChat}
        />

        {/* Main Structure */}
        <main id="main-content">
          {/* 1. Hero: "SYSTEMS THAT LIBERATE." */}
          <HeroSection onOpenProjectModal={() => handleOpenProjectModal()} />

          {/* 2. Interactive Brain: Focused future products & LifeOS centerpiece */}
          <BrainSection
            onOpenOSModal={handleOpenOSModal}
            onOpenWaitlistModal={handleOpenWaitlistModal}
            onOpenLifeOSModal={handleOpenLifeOSModal}
          />

          {/* 3. Services: "WHAT WE DO" - Marketing & Website Design */}
          <ServicesSection onOpenProjectModal={handleOpenProjectModal} />

          {/* 4. Digital Products: LifeOS (Available Now) & Digital Products Store */}
          <DigitalProductsSection
            onOpenOSModal={handleOpenOSModal}
          />

          {/* 5. What's Next: HeartOS & BusinessOS (Direct Subdomains & Portal) */}
          <WhatsNextSection onOpenOSModal={handleOpenOSModal} />

          {/* 6. About: Brand Ethos "Freedom comes from better systems" */}
          <AboutSection />

          {/* 7. Dedicated Message Us / Contact Desks Section */}
          <ContactSection />

          {/* 8. Final CTA: "LET'S BUILD SOMETHING." */}
          <FinalCTA onOpenProjectModal={() => handleOpenProjectModal()} />
        </main>

        {/* Simplified Footer */}
        <Footer
          onOpenProjectModal={() => handleOpenProjectModal()}
          onOpenOSModal={handleOpenOSModal}
          onOpenLifeOSModal={handleOpenLifeOSModal}
          onReplayIntro={handleReplayIntro}
          onToggleAIChat={handleToggleAIChat}
        />

        {/* 25K Autonomous AI Chat Widget */}
        <AIChatWidget
          isOpen={isAIChatOpen}
          onToggle={handleToggleAIChat}
          onOpenProjectModal={handleOpenProjectModal}
          onOpenOSModal={handleOpenOSModal}
          onOpenLifeOSModal={handleOpenLifeOSModal}
          onOpenWaitlistModal={handleOpenWaitlistModal}
        />
      </motion.div>

      {/* Project Intake Modal */}
      <AnimatePresence>
        {isProjectModalOpen && (
          <ProjectModal
            isOpen={isProjectModalOpen}
            onClose={handleCloseProjectModal}
            initialService={preselectedService}
          />
        )}
      </AnimatePresence>

      {/* OS Product Feedback & Direct Redirect Interstitial Modal */}
      <AnimatePresence>
        {osRedirectProduct && (
          <OSRedirectFeedbackModal
            isOpen={!!osRedirectProduct}
            product={osRedirectProduct}
            onClose={handleCloseOSModal}
          />
        )}
      </AnimatePresence>

      {/* Waitlist Modal fallback */}
      <AnimatePresence>
        {waitlistProduct && (
          <WaitlistModal
            isOpen={!!waitlistProduct}
            productName={waitlistProduct}
            onClose={handleCloseWaitlistModal}
          />
        )}
      </AnimatePresence>

      {/* LifeOS Modal */}
      <AnimatePresence>
        {isLifeOSOpen && (
          <LifeOSModal
            onClose={handleCloseLifeOSModal}
            onOpenProjectModal={handleOpenProjectModal}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
