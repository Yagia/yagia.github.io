// Susuz köpeğe su veren adam (Buhârî, Müsâkât 9; Müslim, Selâm 153)
const MAN = { robe: '#7A5A3A', wrap: '#E8DDC4', beardCol: '#3A2E22' };
const WELL_X = 640;

function wellScene(t, heat = 1) {
  return desertDay(t, { heat }) + palm(150, FLOOR - 4, .95, '#5E7A4A') + well(WELL_X, FLOOR, 1.2);
}
function boot(x, y, s = 1, full = 0) {
  return g(path('M-14 -40 L14 -40 L16 0 L30 8 L30 18 L-16 18 Z', '#6A4A2C') + (full ? path('M-12 -38 L12 -38 L12 -30 L-12 -30Z', '#8FD3E8') : ''), { x, y, s });
}

const STORY = {
  id: 'susuz-kopek',
  label: 'HADİS-İ ŞERİF · KISSA',
  source: 'BUHÂRÎ, MÜSÂKÂT 9 · MÜSLİM, SELÂM 153',
  caption: "Bir köpek yüzünden affedilen adam 🐕💧\n\nPeygamber Efendimiz (s.a.v.) anlattı: Susuzluktan nemli toprağı yalayan bir köpek gören adam, kuyuya yeniden inip mestini suyla doldurdu ve köpeği suladı. Allah ondan razı oldu ve onu bağışladı.\n\nSahâbe sordu: “Hayvanlar için de bize sevap var mı?” Buyurdu ki: “Her canlıya yapılan iyilikte sevap vardır.”\n\n📖 Buhârî, Müsâkât 9 · Müslim, Selâm 153\n\n💚 Kaydet, sevdiklerine gönder.\n\n#merhamet #hadis #hadisişerif #kıssa #hayvansevgisi #iyilik #islam #imsakiye",
  segments: [
    { title: ['BİR KÖPEK YÜZÜNDEN', 'AFFEDİLEN ADAM'], scene: 'thirst', zoom: .02,
      text: 'Peygamberimiz anlattı: Bir adam yolda giderken çok susadı.' },
    { title: ['ÇÖLDE', 'BİR KUYU'], scene: 'drink',
      text: 'Bir kuyu buldu. İçine indi, kana kana su içti ve yukarı çıktı.' },
    { title: ['KUYUNUN', 'BAŞINDA'], scene: 'dog',
      text: 'Kuyunun başında bir köpek gördü. Susuzluktan dili dışarıda, nemli toprağı yalıyordu.' },
    { title: ['TEKRAR', 'İNDİ'], scene: 'help',
      text: 'Adam: Bu köpek de benim gibi susamış, dedi. Tekrar kuyuya indi. Mestini suyla doldurdu, ağzıyla tutarak yukarı tırmandı ve köpeği suladı.' },
    { title: ['ALLAH', 'RAZI OLDU'], scene: 'forgiven',
      text: 'Allah onun bu davranışından razı oldu ve onu bağışladı.' },
    { title: ['HER CANLIYA', 'İYİLİK'], scene: 'outro', zoom: .015,
      text: "Sahâbe sordu: Ey Allah'ın Resûlü, hayvanlar için de bize sevap var mı? Peygamberimiz buyurdu: Her canlıya yapılan iyilikte sevap vardır. Bu kıssayı sevdiklerine gönder." },
  ],
  scenes: {
    thirst(lt, len, t) {
      const k = prog(lt, 0, len + .6, ease.lin);
      return desertDay(t) + palm(980, FLOOR - 4, .8, '#5E7A4A') + figure({ x: lerp(160, 520, k), y: FLOOR, s: 1.25, dir: 1, t, walk: 1, bob: 4, holding: 'staff', ...MAN });
    },
    drink(lt, len, t, seg) {
      const base = t - lt, tIn = wt(seg.idx, 'içine') - base, tOut = wt(seg.idx, 'yukarı') - base;
      let s = wellScene(t);
      const down = prog(lt, tIn, tIn + .8), up = prog(lt, tOut - .3, tOut + .6);
      const y = FLOOR + down * 260 - up * 260;
      s += g(figure({ x: WELL_X - 120 + down * 120 - up * 120, y, s: 1.2, dir: 1, t, pose: lt > tOut ? 'joy' : 'stand', ...MAN }), { o: 1 - down * (1 - up) });
      return s;
    },
    dog(lt, len, t) {
      let s = wellScene(t);
      s += figure({ x: WELL_X - 150, y: FLOOR, s: 1.2, dir: 1, t, pose: 'stand', ...MAN });
      s += dog(WELL_X + 230, FLOOR, 1.45, t, 0) + path(`M${WELL_X + 345} ${FLOOR - 100} q10 ${16 + Math.sin(t * 8) * 4} -4 24`, '#C0504A');
      return s;
    },
    help(lt, len, t, seg) {
      const base = t - lt, tDown = wt(seg.idx, 'tekrar') - base, tUp = wt(seg.idx, 'ağzıyla') - base, tGive = wt(seg.idx, 'köpeği') - base;
      let s = wellScene(t);
      const down = prog(lt, tDown, tDown + .8), up = prog(lt, tUp, tUp + 1.4);
      const out = 1 - down + up;
      const mx = lt < tGive ? WELL_X - 150 : lerp(WELL_X - 150, WELL_X + 110, prog(lt, tGive - .4, tGive + .6));
      s += g(figure({ x: lt > tUp ? mx : WELL_X - 150 + down * 150, y: FLOOR + (1 - clamp(out)) * 260, s: 1.2, dir: 1, t, pose: lt > tGive ? 'offer' : 'stand', ...MAN }), { o: clamp(out) });
      if (lt > tUp) s += boot(mx + 66, FLOOR - 150, 1.1, 1);
      const drink = prog(lt, tGive, tGive + .6);
      s += dog(WELL_X + 260, FLOOR, 1.45, t, 0);
      if (drink > 0) for (let i = 0; i < 4; i++) { const ph = (t * 1.6 + i * .25) % 1; s += circ(WELL_X + 200 + ph * 30, FLOOR - 130 + ph * 60, 5, '#8FD3E8', `opacity="${f(drink * (1 - ph) * 100) / 100}"`); }
      return s;
    },
    forgiven(lt, len, t) {
      let s = wellScene(t, 0) + rays(540, 420, t, prog(lt, 0, 1.5), 14, 1000, '#FFF2D0') + circ(540, 520, 360, 'url(#glowGold)', `opacity="${f(prog(lt, 0, 1.5) * .55 * 100) / 100}"`);
      s += figure({ x: WELL_X - 160, y: FLOOR, s: 1.2, dir: 1, t, pose: 'dua', ...MAN });
      s += dog(WELL_X + 200, FLOOR, 1.4, t, 1);
      return s;
    },
    outro(lt, len, t) {
      let s = rect(0, 0, W, GROUND_Y, '#061A15') + stars(t, { n: 50, y0: 380, y1: 1100, seed: 41, o: .8 }) + rays(540, 760, t, .8, 16, 900);
      s += lantern(150, 520, 1, t, 0) + lantern(930, 560, 1, t, 1.3) + lantern(300, 440, .7, t, 2.1) + lantern(780, 430, .7, t, .7);
      s += mihrabGlow(t, 540, FLOOR + 10, 440, 640) + dog(540, FLOOR, .8, t, 1);
      return s;
    },
  },
};
STORY.segments.forEach((s, i) => s.idx = i);
window.STORY = STORY;
