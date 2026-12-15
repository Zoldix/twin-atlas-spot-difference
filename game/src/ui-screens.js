// DOM screens around the twin panels: HUD, briefing, case map with
// painted thumbnails, feats and lens cabinet, result card and toasts.

import { CASES, CHARACTERS, FEATS, UPGRADES, DIFFS_PER_CASE } from "./data-cases.js";
import { buildSceneElements, PANEL_W, PANEL_H } from "./scene-elements.js";
import { drawPanelScene } from "./draw-scene.js";
import { state, currentCase, remainingCount, buyUpgrade } from "./game-state.js";

const $ = (id) => document.getElementById(id);
let toastTimer = null;

export function formatTime(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

export function refreshHud() {
  const def = currentCase();
  $("hud-case").textContent = `${def.no} · ${def.title}`;
  $("hud-found").textContent = `${state.foundCount} / ${DIFFS_PER_CASE}`;
  $("hud-remaining").textContent = String(remainingCount());
  $("hud-time").textContent = formatTime(state.timeLeft);
  $("chip-time").classList.toggle("danger", state.timeLeft < 45 && !state.finished);
  $("hud-score").textContent = state.score.toLocaleString("en-US");
  $("hud-combo").textContent = `×${state.combo}`;
  $("hud-stars").textContent = `★ ${state.stars}`;
  $("hint-count").textContent = `(${state.hintsLeft})`;
  $("original-caption").textContent = `${def.place}, plate A`;
  $("twin-caption").textContent = `${def.place}, plate B`;
  const dots = $("progress-dots");
  if (dots.childElementCount !== DIFFS_PER_CASE) {
    dots.innerHTML = "";
    for (let i = 0; i < DIFFS_PER_CASE; i++) {
      const dot = document.createElement("span");
      dot.className = "dot";
      dots.appendChild(dot);
    }
  }
  [...dots.children].forEach((dot, i) =>
    dot.classList.toggle("found", i < state.foundCount));
}

export function showBriefing() {
  const def = currentCase();
  const speaker = CHARACTERS[(def.no - 1) % CHARACTERS.length];
  $("brief-avatar").textContent = speaker.name[0];
  $("brief-avatar").style.background = speaker.hue;
  $("brief-name").textContent = `${speaker.name} —`;
  $("brief-text").textContent = state.message || def.brief;
}

export function showToast(text) {
  const toast = $("toast");
  toast.textContent = text;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.hidden = true; }, 2400);
}

export function showScreen(name) {
  state.screen = name;
  $("play-screen").hidden = name !== "play";
  $("menu-screen").hidden = name !== "menu";
  $("feats-screen").hidden = name !== "feats";
  if (name !== "play") $("result-card").hidden = true;
}

function paintThumbnail(canvas, caseDef) {
  const ctx = canvas.getContext("2d");
  ctx.save();
  ctx.scale(canvas.width / PANEL_W, canvas.height / PANEL_H);
  drawPanelScene(ctx, caseDef, buildSceneElements(caseDef), 0);
  ctx.restore();
}

export function buildCaseMap(onPick) {
  const grid = $("case-grid");
  grid.innerHTML = "";
  CASES.forEach((def, index) => {
    const card = document.createElement("button");
    card.className = "case-card" + (index === state.caseIndex ? " current" : "");
    const stars = state.caseStars[def.id] || 0;
    card.innerHTML = `
      <canvas width="340" height="86"></canvas>
      <h4>Case ${def.no} · ${def.title}</h4>
      <p>${def.place}</p>
      <div class="case-meta">
        <span>12 differences</span>
        <span class="case-stars">${"★".repeat(stars)}${"☆".repeat(3 - stars)}</span>
      </div>`;
    paintThumbnail(card.querySelector("canvas"), def);
    card.addEventListener("click", () => onPick(index));
    grid.appendChild(card);
  });
  const cast = $("cast-row");
  cast.innerHTML = "";
  for (const person of CHARACTERS) {
    const card = document.createElement("div");
    card.className = "cast-card";
    card.innerHTML = `
      <div class="cast-avatar" style="background:${person.hue}">${person.name[0]}</div>
      <div><h5>${person.name}</h5><em>${person.role}</em><p>“${person.line}”</p></div>`;
    cast.appendChild(card);
  }
}

export function buildFeatsScreen(onBuy) {
  const unlocked = Object.keys(state.featsUnlocked).length;
  $("feats-summary").textContent =
    `— ${unlocked} of ${FEATS.length} feats earned · ★ ${state.stars} to spend`;
  const featList = $("feat-list");
  featList.innerHTML = "";
  for (const feat of FEATS) {
    const got = Boolean(state.featsUnlocked[feat.id]);
    const li = document.createElement("li");
    li.className = got ? "" : "locked";
    li.innerHTML = `<span class="feat-medal">${got ? "🏅" : "🔒"}</span>
      <div><strong>${feat.name}</strong><small>${feat.desc}</small></div>`;
    featList.appendChild(li);
  }
  const upgradeList = $("upgrade-list");
  upgradeList.innerHTML = "";
  for (const upgrade of UPGRADES) {
    const owned = Boolean(state.upgradesOwned[upgrade.id]);
    const li = document.createElement("li");
    li.innerHTML = `<span class="feat-medal">🔎</span>
      <div><strong>${upgrade.name}</strong><small>${upgrade.desc}</small></div>`;
    const button = document.createElement("button");
    button.className = "upgrade-buy" + (owned ? " owned" : "");
    button.textContent = owned ? "Owned ✓" : `★ ${upgrade.cost}`;
    button.disabled = owned || state.stars < upgrade.cost;
    button.addEventListener("click", () => {
      if (buyUpgrade(upgrade.id)) onBuy(upgrade);
    });
    li.appendChild(button);
    upgradeList.appendChild(li);
  }
}

export function showResult(title, stars, detail) {
  $("result-title").textContent = title;
  $("result-stars").textContent = "★".repeat(stars) + "☆".repeat(3 - stars);
  $("result-detail").textContent = detail;
  $("result-card").hidden = false;
}

export function hideResult() { $("result-card").hidden = true; }
