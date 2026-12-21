// ROLE: THE BRIDE RETURNS — 《回门》 main loop, FIRST PERSON. You keep your
// dead brother's ancestral hall through 18 vigil nights of ghost marriage
// (72 rooms, 96 paper offerings, 48 talismans) through your own eyes: your
// hand and red candle low in frame, WASD walks, mouse / arrow keys turn;
// the rooms are REAL 3D SOLIDS (WebGL): walls with thickness, pillars,
// lattice windows, plank and stone floors, beamed ceilings, volumetric
// coffins, altar tables, well and stove, doorways cut through shared
// walls with carved illustrated frames, couplets, stone thresholds and
// hanging red lanterns. No painted vista, no parallax fake: perspective
// is true as you walk and turn. v11: your candle is a real point light
// in the scene — walk close and walls, furniture and her face come up
// warm out of the dark; snuffed, the house drops to silhouettes. Pickups beacon amber
// with their name in big letters; walk close, the prompt says press E,
// and the count jumps. All objects are illustrated sprites, never code-drawn. Your red candle shows the way out — and shows her where you are:
// lit, she follows the light fast and looms in doorways; snuffed, she loses
// you but yang drains and paper effigies turn their heads in the dark.
// Knock-and-name events (Q answers, silence is safe), the mirror showing
// her behind you, suona, falling tablets; three located tasks a night.
// You can fight her back: G throws a talisman that pins her 4s, H scatters
// glutinous rice she must crawl through, J swings the peachwood sword to
// knock her back, K rings the bronze bell to repel her and the effigies —
// talismans and rice are limited and picked up around the house.
// Oil/yang/her-distance/talisman readouts; death, dawn, substitute endings.
// Any key begins.
import { NIGHTS, TASK_POOL, ENDINGS, COUNTS } from './data.js';
import { ROOMS, DOORS, FURN, ASSETS, loadAssets, roomAt, collide, drawSprite, drawFirstPerson, drawCandleHand, project, doorBetween, nextRoomToward } from './world.js';
import { panel, text, readouts, choiceCards, weaponBar, minimap, taskList, msgStrip, banner, INK, RED, AMBER } from './hud.js';
import { initAudio, sfx } from './audio.js';

const cv=document.getElementById('game'), ctx=cv.getContext('2d');
const params=new URLSearchParams(location.search);
const shot=params.get('shot');
const keys={};
const st={};
function reset(night=1){
  const def=NIGHTS[Math.min(night,18)-1];
  Object.assign(st,{
    mode: shot? 'play':'title', night, t:0, dawn:150-night*3,
    px:1920, py:1830, pa:-Math.PI/2, horizon:352, moving:false, turning:0,
    lit:true, oil:82, yang:86, flasks:2, seal:0,
    talismans:3, rice:2, swordCd:0, bellCd:0, brideStun:0, brideSlow:0,
    banner:'', bannerT:0, slashT:0, riceZones:[],
    pickups:[
      {what:'talisman',room:0,x:1920,y:430,taken:false,respawn:0},
      {what:'talisman',room:2,x:3200,y:1620,taken:false,respawn:0},
      {what:'talisman',room:3,x:640,y:640,taken:false,respawn:0},
      {what:'rice',room:4,x:640,y:1620,taken:false,respawn:0},
      {what:'rice',room:5,x:1600,y:1500,taken:false,respawn:0}],
    bx:3200, by:560, brideAwake:false, brideDist:9999, brideLose:0,
    brideSpeed:def.brideSpeed, wakeAt:def.wakeAfter,
    room:5, roomFlash:3, msg:'', msgT:0,
    event:null, eventT:14, effigyTurn:false, heartT:0, suonaT:0, stepT:0,
    walkPhase:0, bridePhase:0, shake:0, mirrorT:0,
    nearPickup:null, nearTask:null, pickupFlash:0,
    tasks:def.tasks.map(id=>{const t=TASK_POOL.find(x=>x.id===id);return {...t,done:false};}),
    brief:def.brief, ending:null, knockAnswered:0, hidden:false
  });
}
reset(1);
function say(m,dur=4){ st.msg=m; st.msgT=dur; }
function shout(m,dur=2.2){ st.banner=m; st.bannerT=dur; }
function brideRel(){
  let rel=Math.atan2(st.by-st.py,st.bx-st.px)-st.pa;
  while(rel>Math.PI)rel-=Math.PI*2; while(rel<-Math.PI)rel+=Math.PI*2;
  return rel;
}
function knockBride(dist){
  const d=Math.hypot(st.bx-st.px,st.by-st.py)||1;
  st.bx+=(st.bx-st.px)/d*dist; st.by+=(st.by-st.py)/d*dist;
  [st.bx,st.by]=collide(st.bx,st.by,26);
  st.brideDist=Math.hypot(st.px-st.bx,st.py-st.by);
}
// --- fighting back: four countermeasures, limited, with cooldowns ---
function useTalisman(){
  if(st.talismans<=0){ say('No talismans left — pick up 符 papers around the house.'); return; }
  if(!st.brideAwake||st.brideDist>950||Math.abs(brideRel())>0.75){
    say('No target — face her, within reach, then throw the talisman (G).',3); return; }
  st.talismans--; st.brideStun=4; knockBride(170);
  sfx.talisman();
  shout(`符 TALISMAN PINS HER — ${Math.round(st.brideDist/45)} m`);
  say('The talisman sticks to her forehead. She freezes, silk still swinging. Run — or finish the task.',4);
}
function useRice(){
  if(st.rice<=0){ say('No glutinous rice left — a pouch waits in the kitchen.'); return; }
  st.rice--;
  st.riceZones.push({x:st.px,y:st.py,t:22});
  sfx.rice(); shout('糯米 RICE SCATTERED');
  say('Glutinous rice across the floor. She must crawl through it, grain by grain.',4);
}
function useSword(){
  if(st.swordCd>0){ say(`Peachwood sword recovering (${st.swordCd.toFixed(0)}s).`,2); return; }
  st.slashT=0.28; sfx.sword();
  if(st.brideAwake&&st.brideDist<300&&Math.abs(brideRel())<0.9){
    st.swordCd=3; st.brideStun=Math.max(st.brideStun,1.4); knockBride(330);
    shout(`桃木剑 KNOCKED BACK — ${Math.round(st.brideDist/45)} m`);
    say('Peachwood bites. She reels back into the dark, sleeves smoking.',4);
  }else{ st.swordCd=1; say('The peachwood sword cuts empty air. She must be close (J).',2.5); }
}
function useBell(){
  if(st.bellCd>0){ say(`Bronze bell still ringing (${st.bellCd.toFixed(0)}s).`,2); return; }
  st.bellCd=8; sfx.bell(); st.effigyTurn=false;
  if(st.brideAwake&&st.brideDist<760){
    st.brideSlow=3.5; knockBride(140);
    shout(`铜铃 BELL REPELS HER — ${Math.round(st.brideDist/45)} m`);
    say('The bronze bell tolls. Paper heads bow; she covers her ears and retreats.',4);
  }else{ shout('铜铃 BELL TOLLS'); say('The bell tolls. Every paper head bows back to the wall.',3.5); }
}
addEventListener('keydown',e=>{
  const k=e.key.toLowerCase();
  if(st.mode==='title'){ startPlay(); return; }
  if((st.mode==='dead'||st.mode==='dawn') && k==='r'){ reset(1); st.mode='play'; return; }
  keys[k]=true; keys[e.key]=true;
  if(k==='shift'){ st.lit=!st.lit&&st.oil>0; say(st.lit?'The red candle flares. She can see you now.':'Snuffed. Darkness hides you — and eats your yang.'); }
  if(k==='1'){ st.lit=st.oil>0; say('You keep it lit. The way out is clear. So are you.'); }
  if(k==='2'){ st.lit=false; say('You snuff it. Somewhere, paper heads turn.'); }
  if(k==='e') tryTask();
  if(k==='g') useTalisman();
  if(k==='h') useRice();
  if(k==='j') useSword();
  if(k==='k') useBell();
  if(k==='f'){
    if(st.flasks>0&&st.oil<95){ st.flasks--; st.oil=Math.min(100,st.oil+55); st.lit=true; say(`Oil added (${st.flasks} flasks left). The flame stands straight.`); }
    else say('No oil flask — refill in the kitchen.');
  }
  if(k==='q'&&st.event==='knock'){
    st.event=null; st.knockAnswered++; st.brideAwake=true; st.brideSpeed+=26;
    sfx.sting(); say('You answered. Now she knows your voice — and your name is hers.',5);
  }
  if(['arrowup','arrowdown','arrowleft','arrowright',' '].includes(k)) e.preventDefault();
});
addEventListener('keyup',e=>{ keys[e.key.toLowerCase()]=false; keys[e.key]=false; });
// Mouse turns your head: moving the mouse pans the whole room past you.
cv.addEventListener('pointermove',e=>{
  if(st.mode!=='play'||shot) return;
  st.pa+=(e.movementX||0)*0.0022;
});
cv.addEventListener('pointerdown',()=>{ if(st.mode==='title') startPlay(); });
function startPlay(){ initAudio(); st.mode='play'; say(st.brief,6); }
function taskWorld(t){ return [ROOMS[t.room].x+t.x, ROOMS[t.room].y+t.y]; }
function tryPickup(){
  const pk=st.nearPickup;
  if(!pk||pk.taken) return false;
  pk.taken=true; pk.respawn=45; sfx.pickup(); st.pickupFlash=1.2;
  if(pk.what==='talisman'){ st.talismans=Math.min(6,st.talismans+1);
    shout(`拾取符纸 TALISMAN ×${st.talismans}`);
    say(`Talisman 符 picked up (×${st.talismans}). Face her and press G to pin her 4s.`,4); }
  else { st.rice=Math.min(4,st.rice+1);
    shout(`拾取糯米 RICE ×${st.rice}`);
    say(`Glutinous rice 糯米 picked up (×${st.rice}). Press H to scatter a slow zone.`,4); }
  return true;
}
function tryTask(){
  // whichever is nearer wins the E press: a pickup under your hand or
  // the task marker — never a surprise swap
  if(st.nearPickup&&(!st.nearTask||(st.nearPickupDist??999)<=(st.nearTaskDist??999))){
    if(tryPickup()) return;
  }
  for(const t of st.tasks){
    if(t.done) continue;
    const [tx,ty]=taskWorld(t);
    if(Math.hypot(st.px-tx,st.py-ty)<150){
      t.done=true; st.seal+=34; st.yang=Math.min(100,st.yang+8);
      if(t.id==='oil'){ st.flasks+=2; st.oil=100; }
      sfx.seal(); if(t.id==='drum')sfx.drum(); if(t.id==='bell')sfx.bell(); if(t.id==='paper')sfx.paper();
      say(`Done: ${t.verb}. Seal ${Math.min(100,st.seal)}%.`,4);
      if(st.tasks.every(x=>x.done)){
        if(st.night>=18){ st.mode='dawn'; st.ending=ENDINGS[0]; sfx.dawn(); }
        else { const n=st.night+1; reset(n); st.mode='play'; say(`Night ${n}. ${st.brief}`,6); sfx.bell(); }
      }
      return;
    }
  }
  say('Nothing within reach — follow the amber beacon, walk close, press E.',2.5);
}
const EVENTS=['knock','mirror','effigy','suona','tablet'];
function fireEvent(){
  const ev=EVENTS[Math.floor(Math.random()*EVENTS.length)];
  st.event=ev; st.eventT=18+Math.random()*10;
  if(ev==='knock'){ sfx.knock(); say('Knock. Knock. Knock. “Brother… open the door.”  Q = answer · stay silent = safe',6); }
  if(ev==='mirror'){ sfx.sting(); st.mirrorT=4.5; say('In the bronze mirror she stands behind you. Do not turn around.',5); }
  if(ev==='effigy'){ st.effigyTurn=true; say('The paper effigies have turned their heads. All of them. Toward you.',5); setTimeout(()=>st.effigyTurn=false,6000); }
  if(ev==='suona'){ sfx.suona(0.7); say('A suona wails from the courtyard — the wedding band is coming closer.',5); }
  if(ev==='tablet'){ sfx.knock(); say('Your brother’s spirit tablet just fell face-down by itself.',5); }
}
function update(dt){
  if(st.mode!=='play') return;
  st.t+=dt; st.dawn-=dt; st.msgT-=dt; st.roomFlash-=dt; st.mirrorT-=dt;
  st.bannerT-=dt; st.slashT-=dt;
  st.swordCd=Math.max(0,st.swordCd-dt); st.bellCd=Math.max(0,st.bellCd-dt);
  st.brideStun=Math.max(0,st.brideStun-dt); st.brideSlow=Math.max(0,st.brideSlow-dt);
  for(const z of st.riceZones) z.t-=dt;
  st.riceZones=st.riceZones.filter(z=>z.t>0);
  // pickups are taken by hand: walk close, big prompt, press E.
  st.pickupFlash=Math.max(0,(st.pickupFlash||0)-dt);
  st.nearPickup=null; st.nearPickupDist=9999; let bestPk=300;
  for(const pk of st.pickups){
    if(pk.taken){ pk.respawn-=dt; if(pk.respawn<=0) pk.taken=false; continue; }
    const d=Math.hypot(st.px-pk.x,st.py-pk.y);
    if(d<bestPk){ bestPk=d; st.nearPickup=pk; st.nearPickupDist=d; }
  }
  st.nearTask=null; st.nearTaskDist=9999;
  for(const t of st.tasks){
    if(t.done) continue;
    const [tx,ty]=taskWorld(t);
    const d=Math.hypot(st.px-tx,st.py-ty);
    if(d<190&&d<st.nearTaskDist){ st.nearTask=t; st.nearTaskDist=d; }
  }
  if(st.dawn<=0){ st.mode='dawn'; st.ending=st.seal>=68?ENDINGS[0]:ENDINGS[3]; sfx.dawn(); return; }
  // --- first-person movement: W/S along your gaze, A/D strafe,
  //     arrow keys / mouse turn your head. The room streams past you.
  st.turning=(keys['arrowright']?1:0)-(keys['arrowleft']?1:0);
  st.pa+=st.turning*2.1*dt;
  const fwd=(keys['w']||keys['arrowup']?1:0)-(keys['s']||keys['arrowdown']?1:0);
  const strafe=(keys['d']?1:0)-(keys['a']?1:0);
  const speed=265*(st.yang<30?0.55:1)*(st.lit?1:0.85);
  st.moving=!!(fwd||strafe);
  if(st.moving){
    const ca=Math.cos(st.pa), sa=Math.sin(st.pa);
    const len=Math.hypot(fwd,strafe)||1;
    st.px+=(ca*fwd-sa*strafe)/len*speed*dt;
    st.py+=(sa*fwd+ca*strafe)/len*speed*dt;
    st.walkPhase+=dt*8.5;
    st.stepT-=dt; if(st.stepT<=0){ sfx.step(); st.stepT=0.36; }
  }
  [st.px,st.py]=collide(st.px,st.py,30);
  const room=roomAt(st.px,st.py);
  if(room!==st.room){ st.room=room; st.roomFlash=2.6; say(`${ROOMS[room].cn} — ${ROOMS[room].name}`,2.6); }
  // head-bob + fear shake move the horizon, never a sprite
  const near0=st.brideAwake?Math.max(0,1-st.brideDist/620):0;
  st.shake=near0*near0*7;
  st.horizon=352+(st.moving?Math.sin(st.walkPhase*2)*5:Math.sin(st.t*1.6)*1.5)
    +(st.shake?Math.sin(st.t*47)*st.shake:0);
  // candle / yang consequences in seconds
  if(st.lit){ st.oil-=dt*1.15; st.yang=Math.min(100,st.yang+dt*0.7);
    if(st.oil<=0){ st.oil=0; st.lit=false; say('The candle drowns in its own oil. Only your breathing is left.',5); sfx.breath(); } }
  else { st.yang-=dt*2.6; if(Math.random()<dt*0.25) sfx.breath();
    if(Math.random()<dt*0.35) st.effigyTurn=true; }
  if(st.yang<=0){ st.mode='dead'; st.ending=ENDINGS[2]; sfx.sting(); return; }
  // bride AI: pathfinds room to room through the doors toward your light
  if(!st.brideAwake && st.t>st.wakeAt){ st.brideAwake=true; sfx.suona(0.4); say('From the mourning hall: silk dragging on stone. She is up.',5); }
  st.brideDist=Math.hypot(st.px-st.bx,st.py-st.by);
  st.hidden=!st.lit && !st.moving && FURN.some(f=>f.hide&&
    Math.hypot(st.px-(f.x+f.w/2),st.py-(f.y+f.h/2))<170);
  if(st.brideAwake&&st.brideStun>0){
    // pinned by a talisman / reeling from peachwood: she cannot move
    st.bridePhase+=dt*2;
    st.brideDist=Math.hypot(st.px-st.bx,st.py-st.by);
  }else if(st.brideAwake){
    let tx=st.px, ty=st.py, sp=st.brideSpeed*1.35;
    if(st.brideSlow>0) sp*=0.45;
    if(st.riceZones.some(z=>Math.hypot(st.bx-z.x,st.by-z.y)<175)) sp*=0.22;
    const broom=roomAt(st.bx,st.by);
    if(broom!==st.room){ const nxt=nextRoomToward(broom,st.room); [tx,ty]=doorBetween(broom,nxt); }
    if(st.lit){ sp*=1.55; st.brideLose=0; }
    else if(st.hidden){ st.brideLose+=dt; sp*=0.35;
      tx=st.bx+Math.sin(st.t*0.7)*160; ty=st.by+Math.cos(st.t*0.9)*90;
      if(st.brideLose>5){ st.brideAwake=false; st.wakeAt=st.t+16; st.bx=3200; st.by=560;
        say('She drifts back to the coffin. The hall exhales.',4); } }
    else sp*=0.85;
    const d=Math.hypot(tx-st.bx,ty-st.by)||1;
    if(d>14){ st.bx+=(tx-st.bx)/d*sp*dt; st.by+=(ty-st.by)/d*sp*dt; }
    st.bridePhase+=dt*7;
    [st.bx,st.by]=collide(st.bx,st.by,26);
    st.brideDist=Math.hypot(st.px-st.bx,st.py-st.by);
    if(st.brideDist<58){ st.mode='dead'; st.ending=ENDINGS[1]; sfx.sting(); return; }
    const near=Math.max(0,1-st.brideDist/720);
    st.heartT-=dt; if(near>0.25&&st.heartT<=0){ sfx.heart(near); st.heartT=1.1-near*0.55; }
    st.suonaT-=dt; if(near>0.45&&st.suonaT<=0){ sfx.suona(near); st.suonaT=4; }
  }
  st.eventT-=dt;
  if(st.eventT<=0){ if(st.event==='knock'){ st.event=null; say('You stayed silent. The knocking stops. Silence is a locked door.',4); } fireEvent(); }
}
// ---------- rendering ----------
function drawScene(cover=false){
  const extras=[];
  for(const t of st.tasks){
    if(t.done) continue;
    const [tx,ty]=taskWorld(t);
    extras.push({kind:'marker',wx:tx,wy:ty,label:'任务 TASK'});
  }
  if(st.brideAwake||cover)
    extras.push({kind:'bride',wx:st.bx,wy:st.by,flip:st.px<st.bx});
  for(const pk of st.pickups) if(!pk.taken)
    extras.push({kind:'pickup',what:pk.what,wx:pk.x,wy:pk.y});
  for(const z of st.riceZones) extras.push({kind:'ricezone',wx:z.x,wy:z.y});
  drawFirstPerson(ctx,st,extras);
  if(cover){ ctx.fillStyle='rgba(8,4,8,0.04)'; ctx.fillRect(0,0,1280,720); }
  // mirror event: her reflection, close behind your shoulder
  if(st.mirrorT>0&&ASSETS.bride)
    drawSprite(ctx,'bride',1010,700,520,0.42,true);
  // darkness / candle vignette from your own eyes
  const dark=cover?0.10:(st.lit?0.18:0.55);
  const vg=ctx.createRadialGradient(640,380,150,640,380,820);
  vg.addColorStop(0,'rgba(0,0,0,0)'); vg.addColorStop(1,`rgba(2,2,6,${dark})`);
  ctx.fillStyle=vg; ctx.fillRect(0,0,1280,720);
  if(!st.lit&&!cover){ ctx.fillStyle='rgba(1,1,5,0.18)'; ctx.fillRect(0,0,1280,720); }
  if(st.yang<35){ ctx.fillStyle=`rgba(170,210,235,${(35-st.yang)/35*0.20})`; ctx.fillRect(0,0,1280,720); }
  const near=Math.max(0,1-st.brideDist/580);
  if(st.brideAwake&&near>0.2)
    ctx.fillStyle=`rgba(160,10,18,${near*0.18*(0.7+0.3*Math.sin(st.t*6))})`,ctx.fillRect(0,0,1280,720);
  // your hand and the red candle, low in frame
  drawCandleHand(ctx,st);
  // peachwood sword slash arc across your view
  if(st.slashT>0){
    const f=1-st.slashT/0.28;
    ctx.save(); ctx.strokeStyle=`rgba(255,190,110,${0.85*(1-f)})`; ctx.lineWidth=10;
    ctx.beginPath(); ctx.arc(700,430,330,Math.PI*(1.05-f*0.75),Math.PI*(1.28-f*0.75)); ctx.stroke();
    ctx.strokeStyle=`rgba(255,240,210,${0.9*(1-f)})`; ctx.lineWidth=4;
    ctx.beginPath(); ctx.arc(700,430,330,Math.PI*(1.08-f*0.75),Math.PI*(1.25-f*0.75)); ctx.stroke();
    ctx.restore();
  }
  // task direction arrow when the marker is off-screen / behind you
  const next=st.tasks.find(t=>!t.done);
  if(next&&!cover){
    const [tx,ty]=taskWorld(next); const p=project(st,tx,ty);
    if(Math.abs(p.rel)>0.55){
      const dir=p.rel>0?1:-1;
      text(ctx,dir>0?'task ▸':'◂ task',dir>0?1206:74,300,20,AMBER,'center');
    }
  }
}
function drawHUD(cover=false){
  text(ctx,'《回门》 THE BRIDE RETURNS',24,40,27,INK);
  text(ctx,'your red candle shows the way out — and shows her where you are',24,68,18,AMBER);
  text(ctx,`DAWN ${Math.max(0,Math.floor(st.dawn/60))}:${String(Math.max(0,Math.floor(st.dawn%60))).padStart(2,'0')} · SEAL ${Math.min(100,st.seal)}%`,1256,38,21,INK,'right');
  taskList(ctx,st); minimap(ctx,st);
  readouts(ctx,st);
  weaponBar(ctx,st);
  choiceCards(ctx,st);
  if(st.roomFlash>0&&!cover&&st.bannerT<=0)
    text(ctx,`${ROOMS[st.room].cn}  ${ROOMS[st.room].name}`,640,252,40,INK,'center');
  msgStrip(ctx,st);
  banner(ctx,st);
  // big interact prompt: exactly how you take a thing / do a task
  if(!cover&&st.nearPickup&&(!st.nearTask||(st.nearPickupDist??999)<=(st.nearTaskDist??999))){
    const pk=st.nearPickup;
    const label=pk.what==='rice'?'E — 拾取糯米  PICK UP RICE ×1':'E — 拾取符纸  PICK UP TALISMAN ×1';
    ctx.font='700 30px Georgia,"Times New Roman",serif';
    const w=ctx.measureText(label).width+64;
    panel(ctx,478-w/2,486,w,52);
    text(ctx,label,478,522,30,AMBER,'center');
  }else if(!cover&&st.nearTask){
    const label='E — '+st.nearTask.verb;
    ctx.font='700 24px Georgia,"Times New Roman",serif';
    const w=Math.min(880,ctx.measureText(label).width+56);
    panel(ctx,478-w/2,490,w,48);
    text(ctx,label,478,522,24,AMBER,'center');
  }
  // controls, big and always on, on their own strip
  ctx.fillStyle='rgba(6,3,5,0.72)'; ctx.fillRect(0,692,1280,28);
  text(ctx,'WASD 走 · 鼠标/←→ 转头 · E 拾取/任务 · Shift 灭烛 · G 符 · H 糯米 · J 剑 · K 铃 · F 添油 · Q 回答',640,713,18,'#e8d5ae','center');
}
function drawTitle(){
  drawScene(true);
  ctx.fillStyle='rgba(4,2,4,0.42)'; ctx.fillRect(0,0,1280,720);
  text(ctx,'《回门》',640,200,92,RED,'center');
  text(ctx,'THE BRIDE RETURNS',640,268,54,INK,'center');
  text(ctx,'your red candle shows the way out — and shows her where you are',640,320,26,AMBER,'center');
  text(ctx,'18 nights · 72 rooms · 96 paper offerings · 48 talismans',640,368,24,INK,'center');
  text(ctx,'Keep your dead brother’s hall. Do not answer when she knocks.',640,414,21,'#cbb79a','center');
  text(ctx,'PRESS ANY KEY / CLICK TO BEGIN THE VIGIL',640,500,28,AMBER,'center');
  text(ctx,'WASD walk · mouse turns · Shift snuff · E task · G talisman · H rice · J sword · K bell',640,542,18,'#cbb79a','center');
}
function drawEnd(){
  const dawn=st.mode==='dawn';
  drawScene(false);
  ctx.fillStyle=dawn?'rgba(255,190,110,0.12)':'rgba(60,0,8,0.38)'; ctx.fillRect(0,0,1280,720);
  if(dawn){ const dg=ctx.createRadialGradient(1120,120,40,1120,120,780);
    dg.addColorStop(0,'rgba(255,220,160,0.30)'); dg.addColorStop(1,'rgba(255,220,160,0)');
    ctx.fillStyle=dg; ctx.fillRect(0,0,1280,720); }
  text(ctx,dawn?'天亮了 — DAWN':'她接你回门',640,180,64,dawn?AMBER:RED,'center');
  text(ctx,st.ending||'',640,242,24,INK,'center');
  text(ctx,`nights kept ${st.night} / 18 · seal ${Math.min(100,st.seal)}% · times you answered ${st.knockAnswered}`,640,290,20,'#cbb79a','center');
  text(ctx,'R — keep the vigil again',640,362,24,AMBER,'center');
}
// deterministic screenshot states — real first-person rendered frames
function setupShot(){
  if(!shot) return;
  st.mode='play'; st.t=7.3; st.horizon=352;
  if(shot==='cover'){
    // courtyard at night, looking north up the axis: the whole moonlit
    // solid courtyard ahead, bride half-seen by the hall door, candle low
    st.px=1895; st.py=1390; st.pa=-Math.PI/2+0.05; st.lit=true; st.oil=64; st.yang=78; st.seal=34;
    st.brideAwake=true; st.bx=1988; st.by=805;
    st.brideDist=Math.hypot(st.px-st.bx,st.py-st.by);
    st.msg='Knock. Knock. Knock. “Brother… open the door.” Do not answer — G pins her with a talisman.'; st.msgT=99;
    st.talismans=3; st.rice=2; st.room=5; st.roomFlash=0;
  }else if(shot==='chase'){
    // mourning hall: your talisman has just pinned her past the coffin
    st.px=3020; st.py=980; st.pa=-0.62; st.lit=true; st.oil=41; st.yang=52; st.seal=68;
    st.brideAwake=true; st.bx=3540; st.by=640;
    st.brideDist=Math.hypot(st.px-st.bx,st.py-st.by);
    st.brideStun=3.4; st.talismans=2; st.rice=2;
    st.banner='符 TALISMAN PINS HER — 12 m'; st.bannerT=99;
    st.room=1; st.roomFlash=0; st.msg='Pinned for 4s. Scatter rice (H) or ring the bell (K) and run.'; st.msgT=99;
    st.effigyTurn=true;
  }else if(shot==='death'){
    // effigy corridor, she is right in front of your face
    st.px=3050; st.py=1980; st.pa=-Math.PI/2+0.28; st.lit=true; st.oil=12; st.yang=18; st.seal=34;
    st.brideAwake=true; st.bx=3310; st.by=1500; st.brideDist=473;
    st.mode='dead'; st.ending=ENDINGS[1]; st.knockAnswered=1; st.room=2; st.roomFlash=0;
  }else if(shot==='escape'){
    // bridal dowry room at dawn: bed wall, mirror, she is gone
    st.px=300; st.py=985; st.pa=-1.02; st.lit=true; st.oil=28; st.yang=64; st.seal=100;
    st.brideAwake=false; st.bx=3200; st.by=560; st.brideDist=1900;
    st.mode='dawn'; st.ending=ENDINGS[0]; st.room=3; st.roomFlash=0;
  }
}
let last=performance.now();
function frame(now){
  const dt=Math.min(1.0,(now-last)/1000); last=now;
  // substepped logic: real-time movement and safe collision even when
  // a slow frame renders late; rendering happens once per frame
  if(!shot){ let remain=dt; while(remain>0){ const h=Math.min(0.05,remain); update(h); remain-=h; } }
  if(st.mode==='title') drawTitle();
  else if(st.mode==='dead'||st.mode==='dawn') drawEnd();
  else if(shot==='cover'){ drawScene(true); drawHUD(true); }
  else { drawScene(false); drawHUD(false); }
  requestAnimationFrame(frame);
}
loadAssets(()=>{ setupShot(); requestAnimationFrame(frame); });
// test hooks (playtest automation reads these; harmless in play)
window.__huimen={st,reset,startPlay,tryTask,useTalisman,useRice,useSword,useBell,COUNTS,ROOMS,DOORS,project,
  press(k){ dispatchEvent(new KeyboardEvent('keydown',{key:k})); },
  release(k){ dispatchEvent(new KeyboardEvent('keyup',{key:k})); }};
