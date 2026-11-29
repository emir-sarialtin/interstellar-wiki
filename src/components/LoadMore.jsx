// "Load more" button with a counter, used for pagination on the list pages
function LoadMore({ shown, total, onClick }) {
  if (total === 0) return null;

  return (
    <div className="mt-10 flex flex-col items-center gap-3">
      <p className="text-sm text-muted">
        Showing {Math.min(shown, total)} of {total}
      </p>
      {shown < total && (
        <button
          type="button"
          onClick={onClick}
          className="rounded-md border border-accent px-6 py-2 font-medium text-accent hover:bg-accent hover:text-space"
        >
          Load more
        </button>
      )}
    </div>
  );
}

export default LoadMore;
