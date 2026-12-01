import { ArrowUpRight, Calculator, Check, RotateCcw } from 'lucide-react';
import { useState } from 'react';
import { ESTIMATOR_MODULES, PROFILE } from '../data/portfolio';

export function ProjectEstimator() {
  const [selectedIds, setSelectedIds] = useState<string[]>(['ecom', 'api']);

  const toggleModule = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const selectedModules = ESTIMATOR_MODULES.filter((mod) => selectedIds.includes(mod.id));
  const totalDays = selectedModules.reduce((sum, mod) => sum + mod.days, 0);
  const totalScore = selectedModules.reduce((sum, mod) => sum + mod.complexity, 0);
  const weeks = Math.max(1, Math.ceil(totalDays / 5));

  const scopeLabel =
    totalScore === 0
      ? 'Select modules to estimate'
      : totalScore <= 35
      ? 'Lean MVP Launch'
      : totalScore <= 65
      ? 'Growth Webstore / SaaS'
      : 'Enterprise Full-Stack Suite';

  const mailtoScope = encodeURIComponent(
    `Project Scope Inquiry: ${scopeLabel} (~${weeks} weeks)`
  );
  const mailtoBody = encodeURIComponent(
    `Hi Sathish,\n\nI used your portfolio scope calculator and would like to discuss:\n${selectedModules
      .map((m) => `- ${m.label}`)
      .join('\n')}\n\nEstimated Timeline: ~${weeks} weeks (${totalDays} engineering days)\n`
  );

  return (
    <section id="estimator" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <div className="max-w-2xl">
        <p
          className="font-mono text-xs font-semibold uppercase tracking-widest"
          style={{ color: 'var(--limedark)' }}
        >
          // INSTANT CALCULATOR
        </p>
        <h2
          className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl"
          style={{ color: 'var(--ink)' }}
        >
          Interactive Project Scope Calculator
        </h2>
        <p className="mt-2.5 text-sm sm:text-base" style={{ color: 'var(--mute)' }}>
          Tailor your webstore, FinTech API, or enterprise build to preview turnaround timeline and
          architecture scope.
        </p>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-12">
        {/* Left: Module Selector */}
        <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
          {ESTIMATOR_MODULES.map((mod) => {
            const active = selectedIds.includes(mod.id);
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => toggleModule(mod.id)}
                className="flex flex-col justify-between rounded-2xl border p-4 text-left transition cursor-pointer"
                style={{
                  backgroundColor: active ? 'var(--bg2)' : 'var(--card)',
                  borderColor: active ? 'var(--limedark)' : 'var(--line)',
                }}
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="text-sm font-bold" style={{ color: 'var(--ink)' }}>
                    {mod.label}
                  </span>
                  <span
                    className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border"
                    style={
                      active
                        ? { backgroundColor: 'var(--lime)', borderColor: 'var(--limedark)', color: '#0a0a0a' }
                        : { borderColor: 'var(--line)' }
                    }
                  >
                    {active && <Check className="h-3 w-3" />}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed" style={{ color: 'var(--mute)' }}>
                  {mod.description}
                </p>
                <p className="mt-3 font-mono text-[11px] font-semibold" style={{ color: 'var(--limedark)' }}>
                  +{mod.days} days
                </p>
              </button>
            );
          })}
        </div>

        {/* Right: Live Summary Card */}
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
                className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase"
                style={{ color: 'var(--mute)' }}
              >
                <Calculator className="h-3.5 w-3.5" />
                Your Estimated Scope
              </span>
              <button
                type="button"
                onClick={() => setSelectedIds(['ecom', 'api'])}
                className="inline-flex items-center gap-1 font-mono text-[11px] hover:underline cursor-pointer"
                style={{ color: 'var(--mute)' }}
              >
                <RotateCcw className="h-3 w-3" />
                Reset
              </button>
            </div>

            <div className="mt-6">
              <span
                className="inline-block rounded-full px-3 py-1 font-mono text-xs font-bold"
                style={{ backgroundColor: 'var(--lime)', color: '#0a0a0a' }}
              >
                {scopeLabel}
              </span>
              <div className="mt-4 flex items-baseline gap-2">
                <span className="font-display text-4xl font-bold" style={{ color: 'var(--ink)' }}>
                  {totalDays > 0 ? `~${weeks} Weeks` : '—'}
                </span>
                {totalDays > 0 && (
                  <span className="font-mono text-xs" style={{ color: 'var(--mute)' }}>
                    ({totalDays} engineering days)
                  </span>
                )}
              </div>
            </div>

            <div className="mt-6 space-y-2 border-t pt-4" style={{ borderColor: 'var(--line)' }}>
              <p className="font-mono text-[11px] uppercase" style={{ color: 'var(--mute)' }}>
                Included Capabilities ({selectedModules.length})
              </p>
              {selectedModules.length === 0 ? (
                <p className="text-xs" style={{ color: 'var(--mute)' }}>
                  Pick at least one module on the left to build a scope estimate.
                </p>
              ) : (
                <ul className="space-y-1.5 text-xs" style={{ color: 'var(--ink)' }}>
                  {selectedModules.map((mod) => (
                    <li key={mod.id} className="flex items-center justify-between">
                      <span>{mod.label}</span>
                      <span className="font-mono" style={{ color: 'var(--mute)' }}>
                        {mod.days}d
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          <a
            href={`mailto:${PROFILE.email}?subject=${mailtoScope}&body=${mailtoBody}`}
            className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full py-3 text-xs font-bold transition hover:opacity-90"
            style={{ backgroundColor: 'var(--dk)', color: 'var(--bg)' }}
          >
            Get Formal Proposal
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
