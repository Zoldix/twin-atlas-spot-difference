// Tiny WebAudio chimes, synthesized in code — no audio files, no network.

let ctx = null;
let muted = false;

function ensureContext() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) ctx = new AC();
  }
  if (ctx && ctx.state === "suspended") ctx.resume();
  return ctx;
}

function tone(freq, start, dur, type = "sine", gain = 0.12) {
  const ac = ensureContext();
  if (!ac || muted) return;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  amp.gain.setValueAtTime(gain, ac.currentTime + start);
  amp.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + start + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(ac.currentTime + start);
  osc.stop(ac.currentTime + start + dur + 0.02);
}

export const sound = {
  unlock() { ensureContext(); },
  toggleMute() { muted = !muted; return muted; },
  get muted() { return muted; },
  found(combo) {
    const base = 523 + Math.min(combo, 8) * 45;
    tone(base, 0, 0.16, "triangle", 0.16);
    tone(base * 1.5, 0.07, 0.22, "triangle", 0.14);
  },
  wrong() { tone(164, 0, 0.22, "sawtooth", 0.07); },
  hint() { tone(880, 0, 0.14, "sine", 0.1); tone(1174, 0.1, 0.2, "sine", 0.09); },
  click() { tone(660, 0, 0.06, "triangle", 0.06); },
  caseDone() { [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.11, 0.3, "triangle", 0.14)); },
  timeUp() { [392, 330, 262].forEach((f, i) => tone(f, i * 0.16, 0.3, "triangle", 0.12)); },
};
