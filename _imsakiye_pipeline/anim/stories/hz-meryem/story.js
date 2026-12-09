// Hz. Meryem — mihrapta rızık (Âl-i İmrân 35-39). Hz. Zekeriyya is a prophet: never drawn, an orb of light.
// Meryem is shown as a faceless, veiled figure (as all characters).
const MERYEM = { robe: '#E6DCC8', scarf: '#F4EEE2', beard: false, wrap: null };
const ANNE = { robe: '#5A4A5E', scarf: '#7A6A80', beard: false, wrap: null };
const RIZIK = 'إِنَّ اللّٰهَ يَرْزُقُ مَنْ يَشَاءُ بِغَيْرِ حِسَابٍ';

function fruitBowl(x, y, t, o = 1, s = 1) {
  let fr = '';
  const cols = ['#C8463A', '#E0A43A', '#7A3E7A', '#9AB84A', '#E07A3A'];
  for (let i = 0; i < 7; i++) fr += circ(-42 + (i % 4) * 28 + (i > 3 ? 14 : 0), -14 - (i > 3 ? 24 : 0), 16, cols[i % 5]);
  return g(circ(0, -20, 120, 'url(#glowGold)', `opacity="${f(.5 * o * 100) / 100}"`) + fr + path('M-70 -6 Q0 46 70 -6Z', '#C9A265') + rect(-72, -10, 144, 10, '#E2C48A', 4) +
    `<path d="M0 -80 l4 -12 l4 12 l12 4 l-12 4 l-4 12 l-4 -12 l-12 -4z" fill="#FFF6DA" opacity="${f((.5 + .5 * Math.sin(t * 4)) * o * 100) / 100}"/>`, { x, y, o, s });
}
function sanctuary(t) {
  let s = rect(0, 0, W, GROUND_Y, '#0A231C') + stars(t, { n: 30, y0: 380, y1: 700, seed: 13, o: .5 });
  s += mihrabGlow(t, 540, FLOOR + 10, 600, 820, 1);
  s += lantern(170, 460, .9, t, 0) + lantern(910, 470, .9, t, 1.5);
  return s + rect(0, FLOOR - 4, W, GROUND_Y - FLOOR + 4, '#2A1C10');
}

const STORY = {
  id: 'hz-meryem',
  label: "KUR'AN KISSASI",
  source: "ÂL-İ İMRÂN 35-39",
  caption: "Kur'an'da adıyla anılan tek kadın: Hz. Meryem 🤍\n\nAnnesi onu doğmadan Allah'a adadı. Bakımını Hz. Zekeriyya üstlendi. Zekeriyya mihraba her girdiğinde Meryem'in yanında bir rızık bulurdu:\n\n“Ey Meryem, bu sana nereden?” dedi. Meryem: “Bu Allah katındandır. Şüphesiz Allah dilediğine hesapsız rızık verir.” dedi. (Âl-i İmrân 37)\n\nBu cevabı duyan Zekeriyya, orada Rabbine evlat için dua etti ve duası kabul edildi. (Âl-i İmrân 38-39)\n\n📖 Âl-i İmrân 35-39 · Meryem suresi\n\n💚 Kaydet, sevdiklerine gönder.\n\n#hzmeryem #kuran #kıssa #rızık #dua #meryemsuresi #islam #imsakiye",
  segments: [
    { title: ["KUR'AN'DA ADI GEÇEN", 'TEK KADIN'], scene: 'hook', zoom: .03,
      text: "Kur'an'da adıyla anılan tek kadın. Adı otuz dört kez geçer, adına bir sure indirilmiştir. Hz. Meryem." },
    { title: ['BİR ANNENİN', 'ADAĞI'], scene: 'vow',
      text: 'Annesi hamileyken dua etti: Rabbim, karnımdakini sana adadım, kabul et. Doğan çocuk bir kızdı. Adını Meryem koydu.' },
    { title: ['MİHRAPTA', 'BÜYÜDÜ'], scene: 'grow', frame: 'arch',
      text: 'Allah onu güzel bir şekilde kabul etti. Bakımını Hz. Zekeriyya üstlendi. Meryem mihrapta ibadetle büyüdü.' },
    { title: ['MEVSİMSİZ', 'MEYVELER'], scene: 'fruit', frame: 'arch',
      text: 'Zekeriyya mihraba her girdiğinde, onun yanında bir rızık bulurdu. Sordu: Ey Meryem, bu sana nereden geliyor?' },
    { title: ['ALLAH KATINDAN', ''], scene: 'answer',
      text: 'Meryem cevap verdi: Bu Allah katındandır. Şüphesiz Allah dilediğine hesapsız rızık verir.' },
    { title: ['O ANDA', 'BİR DUA'], scene: 'zekeriyya',
      text: 'Bu cevabı duyan Zekeriyya, ilerlemiş yaşına rağmen orada Rabbine evlat için dua etti. Ve duası kabul edildi.' },
    { title: ['RIZKI VEREN', 'ALLAH’TIR'], scene: 'outro', zoom: .015,
      text: 'Rızkı veren Allah’tır, umudunu kesme. Bu hikâyeyi sevdiklerine gönder.' },
  ],
  scenes: {
    hook(lt, len, t, seg) {
      const tM = wt(seg.idx, 'meryem') - (t - lt);
      let s = sanctuary(t);
      s += figure({ x: 540, y: FLOOR, s: 1.45, dir: 1, t, pose: 'dua', ...MERYEM, op: prog(lt, .3, 1.3) });
      s += svgText('34', 540, 600, { size: 120, col: P.gold2, o: vis(lt, 1.6, tM - .2), weight: 900, font: 'Playfair Display' });
      s += goldWord('مَرْيَم', 540, 600, { size: 120, o: prog(lt, tM - .2, tM + .6) });
      return s;
    },
    vow(lt, len, t, seg) {
      const tK = wt(seg.idx, 'doğan') - (t - lt);
      let s = warmRoom(t, 0, { window: true, dawnAt: 2 });
      s += figure({ x: 520, y: FLOOR, s: 1.35, dir: 1, t, pose: lt < tK ? 'dua' : 'hold', ...ANNE });
      if (lt > tK) s += g(circ(0, 0, 70, 'url(#glowGold)') + path('M-34 -10 Q0 -34 34 -10 Q30 20 0 22 Q-30 20 -34 -10Z', '#F4EEE2'), { x: 540, y: FLOOR - 196 * 1.35 + 150, o: prog(lt, tK, tK + .6) });
      return s;
    },
    grow(lt, len, t, seg) {
      const tZ = wt(seg.idx, 'zekeriyya') - (t - lt);
      let s = sanctuary(t);
      s += figure({ x: 540, y: FLOOR, s: lerp(.85, 1.3, prog(lt, 0, len)), dir: 1, t, pose: 'dua', ...MERYEM });
      s += g(circ(0, 0, 160, 'url(#glowGold)', 'opacity=".45"') + orb(0, 0, t, { r: 22 }), { x: 230, y: 820, o: prog(lt, tZ - .3, tZ + .7) });
      return s;
    },
    fruit(lt, len, t, seg) {
      const tR = wt(seg.idx, 'rızık') - (t - lt), tS = wt(seg.idx, 'sordu') - (t - lt);
      let s = sanctuary(t);
      const enter = prog(lt, 0, tR - .3);
      s += g(circ(0, 0, 160, 'url(#glowGold)', 'opacity=".45"') + orb(0, 0, t, { r: 22 }), { x: lerp(-60, 250, enter), y: 820 });
      s += figure({ x: 620, y: FLOOR, s: 1.3, dir: -1, t, sit: true, pose: 'dua', ...MERYEM });
      s += fruitBowl(440, FLOOR - 4, t, prog(lt, tR - .2, tR + .8), 1.1);
      if (lt > tS) s += svgText('?', 250, 700, { size: 90, col: P.gold2, o: prog(lt, tS, tS + .4), weight: 900 });
      return s;
    },
    answer(lt, len, t) {
      let s = rect(0, 0, W, GROUND_Y, '#061A15') + stars(t, { n: 50, y0: 380, y1: 1100, seed: 17, o: .8 }) + rays(540, 700, t, prog(lt, .5, 2), 16, 900);
      s += fruitBowl(540, 1000, t, 1, 1.7);
      s += arabicLines([RIZIK], 540, 560, { size: 50, o: prog(lt, 1, 2.2) });
      return s;
    },
    zekeriyya(lt, len, t, seg) {
      const tK = wt(seg.idx, 'kabul') - (t - lt);
      let s = sanctuary(t);
      s += g(circ(0, 0, 220, 'url(#glowGold)', `opacity="${f((.4 + .3 * prog(lt, tK - .4, tK + .8)) * 100) / 100}"`) + orb(0, 0, t, { r: 26 }), { x: 540, y: 760 });
      s += soundWaves(540, 760, t, prog(lt, .8, 2) * (1 - prog(lt, tK, tK + 1)), { dir: 0, maxR: 260 });
      s += rays(540, 760, t, prog(lt, tK - .3, tK + 1), 18, 900, '#FFE6AE');
      return s;
    },
    outro(lt, len, t) {
      return outroNight(t, { seed: 52, prop: fruitBowl(540, 960, t, 1, 1.3) });
    },
  },
};
STORY.segments.forEach((s, i) => s.idx = i);
window.STORY = STORY;
