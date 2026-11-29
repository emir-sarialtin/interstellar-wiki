# Interstellar Wiki

SE 3355 Web Programming midterm project. A wiki about Christopher Nolan's *Interstellar*, built with React, React Router and Tailwind CSS. All content comes from the [TMDB API](https://developer.themoviedb.org/).

The site is designed as a journey through the film:

1. **Earth** (`/`): a cornfield at dusk. Stars, Saturn and the wormhole appear in the sky. Clicking the arrow or the wormhole starts a warp jump through the wormhole.
2. **The Gargantua system** (`/gargantua`): a live black hole drawn on a canvas with thousands of particles, with the planets and the Endurance on their orbits. Each world opens a section of the wiki, and clicking the black hole makes you fall into the tesseract.

| Place | Page | Content from the API |
|---|---|---|
| Endurance | `/cast`, `/people/:id` | Cast and crew of Interstellar as astronaut and Mission Control ID badges, person details |
| Miller | `/films`, `/films/:id` | Films directed by Christopher Nolan, film details |
| Mann | `/gallery` | Images from the film, shown as frames frozen in the ice |
| Edmunds | `/countries`, `/countries/:code` | World map and list of release dates, age ratings, local titles and streaming per country |
| Gargantua | `/tesseract` | Morse code bookshelf, Murphy's law and the three actors who played Murph |

## Features

- Search on every list page, filters (department, decade, release type) and sorting
- "Load more" pagination
- Loading and error states with a "Try again" button
- Scenes from the film (from TMDB) as backgrounds, with rain, snow and dust particles on top
- Miller time: every film shows how long ago it came out on Earth and on Miller's planet (1 hour = 7 years), with a tick-tock clock where every tick is one day on Earth
- Release map: a world map of every country that showed the film. "Play release" replays the release day by day, and the map follows the search and filters
- 3D gallery: scrolling walks you through the ice and the frames come towards you
- Tesseract: a corridor that follows the mouse, and Murph's bookshelf. Books fall when clicked, and typed messages are sent in morse code with sound
- Cards tilt in 3D with the mouse and appear one by one while scrolling
- Responsive layout (the black hole system also has simple links for phones)
- Respects the "reduce motion" setting of the operating system

## Live site

- Web app: https://interstellar-wiki.vercel.app/
- Code: https://github.com/emir-sarialtin/interstellar-wiki

## How the project meets the requirements

| Requirement | Where |
|---|---|
| React with Vite, function components and hooks | Whole project (`useState`, `useEffect`, `useRef`, `useCallback`, custom hook `useFetch`) |
| Tailwind CSS for styling, no pre-built templates | All components, design tokens in `src/index.css` |
| Clear folder structure | `components/`, `pages/`, `services/`, `hooks/`, `utils/` |
| Public API as the main data source | TMDB, all requests in `src/services/api.js` |
| Data fetching with `fetch` | `async/await` with `try/catch` and a `response.ok` check in `api.js` |
| Loading and error states | `useFetch.js` + `StatusMessage.jsx` (loading, error with "Try again") |
| Home page with introduction and links | `/` (Earth) and `/gargantua` (the system) |
| At least 3 listing pages with pagination | `/cast`, `/films`, `/countries` ("Load more"), plus `/gallery` |
| Detail pages with dynamic routes | `/people/:id`, `/films/:id`, `/countries/:code` |
| Search and filtering | Search on every list, filters for department, decade and release type, sorting |
| Navigation bar and client-side routing | `Navbar.jsx`, React Router in `App.jsx` |
| Consistent style and responsive layout | Same colors, fonts and spacing on every page, mobile menu and mobile layouts |
| Data and callbacks passed with props | e.g. `SearchBar`, `FilterSelect`, `LoadMore`, `Bookshelf`, `ReleaseMap` get `onChange` / `onClick` callbacks from the pages |
| Separated concerns | API logic in `services/`, UI in `components/`, layout in `Layout`, `Navbar`, `Footer` |

## Testing the error pages

- Page that does not exist (404): https://interstellar-wiki.vercel.app/abc
- Item that does not exist (API error): https://interstellar-wiki.vercel.app/films/999999999
- Person that does not exist: https://interstellar-wiki.vercel.app/people/999999999

Both show a lost astronaut drifting in space, an explanation, and buttons to try again or go back home.

## Libraries

- `react-router-dom` for routing
- `world-atlas`, `topojson-client` and `d3-geo` only to draw the country shapes of the world map

## Run locally

```bash
npm install
cp .env.example .env   # then put your TMDB API key in .env
npm run dev
```

## Project structure

```
src/
  components/   reusable UI parts (Navbar, Footer, cards, SearchBar, ...)
  pages/        one component per route
  services/     api.js, all requests to TMDB
  hooks/        useFetch.js, shared loading / error / data logic
  utils/        small helpers (dates, flags, money, Miller time, morse code, sounds, film scenes)
```

This product uses the TMDB API but is not endorsed or certified by TMDB.
