// Ağacı kesmeye giden âbid ve şeytan — Gazâlî, İhyâü ulûmi'd-dîn (Kitâbü'n-niyye ve'l-ihlâs). Şeytan: faceless dark figure.
const ABID = { robe: '#5E7A4A', wrap: '#E8DDC4', beardCol: '#3A2E22' };
function axe(x, y, s = 1, r = 0) { return g(rect(-5, -90, 10, 110, '#6A4A2C', 4) + path('M-4 -90 Q-40 -100 -44 -64 Q-20 -70 -4 -66Z', '#9AA6A8'), { x, y, s, r }); }
function idolTree(x, y, s, t, o = 1) {
  return g(circ(0, -220, 200, '#3A1E1E', 'opacity=".25"') + tree(0, 0, 1.3, '#2E4A3A') +
    [0, 1, 2, 3, 4].map(i => path(`M${-70 + i * 35} -120 l6 30 l-12 0z`, ['#C8463A', '#D8B064', '#7A9AA8'][i % 3])).join(''), { x, y, s, o });
}
function goldCoins2(x, y, t, o = 1) { return coins(x, y, 2, t, o); }
function wrestle(cx, t, winner, k) {
  // two figures locked; the loser falls when k → 1
  const fall = ease.out(clamp(k));
  const a = winner === 'abid';
  let s = '';
  const fx = a ? cx + 70 : cx - 70;
  s += g(shadowFigure({ x: 0, y: 0, s: 1.25, dir: -1, t, pose: 'hug' }), { x: a ? cx + 80 + fall * 60 : cx + 60, y: FLOOR, r: a ? fall * 80 : 0 });
  s += g(figure({ x: 0, y: 0, s: 1.25, dir: 1, t, pose: 'hug', ...ABID }), { x: a ? cx - 60 : cx - 80 - fall * 60, y: FLOOR, r: a ? 0 : -fall * 80 });
  return s + circ(fx, FLOOR - 60, 80 * fall, 'url(#glowSoft)', `opacity="${f(fall * 100) / 100}"`);
}

const STORY = {
  id: 'agac-abid',
  label: 'İBRETLİK HİKÂYE · İHLAS',
  source: "GAZÂLÎ, İHYÂ · NİYET VE İHLAS",
  caption: "Şeytanı yere seren adam, bir gün nasıl yenildi? 🌳\n\nBir âbid, Allah'ı bırakıp bir ağaca tapan insanları duyunca baltasını alıp ağacı kesmeye gitti. Yolda insan kılığına girmiş şeytan önünü kesti; âbid onu yere serdi.\n\nŞeytan bu kez para teklif etti: “Her sabah yastığının altında iki altın bulacaksın.” Âbid kabul etti. Altın kesilince öfkeyle yine yola çıktı ama bu sefer şeytan onu yendi:\n\n“İlk sefer Allah için öfkelenmiştin, sana gücüm yetmedi. Şimdi altın için öfkelendin.”\n\n📖 Gazâlî, İhyâü ulûmi'd-dîn, Niyet ve İhlas bahsi\n\n💚 Kaydet, sevdiklerine gönder.\n\n#ihlas #niyet #şeytan #ibretlikhikayeler #gazali #ihya #islam #imsakiye",
  segments: [
    { title: ['ŞEYTANI', 'YERE SERDİ'], scene: 'hook', zoom: .03,
      text: 'Şeytanı yere seren bir adam, ikinci karşılaşmada nasıl yenildi?' },
    { title: ['AĞACA', 'TAPANLAR'], scene: 'news',
      text: "Bir âbid vardı. Ona, Allah'ı bırakıp bir ağaca tapan insanları anlattılar. Öfkelendi, baltasını aldı ve ağacı kesmeye gitti." },
    { title: ['YOLDA', 'BİRİ ÇIKTI'], scene: 'fight1',
      text: 'Yolda insan kılığında şeytan karşısına çıktı: Bu ağacı kesemezsin, dedi. Güreştiler. Âbid onu yere serdi.' },
    { title: ['İKİ', 'ALTIN'], scene: 'offer', frame: 'arch',
      text: 'Şeytan bu kez başka yoldan geldi: Sen fakirsin. Bırak bu işi, her sabah yastığının altında iki altın bulursun. Âbid kabul etti.' },
    { title: ['ÜÇÜNCÜ', 'SABAH'], scene: 'empty', frame: 'arch',
      text: 'Ertesi sabah iki altını buldu. Ertesi gün de buldu. Üçüncü sabah yastığın altı boştu. Öfkeyle baltasını aldı.' },
    { title: ['BU KEZ', 'YENİLDİ'], scene: 'fight2',
      text: 'Şeytan yine çıktı. Güreştiler. Bu kez şeytan onu yere serdi. Dedi ki: İlk sefer Allah için öfkelenmiştin. Şimdi ise altın için.' },
    { title: ['NİYET', 'AMELİN RUHUDUR'], scene: 'outro', zoom: .015,
      text: 'Allah için yapılan iş güçlü olur. Niyetini kontrol et. Bu hikâyeyi sevdiklerine gönder.' },
  ],
  scenes: {
    hook(lt, len, t) {
      let s = nightExterior(t, { rainO: 0 }) + ground();
      s += idolTree(860, FLOOR, .9, t, .7);
      s += wrestle(460, t, 'abid', prog(lt, 1.2, 2.6));
      return s;
    },
    news(lt, len, t, seg) {
      const tB = wt(seg.idx, 'baltasını') - (t - lt);
      let s = nightExterior(t, { rainO: 0, dawn: .5 }) + ground('#1E3A2C');
      s += idolTree(820, FLOOR, 1, t);
      for (let i = 0; i < 3; i++) s += figure({ x: 620 + i * 110, y: FLOOR, s: .9, dir: 1, t: t + i, sit: true, pose: 'dua', robe: P.robes[i + 3], wrap: P.cream2, op: .85 });
      s += figure({ x: 260, y: FLOOR, s: 1.3, dir: 1, t, pose: lt > tB ? 'hold' : 'stand', ...ABID });
      if (lt > tB) s += axe(300, FLOOR - 170, 1.2, -20);
      return s;
    },
    fight1(lt, len, t, seg) {
      const tG = wt(seg.idx, 'güreştiler') - (t - lt);
      let s = nightExterior(t, { rainO: 0 }) + ground();
      if (lt < tG) {
        s += figure({ x: 380, y: FLOOR, s: 1.25, dir: 1, t, walk: lt < 1.5 ? 1 : 0, pose: 'hold', ...ABID }) + axe(420, FLOOR - 170, 1.2, -20);
        s += shadowFigure({ x: 720, y: FLOOR, s: 1.25, dir: -1, t, pose: 'stop', op: prog(lt, .6, 1.6) });
      } else s += wrestle(540, t, 'abid', prog(lt, tG + .6, tG + 2.2));
      return s;
    },
    offer(lt, len, t, seg) {
      const tA = wt(seg.idx, 'altın') - (t - lt);
      let s = rect(0, 0, W, GROUND_Y, '#081F19') + stars(t, { n: 30, y0: 380, y1: 800, seed: 25, o: .5 });
      s += shadowFigure({ x: 720, y: FLOOR, s: 1.25, dir: -1, t, pose: 'offer' });
      s += figure({ x: 380, y: FLOOR, s: 1.25, dir: 1, t, pose: 'stand', ...ABID });
      if (lt > tA - .5) s += goldCoins2(640, FLOOR - 180, t, prog(lt, tA - .5, tA + .3)) + circ(640, FLOOR - 200, 80, 'url(#glowGold)', 'opacity=".5"');
      return s;
    },
    empty(lt, len, t, seg) {
      const days = [wt(seg.idx, 'ertesi'), wt(seg.idx, 'ertesi', 1), wt(seg.idx, 'üçüncü')].map(x => x - (t - lt));
      const day = days.filter(d => lt >= d - .2).length;
      let s = warmRoom(t, 0, { window: true, dawnAt: 2 });
      s += g(rect(-170, -30, 340, 40, '#6E4A2E', 10) + rect(-150, -70, 120, 46, '#E6D6B4', 18), { x: 540, y: FLOOR });
      if (day > 0 && day < 3) s += coins(470, FLOOR - 70, 2, t);
      if (day === 3) s += svgText(loc('BOŞ'), 470, FLOOR - 110, { size: 50, col: '#E0624E', weight: 900, o: prog(lt, days[2], days[2] + .5) });
      s += nightMarks(540, 560, 3, day, t);
      return s;
    },
    fight2(lt, len, t, seg) {
      const tG = wt(seg.idx, 'güreştiler') - (t - lt);
      let s = nightExterior(t, { rainO: 0 }) + ground();
      if (lt < tG) s += figure({ x: 380, y: FLOOR, s: 1.25, dir: 1, t, pose: 'hold', ...ABID }) + axe(420, FLOOR - 170, 1.2, -20) + shadowFigure({ x: 720, y: FLOOR, s: 1.3, dir: -1, t, pose: 'stand' });
      else s += wrestle(540, t, 'seytan', prog(lt, tG + .6, tG + 2.2));
      const tA = wt(seg.idx, 'allah') - (t - lt), tL = wt(seg.idx, 'altın') - (t - lt);
      if (lt > tA) s += svgText(loc('ALLAH İÇİN'), 300, 620, { size: 44, col: P.gold2, weight: 900, o: prog(lt, tA, tA + .4) });
      if (lt > tL) s += svgText(loc('ALTIN İÇİN'), 780, 620, { size: 44, col: '#E0624E', weight: 900, o: prog(lt, tL, tL + .4) });
      return s;
    },
    outro(lt, len, t) {
      return outroNight(t, { seed: 61, prop: g(circ(0, -60, 110, 'url(#glowGold)', 'opacity=".5"') + path('M0 -120 Q-50 -60 0 0 Q50 -60 0 -120Z', P.gold2), { x: 540, y: 940 }) });
    },
  },
};
STORY.segments.forEach((s, i) => s.idx = i);
window.STORY = STORY;
