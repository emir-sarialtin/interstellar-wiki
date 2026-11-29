// Murph's bookshelf seen from behind, like inside the tesseract.
// activeBook is the index of the book that is being pushed right now (or null).
// onBookClick is a callback from the parent, so clicking a book can also send a signal.

const BOOK_COLORS = ["#6b3b2a", "#2f4a5c", "#7a6a3a", "#3e5641", "#5c2f3e", "#8a5a33", "#40384f", "#2d4f4a"];

function Bookshelf({ bookCount = 16, activeBook, isLong, onBookClick }) {
  // makes a list [0, 1, 2, ...] with one number for each book
  const bookNumbers = Array.from({ length: bookCount }, (_, i) => i);

  const books = bookNumbers.map((i) => {
    // every book gets a slightly different height and width so the shelf looks real
    const height = 70 + ((i * 13) % 25);
    const width = 22 + ((i * 7) % 12);
    const isActive = activeBook === i;

    return (
      <button
        key={i}
        type="button"
        onClick={() => onBookClick(i)}
        className="book relative shrink-0 rounded-sm border border-black/30 transition-transform duration-150"
        style={{
          height: `${height}%`,
          width,
          backgroundColor: BOOK_COLORS[i % BOOK_COLORS.length],
          // the pushed book moves forward and gets lighter. A dash pushes it further than a dot.
          transform: isActive ? `translateY(${isLong ? -22 : -12}px) scale(1.05)` : "none",
          boxShadow: isActive ? "0 0 20px 4px rgba(242,166,90,0.7)" : "none",
        }}
        aria-label={`Book ${i + 1}`}
      >
        <span className="absolute inset-x-1 top-3 h-0.5 bg-accent-soft/40" aria-hidden="true" />
        <span className="absolute inset-x-1 bottom-3 h-0.5 bg-accent-soft/40" aria-hidden="true" />
      </button>
    );
  });

  return (
    <div className="rounded-lg border border-accent/30 bg-[#1a140f] p-4">
      <div className="flex h-40 items-end justify-center gap-1 overflow-x-auto border-b-8 border-[#3a2a1c] px-2">{books}</div>
    </div>
  );
}

export default Bookshelf;
