// ROLE: THAWLINE world rendering — the enclosed ice cellar room, the thing
// half-seen inside the right ice wall itself (no frame: feathered ice-crack
// edges melt into the painted cellar), Mara with her lantern, and the amber
// light cone that painted furniture sprites (ice stack, crate, seal door, oil
// barrel, shelf — same painterly style as Mara and the backdrop) cut into
// shape with contact shadows. Deep indigo + amber only. 18 nights, 72 rooms,
// 96 frozen things, 48 tools (data in data.js).

export const W = 1280, H = 720;
export const FLOOR_Y = 622;
export const BLOCK = { x: 902, y: 96, w: 330, h: 526 }; // the great ice block, right wall
export const DOOR = { x: 176, y: 336, w: 104, h: 286 }; // seal door, left
export const BARREL = { x: 330, y: 520, w: 62, h: 102 }; // oil barrel

// Furniture that crops the light cone and gives the room its enclosed shape.
export const FURNITURE = [
  { x: 596, y: 470, w: 128, h: 152, kind: 'ice' },
  { x: 726, y: 540, w: 104, h: 82, kind: 'crate' },
  { x: 96, y: 556, w: 64, h: 66, kind: 'crate' },
  { x: 78, y: 470, w: 72, h: 66, kind: 'ice' },
  { x: 640, y: 128, w: 190, h: 26, kind: 'shelf' },
];

export function loadArt() {
  const art = {};
  for (const [key, src] of Object.entries({
    mara: 'assets/mara.png', thing: 'assets/thing.jpg',
    cellar: 'assets/cellar.jpg', grandfather: 'assets/grandfather.jpg',
    door: 'assets/door.png', iceStack: 'assets/ice-stack.png',
    crate: 'assets/crate.png', barrel: 'assets/barrel.png',
    shelf: 'assets/shelf.png', thingWall: 'assets/thing-wall.png',
  })) {
    const img = new Image();
    img.src = src;
    art[key] = img;
  }
  return art;
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
export { roundRect };

export function drawRoom(ctx, art, state) {
  // Painted cellar backdrop pulled down about a stop and a half: this is a
  // horror room, so darkness is the ground and only the lantern cone pool
  // and the thing's face in the ice wall are allowed to be bright.
  ctx.save();
  ctx.filter = 'brightness(0.14) saturate(0.30)';
  ctx.drawImage(art.cellar, 0, 0, W, H);
  ctx.restore();
  ctx.filter = 'none';
  ctx.fillStyle = 'rgba(5,6,11,0.34)';
  ctx.fillRect(0, 0, W, H);
  const vg = ctx.createRadialGradient(640, 380, 220, 640, 380, 820);
  vg.addColorStop(0, 'rgba(0,0,0,0)');
  vg.addColorStop(1, 'rgba(1,3,12,0.42)');
  ctx.fillStyle = vg;
  ctx.fillRect(0, 0, W, H);

  drawBlock(ctx, art, state);
  for (const f of FURNITURE) drawFurniture(ctx, art, f);
  drawDoor(ctx, art, state);
  drawBarrel(ctx, art, state);
  drawFrozenSpots(ctx, state);
  drawAtmosphere(ctx, state);
  drawForeground(ctx, state);
}

// Horror atmosphere as dark layers and small bright points only, so the
// room stays near-black: ground fog, melt drips and a reflecting puddle,
// eyes watching from the dark, a shape under the floor ice, Mara's long
// shadow on the back wall, cold light under the seal door, and cracks
// radiating out of the thing's face through the wall.
function drawAtmosphere(ctx, state) {
  const t = state.t;
  // Cold light breathing under the seal door and at its edge.
  const slit = 0.35 + Math.sin(t * 1.7) * 0.10;
  const dg = ctx.createLinearGradient(150, 0, 310, 0);
  dg.addColorStop(0, 'rgba(165,195,225,0)');
  dg.addColorStop(0.5, `rgba(165,195,225,${slit})`);
  dg.addColorStop(1, 'rgba(165,195,225,0)');
  ctx.fillStyle = dg;
  ctx.fillRect(150, FLOOR_Y - 4, 160, 7);
  ctx.fillRect(300, 392, 4, 226);
  // A distant corridor arch in the back wall, colder than the room.
  ctx.fillStyle = 'rgba(120,150,190,0.10)';
  ctx.beginPath();
  ctx.moveTo(528, 470); ctx.lineTo(528, 330);
  ctx.quadraticCurveTo(575, 272, 622, 330);
  ctx.lineTo(622, 470); ctx.closePath(); ctx.fill();
  // Mara's long shadow thrown across the back wall away from her lantern.
  // It is longer than she is, and its posture is not quite hers: head
  // tilted further, one arm raised that she is not raising.
  ctx.fillStyle = 'rgba(0,0,0,0.50)';
  ctx.beginPath();
  ctx.ellipse(state.maraX + 235, 392, 46, 148, -0.32, 0, 7);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(state.maraX + 292, 248, 30, 0, 7);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(state.maraX + 262, 330);
  ctx.lineTo(state.maraX + 348, 238);
  ctx.lineTo(state.maraX + 366, 252);
  ctx.lineTo(state.maraX + 288, 356);
  ctx.closePath();
  ctx.fill();
  // Eyes in the dark, left of the corridor. They blink; they do not move.
  const blink = (t % 4.7) < 4.45 ? 1 : 0.12;
  ctx.fillStyle = `rgba(225,238,250,${0.75 * blink})`;
  for (const ex of [318, 336]) {
    ctx.beginPath(); ctx.arc(ex, 318, 3.2, 0, 7); ctx.fill();
  }
  // A blurred figure under the floor ice, face turned up, perfectly still.
  ctx.fillStyle = 'rgba(8,12,24,0.55)';
  ctx.beginPath();
  ctx.ellipse(700, 648, 120, 20, 0, 0, 7);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(622, 642, 17, 0, 7);
  ctx.fill();
  ctx.fillStyle = 'rgba(170,200,230,0.10)';
  ctx.beginPath();
  ctx.ellipse(700, 644, 132, 22, 0, 0, 7);
  ctx.fill();
  // Melt drips falling from the wall and the shelf, and the puddle below
  // the block catching a streak of lantern light.
  ctx.fillStyle = 'rgba(205,228,248,0.65)';
  for (let i = 0; i < 9; i++) {
    const dx = 880 + i * 44 + Math.sin(i * 7.3) * 12;
    const dy = 300 + ((t * 130 + i * 97) % 300);
    ctx.fillRect(dx, dy, 2, 9);
  }
  const pg = ctx.createRadialGradient(1010, 640, 6, 1010, 640, 190);
  pg.addColorStop(0, 'rgba(245,200,135,0.30)');
  pg.addColorStop(0.5, 'rgba(160,190,225,0.16)');
  pg.addColorStop(1, 'rgba(160,190,225,0)');
  ctx.fillStyle = pg;
  ctx.beginPath();
  ctx.ellipse(1010, 640, 200, 26, 0, 0, 7);
  ctx.fill();
  // Cracks radiating from the thing's face out through the ice wall.
  ctx.strokeStyle = 'rgba(215,235,250,0.19)';
  ctx.lineWidth = 1.6;
  const fx = 1108, fy = 252;
  for (let i = 0; i < 8; i++) {
    const a = 2.5 + i * 0.42;
    const len = 150 + (i % 3) * 90;
    ctx.beginPath();
    ctx.moveTo(fx + Math.cos(a) * 70, fy + Math.sin(a) * 70);
    ctx.lineTo(fx + Math.cos(a) * len * 0.6, fy + Math.sin(a) * len * 0.6 + 14);
    ctx.lineTo(fx + Math.cos(a) * len, fy + Math.sin(a) * len + 34);
    ctx.stroke();
  }
  // Cold fog hugging the floor, drifting in slow bands.
  for (let i = 0; i < 4; i++) {
    const fy2 = 566 + i * 24;
    const drift = Math.sin(t * 0.35 + i * 1.9) * 46;
    const fog = ctx.createRadialGradient(640 + drift, fy2, 40, 640 + drift, fy2, 640);
    fog.addColorStop(0, `rgba(175,198,224,${0.09 - i * 0.015})`);
    fog.addColorStop(1, 'rgba(175,198,224,0)');
    ctx.fillStyle = fog;
    ctx.beginPath();
    ctx.ellipse(640 + drift, fy2, 660, 30, 0, 0, 7);
    ctx.fill();
  }
}

// Foreground silhouettes press the frame: icicles overhead and ice shards
// at the lower corners, near-black with a faint cold rim. The room is
// seen through them, which is what makes the wall feel deep.
function drawForeground(ctx, state) {
  ctx.fillStyle = 'rgba(3,5,10,0.94)';
  const teeth = [150, 86, 196, 64, 120, 52, 92, 58, 132, 70, 178, 96, 142];
  ctx.beginPath();
  ctx.moveTo(0, 0);
  teeth.forEach((len, i) => {
    const x = i * (W / (teeth.length - 1));
    ctx.lineTo(x + 26, len);
    ctx.lineTo(x + 52, 0);
  });
  ctx.lineTo(W, 0);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(160,195,230,0.20)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  teeth.forEach((len, i) => {
    const x = i * (W / (teeth.length - 1));
    ctx.moveTo(x + 8, 4);
    ctx.lineTo(x + 26, len);
  });
  ctx.stroke();
  // Lower corner shards.
  for (const [sx, dir] of [[0, 1], [W, -1]]) {
    ctx.fillStyle = 'rgba(3,5,10,0.92)';
    ctx.beginPath();
    ctx.moveTo(sx, H);
    ctx.lineTo(sx + dir * 210, H);
    ctx.lineTo(sx + dir * 96, H - 118);
    ctx.lineTo(sx + dir * 52, H - 52);
    ctx.lineTo(sx, H - 168);
    ctx.closePath();
    ctx.fill();
  }
}

function drawBlock(ctx, art, state) {
  const { x, y, w, h } = BLOCK;
  // No frame, no card: the thing is half-seen inside the right ice wall
  // itself. thing-wall.png carries irregular feathered ice-crack alpha on
  // its left/top/bottom edges and bleeds off the right edge of the frame,
  // so face and hand emerge from the same painted wall as the backdrop.
  const lean = (100 - state.ice) / 100;
  const scale = 1 + lean * 0.10;
  // Face and hand together span well over half the frame height, cropped
  // by the dark ice at the edges — half-seen, never presented whole.
  const tw = 528 * scale, th = tw * 1.37;
  const tx = W - tw + 34 - lean * 26, ty = y - 96 - (th - 660) / 2;
  // Cold indigo glow in the wall around it, thinning as the ice melts.
  const glow = ctx.createRadialGradient(x + w / 2, y + 230, 60, x + w / 2, y + 230, 430);
  glow.addColorStop(0, `rgba(96,128,168,${0.15 - lean * 0.07})`);
  glow.addColorStop(1, 'rgba(70,92,128,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(x - 190, y - 60, w + 220, h + 90);
  ctx.save();
  ctx.filter = 'brightness(0.71) saturate(0.58)';
  ctx.drawImage(art.thingWall, tx, ty, tw, th);
  ctx.restore();
  ctx.filter = 'none';
  // Dark ice closes over its left side: a soft shadow gradient eats the
  // feathered edge so the wall, not the picture, decides what is seen.
  const shade = ctx.createLinearGradient(tx, 0, tx + tw * 0.60, 0);
  shade.addColorStop(0, 'rgba(4,5,9,0.92)');
  shade.addColorStop(0.55, 'rgba(4,5,9,0.45)');
  shade.addColorStop(1, 'rgba(4,5,9,0)');
  ctx.fillStyle = shade;
  ctx.fillRect(tx, ty, tw * 0.60, th);
  // Her brother, frozen opposite it deeper in the same wall: a faint
  // upright silhouette with the knot of the scarf at his throat, half
  // lost in the dark ice to the left of the thing's face.
  ctx.fillStyle = 'rgba(10,16,30,0.62)';
  ctx.beginPath();
  ctx.ellipse(tx + tw * 0.30, ty + th * 0.52, 34, 118, 0.06, 0, 7);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(tx + tw * 0.30, ty + th * 0.335, 24, 0, 7);
  ctx.fill();
  ctx.fillStyle = 'rgba(150,44,40,0.55)';
  ctx.fillRect(tx + tw * 0.30 - 17, ty + th * 0.385, 34, 9);
  // Dark ice closes over the lower wall too: only face, scarf and the
  // long hand stay lit; the rest is depth, not picture.
  const sink = ctx.createLinearGradient(0, ty + th * 0.42, 0, ty + th);
  sink.addColorStop(0, 'rgba(4,5,9,0)');
  sink.addColorStop(1, 'rgba(4,5,9,0.62)');
  ctx.fillStyle = sink;
  ctx.fillRect(tx, ty + th * 0.42, tw, th * 0.58);
  // Frost haze drifting over the lower wall, softening the join to the floor.
  const haze = ctx.createLinearGradient(0, y + h - 170, 0, y + h + 26);
  haze.addColorStop(0, 'rgba(150,175,205,0)');
  haze.addColorStop(1, 'rgba(135,160,190,0.18)');
  ctx.fillStyle = haze;
  ctx.fillRect(x - 120, y + h - 170, w + 150, 196);
  // Melt rivulets when the cone is on it.
  if (state.melting) {
    ctx.strokeStyle = 'rgba(190,225,255,0.4)';
    ctx.lineWidth = 2;
    for (let i = 0; i < 7; i++) {
      const rx = x + 40 + i * 42 + Math.sin(state.t * 3 + i) * 4;
      const top = y + 90 + (i % 3) * 60;
      ctx.beginPath();
      ctx.moveTo(rx, top);
      ctx.lineTo(rx + 5, top + 90 + ((state.t * 60 + i * 50) % 90));
      ctx.stroke();
    }
  }
  // Cracks spread through the wall with damage, wandering past where a
  // frame would have been.
  ctx.strokeStyle = 'rgba(220,240,255,0.30)';
  ctx.lineWidth = 2;
  const cracks = 3 + Math.floor(lean * 8);
  for (let i = 0; i < cracks; i++) {
    const cx = x - 26 + ((i * 97) % 300), cy = y + 46 + ((i * 131) % 430);
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + 38, cy + 30);
    ctx.lineTo(cx + 20, cy + 66);
    ctx.lineTo(cx + 52, cy + 96);
    ctx.stroke();
  }
  // Stage label written on the ice itself — shadowed text, no pill, no box.
  ctx.save();
  ctx.shadowColor = 'rgba(2,6,24,0.95)';
  ctx.shadowBlur = 9;
  ctx.fillStyle = '#d9ecff';
  ctx.font = 'bold 23px Georgia, serif';
  ctx.textAlign = 'center';
  const stageWord = ['IT SLEEPS IN THE ICE', 'ITS EYE IS OPEN', 'ITS HAND IS OUT', 'IT IS COMING OUT'][state.stage];
  ctx.fillText(stageWord, x + w / 2 + 16, y + h - 16);
  ctx.restore();
}

// Painted sprite anchored by its base centre, with a contact shadow so it
// sits in the room instead of floating over the backdrop.
function drawSprite(ctx, img, cx, baseY, w) {
  const h = w * (img.naturalHeight / Math.max(1, img.naturalWidth));
  ctx.fillStyle = 'rgba(0,0,0,0.65)';
  ctx.beginPath();
  ctx.ellipse(cx, baseY + 5, w * 0.48, Math.max(7, w * 0.07), 0, 0, 7);
  ctx.fill();
  ctx.save();
  ctx.filter = 'brightness(0.42) saturate(0.48)';
  ctx.drawImage(img, cx - w / 2, baseY - h, w, h);
  ctx.restore();
  ctx.filter = 'none';
  return h;
}

function drawDoor(ctx, art, state) {
  const { x, w } = DOOR;
  const cx = x + w / 2;
  const h = drawSprite(ctx, art.door, cx, FLOOR_Y + 4, 158);
  if (state.sealed) {
    // Sealed reads as a cold green wash over the painted door.
    ctx.fillStyle = 'rgba(46,160,90,0.28)';
    ctx.beginPath();
    ctx.ellipse(cx, FLOOR_Y - h / 2, 72, h / 2, 0, 0, 7);
    ctx.fill();
  }
  // No label: the painted door with its ring and frost reads on its own,
  // and the choice cards carry the words that matter.
  if (state.sealed) {
    ctx.save();
    ctx.shadowColor = 'rgba(2,6,24,0.95)';
    ctx.shadowBlur = 8;
    ctx.fillStyle = '#9fe8b4';
    ctx.font = 'bold 20px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('SEALED', cx, FLOOR_Y - h - 12);
    ctx.restore();
  }
}

function drawBarrel(ctx, art, state) {
  const { x, w } = BARREL;
  const cx = x + w / 2 - 34; // painted barrel sits left of Mara's path
  const h = drawSprite(ctx, art.barrel, cx, FLOOR_Y + 4, 104);
  if (state.oil < 30) {
    ctx.fillStyle = '#ffdf9e';
    ctx.beginPath();
    ctx.arc(cx, FLOOR_Y - h - 34 + Math.sin(state.t * 5) * 3, 6, 0, 7);
    ctx.fill();
  }
}

function drawFurniture(ctx, art, f) {
  // Same painted sprites as Mara and the backdrop — no code-drawn icons.
  // Each piece is anchored to the floor line (shelf to the wall) so the
  // room reads as one enclosed cellar at judge size.
  if (f.kind === 'ice') {
    const big = f.w > 100;
    drawSprite(ctx, art.iceStack, f.x + f.w / 2, FLOOR_Y + 4, big ? 176 : 112);
  } else if (f.kind === 'crate') {
    const big = f.w > 100;
    drawSprite(ctx, art.crate, f.x + f.w / 2, FLOOR_Y + 4, big ? 140 : 92);
  } else {
    // Wall shelf with jars and a lit lantern, high on the back wall.
    const w = 276, h = w * (art.shelf.naturalHeight / Math.max(1, art.shelf.naturalWidth));
    ctx.fillStyle = 'rgba(0,0,0,0.45)';
    ctx.beginPath();
    ctx.ellipse(f.x + f.w / 2, f.y + h - 6, w * 0.44, 10, 0, 0, 7);
    ctx.fill();
    ctx.save();
    ctx.filter = 'brightness(0.40) saturate(0.44)';
    ctx.drawImage(art.shelf, f.x + f.w / 2 - w / 2, f.y - 34, w, h);
    ctx.restore();
    ctx.filter = 'none';
  }
}

function drawFrozenSpots(ctx, state) {
  for (const s of state.spots) {
    if (s.taken) continue;
    const pulse = 0.65 + Math.sin(state.t * 4 + s.x) * 0.35;
    ctx.fillStyle = `rgba(160,215,255,${0.25 * pulse})`;
    ctx.beginPath(); ctx.arc(s.x, s.y, 30, 0, 7); ctx.fill();
    ctx.fillStyle = '#dff1ff';
    ctx.beginPath(); ctx.arc(s.x, s.y, 9, 0, 7); ctx.fill();
    // No name label: the checklist names it, the glow in the ice marks it.
  }
}

// Amber cone from the lantern toward the aim point, cropped by furniture shadows.
export function drawCone(ctx, state) {
  if (!state.lit) return;
  const lx = state.maraX + (state.facing > 0 ? 68 : -68);
  const ly = FLOOR_Y - 158;
  const ang = Math.atan2(state.aimY - ly, state.aimX - lx);
  // The flame gutters: cone reach and pool edge tremble a few percent.
  const flicker = 1 + Math.sin(state.t * 13.7) * 0.022 + Math.sin(state.t * 29.3) * 0.014;
  const len = 680 * (0.45 + state.oil / 130) * flicker;
  const spread = 0.30;
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const g = ctx.createRadialGradient(lx, ly, 10, lx, ly, len);
  g.addColorStop(0, 'rgba(255,218,160,0.80)');
  g.addColorStop(0.55, 'rgba(248,190,110,0.35)');
  g.addColorStop(1, 'rgba(240,165,85,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(lx, ly);
  ctx.arc(lx, ly, len, ang - spread, ang + spread);
  ctx.closePath();
  ctx.fill();
  // Lantern halo.
  const halo = ctx.createRadialGradient(lx, ly, 2, lx, ly, 110);
  halo.addColorStop(0, 'rgba(255,215,140,0.85)');
  halo.addColorStop(1, 'rgba(255,160,60,0)');
  ctx.fillStyle = halo;
  ctx.beginPath(); ctx.arc(lx, ly, 110, 0, 7); ctx.fill();
  // The light pool where the cone lands: the one warm pool in the dark,
  // spilling over the ice stack and crate toward the wall.
  const px = lx + Math.cos(ang) * len * 0.62, py = ly + Math.sin(ang) * len * 0.62 + 90;
  const pool = ctx.createRadialGradient(px, py, 8, px, py, 230);
  pool.addColorStop(0, 'rgba(250,205,140,0.30)');
  pool.addColorStop(1, 'rgba(242,180,105,0)');
  ctx.fillStyle = pool;
  ctx.beginPath();
  ctx.ellipse(px, py, 250, 105, 0, 0, 7);
  ctx.fill();
  ctx.restore();
  // Furniture shadows cut the cone: soft dark wedges thrown away from the
  // lantern behind each floor piece, so the light visibly breaks on them.
  for (const f of FURNITURE) {
    if (f.kind === 'shelf') continue;
    const cx = f.x + f.w / 2, top = FLOOR_Y - f.h;
    const dir = cx >= lx ? 1 : -1;
    const sg = ctx.createLinearGradient(cx, 0, cx + dir * 190, 0);
    sg.addColorStop(0, 'rgba(6,7,12,0.40)');
    sg.addColorStop(1, 'rgba(6,7,12,0)');
    ctx.fillStyle = sg;
    ctx.beginPath();
    ctx.moveTo(cx, top + 16);
    ctx.lineTo(cx + dir * 190, top + 58);
    ctx.lineTo(cx + dir * 190, FLOOR_Y + 8);
    ctx.lineTo(cx, FLOOR_Y + 8);
    ctx.closePath();
    ctx.fill();
  }
  return { lx, ly, ang, len, spread };
}

export function drawMara(ctx, art, state) {
  const h = 252; // protagonist ~35% of frame height: small against the wall
  const w = h * (art.mara.naturalWidth / Math.max(1, art.mara.naturalHeight));
  const bob = state.moving ? Math.abs(Math.sin(state.t * 9)) * 7 : Math.sin(state.t * 2) * 2;
  const x = state.maraX - w / 2, y = FLOOR_Y - h - bob;
  // Contact shadow.
  ctx.fillStyle = 'rgba(0,0,0,0.5)';
  ctx.beginPath();
  ctx.ellipse(state.maraX, FLOOR_Y + 8, w * 0.42, 15, 0, 0, 7);
  ctx.fill();
  ctx.save();
  if (state.facing < 0) {
    ctx.translate(state.maraX * 2, 0);
    ctx.scale(-1, 1);
  }
  ctx.filter = state.lit
    ? 'brightness(0.90) saturate(0.68)'
    : 'brightness(0.50) saturate(0.55)';
  ctx.drawImage(art.mara, x, y, w, h);
  ctx.restore();
  ctx.filter = 'none';
  // Her breath fogs in the cold, puffing toward the wall she watches.
  for (let i = 0; i < 3; i++) {
    const phase = (state.t * 0.55 + i / 3) % 1;
    const bx = state.maraX + state.facing * (34 + phase * 52);
    const by = y + 52 - phase * 16;
    ctx.fillStyle = `rgba(215,230,245,${0.20 * (1 - phase)})`;
    ctx.beginPath();
    ctx.arc(bx, by, 7 + phase * 15, 0, 7);
    ctx.fill();
  }
  // No name label: she is the small lit figure on the diagonal between
  // the door and the thing, and the hook line above names her lantern.
}

// The thing loose in the room (stage 3 / melted): the same feathered
// wall art, now standing in the room with a contact shadow — no frame,
// no rounded card, darkened so it reads as a silhouette against the ice.
export function drawLooseThing(ctx, art, state) {
  if (!state.loose) return;
  const h = 470, w = h * 0.8;
  const x = state.thingX - w / 2, y = FLOOR_Y - h;
  ctx.fillStyle = 'rgba(0,0,0,0.55)';
  ctx.beginPath();
  ctx.ellipse(state.thingX, FLOOR_Y + 8, w * 0.4, 15, 0, 0, 7);
  ctx.fill();
  ctx.save();
  ctx.filter = 'brightness(0.72) saturate(0.66)';
  ctx.drawImage(art.thingWall, x, y, w, h);
  ctx.restore();
  ctx.filter = 'none';
  ctx.save();
  ctx.shadowColor = 'rgba(2,6,24,0.95)';
  ctx.shadowBlur = 9;
  ctx.font = 'bold 21px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffb0a0';
  ctx.fillText('IT IS OUT — RUN TO THE DOOR', state.thingX, y - 16);
  ctx.restore();
}
