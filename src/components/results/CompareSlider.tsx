import { useId, useState, type CSSProperties } from 'react'
import { Picture } from '../shared/Picture'
import type { ImageId } from '../../data/images'

interface Props {
  before: ImageId
  after: ImageId
  /** Accessible name, e.g. "Skin rejuvenation concept". */
  label: string
}

/**
 * Before/after comparison. A native range input sits over the picture, so dragging, touch, arrow keys,
 * Home and End all work without custom pointer code. The AFTER picture is revealed from the right.
 */
export function CompareSlider({ before, after, label }: Props) {
  const [pos, setPos] = useState(50)
  const id = useId()
  const style = { '--pos': `${pos}%` } as CSSProperties
  return (
    <div className="cmp" style={style}>
      <Picture id={before} sizes="(min-width: 960px) 30vw, (min-width: 640px) 45vw, 92vw" style={{ position: 'absolute', inset: 0, height: '100%' }} />
      <div className="cmp-after" aria-hidden="true">
        <Picture id={after} sizes="(min-width: 960px) 30vw, (min-width: 640px) 45vw, 92vw" style={{ position: 'absolute', inset: 0, height: '100%' }} />
      </div>
      <span className="cmp-pill cmp-pill--b" aria-hidden="true">Before</span>
      <span className="cmp-pill cmp-pill--a" aria-hidden="true">After</span>
      <span className="cmp-bar" aria-hidden="true"><span className="cmp-knob">
        <svg viewBox="0 0 24 24" width="16" height="16" focusable="false"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </span></span>
      <label className="sr-only" htmlFor={id}>{`${label}: drag to compare before and after`}</label>
      <input id={id} className="cmp-range" type="range" min={0} max={100} step={1} value={pos} onChange={(e) => setPos(Number(e.target.value))} aria-valuetext={`${pos}% after`} />
    </div>
  )
}
