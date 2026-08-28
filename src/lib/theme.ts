export type Theme = 'light' | 'dark' | 'system'

/** Resolve a theme choice to the concrete palette and write it to <html>. */
export function applyTheme(theme: Theme) {
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
  const dark = theme === 'dark' || (theme === 'system' && prefersDark)
  document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light')
}

/** Keep the palette in sync with the OS when the user is on "system". */
export function initThemeWatcher() {
  const mq = window.matchMedia('(prefers-color-scheme: dark)')
  const onChange = () => {
    // Re-read the persisted choice; only react while it is "system".
    try {
      const raw = localStorage.getItem('autoshkolla-progress')
      const t = raw ? (JSON.parse(raw).state || {}).theme : 'system'
      if (!t || t === 'system') applyTheme('system')
    } catch {
      applyTheme('system')
    }
  }
  mq.addEventListener('change', onChange)
}
