import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, BookOpen, Signpost, ClipboardList, Flame, Check } from 'lucide-react'
import { useProgress, dueForReview, localDay } from '../lib/store'
import { LESSONS } from '../data/lessons'
import { StudyRecall } from '../components/StudyRecall'
import './StudyHome.css'

const studyPaths = [
  { to: '/meso', icon: BookOpen, title: 'Kupto rregullin', description: 'Mësime të shkurtra, me shembuj.' },
  { to: '/sinjalet', icon: Signpost, title: 'Njihe sinjalin', description: 'Shiko, kupto dhe mbaje mend.' },
  { to: '/teste', icon: ClipboardList, title: 'Provoje veten', description: 'Raunde mësimore dhe simulim.' },
]

export function Home() {
  const s = useProgress()
  const reduced = useReducedMotion() || !s.motionOn
  const today = s.dailyDate === localDay() ? s.dailyCount : 0
  const progress = Math.min(1, today / s.dailyGoal)
  const due = dueForReview(s.srs, s.wrongQuestions)
  const nextLesson = LESSONS.find((lesson) => !s.readLessons.includes(lesson.id)) ?? LESSONS[0]
  const resume = (s.practicePos.all ?? 0) + 1

  return (
    <div className="wrap study-home">
      <header className="today-heading">
        <div><p className="study-kicker">Hap pas hapi, me kuptim.</p><h1>Pak praktikë, çdo ditë.</h1></div>
        <div className="today-streak"><Flame size={19} aria-hidden="true" /><span>{s.streakDays ? `${s.streakDays} ditë rresht` : 'Nise sot'}</span></div>
      </header>

      <div className="today-grid">
        <section className="today-session" aria-labelledby="today-session-title">
          <div className="today-session-top"><span>Raundi i sotëm</span><span>10 pyetje</span></div>
          <div className="today-session-body">
            <h2 id="today-session-title">Më pak hamendje.<br />Më shumë kuptim.</h2>
            <p>Provo një raund të shkurtër. Kupto arsyen pas çdo përgjigjeje dhe riprovo ato që gabove.</p>
            <Link to="/teste/kuiz" className="btn btn-primary">Fillo raundin <ArrowRight size={18} /></Link>
          </div>
          <svg className="today-route" viewBox="0 0 230 170" aria-hidden="true">
            <path d="M20 152H95Q120 152 120 127V68Q120 43 145 43H209" fill="none" stroke="var(--line)" strokeWidth="32" />
            <path d="M20 152H95Q120 152 120 127V68Q120 43 145 43H209" fill="none" stroke="var(--surface)" strokeWidth="27" />
            <path d="M20 152H95Q120 152 120 127V68Q120 43 145 43H209" fill="none" stroke="var(--line-strong)" strokeWidth="2" strokeDasharray="5 7" />
            <motion.circle cx="120" cy="98" r="9" fill="var(--accent)" initial={reduced ? false : { scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.2, stiffness: 180, damping: 18 }} />
            <circle cx="209" cy="43" r="6" fill="var(--ink)" />
          </svg>
          <Link to="/teste/praktiko" className="today-resume"><span>{resume > 1 ? `Vazhdo nga pyetja ${resume}` : 'Ose praktiko pyetjet me radhë'}</span><ArrowRight size={16} /></Link>
        </section>

        <aside className="today-rhythm" aria-label="Ecuria jote">
          <div className="today-goal-heading"><h2>Ritmi yt</h2><Link to="/progresi">Shiko ecurinë <ArrowRight size={14} /></Link></div>
          <div className="today-goal-value"><strong className="nums">{today}<small> / {s.dailyGoal}</small></strong><span>{progress === 1 ? 'Objektivi i sotëm u arrit' : 'pyetje të punuara sot'}</span>{progress === 1 && <Check size={21} aria-hidden="true" />}</div>
          <div className="today-track" role="progressbar" aria-label="Progresi i sotëm" aria-valuenow={Math.round(progress * 100)} aria-valuemin={0} aria-valuemax={100}>
            <motion.span initial={reduced ? false : { scaleX: 0 }} animate={{ scaleX: progress }} transition={{ duration: reduced ? 0 : 0.6 }} />
          </div>
          <div className="today-history"><span><strong>{s.readLessons.length}</strong> mësime të lexuara</span><span><strong>{s.answeredCount.toLocaleString('sq')}</strong> përgjigje gjithsej</span></div>
          <Link to={due.length ? '/teste/rishikim' : `/meso/${nextLesson.id}`} className="today-suggestion">
            <div><span>{due.length ? 'Për t’u rikthyer' : 'Mësimi i radhës'}</span><strong>{due.length ? `${due.length} pyetje për rishikim` : nextLesson.title}</strong></div><ArrowRight size={20} />
          </Link>
        </aside>
      </div>

      <section className="study-path" aria-label="Plani i studimit">
        <div className="section-head"><h2>Zgjidh hapin tënd</h2><span>Mëso në mënyrën tënde</span></div>
        <ol>{studyPaths.map(({ to, icon: Icon, title, description }) => <li key={to}><Link to={to}><Icon size={24} strokeWidth={1.6} aria-hidden="true" /><div><h3>{title}</h3><p>{description}</p></div><ArrowRight size={18} /></Link></li>)}</ol>
      </section>
      <StudyRecall />
      <p className="home-source-note">Mëso këtu, përgatitu edhe te <a href="https://lejedrejtimi.dpshtrr.al/test-category/2" target="_blank" rel="noreferrer">DPSHTRR</a>. Banka jonë ende nuk mbulon të gjitha pyetjet e simulatorit zyrtar.</p>
    </div>
  )
}
