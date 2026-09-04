export interface Term {
  term: string
  def: string
}

// Terms that trip people up in the theory material, in plain Albanian.
export const GLOSSARY: Term[] = [
  { term: 'Karrexhata', def: 'Pjesa e rrugës ku qarkullojnë mjetet, e ndarë në korsi.' },
  { term: 'Korsia', def: 'Një shirit i karrexhatës, i mjaftueshëm për një rresht mjetesh.' },
  {
    term: 'Korsia e emergjencës',
    def: 'Shiriti anësor në autostradë, i rezervuar vetëm për ndalesa emergjente ose mjetet e ndihmës.',
  },
  {
    term: 'Bankina',
    def: 'Pjesa anësore e rrugës jashtë karrexhatës; nuk përdoret për qarkullim normal.',
  },
  { term: 'Trotuari', def: 'Pjesa e rrugës e rezervuar për këmbësorët.' },
  {
    term: 'Ishulli i trafikut',
    def: 'Zonë e ngritur ose e shënuar që ndan rrymat e trafikut dhe drejton lëvizjen.',
  },
  {
    term: 'Rrethrrotullimi',
    def: 'Kryqëzim rrethor me qarkullim njëkahësh; përparësi ka mjeti brenda unazës.',
  },
  { term: 'Kryqëzimi', def: 'Vendi ku takohen ose ndërpriten dy a më shumë rrugë.' },
  { term: 'Përparësia', def: 'E drejta e një mjeti për të kaluar përpara të tjerëve.' },
  {
    term: 'Qendra e banuar',
    def: 'Zona urbane midis sinjaleve përkatëse; kufiri i shpejtësisë zakonisht 40 km/h.',
  },
  {
    term: 'Rrugë interurbane',
    def: 'Rrugë jashtë qendrave të banuara; kryesore (deri 90 km/h) ose dytësore (deri 80 km/h).',
  },
  {
    term: 'Autostrada',
    def: 'Rrugë me karrexhata të ndara e pa kryqëzime në nivel; kufiri deri 130 km/h për autoveturat.',
  },
  {
    term: 'Sinjalizimi horizontal',
    def: 'Vijat, shigjetat dhe shenjat e pikturuara mbi sipërfaqen e rrugës.',
  },
  {
    term: 'Parakalimi',
    def: 'Kalimi para një mjeti tjetër që lëviz në të njëjtin sens; bëhet nga e majta.',
  },
  { term: 'Pushimi', def: 'Ndalimi i zgjatur i mjetit, domethënë parkimi.' },
  {
    term: 'Qëndrimi',
    def: 'Ndalesa e shkurtër e mjetit, p.sh. për të hipur ose zbritur pasagjerë.',
  },
  { term: 'Kolaudimi', def: 'Kontrolli teknik periodik i detyrueshëm i mjetit.' },
  { term: 'Leja e qarkullimit', def: 'Dokumenti zyrtar që identifikon mjetin.' },
  { term: 'Leja e drejtimit', def: 'Patenta, dokumenti që të lejon të drejtosh mjetin.' },
  {
    term: 'Sigurimi TPL',
    def: 'Sigurimi i detyrueshëm i përgjegjësisë ndaj të tretëve për dëmet ndaj të tjerëve.',
  },
  { term: 'Karton Jeshil', def: 'Dëshmi sigurimi që vlen për të udhëtuar me mjet jashtë vendit.' },
  {
    term: 'Distanca e sigurisë',
    def: 'Hapësira që mban nga mjeti para, që të lejon të ndalosh pa u përplasur.',
  },
  { term: 'Këndi i verbër', def: 'Zona rreth mjetit që nuk duket në pasqyra.' },
  { term: 'Rimorkio', def: 'Mjeti pa motor që tërhiqet nga një mjet tjetër.' },
]
