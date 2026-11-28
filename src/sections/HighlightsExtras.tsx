import type { CSSProperties } from 'react'
import { Link } from 'react-router'
import { artists } from '../data/artists'
import { site } from '../config/site'

const faces = artists.filter((a) => a.featured && a.photo).slice(0, 7)

/** 15+ Artists → floating stack of artist portraits + "more" bubble. */
export function ArtistFaces() {
  return (
    <Link to="/artists" className="hlx hlx--faces" aria-label={`See all ${site.facts.roster} artists`}>
      <span className="hlx__faces">
        {faces.map((a, i) => (
          <span key={a.slug} className="hlx__face" style={{ '--i': i } as CSSProperties} title={a.name}>
            <img src={`${a.photo}-sm.webp`} alt="" loading="lazy" />
          </span>
        ))}
        <span className="hlx__face hlx__face--more" style={{ '--i': faces.length } as CSSProperties}>
          {site.facts.roster}
        </span>
      </span>
      <span className="hlx__caption">Meet the lineup →</span>
    </Link>
  )
}
