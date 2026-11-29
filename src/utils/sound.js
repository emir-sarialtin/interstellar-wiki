// Sounds are made with the Web Audio API, so the project needs no audio files.
// Browsers only allow sound after the user clicks something,
// so these functions are only called from click handlers.

let audioContext = null;

function getContext() {
  if (!audioContext) {
    audioContext = new AudioContext();
  }
  return audioContext;
}

// Plays a short tone. frequency in Hz, duration in seconds.
export function playTone(frequency, duration, volume = 0.2) {
  const ctx = getContext();
  const oscillator = ctx.createOscillator();
  const gain = ctx.createGain();

  oscillator.frequency.value = frequency;
  oscillator.connect(gain);
  gain.connect(ctx.destination);

  // fade out at the end so the sound does not "click"
  gain.gain.setValueAtTime(volume, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

  oscillator.start();
  oscillator.stop(ctx.currentTime + duration);
}

// The clock tick from the Miller's planet scene
export function playTick() {
  playTone(1800, 0.04, 0.3);
}

// Short or long beep for morse code
export function playBeep(isLong) {
  playTone(600, isLong ? 0.36 : 0.12, 0.15);
}
