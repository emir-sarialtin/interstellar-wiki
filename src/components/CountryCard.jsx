import { Link } from "react-router-dom";
import TiltCard from "./TiltCard";
import { countryFlag, formatDate, RELEASE_TYPES } from "../utils/format";

// Card for one country where Interstellar was released
function CountryCard({ country }) {
  return (
    <TiltCard>
      <Link
        to={`/countries/${country.code}`}
        className="flex items-start gap-4 rounded-lg border border-line bg-surface p-4 h-full transition hover:border-accent/60"
      >
        <span className="text-4xl leading-none" aria-hidden="true">
          {countryFlag(country.code)}
        </span>
        <div className="min-w-0">
          <h3 className="font-display text-lg leading-tight font-medium">{country.name}</h3>
          <p className="mt-1 text-sm text-muted">First release: {formatDate(country.firstDate)}</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {country.certification && (
              <span className="rounded border border-line px-2 py-0.5 text-xs text-ink">
                Rated {country.certification}
              </span>
            )}
            {country.types.map((type) => (
              <span key={type} className="rounded bg-surface-2 px-2 py-0.5 text-xs text-muted">
                {RELEASE_TYPES[type]}
              </span>
            ))}
          </div>
        </div>
      </Link>
    </TiltCard>
  );
}

export default CountryCard;
