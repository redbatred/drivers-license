// Clean top-down intersection diagrams for the priority lessons. The blue
// vehicle (badge 1) goes first; the grey vehicle (badge 2) waits.

const ROAD = '#a9afb8'
const CAR_WAIT = '#6b7280'

function Badge({ x, y, n, first }: { x: number; y: number; n: number; first: boolean }) {
  return (
    <g>
      <circle cx={x} cy={y} r="9" fill={first ? 'var(--accent)' : CAR_WAIT} stroke="#fff" strokeWidth="1.5" />
      <text x={x} y={y + 3.5} textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff">
        {n}
      </text>
    </g>
  )
}

const dashesH = (y: number) => (
  <line x1="0" y1={y} x2="200" y2={y} stroke="#fff" strokeWidth="2" strokeDasharray="9 9" opacity="0.65" />
)
const dashesV = (x: number) => (
  <line x1={x} y1="0" x2={x} y2="170" stroke="#fff" strokeWidth="2" strokeDasharray="9 9" opacity="0.65" />
)

function Crossroads() {
  return (
    <svg viewBox="0 0 200 170" className="road-svg" role="img" aria-label="Kryqëzim pa sinjale">
      <rect x="0" y="62" width="200" height="46" fill={ROAD} />
      <rect x="77" y="0" width="46" height="170" fill={ROAD} />
      {dashesH(85)}
      {dashesV(100)}
      {/* your car: bottom, going up, waits */}
      <rect x="86" y="116" width="26" height="36" rx="6" fill={CAR_WAIT} />
      <path d="M99 106 l8 12 h-16 Z" fill={CAR_WAIT} />
      <Badge x={99} y={150} n={2} first={false} />
      {/* car from the right: going left, has priority */}
      <rect x="150" y="70" width="36" height="26" rx="6" fill="var(--accent)" />
      <path d="M140 83 l12 -8 v16 Z" fill="var(--accent)" />
      <Badge x={182} y={83} n={1} first />
    </svg>
  )
}

function GiveWay() {
  return (
    <svg viewBox="0 0 200 170" className="road-svg" role="img" aria-label="Jep përparësi">
      <rect x="0" y="62" width="200" height="46" fill={ROAD} />
      <rect x="77" y="108" width="46" height="62" fill={ROAD} />
      {dashesH(85)}
      {/* give-way triangle marking */}
      <path d="M84 110 l16 0 l-8 12 Z" fill="#fff" opacity="0.85" />
      {/* car on main road, priority */}
      <rect x="30" y="70" width="36" height="26" rx="6" fill="var(--accent)" />
      <path d="M76 83 l-12 -8 v16 Z" fill="var(--accent)" />
      <Badge x={30} y={83} n={1} first />
      {/* your car from the side road, waits */}
      <rect x="86" y="126" width="26" height="34" rx="6" fill={CAR_WAIT} />
      <path d="M99 116 l8 12 h-16 Z" fill={CAR_WAIT} />
      <Badge x={99} y={158} n={2} first={false} />
    </svg>
  )
}

function Roundabout() {
  return (
    <svg viewBox="0 0 200 170" className="road-svg" role="img" aria-label="Rrethrrotullim">
      <rect x="0" y="62" width="200" height="46" fill={ROAD} />
      <rect x="77" y="0" width="46" height="170" fill={ROAD} />
      <circle cx="100" cy="85" r="42" fill={ROAD} />
      <circle cx="100" cy="85" r="20" fill="var(--surface)" stroke="#fff" strokeWidth="2" opacity="0.9" />
      {/* car already inside the roundabout, priority */}
      <rect x="70" y="72" width="32" height="24" rx="6" fill="var(--accent)" />
      <Badge x={70} y={84} n={1} first />
      {/* your car entering from bottom, waits */}
      <rect x="86" y="132" width="26" height="34" rx="6" fill={CAR_WAIT} />
      <path d="M99 122 l8 12 h-16 Z" fill={CAR_WAIT} />
      <Badge x={99} y={162} n={2} first={false} />
    </svg>
  )
}

const SCENARIOS: Record<string, () => JSX.Element> = {
  kryqezim: Crossroads,
  'jep-perparesi': GiveWay,
  rrethrrotullim: Roundabout,
}

export function RoadDiagram({ scenario, caption }: { scenario: string; caption?: string }) {
  const Cmp = SCENARIOS[scenario]
  if (!Cmp) return null
  return (
    <figure className="road-diagram">
      <Cmp />
      <figcaption>
        <span className="rd-legend">
          <span className="rd-dot first" /> Kalon i pari
          <span className="rd-dot wait" /> Pret
        </span>
        {caption && <span className="rd-caption">{caption}</span>}
      </figcaption>
    </figure>
  )
}
