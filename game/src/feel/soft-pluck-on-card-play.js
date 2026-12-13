// A soft pluck when a card lands, a chime when a planted part blooms.
let ctx = null;
function tone(freq, dur, gain) {
  try {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const amp = ctx.createGain();
    osc.frequency.value = freq;
    amp.gain.setValueAtTime(gain, ctx.currentTime);
    amp.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
    osc.connect(amp).connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + dur);
  } catch { /* sound is a garnish, never a gate */ }
}
export function pluck() { tone(520, 0.14, 0.08); }
export function bloomChime() { tone(780, 0.3, 0.07); setTimeout(() => tone(1040, 0.36, 0.06), 110); }
