import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Timer, Check, X, RotateCcw, Home } from 'lucide-react'
import { QuestionView } from '../components/QuestionView'
import { CountUp } from '../components/CountUp'
import { buildExam, type Question } from '../lib/questions'
import { useProgress, type ExamResult } from '../lib/store'
import { TOPICS, TOPIC_BY_ID } from '../data/topics'
import * as Dialog from '@radix-ui/react-dialog'
import './LearningRound.css'

const DURATION = 40 * 60 // seconds
const MAX_WRONG = 4

const fmt = (s: number) => {
  const m = Math.floor(Math.max(0, s) / 60)
  const sec = Math.max(0, s) % 60
  return `${m}:${String(sec).padStart(2, '0')}`
}

function computeBreakdown(questions: Question[], answers: Record<number, boolean>) {
  const bd: Record<string, { correct: number; total: number }> = {}
  for (const q of questions) {
    const b = bd[q.topic] ?? { correct: 0, total: 0 }
    b.total++
    if (answers[q.nr] === q.answer) b.correct++
    bd[q.topic] = b
  }
  return bd
}

export function Exam() {
  const addExam = useProgress((s) => s.addExam)
  const recordAnswer = useProgress((s) => s.recordAnswer)

  const [seed, setSeed] = useState(() => Math.floor(Math.random() * 1e9))
  const questions = useMemo<Question[]>(() => buildExam(seed), [seed])

  const [answers, setAnswers] = useState<Record<number, boolean>>({})
  const [i, setI] = useState(0)
  const [endTime, setEndTime] = useState(() => Date.now() + DURATION * 1000)
  const [remaining, setRemaining] = useState(DURATION)
  const [submitted, setSubmitted] = useState(false)
  const [confirmSubmit, setConfirmSubmit] = useState(false)
  const [showAll, setShowAll] = useState(false)
  const [themeFilter, setThemeFilter] = useState<string>('all')
  const recorded = useRef(false)
  const submitInvoker = useRef<HTMLButtonElement | null>(null)

  const requestSubmission = (button: HTMLButtonElement) => {
    submitInvoker.current = button
    setConfirmSubmit(true)
  }

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [i, submitted, seed])

  // Countdown
  useEffect(() => {
    if (submitted) return
    const id = setInterval(() => {
      const left = Math.round((endTime - Date.now()) / 1000)
      setRemaining(left)
      if (left <= 0) setSubmitted(true)
    }, 500)
    return () => clearInterval(id)
  }, [endTime, submitted])

  const correctCount = questions.filter((q) => answers[q.nr] === q.answer).length

  // Persist once on submit
  useEffect(() => {
    if (!submitted || recorded.current) return
    recorded.current = true
    const result: ExamResult = {
      id: String(seed),
      date: Date.now(),
      correct: correctCount,
      wrong: questions.length - correctCount,
      total: questions.length,
      passed: questions.length - correctCount <= MAX_WRONG,
      durationSec: Math.min(DURATION, Math.max(0, DURATION - remaining)),
      themeBreakdown: computeBreakdown(questions, answers),
    }
    addExam(result)
    questions.forEach((q) => {
      if (answers[q.nr] !== undefined) recordAnswer(q.nr, answers[q.nr] === q.answer, q.topic)
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [submitted])

  const retake = () => {
    recorded.current = false
    setSeed(Math.floor(Math.random() * 1e9))
    setAnswers({})
    setI(0)
    setEndTime(Date.now() + DURATION * 1000)
    setRemaining(DURATION)
    setShowAll(false)
    setSubmitted(false)
    setConfirmSubmit(false)
    setThemeFilter('all')
  }

  const q = questions[i]
  const answeredCount = Object.keys(answers).length

  // Keyboard shortcuts (desktop): S/1 = Saktë, G/2 = Gabim, ←/→ lëviz.
  useEffect(() => {
    if (submitted || !q) return
    const onKey = (e: KeyboardEvent) => {
      if (document.querySelector('[role="dialog"]') || (e.target instanceof HTMLElement && e.target.closest('input, textarea, select, button, a, [contenteditable="true"]')) || e.ctrlKey || e.metaKey || e.altKey) return
      const k = e.key.toLowerCase()
      if (k === 's' || k === '1') {
        e.preventDefault()
        setAnswers((a) => ({ ...a, [q.nr]: true }))
      } else if (k === 'g' || k === '2') {
        e.preventDefault()
        setAnswers((a) => ({ ...a, [q.nr]: false }))
      } else if (k === 'arrowright') {
        e.preventDefault()
        setI((x) => Math.min(questions.length - 1, x + 1))
      } else if (k === 'arrowleft') {
        e.preventDefault()
        setI((x) => Math.max(0, x - 1))
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [q, submitted, questions.length])

  // ---------------------------------------------------------------- results
  if (submitted) {
    const finalWrong = questions.length - correctCount
    const finalPass = finalWrong <= MAX_WRONG
    const review = questions.filter(
      (x) =>
        (showAll || answers[x.nr] !== x.answer) &&
        (themeFilter === 'all' || x.topic === themeFilter),
    )
    const bd = computeBreakdown(questions, answers)
    const examThemes = Array.from(new Set(questions.map((x) => x.topic)))
    return (
      <div className="wrap">
        <motion.div
          className={'exam-result ' + (finalPass ? 'pass' : 'fail')}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <motion.span
            className="er-badge"
            initial={{ scale: 0, rotate: -20 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 15, delay: 0.15 }}
          >
            {finalPass ? <Check size={26} strokeWidth={2.5} /> : <X size={26} strokeWidth={2.5} />}
          </motion.span>
          <h1>{finalPass ? 'Kaluar' : 'Nuk kaluar'}</h1>
          <p className="er-sub">
            {finalPass
              ? 'Të lumtë. Ke qenë brenda kufirit prej 4 gabimesh.'
              : 'Mos u shqetëso, përsërite. Kalon me deri në 4 gabime.'}
          </p>
          <div className="er-stats">
            <div>
              <b className="nums good">
                <CountUp value={correctCount} />
              </b>
              <span>saktë</span>
            </div>
            <div>
              <b className="nums bad">
                <CountUp value={finalWrong} />
              </b>
              <span>gabim</span>
            </div>
            <div>
              <b className="nums">{fmt(DURATION - remaining)}</b>
              <span>kohë</span>
            </div>
          </div>
          <div className="er-actions">
            <button className="btn btn-primary" onClick={retake}>
              <RotateCcw size={17} /> Provo përsëri
            </button>
            <Link to="/progresi" className="btn btn-ghost">
              Shiko progresin
            </Link>
          </div>
        </motion.div>

        <section className="er-breakdown">
          <h2>Ku i humbe pikët</h2>
          <div className="topic-bars">
            {TOPICS.filter((t) => bd[t.id]).map((t) => {
              const b = bd[t.id]
              const pct = Math.round((b.correct / b.total) * 100)
              return (
                <div key={t.id} className="tbar">
                  <div className="tbar-top">
                    <span>{t.title}</span>
                    <span className="nums">
                      {b.correct}/{b.total}
                    </span>
                  </div>
                  <div className="tbar-track">
                    <span
                      className={pct >= 80 ? 'hi' : pct >= 50 ? 'mid' : 'lo'}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        <div className="review-head">
          <h2>Shqyrto përgjigjet</h2>
          <button className="chip" onClick={() => setShowAll((v) => !v)}>
            {showAll ? 'Vetëm gabimet' : 'Të gjitha'}
          </button>
        </div>
        <div className="chips review-filters">
          <button
            className={'chip' + (themeFilter === 'all' ? ' on' : '')}
            onClick={() => setThemeFilter('all')}
          >
            Të gjitha temat
          </button>
          {examThemes.map((tid) => (
            <button
              key={tid}
              className={'chip' + (themeFilter === tid ? ' on' : '')}
              onClick={() => setThemeFilter(tid)}
            >
              {TOPIC_BY_ID[tid]?.short ?? tid}
            </button>
          ))}
        </div>
        {review.length === 0 ? (
          <p className="empty">{finalWrong === 0 ? 'Nuk ke asnjë gabim. Shkëlqyeshëm.' : 'Nuk ka pyetje që përputhen me këtë filtër.'}</p>
        ) : (
          <div className="review-list">
            {review.map((rq) => (
              <div key={rq.nr} className="review-item card">
                <QuestionView q={rq} chosen={answers[rq.nr] ?? null} reveal onChoose={() => {}} />
              </div>
            ))}
          </div>
        )}
      </div>
    )
  }

  // ---------------------------------------------------------------- running
  const low = remaining <= 60
  return (
    <div className="wrap">
      <div className="exam-bar">
        <Link to="/teste" className="back-link">
          <ArrowLeft size={16} /> Dil
        </Link>
        <div className={'exam-timer nums' + (low ? ' low' : '')}>
          <Timer size={17} strokeWidth={1.9} /> {fmt(remaining)}
        </div>
        <span className="exam-answered nums">
          {answeredCount}/{questions.length}
        </span>
      </div>

      <div className="qp-bar exam-topbar-bar">
        <span style={{ width: `${(answeredCount / questions.length) * 100}%` }} />
      </div>

      <motion.div
        key={q.nr}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.24 }}
      >
        <QuestionView
          q={q}
          chosen={answers[q.nr] ?? null}
          reveal={false}
          onChoose={(v) => setAnswers((a) => ({ ...a, [q.nr]: v }))}
        />
      </motion.div>

      <div className="exam-controls">
        <button className="btn btn-ghost" disabled={i === 0} onClick={() => setI(i - 1)}>
          <ArrowLeft size={16} /> Mbrapa
        </button>
        {i < questions.length - 1 ? (
          <button className="btn btn-primary" onClick={() => setI(i + 1)}>
            Tjetra <ArrowRight size={16} />
          </button>
        ) : (
          <button className="btn btn-primary" onClick={(e) => requestSubmission(e.currentTarget)}>
            Dorëzo provimin
          </button>
        )}
      </div>

      <div className="qnav">
        {questions.map((qq, idx) => (
          <button
            key={qq.nr}
            className={
              'qnav-dot' +
              (idx === i ? ' current' : '') +
              (answers[qq.nr] !== undefined ? ' done' : '')
            }
            onClick={() => setI(idx)}
            aria-label={`Pyetja ${idx + 1}`}
          >
            {idx + 1}
          </button>
        ))}
      </div>

      <div className="exam-submit-row">
        <button className="btn btn-primary" onClick={(e) => requestSubmission(e.currentTarget)}>
          Dorëzo provimin ({answeredCount}/{questions.length})
        </button>
        <Link to="/" className="exam-quit">
          <Home size={15} /> Kryefaqja
        </Link>
      </div>
      <p className="exam-fidelity">Simulim mësimor me 40 pyetje. Banka dhe përzgjedhja këtu nuk mbulojnë ende plotësisht simulatorin zyrtar. <a href="https://lejedrejtimi.dpshtrr.al/test-category/2" target="_blank" rel="noreferrer">Ushtrohu edhe te DPSHTRR</a>.</p>
      <Dialog.Root open={confirmSubmit} onOpenChange={setConfirmSubmit}>
        <Dialog.Portal>
          <Dialog.Overlay className="figure-overlay" />
          <Dialog.Content className="figure-dialog" onCloseAutoFocus={(e) => {
            e.preventDefault()
            if (submitInvoker.current?.isConnected) submitInvoker.current.focus()
          }}>
            <Dialog.Title>Ta dorëzosh provimin?</Dialog.Title>
            <Dialog.Description>{answeredCount === questions.length ? 'I ke plotësuar të gjitha pyetjet. Pas dorëzimit do të shohësh rezultatin dhe shpjegimet.' : `Ke ${questions.length - answeredCount} pyetje pa përgjigje. Në këtë simulim ato llogariten si gabime. Mund të kthehesh për t’i plotësuar.`}</Dialog.Description>
            <div className="exam-confirm-actions">
              <Dialog.Close asChild><button className="btn btn-ghost">Kthehu te pyetjet</button></Dialog.Close>
              <button className="btn btn-primary" onClick={() => { setConfirmSubmit(false); setSubmitted(true) }}>Po, dorëzoje</button>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  )
}
