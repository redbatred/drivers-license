/** Lightweight fallback shown while a lazily-loaded route chunk arrives. */
export function PageLoader() {
  return (
    <div className="page-loader" aria-live="polite" aria-busy="true">
      <span className="page-loader-dot" />
      <span className="page-loader-dot" />
      <span className="page-loader-dot" />
    </div>
  )
}
