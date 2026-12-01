import { Download, MessageSquare, RotateCcw, Send, Sparkles, X } from 'lucide-react';
import { FormEvent, useEffect, useRef, useState } from 'react';
import {
  EXPERIENCES,
  OPEN_SOURCE_PACKAGES,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from '../data/portfolio';
import { DeveloperAvatar } from './DeveloperAvatar';

interface ChatMessage {
  id: string;
  role: 'assistant' | 'user';
  text: string;
  action?: 'resume' | 'projects' | 'contact';
}

interface PortfolioChatbotProps {
  onOpenResume: () => void;
}

const QUICK_PROMPTS = [
  'Current role & experience?',
  'Show webstore & FinTech projects',
  'What is his tech stack?',
  'Download Resume',
  'How to contact Sathish?',
];

const INITIAL_MESSAGE: ChatMessage = {
  id: 'welcome',
  role: 'assistant',
  text: `Hi! I'm Nova, the portfolio guide. Ask me anything about Sathish's 7.5+ years in FinTech, NestJS/Node.js & AWS architecture, SilaiMart webstore, npm packages, or grab his resume.`,
};

function generateReply(query: string): Omit<ChatMessage, 'id' | 'role'> {
  const q = query.toLowerCase();

  if (q.includes('resume') || q.includes('cv') || q.includes('download')) {
    return {
      text: `You can preview Sathish's full ATS resume or download the single-page PDF directly below.`,
      action: 'resume',
    };
  }

  if (
    q.includes('contact') ||
    q.includes('email') ||
    q.includes('phone') ||
    q.includes('hire') ||
    q.includes('reach') ||
    q.includes('linkedin')
  ) {
    return {
      text: `Reach Sathish directly at ${PROFILE.email} or ${PROFILE.phone} (${PROFILE.location}). You can also connect on LinkedIn or use the contact form below.`,
      action: 'contact',
    };
  }

  if (
    q.includes('project') ||
    q.includes('webstore') ||
    q.includes('silaimart') ||
    q.includes('financeos') ||
    q.includes('vasoolbook') ||
    q.includes('fastgluco')
  ) {
    const names = PROJECTS.map((p) => `• ${p.title} (${p.year})`).join('\n');
    return {
      text: `Featured production & GitHub projects:\n${names}\n\nHighlights include the 3-tier SilaiMart E-Commerce Webstore Suite and FinanceOS (React + TypeScript + Vite).`,
      action: 'projects',
    };
  }

  if (q.includes('npm') || q.includes('open source') || q.includes('package')) {
    const pkgs = OPEN_SOURCE_PACKAGES.map((p) => `• ${p.name} — ${p.tagline}`).join('\n');
    return {
      text: `Sathish has published ${OPEN_SOURCE_PACKAGES.length} open-source packages:\n${pkgs}`,
    };
  }

  if (
    q.includes('skill') ||
    q.includes('stack') ||
    q.includes('tech') ||
    q.includes('aws') ||
    q.includes('nest') ||
    q.includes('node') ||
    q.includes('react') ||
    q.includes('angular')
  ) {
    const summary = SKILL_GROUPS.map((g) => `• ${g.title}: ${g.skills.slice(0, 5).join(', ')}`).join('\n');
    return {
      text: `Core technical capabilities across 7.5+ years:\n${summary}`,
    };
  }

  if (
    q.includes('role') ||
    q.includes('experience') ||
    q.includes('work') ||
    q.includes('chola') ||
    q.includes('finforz') ||
    q.includes('company')
  ) {
    const current = EXPERIENCES[0];
    return {
      text: `Sathish currently serves as ${current.role} at ${current.company} (${current.period}), leading Node.js/NestJS microservices, PostgreSQL optimization, Redis queuing, and AWS infrastructure. Previously at Finforz Technologies, Imperium Software, Jubilant Services, and EPRODIX IT Solutions.`,
    };
  }

  if (q.includes('education') || q.includes('degree') || q.includes('cert')) {
    return {
      text: `${PROFILE.education.degree} from ${PROFILE.education.institution} (${PROFILE.education.period}). Certifications: Core Java & J2EE (4 months) and Oracle Database (3 months).`,
    };
  }

  return {
    text: `Sathish Kumar K is a Senior Chief Manager & Full-Stack Architect (7.5+ yrs) specializing in Node.js, NestJS, PostgreSQL, Redis, AWS, React, Angular, and modern e-commerce webstores. Try asking about his projects, tech stack, experience, or resume!`,
  };
}

export function PortfolioChatbot({ onOpenResume }: PortfolioChatbotProps) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (open) {
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping, open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const sendQuery = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isTyping) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    window.setTimeout(() => {
      const reply = generateReply(trimmed);
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          ...reply,
        },
      ]);
      setIsTyping(false);
    }, 320);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendQuery(input);
  };

  return (
    <div className="fixed right-4 bottom-4 z-50 sm:right-6 sm:bottom-6">
      {open && (
        <div
          className="mb-3 flex h-[480px] max-h-[75vh] w-[min(380px,calc(100vw-2rem))] flex-col overflow-hidden rounded-3xl border shadow-2xl"
          style={{
            backgroundColor: 'var(--card)',
            borderColor: 'var(--line)',
            color: 'var(--ink)',
          }}
          role="dialog"
          aria-label="Portfolio AI Assistant"
        >
          {/* Header */}
          <div
            className="flex items-center justify-between border-b px-4 py-3"
            style={{ backgroundColor: 'var(--bg2)', borderColor: 'var(--line)' }}
          >
            <div className="flex items-center gap-2.5">
              <DeveloperAvatar size="sm" />
              <div>
                <div className="flex items-center gap-1.5">
                  <p className="font-display text-sm font-bold">Nova Guide</p>
                  <span
                    className="rounded-full px-1.5 py-0.5 font-mono text-[9px] font-bold"
                    style={{ backgroundColor: 'var(--lime)', color: '#0a0a0a' }}
                  >
                    AI
                  </span>
                </div>
                <p className="font-mono text-[10px]" style={{ color: 'var(--mute)' }}>
                  Ask about roles, stack &amp; webstores
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setMessages([INITIAL_MESSAGE])}
                aria-label="Reset conversation"
                title="Reset chat"
                className="flex h-8 w-8 items-center justify-center rounded-full border transition hover:opacity-80 cursor-pointer"
                style={{ backgroundColor: 'var(--card)', borderColor: 'var(--line)' }}
              >
                <RotateCcw className="h-3.5 w-3.5" style={{ color: 'var(--mute)' }} />
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close chat"
                className="flex h-8 w-8 items-center justify-center rounded-full border transition hover:opacity-80 cursor-pointer"
                style={{ backgroundColor: 'var(--card)', borderColor: 'var(--line)' }}
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 space-y-3 overflow-y-auto p-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.role === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                <div
                  className="max-w-[85%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed"
                  style={
                    msg.role === 'user'
                      ? { backgroundColor: 'var(--lime)', color: '#0a0a0a', fontWeight: 600 }
                      : {
                          backgroundColor: 'var(--bg2)',
                          border: '1px solid var(--line)',
                          color: 'var(--ink)',
                        }
                  }
                >
                  {msg.text}
                </div>

                {msg.action === 'resume' && (
                  <div className="mt-2 flex flex-wrap gap-2">
                    <a
                      href={PROFILE.resumeUrl}
                      download="Sathish_Kumar_K_Resume.pdf"
                      className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-bold"
                      style={{ backgroundColor: 'var(--lime)', color: '#0a0a0a' }}
                    >
                      <Download className="h-3 w-3" />
                      Download PDF
                    </a>
                    <button
                      type="button"
                      onClick={onOpenResume}
                      className="inline-flex items-center gap-1 rounded-full border px-3 py-1.5 text-[11px] font-semibold cursor-pointer"
                      style={{ borderColor: 'var(--line)', color: 'var(--ink)' }}
                    >
                      Preview CV
                    </button>
                  </div>
                )}

                {msg.action === 'projects' && (
                  <a
                    href="#projects"
                    onClick={() => setOpen(false)}
                    className="mt-2 inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-bold"
                    style={{ backgroundColor: 'var(--lime)', color: '#0a0a0a' }}
                  >
                    Jump to Projects →
                  </a>
                )}

                {msg.action === 'contact' && (
                  <a
                    href="#contact"
                    onClick={() => setOpen(false)}
                    className="mt-2 inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-bold"
                    style={{ backgroundColor: 'var(--lime)', color: '#0a0a0a' }}
                  >
                    Open Contact Form →
                  </a>
                )}
              </div>
            ))}

            {isTyping && (
              <div className="flex items-start">
                <div
                  className="inline-flex items-center gap-1 rounded-2xl border px-3.5 py-2.5"
                  style={{ backgroundColor: 'var(--bg2)', borderColor: 'var(--line)' }}
                >
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-current [animation-delay:-0.2s]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-current [animation-delay:-0.1s]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-current" />
                </div>
              </div>
            )}

            <div ref={endRef} />
          </div>

          {/* Quick Prompt Chips */}
          <div
            className="flex gap-1.5 overflow-x-auto border-t px-3 py-2"
            style={{ borderColor: 'var(--line)' }}
          >
            {QUICK_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => sendQuery(prompt)}
                className="shrink-0 rounded-full border px-2.5 py-1 font-mono text-[10px] font-medium transition hover:opacity-85 cursor-pointer"
                style={{
                  backgroundColor: 'var(--bg2)',
                  borderColor: 'var(--line)',
                  color: 'var(--ink)',
                }}
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Input Bar */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t p-3"
            style={{ borderColor: 'var(--line)' }}
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about skills, FinTech, webstores..."
              className="flex-1 rounded-full border px-3.5 py-2 text-xs outline-none"
              style={{
                backgroundColor: 'var(--bg)',
                borderColor: 'var(--line)',
                color: 'var(--ink)',
              }}
            />
            <button
              type="submit"
              aria-label="Send message"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition hover:brightness-95 cursor-pointer"
              style={{ backgroundColor: 'var(--lime)', color: '#0a0a0a' }}
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      )}

      {/* Floating Toggle Pill */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? 'Close portfolio assistant' : 'Open portfolio assistant'}
        className="group ml-auto flex items-center gap-2.5 rounded-full border px-3.5 py-2 shadow-xl transition hover:-translate-y-0.5 cursor-pointer"
        style={{
          backgroundColor: 'var(--dk)',
          borderColor: 'var(--line)',
          color: 'var(--bg)',
        }}
      >
        <span
          className="flex h-7 w-7 items-center justify-center rounded-full"
          style={{ backgroundColor: 'var(--lime)', color: '#0a0a0a' }}
        >
          {open ? <X className="h-4 w-4" /> : <MessageSquare className="h-4 w-4" />}
        </span>
        <span className="flex items-center gap-1.5 pr-1 text-xs font-bold">
          <span>{open ? 'Close Chat' : 'Ask Nova'}</span>
          {!open && <Sparkles className="h-3.5 w-3.5 text-[#c5ec55]" />}
        </span>
      </button>
    </div>
  );
}
