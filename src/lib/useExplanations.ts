import { useEffect, useState } from 'react'

export type ExplanationMap = Record<string, string>

let cache: ExplanationMap | null = null
let inflight: Promise<ExplanationMap> | null = null

function load(): Promise<ExplanationMap> {
  if (cache) return Promise.resolve(cache)
  if (inflight) return inflight
  inflight = fetch('/explanations.json', { cache: 'no-store' })
    .then((r) => (r.ok ? r.json() : {}))
    .then((json: ExplanationMap) => {
      const m = json && typeof json === 'object' ? json : {}
      if (Object.keys(m).length > 0) cache = m
      return m
    })
    .catch(() => ({}))
    .finally(() => {
      inflight = null
    })
  return inflight
}

/** nr -> one-sentence explanation of why the answer is correct (may be empty). */
export function useExplanations(): ExplanationMap {
  const [map, setMap] = useState<ExplanationMap>(cache ?? {})
  useEffect(() => {
    let alive = true
    load().then((m) => alive && setMap(m))
    return () => {
      alive = false
    }
  }, [])
  return map
}
