// ROLE: THAWLINE story data — Mara, 17, keeps her family's ice cellar for 18 nights.
// Her lantern light melts the thing frozen in the great ice block; darkness refreezes
// it but she must walk blind. 18 nights, 72 ice rooms, 96 frozen things, 48 tools,
// 60 achievements, 6 characters, 24 grandfather notes, 4 endings — all data rows.

export const CHARACTERS = [
  { id: 'mara', name: 'MARA', role: '17, night keeper of the family ice cellar' },
  { id: 'brother', name: 'TOMAS', role: 'her brother, missing three winters' },
  { id: 'grandfather', name: 'GRANDFATHER', role: 'left one rule: never shine on the great block' },
  { id: 'iceman', name: 'OLD PIET', role: 'delivers lake ice, says little' },
  { id: 'buyer', name: 'MS. VANE', role: 'ice-works buyer, arrives at dawn with a contract' },
  { id: 'thing', name: 'THE THING IN THE ICE', role: 'wearing her brother\'s red scarf' },
];

// Three acts of six nights. stage: 0 asleep, 1 eyes, 2 hand, 3 free.
export const NIGHTS = [
  'The lake gave back one block. A red scarf is frozen inside it.',
  'Old Piet would not look at the block. "The lake only returns one thing."',
  'Something in the ice turned toward your lantern tonight.',
  'A frozen key. A frozen letter. Your brother\'s handwriting, three years old.',
  'The ice sweats when you shine. It stops when you do not.',
  'You found his boot prints, frozen mid-stride, facing the block.',
  'The scarf was not torn off. It was tied on. A knot only Tomas ties.',
  'He did not fall in. He stood opposite it, on purpose, all winter.',
  'His warmth was the lock. Your lantern is melting both of them.',
  'Ms. Vane offers enough money to save the cellar. For the block.',
  'The buyer comes at dawn on the last night. Contract already signed.',
  'Tonight it opened one eye and looked at the door, not at you.',
  'It has started practising his voice. It almost has the laugh.',
  '"Mara." From inside the ice. In his voice. Almost.',
  'Grandfather\'s last note is shorter than the others.',
  'The hand is out now. It does not reach for you. It reaches for the lamp.',
  'Tomorrow the buyer brings saws. Tonight is the last quiet night.',
  'Dawn. Saws outside. Shine and free them both, or seal the door dark.',
].map((brief, i) => ({
  night: i + 1,
  act: Math.floor(i / 6) + 1,
  brief,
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
  'Ice remembers every warm hand.',
  'If it knocks twice, do not knock back.',
  'Oil is time. Spend it walking, not looking.',
  'The lake returns what it is owed. Nothing else.',
  'A scarf tied is a promise kept.',
  'Cold is honest. Warmth lies.',
  'Count the hooks before dark. Count again after.',
  'It learns voices the way ice learns cracks.',
  'Do not sell what the lake lent us.',
  'Your brother was braver than me. Forgive him.',
  'Dark is a door you can close from inside.',
  'If the lamp gutters, something is breathing.',
  'Meltwater runs uphill here. Do not follow it.',
  'Seal the door before you understand. Understand after.',
  'It cannot cross a threshold it was not carried over.',
  'Feed the lamp. Starve the ice.',
  'Winter is a held breath. Do not make it exhale.',
  'What freezes together, thaws together.',
  'The buyer\'s money is warm. That is the warning.',
  'Listen with your back to the block.',
  'Three winters he held it. Hold one night more.',
  'If you must shine, shine at the door.',
  'Do not listen when it learns to talk.',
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
