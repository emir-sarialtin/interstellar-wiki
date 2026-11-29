// A lost astronaut drifting slowly in empty space, drawn with SVG.
// Used on the error pages. "size" is the width in pixels.
function FloatingAstronaut({ size = 180 }) {
  return (
    <div className="drift mx-auto" style={{ width: size }} aria-hidden="true">
      <svg viewBox="0 0 200 240" className="h-auto w-full">
        <defs>
          <linearGradient id="suit" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f1eee8" />
            <stop offset="100%" stopColor="#a9a49b" />
          </linearGradient>
          <linearGradient id="visor" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#3a3226" />
            <stop offset="60%" stopColor="#14110d" />
            <stop offset="100%" stopColor="#6b5326" />
          </linearGradient>
        </defs>

        {/* the safety line, cut and floating away */}
        <path
          d="M150 150 C 185 165, 175 210, 195 235"
          stroke="#a7adb8"
          strokeWidth="2"
          fill="none"
          strokeDasharray="4 4"
        />

        {/* backpack */}
        <rect x="58" y="70" width="84" height="90" rx="14" fill="#8f8a81" />

        {/* legs */}
        <rect x="70" y="150" width="24" height="62" rx="11" fill="url(#suit)" transform="rotate(8 82 150)" />
        <rect x="106" y="150" width="24" height="62" rx="11" fill="url(#suit)" transform="rotate(-14 118 150)" />
        <rect x="66" y="200" width="30" height="16" rx="7" fill="#7d7870" transform="rotate(8 82 150)" />
        <rect x="104" y="200" width="30" height="16" rx="7" fill="#7d7870" transform="rotate(-14 118 150)" />

        {/* arms, one waving */}
        <rect x="38" y="92" width="22" height="58" rx="11" fill="url(#suit)" transform="rotate(28 49 96)" />
        <rect x="140" y="64" width="22" height="58" rx="11" fill="url(#suit)" transform="rotate(-40 151 118)" />
        <circle cx="30" cy="146" r="10" fill="#d7d2c8" />
        <circle cx="181" cy="78" r="10" fill="#d7d2c8" />

        {/* body */}
        <rect x="62" y="84" width="76" height="78" rx="20" fill="url(#suit)" />
        <rect x="84" y="104" width="32" height="22" rx="4" fill="#5d6670" />
        <circle cx="92" cy="115" r="3" fill="#f2a65a" />
        <circle cx="102" cy="115" r="3" fill="#b9d7ea" />
        <circle cx="110" cy="115" r="2" fill="#e5736b" />

        {/* helmet with a gold visor and a small reflection */}
        <circle cx="100" cy="58" r="40" fill="url(#suit)" />
        <ellipse cx="100" cy="60" rx="29" ry="25" fill="url(#visor)" />
        <path
          d="M80 50 Q 88 40, 102 40"
          stroke="rgba(255,255,255,0.55)"
          strokeWidth="4"
          fill="none"
          strokeLinecap="round"
        />
        <circle cx="62" cy="58" r="4" fill="#f2a65a" />
        <circle cx="138" cy="58" r="4" fill="#f2a65a" />
      </svg>
    </div>
  );
}

export default FloatingAstronaut;
