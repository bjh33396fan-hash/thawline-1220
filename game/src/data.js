// ROLE: THE BRIDE RETURNS data tables — 18 vigil nights, 72 old-house rooms,
// 96 paper offerings and 48 talismans (title sum 234). Story: a keeper holds
// his dead brother's ancestral hall for three nights of ghost marriage; the
// bride returns to claim her husband. Your red candle shows the way out —
// and shows her where you are. Counts below are recounted from these tables.
const ROOM_KINDS = ['ancestral hall','mourning hall','effigy corridor','dowry room','kitchen','courtyard well','tablet niche','paper store','bridal chamber','servants wing','incense room','gatehouse'];
const OFFERING_KINDS = ['paper horse','paper house','paper servant','paper sedan','gold ingot bundle','silver ingot bundle','paper dress','paper shoes','paper umbrella','paper lantern','paper table','paper chair','paper mirror','paper comb','paper bed','paper quilt','paper stove','paper well','paper tree','paper crane','paper boat','paper cart','paper ox','paper dog'];
const TALISMAN_KINDS = ['door seal','mirror ward','well ward','coffin nail charm','threshold ash','cinnabar strip','peachwood token','bronze bell','five-emperor coins','black dog blood vial','glutinous rice pouch','ink line spool'];
const NIGHT_BRIEFS = [
 'First vigil. She knocks three times. Do not answer.',
 'The paper effigies faced the wall at dusk. Now they face you.',
 'Her dowry chest is open. Nothing was taken. Something was left.',
 'The well rope is wet, though no one drew water.',
 'In the bronze mirror she stands behind you. Do not turn around.',
 'The suona plays from the courtyard. There is no wedding band.',
 'Your brother\'s tablet fell face-down. Set it right before dawn.',
 'Red silk hangs over every door. It was white at sunset.',
 'She calls your name in your brother\'s voice. Silence is a locked door.',
 'The effigies have moved one step closer to the coffin.',
 'Candle flames lean toward her room, as if listening.',
 'Wet footprints in embroidered shoes cross the kitchen.',
 'The dowry mirror is covered. Someone uncovered it at midnight.',
 'Knocking comes from inside the coffin now, politely.',
 'She has learned the sound of your footsteps. Walk differently.',
 'Every talisman in the house is warm to the touch.',
 'Tonight she comes to recognize family. Do not be recognized.',
 'Third-night rite: seal the hall, burn the offerings, survive to dawn.'];
const TASK_POOL = [
 {id:'seal', verb:'Paste a talisman to seal the hall door', room:0, x:640, y:620},
 {id:'incense', verb:'Light incense before the tablets', room:0, x:640, y:270},
 {id:'paper', verb:'Burn paper money in the brazier', room:1, x:320, y:780},
 {id:'drum', verb:'Strike the watch drum three times', room:1, x:980, y:320},
 {id:'effigy', verb:'Turn the paper effigies to the wall', room:2, x:640, y:540},
 {id:'mirror', verb:'Face the bronze mirror — do not look back', room:3, x:640, y:280},
 {id:'silk', verb:'Take the red silk shoe from the dowry chest', room:3, x:1050, y:470},
 {id:'oil', verb:'Refill the candle oil from the kitchen jar', room:4, x:640, y:300},
 {id:'rice', verb:'Scatter glutinous rice across the threshold', room:4, x:1100, y:540},
 {id:'well', verb:'Haul the red silk from the well rope', room:5, x:880, y:430},
 {id:'bell', verb:'Ring the bronze bell at the courtyard gate', room:5, x:640, y:1180},
 {id:'coffin', verb:'Press a coffin nail charm into the lid', room:1, x:640, y:560}];
const NIGHTS = NIGHT_BRIEFS.map((brief,i)=>({
  n:i+1, brief,
  brideSpeed: 88 + i*5,
  wakeAfter: Math.max(6, 26 - i*1.4),
  tasks:[TASK_POOL[i%12], TASK_POOL[(i+4)%12], TASK_POOL[(i+8)%12]].map(t=>t.id)
}));
const ROOMS_TABLE = Array.from({length:72},(_,i)=>({id:i+1,name:`${ROOM_KINDS[i%12]} ${Math.floor(i/12)+1}`,wing:['east','west','north','south','inner','outer'][i%6]}));
const OFFERINGS = Array.from({length:96},(_,i)=>({id:i+1,name:OFFERING_KINDS[i%24],set:Math.floor(i/24)+1,burned:false}));
const TALISMANS = Array.from({length:48},(_,i)=>({id:i+1,name:TALISMAN_KINDS[i%12],set:Math.floor(i/12)+1,used:false}));
const ENDINGS = [
 'DAWN — the hall is sealed, the bride returns to the road of the dead.',
 'RECOGNIZED — she takes your hand. The wedding proceeds without you.',
 'EXTINGUISHED — no light, no yang, no keeper by morning.',
 'SUBSTITUTE — the effigies bow to a new master of the house.'];
const COUNTS = {nights:NIGHTS.length, rooms:ROOMS_TABLE.length, offerings:OFFERINGS.length, talismans:TALISMANS.length};
export { NIGHTS, ROOMS_TABLE, OFFERINGS, TALISMANS, TASK_POOL, ENDINGS, COUNTS };
