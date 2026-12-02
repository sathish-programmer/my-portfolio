import { Check, Copy, Github, Linkedin, Mail, MapPin, Phone, Send } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { PROFILE } from '../data/portfolio';

export function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // Clipboard API may be unavailable in restricted frames
    }
  };

  const handleMailSubmit = (event: FormEvent) => {
    event.preventDefault();
    const mailSubject = encodeURIComponent(
      subject.trim() || `Portfolio Inquiry from ${senderName.trim() || 'Visitor'}`
    );
    const mailBody = encodeURIComponent(
      `${message.trim()}\n\n— Sent via sathish-programmer.github.io/portfolio`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${mailSubject}&body=${mailBody}`;
  };

  return (
    <section
      id="contact"
      className="border-t py-16 sm:py-20"
      style={{
        backgroundColor: 'var(--band)',
        borderColor: 'var(--line)',
      }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p
              className="font-mono text-xs font-semibold uppercase tracking-widest"
              style={{ color: 'var(--limedark)' }}
            >
              // LET&apos;S CONNECT
            </p>
            <h2
              className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl"
              style={{ color: 'var(--ink)' }}
            >
              Let&apos;s build something{' '}
              <span
                className="inline-block rounded-lg px-2 py-0.5"
                style={{ backgroundColor: 'var(--lime)', color: '#0a0a0a' }}
              >
                extraordinary.
              </span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed sm:text-base" style={{ color: 'var(--mute)' }}>
              Open to architectural leadership conversations, FinTech consulting, and modern
              full-stack webstore builds.
            </p>

            <div className="mt-8 space-y-3">
              <div
                className="flex items-center justify-between rounded-2xl border p-4"
                style={{ backgroundColor: 'var(--card)', borderColor: 'var(--line)' }}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="flex h-10 w-10 items-center justify-center rounded-xl"
                    style={{ backgroundColor: 'var(--lime)', color: '#0a0a0a' }}
                  >
                    <Mail className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase" style={{ color: 'var(--mute)' }}>
                      Email
                    </p>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="text-sm font-semibold hover:underline"
                      style={{ color: 'var(--ink)' }}
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="rounded-xl border p-2 transition hover:opacity-80 cursor-pointer"
                  style={{ borderColor: 'var(--line)', color: 'var(--ink)' }}
                >
                  {copiedEmail ? (
                    <Check className="h-4 w-4" style={{ color: 'var(--limedark)' }} />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>

              <div
                className="flex items-center gap-3 rounded-2xl border p-4"
                style={{ backgroundColor: 'var(--card)', borderColor: 'var(--line)' }}
              >
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-xl border"
                  style={{ backgroundColor: 'var(--bg2)', borderColor: 'var(--line)', color: 'var(--ink)' }}
                >
                  <Phone className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase" style={{ color: 'var(--mute)' }}>
                    Phone
                  </p>
                  <a
                    href="tel:+919597042107"
                    className="text-sm font-semibold hover:underline"
                    style={{ color: 'var(--ink)' }}
                  >
                    {PROFILE.phone}
                  </a>
                </div>
              </div>

              <div
                className="flex items-center gap-3 rounded-2xl border p-4"
                style={{ backgroundColor: 'var(--card)', borderColor: 'var(--line)' }}
              >
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-xl border"
                  style={{ backgroundColor: 'var(--bg2)', borderColor: 'var(--line)', color: 'var(--ink)' }}
                >
                  <MapPin className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase" style={{ color: 'var(--mute)' }}>
                    Location
                  </p>
                  <p className="text-sm font-semibold" style={{ color: 'var(--ink)' }}>
                    {PROFILE.location}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 flex gap-3">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border py-2.5 text-xs font-semibold transition hover:opacity-85"
                style={{ backgroundColor: 'var(--card)', borderColor: 'var(--line)', color: 'var(--ink)' }}
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border py-2.5 text-xs font-semibold transition hover:opacity-85"
                style={{ backgroundColor: 'var(--card)', borderColor: 'var(--line)', color: 'var(--ink)' }}
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
            </div>
          </div>

          {/* Direct Message Composer */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleMailSubmit}
              className="rounded-3xl border p-6 sm:p-8"
              style={{ backgroundColor: 'var(--card)', borderColor: 'var(--line)' }}
            >
              <h3 className="font-display text-xl font-bold" style={{ color: 'var(--ink)' }}>
                Send a Direct Message
              </h3>
              <p className="mt-1 text-xs" style={{ color: 'var(--mute)' }}>
                Opens your default mail app pre-addressed to {PROFILE.email}.
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-xs font-medium"
                    style={{ color: 'var(--mute)' }}
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Alex Morgan"
                    className="mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition"
                    style={{
                      backgroundColor: 'var(--bg)',
                      borderColor: 'var(--line)',
                      color: 'var(--ink)',
                    }}
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block font-mono text-xs font-medium"
                    style={{ color: 'var(--mute)' }}
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Webstore / FinTech Architecture"
                    className="mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition"
                    style={{
                      backgroundColor: 'var(--bg)',
                      borderColor: 'var(--line)',
                      color: 'var(--ink)',
                    }}
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-xs font-medium"
                  style={{ color: 'var(--mute)' }}
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share project scope, engineering role, or architecture challenge..."
                  className="mt-1.5 w-full resize-none rounded-xl border px-3.5 py-2.5 text-sm outline-none transition"
                  style={{
                    backgroundColor: 'var(--bg)',
                    borderColor: 'var(--line)',
                    color: 'var(--ink)',
                  }}
                />
              </div>

              <button
                type="submit"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-xs font-bold transition hover:opacity-90 sm:w-auto cursor-pointer"
                style={{ backgroundColor: 'var(--lime)', color: '#0a0a0a' }}
              >
                <Send className="h-4 w-4" />
                Compose Email
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
