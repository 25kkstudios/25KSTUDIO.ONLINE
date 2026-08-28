import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  X,
  ArrowUpRight,
  ExternalLink,
  Sparkles,
  MessageSquareHeart,
  Send,
  CheckCircle2,
  Copy,
  Check,
  Mail,
  ShieldAlert,
  HelpCircle,
} from 'lucide-react';
import { sendInquiryEmail } from '../lib/emailService';

export type OSProductName = 'LifeOS' | 'BusinessOS' | 'HeartOS';

interface OSRedirectFeedbackModalProps {
  isOpen: boolean;
  product: OSProductName | null;
  onClose: () => void;
}

const OS_DATA: Record<
  OSProductName,
  {
    name: string;
    url: string;
    email: string;
    deskLabel: string;
    tagline: string;
    badge: string;
    badgeColor: string;
    description: string;
  }
> = {
  LifeOS: {
    name: 'LifeOS',
    url: 'https://lifeos.25kstudio.online',
    email: 'lifeos@25kstudio.online',
    deskLabel: 'LifeOS Dedicated Desk',
    tagline: 'Proprietary Personal Operating System for Focus, Horizons & Habits',
    badge: 'LIVE SYSTEM',
    badgeColor: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400',
    description:
      'A complete operating system engineered to eliminate cognitive friction and unify your long-term life vision with daily execution.',
  },
  BusinessOS: {
    name: 'BusinessOS',
    url: 'https://buisos.25kstudio.online',
    email: 'buisos@25kstudio.online',
    deskLabel: 'BusinessOS Dedicated Desk',
    tagline: 'Scalable Operating Architecture for Teams, Pipelines & Automated Workflows',
    badge: 'DIRECT PORTAL',
    badgeColor: 'bg-blue-500/10 border-blue-500/30 text-blue-400',
    description:
      'Engineered to streamline business operations, client pipelines, and internal company operating rhythms.',
  },
  HeartOS: {
    name: 'HeartOS',
    url: 'https://heartos.25kstudio.online',
    email: 'heartos@25kstudio.online',
    deskLabel: 'HeartOS Dedicated Desk',
    tagline: 'The Core & Heart of All OS Products — LifeOS, BusinessOS, Trackers, Planners, Finance & Everything in One',
    badge: 'CORE MASTER ENGINE',
    badgeColor: 'bg-rose-500/10 border-rose-500/30 text-rose-400',
    description:
      'HeartOS is the heart and core of all OS products, containing every system in one master hub: LifeOS, BusinessOS, financial management, habit trackers, executive planners, and complete life-business mastery.',
  },
};

const ALL_CONTACT_EMAILS = [
  {
    role: 'General, Marketing & Web Building',
    email: 'wangchuk@25kstudio.online',
    dept: 'general',
  },
  {
    role: 'LifeOS Desk & Inquiries',
    email: 'lifeos@25kstudio.online',
    dept: 'lifeos',
  },
  {
    role: 'BusinessOS Desk & Inquiries',
    email: 'buisos@25kstudio.online',
    dept: 'buisos',
  },
  {
    role: 'HeartOS Desk & Inquiries',
    email: 'heartos@25kstudio.online',
    dept: 'heartos',
  },
];

export const OSRedirectFeedbackModal: React.FC<OSRedirectFeedbackModalProps> = ({
  isOpen,
  product,
  onClose,
}) => {
  const [feedback, setFeedback] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState<string | null>(null);

  if (!isOpen || !product) return null;

  const currentOS = OS_DATA[product] || OS_DATA.LifeOS;

  const handleCopy = (email: string) => {
    navigator.clipboard.writeText(email);
    setCopiedEmail(email);
    setTimeout(() => setCopiedEmail(null), 2000);
  };

  const handleProceedDirectly = () => {
    window.open(currentOS.url, '_blank', 'noopener,noreferrer');
    onClose();
  };

  const handleSubmitFeedbackAndProceed = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    try {
      await sendInquiryEmail({
        type: 'feedback',
        product: currentOS.name,
        email: userEmail.trim() || 'anonymous@visitor.online',
        details: feedback.trim() || 'User requested access via portal button.',
      });
      setSubmitted(true);
      setTimeout(() => {
        window.open(currentOS.url, '_blank', 'noopener,noreferrer');
        onClose();
      }, 1200);
    } catch (err) {
      console.error('Failed to dispatch feedback:', err);
      window.open(currentOS.url, '_blank', 'noopener,noreferrer');
      onClose();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/85 backdrop-blur-xl">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-2xl bg-[#0b0b0b] border border-white/20 rounded-3xl p-6 sm:p-8 shadow-[0_25px_70px_rgba(0,0,0,0.9)] overflow-hidden my-8"
        id="os-redirect-feedback-modal"
      >
        {/* Subtle Ambient Background Gradient */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-white/[0.03] rounded-full blur-3xl pointer-events-none" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-neutral-400 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-colors cursor-pointer z-10"
          aria-label="Close"
          id="os-redirect-modal-close"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="space-y-3 pb-6 border-b border-white/10">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-widest font-semibold border ${currentOS.badgeColor}`}
            >
              {currentOS.badge}
            </span>
            <span className="text-xs font-mono text-neutral-400">
              TARGET PORTAL: <strong className="text-white">{currentOS.url.replace('https://', '')}</strong>
            </span>
          </div>

          <h3 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Entering {currentOS.name}
          </h3>

          <p className="text-neutral-300 text-sm font-light leading-relaxed">
            {currentOS.description}
          </p>
        </div>

        {/* Important Continuous Improvement & Feedback Notice */}
        <div className="my-6 p-4 sm:p-5 rounded-2xl bg-white/[0.03] border border-white/15 space-y-3">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 shrink-0 mt-0.5">
              <MessageSquareHeart className="w-5 h-5" />
            </div>
            <div className="space-y-1.5">
              <h4 className="text-sm font-semibold text-white tracking-wide">
                All feedbacks are accepted and worked on immediately
              </h4>
              <p className="text-xs sm:text-sm text-neutral-300 font-light leading-relaxed">
                Giving feedback is greatly appreciated so we can continuously improve our products according to your exact needs and demands.
              </p>
            </div>
          </div>
        </div>

        {/* Feedback Submission Box */}
        {submitted ? (
          <div className="p-6 rounded-2xl bg-emerald-950/30 border border-emerald-500/40 text-center space-y-2 mb-6">
            <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
            <h4 className="font-display text-lg font-bold text-white">Feedback Received!</h4>
            <p className="text-xs text-neutral-300">
              Opening <strong>{currentOS.url}</strong> now...
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmitFeedbackAndProceed} className="space-y-4 mb-6" id="os-feedback-form">
            <div>
              <label htmlFor="os-feedback-text" className="block text-xs font-mono uppercase tracking-wider text-neutral-400 mb-2">
                Share your feedback, feature ideas, or initial thoughts (optional):
              </label>
              <textarea
                id="os-feedback-text"
                rows={3}
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                placeholder={`What features or workflow capabilities would make ${currentOS.name} ideal for your workflow?`}
                className="w-full px-4 py-3 bg-black/60 border border-white/10 rounded-xl text-white text-sm placeholder-neutral-600 focus:outline-none focus:border-white/40 transition-colors resize-none font-sans"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <input
                  type="email"
                  value={userEmail}
                  onChange={(e) => setUserEmail(e.target.value)}
                  placeholder="Your email (optional, for reply)"
                  className="w-full px-4 py-2.5 bg-black/60 border border-white/10 rounded-xl text-white text-xs placeholder-neutral-600 focus:outline-none focus:border-white/40 transition-colors font-mono"
                />
              </div>

              <div className="flex gap-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  id="os-submit-feedback-btn"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white text-black font-semibold text-xs tracking-wider uppercase hover:bg-neutral-200 transition-colors disabled:opacity-50 cursor-pointer shadow-lg"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{isSubmitting ? 'Sending...' : 'Send & Proceed'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleProceedDirectly}
                  id="os-skip-proceed-btn"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/[0.06] hover:bg-white/10 border border-white/15 text-neutral-300 hover:text-white text-xs font-mono uppercase transition-colors cursor-pointer"
                  title="Open portal directly"
                >
                  <span>Skip</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </form>
        )}

        {/* Official Contact Directory Footnote */}
        <div className="pt-5 border-t border-white/10 space-y-3">
          <div className="flex items-center justify-between text-[11px] font-mono text-neutral-400">
            <span className="uppercase tracking-wider">Direct Studio Communication Desks:</span>
            <span className="text-neutral-500">Click to copy email</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {ALL_CONTACT_EMAILS.map((item) => (
              <button
                key={item.email}
                type="button"
                onClick={() => handleCopy(item.email)}
                className="p-2.5 rounded-xl bg-black/40 hover:bg-white/[0.05] border border-white/10 hover:border-white/20 transition-colors flex items-center justify-between text-left group cursor-pointer"
                title={`Copy ${item.email}`}
              >
                <div className="min-w-0 pr-2">
                  <span className="text-[10px] font-mono text-neutral-500 block truncate uppercase">
                    {item.role}
                  </span>
                  <span className="text-xs font-mono text-neutral-300 group-hover:text-white font-medium truncate block">
                    {item.email}
                  </span>
                </div>
                <div className="shrink-0 p-1 rounded bg-white/5 text-neutral-400 group-hover:text-white">
                  {copiedEmail === item.email ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
};
