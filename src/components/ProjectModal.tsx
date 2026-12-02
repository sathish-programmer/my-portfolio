import { CheckCircle2, ExternalLink, Github, X } from 'lucide-react';
import { useEffect } from 'react';
import { ProjectItem } from '../data/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border p-6 shadow-2xl sm:p-8"
        style={{
          backgroundColor: 'var(--card)',
          borderColor: 'var(--line)',
          color: 'var(--ink)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full border transition hover:opacity-80 cursor-pointer"
          style={{
            backgroundColor: 'var(--bg2)',
            borderColor: 'var(--line)',
            color: 'var(--ink)',
          }}
        >
          <X className="h-4 w-4" />
        </button>

        <div className="pr-10">
          <span
            className="inline-block rounded-full px-3 py-1 font-mono text-xs font-bold"
            style={{ backgroundColor: 'var(--lime)', color: 'var(--on-accent)' }}
          >
            {project.category} · {project.year}
          </span>
          <h3 id="project-modal-title" className="mt-3 font-display text-2xl font-bold">
            {project.title}
          </h3>
          <p className="mt-1 text-sm font-medium" style={{ color: 'var(--mute)' }}>
            {project.subtitle}
          </p>
        </div>

        <p className="mt-5 text-sm leading-relaxed sm:text-base" style={{ color: 'var(--mute)' }}>
          {project.description}
        </p>

        <div className="mt-6">
          <h4
            className="font-mono text-xs font-semibold uppercase tracking-wider"
            style={{ color: 'var(--mute)' }}
          >
            Architecture &amp; Key Highlights
          </h4>
          <ul className="mt-3 space-y-2.5 text-sm">
            {project.architectureHighlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--limedark)' }} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6">
          <h4
            className="font-mono text-xs font-semibold uppercase tracking-wider"
            style={{ color: 'var(--mute)' }}
          >
            Technology Stack
          </h4>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border px-3 py-1 font-mono text-xs font-medium"
                style={{
                  backgroundColor: 'var(--bg2)',
                  borderColor: 'var(--line)',
                  color: 'var(--ink)',
                }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-3 border-t pt-5" style={{ borderColor: 'var(--line)' }}>
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold transition hover:opacity-90"
              style={{ backgroundColor: 'var(--dk)', color: 'var(--bg)' }}
            >
              <Github className="h-4 w-4" />
              View Primary Repository
            </a>
          )}
          {project.extraLinks?.map((link) => (
            <a
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border px-4 py-2.5 text-xs font-semibold transition hover:opacity-80"
              style={{
                backgroundColor: 'var(--bg2)',
                borderColor: 'var(--line)',
                color: 'var(--ink)',
              }}
            >
              {link.label}
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
