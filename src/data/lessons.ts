// Lesson content for the "Mëso" section. Facts come from the researched
// Kodi Rrugor + DPSHTRR material. Where a figure is uncertain in the source
// it is written plainly and, if needed, flagged in `note`.

export interface Fact {
  label: string
  value: string
}

export interface LessonSection {
  heading?: string
  items: string[]
  truk?: string
  diagram?: string
}

export interface Lesson {
  id: string
  topicId: string
  title: string
  minutes: number
  intro: string
  facts?: Fact[]
  sections: LessonSection[]
  note?: string
}

export const LESSONS: Lesson[] = [
  {
    id: 'provimi',
    topicId: 'parime',
    title: 'Si zhvillohet provimi',
    minutes: 4,
    intro:
      'Provimi teorik për kategorinë B është i njëjtë për të gjithë: pohime që i vlerëson Saktë ose Gabim. Njihu me formatin para se të fillosh të mësosh.',
    facts: [
      { label: 'Pyetje', value: '40' },
      { label: 'Kohë', value: '40 min' },
      { label: 'Gabime të lejuara', value: 'deri 4' },
      { label: 'Mosha minimale', value: '18 vjeç' },
    ],
    sections: [
      {
        heading: 'Formati',
        items: [
          'Merr 40 pohime dhe për secilin zgjedh Saktë ose Gabim.',
          'Shumë pohime lidhen me një figurë, zakonisht një sinjal ose një skenë trafiku.',
          'Kalon nëse ke deri në 4 gabime. Me 5 gabime nuk kalon.',
          'Provimi është në shqip dhe zhvillohet në kompjuter pranë drejtorisë rajonale.',
        ],
        truk: 'Mbaje mend: 40 pyetje, 40 minuta, maksimumi 4 gabime.',
      },
      {
        heading: 'Rruga deri te patenta',
        items: [
          'Regjistrohesh në një autoshkollë të licencuar për kategorinë B.',
          'Kryen përgatitjen teorike dhe jep provimin teorik.',
          'Kryen orët praktike dhe jep provimin praktik.',
          'Të dyja provimet lejojnë deri në 5 tentativa, me të paktën 5 ditë ndërmjet tyre.',
        ],
      },
      {
        heading: 'Ditën e provimit',
        items: [
          'Merr me vete një dokument identifikimi të vlefshëm.',
          'Sigurohu që certifikata mjekësore të jetë brenda afatit.',
          'Paraqitu në kohë në drejtorinë rajonale të DPSHTRR ku je regjistruar.',
          'Provimi është në kompjuter; lexo me qetësi çdo pohim para se të përgjigjesh.',
        ],
      },
    ],
    note:
      'Informacioni zyrtar dhe simulatori gjenden te DPSHTRR: lejedrejtimi.dpshtrr.al. Rregullat dhe tarifat mund të përditësohen, ndaj verifikoji atje.',
  },
  {
    id: 'sinjalet-hyrje',
    topicId: 'sinjalet',
    title: 'Si t’i lexosh sinjalet',
    minutes: 5,
    intro:
      'Sinjalet janë pjesa më e madhe e provimit. Nuk ke nevojë t’i mësosh një nga një kur kupton logjikën e formës dhe ngjyrës.',
    sections: [
      {
        heading: 'Forma të thotë qëllimin',
        items: [
          'Trekëndësh me buzë të kuqe: sinjal rreziku, të paralajmëron.',
          'Rreth me buzë të kuqe: ndalim ose kufizim.',
          'Rreth blu: detyrim, diçka që duhet ta bësh.',
          'Drejtkëndësh: informacion, drejtim ose shërbim.',
          'Format e veçanta (trekëndësh përmbys, tetëkëndësh, romb) janë sinjale përparësie.',
        ],
        truk: 'Trekëndëshi paralajmëron, rrethi urdhëron, drejtkëndëshi informon.',
      },
      {
        heading: 'Ngjyra ndihmon',
        items: [
          'E kuqja shoqëron rrezikun dhe ndalimin.',
          'Blu shoqëron detyrimin dhe informacionin e dobishëm.',
          'Jeshile në sinjalet treguese do të thotë autostradë; blu rrugë interurbane; e bardhë rrugë urbane.',
        ],
      },
      {
        heading: 'Këshillë studimi',
        items: [
          'Hapi seksionin Sinjalet dhe përdor kartat për të njohur figurën me kuptimin.',
          'Përqendrohu te sinjalet e përparësisë dhe të ndalimit, sepse dalin shpesh.',
        ],
      },
    ],
  },
  {
    id: 'shpejtesia',
    topicId: 'parime',
    title: 'Kufijtë e shpejtësisë',
    minutes: 4,
    intro:
      'Kufijtë varen nga lloji i rrugës. Mësoji si një shkallë që rritet nga qyteti drejt autostradës.',
    facts: [
      { label: 'Qendër e banuar', value: '40 km/h' },
      { label: 'Interurbane dytësore', value: '80 km/h' },
      { label: 'Interurbane kryesore', value: '90 km/h' },
      { label: 'Autostradë', value: '130 km/h' },
    ],
    sections: [
      {
        heading: 'Rregulli bazë',
        items: [
          'Në qytet mban 40 km/h, po të mos tregojë ndryshe një sinjal.',
          'Jashtë qytetit, në rrugët dytësore e lokale kufiri është 80 km/h.',
          'Në rrugët interurbane kryesore lejohet deri 90 km/h.',
          'Në autostradë kufiri maksimal është 130 km/h.',
        ],
        truk: 'Shkalla: 40 → 80 → 90 → 130.',
      },
      {
        heading: 'Drejtuesit fillestarë',
        items: [
          'Në 3 vitet e para si drejtues ke kufizime shtesë të shpejtësisë dhe të fuqisë së mjetit.',
          'Në shi, borë ose dukshmëri të dobët ul shpejtësinë përtej kufirit të treguar.',
        ],
      },
      {
        heading: '130 është për autoveturën',
        items: [
          'Kufiri 130 km/h në autostradë vlen për autoveturat e kategorisë B.',
          'Vlera 110 km/h nuk është kufiri i autoveturave; mjetet e rënda, autobusët dhe mjetet me rimorkio kanë kufij të tyre më të ulët.',
          'Një sinjal i vendosur në rrugë e zëvendëson gjithmonë kufirin e përgjithshëm.',
        ],
        truk: 'Autovetura në autostradë: 130, jo 110.',
      },
    ],
    note:
      'Kufijtë e sakta për drejtuesit fillestarë (p.sh. në autostradë) mund të ndryshojnë sipas rregullores. Verifikoji te DPSHTRR para provimit.',
  },
  {
    id: 'perparesia',
    topicId: 'perparesia',
    title: 'Kush kalon i pari',
    minutes: 5,
    intro:
      'Përparësia vendos radhën e kalimit në kryqëzime. Fillo nga rregulli i përgjithshëm dhe pastaj shto sinjalet.',
    sections: [
      {
        heading: 'Rregulli i përgjithshëm',
        items: [
          'Kur nuk ka sinjale e as semafor, kalon i pari mjeti që vjen nga e djathta.',
          'Kur ekziston, sinjali ose semafori zëvendëson rregullin e djathtas.',
          'Polici i trafikut ka fjalën e fundit dhe mbizotëron mbi sinjalet e semaforin.',
        ],
        truk: 'Pa sinjale, djathtas ka të drejtë.',
        diagram: 'kryqezim',
      },
      {
        heading: 'Rrethrrotullimi',
        items: [
          'Përparësi ka mjeti që tashmë është brenda unazës.',
          'Hyr vetëm kur je i sigurt se nuk pengon mjetet që qarkullojnë.',
        ],
        diagram: 'rrethrrotullim',
      },
      {
        heading: 'Raste të veçanta',
        items: [
          'Mjetet e emergjencës me sirenë e dritë blu kanë përparësi ndaj të gjithëve; liro rrugën.',
          'Te STOP ndalon plotësisht; te "Jep përparësi" ngadalëson dhe kalon vetëm nëse është e lirë.',
          'Këmbësorët në vendkalim kanë përparësi.',
        ],
        diagram: 'jep-perparesi',
      },
    ],
  },
  {
    id: 'parakalimi',
    topicId: 'rregulla',
    title: 'Parakalimi, ndalimi dhe parkimi',
    minutes: 5,
    intro:
      'Manovrat e gabuara janë burim i shpeshtë rreziku. Ja ku lejohen dhe ku ndalohen.',
    sections: [
      {
        heading: 'Parakalimi',
        items: [
          'Parakalimi bëhet nga e majta.',
          'Ndalohet në kthesa, në kurrize, në kryqëzime dhe në kalime në nivel.',
          'Ndalohet kur dukshmëria është e kufizuar ose kur vija në mes është e vazhduar.',
          'Mos e fillo parakalimin nëse nuk ke hapësirë të mjaftueshme për ta përfunduar me siguri.',
        ],
      },
      {
        heading: 'Ndalimi dhe qëndrimi',
        items: [
          'Ndalim pushimi do të thotë të mos parkosh; qëndrimi i shkurtër mund të lejohet.',
          'Ndalim qëndrimi është më i rreptë: nuk lejohet as ndalesa e shkurtër.',
          'Mos parko në kryqëzime, në vendkalime këmbësorësh, mbi trotuar apo para hyrjeve.',
        ],
      },
    ],
  },
  {
    id: 'dritat-rripi',
    topicId: 'rregulla',
    title: 'Dritat, rripi dhe mbrojtja',
    minutes: 4,
    intro:
      'Rregulla të thjeshta që të mbrojnë dhe dalin shpesh në provim.',
    sections: [
      {
        heading: 'Dritat',
        items: [
          'Dritat e shkurtra mbahen ndezur gjithmonë në autostradë e në rrugët interurbane.',
          'Motoçikletat i mbajnë dritat ndezur gjithmonë, edhe ditën.',
          'Feneri i pasëm i mjegullës përdoret vetëm kur dukshmëria bie nën 50 m.',
          'Dritat e gjata nuk përdoren kur vjen një mjet përballë ose kur ndjek një mjet nga afër.',
        ],
      },
      {
        heading: 'Rripi dhe mbrojtja pasive',
        items: [
          'Rripi i sigurimit është i detyrueshëm në të gjitha vendet, para dhe prapa.',
          'Fëmijët deri 3 vjeç duhet të kenë sistem mbajtës të përshtatshëm.',
          'Fëmijët nën 1.50 m nuk udhëtojnë përpara, me përjashtimet e parashikuara.',
          'Helmeta është e detyrueshme për të gjithë përdoruesit e mjeteve dyrrotëshe.',
        ],
        truk: 'Rripi vihet gjithmonë, para dhe prapa.',
      },
    ],
  },
  {
    id: 'distanca',
    topicId: 'distanca',
    title: 'Distanca e sigurisë',
    minutes: 3,
    intro:
      'Distanca ndaj mjetit para teje është mburoja jote ndaj përplasjeve nga prapa.',
    sections: [
      {
        heading: 'Si të mbash distancë',
        items: [
          'Distanca duhet të të lejojë të ndalosh pa u përplasur, sido që të frenojë mjeti para.',
          'Ajo rritet me shpejtësinë: sa më shpejt lëviz, aq më e gjatë duhet të jetë.',
          'Në shi, borë ose akull dyfishoje distancën, sepse frenimi zgjatet.',
        ],
        truk: 'Sa më shpejt, aq më larg. Në shi, dyfishoje.',
      },
      {
        heading: 'Hapësira e frenimit',
        items: [
          'Hapësira totale = distanca gjatë kohës së reagimit + distanca e frenimit.',
          'Lodhja, alkooli dhe shpërqendrimi e zgjasin kohën e reagimit.',
          'Mjetet e rënda kanë nevojë për shumë më tepër hapësirë për të ndaluar.',
        ],
      },
    ],
  },
  {
    id: 'alkooli-piket',
    topicId: 'siguria',
    title: 'Alkooli, droga dhe lodhja',
    minutes: 4,
    intro:
      'Gjendja jote fizike dhe mendore ndikon drejtpërdrejt te siguria. Këto pika dalin gjithnjë në provim.',
    facts: [
      { label: 'Kufiri i alkoolit', value: '0.5 g/l' },
      { label: 'Fillestarë / profesionistë', value: 'zero tolerancë' },
    ],
    sections: [
      {
        heading: 'Alkooli',
        items: [
          'Mbi 0.5 g/l alkool në gjak konsiderohesh ligjërisht i dehur.',
          'Për drejtuesit fillestarë dhe profesionistët çdo sasi alkooli ndëshkohet.',
          'Alkooli ngadalëson reagimin, ul vëmendjen dhe krijon ndjenjë të rreme sigurie.',
        ],
        truk: 'I ri në timon = zero në gotë.',
      },
      {
        heading: 'Droga, ilaçet dhe lodhja',
        items: [
          'Lëndët narkotike e disa ilaçe e bëjnë të ndaluar drejtimin.',
          'Lodhja sjell mikrogjumë, humbje sekondash që në shpejtësi bëhen dhjetëra metra.',
          'Shpërqendrimi nga telefoni shumëfishon rrezikun e aksidentit; përdor vetëm hands-free.',
        ],
      },
    ],
    note:
      'Ndëshkimet e sakta sipas nivelit të alkoolit dhe rregullat e zero tolerancës mund të përditësohen. Verifikoji te Kodi Rrugor në fuqi.',
  },
  {
    id: 'ndihma-pare',
    topicId: 'siguria',
    title: 'Ndihma e parë në aksident',
    minutes: 5,
    intro:
      'Në vendngjarje, veprimet e para janë vendimtare. Rendi është: siguro, njofto, ndihmo.',
    facts: [
      { label: 'Numri i unifikuar', value: '112' },
      { label: 'Ambulanca', value: '127' },
      { label: 'Policia', value: '129' },
    ],
    sections: [
      {
        heading: 'Siguro vendngjarjen',
        items: [
          'Ndiz sinjalet, vish jelekun dhe vendos trekëndëshin paralajmërues.',
          'Fik motorët e mjeteve të përfshira dhe largo burimet e zjarrit.',
        ],
      },
      {
        heading: 'Njofto dhe ndihmo',
        items: [
          'Thirr 112 ose 127 për ndihmën mjekësore dhe jep vendndodhjen e saktë.',
          'Mos e lëviz të plagosurin, përveç rastit kur ka rrezik zjarri ose përmbytjeje.',
          'Mos ia hiq helmetën motoçiklistit të aksidentuar.',
          'Ndal gjakderdhjen me shtypje; mos hiq objekte të ngulura në plagë.',
          'Nëse është pa ndjenja por merr frymë, vendose në pozicionin anësor të sigurisë.',
        ],
        truk: 'Rendi: siguro, njofto, ndihmo.',
      },
    ],
    note:
      'Përmbajtja e çantës së ndihmës dhe raportet e frymëmarrjes në materialin zyrtar mund të ndryshojnë nga udhëzimet ndërkombëtare. Ndiq materialin e DPSHTRR për provimin.',
  },
  {
    id: 'mjeti',
    topicId: 'mjeti',
    title: 'Mjeti dhe pjesët kryesore',
    minutes: 4,
    intro:
      'Nuk të kërkohet të jesh mekanik, por të njohësh pjesët që lidhen me sigurinë.',
    sections: [
      {
        heading: 'Gomat',
        items: [
          'Trashësia minimale e profilit është 1.6 mm.',
          'Presioni i ulët rrit konsumin dhe rrezikun e çarjes; kontrolloje me gomat e ftohta.',
          'Në temperatura nën 7 °C gomat dimërore mbajnë më mirë.',
        ],
        truk: 'Gomat: minimum 1.6 mm profil.',
      },
      {
        heading: 'Frenat dhe sistemet',
        items: [
          'ABS pengon bllokimin e rrotave gjatë frenimit të fortë dhe ruan drejtueshmërinë.',
          'Frenimi me motor ndihmon në tatëpjeta të gjata pa i mbinxehur frenat.',
          'Amortizatorët e konsumuar zgjasin hapësirën e frenimit; ndërrohen në çift.',
        ],
      },
      {
        heading: 'Llambat paralajmëruese',
        items: [
          'Drita e kuqe do të thotë ndalo dhe kontrollo menjëherë.',
          'Drita e verdhë është kujdes ose defekt jo urgjent.',
          'Drita jeshile ose blu tregon një funksion aktiv, si dritat e gjata.',
        ],
      },
    ],
  },
  {
    id: 'dokumentet',
    topicId: 'dokumentet',
    title: 'Dokumentet, sigurimi dhe pikët',
    minutes: 4,
    intro:
      'Çdo drejtues duhet të mbajë me vete dokumentet e duhura dhe të njohë sistemin me pikë.',
    sections: [
      {
        heading: 'Dokumentet që mban me vete',
        items: [
          'Leja e drejtimit (patenta) e vlefshme për kategorinë.',
          'Leja e qarkullimit e mjetit.',
          'Certifikata e kontrollit teknik (kolaudimi).',
          'Dëshmia e sigurimit të detyrueshëm.',
        ],
      },
      {
        heading: 'Sigurimi',
        items: [
          'Sigurimi i përgjegjësisë ndaj të tretëve (TPL) është i detyrueshëm.',
          'Kasko është vullnetare dhe mbulon edhe dëmet e mjetit tënd.',
          'Për të udhëtuar jashtë vendit të duhet Karton Jeshil.',
        ],
      },
      {
        heading: 'Sistemi me pikë',
        items: [
          'Patenta nis me 20 pikë dhe mund të arrijë deri në 30.',
          'Kundërvajtjet të heqin pikë sipas rëndësisë.',
          'Nëse mbetesh me 0 pikë, duhet kurs dhe provim rikualifikues.',
        ],
        truk: 'Fillon me 20 pikë; në 0 pikë, kurs e provim.',
      },
    ],
  },
  {
    id: 'mjedisi',
    topicId: 'mjedisi',
    title: 'Karburanti dhe mjedisi',
    minutes: 3,
    intro:
      'Drejtimi i kujdesshëm kursen karburant dhe ul ndotjen. Këto ide dalin te tema e mjedisit.',
    sections: [
      {
        heading: 'Drejtim ekonomik',
        items: [
          'Nis butë, mbaj shpejtësi të njëtrajtshme dhe parashiko frenimet.',
          'Fik motorin në ndalesa të gjata; mos e mbaj ndezur pa nevojë.',
          'Presioni i saktë i gomave dhe pesha e tepërt ndikojnë te konsumi.',
        ],
      },
      {
        heading: 'Ndotja',
        items: [
          'Gazrat e shkarkimit ndotin ajrin; mirëmbajtja e mjetit i ul ato.',
          'Boria dhe motori i zhurmshëm shkaktojnë ndotje akustike.',
          'Vajrat, bateritë dhe lëngjet hidhen vetëm në pikat e caktuara.',
        ],
      },
    ],
  },
  {
    id: 'kryqezimi',
    topicId: 'perparesia',
    title: 'Radha e kalimit dhe polici',
    minutes: 4,
    intro:
      'Kur në kryqëzim ndeshen disa rregulla njëherësh, ndiq një renditje të qartë se kush ka fjalën e fundit.',
    sections: [
      {
        heading: 'Renditja e përparësisë',
        items: [
          'Së pari kalojnë mjetet e emergjencës me sirenë dhe dritë blu.',
          'Pastaj kanë përparësi treni dhe tramvaji.',
          'Më pas vlen sinjali, semafori ose polici i trafikut.',
          'Në fund, kur nuk ka asgjë tjetër, vlen rregulli i së djathtës.',
        ],
        truk: 'Emergjenca, tren e tramvaj, semafor e polic, pastaj djathtas.',
      },
      {
        heading: 'Sinjalet e policit',
        items: [
          'Polici mbizotëron mbi semaforin dhe mbi sinjalet.',
          'Kur të tregon gjoksin ose shpinën, duhet të ndalosh, si drita e kuqe.',
          'Kur je nga ana e krahëve të shtrirë, mund të kalosh, si drita jeshile.',
          'Krahu i ngritur lart do të thotë kujdes, si drita e verdhë.',
        ],
      },
      {
        heading: 'Semafori i fikur',
        items: [
          'Drita e verdhë që pulson e kthen kryqëzimin në të parregulluar.',
          'Lëviz me kujdes dhe jepi përparësi mjetit që vjen nga e djathta.',
        ],
      },
    ],
  },
  {
    id: 'autostrada',
    topicId: 'rregulla',
    title: 'Autostrada dhe rrugët kryesore',
    minutes: 4,
    intro:
      'Autostrada ka rregulla më të rrepta sepse shpejtësitë janë të larta. Këto pika dalin shpesh në provim.',
    facts: [
      { label: 'Shpejtësia maksimale', value: '130 km/h' },
      { label: 'Dritat e shkurtra', value: 'gjithmonë' },
    ],
    sections: [
      {
        heading: 'Çfarë ndalohet',
        items: [
          'Ndalohet të ndalosh ose të parkosh në karrexhatë.',
          'Ndalohet të kthehesh mbrapsht ose të ecësh me marsh prapa.',
          'Ndalohet të hysh në korsinë e emergjencës, përveç rasteve të avarisë.',
        ],
        truk: 'Në autostradë kurrë mbrapa dhe kurrë ndalim pa nevojë.',
      },
      {
        heading: 'Si sillesh',
        items: [
          'Mban dritat e shkurtra ndezur gjatë gjithë kohës.',
          'Qëndro në korsinë e djathtë; korsitë e majta janë për parakalim.',
          'Rrit distancën e sigurisë, sepse në shpejtësi të lartë frenimi zgjatet.',
          'Hyrja bëhet duke përshtatur shpejtësinë në korsinë e ngadalësimit dhe dalja në korsinë e daljes.',
        ],
      },
    ],
  },
]

export const LESSON_BY_ID: Record<string, Lesson> = Object.fromEntries(
  LESSONS.map((l) => [l.id, l]),
)

export function lessonsByTopic(topicId: string): Lesson[] {
  return LESSONS.filter((l) => l.topicId === topicId)
}
