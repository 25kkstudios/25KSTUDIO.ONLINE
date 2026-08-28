import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sparkles,
  X,
  Send,
  Minimize2,
  Maximize2,
  Trash2,
  ArrowUpRight,
  Bot,
  User,
  Check,
  Copy,
  ChevronDown,
  Layers,
  Zap,
  Terminal,
} from 'lucide-react';
import { OSProductName } from './OSRedirectFeedbackModal';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  action?: 'project' | 'lifeos' | 'heartos' | 'businessos' | 'email';
}

interface AIChatWidgetProps {
  isOpen: boolean;
  onToggle: () => void;
  onOpenProjectModal: (service?: string) => void;
  onOpenOSModal?: (product: OSProductName) => void;
  onOpenLifeOSModal?: () => void;
  onOpenWaitlistModal?: (product: string) => void;
}

const SUGGESTED_PROMPTS = [
  'What is LifeOS and how do I get it?',
  'What is 25KSTUDIOS’ approach to marketing?',
  'How do you build custom websites?',
  'What are HeartOS and BusinessOS?',
  'How do I start a project with 25K?',
];

export const AIChatWidget: React.FC<AIChatWidgetProps> = ({
  isOpen,
  onToggle,
  onOpenProjectModal,
  onOpenOSModal,
  onOpenLifeOSModal,
  onOpenWaitlistModal,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-welcome',
      role: 'assistant',
      content:
        "Welcome to **25KSTUDIOS**. I am the 25K Autonomous Studio Assistant, powered by Gemini intelligence. \n\nI can answer questions about our **Marketing & Website Design** services, our flagship **LifeOS** system, upcoming products (**HeartOS & BusinessOS**), or help you scope a new project.",
      timestamp: 'NOW',
    },
  ]);

  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isExpanded, setIsExpanded] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
        scrollToBottom();
      }, 100);
    }
  }, [isOpen]);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const detectAction = (text: string): ChatMessage['action'] | undefined => {
    const lower = text.toLowerCase();
    if (lower.includes('lifeos') || lower.includes('life os') || lower.includes('download')) {
      return 'lifeos';
    }
    if (lower.includes('heartos') || lower.includes('heart os')) {
      return 'heartos';
    }
    if (lower.includes('businessos') || lower.includes('business os') || lower.includes('buisos')) {
      return 'businessos';
    }
    if (lower.includes('start a project') || lower.includes('project brief') || lower.includes('intake') || lower.includes('hire') || lower.includes('quote') || lower.includes('proposal')) {
      return 'project';
    }
    if (lower.includes('wangchuk@25kstudio.online') || lower.includes('email wangchuk')) {
      return 'email';
    }
    return undefined;
  };

  const handleSendMessage = async (customText?: string) => {
    const query = (customText || input).trim();
    if (!query || isLoading) return;

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput('');
    setIsLoading(true);

    const controller = new AbortController();
    const fetchTimeoutId = setTimeout(() => controller.abort(), 2500);

    try {
      // Send conversation context to server API
      const historyPayload = newMessages.map((m) => ({
        role: m.role,
        content: m.content,
      }));

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages: historyPayload,
          prompt: query,
        }),
        signal: controller.signal,
      });

      clearTimeout(fetchTimeoutId);

      if (res.ok) {
        const data = await res.json();
        const replyText = data.reply || 'I am online and ready to assist with any 25KSTUDIOS questions.';
        const action = detectAction(replyText);

        setMessages((prev) => [
          ...prev,
          {
            id: `asst-${Date.now()}`,
            role: 'assistant',
            content: replyText,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            action,
          },
        ]);
      } else {
        throw new Error('Chat API returned non-200');
      }
    } catch (err) {
      clearTimeout(fetchTimeoutId);
      console.warn('[Chat fallback response triggered]:', err);
      // High-grade zero-cost fallback response (works 100% free with zero credits forever)
      let fallbackText = "Welcome to **25KSTUDIOS**. We engineer digital systems, performance marketing, and bespoke websites that liberate founders from friction.\n\nHow can I assist your project, system architecture, or growth goals today?";
      
      const lowerQ = query.toLowerCase().trim();
      if (!lowerQ || lowerQ === 'hi' || lowerQ === 'hello' || lowerQ === 'hey') {
        fallbackText = "Hello! I am the **25KSTUDIOS Autonomous Intelligence**.\n\nI can assist you with:\n- **LifeOS** — Access our flagship operating system (Available Now)\n- **The Orbrain** — 3D neural systems architecture\n- **Digital Architecture** — Bespoke 60fps websites and web applications\n- **Performance Marketing** — Multi-channel acquisition and conversion funnels\n- **Project Scoping** — Starting a project brief with 24-hour review\n\nWhat would you like to explore?";
      } else if (lowerQ.includes('orbrain') || lowerQ.includes('brain') || lowerQ.includes('centerpiece') || lowerQ.includes('3d') || lowerQ.includes('neural')) {
        fallbackText = "**The Orbrain** is 25KSTUDIOS' interactive 3D neural centerpiece.\n\n- **Architectural Mapping**: Models our entire systems ecosystem across anatomical cerebral lobes.\n- **Frontal Pole**: Houses **LifeOS** ([lifeos.25kstudio.online](https://lifeos.25kstudio.online)).\n- **Deep Core / Limbic**: Anchors **HeartOS** ([heartos.25kstudio.online](https://heartos.25kstudio.online)) — the heart and core of all OS products, containing LifeOS, BusinessOS, trackers, planners, finance, and everything in one.\n- **Parietal Cortex**: Anchors **BusinessOS** ([buisos.25kstudio.online](https://buisos.25kstudio.online)).\n- **Controls**: Click and drag to orbit in 3D, inspect active lobes, or filter by cortical sectors directly on the homepage.";
      } else if (lowerQ.includes('lifeos') || lowerQ.includes('life os') || lowerQ.includes('download') || lowerQ.includes('habit') || lowerQ.includes('horizon')) {
        fallbackText = "**LifeOS** is 25KSTUDIOS' flagship operating system for focus, horizons, rituals, and habit mastery.\n\n*Status: **AVAILABLE NOW***\n\n- **Direct Link**: [lifeos.25kstudio.online](https://lifeos.25kstudio.online)\n- **Core Modules**: Horizon Planning, Ritual Cadence, Habit Engines, Focus Sprints, and Review Retrospectives.\n- **Desk & Inquiries**: `lifeos@25kstudio.online`";
      } else if (lowerQ.includes('heartos') || lowerQ.includes('heart os') || lowerQ.includes('core') || lowerQ.includes('all in one')) {
        fallbackText = "**HeartOS** is the **heart and central core of all OS products**.\n\nIt contains all products and systems in one unified master engine:\n- **LifeOS Integration**: Focus, horizon planning, habit engines & rituals\n- **BusinessOS Integration**: Workflows, pipelines & company operations\n- **Comprehensive Trackers & Planners**: Daily, weekly, monthly and quarterly execution\n- **Finance Intelligence**: Budgeting, cash-flow tracking & asset management\n- **Direct Link**: [heartos.25kstudio.online](https://heartos.25kstudio.online)\n- **Dedicated Desk & Feedback**: `heartos@25kstudio.online`\n\n*All feedback is accepted and worked on immediately to improve HeartOS according to user demands.*";
      } else if (lowerQ.includes('businessos') || lowerQ.includes('business os') || lowerQ.includes('team') || lowerQ.includes('pipeline')) {
        fallbackText = "**BusinessOS** is our scalable operating system designed to automate team workflows, client pipelines, and founder operations.\n\n- **Direct Link**: [buisos.25kstudio.online](https://buisos.25kstudio.online)\n- **Desk & Feedback**: `buisos@25kstudio.online`";
      } else if (lowerQ.includes('marketing') || lowerQ.includes('growth') || lowerQ.includes('ad') || lowerQ.includes('traffic') || lowerQ.includes('meta') || lowerQ.includes('google')) {
        fallbackText = "Our **Marketing Division** engineers performance-driven growth engines:\n\n- **Targeted Acquisition**: Multi-channel paid campaigns across Meta, Google Search/YouTube, and Programmatic networks.\n- **Frictionless Funnels**: Conversion Rate Optimization (CRO) designed to maximize return on ad spend (ROAS).\n- **Server-Side Attribution**: Precision tracking that eliminates signal loss and powers algorithmic scaling.\n\nReady to scale? You can submit a project brief or email Wangchuk at `wangchuk@25kstudio.online`.";
      } else if (lowerQ.includes('website') || lowerQ.includes('web') || lowerQ.includes('design') || lowerQ.includes('build') || lowerQ.includes('dev') || lowerQ.includes('frontend')) {
        fallbackText = "25KSTUDIOS crafts **bespoke digital architecture & websites** with:\n\n- **Performance**: Sub-second load times, 60fps vector interactivity, and clean responsive layouts.\n- **Conversion-Led UX**: Dark, minimalist, high-end aesthetics that build immediate authority.\n- **Modern Stack**: React, TypeScript, Tailwind CSS, Vite, and Cloud-native infrastructure.\n\nWe build websites that turn casual attention into high-ticket clients and lasting brand equity.";
      } else if (lowerQ.includes('price') || lowerQ.includes('cost') || lowerQ.includes('fee') || lowerQ.includes('rate') || lowerQ.includes('package') || lowerQ.includes('budget')) {
        fallbackText = "**Pricing & Engagements at 25KSTUDIOS**:\n\n- **Custom Client Engagements**: Every client engagement (Websites, Marketing, Digital Systems) is scoped based on deliverables, timeline, and growth goals.\n- **LifeOS**: Available directly for immediate application download.\n- **Project Estimate**: Submit a Project Brief via the **'Start Project'** button to receive a bespoke proposal and timeline within 24 hours.";
      } else if (lowerQ.includes('timeline') || lowerQ.includes('how long') || lowerQ.includes('turnaround') || lowerQ.includes('time')) {
        fallbackText = "**Standard Delivery Timelines**:\n\n- **Sprint Websites**: Typically 1–3 weeks for design, build, and deployment.\n- **Marketing Infrastructure**: 5–10 business days for setup, tracking integration, and campaign launch.\n- **Custom Systems**: Scoped according to architectural complexity.\n\nSubmit your brief through our intake form to get a confirmed timeline.";
      } else if (lowerQ.includes('contact') || lowerQ.includes('email') || lowerQ.includes('hire') || lowerQ.includes('wangchuk') || lowerQ.includes('founder') || lowerQ.includes('talk') || lowerQ.includes('call')) {
        fallbackText = "**Get in Touch with 25KSTUDIOS**:\n\n- **Founder & Lead**: Wangchuk\n- **Direct Email**: `wangchuk@25kstudio.online`\n- **LifeOS Desk**: `life.os@25kstudio.online`\n- **Project Intake**: Click **'Start Project'** to submit your brief with guaranteed 24-hour review.";
      } else if (lowerQ.includes('store') || lowerQ.includes('digital product') || lowerQ.includes('digipro') || lowerQ.includes('template')) {
        fallbackText = "**25KSTUDIOS Digital Product Store**:\n\nOur official store for curated digital systems, templates, and execution toolkits is live:\n\n- **Store URL**: [digipro.25kstudio.online](https://digipro.25kstudio.online)\n- **Direct Access**: Click **'Visit Store'** on the homepage under Digital Products.";
      } else if (lowerQ.includes('free') || lowerQ.includes('credit') || lowerQ.includes('pay') || lowerQ.includes('trial')) {
        fallbackText = "I am 25KSTUDIOS' studio intelligence assistant, always available to help you explore LifeOS, project scoping, and our digital systems.";
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `asst-${Date.now()}`,
          role: 'assistant',
          content: fallbackText,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          action: detectAction(fallbackText),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopyMessage = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {}
  };

  const handleClearChat = () => {
    setMessages([
      {
        id: `msg-${Date.now()}`,
        role: 'assistant',
        content: "Conversation cleared. How can I assist you with **25KSTUDIOS** systems, services, or products today?",
        timestamp: 'NOW',
      },
    ]);
  };

  // Helper for rendering bold text and bullet points cleanly
  const renderFormattedContent = (content: string) => {
    const lines = content.split('\n');
    return (
      <div className="space-y-2 leading-relaxed">
        {lines.map((line, idx) => {
          if (!line.trim()) {
            return <div key={idx} className="h-1" />;
          }

          // Check if line is a bullet point
          const isBullet = line.trim().startsWith('- ') || line.trim().startsWith('* ') || line.trim().startsWith('• ');
          const lineText = isBullet ? line.trim().replace(/^[-*•]\s+/, '') : line;

          // Format bold **text** and code `text`
          const parts = lineText.split(/(\*\*.*?\*\*|`.*?`)/g);

          const formattedLine = parts.map((part, pIdx) => {
            if (part.startsWith('**') && part.endsWith('**')) {
              return (
                <strong key={pIdx} className="font-semibold text-white">
                  {part.slice(2, -2)}
                </strong>
              );
            }
            if (part.startsWith('`') && part.endsWith('`')) {
              return (
                <code key={pIdx} className="px-1.5 py-0.5 rounded bg-white/10 text-emerald-300 font-mono text-[11px]">
                  {part.slice(1, -1)}
                </code>
              );
            }
            return part;
          });

          if (isBullet) {
            return (
              <div key={idx} className="flex items-start gap-2 pl-1">
                <span className="w-1.5 h-1.5 rounded-full bg-white/60 mt-2 shrink-0" />
                <p className="text-neutral-200">{formattedLine}</p>
              </div>
            );
          }

          return (
            <p key={idx} className="text-neutral-200">
              {formattedLine}
            </p>
          );
        })}
      </div>
    );
  };

  return (
    <>
      {/* Floating Chat Launcher Button (When widget is closed) */}
      <AnimatePresence>
        {!isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-5 right-5 z-40"
          >
            <button
              id="ai-chat-launcher-btn"
              onClick={onToggle}
              className="group relative flex items-center gap-2.5 px-4 py-3 bg-[#0a0a0a]/90 hover:bg-[#141414] backdrop-blur-xl border border-white/15 hover:border-white/30 text-white rounded-full shadow-[0_8px_32px_rgba(0,0,0,0.7)] transition-all duration-300 active:scale-95 cursor-pointer"
            >
              {/* Pulsing indicator */}
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>

              <Sparkles className="w-4 h-4 text-emerald-400 group-hover:rotate-12 transition-transform duration-300" />
              <span className="text-xs font-mono font-bold tracking-wider uppercase">25K AI</span>

              <span className="hidden sm:inline-block text-[10px] font-mono text-neutral-400 uppercase tracking-widest pl-1 border-l border-white/10">
                SYSTEMS ADVISOR
              </span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating AI Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className={`fixed z-50 flex flex-col bg-[#080808]/95 backdrop-blur-2xl border border-white/15 shadow-[0_16px_60px_rgba(0,0,0,0.9)] overflow-hidden transition-all duration-300 ${
              isExpanded
                ? 'inset-3 sm:inset-6 sm:max-w-3xl sm:max-h-[85vh] sm:mx-auto rounded-2xl'
                : 'bottom-4 right-4 sm:bottom-6 sm:right-6 w-[calc(100vw-2rem)] sm:w-[440px] h-[580px] max-h-[85vh] rounded-2xl'
            }`}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3.5 border-b border-white/10 bg-[#0d0d0d]">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-black border border-white/15 flex items-center justify-center p-0.5 overflow-hidden">
                  <img src="/logo.svg" alt="25K Logo" className="w-full h-full object-contain" referrerPolicy="no-referrer" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold uppercase tracking-wider text-white">
                      25K AI // ASSISTANT
                    </span>
                    <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-mono bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                      ONLINE
                    </span>
                  </div>
                  <span className="text-[10px] font-mono text-neutral-400 block tracking-tight">
                    AUTONOMOUS STUDIO ADVISOR
                  </span>
                </div>
              </div>

              {/* Controls */}
              <div className="flex items-center gap-1">
                <button
                  onClick={handleClearChat}
                  title="Clear conversation"
                  className="p-1.5 text-neutral-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setIsExpanded(!isExpanded)}
                  title={isExpanded ? 'Collapse size' : 'Expand window'}
                  className="p-1.5 text-neutral-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors cursor-pointer hidden sm:inline-flex"
                >
                  {isExpanded ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
                </button>
                <button
                  onClick={onToggle}
                  title="Close chat"
                  className="p-1.5 text-neutral-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Chat Messages Body */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 text-xs font-sans scroll-smooth">
              {messages.map((msg) => {
                const isUser = msg.role === 'user';
                return (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                    className={`flex flex-col ${isUser ? 'items-end' : 'items-start'} group`}
                  >
                    {/* Role header */}
                    <div className="flex items-center gap-1.5 mb-1 px-1 text-[10px] font-mono text-neutral-400">
                      {isUser ? (
                        <>
                          <span>YOU</span>
                          <span>•</span>
                          <span>{msg.timestamp}</span>
                        </>
                      ) : (
                        <>
                          <span className="text-emerald-400 font-bold">25K AI</span>
                          <span>•</span>
                          <span>{msg.timestamp}</span>
                        </>
                      )}
                    </div>

                    {/* Message Bubble */}
                    <div
                      className={`relative max-w-[90%] sm:max-w-[85%] rounded-2xl p-3.5 ${
                        isUser
                          ? 'bg-white text-black rounded-tr-sm font-medium selection:bg-neutral-800 selection:text-white'
                          : 'bg-[#121212] text-neutral-200 border border-white/10 rounded-tl-sm shadow-md'
                      }`}
                    >
                      {isUser ? (
                        <p className="whitespace-pre-wrap">{msg.content}</p>
                      ) : (
                        renderFormattedContent(msg.content)
                      )}

                      {/* Interactive Studio Action Cards inside AI replies */}
                      {!isUser && msg.action && (
                        <div className="mt-3 pt-2.5 border-t border-white/10 flex flex-wrap gap-2">
                          {msg.action === 'lifeos' && (
                            <button
                              onClick={() => {
                                onToggle();
                                if (onOpenOSModal) onOpenOSModal('LifeOS');
                                else if (onOpenLifeOSModal) onOpenLifeOSModal();
                                else window.open('https://lifeos.25kstudio.online', '_blank');
                              }}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-500 text-black font-bold font-mono text-[10px] uppercase rounded-lg hover:bg-emerald-400 transition-colors cursor-pointer shadow-sm"
                            >
                              <span>Open LifeOS (lifeos.25kstudio.online)</span>
                              <ArrowUpRight className="w-3 h-3" />
                            </button>
                          )}

                          {msg.action === 'project' && (
                            <button
                              onClick={() => {
                                onToggle();
                                onOpenProjectModal();
                              }}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white text-black font-bold font-mono text-[10px] uppercase rounded-lg hover:bg-neutral-200 transition-colors cursor-pointer shadow-sm"
                            >
                              <span>Start a Project Brief</span>
                              <ArrowUpRight className="w-3 h-3" />
                            </button>
                          )}

                          {msg.action === 'heartos' && (
                            <button
                              onClick={() => {
                                onToggle();
                                if (onOpenOSModal) onOpenOSModal('HeartOS');
                                else window.open('https://heartos.25kstudio.online', '_blank');
                              }}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-rose-500 text-white font-bold font-mono text-[10px] uppercase rounded-lg hover:bg-rose-400 transition-colors cursor-pointer shadow-sm"
                            >
                              <span>Open HeartOS (heartos.25kstudio.online)</span>
                              <ArrowUpRight className="w-3 h-3" />
                            </button>
                          )}

                          {msg.action === 'businessos' && (
                            <button
                              onClick={() => {
                                onToggle();
                                if (onOpenOSModal) onOpenOSModal('BusinessOS');
                                else window.open('https://buisos.25kstudio.online', '_blank');
                              }}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-500 text-white font-bold font-mono text-[10px] uppercase rounded-lg hover:bg-blue-400 transition-colors cursor-pointer shadow-sm"
                            >
                              <span>Open BusinessOS (buisos.25kstudio.online)</span>
                              <ArrowUpRight className="w-3 h-3" />
                            </button>
                          )}

                          {msg.action === 'email' && (
                            <a
                              href="mailto:wangchuk@25kstudio.online"
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/10 hover:bg-white/20 text-white font-mono text-[10px] uppercase rounded-lg transition-colors cursor-pointer border border-white/15"
                            >
                              <span>Email Wangchuk</span>
                              <ArrowUpRight className="w-3 h-3" />
                            </a>
                          )}
                        </div>
                      )}

                      {/* Copy Action button on hover */}
                      {!isUser && (
                        <button
                          onClick={() => handleCopyMessage(msg.id, msg.content)}
                          title="Copy text"
                          className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 p-1 text-neutral-400 hover:text-white bg-black/40 hover:bg-black/80 rounded transition-all cursor-pointer"
                        >
                          {copiedId === msg.id ? (
                            <Check className="w-3 h-3 text-emerald-400" />
                          ) : (
                            <Copy className="w-3 h-3" />
                          )}
                        </button>
                      )}
                    </div>
                  </motion.div>
                );
              })}

              {/* Loading indicator */}
              {isLoading && (
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col items-start space-y-1.5"
                >
                  <div className="flex items-center gap-1.5 px-1 text-[10px] font-mono text-emerald-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                    <span>25K AI // PROCESSING QUERY...</span>
                  </div>
                  <div className="bg-[#121212] border border-white/10 rounded-2xl rounded-tl-sm p-3 flex items-center gap-2">
                    <div className="flex gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                      <span className="w-2 h-2 rounded-full bg-white/70 animate-bounce" style={{ animationDelay: '150ms' }} />
                      <span className="w-2 h-2 rounded-full bg-white/40 animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                    <span className="text-[11px] font-mono text-neutral-400">Synthesizing intelligence...</span>
                  </div>
                </motion.div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick Suggestion Chips */}
            <div className="px-4 py-2 border-t border-white/5 bg-[#090909] overflow-x-auto no-scrollbar flex items-center gap-1.5">
              <span className="text-[10px] font-mono text-neutral-400 shrink-0 uppercase">SUGGESTIONS:</span>
              {SUGGESTED_PROMPTS.map((prompt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(prompt)}
                  disabled={isLoading}
                  className="shrink-0 px-2.5 py-1 rounded-full bg-white/[0.04] hover:bg-white/10 border border-white/10 text-[11px] font-medium text-neutral-300 hover:text-white transition-colors cursor-pointer disabled:opacity-50"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Input Form */}
            <div className="p-3 bg-[#0c0c0c] border-t border-white/10">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendMessage();
                }}
                className="relative flex items-center"
              >
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about 25K services, LifeOS, or start a project..."
                  disabled={isLoading}
                  className="w-full bg-[#161616] text-white text-xs font-sans rounded-xl pl-3.5 pr-11 py-3 border border-white/10 focus:border-white/30 focus:outline-none placeholder:text-neutral-500 disabled:opacity-50 transition-colors"
                />

                <button
                  type="submit"
                  disabled={!input.trim() || isLoading}
                  className="absolute right-2 p-2 rounded-lg bg-white text-black disabled:bg-neutral-800 disabled:text-neutral-500 transition-colors cursor-pointer disabled:cursor-not-allowed hover:bg-neutral-200 active:scale-95"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>

              <div className="mt-2 flex items-center justify-between text-[10px] font-mono text-neutral-400 px-1">
                <span>SYSTEMS THAT LIBERATE</span>
                <span>ESC to minimize</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
