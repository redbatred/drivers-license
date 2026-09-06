import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  Flame,
  GraduationCap,
  Signpost,
  Lightbulb,
  ClipboardList,
} from 'lucide-react'
import { Reveal, stagger, item } from '../components/Reveal'
import { Gauge } from '../components/Gauge'
import { useProgress } from '../lib/store'
import { computeReadiness } from '../lib/readiness'
import { dueForReview, localDay } from '../lib/store'
import { StudyRecall } from '../components/StudyRecall'
import './StudyHome.css'

const sections = [
  { to: '/meso', label: 'Mëso', icon: GraduationCap, desc: 'Teoria e ndarë në 10 tema të thjeshta.' },
  { to: '/sinjalet', label: 'Sinjalet', icon: Signpost, desc: 'Njihi të gjitha sinjalet me kuptimin e tyre.' },
  { to: '/truket', label: 'Truket', icon: Lightbulb, desc: 'Mënyrat më të mira për t’i mbajtur mend.' },
  { to: '/teste', label: 'Teste', icon: ClipboardList, desc: 'Kuize sipas temës dhe simulim provimi.' },
]

export function Home() {
  const s = useProgress()
  const readiness = computeReadiness(s.examHistory, s.topicStats, s.answeredCount)

  const seen = Object.values(s.topicStats).reduce((a, t) => a + t.seen, 0)
  const correct = Object.values(s.topicStats).reduce((a, t) => a + t.correct, 0)
  const accuracy = seen ? Math.round((correct / seen) * 100) : 0
  const passed = s.examHistory.filter((e) => e.passed).length
  const due = dueForReview(s.srs, s.wrongQuestions)
  const todayDone = s.dailyDate === localDay() ? s.dailyCount : 0
  const goalPct = Math.min(100, Math.round((todayDone / s.dailyGoal) * 100))

  const target =
    due.length > 0
      ? { to: '/teste/rishikim', label: `Rishiko ${due.length} pyetje` }
      : { to: '/teste/praktiko', label: s.answeredCount ? 'Vazhdo praktikën' : 'Fillo të praktikosh' }

  return (
    <div className="wrap study-home">
      <Reveal>
        <p className="study-kicker">Teoria, hap pas hapi</p>
        <h1 className="dash-title">Rruga drejt sigurisë në timon.</h1>
        <p className="study-lede">Një rregull i kuptuar. Një pyetje e zgjidhur. Çdo ditë më pranë provimit.</p>
      </Reveal>

      {/* Dashboard */}
      <Reveal delay={0.06}>
        <div className="dashboard card">
          <div className="dash-gauge">
            <Gauge readiness={readiness} />
          </div>
          <div className="dash-main">
            <div className="dash-streak">
              <Flame size={18} strokeWidth={1.9} className={s.streakDays > 0 ? 'lit' : ''} />
              {s.streakDays > 0 ? (
                <span>
                  <b className="nums">{s.streakDays}</b> ditë rresht
                </span>
              ) : (
                <span>Fillo serinë tënde sot</span>
              )}
            </div>
            <div className="dash-daily" aria-label="Objektivi ditor">
              <div className="dash-daily-top">
                <span>Objektivi i sotëm</span>
                <span className="nums">
                  {todayDone}/{s.dailyGoal}
                  {todayDone >= s.dailyGoal ? ' ✓' : ''}
                </span>
              </div>
              <div className="daily-bar" role="progressbar" aria-label="Progresi i sotëm" aria-valuenow={goalPct} aria-valuemin={0} aria-valuemax={100}>
                <span style={{ width: `${goalPct}%` }} />
              </div>
            </div>
            <div className="dash-actions">
              <Link to={target.to} className="btn btn-primary">
                {target.label} <ArrowRight size={17} />
              </Link>
              <Link to="/provim" className="btn btn-ghost">
                Simulim provimi
              </Link>
            </div>
            <div className="dash-stats">
              <div>
                <b className="nums">{s.answeredCount.toLocaleString('sq')}</b>
                <span>përgjigje</span>
              </div>
              <div>
                <b className="nums">{accuracy}%</b>
                <span>saktësi</span>
              </div>
              <div>
                <b className="nums">{passed}</b>
                <span>provime</span>
              </div>
              <div>
                <b className="nums">{s.learnedSigns.length}</b>
                <span>sinjale</span>
              </div>
            </div>
          </div>
        </div>
      </Reveal>

      <section className="study-path" aria-label="Plani i studimit">
        <div className="section-head"><h2>Si të mësosh më lehtë</h2><span>Një hap në çdo herë</span></div>
        <ol>
          <li><Link to="/meso"><span>1</span><div><h3>Kupto rregullin</h3><p>Zgjidh një mësim të shkurtër dhe shiko shembujt.</p><small>{s.readLessons.length} mësime të lexuara</small></div><ArrowRight size={18} /></Link></li>
          <li><Link to="/teste/praktiko"><span>2</span><div><h3>Provoje vetë</h3><p>Përgjigju dhe zbulo arsyen pas çdo përgjigjeje.</p><small>{(s.practicePos.all ?? 0) > 0 ? `Vazhdo nga pyetja ${(s.practicePos.all ?? 0) + 1}` : 'Ushtro me ritmin tënd'}</small></div><ArrowRight size={18} /></Link></li>
          <li><Link to="/teste/rishikim"><span>3</span><div><h3>Përforco kujtesën</h3><p>Rikthehu te pyetjet që kanë nevojë për vëmendje.</p><small>{due.length ? `${due.length} pyetje për rishikim` : 'Rishikimet shfaqen pasi të ushtrohesh'}</small></div><ArrowRight size={18} /></Link></li>
        </ol>
      </section>
      <StudyRecall />

      {/* Section cards */}
      <motion.div className="section-grid" variants={stagger} initial="hidden" animate="show">
        {sections.map((sec) => {
          const Icon = sec.icon
          return (
            <motion.div key={sec.to} variants={item}>
              <Link to={sec.to} className="section-card">
                <Icon size={24} strokeWidth={1.6} className="sc-icon" />
                <div className="sc-body">
                  <h3>{sec.label}</h3>
                  <p>{sec.desc}</p>
                </div>
                <ArrowRight size={18} className="sc-arrow" />
              </Link>
            </motion.div>
          )
        })}
      </motion.div>

    </div>
  )
}
