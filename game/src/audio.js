// Tiny WebAudio chimes: no assets, everything synthesised on first input.

let ctx = null;
let muted = false;

function ensure() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) ctx = new AC();
  }
  if (ctx && ctx.state === "suspended") ctx.resume();
  return ctx;
}

function tone(freq, at, dur, type = "sine", gain = 0.12) {
  if (muted || !ensure()) return;
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();
  const start = ctx.currentTime + at;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  amp.gain.setValueAtTime(gain, start);
  amp.gain.exponentialRampToValueAtTime(0.0001, start + dur);
  osc.connect(amp).connect(ctx.destination);
  osc.start(start);
  osc.stop(start + dur + 0.02);
}

export const sfx = {
  found(streak) {
    const base = 660 + Math.min(streak, 8) * 55;
    tone(base, 0, 0.22, "sine", 0.14);
    tone(base * 1.5, 0.07, 0.3, "sine", 0.1);
  },
  miss() { tone(180, 0, 0.24, "triangle", 0.1); tone(140, 0.08, 0.3, "triangle", 0.08); },
  hint() { tone(1180, 0, 0.16, "sine", 0.08); tone(1560, 0.1, 0.24, "sine", 0.07); },
  clear() { [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.11, 0.42, "sine", 0.12)); },
  over() { [392, 330, 262].forEach((f, i) => tone(f, i * 0.16, 0.5, "triangle", 0.1)); },
  toggleMute() { muted = !muted; return muted; },
  get muted() { return muted; },
};
