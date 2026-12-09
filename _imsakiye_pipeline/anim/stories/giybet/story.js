// Gıybet — Hucurât 12; "Gıybet nedir?" Müslim, Birr 70; Miraç'ta bakır tırnaklılar: Ebû Dâvûd, Edeb 35;
// kardeşinin namusunu savunan: Tirmizî, Birr 20. The Prophet is never drawn (orb); Cebrail is not drawn.
const HUC = ['أَيُحِبُّ أَحَدُكُمْ أَنْ يَأْكُلَ', 'لَحْمَ أَخِيهِ مَيْتًا فَكَرِهْتُمُوهُ'];
const GUESTS = [MEN[0], MEN[1], MEN[2], { robe: P.robes[6], wrap: P.cream2, beardCol: '#2A211A' }];

function gossipRing(t, { absentO = 1, dark = 0 } = {}) {
  let s = warmRoom(t, 0, { window: true, dawnAt: 2 });
  s += `<ellipse cx="540" cy="${FLOOR - 10}" rx="260" ry="34" fill="#6E4A2E"/>`;
  [[300, 1], [440, 1], [640, -1], [780, -1]].forEach(([x, d], i) => s += figure({ x, y: FLOOR, s: 1.15, dir: d, t: t + i, sit: true, pose: i % 2 ? 'offer' : 'point', ...GUESTS[i] }));
  // the absent brother: an empty cushion with a faint outline
  s += g(rect(-60, -24, 120, 26, '#8A3A2E', 10) + `<path d="M-30 -24 Q-30 -120 0 -130 Q30 -120 30 -24" fill="none" stroke="${P.cream2}" stroke-width="3" stroke-dasharray="8 8" opacity="${f(.5 * absentO * 100) / 100}"/>`, { x: 960, y: FLOOR });
  if (dark) s += rect(0, 0, W, GROUND_Y, '#000', 0, `opacity="${f(dark * .45 * 100) / 100}"`);
  return s;
}
function whisper(x, y, t, o = 1) {
  let s = '';
  for (let i = 0; i < 3; i++) { const ph = (t * .8 + i / 3) % 1; s += svgText('…', x + ph * 120, y - ph * 60, { size: 60, col: '#E0624E', o: (1 - ph) * o, weight: 900 }); }
  return s;
}

const STORY = {
  id: 'giybet',
  label: "KUR'AN · AHLAK",
  source: 'HUCURÂT 12 · MÜSLİM, BİRR 70 · EBÛ DÂVÛD, EDEB 35',
  caption: "Kur'an, çoğumuzun farkında olmadan yediği bir etten bahseder…\n\n“Biriniz ölü kardeşinin etini yemekten hoşlanır mı? İşte bundan tiksindiniz.” (Hucurât 12)\n\nPeygamberimiz (s.a.v.) sordu: “Gıybet nedir bilir misiniz?” “Kardeşini hoşlanmayacağı bir şeyle anmandır.” “Ya söylediğim onda varsa?” “Varsa gıybet ettin, yoksa iftira ettin.” (Müslim, Birr 70)\n\nMiraç gecesi bakır tırnaklarıyla yüzlerini tırmalayanları gördü: “Bunlar insanların etini yiyen, şereflerine dil uzatanlardır.” (Ebû Dâvûd, Edeb 35)\n\n“Kim kardeşinin şerefini savunursa, Allah kıyamet günü onun yüzünden ateşi uzaklaştırır.” (Tirmizî, Birr 20)\n\n💚 Kaydet, sevdiklerine gönder.\n\n#gıybet #hucurat #ahlak #dil #kulhakkı #hadis #kuran #imsakiye",
  segments: [
    { title: ['FARKINDA OLMADAN', 'YEDİĞİMİZ ET'], scene: 'hook', zoom: .03,
      text: "Kur'an, çoğumuzun farkında olmadan yediği bir etten bahseder." },
    { title: ['HUCURÂT', '12. AYET'], scene: 'ayet', frame: 'arch',
      text: 'Allah buyurur: Biriniz ölü kardeşinin etini yemekten hoşlanır mı? İşte bundan tiksindiniz. Bu ayet gıybet hakkındadır.' },
    { title: ['GIYBET', 'NEDİR?'], scene: 'what',
      text: 'Peygamberimiz sordu: Gıybet nedir bilir misiniz? Kardeşini, hoşlanmayacağı bir şeyle anmandır.' },
    { title: ['YA ONDA', 'VARSA?'], scene: 'ifvar',
      text: 'Peki ya söylediğim onda varsa? Varsa gıybet ettin. Yoksa ona iftira ettin.' },
    { title: ['MİRAÇ', 'GECESİ'], scene: 'mirac',
      text: 'Miraç gecesi Peygamberimiz, bakır tırnaklarıyla yüzlerini tırmalayan insanlar gördü. Bunlar, insanların etini yiyen, şereflerine dil uzatanlardı.' },
    { title: ['KARDEŞİNİ', 'SAVUN'], scene: 'defend',
      text: 'Ve müjde verdi: Kim kardeşinin şerefini savunursa, Allah kıyamet günü onun yüzünden ateşi uzaklaştırır.' },
    { title: ['DİLİNİ', 'KORU'], scene: 'outro', zoom: .015,
      text: 'Bir sohbette gıybet başlarsa, konuyu değiştir. Bu hatırlatmayı sevdiklerine gönder.' },
  ],
  scenes: {
    hook(lt, len, t) { return gossipRing(t, { dark: .3 }) + whisper(470, 860, t, prog(lt, .5, 1.5)); },
    ayet(lt, len, t) {
      let s = rect(0, 0, W, GROUND_Y, '#0A231C') + stars(t, { n: 40, y0: 380, y1: 900, seed: 27, o: .7 }) + mihrabGlow(t, 540, FLOOR + 10, 560, 780);
      return s + arabicLines(HUC, 540, 640, { size: 50, gap: 84, o: prog(lt, .3, 1.5) });
    },
    what(lt, len, t, seg) {
      const tK = wt(seg.idx, 'kardeşini') - (t - lt);
      let s = gossipRing(t, { absentO: prog(lt, tK, tK + .8) });
      s += whisper(470, 860, t, 1 - prog(lt, tK, tK + .8) * .5);
      if (lt > tK) s += circ(960, FLOOR - 80, 120, 'url(#glowSoft)', `opacity="${f(prog(lt, tK, tK + .8) * 100) / 100}"`);
      return s;
    },
    ifvar(lt, len, t, seg) {
      const tG = wt(seg.idx, 'gıybet') - (t - lt), tI = wt(seg.idx, 'iftira') - (t - lt);
      let s = rect(0, 0, W, GROUND_Y, '#081F19') + stars(t, { n: 40, y0: 380, y1: 900, seed: 29, o: .5 });
      const card = (x, label, sub, col, a) => a > 0 ? g(rect(-200, -120, 400, 240, '#0F3328', 24, `stroke="${col}" stroke-width="4"`) + svgText(loc(sub), 0, -40, { size: 34, col: P.cream2, weight: 700 }) + svgText(loc(label), 0, 40, { size: 60, col, weight: 900 }), { x, y: 820, s: a }) : '';
      s += card(290, 'GIYBET', 'Onda varsa', P.gold2, prog(lt, tG - .3, tG + .3, ease.back));
      s += card(790, 'İFTİRA', 'Onda yoksa', '#E0624E', prog(lt, tI - .3, tI + .3, ease.back));
      return s;
    },
    mirac(lt, len, t) {
      let s = rect(0, 0, W, GROUND_Y, '#050F0C') + stars(t, { n: 90, y0: 300, y1: 1150, seed: 31, o: .9 });
      s += g(circ(0, 0, 200, 'url(#glowGold)', 'opacity=".5"') + orb(0, 0, t, { r: 22 }), { x: 540, y: 560 });
      for (let i = 0; i < 4; i++) { const x = 220 + i * 210; s += shadowFigure({ x, y: FLOOR, s: 1.05, dir: i < 2 ? 1 : -1, t: t + i, pose: 'hug', op: prog(lt, 1 + i * .3, 2 + i * .3) * .9 }); s += g(line(-16, 0, 16, 0, '#B87333', 5) + line(-12, 10, 12, 10, '#B87333', 5), { x, y: FLOOR - 196, o: prog(lt, 2, 3) * (.6 + .4 * Math.sin(t * 6 + i)) }); }
      return s;
    },
    defend(lt, len, t, seg) {
      const tA = wt(seg.idx, 'ateşi') - (t - lt);
      let s = gossipRing(t, { absentO: .4 });
      s += figure({ x: 540, y: FLOOR, s: 1.3, dir: 1, t, pose: 'stop', robe: '#3F6E5C', wrap: P.cream, beardCol: '#2A211A' });
      s += shieldDome(960, FLOOR, 160, 220, t, prog(lt, 1, 2));
      s += rays(540, 700, t, prog(lt, tA - .5, tA + 1), 14, 800, '#FFE6AE');
      return s;
    },
    outro(lt, len, t) {
      return outroNight(t, { seed: 63, prop: g(path('M-60 0 Q0 -40 60 0 Q0 40 -60 0Z', 'none', `stroke="${P.gold2}" stroke-width="6"`) + line(-50, 0, 50, 0, P.gold2, 6), { x: 540, y: 880, s: 1.4 }) });
    },
  },
};
STORY.segments.forEach((s, i) => s.idx = i);
window.STORY = STORY;
