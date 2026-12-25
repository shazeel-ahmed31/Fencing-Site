import { useState } from 'react'
import { ArrowLeftRight } from 'lucide-react'
import { imageUrl, images } from './site'

export default function Comparison() {
  const [position, setPosition] = useState(50)
  return <div className="comparison">
    <div className="compare-stage" style={{ '--split': `${position}%` } as React.CSSProperties}>
      <div className="compare-layer"><img src={imageUrl(images.chain, 640)} alt="Existing chain link fence before a style update" loading="lazy" /></div>
      <div className="compare-layer compare-finished" style={{ clipPath: `inset(0 0 0 ${position}%)` }}>
        <img src={imageUrl(images.backyard, 1200)} alt="Finished cedar privacy fence reference" loading="lazy" />
      </div>
      <span className="compare-label before">Before · Existing fence</span><span className="compare-label after">After · New fence</span>
      <div className="compare-divider"><span><ArrowLeftRight size={22} /></span></div>
      <input className="compare-input" type="range" min="0" max="100" value={position} onChange={e => setPosition(Number(e.target.value))} aria-label="Compare existing fence with a finished fence reference" />
    </div>
    <div className="compare-foot"><span>Drag or use arrow keys to compare reference photos</span><span>{position}% before</span></div>
  </div>
}