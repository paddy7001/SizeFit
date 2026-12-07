const LINES = {
  shoulder: [58, 86, 142, 86], chest: [66, 118, 134, 118], waist: [70, 165, 130, 165],
  hip: [64, 215, 136, 215], inseam: [100, 236, 100, 392], arm: [146, 92, 168, 214],
};
export default function BodyDiagram({ active }) {
  return (
    <svg viewBox="0 0 200 420" className="mx-auto h-auto w-full max-w-[220px]" aria-label="Body measurement diagram">
      <g fill="#f4f4f4" stroke="#000" strokeWidth="1.5" strokeLinejoin="round">
        <circle cx="100" cy="38" r="22" />
        <path d="M60 86 Q100 70 140 86 L132 215 L126 395 L104 395 L100 260 L96 395 L74 395 L68 215 Z" />
        <path d="M60 88 L30 215 L44 218 L68 110" /><path d="M140 88 L170 215 L156 218 L132 110" />
      </g>
      {Object.entries(LINES).map(([k, [x1, y1, x2, y2]]) => (
        <line key={k} x1={x1} y1={y1} x2={x2} y2={y2} strokeLinecap="round" strokeDasharray={active === k ? '0' : '3 4'}
          stroke={active === k ? '#FF4D00' : '#00000040'} strokeWidth={active === k ? 3.5 : 1.5} style={{ transition: 'all .25s' }} />
      ))}
      {active && LINES[active] && <text x={active === 'inseam' ? 108 : active === 'arm' ? 176 : 150} y={LINES[active][1] + (active === 'inseam' ? 60 : 4)} fontSize="11" fill="#FF4D00" fontWeight="600">{active}</text>}
    </svg>
  );
}
