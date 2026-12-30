// "Elhamdülillah" kelimesinin anlamı — "Elhamdülillah mîzanı doldurur; Sübhânallah ve elhamdülillah gökle yer arasını doldurur"
// (Ebû Mâlik el-Eş'arî: Müslim, Tahâret 1 / 223); "Allah, bir şey yiyip içtikten sonra hamdeden kulundan razı olur"
// (Enes: Müslim, Zikir 89 / 2734). No prophet is drawn.
const HAMD = 'الْحَمْدُ لِلّٰهِ';
const KUL = { robe: '#3F6E5C', wrap: P.cream, beardCol: '#2A211A' };

// big balance; tilt > 0 = right pan down; inner contents drawn on each pan
function bigScale(x, y, s = 1, tilt = 0, left = '', right = '') {
  const a = tilt * 16, r = a * Math.PI / 180, dx = Math.cos(r) * 230, dy = Math.sin(r) * 230;
  const pan = (px, py, inner) => g(line(-60, -130, 0, 0, P.gold, 3) + line(60, -130, 0, 0, P.gold, 3) + line(0, -130, 0, 0, P.gold, 3) +
    path('M-110 0 Q0 60 110 0Z', P.gold, `stroke="${P.goldD}" stroke-width="3"`) + inner, { x: px, y: py + 130 });
  return g(rect(-10, -330, 20, 330, P.gold) + path('M-90 0 L90 0 L60 -26 L-60 -26Z', P.goldD) +
    g(rect(-240, -6, 480, 12, P.gold2, 6), { y: -330, r: a }) + circ(0, -336, 16, P.gold2) +
    pan(-dx, -330 - dy, left) + pan(dx, -330 + dy, right), { x, y, s });
}
function goldArabic(str, x, y, size = 96, o = 1) {
  return g(circ(0, -size * .3, size * 2, 'url(#glowSoft)') + `<text x="0" y="0" text-anchor="middle" direction="rtl" font-family="Amiri" font-weight="700" font-size="${size}" fill="${P.gold2}">${str}</text>`, { x, y, o });
}
function bread(x, y, s = 1) { return g(`<ellipse cx="0" cy="0" rx="60" ry="22" fill="#C9944E"/>` + path('M-36 -8 Q0 -18 36 -8', 'none', 'stroke="#8A5A2A" stroke-width="4" opacity=".6"'), { x, y, s }); }
function cup(x, y, s = 1) { return g(path('M-26 -60 L26 -60 L20 0 L-20 0Z', '#B08A4A', `stroke="${P.goldD}" stroke-width="3"`) + `<ellipse cx="0" cy="-60" rx="26" ry="7" fill="#7AB8C8"/>`, { x, y, s }); }

const STORY = {
  id: 'elhamdulillah',
  label: 'BİR KELİMENİN SIRRI',
  source: 'MÜSLİM, TAHÂRET 1 · MÜSLİM, ZİKİR 89',
  caption: "Günde kaç kere “Elhamdülillah” diyorsun? Bu kelimenin terazide ne kadar ağır geldiğini biliyor musun? 🤍\n\nالْحَمْدُ لِلّٰهِ — “Hamd Allah'a mahsustur.” Baştaki “el” hepsini kapsar: her övgü, her güzellik sonunda O'na aittir. Şükür bir nimete karşılık yapılır; hamd ise O övgüye layık olduğu için her hâlde yapılır.\n\nPeygamberimiz (s.a.v.) buyurdu: “Elhamdülillah mîzanı doldurur. Sübhânallah ve elhamdülillah gökle yer arasını doldurur.” (Müslim, Tahâret 1)\n\n“Allah, bir şey yedikten sonra hamdeden, bir şey içtikten sonra hamdeden kulundan razı olur.” (Müslim, Zikir 89)\n\n💬 Yorumlara “Elhamdülillah” yaz. 💚 Kaydet, sevdiklerine gönder.\n\n#elhamdülillah #hamd #şükür #zikir #hadis #dua #islam #imsakiye",
  segments: [
    { title: ['ELHAMDÜLİLLAH’IN', 'GİZLİ ANLAMI'], scene: 'hook', zoom: .03,
      text: 'Günde belki on kere Elhamdülillah diyoruz. Ama bu kelimenin terazide ne kadar ağır geldiğini biliyor musun?' },
    { title: ['“EL” HAMD', 'BÜTÜN ÖVGÜ'], scene: 'meaning', frame: 'arch',
      text: "Elhamdülillah, sadece teşekkürler Allah'ım demek değil. Baştaki el, hepsi demek. Her övgü, her güzellik, kimden gelirse gelsin, sonunda Allah'a aittir." },
    { title: ['HAMD', 'ŞÜKÜRDEN GENİŞ'], scene: 'sukur',
      text: 'Şükür, bir nimete karşılık yapılır. Hamd ise nimet gelse de gelmese de yapılır. Çünkü O, her hâlde övgüye layıktır.' },
    { title: ['MİZANI', 'DOLDURUR'], scene: 'mizan', frame: 'arch',
      text: 'Peygamberimiz buyurdu: Elhamdülillah, mîzanı doldurur. Sübhânallah ve elhamdülillah ise, gökle yer arasını doldurur.' },
    { title: ['YEDİKTEN', 'İÇTİKTEN SONRA'], scene: 'sofra',
      text: 'Bir hadiste de şöyle buyrulur: Allah, bir şey yiyip içtikten sonra kendisine hamd eden kulundan razı olur.' },
    { title: ['BUGÜN', 'FARKINDA SÖYLE'], scene: 'outro', zoom: .015,
      text: "Bugün Elhamdülillah derken, bütün övgünün O'na ait olduğunu düşünerek söyle. Sevdiklerine de gönder." },
  ],
  scenes: {
    hook(lt, len, t) {
      let s = rect(0, 0, W, GROUND_Y, '#061A15') + stars(t, { n: 60, y0: 380, y1: 1100, seed: 81, o: .8 }) + rays(540, 820, t, .6, 14, 900);
      const k = prog(lt, len * .45, len * .9);
      s += bigScale(540, FLOOR, 1.1, k, '', goldArabic(HAMD, 0, -12, 54));
      const n = clamp(Math.floor(lt / (len * .4) * 10), 1, 10);
      s += g(svgText('×' + n, 0, 0, { size: 64, col: P.gold2, weight: 900 }), { x: 860, y: 560, o: 1 - k });
      return s;
    },
    meaning(lt, len, t, seg) {
      const base = t - lt, tE = wt(seg.idx, 'baştaki') - base, tH = wt(seg.idx, 'her') - base, tA = wt(seg.idx, "allah'a") - base;
      let s = rect(0, 0, W, GROUND_Y, '#081F19') + stars(t, { n: 50, y0: 380, y1: 1100, seed: 82, o: .6 });
      s += goldArabic(HAMD, 540, 620, 110, prog(lt, 0, .8));
      if (lt > tE - .2) s += g(rect(-150, -46, 300, 80, '#0F3328', 16, `stroke="${P.gold}" stroke-width="3"`) + svgText(loc('“EL” = HEPSİ'), 0, 12, { size: 40, col: P.gold2, weight: 900 }), { x: 540, y: 740, o: prog(lt, tE - .2, tE + .4) });
      const icons = [sun(0, 0, 26), tree(0, 60, .35, '#3E6E4A'), apple(0, 0, 1.4), circ(0, 0, 26, '#9AD0E0'), datesBasket(0, 20, .8), lantern(0, 0, .6, t)];
      const conv = prog(lt, tA - .4, tA + 1.2);
      icons.forEach((ic, i) => { const a = i / icons.length * Math.PI * 2 + t * .2, r = lerp(330, 0, conv); s += g(ic, { x: 540 + Math.cos(a) * r, y: 960 + Math.sin(a) * r * .45, o: prog(lt, tH - .2 + i * .12, tH + .3 + i * .12) * (1 - conv * .9) }); });
      if (conv > 0) s += circ(540, 960, 160, 'url(#glowGold)', `opacity="${f(conv * .9 * 100) / 100}"`);
      return s;
    },
    sukur(lt, len, t, seg) {
      const base = t - lt, tH = wt(seg.idx, 'hamd') - base, tC = wt(seg.idx, 'çünkü') - base;
      let s = rect(0, 0, W, GROUND_Y, '#061A15') + stars(t, { n: 40, y0: 380, y1: 1100, seed: 83, o: .6 });
      const kR = prog(lt, tH - .2, tH + .5);
      s += g(rect(-200, -320, 400, 560, '#0F3328', 26, `stroke="${P.goldD}" stroke-width="3"`) + svgText(loc('ŞÜKÜR'), 0, -250, { size: 46, col: P.cream, weight: 900 }) +
        giftLike(0, -60, t) + path('M0 30 L0 90 M-20 70 L0 90 L20 70', 'none', `stroke="${P.gold}" stroke-width="6" stroke-linecap="round"`) + heartIcon(0, 160, t), { x: 290, y: 820, o: prog(lt, 0, .6) });
      s += g(rect(-200, -320, 400, 560, '#123B2E', 26, `stroke="${P.gold2}" stroke-width="4"`) + svgText(loc('HAMD'), 0, -250, { size: 46, col: P.gold2, weight: 900 }) +
        g(sun(-70, -90, 24) + moon(70, -90, 24), {}) + svgText(loc('HER HÂLDE'), 0, 40, { size: 38, col: P.gold2, weight: 900 }) +
        circ(0, 140, 90, 'url(#glowGold)', `opacity="${f((.5 + .2 * Math.sin(t * 3)) * 100) / 100}"`) + svgText('∞', 0, 170, { size: 90, col: P.gold2, weight: 900 }), { x: 790, y: 820, o: kR, s: .9 + .1 * kR + (lt > tC ? .03 * Math.sin(t * 4) : 0) });
      return s;
    },
    mizan(lt, len, t, seg) {
      const base = t - lt, tD = wt(seg.idx, 'doldurur') - base, tG = wt(seg.idx, 'gökle') - base;
      let s = rect(0, 0, W, GROUND_Y, '#081F19') + stars(t, { n: 60, y0: 380, y1: 1100, seed: 84, o: .7 });
      const fill = prog(lt, tG - .2, tG + 1.6);
      if (fill > 0) s += rect(0, lerp(GROUND_Y, 360, fill), W, GROUND_Y, 'url(#glowSoft)') + rays(540, 760, t, fill, 18, 1000);
      s += bigScale(540, FLOOR, 1.15, prog(lt, tD - .4, tD + .8, ease.back), '', goldArabic(HAMD, 0, -12, 54));
      return s;
    },
    sofra(lt, len, t, seg) {
      const base = t - lt, tH = wt(seg.idx, 'hamd') - base, tR = wt(seg.idx, 'razı') - base;
      let s = warmRoom(t, 0, { window: true, dawnAt: 2 });
      s += path(`M200 ${FLOOR - 6} L880 ${FLOOR - 6} L840 ${FLOOR - 40} L240 ${FLOOR - 40}Z`, '#8A4A36');
      s += figure({ x: 540, y: FLOOR - 20, s: 1.3, dir: 1, sit: true, t, pose: lt > tH - .3 ? 'dua' : 'hold', ...KUL });
      s += bread(330, FLOOR - 44, .9) + cup(760, FLOOR - 40, 1) + datesBasket(400, FLOOR - 40, .6);
      if (lt > tH - .3) s += goldArabic(HAMD, 540, 640, 64, prog(lt, tH - .3, tH + .4));
      if (lt > tR - .3) s += circ(540, FLOOR - 200, 220, 'url(#glowGold)', `opacity="${f(prog(lt, tR - .3, tR + .6) * (.5 + .15 * Math.sin(t * 3)) * 100) / 100}"`);
      return s;
    },
    outro(lt, len, t) {
      return outroNight(t, { seed: 85, prop: goldArabic(HAMD, 540, 860, 76) });
    },
  },
};
function giftLike(x, y, t) { return g(datesBasket(0, 0, 1) + coins(80, 0, 3, t), { x, y }); }
function heartIcon(x, y, t) { return g(path('M0 30 C-60 -10 -40 -60 0 -30 C40 -60 60 -10 0 30Z', '#C8463A', `stroke="${P.gold2}" stroke-width="3"`), { x, y, s: 1 + .05 * Math.sin(t * 5) }); }
STORY.segments.forEach((s, i) => s.idx = i);
window.STORY = STORY;
