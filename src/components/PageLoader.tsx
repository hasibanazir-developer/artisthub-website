/** Branded fallback while a page's code is loading. */
export function PageLoader() {
  return (
    <div className="state" role="status" aria-live="polite">
      <div className="loader">
        <span className="loader__bar" />
        Loading
      </div>
    </div>
  )
}
