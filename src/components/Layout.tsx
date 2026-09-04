import { Suspense, useEffect } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { motion, MotionConfig } from 'framer-motion'
import { PageLoader } from './PageLoader'
import { Onboarding } from './Onboarding'
import { AchievementToast } from './AchievementToast'
import { useProgress } from '../lib/store'
import {
  House,
  GraduationCap,
  Signpost,
  Lightbulb,
  ClipboardList,
  LineChart,
  Search as SearchIcon,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { ThemeToggle } from './ThemeToggle'

interface NavItem {
  to: string
  label: string
  icon: LucideIcon
  end?: boolean
}

const NAV: NavItem[] = [
  { to: '/', label: 'Kryefaqja', icon: House, end: true },
  { to: '/meso', label: 'Mëso', icon: GraduationCap },
  { to: '/sinjalet', label: 'Sinjalet', icon: Signpost },
  { to: '/truket', label: 'Truket', icon: Lightbulb },
  { to: '/teste', label: 'Teste', icon: ClipboardList },
  { to: '/progresi', label: 'Progresi', icon: LineChart },
]

function Brand() {
  return (
    <NavLink to="/" className="brand" aria-label="Teoria, ballina">
      <svg width="30" height="30" viewBox="0 0 32 32" aria-hidden>
        <path
          d="M16 3.5 L27.5 27 H4.5 Z"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <circle cx="16" cy="20.5" r="2.2" fill="var(--accent)" />
        <rect x="15" y="10.5" width="2" height="6" rx="1" fill="var(--accent)" />
      </svg>
      <span className="brand-word">
        Teoria<span className="brand-sub">Kategoria B</span>
      </span>
    </NavLink>
  )
}

export function Layout() {
  const { pathname } = useLocation()
  const motionOn = useProgress((s) => s.motionOn)

  useEffect(() => {
    document.documentElement.dataset.motion = motionOn ? '' : 'off'
  }, [motionOn])

  // Every route change should start at the top, not wherever the last page was
  // scrolled. Jump instantly (html has scroll-behavior: smooth for in-page links).
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname])

  return (
    <MotionConfig reducedMotion={motionOn ? 'never' : 'always'}>
      <div className="app-shell">
      <header className="topbar">
        <div className="wrap topbar-inner">
          <Brand />
          <nav className="desk-nav" aria-label="Menuja kryesore">
            {NAV.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                end={n.end}
                className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}
              >
                {n.label}
              </NavLink>
            ))}
          </nav>
          <div className="topbar-actions">
            <NavLink to="/kerko" className="icon-btn" aria-label="Kërko">
              <SearchIcon size={18} strokeWidth={1.9} />
            </NavLink>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <motion.main
        key={pathname}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
        className="page"
      >
        <Suspense fallback={<PageLoader />}>
          <Outlet />
        </Suspense>
      </motion.main>

      <nav className="tabbar" aria-label="Menuja kryesore">
        {NAV.map((n) => {
          const Icon = n.icon
          return (
            <NavLink
              key={n.to}
              to={n.to}
              end={n.end}
              className={({ isActive }) => 'tab' + (isActive ? ' active' : '')}
            >
              <Icon size={21} strokeWidth={1.75} />
              <span>{n.label}</span>
            </NavLink>
          )
        })}
      </nav>

      <Onboarding />
      <AchievementToast />
      </div>
    </MotionConfig>
  )
}
