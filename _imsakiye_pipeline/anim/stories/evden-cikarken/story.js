// Evden çıkarken okunan dua (Ebû Dâvûd, Edeb 103 / 5095; Tirmizî, Deavât 34 / 3426) — Enes b. Mâlik
const DUA_AR = ['بِسْمِ اللّٰهِ تَوَكَّلْتُ عَلَى اللّٰهِ', 'لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللّٰهِ'];
const MAN = { robe: '#3F6E5C', wrap: '#EFE6D2', beardCol: '#3A2E22' };
const DOOR_X = 640;

function homeFront(t, open = 0) {
  let s = nightTown(t, { day: 1 });
  s += rect(DOOR_X - 230, FLOOR - 470, 460, 470, '#C9A877') + rect(DOOR_X - 240, FLOOR - 486, 480, 20, '#A88A5A');
  s += rect(DOOR_X - 190, FLOOR - 400, 80, 80, '#5A3E26', 8) + rect(DOOR_X + 110, FLOOR - 400, 80, 80, '#5A3E26', 8);
  s += door(DOOR_X, FLOOR, { w: 150, h: 260, open });
  s += g(path('M0 0 Q-20 -40 0 -80 Q20 -40 0 0Z', '#4E8A4A') + path('M-6 0 L6 0 L10 30 L-10 30Z', '#A0683A'), { x: DOOR_X - 150, y: FLOOR - 30 });
  return s;
}
function badge(x, y, label, k, t) {
  if (k <= 0) return '';
  return g(circ(0, 0, 70, 'url(#glowGold)', 'opacity=".7"') + circ(0, 0, 44, '#0C2A20', `stroke="${P.gold}" stroke-width="4"`) +
    path('M0 -22 L6 -7 L22 -6 L10 4 L14 20 L0 11 L-14 20 L-10 4 L-22 -6 L-6 -7Z', P.gold2) + svgText(loc(label), 0, 82, { size: 30, col: P.cream, ls: 2 }), { x, y, s: 1.3 * ease.back(k), o: clamp(k * 2) });
}
const walker = (lt, len, t, x0, x1, extra = {}) => figure({ x: lerp(x0, x1, prog(lt, 0, len + .4, ease.lin)), y: FLOOR, s: 1.2, dir: 1, t, walk: 1, ...MAN, ...extra });

const STORY = {
  id: 'evden-cikarken',
  label: 'HADİS-İ ŞERİF · DUA',
  source: 'EBÛ DÂVÛD, EDEB 103 · TİRMİZÎ, DEAVÂT 34',
  caption: "Evden çıkarken bunu söyle 🚪🤲\n\nPeygamberimiz (s.a.v.) buyurdu: Kim evinden çıkarken\n\nبِسْمِ اللّٰهِ تَوَكَّلْتُ عَلَى اللّٰهِ لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللّٰهِ\nBismillâhi tevekkeltü alallah, lâ havle ve lâ kuvvete illâ billâh.\n“Allah'ın adıyla. Allah'a tevekkül ettim. Güç ve kuvvet ancak Allah'tandır.”\n\nderse, ona: “Hidayete erdirildin, ihtiyacın görüldü, korundun” denir ve şeytan ondan uzaklaşır. (Tirmizî, Deavât 34)\n\nBir şeytan diğerine der ki: “Hidayete erdirilmiş, ihtiyacı görülmüş ve korunmuş bir adama ne yapabilirsin?” (Ebû Dâvûd, Edeb 103)\n\n💚 Kaydet, sevdiklerine gönder.\n\n#dua #evdençıkarkendua #sünnet #hadis #tevekkül #korunma #islam #imsakiye",
  segments: [
    { title: ['EVDEN ÇIKARKEN', 'BUNU SÖYLE'], scene: 'hook', zoom: .03,
      text: 'Evden çıkarken söylenecek tek bir cümle var. Söyleyene üç müjde verilir. Bunu Peygamberimiz öğretti.' },
    { title: ['KAPIDAN', 'ÇIKARKEN'], scene: 'door',
      text: 'Peygamberimiz buyurdu: Kim evinden çıkarken şöyle derse:' },
    { title: ['BİSMİLLÂHİ', 'TEVEKKELTÜ ALALLAH'], scene: 'dua', lead: .2,
      text: "Bismillâhi tevekkeltü alallah, lâ havle ve lâ kuvvete illâ billâh. Allah'ın adıyla. Allah'a tevekkül ettim. Güç ve kuvvet ancak Allah'tandır." },
    { title: ['ÜÇ', 'MÜJDE'], scene: 'three',
      text: 'Ona şöyle denir: Hidayete erdirildin, ihtiyacın görüldü, korundun. Ve şeytan ondan uzaklaşır.' },
    { title: ['ŞEYTAN', 'ÇARESİZ KALIR'], scene: 'devil',
      text: 'Bir şeytan diğerine der ki: Hidayete erdirilmiş, ihtiyacı görülmüş ve korunmuş bir adama ne yapabilirsin?' },
    { title: ['YARIN SABAH', 'KAPIDA SÖYLE'], scene: 'outro', zoom: .015,
      text: 'Yarın sabah kapıdan çıkarken bunu söyle. Sevdiklerine de gönder.' },
  ],
  scenes: {
    hook(lt, len, t) {
      let s = homeFront(t, 1);
      const ak = prog(lt, .4, 1.6);
      s += rect(170, 400, 740, 190, '#061A15', 40, `opacity="${f(ak * .78 * 100) / 100}"`) + arabicLines(DUA_AR, 540, 470, { size: 52, gap: 82, o: ak });
      s += figure({ x: 470, y: FLOOR, s: 1.25, dir: 1, t, pose: 'stand', ...MAN });
      return s + shieldDome(470, FLOOR + 6, 160, 300, t, prog(lt, 1, 2.4));
    },
    door(lt, len, t, seg) {
      const tC = wt(seg.idx, 'çıkarken') - (t - lt);
      const op = prog(lt, tC - .6, tC + .3);
      let s = homeFront(t, op);
      const wk = prog(lt, tC, tC + 1.6, ease.out);
      if (op > .5) s += figure({ x: lerp(DOOR_X, 450, wk), y: FLOOR, s: 1.2, dir: -1, t, walk: wk < 1 ? 1 : 0, ...MAN, op: clamp(op * 2 - 1) });
      return s;
    },
    dua(lt, len, t, seg) {
      const base = t - lt, tB = wt(seg.idx, 'bismillâhi') - base, tM = wt(seg.idx, "allah'ın") - base;
      let s = homeFront(t, 1);
      s += rect(0, 0, W, GROUND_Y, '#03110D', `opacity="${f(.55 * prog(lt, 0, .8) * 100) / 100}"`);
      s += circ(540, 560, 420, 'url(#glowGold)', `opacity="${f(.35 * prog(lt, tB, tB + 1.5) * 100) / 100}"`);
      s += arabicLines(DUA_AR, 540, 520, { size: 58, gap: 92, o: prog(lt, tB - .2, tB + 1) });
      s += g(svgText(loc('Bismillâhi tevekkeltü alallah,'), 0, 0, { size: 34, o: .85 }) + svgText(loc('lâ havle ve lâ kuvvete illâ billâh'), 0, 48, { size: 34, o: .85 }), { x: 540, y: 720, o: prog(lt, tB + 1, tB + 2) * (1 - .5 * prog(lt, tM - .2, tM + .4)) });
      s += figure({ x: 450, y: FLOOR, s: 1.2, dir: 1, t, pose: 'dua', ...MAN });
      return s + shieldDome(450, FLOOR + 6, 160, 300, t, prog(lt, tM, tM + 1.5));
    },
    three(lt, len, t, seg) {
      const base = t - lt, tH = wt(seg.idx, 'hidayete') - base, tI = wt(seg.idx, 'ihtiyacın') - base, tK = wt(seg.idx, 'korundun') - base, tS = wt(seg.idx, 'şeytan') - base;
      let s = nightTown(t, { day: 1 });
      s += badge(260, 560, 'HİDAYET', prog(lt, tH - .1, tH + .6, ease.lin), t) + badge(540, 520, 'KİFAYET', prog(lt, tI - .1, tI + .6, ease.lin), t) + badge(820, 560, 'KORUNMA', prog(lt, tK - .1, tK + .6, ease.lin), t);
      const sx = lerp(300, 620, prog(lt, 0, len + .4, ease.lin));
      s += walker(lt, len, t, 300, 620) + shieldDome(sx, FLOOR + 6, 160, 300, t, 1);
      const sk = prog(lt, tS - .2, tS + 1.8);
      if (sk > 0) s += smoke(lerp(sx + 260, 1150, sk), FLOOR - 40, t, .4 + .6 * sk, { n: 8, seed: 31, spread: 70, col: '#2A2630', o: .7, blur: 'url(#blur20)' });
      return s;
    },
    devil(lt, len, t, seg) {
      const base = t - lt, tN = wt(seg.idx, 'ne') - base;
      let s = nightTown(t, { day: 1 });
      const sx = lerp(420, 700, prog(lt, 0, len + .4, ease.lin));
      // two shadows whisper at the edges, then give up and fade
      const gone = prog(lt, tN - .2, len);
      s += smoke(lerp(150, 40, gone), FLOOR - 40, t, .4 + .6 * gone, { n: 8, seed: 41, spread: 70, col: '#2A2630', o: .7, blur: 'url(#blur20)' }) + smoke(lerp(960, 1080, gone), FLOOR - 40, t, .4 + .6 * gone, { n: 8, seed: 43, spread: 70, col: '#2A2630', o: .7, blur: 'url(#blur20)' });
      s += walker(lt, len, t, 420, 700) + shieldDome(sx, FLOOR + 6, 160, 300, t, 1);
      return s;
    },
    outro(lt, len, t) {
      let s = rect(0, 0, W, GROUND_Y, '#061A15') + stars(t, { n: 50, y0: 380, y1: 1100, seed: 41, o: .8 }) + rays(540, 760, t, .8, 16, 900);
      s += lantern(150, 520, 1, t, 0) + lantern(930, 560, 1, t, 1.3);
      s += mihrabGlow(t, 540, FLOOR + 10, 560, 700);
      s += arabicLines(DUA_AR, 540, 760, { size: 48, gap: 80 });
      s += door(540, FLOOR, { w: 110, h: 190, open: .7 });
      return s;
    },
  },
};
STORY.segments.forEach((s, i) => s.idx = i);
window.STORY = STORY;
