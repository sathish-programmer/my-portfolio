interface DeveloperAvatarProps {
  size?: 'sm' | 'lg';
}

export function DeveloperAvatar({ size = 'lg' }: DeveloperAvatarProps) {
  const isSmall = size === 'sm';

  return (
    <div
      className={`relative shrink-0 select-none ${
        isSmall ? 'h-11 w-11' : 'h-24 w-24'
      }`}
      aria-label="Animated developer avatar"
    >
      {/* Animated Orbital Glow Ring */}
      <div
        aria-hidden="true"
        className={`avatar-ring absolute inset-0 rounded-2xl ${
          isSmall ? 'rounded-full' : 'rounded-2xl'
        }`}
      />

      <div
        className={`relative flex h-full w-full items-center justify-center overflow-hidden border bg-[#0e1015] ${
          isSmall ? 'rounded-full border-white/20' : 'rounded-2xl border-[#c5ec55]/50 shadow-lg'
        }`}
      >
        <svg
          viewBox="0 0 120 120"
          className="h-full w-full"
          role="img"
          aria-label="Modern stylized developer avatar"
        >
          <defs>
            <radialGradient id="avatarGlow" cx="50%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#c5ec55" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#09090b" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="hoodieGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1f2937" />
              <stop offset="100%" stopColor="#09090b" />
            </linearGradient>
          </defs>

          {/* Background + Radial Glow */}
          <rect width="120" height="120" fill="#0d1117" />
          <rect width="120" height="120" fill="url(#avatarGlow)" />

          {/* Subtle Grid Lines */}
          <path
            d="M0 30 H120 M0 60 H120 M0 90 H120 M30 0 V120 M60 0 V120 M90 0 V120"
            stroke="#ffffff"
            strokeOpacity="0.05"
            strokeWidth="1"
          />

          {/* Floating Code Accents (hidden in small avatar for crispness) */}
          {!isSmall && (
            <g className="avatar-float">
              <rect x="10" y="16" width="24" height="14" rx="5" fill="#18181b" stroke="#c5ec55" strokeWidth="1" />
              <text x="22" y="26" textAnchor="middle" fill="#c5ec55" fontSize="8" fontFamily="monospace" fontWeight="700">
                &lt;/&gt;
              </text>
              <rect x="86" y="20" width="22" height="14" rx="5" fill="#18181b" stroke="#38bdf8" strokeWidth="1" />
              <text x="97" y="30" textAnchor="middle" fill="#38bdf8" fontSize="8" fontFamily="monospace" fontWeight="700">
                {'{ }'}
              </text>
            </g>
          )}

          {/* Shoulders / Hoodie */}
          <path
            d="M22 120 C24 93, 40 84, 60 84 C80 84, 96 93, 98 120 Z"
            fill="url(#hoodieGrad)"
            stroke="#c5ec55"
            strokeOpacity="0.45"
            strokeWidth="1.5"
          />
          {/* Hoodie Zip Accent */}
          <line x1="60" y1="88" x2="60" y2="120" stroke="#c5ec55" strokeWidth="2" strokeOpacity="0.7" />

          {/* Neck */}
          <rect x="53" y="72" width="14" height="16" rx="6" fill="#e2b493" />

          {/* Head */}
          <g className="avatar-head">
            <rect x="40" y="34" width="40" height="44" rx="18" fill="#f1c5a5" />

            {/* Stylized Hair */}
            <path
              d="M38 50 C38 30, 50 24, 62 24 C74 24, 83 31, 82 48 C79 39, 72 35, 60 35 C49 35, 42 40, 38 50 Z"
              fill="#111827"
            />
            <path
              d="M44 33 C52 25, 68 24, 77 32"
              stroke="#c5ec55"
              strokeOpacity="0.45"
              strokeWidth="1.5"
              fill="none"
              strokeLinecap="round"
            />

            {/* Modern Tech Glasses */}
            <rect x="43" y="48" width="14" height="10" rx="3" fill="#09090b" stroke="#c5ec55" strokeWidth="1.6" />
            <rect x="63" y="48" width="14" height="10" rx="3" fill="#09090b" stroke="#c5ec55" strokeWidth="1.6" />
            <line x1="57" y1="52" x2="63" y2="52" stroke="#c5ec55" strokeWidth="1.6" />

            {/* Subtle Eye Reflection / Blink */}
            <line x1="46" y1="53" x2="50" y2="51" stroke="#c5ec55" strokeWidth="1.3" strokeLinecap="round" />
            <line x1="66" y1="53" x2="70" y2="51" stroke="#c5ec55" strokeWidth="1.3" strokeLinecap="round" />

            {/* Confident Smile */}
            <path
              d="M54 66 Q60 70 66 66"
              stroke="#7c4a33"
              strokeWidth="1.8"
              fill="none"
              strokeLinecap="round"
            />
          </g>
        </svg>
      </div>

      {/* Live Online Status Dot */}
      {!isSmall && (
        <span
          aria-hidden="true"
          className="absolute -right-1 -bottom-1 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#0a0a0a] bg-[#c5ec55]"
        >
          <span className="h-1.5 w-1.5 animate-ping rounded-full bg-[#0a0a0a]" />
        </span>
      )}
    </div>
  );
}
