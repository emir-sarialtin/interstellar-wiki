import { useEffect, useState } from "react";
import { playClock } from "../utils/sound";

// In the film every tick on Miller's planet (about every 1.25 seconds)
// is one whole day passing on Earth.
const TICK_MS = 1250;

// Counter of Earth days on top of the Miller header, with an optional tick-tock sound
function MillerClock() {
  const [earthDays, setEarthDays] = useState(0);
  const [soundOn, setSoundOn] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setEarthDays((days) => {
        // even days make a "tick", odd days a "tock"
        if (soundOn) playClock(days % 2 === 0);
        return days + 1;
      });
    }, TICK_MS);

    // stop the timer when the user leaves the page or changes the sound
    return () => clearInterval(timer);
  }, [soundOn]);

  const years = Math.floor(earthDays / 365);
  const days = earthDays % 365;

  return (
    <div className="absolute right-4 bottom-6 z-10 flex items-center gap-3 sm:right-8">
      <p className="rounded-md bg-space/70 px-3 py-2 text-sm text-ice backdrop-blur">
        On Earth: {years > 0 && `${years} y `}
        {days} {days === 1 ? "day" : "days"} passed
      </p>
      <button
        type="button"
        onClick={() => setSoundOn(!soundOn)}
        className="rounded-md border border-ice/40 bg-space/70 px-3 py-2 text-sm text-ice backdrop-blur hover:border-ice"
        aria-pressed={soundOn}
      >
        {soundOn ? "Tick-tock: on" : "Tick-tock: off"}
      </button>
    </div>
  );
}

export default MillerClock;
