import { useState } from 'react'
import type { Sign, SignCat } from '../data/signs'
import { useSignImages } from '../lib/useSignImages'

const RED = '#cf3a2c'
const BLUE = '#1f6ab0'

/** A drawn placeholder that echoes the sign's real shape and colour, shown
 *  until the licensed artwork is available (or if a sign has no image). */
function ShapeFallback({ cat, nr }: { cat: SignCat; nr: number }) {
  const label = (
    <text
      x="50"
      y="86"
      textAnchor="middle"
      fontSize="11"
      fill="currentColor"
      opacity="0.55"
      fontFamily="var(--font-body)"
    >
      #{nr}
    </text>
  )
  return (
    <svg viewBox="0 0 100 100" width="100%" height="100%" role="img" aria-hidden>
      {cat === 'rrezik' && (
        <polygon points="50,14 88,74 12,74" fill="#fff" stroke={RED} strokeWidth="7" strokeLinejoin="round" />
      )}
      {cat === 'perparesi' && (
        <polygon points="50,74 12,16 88,16" fill="#fff" stroke={RED} strokeWidth="7" strokeLinejoin="round" />
      )}
      {cat === 'ndalim' && <circle cx="50" cy="44" r="32" fill="#fff" stroke={RED} strokeWidth="7" />}
      {cat === 'detyrim' && <circle cx="50" cy="44" r="32" fill={BLUE} />}
      {cat === 'treguese' && <rect x="18" y="16" width="64" height="56" rx="5" fill={BLUE} />}
      {label}
    </svg>
  )
}

export function SignImage({ sign, className }: { sign: Sign; className?: string }) {
  const map = useSignImages()
  const [failed, setFailed] = useState(false)
  const entry = map[String(sign.nr)]
  const showImg = entry?.file && !failed

  return (
    <div
      className={className}
      style={{
        aspectRatio: '1 / 1',
        display: 'grid',
        placeItems: 'center',
        padding: '12%',
      }}
    >
      {showImg ? (
        <img
          src={`/${entry!.file}`}
          alt={sign.name}
          onError={() => setFailed(true)}
          style={{ width: '100%', height: '100%', objectFit: 'contain' }}
          loading="lazy"
        />
      ) : (
        <ShapeFallback cat={sign.cat} nr={sign.nr} />
      )}
    </div>
  )
}
