import { Cloud, Database, Layout, Server, ShieldCheck } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { SKILL_GROUPS, SkillGroup, computeTechYears } from '../data/portfolio';

const ICON_MAP: Record<SkillGroup['iconName'], typeof Server> = {
  server: Server,
  layout: Layout,
  database: Database,
  cloud: Cloud,
  shield: ShieldCheck,
};

const TOP_N = 12;
const EXCLUDE = new Set(["HTML5", "CSS3", "REST APIs"]);

export function SkillsMatrix() {
  const techYears = useMemo(() => computeTechYears().filter((t) => !EXCLUDE.has(t.tech)).slice(0, TOP_N), []);
  const max = techYears[0]?.years ?? 1;
  const [visible, setVisible] = useState(false);
  const chartRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = chartRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setVisible(true);
        io.disconnect();
      }
    }, { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section id="skills" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
      <div className="max-w-2xl">
        <p className="eyebrow">Tech depth</p>
        <h2 className="mt-3 font-display text-3xl font-semibold sm:text-5xl" style={{ color: 'var(--ink)' }}>
          Years in production, <span className="text-gradient">not buzzwords</span>
        </h2>
        <p className="mt-4 text-sm sm:text-base" style={{ color: 'var(--mute)' }}>
          Computed straight from my career timeline: how long each technology has been part of a
          role I shipped real software in.
        </p>
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-12">
        {/* Years chart */}
        <div
          ref={chartRef}
          className="min-w-0 rounded-3xl border p-6 sm:p-8 lg:col-span-7"
          style={{ backgroundColor: 'var(--card)', borderColor: 'var(--line)' }}
        >
          <div className="flex items-baseline justify-between">
            <h3 className="font-display text-lg font-semibold" style={{ color: 'var(--ink)' }}>
              Hands-on years by technology
            </h3>
            <span className="font-mono text-[11px]" style={{ color: 'var(--mute)' }}>
              top {TOP_N}
            </span>
          </div>

          <ul className="mt-6 space-y-3">
            {techYears.map((t, i) => (
              <li key={t.tech} className="grid grid-cols-[7.5rem_1fr_3.25rem] items-center gap-3 sm:grid-cols-[9rem_1fr_3.5rem]">
                <span className="truncate text-sm font-medium" style={{ color: 'var(--ink)' }} title={t.tech}>
                  {t.tech}
                </span>
                <span className="relative h-2.5 overflow-hidden rounded-full" style={{ backgroundColor: 'var(--line)' }}>
                  <span
                    className="absolute inset-y-0 left-0 rounded-full"
                    style={{
                      width: visible ? `${(t.years / max) * 100}%` : '0%',
                      background: 'linear-gradient(90deg, var(--lime), var(--cyan))',
                      transition: `width 1s cubic-bezier(0.2,0.7,0.2,1) ${i * 60}ms`,
                    }}
                  />
                </span>
                <span className="text-right font-mono text-xs tabular-nums" style={{ color: 'var(--mute)' }}>
                  {t.years.toFixed(1)}y
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-6 font-mono text-[11px]" style={{ color: 'var(--mute)' }}>
            Overlapping roles counted once per role · source: experience timeline below
          </p>
        </div>

        {/* Skill groups */}
        <div className="grid min-w-0 gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
          {SKILL_GROUPS.map((group) => {
            const Icon = ICON_MAP[group.iconName];
            return (
              <div
                key={group.title}
                className="min-w-0 rounded-2xl border p-5"
                style={{ backgroundColor: 'var(--card)', borderColor: 'var(--line)' }}
              >
                <div className="flex items-center gap-3">
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
                    style={{ backgroundColor: 'var(--lime)', color: '#0b0d10' }}
                  >
                    <Icon className="h-[18px] w-[18px]" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold" style={{ color: 'var(--ink)' }}>
                      {group.title}
                    </h3>
                    <p className="truncate text-xs" style={{ color: 'var(--mute)' }}>
                      {group.subtitle}
                    </p>
                  </div>
                </div>
                <div className="mt-3.5 flex flex-wrap gap-1.5">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border px-2 py-0.5 font-mono text-[11px]"
                      style={{ borderColor: 'var(--line-strong)', color: 'var(--ink)' }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
