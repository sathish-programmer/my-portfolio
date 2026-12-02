import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/portfolio';

export function ServicesSection() {
  return (
    <section
      id="services"
      className="border-y py-16 sm:py-20"
      style={{
        backgroundColor: 'var(--band)',
        borderColor: 'var(--line)',
      }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p
              className="font-mono text-xs font-semibold uppercase tracking-widest"
              style={{ color: 'var(--limedark)' }}
            >
              // WHAT I DO
            </p>
            <h2
              className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl"
              style={{ color: 'var(--ink)' }}
            >
              Engineering Capabilities &amp; Solutions
            </h2>
          </div>
          <a
            href="#estimator"
            className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition hover:opacity-90"
            style={{ backgroundColor: 'var(--lime)', color: '#0a0a0a' }}
          >
            Estimate Project Scope
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {SERVICES.map((service) => (
            <div
              key={service.id}
              className="spot group flex flex-col justify-between rounded-3xl border p-6 transition-all duration-300 hover:-translate-y-1 sm:p-7"
              style={{
                backgroundColor: 'var(--card)',
                borderColor: 'var(--line)',
              }}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span
                    className="rounded-lg px-2.5 py-1 font-mono text-xs font-bold"
                    style={{ backgroundColor: 'var(--lime)', color: '#0a0a0a' }}
                  >
                    {service.num}
                  </span>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1 font-mono text-xs font-medium opacity-70 transition group-hover:opacity-100"
                    style={{ color: 'var(--ink)' }}
                  >
                    Discuss Project
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>

                <h3
                  className="mt-5 font-display text-xl font-bold"
                  style={{ color: 'var(--ink)' }}
                >
                  {service.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed" style={{ color: 'var(--mute)' }}>
                  {service.description}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border px-3 py-1 font-mono text-[11px] font-medium"
                    style={{
                      backgroundColor: 'var(--bg)',
                      borderColor: 'var(--line)',
                      color: 'var(--ink)',
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
