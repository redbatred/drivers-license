import { Sun, Moon } from 'lucide-react'
import { useProgress } from '../lib/store'

export function ThemeToggle() {
  const setTheme = useProgress((s) => s.setTheme)

  const toggle = () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark'
    setTheme(isDark ? 'light' : 'dark')
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Ndrysho pamjen e ndritshme ose të errët"
      className="theme-toggle"
    >
      <Sun size={18} strokeWidth={1.75} className="ic-sun" />
      <Moon size={18} strokeWidth={1.75} className="ic-moon" />
    </button>
  )
}
