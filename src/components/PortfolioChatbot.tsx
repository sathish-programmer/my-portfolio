import { ArrowUpRight, Download, MessageSquare, RotateCcw, Send, Sparkles, X } from 'lucide-react';
import { FormEvent, ReactNode, useEffect, useRef, useState } from 'react';
import { PROFILE } from '../data/portfolio';
import { BotReply, ChatAction, STARTER_SUGGESTIONS, generateReply } from '../lib/chatEngine';
import { DeveloperAvatar } from './DeveloperAvatar';

interface ChatMessage extends BotReply {
  id: string;
  role: 'assistant' | 'user';
}

interface PortfolioChatbotProps {
  onOpenResume: () => void;
}

const INITIAL_MESSAGE: ChatMessage = {
  id: 'welcome',
  role: 'assistant',
  text: `Hi! 👋 I'm **KSK**, Sathish's portfolio assistant.\nAsk me about his FinTech career, projects, tech stack, open-source packages — or how to hire him.`,
  suggestions: STARTER_SUGGESTIONS,
};

const ACTION_LINKS: Record<Exclude<ChatAction, 'resume'>, { href: string; label: string }> = {
  projects: { href: '#projects', label: 'Jump to projects' },
  contact: { href: '#contact', label: 'Open contact form' },
  architecture: { href: '#architecture', label: 'See architecture' },
  estimator: { href: '#estimator', label: 'Open estimator' },
};

/** Tiny formatter: **bold**, `code`, and bare URLs. */
function renderRich(text: string): ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`|https?:\/\/\S+)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i} style={{ color: 'var(--ink)' }}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code key={i} className="rounded px-1 py-0.5 font-mono text-[11.5px]" style={{ backgroundColor: 'var(--line)' }}>
          {part.slice(1, -1)}
        </code>
      );
    }
    if (/^https?:\/\//.test(part)) {
      return (
        <a key={i} href={part} target="_blank" rel="noopener noreferrer" className="underline decoration-dotted underline-offset-2 break-all" style={{ color: 'var(--limedark)' }}>
          {part.replace(/^https?:\/\/(www\.)?/, '')}
        </a>
      );
    }
    return <span key={i}>{part}</span>;
  });
}

export function PortfolioChatbot({ onOpenResume }: PortfolioChatbotProps) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const endRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const turnRef = useRef(0);

  useEffect(() => {
    if (open) endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, isTyping, open]);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const sendQuery = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isTyping) return;

    setMessages((prev) => [...prev, { id: `u-${Date.now()}`, role: 'user', text: trimmed }]);
    setInput('');
    setIsTyping(true);

    const reply = generateReply(trimmed, turnRef.current++);
    const delay = Math.min(1100, 350 + reply.text.length * 2);

    window.setTimeout(() => {
      setMessages((prev) => [...prev, { id: `a-${Date.now()}`, role: 'assistant', ...reply }]);
      setIsTyping(false);
    }, delay);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendQuery(input);
  };

  const lastAssistant = [...messages].reverse().find((m) => m.role === 'assistant');
  const chips = lastAssistant?.suggestions?.length ? lastAssistant.suggestions : STARTER_SUGGESTIONS;

  return (
    <div className="fixed right-3 bottom-[calc(92px+env(safe-area-inset-bottom))] z-50 sm:right-6 lg:bottom-6">
      {open && (
        <div
          className="mb-3 flex h-[560px] max-h-[calc(100dvh-190px)] w-[min(400px,calc(100vw-1.5rem))] lg:max-h-[78vh] flex-col overflow-hidden rounded-3xl border shadow-[0_30px_80px_-20px_rgba(0,0,0,0.5)]"
          style={{ backgroundColor: 'var(--card-solid)', borderColor: 'var(--line-strong)', color: 'var(--ink)' }}
          role="dialog"
          aria-label="Portfolio assistant"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b px-4 py-3" style={{ borderColor: 'var(--line)' }}>
            <div className="flex items-center gap-3">
              <DeveloperAvatar size="sm" />
              <div>
                <div className="flex items-center gap-1.5">
                  <p className="font-display text-sm font-semibold">Ask KSK</p>
                  <span className="inline-flex items-center gap-1 font-mono text-[10px]" style={{ color: 'var(--mute)' }}>
                    <span className="h-1.5 w-1.5 rounded-full bg-[#22c55e]" /> online
                  </span>
                </div>
                <p className="text-[11px]" style={{ color: 'var(--mute)' }}>
                  Answers from Sathish's real profile
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setMessages([INITIAL_MESSAGE]);
                  turnRef.current = 0;
                }}
                aria-label="Reset conversation"
                title="Reset chat"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full transition hover:bg-[var(--line)]"
              >
                <RotateCcw className="h-3.5 w-3.5" style={{ color: 'var(--mute)' }} />
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close chat"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full transition hover:bg-[var(--line)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 space-y-4 overflow-y-auto px-4 py-4" style={{ backgroundColor: 'var(--bg2)' }}>
            {messages.map((msg) => (
              <div key={msg.id} className={`flex gap-2 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`flex max-w-[86%] flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                  <div
                    className={`whitespace-pre-line px-3.5 py-2.5 text-[13px] leading-relaxed ${
                      msg.role === 'user' ? 'rounded-2xl rounded-br-md' : 'rounded-2xl rounded-bl-md border'
                    }`}
                    style={
                      msg.role === 'user'
                        ? { backgroundColor: 'var(--lime)', color: 'var(--on-accent)', fontWeight: 500 }
                        : { backgroundColor: 'var(--card-solid)', borderColor: 'var(--line)', color: 'var(--mute)' }
                    }
                  >
                    {msg.role === 'assistant' ? renderRich(msg.text) : msg.text}
                  </div>

                  {msg.action === 'resume' && (
                    <div className="mt-2 flex flex-wrap gap-2">
                      <a
                        href={PROFILE.resumeUrl}
                        download="Sathish_Kumar_K_Resume.pdf"
                        className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-semibold"
                        style={{ backgroundColor: 'var(--lime)', color: 'var(--on-accent)' }}
                      >
                        <Download className="h-3 w-3" /> Download PDF
                      </a>
                      <button
                        type="button"
                        onClick={onOpenResume}
                        className="inline-flex cursor-pointer items-center gap-1 rounded-full border px-3 py-1.5 text-[11px] font-semibold"
                        style={{ borderColor: 'var(--line-strong)', color: 'var(--ink)' }}
                      >
                        Preview resume
                      </button>
                    </div>
                  )}

                  {msg.action && msg.action !== 'resume' && (
                    <a
                      href={ACTION_LINKS[msg.action].href}
                      onClick={() => setOpen(false)}
                      className="mt-2 inline-flex items-center gap-1 rounded-full border px-3 py-1.5 text-[11px] font-semibold transition hover:border-[var(--lime)]"
                      style={{ borderColor: 'var(--line-strong)', color: 'var(--ink)' }}
                    >
                      {ACTION_LINKS[msg.action].label}
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex">
                <div
                  className="inline-flex items-center gap-1 rounded-2xl rounded-bl-md border px-3.5 py-3"
                  style={{ backgroundColor: 'var(--card-solid)', borderColor: 'var(--line)', color: 'var(--mute)' }}
                  aria-label="KSK is typing"
                >
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-current [animation-delay:-0.2s]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-current [animation-delay:-0.1s]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-current" />
                </div>
              </div>
            )}

            <div ref={endRef} />
          </div>

          {/* Contextual suggestions */}
          {!isTyping && (
            <div className="flex flex-wrap gap-1.5 border-t px-3 py-2.5" style={{ borderColor: 'var(--line)' }}>
              {chips.slice(0, 4).map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => sendQuery(prompt)}
                  className="cursor-pointer rounded-full border px-2.5 py-1 text-[11px] font-medium transition hover:border-[var(--lime)]"
                  style={{ borderColor: 'var(--line-strong)', color: 'var(--ink)' }}
                >
                  {prompt}
                </button>
              ))}
            </div>
          )}

          {/* Input */}
          <form onSubmit={handleSubmit} className="flex items-center gap-2 border-t p-3" style={{ borderColor: 'var(--line)' }}>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask anything about Sathish…"
              aria-label="Your question"
              className="flex-1 rounded-full border px-4 py-2.5 text-[13px] outline-none transition focus:border-[var(--lime)]"
              style={{ backgroundColor: 'var(--bg2)', borderColor: 'var(--line-strong)', color: 'var(--ink)' }}
            />
            <button
              type="submit"
              aria-label="Send message"
              disabled={!input.trim() || isTyping}
              className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full transition hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-40"
              style={{ backgroundColor: 'var(--lime)', color: 'var(--on-accent)' }}
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}

      {/* Floating toggle */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? 'Close portfolio assistant' : 'Open portfolio assistant'}
        className="group ml-auto flex cursor-pointer items-center gap-2.5 rounded-full border p-1.5 shadow-xl transition hover:-translate-y-0.5 sm:pr-4"
        style={{ backgroundColor: 'var(--dk)', borderColor: 'var(--line)', color: 'var(--bg)' }}
      >
        {open ? (
          <span className="flex h-8 w-8 items-center justify-center rounded-full" style={{ backgroundColor: 'var(--lime)', color: 'var(--on-accent)' }}>
            <X className="h-4 w-4" />
          </span>
        ) : (
          <span className="relative">
            <DeveloperAvatar size="xs" />
            <MessageSquare className="absolute -right-1 -bottom-1 h-4 w-4 rounded-full p-0.5" style={{ backgroundColor: 'var(--lime)', color: 'var(--on-accent)' }} />
          </span>
        )}
        <span className="hidden items-center gap-1.5 text-xs font-semibold sm:flex">
          {open ? 'Close' : 'Ask KSK'}
          {!open && <Sparkles className="h-3.5 w-3.5 text-[#60a5fa]" />}
        </span>
      </button>
    </div>
  );
}
