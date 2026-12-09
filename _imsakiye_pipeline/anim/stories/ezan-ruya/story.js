// Ezanın başlangıcı: Abdullah b. Zeyd'in rüyası (Ebû Dâvûd, Salât 28 / 498-499; Tirmizî 189). The Prophet is never drawn: orb.
const TEKBIR = ['اللّٰهُ أَكْبَرُ اللّٰهُ أَكْبَرُ'];
const ABDULLAH = { robe: '#4E6A8A', wrap: '#E8DDC4', beardCol: '#3A2E22' };
const DREAM = { robe: '#2F6A4E', wrap: '#F4E9D2', beardCol: '#2E2620' };
const BILAL = { robe: '#7A5A3A', wrap: '#EFE6D2', beardCol: '#1E1812' };
const OMER = { robe: '#6E5A3E', wrap: '#E6D6B4', beardCol: '#3A2E22' };

function rooftop(t, dawn = 0) {
  let s = nightTown(t);
  if (dawn > 0) s += `<rect x="0" y="0" width="${W}" height="${GROUND_Y}" fill="url(#skyDawn)" opacity="${f(dawn * .7 * 100) / 100}"/>`;
  s += g(townHouses(t, { y: FLOOR, seed: 9 }), { o: 1 });
  s += rect(330, FLOOR - 330, 300, 330, '#33503F') + rect(320, FLOOR - 344, 320, 18, '#284236') + path(archPath(420, FLOOR - 170, 50, 80), 'rgba(255,214,140,.8)') + path(archPath(480, FLOOR, 70, 120), '#152620');
  return s;
}
function bilalOnRoof(t, o = 1) {
  return figure({ x: 480, y: FLOOR - 344, s: 1, dir: 1, t, pose: 'stop', ...BILAL }) + soundWaves(495, FLOOR - 580, t, o, { maxR: 260 });
}

const STORY = {
  id: 'ezan-ruya',
  label: 'HADİS-İ ŞERİF · NEDEN?',
  source: 'EBÛ DÂVÛD, SALÂT 28',
  caption: "Ezan nasıl başladı? Bir rüyayla 🌙\n\nMedine'de Müslümanlar insanları namaza nasıl çağıracaklarını konuşuyordu; çan ve boru gibi teklifler gönüllerine sinmedi. O gece Abdullah b. Zeyd rüyasında elinde çan taşıyan bir adam gördü. Adam ona: “Sana bundan daha hayırlısını öğreteyim mi?” dedi ve ezanı öğretti. Peygamberimiz (s.a.v.): “İnşallah bu hak bir rüyadır. Kalk, Bilâl'e öğret; onun sesi senden daha gürdür” buyurdu. Bilâl ezanı okuyunca Hz. Ömer gelip “Ben de aynısını gördüm” dedi.\n\n📖 Ebû Dâvûd, Salât 28 (498-499) · Tirmizî (189)\n\n💚 Kaydet, sevdiklerine gönder.\n\n#ezan #hadis #sahabe #bilal #namaz #siyer #islam #imsakiye",
  segments: [
    { title: ['EZAN NASIL', 'BAŞLADI?'], scene: 'hook', zoom: .03,
      text: 'Günde beş kez duyduğun ezan, nasıl başladı biliyor musun? Bir rüyayla.' },
    { title: ['NAMAZA NASIL', 'ÇAĞIRALIM?'], scene: 'council',
      text: "Medine'de Müslümanlar, insanları namaza nasıl çağıracaklarını konuşuyordu. Kimi çan dedi, kimi boru. Ama hiçbiri gönüllerine sinmedi." },
    { title: ['BİR GECE', 'BİR RÜYA'], scene: 'dream', frame: 'arch',
      text: 'O gece Abdullah bin Zeyd, rüyasında elinde çan taşıyan bir adam gördü. Adam ona: Sana bundan daha hayırlısını öğreteyim mi, dedi.' },
    { title: ['ALLÂHÜ EKBER', 'ALLÂHÜ EKBER'], scene: 'teach', frame: 'arch', lead: .2,
      text: 'Ve ona ezanı öğretti: Allâhu ekber, Allâhu ekber. Eşhedü en lâ ilâhe illallah...' },
    { title: ['İNŞALLAH BU', 'HAK BİR RÜYADIR'], scene: 'morning',
      text: "Sabah olunca Peygamberimize anlattı. Peygamberimiz: İnşallah bu hak bir rüyadır, dedi. Kalk, Bilâl'e öğret. Onun sesi senden daha gürdür." },
    { title: ["BİLÂL'İN", 'SESİ'], scene: 'bilal',
      text: 'Bilâl ezanı okuyunca Hazreti Ömer koşarak geldi ve dedi ki: Ben de aynısını gördüm.' },
    { title: ['HER EZANDA', 'BUNU HATIRLA'], scene: 'outro', zoom: .015,
      text: 'Bir dahaki ezanda bu güzel başlangıcı hatırla. Sevdiklerine de gönder.' },
  ],
  scenes: {
    hook(lt, len, t) {
      return rooftop(t, .35) + bilalOnRoof(t, 1) + arabicLines(TEKBIR, 540, 450, { size: 56, o: prog(lt, .5, 1.8) });
    },
    council(lt, len, t, seg) {
      const base = t - lt, tC = wt(seg.idx, 'çan') - base, tB = wt(seg.idx, 'boru') - base, tH = wt(seg.idx, 'hiçbiri') - base;
      let s = nightTown(t, { day: 1 });
      s += orb(540, FLOOR - 120, t, { r: 15 });
      [[230, 1], [360, 1], [720, -1], [850, -1]].forEach(([x, d], i) => s += figure({ x, y: FLOOR, s: 1.05, dir: d, sit: true, t: t + i, pose: (i === 0 && lt > tC - .2 && lt < tB) || (i === 3 && lt > tB - .2 && lt < tH) ? 'point' : 'stand', ...[ABDULLAH, OMER, BILAL, { robe: P.robes[6], wrap: P.cream, beardCol: '#4A3A2A' }][i] }));
      const ck = prog(lt, tC - .2, tC + .5, ease.back), bk = prog(lt, tB - .2, tB + .5, ease.back);
      if (ck > 0) s += g(bell(0, 0, 1.3), { x: 380, y: 620, s: ck }) + crossOut(380, 600, prog(lt, tH - .2, tH + .6), 80);
      if (bk > 0) s += g(horn(0, 0, 1.3), { x: 700, y: 610, s: bk }) + crossOut(700, 600, prog(lt, tH, tH + .8), 80);
      return s;
    },
    dream(lt, len, t, seg) {
      const base = t - lt, tG = wt(seg.idx, 'çan') - base, tO = wt(seg.idx, 'öğreteyim') - base;
      let s = rect(0, 0, W, GROUND_Y, '#0B2A2E') + stars(t, { n: 60, y0: 380, y1: 1000, seed: 77 }) + circ(540, 760, 380, 'url(#glowSoft)');
      for (let i = 0; i < 5; i++) s += circ(200 + i * 170, 1100 + Math.sin(t + i) * 10, 120, '#CFE3E0', 'opacity=".06"');
      const ak = prog(lt, tG - 1.2, tG + .2);
      s += figure({ x: 380, y: FLOOR, s: 1.2, dir: 1, t, pose: 'stand', ...ABDULLAH });
      s += g(figure({ x: 700, y: FLOOR, s: 1.25, dir: -1, t, pose: lt > tO - .3 ? 'offer' : 'hold', ...DREAM }) + bell(640, FLOOR - 120, .7), { o: ak });
      return s;
    },
    teach(lt, len, t, seg) {
      const base = t - lt, tA = wt(seg.idx, 'allâhu') - base, tE = wt(seg.idx, 'eşhedü') - base;
      let s = rect(0, 0, W, GROUND_Y, '#0B2A2E') + stars(t, { n: 60, y0: 380, y1: 1000, seed: 77 }) + circ(540, 640, 420, 'url(#glowGold)', `opacity="${f(.3 * prog(lt, tA, tA + 1.5) * 100) / 100}"`);
      s += arabicLines(TEKBIR, 540, 560, { size: 60, o: prog(lt, tA - .3, tA + .8) });
      s += arabicLines(['أَشْهَدُ أَنْ لَا إِلٰهَ إِلَّا اللّٰهُ'], 540, 660, { size: 50, o: prog(lt, tE - .3, tE + .8) });
      s += figure({ x: 380, y: FLOOR, s: 1.2, dir: 1, t, sit: true, pose: 'stand', ...ABDULLAH });
      s += figure({ x: 700, y: FLOOR, s: 1.25, dir: -1, t, pose: 'offer', ...DREAM }) + soundWaves(640, FLOOR - 240, t, prog(lt, tA, tA + .6), { dir: -1, n: 3 });
      return s;
    },
    morning(lt, len, t, seg) {
      const base = t - lt, tB = wt(seg.idx, "bilâl'e") - base, tI = wt(seg.idx, 'inşallah') - base;
      let s = nightTown(t, { day: 1 });
      const gk = prog(lt, tI - .2, tI + 1);
      s += orb(300, FLOOR - 140, t, { r: 16 }) + (gk > 0 ? rays(300, FLOOR - 140, t, gk, 12, 600, '#FFE6AE') : '');
      s += figure({ x: 540, y: FLOOR, s: 1.15, dir: -1, t, sit: lt < tB, pose: lt < tI ? 'offer' : 'stand', ...ABDULLAH });
      const bk = prog(lt, tB - .3, tB + 1.4, ease.out);
      if (bk > 0) s += figure({ x: lerp(1160, 800, bk), y: FLOOR, s: 1.15, dir: -1, t, walk: bk < 1 ? 1 : 0, ...BILAL });
      return s;
    },
    bilal(lt, len, t, seg) {
      const base = t - lt, tO = wt(seg.idx, 'ömer') - base, tG = wt(seg.idx, 'gördüm') - base;
      let s = rooftop(t, .6 + .4 * prog(lt, 0, len)) + bilalOnRoof(t, 1);
      const ok = prog(lt, tO - .4, tO + 1.4, ease.out);
      if (ok > 0) s += figure({ x: lerp(1180, 780, ok), y: FLOOR, s: 1.15, dir: -1, t: t * 1.5, walk: ok < 1 ? 1 : 0, pose: lt > tG - .6 ? 'point' : 'stand', ...OMER });
      return s;
    },
    outro(lt, len, t) {
      let s = rect(0, 0, W, GROUND_Y, '#061A15') + stars(t, { n: 50, y0: 380, y1: 1100, seed: 41, o: .8 }) + rays(540, 760, t, .8, 16, 900);
      s += lantern(150, 520, 1, t, 0) + lantern(930, 560, 1, t, 1.3);
      s += mihrabGlow(t, 540, FLOOR + 10, 560, 700);
      s += arabicLines(TEKBIR, 540, 800, { size: 54 }) + soundWaves(540, 960, t, .6, { n: 3 });
      return s;
    },
  },
};
STORY.segments.forEach((s, i) => s.idx = i);
window.STORY = STORY;
