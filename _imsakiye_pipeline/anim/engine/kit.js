// Scene kit shared by all stories: timing helpers + reusable settings (night exterior, cave, warm room, pasture).
const norm = s => s.toLocaleLowerCase('tr').replace(/[^\p{L}\p{N}']/gu, '');
// global time when `word` (prefix match) is spoken inside segment idx (nth occurrence)
function wt(idx, word, nth = 0) {
  const T = window.TIMING; let c = 0;
  for (const w of T.words) if (w.seg === idx && norm(w.w).startsWith(norm(word))) { if (c === nth) return w.s; c++; }
  return T.segs[idx] ? T.segs[idx].s : 0;
}
const MEN = [
  { robe: P.robes[0], wrap: P.cream, beardCol: '#4A3A2A' },
  { robe: P.robes[1], wrap: '#E8DDC4', beardCol: '#3A2E22' },
  { robe: P.robes[5], wrap: P.cream2, beardCol: '#5A4632' },
];
const CAVE_X = 810, FLOOR = 1150;

function caveMountain(t, rockAt = null, dawn = 0) {
  // big rock mass on the right with a dark mouth; boulder optional {x,y,r,rot}
  const col = dawn ? '#24453A' : P.rock;
  let s = path(`M470 ${FLOOR + 10} Q520 760 640 640 Q720 560 820 540 Q930 520 1010 580 Q1080 620 1110 700 L1110 ${FLOOR + 10} Z`, col) +
    path(`M640 640 Q720 560 820 540 Q930 520 1010 580`, 'none', `stroke="${P.gold}" stroke-width="3" opacity="${dawn ? .8 : .45}"`) +
    path(`M560 ${FLOOR} Q600 900 700 820 L760 900 Q690 960 640 ${FLOOR}Z`, P.rock2, 'opacity=".5"') +
    path(`M${CAVE_X - 105} ${FLOOR} Q${CAVE_X - 110} ${FLOOR - 250} ${CAVE_X} ${FLOOR - 270} Q${CAVE_X + 110} ${FLOOR - 250} ${CAVE_X + 105} ${FLOOR}Z`, '#020B08');
  if (rockAt) s += boulder(rockAt.x, rockAt.y, rockAt.r ?? 135, rockAt.rot ?? 0, dawn);
  return s;
}
function boulder(x, y, r, rot, dawn = 0) {
  const d = `M${-r} 0 Q${-r} ${-r * .95} ${-r * .1} ${-r} Q${r * .9} ${-r * 1.02} ${r} ${-r * .1} Q${r * 1.02} ${r * .8} ${r * .1} ${r} Q${-r * .95} ${r * .98} ${-r} 0Z`;
  return g(path(d, dawn ? '#4A5A4E' : P.rock2) + path(`M${-r * .5} ${-r * .55} Q0 ${-r * .85} ${r * .55} ${-r * .5}`, 'none', `stroke="${P.gold}" stroke-width="4" opacity=".5"`) +
    path(`M${-r * .2} ${r * .1} L${r * .25} ${r * .35} M${-r * .55} ${r * .2} L${-r * .3} ${r * .5}`, 'none', `stroke="${P.rock3}" stroke-width="6" stroke-linecap="round"`), { x, y, r: rot });
}
function nightExterior(t, { rainO = 1, dawn = 0, sunY = null } = {}) {
  let s = '';
  if (dawn > 0) s += `<rect x="0" y="0" width="${W}" height="${GROUND_Y}" fill="url(#skyDawn)" opacity="${f(dawn * 100) / 100}"/>`;
  const nightO = clamp(1 - dawn * 1.8);
  s += stars(t, { n: 60, y0: 380, y1: 900, o: nightO }) + moon(200, 470, 40, nightO);
  if (sunY !== null) s += sun(280, sunY, 60, dawn);
  s += mountains(t, { y: 1060, seed: 4, color: P.bg2, amp: 230, rimO: .35 });
  s += mountains(t, { y: 1120, seed: 9, color: P.bg3, amp: 140, rimO: .25 });
  return s;
}
function ground(col = '#0C2B22') { return dunes(FLOOR + 6, col, 13, 18); }
function caveInterior(t, open = 0, glow = .25) {
  // inside the cave, looking at the blocked mouth on the right
  let s = rect(0, 0, W, GROUND_Y, '#06140F');
  s += path(`M-20 380 Q300 300 600 360 Q900 420 1100 330 L1100 ${GROUND_Y} L-20 ${GROUND_Y}Z`, '#0D2620');
  s += path(`M-20 420 Q220 470 180 700 Q150 900 -20 960Z`, '#07150F') + path(`M1100 420 Q900 460 960 640 L1100 700Z`, '#07150F');
  // light coming through the gap (open 0..1)
  const gap = open * 300;
  if (open > 0) {
    s += path(`M${940 - gap * .3} 760 L${1000} 720 L${1100} 1150 L${600 - gap} ${FLOOR}Z`, 'url(#glowWarm)', `opacity="${f(clamp(open * 2.2) * .7 * 100) / 100}"`);
    s += path(`M940 720 L${940 + 14 + gap * .25} 700 L${960 + gap * .3} 1150 L930 1150Z`, '#FFE6AE', `opacity="${f(clamp(open * 3) * .85 * 100) / 100}"`);
  }
  // the boulder seen from inside, sliding right as it opens
  s += boulder(900 + gap * .55, 960, 230, open * 25, 0);
  s += rect(0, FLOOR, W, GROUND_Y - FLOOR, '#0A1C17');
  s += circ(520, 1010, 420, 'url(#glowGold)', `opacity="${f(glow * .55 * 100) / 100}"`);
  return s;
}
function threeSitting(t, pose, extra = {}) {
  return [300, 520, 740].map((x, i) => figure({ x, y: FLOOR + 4, s: 1.3, dir: 1, sit: true, pose, t: t + i, ...MEN[i], ...extra })).join('');
}
function warmRoom(t, k, { window: win = true, dawnAt = 2 } = {}) {
  let s = rect(0, 0, W, GROUND_Y, 'url(#roomWarm)');
  // wall bricks hint
  const R = rnd(31);
  for (let i = 0; i < 26; i++) s += rect(80 + R() * 900, 420 + R() * 640, 60 + R() * 40, 22, '#3A2818', 4, 'opacity=".5"');
  if (win) {
    const dk = clamp((k - dawnAt) / 0.18);
    s += g(path(archPath(0, 0, 200, 260), '#2A1A0E') + `<path d="${archPath(0, -8, 176, 236)}" fill="#0A2A22"/>` +
      `<path d="${archPath(0, -8, 176, 236)}" fill="url(#skyDawn)" opacity="${f(dk * 100) / 100}"/>` +
      g(moon(30, -170, 24, 1 - dk), {}) + g(sun(0, -40, 26, dk), {}) +
      line(0, -244, 0, -8, '#2A1A0E', 8) + line(-88, -120, 88, -120, '#2A1A0E', 8), { x: 760, y: 820 });
  }
  s += rect(0, FLOOR - 4, W, GROUND_Y - FLOOR + 4, '#2A1C10');
  s += path(`M140 ${FLOOR + 2} L940 ${FLOOR + 2} L900 ${FLOOR - 26} L180 ${FLOOR - 26}Z`, '#7A3E2E', 'opacity=".55"');
  return s;
}

