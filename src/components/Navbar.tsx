import {
  ArrowUpRight,
  Briefcase,
  FileText,
  FolderKanban,
  Github,
  Home,
  Layers,
  Linkedin,
  Mail,
  Menu,
  Moon,
  Send,
  Sun,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { PROFILE } from '../data/portfolio';
import { DeveloperAvatar } from './DeveloperAvatar';

interface NavbarProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onOpenResume: () => void;
}

const NAV_LINKS = [
  { label: 'About', href: '#about', id: 'about', hint: 'Profile & mission' },
  { label: 'Work', href: '#projects', id: 'projects', hint: 'Featured projects' },
  { label: 'Architecture', href: '#architecture', id: 'architecture', hint: 'How I build systems' },
  { label: 'Stack', href: '#skills', id: 'skills', hint: 'Years by technology' },
  { label: 'Experience', href: '#experience', id: 'experience', hint: '8+ years timeline' },
  { label: 'Contact', href: '#contact', id: 'contact', hint: "Let's talk" },
];

const DOCK_LINKS = [
  { label: 'Home', href: '#hero', id: 'hero', icon: Home },
  { label: 'Work', href: '#projects', id: 'projects', icon: FolderKanban },
  { label: 'Stack', href: '#skills', id: 'skills', icon: Layers },
  { label: 'Career', href: '#experience', id: 'experience', icon: Briefcase },
  { label: 'Contact', href: '#contact', id: 'contact', icon: Send },
];

const OBSERVED_IDS = ['hero', ...NAV_LINKS.map((l) => l.id), 'services', 'open-source', 'estimator'];

/** Map sections without their own nav entry to the closest one. */
const ALIAS: Record<string, string> = { services: 'skills', 'open-source': 'skills', estimator: 'experience', architecture: 'architecture' };

export function Navbar({ theme, onToggleTheme, onOpenResume }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('hero');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const sections = [
      ...OBSERVED_IDS.map((id) => document.getElementById(id)),
      document.querySelector('footer'),
    ].filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveId(entry.target.tagName === 'FOOTER' ? 'contact' : ALIAS[entry.target.id] ?? entry.target.id);
        }
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );
    sections.forEach((sec) => observer.observe(sec));

    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  // Lock page scroll while the mobile sheet is open
  useEffect(() => {
    document.documentElement.style.overflow = mobileOpen ? 'hidden' : '';
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMobileOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  const activeLabel = NAV_LINKS.find((l) => l.id === activeId)?.label;

  return (
    <>
      <header className="sticky top-3 z-40 mx-auto w-full max-w-6xl px-3 sm:px-6">
        <div
          className={`flex items-center justify-between rounded-full border pr-2 pl-2 backdrop-blur-xl transition-all duration-300 sm:px-4 ${
            scrolled ? 'h-14 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.35)]' : 'h-14 sm:h-16'
          }`}
          style={{ backgroundColor: 'var(--glass-bg)', borderColor: 'var(--glass-border)' }}
        >
          <a href="#hero" className="group flex min-w-0 items-center gap-2.5" style={{ color: 'var(--ink)' }}>
            <span className="transition-transform group-hover:scale-105">
              <DeveloperAvatar size="sm" />
            </span>
            <span className="min-w-0 leading-tight">
              <span className="block truncate font-display text-[15px] font-semibold tracking-tight">{PROFILE.name}</span>
              <span className="relative block h-4 overflow-hidden font-mono text-[10.5px]" style={{ color: 'var(--mute)' }}>
                <span key={scrolled && activeLabel ? activeLabel : 'role'} className="nav-sub block truncate">
                  {scrolled && activeLabel ? `↳ ${activeLabel}` : 'FinTech · Full-Stack Architect'}
                </span>
              </span>
            </span>
          </a>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
            {NAV_LINKS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className="rounded-full px-3 py-1.5 text-xs font-medium transition-colors"
                  style={isActive ? { backgroundColor: 'var(--lime)', color: 'var(--on-accent)', fontWeight: 700 } : { color: 'var(--mute)' }}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={onOpenResume}
              className="hidden cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition hover:opacity-85 sm:inline-flex"
              style={{ backgroundColor: 'var(--card)', borderColor: 'var(--line)', color: 'var(--ink)' }}
            >
              <FileText className="h-3.5 w-3.5" />
              Resume
            </button>

            <button
              id="theme-toggle"
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border transition hover:scale-105 sm:h-9 sm:w-9"
              style={{ backgroundColor: 'var(--card)', borderColor: 'var(--line)', color: 'var(--ink)' }}
            >
              <span key={theme} className="theme-icon">
                {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </span>
            </button>

            <a
              href="#contact"
              className="hidden items-center gap-1 rounded-full px-3.5 py-2 text-xs font-semibold transition hover:brightness-95 sm:inline-flex"
              style={{ backgroundColor: 'var(--lime)', color: 'var(--on-accent)' }}
            >
              Let&apos;s Connect
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full lg:hidden"
              style={{ backgroundColor: 'var(--dk)', color: 'var(--bg)' }}
            >
              <Menu className="h-[18px] w-[18px]" />
            </button>
          </div>
        </div>
      </header>

      {/* ───────── Full-screen mobile sheet ───────── */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden" role="dialog" aria-modal="true" aria-label="Site navigation">
          <div className="sheet-backdrop absolute inset-0" onClick={() => setMobileOpen(false)} />
          <div
            className="sheet-panel absolute inset-x-2 top-2 bottom-2 flex flex-col overflow-hidden rounded-[2rem] border"
            style={{ backgroundColor: 'var(--card-solid)', borderColor: 'var(--line-strong)' }}
          >
            <div aria-hidden="true" className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full blur-3xl" style={{ background: 'var(--glow-a)' }} />
            <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full blur-3xl" style={{ background: 'var(--glow-b)' }} />

            <div className="relative flex items-center justify-between px-5 pt-5">
              <div className="flex items-center gap-3">
                <DeveloperAvatar size="sm" />
                <div className="leading-tight">
                  <p className="font-display text-base font-semibold" style={{ color: 'var(--ink)' }}>{PROFILE.name}</p>
                  <p className="flex items-center gap-1.5 font-mono text-[11px]" style={{ color: 'var(--mute)' }}>
                    <span className="status-dot !h-1.5 !w-1.5" /> Chennai, India
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border"
                style={{ borderColor: 'var(--line-strong)', color: 'var(--ink)' }}
              >
                <X className="h-[18px] w-[18px]" />
              </button>
            </div>

            <nav className="relative mt-6 flex-1 overflow-y-auto px-3" aria-label="Mobile navigation">
              {NAV_LINKS.map((item, i) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="sheet-link group flex items-center justify-between rounded-2xl px-3 py-3.5 transition"
                    style={{ animationDelay: `${0.05 + i * 0.05}s`, backgroundColor: isActive ? 'var(--bg2)' : 'transparent' }}
                  >
                    <span className="flex items-baseline gap-3">
                      <span className="w-6 font-mono text-[11px]" style={{ color: isActive ? 'var(--limedark)' : 'var(--mute)' }}>
                        0{i + 1}
                      </span>
                      <span>
                        <span className="block font-display text-[1.65rem] leading-tight font-semibold" style={{ color: 'var(--ink)' }}>
                          {item.label}
                        </span>
                        <span className="block text-xs" style={{ color: 'var(--mute)' }}>{item.hint}</span>
                      </span>
                    </span>
                    <ArrowUpRight
                      className="h-5 w-5 transition-transform group-active:translate-x-0.5"
                      style={{ color: isActive ? 'var(--limedark)' : 'var(--mute)' }}
                    />
                  </a>
                );
              })}
            </nav>

            <div className="sheet-link relative space-y-3 border-t px-5 pt-4 pb-6" style={{ borderColor: 'var(--line)', animationDelay: '0.4s' }}>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenResume();
                  }}
                  className="flex cursor-pointer items-center justify-center gap-2 rounded-2xl border py-3 text-sm font-semibold"
                  style={{ borderColor: 'var(--line-strong)', color: 'var(--ink)' }}
                >
                  <FileText className="h-4 w-4" /> Resume
                </button>
                <a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center gap-2 rounded-2xl py-3 text-sm font-semibold"
                  style={{ backgroundColor: 'var(--lime)', color: 'var(--on-accent)' }}
                >
                  Let&apos;s talk <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
              <div className="flex items-center justify-center gap-2">
                {[
                  { href: `mailto:${PROFILE.email}`, icon: Mail, label: 'Email' },
                  { href: PROFILE.github, icon: Github, label: 'GitHub' },
                  { href: PROFILE.linkedin, icon: Linkedin, label: 'LinkedIn' },
                ].map(({ href, icon: Icon, label }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex h-11 w-11 items-center justify-center rounded-full border transition"
                    style={{ borderColor: 'var(--line-strong)', color: 'var(--ink)' }}
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ───────── Bottom dock (phones & tablets) ───────── */}
      <nav
        aria-label="Quick navigation"
        className="dock fixed inset-x-0 bottom-0 z-40 flex justify-center px-3 pb-[max(12px,env(safe-area-inset-bottom))] lg:hidden"
      >
        <div
          className="dock-surface flex w-full max-w-md items-center justify-between rounded-[1.4rem] border p-1.5 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.5)] backdrop-blur-2xl"
          style={{ borderColor: 'var(--line-strong)' }}
        >
          {DOCK_LINKS.map(({ label, href, id, icon: Icon }) => {
            const isActive = activeId === id;
            return (
              <a
                key={id}
                href={href}
                aria-current={isActive ? 'page' : undefined}
                className="relative flex flex-1 flex-col items-center gap-0.5 rounded-2xl py-2 transition-colors"
                style={{ color: isActive ? 'var(--on-accent)' : 'var(--mute)' }}
              >
                {isActive && <span className="dock-pill absolute inset-0 rounded-2xl" style={{ backgroundColor: 'var(--lime)' }} />}
                <Icon className="relative h-[18px] w-[18px]" strokeWidth={isActive ? 2.4 : 2} />
                <span className="relative text-[10px] font-semibold">{label}</span>
              </a>
            );
          })}
        </div>
      </nav>
    </>
  );
}
