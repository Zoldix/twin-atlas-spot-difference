// The Twin Atlas — entry point. Wires the twin panels, the hunt loop,
// hints, timer pressure, case results and every screen together.

import { CASES, DIFFS_PER_CASE } from "./data-cases.js";
import {
  state, currentCase, remainingCount, startCase, differenceAt,
  registerFind, registerMiss, useHint, hintQuadrant, finishCase,
  tickTimer, loadProgress, hasUpgrade,
} from "./game-state.js";
import {
  drawPanelScene, drawFoundMarker, drawHintRing, drawWrongMark,
} from "./draw-scene.js";
import { attachPanelClicks, attachKeyboard, drawLensCursor } from "./input.js";
import {
  refreshHud, showBriefing, showToast, showScreen, buildCaseMap,
  buildFeatsScreen, showResult, hideResult, formatTime,
} from "./ui-screens.js";
import { sound } from "./audio.js";

const canvases = [document.getElementById("panel-left"), document.getElementById("panel-right")];
const contexts = canvases.map((c) => c.getContext("2d"));
const $ = (id) => document.getElementById(id);

function announceFeatIfAny() {
  if (state.lastFeat) {
    showToast(`🏅 Feat earned: ${state.lastFeat.name}!`);
    state.lastFeat = null;
  }
}

function openCase(index) {
  sound.unlock();
  startCase(index);
  hideResult();
  showScreen("play");
  showBriefing();
  refreshHud();
}

function caseComplete() {
  const earned = finishCase();
  sound.caseDone();
  const def = currentCase();
  showResult(
    `Case ${def.no} closed — ${def.title}!`,
    earned,
    `All ${DIFFS_PER_CASE} differences found with ${formatTime(state.timeLeft)} to spare. ` +
    `Best combo ×${state.bestCombo}, ${state.mistakes} wrong clicks, ` +
    `${state.hintsUsed} hints used. Score ${state.score.toLocaleString("en-US")} · ★ ${state.stars} banked.`,
  );
  refreshHud();
  announceFeatIfAny();
}

function timeExpired() {
  state.finished = true;
  sound.timeUp();
  showResult(
    "The light has gone…",
    0,
    `You found ${state.foundCount} of ${DIFFS_PER_CASE} differences in ${currentCase().title}. ` +
    `${remainingCount()} still hide in the twin. Replay the case or pick another plate.`,
  );
  refreshHud();
}

function onMark(panel, x, y) {
  if (state.screen !== "play" || state.paused || state.finished) return;
  sound.unlock();
  const diff = differenceAt(panel, x, y);
  if (diff) {
    const points = registerFind(diff);
    sound.found(state.combo);
    state.message = remainingCount() > 0
      ? `Marked! +${points} points — ${remainingCount()} difference${remainingCount() === 1 ? "" : "s"} still hiding.`
      : "That was the last one!";
    showBriefing();
    refreshHud();
    if (remainingCount() === 0) caseComplete();
    else announceFeatIfAny();
  } else {
    const outcome = registerMiss(panel, x, y);
    sound.wrong();
    state.message = outcome === "guarded"
      ? "Wrong plate — but the Combo Guard held. −8 seconds."
      : "Nothing differs there. −8 seconds, combo lost.";
    showBriefing();
    refreshHud();
  }
}

function onHint() {
  if (state.screen !== "play" || state.paused || state.finished) return;
  const target = useHint();
  if (!target) {
    showToast(state.hintsLeft <= 0 ? "No hints left in this case" : "Nothing left to hint");
    return;
  }
  sound.hint();
  state.message = hasUpgrade("quadrant")
    ? `The lens glimmers over the ${hintQuadrant(target)} of the plate…`
    : "The lens glimmers — one difference hides inside the ring.";
  showBriefing();
  refreshHud();
}

function onPause() {
  if (state.screen !== "play" || state.finished) return;
  state.paused = !state.paused;
  $("btn-pause").innerHTML = state.paused ? "▶ Resume <kbd>P</kbd>" : "⏸ Pause <kbd>P</kbd>";
  if (state.paused) showToast("Paused — the twin waits");
}

function onMenu() {
  buildCaseMap(openCase);
  showScreen("menu");
  sound.click();
}

function onFeats() {
  buildFeatsScreen((upgrade) => {
    showToast(`🔎 ${upgrade.name} fitted to your lens`);
    buildFeatsScreen(() => {});
    refreshHud();
  });
  showScreen("feats");
  sound.click();
}

function renderPanel(panel, timeMs) {
  const ctx = contexts[panel];
  const elements = panel === 0 ? state.elements : state.twinElements;
  drawPanelScene(ctx, currentCase(), elements, timeMs);
  for (const diff of state.differences) {
    if (!diff.found) continue;
    const x = panel === 0 ? diff.x : diff.twinX;
    const y = panel === 0 ? diff.y : diff.twinY;
    drawFoundMarker(ctx, x, y, diff.radius, timeMs / 300);
  }
  if (state.hintTarget && performance.now() < state.hintUntil) {
    const d = state.hintTarget;
    drawHintRing(ctx, panel === 0 ? d.x : d.twinX, panel === 0 ? d.y : d.twinY,
      d.radius, timeMs);
  }
  for (const mark of state.wrongMarks) {
    if (mark.panel === panel) drawWrongMark(ctx, mark.x, mark.y, performance.now() - mark.at);
  }
  if (state.cursor.visible && state.cursor.panel === panel && state.screen === "play") {
    drawLensCursor(ctx, state.cursor.x, state.cursor.y, timeMs);
  }
  if (state.paused && state.screen === "play") {
    ctx.fillStyle = "rgba(16,20,40,0.72)";
    ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    ctx.fillStyle = "#ffd166";
    ctx.font = "bold 44px Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText("⏸ PAUSED", ctx.canvas.width / 2, ctx.canvas.height / 2);
  }
}

let lastFrame = performance.now();
let hudSecond = -1;
function frame(now) {
  const dt = Math.min(0.1, (now - lastFrame) / 1000);
  lastFrame = now;
  if (tickTimer(dt)) timeExpired();
  state.wrongMarks = state.wrongMarks.filter((m) => now - m.at < 700);
  if (state.screen === "play") {
    renderPanel(0, now);
    renderPanel(1, now);
  }
  const second = Math.ceil(state.timeLeft);
  if (second !== hudSecond) { hudSecond = second; refreshHud(); }
  requestAnimationFrame(frame);
}

function wireControls() {
  $("btn-hint").addEventListener("click", onHint);
  $("btn-pause").addEventListener("click", onPause);
  $("btn-menu").addEventListener("click", onMenu);
  $("btn-feats").addEventListener("click", onFeats);
  $("btn-restart").addEventListener("click", () => openCase(state.caseIndex));
  $("btn-sound").addEventListener("click", (event) => {
    event.currentTarget.textContent = sound.toggleMute() ? "🔇 Muted" : "🔊 Sound";
  });
  $("btn-next-case").addEventListener("click", () =>
    openCase((state.caseIndex + 1) % CASES.length));
  $("btn-replay").addEventListener("click", () => openCase(state.caseIndex));
  $("btn-result-menu").addEventListener("click", onMenu);
  attachPanelClicks(canvases, onMark);
  attachKeyboard({
    onMark, onHint, onPause, onMenu, onFeats,
    onEscape: () => { if (state.screen !== "play") showScreen("play"); },
  });
}

loadProgress();
wireControls();
openCase(0);
requestAnimationFrame(frame);

// A small handle for play-testing tools to read the hunt state.
window.TwinAtlas = { state, openCase, onMark, onHint };
