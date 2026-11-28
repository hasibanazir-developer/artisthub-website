import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { artists } from '../data/artists'
import { prefersReducedMotion } from '../lib/motion'
import { ArrowRight } from './Icons'
import './HeroArtists.css'

const PICKS = artists.filter((a) => a.featured && a.photo)

/** Fanned stack of featured artist cards for the hero's right side; rotates every few seconds. */
export function HeroArtists() {
  const [front, setFront] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused || prefersReducedMotion()) return
    const id = window.setInterval(() => setFront((f) => (f + 1) % PICKS.length), 3200)
    return () => window.clearInterval(id)
  }, [paused])

  return (
    <div className="hart" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="hart__stack">
        {PICKS.map((a, i) => {
          const pos = (i - front + PICKS.length) % PICKS.length // 0 = front
          if (pos > 3) return null
          return (
            <Link
              key={a.slug}
              to={`/artists/${a.slug}`}
              className={`hart__card hart__card--${pos}`}
              aria-hidden={pos !== 0}
              tabIndex={pos === 0 ? 0 : -1}
            >
              <img src={`${a.photo}.webp`} alt="" loading={pos === 0 ? 'eager' : 'lazy'} />
              <span className="hart__fade" aria-hidden="true" />
              <span className="hart__meta">
                <span className="hart__genre">{a.genres[0]}</span>
                <span className="hart__name">{a.name}</span>
              </span>
            </Link>
          )
        })}
      </div>
      <div className="hart__foot">
        <span className="hart__dots" aria-hidden="true">
          {PICKS.map((a, i) => (
            <i key={a.slug} className={i === front ? 'is-on' : ''} />
          ))}
        </span>
        <Link to="/artists" className="hart__all">
          All artists <ArrowRight className="btn__arrow" />
        </Link>
      </div>
    </div>
  )
}
