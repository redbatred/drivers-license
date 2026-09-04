import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { applyTheme, type Theme } from './theme'

export interface ExamResult {
  id: string
  date: number
  correct: number
  wrong: number
  total: number
  passed: boolean
  durationSec: number
  themeBreakdown?: Record<string, { correct: number; total: number }>
}

interface TopicStat {
  seen: number
  correct: number
}

export interface SrsCard {
  box: number // 0..5 Leitner box; higher = better known
  due: number // timestamp when it should be reviewed again
}

const DAY = 86_400_000
const SRS_DAYS = [0, 1, 3, 7, 16, 30]

export function localDay(d = new Date()): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
    d.getDate(),
  ).padStart(2, '0')}`
}

interface ProgressState {
  theme: Theme
  learnedSigns: string[]
  readLessons: string[]
  examHistory: ExamResult[]
  topicStats: Record<string, TopicStat>
  wrongQuestions: number[]
  bookmarks: number[]
  answeredCount: number
  practicePos: Record<string, number>
  srs: Record<number, SrsCard>
  streakDays: number
  bestStreak: number
  lastActiveDay: string
  activeDays: string[]
  dailyGoal: number
  dailyDate: string
  dailyCount: number
  onboarded: boolean
  motionOn: boolean
  ttsOn: boolean
  seenAchievements: string[]

  setTheme: (t: Theme) => void
  setDailyGoal: (n: number) => void
  setOnboarded: (v: boolean) => void
  setMotion: (v: boolean) => void
  setTts: (v: boolean) => void
  markAchievementsSeen: (ids: string[]) => void
  setPracticePos: (scope: string, index: number) => void
  toggleSign: (id: string) => void
  markLesson: (id: string) => void
  addExam: (r: ExamResult) => void
  recordAnswer: (nr: number, correct: boolean, topic: string) => void
  toggleBookmark: (nr: number) => void
  clearWrong: (nr: number) => void
  resetProgress: () => void
}

const empty = {
  learnedSigns: [] as string[],
  readLessons: [] as string[],
  examHistory: [] as ExamResult[],
  topicStats: {} as Record<string, TopicStat>,
  wrongQuestions: [] as number[],
  bookmarks: [] as number[],
  answeredCount: 0,
  practicePos: {} as Record<string, number>,
  srs: {} as Record<number, SrsCard>,
  streakDays: 0,
  bestStreak: 0,
  lastActiveDay: '',
  activeDays: [] as string[],
  dailyGoal: 20,
  dailyDate: '',
  dailyCount: 0,
  onboarded: false,
  motionOn: true,
  ttsOn: true,
  seenAchievements: [] as string[],
}

/** Advance the daily streak / active-day log when a study action happens. */
function bumpStreak(s: ProgressState): Partial<ProgressState> {
  const today = localDay()
  if (s.lastActiveDay === today) return {}
  const yesterday = localDay(new Date(Date.now() - DAY))
  const streakDays = s.lastActiveDay === yesterday ? s.streakDays + 1 : 1
  const activeDays = Array.from(new Set([...s.activeDays, today])).slice(-180)
  return {
    lastActiveDay: today,
    streakDays,
    bestStreak: Math.max(s.bestStreak, streakDays),
    activeDays,
  }
}

/** Leitner update: right answer moves the card up a box, wrong resets to 0. */
function bumpSrs(srs: Record<number, SrsCard>, nr: number, correct: boolean): Record<number, SrsCard> {
  const cur = srs[nr] ?? { box: 0, due: 0 }
  const box = correct ? Math.min(5, cur.box + 1) : 0
  return { ...srs, [nr]: { box, due: Date.now() + SRS_DAYS[box] * DAY } }
}

/** Question numbers currently due for spaced-repetition review (not yet mastered). */
export function dueForReview(srs: Record<number, SrsCard>, wrong: number[]): number[] {
  const now = Date.now()
  const due = Object.entries(srs)
    .filter(([, c]) => c.box < 5 && c.due <= now)
    .sort((a, b) => a[1].box - b[1].box || a[1].due - b[1].due)
    .map(([nr]) => Number(nr))
  const seen = new Set(due)
  for (const nr of wrong) if (!seen.has(nr)) due.push(nr)
  return due
}

export const useProgress = create<ProgressState>()(
  persist(
    (set) => ({
      theme: 'system',
      ...empty,

      setTheme: (t) => {
        applyTheme(t)
        set({ theme: t })
      },

      setDailyGoal: (n) => set({ dailyGoal: Math.max(5, Math.min(100, Math.round(n))) }),

      setOnboarded: (v) => set({ onboarded: v }),
      setMotion: (v) => set({ motionOn: v }),
      setTts: (v) => set({ ttsOn: v }),
      markAchievementsSeen: (ids) =>
        set((s) => ({ seenAchievements: Array.from(new Set([...s.seenAchievements, ...ids])) })),

      setPracticePos: (scope, index) =>
        set((s) => ({ practicePos: { ...s.practicePos, [scope]: index } })),

      toggleSign: (id) =>
        set((s) => ({
          learnedSigns: s.learnedSigns.includes(id)
            ? s.learnedSigns.filter((x) => x !== id)
            : [...s.learnedSigns, id],
        })),

      markLesson: (id) =>
        set((s) => ({
          ...(s.readLessons.includes(id) ? {} : bumpStreak(s)),
          readLessons: s.readLessons.includes(id) ? s.readLessons : [...s.readLessons, id],
        })),

      addExam: (r) => set((s) => ({ examHistory: [r, ...s.examHistory].slice(0, 60) })),

      recordAnswer: (nr, correct, topic) =>
        set((s) => {
          const stat = s.topicStats[topic] ?? { seen: 0, correct: 0 }
          const wrong = new Set(s.wrongQuestions)
          if (correct) wrong.delete(nr)
          else wrong.add(nr)
          const today = localDay()
          return {
            ...bumpStreak(s),
            dailyDate: today,
            dailyCount: s.dailyDate === today ? s.dailyCount + 1 : 1,
            answeredCount: s.answeredCount + 1,
            topicStats: {
              ...s.topicStats,
              [topic]: { seen: stat.seen + 1, correct: stat.correct + (correct ? 1 : 0) },
            },
            wrongQuestions: [...wrong].slice(-500),
            srs: bumpSrs(s.srs, nr, correct),
          }
        }),

      toggleBookmark: (nr) =>
        set((s) => ({
          bookmarks: s.bookmarks.includes(nr)
            ? s.bookmarks.filter((x) => x !== nr)
            : [...s.bookmarks, nr],
        })),

      clearWrong: (nr) =>
        set((s) => ({ wrongQuestions: s.wrongQuestions.filter((x) => x !== nr) })),

      resetProgress: () =>
        set((s) => ({
          ...empty,
          onboarded: s.onboarded,
          motionOn: s.motionOn,
          ttsOn: s.ttsOn,
          dailyGoal: s.dailyGoal,
        })),
    }),
    {
      name: 'autoshkolla-progress',
      partialize: (s) => ({
        theme: s.theme,
        learnedSigns: s.learnedSigns,
        readLessons: s.readLessons,
        examHistory: s.examHistory,
        topicStats: s.topicStats,
        wrongQuestions: s.wrongQuestions,
        bookmarks: s.bookmarks,
        answeredCount: s.answeredCount,
        practicePos: s.practicePos,
        srs: s.srs,
        streakDays: s.streakDays,
        bestStreak: s.bestStreak,
        lastActiveDay: s.lastActiveDay,
        activeDays: s.activeDays,
        dailyGoal: s.dailyGoal,
        dailyDate: s.dailyDate,
        dailyCount: s.dailyCount,
        onboarded: s.onboarded,
        motionOn: s.motionOn,
        ttsOn: s.ttsOn,
        seenAchievements: s.seenAchievements,
      }),
    },
  ),
)
