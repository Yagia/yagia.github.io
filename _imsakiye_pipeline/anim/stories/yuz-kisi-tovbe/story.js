// Doksan dokuz kişiyi öldürüp tövbe eden adam (Ebû Saîd el-Hudrî): Buhârî, Enbiyâ 54 (3470); Müslim, Tevbe 46-48 (2766).
// Râhip / âlim / "memleketine dönme" / insan suretinde melek: Müslim, Tevbe 46; "bir karış yakın": Tevbe 47;
// "Allah şu yere uzaklaş, şuna yaklaş dedi": Tevbe 48 + Buhârî. Angels are never drawn as figures: lights only.
const ADAM = { robe: '#3A3E44', wrap: '#9A9488', beardCol: '#1E1A16' };
const RAHIP = { robe: '#4A4038', wrap: '#2E2822', beardCol: '#8A8074' };
const ALIM = { robe: '#CFC6B4', wrap: '#F4EEE2', beardCol: '#ECE6DA', elder: true };

function village(x, y, s = 1, { good = 1, t = 0 } = {}) {
  const wall = good ? '#C9A877' : '#2C2A2E', roof = good ? '#A88658' : '#1E1C20';
  let v = '';
  [[-130, 120, 150], [-10, 150, 190], [110, 110, 140]].forEach(([dx, w, h], i) => {
    v += rect(dx - w / 2, -h, w, h, shade(wall, i * -8)) + rect(dx - w / 2 - 6, -h - 12, w + 12, 14, roof) +
      path(archPath(dx, 0, 34, 60), good ? '#5A3E26' : '#0E0C10') + (good ? rect(dx - 16, -h + 40, 32, 30, `rgba(255,214,140,${f((.7 + .3 * Math.sin(t * 2 + i)) * 100) / 100})`, 6) : '');
  });
  if (good) v = palm(-230, 0, .8, '#3E6E4A') + palm(220, 0, .9, '#3E6E4A') + circ(0, -120, 260, 'url(#glowWarm)', 'opacity=".35"') + v + path('M-20 -230 L-20 -300 Q0 -330 20 -300 L20 -230Z', '#B99A6A') + circ(0, -322, 8, P.gold);
  return g(v, { x, y, s });
}
function hut(x, y, s = 1) {
  return g(rect(-110, -170, 220, 170, '#3A3430') + path('M-130 -170 L0 -260 L130 -170Z', '#2A2420') + path(archPath(0, 0, 60, 110), '#0E0A08') +
    rect(-80, -130, 34, 34, 'rgba(255,200,120,.55)', 4), { x, y, s });
}
function tally(n, x, y, o = 1, col = '#C8574A') {
  return g(svgText(String(n), 0, 0, { size: 120, col, weight: 900, font: 'Playfair Display' }), { x, y, o });
}
function angels(cx, cy, t, { warm = 1, n = 4, o = 1, speak = 0 } = {}) {
  let s = '';
  for (let i = 0; i < n; i++) {
    const a = i / n * Math.PI * 2 + t * .4, r = 70 + 10 * Math.sin(t * 2 + i);
    const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r * .5;
    s += warm ? orb(x, y, t + i, { r: 12 + speak * 3, o }) : g(circ(0, 0, 60, '#9FB8C8', `opacity="${f(.18 * o * 100) / 100}"`) + circ(0, 0, 12 + speak * 3, '#D8E6EE'), { x, y, o });
  }
  return s;
}
function plain(t, { dusk = 0 } = {}) {
  let s = `<rect x="0" y="0" width="${W}" height="${GROUND_Y}" fill="url(#skyDawn)"/>` + `<rect x="0" y="0" width="${W}" height="${GROUND_Y}" fill="#061A15" opacity="${f(dusk * 100) / 100}"/>`;
  s += mountains(t, { y: 1080, seed: 14, color: '#6E5A3E', amp: 200, rimO: .2 }) + dunes(1110, '#A88458', 71, 30);
  return s + rect(0, FLOOR - 8, W, GROUND_Y - FLOOR + 8, '#B08E62') + path(`M0 ${FLOOR + 6} Q540 ${FLOOR - 14} ${W} ${FLOOR + 6}`, 'none', 'stroke="#8A6A44" stroke-width="6" stroke-dasharray="18 16" opacity=".6"');
}

const STORY = {
  id: 'yuz-kisi-tovbe',
  label: 'HADİS-İ ŞERİF · KISSA',
  source: 'BUHÂRÎ, ENBİYÂ 54 · MÜSLİM, TEVBE 46-48',
  caption: "99 kişinin canını almıştı. Tövbe etmek istedi… Sonunu Peygamberimiz (s.a.v.) anlatıyor 🤍\n\nAdam yeryüzünün en bilgili kişisini sordu, onu bir râhibe gönderdiler. “Benim için tövbe var mı?” Râhip “Hayır” deyince onu da öldürdü ve sayıyı yüze tamamladı.\n\nSonra bir âlime gönderildi. Âlim dedi ki: “Evet. Seninle tövbe arasına kim girebilir? Falan yere git, orada Allah'a ibadet eden insanlar var. Memleketine dönme, orası kötü bir yerdir.”\n\nAdam yolun yarısında öldü. Rahmet melekleri ile azap melekleri onun hakkında tartıştı. İnsan suretinde gelen bir melek “İki yer arasını ölçün” dedi. Allah bir yere “uzaklaş”, diğerine “yaklaş” diye emretti; gideceği yere bir karış daha yakın bulundu ve bağışlandı.\n\n📖 Buhârî, Enbiyâ 54 · Müslim, Tevbe 46-48 (Ebû Saîd el-Hudrî r.a.)\n\nTövbe kul hakkını ortadan kaldırmaz; ama Allah'ın rahmetinden ümit kesilmez. 💚 Kaydet, ümidini kaybetmiş birine gönder.\n\n#tövbe #ümit #kıssa #hadis #rahmet #ibretlikhikayeler #islam #imsakiye",
  segments: [
    { title: ['99 KİŞİNİN CANINI ALDI', 'SONRA TÖVBE ETTİ'], scene: 'hook', zoom: .03,
      text: 'Doksan dokuz kişinin canını almış bir adam, tövbe etmek istedi. Peygamberimizin anlattığı bu kıssanın sonu, ümidini kaybeden herkes için.' },
    { title: ['BİR RÂHİBE', 'SORDU'], scene: 'rahip',
      text: 'Yeryüzünün en bilgili kişisini sordu, onu bir râhibe gönderdiler. Benim için tövbe var mı? Râhip, hayır, dedi. Adam onu da öldürdü ve sayıyı yüze tamamladı.' },
    { title: ['BU KEZ', 'BİR ÂLİM'], scene: 'alim', frame: 'arch',
      text: "Bu kez bir âlime gönderildi. Âlim dedi ki: Seninle tövbe arasına kim girebilir? Falan yere git, orada Allah'a ibadet eden insanlar var. Memleketine dönme, orası kötü bir yer." },
    { title: ['YOLUN', 'YARISINDA'], scene: 'road',
      text: 'Adam yola çıktı. Yolun yarısına geldiğinde ölüm onu yakaladı.' },
    { title: ['MELEKLER', 'TARTIŞTI'], scene: 'angels',
      text: "Rahmet melekleri, tövbe ederek, kalbiyle Allah'a yönelerek geldi, dediler. Azap melekleri, hiç iyilik yapmadı, dediler." },
    { title: ['İKİ YERİ', 'ÖLÇÜN'], scene: 'measure',
      text: 'İnsan suretinde bir melek geldi: İki yer arasını ölçün, dedi. Allah bir yere uzaklaş, diğerine yaklaş, diye emretti. Gideceği yere bir karış daha yakın çıktı ve bağışlandı.' },
    { title: ['RAHMETİN KAPISI', 'AÇIK'], scene: 'outro', zoom: .015,
      text: "Günahın ne kadar büyük olursa olsun, Allah'ın rahmeti daha büyük. Yeter ki samimiyetle yönünü O'na çevir." },
  ],
  scenes: {
    hook(lt, len, t) {
      let s = rect(0, 0, W, GROUND_Y, '#050F0D') + stars(t, { n: 50, y0: 380, y1: 900, seed: 71, o: .6 });
      const k = prog(lt, len * .4, len * .95);
      s += mihrabGlow(t, 780, FLOOR + 10, 300, 470, .4 + .6 * k);
      s += tally(99, 300, 640, 1 - k * .7);
      s += figure({ x: lerp(220, 420, prog(lt, len * .4, len, ease.lin)), y: FLOOR, s: 1.35, dir: 1, t, walk: lt > len * .4 ? 1 : 0, ...ADAM });
      return s + rect(0, FLOOR, W, GROUND_Y - FLOOR, '#0A1A16');
    },
    rahip(lt, len, t, seg) {
      const base = t - lt, tH = wt(seg.idx, 'hayır') - base, tO = wt(seg.idx, 'öldürdü') - base, tY = wt(seg.idx, 'yüze') - base;
      let s = rect(0, 0, W, GROUND_Y, 'url(#skyNight)') + stars(t, { n: 50, y0: 380, y1: 800, seed: 72 }) + moon(860, 470, 34);
      s += mountains(t, { y: 1080, seed: 3, color: P.bg2, amp: 160, rimO: .25 }) + rect(0, FLOOR - 6, W, GROUND_Y - FLOOR + 6, '#14241F');
      s += hut(820, FLOOR, .95);
      const gone = prog(lt, tO, tO + .6);
      s += figure({ x: 680, y: FLOOR, s: 1.25, dir: -1, t, pose: lt > tH ? 'stop' : 'stand', ...RAHIP, op: 1 - gone });
      s += figure({ x: lerp(160, 430, prog(lt, 0, 1.8, ease.out)), y: FLOOR, s: 1.3, dir: 1, t, walk: lt < 1.8 ? 1 : 0, ...ADAM });
      if (lt > tO) s += rect(0, 0, W, GROUND_Y, '#2A0806', 0, `opacity="${f(vis(lt, tO, tO + 1.2, .3) * .55 * 100) / 100}"`);
      if (lt > tO - .2) s += tally(lt > tY - .1 ? 100 : 99, 540, 640, prog(lt, tO - .2, tO + .3));
      return s;
    },
    alim(lt, len, t, seg) {
      const base = t - lt, tF = wt(seg.idx, 'falan') - base, tM = wt(seg.idx, 'memleketine') - base;
      let s = warmRoom(t, 0, { window: false }) + lantern(540, 420, .8, t);
      s += figure({ x: 330, y: FLOOR, s: 1.3, dir: 1, sit: true, t, pose: lt > tF ? 'point' : 'offer', ...ALIM });
      s += figure({ x: 690, y: FLOOR, s: 1.25, dir: -1, sit: true, t, pose: 'hold', ...ADAM });
      const kG = prog(lt, tF - .2, tF + .8), kB = prog(lt, tM - .2, tM + .6);
      s += g(village(0, 0, .55, { good: 1, t }), { x: 760, y: 760, o: kG });
      s += g(village(0, 0, .5, { good: 0, t }) + crossOut(0, -90, kB > .3 ? (kB - .3) / .7 : 0, 70), { x: 290, y: 760, o: kB });
      return s;
    },
    road(lt, len, t, seg) {
      const base = t - lt, tO = wt(seg.idx, 'ölüm') - base;
      const fall = prog(lt, tO, tO + .7);
      let s = plain(t, { dusk: .35 + fall * .4 });
      s += village(150, FLOOR - 10, .6, { good: 0, t }) + village(930, FLOOR - 10, .6, { good: 1, t });
      const x = lerp(260, 520, prog(lt, .2, tO, ease.lin));
      if (fall < 1) s += figure({ x, y: FLOOR, s: 1.2, dir: 1, t, walk: fall === 0 ? 1 : 0, op: 1 - fall, ...ADAM });
      if (fall > 0) s += g(sleeper(0, 0, { s: 1, robe: ADAM.robe, elder: false, t: 0 }), { x: 540, y: FLOOR + 4, o: fall });
      return s;
    },
    angels(lt, len, t, seg) {
      const base = t - lt, tA = wt(seg.idx, 'azap') - base;
      let s = plain(t, { dusk: .85 }) + stars(t, { n: 40, y0: 380, y1: 800, seed: 74, o: .7 });
      s += village(150, FLOOR - 10, .6, { good: 0, t }) + village(930, FLOOR - 10, .6, { good: 1, t });
      s += sleeper(540, FLOOR + 4, { s: 1, robe: ADAM.robe, elder: false });
      const sp1 = lt < tA ? 1 : 0;
      s += angels(310, 720, t, { warm: 1, speak: sp1 }) + angels(770, 720, t + 1, { warm: 0, speak: 1 - sp1 });
      s += svgText(loc('RAHMET'), 310, 850, { size: 36, col: P.gold2, weight: 900, o: .6 + .4 * sp1 }) + svgText(loc('AZAP'), 770, 850, { size: 36, col: '#C8D8E2', weight: 900, o: 1 - .4 * sp1 });
      return s;
    },
    measure(lt, len, t, seg) {
      const base = t - lt, tU = wt(seg.idx, 'uzaklaş') - base, tY = wt(seg.idx, 'yaklaş') - base, tK = wt(seg.idx, 'karış') - base, tB = wt(seg.idx, 'bağışlandı') - base;
      let s = plain(t, { dusk: .7 - .5 * prog(lt, tB - .4, tB + 1) }) + stars(t, { n: 30, y0: 380, y1: 700, seed: 75, o: .5 });
      const away = prog(lt, tU, tU + 1.2), near = prog(lt, tY, tY + 1.2);
      const xl = lerp(150, 40, away), xr = lerp(930, 860, near);
      s += village(xl, FLOOR - 10, .6 - .15 * away, { good: 0, t }) + village(xr, FLOOR - 10, .6 + .08 * near, { good: 1, t });
      s += sleeper(540, FLOOR + 4, { s: 1, robe: ADAM.robe, elder: false });
      const m = prog(lt, 1.2, 2.6);
      if (m > 0) {
        s += line(440, FLOOR + 18, lerp(440, xl + 110, m), FLOOR + 18, '#C8D8E2', 6, 'stroke-dasharray="14 10"') + line(640, FLOOR + 18, lerp(640, xr - 110, m), FLOOR + 18, P.gold2, 6, 'stroke-dasharray="14 10"');
      }
      if (lt > tK - .3) s += svgText(loc('+1 KARIŞ'), 700, 990, { size: 44, col: P.gold2, weight: 900, o: prog(lt, tK - .3, tK + .3) });
      if (lt > tB - .3) s += circ(540, FLOOR - 40, 240, 'url(#glowGold)', `opacity="${f(prog(lt, tB - .3, tB + .8) * (.6 + .15 * Math.sin(t * 3)) * 100) / 100}"`) + orb(540, lerp(FLOOR - 60, 560, prog(lt, tB, len, ease.out)), t, { r: 12, o: prog(lt, tB, tB + .5) });
      return s;
    },
    outro(lt, len, t) {
      return outroNight(t, { seed: 76, prop: g(door(0, 0, { w: 170, h: 280, open: .9 }) + circ(0, -130, 120, 'url(#glowWarm)', 'opacity=".7"'), { x: 540, y: FLOOR - 10 }) });
    },
  },
};
STORY.segments.forEach((s, i) => s.idx = i);
window.STORY = STORY;
