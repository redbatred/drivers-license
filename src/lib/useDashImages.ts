import { useEffect, useState } from 'react'

export type DashImageMap = Record<string, { file: string; confidence?: string }>

let cache: DashImageMap | null = null
let inflight: Promise<DashImageMap> | null = null

function load(): Promise<DashImageMap> {
  if (cache) return Promise.resolve(cache)
  if (inflight) return inflight
  inflight = fetch('/dashboard/mapping.json', { cache: 'no-store' })
    .then((r) => (r.ok ? r.json() : {}))
    .then((json: DashImageMap) => {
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

/** id -> dashboard-symbol image (may be empty until the asset build lands). */
export function useDashImages(): DashImageMap {
  const [map, setMap] = useState<DashImageMap>(cache ?? {})
  useEffect(() => {
    let alive = true
    load().then((m) => alive && setMap(m))
    return () => {
      alive = false
    }
  }, [])
  return map
}
