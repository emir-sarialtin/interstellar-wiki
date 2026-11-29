import { Link } from "react-router-dom";

// Shown when the URL does not match any page
function NotFound() {
  return (
    <section className="mx-auto max-w-xl px-4 py-32 text-center">
      <p className="text-sm tracking-[0.3em] text-accent uppercase">Signal lost</p>
      <h1 className="mt-2 text-4xl">This page fell into the black hole</h1>
      <p className="mt-4 text-muted">The address you followed does not exist. Let's get you back to Earth.</p>
      <Link
        to="/"
        className="mt-8 inline-block rounded-md bg-accent px-6 py-2 font-medium text-space hover:bg-accent-soft"
      >
        Back to home
      </Link>
    </section>
  );
}

export default NotFound;
