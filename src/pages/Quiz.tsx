import { useEffect, useMemo, useState } from 'react'
import { Link, useParams, useLocation } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { RoundSummary } from '../components/RoundSummary'
import './LearningRound.css'
import { QuestionView } from '../components/QuestionView'
import { TOPIC_BY_ID } from '../data/topics'
import { byTopic, sampleDiverse, buildStratified, buildFromNrs, type Question } from '../lib/questions'
import { useProgress, dueForReview } from '../lib/store'

const QUIZ_SIZE = 10

export function Quiz() {
  const { pathname } = useLocation()
  return <QuizRunner key={pathname} />
}

function QuizRunner() {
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
  const motionOn = useProgress(s => s.motionOn)
  const reduced = useReducedMotion() || !motionOn

  const title = isReview
    ? 'Rishikim i zgjuar'
    : isSaved
      ? 'Të ruajtura'
      : isMistakes
        ? 'Përsërit gabimet'
        : topic && TOPIC_BY_ID[topic]
          ? TOPIC_BY_ID[topic].title
          : 'Raundi yt i të mësuarit'

  const emptyMsg = isReview
    ? 'Nuk ke pyetje për të rishikuar tani. Rikthehu më vonë ose bëj një kuiz.'
    : isSaved
      ? 'Nuk ke ruajtur asnjë pyetje ende. Trokit ikonën e faqerojtësit te një pyetje për ta ruajtur.'
      : 'Nuk ka pyetje për të shfaqur këtu ende.'

  // Build a fresh set once per mount / per "new set" bump.
  const [seed, setSeed] = useState(() => Math.floor(Math.random() * 1e9))
  const initialQuestions = useMemo<Question[]>(() => {
    if (isReview) return buildFromNrs(dueForReview(srs, wrongQuestions)).slice(0, 30)
    if (isSaved) return buildFromNrs(bookmarks)
    if (isMistakes) return buildFromNrs(wrongQuestions).slice(0, 30)
    if (topic && TOPIC_BY_ID[topic]) return sampleDiverse(byTopic(topic), QUIZ_SIZE, seed)
    return buildStratified(QUIZ_SIZE, seed)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [topic, isMistakes, isReview, isSaved, seed])

  const [retryQuestions, setRetryQuestions] = useState<Question[] | null>(null)
  const questions = retryQuestions ?? initialQuestions

  const [i, setI] = useState(0)
  const [chosen, setChosen] = useState<boolean | null>(null)
  const [results, setResults] = useState<boolean[]>([])
  const [finished, setFinished] = useState(false)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [i, finished, seed, retryQuestions])

  const q = questions[i]

  const restart = () => {
    setSeed(Math.floor(Math.random() * 1e9))
    setI(0)
    setChosen(null)
    setResults([])
    setFinished(false)
    setRetryQuestions(null)
  }

  const retry = (missed: Question[]) => {
    setRetryQuestions(missed)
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
      if (finished || !q || document.querySelector('[role="dialog"]') || (e.target instanceof HTMLElement && e.target.closest('input, textarea, select, button, a, summary, [contenteditable="true"]')) || e.ctrlKey || e.metaKey || e.altKey) return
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
    return (
      <div className="wrap learning-round">
        <QuizHeader title={title} />
        <RoundSummary questions={questions} results={results} onRetry={retry} onRestart={restart} />
      </div>
    )
  }

  return (
    <div className="wrap learning-round">
      <QuizHeader title={title} />
      <p className="round-intro">{retryQuestions ? 'Provo sërish pyetjet që gabove. Kujto rregullin, jo vetëm përgjigjen.' : 'Pa kronometër. Lexo, arsyeto, pastaj përgjigju.'}</p>

      <div className="round-progress">
        <div className="round-progress-label"><strong>Pyetja {i + 1} nga {questions.length}</strong><span>{results.length} të përfunduara</span></div>
        <div className="round-track" role="progressbar" aria-label="Progresi i raundit" aria-valuenow={results.length} aria-valuemin={0} aria-valuemax={questions.length}>
          <motion.span initial={false} animate={{ scaleX: results.length / questions.length }} transition={{ duration: reduced ? 0 : .4, ease: 'easeOut' }} />
        </div>
      </div>

      <motion.div
        key={q.nr}
        initial={{ opacity: reduced ? 1 : 0, y: reduced ? 0 : 8 }}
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
        {chosen !== null && <details className="round-reflect">
          <summary>Shpjegoje me fjalët e tua</summary>
          <p>Cili rregull e shpjegon përgjigjen? Nëse pohimi është i gabuar, çfarë duhet ndryshuar që të bëhet i saktë?</p>
          <textarea aria-label="Arsyetimi yt" placeholder="Është e saktë ose e gabuar sepse…" />
          <small>Shënim vetëm për këtë pyetje. Nuk ruhet dhe nuk vlerësohet automatikisht.</small>
        </details>}
      </motion.div>

      {chosen !== null && (
        <div className="round-next">
          <p>Para se të vazhdosh, lexo arsyen pas përgjigjes.</p>
          <button className="btn btn-primary" onClick={next}>
            {i < questions.length - 1 ? 'Vazhdo' : 'Shiko përmbledhjen'} <ArrowRight size={17} />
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
