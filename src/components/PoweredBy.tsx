import { site } from '../config/site'
import './PoweredBy.css'

/**
 * "[logo] Powered by Junglehouse": official logo (from their Instagram profile picture)
 * comes first, then the label and name. Without `site.poweredBy.logo` only the text shows.
 */
export function PoweredBy({ className = '' }: { className?: string }) {
  const { name, logo, url } = site.poweredBy
  const nameEl = <span className="powered__name">{name}</span>
  return (
    <p className={`powered ${className}`}>
      {logo && <img className="powered__logo" src={logo} alt="" width={150} height={150} />}
      <span className="powered__label">Powered by</span>
      {url ? (
        <a href={url} target="_blank" rel="noopener noreferrer" aria-label={`${name} on Instagram (opens in a new tab)`}>
          {nameEl}
        </a>
      ) : (
        nameEl
      )}
    </p>
  )
}
