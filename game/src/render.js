// Canvas painter for Twin Lantern: every object type is a small vector
// drawing, so the two pictures are the same code with different data.

import { PANEL_W, PANEL_H } from "./scenes.js";

function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a * 1664525 + 1013904223) >>> 0;
    return a / 4294967296;
  };
}

function circle(ctx, x, y, r, fill) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}
function ellipse(ctx, x, y, rx, ry, fill, rot = 0) {
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}
function rect(ctx, x, y, w, h, fill) { ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); }
function tri(ctx, x1, y1, x2, y2, x3, y3, fill) {
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.lineTo(x3, y3);
  ctx.closePath(); ctx.fillStyle = fill; ctx.fill();
}
function line(ctx, x1, y1, x2, y2, stroke, w = 2) {
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
  ctx.strokeStyle = stroke; ctx.lineWidth = w; ctx.lineCap = "round"; ctx.stroke();
}

const PAINTERS = {
  moon(ctx, x, y, s, c) {
    // Revised: even-odd crescent, so the bite shows the sky behind it
    // instead of erasing the panel to transparency.
    ctx.beginPath();
    ctx.arc(x, y, s * 0.5, 0, Math.PI * 2);
    ctx.arc(x + s * 0.26, y - s * 0.16, s * 0.42, 0, Math.PI * 2);
    ctx.fillStyle = c; ctx.fill("evenodd");
    circle(ctx, x - s * 0.2, y + s * 0.2, s * 0.06, "rgba(0,0,0,0.14)");
  },
  sun(ctx, x, y, s, c) {
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      line(ctx, x + Math.cos(a) * s * 0.58, y + Math.sin(a) * s * 0.58,
        x + Math.cos(a) * s * 0.82, y + Math.sin(a) * s * 0.82, c, 4);
    }
    circle(ctx, x, y, s * 0.52, c);
    circle(ctx, x - s * 0.16, y - s * 0.05, s * 0.06, "#7a4a2b");
    circle(ctx, x + s * 0.16, y - s * 0.05, s * 0.06, "#7a4a2b");
    ctx.beginPath(); ctx.arc(x, y + s * 0.08, s * 0.22, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.strokeStyle = "#7a4a2b"; ctx.lineWidth = 3; ctx.stroke();
  },
  star(ctx, x, y, s, c) {
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 ? s * 0.22 : s * 0.5;
      const a = -Math.PI / 2 + (i / 10) * Math.PI * 2;
      const px = x + Math.cos(a) * r, py = y + Math.sin(a) * r;
      i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
    }
    ctx.closePath(); ctx.fillStyle = c; ctx.fill();
  },
  starfish(ctx, x, y, s, c) { PAINTERS.star(ctx, x, y, s * 1.5, c); circle(ctx, x, y, 3, "#fff3d6"); },
  cloud(ctx, x, y, s, c) {
    ellipse(ctx, x, y, s * 0.62, s * 0.3, c);
    circle(ctx, x - s * 0.34, y - s * 0.12, s * 0.3, c);
    circle(ctx, x + s * 0.08, y - s * 0.26, s * 0.38, c);
    circle(ctx, x + s * 0.42, y - s * 0.08, s * 0.26, c);
  },
  lantern(ctx, x, y, s, c) {
    line(ctx, x, y - s * 1.5, x, y - s * 0.55, "rgba(20,16,40,0.55)", 2);
    ellipse(ctx, x, y, s * 0.52, s * 0.66, c);
    ellipse(ctx, x, y, s * 0.3, s * 0.66, "rgba(255,255,255,0.22)");
    rect(ctx, x - s * 0.3, y - s * 0.72, s * 0.6, s * 0.14, "#5e3a2b");
    rect(ctx, x - s * 0.3, y + s * 0.58, s * 0.6, s * 0.14, "#5e3a2b");
    line(ctx, x, y + s * 0.72, x, y + s * 1.05, "#ffd166", 3);
    circle(ctx, x, y, s * 0.16, "rgba(255,246,200,0.9)");
  },
  stall(ctx, x, y, s, c) {
    rect(ctx, x - s * 0.5, y - s * 0.55, s, s * 0.55, "#6e4a35");
    for (let i = 0; i < 5; i++)
      tri(ctx, x - s * 0.58 + i * s * 0.24, y - s * 0.55, x - s * 0.46 + i * s * 0.24, y - s * 0.95,
        x - s * 0.34 + i * s * 0.24, y - s * 0.55, i % 2 ? "#fff3d6" : c);
    rect(ctx, x - s * 0.44, y - s * 0.34, s * 0.88, s * 0.1, c);
    for (let i = 0; i < 4; i++) circle(ctx, x - s * 0.32 + i * s * 0.21, y - s * 0.16, s * 0.07, ["#ffd166", "#ff7ab6", "#7be0c3", "#ff9f43"][i]);
  },
  cat(ctx, x, y, s, c) {
    ellipse(ctx, x, y, s * 0.55, s * 0.38, c);
    circle(ctx, x + s * 0.42, y - s * 0.34, s * 0.34, c);
    tri(ctx, x + s * 0.18, y - s * 0.58, x + s * 0.3, y - s * 0.92, x + s * 0.44, y - s * 0.6, c);
    tri(ctx, x + s * 0.5, y - s * 0.62, x + s * 0.68, y - s * 0.9, x + s * 0.74, y - s * 0.5, c);
    ctx.beginPath(); ctx.arc(x - s * 0.55, y - s * 0.1, s * 0.42, Math.PI * 0.9, Math.PI * 1.9);
    ctx.strokeStyle = c; ctx.lineWidth = s * 0.16; ctx.stroke();
    circle(ctx, x + s * 0.34, y - s * 0.36, 2.4, "#ffe9b8");
    circle(ctx, x + s * 0.54, y - s * 0.36, 2.4, "#ffe9b8");
  },
  crate(ctx, x, y, s, c) {
    rect(ctx, x - s * 0.5, y - s * 0.5, s, s * 0.72, c);
    line(ctx, x - s * 0.5, y - s * 0.5, x + s * 0.5, y + s * 0.22, "rgba(0,0,0,0.25)", 3);
    line(ctx, x + s * 0.5, y - s * 0.5, x - s * 0.5, y + s * 0.22, "rgba(0,0,0,0.25)", 3);
    rect(ctx, x - s * 0.5, y - s * 0.5, s, 5, "rgba(255,255,255,0.18)");
  },
  sign(ctx, x, y, s, c) {
    rect(ctx, x - 3, y, 6, s * 0.9, "#5e3a2b");
    rect(ctx, x - s * 0.55, y - s * 0.5, s * 1.1, s * 0.52, c);
    tri(ctx, x + s * 0.55, y - s * 0.5, x + s * 0.85, y - s * 0.24, x + s * 0.55, y + s * 0.02, c);
    circle(ctx, x - s * 0.2, y - s * 0.24, 4, "#5e3a2b");
    line(ctx, x - s * 0.05, y - s * 0.24, x + s * 0.34, y - s * 0.24, "#5e3a2b", 4);
  },
  bird(ctx, x, y, s, c) {
    ctx.beginPath(); ctx.arc(x - s * 0.4, y, s * 0.42, Math.PI * 1.08, Math.PI * 1.92);
    ctx.strokeStyle = c; ctx.lineWidth = 3.4; ctx.lineCap = "round"; ctx.stroke();
    ctx.beginPath(); ctx.arc(x + s * 0.4, y, s * 0.42, Math.PI * 1.08, Math.PI * 1.92);
    ctx.stroke();
  },
  flower(ctx, x, y, s, c) {
    line(ctx, x, y + s * 0.7, x, y, "#2e8b57", 3);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      circle(ctx, x + Math.cos(a) * s * 0.34, y - s * 0.1 + Math.sin(a) * s * 0.34, s * 0.26, c);
    }
    circle(ctx, x, y - s * 0.1, s * 0.2, "#ffd166");
  },
  lighthouse(ctx, x, y, s, c) {
    tri(ctx, x - s * 0.26, y, x - s * 0.16, y - s * 0.95, x + s * 0.16, y - s * 0.95, "#fff7e6");
    tri(ctx, x + s * 0.26, y, x + s * 0.16, y - s * 0.95, x - s * 0.16, y - s * 0.95, "#fff7e6");
    rect(ctx, x - s * 0.22, y - s * 0.72, s * 0.44, s * 0.2, c);
    rect(ctx, x - s * 0.25, y - s * 0.34, s * 0.5, s * 0.2, c);
    rect(ctx, x - s * 0.2, y - s * 1.14, s * 0.4, s * 0.2, "#ffd166");
    tri(ctx, x - s * 0.28, y - s * 1.14, x, y - s * 1.42, x + s * 0.28, y - s * 1.14, "#33566b");
    tri(ctx, x - s * 0.2, y - s * 1.04, x - s * 1.5, y - s * 1.3, x - s * 1.5, y - s * 0.72, "rgba(255,209,102,0.3)");
  },
  boat(ctx, x, y, s, c) {
    tri(ctx, x - s * 0.62, y - s * 0.2, x + s * 0.62, y - s * 0.2, x + s * 0.38, y + s * 0.24, c);
    tri(ctx, x - s * 0.62, y - s * 0.2, x + s * 0.38, y + s * 0.24, x - s * 0.34, y + s * 0.24, c);
    rect(ctx, x - s * 0.62, y - s * 0.3, s * 1.24, s * 0.12, "#6e4a35");
    line(ctx, x, y - s * 0.3, x, y - s * 1.05, "#5e3a2b", 4);
  },
  sail(ctx, x, y, s, c) {
    tri(ctx, x + 3, y - s * 0.95, x + 3, y + s * 0.3, x + s * 0.72, y + s * 0.3, c);
    tri(ctx, x - 3, y - s * 0.8, x - 3, y + s * 0.3, x - s * 0.55, y + s * 0.3, "rgba(255,255,255,0.75)");
  },
  fish(ctx, x, y, s, c) {
    ellipse(ctx, x, y, s * 0.55, s * 0.34, c);
    tri(ctx, x - s * 0.5, y, x - s * 0.95, y - s * 0.4, x - s * 0.95, y + s * 0.4, c);
    circle(ctx, x + s * 0.3, y - s * 0.08, 3, "#17324a");
    ctx.beginPath(); ctx.arc(x + s * 0.05, y, s * 0.3, -0.9, 0.9);
    ctx.strokeStyle = "rgba(255,255,255,0.6)"; ctx.lineWidth = 2.4; ctx.stroke();
  },
  buoy(ctx, x, y, s, c) {
    tri(ctx, x - s * 0.4, y + s * 0.4, x, y - s * 0.55, x + s * 0.4, y + s * 0.4, c);
    rect(ctx, x - s * 0.24, y - s * 0.05, s * 0.48, s * 0.18, "#fff7e6");
    circle(ctx, x, y - s * 0.62, 4, "#ffd166");
  },
  pine(ctx, x, y, s, c) {
    rect(ctx, x - 5, y - s * 0.16, 10, s * 0.18, "#5e3a2b");
    for (let i = 0; i < 3; i++) {
      const w = s * (0.52 - i * 0.13), top = y - s * (0.34 + i * 0.3);
      tri(ctx, x - w, top + s * 0.34, x, top - s * 0.3, x + w, top + s * 0.34, c);
      tri(ctx, x - w * 0.5, top + s * 0.1, x, top - s * 0.3, x + w * 0.5, top + s * 0.1, "rgba(255,255,255,0.35)");
    }
  },
  cabin(ctx, x, y, s, c) {
    rect(ctx, x - s * 0.5, y - s * 0.52, s, s * 0.52, c);
    for (let i = 0; i < 4; i++) line(ctx, x - s * 0.5, y - s * (0.14 + i * 0.13), x + s * 0.5, y - s * (0.14 + i * 0.13), "rgba(0,0,0,0.2)", 2);
    tri(ctx, x - s * 0.62, y - s * 0.5, x, y - s * 1.0, x + s * 0.62, y - s * 0.5, "#4a3226");
    tri(ctx, x - s * 0.62, y - s * 0.5, x, y - s * 1.0, x + s * 0.2, y - s * 0.5, "rgba(255,255,255,0.75)");
    rect(ctx, x + s * 0.28, y - s * 0.98, s * 0.14, s * 0.34, "#8a8a9a");
    circle(ctx, x + s * 0.36, y - s * 1.1, 7, "rgba(255,255,255,0.75)");
    circle(ctx, x + s * 0.44, y - s * 1.24, 10, "rgba(255,255,255,0.55)");
    rect(ctx, x - s * 0.1, y - s * 0.38, s * 0.2, s * 0.38, "#4a3226");
    circle(ctx, x + s * 0.05, y - s * 0.2, 3, "#ffd166");
  },
  window(ctx, x, y, s, c) {
    rect(ctx, x - s * 0.5, y - s * 0.5, s, s, c);
    rect(ctx, x - s * 0.5, y - s * 0.5, s, s, "rgba(0,0,0,0)");
    line(ctx, x, y - s * 0.5, x, y + s * 0.5, "#4a3226", 3);
    line(ctx, x - s * 0.5, y, x + s * 0.5, y, "#4a3226", 3);
    ctx.strokeStyle = "#4a3226"; ctx.lineWidth = 4; ctx.strokeRect(x - s * 0.5, y - s * 0.5, s, s);
  },
  snowman(ctx, x, y, s, c) {
    circle(ctx, x, y - s * 0.18, s * 0.42, c);
    circle(ctx, x, y - s * 0.72, s * 0.3, c);
    tri(ctx, x, y - s * 0.72, x + s * 0.44, y - s * 0.64, x, y - s * 0.58, "#ff9f43");
    circle(ctx, x - s * 0.1, y - s * 0.8, 3, "#33566b");
    circle(ctx, x + s * 0.08, y - s * 0.8, 3, "#33566b");
    rect(ctx, x - s * 0.3, y - s * 0.5, s * 0.6, s * 0.14, "#c94f4f");
    line(ctx, x - s * 0.36, y - s * 0.3, x - s * 0.78, y - s * 0.62, "#5e3a2b", 4);
    line(ctx, x + s * 0.36, y - s * 0.3, x + s * 0.78, y - s * 0.55, "#5e3a2b", 4);
  },
  sled(ctx, x, y, s, c) {
    rect(ctx, x - s * 0.55, y - s * 0.34, s * 1.05, s * 0.16, c);
    for (let i = 0; i < 4; i++) rect(ctx, x - s * 0.48 + i * s * 0.28, y - s * 0.34, 5, s * 0.16, "rgba(255,255,255,0.5)");
    line(ctx, x - s * 0.6, y, x + s * 0.62, y, "#8a8a9a", 4);
    ctx.beginPath(); ctx.arc(x + s * 0.62, y - s * 0.14, s * 0.16, -0.4, Math.PI * 0.9);
    ctx.strokeStyle = "#8a8a9a"; ctx.lineWidth = 4; ctx.stroke();
    line(ctx, x - s * 0.4, y - s * 0.18, x - s * 0.4, y, "#5e3a2b", 4);
    line(ctx, x + s * 0.34, y - s * 0.18, x + s * 0.34, y, "#5e3a2b", 4);
  },
  gift(ctx, x, y, s, c) {
    rect(ctx, x - s * 0.5, y - s * 0.42, s, s * 0.66, c);
    rect(ctx, x - s * 0.56, y - s * 0.56, s * 1.12, s * 0.18, "#ffd166");
    rect(ctx, x - 4, y - s * 0.56, 8, s * 0.8, "#ffd166");
    circle(ctx, x - s * 0.18, y - s * 0.66, s * 0.14, "#ffd166");
    circle(ctx, x + s * 0.18, y - s * 0.66, s * 0.14, "#ffd166");
  },
  palm(ctx, x, y, s, c) {
    ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + s * 0.16, y - s * 0.6, x + s * 0.3, y - s * 1.02);
    ctx.strokeStyle = "#8a5a3b"; ctx.lineWidth = 9; ctx.lineCap = "round"; ctx.stroke();
    for (let i = 0; i < 7; i++) {
      const a = Math.PI * (0.05 + i * 0.15);
      ctx.beginPath(); ctx.moveTo(x + s * 0.3, y - s * 1.02);
      ctx.quadraticCurveTo(x + s * 0.3 + Math.cos(a) * s * 0.5, y - s * 1.02 - Math.sin(a) * s * 0.34,
        x + s * 0.3 + Math.cos(a) * s * 0.78, y - s * 1.02 - Math.sin(a) * s * 0.34 + s * 0.3);
      ctx.strokeStyle = c; ctx.lineWidth = 6; ctx.stroke();
    }
    circle(ctx, x + s * 0.22, y - s * 0.94, 7, "#6e4a35");
    circle(ctx, x + s * 0.4, y - s * 0.92, 7, "#6e4a35");
  },
  pond(ctx, x, y, s, c) {
    ellipse(ctx, x, y, s * 0.62, s * 0.2, c);
    ellipse(ctx, x - s * 0.2, y - 4, s * 0.3, s * 0.07, "rgba(255,255,255,0.55)");
    ellipse(ctx, x + s * 0.28, y + 5, s * 0.2, s * 0.05, "rgba(255,255,255,0.4)");
  },
  camel(ctx, x, y, s, c) {
    ellipse(ctx, x, y - s * 0.42, s * 0.55, s * 0.3, c);
    circle(ctx, x - s * 0.14, y - s * 0.72, s * 0.22, c);
    circle(ctx, x + s * 0.2, y - s * 0.72, s * 0.22, c);
    ctx.beginPath(); ctx.moveTo(x + s * 0.46, y - s * 0.5);
    ctx.quadraticCurveTo(x + s * 0.72, y - s * 0.86, x + s * 0.66, y - s * 1.02);
    ctx.strokeStyle = c; ctx.lineWidth = s * 0.2; ctx.lineCap = "round"; ctx.stroke();
    ellipse(ctx, x + s * 0.74, y - s * 1.04, s * 0.2, s * 0.13, c);
    for (const dx of [-0.38, -0.2, 0.26, 0.44]) line(ctx, x + s * dx, y - s * 0.24, x + s * dx, y, c, 7);
    rect(ctx, x - s * 0.3, y - s * 0.86, s * 0.62, s * 0.16, "#b5526d");
    circle(ctx, x + s * 0.78, y - s * 1.08, 3, "#4a3226");
  },
  tent(ctx, x, y, s, c) {
    tri(ctx, x - s * 0.62, y, x, y - s * 0.92, x + s * 0.62, y, c);
    tri(ctx, x - s * 0.24, y, x, y - s * 0.56, x + s * 0.24, y, "#4a2b3a");
    line(ctx, x, y - s * 0.92, x, y - s * 1.14, "#5e3a2b", 3);
    tri(ctx, x, y - s * 1.14, x + s * 0.3, y - s * 1.04, x, y - s * 0.94, "#ffd166");
  },
  cactus(ctx, x, y, s, c) {
    rect(ctx, x - s * 0.16, y - s * 0.95, s * 0.32, s * 0.95, c);
    circle(ctx, x, y - s * 0.95, s * 0.16, c);
    rect(ctx, x - s * 0.48, y - s * 0.66, s * 0.2, s * 0.4, c);
    rect(ctx, x - s * 0.48, y - s * 0.34, s * 0.34, s * 0.18, c);
    rect(ctx, x + s * 0.3, y - s * 0.8, s * 0.2, s * 0.46, c);
    rect(ctx, x + s * 0.14, y - s * 0.44, s * 0.34, s * 0.18, c);
    circle(ctx, x, y - s * 1.14, 6, "#ff7ab6");
  },
  building(ctx, x, y, s, c) {
    rect(ctx, x - s * 0.42, y - s * 1.5, s * 0.84, s * 1.5, c);
    for (let r = 0; r < 5; r++) for (let col = 0; col < 3; col++)
      rect(ctx, x - s * 0.3 + col * s * 0.24, y - s * 1.36 + r * s * 0.28, s * 0.13, s * 0.16,
        (r * 3 + col) % 3 ? "#ffd166" : "rgba(255,255,255,0.25)");
  },
  greenhouse(ctx, x, y, s, c) {
    ctx.beginPath(); ctx.arc(x, y, s * 0.52, Math.PI, 0);
    ctx.fillStyle = "rgba(155,231,255,0.32)"; ctx.fill();
    ctx.strokeStyle = c; ctx.lineWidth = 4; ctx.stroke();
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath(); ctx.arc(x, y, s * 0.52, Math.PI, 0);
      ctx.strokeStyle = "rgba(255,255,255,0.35)"; ctx.lineWidth = 2;
      line(ctx, x + i * s * 0.2, y - Math.sqrt(Math.max(0, (s * 0.52) ** 2 - (i * s * 0.2) ** 2)), x + i * s * 0.2, y, "rgba(255,255,255,0.35)", 2);
    }
    rect(ctx, x - s * 0.52, y - 6, s * 1.04, 8, "#6e4a35");
    PAINTERS.plant(ctx, x - s * 0.24, y - 4, s * 0.34, "#35a065");
    PAINTERS.plant(ctx, x + s * 0.2, y - 4, s * 0.4, "#2e8b57");
  },
  plant(ctx, x, y, s, c) {
    tri(ctx, x - s * 0.34, y, x + s * 0.34, y, x + s * 0.24, y - s * 0.42, "#b5526d");
    tri(ctx, x - s * 0.34, y, x + s * 0.24, y - s * 0.42, x - s * 0.24, y - s * 0.42, "#b5526d");
    for (let i = 0; i < 7; i++) {
      const a = -Math.PI / 2 + (i - 3) * 0.36;
      ellipse(ctx, x + Math.cos(a) * s * 0.34, y - s * 0.42 + Math.sin(a) * s * 0.34, s * 0.2, s * 0.09, c, a);
    }
    circle(ctx, x - s * 0.16, y - s * 0.62, 6, "#e4572e");
    circle(ctx, x + s * 0.2, y - s * 0.78, 6, "#e4572e");
  },
  turtle(ctx, x, y, s, c) {
    ellipse(ctx, x, y, s * 0.58, s * 0.4, c);
    ellipse(ctx, x, y - s * 0.06, s * 0.44, s * 0.3, "#27634a");
    for (const [dx, dy] of [[-0.2, -0.14], [0.12, -0.18], [-0.05, 0.08], [0.28, 0.06]])
      circle(ctx, x + s * dx, y + s * dy, s * 0.11, "rgba(255,243,214,0.5)");
    circle(ctx, x + s * 0.66, y - s * 0.14, s * 0.18, "#7fc98f");
    circle(ctx, x + s * 0.72, y - s * 0.18, 3, "#17324a");
    ellipse(ctx, x - s * 0.42, y + s * 0.36, s * 0.2, s * 0.1, "#7fc98f", 0.6);
    ellipse(ctx, x + s * 0.4, y + s * 0.38, s * 0.2, s * 0.1, "#7fc98f", -0.6);
  },
  coral(ctx, x, y, s, c) {
    ctx.strokeStyle = c; ctx.lineCap = "round";
    const branch = (bx, by, len, ang, w, depth) => {
      if (!depth) { circle(ctx, bx, by, w * 0.7, c); return; }
      const ex = bx + Math.cos(ang) * len, ey = by + Math.sin(ang) * len;
      line(ctx, bx, by, ex, ey, c, w);
      branch(ex, ey, len * 0.72, ang - 0.42, w * 0.72, depth - 1);
      branch(ex, ey, len * 0.72, ang + 0.38, w * 0.72, depth - 1);
    };
    branch(x, y, s * 0.42, -Math.PI / 2, 11, 3);
    branch(x - s * 0.3, y, s * 0.3, -Math.PI / 2 - 0.3, 8, 3);
    branch(x + s * 0.32, y, s * 0.32, -Math.PI / 2 + 0.3, 8, 3);
  },
  shell(ctx, x, y, s, c) {
    ctx.beginPath(); ctx.arc(x, y, s * 0.5, Math.PI, 0);
    ctx.fillStyle = c; ctx.fill();
    for (let i = 0; i < 5; i++) {
      const a = Math.PI + (i / 4) * Math.PI;
      line(ctx, x, y, x + Math.cos(a) * s * 0.5, y + Math.sin(a) * s * 0.5, "#e8a8c9", 2.4);
    }
    ellipse(ctx, x, y, s * 0.52, s * 0.12, "#e8a8c9");
  },
  seaweed(ctx, x, y, s, c) {
    for (let i = -1; i <= 1; i++) {
      ctx.beginPath(); ctx.moveTo(x + i * 12, y);
      ctx.bezierCurveTo(x + i * 12 - 16, y - s * 0.4, x + i * 12 + 16, y - s * 0.7, x + i * 12 - 6, y - s);
      ctx.strokeStyle = c; ctx.lineWidth = 8; ctx.lineCap = "round"; ctx.stroke();
    }
  },
  bubble(ctx, x, y, s, c) {
    ctx.beginPath(); ctx.arc(x, y, s * 0.5, 0, Math.PI * 2);
    ctx.strokeStyle = c; ctx.lineWidth = 2.4; ctx.stroke();
    circle(ctx, x - s * 0.16, y - s * 0.16, s * 0.1, "rgba(255,255,255,0.85)");
  },
  crab(ctx, x, y, s, c) {
    ellipse(ctx, x, y, s * 0.5, s * 0.32, c);
    circle(ctx, x - s * 0.62, y - s * 0.3, s * 0.24, c);
    circle(ctx, x + s * 0.62, y - s * 0.3, s * 0.24, c);
    for (const side of [-1, 1]) for (let i = 0; i < 3; i++)
      line(ctx, x + side * s * 0.44, y + i * 5, x + side * s * 0.78, y + s * 0.3 + i * 4, c, 4);
    line(ctx, x - s * 0.14, y - s * 0.28, x - s * 0.18, y - s * 0.52, c, 3);
    line(ctx, x + s * 0.14, y - s * 0.28, x + s * 0.18, y - s * 0.52, c, 3);
    circle(ctx, x - s * 0.18, y - s * 0.56, 4, "#17324a");
    circle(ctx, x + s * 0.18, y - s * 0.56, 4, "#17324a");
  },
};

function drawDeco(ctx, scene, seed) {
  const rand = rng(seed);
  if (scene.deco === "stars") {
    for (let i = 0; i < 70; i++) circle(ctx, rand() * PANEL_W, rand() * 190, rand() * 1.8 + 0.6, "rgba(255,255,255,0.8)");
  } else if (scene.deco === "clouds") {
    for (let i = 0; i < 5; i++) PAINTERS.cloud(ctx, 70 + rand() * 460, 36 + rand() * 90, 26 + rand() * 22, "rgba(255,255,255,0.75)");
  } else if (scene.deco === "snow") {
    for (let i = 0; i < 90; i++) circle(ctx, rand() * PANEL_W, rand() * PANEL_H, rand() * 2.4 + 0.8, "rgba(255,255,255,0.85)");
  } else if (scene.deco === "bubbles") {
    for (let i = 0; i < 34; i++) PAINTERS.bubble(ctx, rand() * PANEL_W, rand() * 300, 6 + rand() * 12, "rgba(205,239,253,0.55)");
    for (let i = 0; i < 4; i++) {
      ctx.beginPath(); ctx.moveTo(60 + i * 150, 0); ctx.lineTo(130 + i * 150, 0);
      ctx.lineTo(90 + i * 150, 300); ctx.lineTo(10 + i * 150, 300); ctx.closePath();
      ctx.fillStyle = "rgba(255,255,255,0.06)"; ctx.fill();
    }
  } else if (scene.deco === "heat") {
    for (let i = 0; i < 3; i++) {
      ctx.beginPath(); ctx.ellipse(120 + i * 190, 292 + i * 8, 150, 26, 0, Math.PI, 0);
      ctx.fillStyle = "rgba(255,255,255,0.22)"; ctx.fill();
    }
  }
}

export function drawPanel(ctx, scene, side, t) {
  const grad = ctx.createLinearGradient(0, 0, 0, PANEL_H);
  grad.addColorStop(0, scene.sky[0]); grad.addColorStop(0.62, scene.sky[1]); grad.addColorStop(1, scene.sky[2]);
  rect(ctx, 0, 0, PANEL_W, PANEL_H, grad);
  drawDeco(ctx, scene, 1234 + scene.id.length * 77);
  rect(ctx, 0, scene.groundY, PANEL_W, PANEL_H - scene.groundY, scene.ground);
  ctx.beginPath(); ctx.ellipse(PANEL_W / 2, scene.groundY + 6, PANEL_W * 0.62, 26, 0, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(255,255,255,0.14)"; ctx.fill();
  if (scene.id === "harbor") {
    ctx.strokeStyle = "rgba(255,255,255,0.5)"; ctx.lineWidth = 2.4;
    for (let r = 0; r < 4; r++) for (let i = 0; i < 7; i++) {
      ctx.beginPath(); ctx.arc(46 + i * 86 + (r % 2) * 34, 292 + r * 24, 17, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
    }
  }
  // Revised after screenshot review: scene dressing fills the mid-ground
  // (string lights, pier posts, drifts, dunes, sand ripples) so the two
  // pictures read as places, not object rows. Identical on both sides.
  if (scene.id === "market" || scene.id === "rooftop") {
    for (const [y0, sag] of [[36, 34], [64, 26]]) {
      ctx.beginPath(); ctx.moveTo(-10, y0);
      ctx.quadraticCurveTo(PANEL_W / 2, y0 + sag * 2, PANEL_W + 10, y0);
      ctx.strokeStyle = "rgba(20,16,40,0.6)"; ctx.lineWidth = 2; ctx.stroke();
      for (let i = 1; i < 14; i++) {
        const t = i / 14;
        const bx = -10 + t * (PANEL_W + 20);
        const by = y0 + sag * 2 * 2 * t * (1 - t);
        circle(ctx, bx, by + 7, 4.6, ["#ffd166", "#ff7ab6", "#7be0c3", "#ff9f43"][i % 4]);
        circle(ctx, bx, by + 7, 9, "rgba(255,220,150,0.16)");
      }
    }
  } else if (scene.id === "harbor") {
    for (let i = 0; i < 8; i++) rect(ctx, 30 + i * 78, 262, 9, 66, "rgba(94,58,43,0.85)");
    rect(ctx, 0, 256, PANEL_W, 9, "#6e4a35");
  } else if (scene.id === "cabin") {
    for (const [dx, w] of [[80, 190], [320, 240], [530, 170]]) {
      ctx.beginPath(); ctx.ellipse(dx, 306, w / 2, 20, 0, Math.PI, 0);
      ctx.fillStyle = "rgba(255,255,255,0.75)"; ctx.fill();
    }
  } else if (scene.id === "oasis") {
    for (const [dx, w, dy] of [[110, 340, 292], [470, 380, 300]]) {
      ctx.beginPath(); ctx.ellipse(dx, dy, w / 2, 34, 0, Math.PI, 0);
      ctx.fillStyle = "rgba(255,255,255,0.2)"; ctx.fill();
    }
  } else if (scene.id === "reef") {
    ctx.strokeStyle = "rgba(180,150,90,0.55)"; ctx.lineWidth = 3;
    for (let r = 0; r < 3; r++) {
      ctx.beginPath();
      for (let x = 0; x <= PANEL_W; x += 24)
        ctx.lineTo(x, 348 + r * 13 + Math.sin(x / 46 + r) * 3.4);
      ctx.stroke();
    }
  }
  const paint = (obj) => {
    let { x, y, s, c } = obj;
    let flip = false;
    if (side === "right" && obj.alt) {
      if (obj.alt.hide) return;
      if (obj.alt.c) c = obj.alt.c;
      if (obj.alt.dx) { x += obj.alt.dx; y += obj.alt.dy || 0; }
      if (obj.alt.ds) s += obj.alt.ds;
      flip = !!obj.alt.flip;
    }
    ctx.save();
    if (flip) { ctx.translate(x * 2, 0); ctx.scale(-1, 1); }
    const bob = obj.t === "fish" || obj.t === "turtle" || obj.t === "boat" ? Math.sin(t / 620 + x) * 3 : 0;
    PAINTERS[obj.t](ctx, x, y + bob, s, c);
    ctx.restore();
  };
  scene.objects.forEach(paint);
  if (side === "right") scene.extras.forEach(paint);
}

export function marker(ctx, x, y, r, t, color = "#2ee6a8") {
  ctx.save();
  ctx.beginPath(); ctx.arc(x, y, r + Math.sin(t / 240) * 1.6, 0, Math.PI * 2);
  ctx.strokeStyle = color; ctx.lineWidth = 4; ctx.stroke();
  ctx.beginPath(); ctx.arc(x, y, r + 6, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(255,255,255,0.85)"; ctx.lineWidth = 2; ctx.stroke();
  ctx.restore();
}
