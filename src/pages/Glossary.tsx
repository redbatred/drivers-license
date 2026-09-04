import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Search as SearchIcon } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { GLOSSARY } from '../data/glossary'

export function Glossary() {
  const [query, setQuery] = useState('')
  const q = query.trim().toLowerCase()

  const list = useMemo(() => {
    const filtered = q
      ? GLOSSARY.filter((t) => t.term.toLowerCase().includes(q) || t.def.toLowerCase().includes(q))
      : GLOSSARY
    return [...filtered].sort((a, b) => a.term.localeCompare(b.term, 'sq'))
  }, [q])

  return (
    <div className="wrap reading">
      <Reveal>
        <Link to="/meso" className="back-link">
          <ArrowLeft size={16} /> Mëso
        </Link>
        <header className="page-head">
          <p className="eyebrow">Fjalori</p>
          <h1>Fjalët që përdoren në provim</h1>
          <p className="lede">Kuptimi i thjeshtë i termave që dalin më shpesh.</p>
        </header>

        <div className="search big">
          <SearchIcon size={18} strokeWidth={1.8} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Kërko një fjalë…"
            aria-label="Kërko term"
          />
        </div>

        <dl className="glossary">
          {list.map((t) => (
            <div key={t.term} className="gloss-item">
              <dt>{t.term}</dt>
              <dd>{t.def}</dd>
            </div>
          ))}
        </dl>
        {list.length === 0 && <p className="empty">Asnjë term nuk përputhet.</p>}
      </Reveal>
    </div>
  )
}
