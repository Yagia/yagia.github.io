// Scene kit shared by all stories: timing helpers + reusable settings (night exterior, cave, warm room, pasture).
const norm = s => s.toLocaleLowerCase(window.LANG === 'en' ? 'en' : 'tr').replace(/[^\p{L}\p{N}']/gu, '');
// global time when `word` (prefix match) is spoken inside segment idx (nth occurrence)
// ---- language: page.html?lang=en loads stories/<id>/en.js, which calls applyEN({...}) ----
window.LANG = window.LANG || (typeof location !== 'undefined' && new URLSearchParams(location.search).get('lang')) || 'tr';
// on-screen words inside scenes: loc('HARAM') -> STORY.en.str['HARAM'] in English
function loc(s) { const m = window.STORY && window.STORY.en && window.STORY.en.str; return (window.LANG === 'en' && m && m[s] != null) ? m[s] : s; }
function applyEN(EN) {
  if (window.LANG !== 'en') return;
  const S = window.STORY; S.en = EN;
  for (const k of ['label', 'source', 'caption']) if (EN[k]) S[k] = EN[k];
  EN.segments.forEach((e, i) => { if (e.title) S.segments[i].title = e.title; S.segments[i].text = e.text; });
}
function wt(idx, word, nth = 0) {
  const m = window.LANG === 'en' && window.STORY && window.STORY.en && window.STORY.en.wt;
  // STORY.en.wt maps the Turkish sync word to the English one: { 'ısırdı': 'bit', 'ertesi#1': ['next', 1] }
  if (m) {
    // keys: 'word', 'word#nth', or per segment '3:word' / '3:word#nth' (most specific wins)
    const exact = m[`${idx}:${word}#${nth}`] ?? m[`${word}#${nth}`], plain = m[`${idx}:${word}`] ?? m[word];
    if (exact != null) { [word, nth] = Array.isArray(exact) ? [exact[0], exact[1] ?? 0] : [exact, 0]; }
    else if (plain != null) { if (Array.isArray(plain)) [word, nth] = [plain[0], plain[1] ?? nth]; else word = plain; }
  }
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

// ---------------- generic props (sacks, fire & pot, tent, log, protection dome, smoke, text) ----------------
function sack(x, y, s = 1, col = '#B99A6A') {
  return g(path('M-46 0 Q-62 -60 -34 -104 L-20 -118 Q0 -128 20 -118 L34 -104 Q62 -60 46 0 Z', col, `stroke="${shade(col, -30)}" stroke-width="3"`) +
    path('M-22 -112 Q0 -100 22 -112', 'none', `stroke="${shade(col, -45)}" stroke-width="6" stroke-linecap="round"`) +
    path('M-14 -122 L-24 -140 M14 -122 L24 -140', 'none', `stroke="${shade(col, -20)}" stroke-width="7" stroke-linecap="round"`) +
    path('M-30 -60 Q0 -48 30 -60', 'none', `stroke="${shade(col, 20)}" stroke-width="4" opacity=".5"`), { x, y, s });
}
function datesBasket(x, y, s = 1) {
  let d = ''; const R = rnd(17);
  for (let i = 0; i < 14; i++) d += `<ellipse cx="${f(-50 + R() * 100)}" cy="${f(-44 - R() * 26)}" rx="11" ry="7" fill="${['#6A3A1E', '#7E4824', '#5A3018'][i % 3]}"/>`;
  return g(d + path('M-64 -46 L64 -46 L50 0 L-50 0 Z', '#A07A48', `stroke="#6A4A2C" stroke-width="3"`) + path('M-58 -30 L58 -30 M-54 -15 L54 -15', 'none', 'stroke="#6A4A2C" stroke-width="3" opacity=".6"'), { x, y, s });
}
function fire(x, y, s = 1, t = 0, o = 1) {
  const fl = k => Math.sin(t * 9 + k) * 6;
  return g(circ(0, -40, 170, 'url(#glowWarm)', `opacity="${f((.75 + .15 * Math.sin(t * 7)) * 100) / 100}"`) +
    rect(-60, -10, 120, 16, '#4A3020', 6, 'transform="rotate(12)"') + rect(-60, -10, 120, 16, '#5A3A24', 6, 'transform="rotate(-12)"') +
    path(`M-34 0 Q-40 -50 ${-10 + fl(1)} -96 Q0 -60 8 -80 Q${30 + fl(2)} -120 22 -60 Q44 -40 34 0Z`, '#F08A3A') +
    path(`M-18 0 Q-20 -36 ${-2 + fl(3)} -64 Q14 -40 18 0Z`, '#FFD27A'), { x, y, s, o });
}
// cauldron hanging on a tripod; lift raises the pot so a fire() under it stays visible
function pot(x, y, s = 1, t = 0, steam = 1, lift = 70) {
  let st = '';
  for (let i = 0; i < 3; i++) { const ph = (t * .5 + i / 3) % 1; st += circ(-20 + i * 20 + Math.sin(t * 2 + i) * 8, -110 - lift - ph * 120, 14 + ph * 18, P.cream2, `opacity="${f(steam * (1 - ph) * .35 * 100) / 100}"`); }
  return g(st + line(-80 - lift * .1, -150 - lift, -84, 6, '#3A2A1E', 6) + line(80 + lift * .1, -150 - lift, 84, 6, '#3A2A1E', 6) + line(-84, -150 - lift, 84, -150 - lift, '#3A2A1E', 6) + line(0, -150 - lift, 0, -96 - lift, '#2A1E14', 3) +
    g(path('M-58 -96 L58 -96 Q66 -40 30 -20 L-30 -20 Q-66 -40 -58 -96Z', '#2E2A26', 'stroke="#1A1614" stroke-width="3"') + rect(-64, -102, 128, 10, '#45403A', 4), { y: -lift }), { x, y, s });
}
function tent(x, y, s = 1, col = '#6E5A44', glow = 0) {
  return g((glow ? circ(0, -120, 200, 'url(#glowWarm)', `opacity="${f(glow * .6 * 100) / 100}"`) : '') +
    path('M-220 0 L-150 -170 Q0 -230 150 -170 L220 0 Z', col, `stroke="${shade(col, -30)}" stroke-width="3"`) +
    path('M-40 0 L0 -150 L40 0 Z', '#140E08') + line(-150, -170, -150, 0, shade(col, -40), 6) + line(150, -170, 150, 0, shade(col, -40), 6) +
    path('M-150 -170 Q0 -200 150 -170', 'none', `stroke="${shade(col, 25)}" stroke-width="4" opacity=".6"`), { x, y, s });
}
// floating / cut wooden log; open 0..1 splits it, showing coins
function logWood(x, y, { s = 1, r = 0, open = 0, t = 0, glow = 0 } = {}) {
  const sp = open * 40;
  const half = (dy, top) => path(top ? 'M-150 0 L150 0 Q160 -30 150 -44 L-150 -44 Q-160 -30 -150 0Z' : 'M-150 0 L150 0 Q160 30 150 44 L-150 44 Q-160 30 -150 0Z', '#7A5230', `stroke="#4A3020" stroke-width="3" transform="translate(0 ${dy})"`);
  let s2 = half(-sp, true) + half(sp, false) + `<ellipse cx="-150" cy="0" rx="14" ry="${f(44 + sp)}" fill="#A07A48" opacity="${open > 0 ? 0 : 1}"/>` + path('M-110 -24 L60 -24 M-80 20 L120 20', 'none', 'stroke="#5A3A20" stroke-width="3" opacity=".5"');
  if (open > 0) s2 += g(coins(0, 0, 6, t, 1) + `<rect x="34" y="-24" width="54" height="36" rx="3" fill="#F1E6CC" transform="rotate(-8)"/>`, { y: 10, o: clamp(open * 2) });
  if (glow > 0) s2 = circ(0, 0, 200, 'url(#glowGold)', `opacity="${f(glow * 100) / 100}"`) + s2;
  return g(s2, { x, y, s, r });
}
// translucent gold dome over a sleeper / person (protection)
function shieldDome(cx, by, rx, ry, t, o = 1) {
  if (o <= 0) return '';
  const p = .85 + .15 * Math.sin(t * 2.2);
  const d = `M${cx - rx} ${by} A${rx} ${ry} 0 0 1 ${cx + rx} ${by} Z`;
  let s = `<path d="${d}" fill="${P.gold2}" opacity="${f(.10 * p * o * 100) / 100}"/>` +
    `<path d="M${cx - rx} ${by} A${rx} ${ry} 0 0 1 ${cx + rx} ${by}" fill="none" stroke="${P.gold2}" stroke-width="4" opacity="${f(.75 * o * 100) / 100}"/>` +
    `<path d="M${cx - rx} ${by} A${rx} ${ry} 0 0 1 ${cx + rx} ${by}" fill="none" stroke="${P.gold2}" stroke-width="18" opacity="${f(.22 * o * 100) / 100}" filter="url(#blur8)"/>`;
  for (let i = 0; i < 5; i++) { const a = Math.PI * (.15 + .7 * ((t * .12 + i / 5) % 1)); s += circ(cx - Math.cos(a) * rx, by - Math.sin(a) * ry, 5, '#FFF1C8', `opacity="${f(.8 * o * 100) / 100}"`); }
  return s;
}
// dark smoke puffs rising from (x,y); k 0..1 = dissolve progress
function smoke(x, y, t, k = 1, { col = '#0A0F0E', n = 14, seed = 23, spread = 120, o = 1, blur = 'url(#blur8)' } = {}) {
  if (k <= 0) return '';
  const R = rnd(seed); let s = '';
  for (let i = 0; i < n; i++) { const dx = (R() - .5) * spread, ph = R(), up = k * (160 + R() * 260); s += circ(x + dx + Math.sin(t * 1.5 + i) * 20 * k, y - R() * 220 - up, 30 + R() * 40 + k * 40, col, `opacity="${f(clamp(.75 * (1 - k * .9) - ph * .2) * o * 100) / 100}"`); }
  return g(s, { filter: blur });
}
// shadowy hooded figure (a thief / a devil in human form) — faceless, dark
function shadowFigure(o) {
  return figure({ robe: '#1E2427', wrap: '#2A3236', beard: false, beardCol: '#1E2427', ...o });
}
function svgText(str, x, y, { size = 34, col = P.cream, o = 1, weight = 800, font = 'Nunito', anchor = 'middle', ls = 0 } = {}) {
  return `<text x="${f(x)}" y="${f(y)}" text-anchor="${anchor}" font-family="${font}" font-weight="${weight}" font-size="${size}" fill="${col}" letter-spacing="${ls}" opacity="${f(o * 100) / 100}">${str}</text>`;
}
// small row of n night markers (crescents), the first `on` lit
function nightMarks(cx, y, n, on, t) {
  let s = '';
  for (let i = 0; i < n; i++) { const x = cx + (i - (n - 1) / 2) * 90, lit = i < on; s += g(circ(0, 0, 26, lit ? P.gold2 : '#2A3E36') + circ(11, -6, 23, lit ? '#0A271F' : '#0E241D') + (lit ? circ(0, 0, 60, 'url(#glowSoft)') : ''), { x, y }); }
  return s;
}
function bell(x, y, s = 1, col = '#B08A4A') {
  return g(path('M-34 0 Q-36 -50 0 -62 Q36 -50 34 0 L44 10 L-44 10 Z', col, `stroke="${shade(col, -40)}" stroke-width="3"`) + circ(0, 16, 9, shade(col, -30)) + rect(-6, -76, 12, 16, shade(col, -30), 4), { x, y, s });
}
function horn(x, y, s = 1, col = '#C9B07A') {
  return g(path('M-60 -6 Q0 -16 50 -40 L60 10 Q0 0 -60 6 Z', col, `stroke="${shade(col, -40)}" stroke-width="3"`) + `<ellipse cx="55" cy="-15" rx="10" ry="26" fill="${shade(col, -30)}"/>`, { x, y, s });
}
// expanding arcs (a voice / the adhan) from (x,y) towards dir (1 right, -1 left, 0 both)
function soundWaves(x, y, t, o = 1, { dir = 0, n = 4, col = P.gold2, maxR = 360 } = {}) {
  if (o <= 0) return '';
  let s = '';
  for (let i = 0; i < n; i++) {
    const ph = (t * .6 + i / n) % 1, r = 40 + ph * (maxR - 40), a = f(clamp(1 - ph) * .7 * o * 100) / 100;
    const arc = (sgn) => `<path d="M${f(x + sgn * r * .5)} ${f(y - r * .87)} A${f(r)} ${f(r)} 0 0 ${sgn > 0 ? 1 : 0} ${f(x + sgn * r * .5)} ${f(y + r * .87)}" fill="none" stroke="${col}" stroke-width="5" stroke-linecap="round" opacity="${a}"/>`;
    if (dir >= 0) s += arc(1);
    if (dir <= 0) s += arc(-1);
  }
  return s;
}
// gold X over something (rejected idea)
function crossOut(x, y, k, size = 70) {
  if (k <= 0) return '';
  const d = size * k;
  return line(x - size, y - size, x - size + 2 * d, y - size + 2 * d, P.gold2, 9) + (k > .5 ? line(x + size, y - size, x + size - 2 * size * (k - .5) * 2, y - size + 2 * size * (k - .5) * 2, P.gold2, 9) : '');
}

// ---------------- shared additions (Dec 2026 batch): outro, river & orchard, mosque hall, roofs, mihrab room ----------------
// standard closing backdrop: night, lanterns, glowing mihrab, an optional prop in the arch
function outroNight(t, { seed = 41, prop = '' } = {}) {
  let s = rect(0, 0, W, GROUND_Y, '#061A15') + stars(t, { n: 50, y0: 380, y1: 1100, seed, o: .8 }) + rays(540, 760, t, .8, 16, 900);
  s += lantern(150, 520, 1, t, 0) + lantern(930, 560, 1, t, 1.3) + lantern(300, 440, .7, t, 2.1) + lantern(780, 430, .7, t, .7);
  return s + mihrabGlow(t, 540, FLOOR + 10, 440, 640) + prop;
}
// flowing river band across the scene
function river(t, { y = 1040, h = 110, col = '#1D5A52', col2 = '#2E7A6E', day = 1 } = {}) {
  let s = rect(0, y, W, h, col);
  for (let i = 0; i < 9; i++) { const x = ((i * 160 + t * 70) % (W + 200)) - 100; s += path(`M${f(x)} ${y + 22 + (i % 3) * 30} q30 -10 60 0 t60 0`, 'none', `stroke="${col2}" stroke-width="5" stroke-linecap="round" opacity="${day ? .8 : .5}"`); }
  return s;
}
function apple(x, y, s = 1, { bite = 0, r = 0 } = {}) {
  let a = circ(0, 0, 26, '#C8463A') + circ(-8, -8, 8, '#E87A6A', 'opacity=".6"') + path('M0 -24 Q2 -38 8 -42', 'none', 'stroke="#4A3424" stroke-width="4" stroke-linecap="round"') + path('M4 -32 Q22 -44 26 -30 Q12 -24 4 -32Z', '#5E8A4A');
  if (bite) a += circ(22, -4, 14 * bite, '#F4E9D2') + circ(24, 10, 11 * bite, '#F4E9D2');
  return g(a, { x, y, s, r });
}
function appleTree(x, y, s = 1, t = 0, { fruit = 6, col = '#3E6E4A' } = {}) {
  let ap = ''; const R = rnd(77 + Math.round(x));
  for (let i = 0; i < fruit; i++) ap += apple(-90 + R() * 180, -250 + R() * 120, .75);
  return g(tree(0, 0, 1, col) + ap, { x, y, s, r: Math.sin(t * .8 + x) * .6 });
}
function fence(y, { x0 = 0, x1 = W, col = '#6A4A2C' } = {}) {
  let s = rect(x0, y - 70, x1 - x0, 10, col, 4) + rect(x0, y - 36, x1 - x0, 10, col, 4);
  for (let x = x0 + 20; x < x1; x += 70) s += rect(x, y - 96, 14, 96, shade(col, -10), 4);
  return s;
}
// columned prayer hall interior (Şam, Medine mescidi)
function mosqueHall(t, { lamp = 1, warm = 1 } = {}) {
  let s = rect(0, 0, W, GROUND_Y, warm ? '#1C2A20' : '#0E2019');
  for (let i = 0; i < 4; i++) { const cx = 135 + i * 270; s += path(archPath(cx, 900, 230, 420), '#13211A') + archFrame(cx, 900, 230, 420, { o: .5, glow: .2 }); }
  for (let i = 0; i < 5; i++) s += rect(i * 270 - 22, 470, 44, 700, '#2A3A2E') + rect(i * 270 - 30, 450, 60, 26, '#34483A', 4);
  if (lamp) for (let i = 0; i < 3; i++) s += lantern(270 + i * 270, 400, .7, t, i);
  s += rect(0, FLOOR - 6, W, GROUND_Y - FLOOR + 6, '#5A2E26');
  for (let x = 0; x < W; x += 120) s += path(archPath(x + 60, FLOOR + 30, 90, 46), 'none', `stroke="${P.gold}" stroke-width="2" opacity=".35"`);
  return s;
}
// flat roofs of a town seen from above the skyline, at night
function roofTops(t, { y = 900 } = {}) {
  let s = rect(0, 0, W, GROUND_Y, 'url(#skyNight)') + stars(t, { n: 50, y0: 360, y1: 760, seed: 18 }) + moon(840, 480, 38);
  s += g(path('M60 0 L60 -260 Q120 -340 180 -260 L180 0Z', '#18302A') + rect(108, -330, 24, 70, '#18302A') + circ(120, -340, 14, P.gold), { x: 40, y });
  const R = rnd(5);
  for (let x = -20; x < W; x += 230) { const h = 60 + R() * 90; s += rect(x, y - h, 220, GROUND_Y - y + h, '#21392F') + rect(x - 6, y - h - 12, 232, 14, '#2C4A3D'); }
  return s;
}
// golden calligraphic word with a soft halo
function goldWord(str, x, y, { size = 110, o = 1, sub = '', subSize = 40 } = {}) {
  if (o <= 0) return '';
  return g(circ(0, -size * .3, size * 2.2, 'url(#glowSoft)') + `<text x="0" y="0" text-anchor="middle" font-family="Amiri" font-weight="700" font-size="${size}" fill="${P.gold2}" direction="rtl">${str}</text>` +
    (sub ? svgText(loc(sub), 0, size * .75, { size: subSize, col: P.cream, weight: 800 }) : ''), { x, y, o, s: .9 + .1 * o });
}
// numbered-list format ("Uyumadan önce 4 sünnet"): gold medallion with the item number, k = appear progress
function listBadge(n, total, x = 540, y = 470, k = 1, t = 0) {
  if (k <= 0) return '';
  let dots = '';
  for (let i = 1; i <= total; i++) dots += circ((i - (total + 1) / 2) * 30, 96, 8, i <= n ? P.gold2 : '#2A4A3E');
  return g(circ(0, 0, 120, 'url(#glowGold)', 'opacity=".55"') + circ(0, 0, 64, '#0F3328', `stroke="${P.gold}" stroke-width="5"`) +
    circ(0, 0, 52, 'none', `stroke="${P.gold2}" stroke-width="1.5" opacity=".6"`) +
    svgText(String(n), 0, 26, { size: 78, col: P.gold2, weight: 900, font: 'Playfair Display' }) + dots, { x, y, s: .6 + .4 * ease.back(clamp(k)), o: clamp(k * 2) });
}
// bed with a person lying on the right side (faceless), facing the viewer's left
function bedSide(x, y, t, { s = 1, robe = '#4E6878', blanket = '#3F6E5C' } = {}) {
  const br = Math.sin(t * 1.4) * 2;
  return g(rect(-200, -40, 400, 40, '#6E4A2E', 10) + rect(-210, -90, 26, 90, '#5A3A22', 8) + rect(184, -70, 26, 70, '#5A3A22', 8) +
    rect(-180, -70, 120, 34, '#E6D6B4', 16) + path(`M-120 -44 Q-90 ${-100 - br} 40 ${-96 - br} Q170 -90 178 -40 Z`, blanket) +
    circ(-128, -76, 30, P.skin) + path('M-158 -76 Q-140 -118 -104 -100 Q-120 -84 -158 -76Z', P.cream), { x, y, s });
}
