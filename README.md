# Interstellar Wiki

SE 3355 Web Programming midterm project. A wiki about Christopher Nolan's *Interstellar*, built with React, React Router and Tailwind CSS. All content comes from the [TMDB API](https://developer.themoviedb.org/).

The site is designed as a journey: it starts on Earth in a cornfield, you scroll up into space, reach the black hole Gargantua, and every planet around it opens a different section of the wiki.

| Planet | Page | Content from the API |
|---|---|---|
| Endurance | `/cast`, `/people/:id` | Cast and crew of Interstellar, person details |
| Miller | `/films`, `/films/:id` | Films directed by Christopher Nolan, film details |
| Mann | `/gallery` | Images from the film |
| Edmunds | `/countries`, `/countries/:code` | Release dates, age ratings, local titles and streaming per country |
| Gargantua | `/tesseract` | Morse code bookshelf, Murphy's law and the three actors who played Murph |

## Features

- Search on every list page, filters (department, decade, release type) and sorting
- "Load more" pagination
- Loading and error states with a "Try again" button
- Miller time: every film shows how long ago it came out on Earth and on Miller's planet (1 hour = 7 years)
- Miller's planet: the giant wave animation and the clock tick (every tick is one day on Earth)
- Tesseract: type a message and the bookshelf sends it in morse code with sound
- Responsive layout (planet map turns into a list on mobile)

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
  utils/        small helper functions (dates, flags, money, Miller time)
```

This product uses the TMDB API but is not endorsed or certified by TMDB.
