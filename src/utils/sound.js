// Sounds are made with the Web Audio API, so the project needs no audio files.
// Browsers only allow sound after the user clicks something,
// so these functions are only called after a click.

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

// A clock sound: a very short burst of noise through a filter sounds like wood.
// The "tick" is higher than the "tock", so together they sound like a real clock.
export function playClock(isTick) {
  const ctx = getContext();
  const length = 0.06;

  // white noise
  const buffer = ctx.createBuffer(1, ctx.sampleRate * length, ctx.sampleRate);
  const samples = buffer.getChannelData(0);
  for (let i = 0; i < samples.length; i++) {
    samples[i] = Math.random() * 2 - 1;
  }
  const noise = ctx.createBufferSource();
  noise.buffer = buffer;

  // the filter keeps only one part of the noise
  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.value = isTick ? 3200 : 1900;
  filter.Q.value = 6;

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(isTick ? 1.2 : 1.4, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + length);

  noise.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  noise.start();
}

// Short or long beep for morse code
export function playBeep(isLong) {
  playTone(600, isLong ? 0.36 : 0.12, 0.15);
}
