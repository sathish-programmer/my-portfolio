import { ArrowUpRight, Award, CheckCircle2, Download, GraduationCap, MapPin } from 'lucide-react';
import { PROFILE, TRUST_PILLARS } from '../data/portfolio';
import { DeveloperAvatar } from './DeveloperAvatar';
import { SectionHeader } from './SectionHeader';

export function AboutBento() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <div className="mb-12 max-w-2xl">
        <SectionHeader index="01" eyebrow="About" title="Engineering leader," muted="hands-on with the code." />
      </div>
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Developer Profile Card */}
        <div
          className="flex flex-col justify-between rounded-3xl border p-6 sm:p-8 lg:col-span-5"
          style={{
            backgroundColor: 'var(--card)',
            borderColor: 'var(--line)',
          }}
        >
          <div>
            <div className="flex items-center justify-between">
              <span
                className="font-mono text-[11px] font-semibold uppercase tracking-widest"
                style={{ color: 'var(--mute)' }}
              >
                DEVELOPER PROFILE
              </span>
              <span
                className="rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold"
                style={{ backgroundColor: 'var(--lime)', color: 'var(--on-accent)' }}
              >
                2026 ACTIVE
              </span>
            </div>

            <div className="mt-6 flex items-center gap-4">
              <DeveloperAvatar size="lg" />
              <div>
                <h2 className="font-display text-2xl font-bold" style={{ color: 'var(--ink)' }}>
                  {PROFILE.name}
                </h2>
                <p className="mt-0.5 text-sm font-medium" style={{ color: 'var(--mute)' }}>
                  Senior Chief Manager
                </p>
                <p
                  className="mt-1 inline-flex items-center gap-1 font-mono text-xs"
                  style={{ color: 'var(--mute)' }}
                >
                  <MapPin className="h-3 w-3" />
                  Chennai, India
                </p>
              </div>
            </div>

            <p className="mt-6 text-sm leading-relaxed" style={{ color: 'var(--mute)' }}>
              8+ years engineering enterprise financial platforms, modular Node.js &amp; NestJS
              microservices, PostgreSQL &amp; Redis persistence layers, AWS cloud infrastructure, and
              modern React &amp; Angular web applications.
            </p>
          </div>

          <div className="mt-6 space-y-3 border-t pt-5" style={{ borderColor: 'var(--line)' }}>
            <div className="flex items-start gap-2.5">
              <GraduationCap className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--limedark)' }} />
              <div className="text-xs">
                <p className="font-semibold" style={{ color: 'var(--ink)' }}>
                  {PROFILE.education.degree}
                </p>
                <p style={{ color: 'var(--mute)' }}>
                  {PROFILE.education.institution} ({PROFILE.education.period})
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-1.5 rounded-full py-2.5 text-xs font-semibold transition hover:opacity-90"
                style={{ backgroundColor: 'var(--dk)', color: 'var(--bg)' }}
              >
                Get In Touch
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={PROFILE.resumeUrl}
                download="Sathish_Kumar_K_Resume.pdf"
                className="inline-flex items-center justify-center gap-1.5 rounded-full py-2.5 text-xs font-bold transition hover:brightness-95"
                style={{ backgroundColor: 'var(--lime)', color: 'var(--on-accent)' }}
              >
                <Download className="h-3.5 w-3.5" />
                Resume PDF
              </a>
            </div>
          </div>
        </div>

        {/* Right: Mission Quote + Engineering Pillars + Credentials */}
        <div className="flex flex-col gap-6 lg:col-span-7">
          <div
            className="rounded-3xl border p-6 sm:p-8"
            style={{
              backgroundColor: 'var(--card)',
              borderColor: 'var(--line)',
            }}
          >
            <div className="flex items-center justify-between">
              <span
                className="font-mono text-xs font-semibold uppercase tracking-widest"
                style={{ color: 'var(--limedark)' }}
              >
                // WHO I AM &amp; MISSION
              </span>
              <span
                className="rounded-lg px-2 py-0.5 font-mono text-xs font-bold"
                style={{ backgroundColor: 'var(--lime)', color: 'var(--on-accent)' }}
              >
                &lt;/&gt;
              </span>
            </div>

            <blockquote
              className="mt-4 font-display text-xl font-semibold leading-snug sm:text-2xl"
              style={{ color: 'var(--ink)' }}
            >
              “{PROFILE.missionQuote}”
            </blockquote>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {TRUST_PILLARS.map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-2xl border p-4"
                  style={{
                    backgroundColor: 'var(--bg2)',
                    borderColor: 'var(--line)',
                  }}
                >
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0" style={{ color: 'var(--limedark)' }} />
                    <h3 className="text-sm font-bold" style={{ color: 'var(--ink)' }}>
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed" style={{ color: 'var(--mute)' }}>
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications Card */}
          <div
            className="rounded-3xl border p-6"
            style={{
              backgroundColor: 'var(--card)',
              borderColor: 'var(--line)',
            }}
          >
            <div className="flex items-center gap-2">
              <Award className="h-4 w-4" style={{ color: 'var(--limedark)' }} />
              <span
                className="font-mono text-xs font-semibold uppercase tracking-widest"
                style={{ color: 'var(--mute)' }}
              >
                // CREDENTIALS &amp; TRAINING
              </span>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {PROFILE.certifications.map((cert) => (
                <div
                  key={cert.title}
                  className="rounded-2xl border p-4"
                  style={{
                    backgroundColor: 'var(--bg)',
                    borderColor: 'var(--line)',
                  }}
                >
                  <p className="text-sm font-bold" style={{ color: 'var(--ink)' }}>
                    {cert.title}
                  </p>
                  <p className="mt-0.5 text-xs" style={{ color: 'var(--mute)' }}>
                    {cert.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
