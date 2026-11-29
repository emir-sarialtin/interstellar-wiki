import { useEffect, useRef, useState } from "react";
import { feature } from "topojson-client";
import { geoGraticule10, geoNaturalEarth1, geoPath } from "d3-geo";
import world from "world-atlas/countries-110m.json";
import { NUMERIC_CODES } from "../utils/countryCodes";
import { formatDate } from "../utils/format";

// World map where the countries that showed Interstellar light up.
// "Play release" replays the release day by day: the film spreads over the world.
//
// Props:
//  countries:      list of { code, name, firstDate } (already filtered by the page)
//  onCountryClick: callback with the country code when a country is clicked

const WIDTH = 960;
const HEIGHT = 500;
const PLAY_SECONDS = 9;

// These are calculated once, the shapes of the countries do not change
const shapes = feature(world, world.objects.countries).features;
const projection = geoNaturalEarth1().fitSize([WIDTH, HEIGHT], { type: "Sphere" });
const drawPath = geoPath(projection);
const outline = drawPath({ type: "Sphere" });
const grid = drawPath(geoGraticule10());

function ReleaseMap({ countries, onCountryClick }) {
  const [playDate, setPlayDate] = useState(null); // null = show everything
  const [hovered, setHovered] = useState(null); // { country, x, y }
  const timer = useRef(null);

  // find the country info for every shape on the map (by its number code)
  const byNumber = {};
  countries.forEach((country) => {
    const number = NUMERIC_CODES[country.code];
    if (number) byNumber[number] = country;
  });

  const dates = countries.map((c) => new Date(c.firstDate).getTime()).sort((a, b) => a - b);
  const litCount = playDate === null ? countries.length : dates.filter((d) => d <= playDate).length;

  function play() {
    clearInterval(timer.current);
    if (dates.length === 0) return;
    const start = dates[0];
    // most countries got the film in the first months, so the replay stops after one year
    const end = Math.min(dates[dates.length - 1], start + 365 * 24 * 60 * 60 * 1000);
    const steps = PLAY_SECONDS * 20;
    let step = 0;
    setPlayDate(start);
    timer.current = setInterval(() => {
      step += 1;
      if (step >= steps) {
        clearInterval(timer.current);
        setPlayDate(null); // the end: show every country
        return;
      }
      setPlayDate(start + ((end - start) * step) / steps);
    }, 50);
  }

  // stop the replay if the user leaves the page
  useEffect(() => {
    return () => clearInterval(timer.current);
  }, []);

  function isLit(country) {
    return playDate === null || new Date(country.firstDate).getTime() <= playDate;
  }

  function handleMove(e, country) {
    const box = e.currentTarget.ownerSVGElement.getBoundingClientRect();
    setHovered({ country, x: e.clientX - box.left, y: e.clientY - box.top });
  }

  return (
    <div className="relative overflow-hidden rounded-lg border border-line bg-[#080a0e]">
      {/* top bar: replay button and the date of the replay */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-line/60 px-4 py-3">
        <div>
          <p className="text-xs tracking-[0.3em] text-muted uppercase">Release around the world</p>
          <p className="font-display text-lg">
            {playDate === null ? `${countries.length} countries` : formatDate(new Date(playDate).toISOString())}
            <span className="ml-3 text-sm text-accent">{litCount} lit</span>
          </p>
        </div>
        <button
          type="button"
          onClick={play}
          className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-space hover:bg-accent-soft"
        >
          ▶ Play release
        </button>
      </div>

      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        className="block h-auto w-full"
        role="img"
        aria-label="World map of the countries where Interstellar was released"
      >
        <defs>
          {/* soft glow for the lit countries */}
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <path d={outline} fill="#0b0e13" stroke="#2a3140" />
        <path d={grid} fill="none" stroke="rgba(167, 173, 184, 0.08)" />

        {shapes.map((shape) => {
          const country = byNumber[shape.id];
          const lit = country && isLit(country);
          return (
            <path
              key={shape.id + shape.properties.name}
              d={drawPath(shape)}
              fill={lit ? "#f2a65a" : "#1b212b"}
              fillOpacity={lit ? 0.85 : 1}
              stroke={lit ? "#f6d6a8" : "#2a3140"}
              strokeWidth={0.5}
              filter={lit ? "url(#glow)" : undefined}
              className={`transition-[fill,fill-opacity] duration-700 ${country ? "cursor-pointer hover:fill-accent-soft" : ""}`}
              onMouseMove={country ? (e) => handleMove(e, country) : undefined}
              onMouseLeave={() => setHovered(null)}
              onClick={country ? () => onCountryClick(country.code) : undefined}
            />
          );
        })}
      </svg>

      {/* small box with the name and date of the country under the mouse */}
      {hovered && (
        <div
          className="pointer-events-none absolute z-20 rounded-md border border-line bg-space/90 px-3 py-2 text-sm backdrop-blur"
          style={{ left: hovered.x + 14, top: hovered.y + 60 }}
        >
          <p className="font-medium">{hovered.country.name}</p>
          <p className="text-xs text-muted">First release: {formatDate(hovered.country.firstDate)}</p>
        </div>
      )}
    </div>
  );
}

export default ReleaseMap;
