export function FilmArtwork({ preset = 'night-drive', imageUrl = '', alt = '' }) {
  if (imageUrl) {
    return <img src={imageUrl} alt={alt} className="film-photo-img" />;
  }

  switch (preset) {
    case 'coffee':
      return (
        <svg viewBox="0 0 240 160" className="film-art-svg" aria-label={alt}>
          <defs>
            <linearGradient id="coffeeBg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1b1612" />
              <stop offset="100%" stopColor="#2e231a" />
            </linearGradient>
          </defs>
          <rect width="240" height="160" fill="url(#coffeeBg)" />
          <circle cx="178" cy="36" r="24" fill="#d4af37" opacity="0.16" />
          <path d="M98 44 Q92 32 100 22" stroke="#d9c6a5" strokeWidth="1.6" fill="none" opacity="0.45" />
          <path d="M116 42 Q123 30 114 19" stroke="#d9c6a5" strokeWidth="1.6" fill="none" opacity="0.35" />
          <path d="M132 45 Q126 34 134 25" stroke="#d9c6a5" strokeWidth="1.4" fill="none" opacity="0.3" />
          <ellipse cx="118" cy="116" rx="54" ry="12" fill="#0d0a08" opacity="0.7" />
          <path d="M84 64 H150 L142 110 Q140 118 117 118 Q94 118 92 110 Z" fill="#e6dccb" opacity="0.9" />
          <path d="M150 74 Q168 74 166 90 Q164 103 145 102" stroke="#e6dccb" strokeWidth="5" fill="none" opacity="0.85" />
          <ellipse cx="117" cy="64" rx="33" ry="7" fill="#3a2314" />
          <ellipse cx="117" cy="64" rx="26" ry="4.5" fill="#6b4226" opacity="0.65" />
          <line x1="20" y1="132" x2="220" y2="132" stroke="#d4af37" strokeOpacity="0.25" strokeWidth="1" />
        </svg>
      );
    case 'horizon':
      return (
        <svg viewBox="0 0 240 160" className="film-art-svg" aria-label={alt}>
          <defs>
            <linearGradient id="horBg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#141824" />
              <stop offset="60%" stopColor="#3c2a21" />
              <stop offset="100%" stopColor="#0f1116" />
            </linearGradient>
          </defs>
          <rect width="240" height="160" fill="url(#horBg)" />
          <circle cx="120" cy="86" r="28" fill="#d99b66" opacity="0.85" />
          <circle cx="120" cy="86" r="44" fill="#d4af37" opacity="0.16" />
          <rect x="0" y="96" width="240" height="64" fill="#0d1017" opacity="0.92" />
          <line x1="28" y1="106" x2="212" y2="106" stroke="#d99b66" strokeOpacity="0.45" strokeWidth="1.5" />
          <line x1="65" y1="115" x2="175" y2="115" stroke="#d99b66" strokeOpacity="0.3" strokeWidth="1.2" />
          <line x1="90" y1="124" x2="150" y2="124" stroke="#d99b66" strokeOpacity="0.22" strokeWidth="1" />
          <path d="M0 96 L48 80 L94 93 L142 84 L188 94 L240 82 L240 96 Z" fill="#13161f" />
        </svg>
      );
    case 'summit':
      return (
        <svg viewBox="0 0 240 160" className="film-art-svg" aria-label={alt}>
          <defs>
            <linearGradient id="sumBg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0f161d" />
              <stop offset="100%" stopColor="#1e2a34" />
            </linearGradient>
          </defs>
          <rect width="240" height="160" fill="url(#sumBg)" />
          <circle cx="52" cy="40" r="14" fill="#e8e2d5" opacity="0.82" />
          <path d="M0 132 L68 62 L114 104 L164 48 L240 124 L240 160 L0 160 Z" fill="#111820" />
          <path d="M164 48 L192 84 L164 78 L142 88 Z" fill="#d4af37" opacity="0.24" />
          <path d="M0 142 L52 96 L102 128 L152 92 L240 145 L240 160 L0 160 Z" fill="#090d12" />
          <circle cx="195" cy="30" r="1.2" fill="#e8e2d5" opacity="0.6" />
          <circle cx="145" cy="24" r="1" fill="#e8e2d5" opacity="0.5" />
          <circle cx="98" cy="34" r="1.3" fill="#e8e2d5" opacity="0.55" />
        </svg>
      );
    case 'night-drive':
    default:
      return (
        <svg viewBox="0 0 240 160" className="film-art-svg" aria-label={alt}>
          <defs>
            <linearGradient id="ndBg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0a0d14" />
              <stop offset="65%" stopColor="#171e2b" />
              <stop offset="100%" stopColor="#08090c" />
            </linearGradient>
          </defs>
          <rect width="240" height="160" fill="url(#ndBg)" />
          {/* City skyline silhouettes */}
          <rect x="18" y="64" width="18" height="44" fill="#11151f" />
          <rect x="42" y="50" width="22" height="58" fill="#0e121a" />
          <rect x="70" y="70" width="16" height="38" fill="#121722" />
          <rect x="154" y="56" width="20" height="52" fill="#0f131c" />
          <rect x="180" y="44" width="24" height="64" fill="#121722" />
          <rect x="208" y="68" width="18" height="40" fill="#0d1118" />
          {/* Bokeh city lights */}
          <circle cx="52" cy="64" r="2.2" fill="#d4af37" opacity="0.7" />
          <circle cx="192" cy="58" r="2.5" fill="#d4af37" opacity="0.75" />
          <circle cx="164" cy="72" r="2" fill="#d97746" opacity="0.65" />
          <circle cx="78" cy="82" r="1.8" fill="#d4af37" opacity="0.55" />
          {/* Highway perspective */}
          <polygon points="0,160 98,106 142,106 240,160" fill="#0b0d12" />
          <line x1="120" y1="108" x2="120" y2="160" stroke="#d4af37" strokeWidth="2" strokeDasharray="6 6" opacity="0.7" />
          {/* Tail lights */}
          <ellipse cx="106" cy="126" rx="4" ry="1.8" fill="#c53030" opacity="0.9" />
          <ellipse cx="134" cy="126" rx="4" ry="1.8" fill="#c53030" opacity="0.9" />
          <ellipse cx="106" cy="126" rx="12" ry="5" fill="#c53030" opacity="0.22" />
          <ellipse cx="134" cy="126" rx="12" ry="5" fill="#c53030" opacity="0.22" />
        </svg>
      );
  }
}
