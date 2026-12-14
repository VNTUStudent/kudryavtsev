export function ShahedSprite() {
  return (
    <svg viewBox="0 0 200 110" className="block h-auto w-full overflow-visible">
      <ellipse cx="192" cy="55" rx="22" ry="12" fill="#ff7a1a" opacity="0.16" />
      <ellipse cx="190" cy="55" rx="11" ry="6" fill="#ffb347" opacity="0.28" />
      <polygon
        points="50,52 160,5 180,5 184,52"
        fill="#4b5159"
        stroke="#2b2f34"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <polygon
        points="50,58 160,105 180,105 184,58"
        fill="#3c4148"
        stroke="#2b2f34"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <rect x="160" y="1" width="22" height="7" rx="2" fill="#2e3238" />
      <rect x="160" y="102" width="22" height="7" rx="2" fill="#2e3238" />
      <line x1="84" y1="50" x2="164" y2="12" stroke="#5f666f" strokeWidth="1.5" />
      <line x1="84" y1="60" x2="164" y2="98" stroke="#4f555d" strokeWidth="1.5" />
      <path
        d="M2 55 Q22 48 58 47 L186 48 L186 62 L58 63 Q22 62 2 55 Z"
        fill="#565d66"
        stroke="#2b2f34"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M2 55 Q22 48 58 47 L58 63 Q22 62 2 55 Z" fill="#6e757f" />
      <line x1="58" y1="47" x2="58" y2="63" stroke="#2b2f34" strokeWidth="1.5" />
      <rect x="120" y="47" width="3" height="16" fill="#3a4047" />
      <rect x="186" y="49" width="9" height="12" rx="3" fill="#2b2f34" />
      <ellipse
        cx="198"
        cy="55"
        rx="2.5"
        ry="16"
        fill="#d9dde3"
        opacity="0.5"
        className="shahed-propeller"
      />
    </svg>
  )
}
