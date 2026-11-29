// Murph's bookshelf seen from behind, like inside the tesseract.
// The shelf is see-through, so her room is visible behind the books.
//
// Props:
//  activeBook:  index of the book being pushed by the morse message (or null)
//  isLong:      true when the current signal is a dash (the book is pushed further)
//  fallenBooks: list of book indexes that are falling right now
//  onBookClick: callback from the parent page when a book is clicked

const BOOK_COLORS = ["#6b3b2a", "#2f4a5c", "#7a6a3a", "#3e5641", "#5c2f3e", "#8a5a33", "#40384f", "#2d4f4a"];
const BOOKS_PER_SHELF = 14;

// shelvesBelow: how many shelves are under this book. The book falls past them to the floor.
function Book({ index, isActive, isLong, isFalling, shelvesBelow, onClick }) {
  // every book gets a slightly different height and width so the shelf looks real
  const height = 72 + ((index * 13) % 22);
  const width = 20 + ((index * 7) % 12);

  let className = "book relative shrink-0 rounded-sm border border-black/40 transition-transform duration-150";
  if (isFalling) className += " book-fall";

  return (
    <button
      type="button"
      onClick={() => onClick(index)}
      className={className}
      style={{
        height: `${height}%`,
        width,
        backgroundColor: BOOK_COLORS[index % BOOK_COLORS.length],
        // used by the falling animation in index.css
        "--shelves-below": shelvesBelow,
        // the pushed book moves out and glows. A dash pushes it further than a dot.
        transform: isActive && !isFalling ? `translateY(${isLong ? -24 : -12}px) scale(1.06)` : undefined,
        boxShadow: isActive ? "0 0 24px 6px rgba(242,166,90,0.75)" : "none",
      }}
      aria-label={`Book ${index + 1}`}
    >
      <span className="absolute inset-x-1 top-3 h-0.5 bg-accent-soft/40" aria-hidden="true" />
      <span className="absolute inset-x-1 bottom-3 h-0.5 bg-accent-soft/40" aria-hidden="true" />
    </button>
  );
}

function Bookshelf({ bookCount, activeBook, isLong, fallenBooks, onBookClick }) {
  // split the books into shelves of BOOKS_PER_SHELF books
  const shelves = [];
  for (let start = 0; start < bookCount; start += BOOKS_PER_SHELF) {
    const numbers = [];
    for (let i = start; i < Math.min(start + BOOKS_PER_SHELF, bookCount); i++) numbers.push(i);
    shelves.push(numbers);
  }

  return (
    <div className="shelf-area relative mx-auto max-w-3xl pb-14">
      {shelves.map((numbers, shelfIndex) => (
        <div
          key={shelfIndex}
          className="shelf flex items-end justify-center gap-1 border-b-[10px] border-[#3a2a1c] px-3"
        >
          {numbers.map((i) => (
            <Book
              key={i}
              index={i}
              isActive={activeBook === i}
              isLong={isLong}
              isFalling={fallenBooks.includes(i)}
              shelvesBelow={shelves.length - 1 - shelfIndex}
              onClick={onBookClick}
            />
          ))}
        </div>
      ))}
      {/* the floor of Murph's room, where the books land */}
      <div
        className="pointer-events-none absolute inset-x-[-2rem] bottom-0 h-14 bg-gradient-to-b from-[#20170f] to-[#120d09]"
        aria-hidden="true"
      />
      {/* the sides of the bookshelf */}
      <div className="pointer-events-none absolute top-0 bottom-14 left-0 w-3 bg-[#3a2a1c]" aria-hidden="true" />
      <div className="pointer-events-none absolute top-0 right-0 bottom-14 w-3 bg-[#3a2a1c]" aria-hidden="true" />
    </div>
  );
}

export default Bookshelf;
