// Morse code table for letters and numbers
const MORSE = {
  A: ".-",
  B: "-...",
  C: "-.-.",
  D: "-..",
  E: ".",
  F: "..-.",
  G: "--.",
  H: "....",
  I: "..",
  J: ".---",
  K: "-.-",
  L: ".-..",
  M: "--",
  N: "-.",
  O: "---",
  P: ".--.",
  Q: "--.-",
  R: ".-.",
  S: "...",
  T: "-",
  U: "..-",
  V: "...-",
  W: ".--",
  X: "-..-",
  Y: "-.--",
  Z: "--..",
  0: "-----",
  1: ".----",
  2: "..---",
  3: "...--",
  4: "....-",
  5: ".....",
  6: "-....",
  7: "--...",
  8: "---..",
  9: "----.",
};

// "STAY" -> ["...", "-", ".-", "-.--"]
// Characters that are not in the table are skipped. A space becomes "/".
export function toMorse(text) {
  const result = [];
  for (const char of text.toUpperCase()) {
    if (char === " ") result.push("/");
    else if (MORSE[char]) result.push(MORSE[char]);
  }
  return result;
}
