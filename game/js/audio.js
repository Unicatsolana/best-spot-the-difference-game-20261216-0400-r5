// Synthesized WebAudio: no audio files, every sound is a few oscillators.
let ctx = null;
function ac() {
  if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { return null; } }
  if (ctx.state === "suspended") ctx.resume();
  return ctx;
}
function tone(freq, dur, type = "sine", gain = 0.12, delay = 0, slide = 0) {
  const c = ac(); if (!c) return;
  const t = c.currentTime + delay;
  const o = c.createOscillator(), g = c.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t);
  if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(40, freq + slide), t + dur);
  g.gain.setValueAtTime(gain, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(c.destination);
  o.start(t); o.stop(t + dur + 0.02);
}
export const sfx = {
  find(combo = 1) { const base = 660 + Math.min(combo, 9) * 55; tone(base, 0.16, "triangle", 0.14); tone(base * 1.5, 0.22, "sine", 0.1, 0.05); },
  miss() { tone(190, 0.2, "sawtooth", 0.05, 0, -70); },
  hint() { tone(880, 0.3, "sine", 0.07, 0, 320); },
  tick() { tone(1180, 0.05, "square", 0.03); },
  win() { [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.34, "triangle", 0.12, i * 0.11)); },
  daily() { [784, 988, 1175].forEach((f, i) => tone(f, 0.3, "sine", 0.11, i * 0.09)); },
  badge() { tone(1318, 0.4, "triangle", 0.1); tone(1568, 0.45, "sine", 0.08, 0.08); },
};
