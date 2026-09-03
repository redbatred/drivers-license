import raw from '../data/questions.json'
import { TOPICS } from '../data/topics'

export interface RawQuestion {
  nr: number | null
  text: string
  figure: number | null
  answer: boolean
}

export interface Question {
  nr: number
  text: string
  figure: number | null
  answer: boolean
  topic: string
}

interface Bank {
  source: string
  total: number
  questions: RawQuestion[]
}

const bank = raw as unknown as Bank

// ------------------------------------------------------------------
// Topic classification. The official bank ships without topic tags, so
// we infer the theme from the statement text with ordered keyword rules.
// Approximate by design; it powers topic-based practice, not the exam.
// ------------------------------------------------------------------
const RULES: [string, RegExp][] = [
  [
    'perparesia',
    /përparësi|i pari|kalon i par|kryqëzim|jep rrugë|jep përparës|radhën e kalimit/i,
  ],
  [
    'siguria',
    /alkool|pije alkoolike|dehje|drog|narkotik|substanca|lodhj|përgjum|gjum|rrip|jastëk ajror|airbag|ndihm[ëe]|plagos|aksident|hemorragj|gjakderdhj|fash|frymëmarrj|të aksidentuar|mbrojtj[ea] pasive/i,
  ],
  [
    'distanca',
    /distanc|hapësir[ëa] e frenimit|hapësir[ëa] e ndalimit|koh[ëa] e reagimit|kënd[e]? të verb|largësi[an] e sigurisë/i,
  ],
  [
    'mjeti',
    /gom[ao]|frena|sistemi i frenimit|amortizator|timon|drejtim[i]t? i mjetit|bateri|far[ao]|dritat|vaj[ir]|ftohj|motorr?i|karburator|marsh|abs\b|esp\b|akumulator|rrota/i,
  ],
  ['mjedisi', /mjedis|ndotj|konsum[i]? i karburantit|zhurm|akustik|gaz[e]?rat|tym[i]?/i],
  [
    'dokumentet',
    /patent|leje drejtimi|leja e qarkullimit|sigurim|siguracion|kontroll[i]? teknik|kolaudim|dokument|targ[ao]|përgjegjësi[an]? civile|kod[i]? rrugor|gjob/i,
  ],
  ['parime', /shpejtësi|km\/h|km në orë|kufi[jr]|këmbësor|biçiklist|karrexhat|trotuar/i],
  [
    'rregulla',
    /parakalim|tejkalim|pushim|parkim|ndalim qëndrimi|qëndrim|ngark|rimorkio|tërheq|manovr|prapavesht|kthim|sers|korsi[ns]/i,
  ],
]

function classify(q: RawQuestion): string {
  const t = q.text
  for (const [topic, re] of RULES) if (re.test(t)) return topic
  if (/sinjal|figur|semafor|vij[ëaz]|panel|tabel/i.test(t) || q.figure != null)
    return 'sinjalet'
  return 'qarkullimi'
}

// A few statements survived PDF extraction truncated (start mid-word, or trail
// off on a dangling connector). Drop those so no broken question is ever shown.
function looksTruncated(text: string): boolean {
  const s = (text ?? '').trim()
  if (s.length < 15) return true
  const first = s[0]
  const startsOk = /[0-9"([]/.test(first) || (first.toUpperCase() === first && first.toLowerCase() !== first)
  if (!startsOk) return true // real statements start with a capital, digit, or quote
  if (/…\s*$/.test(s)) return true // ellipsis = cut off
  if (/\s(nga e|dhe nga e|të|te|me|për|per|nga|ose|dhe)\s*$/i.test(s)) return true // dangling word
  return false
}

// Some rows lost their `nr` during extraction and had their number columns
// leak into the statement text (e.g. "1 28 Sinjali ne figure ..."). Strip the
// stray leading numbers and give those rows a stable synthetic id so the clean
// statement shows and bookmarks/stats still work.
function cleanArtifact(t: string): string {
  return t.replace(/^\s*\d+(?:\s+\d+){0,3}\s+/, '').trim()
}

export const QUESTIONS: Question[] = bank.questions
  .map((q, idx) => ({
    nr: q.nr ?? 900000 + idx,
    text: q.nr == null ? cleanArtifact(q.text ?? '') : q.text ?? '',
    figure: q.figure,
    answer: q.answer,
  }))
  .filter((q) => q.text && q.text.trim().length > 3 && !looksTruncated(q.text))
  .map((q) => ({ ...q, topic: classify(q) }))

export const TOTAL_QUESTIONS = QUESTIONS.length
export const SOURCE_LABEL = bank.source

const BY_NR = new Map(QUESTIONS.map((q) => [q.nr, q]))
export const getByNr = (nr: number) => BY_NR.get(nr)

export function countByTopic(): Record<string, number> {
  const out: Record<string, number> = {}
  for (const q of QUESTIONS) out[q.topic] = (out[q.topic] ?? 0) + 1
  return out
}

export function byTopic(topic: string): Question[] {
  return QUESTIONS.filter((q) => q.topic === topic)
}

// Deterministic-ish shuffle using a seed so a given exam can be reproduced.
export function shuffle<T>(arr: T[], seed = Math.floor(Math.random() * 1e9)): T[] {
  const a = arr.slice()
  let s = seed >>> 0
  for (let i = a.length - 1; i > 0; i--) {
    s = (s * 1664525 + 1013904223) >>> 0
    const j = s % (i + 1)
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export function sample<T>(arr: T[], n: number, seed?: number): T[] {
  return shuffle(arr, seed).slice(0, n)
}

/**
 * Sample `n` questions but never let the same figure appear more than
 * `maxPerFigure` times, so a test does not show one photo over and over.
 * Falls back to filling from the remainder only if the cap leaves a gap.
 */
export function sampleDiverse(
  pool: Question[],
  n: number,
  seed = Math.floor(Math.random() * 1e9),
  maxPerFigure = 2,
): Question[] {
  const shuffled = shuffle(pool, seed)
  const figSeen = new Map<number, number>()
  const out: Question[] = []
  const skipped: Question[] = []

  for (const q of shuffled) {
    if (out.length >= n) break
    if (q.figure != null) {
      const c = figSeen.get(q.figure) ?? 0
      if (c >= maxPerFigure) {
        skipped.push(q)
        continue
      }
      figSeen.set(q.figure, c + 1)
    }
    out.push(q)
  }
  // Only if the cap left us short (tiny pools) do we top up from the skipped.
  for (const q of skipped) {
    if (out.length >= n) break
    out.push(q)
  }
  return out
}

/** Largest-remainder split of `total` across `weights`, with a floor for every
 *  positive weight so no theme is left out. */
function allocate(weights: number[], total: number, floor = 1): number[] {
  const alloc = weights.map((w) => (w > 0 ? floor : 0))
  const remaining = total - alloc.reduce((a, b) => a + b, 0)
  if (remaining <= 0) return alloc
  const wsum = weights.reduce((a, b) => a + b, 0)
  const ideal = weights.map((w) => (remaining * w) / wsum)
  ideal.forEach((v, i) => (alloc[i] += Math.floor(v)))
  let left = remaining - ideal.reduce((a, v) => a + Math.floor(v), 0)
  const order = ideal
    .map((v, i) => ({ i, frac: v - Math.floor(v) }))
    .sort((a, b) => b.frac - a.frac)
  for (let k = 0; k < left; k++) alloc[order[k % order.length].i]++
  return alloc
}

/** Combine a prioritized `primary` set with `backfill`, keeping `n` unique
 *  questions and never repeating a figure more than `maxFig` times. */
function assemble(primary: Question[], backfill: Question[], n: number, maxFig = 2): Question[] {
  const out: Question[] = []
  const seen = new Set<number>()
  const figCount = new Map<number, number>()
  const add = (q: Question) => {
    if (out.length >= n || seen.has(q.nr)) return
    if (q.figure != null) {
      const c = figCount.get(q.figure) ?? 0
      if (c >= maxFig) return
      figCount.set(q.figure, c + 1)
    }
    out.push(q)
    seen.add(q.nr)
  }
  for (const q of primary) add(q)
  for (const q of backfill) {
    if (out.length >= n) break
    add(q)
  }
  return out
}

/**
 * Build an `n`-question test the way the real DPSHTRR exam is composed: it
 * covers EVERY theme (not a flat uniform draw). Each theme gets at least one
 * question; the rest are spread in proportion to how large that theme is in the
 * official bank, so signs and priority dominate while vehicle, first aid,
 * environment and documents always appear too. No figure repeats more than twice.
 */
export function buildStratified(n: number, seed = Math.floor(Math.random() * 1e9)): Question[] {
  const themes = TOPICS.map((t) => t.id)
  const pools = themes.map((id) => byTopic(id))
  const alloc = allocate(
    pools.map((p) => p.length),
    n,
    1,
  )
  const primary = themes.flatMap((_, i) =>
    sampleDiverse(pools[i], Math.min(alloc[i], pools[i].length), seed + i * 97),
  )
  const backfill = shuffle(QUESTIONS, seed + 4242)
  const picked = assemble(shuffle(primary, seed + 13), backfill, n, 2)
  return shuffle(picked, seed + 7)
}

/** The 40-question exam simulation, composed like the real DPSHTRR test. */
export function buildExam(seed = Math.floor(Math.random() * 1e9)): Question[] {
  return buildStratified(40, seed)
}

export function buildFromNrs(nrs: number[]): Question[] {
  return nrs.map((n) => BY_NR.get(n)).filter((q): q is Question => Boolean(q))
}
