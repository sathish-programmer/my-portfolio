import { Cloud, Database, Layout, Server, ShieldCheck } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { CAREER_START, SKILL_GROUPS, SkillGroup, computeTechYears, formatYears } from '../data/portfolio';

const ICON_MAP: Record<SkillGroup['iconName'], typeof Server> = {
  server: Server,
  layout: Layout,
  database: Database,
  cloud: Cloud,
  shield: ShieldCheck,
};

/** Core technologies shown in the chart (sorted by years automatically). */
const FEATURED = ['Node.js', 'TypeScript', 'Angular', 'React.js', 'NestJS', 'Express.js', 'PostgreSQL', 'MongoDB', 'MySQL', 'Redis', 'AWS', 'Docker', 'Python'];
const EXCLUDE = new Set(['HTML5', 'CSS3', 'REST APIs', 'Material UI', 'RxJS', 'Redux', 'GitLab', 'MSSQL']);
const CAREER_YEAR = Number(CAREER_START.split(' ')[1]);

export function SkillsMatrix() {
  const techYears = useMemo(() => computeTechYears().filter((t) => FEATURED.includes(t.tech) && !EXCLUDE.has(t.tech)), []);
  const careerYears = (new Date().getFullYear() * 12 + new Date().getMonth() - (CAREER_YEAR * 12 + 8)) / 12;
  const max = Math.max(careerYears, techYears[0]?.years ?? 1);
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
          {Math.floor(careerYears)}+ years of <span className="text-gradient">production engineering</span>
        </h2>
        <p className="mt-4 text-sm sm:text-base" style={{ color: 'var(--mute)' }}>
          Shipping production software since {CAREER_YEAR} across FinTech, e-commerce and healthcare —
          here is how long each core technology has been part of my day-to-day work.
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
              Experience by technology
            </h3>
            <span className="font-mono text-[11px]" style={{ color: 'var(--mute)' }}>
              years in production
            </span>
          </div>

          <ul className="mt-6 space-y-3">
            {techYears.map((t, i) => (
              <li key={t.tech} className="grid grid-cols-[6.5rem_1fr_auto] items-center gap-3 sm:grid-cols-[8.5rem_1fr_7.5rem]">
                <span className="truncate text-sm font-medium" style={{ color: 'var(--ink)' }} title={t.tech}>
                  {t.tech}
                </span>
                <span className="relative h-2.5 overflow-hidden rounded-full" style={{ backgroundColor: 'var(--line)' }}>
                  <span
                    className="absolute inset-y-0 left-0 rounded-full"
                    style={{
                      width: visible ? `${(t.years / max) * 100}%` : '0%',
                      background: 'linear-gradient(90deg, var(--lime), var(--limedark))',
                      transition: `width 1s cubic-bezier(0.2,0.7,0.2,1) ${i * 60}ms`,
                    }}
                  />
                </span>
                <span className="text-right tabular-nums">
                  <span className="text-sm font-semibold" style={{ color: 'var(--ink)' }}>
                    {formatYears(t.years)}
                  </span>
                  <span className="ml-1.5 hidden font-mono text-[11px] sm:inline" style={{ color: 'var(--mute)' }}>
                    since {t.since}
                  </span>
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-6 font-mono text-[11px]" style={{ color: 'var(--mute)' }}>
            Measured from first production use · details in the experience timeline below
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
                    style={{ backgroundColor: 'var(--lime)', color: 'var(--on-accent)' }}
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
