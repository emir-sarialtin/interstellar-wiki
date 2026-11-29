import { useEffect, useRef } from "react";

// A canvas with small moving particles that is put on top of a background image.
// type:
//  "spray" - fast rain and sea spray, drawn as short lines (Miller's planet)
//  "snow"  - ice falling slowly (Mann's planet)
//  "dust"  - warm dust in the light (Earth and Edmunds)
//  "space" - stars passing by slowly (Endurance)
const SETTINGS = {
  spray: { count: 160, color: "215, 230, 240", speedX: [-2.5, -1.5], speedY: [6, 10], size: [0.6, 1.2], streak: true },
  snow: { count: 160, color: "235, 245, 250", speedX: [-0.3, 0.5], speedY: [0.3, 1.1], size: [1, 2.5] },
  dust: { count: 90, color: "225, 232, 230", speedX: [-0.15, 0.25], speedY: [-0.25, 0.15], size: [1, 2.2] },
  space: { count: 120, color: "236, 232, 225", speedX: [-1.6, -0.4], speedY: [0, 0], size: [0.6, 1.8] },
};

function random(range) {
  return range[0] + Math.random() * (range[1] - range[0]);
}

function ParticleLayer({ type }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const settings = SETTINGS[type];
    let width = 0;
    let height = 0;
    let frameId = null;

    function resize() {
      width = canvas.width = canvas.clientWidth;
      height = canvas.height = canvas.clientHeight;
    }
    resize();

    // a new particle somewhere on the screen
    function newParticle() {
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: random(settings.speedX),
        vy: random(settings.speedY),
        size: random(settings.size),
        alpha: 0.2 + Math.random() * 0.6,
      };
    }

    const particles = [];
    for (let i = 0; i < settings.count; i++) particles.push(newParticle());

    function draw() {
      ctx.clearRect(0, 0, width, height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        // when a particle leaves the screen it comes back on the other side
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;
        if (p.y < -10) p.y = height + 10;
        if (p.y > height + 10) p.y = -10;

        if (settings.streak) {
          // a short line in the direction it moves
          ctx.strokeStyle = `rgba(${settings.color}, ${p.alpha * 0.5})`;
          ctx.lineWidth = p.size;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x - p.vx * 3, p.y - p.vy * 3);
          ctx.stroke();
        } else {
          ctx.fillStyle = `rgba(${settings.color}, ${p.alpha})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
      });
      frameId = requestAnimationFrame(draw);
    }
    draw();

    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", resize);
    };
  }, [type]);

  return <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true" />;
}

export default ParticleLayer;
