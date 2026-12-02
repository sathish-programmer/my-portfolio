import type { ReactNode } from 'react';

type Props = {
  index: string;
  eyebrow: string;
  title: ReactNode;
  /** Second half of the headline, rendered in a muted tone. */
  muted?: ReactNode;
};

/** Shared section heading: numbered eyebrow + two-tone headline. */
export function SectionHeader({ index, eyebrow, title, muted }: Props) {
  return (
    <>
      <p className="section-eyebrow">
        <span className="section-eyebrow-index">{index}</span>
        <span className="section-eyebrow-rule" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2 className="section-title mt-4 font-display">
        <span style={{ color: 'var(--ink)' }}>{title}</span>
        {muted && (
          <>
            {' '}
            <span style={{ color: 'var(--mute)' }}>{muted}</span>
          </>
        )}
      </h2>
    </>
  );
}
