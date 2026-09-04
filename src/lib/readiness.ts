import type { ExamResult } from './store'

interface TopicStat {
  seen: number
  correct: number
}

export interface Readiness {
  pct: number
  label: string
  tone: 'low' | 'mid' | 'high' | 'ready'
}

/**
 * A rough "are you ready to pass" score (0..100). The real exam needs ~90%
 * (36/40), so recent exam performance dominates, tempered by overall accuracy
 * and how much you have practised.
 */
export function computeReadiness(
  examHistory: ExamResult[],
  topicStats: Record<string, TopicStat>,
  answeredCount: number,
): Readiness {
  const seen = Object.values(topicStats).reduce((a, t) => a + t.seen, 0)
  const correct = Object.values(topicStats).reduce((a, t) => a + t.correct, 0)
  const accuracy = seen ? (correct / seen) * 100 : 0
  const volume = Math.min(100, (answeredCount / 500) * 100)

  const recent = examHistory.slice(0, 5)
  const examPct = recent.length
    ? recent.reduce((a, e) => a + (e.correct / e.total) * 100, 0) / recent.length
    : 0

  let pct: number
  if (recent.length) {
    pct = 0.6 * examPct + 0.25 * accuracy + 0.15 * volume
  } else {
    // Untested: cap the score so it nudges the learner to take an exam.
    pct = Math.min(45, 0.5 * accuracy + 0.2 * volume)
  }
  pct = Math.round(Math.max(0, Math.min(100, pct)))

  let label: string
  let tone: Readiness['tone']
  if (pct >= 90) {
    label = 'Gati për provim'
    tone = 'ready'
  } else if (pct >= 70) {
    label = 'Afër, vazhdo pak'
    tone = 'high'
  } else if (pct >= 40) {
    label = 'Në rrugë të mbarë'
    tone = 'mid'
  } else {
    label = recent.length ? 'Vazhdo të ushtrosh' : 'Sapo ke filluar'
    tone = 'low'
  }
  return { pct, label, tone }
}
