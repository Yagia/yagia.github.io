// Bin dinarı denize emanet eden adam (Buhârî, Kefâle 1 / 2291)
const BORROWER = { robe: '#7A5A3A', wrap: '#E8DDC4', beardCol: '#3A2E22' };
const LENDER = { robe: '#4E6A8A', wrap: '#D9CDB0', beardCol: '#5A4632' };

function shore(t, { dawn = 1, sandRight = false, night = 0 } = {}) {
  let s = rect(0, 0, W, GROUND_Y, 'url(#skyNight)') + `<rect x="0" y="0" width="${W}" height="${GROUND_Y}" fill="url(#skyDawn)" opacity="${f(dawn * 100) / 100}"/>`;
  if (night) s += stars(t, { n: 50, y0: 380, y1: 760, o: night }) + moon(820, 480, 38, night);
  else s += sun(sandRight ? 260 : 820, 760, 54, dawn);
  s += seaSurface(t, 860, { amp: 12, col: '#1E4F48', col2: '#2C6A5C' });
  s += sandRight ? path(`M420 ${GROUND_Y} Q600 1060 1120 1030 L1120 ${GROUND_Y}Z`, '#C9A877') : path(`M-40 1030 Q480 1060 660 ${GROUND_Y} L-40 ${GROUND_Y}Z`, '#C9A877');
  return s;
}

const STORY = {
  id: 'bin-dinar',
  label: 'HADİS-İ ŞERİF · KISSA',
  source: 'BUHÂRÎ, KEFÂLE 1',
  caption: "Borcunu ödemek için bin dinarı denize attı 🌊\n\nPeygamberimiz (s.a.v.), İsrâiloğullarından bir adamı anlattı. Bin dinar borç istedi. “Şahit getir” denince “Şahit olarak Allah yeter”, “Kefil getir” denince “Kefil olarak Allah yeter” dedi. Ödeme günü dönüş için gemi bulamayınca bir odunun içini oydu, parayı ve bir mektubu içine koydu, “Allah'ım, bunu sana emanet ediyorum” diyerek denize attı. Dalgalar o odunu alacaklının önüne getirdi.\n\n📖 Buhârî, Kefâle 1\n\n💚 Kaydet, sevdiklerine gönder.\n\n#tevekkül #emanet #dürüstlük #kulhakkı #hadis #hadisişerif #kıssa #islam #imsakiye",
  segments: [
    { title: ['BİN DİNARI', 'DENİZE ATTI'], scene: 'hook', zoom: .03,
      text: 'Borcunu ödemek için bin dinarı denize atan bir adam düşün. Peygamberimiz, İsrâiloğullarından böyle birini anlattı.' },
    { title: ['ŞAHİT OLARAK', 'ALLAH YETER'], scene: 'loan',
      text: 'Adam birinden bin dinar borç istedi. Alacaklı: Şahit getir, dedi. Adam: Şahit olarak Allah yeter, dedi. Kefil getir. Kefil olarak Allah yeter. Alacaklı: Doğru söyledin, dedi ve parayı verdi.' },
    { title: ['DÖNÜŞ İÇİN', 'GEMİ YOK'], scene: 'noship',
      text: 'Borçlu denize açıldı, işini gördü. Ödeme günü yaklaştı ama dönmek için bir gemi bulamadı.' },
    { title: ['BİR ODUN', 'PARÇASI'], scene: 'carve',
      text: "Bir odun parçası alıp içini oydu. Bin dinarı ve bir mektubu içine koyup kapattı. Allah'ım, bunu sana emanet ediyorum, dedi ve denize attı." },
    { title: ['DALGALAR', 'GETİRDİ'], scene: 'waves',
      text: 'Alacaklı o gün sahile çıkıp gemi bekledi. Gemi gelmedi ama dalgalar bir odun getirdi. Yakacak olur diye evine götürdü.' },
    { title: ['ODUNUN', 'İÇİNDEN'], scene: 'open',
      text: 'Odunu kırınca içinden bin dinar ve bir mektup çıktı.' },
    { title: ['ALLAH', 'ULAŞTIRDI'], scene: 'meet',
      text: 'Sonra borçlu, yanında yine bin dinarla çıkageldi. Alacaklı dedi ki: Allah, odunun içinde gönderdiğini bana ulaştırdı. Paran sende kalsın.' },
    { title: ["ALLAH'A EMANET", 'ZAYİ OLMAZ'], scene: 'outro', zoom: .015,
      text: "Allah'a emanet edilen zayi olmaz. Bu kıssayı sevdiklerine gönder." },
  ],
  scenes: {
    hook(lt, len, t) {
      let s = shore(t, { dawn: 0, night: 1 });
      s = rect(0, 0, W, GROUND_Y, 'url(#skyNight)') + stars(t, { n: 60, y0: 380, y1: 800 }) + moon(820, 480, 40) + seaSurface(t, 860, { amp: 16 });
      s += circ(540, 940, 380, 'url(#glowGold)', `opacity="${f((.35 + .1 * Math.sin(t * 2)) * 100) / 100}"`);
      s += logWood(540, 940 + Math.sin(t * 1.4) * 12, { s: 1.25, r: Math.sin(t * 1.1) * 5, open: .35, t, glow: .9 });
      s += seaSurface(t + 1.3, 1010, { amp: 12, col: '#0B302A', col2: '#0F4038' });
      return s;
    },
    loan(lt, len, t, seg) {
      const base = t - lt, tA = wt(seg.idx, 'allah') - base, tA2 = wt(seg.idx, 'allah', 1) - base, tV = wt(seg.idx, 'verdi') - base, tS = wt(seg.idx, 'şahit') - base, tK = wt(seg.idx, 'kefil') - base;
      let s = nightTown(t, { day: 1 });
      const gk = Math.max(prog(lt, tA - .2, tA + .8) * (1 - prog(lt, tK - .3, tK)), prog(lt, tA2 - .2, tA2 + .8));
      if (gk > 0) s += rays(540, 420, t, gk, 12, 900, '#FFE6AE') + circ(540, 520, 260, 'url(#glowGold)', `opacity="${f(gk * .45 * 100) / 100}"`);
      const talkL = (lt > tS - .2 && lt < tA - .2) || (lt > tK - .2 && lt < tA2 - .2);
      s += figure({ x: 360, y: FLOOR, s: 1.2, dir: 1, t, pose: talkL ? 'point' : lt > tV ? 'offer' : 'stand', holding: lt < tV ? 'pouch' : null, ...LENDER });
      s += figure({ x: 720, y: FLOOR, s: 1.2, dir: -1, t, pose: lt > tA - .2 && lt < tV ? 'dua' : lt > tV + .8 ? 'hold' : 'stand', holding: lt > tV + .8 ? 'pouch' : null, ...BORROWER });
      const ck = prog(lt, tV, tV + .8);
      if (ck > 0 && ck < 1) s += coins(lerp(440, 640, ck), FLOOR - 170 - Math.sin(ck * Math.PI) * 80, 3, t);
      return s;
    },
    noship(lt, len, t, seg) {
      const base = t - lt, tY = wt(seg.idx, 'ödeme') - base;
      let s = shore(t, { dawn: lerp(1, .55, prog(lt, 0, len)) });
      // a ship sails away on the horizon at the start
      const sk = prog(lt, 0, tY + 1, ease.lin);
      s += ship(lerp(760, 1250, sk), 880, t, { s: .32 });
      s += seaSurface(t + 2, 930, { amp: 8, col: '#1E4F48', col2: '#2C6A5C' }).replace(/^/, '');
      s += path(`M-40 1030 Q480 1060 660 ${GROUND_Y} L-40 ${GROUND_Y}Z`, '#C9A877');
      s += figure({ x: 320, y: FLOOR, s: 1.2, dir: 1, t, pose: lt > tY ? 'point' : 'stand', ...BORROWER });
      return s;
    },
    carve(lt, len, t, seg) {
      const base = t - lt, tO = wt(seg.idx, 'oydu') - base, tK = wt(seg.idx, 'koyup') - base, tC = wt(seg.idx, 'kapattı') - base, tE = wt(seg.idx, 'emanet') - base, tT = wt(seg.idx, 'attı') - base;
      let s = shore(t, { dawn: .45 });
      const open = lt < tO ? 0 : lt < tC ? .7 * prog(lt, tO - .3, tO + .5) : .7 * (1 - prog(lt, tC - .2, tC + .4));
      const throwK = prog(lt, tT - .3, tT + 1.0, ease.out);
      const lx = lerp(330, 760, throwK), ly = lerp(FLOOR - 50, 930, throwK) - Math.sin(throwK * Math.PI) * 220;
      s += figure({ x: 200, y: FLOOR, s: 1.15, dir: 1, t, sit: lt < tE - .3, pose: lt > tE - .3 && lt < tT - .3 ? 'dua' : lt >= tT - .3 ? 'offer' : 'hold', ...BORROWER });
      s += logWood(lx, ly + (throwK >= 1 ? Math.sin(t * 1.4) * 8 : 0), { s: .62, r: throwK * 20, open, t, glow: prog(lt, tE - .2, tE + .6) * .6 });
      if (lt > tK - .2 && lt < tC) s += coins(330, FLOOR - 150 + prog(lt, tK, tC - .2) * 80, 3, t, 1 - prog(lt, tC - .4, tC));
      if (throwK >= 1) s += seaSurface(t + 1.3, 980, { amp: 8, col: '#1E4F48', col2: '#2C6A5C' }).replace(/^/, '') + path(`M-40 1030 Q480 1060 660 ${GROUND_Y} L-40 ${GROUND_Y}Z`, '#C9A877');
      return s;
    },
    waves(lt, len, t, seg) {
      const base = t - lt, tD = wt(seg.idx, 'dalgalar') - base, tE = wt(seg.idx, 'evine') - base, tY = wt(seg.idx, 'yakacak') - base;
      let s = shore(t, { dawn: .8, sandRight: true });
      const dk = prog(lt, tD - .8, tD + 2.2, ease.out);
      const picked = lt > tY - .2;
      const walk = prog(lt, tE - .2, len + .4, ease.lin);
      const mx = lerp(760, 1180, walk);
      if (!picked) s += logWood(lerp(120, 560, dk), lerp(930, 1080, dk) + Math.sin(t * 1.4) * 8 * (1 - dk), { s: .5, r: Math.sin(t) * 6 * (1 - dk) });
      s += figure({ x: mx, y: FLOOR, s: 1.15, dir: walk > 0 ? 1 : -1, t, walk: walk > 0 && walk < 1 ? 1 : 0, pose: lt > tD && lt < tY - .2 ? 'point' : picked ? 'hold' : 'stand', ...LENDER });
      if (picked) s += logWood(mx + (walk > 0 ? 10 : -10), FLOOR - 150, { s: .38 });
      return s;
    },
    open(lt, len, t, seg) {
      const tK = wt(seg.idx, 'kırınca') - (t - lt);
      let s = warmRoom(t, 0, { window: true, dawnAt: 0 });
      const ok = prog(lt, tK - .1, tK + .9, ease.back);
      s += figure({ x: 300, y: FLOOR, s: 1.2, dir: 1, t, pose: lt > tK + .6 ? 'joy' : 'hold', ...LENDER });
      s += logWood(640, FLOOR - 50, { s: .9, open: ok, t, glow: ok * .8 });
      return s;
    },
    meet(lt, len, t, seg) {
      const base = t - lt, tC = wt(seg.idx, 'çıkageldi') - base, tU = wt(seg.idx, 'ulaştırdı') - base, tP = wt(seg.idx, 'paran') - base;
      let s = nightTown(t, { day: 1 });
      const ak = prog(lt, 0, tC + .6, ease.out);
      s += figure({ x: 330, y: FLOOR, s: 1.2, dir: 1, t, pose: lt > tP - .2 ? 'stop' : lt > tU - .5 ? 'point' : 'stand', ...LENDER });
      s += figure({ x: lerp(1160, 740, ak), y: FLOOR, s: 1.2, dir: -1, t, walk: ak < 1 ? 1 : 0, pose: ak >= 1 ? 'offer' : 'stand', holding: 'pouch', ...BORROWER });
      const gk = prog(lt, tU - .3, tU + 1);
      if (gk > 0) s += rays(540, 420, t, gk, 12, 900, '#FFE6AE');
      return s;
    },
    outro(lt, len, t) {
      let s = rect(0, 0, W, GROUND_Y, '#061A15') + stars(t, { n: 50, y0: 380, y1: 1100, seed: 41, o: .8 }) + rays(540, 760, t, .8, 16, 900);
      s += lantern(150, 520, 1, t, 0) + lantern(930, 560, 1, t, 1.3);
      s += mihrabGlow(t, 540, FLOOR + 10, 560, 700);
      s += g(seaSurface(t, 960, { amp: 10 }), {}).replace(/^/, '');
      s += logWood(540, 990 + Math.sin(t * 1.4) * 8, { s: .55, r: Math.sin(t) * 4, glow: .7 });
      return s;
    },
  },
};
STORY.segments.forEach((s, i) => s.idx = i);
window.STORY = STORY;
