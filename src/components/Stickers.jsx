// Decorative café stickers (inline SVG, palette-matched). Purely visual: always aria-hidden.
// Usage: <Sticker name="croissant" className="absolute right-6 top-10 w-28 rotate-[8deg]" />

const INK = '#304B5B'

const ART = {
  latte: (
    <>
      <circle cx="50" cy="52" r="44" fill="#fff" stroke="#A9D6E8" strokeWidth="3" />
      <circle cx="50" cy="52" r="37" fill="none" stroke="#A9D6E8" strokeWidth="3" strokeDasharray="1 6" strokeLinecap="round" />
      <rect x="70" y="46" width="15" height="9" rx="4.5" fill="#fff" stroke={INK} strokeWidth="2" />
      <circle cx="48" cy="50" r="26" fill="#fff" stroke={INK} strokeWidth="2" />
      <circle cx="48" cy="50" r="21" fill="#B98B66" />
      <path d="M48 63C35 53 37 41 44.5 42c2 .3 3.5 2 3.5 3.5 0-1.5 1.5-3.2 3.5-3.5C59 41 61 53 48 63Z" fill="#F3E6D3" />
      <path d="M48 47v12" stroke="#B98B66" strokeWidth="1.2" />
    </>
  ),
  croissant: (
    <g stroke="#9A6234" strokeWidth="1.6" strokeLinejoin="round">
      <ellipse cx="17" cy="66" rx="10" ry="7" transform="rotate(-50 17 66)" fill="#C98A4B" />
      <ellipse cx="83" cy="66" rx="10" ry="7" transform="rotate(50 83 66)" fill="#C98A4B" />
      <ellipse cx="29" cy="50" rx="13" ry="11" transform="rotate(-35 29 50)" fill="#DDA15E" />
      <ellipse cx="71" cy="50" rx="13" ry="11" transform="rotate(35 71 50)" fill="#DDA15E" />
      <ellipse cx="50" cy="44" rx="15" ry="14" fill="#E7B474" />
      <path d="M42 36c3 6 3 12 0 18M58 36c-3 6-3 12 0 18M26 44c4 3 6 8 5 13M74 44c-4 3-6 8-5 13" fill="none" strokeWidth="1.2" opacity=".7" />
      <path d="M44 38c3-2 7-2 10 0" fill="none" stroke="#FBE3B8" strokeWidth="2" strokeLinecap="round" />
    </g>
  ),
  flower: (
    <g stroke={INK} strokeWidth="1.4">
      <path d="M50 58C52 72 46 84 40 94M47 76c-8-2-14 0-18 5 6 2 13 1 18-5Z" fill="#B6C5A5" />
      {[0, 72, 144, 216, 288].map((r) => (
        <ellipse key={r} cx="50" cy="30" rx="11" ry="17" transform={`rotate(${r} 50 46)`} fill="#8FB8DE" />
      ))}
      <circle cx="50" cy="46" r="7" fill="#F2D58A" />
      {[0, 72, 144, 216, 288].map((r) => (
        <path key={r} d="M50 38V24" transform={`rotate(${r} 50 46)`} stroke="#fff" strokeWidth="1.3" strokeLinecap="round" opacity=".7" />
      ))}
    </g>
  ),
  moka: (
    <g stroke="#4E5F68" strokeWidth="1.8" strokeLinejoin="round">
      <path d="M68 30c14 0 16 18 4 22" fill="none" stroke={INK} strokeWidth="6" strokeLinecap="round" />
      <path d="M33 25l-9-3 9 9Z" fill="#C9D2D6" />
      <path d="M50 8c4 0 6 3 6 6H44c0-3 2-6 6-6Z" fill={INK} />
      <path d="M33 16h34l-5 32H38Z" fill="#DDE3E6" />
      <path d="M45 16l-2 32M55 16l2 32" fill="none" opacity=".5" />
      <path d="M36 48h28v5H36Z" fill="#B7C2C7" />
      <path d="M38 53h24l8 37H30Z" fill="#DDE3E6" />
      <path d="M45 53l-3 37M55 53l3 37" fill="none" opacity=".5" />
      <path d="M41 58l-2 26" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" opacity=".8" />
    </g>
  ),
  jam: (
    <g stroke={INK} strokeWidth="1.6" strokeLinejoin="round">
      <rect x="26" y="30" width="48" height="60" rx="9" fill="#B8434A" />
      <path d="M33 38c-2 12-2 34 0 46" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".45" fill="none" />
      <rect x="31" y="50" width="38" height="24" rx="3" fill="#F8F8F3" />
      <text x="50" y="66" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="13" fill={INK} stroke="none">jam</text>
      <path d="M20 30c4-12 56-12 60 0l-4 7c-14 4-38 4-52 0Z" fill="#fff" />
      <path d="M30 20v15M40 18v18M50 17v19M60 18v18M70 20v15M22 27h56M24 33h52" stroke="#A9D6E8" strokeWidth="3" fill="none" />
      <path d="M20 30c4-12 56-12 60 0l-4 7c-14 4-38 4-52 0Z" fill="none" />
      <path d="M24 37c8 3 44 3 52 0" stroke="#D9A58D" strokeWidth="2.5" fill="none" />
    </g>
  ),
  chair: (
    <g strokeLinecap="round" strokeLinejoin="round">
      <defs>
        <pattern id="stk-check" width="8" height="8" patternUnits="userSpaceOnUse">
          <rect width="8" height="8" fill="#fff" /><rect width="4" height="4" fill="#6F9CC9" /><rect x="4" y="4" width="4" height="4" fill="#6F9CC9" />
        </pattern>
      </defs>
      <path d="M28 62 23 94M72 62l5 32M40 62l2 28M60 62l-2 28M25 80h50" stroke="#B98B66" strokeWidth="3.5" fill="none" />
      <path d="M33 50V24c0-14 34-14 34 0v26" stroke="#B98B66" strokeWidth="4" fill="url(#stk-check)" />
      <path d="M22 52h56l-5 10H27Z" fill="url(#stk-check)" stroke="#B98B66" strokeWidth="3" />
      <path d="M30 30h4M66 30h4M29 74h4M67 74h4" stroke={INK} strokeWidth="3" />
    </g>
  ),
  pitcher: (
    <g stroke={INK} strokeWidth="1.8" strokeLinejoin="round">
      <path d="M66 38c16-2 16 30 0 32" fill="none" strokeWidth="5" stroke="#fff" />
      <path d="M66 38c16-2 16 30 0 32" fill="none" />
      <path d="M34 18h32l-2 10c9 12 11 36 5 60H31c-6-24-4-48 5-60Z" fill="#fff" />
      <path d="M34 18l-10-5 4 9" fill="#fff" />
      <path d="M36 28h28" stroke="#A9D6E8" strokeWidth="3" />
      <path d="M33 82h34" stroke="#A9D6E8" strokeWidth="3" />
      <text x="50" y="64" textAnchor="middle" fontFamily="Cormorant Garamond, serif" fontSize="8.5" letterSpacing=".5" fill="#5A86B5" stroke="none">PANTRY</text>
      <text x="50" y="75" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="9" fill="#5A86B5" stroke="none">fresh milk</text>
    </g>
  ),
  sugar: (
    <g stroke={INK} strokeWidth="1.8" strokeLinejoin="round">
      <path d="M24 46c-8 0-8 14 2 14M76 46c8 0 8 14-2 14" fill="none" />
      <path d="M24 40h52l-4 38c-2 10-42 10-44 0Z" fill="#fff" />
      <path d="M27 50h46M29 72h42" stroke="#A9D6E8" strokeWidth="3" />
      <text x="50" y="65" textAnchor="middle" fontFamily="Cormorant Garamond, serif" fontSize="9.5" letterSpacing="1" fill="#5A86B5" stroke="none">SUGAR</text>
      <path d="M22 40c2-14 54-14 56 0Z" fill="#fff" />
      <circle cx="50" cy="24" r="5" fill="#A9D6E8" />
    </g>
  ),
  newspaper: (
    <g strokeLinecap="round">
      <rect x="18" y="8" width="64" height="84" rx="1.5" fill="#F4EFE6" stroke="#8E8678" strokeWidth="1.5" />
      <text x="50" y="22" textAnchor="middle" fontFamily="Cormorant Garamond, serif" fontStyle="italic" fontSize="11" fill="#333A38">The Daily Brew</text>
      <path d="M23 26h54M23 28h54" stroke="#333A38" strokeWidth=".8" />
      <rect x="23" y="33" width="30" height="24" fill="#C7B9A6" />
      <path d="M26 54l8-10 6 6 5-4 6 8" stroke="#8E8678" strokeWidth="1.2" fill="none" />
      <path d="M57 35h20M57 40h20M57 45h20M57 50h16M57 55h20M23 63h54M23 68h54M23 73h40M23 79h54M23 84h48" stroke="#8E8678" strokeWidth="1.6" />
    </g>
  ),
  vase: (
    <g stroke={INK} strokeWidth="1.4">
      <path d="M44 60 38 40M50 60V36M56 60l7-22" stroke="#7E9470" strokeWidth="2" fill="none" />
      {[[34, 34, '#8FB8DE'], [46, 26, '#fff'], [58, 30, '#8FB8DE'], [66, 38, '#fff'], [40, 42, '#fff'], [52, 40, '#8FB8DE'], [30, 46, '#8FB8DE']].map(([x, y, c]) => (
        <g key={`${x}${y}`}>
          <circle cx={x} cy={y} r="9" fill={c} />
          <circle cx={x} cy={y} r="2.2" fill="#F2D58A" stroke="none" />
        </g>
      ))}
      <path d="M38 58h24c2 8 6 12 6 20 0 10-8 14-18 14s-18-4-18-14c0-8 4-12 6-20Z" fill="#fff" />
      <path d="M33 74h34" stroke="#A9D6E8" strokeWidth="3" />
      <path d="M38 80h24" stroke="#A9D6E8" strokeWidth="1.5" strokeDasharray="1 4" strokeLinecap="round" />
    </g>
  ),
  cake: (
    <g stroke="#9A6234" strokeWidth="1.4" strokeLinejoin="round">
      <ellipse cx="52" cy="84" rx="42" ry="10" fill="#fff" stroke="#A9D6E8" strokeWidth="2.5" />
      <path d="M16 50 24 64v24l-8-12Z" fill="#E7C48D" />
      <path d="M24 64 86 48v24L24 88Z" fill="#F1D3A1" />
      <path d="M24 72 86 56M24 80 86 64" stroke="#fff" strokeWidth="3.5" />
      <path d="M24 76 86 60" stroke="#C9545C" strokeWidth="2.5" />
      <path d="M16 50 76 36l10 12-62 16Z" fill="#FBF3E4" />
      <path d="M52 32c-7 0-9 10-1 13 8-1 9-12 1-13Z" fill="#C9545C" stroke="#9E3A41" />
      <path d="M48 32c2-4 6-4 8 0" stroke="#7E9470" strokeWidth="2" fill="none" />
    </g>
  ),
  chalkboard: (
    <g strokeLinecap="round">
      <path d="M26 92 38 20M74 92 62 20" stroke="#9A6E4C" strokeWidth="4" />
      <rect x="22" y="14" width="56" height="62" rx="4" fill="#B98B66" stroke="#8A5F3F" strokeWidth="1.5" />
      <rect x="27" y="19" width="46" height="52" rx="2" fill="#2F3A36" />
      <g fontFamily="Caveat, cursive" fill="#F8F8F3" textAnchor="middle">
        <text x="50" y="38" fontSize="12">good food</text>
        <text x="50" y="54" fontSize="12">good mood</text>
        <text x="50" y="66" fontSize="10" fill="#D9A58D">♡</text>
      </g>
    </g>
  ),
}

export default function Sticker({ name, className = '' }) {
  return (
    <svg viewBox="0 0 100 100" className={`sticker pointer-events-auto ${className}`} aria-hidden="true" focusable="false">
      {ART[name]}
    </svg>
  )
}
