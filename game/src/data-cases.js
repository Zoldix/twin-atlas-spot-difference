// The Twin Atlas — case catalogue, cast, feats and lens upgrades.
// Every name, place and line of dialogue here is original to this game.

export const CASES = [
  { id: "harbor", no: 1, title: "Harbor Dawn", place: "Port Saffron", seed: 1103,
    sky: ["#f7c873", "#f2e3b3"], ground: "#2e6f73", hill: "#7fb069", accent: "#c75146",
    kinds: ["boat", "lantern", "house", "bird", "crate", "lamp", "kite", "shell"],
    brief: "The ferry leaves at sunrise. Someone repainted the harbor overnight — find every brushstroke." },
  { id: "market", no: 2, title: "Night Market", place: "Lantern Row", seed: 2207,
    sky: ["#1d2440", "#3a2e5c"], ground: "#4a3358", hill: "#2c2140", accent: "#ffb703",
    kinds: ["lantern", "umbrella", "crate", "sign", "flower", "lamp", "balloon", "cat"],
    brief: "Twelve stalls, one prankster. The market twins disagree — settle it before the lamps burn down." },
  { id: "library", no: 3, title: "Clockwork Library", place: "The Gear Stacks", seed: 3311,
    sky: ["#3d2c29", "#6b4a35"], ground: "#54382a", hill: "#2e201c", accent: "#e0aa3e",
    kinds: ["book", "gear", "clock", "lamp", "sign", "cat", "key", "candle"],
    brief: "The librarian winds the shelves at midnight. Twelve volumes are not where the catalogue swears." },
  { id: "observatory", no: 4, title: "Desert Observatory", place: "Dune Meridian", seed: 4417,
    sky: ["#14213d", "#274060"], ground: "#c98f4e", hill: "#a9713a", accent: "#fca311",
    kinds: ["telescope", "cactus", "star", "tent", "lantern", "sign", "bird", "crate"],
    brief: "Two star charts, one sky. The astronomer insists the desert moved. Prove her right or wrong." },
  { id: "greenhouse", no: 5, title: "Rainy Greenhouse", place: "Verdigris Hall", seed: 5521,
    sky: ["#9db8a4", "#d7e8d0"], ground: "#3f6b4f", hill: "#5c8a66", accent: "#e76f51",
    kinds: ["flower", "mushroom", "tree", "umbrella", "bird", "crate", "lantern", "snail"],
    brief: "Rain on glass, frogs in the ferns. The gardener's twin photographs cannot both be true." },
  { id: "station", no: 6, title: "Snowbound Station", place: "Frostline Halt", seed: 6637,
    sky: ["#a8c5e0", "#e8f1f8"], ground: "#eef4f8", hill: "#b9d2e4", accent: "#bc4749",
    kinds: ["house", "tree", "lamp", "sign", "snowman", "crate", "bird", "clock"],
    brief: "The last train waits under fresh snow. Twelve details melted between the two platform photos." },
  { id: "reef", no: 7, title: "Coral Arcade", place: "Beneath Brine Pier", seed: 7741,
    sky: ["#0b3c5d", "#146b8a"], ground: "#0e5a6d", hill: "#083049", accent: "#ff8fa3",
    kinds: ["fish", "shell", "star", "lantern", "boat", "flower", "key", "snail"],
    brief: "A sunken arcade, still glowing. The tide rearranged the prizes — count what changed." },
  { id: "fair", no: 8, title: "Autumn Fair", place: "Harvest Green", seed: 8849,
    sky: ["#f4a259", "#f7d08a"], ground: "#7a4a21", hill: "#bc6c25", accent: "#606c38",
    kinds: ["pumpkin", "balloon", "tent", "tree", "sign", "crate", "kite", "cat"],
    brief: "Prize pumpkins and paper kites. The fair judge photographed the green twice, an hour apart." },
  { id: "rooftops", no: 9, title: "Moonlit Rooftops", place: "The Twin Atlas Roof", seed: 9953,
    sky: ["#10162e", "#2b3358"], ground: "#232946", hill: "#171d33", accent: "#ffd166",
    kinds: ["house", "cat", "lamp", "star", "bird", "sign", "clock", "key"],
    brief: "The final plate of the atlas. Every rooftop in the city, and twelve of them are lying." },
];

export const CHARACTERS = [
  { name: "Mara Vell", role: "Cartographer of twins", hue: "#c75146",
    line: "Two pictures, one truth. I chart the space between them." },
  { name: "Tobin Quill", role: "Apprentice, sharp eyes", hue: "#2e6f73",
    line: "I found nine before breakfast. The tenth is mocking me." },
  { name: "Ines Halden", role: "Keeper of the lens cabinet", hue: "#7b5ea7",
    line: "A good lens forgives nothing. Spend your stars wisely." },
  { name: "Old Bram", role: "Night watchman", hue: "#b07d2b",
    line: "Things move at night, cartographer. Mark them before dawn." },
];

export const FEATS = [
  { id: "first-mark", name: "First Mark", desc: "Find your first difference" },
  { id: "sharp-five", name: "Sharp Five", desc: "Find 5 differences in one case" },
  { id: "case-closed", name: "Case Closed", desc: "Finish a case completely" },
  { id: "no-hints", name: "Unaided Eye", desc: "Finish a case without a hint" },
  { id: "clean-hands", name: "Clean Hands", desc: "Finish a case with no wrong clicks" },
  { id: "combo-6", name: "Six in a Row", desc: "Reach a combo of 6 finds" },
  { id: "swift", name: "Swift Cartographer", desc: "Finish with 90+ seconds to spare" },
  { id: "three-cases", name: "Atlas Apprentice", desc: "Close 3 cases" },
  { id: "six-cases", name: "Atlas Journeyman", desc: "Close 6 cases" },
  { id: "full-atlas", name: "The Full Atlas", desc: "Close all 9 cases" },
  { id: "star-hoard", name: "Star Hoard", desc: "Hold 12 stars at once" },
  { id: "night-owl", name: "Night Owl", desc: "Close a night case (2, 4 or 9)" },
];

export const UPGRADES = [
  { id: "wide-lens", name: "Wider Lens", cost: 2, desc: "Clicks count from farther away" },
  { id: "extra-hint", name: "Spare Hint", cost: 2, desc: "+1 hint in every case" },
  { id: "time-charm", name: "Time Charm", cost: 3, desc: "+45 seconds in every case" },
  { id: "combo-guard", name: "Combo Guard", cost: 3, desc: "First wrong click keeps your combo" },
  { id: "gilded", name: "Gilded Frame", cost: 4, desc: "+50% score on every find" },
  { id: "quadrant", name: "Quadrant Glass", cost: 4, desc: "Hints name the quadrant too" },
  { id: "slow-sand", name: "Slow Sand", cost: 5, desc: "The timer drains 25% slower" },
  { id: "twin-ink", name: "Twin Ink", cost: 6, desc: "Found markers also glow on the twin" },
];

export const MUTATION_KINDS = [
  "recolor", "vanish", "extra", "shift", "grow", "flip",
  "pattern", "lamp-toggle", "letter", "shape-swap", "shadow", "copies",
];

export const DIFFS_PER_CASE = 12;
export const baseTimeForCase = (caseNo) => 300 - caseNo * 12;
export const baseHintsForCase = (caseNo) => (caseNo <= 3 ? 3 : 2);
