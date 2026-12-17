// Plate builder. Every plate is composed from data, then Maren's copy is
// made by applying N recorded mutations to a clone. Each mutation carries
// its before/after descriptor, so a test can prove no forgery is a ghost:
// descriptor A must differ from descriptor B, and a click at (x,y) must hit.
import { mulberry32, shuffle, pick, range, int } from "./rng.js";
import { BIOMES, PROPS, PALETTE } from "./props.js";

export const PANEL_W = 560, PANEL_H = 420;
const clone = (o) => JSON.parse(JSON.stringify(o));
const desc = (o) => JSON.stringify(o);

// Depth classes: landmarks form the skyline at the back, small objects sit
// in front. e4 dealt every kind into every row, so an owl, a rocket and an
// hourglass stood in one grid at one size and the plate read as stickers.
const BACK = new Set(["building", "tower", "windmill", "wheel", "tree", "pine", "palm", "rocket"]);
const FRONT = new Set(["cat", "owl", "flower", "mushroom", "pumpkin", "shell", "starfish",
  "barrel", "crate", "vase", "crystal", "rock", "books", "anvil", "cauldron", "hourglass", "buoy", "anchor"]);
const depthRank = (kind) => BACK.has(PROPS[kind].shape) ? 0 : FRONT.has(PROPS[kind].shape) ? 2 : 1;

function compose(plate, rng) {
  const pool = shuffle(rng, [...new Set([...BIOMES[plate.biome],
    "flower", "cat", "rock", "crystal", "lamp", "signpost", "bell", "owl"])]);
  pool.sort((a, b) => depthRank(a) - depthRank(b));
  // Smaller props than e4 (was up to 122px) with staggered columns, so each
  // object has air around it and rows overlap like a scene, not a grid.
  const rows = [
    { y: 178, s: [48, 60], cols: 6, off: 0 },
    { y: 244, s: [58, 74], cols: 6, off: 34 },
    { y: 314, s: [70, 90], cols: 6, off: -18 },
    { y: 394, s: [84, 106], cols: 6, off: 26 },
  ];
  const elements = [];
  let ki = 0;
  for (const row of rows) {
    for (let i = 0; i < row.cols; i++) {
      const kind = pool[ki++ % pool.length];
      elements.push({
        id: elements.length, kind,
        x: Math.round(52 + row.off + i * ((PANEL_W - 110) / (row.cols - 1)) + range(rng, -15, 15)),
        y: Math.round(row.y + range(rng, -8, 8)),
        s: Math.round(range(rng, row.s[0], row.s[1])),
        c: int(rng, 0, PALETTE.length - 1),
        d: int(rng, 1, 4), flip: rng() < 0.3,
        lit: rng() < 0.65, shadow: rng() < 0.5 ? -1 : 1,
      });
    }
  }
  for (const el of elements) el.x = Math.max(38, Math.min(PANEL_W - 38, el.x));
  const garland = [];
  for (let i = 0; i < 11; i++) {
    const t = i / 10;
    garland.push({
      id: i, x: Math.round(34 + t * (PANEL_W - 68)),
      y: Math.round(30 + Math.sin(t * Math.PI) * 26),
      c: int(rng, 0, PALETTE.length - 1), shape: int(rng, 0, 2),
    });
  }
  const sunX = int(rng, 80, 480);
  const sky = {
    sunX, sunY: int(rng, 54, 92), rays: int(rng, 6, 9),
    // Clouds keep clear of the sun; e4 hid the sun behind a white blob.
    clouds: Array.from({ length: 3 }, () => {
      let x = int(rng, 60, 500);
      if (Math.abs(x - sunX) < 120) x = sunX < 280 ? x + 190 : x - 190;
      return { x: Math.max(50, Math.min(510, x)), y: int(rng, 38, 104), s: int(rng, 22, 38) };
    }),
    birds: int(rng, 3, 6), stars: int(rng, 14, 26),
  };
  return { elements, garland, sky, reflect: int(rng, 0, PALETTE.length - 1) };
}

// Candidate mutations. Each knows how to change copy B and how to describe
// both sides; selection later enforces spacing between forgery targets.
function candidates(plate, A, rng) {
  const out = [];
  const els = shuffle(rng, A.elements);
  const label = (el) => PROPS[el.kind].label;
  const add = (type, x, y, r, text, a, b, apply) =>
    out.push({ type, x: Math.round(x), y: Math.round(y), r, label: text, a: desc(a), b: desc(b), apply });

  for (const el of els) {
    const cy = el.y - el.s * 0.45;
    add("detail", el.x, cy, 30,
      el.d >= 3 ? `one detail vanished from ${label(el)}` : `an extra detail appeared on ${label(el)}`,
      { id: el.id, d: el.d }, { id: el.id, d: el.d >= 3 ? el.d - 2 : el.d + 2 },
      (B) => { const t = B.elements.find(e => e.id === el.id); t.d = el.d >= 3 ? el.d - 2 : el.d + 2; });
    add("recolor", el.x, cy, 30, `${label(el)} changed color`,
      { id: el.id, c: el.c }, { id: el.id, c: (el.c + 5) % PALETTE.length },
      (B) => { B.elements.find(e => e.id === el.id).c = (el.c + 5) % PALETTE.length; });
    add("vanish", el.x, cy, 32, `${label(el)} is missing from the copy`,
      { id: el.id, kind: el.kind, present: true }, { id: el.id, present: false },
      (B) => { B.elements = B.elements.filter(e => e.id !== el.id); });
    add("shadow", el.x + el.shadow * el.s * 0.3, el.y + 2, 28,
      `the shadow of ${label(el)} points the wrong way`,
      { id: el.id, shadow: el.shadow }, { id: el.id, shadow: -el.shadow },
      (B) => { B.elements.find(e => e.id === el.id).shadow = -el.shadow; });
    add("lit", el.x, el.y - el.s * 0.62, 26,
      el.lit ? `a light on ${label(el)} went dark` : `a light on ${label(el)} was lit`,
      { id: el.id, lit: el.lit }, { id: el.id, lit: !el.lit },
      (B) => { B.elements.find(e => e.id === el.id).lit = !el.lit; });
    add("shift", el.x, cy, 32, `${label(el)} moved`,
      { id: el.id, x: el.x }, { id: el.id, x: el.x + (el.x < PANEL_W / 2 ? 30 : -30) },
      (B) => { B.elements.find(e => e.id === el.id).x = el.x + (el.x < PANEL_W / 2 ? 30 : -30); });
    add("flip", el.x, cy, 30, `${label(el)} was mirrored`,
      { id: el.id, flip: el.flip }, { id: el.id, flip: !el.flip },
      (B) => { const t = B.elements.find(e => e.id === el.id); t.flip = !el.flip; });
    add("resize", el.x, cy, 32, `${label(el)} changed size`,
      { id: el.id, s: el.s }, { id: el.id, s: Math.round(el.s * 1.38) },
      (B) => { B.elements.find(e => e.id === el.id).s = Math.round(el.s * 1.38); });
  }
  // Extra props that exist only in Maren's copy, tucked between real ones.
  for (let i = 0; i < 6; i++) {
    const kind = pick(rng, BIOMES[plate.biome]);
    const el = { id: 100 + i, kind, x: int(rng, 60, 500), y: pick(rng, [205, 278, 352]),
      s: int(rng, 46, 74), c: int(rng, 0, PALETTE.length - 1), d: int(rng, 1, 3),
      flip: false, lit: true, shadow: 1 };
    add("extra", el.x, el.y - el.s * 0.45, 30, `${PROPS[kind].label} was added to the copy`,
      { id: el.id, present: false }, { id: el.id, kind, present: true },
      (B) => { B.elements.push(clone(el)); });
  }
  for (const g of shuffle(rng, A.garland)) {
    add("string", g.x, g.y + 8, 24, `one ${plate.string} on the string was swapped`,
      { garland: g.id, c: g.c, shape: g.shape },
      { garland: g.id, c: (g.c + 4) % PALETTE.length, shape: (g.shape + 1) % 3 },
      (B) => { const t = B.garland.find(v => v.id === g.id); t.c = (g.c + 4) % PALETTE.length; t.shape = (g.shape + 1) % 3; });
  }
  add("sky", A.sky.sunX, A.sky.sunY, 34, "the sun lost two rays",
    { rays: A.sky.rays }, { rays: A.sky.rays - 2 },
    (B) => { B.sky.rays = A.sky.rays - 2; });
  A.sky.clouds.forEach((cl, i) => {
    add("sky", cl.x, cl.y, 34, "a cloud drifted away in the copy",
      { cloud: i, s: cl.s }, { cloud: i, s: 0 },
      (B) => { B.sky.clouds[i].s = 0; });
  });
  add("sky", 470, 58, 30, "the flock changed size",
    { birds: A.sky.birds }, { birds: A.sky.birds + 2 },
    (B) => { B.sky.birds = A.sky.birds + 2; });
  add("sky", 84, 52, 30, "new stars were pricked into the copy",
    { stars: A.sky.stars }, { stars: A.sky.stars + 9 },
    (B) => { B.sky.stars = A.sky.stars + 9; });
  if (plate.water) {
    add("reflect", 280, 398, 36, "the reflection in the water changed color",
      { reflect: A.reflect }, { reflect: (A.reflect + 6) % PALETTE.length },
      (B) => { B.reflect = (A.reflect + 6) % PALETTE.length; });
  }
  return out;
}

// Type rotation keeps every plate mixed: woven detail, shadow, string and
// sky lies alongside plain vanish/recolor, never one trick repeated.
const ROTATION = ["detail", "string", "shadow", "recolor", "sky", "vanish",
  "detail", "lit", "extra", "string", "shadow", "flip", "detail", "recolor",
  "shift", "string", "resize", "reflect", "detail", "vanish", "shadow", "extra",
  "lit", "detail"];

export function buildPlate(plate) {
  const rng = mulberry32(plate.seed);
  const A = compose(plate, rng);
  const pool = candidates(plate, A, rng);
  const byType = {};
  for (const c of pool) (byType[c.type] ||= []).push(c);
  for (const t in byType) byType[t] = shuffle(rng, byType[t]);

  const chosen = [], usedTargets = new Set();
  const targetKey = (c) => { try { const a = JSON.parse(c.a); return a.id ?? a.garland ?? c.type + c.x; } catch { return c.x; } };
  const tryPick = (type, minDist) => {
    for (const c of byType[type] || []) {
      if (usedTargets.has(targetKey(c))) continue;
      if (c.x < 22 || c.x > PANEL_W - 22 || c.y < 18 || c.y > PANEL_H - 12) continue;
      if (chosen.some(o => Math.hypot(o.x - c.x, o.y - c.y) < minDist)) continue;
      chosen.push(c); usedTargets.add(targetKey(c)); return true;
    }
    return false;
  };
  for (const minDist of [46, 40, 34, 28]) {
    let i = 0;
    while (chosen.length < plate.diffs && i < ROTATION.length * 3) {
      tryPick(ROTATION[i % ROTATION.length], minDist);
      i++;
    }
    if (chosen.length >= plate.diffs) break;
  }
  // Last resort: any remaining candidate, still spacing-checked at 24px.
  if (chosen.length < plate.diffs) {
    for (const c of shuffle(rng, pool)) {
      if (chosen.length >= plate.diffs) break;
      if (usedTargets.has(targetKey(c))) continue;
      if (chosen.some(o => Math.hypot(o.x - c.x, o.y - c.y) < 24)) continue;
      chosen.push(c); usedTargets.add(targetKey(c));
    }
  }
  const B = clone(A);
  const diffs = chosen.map((c, i) => {
    c.apply(B);
    return { id: i, type: c.type, x: c.x, y: c.y, r: c.r, label: c.label, a: c.a, b: c.b };
  });
  B.elements.sort((p, q) => p.y - q.y);
  A.elements.sort((p, q) => p.y - q.y);
  // Maren's moth: her signature, painted identically into both panels.
  // Not a forgery. Ringing it pays a bonus once per plate. It sits at
  // least 58px from every forgery so a moth click never steals a ring.
  const trng = mulberry32(plate.seed * 41 + 7);
  let tell = { x: 60, y: 120 };
  for (let i = 0; i < 200; i++) {
    const cand = { x: int(trng, 44, PANEL_W - 44), y: int(trng, 96, PANEL_H - 40) };
    if (diffs.every(d => Math.hypot(d.x - cand.x, d.y - cand.y) >= 58)) { tell = cand; break; }
    if (i === 199) tell = cand;
  }
  return { plate, A, B, diffs, tell };
}

// Click detection shared by the game and the test suite: nearest unfound
// forgery whose ring contains the point (with a forgiving minimum radius).
export function hitTest(diffs, x, y, found = new Set()) {
  let best = null, bestD = Infinity;
  for (const d of diffs) {
    if (found.has(d.id)) continue;
    const dist = Math.hypot(d.x - x, d.y - y);
    if (dist <= Math.max(d.r, 27) && dist < bestD) { best = d; bestD = dist; }
  }
  return best;
}
export function minPairDistance(diffs) {
  let m = Infinity;
  for (let i = 0; i < diffs.length; i++)
    for (let j = i + 1; j < diffs.length; j++)
      m = Math.min(m, Math.hypot(diffs[i].x - diffs[j].x, diffs[i].y - diffs[j].y));
  return m;
}
