import { Link } from "react-router-dom";
import Gargantua from "./Gargantua";

// Every planet in the Gargantua system opens one section of the wiki.
// orbit = size of the orbit in %, angle = where the planet sits on the orbit
const PLANETS = [
  {
    name: "Endurance",
    section: "Cast & Crew",
    to: "/cast",
    orbit: 92,
    angle: 200,
    style: "rounded-full border-2 border-ink/80 bg-transparent",
    info: "The ship and the people on board",
  },
  {
    name: "Miller",
    section: "Films",
    to: "/films",
    orbit: 44,
    angle: 330,
    style: "rounded-full bg-gradient-to-br from-ocean to-[#1d3a4d]",
    info: "One hour here is seven years on Earth",
  },
  {
    name: "Mann",
    section: "Gallery",
    to: "/gallery",
    orbit: 64,
    angle: 120,
    style: "rounded-full bg-gradient-to-br from-ice to-[#5d7d90]",
    info: "A frozen world of still frames",
  },
  {
    name: "Edmunds",
    section: "Countries",
    to: "/countries",
    orbit: 80,
    angle: 30,
    style: "rounded-full bg-gradient-to-br from-accent-soft to-[#8a6a43]",
    info: "A new home, here and around the world",
  },
];

// Converts the angle on the orbit to a left/top position in %
function position(orbit, angle) {
  const radians = (angle * Math.PI) / 180;
  return {
    left: `${50 + (orbit / 2) * Math.cos(radians)}%`,
    top: `${50 + (orbit / 2) * Math.sin(radians) * 0.45}%`,
  };
}

function PlanetSystem() {
  return (
    <>
      {/* Desktop: an interactive map of the system */}
      <div className="relative mx-auto hidden aspect-[16/8] max-w-5xl md:block">
        {PLANETS.map((planet) => (
          <div
            key={`orbit-${planet.name}`}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-[50%] border border-line/70"
            style={{ width: `${planet.orbit}%`, height: `${planet.orbit * 0.45 * 2}%` }}
            aria-hidden="true"
          />
        ))}

        {/* Gargantua itself is a link: falling in takes you to the tesseract */}
        <Link
          to="/tesseract"
          className="group absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center"
        >
          <span className="transition duration-500 group-hover:scale-110">
            <Gargantua size={260} />
          </span>
          <span className="-mt-6 text-xs text-accent opacity-70 group-hover:opacity-100">Fall into Gargantua →</span>
        </Link>

        {PLANETS.map((planet) => (
          <Link
            key={planet.name}
            to={planet.to}
            className="group absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center"
            style={position(planet.orbit, planet.angle)}
          >
            <span className={`block h-8 w-8 transition duration-300 group-hover:scale-150 ${planet.style}`} />
            <span className="mt-2 text-center whitespace-nowrap">
              <span className="block font-display text-sm tracking-[0.2em] uppercase">{planet.name}</span>
              <span className="block text-xs text-accent opacity-80 group-hover:opacity-100">{planet.section} →</span>
            </span>
          </Link>
        ))}
      </div>

      {/* Mobile: the same planets as a simple list */}
      <ul className="grid gap-3 md:hidden">
        <li>
          <Link to="/tesseract" className="flex items-center gap-4 rounded-lg border border-accent/40 bg-surface p-4">
            <span className="block h-10 w-10 shrink-0 rounded-full bg-[#050608] ring-2 ring-accent-soft" />
            <span>
              <span className="block font-display tracking-[0.2em] uppercase">Gargantua</span>
              <span className="block text-sm text-accent">Tesseract</span>
              <span className="block text-sm text-muted">Fall in and talk to Murph</span>
            </span>
          </Link>
        </li>
        {PLANETS.map((planet) => (
          <li key={planet.name}>
            <Link to={planet.to} className="flex items-center gap-4 rounded-lg border border-line bg-surface p-4">
              <span className={`block h-10 w-10 shrink-0 ${planet.style}`} />
              <span>
                <span className="block font-display tracking-[0.2em] uppercase">{planet.name}</span>
                <span className="block text-sm text-accent">{planet.section}</span>
                <span className="block text-sm text-muted">{planet.info}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}

export default PlanetSystem;
