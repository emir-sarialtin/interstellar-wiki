import { Link } from "react-router-dom";
import TiltCard from "./TiltCard";
import { imageUrl } from "../services/api";
import { millerTime, yearOf, yearsSince } from "../utils/format";

// Card for one film. Also shows how long ago it was released in "Miller time".
function FilmCard({ film }) {
  const poster = imageUrl(film.poster_path, "w342");
  const years = yearsSince(film.release_date);

  return (
    <TiltCard>
      <Link
        to={`/films/${film.id}`}
        className="group flex overflow-hidden rounded-lg border border-line bg-surface h-full transition hover:border-ocean sm:flex-col"
      >
        <div className="aspect-[2/3] w-28 shrink-0 overflow-hidden bg-surface-2 sm:w-full">
          {poster ? (
            <img
              src={poster}
              alt={`${film.title} poster`}
              loading="lazy"
              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full items-center justify-center p-4 text-center text-muted">{film.title}</div>
          )}
        </div>
        <div className="flex flex-1 flex-col p-4">
          <p className="text-sm text-accent">{yearOf(film.release_date)}</p>
          <h3 className="font-display text-lg leading-tight font-medium">{film.title}</h3>
          <p className="mt-auto pt-3 text-xs text-muted">
            {years > 0 ? `${Math.floor(years)} Earth years ago · ${millerTime(years)} on Miller` : "Not released yet"}
          </p>
        </div>
      </Link>
    </TiltCard>
  );
}

export default FilmCard;
