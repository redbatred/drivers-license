import { Link, useParams, Navigate } from 'react-router-dom'
import { ArrowLeft, Check, Lightbulb, Info, ArrowRight } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { RoadDiagram } from '../components/RoadDiagram'
import { LESSON_BY_ID, LESSONS } from '../data/lessons'
import { TOPIC_BY_ID } from '../data/topics'
import { useProgress } from '../lib/store'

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

  return (
    <div className="wrap reading">
      <Reveal>
        <Link to="/meso" className="back-link">
          <ArrowLeft size={16} /> Mëso
        </Link>

        <header className="lesson-head">
          <p className="eyebrow">
            Tema {topic.nr} · {topic.short}
          </p>
          <h1>{lesson.title}</h1>
          <p className="lede">{lesson.intro}</p>
        </header>

        {lesson.facts && (
          <div className="fact-row">
            {lesson.facts.map((f) => (
              <div key={f.label} className="fact">
                <b className="nums">{f.value}</b>
                <span>{f.label}</span>
              </div>
            ))}
          </div>
        )}

        <div className="lesson-body">
          {lesson.sections.map((s, i) => (
            <section key={i} className="lesson-section">
              {s.heading && <h2>{s.heading}</h2>}
              <ul className="tick-list">
                {s.items.map((it, j) => (
                  <li key={j}>{it}</li>
                ))}
              </ul>
              {s.diagram && <RoadDiagram scenario={s.diagram} />}
              {s.truk && (
                <div className="truk-callout">
                  <Lightbulb size={17} strokeWidth={1.8} />
                  <p>{s.truk}</p>
                </div>
              )}
            </section>
          ))}
        </div>

        {lesson.note && (
          <div className="lesson-note">
            <Info size={16} strokeWidth={1.8} />
            <p>{lesson.note}</p>
          </div>
        )}

        <div className="lesson-actions">
          <button
            type="button"
            className={'btn ' + (done ? 'btn-ghost' : 'btn-primary')}
            onClick={() => markLesson(lesson.id)}
          >
            {done ? (
              <>
                <Check size={17} /> E lexuar
              </>
            ) : (
              'E kuptova'
            )}
          </button>
          <Link to={`/teste/kuiz/${lesson.topicId}`} className="btn btn-ghost">
            Provo temën
          </Link>
          {next && (
            <Link to={`/meso/${next.id}`} className="next-lesson link-underline">
              Vazhdo: {next.title} <ArrowRight size={16} />
            </Link>
          )}
        </div>
      </Reveal>
    </div>
  )
}
