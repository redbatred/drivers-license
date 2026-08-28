import { Link } from 'react-router-dom'
import { Trash2, Check, X } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { useProgress } from '../lib/store'
import { TOPICS } from '../data/topics'
import { LESSONS } from '../data/lessons'
import { SIGNS } from '../data/signs'

function Ring({ pct }: { pct: number }) {
  const r = 42
  const c = 2 * Math.PI * r
  return (
    <svg viewBox="0 0 100 100" className="ring" width="112" height="112">
      <circle cx="50" cy="50" r={r} fill="none" stroke="var(--line-strong)" strokeWidth="9" />
      <circle
        cx="50"
        cy="50"
        r={r}
        fill="none"
        stroke="var(--accent)"
        strokeWidth="9"
        strokeLinecap="round"
        strokeDasharray={c}
        strokeDashoffset={c - (c * pct) / 100}
        transform="rotate(-90 50 50)"
        style={{ transition: 'stroke-dashoffset 0.8s ease' }}
      />
      <text x="50" y="49" textAnchor="middle" fontSize="22" fontWeight="700" fill="var(--ink)">
        {pct}%
      </text>
      <text x="50" y="65" textAnchor="middle" fontSize="8" fill="var(--ink-faint)">
        saktë
      </text>
    </svg>
  )
}

const dt = (n: number) => {
  try {
    return new Date(n).toLocaleDateString('sq-AL', { day: 'numeric', month: 'short' })
  } catch {
    return new Date(n).toLocaleDateString()
  }
}

export function Progress() {
  const { topicStats, examHistory, learnedSigns, readLessons, resetProgress } = useProgress()

  const totalSeen = Object.values(topicStats).reduce((a, t) => a + t.seen, 0)
  const totalCorrect = Object.values(topicStats).reduce((a, t) => a + t.correct, 0)
  const overall = totalSeen ? Math.round((totalCorrect / totalSeen) * 100) : 0
  const passedExams = examHistory.filter((e) => e.passed).length

  const empty = totalSeen === 0 && examHistory.length === 0 && learnedSigns.length === 0

  return (
    <div className="wrap">
      <Reveal>
        <header className="page-head">
          <p className="eyebrow">Progresi</p>
          <h1>Ecuria jote</h1>
          <p className="lede">
            Ndiq sa ke mësuar, si po ecën nëpër tema dhe rezultatet e provimeve.
          </p>
        </header>
      </Reveal>

      {empty ? (
        <div className="empty-state card">
          <p>Ende nuk ke të dhëna. Fillo një test ose lexo një mësim.</p>
          <div className="empty-cta">
            <Link to="/provim" className="btn btn-primary">
              Bëj një provim
            </Link>
            <Link to="/meso" className="btn btn-ghost">
              Mëso
            </Link>
          </div>
        </div>
      ) : (
        <>
          <div className="prog-overview">
            <div className="prog-ring card">
              <Ring pct={overall} />
              <div>
                <b className="nums">{totalSeen.toLocaleString('sq')}</b>
                <span>pyetje të përgjigjura</span>
              </div>
            </div>
            <div className="prog-tiles">
              <div className="prog-tile card">
                <b className="nums">{passedExams}</b>
                <span>provime të kaluara</span>
              </div>
              <div className="prog-tile card">
                <b className="nums">
                  {learnedSigns.length}
                  <i>/{SIGNS.length}</i>
                </b>
                <span>sinjale të mësuara</span>
              </div>
              <div className="prog-tile card">
                <b className="nums">
                  {readLessons.length}
                  <i>/{LESSONS.length}</i>
                </b>
                <span>mësime të lexuara</span>
              </div>
            </div>
          </div>

          {examHistory.length > 0 && (
            <section className="prog-section">
              <h2>Provimet e fundit</h2>
              <div className="exam-history">
                {examHistory.slice(0, 8).map((e) => (
                  <div key={e.id + e.date} className="eh-row card">
                    <span className={'eh-badge ' + (e.passed ? 'pass' : 'fail')}>
                      {e.passed ? <Check size={15} strokeWidth={2.5} /> : <X size={15} strokeWidth={2.5} />}
                    </span>
                    <span className="eh-score nums">
                      {e.correct}/{e.total}
                    </span>
                    <span className="eh-status">{e.passed ? 'Kaluar' : 'Nuk kaluar'}</span>
                    <span className="eh-date nums">{dt(e.date)}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {totalSeen > 0 && (
            <section className="prog-section">
              <h2>Saktësia sipas temës</h2>
              <div className="topic-bars">
                {TOPICS.map((t) => {
                  const st = topicStats[t.id]
                  const pct = st && st.seen ? Math.round((st.correct / st.seen) * 100) : 0
                  return (
                    <div key={t.id} className="tbar">
                      <div className="tbar-top">
                        <span>{t.title}</span>
                        <span className="nums">{st ? `${pct}%` : '—'}</span>
                      </div>
                      <div className="tbar-track">
                        <span
                          className={pct >= 80 ? 'hi' : pct >= 50 ? 'mid' : 'lo'}
                          style={{ width: `${st ? pct : 0}%` }}
                        />
                      </div>
                    </div>
                  )
                })}
              </div>
            </section>
          )}

          <button
            className="reset-btn"
            onClick={() => {
              if (confirm('Të fshihet i gjithë progresi? Ky veprim nuk kthehet.')) resetProgress()
            }}
          >
            <Trash2 size={15} /> Fshi progresin
          </button>
        </>
      )}
    </div>
  )
}
