import { useMemo, useState } from "react";
import useFetch from "../hooks/useFetch";
import { getNolanFilms } from "../services/api";
import PageHeader from "../components/PageHeader";
import FilmCard from "../components/FilmCard";
import SearchBar from "../components/SearchBar";
import FilterSelect from "../components/FilterSelect";
import LoadMore from "../components/LoadMore";
import Reveal from "../components/Reveal";
import MillerClock from "../components/MillerClock";
import { sceneImage } from "../utils/scenes";
import { EmptyState, ErrorMessage, Loading } from "../components/StatusMessage";

const PAGE_SIZE = 8;

const SORT_OPTIONS = [
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
  { value: "rating", label: "Highest rated" },
];

function Films() {
  const { data: films, loading, error, retry } = useFetch(getNolanFilms);
  const [search, setSearch] = useState("");
  const [decade, setDecade] = useState("all");
  const [sort, setSort] = useState("newest");
  const [visible, setVisible] = useState(PAGE_SIZE);

  // Builds the decade options from the data, e.g. "2010s"
  const decadeOptions = useMemo(() => {
    const decades = [...new Set((films || []).map((f) => Math.floor(f.release_date.slice(0, 4) / 10) * 10))];
    return [
      { value: "all", label: "All decades" },
      ...decades.sort().map((d) => ({ value: String(d), label: `${d}s` })),
    ];
  }, [films]);

  const results = useMemo(() => {
    if (!films) return [];
    const query = search.trim().toLowerCase();

    const filtered = films.filter((film) => {
      const filmDecade = String(Math.floor(film.release_date.slice(0, 4) / 10) * 10);
      return film.title.toLowerCase().includes(query) && (decade === "all" || filmDecade === decade);
    });

    return [...filtered].sort((a, b) => {
      if (sort === "oldest") return a.release_date.localeCompare(b.release_date);
      if (sort === "rating") return b.vote_average - a.vote_average;
      return b.release_date.localeCompare(a.release_date);
    });
  }, [films, search, decade, sort]);

  return (
    <>
      <PageHeader
        planet="Miller"
        title="The Nolan Films"
        description="Every film directed by Christopher Nolan. On Miller's planet one hour is seven years on Earth, so each card also shows how long ago it came out in Miller time."
        image={sceneImage("miller")}
        zoom
        effect="spray"
      >
        <MillerClock />
      </PageHeader>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        {loading && <Loading />}
        {error && <ErrorMessage message={error} onRetry={retry} />}

        {films && (
          <>
            <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-end">
              <SearchBar
                value={search}
                onChange={(value) => {
                  setSearch(value);
                  setVisible(PAGE_SIZE);
                }}
                placeholder="Inception, Tenet..."
                label="Search by title"
              />
              <FilterSelect
                label="Decade"
                value={decade}
                onChange={(value) => {
                  setDecade(value);
                  setVisible(PAGE_SIZE);
                }}
                options={decadeOptions}
              />
              <FilterSelect label="Sort by" value={sort} onChange={setSort} options={SORT_OPTIONS} />
            </div>

            {results.length === 0 ? (
              <EmptyState text="No films match your search. Try another title or decade." />
            ) : (
              <ul className="mt-8 grid gap-4 sm:grid-cols-3 lg:grid-cols-4">
                {results.slice(0, visible).map((film, index) => (
                  <li key={film.id}>
                    {/* cards appear one after another (the delay restarts for every new page) */}
                    <Reveal delay={(index % 12) * 60}>
                      <FilmCard film={film} />
                    </Reveal>
                  </li>
                ))}
              </ul>
            )}

            <LoadMore shown={visible} total={results.length} onClick={() => setVisible((v) => v + PAGE_SIZE)} />
          </>
        )}
      </section>
    </>
  );
}

export default Films;
