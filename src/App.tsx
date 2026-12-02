import { useEffect, useState } from 'react';
import { AboutBento } from './components/AboutBento';
import { ArchitectureSection } from './components/ArchitectureSection';
import { ContactSection } from './components/ContactSection';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { OpenSourceSection } from './components/OpenSourceSection';
import { PortfolioChatbot } from './components/PortfolioChatbot';
import { ProjectEstimator } from './components/ProjectEstimator';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsShowcase } from './components/ProjectsShowcase';
import { ResumeModal } from './components/ResumeModal';
import { ServicesSection } from './components/ServicesSection';
import { SkillsMatrix } from './components/SkillsMatrix';
import { TechMarquee } from './components/TechMarquee';
import { ProjectItem } from './data/portfolio';

export function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      const saved = localStorage.getItem('portfolio-theme');
      if (saved === 'dark' || saved === 'light') return saved;
      return window.matchMedia?.('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('portfolio-theme', theme);
    } catch {
      // Ignore storage failures
    }
  }, [theme]);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - doc.clientHeight;
      setScrollProgress(scrollable > 0 ? Math.min(100, (window.scrollY / scrollable) * 100) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Scroll-reveal for every top-level section
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('main > section:not(#hero)'));
    els.forEach((el) => el.classList.add('reveal'));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible');
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Cursor-following spotlight for any `.spot` card
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const card = (e.target as HTMLElement | null)?.closest?.<HTMLElement>('.spot');
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  return (
    <div className="flex min-h-screen flex-col">
      <div className="ambient" aria-hidden="true">
        <div className="ambient-blob ambient-blob--a" />
        <div className="ambient-blob ambient-blob--b" />
        <div className="ambient-blob ambient-blob--c" />
      </div>

      {/* Scroll Progress Indicator */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 z-50 h-[2px] transition-[width] duration-75"
        style={{ width: `${scrollProgress}%`, background: 'linear-gradient(90deg, var(--lime), var(--cyan))' }}
      />

      <Navbar
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        onOpenResume={() => setResumeOpen(true)}
      />

      <main className="flex-1">
        <Hero onOpenResume={() => setResumeOpen(true)} />
        <TechMarquee />
        <AboutBento />
        <ProjectsShowcase onSelectProject={setSelectedProject} />
        <ArchitectureSection />
        <SkillsMatrix />
        <ServicesSection />
        <OpenSourceSection />
        <ExperienceTimeline />
        <ProjectEstimator />
        <ContactSection />
      </main>

      <Footer onOpenResume={() => setResumeOpen(true)} />

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      <PortfolioChatbot onOpenResume={() => setResumeOpen(true)} />
    </div>
  );
}

export default App;
