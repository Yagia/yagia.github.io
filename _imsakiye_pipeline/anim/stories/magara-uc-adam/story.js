// Mağarada mahsur kalan üç adam (Buhârî, Edeb 5; Müslim, Zikir 100)
const STORY = {
  id: 'magara-uc-adam',
  label: 'HADİS-İ ŞERİF · KISSA',
  source: 'BUHÂRÎ, EDEB 5 · MÜSLİM, ZİKİR 100',
  caption: 'Mağaranın ağzı dev bir kayayla kapandı. Üç adamı ne kurtardı? 🤲\n\nPeygamber Efendimiz (s.a.v.), mağarada mahsur kalan üç kişinin kıssasını anlatır. Her biri, sadece Allah rızası için yaptığı bir iyiliği anarak dua eder: biri anne babasına, biri haramdan dönerek, biri işçisinin hakkını fazlasıyla vererek… Ve kaya açılır.\n\n📖 Buhârî, Edeb 5 · Müslim, Zikir 100\n\n💚 Kaydet, sevdiklerine gönder.\n\n#kıssa #hadis #hadisişerif #ibretlikhikayeler #kulhakkı #annebaba #dürüstlük #islam #imsakiye',
  segments: [
    { title: ['MAĞARADA MAHSUR', 'KALAN ÜÇ ADAM'], scene: 'travel', zoom: .02,
      text: 'Üç adam yolculuğa çıkmıştı. Yağmur bastırınca bir mağaraya sığındılar.' },
    { title: ['MAĞARADA MAHSUR', 'KALAN ÜÇ ADAM'], scene: 'boulder', zoom: .03,
      text: 'Tam o anda dağdan kopan dev bir kaya, mağaranın ağzını kapattı.' },
    { title: ['MAĞARADA MAHSUR', 'KALAN ÜÇ ADAM'], scene: 'inside', lead: -0.5,
      text: 'Ses yoktu, ışık yoktu, çıkış yoktu. İçlerinden biri dedi ki: Sadece Allah rızası için yaptığımız bir iyiliği anıp dua edelim.' },
    { title: ['BİRİNCİSİ', 'ANNE BABASI İÇİN'], scene: 'flash1', frame: 'arch',
      text: 'Birincisi anlattı: Yaşlı annemle babam vardı. Bir gece eve geç döndüm, uyumuşlardı. Uyandırmaya kıyamadım. Çocuklarım ağlarken bile, elimde süt kâsesiyle sabaha kadar başlarında bekledim.' },
    { title: ['BİRİNCİSİ', 'ANNE BABASI İÇİN'], scene: 'cave1',
      text: "Allah'ım, bunu senin rızan için yaptıysam bizi kurtar. Kaya biraz aralandı. Ama çıkmaya yetmedi." },
    { title: ['İKİNCİSİ', 'HARAMDAN DÖNDÜ'], scene: 'flash2', frame: 'arch',
      text: "İkincisi anlattı: Amcamın kızı darda kalıp yardım istedi. Ben de karşılığında ondan haram bir şey istedim. Allah'tan kork, dedi. Vazgeçtim. Verdiğim altınları da geri almadım." },
    { title: ['İKİNCİSİ', 'HARAMDAN DÖNDÜ'], scene: 'cave2',
      text: 'Kaya biraz daha aralandı. Ama yine çıkılmıyordu.' },
    { title: ['ÜÇÜNCÜSÜ', 'İŞÇİNİN HAKKI'], scene: 'flash3', frame: 'arch', zoom: .02,
      text: 'Üçüncüsü anlattı: Bir işçi çalıştırmıştım. Ücretini almadan gitti. O ücreti işlettim; koyun oldu, sığır oldu, deve oldu. Yıllar sonra geldi, hakkını istedi. Gördüğün bu sürünün hepsi senin, dedim. Benimle alay mı ediyorsun, dedi. Hayır, dedim. Hepsini alıp götürdü.' },
    { title: ['VE KAYA', 'AÇILDI'], scene: 'exit',
      text: 'Ve kaya tamamen açıldı. Üçü de yürüyerek çıktı.' },
    { title: ["SADECE ALLAH İÇİN", 'YAPILAN İYİLİK'], scene: 'outro', zoom: .015,
      text: 'Sadece Allah rızası için yapılan iyilik, insanın en dar anında bile karşılıksız kalmaz. Bu kıssayı sevdiklerine gönder.' },
  ],
  scenes: {
    travel(lt, len, t) {
      let s = nightExterior(t) + caveMountain(t, { x: 1010, y: 500 }) + ground();
      const k = prog(lt, 0, len - 0.2, ease.lin);
      [0, 1, 2].forEach(i => {
        const x = lerp(430 - i * 140, CAVE_X + 10 - i * 40, k);
        const op = clamp((CAVE_X + 40 - x) / 120);
        s += figure({ x, y: FLOOR, s: 1.15, dir: 1, t: t + i * .3, walk: 1, ...MEN[i], op });
      });
      return s + rain(t, { o: 1 });
    },
    boulder(lt, len, t, seg) {
      const idx = STORY.segments.indexOf(seg);
      const t0 = wt(idx, 'kaya') - 0.2 - (t - lt), t1 = wt(idx, 'kapattı') - (t - lt);
      const k = prog(lt, t0, t1, ease.in);
      const bx = lerp(1010, CAVE_X, k), by = lerp(500, FLOOR - 128, k);
      const hit = lt - t1, shake = hit > 0 ? Math.exp(-hit * 4) * 10 : 0;
      let dust = '';
      if (hit > 0) { const R = rnd(77); for (let i = 0; i < 12; i++) { const a = hit * (1.2 + R() * .8), dx = (R() - .5) * 320; dust += circ(CAVE_X + dx * (1 + a * .6), FLOOR - 30 - a * (30 + R() * 60), 30 + a * 55 * R() + 20, P.cream2, `opacity="${f(clamp(.32 - hit * .16) * 100) / 100}"`); } dust = g(dust, { filter: 'url(#blur8)' }); }
      const s = nightExterior(t) + caveMountain(t, { x: bx, y: by, rot: k * 220 }) + ground() + dust + rain(t, { o: .6 });
      return g(s, { x: Math.sin(t * 60) * shake, y: Math.cos(t * 47) * shake });
    },
    inside(lt, len, t, seg) {
      const idx = STORY.segments.indexOf(seg);
      const duaT = wt(idx, 'dua') - (t - lt) - 0.3;
      return caveInterior(t, 0, .18 + .12 * prog(lt, duaT, duaT + 1)) + threeSitting(t, lt > duaT ? 'dua' : 'stand');
    },
    flash1(lt, len, t, seg) {
      const k = lt / len;
      let s = warmRoom(t, k, { dawnAt: .78 });
      // oil lamp
      s += g(circ(0, -30, 120, 'url(#glowWarm)', `opacity="${f((.7 + .1 * Math.sin(t * 7)) * 100) / 100}"`) + path('M-22 0 Q0 -18 22 0 L14 10 L-14 10Z', P.gold) + path(`M0 -14 Q-6 -30 0 ${-44 - Math.sin(t * 9) * 3} Q6 -30 0 -14Z`, '#FFD98A'), { x: 230, y: 760 });
      s += sleeper(330, FLOOR - 58, { t, robe: '#4E6878', s: 1.05 }) + sleeper(300, FLOOR + 2, { t: t + 1, robe: '#7E5E70', s: 1.2 });
      s += figure({ x: 640, y: FLOOR, s: 1.25, dir: -1, t, pose: 'hold', holding: 'bowl', ...MEN[0] });
      [0, 1].forEach(i => {
        const cx = 810 + i * 95;
        s += figure({ x: cx, y: FLOOR, s: 1.15, dir: -1, child: true, beard: false, wrap: null, hair: '#3A2A1E', robe: ['#4E6A8A', '#A0803E'][i], t: t + i, pose: 'stand' });
        for (let j = 0; j < 2; j++) { const ph = ((t * .9 + j * .5 + i * .3) % 1); s += circ(cx - 10 + j * 20, FLOOR - 112 + ph * 40, 5, '#BFE3F0', `opacity="${f((1 - ph) * .9 * 100) / 100}"`); }
      });
      return s;
    },
    cave1(lt, len, t, seg) {
      const idx = STORY.segments.indexOf(seg); const t0 = wt(idx, 'kaya') - (t - lt);
      const open = .16 * prog(lt, t0, t0 + 1.6, ease.out);
      return caveInterior(t, open, .2) + threeSitting(t, 'dua');
    },
    flash2(lt, len, t, seg) {
      const idx = STORY.segments.indexOf(seg); const base = t - lt;
      const turn = wt(idx, 'vazgeçtim') - base, coinsT = wt(idx, 'verdiğim') - base;
      let s = warmRoom(t, 0, { window: false });
      s += door(880, FLOOR, { open: prog(lt, turn + .2, turn + 1.2) });
      s += g(rect(-90, -110, 180, 20, '#6A4A2C', 6) + rect(-76, -90, 14, 90, '#5A3E22') + rect(62, -90, 14, 90, '#5A3E22'), { x: 300, y: FLOOR, s: 1.3 });
      s += g(coins(0, 0, 6, t, 1), { x: 300, y: FLOOR - 146, s: 1.4 }) + (lt > coinsT ? circ(300, FLOOR - 150, 90, 'url(#glowGold)', `opacity="${f(prog(lt, coinsT, coinsT + .6) * .9 * 100) / 100}"`) : '');
      const wk = prog(lt, turn + .5, turn + 3.2, ease.lin);
      const x = lerp(560, 990, wk);
      s += figure({ x, y: FLOOR, s: 1.25, dir: lt > turn ? 1 : -1, t, pose: lt > turn ? 'walk' : 'stand', walk: lt > turn + .5 && wk < 1 ? 1 : 0, ...MEN[1], op: clamp((1010 - x) / 80) });
      return s;
    },
    cave2(lt, len, t, seg) {
      const idx = STORY.segments.indexOf(seg); const t0 = wt(idx, 'aralandı') - (t - lt);
      const open = .16 + .2 * prog(lt, t0 - .3, t0 + 1.4, ease.out);
      return caveInterior(t, open, .22) + threeSitting(t, 'dua');
    },
    flash3(lt, len, t, seg) {
      const idx = STORY.segments.indexOf(seg); const base = t - lt;
      const T = n => wt(idx, n) - base;
      let s = `<rect x="0" y="0" width="${W}" height="${GROUND_Y}" fill="url(#skyDawn)"/>` + sun(300, 820, 60) +
        mountains(t, { y: 1060, seed: 15, color: '#2F5A44', amp: 160, rimO: .3 }) + dunes(FLOOR - 30, '#3E6B4E', 17, 30) + dunes(FLOOR + 6, '#2F5A44', 19, 16);
      s += palm(140, FLOOR - 10, .8, '#24493A');
      // employer
      const offerT = T('gördüğün');
      s += figure({ x: 230, y: FLOOR, s: 1.2, dir: 1, t, pose: lt > offerT && lt < offerT + 3 ? 'offer' : 'stand', ...MEN[2] });
      // animals pop in
      const herd = [];
      const pop = (when, fn, x, y, sc, ph) => { const a = prog(lt, when, when + .55, ease.back); if (a > 0) herd.push({ fn, x, y, sc: sc * a, ph }); };
      const tK = T('koyun'), tS = T('sığır'), tD = T('deve');
      pop(tK, sheep, 470, FLOOR - 40, .9, 0); pop(tK + .25, sheep, 560, FLOOR - 10, .9, 1); pop(tK + .5, sheep, 640, FLOOR - 50, .8, 2); pop(tK + .65, sheep, 440, FLOOR + 4, .8, 3);
      pop(tS, cow, 560, FLOOR - 70, .85, 0); pop(tS + .3, cow, 700, FLOOR - 20, .9, 1);
      pop(tD, camel, 760, FLOOR - 80, .8, 0); pop(tD + .3, camel, 640, FLOOR - 110, .7, 1);
      // leaving: herd + worker move right at the end
      const leaveT = T('hepsini', 0);
      const lk = prog(lt, leaveT + .2, len + .3, ease.in);
      herd.sort((a, b) => a.y - b.y).forEach(h => s += h.fn(h.x + lk * 700, h.y, h.sc, t, h.ph));
      // worker
      const arrive = T('yıllar');
      if (lt > arrive) {
        const ak = prog(lt, arrive, arrive + 2.2, ease.out);
        const wx = lerp(1120, 890, ak) + lk * 600;
        const pose = lt > T('benimle') && lt < T('hayır') ? 'stop' : (lt > arrive && ak < 1) || lk > 0 ? 'walk' : 'stand';
        s += figure({ x: wx, y: FLOOR, s: 1.2, dir: lk > 0 ? 1 : -1, t, pose, walk: pose === 'walk' ? 1 : 0, robe: '#6E6A5A', wrap: '#D9CDB0', beardCol: '#2E2620' });
      }
      return s;
    },
    exit(lt, len, t, seg) {
      const idx = STORY.segments.indexOf(seg); const base = t - lt;
      const tO = wt(idx, 'açıldı') - base - .6;
      const ok = prog(lt, tO, tO + 1.6, ease.io);
      const dawn = .55 + .45 * prog(lt, 0, len);
      let s = nightExterior(t, { dawn, sunY: lerp(1010, 900, prog(lt, 0, len)) });
      s += caveMountain(t, { x: lerp(CAVE_X, 1010, ok), y: lerp(FLOOR - 128, FLOOR - 120, ok), rot: ok * 120 }, 1);
      if (ok > 0) s += g(rays(CAVE_X, FLOOR - 120, t, ok, 12, 500, '#FFE6AE'), {}) + path(`M${CAVE_X - 100} ${FLOOR} Q${CAVE_X - 105} ${FLOOR - 245} ${CAVE_X} ${FLOOR - 262} Q${CAVE_X + 105} ${FLOOR - 245} ${CAVE_X + 100} ${FLOOR}Z`, 'url(#glowWarm)', `opacity="${f(ok * .55 * 100) / 100}"`);
      s += ground('#1E4335');
      if (lt > tO + 1.0) [0, 1, 2].forEach(i => {
        const wk = prog(lt, tO + 1.1 + i * .55, len + 1.2 + i * .55, ease.lin);
        const x = lerp(CAVE_X - 30, 260, wk);
        s += figure({ x, y: FLOOR, s: 1.05, dir: -1, t: t + i * .4, walk: 1, ...MEN[i], op: clamp(prog(lt, tO + 1.0 + i * .35, tO + 1.6 + i * .35)) });
      });
      return s;
    },
    outro(lt, len, t) {
      let s = rect(0, 0, W, GROUND_Y, '#061A15') + stars(t, { n: 50, y0: 380, y1: 1100, seed: 41, o: .8 }) + rays(540, 760, t, .8, 16, 900);
      s += lantern(150, 520, 1, t, 0) + lantern(930, 560, 1, t, 1.3) + lantern(300, 440, .7, t, 2.1) + lantern(780, 430, .7, t, .7);
      s += mihrabGlow(t, 540, FLOOR + 10, 440, 640);
      s += [440, 540, 640].map((x, i) => figure({ x, y: FLOOR, s: .62, dir: 1, sit: true, pose: 'dua', t: t + i, ...MEN[i], op: .95 })).join('');
      return s;
    },
  },
};
STORY.segments.forEach((s, i) => s.idx = i);
window.STORY = STORY;
