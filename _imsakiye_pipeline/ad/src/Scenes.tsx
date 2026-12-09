// The seven 3D scenes of the ad. Each gets local time t (s) and global time g (s).
import React from 'react';
import * as THREE from 'three';
import { C, Cam, City, Desk, Hourglass, Lantern, Mosque, Particles, Person, Phone, Room, Rug, Sun, WallClock, clamp, lerp, mixColor, prog, useTex } from './three-kit';
import { WINDOWS, wt } from './script';

const Bg: React.FC<{ c: THREE.Color | string }> = ({ c }) => <color attach="background" args={[typeof c === 'string' ? c : c.getStyle()]} />;
const len = (i: number) => WINDOWS[i].b - WINDOWS[i].a;

export const Office: React.FC<{ t: number }> = ({ t }) => {
  const k = prog(t, 0, len(0) + 0.3);
  return (<>
    <Bg c={C.bg0} />
    <Cam pos={[lerp(2.1, 1.5, k), lerp(2.2, 2.0, k), lerp(3.9, 3.0, k)]} look={[0.1, 0.75, 0.2]} fov={42} />
    <hemisphereLight args={['#B8C8BE', '#1A1008', 1.1]} />
    <directionalLight position={[2, 3, 2]} color="#9FC8C0" intensity={1.2} />
    <pointLight position={[0, 1.3, 0.75]} color="#BFE6FF" intensity={7} distance={4} />
    <pointLight position={[1.6, 2.2, -1.8]} color="#6FA8B0" intensity={2} distance={5} />
    <Room wall="#123A2F" win="#0E2A36" winEmissive={0.5} />
    <WallClock t={t} speed={2 + t * 4} position={[-1.2, 2.55, -2.47]} />
    <Person pose="type" t={t} sit position={[0, 0, 0.15]} robe="#3F6E5C" />
    <mesh position={[0, 0.25, -0.1]}><boxGeometry args={[0.6, 0.5, 0.6]} /><meshStandardMaterial color="#3A2A1A" flatShading /></mesh>
    <Desk t={t} />
  </>);
};

export const CityScene: React.FC<{ t: number; g: number }> = ({ t, g }) => {
  const tOut = wt(1, 'çıkmış') - WINDOWS[1].a;
  const k = clamp(t / (tOut + 0.6));
  const sky = k < 0.45 ? mixColor('#9FD0C0', '#E8C27A', k / 0.45) : k < 0.8 ? mixColor('#E8C27A', '#C9653A', (k - 0.45) / 0.35) : mixColor('#C9653A', '#0E2A30', (k - 0.8) / 0.2);
  const sunA = Math.PI * (0.15 + 0.85 * k);
  const lit = prog(t, tOut - 0.2, tOut + 0.8);
  return (<>
    <Bg c={sky} />
    <fog attach="fog" args={[sky.getStyle(), 14, 40]} />
    <Cam pos={[lerp(-0.8, 0.8, t / len(1)), 3.0, 10.5]} look={[0, 1.0, -4]} fov={45} />
    <hemisphereLight args={[sky.getStyle(), '#2A1C10', 1.4]} />
    <directionalLight position={[Math.cos(sunA) * -10, 6, 4]} color={mixColor('#FFF1D0', '#FF9A5A', k).getStyle()} intensity={1.6 * (1 - lit * 0.7)} />
    <Sun position={[-Math.cos(sunA) * 12, -1 + Math.sin(sunA) * 10, -18]} color={mixColor('#FFF2C8', '#FF8A4A', k).getStyle()} />
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -5]}><planeGeometry args={[60, 40]} /><meshStandardMaterial color="#5A6E52" flatShading /></mesh>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 2.6]}><planeGeometry args={[60, 1.6]} /><meshStandardMaterial color="#3A3A36" flatShading /></mesh>
    <City lit={0.2 + lit} />
    <Mosque position={[0, 0, -6.5]} scale={1.1} lit={lit} />
    <Person pose="walk" t={g} position={[lerp(-3.2, 3.2, t / len(1)), 0, 4.2]} rotY={Math.PI / 2} scale={1.15} robe="#3F6E5C" />
  </>);
};

export const WindowScene: React.FC<{ t: number }> = ({ t }) => (<>
  <Bg c="#08201A" />
  <Cam pos={[lerp(-1.4, -1.0, t / len(2)), 1.5, lerp(3.4, 2.8, t / len(2))]} look={[1.2, 1.05, -2.0]} fov={44} />
  <hemisphereLight args={['#8FA8B8', '#100804', 0.9]} />
  <pointLight position={[-0.5, 2.2, 1.2]} color="#8FB8C8" intensity={5} distance={6} />
  <pointLight position={[1.6, 2.2, -2]} color="#E08A5A" intensity={5} distance={6} />
  <Room wall="#173A34" floor="#22180E" win="#C9653A" winEmissive={0.9} />
  <Person pose="slump" t={t} position={[1.3, 0, -1.25]} rotY={Math.PI} robe="#3F6E5C" />
</>);

export const HourglassScene: React.FC<{ t: number }> = ({ t }) => {
  const tR = wt(3, 'vakti') - WINDOWS[3].a;
  const ring = prog(t, tR, tR + 1.4);
  return (<>
    <Bg c={C.bg0} />
    <Cam pos={[0, 0.3, lerp(6.4, 5.4, t / len(3))]} look={[0, -0.7, 0]} fov={40} />
    <ambientLight intensity={0.35} />
    <pointLight position={[2, 3, 4]} color="#FFE6AE" intensity={30} distance={20} />
    <pointLight position={[-3, -1, 2]} color="#4FA88A" intensity={12} distance={14} />
    <Hourglass t={t} k={clamp(t / len(3))} />
    <Particles t={t} n={90} spread={9} />
    {ring > 0 && <mesh rotation={[Math.PI / 2, 0, 0]} scale={0.5 + ring * 2.6}><torusGeometry args={[1, 0.02, 8, 64]} /><meshBasicMaterial color={C.gold2} transparent opacity={(1 - ring) * 0.9} /></mesh>}
  </>);
};

export const PhoneScene: React.FC<{ t: number }> = ({ t }) => {
  const tex = useTex('home.jpg');
  const L = len(4), cut = L * 0.38;
  if (t < cut) {
    const k = t / cut;
    return (<>
      <Bg c="#0C2620" />
      <Cam pos={[lerp(2.5, 2.0, k), 2.3, lerp(3.9, 3.2, k)]} look={[0, 0.7, 0.1]} fov={40} />
      <hemisphereLight args={['#B8C8BE', '#120A04', 1.0]} />
      <pointLight position={[0.2, 1.5, 0.7]} color="#9FE3C8" intensity={3} distance={3} />
      <pointLight position={[-2, 2.6, 1]} color="#FFD98A" intensity={4} distance={6} />
      <Room wall="#173A30" win="#0E2A36" winEmissive={0.4} />
      <mesh position={[0, 0.25, -0.1]}><boxGeometry args={[0.7, 0.5, 0.6]} /><meshStandardMaterial color="#4A3020" flatShading /></mesh>
      <Person pose="phone" t={t} sit position={[0, 0, 0.1]} phoneIn={1} />
    </>);
  }
  const k = clamp((t - cut) / (L - cut));
  return (<>
    <Bg c={C.bg0} />
    <Cam pos={[Math.sin(0.25 - k * 0.5) * 6.8, -0.4, Math.cos(0.25 - k * 0.5) * 6.8]} look={[0, -0.42, 0]} fov={42} />
    <ambientLight intensity={0.6} />
    <pointLight position={[2, 2, 3]} color="#FFE6AE" intensity={18} distance={12} />
    <group rotation={[0.05, Math.sin(t * 0.8) * 0.12, 0]} scale={1.05}><Phone tex={tex} /></group>
    <Particles t={t} n={50} spread={7} o={0.5} />
  </>);
};

export const PrayerScene: React.FC<{ t: number }> = ({ t }) => {
  return (<>
    <Bg c="#16382E" />
    <Cam pos={[lerp(2.9, 2.4, t / len(5)), 1.9, lerp(3.4, 2.9, t / len(5))]} look={[0.2, 0.85, -1.0]} fov={44} />
    <hemisphereLight args={['#BFE3D0', '#2A1C10', 1.4]} />
    <directionalLight position={[2, 4, -4]} color="#FFE6AE" intensity={2.2} />
    <pointLight position={[1.6, 2.2, -2.2]} color="#FFE6AE" intensity={8} distance={7} />
    <Room wall="#1F4A3C" floor="#3A2818" win="#FFE6AE" winEmissive={1.2} />
    <group position={[0.4, 0, -1.0]} rotation={[0, Math.PI, 0]}><Rug /></group>
    <Person pose="dua" t={t} kneel position={[0.4, 0, -0.75]} rotY={Math.PI} robe="#3F6E5C" />
  </>);
};

export const CtaScene: React.FC<{ t: number }> = ({ t }) => {
  const tex = useTex('home.jpg');
  return (<>
    <Bg c={C.bg0} />
    <fog attach="fog" args={[C.bg0, 8, 22]} />
    <Cam pos={[0, -0.3, 7.0]} look={[0, -0.32, 0]} fov={40} />
    <ambientLight intensity={0.5} />
    <pointLight position={[2, 2, 4]} color="#FFE6AE" intensity={20} distance={14} />
    <group position={[0, 0.1, 0]} rotation={[0.04, -0.35 + Math.sin(t * 0.7) * 0.18, 0]}><Phone tex={tex} /></group>
    <Lantern position={[-1.25, 1.25, -1.6]} t={t} />
    <Lantern position={[1.3, 1.45, -1.9]} t={t} ph={1.4} />
    <Mosque position={[0, -3.2, -9]} scale={0.9} lit={1} />
    <Particles t={t} n={70} spread={9} o={0.6} />
  </>);
};
