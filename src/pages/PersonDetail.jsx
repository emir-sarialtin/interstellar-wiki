import { Link, useParams } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import { getPerson, imageUrl, INTERSTELLAR_ID } from "../services/api";
import { ErrorMessage, Loading } from "../components/StatusMessage";
import { formatDate, yearOf } from "../utils/format";

function PersonDetail() {
  const { id } = useParams();
  const { data: person, loading, error, retry } = useFetch(() => getPerson(id), [id]);

  if (loading) return <Loading />;
  if (error) return <ErrorMessage message={error} onRetry={retry} />;

  const photo = imageUrl(person.profile_path, "h632");

  // The role this person had in Interstellar
  const interstellarRoles = [
    ...person.movie_credits.cast.filter((c) => c.id === INTERSTELLAR_ID).map((c) => c.character),
    ...person.movie_credits.crew.filter((c) => c.id === INTERSTELLAR_ID).map((c) => c.job),
  ].filter(Boolean);

  // Their best known other films (acting and crew work combined, without duplicates)
  const otherFilms = [...person.movie_credits.cast, ...person.movie_credits.crew]
    .filter((film, index, list) => film.id !== INTERSTELLAR_ID && list.findIndex((f) => f.id === film.id) === index)
    .sort((a, b) => b.vote_count - a.vote_count)
    .slice(0, 12);

  return (
    <article className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <Link to="/cast" className="text-sm text-accent hover:underline">
        ← Back to cast & crew
      </Link>

      <div className="mt-8 grid items-start gap-10 md:grid-cols-[280px_1fr]">
        <div className="max-w-[280px] overflow-hidden rounded-lg border border-line bg-surface-2">
          {photo ? (
            <img src={photo} alt={person.name} className="block w-full object-cover" />
          ) : (
            <div className="flex aspect-[2/3] items-center justify-center font-display text-6xl text-muted">
              {person.name.charAt(0)}
            </div>
          )}
        </div>

        <div>
          <p className="text-sm font-medium tracking-[0.3em] text-accent uppercase">{person.known_for_department}</p>
          <h1 className="mt-2 text-4xl font-medium sm:text-5xl">{person.name}</h1>
          {interstellarRoles.length > 0 && (
            <p className="mt-3 text-lg text-ink">
              In Interstellar: <span className="text-accent-soft">{[...new Set(interstellarRoles)].join(", ")}</span>
            </p>
          )}

          <dl className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-lg border border-line bg-surface p-4">
              <dt className="text-sm text-muted">Born</dt>
              <dd className="mt-1">{formatDate(person.birthday)}</dd>
            </div>
            <div className="rounded-lg border border-line bg-surface p-4">
              <dt className="text-sm text-muted">Place of birth</dt>
              <dd className="mt-1">{person.place_of_birth || "Unknown"}</dd>
            </div>
          </dl>

          <h2 className="mt-8 text-2xl">Biography</h2>
          <p className="mt-3 max-w-[65ch] whitespace-pre-line text-muted">
            {person.biography || "TMDB has no biography for this person yet."}
          </p>
        </div>
      </div>

      {otherFilms.length > 0 && (
        <section className="mt-16">
          <h2 className="text-2xl">Also known for</h2>
          <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-6">
            {otherFilms.map((film) => (
              <li key={film.id}>
                <Link to={`/films/${film.id}`} className="group block">
                  <div className="aspect-[2/3] overflow-hidden rounded-md border border-line bg-surface-2">
                    {film.poster_path && (
                      <img
                        src={imageUrl(film.poster_path, "w185")}
                        alt={`${film.title} poster`}
                        loading="lazy"
                        className="h-full w-full object-cover transition group-hover:scale-105"
                      />
                    )}
                  </div>
                  <p className="mt-2 text-sm leading-tight">{film.title}</p>
                  <p className="text-xs text-muted">{yearOf(film.release_date)}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}

export default PersonDetail;
