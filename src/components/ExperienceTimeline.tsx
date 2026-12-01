import { Briefcase, MapPin } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolio';

export function ExperienceTimeline() {
  return (
    <section
      id="experience"
      className="border-y py-16 sm:py-20"
      style={{
        backgroundColor: 'var(--bg2)',
        borderColor: 'var(--line)',
      }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p
            className="font-mono text-xs font-semibold uppercase tracking-widest"
            style={{ color: 'var(--limedark)' }}
          >
            // CAREER &amp; MILESTONES
          </p>
          <h2
            className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl"
            style={{ color: 'var(--ink)' }}
          >
            7.5+ Years Across FinTech &amp; Product Teams
          </h2>
        </div>

        <div
          className="relative mt-10 space-y-6 before:absolute before:top-2 before:bottom-2 before:left-5 before:w-px md:before:left-6"
          style={{ ['--tw-border-opacity' as string]: 1 }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-2 bottom-2 left-5 w-px md:left-6"
            style={{ backgroundColor: 'var(--line)' }}
          />
          {EXPERIENCES.map((exp) => (
            <article key={exp.id} className="relative pl-14 md:pl-16">
              <div
                className="absolute top-6 left-2.5 flex h-5 w-5 items-center justify-center rounded-full border md:left-3.5"
                style={
                  exp.current
                    ? { backgroundColor: 'var(--lime)', borderColor: 'var(--limedark)', color: '#0a0a0a' }
                    : { backgroundColor: 'var(--card)', borderColor: 'var(--line)', color: 'var(--mute)' }
                }
              >
                <Briefcase className="h-2.5 w-2.5" />
              </div>

              <div
                className="rounded-3xl border p-6"
                style={{
                  backgroundColor: 'var(--card)',
                  borderColor: 'var(--line)',
                }}
              >
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display text-lg font-bold sm:text-xl" style={{ color: 'var(--ink)' }}>
                        {exp.role}
                      </h3>
                      {exp.current && (
                        <span
                          className="rounded-full px-2.5 py-0.5 font-mono text-[11px] font-bold"
                          style={{ backgroundColor: 'var(--lime)', color: '#0a0a0a' }}
                        >
                          Current
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-sm font-semibold" style={{ color: 'var(--limedark)' }}>
                      {exp.company}
                    </p>
                  </div>

                  <div className="flex flex-col items-start text-xs sm:items-end" style={{ color: 'var(--mute)' }}>
                    <span className="font-mono font-semibold" style={{ color: 'var(--ink)' }}>
                      {exp.period}
                    </span>
                    <span className="mt-0.5 inline-flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <p className="mt-3 text-sm" style={{ color: 'var(--mute)' }}>
                  {exp.summary}
                </p>

                <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-2" style={{ color: 'var(--ink)' }}>
                  {exp.highlights.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: 'var(--limedark)' }}
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div
                  className="mt-5 flex flex-wrap gap-1.5 border-t pt-4"
                  style={{ borderColor: 'var(--line)' }}
                >
                  {exp.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border px-2.5 py-0.5 font-mono text-[11px]"
                      style={{
                        backgroundColor: 'var(--bg)',
                        borderColor: 'var(--line)',
                        color: 'var(--ink)',
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
