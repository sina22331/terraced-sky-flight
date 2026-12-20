// Procedural WebAudio: soft pentatonic pads, wind, chimes. No files, no
// network. Starts only after a user gesture (browser policy + politeness).
let ctx = null, master = null, padTimer = 0, noteIdx = 0;
const SCALE = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25];

export function startAudio() {
  if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
  try {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    master = ctx.createGain(); master.gain.value = 0.16; master.connect(ctx.destination);
    // gentle wind: filtered noise, slowly breathing
    const len = ctx.sampleRate * 2, buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    const src = ctx.createBufferSource(); src.buffer = buf; src.loop = true;
    const filt = ctx.createBiquadFilter(); filt.type = 'bandpass'; filt.frequency.value = 480; filt.Q.value = 0.6;
    const wg = ctx.createGain(); wg.gain.value = 0.05;
    src.connect(filt).connect(wg).connect(master); src.start();
    const lfo = ctx.createOscillator(); lfo.frequency.value = 0.07;
    const lg = ctx.createGain(); lg.gain.value = 0.025;
    lfo.connect(lg).connect(wg.gain); lfo.start();
  } catch { ctx = null; }
}

export function tickAudio(dt, flying) {
  if (!ctx || !flying) return;
  padTimer -= dt;
  if (padTimer > 0) return;
  padTimer = 2.6;
  const f = SCALE[noteIdx % SCALE.length]; noteIdx += [1, 2, 1, 3][noteIdx % 4];
  for (const [mult, vol] of [[1, 0.10], [2, 0.035], [0.5, 0.05]]) {
    const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = f * mult;
    const g = ctx.createGain(); const t = ctx.currentTime;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.7);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 3.4);
    o.connect(g).connect(master); o.start(t); o.stop(t + 3.5);
  }
}

export function chime(big = false) {
  if (!ctx) return;
  const notes = big ? [523.25, 659.25, 783.99, 1046.5] : [659.25, 987.77];
  notes.forEach((f, i) => {
    const o = ctx.createOscillator(); o.type = 'triangle'; o.frequency.value = f;
    const g = ctx.createGain(); const t = ctx.currentTime + i * 0.09;
    g.gain.setValueAtTime(0.14, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.9);
    o.connect(g).connect(master); o.start(t); o.stop(t + 1);
  });
}

export function splash() {
  if (!ctx) return;
  const len = ctx.sampleRate * 0.5, buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = ctx.createBufferSource(); src.buffer = buf;
  const filt = ctx.createBiquadFilter(); filt.type = 'lowpass'; filt.frequency.value = 1400;
  const g = ctx.createGain(); g.gain.value = 0.22;
  src.connect(filt).connect(g).connect(master); src.start();
}
