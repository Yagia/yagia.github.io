// Flat illustrated interiors for the promo videos (1080x1920 world units). Brand: emerald + gold accents.
import React from 'react';

export const lerpC = (a: string, b: string, k: number) => {
  const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16);
  const c = [16, 8, 0].map((sh) => Math.round(((pa >> sh) & 255) + ((((pb >> sh) & 255) - ((pa >> sh) & 255)) * Math.max(0, Math.min(1, k)))));
  return '#' + c.map((v) => v.toString(16).padStart(2, '0')).join('');
};

// office: wall, wainscot, window with sky (dusk k 0..1), wall clock, plant, shelf; desk drawn separately (in front of people)
export const Office: React.FC<{ t: number; dusk?: number; clock?: string }> = ({ t, dusk = 0, clock }) => {
  const sky1 = lerpC('#BFE3E8', '#F2A65A', dusk), sky2 = lerpC('#E8F4F0', '#F7D28A', dusk);
  return (
    <g>
      <rect x={0} y={0} width={1080} height={1920} fill="#E3EBE3" />
      <rect x={0} y={1060} width={1080} height={300} fill="#2F5D50" />
      <rect x={0} y={1052} width={1080} height={14} fill="#D8B064" opacity={0.85} />
      <rect x={0} y={1360} width={1080} height={560} fill="#C9A77E" />
      {Array.from({ length: 9 }, (_, i) => <rect key={i} x={0} y={1360 + i * 64} width={1080} height={3} fill="#B08E66" opacity={0.6} />)}
      {/* window */}
      <g transform="translate(600 330)">
        <rect x={-14} y={-14} width={408} height={548} rx={16} fill="#F7F7F2" />
        <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={sky1} /><stop offset="1" stopColor={sky2} /></linearGradient></defs>
        <rect x={0} y={0} width={380} height={520} rx={8} fill="url(#sky)" />
        <circle cx={300 - dusk * 120} cy={120 + dusk * 300} r={42} fill={lerpC('#FFF6D8', '#FF8A4A', dusk)} opacity={0.95} />
        {/* skyline */}
        <path d="M0 520 L0 380 L50 380 L50 330 L110 330 L110 400 L150 400 L150 300 L215 300 L215 360 L260 360 L260 320 L300 320 L300 400 L380 400 L380 520Z" fill={lerpC('#7FA79A', '#6A5048', dusk)} />
        <g transform="translate(250 330)"><rect x={-22} y={-10} width={44} height={60} fill={lerpC('#9CB8AC', '#7A5A4E', dusk)} /><path d="M-30 -10 Q0 -58 30 -10Z" fill={lerpC('#9CB8AC', '#7A5A4E', dusk)} /><rect x={36} y={-70} width={8} height={120} fill={lerpC('#9CB8AC', '#7A5A4E', dusk)} /></g>
        <rect x={186} y={0} width={8} height={520} fill="#F7F7F2" /><rect x={0} y={250} width={380} height={8} fill="#F7F7F2" />
      </g>
      {/* wall clock */}
      <g transform="translate(250 470)">
        <circle r={86} fill="#F7F7F2" stroke="#2F5D50" strokeWidth={10} />
        {Array.from({ length: 12 }, (_, i) => <rect key={i} x={-3} y={-74} width={6} height={i % 3 ? 10 : 18} fill="#2F5D50" transform={`rotate(${i * 30})`} />)}
        {(() => { const [h, m] = (clock ?? '16:40').split(':').map(Number); return <>
          <rect x={-5} y={-48} width={10} height={52} rx={5} fill="#22302B" transform={`rotate(${(h % 12) * 30 + m * 0.5})`} />
          <rect x={-3.5} y={-66} width={7} height={70} rx={3.5} fill="#22302B" transform={`rotate(${m * 6})`} /></>; })()}
        <circle r={7} fill="#D8B064" />
      </g>
      {/* plant + shelf */}
      <g transform="translate(110 1060)">
        <path d="M-40 0 L-30 -90 L30 -90 L40 0Z" fill="#B97A4E" />
        {[-50, -20, 10, 40].map((a, i) => <ellipse key={i} cx={a * 0.6} cy={-150 - (i % 2) * 40} rx={26} ry={70} fill={i % 2 ? '#4E8A5E' : '#3E7A50'} transform={`rotate(${a} ${a * 0.6} -110)`} />)}
      </g>
      <rect x={60} y={720} width={260} height={18} rx={6} fill="#B08E66" />
      {[0, 1, 2, 3].map((i) => <rect key={i} x={80 + i * 46} y={652 + (i % 2) * 10} width={36} height={68 - (i % 2) * 10} rx={4} fill={['#2F5D50', '#D8B064', '#9FB7C9', '#C9605A'][i]} />)}
    </g>
  );
};
export const Desk: React.FC<{ t: number; screenGlow?: number; phone?: boolean }> = ({ t, screenGlow = 1, phone }) => (
  <g>
    <rect x={120} y={1300} width={840} height={40} rx={10} fill="#8A6648" />
    <rect x={150} y={1340} width={780} height={440} fill="#7A5A3E" />
    <rect x={170} y={1360} width={340} height={180} rx={8} fill="#8A6648" opacity={0.6} />
    {/* monitor (back facing camera) */}
    <rect x={430} y={1070} width={300} height={200} rx={14} fill="#2A2F33" />
    <rect x={560} y={1270} width={40} height={34} fill="#3A3F44" /><rect x={510} y={1296} width={140} height={10} rx={5} fill="#3A3F44" />
    <rect x={250} y={1276} width={90} height={26} rx={8} fill="#F2F2EE" />
    <path d="M820 1302 L812 1240 L868 1240 L860 1302Z" fill="#F2F2EE" /><path d="M868 1255 Q892 1260 870 1286" stroke="#F2F2EE" strokeWidth={8} fill="none" />
    {phone && <g transform="translate(330 1296) rotate(-8)"><rect x={-40} y={-10} width={80} height={14} rx={6} fill="#1B1F1E" /><rect x={-34} y={-12} width={68} height={4} rx={2} fill="#9FE3C8" opacity={0.9 * (0.6 + 0.4 * Math.sin(t * 8))} /></g>}
  </g>
);
export const Door: React.FC<{ x: number; open?: number }> = ({ x, open = 1 }) => (
  <g transform={`translate(${x} 1360)`}>
    <rect x={-150} y={-760} width={300} height={760} fill="#F7F7F2" />
    <rect x={-130} y={-740} width={260} height={740} fill="#3E4A44" />
    <rect x={-130} y={-740} width={260 * (1 - open * 0.85)} height={740} fill="#C9A77E" />
  </g>
);
