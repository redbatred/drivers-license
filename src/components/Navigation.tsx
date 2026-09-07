import { Link, useLocation } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { House, GraduationCap, Signpost, ClipboardList, LineChart } from 'lucide-react'
import { useProgress } from '../lib/store'

const destinations = [
  { to: '/', label: 'Kryefaqja', icon: House, roots: ['/'] },
  { to: '/meso', label: 'Mëso', icon: GraduationCap, roots: ['/meso', '/truket', '/fjalori', '/kroskoti'] },
  { to: '/sinjalet', label: 'Sinjalet', icon: Signpost, roots: ['/sinjalet'] },
  { to: '/teste', label: 'Teste', icon: ClipboardList, roots: ['/teste', '/provim'] },
  { to: '/progresi', label: 'Progresi', icon: LineChart, roots: ['/progresi'] },
]

export function Navigation({ mobile = false }: { mobile?: boolean }) {
  const { pathname } = useLocation()
  const motionOn = useProgress((s) => s.motionOn)
  const reduced = useReducedMotion() || !motionOn

  return (
    <nav className={mobile ? 'tabbar' : 'desk-nav'} aria-label={mobile ? 'Menuja në telefon' : 'Menuja kryesore'}>
      {destinations.map(({ to, label, icon: Icon, roots }) => {
        const active = roots.some((root) => root === '/' ? pathname === root : pathname === root || pathname.startsWith(root + '/'))
        return (
          <Link key={to} to={to} className={(mobile ? 'tab' : 'nav-link') + (active ? ' active' : '')} aria-current={active ? 'page' : undefined}>
            {mobile && active && <motion.span className="tab-marker" layoutId="mobile-navigation" transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 36 }} />}
            {mobile && <Icon size={22} strokeWidth={active ? 2 : 1.7} aria-hidden="true" />}
            <span>{label}</span>
          </Link>
        )
      })}
    </nav>
  )
}
