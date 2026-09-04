import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Search as SearchIcon, Check, X } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { SignImage } from '../components/SignImage'
import { QUESTIONS } from '../lib/questions'
import { SIGNS } from '../data/signs'
import { useExplanations } from '../lib/useExplanations'

export function Search() {
  const [query, setQuery] = useState('')
  const explanations = useExplanations()
  const q = query.trim().toLowerCase()

  const results = useMemo(() => {
    if (q.length < 2) return { signs: [], questions: [] }
    const signs = SIGNS.filter(
      (s) => s.name.toLowerCase().includes(q) || s.meaning.toLowerCase().includes(q),
    ).slice(0, 12)
    const questions = QUESTIONS.filter((qq) => qq.text.toLowerCase().includes(q)).slice(0, 40)
    return { signs, questions }
  }, [q])

  const total = results.signs.length + results.questions.length

  return (
    <div className="wrap">
      <Reveal>
        <header className="page-head">
          <p className="eyebrow">Kërko</p>
          <h1>Gjej pyetje dhe sinjale</h1>
        </header>
      </Reveal>

      <div className="search big">
        <SearchIcon size={18} strokeWidth={1.8} />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Shkruaj një fjalë, p.sh. shpejtësi, ndalim, alkool…"
          aria-label="Kërko"
          autoFocus
        />
        {query && (
          <button className="search-clear" onClick={() => setQuery('')} aria-label="Pastro">
            <X size={16} />
          </button>
        )}
      </div>

      {q.length >= 2 && (
        <p className="search-count">
          {total > 0 ? `${total} rezultate` : 'Asnjë rezultat'}
        </p>
      )}

      {results.signs.length > 0 && (
        <section className="search-section">
          <h2>Sinjale</h2>
          <div className="search-signs">
            {results.signs.map((s) => (
              <div key={s.id} className="search-sign">
                <div className="ss-thumb">
                  <SignImage sign={s} />
                </div>
                <div className="ss-body">
                  <h3>{s.name}</h3>
                  <p>{s.meaning}</p>
                </div>
              </div>
            ))}
          </div>
          <Link to="/sinjalet" className="link-underline search-more">
            Shiko të gjitha sinjalet
          </Link>
        </section>
      )}

      {results.questions.length > 0 && (
        <section className="search-section">
          <h2>Pyetje</h2>
          <div className="search-questions">
            {results.questions.map((qq) => (
              <div key={qq.nr} className="search-q card">
                <p className="sq-text">{qq.text}</p>
                <div className="sq-foot">
                  <span className={'sq-answer ' + (qq.answer ? 'ok' : 'no')}>
                    {qq.answer ? <Check size={14} strokeWidth={2.5} /> : <X size={14} strokeWidth={2.5} />}
                    {qq.answer ? 'Saktë' : 'Gabim'}
                  </span>
                  {explanations[String(qq.nr)] && <span className="sq-exp">{explanations[String(qq.nr)]}</span>}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {q.length < 2 && (
        <p className="search-hint">Shkruaj të paktën 2 shkronja për të kërkuar.</p>
      )}
    </div>
  )
}
