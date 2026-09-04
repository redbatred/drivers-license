import {
  Sparkles,
  ListChecks,
  Target,
  Award,
  Trophy,
  Star,
  Flame,
  CalendarCheck,
  Signpost,
  GraduationCap,
  type LucideProps,
} from 'lucide-react'

const MAP = {
  Sparkles,
  ListChecks,
  Target,
  Award,
  Trophy,
  Star,
  Flame,
  CalendarCheck,
  Signpost,
  GraduationCap,
} as const

export function AchIcon({ name, ...props }: { name: string } & LucideProps) {
  const Cmp = MAP[name as keyof typeof MAP] ?? Sparkles
  return <Cmp {...props} />
}
