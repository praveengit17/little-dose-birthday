export default function HeartSVG({ layer = 'full' }) {
  return (
    <svg
      viewBox="0 0 240 220"
      className={`heart-svg heart-layer-${layer}`}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="heartMainGrad" cx="38%" cy="32%" r="72%">
          <stop offset="0%" stopColor="#ffc2d6" />
          <stop offset="45%" stopColor="#ff7aa8" />
          <stop offset="85%" stopColor="#e84a80" />
          <stop offset="100%" stopColor="#cf366b" />
        </radialGradient>

        <linearGradient id="heartGlossGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.05" />
        </linearGradient>

        <linearGradient id="heartRimGrad" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#ff9ec0" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#fff0f5" stopOpacity="0.9" />
        </linearGradient>

        <filter id="heartSoftShadow" x="-20%" y="-20%" width="140%" height="145%">
          <feDropShadow dx="0" dy="14" stdDeviation="14" floodColor="#d64a7c" floodOpacity="0.32" />
        </filter>
      </defs>

      {/* Main glossy heart body */}
      {layer !== 'front-highlight' && (
        <path
          d="M120 198 C120 198 24 138 24 72 C24 38 50 14 80 14 C100 14 114 26 120 40 C126 26 140 14 160 14 C190 14 216 38 216 72 C216 138 120 198 120 198 Z"
          fill="url(#heartMainGrad)"
          stroke="url(#heartRimGrad)"
          strokeWidth="3"
          filter="url(#heartSoftShadow)"
        />
      )}

      {/* Glossy top highlights */}
      {layer !== 'back' && (
        <g>
          <path
            d="M52 68 C52 46 68 32 84 32 C92 32 98 37 98 44 C98 50 93 52 87 54 C74 58 66 68 62 82 C60 88 52 84 52 68 Z"
            fill="url(#heartGlossGrad)"
          />
          <ellipse
            cx="154"
            cy="42"
            rx="14"
            ry="6"
            transform="rotate(24 154 42)"
            fill="#ffffff"
            fillOpacity="0.48"
          />
          <circle cx="176" cy="57" r="4" fill="#ffffff" fillOpacity="0.55" />
        </g>
      )}
    </svg>
  );
}