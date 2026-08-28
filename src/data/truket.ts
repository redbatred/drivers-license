// "Truket" - short, punchy memory aids for the facts people most often miss.
// Each links loosely to a topic so learners can jump to the full lesson.

export interface Truk {
  id: string
  tag: string
  title: string
  tip: string
  detail: string
  lesson?: string
}

export const TRUKET: Truk[] = [
  {
    id: 'format',
    tag: 'Provimi',
    title: '40 - 40 - 4',
    tip: '40 pyetje, 40 minuta, maksimumi 4 gabime.',
    detail:
      'Provimi teorik ka 40 pohime Saktë/Gabim dhe zgjat 40 minuta. Kalon me deri në 4 gabime; gabimi i pestë të rrëzon. Mbaje mend numrin: dyzet, dyzet, katër.',
    lesson: 'provimi',
  },
  {
    id: 'shpejtesia',
    tag: 'Shpejtësia',
    title: '40 · 80 · 90 · 130',
    tip: 'Qytet 40, dytësore 80, kryesore 90, autostradë 130.',
    detail:
      'Kufijtë maksimalë për kategorinë B: qendra e banuar 40, rrugë interurbane dytësore 80, interurbane kryesore 90, autostradë 130 km/h. Mëso shkallën sipas rendit rritës.',
    lesson: 'shpejtesia',
  },
  {
    id: 'format-sinjalesh',
    tag: 'Sinjalet',
    title: 'Forma tregon qëllimin',
    tip: 'Trekëndëshi paralajmëron, rrethi urdhëron, drejtkëndëshi informon.',
    detail:
      'Trekëndësh me buzë të kuqe = rrezik. Rreth me buzë të kuqe = ndalim. Rreth blu = detyrim. Drejtkëndësh = informacion. Nga forma dhe ngjyra e kupton kuptimin edhe pa e lexuar.',
    lesson: 'sinjalet-hyrje',
  },
  {
    id: 'perparesia',
    tag: 'Përparësia',
    title: 'Djathtas ka të drejtë',
    tip: 'Pa sinjale, kalon i pari ai që vjen nga e djathta.',
    detail:
      'Në një kryqëzim pa sinjale e pa semafor, jepi përparësi mjetit që të vjen nga e djathta. Në rrethrrotullim, përparësi ka ai që është brenda unazës.',
    lesson: 'perparesia',
  },
  {
    id: 'stop',
    tag: 'Përparësia',
    title: 'STOP do ndalim të plotë',
    tip: 'STOP: ndalo gjithmonë. Jep përparësi: mjafton të ngadalësosh.',
    detail:
      'Te sinjali STOP duhet të ndalosh plotësisht te vija, edhe kur rruga duket e lirë. Te "Jep përparësi" mjafton të ngadalësosh dhe të kalosh vetëm nëse nuk pengon të tjerët.',
    lesson: 'perparesia',
  },
  {
    id: 'alkooli',
    tag: 'Siguria',
    title: 'I ri në timon = zero në gotë',
    tip: 'Kufiri 0.5 g/l; për fillestarët dhe profesionistët toleranca është zero.',
    detail:
      'Mbi 0.5 g/l alkool në gjak je ligjërisht i dehur. Për drejtuesit fillestarë (nën 3 vjet patentë) dhe profesionistët, çdo sasi alkooli ndëshkohet, pra praktikisht zero.',
    lesson: 'alkooli-piket',
  },
  {
    id: 'emergjenca',
    tag: 'Ndihma',
    title: '112 · 127 · 129 · 128',
    tip: '112 i unifikuar, 127 ambulanca, 129 policia, 128 zjarrfikësja.',
    detail:
      'Në aksident thirr 112 (numri i unifikuar) ose 127 për ambulancën. 129 është Policia e Shtetit, 128 zjarrfikësja, 126 policia rrugore. Fillimisht siguro vendngjarjen.',
    lesson: 'ndihma-pare',
  },
  {
    id: 'piket',
    tag: 'Ligji',
    title: 'Fillon me 20 pikë',
    tip: 'Patenta nis me 20 pikë, deri 30; në 0 pikë kurs + provim.',
    detail:
      'Sistemi me pikë nis me 20 pikë dhe mund të shkojë deri në 30. Kundërvajtjet të heqin pikë; nëse mbetesh me 0, duhet të bësh kurs dhe provim rikualifikues.',
    lesson: 'dokumentet',
  },
  {
    id: 'dritat',
    tag: 'Rregullat',
    title: 'Jashtë qytetit, drita gjithmonë',
    tip: 'Dritat e shkurtra ndezur në autostradë e rrugë interurbane.',
    detail:
      'Dritat e shkurtra mbahen ndezur gjatë gjithë kohës në autostradë dhe në rrugët interurbane, si dhe gjithmonë për motoçikletat. Feneri i pasëm i mjegullës vetëm kur dukshmëria bie nën 50 m.',
    lesson: 'dritat-rripi',
  },
  {
    id: 'distanca',
    tag: 'Distanca',
    title: 'Sa më shpejt, aq më larg',
    tip: 'Rrit distancën me shpejtësinë; në shi ose akull dyfishoje.',
    detail:
      'Distanca e sigurisë duhet të të lejojë të ndalosh pa përplasje. Ajo rritet me shpejtësinë dhe duhet dyfishuar kur rruga është e lagësht, me akull ose me dukshmëri të dobët.',
    lesson: 'distanca',
  },
  {
    id: 'rripi',
    tag: 'Siguria',
    title: 'Rripi para dhe prapa',
    tip: 'Rripi është i detyrueshëm në të gjitha vendet.',
    detail:
      'Rripi i sigurimit vihet nga të gjithë, para dhe prapa. Fëmijët deri 3 vjeç duhet të kenë sistem mbajtës; fëmijët nën 1.50 m nuk udhëtojnë përpara, me përjashtimet e parashikuara.',
    lesson: 'dritat-rripi',
  },
  {
    id: 'goma',
    tag: 'Mjeti',
    title: 'Gomat: 1.6 mm minimum',
    tip: 'Trashësia minimale e profilit të gomës është 1.6 mm.',
    detail:
      'Kontrollo rregullisht presionin dhe trashësinë e gomave. Kufiri ligjor i profilit është 1.6 mm; nën këtë vlerë goma humbet kapjen, sidomos në rrugë të lagësht.',
    lesson: 'mjeti',
  },
]

export const TRUK_TAGS = Array.from(new Set(TRUKET.map((t) => t.tag)))
