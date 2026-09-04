import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Check, ChevronRight, Clock, Gauge, Book } from 'lucide-react'
import { TopicIcon } from '../components/TopicIcon'
import { Reveal, stagger, item } from '../components/Reveal'
import { TOPICS } from '../data/topics'
import { lessonsByTopic } from '../data/lessons'
import { countByTopic } from '../lib/questions'
import { useProgress } from '../lib/store'

export function Learn() {
  const counts = countByTopic()
  const readLessons = useProgress((s) => s.readLessons)

  return (
    <div className="wrap">
      <Reveal>
        <header className="page-head">
          <p className="eyebrow">Mëso</p>
          <h1>Teoria, temë pas teme</h1>
          <p className="lede">
            Dhjetë temat zyrtare të provimit, të shpjeguara thjesht. Lexo mësimin dhe pastaj
            provoje veten me pyetjet e asaj teme.
          </p>
        </header>
      </Reveal>

      <motion.div className="topic-list" variants={stagger} initial="hidden" animate="show">
        {TOPICS.map((t) => {
          const lessons = lessonsByTopic(t.id)
          return (
            <motion.section key={t.id} className="topic-block card" variants={item}>
              <div className="topic-block-head">
                <TopicIcon name={t.icon} size={24} strokeWidth={1.6} />
                <div>
                  <div className="tb-title-row">
                    <span className="tb-nr nums">Tema {t.nr}</span>
                    <h2>{t.title}</h2>
                  </div>
                  <p className="tb-blurb">{t.blurb}</p>
                </div>
                <span className="tb-count nums">{(counts[t.id] ?? 0).toLocaleString('sq')}</span>
              </div>

              {lessons.length > 0 && (
                <ul className="lesson-links">
                  {lessons.map((l) => {
                    const done = readLessons.includes(l.id)
                    return (
                      <li key={l.id}>
                        <Link to={`/meso/${l.id}`} className="lesson-link">
                          <span className={'ll-check' + (done ? ' done' : '')}>
                            {done && <Check size={13} strokeWidth={2.5} />}
                          </span>
                          <span className="ll-title">{l.title}</span>
                          <span className="ll-min nums">
                            <Clock size={13} strokeWidth={1.8} /> {l.minutes} min
                          </span>
                          <ChevronRight size={17} className="ll-arrow" />
                        </Link>
                      </li>
                    )
                  })}
                </ul>
              )}

              <Link to={`/teste/kuiz/${t.id}`} className="tb-practice link-underline">
                Provo pyetjet e kësaj teme
              </Link>
            </motion.section>
          )
        })}
      </motion.div>

      <Link to="/fjalori" className="extra-card">
        <Book size={22} strokeWidth={1.6} />
        <div className="extra-body">
          <span className="extra-tag">Referencë</span>
          <h3>Fjalori</h3>
          <p>Kuptimi i thjeshtë i termave që dalin në provim.</p>
        </div>
        <ChevronRight size={18} className="ll-arrow" />
      </Link>

      <Link to="/kroskoti" className="extra-card">
        <Gauge size={22} strokeWidth={1.6} />
        <div className="extra-body">
          <span className="extra-tag">Ekstra · jashtë provimit</span>
          <h3>Simbolet e kroskotit</h3>
          <p>Dritat paralajmëruese në panelin e mjetit. Vetëm për njohuri, jo në provim.</p>
        </div>
        <ChevronRight size={18} className="ll-arrow" />
      </Link>
    </div>
  )
}
