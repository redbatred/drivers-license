import { useEffect, useMemo, useRef, useState } from 'react'
import * as Dialog from '@radix-ui/react-dialog'
import { Search, Layers, Check, X, ChevronDown, SlidersHorizontal } from 'lucide-react'
import { SignImage } from '../components/SignImage'
import { Flashcards } from '../components/Flashcards'
import { SIGNS, SIGN_CATEGORIES, type SignCat, type Sign } from '../data/signs'
import { useProgress } from '../lib/store'
import './Signs.css'

type Filter = 'all' | SignCat

export function Signs() {
  const [filter, setFilter] = useState<Filter>('all')
  const [query, setQuery] = useState('')
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [cards, setCards] = useState(false)
  const [detail, setDetail] = useState<Sign | null>(null)
  const opener = useRef<HTMLButtonElement | null>(null)
  const cardsButton = useRef<HTMLButtonElement | null>(null)
  const returningFromCards = useRef(false)
  const learned = useProgress((s) => s.learnedSigns)
  const toggleSign = useProgress((s) => s.toggleSign)
  const detailCat = detail ? SIGN_CATEGORIES.find((c) => c.id === detail.cat) : null
  const activeCat = SIGN_CATEGORIES.find((c) => c.id === filter)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return SIGNS.filter((s) => {
      if (filter !== 'all' && s.cat !== filter) return false
      return !q || `${s.name} ${s.meaning}`.toLowerCase().includes(q) || String(s.nr) === q
    })
  }, [filter, query])

  useEffect(() => {
    if (!cards && returningFromCards.current) {
      cardsButton.current?.focus()
      returningFromCards.current = false
    }
  }, [cards])

  function resetFilters() {
    setFilter('all')
    setQuery('')
  }

  if (cards) {
    return (
      <div className="wrap signs-page">
        <Flashcards signs={filtered} onExit={() => {
          returningFromCards.current = true
          setCards(false)
        }} />
      </div>
    )
  }

  return (
    <Dialog.Root open={detail !== null} onOpenChange={(open) => { if (!open) setDetail(null) }}>
      <div className="wrap signs-page">
        <header className="library-header">
          <h1>Sinjalet rrugore</h1>
          <p>Njihi me një vështrim. Hap një sinjal për kuptimin e tij.</p>
        </header>

        <div className="library-tools">
          <div className="library-search">
            <Search size={19} strokeWidth={1.8} aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Kërko me emër ose numër…"
              aria-label="Kërko sinjal"
              aria-controls="library-results"
            />
          </div>
          <button
            className="library-button library-filter-toggle"
            type="button"
            aria-expanded={filtersOpen}
            aria-controls="library-filters"
            onClick={() => setFiltersOpen((open) => !open)}
          >
            <SlidersHorizontal size={17} aria-hidden="true" />
            Filtrat{filter !== 'all' && ' (1)'}
            <ChevronDown size={16} className="library-chevron" aria-hidden="true" />
          </button>
        </div>

        <div id="library-filters" className="library-filters" hidden={!filtersOpen}>
          <div role="group" aria-label="Lloji i sinjalit" className="library-categories">
            <button className="library-button" type="button" aria-pressed={filter === 'all'} onClick={() => setFilter('all')}>
              Të gjitha
            </button>
            {SIGN_CATEGORIES.map((c) => (
              <button
                key={c.id}
                className="library-button"
                type="button"
                aria-pressed={filter === c.id}
                onClick={() => setFilter(c.id)}
              >
                {c.label}
              </button>
            ))}
          </div>
          {activeCat && <p className="library-category-note"><b>{activeCat.shape}.</b> {activeCat.note}</p>}
        </div>

        <div className="library-summary">
          <div>
            <p className="library-count" role="status" aria-atomic="true">
              {filtered.length} {filtered.length === 1 ? 'sinjal' : 'sinjale'}
            </p>
            {activeCat && <p className="library-selection">{activeCat.label}</p>}
          </div>
          <button
            ref={cardsButton}
            className="library-button library-primary"
            type="button"
            disabled={filtered.length === 0}
            onClick={() => setCards(true)}
          >
            <Layers size={17} aria-hidden="true" /> Mëso me karta
          </button>
        </div>

        <ul id="library-results" className="library-grid" aria-label="Biblioteka e sinjaleve">
          {filtered.map((s) => {
            const isLearned = learned.includes(s.id)
            return (
              <li key={s.id}>
                <button
                  type="button"
                  className="library-tile"
                  aria-label={s.name}
                  aria-describedby={isLearned ? `${s.id}-learned` : undefined}
                  aria-haspopup="dialog"
                  onClick={(event) => {
                    opener.current = event.currentTarget
                    setDetail(s)
                  }}
                >
                  <SignImage sign={s} className="library-artwork" />
                  <span className="library-tile-name">{s.name}</span>
                  <span className="library-tile-meta">
                    <span>Nr. {s.nr}</span>
                    {isLearned && (
                      <span id={`${s.id}-learned`} className="library-learned">
                        <Check size={14} aria-hidden="true" /> E mësuar
                      </span>
                    )}
                  </span>
                </button>
              </li>
            )
          })}
        </ul>

        {filtered.length === 0 && (
          <div className="library-empty">
            <p>Asnjë sinjal nuk përputhet me kërkimin.</p>
            <button className="library-button" type="button" onClick={resetFilters}>Pastro filtrat</button>
          </div>
        )}

        <p className="library-credits">
          Imazhet e sinjaleve vijnë nga{' '}
          <a href="https://commons.wikimedia.org/wiki/Category:SVG_road_signs_in_Italy" target="_blank" rel="noreferrer">
            Wikimedia Commons
          </a>
          , në Public Domain dhe CC BY-SA. Faleminderit autorëve përkatës.
        </p>
      </div>

      <Dialog.Portal>
        <Dialog.Overlay className="library-overlay" />
        {detail && (
          <Dialog.Content
            className="library-dialog"
            onCloseAutoFocus={(event) => {
              // A shared dialog has many tile openers; restore the actual clicked tile.
              event.preventDefault()
              opener.current?.focus({ preventScroll: true })
            }}
          >
            <Dialog.Close className="library-close" aria-label="Mbyll sinjalin">
              <X size={21} aria-hidden="true" />
            </Dialog.Close>
            <SignImage key={detail.id} sign={detail} className="library-detail-artwork" />
            <p className="library-detail-category">{detailCat?.label} · Nr. {detail.nr}</p>
            <Dialog.Title className="library-detail-title">{detail.name}</Dialog.Title>
            <Dialog.Description className="library-meaning">{detail.meaning}</Dialog.Description>
            {detailCat && <p className="library-detail-note">{detailCat.shape}. {detailCat.note}</p>}
            <button
              className={'library-button library-mark' + (learned.includes(detail.id) ? '' : ' library-primary')}
              type="button"
              aria-pressed={learned.includes(detail.id)}
              onClick={() => toggleSign(detail.id)}
            >
              {learned.includes(detail.id) ? <><Check size={17} aria-hidden="true" /> E mësuar</> : 'Shëno si të mësuar'}
            </button>
          </Dialog.Content>
        )}
      </Dialog.Portal>
    </Dialog.Root>
  )
}
