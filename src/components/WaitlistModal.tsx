import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  ArrowLeft,
  Check,
  Shield,
  Mail,
  Copy,
  Loader2,
  AlertTriangle,
  RotateCcw,
} from 'lucide-react';
import { sendEmailInquiry, copyToClipboard, EmailResponse } from '../lib/emailService';

interface WaitlistModalProps {
  isOpen: boolean;
  onClose: () => void;
  productName: string;
  productDesc?: string;
}

export const WaitlistModal: React.FC<WaitlistModalProps> = ({
  isOpen,
  onClose,
  productName,
  productDesc,
}) => {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [useCase, setUseCase] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [emailResponse, setEmailResponse] = useState<EmailResponse | null>(null);

  // Handle ESC key press and body scroll lock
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || isSubmitting) return;

    setIsSubmitting(true);

    const response = await sendEmailInquiry({
      type: 'waitlist',
      name: name.trim(),
      email: email.trim(),
      product: productName,
      details: useCase.trim(),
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
    setName('');
    setUseCase('');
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
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 overflow-y-auto"
    >
      {/* Ambient Atmospheric Glow Aura behind the Modal */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{
          opacity: [0.15, 0.28, 0.15],
          scale: [0.95, 1.05, 0.95],
        }}
        exit={{ opacity: 0, scale: 0.8 }}
        transition={{
          opacity: { duration: 5, repeat: Infinity, ease: 'easeInOut' },
          scale: { duration: 6, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="pointer-events-none fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] sm:w-[800px] h-[480px] sm:h-[650px] bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.12),transparent_65%)] blur-3xl -z-10"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 32, filter: 'blur(12px)' }}
        animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
        exit={{ opacity: 0, scale: 0.96, y: 20, filter: 'blur(10px)' }}
        transition={{ duration: 0.44, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-lg bg-[#0b0b0b]/95 border border-white/20 rounded-3xl p-6 sm:p-8 shadow-[0_25px_80px_rgba(0,0,0,0.95)] text-left text-white my-6 overflow-hidden backdrop-blur-2xl"
      >
        {/* Subtle living border glow */}
        <div className="pointer-events-none absolute -inset-px rounded-3xl bg-gradient-to-b from-white/15 via-white/5 to-transparent -z-10 opacity-70" />

        {/* Top Header Bar */}
        <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.08] hover:bg-white/20 text-neutral-300 hover:text-white transition-all text-xs font-mono tracking-wider uppercase cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>← GO BACK</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-500/10 hover:bg-red-500/20 text-red-300 border border-red-500/30 hover:border-red-500/50 transition-all text-xs font-mono font-bold tracking-wider cursor-pointer"
            aria-label="Exit modal"
          >
            <span>CLOSE [ESC]</span>
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Identity */}
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-[10px] font-mono tracking-widest text-neutral-300 uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
            EARLY ACCESS REGISTRATION
          </div>
          <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Join {productName} Waitlist.
          </h3>
          <p className="text-xs sm:text-sm text-neutral-400 font-light leading-relaxed">
            {productDesc || 'Register for early access and priority deployment notifications.'}
          </p>
        </div>

        <AnimatePresence mode="wait">
          {!isSubmitted ? (
            <motion.form
              key="waitlist-form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onSubmit={handleSubmit}
              className="mt-6 space-y-4"
            >
              <div>
                <label className="block text-xs font-mono text-neutral-400 uppercase mb-1.5">
                  Your Name (Optional)
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Alex Mercer"
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/15 text-white placeholder-neutral-600 text-sm focus:outline-none focus:border-white transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-neutral-400 uppercase mb-1.5">
                  Work / Personal Email <span className="text-white">*</span>
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@company.com"
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/15 text-white placeholder-neutral-600 text-sm focus:outline-none focus:border-white transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-neutral-400 uppercase mb-1.5">
                  Primary Goal / Use Case
                </label>
                <input
                  type="text"
                  value={useCase}
                  onChange={(e) => setUseCase(e.target.value)}
                  placeholder="e.g. Scaling revenue, automating operations..."
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/15 text-white placeholder-neutral-600 text-sm focus:outline-none focus:border-white transition-colors"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 px-6 rounded-xl bg-white text-black font-bold text-xs tracking-wider uppercase flex items-center justify-center gap-2 hover:bg-neutral-200 transition-colors shadow-lg cursor-pointer disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>SENDING...</span>
                    </>
                  ) : (
                    <span>REQUEST PRIORITY ACCESS →</span>
                  )}
                </button>
              </div>

              <div className="flex items-center justify-center gap-2 text-[11px] font-mono text-neutral-500 pt-1">
                <Shield className="w-3 h-3 text-neutral-500" />
                <span>Directly routed to wangchuk@25kstudio.online</span>
              </div>
            </motion.form>
          ) : emailResponse?.success ? (
            <motion.div
              key="waitlist-success"
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 p-6 rounded-2xl bg-white/[0.03] border border-emerald-500/30 text-center space-y-4"
            >
              <div className="w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mx-auto text-emerald-400">
                <Check className="w-6 h-6" />
              </div>
              <div>
                <div className="flex flex-wrap items-center justify-center gap-2">
                  <h3 className="font-display text-xl font-bold text-white">MESSAGE SENT</h3>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-mono text-[10px] font-bold">
                    ✓ DELIVERED
                  </span>
                  {emailResponse?.dispatchId && (
                    <span className="px-2 py-0.5 rounded bg-white/10 text-neutral-300 font-mono text-[10px]">
                      {emailResponse.dispatchId}
                    </span>
                  )}
                </div>
                <p className="text-xs text-neutral-300 font-light leading-relaxed mt-2">
                  We have registered and dispatched your priority spot for <strong>{productName}</strong> for <strong className="text-white">{email}</strong> to <strong className="text-white font-mono">wangchuk@25kstudio.online</strong>.
                </p>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-2 justify-center">
                <button
                  type="button"
                  onClick={handleCopyRequest}
                  className="px-4 py-2.5 rounded-xl bg-white/[0.08] hover:bg-white/20 text-white font-medium text-xs font-mono uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors border border-white/10 cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>{copied ? 'COPIED ✓' : 'COPY BRIEF'}</span>
                </button>

                {emailResponse?.gmailUrl && (
                  <a
                    href={emailResponse.gmailUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2.5 rounded-xl bg-white/[0.04] hover:bg-white/15 text-neutral-300 hover:text-white font-medium text-xs font-mono uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors border border-white/10"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>OPEN GMAIL</span>
                  </a>
                )}

                <button
                  onClick={handleDone}
                  className="px-5 py-2.5 rounded-xl bg-white text-black font-bold text-xs font-mono tracking-wider uppercase transition-colors cursor-pointer hover:bg-neutral-200"
                >
                  DONE
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="waitlist-error"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 p-6 rounded-2xl bg-white/[0.03] border border-red-500/40 text-center space-y-4"
            >
              <div className="w-12 h-12 rounded-full bg-red-500/10 border border-red-500/30 flex items-center justify-center mx-auto text-red-400">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-white">MESSAGE COULD NOT BE SENT</h3>
                <p className="text-xs text-neutral-300 font-light leading-relaxed mt-2">
                  We could not deliver your request over the current network. You can try again or email Wangchuk directly.
                </p>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-2 justify-center">
                <button
                  type="button"
                  onClick={() => setIsSubmitted(false)}
                  className="px-4 py-2.5 rounded-xl bg-white text-black font-bold text-xs font-mono tracking-wider uppercase flex items-center gap-1.5 hover:bg-neutral-200 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>TRY AGAIN</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyRequest}
                  className="px-4 py-2.5 rounded-xl bg-white/[0.08] hover:bg-white/20 text-white font-medium text-xs font-mono uppercase tracking-wider flex items-center justify-center gap-1.5 border border-white/10 cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>{copied ? 'COPIED ✓' : 'COPY BRIEF'}</span>
                </button>

                {emailResponse?.mailtoUrl && (
                  <a
                    href={emailResponse.mailtoUrl}
                    className="px-4 py-2.5 rounded-xl bg-white/[0.04] hover:bg-white/15 text-neutral-300 hover:text-white font-medium text-xs font-mono uppercase tracking-wider flex items-center justify-center gap-1.5 border border-white/10"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>EMAIL DIRECTLY</span>
                  </a>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
};
