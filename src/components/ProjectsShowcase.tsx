import {
  Activity,
  ArrowUpRight,
  Database,
  FolderGit2,
  PhoneCall,
  ShoppingBag,
  Smartphone,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { useState } from 'react';
import { PROJECTS, ProjectCategory, ProjectItem } from '../data/portfolio';

interface ProjectsShowcaseProps {
  onSelectProject: (project: ProjectItem) => void;
}

const CATEGORIES: ProjectCategory[] = [
  'All',
  'Webstore & E-Commerce',
  'FinTech & Enterprise',
  'Health & Mobile',
];

const PROJECT_VISUALS: Record<
  string,
  { icon: typeof ShoppingBag; label: string; bars: number[] }
> = {
  silaimart: { icon: ShoppingBag, label: 'STOREFRONT · API · ADMIN', bars: [45, 78, 62, 92, 84] },
  financeos: { icon: TrendingUp, label: 'LEDGER · VITE · TYPESCRIPT', bars: [35, 58, 72, 65, 95] },
  vasoolbook: { icon: Database, label: 'DJANGO · POSTGRES · LEDGER', bars: [60, 72, 50, 86, 79] },
  fastgluco: { icon: Activity, label: 'METRICS · HEALTH · TS', bars: [42, 68, 54, 80, 74] },
  'ionic-amplify': { icon: Smartphone, label: 'IONIC · ANDROID · COGNITO', bars: [52, 66, 88, 72, 85] },
  'call-billing': { icon: PhoneCall, label: 'MEAN · TELECOM · OPS', bars: [48, 60, 74, 68, 82] },
};

export function ProjectsShowcase({ onSelectProject }: ProjectsShowcaseProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');

  const filtered =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <section id="projects" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <p
            className="font-mono text-xs font-semibold uppercase tracking-widest"
            style={{ color: 'var(--limedark)' }}
          >
            // FEATURED WORK
          </p>
          <h2
            className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl"
            style={{ color: 'var(--ink)' }}
          >
            Modern Webstores, FinTech &amp; Systems
          </h2>
          <p className="mt-2.5 text-sm sm:text-base" style={{ color: 'var(--mute)' }}>
            Production platforms and real GitHub builds across e-commerce, financial services, and
            cross-platform mobile engineering.
          </p>
        </div>

        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects by category">
          {CATEGORIES.map((category) => {
            const selected = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveCategory(category)}
                className="rounded-full border px-3.5 py-2 text-xs font-semibold transition cursor-pointer"
                style={
                  selected
                    ? { backgroundColor: 'var(--lime)', borderColor: 'var(--lime)', color: '#0a0a0a' }
                    : { backgroundColor: 'var(--card)', borderColor: 'var(--line)', color: 'var(--mute)' }
                }
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project) => {
          const visual = PROJECT_VISUALS[project.id] ?? {
            icon: ShoppingBag,
            label: project.category.toUpperCase(),
            bars: [50, 70, 60, 85, 75],
          };
          const VisualIcon = visual.icon;

          return (
            <article
              key={project.id}
              className="spot group flex flex-col justify-between rounded-3xl border p-6 transition-all duration-300 hover:-translate-y-1.5"
              style={{
                backgroundColor: 'var(--card)',
                borderColor: 'var(--line)',
              }}
            >
              <div>
                {/* Mini Architecture Preview Header */}
                <div
                  className="mb-5 rounded-2xl border p-4"
                  style={{
                    backgroundColor: 'var(--bg2)',
                    borderColor: 'var(--line)',
                  }}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className="flex h-8 w-8 items-center justify-center rounded-xl"
                      style={{ backgroundColor: 'var(--lime)', color: '#0a0a0a' }}
                    >
                      <VisualIcon className="h-4 w-4" />
                    </span>

                    <div className="flex items-center gap-1.5">
                      {project.featured && (
                        <span
                          className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[10px] font-bold"
                          style={{ backgroundColor: 'var(--lime)', color: '#0a0a0a' }}
                        >
                          <Sparkles className="h-2.5 w-2.5" />
                          Featured
                        </span>
                      )}
                      <span className="font-mono text-xs" style={{ color: 'var(--mute)' }}>
                        {project.year}
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 flex items-end justify-between gap-2">
                    <span className="font-mono text-[10px] font-semibold tracking-wider" style={{ color: 'var(--mute)' }}>
                      {visual.label}
                    </span>
                    <div className="flex items-end gap-1" aria-hidden="true">
                      {visual.bars.map((height, idx) => (
                        <span
                          key={idx}
                          className="w-1.5 rounded-t-sm transition-all duration-300 group-hover:opacity-100"
                          style={{
                            height: `${Math.round(height * 0.24)}px`,
                            backgroundColor: idx === visual.bars.length - 1 ? 'var(--limedark)' : 'var(--line)',
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                <h3 className="font-display text-xl font-bold" style={{ color: 'var(--ink)' }}>
                  {project.title}
                </h3>
                <p className="mt-1 text-xs font-medium" style={{ color: 'var(--mute)' }}>
                  {project.subtitle}
                </p>

                <p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--mute)' }}>
                  {project.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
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

              <div
                className="mt-6 flex items-center justify-between border-t pt-4"
                style={{ borderColor: 'var(--line)' }}
              >
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="inline-flex items-center gap-1 text-xs font-bold transition hover:opacity-80 cursor-pointer"
                  style={{ color: 'var(--ink)' }}
                >
                  Architecture Details
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition hover:opacity-85"
                    style={{
                      backgroundColor: 'var(--bg2)',
                      borderColor: 'var(--line)',
                      color: 'var(--ink)',
                    }}
                  >
                    <FolderGit2 className="h-3.5 w-3.5" />
                    Code
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
