import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  GraduationCap,
  Signpost,
  Lightbulb,
  ClipboardList,
  Timer,
} from 'lucide-react'
import { Reveal, stagger, item } from '../components/Reveal'
import { useProgress } from '../lib/store'
import { TOTAL_QUESTIONS } from '../lib/questions'
import { LESSONS } from '../data/lessons'
import { SIGNS } from '../data/signs'
import { TRUKET } from '../data/truket'

const sections = [
  { to: '/meso', label: 'Mëso', icon: GraduationCap, desc: 'Teoria e ndarë në 10 tema të thjeshta.' },
  { to: '/sinjalet', label: 'Sinjalet', icon: Signpost, desc: 'Njihi të gjitha sinjalet me kuptimin e tyre.' },
  { to: '/truket', label: 'Truket', icon: Lightbulb, desc: 'Mënyrat më të mira për t’i mbajtur mend.' },
  { to: '/teste', label: 'Teste', icon: ClipboardList, desc: 'Kuize sipas temës dhe simulim provimi.' },
]

export function Home() {
  const exams = useProgress((s) => s.examHistory)
  const learned = useProgress((s) => s.learnedSigns.length)
  const read = useProgress((s) => s.readLessons.length)
  const last = exams[0]

  const lessonPct = Math.round((read / LESSONS.length) * 100)
  const signPct = Math.round((learned / SIGNS.length) * 100)

  return (
    <div className="wrap">
      {/* Hero */}
      <section className="hero">
        <Reveal className="hero-copy">
          <p className="eyebrow">Autoshkolla · Kategoria B · Shqip</p>
          <h1>
            Mëso teorinë dhe <span className="accent-word">kalo provimin</span> me qetësi.
          </h1>
          <p className="lede">
            Gjithçka që të duhet për provimin teorik në Shqipëri, në një vend: sinjalet,
            rregullat, truket për t’i mbajtur mend dhe testet me pyetjet zyrtare.
          </p>
          <div className="hero-cta">
            <Link to="/provim" className="btn btn-primary">
              Bëj një provim <ArrowRight size={18} />
            </Link>
            <Link to="/meso" className="btn btn-ghost">
              Fillo të mësosh
            </Link>
          </div>
        </Reveal>

        <Reveal delay={0.12} className="hero-card">
          <div className="exam-card">
            <div className="exam-card-head">
              <Timer size={18} strokeWidth={1.8} />
              <span>Provimi teorik</span>
            </div>
            <div className="exam-stats">
              <div>
                <b className="nums">40</b>
                <span>pyetje</span>
              </div>
              <div>
                <b className="nums">40</b>
                <span>minuta</span>
              </div>
              <div>
                <b className="nums">4</b>
                <span>gabime max</span>
              </div>
            </div>
            <p className="exam-note">
              Bazuar në {TOTAL_QUESTIONS.toLocaleString('sq')} pyetje nga banka zyrtare e
              DPSHTRR.
            </p>
          </div>
        </Reveal>
      </section>

      {/* Progress strip */}
      {(read > 0 || learned > 0 || last) && (
        <Reveal delay={0.05}>
          <div className="mini-progress card">
            {last && (
              <Link to="/progresi" className="mp-item">
                <span className="mp-label">Provimi i fundit</span>
                <span className={'mp-value nums ' + (last.passed ? 'good' : 'bad')}>
                  {last.correct}/{last.total}
                </span>
                <span className="mp-sub">{last.passed ? 'Kaluar' : 'Përsërite'}</span>
              </Link>
            )}
            <Link to="/meso" className="mp-item">
              <span className="mp-label">Mësimet</span>
              <span className="mp-value nums">{lessonPct}%</span>
              <span className="mp-sub">
                {read}/{LESSONS.length} të lexuara
              </span>
            </Link>
            <Link to="/sinjalet" className="mp-item">
              <span className="mp-label">Sinjalet</span>
              <span className="mp-value nums">{signPct}%</span>
              <span className="mp-sub">
                {learned}/{SIGNS.length} të mësuara
              </span>
            </Link>
          </div>
        </Reveal>
      )}

      {/* Section cards */}
      <motion.div
        className="section-grid"
        variants={stagger}
        initial="hidden"
        animate="show"
      >
        {sections.map((s) => {
          const Icon = s.icon
          return (
            <motion.div key={s.to} variants={item}>
              <Link to={s.to} className="section-card">
                <Icon size={24} strokeWidth={1.6} className="sc-icon" />
                <div className="sc-body">
                  <h3>{s.label}</h3>
                  <p>{s.desc}</p>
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
