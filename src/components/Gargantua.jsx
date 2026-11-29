// The black hole drawn only with CSS (no images).
// It has three parts: the glowing disk behind, the black shadow in the middle,
// and the part of the disk that is bent over the top (like in the film).
// "size" is the width in pixels.
function Gargantua({ size = 420 }) {
  return (
    <div className="relative mx-auto" style={{ width: size, height: size * 0.6 }} aria-hidden="true">
      {/* outer glow */}
      <div className="gargantua-glow absolute inset-0 rounded-full" />

      {/* flat accretion disk going behind the black hole */}
      <div className="gargantua-disk absolute top-1/2 left-1/2 h-[18%] w-[130%] -translate-x-1/2 -translate-y-1/2 rounded-[50%]" />

      {/* light bent over the top and bottom of the black hole */}
      <div className="gargantua-ring absolute top-1/2 left-1/2 aspect-square w-[46%] -translate-x-1/2 -translate-y-1/2 rounded-full" />

      {/* the black hole itself */}
      <div className="absolute top-1/2 left-1/2 aspect-square w-[38%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#050608] shadow-[0_0_40px_10px_rgba(5,6,8,0.9)]" />

      {/* front part of the disk, drawn above the black hole */}
      <div className="gargantua-disk-front absolute top-1/2 left-1/2 h-[7%] w-[120%] -translate-x-1/2 -translate-y-1/2 rounded-[50%]" />
    </div>
  );
}

export default Gargantua;
