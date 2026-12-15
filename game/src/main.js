// Twin Lantern — spot the difference.
// The twin picture lies 8 times per scene. Find them before the lantern
// clock dims: streaks multiply score and earn firefly hints, a wrong
// click costs 8 seconds and your streak, and the magnifier (M) zooms
// either picture. Six scenes, 48 differences, one lying twin.

import { SCENES, PANEL_W, PANEL_H, differences, TOTAL_DIFFS } from "./scenes.js";
import { drawPanel, marker } from "./render.js";
import { sfx } from "./audio.js";

const GAP = 32, PAD = 6;
const LEFT_X = PAD, RIGHT_X = PAD + PANEL_W + GAP, TOP = PAD;
const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const $ = (id) => document.getElementById(id);
const offL = document.createElement("canvas"); offL.width = PANEL_W; offL.height = PANEL_H;
const offR = document.createElement("canvas"); offR.width = PANEL_W; offR.height = PANEL_H;

const params = new URLSearchParams(location.search);
const shot = params.get("shot");

const G = {
  mode: "menu", sceneIdx: 0, diffs: [], found: new Set(),
  score: 0, streak: 0, bestStreak: 0, hints: 3, timeLeft: 0,
  mistakes: 0, totalFound: 0, mouse: null, lens: false,
  cursor: { x: 300, y: 190 }, hintAt: null, hintUntil: 0,
  flash: null, particles: [], startedAt: 0, frozen: false,
};

function scene() { return SCENES[G.sceneIdx]; }
function remaining() { return G.diffs.length - G.found.size; }
function multiplier() { return 1 + Math.min(4, Math.floor(G.streak / 2)); }

function loadScene(idx, keepScore = true) {
  G.sceneIdx = idx;
  G.diffs = differences(scene());
  G.found = new Set();
  G.timeLeft = scene().time;
  G.streak = 0;
  G.hintAt = null;
  G.flash = null;
  if (!keepScore) { G.score = 0; G.totalFound = 0; G.mistakes = 0; G.hints = 3; G.bestStreak = 0; }
  G.mode = "playing";
  hideOverlay();
  say(`${scene().name} — ${scene().sub}. ${G.diffs.length} lies to find.`);
  syncHud();
}

function say(text) { $("msg").textContent = text; }

function syncHud() {
  $("left").textContent = remaining();
  $("found").textContent = `${G.found.size}/${G.diffs.length}`;
  $("streak").textContent = "×" + multiplier() + (G.streak > 1 ? ` (${G.streak})` : "");
  $("score").textContent = G.score;
  $("hints").textContent = G.hints;
  const t = Math.max(0, Math.ceil(G.timeLeft));
  $("time").textContent = `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`;
  $("time").parentElement.classList.toggle("hot", G.timeLeft < 30 && G.mode === "playing");
  $("sceneName").textContent = `Scene ${G.sceneIdx + 1}/6 · ${scene().name}`;
}

function showOverlay(html) {
  $("card").innerHTML = html;
  $("overlay").classList.add("show");
}
function hideOverlay() { $("overlay").classList.remove("show"); }

function menu() {
  G.mode = "menu";
  const buttons = SCENES.map((s, i) =>
    `<button class="ghost" data-scene="${i}">${i + 1}. ${s.name}</button>`).join("");
  showOverlay(`
    <h1>🏮 Twin <span>Lantern</span></h1>
    <p>Every picture has a twin, and the twin is lying <b>8 times</b>.
    Click a lie in either picture before the lantern clock runs out.
    Streaks multiply your score and earn firefly hints; a wrong click
    costs 8 seconds and your streak. ${SCENES.length} scenes,
    ${TOTAL_DIFFS} differences, one very smug twin.</p>
    <div class="row"><button id="playBtn">▶ Play all 6 scenes</button></div>
    <div class="scenes">${buttons}</div>`);
  $("playBtn").onclick = () => loadScene(0, false);
  document.querySelectorAll("[data-scene]").forEach((b) => {
    b.onclick = () => loadScene(Number(b.dataset.scene), false);
  });
}

function sceneClear() {
  const bonus = Math.ceil(G.timeLeft) * 5;
  G.score += bonus;
  sfx.clear();
  const last = G.sceneIdx === SCENES.length - 1;
  G.mode = last ? "win" : "clear";
  const rank = G.mistakes === 0 ? "Flawless Lantern Keeper 🏆"
    : G.mistakes <= 5 ? "Sharp-Eyed Twin Hunter 🦉"
    : G.mistakes <= 12 ? "Lantern Apprentice 🏮" : "The twin respects your effort 🐢";
  showOverlay(`
    <h1>${last ? "🎉 Every twin caught!" : "✨ Scene clear!"}</h1>
    <p>${scene().name} solved with ${Math.ceil(G.timeLeft)}s of lantern light to spare
    (+${bonus} bonus).<br>Score <b>${G.score}</b> · found ${G.totalFound}/${TOTAL_DIFFS}
    · best streak ${G.bestStreak} · mistakes ${G.mistakes}<br><b>${rank}</b></p>
    <div class="row">
      ${last ? "" : `<button id="nextBtn">Next: ${SCENES[G.sceneIdx + 1].name} →</button>`}
      <button id="againBtn" class="ghost">↻ Play again</button>
      <button id="menuBtn" class="ghost">Scenes</button>
    </div>`);
  if (!last) $("nextBtn").onclick = () => loadScene(G.sceneIdx + 1);
  $("againBtn").onclick = () => loadScene(0, false);
  $("menuBtn").onclick = menu;
  syncHud();
}

function gameOver() {
  G.mode = "over";
  sfx.over();
  showOverlay(`
    <h1>🌑 The lantern went out</h1>
    <p>${remaining()} ${remaining() === 1 ? "lie was" : "lies were"} still hiding in
    ${scene().name}. The twin wins this round — it is already bragging to the other pictures.</p>
    <p>Score <b>${G.score}</b> · found ${G.totalFound}/${TOTAL_DIFFS} · mistakes ${G.mistakes}</p>
    <div class="row">
      <button id="retryBtn">↻ Retry ${scene().name}</button>
      <button id="menuBtn" class="ghost">Scenes</button>
    </div>`);
  $("retryBtn").onclick = () => loadScene(G.sceneIdx);
  $("menuBtn").onclick = menu;
}

function burst(x, y, color) {
  for (let i = 0; i < 22; i++) {
    const a = Math.random() * Math.PI * 2, v = 40 + Math.random() * 130;
    G.particles.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 50, life: 0.7, color });
  }
}

function guess(px, py) {
  if (G.mode !== "playing") return;
  let x = null;
  if (px >= LEFT_X && px < LEFT_X + PANEL_W) x = px - LEFT_X;
  else if (px >= RIGHT_X && px < RIGHT_X + PANEL_W) x = px - RIGHT_X;
  const y = py - TOP;
  if (x === null || y < 0 || y > PANEL_H) return;
  const hit = G.diffs.find((d) => !G.found.has(d.key) &&
    Math.hypot(d.x - x, d.y - y) <= d.r + 8);
  if (hit) {
    G.found.add(hit.key);
    G.totalFound++;
    G.streak++;
    G.bestStreak = Math.max(G.bestStreak, G.streak);
    const pts = 100 * multiplier();
    G.score += pts;
    if (G.streak % 4 === 0) { G.hints++; say(`Streak ${G.streak}! A firefly joins you (+1 hint).`); }
    else say(remaining() ? `Found it! +${pts}. ${remaining()} still hiding.` : "That was the last lie!");
    sfx.found(G.streak);
    burst(LEFT_X + hit.x, TOP + hit.y, "#2ee6a8");
    burst(RIGHT_X + hit.x, TOP + hit.y, "#ffd166");
    if (G.hintAt && G.hintAt.key === hit.key) G.hintAt = null;
    if (remaining() === 0) { syncHud(); setTimeout(sceneClear, 650); }
  } else {
    G.mistakes++;
    G.streak = 0;
    G.timeLeft = Math.max(0, G.timeLeft - 8);
    G.flash = { x: px, y: py, until: performance.now() + 450 };
    say("No lie there — the lantern flickers (−8s, streak lost).");
    sfx.miss();
  }
  syncHud();
}

function useHint() {
  if (G.mode !== "playing" || G.hints <= 0) { if (G.hints <= 0) say("No fireflies left — build a streak of 4 to earn one."); return; }
  const left = G.diffs.filter((d) => !G.found.has(d.key));
  if (!left.length) return;
  G.hints--;
  G.hintAt = left[Math.floor(Math.random() * left.length)];
  G.hintUntil = performance.now() + 2600;
  say("A firefly circles one of the lies…");
  sfx.hint();
  syncHud();
}

function togglePause() {
  if (G.mode === "playing") {
    G.mode = "paused";
    showOverlay(`<h1>⏸ Paused</h1><p>The twin is holding very still.</p>
      <div class="row"><button id="resumeBtn">▶ Resume</button>
      <button id="menuBtn" class="ghost">Scenes</button></div>`);
    $("resumeBtn").onclick = togglePause;
    $("menuBtn").onclick = menu;
  } else if (G.mode === "paused") {
    G.mode = "playing";
    hideOverlay();
  }
}

canvas.addEventListener("pointermove", (e) => {
  const r = canvas.getBoundingClientRect();
  G.mouse = { x: (e.clientX - r.left) * canvas.width / r.width, y: (e.clientY - r.top) * canvas.height / r.height };
});
canvas.addEventListener("pointerleave", () => { G.mouse = null; });
canvas.addEventListener("click", (e) => {
  const r = canvas.getBoundingClientRect();
  guess((e.clientX - r.left) * canvas.width / r.width, (e.clientY - r.top) * canvas.height / r.height);
});
window.addEventListener("keydown", (e) => {
  const step = e.shiftKey ? 26 : 12;
  if (e.key === "ArrowLeft") G.cursor.x = Math.max(8, G.cursor.x - step);
  else if (e.key === "ArrowRight") G.cursor.x = Math.min(PANEL_W - 8, G.cursor.x + step);
  else if (e.key === "ArrowUp") G.cursor.y = Math.max(8, G.cursor.y - step);
  else if (e.key === "ArrowDown") G.cursor.y = Math.min(PANEL_H - 8, G.cursor.y + step);
  else if (e.key === "Enter") guess(LEFT_X + G.cursor.x, TOP + G.cursor.y);
  else if (e.key.toLowerCase() === "h") useHint();
  else if (e.key.toLowerCase() === "m") toggleLens();
  else if (e.key.toLowerCase() === "p") togglePause();
  else return;
  e.preventDefault();
});

function toggleLens() {
  G.lens = !G.lens;
  $("lensBtn").textContent = G.lens ? "🔍 Lens on" : "🔍 Lens";
}
$("hintBtn").onclick = useHint;
$("lensBtn").onclick = toggleLens;
$("pauseBtn").onclick = togglePause;
$("muteBtn").onclick = (e) => { e.target.textContent = sfx.toggleMute() ? "🔇" : "🔊"; };

function roundedPanel(x) {
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(x, TOP, PANEL_W, PANEL_H, 14);
  ctx.clip();
}
function drawLens() {
  if (!G.lens || !G.mouse) return;
  const { x, y } = G.mouse;
  const onRight = x >= RIGHT_X;
  const src = onRight ? offR : offL;
  const sx = x - (onRight ? RIGHT_X : LEFT_X), sy = y - TOP;
  if (sx < 0 || sx > PANEL_W || sy < 0 || sy > PANEL_H) return;
  const R = 92, zoom = 2.1;
  ctx.save();
  ctx.beginPath(); ctx.arc(x, y, R, 0, Math.PI * 2); ctx.clip();
  ctx.drawImage(src, sx - R / zoom, sy - R / zoom, (2 * R) / zoom, (2 * R) / zoom, x - R, y - R, 2 * R, 2 * R);
  ctx.restore();
  ctx.beginPath(); ctx.arc(x, y, R, 0, Math.PI * 2);
  ctx.strokeStyle = "#ffd166"; ctx.lineWidth = 5; ctx.stroke();
  ctx.beginPath(); ctx.arc(x, y, R + 5, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(255,255,255,0.7)"; ctx.lineWidth = 2; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + R * 0.72, y + R * 0.72); ctx.lineTo(x + R * 1.18, y + R * 1.18);
  ctx.strokeStyle = "#8a5a3b"; ctx.lineWidth = 13; ctx.lineCap = "round"; ctx.stroke();
}

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (G.mode === "playing" && !G.frozen) {
    G.timeLeft -= dt;
    if (G.timeLeft <= 0) { G.timeLeft = 0; syncHud(); gameOver(); }
    else if (Math.floor(G.timeLeft * 2) !== Math.floor((G.timeLeft + dt) * 2)) syncHud();
  }
  // Paint both pictures offscreen (the lens zooms from these).
  drawPanel(offL.getContext("2d"), scene(), "left", now);
  drawPanel(offR.getContext("2d"), scene(), "right", now);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#1d1738";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  for (const [off, x, label] of [[offL, LEFT_X, "THE PICTURE"], [offR, RIGHT_X, "THE LYING TWIN"]]) {
    roundedPanel(x);
    ctx.drawImage(off, x, TOP);
    // Lantern clock: the pictures dim as time runs low.
    if (G.mode === "playing" && G.timeLeft < 45) {
      ctx.fillStyle = `rgba(10,6,26,${(1 - G.timeLeft / 45) * 0.38})`;
      ctx.fillRect(x, TOP, PANEL_W, PANEL_H);
    }
    ctx.restore();
    ctx.strokeStyle = "rgba(255,255,255,0.35)"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.roundRect(x, TOP, PANEL_W, PANEL_H, 14); ctx.stroke();
    ctx.fillStyle = "rgba(18,13,38,0.78)";
    ctx.beginPath(); ctx.roundRect(x + 12, TOP + 10, 148, 26, 13); ctx.fill();
    ctx.fillStyle = "#ffe9b8"; ctx.font = "800 13px system-ui";
    ctx.textAlign = "center"; ctx.fillText(label, x + 86, TOP + 28);
  }
  // Found markers on both pictures.
  for (const d of G.diffs) {
    if (!G.found.has(d.key)) continue;
    marker(ctx, LEFT_X + d.x, TOP + d.y, d.r, now);
    marker(ctx, RIGHT_X + d.x, TOP + d.y, d.r, now);
    ctx.fillStyle = "#2ee6a8"; ctx.font = "900 19px system-ui"; ctx.textAlign = "center";
    ctx.fillText("✓", LEFT_X + d.x, TOP + d.y - d.r - 8);
    ctx.fillText("✓", RIGHT_X + d.x, TOP + d.y - d.r - 8);
  }
  // Firefly hint.
  if (G.hintAt && now < G.hintUntil) {
    const a = now / 300;
    for (const ox of [LEFT_X, RIGHT_X]) {
      const fx = ox + G.hintAt.x + Math.cos(a) * (G.hintAt.r + 14);
      const fy = TOP + G.hintAt.y + Math.sin(a) * (G.hintAt.r + 14);
      const glow = ctx.createRadialGradient(fx, fy, 0, fx, fy, 26);
      glow.addColorStop(0, "rgba(255,240,170,0.95)");
      glow.addColorStop(1, "rgba(255,240,170,0)");
      ctx.fillStyle = glow;
      ctx.beginPath(); ctx.arc(fx, fy, 26, 0, Math.PI * 2); ctx.fill();
      marker(ctx, ox + G.hintAt.x, TOP + G.hintAt.y, G.hintAt.r, now, "#ffd166");
    }
  }
  // Wrong-click flash.
  if (G.flash && now < G.flash.until) {
    ctx.strokeStyle = "#ff5d5d"; ctx.lineWidth = 5; ctx.lineCap = "round";
    const { x, y } = G.flash, r = 17;
    ctx.beginPath();
    ctx.moveTo(x - r, y - r); ctx.lineTo(x + r, y + r);
    ctx.moveTo(x + r, y - r); ctx.lineTo(x - r, y + r);
    ctx.stroke();
  }
  // Keyboard crosshair.
  if (G.mode === "playing") {
    const cx = LEFT_X + G.cursor.x, cy = TOP + G.cursor.y;
    ctx.strokeStyle = "rgba(255,209,102,0.9)"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx, cy, 15, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx - 22, cy); ctx.lineTo(cx - 8, cy);
    ctx.moveTo(cx + 8, cy); ctx.lineTo(cx + 22, cy);
    ctx.moveTo(cx, cy - 22); ctx.lineTo(cx, cy - 8);
    ctx.moveTo(cx, cy + 8); ctx.lineTo(cx, cy + 22);
    ctx.stroke();
  }
  // Particles.
  G.particles = G.particles.filter((p) => (p.life -= dt) > 0);
  for (const p of G.particles) {
    p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 260 * dt;
    ctx.globalAlpha = Math.max(0, p.life / 0.7);
    ctx.fillStyle = p.color;
    ctx.beginPath(); ctx.arc(p.x, p.y, 3.4, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
  drawLens();
  requestAnimationFrame(frame);
}

// Screenshot staging: ?shot=play|harbor|snow|reef freezes a mid-game
// moment with markers on found lies and several still hiding.
function stageShot(name) {
  document.body.classList.add("shot");
  const map = { play: 0, harbor: 1, snow: 2, reef: 5 };
  loadScene(map[name] ?? 0, false);
  G.frozen = true;
  G.diffs.slice(0, 3).forEach((d) => G.found.add(d.key));
  G.totalFound = 3; G.streak = 3; G.bestStreak = 3; G.score = 450;
  G.timeLeft = scene().time - 47;
  G.cursor = { x: 430, y: 250 };
  say(`Found it! +200. ${remaining()} still hiding.`);
  syncHud();
}

if (shot) stageShot(shot);
else { G.diffs = differences(scene()); G.timeLeft = scene().time; syncHud(); menu(); }
requestAnimationFrame(frame);
