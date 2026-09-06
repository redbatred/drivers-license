import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { TRUKET } from '../data/truket'
import { useProgress } from '../lib/store'

export function StudyRecall() {
  const [index, setIndex] = useState(0)
  const [open, setOpen] = useState(false)
  const reduced = useReducedMotion()
  const motionOn = useProgress((s) => s.motionOn)
  const tip = TRUKET[index]
  const move = (delta: number) => {
    setOpen(false)
    setIndex((i) => (i + delta + TRUKET.length) % TRUKET.length)
  }
  return (
    <section className="study-recall" aria-label="Ushtrim kujtese">
      <div className="recall-intro"><span className="study-kicker">Një minutë për kujtesën</span><h2>Sa mban mend?</h2><p>Mendoje rregullin me fjalët e tua. Pastaj zbulo shpjegimin dhe krahasoje.</p><Link to="/truket">Shiko të gjitha truket <ArrowRight size={16} /></Link></div>
      <div className="recall-deck">
        <div className="recall-card">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={`${tip.id}-${open}`} initial={{ opacity: 0, rotateX: reduced || !motionOn ? 0 : -12, y: reduced || !motionOn ? 0 : 8 }} animate={{ opacity: 1, rotateX: 0, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: reduced || !motionOn ? 0 : .2 }}>
              <span className="recall-topic">{tip.tag}</span><h3>{tip.title}</h3>
              <div className="recall-copy" aria-live="polite"><p>{open ? tip.detail : 'Si do t’ia shpjegoje këtë rregull dikujt tjetër?'}</p></div>
              {open ? <Link className="link-underline" to={tip.lesson ? `/meso/${tip.lesson}` : '/truket'}>Lexo më shumë</Link> : <button className="btn btn-primary" onClick={() => setOpen(true)}>Zbulo shpjegimin <ArrowRight size={17} /></button>}
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="recall-controls"><button onClick={() => move(-1)} aria-label="Truku i mëparshëm"><ArrowLeft size={18} /></button><span>{index + 1} / {TRUKET.length}</span><button onClick={() => move(1)} aria-label="Truku tjetër"><ArrowRight size={18} /></button></div>
      </div>
    </section>
  )
}
