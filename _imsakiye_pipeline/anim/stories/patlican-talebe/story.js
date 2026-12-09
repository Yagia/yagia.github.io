// Şam'daki fakir talebe ve patlıcan — Ali et-Tantâvî, Zikrayât (Tevbe Camii, Şeyh Selîm es-Suyûtî'nin dersi).
// "Allah için bir şeyi bırakana Allah daha hayırlısını verir": Ahmed b. Hanbel, Müsned V, 363.
const TALEBE = { robe: '#7A5A3E', wrap: '#E6D6B4', beardCol: '#3A2E22' };
const HOCA = { robe: '#CFC6B4', wrap: '#F4EEE2', beardCol: '#ECE6DA' };
const HANIM = { robe: '#3E3A4A', scarf: '#2E2A36', beard: false, wrap: null };

function eggplant(x, y, s = 1, { bite = 0, r = 0, glow = 0 } = {}) {
  let e = (glow ? circ(0, 0, 90, 'url(#glowGold)', `opacity="${f(glow * 100) / 100}"`) : '') +
    path('M-18 -40 Q-40 0 -26 40 Q-8 66 14 50 Q34 30 24 -10 Q16 -44 -4 -50Z', '#5B2E6E') + path('M-12 -30 Q-24 0 -16 28', 'none', 'stroke="#8A5AA0" stroke-width="6" stroke-linecap="round" opacity=".7"') +
    path('M-22 -44 Q-6 -60 10 -46 L4 -38 Q-6 -46 -16 -36Z', '#4E7A3A') + rect(-6, -66, 8, 18, '#4E7A3A', 3);
  if (bite) e += circ(20, 34, 15 * bite, '#2A1C10') + circ(6, 50, 12 * bite, '#2A1C10') + circ(14, 42, 9 * bite, '#C8A060');
  return g(e, { x, y, s, r });
}
function stuffedPot(x, y, t, { bitten = 0, glow = 0, s = 1 } = {}) {
  return g(pot(0, 0, 1, t, 1, 60) + eggplant(-30, -150, .55, { r: -70 }) + eggplant(30, -146, .55, { r: 70 }) + eggplant(0, -160, .6, { r: -90, bite: bitten, glow }), { x, y, s });
}

const STORY = {
  id: 'patlican-talebe',
  label: 'İBRETLİK HİKÂYE · HELAL',
  source: 'ALİ ET-TANTÂVÎ, ZİKRAYÂT',
  caption: "Haramdan kaçtı, helali kapısına geldi 🤍\n\nŞam'daki Tevbe Camii'nde kalan fakir bir talebe, iki gün aç kaldıktan sonra damdan bir eve indi ve tencerede bulduğu patlıcandan bir ısırık aldı. Sonra “Ben ilim talebesiyim, insanların evine girip çalıyor muyum?” diyerek lokmayı bıraktı.\n\nAynı gün hocası onu, kocası vefat etmiş bir hanımla evlendirdi. Gittiği ev o evdi; önüne gelen yemek de ucu ısırılmış o patlıcan.\n\n“Allah için bir şeyi bırakana, Allah ondan daha hayırlısını verir.” (Ahmed b. Hanbel, Müsned V, 363)\n\n📖 Ali et-Tantâvî, Zikrayât\n\n💚 Kaydet, sevdiklerine gönder.\n\n#helal #haram #ibretlikhikayeler #takva #rızık #şam #islam #imsakiye",
  segments: [
    { title: ['HARAMI BIRAKTI', 'HELALİ BULDU'], scene: 'hook', zoom: .03,
      text: 'Haram bir lokmayı ağzından çıkaran bir genç, birkaç saat sonra aynı lokmayı helal olarak yedi. Nasıl mı?' },
    { title: ['ŞAM', 'TEVBE CAMİİ'], scene: 'mosque',
      text: "Şam'daki Tevbe Camii'nde fakir bir talebe kalıyordu. İki gündür ağzına tek lokma girmemişti." },
    { title: ['DAMDAN', 'DAMA'], scene: 'roof',
      text: 'Açlığa dayanamadı. Caminin damından komşu evlerin damlarına geçti ve yemek kokusu gelen bir eve indi.' },
    { title: ['BİR', 'ISIRIK'], scene: 'kitchen', frame: 'arch',
      text: 'Mutfakta bir tencere patlıcan dolması vardı. Bir tanesini alıp ısırdı. Tam yutacakken durdu.' },
    { title: ['VİCDANI', 'KONUŞTU'], scene: 'conscience', frame: 'arch',
      text: 'Ben ilim talebesiyim, camide kalıyorum. Bir de insanların evine girip çalıyor muyum? Lokmayı bıraktı ve geri döndü.' },
    { title: ['DERSİN', 'SONUNDA'], scene: 'lesson',
      text: 'Dersin sonunda hocanın yanına örtülü bir hanım geldi. Kocası vefat etmişti, yalnızdı. Hoca talebeye döndü: Evlenmek ister misin?' },
    { title: ['O EV', 'O PATLICAN'], scene: 'house', frame: 'arch',
      text: 'Nikâh kıyıldı. Genç, hanımının evine girince donakaldı. Burası o evdi. Önüne gelen yemek de, ucu ısırılmış o patlıcandı.' },
    { title: ['ALLAH İÇİN BIRAKANA', 'DAHA HAYIRLISI'], scene: 'outro', zoom: .015,
      text: 'Hocası şöyle dedi: Haramı Allah için bıraktın, Allah onu sana helal olarak verdi. Allah için bir şeyi bırakana, Allah daha hayırlısını verir.' },
  ],
  scenes: {
    hook(lt, len, t) {
      let s = rect(0, 0, W, GROUND_Y, '#081F19') + stars(t, { n: 40, y0: 380, y1: 900, seed: 6, o: .6 }) + mihrabGlow(t, 540, FLOOR + 10, 520, 760, .9);
      const k = prog(lt, len * .45, len * .85);
      s += eggplant(540, 760, 2.6, { bite: 1, glow: .3 + .5 * k, r: -12 + Math.sin(t) * 3 });
      s += svgText(loc('HARAM'), 300, 520, { size: 46, col: '#E0624E', o: 1 - k, weight: 900 }) + crossOut(300, 505, prog(lt, 1, 1.8), 80);
      s += svgText(loc('HELAL'), 780, 520, { size: 46, col: P.gold2, o: k, weight: 900 });
      return s;
    },
    mosque(lt, len, t, seg) {
      const tA = wt(seg.idx, 'iki') - (t - lt);
      let s = mosqueHall(t);
      s += figure({ x: 540, y: FLOOR, s: 1.35, dir: 1, t, sit: true, pose: lt > tA ? 'hug' : 'hold', ...TALEBE });
      s += g(path('M-40 0 Q0 26 40 0Z', '#8A6A44') + rect(-42, -5, 84, 7, '#A07A4E', 3), { x: 700, y: FLOOR - 4 });
      if (lt > tA) s += svgText(loc('2 GÜN'), 540, 760, { size: 54, col: P.gold2, o: prog(lt, tA, tA + .6), weight: 900 }) + nightMarks(540, 820, 2, 2, t);
      return s;
    },
    roof(lt, len, t, seg) {
      const tI = wt(seg.idx, 'indi') - (t - lt);
      let s = roofTops(t, { y: 980 });
      const k = prog(lt, .3, tI - .2, ease.lin);
      const x = lerp(240, 820, k);
      const drop = prog(lt, tI - .2, tI + .6, ease.in);
      s += figure({ x, y: 980 - 110 + drop * 260, s: 1.1, dir: 1, t, walk: k > 0 && k < 1 ? 1 : 0, op: 1 - drop * .9, ...TALEBE });
      s += g(path('M0 0 q-20 -30 0 -60 q20 -30 0 -60', 'none', `stroke="${P.cream2}" stroke-width="6" stroke-linecap="round" opacity="${f((.4 + .3 * Math.sin(t * 4)) * 100) / 100}"`), { x: 900, y: 860 });
      return s;
    },
    kitchen(lt, len, t, seg) {
      const tB = wt(seg.idx, 'ısırdı') - (t - lt), tS = wt(seg.idx, 'durdu') - (t - lt);
      let s = warmRoom(t, 0, { window: false });
      s += stuffedPot(380, FLOOR, t, { bitten: 0 });
      const held = lt > tB - 1.2;
      s += figure({ x: 640, y: FLOOR, s: 1.3, dir: -1, t, pose: held ? 'hold' : 'stand', ...TALEBE });
      if (held) s += eggplant(610, FLOOR - 196, .55, { bite: prog(lt, tB, tB + .3), r: -90 });
      if (lt > tS) s += svgText('!', 690, FLOOR - 330, { size: 90, col: P.gold2, o: prog(lt, tS, tS + .3), weight: 900 });
      return s;
    },
    conscience(lt, len, t, seg) {
      const tL = wt(seg.idx, 'bıraktı') - (t - lt);
      let s = rect(0, 0, W, GROUND_Y, '#0E1E18') + circ(540, 700, 420, 'url(#glowSoft)');
      s += g(mosqueHall(t, { lamp: 0, warm: 0 }), { o: .35 });
      const put = prog(lt, tL - .3, tL + .7);
      s += stuffedPot(330, FLOOR, t, { bitten: put > .9 ? 1 : 0 });
      s += figure({ x: 640, y: FLOOR, s: 1.3, dir: -1, t, pose: put < .5 ? 'hold' : 'stand', ...TALEBE, op: 1 - prog(lt, len - 1, len) * .6 });
      if (put < .9) s += eggplant(lerp(610, 330, put), lerp(FLOOR - 196, FLOOR - 160, put), .55, { bite: 1, r: -90 });
      return s;
    },
    lesson(lt, len, t, seg) {
      const tH = wt(seg.idx, 'hoca', 1) - (t - lt);
      let s = mosqueHall(t);
      s += figure({ x: 300, y: FLOOR, s: 1.3, dir: 1, t, sit: true, pose: lt > tH ? 'point' : 'offer', ...HOCA });
      s += figure({ x: 640, y: FLOOR, s: 1.2, dir: -1, t, sit: true, pose: 'hold', ...TALEBE });
      s += figure({ x: 840, y: FLOOR, s: 1.15, dir: -1, t: t + 1, sit: true, pose: 'hold', ...MEN[1] });
      s += figure({ x: 140, y: FLOOR, s: 1.2, dir: 1, t, pose: 'stand', ...HANIM, op: prog(lt, .4, 1.4) });
      return s;
    },
    house(lt, len, t, seg) {
      const tP = wt(seg.idx, 'patlıcandı') - (t - lt), tO = wt(seg.idx, 'burası') - (t - lt);
      let s = warmRoom(t, 0, { window: false });
      s += stuffedPot(420, FLOOR, t, { bitten: 1, glow: prog(lt, tP - 1.5, tP) * .8 });
      s += figure({ x: 700, y: FLOOR, s: 1.3, dir: -1, t, pose: lt > tP ? 'dua' : lt > tO ? 'stop' : 'stand', ...TALEBE });
      s += figure({ x: 900, y: FLOOR, s: 1.15, dir: -1, t: t + .7, pose: 'stand', ...HANIM });
      if (lt > tO) s += svgText(loc('O EV!'), 420, 640, { size: 58, col: P.gold2, o: vis(lt, tO, tP - .4, .3), weight: 900 });
      return s;
    },
    outro(lt, len, t) {
      return outroNight(t, { seed: 47, prop: eggplant(540, 900, 1.7, { bite: 1, glow: .6 }) });
    },
  },
};
STORY.segments.forEach((s, i) => s.idx = i);
window.STORY = STORY;
