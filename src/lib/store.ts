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
}

interface TopicStat {
  seen: number
  correct: number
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

  setTheme: (t: Theme) => void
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
          readLessons: s.readLessons.includes(id)
            ? s.readLessons
            : [...s.readLessons, id],
        })),

      addExam: (r) => set((s) => ({ examHistory: [r, ...s.examHistory].slice(0, 40) })),

      recordAnswer: (nr, correct, topic) =>
        set((s) => {
          const stat = s.topicStats[topic] ?? { seen: 0, correct: 0 }
          const wrong = new Set(s.wrongQuestions)
          if (correct) wrong.delete(nr)
          else wrong.add(nr)
          return {
            answeredCount: s.answeredCount + 1,
            topicStats: {
              ...s.topicStats,
              [topic]: { seen: stat.seen + 1, correct: stat.correct + (correct ? 1 : 0) },
            },
            wrongQuestions: [...wrong].slice(-400),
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

      resetProgress: () => set({ ...empty }),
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
      }),
    },
  ),
)
