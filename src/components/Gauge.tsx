import { useEffect, useState } from 'react'
import type { Readiness } from '../lib/readiness'

const TONE: Record<Readiness['tone'], string> = {
  low: 'var(--ink-faint)',
  mid: 'var(--accent)',
  high: 'var(--accent)',
  ready: 'var(--success)',
}

/** Circular "readiness" gauge with an animated arc and count-up percentage. */
export function Gauge({ readiness, size = 132 }: { readiness: Readiness; size?: number }) {
  const { pct, label, tone } = readiness
  const r = 54
  const c = 2 * Math.PI * r
  const [shown, setShown] = useState(0)

  useEffect(() => {
    const start = performance.now()
    const dur = 900
    let raf = 0
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur)
      const eased = 1 - Math.pow(1 - p, 3)
      setShown(Math.round(pct * eased))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [pct])

  return (
    <div className="gauge" style={{ width: size }}>
      <svg viewBox="0 0 128 128" width={size} height={size}>
        <circle cx="64" cy="64" r={r} fill="none" stroke="var(--line)" strokeWidth="11" />
        <circle
          cx="64"
          cy="64"
          r={r}
          fill="none"
          stroke={TONE[tone]}
          strokeWidth="11"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c - (c * shown) / 100}
          transform="rotate(-90 64 64)"
          style={{ transition: 'stroke 0.4s ease' }}
        />
        <text
          x="64"
          y="60"
          textAnchor="middle"
          fontSize="30"
          fontWeight="700"
          fontFamily="var(--font-display)"
          fill="var(--ink)"
        >
          {shown}
          <tspan fontSize="15" dy="-2">
            %
          </tspan>
        </text>
        <text x="64" y="82" textAnchor="middle" fontSize="9.5" fill="var(--ink-faint)">
          gatishmëri
        </text>
      </svg>
      <span className={'gauge-label tone-' + tone}>{label}</span>
    </div>
  )
}
