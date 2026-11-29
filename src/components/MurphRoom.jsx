// Murph's bedroom, seen through the back of the bookshelf.
// Drawn with SVG: dusty window light, the bed, a lamp and a small model lander on the floor.
function MurphRoom() {
  return (
    <svg
      viewBox="0 0 1000 500"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 h-full w-full"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3a2c20" />
          <stop offset="100%" stopColor="#1c150f" />
        </linearGradient>
        <linearGradient id="beam" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f6d6a8" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#f6d6a8" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="lamp" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#ffd9a0" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#ffd9a0" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* wall and floor */}
      <rect width="1000" height="500" fill="url(#wall)" />
      <rect y="400" width="1000" height="100" fill="#140f0b" />

      {/* window with dust light coming in */}
      <rect x="120" y="70" width="170" height="190" fill="#c9a979" opacity="0.55" />
      <line x1="205" y1="70" x2="205" y2="260" stroke="#2a2018" strokeWidth="6" />
      <line x1="120" y1="165" x2="290" y2="165" stroke="#2a2018" strokeWidth="6" />
      <polygon points="120,70 290,70 620,500 300,500" fill="url(#beam)" className="dust-beam" />

      {/* the bed */}
      <rect x="600" y="300" width="330" height="80" rx="8" fill="#5b4632" />
      <rect x="600" y="280" width="330" height="40" rx="14" fill="#8c7a62" />
      <rect x="615" y="262" width="80" height="30" rx="10" fill="#d9c9ad" />
      <rect x="590" y="230" width="18" height="170" fill="#3a2a1c" />
      <rect x="922" y="260" width="18" height="140" fill="#3a2a1c" />

      {/* lamp on a small table */}
      <circle cx="530" cy="250" r="90" fill="url(#lamp)" />
      <rect x="505" y="300" width="50" height="100" fill="#2e2219" />
      <rect x="526" y="255" width="8" height="45" fill="#2e2219" />
      <polygon points="508,258 552,258 542,228 518,228" fill="#e8c48e" />

      {/* small model of a lander on the floor */}
      <polygon points="350,420 380,385 410,420" fill="#7d8790" />
      <rect x="372" y="420" width="16" height="10" fill="#5a636b" />
    </svg>
  );
}

export default MurphRoom;
