// ROLE: THAWLINE game loop — 18 nights keeping the ice cellar. Walk with A/D,
// aim the lantern with the mouse, SHIFT for darkness, E to chip frozen things
// and seal the door, F to refill oil, 1/2 for the SHINE/DARK choice, R restart.
// Shining on the great block melts it (ICE falls, the thing wakes in stages);
// darkness refreezes it while body heat drains. Four endings, data in data.js.

import { NIGHTS, FROZEN_THINGS, ENDINGS } from './data.js';
import { W, H, BLOCK, DOOR, BARREL, loadArt, drawRoom, drawCone, drawMara, drawLooseThing } from './world.js';
import { drawHud, drawTitle, drawBrief, drawEnd } from './hud.js';
import { startAudio, sfx } from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const art = loadArt();
const keys = new Set();
let mouse = { x: 1060, y: 300 };

const state = {
  mode: 'title', t: 0, night: 1, act: 1, brief: '', stage: 0,
  maraX: 470, facing: 1, moving: false, aimX: 1060, aimY: 300,
  lit: true, melting: false, oil: 78, heat: 100, ice: 100, dawn: 150,
  sealed: false, loose: false, thingX: 1060, found: 0, feats: 0,
  tasks: [], spots: [], ending: null, briefUntil: 0, knockAt: 8,
};

function startNight(n) {
  const def = NIGHTS[n - 1];
  state.night = n; state.act = def.act; state.brief = def.brief;
  state.stage = def.stage; state.dawn = def.dawnSeconds;
  state.event = def.event;
  state.oil = def.oilStart; state.heat = 100; state.ice = 100;
  state.lit = true; state.sealed = false; state.loose = false;
  state.maraX = 470; state.facing = 1; state.mode = 'play';
  state.briefUntil = state.t + 4.5;
  const tonights = FROZEN_THINGS.filter((f) => f.night === n).slice(0, 2);
  state.spots = tonights.map((f, i) => ({
    x: [520, 772][i], y: 548, label: f.name.toUpperCase(), taken: false,
  }));
  // Tonight's horror task first, in large type on the checklist; then the
  // frozen thing to chip out, then the seal door before dawn.
  state.tasks = [
    { label: def.task, done: false },
    { label: `Chip out: ${tonights[0]?.name ?? 'the scarf'}`, done: false },
    { label: 'Seal the door before dawn', done: false },
  ];
}

function endGame(id) {
  state.ending = ENDINGS.find((e) => e.id === id);
  state.mode = 'end';
  state.feats = Math.min(60, state.found + state.night * 2);
  if (id === 'melted' || id === 'froze') sfx.death(); else sfx.dawn();
}

function coneHitsBlock() {
  if (!state.lit) return false;
  const lx = state.maraX + (state.facing > 0 ? 68 : -68), ly = 622 - 158;
  const ang = Math.atan2(state.aimY - ly, state.aimX - lx);
  const bx = BLOCK.x + BLOCK.w / 2, by = BLOCK.y + 190;
  const toBlock = Math.atan2(by - ly, bx - lx);
  const dist = Math.hypot(bx - lx, by - ly);
  return Math.abs(ang - toBlock) < 0.34 && dist < 620 * (0.45 + state.oil / 130);
}

function update(dt) {
  state.t += dt;
  if (state.mode !== 'play') return;
  const def = NIGHTS[state.night - 1];
  // Movement: darkness slows her, the room bounds her.
  const left = keys.has('a') || keys.has('arrowleft');
  const right = keys.has('d') || keys.has('arrowright');
  const speed = state.lit ? 265 : 150;
  state.moving = left !== right;
  if (left) { state.maraX -= speed * dt; state.facing = -1; }
  if (right) { state.maraX += speed * dt; state.facing = 1; }
  state.maraX = Math.max(120, Math.min(880, state.maraX));
  state.aimX = mouse.x; state.aimY = mouse.y;
  if (mouse.x !== state.maraX) state.facing = mouse.x > state.maraX ? 1 : -1;

  // Resources: oil burns lit, heat drains dark, ice melts under the cone.
  if (state.lit) state.oil -= dt * 1.15;
  if (state.oil <= 0) { state.oil = 0; state.lit = false; }
  state.heat += state.lit ? dt * 2.2 : -dt * (state.oil <= 0 ? 5.5 : 2.6);
  state.heat = Math.max(0, Math.min(100, state.heat));
  state.melting = coneHitsBlock();
  if (state.melting) {
    state.ice -= dt * 4.2 * def.meltRate;
    if (Math.random() < dt * 6) sfx.crack();
  } else if (!state.lit) {
    state.ice += dt * 1.5; // darkness refreezes it
  }
  state.ice = Math.max(0, Math.min(100, state.ice));
  state.stage = state.loose ? 3 : Math.max(def.stage, state.ice < 45 ? 2 : state.ice < 75 ? 1 : 0);
  state.dawn -= dt;
  sfx.setDrone(1 - state.ice / 100);
  if (state.t > state.knockAt) {
    state.knockAt = state.t + 9 + Math.random() * 8;
    if (state.stage >= 2) sfx.voice(); else sfx.knock();
  }

  // The thing loose: it walks for Mara; the seal door is the only way out.
  if (state.ice <= 0 && !state.loose) { state.loose = true; state.thingX = 1010; sfx.knock(); }
  if (state.loose) {
    state.thingX -= dt * 92;
    if (Math.abs(state.thingX - state.maraX) < 70) return endGame('melted');
  }
  if (state.heat <= 0) return endGame('froze');
  if (state.dawn <= 0) {
    // Dawn: the buyer arrives. Sealed or not decides the last night.
    if (state.night >= 18) return endGame(state.sealed ? 'dark' : 'shine');
    return startNight(state.night + 1);
  }
}

function interact() {
  if (state.mode !== 'play') return;
  // Chip a frozen thing.
  for (let i = 0; i < state.spots.length; i++) {
    const s = state.spots[i];
    if (!s.taken && Math.abs(state.maraX - s.x) < 80) {
      s.taken = true; state.found++; state.tasks[1].done = true; sfx.chip();
      return;
    }
  }
  // Seal / escape at the door.
  if (Math.abs(state.maraX - (DOOR.x + DOOR.w / 2)) < 95) {
    // Sealing with the ice unbroken means tonight's horror task was kept.
    state.sealed = true; state.tasks[2].done = true; state.tasks[0].done = state.ice > 0;
    sfx.seal();
    if (state.loose || state.night >= 18) {
      endGame(state.night >= 18 && state.lit ? 'shine' : 'dark');
    } else {
      startNight(state.night + 1);
    }
  }
}

function refill() {
  if (state.mode === 'play' && Math.abs(state.maraX - (BARREL.x + BARREL.w / 2)) < 85) {
    state.oil = 100; state.lit = true; sfx.chip();
  }
}

addEventListener('keydown', (e) => {
  const k = e.key.toLowerCase();
  startAudio();
  if (state.mode === 'title') { startNight(1); return; }
  if (state.mode === 'end') { if (k === 'r') { state.found = 0; startNight(1); } return; }
  keys.add(k);
  if (k === 'shift' || k === '2') state.lit = false;
  if (k === '1') state.lit = state.oil > 0;
  if (k === 'e') interact();
  if (k === 'f') refill();
  if (k === 'r') { state.found = 0; startNight(1); }
});
addEventListener('keyup', (e) => {
  const k = e.key.toLowerCase();
  keys.delete(k);
  if (k === 'shift' && state.oil > 0) state.lit = true;
});
addEventListener('pointermove', (e) => {
  const r = canvas.getBoundingClientRect();
  mouse.x = (e.clientX - r.left) * W / r.width;
  mouse.y = (e.clientY - r.top) * H / r.height;
});
addEventListener('pointerdown', () => {
  startAudio();
  if (state.mode === 'title') startNight(1);
  else if (state.mode === 'play') interact();
});

// Deterministic screenshot states: ?shot=cover|choice|death|escape
function applyShot(name) {
  startNight(name === 'escape' ? 18 : 7);
  state.briefUntil = 0;
  if (name === 'cover') {
    Object.assign(state, { maraX: 398, aimX: 1067, aimY: 214, oil: 64, heat: 82, ice: 57, dawn: 161, found: 31 });
    mouse = { x: 1067, y: 214 };
    state.spots[0].taken = true; state.tasks[1].done = true;
    state.melting = true;
  } else if (name === 'choice') {
    Object.assign(state, { maraX: 620, aimX: 300, aimY: 420, lit: false, oil: 22, heat: 31, ice: 38, dawn: 74, found: 44 });
    mouse = { x: 300, y: 420 };
    state.facing = -1; state.stage = 2;
  } else if (name === 'death') {
    Object.assign(state, { night: 13, found: 58, feats: 41 });
    endGame('melted');
  } else if (name === 'escape') {
    Object.assign(state, { found: 87, feats: 52 });
    endGame('dark');
  }
}

const shot = new URLSearchParams(location.search).get('shot');
let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (!shot) update(dt); else state.t += dt;
  drawRoom(ctx, art, state);
  drawCone(ctx, state);
  drawLooseThing(ctx, art, state);
  drawMara(ctx, art, state);
  if (state.mode === 'title') drawTitle(ctx, art, state);
  else if (state.mode === 'end') drawEnd(ctx, art, state);
  else {
    drawHud(ctx, art, state);
    if (state.t < state.briefUntil) drawBrief(ctx, state);
  }
  requestAnimationFrame(frame);
}

// Start drawing at once; art pops in as it loads, and shot states are set
// synchronously so screenshot renders are deterministic.
if (shot) applyShot(shot);
requestAnimationFrame(frame);
