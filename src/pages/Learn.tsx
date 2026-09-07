import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, Check, ChevronRight, Gauge, Lightbulb } from 'lucide-react'
import { TOPICS } from '../data/topics'
import { LESSONS, lessonsByTopic } from '../data/lessons'
import { countByTopic } from '../lib/questions'
import { useProgress } from '../lib/store'
import './Learn.css'

export function Learn() {
  const counts = countByTopic()
  const readLessons = useProgress((s) => s.readLessons)
  const readCount = LESSONS.filter((lesson) => readLessons.includes(lesson.id)).length
  const next = LESSONS.find((lesson) => !readLessons.includes(lesson.id))

  return (
    <div className="wrap learn-library">
      <header className="learn-library-header">
        <p className="learn-library-kicker">Mëso</p>
        <h1>Teoria, kapitull pas kapitulli.</h1>
        <p>Gjej temën, lexo mësimin dhe provo pyetjet me ritmin tënd.</p>
      </header>

      <section className="learn-library-progress" aria-label="Leximi yt">
        <div className="learn-library-progress-copy">
          <p><strong>{readCount} nga {LESSONS.length}</strong> mësime të lexuara</p>
          <progress aria-label="Mësime të lexuara" value={readCount} max={LESSONS.length} />
        </div>
        {next ? (
          <Link to={`/meso/${next.id}`} className="learn-library-resume">
            {readCount ? 'Vazhdo leximin' : 'Fillo leximin'} <ArrowRight size={17} aria-hidden="true" />
          </Link>
        ) : <p className="learn-library-complete"><Check size={17} aria-hidden="true" /> Të gjitha të lexuara</p>}
      </section>

      <aside className="learn-library-tools">
        <nav aria-label="Mjete ndihmëse">
          <Link to="/truket"><Lightbulb size={19} aria-hidden="true" /> Truket</Link>
          <Link to="/fjalori"><BookOpen size={19} aria-hidden="true" /> Fjalori</Link>
          <Link to="/kroskoti"><Gauge size={19} aria-hidden="true" /> Kroskoti</Link>
        </nav>
        <p>Materiale plotësuese për studim. Simbolet e kroskotit mund të shfaqen edhe në simulatorin zyrtar.</p>
      </aside>

      <div className="learn-library-chapters-heading">
        <h2>Kapitujt</h2>
        <span>{TOPICS.length} tema · {LESSONS.length} mësime</span>
      </div>
      <ol className="learn-library-chapters">
        {TOPICS.map((topic) => {
          const lessons = lessonsByTopic(topic.id)
          const completed = lessons.filter((lesson) => readLessons.includes(lesson.id)).length
          return (
            <li key={topic.id}>
              <section className="learn-library-chapter" aria-labelledby={`kapitulli-${topic.id}`}>
                <header className="learn-library-chapter-header">
                  <span className="learn-library-number" aria-label={`Kapitulli ${topic.nr}`}>{String(topic.nr).padStart(2, '0')}</span>
                  <div>
                    <h3 id={`kapitulli-${topic.id}`}>{topic.title}</h3>
                    <p className="learn-library-chapter-meta">{completed}/{lessons.length} të lexuara · {(counts[topic.id] ?? 0).toLocaleString('sq')} pyetje</p>
                    <p className="learn-library-blurb">{topic.blurb}</p>
                  </div>
                </header>
                <div className="learn-library-chapter-content">
                  <ol className="learn-library-lessons">
                    {lessons.map((lesson, index) => {
                      const done = readLessons.includes(lesson.id)
                      return (
                        <li key={lesson.id}>
                          <Link to={`/meso/${lesson.id}`} className="learn-library-lesson">
                            <span className="learn-library-lesson-number" aria-hidden="true">{topic.nr}.{index + 1}</span>
                            <span className="learn-library-lesson-copy">
                              <strong>{lesson.title}</strong>
                              <span>{lesson.minutes} min lexim{done && <span className="learn-library-read"><Check size={13} aria-hidden="true" /> E lexuar</span>}</span>
                            </span>
                            <ChevronRight size={18} aria-hidden="true" />
                          </Link>
                        </li>
                      )
                    })}
                  </ol>
                  <Link to={`/teste/kuiz/${topic.id}`} className="learn-library-practice">
                    Provo temën <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </div>
              </section>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
