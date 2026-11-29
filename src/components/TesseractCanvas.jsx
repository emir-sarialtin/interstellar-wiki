import { useEffect, useRef } from "react";

// The inside of the tesseract: an endless corridor of frames and shelves.
// We fly through it slowly and the far end follows the mouse,
// so it feels like a space with more dimensions than normal.
const FRAME_COUNT = 18;

// overImage: true when a film scene is behind the canvas, then the canvas background stays see-through
function TesseractCanvas({ overImage = false }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let frameId = null;
    let offset = 0; // how far we have flown
    let mouseX = 0.5;
    let mouseY = 0.5;
    let pointX = 0.5; // the vanishing point moves softly towards the mouse
    let pointY = 0.5;

    function resize() {
      const ratio = window.devicePixelRatio || 1;
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    }

    function handleMouseMove(e) {
      mouseX = e.clientX / window.innerWidth;
      mouseY = e.clientY / window.innerHeight;
    }

    function draw() {
      if (overImage) {
        ctx.clearRect(0, 0, width, height);
      } else {
        ctx.fillStyle = "#0a0806";
        ctx.fillRect(0, 0, width, height);
      }

      pointX += (mouseX - pointX) * 0.04;
      pointY += (mouseY - pointY) * 0.04;
      const vx = width * (0.5 + (pointX - 0.5) * 0.5);
      const vy = height * (0.5 + (pointY - 0.5) * 0.5);

      offset = (offset + 0.012) % 1;

      // frames from far to near, so the near ones are drawn on top
      for (let i = FRAME_COUNT; i > 0; i--) {
        const depth = i - offset; // bigger = further away
        const scale = 1 / depth;
        const w = width * 1.4 * scale;
        const h = height * 1.4 * scale;
        // the frame center moves from the vanishing point (far) to the screen center (near)
        const fx = vx + (width / 2 - vx) * scale;
        const fy = vy + (height / 2 - vy) * scale;
        const left = fx - w / 2;
        const top = fy - h / 2;
        // softer lines when there is a picture behind them
        const alpha = Math.min(1, scale * 2.2) * (overImage ? 0.35 : 1);

        // the frame
        ctx.strokeStyle = `rgba(242, 166, 90, ${alpha * 0.55})`;
        ctx.lineWidth = Math.max(0.5, 3 * scale);
        ctx.strokeRect(left, top, w, h);

        // shelves inside the frame, like the bookshelves seen from every side
        ctx.strokeStyle = `rgba(246, 214, 168, ${alpha * 0.18})`;
        ctx.lineWidth = Math.max(0.5, 1.5 * scale);
        for (let s = 1; s < 4; s++) {
          ctx.beginPath();
          ctx.moveTo(left, top + (h / 4) * s);
          ctx.lineTo(left + w, top + (h / 4) * s);
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(left + (w / 4) * s, top);
          ctx.lineTo(left + (w / 4) * s, top + h);
          ctx.stroke();
        }
      }

      // long lines from the corners of the screen to the far end
      ctx.strokeStyle = "rgba(242, 166, 90, 0.25)";
      ctx.lineWidth = 1;
      [
        [0, 0],
        [width, 0],
        [0, height],
        [width, height],
        [width / 2, 0],
        [width / 2, height],
        [0, height / 2],
        [width, height / 2],
      ].forEach(([x, y]) => {
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(vx, vy);
        ctx.stroke();
      });

      // warm light at the far end
      const light = ctx.createRadialGradient(vx, vy, 0, vx, vy, Math.min(width, height) * 0.35);
      light.addColorStop(0, "rgba(255, 220, 170, 0.35)");
      light.addColorStop(1, "rgba(255, 220, 170, 0)");
      ctx.fillStyle = light;
      ctx.fillRect(0, 0, width, height);

      frameId = requestAnimationFrame(draw);
    }

    resize();
    draw();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [overImage]);

  return <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />;
}

export default TesseractCanvas;
