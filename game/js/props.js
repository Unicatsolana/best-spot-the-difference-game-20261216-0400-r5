// Painted prop library: 65 kinds, each drawn from vector shapes with a
// detail count (windows, dots, stripes, petals) a forgery can quietly change.
// A prop is data first — {kind,x,y,s,c,d,flip,lit,shadow} — so the plate
// builder can mutate exactly one field and prove the two panels differ.
export const PALETTE = ["#e63946", "#f4a261", "#e9c46a", "#2a9d8f", "#4361ee",
  "#7209b7", "#ff8fab", "#06d6a0", "#118ab2", "#ef476f", "#ffd166", "#8ac926"];

const K = (shape, label) => ({ shape, label });
export const PROPS = {
  cottage: K("building", "a cottage"), bakery: K("building", "the bakery"),
  teahouse: K("building", "a teahouse"), printshop: K("building", "a printshop"),
  chapel: K("tower", "a chapel"), clocktower: K("tower", "a clocktower"),
  lighthouse: K("tower", "a lighthouse"), observatory: K("tower", "an observatory"),
  windmill: K("windmill", "a windmill"), rocket: K("rocket", "a post rocket"),
  oak: K("tree", "an oak"), pine: K("pine", "a pine"), palm: K("palm", "a palm"),
  blossom: K("tree", "a blossom tree"), mushroom: K("mushroom", "a mushroom"),
  cactus: K("cactus", "a cactus"), coral: K("coral", "a coral fan"),
  lamp: K("lamp", "a street lamp"), lanternPost: K("lamp", "a lantern post"),
  boat: K("boat", "a paper boat"), sailboat: K("boat", "a sailboat"),
  gondola: K("boat", "a gondola"), buoy: K("buoy", "a buoy"),
  tent: K("tent", "a market tent"), pavilion: K("tent", "a pavilion"),
  arch: K("arch", "a stone arch"), fountain: K("fountain", "a fountain"),
  well: K("well", "a well"), statue: K("statue", "a statue"),
  ferris: K("wheel", "a fair wheel"), cartwheel: K("wheel", "a cart wheel"),
  signpost: K("sign", "a signpost"), noticeboard: K("sign", "a noticeboard"),
  barrel: K("barrel", "a barrel"), crate: K("crate", "a crate"),
  amphora: K("vase", "an amphora"), teapot: K("vase", "a teapot"),
  flower: K("flower", "a flower"), sunflower: K("flower", "a sunflower"),
  pumpkin: K("pumpkin", "a pumpkin"), beehive: K("hive", "a beehive"),
  snowman: K("snowman", "a snowman"), igloo: K("igloo", "an igloo"),
  crystal: K("crystal", "a crystal"), rock: K("rock", "a boulder"),
  shell: K("shell", "a shell"), starfish: K("starfish", "a starfish"),
  anchor: K("anchor", "an anchor"), bell: K("bell", "a hanging bell"),
  balloon: K("balloon", "a balloon"), kite: K("kite", "a kite"),
  umbrella: K("umbrella", "a parasol"), bookstack: K("books", "a stack of books"),
  clock: K("clock", "a wall clock"), train: K("train", "a little train"),
  cart: K("cart", "a hand cart"), bridge: K("bridge", "a footbridge"),
  chimney: K("chimney", "a chimney"), owl: K("owl", "an owl"),
  cat: K("cat", "a cat"), crane: K("crane", "a paper crane"),
  telescope: K("telescope", "a telescope"), anvil: K("anvil", "an anvil"),
  cauldron: K("cauldron", "a cauldron"), hourglass: K("hourglass", "an hourglass"),
};
export const PROP_KINDS = Object.keys(PROPS);

// Which props belong in which biome; a plate draws only from its own pool,
// so a desert plate never sprouts a snowman and the scene reads as one place.
export const BIOMES = {
  harbor: ["lighthouse", "boat", "sailboat", "buoy", "anchor", "barrel", "crate", "lamp", "cottage", "signpost", "shell", "cat", "bell", "cart", "chimney", "kite"],
  coast: ["lighthouse", "shell", "starfish", "palm", "umbrella", "boat", "rock", "crystal", "cottage", "buoy", "anchor", "flower", "cat", "signpost", "balloon", "kite"],
  sea: ["coral", "shell", "starfish", "anchor", "crystal", "rock", "boat", "buoy", "lighthouse", "amphora", "bell", "cat", "arch", "statue", "cauldron", "hourglass"],
  town: ["cottage", "bakery", "teahouse", "printshop", "lamp", "lanternPost", "signpost", "noticeboard", "barrel", "crate", "cart", "cat", "clock", "flower", "umbrella", "chimney"],
  canal: ["gondola", "boat", "bridge", "lamp", "cottage", "flower", "umbrella", "cat", "signpost", "arch", "fountain", "barrel", "kite", "balloon", "lanternPost", "crate"],
  rail: ["train", "clocktower", "signpost", "crate", "barrel", "lamp", "cart", "chimney", "cottage", "clock", "noticeboard", "cat", "arch", "bell", "kite", "flower"],
  field: ["kite", "balloon", "oak", "flower", "sunflower", "tent", "cart", "well", "signpost", "cat", "umbrella", "beehive", "rock", "pumpkin", "crane", "arch"],
  fair: ["ferris", "tent", "pavilion", "balloon", "kite", "lamp", "lanternPost", "cart", "signpost", "cat", "umbrella", "bell", "crate", "flower", "clock", "statue"],
  forest: ["oak", "pine", "mushroom", "owl", "cat", "rock", "flower", "crystal", "well", "signpost", "cauldron", "bell", "arch", "chapel", "lanternPost", "hourglass"],
  garden: ["flower", "sunflower", "fountain", "arch", "statue", "beehive", "oak", "blossom", "umbrella", "cat", "well", "crystal", "kite", "balloon", "lamp", "mushroom"],
  orchard: ["blossom", "oak", "beehive", "barrel", "crate", "cart", "flower", "sunflower", "cat", "well", "signpost", "kite", "umbrella", "pumpkin", "lamp", "rock"],
  farm: ["pumpkin", "windmill", "cottage", "cart", "barrel", "crate", "sunflower", "well", "signpost", "cat", "oak", "flower", "beehive", "rock", "tent", "chimney"],
  vineyard: ["oak", "barrel", "amphora", "arch", "cottage", "cart", "flower", "cat", "well", "signpost", "umbrella", "crate", "statue", "lamp", "kite", "rock"],
  desert: ["cactus", "tent", "pavilion", "amphora", "bell", "arch", "rock", "crystal", "cart", "signpost", "cat", "umbrella", "well", "statue", "hourglass", "kite"],
  library: ["bookstack", "owl", "lamp", "clock", "teapot", "cat", "arch", "hourglass", "crystal", "signpost", "bell", "cauldron", "telescope", "amphora", "statue", "noticeboard"],
  snow: ["snowman", "igloo", "pine", "cottage", "lamp", "lanternPost", "cat", "signpost", "crystal", "rock", "tent", "bell", "kite", "balloon", "arch", "well"],
  night: ["observatory", "telescope", "rocket", "owl", "lamp", "lanternPost", "crystal", "cat", "clock", "arch", "statue", "hourglass", "bell", "signpost", "kite", "balloon"],
  foundry: ["chimney", "anvil", "cauldron", "barrel", "crate", "cart", "lamp", "arch", "bell", "cat", "signpost", "crystal", "clock", "statue", "hourglass", "noticeboard"],
  sky: ["balloon", "kite", "crane", "observatory", "telescope", "arch", "statue", "bell", "cat", "umbrella", "flower", "crystal", "signpost", "lamp", "hourglass", "pavilion"],
};

const ink = "rgba(20,16,40,0.55)";
function shadowOf(ctx, el, w) {
  ctx.save();
  ctx.fillStyle = "rgba(15,10,35,0.28)";
  ctx.beginPath();
  ctx.ellipse(el.x + el.shadow * w * 0.55, el.y + 3, w * 0.62, w * 0.16, 0, 0, Math.PI * 2);
  ctx.fill(); ctx.restore();
}
function dots(ctx, el, n, color, r, spread, yOff) {
  ctx.fillStyle = color;
  for (let i = 0; i < n; i++) {
    const a = (i / Math.max(n, 1)) * Math.PI * 2;
    ctx.beginPath();
    ctx.arc(el.x + Math.cos(a) * spread, el.y + yOff + Math.sin(a) * spread * 0.7, r, 0, Math.PI * 2);
    ctx.fill();
  }
}

// Draw one prop. el.s is its height in panel pixels; base sits at el.y.
export function drawProp(ctx, el) {
  const col = PALETTE[el.c % PALETTE.length];
  const s = el.s, x = el.x, y = el.y;
  const shape = PROPS[el.kind].shape;
  shadowOf(ctx, el, s * 0.5);
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(el.flip ? -1 : 1, 1);
  ctx.lineWidth = Math.max(1.4, s * 0.035);
  ctx.strokeStyle = ink;
  const R = (a, b, w, h, fill) => { ctx.fillStyle = fill; ctx.beginPath(); ctx.rect(a, b, w, h); ctx.fill(); ctx.stroke(); };
  const C = (a, b, r, fill) => { ctx.fillStyle = fill; ctx.beginPath(); ctx.arc(a, b, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); };
  const P = (pts, fill) => { ctx.fillStyle = fill; ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]); ctx.closePath(); ctx.fill(); ctx.stroke(); };
  const win = (a, b, w, h) => R(a, b, w, h, el.lit ? "#ffe66d" : "#22304a");
  switch (shape) {
    case "building":
      R(-s * .34, -s * .62, s * .68, s * .62, "#f6ead2");
      P([[-s * .42, -s * .6], [0, -s * .98], [s * .42, -s * .6]], col);
      R(-s * .09, -s * .34, s * .18, s * .34, col);
      for (let i = 0; i < el.d; i++) win(-s * .28 + (i % 3) * s * .2, -s * .52 + Math.floor(i / 3) * s * .18, s * .11, s * .13);
      break;
    case "tower":
      P([[-s * .2, 0], [-s * .13, -s * .85], [s * .13, -s * .85], [s * .2, 0]], "#efe6da");
      for (let i = 0; i < 3; i++) R(-s * .16 + i * s * .02, -s * (.72 - i * .22), s * (.32 - i * .04), s * .1, col);
      P([[-s * .18, -s * .85], [0, -s * 1.12], [s * .18, -s * .85]], col);
      for (let i = 0; i < el.d; i++) win(-s * .055, -s * (.62 - i * .17), s * .11, s * .12);
      break;
    case "windmill":
      P([[-s * .22, 0], [-s * .12, -s * .8], [s * .12, -s * .8], [s * .22, 0]], "#f2e3c6");
      P([[-s * .16, -s * .8], [0, -s * 1.02], [s * .16, -s * .8]], col);
      ctx.save(); ctx.translate(0, -s * .82);
      for (let i = 0; i < 4; i++) { ctx.rotate(Math.PI / 2); P([[0, 0], [s * .09, -s * .42], [-s * .03, -s * .42]], "#fff8e7"); }
      ctx.restore(); C(0, -s * .82, s * .06, col);
      for (let i = 0; i < el.d; i++) win(-s * .05, -s * (.55 - i * .18), s * .1, s * .11);
      break;
    case "rocket":
      P([[-s * .16, 0], [-s * .16, -s * .62], [0, -s * 1.05], [s * .16, -s * .62], [s * .16, 0]], "#f8f9fa");
      P([[-s * .16, -s * .1], [-s * .34, s * .02], [-s * .16, s * .02]], col);
      P([[s * .16, -s * .1], [s * .34, s * .02], [s * .16, s * .02]], col);
      C(0, -s * .58, s * .1, "#90e0ef");
      for (let i = 0; i < el.d; i++) C(0, -s * (.34 - i * .13), s * .045, col);
      break;
    case "tree":
      R(-s * .05, -s * .42, s * .1, s * .42, "#7f4f24");
      C(0, -s * .72, s * .34, col); C(-s * .24, -s * .55, s * .22, col); C(s * .24, -s * .55, s * .22, col);
      ctx.save(); ctx.translate(-x, -y); dots(ctx, el, el.d + 2, "#fff3b0", s * .045, s * .26, -s * .68); ctx.restore();
      break;
    case "pine":
      R(-s * .045, -s * .3, s * .09, s * .3, "#6f4518");
      for (let i = 0; i < 3; i++) P([[-s * (.36 - i * .09), -s * (.22 + i * .26)], [0, -s * (.62 + i * .26)], [s * (.36 - i * .09), -s * (.22 + i * .26)]], col);
      ctx.save(); ctx.translate(-x, -y); dots(ctx, el, el.d + 1, "#ffe66d", s * .04, s * .2, -s * .55); ctx.restore();
      break;
    case "palm":
      ctx.strokeStyle = "#7f4f24"; ctx.lineWidth = s * .07;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(s * .12, -s * .55, s * .3, -s * .85); ctx.stroke();
      ctx.strokeStyle = col; ctx.lineWidth = s * .05;
      for (let i = 0; i < 5; i++) { const a = -0.4 - i * 0.55; ctx.beginPath(); ctx.moveTo(s * .3, -s * .85); ctx.quadraticCurveTo(s * .3 + Math.cos(a) * s * .34, -s * .85 + Math.sin(a) * s * .3 - s * .12, s * .3 + Math.cos(a) * s * .52, -s * .85 + Math.sin(a) * s * .42); ctx.stroke(); }
      for (let i = 0; i < el.d; i++) C(s * (.24 + i * .09), -s * .8, s * .055, "#bc6c25");
      break;
    case "mushroom":
      R(-s * .11, -s * .45, s * .22, s * .45, "#fff1d6");
      ctx.fillStyle = col; ctx.beginPath(); ctx.arc(0, -s * .45, s * .42, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.save(); ctx.translate(-x, -y); dots(ctx, el, el.d + 2, "#ffffff", s * .055, s * .27, -s * .62); ctx.restore();
      break;
    case "cactus":
      R(-s * .11, -s * .95, s * .22, s * .95, col);
      R(-s * .34, -s * .68, s * .13, s * .34, col); R(s * .21, -s * .8, s * .13, s * .4, col);
      for (let i = 0; i < el.d; i++) C(0, -s * (.85 - i * .2), s * .05, "#ff8fab");
      break;
    case "coral":
      ctx.strokeStyle = col; ctx.lineWidth = s * .09; ctx.lineCap = "round";
      for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(i * s * .13, -s * .5, i * s * .2, -s * (.75 - Math.abs(i) * .1)); ctx.stroke(); }
      for (let i = 0; i < el.d; i++) C((i - 1) * s * .18, -s * .8, s * .05, "#ffd166");
      break;
    case "lamp":
      R(-s * .035, -s * .9, s * .07, s * .9, "#343a40");
      C(0, -s * .98, s * .15, el.lit ? "#ffe66d" : "#ced4da");
      P([[-s * .18, -s * 1.08], [0, -s * 1.24], [s * .18, -s * 1.08]], col);
      for (let i = 0; i < el.d; i++) C((i - (el.d - 1) / 2) * s * .16, -s * .78, s * .04, col);
      break;
    case "boat":
      P([[-s * .45, -s * .18], [s * .45, -s * .18], [s * .3, 0], [-s * .3, 0]], col);
      R(-s * .025, -s * .95, s * .05, s * .78, "#6f4518");
      P([[s * .04, -s * .95], [s * .04, -s * .3], [s * .38, -s * .3]], "#fff8e7");
      P([[-s * .04, -s * .88], [-s * .04, -s * .3], [-s * .3, -s * .3]], "#ffe8d6");
      for (let i = 0; i < el.d; i++) C(-s * .24 + i * s * .16, -s * .1, s * .045, "#fff3b0");
      break;
    case "buoy":
      P([[-s * .24, 0], [-s * .14, -s * .55], [s * .14, -s * .55], [s * .24, 0]], col);
      R(-s * .18, -s * .34, s * .36, s * .12, "#ffffff");
      C(0, -s * .66, s * .1, el.lit ? "#ffe66d" : "#adb5bd");
      for (let i = 0; i < el.d; i++) C((i - 1) * s * .14, -s * .12, s * .04, "#22304a");
      break;
    case "tent":
      P([[-s * .48, 0], [0, -s * .85], [s * .48, 0]], "#fff8e7");
      for (let i = 0; i < el.d + 2; i++) { const t = i / (el.d + 1); P([[-s * .48 + t * s * .96 - s * .07, 0], [(-s * .48 + t * s * .96) * 0.18, -s * .85], [-s * .48 + t * s * .96 + s * .07, 0]], i % 2 ? col : "#ffffff"); }
      P([[-s * .13, 0], [0, -s * .42], [s * .13, 0]], "#343a40");
      C(0, -s * .92, s * .06, col);
      break;
    case "arch":
      ctx.fillStyle = "#e7d8c9"; ctx.beginPath();
      ctx.moveTo(-s * .42, 0); ctx.lineTo(-s * .42, -s * .55); ctx.arc(0, -s * .55, s * .42, Math.PI, 0); ctx.lineTo(s * .42, 0);
      ctx.lineTo(s * .2, 0); ctx.lineTo(s * .2, -s * .5); ctx.arc(0, -s * .5, s * .2, 0, Math.PI, true); ctx.lineTo(-s * .2, 0);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      for (let i = 0; i < el.d; i++) { const a = Math.PI - (i / Math.max(el.d - 1, 1)) * Math.PI; C(Math.cos(a) * s * .31, -s * .55 + Math.sin(a) * -s * .31, s * .05, col); }
      break;
    case "fountain":
      P([[-s * .45, -s * .22], [s * .45, -s * .22], [s * .34, 0], [-s * .34, 0]], "#adb5bd");
      R(-s * .06, -s * .72, s * .12, s * .52, "#8d99ae");
      C(0, -s * .8, s * .13, col);
      ctx.strokeStyle = "#48cae4"; ctx.lineWidth = s * .035;
      for (let i = 0; i < el.d + 2; i++) { const dx = (i - (el.d + 1) / 2) * s * .17; ctx.beginPath(); ctx.moveTo(0, -s * .78); ctx.quadraticCurveTo(dx, -s * .95, dx * 1.7, -s * .24); ctx.stroke(); }
      break;
    case "well":
      R(-s * .32, -s * .34, s * .64, s * .34, "#b08968");
      R(-s * .36, -s * .95, s * .07, s * .62, "#6f4518"); R(s * .29, -s * .95, s * .07, s * .62, "#6f4518");
      P([[-s * .46, -s * .92], [0, -s * 1.18], [s * .46, -s * .92]], col);
      C(0, -s * .62, s * .1, "#48cae4");
      for (let i = 0; i < el.d; i++) R(-s * .26 + i * s * .18, -s * .26, s * .12, s * .09, "#8d6e63");
      break;
    case "statue":
      R(-s * .24, -s * .18, s * .48, s * .18, "#8d99ae");
      C(0, -s * .88, s * .14, "#ced4da");
      P([[-s * .17, -s * .18], [-s * .1, -s * .74], [s * .1, -s * .74], [s * .17, -s * .18]], col);
      ctx.strokeStyle = "#ced4da"; ctx.lineWidth = s * .08; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(s * .08, -s * .66); ctx.lineTo(s * .36, -s * .92); ctx.stroke();
      C(s * .4, -s * .96, s * .07, "#ffd166");
      for (let i = 0; i < el.d; i++) C(-s * .12 + i * s * .12, -s * .09, s * .04, "#ffd166");
      break;
    case "wheel":
      ctx.strokeStyle = col; ctx.lineWidth = s * .05;
      ctx.beginPath(); ctx.arc(0, -s * .62, s * .48, 0, Math.PI * 2); ctx.stroke();
      for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; ctx.beginPath(); ctx.moveTo(0, -s * .62); ctx.lineTo(Math.cos(a) * s * .48, -s * .62 + Math.sin(a) * s * .48); ctx.stroke(); }
      for (let i = 0; i < el.d + 4; i++) { const a = i / (el.d + 4) * Math.PI * 2; C(Math.cos(a) * s * .48, -s * .62 + Math.sin(a) * s * .48, s * .07, PALETTE[(el.c + i) % PALETTE.length]); }
      P([[-s * .3, 0], [0, -s * .62], [s * .3, 0]], "rgba(52,58,64,0.0)");
      break;
    case "sign":
      R(-s * .04, -s * .95, s * .08, s * .95, "#6f4518");
      for (let i = 0; i < el.d + 1; i++) P([[0, -s * (.92 - i * .24)], [s * .44, -s * (.86 - i * .24)], [s * .36, -s * (.74 - i * .24)], [0, -s * (.74 - i * .24)]], i % 2 ? "#f6ead2" : col);
      break;
    case "barrel":
      ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(0, -s * .34, s * .3, s * .36, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      for (let i = 0; i < el.d; i++) { ctx.strokeStyle = "#343a40"; ctx.lineWidth = s * .04; ctx.beginPath(); ctx.ellipse(0, -s * (.55 - i * .2), s * .29, s * .07, 0, 0, Math.PI); ctx.stroke(); }
      break;
    case "crate":
      R(-s * .34, -s * .68, s * .68, s * .68, "#d9a05b");
      ctx.strokeStyle = "#8a5a2b"; ctx.lineWidth = s * .045;
      ctx.beginPath(); ctx.moveTo(-s * .34, -s * .68); ctx.lineTo(s * .34, 0); ctx.moveTo(s * .34, -s * .68); ctx.lineTo(-s * .34, 0); ctx.stroke();
      for (let i = 0; i < el.d; i++) C(-s * .18 + i * s * .18, -s * .76, s * .08, col);
      break;
    case "vase":
      P([[-s * .12, -s * .85], [s * .12, -s * .85], [s * .3, -s * .45], [s * .2, 0], [-s * .2, 0], [-s * .3, -s * .45]], col);
      for (let i = 0; i < el.d; i++) { ctx.strokeStyle = "#ffffff"; ctx.lineWidth = s * .04; ctx.beginPath(); ctx.moveTo(-s * .24, -s * (.55 - i * .16)); ctx.lineTo(s * .24, -s * (.55 - i * .16)); ctx.stroke(); }
      C(s * .3, -s * .62, s * .07, col);
      break;
    case "flower":
      ctx.strokeStyle = "#2d6a4f"; ctx.lineWidth = s * .05;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(s * .08, -s * .45, 0, -s * .72); ctx.stroke();
      for (let i = 0; i < el.d + 4; i++) { const a = i / (el.d + 4) * Math.PI * 2; C(Math.cos(a) * s * .17, -s * .8 + Math.sin(a) * s * .17, s * .12, col); }
      C(0, -s * .8, s * .11, "#ffd166");
      break;
    case "pumpkin":
      ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(0, -s * .3, s * .42, s * .32, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "rgba(120,50,0,0.5)"; ctx.lineWidth = s * .035;
      for (let i = 0; i < el.d + 1; i++) { const dx = (i - el.d / 2) * s * .16; ctx.beginPath(); ctx.ellipse(dx, -s * .3, s * .14, s * .3, 0, 0, Math.PI * 2); ctx.stroke(); }
      R(-s * .04, -s * .72, s * .08, s * .14, "#2d6a4f");
      break;
    case "hive":
      for (let i = 0; i < 3; i++) { ctx.fillStyle = i % 2 ? "#ffb703" : "#fb8500"; ctx.beginPath(); ctx.ellipse(0, -s * (.22 + i * .26), s * (.36 - i * .07), s * .17, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); }
      C(0, -s * .3, s * .07, "#343a40");
      for (let i = 0; i < el.d; i++) C(-s * .3 + i * s * .3, -s * .92, s * .055, "#ffd166");
      break;
    case "snowman":
      C(0, -s * .26, s * .3, "#ffffff"); C(0, -s * .68, s * .21, "#ffffff");
      P([[0, -s * .68], [s * .3, -s * .63], [0, -s * .58]], "#fb8500");
      C(-s * .07, -s * .74, s * .03, "#212529"); C(s * .07, -s * .74, s * .03, "#212529");
      R(-s * .16, -s * .98, s * .32, s * .07, col); R(-s * .11, -s * 1.18, s * .22, s * .2, col);
      for (let i = 0; i < el.d; i++) C(0, -s * (.38 - i * .13), s * .04, col);
      break;
    case "igloo":
      ctx.fillStyle = "#f1faee"; ctx.beginPath(); ctx.arc(0, 0, s * .48, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#a8dadc"; ctx.lineWidth = s * .035;
      for (let i = 0; i < el.d + 1; i++) { ctx.beginPath(); ctx.arc(0, 0, s * (.16 + i * .13), Math.PI, 0); ctx.stroke(); }
      ctx.fillStyle = "#457b9d"; ctx.beginPath(); ctx.arc(s * .18, 0, s * .15, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      break;
    case "crystal":
      P([[-s * .3, 0], [-s * .18, -s * .75], [0, -s * 1.0], [s * .14, -s * .6], [s * .3, 0]], col);
      P([[s * .08, 0], [s * .3, -s * .55], [s * .44, 0]], PALETTE[(el.c + 3) % PALETTE.length]);
      for (let i = 0; i < el.d; i++) C(-s * .05 + i * s * .09, -s * (.7 - i * .14), s * .04, "#ffffff");
      break;
    case "rock":
      P([[-s * .44, 0], [-s * .3, -s * .42], [0, -s * .58], [s * .34, -s * .4], [s * .44, 0]], "#8d99ae");
      for (let i = 0; i < el.d; i++) C(-s * .2 + i * s * .18, -s * .3, s * .05, col);
      break;
    case "shell":
      ctx.fillStyle = col; ctx.beginPath(); ctx.arc(0, -s * .1, s * .42, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "rgba(255,255,255,0.75)"; ctx.lineWidth = s * .04;
      for (let i = 0; i < el.d + 2; i++) { const a = Math.PI + (i / (el.d + 1)) * Math.PI; ctx.beginPath(); ctx.moveTo(0, -s * .1); ctx.lineTo(Math.cos(a) * s * .42, -s * .1 + Math.sin(a) * s * .42); ctx.stroke(); }
      C(0, -s * .08, s * .09, "#fff3b0");
      break;
    case "starfish":
      ctx.save(); ctx.translate(0, -s * .32);
      P(Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? s * .18 : s * .44; return [Math.cos(a) * r, Math.sin(a) * r]; }), col);
      ctx.restore();
      ctx.save(); ctx.translate(-x, -y); dots(ctx, el, el.d + 2, "#ffffff", s * .04, s * .2, -s * .32); ctx.restore();
      break;
    case "anchor":
      ctx.strokeStyle = col; ctx.lineWidth = s * .09; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(0, -s * .8); ctx.lineTo(0, -s * .05); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-s * .3, -s * .62); ctx.lineTo(s * .3, -s * .62); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, -s * .32, s * .36, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, -s * .92, s * .11, 0, Math.PI * 2); ctx.stroke();
      for (let i = 0; i < el.d; i++) C((i - 1) * s * .2, -s * .14, s * .045, "#ffd166");
      break;
    case "bell":
      R(-s * .04, -s * 1.0, s * .08, s * .3, "#6f4518");
      P([[-s * .1, -s * .72], [s * .1, -s * .72], [s * .3, -s * .18], [-s * .3, -s * .18]], col);
      C(0, -s * .1, s * .09, "#343a40");
      for (let i = 0; i < el.d; i++) { ctx.strokeStyle = "#ffffff"; ctx.lineWidth = s * .035; ctx.beginPath(); ctx.moveTo(-s * .22, -s * (.42 - i * .12)); ctx.lineTo(s * .22, -s * (.42 - i * .12)); ctx.stroke(); }
      break;
    case "balloon":
      ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(0, -s * .78, s * .34, s * .4, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      for (let i = 0; i < el.d; i++) { ctx.strokeStyle = "rgba(255,255,255,0.8)"; ctx.lineWidth = s * .04; ctx.beginPath(); ctx.ellipse(0, -s * .78, s * (.1 + i * .1), s * .4, 0, 0, Math.PI * 2); ctx.stroke(); }
      R(-s * .13, -s * .22, s * .26, s * .2, "#b08968");
      ctx.strokeStyle = ink; ctx.lineWidth = s * .03;
      ctx.beginPath(); ctx.moveTo(-s * .16, -s * .48); ctx.lineTo(-s * .13, -s * .22); ctx.moveTo(s * .16, -s * .48); ctx.lineTo(s * .13, -s * .22); ctx.stroke();
      break;
    case "kite":
      P([[0, -s * 1.05], [s * .34, -s * .68], [0, -s * .3], [-s * .34, -s * .68]], col);
      P([[0, -s * 1.05], [s * .34, -s * .68], [0, -s * .68]], "#ffffff");
      ctx.strokeStyle = ink; ctx.lineWidth = s * .03;
      ctx.beginPath(); ctx.moveTo(0, -s * .3); ctx.quadraticCurveTo(s * .2, -s * .12, s * .05, 0); ctx.stroke();
      for (let i = 0; i < el.d; i++) C(s * .12 - i * s * .04, -s * (.2 - i * .09), s * .045, PALETTE[(el.c + i + 2) % PALETTE.length]);
      break;
    case "umbrella":
      R(-s * .03, -s * .72, s * .06, s * .72, "#6f4518");
      for (let i = 0; i < el.d + 3; i++) { const a0 = Math.PI + (i / (el.d + 3)) * Math.PI, a1 = Math.PI + ((i + 1) / (el.d + 3)) * Math.PI;
        ctx.fillStyle = i % 2 ? "#ffffff" : col; ctx.beginPath(); ctx.moveTo(0, -s * .72);
        ctx.arc(0, -s * .72, s * .48, a0, a1); ctx.closePath(); ctx.fill(); ctx.stroke(); }
      break;
    case "books":
      for (let i = 0; i < el.d + 2; i++) R(-s * (.32 - i * .03), -s * (.16 + i * .17), s * (.64 - i * .06), s * .15, PALETTE[(el.c + i * 2) % PALETTE.length]);
      C(s * .2, -s * (.3 + el.d * .17), s * .07, "#ffd166");
      break;
    case "clock":
      C(0, -s * .62, s * .4, "#fff8e7");
      ctx.strokeStyle = col; ctx.lineWidth = s * .07; ctx.beginPath(); ctx.arc(0, -s * .62, s * .4, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = "#212529"; ctx.lineWidth = s * .045; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(0, -s * .62); ctx.lineTo(s * .2, -s * .78); ctx.moveTo(0, -s * .62); ctx.lineTo(-s * .08, -s * .36); ctx.stroke();
      for (let i = 0; i < el.d + 2; i++) { const a = i / (el.d + 2) * Math.PI * 2; C(Math.cos(a) * s * .31, -s * .62 + Math.sin(a) * s * .31, s * .03, col); }
      R(-s * .2, -s * .16, s * .4, s * .16, col);
      break;
    case "train":
      R(-s * .48, -s * .5, s * .72, s * .38, col);
      R(s * .08, -s * .82, s * .3, s * .7, col);
      win(s * .14, -s * .74, s * .18, s * .2);
      R(-s * .42, -s * .78, s * .12, s * .3, "#343a40");
      for (let i = 0; i < el.d + 2; i++) C(-s * .36 + i * s * .26, -s * .1, s * .1, "#212529");
      C(-s * .36, -s * .95, s * .09, "rgba(255,255,255,0.85)"); C(-s * .24, -s * 1.08, s * .12, "rgba(255,255,255,0.7)");
      break;
    case "cart":
      P([[-s * .44, -s * .52], [s * .44, -s * .52], [s * .34, -s * .2], [-s * .34, -s * .2]], "#b08968");
      C(-s * .28, -s * .12, s * .13, "#6f4518"); C(s * .28, -s * .12, s * .13, "#6f4518");
      for (let i = 0; i < el.d + 2; i++) C(-s * .3 + i * s * .2, -s * .58, s * .11, PALETTE[(el.c + i) % PALETTE.length]);
      break;
    case "bridge":
      ctx.strokeStyle = col; ctx.lineWidth = s * .1;
      ctx.beginPath(); ctx.arc(0, -s * .05, s * .5, Math.PI * 1.08, Math.PI * 1.92); ctx.stroke();
      ctx.lineWidth = s * .04;
      for (let i = 0; i < el.d + 3; i++) { const bx = -s * .44 + i * (s * .88 / (el.d + 2)); ctx.beginPath(); ctx.moveTo(bx, -s * .42 + Math.abs(bx) * 0.35); ctx.lineTo(bx, -s * .16 + Math.abs(bx) * 0.35); ctx.stroke(); }
      break;
    case "chimney":
      R(-s * .16, -s * .95, s * .32, s * .95, col);
      for (let i = 0; i < el.d + 2; i++) R(-s * .16, -s * (.85 - i * .2), s * .32, s * .07, "rgba(255,255,255,0.55)");
      C(s * .06, -s * 1.08, s * .11, "rgba(255,255,255,0.85)"); C(s * .2, -s * 1.22, s * .15, "rgba(255,255,255,0.65)");
      break;
    case "owl":
      ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(0, -s * .48, s * .3, s * .44, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      C(-s * .13, -s * .72, s * .12, "#ffffff"); C(s * .13, -s * .72, s * .12, "#ffffff");
      C(-s * .13, -s * .72, s * .055, "#212529"); C(s * .13, -s * .72, s * .055, "#212529");
      P([[-s * .06, -s * .6], [s * .06, -s * .6], [0, -s * .5]], "#fb8500");
      for (let i = 0; i < el.d; i++) C((i - (el.d - 1) / 2) * s * .14, -s * .32, s * .045, "#fff3b0");
      P([[-s * .28, -s * .86], [-s * .16, -s * .98], [-s * .1, -s * .84]], col);
      P([[s * .28, -s * .86], [s * .16, -s * .98], [s * .1, -s * .84]], col);
      break;
    case "cat":
      ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(0, -s * .26, s * .3, s * .26, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      C(s * .26, -s * .52, s * .19, col);
      P([[s * .13, -s * .64], [s * .16, -s * .84], [s * .27, -s * .68]], col);
      P([[s * .3, -s * .68], [s * .4, -s * .84], [s * .43, -s * .62]], col);
      C(s * .31, -s * .54, s * .035, "#212529");
      ctx.strokeStyle = col; ctx.lineWidth = s * .09; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(-s * .28, -s * .3); ctx.quadraticCurveTo(-s * .52, -s * .55, -s * .42, -s * .82); ctx.stroke();
      for (let i = 0; i < el.d; i++) { ctx.strokeStyle = "rgba(255,255,255,0.8)"; ctx.lineWidth = s * .04; ctx.beginPath(); ctx.moveTo(-s * .14 + i * s * .14, -s * .46); ctx.lineTo(-s * .14 + i * s * .14, -s * .14); ctx.stroke(); }
      break;
    case "crane":
      P([[-s * .45, -s * .35], [0, -s * .55], [s * .45, -s * .35], [s * .1, -s * .42], [0, -s * .2], [-s * .1, -s * .42]], "#ffffff");
      P([[0, -s * .55], [s * .34, -s * .85], [s * .12, -s * .45]], col);
      P([[s * .1, -s * .42], [s * .42, -s * .6], [s * .46, -s * .5]], "#f1faee");
      for (let i = 0; i < el.d; i++) C(-s * .2 + i * s * .18, -s * .4, s * .04, col);
      break;
    case "telescope":
      ctx.save(); ctx.rotate(-0.5);
      R(-s * .1, -s * .95, s * .2, s * .62, col);
      R(-s * .13, -s * 1.02, s * .26, s * .12, "#ffd166");
      ctx.restore();
      ctx.strokeStyle = "#343a40"; ctx.lineWidth = s * .05; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(0, -s * .42); ctx.lineTo(-s * .3, 0); ctx.moveTo(0, -s * .42); ctx.lineTo(s * .3, 0); ctx.moveTo(0, -s * .42); ctx.lineTo(0, 0); ctx.stroke();
      for (let i = 0; i < el.d; i++) C(s * (.22 + i * .14), -s * (.88 + i * .1), s * .045, "#ffd166");
      break;
    case "anvil":
      P([[-s * .42, -s * .62], [s * .42, -s * .62], [s * .2, -s * .4], [s * .2, -s * .18], [s * .34, -s * .18], [s * .34, 0], [-s * .34, 0], [-s * .34, -s * .18], [-s * .2, -s * .18], [-s * .2, -s * .4]], "#495057");
      for (let i = 0; i < el.d; i++) C(-s * .24 + i * s * .2, -s * .72, s * .05, "#ffd166");
      break;
    case "cauldron":
      ctx.fillStyle = "#343a40"; ctx.beginPath(); ctx.ellipse(0, -s * .34, s * .4, s * .34, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(0, -s * .62, s * .36, s * .1, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      for (let i = 0; i < el.d + 2; i++) C(-s * .24 + i * s * .16, -s * (.72 + (i % 2) * .1), s * .055, col);
      break;
    case "hourglass":
      R(-s * .26, -s * 1.0, s * .52, s * .08, col); R(-s * .26, -s * .08, s * .52, s * .08, col);
      P([[-s * .22, -s * .92], [s * .22, -s * .92], [0, -s * .52]], "#caf0f8");
      P([[-s * .22, -s * .08], [s * .22, -s * .08], [0, -s * .48]], "#caf0f8");
      P([[-s * .15, -s * .78], [s * .15, -s * .78], [0, -s * .55]], "#ffd166");
      for (let i = 0; i < el.d; i++) C(0, -s * (.2 + i * .1), s * .04, "#ffd166");
      break;
    default:
      C(0, -s * .4, s * .35, col);
  }
  ctx.restore();
}
