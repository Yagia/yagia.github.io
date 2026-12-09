// Sa'd b. Ebî Vakkâs'ın duası — Kûfe valisi hakkında yalan (Buhârî, Ezân 95 / 755; Müslim, Salât 158; Riyâzü's-Sâlihîn 1505).
// "Mazlumun bedduasından sakın": Buhârî, Zekât 63.
const SAD = { robe: '#3F6E5C', wrap: '#E8DDC4', beardCol: '#3A2E22' };
const OMER = { robe: '#6E5A3E', wrap: '#E6D6B4', beardCol: '#3A2E22' };
const ELCI = { robe: '#4E6A8A', wrap: '#F0E8D6', beardCol: '#2A211A' };
const USAME = { robe: '#7A3E3E', wrap: '#D9CDB2', beardCol: '#4A3A2A' };
const OLD = { robe: '#5A5048', wrap: '#BDB3A2', beardCol: '#E8E2D6' };
const DUA_AR = ['اللَّهُمَّ إِنْ كَانَ عَبْدُكَ هَذَا كَاذِبًا', 'فَأَطِلْ عُمُرَهُ وَأَطِلْ فَقْرَهُ'];

function scroll(x, y, o = 1, s = 1) {
  return g(rect(-70, -40, 140, 80, '#E6D6B4', 6) + rect(-80, -46, 14, 92, '#B99A6A', 6) + rect(66, -46, 14, 92, '#B99A6A', 6) +
    line(-50, -16, 50, -16, '#8A6A44', 4) + line(-50, 0, 40, 0, '#8A6A44', 4) + line(-50, 16, 30, 16, '#8A6A44', 4), { x, y, o, s });
}
function masjidFront(t, x, { day = 1, s = 1 } = {}) {
  return g(rect(-170, -300, 340, 300, day ? '#C9A877' : '#2E4A3E') + path(archPath(0, 0, 120, 200), day ? '#5A3E26' : '#152620') + rect(130, -460, 40, 200, day ? '#B9956A' : '#284236') + circ(150, -470, 16, P.gold), { x, y: FLOOR, s });
}

const STORY = {
  id: 'sad-duasi',
  label: 'SAHABE HAYATI · İFTİRA',
  source: 'BUHÂRÎ, EZÂN 95 · MÜSLİM, SALÂT 158',
  caption: "Bir vali hakkında yalan söyleyen adam, ömrünün sonuna kadar bir duanın etkisinden kurtulamadı.\n\nKûfeliler valileri Sa'd bin Ebî Vakkâs'ı (r.a.) Hz. Ömer'e şikâyet etti. Hz. Ömer'in gönderdiği adam bütün mescitleri dolaştı; herkes Sa'd'ı övdü. Sadece Üsâme bin Katâde ona iftira etti.\n\nSa'd dua etti: “Allah'ım, bu kulun yalancıysa ve gösteriş için kalktıysa ömrünü uzat, fakirliğini uzat ve onu fitnelere maruz bırak.”\n\nYıllar sonra o adam, kaşları gözlerine düşmüş hâlde, “Fitneye düşmüş yaşlı biriyim, Sa'd'ın duası tuttu.” derdi.\n\n“Mazlumun bedduasından sakın; onunla Allah arasında perde yoktur.” (Buhârî, Zekât 63)\n\n📖 Buhârî, Ezân 95 · Müslim, Salât 158\n\n💚 Kaydet, sevdiklerine gönder.\n\n#sahabe #iftira #mazlumunduası #hadis #adalet #kulhakkı #islam #imsakiye",
  segments: [
    { title: ['VALİYE', 'İFTİRA ETTİ'], scene: 'hook', zoom: .03,
      text: 'Bir vali hakkında yalan söyleyen adam, ömrünün sonuna kadar bir duanın etkisinden kurtulamadı.' },
    { title: ['KÛFE', 'VALİSİ'], scene: 'complaint',
      text: "Hz. Ömer, Sa'd bin Ebî Vakkâs'ı Kûfe'ye vali yaptı. Bir süre sonra bazı Kûfeliler onu şikâyet etti. Namazı bile doğru kıldıramıyor dediler." },
    { title: ['MESCİT', 'MESCİT'], scene: 'inquiry',
      text: "Hz. Ömer bir adam gönderip araştırdı. Kûfe'de uğranmadık mescit kalmadı. Herkes Sa'd'ı övdü." },
    { title: ['ABS OĞULLARI', 'MESCİDİ'], scene: 'liar',
      text: 'Ta ki Abs oğullarının mescidine kadar. Üsâme bin Katâde adında biri kalktı: Sa’d sefere çıkmaz, malı adil bölmez, hükmünde adil değildir, dedi.' },
    { title: ["SA'D'IN", 'DUASI'], scene: 'dua', frame: 'arch',
      text: "Sa'd şöyle dua etti: Allah'ım, bu kulun yalancıysa ve gösteriş için kalktıysa, ömrünü uzat, fakirliğini uzat ve onu fitnelere maruz bırak." },
    { title: ['YILLAR', 'SONRA'], scene: 'years',
      text: "Yıllar sonra o adam, kaşları yaşlılıktan gözlerine düşmüş hâlde sokaklarda dolaşırdı. Hâlini soranlara: Sa'd'ın duası tuttu, derdi." },
    { title: ['MAZLUMUN', 'DUASINDAN SAKIN'], scene: 'outro', zoom: .015,
      text: 'Peygamberimiz buyurdu: Mazlumun bedduasından sakın. Onunla Allah arasında perde yoktur.' },
  ],
  scenes: {
    hook(lt, len, t) {
      let s = rect(0, 0, W, GROUND_Y, '#081F19') + stars(t, { n: 40, y0: 380, y1: 900, seed: 8, o: .6 }) + mihrabGlow(t, 540, FLOOR + 10, 520, 760, .8);
      s += figure({ x: 540, y: FLOOR, s: 1.4, dir: -1, t, pose: 'dua', ...SAD });
      s += shadowFigure({ x: 860, y: FLOOR, s: 1.25, dir: -1, t, pose: 'point', op: .9 });
      s += rays(540, 720, t, prog(lt, 1, 3), 14, 800, '#FFE6AE');
      return s;
    },
    complaint(lt, len, t, seg) {
      const tS = wt(seg.idx, 'şikâyet') - (t - lt);
      let s = nightTown(t, { day: 1 });
      s += figure({ x: 300, y: FLOOR, s: 1.3, dir: 1, t, pose: lt < tS ? 'offer' : 'stand', ...OMER });
      const k = prog(lt, tS - .5, tS + .6);
      s += figure({ x: 700, y: FLOOR, s: 1.2, dir: -1, t, pose: 'point', ...MEN[0], op: k });
      s += figure({ x: 860, y: FLOOR, s: 1.15, dir: -1, t: t + .4, pose: 'stop', ...MEN[2], op: k });
      s += scroll(520, 760, k, 1.1);
      return s;
    },
    inquiry(lt, len, t, seg) {
      let s = nightTown(t, { day: 1 });
      const k = prog(lt, 0, len, ease.lin);
      s += g(masjidFront(t, 0) + masjidFront(t, 420) + masjidFront(t, 840) + masjidFront(t, 1260), { x: lerp(120, -700, k) });
      s += figure({ x: 470, y: FLOOR, s: 1.25, dir: 1, t, walk: 1, ...ELCI });
      for (let i = 0; i < 3; i++) { const a = prog(lt, 1 + i * 1.2, 1.6 + i * 1.2, ease.back); if (a > 0) s += g(path('M0 -30 L9 -9 L32 -9 L14 5 L20 28 L0 14 L-20 28 L-14 5 L-32 -9 L-9 -9Z', P.gold2), { x: 300 + i * 240, y: 620, s: a }); }
      return s;
    },
    liar(lt, len, t, seg) {
      const tU = wt(seg.idx, 'kalktı') - (t - lt);
      let s = mosqueHall(t);
      s += figure({ x: 240, y: FLOOR, s: 1.15, dir: 1, t, ...ELCI, pose: 'stand' });
      s += figure({ x: 520, y: FLOOR, s: 1.1, dir: -1, t: t + .5, sit: true, pose: 'hold', ...MEN[1] });
      s += figure({ x: 940, y: FLOOR, s: 1.1, dir: -1, t: t + 1, sit: true, pose: 'hold', ...MEN[0] });
      const up = prog(lt, tU - .3, tU + .5);
      s += figure({ x: 740, y: FLOOR, s: 1.25, dir: -1, t, sit: up < .5, pose: up > .5 ? 'point' : 'hold', ...USAME });
      if (up > .5) s += svgText(loc('YALAN'), 740, 640, { size: 54, col: '#E0624E', o: prog(lt, tU + .8, tU + 1.4), weight: 900 });
      return s;
    },
    dua(lt, len, t) {
      let s = rect(0, 0, W, GROUND_Y, '#0A231C') + stars(t, { n: 40, y0: 380, y1: 900, seed: 33, o: .7 }) + mihrabGlow(t, 540, FLOOR + 10, 560, 780);
      s += figure({ x: 540, y: FLOOR, s: 1.4, dir: 1, t, pose: 'dua', ...SAD });
      s += arabicLines(DUA_AR, 540, 480, { size: 38, gap: 66, o: prog(lt, .8, 2) });
      s += rays(540, 600, t, prog(lt, 2, len), 14, 800, '#FFE6AE');
      return s;
    },
    years(lt, len, t, seg) {
      let s = nightTown(t);
      const k = prog(lt, 0, len, ease.lin);
      s += figure({ x: lerp(220, 640, k), y: FLOOR, s: 1.25, dir: 1, t: t * .5, walk: 1, holding: 'staff', ...OLD });
      s += g(path('M-30 0 L30 0', 'none', `stroke="${OLD.beardCol}" stroke-width="10" stroke-linecap="round"`), { x: lerp(220, 640, k) + 6, y: FLOOR - 270 });
      s += svgText('…', 860, 700, { size: 80, col: P.cream2, o: .6 });
      return s;
    },
    outro(lt, len, t) {
      return outroNight(t, { seed: 55, prop: rays(540, 860, t, 1, 12, 300, '#FFE6AE') + orb(540, 860, t, { r: 16, o: .9 }) });
    },
  },
};
STORY.segments.forEach((s, i) => s.idx = i);
window.STORY = STORY;
