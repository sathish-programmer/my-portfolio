import { ArrowUpRight, FileText, Menu, Moon, Sun, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { PROFILE } from '../data/portfolio';

interface NavbarProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onOpenResume: () => void;
}

const NAV_LINKS = [
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Services', href: '#services', id: 'services' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Experience', href: '#experience', id: 'experience' },
  { label: 'Estimator', href: '#estimator', id: 'estimator' },
];

export function Navbar({ theme, onToggleTheme, onOpenResume }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-3 z-40 mx-auto w-full max-w-6xl px-4 sm:px-6">
      <div
        className="flex h-14 items-center justify-between rounded-full border px-3 shadow-[0_8px_30px_rgba(0,0,0,0.06)] backdrop-blur-xl transition-colors sm:px-4"
        style={{
          backgroundColor: 'var(--glass-bg)',
          borderColor: 'var(--glass-border)',
        }}
      >
        <a
          href="#hero"
          className="group flex items-center gap-2.5 font-display text-base font-bold tracking-tight"
          style={{ color: 'var(--ink)' }}
        >
          <span
            className="flex h-8 w-8 items-center justify-center rounded-full font-mono text-xs font-bold transition-transform group-hover:scale-105"
            style={{ backgroundColor: 'var(--lime)', color: '#0a0a0a' }}
          >
            {PROFILE.initials}
          </span>
          <span className="hidden sm:inline">{PROFILE.name}</span>
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                className="rounded-full px-3 py-1.5 text-xs font-medium transition-colors"
                style={
                  isActive
                    ? { backgroundColor: 'var(--lime)', color: '#0a0a0a', fontWeight: 700 }
                    : { color: 'var(--mute)' }
                }
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenResume}
            className="hidden items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition hover:opacity-85 sm:inline-flex cursor-pointer"
            style={{
              backgroundColor: 'var(--card)',
              borderColor: 'var(--line)',
              color: 'var(--ink)',
            }}
          >
            <FileText className="h-3.5 w-3.5" />
            Resume
          </button>

          <button
            id="theme-toggle"
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="flex h-8 w-8 items-center justify-center rounded-full border transition hover:scale-105 cursor-pointer"
            style={{
              backgroundColor: 'var(--card)',
              borderColor: 'var(--line)',
              color: 'var(--ink)',
            }}
          >
            {theme === 'dark' ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
          </button>

          <a
            href="#contact"
            className="hidden items-center gap-1 rounded-full px-3.5 py-1.5 text-xs font-semibold transition hover:brightness-95 sm:inline-flex"
            style={{ backgroundColor: 'var(--lime)', color: '#0a0a0a' }}
          >
            Let&apos;s Connect
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="flex h-8 w-8 items-center justify-center rounded-full border md:hidden"
            style={{
              backgroundColor: 'var(--card)',
              borderColor: 'var(--line)',
              color: 'var(--ink)',
            }}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          className="mt-2 rounded-3xl border p-3 shadow-xl backdrop-blur-xl md:hidden"
          style={{
            backgroundColor: 'var(--card)',
            borderColor: 'var(--line)',
          }}
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2 text-sm font-medium transition hover:bg-black/5 dark:hover:bg-white/5"
                style={{ color: 'var(--ink)' }}
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenResume();
              }}
              className="mt-1 rounded-xl border px-3 py-2 text-center text-sm font-semibold"
              style={{ borderColor: 'var(--line)', color: 'var(--ink)' }}
            >
              View / Download Resume
            </button>
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-1 rounded-xl px-3 py-2 text-center text-sm font-semibold"
              style={{ backgroundColor: 'var(--lime)', color: '#0a0a0a' }}
            >
              Let&apos;s Connect
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
