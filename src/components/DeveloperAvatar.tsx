import { useState } from 'react';
import { PROFILE } from '../data/portfolio';

interface DeveloperAvatarProps {
  size?: 'xs' | 'sm' | 'lg';
}

const SIZES = {
  xs: { box: 'h-8 w-8', text: 'text-[11px]', ring: 1.5, radius: 'rounded-full' },
  sm: { box: 'h-10 w-10', text: 'text-xs', ring: 2, radius: 'rounded-full' },
  lg: { box: 'h-24 w-24', text: 'text-3xl', ring: 2.5, radius: 'rounded-[1.6rem]' },
} as const;

/**
 * Monogram avatar with a slowly rotating gradient ring.
 * If PROFILE.photoUrl is set (and loads), the photo replaces the monogram.
 */
export function DeveloperAvatar({ size = 'lg' }: DeveloperAvatarProps) {
  const s = SIZES[size];
  const [photoOk, setPhotoOk] = useState(Boolean(PROFILE.photoUrl));
  const initials = PROFILE.name
    .split(' ')
    .filter((w) => w.length > 1)
    .slice(0, 2)
    .map((w) => w[0])
    .join('');

  return (
    <div className={`relative shrink-0 select-none ${s.box}`} role="img" aria-label={`${PROFILE.name} avatar`}>
      {/* Rotating gradient ring */}
      <div aria-hidden="true" className={`absolute inset-0 overflow-hidden ${s.radius}`}>
        <div className="avatar-ring absolute inset-[-50%]" />
      </div>

      {/* Inner tile */}
      <div
        className={`absolute overflow-hidden ${s.radius} bg-[#0b0d12]`}
        style={{ inset: s.ring }}
      >
        {photoOk ? (
          <img
            src={PROFILE.photoUrl}
            alt=""
            className="h-full w-full object-cover"
            onError={() => setPhotoOk(false)}
          />
        ) : (
          <div className="relative flex h-full w-full items-center justify-center">
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(80% 80% at 30% 20%, rgba(197,236,85,0.28), transparent 60%), radial-gradient(70% 70% at 90% 100%, rgba(34,211,238,0.22), transparent 60%)',
              }}
            />
            {size === 'lg' && (
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-60"
                style={{
                  backgroundImage:
                    'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)',
                  backgroundSize: '12px 12px',
                }}
              />
            )}
            <span
              className={`relative font-display font-bold tracking-tight ${s.text}`}
              style={{
                background: 'linear-gradient(135deg, #ffffff 10%, #c5ec55 55%, #22d3ee 100%)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                color: 'transparent',
              }}
            >
              {initials}
            </span>
            {size === 'lg' && (
              <span className="absolute bottom-2 font-mono text-[9px] tracking-widest text-white/40">&lt;/dev&gt;</span>
            )}
          </div>
        )}
      </div>

      {size === 'lg' && (
        <span
          aria-hidden="true"
          className="absolute -right-1 -bottom-1 flex h-5 w-5 items-center justify-center rounded-full border-[3px]"
          style={{ backgroundColor: '#22c55e', borderColor: 'var(--card-solid)' }}
        >
          <span className="h-1.5 w-1.5 animate-ping rounded-full bg-white/80" />
        </span>
      )}
    </div>
  );
}
