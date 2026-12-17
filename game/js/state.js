// Saved progress: stars, best times, master stamps, daily streak, badges.
// Everything persists in localStorage; nothing leaves the browser.
const KEY = "counterfeit-atlas-second-copy-v1";
const blank = () => ({
  stars: {}, best: {}, master: {}, cleared: {},
  daily: { last: "", streak: 0, bestStreak: 0, done: {} },
  badges: {}, tells: {}, totalFound: 0, totalMisses: 0, plays: 0,
});
export function loadState() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return blank();
    return Object.assign(blank(), JSON.parse(raw));
  } catch { return blank(); }
}
export function saveState(s) {
  try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* private mode */ }
}
export const totalStars = (s) => Object.values(s.stars).reduce((a, b) => a + b, 0);
export const clearedCount = (s) => Object.keys(s.cleared).length;
export const masterCount = (s) => Object.keys(s.master).length;

// Accuracy grade shown on the win card: S is a flawless, hintless ring-out.
export function gradeFor(misses, hintsUsed, seconds, diffs) {
  const score = 100 - misses * 6 - hintsUsed * 4 - Math.max(0, seconds - diffs * 9) * 0.15;
  if (misses === 0 && hintsUsed === 0) return "S";
  if (score >= 88) return "A";
  if (score >= 72) return "B";
  if (score >= 55) return "C";
  return "D";
}

// Twelve badges, earned from real play and shown on the atlas menu.
export const BADGES = [
  ["first-ring", "First Ring", "Ring your first forgery"],
  ["sharp-eye", "Sharp Eye", "Clear a plate with no misses"],
  ["no-hints", "Unaided", "Clear a plate with no hints"],
  ["master-stamp", "Master Stamp", "Clear a plate flawless and hintless"],
  ["five-plates", "Plate Hunter", "Clear 5 plates"],
  ["chapter-one", "Coast Cleared", "Clear all of Chapter I"],
  ["half-atlas", "Half the Atlas", "Clear 20 plates"],
  ["full-atlas", "Atlas Restored", "Clear all 40 plates"],
  ["daily-one", "Daily Forger", "Clear a Daily Plate"],
  ["streak-three", "Three-Day Streak", "Hold a 3-day daily streak"],
  ["streak-seven", "Week of Lies", "Hold a 7-day daily streak"],
  ["century", "Century of Lies", "Ring 100 forgeries in all"],
];
export function awardBadges(s, plate, ctx) {
  const got = [];
  const give = (id) => { if (!s.badges[id]) { s.badges[id] = Date.now(); got.push(id); } };
  if (s.totalFound >= 1) give("first-ring");
  if (ctx.cleared && ctx.misses === 0) give("sharp-eye");
  if (ctx.cleared && ctx.hintsUsed === 0) give("no-hints");
  if (ctx.cleared && ctx.misses === 0 && ctx.hintsUsed === 0) give("master-stamp");
  if (clearedCount(s) >= 5) give("five-plates");
  if (clearedCount(s) >= 20) give("half-atlas");
  if (clearedCount(s) >= 40) give("full-atlas");
  if (ctx.dailyCleared) give("daily-one");
  if (s.daily.streak >= 3) give("streak-three");
  if (s.daily.streak >= 7) give("streak-seven");
  if (s.totalFound >= 100) give("century");
  return got;
}
