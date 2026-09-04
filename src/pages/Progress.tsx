import { Link } from 'react-router-dom'
import { Trash2, Check, X, Flame, Settings as SettingsIcon, Target, Share2 } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { useProgress, localDay, type ExamResult } from '../lib/store'
import { TOPICS } from '../data/topics'
import { LESSONS } from '../data/lessons'
import { SIGNS } from '../data/signs'
import { ACHIEVEMENTS } from '../lib/achievements'
import { AchIcon } from '../components/AchIcon'

function Ring({ pct }: { pct: number }) {
  const r = 42
  const c = 2 * Math.PI * r
  return (
    <svg viewBox="0 0 100 100" className="ringchart" width="112" height="112">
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

/** Line chart of exam scores over time, with the 90% pass threshold. */
function ExamTrend({ history }: { history: ExamResult[] }) {
  const data = [...history].reverse().map((e) => (e.correct / e.total) * 100)
  const W = 320
  const H = 120
  const pad = 10
  const n = data.length
  const x = (i: number) => (n === 1 ? W / 2 : pad + (i / (n - 1)) * (W - 2 * pad))
  const y = (v: number) => pad + (1 - v / 100) * (H - 2 * pad)
  const pts = data.map((v, i): [number, number] => [x(i), y(v)])
  const line = pts.map((p) => p.join(',')).join(' ')
  const passY = y(90)

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="trend" preserveAspectRatio="none">
      <line
        x1={pad}
        x2={W - pad}
        y1={passY}
        y2={passY}
        stroke="var(--success)"
        strokeDasharray="4 4"
        strokeWidth="1"
        opacity="0.7"
      />
      {n >= 2 && (
        <polygon
          points={`${pad},${H - pad} ${line} ${W - pad},${H - pad}`}
          fill="var(--accent)"
          opacity="0.08"
        />
      )}
      {n >= 2 && (
        <polyline points={line} fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinejoin="round" />
      )}
      {pts.map((p, i) => (
        <circle key={i} cx={p[0]} cy={p[1]} r="3" fill="var(--accent)" />
      ))}
    </svg>
  )
}

/** GitHub-style heatmap of the last ~13 weeks of study days. */
function StreakCalendar({ days }: { days: string[] }) {
  const set = new Set(days)
  const weeks = 13
  const total = weeks * 7
  const today = new Date()
  const cells: { key: string; active: boolean }[] = []
  for (let k = total - 1; k >= 0; k--) {
    const d = new Date()
    d.setDate(today.getDate() - k)
    const key = localDay(d)
    cells.push({ key, active: set.has(key) })
  }
  return (
    <div className="cal">
      {Array.from({ length: weeks }).map((_, w) => (
        <div key={w} className="cal-col">
          {Array.from({ length: 7 }).map((_, r) => {
            const c = cells[w * 7 + r]
            return <span key={r} className={'cal-cell' + (c?.active ? ' on' : '')} title={c?.key} />
          })}
        </div>
      ))}
    </div>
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
  const {
    topicStats,
    examHistory,
    learnedSigns,
    readLessons,
    resetProgress,
    streakDays,
    bestStreak,
    activeDays,
    answeredCount,
  } = useProgress()

  const achState = { answeredCount, examHistory, bestStreak, learnedSigns, readLessons }
  const earnedAch = ACHIEVEMENTS.filter((a) => a.done(achState)).length

  let weakest: { id: string; title: string; pct: number } | null = null
  for (const t of TOPICS) {
    const st = topicStats[t.id]
    if (!st || st.seen < 3) continue
    const pct = Math.round((st.correct / st.seen) * 100)
    if (!weakest || pct < weakest.pct) weakest = { id: t.id, title: t.title, pct }
  }

  const totalSeen = Object.values(topicStats).reduce((a, t) => a + t.seen, 0)
  const totalCorrect = Object.values(topicStats).reduce((a, t) => a + t.correct, 0)
  const overall = totalSeen ? Math.round((totalCorrect / totalSeen) * 100) : 0
  const passedExams = examHistory.filter((e) => e.passed).length

  const empty = totalSeen === 0 && examHistory.length === 0 && learnedSigns.length === 0

  const share = async () => {
    const text = `Po përgatitem për provimin e teorisë: ${overall}% saktësi, ${passedExams} provime të kaluara, ${streakDays} ditë rresht. 🚗`
    const url = typeof location !== 'undefined' ? location.origin : ''
    try {
      if (navigator.share) await navigator.share({ title: 'Teoria', text, url })
      else {
        await navigator.clipboard.writeText(`${text} ${url}`)
        alert('U kopjua në kujtesë.')
      }
    } catch {
      /* dismissed */
    }
  }

  return (
    <div className="wrap">
      <Reveal>
        <div className="prog-head-row">
          <header className="page-head">
            <p className="eyebrow">Progresi</p>
            <h1>Ecuria jote</h1>
            <p className="lede">
              Ndiq sa ke mësuar, si po ecën nëpër tema dhe rezultatet e provimeve.
            </p>
          </header>
          <div className="prog-head-actions">
            <button className="icon-btn" onClick={share} aria-label="Ndaje progresin">
              <Share2 size={18} strokeWidth={1.9} />
            </button>
            <Link to="/cilesimet" className="icon-btn" aria-label="Cilësimet">
              <SettingsIcon size={18} strokeWidth={1.9} />
            </Link>
          </div>
        </div>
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

          <section className="prog-section">
            <h2>Seria jote</h2>
            <div className="streak-card card">
              <div className="streak-nums">
                <div>
                  <b className="nums">
                    <Flame size={20} strokeWidth={1.9} className={streakDays > 0 ? 'lit' : ''} />
                    {streakDays}
                  </b>
                  <span>ditë rresht</span>
                </div>
                <div>
                  <b className="nums">{bestStreak}</b>
                  <span>seria më e gjatë</span>
                </div>
              </div>
              <StreakCalendar days={activeDays} />
            </div>
          </section>

          {examHistory.length > 0 && (
            <section className="prog-section">
              <h2>Ecuria e provimeve</h2>
              <div className="trend-card card">
                <ExamTrend history={examHistory} />
                <p className="trend-note">Vija me pika tregon kufirin e kalimit (90%).</p>
              </div>
            </section>
          )}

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
              {weakest && weakest.pct < 100 && (
                <Link to={`/teste/kuiz/${weakest.id}`} className="weak-cta">
                  <Target size={17} strokeWidth={1.8} />
                  <span>
                    Ushtro temën më të dobët: <b>{weakest.title}</b> ({weakest.pct}%)
                  </span>
                </Link>
              )}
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

          <section className="prog-section">
            <div className="ach-head">
              <h2>Arritjet</h2>
              <span className="ach-count nums">
                {earnedAch}/{ACHIEVEMENTS.length}
              </span>
            </div>
            <div className="ach-grid">
              {ACHIEVEMENTS.map((a) => {
                const done = a.done(achState)
                return (
                  <div key={a.id} className={'ach' + (done ? ' earned' : '')}>
                    <AchIcon name={a.icon} size={22} strokeWidth={1.7} />
                    <div className="ach-body">
                      <h3>{a.title}</h3>
                      <p>{a.desc}</p>
                    </div>
                    {done && <Check size={16} strokeWidth={2.6} className="ach-check" />}
                  </div>
                )
              })}
            </div>
          </section>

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
