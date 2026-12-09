// Günah sandığımız 5 şey (list format) — unutarak yemek: Buhârî, Savm 26 / Müslim, Sıyâm 171; içten geçen kötü düşünce:
// Buhârî, Itk 6 / Müslim, Îmân 201; abdestte şüphe: Buhârî, Vudû 4 / Müslim, Hayz 98; kötü rüya: Buhârî, Ta'bîr 46 /
// Müslim, Rü'yâ 3; uyuyup kaçırılan namaz: Buhârî, Mevâkît 37 / Müslim, Mesâcid 314. The Prophet is never drawn.
const KISI = { robe: '#3F6E5C', wrap: P.cream, beardCol: '#2A211A' };
function stamp(x, y, k, label = 'GÜNAH DEĞİL', col = P.gold2) {
  if (k <= 0) return '';
  return g(rect(-190, -50, 380, 92, 'none', 14, `stroke="${col}" stroke-width="7"`) + svgText(loc(label), 0, 16, { size: 50, col, weight: 900 }), { x, y, r: -8, s: 1.6 - .6 * ease.out(clamp(k)), o: clamp(k * 2) });
}
function thought(x, y, t, o = 1, inner = '') {
  return g(circ(0, 0, 90, '#0F3328', `stroke="${P.cream2}" stroke-width="3"`) + circ(-70, 90, 16, '#0F3328', `stroke="${P.cream2}" stroke-width="3"`) + circ(-96, 126, 9, '#0F3328', `stroke="${P.cream2}" stroke-width="3"`) + inner, { x, y, o });
}
function plate(x, y, s = 1) { return g(`<ellipse cx="0" cy="0" rx="60" ry="16" fill="#E6D6B4"/>` + datesBasket(0, -6, .6), { x, y, s }); }

const STORY = {
  id: 'gunah-sanilan',
  label: 'YANLIŞ BİLİNENLER',
  source: 'BUHÂRÎ · MÜSLİM (KAYNAKLAR AÇIKLAMADA)',
  caption: "Günah sandığımız 5 şey ✋ Neredeyse hepimiz yanlış biliyoruz.\n\n1️⃣ Oruçluyken unutarak yiyip içmek: “Orucunu tamamlasın; onu Allah yedirdi, içirdi.” (Buhârî, Savm 26; Müslim, Sıyâm 171)\n2️⃣ İçinden geçen kötü bir düşünce: Söylemedikçe ve yapmadıkça affedilmiştir. (Buhârî, Itk 6; Müslim, Îmân 201)\n3️⃣ Abdestin bozulduğundan şüphelenmek: Ses duymadıkça, koku almadıkça abdest bozulmaz. (Buhârî, Vudû 4; Müslim, Hayz 98)\n4️⃣ Kötü bir rüya görmek: Allah'a sığın, kimseye anlatma; sana zarar vermez. (Buhârî, Ta'bîr 46; Müslim, Rü'yâ 3)\n5️⃣ Uyuyup namazı kaçırmak: Hatırlayınca/uyanınca hemen kıl, keffareti budur. (Buhârî, Mevâkît 37; Müslim, Mesâcid 314)\n\n⚠️ Bilerek yapılanlar ayrı; bunlar unutmak, istemeden olmak ve şüphe hâlleridir.\n\n💚 Kaydet, bilmeyene gönder.\n\n#dinibilgiler #günah #yanlışbilinenler #namaz #oruç #abdest #hadis #islam #imsakiye",
  segments: [
    { title: ['GÜNAH SANDIĞIMIZ', '5 ŞEY'], scene: 'hook', zoom: .03,
      text: 'Günah sandığımız beş şey. Neredeyse hepimiz yanlış biliyoruz.' },
    { title: ['1 · UNUTARAK', 'YİYİP İÇMEK'], scene: 'oruc', frame: 'arch',
      text: 'Bir: Oruçluyken unutarak yiyip içmek. Peygamberimiz buyurdu: Orucunu tamamlasın. Onu Allah yedirdi, içirdi.' },
    { title: ['2 · İÇİNDEN GEÇEN', 'DÜŞÜNCE'], scene: 'dusunce',
      text: 'İki: İçinden geçen kötü bir düşünce. Söylemedikçe ve yapmadıkça, Allah onu affetmiştir.' },
    { title: ['3 · ABDESTTE', 'ŞÜPHE'], scene: 'abdest', frame: 'arch',
      text: 'Üç: Abdestin bozuldu mu diye şüphelenmek. Ses duymadıkça, koku almadıkça abdestin bozulmaz.' },
    { title: ['4 · KÖTÜ', 'BİR RÜYA'], scene: 'ruya', frame: 'arch',
      text: 'Dört: Kötü bir rüya görmek. Allah’a sığın, kimseye anlatma. O rüya sana zarar vermez.' },
    { title: ['5 · UYUYUP', 'KAÇIRMAK'], scene: 'uyku', frame: 'arch',
      text: 'Beş: Uyuyup namazı kaçırmak. Bilerek değilse günah değildir. Uyanınca hemen kıl, keffareti budur.' },
    { title: ['BİLMEYENE', 'GÖNDER'], scene: 'outro', zoom: .015,
      text: 'Bunları bilmeyen sevdiklerine gönder.' },
  ],
  scenes: {
    hook(lt, len, t) {
      let s = rect(0, 0, W, GROUND_Y, '#081F19') + stars(t, { n: 50, y0: 380, y1: 1000, seed: 95, o: .7 }) + mihrabGlow(t, 540, FLOOR + 10, 520, 760, .7);
      for (let i = 0; i < 5; i++) s += listBadge(i + 1, 5, 140 + i * 200, 700, prog(lt, .3 + i * .25, .8 + i * .25), t);
      return s + stamp(540, 960, prog(lt, 2, 2.5), '5 YANLIŞ', '#E0624E');
    },
    oruc(lt, len, t, seg) {
      const tP = wt(seg.idx, 'peygamberimiz') - (t - lt);
      let s = warmRoom(t, 0, { window: true, dawnAt: 2 }) + listBadge(1, 5, 540, 500, prog(lt, 0, .5), t);
      s += figure({ x: 480, y: FLOOR, s: 1.3, dir: 1, t, sit: true, pose: lt < tP ? 'hold' : 'stand', ...KISI }) + plate(680, FLOOR - 8, 1.1);
      if (lt < tP) s += svgText('?', 520, 760, { size: 90, col: P.cream2, weight: 900, o: prog(lt, 1, 1.5) });
      return s + stamp(540, 700, prog(lt, tP + .5, tP + 1));
    },
    dusunce(lt, len, t, seg) {
      const tA = wt(seg.idx, 'affetmiştir') - (t - lt);
      let s = rect(0, 0, W, GROUND_Y, '#0A231C') + stars(t, { n: 40, y0: 380, y1: 900, seed: 96, o: .6 }) + listBadge(2, 5, 540, 480, prog(lt, 0, .5), t);
      s += figure({ x: 480, y: FLOOR, s: 1.35, dir: 1, t, pose: 'stand', ...KISI });
      const fade = prog(lt, tA - .6, tA + .6);
      s += thought(700, 760, t, 1 - fade * .9, path(`M-50 10 L-30 -24 L-10 14 L10 -26 L30 12 L50 -18`, 'none', `stroke="#E0624E" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" transform="translate(0 ${f(Math.sin(t * 6) * 3)})"`));
      return s + stamp(540, 660, prog(lt, tA, tA + .5));
    },
    abdest(lt, len, t, seg) {
      const tB = wt(seg.idx, 'bozulmaz') - (t - lt);
      let s = mosqueHall(t) + listBadge(3, 5, 540, 520, prog(lt, 0, .5), t);
      s += figure({ x: 540, y: FLOOR, s: 1.35, dir: 1, t, sit: true, pose: 'dua', ...KISI });
      if (lt < tB) s += svgText('?', 700, 820, { size: 90, col: P.cream2, weight: 900, o: vis(lt, .8, tB, .3) });
      return s + stamp(540, 700, prog(lt, tB, tB + .5));
    },
    ruya(lt, len, t, seg) {
      const tS = wt(seg.idx, 'sığın') - (t - lt), tZ = wt(seg.idx, 'zarar') - (t - lt);
      let s = rect(0, 0, W, GROUND_Y, '#061A15') + stars(t, { n: 60, y0: 380, y1: 1000, seed: 97, o: .8 }) + listBadge(4, 5, 540, 480, prog(lt, 0, .5), t);
      s += bedSide(540, FLOOR, t, { s: 1.25 });
      s += smoke(420, 900, t, .4 * (1 - prog(lt, tS, tS + 1)), { col: '#1A1010', n: 8, spread: 160 });
      s += shieldDome(540, FLOOR, 300, 260, t, prog(lt, tS, tS + 1));
      return s + stamp(540, 680, prog(lt, tZ, tZ + .5));
    },
    uyku(lt, len, t, seg) {
      const tU = wt(seg.idx, 'uyanınca') - (t - lt), tG = wt(seg.idx, 'günah') - (t - lt);
      const dawn = prog(lt, 0, tU);
      let s = rect(0, 0, W, GROUND_Y, '#0A271F') + `<rect x="0" y="0" width="${W}" height="${GROUND_Y}" fill="url(#skyDawn)" opacity="${f(dawn * 100) / 100}"/>` + sun(820, lerp(1100, 560, dawn), 60, dawn);
      s += listBadge(5, 5, 540, 480, prog(lt, 0, .5), t);
      if (lt < tU) s += bedSide(540, FLOOR, t, { s: 1.25 });
      else s += figure({ x: 540, y: FLOOR, s: 1.3, dir: 1, t, pose: 'dua', ...KISI }) + g(rect(-120, -16, 240, 18, '#8A3A2E', 6), { x: 540, y: FLOOR + 6 });
      return s + stamp(540, 680, vis(lt, tG, tU - .1, .3));
    },
    outro(lt, len, t) { return outroNight(t, { seed: 98, prop: stamp(540, 880, 1, '5/5', P.gold2) }); },
  },
};
STORY.segments.forEach((s, i) => s.idx = i);
window.STORY = STORY;
