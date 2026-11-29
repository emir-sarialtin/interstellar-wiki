import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import { getInterstellar } from "../services/api";
import Cornfield from "../components/Cornfield";
import Starfield from "../components/Starfield";
import Gargantua from "../components/Gargantua";
import PlanetSystem from "../components/PlanetSystem";
import { ErrorMessage, Loading } from "../components/StatusMessage";
import { yearOf } from "../utils/format";

// The home page is one long journey:
// Earth (cornfield) -> scrolling up into space -> Gargantua -> the planet system.
function Home() {
  const { data: film, loading, error, retry } = useFetch(getInterstellar);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Track how far the user scrolled through the first screen (0 = top, 1 = one screen down).
  // The sky gets darker and the stars appear based on this number.
  useEffect(() => {
    function handleScroll() {
      const progress = Math.min(window.scrollY / window.innerHeight, 1);
      setScrollProgress(progress);
    }
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const trailer = film && film.videos.results.find((v) => v.site === "YouTube" && v.type === "Trailer");

  return (
    <div className="relative">
      {/* ---------- 1. Earth ---------- */}
      <section className="relative flex h-[calc(100vh-57px)] min-h-[520px] items-center justify-center overflow-hidden">
        {/* dusty sky of the film */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#3d4a57] via-[#a38a68] to-[#d9b98b]" aria-hidden="true" />
        {/* this layer gets darker while scrolling */}
        <div className="absolute inset-0 bg-space" style={{ opacity: scrollProgress }} aria-hidden="true" />
        <Starfield count={80} opacity={scrollProgress} />
        <div style={{ transform: `translateY(${scrollProgress * 120}px)` }} className="absolute inset-0">
          <Cornfield />
        </div>

        <div className="relative px-4 text-center" style={{ transform: `translateY(${scrollProgress * -80}px)` }}>
          <p className="text-sm font-medium tracking-[0.4em] text-space/80 uppercase" style={{ color: scrollProgress > 0.4 ? "#a7adb8" : undefined }}>
            Christopher Nolan · 2014
          </p>
          <h1 className="mt-4 text-4xl font-medium tracking-[0.2em] text-[#1a1a1a] uppercase sm:text-7xl sm:tracking-[0.3em]" style={{ color: scrollProgress > 0.4 ? "#ece8e1" : undefined }}>
            Interstellar
          </h1>
          <p className="mx-auto mt-4 max-w-md text-lg text-[#222]" style={{ color: scrollProgress > 0.4 ? "#ece8e1" : undefined }}>
            We used to look up at the sky and wonder at our place in the stars.
          </p>
          <a href="#gargantua" className="float-down mt-10 inline-block text-sm text-[#222]" style={{ color: scrollProgress > 0.4 ? "#f2a65a" : undefined }}>
            Scroll to leave Earth ↓
          </a>
        </div>
      </section>

      {/* ---------- 2. Gargantua ---------- */}
      <section id="gargantua" className="relative overflow-hidden bg-space py-24">
        <Starfield count={150} />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <div className="hidden sm:block">
            <Gargantua size={520} />
          </div>
          <div className="sm:hidden">
            <Gargantua size={280} />
          </div>

          {loading && <Loading />}
          {error && <ErrorMessage message={error} onRetry={retry} />}

          {film && (
            <div className="mx-auto mt-12 max-w-3xl text-center">
              <p className="text-sm font-medium tracking-[0.3em] text-accent uppercase">Beyond the wormhole</p>
              <h2 className="mt-2 text-3xl sm:text-4xl">{film.tagline}</h2>
              <p className="mx-auto mt-6 max-w-[65ch] text-left text-lg text-muted sm:text-center">{film.overview}</p>

              {/* quick facts from the API */}
              <dl className="mt-10 grid grid-cols-2 gap-4 text-left sm:grid-cols-4">
                <div className="rounded-lg border border-line bg-surface/80 p-4">
                  <dt className="text-sm text-muted">Released</dt>
                  <dd className="mt-1 font-display text-2xl">{yearOf(film.release_date)}</dd>
                </div>
                <div className="rounded-lg border border-line bg-surface/80 p-4">
                  <dt className="text-sm text-muted">Runtime</dt>
                  <dd className="mt-1 font-display text-2xl">{film.runtime} min</dd>
                </div>
                <div className="rounded-lg border border-line bg-surface/80 p-4">
                  <dt className="text-sm text-muted">Rating</dt>
                  <dd className="mt-1 font-display text-2xl">{film.vote_average.toFixed(1)}</dd>
                </div>
                <div className="rounded-lg border border-line bg-surface/80 p-4">
                  <dt className="text-sm text-muted">Box office</dt>
                  <dd className="mt-1 font-display text-2xl">${Math.round(film.revenue / 1000000)}M</dd>
                </div>
              </dl>
            </div>
          )}
        </div>
      </section>

      {/* ---------- 3. The Gargantua system (navigation) ---------- */}
      <section className="relative border-t border-line/60 bg-space py-24">
        <Starfield count={100} />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <div className="text-center">
            <p className="text-sm font-medium tracking-[0.3em] text-accent uppercase">Choose your destination</p>
            <h2 className="mt-2 text-3xl sm:text-4xl">The Gargantua System</h2>
            <p className="mx-auto mt-4 max-w-[65ch] text-muted">
              Each world holds a different part of the wiki. Pick a planet to land on it.
            </p>
          </div>
          <div className="mt-12">
            <PlanetSystem />
          </div>
        </div>
      </section>

      {/* ---------- 4. Trailer ---------- */}
      {trailer && (
        <section className="border-t border-line/60 bg-space py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <h2 className="text-center text-3xl">Official Trailer</h2>
            <div className="mt-8 aspect-video overflow-hidden rounded-lg border border-line">
              <iframe
                className="h-full w-full"
                src={`https://www.youtube-nocookie.com/embed/${trailer.key}`}
                title="Interstellar official trailer"
                allow="encrypted-media; picture-in-picture"
                allowFullScreen
              />
            </div>
            <p className="mt-8 text-center">
              <Link to="/cast" className="text-accent hover:underline">
                Meet the crew of the Endurance →
              </Link>
            </p>
          </div>
        </section>
      )}
    </div>
  );
}

export default Home;
