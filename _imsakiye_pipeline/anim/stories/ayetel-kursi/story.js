// Âyetü'l-kürsî before sleep — Ebû Hüreyre and the thief (Buhârî, Vekâlet 10 / 2311). The Prophet is never drawn: orb.
const AK_AR = ['اللّٰهُ لَا إِلٰهَ إِلَّا هُوَ', 'الْحَيُّ الْقَيُّومُ'];
const EBU = { robe: '#4E6A8A', wrap: '#E8DDC4', beardCol: '#3A2E22' };

function storeYard(t) {
  let s = nightTown(t);
  s += sack(700, FLOOR, 1.05) + sack(800, FLOOR + 4, 1.15, '#A88A5A') + sack(900, FLOOR, .95) + datesBasket(610, FLOOR + 2, .9) + jar(990, FLOOR, .9, '#9A6A40');
  return s;
}
function sleepRoom(t, dome = 1) {
  let s = warmRoom(t, 0, { window: false });
  s += g(circ(0, -30, 110, 'url(#glowWarm)', `opacity="${f((.55 + .1 * Math.sin(t * 7)) * 100) / 100}"`) + path('M-22 0 Q0 -18 22 0 L14 10 L-14 10Z', P.gold) + path(`M0 -14 Q-6 -30 0 ${-44 - Math.sin(t * 9) * 3} Q6 -30 0 -14Z`, '#FFD98A'), { x: 250, y: 800 });
  s += sleeper(540, FLOOR - 4, { t, robe: '#4E6878', s: 1.3, elder: false });
  return s + shieldDome(540, FLOOR + 6, 300, 330, t, dome);
}

const STORY = {
  id: 'ayetel-kursi',
  label: 'HADİS-İ ŞERİF · DUA',
  source: 'BUHÂRÎ, VEKÂLET 10',
  caption: "Yatmadan önce bunu oku 🌙\n\nPeygamberimiz (s.a.v.) Ramazan zekâtını korumak için Ebû Hüreyre'yi görevlendirdi. Üç gece üst üste biri gelip yiyecekten aldı. Üçüncü gece yakalanınca şöyle dedi: “Yatağına girdiğinde Âyetü'l-kürsî'yi oku. Allah'tan bir koruyucu seninle olur, sabaha kadar şeytan sana yaklaşamaz.”\n\nPeygamberimiz buyurdu: “Kendisi yalancı olduğu hâlde sana doğru söylemiş. Üç gecedir kiminle konuştuğunu biliyor musun? O, şeytandı.”\n\n📖 Buhârî, Vekâlet 10\n\n💚 Kaydet, sevdiklerine gönder.\n\n#ayetelkürsi #dua #hadis #hadisişerif #uyumadanönce #korunma #islam #imsakiye",
  segments: [
    { title: ['YATMADAN ÖNCE', 'BUNU OKU'], scene: 'hook', zoom: .03,
      text: 'Yatmadan önce bunu okursan, sabaha kadar Allah tarafından bir koruyucu seninle olur. Bunu ilk kim söyledi biliyor musun? Bir hırsız.' },
    { title: ['ZEKÂT MALINI', 'KORUYORDU'], scene: 'guard',
      text: "Peygamberimiz, Ramazan zekâtını korumak için Ebû Hüreyre'yi görevlendirmişti. Gece biri gelip yiyecekten avuçlamaya başladı." },
    { title: ['ÜÇ GECE', 'ÜST ÜSTE'], scene: 'caught',
      text: 'Ebû Hüreyre onu yakaladı. Adam: Muhtacım, çoluk çocuğum var, dedi. Acıdı, bıraktı. Ertesi gece yine geldi, yine bıraktı.' },
    { title: ['ÜÇÜNCÜ', 'GECE'], scene: 'third',
      text: "Üçüncü gece adam dedi ki: Bırak beni, sana faydalı bir şey öğreteyim. Yatağına girince Âyetü'l-kürsî'yi oku. Sabaha kadar Allah'tan bir koruyucu seninle olur, şeytan sana yaklaşamaz." },
    { title: ['O KİMDİ?', ''], scene: 'reveal',
      text: 'Peygamberimiz buyurdu: Kendisi yalancı olduğu hâlde sana doğru söylemiş. Üç gecedir kiminle konuştuğunu biliyor musun? O, şeytandı.' },
    { title: ['YATMADAN ÖNCE', "ÂYETÜ'L-KÜRSÎ"], scene: 'outro', zoom: .015,
      text: "Bu gece yatmadan önce Âyetü'l-kürsî'yi oku. Sevdiklerine de gönder." },
  ],
  scenes: {
    hook(lt, len, t) {
      let s = sleepRoom(t, prog(lt, .3, 1.6));
      // dark wisps try to come close, then fade away from the dome
      s += arabicLines(AK_AR, 540, 600, { size: 58, gap: 90, o: .9 * prog(lt, .8, 2.2) });
      return s;
    },
    guard(lt, len, t, seg) {
      const base = t - lt, tB = wt(seg.idx, 'biri') - base, tA = wt(seg.idx, 'avuçlamaya') - base;
      let s = storeYard(t);
      s += figure({ x: 300, y: FLOOR, s: 1.2, dir: 1, sit: true, t, holding: 'staff', ...EBU, bob: lt > tA ? 0 : 0 });
      const k = prog(lt, tB - .4, tA, ease.out);
      if (lt > tB - .6) s += shadowFigure({ x: lerp(1160, 900, k), y: FLOOR, s: 1.15, dir: -1, t, walk: k < 1 ? 1 : 0, pose: lt > tA ? 'offer' : 'stand', op: .95 });
      return s;
    },
    caught(lt, len, t, seg) {
      const base = t - lt, tY = wt(seg.idx, 'yakaladı') - base, tB = wt(seg.idx, 'bıraktı') - base, tE = wt(seg.idx, 'ertesi') - base, tB2 = wt(seg.idx, 'bıraktı', 1) - base;
      let s = storeYard(t);
      const nights = lt < tE ? 1 : 2;
      s += nightMarks(540, 470, 3, nights, t);
      const leaving = (lt > tB + .3 && lt < tE - .2) || lt > tB2 + .3;
      const coming = lt >= tE - .2 && lt < tE + 1.4;
      let tx = 780;
      if (leaving) tx = lerp(780, 1180, prog(lt, lt > tB2 ? tB2 + .3 : tB + .3, (lt > tB2 ? tB2 : tB) + 2.4, ease.in));
      if (coming) tx = lerp(1180, 780, prog(lt, tE - .2, tE + 1.2, ease.out));
      s += figure({ x: 560, y: FLOOR, s: 1.2, dir: 1, t, pose: lt > tY && !leaving ? 'stop' : 'stand', ...EBU });
      s += shadowFigure({ x: tx, y: FLOOR, s: 1.12, dir: leaving ? 1 : -1, t, walk: leaving || coming ? 1 : 0, sit: !leaving && !coming && lt > tY + .4, pose: !leaving && !coming && lt > tY + .4 ? 'dua' : 'stand', op: .95 });
      return s;
    },
    third(lt, len, t, seg) {
      const base = t - lt, tO = wt(seg.idx, 'öğreteyim') - base, tA = wt(seg.idx, "âyetü'l-kürsî'yi") - base, tK = wt(seg.idx, 'koruyucu') - base, tS = wt(seg.idx, 'şeytan') - base;
      let s = storeYard(t) + nightMarks(540, 470, 3, 3, t);
      s += figure({ x: 470, y: FLOOR, s: 1.2, dir: 1, t, pose: lt < tO ? 'stop' : 'stand', ...EBU });
      s += shadowFigure({ x: 760, y: FLOOR, s: 1.12, dir: -1, t, pose: lt > tO - .5 ? 'offer' : 'stand', op: .95 });
      const ak = prog(lt, tA - .2, tA + 1.0);
      if (ak > 0) s += circ(540, 600, 300, 'url(#glowGold)', `opacity="${f(ak * .35 * 100) / 100}"`) + arabicLines(AK_AR, 540, 590, { size: 52, gap: 80, o: ak });
      s += shieldDome(470, FLOOR + 6, 170, 300, t, prog(lt, tK - .2, tK + 1));
      return s;
    },
    reveal(lt, len, t, seg) {
      const base = t - lt, tS = wt(seg.idx, 'şeytandı') - base, tK = wt(seg.idx, 'kiminle') - base;
      let s = rect(0, 0, W, GROUND_Y, '#061A15') + stars(t, { n: 40, y0: 380, y1: 900, seed: 12, o: .7 });
      s += mihrabGlow(t, 330, FLOOR + 10, 360, 560, .9) + orb(330, 820, t, { r: 18 });
      s += figure({ x: 560, y: FLOOR, s: 1.05, dir: -1, sit: true, t, pose: 'stand', ...EBU });
      // the thief appears as a memory on the right, then dissolves into smoke
      const ap = prog(lt, tK - .3, tK + .6), dk = prog(lt, tS - .2, tS + 1.6, ease.out);
      if (ap > 0) s += shadowFigure({ x: 850, y: FLOOR, s: 1.12, dir: -1, t, op: ap * (1 - dk) * .95 }) + smoke(850, FLOOR - 40, t, dk, { n: 16, seed: 9, spread: 140 });
      return s;
    },
    outro(lt, len, t) {
      let s = sleepRoom(t, 1);
      s = rect(0, 0, W, GROUND_Y, '#061A15') + stars(t, { n: 50, y0: 380, y1: 1100, seed: 41, o: .8 }) + rays(540, 760, t, .8, 16, 900) + lantern(150, 520, 1, t, 0) + lantern(930, 560, 1, t, 1.3);
      s += mihrabGlow(t, 540, FLOOR + 10, 560, 700);
      s += arabicLines(AK_AR, 540, 800, { size: 54, gap: 86 });
      s += sleeper(540, FLOOR - 4, { t, robe: '#4E6878', s: .8, elder: false }) + shieldDome(540, FLOOR + 6, 170, 150, t, 1);
      return s;
    },
  },
};
STORY.segments.forEach((s, i) => s.idx = i);
window.STORY = STORY;
