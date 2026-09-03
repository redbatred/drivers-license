// Reference-only catalog of car dashboard warning lights ("simbolet e
// kroskotit"). NOT part of the official DPSHTRR exam pool and never used in any
// test. Purely educational, per the user's request.

export type LightColor = 'red' | 'yellow' | 'info'

export interface DashLight {
  id: string
  name: string
  color: LightColor
  meaning: string
}

export const LIGHT_GROUPS: { color: LightColor; label: string; note: string }[] = [
  {
    color: 'red',
    label: 'Të kuqe — ndalo',
    note: 'Tregojnë një problem serioz. Ndalo në mënyrë të sigurt dhe kontrollo sa më shpejt.',
  },
  {
    color: 'yellow',
    label: 'Të verdha — kujdes',
    note: 'Tregojnë një defekt ose gjendje që kërkon kontroll së shpejti.',
  },
  {
    color: 'info',
    label: 'Jeshile / blu — informacion',
    note: 'Tregojnë se një pajisje është aktive, si dritat ose sinjali i kthimit.',
  },
]

export const DASH_LIGHTS: DashLight[] = [
  {
    id: 'brake',
    name: 'Sistemi i frenave',
    color: 'red',
    meaning:
      'Freni i dorës është i ngritur ose ka një problem me frenat (nivel i ulët i lëngut). Ndalo dhe kontrollo para se të vazhdosh.',
  },
  {
    id: 'oil-pressure',
    name: 'Presioni i vajit',
    color: 'red',
    meaning:
      'Presioni i vajit të motorit është i ulët. Fik motorin sa më shpejt të jetë e mundur për të mos e dëmtuar.',
  },
  {
    id: 'coolant-temp',
    name: 'Temperatura e motorit',
    color: 'red',
    meaning: 'Motori po mbinxehet. Ndalo në vend të sigurt dhe lëre motorin të ftohet.',
  },
  {
    id: 'battery',
    name: 'Karikimi i baterisë',
    color: 'red',
    meaning:
      'Sistemi i karikimit nuk po punon si duhet. Bateria po shkarkohet dhe mjeti mund të fiket.',
  },
  {
    id: 'seatbelt',
    name: 'Rripi i sigurimit',
    color: 'red',
    meaning: 'Rripi i sigurimit nuk është vendosur. Vëre para se të nisesh.',
  },
  {
    id: 'airbag',
    name: 'Airbag',
    color: 'red',
    meaning:
      'Ka një defekt në sistemin e airbag-ut; ai mund të mos aktivizohet në aksident. Kontrollo në servis.',
  },
  {
    id: 'door-open',
    name: 'Dera e hapur',
    color: 'red',
    meaning: 'Një derë ose bagazhi nuk është mbyllur mirë.',
  },
  {
    id: 'check-engine',
    name: 'Kontrollo motorin',
    color: 'yellow',
    meaning:
      'Defekt në motor ose në sistemin e shkarkimit. Mund të vazhdosh me kujdes, por kontrollo në servis.',
  },
  {
    id: 'abs',
    name: 'ABS',
    color: 'yellow',
    meaning:
      'Defekt në sistemin ABS. Frenat e zakonshme punojnë, por rrotat mund të bllokohen gjatë frenimit të fortë.',
  },
  {
    id: 'esp',
    name: 'Kontrolli i stabilitetit (ESP/ASR)',
    color: 'yellow',
    meaning:
      'Sistemi i kontrollit të tërheqjes është aktiv (kur pulson) ose me defekt. Ul shpejtësinë në rrugë të rrëshqitshme.',
  },
  {
    id: 'tpms',
    name: 'Presioni i gomave',
    color: 'yellow',
    meaning: 'Presioni në një ose më shumë goma është i ulët. Kontrolloji sa më parë.',
  },
  {
    id: 'low-fuel',
    name: 'Karburanti',
    color: 'yellow',
    meaning: 'Niveli i karburantit është i ulët. Rifurnizohu së shpejti.',
  },
  {
    id: 'power-steering',
    name: 'Timoni me fuqi',
    color: 'yellow',
    meaning: 'Defekt në sistemin e drejtimit me fuqi; timoni bëhet më i rëndë.',
  },
  {
    id: 'glow-plug',
    name: 'Qelizat e ndezjes (naftë)',
    color: 'yellow',
    meaning: 'Në motorët me naftë, prit derisa të fiket kjo dritë para se të ndezësh motorin.',
  },
  {
    id: 'high-beam',
    name: 'Dritat e gjata',
    color: 'info',
    meaning: 'Dritat e gjata janë ndezur (simbol blu). Fiki kur vjen një mjet përballë.',
  },
  {
    id: 'position-lights',
    name: 'Dritat e pozicionit',
    color: 'info',
    meaning: 'Dritat e pozicionit janë ndezur (simbol jeshil).',
  },
  {
    id: 'turn-signal',
    name: 'Treguesit e drejtimit',
    color: 'info',
    meaning: 'Sinjali i kthimit është aktiv (pulson jeshil me tik-tak).',
  },
  {
    id: 'front-fog',
    name: 'Fenerët e mjegullës (para)',
    color: 'info',
    meaning: 'Fenerët e përparmë të mjegullës janë ndezur (simbol jeshil).',
  },
  {
    id: 'rear-fog',
    name: 'Feneri i pasëm i mjegullës',
    color: 'yellow',
    meaning:
      'Feneri i pasëm i mjegullës është ndezur (simbol i verdhë). Përdore vetëm kur dukshmëria bie nën 50 m.',
  },
]

export function lightsByColor(color: LightColor): DashLight[] {
  return DASH_LIGHTS.filter((l) => l.color === color)
}
