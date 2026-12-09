// Low-poly 3D kit for the ad: character, room, city + mosque, sun, hourglass, phone, rug, lanterns.
import React, { useEffect, useMemo, useState } from 'react';
import * as THREE from 'three';
import { useThree } from '@react-three/fiber';
import { continueRender, delayRender, staticFile } from 'remotion';

export const C = {
  bg0: '#06191A', bg1: '#0A271F', bg2: '#0F3328', bg3: '#174334', bg4: '#21563F',
  gold: '#D8B064', gold2: '#F1D697', cream: '#F4E9D2', skin: '#E8CFAE', wood: '#6E4A2E', wood2: '#5A3A22',
};
export const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const ease = (k: number) => (k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2);
export const prog = (t: number, a: number, b: number) => ease(clamp((t - a) / (b - a)));
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const mixColor = (a: string, b: string, k: number) => new THREE.Color(a).lerp(new THREE.Color(b), clamp(k));

export const useTex = (file: string) => {
  const [tex, setTex] = useState<THREE.Texture | null>(null);
  const [handle] = useState(() => delayRender('texture ' + file));
  const advance = useThree((s) => s.advance);
  useEffect(() => {
    new THREE.TextureLoader().load(staticFile(file), (t) => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.needsUpdate = true; setTex(t); },
      undefined, (e) => { console.error('texture failed', file, e); continueRender(handle); });
  }, [file, handle]);
  // release the frame only after the texture is in the scene
  // Remotion drives the canvas frame by frame (no render loop): draw once more with the texture, then release the frame
  useEffect(() => { if (tex) { advance(performance.now()); requestAnimationFrame(() => { advance(performance.now()); continueRender(handle); }); } }, [tex, handle, advance]);
  return tex;
};

export const Cam: React.FC<{ pos: [number, number, number]; look: [number, number, number]; fov?: number }> = ({ pos, look, fov = 40 }) => {
  const { camera } = useThree();
  camera.position.set(...pos);
  (camera as THREE.PerspectiveCamera).fov = fov;
  (camera as THREE.PerspectiveCamera).updateProjectionMatrix();
  camera.lookAt(...look);
  return null;
};

const M: React.FC<{ c: string; e?: string; ei?: number; o?: number; rough?: number }> = ({ c, e, ei = 1, o = 1, rough = .85 }) =>
  <meshStandardMaterial color={c} emissive={e ?? '#000000'} emissiveIntensity={e ? ei : 0} roughness={rough} metalness={0} transparent={o < 1} opacity={o} flatShading />;

// ---------------------------------------------------------------- character (faceless, kufi + beard)
export type Pose = 'stand' | 'type' | 'phone' | 'slump' | 'dua' | 'walk';
const ARMS: Record<Pose, { sx: number; sz: number; el: number }> = {
  stand: { sx: 0.1, sz: 0.12, el: -0.15 },
  type: { sx: -1.05, sz: 0.18, el: -0.55 },
  phone: { sx: -1.25, sz: 0.25, el: -1.35 },
  slump: { sx: 0.25, sz: 0.06, el: -0.05 },
  dua: { sx: -0.45, sz: 0.35, el: -1.75 },
  walk: { sx: 0, sz: 0.12, el: -0.2 },
};
const Arm: React.FC<{ side: 1 | -1; sx: number; sz: number; el: number; robe: string; phone?: boolean }> = ({ side, sx, sz, el, robe, phone }) => (
  <group position={[0.25 * side, 1.18, 0]} rotation={[sx, 0, sz * side]}>
    <mesh position={[0, -0.17, 0]}><capsuleGeometry args={[0.07, 0.26, 4, 8]} /><M c={robe} /></mesh>
    <group position={[0, -0.34, 0]} rotation={[el, 0, 0]}>
      <mesh position={[0, -0.15, 0]}><capsuleGeometry args={[0.062, 0.22, 4, 8]} /><M c={robe} /></mesh>
      <mesh position={[0, -0.32, 0]}><sphereGeometry args={[0.068, 10, 8]} /><M c={C.skin} /></mesh>
      {phone && <mesh position={[0, -0.36, 0.04]} rotation={[0.3, 0, 0]}><boxGeometry args={[0.1, 0.2, 0.015]} /><M c="#111" e="#9FE3C8" ei={0.8} /></mesh>}
    </group>
  </group>
);
export const Person: React.FC<{ pose?: Pose; t?: number; robe?: string; cap?: string; beard?: string; sit?: boolean; kneel?: boolean; headTilt?: number;
  position?: [number, number, number]; rotY?: number; scale?: number; phoneIn?: 1 | -1 }> =
  ({ pose = 'stand', t = 0, robe = '#3F6E5C', cap = '#F1E9D8', beard = '#3A2E22', sit = false, kneel = false, headTilt = 0, position = [0, 0, 0], rotY = 0, scale = 1, phoneIn }) => {
    const a = { ...ARMS[pose] };
    const breathe = Math.sin(t * 1.8) * 0.01;
    let lsx = a.sx, rsx = a.sx;
    if (pose === 'type') { lsx += Math.sin(t * 14) * 0.06; rsx += Math.sin(t * 14 + 1.3) * 0.06; }
    if (pose === 'walk') { lsx = Math.sin(t * 6) * 0.45; rsx = -Math.sin(t * 6) * 0.45; }
    const drop = sit ? -0.42 : kneel ? -0.5 : 0;
    return (
      <group position={position} rotation={[0, rotY, 0]} scale={scale}>
        <mesh position={[0, 0.005, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[sit ? 0.55 : 0.42, 24]} /><meshBasicMaterial color="#000" transparent opacity={0.28} /></mesh>
        {!sit && !kneel && <>
          <mesh position={[-0.11, 0.05, 0.04 + (pose === 'walk' ? Math.sin(t * 6) * 0.12 : 0)]}><boxGeometry args={[0.12, 0.1, 0.24]} /><M c="#2A211A" /></mesh>
          <mesh position={[0.11, 0.05, 0.04 - (pose === 'walk' ? Math.sin(t * 6) * 0.12 : 0)]}><boxGeometry args={[0.12, 0.1, 0.24]} /><M c="#2A211A" /></mesh>
        </>}
        {sit && <>
          <mesh position={[-0.12, 0.47, 0.22]} rotation={[Math.PI / 2, 0, 0]}><capsuleGeometry args={[0.1, 0.36, 4, 8]} /><M c={robe} /></mesh>
          <mesh position={[0.12, 0.47, 0.22]} rotation={[Math.PI / 2, 0, 0]}><capsuleGeometry args={[0.1, 0.36, 4, 8]} /><M c={robe} /></mesh>
          <mesh position={[-0.12, 0.22, 0.42]}><capsuleGeometry args={[0.08, 0.32, 4, 8]} /><M c={robe} /></mesh>
          <mesh position={[0.12, 0.22, 0.42]}><capsuleGeometry args={[0.08, 0.32, 4, 8]} /><M c={robe} /></mesh>
        </>}
        <group position={[0, drop + breathe, 0]}>
          <mesh position={[0, 0.68, 0]}><cylinderGeometry args={[0.24, kneel ? 0.5 : 0.36, kneel ? 0.9 : 1.2, 14]} /><M c={robe} /></mesh>
          <mesh position={[0, 0.86, 0]}><cylinderGeometry args={[0.275, 0.285, 0.08, 14]} /><M c={new THREE.Color(robe).offsetHSL(0, 0, 0.12).getStyle()} /></mesh>
          <group position={[0, 1.42, 0]} rotation={[headTilt + (pose === 'slump' ? 0.35 : 0), 0, 0]}>
            <mesh><sphereGeometry args={[0.2, 18, 14]} /><M c={C.skin} rough={0.7} /></mesh>
            <mesh position={[0, 0.03, -0.02]} rotation={[-0.35, 0, 0]}><sphereGeometry args={[0.208, 18, 10, 0, Math.PI * 2, 0, Math.PI / 3.3]} /><M c={cap} /></mesh>
            <mesh position={[0, -0.12, 0.1]} scale={[0.95, 0.75, 0.7]}><sphereGeometry args={[0.19, 14, 10]} /><M c={beard} /></mesh>
            <mesh position={[0, -0.01, 0.19]}><sphereGeometry args={[0.035, 8, 6]} /><M c="#D9B88F" /></mesh>
          </group>
          {pose === 'phone' ? <Arm side={-1} sx={-0.75} sz={0.12} el={-0.45} robe={robe} /> : <Arm side={-1} sx={lsx} sz={a.sz} el={a.el} robe={robe} phone={phoneIn === -1} />}
          <Arm side={1} sx={rsx} sz={a.sz} el={a.el} robe={robe} phone={phoneIn === 1} />
        </group>
      </group>
    );
  };

// ---------------------------------------------------------------- room pieces
export const Room: React.FC<{ wall?: string; floor?: string; win?: string; winEmissive?: number }> = ({ wall = C.bg2, floor = '#2A1C10', win = '#0B2A30', winEmissive = 0.6 }) => (
  <group>
    <mesh position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[14, 14]} /><M c={floor} /></mesh>
    <mesh position={[0, 3, -2.5]}><planeGeometry args={[14, 6]} /><M c={wall} /></mesh>
    <mesh position={[-3.2, 3, 0]} rotation={[0, Math.PI / 2, 0]}><planeGeometry args={[10, 6]} /><M c={new THREE.Color(wall).offsetHSL(0, 0, -0.04).getStyle()} /></mesh>
    {/* window with arch top */}
    <group position={[1.6, 2.1, -2.48]}>
      <mesh><planeGeometry args={[1.6, 1.9]} /><M c={win} e={win} ei={winEmissive} /></mesh>
      <mesh position={[0, 0.95, 0]}><circleGeometry args={[0.8, 24, 0, Math.PI]} /><M c={win} e={win} ei={winEmissive} /></mesh>
      <mesh position={[0, 0, 0.01]}><boxGeometry args={[0.06, 2.6, 0.04]} /><M c={C.wood2} /></mesh>
      <mesh position={[0, 0.2, 0.01]}><boxGeometry args={[1.6, 0.06, 0.04]} /><M c={C.wood2} /></mesh>
    </group>
  </group>
);
export const Desk: React.FC<{ t: number; screen?: string }> = ({ t, screen = '#BFE6FF' }) => (
  <group position={[0, 0, 0.9]}>
    <mesh position={[0, 0.74, 0]}><boxGeometry args={[1.6, 0.06, 0.8]} /><M c={C.wood} /></mesh>
    {[[-0.72, -0.34], [0.72, -0.34], [-0.72, 0.34], [0.72, 0.34]].map(([x, z], i) => <mesh key={i} position={[x, 0.37, z]}><boxGeometry args={[0.06, 0.74, 0.06]} /><M c={C.wood2} /></mesh>)}
    <group position={[0, 0.78, 0.05]}>
      <mesh position={[0, 0.005, 0.12]}><boxGeometry args={[0.6, 0.02, 0.4]} /><M c="#3A3A3A" /></mesh>
      <mesh position={[0, 0.2, -0.08]} rotation={[-0.25, 0, 0]}><boxGeometry args={[0.6, 0.4, 0.02]} /><M c="#2A2A2A" e={screen} ei={0.9 + Math.sin(t * 3) * 0.05} /></mesh>
    </group>
    <mesh position={[0.55, 0.83, 0.1]}><cylinderGeometry args={[0.05, 0.045, 0.12, 12]} /><M c={C.cream} /></mesh>
  </group>
);
export const WallClock: React.FC<{ speed: number; t: number; position?: [number, number, number] }> = ({ speed, t, position = [-1.2, 2.6, -2.47] }) => (
  <group position={position}>
    <mesh rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.38, 0.38, 0.05, 32]} /><M c={C.cream} /></mesh>
    <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.01]}><torusGeometry args={[0.38, 0.03, 8, 32]} /><M c={C.gold} /></mesh>
    <group rotation={[0, 0, -t * speed]} position={[0, 0, 0.04]}><mesh position={[0, 0.13, 0]}><boxGeometry args={[0.025, 0.27, 0.01]} /><M c="#222" /></mesh></group>
    <group rotation={[0, 0, -t * speed / 12]} position={[0, 0, 0.05]}><mesh position={[0, 0.08, 0]}><boxGeometry args={[0.04, 0.17, 0.01]} /><M c="#222" /></mesh></group>
  </group>
);

// ---------------------------------------------------------------- city, mosque, sun
export const Mosque: React.FC<{ position?: [number, number, number]; scale?: number; lit?: number }> = ({ position = [0, 0, 0], scale = 1, lit = 0 }) => (
  <group position={position} scale={scale}>
    <mesh position={[0, 1, 0]}><boxGeometry args={[3, 2, 2.4]} /><M c="#DCCFB4" /></mesh>
    <mesh position={[0, 2, 0]}><sphereGeometry args={[1.05, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2]} /><M c="#C9BB9C" /></mesh>
    <mesh position={[0, 3.2, 0]}><coneGeometry args={[0.06, 0.4, 8]} /><M c={C.gold} e={C.gold} ei={0.4} /></mesh>
    {[-1.9, 1.9].map((x) => <group key={x} position={[x, 0, 0.6]}>
      <mesh position={[0, 2.2, 0]}><cylinderGeometry args={[0.16, 0.2, 4.4, 10]} /><M c="#E4D8BE" /></mesh>
      <mesh position={[0, 3.6, 0]}><cylinderGeometry args={[0.26, 0.26, 0.12, 10]} /><M c="#C9BB9C" e={C.gold2} ei={lit * 1.2} /></mesh>
      <mesh position={[0, 4.75, 0]}><coneGeometry args={[0.2, 0.7, 10]} /><M c="#7A9A8A" /></mesh>
    </group>)}
    <mesh position={[0, 0.7, 1.21]}><planeGeometry args={[0.7, 1.4]} /><M c="#3A2A18" e={C.gold2} ei={lit * 0.8} /></mesh>
  </group>
);
export const City: React.FC<{ lit: number; seed?: number }> = ({ lit, seed = 7 }) => {
  const blocks = useMemo(() => {
    let s = seed; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    return Array.from({ length: 34 }, (_, i) => ({ x: -11 + (i % 17) * 1.35 + r() * 0.3, z: -3 - Math.floor(i / 17) * 2.2 - r(), w: 0.9 + r() * 0.5, h: 1 + r() * 3.2, d: 0.9 + r() * 0.6 }));
  }, [seed]);
  return <group>{blocks.map((b, i) => Math.abs(b.x) < 2.6 && b.z > -4.5 ? null : (
    <group key={i} position={[b.x, b.h / 2, b.z]}>
      <mesh><boxGeometry args={[b.w, b.h, b.d]} /><M c={i % 3 ? '#2E4A3E' : '#284236'} /></mesh>
      <mesh position={[0, 0, b.d / 2 + 0.01]}><planeGeometry args={[b.w * 0.6, b.h * 0.7]} /><M c="#1A2A24" e="#FFD98A" ei={lit * (0.25 + (i % 4) * 0.12)} /></mesh>
    </group>))}</group>;
};
export const Sun: React.FC<{ position: [number, number, number]; color?: string; size?: number }> = ({ position, color = '#FFE6AE', size = 0.8 }) => (
  <group position={position}>
    <mesh><sphereGeometry args={[size, 24, 16]} /><meshBasicMaterial color={color} /></mesh>
    <mesh><sphereGeometry args={[size * 1.8, 24, 16]} /><meshBasicMaterial color={color} transparent opacity={0.15} /></mesh>
    <pointLight color={color} intensity={30} distance={60} />
  </group>
);

// ---------------------------------------------------------------- hourglass, phone, rug, lantern, orbs
export const Hourglass: React.FC<{ t: number; k: number }> = ({ t, k }) => {
  const glass = useMemo(() => new THREE.LatheGeometry([[0.02, -1], [0.55, -0.95], [0.6, -0.6], [0.12, -0.05], [0.12, 0.05], [0.6, 0.6], [0.55, 0.95], [0.02, 1]].map(([x, y]) => new THREE.Vector2(x, y)), 32), []);
  return (
    <group rotation={[0.15, t * 0.4, Math.sin(t * 0.6) * 0.08]}>
      <mesh geometry={glass}><meshStandardMaterial color="#BFE8E0" transparent opacity={0.22} roughness={0.1} /></mesh>
      <mesh position={[0, 1.08, 0]}><cylinderGeometry args={[0.75, 0.75, 0.14, 24]} /><M c={C.wood} /></mesh>
      <mesh position={[0, -1.08, 0]}><cylinderGeometry args={[0.75, 0.75, 0.14, 24]} /><M c={C.wood} /></mesh>
      {[0, 1, 2, 3].map((i) => <mesh key={i} position={[Math.cos(i * 1.57) * 0.68, 0, Math.sin(i * 1.57) * 0.68]}><cylinderGeometry args={[0.035, 0.035, 2.1, 8]} /><M c={C.gold} /></mesh>)}
      <mesh position={[0, 0.35 - 0.3 * k, 0]}><coneGeometry args={[0.5 * (1 - k * 0.6), 0.6 * (1 - k * 0.6), 24]} /><M c={C.gold2} e={C.gold} ei={0.3} /></mesh>
      <mesh position={[0, -0.95 + 0.25 * k, 0]}><coneGeometry args={[0.2 + 0.35 * k, 0.1 + 0.5 * k, 24]} /><M c={C.gold2} e={C.gold} ei={0.3} /></mesh>
      <mesh position={[0, -0.45, 0]}><cylinderGeometry args={[0.015, 0.015, 0.95, 6]} /><M c={C.gold2} e={C.gold2} ei={0.6} /></mesh>
    </group>
  );
};
export const Phone: React.FC<{ tex: THREE.Texture | null; glow?: number }> = ({ tex, glow = 1 }) => (
  <group>
    <mesh><boxGeometry args={[1.0, 2.05, 0.09]} /><meshStandardMaterial color="#1B1F1E" roughness={0.35} metalness={0.4} /></mesh>
    <mesh position={[0, 0, 0.0451]}><planeGeometry args={[0.92, 1.97]} />{tex ? <meshBasicMaterial key="tex" map={tex} toneMapped={false} color={new THREE.Color(glow, glow, glow)} /> : <meshBasicMaterial key="none" color="#0F3328" />}</mesh>
    <mesh position={[0, 0.9, 0.047]}><boxGeometry args={[0.28, 0.07, 0.005]} /><meshBasicMaterial color="#000" /></mesh>
  </group>
);
export const Rug: React.FC = () => (
  <group>
    <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[1.2, 2.1]} /><M c="#7A2E2E" /></mesh>
    <mesh position={[0, 0.012, 0]} rotation={[-Math.PI / 2, 0, 0]}><ringGeometry args={[0.38, 0.44, 4, 1, Math.PI / 4]} /><M c={C.gold} /></mesh>
    <mesh position={[0, 0.013, -0.7]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.3, 20, 0, Math.PI]} /><M c={C.gold} /></mesh>
  </group>
);
export const Lantern: React.FC<{ position: [number, number, number]; t: number; ph?: number }> = ({ position, t, ph = 0 }) => {
  const body = useMemo(() => new THREE.LatheGeometry([[0, 0.35], [0.12, 0.3], [0.2, 0.1], [0.22, -0.1], [0.15, -0.3], [0.04, -0.4], [0, -0.42]].map(([x, y]) => new THREE.Vector2(x, y)), 16), []);
  return (
    <group position={position} rotation={[0, 0, Math.sin(t * 1.3 + ph) * 0.06]}>
      <mesh position={[0, 1.2, 0]}><cylinderGeometry args={[0.008, 0.008, 1.7, 4]} /><M c={C.gold} /></mesh>
      <mesh geometry={body}><M c={C.gold} e="#FFD98A" ei={0.9 + Math.sin(t * 2 + ph) * 0.15} rough={0.4} /></mesh>
      <pointLight color="#FFD98A" intensity={2.5} distance={4} />
    </group>
  );
};
export const Orb: React.FC<{ position: [number, number, number]; on: number }> = ({ position, on }) => (
  <group position={position} scale={0.6 + on * 0.4}>
    <mesh><sphereGeometry args={[0.18, 20, 14]} /><meshStandardMaterial color={on > 0.5 ? C.gold2 : '#3A4A44'} emissive={C.gold} emissiveIntensity={on * 1.6} roughness={0.3} /></mesh>
    {on > 0 && <mesh><sphereGeometry args={[0.34, 20, 14]} /><meshBasicMaterial color={C.gold2} transparent opacity={on * 0.18} /></mesh>}
  </group>
);
export const Particles: React.FC<{ t: number; n?: number; spread?: number; color?: string; o?: number }> = ({ t, n = 80, spread = 8, color = C.gold2, o = 0.8 }) => {
  const pts = useMemo(() => { let s = 11; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647); return Array.from({ length: n }, () => [(r() - .5) * spread, r() * spread * 0.8 - 1, (r() - .5) * spread - 2, r() * 6.28, 0.2 + r() * 0.5]); }, [n, spread]);
  return <group>{pts.map(([x, y, z, ph, sp], i) => <mesh key={i} position={[x + Math.sin(t * sp + ph) * 0.2, y + ((t * sp * 0.3) % 2), z]}><sphereGeometry args={[0.025, 6, 4]} /><meshBasicMaterial color={color} transparent opacity={o * (0.4 + 0.6 * Math.abs(Math.sin(t * sp * 2 + ph)))} /></mesh>)}</group>;
};
