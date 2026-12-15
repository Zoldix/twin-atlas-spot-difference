// Run state: the open case, score, combo, timer, hints, stars,
// unlocked feats and bought lens upgrades. Saved locally when allowed.

import {
  CASES, FEATS, UPGRADES, DIFFS_PER_CASE,
  baseTimeForCase, baseHintsForCase,
} from "./data-cases.js";
import { buildSceneElements, buildTwinPanel } from "./scene-elements.js";

const SAVE_KEY = "twin-atlas-save-v1";

export const state = {
  screen: "play",
  caseIndex: 0,
  elements: [],
  twinElements: [],
  differences: [],
  foundCount: 0,
  score: 0,
  combo: 0,
  bestCombo: 0,
  mistakes: 0,
  hintsLeft: 3,
  hintsUsed: 0,
  timeLeft: 0,
  paused: false,
  finished: false,
  guardUsed: false,
  hintTarget: null,
  hintUntil: 0,
  wrongMarks: [],
  cursor: { panel: 0, x: 280, y: 220, visible: false },
  message: "",
  stars: 0,
  caseStars: {},
  closedCases: {},
  featsUnlocked: {},
  upgradesOwned: {},
  lastFeat: null,
};

export function currentCase() { return CASES[state.caseIndex]; }
export function remainingCount() { return DIFFS_PER_CASE - state.foundCount; }
export function hasUpgrade(id) { return Boolean(state.upgradesOwned[id]); }

export function startCase(caseIndex) {
  state.caseIndex = caseIndex;
  const def = currentCase();
  state.elements = buildSceneElements(def);
  const twin = buildTwinPanel(def, state.elements);
  state.twinElements = twin.twinElements;
  state.differences = twin.differences;
  state.foundCount = 0;
  state.combo = 0;
  state.bestCombo = 0;
  state.mistakes = 0;
  state.hintsUsed = 0;
  state.hintsLeft = baseHintsForCase(def.no) + (hasUpgrade("extra-hint") ? 1 : 0);
  state.timeLeft = baseTimeForCase(def.no) + (hasUpgrade("time-charm") ? 45 : 0);
  state.paused = false;
  state.finished = false;
  state.guardUsed = false;
  state.hintTarget = null;
  state.wrongMarks = [];
  state.screen = "play";
  state.message = def.brief;
}

export function clickTolerance() { return hasUpgrade("wide-lens") ? 1.45 : 1; }

// Returns the difference hit at panel coordinates, or null.
export function differenceAt(panel, x, y) {
  let best = null, bestDist = Infinity;
  for (const diff of state.differences) {
    if (diff.found) continue;
    const dx = panel === 0 ? diff.x : diff.twinX;
    const dy = panel === 0 ? diff.y : diff.twinY;
    const dist = Math.hypot(dx - x, dy - y);
    if (dist < diff.radius * clickTolerance() && dist < bestDist) {
      best = diff; bestDist = dist;
    }
  }
  return best;
}

export function registerFind(diff) {
  diff.found = true;
  state.foundCount += 1;
  state.combo += 1;
  state.bestCombo = Math.max(state.bestCombo, state.combo);
  const points = Math.round((100 + state.combo * 25) * (hasUpgrade("gilded") ? 1.5 : 1));
  state.score += points;
  if (state.hintTarget === diff) state.hintTarget = null;
  unlockFeat("first-mark");
  if (state.foundCount >= 5) unlockFeat("sharp-five");
  if (state.combo >= 6) unlockFeat("combo-6");
  return points;
}

export function registerMiss(panel, x, y) {
  state.mistakes += 1;
  state.timeLeft = Math.max(0, state.timeLeft - 8);
  state.wrongMarks.push({ panel, x, y, at: performance.now() });
  if (hasUpgrade("combo-guard") && !state.guardUsed) {
    state.guardUsed = true;
    return "guarded";
  }
  state.combo = 0;
  return "combo-lost";
}

export function useHint() {
  if (state.hintsLeft <= 0 || state.finished) return null;
  const open = state.differences.filter((d) => !d.found);
  if (!open.length) return null;
  state.hintsLeft -= 1;
  state.hintsUsed += 1;
  state.hintTarget = open[Math.floor(Math.random() * open.length)];
  state.hintUntil = performance.now() + 2600;
  return state.hintTarget;
}

export function hintQuadrant(diff) {
  const ns = diff.y < 220 ? "north" : "south";
  const ew = diff.x < 280 ? "west" : "east";
  return `${ns}-${ew}`;
}

// Stars: 1 for closing, +1 clean (no hints or no mistakes), +1 swift.
export function finishCase() {
  state.finished = true;
  const def = currentCase();
  let earned = 1;
  if (state.hintsUsed === 0 || state.mistakes === 0) earned += 1;
  if (state.timeLeft >= 90) earned += 1;
  const previous = state.caseStars[def.id] || 0;
  if (earned > previous) {
    state.stars += earned - previous;
    state.caseStars[def.id] = earned;
  }
  state.closedCases[def.id] = true;
  state.score += Math.round(state.timeLeft) * 2;
  unlockFeat("case-closed");
  if (state.hintsUsed === 0) unlockFeat("no-hints");
  if (state.mistakes === 0) unlockFeat("clean-hands");
  if (state.timeLeft >= 90) unlockFeat("swift");
  const closed = Object.keys(state.closedCases).length;
  if (closed >= 3) unlockFeat("three-cases");
  if (closed >= 6) unlockFeat("six-cases");
  if (closed >= CASES.length) unlockFeat("full-atlas");
  if ([2, 4, 9].includes(def.no)) unlockFeat("night-owl");
  if (state.stars >= 12) unlockFeat("star-hoard");
  saveProgress();
  return earned;
}

export function unlockFeat(id) {
  if (state.featsUnlocked[id]) return false;
  state.featsUnlocked[id] = true;
  state.lastFeat = FEATS.find((f) => f.id === id) || null;
  saveProgress();
  return true;
}

export function buyUpgrade(id) {
  const upgrade = UPGRADES.find((u) => u.id === id);
  if (!upgrade || state.upgradesOwned[id] || state.stars < upgrade.cost) return false;
  state.stars -= upgrade.cost;
  state.upgradesOwned[id] = true;
  saveProgress();
  return true;
}

export function tickTimer(dtSeconds) {
  if (state.screen !== "play" || state.paused || state.finished) return false;
  const drain = hasUpgrade("slow-sand") ? 0.75 : 1;
  state.timeLeft = Math.max(0, state.timeLeft - dtSeconds * drain);
  return state.timeLeft <= 0;
}

export function saveProgress() {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify({
      stars: state.stars, caseStars: state.caseStars,
      closedCases: state.closedCases, featsUnlocked: state.featsUnlocked,
      upgradesOwned: state.upgradesOwned, score: state.score,
    }));
  } catch { /* private mode: progress simply lives in memory */ }
}

export function loadProgress() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return;
    const data = JSON.parse(raw);
    state.stars = data.stars || 0;
    state.caseStars = data.caseStars || {};
    state.closedCases = data.closedCases || {};
    state.featsUnlocked = data.featsUnlocked || {};
    state.upgradesOwned = data.upgradesOwned || {};
    state.score = data.score || 0;
  } catch { /* a corrupt save never blocks the atlas */ }
}
