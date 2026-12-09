// Estağfirullah — "gafr" kökü (örtmek; miğfer). Nûh 10-12; Peygamberimizin günde 70'ten fazla istiğfarı: Buhârî, Deavât 3.
// Hz. Nûh is a prophet: never drawn (orb).
const ESTAG = 'أَسْتَغْفِرُ اللّٰهَ';
const NUH = ['اسْتَغْفِرُوا رَبَّكُمْ إِنَّهُ كَانَ غَفَّارًا'];
function helmet(x, y, s = 1, o = 1, t = 0) {
  return g(circ(0, -10, 110, 'url(#glowGold)', `opacity="${f(.5 * o * 100) / 100}"`) + path('M-80 20 Q-84 -86 0 -96 Q84 -86 80 20 L60 20 L56 -10 L-56 -10 L-60 20Z', '#9AA6A8', `stroke="${P.gold}" stroke-width="4"`) +
    rect(-6, -10, 12, 60, '#9AA6A8') + path('M-70 -30 Q0 -60 70 -30', 'none', `stroke="${P.gold2}" stroke-width="4" opacity=".7"`), { x, y, s, o });
}
function stains(x, y, t, cover = 0) {
  const R = rnd(91); let s = '';
  for (let i = 0; i < 9; i++) s += circ(x + (R() - .5) * 260, y + (R() - .5) * 200, 18 + R() * 26, '#1A0E0A', `opacity="${f(.8 * (1 - cover) * 100) / 100}"`);
  return s + (cover > 0 ? g(path(`M${-170} 0 A170 150 0 0 1 170 0 Z`, P.gold2, `opacity="${f(.18 * cover * 100) / 100}"`) + path('M-170 0 A170 150 0 0 1 170 0', 'none', `stroke="${P.gold2}" stroke-width="5" opacity="${f(cover * 100) / 100}"`), { x, y: y + 110, sy: cover }) : '');
}

const STORY = {
  id: 'estagfirullah',
  label: "KELİMENİN SIRRI · İSTİĞFAR",
  source: 'NÛH 10-12 · BUHÂRÎ, DEAVÂT 3',
  caption: "Yıllarca dilimizden düşürmediğimiz “Estağfirullah” kelimesinin kökünde gizli bir anlam var 🛡️\n\nKelimenin kökü “gafr”: örtmek, üstünü kapatmak. Savaşta başı koruyan “miğfer” de aynı köktendir. Estağfirullah dediğinde, Allah'tan günahının üstünü örtmesini ve seni onun zararından korumasını istersin.\n\n“Rabbinizden bağışlanma dileyin; O çok bağışlayandır. Size gökten bol yağmur indirsin, mallarla ve oğullarla sizi desteklesin, size bahçeler ve ırmaklar versin.” (Nûh 10-12)\n\nPeygamberimiz (s.a.v.) günde yetmiş defadan fazla istiğfar ederdi. (Buhârî, Deavât 3)\n\n💚 Kaydet, sevdiklerine gönder.\n\n#estağfirullah #istiğfar #tövbe #dua #kuran #hadis #islam #imsakiye",
  segments: [
    { title: ['ESTAĞFİRULLAH', ''], scene: 'hook', zoom: .03,
      text: 'Günde belki onlarca kez söylüyoruz: Estağfirullah. Ama bu kelimenin kökünde gizli bir anlam var.' },
    { title: ['KÖKÜ:', 'GAFR'], scene: 'root',
      text: 'Kelimenin kökü gafr. Gafr; örtmek, üstünü kapatmak demektir. Savaşta başı koruyan miğfer de aynı köktendir.' },
    { title: ['ÜSTÜNÜ ÖRT', 'BENİ KORU'], scene: 'cover', frame: 'arch',
      text: "Yani estağfirullah dediğinde, Allah'tan günahının üstünü örtmesini ve seni onun zararından korumasını istersin. Bir miğfer gibi." },
    { title: ['NÛH', 'ALEYHİSSELAM'], scene: 'nuh',
      text: 'Nûh aleyhisselam kavmine şöyle dedi: Rabbinizden bağışlanma dileyin. O çok bağışlayandır.' },
    { title: ['YAĞMUR, RIZIK', 'BAHÇELER'], scene: 'rain',
      text: 'Size gökten bol yağmur indirsin, mallarla ve evlatlarla sizi desteklesin, size bahçeler ve ırmaklar versin.' },
    { title: ['GÜNDE', 'YETMİŞTEN FAZLA'], scene: 'seventy',
      text: 'Peygamberimiz ise günde yetmiş defadan fazla istiğfar ettiğini haber verdi.' },
    { title: ['BUGÜN', 'SEN DE SÖYLE'], scene: 'outro', zoom: .015,
      text: 'Bugün sen de söyle: Estağfirullah. Bu bilgiyi sevdiklerine gönder.' },
  ],
  scenes: {
    hook(lt, len, t) {
      let s = rect(0, 0, W, GROUND_Y, '#081F19') + stars(t, { n: 40, y0: 380, y1: 900, seed: 36, o: .6 }) + mihrabGlow(t, 540, FLOOR + 10, 520, 760, .9);
      return s + goldWord(ESTAG, 540, 800, { size: 110, o: prog(lt, .4, 1.6) });
    },
    root(lt, len, t, seg) {
      const tM = wt(seg.idx, 'miğfer') - (t - lt);
      let s = rect(0, 0, W, GROUND_Y, '#081F19') + stars(t, { n: 40, y0: 380, y1: 900, seed: 37, o: .5 });
      s += goldWord('غ ف ر', 540, 640, { size: 120, o: prog(lt, .3, 1.2), sub: 'G · F · R  =  ÖRTMEK' });
      s += helmet(540, 1000, 1.3, prog(lt, tM - .2, tM + .6), t) + svgText(loc('MİĞFER'), 540, 1120, { size: 40, col: P.gold2, weight: 900, o: prog(lt, tM, tM + .6) });
      return s;
    },
    cover(lt, len, t, seg) {
      const tO = wt(seg.idx, 'örtmesini') - (t - lt), tH = wt(seg.idx, 'miğfer') - (t - lt);
      let s = rect(0, 0, W, GROUND_Y, '#0A231C') + stars(t, { n: 40, y0: 380, y1: 900, seed: 38, o: .6 });
      s += figure({ x: 540, y: FLOOR, s: 1.4, dir: 1, t, pose: 'dua', robe: '#3F6E5C', wrap: P.cream, beardCol: '#2A211A' });
      s += stains(540, 760, t, prog(lt, tO - .2, tO + 1.2));
      s += shieldDome(540, FLOOR, 300, 420, t, prog(lt, tO + .5, tO + 1.6));
      s += helmet(540, 520, .8, prog(lt, tH - .3, tH + .5), t);
      return s;
    },
    nuh(lt, len, t) {
      let s = nightExterior(t, { rainO: 0, dawn: .2 }) + ground('#173A2C');
      s += g(circ(0, 0, 220, 'url(#glowGold)', 'opacity=".5"') + orb(0, 0, t, { r: 26 }), { x: 540, y: 820 });
      s += soundWaves(540, 820, t, prog(lt, .6, 1.6), { dir: 0, maxR: 300 });
      for (let i = 0; i < 5; i++) s += figure({ x: 140 + i * 200 + (i > 1 ? 60 : 0), y: FLOOR, s: .95, dir: i < 2 ? 1 : -1, t: t + i, pose: 'stand', ...MEN[i % 3], op: .8 });
      return s + arabicLines(NUH, 540, 560, { size: 44, o: prog(lt, 1, 2) });
    },
    rain(lt, len, t, seg) {
      const tB = wt(seg.idx, 'bahçeler') - (t - lt);
      let s = nightExterior(t, { rainO: 0, dawn: prog(lt, 0, len) }) + rain(t, { o: 1 - prog(lt, tB - 1, tB + 1) });
      s += rect(0, 1000, W, GROUND_Y - 1000, '#2E5A3A');
      const gk = prog(lt, tB - .8, tB + 1.2);
      if (gk > 0) s += appleTree(220, 1010, .9 * gk, t) + palm(880, 1010, 1.1 * gk, '#3E6E4A') + river(t, { y: 1060, h: 70 });
      s += coins(540, 980, 4, t, prog(lt, 2.5, 3.5));
      return s;
    },
    seventy(lt, len, t) {
      let s = rect(0, 0, W, GROUND_Y, '#061A15') + stars(t, { n: 50, y0: 380, y1: 1100, seed: 39, o: .8 }) + rays(540, 760, t, .8, 16, 900);
      const n = Math.floor(clamp((lt - .5) / (len - .8)) * 70);
      for (let i = 0; i < n; i++) { const a = i / 70 * Math.PI * 2 - Math.PI / 2, r = 300; s += circ(540 + Math.cos(a) * r, 780 + Math.sin(a) * r, 9, P.gold2, 'opacity=".9"'); }
      return s + svgText(String(n) + '+', 540, 810, { size: 120, col: P.gold2, weight: 900, font: 'Playfair Display' });
    },
    outro(lt, len, t) { return outroNight(t, { seed: 66, prop: goldWord(ESTAG, 540, 900, { size: 70 }) }); },
  },
};
STORY.segments.forEach((s, i) => s.idx = i);
window.STORY = STORY;
