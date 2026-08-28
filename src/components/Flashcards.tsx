import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { RotateCcw, Check, X, Repeat } from 'lucide-react'
import type { Sign } from '../data/signs'
import { SIGN_CATEGORIES } from '../data/signs'
import { SignImage } from './SignImage'
import { useProgress } from '../lib/store'
import { shuffle } from '../lib/questions'

const catLabel = (id: string) => SIGN_CATEGORIES.find((c) => c.id === id)?.label ?? ''

export function Flashcards({ signs, onExit }: { signs: Sign[]; onExit: () => void }) {
  const deck = useMemo(() => shuffle(signs), [signs])
  const [i, setI] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const [known, setKnown] = useState(0)
  const toggleSign = useProgress((s) => s.toggleSign)
  const learned = useProgress((s) => s.learnedSigns)

  const done = i >= deck.length
  const card = deck[i]

  const advance = (gotIt: boolean) => {
    if (gotIt && card && !learned.includes(card.id)) toggleSign(card.id)
    if (gotIt) setKnown((k) => k + 1)
    setFlipped(false)
    setI((n) => n + 1)
  }

  if (done) {
    return (
      <div className="fc-done card">
        <h2>Mbaruat</h2>
        <p className="nums">
          {known} nga {deck.length} i dinit.
        </p>
        <div className="fc-done-actions">
          <button
            className="btn btn-primary"
            onClick={() => {
              setI(0)
              setKnown(0)
              setFlipped(false)
            }}
          >
            <Repeat size={17} /> Përsërit
          </button>
          <button className="btn btn-ghost" onClick={onExit}>
            Mbyll
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="fc">
      <div className="fc-top">
        <button className="fc-exit" onClick={onExit}>
          <X size={18} /> Mbyll
        </button>
        <span className="fc-count nums">
          {i + 1} / {deck.length}
        </span>
      </div>

      <div className="fc-progress">
        <span style={{ width: `${(i / deck.length) * 100}%` }} />
      </div>

      <div className="fc-stage">
        <AnimatePresence mode="wait">
          <motion.button
            key={card.id}
            type="button"
            className="fc-card"
            onClick={() => setFlipped((f) => !f)}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              className="fc-inner"
              animate={{ rotateY: flipped ? 180 : 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="fc-face fc-front">
                <SignImage sign={card} className="fc-sign" />
                <span className="fc-hint">
                  <RotateCcw size={14} /> Trokit për përgjigjen
                </span>
              </div>
              <div className="fc-face fc-back">
                <span className="eyebrow">{catLabel(card.cat)}</span>
                <h3>{card.name}</h3>
                <p>{card.meaning}</p>
              </div>
            </motion.div>
          </motion.button>
        </AnimatePresence>
      </div>

      <div className="fc-controls">
        <button className="btn btn-ghost fc-no" onClick={() => advance(false)}>
          <X size={18} /> Përsërit
        </button>
        <button className="btn btn-primary fc-yes" onClick={() => advance(true)}>
          <Check size={18} /> E dija
        </button>
      </div>
    </div>
  )
}
