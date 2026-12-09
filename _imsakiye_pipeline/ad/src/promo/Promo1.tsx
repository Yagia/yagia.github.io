// Promo 1 — "Toplantı uzadı, ikindi kaçtı" (problem → app solution, Quickcut format)
import React from 'react';
import { AbsoluteFill, Audio, Img, Sequence, staticFile, useCurrentFrame, getRemotionEnvironment, interpolate, Easing } from 'remotion';
import { ThreeCanvas } from '@remotion/three';
import * as THREE from 'three';
import '@fontsource/nunito/800.css';
import '@fontsource/nunito/900.css';
import '@fontsource/playfair-display/800.css';
import { Character, LOOKS } from './Character';
import { Desk, Door, Office } from './Sets';
import { Cam, Phone, Particles, Lantern, useTex } from '../three-kit';
import LINES from './p1-lines.json';

export const FPS = 30;
type W = { w: string; s: number; e: number };
type Line = { id: string; who: 'emre' | 'hakan'; at: number; words: W[] };
const L = LINES as Line[];
const lineEnd = (l: Line) => l.at + (l.words.length ? l.words[l.words.length - 1].e : 1);
const byId = (id: string) => L.find((l) => l.id === id)!;
const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const k01 = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
const ez = (x: number) => Easing.inOut(Easing.cubic)(clamp(x));

// shot boundaries (s), derived from the dialogue
const l1 = byId('l1'), l2 = byId('l2'), l3 = byId('l3'), l4 = byId('l4'), l5 = byId('l5'), l6 = byId('l6');
const T = {
  a0: 0, a1: lineEnd(l2) + 0.5,              // office: boss asks, Emre says ok
  b1: l3.at - 1.8,                            // time-lapse until the shock line
  c0: lineEnd(l3) + 0.4, c1: lineEnd(l3) + 1.7, // "ERTESİ GÜN" card
  d1: l4.at - 0.2,                            // phone notification close-up
  e1: lineEnd(l5) + 0.35,                     // Emre leaves, boss ok
  end: lineEnd(l6) + 2.0,
};
export const P1_DURATION = T.end;

const talking = (t: number, who: string) => L.some((l) => l.who === who && t >= l.at + (l.words[0]?.s ?? 0) && t <= lineEnd(l) - 0.05 &&
  l.words.some((w) => t >= l.at + w.s - 0.02 && t <= l.at + w.e + 0.02)) ? 1 : 0;

const Caption: React.FC<{ t: number; line: Line; x: number; y: number; hi?: string[] }> = ({ t, line, x, y, hi = [] }) => {
  // long lines are shown one sentence at a time
  const chunks: W[][] = []; let cur: W[] = [];
  line.words.forEach((w) => { cur.push(w); if (/[.!?]$/.test(w.w)) { chunks.push(cur); cur = []; } }); if (cur.length) chunks.push(cur);
  let chunk = chunks[0];
  for (const c of chunks) if (t >= line.at + c[0].s - 0.15) chunk = c;
  const s = line.at, e = lineEnd(line);
  if (t < s - 0.1 || t > e + 0.7) return null;
  const k = k01(t, s - 0.1, s + 0.15) * (1 - k01(t, e + 0.4, e + 0.7));
  return (
    <div style={{ position: 'absolute', left: Math.max(40, Math.min(1040 - 860, x - 430)), top: y, width: 860, textAlign: 'center', opacity: k, transform: `scale(${0.94 + 0.06 * k})` }}>
      <span style={{ display: 'inline-block', font: '900 54px/1.2 Nunito', color: '#fff', background: 'rgba(10,39,31,.86)', borderRadius: 28, padding: '16px 28px', boxShadow: '0 12px 30px rgba(0,0,0,.25)' }}>
      “{chunk.map((w, i) => {
        const on = t >= s + w.s - 0.02;
        const isHi = hi.some((h) => w.w.toLocaleLowerCase('tr').startsWith(h));
        return <span key={i} style={{ color: !on ? 'rgba(255,255,255,.42)' : isHi ? '#F6C453' : '#fff' }}>{w.w}{i < chunk.length - 1 ? ' ' : ''}</span>;
      })}”</span>
    </div>
  );
};

const ClockChip: React.FC<{ text: string; warn?: boolean; k: number }> = ({ text, warn, k }) => (
  <div style={{ position: 'absolute', top: 160, width: '100%', textAlign: 'center', opacity: k }}>
    <span style={{ display: 'inline-block', font: '900 64px Nunito', letterSpacing: 2, padding: '14px 34px', borderRadius: 22, color: warn ? '#fff' : '#F4E9D2',
      background: warn ? '#C2413A' : 'rgba(10,39,31,.88)', boxShadow: '0 12px 30px rgba(0,0,0,.25)' }}>{text}</span>
  </div>
);

const hhmm = (mins: number) => `${String(Math.floor(mins / 60)).padStart(2, '0')}:${String(Math.floor(mins % 60)).padStart(2, '0')}`;

const Phone3D: React.FC<{ t: number }> = ({ t }) => {
  const tex = useTex('home.jpg');
  const k = ez(k01(t, 0, 1.2));
  return (<>
    <color attach="background" args={['#0A271F']} />
    <Cam pos={[0, -0.1, 5.6]} look={[0, -0.45, 0]} fov={40} />
    <Particles t={t} n={70} spread={9} o={0.55} />
    <Lantern position={[-1.35, 1.5, -1.8]} t={t} />
    <Lantern position={[1.4, 1.7, -2.1]} t={t} ph={1.3} />
    <ambientLight intensity={0.9} />
    <directionalLight position={[2, 3, 5]} intensity={1.6} color="#FFF4E0" />
    <pointLight position={[-3, 1, 3]} intensity={8} color="#9FE3C8" distance={12} />
    <group rotation={[0.02 + (1 - k) * -0.6, -0.22 + Math.sin(t * 0.8) * 0.05, (1 - k) * 0.12]} position={[0, -0.55 - (1 - k) * 1.0, 0]} scale={1.08}><Phone tex={tex} /></group>
  </>);
};

export const Promo1: React.FC = () => {
  const f = useCurrentFrame(); const t = f / FPS;
  const env = getRemotionEnvironment();
  const withAudio = (env.isRendering || env.isStudio) && process.env.REMOTION_AUDIO === '1';
  // ---------------- choose shot
  let shot: 'office' | 'lapse' | 'card' | 'phone' | 'leave' | 'pitch' = 'office';
  if (t >= T.a1) shot = 'lapse';
  if (t >= T.c0) shot = 'card';
  if (t >= T.c1) shot = 'phone';
  if (t >= T.d1) shot = 'leave';
  if (t >= T.e1) shot = 'pitch';
  // clock + dusk during the time-lapse
  const lap = ez(k01(t, T.a1 + 0.3, T.b1 + 0.6));
  const mins = shot === 'office' ? 16 * 60 + 40 : shot === 'lapse' ? 16 * 60 + 40 + lap * 58 : 16 * 60 + 5;
  const dusk = shot === 'lapse' ? lap : 0;
  const shocked = shot === 'lapse' && t >= l3.at - 0.5;
  // camera per shot: world point (fx, fy) lands in the frame centre, zoom s
  let cam = { s: 1.06, fx: 540, fy: 1000 };
  if (shot === 'office') { const k = ez(k01(t, 0, T.a1)); cam = { s: 1.06 + 0.05 * k, fx: 540, fy: 1000 }; }
  if (shot === 'lapse') { const p = ez(k01(t, l3.at - 0.6, l3.at + 0.15)); cam = { s: 1.12 + p * 0.95, fx: 600 + p * 30, fy: 1050 - p * 250 }; }
  if (shot === 'pitch') { const k = ez(k01(t, T.e1, T.e1 + 1.2)); cam = { s: 1.6 + k * 0.08, fx: 700, fy: 800 }; }
  const emreX = shot === 'leave' && t > l5.at ? 640 + ez(k01(t, l5.at, T.e1)) * 260 : 640;
  const hakanTalk = talking(t, 'hakan'), emreTalk = talking(t, 'emre');
  const phoneInHand = <g transform="translate(6 40) rotate(6)"><rect x={-34} y={-62} width={68} height={128} rx={12} fill="#1B1F1E" /><image href={staticFile('home.jpg')} x={-29} y={-56} width={58} height={116} preserveAspectRatio="xMidYMid slice" /></g>;

  return (
    <AbsoluteFill style={{ background: '#E3EBE3' }}>
      {withAudio && L.map((l) => <Sequence key={l.id} from={Math.round(l.at * FPS)}><Audio src={staticFile(`p1/${l.id}.mp3`)} /></Sequence>)}
      {withAudio && Array.from({ length: 12 }, (_, i) => <Sequence key={'tk' + i} from={Math.round((T.a1 + 0.3 + i * 0.2) * FPS)} durationInFrames={6}><Audio src={staticFile('sfx/tick.wav')} volume={0.5} /></Sequence>)}
      {withAudio && <Sequence from={Math.round((T.c1 + 0.5) * FPS)}><Audio src={staticFile('sfx/ding.wav')} volume={0.8} /></Sequence>}
      {withAudio && <Sequence from={Math.round((T.c0 - 0.1) * FPS)}><Audio src={staticFile('sfx/whoosh.wav')} volume={0.6} /></Sequence>}

      {(shot === 'office' || shot === 'lapse' || shot === 'leave' || shot === 'pitch') && (
        <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
          <g transform={`translate(540 960) scale(${cam.s}) translate(${-cam.fx} ${-cam.fy})`}>
            <g filter={shot === 'pitch' ? 'url(#bgblur)' : undefined}>
              <defs><filter id="bgblur"><feGaussianBlur stdDeviation="6" /></filter></defs>
              <Office t={t} dusk={dusk} clock={hhmm(mins)} />
              <Door x={150} open={1} />
              {shot !== 'pitch' && <Character look={LOOKS.hakan} t={t} x={190} y={1400} s={0.82} dir={1} talk={hakanTalk}
                expr={shot === 'leave' && t > l5.at ? 'smile' : 'neutral'} arms={hakanTalk ? 'present' : 'idle'} blinkSeed={2} />}
            </g>
            {shot !== 'pitch' && <Character look={LOOKS.emre} t={t} x={emreX} y={1560} s={0.9} dir={shot === 'leave' && t > l5.at ? 1 : -1} talk={emreTalk}
              expr={shocked ? 'shocked' : shot === 'leave' ? 'smile' : 'neutral'} arms={shot === 'leave' ? (t < l5.at ? 'phone' : 'idle') : shocked ? 'cheeks' : (shot === 'lapse' ? 'type' : 'idle')}
              lookX={shot === 'lapse' && shocked ? 14 : 0} holdR={shot === 'leave' && t < l5.at ? phoneInHand : undefined} blinkSeed={1} />}
            {shot === 'pitch' && <Character look={LOOKS.emre} t={t} x={560} y={1560} s={0.9} dir={1} talk={emreTalk} expr="smile" arms={t > l6.at + 1.8 ? 'present' : 'idle'} blinkSeed={1} />}
            {shot !== 'pitch' && <Desk t={t} phone={shot === 'office'} />}
          </g>
        </svg>
      )}
      {shot === 'phone' && <ThreeCanvas width={1080} height={1920} flat gl={{ antialias: true, toneMapping: THREE.NoToneMapping }}><Phone3D t={t - T.c1} /></ThreeCanvas>}
      {shot === 'phone' && (() => { const k = ez(k01(t, T.c1 + 0.45, T.c1 + 0.8)); return (
        <div style={{ position: 'absolute', top: 210 + (1 - k) * -120, left: 70, width: 940, opacity: k, background: 'rgba(250,250,247,.96)', borderRadius: 34, padding: '26px 30px',
          display: 'flex', gap: 24, alignItems: 'center', boxShadow: '0 18px 50px rgba(0,0,0,.22)' }}>
          <Img src={staticFile('icon.png')} style={{ width: 96, height: 96, borderRadius: 22 }} />
          <div><div style={{ font: '800 30px Nunito', color: '#6A706C' }}>İMSAKİYE · şimdi</div>
            <div style={{ font: '900 44px Nunito', color: '#18201C' }}>İkindiye 15 dakika kaldı 🕌</div></div>
        </div>); })()}
      {shot === 'card' && (() => { const k = k01(t, T.c0, T.c0 + 0.3) * (1 - k01(t, T.c1 - 0.25, T.c1)); return (
        <AbsoluteFill style={{ background: '#0A271F', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ fontFamily: 'Playfair Display', fontWeight: 800, fontSize: 110, color: '#E2BC6E', opacity: k, transform: `translateY(${(1 - k) * 20}px)` }}>Ertesi gün…</div>
        </AbsoluteFill>); })()}

      {/* clock chip */}
      {shot === 'office' && <ClockChip text="🕓 16:40" k={k01(t, 0.1, 0.4)} />}
      {shot === 'lapse' && <ClockChip text={shocked ? '17:38 · İkindi çıktı' : `🕓 ${hhmm(mins)}`} warn={shocked} k={1} />}
      {shot === 'leave' && <ClockChip text="🕓 16:05" k={k01(t, T.d1, T.d1 + 0.3)} />}

      {/* dialogue captions (above the speaker) */}
      <Caption t={t} line={l1} x={360} y={420} hi={['toplantı', 'uzayacak']} />
      <Caption t={t} line={l2} x={640} y={420} />
      <Caption t={t} line={l3} x={540} y={460} hi={['ikindi', 'kaçtı']} />
      <Caption t={t} line={l4} x={600} y={420} hi={['on']} />
      <Caption t={t} line={l5} x={380} y={420} />
      <Caption t={t} line={l6} x={540} y={140} hi={['kaçmıyor', 'imsakiye', 'ios', 'android', 'takip']} />

      {shot === 'pitch' && (() => { const k = ez(k01(t, l6.at + 1.7, l6.at + 2.3)); return (
        <div style={{ position: 'absolute', left: 640, top: 560, width: 380, height: 800, opacity: k, transform: `translateX(${(1 - k) * 160}px) rotate(${4 - k * 2}deg)`,
          borderRadius: 54, background: '#1B1F1E', padding: 16, boxShadow: '0 30px 60px rgba(0,0,0,.35)' }}>
          <Img src={staticFile('home.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 40 }} />
        </div>); })()}
      {shot === 'pitch' && (() => { const k = ez(k01(t, l6.at + 6.2, l6.at + 6.7)), k2 = ez(k01(t, l6.at + 10.2, l6.at + 10.7)); const pulse = 1 + 0.05 * Math.sin(t * 6); return (
        <div style={{ position: 'absolute', top: 1440, width: '100%', textAlign: 'center' }}>
          <div style={{ opacity: k, transform: `translateY(${(1 - k) * 24}px)` }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 20, background: '#0A271F', color: '#F4E9D2', font: '900 42px Nunito', borderRadius: 60, padding: '16px 36px 16px 16px', boxShadow: '0 14px 40px rgba(0,0,0,.3)' }}>
              <Img src={staticFile('icon.png')} style={{ width: 80, height: 80, borderRadius: 18 }} />İmsakiye · iOS & Android ücretsiz</div>
          </div>
          <div style={{ marginTop: 22, opacity: k2, transform: `scale(${(0.9 + 0.1 * k2) * pulse})` }}>
            <span style={{ display: 'inline-block', font: '900 40px Nunito', color: '#0A271F', background: '#D8B064', borderRadius: 50, padding: '16px 38px' }}>+ Takip et · @imsakiye.social</span>
          </div>
        </div>); })()}
    </AbsoluteFill>
  );
};
