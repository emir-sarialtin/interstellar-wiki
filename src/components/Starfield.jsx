import { useState } from "react";

// Makes a list of random stars once. useState with a function
// runs this only on the first render, so the stars don't jump around.
function createStars(count) {
  const stars = [];
  for (let i = 0; i < count; i++) {
    stars.push({
      id: i,
      top: Math.random() * 100,
      left: Math.random() * 100,
      size: Math.random() < 0.9 ? 1 : 2,
      delay: Math.random() * 5,
    });
  }
  return stars;
}

// Background of small twinkling dots. "opacity" lets the home page fade the stars in.
function Starfield({ count = 120, opacity = 1 }) {
  const [stars] = useState(() => createStars(count));

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" style={{ opacity }} aria-hidden="true">
      {stars.map((star) => (
        <span
          key={star.id}
          className="twinkle absolute rounded-full bg-ink"
          style={{
            top: `${star.top}%`,
            left: `${star.left}%`,
            width: star.size,
            height: star.size,
            animationDelay: `${star.delay}s`,
          }}
        />
      ))}
    </div>
  );
}

export default Starfield;
