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
