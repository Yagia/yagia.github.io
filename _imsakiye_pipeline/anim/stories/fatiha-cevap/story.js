// Fâtiha: "Namazı kulumla aramda ikiye böldüm" — kudsî hadis (Müslim, Salât 38 / 395).
const V = {
  hamd: 'الْحَمْدُ لِلّٰهِ رَبِّ الْعَالَمِينَ',
  rahman: 'الرَّحْمٰنِ الرَّحِيمِ',
  malik: 'مَالِكِ يَوْمِ الدِّينِ',
  iyyake: 'إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ',
  ihdina: 'اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ',
};
const KUL = { robe: '#3F6E5C', wrap: '#EFE6D2', beardCol: '#3A2E22' };

function prayerHall(t, glow = .5) {
  let s = rect(0, 0, W, GROUND_Y, '#061A15') + stars(t, { n: 40, y0: 380, y1: 1000, seed: 33, o: .55 });
  s += lantern(130, 500, .9, t, 0) + lantern(950, 520, .9, t, 1.4);
  s += mihrabGlow(t, 540, FLOOR + 10, 520, 760, .55 + .45 * glow);
  s += rect(0, FLOOR, W, GROUND_Y - FLOOR, '#0E2A20') + path(`M300 ${FLOOR + 2} L780 ${FLOOR + 2} L760 ${FLOOR - 16} L320 ${FLOOR - 16}Z`, '#7A3E2E', 'opacity=".6"');
  return s;
}
function worshipper(t, x = 540, s = 1.1) { return figure({ x, y: FLOOR - 8, s, dir: 1, t, pose: 'hold', ...KUL }); }
// a light beam from above onto the worshipper + the reply line
function reply(lt, tR, t, txt, y = 760, size = 50) {
  const k = prog(lt, tR - .15, tR + .7);
  if (k <= 0) return '';
  return path(`M480 380 L600 380 L680 ${FLOOR} L400 ${FLOOR}Z`, P.gold2, `opacity="${f(k * .12 * 100) / 100}"`) + rays(540, 380, t, k * .7, 10, 700) +
    g(svgText(loc(txt), 0, 0, { size, font: 'Playfair Display', weight: 700, col: P.gold2 }), { x: 540, y, o: k });
}
function verse(ar, lt, tV, y = 600, size = 60) { return arabicLines([ar], 540, y, { size, o: prog(lt, tV - .3, tV + .8) }); }

const STORY = {
  id: 'fatiha-cevap',
  label: 'KUDSÎ HADİS · FÂTİHA',
  source: 'MÜSLİM, SALÂT 38',
  caption: "Fâtiha okurken Allah her âyete cevap veriyor 🤍\n\nPeygamberimiz (s.a.v.), Allah Teâlâ'nın şöyle buyurduğunu haber verdi: “Namazı kulumla aramda ikiye böldüm. Kuluma istediği verilecektir.”\n\nKul “Elhamdülillâhi rabbil âlemîn” deyince: “Kulum bana hamdetti.”\n“Er-Rahmânir-Rahîm” deyince: “Kulum beni övdü.”\n“Mâliki yevmiddîn” deyince: “Kulum beni yüceltti.”\n“İyyâke na'büdü ve iyyâke neste'în” deyince: “Bu, kulumla benim aramdadır. Kuluma istediği verilecektir.”\n“İhdinas-sırâtal-müstakîm…” deyince: “Bu, kulumundur. Kuluma istediği verilecektir.”\n\n📖 Müslim, Salât 38\n\n💚 Kaydet, sevdiklerine gönder.\n\n#fatiha #namaz #kudsihadis #hadis #kuran #dua #huşu #islam #imsakiye",
  segments: [
    { title: ['FÂTİHA OKURKEN', 'ALLAH CEVAP VERİYOR'], scene: 'hook', zoom: .03,
      text: "Her namazda Fâtiha okuyoruz. Peki her âyette Allah'ın sana cevap verdiğini biliyor muydun?" },
    { title: ['NAMAZI', 'İKİYE BÖLDÜM'], scene: 'halves',
      text: "Peygamberimiz, Allah'ın şöyle buyurduğunu haber verdi: Namazı kulumla aramda ikiye böldüm. Kuluma istediği verilecektir." },
    { title: ['ELHAMDÜLİLLÂHİ', 'RABBİL ÂLEMÎN'], scene: 'v1',
      text: 'Kul, Elhamdülillâhi rabbil âlemîn dediğinde Allah buyurur: Kulum bana hamdetti.' },
    { title: ['RAHMÂN VE RAHÎM', 'DİN GÜNÜNÜN SAHİBİ'], scene: 'v2',
      text: 'Er-Rahmânir-Rahîm dediğinde: Kulum beni övdü. Mâliki yevmiddîn dediğinde: Kulum beni yüceltti.' },
    { title: ['YALNIZ SANA', 'KULLUK EDERİZ'], scene: 'v3',
      text: "İyyâke na'büdü ve iyyâke neste'în dediğinde: Bu, kulumla benim aramdadır. Kuluma istediği verilecektir." },
    { title: ['BİZİ DOĞRU', 'YOLA İLET'], scene: 'v4',
      text: 'İhdinas-sırâtal-müstakîm deyip sonuna kadar okuduğunda: Bu, kulumundur. Kuluma istediği verilecektir.' },
    { title: ['BİR DAHAKİ NAMAZDA', 'ACELE ETME'], scene: 'outro', zoom: .015,
      text: 'Bir dahaki namazında acele etme. Her âyetten sonra gelen cevabı düşün. Sevdiklerine de gönder.' },
  ],
  scenes: {
    hook(lt, len, t) {
      let s = prayerHall(t, .5 + .5 * prog(lt, 1, len));
      s += verse(V.hamd, lt, .4, 560, 58) + worshipper(t);
      const k = prog(lt, len * .55, len);
      if (k > 0) s += rays(540, 380, t, k * .8, 10, 700);
      return s;
    },
    halves(lt, len, t, seg) {
      const base = t - lt, tB = wt(seg.idx, 'ikiye') - base, tI = wt(seg.idx, 'istediği') - base;
      let s = prayerHall(t, .6);
      const sp = 90 * prog(lt, tB - .1, tB + 1.0, ease.out), cy = 640, r = 150;
      s += circ(540, cy, 320, 'url(#glowGold)', 'opacity=".45"');
      s += g(path(`M0 ${-r} A${r} ${r} 0 0 0 0 ${r} Z`, P.gold2, 'opacity=".9"'), { x: 540 - sp, y: cy }) + g(path(`M0 ${-r} A${r} ${r} 0 0 1 0 ${r} Z`, P.gold, 'opacity=".9"'), { x: 540 + sp, y: cy });
      const lk = prog(lt, tB + .6, tB + 1.4);
      s += svgText(loc('HAMD · ÖVGÜ'), 540 - sp - 70, cy + r + 70, { size: 34, col: P.cream, o: lk, ls: 2 }) + svgText(loc('DUA · İSTEK'), 540 + sp + 70, cy + r + 70, { size: 34, col: P.cream, o: lk, ls: 2 });
      return s + g(worshipper(t, 540, .8), { o: .9 }) + (lt > tI ? rays(540, cy, t, prog(lt, tI, tI + 1), 12, 600) : '');
    },
    v1(lt, len, t, seg) {
      const tR = wt(seg.idx, 'kulum') - (t - lt);
      return prayerHall(t, .6) + verse(V.hamd, lt, .2, 580, 58) + worshipper(t) + reply(lt, tR, t, 'Kulum bana hamdetti.');
    },
    v2(lt, len, t, seg) {
      const base = t - lt, tM = wt(seg.idx, 'mâliki') - base, tR1 = wt(seg.idx, 'kulum') - base, tR2 = wt(seg.idx, 'kulum', 1) - base;
      const second = lt > tM - .3;
      let s = prayerHall(t, .6) + worshipper(t);
      if (!second) s += verse(V.rahman, lt, .2, 580, 62) + reply(lt, tR1, t, 'Kulum beni övdü.');
      else s += verse(V.malik, lt, tM, 580, 62) + reply(lt, tR2, t, 'Kulum beni yüceltti.');
      return s;
    },
    v3(lt, len, t, seg) {
      const base = t - lt, tR = wt(seg.idx, 'bu,') - base, tK = wt(seg.idx, 'kuluma') - base;
      let s = prayerHall(t, .7) + verse(V.iyyake, lt, .2, 570, 54) + worshipper(t) + reply(lt, tR, t, 'Bu, kulumla benim aramdadır.', 740, 42);
      s += g(svgText(loc('Kuluma istediği verilecektir.'), 0, 0, { size: 40, font: 'Playfair Display', weight: 700, col: P.cream }), { x: 540, y: 810, o: prog(lt, tK - .1, tK + .6) });
      return s;
    },
    v4(lt, len, t, seg) {
      const base = t - lt, tR = wt(seg.idx, 'bu,') - base, tK = wt(seg.idx, 'kuluma') - base;
      let s = prayerHall(t, .9) + verse(V.ihdina, lt, .2, 570, 54) + worshipper(t);
      // the path: a gold road rising towards the arch
      const pk = prog(lt, .5, 2.5);
      s += path(`M470 ${FLOOR} L610 ${FLOOR} L${f(560 + 10 * pk)} ${f(FLOOR - 300 * pk)} L${f(520 - 10 * pk)} ${f(FLOOR - 300 * pk)}Z`, P.gold2, `opacity="${f(pk * .25 * 100) / 100}"`);
      s += reply(lt, tR, t, 'Bu, kulumundur.', 740) + g(svgText(loc('Kuluma istediği verilecektir.'), 0, 0, { size: 40, font: 'Playfair Display', weight: 700, col: P.cream }), { x: 540, y: 810, o: prog(lt, tK - .1, tK + .6) });
      return s;
    },
    outro(lt, len, t) {
      let s = rect(0, 0, W, GROUND_Y, '#061A15') + stars(t, { n: 50, y0: 380, y1: 1100, seed: 41, o: .8 }) + rays(540, 760, t, .8, 16, 900);
      s += lantern(150, 520, 1, t, 0) + lantern(930, 560, 1, t, 1.3);
      s += mihrabGlow(t, 540, FLOOR + 10, 560, 700);
      s += arabicLines([V.hamd], 540, 700, { size: 52 });
      s += figure({ x: 540, y: FLOOR - 4, s: .75, dir: 1, t, sit: true, pose: 'dua', ...KUL });
      return s;
    },
  },
};
STORY.segments.forEach((s, i) => s.idx = i);
window.STORY = STORY;
