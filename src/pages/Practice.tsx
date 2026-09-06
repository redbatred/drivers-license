import { useMemo, useState, useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, RotateCcw, CheckCircle2 } from 'lucide-react'
import { QuestionView } from '../components/QuestionView'
import { TOPICS, TOPIC_BY_ID } from '../data/topics'
import { QUESTIONS, byTopic, type Question } from '../lib/questions'
import { useProgress } from '../lib/store'

export function Practice() {
  const { topic } = useParams()
  const scope = topic && TOPIC_BY_ID[topic] ? `topic:${topic}` : 'all'
  return <PracticeRunner key={scope} scope={scope} topic={topic} />
}

function PracticeRunner({ scope, topic }: { scope: string; topic?: string }) {
  const setPracticePos = useProgress((s) => s.setPracticePos)
  const recordAnswer = useProgress((s) => s.recordAnswer)
  const bookmarks = useProgress((s) => s.bookmarks)
  const toggleBookmark = useProgress((s) => s.toggleBookmark)

  const questions = useMemo<Question[]>(() => {
    const base = topic && TOPIC_BY_ID[topic] ? byTopic(topic) : QUESTIONS
    return [...base].sort((a, b) => a.nr - b.nr)
  }, [topic])
  const total = questions.length

  const [i, setI] = useState(() => {
    const saved = useProgress.getState().practicePos[scope] ?? 0
    return Math.min(Math.max(0, saved), Math.max(0, total - 1))
  })
  const [answers, setAnswers] = useState<Record<number, boolean>>({})

  useEffect(() => {
    setPracticePos(scope, i)
  }, [i, scope, setPracticePos])

  const q = questions[i]
  const chosen = answers[q.nr] ?? null
  const answeredHere = chosen !== null
  const answeredTotal = Object.keys(answers).length

  const choose = (v: boolean) => {
    if (answeredHere) return
    setAnswers((a) => ({ ...a, [q.nr]: v }))
    recordAnswer(q.nr, v === q.answer, q.topic)
  }
  const go = (delta: number) => setI((x) => Math.max(0, Math.min(total - 1, x + delta)))
  const atEnd = i >= total - 1
  const title = topic && TOPIC_BY_ID[topic] ? TOPIC_BY_ID[topic].title : 'Të gjitha pyetjet'

  return (
    <div className="wrap">
      <div className="quiz-head">
        <Link to="/teste" className="back-link">
          <ArrowLeft size={16} /> Teste
        </Link>
        <h1>Praktiko: {title}</h1>
      </div>

      <details className="practice-topic-picker">
      <summary>Zgjidh temën <span>{topic && TOPIC_BY_ID[topic] ? TOPIC_BY_ID[topic].short : 'Të gjitha'}</span></summary>
      <div className="practice-scopes chips">
        <Link to="/teste/praktiko" className={'chip' + (scope === 'all' ? ' on' : '')}>
          Të gjitha
        </Link>
        {TOPICS.map((t) => (
          <Link
            key={t.id}
            to={`/teste/praktiko/${t.id}`}
            className={'chip' + (scope === `topic:${t.id}` ? ' on' : '')}
          >
            {t.short}
          </Link>
        ))}
      </div>
      </details>

      <div className="quiz-progress">
        <span className="qp-count nums">
          {i + 1} / {total}
        </span>
        <div className="qp-bar">
          <span style={{ width: `${((i + 1) / total) * 100}%` }} />
        </div>
        <button className="practice-restart" onClick={() => { setI(0); setAnswers({}) }}>
          <RotateCcw size={13} /> Nga fillimi
        </button>
      </div>

      <motion.div
        key={q.nr}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.26 }}
      >
        <QuestionView
          q={q}
          chosen={chosen}
          reveal={answeredHere}
          onChoose={choose}
          bookmarked={bookmarks.includes(q.nr)}
          onToggleBookmark={() => toggleBookmark(q.nr)}
        />
      </motion.div>

      <div className="practice-nav">
        <button className="btn btn-ghost" disabled={i === 0} onClick={() => go(-1)}>
          <ArrowLeft size={16} /> Mbrapa
        </button>
        <span className="practice-count nums">{answeredTotal} të përgjigjura</span>
        <button className="btn btn-primary" disabled={atEnd} onClick={() => go(1)}>
          Tjetra <ArrowRight size={16} />
        </button>
      </div>

      {atEnd && answeredHere && (
        <div className="practice-end">
          <CheckCircle2 size={18} /> Arrite në fund të {topic ? 'kësaj teme' : 'bankës'}. Mund ta
          nisësh nga fillimi ose të kalosh te një temë tjetër.
        </div>
      )}
    </div>
  )
}
