import { useEffect, useState } from 'react';
import { AboutBento } from './components/AboutBento';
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
import { ProjectItem } from './data/portfolio';

export function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      const saved = localStorage.getItem('portfolio-theme');
      return saved === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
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

  return (
    <div className="flex min-h-screen flex-col">
      {/* Scroll Progress Indicator */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 z-50 h-[2.5px] transition-[width] duration-75"
        style={{ width: `${scrollProgress}%`, backgroundColor: 'var(--lime)' }}
      />

      <Navbar
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        onOpenResume={() => setResumeOpen(true)}
      />

      <main className="flex-1">
        <Hero onOpenResume={() => setResumeOpen(true)} />
        <AboutBento />
        <ServicesSection />
        <ProjectsShowcase onSelectProject={setSelectedProject} />
        <OpenSourceSection />
        <SkillsMatrix />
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
