import { Check, X, Bookmark } from 'lucide-react'
import { motion } from 'framer-motion'
import type { Question } from '../lib/questions'
import { FigureImage } from './FigureImage'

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
          className={'feedback ' + (chosen === correct ? 'ok' : 'no')}
        >
          {chosen === correct
            ? 'Përgjigje e saktë.'
            : `Gabim. Përgjigja e saktë është "${correct ? 'Saktë' : 'Gabim'}".`}
        </motion.div>
      )}

      {onToggleBookmark && (
        <button
          type="button"
          className={'bookmark' + (bookmarked ? ' on' : '')}
          onClick={onToggleBookmark}
        >
          <Bookmark size={15} strokeWidth={1.9} fill={bookmarked ? 'currentColor' : 'none'} />
          {bookmarked ? 'E ruajtur' : 'Ruaje'}
        </button>
      )}
    </div>
  )
}
