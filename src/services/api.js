// All communication with the TMDB API lives in this file.
// Components never call fetch() directly; they use these functions.

const BASE_URL = "https://api.themoviedb.org/3";
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const IMAGE_BASE_URL = "https://image.tmdb.org/t/p";

// TMDB ids used across the site
export const INTERSTELLAR_ID = 157336;
export const NOLAN_ID = 525;

// Generic GET request. Throws a readable error when the request fails.
async function request(path, params = {}) {
  const query = new URLSearchParams({ api_key: API_KEY, language: "en-US", ...params });
  const response = await fetch(`${BASE_URL}${path}?${query}`);

  if (!response.ok) {
    if (response.status === 401) throw new Error("The API key was rejected by TMDB.");
    if (response.status === 404) throw new Error("This item could not be found.");
    if (response.status === 429) throw new Error("Too many requests. Please wait a moment.");
    throw new Error(`TMDB responded with status ${response.status}.`);
  }

  return response.json();
}

// Builds a full image URL from a TMDB image path (or returns null if there is none)
export function imageUrl(path, size = "w500") {
  return path ? `${IMAGE_BASE_URL}/${size}${path}` : null;
}

/* ---------- Interstellar ---------- */

export function getInterstellar() {
  return request(`/movie/${INTERSTELLAR_ID}`, { append_to_response: "videos" });
}

export function getInterstellarCredits() {
  return request(`/movie/${INTERSTELLAR_ID}/credits`);
}

export function getInterstellarImages() {
  // include_image_language=null returns the clean images without text on them
  return request(`/movie/${INTERSTELLAR_ID}/images`, { language: "", include_image_language: "null,en" });
}

/* ---------- Films ---------- */

// Films directed by Christopher Nolan, newest first
export async function getNolanFilms() {
  const data = await request(`/person/${NOLAN_ID}/movie_credits`);
  return data.crew
    .filter((film) => film.job === "Director" && film.release_date)
    .sort((a, b) => b.release_date.localeCompare(a.release_date));
}

export function getFilm(id) {
  return request(`/movie/${id}`, { append_to_response: "credits,videos" });
}

/* ---------- People ---------- */

export function getPerson(id) {
  return request(`/person/${id}`, { append_to_response: "movie_credits" });
}

/* ---------- Countries ---------- */

// Release information of Interstellar for every country
export async function getReleases() {
  const data = await request(`/movie/${INTERSTELLAR_ID}/release_dates`);
  return data.results;
}

export function getTranslations() {
  return request(`/movie/${INTERSTELLAR_ID}/translations`);
}

export function getWatchProviders() {
  return request(`/movie/${INTERSTELLAR_ID}/watch/providers`);
}

// Loads everything the country detail page needs in parallel
export async function getCountryDetails(countryCode) {
  const [releases, translations, providers] = await Promise.all([
    getReleases(),
    getTranslations(),
    getWatchProviders(),
  ]);

  const release = releases.find((r) => r.iso_3166_1 === countryCode);
  if (!release) throw new Error("Interstellar has no release information for this country.");

  const translation = translations.translations.find((t) => t.iso_3166_1 === countryCode);
  const watch = providers.results[countryCode] || null;

  return { release, translation, watch };
}
