import { ArrowRight, Download, FileText, Github, Linkedin, MapPin, Package } from 'lucide-react';
import { type CSSProperties, type ReactNode, useEffect, useRef, useState } from 'react';
import { HERO_METRICS, ORBIT_TECHS, PROFILE, TECH_MARQUEE } from '../data/portfolio';

interface HeroProps {
  onOpenResume: () => void;
}

const ROLES = ['FinTech platforms', 'microservices', 'payment APIs', 'modern webstores', 'cloud systems'];

const COMPANIES = ['Cholamandalam Finance', 'Finforz Technologies', 'Imperium Software', 'Jubilant Services', 'Eprodix IT Solutions'];

/* ───────────────────────── Word rotator (no layout jump) ───────────────────────── */
function WordRotator({ words }: { words: string[] }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => setI((n) => (n + 1) % words.length), 2600);
    return () => window.clearInterval(id);
  }, [words.length]);
  return (
    <span className="word-rotator block" style={{ color: "var(--limedark)" }}>
      <span key={i} className="word-rotator-item">
        {words[i]}
      </span>
    </span>
  );
}

/* ───────────────────────── Count-up metric ───────────────────────── */
function CountUp({ value }: { value: string }) {
  const match = value.match(/^(\d+)(.*)$/);
  const target = match ? Number(match[1]) : 0;
  const suffix = match ? match[2] : value;
  const [n, setN] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !match) return;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (t: number) => {
        const p = Math.min(1, (t - start) / 1200);
        setN(Math.round(target * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target]);

  return (
    <span ref={ref}>
      {match ? n : ''}
      {suffix}
    </span>
  );
}

/* ───────────────────────── Code window (lines type in, 3D tilt) ───────────────────────── */
const S = ({ children }: { children: ReactNode }) => <span className="tok-s">{children}</span>;

const CODE_LINES: ReactNode[] = [
  <><span className="tok-k">export const</span> <span className="tok-n">engineer</span> = {'{'}</>,
  <>{'  '}name: <S>'{PROFILE.name}'</S>,</>,
  <>{'  '}role: <S>'Senior Chief Manager'</S>,</>,
  <>{'  '}domain: [<S>'FinTech'</S>, <S>'E‑Commerce'</S>, <S>'Health'</S>],</>,
  <>{'  '}experience: <span className="tok-p">8</span>, <span className="tok-c">// years, since 2018</span></>,
  <>{'  '}backend: [<S>'NestJS'</S>, <S>'Node.js'</S>, <S>'Django'</S>],</>,
  <>{'  '}frontend: [<S>'React'</S>, <S>'Angular'</S>, <S>'Ionic'</S>],</>,
  <>{'  '}data: [<S>'PostgreSQL'</S>, <S>'Redis'</S>, <S>'MongoDB'</S>],</>,
  <>{'  '}cloud: [<S>'AWS'</S>, <S>'Docker'</S>, <S>'K8s'</S>],</>,
  <>{'  '}<span className="tok-f">ship</span>: () =&gt; <S>'secure · scalable · tested'</S>,</>,
  <>{'};'}<span className="code-caret" /></>,
];

function CodeWindow() {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el || e.pointerType !== 'mouse' || !window.matchMedia('(min-width: 1024px)').matches) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty('--rx', `${(-y * 10).toFixed(2)}deg`);
    el.style.setProperty('--ry', `${(x * 12).toFixed(2)}deg`);
    el.style.setProperty('--gx', `${((x + 0.5) * 100).toFixed(1)}%`);
    el.style.setProperty('--gy', `${((y + 0.5) * 100).toFixed(1)}%`);
  };
  const onLeave = () => {
    const el = ref.current;
    if (!el || !window.matchMedia('(min-width: 1024px)').matches) return;
    el.style.setProperty('--rx', '4deg');
    el.style.setProperty('--ry', '-8deg');
  };

  return (
    <div className="tilt-stage" onPointerMove={onMove} onPointerLeave={onLeave}>
      <div ref={ref} className="tilt-card">
        <div className="glow-border rounded-2xl">
          <div className="code-window relative w-full overflow-hidden rounded-2xl">
            <div aria-hidden="true" className="code-sheen" />
            <div className="flex items-center justify-between border-b border-white/[0.06] px-4 py-3">
              <div className="flex gap-1.5">
                <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
                <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
                <span className="h-3 w-3 rounded-full bg-[#28c840]" />
              </div>
              <span className="font-mono text-[11px] text-white/45">~/sathish/engineer.config.ts</span>
              <span className="font-mono text-[10px] text-white/30">TS</span>
            </div>
            <pre className="overflow-x-auto px-5 py-4">
              <code>
                {CODE_LINES.map((line, i) => (
                  <span key={i} className="code-line" style={{ animationDelay: `${0.35 + i * 0.12}s` }}>
                    <span className="code-line-no mr-4 inline-block w-4 text-right text-white/20 select-none">{i + 1}</span>
                    {line}
                    {'\n'}
                  </span>
                ))}
              </code>
            </pre>
            <div className="flex items-center justify-between border-t border-white/[0.06] bg-white/[0.02] px-4 py-2.5 font-mono text-[11px]">
              <span className="build-status flex items-center gap-2 text-white/60">
                <span className="text-[#28c840]">✓</span> build passed
                <span className="text-white/25">·</span>
                <span className="text-[#28c840]">✓</span> 0 type errors
              </span>
              <span className="text-[#60a5fa]">main ●</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ───────────────────────── Orbit of tech icons ───────────────────────── */
const INNER = ORBIT_TECHS.slice(0, 4);
const OUTER = [...ORBIT_TECHS.slice(4), ...TECH_MARQUEE.filter((t) => ['Redis', 'Kubernetes', 'MongoDB', 'Python'].includes(t.name))];

function Orbit() {
  const ring = (items: { name: string; iconClass: string }[], cls: string) => (
    <div className={`orbit-ring ${cls}`}>
      {items.map((t, i) => (
        <div key={t.name} className="orbit-slot" style={{ '--a': `${(360 / items.length) * i}deg` } as CSSProperties}>
          <div className="orbit-icon" title={t.name}>
            <i className={`${t.iconClass} text-xl`} />
          </div>
        </div>
      ))}
    </div>
  );
  return (
    <div aria-hidden="true" className="orbit">
      {ring(INNER, 'orbit-ring--inner')}
      {ring(OUTER, 'orbit-ring--outer')}
    </div>
  );
}

/* ───────────────────────── Floating particles ───────────────────────── */
const PARTICLES = Array.from({ length: 22 }, (_, i) => ({
  left: `${(i * 37) % 100}%`,
  delay: `${(i * 0.83) % 9}s`,
  dur: `${9 + ((i * 7) % 9)}s`,
  size: 2 + (i % 3),
}));

/* ───────────────────────── Hero ───────────────────────── */
export function Hero({ onOpenResume }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);

  const onMove = (e: React.PointerEvent) => {
    const el = sectionRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--hx', `${e.clientX - r.left}px`);
    el.style.setProperty('--hy', `${e.clientY - r.top}px`);
  };

  return (
    <section ref={sectionRef} id="hero" onPointerMove={onMove} className="hero-v2 relative">
      <div aria-hidden="true" className="hero-cursor-glow" />
      <div aria-hidden="true" className="particles">
        {PARTICLES.map((p, i) => (
          <span
            key={i}
            style={{ left: p.left, animationDelay: p.delay, animationDuration: p.dur, width: p.size, height: p.size }}
          />
        ))}
      </div>

      <div className="relative mx-auto max-w-6xl px-4 pt-14 pb-10 sm:px-6 sm:pt-20 lg:pt-24">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Left: Copy */}
          <div className="min-w-0 lg:col-span-6">
            <div
              className="hero-in inline-flex items-center gap-2.5 rounded-full border px-3.5 py-1.5 text-xs backdrop-blur"
              style={{ backgroundColor: 'var(--card)', borderColor: 'var(--line-strong)', color: 'var(--mute)', animationDelay: '0s' }}
            >
              <span className="status-dot" />
              <span style={{ color: 'var(--ink)', fontWeight: 600 }}>Senior Chief Manager</span>
              <span>@ Cholamandalam Finance</span>
            </div>

            <h1 className="mt-6 font-display text-[2.5rem] leading-[1.06] font-semibold sm:text-6xl lg:text-[4.1rem]">
              <span className="hero-in block" style={{ color: 'var(--ink)', animationDelay: '0.08s' }}>
                I architect
              </span>
              <span className="hero-in block" style={{ animationDelay: '0.16s' }}>
                <WordRotator words={ROLES} />
              </span>
              <span className="hero-in block" style={{ color: 'var(--mute)', animationDelay: '0.24s' }}>
                that scale.
              </span>
            </h1>

            <p className="hero-in mt-6 max-w-xl text-base leading-relaxed sm:text-lg" style={{ color: 'var(--mute)', animationDelay: '0.32s' }}>
              {PROFILE.heroSubtitle}
            </p>

            <div className="hero-in mt-8 flex flex-wrap gap-2.5 sm:gap-3" style={{ animationDelay: '0.4s' }}>
              <a href="#projects" className="btn btn--primary btn--shine">
                View my work
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <button type="button" onClick={onOpenResume} className="btn btn--ghost">
                <FileText className="h-4 w-4" />
                Resume
              </button>
              <a href={PROFILE.resumeUrl} download="Sathish_Kumar_K_Resume.pdf" aria-label="Download Resume PDF" className="btn btn--ghost !px-4">
                <Download className="h-4 w-4" />
              </a>
            </div>

            <div className="hero-in mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs" style={{ color: 'var(--mute)', animationDelay: '0.48s' }}>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5" /> Chennai, India
              </span>
              <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 transition hover:text-[var(--ink)]">
                <Github className="h-3.5 w-3.5" /> sathish-programmer
              </a>
              <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 transition hover:text-[var(--ink)]">
                <Linkedin className="h-3.5 w-3.5" /> sathish-kumar-ksk
              </a>
            </div>
          </div>

          {/* Right: Orbit + code window */}
          <div className="hero-in relative min-w-0 lg:col-span-6" style={{ animationDelay: '0.2s' }}>
            <Orbit />
            <div
              aria-hidden="true"
              className="pulse-glow absolute inset-0 -z-10 rounded-[2rem] blur-2xl sm:-inset-6"
              style={{ background: 'radial-gradient(60% 60% at 60% 40%, var(--glow-a), transparent 70%), radial-gradient(50% 50% at 20% 80%, var(--glow-b), transparent 70%)' }}
            />
            <CodeWindow />
            <div
              className="float-badge absolute -bottom-10 -left-4 hidden items-center gap-2.5 rounded-2xl border px-3.5 py-2.5 shadow-xl backdrop-blur-xl sm:flex"
              style={{ backgroundColor: 'var(--glass-bg)', borderColor: 'var(--line-strong)' }}
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg" style={{ backgroundColor: 'var(--lime)', color: 'var(--on-accent)' }}>
                <Package className="h-4 w-4" />
              </span>
              <div className="leading-tight">
                <p className="text-xs font-semibold" style={{ color: 'var(--ink)' }}>3 npm packages</p>
                <p className="font-mono text-[10px]" style={{ color: 'var(--mute)' }}>published · open source</p>
              </div>
            </div>
            <div
              className="float-badge float-badge--alt absolute -top-6 -right-2 hidden items-center gap-2 rounded-full border px-3 py-1.5 shadow-xl backdrop-blur-xl lg:flex"
              style={{ backgroundColor: 'var(--glass-bg)', borderColor: 'var(--line-strong)' }}
            >
              <span className="status-dot" />
              <span className="font-mono text-[11px]" style={{ color: 'var(--ink)' }}>shipping since 2018</span>
            </div>
          </div>
        </div>

        {/* Metrics */}
        <div className="hero-in mt-20 grid grid-cols-2 overflow-hidden rounded-3xl border sm:grid-cols-4" style={{ backgroundColor: 'var(--card)', borderColor: 'var(--line)', animationDelay: '0.56s' }}>
          {HERO_METRICS.map((metric, i) => (
            <div
              key={metric.label}
              className={`metric-cell p-5 sm:p-6 ${i % 2 === 1 ? 'border-l' : ''} ${i > 1 ? 'border-t sm:border-t-0' : ''} ${i === 2 ? 'sm:border-l' : ''}`}
              style={{ borderColor: 'var(--line)' }}
            >
              <p className="font-display text-3xl font-semibold sm:text-4xl" style={{ color: 'var(--ink)' }}>
                <CountUp value={metric.value} />
              </p>
              <p className="mt-1 text-sm font-medium" style={{ color: 'var(--ink)' }}>
                {metric.label}
              </p>
              <p className="font-mono text-[11px]" style={{ color: 'var(--mute)' }}>
                {metric.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Companies */}
        <div className="hero-in mt-10 flex flex-col items-center gap-4 lg:flex-row lg:gap-8" style={{ animationDelay: '0.64s' }}>
          <p className="shrink-0 font-mono text-[11px] tracking-[0.12em] uppercase" style={{ color: 'var(--mute)' }}>
            Built at
          </p>
          <span aria-hidden="true" className="hidden h-px flex-1 lg:block" style={{ backgroundColor: 'var(--line)', maxWidth: 48 }} />
          <ul className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3 lg:justify-start">
            {COMPANIES.map((c) => (
              <li key={c} className="company-mark font-display text-[15px] font-semibold tracking-tight sm:text-base">
                {c}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
