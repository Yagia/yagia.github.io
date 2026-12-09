// Hz. Ömer ve kazanda su kaynatan anne — menkıbe (Taberî, Târîh IV, 205-206; Eslem'in rivayeti)
const OMER = { robe: '#6E5A3E', wrap: '#E6D6B4', beardCol: '#3A2E22' };
const ESLEM = { robe: '#4E6A5A', wrap: '#D9CDB0', beardCol: '#2E2620' };
const MOM = { robe: '#5A4A5E', scarf: '#7A6A80', beard: false, wrap: null };
const KIDS = [{ robe: '#4E6A8A', hair: '#3A2A1E' }, { robe: '#A0803E', hair: '#2A1E14' }, { robe: '#7A3E3E', hair: '#3A2A1E' }];
const kid = (x, i, t, o = {}) => figure({ x, y: FLOOR, s: 1.1, dir: -1, child: true, beard: false, wrap: null, t: t + i, ...KIDS[i], ...o });
function tears(x, t, i) { let s = ''; for (let j = 0; j < 2; j++) { const ph = ((t * .9 + j * .5 + i * .3) % 1); s += circ(x - 10 + j * 20, FLOOR - 112 + ph * 40, 5, '#BFE3F0', `opacity="${f((1 - ph) * .9 * 100) / 100}"`); } return s; }

function nightDesert(t, { fireAt = null, fireO = 1 } = {}) {
  let s = rect(0, 0, W, GROUND_Y, 'url(#skyNight)') + stars(t, { n: 70, y0: 380, y1: 900 }) + moon(200, 470, 40);
  s += dunes(1040, '#0F3328', 61, 50) + dunes(1100, '#123A2E', 63, 34);
  if (fireAt) s += fire(fireAt[0], fireAt[1], fireAt[2] ?? .3, t, fireO);
  return s + rect(0, FLOOR - 6, W, GROUND_Y - FLOOR + 6, '#163A2E');
}
function camp(t, { steam = 1, kids = 'cry', kidsX = [620, 720, 820] } = {}) {
  let s = nightDesert(t) + tent(830, FLOOR - 10, .9, '#5E4E3A', .4);
  s += fire(470, FLOOR, .9, t) + pot(470, FLOOR - 6, .85, t, steam);
  if (kids === 'cry') kidsX.forEach((x, i) => { s += kid(x, i, t, { sit: true }); s += tears(x, t, i); });
  return s;
}

const STORY = {
  id: 'omer-kazan',
  label: 'MENKIBE · ADALET',
  source: 'TABERÎ, TÂRÎH IV, 205-206',
  caption: "Kazanda sadece su kaynıyordu… 🔥\n\nHalife Hz. Ömer bir gece yanında Eslem ile Medine'nin dışında dolaşırken bir ateş gördü. Bir anne, aç çocuklarını uyuyuncaya kadar oyalamak için kazanda su kaynatıyordu. Hz. Ömer hemen dönüp un ve yağ aldı. Eslem “Ben taşıyayım” deyince: “Kıyamet günü benim yükümü de sen mi taşıyacaksın?” dedi, çuvalı kendi sırtladı, yemeği kendi eliyle pişirdi ve çocuklar gülüp uyuyuncaya kadar yanlarından ayrılmadı.\n\n📖 Menkıbe: Taberî, Târîh IV, 205-206\n\n💚 Kaydet, sevdiklerine gönder.\n\n#hzömer #adalet #menkıbe #ibretlikhikayeler #merhamet #sorumluluk #islam #imsakiye",
  segments: [
    { title: ['KAZANDA SADECE', 'SU KAYNIYORDU'], scene: 'hook', zoom: .03,
      text: 'Kazanda sadece su kaynıyordu, çocuklar açlıktan ağlıyordu. Ve bunu gören, halifenin ta kendisiydi.' },
    { title: ['BİR GECE', 'MEDİNE DIŞINDA'], scene: 'walk',
      text: "Bir gece Hazreti Ömer, yanında Eslem ile Medine'nin dışında dolaşırken uzakta bir ateş gördü." },
    { title: ['KAZANDA', 'NE VAR?'], scene: 'ask',
      text: 'Bir kadın ateşte kazan kaynatıyor, çocukları ağlıyordu. Hazreti Ömer sordu: Kazanda ne var? Kadın onu tanımadı. Su, dedi. Uyuyuncaya kadar onları oyalıyorum. Allah bizimle Ömer arasında hakemdir.' },
    { title: ['ÇUVALI', 'KENDİ TAŞIDI'], scene: 'sack',
      text: 'Hazreti Ömer hemen döndü, bir çuval un ve yağ aldı. Eslem: Ben taşıyayım, dedi. Hazreti Ömer: Kıyamet günü benim yükümü de sen mi taşıyacaksın? dedi ve çuvalı sırtladı.' },
    { title: ['KENDİ ELİYLE', 'PİŞİRDİ'], scene: 'cook',
      text: 'Ateşi kendisi üfledi, yemeği kendisi pişirdi. Çocuklar doyuncaya kadar başlarından ayrılmadı.' },
    { title: ['ÇOCUKLAR', 'GÜLDÜ'], scene: 'laugh',
      text: 'Çocuklar gülüp oynamaya başladı, sonra uykuya daldılar. Hazreti Ömer ancak o zaman oradan ayrıldı.' },
    { title: ['MAKAM', 'BİR EMANETTİR'], scene: 'outro', zoom: .015,
      text: "Bu, Hazreti Ömer'in adaletini anlatan meşhur bir menkıbedir. Sevdiklerine de gönder." },
  ],
  scenes: {
    hook(lt, len, t) {
      let s = camp(t);
      s += figure({ x: 300, y: FLOOR, s: 1.2, dir: 1, t, pose: 'hold', ...MOM });
      const k = 1.32;
      return `<g transform="translate(${f(520 * (1 - k))} ${f(FLOOR * (1 - k))}) scale(${k})">${s}</g>`;
    },
    walk(lt, len, t, seg) {
      const tA = wt(seg.idx, 'ateş') - (t - lt);
      const k = prog(lt, 0, len + .5, ease.lin);
      let s = nightDesert(t, { fireAt: [900, 1040, .3], fireO: prog(lt, tA - .3, tA + .6) });
      s += figure({ x: lerp(120, 470, k), y: FLOOR, s: 1.2, dir: 1, t, walk: 1, holding: 'staff', ...OMER });
      s += figure({ x: lerp(-30, 320, k), y: FLOOR, s: 1.1, dir: 1, t: t + .4, walk: 1, ...ESLEM });
      return s;
    },
    ask(lt, len, t, seg) {
      const base = t - lt, tS = wt(seg.idx, 'sordu') - base, tSu = wt(seg.idx, 'su,') - base, tA = wt(seg.idx, 'allah') - base;
      let s = camp(t, { kidsX: [600, 690, 780] });
      s = nightDesert(t) + tent(900, FLOOR - 10, .8, '#5E4E3A', .4) + fire(560, FLOOR, .85, t) + pot(560, FLOOR - 6, .8, t, 1);
      [720, 800, 880].forEach((x, i) => { s += kid(x, i, t, { sit: true }); s += tears(x, t, i); });
      s += figure({ x: 400, y: FLOOR, s: 1.15, dir: 1, t, pose: lt > tSu - .2 && lt < tA ? 'offer' : lt > tA ? 'dua' : 'hold', ...MOM });
      s += figure({ x: 160, y: FLOOR, s: 1.2, dir: 1, t, pose: lt > tS && lt < tSu ? 'point' : 'stand', ...OMER });
      s += figure({ x: 40, y: FLOOR, s: 1.1, dir: 1, t: t + .4, ...ESLEM });
      return s;
    },
    sack(lt, len, t, seg) {
      const base = t - lt, tE = wt(seg.idx, 'eslem:') - base, tK = wt(seg.idx, 'kıyamet') - base, tS = wt(seg.idx, 'sırtladı') - base;
      let s = rect(0, 0, W, GROUND_Y, 'url(#skyNight)') + stars(t, { n: 60, y0: 380, y1: 900, seed: 19 }) + moon(860, 470, 40) + townHouses(t, { y: FLOOR - 10, seed: 71 }) + rect(0, FLOOR - 6, W, GROUND_Y - FLOOR + 6, '#1A2E26');
      const carried = lt > tS - .4;
      const wk = prog(lt, tS - .2, len + .5, ease.lin);
      const ox = carried ? lerp(470, 900, wk) : 470;
      if (!carried) s += sack(330, FLOOR, 1.05) + jar(230, FLOOR, .8, '#C8B89A');
      else s += g(sack(0, 0, .75), { x: ox - 36, y: FLOOR - 150, r: -24 });
      s += figure({ x: ox, y: FLOOR, s: 1.2, dir: carried ? 1 : -1, t, walk: carried && wk < 1 ? 1 : 0, pose: lt > tK - .2 && !carried ? 'stop' : 'stand', ...OMER });
      s += figure({ x: carried ? ox - 220 : 700, y: FLOOR, s: 1.1, dir: carried ? 1 : -1, t: t + .4, walk: carried && wk < 1 ? 1 : 0, pose: lt > tE && lt < tK ? 'offer' : 'stand', ...ESLEM });
      return s;
    },
    cook(lt, len, t, seg) {
      const base = t - lt, tP = wt(seg.idx, 'pişirdi') - base, tD = wt(seg.idx, 'doyuncaya') - base;
      let s = nightDesert(t) + tent(900, FLOOR - 10, .8, '#5E4E3A', .4);
      const blow = lt < tP ? 1 + .25 * Math.sin(t * 6) : 1;
      s += g(fire(0, 0, .95, t), { x: 470, y: FLOOR, sy: blow, sx: 1 }) + pot(470, FLOOR - 6, .85, t, 1);
      s += sack(220, FLOOR, .8);
      s += figure({ x: 330, y: FLOOR, s: 1.15, dir: 1, t, sit: true, pose: lt < tD ? 'hold' : 'offer', ...OMER });
      [650, 740, 830].forEach((x, i) => { s += kid(x, i, t, { sit: true, pose: lt > tD ? 'hold' : 'stand', holding: lt > tD ? 'bowl' : null }); });
      return s;
    },
    laugh(lt, len, t, seg) {
      const base = t - lt, tU = wt(seg.idx, 'uykuya') - base, tA = wt(seg.idx, 'ayrıldı') - base;
      let s = nightDesert(t) + tent(900, FLOOR - 10, .8, '#5E4E3A', .55) + fire(470, FLOOR, .6, t) + pot(470, FLOOR - 6, .85, t, .3);
      const sleeping = lt > tU + .3;
      if (!sleeping) [620, 720, 820].forEach((x, i) => { s += kid(x, i, t, { pose: 'joy', bob: -Math.abs(Math.sin(t * 5 + i)) * 18 }); });
      else s += [0, 1, 2].map(i => g(sleeper(0, 0, { t: t + i, robe: KIDS[i].robe, elder: false, s: .55 }), { x: 640 + i * 110, y: FLOOR - 4 + (i % 2) * 6 })).join('');
      const lk = prog(lt, tA - .3, len + .5, ease.lin);
      s += figure({ x: lerp(320, -80, lk), y: FLOOR, s: 1.15, dir: lk > 0 ? -1 : 1, t, sit: !sleeping, walk: lk > 0 && lk < 1 ? 1 : 0, ...OMER });
      return s;
    },
    outro(lt, len, t) {
      let s = rect(0, 0, W, GROUND_Y, '#061A15') + stars(t, { n: 50, y0: 380, y1: 1100, seed: 41, o: .8 }) + rays(540, 760, t, .8, 16, 900);
      s += lantern(150, 520, 1, t, 0) + lantern(930, 560, 1, t, 1.3);
      s += mihrabGlow(t, 540, FLOOR + 10, 560, 700);
      s += fire(540, FLOOR, .7, t) + pot(540, FLOOR - 6, .75, t, .8) + sack(380, FLOOR, .7);
      return s;
    },
  },
};
STORY.segments.forEach((s, i) => s.idx = i);
window.STORY = STORY;
