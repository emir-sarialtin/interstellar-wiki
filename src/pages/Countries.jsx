import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import { getReleases } from "../services/api";
import PageHeader from "../components/PageHeader";
import { sceneImage } from "../utils/scenes";
import CountryCard from "../components/CountryCard";
import SearchBar from "../components/SearchBar";
import FilterSelect from "../components/FilterSelect";
import LoadMore from "../components/LoadMore";
import Reveal from "../components/Reveal";
import ReleaseMap from "../components/ReleaseMap";
import { EmptyState, ErrorMessage, Loading } from "../components/StatusMessage";
import { countryName, RELEASE_TYPES } from "../utils/format";

const PAGE_SIZE = 12;

// Some countries are known by an older or shorter English name too,
// so searching for these names also finds them
const OTHER_NAMES = {
  US: "USA America",
  GB: "UK England Britain",
  NL: "Holland",
  CZ: "Czech Republic",
  KR: "Korea",
};

// The API gives a list of release dates for each country.
// Here I turn that into one simple object per country for the cards.
function toCountry(item) {
  const dates = item.release_dates;
  const sortedDates = dates.map((d) => d.release_date).sort();
  const certification = dates.find((d) => d.certification !== "");

  return {
    code: item.iso_3166_1,
    name: countryName(item.iso_3166_1),
    firstDate: sortedDates[0],
    certification: certification ? certification.certification : null,
    types: [...new Set(dates.map((d) => d.type))].sort(),
  };
}

const TYPE_OPTIONS = [
  { value: "all", label: "All release types" },
  ...Object.keys(RELEASE_TYPES).map((key) => ({ value: key, label: RELEASE_TYPES[key] })),
];

const SORT_OPTIONS = [
  { value: "name", label: "Name (A-Z)" },
  { value: "date", label: "First release" },
];

function Countries() {
  const { data, loading, error, retry } = useFetch(getReleases);
  const [search, setSearch] = useState("");
  const [type, setType] = useState("all");
  const [sort, setSort] = useState("name");
  const [visible, setVisible] = useState(PAGE_SIZE);
  const navigate = useNavigate();

  // Prepare the list only when the data is here
  let countries = [];
  if (data) {
    countries = data
      .map(toCountry)
      .filter((country) => {
        const searchText = `${country.name} ${OTHER_NAMES[country.code] || ""}`.toLowerCase();
        return searchText.includes(search.trim().toLowerCase());
      })
      .filter((country) => type === "all" || country.types.includes(Number(type)));

    if (sort === "name") {
      countries.sort((a, b) => a.name.localeCompare(b.name));
    } else {
      countries.sort((a, b) => a.firstDate.localeCompare(b.firstDate));
    }
  }

  // These callbacks are passed to the search and filter components as props
  function handleSearch(value) {
    setSearch(value);
    setVisible(PAGE_SIZE);
  }

  function handleTypeChange(value) {
    setType(value);
    setVisible(PAGE_SIZE);
  }

  return (
    <>
      <PageHeader
        planet="Edmunds"
        title="Around the World"
        description="Edmunds' planet was the new home for humanity. This page shows where Interstellar found a home on our own planet: every country it was released in, with dates and age ratings."
        image={sceneImage("edmunds")}
        effect="dust"
      />

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        {loading && <Loading />}
        {error && <ErrorMessage message={error} onRetry={retry} />}

        {data && (
          <>
            {/* the map shows the same countries as the list, so the filters also change the map */}
            <ReleaseMap countries={countries} onCountryClick={(code) => navigate(`/countries/${code}`)} />

            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-end">
              <SearchBar
                value={search}
                onChange={handleSearch}
                placeholder="Japan, Germany..."
                label="Search country"
              />
              <FilterSelect label="Release type" value={type} onChange={handleTypeChange} options={TYPE_OPTIONS} />
              <FilterSelect label="Sort by" value={sort} onChange={setSort} options={SORT_OPTIONS} />
            </div>

            {countries.length === 0 ? (
              <EmptyState text="No country matches your search." />
            ) : (
              <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {countries.slice(0, visible).map((country, index) => (
                  <li key={country.code}>
                    {/* cards appear one after another (the delay restarts for every new page) */}
                    <Reveal delay={(index % 12) * 60}>
                      <CountryCard country={country} />
                    </Reveal>
                  </li>
                ))}
              </ul>
            )}

            <LoadMore shown={visible} total={countries.length} onClick={() => setVisible(visible + PAGE_SIZE)} />
          </>
        )}
      </section>
    </>
  );
}

export default Countries;
