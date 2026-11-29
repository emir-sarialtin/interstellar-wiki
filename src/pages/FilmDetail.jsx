import { Link, useParams } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import { getFilm, imageUrl } from "../services/api";
import { ErrorMessage, Loading } from "../components/StatusMessage";
import PersonCard from "../components/PersonCard";
import { formatDate, formatMoney, millerTime, yearsSince } from "../utils/format";

function FilmDetail() {
  const { id } = useParams();
  const { data: film, loading, error, retry } = useFetch(() => getFilm(id), [id]);

  if (loading) return <Loading />;
  if (error) return <ErrorMessage message={error} onRetry={retry} />;

  const backdrop = imageUrl(film.backdrop_path, "w1280");
  const poster = imageUrl(film.poster_path, "w500");
  const directors = film.credits.crew.filter((c) => c.job === "Director").map((c) => c.name);
  const trailer = film.videos.results.find((v) => v.site === "YouTube" && v.type === "Trailer");
  const years = yearsSince(film.release_date);

  const facts = [
    { label: "Release date", value: formatDate(film.release_date) },
    { label: "Runtime", value: film.runtime ? `${film.runtime} min` : "Unknown" },
    { label: "Director", value: directors.join(", ") || "Unknown" },
    { label: "Rating", value: film.vote_average ? `${film.vote_average.toFixed(1)} / 10` : "Not rated" },
    { label: "Budget", value: formatMoney(film.budget) },
    { label: "Box office", value: formatMoney(film.revenue) },
  ];

  return (
    <article>
      <header className="relative overflow-hidden border-b border-line/60">
        {backdrop && (
          <img
            src={backdrop}
            alt=""
            className="absolute inset-0 h-full w-full object-cover opacity-30"
            aria-hidden="true"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-space via-space/70 to-transparent" aria-hidden="true" />

        <div className="relative mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-[240px_1fr] md:items-end">
          <Link to="/films" className="text-sm text-accent hover:underline md:col-span-2">
            ← Back to films
          </Link>
          {poster && (
            <img src={poster} alt={`${film.title} poster`} className="w-48 rounded-lg border border-line md:w-full" />
          )}
          <div>
            <p className="text-sm font-medium tracking-[0.3em] text-accent uppercase">
              {film.genres.map((g) => g.name).join(" · ")}
            </p>
            <h1 className="mt-2 text-4xl font-medium sm:text-5xl">{film.title}</h1>
            {film.tagline && <p className="mt-3 text-lg text-accent-soft italic">"{film.tagline}"</p>}
            {years > 0 && (
              <p className="mt-4 inline-block rounded-md border border-ocean/60 bg-ocean/10 px-3 py-1 text-sm text-ice">
                Released {Math.floor(years)} years ago on Earth. On Miller's planet only {millerTime(years)} have
                passed.
              </p>
            )}
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <section className="grid items-start gap-10 lg:grid-cols-[1fr_320px]">
          <div>
            <h2 className="text-2xl">Overview</h2>
            <p className="mt-3 max-w-[65ch] text-muted">{film.overview || "No overview available."}</p>

            {trailer && (
              <div className="mt-8">
                <h2 className="text-2xl">Trailer</h2>
                <div className="mt-4 aspect-video overflow-hidden rounded-lg border border-line">
                  <iframe
                    className="h-full w-full"
                    src={`https://www.youtube-nocookie.com/embed/${trailer.key}`}
                    title={`${film.title} trailer`}
                    allow="encrypted-media; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>
            )}
          </div>

          <dl className="grid h-fit gap-3">
            {facts.map((fact) => (
              <div key={fact.label} className="rounded-lg border border-line bg-surface p-4">
                <dt className="text-sm text-muted">{fact.label}</dt>
                <dd className="mt-1">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        {film.credits.cast.length > 0 && (
          <section className="mt-16">
            <h2 className="text-2xl">Top cast</h2>
            <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
              {film.credits.cast.slice(0, 6).map((person) => (
                <li key={person.credit_id}>
                  <PersonCard person={person} role={person.character} />
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </article>
  );
}

export default FilmDetail;
