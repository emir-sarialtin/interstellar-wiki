import { useEffect, useRef } from "react";

// The Gargantua system drawn on a <canvas>.
// The black hole is made of thousands of small points of light (particles):
//  - a flat disk going around the black hole (seen almost from the side)
//  - a ring of light around the black hole (the far side of the disk, bent by gravity)
// Around it the planets and the Endurance move on their orbits.
//
// Props:
//  planets: list of worlds to draw (see Gargantua.jsx)
//  onPlanetClick(planet): callback when a planet is clicked
//  onHoleClick(): callback when the black hole is clicked

const DISK_PARTICLES = 3200;
// how much we look at the disk from above (0 = from the side, 1 = from straight above)
const DISK_TILT = 0.17;
const HALO_PARTICLES = 1400;

// Makes the particles once. r is the distance from the center (in black hole radii),
// a is the angle, speed is how fast it goes around.
function createParticles() {
  const disk = [];
  for (let i = 0; i < DISK_PARTICLES; i++) {
    const r = 1.25 + Math.pow(Math.random(), 1.6) * 3.2;
    disk.push({
      r,
      a: Math.random() * Math.PI * 2,
      speed: 0.045 * Math.pow(1.6 / r, 1.5), // closer = faster, like real orbits
      light: 1.6 / r, // closer = brighter
    });
  }

  // particles of the bent light ring. t = 0 is the inner edge, 1 is the outer edge.
  const halo = [];
  for (let i = 0; i < HALO_PARTICLES; i++) {
    halo.push({ t: Math.pow(Math.random(), 1.8), a: Math.random() * Math.PI * 2, speed: 0.01 + Math.random() * 0.008 });
  }
  // background stars that do not move
  const stars = [];
  for (let i = 0; i < 260; i++) {
    stars.push({
      x: Math.random(),
      y: Math.random(),
      size: Math.random() < 0.85 ? 1 : 1.8,
      light: 0.3 + Math.random() * 0.7,
    });
  }
  return { disk, halo, stars };
}

// Size of the bent light ring at a point.
// The far side of the disk is bent by gravity over the top of the black hole (wide band)
// and under it (thin band). At the left and right sides the ring is very thin.
function ringRadius(R, t, isTop) {
  return {
    rx: R * (1.03 + t * (isTop ? 0.38 : 0.14)),
    ry: R * (1.03 + t * (isTop ? 0.55 : 0.2)),
  };
}

// Draws the bent ring as many thin lines, brighter on the inside and on the left
// (the left side of the disk moves towards us, so it looks brighter)
function drawLensedRing(ctx, cx, cy, R) {
  // soft filled bands first (top and bottom), so the ring looks bright and full.
  // The canvas is stretched up and down so the round gradient becomes an oval.
  [true, false].forEach((isTop) => {
    const outer = ringRadius(R, 1, isTop);
    const stretch = outer.ry / outer.rx;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(1, stretch);
    const inner = (R * 0.98) / stretch; // so the bright part starts right at the edge of the black hole
    const fill = ctx.createRadialGradient(0, 0, inner, 0, 0, outer.rx);
    fill.addColorStop(0, isTop ? "rgba(255, 242, 220, 0.95)" : "rgba(255, 236, 208, 0.8)");
    fill.addColorStop(0.3, isTop ? "rgba(255, 200, 135, 0.5)" : "rgba(255, 190, 120, 0.25)");
    fill.addColorStop(1, "rgba(242, 140, 60, 0)");
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.arc(0, 0, outer.rx, isTop ? Math.PI : 0, isTop ? Math.PI * 2 : Math.PI);
    ctx.fill();
    ctx.restore();
  });

  const brightSide = ctx.createLinearGradient(cx - R * 1.5, 0, cx + R * 1.5, 0);
  brightSide.addColorStop(0, "rgba(255, 236, 205, 1)");
  brightSide.addColorStop(1, "rgba(255, 170, 95, 0.55)");
  ctx.strokeStyle = brightSide;
  ctx.lineWidth = 1.3;

  for (let k = 0; k <= 36; k++) {
    const t = k / 36;
    // top band
    let size = ringRadius(R, t, true);
    ctx.globalAlpha = 0.7 * Math.pow(1 - t, 1.5);
    ctx.beginPath();
    ctx.ellipse(cx, cy, size.rx, size.ry, 0, Math.PI, Math.PI * 2);
    ctx.stroke();
    // bottom band
    size = ringRadius(R, t, false);
    ctx.globalAlpha = 0.5 * Math.pow(1 - t, 2);
    ctx.beginPath();
    ctx.ellipse(cx, cy, size.rx, size.ry, 0, 0, Math.PI);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
}

// The disk as a soft oval ring around the black hole (seen a bit from above).
// "frontOnly" draws only the part below the center, which passes in front of the black hole.
function drawDiskGlow(ctx, cx, cy, R, frontOnly) {
  ctx.save();
  if (frontOnly) {
    ctx.beginPath();
    ctx.rect(cx - R * 6, cy, R * 12, R * 2);
    ctx.clip();
  }
  // squash the canvas so the round gradient becomes a flat oval
  ctx.translate(cx, cy);
  ctx.scale(1, DISK_TILT);
  const gradient = ctx.createRadialGradient(0, 0, R * 1.05, 0, 0, R * 4.6);
  gradient.addColorStop(0, "rgba(255, 248, 235, 0)");
  gradient.addColorStop(0.08, "rgba(255, 246, 228, 0.7)");
  gradient.addColorStop(0.3, "rgba(255, 200, 140, 0.25)");
  gradient.addColorStop(0.65, "rgba(242, 150, 75, 0.07)");
  gradient.addColorStop(1, "rgba(242, 140, 60, 0)");
  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.arc(0, 0, R * 4.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

// Color of a particle: hot white near the center, orange further out
function particleColor(light, alpha) {
  const green = Math.round(140 + 100 * Math.min(light, 1));
  const blue = Math.round(60 + 140 * Math.min(light, 1) * Math.min(light, 1));
  return `rgba(255, ${green}, ${blue}, ${alpha})`;
}

function drawPlanet(ctx, planet, x, y, size) {
  if (planet.type === "ship") {
    // the Endurance: a ring of modules around a small center, turning slowly
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(1, 0.55); // seen a bit from the side
    ctx.rotate(planet.spin);
    ctx.strokeStyle = "rgba(236, 232, 225, 0.9)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(0, 0, size, 0, Math.PI * 2);
    ctx.stroke();
    for (let i = 0; i < 12; i++) {
      const angle = (i / 12) * Math.PI * 2;
      ctx.save();
      ctx.rotate(angle);
      ctx.fillStyle = "#d7d2c8";
      ctx.fillRect(size - 3, -2.5, 6, 5); // one module
      ctx.restore();
      if (i % 3 === 0) {
        // four spokes to the center
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(angle) * size, Math.sin(angle) * size);
        ctx.stroke();
      }
    }
    ctx.beginPath();
    ctx.arc(0, 0, 3, 0, Math.PI * 2);
    ctx.fillStyle = "#ece8e1";
    ctx.fill();
    ctx.restore();
    return;
  }

  // a normal planet: a ball with light coming from Gargantua
  const gradient = ctx.createRadialGradient(x - size * 0.4, y - size * 0.4, size * 0.1, x, y, size);
  gradient.addColorStop(0, planet.colors[0]);
  gradient.addColorStop(1, planet.colors[1]);
  ctx.beginPath();
  ctx.arc(x, y, size, 0, Math.PI * 2);
  ctx.fillStyle = gradient;
  ctx.fill();
}

// Name of a world with a dark rounded box behind it, so it can always be read
function drawLabel(ctx, text, subText, x, y) {
  const title = text.toUpperCase().split("").join(" ");
  ctx.font = "500 12px Jost, sans-serif";
  let boxWidth = ctx.measureText(title).width;
  if (subText) {
    ctx.font = "12px Inter, sans-serif";
    boxWidth = Math.max(boxWidth, ctx.measureText(subText).width);
  }
  const boxHeight = subText ? 40 : 24;

  ctx.fillStyle = "rgba(11, 13, 18, 0.85)";
  ctx.beginPath();
  ctx.roundRect(x - boxWidth / 2 - 10, y - 16, boxWidth + 20, boxHeight, 6);
  ctx.fill();

  ctx.textAlign = "center";
  ctx.font = "500 12px Jost, sans-serif";
  ctx.fillStyle = "#ece8e1";
  ctx.fillText(title, x, y);
  if (subText) {
    ctx.font = "12px Inter, sans-serif";
    ctx.fillStyle = "#f2a65a";
    ctx.fillText(subText, x, y + 16);
  }
}

function GargantuaCanvas({ planets, onPlanetClick, onHoleClick, falling = false }) {
  const canvasRef = useRef(null);
  // a ref (not state) so the running animation can read the newest value without restarting
  const fallingRef = useRef(falling);
  useEffect(() => {
    fallingRef.current = falling;
  }, [falling]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const { disk, halo, stars } = createParticles();
    // on phones there is no mouse, so the names are always shown
    const alwaysShowNames = window.matchMedia("(hover: none)").matches;

    let width = 0;
    let height = 0;
    let frameId = null;
    let mouse = { x: -1000, y: -1000 };
    let hovered = null; // the planet (or "hole") under the mouse
    let spinBoost = 1; // grows when we fall into the black hole, so the disk spins faster
    const positions = {}; // where each planet was drawn, used for clicks

    // each planet gets its own moving angle
    const worlds = planets.map((planet, index) => ({ ...planet, angle: index * 1.7, spin: 0 }));

    function resize() {
      const ratio = window.devicePixelRatio || 1;
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    }

    function draw() {
      const cx = width / 2;
      const cy = height / 2;
      const R = Math.min(width * 0.11, height * 0.16); // radius of the black hole

      // clear the screen with the dark space color
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = "#06070a";
      ctx.fillRect(0, 0, width, height);

      // stars far away
      stars.forEach((star) => {
        ctx.fillStyle = `rgba(236, 232, 225, ${star.light * 0.5})`;
        ctx.fillRect(star.x * width, star.y * height, star.size, star.size);
      });

      // orbits of the planets
      ctx.strokeStyle = "rgba(167, 173, 184, 0.10)";
      ctx.lineWidth = 1;
      worlds.forEach((world) => {
        ctx.beginPath();
        ctx.ellipse(cx, cy, world.orbit * R, world.orbit * R * 0.32, 0, 0, Math.PI * 2);
        ctx.stroke();
      });

      // move the planets and remember which are behind the black hole
      const behind = [];
      const inFront = [];
      worlds.forEach((world) => {
        world.angle += world.speed;
        world.spin += 0.01;
        const x = cx + Math.cos(world.angle) * world.orbit * R;
        const y = cy + Math.sin(world.angle) * world.orbit * R * 0.32;
        const depth = Math.sin(world.angle); // -1 = far away, 1 = close to us
        const size = world.size * (R / 60) * (1 + depth * 0.25);
        positions[world.name] = { x, y, size };
        if (depth < 0) behind.push(world);
        else inFront.push(world);
      });

      behind.forEach((world) => {
        const p = positions[world.name];
        drawPlanet(ctx, world, p.x, p.y, p.size);
      });

      // soft orange light around everything
      ctx.globalCompositeOperation = "lighter";
      const glow = ctx.createRadialGradient(cx, cy, R, cx, cy, R * 3);
      glow.addColorStop(0, "rgba(242, 166, 90, 0.06)");
      glow.addColorStop(1, "rgba(242, 166, 90, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      // the bent ring of light: first the smooth lines, then moving particles on top
      drawDiskGlow(ctx, cx, cy, R, false);
      drawLensedRing(ctx, cx, cy, R);
      if (fallingRef.current) spinBoost = Math.min(spinBoost * 1.1, 14);

      halo.forEach((p) => {
        p.a += p.speed * spinBoost;
        const isTop = Math.sin(p.a) < 0;
        const size = ringRadius(R, p.t, isTop);
        const x = cx + Math.cos(p.a) * size.rx;
        const y = cy + Math.sin(p.a) * size.ry;
        ctx.fillStyle = particleColor(1 - p.t, 0.8 * (1 - p.t));
        ctx.fillRect(x, y, 1.3, 1.3);
      });

      // back half of the disk (behind the black hole)
      disk.forEach((p) => {
        p.a += p.speed * spinBoost;
        if (Math.sin(p.a) < 0) drawDiskParticle(p, cx, cy, R);
      });

      // the black hole itself
      ctx.globalCompositeOperation = "source-over";
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fillStyle = "#020203";
      ctx.fill();

      // very thin bright ring right at the edge
      ctx.globalCompositeOperation = "lighter";
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.02, 0, Math.PI * 2);
      ctx.strokeStyle = hovered === "hole" ? "rgba(255, 244, 225, 1)" : "rgba(255, 236, 210, 0.9)";
      ctx.lineWidth = hovered === "hole" ? 2.2 : 1.2;
      ctx.stroke();

      // front half of the disk (in front of the black hole)
      drawDiskGlow(ctx, cx, cy, R, true);
      disk.forEach((p) => {
        if (Math.sin(p.a) >= 0) drawDiskParticle(p, cx, cy, R);
      });

      ctx.globalCompositeOperation = "source-over";
      inFront.forEach((world) => {
        const p = positions[world.name];
        drawPlanet(ctx, world, p.x, p.y, p.size);
      });

      // names
      worlds.forEach((world) => {
        const p = positions[world.name];
        if (alwaysShowNames || hovered === world) {
          drawLabel(ctx, world.name, hovered === world ? `${world.section} →` : null, p.x, p.y + p.size + 18);
        }
      });
      if (hovered === "hole") {
        drawLabel(ctx, "Gargantua", "Fall in: the Tesseract →", cx, cy + R * 1.35 + 28);
      }

      frameId = requestAnimationFrame(draw);
    }

    // one particle of the flat disk. The left side moves towards us, so it is brighter.
    function drawDiskParticle(p, cx, cy, R) {
      const x = cx + Math.cos(p.a) * p.r * R;
      const y = cy + Math.sin(p.a) * p.r * R * DISK_TILT;
      const towardsUs = 0.55 - Math.cos(p.a) * 0.45;
      ctx.fillStyle = particleColor(p.light, Math.min(1, 0.2 + p.light * towardsUs * 0.8));
      ctx.fillRect(x, y, 1.6, 1.2);
    }

    // finds what is under the mouse
    function findHovered() {
      const R = Math.min(width * 0.11, height * 0.16);
      for (const world of worlds) {
        const p = positions[world.name];
        if (p && Math.hypot(mouse.x - p.x, mouse.y - p.y) < p.size + 12) return world;
      }
      if (Math.hypot(mouse.x - width / 2, mouse.y - height / 2) < R * 1.3) return "hole";
      return null;
    }

    function handleMouseMove(e) {
      const box = canvas.getBoundingClientRect();
      mouse = { x: e.clientX - box.left, y: e.clientY - box.top };
      hovered = findHovered();
      canvas.style.cursor = hovered ? "pointer" : "default";
    }

    function handleClick(e) {
      handleMouseMove(e);
      if (hovered === "hole") onHoleClick();
      else if (hovered) onPlanetClick(hovered);
    }

    resize();
    draw();
    window.addEventListener("resize", resize);
    canvas.addEventListener("mousemove", handleMouseMove);
    canvas.addEventListener("click", handleClick);

    // stop the animation when the page is closed
    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("mousemove", handleMouseMove);
      canvas.removeEventListener("click", handleClick);
    };
  }, [planets, onPlanetClick, onHoleClick]);

  return <canvas ref={canvasRef} className="h-full w-full" aria-hidden="true" />;
}

export default GargantuaCanvas;
