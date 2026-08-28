// Albanian road-sign catalog. Names/numbers/meanings from the researched
// autoshkollë material (Kodi Rrugor + DPSHTRR). Sign artwork is joined at
// runtime from /public/signs/mapping.json (keyed by `nr`).

export type SignCat = 'rrezik' | 'ndalim' | 'detyrim' | 'perparesi' | 'treguese'

export interface SignCategory {
  id: SignCat
  label: string
  shape: string
  note: string
}

export const SIGN_CATEGORIES: SignCategory[] = [
  {
    id: 'rrezik',
    label: 'Sinjale rreziku',
    shape: 'Trekëndësh me majë lart, buzë e kuqe',
    note: 'Të paralajmërojnë për një rrezik që vjen përpara. Ul shpejtësinë dhe rrit kujdesin.',
  },
  {
    id: 'perparesi',
    label: 'Sinjale përparësie',
    shape: 'Forma të veçanta: trekëndësh përmbys, tetëkëndësh, romb',
    note: 'Rregullojnë se kush kalon i pari në kryqëzime.',
  },
  {
    id: 'ndalim',
    label: 'Sinjale ndalimi',
    shape: 'Rreth me buzë të kuqe',
    note: 'Ndalojnë ose kufizojnë një veprim. Vlejnë nga vendi ku janë vendosur.',
  },
  {
    id: 'detyrim',
    label: 'Sinjale detyrimi',
    shape: 'Rreth me sfond blu',
    note: 'Të detyrojnë të kryesh një veprim, si drejtimi që duhet ndjekur.',
  },
  {
    id: 'treguese',
    label: 'Sinjale treguese',
    shape: 'Drejtkëndëshe, me ngjyra sipas llojit të rrugës',
    note: 'Japin informacion, drejtime dhe shërbime.',
  },
]

export interface Sign {
  id: string
  nr: number
  cat: SignCat
  name: string
  meaning: string
}

const D: [number, string, string][] = [
  [1, 'Rrugë e deformuar', 'Paralajmëron një pjesë rruge të dëmtuar. Ul shpejtësinë.'],
  [2, 'Kurriz në rrugë', 'Ngritje e rrugës me dukshmëri të kufizuar përtej saj.'],
  [3, 'Gropë në rrugë', 'Ulje e menjëhershme e rrugës ku mund të mblidhet ujë.'],
  [4, 'Kthesë e rrezikshme djathtas', 'Kthesë e fortë nga e djathta.'],
  [5, 'Kthesë e rrezikshme majtas', 'Kthesë e fortë nga e majta.'],
  [6, 'Kthesa të dyfishta, e para djathtas', 'Varg kthesash, e para nga e djathta.'],
  [7, 'Kthesa të dyfishta, e para majtas', 'Varg kthesash, e para nga e majta.'],
  [8, 'Kalim në nivel me barriera', 'Kalim hekurudhor i mbrojtur me barriera.'],
  [9, 'Kalim në nivel pa barriera', 'Kalim hekurudhor pa barriera. Kujdes maksimal.'],
  [10, 'Kryqi i Shën Andreas', 'Kalim hekurudhor me një binar, pa mbrojtje.'],
  [11, 'Kryq i dyfishtë i Shën Andreas', 'Kalim hekurudhor me shumë binarë.'],
  [13, 'Panele distancometrike', 'Tregojnë largësinë (150/100/50 m) deri te kalimi në nivel.'],
  [14, 'Vendkalim tramvaji', 'Kalim i tramvajit i parregulluar me semafor.'],
  [15, 'Vendkalim këmbësorësh', 'Kalim këmbësorësh përpara.'],
  [16, 'Vendkalim biçikletash', 'Vend ku biçikletat kalojnë rrugën.'],
  [17, 'Tatëpjetë e rrezikshme', 'Zbritje e fortë. Përdor marshin dhe frenimin me motor.'],
  [18, 'E përpjetë e rrezikshme', 'Ngjitje e fortë.'],
  [19, 'Ngushtim i rrugës nga të dyja anët', 'Rruga ngushtohet simetrikisht.'],
  [20, 'Ngushtim nga e majta', 'Rruga ngushtohet nga ana e majtë.'],
  [21, 'Ngushtim nga e djathta', 'Rruga ngushtohet nga ana e djathtë.'],
  [22, 'Urë e lëvizshme', 'Urë që hapet. Mund të të duhet të ndalosh.'],
  [23, 'Bankinë e dëmtuar', 'Buza e rrugës është e pasigurt.'],
  [24, 'Rrugë e rrëshqitshme', 'Rrezik rrëshqitjeje nga shiu, akulli ose balta.'],
  [25, 'Fëmijë në rrugë', 'Zonë shkolle ose lojërash. Prit fëmijë të papritur.'],
  [26, 'Kafshë shtëpiake në rrugë', 'Mundësi kafshësh shtëpiake në rrugë.'],
  [27, 'Kafshë të egra në rrugë', 'Mundësi kafshësh të egra që kalojnë.'],
  [28, 'Qarkullim në dy sense', 'Fillon qarkullimi në të dy drejtimet.'],
  [29, 'Rrethrrotullim', 'Rrethrrotullim përpara (version rreziku).'],
  [30, 'Dalje në mol ose argjinaturë', 'Rruga përfundon pranë ujit.'],
  [31, 'Material i shkrifët në rrugë', 'Zhavorr ose gurë të vegjël në rrugë.'],
  [32, 'Rënie gurësh nga e majta', 'Rrezik gurësh që bien nga e majta.'],
  [33, 'Rënie gurësh nga e djathta', 'Rrezik gurësh që bien nga e djathta.'],
  [34, 'Semaforë vertikalë', 'Sistem semaforik vertikal përpara.'],
  [35, 'Semaforë horizontalë', 'Sistem semaforik horizontal përpara.'],
  [36, 'Aeromjete në fluturim të ulët', 'Zhurmë ose dritë e papritur nga avionët.'],
  [37, 'Erë e fortë anësore', 'Erë anësore që mund të zhvendosë mjetin.'],
  [38, 'Rrezik zjarri', 'Zonë me rrezik zjarri.'],
  [39, 'Rreziqe të tjera', 'Rrezik i papërcaktuar; shpjegohet nga paneli poshtë.'],
  [275, 'Kantier rrugor', 'Punime në rrugë përpara.'],
]

const N: [number, string, string][] = [
  [54, 'Ndalim qarkullimi', 'Ndalohet qarkullimi për të gjitha mjetet në të dy senset.'],
  [55, 'Ndalim hyrjeje', 'Ndalohet hyrja në këtë drejtim (kalim njëkahësh).'],
  [56, 'Ndalim parakalimi', 'Ndalohet parakalimi i mjeteve me motor.'],
  [57, 'Distancë minimale e detyruar', 'Mban distancën minimale të treguar nga mjeti para.'],
  [58, 'Kufizim shpejtësie', 'Shpejtësia maksimale e lejuar (vlera e treguar).'],
  [59, 'Ndalim sinjalizimi zanor', 'Ndalohet përdorimi i borisë, përveç rrezikut.'],
  [60, 'Ndalim parakalimi për kamionët', 'Kamionët mbi 3.5 t nuk mund të parakalojnë.'],
  [61, 'Ndalim për mjete me tërheqje kafshësh', 'Ndalohen mjetet e tërhequra nga kafshët.'],
  [62, 'Ndalim për këmbësorët', 'Ndalohet kalimi i këmbësorëve.'],
  [63, 'Ndalim për biçikletat', 'Ndalohet qarkullimi i biçikletave.'],
  [64, 'Ndalim për motorët', 'Ndalohet qarkullimi i motoçikletave.'],
  [65, 'Ndalim për mjete të shtyra me dorë', 'Ndalohen karrocat e shtyra me dorë.'],
  [66, 'Ndalim për automjetet', 'Ndalohen mjetet me motor me tri ose më shumë rrota.'],
  [67, 'Ndalim për autobusët', 'Ndalohet qarkullimi i autobusëve.'],
  [68, 'Ndalim për kamionët', 'Ndalohen mjetet e mallrave mbi 3.5 t.'],
  [69, 'Ndalim për kamionë mbi peshën e treguar', 'Ndalohen kamionët mbi peshën e shënuar.'],
  [70, 'Ndalim për mjete me rimorkio', 'Ndalohen mjetet që tërheqin rimorkio.'],
  [71, 'Ndalim për makinat bujqësore', 'Ndalohen traktorët dhe makinat bujqësore.'],
  [72, 'Ndalim për mallra të rrezikshme', 'Ndalohen mjetet me mallra të rrezikshme.'],
  [73, 'Ndalim për lëndë plasëse', 'Ndalohen mjetet me lëndë plasëse ose të ndezshme.'],
  [74, 'Ndalim për produkte që ndotin ujin', 'Ndalohen mjetet me mallra ndotëse për ujin.'],
  [75, 'Ndalim mbi gjerësinë e treguar', 'Ndalohen mjetet mbi gjerësinë e shënuar.'],
  [76, 'Ndalim mbi lartësinë e treguar', 'Ndalohen mjetet mbi lartësinë e shënuar.'],
  [77, 'Ndalim mbi gjatësinë e treguar', 'Ndalohen mjetet mbi gjatësinë e shënuar.'],
  [78, 'Ndalim mbi peshën e treguar', 'Ndalohen mjetet mbi peshën totale të shënuar.'],
  [79, 'Ndalim mbi peshën për aks', 'Ndalohen mjetet mbi peshën për aks të shënuar.'],
  [80, 'Rrugë e lirë', 'Fundi i të gjitha ndalimeve vendore.'],
  [81, 'Fundi i kufizimit të shpejtësisë', 'Mbaron kufizimi maksimal i shpejtësisë.'],
  [82, 'Fundi i ndalimit të parakalimit', 'Lejohet përsëri parakalimi.'],
  [83, 'Fundi i ndalimit të parakalimit për kamionët', 'Kamionët mund të parakalojnë përsëri.'],
  [84, 'Ndalim pushimi', 'Ndalohet parkimi; qëndrimi i shkurtër lejohet.'],
  [85, 'Ndalim qëndrimi', 'Ndalohet edhe qëndrimi i shkurtër.'],
  [90, 'Ndalim pushimi para një hyrjeje', 'Ndalohet parkimi para një kalimi ose garazhi.'],
  [148, 'Ndalim pushimi i përkohshëm', 'Ndalim parkimi me orar ose ditë të caktuar.'],
]

const M: [number, string, string][] = [
  [93, 'Drejtim i detyruar drejt', 'Duhet të vazhdosh drejt.'],
  [94, 'Drejtim i detyruar majtas', 'Duhet të kthehesh majtas.'],
  [95, 'Drejtim i detyruar djathtas', 'Duhet të kthehesh djathtas.'],
  [96, 'Paralajmërim drejtimi djathtas', 'Njofton se pak më tej duhet kthyer djathtas.'],
  [97, 'Paralajmërim drejtimi majtas', 'Njofton se pak më tej duhet kthyer majtas.'],
  [98, 'Drejtime të lejuara: djathtas ose majtas', 'Lejohet vetëm djathtas ose majtas.'],
  [99, 'Drejtime të lejuara: drejt ose djathtas', 'Lejohet drejt ose djathtas.'],
  [100, 'Drejtime të lejuara: drejt ose majtas', 'Lejohet drejt ose majtas.'],
  [101, 'Kalim i detyruar nga e majta', 'Kalo majtas pengesës ose ishullit.'],
  [102, 'Kalim i detyruar nga e djathta', 'Kalo djathtas pengesës ose ishullit.'],
  [104, 'Rrethrrotullim', 'Detyrim për të ndjekur rrethrrotullimin.'],
  [105, 'Kufiri minimal i shpejtësisë', 'Duhet të mbash të paktën shpejtësinë e treguar.'],
  [106, 'Fundi i kufirit minimal', 'Mbaron detyrimi i shpejtësisë minimale.'],
  [107, 'Zinxhirë bore të detyrueshëm', 'Kërkohen zinxhirë ose goma dëbore.'],
]

const P: [number, string, string][] = [
  [40, 'Jep përparësi', 'Jepu përparësi mjeteve në rrugën që kryqëzon.'],
  [41, 'Ndalo dhe jep përparësi (STOP)', 'Ndalo te vija dhe jep përparësi para se të nisesh.'],
  [42, 'Paralajmërim "Jep përparësi"', 'Njofton se pas pak vjen sinjali "Jep përparësi".'],
  [44, 'Kryqëzim me përparësi nga e djathta', 'Vlen rregulli i përparësisë nga e djathta.'],
  [45, 'Jep përparësi në ngushtim', 'Në ngushtim, jepu përparësi mjeteve përballë.'],
  [46, 'Fundi i së drejtës së përparësisë', 'Rruga jote nuk ka më përparësi.'],
  [47, 'Kryqëzim ku ke përparësi', 'Ke përparësi ndaj rrugëve anësore.'],
  [48, 'Kryqëzim T, dega djathtas', 'Rrugë anësore që hyn nga e djathta.'],
  [49, 'Kryqëzim T, dega majtas', 'Rrugë anësore që hyn nga e majta.'],
  [52, 'Rrugë me përparësi', 'Fillon rruga me përparësi.'],
  [53, 'Përparësi në ngushtim', 'Ke përparësi në pjesën e ngushtë.'],
]

const T: [number, string, string][] = [
  [183, 'Fundi i qendrës së banuar', 'Mbaron zona e banuar; ndryshojnë kufijtë e shpejtësisë.'],
  [187, 'Zonë me trafik të kufizuar', 'Hyrja lejohet vetëm në kushte të caktuara.'],
  [207, 'Fillimi i qendrës së banuar', 'Fillon zona e banuar; kufiri zakonisht 40 km/h.'],
  [210, 'Ndihma e shpejtë', 'Drejtim drejt spitalit ose ndihmës mjekësore.'],
  [218, 'Vendkalim këmbësorësh', 'Vend ku këmbësorët kanë përparësi.'],
  [220, 'S.O.S.', 'Pikë thirrjeje për emergjenca.'],
  [224, 'Rrugë pa dalje', 'Rruga nuk ka kalim tjetër.'],
  [226, 'Shpejtësi e këshilluar', 'Shpejtësia e rekomanduar për kushtet normale.'],
  [230, 'Tunel', 'Ndiz dritat; hyrje në tunel.'],
  [231, 'Urë', 'Kalim mbi urë ose mbikalim.'],
  [240, 'Vend pushimi', 'Zonë për të qëndruar dhe pushuar.'],
  [254, 'Karburant', 'Pikë karburanti pranë rrugës.'],
  [256, 'Vendqëndrim autobusi', 'Stacion i autobusit.'],
  [274, 'Policia Rrugore', 'Vendndodhja e policisë rrugore.'],
]

function build(cat: SignCat, rows: [number, string, string][]): Sign[] {
  return rows.map(([nr, name, meaning]) => ({ id: `${cat}-${nr}`, nr, cat, name, meaning }))
}

export const SIGNS: Sign[] = [
  ...build('rrezik', D),
  ...build('perparesi', P),
  ...build('ndalim', N),
  ...build('detyrim', M),
  ...build('treguese', T),
]

export function signsByCat(cat: SignCat): Sign[] {
  return SIGNS.filter((s) => s.cat === cat)
}
