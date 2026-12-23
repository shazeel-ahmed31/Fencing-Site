import { useState } from 'react'
import { ArrowLeftRight } from 'lucide-react'

// A same-scene architectural illustration. It is intentionally labeled as a concept.
function FenceDrawing({ finished }: { finished: boolean }) {
  const boards = Array.from({ length: 47 }, (_, i) => {
    const x = i * 27 - 30
    const top = 185 - x * 0.047 + (finished ? 0 : Math.sin(i * 2.3) * 10)
    const bottom = 385 - x * 0.036
    const tilt = finished ? 0 : Math.sin(i * 1.7) * 5
    const colors = finished ? ['#a8784c', '#b58758', '#bc8e60', '#a97648'] : ['#777769', '#858374', '#929080', '#79796a']
    return <g key={i}>
      <path d={`M${x + tilt} ${top} L${x + 24 + tilt} ${top - 1} L${x + 24} ${bottom} L${x} ${bottom + 1} Z`} fill={colors[i % 4]} stroke={finished ? '#765337' : '#56584d'} strokeWidth="1.5" />
      <path d={`M${x + 7 + tilt} ${top + 10} Q${x + 12} ${(top + bottom) / 2} ${x + 7} ${bottom - 8} M${x + 17} ${top + 26} l-2 48`} fill="none" stroke={finished ? '#805936' : '#5c5d51'} strokeOpacity=".48" strokeWidth="1.3" />
    </g>
  })
  return <svg viewBox="0 0 1200 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <rect width="1200" height="500" fill="#d9ded2" />
    <path d="M0 136 Q120 78 250 135 T510 112 T790 123 T1200 86 V240 H0Z" fill="#aab7a0" />
    <g fill="#71836c">
      {[30, 108, 250, 383, 540, 697, 823, 988, 1110, 1190].map((x, i) =>
        <g key={x}><rect x={x - 4} y={95 + (i % 3) * 12} width="8" height="115" fill="#656e59" /><ellipse cx={x} cy={93 + (i % 3) * 12} rx={39 + (i % 3) * 8} ry={43} /><ellipse cx={x - 23} cy={108 + (i % 3) * 12} rx="25" ry="30" /></g>)}
    </g>
    <path d="M0 357 L1200 324 V500 H0Z" fill="#899775" />
    <path d="M0 425 Q340 368 710 411 T1200 389 V500 H0Z" fill="#778a67" />
    <g>{boards}</g>
    {finished && <path d="M0 181 L1200 125 L1200 132 L0 188Z" fill="#d0a272" stroke="#79573b" strokeWidth="2" />}
    <path d="M0 385 L1200 342" stroke="#4e543e" strokeWidth="6" opacity=".25" />
    <g stroke="#566949" strokeWidth="2" opacity=".6" fill="none">
      {Array.from({ length: 55 }, (_, i) => { const x = (i * 73) % 1200; const y = 405 + (i * 37) % 90; return <path key={i} d={`M${x} ${y} l-4 -7 m4 7 l5 -9`} /> })}
    </g>
  </svg>
}

export default function Comparison() {
  const [position, setPosition] = useState(50)
  return <div className="comparison">
    <div className="compare-stage" style={{ '--split': `${position}%` } as React.CSSProperties}>
      <div className="compare-layer"><FenceDrawing finished={false} /></div>
      <div className="compare-layer compare-finished" style={{ clipPath: `inset(0 0 0 ${position}%)` }}><FenceDrawing finished /></div>
      <span className="compare-label before">Existing concept</span><span className="compare-label after">New concept</span>
      <div className="compare-divider"><span><ArrowLeftRight size={22} /></span></div>
      <input className="compare-input" type="range" min="0" max="100" value={position} onChange={e => setPosition(Number(e.target.value))} aria-label="Compare existing and new fence concepts" />
    </div>
    <div className="compare-foot"><span>Drag or use arrow keys to compare</span><span>{position}% existing</span></div>
  </div>
}
