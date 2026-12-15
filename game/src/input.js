// Mouse and keyboard play: click either plate to mark a difference,
// or drive the brass lens cursor with arrows, Tab and Enter.

import { PANEL_W, PANEL_H } from "./scene-elements.js";
import { state } from "./game-state.js";

export function panelCoordinates(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * PANEL_W,
    y: ((event.clientY - rect.top) / rect.height) * PANEL_H,
  };
}

export function attachPanelClicks(canvases, onMark) {
  canvases.forEach((canvas, panel) => {
    canvas.addEventListener("pointerdown", (event) => {
      const { x, y } = panelCoordinates(canvas, event);
      state.cursor = { panel, x, y, visible: false };
      onMark(panel, x, y);
    });
  });
}

const STEP = 16;

export function attachKeyboard(handlers) {
  window.addEventListener("keydown", (event) => {
    const key = event.key.toLowerCase();
    const cursor = state.cursor;
    if (["arrowup", "arrowdown", "arrowleft", "arrowright", "tab", " "].includes(key)) {
      event.preventDefault();
    }
    switch (key) {
      case "arrowleft": cursor.x = Math.max(8, cursor.x - STEP); cursor.visible = true; break;
      case "arrowright": cursor.x = Math.min(PANEL_W - 8, cursor.x + STEP); cursor.visible = true; break;
      case "arrowup": cursor.y = Math.max(8, cursor.y - STEP); cursor.visible = true; break;
      case "arrowdown": cursor.y = Math.min(PANEL_H - 8, cursor.y + STEP); cursor.visible = true; break;
      case "tab": cursor.panel = 1 - cursor.panel; cursor.visible = true; break;
      case "enter": case " ":
        if (state.screen === "play") handlers.onMark(cursor.panel, cursor.x, cursor.y);
        break;
      case "h": handlers.onHint(); break;
      case "p": handlers.onPause(); break;
      case "m": handlers.onMenu(); break;
      case "f": handlers.onFeats(); break;
      case "escape": handlers.onEscape(); break;
      default: break;
    }
  });
}

export function drawLensCursor(ctx, x, y, timeMs) {
  ctx.strokeStyle = "#ffd166";
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(x, y, 21 + Math.sin(timeMs / 220) * 2, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = "rgba(20,24,48,0.8)";
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(x - 30, y); ctx.lineTo(x - 12, y);
  ctx.moveTo(x + 12, y); ctx.lineTo(x + 30, y);
  ctx.moveTo(x, y - 30); ctx.lineTo(x, y - 12);
  ctx.moveTo(x, y + 12); ctx.lineTo(x, y + 30);
  ctx.stroke();
  ctx.fillStyle = "#ffd166";
  ctx.beginPath(); ctx.arc(x, y, 3, 0, Math.PI * 2); ctx.fill();
}
