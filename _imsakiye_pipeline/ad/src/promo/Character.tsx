// 2D flat character rig (Quickcut-like): face with eyes, brows, mouth (lip-flap), hair, beard, shirt/jacket, rigged arms.
// Feet at (0,0); the figure is ~1000 units tall. Everything is a function of time `t` (s).
import React from 'react';

export type Look = {
  skin: string; skin2: string; hair: string; hairStyle: 'short' | 'side' | 'curly' | 'bald';
  beard?: 'full' | 'stubble' | null; beardCol?: string;
  shirt: string; jacket?: string | null; pants: string; shoes: string; collar?: string; apron?: string | null;
};
export type Expr = 'neutral' | 'happy' | 'worried' | 'shocked' | 'smile';
// arm angles: [upper, elbow-relative] degrees; 0 = down, + = outward/up
export type ArmPose = [number, number];
export const ARM_POSES: Record<string, { L: ArmPose; R: ArmPose }> = {
  idle: { L: [8, 4], R: [8, 4] },
  type: { L: [14, -104], R: [14, -104] },
  wave: { L: [8, 4], R: [118, 40] },
  point: { L: [8, 4], R: [78, 4] },
  phone: { L: [8, 4], R: [-12, -118] },
  present: { L: [8, 4], R: [44, -70] },
  shrug: { L: [36, 80], R: [36, 80] },
  hips: { L: [32, -120], R: [32, -120] },
  head: { L: [140, 70], R: [140, 70] },
  cheeks: { L: [118, 160], R: [118, 160] },
};

const rad = (d: number) => (d * Math.PI) / 180;
const Arm: React.FC<{ side: 1 | -1; a: ArmPose; sleeve: string; skin: string; cuff?: string; hold?: React.ReactNode }> = ({ side, a, sleeve, skin, cuff, hold }) => {
  const sx = 102 * side, sy = -770, L1 = 175, L2 = 160;
  const r1 = rad(a[0]), r2 = rad(a[0] + a[1]);
  const ex = sx + Math.sin(r1) * L1 * side, ey = sy + Math.cos(r1) * L1;
  const hx = ex + Math.sin(r2) * L2 * side, hy = ey + Math.cos(r2) * L2;
  return (
    <g>
      <path d={`M${sx} ${sy} L${ex} ${ey} L${hx} ${hy}`} stroke="rgba(10,20,16,.42)" strokeWidth={62} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d={`M${sx} ${sy} L${ex} ${ey} L${hx} ${hy}`} stroke={sleeve} strokeWidth={54} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d={`M${sx + 10 * side} ${sy + 8} L${ex + 8 * side} ${ey}`} stroke="rgba(255,255,255,.10)" strokeWidth={14} strokeLinecap="round" fill="none" />
      {cuff && <circle cx={hx - Math.sin(r2) * 22 * side} cy={hy - Math.cos(r2) * 22} r={26} fill={cuff} />}
      <g transform={`translate(${hx} ${hy}) rotate(${-(a[0] + a[1]) * side})`}>
        <ellipse cx={0} cy={18} rx={25} ry={30} fill={skin} />
        <ellipse cx={-14 * side} cy={6} rx={9} ry={15} fill={skin} transform={`rotate(${25 * side} ${-14 * side} 6)`} />
        {hold}
      </g>
    </g>
  );
};

export const Character: React.FC<{
  look: Look; t: number; x: number; y: number; s?: number; dir?: 1 | -1; expr?: Expr; talk?: number; arms?: string;
  armL?: ArmPose; armR?: ArmPose; tilt?: number; holdR?: React.ReactNode; blinkSeed?: number; lookX?: number;
}> = ({ look, t, x, y, s = 1, dir = 1, expr = 'neutral', talk = 0, arms = 'idle', armL, armR, tilt = 0, holdR, blinkSeed = 0, lookX = 0 }) => {
  const P = ARM_POSES[arms] ?? ARM_POSES.idle;
  let L = armL ?? P.L, R = armR ?? P.R;
  if (arms === 'type') { L = [L[0] + Math.sin(t * 13) * 4, L[1]]; R = [R[0] + Math.sin(t * 13 + 1.7) * 4, R[1]]; }
  if (arms === 'wave') R = [R[0], R[1] + Math.sin(t * 9) * 18];
  const breathe = Math.sin(t * 2.1 + blinkSeed) * 4;
  // blink: quick close every ~3.4 s
  const bp = (t + blinkSeed * 1.37) % 3.4; const blink = bp < 0.12 ? Math.abs(Math.sin((bp / 0.12) * Math.PI)) : 0;
  // talking mouth: lip-flap from a few sines
  const flap = talk > 0 ? talk * (0.35 + 0.65 * Math.abs(Math.sin(t * 17 + Math.sin(t * 5.3) * 2))) : 0;
  const fx = dir * 9 + lookX; // face features shift towards the facing direction
  const hy = -905 + breathe * 0.4;
  const browY = { neutral: 0, happy: -3, worried: -4, shocked: -14, smile: -2 }[expr];
  const browTilt = { neutral: 0, happy: 4, worried: -12, shocked: 0, smile: 4 }[expr]; // + = outer ends up
  const eyeRy = (expr === 'shocked' ? 12 : 9) * (1 - blink * 0.9);
  const shirt = look.shirt, jacket = look.jacket;
  const mouth = (() => {
    const mx = fx, my = -856;
    if (flap > 0.05 || expr === 'shocked') {
      const h = expr === 'shocked' ? 14 + flap * 6 : 4 + flap * 13;
      return <g><ellipse cx={mx} cy={my + h * 0.3} rx={expr === 'shocked' ? 11 : 15} ry={h} fill="#5A2320" /><ellipse cx={mx} cy={my + h * 0.9} rx={8} ry={Math.max(1, h * 0.35)} fill="#C9605A" /></g>;
    }
    const curve = { neutral: 3, happy: 10, worried: -6, shocked: 0, smile: 12 }[expr];
    return <path d={`M${mx - 17} ${my} Q${mx} ${my + curve} ${mx + 17} ${my}`} stroke="#5A2320" strokeWidth={5} fill="none" strokeLinecap="round" />;
  })();
  const hair = (() => {
    switch (look.hairStyle) {
      case 'bald': return null;
      case 'curly': return <path d={`M-84 ${hy - 4} Q-96 ${hy - 110} 0 ${hy - 118} Q96 ${hy - 110} 84 ${hy - 4} Q74 ${hy - 60} 40 ${hy - 72} Q0 ${hy - 50} -40 ${hy - 72} Q-74 ${hy - 60} -84 ${hy - 4}Z`} fill={look.hair} />;
      case 'side': return <path d={`M-82 ${hy - 2} Q-92 ${hy - 104} 0 ${hy - 112} Q90 ${hy - 108} 84 ${hy - 10} Q70 ${hy - 70} 20 ${hy - 80} Q-30 ${hy - 82} -60 ${hy - 52} Q-74 ${hy - 30} -82 ${hy - 2}Z`} fill={look.hair} />;
      default: return <path d={`M-80 ${hy - 6} Q-86 ${hy - 104} 0 ${hy - 110} Q86 ${hy - 104} 80 ${hy - 6} Q72 ${hy - 64} 0 ${hy - 76} Q-72 ${hy - 64} -80 ${hy - 6}Z`} fill={look.hair} />;
    }
  })();
  const beard = look.beard ? (look.beard === 'full'
    ? <path d={`M-74 ${hy + 2} Q-74 ${hy + 96} 0 ${hy + 112} Q74 ${hy + 96} 74 ${hy + 2} Q60 ${hy + 34} 40 ${hy + 40} Q20 ${hy + 30} 0 ${hy + 32} Q-20 ${hy + 30} -40 ${hy + 40} Q-60 ${hy + 34} -74 ${hy + 2}Z`} fill={look.beardCol ?? look.hair} />
    : <path d={`M-72 ${hy + 6} Q-70 ${hy + 90} 0 ${hy + 104} Q70 ${hy + 90} 72 ${hy + 6} Q50 ${hy + 50} 0 ${hy + 56} Q-50 ${hy + 50} -72 ${hy + 6}Z`} fill={look.beardCol ?? look.hair} opacity={0.35} />) : null;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={6} rx={150} ry={22} fill="#000" opacity={0.16} />
      {/* legs */}
      <path d={`M-92 -470 L-80 -36 L-14 -36 L-6 -430 L6 -430 L14 -36 L80 -36 L92 -470Z`} fill={look.pants} />
      <ellipse cx={-50} cy={-16} rx={52} ry={22} fill={look.shoes} /><ellipse cx={50} cy={-16} rx={52} ry={22} fill={look.shoes} />
      {/* back arm */}
      <Arm side={-dir as 1 | -1} a={dir === 1 ? L : R} sleeve={jacket ?? shirt} skin={look.skin} />
      {/* torso */}
      <g transform={`translate(0 ${breathe * 0.5})`}>
        <path d={`M-112 -760 Q-118 -800 -70 -812 L70 -812 Q118 -800 112 -760 L96 -470 L-96 -470Z`} fill={shirt} />
        {look.apron && <path d="M-80 -700 L80 -700 L92 -420 L-92 -420Z" fill={look.apron} />}
        {jacket && <><path d="M-112 -760 Q-118 -800 -70 -812 L-26 -812 L-8 -470 L-96 -470Z" fill={jacket} /><path d="M112 -760 Q118 -800 70 -812 L26 -812 L8 -470 L96 -470Z" fill={jacket} /></>}
        <path d={`M${dir * 20} -812 L${dir * 112} -800 L${dir * 96} -470 L${dir * 6} -470Z`} fill="#000" opacity={0.07} />
        <path d="M-34 -812 L0 -770 L34 -812" fill="none" stroke={look.collar ?? '#ffffff'} strokeWidth={10} strokeLinejoin="round" />
        <rect x={-96} y={-482} width={192} height={16} rx={6} fill="#2A211A" opacity={0.85} />
      </g>
      {/* neck + head */}
      <g transform={`rotate(${tilt} 0 -820)`}>
        <rect x={-28} y={-842} width={56} height={44} rx={14} fill={look.skin2} />
        <ellipse cx={-78} cy={hy + 8} rx={14} ry={22} fill={look.skin2} /><ellipse cx={78} cy={hy + 8} rx={14} ry={22} fill={look.skin2} />
        <ellipse cx={0} cy={hy} rx={80} ry={94} fill={look.skin} />
        <path d={`M${-dir * 20} ${hy - 92} Q${-dir * 92} ${hy - 40} ${-dir * 70} ${hy + 50} Q${-dir * 40} ${hy + 90} ${-dir * 2} ${hy + 94} Q${-dir * 70} ${hy + 60} ${-dir * 70} ${hy}Q${-dir * 66} ${hy - 60} ${-dir * 20} ${hy - 92}Z`} fill="#000" opacity={0.06} />
        {beard}
        {hair}
        {/* brows */}
        {[-1, 1].map((sd) => <path key={sd} d={`M${fx + sd * 16} ${hy - 32 + browY - (sd === 1 ? 0 : 0)} L${fx + sd * 46} ${hy - 32 + browY - browTilt}`} stroke={look.hair === '#E8E2D6' ? '#9A8F80' : look.hair} strokeWidth={9} strokeLinecap="round" />)}
        {/* eyes */}
        {[-1, 1].map((sd) => <g key={sd}><ellipse cx={fx + sd * 30} cy={hy - 6} rx={expr === 'shocked' ? 9 : 8} ry={eyeRy} fill="#1E1612" />{blink < 0.5 && <circle cx={fx + sd * 30 + 3} cy={hy - 10} r={2.6} fill="#fff" />}</g>)}
        <path d={`M${fx + dir * 2} ${hy + 4} Q${fx + dir * 10} ${hy + 26} ${fx - dir * 4} ${hy + 30}`} stroke={look.skin2} strokeWidth={6} fill="none" strokeLinecap="round" />
        {mouth}
      </g>
      {/* front arm */}
      <Arm side={dir} a={dir === 1 ? R : L} sleeve={jacket ?? shirt} skin={look.skin} hold={holdR} />
    </g>
  );
};

export const LOOKS: Record<string, Look> = {
  emre: { skin: '#EBC6A2', skin2: '#D9AE86', hair: '#2B1D14', hairStyle: 'side', beard: 'stubble', beardCol: '#2B1D14', shirt: '#F2F2EE', jacket: '#2F5D50', pants: '#2A3440', shoes: '#1E1A17', collar: '#DADAD2' },
  hakan: { skin: '#E3B992', skin2: '#CFA07A', hair: '#5E5A55', hairStyle: 'short', beard: 'full', beardCol: '#6A655E', shirt: '#9FB7C9', jacket: '#3B4250', pants: '#2E2E33', shoes: '#1E1A17', collar: '#E8EEF2' },
};
