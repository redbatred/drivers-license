import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, RotateCcw } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Question } from '../lib/questions'
import { useProgress } from '../lib/store'
import { QuestionView } from './QuestionView'

interface Props {
  questions: Question[]
  results: boolean[]
  onRetry: (questions: Question[]) => void
  onRestart: () => void
}

export function RoundSummary({ questions, results, onRetry, onRestart }: Props) {
  const motionOn = useProgress(s => s.motionOn)
  const reduced = useReducedMotion() || !motionOn
  const score = results.filter(Boolean).length
  const mistakes = questions.filter((_, i) => !results[i])

  return <>
    <section className="round-finish" aria-labelledby="round-finish-title">
      <svg className="round-finish-mark" viewBox="0 0 100 64" fill="none" aria-hidden="true">
        <path d="M4 52H30Q44 52 44 38V26Q44 12 58 12H94" stroke="var(--line)" strokeWidth="3" />
        <motion.path d="M4 52H30Q44 52 44 38V26Q44 12 58 12H94" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" initial={{ pathLength: reduced ? 1 : 0 }} animate={{ pathLength: 1 }} transition={{ duration: reduced ? 0 : .8, ease: 'easeInOut' }} />
        <motion.path d="m80 11 5 5 10-10" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" initial={{ opacity: reduced ? 1 : 0 }} animate={{ opacity: 1 }} transition={{ delay: reduced ? 0 : .7 }} />
      </svg>
      <h2 id="round-finish-title">Një hap tjetër përpara.</h2>
      <p>Raundi përfundoi. Tani ktheji përgjigjet në rregulla që i kupton.</p>
      <div className="round-score"><strong>{score}<small> / {questions.length}</small></strong><span>përgjigje të sakta në këtë raund</span></div>
      <p className="round-takeaway">{mistakes.length ? `${mistakes.length} pyetje kërkojnë edhe pak vëmendje. Lexo arsyen dhe provoji përsëri pa e parë përgjigjen.` : 'I zgjidhe të gjitha saktë. Përsëriti edhe një ditë tjetër për të provuar çfarë të ka mbetur në kujtesë.'}</p>
      <div className="round-actions">
        {mistakes.length > 0 && <button className="btn btn-primary" onClick={() => onRetry(mistakes)}><RotateCcw size={17} /> Riprovo {mistakes.length} gabimet</button>}
        <button className={'btn ' + (mistakes.length ? 'btn-ghost' : 'btn-primary')} onClick={onRestart}>Raund i ri <ArrowRight size={17} /></button>
        <Link to="/teste" className="text-link">Mjafton për tani</Link>
      </div>
      <p className="round-footnote">Ky është ushtrim mësimor, jo rezultat provimi.</p>
    </section>
    <section className="round-review" aria-labelledby="round-review-title">
      <h2 id="round-review-title">Rregullat pas përgjigjeve</h2>
      <p>Hap një pyetje. A mund ta shpjegosh pse është e saktë ose e gabuar?</p>
      {questions.map((q, i) => <details key={q.nr}>
        <summary><span className="round-review-number">{i + 1}</span><span>{q.text}<small>{results[i] ? 'E saktë' : 'Për ta përforcuar'}</small></span></summary>
        <QuestionView q={q} chosen={results[i] ? q.answer : !q.answer} reveal onChoose={() => {}} />
      </details>)}
    </section>
  </>
}
