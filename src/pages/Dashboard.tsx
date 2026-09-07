import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Info } from 'lucide-react'
import { Reveal, stagger, item } from '../components/Reveal'
import { DASH_LIGHTS, LIGHT_GROUPS, lightsByColor, type DashLight } from '../data/dashboard'
import { useDashImages } from '../lib/useDashImages'

const DOT: Record<string, string> = {
  red: '#c0392b',
  yellow: '#c98a1e',
  info: '#2f7a4f',
}

function Symbol({ light }: { light: DashLight }) {
  const map = useDashImages()
  const entry = map[light.id]
  return (
    <div className="dash-symbol">
      {entry?.file ? (
        <img src={`/${entry.file}`} alt={light.name} loading="lazy" />
      ) : (
        <span className="dash-dot" style={{ background: DOT[light.color] }} aria-hidden />
      )}
    </div>
  )
}

export function Dashboard() {
  return (
    <div className="wrap">
      <Reveal>
        <Link to="/meso" className="back-link">
          <ArrowLeft size={16} /> Mëso
        </Link>
        <header className="page-head">
          <p className="eyebrow">Ekstra</p>
          <h1>Simbolet e kroskotit</h1>
          <p className="lede">
            Dritat paralajmëruese në panelin e mjetit dhe çfarë tregojnë. Të dobishme për ta
            njohur makinën tënde.
          </p>
        </header>

        <div className="dash-notice">
          <Info size={18} strokeWidth={1.8} />
          <p>
            <b>Material plotësues në këtë faqe.</b> Nuk dalin në testet tona aktuale.
            Simulatori zyrtar i DPSHTRR përmban edhe pyetje për simbolet e kroskotit,
            ndaj mësoji dhe ushtrohu edhe te burimi zyrtar.
          </p>
        </div>
      </Reveal>

      {LIGHT_GROUPS.map((g) => (
        <section key={g.color} className="dash-group">
          <div className="dash-group-head">
            <span className="dash-swatch" style={{ background: DOT[g.color] }} aria-hidden />
            <div>
              <h2>{g.label}</h2>
              <p>{g.note}</p>
            </div>
          </div>
          <motion.div className="dash-grid" variants={stagger} initial="hidden" animate="show">
            {lightsByColor(g.color).map((l) => (
              <motion.article key={l.id} className="dash-card" variants={item}>
                <Symbol light={l} />
                <div className="dash-body">
                  <h3>{l.name}</h3>
                  <p>{l.meaning}</p>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </section>
      ))}

      <p className="disclaimer">
        {DASH_LIGHTS.length} simbole referuese. Ngjyrat e simboleve përputhen me ngjyrat reale të
        dritave në kroskot.
      </p>
      <p className="signs-credits">
        Ikonat e kroskotit vijnë nga{' '}
        <a
          href="https://commons.wikimedia.org/wiki/Category:Dashboard_warning_lights"
          target="_blank"
          rel="noreferrer"
          className="link-underline"
        >
          Wikimedia Commons
        </a>
        , në Public Domain, CC0 dhe CC BY-SA. Faleminderit autorëve përkatës.
      </p>
    </div>
  )
}
