// The ten official exam themes ("Temat") from the DPSHTRR category-B syllabus.
// Order and titles follow the official manual table of contents.

export interface Topic {
  id: string
  nr: number
  title: string
  short: string
  blurb: string
  icon: string // lucide-react icon name, resolved in the UI layer
}

export const TOPICS: Topic[] = [
  {
    id: 'parime',
    nr: 1,
    title: 'Parime të përgjithshme',
    short: 'Parimet',
    blurb:
      'Kujdesi për këmbësorët dhe përdoruesit e dobët, pjesët e rrugës, llojet e mjeteve dhe kufijtë e shpejtësisë.',
    icon: 'Compass',
  },
  {
    id: 'sinjalet',
    nr: 2,
    title: 'Sinjalet rrugore',
    short: 'Sinjalet',
    blurb:
      'Sinjalet e rrezikut, ndalimit, detyrimit dhe përparësisë, sinjalizimi horizontal, semafori dhe polici i trafikut.',
    icon: 'Signpost',
  },
  {
    id: 'qarkullimi',
    nr: 3,
    title: 'Rreziku dhe qarkullimi',
    short: 'Qarkullimi',
    blurb: 'Rreziku në trafik, manovrat themelore dhe sjellja e drejtë në rrugë.',
    icon: 'Route',
  },
  {
    id: 'perparesia',
    nr: 4,
    title: 'Përparësia në kryqëzime',
    short: 'Përparësia',
    blurb:
      'Pozicioni në karrexhatë dhe rregullat se kush kalon i pari në kryqëzime dhe rrethrrotullime.',
    icon: 'Milestone',
  },
  {
    id: 'rregulla',
    nr: 5,
    title: 'Rregulla të tjera',
    short: 'Rregullat',
    blurb:
      'Parakalimi, ndalimi dhe qëndrimi, transporti i personave e mallrave, rimorkiot dhe tërheqja.',
    icon: 'ListChecks',
  },
  {
    id: 'distanca',
    nr: 6,
    title: 'Distanca dhe rreziqet',
    short: 'Distanca',
    blurb:
      'Distanca e sigurisë, hapësira e frenimit, moti i vështirë, mjetet e mëdha dhe këndet e verbra.',
    icon: 'Ruler',
  },
  {
    id: 'siguria',
    nr: 7,
    title: 'Siguria dhe ndihma e parë',
    short: 'Siguria',
    blurb:
      'Alkooli, droga, lodhja, shpërqendrimi, rripi e mbrojtja pasive dhe dhënia e ndihmës së parë.',
    icon: 'HeartPulse',
  },
  {
    id: 'mjedisi',
    nr: 8,
    title: 'Karburanti dhe mjedisi',
    short: 'Mjedisi',
    blurb: 'Kufizimi i konsumit të karburantit, ndotja e ajrit dhe ndotja akustike.',
    icon: 'Leaf',
  },
  {
    id: 'mjeti',
    nr: 9,
    title: 'Mjeti dhe pjesët',
    short: 'Mjeti',
    blurb:
      'Motori, transmisioni, drejtimi, frenat, sistemet elektrike, gomat dhe pajisjet e mjetit.',
    icon: 'Cog',
  },
  {
    id: 'dokumentet',
    nr: 10,
    title: 'Dokumentet dhe ligji',
    short: 'Dokumentet',
    blurb:
      'Leja e drejtimit dhe e qarkullimit, kontrolli teknik, sigurimi i detyrueshëm dhe detyrimet ligjore.',
    icon: 'FileText',
  },
]

export const TOPIC_BY_ID: Record<string, Topic> = Object.fromEntries(
  TOPICS.map((t) => [t.id, t]),
)
