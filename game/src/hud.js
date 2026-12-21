// ROLE: THAWLINE HUD — a near-black information layer over the dark room:
// the hook in large type ("YOUR LANTERN IS MELTING IT"), three large
// readouts (OIL / BODY HEAT / ICE), a short night checklist, and two big
// choice cards that carry their numeric cost (SHINE: ICE falling; DARK:
// HEAT falling). Few text blocks, none over Mara or the thing's face.

import { COUNTS } from './data.js';
import { roundRect, W, H } from './world.js';

function panel(ctx, x, y, w, h) {
  // Near-black indigo: the panel is darkness with amber words on it,
  // not a bright card pasted over the room.
  ctx.fillStyle = 'rgba(7,9,15,0.88)';
  roundRect(ctx, x, y, w, h, 12);
  ctx.fill();
  ctx.strokeStyle = 'rgba(120,160,220,0.34)';
  ctx.lineWidth = 2;
  ctx.stroke();
}

function bar(ctx, x, y, w, label, value, color) {
  // Small label, large number: the number is the readout.
  ctx.textAlign = 'left';
  ctx.fillStyle = '#9db8dc';
  ctx.font = 'bold 15px Georgia, serif';
  ctx.fillText(label, x, y);
  ctx.textAlign = 'right';
  ctx.fillStyle = value < 30 ? '#ff9d8a' : '#ffffff';
  ctx.font = 'bold 40px Georgia, serif';
  ctx.fillText(`${Math.max(0, Math.round(value))}`, x + w, y + 16);
  ctx.fillStyle = 'rgba(255,255,255,0.14)';
  roundRect(ctx, x, y + 26, w, 10, 5);
  ctx.fill();
  ctx.fillStyle = value < 30 ? '#e05a3a' : color;
  roundRect(ctx, x, y + 26, Math.max(6, w * Math.max(0, value) / 100), 10, 5);
  ctx.fill();
}

export function drawHud(ctx, art, state) {
  // Top: the hook in large type over a fading near-black band. The wordmark
  // shrinks to the corner; the dilemma is the headline.
  const band = ctx.createLinearGradient(0, 0, 0, 132);
  band.addColorStop(0, 'rgba(5,6,10,0.92)');
  band.addColorStop(1, 'rgba(5,6,10,0)');
  ctx.fillStyle = band;
  ctx.fillRect(0, 0, W, 132);
  ctx.textAlign = 'left';
  ctx.fillStyle = '#ffd9a0';
  ctx.font = 'bold 20px Georgia, serif';
  ctx.fillText('THAWLINE', 36, 34);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 52px Georgia, serif';
  const banner = state.lit
    ? 'YOUR LANTERN IS MELTING IT'
    : 'DARK — IT REFREEZES';
  ctx.fillText(banner, 34, 88);
  ctx.fillStyle = '#b9cfea';
  ctx.font = 'italic 20px Georgia, serif';
  ctx.fillText(state.lit
    ? 'shine to see the door — dark to keep it frozen'
    : 'you walk blind while your body heat drains', 36, 118);
  ctx.textAlign = 'right';
  ctx.fillStyle = '#a9c6ea';
  ctx.font = 'bold 21px Georgia, serif';
  const dawn = Math.max(0, Math.ceil(state.dawn));
  ctx.fillText(`NIGHT ${state.night}/18 · DAWN ${Math.floor(dawn / 60)}:${String(dawn % 60).padStart(2, '0')}`, 1244, 34);

  // Left checklist, three large lines on near-black: tonight's horror
  // task first in amber, then the frozen thing, then the seal door.
  panel(ctx, 16, 140, 312, 122);
  ctx.textAlign = 'left';
  state.tasks.slice(0, 3).forEach((task, i) => {
    ctx.font = i === 0 ? 'bold 20px Georgia, serif' : '19px Georgia, serif';
    ctx.fillStyle = task.done ? '#7fd79a' : i === 0 ? '#ffd9a0' : '#eaf2ff';
    ctx.fillText(`${task.done ? '☑' : '☐'} ${task.label}`, 32, 174 + i * 34);
  });

  // Three large readouts, clear of the face in the wall beside them.
  panel(ctx, 552, 140, 216, 222);
  bar(ctx, 572, 168, 176, 'OIL', state.oil, '#ffb347');
  bar(ctx, 572, 238, 176, 'BODY HEAT', state.heat, '#ff8a6b');
  bar(ctx, 572, 308, 176, 'ICE HOLDS', state.ice, '#7fc4ff');

  // Two big choice cards along the bottom, each carrying its numeric cost
  // in the same visual block as the choice itself.
  const card = (x, active, edge, title, cost, titleColor) => {
    ctx.fillStyle = 'rgba(6,7,12,0.92)';
    roundRect(ctx, x, 614, 424, 94, 12);
    ctx.fill();
    ctx.strokeStyle = active ? edge : 'rgba(120,160,220,0.30)';
    ctx.lineWidth = active ? 3 : 2;
    ctx.stroke();
    ctx.textAlign = 'left';
    ctx.fillStyle = active ? titleColor : '#8fa8c8';
    ctx.font = 'bold 29px Georgia, serif';
    ctx.fillText(title, x + 22, 652);
    ctx.fillStyle = active ? '#ffffff' : '#7e93b5';
    ctx.font = 'bold 21px Georgia, serif';
    ctx.fillText(cost, x + 22, 686);
  };
  card(16, state.lit, '#ffb347', '1  SHINE — door visible',
    `ICE ${Math.max(0, Math.round(state.ice))} · falling`, '#ffd9a0');
  card(456, !state.lit, '#7fc4ff', '2  DARK — it refreezes',
    `HEAT ${Math.max(0, Math.round(state.heat))} · falling`, '#bfe0ff');

  // Footer counts with grandfather's portrait, bottom right over the ice.
  ctx.drawImage(art.grandfather, 1216, 648, 48, 48);
  ctx.strokeStyle = 'rgba(255,217,160,0.55)';
  ctx.lineWidth = 2;
  ctx.strokeRect(1216, 648, 48, 48);
  ctx.textAlign = 'right';
  ctx.fillStyle = '#c9dcf5';
  ctx.font = 'bold 16px Georgia, serif';
  ctx.save();
  ctx.shadowColor = 'rgba(2,6,24,0.95)';
  ctx.shadowBlur = 7;
  ctx.fillText(`${COUNTS.nights} NIGHTS · ${COUNTS.rooms} ROOMS · ${COUNTS.frozen} FROZEN · ${COUNTS.tools} TOOLS · ${COUNTS.achievements} FEATS`, 1204, 690);
  ctx.restore();
}

export function drawTitle(ctx, art, state) {
  ctx.fillStyle = 'rgba(3,6,20,0.55)';
  ctx.fillRect(0, 0, W, H);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffd9a0';
  ctx.font = 'bold 84px Georgia, serif';
  ctx.fillText('THAWLINE', W / 2, 210);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 30px Georgia, serif';
  ctx.fillText('Your lantern is melting the thing in the ice.', W / 2, 262);
  ctx.font = '24px Georgia, serif';
  ctx.fillStyle = '#cfe2ff';
  ctx.fillText('18 nights · 72 ice rooms · 96 frozen things · 48 tools', W / 2, 306);
  ctx.fillText('A/D walk · mouse aims the light · SHIFT dark · E chip & seal · F refill oil', W / 2, 344);
  ctx.fillStyle = '#ffe2ae';
  ctx.font = 'bold 28px Georgia, serif';
  if (Math.floor(state.t * 2) % 2 === 0) ctx.fillText('PRESS ANY KEY TO BEGIN NIGHT 1', W / 2, 420);
}

export function drawBrief(ctx, state) {
  panel(ctx, 210, 442, 860, 168);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffd9a0';
  ctx.font = 'bold 26px Georgia, serif';
  ctx.fillText(`NIGHT ${state.night} OF 18 — ACT ${state.act}`, W / 2, 482);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'italic 22px Georgia, serif';
  wrapText(ctx, state.brief, W / 2, 516, 800, 29);
  // The night event: what it does while she works tonight.
  ctx.fillStyle = '#ffb0a0';
  ctx.font = '20px Georgia, serif';
  wrapText(ctx, state.event ?? '', W / 2, 578, 800, 27);
}

export function drawEnd(ctx, art, state) {
  ctx.fillStyle = state.ending.id === 'dark' || state.ending.id === 'shine'
    ? 'rgba(14,18,40,0.80)' : 'rgba(2,4,14,0.72)';
  ctx.fillRect(0, 0, W, H);
  if (state.ending.id === 'dark' || state.ending.id === 'shine') {
    // Dawn over the lake gate: pale band + Mara with the red scarf.
    const g = ctx.createLinearGradient(0, 170, 0, 510);
    g.addColorStop(0, '#f7c98a');
    g.addColorStop(0.6, '#7d9cc4');
    g.addColorStop(1, '#1c2c52');
    ctx.fillStyle = g;
    roundRect(ctx, 300, 170, 680, 340, 18);
    ctx.fill();
    ctx.drawImage(art.mara, 560, 216, 170, 290);
    ctx.fillStyle = '#c22f2f';
    ctx.fillRect(598, 270, 96, 20);
  } else {
    // Death: the thing fills the right of the frame, out of the ice —
    // the same feathered wall art, no card frame around it.
    ctx.save();
    ctx.filter = 'brightness(0.92) saturate(0.66)';
    ctx.drawImage(art.thingWall, 796, 44, 500, 625);
    ctx.restore();
    ctx.filter = 'none';
  }
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffd9a0';
  ctx.font = 'bold 52px Georgia, serif';
  ctx.fillText(state.ending.title, W / 2, 150);
  ctx.fillStyle = '#ffffff';
  ctx.font = '24px Georgia, serif';
  wrapText(ctx, state.ending.text, W / 2, 540, 900, 32);
  ctx.fillStyle = '#a9c6ea';
  ctx.font = 'bold 22px Georgia, serif';
  ctx.fillText(`Nights kept ${state.night}/18 · Frozen things ${state.found}/96 · Tools ${COUNTS.tools} · Feats ${state.feats}/60`, W / 2, 632);
  ctx.fillStyle = '#ffe2ae';
  ctx.fillText('PRESS R TO KEEP THE CELLAR AGAIN', W / 2, 672);
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(' ');
  let line = '', yy = y;
  for (const word of words) {
    if (ctx.measureText(`${line} ${word}`).width > maxWidth && line) {
      ctx.fillText(line, x, yy);
      line = word; yy += lineHeight;
    } else line = line ? `${line} ${word}` : word;
  }
  ctx.fillText(line, x, yy);
}
