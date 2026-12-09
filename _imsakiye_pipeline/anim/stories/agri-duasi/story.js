// Ağrı duası — Osman b. Ebi'l-Âs (Müslim, Selâm 67 / 2202; "yaptım, Allah giderdi": Ebû Dâvûd, Tıb 19). The Prophet is never drawn: orb.
const OSMAN = { robe: '#4E6A8A', wrap: '#E8DDC4', beardCol: '#2E241A' };
const BISM = 'بِسْمِ اللّٰهِ';
const AUZU = ['أَعُوذُ بِاللّٰهِ وَقُدْرَتِهِ', 'مِنْ شَرِّ مَا أَجِدُ وَأُحَاذِرُ'];

// pain pulse (red) that cools into gold calm as `heal` goes 0 → 1
function painPulse(x, y, t, heal = 0, o = 1) {
  let s = '';
  for (let i = 0; i < 3; i++) {
    const ph = (t * .9 + i / 3) % 1, r = 20 + ph * 110;
    const col = heal > .5 ? P.gold2 : '#E0624E';
    s += circ(x, y, r, 'none', `stroke="${col}" stroke-width="${f(6 - ph * 4)}" opacity="${f((1 - ph) * .8 * o * (heal > .5 ? .6 : 1 - heal * 1.6) * 100) / 100}"`);
  }
  return s + circ(x, y, 60, heal > .5 ? 'url(#glowGold)' : 'url(#glowWarm)', `opacity="${f(o * .7 * 100) / 100}"`);
}
function counter(n, on, x, y, t) {
  let s = '';
  for (let i = 0; i < n; i++) { const cx = x + (i - (n - 1) / 2) * 74, lit = i < on; s += g(circ(0, 0, 24, lit ? P.gold2 : '#1F3A30', `stroke="${P.gold}" stroke-width="3"`) + svgText(String(i + 1), 0, 12, { size: 30, col: lit ? '#0A271F' : P.gold, weight: 900 }), { x: cx, y, s: lit ? 1 + .06 * Math.sin(t * 6 + i) : .9 }); }
  return s;
}
function roomWithOrb(t, o = 1) {
  let s = warmRoom(t, 0, { window: true, dawnAt: 2 });
  s += g(circ(0, 0, 230, 'url(#glowGold)', 'opacity=".5"') + orb(0, 0, t, { r: 26, o }), { x: 330, y: 760 });
  return s;
}

const STORY = {
  id: 'agri-duasi',
  label: 'HADİS-İ ŞERİF · DUA',
  source: 'MÜSLİM, SELÂM 67 · EBÛ DÂVÛD, TIB 19',
  caption: "Bir yerin ağrıyorsa elini oraya koy ve bu duayı oku 🤲\n\nOsman bin Ebi'l-Âs (r.a.), Müslüman olduğu günden beri bedeninde çektiği bir ağrıyı Peygamberimize (s.a.v.) anlattı. Peygamberimiz buyurdu:\n\n“Elini vücudunda ağrıyan yerin üzerine koy, üç kere ‘Bismillah’ de. Sonra yedi kere şöyle de:”\n\nأَعُوذُ بِاللّٰهِ وَقُدْرَتِهِ مِنْ شَرِّ مَا أَجِدُ وَأُحَاذِرُ\nEûzü billâhi ve kudretihî min şerri mâ ecidü ve ühâzir.\n“Hissettiğim ve endişe ettiğim şeyin şerrinden Allah'a ve O'nun kudretine sığınırım.”\n\n📖 Müslim, Selâm 67 · Ebû Dâvûd, Tıb 19\n\nDua tedavinin yerini tutmaz; doktora gitmeyi ihmal etme. 💚 Kaydet, ağrısı olan sevdiklerine gönder.\n\n#dua #şifaduası #ağrıduası #hadis #sünnet #şifa #islam #imsakiye",
  segments: [
    { title: ['AĞRIN VARSA', 'BUNU OKU'], scene: 'hook', zoom: .03,
      text: 'Vücudunun bir yeri ağrıyorsa, elini oraya koy ve bu duayı oku. Peygamberimiz bunu bir sahabesine bizzat öğretti.' },
    { title: ['GEÇMEYEN', 'BİR AĞRI'], scene: 'osman',
      text: "Osman bin Ebi'l-Âs, Müslüman olduğu günden beri bedeninde geçmeyen bir ağrı çekiyordu. Bir gün gelip Peygamberimize bunu anlattı." },
    { title: ['ELİNİ', 'ORAYA KOY'], scene: 'teach', frame: 'arch',
      text: 'Peygamberimiz buyurdu: Elini, vücudunda ağrıyan yerin üzerine koy. Üç kere Bismillah de.' },
    { title: ['SONRA', 'YEDİ KERE'], scene: 'seven', frame: 'arch',
      text: 'Sonra yedi kere şöyle de: Eûzü billâhi ve kudretihî min şerri mâ ecidü ve ühâzir.' },
    { title: ['ANLAMI', ''], scene: 'meaning',
      text: "Anlamı: Hissettiğim ve endişe ettiğim şeyin şerrinden, Allah'a ve O'nun kudretine sığınırım." },
    { title: ['ALLAH', 'AĞRIMI GİDERDİ'], scene: 'healed',
      text: 'Osman der ki: Bunu yaptım, Allah ağrımı giderdi. O günden sonra aileme ve herkese tavsiye ettim.' },
    { title: ['ELİNİ KOY', 'BİSMİLLAH DE'], scene: 'outro', zoom: .015,
      text: 'Dua tedavinin yerini tutmaz ama yanında en güçlü sığınaktır. Ağrısı olan sevdiklerine gönder.' },
  ],
  scenes: {
    hook(lt, len, t) {
      let s = rect(0, 0, W, GROUND_Y, '#081F19') + stars(t, { n: 40, y0: 380, y1: 900, seed: 3, o: .6 }) + mihrabGlow(t, 540, FLOOR + 10, 520, 760, .9);
      const heal = prog(lt, len * .55, len * .95);
      s += figure({ x: 540, y: FLOOR, s: 1.45, dir: 1, t, pose: 'hug', ...OSMAN });
      s += painPulse(548, FLOOR - 190 * 1.45 + 60, t, heal);
      s += arabicLines(AUZU, 540, 560, { size: 50, gap: 80, o: prog(lt, 1, 2.2) });
      return s;
    },
    osman(lt, len, t, seg) {
      const tA = wt(seg.idx, 'bir', 1) - (t - lt);
      let s = nightTown(t, { day: 1 });
      const walk = prog(lt, tA - .2, len, ease.lin);
      s += figure({ x: lerp(160, 520, walk), y: FLOOR, s: 1.3, dir: 1, t, walk: walk > 0 && walk < 1 ? 1 : 0, pose: walk === 0 ? 'hug' : 'stand', ...OSMAN });
      if (walk === 0) s += painPulse(166, FLOOR - 150, t, 0, .9);
      s += g(circ(0, 0, 200, 'url(#glowGold)', 'opacity=".45"') + orb(0, 0, t, { r: 26 }), { x: 800, y: 880, o: prog(lt, tA, tA + 1) });
      return s;
    },
    teach(lt, len, t, seg) {
      const tB = wt(seg.idx, 'bismillah') - (t - lt);
      let s = roomWithOrb(t);
      s += figure({ x: 690, y: FLOOR, s: 1.3, dir: -1, t, pose: lt > 1.6 ? 'hug' : 'stand', ...OSMAN });
      s += painPulse(684, FLOOR - 170, t, 0, prog(lt, 1.6, 2.4));
      const k = Math.floor(clamp((lt - tB) / .8, 0, 3) + (lt > tB ? 1 : 0));
      if (lt > tB - .2) s += arabicLines([BISM], 540, 520, { size: 72, o: prog(lt, tB - .2, tB + .4) }) + counter(3, Math.min(3, k), 540, 620, t);
      return s;
    },
    seven(lt, len, t, seg) {
      const tE = wt(seg.idx, 'eûzü') - (t - lt);
      let s = roomWithOrb(t, .8);
      s += figure({ x: 690, y: FLOOR, s: 1.3, dir: -1, t, pose: 'hug', ...OSMAN });
      s += painPulse(684, FLOOR - 170, t, prog(lt, tE, len), .9);
      s += arabicLines(AUZU, 540, 470, { size: 52, gap: 84, o: prog(lt, tE - .4, tE + .4) });
      const on = clamp(Math.floor((lt - tE) / Math.max(.4, (len - tE) / 7)) + 1, 0, 7);
      if (lt > tE - .4) s += counter(7, on, 540, 650, t);
      return s;
    },
    meaning(lt, len, t) {
      let s = rect(0, 0, W, GROUND_Y, '#061A15') + stars(t, { n: 50, y0: 380, y1: 1100, seed: 21, o: .7 }) + rays(540, 700, t, .7, 14, 800);
      s += shieldDome(540, FLOOR, 330, 380, t, prog(lt, .6, 2));
      s += figure({ x: 540, y: FLOOR, s: 1.35, dir: 1, t, pose: 'hug', ...OSMAN });
      s += painPulse(546, FLOOR - 196, t, prog(lt, 1, len * .8));
      s += arabicLines(AUZU, 540, 520, { size: 46, gap: 74, o: .9 });
      return s;
    },
    healed(lt, len, t, seg) {
      const tH = wt(seg.idx, 'herkese') - (t - lt);
      let s = nightTown(t, { day: 1 });
      s += figure({ x: 540, y: FLOOR, s: 1.35, dir: 1, t, pose: lt < tH ? 'joy' : 'offer', ...OSMAN });
      s += circ(540, FLOOR - 200, 150, 'url(#glowGold)', `opacity="${f((.4 + .2 * Math.sin(t * 3)) * 100) / 100}"`);
      const fam = prog(lt, tH - .4, tH + .8);
      if (fam > 0) {
        s += figure({ x: 790, y: FLOOR, s: 1.12, dir: -1, t: t + .5, pose: 'stand', robe: '#6B4E7A', scarf: '#E2D3B0', beard: false, wrap: null, op: fam });
        s += figure({ x: 920, y: FLOOR, s: 1.18, dir: -1, t: t + 1, pose: 'stand', ...MEN[0], op: fam });
        s += figure({ x: 300, y: FLOOR, s: 1.15, dir: 1, t: t + 1.5, pose: 'stand', ...MEN[2], op: fam });
      }
      return s;
    },
    outro(lt, len, t) {
      return outroNight(t, { seed: 44, prop: arabicLines([BISM], 540, 860, { size: 78 }) + svgText('×3', 540, 940, { size: 40, col: P.gold, weight: 900 }) });
    },
  },
};
STORY.segments.forEach((s, i) => s.idx = i);
window.STORY = STORY;
