import { Check, X, Bookmark, Volume2 } from 'lucide-react'
import { motion } from 'framer-motion'
import type { Question } from '../lib/questions'
import { FigureImage } from './FigureImage'
import { TOPIC_BY_ID } from '../data/topics'
import { useExplanations } from '../lib/useExplanations'
import { useProgress } from '../lib/store'

interface Props {
  q: Question
  chosen: boolean | null
  reveal: boolean
  onChoose: (v: boolean) => void
  bookmarked?: boolean
  onToggleBookmark?: () => void
}

export function QuestionView({
  q,
  chosen,
  reveal,
  onChoose,
  bookmarked,
  onToggleBookmark,
}: Props) {
  const correct = q.answer
  const explanations = useExplanations()
  const explanation = explanations[String(q.nr)]
  const topic = TOPIC_BY_ID[q.topic]
  const ttsOn = useProgress((s) => s.ttsOn)

  const speak = () => {
    if (!('speechSynthesis' in window)) return
    const synth = window.speechSynthesis
    if (synth.speaking) {
      synth.cancel()
      return
    }
    const parts = [q.text]
    if (reveal && explanation) parts.push(explanation)
    const u = new SpeechSynthesisUtterance(parts.join('. '))
    u.lang = 'sq-AL'
    u.rate = 0.98
    synth.speak(u)
  }

  const choose = (v: boolean) => {
    if (!reveal && typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      try {
        navigator.vibrate(15)
      } catch {
        /* ignore */
      }
    }
    onChoose(v)
  }

  const cls = (value: boolean) => {
    let c = 'ans'
    if (reveal) {
      if (value === correct) c += ' correct'
      else if (value === chosen) c += ' wrong'
    } else if (value === chosen) {
      c += ' chosen'
    }
    return c
  }

  return (
    <div className="qview">
      <div className="qview-top">
        {topic && <span className="qview-topic">{topic.short}</span>}
        <div className="qview-actions">
          {ttsOn && (
            <button type="button" className="q-icon-btn" onClick={speak} aria-label="Dëgjo pyetjen">
              <Volume2 size={16} strokeWidth={1.9} />
            </button>
          )}
          {onToggleBookmark && (
            <button
              type="button"
              className={'q-icon-btn bookmark' + (bookmarked ? ' on' : '')}
              onClick={onToggleBookmark}
              aria-label={bookmarked ? 'Hiq nga të ruajturat' : 'Ruaje pyetjen'}
            >
              <Bookmark size={15} strokeWidth={1.9} fill={bookmarked ? 'currentColor' : 'none'} />
            </button>
          )}
        </div>
      </div>

      {q.figure != null && (
        <div className="qfig">
          <FigureImage figure={q.figure} />
        </div>
      )}

      <p className="statement">{q.text}</p>

      <div className="answers">
        <button type="button" className={cls(true)} onClick={() => choose(true)} disabled={reveal}>
          <Check size={19} strokeWidth={2} />
          Saktë
        </button>
        <button type="button" className={cls(false)} onClick={() => choose(false)} disabled={reveal}>
          <X size={19} strokeWidth={2} />
          Gabim
        </button>
      </div>

      {reveal && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="reveal-block"
        >
          <div className={'feedback ' + (chosen === correct ? 'ok' : 'no')}>
            {chosen === null
              ? `Përgjigja e saktë: ${correct ? 'Saktë' : 'Gabim'}.`
              : chosen === correct
                ? 'Përgjigje e saktë.'
                : `Gabim. Përgjigja e saktë është "${correct ? 'Saktë' : 'Gabim'}".`}
          </div>
          {explanation && (
            <div className="explain">
              <span className="explain-label">Pse</span>
              <p>{explanation}</p>
            </div>
          )}
        </motion.div>
      )}
    </div>
  )
}
