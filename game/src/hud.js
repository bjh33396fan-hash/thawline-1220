// ROLE: THAWLINE HUD — few large readouts on dark furniture: top banner with the
// dilemma, left night checklist, right OIL / BODY HEAT / ICE bars, bottom choice
// card and grandfather's note. Text never covers Mara or the thing in the ice.

import { COUNTS, GRANDFATHER_NOTES } from './data.js';
import { roundRect, W, H } from './world.js';

function panel(ctx, x, y, w, h) {
  ctx.fillStyle = 'rgba(22,36,82,0.88)';
  roundRect(ctx, x, y, w, h, 12);
  ctx.fill();
  ctx.strokeStyle = 'rgba(140,185,240,0.55)';
  ctx.lineWidth = 2;
  ctx.stroke();
}

function bar(ctx, x, y, w, label, value, color) {
  ctx.textAlign = 'left';
  ctx.fillStyle = '#dceeff';
  ctx.font = 'bold 20px Georgia, serif';
  ctx.fillText(label, x, y);
  ctx.textAlign = 'right';
  ctx.fillStyle = value < 30 ? '#ff9d8a' : '#ffffff';
  ctx.font = 'bold 26px Georgia, serif';
  ctx.fillText(`${Math.max(0, Math.round(value))}`, x + w, y + 2);
  ctx.fillStyle = 'rgba(255,255,255,0.16)';
  roundRect(ctx, x, y + 10, w, 16, 8);
  ctx.fill();
  ctx.fillStyle = value < 30 ? '#e05a3a' : color;
  roundRect(ctx, x, y + 10, Math.max(6, w * Math.max(0, value) / 100), 16, 8);
  ctx.fill();
}

export function drawHud(ctx, art, state) {
  // Top banner: title, dilemma, night and dawn clock.
  panel(ctx, 16, 12, 1248, 66);
  ctx.textAlign = 'left';
  ctx.fillStyle = '#ffd9a0';
  ctx.font = 'bold 34px Georgia, serif';
  ctx.fillText('THAWLINE', 36, 56);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 27px Georgia, serif';
  const banner = state.melting
    ? 'IT IS MELTING — SHINE OR DARK?'
    : state.lit ? 'YOUR LIGHT IS ITS THAW' : 'DARK — IT REFREEZES, YOU WALK BLIND';
  ctx.fillText(banner, 300, 56);
  ctx.textAlign = 'right';
  ctx.fillStyle = '#a9c6ea';
  ctx.font = 'bold 24px Georgia, serif';
  const dawn = Math.max(0, Math.ceil(state.dawn));
  ctx.fillText(`NIGHT ${state.night}/18 · DAWN ${Math.floor(dawn / 60)}:${String(dawn % 60).padStart(2, '0')}`, 1244, 56);

  // Left checklist.
  panel(ctx, 16, 92, 272, 212);
  ctx.textAlign = 'left';
  ctx.fillStyle = '#ffd9a0';
  ctx.font = 'bold 21px Georgia, serif';
  ctx.fillText(`TONIGHT — ACT ${state.act}`, 34, 124);
  ctx.font = '20px Georgia, serif';
  state.tasks.forEach((task, i) => {
    ctx.fillStyle = task.done ? '#7fd79a' : '#eaf2ff';
    ctx.fillText(`${task.done ? '☑' : '☐'} ${task.label}`, 34, 156 + i * 34);
  });
  ctx.fillStyle = '#a9c6ea';
  ctx.font = '17px Georgia, serif';
  ctx.fillText(`Frozen things found ${state.found}/96`, 34, 156 + state.tasks.length * 34 + 2);

  // Right readouts, clear of the ice block face beside them.
  panel(ctx, 640, 92, 246, 196);
  bar(ctx, 660, 128, 206, 'OIL', state.oil, '#ffb347');
  bar(ctx, 660, 182, 206, 'BODY HEAT', state.heat, '#ff8a6b');
  bar(ctx, 660, 236, 206, 'ICE HOLDS', state.ice, '#7fc4ff');

  // Bottom choice card + grandfather note + footer counts.
  panel(ctx, 16, 632, 1248, 76);
  ctx.textAlign = 'left';
  ctx.font = 'bold 23px Georgia, serif';
  ctx.fillStyle = state.lit ? '#ffd9a0' : '#8fa8c8';
  ctx.fillText('1  SHINE — see the door, melt it free', 36, 664);
  ctx.fillStyle = !state.lit ? '#bfe0ff' : '#8fa8c8';
  ctx.fillText('2  DARK — it refreezes, walk blind', 36, 694);
  // Grandfather portrait + note.
  ctx.drawImage(art.grandfather, 700, 638, 58, 58);
  ctx.strokeStyle = 'rgba(255,217,160,0.7)';
  ctx.lineWidth = 2;
  ctx.strokeRect(700, 638, 58, 58);
  ctx.fillStyle = '#ffe2ae';
  ctx.font = 'italic 20px Georgia, serif';
  ctx.fillText(`“${GRANDFATHER_NOTES[(state.night - 1) % GRANDFATHER_NOTES.length]}”`, 772, 664);
  ctx.fillStyle = '#a9c6ea';
  ctx.font = 'bold 16px Georgia, serif';
  ctx.fillText(`${COUNTS.nights} NIGHTS · ${COUNTS.rooms} ROOMS · ${COUNTS.frozen} FROZEN · ${COUNTS.tools} TOOLS · ${COUNTS.achievements} FEATS`, 772, 694);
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
  panel(ctx, 240, 470, 800, 128);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffd9a0';
  ctx.font = 'bold 26px Georgia, serif';
  ctx.fillText(`NIGHT ${state.night} OF 18 — ACT ${state.act}`, W / 2, 512);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'italic 23px Georgia, serif';
  wrapText(ctx, state.brief, W / 2, 548, 740, 30);
}

export function drawEnd(ctx, art, state) {
  ctx.fillStyle = state.ending.id === 'dark' || state.ending.id === 'shine'
    ? 'rgba(20,26,54,0.66)' : 'rgba(2,4,14,0.58)';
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
    // Death: the thing fills the right of the frame, out of the ice.
    ctx.save();
    roundRect(ctx, 820, 110, 380, 480, 24);
    ctx.clip();
    ctx.drawImage(art.thing, 790, 70, 440, 560);
    ctx.restore();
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
