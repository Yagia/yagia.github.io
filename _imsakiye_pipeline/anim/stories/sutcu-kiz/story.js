// Hz. Ömer ve süt satan kız — menkıbe (İbnü'l-Cevzî, Sıfatü's-Safve II, 203-204)
const OMER = { robe: '#6E5A3E', wrap: '#E6D6B4', beardCol: '#3A2E22' };
const MOTHER = { robe: '#5A4A5E', scarf: '#7A6A80', beard: false, wrap: null };
const GIRL = { robe: '#4E7A6A', scarf: '#E2D3B0', beard: false, wrap: null };

function milkRoom(t) {
  let s = warmRoom(t, 0, { window: true, dawnAt: 2 });
  s += g(circ(0, -30, 110, 'url(#glowWarm)', `opacity="${f((.7 + .1 * Math.sin(t * 7)) * 100) / 100}"`) + path('M-22 0 Q0 -18 22 0 L14 10 L-14 10Z', P.gold) + path(`M0 -14 Q-6 -30 0 ${-44 - Math.sin(t * 9) * 3} Q6 -30 0 -14Z`, '#FFD98A'), { x: 520, y: 720 });
  s += jar(250, FLOOR, 1.15, '#C8B89A') + jar(330, FLOOR, .9, '#C8B89A') + jar(900, FLOOR, 1, '#7A9AA8');
  return s;
}

const STORY = {
  id: 'sutcu-kiz',
  label: 'MENKIBE · DÜRÜSTLÜK',
  source: "İBNÜ'L-CEVZÎ, SIFATÜ'S-SAFVE II, 203",
  caption: "“Ömer görmüyorsa, Ömer'in Rabbi görüyor.” 🤍\n\nHz. Ömer bir gece Medine sokaklarında dolaşırken, sütün içine su katmayı reddeden bir kızın sözünü duydu. Ertesi gün o kızı oğlu Âsım'a istedi. Bu temiz neslin torunu, adaletiyle tarihe geçen halife Ömer bin Abdülaziz oldu.\n\n📖 Menkıbe: İbnü'l-Cevzî, Sıfatü's-Safve II, 203-204\n\n💚 Kaydet, sevdiklerine gönder.\n\n#hzömer #dürüstlük #ibretlikhikayeler #menkıbe #ömerbinabdülaziz #kulhakkı #islam #imsakiye",
  segments: [
    { title: ['ÖMER GÖRMÜYORSA', "RABBİ GÖRÜYOR"], scene: 'street', zoom: .02,
      text: 'Halife Hz. Ömer geceleri Medine sokaklarını dolaşır, halkının hâlini kendi gözüyle görmek isterdi.' },
    { title: ['BİR GECE', 'BİR EVİN ÖNÜNDE'], scene: 'wall',
      text: 'Bir gece yorulup bir evin duvarına yaslandı. İçeriden bir anne ile kızının sesi geliyordu.' },
    { title: ['ANNE', 'VE KIZI'], scene: 'room1', frame: 'arch',
      text: 'Anne: Kızım, sabah satacağımız sütün içine biraz su kat, dedi. Kız: Anneciğim, halife sütü suyla karıştırmayı yasakladı, dedi.' },
    { title: ['KIZIN', 'CEVABI'], scene: 'room2', frame: 'arch',
      text: "Anne: Bu saatte halife bizi nereden görecek, dedi. Kızın cevabı tarihe geçti: Ömer görmüyorsa, Ömer'in Rabbi görüyor." },
    { title: ['ERTESİ', 'GÜN'], scene: 'day',
      text: "Hz. Ömer ertesi gün o evi buldurdu. Bu dürüst kızı, oğlu Âsım'a eş olarak istedi." },
    { title: ['YILLAR', 'SONRA'], scene: 'twist',
      text: 'Yıllar sonra bu kızın soyundan, adaletiyle tarihe geçen bir halife doğdu: Ömer bin Abdülaziz.' },
    { title: ['KİMSE GÖRMESE', 'DE ALLAH GÖRÜR'], scene: 'outro', zoom: .015,
      text: 'Kimse görmese de Allah görür. Bu hikâyeyi sevdiklerine gönder.' },
  ],
  scenes: {
    street(lt, len, t) {
      const k = prog(lt, 0, len + .5, ease.lin);
      return nightTown(t) + figure({ x: lerp(200, 640, k), y: FLOOR, s: 1.25, dir: 1, t, walk: 1, holding: 'staff', ...OMER });
    },
    wall(lt, len, t) {
      let s = nightTown(t);
      s += g(rect(-200, -420, 400, 420, '#33503F') + path(archPath(0, -170, 90, 130), 'rgba(255,214,140,.9)') + circ(0, -220, 160, 'url(#glowWarm)', 'opacity=".55"'), { x: 760, y: FLOOR });
      s += figure({ x: 560, y: FLOOR, s: 1.25, dir: 1, t, pose: 'stand', bob: 6, ...OMER });
      return s;
    },
    room1(lt, len, t, seg) {
      const tK = wt(seg.idx, 'kız:') - (t - lt);
      let s = milkRoom(t);
      s += figure({ x: 420, y: FLOOR, s: 1.2, dir: 1, t, pose: lt < tK ? 'point' : 'stand', ...MOTHER });
      s += figure({ x: 700, y: FLOOR, s: 1.12, dir: -1, t, pose: lt > tK ? 'stop' : 'stand', ...GIRL });
      return s;
    },
    room2(lt, len, t, seg) {
      const tO = wt(seg.idx, 'ömer') - (t - lt);
      let s = milkRoom(t);
      const lk = prog(lt, tO, tO + 1.5);
      if (lk > 0) s += rays(560, 420, t, lk, 12, 900, '#FFE6AE') + circ(560, 500, 260, 'url(#glowGold)', `opacity="${f(lk * .5 * 100) / 100}"`);
      s += figure({ x: 420, y: FLOOR, s: 1.2, dir: 1, t, pose: 'offer', ...MOTHER });
      s += figure({ x: 700, y: FLOOR, s: 1.12, dir: -1, t, pose: lt > tO ? 'dua' : 'stand', ...GIRL });
      return s;
    },
    day(lt, len, t) {
      let s = nightTown(t, { day: 1 });
      s += figure({ x: 330, y: FLOOR, s: 1.25, dir: 1, t, pose: prog(lt, 1, 2) > 0 ? 'offer' : 'stand', ...OMER });
      s += figure({ x: 470, y: FLOOR, s: 1.12, dir: 1, t: t + 1, pose: 'stand', robe: '#4E6A8A', wrap: '#E8DDC4', beardCol: '#2A211A' });
      s += figure({ x: 760, y: FLOOR, s: 1.15, dir: -1, t, pose: 'stand', ...MOTHER, op: prog(lt, .5, 1.3) });
      s += figure({ x: 880, y: FLOOR, s: 1.08, dir: -1, t: t + .5, pose: 'stand', ...GIRL, op: prog(lt, .8, 1.6) });
      return s;
    },
    twist(lt, len, t, seg) {
      const tN = wt(seg.idx, 'ömer') - (t - lt);
      let s = rect(0, 0, W, GROUND_Y, '#061A15') + stars(t, { n: 50, y0: 380, y1: 1100, seed: 12, o: .7 });
      const nodes = [[300, 1040], [540, 900], [780, 760]];
      nodes.forEach(([x, y], i) => { const a = prog(lt, .4 + i * .9, 1.0 + i * .9, ease.back); if (a > 0) s += g(circ(0, 0, 54, '#0F3328', `stroke="${P.gold}" stroke-width="3"`) + circ(0, -12, 16, P.cream2) + path('M-22 26 Q0 0 22 26Z', P.cream2), { x, y, s: a }); });
      s += path('M300 1040 Q420 1000 540 900 Q660 800 780 760', 'none', `stroke="${P.gold}" stroke-width="3" stroke-dasharray="8 10" opacity="${f(prog(lt, .4, 2.6) * 100) / 100}"`);
      const bk = prog(lt, tN - .3, tN + 1.2, ease.out);
      if (bk > 0) s += g(balance(0, 0, 1, t) + `<text x="0" y="70" text-anchor="middle" font-family="Playfair Display" font-weight="800" font-size="46" fill="${P.gold2}">ÖMER BİN ABDÜLAZİZ</text>`, { x: 540, y: 620, o: bk, s: .85 + .15 * bk });
      return s;
    },
    outro(lt, len, t) {
      let s = rect(0, 0, W, GROUND_Y, '#061A15') + stars(t, { n: 50, y0: 380, y1: 1100, seed: 41, o: .8 }) + rays(540, 760, t, .8, 16, 900);
      s += lantern(150, 520, 1, t, 0) + lantern(930, 560, 1, t, 1.3) + lantern(300, 440, .7, t, 2.1) + lantern(780, 430, .7, t, .7);
      s += mihrabGlow(t, 540, FLOOR + 10, 440, 640) + jar(540, FLOOR, 1.1, '#C8B89A');
      return s;
    },
  },
};
STORY.segments.forEach((s, i) => s.idx = i);
window.STORY = STORY;
