import { ArrowRight, Download, FileText, Github } from 'lucide-react';
import { type CSSProperties } from 'react';
import { HERO_CHECKS, HERO_METRICS, ORBIT_TECHS, PROFILE } from '../data/portfolio';

interface HeroProps {
  onOpenResume: () => void;
}

const CONTRIBUTION_LEVELS = [
  1, 2, 0, 3, 2, 1, 4, 2, 1, 3, 4, 2, 1, 0, 2, 3, 4, 3, 2, 1, 3, 4, 2, 3,
  2, 3, 4, 1, 2, 3, 4, 2, 1, 2, 4, 3, 2, 1, 3, 4, 2, 1, 3, 4, 3, 2, 4, 3,
];

const HEAT_OPACITY = [0.08, 0.28, 0.52, 0.78, 1];

export function Hero({ onOpenResume }: HeroProps) {
  return (
    <>
      <section id="hero" className="hero">
        <div className="hero-stage">
          {/* Concentric Orbital Rings */}
          <div className="hero-rings" aria-hidden="true">
            <div className="hero-ring hero-ring--outer" />
            <div className="hero-ring hero-ring--inner" />
          </div>

          {/* Orbiting Tech Tiles (Desktop) */}
          <div className="hero-orbit" data-mode="sway" aria-hidden="true">
            <div className="hero-spin">
              {ORBIT_TECHS.map((tech) => (
                <div
                  key={tech.name}
                  className="hero-slot"
                  style={{ '--a': tech.angle } as CSSProperties}
                >
                  <div className="hero-tile">
                    <div className="hero-tile-inner" title={tech.name}>
                      <i className={`${tech.iconClass} text-2xl`} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Status Pill */}
          <div className="hero-pill">
            <span className="hero-pill-dot" />
            <span style={{ color: 'var(--ink)', fontWeight: 500 }}>
              Senior Chief Manager @ Cholamandalam Finance
            </span>
            <span className="hidden sm:inline">· Chennai, India</span>
          </div>

          {/* Display Headline with Signature Acid Lime Highlight */}
          <h1 className="hero-h1">
            <span>{PROFILE.heroLine1}</span>
            <span className="hero-highlight">{PROFILE.heroHighlight}</span>
          </h1>

          <p className="hero-sub">{PROFILE.heroSubtitle}</p>

          {/* CTA Buttons */}
          <div className="hero-cta">
            <a href="#projects" className="hero-btn hero-btn--dark">
              View Projects
              <ArrowRight className="h-4 w-4" />
            </a>
            <a href="#contact" className="hero-btn hero-btn--light">
              Let&apos;s Connect
            </a>
            <button type="button" onClick={onOpenResume} className="hero-btn hero-btn--lime">
              <FileText className="h-4 w-4" />
              Resume
            </button>
            <a
              href={PROFILE.resumeUrl}
              download="Sathish_Kumar_K_Resume.pdf"
              aria-label="Download Resume PDF"
              className="hero-btn hero-btn--light"
            >
              <Download className="h-4 w-4" />
              Download PDF
            </a>
          </div>

          {/* Mobile Icon Strip */}
          <div className="hero-strip" aria-hidden="true">
            {ORBIT_TECHS.map((tech) => (
              <div key={tech.name} className="hero-strip-tile" title={tech.name}>
                <i className={`${tech.iconClass} text-xl`} />
              </div>
            ))}
          </div>

          {/* Monospace Checkmarks */}
          <ul className="hero-checks">
            {HERO_CHECKS.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Metrics & GitHub Open Source Strip */}
      <section className="mx-auto -mt-4 max-w-6xl px-4 pb-12 sm:px-6">
        <div
          className="grid grid-cols-2 divide-y rounded-3xl border sm:grid-cols-4 sm:divide-x sm:divide-y-0"
          style={{
            backgroundColor: 'var(--card)',
            borderColor: 'var(--line)',
          }}
        >
          {HERO_METRICS.map((metric) => (
            <div key={metric.label} className="p-5 sm:p-6" style={{ borderColor: 'var(--line)' }}>
              <p className="font-display text-2xl font-bold sm:text-3xl" style={{ color: 'var(--ink)' }}>
                {metric.value}
              </p>
              <p className="mt-1 text-xs font-semibold" style={{ color: 'var(--ink)' }}>
                {metric.label}
              </p>
              <p className="font-mono text-[11px]" style={{ color: 'var(--mute)' }}>
                {metric.detail}
              </p>
            </div>
          ))}
        </div>

        {/* GitHub Activity Strip */}
        <div
          className="mt-4 flex flex-col justify-between gap-4 rounded-3xl border p-5 sm:flex-row sm:items-center"
          style={{
            backgroundColor: 'var(--bg2)',
            borderColor: 'var(--line)',
          }}
        >
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-bold" style={{ color: 'var(--ink)' }}>
              <Github className="h-4 w-4" />
              <span>GitHub Open Source Activity</span>
              <span
                className="rounded-full px-2 py-0.5 font-mono text-[10px] font-bold"
                style={{ backgroundColor: 'var(--lime)', color: '#0a0a0a' }}
              >
                ACTIVE 2026
              </span>
            </div>
            <p className="font-mono text-[11px]" style={{ color: 'var(--mute)' }}>
              18+ public repositories &middot; 3 published npm packages (ai-code-explainer, humanize-bytes-india, who-modified)
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden grid-cols-12 gap-1 sm:grid" aria-hidden="true">
              {CONTRIBUTION_LEVELS.map((level, idx) => (
                <span
                  key={idx}
                  className="h-2.5 w-2.5 rounded-[3px]"
                  style={{
                    backgroundColor: 'var(--limedark)',
                    opacity: HEAT_OPACITY[level],
                  }}
                />
              ))}
            </div>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 rounded-full border px-3.5 py-1.5 font-mono text-xs font-semibold transition hover:opacity-85"
              style={{
                backgroundColor: 'var(--card)',
                borderColor: 'var(--line)',
                color: 'var(--ink)',
              }}
            >
              @sathish-programmer →
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
