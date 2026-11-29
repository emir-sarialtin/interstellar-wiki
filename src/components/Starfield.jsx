import { useState } from "react";

// Makes a list of random stars once. useState with a function
// runs this only on the first render, so the stars don't jump around.
// maxTop: stars are only placed in the top part of the box (in %)
function createStars(count, maxTop) {
  const stars = [];
  for (let i = 0; i < count; i++) {
    stars.push({
      id: i,
      // squaring the random number puts more stars near the top
      top: Math.random() * Math.random() * maxTop,
      left: Math.random() * 100,
      size: Math.random() < 0.9 ? 1 : 2,
      delay: Math.random() * 5,
    });
  }
  return stars;
}

// Background of small twinkling dots. "opacity" lets the home page fade the stars in.
function Starfield({ count = 120, opacity = 1, maxTop = 100 }) {
  const [stars] = useState(() => createStars(count, maxTop));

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
