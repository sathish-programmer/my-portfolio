import { TECH_MARQUEE } from '../data/portfolio';

export function TechMarquee() {
  const items = [...TECH_MARQUEE, ...TECH_MARQUEE];
  return (
    <section aria-label="Technologies I work with" className="py-8">
      <p className="mb-5 text-center font-mono text-[11px] tracking-[0.2em] uppercase" style={{ color: 'var(--mute)' }}>
        Production stack · 8 years · 6 teams
      </p>
      <div className="marquee overflow-hidden">
        <div className="marquee-track">
          {items.map((tech, i) => (
            <div
              key={`${tech.name}-${i}`}
              aria-hidden={i >= TECH_MARQUEE.length}
              className="flex shrink-0 items-center gap-2.5 rounded-full border px-4 py-2.5 backdrop-blur"
              style={{ backgroundColor: 'var(--card)', borderColor: 'var(--line)' }}
            >
              <i className={`${tech.iconClass} text-xl`} />
              <span className="text-sm font-medium whitespace-nowrap" style={{ color: 'var(--ink)' }}>
                {tech.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
