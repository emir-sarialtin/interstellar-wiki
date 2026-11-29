// Footer with the TMDB attribution required by the TMDB API terms
function Footer() {
  return (
    <footer className="border-t border-line/60 bg-space">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>Interstellar Wiki · SE 3355 Web Programming midterm project</p>
        <a
          href="https://www.themoviedb.org/"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-3 hover:text-ink"
        >
          <span className="rounded bg-gradient-to-r from-[#90cea1] to-[#01b4e4] px-2 py-0.5 text-xs font-semibold text-[#0d253f]">
            TMDB
          </span>
          <span>This product uses the TMDB API but is not endorsed or certified by TMDB.</span>
        </a>
      </div>
    </footer>
  );
}

export default Footer;
