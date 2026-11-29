import { Link } from "react-router-dom";
import Starfield from "../components/Starfield";
import FloatingAstronaut from "../components/FloatingAstronaut";

// Shown when the URL does not match any page: an astronaut lost in space
function NotFound() {
  return (
    <section className="relative flex min-h-[calc(100vh-57px)] items-center justify-center overflow-hidden px-4 py-16">
      <Starfield count={160} />
      <div className="relative text-center">
        <FloatingAstronaut size={200} />
        <p className="mt-8 text-sm tracking-[0.3em] text-accent uppercase">Error 404 · Signal lost</p>
        <h1 className="mt-2 text-4xl sm:text-5xl">Lost in space</h1>
        <p className="mx-auto mt-4 max-w-md text-muted">
          The page you are looking for does not exist, or it drifted away into the black hole. Let's get you back.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/" className="rounded-md bg-accent px-6 py-2 font-medium text-space hover:bg-accent-soft">
            Back to Earth
          </Link>
          <Link to="/gargantua" className="rounded-md border border-line px-6 py-2 text-ink hover:border-accent">
            Go to Gargantua
          </Link>
        </div>
      </div>
    </section>
  );
}

export default NotFound;
