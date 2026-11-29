import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import { getInterstellarCredits } from "../services/api";
import Bookshelf from "../components/Bookshelf";
import TesseractCanvas from "../components/TesseractCanvas";
import MurphRoom from "../components/MurphRoom";
import PersonCard from "../components/PersonCard";
import { toMorse } from "../utils/morse";
import { sceneImage } from "../utils/scenes";
import { playBeep } from "../utils/sound";

const DOT_MS = 250; // length of one morse "unit"
const BOOK_COUNT = 28;

function Tesseract() {
  const [message, setMessage] = useState("STAY");
  const [isSending, setIsSending] = useState(false);
  const [activeBook, setActiveBook] = useState(null);
  const [isLong, setIsLong] = useState(false);
  const [soundOn, setSoundOn] = useState(true);
  const [position, setPosition] = useState(-1); // which letter is being sent
  const [fallenBooks, setFallenBooks] = useState([]); // books that are falling right now
  const timeouts = useRef([]); // saved so we can stop the message

  // The three actors who played Murph (young, adult and old) come from the API
  const { data: credits } = useFetch(getInterstellarCredits);
  const murphs = credits ? credits.cast.filter((person) => (person.character || "").includes("Murph")) : [];

  const morseLetters = toMorse(message);

  // Stop everything if the user leaves the page while a message is playing
  useEffect(() => {
    return () => timeouts.current.forEach(clearTimeout);
  }, []);

  function stopMessage() {
    timeouts.current.forEach(clearTimeout);
    timeouts.current = [];
    setIsSending(false);
    setActiveBook(null);
    setPosition(-1);
  }

  // Plans every dot and dash with setTimeout.
  // Morse timing: dot = 1 unit, dash = 3 units, gap between signals = 1 unit,
  // gap between letters = 3 units, gap between words = 7 units.
  function sendMessage() {
    stopMessage();
    setIsSending(true);

    let time = 0;
    morseLetters.forEach((letter, letterIndex) => {
      if (letter === "/") {
        time += DOT_MS * 4; // with the 3 units after the last letter this makes 7
        return;
      }

      timeouts.current.push(setTimeout(() => setPosition(letterIndex), time));

      for (const signal of letter) {
        const long = signal === "-";
        const length = long ? DOT_MS * 3 : DOT_MS;
        const book = Math.floor(Math.random() * BOOK_COUNT); // a random book is pushed each time

        timeouts.current.push(
          setTimeout(() => {
            setActiveBook(book);
            setIsLong(long);
            if (soundOn) playBeep(long);
          }, time),
        );
        timeouts.current.push(setTimeout(() => setActiveBook(null), time + length));
        time += length + DOT_MS;
      }
      time += DOT_MS * 2; // the letter gap (3 units in total)
    });

    timeouts.current.push(setTimeout(stopMessage, time));
  }

  // Callback for the bookshelf: a clicked book falls off the shelf,
  // like the books that fell in Murph's room. It comes back after a moment.
  function handleBookClick(index) {
    if (fallenBooks.includes(index)) return;
    setFallenBooks((books) => [...books, index]);
    if (soundOn) playBeep(false);
    setTimeout(() => {
      setFallenBooks((books) => books.filter((book) => book !== index));
    }, 2600);
  }

  return (
    <>
      {/* ---------- 1. Inside the tesseract ---------- */}
      <section className="fade-in relative h-screen min-h-[520px] overflow-hidden">
        {sceneImage("tesseract") && (
          <>
            <img
              src={sceneImage("tesseract")}
              alt=""
              className="slow-drift absolute inset-0 h-full w-full object-cover"
              aria-hidden="true"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-space via-space/30 to-space/50" aria-hidden="true" />
          </>
        )}
        <TesseractCanvas overImage={Boolean(sceneImage("tesseract"))} />
        <div className="pointer-events-none relative flex h-full flex-col items-center justify-end px-4 pb-28 text-center">
          <p className="text-sm font-medium tracking-[0.4em] text-accent uppercase">Inside Gargantua</p>
          <h1 className="mt-3 text-5xl font-medium tracking-[0.2em] uppercase sm:text-7xl">The Tesseract</h1>
          <p className="mt-4 max-w-xl text-lg text-ink/80">
            Cooper fell into the black hole and ended up behind Murph's bookshelf, where time is a place you can move
            through. Move your mouse to look around.
          </p>
        </div>
        <a
          href="#bookshelf"
          className="float-down absolute bottom-8 left-1/2 -translate-x-1/2 text-sm text-accent-soft hover:text-ink"
        >
          Go to the bookshelf ↓
        </a>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        {/* ---------- Morse code bookshelf ---------- */}
        <section id="bookshelf" className="scroll-mt-20" aria-labelledby="morse-title">
          <h2 id="morse-title" className="text-2xl">
            Send a message to Murph
          </h2>
          <p className="mt-2 max-w-[65ch] text-muted">
            We are behind the bookshelf now, and Murph's room is on the other side. Click a book to make it fall, or
            type a message and the books will push it out in morse code: a short push is a dot, a long push is a dash.
          </p>

          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-end">
            <label className="block w-full sm:max-w-sm">
              <span className="mb-1 block text-sm text-muted">Your message (letters and numbers)</span>
              <input
                type="text"
                value={message}
                maxLength={30}
                onChange={(e) => setMessage(e.target.value)}
                disabled={isSending}
                className="w-full rounded-md border border-line bg-surface px-4 py-2 tracking-widest text-ink uppercase focus:border-accent focus:outline-none disabled:opacity-60"
              />
            </label>
            {isSending ? (
              <button
                type="button"
                onClick={stopMessage}
                className="rounded-md border border-danger px-6 py-2 font-medium text-danger"
              >
                Stop
              </button>
            ) : (
              <button
                type="button"
                onClick={sendMessage}
                disabled={morseLetters.length === 0}
                className="rounded-md bg-accent px-6 py-2 font-medium text-space hover:bg-accent-soft disabled:opacity-50"
              >
                Send through the shelf
              </button>
            )}
            <label className="flex items-center gap-2 text-sm text-muted">
              <input
                type="checkbox"
                checked={soundOn}
                onChange={(e) => setSoundOn(e.target.checked)}
                className="accent-accent"
              />
              Sound
            </label>
          </div>

          {/* the morse code of the message. The letter being sent is highlighted. */}
          <p
            className="mt-6 flex flex-wrap gap-x-5 gap-y-2 font-mono text-2xl tracking-widest"
            aria-label="Message in morse code"
          >
            {morseLetters.length === 0 && <span className="text-muted">Type something to see its morse code.</span>}
            {morseLetters.map((letter, index) => (
              <span key={index} className={index === position ? "text-accent" : "text-muted"}>
                {letter}
              </span>
            ))}
          </p>

          {/* Murph's room behind the see-through bookshelf */}
          <div className="relative mt-6 overflow-hidden rounded-lg border border-accent/30 px-2 py-6 sm:px-6">
            <MurphRoom />
            <div className="absolute inset-0 bg-[#0a0806]/35" aria-hidden="true" />
            <div className="relative">
              <Bookshelf
                bookCount={BOOK_COUNT}
                activeBook={activeBook}
                isLong={isLong}
                fallenBooks={fallenBooks}
                onBookClick={handleBookClick}
              />
            </div>
          </div>
        </section>

        {/* ---------- Murphy's law ---------- */}
        <section className="mt-20 grid gap-8 lg:grid-cols-2" aria-labelledby="murphy-title">
          <div className="rounded-lg border border-line bg-surface p-6 sm:p-8">
            <p className="text-sm tracking-[0.3em] text-accent uppercase">Murphy's Law</p>
            <h2 id="murphy-title" className="mt-2 text-3xl">
              "Whatever can happen, will happen."
            </h2>
            <p className="mt-4 text-muted">
              Young Murph thinks her dad named her after something bad. Cooper explains that Murphy's law does not mean
              something bad will happen. It means that whatever can happen, will happen. In the end, the girl named
              after this law is the one who saves everyone.
            </p>
            <p className="mt-4 font-display text-xl text-accent-soft">Hi Murph. 👋 Eureka!</p>
          </div>

          <div>
            <h3 className="text-xl">Murph across time</h3>
            <p className="mt-1 text-sm text-muted">Three actors played Murph at different ages.</p>
            <ul className="mt-4 grid grid-cols-3 gap-3">
              {murphs.map((person) => (
                <li key={person.credit_id}>
                  <PersonCard person={person} role={person.character} />
                </li>
              ))}
            </ul>
          </div>
        </section>

        <p className="mt-16 text-center">
          <Link to="/" className="text-accent hover:underline">
            ← Back to the Gargantua system
          </Link>
        </p>
      </div>
    </>
  );
}

export default Tesseract;
