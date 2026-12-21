// ROLE: THE BRIDE RETURNS first-person house — REAL 3D SOLID ROOMS.
// A designed Chinese siheyuan old house (72 rooms in the full compound,
// 6 open tonight) on a real floor plan: sealed south gate + screen wall,
// courtyard well on the central axis, ancestral hall north, dowry room
// west wing, mourning hall east wing, kitchen south-west, paper-effigy
// corridor south-east, nine doors ringing the courtyard. v12: the rooms
// are solid geometry rendered in WebGL, finished for realism — wall
// textures repeat at true scale (plaster, lattice paper, brick skirting,
// timber beams), feature paintings hang as framed panels instead of
// stretching over whole walls, furniture carries real props (spirit
// tablets, incense burners, bedding, stove pots, well rope and bucket),
// and candle/lantern light falls off with unified direction, floor
// sheen, fog and vignette. Walls with thickness, wooden
// pillars, lattice windows, plank/stone floors, beamed ceilings, roof
// eaves and moonlit sky over the courtyard, doorways cut through shared
// walls with carved illustrated frames, couplets, stone thresholds and
// hanging red lanterns; coffins, altar tables, the well, stove, mirror
// and paper effigies stand in the rooms as volumetric furniture with
// contact shadows. NO whole-room painting, NO parallax vista: walk and
// the perspective is true, come close and the wall fills your eyes,
// turn and the room swings around you, cross a door and you are in the
// next solid room. Textures are crops of the illustrated paintings
// (carved dark wood, plaster, lattice, stone flags, roof tiles) and
// every object is an illustrated sprite or textured solid — never a
// code-drawn shape. Your red candle is a real point light in the scene:
// it pools warm on the floor and walls ahead of you and brings faces
// up out of the dark; snuffed, the house drops to near-black silhouettes
// and only the door lanterns glow. 18 nights, 72 rooms, 96 paper
// offerings, 48 talismans.
const RW=1280, RH=720;
const WORLD_W=3840, WORLD_H=2160;
const ROOMS=[
 {name:'ANCESTRAL HALL', cn:'祠堂', x:1280,y:0,   w:1280,h:720,  floor:'wood',  bg:'bg-hall'},
 {name:'MOURNING HALL',  cn:'灵堂', x:2560,y:0,   w:1280,h:1080, floor:'wood',  bg:'bg-mourning'},
 {name:'EFFIGY CORRIDOR',cn:'纸人廊',x:2560,y:1080,w:1280,h:1080,floor:'stone', bg:'bg-corridor'},
 {name:'DOWRY ROOM',     cn:'嫁妆房',x:0,   y:0,   w:1280,h:1080, floor:'wood',  bg:'bg-dowry'},
 {name:'KITCHEN',        cn:'厨房', x:0,   y:1080,w:1280,h:1080, floor:'stone', bg:'bg-kitchen'},
 {name:'COURTYARD WELL', cn:'天井', x:1280,y:720, w:1280,h:1440, floor:'court', bg:'bg-courtyard'}];
const DOORS=[
 {a:0,b:3,x:1280,y:360},{a:0,b:1,x:2560,y:360},{a:0,b:5,x:1920,y:720},
 {a:3,b:5,x:1280,y:900},{a:1,b:5,x:2560,y:900},{a:3,b:4,x:640,y:1080},
 {a:1,b:2,x:3200,y:1080},{a:4,b:5,x:1280,y:1620},{a:2,b:5,x:2560,y:1620}];
const FURN=[
 {room:0,x:1730,y:70, w:380,h:110,spr:'altar', label:'spirit tablets',objH:310},
 {room:0,x:1360,y:400,w:170,h:80, spr:'coffin',hide:true,label:'side coffin',objH:170},
 {room:0,x:2330,y:400,w:120,h:150,spr:'effigy',hide:true,label:'paper effigy',objH:280},
 {room:1,x:3000,y:360,w:400,h:120,spr:'coffin',hide:true,label:'his coffin',objH:195},
 {room:1,x:3030,y:80, w:340,h:90, spr:'altar', label:'mourning table',objH:270},
 {room:1,x:2660,y:150,w:120,h:150,spr:'effigy',hide:true,label:'paper servant',objH:280},
 {room:1,x:3620,y:150,w:120,h:150,spr:'effigy',hide:true,label:'paper maid',objH:280},
 {room:2,x:3620,y:1220,w:120,h:160,spr:'effigy',hide:true,label:'effigy',objH:290},
 {room:2,x:3620,y:1560,w:120,h:160,spr:'effigy',hide:true,label:'effigy',objH:290},
 {room:2,x:3620,y:1900,w:120,h:160,spr:'effigy',hide:true,label:'effigy',objH:290},
 {room:2,x:2660,y:1390,w:120,h:160,spr:'effigy',hide:true,label:'effigy',objH:290},
 {room:2,x:2660,y:1730,w:120,h:160,spr:'effigy',hide:true,label:'effigy',objH:290},
 {room:3,x:500, y:80, w:280,h:110,spr:'mirror',label:'bronze mirror',objH:300},
 {room:3,x:920, y:300,w:270,h:95, spr:'coffin',hide:true,label:'dowry chest',objH:175},
 {room:3,x:140, y:720,w:120,h:150,spr:'effigy',hide:true,label:'paper bride',objH:280},
 {room:3,x:120, y:220,w:300,h:110,spr:'altar', label:'bridal bed',objH:260},
 {room:4,x:440, y:1160,w:400,h:110,spr:'altar',label:'brick stove',objH:280},
 {room:4,x:160, y:1820,w:240,h:90,spr:'coffin',hide:true,label:'grain bin',objH:165},
 {room:4,x:950, y:1180,w:220,h:90,spr:'altar', label:'oil jar shelf',objH:240},
 {room:5,x:2040,y:980, w:260,h:140,spr:'coffin',hide:true,label:'the well',objH:160},
 {room:5,x:1420,y:1660,w:170,h:90,spr:'altar', label:'offering brazier',objH:230},
 {room:5,x:1690,y:1960,w:460,h:70,spr:'altar', label:'screen wall',objH:300},
 {room:5,x:2280,y:820, w:120,h:150,spr:'effigy',hide:true,label:'paper gatekeeper',objH:280}];
const ASSETS={};
let assetsReady=false, assetsFailed=[];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function normAng(a){ while(a>Math.PI)a-=Math.PI*2; while(a<-Math.PI)a+=Math.PI*2; return a; }
// ---------- floor plan: walls with door gaps (collision + geometry) ----------
function roomAt(x,y){
  for(let i=0;i<ROOMS.length;i++){ const r=ROOMS[i];
    if(x>=r.x&&x<r.x+r.w&&y>=r.y&&y<r.y+r.h) return i; }
  let best=5,bd=1e18;
  ROOMS.forEach((r,i)=>{ const d=Math.hypot(x-(r.x+r.w/2),y-(r.y+r.h/2));
    if(d<bd){bd=d;best=i;} });
  return best;
}
const WALLS=[];
function wall(x1,y1,x2,y2,style){ WALLS.push({x1,y1,x2,y2,style,
  len:Math.hypot(x2-x1,y2-y1), vertical:x1===x2}); }
function wallWithDoors(x1,y1,x2,y2,style,doors){
  const vert=x1===x2, a0=vert?y1:x1, a1=vert?y2:x2;
  const cuts=[a0,...doors.flatMap(d=>[d-78,d+78]),a1].sort((p,q)=>p-q);
  for(let i=0;i<cuts.length;i+=2){
    if(cuts[i+1]-cuts[i]<8) continue;
    if(vert) wall(x1,cuts[i],x2,cuts[i+1],style);
    else wall(cuts[i],y1,cuts[i+1],y2,style);
  }
}
(function buildWalls(){
  wall(0,0,1280,0,'feature:3'); wall(1280,0,2560,0,'feature:0');
  wall(2560,0,3840,0,'feature:1');
  wall(0,0,0,1080,'lattice'); wall(0,1080,0,2160,'lattice');
  wall(3840,0,3840,1080,'lattice'); wall(3840,1080,3840,2160,'feature:2');
  wall(0,2160,1280,2160,'plaster'); wall(1280,2160,2560,2160,'feature:5');
  wall(2560,2160,3840,2160,'plaster');
  wallWithDoors(1280,720,2560,720,'facade',[1920]);
  wallWithDoors(1280,0,1280,720,'plaster',[360]);
  wallWithDoors(1280,720,1280,1080,'facade',[900]);
  wallWithDoors(1280,1080,1280,2160,'facade',[1620]);
  wallWithDoors(2560,0,2560,720,'plaster',[360]);
  wallWithDoors(2560,720,2560,1080,'facade',[900]);
  wallWithDoors(2560,1080,2560,2160,'facade',[1620]);
  wallWithDoors(0,1080,1280,1080,'feature:4',[640]);
  wallWithDoors(2560,1080,3840,1080,'plaster',[3200]);
})();
function collide(px,py,r){
  px=Math.max(46,Math.min(WORLD_W-46,px)); py=Math.max(46,Math.min(WORLD_H-46,py));
  for(const w of WALLS){
    const ex=w.x2-w.x1, ey=w.y2-w.y1, L2=ex*ex+ey*ey||1;
    let t=((px-w.x1)*ex+(py-w.y1)*ey)/L2; t=Math.max(0,Math.min(1,t));
    const cx=w.x1+ex*t, cy=w.y1+ey*t;
    let dx=px-cx, dy=py-cy; const d=Math.hypot(dx,dy);
    if(d<r&&d>0.01){ px=cx+dx/d*r; py=cy+dy/d*r; }
    else if(d<=0.01){ px+=r; }
  }
  for(const f of FURN){
    if(px>f.x-r&&px<f.x+f.w+r&&py>f.y-r&&py<f.y+f.h+r){
      const dl=px-(f.x-r), dr=(f.x+f.w+r)-px, dt=py-(f.y-r), db=(f.y+f.h+r)-py;
      const m=Math.min(dl,dr,dt,db);
      if(m===dl)px=f.x-r; else if(m===dr)px=f.x+f.w+r;
      else if(m===dt)py=f.y-r; else py=f.y+f.h+r;
    }
  }
  return [px,py];
}
function castRay(px,py,ang){
  const dx=Math.cos(ang), dy=Math.sin(ang);
  let best=1e9, hit=null;
  for(const w of WALLS){
    const ex=w.x2-w.x1, ey=w.y2-w.y1, den=dx*ey-dy*ex;
    if(Math.abs(den)<1e-9) continue;
    const t=((w.x1-px)*ey-(w.y1-py)*ex)/den;
    const u=((w.x1-px)*dy-(w.y1-py)*dx)/den;
    if(t>1&&u>=0&&u<=1&&t<best){ best=t;
      hit={x:px+dx*t,y:py+dy*t,u,wall:w,along:u*w.len}; }
  }
  return {dist:best,hit};
}
function doorBetween(a,b){
  const d=DOORS.find(d=>(d.a===a&&d.b===b)||(d.a===b&&d.b===a));
  return d?[d.x,d.y]:[1920,720];
}
function nextRoomToward(from,to){
  if(from===to) return from;
  const prev={}; const q=[from]; prev[from]=from;
  while(q.length){
    const r=q.shift(); if(r===to) break;
    for(const d of DOORS){
      const n=d.a===r?d.b:(d.b===r?d.a:null);
      if(n!==null&&!(n in prev)){ prev[n]=r; q.push(n); }
    }
  }
  let cur=to; while(prev[cur]!==from&&prev[cur]!==cur) cur=prev[cur];
  return cur;
}
// Screen projection matched to the 3D camera (focal 900px, eye 185).
const FOV=2*Math.atan(640/900), PROJ=900, EYE=185;
function project(st,wx,wy){
  const dx=wx-st.px, dy=wy-st.py;
  const dist=Math.hypot(dx,dy)||1;
  const rel=normAng(Math.atan2(dy,dx)-st.pa);
  const corr=Math.max(30,dist*Math.cos(rel));
  const sx=640+900*Math.tan(rel);
  return {dist,rel,corr,sx,feet:st.horizon+EYE*PROJ/corr,scale:PROJ/corr};
}
function drawSprite(ctx,name,cx,feetY,h,alpha=1,flip=false){
  const img=ASSETS[name]; if(!img) return;
  const w=h*img.width/img.height;
  ctx.save(); ctx.globalAlpha=alpha;
  if(flip){ ctx.translate(cx,0); ctx.scale(-1,1); ctx.drawImage(img,-w/2,feetY-h,w,h); }
  else ctx.drawImage(img,cx-w/2,feetY-h,w,h);
  ctx.restore();
}
// ---------- illustrated textures, cropped from the paintings ----------
function cropCanvas(img,sx,sy,sw,sh,w,h,bright=1.30){
  const c=document.createElement('canvas'); c.width=w; c.height=h;
  const g=c.getContext('2d');
  g.filter=`brightness(${bright}) saturate(0.84) contrast(1.04)`;
  g.drawImage(img,sx,sy,sw,sh,0,0,w,h); return c;
}
function shade(c,top,bot){
  const g=c.getContext('2d');
  const gr=g.createLinearGradient(0,0,0,c.height);
  gr.addColorStop(0,top); gr.addColorStop(1,bot);
  g.fillStyle=gr; g.fillRect(0,0,c.width,c.height); return c;
}
function wallTexture(kind){
  const hall=ASSETS['bg-hall'], court=ASSETS['bg-courtyard'];
  const c=document.createElement('canvas'); c.width=512; c.height=512;
  const g=c.getContext('2d'); g.filter='brightness(1.28) saturate(0.82) contrast(1.04)';
  if(kind==='lattice'){
    g.drawImage(hall,0,70,240,360,0,40,256,380);
    g.drawImage(hall,0,70,240,360,256,40,256,380);
  }else if(kind==='facade'){
    g.drawImage(court,300,320,440,260,0,0,512,512);
    g.drawImage(hall,0,80,230,340,36,86,150,300);
    g.drawImage(hall,0,80,230,340,326,86,150,300);
    g.fillStyle='rgba(20,12,8,0.85)'; g.fillRect(0,0,512,54);
    g.drawImage(court,240,150,420,150,0,0,512,64);
  }else{ // plaster
    g.drawImage(court,300,320,440,260,0,0,512,512);
    g.fillStyle='rgba(24,16,10,0.55)'; g.fillRect(0,0,512,44);
  }
  // skirting: dark brick band at the foot of every wall
  g.drawImage(hall,620,560,560,160,0,428,512,84);
  g.fillStyle='rgba(10,6,5,0.45)'; g.fillRect(0,424,512,8);
  g.fillStyle='rgba(8,5,4,0.35)'; g.fillRect(0,0,512,26);
  return c;
}
function makeTextures(){
  const T={};
  const hall=ASSETS['bg-hall'], court=ASSETS['bg-courtyard'];
  T.plaster=wallTexture('plaster');
  T.lattice=wallTexture('lattice');
  T.facade=wallTexture('facade');
  T.darkwood=cropCanvas(hall,400,30,430,430,512,512);
  T.wood=cropCanvas(hall,330,120,120,430,256,512);
  T.floorStone=cropCanvas(hall,600,535,620,185,512,512);
  T.floorWood=shade(cropCanvas(ASSETS['bg-dowry'],300,520,680,200,512,512),
    'rgba(46,26,12,0.25)','rgba(20,10,5,0.45)');
  T.ceiling=cropCanvas(hall,280,0,760,150,512,512);
  T.roof=cropCanvas(court,230,135,460,190,512,512);
  T.sky=cropCanvas(court,330,0,760,300,1024,512,1.55);
  T.coffin=cropCanvas(hall,895,320,385,205,512,256);
  T.redcloth=cropCanvas(hall,535,395,275,160,512,256);
  T.brick=cropCanvas(court,150,520,330,170,512,512);
  T.carpet=cropCanvas(hall,330,585,620,135,512,512);
  ROOMS.forEach((r,i)=>{ T['feature'+i]=cropCanvas(ASSETS[r.bg],420,25,440,390,512,512); });
  // sprite textures resized to power-of-two so WebGL1 mipmaps work
  // (NPOT textures sample black); billboard aspect keeps proportions
  for(const n of ['bride','effigy','lantern','banner','talisman','ricebowl','altar','coffin','mirror','doorframe']){
    const c=document.createElement('canvas'); c.width=512; c.height=512;
    c.getContext('2d').drawImage(ASSETS[n],0,0,512,512);
    T[n]=c;
  }
  return T;
}
// ---------- WebGL solid renderer ----------
let gl=null, glCanvas=null, prog=null, TEX={}, GEO={}, dynBuf=null;
const VS=`attribute vec3 pos; attribute vec2 uv; attribute vec3 col; attribute vec3 norm;
uniform mat4 mvp; varying vec2 vUv; varying vec3 vCol; varying vec3 vNorm; varying vec3 vWorld;
void main(){ vUv=uv; vCol=col; vNorm=norm; vWorld=pos;
  gl_Position=mvp*vec4(pos,1.0); }`;
const FS=`precision mediump float;
uniform sampler2D tex; uniform vec3 cam; uniform vec3 candle; uniform float candleOn;
uniform float flick; uniform float ambientScale; uniform vec3 lant1; uniform vec3 lant2; uniform float emissive;
uniform float alphaTest; uniform float alphaMul;
varying vec2 vUv; varying vec3 vCol; varying vec3 vNorm; varying vec3 vWorld;
vec3 pointLight(vec3 p, vec3 n, vec3 lpos, vec3 lcol, float k){
  vec3 d=lpos-p; float dist=length(d); vec3 dir=d/max(dist,1.0);
  float wrap=max(dot(n,dir),0.0)*0.62+0.38;
  float att=k/(dist*dist+60000.0);
  return lcol*wrap*att;
}
void main(){
  vec4 t=texture2D(tex,vUv);
  if(alphaTest>0.5 && t.a<0.32) discard;
  vec3 n=normalize(vNorm);
  if(!gl_FrontFacing) n=-n;
  float camDist=length(cam-vWorld);
  vec3 light=vec3(0.20,0.22,0.29)*ambientScale;                 // moonlit ambient
  light+=vec3(0.08,0.10,0.15)*max(n.y,0.0)*ambientScale;          // sky bounce on floors
  light+=pointLight(vWorld,n,candle,vec3(1.30,0.75,0.40),185000.0*flick)*candleOn;
  light+=pointLight(vWorld,n,lant1,vec3(1.15,0.36,0.17),70000.0);
  light+=pointLight(vWorld,n,lant2,vec3(1.15,0.36,0.17),70000.0);
  // candle sheen on floors and polished wood: reflection toward the eye
  vec3 viewDir=normalize(cam-vWorld);
  vec3 halfDir=normalize(normalize(candle-vWorld)+viewDir);
  float spec=pow(max(dot(n,halfDir),0.0),42.0)*candleOn*flick;
  float sheen=spec*0.30/(1.0+camDist*0.0016);
  vec3 rgb=pow(t.rgb*vCol*(light+emissive),vec3(0.88));
  rgb+=vec3(1.0,0.62,0.34)*sheen;
  float fog=smoothstep(950.0,2700.0,camDist);
  rgb=mix(rgb,vec3(0.012,0.010,0.018),fog*0.92);
  gl_FragColor=vec4(rgb,t.a*alphaMul);
}`;
function compile(type,src){
  const s=gl.createShader(type); gl.shaderSource(s,src); gl.compileShader(s);
  if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))
    throw new Error('shader: '+gl.getShaderInfoLog(s));
  return s;
}
function glTexture(src,repeat){
  const t=gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D,t);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,repeat?gl.REPEAT:gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,repeat?gl.REPEAT:gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
  const aniso=gl.getExtension('EXT_texture_filter_anisotropic');
  if(aniso) gl.texParameteri(gl.TEXTURE_2D,aniso.TEXTURE_MAX_ANISOTROPY_EXT,
    Math.min(8,gl.getParameter(aniso.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);
  gl.generateMipmap(gl.TEXTURE_2D);
  return t;
}
// geometry batches keyed by texture; vertex = pos3 uv2 col3 norm3
const batches={};
function batch(tex){ return batches[tex]||(batches[tex]=[]); }
function quad(tex,p1,p2,p3,p4,uv,tint=[1,1,1]){
  // p1..p4 counter-clockwise seen from the front; uv=[u0,v0,u1,v1]
  const ux=p2[0]-p1[0],uy=p2[1]-p1[1],uz=p2[2]-p1[2];
  const vx=p4[0]-p1[0],vy=p4[1]-p1[1],vz=p4[2]-p1[2];
  let nx=uy*vz-uz*vy, ny=uz*vx-ux*vz, nz=ux*vy-uy*vx;
  const L=Math.hypot(nx,ny,nz)||1; nx/=L; ny/=L; nz/=L;
  const pts=[p1,p2,p3,p1,p3,p4];
  const uvs=[[uv[0],uv[1]],[uv[2],uv[1]],[uv[2],uv[3]],[uv[0],uv[1]],[uv[2],uv[3]],[uv[0],uv[3]]];
  const b=batch(tex);
  pts.forEach((p,i)=>b.push(p[0],p[1],p[2],uvs[i][0],uvs[i][1],
    tint[0],tint[1],tint[2],nx,ny,nz));
}
// axis-aligned solid box: centre x/z, base y, sizes; uv repeats by size
function box(tex,cx,baseY,cz,sx,sy,sz,tint=[1,1,1],uvRep=256){
  const x0=cx-sx/2,x1=cx+sx/2,y0=baseY,y1=baseY+sy,z0=cz-sz/2,z1=cz+sz/2;
  const u=s=>s/uvRep;
  quad(tex,[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1],[0,0,u(sx),u(sy)],tint); // south
  quad(tex,[x1,y0,z0],[x0,y0,z0],[x0,y1,z0],[x1,y1,z0],[0,0,u(sx),u(sy)],tint); // north
  quad(tex,[x1,y0,z1],[x1,y0,z0],[x1,y1,z0],[x1,y1,z1],[0,0,u(sz),u(sy)],tint); // east
  quad(tex,[x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0],[0,0,u(sz),u(sy)],tint); // west
  quad(tex,[x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[x0,y1,z0],[0,0,u(sx),u(sz)],tint); // top
  quad(tex,[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1],[0,0,u(sx),u(sz)],tint); // bottom
}
function cylinder(tex,cx,baseY,cz,r,h,tint=[1,1,1],seg=14){
  for(let i=0;i<seg;i++){
    const a0=i/seg*Math.PI*2, a1=(i+1)/seg*Math.PI*2;
    quad(tex,
      [cx+Math.cos(a0)*r,baseY,cz+Math.sin(a0)*r],
      [cx+Math.cos(a1)*r,baseY,cz+Math.sin(a1)*r],
      [cx+Math.cos(a1)*r,baseY+h,cz+Math.sin(a1)*r],
      [cx+Math.cos(a0)*r,baseY+h,cz+Math.sin(a0)*r],
      [i/seg*3,0,(i+1)/seg*3,h/256],tint);
  }
  // top cap fan as quads to centre
  for(let i=0;i<seg;i++){
    const a0=i/seg*Math.PI*2, a1=(i+1)/seg*Math.PI*2;
    quad(tex,[cx,baseY+h,cz],
      [cx+Math.cos(a0)*r,baseY+h,cz+Math.sin(a0)*r],
      [cx+Math.cos(a1)*r,baseY+h,cz+Math.sin(a1)*r],
      [cx,baseY+h,cz],[0.5,0.5,0.5+Math.cos(a0)*0.5,0.5+Math.sin(a0)*0.5],tint);
  }
}
const WALL_H=360;
function buildHouse(){
  for(const k in batches) delete batches[k];
  // floors + ceilings + carpets
  ROOMS.forEach((r,i)=>{
    const tex=r.floor==='wood'?'floorWood':'floorStone';
    const tint=r.floor==='court'?[0.85,0.9,1.0]:[1,0.95,0.9];
    quad(tex,[r.x,0,r.y+r.h],[r.x+r.w,0,r.y+r.h],[r.x+r.w,0,r.y],[r.x,0,r.y],
      [0,0,r.w/235,r.h/235],tint);
    if(r.floor!=='court'){
      quad('ceiling',[r.x,WALL_H,r.y],[r.x+r.w,WALL_H,r.y],
        [r.x+r.w,WALL_H,r.y+r.h],[r.x,WALL_H,r.y+r.h],
        [0,0,r.w/340,r.h/340],[0.8,0.75,0.72]);
      // ceiling beams: solid timbers across the room
      for(let bx=r.x+170;bx<r.x+r.w-60;bx+=340)
        box('wood',bx,WALL_H-34,r.y+r.h/2,42,34,r.h,[0.75,0.68,0.62]);
      for(let bz=r.y+170;bz<r.y+r.h-60;bz+=340)
        box('wood',r.x+r.w/2,WALL_H-58,bz,r.w,26,36,[0.7,0.64,0.58]);
    }
  });
  // red carpet up the courtyard axis and into the hall
  quad('carpet',[1760,2,2140],[2080,2,2140],[2080,2,720],[1760,2,720],[0,0,1,5.5],[1,0.9,0.9]);
  quad('carpet',[1760,2,720],[2080,2,720],[2080,2,120],[1760,2,120],[0,0,1,2.3],[1,0.9,0.9]);
  // courtyard sky + roof eaves sloping in over the walls
  quad('sky',[1180,780,2260],[2660,780,2260],[2660,780,620],[1180,780,620],
    [0,0,1,1],[1.15,1.15,1.25]);
  const eave=(x0,z0,x1,z1,ix,iz)=>{
    quad('roof',[x0,352,z0],[x1,352,z1],[x1+ix,478,z1+iz],[x0+ix,478,z0+iz],
      [0,0,Math.hypot(x1-x0,z1-z0)/300,0.9],[0.9,0.9,0.95]);
    quad('wood',[x1+ix,478,z1+iz],[x0+ix,478,z0+iz],[x0+ix,440,z0+iz],[x1+ix,440,z1+iz],
      [0,0,4,0.2],[0.6,0.55,0.5]);
  };
  eave(1280,720,2560,720,0,-150);   // hall roof over courtyard north side
  eave(2560,720,2560,2160,-150,0);  // east wing
  eave(1280,2160,1280,720,150,0);   // west wing
  eave(2560,2160,1280,2160,0,150);  // south gate roof
  // walls: solid boxes with thickness, door gaps already cut
  for(const w of WALLS){
    const cx=(w.x1+w.x2)/2, cz=(w.y1+w.y2)/2;
    const sx=w.vertical?30:Math.abs(w.x2-w.x1)+30;
    const sz=w.vertical?Math.abs(w.y2-w.y1)+30:30;
    let tex=w.style, tint=[1,1,1];
    const feature=w.style.startsWith('feature:');
    if(feature){ tex='plaster'; tint=[0.94,0.92,0.94]; }
    else if(w.style==='plaster') tint=[0.92,0.9,0.92];
    else if(w.style==='facade'){ tex='plaster'; tint=[0.90,0.90,0.94]; }
    else if(w.style==='lattice'){ tex='plaster'; tint=[0.90,0.91,0.96]; }
    box(tex,cx,0,cz,sx,WALL_H,sz,tint,265);
    // brick skirting at the foot and a timber beam at the head of the
    // wall, both standing proud so wall meets floor and ceiling solidly
    if(w.vertical){
      box('brick',cx,0,cz,40,74,sz,[0.82,0.80,0.82],190);
      box('wood',cx,WALL_H-38,cz,44,38,sz,[0.74,0.66,0.60],240);
    }else{
      box('brick',cx,0,cz,sx,74,40,[0.82,0.80,0.82],190);
      box('wood',cx,WALL_H-38,cz,sx,38,44,[0.74,0.66,0.60],240);
    }
    // lattice windows set into the wall as framed panels, paper glowing
    // faintly from the moon, never a whole wall of stretched painting
    if(w.style==='lattice'||w.style==='facade'){
      const n=Math.max(1,Math.floor(w.len/430));
      for(let i=0;i<n;i++){
        const t=(i+0.5)/n, px=w.x1+(w.x2-w.x1)*t, pz=w.y1+(w.y2-w.y1)*t;
        if(DOORS.some(d=>Math.hypot(d.x-px,d.y-pz)<240)) continue;
        if(w.vertical){
          box('wood',px,104,pz,42,208,196,[0.70,0.62,0.56]);
          box('lattice',px,116,pz,46,184,172,[0.96,0.98,1.05],172);
        }else{
          box('wood',px,104,pz,196,208,42,[0.70,0.62,0.56]);
          box('lattice',px,116,pz,172,184,46,[0.96,0.98,1.05],172);
        }
      }
    }
    // the room painting hangs as one framed panel on the feature wall
    if(feature){
      const pw=Math.min(w.len*0.52,540), ph=238, base=78;
      const ftex='feature'+w.style.slice(8);
      for(const s of[-1,1]){
        const off=19*s;
        if(w.vertical){
          box('wood',cx+off,base-14,cz,10,ph+28,pw+28,[0.68,0.58,0.50]);
          quad(ftex,[cx+off+6*s,base,cz-pw/2],[cx+off+6*s,base,cz+pw/2],
            [cx+off+6*s,base+ph,cz+pw/2],[cx+off+6*s,base+ph,cz-pw/2],
            [0,0,1,1],[0.96,0.94,0.94]);
        }else{
          box('wood',cx,base-14,cz+off,pw+28,ph+28,10,[0.68,0.58,0.50]);
          quad(ftex,[cx-pw/2,base,cz+off+6*s],[cx+pw/2,base,cz+off+6*s],
            [cx+pw/2,base+ph,cz+off+6*s],[cx-pw/2,base+ph,cz+off+6*s],
            [0,0,1,1],[0.96,0.94,0.94]);
        }
      }
    }
    // timber pillars standing proud of the wall every ~340 units
    const n=Math.floor(w.len/340);
    for(let i=1;i<=n;i++){
      const t=i/(n+1), px=w.x1+(w.x2-w.x1)*t, pz=w.y1+(w.y2-w.y1)*t;
      if(DOORS.some(d=>Math.hypot(d.x-px,d.y-pz)<150)) continue;
      box('wood',px,0,pz,44,WALL_H,44,[0.72,0.64,0.58]);
      box('brick',px,0,pz,58,64,58,[0.8,0.78,0.8]);
    }
  }
  // doorways: wall above the opening, threshold, illustrated frame,
  // pillars with volume, lanterns hanging both sides
  for(const d of DOORS){
    const vert=(d.x===1280||d.x===2560);
    // lintel wall above door head (250..360)
    if(vert) box('plaster',d.x,250,d.y,30,110,186,[0.92,0.9,0.92]);
    else box('plaster',d.x,250,d.y,186,110,30,[0.92,0.9,0.92]);
    // stone threshold you step over
    if(vert) box('floorStone',d.x,0,d.y,64,15,196,[0.9,0.9,0.95]);
    else box('floorStone',d.x,0,d.y,196,15,64,[0.9,0.9,0.95]);
    // frame pillars with real volume either side of the opening
    for(const s of[-1,1]){
      const px=vert?d.x:d.x+s*104, pz=vert?d.y+s*104:d.y;
      box('wood',px,0,pz,vert?52:46,300,vert?46:52,[0.8,0.7,0.62]);
    }
    if(vert) box('wood',d.x,282,d.y,52,34,262,[0.8,0.7,0.62]);
    else box('wood',d.x,282,d.y,262,34,52,[0.8,0.7,0.62]);
  }
  buildFurniture();
}
function buildFurniture(){
  for(const f of FURN){
    const cx=f.x+f.w/2, cz=f.y+f.h/2;
    const L=f.label;
    if(f.spr==='effigy'){ /* billboard, drawn dynamic */ continue; }
    if(L==='the well'){
      cylinder('brick',cx,0,cz,118,104,[0.95,0.95,1.0],16);
      cylinder('floorStone',cx,96,cz,96,10,[0.25,0.3,0.4],16);
      box('wood',cx-128,0,cz,30,300,30,[0.75,0.66,0.6]);
      box('wood',cx+128,0,cz,30,300,30,[0.75,0.66,0.6]);
      box('wood',cx,282,cz,300,26,34,[0.75,0.66,0.6]);
      quad('redcloth',[cx+16,120,cz+20],[cx+66,120,cz+20],[cx+58,292,cz+20],[cx+8,292,cz+20],
        [0,0,0.4,1],[1.15,0.85,0.85]);
      // rope down the well shaft and a wooden bucket resting on the rim
      cylinder('wood',cx-40,120,cz-10,5,168,[0.85,0.78,0.68],6);
      cylinder('wood',cx+86,104,cz+44,34,52,[0.88,0.80,0.70],12);
      cylinder('floorStone',cx+86,150,cz+44,29,7,[0.35,0.42,0.55],12);
      continue;
    }
    if(L==='screen wall'){
      box('plaster',cx,0,cz,f.w,300,42,[0.95,0.93,0.95]);
      box('roof',cx,300,cz,f.w+70,26,96,[0.9,0.9,0.95]);
      box('brick',cx,0,cz,f.w+30,58,64,[0.85,0.83,0.85]);
      continue;
    }
    if(f.spr==='coffin'){
      const alongX=f.w>=f.h;
      const len=Math.max(f.w,f.h), wid=Math.min(f.w,f.h)+46;
      const sx=alongX?len:wid, sz=alongX?wid:len;
      const bodyY=L==='dowry chest'||L==='grain bin'?8:62;
      const bodyH=L==='dowry chest'?104:(L==='grain bin'?118:118);
      box('coffin',cx,bodyY,cz,sx,bodyH,sz,[1,0.95,0.95],Math.max(sx,sz));
      box('coffin',cx,bodyY+bodyH,cz,sx*0.94,30,sz*0.9,[1.05,0.98,0.98],Math.max(sx,sz));
      if(bodyY>10) for(const s of[-1,1]){
        const lx=alongX?cx+s*len*0.36:cx, lz=alongX?cz:cz+s*len*0.36;
        box('wood',lx,0,lz,alongX?34:wid*0.8,bodyY,alongX?wid*0.8:34,[0.7,0.62,0.56]);
      }
      if(L==='his coffin'||L==='side coffin')
        quad('redcloth',[cx-sx*0.3,bodyY+bodyH+32,cz-sz*0.46],[cx+sx*0.3,bodyY+bodyH+32,cz-sz*0.46],
          [cx+sx*0.3,bodyY+bodyH+32,cz+sz*0.46],[cx-sx*0.3,bodyY+bodyH+32,cz+sz*0.46],
          [0,0,1,1],[1.1,0.85,0.85]);
      continue;
    }
    if(f.spr==='mirror'){
      box('wood',cx,0,cz,190,300,34,[0.78,0.68,0.6]);
      box('wood',cx-118,0,cz,30,190,44,[0.72,0.64,0.58]);
      box('wood',cx+118,0,cz,30,190,44,[0.72,0.64,0.58]);
      continue; // mirror face is a billboard-ish plane, dynamic
    }
    // altar-family solids by label
    if(L==='bridal bed'){
      box('redcloth',cx,44,cz,f.w+40,86,f.h+90,[1.05,0.88,0.88]);
      box('wood',cx,0,cz-f.h/2-30,f.w+40,250,26,[0.75,0.66,0.6]);
      for(const sx of[-1,1]) for(const sz of[-1,1])
        box('wood',cx+sx*(f.w/2+8),0,cz+sz*(f.h/2+32),26,300,26,[0.72,0.64,0.58]);
      box('wood',cx,286,cz,f.w+60,24,f.h+110,[0.7,0.62,0.56]);
      // bedding with weight: folded quilt, two pillows, hanging bed curtain
      box('redcloth',cx+18,130,cz+6,f.w-46,34,f.h+52,[1.08,0.86,0.86]);
      box('plaster',cx-f.w/2+62,132,cz-34,86,30,58,[1.02,0.98,0.94]);
      box('redcloth',cx-f.w/2+62,132,cz+40,86,30,58,[1.1,0.88,0.88]);
      quad('redcloth',[cx-f.w/2-6,148,cz+f.h/2+46],[cx+f.w/2+6,148,cz+f.h/2+46],
        [cx+f.w/2+6,288,cz+f.h/2+46],[cx-f.w/2-6,288,cz+f.h/2+46],
        [0,0,2.2,1],[0.92,0.74,0.74]);
      continue;
    }
    if(L==='brick stove'){
      box('brick',cx,0,cz,f.w,150,f.h+70,[0.95,0.9,0.88]);
      cylinder('brick',cx+f.w*0.32,150,cz,42,190,[0.9,0.86,0.84],12);
      cylinder('coffin',cx-f.w*0.22,150,cz,74,26,[0.55,0.52,0.55],14);
      // iron pot with lid, firewood stack and a water jar beside the stove
      cylinder('coffin',cx+f.w*0.06,150,cz-8,52,44,[0.42,0.42,0.46],14);
      cylinder('wood',cx+f.w*0.06,194,cz-8,46,10,[0.8,0.72,0.62],14);
      for(let i=0;i<6;i++)
        cylinder('wood',cx-f.w/2+22+(i%3)*30,0,cz+f.h/2+44+Math.floor(i/3)*30,13,118,[0.78,0.68,0.58],8);
      cylinder('brick',cx+f.w/2+52,0,cz+30,44,96,[0.92,0.86,0.80],12);
      continue;
    }
    if(L==='offering brazier'){
      cylinder('coffin',cx,0,cz,82,96,[0.9,0.85,0.85],14);
      cylinder('redcloth',cx,92,cz,66,12,[1.5,0.9,0.7],14);
      continue;
    }
    // altar / mourning table / oil shelf: solid table + shrine billboard
    box('wood',cx,0,cz,f.w,104,Math.max(f.h,86),[0.85,0.76,0.68]);
    quad('redcloth',[cx-f.w/2,16,cz+Math.max(f.h,86)/2+2],[cx+f.w/2,16,cz+Math.max(f.h,86)/2+2],
      [cx+f.w/2,104,cz+Math.max(f.h,86)/2+2],[cx-f.w/2,104,cz+Math.max(f.h,86)/2+2],
      [0,0,1.6,0.7],[1.05,0.9,0.9]);
    if(L==='oil jar shelf')
      for(let i=-1;i<=1;i++) cylinder('brick',cx+i*74,104,cz,30,64,[1.0,0.92,0.85],10);
    if(L==='spirit tablets'||L==='mourning table'){
      // tablet row, incense burner and a pair of red candles on the table
      for(let i=-2;i<=2;i++)
        box('wood',cx+i*56,104,cz-24,34,88,14,[0.66,0.56,0.48]);
      cylinder('brick',cx,104,cz+26,34,30,[0.85,0.78,0.70],12);
      for(const s of[-1,1]){
        cylinder('redcloth',cx+s*f.w*0.34,104,cz+22,11,58,[1.25,0.8,0.8],10);
        cylinder('brick',cx+s*f.w*0.34,104,cz+22,20,10,[0.9,0.84,0.76],10);
      }
    }
  }
}
function uploadBatches(){
  GEO={};
  for(const tex in batches){
    const arr=new Float32Array(batches[tex]);
    const buf=gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER,buf);
    gl.bufferData(gl.ARRAY_BUFFER,arr,gl.STATIC_DRAW);
    GEO[tex]={buf,count:arr.length/11};
  }
}
function initGL(){
  glCanvas=document.createElement('canvas');
  glCanvas.width=1024; glCanvas.height=576;
  gl=glCanvas.getContext('webgl',{antialias:true,preserveDrawingBuffer:true})||
     glCanvas.getContext('experimental-webgl');
  if(!gl) throw new Error('WebGL unavailable');
  prog=gl.createProgram();
  gl.attachShader(prog,compile(gl.VERTEX_SHADER,VS));
  gl.attachShader(prog,compile(gl.FRAGMENT_SHADER,FS));
  gl.linkProgram(prog); gl.useProgram(prog);
  const texSrc=makeTextures();
  for(const name in texSrc)
    TEX[name]=glTexture(texSrc[name],!['bride','effigy','lantern','banner','talisman','ricebowl','altar','coffin','mirror','doorframe','sky'].includes(name));
  buildHouse(); uploadBatches();
  dynBuf=gl.createBuffer();
  gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL);
  gl.disable(gl.CULL_FACE);
}
function loadAssets(done){
  const names=['bg-hall.jpg','bg-mourning.jpg','bg-corridor.jpg','bg-dowry.jpg','bg-kitchen.jpg','bg-courtyard.jpg','keeper.png','bride.png','effigy.png','coffin.png','altar.png','mirror.png','lantern.png','doorframe.png','banner.png','talisman.png','ricebowl.png'];
  let left=names.length;
  for(const n of names){
    const img=new Image();
    img.onload=()=>{ ASSETS[n.replace(/\.\w+$/,'')]=img;
      if(--left===0){ assetsReady=true; initGL(); done&&done(); } };
    img.onerror=()=>{ assetsFailed.push(n);
      if(--left===0){ assetsReady=true; initGL(); done&&done(); } };
    img.src='assets/'+n;
  }
}
// matrices (column-major)
function mvpMatrix(st){
  const pitch=clamp((352-st.horizon)/900,-0.12,0.12);
  const f=900/360, aspect=RW/RH, near=8, far=5200;
  const P=new Float32Array(16);
  P[0]=f/aspect; P[5]=f; P[10]=(far+near)/(near-far); P[11]=-1;
  P[14]=2*far*near/(near-far);
  // view: yaw around Y then pitch around X, eye at (px,EYE,py);
  // world +x east, +z south; gaze angle pa in plan (0=east, -90deg=north)
  const yaw=-st.pa-Math.PI/2;
  const cy=Math.cos(yaw), sy=Math.sin(yaw), cp=Math.cos(pitch), sp=Math.sin(pitch);
  // R = Rx(pitch) * Ry(yaw)
  const R=[cy,0,-sy, 0,1,0, sy,0,cy];
  const Rx=[1,0,0, 0,cp,sp, 0,-sp,cp];
  const M=new Float32Array(16);
  // multiply Rx*R (row-major math, stored column-major)
  const A=[[Rx[0],Rx[1],Rx[2]],[Rx[3],Rx[4],Rx[5]],[Rx[6],Rx[7],Rx[8]]];
  const B=[[R[0],R[1],R[2]],[R[3],R[4],R[5]],[R[6],R[7],R[8]]];
  const C=[[0,0,0],[0,0,0],[0,0,0]];
  for(let i=0;i<3;i++)for(let j=0;j<3;j++)
    C[i][j]=A[i][0]*B[0][j]+A[i][1]*B[1][j]+A[i][2]*B[2][j];
  const eye=[st.px,EYE,st.py];
  const t=[-(C[0][0]*eye[0]+C[0][1]*eye[1]+C[0][2]*eye[2]),
           -(C[1][0]*eye[0]+C[1][1]*eye[1]+C[1][2]*eye[2]),
           -(C[2][0]*eye[0]+C[2][1]*eye[1]+C[2][2]*eye[2])];
  const V=new Float32Array(16);
  for(let i=0;i<3;i++)for(let j=0;j<3;j++) V[j*4+i]=C[i][j];
  V[12]=t[0]; V[13]=t[1]; V[14]=t[2]; V[15]=1;
  const out=new Float32Array(16);
  for(let i=0;i<4;i++)for(let j=0;j<4;j++){
    let s=0; for(let k=0;k<4;k++) s+=P[k*4+i]*V[j*4+k];
    out[j*4+i]=s;
  }
  return out;
}
let LOC=null, UNI=null, frameMvp=null, frameSt=null;
function bindAttribs(){
  const stride=11*4;
  if(!LOC){ LOC={}; for(const n of['pos','uv','col','norm']) LOC[n]=gl.getAttribLocation(prog,n); }
  const loc=n=>LOC[n];
  gl.enableVertexAttribArray(loc('pos'));
  gl.vertexAttribPointer(loc('pos'),3,gl.FLOAT,false,stride,0);
  gl.enableVertexAttribArray(loc('uv'));
  gl.vertexAttribPointer(loc('uv'),2,gl.FLOAT,false,stride,12);
  gl.enableVertexAttribArray(loc('col'));
  gl.vertexAttribPointer(loc('col'),3,gl.FLOAT,false,stride,20);
  gl.enableVertexAttribArray(loc('norm'));
  gl.vertexAttribPointer(loc('norm'),3,gl.FLOAT,false,stride,32);
}
function setUniforms(st,emissive,alphaTest,alphaMul=1){
  if(!UNI){ UNI={}; for(const n of['mvp','cam','candle','candleOn','ambientScale','flick','lant1','lant2','emissive','alphaTest','alphaMul','tex']) UNI[n]=gl.getUniformLocation(prog,n); }
  const U=n=>UNI[n];
  if(frameSt!==st||!frameMvp||frameMvp.t!==st.t||frameMvp.px!==st.px||frameMvp.py!==st.py||frameMvp.pa!==st.pa){
    frameMvp=mvpMatrix(st); frameMvp.t=st.t; frameMvp.px=st.px; frameMvp.py=st.py; frameMvp.pa=st.pa; frameSt=st;
  }
  gl.uniformMatrix4fv(U('mvp'),false,frameMvp);
  gl.uniform3f(U('cam'),st.px,EYE,st.py);
  const flick=1+Math.sin(st.t*11)*0.07+Math.sin(st.t*23+1.7)*0.045;
  const cx=st.px+Math.cos(st.pa)*46, cz=st.py+Math.sin(st.pa)*46;
  gl.uniform3f(U('candle'),cx,150,cz);
  gl.uniform1f(U('candleOn'),st.lit?1:0);
  gl.uniform1f(U('ambientScale'),st.lit?1:0.30);
  gl.uniform1f(U('flick'),flick);
  // two nearest door lanterns as real red point lights
  const lants=[];
  for(const d of DOORS) for(const s of[-1,1]){
    const vert=(d.x===1280||d.x===2560);
    lants.push([vert?d.x:d.x+s*150,268,vert?d.y+s*150:d.y]);
  }
  lants.sort((a,b)=>Math.hypot(a[0]-st.px,a[2]-st.py)-Math.hypot(b[0]-st.px,b[2]-st.py));
  gl.uniform3f(U('lant1'),lants[0][0],lants[0][1],lants[0][2]);
  gl.uniform3f(U('lant2'),lants[1][0],lants[1][1],lants[1][2]);
  gl.uniform1f(U('emissive'),emissive);
  gl.uniform1f(U('alphaTest'),alphaTest);
  gl.uniform1f(U('alphaMul'),alphaMul);
}
// dynamic billboards / planes, rebuilt per frame into one buffer per draw
function drawDynamic(st,tex,verts,emissive=0,alphaMul=1){
  if(!verts.length||!TEX[tex]) return;
  gl.bindBuffer(gl.ARRAY_BUFFER,dynBuf);
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(verts),gl.DYNAMIC_DRAW);
  bindAttribs();
  gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D,TEX[tex]);
  gl.uniform1i(gl.getUniformLocation(prog,'tex'),0);
  setUniforms(st,emissive,1,alphaMul);
  gl.drawArrays(gl.TRIANGLES,0,verts.length/11);
}
function billboardVerts(st,wx,wy,baseY,h,aspect,tint=[1,1,1]){
  const dx=wx-st.px, dy=wy-st.py, d=Math.hypot(dx,dy)||1;
  const rx=-dy/d, rz=dx/d, w=h*aspect/2;
  const nx=-dx/d, nz=-dy/d;
  const p=[[wx-rx*w,baseY,wy-rz*w],[wx+rx*w,baseY,wy+rz*w],
           [wx+rx*w,baseY+h,wy+rz*w],[wx-rx*w,baseY+h,wy-rz*w]];
  const uvs=[[0,0],[1,0],[1,1],[0,1]];
  const out=[];
  for(const i of[0,1,2,0,2,3])
    out.push(p[i][0],p[i][1],p[i][2],uvs[i][0],uvs[i][1],
      tint[0],tint[1],tint[2],nx,0,nz);
  return out;
}
function planeVerts(cx,baseY,cz,w,h,ang,tint=[1,1,1]){
  // vertical plane facing direction ang (plan angle of its normal)
  const rx=-Math.sin(ang), rz=Math.cos(ang);
  const p=[[cx-rx*w/2,baseY,cz-rz*w/2],[cx+rx*w/2,baseY,cz+rz*w/2],
           [cx+rx*w/2,baseY+h,cz+rz*w/2],[cx-rx*w/2,baseY+h,cz-rz*w/2]];
  const uvs=[[0,0],[1,0],[1,1],[0,1]];
  const out=[];
  for(const i of[0,1,2,0,2,3])
    out.push(p[i][0],p[i][1],p[i][2],uvs[i][0],uvs[i][1],
      tint[0],tint[1],tint[2],Math.cos(ang),0,Math.sin(ang));
  return out;
}
function shadowVerts(wx,wy,r){
  const out=[];
  const seg=12;
  for(let i=0;i<seg;i++){
    const a0=i/seg*Math.PI*2, a1=(i+1)/seg*Math.PI*2;
    const pts=[[wx,1.5,wy],[wx+Math.cos(a0)*r,1.5,wy+Math.sin(a0)*r*0.72],
               [wx+Math.cos(a1)*r,1.5,wy+Math.sin(a1)*r*0.72]];
    for(const p of pts) out.push(p[0],p[1],p[2],0.5,0.5,0.16,0.13,0.14,0,1,0);
  }
  return out;
}
function render3D(st,extras){
  gl.viewport(0,0,1024,576);
  gl.clearColor(0.012,0.010,0.02,1);
  gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  gl.disable(gl.BLEND);
  // solid house
  for(const tex in GEO){
    gl.bindBuffer(gl.ARRAY_BUFFER,GEO[tex].buf);
    bindAttribs();
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D,TEX[tex]);
    gl.uniform1i(gl.getUniformLocation(prog,'tex'),0);
    setUniforms(st,tex==='sky'?0.62:0,0);
    gl.drawArrays(gl.TRIANGLES,0,GEO[tex].count);
  }
  // door frames (illustrated, alpha opening) standing in the wall plane
  let v=[];
  for(const d of DOORS){
    const vert=(d.x===1280||d.x===2560);
    const ang=vert?0:Math.PI/2; // normal east for vertical walls
    v.push(...planeVerts(d.x,-4,d.y,318,384,ang,[0.97,0.94,0.92]));
  }
  drawDynamic(st,'doorframe',v,0.20);
  // hanging red lanterns at every door, both sides
  v=[];
  for(const d of DOORS){
    const vert=(d.x===1280||d.x===2560);
    for(const s of[-1,1]){
      const lx=vert?d.x:d.x+s*150, lz=vert?d.y+s*150:d.y;
      const sway=Math.sin(st.t*1.4+d.x+s)*4;
      v.push(...billboardVerts(st,lx+sway,lz,204,104,204/360,[1.18,1.0,0.96]));
    }
  }
  drawDynamic(st,'lantern',v,0.40);
  // mourning banners hanging in hall / mourning / corridor
  v=[];
  for(const [bx,bz] of[[1500,300],[2340,300],[2720,300],[3680,300],[2720,1500],[3680,1500]]){
    const sway=Math.sin(st.t*0.9+bx)*6;
    v.push(...billboardVerts(st,bx+sway,bz,86,272,186/520,[0.92,0.9,0.92]));
  }
  drawDynamic(st,'banner',v,0.03);
  // furniture billboards: effigies (flat paper people, grounded),
  // altar shrines on their tables, mirror face in its frame
  const byTex={effigy:[],altar:[],mirror:[]};
  const shadows=[];
  for(const f of FURN){
    const cx=f.x+f.w/2, cz=f.y+f.h/2;
    shadows.push(...shadowVerts(cx,cz,Math.max(f.w,f.h)*0.62));
    if(f.spr==='effigy'){
      const turn=st.effigyTurn?Math.sin(st.t*7+f.x)*10:0;
      byTex.effigy.push(...billboardVerts(st,cx+turn,cz,0,266,291/420,[0.96,0.93,0.93]));
    }else if(f.spr==='altar'&&!['bridal bed','brick stove','offering brazier','screen wall','oil jar shelf'].includes(f.label)){
      byTex.altar.push(...billboardVerts(st,cx,cz+16,100,198,289/420,[0.98,0.94,0.92]));
    }else if(f.spr==='mirror'){
      byTex.mirror.push(...planeVerts(cx,26,cz+20,168,252,Math.PI/2,[1,0.97,0.97]));
    }
  }
  // extras: bride + pickups as grounded billboards
  const brideV=[], talV=[], riceV=[];
  for(const e of extras){
    if(e.kind==='bride'){
      shadows.push(...shadowVerts(e.wx,e.wy,120));
      const bob=Math.abs(Math.sin(st.bridePhase))*7;
      const jit=st.brideStun>0?Math.sin(st.t*39)*4:0;
      brideV.push(...billboardVerts(st,e.wx+jit,e.wy,bob,318,302/640,[0.96,0.9,0.92]));
      if(st.brideStun>0)
        talV.push(...billboardVerts(st,e.wx+jit,e.wy,252+bob,104,97/360,[1.2,1.1,1.0]));
    }else if(e.kind==='pickup'){
      const bobY=64+Math.sin(st.t*3.4+e.wx)*8;
      if(e.what==='rice') riceV.push(...billboardVerts(st,e.wx,e.wy,bobY,74,300/240,[1.15,1.1,1.0]));
      else talV.push(...billboardVerts(st,e.wx,e.wy,bobY,128,97/360,[1.2,1.12,1.0]));
    }
  }
  // contact shadows first (dark translucent discs on the floor)
  gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
  gl.depthMask(false);
  drawDynamic(st,'floorStone',shadows,0.25,0.42);
  gl.depthMask(true); gl.disable(gl.BLEND);
  drawDynamic(st,'effigy',byTex.effigy,0.04);
  drawDynamic(st,'altar',byTex.altar,0.06);
  drawDynamic(st,'mirror',byTex.mirror,0.10);
  drawDynamic(st,'ricebowl',riceV,0.35);
  drawDynamic(st,'talisman',talV,0.35);
  drawDynamic(st,'bride',brideV,0.17);
}
// 2D overlay: markers, pickup labels/beacons, rice zones — occluded by walls
function occluded(st,wx,wy){
  const dx=wx-st.px, dy=wy-st.py, d=Math.hypot(dx,dy);
  const ray=castRay(st.px,st.py,Math.atan2(dy,dx));
  return ray.dist<d-40;
}
function drawOverlay(ctx,st,extras){
  for(const e of extras){
    if(e.kind!=='marker'&&e.kind!=='pickup'&&e.kind!=='ricezone') continue;
    if(occluded(st,e.wx,e.wy)) continue;
    const it=project(st,e.wx,e.wy);
    if(Math.abs(it.rel)>1.25||it.dist<40) continue;
    if(e.kind==='ricezone'){
      ctx.fillStyle='rgba(232,226,210,0.30)';
      ctx.beginPath(); ctx.ellipse(it.sx,it.feet,170*it.scale,42*it.scale,0,0,Math.PI*2); ctx.fill();
      ctx.fillStyle='rgba(255,250,235,0.85)';
      for(let i=0;i<26;i++){
        const a=i*2.399, r=(0.25+((i*37)%70)/100)*150*it.scale;
        ctx.fillRect(it.sx+Math.cos(a)*r,it.feet+Math.sin(a)*r*0.24,3,2);
      }
    }else if(e.kind==='pickup'){
      const ps=clamp(it.scale,0.55,1.15);
      const pulse=0.75+0.25*Math.sin(st.t*5);
      const beam=ctx.createLinearGradient(0,it.feet-330*ps,0,it.feet);
      beam.addColorStop(0,'rgba(255,180,84,0)');
      beam.addColorStop(1,`rgba(255,180,84,${0.30*pulse})`);
      ctx.fillStyle=beam; ctx.fillRect(it.sx-13*ps,it.feet-330*ps,26*ps,330*ps);
      ctx.strokeStyle=`rgba(255,180,84,${0.9*pulse})`; ctx.lineWidth=3;
      ctx.beginPath(); ctx.ellipse(it.sx,it.feet,44*ps,12*ps,0,0,Math.PI*2); ctx.stroke();
      const label=e.what==='rice'?'糯米 RICE ×1':'符 TALISMAN ×1';
      const fs=Math.round(24*ps);
      ctx.font=`700 ${fs}px Georgia,"Times New Roman",serif`;
      ctx.textAlign='center';
      const tw=ctx.measureText(label).width;
      ctx.fillStyle='rgba(6,3,5,0.78)';
      ctx.beginPath(); ctx.roundRect(it.sx-tw/2-12,it.feet-252*ps,tw+24,fs+16,8); ctx.fill();
      ctx.strokeStyle='rgba(255,180,84,0.8)'; ctx.lineWidth=2; ctx.stroke();
      ctx.fillStyle='#ffd98a'; ctx.shadowColor='rgba(0,0,0,0.9)'; ctx.shadowBlur=5;
      ctx.fillText(label,it.sx,it.feet-252*ps+fs+4); ctx.shadowBlur=0;
    }else if(e.kind==='marker'){
      const y=it.feet-150*it.scale+Math.sin(st.t*4)*6;
      ctx.fillStyle='#ffb454'; ctx.strokeStyle='#000'; ctx.lineWidth=2;
      ctx.beginPath(); ctx.moveTo(it.sx,y+26); ctx.lineTo(it.sx-15,y); ctx.lineTo(it.sx+15,y);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(it.sx,it.feet-40*it.scale,26*it.scale+Math.sin(st.t*4)*3,0,Math.PI*2);
      ctx.strokeStyle='rgba(255,180,84,0.85)'; ctx.lineWidth=3; ctx.stroke();
      if(e.label){
        ctx.font='700 19px Georgia,"Times New Roman",serif'; ctx.textAlign='center';
        const tw=ctx.measureText(e.label).width;
        ctx.fillStyle='rgba(6,3,5,0.78)';
        ctx.beginPath(); ctx.roundRect(it.sx-tw/2-10,y-44,tw+20,30,8); ctx.fill();
        ctx.strokeStyle='rgba(255,180,84,0.7)'; ctx.lineWidth=2; ctx.stroke();
        ctx.fillStyle='#ffd98a'; ctx.shadowColor='rgba(0,0,0,0.9)'; ctx.shadowBlur=5;
        ctx.fillText(e.label,it.sx,y-22); ctx.shadowBlur=0;
      }
    }
  }
}
function drawFirstPerson(ctx,st,extras){
  if(!gl){ ctx.fillStyle='#030204'; ctx.fillRect(0,0,RW,RH); return null; }
  render3D(st,extras);
  ctx.drawImage(glCanvas,0,0,RW,RH);
  // vignette + low fog so corners fall off like a real candlelit room
  const vg=ctx.createRadialGradient(640,360,300,640,360,820);
  vg.addColorStop(0,'rgba(0,0,0,0)');
  vg.addColorStop(0.72,'rgba(2,1,4,0.18)');
  vg.addColorStop(1,'rgba(1,0,3,0.52)');
  ctx.fillStyle=vg; ctx.fillRect(0,0,RW,RH);
  const fg=ctx.createLinearGradient(0,520,0,720);
  fg.addColorStop(0,'rgba(10,12,20,0)');
  fg.addColorStop(1,'rgba(10,12,20,0.20)');
  ctx.fillStyle=fg; ctx.fillRect(0,520,RW,200);
  drawOverlay(ctx,st,extras);
  return null;
}
function drawCandleHand(ctx,st){
  const img=ASSETS.keeper; if(!img) return;
  const bob=st.moving?Math.abs(Math.sin(st.walkPhase))*10:Math.sin(st.t*1.7)*3;
  const sway=st.moving?Math.sin(st.walkPhase)*7:Math.sin(st.t*1.3)*2;
  const h=470, w=h*86/200;
  const x=118+sway, y=720-h+64+bob;
  if(st.lit){
    const flick=1+Math.sin(st.t*11)*0.05+Math.sin(st.t*23)*0.03;
    const gx=x+w*0.34, gy=y+58;
    const grad=ctx.createRadialGradient(gx,gy,8,gx,gy,430*flick);
    grad.addColorStop(0,'rgba(255,160,70,0.20)');
    grad.addColorStop(0.45,'rgba(190,55,35,0.08)');
    grad.addColorStop(1,'rgba(0,0,0,0)');
    ctx.fillStyle=grad; ctx.fillRect(0,0,1280,720);
  }
  ctx.save();
  if(!st.lit){ ctx.globalAlpha=0.55; ctx.filter='brightness(0.32) saturate(0.35)'; }
  if(!drawCandleHand.crop){
    const c=document.createElement('canvas'); c.width=86; c.height=200;
    const g=c.getContext('2d'); g.drawImage(img,0,140,86,200,0,0,86,200);
    g.globalCompositeOperation='destination-out';
    const gr=g.createLinearGradient(52,0,86,0);
    gr.addColorStop(0,'rgba(0,0,0,0)'); gr.addColorStop(1,'rgba(0,0,0,1)');
    g.fillStyle=gr; g.fillRect(52,0,34,200);
    const gl2=g.createLinearGradient(0,0,26,0);
    gl2.addColorStop(0,'rgba(0,0,0,1)'); gl2.addColorStop(1,'rgba(0,0,0,0)');
    g.fillStyle=gl2; g.fillRect(0,0,26,200);
    const gt=g.createLinearGradient(0,0,0,34);
    gt.addColorStop(0,'rgba(0,0,0,1)'); gt.addColorStop(1,'rgba(0,0,0,0)');
    g.fillStyle=gt; g.fillRect(0,0,86,34);
    const gb=g.createLinearGradient(0,168,0,200);
    gb.addColorStop(0,'rgba(0,0,0,0)'); gb.addColorStop(1,'rgba(0,0,0,1)');
    g.fillStyle=gb; g.fillRect(0,168,86,32);
    drawCandleHand.crop=c;
  }
  ctx.drawImage(drawCandleHand.crop,x,y,w,h);
  ctx.restore();
  if(st.lit){
    const flick=1+Math.sin(st.t*13)*0.10;
    const gx=x+w*0.34, gy=y+52;
    ctx.fillStyle='rgba(255,120,60,0.35)';
    ctx.beginPath(); ctx.ellipse(gx,gy,20,34*flick,0,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='#ffd98a';
    ctx.beginPath(); ctx.ellipse(gx,gy,8,17*flick,0,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='#fff3d0';
    ctx.beginPath(); ctx.ellipse(gx,gy+5,3.5,8,0,0,Math.PI*2); ctx.fill();
  }else{
    ctx.strokeStyle='rgba(200,200,210,0.4)'; ctx.lineWidth=3;
    ctx.beginPath(); ctx.moveTo(x+w*0.34,y+46);
    ctx.quadraticCurveTo(x+w*0.34+14,y+8,x+w*0.34-6,y-30); ctx.stroke();
  }
}
export { RW, RH, WORLD_W, WORLD_H, ROOMS, DOORS, FURN, ASSETS, loadAssets,
  roomAt, collide, drawSprite, drawFirstPerson, drawCandleHand, project,
  castRay, doorBetween, nextRoomToward, FOV, assetsFailed };
