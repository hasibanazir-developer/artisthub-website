import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { artists } from '../data/artists'
import { eventDates, site } from '../config/site'
import { initReveals } from '../lib/animations'
import { ArtistCard } from '../components/ArtistCard'
import { TicketButton } from '../components/TicketButton'
import { Ridge } from '../components/Ridge'
import { ArrowRight } from '../components/Icons'
import './Artists.css'
import './HomePreviews.css'

function useReveals() {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => (ref.current ? initReveals(ref.current) : undefined), [])
  return ref
}

function MoreLink({ to, children }: { to: string; children: string }) {
  return (
    <Link to={to} className="more-link" data-magnetic="0.2">
      <span>{children}</span>
      <ArrowRight className="btn__arrow" />
    </Link>
  )
}

/** Headliners preview → /artists */
const GENRES = ['All', 'Pop & Rock', 'Singer', 'Folk', 'Sufi & Qawwali', 'International'] as const

export function FeaturedArtistsPreview() {
  const ref = useReveals()
  const [genre, setGenre] = useState<(typeof GENRES)[number]>('All')
  // 'All' = 12 headliners + 4 crowd favourites; a genre = the first 8 artists with photos in it
  const shown =
    genre === 'All'
      ? [
          ...artists.filter((a) => a.featured),
          ...artists.filter((a) => ['Abida Parveen', 'Ali Sethi', 'Momina Mustehsan', 'Hadiqa Kiani'].includes(a.name)),
        ]
      : artists
          .filter((a) => a.photo && a.genres.includes(genre))
          .sort((a, b) => Number(b.featured) - Number(a.featured))
          .slice(0, 8)
  return (
    <section id="home-artists" className="hp hp--artists" ref={ref} aria-labelledby="hp-artists">
      <div className="artists__aura" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <div className="container">
        <div className="hp__head">
          <div>
            <p className="eyebrow" data-reveal="fade">
              Featured Artists
            </p>
            <h2 id="hp-artists" className="hp__title display" data-split="chars">
              The <span className="accent">headliners</span>
            </h2>
            <p className="hp__intro" data-reveal="up">
              Sufi legends, pop icons, rock voices and folk favourites — the names Pakistan sings along to. Open any artist to
              watch a performance, listen on Spotify and book in one click.
            </p>
          </div>
          <MoreLink to="/artists">{`View all ${site.facts.roster} artists`}</MoreLink>
        </div>
        <div className="hp__filters" role="group" aria-label="Filter artists by genre" data-reveal="up">
          {GENRES.map((g) => (
            <button key={g} type="button" className="chip" aria-pressed={genre === g} onClick={() => setGenre(g)}>
              {g}
            </button>
          ))}
        </div>
        <div className="hp__artists" key={genre}>
          {shown.map((a, i) => (
            <div key={a.slug} className="hp__artist-in" style={{ animationDelay: `${i * 45}ms` }}>
              <ArtistCard artist={a} variant="feature" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const XP = [
  { img: 'festival-crowd', title: 'Arrive', text: 'Doors open, the crowd builds.' },
  { img: 'concert-crowd-colour', title: 'Night stage', text: 'Two nights under the lights.' },
  { img: 'fireworks-sky-still', title: 'After hours', text: 'Fireworks and one more song.' },
]

/** Experience preview → /experience */
export function ExperiencePreview() {
  const ref = useReveals()
  const { facts } = site
  return (
    <section id="home-experience" className="hp hp--xp" ref={ref} aria-labelledby="hp-xp">
      <div className="container">
        <div className="hp__head">
          <div>
            <p className="eyebrow" data-reveal="fade">
              The Experience
            </p>
            <h2 id="hp-xp" className="hp__title display" data-split="chars">
              {facts.days} days. {facts.nights} <span className="accent">nights.</span>
            </h2>
            <p className="hp__intro" data-reveal="up">
              Doors open, lights up, the crowd sings back. {site.event.name} is a weekend of live music with the artists you
              love — {facts.days} days, {facts.nights} nights, one stage.
            </p>
          </div>
          <MoreLink to="/experience">Explore the experience</MoreLink>
        </div>
        <div className="hp__xp">
          {XP.map((f, i) => (
            <Link key={f.title} to="/experience" className="hp__xp-card" data-reveal="clip" data-delay={String(i * 0.12)}>
              <img className="hp__fill" src={`/media/img/${f.img}-sm.webp`} alt="" loading="lazy" />
              <span className="hp__xp-copy">
                <span className="hp__xp-title display">{f.title}</span>
                <span>{f.text}</span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

/** Location preview → /location */
export function LocationPreview() {
  const ref = useReveals()
  const { facts } = site
  return (
    <section id="home-location" className="hp hp--loc" ref={ref} aria-labelledby="hp-loc">
      <div className="hp__loc-media" aria-hidden="true">
        <img src="/media/img/hands-lights-still.webp" alt="" loading="lazy" data-speed="0.1" />
      </div>
      <div className="hp__loc-shade" aria-hidden="true" />
      <div className="container hp__loc-inner">
        <p className="eyebrow" data-reveal="fade">
          Location
        </p>
        <h2 id="hp-loc" className="hp__loc-title display" data-split="chars">
          {site.event.destination}
        </h2>
        <p className="hp__loc-big display" aria-hidden="true">
          {facts.province}
        </p>
        <p className="hp__loc-text" data-reveal="up">
          {facts.region}, {facts.province} · {eventDates()}. Venue details and travel information are coming soon.
        </p>
        <MoreLink to="/location">About the location</MoreLink>
      </div>
    </section>
  )
}

/** Closing tickets call-to-action → WhatsApp + /tickets */
/** Closing tickets section. `image` gives it a photo (Home only, so no photo repeats across pages). */
export function TicketsCTA({ image }: { image?: string }) {
  const ref = useReveals()
  const { facts } = site
  return (
    <section className={`hp hp--cta${image ? '' : ' hp--cta-plain'}`} ref={ref} aria-labelledby="hp-cta">
      {image && (
        <div className="hp__cta-media" aria-hidden="true">
          <img className="hp__fill" src={image} alt="" loading="lazy" />
        </div>
      )}
      <div className="hp__cta-shade" aria-hidden="true" />
      <Ridge variant="hero" className="hp__cta-ridge" />
      <div className="container hp__cta-inner">
        <p className="eyebrow" data-reveal="fade">
          Tickets
        </p>
        <h2 id="hp-cta" className="hp__cta-title display" data-split="chars">
          Don't watch it <span className="accent">online.</span>
        </h2>
        <p className="hp__cta-text" data-reveal="up">
          {site.event.name} · {site.event.destination} · {eventDates()}. {facts.artists} artists — book on WhatsApp in one click.
        </p>
        <div className="hp__cta-actions" data-reveal="up" data-delay="0.1">
          <TicketButton icon magnetic="0.25" />
          <Link to="/tickets" className="btn btn--ghost">
            Ticket details
          </Link>
        </div>
      </div>
    </section>
  )
}
