// The Counterfeit Atlas — Second Copy. Menu, four modes (Normal, Blitz,
// Pursuit, and the new Daily Plate with its streak), narrowing hints,
// brass loupe, combo scoring, stars, master stamps and badges.
import { PLATES, CHAPTERS, TOTAL_DIFFS, TOTAL_STARS } from "./plates.js";
import { buildPlate, hitTest, PANEL_W, PANEL_H } from "./scenes.js";
import { drawPanel, drawRing, drawHint, drawRipple, drawCrosshair, drawMoth } from "./render.js";
import { loadState, saveState, totalStars, masterCount, gradeFor, BADGES, awardBadges } from "./state.js";
import { sfx } from "./audio.js";

const $ = (id) => document.getElementById(id);
const state = loadState();
const built = new Map();
const build = (plate) => {
  if (!built.has(plate.id)) built.set(plate.id, buildPlate(plate));
  return built.get(plate.id);
};
const todayKey = () => new Date().toISOString().slice(0, 10);
// The Daily Plate is chosen by the calendar date alone: every player on
// Earth hunts the same forgery today, and clearing it feeds the streak.
export function dailyPlate(date = new Date()) {
  const key = date.toISOString().slice(0, 10);
  let h = 0;
  for (const ch of key) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return PLATES[h % PLATES.length];
}
const CASE_NOTES = [
  "Guild note: Maren fled by water. Her copies keep the harbor lights honest and lie about everything smaller.",
  "Guild note: she sold these plates in town markets, priced as originals. The stallholders remember a moth brooch.",
  "Guild note: three winters hiding in the wilds. She painted what she saw and changed what she remembered.",
  "Guild note: night work, candlelight. Tired eyes make the lies bolder: count windows, watch the clocks.",
  "Guild note: no map shows this route. If a plate here looks impossible, that is where she actually went.",
];
const fmtTime = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

/* ---------------- menu ---------------- */
function refreshTop() {
  $("chip-stars").textContent = `★ ${totalStars(state)}/${TOTAL_STARS} stars`;
  $("chip-streak").textContent = `🔥 daily streak ${state.daily.streak}`;
  $("chip-master").textContent = `♛ ${masterCount(state)} master stamps`;
}
function buildMenu() {
  refreshTop();
  const daily = dailyPlate();
  const doneToday = !!state.daily.done[todayKey()];
  $("daily-note").textContent =
    `Today's Daily Plate: “${daily.name}” — ${daily.diffs} forgeries. ` +
    (doneToday ? `Cleared today. Streak 🔥 ${state.daily.streak} — come back tomorrow.`
               : `Clear it to feed your 🔥 ${state.daily.streak}-day streak.`);
  $("daily-btn").onclick = () => startPlate(daily, "daily");
  const hero = build(PLATES[39]);
  drawPanel($("hero-canvas").getContext("2d"), hero.plate, hero.A);
  $("badges").innerHTML = BADGES.map(([id, name, how]) =>
    `<span class="badge ${state.badges[id] ? "earned" : ""}" title="${how}">${state.badges[id] ? "🏅" : "○"} ${name}</span>`).join("");
  const wrap = $("chapters");
  wrap.innerHTML = "";
  CHAPTERS.forEach((ch, ci) => {
    const head = document.createElement("h3");
    head.className = "chapter-head";
    const inCh = PLATES.filter(p => p.chapter === ci);
    const cleared = inCh.filter(p => state.cleared[p.id]).length;
    const chStars = inCh.reduce((a, p) => a + (state.stars[p.id] || 0), 0);
    head.innerHTML = `${ch.name} <small>— ${ch.sub} · ${cleared}/${inCh.length} plates restored · ★ ${chStars}/${inCh.length * 3}</small>`;
    wrap.appendChild(head);
    const grid = document.createElement("div");
    grid.className = "cards";
    for (const plate of PLATES.filter(p => p.chapter === ci)) {
      const card = document.createElement("button");
      card.className = "card" + (plate.boss ? " boss" : "");
      const stars = state.stars[plate.id] || 0;
      card.innerHTML = `<canvas width="280" height="210"></canvas>
        <div class="cname">${plate.id}. ${plate.name}${plate.boss ? " ♛ BOSS" : ""}</div>
        <div class="cmeta">${plate.diffs} forgeries · ${"★".repeat(stars)}${"☆".repeat(3 - stars)} ${stars}/3` +
        `${state.master[plate.id] ? " · ♛ master" : ""}${plate.id === daily.id ? " · 🔥 today's daily" : ""}</div>`;
      card.onclick = () => startPlate(plate, plate.id === daily.id ? "daily" : "normal");
      grid.appendChild(card);
      const b = build(plate);
      const ctx = card.querySelector("canvas").getContext("2d");
      ctx.save(); ctx.scale(0.5, 0.5); drawPanel(ctx, plate, b.A); ctx.restore();
    }
    wrap.appendChild(grid);
  });
}

/* ---------------- play ---------------- */
let game = null;
const MODES = {
  normal: { clock: 0, findBonus: 0, missCost: 0 },
  blitz: { clock: 75, findBonus: 6, missCost: 5 },
  pursuit: { clock: 90, findBonus: 4, missCost: 6 },
  daily: { clock: 0, findBonus: 0, missCost: 0 },
};
function startPlate(plate, mode = "normal") {
  const b = build(plate);
  game = {
    plate, mode, diffs: b.diffs, A: b.A, B: b.B,
    found: new Set(), foundOrder: [], misses: 0, combo: 0, bestCombo: 0, score: 0,
    tell: b.tell, mothFound: !!state.tells?.[plate.id], blink: false, blinkShowA: false,
    hintsLeft: 9, hintsUsed: 0, hintTarget: null, hintStage: 0,
    started: performance.now(), clock: MODES[mode].clock,
    over: false, ripples: [], cross: { x: PANEL_W / 2, y: PANEL_H / 2, panel: 1 },
    loupe: false, pointer: null, maren: 55,
  };
  state.plays++; saveState(state);
  $("menu").hidden = true; $("play").hidden = false; $("win-card").hidden = true; $("loupe").hidden = true;
  $("hud-title").textContent =
    `${plate.id}. ${plate.name}${plate.boss ? " ♛ BOSS PLATE" : ""}` +
    (mode === "daily" ? ` — 🔥 Daily Plate, streak ${state.daily.streak}` : "");
  $("cap-b").textContent = "Maren's copy — ring every lie";
  $("case-note").textContent = CASE_NOTES[plate.chapter] +
    (game.mothFound ? " Her moth on this plate is already ringed." : " Her moth signature hides somewhere on this plate: ring it for +250.");
  $("blink-btn").classList.remove("active");
  $("pursuit-rail").hidden = mode !== "pursuit";
  document.querySelectorAll("#modebar [data-mode]").forEach(btn =>
    btn.classList.toggle("active", btn.dataset.mode === mode));
  $("found-list").innerHTML = "";
  updateHud(); draw();
  window.scrollTo(0, 0);
}
function elapsed() { return (performance.now() - game.started) / 1000; }
function updateHud() {
  const left = game.diffs.length - game.found.size;
  $("hud-count").textContent = `found ${game.found.size}/${game.diffs.length}`;
  $("hud-left").textContent = `${left} LEFT`;
  $("hud-score").textContent = `score ${game.score}`;
  $("hud-stars").textContent = `★ ${totalStars(state)}/${TOTAL_STARS} stars` +
    (game.mode === "daily" ? ` · 🔥 streak ${state.daily.streak}` : "");
  $("combo").textContent = game.combo > 1 ? `combo ×${Math.min(game.combo, 9)}` : "";
  $("hint-btn").textContent = `Narrowing hint (${game.hintsLeft} left)`;
  if (game.mode === "pursuit") {
    $("rail-you").style.width = `${(game.found.size / game.diffs.length) * 100}%`;
    $("rail-maren").style.left = `${game.maren}%`;
  }
}
function draw(t = 0) {
  if (!game) return;
  for (const [id, st] of [["panel-a", game.A], ["panel-b", game.B]]) {
    const ctx = $(id).getContext("2d");
    // Blink compare: hold Space or the button and the original flashes
    // over the copy, so changed details jump instead of hiding.
    const show = id === "panel-b" && game.blink && game.blinkShowA ? game.A : st;
    drawPanel(ctx, game.plate, show);
    drawMoth(ctx, game.tell.x, game.tell.y, t);
    if (game.mothFound) drawRing(ctx, game.tell.x, game.tell.y, 20, t, "M");
    game.foundOrder.forEach((did, i) => {
      const d = game.diffs[did];
      drawRing(ctx, d.x, d.y, d.r + 6, t, String(i + 1));
    });
    if (id === "panel-b" && game.blink) {
      ctx.fillStyle = "rgba(16,0,43,0.82)"; ctx.fillRect(10, 10, 252, 30);
      ctx.strokeStyle = "#ffd166"; ctx.lineWidth = 1.6; ctx.strokeRect(10, 10, 252, 30);
      ctx.fillStyle = "#ffd166"; ctx.font = "bold 15px system-ui";
      ctx.fillText(game.blinkShowA ? "BLINK: showing the original" : "BLINK: showing Maren's copy", 20, 30);
    }
    if (game.hintTarget && !game.found.has(game.hintTarget.id))
      drawHint(ctx, game.hintTarget, game.hintStage);
    for (const r of game.ripples) if (r.panel === id) drawRipple(ctx, r.x, r.y, r.age, r.good);
    if ((id === "panel-b") === (game.cross.panel === 1)) drawCrosshair(ctx, game.cross.x, game.cross.y);
  }
  if (game.loupe && game.pointer) drawLoupe();
}
function drawLoupe() {
  const loupe = $("loupe"), src = $(game.pointer.panel);
  const rect = src.getBoundingClientRect(), wrap = $("panels").getBoundingClientRect();
  loupe.hidden = false;
  loupe.style.left = `${rect.left - wrap.left + game.pointer.cx - 95}px`;
  loupe.style.top = `${rect.top - wrap.top + game.pointer.cy - 95}px`;
  const ctx = loupe.getContext("2d");
  ctx.save();
  ctx.beginPath(); ctx.arc(95, 95, 92, 0, Math.PI * 2); ctx.clip();
  ctx.fillStyle = "#10002b"; ctx.fillRect(0, 0, 190, 190);
  ctx.translate(95 - game.pointer.x * 2.6, 95 - game.pointer.y * 2.6);
  ctx.scale(2.6, 2.6);
  drawPanel(ctx, game.plate, game.pointer.panel === "panel-a" ? game.A : game.B);
  drawMoth(ctx, game.tell.x, game.tell.y);
  game.foundOrder.forEach((did, i) => { const d = game.diffs[did]; drawRing(ctx, d.x, d.y, d.r + 6, 0, String(i + 1)); });
  ctx.restore();
  ctx.fillStyle = "#ffd166"; ctx.font = "bold 13px system-ui";
  ctx.fillText("brass loupe 2.6×", 52, 176);
}
function ringAt(panelId, x, y) {
  if (!game || game.over) return;
  if (!game.mothFound && Math.hypot(game.tell.x - x, game.tell.y - y) <= 24) {
    game.mothFound = true; game.score += 250;
    (state.tells ||= {})[game.plate.id] = true;
    game.ripples.push({ panel: panelId, x, y, age: 0, good: true });
    const li = document.createElement("li");
    li.textContent = "Maren's moth signature (+250)";
    $("found-list").appendChild(li);
    sfx.badge(); saveState(state); updateHud(); draw();
    return;
  }
  const hit = hitTest(game.diffs, x, y, game.found);
  game.ripples.push({ panel: panelId, x, y, age: 0, good: !!hit });
  if (hit) {
    game.found.add(hit.id); game.foundOrder.push(hit.id);
    game.combo++; game.bestCombo = Math.max(game.bestCombo, game.combo);
    game.score += 100 * Math.min(game.combo, 9);
    state.totalFound++;
    if (game.hintTarget && game.hintTarget.id === hit.id) { game.hintTarget = null; game.hintStage = 0; }
    if (MODES[game.mode].findBonus) game.clock += MODES[game.mode].findBonus;
    if (game.mode === "pursuit") game.maren = Math.min(96, game.maren + 3);
    const li = document.createElement("li");
    li.textContent = hit.label;
    $("found-list").appendChild(li);
    sfx.find(game.combo);
    if (game.found.size === game.diffs.length) return finish(true);
  } else {
    game.misses++; game.combo = 0; game.score = Math.max(0, game.score - 40);
    state.totalMisses++;
    if (MODES[game.mode].missCost) game.clock -= MODES[game.mode].missCost;
    if (game.mode === "pursuit") game.maren = Math.max(4, game.maren - 5);
    sfx.miss();
  }
  saveState(state); updateHud(); draw();
}
function useHint() {
  if (!game || game.over || game.hintsLeft <= 0) return;
  if (!game.hintTarget || game.found.has(game.hintTarget.id)) {
    const left = game.diffs.filter(d => !game.found.has(d.id));
    if (!left.length) return;
    game.hintTarget = left[Math.floor(Math.random() * left.length)];
    game.hintStage = 0;
  }
  game.hintStage = Math.min(3, game.hintStage + 1);
  game.hintsLeft--; game.hintsUsed++;
  game.score = Math.max(0, game.score - 50);
  sfx.hint(); updateHud(); draw();
}
function finish(cleared) {
  game.over = true;
  const secs = elapsed();
  const plate = game.plate;
  let stars = 0, dailyCleared = false, newBadges = [];
  if (cleared) {
    stars = game.misses === 0 && game.hintsUsed === 0 ? 3
      : game.misses <= 3 && game.hintsUsed <= 3 ? 2 : 1;
    state.stars[plate.id] = Math.max(state.stars[plate.id] || 0, stars);
    state.cleared[plate.id] = true;
    if (!state.best[plate.id] || secs < state.best[plate.id]) state.best[plate.id] = Math.round(secs);
    if (game.misses === 0 && game.hintsUsed === 0) state.master[plate.id] = true;
    if (game.mode === "daily" && !state.daily.done[todayKey()]) {
      const yesterday = new Date(Date.now() - 864e5).toISOString().slice(0, 10);
      state.daily.streak = state.daily.last === yesterday ? state.daily.streak + 1 : 1;
      state.daily.bestStreak = Math.max(state.daily.bestStreak, state.daily.streak);
      state.daily.last = todayKey();
      state.daily.done[todayKey()] = plate.id;
      dailyCleared = true;
    }
    newBadges = awardBadges(state, plate,
      { cleared, misses: game.misses, hintsUsed: game.hintsUsed, dailyCleared });
    // Chapter I badge needs the whole chapter, checked after recording.
    if (PLATES.filter(p => p.chapter === 0).every(p => state.cleared[p.id]) && !state.badges["chapter-one"]) {
      state.badges["chapter-one"] = Date.now(); newBadges.push("chapter-one");
    }
    saveState(state);
    if (dailyCleared) sfx.daily(); else sfx.win();
    if (newBadges.length) setTimeout(() => sfx.badge(), 450);
  }
  const grade = cleared ? gradeFor(game.misses, game.hintsUsed, secs, game.diffs.length) : "—";
  const badgeNames = newBadges.map(id => BADGES.find(b => b[0] === id)?.[1]).filter(Boolean);
  const card = $("win-card");
  card.hidden = false;
  card.innerHTML = cleared
    ? `<h2>${dailyCleared ? "🔥 Daily Plate cleared!" : "Plate restored!"}</h2>
       <p><span class="grade">${grade}</span> &nbsp;${game.diffs.length} forgeries in ${fmtTime(secs)} ·
       best combo ×${Math.min(game.bestCombo, 9)} · ${game.misses} misses · ${game.hintsUsed} hints ·
       score ${game.score}</p>
       <p>${"★".repeat(stars)}${"☆".repeat(3 - stars)} ${stars}/3 on this plate ·
       ★ ${totalStars(state)}/${TOTAL_STARS} stars banked` +
       `${game.misses === 0 && game.hintsUsed === 0 ? " · ♛ MASTER STAMP earned" : ""}` +
       `${dailyCleared ? ` · 🔥 streak now ${state.daily.streak} day${state.daily.streak > 1 ? "s" : ""}` : ""}` +
       `${badgeNames.length ? ` · 🏅 new badge: ${badgeNames.join(", ")}` : ""}</p>
       <button id="win-next">Next plate →</button><button id="win-menu">All 40 plates</button>`
    : `<h2>Maren slipped away…</h2>
       <p>You ringed ${game.found.size}/${game.diffs.length} forgeries before the clock ran out.
       ${game.diffs.length - game.found.size} lies are still hiding in “${plate.name}”.</p>
       <button id="win-retry">Try again</button><button id="win-menu">All 40 plates</button>`;
  const next = PLATES[plate.id % PLATES.length];
  if ($("win-next")) $("win-next").onclick = () => startPlate(next, "normal");
  if ($("win-retry")) $("win-retry").onclick = () => startPlate(plate, game.mode);
  $("win-menu").onclick = backToMenu;
  updateHud(); draw();
}
function backToMenu() {
  game = null;
  $("play").hidden = true; $("menu").hidden = false;
  buildMenu();
}

/* ---------------- input ---------------- */
function panelPos(canvas, ev) {
  const r = canvas.getBoundingClientRect();
  return {
    x: (ev.clientX - r.left) * PANEL_W / r.width,
    y: (ev.clientY - r.top) * PANEL_H / r.height,
    cx: ev.clientX - r.left, cy: ev.clientY - r.top,
  };
}
for (const id of ["panel-a", "panel-b"]) {
  const canvas = $(id);
  canvas.addEventListener("click", (ev) => {
    const p = panelPos(canvas, ev);
    game.cross = { x: p.x, y: p.y, panel: id === "panel-b" ? 1 : 0 };
    ringAt(id, p.x, p.y);
  });
  canvas.addEventListener("mousemove", (ev) => {
    if (!game) return;
    const p = panelPos(canvas, ev);
    game.pointer = { panel: id, ...p };
    if (game.loupe) draw();
  });
  canvas.addEventListener("mouseleave", () => { if (game) { game.pointer = null; $("loupe").hidden = true; } });
}
function setBlink(on) {
  if (!game) return;
  game.blink = on; game.blinkShowA = on;
  $("blink-btn").classList.toggle("active", on);
  draw();
}
$("blink-btn").addEventListener("pointerdown", (ev) => { ev.preventDefault(); setBlink(true); });
for (const evName of ["pointerup", "pointerleave", "pointercancel"])
  $("blink-btn").addEventListener(evName, () => setBlink(false));
$("back-btn").onclick = backToMenu;
$("hint-btn").onclick = useHint;
$("loupe-btn").onclick = () => { if (game) { game.loupe = !game.loupe; $("loupe").hidden = !game.loupe; draw(); } };
document.querySelectorAll("#modebar [data-mode]").forEach(btn =>
  btn.onclick = () => game && startPlate(game.plate, btn.dataset.mode));
document.addEventListener("keydown", (ev) => {
  if (!game) return;
  const step = ev.shiftKey ? 26 : 11;
  if (ev.key === " ") { ev.preventDefault(); if (!ev.repeat) setBlink(true); return; }
  if (ev.key === "Escape") return backToMenu();
  if (ev.key === "h" || ev.key === "H") return useHint();
  if (ev.key === "m" || ev.key === "M") { game.loupe = !game.loupe; $("loupe").hidden = !game.loupe; return draw(); }
  if (ev.key === "b" || ev.key === "B") return startPlate(game.plate, "blitz");
  if (ev.key === "p" || ev.key === "P") return startPlate(game.plate, "pursuit");
  if (ev.key === "d" || ev.key === "D") return startPlate(dailyPlate(), "daily");
  if (ev.key === "Tab") { ev.preventDefault(); game.cross.panel = 1 - game.cross.panel; return draw(); }
  if (ev.key === "Enter") return ringAt(game.cross.panel ? "panel-b" : "panel-a", game.cross.x, game.cross.y);
  const moves = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] };
  if (moves[ev.key]) {
    ev.preventDefault();
    game.cross.x = Math.max(8, Math.min(PANEL_W - 8, game.cross.x + moves[ev.key][0]));
    game.cross.y = Math.max(8, Math.min(PANEL_H - 8, game.cross.y + moves[ev.key][1]));
    draw();
  }
});

document.addEventListener("keyup", (ev) => {
  if (ev.key === " " && game) { ev.preventDefault(); setBlink(false); }
});

/* ---------------- clock loop ---------------- */
let lastTick = performance.now();
function loop(now) {
  requestAnimationFrame(loop);
  if (!game || game.over) return;
  const dt = (now - lastTick) / 1000; lastTick = now;
  let dirty = false;
  for (const r of game.ripples) { r.age += dt; dirty = true; }
  game.ripples = game.ripples.filter(r => r.age < 0.55);
  if (MODES[game.mode].clock) {
    game.clock -= dt; dirty = true;
    const label = game.mode === "pursuit" ? "Maren escapes in " : "Blitz ";
    $("hud-clock").textContent = `⏱ ${label}${fmtTime(Math.max(0, game.clock))}`;
    if (game.clock <= 0) return finish(false);
  } else {
    $("hud-clock").textContent = `⏱ ${fmtTime(elapsed())}` +
      (game.mode === "daily" ? ` · 🔥 streak ${state.daily.streak}` : "");
  }
  if (game.blink) {
    const phase = Math.floor(now / 420) % 2 === 0;
    if (phase !== game.blinkShowA) { game.blinkShowA = phase; dirty = true; }
  }
  if (dirty || game.found.size || game.blink) draw(now / 1000);
}
requestAnimationFrame(loop);

buildMenu();
// Test/screenshot handle: real state, real click path, nothing faked.
window.__atlas = { PLATES, CHAPTERS, TOTAL_DIFFS, TOTAL_STARS, build, startPlate,
  dailyPlate, get game() { return game; }, get state() { return state; }, ringAt, useHint, setBlink };
