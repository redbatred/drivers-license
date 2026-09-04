import { Link } from 'react-router-dom'
import { ArrowLeft, Trash2, Check } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { useProgress } from '../lib/store'

function Toggle({ on, onChange, label }: { on: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      className={'toggle' + (on ? ' on' : '')}
      onClick={() => onChange(!on)}
    >
      <span className="toggle-label">{label}</span>
      <span className="toggle-track">
        <span className="toggle-knob" />
      </span>
    </button>
  )
}

const GOALS = [10, 20, 30, 40]
const THEMES: { id: 'system' | 'light' | 'dark'; label: string }[] = [
  { id: 'system', label: 'Sistemi' },
  { id: 'light', label: 'E ndritshme' },
  { id: 'dark', label: 'E errët' },
]

export function Settings() {
  const {
    dailyGoal,
    setDailyGoal,
    motionOn,
    setMotion,
    ttsOn,
    setTts,
    theme,
    setTheme,
    resetProgress,
  } = useProgress()

  return (
    <div className="wrap reading">
      <Reveal>
        <Link to="/progresi" className="back-link">
          <ArrowLeft size={16} /> Progresi
        </Link>
        <header className="page-head">
          <p className="eyebrow">Cilësimet</p>
          <h1>Rregullo aplikacionin</h1>
        </header>

        <section className="set-group">
          <h2>Objektivi ditor</h2>
          <p className="set-note">Sa pyetje dëshiron t’i përgjigjesh çate ditë.</p>
          <div className="set-choices">
            {GOALS.map((g) => (
              <button
                key={g}
                className={'set-choice' + (dailyGoal === g ? ' on' : '')}
                onClick={() => setDailyGoal(g)}
              >
                {g}
              </button>
            ))}
          </div>
        </section>

        <section className="set-group">
          <h2>Pamja</h2>
          <div className="set-choices">
            {THEMES.map((t) => (
              <button
                key={t.id}
                className={'set-choice' + (theme === t.id ? ' on' : '')}
                onClick={() => setTheme(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>
        </section>

        <section className="set-group">
          <h2>Sjellja</h2>
          <div className="set-toggles">
            <Toggle on={motionOn} onChange={setMotion} label="Animacionet" />
            <Toggle on={ttsOn} onChange={setTts} label="Butoni i dëgjimit (zëri)" />
          </div>
        </section>

        <section className="set-group">
          <h2>Të dhënat</h2>
          <button
            className="reset-btn"
            onClick={() => {
              if (confirm('Të fshihet i gjithë progresi? Cilësimet ruhen.')) resetProgress()
            }}
          >
            <Trash2 size={15} /> Fshi progresin
          </button>
        </section>

        <p className="disclaimer">
          <Check size={13} style={{ verticalAlign: 'middle' }} /> Të dhënat ruhen vetëm në
          pajisjen tënde.
        </p>
      </Reveal>
    </div>
  )
}
