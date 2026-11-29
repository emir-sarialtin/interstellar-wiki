import { Link, useParams } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import { getCountryDetails, imageUrl } from "../services/api";
import { ErrorMessage, Loading } from "../components/StatusMessage";
import { countryFlag, countryName, formatDate, RELEASE_TYPES } from "../utils/format";

// Small component for one group of streaming providers (stream, rent or buy)
function ProviderList({ title, providers }) {
  if (!providers || providers.length === 0) return null;

  return (
    <div>
      <h3 className="text-sm text-muted">{title}</h3>
      <ul className="mt-2 flex flex-wrap gap-3">
        {providers.map((provider) => (
          <li
            key={provider.provider_id}
            className="flex items-center gap-2 rounded-md border border-line bg-surface px-3 py-2"
          >
            <img src={imageUrl(provider.logo_path, "w45")} alt="" className="h-6 w-6 rounded" />
            <span className="text-sm">{provider.provider_name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function CountryDetail() {
  const { code } = useParams();
  const { data, loading, error, retry } = useFetch(() => getCountryDetails(code), [code]);

  if (loading) return <Loading />;
  if (error) return <ErrorMessage message={error} onRetry={retry} />;

  const { release, translation, watch } = data;
  const dates = [...release.release_dates].sort((a, b) => a.release_date.localeCompare(b.release_date));
  const localTitle = translation && translation.data.title;
  const localOverview = translation && translation.data.overview;

  return (
    <article className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <Link to="/countries" className="text-sm text-accent hover:underline">
        ← Back to countries
      </Link>

      <header className="mt-8 flex items-center gap-6">
        <span className="text-7xl leading-none" aria-hidden="true">
          {countryFlag(code)}
        </span>
        <div>
          <p className="text-sm font-medium tracking-[0.3em] text-accent uppercase">Interstellar in</p>
          <h1 className="text-4xl font-medium sm:text-5xl">{countryName(code)}</h1>
          {localTitle && <p className="mt-2 text-lg text-accent-soft">Local title: "{localTitle}"</p>}
        </div>
      </header>

      <div className="mt-12 grid gap-10 lg:grid-cols-2">
        <section>
          <h2 className="text-2xl">Release timeline</h2>
          <ol className="mt-4 border-l border-line">
            {dates.map((item, index) => (
              <li key={index} className="relative ml-6 pb-6">
                <span className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full bg-accent" aria-hidden="true" />
                <p className="font-medium">{formatDate(item.release_date)}</p>
                <p className="text-sm text-muted">
                  {RELEASE_TYPES[item.type]}
                  {item.certification && ` · Rated ${item.certification}`}
                  {item.note && ` · ${item.note}`}
                </p>
              </li>
            ))}
          </ol>
        </section>

        <section className="flex flex-col gap-8">
          <div>
            <h2 className="text-2xl">Local description</h2>
            <p className="mt-3 max-w-[65ch] text-muted">
              {localOverview || "There is no translated description for this country yet."}
            </p>
          </div>

          <div>
            <h2 className="text-2xl">Where to watch</h2>
            {watch ? (
              <div className="mt-4 flex flex-col gap-4">
                <ProviderList title="Stream" providers={watch.flatrate} />
                <ProviderList title="Rent" providers={watch.rent} />
                <ProviderList title="Buy" providers={watch.buy} />
                <p className="text-xs text-muted">Streaming data provided by JustWatch through TMDB.</p>
              </div>
            ) : (
              <p className="mt-3 text-muted">No streaming information for this country.</p>
            )}
          </div>
        </section>
      </div>
    </article>
  );
}

export default CountryDetail;
