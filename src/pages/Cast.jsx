import { useMemo, useState } from "react";
import useFetch from "../hooks/useFetch";
import { getInterstellarCredits } from "../services/api";
import PageHeader from "../components/PageHeader";
import { sceneImage } from "../utils/scenes";
import PersonCard from "../components/PersonCard";
import SearchBar from "../components/SearchBar";
import FilterSelect from "../components/FilterSelect";
import LoadMore from "../components/LoadMore";
import Reveal from "../components/Reveal";
import { EmptyState, ErrorMessage, Loading } from "../components/StatusMessage";

const PAGE_SIZE = 12;

// A crew member can have several jobs (e.g. writer and producer).
// This merges them into one entry per person.
function mergeCrew(crew) {
  const people = {};
  crew.forEach((member) => {
    if (!people[member.id]) {
      people[member.id] = { ...member, jobs: [member.job], departments: [member.department] };
    } else {
      people[member.id].jobs.push(member.job);
      people[member.id].departments.push(member.department);
    }
  });
  return Object.values(people);
}

function Cast() {
  const { data, loading, error, retry } = useFetch(getInterstellarCredits);
  const [tab, setTab] = useState("cast");
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("all");
  const [visible, setVisible] = useState(PAGE_SIZE);

  const crew = useMemo(() => (data ? mergeCrew(data.crew) : []), [data]);

  const departments = useMemo(() => {
    const unique = [...new Set(data ? data.crew.map((c) => c.department) : [])].sort();
    return [{ value: "all", label: "All departments" }, ...unique.map((d) => ({ value: d, label: d }))];
  }, [data]);

  // The list updates on every keystroke and filter change
  const results = useMemo(() => {
    if (!data) return [];
    const query = search.trim().toLowerCase();

    if (tab === "cast") {
      return data.cast.filter(
        (person) => person.name.toLowerCase().includes(query) || (person.character || "").toLowerCase().includes(query),
      );
    }

    return crew.filter(
      (person) =>
        (department === "all" || person.departments.includes(department)) &&
        (person.name.toLowerCase().includes(query) || person.jobs.join(" ").toLowerCase().includes(query)),
    );
  }, [data, crew, tab, search, department]);

  // Reset the page size whenever the list changes
  function changeTab(newTab) {
    setTab(newTab);
    setSearch("");
    setDepartment("all");
    setVisible(PAGE_SIZE);
  }

  const tabClass = (name) =>
    `rounded-md px-4 py-2 text-sm font-medium transition-colors ${
      tab === name ? "bg-accent text-space" : "text-muted hover:text-ink"
    }`;

  return (
    <>
      <PageHeader
        planet="Endurance"
        title="The Crew of the Endurance"
        description="Every actor gets a seat on the Endurance, and everyone behind the camera works at Mission Control. Search by actor, character or job."
        image={sceneImage("endurance")}
        effect="space"
      />

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        {loading && <Loading />}
        {error && <ErrorMessage message={error} onRetry={retry} />}

        {data && (
          <>
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="inline-flex w-fit gap-1 rounded-lg border border-line bg-surface p-1" role="tablist">
                <button
                  type="button"
                  role="tab"
                  aria-selected={tab === "cast"}
                  className={tabClass("cast")}
                  onClick={() => changeTab("cast")}
                >
                  Cast ({data.cast.length})
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={tab === "crew"}
                  className={tabClass("crew")}
                  onClick={() => changeTab("crew")}
                >
                  Crew ({crew.length})
                </button>
              </div>

              <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
                <SearchBar
                  value={search}
                  onChange={(value) => {
                    setSearch(value);
                    setVisible(PAGE_SIZE);
                  }}
                  placeholder={tab === "cast" ? "Cooper, Anne Hathaway..." : "Nolan, composer..."}
                />
                {tab === "crew" && (
                  <FilterSelect
                    label="Department"
                    value={department}
                    onChange={(value) => {
                      setDepartment(value);
                      setVisible(PAGE_SIZE);
                    }}
                    options={departments}
                  />
                )}
              </div>
            </div>

            {results.length === 0 ? (
              <EmptyState text={`No one matches "${search}". Try another name.`} />
            ) : (
              <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
                {results.slice(0, visible).map((person, index) => (
                  <li key={`${tab}-${person.credit_id || person.id}`}>
                    {/* cards appear one after another (the delay restarts for every new page) */}
                    <Reveal delay={(index % 12) * 60}>
                      <PersonCard
                        person={person}
                        role={tab === "cast" ? person.character : person.jobs.join(", ")}
                        variant={tab === "cast" ? "astronaut" : "control"}
                        number={index + 1}
                      />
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

export default Cast;
