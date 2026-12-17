// Panel painting: sky, sun, hills, water, garland string and props are all
// composed on canvas each frame from plate data — no image assets at all.
import { drawProp, PALETTE } from "./props.js";
import { PANEL_W, PANEL_H } from "./scenes.js";
import { mulberry32 } from "./rng.js";

function skyAndLand(ctx, plate, st) {
  const g = ctx.createLinearGradient(0, 0, 0, PANEL_H);
  g.addColorStop(0, plate.sky[0]); g.addColorStop(0.62, plate.sky[1]);
  g.addColorStop(0.63, plate.ground); g.addColorStop(1, plate.ground);
  ctx.fillStyle = g; ctx.fillRect(0, 0, PANEL_W, PANEL_H);
  // stars (deterministic positions, count is a forgery target)
  const rng = mulberry32(plate.seed * 7 + 3);
  ctx.fillStyle = "rgba(255,255,255,0.85)";
  for (let i = 0; i < st.sky.stars; i++) {
    const x = rng() * PANEL_W, y = rng() * 150, r = 0.8 + rng() * 1.6;
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  }
  // sun with countable rays
  const { sunX, sunY, rays } = st.sky;
  ctx.strokeStyle = "rgba(255,209,102,0.9)"; ctx.lineWidth = 4; ctx.lineCap = "round";
  for (let i = 0; i < rays; i++) {
    const a = (i / rays) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(sunX + Math.cos(a) * 30, sunY + Math.sin(a) * 30);
    ctx.lineTo(sunX + Math.cos(a) * 44, sunY + Math.sin(a) * 44);
    ctx.stroke();
  }
  const glow = ctx.createRadialGradient(sunX, sunY, 8, sunX, sunY, 118);
  glow.addColorStop(0, "rgba(255,214,120,0.55)"); glow.addColorStop(1, "rgba(255,214,120,0)");
  ctx.fillStyle = glow; ctx.fillRect(sunX - 118, sunY - 118, 236, 236);
  ctx.fillStyle = "#ffd166"; ctx.beginPath(); ctx.arc(sunX, sunY, 26, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = "rgba(20,16,40,0.35)"; ctx.lineWidth = 2; ctx.stroke();
  // clouds
  for (const cl of st.sky.clouds) {
    if (!cl.s) continue;
    ctx.fillStyle = "rgba(70,60,110,0.20)";
    ctx.beginPath(); ctx.ellipse(cl.x, cl.y + cl.s * 0.34, cl.s * 1.05, cl.s * 0.3, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.88)";
    for (const [dx, dy, r] of [[0, 0, 1], [-0.8, 0.18, 0.72], [0.8, 0.18, 0.72], [0.25, -0.3, 0.66]]) {
      ctx.beginPath(); ctx.arc(cl.x + dx * cl.s, cl.y + dy * cl.s * 0.5, cl.s * 0.42 * r, 0, Math.PI * 2); ctx.fill();
    }
  }
  // birds
  ctx.strokeStyle = "rgba(20,16,40,0.75)"; ctx.lineWidth = 2.4;
  for (let i = 0; i < st.sky.birds; i++) {
    const x = 400 + i * 26, y = 44 + (i % 3) * 14;
    ctx.beginPath();
    ctx.moveTo(x - 9, y); ctx.quadraticCurveTo(x - 3, y - 6, x, y);
    ctx.quadraticCurveTo(x + 3, y - 6, x + 9, y); ctx.stroke();
  }
  // rolling hills
  for (const [base, amp, alpha] of [[252, 34, 0.18], [292, 26, 0.26]]) {
    ctx.fillStyle = `rgba(10,20,30,${alpha})`;
    ctx.beginPath(); ctx.moveTo(0, PANEL_H);
    for (let x = 0; x <= PANEL_W; x += 28)
      ctx.lineTo(x, base + Math.sin((x + plate.seed) * 0.011) * amp);
    ctx.lineTo(PANEL_W, PANEL_H); ctx.closePath(); ctx.fill();
  }
  if (plate.water) {
    const wg = ctx.createLinearGradient(0, 356, 0, PANEL_H);
    wg.addColorStop(0, "rgba(72,202,228,0.55)"); wg.addColorStop(1, "rgba(2,62,138,0.75)");
    ctx.fillStyle = wg; ctx.fillRect(0, 356, PANEL_W, PANEL_H - 356);
    // reflection streaks in the plate's reflection color (a forgery target)
    ctx.strokeStyle = PALETTE[st.reflect % PALETTE.length];
    ctx.globalAlpha = 0.75; ctx.lineWidth = 3; ctx.lineCap = "round";
    const rr = mulberry32(plate.seed * 13 + 5);
    for (let i = 0; i < 16; i++) {
      const y = 366 + rr() * 44, x = rr() * PANEL_W, len = 18 + rr() * 44;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + len, y); ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }
  // ground texture flecks
  const gr = mulberry32(plate.seed * 29 + 1);
  ctx.fillStyle = "rgba(255,255,255,0.14)";
  for (let i = 0; i < 90; i++) {
    ctx.beginPath(); ctx.arc(gr() * PANEL_W, 268 + gr() * 146, 1 + gr() * 2, 0, Math.PI * 2); ctx.fill();
  }
}

function garland(ctx, plate, st) {
  ctx.strokeStyle = "rgba(20,16,40,0.6)"; ctx.lineWidth = 2;
  ctx.beginPath();
  st.garland.forEach((g, i) => i ? ctx.lineTo(g.x, g.y) : ctx.moveTo(g.x, g.y));
  ctx.stroke();
  for (const g of st.garland) {
    const col = PALETTE[g.c % PALETTE.length];
    ctx.fillStyle = col; ctx.strokeStyle = "rgba(20,16,40,0.5)"; ctx.lineWidth = 1.4;
    ctx.beginPath();
    if (plate.string === "lantern" || g.shape === 1) {
      ctx.ellipse(g.x, g.y + 13, 8, 11, 0, 0, Math.PI * 2);
    } else if (plate.string === "bulb" || g.shape === 2) {
      ctx.arc(g.x, g.y + 11, 7, 0, Math.PI * 2);
    } else if (plate.string === "bell") {
      ctx.moveTo(g.x - 8, g.y + 20); ctx.lineTo(g.x, g.y + 2); ctx.lineTo(g.x + 8, g.y + 20); ctx.closePath();
    } else if (plate.string === "kite") {
      ctx.moveTo(g.x, g.y + 1); ctx.lineTo(g.x + 9, g.y + 12); ctx.lineTo(g.x, g.y + 24); ctx.lineTo(g.x - 9, g.y + 12); ctx.closePath();
    } else {
      ctx.moveTo(g.x - 9, g.y + 2); ctx.lineTo(g.x + 9, g.y + 2); ctx.lineTo(g.x, g.y + 22); ctx.closePath();
    }
    ctx.fill(); ctx.stroke();
  }
}

// Distant skyline: rooftops, pines and ridge silhouettes seeded by the
// plate, identical in both panels. e4 had a hard horizon band and props
// floating on it; this layer puts the scene somewhere.
function backdrop(ctx, plate) {
  const rng = mulberry32(plate.seed * 17 + 11);
  ctx.save();
  ctx.fillStyle = "rgba(16,12,44,0.34)";
  ctx.beginPath(); ctx.moveTo(0, 272);
  for (let x = 0; x <= PANEL_W; x += 40)
    ctx.lineTo(x, 236 + Math.sin((x + plate.seed * 3) * 0.014) * 22 - rng() * 10);
  ctx.lineTo(PANEL_W, 272); ctx.closePath(); ctx.fill();
  let x = -10;
  while (x < PANEL_W + 10) {
    const w = 34 + rng() * 46, h = 30 + rng() * 58, base = 274;
    ctx.fillStyle = "rgba(16,12,44,0.42)";
    if (rng() < 0.45) { // pine
      ctx.beginPath();
      ctx.moveTo(x, base); ctx.lineTo(x + w / 2, base - h - 26); ctx.lineTo(x + w, base);
      ctx.closePath(); ctx.fill();
    } else { // rooftop with a lit window or two
      ctx.fillRect(x, base - h, w, h);
      ctx.beginPath();
      ctx.moveTo(x - 4, base - h); ctx.lineTo(x + w / 2, base - h - 18); ctx.lineTo(x + w + 4, base - h);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = "rgba(255,230,140,0.75)";
      for (let i = 0; i < 3; i++)
        if (rng() < 0.7) ctx.fillRect(x + 6 + rng() * (w - 14), base - h + 8 + rng() * (h - 18), 4, 6);
    }
    x += w + 6 + rng() * 22;
  }
  // haze where skyline meets ground
  const hz = ctx.createLinearGradient(0, 238, 0, 292);
  hz.addColorStop(0, "rgba(255,240,214,0)"); hz.addColorStop(0.6, "rgba(255,240,214,0.16)");
  hz.addColorStop(1, "rgba(255,240,214,0)");
  ctx.fillStyle = hz; ctx.fillRect(0, 238, PANEL_W, 54);
  // worn path of light down the middle ground
  ctx.fillStyle = "rgba(255,244,214,0.10)";
  ctx.beginPath();
  ctx.moveTo(PANEL_W * 0.40, 272); ctx.lineTo(PANEL_W * 0.60, 272);
  ctx.lineTo(PANEL_W * 0.78, PANEL_H); ctx.lineTo(PANEL_W * 0.22, PANEL_H);
  ctx.closePath(); ctx.fill();
  ctx.restore();
}

// Dark foreground framing in the lower corners, same in both panels.
function foreground(ctx, plate) {
  const rng = mulberry32(plate.seed * 23 + 5);
  ctx.save(); ctx.fillStyle = "rgba(10,8,32,0.5)";
  for (const side of [0, 1]) {
    const cx = side ? PANEL_W + 6 : -6;
    for (let i = 0; i < 7; i++) {
      const r = 20 + rng() * 34;
      ctx.beginPath();
      ctx.ellipse(cx + (side ? -1 : 1) * rng() * 46, PANEL_H - rng() * 30, r, r * 0.55, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

export function drawPanel(ctx, plate, st) {
  ctx.save();
  ctx.beginPath(); ctx.rect(0, 0, PANEL_W, PANEL_H); ctx.clip();
  skyAndLand(ctx, plate, st);
  backdrop(ctx, plate);
  garland(ctx, plate, st);
  // Depth grading without canvas filters (they crawl in software
  // rendering): draw back rows, wash them toward the sky, then front rows.
  const back = st.elements.filter(el => el.y < 280);
  const front = st.elements.filter(el => el.y >= 280);
  for (const el of back) drawProp(ctx, el);
  const wash = ctx.createLinearGradient(0, 120, 0, 300);
  wash.addColorStop(0, "rgba(214,224,255,0.20)");
  wash.addColorStop(1, "rgba(214,224,255,0)");
  ctx.fillStyle = wash; ctx.fillRect(0, 120, PANEL_W, 180);
  for (const el of front) drawProp(ctx, el);
  foreground(ctx, plate);
  // paper grain over the whole plate
  const gr = mulberry32(plate.seed * 31 + 2);
  ctx.fillStyle = "rgba(255,250,235,0.05)";
  for (let i = 0; i < 150; i++) ctx.fillRect(gr() * PANEL_W, gr() * PANEL_H, 1.6, 1.6);
  ctx.fillStyle = "rgba(10,6,30,0.05)";
  for (let i = 0; i < 110; i++) ctx.fillRect(gr() * PANEL_W, gr() * PANEL_H, 1.6, 1.6);
  // painterly vignette + grain so props sit inside one illustration
  const v = ctx.createRadialGradient(PANEL_W / 2, PANEL_H / 2, PANEL_H * 0.42, PANEL_W / 2, PANEL_H / 2, PANEL_H * 0.95);
  v.addColorStop(0, "rgba(0,0,0,0)"); v.addColorStop(1, "rgba(10,6,30,0.30)");
  ctx.fillStyle = v; ctx.fillRect(0, 0, PANEL_W, PANEL_H);
  ctx.restore();
}

export function drawMoth(ctx, x, y, t = 0) {
  ctx.save(); ctx.translate(x, y);
  const flap = 0.55 + Math.sin(t * 6) * 0.18;
  ctx.fillStyle = "rgba(255,209,102,0.92)"; ctx.strokeStyle = "rgba(20,16,40,0.6)"; ctx.lineWidth = 1.2;
  for (const dir of [-1, 1]) {
    ctx.beginPath();
    ctx.ellipse(dir * 8, -3, 9 * flap + 3, 6, dir * -0.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(dir * 6, 5, 6 * flap + 2, 4.4, dir * 0.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  }
  ctx.fillStyle = "#3c096c";
  ctx.beginPath(); ctx.ellipse(0, 0, 3, 8, 0, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

export function drawRing(ctx, x, y, r, t = 0, label = "") {
  ctx.save();
  ctx.strokeStyle = "#ff2e63"; ctx.lineWidth = 3.4;
  ctx.setLineDash([]);
  ctx.beginPath(); ctx.arc(x, y, r + Math.sin(t * 4) * 1.2, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = "rgba(255,255,255,0.9)"; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.arc(x, y, r + 3.4, 0, Math.PI * 2); ctx.stroke();
  if (label) {
    const bx = x + r * 0.72, by = y - r * 0.72;
    ctx.fillStyle = "#ff2e63"; ctx.beginPath(); ctx.arc(bx, by, 10, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#fff"; ctx.lineWidth = 1.6; ctx.stroke();
    ctx.fillStyle = "#fff"; ctx.font = "bold 11px system-ui";
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText(label, bx, by + 0.5);
  }
  ctx.restore();
}

// Narrowing hint: stage 1 region box, stage 2 closing circle, stage 3 ring.
export function drawHint(ctx, diff, stage) {
  ctx.save();
  ctx.strokeStyle = "#ffd166"; ctx.lineWidth = 3; ctx.setLineDash([8, 6]);
  if (stage === 1) {
    const w = PANEL_W / 2, h = PANEL_H / 2;
    const x = diff.x < w ? 6 : w, y = diff.y < h ? 6 : h;
    ctx.strokeRect(x, y, w - 12, h - 12);
    ctx.setLineDash([]); ctx.fillStyle = "#ffd166";
    ctx.font = "bold 15px system-ui"; ctx.fillText("hint 1/3", x + 12, y + 24);
  } else if (stage === 2) {
    ctx.beginPath(); ctx.arc(diff.x, diff.y, 92, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]); ctx.fillStyle = "#ffd166";
    ctx.font = "bold 15px system-ui"; ctx.fillText("hint 2/3", diff.x - 26, diff.y - 100);
  } else if (stage >= 3) {
    ctx.setLineDash([]); drawRing(ctx, diff.x, diff.y, diff.r + 8);
    ctx.fillStyle = "#ffd166"; ctx.font = "bold 15px system-ui";
    ctx.fillText("hint 3/3", diff.x - 26, diff.y - diff.r - 16);
  }
  ctx.restore();
}

export function drawRipple(ctx, x, y, age, good) {
  ctx.save();
  ctx.globalAlpha = Math.max(0, 1 - age * 2.2);
  ctx.strokeStyle = good ? "#06d6a0" : "#ef476f"; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(x, y, 8 + age * 52, 0, Math.PI * 2); ctx.stroke();
  if (!good) {
    ctx.beginPath();
    ctx.moveTo(x - 9, y - 9); ctx.lineTo(x + 9, y + 9);
    ctx.moveTo(x + 9, y - 9); ctx.lineTo(x - 9, y + 9); ctx.stroke();
  }
  ctx.restore();
}

export function drawCrosshair(ctx, x, y) {
  ctx.save();
  ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 2;
  ctx.shadowColor = "rgba(0,0,0,0.7)"; ctx.shadowBlur = 4;
  ctx.beginPath(); ctx.arc(x, y, 15, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x - 22, y); ctx.lineTo(x - 7, y); ctx.moveTo(x + 7, y); ctx.lineTo(x + 22, y);
  ctx.moveTo(x, y - 22); ctx.lineTo(x, y - 7); ctx.moveTo(x, y + 7); ctx.lineTo(x, y + 22);
  ctx.stroke(); ctx.restore();
}
