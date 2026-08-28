import { useState } from 'react'
import { ImageOff } from 'lucide-react'

/** Shows the official exam figure if we managed to extract it, otherwise a
 *  quiet placeholder that still names the figure number. */
export function FigureImage({ figure }: { figure: number }) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div
        className="card"
        style={{
          display: 'grid',
          placeItems: 'center',
          gap: '0.4rem',
          padding: '1.25rem',
          color: 'var(--ink-faint)',
          background: 'var(--surface-2)',
        }}
      >
        <ImageOff size={22} strokeWidth={1.5} />
        <span style={{ fontSize: '0.8rem' }}>Figura {figure}</span>
      </div>
    )
  }

  return (
    <div
      style={{
        background: '#fff',
        borderRadius: 'var(--radius)',
        border: '1px solid var(--line)',
        padding: '1rem',
        display: 'grid',
        placeItems: 'center',
      }}
    >
      <img
        src={`/figures/${figure}.png`}
        alt={`Figura ${figure}`}
        onError={() => setFailed(true)}
        style={{ maxHeight: 180, maxWidth: '100%', objectFit: 'contain' }}
        loading="lazy"
      />
    </div>
  )
}
