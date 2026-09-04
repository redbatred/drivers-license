import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useProgress } from '../lib/store'
import { ACHIEVEMENTS, type Achievement } from '../lib/achievements'
import { AchIcon } from './AchIcon'

/** Shows a celebratory toast the moment a new achievement is earned. */
export function AchievementToast() {
  const answeredCount = useProgress((s) => s.answeredCount)
  const examHistory = useProgress((s) => s.examHistory)
  const bestStreak = useProgress((s) => s.bestStreak)
  const learnedSigns = useProgress((s) => s.learnedSigns)
  const readLessons = useProgress((s) => s.readLessons)
  const seen = useProgress((s) => s.seenAchievements)
  const markSeen = useProgress((s) => s.markAchievementsSeen)

  const [toast, setToast] = useState<Achievement | null>(null)
  const inited = useRef(false)

  useEffect(() => {
    const st = { answeredCount, examHistory, bestStreak, learnedSigns, readLessons }
    const earned = ACHIEVEMENTS.filter((a) => a.done(st))
    if (!inited.current) {
      // Baseline on first load: mark what is already earned as seen, no toast.
      inited.current = true
      const unseen = earned.map((a) => a.id).filter((id) => !seen.includes(id))
      if (unseen.length) markSeen(unseen)
      return
    }
    const fresh = earned.filter((a) => !seen.includes(a.id))
    if (fresh.length) {
      setToast(fresh[0])
      markSeen(fresh.map((a) => a.id))
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [answeredCount, examHistory, bestStreak, learnedSigns, readLessons])

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(null), 4200)
    return () => clearTimeout(t)
  }, [toast])

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          className="ach-toast"
          initial={{ opacity: 0, y: 40, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 300, damping: 22 }}
          onClick={() => setToast(null)}
        >
          <AchIcon name={toast.icon} size={22} strokeWidth={1.8} />
          <div>
            <span className="ach-toast-label">Arritje e re</span>
            <strong>{toast.title}</strong>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
