import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { GraduationCap, Signpost, ClipboardList, ArrowRight } from 'lucide-react'
import { useProgress } from '../lib/store'

const GOALS = [10, 20, 30, 40]

/** One-time welcome shown on the very first visit. */
export function Onboarding() {
  const onboarded = useProgress((s) => s.onboarded)
  const setOnboarded = useProgress((s) => s.setOnboarded)
  const dailyGoal = useProgress((s) => s.dailyGoal)
  const setDailyGoal = useProgress((s) => s.setDailyGoal)
  const [goal, setGoal] = useState(dailyGoal)

  const finish = () => {
    setDailyGoal(goal)
    setOnboarded(true)
  }

  return (
    <AnimatePresence>
      {!onboarded && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="onb card"
            initial={{ scale: 0.94, opacity: 0, y: 12 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.96, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 280, damping: 24 }}
          >
            <p className="eyebrow">Autoshkolla · Kategoria B</p>
            <h2>Mirë se erdhe te Teoria</h2>
            <p className="onb-lede">
              Gjithçka që të duhet për të kaluar provimin teorik, në shqip dhe me pyetjet zyrtare.
            </p>
            <ul className="onb-points">
              <li>
                <GraduationCap size={18} strokeWidth={1.7} /> Mëso teorinë temë pas teme
              </li>
              <li>
                <Signpost size={18} strokeWidth={1.7} /> Njihi të gjitha sinjalet
              </li>
              <li>
                <ClipboardList size={18} strokeWidth={1.7} /> Simulo provimin real
              </li>
            </ul>

            <div className="onb-goal">
              <span>Objektivi ditor: sa pyetje në ditë?</span>
              <div className="set-choices">
                {GOALS.map((g) => (
                  <button
                    key={g}
                    className={'set-choice' + (goal === g ? ' on' : '')}
                    onClick={() => setGoal(g)}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>

            <button className="btn btn-primary onb-start" onClick={finish}>
              Fillo <ArrowRight size={17} />
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
