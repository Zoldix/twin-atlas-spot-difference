// Canvas painting for the twin panels: sky, hills, and every prop kind.
// Flat shapes, ink outlines, one shared style across all nine cases.

import { PANEL_W, PANEL_H } from "./scene-elements.js";

const INK = "rgba(24,20,32,0.55)";

function shape(ctx, fill) {
  ctx.fillStyle = fill;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.6;
  ctx.fill();
  ctx.stroke();
}

function circle(ctx, x, y, r, fill) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); shape(ctx, fill);
}

function box(ctx, x, y, w, h, fill) {
  ctx.beginPath(); ctx.rect(x, y, w, h); shape(ctx, fill);
}

function tri(ctx, x, y, w, h, fill) {
  ctx.beginPath();
  ctx.moveTo(x - w / 2, y); ctx.lineTo(x, y - h); ctx.lineTo(x + w / 2, y);
  ctx.closePath(); shape(ctx, fill);
}

function stripes(ctx, el, x, y, w, h) {
  ctx.save();
  ctx.beginPath(); ctx.rect(x - w / 2, y - h, w, h); ctx.clip();
  ctx.fillStyle = el.color2;
  for (let i = 0; i <= el.pattern; i++) {
    ctx.fillRect(x - w / 2 + (i * w) / (el.pattern + 1), y - h, w / (el.pattern + 2), h);
  }
  ctx.restore();
}

const DRAWERS = {
  star(ctx, el) {
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 ? el.size * 0.45 : el.size;
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const px = el.x + Math.cos(a) * r, py = el.y + Math.sin(a) * r;
      i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
    }
    ctx.closePath(); shape(ctx, el.lit ? "#ffd166" : el.color);
  },
  cloud(ctx, el) {
    ctx.fillStyle = "rgba(255,255,255,0.85)";
    for (const [dx, dy, r] of [[-14, 2, 12], [0, -5, 16], [15, 2, 12]]) {
      ctx.beginPath(); ctx.arc(el.x + dx, el.y + dy, r * el.size / 16, 0, Math.PI * 2); ctx.fill();
    }
  },
  bird(ctx, el) {
    ctx.strokeStyle = "#263238"; ctx.lineWidth = 2.4; ctx.lineCap = "round";
    for (const s of [-1, 1]) {
      ctx.beginPath();
      ctx.arc(el.x + s * el.size * 0.55 * el.flip, el.y, el.size * 0.55,
        Math.PI * 1.15, Math.PI * 1.85);
      ctx.stroke();
    }
    circle(ctx, el.x, el.y + 2, 3.4, el.color);
  },
  balloon(ctx, el) {
    circle(ctx, el.x, el.y - el.size * 0.6, el.size * 0.72, el.color);
    stripes(ctx, el, el.x, el.y + el.size * 0.1, el.size * 1.3, el.size * 1.4);
    ctx.strokeStyle = INK; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(el.x, el.y + el.size * 0.1);
    ctx.quadraticCurveTo(el.x + 6 * el.flip, el.y + el.size, el.x, el.y + el.size * 1.5);
    ctx.stroke();
  },
  kite(ctx, el) {
    ctx.beginPath();
    ctx.moveTo(el.x, el.y - el.size); ctx.lineTo(el.x + el.size * 0.7, el.y);
    ctx.lineTo(el.x, el.y + el.size); ctx.lineTo(el.x - el.size * 0.7, el.y);
    ctx.closePath(); shape(ctx, el.color);
    ctx.beginPath(); ctx.moveTo(el.x, el.y - el.size); ctx.lineTo(el.x, el.y + el.size);
    ctx.strokeStyle = INK; ctx.stroke();
  },
  lantern(ctx, el) {
    if (el.lit) {
      const glow = ctx.createRadialGradient(el.x, el.y, 2, el.x, el.y, el.size * 2.1);
      glow.addColorStop(0, "rgba(255,209,102,0.55)");
      glow.addColorStop(1, "rgba(255,209,102,0)");
      ctx.fillStyle = glow;
      ctx.beginPath(); ctx.arc(el.x, el.y, el.size * 2.1, 0, Math.PI * 2); ctx.fill();
    }
    box(ctx, el.x - el.size * 0.55, el.y - el.size * 0.8, el.size * 1.1, el.size * 1.6,
      el.lit ? "#ffb703" : el.color);
    box(ctx, el.x - el.size * 0.7, el.y - el.size, el.size * 1.4, 5, "#3a2e39");
    box(ctx, el.x - el.size * 0.7, el.y + el.size * 0.8, el.size * 1.4, 5, "#3a2e39");
  },
  lamp(ctx, el) {
    box(ctx, el.x - 2.5, el.y, 5, el.size * 1.7, "#37474f");
    circle(ctx, el.x, el.y - el.size * 0.25, el.size * 0.52,
      el.lit ? "#ffe9a8" : "#90a4ae");
    tri(ctx, el.x, el.y - el.size * 0.55, el.size * 1.5, el.size * 0.6, el.color);
  },
  house(ctx, el) {
    box(ctx, el.x - el.size * 0.85, el.y - el.size * 0.5, el.size * 1.7, el.size * 1.5, "#f4ead5");
    tri(ctx, el.x, el.y - el.size * 0.5, el.size * 2.1, el.size * 0.95, el.color);
    box(ctx, el.x - 6, el.y + el.size * 0.35, 12, el.size * 0.65, "#6d4c41");
    for (const dx of [-el.size * 0.48, el.size * 0.48]) {
      box(ctx, el.x + dx - 6, el.y - el.size * 0.28, 12, 12,
        el.lit ? "#ffd166" : "#546e7a");
    }
    if (el.pattern > 0) box(ctx, el.x + el.size * 0.42, el.y - el.size * 1.25, 9, el.size * 0.6, "#8d6e63");
  },
  tree(ctx, el) {
    box(ctx, el.x - 4, el.y + el.size * 0.2, 8, el.size * 0.9, "#5d4037");
    circle(ctx, el.x, el.y - el.size * 0.35, el.size * 0.78, el.color);
    circle(ctx, el.x - el.size * 0.55, el.y, el.size * 0.5, el.color2);
    circle(ctx, el.x + el.size * 0.55, el.y, el.size * 0.5, el.color);
    for (let i = 0; i <= el.pattern; i++) {
      circle(ctx, el.x - el.size * 0.4 + i * el.size * 0.4, el.y - el.size * 0.3, 4, "#ef476f");
    }
  },
  boat(ctx, el) {
    ctx.beginPath();
    ctx.moveTo(el.x - el.size, el.y); ctx.lineTo(el.x + el.size, el.y);
    ctx.lineTo(el.x + el.size * 0.6, el.y + el.size * 0.55);
    ctx.lineTo(el.x - el.size * 0.6, el.y + el.size * 0.55);
    ctx.closePath(); shape(ctx, el.color);
    box(ctx, el.x - 2, el.y - el.size * 1.5, 4, el.size * 1.5, "#5d4037");
    ctx.beginPath();
    ctx.moveTo(el.x + 3, el.y - el.size * 1.5);
    ctx.lineTo(el.x + 3, el.y - 4);
    ctx.lineTo(el.x + el.size * 0.85 * el.flip, el.y - 4);
    ctx.closePath(); shape(ctx, "#fff8e7");
  },
  crate(ctx, el) {
    box(ctx, el.x - el.size * 0.7, el.y - el.size * 0.7, el.size * 1.4, el.size * 1.4, el.color);
    ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(el.x - el.size * 0.7, el.y - el.size * 0.7);
    ctx.lineTo(el.x + el.size * 0.7, el.y + el.size * 0.7);
    ctx.moveTo(el.x + el.size * 0.7, el.y - el.size * 0.7);
    ctx.lineTo(el.x - el.size * 0.7, el.y + el.size * 0.7);
    ctx.stroke();
  },
  sign(ctx, el) {
    box(ctx, el.x - 2.5, el.y, 5, el.size * 1.3, "#5d4037");
    box(ctx, el.x - el.size * 0.8, el.y - el.size * 1.15, el.size * 1.6, el.size * 1.15, el.color);
    ctx.fillStyle = "#fff8e7";
    ctx.font = `bold ${Math.round(el.size)}px Georgia, serif`;
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText(el.letter, el.x, el.y - el.size * 0.55);
  },
  flower(ctx, el) {
    ctx.strokeStyle = "#2f6b3a"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(el.x, el.y + el.size);
    ctx.quadraticCurveTo(el.x + 4 * el.flip, el.y, el.x, el.y - el.size * 0.4); ctx.stroke();
    for (let i = 0; i < 5 + el.pattern; i++) {
      const a = (i / (5 + el.pattern)) * Math.PI * 2;
      circle(ctx, el.x + Math.cos(a) * el.size * 0.42,
        el.y - el.size * 0.55 + Math.sin(a) * el.size * 0.42, el.size * 0.34, el.color);
    }
    circle(ctx, el.x, el.y - el.size * 0.55, el.size * 0.3, "#ffd166");
  },
  mushroom(ctx, el) {
    box(ctx, el.x - el.size * 0.28, el.y, el.size * 0.56, el.size * 0.8, "#f4ead5");
    ctx.beginPath(); ctx.arc(el.x, el.y, el.size * 0.85, Math.PI, 0);
    ctx.closePath(); shape(ctx, el.color);
    for (let i = 0; i <= el.pattern + 1; i++) {
      circle(ctx, el.x - el.size * 0.45 + i * el.size * 0.45, el.y - el.size * 0.38, 3.6, "#fff8e7");
    }
  },
  umbrella(ctx, el) {
    ctx.beginPath(); ctx.arc(el.x, el.y, el.size, Math.PI, 0);
    ctx.closePath(); shape(ctx, el.color);
    stripes(ctx, el, el.x, el.y, el.size * 2, el.size);
    ctx.strokeStyle = "#37474f"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(el.x, el.y - el.size);
    ctx.lineTo(el.x, el.y + el.size * 1.1);
    ctx.arc(el.x - 6 * el.flip, el.y + el.size * 1.1, 6, 0, Math.PI, el.flip < 0);
    ctx.stroke();
  },
  cat(ctx, el) {
    circle(ctx, el.x, el.y, el.size * 0.62, el.color);
    for (const s of [-1, 1]) {
      tri(ctx, el.x + s * el.size * 0.42, el.y - el.size * 0.42, el.size * 0.5, el.size * 0.55, el.color);
    }
    for (const s of [-1, 1]) circle(ctx, el.x + s * el.size * 0.24, el.y - 2, 3,
      el.lit ? "#ffd166" : "#263238");
    ctx.strokeStyle = el.color; ctx.lineWidth = 5; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(el.x + el.size * 0.55 * el.flip, el.y + el.size * 0.3);
    ctx.quadraticCurveTo(el.x + el.size * 1.2 * el.flip, el.y,
      el.x + el.size * 1.05 * el.flip, el.y - el.size * 0.7);
    ctx.stroke();
  },
  book(ctx, el) {
    box(ctx, el.x - el.size * 0.55, el.y - el.size * 0.85, el.size * 1.1, el.size * 1.7, el.color);
    box(ctx, el.x - el.size * 0.55, el.y - el.size * 0.85, 6, el.size * 1.7, el.color2);
    ctx.fillStyle = "#fff8e7";
    ctx.font = `bold ${Math.round(el.size * 0.8)}px Georgia, serif`;
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText(el.letter, el.x + 3, el.y);
    for (let i = 0; i < el.pattern; i++) {
      box(ctx, el.x - el.size * 0.3, el.y + el.size * 0.35 + i * 7, el.size * 0.7, 3, "#ffd166");
    }
  },
  gear(ctx, el) {
    ctx.fillStyle = el.color; ctx.strokeStyle = INK;
    for (let i = 0; i < 8; i++) {
      ctx.save(); ctx.translate(el.x, el.y); ctx.rotate((i / 8) * Math.PI * 2);
      ctx.fillRect(-4, -el.size, 8, el.size * 0.45); ctx.restore();
    }
    circle(ctx, el.x, el.y, el.size * 0.72, el.color);
    circle(ctx, el.x, el.y, el.size * 0.3, "#2e201c");
  },
  clock(ctx, el) {
    circle(ctx, el.x, el.y, el.size * 0.8, "#fff8e7");
    circle(ctx, el.x, el.y, el.size * 0.8, "rgba(0,0,0,0)");
    ctx.strokeStyle = "#263238"; ctx.lineWidth = 3; ctx.lineCap = "round";
    const hourA = (el.pattern + 2) * 0.9, minA = el.flip * 2.2;
    ctx.beginPath(); ctx.moveTo(el.x, el.y);
    ctx.lineTo(el.x + Math.cos(hourA) * el.size * 0.45, el.y + Math.sin(hourA) * el.size * 0.45);
    ctx.moveTo(el.x, el.y);
    ctx.lineTo(el.x + Math.cos(minA) * el.size * 0.65, el.y + Math.sin(minA) * el.size * 0.65);
    ctx.stroke();
    box(ctx, el.x - el.size * 0.9, el.y - el.size * 1.05, el.size * 1.8, 6, el.color);
  },
  candle(ctx, el) {
    box(ctx, el.x - el.size * 0.32, el.y - el.size * 0.4, el.size * 0.64, el.size * 1.3, "#f4ead5");
    if (el.lit) {
      ctx.beginPath();
      ctx.ellipse(el.x, el.y - el.size * 0.75, 6, 12, 0, 0, Math.PI * 2);
      shape(ctx, "#ffb703");
    }
    box(ctx, el.x - el.size * 0.6, el.y + el.size * 0.9, el.size * 1.2, 5, el.color);
  },
  key(ctx, el) {
    ctx.strokeStyle = el.color; ctx.lineWidth = 6; ctx.lineCap = "round";
    ctx.beginPath(); ctx.arc(el.x - el.size * 0.4 * el.flip, el.y, el.size * 0.42, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(el.x, el.y); ctx.lineTo(el.x + el.size * 0.9 * el.flip, el.y);
    ctx.moveTo(el.x + el.size * 0.65 * el.flip, el.y);
    ctx.lineTo(el.x + el.size * 0.65 * el.flip, el.y + el.size * 0.45);
    ctx.moveTo(el.x + el.size * 0.9 * el.flip, el.y);
    ctx.lineTo(el.x + el.size * 0.9 * el.flip, el.y + el.size * 0.6);
    ctx.stroke();
  },
  cactus(ctx, el) {
    ctx.fillStyle = "#2f7d4f"; ctx.strokeStyle = INK;
    ctx.beginPath();
    ctx.roundRect(el.x - el.size * 0.3, el.y - el.size * 1.2, el.size * 0.6, el.size * 2.1, 12);
    shape(ctx, "#2f7d4f");
    for (const s of [-1, 1]) {
      ctx.beginPath();
      ctx.roundRect(el.x + s * el.size * 0.55 - 6, el.y - el.size * 0.55, 12, el.size * 0.8, 6);
      shape(ctx, "#35945e");
    }
    if (el.lit) circle(ctx, el.x, el.y - el.size * 1.3, 6, el.color);
  },
  tent(ctx, el) {
    tri(ctx, el.x, el.y + el.size * 0.8, el.size * 2.2, el.size * 1.8, el.color);
    tri(ctx, el.x, el.y + el.size * 0.8, el.size * 0.9, el.size * 1.05, "#3a2e39");
    stripes(ctx, el, el.x, el.y + el.size * 0.8, el.size * 1.6, el.size * 1.2);
  },
  telescope(ctx, el) {
    ctx.save(); ctx.translate(el.x, el.y); ctx.rotate(-0.5 * el.flip);
    box(ctx, -el.size, -8, el.size * 2, 16, el.color);
    box(ctx, el.size * 0.7, -11, 14, 22, "#ffd166");
    ctx.restore();
    ctx.strokeStyle = "#37474f"; ctx.lineWidth = 4;
    for (const s of [-1, 0, 1]) {
      ctx.beginPath(); ctx.moveTo(el.x, el.y + 6);
      ctx.lineTo(el.x + s * el.size * 0.7, el.y + el.size * 1.3); ctx.stroke();
    }
  },
  snowman(ctx, el) {
    circle(ctx, el.x, el.y + el.size * 0.55, el.size * 0.62, "#ffffff");
    circle(ctx, el.x, el.y - el.size * 0.35, el.size * 0.45, "#ffffff");
    tri(ctx, el.x + el.size * 0.55 * el.flip, el.y - el.size * 0.3, 16, 7, "#f4841f");
    box(ctx, el.x - el.size * 0.5, el.y - el.size * 0.95, el.size, 6, el.color);
    box(ctx, el.x - el.size * 0.32, el.y - el.size * 1.4, el.size * 0.64, el.size * 0.5, el.color);
    for (let i = 0; i <= el.pattern; i++) circle(ctx, el.x, el.y + el.size * 0.3 + i * 11, 3, "#263238");
  },
  fish(ctx, el) {
    ctx.beginPath();
    ctx.ellipse(el.x, el.y, el.size * 0.95, el.size * 0.52, 0, 0, Math.PI * 2);
    shape(ctx, el.color);
    tri(ctx, el.x - el.size * 1.05 * el.flip, el.y + el.size * 0.5, el.size * 0.8, el.size, el.color2);
    circle(ctx, el.x + el.size * 0.5 * el.flip, el.y - 3, 4, "#10222e");
    stripes(ctx, el, el.x, el.y + el.size * 0.5, el.size * 1.4, el.size);
  },
  shell(ctx, el) {
    ctx.beginPath(); ctx.arc(el.x, el.y + el.size * 0.3, el.size * 0.8, Math.PI, 0);
    ctx.closePath(); shape(ctx, el.color);
    ctx.strokeStyle = INK; ctx.lineWidth = 1.6;
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath(); ctx.moveTo(el.x, el.y + el.size * 0.3);
      ctx.lineTo(el.x + i * el.size * 0.34, el.y - el.size * 0.42); ctx.stroke();
    }
  },
  snail(ctx, el) {
    circle(ctx, el.x - el.size * 0.15, el.y, el.size * 0.62, el.color);
    circle(ctx, el.x - el.size * 0.15, el.y, el.size * 0.36, el.color2);
    circle(ctx, el.x - el.size * 0.15, el.y, el.size * 0.16, el.color);
    ctx.beginPath();
    ctx.ellipse(el.x + el.size * 0.55 * el.flip, el.y + el.size * 0.4,
      el.size * 0.7, el.size * 0.3, 0, 0, Math.PI * 2);
    shape(ctx, "#a8c686");
    circle(ctx, el.x + el.size * 1.05 * el.flip, el.y - el.size * 0.25, 4, "#263238");
  },
  pumpkin(ctx, el) {
    ctx.beginPath();
    ctx.ellipse(el.x, el.y, el.size * 0.9, el.size * 0.72, 0, 0, Math.PI * 2);
    shape(ctx, "#e07a1f");
    ctx.strokeStyle = "rgba(120,53,15,0.6)"; ctx.lineWidth = 2;
    for (const s of [-0.45, 0, 0.45]) {
      ctx.beginPath();
      ctx.ellipse(el.x + s * el.size, el.y, el.size * 0.34, el.size * 0.7, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    box(ctx, el.x - 4, el.y - el.size * 1.05, 8, el.size * 0.45, "#606c38");
    if (el.lit) {
      for (const s of [-1, 1]) tri(ctx, el.x + s * el.size * 0.34, el.y - 2, 11, 11, "#ffd166");
    }
  },
};

export function drawBackdrop(ctx, caseDef, timeMs) {
  const sky = ctx.createLinearGradient(0, 0, 0, PANEL_H);
  sky.addColorStop(0, caseDef.sky[0]);
  sky.addColorStop(1, caseDef.sky[1]);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, PANEL_W, PANEL_H);
  // sun or moon, fixed per case so it never counts as a difference
  const night = ["market", "observatory", "reef", "rooftops", "library"].includes(caseDef.id);
  circle(ctx, PANEL_W - 74, 62, 30, night ? "#f4ead5" : "#ffe29a");
  if (night) circle(ctx, PANEL_W - 88, 54, 24, caseDef.sky[0]);
  ctx.fillStyle = caseDef.hill;
  ctx.beginPath();
  ctx.moveTo(0, 210);
  for (let x = 0; x <= PANEL_W; x += 40) {
    ctx.lineTo(x, 196 + Math.sin(x * 0.02 + caseDef.seed) * 22);
  }
  ctx.lineTo(PANEL_W, PANEL_H); ctx.lineTo(0, PANEL_H);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = caseDef.ground;
  ctx.fillRect(0, PANEL_H - 92, PANEL_W, 92);
  ctx.fillStyle = "rgba(255,255,255,0.14)";
  for (let x = 12; x < PANEL_W; x += 46) {
    ctx.beginPath();
    ctx.ellipse(x + Math.sin(timeMs / 900 + x) * 2, PANEL_H - 34, 17, 4, 0, 0, Math.PI * 2);
    ctx.fill();
  }
}

export function drawElement(ctx, el) {
  if (el.hidden) return;
  const copies = el.copies || 1;
  for (let i = 0; i < copies; i++) {
    const copy = i === 0 ? el
      : { ...el, x: el.x + i * (el.size * 1.15), y: el.y + i * 7, size: el.size * 0.72 };
    if (copy.shadow && copy.y > 150) {
      ctx.fillStyle = "rgba(20,16,28,0.22)";
      ctx.beginPath();
      ctx.ellipse(copy.x, copy.y + copy.size * 1.05, copy.size * 0.85, 6, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    (DRAWERS[copy.kind] || DRAWERS.star)(ctx, copy);
  }
}

export function drawPanelScene(ctx, caseDef, elements, timeMs) {
  drawBackdrop(ctx, caseDef, timeMs);
  for (const el of elements) drawElement(ctx, el);
}

export function drawFoundMarker(ctx, x, y, radius, pulse) {
  const r = radius + Math.sin(pulse) * 2.5;
  ctx.strokeStyle = "#ffd166"; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = "#7a3b12"; ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.arc(x, y, r + 3.4, 0, Math.PI * 2); ctx.stroke();
  circle(ctx, x + r * 0.72, y - r * 0.72, 11, "#2a9d8f");
  ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 3; ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x + r * 0.72 - 5, y - r * 0.72);
  ctx.lineTo(x + r * 0.72 - 1, y - r * 0.72 + 4.5);
  ctx.lineTo(x + r * 0.72 + 5.5, y - r * 0.72 - 4.5);
  ctx.stroke();
}

export function drawHintRing(ctx, x, y, radius, t) {
  ctx.strokeStyle = "#4cc9f0"; ctx.lineWidth = 4;
  ctx.setLineDash([10, 8]); ctx.lineDashOffset = -t / 40;
  ctx.beginPath(); ctx.arc(x, y, radius + 16 - (t % 900) / 60, 0, Math.PI * 2); ctx.stroke();
  ctx.setLineDash([]);
}

export function drawWrongMark(ctx, x, y, ageMs) {
  const a = Math.max(0, 1 - ageMs / 650);
  ctx.strokeStyle = `rgba(230,57,70,${a})`; ctx.lineWidth = 5; ctx.lineCap = "round";
  const s = 13;
  ctx.beginPath();
  ctx.moveTo(x - s, y - s); ctx.lineTo(x + s, y + s);
  ctx.moveTo(x + s, y - s); ctx.lineTo(x - s, y + s);
  ctx.stroke();
}
