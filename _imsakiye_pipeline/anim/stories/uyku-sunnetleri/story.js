// Uyumadan önce 4 sünnet (list format) — abdest + sağ taraf + dua: Buhârî, Vudû 75 / Müslim, Zikir 56 (Berâ b. Âzib);
// İhlâs-Felak-Nâs okuyup üflemek: Buhârî, Fezâilü'l-Kur'ân 14; "Bismike Allâhümme emûtü ve ahyâ": Buhârî, Deavât 7.
// The Prophet is never drawn (orb). Sleeper is a faceless figure.
const SLEEPER = { robe: '#4E6878', wrap: P.cream, beardCol: '#2A211A' };
const QUL = ['قُلْ هُوَ اللّٰهُ أَحَدٌ', 'قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ', 'قُلْ أَعُوذُ بِرَبِّ النَّاسِ'];
const BISMIKE = ['بِاسْمِكَ اللّٰهُمَّ أَمُوتُ وَأَحْيَا'];
function nightRoom(t) {
  let s = warmRoom(t, 0, { window: true, dawnAt: 2 });
  s += g(circ(0, -30, 110, 'url(#glowWarm)', `opacity="${f((.55 + .1 * Math.sin(t * 7)) * 100) / 100}"`) + path('M-22 0 Q0 -18 22 0 L14 10 L-14 10Z', P.gold) + path(`M0 -14 Q-6 -30 0 ${-44 - Math.sin(t * 9) * 3} Q6 -30 0 -14Z`, '#FFD98A'), { x: 220, y: 860 });
  return s;
}
function waterDrops(x, y, t, o = 1) {
  let s = '';
  for (let i = 0; i < 5; i++) { const ph = (t * 1.2 + i / 5) % 1; s += path('M0 -14 Q9 0 0 8 Q-9 0 0 -14Z', '#9AD0E0', `opacity="${f((1 - ph) * o * 100) / 100}"`).replace('<path', `<path transform="translate(${f(x + (i - 2) * 26)} ${f(y + ph * 90)})"`); }
  return s;
}

const STORY = {
  id: 'uyku-sunnetleri',
  label: 'UYKU SÜNNETLERİ',
  source: 'BUHÂRÎ, VUDÛ 75 · FEZÂİLÜ\'L-KUR\'ÂN 14 · DEAVÂT 7',
  caption: "Uyumadan önce 4 sünnet 🌙 Kaçını yapıyorsun?\n\n1️⃣ Abdest al: “Yatağına gireceğin zaman namaz abdesti gibi abdest al.” (Buhârî, Vudû 75)\n2️⃣ Sağ tarafına yat. (Buhârî, Vudû 75; Müslim, Zikir 56)\n3️⃣ İhlâs, Felak ve Nâs'ı okuyup avuçlarına üfle, elinin yetiştiği yere sür; bunu üç kez yap. (Buhârî, Fezâilü'l-Kur'ân 14)\n4️⃣ “Bismike Allâhümme emûtü ve ahyâ” de: Allah'ım, senin adınla ölür ve dirilirim. (Buhârî, Deavât 7)\n\n💬 Yorumlara kaçını yaptığını yaz. 💚 Kaydet, sevdiklerine gönder.\n\n#sünnet #uykusünnetleri #dua #hadis #yatmadanönce #ihlas #felak #nas #islam #imsakiye",
  segments: [
    { title: ['UYUMADAN ÖNCE', '4 SÜNNET'], scene: 'hook', zoom: .03,
      text: 'Uyumadan önce dört sünnet. Çoğumuz birini bile yapmıyoruz. Sen kaçını yapıyorsun?' },
    { title: ['1 · ABDEST AL', ''], scene: 'abdest', frame: 'arch',
      text: 'Bir: Abdest al. Peygamberimiz buyurdu: Yatağına gireceğin zaman, namaz abdesti gibi abdest al.' },
    { title: ['2 · SAĞ TARAFINA', 'YAT'], scene: 'right', frame: 'arch',
      text: 'İki: Sağ tarafına yat. Aynı hadiste, sonra sağ tarafına uzan, diye tavsiye eder.' },
    { title: ['3 · ÜÇ SURE', 'OKU, ÜFLE'], scene: 'qul', frame: 'arch',
      text: 'Üç: İhlâs, Felak ve Nâs surelerini oku. Avuçlarına üfle ve elinin yetiştiği yere sür. Peygamberimiz bunu her gece üç kez yapardı.' },
    { title: ['4 · ŞU DUAYI', 'SÖYLE'], scene: 'dua',
      text: 'Dört: Bismike Allâhümme emûtü ve ahyâ, de. Allah’ım, senin adınla ölür ve dirilirim.' },
    { title: ['BU GECE', 'BAŞLA'], scene: 'outro', zoom: .015,
      text: 'Bu gece dördünü de dene. Yorumlara kaçını yaptığını yaz, sevdiklerine gönder.' },
  ],
  scenes: {
    hook(lt, len, t) {
      let s = rect(0, 0, W, GROUND_Y, '#081F19') + stars(t, { n: 60, y0: 380, y1: 1000, seed: 91, o: .8 }) + moon(820, 480, 40);
      s += bedSide(540, FLOOR, t, { s: 1.4 });
      for (let i = 0; i < 4; i++) s += listBadge(i + 1, 4, 210 + i * 220, 680, prog(lt, .4 + i * .35, .9 + i * .35), t);
      return s;
    },
    abdest(lt, len, t) {
      let s = nightRoom(t) + listBadge(1, 4, 540, 520, prog(lt, 0, .5), t);
      s += figure({ x: 540, y: FLOOR, s: 1.35, dir: 1, t, pose: 'hold', ...SLEEPER });
      s += g(path('M-40 0 Q-46 -50 -10 -60 L10 -60 Q46 -50 40 0Z', '#B08A4A') + path('M30 -46 Q70 -60 76 -30', 'none', 'stroke="#B08A4A" stroke-width="8" fill="none"'), { x: 700, y: FLOOR - 120 });
      s += waterDrops(560, FLOOR - 230, t, prog(lt, .8, 1.6));
      return s;
    },
    right(lt, len, t) {
      let s = nightRoom(t) + listBadge(2, 4, 540, 520, prog(lt, 0, .5), t);
      s += bedSide(540, FLOOR, t, { s: 1.25 });
      s += g(path('M0 0 L-60 0 M-60 0 L-36 -20 M-60 0 L-36 20', 'none', `stroke="${P.gold2}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"`) + svgText(loc('SAĞ'), 40, 14, { size: 40, col: P.gold2, weight: 900 }), { x: 380, y: 720, o: prog(lt, .8, 1.4) });
      return s;
    },
    qul(lt, len, t, seg) {
      const tU = wt(seg.idx, 'üfle') - (t - lt), tO = wt(seg.idx, 'peygamberimiz') - (t - lt);
      let s = nightRoom(t) + listBadge(3, 4, 540, 480, prog(lt, 0, .5), t);
      s += figure({ x: 540, y: FLOOR, s: 1.3, dir: 1, t, sit: true, pose: 'dua', ...SLEEPER });
      ['ihlâs', 'felak', 'nâs'].forEach((w, i) => { const tw = wt(seg.idx, w) - (t - lt); s += arabicLines([QUL[i]], 540, 650 + i * 70, { size: 42, o: prog(lt, tw - .2, tw + .4) }); });
      if (lt > tU) s += circ(540, FLOOR - 170, 110, 'url(#glowGold)', `opacity="${f(prog(lt, tU, tU + .6) * (.5 + .2 * Math.sin(t * 5)) * 100) / 100}"`);
      if (lt > tO) s += svgText('×3', 800, 900, { size: 64, col: P.gold2, weight: 900, o: prog(lt, tO, tO + .5) });
      return s;
    },
    dua(lt, len, t) {
      let s = rect(0, 0, W, GROUND_Y, '#061A15') + stars(t, { n: 70, y0: 380, y1: 1100, seed: 92, o: .9 }) + moon(820, 480, 40);
      s += listBadge(4, 4, 540, 520, prog(lt, 0, .5), t);
      s += bedSide(540, FLOOR, t, { s: 1.25 });
      return s + arabicLines(BISMIKE, 540, 720, { size: 54, o: prog(lt, .6, 1.6) });
    },
    outro(lt, len, t) {
      return outroNight(t, { seed: 93, prop: g(moon(0, 0, 50) + svgText('4/4', 0, 120, { size: 50, col: P.gold2, weight: 900 }), { x: 540, y: 820 }) });
    },
  },
};
STORY.segments.forEach((s, i) => s.idx = i);
window.STORY = STORY;
