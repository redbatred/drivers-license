import { useState } from 'react'
import { ImageOff, Maximize2, X } from 'lucide-react'
import * as Dialog from '@radix-ui/react-dialog'
import './StudyInteraction.css'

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
    <Dialog.Root>
    <Dialog.Trigger className="figure-preview" aria-label={`Zmadho figurën ${figure}`}>
      <img
        src={`/figures/${figure}.png`}
        alt={`Figura ${figure}`}
        onError={() => setFailed(true)}
        style={{ maxHeight: 180, maxWidth: '100%', objectFit: 'contain' }}
        loading="lazy"
      />
      <span><Maximize2 size={14} /> Zmadho figurën</span>
    </Dialog.Trigger>
    <Dialog.Portal>
      <Dialog.Overlay className="figure-overlay" />
      <Dialog.Content className="figure-dialog">
        <Dialog.Title>Figura {figure}</Dialog.Title>
        <Dialog.Description>Shiko me kujdes sinjalet, mjetet dhe drejtimet e lëvizjes.</Dialog.Description>
        <img src={`/figures/${figure}.png`} alt={`Figura ${figure}, e zmadhuar`} />
        <Dialog.Close className="figure-close" aria-label="Mbyll figurën"><X size={22} /></Dialog.Close>
      </Dialog.Content>
    </Dialog.Portal>
    </Dialog.Root>
  )
}
