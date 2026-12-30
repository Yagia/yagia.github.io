// Cuma günü 5 sünnet (list format) — gusül + erken gitmek: Buhârî, Cum'a 4 (881); güzel koku + sessizce hutbe:
// Buhârî, Cum'a 6, 19 (883, Selmân); Kehf: Hâkim, Müstedrek / Beyhakî (Ebû Saîd); salavat: Ebû Dâvûd, Salât 207 (1047,
// Evs b. Evs); duanın kabul saati: Buhârî, Cum'a 37 / Müslim, Cum'a 13 (852). The Prophet is never drawn.
const CEMAAT = { robe: '#3F6E5C', wrap: P.cream, beardCol: '#2A211A' };
const SALAVAT = ['اللّٰهُمَّ صَلِّ عَلَى مُحَمَّدٍ'];

function mosqueFront(x, y, s = 1, t = 0, { lit = .6 } = {}) {
  return g(rect(-260, -220, 520, 220, '#E6D6B4') + rect(-270, -234, 540, 18, '#C9B48E') +
    path('M-150 -234 Q-150 -420 0 -440 Q150 -420 150 -234Z', '#3F7A62') + path('M-110 -260 Q-100 -390 0 -404', 'none', 'stroke="#fff" stroke-width="6" opacity=".2"') +
    rect(-4, -480, 8, 44, P.gold) + circ(0, -488, 10, P.gold) +
    rect(300, -520, 50, 520, '#E6D6B4') + rect(292, -400, 66, 16, '#C9B48E') + path('M300 -520 L325 -600 L350 -520Z', '#3F7A62') + circ(325, -606, 7, P.gold) +
    path(archPath(0, 0, 110, 170), '#2A1C10') + [-180, 180].map(xx => path(archPath(xx, -60, 60, 100), `rgba(255,214,140,${lit})`)).join(''), { x, y, s });
}
function perfume(x, y, s = 1, t = 0, o = 1) {
  let sw = '';
  for (let i = 0; i < 3; i++) { const ph = (t * .5 + i / 3) % 1; sw += path(`M0 ${-90 - ph * 140} q${20 + i * 6} -20 0 -40 q-20 -20 0 -40`, 'none', `stroke="${P.gold2}" stroke-width="4" stroke-linecap="round" opacity="${f((1 - ph) * .7 * 100) / 100}"`); }
  return g(sw + path('M-30 0 Q-40 -50 -20 -70 L20 -70 Q40 -50 30 0Z', '#7AB8A8', `stroke="${P.gold}" stroke-width="3"`) + rect(-10, -92, 20, 22, P.gold, 4) + circ(0, -98, 10, P.goldD), { x, y, s, o });
}
function minbar(x, y, s = 1) {
  let st = '';
  for (let i = 0; i < 6; i++) st += rect(-40 + i * 30, -30 - i * 30, 30, 30 + i * 30, '#7A5230', 0, 'stroke="#4A3020" stroke-width="2"');
  return g(st + rect(140, -360, 16, 360, '#5A3A22') + path('M110 -360 L190 -360 L150 -430Z', '#3F7A62'), { x, y, s });
}
function weekRow(k, y, t) {
  const D = ['CUMA', 'CMT', 'PAZ', 'PZT', 'SAL', 'ÇAR', 'PER', 'CUMA'];
  let s = line(120, y, lerp(120, 960, k), y, P.gold2, 10, `opacity=".85"`) + line(120, y, lerp(120, 960, k), y, P.gold2, 30, `opacity=".2"`);
  D.forEach((d, i) => { const x = 120 + i * 120, on = k >= i / 7 - .01; s += circ(x, y, on ? 22 : 16, on ? P.gold2 : '#1F3A30', `stroke="${P.gold}" stroke-width="3"`) + svgText(loc(d), x, y + 58, { size: 24, col: on ? P.gold2 : '#6E8A7E', weight: 900 }); });
  return s;
}
function hourglass(x, y, s = 1, t = 0) {
  const k = (t * .15) % 1;
  return g(rect(-80, -230, 160, 16, '#7A5230', 6) + rect(-80, -14, 160, 16, '#7A5230', 6) +
    path('M-60 -214 L60 -214 L8 -110 L60 -14 L-60 -14 L-8 -110Z', 'rgba(220,240,240,.25)', `stroke="${P.cream2}" stroke-width="3"`) +
    path(`M${-50 * (1 - k)} -${214 - 90 * k} L${50 * (1 - k)} -${214 - 90 * k} L0 -116Z`, P.gold2) + path(`M-${44 * k + 6} -14 L${44 * k + 6} -14 L0 ${-14 - 60 * k}Z`, P.gold2) + line(0, -110, 0, -20, P.gold2, 3), { x, y, s });
}

const STORY = {
  id: 'cuma-sunnetleri',
  label: 'CUMA SÜNNETLERİ',
  source: 'BUHÂRÎ · EBÛ DÂVÛD · HÂKİM (KAYNAKLAR AÇIKLAMADA)',
  caption: "Cuma günü 5 sünnet 🕌 Kaçını yapıyorsun?\n\n1️⃣ Gusül al, erken git: Cuma günü gusledip ilk saatte camiye giden, bir deve kurban etmiş gibi sevap kazanır. (Buhârî, Cum'a 4)\n2️⃣ Güzel koku sür, hutbeyi sessizce dinle: Böyle yapanın iki cuma arasındaki günahları bağışlanır. (Buhârî, Cum'a 6, 19)\n3️⃣ Kehf sûresini oku: Cuma günü Kehf sûresini okuyana iki cuma arasında bir nur parlar. (Hâkim, Müstedrek; Beyhakî)\n4️⃣ Bol salavat getir: “O gün bana çokça salavat getirin; salavatınız bana sunulur.” (Ebû Dâvûd, Salât 207)\n5️⃣ Duayı bırakma: Cuma gününde bir saat vardır; Müslüman kul namazda iken o saate denk gelip Allah'tan bir hayır isterse, Allah onu mutlaka verir. (Buhârî, Cum'a 37; Müslim, Cum'a 13)\n\n💬 Yorumlara kaçını yaptığını yaz. 💚 Hayırlı cumalar; kaydet, sevdiklerine gönder.\n\n#cuma #hayırlıcumalar #cumasünnetleri #sünnet #kehf #salavat #hadis #islam #imsakiye",
  segments: [
    { title: ['CUMA GÜNÜ', '5 SÜNNET'], scene: 'hook', zoom: .03,
      text: 'Cuma, haftanın en faziletli günü. Peygamberimizin bu güne özel beş tavsiyesi var. Sen kaçını yapıyorsun?' },
    { title: ['1 · GUSÜL AL,', 'ERKEN GİT'], scene: 's1', frame: 'arch',
      text: 'Bir: Gusül abdesti al ve camiye erken git. Peygamberimiz buyurdu: İlk saatte giden, bir deve kurban etmiş gibi sevap kazanır.' },
    { title: ['2 · GÜZEL KOKU', 'SÜR'], scene: 's2', frame: 'arch',
      text: 'İki: Güzel kokunu sür ve hutbeyi sessizce dinle. Böyle yapanın, iki cuma arasındaki günahları bağışlanır.' },
    { title: ['3 · KEHF SÛRESİNİ', 'OKU'], scene: 's3',
      text: 'Üç: Kehf sûresini oku. Bir hadiste, cuma günü onu okuyana, iki cuma arasında bir nur parlayacağı haber verilir.' },
    { title: ['4 · BOL BOL', 'SALAVAT GETİR'], scene: 's4', frame: 'arch',
      text: 'Dört: Bol bol salavat getir. Peygamberimiz buyurdu: O gün bana çokça salavat getirin. Salavatınız bana sunulur.' },
    { title: ['5 · O SAATİ', 'KAÇIRMA'], scene: 's5',
      text: "Beş: Duayı bırakma. Cuma gününde öyle bir saat var ki, namazda iken o saate denk gelip Allah'tan hayır isteyene, Allah mutlaka verir." },
    { title: ['BU CUMA', 'BAŞLA'], scene: 'outro', zoom: .015,
      text: 'Bu cuma beşini de dene. Yorumlara kaçını yaptığını yaz, sevdiklerine gönder.' },
  ],
  scenes: {
    hook(lt, len, t) {
      let s = `<rect x="0" y="0" width="${W}" height="${GROUND_Y}" fill="url(#skyDawn)"/>` + sun(820, 560, 50);
      s += mosqueFront(500, FLOOR - 10, 1, t) + rect(0, FLOOR - 14, W, GROUND_Y - FLOOR + 14, '#B08E62');
      for (let i = 0; i < 5; i++) s += listBadge(i + 1, 5, 140 + i * 200, 500, prog(lt, .4 + i * .3, .9 + i * .3), t);
      return s;
    },
    s1(lt, len, t, seg) {
      const base = t - lt, tE = wt(seg.idx, 'camiye') - base, tD = wt(seg.idx, 'deve') - base;
      let s = `<rect x="0" y="0" width="${W}" height="${GROUND_Y}" fill="url(#skyDawn)"/>` + sun(840, 640, 40);
      s += mosqueFront(820, FLOOR - 10, .7, t) + rect(0, FLOOR - 14, W, GROUND_Y - FLOOR + 14, '#B08E62') + listBadge(1, 5, 540, 480, prog(lt, 0, .5), t);
      const walk = prog(lt, tE - .2, tE + 2.2, ease.lin);
      s += figure({ x: lerp(220, 560, walk), y: FLOOR, s: 1.25, dir: 1, t, walk: walk > 0 && walk < 1 ? 1 : 0, pose: walk === 0 ? 'hold' : 'stand', ...CEMAAT });
      if (walk === 0) for (let i = 0; i < 5; i++) { const ph = (t * 1.2 + i / 5) % 1; s += path('M0 -14 Q9 0 0 8 Q-9 0 0 -14Z', '#9AD0E0', `transform="translate(${f(170 + i * 24)} ${f(FLOOR - 260 + ph * 120)})" opacity="${f((1 - ph) * 100) / 100}"`); }
      if (lt > tD - .3) s += g(camel(0, 0, 1.1, t) + svgText(loc('1. SAAT'), 0, -190, { size: 40, col: P.gold2, weight: 900 }), { x: 300, y: 860, o: prog(lt, tD - .3, tD + .3) });
      return s;
    },
    s2(lt, len, t, seg) {
      const base = t - lt, tH = wt(seg.idx, 'hutbeyi') - base, tB = wt(seg.idx, 'bağışlanır') - base;
      const inside = prog(lt, tH - .4, tH + .3);
      let s = mosqueHall(t) + listBadge(2, 5, 540, 480, prog(lt, 0, .5), t);
      if (inside < 1) s += g(perfume(540, 900, 1.6, t), { o: 1 - inside });
      if (inside > 0) {
        s += g(minbar(820, FLOOR, 1), { o: inside });
        for (let i = 0; i < 3; i++) s += figure({ x: 200 + i * 190, y: FLOOR, s: 1.05, dir: 1, sit: true, t: t + i, pose: 'hold', ...(i === 1 ? CEMAAT : MEN[i]), op: inside });
      }
      if (lt > tB - .3) s += circ(400, FLOOR - 120, 260, 'url(#glowGold)', `opacity="${f(prog(lt, tB - .3, tB + .6) * .55 * 100) / 100}"`);
      return s;
    },
    s3(lt, len, t, seg) {
      const base = t - lt, tN = wt(seg.idx, 'nur') - base, tI = wt(seg.idx, 'iki') - base;
      let s = rect(0, 0, W, GROUND_Y, '#081F19') + stars(t, { n: 50, y0: 380, y1: 1100, seed: 101, o: .6 }) + listBadge(3, 5, 540, 480, prog(lt, 0, .5), t);
      s += arabicLines(['سُورَةُ الْكَهْفِ'], 540, 680, { size: 70, o: prog(lt, .4, 1.2) });
      s += weekRow(prog(lt, tI - .2, tN + 1.2), 880, t);
      s += g(path('M-120 -40 L0 -10 L120 -40 L120 -10 L0 20 L-120 -10Z', '#5A3A22') + path('M0 -40 Q-60 -70 -110 -60 L-110 -160 Q-60 -170 0 -140Z', '#F4E9D2') + path('M0 -40 Q60 -70 110 -60 L110 -160 Q60 -170 0 -140Z', '#EFE2C6'), { x: 540, y: FLOOR - 10, s: .9 });
      return s;
    },
    s4(lt, len, t, seg) {
      const base = t - lt, tC = wt(seg.idx, 'çokça') - base, tS = wt(seg.idx, 'sunulur') - base;
      let s = rect(0, 0, W, GROUND_Y, '#061A15') + stars(t, { n: 60, y0: 380, y1: 1100, seed: 102, o: .8 }) + mihrabGlow(t, 540, FLOOR + 10, 520, 740, .7) + listBadge(4, 5, 540, 480, prog(lt, 0, .5), t);
      s += arabicLines(SALAVAT, 540, 680, { size: 52, o: prog(lt, .3, 1.1) });
      s += figure({ x: 540, y: FLOOR, s: 1.3, dir: 1, sit: true, t, pose: 'dua', ...CEMAAT });
      const n = clamp(Math.floor((lt - tC) * 6), 0, 99);
      if (lt > tC - .2) s += svgText('×' + n, 820, 820, { size: 56, col: P.gold2, weight: 900, o: prog(lt, tC - .2, tC + .3) });
      if (lt > tS - .3) for (let i = 0; i < 6; i++) { const ph = (t * .5 + i / 6) % 1; s += circ(540 + Math.sin(i * 2.1) * 80, lerp(FLOOR - 200, 420, ph), 6, P.gold2, `opacity="${f((1 - ph) * prog(lt, tS - .3, tS + .5) * 100) / 100}"`); }
      return s;
    },
    s5(lt, len, t, seg) {
      const base = t - lt, tS = wt(seg.idx, 'saat') - base, tM = wt(seg.idx, 'mutlaka') - base;
      let s = rect(0, 0, W, GROUND_Y, '#081F19') + stars(t, { n: 50, y0: 380, y1: 1100, seed: 103, o: .7 }) + mihrabGlow(t, 420, FLOOR + 10, 420, 640, .45) + lantern(150, 520, .8, t) + lantern(940, 540, .8, t, 1.2) + listBadge(5, 5, 540, 480, prog(lt, 0, .5), t);
      s += g(hourglass(0, 0, 1, t), { x: 800, y: 980, o: prog(lt, tS - .3, tS + .4) });
      s += figure({ x: 420, y: FLOOR, s: 1.35, dir: 1, sit: true, t, pose: 'dua', ...CEMAAT });
      if (lt > tM - .4) s += circ(420, FLOOR - 160, 220, 'url(#glowGold)', `opacity="${f(prog(lt, tM - .4, tM + .5) * (.6 + .15 * Math.sin(t * 3)) * 100) / 100}"`) + rays(420, FLOOR - 200, t, prog(lt, tM - .4, tM + .8), 14, 700);
      return s;
    },
    outro(lt, len, t) {
      return outroNight(t, { seed: 104, prop: g(svgText(loc('HAYIRLI'), 0, -40, { size: 62, col: P.gold2, weight: 900, font: 'Playfair Display' }) + svgText(loc('CUMALAR'), 0, 40, { size: 62, col: P.gold2, weight: 900, font: 'Playfair Display' }), { x: 540, y: 880 }) });
    },
  },
};
STORY.segments.forEach((s, i) => s.idx = i);
window.STORY = STORY;
