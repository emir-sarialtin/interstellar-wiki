import { useEffect, useState } from "react";
import { playTick } from "../utils/sound";

// In the film every tick on Miller's planet (about every 1.25 seconds)
// is one whole day passing on Earth.
const TICK_MS = 1250;

// Header of the Films page: the ocean of Miller's planet with the giant wave.
// The wave rises again and again, and a counter shows how many Earth days
// have passed since the user opened the page.
function MillerWave() {
  const [earthDays, setEarthDays] = useState(0);
  const [soundOn, setSoundOn] = useState(false);

  // One interval for the counter. When sound is on, every tick also plays a sound.
  useEffect(() => {
    const timer = setInterval(() => {
      setEarthDays((days) => days + 1);
      if (soundOn) playTick();
    }, TICK_MS);

    // stop the timer when the user leaves the page or toggles the sound
    return () => clearInterval(timer);
  }, [soundOn]);

  const years = Math.floor(earthDays / 365);
  const days = earthDays % 365;

  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="false">
      {/* grey sky and water */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#1b2630] via-[#2b3f4c] to-[#16242d]" aria-hidden="true" />

      {/* the giant wave: a tall dark shape that grows from the horizon */}
      <div className="miller-wave absolute right-[-10%] bottom-[18%] h-[90%] w-[70%]" aria-hidden="true">
        <svg viewBox="0 0 400 300" preserveAspectRatio="none" className="h-full w-full">
          <defs>
            <linearGradient id="waveColor" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6d8ea3" />
              <stop offset="35%" stopColor="#35505f" />
              <stop offset="100%" stopColor="#1a2a33" />
            </linearGradient>
          </defs>
          <path d="M0 300 C 120 300, 150 40, 260 20 C 330 10, 380 40, 400 60 L 400 300 Z" fill="url(#waveColor)" />
          {/* white foam on top of the wave */}
          <path d="M150 120 C 190 50, 230 25, 270 20 C 320 14, 370 35, 400 58" stroke="#d9e7ef" strokeWidth="3" fill="none" opacity="0.6" />
        </svg>
      </div>

      {/* shallow water in front */}
      <div className="miller-water absolute bottom-0 left-0 h-[22%] w-[200%]" aria-hidden="true" />

      {/* time counter and sound button */}
      <div className="absolute right-4 bottom-4 flex items-center gap-3 sm:right-6">
        <p className="rounded-md bg-space/70 px-3 py-2 text-sm text-ice backdrop-blur" aria-live="off">
          On Earth: {years > 0 && `${years} y `}
          {days} days passed
        </p>
        <button
          type="button"
          onClick={() => setSoundOn(!soundOn)}
          className="rounded-md border border-ice/40 bg-space/70 px-3 py-2 text-sm text-ice backdrop-blur hover:border-ice"
          aria-pressed={soundOn}
        >
          {soundOn ? "Tick sound: on" : "Tick sound: off"}
        </button>
      </div>
    </div>
  );
}

export default MillerWave;
