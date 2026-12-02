import { Download, ExternalLink, FileText, Printer, X } from 'lucide-react';
import { useEffect } from 'react';
import { EXPERIENCES, PROFILE, SKILL_GROUPS } from '../data/portfolio';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border shadow-2xl"
        style={{
          backgroundColor: 'var(--card)',
          borderColor: 'var(--line)',
          color: 'var(--ink)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Action Bar */}
        <div
          className="flex flex-wrap items-center justify-between gap-3 border-b px-6 py-4"
          style={{ backgroundColor: 'var(--bg2)', borderColor: 'var(--line)' }}
        >
          <div className="flex items-center gap-2.5">
            <span
              className="flex h-8 w-8 items-center justify-center rounded-xl"
              style={{ backgroundColor: 'var(--lime)', color: 'var(--on-accent)' }}
            >
              <FileText className="h-4 w-4" />
            </span>
            <div>
              <h3 id="resume-modal-title" className="font-display text-base font-bold">
                {PROFILE.name} — Curriculum Vitae
              </h3>
              <p className="font-mono text-[11px]" style={{ color: 'var(--mute)' }}>
                ATS-Ready Single-Page PDF &amp; Interactive Summary
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition hover:opacity-80 sm:inline-flex"
              style={{ backgroundColor: 'var(--card)', borderColor: 'var(--line)', color: 'var(--ink)' }}
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Open PDF
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className="hidden items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition hover:opacity-80 sm:inline-flex cursor-pointer"
              style={{ backgroundColor: 'var(--card)', borderColor: 'var(--line)', color: 'var(--ink)' }}
            >
              <Printer className="h-3.5 w-3.5" />
              Print
            </button>
            <a
              href={PROFILE.resumeUrl}
              download="Sathish_Kumar_K_Resume.pdf"
              className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition hover:brightness-95"
              style={{ backgroundColor: 'var(--lime)', color: 'var(--on-accent)' }}
            >
              <Download className="h-3.5 w-3.5" />
              Download PDF
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="flex h-8 w-8 items-center justify-center rounded-full border transition hover:opacity-80 cursor-pointer"
              style={{ backgroundColor: 'var(--card)', borderColor: 'var(--line)', color: 'var(--ink)' }}
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Resume Content */}
        <div className="overflow-y-auto p-6 sm:p-8 space-y-6">
          <div className="border-b pb-4" style={{ borderColor: 'var(--line)' }}>
            <h4 className="font-display text-2xl font-bold">{PROFILE.name}</h4>
            <p className="mt-1 text-sm font-medium" style={{ color: 'var(--limedark)' }}>
              {PROFILE.headlineRole}
            </p>
            <p className="mt-2 font-mono text-xs" style={{ color: 'var(--mute)' }}>
              {PROFILE.location} · {PROFILE.phone} · {PROFILE.email}
            </p>
          </div>

          <div>
            <h5
              className="font-mono text-xs font-bold uppercase tracking-wider"
              style={{ color: 'var(--limedark)' }}
            >
              Professional Summary
            </h5>
            <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--mute)' }}>
              Senior software engineering professional with 8+ years of experience in backend and
              full-stack development, especially in the finance domain. Proficient in Node.js, NestJS,
              PostgreSQL, AWS, and designing modular microservices. Strong track record in optimizing
              performance, scaling systems, implementing secure API infrastructure, and leading teams.
            </p>
          </div>

          <div>
            <h5
              className="font-mono text-xs font-bold uppercase tracking-wider"
              style={{ color: 'var(--limedark)' }}
            >
              Technical Skills
            </h5>
            <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
              {SKILL_GROUPS.map((group) => (
                <div
                  key={group.title}
                  className="rounded-2xl border p-3.5"
                  style={{ backgroundColor: 'var(--bg2)', borderColor: 'var(--line)' }}
                >
                  <p className="text-xs font-bold">{group.title}</p>
                  <p className="mt-1 text-xs" style={{ color: 'var(--mute)' }}>
                    {group.skills.join(', ')}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h5
              className="font-mono text-xs font-bold uppercase tracking-wider"
              style={{ color: 'var(--limedark)' }}
            >
              Experience
            </h5>
            <div className="mt-3 space-y-4">
              {EXPERIENCES.map((exp) => (
                <div
                  key={exp.id}
                  className="rounded-2xl border p-4"
                  style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--line)' }}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="text-sm font-bold">
                      {exp.company} — <span style={{ color: 'var(--limedark)' }}>{exp.role}</span>
                    </p>
                    <span className="font-mono text-xs" style={{ color: 'var(--mute)' }}>
                      {exp.period} | {exp.location}
                    </span>
                  </div>
                  <ul className="mt-2 list-disc space-y-1 pl-4 text-xs" style={{ color: 'var(--mute)' }}>
                    {exp.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div
              className="rounded-2xl border p-4"
              style={{ backgroundColor: 'var(--bg2)', borderColor: 'var(--line)' }}
            >
              <h5
                className="font-mono text-xs font-bold uppercase tracking-wider"
                style={{ color: 'var(--limedark)' }}
              >
                Education
              </h5>
              <p className="mt-2 text-sm font-bold">{PROFILE.education.degree}</p>
              <p className="text-xs" style={{ color: 'var(--mute)' }}>
                {PROFILE.education.institution} ({PROFILE.education.period})
              </p>
            </div>
            <div
              className="rounded-2xl border p-4"
              style={{ backgroundColor: 'var(--bg2)', borderColor: 'var(--line)' }}
            >
              <h5
                className="font-mono text-xs font-bold uppercase tracking-wider"
                style={{ color: 'var(--limedark)' }}
              >
                Certifications &amp; Courses
              </h5>
              <ul className="mt-2 space-y-1 text-xs" style={{ color: 'var(--mute)' }}>
                {PROFILE.certifications.map((cert) => (
                  <li key={cert.title}>
                    <span className="font-semibold" style={{ color: 'var(--ink)' }}>
                      {cert.title}
                    </span>{' '}
                    — {cert.detail}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
