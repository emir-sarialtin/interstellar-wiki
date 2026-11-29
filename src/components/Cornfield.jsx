// Cornfield silhouette drawn with SVG for the Earth part of the home page.
// I draw three rows of stalks. The back rows are smaller and lighter, so it looks deep.
function Stalk({ x, height, color }) {
  return (
    <g className="sway" style={{ animationDelay: `${(x % 7) * 0.3}s` }}>
      <line x1={x} y1="200" x2={x} y2={200 - height} stroke={color} strokeWidth="2" />
      {/* two leaves on each stalk */}
      <path d={`M${x} ${200 - height * 0.5} q 10 -6 16 2`} stroke={color} strokeWidth="2" fill="none" />
      <path d={`M${x} ${200 - height * 0.7} q -10 -6 -16 2`} stroke={color} strokeWidth="2" fill="none" />
    </g>
  );
}

function Cornfield() {
  const rows = [
    { gap: 14, base: 40, color: "#3b3a30" },
    { gap: 18, base: 70, color: "#262620" },
    { gap: 22, base: 110, color: "#15150f" },
  ];

  return (
    <svg
      viewBox="0 0 1000 200"
      preserveAspectRatio="none"
      className="absolute bottom-0 left-0 h-[35vh] w-full"
      aria-hidden="true"
    >
      {rows.map((row, rowIndex) => {
        const stalks = [];
        for (let x = rowIndex * 5; x < 1000; x += row.gap) {
          // small change in height for each stalk so the field is not flat
          const height = row.base + ((x * 7) % 20);
          stalks.push(<Stalk key={x} x={x} height={height} color={row.color} />);
        }
        return <g key={rowIndex}>{stalks}</g>;
      })}
      <rect x="0" y="195" width="1000" height="5" fill="#15150f" />
    </svg>
  );
}

export default Cornfield;
