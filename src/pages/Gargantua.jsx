import { useCallback, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import { getInterstellar } from "../services/api";
import GargantuaCanvas from "../components/GargantuaCanvas";
import { yearOf } from "../utils/format";

// The worlds around Gargantua. Each one opens a section of the wiki.
// orbit: distance from the center (in black hole radii), speed: how fast it moves, size: planet size
const PLANETS = [
  {
    name: "Miller",
    section: "Films",
    to: "/films",
    orbit: 2.2,
    speed: 0.0025,
    size: 9,
    colors: ["#8fb6cc", "#1d3a4d"],
  },
  {
    name: "Mann",
    section: "Gallery",
    to: "/gallery",
    orbit: 3.4,
    speed: 0.0015,
    size: 11,
    colors: ["#e6f2f8", "#5d7d90"],
  },
  {
    name: "Edmunds",
    section: "Countries",
    to: "/countries",
    orbit: 4.6,
    speed: 0.001,
    size: 12,
    colors: ["#f6d6a8", "#7a5a33"],
  },
  { name: "Endurance", section: "Cast & Crew", to: "/cast", orbit: 5.6, speed: 0.0007, size: 12, type: "ship" },
];

// Page of the whole system: the black hole in the middle, the worlds around it
function Gargantua() {
  const { data: film } = useFetch(getInterstellar);
  const [falling, setFalling] = useState(false);
  const navigate = useNavigate();

  // useCallback keeps the same functions between renders,
  // so the canvas animation does not restart every time
  const handlePlanetClick = useCallback((planet) => navigate(planet.to), [navigate]);

  const handleHoleClick = useCallback(() => {
    setFalling(true);
    setTimeout(() => navigate("/tesseract"), 1300);
  }, [navigate]);

  return (
    <section className="relative h-screen min-h-[560px] overflow-hidden bg-[#07080b]">
      {/* when falling into the black hole the whole scene zooms in and goes dark */}
      {/* arriving from the wormhole: the camera pulls back from a white light (see .arrive in index.css) */}
      <div className={`arrive absolute inset-0 ${falling ? "fall-in" : ""}`}>
        <GargantuaCanvas
          planets={PLANETS}
          onPlanetClick={handlePlanetClick}
          onHoleClick={handleHoleClick}
          falling={falling}
        />
      </div>

      {/* white light we come out of */}
      <div className="arrive-flash pointer-events-none absolute inset-0 bg-ink" aria-hidden="true" />

      {/* title */}
      <div className="pointer-events-none absolute top-20 left-4 sm:left-8">
        <p className="text-xs font-medium tracking-[0.4em] text-accent uppercase">Beyond the wormhole</p>
        <h1 className="mt-2 text-3xl font-medium tracking-[0.15em] uppercase sm:text-4xl">The Gargantua System</h1>
        <p className="mt-2 max-w-xs text-sm text-muted">
          Point at a world to see its name. Click the black hole to fall in.
        </p>
      </div>

      {/* facts about the film from the API */}
      {film && (
        <dl className="absolute bottom-24 left-4 hidden gap-6 rounded-lg border border-line/60 bg-space/60 px-5 py-4 backdrop-blur sm:bottom-8 sm:left-8 sm:flex">
          <div>
            <dt className="text-xs text-muted">Released</dt>
            <dd className="font-display text-lg">{yearOf(film.release_date)}</dd>
          </div>
          <div>
            <dt className="text-xs text-muted">Runtime</dt>
            <dd className="font-display text-lg">{film.runtime} min</dd>
          </div>
          <div>
            <dt className="text-xs text-muted">Rating</dt>
            <dd className="font-display text-lg">{film.vote_average.toFixed(1)}</dd>
          </div>
          <div>
            <dt className="text-xs text-muted">Box office</dt>
            <dd className="font-display text-lg">${Math.round(film.revenue / 1000000)}M</dd>
          </div>
        </dl>
      )}

      {/* the same destinations as normal links (for keyboard and phone users) */}
      <nav className="absolute right-4 bottom-6 left-4 sm:right-8 sm:left-auto" aria-label="Destinations">
        <ul className="flex flex-wrap justify-center gap-2 sm:justify-end">
          {PLANETS.map((planet) => (
            <li key={planet.name}>
              <Link
                to={planet.to}
                className="block rounded-full border border-line bg-space/70 px-4 py-1.5 text-sm text-muted backdrop-blur hover:border-accent hover:text-ink"
              >
                {planet.name}
              </Link>
            </li>
          ))}
          <li>
            <button
              type="button"
              onClick={handleHoleClick}
              className="rounded-full border border-accent/60 bg-space/70 px-4 py-1.5 text-sm text-accent backdrop-blur hover:bg-accent hover:text-space"
            >
              Tesseract
            </button>
          </li>
        </ul>
      </nav>
    </section>
  );
}

export default Gargantua;
