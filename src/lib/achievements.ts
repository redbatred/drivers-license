import { SIGNS } from '../data/signs'
import { LESSONS } from '../data/lessons'
import type { ExamResult } from './store'

export interface AchState {
  answeredCount: number
  examHistory: ExamResult[]
  bestStreak: number
  learnedSigns: string[]
  readLessons: string[]
}

export interface Achievement {
  id: string
  title: string
  desc: string
  icon: string // lucide name, resolved in the UI
  done: (s: AchState) => boolean
  progress?: (s: AchState) => number // 0..1 toward earning it
}

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'first',
    title: 'Hapi i parë',
    desc: 'Përgjigju pyetjes së parë',
    icon: 'Sparkles',
    done: (s) => s.answeredCount >= 1,
    progress: (s) => Math.min(1, s.answeredCount / 1),
  },
  {
    id: 'answered-100',
    title: 'Njëqindëshi',
    desc: 'Përgjigju 100 pyetjeve',
    icon: 'ListChecks',
    done: (s) => s.answeredCount >= 100,
    progress: (s) => Math.min(1, s.answeredCount / 100),
  },
  {
    id: 'answered-500',
    title: 'Këmbëngulja',
    desc: 'Përgjigju 500 pyetjeve',
    icon: 'Target',
    done: (s) => s.answeredCount >= 500,
    progress: (s) => Math.min(1, s.answeredCount / 500),
  },
  {
    id: 'first-pass',
    title: 'Provimi i parë',
    desc: 'Kalo një simulim provimi',
    icon: 'Award',
    done: (s) => s.examHistory.some((e) => e.passed),
  },
  {
    id: 'pass-5',
    title: 'I qëndrueshëm',
    desc: 'Kalo 5 simulime provimi',
    icon: 'Trophy',
    done: (s) => s.examHistory.filter((e) => e.passed).length >= 5,
    progress: (s) => Math.min(1, s.examHistory.filter((e) => e.passed).length / 5),
  },
  {
    id: 'perfect',
    title: 'Pa asnjë gabim',
    desc: 'Merr 40/40 në një provim',
    icon: 'Star',
    done: (s) => s.examHistory.some((e) => e.correct === e.total && e.total > 0),
  },
  {
    id: 'streak-7',
    title: '7 ditë rresht',
    desc: 'Studio 7 ditë pa ndërprerje',
    icon: 'Flame',
    done: (s) => s.bestStreak >= 7,
    progress: (s) => Math.min(1, s.bestStreak / 7),
  },
  {
    id: 'streak-30',
    title: 'Një muaj i plotë',
    desc: 'Studio 30 ditë rresht',
    icon: 'CalendarCheck',
    done: (s) => s.bestStreak >= 30,
    progress: (s) => Math.min(1, s.bestStreak / 30),
  },
  {
    id: 'signs-all',
    title: 'Njohës sinjalesh',
    desc: 'Mëso të gjitha sinjalet',
    icon: 'Signpost',
    done: (s) => s.learnedSigns.length >= SIGNS.length,
    progress: (s) => Math.min(1, s.learnedSigns.length / SIGNS.length),
  },
  {
    id: 'lessons-all',
    title: 'Teoricieni',
    desc: 'Lexo të gjitha mësimet',
    icon: 'GraduationCap',
    done: (s) => s.readLessons.length >= LESSONS.length,
    progress: (s) => Math.min(1, s.readLessons.length / LESSONS.length),
  },
]
