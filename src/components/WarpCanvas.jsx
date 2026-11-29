import { useEffect, useRef } from "react";

// The "jump" through the wormhole: stars come towards us and stretch into lines of light.
// centerX / centerY: where the stars come from (in % of the screen), here the wormhole.
const STAR_COUNT = 500;

function WarpCanvas({ centerX = 50, centerY = 50 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const width = (canvas.width = canvas.clientWidth);
    const height = (canvas.height = canvas.clientHeight);
    let frameId = null;
    let speed = 0.002; // gets faster every frame
    let cx = (width * centerX) / 100;
    let cy = (height * centerY) / 100;

    // every star has a direction (x, y) and a distance (z). Small z = close to us.
    const stars = [];
    for (let i = 0; i < STAR_COUNT; i++) {
      stars.push({ x: Math.random() * 2 - 1, y: Math.random() * 2 - 1, z: Math.random() });
    }

    function draw() {
      ctx.fillStyle = "rgba(7, 8, 11, 0.35)";
      ctx.fillRect(0, 0, width, height);

      // the center slowly moves to the middle of the screen while we fly
      cx += (width / 2 - cx) * 0.02;
      cy += (height / 2 - cy) * 0.02;
      speed = Math.min(speed * 1.045, 0.06);

      stars.forEach((star) => {
        const oldZ = star.z;
        star.z -= speed;
        if (star.z <= 0.01) {
          // the star passed us, put it far away again
          star.x = Math.random() * 2 - 1;
          star.y = Math.random() * 2 - 1;
          star.z = 1;
          return;
        }
        // perspective: the closer the star, the further from the center it is drawn
        const x1 = cx + (star.x / oldZ) * width * 0.25;
        const y1 = cy + (star.y / oldZ) * height * 0.25;
        const x2 = cx + (star.x / star.z) * width * 0.25;
        const y2 = cy + (star.y / star.z) * height * 0.25;

        const brightness = 1 - star.z;
        ctx.strokeStyle = `rgba(${200 + brightness * 55}, ${215 + brightness * 40}, 255, ${brightness})`;
        ctx.lineWidth = brightness * 2.5;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      });

      frameId = requestAnimationFrame(draw);
    }
    draw();

    return () => cancelAnimationFrame(frameId);
  }, [centerX, centerY]);

  return (
    <canvas ref={canvasRef} className="warp-in pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true" />
  );
}

export default WarpCanvas;
