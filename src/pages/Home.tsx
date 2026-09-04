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
import { TRUKET } from '../data/truket'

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
      : { to: '/provim', label: s.examHistory.length ? 'Bëj një provim' : 'Bëj provimin e parë' }

  return (
    <div className="wrap">
      <Reveal>
        <p className="eyebrow">Autoshkolla · Kategoria B · Shqip</p>
        <h1 className="dash-title">Mëso teorinë dhe kalo provimin.</h1>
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
            <div className="dash-daily">
              <div className="dash-daily-top">
                <span>Objektivi i sotëm</span>
                <span className="nums">
                  {todayDone}/{s.dailyGoal}
                  {todayDone >= s.dailyGoal ? ' ✓' : ''}
                </span>
              </div>
              <div className="daily-bar">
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

      {/* Truket teaser */}
      <section className="home-truket">
        <div className="section-head">
          <h2>Truk i shpejtë</h2>
          <Link to="/truket" className="link-underline see-all">
            Shihi të gjitha
          </Link>
        </div>
        <div className="truk-teaser-grid">
          {TRUKET.slice(0, 3).map((t) => (
            <div key={t.id} className="truk-teaser">
              <span className="eyebrow">{t.tag}</span>
              <h4>{t.title}</h4>
              <p>{t.tip}</p>
            </div>
          ))}
        </div>
        <p className="disclaimer">
          Informacioni bazohet në Kodin Rrugor dhe materialet e DPSHTRR. Për vendime zyrtare,
          verifiko gjithmonë te burimi zyrtar.
        </p>
      </section>
    </div>
  )
}
