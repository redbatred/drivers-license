import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Lightbulb, ArrowRight } from 'lucide-react'
import { Reveal, stagger, item } from '../components/Reveal'
import { TRUKET, TRUK_TAGS } from '../data/truket'

export function Tricks() {
  const [tag, setTag] = useState<string>('all')
  const list = tag === 'all' ? TRUKET : TRUKET.filter((t) => t.tag === tag)

  return (
    <div className="wrap">
      <Reveal>
        <header className="page-head">
          <p className="eyebrow">Truket</p>
          <h1>Mënyra të thjeshta për t’i mbajtur mend</h1>
          <p className="lede">
            Numrat dhe rregullat që ngatërrohen më shpesh, të kthyera në fjali të shkurtra që
            nuk harrohen.
          </p>
        </header>
      </Reveal>

      <div className="chips">
        <button className={'chip' + (tag === 'all' ? ' on' : '')} onClick={() => setTag('all')}>
          Të gjitha
        </button>
        {TRUK_TAGS.map((t) => (
          <button key={t} className={'chip' + (tag === t ? ' on' : '')} onClick={() => setTag(t)}>
            {t}
          </button>
        ))}
      </div>

      <motion.div className="truk-grid" variants={stagger} initial="hidden" animate="show">
        {list.map((t) => (
          <motion.article key={t.id} className="truk-card" variants={item}>
            <div className="truk-card-top">
              <Lightbulb size={18} strokeWidth={1.7} />
              <span className="eyebrow">{t.tag}</span>
            </div>
            <h3>{t.title}</h3>
            <p className="truk-tip">{t.tip}</p>
            <p className="truk-detail">{t.detail}</p>
            {t.lesson && (
              <Link to={`/meso/${t.lesson}`} className="truk-more link-underline">
                Shiko mësimin <ArrowRight size={15} />
              </Link>
            )}
          </motion.article>
        ))}
      </motion.div>
    </div>
  )
}
