// İmsakiye kıssa engine — drawing primitives (SVG strings). Deterministic: everything is a function of t.
const W = 1080, H = 1920;
const P = {
  bg0: '#06191A', bg0b: '#061C16', bg1: '#0A271F', bg2: '#0F3328', bg3: '#174334', bg4: '#21563F',
  gold: '#D8B064', gold2: '#F1D697', goldD: '#9C7A3C', cream: '#F4E9D2', cream2: '#E6D6B4',
  ink: '#03110D', skin: '#E8CFAE', skin2: '#D9B88F', rock: '#2B3B33', rock2: '#3A4E43', rock3: '#1C2923',
  warm0: '#2A1C10', warm1: '#4A321C', warm2: '#7A5530', warm3: '#C08A4E', warm4: '#F0C27A',
  robes: ['#8C5A3C', '#3F6E5C', '#6B4E7A', '#A0803E', '#4E6A8A', '#7A3E3E', '#5E7A4A', '#B9A27A'],
};

// ---------- math / easing ----------
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, k) => a + (b - a) * k;
const ease = {
  lin: k => k,
  io: k => k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2,
  out: k => 1 - Math.pow(1 - k, 3),
  in: k => k * k * k,
  back: k => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(k - 1, 3) + c1 * Math.pow(k - 1, 2); },
};
// progress of t inside [a,b] with easing
const prog = (t, a, b, e = ease.io) => e(clamp((t - a) / (b - a)));
// fade in at a (dur d), fade out at b (dur d)
const vis = (t, a, b, d = .4) => clamp((t - a) / d) * clamp((b - t) / d);
function rnd(seed) { let s = seed >>> 0 || 1; return () => { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; return ((s >>> 0) % 100000) / 100000; }; }
const f = n => (Math.round(n * 10) / 10);

// ---------- primitives ----------
const g = (inner, { x = 0, y = 0, s = 1, r = 0, o = 1, sx, sy, filter, cls } = {}) =>
  `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(r)}) scale(${sx ?? s} ${sy ?? s})"${o < 1 ? ` opacity="${f(o * 100) / 100}"` : ''}${filter ? ` filter="${filter}"` : ''}${cls ? ` class="${cls}"` : ''}>${inner}</g>`;
const rect = (x, y, w, h, fill, rx = 0, extra = '') => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${rx}" fill="${fill}" ${extra}/>`;
const circ = (cx, cy, r, fill, extra = '') => `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r)}" fill="${fill}" ${extra}/>`;
const path = (d, fill, extra = '') => `<path d="${d}" fill="${fill}" ${extra}/>`;
const line = (x1, y1, x2, y2, stroke, w = 4, extra = '') => `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" ${extra}/>`;

// shared <defs>
function defs() {
  return `<defs>
  <radialGradient id="glowGold"><stop offset="0" stop-color="${P.gold2}" stop-opacity=".95"/><stop offset=".35" stop-color="${P.gold}" stop-opacity=".45"/><stop offset="1" stop-color="${P.gold}" stop-opacity="0"/></radialGradient>
  <radialGradient id="glowWarm"><stop offset="0" stop-color="#FFE2A8" stop-opacity=".9"/><stop offset=".4" stop-color="${P.warm4}" stop-opacity=".35"/><stop offset="1" stop-color="${P.warm3}" stop-opacity="0"/></radialGradient>
  <radialGradient id="glowSoft"><stop offset="0" stop-color="${P.gold2}" stop-opacity=".35"/><stop offset="1" stop-color="${P.gold2}" stop-opacity="0"/></radialGradient>
  <linearGradient id="skyNight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#041512"/><stop offset=".55" stop-color="${P.bg1}"/><stop offset="1" stop-color="${P.bg3}"/></linearGradient>
  <linearGradient id="skyDawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0E3A2E"/><stop offset=".5" stop-color="#3E6B4E"/><stop offset=".8" stop-color="#C9A265"/><stop offset="1" stop-color="#F1D697"/></linearGradient>
  <linearGradient id="roomWarm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2E2014"/><stop offset="1" stop-color="#4C3420"/></linearGradient>
  <linearGradient id="fadeV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".12" stop-color="#fff"/><stop offset=".88" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
  <mask id="sceneMask"><rect x="0" y="0" width="${W}" height="${H}" fill="url(#fadeV)"/></mask>
  <filter id="blur8"><feGaussianBlur stdDeviation="8"/></filter>
  <filter id="blur20"><feGaussianBlur stdDeviation="20"/></filter>
  <filter id="soft2"><feGaussianBlur stdDeviation="2"/></filter>
  </defs>`;
}

// ---------- environment ----------
function stars(t, { n = 70, y0 = 0, y1 = 700, seed = 7, o = 1 } = {}) {
  const R = rnd(seed); let s = '';
  for (let i = 0; i < n; i++) {
    const x = R() * W, y = y0 + R() * (y1 - y0), r = .8 + R() * 2.2, ph = R() * 6.28, sp = .6 + R() * 1.6;
    const a = (.35 + .65 * (.5 + .5 * Math.sin(t * sp + ph))) * o;
    s += circ(x, y, r, P.cream, `opacity="${f(a * 100) / 100}"`);
  }
  return s;
}
function moon(x, y, r = 46, o = 1) {
  return g(circ(0, 0, r * 3.2, 'url(#glowSoft)') + circ(0, 0, r, P.gold2) + circ(r * .42, -r * .22, r * .92, 'url(#skyNight)'), { x, y, o });
}
function sun(x, y, r = 70, o = 1) {
  return g(circ(0, 0, r * 4, 'url(#glowWarm)') + circ(0, 0, r, '#FFE6AE'), { x, y, o });
}
// layered mountains; top edge gets a gold rim
function mountains(t, { y = 980, seed = 3, color = P.bg2, rim = P.gold, rimO = .5, amp = 160, n = 6 } = {}) {
  const R = rnd(seed); let pts = [[-40, y]];
  const step = (W + 80) / n;
  for (let i = 0; i <= n; i++) pts.push([-40 + i * step + (R() - .5) * step * .4, y - amp * (.35 + R() * .65)]);
  pts.push([W + 40, y]);
  const d = 'M' + pts.map(p => p.map(f).join(' ')).join(' L') + ` L${W + 40} ${H} L-40 ${H} Z`;
  const rimD = 'M' + pts.slice(1, -1).map(p => p.map(f).join(' ')).join(' L');
  return path(d, color) + `<path d="${rimD}" fill="none" stroke="${rim}" stroke-width="3" opacity="${rimO}"/>`;
}
function dunes(y, color, seed = 11, amp = 40) {
  const R = rnd(seed); let d = `M-40 ${y}`;
  for (let x = -40; x <= W + 40; x += 180) d += ` Q${x + 90} ${y - amp * (0.4 + R())} ${x + 180} ${y + (R() - .5) * 20}`;
  return path(d + ` L${W + 40} ${H} L-40 ${H} Z`, color);
}
function rain(t, { o = 1, n = 90, seed = 5, color = P.cream2 } = {}) {
  const R = rnd(seed); let s = '';
  for (let i = 0; i < n; i++) {
    const x0 = R() * (W + 300) - 150, sp = 900 + R() * 600, len = 40 + R() * 40, ph = R();
    const y = ((t * sp + ph * 2200) % 2200) - 200, x = x0 - y * .18;
    s += line(x, y, x - len * .18, y + len, color, 2.2, `opacity="${f((.25 + R() * .35) * o * 100) / 100}"`);
  }
  return s;
}
function palm(x, y, s = 1, color = P.bg4) {
  let fr = '';
  for (let i = 0; i < 6; i++) { const a = -150 + i * 60; fr += g(path('M0 0 Q60 -30 120 10 Q60 -10 0 0Z', color), { r: a }); }
  return g(path('M-8 0 Q-14 -120 4 -240 L14 -240 Q-2 -120 8 0Z', color) + g(fr, { y: -240 }), { x, y, s });
}
function lantern(x, y, s = 1, t = 0, ph = 0) {
  const sw = Math.sin(t * 1.3 + ph) * 3;
  const glow = .75 + .25 * Math.sin(t * 2.1 + ph);
  return g(line(0, -400, 0, -40, P.goldD, 2) +
    g(circ(0, 30, 90, 'url(#glowGold)', `opacity="${f(glow * 100) / 100}"`) +
      path('M-14 -40 L14 -40 L22 -20 L-22 -20Z', P.goldD) +
      path('M-24 -20 L24 -20 L30 40 Q0 70 -30 40Z', P.gold, 'opacity=".95"') +
      path('M-16 -12 L16 -12 L20 34 Q0 54 -20 34Z', '#FFE9B8') +
      path('M-10 52 L10 52 L4 72 L-4 72Z', P.goldD), { r: sw }), { x, y, s });
}
// pointed mihrab arch frame (outline) centred at cx, bottom at by
function archPath(cx, by, w, h) {
  const l = cx - w / 2, r = cx + w / 2, top = by - h, sh = by - h + w * .55;
  return `M${l} ${by} L${l} ${sh} Q${l} ${top + w * .12} ${cx} ${top} Q${r} ${top + w * .12} ${r} ${sh} L${r} ${by} Z`;
}
function archFrame(cx, by, w, h, { o = 1, glow = .6 } = {}) {
  const d = archPath(cx, by, w, h);
  return g(`<path d="${d}" fill="none" stroke="${P.gold}" stroke-width="5"/>` +
    `<path d="${archPath(cx, by - 14, w - 28, h - 28)}" fill="none" stroke="${P.gold2}" stroke-width="1.5" opacity=".6"/>` +
    `<path d="${d}" fill="none" stroke="${P.gold2}" stroke-width="14" opacity="${glow * .25}" filter="url(#blur8)"/>`, { o });
}

// ---------- characters ----------
// Faceless flat figures, front/3-4 view. Feet at (0,0). dir: 1 faces right, -1 left (head turn + walking direction).
// Arm angles per side: [upper, relative-elbow] in degrees; 0 = hanging down, 90 = horizontal outward, 180 = straight up,
// negative = inward (towards the body centre).
const POSES = {
  stand: { L: [7, 3], R: [7, 3] },
  dua: { L: [20, 155], R: [20, 155] },
  hold: { L: [12, -94], R: [12, -94] },
  offer: { L: [7, 3], R: [72, 12], side: true },
  point: { L: [7, 3], R: [88, 4], side: true },
  stop: { L: [7, 3], R: [38, 118], side: true },
  joy: { L: [150, 12], R: [150, 12] },
  hug: { L: [30, -110], R: [30, -110] },
};
function arm(sx, sy, side, a1, a2, col, len1 = 50, len2 = 46, w = 16) {
  const r1 = a1 * Math.PI / 180, r2 = (a1 + a2) * Math.PI / 180;
  const ex = sx + Math.sin(r1) * len1 * side, ey = sy + Math.cos(r1) * len1;
  const hx = ex + Math.sin(r2) * len2 * side, hy = ey + Math.cos(r2) * len2;
  return { svg: `<path d="M${f(sx)} ${f(sy)} L${f(ex)} ${f(ey)} L${f(hx)} ${f(hy)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`, hx, hy };
}
function figure(o) {
  const { x = 0, y = 0, s = 1, dir = 1, robe = P.robes[0], wrap = P.cream, beard = true, beardCol = '#5A4632',
    pose = 'stand', t = 0, walk = 0, sit = false, op = 1, holding = null, child = false, elder = false, bob = 0, shadow = true, hair = null, scarf = null } = o;
  const pz = POSES[pose] || POSES.stand;
  // which physical side gets the "R" (active) arm: the side the figure faces
  let L = pz.L.slice(), R = pz.R.slice();
  const ph = walk ? t * 7.5 : 0;
  if (walk) { L = [12 + Math.sin(ph) * 14, 6]; R = [12 - Math.sin(ph) * 14, 6]; }
  const body_h = sit ? 112 : 198;
  const by = -body_h + (walk ? -Math.abs(Math.sin(ph)) * 5 : 0) + Math.sin(t * 1.6 + x * .013) * 1.2 + bob;
  const dark = shade(robe, -22), sleeve = shade(robe, -12);
  let legs = '';
  if (!sit) {
    const lx = walk ? Math.sin(ph) * 9 : 0, ly = walk ? Math.max(0, Math.sin(ph)) * -6 : 0, ry = walk ? Math.max(0, -Math.sin(ph)) * -6 : 0;
    legs = rect(-21 + lx, -16 + ly, 17, 16, '#2A211A', 7) + rect(4 - lx, -16 + ry, 17, 16, '#2A211A', 7);
  }
  let robeD;
  if (sit) robeD = `M-28 ${by + 18} Q-30 ${by + 3} -14 ${by} L14 ${by} Q30 ${by + 3} 28 ${by + 18} L40 -34 Q74 -22 70 -6 Q66 2 50 2 L-50 2 Q-66 2 -70 -6 Q-74 -22 -40 -34 Z`;
  else robeD = `M-28 ${by + 18} Q-30 ${by + 3} -14 ${by} L14 ${by} Q30 ${by + 3} 28 ${by + 18} L40 -16 Q42 -4 32 -4 L-32 -4 Q-42 -4 -40 -16 Z`;
  const shadowSvg = shadow ? `<ellipse cx="0" cy="2" rx="${sit ? 80 : 52}" ry="10" fill="#000" opacity=".28"/>` : '';
  const collar = path(`M-12 ${by + 1} Q0 ${by + 22} 12 ${by + 1}`, 'none', `stroke="${dark}" stroke-width="5" stroke-linecap="round"`);
  const sash = path(`M-31 ${by + 74} L31 ${by + 74} L32 ${by + 86} L-32 ${by + 86}Z`, shade(robe, 30), 'opacity=".75"');
  const fold = path(`M0 ${by + 90} L0 ${sit ? -30 : -12}`, 'none', `stroke="${dark}" stroke-width="3" opacity=".5"`);
  const shY = by + 24;
  const sideR = dir, sideL = -dir;
  const aL = arm(27 * sideL, shY, sideL, L[0], L[1], sleeve);
  const aR = arm(27 * sideR, shY, sideR, R[0], R[1], sleeve);
  const hr = 29, headY = by - 33, hx = dir * 3;
  let head = (scarf ? path(`M${hx - hr - 9} ${headY + hr + 26} Q${hx - hr - 14} ${headY - hr - 16} ${hx} ${headY - hr - 14} Q${hx + hr + 14} ${headY - hr - 16} ${hx + hr + 9} ${headY + hr + 26} Q${hx} ${headY + hr + 40} ${hx - hr - 9} ${headY + hr + 26}Z`, scarf) : '') + circ(hx, headY, hr, P.skin) + path(`M${hx - hr} ${headY} Q${hx - hr} ${headY + hr} ${hx} ${headY + hr} Q${hx - hr * .55} ${headY + hr * .6} ${hx - hr} ${headY}Z`, P.skin2, 'opacity=".55"');
  if (scarf) head += path(`M${hx - hr - 2} ${headY + 6} Q${hx - hr} ${headY - hr - 6} ${hx} ${headY - hr - 6} Q${hx + hr} ${headY - hr - 6} ${hx + hr + 2} ${headY + 6} Q${hx + hr * .7} ${headY - hr * .55} ${hx} ${headY - hr * .62} Q${hx - hr * .7} ${headY - hr * .55} ${hx - hr - 2} ${headY + 6}Z`, scarf) + path(`M${hx - hr * .8} ${headY + hr * .7} Q${hx} ${headY + hr * 1.25} ${hx + hr * .8} ${headY + hr * .7}`, 'none', `stroke="${shade(scarf, -25)}" stroke-width="4" opacity=".6"`);
  if (beard && !scarf) head += path(`M${hx - hr * .86} ${headY + 2} Q${hx - hr * .7} ${headY + hr * 1.75} ${hx} ${headY + hr * 1.78} Q${hx + hr * .7} ${headY + hr * 1.75} ${hx + hr * .86} ${headY + 2} Q${hx + hr * .5} ${headY + hr * .5} ${hx} ${headY + hr * .62} Q${hx - hr * .5} ${headY + hr * .5} ${hx - hr * .86} ${headY + 2}Z`, elder ? '#ECE7DE' : beardCol);
  if (hair) head += path(`M${hx - hr - 1} ${headY + 4} Q${hx - hr - 2} ${headY - hr - 6} ${hx} ${headY - hr - 5} Q${hx + hr + 2} ${headY - hr - 6} ${hx + hr + 1} ${headY + 4} Q${hx} ${headY - hr * .55} ${hx - hr - 1} ${headY + 4}Z`, hair);
  if (wrap && !scarf) head += path(`M${hx - hr - 4} ${headY - 4} Q${hx - hr - 2} ${headY - hr - 16} ${hx} ${headY - hr - 15} Q${hx + hr + 2} ${headY - hr - 16} ${hx + hr + 4} ${headY - 4} Q${hx} ${headY - hr * .62} ${hx - hr - 4} ${headY - 4}Z`, wrap) +
    path(`M${hx - hr} ${headY - 12} Q${hx} ${headY - hr * .95} ${hx + hr} ${headY - 12}`, 'none', `stroke="${shade(wrap, -30)}" stroke-width="3" opacity=".55"`) +
    path(`M${hx + dir * (hr - 2)} ${headY - 8} q${dir * 14} 6 ${dir * 10} 30`, 'none', `stroke="${wrap}" stroke-width="9" stroke-linecap="round"`);
  let held = '';
  const mx = (aL.hx + aR.hx) / 2, my = (aL.hy + aR.hy) / 2;
  if (holding === 'bowl') held = g(path('M-30 0 Q0 30 30 0Z', '#E9DFC9') + rect(-31, -5, 62, 7, '#F6F0E2', 3) + path('M-22 -2 Q0 5 22 -2', 'none', 'stroke="#fff" stroke-width="3" opacity=".7"'), { x: mx, y: my - 4 });
  if (holding === 'staff') held = line(aR.hx, aR.hy - 70, aR.hx + 4 * dir, -2, '#6A4A2C', 7);
  if (holding === 'pouch') held = g(path('M-16 0 Q-22 26 0 28 Q22 26 16 0 Q0 -8 -16 0Z', P.gold) + rect(-8, -8, 16, 8, P.goldD, 3), { x: aR.hx, y: aR.hy });
  const inner = shadowSvg + legs + path(robeD, robe, `stroke="${dark}" stroke-width="2"`) + fold + sash + collar + head +
    aL.svg + aR.svg + circ(aL.hx, aL.hy, 9, P.skin) + circ(aR.hx, aR.hy, 9, P.skin) + held;
  const sc = s * (child ? .6 : 1);
  return g(inner, { x, y, s: sc, o: op });
}
function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16); let r = (n >> 16) + amt, gg = ((n >> 8) & 255) + amt, b = (n & 255) + amt;
  r = clamp(r, 0, 255); gg = clamp(gg, 0, 255); b = clamp(b, 0, 255);
  return '#' + ((1 << 24) + (r << 16) + (gg << 8) + b).toString(16).slice(1);
}
// person lying asleep (on a mat), head at left
function sleeper(x, y, { s = 1, robe = P.robes[4], elder = true, t = 0 } = {}) {
  const br = Math.sin(t * 1.4) * 2;
  return g(rect(-150, -10, 300, 18, '#6E4A2E', 8) +
    path(`M-70 -14 Q-60 ${-62 - br} 30 ${-58 - br} Q120 -50 128 -14 Z`, robe) +
    circ(-100, -42, 30, P.skin) + path('M-128 -40 Q-104 -86 -74 -48 Q-100 -58 -128 -40Z', elder ? '#ECE6DA' : P.cream) +
    path('M-80 -30 Q-74 -6 -96 -16Z', elder ? '#ECE6DA' : '#5A4632'), { x, y, s });
}
function sheep(x, y, s = 1, t = 0, ph = 0) {
  const b = Math.sin(t * 3 + ph) * 2;
  let wool = '';
  [[-22, -40], [0, -48], [22, -40], [-30, -24], [30, -24], [-10, -26], [12, -28]].forEach(([a, c]) => wool += circ(a, c + b, 20, '#EDE6D6'));
  return g(rect(-22, -16, 9, 18, '#2A231C', 3) + rect(12, -16, 9, 18, '#2A231C', 3) + wool + path(`M34 ${-44 + b} Q58 ${-46 + b} 56 ${-26 + b} Q48 ${-14 + b} 34 ${-22 + b}Z`, '#3A3028'), { x, y, s });
}
function cow(x, y, s = 1, t = 0, ph = 0) {
  const b = Math.sin(t * 2.4 + ph) * 1.5;
  return g(rect(-50, -22, 12, 24, '#3A2A1E', 4) + rect(30, -22, 12, 24, '#3A2A1E', 4) +
    rect(-60, -80 + b, 120, 62, '#8A5A3A', 26) + circ(-20, -60 + b, 14, '#EADCC4', 'opacity=".8"') +
    path(`M56 ${-80 + b} Q90 ${-84 + b} 92 ${-56 + b} Q86 ${-40 + b} 60 ${-48 + b}Z`, '#7A4E32') +
    path(`M66 ${-84 + b} L60 ${-100 + b} L72 ${-88 + b}Z`, '#EADCC4'), { x, y, s });
}
function camel(x, y, s = 1, t = 0, ph = 0) {
  const b = Math.sin(t * 2 + ph) * 1.5;
  return g(rect(-54, -60, 11, 62, '#7A5A36', 4) + rect(-30, -60, 11, 62, '#7A5A36', 4) + rect(20, -60, 11, 62, '#7A5A36', 4) + rect(42, -60, 11, 62, '#7A5A36', 4) +
    path(`M-64 ${-60 + b} Q-60 ${-110 + b} -30 ${-116 + b} Q-10 ${-150 + b} 10 ${-116 + b} Q40 ${-112 + b} 60 ${-80 + b} L62 ${-60 + b} Z`, '#B98A52') +
    path(`M54 ${-74 + b} Q84 ${-120 + b} 92 ${-150 + b} L110 ${-146 + b} Q116 ${-136 + b} 100 ${-132 + b} Q88 ${-104 + b} 66 ${-62 + b}Z`, '#B98A52'), { x, y, s });
}
function coins(x, y, n = 5, t = 0, o = 1) {
  let s = '';
  for (let i = 0; i < n; i++) s += g(`<ellipse cx="0" cy="0" rx="20" ry="7" fill="${P.gold}"/><ellipse cx="0" cy="-3" rx="20" ry="7" fill="${P.gold2}"/>`, { x: (i % 3) * 16 - 16, y: -i * 7 });
  const tw = .5 + .5 * Math.sin(t * 4);
  s += g(path('M0 -16 L4 -4 L16 0 L4 4 L0 16 L-4 4 L-16 0 L-4 -4Z', '#FFF6DA', `opacity="${f(tw * 100) / 100}"`), { x: 18, y: -40 });
  return g(s, { x, y, o });
}
function door(x, y, { w = 150, h = 260, open = 0, col = '#5A3A22' } = {}) {
  return g(path(archPath(0, 0, w + 24, h + 24), P.warm1) + path(archPath(0, 0, w, h), '#1A120A') +
    g(path(archPath(0, 0, w, h), col) + line(-w / 2 + 30, -h * .45, -w / 2 + 30, -h * .45 + 4, P.gold, 8), { sx: 1 - open * .85, sy: 1, x: -w / 2 * open * .85 }), { x, y });
}
function house(x, y, s = 1, lit = 1) {
  return g(rect(-120, -170, 240, 170, '#6E5034') + path('M-136 -170 L136 -170 L120 -190 L-120 -190Z', '#5A3E26') +
    path(archPath(0, 0, 60, 110), '#1A120A') + rect(-90, -130, 44, 44, `rgba(255,214,140,${lit})`, 6) + rect(46, -130, 44, 44, `rgba(255,214,140,${lit})`, 6), { x, y, s });
}
function well(x, y, s = 1) {
  return g(rect(-80, -70, 160, 70, '#7A6A55', 10) + rect(-90, -84, 180, 18, '#8C7B64', 8) + rect(-70, -190, 12, 110, '#5A4632') + rect(58, -190, 12, 110, '#5A4632') + rect(-78, -200, 156, 14, '#6A5340', 5), { x, y, s });
}
function tree(x, y, s = 1, col = P.bg4) {
  return g(rect(-12, -160, 24, 160, '#4A3424', 8) + circ(0, -200, 90, col) + circ(-60, -160, 60, col) + circ(60, -160, 60, col) + circ(0, -240, 60, shade(col, 12)), { x, y, s });
}
function dog(x, y, s = 1, t = 0, lying = 0) {
  const pant = Math.sin(t * 8) * 2;
  if (lying) return g(path('M-70 0 Q-60 -44 10 -40 Q60 -38 70 0Z', '#A88458') + circ(78, -24, 22, '#A88458') + path('M70 -40 L80 -62 L90 -40Z', '#8A6A44') + path(`M96 -16 Q110 ${-8 + pant} 100 0`, '#C0504A'), { x, y, s });
  return g(rect(-50, -40, 10, 40, '#8A6A44', 4) + rect(36, -40, 10, 40, '#8A6A44', 4) + path('M-60 -40 Q-60 -80 0 -78 Q56 -80 56 -40Z', '#A88458') + circ(66, -84, 22, '#A88458') + path('M58 -100 L66 -122 L76 -100Z', '#8A6A44') + path('M-60 -60 Q-84 -80 -78 -96', 'none', 'stroke="#A88458" stroke-width="8" stroke-linecap="round"'), { x, y, s });
}
// mihrab glow backdrop (our theme)
function mihrabGlow(t, cx = W / 2, by = 1200, w = 420, h = 620, o = 1) {
  const pulse = .85 + .15 * Math.sin(t * 1.8);
  return g(circ(cx, by - h * .38, w * .95, 'url(#glowGold)', `opacity="${f(pulse * .55 * 100) / 100}"`) +
    path(archPath(cx, by, w, h), '#0C2A20') +
    `<path d="${archPath(cx, by, w, h)}" fill="url(#glowWarm)" opacity="${f(pulse * .55 * 100) / 100}"/>` +
    archFrame(cx, by, w, h, { glow: .8 }), { o });
}
function rays(cx, cy, t, o = 1, n = 14, len = 900, col = P.gold2) {
  let s = '';
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + t * .05, w = .05;
    s += path(`M${cx} ${cy} L${f(cx + Math.cos(a - w) * len)} ${f(cy + Math.sin(a - w) * len)} L${f(cx + Math.cos(a + w) * len)} ${f(cy + Math.sin(a + w) * len)}Z`, col, `opacity="${f(.07 * o * 100) / 100}"`);
  }
  return s;
}
