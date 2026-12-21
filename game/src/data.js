// ROLE: THAWLINE story data — Mara, 17, keeps her family's ice cellar for 18 nights,
// and the keeping gets worse every night: it learns her brother's voice and calls
// her name, knocks from inside the ice to be counted, presses its face to the wall
// when her heat runs low, and something knocks at the seal door in a voice that is
// not the buyer's. Her lantern melts it free; darkness refreezes it while she walks
// blind. 18 nights (each with a horror task and a night event), 72 ice rooms,
// 96 frozen things, 48 tools, 60 achievements, 6 characters, 24 grandfather notes,
// 4 endings — all data rows, one row each.

export const CHARACTERS = [
  { id: 'mara', name: 'MARA', role: '17, night keeper of the family ice cellar' },
  { id: 'brother', name: 'TOMAS', role: 'her brother, missing three winters' },
  { id: 'grandfather', name: 'GRANDFATHER', role: 'left one rule: never shine on the great block' },
  { id: 'iceman', name: 'OLD PIET', role: 'delivers lake ice, says little' },
  { id: 'buyer', name: 'MS. VANE', role: 'ice-works buyer, arrives at dawn with a contract' },
  { id: 'thing', name: 'THE THING IN THE ICE', role: 'wearing her brother\'s red scarf' },
];

// Three acts of six nights. stage: 0 asleep, 1 eyes, 2 hand, 3 free.
// Each night: a brief, the horror task on tonight's checklist, and the
// night event — what it does to her while she works. The tasks escalate
// from counting hooks to not answering when it calls her name.
const NIGHT_ROWS = [
  ['The lake gave back one block. A red scarf is frozen inside it, and the ice around it is warm to the touch.',
    'Count the hooks. Twice.',
    'Something in the block knocked once, politely, when you hung the lantern up.'],
  ['Old Piet would not look at the block. "The lake only returns one thing." He left walking backwards.',
    'Never knock back.',
    'It knocks twice from inside the ice. Grandfather\'s note says what happens if you answer.'],
  ['Something in the ice turned toward your lantern tonight. Slowly. The way a sleeper turns toward a voice.',
    'Walk it dark. No looking.',
    'Shine on the wall and the face is closer than you left it. It moves only while lit.'],
  ['A frozen key. A frozen letter. Your brother\'s handwriting, three years old, saying: do not read this aloud.',
    'Chip the letter. Read silently.',
    'Your lips moved over the first line and the ice repeated the word back, a breath late.'],
  ['The ice sweats when you shine. Meltwater runs uphill, toward the scarf, and stops when you do not.',
    'Fish the scarf from meltwater.',
    'You reached into the meltwater and its eye opened under your hand. It was watching your fingers.'],
  ['His boot prints, frozen mid-stride, facing the block. A second set beside them, barefoot, facing you.',
    'Follow his prints. Backwards.',
    'The barefoot prints are fresher than his. One of them is still filling with meltwater.'],
  ['The scarf was not torn off. It was tied on — a knot only Tomas ties, pulled tight from the inside.',
    'Do not untie the knot.',
    'Tonight the knot was looser. Something has been working at it from the other side.'],
  ['He did not fall in. He stood opposite it, on purpose, all winter, holding it down with his own warmth.',
    'Stand where he stood. Dark.',
    'In the dark you can hear two heartbeats in the ice. One of them slows when you hold your breath.'],
  ['His warmth was the lock. Your lantern is melting both of them, and it knows which one thaws first.',
    'Shine only at the door.',
    'When your heat runs low it presses its face to the inside of the wall and follows you along it.'],
  ['Ms. Vane offers enough money to save the cellar. For the block. She did not ask what is inside it. She knew.',
    'Refuse the buyer\'s oil.',
    'Her oil burns brighter and melts faster. She left a flask by the door anyway. It is warm.'],
  ['The buyer comes at dawn on the last night, contract signed. Tonight something knocked at the seal door in her voice.',
    'Do not open for knocking.',
    'The knocking spelled your name in the old knock code. The voice outside was not a person\'s.'],
  ['Tonight it opened one eye and looked at the door, not at you. It is learning the way out.',
    'It watches the door. Watch it.',
    'Every time you look away, the eye is pointing somewhere new: door, lamp, your hands.'],
  ['It has started practising his voice through the ice. It almost has the laugh. It is saving the name for last.',
    'Do not answer the laugh.',
    'It laughed when you dropped the chisel. Tomas never laughed at that. It is guessing at him.'],
  ['"Mara." From inside the ice, in his voice, almost right. It wants you to correct it. It wants you to answer.',
    'It knows your name. Don\'t reply.',
    'Answer once and it will have the shape of your voice too. It asks again every time the lamp gutters.'],
  ['Grandfather\'s last note is shorter than the others. It is nailed at eye height, facing the block, not you.',
    'Read the last note. Aloud? No.',
    'The note is a warning addressed to it, not to you: "She is not yours to call."'],
  ['The hand is out now, through the meltwater, feeling along the wall. It does not reach for you. It reaches for the lamp.',
    'Keep the lamp from its hand.',
    'Darkness makes it withdraw. Light makes it reach. Your oil decides which of you is braver.'],
  ['Tomorrow the buyer brings saws. Tonight, in the dark, count its knocks: it is counting yours back.',
    'Count its knocks in the dark.',
    'It knocks the number of nights left. Then one more, for the night after the saws.'],
  ['Dawn. Saws outside, and a voice at the door that is almost the buyer\'s. Shine and free them both, or seal the door dark.',
    'Seal it dark before the saws.',
    'Whatever you choose, choose it before it finishes learning to say your name correctly.'],
];
export const NIGHTS = NIGHT_ROWS.map(([brief, task, event], i) => ({
  night: i + 1,
  act: Math.floor(i / 6) + 1,
  brief,
  task,
  event,
  stage: i < 6 ? (i < 3 ? 0 : 1) : i < 12 ? (i < 9 ? 1 : 2) : (i < 15 ? 2 : 3),
  dawnSeconds: 150 - i * 3,
  oilStart: 78 - i,
  meltRate: 1 + i * 0.09,
}));

const ROOM_TYPES = [
  'Ice-Stack Room', 'Saw Bench', 'Oil Store', 'Hook Shaft',
  'Shelf Corridor', 'Seal-Door Room', 'Lake Gate', 'Great Block Hall',
];
// 72 ice rooms: 8 room types, 9 of each, laid out as the cellar Mara patrols.
export const ROOMS = ROOM_TYPES.flatMap((type, t) =>
  Array.from({ length: 9 }, (_, i) => ({
    id: t * 9 + i + 1, type, name: `${type} ${['A', 'B', 'C'][i % 3]}${Math.floor(i / 3) + 1}`,
    cold: 1 + ((t * 9 + i) % 5), hooks: (t + i) % 4,
  })));

const FROZEN_CATS = [
  ['Keepsakes', ['red scarf', 'brass key', 'pocket watch', 'tin whistle', 'wooden horse', 'glass marble', 'letter opener', 'hair ribbon', 'copper coin', 'ivory button', 'silver thimble', 'wax seal', 'dried rose', 'miniature boat', 'bone dice', 'amber bead']],
  ['Lake Life', ['perch', 'pike', 'frog', 'dragonfly', 'snail shell', 'reed bundle', 'lily pad', 'crayfish', 'mussel', 'feather', 'tadpole jar', 'minnow school', 'heron print', 'eel', 'pondweed', 'kingfisher']],
  ['Tools Lost', ['ice saw', 'chisel', 'rope coil', 'oil can', 'lantern hook', 'glove', 'boot', 'hammer', 'awl', 'tongs', 'bucket', 'ladder rung', 'nail box', 'whetstone', 'shovel', 'crank handle']],
  ['Paper & Ink', ['unsent letter', 'ledger page', 'train ticket', 'photograph', 'shopping list', 'prayer card', 'map corner', 'diary page', 'receipt', 'postcard', 'deed copy', 'sketch of the lake', 'torn contract', 'song sheet', 'birth record', 'last will draft']],
  ['Winter Food', ['apple', 'plum jar', 'smoked fish', 'bread crust', 'cheese wheel', 'honey pot', 'dried mushrooms', 'salt pork', 'berry basket', 'egg', 'onion braid', 'flour sack tag', 'tea tin', 'sugar lump', 'pickled herring', 'walnut']],
  ['Strange', ['second scarf', 'small handprint', 'frozen breath bubble', 'eye-shaped stone', 'knot of hair', 'tiny door', 'bell with no clapper', 'mirror shard', 'tooth', 'black feather', 'frozen tear', 'name scratched backwards', 'warm spot', 'shadow with no owner', 'second heartbeat', 'the sound of knocking']],
];
// 96 frozen things in 6 collection categories, chipped out night by night.
export const FROZEN_THINGS = FROZEN_CATS.flatMap(([cat, names], c) =>
  names.map((name, i) => ({ id: c * 16 + i + 1, cat, name, night: (c * 16 + i) % 18 + 1 })));

const TOOL_FAMILIES = [
  ['Lantern', ['amber lantern', 'storm lantern', 'shuttered lamp', 'mirror reflector', 'slow wick', 'wide chimney', 'brass cage', 'dawn-proof hood']],
  ['Chisel', ['ice chisel', 'needle pick', 'broad adze', 'quiet mallet', 'scarf hook', 'frost scraper', 'core drill', 'split wedge']],
  ['Rope', ['hemp rope', 'door chain', 'hook line', 'safety tether', 'bell string', 'pulley set', 'knot board', 'seal cord']],
  ['Oil', ['lamp oil flask', 'whale-oil tin', 'slow-burn blend', 'emergency candle', 'wax plug', 'oil-soaked rag', 'reserve can', 'buyer\'s bribe oil']],
  ['Clothing', ['fur coat', 'amber scarf', 'felt boots', 'mittens', 'ear band', 'oilskin apron', 'wool socks', 'grandfather\'s gloves']],
  ['Listening', ['stethoscope', 'listening tube', 'ice microphone', 'knock code chart', 'heartbeat metronome', 'echo bell', 'wall cup', 'silence timer']],
];
// 48 tools and refits in 6 families; the toolbar shows what Mara carries.
export const TOOLS = TOOL_FAMILIES.flatMap(([family, names], f) =>
  names.map((name, i) => ({ id: f * 8 + i + 1, family, name })));

// 60 achievements across the three acts.
const FEAT_VERBS = ['Kept the dark', 'Chipped free', 'Refilled', 'Sealed', 'Listened', 'Refused', 'Endured', 'Named', 'Carried', 'Waited'];
const FEAT_NOUNS = ['the first night', 'the red scarf', 'the oil store', 'the seal door', 'the knocking', 'the buyer', 'the cold', 'the thing', 'the letter', 'the dawn', 'the hand', 'the voice'];
export const ACHIEVEMENTS = Array.from({ length: 60 }, (_, i) => ({
  id: i + 1,
  name: `${FEAT_VERBS[i % 10]} — ${FEAT_NOUNS[Math.floor(i / 10) % 12]}`,
  act: (i % 3) + 1,
}));

// 24 notes grandfather left nailed around the cellar.
export const GRANDFATHER_NOTES = [
  'Never shine on the great block.',
  'Ice remembers every warm hand. It is remembering yours.',
  'If it knocks twice, do not knock back. It is learning your rhythm.',
  'Oil is time. Spend it walking, not looking at it.',
  'The lake returns what it is owed. Nothing else. Ask what we owe.',
  'A scarf tied is a promise kept. A knot loosened is a promise ending.',
  'Cold is honest. Warmth lies. Its warmth most of all.',
  'Count the hooks before dark. Count again after. If the number changed, leave.',
  'It learns voices the way ice learns cracks: slowly, then all at once.',
  'Do not sell what the lake lent us. The buyer knows what is inside.',
  'Your brother was braver than me. Forgive him. Do not join him.',
  'Dark is a door you can close from inside. It has no handle on its side.',
  'If the lamp gutters, something is breathing on the flame. Through the ice.',
  'Meltwater runs uphill here, toward the scarf. Do not follow it. Do not drink.',
  'Seal the door before you understand. Understand after, if it lets you.',
  'It cannot cross a threshold it was not carried over. Do not carry it.',
  'Feed the lamp. Starve the ice. Never feed both.',
  'Winter is a held breath. The block is holding another.',
  'What freezes together, thaws together. Remember who is frozen with it.',
  'The buyer\'s money is warm. Her knock is not hers. That is the warning.',
  'Listen with your back to the block. If it says your name, keep your back turned.',
  'Three winters he held it. Hold one night more. Do not answer it for him.',
  'If you must shine, shine at the door. It watches where the light goes.',
  'She is not yours to call.',
];

export const ENDINGS = [
  { id: 'shine', title: 'ENDING — THE THAW', text: 'You shone until the ice gave up both of them. Tomas ran. So did it. The lake took one back before dawn.' },
  { id: 'dark', title: 'ENDING — THE KEEPER', text: 'You sealed the door in darkness. Tomas sleeps on, holding it. You are the keeper now. The buyer left empty-handed.' },
  { id: 'melted', title: 'ENDING — THE ICE KEPT HER', text: 'The block melted through. What came out first was not your brother.' },
  { id: 'froze', title: 'ENDING — THE ICE KEPT HER', text: 'The lamp died, then the warmth did. The cellar keeps its keepers.' },
];

export const COUNTS = {
  nights: NIGHTS.length, rooms: ROOMS.length, frozen: FROZEN_THINGS.length,
  tools: TOOLS.length, achievements: ACHIEVEMENTS.length,
  characters: CHARACTERS.length, notes: GRANDFATHER_NOTES.length,
  endings: ENDINGS.length,
};
