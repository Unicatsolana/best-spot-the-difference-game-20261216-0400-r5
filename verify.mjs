// Programmatic proof for e5: every declared forgery is built, differs
// between panels (no ghosts), sits inside the panel, is click-detectable,
// and is spaced from its neighbours. Run: node verify.mjs
import { PLATES, CHAPTERS, TOTAL_DIFFS, TOTAL_STARS } from "./game/js/plates.js";
import { buildPlate, hitTest, minPairDistance, PANEL_W, PANEL_H } from "./game/js/scenes.js";
import { PROP_KINDS } from "./game/js/props.js";

let total = 0, ghosts = 0, clickFail = 0, outOfPanel = 0, minDist = Infinity;
let tellTooClose = 0, minTellDist = Infinity, minUniqueKinds = Infinity;
const types = {}, perChapter = [0, 0, 0, 0, 0], counts = [];
const ids = new Set();
for (const plate of PLATES) {
  if (ids.has(plate.id)) throw new Error("duplicate plate id " + plate.id);
  ids.add(plate.id);
  const { diffs, A, B, tell } = buildPlate(plate);
  minUniqueKinds = Math.min(minUniqueKinds, new Set(A.elements.map(e => e.kind)).size);
  for (const d of diffs) {
    const td = Math.hypot(d.x - tell.x, d.y - tell.y);
    minTellDist = Math.min(minTellDist, td);
    if (td < 58) tellTooClose++;
  }
  counts.push(diffs.length);
  perChapter[plate.chapter] += diffs.length;
  total += diffs.length;
  if (diffs.length !== plate.diffs)
    throw new Error(`plate ${plate.id} built ${diffs.length} != declared ${plate.diffs}`);
  if (JSON.stringify(A) === JSON.stringify(B))
    throw new Error(`plate ${plate.id} panels identical`);
  minDist = Math.min(minDist, minPairDistance(diffs));
  const found = new Set();
  for (const d of diffs) {
    types[d.type] = (types[d.type] || 0) + 1;
    if (d.a === d.b) ghosts++;
    if (d.x < 0 || d.x > PANEL_W || d.y < 0 || d.y > PANEL_H) outOfPanel++;
    // Click exactly on the forgery, then again with earlier ones found:
    // detection must keep working as the plate empties.
    if (!hitTest(diffs, d.x, d.y, new Set())) clickFail++;
    const hit = hitTest(diffs, d.x, d.y, found);
    if (!hit) clickFail++; else found.add(hit.id);
  }
  if (found.size !== diffs.length)
    throw new Error(`plate ${plate.id}: click-through found ${found.size}/${diffs.length}`);
}
const woven = (types.detail || 0) + (types.string || 0) + (types.shadow || 0) +
  (types.sky || 0) + (types.reflect || 0);
console.log(JSON.stringify({
  plates: PLATES.length, chapters: CHAPTERS.length,
  chapterPlates: CHAPTERS.map((_, i) => PLATES.filter(p => p.chapter === i).length),
  totalDiffs: total, declaredDiffs: TOTAL_DIFFS, stars: TOTAL_STARS,
  perPlateMin: Math.min(...counts), perPlateMax: Math.max(...counts),
  bossPlates: PLATES.filter(p => p.boss).map(p => p.diffs),
  perChapterDiffs: perChapter, propKinds: PROP_KINDS.length,
  ghosts, clickFail, outOfPanel, minPairDistancePx: +minDist.toFixed(1),
  woven, wovenPct: +(100 * woven / total).toFixed(1), types,
  mothTells: PLATES.length, tellTooClose, minTellDistPx: +minTellDist.toFixed(1), minUniqueKindsPerPlate: minUniqueKinds,
}, null, 1));
if (ghosts || clickFail || outOfPanel || tellTooClose || total !== TOTAL_DIFFS) process.exit(1);
console.log("VERIFY OK");
