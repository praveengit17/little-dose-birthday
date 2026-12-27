export default function SyringeSVG() {
  return (
    <svg
      viewBox="0 0 90 170"
      className="syringe-svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="barrelGlass" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="35%" stopColor="#fff4f8" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#f5dce6" stopOpacity="0.92" />
        </linearGradient>
        <linearGradient id="pinkSerum" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#ffa8c7" />
          <stop offset="50%" stopColor="#ff6b9e" />
          <stop offset="100%" stopColor="#e6457e" />
        </linearGradient>
        <linearGradient id="needleMetal" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#d9e0e8" />
          <stop offset="50%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#9aa7b8" />
        </linearGradient>
        <filter id="syringeShadow" x="-30%" y="-15%" width="160%" height="140%">
          <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#b83b68" floodOpacity="0.24" />
        </filter>
      </defs>

      <g filter="url(#syringeShadow)">
        {/* Needle */}
        <path
          d="M42 36 L45 4 L48 36 Z"
          fill="url(#needleMetal)"
          stroke="#8a96a6"
          strokeWidth="0.8"
          strokeLinejoin="round"
        />

        {/* Needle hub */}
        <path
          d="M36 48 L39 36 L51 36 L54 48 Z"
          fill="#ff9ec0"
          stroke="#c93b6b"
          strokeWidth="2"
          strokeLinejoin="round"
        />

        {/* Barrel */}
        <rect
          x="27"
          y="48"
          width="36"
          height="74"
          rx="10"
          fill="url(#barrelGlass)"
          stroke="#c93b6b"
          strokeWidth="2.5"
        />

        {/* Serum inside barrel */}
        <rect
          x="31"
          y="64"
          width="28"
          height="50"
          rx="6"
          fill="url(#pinkSerum)"
        />

        {/* Cute tiny heart inside the serum */}
        <path
          d="M45 96 C45 96 36 89 36 83 C36 79 39 77 42 77 C43.8 77 45 78.5 45 80 C45 78.5 46.2 77 48 77 C51 77 54 79 54 83 C54 89 45 96 45 96 Z"
          fill="#fff0f5"
          fillOpacity="0.9"
        />

        {/* Glass shine */}
        <rect
          x="32"
          y="53"
          width="5"
          height="63"
          rx="2.5"
          fill="#ffffff"
          fillOpacity="0.65"
        />

        {/* Measurement ticks */}
        <g stroke="#c93b6b" strokeWidth="1.8" strokeLinecap="round" strokeOpacity="0.65">
          <line x1="50" y1="62" x2="59" y2="62" />
          <line x1="53" y1="74" x2="59" y2="74" />
          <line x1="50" y1="86" x2="59" y2="86" />
          <line x1="53" y1="98" x2="59" y2="98" />
          <line x1="50" y1="110" x2="59" y2="110" />
        </g>

        {/* Finger flange */}
        <rect
          x="16"
          y="120"
          width="58"
          height="10"
          rx="5"
          fill="#ffd1e0"
          stroke="#c93b6b"
          strokeWidth="2.5"
        />

        {/* Plunger rod */}
        <rect
          x="39"
          y="130"
          width="12"
          height="24"
          rx="3"
          fill="#ffe6ee"
          stroke="#c93b6b"
          strokeWidth="2.2"
        />

        {/* Plunger thumb pad */}
        <rect
          x="26"
          y="152"
          width="38"
          height="11"
          rx="5.5"
          fill="#ff8ab3"
          stroke="#c93b6b"
          strokeWidth="2.5"
        />
      </g>
    </svg>
  );
}