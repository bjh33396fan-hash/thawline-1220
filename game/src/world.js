// ROLE: THAWLINE world rendering — the enclosed ice cellar room, the great block
// with the half-seen thing inside it, Mara with her lantern, and the amber light
// cone that walls, ice stacks and crates cut into shape. Deep indigo + amber only.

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
  // Painted cellar backdrop, darkened toward the corners.
  ctx.drawImage(art.cellar, 0, 0, W, H);
  ctx.fillStyle = 'rgba(4,8,26,0.05)';
  ctx.fillRect(0, 0, W, H);
  const vg = ctx.createRadialGradient(640, 380, 240, 640, 380, 820);
  vg.addColorStop(0, 'rgba(0,0,0,0)');
  vg.addColorStop(1, 'rgba(2,4,16,0.18)');
  ctx.fillStyle = vg;
  ctx.fillRect(0, 0, W, H);

  drawBlock(ctx, art, state);
  drawDoor(ctx, state);
  drawBarrel(ctx, state);
  for (const f of FURNITURE) drawFurniture(ctx, f);
  drawFrozenSpots(ctx, state);
}

function drawBlock(ctx, art, state) {
  const { x, y, w, h } = BLOCK;
  ctx.save();
  roundRect(ctx, x, y, w, h, 18);
  ctx.clip();
  // The thing inside the ice; it leans out as integrity falls.
  const lean = (100 - state.ice) / 100;
  const scale = 1 + lean * 0.16;
  ctx.drawImage(art.thing, x - (w * (scale - 1)) / 2 - lean * 26, y - 30, w * scale, h * 1.18 * scale);
  // Cold blue wash that thins as the ice melts.
  ctx.fillStyle = `rgba(30,70,140,${0.18 - lean * 0.1})`;
  ctx.fillRect(x, y, w, h);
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
  // Cracks spread with damage.
  ctx.strokeStyle = 'rgba(220,240,255,0.55)';
  ctx.lineWidth = 2;
  const cracks = Math.floor(lean * 9);
  for (let i = 0; i < cracks; i++) {
    const cx = x + 50 + ((i * 97) % 240), cy = y + 70 + ((i * 131) % 380);
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + 34, cy + 26);
    ctx.lineTo(cx + 18, cy + 58);
    ctx.stroke();
  }
  ctx.restore();
  // Ice frame + label clear of the face.
  ctx.strokeStyle = 'rgba(150,200,245,0.8)';
  ctx.lineWidth = 4;
  roundRect(ctx, x, y, w, h, 18);
  ctx.stroke();
  ctx.fillStyle = 'rgba(6,12,34,0.88)';
  roundRect(ctx, x + 18, y + h - 52, w - 36, 38, 8);
  ctx.fill();
  ctx.fillStyle = '#cfe6ff';
  ctx.font = 'bold 21px Georgia, serif';
  ctx.textAlign = 'center';
  const stageWord = ['IT SLEEPS IN THE ICE', 'ITS EYE IS OPEN', 'ITS HAND IS OUT', 'IT IS COMING OUT'][state.stage];
  ctx.fillText(stageWord, x + w / 2, y + h - 26);
}

function drawDoor(ctx, state) {
  const { x, y, w, h } = DOOR;
  const dg = ctx.createLinearGradient(x, y, x + w, y);
  dg.addColorStop(0, state.sealed ? '#1d4a2c' : '#4a3419');
  dg.addColorStop(0.5, state.sealed ? '#2a6a3e' : '#6e4f24');
  dg.addColorStop(1, state.sealed ? '#173d24' : '#3c2a12');
  ctx.fillStyle = dg;
  roundRect(ctx, x, y, w, h, 10);
  ctx.fill();
  ctx.strokeStyle = state.sealed ? '#7fd79a' : '#c9a35f';
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.strokeStyle = 'rgba(20,14,6,0.65)';
  ctx.lineWidth = 3;
  for (let i = 1; i < 4; i++) {
    ctx.beginPath(); ctx.moveTo(x + i * w / 4, y + 8); ctx.lineTo(x + i * w / 4, y + h - 8); ctx.stroke();
  }
  ctx.fillStyle = '#22262e';
  ctx.fillRect(x, y + 40, w, 16);
  ctx.fillRect(x, y + h - 56, w, 16);
  ctx.beginPath(); ctx.arc(x + w - 22, y + h / 2, 13, 0, 7);
  ctx.strokeStyle = '#d8b878'; ctx.lineWidth = 5; ctx.stroke();
  ctx.fillStyle = '#e8f2ff';
  ctx.font = 'bold 20px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(state.sealed ? 'SEALED' : 'SEAL DOOR', x + w / 2, y - 14);
  ctx.font = '16px Georgia, serif';
  ctx.fillStyle = '#a9c6ea';
  ctx.fillText('press E', x + w / 2, y + h + 24);
}

function drawBarrel(ctx, state) {
  const { x, y, w, h } = BARREL;
  ctx.fillStyle = '#3a2a18';
  roundRect(ctx, x, y, w, h, 12);
  ctx.fill();
  ctx.strokeStyle = '#c98f3d';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = '#ffb347';
  ctx.font = 'bold 19px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('OIL', x + w / 2, y + 34);
  ctx.font = '15px Georgia, serif';
  ctx.fillStyle = '#ffd9a0';
  ctx.fillText('press F', x + w / 2, y + h + 22);
  if (state.oil < 30) {
    ctx.fillStyle = '#ffdf9e';
    ctx.beginPath();
    ctx.arc(x + w / 2, y - 14 + Math.sin(state.t * 5) * 3, 6, 0, 7);
    ctx.fill();
  }
}

function drawFurniture(ctx, f) {
  if (f.kind === 'ice') {
    const rows = 3;
    for (let r = 0; r < rows; r++) {
      const bh = f.h / rows, by = f.y + r * bh;
      const g = ctx.createLinearGradient(f.x, by, f.x + f.w, by + bh);
      g.addColorStop(0, '#a8cdf2');
      g.addColorStop(0.55, '#5d8fc9');
      g.addColorStop(1, '#2c5288');
      ctx.fillStyle = g;
      roundRect(ctx, f.x + (r % 2) * 8, by + 2, f.w - (r % 2) * 14, bh - 4, 9);
      ctx.fill();
      ctx.strokeStyle = 'rgba(225,244,255,0.75)';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.strokeStyle = 'rgba(255,255,255,0.35)';
      ctx.beginPath();
      ctx.moveTo(f.x + 16, by + bh - 10);
      ctx.lineTo(f.x + f.w * 0.55, by + 10);
      ctx.stroke();
    }
  } else if (f.kind === 'crate') {
    const g = ctx.createLinearGradient(f.x, f.y, f.x, f.y + f.h);
    g.addColorStop(0, '#7a5a30');
    g.addColorStop(1, '#453013');
    ctx.fillStyle = g;
    ctx.fillRect(f.x, f.y, f.w, f.h);
    ctx.strokeStyle = '#c9a35f';
    ctx.lineWidth = 3;
    ctx.strokeRect(f.x, f.y, f.w, f.h);
    ctx.strokeStyle = 'rgba(30,20,8,0.7)';
    for (let i = 1; i < 3; i++) {
      ctx.beginPath(); ctx.moveTo(f.x, f.y + i * f.h / 3); ctx.lineTo(f.x + f.w, f.y + i * f.h / 3); ctx.stroke();
    }
    ctx.strokeStyle = '#a97a3f';
    ctx.beginPath();
    ctx.moveTo(f.x, f.y); ctx.lineTo(f.x + f.w, f.y + f.h);
    ctx.moveTo(f.x + f.w, f.y); ctx.lineTo(f.x, f.y + f.h);
    ctx.stroke();
  } else {
    ctx.fillStyle = '#2c1e10';
    ctx.fillRect(f.x, f.y, f.w, f.h);
    for (let i = 0; i < 5; i++) {
      ctx.fillStyle = ['#5d7ea6', '#7a5a30', '#47688f', '#8a6a3a', '#546f92'][i];
      ctx.fillRect(f.x + 14 + i * 36, f.y - 34, 24, 34);
    }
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
    ctx.font = 'bold 16px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#eaf6ff';
    ctx.fillText(s.label, s.x, s.y - 40);
  }
}

// Amber cone from the lantern toward the aim point, cropped by furniture shadows.
export function drawCone(ctx, state) {
  if (!state.lit) return;
  const lx = state.maraX + (state.facing > 0 ? 86 : -86);
  const ly = FLOOR_Y - 196;
  const ang = Math.atan2(state.aimY - ly, state.aimX - lx);
  const len = 680 * (0.45 + state.oil / 130);
  const spread = 0.34;
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const g = ctx.createRadialGradient(lx, ly, 10, lx, ly, len);
  g.addColorStop(0, 'rgba(255,200,105,0.92)');
  g.addColorStop(0.55, 'rgba(255,160,60,0.52)');
  g.addColorStop(1, 'rgba(255,120,30,0)');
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
  ctx.restore();
  // Furniture shadows cut the cone: redraw silhouettes dark over the light.
  for (const f of FURNITURE) {
    if (f.kind === 'shelf') continue;
    ctx.fillStyle = 'rgba(5,9,26,0.42)';
    ctx.fillRect(f.x + f.w * 0.55, f.y + 8, f.w * 0.45, f.h - 8);
  }
  return { lx, ly, ang, len, spread };
}

export function drawMara(ctx, art, state) {
  const h = 318; // protagonist ~44% of frame height, mid-stride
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
  if (!state.lit) ctx.filter = 'brightness(0.55) saturate(0.7)';
  ctx.drawImage(art.mara, x, y, w, h);
  ctx.restore();
  ctx.filter = 'none';
  // Name label above her head, clear of the figure.
  ctx.font = 'bold 19px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffe2ae';
  ctx.fillText('MARA — KEEPER', state.maraX, y - 14);
}

// The thing loose in the room (stage 3 / melted): a tall dark silhouette.
export function drawLooseThing(ctx, art, state) {
  if (!state.loose) return;
  const h = 430, w = 300;
  const x = state.thingX - w / 2, y = FLOOR_Y - h;
  ctx.save();
  roundRect(ctx, x, y, w, h, 60);
  ctx.clip();
  ctx.drawImage(art.thing, x - 30, y - 40, w + 60, h + 90);
  ctx.fillStyle = 'rgba(3,6,20,0.45)';
  ctx.fillRect(x, y, w, h);
  ctx.restore();
  ctx.font = 'bold 21px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffb0a0';
  ctx.fillText('IT IS OUT — RUN TO THE DOOR', state.thingX, y - 16);
}
