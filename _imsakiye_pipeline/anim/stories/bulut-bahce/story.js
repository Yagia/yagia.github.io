// Buluttan "Falanın bahçesini sula!" sesi — bahçe sahibi hasadı üçe bölerdi (Ebû Hüreyre: Müslim, Zühd 45 / 2984).
// "Sadaka maldan bir şey eksiltmez": Müslim, Birr 69. No prophet is drawn.
const YOLCU = { robe: '#7A5A3A', wrap: '#E8DDC4', beardCol: '#3A2E22' };
const BAHCIVAN = { robe: '#5E7A4A', wrap: '#F0E8D6', beardCol: '#4A3A2A' };

function cloud(x, y, s = 1, t = 0, { col = '#DCE6E4', o = 1, dark = 0 } = {}) {
  const c = dark ? '#7E8C8A' : col;
  return g([[-120, 10, 70], [-50, -30, 90], [40, -20, 85], [120, 15, 65], [0, 30, 80]].map(([a, b, r]) => circ(a, b + Math.sin(t * .8 + a) * 3, r, c)).join('') +
    rect(-170, 20, 340, 60, c, 30) + path('M-150 60 Q0 90 150 60', 'none', `stroke="${shade(c, -30)}" stroke-width="6" opacity=".4"`), { x, y, s, o });
}
function rainUnder(x0, x1, y0, y1, t, o = 1) {
  if (o <= 0) return '';
  const R = rnd(13); let s = '';
  for (let i = 0; i < 40; i++) { const x = x0 + R() * (x1 - x0), sp = 700 + R() * 400, y = y0 + ((t * sp + R() * 900) % (y1 - y0)); s += line(x, y, x - 6, y + 34, '#BFE0EC', 3, `opacity="${f((.4 + R() * .4) * o * 100) / 100}"`); }
  return s;
}
function rocks(x, y, s = 1) {
  return g([[-160, 0, 70], [-60, -10, 90], [60, 0, 80], [160, 4, 60]].map(([a, b, r]) => path(`M${a - r} ${b} Q${a - r * .8} ${b - r * .9} ${a} ${b - r} Q${a + r * .9} ${b - r * .8} ${a + r} ${b}Z`, '#2E2A28')).join(''), { x, y, s });
}
function stream(x0, y0, x1, y1, t, k = 1) {
  if (k <= 0) return '';
  const xe = lerp(x0, x1, k), ye = lerp(y0, y1, k);
  return path(`M${x0} ${y0} Q${(x0 + xe) / 2} ${Math.max(y0, ye) + 30} ${f(xe)} ${f(ye)}`, 'none', `stroke="#5AA8C0" stroke-width="16" stroke-linecap="round"`) +
    path(`M${x0} ${y0} Q${(x0 + xe) / 2} ${Math.max(y0, ye) + 30} ${f(xe)} ${f(ye)}`, 'none', `stroke="#BFE8F0" stroke-width="4" stroke-dasharray="20 30" stroke-dashoffset="${f(-t * 60)}" stroke-linecap="round" opacity=".8"`);
}
function garden(t, { green = 1 } = {}) {
  let s = `<rect x="0" y="0" width="${W}" height="${GROUND_Y}" fill="url(#skyDawn)"/>` + sun(860, 560, 50);
  s += mountains(t, { y: 1060, seed: 31, color: '#8A6A44', amp: 180, rimO: .2 });
  s += rect(0, 1000, W, GROUND_Y - 1000, '#5E7A3E');
  for (let i = 0; i < 4; i++) s += tree(160 + i * 260, 1040, .7 + (i % 2) * .1, i % 2 ? '#3E6E4A' : '#4E7E4A');
  for (let r = 0; r < 3; r++) for (let i = 0; i < 9; i++) s += circ(80 + i * 115 + (r % 2) * 50, 1080 + r * 30, 16 - r * 2, '#6E9A4E');
  return s + rect(0, FLOOR - 6, W, GROUND_Y - FLOOR + 6, '#6A5236');
}
function spade(x, y, s = 1, r = 0) { return g(rect(-4, -150, 8, 150, '#6A4A2C', 3) + path('M-22 0 L22 0 L18 40 Q0 54 -18 40Z', '#8A8E90'), { x, y, s, r }); }
function wedge(cx, cy, r, a0, a1, fill, extra = '') {
  const p = a => [cx + Math.cos(a) * r, cy + Math.sin(a) * r];
  const [x0, y0] = p(a0), [x1, y1] = p(a1);
  return path(`M${cx} ${cy} L${f(x0)} ${f(y0)} A${r} ${r} 0 0 1 ${f(x1)} ${f(y1)} Z`, fill, extra);
}
function seedling(x, y, s = 1) { return g(path('M0 0 Q-4 -40 0 -70', 'none', 'stroke="#4E8A4A" stroke-width="6" stroke-linecap="round"') + path('M0 -50 q-30 -26 -50 -6 q26 12 50 6Z', '#6BAE5E') + path('M0 -64 q30 -26 50 -6 q-26 12 -50 6Z', '#6BAE5E'), { x, y, s }); }

const STORY = {
  id: 'bulut-bahce',
  label: 'HADİS-İ ŞERİF · KISSA',
  source: 'MÜSLİM, ZÜHD 45',
  caption: "Bir buluttan ses geldi: “Falanın bahçesini sula!” ☁️ Peygamberimizin (s.a.v.) anlattığı bu kıssanın sırrı, üçe bölünen bir hasatta.\n\nÇölde yürüyen bir adam bu sesi duydu. Bulut kara taşlık bir yere yağdı, suyun hepsi bir su yoluna toplandı. Adam suyu takip etti ve küreğiyle suyu bahçesine çeviren bir adam buldu. Adı, buluttan duyduğu isimdi.\n\n“Ne yapıyorsun da böyle oluyor?” diye sorunca bahçe sahibi dedi ki: “Bahçeden ne çıkarsa bakarım; üçte birini sadaka veririm, üçte birini ailemle yerim, üçte birini de bahçeye geri koyarım.”\n\n📖 Müslim, Zühd 45 (Ebû Hüreyre r.a.)\n“Sadaka maldan bir şey eksiltmez.” (Müslim, Birr 69)\n\n💚 Kaydet, sevdiklerine gönder.\n\n#sadaka #bereket #rızık #kıssa #hadis #infak #ibretlikhikayeler #islam #imsakiye",
  segments: [
    { title: ['BULUTTAN', 'BİR SES GELDİ'], scene: 'hook', zoom: .03,
      text: 'Çölde yürüyen bir adam, bir buluttan ses duydu: Falanın bahçesini sula! Peygamberimizin anlattığı bu kıssanın sırrı, üçe bölünen bir hasatta.' },
    { title: ['BULUTUN', 'PEŞİNDE'], scene: 'rain',
      text: 'Bulut yöneldi ve kara taşlık bir yere yağmurunu boşalttı. Suyun hepsi bir su yoluna toplandı. Adam suyun peşine düştü.' },
    { title: ['BAHÇEDEKİ', 'ADAM'], scene: 'garden',
      text: 'Su bir bahçeye akıyordu. Bahçenin sahibi, küreğiyle suyu bahçesine çeviriyordu. Adını sordu. Buluttan duyduğu isimdi!' },
    { title: ['NE YAPIYORSUN', 'DA BÖYLE OLUYOR?'], scene: 'talk',
      text: 'Bahçe sahibi, neden adımı soruyorsun, dedi. Adam anlattı: Bu suyu getiren buluttan, senin adınla bir ses duydum. Ne yapıyorsun da böyle oluyor?' },
    { title: ['ÜÇE', 'BÖLÜYORUM'], scene: 'thirds', frame: 'arch',
      text: 'Bahçe sahibi dedi ki: Bahçeden ne çıkarsa üçe bölerim. Üçte birini sadaka veririm. Üçte birini ailemle yerim. Üçte birini de bahçeye geri koyarım.' },
    { title: ['SADAKA MALI', 'EKSİLTMEZ'], scene: 'outro', zoom: .015,
      text: 'Peygamberimiz buyurdu: Sadaka maldan bir şey eksiltmez. Bu kıssayı sevdiklerine de gönder.' },
  ],
  scenes: {
    hook(lt, len, t) {
      let s = desertDay(t, { heat: 1 });
      const tS = len * .25;
      s += cloud(640, 560, 1, t) + soundWaves(640, 600, t, prog(lt, .6, 1.4) * (1 - prog(lt, len * .6, len * .7)), { dir: 0, n: 3, col: P.cream, maxR: 260 });
      s += figure({ x: lerp(220, 380, prog(lt, 0, tS, ease.lin)), y: FLOOR, s: 1.3, dir: 1, t, walk: lt < tS ? 1 : 0, pose: 'stand', ...YOLCU });
      s += g(rect(-300, -50, 600, 76, '#0F3328', 38, `stroke="${P.gold}" stroke-width="3" opacity=".9"`) + svgText(loc('“FALANIN BAHÇESİNİ SULA!”'), 0, 10, { size: 38, col: P.gold2, weight: 900 }), { x: 600, y: 760, o: vis(lt, .5, len * .65, .4), s: .9 + .1 * prog(lt, .5, 1) });
      const k = prog(lt, len * .6, len * .9);
      s += g(wedge(0, 0, 90, -Math.PI / 2, Math.PI / 6, P.gold2) + wedge(0, 0, 90, Math.PI / 6, Math.PI * 5 / 6, P.gold) + wedge(0, 0, 90, Math.PI * 5 / 6, Math.PI * 3 / 2, P.goldD) + circ(0, 0, 90, 'none', `stroke="${P.cream}" stroke-width="4"`), { x: 800, y: 900, o: k, s: .6 + .4 * k, r: t * 10 });
      return s;
    },
    rain(lt, len, t, seg) {
      const base = t - lt, tB = wt(seg.idx, 'boşalttı') - base, tH = wt(seg.idx, 'hepsi') - base, tP = wt(seg.idx, 'peşine') - base;
      let s = desertDay(t, { heat: 0 });
      s += `<rect x="0" y="0" width="${W}" height="${GROUND_Y}" fill="#0A2A22" opacity=".25"/>`;
      const cx = lerp(300, 620, prog(lt, 0, tB - .3));
      s += rocks(620, FLOOR - 20, 1.1);
      s += rainUnder(cx - 150, cx + 150, 660, FLOOR - 40, t, prog(lt, tB - .4, tB + .3));
      s += cloud(cx, 560, 1, t, { dark: 1 });
      s += stream(560, FLOOR - 10, 60, FLOOR + 10, t, prog(lt, tH - .2, tH + 1.4));
      s += figure({ x: lerp(880, 300, prog(lt, tP - .3, len + .5, ease.lin)), y: FLOOR, s: 1.2, dir: -1, t, walk: lt > tP - .3 ? 1 : 0, ...YOLCU });
      return s;
    },
    garden(lt, len, t, seg) {
      const base = t - lt, tA = wt(seg.idx, 'adını') - base, tI = wt(seg.idx, 'isimdi') - base;
      let s = garden(t);
      s += stream(1100, FLOOR + 4, 420, FLOOR + 4, t, 1);
      s += figure({ x: 420, y: FLOOR, s: 1.3, dir: 1, t, pose: 'hold', ...BAHCIVAN }) + spade(470, FLOOR + 10, 1.1, -18 + Math.sin(t * 2) * 6);
      s += figure({ x: lerp(1000, 760, prog(lt, .3, tA - .3, ease.out)), y: FLOOR, s: 1.25, dir: -1, t, walk: lt < tA - .3 ? 1 : 0, pose: lt > tA ? 'point' : 'stand', ...YOLCU });
      if (lt > tI - .2) s += svgText('!', 760, FLOOR - 330, { size: 100, col: P.gold2, weight: 900, o: prog(lt, tI - .2, tI + .2) }) + g(cloud(0, 0, .35, t), { x: 600, y: 600, o: prog(lt, tI - .2, tI + .4) });
      return s;
    },
    talk(lt, len, t, seg) {
      const base = t - lt, tA = wt(seg.idx, 'adam') - base, tN = wt(seg.idx, 'yapıyorsun') - base;
      let s = garden(t);
      s += figure({ x: 380, y: FLOOR, s: 1.3, dir: 1, t, pose: lt < tA ? 'offer' : 'stand', ...BAHCIVAN }) + spade(300, FLOOR + 10, 1.1, 8);
      s += figure({ x: 700, y: FLOOR, s: 1.25, dir: -1, t, pose: lt > tA ? 'point' : 'stand', ...YOLCU });
      const bub = prog(lt, tA + .4, tA + 1.2);
      if (bub > 0) s += g(circ(0, 0, 130, '#0F3328', `stroke="${P.cream2}" stroke-width="4"`) + circ(60, 120, 18, '#0F3328', `stroke="${P.cream2}" stroke-width="4"`) + cloud(0, -10, .45, t) + rainUnder(-50, 50, 30, 90, t), { x: 760, y: 700, o: bub });
      if (lt > tN - .2) s += svgText('?', 380, FLOOR - 330, { size: 100, col: P.gold2, weight: 900, o: prog(lt, tN - .2, tN + .3) });
      return s;
    },
    thirds(lt, len, t, seg) {
      const base = t - lt, t1 = wt(seg.idx, 'üçte') - base, t2 = wt(seg.idx, 'üçte', 1) - base, t3 = wt(seg.idx, 'üçte', 2) - base;
      let s = rect(0, 0, W, GROUND_Y, '#081F19') + stars(t, { n: 40, y0: 380, y1: 1100, seed: 91, o: .5 });
      const cx = 540, cy = 760, r = 230;
      s += circ(cx, cy, r + 14, 'none', `stroke="${P.goldD}" stroke-width="4" opacity="${f(prog(lt, 0, 1) * 100) / 100}"`);
      const parts = [[t1, -Math.PI / 2, Math.PI / 6, '#2E6A52', P.gold2], [t2, Math.PI / 6, Math.PI * 5 / 6, '#24584A', P.gold], [t3, Math.PI * 5 / 6, Math.PI * 3 / 2, '#1E4A3E', P.goldD]];
      parts.forEach(([tt, a0, a1, fill, col], i) => {
        const k = prog(lt, tt - .3, tt + .4);
        if (k <= 0) return;
        const am = (a0 + a1) / 2, off = 10;
        s += g(wedge(0, 0, r, a0, a1, fill, `stroke="${col}" stroke-width="5"`) +
          g(i === 0 ? coins(0, 10, 5, t) + svgText(loc('SADAKA'), 0, 70, { size: 34, col: P.gold2, weight: 900 }) :
            i === 1 ? figure({ x: -30, y: 30, s: .45, t, ...BAHCIVAN }) + figure({ x: 30, y: 30, s: .4, t, robe: '#6B4E7A', scarf: '#E2D3B0', beard: false, wrap: null }) + svgText(loc('AİLE'), 0, 74, { size: 34, col: P.gold2, weight: 900 }) :
              seedling(0, 30, 1.1) + svgText(loc('BAHÇE'), 0, 74, { size: 34, col: P.gold2, weight: 900 }), { x: Math.cos(am) * r * .55, y: Math.sin(am) * r * .55 - 20 }),
          { x: cx + Math.cos(am) * off, y: cy + Math.sin(am) * off, o: k, s: .7 + .3 * ease.back(k) });
      });
      return s;
    },
    outro(lt, len, t) {
      return outroNight(t, { seed: 92, prop: g(cloud(0, -150, .5, t) + rainUnder(-70, 70, -110, -10, t) + seedling(0, 30, 1.6), { x: 540, y: 960 }) });
    },
  },
};
STORY.segments.forEach((s, i) => s.idx = i);
window.STORY = STORY;
