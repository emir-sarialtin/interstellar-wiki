// Loading and error states shared by every page
import { Link } from "react-router-dom";
import FloatingAstronaut from "./FloatingAstronaut";

export function Loading({ text = "Receiving transmission..." }) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-24 text-muted" role="status">
      <span className="relative h-12 w-12" aria-hidden="true">
        <span className="absolute inset-0 animate-spin rounded-full border-2 border-line border-t-accent" />
        <span className="absolute inset-3 rounded-full bg-space ring-1 ring-accent-soft/60" />
      </span>
      <p>{text}</p>
    </div>
  );
}

// Explains what happened and offers a way to try again.
// A small astronaut drifts above the message.
export function ErrorMessage({ message, onRetry }) {
  return (
    <div className="mx-auto max-w-lg px-4 py-20 text-center" role="alert">
      <FloatingAstronaut size={120} />
      <p className="mt-6 text-sm tracking-[0.3em] text-accent uppercase">Houston, we have a problem</p>
      <h2 className="mt-2 text-2xl text-danger">Failed to load data</h2>
      <p className="mt-2 text-muted">{message}</p>
      <p className="mt-1 text-sm text-muted">Check your internet connection and try again.</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="rounded-md bg-accent px-6 py-2 font-medium text-space hover:bg-accent-soft"
          >
            Try again
          </button>
        )}
        <Link to="/" className="rounded-md border border-line px-6 py-2 text-ink hover:border-accent">
          Back to Earth
        </Link>
      </div>
    </div>
  );
}

export function EmptyState({ text }) {
  return <p className="py-16 text-center text-muted">{text}</p>;
}
