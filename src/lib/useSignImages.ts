import { useEffect, useState } from 'react'

export interface SignImageEntry {
  file: string
  confidence?: string
}

export type SignImageMap = Record<string, SignImageEntry>

let cache: SignImageMap | null = null
let inflight: Promise<SignImageMap> | null = null

function load(): Promise<SignImageMap> {
  if (cache) return Promise.resolve(cache)
  if (inflight) return inflight
  inflight = fetch('/signs/mapping.json', { cache: 'no-store' })
    .then((r) => (r.ok ? r.json() : {}))
    .then((json: SignImageMap) => {
      const m = json && typeof json === 'object' ? json : {}
      // Only cache a real (non-empty) result, so an early miss can recover.
      if (Object.keys(m).length > 0) cache = m
      return m
    })
    .catch(() => ({}))
    .finally(() => {
      inflight = null
    })
  return inflight
}

/** Returns the nr -> image mapping produced by the asset build (may be empty). */
export function useSignImages(): SignImageMap {
  const [map, setMap] = useState<SignImageMap>(cache ?? {})
  useEffect(() => {
    let alive = true
    load().then((m) => alive && setMap(m))
    return () => {
      alive = false
    }
  }, [])
  return map
}
