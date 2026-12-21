// ROLE: THE BRIDE RETURNS HUD — zoned layout with zero overlap: title/hook
// top-left, DAWN/SEAL top-right above the minimap, task list under the hook,
// weapon bar + choice cards stacked on the right, four big readouts
// (candle oil, yang warmth, her distance, talismans/rice) along the bottom,
// event messages in their own strip above the readouts, hit banners centre.
// Text never covers the candle hand, the bride, or another panel.
// v11: pickup points are amber dots on the floor plan, the interact
// prompt is big centre-screen, controls sit on their own bottom strip,
// and the talisman readout flashes when a pickup lands.
// 18 nights, 72 rooms, 96 paper offerings, 48 talismans.
import { ROOMS, DOORS, WORLD_W, WORLD_H } from './world.js';
const INK='#f3e2c2', RED='#e0342c', AMBER='#ffb454', DIM='rgba(6,3,5,0.68)';
const SHORT=['HALL','MOURNING','CORRIDOR','DOWRY','KITCHEN','COURT'];
function panel(ctx,x,y,w,h){
  ctx.fillStyle=DIM; ctx.strokeStyle='rgba(224,52,44,0.55)'; ctx.lineWidth=2;
  ctx.beginPath(); ctx.roundRect(x,y,w,h,10); ctx.fill(); ctx.stroke();
}
function text(ctx,s,x,y,size,color=INK,align='left',weight=700){
  ctx.fillStyle=color; ctx.font=`${weight} ${size}px Georgia,"Times New Roman",serif`;
  ctx.textAlign=align; ctx.textBaseline='alphabetic';
  ctx.shadowColor='rgba(0,0,0,0.9)'; ctx.shadowBlur=6;
  ctx.fillText(s,x,y); ctx.shadowBlur=0;
}
// Bottom zone: four readouts, x 24..764, y 612..692. Controls line below.
function readouts(ctx,st){
  const items=[
    ['CANDLE OIL', Math.round(st.oil), st.lit?'burning':'OUT'],
    ['YANG WARMTH', Math.round(st.yang), st.lit?'holding':'falling'],
    ['SHE IS', st.brideAwake? Math.max(1,Math.round(st.brideDist/45))+' m' : 'asleep',
      st.brideStun>0?'PINNED '+st.brideStun.toFixed(0)+'s':(st.brideAwake?(st.lit?'following light':'searching blind'):'in the coffin')],
    ['TALISMANS', st.talismans, 'rice ×'+st.rice+' · G/H']];
  items.forEach((it,i)=>{
    const x=24+i*190, y=612;
    panel(ctx,x,y,178,80);
    if(i===3&&st.pickupFlash>0){ ctx.strokeStyle='rgba(255,180,84,0.95)'; ctx.lineWidth=4;
      ctx.beginPath(); ctx.roundRect(x-2,y-2,182,84,10); ctx.stroke(); }
    text(ctx,it[0],x+14,y+24,14,AMBER);
    text(ctx,String(it[1]),x+14,y+62,36,
      (it[0]==='SHE IS'&&st.brideAwake&&st.brideStun<=0)||(it[0]==='TALISMANS'&&st.talismans===0)?RED:INK);
    text(ctx,it[2],x+96,y+60,13,'#cbb79a');
  });
}
// Right zone: weapon bar y 348..426, choice cards y 434..514 / 522..602,
// x 796..1256. Nothing else is drawn in this column.
function weaponBar(ctx,st){
  const x=796,y=348;
  panel(ctx,x,y,460,78);
  text(ctx,'FIGHT HER BACK',x+18,y+26,16,RED);
  text(ctx,`G talisman ×${st.talismans} pin her 4s`,x+18,y+52,17,INK);
  text(ctx,`H rice ×${st.rice} slow her`,x+252,y+52,17,INK);
  text(ctx,st.swordCd>0?`J peachwood sword ${st.swordCd.toFixed(0)}s`:'J peachwood sword knockback',
    x+18,y+72,15,st.swordCd>0?'#8a7a5f':'#cbb79a');
  text(ctx,st.bellCd>0?`K bronze bell ${st.bellCd.toFixed(0)}s`:'K bronze bell repel',
    x+252,y+72,15,st.bellCd>0?'#8a7a5f':'#cbb79a');
}
function choiceCards(ctx,st){
  const cards=[
    ['1  KEEP IT LIT','see the way out',`oil ${Math.round(st.oil)} falling · she follows the light`],
    ['2  SNUFF IT','she loses you',`yang ${Math.round(st.yang)} falling · paper effigies stir`]];
  cards.forEach((c,i)=>{
    const x=796, y=434+i*88;
    panel(ctx,x,y,460,80);
    text(ctx,c[0],x+18,y+32,24,i===0?AMBER:'#9fd8e8');
    text(ctx,c[1],x+238,y+32,18,INK);
    text(ctx,c[2],x+18,y+62,15,'#cbb79a');
  });
}
// Top-right zone: the house floor plan itself (siheyuan: gate south,
// courtyard centre, ancestral hall north, wings east/west), scaled from
// world coords so the map and the house always agree. Door dots on the
// shared walls, you are the amber dot with a heading tick, she is red.
function minimap(ctx,st){
  const x=1028,y=56,w=218,h=122,sx=w/WORLD_W,sy=h/WORLD_H;
  panel(ctx,x-10,y-8,w+20,h+42);
  ROOMS.forEach((r,i)=>{
    const rx=x+r.x*sx, ry=y+r.y*sy;
    ctx.fillStyle=i===st.room?'rgba(224,52,44,0.45)':
      (r.floor==='court'?'rgba(120,150,190,0.16)':'rgba(255,255,255,0.08)');
    ctx.fillRect(rx+1,ry+1,r.w*sx-2,r.h*sy-2);
    text(ctx,r.cn,rx+r.w*sx/2,ry+r.h*sy/2+6,15,INK,'center');
  });
  ctx.fillStyle='#ffb454';
  for(const d of DOORS) ctx.fillRect(x+d.x*sx-2,y+d.y*sy-2,4,4);
  for(const pk of st.pickups||[]){ if(pk.taken) continue;
    ctx.fillStyle=pk.what==='rice'?'#fff3d0':'#ffb454';
    ctx.beginPath(); ctx.arc(x+pk.x*sx,y+pk.y*sy,3.2,0,Math.PI*2); ctx.fill();
    ctx.strokeStyle='rgba(0,0,0,0.8)'; ctx.lineWidth=1; ctx.stroke(); }
  if(st.brideAwake){ ctx.fillStyle='#e0342c';
    ctx.beginPath(); ctx.arc(x+st.bx*sx,y+st.by*sy,4,0,Math.PI*2); ctx.fill(); }
  ctx.strokeStyle='#ffb454'; ctx.lineWidth=2;
  ctx.beginPath(); ctx.moveTo(x+st.px*sx,y+st.py*sy);
  ctx.lineTo(x+st.px*sx+Math.cos(st.pa)*13,y+st.py*sy+Math.sin(st.pa)*13); ctx.stroke();
  ctx.fillStyle='#fff3d0';
  ctx.beginPath(); ctx.arc(x+st.px*sx,y+st.py*sy,3.5,0,Math.PI*2); ctx.fill();
  text(ctx,'72 rooms · ● pickup · 6 open tonight',x+w/2,y+h+24,13,'#cbb79a','center');
}
// Top-left zone under the hook: x 24..524, y 80..206. Room tag is a short
// code right-aligned inside the panel, never over the task verb.
function taskList(ctx,st){
  panel(ctx,24,80,500,126);
  text(ctx,`NIGHT ${st.night} / 18 — seal the hall before dawn`,40,108,18,AMBER);
  st.tasks.forEach((t,i)=>{
    const mark=t.done?'✓':'○';
    text(ctx,`${mark} ${t.verb}`,40,138+i*26,15,t.done?'#8fae7a':INK);
    if(!t.done) text(ctx,SHORT[t.room],508,138+i*26,12,'#cbb79a','right');
  });
}
// Event strip: x 224..772, y 540..596 — above readouts, left of choice cards.
function msgStrip(ctx,st){
  if(st.msgT<=0||!st.msg) return;
  panel(ctx,224,540,476,56);
  ctx.font='700 16px Georgia,"Times New Roman",serif';
  const words=st.msg.split(' '); const lines=[]; let line='';
  for(const w of words){
    if(ctx.measureText(line?line+' '+w:w).width>444&&line){ lines.push(line); line=w; }
    else line=line?line+' '+w:w;
  }
  if(line) lines.push(line);
  lines.slice(0,2).forEach((l,i)=>text(ctx,l,462,565+i*22-(lines.length>1?10:0),16,INK,'center'));
}
// Hit banner: centre, y ~300, clear of task panel (ends 206) and weapon bar.
function banner(ctx,st){
  if(st.bannerT<=0||!st.banner) return;
  ctx.font='700 38px Georgia,"Times New Roman",serif';
  const w=Math.min(760,ctx.measureText(st.banner).width+56);
  panel(ctx,640-w/2,220,w,58);
  text(ctx,st.banner,640,260,38,AMBER,'center');
}
export { panel, text, readouts, choiceCards, weaponBar, minimap, taskList,
  msgStrip, banner, INK, RED, AMBER };
