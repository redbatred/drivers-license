import { Check, X, Bookmark } from 'lucide-react'
import { motion } from 'framer-motion'
import type { Question } from '../lib/questions'
import { FigureImage } from './FigureImage'
import { TOPIC_BY_ID } from '../data/topics'
import { useExplanations } from '../lib/useExplanations'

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
        {onToggleBookmark && (
          <button
            type="button"
            className={'bookmark' + (bookmarked ? ' on' : '')}
            onClick={onToggleBookmark}
            aria-label={bookmarked ? 'Hiq nga të ruajturat' : 'Ruaje pyetjen'}
          >
            <Bookmark size={15} strokeWidth={1.9} fill={bookmarked ? 'currentColor' : 'none'} />
          </button>
        )}
      </div>

      {q.figure != null && (
        <div className="qfig">
          <FigureImage figure={q.figure} />
        </div>
      )}

      <p className="statement">{q.text}</p>

      <div className="answers">
        <button type="button" className={cls(true)} onClick={() => onChoose(true)} disabled={reveal}>
          <Check size={19} strokeWidth={2} />
          Saktë
        </button>
        <button type="button" className={cls(false)} onClick={() => onChoose(false)} disabled={reveal}>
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
