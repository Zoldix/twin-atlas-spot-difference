// Procedural scene building: a seeded scatter of props for each case,
// then twelve chosen differences, each a different kind of mutation.

import { MUTATION_KINDS, DIFFS_PER_CASE } from "./data-cases.js";

export const PANEL_W = 560;
export const PANEL_H = 440;

export function seededRandom(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const PALETTE = ["#c75146", "#e9c46a", "#2a9d8f", "#457b9d", "#9b5de5",
  "#f15bb5", "#606c38", "#bc6c25", "#4cc9f0", "#ef476f", "#ffd166", "#118ab2"];
const LETTERS = "ABCDEFGHJKMNPRSTWXYZ";

function makeElement(rng, kind, x, y, size) {
  return {
    kind, x, y, size,
    color: PALETTE[Math.floor(rng() * PALETTE.length)],
    color2: PALETTE[Math.floor(rng() * PALETTE.length)],
    pattern: Math.floor(rng() * 3),
    lit: rng() > 0.45,
    letter: LETTERS[Math.floor(rng() * LETTERS.length)],
    flip: rng() > 0.5 ? 1 : -1,
    shadow: true,
    copies: 1,
    hidden: false,
    sway: rng() * Math.PI * 2,
  };
}

// Lay props on a jittered grid so scenes read as composed pictures,
// denser near the ground, airier in the sky.
export function buildSceneElements(caseDef) {
  const rng = seededRandom(caseDef.seed);
  const elements = [];
  const skyKinds = caseDef.kinds.filter((k) =>
    ["star", "bird", "balloon", "kite", "lantern"].includes(k));
  const groundKinds = caseDef.kinds;

  for (let i = 0; i < 16; i++) {
    const kind = skyKinds.length && i % 2 === 0
      ? skyKinds[Math.floor(rng() * skyKinds.length)]
      : (rng() > 0.5 ? "star" : "cloud");
    elements.push(makeElement(rng, kind,
      30 + rng() * (PANEL_W - 60), 26 + rng() * 120, 10 + rng() * 14));
  }
  const cols = 8, rows = 5;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (rng() < 0.14) continue;
      const kind = groundKinds[Math.floor(rng() * groundKinds.length)];
      const big = ["house", "tree", "tent", "telescope", "boat"].includes(kind);
      elements.push(makeElement(rng, kind,
        40 + c * ((PANEL_W - 80) / (cols - 1)) + (rng() - 0.5) * 26,
        168 + r * 58 + (rng() - 0.5) * 18,
        big ? 30 + rng() * 14 : 16 + rng() * 12));
    }
  }
  elements.sort((a, b) => a.y - b.y);
  return elements;
}

const SWAP_PAIRS = {
  lantern: "lamp", lamp: "lantern", crate: "sign", sign: "crate",
  flower: "mushroom", mushroom: "flower", cat: "bird", bird: "cat",
  shell: "star", star: "shell", book: "key", key: "book",
  pumpkin: "balloon", balloon: "pumpkin", fish: "snail", snail: "fish",
};

export function mutateElement(el, mutation, rng) {
  const twin = { ...el };
  switch (mutation) {
    case "recolor": {
      let next = PALETTE[Math.floor(rng() * PALETTE.length)];
      if (next === el.color) next = PALETTE[(PALETTE.indexOf(next) + 5) % PALETTE.length];
      twin.color = next;
      break;
    }
    case "vanish": twin.hidden = true; break;
    case "extra": twin.copies = 2; break;
    case "copies": twin.copies = 3; break;
    case "shift": twin.x += el.x > PANEL_W / 2 ? -34 : 34; twin.y -= 16; break;
    case "grow": twin.size = el.size * 1.5; break;
    case "flip": twin.flip = -el.flip; break;
    case "pattern": twin.pattern = (el.pattern + 1) % 4; break;
    case "lamp-toggle": twin.lit = !el.lit; break;
    case "letter": {
      let next = LETTERS[Math.floor(rng() * LETTERS.length)];
      if (next === el.letter) next = "Q";
      twin.letter = next;
      break;
    }
    case "shape-swap": twin.kind = SWAP_PAIRS[el.kind] || "star"; break;
    case "shadow": twin.shadow = false; break;
  }
  return twin;
}

// Choose twelve well-spread props and give each a distinct mutation kind.
// Returns the twin panel's elements plus the difference list to hunt.
export function buildTwinPanel(caseDef, elements) {
  const rng = seededRandom(caseDef.seed * 7 + 13);
  const candidates = elements.filter((el) => el.y > 60 && el.size >= 15);
  const shuffled = [...candidates].sort(() => rng() - 0.5);
  const chosen = [];
  for (const el of shuffled) {
    if (chosen.length >= DIFFS_PER_CASE) break;
    if (chosen.every((c) => Math.hypot(c.x - el.x, c.y - el.y) > 74)) chosen.push(el);
  }
  for (const el of shuffled) {
    if (chosen.length >= DIFFS_PER_CASE) break;
    if (!chosen.includes(el)) chosen.push(el);
  }
  const mutations = [...MUTATION_KINDS].sort(() => rng() - 0.5);
  const twinByElement = new Map();
  const differences = chosen.map((el, i) => {
    const mutation = mutations[i % mutations.length];
    const twin = mutateElement(el, mutation, rng);
    twinByElement.set(el, twin);
    return {
      id: i, mutation, x: el.x, y: el.y,
      twinX: twin.x, twinY: twin.y,
      radius: Math.max(26, el.size + 14),
      found: false,
    };
  });
  const twinElements = elements.map((el) => twinByElement.get(el) || el);
  return { twinElements, differences };
}
