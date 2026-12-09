// Namazın sonundaki Rabbenâ duaları — İbrâhîm 37-41 (Hz. İbrâhim'in Mekke vadisi için duaları), Bakara 201;
// Peygamberimizin en çok yaptığı dua: Buhârî, Deavât 55. Prophets are never drawn: Hz. İbrâhim is an orb of light.
const RB1 = ['رَبَّنَا اغْفِرْ لِي وَلِوَالِدَيَّ', 'وَلِلْمُؤْمِنِينَ يَوْمَ يَقُومُ الْحِسَابُ'];
const RB2 = ['رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً', 'وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ'];
const RB0 = ['رَبِّ اجْعَلْنِي مُقِيمَ الصَّلَاةِ', 'وَمِنْ ذُرِّيَّتِي رَبَّنَا وَتَقَبَّلْ دُعَاءِ'];
const NAMAZCI = { robe: '#3F6E5C', wrap: P.cream, beardCol: '#2A211A' };

function valley(t, { green = 0 } = {}) {
  let s = `<rect x="0" y="0" width="${W}" height="${GROUND_Y}" fill="url(#skyDawn)"/>` + sun(880, 930, 60);
  s += dunes(1000, '#B48A55', 61, 50) + dunes(1080, '#C79B60', 63, 40);
  s += mountains(t, { y: 1080, seed: 21, color: '#8A6A44', amp: 260, rimO: .25 });
  if (green) s += g(palm(250, FLOOR, 1, '#3E6E4A') + palm(860, FLOOR, 1.1, '#3E6E4A') + well(540, FLOOR, .8), { o: green });
  return s + rect(0, FLOOR - 8, W, GROUND_Y - FLOOR + 8, '#C79B60');
}
function prayerRows(t, n = 5, y = FLOOR, o = 1) {
  let s = '';
  for (let i = 0; i < n; i++) s += figure({ x: 140 + i * 200, y, s: .95, dir: 1, t: t + i * .3, sit: true, pose: 'dua', ...MEN[i % 3], op: o });
  return s;
}

const STORY = {
  id: 'rabbena-dualari',
  label: 'NAMAZ · DUA',
  source: 'İBRÂHÎM 37-41 · BAKARA 201 · BUHÂRÎ, DEAVÂT 55',
  caption: "Her namazın sonunda okuduğun Rabbenâ dualarının kime ait olduğunu biliyor musun? 🤲\n\n“Rabbenağfirlî ve li-vâlideyye ve li'l-mü'minîne yevme yekûmü'l-hisâb.” Bu dua, Hz. İbrâhim'in Mekke vadisi için ettiği duaların bir parçasıdır:\n\n“Rabbim, beni ve soyumdan gelenleri namazı dosdoğru kılanlardan eyle. Rabbimiz, duamı kabul et. Rabbimiz, hesap gününde beni, anne babamı ve bütün müminleri bağışla.” (İbrâhîm 40-41)\n\n“Rabbenâ âtinâ fi'd-dünyâ haseneten ve fi'l-âhirati haseneten ve kınâ azâben-nâr.” (Bakara 201) Enes (r.a.) der ki: Peygamberimizin en çok yaptığı dua buydu. (Buhârî, Deavât 55)\n\n💚 Kaydet, sevdiklerine gönder.\n\n#namaz #dua #rabbena #hzibrahim #kuran #hadis #islam #imsakiye",
  segments: [
    { title: ['NAMAZIN SONUNDAKİ', 'DUALAR'], scene: 'hook', zoom: .03,
      text: 'Her namazın sonunda okuduğun Rabbenâ dualarının kime ait olduğunu biliyor musun?' },
    { title: ['HZ. İBRÂHİM’İN', 'DUASI'], scene: 'ibrahim', frame: 'arch',
      text: "Rabbenağfirlî ve li-vâlideyye. Bu dua, Hz. İbrâhim'in duasıdır. Kur'an'da İbrâhîm suresinde geçer." },
    { title: ['EKİNSİZ', 'BİR VADİ'], scene: 'valley',
      text: "Hz. İbrâhim, Allah'ın emriyle ailesini ekinsiz, susuz Mekke vadisine yerleştirmişti. Kur'an, o vadi için ettiği duaları bize anlatır." },
    { title: ['NAMAZI', 'DOSDOĞRU KILANLARDAN'], scene: 'dua1', frame: 'arch',
      text: 'Ve şöyle dua eder: Rabbim, beni ve soyumdan gelenleri namazı dosdoğru kılanlardan eyle. Rabbimiz, duamı kabul et.' },
    { title: ['ANNE BABAMI', 'BAĞIŞLA'], scene: 'dua2', frame: 'arch',
      text: 'Rabbimiz, hesap gününde beni, anne babamı ve bütün müminleri bağışla.' },
    { title: ['RABBENÂ', 'ÂTİNÂ'], scene: 'atina',
      text: 'Ardından okuduğun Rabbenâ âtinâ ise Peygamberimizin en çok yaptığı duadır: Dünyada da ahirette de bize iyilik ver, bizi ateş azabından koru.' },
    { title: ['BİNLERCE YILLIK', 'BİR DUAYA ORTAKSIN'], scene: 'outro', zoom: .015,
      text: 'Yani her namazda, binlerce yıl önce bir vadide edilen duaya ortak oluyorsun. Bu bilgiyi sevdiklerine gönder.' },
  ],
  scenes: {
    hook(lt, len, t) {
      let s = mosqueHall(t);
      s += prayerRows(t, 5);
      return s + arabicLines(['رَبَّنَا'], 540, 700, { size: 110, o: prog(lt, .6, 1.8) });
    },
    ibrahim(lt, len, t) {
      let s = valley(t);
      s += g(circ(0, 0, 220, 'url(#glowGold)', 'opacity=".55"') + orb(0, 0, t, { r: 26 }), { x: 540, y: 820 });
      return s + arabicLines(RB1, 540, 520, { size: 44, gap: 74, o: prog(lt, .4, 1.6) });
    },
    valley(lt, len, t) {
      let s = valley(t, { green: prog(lt, len * .6, len) });
      s += figure({ x: 760, y: FLOOR, s: 1.15, dir: -1, t, pose: 'stand', robe: '#7A6A58', scarf: '#E6D6B4', beard: false, wrap: null });
      s += g(circ(0, 0, 160, 'url(#glowGold)', 'opacity=".5"') + orb(0, 0, t, { r: 20 }), { x: 320, y: 860 });
      return s;
    },
    dua1(lt, len, t) {
      let s = valley(t, { green: 1 });
      s += g(circ(0, 0, 200, 'url(#glowGold)', 'opacity=".55"') + orb(0, 0, t, { r: 24 }), { x: 540, y: 880 });
      s += soundWaves(540, 880, t, prog(lt, .5, 1.5), { dir: 0, maxR: 240 });
      return s + arabicLines(RB0, 540, 500, { size: 44, gap: 74, o: prog(lt, .4, 1.6) });
    },
    dua2(lt, len, t) {
      let s = rect(0, 0, W, GROUND_Y, '#0A231C') + stars(t, { n: 50, y0: 380, y1: 1000, seed: 71, o: .7 }) + mihrabGlow(t, 540, FLOOR + 10, 560, 780);
      const k = prog(lt, 1, 3);
      s += figure({ x: 380, y: FLOOR, s: 1.15, dir: 1, t, pose: 'dua', ...MEN[2], op: k });
      s += figure({ x: 700, y: FLOOR, s: 1.1, dir: -1, t, pose: 'dua', robe: '#5A4A5E', scarf: '#7A6A80', beard: false, wrap: null, op: k });
      s += figure({ x: 540, y: FLOOR, s: 1.25, dir: 1, t, pose: 'dua', ...NAMAZCI });
      return s + arabicLines(RB1, 540, 500, { size: 44, gap: 74, o: .95 });
    },
    atina(lt, len, t) {
      let s = rect(0, 0, W, GROUND_Y, '#061A15') + stars(t, { n: 50, y0: 380, y1: 1100, seed: 72, o: .8 }) + rays(540, 760, t, .8, 16, 900);
      s += shieldDome(540, FLOOR, 360, 300, t, prog(lt, len * .6, len));
      s += prayerRows(t, 5, FLOOR, 1);
      return s + arabicLines(RB2, 540, 520, { size: 44, gap: 74, o: prog(lt, .3, 1.4) });
    },
    outro(lt, len, t) { return outroNight(t, { seed: 73, prop: arabicLines(['رَبَّنَا'], 540, 900, { size: 90 }) }); },
  },
};
STORY.segments.forEach((s, i) => s.idx = i);
window.STORY = STORY;
