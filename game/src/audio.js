// ROLE: THAWLINE sound — ice crackle when the lantern melts the block, a low
// cellar drone, knocks from inside the ice, and the thing practising a voice.
// WebAudio only, started on the first key so browsers allow it.

let ctx = null, droneGain = null;

export function startAudio() {
  if (ctx) return;
  try {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.value = 52;
    droneGain = ctx.createGain();
    droneGain.gain.value = 0.035;
    osc.connect(droneGain).connect(ctx.destination);
    osc.start();
  } catch { ctx = null; }
}

function blip(freq, dur, gain, type = 'sine') {
  if (!ctx) return;
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type; o.frequency.value = freq;
  g.gain.setValueAtTime(gain, ctx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur);
  o.connect(g).connect(ctx.destination);
  o.start(); o.stop(ctx.currentTime + dur);
}

export const sfx = {
  crack: () => blip(900 + Math.random() * 1400, 0.09, 0.05, 'triangle'),
  knock: () => { blip(120, 0.22, 0.16, 'sine'); setTimeout(() => blip(105, 0.26, 0.14, 'sine'), 340); },
  chip: () => blip(1600, 0.07, 0.07, 'square'),
  seal: () => blip(196, 0.5, 0.14, 'triangle'),
  voice: () => { blip(330, 0.4, 0.05); setTimeout(() => blip(262, 0.55, 0.05), 300); },
  death: () => blip(65, 1.6, 0.2, 'sawtooth'),
  dawn: () => { blip(523, 0.5, 0.07); setTimeout(() => blip(784, 0.7, 0.07), 260); },
  setDrone: (level) => { if (droneGain) droneGain.gain.value = 0.02 + level * 0.06; },
};
