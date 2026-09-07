import { Link, useParams, Navigate } from 'react-router-dom'
import { ArrowLeft, Check, ChevronDown, Clock, Lightbulb, Info, ArrowRight } from 'lucide-react'
import { RoadDiagram } from '../components/RoadDiagram'
import { LESSON_BY_ID, LESSONS, lessonsByTopic } from '../data/lessons'
import { TOPIC_BY_ID } from '../data/topics'
import { useProgress } from '../lib/store'
import './Learn.css'

export function Lesson() {
  const { id } = useParams()
  const lesson = id ? LESSON_BY_ID[id] : undefined
  const readLessons = useProgress((s) => s.readLessons)
  const markLesson = useProgress((s) => s.markLesson)

  if (!lesson) return <Navigate to="/meso" replace />

  const topic = TOPIC_BY_ID[lesson.topicId]
  const done = readLessons.includes(lesson.id)
  const idx = LESSONS.findIndex((l) => l.id === lesson.id)
  const next = LESSONS[idx + 1]
  const chapterLessons = lessonsByTopic(lesson.topicId)
  const chapterRead = chapterLessons.filter((l) => readLessons.includes(l.id)).length

  return (
    <article className="wrap lesson-reader">
      <Link to="/meso" className="lesson-reader-back">
        <ArrowLeft size={16} aria-hidden="true" /> Të gjithë kapitujt
      </Link>

      <header className="lesson-reader-header">
        <p className="lesson-reader-kicker">Kapitulli {topic.nr} · {topic.short}</p>
        <h1>{lesson.title}</h1>
        <div className="lesson-reader-meta">
          <span><Clock size={15} aria-hidden="true" /> {lesson.minutes} min lexim</span>
          <span role="status">{done ? <><Check size={15} aria-hidden="true" /> E lexuar</> : 'Pa lexuar'}</span>
          <span>{chapterRead}/{chapterLessons.length} të lexuara në kapitull</span>
        </div>
        <p className="lesson-reader-intro">{lesson.intro}</p>
      </header>

      <details className="lesson-reader-index" key={lesson.id}>
        <summary>
          <span>Në këtë mësim <small>{lesson.sections.length} pjesë</small></span>
          <ChevronDown size={18} aria-hidden="true" />
        </summary>
        <nav aria-label="Përmbajtja e mësimit">
          <ol>
            {lesson.sections.map((section, index) => (
              <li key={index}>
                <a href={`#${lesson.id}-pjesa-${index + 1}`} onClick={() => {
                  document.getElementById(`${lesson.id}-pjesa-${index + 1}`)?.focus({ preventScroll: true })
                }}>
                  <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                  {section.heading || `Pjesa ${index + 1}`}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </details>

      {lesson.facts && (
        <dl className="lesson-reader-facts">
          {lesson.facts.map((fact) => (
            <div key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      )}

      <div className="lesson-reader-body">
        {lesson.sections.map((section, index) => (
          <section key={index} id={`${lesson.id}-pjesa-${index + 1}`} tabIndex={-1} className="lesson-reader-section">
            {section.heading && <h2>{section.heading}</h2>}
            <ul>
              {section.items.map((text, itemIndex) => <li key={itemIndex}>{text}</li>)}
            </ul>
            {section.diagram && <RoadDiagram scenario={section.diagram} />}
            {section.truk && (
              <aside className="lesson-reader-tip">
                <Lightbulb size={18} aria-hidden="true" />
                <div><strong>Mbaje mend</strong><p>{section.truk}</p></div>
              </aside>
            )}
          </section>
        ))}
      </div>

      {lesson.note && (
        <aside className="lesson-reader-note">
          <Info size={18} aria-hidden="true" />
          <p>{lesson.note}</p>
        </aside>
      )}

      <footer className="lesson-reader-footer">
        <h2>{done ? 'Mësimi u shënua si i lexuar.' : 'E përfundove leximin?'}</h2>
        <p>Ruaj hapin tënd dhe provo pyetjet e kësaj teme.</p>
        <div className="lesson-reader-actions">
          <button type="button" className={'lesson-reader-mark' + (done ? ' lesson-reader-mark-done' : '')} onClick={() => markLesson(lesson.id)}>
            {done ? <><Check size={18} aria-hidden="true" /> E lexuar</> : 'Shëno si të lexuar'}
          </button>
          <Link to={`/teste/kuiz/${lesson.topicId}`} className="lesson-reader-practice">Provo temën <ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
        {next && (
          <Link to={`/meso/${next.id}`} className="lesson-reader-next">
            <span><small>Mësimi tjetër · {next.minutes} min</small>Vazhdo: {next.title}</span>
            <ArrowRight size={20} aria-hidden="true" />
          </Link>
        )}
      </footer>
    </article>
  )
}
