import raw from '../data/questions.json'
import { TOPICS } from '../data/topics'

export interface RawQuestion {
  nr: number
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
// we infer the theme from the statement text. Rules run in priority order:
// right-of-way scenes first, then sign/marking recognition, then the rest,
// so a speed-limit *sign* lands under Sinjalet instead of leaking into
// another theme by an incidental keyword. Approximate by design; it powers
// topic practice and the exam's theme spread, not the exam's correctness.
// ------------------------------------------------------------------
function classify(q: RawQuestion): string {
  const t = q.text

  // 1. Right-of-way: who goes first, giving way at junctions / roundabouts.
  if (/përparësi|kush kalon i par|kalon i pari|i pari që kalon|radhën e kalimit|jepi? rrugë/i.test(t))
    return 'perparesia'

  // 2. Sign, road-marking and traffic-light recognition.
  if (
    /\bsinjali\b|\bsinjalet\b|sinjalistik|sinjalizimi horizontal|semafor|panel[ei] plotësues|vij[ëa] (e|të) |vijat |vendkalim|sinjal(i)? (rrezik|ndalim|detyrim|treguese|përparës)/i.test(
      t,
    )
  )
    return 'sinjalet'

  // 3. Safety factors: alcohol, drugs, fatigue, passive protection, first aid.
  if (
    /alkool|pije alkoolike|dehje|drog|narkotik|substanca|lodhj|përgjum|gjum|rrip[ai]?|jastëk ajror|airbag|ndihm[ëe]|plagos|aksident|hemorragj|gjakderdhj|fash|frymëmarrj|të aksidentuar|mbrojtj[ea] pasive|kask/i.test(
      t,
    )
  )
    return 'siguria'

  if (
    /distanc|hapësir[ëa] e (frenimit|ndalimit)|koh[ëa] e reagimit|kënd[e]? të verb|largësi[an] e sigurisë/i.test(
      t,
    )
  )
    return 'distanca'

  if (
    /gom[ao]|gomat|frena|sistemi i frenimit|amortizator|timon|drejtimi i mjetit|bateri|akumulator|karburator|motorr?i|\babs\b|\besp\b|rrota|far(at|ave|ash)|sistemi elektrik|vaj[ir]|ftohj/i.test(
      t,
    )
  )
    return 'mjeti'

  if (/mjedis|ndotj|konsum.{0,14}karburant|zhurm|akustik|gaz[e]?rat|tym[i]?/i.test(t)) return 'mjedisi'

  if (
    /patent|leje drejtimi|leja e qarkullimit|sigurim|siguracion|kontroll[i]? teknik|kolaudim|dokument|targ[ao]|përgjegjësi[an]? civile|kod[i]? rrugor|gjob|karton jeshil/i.test(
      t,
    )
  )
    return 'dokumentet'

  if (
    /shpejtësi|km\/h|km në orë|kufi[jr]|këmbësor|biçiklist|karrexhat|trotuar|bankin|pjes[ëe]t e rrugës/i.test(
      t,
    )
  )
    return 'parime'

  if (
    /parakalim|tejkalim|pushim|parkim|ndalim qëndrimi|qëndrim|ngark|rimorkio|tërheq|manovr|prapaves|kthim|korsi|autostrad|marsh prapa/i.test(
      t,
    )
  )
    return 'rregulla'

  if (q.figure != null) return 'sinjalet'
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

export const QUESTIONS: Question[] = bank.questions
  .filter((q) => q.text && q.text.trim().length > 3 && !looksTruncated(q.text))
  .map((q) => ({
    nr: q.nr,
    text: q.text,
    figure: q.figure,
    answer: q.answer,
    topic: classify(q),
  }))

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
 * Build an approximate, balanced learning set across our inferred topic tags.
 * This is NOT the official 25-group allocation. Each theme gets at least one
 * question; the rest are spread in proportion to how large that theme is in the
 * imported bank, so signs and priority dominate while vehicle, first aid,
 * environment and documents always appear too. No figure repeats more than twice.
 */
export function buildStratified(n: number, seed = Math.floor(Math.random() * 1e9)): Question[] {
  const themes = TOPICS.map((t) => t.id)
  const pools = themes.map((id) => byTopic(id))
  // Weight by sqrt of pool size, not raw size: this compresses the very large
  // signs pool so the exam stays balanced across themes, closer to the real
  // "two questions per important theme, one per other" composition.
  const alloc = allocate(
    pools.map((p) => Math.sqrt(p.length)),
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

/** 40-question practice simulation. Official allocation requires the missing bank ranges. */
export function buildExam(seed = Math.floor(Math.random() * 1e9)): Question[] {
  return buildStratified(40, seed)
}

export function buildFromNrs(nrs: number[]): Question[] {
  return nrs.map((n) => BY_NR.get(n)).filter((q): q is Question => Boolean(q))
}
