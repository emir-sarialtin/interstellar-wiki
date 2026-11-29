import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import { getInterstellar } from "../services/api";
import Cornfield from "../components/Cornfield";
import Starfield from "../components/Starfield";
import WarpCanvas from "../components/WarpCanvas";
import { sceneImage } from "../utils/scenes";

// Small "stars" in the sky that are really the places of the wiki.
// top / left are positions in % of the screen.
const SKY_POINTS = [
  { name: "Miller", section: "Films", to: "/films", top: 9, left: 18 },
  { name: "Mann", section: "Gallery", to: "/gallery", top: 22, left: 33 },
  { name: "Edmunds", section: "Countries", to: "/countries", top: 7, left: 52 },
  { name: "Endurance", section: "Cast & Crew", to: "/cast", top: 27, left: 86 },
];

// Where Saturn and the wormhole are in the sky (in %)
const WORMHOLE = { top: 15, left: 76 };

const JOURNEY_MS = 3400; // how long the launch animation takes

// One point of light in the sky. The name shows when the mouse is over it.
function SkyPoint({ point }) {
  return (
    <Link
      to={point.to}
      className="group absolute -translate-x-1/2 -translate-y-1/2 p-3"
      style={{ top: `${point.top}%`, left: `${point.left}%` }}
      aria-label={`${point.name}: ${point.section}`}
    >
      <span className="block h-1.5 w-1.5 rounded-full bg-ink shadow-[0_0_8px_2px_rgba(236,232,225,0.8)] transition group-hover:scale-150" />
      <span className="pointer-events-none absolute top-full left-1/2 -translate-x-1/2 text-center whitespace-nowrap opacity-0 transition group-hover:opacity-100 group-focus:opacity-100">
        <span className="block font-display text-xs tracking-[0.2em] text-ink uppercase">{point.name}</span>
        <span className="block text-xs text-accent">{point.section}</span>
      </span>
    </Link>
  );
}

// Home page: Earth. The user starts in the cornfield and leaves for space
// with the arrow, by scrolling, or by clicking the wormhole next to Saturn.
function Home() {
  const { data: film } = useFetch(getInterstellar);
  const earthImage = sceneImage("earth"); // a scene from the film, or null to use the drawn cornfield
  const [launching, setLaunching] = useState(false);
  const navigate = useNavigate();
  const launchTimer = useRef(null);

  function startJourney() {
    if (launching) return;

    // people who turned off animations in their system go straight to the next page
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      navigate("/gargantua");
      return;
    }
    setLaunching(true);
    launchTimer.current = setTimeout(() => navigate("/gargantua"), JOURNEY_MS);
  }

  // Scrolling with the mouse wheel or swiping on a phone also starts the journey
  useEffect(() => {
    let touchStartY = 0;

    function handleWheel(e) {
      if (Math.abs(e.deltaY) > 20) startJourney();
    }
    function handleTouchStart(e) {
      touchStartY = e.touches[0].clientY;
    }
    function handleTouchEnd(e) {
      if (Math.abs(e.changedTouches[0].clientY - touchStartY) > 60) startJourney();
    }

    window.addEventListener("wheel", handleWheel);
    window.addEventListener("touchstart", handleTouchStart);
    window.addEventListener("touchend", handleTouchEnd);
    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchend", handleTouchEnd);
    };
  });

  // Only when the user leaves the page: cancel the journey timer
  useEffect(() => {
    return () => clearTimeout(launchTimer.current);
  }, []);

  return (
    <section className={`relative h-screen min-h-[560px] overflow-hidden ${launching ? "launching" : ""}`}>
      {/* dusty sky, it turns into space when the journey starts */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#1c2430] via-[#8c7a62] to-[#d9b98b]" aria-hidden="true" />
      <div className="journey-dark absolute inset-0 bg-space" aria-hidden="true" />

      {/* the cornfield falls away when we leave */}
      <div className="journey-field absolute inset-0">
        {earthImage ? (
          <>
            <img
              src={earthImage}
              alt=""
              className="slow-drift absolute inset-0 h-full w-full object-cover object-bottom"
            />
            {/* darker sky at the top so the stars can be seen */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#0b0d12]/85 via-[#0b0d12]/20 to-transparent" />
          </>
        ) : (
          <Cornfield />
        )}
      </div>

      {/* everything in the sky zooms towards the wormhole during the journey */}
      <div className="journey-sky absolute inset-0" style={{ transformOrigin: `${WORMHOLE.left}% ${WORMHOLE.top}%` }}>
        <Starfield count={140} maxTop={55} />

        {/* Saturn */}
        <div
          className="absolute -translate-x-1/2 -translate-y-1/2"
          style={{ top: `${WORMHOLE.top + 3}%`, left: `${WORMHOLE.left + 6}%` }}
          aria-hidden="true"
        >
          <span className="relative block h-5 w-5 rounded-full bg-gradient-to-br from-[#f1dcae] to-[#a07d4a]">
            <span className="absolute top-1/2 left-1/2 h-2 w-10 -translate-x-1/2 -translate-y-1/2 -rotate-12 rounded-[50%] border border-[#e8d3a5]/80" />
          </span>
        </div>

        {/* the wormhole looks like a bright star */}
        <button
          type="button"
          onClick={startJourney}
          className="group absolute -translate-x-1/2 -translate-y-1/2 p-3"
          style={{ top: `${WORMHOLE.top}%`, left: `${WORMHOLE.left}%` }}
          aria-label="Wormhole: start the journey to Gargantua"
        >
          <span className="wormhole-star block h-2.5 w-2.5 rounded-full bg-white" />
          <span className="pointer-events-none absolute top-full left-1/2 -translate-x-1/2 text-center whitespace-nowrap opacity-0 transition group-hover:opacity-100 group-focus:opacity-100">
            <span className="block font-display text-xs tracking-[0.2em] text-ink uppercase">Wormhole</span>
            <span className="block text-xs text-accent">Go to Gargantua</span>
          </span>
        </button>

        {SKY_POINTS.map((point) => (
          <SkyPoint key={point.name} point={point} />
        ))}
      </div>

      {/* title and short introduction */}
      <div className="journey-text absolute inset-x-0 top-[22%] px-4 text-center">
        <button
          type="button"
          onClick={startJourney}
          className="float-up mx-auto mb-6 flex flex-col items-center text-sm text-ink/90 hover:text-accent-soft"
        >
          <span className="text-2xl" aria-hidden="true">
            ↑
          </span>
          Leave Earth
        </button>
        <p
          className={`text-xs font-medium tracking-[0.4em] uppercase sm:text-sm ${earthImage ? "text-ink/80" : "text-[#1f1f1f]"}`}
        >
          Christopher Nolan · 2014
        </p>
        <h1
          className={`mt-3 text-4xl font-medium tracking-[0.2em] uppercase sm:text-7xl sm:tracking-[0.3em] ${earthImage ? "text-ink drop-shadow-lg" : "text-[#151515]"}`}
        >
          Interstellar
        </h1>
        <p
          className={`mx-auto mt-4 max-w-xl text-base sm:text-lg ${earthImage ? "text-ink/85 drop-shadow" : "text-[#1f1f1f]"}`}
        >
          {film ? film.overview : "A wiki about the film: its crew, its worlds and the people who made it."}
        </p>
      </div>

      {/* the jump through the wormhole, only shown during the journey */}
      {launching && <WarpCanvas centerX={WORMHOLE.left} centerY={WORMHOLE.top} />}

      {/* white flash at the end of the journey */}
      <div className="journey-flash pointer-events-none absolute inset-0 bg-ink" aria-hidden="true" />
    </section>
  );
}

export default Home;
