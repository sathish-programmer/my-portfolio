import { Cloud, Database, Layout, Server, ShieldCheck } from 'lucide-react';
import { SKILL_GROUPS, SkillGroup } from '../data/portfolio';

const ICON_MAP: Record<SkillGroup['iconName'], typeof Server> = {
  server: Server,
  layout: Layout,
  database: Database,
  cloud: Cloud,
  shield: ShieldCheck,
};

export function SkillsMatrix() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <div className="max-w-2xl">
        <p
          className="font-mono text-xs font-semibold uppercase tracking-widest"
          style={{ color: 'var(--limedark)' }}
        >
          // TECH &amp; CAPABILITIES
        </p>
        <h2
          className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl"
          style={{ color: 'var(--ink)' }}
        >
          Full-Stack &amp; Cloud Domain Expertise
        </h2>
        <p className="mt-2.5 text-sm sm:text-base" style={{ color: 'var(--mute)' }}>
          End-to-end engineering capabilities spanning backend APIs, modern UIs, databases, and
          containerized cloud infrastructure.
        </p>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {SKILL_GROUPS.map((group) => {
          const Icon = ICON_MAP[group.iconName];
          return (
            <div
              key={group.title}
              className="rounded-3xl border p-6"
              style={{
                backgroundColor: 'var(--card)',
                borderColor: 'var(--line)',
              }}
            >
              <div className="flex items-center gap-3">
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-xl"
                  style={{ backgroundColor: 'var(--lime)', color: '#0a0a0a' }}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-base font-bold" style={{ color: 'var(--ink)' }}>
                    {group.title}
                  </h3>
                  <p className="text-xs" style={{ color: 'var(--mute)' }}>
                    {group.subtitle}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border px-3 py-1 font-mono text-xs font-medium"
                    style={{
                      backgroundColor: 'var(--bg)',
                      borderColor: 'var(--line)',
                      color: 'var(--ink)',
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
