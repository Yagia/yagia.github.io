// Hz. Yûnus'un duası (Enbiyâ 87-88; Tirmizî, Deavât 81 / 3505). The prophet is never drawn: he is the light (orb).
const DUA_AR = ['لَا إِلٰهَ إِلَّا أَنْتَ سُبْحَانَكَ', 'إِنِّي كُنْتُ مِنَ الظَّالِمِينَ'];
const SAILORS = [{ robe: '#6B4E3A', wrap: '#D9CDB0', beardCol: '#3A2E22' }, { robe: '#3F5E6E', wrap: '#E6D6B4', beardCol: '#2E2620' }, { robe: '#7A5A3A', wrap: '#CFC1A0', beardCol: '#4A3A2A' }];

function underwater(t, dark = 0) {
  let s = rect(0, 0, W, GROUND_Y, '#0A2A2C') + `<rect x="0" y="0" width="${W}" height="${GROUND_Y}" fill="url(#skyNight)" opacity=".6"/>`;
  for (let i = 0; i < 6; i++) s += path(`M${100 + i * 170} 380 L${60 + i * 170 + Math.sin(t * .6 + i) * 30} 1180 L${140 + i * 170} 1180Z`, P.gold2, `opacity="${f(.035 * (1 - dark) * 100) / 100}"`);
  const R = rnd(91);
  for (let i = 0; i < 26; i++) { const x = R() * W, sp = 40 + R() * 60, y = 1150 - ((t * sp + R() * 800) % 780); s += circ(x + Math.sin(t + i) * 8, y, 3 + R() * 5, '#BFE8E0', `opacity="${f(.25 * (1 - dark) * 100) / 100}"`); }
  return s;
}

const STORY = {
  id: 'yunus-duasi',
  label: "KUR'ÂN-I KERÎM · DUA",
  source: 'ENBİYÂ 87-88 · TİRMİZÎ, DEAVÂT 81',
  caption: "Sıkıntıdaysan bu duayı oku 🤲\n\nHz. Yûnus, gecenin, denizin ve balığın karnının karanlığında şöyle dua etti:\n\nلَا إِلٰهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ\nLâ ilâhe illâ ente sübhâneke innî küntü minezzâlimîn.\n“Senden başka ilah yoktur. Seni tenzih ederim. Ben gerçekten kendime zulmedenlerden oldum.”\n\n“Biz de onun duasını kabul ettik ve onu kederden kurtardık. İşte biz müminleri böyle kurtarırız.” (Enbiyâ 87-88)\n\nPeygamberimiz (s.a.v.), bu duayla dua eden Müslümanın duasının kabul edileceğini haber verdi. (Tirmizî, Deavât 81)\n\n💚 Kaydet, sıkıntıdaki sevdiklerine gönder.\n\n#dua #yunusduası #kuran #ayet #hadis #sıkıntı #tevekkül #islam #imsakiye",
  segments: [
    { title: ['SIKINTIDAYSAN', 'BU DUAYI OKU'], scene: 'hook', zoom: .03,
      text: "İçinden çıkamadığın bir sıkıntı mı var? Hz. Yûnus'un, kimsenin duyamayacağı bir yerden ettiği duayı dinle." },
    { title: ['HZ. YÛNUS', 'VE GEMİ'], scene: 'ship',
      text: 'Hz. Yûnus, kavmini bırakıp yüklü bir gemiye bindi. Denizin ortasında gemi tehlikeye girdi.' },
    { title: ['ÜÇ', 'KARANLIK'], scene: 'swallow',
      text: 'Kura çekildi, kura ona çıktı. Denize bırakıldı ve onu büyük bir balık yuttu. Gecenin, denizin ve balığın karnının karanlığı...' },
    { title: ['VE ŞÖYLE', 'DUA ETTİ'], scene: 'dua', lead: 0.2,
      text: 'İşte o karanlıkların içinde şöyle dua etti: Lâ ilâhe illâ ente sübhâneke innî küntü minezzâlimîn. Senden başka ilah yoktur. Seni tenzih ederim. Ben gerçekten kendime zulmedenlerden oldum.' },
    { title: ['ALLAH', 'CEVAP VERDİ'], scene: 'rescue',
      text: 'Allah duasını kabul etti ve onu kederden kurtardı. Ve buyurdu ki: İşte biz müminleri de böyle kurtarırız.' },
    { title: ['SIKIŞTIĞINDA', 'BU DUAYI OKU'], scene: 'outro', zoom: .015,
      text: 'Peygamberimiz de bu duayla dua eden Müslümanın duasının kabul edileceğini haber verdi. Sıkıştığında bu duayı oku, sevdiklerine de gönder.' },
  ],
  scenes: {
    hook(lt, len, t) {
      let s = rect(0, 0, W, GROUND_Y, 'url(#skyNight)') + stars(t, { n: 60, y0: 380, y1: 760 }) + moon(830, 470, 42);
      s += seaSurface(t, 780, { amp: 14 });
      s += whale(560, 1010, t, { s: 1.15, o: .85 }) + orb(470, 1000, t, { r: 12, o: .9 });
      return s;
    },
    ship(lt, len, t, seg) {
      const storm = prog(lt, 1.0, 3.0);
      let s = rect(0, 0, W, GROUND_Y, 'url(#skyNight)') + stars(t, { n: 40, y0: 380, y1: 700, o: 1 - storm });
      s += g(path(`M-40 380 Q300 ${440 + Math.sin(t) * 10} 600 400 Q850 360 1120 430 L1120 380Z`, '#0B1F1C'), { o: storm }) + lightning(t, 2.7, storm);
      s += seaSurface(t, 880, { storm });
      s += g(ship(0, 0, t, { rock: storm }) + [-150, -40, 150].map((x, i) => figure({ x, y: -52, s: .62, t: t + i, dir: i ? -1 : 1, ...SAILORS[i] })).join('') + orb(60, -120, t, { r: 11 }), { x: 540, y: 880 + Math.sin(t * 1.4) * 10 * (1 + storm) });
      s += seaSurface(t + 1, 980, { storm, col: '#0B302A', col2: '#0F4038' }).replace(/^/, '');
      return s + rain(t, { o: storm * .8 });
    },
    swallow(lt, len, t, seg) {
      const idx = seg.idx, base = t - lt;
      const tw = wt(idx, 'yuttu') - base, tG = wt(idx, 'gecenin') - base, tD = wt(idx, 'denizin') - base, tB = wt(idx, 'balığın') - base;
      const dk = prog(lt, tG, tB + 1.2);
      let s = underwater(t, dk);
      const orbY = lerp(420, 900, prog(lt, 0.2, tw - .2, ease.out)), orbX = 470 + Math.sin(t * 1.5) * 20;
      const wx = lerp(1300, 620, prog(lt, tw - 1.8, tw, ease.out)), open = prog(lt, tw - 1.0, tw - .3) * (1 - prog(lt, tw, tw + .4));
      if (lt < tw) s += orb(orbX, orbY, t, { r: 14 });
      s += whale(wx, 920, t, { s: 1.35, open, dir: -1 });
      if (lt >= tw) s += orb(wx - 40, 920, t, { r: 10, o: .45 });
      [tG, tD, tB].forEach((tt, i) => { const k = prog(lt, tt - .1, tt + .6); if (k > 0) s += rect(0, 0, W, GROUND_Y, '#020807', `opacity="${f(k * .26 * 100) / 100}"`); });
      return s;
    },
    dua(lt, len, t, seg) {
      const idx = seg.idx, base = t - lt;
      const tA = wt(idx, 'lâ') - base, tM = wt(idx, 'senden') - base;
      let s = rect(0, 0, W, GROUND_Y, '#030B09') + circ(540, 820, 520, 'url(#glowGold)', `opacity="${f((.18 + .25 * prog(lt, tA, tA + 2)) * 100) / 100}"`);
      s += orb(540, 1010, t, { r: 16 });
      s += arabicLines(DUA_AR, 540, 600, { size: 66, gap: 104, o: prog(lt, tA - .2, tA + 1.2) });
      s += g(`<text x="0" y="0" text-anchor="middle" font-family="Nunito" font-weight="800" font-size="34" fill="${P.cream}" opacity=".8">Lâ ilâhe illâ ente sübhâneke</text><text x="0" y="48" text-anchor="middle" font-family="Nunito" font-weight="800" font-size="34" fill="${P.cream}" opacity=".8">innî küntü minezzâlimîn</text>`, { x: 540, y: 820, o: prog(lt, tA + 1, tA + 2) * (1 - prog(lt, tM - .2, tM + .4) * .5) });
      return s;
    },
    rescue(lt, len, t) {
      const k = prog(lt, 0, len);
      let s = nightExterior(t, { dawn: .35 + .65 * k, sunY: lerp(1000, 880, k) });
      s += seaSurface(t, 960, { amp: 10, col: '#1E4F48', col2: '#2C6A5C' });
      s += path(`M380 ${FLOOR + 10} Q600 1080 1120 1060 L1120 ${GROUND_Y} L380 ${GROUND_Y}Z`, '#C9A877');
      s += whale(1120 - 200 * prog(lt, 0, 1.5, ease.out), 1040, t, { s: .9, dir: 1, o: 1 - prog(lt, len - 2.5, len - .5) });
      s += orb(720, 1100, t, { r: 18, o: prog(lt, 1.0, 2.0) });
      const gk = prog(lt, 2.0, len - .5);
      if (gk > 0) s += g(path('M0 0 Q-30 -60 10 -120 Q40 -170 0 -220', 'none', `stroke="#4E8A4A" stroke-width="8" stroke-linecap="round"`) + [[-40, -60], [30, -120], [-30, -180], [20, -210]].map(([x, y]) => path(`M${x} ${y} q30 -30 60 0 q-30 30 -60 0Z`, '#6BAE5E')).join(''), { x: 840, y: 1120, sy: gk, sx: gk });
      return s;
    },
    outro(lt, len, t) {
      let s = rect(0, 0, W, GROUND_Y, '#061A15') + stars(t, { n: 50, y0: 380, y1: 1100, seed: 41, o: .8 }) + rays(540, 760, t, .8, 16, 900);
      s += lantern(150, 520, 1, t, 0) + lantern(930, 560, 1, t, 1.3);
      s += mihrabGlow(t, 540, FLOOR + 10, 560, 700);
      s += arabicLines(DUA_AR, 540, 820, { size: 50, gap: 84 });
      return s;
    },
  },
};
STORY.segments.forEach((s, i) => s.idx = i);
window.STORY = STORY;
