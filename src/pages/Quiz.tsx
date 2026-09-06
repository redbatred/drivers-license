import { useEffect, useMemo, useState } from 'react'
import { Link, useParams, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, RotateCcw } from 'lucide-react'
import { QuestionView } from '../components/QuestionView'
import { TOPIC_BY_ID } from '../data/topics'
import { byTopic, sampleDiverse, buildStratified, buildFromNrs, type Question } from '../lib/questions'
import { useProgress, dueForReview } from '../lib/store'

const QUIZ_SIZE = 20

export function Quiz() {
  const { topic } = useParams()
  const { pathname } = useLocation()
  const isMistakes = pathname.endsWith('/gabimet')
  const isReview = pathname.endsWith('/rishikim')
  const isSaved = pathname.endsWith('/ruajtura')

  const recordAnswer = useProgress((s) => s.recordAnswer)
  const bookmarks = useProgress((s) => s.bookmarks)
  const toggleBookmark = useProgress((s) => s.toggleBookmark)
  const wrongQuestions = useProgress((s) => s.wrongQuestions)
  const srs = useProgress((s) => s.srs)

  const title = isReview
    ? 'Rishikim i zgjuar'
    : isSaved
      ? 'Të ruajtura'
      : isMistakes
        ? 'Përsërit gabimet'
        : topic && TOPIC_BY_ID[topic]
          ? TOPIC_BY_ID[topic].title
          : 'Pyetje të rastit'

  const emptyMsg = isReview
    ? 'Nuk ke pyetje për të rishikuar tani. Rikthehu më vonë ose bëj një kuiz.'
    : isSaved
      ? 'Nuk ke ruajtur asnjë pyetje ende. Trokit ikonën e faqerojtësit te një pyetje për ta ruajtur.'
      : 'Nuk ka pyetje për të shfaqur këtu ende.'

  // Build a fresh set once per mount / per "new set" bump.
  const [seed, setSeed] = useState(() => Math.floor(Math.random() * 1e9))
  const questions = useMemo<Question[]>(() => {
    if (isReview) return buildFromNrs(dueForReview(srs, wrongQuestions)).slice(0, 30)
    if (isSaved) return buildFromNrs(bookmarks)
    if (isMistakes) return buildFromNrs(wrongQuestions).slice(0, 30)
    if (topic && TOPIC_BY_ID[topic]) return sampleDiverse(byTopic(topic), QUIZ_SIZE, seed)
    return buildStratified(QUIZ_SIZE, seed)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [topic, isMistakes, isReview, isSaved, seed])

  const [i, setI] = useState(0)
  const [chosen, setChosen] = useState<boolean | null>(null)
  const [results, setResults] = useState<boolean[]>([])
  const [finished, setFinished] = useState(false)

  const q = questions[i]

  const restart = () => {
    setSeed(Math.floor(Math.random() * 1e9))
    setI(0)
    setChosen(null)
    setResults([])
    setFinished(false)
  }

  const choose = (v: boolean) => {
    if (chosen !== null || !q) return
    const correct = v === q.answer
    setChosen(v)
    setResults((r) => [...r, correct])
    recordAnswer(q.nr, correct, q.topic)
  }

  const next = () => {
    if (i < questions.length - 1) {
      setI(i + 1)
      setChosen(null)
    } else {
      setFinished(true)
    }
  }

  // Keyboard shortcuts (desktop): S/1 = Saktë, G/2 = Gabim, Enter/→ = vazhdo.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (finished || !q || document.querySelector('[role="dialog"]') || (e.target instanceof HTMLElement && e.target.closest('input, textarea, select, button, a, [contenteditable="true"]')) || e.ctrlKey || e.metaKey || e.altKey) return
      const k = e.key.toLowerCase()
      if (chosen === null) {
        if (k === 's' || k === '1') {
          e.preventDefault()
          choose(true)
        } else if (k === 'g' || k === '2') {
          e.preventDefault()
          choose(false)
        }
      } else if (k === 'enter' || k === ' ' || k === 'arrowright') {
        e.preventDefault()
        next()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chosen, i, finished, questions])

  if (questions.length === 0) {
    return (
      <div className="wrap">
        <QuizHeader title={title} />
        <div className="empty-state card">
          <p>{emptyMsg}</p>
          <Link to="/teste" className="btn btn-primary">
            Kthehu te testet
          </Link>
        </div>
      </div>
    )
  }

  if (finished) {
    const score = results.filter(Boolean).length
    const pct = Math.round((score / questions.length) * 100)
    return (
      <div className="wrap">
        <QuizHeader title={title} />
        <motion.div
          className="result-card card"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <p className="eyebrow">Rezultati</p>
          <div className={'result-score nums ' + (pct >= 90 ? 'good' : pct >= 70 ? 'mid' : 'bad')}>
            {score}
            <span>/ {questions.length}</span>
          </div>
          <p className="result-line">{pct}% saktë</p>
          <div className="result-actions">
            <button className="btn btn-primary" onClick={restart}>
              <RotateCcw size={17} /> Përsërit
            </button>
            <Link to="/teste" className="btn btn-ghost">
              Testet e tjera
            </Link>
          </div>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="wrap">
      <QuizHeader title={title} />

      <div className="quiz-progress">
        <span className="qp-count nums">
          {i + 1} / {questions.length}
        </span>
        <div className="qp-bar">
          <span style={{ width: `${(i / questions.length) * 100}%` }} />
        </div>
        <span className="qp-score nums">{results.filter(Boolean).length} saktë</span>
      </div>

      <motion.div
        key={q.nr}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28 }}
      >
        <QuestionView
          q={q}
          chosen={chosen}
          reveal={chosen !== null}
          onChoose={choose}
          bookmarked={bookmarks.includes(q.nr)}
          onToggleBookmark={() => toggleBookmark(q.nr)}
        />
      </motion.div>

      {chosen !== null && (
        <div className="quiz-next">
          <button className="btn btn-primary" onClick={next}>
            {i < questions.length - 1 ? 'Vazhdo' : 'Përfundo'} <ArrowRight size={17} />
          </button>
        </div>
      )}
    </div>
  )
}

function QuizHeader({ title }: { title: string }) {
  return (
    <div className="quiz-head">
      <Link to="/teste" className="back-link">
        <ArrowLeft size={16} /> Teste
      </Link>
      <h1>{title}</h1>
    </div>
  )
}
