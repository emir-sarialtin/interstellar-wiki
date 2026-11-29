import { useState } from "react";

// Wraps a card and tilts it in 3D towards the mouse.
// A soft light also follows the mouse over the card.
function TiltCard({ children }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0, lightX: 50, lightY: 50, active: false });

  function handleMouseMove(e) {
    const box = e.currentTarget.getBoundingClientRect();
    // position of the mouse inside the card, from 0 to 1
    const px = (e.clientX - box.left) / box.width;
    const py = (e.clientY - box.top) / box.height;
    setTilt({
      x: (0.5 - py) * 12, // up and down (degrees)
      y: (px - 0.5) * 12, // left and right (degrees)
      lightX: px * 100,
      lightY: py * 100,
      active: true,
    });
  }

  function handleMouseLeave() {
    setTilt({ x: 0, y: 0, lightX: 50, lightY: 50, active: false });
  }

  return (
    <div className="h-full [perspective:800px]" onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave}>
      <div
        className="relative h-full transition-transform duration-200 ease-out"
        style={{ transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}
      >
        {children}
        <div
          className="pointer-events-none absolute inset-0 rounded-lg transition-opacity duration-300"
          style={{
            opacity: tilt.active ? 1 : 0,
            background: `radial-gradient(circle at ${tilt.lightX}% ${tilt.lightY}%, rgba(246, 214, 168, 0.18), transparent 60%)`,
          }}
          aria-hidden="true"
        />
      </div>
    </div>
  );
}

export default TiltCard;
