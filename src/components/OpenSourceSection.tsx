import { Check, Copy, ExternalLink, Package } from 'lucide-react';
import { useState } from 'react';
import { OPEN_SOURCE_PACKAGES } from '../data/portfolio';

export function OpenSourceSection() {
  const [copiedPkg, setCopiedPkg] = useState<string | null>(null);

  const handleCopy = async (pkgName: string, command: string) => {
    try {
      await navigator.clipboard.writeText(command);
      setCopiedPkg(pkgName);
      window.setTimeout(() => setCopiedPkg(null), 1800);
    } catch {
      // Clipboard API may be restricted in non-HTTPS contexts
    }
  };

  return (
    <section
      id="open-source"
      className="border-y py-16 sm:py-20"
      style={{
        backgroundColor: 'var(--band)',
        borderColor: 'var(--line)',
      }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p
            className="font-mono text-xs font-semibold uppercase tracking-widest"
            style={{ color: 'var(--limedark)' }}
          >
            // OPEN SOURCE &amp; TOOLKIT
          </p>
          <h2
            className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl"
            style={{ color: 'var(--ink)' }}
          >
            Published npm Packages &amp; CLI Tools
          </h2>
          <p className="mt-2.5 text-sm sm:text-base" style={{ color: 'var(--mute)' }}>
            Lightweight developer utilities authored and published on npm and GitHub.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {OPEN_SOURCE_PACKAGES.map((pkg) => {
            const isCopied = copiedPkg === pkg.name;
            return (
              <div
                key={pkg.name}
                className="flex flex-col justify-between rounded-3xl border p-6"
                style={{
                  backgroundColor: 'var(--card)',
                  borderColor: 'var(--line)',
                }}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className="inline-flex h-10 w-10 items-center justify-center rounded-xl"
                      style={{ backgroundColor: 'var(--lime)', color: '#0a0a0a' }}
                    >
                      <Package className="h-5 w-5" />
                    </span>
                    <span
                      className="rounded-full border px-2.5 py-0.5 font-mono text-[11px]"
                      style={{
                        backgroundColor: 'var(--bg2)',
                        borderColor: 'var(--line)',
                        color: 'var(--mute)',
                      }}
                    >
                      {pkg.language}
                    </span>
                  </div>

                  <h3 className="mt-4 font-mono text-lg font-bold" style={{ color: 'var(--ink)' }}>
                    {pkg.name}
                  </h3>
                  <p className="mt-1 text-xs font-semibold" style={{ color: 'var(--limedark)' }}>
                    {pkg.tagline}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--mute)' }}>
                    {pkg.description}
                  </p>

                  <ul className="mt-4 space-y-1.5 text-xs" style={{ color: 'var(--mute)' }}>
                    {pkg.highlights.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{ backgroundColor: 'var(--limedark)' }}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 space-y-3">
                  <div
                    className="flex items-center justify-between gap-2 rounded-xl border px-3 py-2 font-mono text-xs"
                    style={{
                      backgroundColor: 'var(--bg)',
                      borderColor: 'var(--line)',
                      color: 'var(--ink)',
                    }}
                  >
                    <code className="truncate">{pkg.installCmd}</code>
                    <button
                      type="button"
                      onClick={() => handleCopy(pkg.name, pkg.installCmd)}
                      aria-label={`Copy install command for ${pkg.name}`}
                      className="shrink-0 rounded-lg p-1 transition hover:opacity-75 cursor-pointer"
                    >
                      {isCopied ? (
                        <Check className="h-3.5 w-3.5" style={{ color: 'var(--limedark)' }} />
                      ) : (
                        <Copy className="h-3.5 w-3.5" style={{ color: 'var(--mute)' }} />
                      )}
                    </button>
                  </div>

                  <a
                    href={pkg.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold hover:underline"
                    style={{ color: 'var(--ink)' }}
                  >
                    Inspect on GitHub
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
