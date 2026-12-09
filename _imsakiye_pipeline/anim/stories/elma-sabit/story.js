// Bir ısırık elma — Ebû Hanîfe'nin babası Sâbit'in helallik menkıbesi (halk arasında yaygın menkıbe; tarihî kesinliği yoktur).
const SABIT = { robe: '#8C5A3C', wrap: '#E6D6B4', beardCol: '#3A2E22' };
const BAHCIVAN = { robe: '#5E7A4A', wrap: '#F0E8D6', beardCol: '#D8D0C0' };
const GELIN = { robe: '#B9A27A', scarf: '#E8DDC4', beard: false, wrap: null };

function orchardDay(t, { river: rv = 0 } = {}) {
  let s = `<rect x="0" y="0" width="${W}" height="${GROUND_Y}" fill="url(#skyDawn)"/>` + sun(840, 520, 56);
  s += mountains(t, { y: 1000, seed: 7, color: '#3E6B4E', amp: 160, rimO: .3 });
  s += rect(0, 1000, W, GROUND_Y - 1000, '#6E8A4E');
  if (rv) s += river(t, { y: 1030, h: 100 });
  return s;
}

const STORY = {
  id: 'elma-sabit',
  label: 'MENKIBE · HELALLİK',
  source: 'MENKIBE · İMAM-I ÂZAM EBÛ HANÎFE',
  caption: "Bir ısırık elma için bakın ne istedi… 🍎\n\nSâbit adında bir genç, nehirde akan bir elmayı alıp yedi. Sonra “Bu elmanın sahibi var” diyerek bahçeyi buldu ve helallik istedi. Bahçe sahibi bir şart koştu: “Kör, sağır, dilsiz ve kötürüm kızımla evleneceksin.”\n\nSâbit kabul etti. Kızın aslında çok güzel olduğunu gördü. Babası açıkladı: “Haram görmez, haram dinlemez, kötü söz söylemez, harama yürümez.”\n\nAnlatılana göre bu evlilikten İmam-ı Âzam Ebû Hanîfe dünyaya geldi.\n\n📖 Halk arasında yaygın bir menkıbedir; tarihî kesinliği yoktur ama verdiği ders kıymetlidir: kul hakkı küçük değildir.\n\n💚 Kaydet, sevdiklerine gönder.\n\n#kulhakkı #helallik #menkıbe #imamıazam #ebuhanife #takva #islam #imsakiye",
  segments: [
    { title: ['BİR ISIRIK', 'ELMA'], scene: 'hook', zoom: .03,
      text: 'Nehirde akan bir elmayı yiyen genç, helallik almak için öyle bir şartı kabul etti ki, sonucu bir neslin kaderini değiştirdi.' },
    { title: ['NEHİRDE', 'BİR ELMA'], scene: 'river',
      text: 'Sâbit adında bir genç, aç ve yorgun bir hâlde nehir kenarında yürüyordu. Suda akan bir elma gördü, aldı ve yedi.' },
    { title: ['BU ELMA', 'KİMİN?'], scene: 'doubt',
      text: 'Yarısını yemişti ki durdu. Bu elmanın bir sahibi var, izinsiz yedim. Nehrin geldiği yöne yürüdü ve bir elma bahçesi buldu.' },
    { title: ['HELALLİK', 'İSTEDİ'], scene: 'garden',
      text: 'Bahçe sahibine durumu anlatıp helallik istedi. Adam: Helal ederim ama bir şartla, dedi. Kızımla evleneceksin.' },
    { title: ['KÖR, SAĞIR', 'DİLSİZ, KÖTÜRÜM'], scene: 'terms',
      text: 'Ama kızım kör, sağır, dilsiz ve kötürümdür. Sâbit, ahirette hesap vermektense kabul etti.' },
    { title: ['ŞAŞIRTAN', 'GERÇEK'], scene: 'reveal', frame: 'arch',
      text: 'Nikâhtan sonra gördü ki kız gayet sağlıklıydı. Babası açıkladı: Haram görmez, haram dinlemez, kötü söz söylemez, harama yürümez.' },
    { title: ['BİR ELMADAN', 'BİR İMAM'], scene: 'outro', zoom: .015,
      text: "Anlatılana göre bu evlilikten İmam-ı Âzam Ebû Hanîfe dünyaya geldi. Kul hakkı küçük değildir. Bu hikâyeyi sevdiklerine gönder." },
  ],
  scenes: {
    hook(lt, len, t) {
      let s = rect(0, 0, W, GROUND_Y, '#081F19') + stars(t, { n: 40, y0: 380, y1: 900, seed: 9, o: .6 }) + mihrabGlow(t, 540, FLOOR + 10, 520, 760, .9);
      s += circ(540, 760, 200, 'url(#glowGold)', 'opacity=".5"') + apple(540, 780, 3.2, { bite: 1, r: Math.sin(t) * 4 });
      return s;
    },
    river(lt, len, t, seg) {
      const tA = wt(seg.idx, 'aldı') - (t - lt), tE = wt(seg.idx, 'elma') - (t - lt);
      let s = orchardDay(t, { river: 1 });
      const fl = prog(lt, tE - 1.5, tA, ease.lin);
      s += figure({ x: lerp(200, 560, prog(lt, 0, tA - .5)), y: 1010, s: 1.2, dir: 1, t, walk: lt < tA - .5 ? 1 : 0, pose: lt > tA ? 'hold' : 'stand', ...SABIT });
      if (lt < tA) s += apple(lerp(1100, 600, fl), 1070 + Math.sin(t * 3) * 6, 1, { r: t * 30 });
      else s += apple(566, 1010 - 196 * 1.2 + 80, .8, { bite: prog(lt, tA + .4, tA + 1) });
      return s;
    },
    doubt(lt, len, t, seg) {
      const tW = wt(seg.idx, 'yürüdü') - (t - lt);
      let s = orchardDay(t, { river: 1 });
      const k = prog(lt, tW - .2, len, ease.lin);
      s += appleTree(940 - 200 * (1 - k), 1000, 1, t) + appleTree(1100 - 200 * (1 - k), 1000, .9, t);
      s += figure({ x: lerp(500, 720, k), y: 1010, s: 1.2, dir: 1, t, walk: k > 0 && k < 1 ? 1 : 0, pose: k === 0 ? 'hold' : 'stand', ...SABIT });
      if (k === 0) s += apple(506, 1010 - 196 * 1.2 + 80, .8, { bite: 1 }) + svgText('?', 520, 690, { size: 90, col: P.gold2, o: prog(lt, .5, 1), weight: 900 });
      return s;
    },
    garden(lt, len, t, seg) {
      const tS = wt(seg.idx, 'şartla') - (t - lt);
      let s = orchardDay(t) + appleTree(160, 1000, 1.1, t) + appleTree(930, 1000, 1, t) + fence(1010, { x0: 0, x1: 260 });
      s += figure({ x: 380, y: 1010, s: 1.2, dir: 1, t, pose: 'offer', ...SABIT });
      s += figure({ x: 700, y: 1010, s: 1.25, dir: -1, t, pose: lt > tS ? 'point' : 'stand', holding: 'staff', ...BAHCIVAN });
      if (lt > tS) s += svgText(loc('ŞART'), 700, 660, { size: 54, col: P.gold2, o: prog(lt, tS, tS + .5), weight: 900 });
      return s;
    },
    terms(lt, len, t, seg) {
      let s = rect(0, 0, W, GROUND_Y, '#081F19') + stars(t, { n: 40, y0: 380, y1: 900, seed: 14, o: .6 });
      const words = ['kör', 'sağır', 'dilsiz', 'kötürümdür'], labels = ['KÖR', 'SAĞIR', 'DİLSİZ', 'KÖTÜRÜM'];
      words.forEach((w, i) => { const tw = wt(seg.idx, w) - (t - lt); const a = prog(lt, tw - .1, tw + .4, ease.back); if (a > 0) s += g(rect(-170, -50, 340, 90, '#0F3328', 18, `stroke="${P.gold}" stroke-width="3"`) + svgText(loc(labels[i]), 0, 14, { size: 44, col: P.cream, weight: 900 }), { x: i % 2 ? 760 : 320, y: 560 + Math.floor(i / 2) * 140, s: a }); });
      const tK = wt(seg.idx, 'kabul') - (t - lt);
      s += figure({ x: 540, y: FLOOR, s: 1.3, dir: 1, t, pose: lt > tK ? 'dua' : 'stand', ...SABIT });
      return s;
    },
    reveal(lt, len, t, seg) {
      const tB = wt(seg.idx, 'babası') - (t - lt);
      let s = warmRoom(t, 0, { window: true, dawnAt: 2 });
      s += figure({ x: 330, y: FLOOR, s: 1.25, dir: 1, t, pose: lt < tB ? 'stop' : 'stand', ...SABIT });
      s += figure({ x: 600, y: FLOOR, s: 1.15, dir: -1, t, pose: 'stand', ...GELIN });
      s += circ(600, FLOOR - 200, 140, 'url(#glowGold)', `opacity="${f((.35 + .15 * Math.sin(t * 2)) * 100) / 100}"`);
      s += figure({ x: 840, y: FLOOR, s: 1.25, dir: -1, t, pose: lt > tB ? 'offer' : 'stand', ...BAHCIVAN, op: prog(lt, tB - 1, tB) });
      ['görmez', 'dinlemez', 'söylemez', 'yürümez'].forEach((w, i) => { const tw = wt(seg.idx, w) - (t - lt); const a = prog(lt, tw - .1, tw + .4, ease.back); if (a > 0) s += g(circ(0, 0, 30, P.gold2) + path('M-14 0 L-4 10 L14 -10', 'none', 'stroke="#0A271F" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"'), { x: 270 + i * 180, y: 560, s: a }); });
      return s;
    },
    outro(lt, len, t) {
      return outroNight(t, { seed: 58, prop: apple(540, 880, 2, { bite: 1 }) });
    },
  },
};
STORY.segments.forEach((s, i) => s.idx = i);
window.STORY = STORY;
