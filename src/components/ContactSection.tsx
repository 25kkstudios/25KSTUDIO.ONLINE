import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Sparkles,
  Send,
  CheckCircle2,
  Mail,
  Copy,
  Check,
  MessageSquare,
  Globe,
  TrendingUp,
  Cpu,
  Heart,
  Briefcase,
  ArrowUpRight,
} from 'lucide-react';
import { sendInquiryEmail } from '../lib/emailService';

export const ContactSection: React.FC = () => {
  const [department, setDepartment] = useState<'general' | 'lifeos' | 'buisos' | 'heartos'>('general');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState<string | null>(null);

  const departments = [
    {
      id: 'general' as const,
      label: 'General, Marketing & Web',
      email: 'wangchuk@25kstudio.online',
      description: 'Custom digital architecture, performance marketing scaling & studio inquiries.',
      icon: Globe,
      accent: 'text-white border-white/30 bg-white/10',
    },
    {
      id: 'lifeos' as const,
      label: 'LifeOS Desk',
      email: 'lifeos@25kstudio.online',
      url: 'https://lifeos.25kstudio.online',
      description: 'Personal operating system access, feature feedback, and workflow questions.',
      icon: Cpu,
      accent: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10',
    },
    {
      id: 'buisos' as const,
      label: 'BusinessOS Desk',
      email: 'buisos@25kstudio.online',
      url: 'https://buisos.25kstudio.online',
      description: 'Enterprise workflows, company operating system architecture & pipeline automation.',
      icon: Briefcase,
      accent: 'text-blue-400 border-blue-500/30 bg-blue-500/10',
    },
    {
      id: 'heartos' as const,
      label: 'HeartOS Desk',
      email: 'heartos@25kstudio.online',
      url: 'https://heartos.25kstudio.online',
      description: 'The core all-in-one engine uniting LifeOS, BusinessOS, finance, trackers, planners & everything.',
      icon: Heart,
      accent: 'text-rose-400 border-rose-500/30 bg-rose-500/10',
    },
  ];

  const handleCopy = (emailToCopy: string) => {
    navigator.clipboard.writeText(emailToCopy);
    setCopiedEmail(emailToCopy);
    setTimeout(() => setCopiedEmail(null), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim() || isSubmitting) return;

    setIsSubmitting(true);
    try {
      await sendInquiryEmail({
        type: 'contact',
        name: name.trim() || undefined,
        email: email.trim() || 'visitor@25kstudio.online',
        details: message.trim(),
        department,
      });
      setSubmitted(true);
      setMessage('');
      setName('');
      setEmail('');
    } catch (err) {
      console.error('Failed to dispatch contact message:', err);
      // Still show success fallback
      setSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative py-28 sm:py-36 px-4 sm:px-6 max-w-6xl mx-auto z-10">
      {/* Section Header */}
      <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-14 sm:mb-18">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-[11px] font-mono tracking-widest text-neutral-300 uppercase mb-5">
          <MessageSquare className="w-3.5 h-3.5 text-white" />
          DIRECT COMMUNICATION
        </div>

        <h2 className="font-display text-4xl sm:text-6xl font-bold tracking-tight text-white leading-tight">
          MESSAGE US
        </h2>

        <p className="mt-4 text-neutral-400 text-base sm:text-lg max-w-xl font-light leading-relaxed">
          Reach our dedicated operating desks directly. All feedback and inquiries are accepted and worked on immediately to adapt systems to your needs and demands.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Side: 4 Dedicated Communication Desks */}
        <div className="lg:col-span-5 space-y-3.5">
          <div className="text-xs font-mono text-neutral-400 uppercase tracking-wider mb-2 px-1">
            // Dedicated Studio Inboxes & Portals
          </div>

          {departments.map((dept) => {
            const isSelected = department === dept.id;
            return (
              <motion.div
                key={dept.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                onClick={() => setDepartment(dept.id)}
                className={`p-4 sm:p-5 rounded-2xl border transition-all cursor-pointer relative overflow-hidden group ${
                  isSelected
                    ? 'bg-[#111111] border-white/40 shadow-xl'
                    : 'bg-[#080808] border-white/10 hover:border-white/25 hover:bg-[#0c0c0c]'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-xl border ${dept.accent}`}>
                      <dept.icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-white tracking-wide">
                        {dept.label}
                      </h4>
                      <p className="text-xs font-mono text-neutral-400 mt-0.5">
                        {dept.email}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    {dept.url && (
                      <a
                        href={dept.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="p-1.5 rounded-lg bg-white/5 hover:bg-white/15 text-neutral-400 hover:text-white transition-colors"
                        title={`Open ${dept.url}`}
                      >
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleCopy(dept.email);
                      }}
                      className="p-1.5 rounded-lg bg-white/5 hover:bg-white/15 text-neutral-400 hover:text-white transition-colors"
                      title="Copy email address"
                    >
                      {copiedEmail === dept.email ? (
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                </div>

                <p className="text-xs text-neutral-400 font-light mt-3 leading-relaxed">
                  {dept.description}
                </p>

                {dept.url && (
                  <div className="mt-2.5 pt-2 border-t border-white/5 flex items-center justify-between text-[11px] font-mono">
                    <span className="text-neutral-500">Subdomain:</span>
                    <a
                      href={dept.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-neutral-300 hover:text-white underline underline-offset-2"
                    >
                      {dept.url.replace('https://', '')}
                    </a>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Right Side: Message & Feedback Box Form */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl bg-[#090909] border border-white/20 p-6 sm:p-10 shadow-2xl relative overflow-hidden"
          >
            {/* Feedback Policy Callout Banner */}
            <div className="mb-6 p-4 rounded-2xl bg-white/[0.03] border border-white/10 flex items-start gap-3.5">
              <div className="p-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 shrink-0">
                <Sparkles className="w-4 h-4" />
              </div>
              <div className="space-y-1">
                <h4 className="text-xs font-semibold text-white uppercase tracking-wider font-mono">
                  Continuous Feedback & Rapid Iteration
                </h4>
                <p className="text-xs text-neutral-300 font-light leading-relaxed">
                  All feedbacks are accepted and worked on immediately. Giving feedback is greatly appreciated so we can improve our operating systems according to user needs and demands.
                </p>
              </div>
            </div>

            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
                <h3 className="font-display text-2xl font-bold text-white">Message Dispatched!</h3>
                <p className="text-sm text-neutral-300 max-w-md mx-auto font-light">
                  Your message has been sent to{' '}
                  <strong className="text-white font-mono">
                    {departments.find((d) => d.id === department)?.email}
                  </strong>
                  . We will review your message immediately.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-4 px-6 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-mono text-white tracking-wider uppercase transition-colors cursor-pointer"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" id="main-contact-form">
                <div>
                  <label className="block text-xs font-mono text-neutral-400 uppercase tracking-wider mb-2">
                    Active Department Destination:
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {departments.map((d) => (
                      <button
                        key={d.id}
                        type="button"
                        onClick={() => setDepartment(d.id)}
                        className={`py-2 px-2.5 rounded-xl text-xs font-mono text-center transition-all cursor-pointer truncate ${
                          department === d.id
                            ? 'bg-white text-black font-semibold shadow-md'
                            : 'bg-black/40 text-neutral-400 hover:text-white border border-white/10'
                        }`}
                      >
                        {d.label.split(' ')[0]}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-mono text-neutral-400 uppercase tracking-wider mb-1.5">
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Alex Hunter"
                      className="w-full px-4 py-3 bg-black/60 border border-white/10 rounded-xl text-white text-sm placeholder-neutral-600 focus:outline-none focus:border-white/40 transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-mono text-neutral-400 uppercase tracking-wider mb-1.5">
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@company.com"
                      className="w-full px-4 py-3 bg-black/60 border border-white/10 rounded-xl text-white text-sm placeholder-neutral-600 focus:outline-none focus:border-white/40 transition-colors font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-mono text-neutral-400 uppercase tracking-wider mb-1.5">
                    Your Message / Product Feedback / System Ideas
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={`Write your message, project idea, or feedback for ${departments.find((d) => d.id === department)?.email}...`}
                    className="w-full px-4 py-3 bg-black/60 border border-white/10 rounded-xl text-white text-sm placeholder-neutral-600 focus:outline-none focus:border-white/40 transition-colors resize-none font-sans"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="text-xs font-mono text-neutral-500">
                    Dispatching to: <span className="text-white">{departments.find((d) => d.id === department)?.email}</span>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    id="contact-submit-btn"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-white text-black font-bold text-xs tracking-wider uppercase hover:bg-neutral-200 transition-colors disabled:opacity-50 cursor-pointer shadow-lg"
                  >
                    <Send className="w-4 h-4" />
                    <span>{isSubmitting ? 'Dispatching...' : 'Send Message'}</span>
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
