import { Boxes, Cloud, Database, Layers, MonitorSmartphone, ShieldCheck, Workflow } from 'lucide-react';
import { useState } from 'react';
import { ARCH_NODES, ArchNode, CODE_PATTERNS } from '../data/portfolio';

const TIER_META: Record<ArchNode['tier'], { label: string; color: string }> = {
  client: { label: 'Client', color: '#22d3ee' },
  edge: { label: 'Edge', color: '#a78bfa' },
  service: { label: 'Services', color: '#3b82f6' },
  data: { label: 'Data', color: '#fb923c' },
  infra: { label: 'Platform', color: '#94a3b8' },
};

const NODE_ICON: Record<string, typeof Boxes> = {
  web: MonitorSmartphone,
  gateway: ShieldCheck,
  services: Boxes,
  queue: Workflow,
  postgres: Database,
  redis: Layers,
  cloud: Cloud,
};

const ROWS: string[][] = [['web'], ['gateway'], ['services', 'queue'], ['postgres', 'redis'], ['cloud']];

function Connector() {
  return (
    <svg aria-hidden="true" className="mx-auto block h-7 w-6" viewBox="0 0 24 28">
      <line x1="12" y1="0" x2="12" y2="28" stroke="var(--lime)" strokeWidth="1.5" className="arch-flow" />
    </svg>
  );
}

export function ArchitectureSection() {
  const [activeId, setActiveId] = useState('services');
  const [patternId, setPatternId] = useState(CODE_PATTERNS[0].id);
  const active = ARCH_NODES.find((n) => n.id === activeId) ?? ARCH_NODES[0];
  const pattern = CODE_PATTERNS.find((p) => p.id === patternId) ?? CODE_PATTERNS[0];
  const ActiveIcon = NODE_ICON[active.id];
  const tier = TIER_META[active.tier];

  return (
    <section id="architecture" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
      <div className="max-w-2xl">
        <p className="eyebrow">How I build</p>
        <h2 className="mt-3 font-display text-3xl font-semibold sm:text-5xl" style={{ color: 'var(--ink)' }}>
          A reference architecture for <span className="text-gradient">money-moving systems</span>
        </h2>
        <p className="mt-4 text-sm sm:text-base" style={{ color: 'var(--mute)' }}>
          The building blocks I reach for on enterprise FinTech platforms. Click any layer to see the
          decisions behind it.
        </p>
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-12">
        {/* Diagram */}
        <div
          className="min-w-0 rounded-3xl border p-5 sm:p-7 lg:col-span-7"
          style={{ backgroundColor: 'var(--card)', borderColor: 'var(--line)' }}
          role="tablist"
          aria-label="Architecture layers"
        >
          {ROWS.map((row, rowIdx) => (
            <div key={row.join('-')}>
              {rowIdx > 0 && <Connector />}
              <div className={`grid gap-3 ${row.length > 1 ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1'}`}>
                {row.map((id) => {
                  const node = ARCH_NODES.find((n) => n.id === id)!;
                  const Icon = NODE_ICON[id];
                  const meta = TIER_META[node.tier];
                  const selected = id === activeId;
                  return (
                    <button
                      key={id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveId(id)}
                      onMouseEnter={() => setActiveId(id)}
                      className="group flex cursor-pointer items-center gap-3 rounded-2xl border px-4 py-3.5 text-left transition-all duration-200"
                      style={{
                        backgroundColor: selected ? 'var(--bg2)' : 'transparent',
                        borderColor: selected ? meta.color : 'var(--line-strong)',
                        boxShadow: selected ? `0 0 0 3px ${meta.color}22, 0 10px 30px -12px ${meta.color}66` : 'none',
                      }}
                    >
                      <span
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
                        style={{ backgroundColor: `${meta.color}1f`, color: meta.color }}
                      >
                        <Icon className="h-[18px] w-[18px]" />
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-semibold" style={{ color: 'var(--ink)' }}>
                          {node.label}
                        </span>
                        <span className="block truncate font-mono text-[11px]" style={{ color: 'var(--mute)' }}>
                          {node.sub}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          <div className="mt-6 flex flex-wrap gap-x-4 gap-y-2 border-t pt-4" style={{ borderColor: 'var(--line)' }}>
            {Object.values(TIER_META).map((t) => (
              <span key={t.label} className="inline-flex items-center gap-1.5 font-mono text-[11px]" style={{ color: 'var(--mute)' }}>
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: t.color }} />
                {t.label}
              </span>
            ))}
          </div>
        </div>

        {/* Detail panel */}
        <div
          key={active.id}
          className="flex flex-col rounded-3xl border p-6 sm:p-8 lg:col-span-5"
          style={{ backgroundColor: 'var(--card)', borderColor: 'var(--line)' }}
          role="tabpanel"
        >
          <div className="flex items-center gap-3">
            <span
              className="flex h-12 w-12 items-center justify-center rounded-2xl"
              style={{ backgroundColor: `${tier.color}1f`, color: tier.color }}
            >
              <ActiveIcon className="h-6 w-6" />
            </span>
            <div>
              <p className="font-mono text-[11px] tracking-widest uppercase" style={{ color: tier.color }}>
                {tier.label} layer
              </p>
              <h3 className="font-display text-xl font-semibold" style={{ color: 'var(--ink)' }}>
                {active.label}
              </h3>
            </div>
          </div>

          <ul className="mt-6 space-y-3.5">
            {active.details.map((d) => (
              <li key={d} className="flex gap-3 text-sm leading-relaxed" style={{ color: 'var(--mute)' }}>
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: tier.color }} />
                {d}
              </li>
            ))}
          </ul>

          <div className="mt-auto pt-6">
            <p className="mb-2.5 font-mono text-[11px] tracking-widest uppercase" style={{ color: 'var(--mute)' }}>
              Tools
            </p>
            <div className="flex flex-wrap gap-1.5">
              {active.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-lg border px-2.5 py-1 font-mono text-[11px]"
                  style={{ borderColor: 'var(--line-strong)', color: 'var(--ink)' }}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Code patterns */}
      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        <div className="flex min-w-0 flex-col gap-2 lg:col-span-4">
          <p className="mb-1 font-mono text-[11px] tracking-widest uppercase" style={{ color: 'var(--mute)' }}>
            Patterns in code
          </p>
          {CODE_PATTERNS.map((p) => {
            const selected = p.id === patternId;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setPatternId(p.id)}
                className="cursor-pointer rounded-2xl border p-4 text-left transition"
                style={{
                  backgroundColor: selected ? 'var(--card)' : 'transparent',
                  borderColor: selected ? 'var(--lime)' : 'var(--line)',
                }}
              >
                <span className="block text-sm font-semibold" style={{ color: 'var(--ink)' }}>
                  {p.title}
                </span>
                {selected && (
                  <span className="mt-1 block text-xs leading-relaxed" style={{ color: 'var(--mute)' }}>
                    {p.why}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div className="code-window min-w-0 overflow-hidden rounded-2xl lg:col-span-8">
          <div className="flex items-center justify-between border-b border-white/[0.06] px-4 py-3">
            <div className="flex gap-1.5">
              <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
              <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
              <span className="h-3 w-3 rounded-full bg-[#28c840]" />
            </div>
            <span className="font-mono text-[11px] text-white/45">{pattern.file}</span>
            <span className="font-mono text-[10px] text-[#93c5fd]">illustrative</span>
          </div>
          <pre className="min-h-[300px] overflow-x-auto px-5 py-5">
            <code>
              {pattern.code.split('\n').map((line, i) => (
                <div key={i} className="flex">
                  <span className="mr-5 inline-block w-5 shrink-0 text-right text-white/20 select-none">{i + 1}</span>
                  <span className={line.trim().startsWith('//') || line.trim().startsWith('--') ? 'tok-c' : ''}>
                    {line || ' '}
                  </span>
                </div>
              ))}
            </code>
          </pre>
        </div>
      </div>
    </section>
  );
}
