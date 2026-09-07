import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Timer, Shuffle, RotateCcw, ArrowRight, BookOpen, Brain, Bookmark } from 'lucide-react'
import { TopicIcon } from '../components/TopicIcon'
import { Reveal, stagger, item } from '../components/Reveal'
import { TOPICS } from '../data/topics'
import { countByTopic } from '../lib/questions'
import { useProgress, dueForReview } from '../lib/store'
import './LearningRound.css'
import { ExamStructure } from '../components/ExamStructure'

export function Tests() {
  const counts = countByTopic()
  const wrongQuestions = useProgress((s) => s.wrongQuestions)
  const srs = useProgress((s) => s.srs)
  const bookmarks = useProgress((s) => s.bookmarks)
  const wrong = wrongQuestions.length
  const dueCount = dueForReview(srs, wrongQuestions).length
  const saved = bookmarks.length

  return (
    <div className="wrap">
      <Reveal>
        <header className="page-head">
          <p className="eyebrow">Teste</p>
          <h1>Provoje veten</h1>
          <p className="lede">
            Mëso me shpjegime, pastaj provo veten me kohë. Zgjidh mënyrën që të duhet sot.
          </p>
        </header>
      </Reveal>

      <section className="round-entry">
        <div><h2>10 pyetje. Një hap përpara.</h2><p>Një raund i shkurtër pa kronometër. Kupto arsyen pas çdo përgjigjeje dhe riprovo gabimet në fund.</p></div>
        <Link to="/teste/kuiz" className="btn btn-primary">Fillo raundin <ArrowRight size={17} /></Link>
      </section>

      <Reveal delay={0.05}>
        <Link to="/provim" className="exam-hero">
          <div className="exam-hero-left">
            <Timer size={26} strokeWidth={1.6} />
            <div>
              <h2>Simulim provimi</h2>
              <p>40 pyetje · 40 minuta · deri 4 gabime. Shpjegimet shfaqen në fund.</p>
            </div>
          </div>
          <span className="exam-hero-go">
            Fillo <ArrowRight size={18} />
          </span>
        </Link>
      </Reveal>
      <p className="exam-fidelity">Formati kohor dhe kufiri i gabimeve përputhen me DPSHTRR. Banka këtu ka ende mungesa krahasuar me simulatorin zyrtar; ky nuk është një kopjim 1:1. Përgatitu edhe te <a href="https://lejedrejtimi.dpshtrr.al/test-category/2" target="_blank" rel="noreferrer">testet zyrtare të DPSHTRR</a>.</p>
      <ExamStructure />

      <Reveal delay={0.08}>
        <Link
          to="/teste/rishikim"
          className={'review-hero' + (dueCount === 0 ? ' quiet' : '')}
          onClick={(e) => dueCount === 0 && e.preventDefault()}
          aria-disabled={dueCount === 0}
        >
          <Brain size={22} strokeWidth={1.7} />
          <div className="review-hero-body">
            <h3>Rishikim i zgjuar</h3>
            <p>
              {dueCount > 0
                ? `${dueCount} pyetje të gatshme për rishikim. Përsëriten derisa t’i mësosh mirë.`
                : 'Përgjigju disa pyetjeve dhe këtu do të kthehen ato që të duhen më shumë.'}
            </p>
          </div>
          {dueCount > 0 && <span className="review-badge nums">{dueCount}</span>}
        </Link>
      </Reveal>

      <div className="quick-row">
        <Link to="/teste/praktiko" className="quick-card">
          <BookOpen size={20} strokeWidth={1.7} />
          <div>
            <h3>Praktiko të gjitha</h3>
            <p>Kalo të gjitha pyetjet me radhë. Ruan vendin ku e le.</p>
          </div>
        </Link>
        <Link to="/teste/kuiz" className="quick-card">
          <Shuffle size={20} strokeWidth={1.7} />
          <div>
            <h3>Raund mësimor</h3>
            <p>10 pyetje me shpjegime dhe riprovim të gabimeve në fund.</p>
          </div>
        </Link>
        <Link
          to="/teste/gabimet"
          className={'quick-card' + (wrong === 0 ? ' disabled' : '')}
          aria-disabled={wrong === 0}
          onClick={(e) => wrong === 0 && e.preventDefault()}
        >
          <RotateCcw size={20} strokeWidth={1.7} />
          <div>
            <h3>Përsërit gabimet</h3>
            <p>
              {wrong > 0
                ? `${wrong} pyetje që i ke gabuar më parë.`
                : 'Nuk ke gabime të ruajtura ende.'}
            </p>
          </div>
        </Link>
        <Link
          to="/teste/ruajtura"
          className={'quick-card' + (saved === 0 ? ' disabled' : '')}
          aria-disabled={saved === 0}
          onClick={(e) => saved === 0 && e.preventDefault()}
        >
          <Bookmark size={20} strokeWidth={1.7} />
          <div>
            <h3>Të ruajtura</h3>
            <p>
              {saved > 0
                ? `${saved} pyetje të ruajtura për t’i rishikuar.`
                : 'Ruaj pyetje me ikonën e faqerojtësit.'}
            </p>
          </div>
        </Link>
      </div>

      <div className="section-head">
        <h2>Kuiz sipas temës</h2>
      </div>

      <motion.div className="topic-quiz-grid" variants={stagger} initial="hidden" animate="show">
        {TOPICS.map((t) => (
          <motion.div key={t.id} variants={item}>
            <Link to={`/teste/kuiz/${t.id}`} className="topic-quiz-card">
              <TopicIcon name={t.icon} size={22} strokeWidth={1.6} />
              <span className="tq-title">{t.title}</span>
              <span className="tq-count nums">{(counts[t.id] ?? 0).toLocaleString('sq')}</span>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}
