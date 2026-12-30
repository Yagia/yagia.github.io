// Miraç'ta verilen 3 hediye — beş vakit namaz, Bakara'nın son âyetleri, şirk koşmayanların büyük günahlarının bağışlanması
// (Müslim, Îmân 279 / 173). "Bakara'nın sonundan iki âyeti geceleyin okuyana bunlar yeter": Buhârî, Fezâilü'l-Kur'ân 10;
// Müslim, Müsâfirîn 255. The Prophet is never drawn: he is a light (orb).
const AMENE = ['آمَنَ الرَّسُولُ بِمَا أُنْزِلَ', 'إِلَيْهِ مِنْ رَبِّهِ'];
const NAMAZCI = { robe: '#3F6E5C', wrap: P.cream, beardCol: '#2A211A' };

function kaaba(x, y, s = 1) {
  return g(path('M-110 0 L-110 -200 L60 -200 L60 0Z', '#151515') + path('M60 0 L60 -200 L130 -228 L130 -28Z', '#0B0B0B') +
    path('M-110 -200 L60 -200 L130 -228 L-40 -228Z', '#242424') + rect(-110, -162, 170, 18, P.gold) +
    path('M60 -162 L130 -190 L130 -172 L60 -144Z', P.goldD) + rect(-34, -128, 46, 88, P.goldD, 4, 'opacity=".7"'), { x, y, s });
}
function domeMosque(x, y, s = 1, { col = '#2E4A3E', dome = '#9AA8A4' } = {}) {
  return g(rect(-150, -160, 300, 160, col) + rect(-162, -176, 324, 18, shade(col, 14)) +
    path('M-92 -176 Q-92 -300 0 -312 Q92 -300 92 -176Z', dome) + path('M-60 -200 Q-50 -280 0 -292', 'none', 'stroke="#fff" stroke-width="5" opacity=".25"') +
    rect(-4, -352, 8, 44, P.gold) + circ(0, -358, 10, P.gold) + [-100, -40, 40, 100].map(xx => path(archPath(xx, -30, 36, 84), 'rgba(255,214,140,.75)')).join(''), { x, y, s });
}
function giftBox(x, y, s = 1, t = 0, { open = 0, o = 1, glow = 1 } = {}) {
  const lid = open * 70;
  return g((glow ? circ(0, -70, 150, 'url(#glowGold)', `opacity="${f(glow * (.45 + .1 * Math.sin(t * 3)) * 100) / 100}"`) : '') +
    rect(-70, -100, 140, 100, '#1F5A46', 8, `stroke="${P.gold}" stroke-width="4"`) + rect(-12, -100, 24, 100, P.gold2) +
    g(rect(-80, -26, 160, 28, '#236650', 8, `stroke="${P.gold}" stroke-width="4"`) + rect(-12, -26, 24, 28, P.gold2) +
      path('M0 -26 Q-50 -70 -40 -34 Q-30 -20 0 -26 Q30 -20 40 -34 Q50 -70 0 -26Z', P.gold2), { y: -100 - lid, r: -open * 14 }), { x, y, s, o });
}
function mushaf(x, y, s = 1, t = 0, glow = .5) {
  const lines = k => [0, 1, 2, 3].map(i => line(k * 20, -150 + i * 26, k * 96, -150 + i * 26, P.goldD, 4, 'opacity=".7"')).join('');
  return g(circ(0, -120, 200, 'url(#glowGold)', `opacity="${f(glow * (.8 + .2 * Math.sin(t * 2)) * 100) / 100}"`) +
    path('M-120 -40 L0 -10 L120 -40 L120 -10 L0 20 L-120 -10Z', '#5A3A22') + path('M0 -10 L-110 0 M0 -10 L110 0', 'none', 'stroke="#3A2414" stroke-width="10"') +
    path('M0 -40 Q-60 -70 -110 -60 L-110 -180 Q-60 -190 0 -160Z', '#F4E9D2') + path('M0 -40 Q60 -70 110 -60 L110 -180 Q60 -190 0 -160Z', '#EFE2C6') +
    g(lines(1), {}) + g(lines(1), { sx: -1 }) + line(0, -160, 0, -40, P.goldD, 3), { x, y, s });
}
// light trail of the orb: dots along a sampled path up to progress k
function trail(fn, k, n = 40) {
  let s = '';
  for (let i = 0; i < n; i++) { const u = i / n * k; const [x, y] = fn(u); s += circ(x, y, 4 + 6 * (i / n), P.gold2, `opacity="${f((.15 + .5 * i / n) * 100) / 100}"`); }
  return s;
}
function timesRow(on, y, t) {
  const L = ['SABAH', 'ÖĞLE', 'İKİNDİ', 'AKŞAM', 'YATSI'];
  return L.map((w, i) => { const x = 140 + i * 200, lit = i < on; return g(path(archPath(0, 0, 150, 190), lit ? '#2B5A46' : '#123226', `stroke="${lit ? P.gold2 : P.goldD}" stroke-width="4"`) +
    (lit ? circ(0, -95, 90, 'url(#glowGold)', 'opacity=".5"') : '') + svgText(loc(w), 0, -30, { size: 28, col: lit ? P.gold2 : '#6E8A7E', weight: 900 }) +
    (i === 0 ? sun(0, -110, 18, lit ? 1 : .3) : i < 3 ? sun(0, -110, 22, lit ? 1 : .3) : moon(0, -110, 20, lit ? 1 : .3)), { x, y, s: lit ? 1 + .04 * Math.sin(t * 4 + i) : .94 }); }).join('');
}

const STORY = {
  id: 'mirac-hediye',
  label: 'HADİS-İ ŞERİF · MİRAÇ',
  source: "MÜSLİM, ÎMÂN 279 · BUHÂRÎ, FEZÂİLÜ'L-KUR'ÂN 10",
  caption: "Miraç gecesi Peygamberimize (s.a.v.) üç hediye verildi 🌙 Üçünü de biliyor muydun?\n\n1️⃣ Beş vakit namaz\n2️⃣ Bakara sûresinin son âyetleri\n3️⃣ Ümmetinden Allah'a hiçbir şeyi ortak koşmadan ölenlerin büyük günahlarının bağışlanacağı müjdesi\n📖 Müslim, Îmân 279\n\nPeygamberimiz buyurdu: “Bakara sûresinin sonundan iki âyeti geceleyin okuyan kimseye bunlar yeter.” (Buhârî, Fezâilü'l-Kur'ân 10; Müslim, Müsâfirîn 255)\n\nآمَنَ الرَّسُولُ بِمَا أُنْزِلَ إِلَيْهِ مِنْ رَبِّهِ\nÂmenerrasûlü bimâ ünzile ileyhi min rabbihî… (Bakara 285-286)\n\n🌙 Miraç Kandili yaklaşırken bu geceden başla: yatmadan önce Âmenerrasûlü'yü oku. 💚 Kaydet, sevdiklerine gönder.\n\n#miraç #miraçkandili #amenerrasulu #bakara #namaz #hadis #kandil #islam #imsakiye",
  segments: [
    { title: ['MİRAÇ GECESİ', '3 HEDİYE'], scene: 'hook', zoom: .03,
      text: 'Miraç gecesi Peygamberimize üç hediye verildi. Biri, her gece yatmadan önce okuyabileceğin iki âyet. Üçünü de biliyor musun?' },
    { title: ['MEKKE’DEN', 'GÖKLERE'], scene: 'isra', frame: 'arch',
      text: "Peygamberimiz bir gece Mescid-i Haram'dan Mescid-i Aksâ'ya götürüldü. Oradan da göklere yükseltildi. Bu yolculuğa Miraç diyoruz." },
    { title: ['1 · BEŞ VAKİT', 'NAMAZ'], scene: 'namaz',
      text: 'Birinci hediye: Beş vakit namaz. Her gün beş kere, Rabbinin huzuruna çıkma fırsatı.' },
    { title: ['2 · BAKARA’NIN', 'SON ÂYETLERİ'], scene: 'bakara', frame: 'arch',
      text: 'İkinci hediye: Bakara sûresinin son âyetleri. Âmenerrasûlü ile başlayan bu iki âyet için Peygamberimiz buyurdu: Kim bunları geceleyin okursa, ona yeter.' },
    { title: ['3 · BÜYÜK', 'BİR MÜJDE'], scene: 'mujde',
      text: "Üçüncü hediye: Ümmetinden, Allah'a hiçbir şeyi ortak koşmadan ölenlerin büyük günahlarının bağışlanacağı müjdesi." },
    { title: ['BU GECE', 'ÂMENERRASÛLÜ’YÜ OKU'], scene: 'outro', zoom: .015,
      text: "Miraç Kandili yaklaşırken bu geceden başla. Yatmadan önce Âmenerrasûlü'yü oku, sevdiklerine de gönder." },
  ],
  scenes: {
    hook(lt, len, t) {
      let s = rect(0, 0, W, GROUND_Y, '#061A15') + stars(t, { n: 70, y0: 360, y1: 1150, seed: 61, o: .9 }) + rays(540, 640, t, .8, 16, 900);
      s += g(circ(0, 0, 220, 'url(#glowGold)', 'opacity=".5"') + orb(0, 0, t, { r: 22 }), { x: 540, y: 560 + Math.sin(t * 1.2) * 8 });
      [250, 540, 830].forEach((x, i) => { const k = prog(lt, .5 + i * .45, 1.1 + i * .45); s += giftBox(x, FLOOR - 40, 1.05, t + i, { o: k, glow: k }) + listBadge(i + 1, 3, x, FLOOR - 270, k, t); });
      return s;
    },
    isra(lt, len, t, seg) {
      const base = t - lt, tA = wt(seg.idx, 'aksâ') - base, tG = wt(seg.idx, 'göklere') - base;
      let s = rect(0, 0, W, GROUND_Y, 'url(#skyNight)') + stars(t, { n: 80, y0: 360, y1: 900, seed: 62 }) + moon(860, 470, 34);
      s += mountains(t, { y: 1100, seed: 6, color: P.bg2, amp: 140, rimO: .3 });
      s += kaaba(220, FLOOR - 20, .9) + domeMosque(830, FLOOR - 20, .85);
      s += rect(0, FLOOR - 24, W, GROUND_Y - FLOOR + 24, '#0E2A20');
      const arc = u => [lerp(230, 830, u), FLOOR - 260 - Math.sin(u * Math.PI) * 330];
      const up = u => [830, lerp(FLOOR - 420, 300, u)];
      const k1 = prog(lt, .4, tA + .3), k2 = prog(lt, tG - .3, tG + 1.6, ease.in);
      s += trail(arc, k1);
      if (k2 > 0) s += trail(up, k2) + rect(818, lerp(FLOOR - 420, 300, k2), 24, (FLOOR - 420) - lerp(FLOOR - 420, 300, k2), P.gold2, 12, 'opacity=".18"');
      const [ox, oy] = k2 > 0 ? up(k2) : k1 >= 1 ? [830, FLOOR - 340 - Math.min(80, (lt - tA - .3) * 60)] : arc(k1);
      s += orb(ox, oy, t, { r: 16 });
      return s;
    },
    namaz(lt, len, t, seg) {
      const tB = wt(seg.idx, 'beş') - (t - lt), tF = wt(seg.idx, 'her') - (t - lt);
      let s = mosqueHall(t) + listBadge(1, 3, 540, 470, prog(lt, 0, .5), t);
      const on = clamp(Math.floor((lt - tB) / .35) + 1, 0, 5);
      s += timesRow(lt > tB - .1 ? on : 0, 790, t);
      for (let i = 0; i < 4; i++) s += figure({ x: 210 + i * 220, y: FLOOR, s: 1.05, dir: 1, t: t + i * .4, pose: lt > tF ? 'dua' : 'hold', ...MEN[i % 3], ...(i === 3 ? NAMAZCI : {}) });
      return s;
    },
    bakara(lt, len, t, seg) {
      const base = t - lt, tAm = wt(seg.idx, 'âmenerrasûlü') - base, tK = wt(seg.idx, 'kim') - base, tY = wt(seg.idx, 'yeter') - base;
      const night = prog(lt, tK - .4, tK + .6);
      let s = rect(0, 0, W, GROUND_Y, '#081F19') + stars(t, { n: 60, y0: 380, y1: 1100, seed: 63, o: .5 + .5 * night }) + moon(840, 470, 36, night);
      s += listBadge(2, 3, 540, 470, prog(lt, 0, .5), t);
      s += g(mushaf(540, FLOOR - 40, 1.6, t, .3 + .5 * prog(lt, tAm - .3, tAm + .8)), { o: 1 - night * .85 });
      s += arabicLines(AMENE, 540, 690, { size: 54, gap: 84, o: prog(lt, tAm - .3, tAm + .6) * (1 - night * .25) });
      if (night > 0) s += g(bedSide(540, FLOOR, t, { s: 1.25 }), { o: night }) + shieldDome(540, FLOOR - 10, 320, 300, t, prog(lt, tY - .3, tY + .7));
      return s;
    },
    mujde(lt, len, t, seg) {
      const base = t - lt, tB = wt(seg.idx, 'büyük') - base, tBg = wt(seg.idx, 'bağışlanacağı') - base;
      let s = rect(0, 0, W, GROUND_Y, '#061A15') + stars(t, { n: 60, y0: 380, y1: 1100, seed: 64, o: .8 }) + rays(540, 640, t, prog(lt, tBg - .3, tBg + 1.2), 16, 900);
      s += mihrabGlow(t, 540, FLOOR + 10, 520, 740, .5 + .5 * prog(lt, tBg, tBg + 1));
      s += listBadge(3, 3, 540, 470, prog(lt, 0, .5), t);
      const dis = prog(lt, tBg - .1, tBg + 1.8);
      s += smoke(540, FLOOR - 300, t, .08 + dis * .9, { col: '#020807', n: 18, spread: 300, o: (.55 + .45 * prog(lt, tB - .4, tB + .3)) * (1 - dis) });
      s += figure({ x: 540, y: FLOOR, s: 1.35, dir: 1, t, sit: true, pose: 'dua', ...NAMAZCI });
      s += circ(540, FLOOR - 150, 160, 'url(#glowGold)', `opacity="${f(dis * (.5 + .15 * Math.sin(t * 3)) * 100) / 100}"`);
      return s;
    },
    outro(lt, len, t) {
      return outroNight(t, { seed: 65, prop: arabicLines(AMENE, 540, 800, { size: 46, gap: 74 }) + g(moon(0, 0, 34), { x: 540, y: 1000 }) });
    },
  },
};
STORY.segments.forEach((s, i) => s.idx = i);
window.STORY = STORY;
