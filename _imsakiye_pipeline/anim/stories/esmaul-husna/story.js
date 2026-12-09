// Esmâ-i Hüsnâ — "Allah'ın 99 ismi vardır, kim onları ihsâ ederse cennete girer" (Buhârî, Tevhîd 12; Müslim, Zikir 5);
// A'râf 180; kuşların rızkı: Tirmizî, Zühd 33. Names shown as golden calligraphy.
function bird(x, y, t, s = 1, ph = 0) {
  const w = Math.sin(t * 9 + ph) * 18;
  return g(path(`M0 0 Q-20 ${-10 - w} -44 ${-4 - w} Q-22 2 0 6 Q22 2 44 ${-4 - w} Q20 ${-10 - w} 0 0Z`, '#E6D6B4'), { x, y, s });
}
function nameCard(ar, tr, mean, x, y, o, t) {
  if (o <= 0) return '';
  return g(goldWord(ar, 0, 0, { size: 120, o: 1 }) + svgText(loc(tr), 0, 90, { size: 52, col: P.gold2, weight: 900 }) + svgText(loc(mean), 0, 146, { size: 36, col: P.cream, weight: 700 }), { x, y, o, s: .9 + .1 * o });
}
function nightSky(t, seed) { return rect(0, 0, W, GROUND_Y, '#061A15') + stars(t, { n: 70, y0: 360, y1: 1150, seed, o: .9 }); }

const STORY = {
  id: 'esmaul-husna',
  label: 'ESMÂ-İ HÜSNÂ',
  source: "BUHÂRÎ, TEVHÎD 12 · A'RÂF 180 · TİRMİZÎ, ZÜHD 33",
  caption: "Allah'ın 99 ismi. Kaçını biliyorsun? 🤍\n\nPeygamberimiz (s.a.v.) buyurdu: “Allah'ın doksan dokuz ismi vardır. Kim onları ihsâ ederse cennete girer.” (Buhârî, Tevhîd 12) Âlimler ihsâyı; ezberlemek, anlamını kavramak ve gereğince yaşamak diye açıkladı.\n\nEr-Rezzâk: Rızkı veren. “Allah'a gereği gibi tevekkül etseydiniz, kuşları rızıklandırdığı gibi sizi de rızıklandırırdı; sabah aç çıkarlar, akşam tok dönerler.” (Tirmizî, Zühd 33)\nEl-Gaffâr: Günahları tekrar tekrar bağışlayan.\nEl-Vedûd: Kullarını çok seven.\nEs-Semî: Her şeyi işiten.\n\n“En güzel isimler Allah'ındır. O'na o isimlerle dua edin.” (A'râf 180)\n\n💬 Yorumlara bildiğin bir ismi yaz. 💚 Kaydet, sevdiklerine gönder.\n\n#esmaulhüsna #allahın99ismi #esma #zikir #dua #hadis #islam #imsakiye",
  segments: [
    { title: ["ALLAH'IN", '99 İSMİ'], scene: 'hook', zoom: .03,
      text: "Allah'ın doksan dokuz ismi var. Peygamberimiz bu isimler için büyük bir müjde verdi." },
    { title: ['BÜYÜK', 'MÜJDE'], scene: 'promise',
      text: "Buyurdu ki: Allah'ın doksan dokuz ismi vardır. Kim onları ihsâ ederse cennete girer. Âlimler ihsâyı; ezberlemek, anlamını kavramak ve gereğince yaşamak diye açıkladı." },
    { title: ['ER-REZZÂK', ''], scene: 'rezzak',
      text: 'Er-Rezzâk: Rızkı veren. Kuşlara bak. Sabah aç çıkarlar, akşam tok dönerler.' },
    { title: ['EL-GAFFÂR', ''], scene: 'gaffar', frame: 'arch',
      text: 'El-Gaffâr: Günahları tekrar tekrar bağışlayan. Kaç kere dönersen dön, kapısı kapanmaz.' },
    { title: ['EL-VEDÛD', 'ES-SEMÎ'], scene: 'vedud',
      text: 'El-Vedûd: Kullarını çok seven. Es-Semî: Kalbinden geçen en gizli duayı bile işiten.' },
    { title: ['O İSİMLERLE', 'DUA EDİN'], scene: 'outro', zoom: .015,
      text: "Allah buyurur: En güzel isimler Allah'ındır. O'na o isimlerle dua edin. Sen kaç tanesini biliyorsun? Yorumlara yaz, sevdiklerine gönder." },
  ],
  scenes: {
    hook(lt, len, t) {
      let s = nightSky(t, 81) + mihrabGlow(t, 540, FLOOR + 10, 540, 780, .9);
      const n = Math.floor(clamp((lt - .3) / 2.4) * 99);
      for (let i = 0; i < n; i++) { const a = i / 99 * Math.PI * 2 - Math.PI / 2; s += circ(540 + Math.cos(a) * 320, 760 + Math.sin(a) * 320, 7, P.gold2, `opacity="${f((.6 + .4 * Math.sin(t * 3 + i)) * 100) / 100}"`); }
      return s + svgText(String(n), 540, 800, { size: 130, col: P.gold2, weight: 900, font: 'Playfair Display' });
    },
    promise(lt, len, t, seg) {
      const tC = wt(seg.idx, 'cennete') - (t - lt);
      let s = nightSky(t, 82) + rays(540, 760, t, prog(lt, tC - .3, tC + 1.2), 18, 900, '#FFE6AE');
      s += g(path(archPath(0, 0, 300, 420), '#0C2A20') + archFrame(0, 0, 300, 420, { glow: 1 }) + g(path(archPath(0, 0, 300, 420), 'url(#glowWarm)'), { o: prog(lt, tC - .3, tC + 1) }), { x: 540, y: FLOOR });
      ['ezberlemek', 'kavramak', 'yaşamak'].forEach((w, i) => { const tw = wt(seg.idx, w) - (t - lt); const a = prog(lt, tw - .1, tw + .4, ease.back); if (a > 0) s += g(rect(-150, -40, 300, 70, '#0F3328', 16, `stroke="${P.gold}" stroke-width="3"`) + svgText(loc(['EZBERLE', 'ANLA', 'YAŞA'][i]), 0, 12, { size: 38, col: P.cream, weight: 900 }), { x: 200 + i * 340, y: 520, s: a }); });
      return s;
    },
    rezzak(lt, len, t, seg) {
      const tS = wt(seg.idx, 'sabah') - (t - lt), tA = wt(seg.idx, 'akşam') - (t - lt);
      const dusk = prog(lt, tA - .5, tA + 1.2);
      let s = nightExterior(t, { rainO: 0, dawn: 1 - dusk * .7, sunY: lerp(860, 1040, dusk) }) + ground('#1E3A2C') + tree(860, FLOOR, 1.1, '#2E5A3A');
      for (let i = 0; i < 4; i++) { const k = prog(lt, tS - .2 + i * .15, tA + .5, ease.lin); const x = 860 - Math.sin(k * Math.PI) * 500 - i * 30, y = 820 - Math.sin(k * Math.PI) * 300 + i * 40; s += bird(x, y, t, .9, i); }
      return s + nameCard('الرَّزَّاق', 'ER-REZZÂK', 'Rızkı veren', 540, 540, prog(lt, .2, 1), t);
    },
    gaffar(lt, len, t) {
      let s = nightSky(t, 83) + mihrabGlow(t, 540, FLOOR + 10, 520, 760, .8);
      s += figure({ x: 540, y: FLOOR, s: 1.35, dir: 1, t, pose: 'dua', robe: '#3F6E5C', wrap: P.cream, beardCol: '#2A211A' });
      s += rain(t, { o: .25, color: P.gold2 });
      return s + nameCard('الْغَفَّار', 'EL-GAFFÂR', 'Tekrar tekrar bağışlayan', 540, 520, prog(lt, .2, 1), t);
    },
    vedud(lt, len, t, seg) {
      const tS = wt(seg.idx, 'es-semî') - (t - lt);
      let s = nightSky(t, 84);
      s += nameCard('الْوَدُود', 'EL-VEDÛD', 'Kullarını çok seven', 540, 640, vis(lt, .2, tS - .1, .5), t);
      s += nameCard('السَّمِيع', 'ES-SEMÎ', 'Her şeyi işiten', 540, 640, prog(lt, tS - .1, tS + .6), t);
      s += figure({ x: 540, y: FLOOR, s: 1.2, dir: 1, t, sit: true, pose: 'dua', robe: '#4E6A8A', wrap: P.cream, beardCol: '#2A211A' });
      s += soundWaves(540, FLOOR - 190, t, prog(lt, tS, tS + 1), { dir: 0, maxR: 220 });
      return s;
    },
    outro(lt, len, t) { return outroNight(t, { seed: 85, prop: svgText('99', 540, 930, { size: 110, col: P.gold2, weight: 900, font: 'Playfair Display' }) }); },
  },
};
STORY.segments.forEach((s, i) => s.idx = i);
window.STORY = STORY;
