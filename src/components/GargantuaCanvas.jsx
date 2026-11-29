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

const DISK_PARTICLES = 2600;
const HALO_PARTICLES = 1400;

// Makes the particles once. r is the distance from the center (in black hole radii),
// a is the angle, speed is how fast it goes around.
function createParticles() {
  const disk = [];
  for (let i = 0; i < DISK_PARTICLES; i++) {
    const r = 1.6 + Math.pow(Math.random(), 1.6) * 2.8;
    disk.push({
      r,
      a: Math.random() * Math.PI * 2,
      speed: 0.045 * Math.pow(1.6 / r, 1.5), // closer = faster, like real orbits
      light: 1.6 / r, // closer = brighter
    });
  }

  const halo = [];
  for (let i = 0; i < HALO_PARTICLES; i++) {
    const a = Math.random() * Math.PI * 2;
    // the ring is thick at the top and bottom and thin at the sides
    const thickness = 0.06 + 0.42 * Math.abs(Math.sin(a)) * Math.random();
    halo.push({ r: 1.06 + thickness, a, speed: 0.012 + Math.random() * 0.01, light: 1 - thickness });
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

// The smooth glowing ring around the black hole: a ring that is
// tall at the top and bottom (like in the film), drawn with a soft blur
function drawHaloGlow(ctx, cx, cy, R) {
  ctx.save();
  ctx.shadowColor = "rgba(255, 170, 90, 0.35)";
  ctx.shadowBlur = R * 0.4;
  const gradient = ctx.createRadialGradient(cx, cy, R, cx, cy, R * 1.55);
  // the alpha values are low because every frame is drawn on top of the last one
  gradient.addColorStop(0, "rgba(255, 240, 215, 0.38)");
  gradient.addColorStop(0.2, "rgba(255, 190, 120, 0.16)");
  gradient.addColorStop(1, "rgba(242, 140, 60, 0)");
  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.ellipse(cx, cy, R * 1.1, R * 1.42, 0, 0, Math.PI * 2);
  ctx.arc(cx, cy, R, 0, Math.PI * 2, true); // cut out the middle
  ctx.fill("evenodd");
  ctx.restore();
}

// The smooth flat disk. "frontOnly" draws only the part below the center,
// which goes in front of the black hole.
function drawDiskGlow(ctx, cx, cy, R, frontOnly) {
  ctx.save();
  if (frontOnly) {
    ctx.beginPath();
    ctx.rect(cx - R * 6, cy, R * 12, R);
    ctx.clip();
  }
  ctx.shadowColor = "rgba(255, 170, 90, 0.35)";
  ctx.shadowBlur = R * 0.25;
  const gradient = ctx.createLinearGradient(cx - R * 4.6, 0, cx + R * 4.6, 0);
  gradient.addColorStop(0, "rgba(242, 140, 60, 0)");
  gradient.addColorStop(0.3, "rgba(255, 200, 140, 0.18)");
  gradient.addColorStop(0.5, "rgba(255, 245, 230, 0.4)");
  gradient.addColorStop(0.7, "rgba(255, 190, 120, 0.15)");
  gradient.addColorStop(1, "rgba(242, 140, 60, 0)");
  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.ellipse(cx, cy, R * 4.6, R * 0.07, 0, 0, Math.PI * 2);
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

function drawLabel(ctx, text, subText, x, y) {
  ctx.textAlign = "center";
  ctx.font = "500 12px Jost, sans-serif";
  ctx.fillStyle = "#ece8e1";
  ctx.fillText(text.toUpperCase().split("").join(" "), x, y);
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

      // dark rectangle with a little transparency: old frames fade out slowly,
      // which leaves short light trails and makes the disk look fast
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = "rgba(7, 8, 11, 0.32)";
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
      const glow = ctx.createRadialGradient(cx, cy, R, cx, cy, R * 5);
      glow.addColorStop(0, "rgba(242, 166, 90, 0.05)");
      glow.addColorStop(1, "rgba(242, 166, 90, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      // the ring of light around the black hole: first the smooth glow, then the particles
      drawHaloGlow(ctx, cx, cy, R);
      drawDiskGlow(ctx, cx, cy, R, false);
      if (fallingRef.current) spinBoost = Math.min(spinBoost * 1.06, 12);

      halo.forEach((p) => {
        p.a += p.speed * spinBoost;
        const x = cx + Math.cos(p.a) * p.r * R;
        const y = cy + Math.sin(p.a) * p.r * R;
        ctx.fillStyle = particleColor(p.light, 0.35 * p.light + 0.1);
        ctx.fillRect(x, y, 1.2, 1.2);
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
      ctx.strokeStyle = hovered === "hole" ? "rgba(255, 236, 205, 1)" : "rgba(255, 226, 185, 0.75)";
      ctx.lineWidth = hovered === "hole" ? 2.5 : 1.5;
      ctx.stroke();

      // front half of the disk (in front of the black hole)
      // the black hole was just painted over it, so this part is drawn 3 times to be bright enough
      for (let i = 0; i < 3; i++) drawDiskGlow(ctx, cx, cy, R, true);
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
        drawLabel(ctx, "Gargantua", "Fall in: the Tesseract →", cx, cy + R * 0.85 + 40);
      }

      frameId = requestAnimationFrame(draw);
    }

    // one particle of the flat disk. The left side moves towards us, so it is brighter.
    function drawDiskParticle(p, cx, cy, R) {
      const x = cx + Math.cos(p.a) * p.r * R;
      const y = cy + Math.sin(p.a) * p.r * R * 0.035;
      const towardsUs = 0.55 - Math.cos(p.a) * 0.45;
      ctx.fillStyle = particleColor(p.light, Math.min(1, 0.35 + p.light * towardsUs));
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
