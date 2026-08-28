import {
  Compass,
  Signpost,
  Route,
  Milestone,
  ListChecks,
  Ruler,
  HeartPulse,
  Leaf,
  Cog,
  FileText,
  type LucideProps,
} from 'lucide-react'

const MAP = {
  Compass,
  Signpost,
  Route,
  Milestone,
  ListChecks,
  Ruler,
  HeartPulse,
  Leaf,
  Cog,
  FileText,
} as const

export function TopicIcon({ name, ...props }: { name: string } & LucideProps) {
  const Cmp = MAP[name as keyof typeof MAP] ?? Compass
  return <Cmp {...props} />
}
