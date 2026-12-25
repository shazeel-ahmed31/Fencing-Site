import { useState } from 'react'
import { ArrowLeftRight } from 'lucide-react'

export default function Comparison() {
  const [position, setPosition] = useState(50)
  return <div className="comparison">
    <div className="compare-stage" style={{ '--split': `${position}%` } as React.CSSProperties}>
      <div className="compare-layer"><img src="/images/florida-before.jpg" alt="Same Florida property before fence installation, with a low concrete boundary wall" loading="lazy" /></div>
      <div className="compare-layer compare-finished" style={{ clipPath: `inset(0 0 0 ${position}%)` }}>
        <img src="/images/florida-after.jpg" alt="The same property after installation of a wood fence along the boundary wall" loading="lazy" />
      </div>
      <span className="compare-label before">Before installation</span><span className="compare-label after">After installation</span>
      <div className="compare-divider"><span><ArrowLeftRight size={22} /></span></div>
      <input className="compare-input" type="range" min="0" max="100" value={position} onChange={e => setPosition(Number(e.target.value))} aria-label="Compare the same Florida property before and after fence installation" />
    </div>
    <div className="compare-foot"><span>Drag or use arrow keys to compare</span><span>{position}% before</span></div>
    <p className="caption-note">AI-generated same-property visualization, supplied for design concept purposes. It is not a completed customer project.</p>
  </div>
}