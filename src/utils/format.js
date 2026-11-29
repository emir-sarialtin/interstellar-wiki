// Small helper functions used by several components

const regionNames = new Intl.DisplayNames(["en"], { type: "region" });

export function countryName(code) {
  try {
    return regionNames.of(code);
  } catch {
    return code;
  }
}

// Turns "US" into the 🇺🇸 flag emoji
export function countryFlag(code) {
  return code
    .toUpperCase()
    .replace(/./g, (char) => String.fromCodePoint(127397 + char.charCodeAt(0)));
}

export function formatDate(dateString) {
  if (!dateString) return "Unknown";
  return new Date(dateString).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function yearOf(dateString) {
  return dateString ? dateString.slice(0, 4) : "N/A";
}

export function formatMoney(amount) {
  if (!amount) return "Unknown";
  return "$" + amount.toLocaleString("en-US");
}

// TMDB release types: https://developer.themoviedb.org/reference/movie-release-dates
export const RELEASE_TYPES = {
  1: "Premiere",
  2: "Limited theatrical",
  3: "Theatrical",
  4: "Digital",
  5: "Physical",
  6: "TV",
};

// On Miller's planet 1 hour equals 7 Earth years.
// Returns how long the given number of Earth years lasts on Miller's planet.
export function millerTime(earthYears) {
  const totalMinutes = (earthYears / 7) * 60;
  const hours = Math.floor(totalMinutes / 60);
  const minutes = Math.round(totalMinutes % 60);
  if (hours === 0) return `${minutes} min`;
  return `${hours} h ${minutes} min`;
}

export function yearsSince(dateString) {
  const ms = Date.now() - new Date(dateString).getTime();
  return ms / (1000 * 60 * 60 * 24 * 365.25);
}
