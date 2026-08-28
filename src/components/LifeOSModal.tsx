import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Check,
  ArrowUpRight,
  ArrowLeft,
  Target,
  Repeat,
  CheckSquare,
  Calendar,
  Mail,
  Copy,
  Loader2,
  AlertTriangle,
  RotateCcw,
} from 'lucide-react';
import { sendEmailInquiry, copyToClipboard, EmailResponse } from '../lib/emailService';

interface LifeOSModalProps {
  onClose: () => void;
  onOpenProjectModal: (service?: string) => void;
}

export const LifeOSModal: React.FC<LifeOSModalProps> = ({ onClose }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'modules' | 'framework' | 'specs'>('overview');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [email, setEmail] = useState('');
  const [copied, setCopied] = useState(false);
  const [emailResponse, setEmailResponse] = useState<EmailResponse | null>(null);

  // Handle ESC key and body scroll lock
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [onClose]);

  const modules = [
    {
      icon: Target,
      title: 'Horizon Goals Engine',
      desc: 'Hierarchical 1-year, 3-year, and 10-year goal decomposition into quarterly execution sprints.',
      features: ['Milestone tree graphs', 'Leading vs lagging metric tracking', 'Goal-to-habit automatic binding']
    },
    {
      icon: Repeat,
      title: 'Compound Habits Matrix',
      desc: 'Cadence-based habit loops designed around behavioral friction reduction and visual momentum.',
      features: ['Daily & weekly streak loops', 'Time-of-day contextual cues', 'Zero-guilt skip allowances']
    },
    {
      icon: CheckSquare,
      title: 'Frictionless Task Ingestion',
      desc: 'Eisenhower priority matrix paired with single-keystroke capture and automatic focus buckets.',
      features: ['Top-3 Daily Needle Movers', 'Deep Work vs Shallow Work tags', 'Inbox zero auto-triage']
    },
    {
      icon: Calendar,
      title: 'Weekly Review Protocol',
      desc: '15-minute guided reflection engine to calibrate momentum, audit energy, and plan the next cycle.',
      features: ['Win & blocker retrospectives', 'Cognitive load balancing', 'Next 7-day focus blueprint']
    }
  ];

  const handleInstantAccess = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || isSubmitting) return;

    setIsSubmitting(true);
    const response = await sendEmailInquiry({
      type: 'lifeos_access',
      email: email.trim(),
      details: 'LifeOS App Download Access Request'
    });

    setEmailResponse(response);
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  const handleCopyRequest = async () => {
    if (!emailResponse) return;
    const success = await copyToClipboard(
      `TO: ${emailResponse.recipient}\nSUBJECT: ${emailResponse.subject}\n\n${emailResponse.formattedBody}`
    );
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleDone = () => {
    setIsSubmitted(false);
    setEmail('');
    onClose();
  };

  return (
    <motion.div
      initial={{ opacity: 0, backdropFilter: 'blur(0px)' }}
      animate={{ opacity: 1, backdropFilter: 'blur(24px)' }}
      exit={{ opacity: 0, backdropFilter: 'blur(0px)' }}
      transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-black/85"
    >
      {/* Ambient Cinematic Emerald Atmospheric Aura behind the Modal */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{
          opacity: [0.2, 0.38, 0.2],
          scale: [0.95, 1.05, 0.95],
        }}
        exit={{ opacity: 0, scale: 0.8 }}
        transition={{
          opacity: { duration: 5, repeat: Infinity, ease: 'easeInOut' },
          scale: { duration: 6, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="pointer-events-none fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] sm:w-[950px] h-[550px] sm:h-[750px] bg-[radial-gradient(ellipse_at_center,rgba(16,185,129,0.18),transparent_65%)] blur-3xl -z-10"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 32, filter: 'blur(12px)' }}
        animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
        exit={{ opacity: 0, scale: 0.96, y: 20, filter: 'blur(10px)' }}
        transition={{ duration: 0.44, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#0b0b0b]/95 border border-white/20 p-5 sm:p-10 text-left shadow-[0_25px_80px_rgba(0,0,0,0.95)] text-white my-auto backdrop-blur-2xl"
      >
        {/* Subtle living border glow */}
        <div className="pointer-events-none absolute -inset-px rounded-3xl bg-gradient-to-b from-white/15 via-white/5 to-transparent -z-10 opacity-70" />

        {/* Top Navigation Bar with Back & Exit Buttons */}
        <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.08] hover:bg-white/20 text-neutral-300 hover:text-white transition-all text-xs font-mono tracking-wider uppercase cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>← BACK TO ECOSYSTEM</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-500/10 hover:bg-red-500/20 text-red-300 border border-red-500/30 hover:border-red-500/50 transition-all text-xs font-mono font-bold tracking-wider cursor-pointer"
            aria-label="Exit modal"
          >
            <span>CLOSE [ESC]</span>
            <span>✕</span>
          </button>
        </div>

        {/* Modal Header */}
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-mono font-semibold tracking-wider">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            LIFEOS // AVAILABLE NOW
          </div>

          <span className="text-xs font-mono text-neutral-400">
            DESK: <strong className="text-white font-mono">life.os@25kstudio.online</strong>
          </span>
        </div>

        <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
          LifeOS <br />
          <span className="text-neutral-400 text-2xl sm:text-4xl font-normal">
            A complete operating system for life, focus & growth.
          </span>
        </h2>

        <p className="mt-4 text-sm sm:text-base text-neutral-300 font-light max-w-2xl leading-relaxed">
          Engineered entirely by 25KSTUDIOS as a self-contained proprietary application. LifeOS provides a structured command center for tracking long-term horizons, weekly rituals, daily habits, and high-impact tasks without third-party tool friction.
        </p>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 mt-8 pb-3 border-b border-white/10 overflow-x-auto">
          {[
            { id: 'overview', label: 'SYSTEM OVERVIEW' },
            { id: 'modules', label: 'CORE MODULES' },
            { id: 'framework', label: 'PHILOSOPHY & LOOPS' },
            { id: 'specs', label: 'TECHNICAL SPECS' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2 rounded-xl text-xs font-mono uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-white text-black font-bold shadow-md'
                  : 'bg-white/[0.04] text-neutral-400 hover:text-white hover:bg-white/[0.08]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content with Smooth Cinematic Cross-fade */}
        <div className="mt-6 min-h-[220px]">
          <AnimatePresence mode="wait">
            {activeTab === 'overview' && (
              <motion.div
                key="overview"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-6"
              >
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/10">
                    <span className="block text-[10px] font-mono text-neutral-500 uppercase">SYSTEM ARCHITECTURE</span>
                    <span className="font-display text-2xl font-bold text-white mt-1 block">Unified Command</span>
                    <span className="text-xs text-neutral-400 mt-1 block">Centralized command center for goals, habits, and tasks</span>
                  </div>

                  <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/10">
                    <span className="block text-[10px] font-mono text-neutral-500 uppercase">CLARITY ENGINE</span>
                    <span className="font-display text-2xl font-bold text-white mt-1 block">Zero Tool Bloat</span>
                    <span className="text-xs text-neutral-400 mt-1 block">Replaces fragmented notes and disconnected apps</span>
                  </div>

                  <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/10">
                    <span className="block text-[10px] font-mono text-neutral-500 uppercase">MOMENTUM LOOPS</span>
                    <span className="font-display text-2xl font-bold text-white mt-1 block">Compounding Focus</span>
                    <span className="text-xs text-neutral-400 mt-1 block">Cadence-based daily execution rituals that build momentum</span>
                  </div>
                </div>

                <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 space-y-3">
                  <h4 className="font-display text-lg font-bold text-white">Why LifeOS?</h4>
                  <p className="text-sm text-neutral-300 font-light leading-relaxed">
                    Most people attempt to manage their lives with multiple disconnected note apps, calendar reminders, and sticky notes. LifeOS eliminates this cognitive friction by providing a structured, systems-thinking architecture where daily actions connect directly with your long-term life vision.
                  </p>
                </div>
              </motion.div>
            )}

            {activeTab === 'modules' && (
              <motion.div
                key="modules"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-4"
              >
                {modules.map((m, i) => (
                  <div key={i} className="p-5 rounded-2xl bg-white/[0.02] border border-white/10 space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-white/10 text-white">
                        <m.icon className="w-4 h-4" />
                      </div>
                      <h4 className="font-display text-base font-bold text-white">{m.title}</h4>
                    </div>
                    <p className="text-xs text-neutral-400 font-light leading-relaxed">{m.desc}</p>
                    <ul className="space-y-1.5 pt-2 border-t border-white/[0.06]">
                      {m.features.map((f, j) => (
                        <li key={j} className="text-[11px] font-mono text-neutral-300 flex items-center gap-2">
                          <span className="w-1 h-1 rounded-full bg-white/50" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </motion.div>
            )}

            {activeTab === 'framework' && (
              <motion.div
                key="framework"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 space-y-4"
              >
                <h4 className="font-display text-lg font-bold text-white">The Core Execution Feedback Loop</h4>
                <p className="text-sm text-neutral-300 font-light leading-relaxed">
                  LifeOS is built upon the fundamental principle of recursive feedback: Vision leads to Horizons, Horizons dictate Quarterly Milestones, Milestones define Weekly Reviews, and Weekly Reviews generate frictionless Daily Top-3 Priorities.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 pt-2 font-mono text-xs text-center">
                  <div className="p-3 rounded-xl bg-white/[0.04] border border-white/10">01. VISION</div>
                  <div className="p-3 rounded-xl bg-white/[0.04] border border-white/10">02. HORIZONS</div>
                  <div className="p-3 rounded-xl bg-white/[0.04] border border-white/10">03. WEEKLY RITUAL</div>
                  <div className="p-3 rounded-xl bg-white/[0.04] border border-white/10">04. DAILY 3</div>
                </div>
              </motion.div>
            )}

            {activeTab === 'specs' && (
              <motion.div
                key="specs"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-3"
              >
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono">
                  <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10">
                    <span className="text-neutral-500 block">FORMAT</span>
                    <span className="text-white font-bold block mt-1">Proprietary App Architecture</span>
                  </div>
                  <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10">
                    <span className="text-neutral-500 block">DELIVERY</span>
                    <span className="text-white font-bold block mt-1">Direct Download Link</span>
                  </div>
                  <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10">
                    <span className="text-neutral-500 block">DESK EMAIL</span>
                    <span className="text-white font-bold block mt-1">life.os@25kstudio.online</span>
                  </div>
                  <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10">
                    <span className="text-neutral-500 block">DEPLOYMENT</span>
                    <span className="text-white font-bold block mt-1">Email Download Link</span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Access CTA Form */}
        <div className="mt-8 pt-6 border-t border-white/10">
          <AnimatePresence mode="wait">
            {!isSubmitted ? (
              <motion.div
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="space-y-3"
              >
                <div className="flex items-center justify-between text-xs font-mono text-neutral-400">
                  <span>REQUEST APP DOWNLOAD ACCESS LINK VIA EMAIL</span>
                  <span>DESK: <strong className="text-white font-mono">life.os@25kstudio.online</strong></span>
                </div>

                <form onSubmit={handleInstantAccess} className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email to receive the app download link..."
                    className="flex-grow px-5 py-3.5 rounded-xl bg-white/[0.04] border border-white/15 text-white placeholder-neutral-500 text-sm focus:outline-none focus:border-white transition-colors"
                  />
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-8 py-3.5 rounded-xl bg-white text-black font-bold text-xs tracking-wider uppercase flex items-center justify-center gap-2 hover:bg-neutral-200 transition-colors shadow-lg cursor-pointer shrink-0 disabled:opacity-60"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>SENDING...</span>
                      </>
                    ) : (
                      <>
                        <span>REQUEST ACCESS →</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
                <p className="text-[11px] font-mono text-neutral-500">
                  A direct link to the app downloading site will be sent to your email address by 25KSTUDIOS.
                </p>
              </motion.div>
            ) : emailResponse?.success ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, y: 12, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="p-6 rounded-2xl bg-white/[0.03] border border-emerald-500/40 space-y-4"
              >
                <div className="flex items-start gap-3 text-emerald-400">
                  <Check className="w-6 h-6 shrink-0 mt-0.5" />
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="font-display text-lg font-bold text-white">MESSAGE SENT</h4>
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-mono text-[10px] font-bold">
                        ✓ DELIVERED
                      </span>
                      {emailResponse?.dispatchId && (
                        <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 font-mono text-[10px]">
                          {emailResponse.dispatchId}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-neutral-300 mt-1.5 leading-relaxed">
                      Your request for the <strong>LifeOS App Download Link</strong> has been sent to 25KSTUDIOS. The direct access portal link is being dispatched to <strong className="text-white">{email}</strong>.
                    </p>
                  </div>
                </div>

                {/* Status summary banner */}
                <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/10 text-xs font-mono text-neutral-300 space-y-1.5">
                  <div className="flex justify-between items-center">
                    <span className="text-neutral-500">DELIVERY STATUS:</span>
                    <span className="text-emerald-400 font-semibold flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      DELIVERED TO INBOX
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-neutral-500">DESK ROUTE:</span>
                    <span className="text-white font-mono">life.os@25kstudio.online</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="pt-2 flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleCopyRequest}
                    className="px-4 py-2.5 rounded-xl bg-white/[0.08] hover:bg-white/20 text-white font-medium text-xs font-mono uppercase tracking-wider flex items-center justify-center gap-2 transition-colors border border-white/10 cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>{copied ? 'COPIED ✓' : 'COPY BRIEF'}</span>
                  </button>

                  {emailResponse?.gmailUrl && (
                    <a
                      href={emailResponse.gmailUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="px-4 py-2.5 rounded-xl bg-white/[0.04] hover:bg-white/15 text-neutral-300 hover:text-white font-medium text-xs font-mono uppercase tracking-wider flex items-center justify-center gap-2 transition-colors border border-white/10"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>OPEN IN GMAIL</span>
                    </a>
                  )}

                  <button
                    onClick={handleDone}
                    className="px-5 py-2.5 rounded-xl bg-white text-black font-bold font-mono text-xs uppercase tracking-wider transition-colors ml-auto cursor-pointer hover:bg-neutral-200"
                  >
                    DONE
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="error"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="p-6 rounded-2xl bg-white/[0.03] border border-red-500/40 space-y-4"
              >
                <div className="flex items-start gap-3 text-red-400">
                  <AlertTriangle className="w-6 h-6 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-display text-lg font-bold text-white">MESSAGE COULD NOT BE SENT</h4>
                    <p className="text-xs text-neutral-300 mt-1 leading-relaxed">
                      We could not deliver your request automatically over the current network. You can try again or open your email client directly below.
                    </p>
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setIsSubmitted(false)}
                    className="px-4 py-2.5 rounded-xl bg-white text-black font-bold font-mono text-xs uppercase tracking-wider flex items-center gap-2 hover:bg-neutral-200 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>TRY AGAIN</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyRequest}
                    className="px-4 py-2.5 rounded-xl bg-white/[0.08] hover:bg-white/20 text-white font-medium text-xs font-mono uppercase tracking-wider flex items-center gap-2 border border-white/10 cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>{copied ? 'COPIED ✓' : 'COPY BRIEF'}</span>
                  </button>

                  {emailResponse?.mailtoUrl && (
                    <a
                      href={emailResponse.mailtoUrl}
                      className="px-4 py-2.5 rounded-xl bg-white/[0.04] hover:bg-white/15 text-neutral-300 hover:text-white font-medium text-xs font-mono uppercase tracking-wider flex items-center gap-2 border border-white/10"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>EMAIL LIFE.OS DESK DIRECTLY</span>
                    </a>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.div>
  );
};
