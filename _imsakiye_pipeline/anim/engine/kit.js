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


// ---------------- sea / ship / whale (Yûnus, seafaring stories) ----------------
function seaSurface(t, y = 900, { col = '#0E3A33', col2 = '#155247', amp = 22, storm = 0 } = {}) {
  let s = '';
  for (let L = 0; L < 3; L++) {
    const yy = y + L * 70, a = amp * (1 + storm * 2.2) * (1 - L * .18), ph = t * (1.2 + storm * 1.5) + L * 1.7;
    let d = `M-40 ${yy}`;
    for (let x = -40; x <= W + 80; x += 60) d += ` Q${x + 30} ${f(yy - a * Math.sin(ph + x * .012))} ${x + 60} ${f(yy + a * .4 * Math.cos(ph * 1.3 + x * .02))}`;
    s += path(d + ` L${W + 80} ${GROUND_Y} L-40 ${GROUND_Y}Z`, L === 0 ? col2 : shade(col, -L * 6), L === 0 ? `stroke="${P.gold}" stroke-width="2" stroke-opacity=".35"` : '');
  }
  return s;
}
function ship(x, y, t, { s = 1, rock = 0 } = {}) {
  const r = Math.sin(t * 1.6) * (3 + rock * 9);
  return g(path('M-230 -40 L230 -40 Q200 40 150 60 L-150 60 Q-200 40 -230 -40Z', '#5A3B22') + rect(-232, -52, 464, 16, '#7A5230', 6) +
    rect(-6, -330, 12, 300, '#4A3020') + path('M6 -320 Q150 -230 8 -80Z', '#E8DCC0', `stroke="${P.goldD}" stroke-width="3"`) + path('M-6 -300 Q-110 -220 -8 -110Z', '#D8CBAA'), { x, y, s, r });
}
function whale(x, y, t, { s = 1, open = 0, dir = -1, o = 1 } = {}) {
  const sw = Math.sin(t * 1.2) * 4, jaw = open * 40;
  return g(g(path(`M-260 0 Q-250 -120 -60 -140 Q160 -150 250 -60 Q300 -20 330 ${-70 + sw} L340 ${30 + sw} Q300 10 250 40 Q150 120 -60 110 Q-220 100 -260 0Z`, '#1F4A55') +
    path(`M-260 ${2 + jaw * .5} Q-160 ${60 + jaw} -40 ${70} Q-160 ${90 + jaw} -250 ${30 + jaw * .4}Z`, '#2C6470') +
    path('M-200 40 Q-60 100 120 70', 'none', `stroke="#3E7E86" stroke-width="5" opacity=".6"`) + circ(-170, -40, 9, '#0A1A1E') +
    path('M-20 -140 Q10 -200 60 -146', 'none', `stroke="#2C6470" stroke-width="14" stroke-linecap="round"`), { sx: -dir, sy: 1 }), { x, y, s, o });
}
function orb(x, y, t, { r = 18, o = 1 } = {}) {
  const p = .8 + .2 * Math.sin(t * 3);
  return g(circ(0, 0, r * 6 * p, 'url(#glowGold)') + circ(0, 0, r, '#FFF1C8'), { x, y, o });
}
function lightning(t, every = 3.1, o = 1) {
  const ph = (t % every) / every; const fl = ph < .04 ? 1 : ph < .07 ? .4 : 0;
  return fl ? rect(0, 0, W, GROUND_Y, '#E8F0EE', `opacity="${f(fl * .35 * o * 100) / 100}"`) : '';
}
function arabicLines(lines, x, y, { size = 62, gap = 92, o = 1, col = P.gold2 } = {}) {
  return g(lines.map((l, i) => `<text x="0" y="${i * gap}" text-anchor="middle" direction="rtl" font-family="Amiri" font-weight="700" font-size="${size}" fill="${col}">${l}</text>`).join(''), { x, y, o });
}

// ---------------- town at night / day (Medine sokakları, ev, kapı) ----------------
function townHouses(t, { y = FLOOR, lit = 1, day = 0, seed = 51 } = {}) {
  const R = rnd(seed); let s = '';
  const cols = day ? ['#C9A877', '#B9956A', '#D6B98B'] : ['#2E4A3E', '#284236', '#33503F'];
  for (let i = 0, x = -60; x < W + 60; i++) {
    const w = 190 + R() * 120, h = 260 + R() * 220, c = cols[i % 3];
    s += rect(x, y - h, w, h, c) + rect(x - 6, y - h - 14, w + 12, 16, shade(c, -14));
    const wl = .55 + .45 * Math.sin(t * .7 + i);
    if (R() > .3) s += path(archPath(x + w * .5, y - h * .45, 46, 70), day ? '#5A3E26' : `rgba(255,214,140,${f(lit * wl * 100) / 100})`);
    s += path(archPath(x + w * .25, y, 52, 100), day ? '#6A4A2C' : '#152620');
    x += w + 10;
  }
  return s;
}
function nightTown(t, { day = 0 } = {}) {
  let s = rect(0, 0, W, GROUND_Y, day ? 'url(#skyDawn)' : 'url(#skyNight)');
  if (!day) s += stars(t, { n: 55, y0: 380, y1: 760 }) + moon(860, 470, 40);
  else s += sun(860, 560, 60);
  s += g(townHouses(t, { y: FLOOR - 40, day, seed: 9 }), { o: .55 }) + palm(120, FLOOR - 40, .9, day ? '#4E6E4A' : '#1E3A30') + townHouses(t, { day });
  return s + rect(0, FLOOR - 6, W, GROUND_Y - FLOOR + 6, day ? '#B08E62' : '#1A2E26');
}
function jar(x, y, s = 1, col = '#B07A4A') {
  return g(path('M-34 0 Q-50 -60 -26 -96 L-18 -110 L18 -110 L26 -96 Q50 -60 34 0Z', col) + rect(-22, -118, 44, 12, shade(col, -20), 4) + path('M-30 -60 Q0 -50 30 -60', 'none', `stroke="${shade(col, 25)}" stroke-width="5" opacity=".6"`), { x, y, s });
}
function balance(x, y, s = 1, t = 0) {
  const tilt = Math.sin(t * 1.3) * 3;
  return g(rect(-6, -220, 12, 220, P.gold) + rect(-60, -8, 120, 12, P.goldD, 4) + g(rect(-150, -4, 300, 8, P.gold, 4) +
    line(-140, 0, -170, 90, P.gold, 3) + line(-140, 0, -110, 90, P.gold, 3) + path('M-190 90 Q-140 130 -90 90Z', P.gold) +
    line(140, 0, 110, 90, P.gold, 3) + line(140, 0, 170, 90, P.gold, 3) + path('M90 90 Q140 130 190 90Z', P.gold), { y: -220, r: tilt }) + circ(0, -226, 14, P.gold2), { x, y, s });
}

// ---------------- desert (sun, dunes, heat) ----------------
function desertDay(t, { heat = 1 } = {}) {
  let s = `<rect x="0" y="0" width="${W}" height="${GROUND_Y}" fill="url(#skyDawn)"/>` + sun(780, 600, 80);
  s += dunes(1000, '#B48A55', 61, 50) + dunes(1080, '#C79B60', 63, 40) + dunes(FLOOR - 10, '#D4A96C', 65, 22);
  if (heat) for (let i = 0; i < 5; i++) s += path(`M${120 + i * 200} ${980 - Math.sin(t * 2 + i) * 6} q20 -14 40 0 t40 0 t40 0`, 'none', `stroke="#FFF2D0" stroke-width="3" opacity="${f(.25 * heat * 100) / 100}"`);
  return s;
}
