/**
 * Editorial botanical SVG illustrations for plant cards and hero spotlight.
 * Ensures crisp, scalable artwork without relying on external image URLs.
 */
export function PlantIllustration({ type = 'monstera', className = '' }) {
  switch (type) {
    case 'succulent':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <ellipse cx="110" cy="192" rx="54" ry="10" fill="rgba(19,42,30,0.09)" />
          <path d="M68 142 L80 188 Q110 196 140 188 L152 142 Z" fill="#C96444" />
          <rect x="63" y="132" width="94" height="14" rx="7" fill="#D97857" />
          <ellipse cx="110" cy="132" rx="43" ry="6" fill="#5A3E2B" />
          {/* Jade branches & plump leaves */}
          <path d="M110 132 L110 92 M110 112 L84 88 M110 105 L136 82" stroke="#5C4D3C" strokeWidth="7" strokeLinecap="round" fill="none" />
          <ellipse cx="82" cy="84" rx="16" ry="10" transform="rotate(-25 82 84)" fill="#2D6A4F" />
          <ellipse cx="69" cy="100" rx="13" ry="8" transform="rotate(15 69 100)" fill="#40916C" />
          <ellipse cx="138" cy="78" rx="16" ry="10" transform="rotate(22 138 78)" fill="#2D6A4F" />
          <ellipse cx="146" cy="96" rx="13" ry="8" transform="rotate(-15 146 96)" fill="#52B788" />
          <ellipse cx="110" cy="68" rx="15" ry="20" fill="#40916C" />
          <ellipse cx="96" cy="74" rx="13" ry="9" transform="rotate(-35 96 74)" fill="#52B788" />
          <ellipse cx="124" cy="72" rx="13" ry="9" transform="rotate(35 124 72)" fill="#74C69D" />
        </svg>
      );

    case 'flowering':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <ellipse cx="110" cy="192" rx="54" ry="10" fill="rgba(19,42,30,0.09)" />
          <path d="M72 138 L82 188 Q110 196 138 188 L148 138 Z" fill="#E6CCB2" />
          <rect x="68" y="130" width="84" height="12" rx="6" fill="#EDE0D4" />
          <path d="M110 132 C108 100 90 82 78 64 M110 132 C112 96 132 76 144 58 M110 132 L110 54" stroke="#2D6A4F" strokeWidth="4" strokeLinecap="round" fill="none" />
          {/* Leaves */}
          <ellipse cx="88" cy="104" rx="16" ry="9" transform="rotate(-30 88 104)" fill="#40916C" />
          <ellipse cx="132" cy="100" rx="16" ry="9" transform="rotate(30 132 100)" fill="#2D6A4F" />
          <ellipse cx="95" cy="78" rx="14" ry="8" transform="rotate(-40 95 78)" fill="#52B788" />
          {/* Blossoms */}
          {[
            [78, 60, '#F4A261'],
            [110, 48, '#E76F51'],
            [144, 56, '#F4A261'],
          ].map(([cx, cy, color], idx) => (
            <g key={idx}>
              <circle cx={cx} cy={cy - 9} r="8" fill={color} />
              <circle cx={cx + 9} cy={cy - 2} r="8" fill={color} />
              <circle cx={cx + 5} cy={cy + 8} r="8" fill={color} />
              <circle cx={cx - 5} cy={cy + 8} r="8" fill={color} />
              <circle cx={cx - 9} cy={cy - 2} r="8" fill={color} />
              <circle cx={cx} cy={cy} r="5" fill="#FFF3B0" />
            </g>
          ))}
        </svg>
      );

    case 'snake':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <ellipse cx="110" cy="192" rx="52" ry="10" fill="rgba(19,42,30,0.09)" />
          <path d="M74 138 L82 188 Q110 196 138 188 L146 138 Z" fill="#264653" />
          <rect x="70" y="130" width="80" height="12" rx="6" fill="#2A5363" />
          {/* Tall sword leaves */}
          <path d="M90 132 C84 95 76 62 84 36 C92 62 98 95 98 132 Z" fill="#2D6A4F" stroke="#E9C46A" strokeWidth="2.5" />
          <path d="M104 132 C102 85 106 48 112 24 C118 48 120 85 116 132 Z" fill="#1B4332" stroke="#E9C46A" strokeWidth="2.5" />
          <path d="M120 132 C122 92 132 58 138 40 C142 64 134 98 130 132 Z" fill="#40916C" stroke="#E9C46A" strokeWidth="2.5" />
        </svg>
      );

    case 'medicinal':
    case 'aloe':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <ellipse cx="110" cy="192" rx="54" ry="10" fill="rgba(19,42,30,0.09)" />
          <path d="M70 140 L82 188 Q110 196 138 188 L150 140 Z" fill="#B5654D" />
          <rect x="65" y="130" width="90" height="13" rx="6.5" fill="#C9765B" />
          {/* Lush radial medicinal leaves */}
          <path d="M110 132 C94 102 68 84 56 66 C76 74 96 96 106 132 Z" fill="#40916C" />
          <path d="M110 132 C126 102 152 84 164 66 C144 74 124 96 114 132 Z" fill="#40916C" />
          <path d="M110 132 C98 94 86 64 88 38 C100 62 108 94 110 132 Z" fill="#2D6A4F" />
          <path d="M110 132 C122 94 134 64 132 38 C120 62 112 94 110 132 Z" fill="#52B788" />
          <path d="M110 132 C106 88 106 54 110 28 C114 54 114 88 110 132 Z" fill="#74C69D" />
        </svg>
      );

    case 'palm':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <ellipse cx="110" cy="192" rx="54" ry="10" fill="rgba(19,42,30,0.09)" />
          <path d="M72 140 L84 188 Q110 196 136 188 L148 140 Z" fill="#D4A373" />
          <rect x="68" y="132" width="84" height="12" rx="6" fill="#DFB589" />
          {/* Arching palm fronds */}
          <path d="M110 134 Q95 85 52 62" stroke="#2D6A4F" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M110 134 Q125 85 168 62" stroke="#2D6A4F" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M110 134 Q108 75 96 34" stroke="#1B4332" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M110 134 Q116 78 134 38" stroke="#40916C" strokeWidth="4" fill="none" strokeLinecap="round" />
          <ellipse cx="76" cy="76" rx="22" ry="6" transform="rotate(-28 76 76)" fill="#40916C" />
          <ellipse cx="144" cy="76" rx="22" ry="6" transform="rotate(28 144 76)" fill="#40916C" />
          <ellipse cx="100" cy="56" rx="22" ry="6" transform="rotate(-72 100 56)" fill="#2D6A4F" />
          <ellipse cx="124" cy="58" rx="22" ry="6" transform="rotate(68 124 58)" fill="#52B788" />
        </svg>
      );

    case 'monstera':
    default:
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <ellipse cx="110" cy="192" rx="54" ry="10" fill="rgba(19,42,30,0.09)" />
          {/* Ceramic pot */}
          <path d="M72 138 L82 188 Q110 196 138 188 L148 138 Z" fill="#D96B43" />
          <rect x="67" y="130" width="86" height="13" rx="6.5" fill="#E5825E" />
          {/* Stems */}
          <path d="M110 132 Q94 98 76 78 M110 132 Q126 98 146 74 M110 132 L110 58" stroke="#2D6A4F" strokeWidth="4.5" strokeLinecap="round" fill="none" />
          {/* Big Monstera leaves */}
          <path d="M74 78 C54 64 52 40 76 36 C96 34 102 60 88 80 Z" fill="#2D6A4F" />
          <path d="M148 76 C168 62 170 38 146 34 C126 32 120 58 134 78 Z" fill="#40916C" />
          <path d="M110 62 C86 52 84 22 110 18 C136 22 134 52 110 62 Z" fill="#1B4332" />
          {/* Leaf fenestrations */}
          <path d="M62 52 L74 54 M158 50 L146 52 M96 34 L106 36 M124 34 L114 36" stroke="#E6F2EA" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
  }
}
