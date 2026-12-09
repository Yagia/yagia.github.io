// İmsakiye ad: problem → realisation → fix, told by one character in low-poly 3D (three.js), with karaoke captions.
import React, { useEffect, useState } from 'react';
import { AbsoluteFill, Audio, Img, continueRender, delayRender, staticFile, useCurrentFrame, getRemotionEnvironment } from 'remotion';
import { ThreeCanvas } from '@remotion/three';
import * as THREE from 'three';
import '@fontsource/playfair-display/800.css';
import '@fontsource/nunito/800.css';
import '@fontsource/nunito/900.css';
import { DURATION, FPS, SEGMENTS, WINDOWS, WORDS, wt } from './script';
import { CityScene, CtaScene, HourglassScene, Office, PhoneScene, PrayerScene, WindowScene } from './Scenes';
import { clamp, prog } from './three-kit';

const SCENES: Record<string, React.FC<{ t: number; g: number }>> = {
  office: Office, city: CityScene, window: WindowScene, hourglass: HourglassScene, phone: PhoneScene, prayer: PrayerScene, cta: CtaScene,
};

// karaoke cards (≤ 30 chars or sentence end)
type Card = { words: typeof WORDS; s: number; e: number };
const CARDS: Card[] = (() => {
  const out: Card[] = []; let cur: typeof WORDS = [];
  const flush = () => { if (cur.length) { out.push({ words: cur, s: cur[0].s, e: cur[cur.length - 1].e }); cur = []; } };
  WORDS.forEach((w) => {
    const len = cur.reduce((a, x) => a + x.w.length + 1, 0);
    if (cur.length && (len + w.w.length > 28 || w.seg !== cur[0].seg)) flush();
    cur.push(w);
    if (/[.!?…:]$/.test(w.w) || (/[,;]$/.test(w.w) && len > 12)) flush();
  });
  flush(); return out;
})();

const Chip: React.FC<{ text: string; t: number; at: number; x: number; y: number }> = ({ text, t, at, x, y }) => {
  const k = prog(t, at, at + 0.3), out = prog(t, at + 1.6, at + 2.0);
  if (k <= 0 || out >= 1) return null;
  return <div style={{ position: 'absolute', left: x, top: y - 20 * (1 - k), opacity: k * (1 - out), transform: `scale(${0.9 + 0.1 * k})`, font: '800 34px Nunito', color: '#F4E9D2',
    background: 'rgba(6,25,26,.82)', border: '1.5px solid rgba(216,176,100,.5)', borderRadius: 24, padding: '14px 24px', boxShadow: '0 10px 30px rgba(0,0,0,.35)' }}>{text}</div>;
};

export const Ad: React.FC = () => {
  const frame = useCurrentFrame();
  const g = frame / FPS;
  const [fontsHandle] = useState(() => delayRender('fonts'));
  useEffect(() => { document.fonts.ready.then(() => continueRender(fontsHandle)); }, [fontsHandle]);

  let si = 0; WINDOWS.forEach((w, i) => { if (g >= w.a) si = i; });
  const seg = SEGMENTS[si], win = WINDOWS[si];
  const Scene = SCENES[seg.scene];
  // dip to dark between scenes
  const edge = Math.min(si === 0 ? 9 : g - win.a, si === SEGMENTS.length - 1 ? 9 : win.b - g);
  const dip = 1 - clamp(edge / 0.22);
  // title
  let tStart = 0; for (let i = si; i >= 0; i--) { if (SEGMENTS[i].title.join() !== seg.title.join()) break; tStart = i === 0 ? -9 : WINDOWS[i].a; }
  const tk = clamp((g - tStart) / 0.4);
  // captions
  let card: Card | null = null; for (const c of CARDS) if (g >= c.s - 0.05) card = c;
  const narrEnd = WORDS.length ? WORDS[WORDS.length - 1].e : 0;
  const lt = g - win.a;
  const env = getRemotionEnvironment();
  const audio = env.isRendering || env.isStudio ? staticFile('vo.mp3') : null;
  const cta = SEGMENTS.length - 1;
  const ctaK = si === cta ? prog(g, wt(cta, 'imsakiye') - 0.2, wt(cta, 'imsakiye') + 0.4) : 0;
  const appChip = si === 4 ? prog(lt, (WINDOWS[4].b - WINDOWS[4].a) * 0.42, (WINDOWS[4].b - WINDOWS[4].a) * 0.42 + 0.4) : 0;

  return (
    <AbsoluteFill style={{ background: '#06191A' }}>
      {audio && process.env.REMOTION_AUDIO === '1' && <Audio src={audio} />}
      <ThreeCanvas key={seg.scene} width={1080} height={1920} flat gl={{ antialias: true, toneMapping: THREE.NoToneMapping }}>
        <Scene t={lt} g={g} />
      </ThreeCanvas>
      {/* legibility gradients */}
      <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(4,18,14,.78) 0%, rgba(4,18,14,0) 24%, rgba(4,18,14,0) 58%, rgba(4,18,14,.85) 76%, rgba(4,18,14,.95) 100%)' }} />
      <div style={{ position: 'absolute', top: 112, width: '100%', textAlign: 'center' }}>
        <span style={{ display: 'inline-block', font: '800 23px Nunito', letterSpacing: 5, color: '#D8B064', border: '1.5px solid rgba(216,176,100,.5)', borderRadius: 40, padding: '9px 26px 8px', background: 'rgba(4,20,16,.55)' }}>BİR HİKÂYE</span>
      </div>
      <div style={{ position: 'absolute', top: 178, width: '100%', textAlign: 'center', fontFamily: 'Playfair Display', fontWeight: 800, fontSize: 82, lineHeight: 1.04, color: '#F4E9D2',
        textShadow: '0 4px 30px rgba(0,0,0,.65)', opacity: tk, transform: `translateY(${(1 - tk) * 16}px)` }}>
        <div>{seg.title[0]}</div><div style={{ color: '#E2BC6E', fontSize: 74 }}>{seg.title[1]}</div>
      </div>
      {/* notification chips while "iş, telefon, trafik" */}
      {si === 1 && <>
        <Chip text="📅 Toplantı · 15:30" t={g} at={wt(1, 'iş')} x={110} y={560} />
        <Chip text="💬 12 yeni mesaj" t={g} at={wt(1, 'telefon')} x={560} y={660} />
        <Chip text="🚗 Trafik · 35 dk" t={g} at={wt(1, 'trafik')} x={200} y={780} />
        <Chip text="⏰ İkindi vakti çıktı" t={g} at={wt(1, 'çıkmış') - 0.1} x={300} y={900} />
      </>}
      {appChip > 0 && <div style={{ position: 'absolute', top: 1105, width: '100%', textAlign: 'center', opacity: appChip }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 14, font: '800 32px Nunito', color: '#F4E9D2', background: 'rgba(6,25,26,.8)', border: '1.5px solid rgba(216,176,100,.45)', borderRadius: 40, padding: '10px 26px 10px 12px' }}>
          <Img src={staticFile('icon.png')} style={{ width: 52, height: 52, borderRadius: 13 }} />İmsakiye · sıradaki vakte kalan süre</span>
      </div>}
      {si === 5 && <div style={{ position: 'absolute', top: 420, width: '100%', display: 'flex', justifyContent: 'center', gap: 14 }}>
        {['Sabah', 'Öğle', 'İkindi', 'Akşam', 'Yatsı'].map((n, i) => {
          const t0 = wt(5, 'beş'), t1 = wt(5, 'vaktinde') + 0.4; const on = prog(g, t0 + (t1 - t0) * (i / 5), t0 + (t1 - t0) * (i / 5) + 0.35);
          return <span key={n} style={{ font: '800 32px Nunito', padding: '12px 20px', transform: `scale(${1 + 0.12 * Math.sin(Math.PI * clamp(on))})`, borderRadius: 30, color: on > .5 ? '#0A271F' : '#F4E9D2', background: on > .5 ? '#D8B064' : 'rgba(6,25,26,.7)', border: '1.5px solid rgba(216,176,100,.5)' }}>{on > .5 ? '✓ ' : ''}{n}</span>;
        })}
      </div>}
      {card && g <= narrEnd + 0.5 && <div style={{ position: 'absolute', top: 1238, left: 80, width: 920, textAlign: 'center', font: '900 58px/1.24 Nunito', color: 'rgba(244,233,210,.32)', textShadow: '0 3px 14px rgba(0,0,0,.5)' }}>
        {card.words.map((w, i) => <span key={i} style={{ color: g >= w.e ? '#F4E9D2' : g >= w.s ? '#F1D697' : undefined }}>{w.w}{i < card!.words.length - 1 ? ' ' : ''}</span>)}
      </div>}
      {ctaK > 0 && <div style={{ position: 'absolute', top: 1420, width: '100%', textAlign: 'center', opacity: ctaK, transform: `translateY(${(1 - ctaK) * 20}px)` }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 18, background: '#D8B064', color: '#0A271F', font: '900 36px Nunito', borderRadius: 50, padding: '14px 34px 14px 16px' }}>
          <Img src={staticFile('icon.png')} style={{ width: 64, height: 64, borderRadius: 16 }} />İmsakiye · App Store'da ücretsiz</div>
        <div style={{ marginTop: 18, font: '800 26px Nunito', color: 'rgba(244,233,210,.85)' }}>Bağlantı profilde · @imsakiye.social</div>
      </div>}
      <AbsoluteFill style={{ background: '#030C0A', opacity: dip }} />
    </AbsoluteFill>
  );
};
export const AD_FRAMES = Math.ceil(DURATION * FPS);
