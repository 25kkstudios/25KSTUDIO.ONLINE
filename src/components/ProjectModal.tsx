import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowUpRight,
  CheckCircle2,
  AlertTriangle,
  Mail,
  Copy,
  Loader2,
  RotateCcw,
} from 'lucide-react';
import { sendEmailInquiry, copyToClipboard, EmailResponse } from '../lib/emailService';

interface ProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialService?: string;
}

type CurrencyCode = 'USD' | 'EUR' | 'BTN';

interface CurrencyConfig {
  code: CurrencyCode;
  symbol: string;
  name: string;
  placeholder: string;
  presets: string[];
}

const CURRENCIES: Record<CurrencyCode, CurrencyConfig> = {
  USD: {
    code: 'USD',
    symbol: '$',
    name: 'US Dollar',
    placeholder: 'e.g. 50,000 or 25,000 - 75,000',
    presets: ['15,000', '35,000', '75,000', '150,000+'],
  },
  EUR: {
    code: 'EUR',
    symbol: '€',
    name: 'Euro',
    placeholder: 'e.g. 45,000 or 20,000 - 70,000',
    presets: ['15,000', '35,000', '70,000', '140,000+'],
  },
  BTN: {
    code: 'BTN',
    symbol: 'Nu.',
    name: 'Bhutanese Ngultrum',
    placeholder: 'e.g. 500,000 or 1,000,000 - 3,000,000',
    presets: ['500,000', '1,500,000', '3,500,000', '7,000,000+'],
  },
};

export const ProjectModal: React.FC<ProjectModalProps> = ({
  isOpen,
  onClose,
  initialService,
}) => {
  const [selectedServices, setSelectedServices] = useState<string[]>(
    initialService ? [initialService] : ['Marketing', 'Website Design']
  );
  const [currency, setCurrency] = useState<CurrencyCode>('USD');
  const [customBudget, setCustomBudget] = useState<string>('35,000');
  const [timeline, setTimeline] = useState<string>('4–8 Weeks');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    details: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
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

  const currentCurrency = CURRENCIES[currency];

  const toggleService = (title: string) => {
    if (selectedServices.includes(title)) {
      if (selectedServices.length > 1) {
        setSelectedServices(selectedServices.filter((s) => s !== title));
      }
    } else {
      setSelectedServices([...selectedServices, title]);
    }
  };

  const getFullBudgetDisplay = () => {
    if (!customBudget.trim()) return `Not specified (${currentCurrency.code})`;
    return `${currentCurrency.symbol} ${customBudget.trim()} ${currentCurrency.code}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.email || isSubmitting) return;

    setIsSubmitting(true);

    const response = await sendEmailInquiry({
      type: 'project_intake',
      name: formData.name,
      email: formData.email,
      company: formData.company,
      services: selectedServices,
      currency: `${currentCurrency.name} (${currentCurrency.code})`,
      budget: getFullBudgetDisplay(),
      timeline,
      details: formData.details,
    });

    setEmailResponse(response);
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  const handleCopyBrief = async () => {
    if (!emailResponse) return;
    const success = await copyToClipboard(
      `TO: ${emailResponse.recipient}\nSUBJECT: ${emailResponse.subject}\n\n${emailResponse.formattedBody}`
    );
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setFormData({
      name: '',
      email: '',
      company: '',
      details: '',
    });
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
          opacity: [0.15, 0.3, 0.15],
          scale: [0.95, 1.05, 0.95],
        }}
        exit={{ opacity: 0, scale: 0.8 }}
        transition={{
          opacity: { duration: 5, repeat: Infinity, ease: 'easeInOut' },
          scale: { duration: 6, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="pointer-events-none fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] sm:w-[900px] h-[550px] sm:h-[750px] bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.12),transparent_65%)] blur-3xl -z-10"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 32, filter: 'blur(12px)' }}
        animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
        exit={{ opacity: 0, scale: 0.96, y: 20, filter: 'blur(10px)' }}
        transition={{ duration: 0.44, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-3xl bg-[#0b0b0b]/95 border border-white/20 rounded-3xl p-5 sm:p-10 shadow-[0_25px_80px_rgba(0,0,0,0.95)] my-6 overflow-hidden text-white backdrop-blur-2xl"
      >
        {/* Subtle living border glow */}
        <div className="pointer-events-none absolute -inset-px rounded-3xl bg-gradient-to-b from-white/15 via-white/5 to-transparent -z-10 opacity-70" />

        {/* Top Sticky Navigation Bar with prominent Exit / Go Back Buttons */}
        <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.08] hover:bg-white/20 text-neutral-300 hover:text-white transition-all text-xs font-mono tracking-wider uppercase cursor-pointer"
          >
            <span>← GO BACK</span>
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

        <AnimatePresence mode="wait">
          {!isSubmitted ? (
            <motion.form
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onSubmit={handleSubmit}
              className="space-y-6"
            >
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.05] border border-white/10 text-[10px] font-mono text-neutral-300 uppercase tracking-widest mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                PROJECT INTAKE
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                Start a project.
              </h2>
              <p className="mt-1 text-sm text-neutral-400 font-light">
                Tell us about your brand, goals, and scope. All briefs are sent directly to Wangchuk.
              </p>
            </div>

            {/* Service Selection */}
            <div>
              <label className="block text-[11px] font-mono text-neutral-400 mb-2">
                SELECT DISCIPLINES (MINIMUM 1)
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {[
                  { id: 'Marketing', desc: 'Performance marketing & growth' },
                  { id: 'Website Design', desc: 'Interactive brand experiences' },
                  { id: 'Digital Products', desc: 'Operating systems & tooling' },
                  { id: 'Custom Architecture', desc: 'Bespoke software solutions' },
                ].map((s) => {
                  const isChecked = selectedServices.includes(s.id);
                  return (
                    <button
                      type="button"
                      key={s.id}
                      onClick={() => toggleService(s.id)}
                      className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between ${
                        isChecked
                          ? 'bg-white text-black border-white font-medium shadow-md'
                          : 'bg-white/[0.02] border-white/10 text-neutral-300 hover:border-white/30 hover:bg-white/[0.04]'
                      }`}
                    >
                      <div>
                        <div className="text-xs font-semibold uppercase tracking-wider">{s.id}</div>
                        <div className={`text-[11px] ${isChecked ? 'text-neutral-700' : 'text-neutral-500'}`}>
                          {s.desc}
                        </div>
                      </div>
                      <div className={`w-4 h-4 rounded-full border flex items-center justify-center text-[10px] ${
                        isChecked ? 'bg-black text-white border-black' : 'border-neutral-600'
                      }`}>
                        {isChecked ? '✓' : ''}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Currency & Budget Allocation */}
            <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <label className="text-[11px] font-mono text-neutral-400">
                  CURRENCY & BUDGET ALLOCATION
                </label>
                <div className="flex items-center gap-1.5 bg-black/60 p-1 rounded-lg border border-white/10 self-start sm:self-auto">
                  {(['USD', 'EUR', 'BTN'] as CurrencyCode[]).map((curr) => (
                    <button
                      type="button"
                      key={curr}
                      onClick={() => setCurrency(curr)}
                      className={`px-2.5 py-1 rounded text-[10px] font-mono tracking-wider uppercase transition-colors cursor-pointer ${
                        currency === curr
                          ? 'bg-white text-black font-bold'
                          : 'text-neutral-400 hover:text-white'
                      }`}
                    >
                      {curr}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 font-mono text-neutral-400 text-sm font-semibold">
                    {currentCurrency.symbol}
                  </span>
                  <input
                    type="text"
                    value={customBudget}
                    onChange={(e) => setCustomBudget(e.target.value)}
                    placeholder={currentCurrency.placeholder}
                    className="w-full pl-10 pr-4 py-2.5 bg-white/[0.03] border border-white/15 rounded-xl text-white placeholder-neutral-600 text-sm focus:outline-none focus:border-white transition-colors font-mono"
                  />
                </div>

                {/* Presets */}
                <div className="flex flex-wrap items-center gap-1.5 mt-2">
                  <span className="text-[10px] font-mono text-neutral-500 mr-1">PRESETS:</span>
                  {currentCurrency.presets.map((preset) => (
                    <button
                      type="button"
                      key={preset}
                      onClick={() => setCustomBudget(preset)}
                      className="px-2 py-0.5 rounded bg-white/[0.05] hover:bg-white/15 text-neutral-300 hover:text-white text-[10px] font-mono border border-white/10 transition-colors cursor-pointer"
                    >
                      {currentCurrency.symbol}{preset}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Timeline */}
            <div>
              <label className="block text-[11px] font-mono text-neutral-400 mb-2">
                TARGET TIMELINE
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {['2–4 Weeks', '4–8 Weeks', '8–12 Weeks', 'Flexible'].map((t) => (
                  <button
                    type="button"
                    key={t}
                    onClick={() => setTimeline(t)}
                    className={`py-2 px-3 rounded-xl text-xs font-mono tracking-wider uppercase transition-colors cursor-pointer border text-center ${
                      timeline === t
                        ? 'bg-white text-black border-white font-bold'
                        : 'bg-white/[0.02] border-white/10 text-neutral-400 hover:text-white hover:border-white/30'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Contact Details */}
            <div className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-mono text-neutral-400 mb-1">
                    YOUR NAME
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Jane Doe"
                    className="w-full px-4 py-2.5 bg-white/[0.03] border border-white/15 rounded-xl text-white placeholder-neutral-600 text-sm focus:outline-none focus:border-white transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono text-neutral-400 mb-1">
                    WORK EMAIL *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="jane@company.com"
                    className="w-full px-4 py-2.5 bg-white/[0.03] border border-white/15 rounded-xl text-white placeholder-neutral-600 text-sm focus:outline-none focus:border-white transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-mono text-neutral-400 mb-1">
                  COMPANY / ENTITY (OPTIONAL)
                </label>
                <input
                  type="text"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  placeholder="Acme Systems"
                  className="w-full px-4 py-2.5 bg-white/[0.03] border border-white/15 rounded-xl text-white placeholder-neutral-600 text-sm focus:outline-none focus:border-white transition-colors"
                />
              </div>

              <div>
                <label className="block text-[11px] font-mono text-neutral-400 mb-1">
                  PROJECT OBJECTIVES & CONTEXT
                </label>
                <textarea
                  rows={3}
                  value={formData.details}
                  onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                  placeholder="Outline your core goals, timeline requirements, or scope..."
                  className="w-full px-4 py-3 bg-white/[0.03] border border-white/15 rounded-xl text-white placeholder-neutral-600 text-sm focus:outline-none focus:border-white transition-colors resize-none"
                />
              </div>
            </div>

            {/* Submit Bar */}
            <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs font-mono text-neutral-400">
                <Mail className="w-4 h-4 text-neutral-400 shrink-0" />
                <span>DESTINATION: <strong className="text-white">wangchuk@25kstudio.online</strong></span>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full sm:w-auto px-6 py-3.5 bg-white/[0.06] hover:bg-white/15 text-neutral-300 hover:text-white font-mono font-semibold text-xs tracking-wider uppercase rounded-full transition-colors cursor-pointer border border-white/10"
                >
                  ← CANCEL
                </button>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto px-8 py-3.5 bg-white text-black font-bold text-xs tracking-wider uppercase rounded-full flex items-center justify-center gap-2 hover:bg-neutral-200 active:scale-95 transition-all cursor-pointer shadow-[0_0_30px_rgba(255,255,255,0.2)] disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>SENDING...</span>
                    </>
                  ) : (
                    <>
                      <span>SEND MESSAGE →</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.form>
        ) : emailResponse?.success ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="py-6 sm:py-10 flex flex-col items-center text-center space-y-6"
          >
            <div className="w-16 h-16 rounded-full bg-emerald-500 text-black flex items-center justify-center shadow-[0_0_40px_rgba(16,185,129,0.4)]">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div>
              <div className="flex flex-wrap items-center justify-center gap-2 mb-2">
                <h3 className="font-display text-3xl sm:text-4xl font-bold text-white">
                  MESSAGE SENT
                </h3>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-mono text-xs font-bold">
                  ✓ DELIVERED
                </span>
                {emailResponse?.dispatchId && (
                  <span className="px-2 py-0.5 rounded bg-white/10 text-neutral-300 font-mono text-xs">
                    {emailResponse.dispatchId}
                  </span>
                )}
              </div>
              <p className="text-neutral-300 max-w-md text-sm leading-relaxed">
                Thank you, <strong className="text-white">{formData.name || 'Partner'}</strong>. Your brief has been sent directly to <strong className="text-white font-mono">wangchuk@25kstudio.online</strong>.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white/[0.04] border border-white/15 text-xs font-mono text-left max-w-md w-full space-y-2 text-neutral-300">
              <div className="flex justify-between border-b border-white/10 pb-1.5">
                <span className="text-neutral-500">RECIPIENT:</span>
                <span className="text-white font-semibold">wangchuk@25kstudio.online</span>
              </div>
              <div className="flex justify-between border-b border-white/10 pb-1.5">
                <span className="text-neutral-500">DISCIPLINES:</span>
                <span className="text-white text-right">{selectedServices.join(', ')}</span>
              </div>
              <div className="flex justify-between border-b border-white/10 pb-1.5">
                <span className="text-neutral-500">BUDGET:</span>
                <span className="text-emerald-400 font-bold">{getFullBudgetDisplay()}</span>
              </div>
              <div className="flex justify-between pt-0.5">
                <span className="text-neutral-500">STATUS:</span>
                <span className="text-emerald-400 font-semibold">DELIVERED TO INBOX</span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap items-center justify-center gap-2.5 w-full max-w-lg pt-2">
              <button
                type="button"
                onClick={handleCopyBrief}
                className="py-3 px-4 rounded-xl bg-white/[0.08] hover:bg-white/20 text-white font-medium text-xs font-mono uppercase tracking-wider flex items-center justify-center gap-2 transition-colors border border-white/10 cursor-pointer"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>{copied ? 'COPIED ✓' : 'COPY BRIEF'}</span>
              </button>

              {emailResponse?.gmailUrl && (
                <a
                  href={emailResponse.gmailUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="py-3 px-4 rounded-xl bg-white/[0.04] hover:bg-white/15 text-neutral-300 hover:text-white font-medium text-xs font-mono uppercase tracking-wider flex items-center justify-center gap-2 transition-colors border border-white/10"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>OPEN IN GMAIL</span>
                </a>
              )}

              <button
                onClick={handleReset}
                className="py-3 px-6 bg-white text-black font-bold font-mono text-xs tracking-wider uppercase rounded-xl transition-colors cursor-pointer hover:bg-neutral-200"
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
            className="py-6 sm:py-10 flex flex-col items-center text-center space-y-6"
          >
            <div className="w-16 h-16 rounded-full bg-red-500/20 border border-red-500/40 text-red-400 flex items-center justify-center">
              <AlertTriangle className="w-8 h-8" />
            </div>

            <div>
              <h3 className="font-display text-3xl sm:text-4xl font-bold text-white mb-2">
                MESSAGE COULD NOT BE SENT
              </h3>
              <p className="text-neutral-300 max-w-md text-sm leading-relaxed">
                We could not deliver your message automatically over the current network. You can copy your message or open your email client directly below.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 w-full max-w-md pt-2">
              <button
                type="button"
                onClick={() => setIsSubmitted(false)}
                className="py-3 px-5 rounded-xl bg-white text-black font-bold text-xs font-mono uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-neutral-200 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>TRY AGAIN</span>
              </button>

              <button
                type="button"
                onClick={handleCopyBrief}
                className="py-3 px-5 rounded-xl bg-white/[0.08] hover:bg-white/20 text-white font-medium text-xs font-mono uppercase tracking-wider flex items-center justify-center gap-2 transition-colors border border-white/10 cursor-pointer"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>{copied ? 'COPIED ✓' : 'COPY BRIEF'}</span>
              </button>

              {emailResponse?.mailtoUrl && (
                <a
                  href={emailResponse.mailtoUrl}
                  className="py-3 px-5 rounded-xl bg-white/[0.04] hover:bg-white/15 text-neutral-300 hover:text-white font-medium text-xs font-mono uppercase tracking-wider flex items-center justify-center gap-2 transition-colors border border-white/10"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>EMAIL WANGCHUK DIRECTLY</span>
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
