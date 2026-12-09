// Peygamberimizin en çok yaptığı dualar (list format) — Rabbenâ âtinâ: Buhârî, Deavât 55 (Enes); Yâ mukallibe'l-kulûb:
// Tirmizî, Deavât 89 (Ümmü Seleme: en çok yaptığı dua); afv ve âfiyet: Ebû Dâvûd, Edeb 101 (sabah akşam bırakmazdı);
// hemm ve hazen: Buhârî, Deavât 36 (Enes: çokça). The Prophet is never drawn: orb of light.
const D1 = ['رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً', 'وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ'];
const D2 = ['يَا مُقَلِّبَ الْقُلُوبِ', 'ثَبِّتْ قَلْبِي عَلَى دِينِكَ'];
const D3 = ['اللّٰهُمَّ إِنِّي أَسْأَلُكَ', 'الْعَفْوَ وَالْعَافِيَةَ'];
const D4 = ['اللّٰهُمَّ إِنِّي أَعُوذُ بِكَ', 'مِنَ الْهَمِّ وَالْحَزَنِ'];
function duaScene(t, lt, n, lines, extra = '') {
  let s = rect(0, 0, W, GROUND_Y, '#081F19') + stars(t, { n: 50, y0: 380, y1: 1100, seed: 100 + n, o: .8 }) + mihrabGlow(t, 540, FLOOR + 10, 560, 780, .9);
  s += listBadge(n, 4, 540, 480, prog(lt, 0, .5), t);
  s += g(circ(0, 0, 160, 'url(#glowGold)', 'opacity=".45"') + orb(0, 0, t, { r: 20 }), { x: 540, y: 1000 });
  return s + arabicLines(lines, 540, 680, { size: 48, gap: 80, o: prog(lt, .4, 1.4) }) + extra;
}
function heart(x, y, s = 1, t = 0, o = 1) { return g(path('M0 30 C-60 -10 -40 -60 0 -30 C40 -60 60 -10 0 30Z', '#C8463A', `stroke="${P.gold2}" stroke-width="3"`), { x, y, s: s * (1 + .05 * Math.sin(t * 5)), o }); }

const STORY = {
  id: 'peygamber-dualari',
  label: 'PEYGAMBERİMİZİN DUALARI',
  source: 'BUHÂRÎ, DEAVÂT 55 · TİRMİZÎ, DEAVÂT 89 · EBÛ DÂVÛD, EDEB 101',
  caption: "Peygamberimizin (s.a.v.) en çok yaptığı 4 dua 🤲 Kaydet, her gün oku.\n\n1️⃣ Rabbenâ âtinâ fi'd-dünyâ haseneten ve fi'l-âhirati haseneten ve kınâ azâbe'n-nâr. Enes (r.a.): En çok yaptığı dua buydu. (Buhârî, Deavât 55)\n2️⃣ Yâ mukallibe'l-kulûb, sebbit kalbî alâ dînik: Ey kalpleri çeviren Allah'ım, kalbimi dinin üzere sabit kıl. Ümmü Seleme (r.anha): En çok yaptığı dua buydu. (Tirmizî, Deavât 89)\n3️⃣ Allâhümme innî es'elüke'l-afve ve'l-âfiye: Allah'ım, senden af ve âfiyet isterim. Sabah akşam bırakmazdı. (Ebû Dâvûd, Edeb 101)\n4️⃣ Allâhümme innî eûzü bike mine'l-hemmi ve'l-hazen: Allah'ım, kaygıdan ve hüzünden sana sığınırım. Enes (r.a.) bunu çokça okuduğunu söyler. (Buhârî, Deavât 36)\n\n💬 Yorumlara “Âmin” yaz. 💚 Sevdiklerine gönder.\n\n#dua #peygamberimizinduaları #sünnet #hadis #rabbena #islam #imsakiye",
  segments: [
    { title: ['PEYGAMBERİMİZİN', 'EN ÇOK YAPTIĞI 4 DUA'], scene: 'hook', zoom: .03,
      text: 'Peygamberimizin en çok yaptığı dört dua. Kaydet, her gün oku.' },
    { title: ['1 · RABBENÂ', 'ÂTİNÂ'], scene: 'd1', frame: 'arch',
      text: 'Bir: Rabbenâ âtinâ fi’d-dünyâ haseneten ve fi’l-âhirati haseneten ve kınâ azâbe’n-nâr. Dünyada da ahirette de bize iyilik ver, bizi ateşten koru. Enes der ki: En çok yaptığı dua buydu.' },
    { title: ['2 · KALBİMİ', 'SABİT KIL'], scene: 'd2', frame: 'arch',
      text: 'İki: Yâ mukallibe’l-kulûb, sebbit kalbî alâ dînik. Ey kalpleri çeviren Allah’ım, kalbimi dinin üzere sabit kıl.' },
    { title: ['3 · AF VE', 'ÂFİYET'], scene: 'd3', frame: 'arch',
      text: 'Üç: Allâhümme innî es’elüke’l-afve ve’l-âfiye. Allah’ım, senden af ve âfiyet isterim. Sabah akşam bunu bırakmazdı.' },
    { title: ['4 · KAYGIDAN', 'HÜZÜNDEN'], scene: 'd4', frame: 'arch',
      text: 'Dört: Allâhümme innî eûzü bike mine’l-hemmi ve’l-hazen. Allah’ım, kaygıdan ve hüzünden sana sığınırım.' },
    { title: ['YORUMLARA', 'ÂMİN YAZ'], scene: 'outro', zoom: .015,
      text: 'Bu duaları ezberle, yorumlara âmin yaz ve sevdiklerine gönder.' },
  ],
  scenes: {
    hook(lt, len, t) {
      let s = rect(0, 0, W, GROUND_Y, '#081F19') + stars(t, { n: 60, y0: 380, y1: 1100, seed: 99, o: .8 }) + mihrabGlow(t, 540, FLOOR + 10, 540, 780, .9);
      for (let i = 0; i < 4; i++) s += listBadge(i + 1, 4, 210 + i * 220, 700, prog(lt, .3 + i * .3, .8 + i * .3), t);
      s += figure({ x: 540, y: FLOOR, s: 1.3, dir: 1, t, pose: 'dua', robe: '#3F6E5C', wrap: P.cream, beardCol: '#2A211A' });
      return s;
    },
    d1(lt, len, t) { return duaScene(t, lt, 1, D1); },
    d2(lt, len, t) { return duaScene(t, lt, 2, D2, heart(540, 880, 1.2, t, prog(lt, 1.5, 2.2))); },
    d3(lt, len, t) { return duaScene(t, lt, 3, D3, shieldDome(540, FLOOR, 300, 300, t, prog(lt, 1.5, 2.5))); },
    d4(lt, len, t) { return duaScene(t, lt, 4, D4, smoke(540, 980, t, prog(lt, 1, len), { col: '#1A2A24', n: 10, spread: 200 })); },
    outro(lt, len, t) { return outroNight(t, { seed: 104, prop: svgText(loc('ÂMİN'), 540, 900, { size: 80, col: P.gold2, weight: 900, font: 'Playfair Display' }) }); },
  },
};
STORY.segments.forEach((s, i) => s.idx = i);
window.STORY = STORY;
