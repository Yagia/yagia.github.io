// Frame composer: background + scenes (crossfade, camera) + ground panel + HTML overlays (label, title, karaoke subs, source, CTA)
const GROUND_Y = 1185;
const ARCH = { cx: 540, by: GROUND_Y, w: 900, h: 820 };

function estimateTiming(story) {
  let t = 0.5; const words = [], segs = [];
  story.segments.forEach((sg, i) => {
    const ws = sg.text.split(/\s+/).filter(Boolean); const s0 = t;
    ws.forEach(w => { const d = 0.13 + 0.052 * w.length; words.push({ w, s: t, e: t + d, seg: i }); t += d + (/[.!?…]$/.test(w) ? 0.42 : /[,;:]$/.test(w) ? 0.22 : 0.03); });
    segs.push({ s: s0, e: t }); t += 0.25;
  });
  return { dur: t + (window.OUTRO_DUR ?? 5.2) + 1.2, words, segs, estimated: true };
}

function buildCards(words) {
  // group words into karaoke cards (max ~30 chars or sentence end)
  const cards = []; let cur = [];
  const flush = () => { if (cur.length) { cards.push({ words: cur, s: cur[0].s, e: cur[cur.length - 1].e }); cur = []; } };
  words.forEach((w, i) => {
    const len = cur.reduce((a, x) => a + x.w.length + 1, 0);
    if (cur.length && (len + w.w.length > 30 || w.seg !== cur[0].seg)) flush();
    cur.push({ ...w, i });
    if (/[.!?…:]$/.test(w.w) || (/[,;]$/.test(w.w) && len > 14)) flush();
  });
  flush();
  return cards;
}

let _cards = null, _windows = null;
function windows(T) {
  const n = STORY.segments.length; const ws = [];
  for (let i = 0; i < n; i++) {
    // seg.lead: how early (s) the scene appears before its narration starts; negative = hold the previous scene longer
    const a = i === 0 ? 0 : T.segs[i].s - (STORY.segments[i].lead ?? 0.3);
    const b = i === n - 1 ? T.dur : T.segs[i + 1].s - (STORY.segments[i + 1].lead ?? 0.3);
    ws.push({ a, b });
  }
  return ws;
}

function background(t) {
  return rect(0, 0, W, H, '#05181A') + rect(0, 0, W, GROUND_Y, 'url(#skyNight)');
}
function groundPanel(t) {
  // dark emerald panel with faint 8-point star pattern and gold rule
  let pat = '';
  for (let y = GROUND_Y + 50; y < H; y += 120) for (let x = (Math.floor((y - GROUND_Y) / 120) % 2) * 60; x < W + 60; x += 120)
    pat += g(path('M0 -16 L5 -5 L16 0 L5 5 L0 16 L-5 5 L-16 0 L-5 -5Z', P.gold, 'opacity=".05"'), { x, y });
  return rect(0, GROUND_Y, W, H - GROUND_Y, '#0A221B') + `<rect x="0" y="${GROUND_Y}" width="${W}" height="90" fill="url(#panelShade)"/>` + pat +
    line(0, GROUND_Y, W, GROUND_Y, P.gold, 3, 'opacity=".55"') + line(0, GROUND_Y + 8, W, GROUND_Y + 8, P.gold, 1, 'opacity=".25"');
}
function archOuter(t) {
  // dark surround for flashback scenes: lanterns + stars outside the arch
  return rect(0, 0, W, GROUND_Y, '#061A15') + stars(t, { n: 40, y0: 380, y1: 1150, seed: 21, o: .6 }) +
    lantern(80, 560, .9, t, 0) + lantern(1000, 600, .9, t, 1.7);
}

function renderFrame(t) {
  const T = window.TIMING;
  if (!_cards) { _cards = buildCards(T.words); _windows = windows(T); }
  const scenes = STORY.scenes;
  let body = '';
  _windows.forEach((w, i) => {
    const xf = 0.45;
    if (t < w.a - xf || t > w.b + xf) return;
    const o = i === 0 ? clamp((w.b + xf - t) / (2 * xf)) : clamp((t - (w.a - xf)) / (2 * xf)) * (i === _windows.length - 1 ? 1 : clamp((w.b + xf - t) / (2 * xf)));
    if (o <= 0) return;
    const seg = STORY.segments[i];
    const lt = t - w.a, len = w.b - w.a;
    const k = clamp(lt / len);
    const z = 1 + (seg.zoom ?? 0.035) * ease.io(k);
    let inner = scenes[seg.scene](lt, len, t, seg);
    inner = `<g transform="translate(540 800) scale(${f(z * 1000) / 1000}) translate(-540 -800)">${inner}</g>`;
    if (seg.frame === 'arch') {
      inner = archOuter(t) + `<g clip-path="url(#archClip)">${inner}</g>` + archFrame(ARCH.cx, ARCH.by, ARCH.w, ARCH.h, { glow: .9 });
    }
    body += `<g opacity="${f(o * 1000) / 1000}">${inner}</g>`;
  });
  const extraDefs = `<defs><clipPath id="archClip"><path d="${archPath(ARCH.cx, ARCH.by, ARCH.w, ARCH.h)}"/></clipPath>
    <linearGradient id="panelShade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".35"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient></defs>`;
  document.getElementById('svg').innerHTML = defs() + extraDefs + background(t) + body + groundPanel(t);
  overlays(t, T);
}

let _lastTitle = null;
function segAt(t) {
  let idx = 0; _windows.forEach((w, i) => { if (t >= w.a) idx = i; }); return idx;
}
function overlays(t, T) {
  const lab = document.querySelector('#label span'); lab.textContent = STORY.label;
  // title with crossfade on change
  const si = segAt(t);
  const tl = STORY.segments[si].title;
  // find when this title started
  let start = 0; for (let i = si; i >= 0; i--) { if (JSON.stringify(STORY.segments[i].title) !== JSON.stringify(tl)) break; start = i === 0 ? -9 : _windows[i].a; }
  const k = clamp((t - start) / 0.45);
  const te = document.getElementById('title');
  te.innerHTML = `<div>${tl[0]}</div>${tl[1] ? `<div class="l2">${tl[1]}</div>` : ''}`;
  te.style.opacity = ease.out(k); te.style.transform = `translateY(${f((1 - ease.out(k)) * 16)}px)`;
  // karaoke subtitles
  const subs = document.getElementById('subs');
  let card = null;
  for (const c of _cards) { if (t >= c.s - 0.05) card = c; }
  const narrEnd = T.words.length ? T.words[T.words.length - 1].e : 0;
  if (card && t <= narrEnd + 0.6) {
    const ck = clamp((t - card.s + 0.05) / 0.18);
    subs.style.opacity = ck;
    subs.innerHTML = card.words.map(w => {
      const cls = t >= w.e ? 'on' : (t >= w.s ? 'cur' : '');
      return `<span class="${cls}">${w.w}</span>`;
    }).join(' ');
  } else { subs.innerHTML = ''; }
  // source + CTA
  const cta = document.getElementById('cta'), src = document.getElementById('src'), end = document.getElementById('endcard');
  if (window.LANG === 'en') { const ft = document.getElementById('foot'); if (ft) ft.style.display = 'none'; }
  const ctaOn = t > narrEnd + 0.3;
  src.textContent = STORY.source; src.style.opacity = ctaOn ? 0 : 1;
  cta.innerHTML = '';
  // end card: follow + app (iOS / Android) — the narrator says it (outro clip, see render.mjs)
  if (ctaOn) {
    const ck = ease.out(clamp((t - narrEnd - 0.3) / 0.6));
    const pulse = 1 + 0.04 * Math.sin((t - narrEnd) * 5);
    end.style.opacity = ck;
    end.innerHTML = window.LANG === 'en'
      // English (TikTok): different page name, so no handle and no store badges; the app link goes out by DM
      ? `<div class="ec-bg"></div><div class="ec" style="transform:translateY(${f((1 - ck) * 30)}px)">
      <img class="ec-icon" src="icon.png">
      <div class="ec-t1">For more content like this</div>
      <div class="ec-t2">FOLLOW</div>
      <div class="ec-follow" style="transform:scale(${f(pulse * 100) / 100})">+ Follow</div>
      <div class="ec-t3">Want the app?</div>
      <div class="ec-stores"><span>Send us a DM for the link</span></div>
    </div>`
      : `<div class="ec-bg"></div><div class="ec" style="transform:translateY(${f((1 - ck) * 30)}px)">
      <img class="ec-icon" src="icon.png">
      <div class="ec-t1">Bu tarz içeriklerin devamı için</div>
      <div class="ec-t2">TAKİP ET</div>
      <div class="ec-follow" style="transform:scale(${f(pulse * 100) / 100})">+ Takip et · @imsakiye.social</div>
      <div class="ec-t3">Uygulamamız profil linkinde</div>
      <div class="ec-stores"><span> App Store</span><span>▶ Google Play</span></div>
    </div>`;
  } else { end.style.opacity = 0; end.innerHTML = ''; }
}
window.renderFrame = renderFrame;
window.estimateTiming = estimateTiming;

// words.txt = "word|start|end word|start|end ..." from the ElevenLabs alignment; tempo = audio speed-up applied when muxing
function buildTiming(wordsTxt, tempo = 1, tail = (window.OUTRO_DUR ?? 5.2) + 1.2) {
  const raw = wordsTxt.trim().split(/\s+/).map(x => { const [w, s, e] = x.split('|'); return { w, s: +s / tempo, e: +e / tempo }; });
  const counts = STORY.segments.map(sg => sg.text.split(/\s+/).filter(Boolean).length);
  const total = counts.reduce((a, b) => a + b, 0);
  if (total !== raw.length) throw new Error(`word count mismatch: story ${total} vs narration ${raw.length}`);
  let k = 0; const segs = [];
  counts.forEach((n, i) => { for (let j = 0; j < n; j++) raw[k + j].seg = i; segs.push({ s: raw[k].s, e: raw[k + n - 1].e }); k += n; });
  return { dur: raw[raw.length - 1].e + tail, words: raw, segs, tempo };
}
window.buildTiming = buildTiming;
