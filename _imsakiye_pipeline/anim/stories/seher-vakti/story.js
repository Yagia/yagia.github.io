// Seher vakti: "Rabbimiz her gece, gecenin son üçte biri kalınca dünya semâsına iner ve 'Bana kim dua eder, icabet edeyim;
// benden kim ister, vereyim; benden kim mağfiret diler, bağışlayayım' buyurur" (Ebû Hüreyre: Buhârî, Teheccüd 14 / 1145;
// Müslim, Müsâfirîn 168 / 758). Nothing is drawn for this: only light and the quiet night. No prophet is drawn.
const UYANAN = { robe: '#4E6878', wrap: P.cream, beardCol: '#2A211A' };

function envelope(x, y, s = 1, t = 0, o = 1) {
  return g(circ(0, 0, 150, 'url(#glowGold)', `opacity="${f((.5 + .15 * Math.sin(t * 3)) * 100) / 100}"`) +
    rect(-110, -70, 220, 140, '#F1E6CC', 10, `stroke="${P.gold}" stroke-width="4"`) + path('M-110 -70 L0 10 L110 -70', 'none', `stroke="${P.goldD}" stroke-width="4"`) +
    circ(0, 10, 24, '#B0463A') + svgText('☾', 0, 20, { size: 28, col: P.gold2, weight: 900 }), { x, y, s, o, r: Math.sin(t * 1.3) * 4 });
}
function nightBar(k, y, t) {
  const x0 = 120, x1 = 960, third = (x1 - x0) / 3;
  let s = rect(x0, y - 16, x1 - x0, 32, '#123226', 16, `stroke="${P.goldD}" stroke-width="3"`);
  s += rect(x0 + third * 2, y - 16, third * k, 32, P.gold2, 16) + rect(x0 + third * 2, y - 40, third * k, 80, 'url(#glowSoft)');
  s += line(x0 + third, y - 26, x0 + third, y + 26, P.goldD, 3) + line(x0 + third * 2, y - 26, x0 + third * 2, y + 26, P.goldD, 3);
  s += svgText(loc('AKŞAM'), x0, y + 70, { size: 28, col: '#8AA89A', weight: 900 }) + svgText(loc('İMSAK'), x1, y + 70, { size: 30, col: P.gold2, weight: 900 });
  s += moon(lerp(x0, x1 - 40, clamp(.15 + k * .8)), y - 150, 26);
  return s;
}
function card(x, y, a, b, k) {
  if (k <= 0) return '';
  return g(rect(-380, -56, 760, 112, '#0F3328', 24, `stroke="${P.gold}" stroke-width="3"`) + svgText(loc(a), -170, 14, { size: 38, col: P.cream, weight: 900 }) +
    path('M-10 0 L50 0 M30 -16 L50 0 L30 16', 'none', `stroke="${P.gold2}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"`) +
    svgText(loc(b), 210, 14, { size: 38, col: P.gold2, weight: 900 }), { x, y, o: clamp(k * 2), s: .85 + .15 * ease.back(clamp(k)) });
}
function alarmClock(x, y, s = 1, t = 0, ring = 0) {
  const sh = ring ? Math.sin(t * 40) * 4 : 0;
  return g(circ(-44, -64, 16, P.gold) + circ(44, -64, 16, P.gold) + circ(0, 0, 66, '#F1E6CC', `stroke="${P.gold}" stroke-width="8"`) +
    line(0, 0, 0, -40, '#2A1C10', 6) + line(0, 0, 28, 10, '#2A1C10', 6) + circ(0, 0, 6, '#2A1C10') + rect(-50, 58, 16, 20, P.goldD, 4) + rect(34, 58, 16, 20, P.goldD, 4), { x, y, s, r: sh });
}

function lowTown(t, { y = FLOOR, lit = .1, seed = 7 } = {}) {
  const R = rnd(seed); let s = '';
  for (let x = -40; x < W + 40;) {
    const w = 120 + R() * 90, h = 90 + R() * 110, c = ['#1E3A30', '#23413A', '#1A332A'][Math.floor(R() * 3)];
    s += rect(x, y - h, w, h, c) + rect(x - 5, y - h - 10, w + 10, 12, shade(c, 10));
    if (R() > .4) s += path(archPath(x + w / 2, y - h * .35, 28, 44), `rgba(255,214,140,${lit})`);
    x += w + 6;
  }
  return s + g(path('M0 0 L0 -230 Q30 -270 60 -230 L60 0Z', '#18302A') + rect(22, -300, 16, 70, '#18302A') + circ(30, -306, 8, P.gold), { x: 860, y }) + rect(0, y - 4, W, GROUND_Y - y + 4, '#10241D');
}

const STORY = {
  id: 'seher-vakti',
  label: 'HADİS-İ ŞERİF · SEHER',
  source: 'BUHÂRÎ, TEHECCÜD 14 · MÜSLİM, MÜSÂFİRÎN 168',
  caption: "Her gece, sen uyurken bir davet yapılıyor 🌙 Bu saati biliyor musun?\n\nPeygamberimiz (s.a.v.) buyurdu: “Rabbimiz her gece, gecenin son üçte biri kaldığında dünya semâsına iner ve şöyle buyurur: Bana kim dua eder, duasına icabet edeyim. Benden kim ister, ona vereyim. Benden kim bağışlanma diler, onu bağışlayayım.”\n\n📖 Buhârî, Teheccüd 14 · Müslim, Müsâfirîn 168 (Ebû Hüreyre r.a.)\n\nGecenin son üçte biri, imsak vaktinden önceki seher saatleridir. İmsak saatini kontrol et, ondan biraz önce kalk; iki rekât kıl ya da sadece ellerini aç.\n\n💬 Yorumlara “Âmin” yaz. 💚 Kaydet, sevdiklerine gönder.\n\n#seher #teheccüd #dua #istiğfar #imsak #hadis #gecenamazı #islam #imsakiye",
  segments: [
    { title: ['HER GECE', 'BİR DAVET VAR'], scene: 'hook', zoom: .03,
      text: 'Her gece, sen uyurken bir davet yapılıyor. Peygamberimiz bunu haber verdi. Bu saati biliyor musun?' },
    { title: ['GECENİN', 'SON ÜÇTE BİRİ'], scene: 'third',
      text: 'Gecenin son üçte biri. Yani imsak vaktinden önceki, herkesin uyuduğu o sessiz saatler.' },
    { title: ['RABBİMİZ', 'BUYURUR Kİ'], scene: 'hadith', frame: 'arch',
      text: 'Peygamberimiz buyurdu: Rabbimiz her gece, gecenin son üçte biri kalınca dünya semâsına iner ve şöyle buyurur:' },
    { title: ['BANA KİM', 'DUA EDER?'], scene: 'calls',
      text: 'Bana kim dua eder, duasına icabet edeyim. Benden kim ister, ona vereyim. Benden kim bağışlanma diler, onu bağışlayayım.' },
    { title: ['O SAATİ', 'NASIL YAKALARSIN?'], scene: 'wake', frame: 'arch',
      text: 'İmsak saatini kontrol et ve ondan biraz önce kalk. İki rekât namaz kıl, ya da sadece ellerini aç ve iste.' },
    { title: ['BU GECE', 'DENE'], scene: 'outro', zoom: .015,
      text: 'Bu gece alarmını imsaktan biraz önceye kur. Bizi de dualarına ekle, sevdiklerine gönder.' },
  ],
  scenes: {
    hook(lt, len, t) {
      let s = roofTops(t, { y: 980 }) + rays(540, 300, t, .6 + .4 * prog(lt, .5, 2), 14, 1100);
      s += envelope(540, lerp(420, 700, prog(lt, .2, len * .7, ease.out)), 1.15, t, prog(lt, .2, 1));
      return s;
    },
    third(lt, len, t, seg) {
      const base = t - lt, tI = wt(seg.idx, 'imsak') - base;
      let s = rect(0, 0, W, GROUND_Y, 'url(#skyNight)') + stars(t, { n: 80, y0: 380, y1: 1000, seed: 111 });
      s += nightBar(prog(lt, .4, 2.2), 760, t);
      s += g(svgText(loc('SON 1/3'), 0, 0, { size: 46, col: P.gold2, weight: 900 }), { x: 820, y: 710, o: prog(lt, 1.2, 1.8) });
      s += lowTown(t, { lit: .08 });
      if (lt > tI - .3) s += g(svgText('↓', 0, 0, { size: 60, col: P.gold2, weight: 900 }), { x: 960, y: 900, o: prog(lt, tI - .3, tI + .3) });
      return s;
    },
    hadith(lt, len, t, seg) {
      const base = t - lt, tD = wt(seg.idx, 'dünya') - base;
      let s = rect(0, 0, W, GROUND_Y, '#04110D') + stars(t, { n: 90, y0: 360, y1: 1000, seed: 112 });
      const k = prog(lt, tD - .5, tD + 1.5);
      s += rays(540, 340, t, .5 + k, 18, 1200) + circ(540, 340, 380, 'url(#glowSoft)', `opacity="${f((.4 + .6 * k) * 100) / 100}"`);
      s += lowTown(t, { lit: .1 });
      return s;
    },
    calls(lt, len, t, seg) {
      const base = t - lt, t1 = wt(seg.idx, 'bana') - base, t2 = wt(seg.idx, 'benden') - base, t3 = wt(seg.idx, 'benden', 1) - base;
      let s = rect(0, 0, W, GROUND_Y, '#061A15') + stars(t, { n: 70, y0: 360, y1: 1100, seed: 113, o: .8 }) + rays(540, 360, t, .8, 16, 1100);
      s += card(540, 560, 'DUA', 'İCABET', prog(lt, t1 - .2, t1 + .5));
      s += card(540, 720, 'İSTEK', 'VERİLİR', prog(lt, t2 - .2, t2 + .5));
      s += card(540, 880, 'İSTİĞFAR', 'MAĞFİRET', prog(lt, t3 - .2, t3 + .5));
      s += lowTown(t, { y: FLOOR + 30, lit: .15 });
      return s;
    },
    wake(lt, len, t, seg) {
      const base = t - lt, tK = wt(seg.idx, 'kalk') - base, tN = wt(seg.idx, 'namaz') - base, tE = wt(seg.idx, 'ellerini') - base;
      let s = warmRoom(t, 0, { window: true, dawnAt: 2 }) + `<rect x="0" y="0" width="${W}" height="${GROUND_Y}" fill="#06140F" opacity="${f((.55 - .35 * prog(lt, tK, tK + 1)) * 100) / 100}"/>`;
      s += alarmClock(250, FLOOR - 60, .9, t, lt < tK + .5 ? 1 : 0) + svgText(loc('İMSAK'), 250, FLOOR - 190, { size: 34, col: P.gold2, weight: 900 });
      if (lt < tK) s += bedSide(620, FLOOR, t, { s: 1.15 });
      else {
        s += path(`M430 ${FLOOR + 2} L810 ${FLOOR + 2} L780 ${FLOOR - 24} L460 ${FLOOR - 24}Z`, '#7A3E2E');
        s += figure({ x: 620, y: FLOOR - 10, s: 1.3, dir: 1, t, sit: lt > tN + 1.2, pose: lt > tE - .2 ? 'dua' : 'hold', ...UYANAN, op: prog(lt, tK, tK + .4) });
      }
      if (lt > tE - .2) s += circ(620, FLOOR - 180, 200, 'url(#glowGold)', `opacity="${f(prog(lt, tE - .2, tE + .6) * .55 * 100) / 100}"`);
      return s;
    },
    outro(lt, len, t) {
      return outroNight(t, { seed: 114, prop: g(moon(0, -170, 44) + alarmClock(0, 40, .9, t, 0), { x: 540, y: 900 }) });
    },
  },
};
STORY.segments.forEach((s, i) => s.idx = i);
window.STORY = STORY;
