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
  {
    id: 'ngjyrat-treguese',
    tag: 'Sinjalet',
    title: 'Ngjyra tregon llojin e rrugës',
    tip: 'Jeshile = autostradë, blu = jashtë qytetit, e bardhë = qytet.',
    detail:
      'Te sinjalet treguese, ngjyra e sfondit tregon llojin e rrugës: jeshile për autostradën, blu për rrugët interurbane, e bardhë për rrugët brenda qytetit dhe kafe për vendet turistike.',
    lesson: 'sinjalet-hyrje',
  },
  {
    id: 'radha-kalimit',
    tag: 'Përparësia',
    title: 'Radha e kalimit',
    tip: 'Emergjenca → tren e tramvaj → semafor e polic → djathtas.',
    detail:
      'Kur ke dyshime se kush kalon i pari: fillimisht mjetet e emergjencës, pastaj treni dhe tramvaji, pastaj vlen semafori ose polici, dhe në fund rregulli i së djathtës.',
    lesson: 'kryqezimi',
  },
  {
    id: 'polici-semafori',
    tag: 'Përparësia',
    title: 'Polici mbi semaforin',
    tip: 'Krahë nga ti = ndalo; krahë anash = kalo; krah lart = kujdes.',
    detail:
      'Polici i trafikut mbizotëron mbi semaforin dhe sinjalet. Kur të tregon shpinën ose gjoksin duhet të ndalosh; kur je anash krahëve mund të kalosh; krahu i ngritur lart do të thotë kujdes, si drita e verdhë.',
    lesson: 'kryqezimi',
  },
  {
    id: 'tejkalimi',
    tag: 'Rregullat',
    title: 'Parakalo vetëm majtas',
    tip: 'Parakalimi bëhet nga e majta, kurrë në kthesa, kurrize a kryqëzime.',
    detail:
      'Parakalimi kryhet nga e majta dhe ndalohet kur dukshmëria është e kufizuar: në kthesa, në kurrize, në kryqëzime, në kalime në nivel dhe kur vija në mes është e vazhduar.',
    lesson: 'parakalimi',
  },
  {
    id: 'parkimi',
    tag: 'Rregullat',
    title: 'Pushim ndryshon nga qëndrim',
    tip: 'Ndalim pushimi: mos parko. Ndalim qëndrimi: as mos u ndal.',
    detail:
      'Te "Ndalim pushimi" nuk mund të parkosh, por një ndalesë e shkurtër lejohet. Te "Ndalim qëndrimi" nuk lejohet as ndalesa e shkurtër, përveç rasteve të detyruara nga trafiku.',
    lesson: 'parakalimi',
  },
  {
    id: 'autostrada',
    tag: 'Rregullat',
    title: 'Në autostradë kurrë mbrapa',
    tip: 'Nuk ndalon, nuk kthehesh, nuk ecën mbrapsht.',
    detail:
      'Në autostradë ndalohet të ndalosh, të kthehesh ose të ecësh mbrapsht. Korsia e emergjencës përdoret vetëm në rast avarie, dhe dritat e shkurtra mbahen ndezur gjithmonë.',
    lesson: 'autostrada',
  },
  {
    id: 'semafori-fikur',
    tag: 'Përparësia',
    title: 'Semafori i fikur',
    tip: 'Drita e verdhë pulson: kalo me kujdes, përparësi nga djathta.',
    detail:
      'Kur semafori nuk punon ose tregon dritë të verdhë që pulson, kryqëzimi kthehet në të parregulluar: lëviz me kujdes dhe jepi përparësi mjetit që vjen nga e djathta.',
    lesson: 'kryqezimi',
  },
  {
    id: 'mjegulla',
    tag: 'Rregullat',
    title: 'Feneri i pasëm vetëm nën 50 m',
    tip: 'Feneri i pasëm i mjegullës ndizet vetëm kur dukshmëria bie nën 50 m.',
    detail:
      'Feneri i pasëm i mjegullës verbon mjetet pas teje, prandaj përdoret vetëm kur dukshmëria është shumë e ulët, nën 50 metra. Fike sapo moti përmirësohet.',
    lesson: 'dritat-rripi',
  },
  {
    id: 'mosha-b',
    tag: 'Ligji',
    title: 'Kategoria B në 18 vjeç',
    tip: 'B-ja merret në 18 vjeç; fillimisht teoria, pastaj praktika.',
    detail:
      'Mosha minimale për kategorinë B është 18 vjeç. Duhet një certifikatë mjekësore dhe kalohet fillimisht provimi teorik e më pas ai praktik.',
    lesson: 'provimi',
  },
  {
    id: 'gomat-dimer',
    tag: 'Mjeti',
    title: 'Nën 7°C, goma dimërore',
    tip: 'Në të ftohtë gomat dimërore mbajnë më mirë; zinxhirë kur e kërkon sinjali.',
    detail:
      'Në temperatura nën 7°C gomat dimërore kanë kapje shumë më të mirë. Kur sinjali blu e kërkon, vendosja e zinxhirëve të borës bëhet e detyrueshme.',
    lesson: 'mjeti',
  },
]

export const TRUK_TAGS = Array.from(new Set(TRUKET.map((t) => t.tag)))
