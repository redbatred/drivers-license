import { useEffect, useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Layers, Check, X } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { SignImage } from '../components/SignImage'
import { Flashcards } from '../components/Flashcards'
import { SIGNS, SIGN_CATEGORIES, type SignCat, type Sign } from '../data/signs'
import { useProgress } from '../lib/store'

type Filter = 'all' | SignCat

export function Signs() {
  const [filter, setFilter] = useState<Filter>('all')
  const [query, setQuery] = useState('')
  const [cards, setCards] = useState(false)
  const [detail, setDetail] = useState<Sign | null>(null)
  const learned = useProgress((s) => s.learnedSigns)
  const toggleSign = useProgress((s) => s.toggleSign)
  const detailCat = detail ? SIGN_CATEGORIES.find((c) => c.id === detail.cat) : null

  // Close the sign modal with Escape.
  useEffect(() => {
    if (!detail) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDetail(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [detail])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return SIGNS.filter((s) => {
      if (filter !== 'all' && s.cat !== filter) return false
      if (q && !(`${s.name} ${s.meaning}`.toLowerCase().includes(q) || String(s.nr) === q))
        return false
      return true
    })
  }, [filter, query])

  if (cards)
    return (
      <div className="wrap">
        <Flashcards signs={filtered} onExit={() => setCards(false)} />
      </div>
    )

  const activeCat = SIGN_CATEGORIES.find((c) => c.id === filter)

  return (
    <div className="wrap">
      <Reveal>
        <header className="page-head">
          <p className="eyebrow">Sinjalet</p>
          <h1>Njihi sinjalet rrugore</h1>
          <p className="lede">
            Filtroji sipas llojit ose kërkoji me emër. Kur je gati, mësoji me karta dhe shëno
            ato që i di.
          </p>
        </header>
      </Reveal>

      <div className="signs-toolbar">
        <div className="search">
          <Search size={17} strokeWidth={1.8} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Kërko sinjal…"
            aria-label="Kërko sinjal"
          />
        </div>
        <button className="btn btn-primary cards-btn" onClick={() => setCards(true)}>
          <Layers size={17} /> Mëso me karta
        </button>
      </div>

      <div className="chips" role="tablist" aria-label="Lloji i sinjalit">
        <button
          className={'chip' + (filter === 'all' ? ' on' : '')}
          onClick={() => setFilter('all')}
        >
          Të gjitha
        </button>
        {SIGN_CATEGORIES.map((c) => (
          <button
            key={c.id}
            className={'chip' + (filter === c.id ? ' on' : '')}
            onClick={() => setFilter(c.id)}
          >
            {c.label}
          </button>
        ))}
      </div>

      {activeCat && (
        <p className="cat-note">
          <b>{activeCat.shape}.</b> {activeCat.note}
        </p>
      )}

      <motion.div layout className="signs-grid">
        {filtered.map((s) => {
          const isLearned = learned.includes(s.id)
          return (
            <motion.button
              key={s.id}
              layout
              type="button"
              onClick={() => setDetail(s)}
              className={'sign-card' + (isLearned ? ' learned' : '')}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <div className="sign-thumb">
                <SignImage sign={s} />
                {isLearned && (
                  <span className="sign-tick">
                    <Check size={13} strokeWidth={3} />
                  </span>
                )}
              </div>
              <div className="sign-meta">
                <h3>{s.name}</h3>
                <p>{s.meaning}</p>
              </div>
            </motion.button>
          )
        })}
      </motion.div>

      {filtered.length === 0 && <p className="empty">Asnjë sinjal nuk përputhet me kërkimin.</p>}

      <p className="signs-credits">
        Imazhet e sinjaleve vijnë nga{' '}
        <a
          href="https://commons.wikimedia.org/wiki/Category:SVG_road_signs_in_Italy"
          target="_blank"
          rel="noreferrer"
          className="link-underline"
        >
          Wikimedia Commons
        </a>
        , në Public Domain dhe CC BY-SA. Faleminderit autorëve përkatës.
      </p>

      <AnimatePresence>
        {detail && (
          <motion.div
            className="modal-backdrop"
            onClick={() => setDetail(null)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="sign-modal card"
              role="dialog"
              aria-modal="true"
              aria-label={detail.name}
              onClick={(e) => e.stopPropagation()}
              initial={{ scale: 0.94, opacity: 0, y: 10 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 26 }}
            >
              <button className="modal-close" onClick={() => setDetail(null)} aria-label="Mbyll">
                <X size={18} />
              </button>
              <div className="sign-modal-img">
                <SignImage sign={detail} />
              </div>
              {detailCat && <span className="eyebrow">{detailCat.label}</span>}
              <h2>{detail.name}</h2>
              <p className="sign-modal-meaning">{detail.meaning}</p>
              {detailCat && <p className="sign-modal-note">{detailCat.shape}. {detailCat.note}</p>}
              <button
                className={'btn ' + (learned.includes(detail.id) ? 'btn-ghost' : 'btn-primary')}
                onClick={() => toggleSign(detail.id)}
              >
                {learned.includes(detail.id) ? (
                  <>
                    <Check size={16} /> E mësuar
                  </>
                ) : (
                  'Shëno si të mësuar'
                )}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
