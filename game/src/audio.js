// ROLE: THE BRIDE RETURNS procedural audio — suona-like reed wail, watch drum,
// knocking, heartbeat, breath and candle hiss, all synthesized (no files).
// The suona grows as she nears; knocking asks your name. 18 nights, 72 rooms,
// 96 paper offerings, 48 talismans.
let actx=null, master=null;
function initAudio(){
  if(actx) return;
  try{
    actx=new (window.AudioContext||window.webkitAudioContext)();
    master=actx.createGain(); master.gain.value=0.5; master.connect(actx.destination);
  }catch(e){ actx=null; }
}
function tone(freq,dur,type='sine',vol=0.2,slideTo=null,delay=0){
  if(!actx) return;
  const t=actx.currentTime+delay, o=actx.createOscillator(), g=actx.createGain();
  o.type=type; o.frequency.setValueAtTime(freq,t);
  if(slideTo) o.frequency.exponentialRampToValueAtTime(slideTo,t+dur);
  g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(vol,t+0.02);
  g.gain.exponentialRampToValueAtTime(0.001,t+dur);
  o.connect(g); g.connect(master); o.start(t); o.stop(t+dur+0.05);
}
function noise(dur,vol=0.15,freq=800,delay=0){
  if(!actx) return;
  const t=actx.currentTime+delay, len=Math.floor(actx.sampleRate*dur);
  const buf=actx.createBuffer(1,len,actx.sampleRate), d=buf.getChannelData(0);
  for(let i=0;i<len;i++) d[i]=(Math.random()*2-1)*(1-i/len);
  const src=actx.createBufferSource(); src.buffer=buf;
  const f=actx.createBiquadFilter(); f.type='bandpass'; f.frequency.value=freq;
  const g=actx.createGain(); g.gain.value=vol;
  src.connect(f); f.connect(g); g.connect(master); src.start(t);
}
const sfx={
  knock(){ for(let i=0;i<3;i++){ tone(90,0.18,'sine',0.5,55,i*0.45); noise(0.08,0.25,300,i*0.45);} },
  drum(){ tone(70,0.5,'sine',0.6,45); noise(0.2,0.2,200); },
  bell(){ tone(1240,1.4,'sine',0.18); tone(1860,1.0,'sine',0.08); },
  suona(near){ const v=0.03+near*0.12; tone(660,1.6,'sawtooth',v,880); tone(1320,1.6,'sawtooth',v*0.4,1760); },
  heart(near){ const v=0.1+near*0.4; tone(55,0.16,'sine',v,40); tone(50,0.14,'sine',v*0.7,38,0.22); },
  breath(){ noise(0.7,0.12,500); },
  paper(){ noise(0.5,0.2,2400); },
  seal(){ noise(0.25,0.25,1200); tone(220,0.3,'triangle',0.15,180); },
  sting(){ tone(1100,0.9,'sawtooth',0.22,180); tone(1560,0.9,'sawtooth',0.14,240); },
  dawn(){ [392,523,659,784].forEach((f,i)=>tone(f,1.2,'triangle',0.16,null,i*0.35)); },
  step(){ noise(0.06,0.05,400); },
  talisman(){ noise(0.3,0.3,3200); tone(880,0.5,'triangle',0.2,440); tone(1320,0.4,'sine',0.12,null,0.08); },
  rice(){ noise(0.45,0.22,5200); },
  sword(){ noise(0.22,0.35,1800); tone(300,0.25,'sawtooth',0.12,90); },
  pickup(){ tone(660,0.18,'triangle',0.16,990); }
};
export { initAudio, sfx };
