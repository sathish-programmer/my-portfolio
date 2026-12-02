import { ArrowUp, Download, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { DeveloperAvatar } from './DeveloperAvatar';

interface FooterProps {
  onOpenResume: () => void;
}

const NAV_ITEMS = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Estimator', href: '#estimator' },
  { label: 'Contact', href: '#contact' },
];

const CAPABILITIES = [
  'Node.js & NestJS APIs',
  'Modern React Webstores',
  'Angular & Ionic Mobile',
  'PostgreSQL & Redis',
  'AWS, Docker & Kubernetes',
];

export function Footer({ onOpenResume }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative overflow-hidden border-t border-[#27272a] bg-[#0a0a0a] pt-16 pb-[calc(7rem+env(safe-area-inset-bottom))] text-white sm:pt-20 lg:pb-12">
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-12 gap-8 border-b border-[#27272a] pb-14 sm:gap-10 lg:gap-12">
          {/* Brand Column */}
          <div className="col-span-12 space-y-5 lg:col-span-5">
            <a href="#hero" className="group inline-flex items-center gap-3">
              <DeveloperAvatar size="sm" />
              <span className="font-display text-xl font-bold text-white">
                Sathish <span className="text-[#c5ec55]">Kumar K</span>
              </span>
            </a>

            <p className="max-w-sm text-sm leading-relaxed text-white/70">
              Senior Chief Manager &amp; Full-Stack Architect engineering enterprise FinTech backends,
              modern webstores, and scalable cloud systems.
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#27272a] bg-[#141417] text-white/75 transition hover:border-[#c5ec55] hover:bg-[#c5ec55] hover:text-[#0a0a0a]"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#27272a] bg-[#141417] text-white/75 transition hover:border-[#c5ec55] hover:bg-[#c5ec55] hover:text-[#0a0a0a]"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Email"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#27272a] bg-[#141417] text-white/75 transition hover:border-[#c5ec55] hover:bg-[#c5ec55] hover:text-[#0a0a0a]"
              >
                <Mail className="h-4 w-4" />
              </a>
              <a
                href="tel:+919597042107"
                aria-label="Phone"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#27272a] bg-[#141417] text-white/75 transition hover:border-[#c5ec55] hover:bg-[#c5ec55] hover:text-[#0a0a0a]"
              >
                <Phone className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Navigation & Capabilities */}
          <div className="col-span-12 grid grid-cols-2 gap-6 sm:gap-8 lg:col-span-4">
            <div className="space-y-4">
              <h3 className="font-mono text-xs font-bold tracking-widest text-white">NAVIGATION</h3>
              <ul className="space-y-2.5 text-xs text-white/70">
                {NAV_ITEMS.map((item) => (
                  <li key={item.href}>
                    <a href={item.href} className="block transition-colors hover:text-[#c5ec55]">
                      {item.label}
                    </a>
                  </li>
                ))}
                <li>
                  <button
                    type="button"
                    onClick={onOpenResume}
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-[#c5ec55] cursor-pointer"
                  >
                    <span>Resume</span>
                    <span className="rounded bg-[#c5ec55] px-1.5 py-0.5 font-mono text-[9px] font-bold leading-none text-[#0a0a0a]">
                      PDF
                    </span>
                  </button>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="font-mono text-xs font-bold tracking-widest text-white">CAPABILITIES</h3>
              <ul className="space-y-2.5 text-xs text-white/70">
                {CAPABILITIES.map((cap) => (
                  <li key={cap} className="transition-colors hover:text-white">
                    {cap}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Get in Touch & Resume Download */}
          <div className="col-span-12 space-y-4 lg:col-span-3">
            <h3 className="font-mono text-xs font-bold tracking-widest text-white">GET IN TOUCH</h3>
            <p className="text-xs leading-relaxed text-white/70">
              Available for FinTech architecture leadership, enterprise consulting, and modern
              full-stack webstore development.
            </p>
            <div className="pt-1">
              <a
                href={`mailto:${PROFILE.email}`}
                className="font-mono text-xs text-[#c5ec55] hover:underline"
              >
                {PROFILE.email}
              </a>
            </div>
            <div className="pt-2">
              <a
                href={PROFILE.resumeUrl}
                download="Sathish_Kumar_K_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-full bg-[#c5ec55] px-4 py-2 text-xs font-bold text-[#0a0a0a] transition hover:bg-[#b2e035]"
              >
                <Download className="h-3.5 w-3.5" />
                Download Resume
              </a>
            </div>
          </div>
        </div>

        {/* Giant Editorial Name Watermark */}
        <div className="pointer-events-none mt-10 flex w-full select-none items-center justify-center overflow-hidden pt-2 sm:mt-14 sm:pt-4">
          <span className="block w-full whitespace-nowrap bg-gradient-to-b from-white/25 via-white/10 to-white/0 bg-clip-text text-center font-display text-[clamp(2.1rem,8.2vw,7.2rem)] font-black leading-none tracking-tighter text-transparent uppercase">
            SATHISH KUMAR K
          </span>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 pb-12 text-xs text-white/50 sm:flex-row sm:pb-0 sm:pr-44">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <p>&copy; {new Date().getFullYear()} Sathish Kumar K. All rights reserved.</p>
            <span className="text-white/20">&middot;</span>
            <span>Chennai, India</span>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#27272a] bg-[#141417] px-3.5 py-1.5 font-mono text-[11px] text-white/75 transition hover:border-[#c5ec55] hover:text-[#c5ec55] cursor-pointer"
          >
            Back to top
            <ArrowUp className="h-3 w-3" />
          </button>
        </div>
      </div>
    </footer>
  );
}
