import { useEffect, useRef } from 'react'
import { Link, useParams } from 'react-router'
import { artists } from '../data/artists'
import { eventDates, site } from '../config/site'
import { useMeta } from '../lib/useMeta'
import { initReveals } from '../lib/animations'
import { initials } from '../lib/initials'
import { ArtistCard } from '../components/ArtistCard'
import { VideoFacade } from '../components/VideoFacade'
import { TicketButton } from '../components/TicketButton'
import { ArrowRight, PlayIcon, SpotifyIcon } from '../components/Icons'
import NotFound from './NotFound'
import '../sections/Artists.css'
import './ArtistProfile.css'

const sorted = [...artists].sort((a, b) => a.name.localeCompare(b.name))

export default function ArtistProfile() {
  const { slug } = useParams()
  const artist = artists.find((a) => a.slug === slug)
  const root = useRef<HTMLDivElement>(null)

  useMeta({
    title: artist ? artist.name : 'Artist not found',
    description: artist
      ? `${artist.name} — ${artist.genres.join(', ')}. ${artist.bio ? artist.bio.text.split('. ')[0] + '.' : ''} Book tickets for ${site.event.name}, ${site.event.destination}, ${eventDates()}.`.replace(/\s+/g, ' ')
      : 'This artist could not be found on ArtistHub.',
    image: artist?.photo ? `${artist.photo}.webp` : undefined,
  })

  useEffect(() => (root.current ? initReveals(root.current) : undefined), [slug])

  if (!artist) return <NotFound />

  const idx = sorted.findIndex((a) => a.slug === artist.slug)
  const prev = sorted[(idx - 1 + sorted.length) % sorted.length]
  const next = sorted[(idx + 1) % sorted.length]
  const more = artists
    .filter((a) => a.slug !== artist.slug && a.genres[0] === artist.genres[0] && a.photo)
    .slice(0, 4)
  const spotifyUrl = `https://open.spotify.com/artist/${artist.spotifyId}`

  return (
    <>
    <div className="aprof" ref={root} key={artist.slug}>
      {/* ——— Header ——— */}
      <header className="aprof__head">
        {artist.photo && (
          <div className="aprof__backdrop" style={{ backgroundImage: `url(${artist.photo}.webp)` }} aria-hidden="true" />
        )}
        <div className="container aprof__grid">
          <figure className="acard acard--feature aprof__card" data-reveal="up">
            <div className="acard__media aprof__card-media">
              {artist.photo ? (
                <img src={`${artist.photo}.webp`} alt={artist.name} fetchPriority="high" />
              ) : (
                <span className="acard__mono" aria-hidden="true">
                  {initials(artist.name)}
                </span>
              )}
              <span className="acard__fade" aria-hidden="true" />
              <span className="acard__overlay">
                <span className="acard__genre">{artist.genres[0]}</span>
                <span className="acard__name">{artist.name}</span>
              </span>
            </div>
            <figcaption className="acard__body">
              <span className="acard__info aprof__card-info">
                {artist.video ? (
                  <span>
                    <PlayIcon width={11} height={11} /> Performance video
                  </span>
                ) : (
                  <span>{artist.genres.join(' · ')}</span>
                )}
                <span className="acard__spotify">
                  <SpotifyIcon width={13} height={13} /> Spotify
                </span>
              </span>
            </figcaption>
          </figure>

          <div className="aprof__info">
            <nav className="aprof__crumbs" aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              <span aria-hidden="true">/</span>
              <Link to="/artists">Artists</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{artist.name}</span>
            </nav>
            <p className="aprof__genre" data-reveal="fade">
              {artist.genres.join(' · ')}
            </p>
            <h1 className="aprof__name display" data-split="chars">
              {artist.name}
            </h1>
            {artist.bio && (
              <p className="aprof__bio" data-reveal="up">
                {artist.bio.text}
              </p>
            )}

            <div className="aprof__tags" data-reveal="up">
              {artist.genres.map((g) => (
                <span key={g} className="aprof__tag">
                  {g}
                </span>
              ))}
              {artist.video && (
                <a href="#performance" className="aprof__tag">
                  <PlayIcon width={11} height={11} /> Watch performance
                </a>
              )}
            </div>

            <div className="aprof__actions" data-reveal="up">
              <TicketButton icon artist={artist.name} label={`Book tickets — ${artist.name}`}>
                Book Tickets
              </TicketButton>
              <a className="btn btn--ghost" href={spotifyUrl} target="_blank" rel="noopener noreferrer">
                <SpotifyIcon width={18} height={18} /> Listen on Spotify
              </a>
            </div>

            <p className="aprof__event" data-reveal="fade">
              <span className="aprof__dot" aria-hidden="true" />
              {site.event.name} · {site.event.destination}, {site.facts.province} · {eventDates()}
            </p>
          </div>
        </div>
      </header>

      {/* ——— Performance video ——— */}
      {artist.video && (
        <section id="performance" className="aprof__section" aria-labelledby="perf-title">
          <div className="container">
            <div className="aprof__section-head">
              <p className="eyebrow" data-reveal="fade">
                Performance
              </p>
              <h2 id="perf-title" className="aprof__h2 display" data-split="chars">
                Watch {artist.name.split(' ')[0]} <span className="accent">live</span>
              </h2>
            </div>
            <figure className="aprof__video" data-reveal="up">
              <VideoFacade id={artist.video.id} title={artist.video.title} />
              <figcaption>
                {artist.video.title} — <span>{artist.video.channel}</span> · YouTube
              </figcaption>
            </figure>
          </div>
        </section>
      )}

      {/* ——— Listen ——— */}
      <section id="listen" className="aprof__section aprof__section--alt" aria-labelledby="listen-title">
        <div className="container aprof__listen">
          <div>
            <p className="eyebrow" data-reveal="fade">
              Listen
            </p>
            <h2 id="listen-title" className="aprof__h2 display" data-split="chars">
              Top <span className="accent">tracks</span>
            </h2>
            <p className="aprof__muted" data-reveal="up">
              Official {artist.name} profile on Spotify. Press play for previews, or open Spotify for full tracks.
            </p>
          </div>
          <iframe
            className="aprof__spotify"
            title={`${artist.name} on Spotify`}
            src={`https://open.spotify.com/embed/artist/${artist.spotifyId}?utm_source=generator&theme=0`}
            loading="lazy"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          />
        </div>
        <div className="container">
          <p className="aprof__credit">
            {artist.credit ? (
              <>
                Photo:{' '}
                <a href={artist.credit.url} target="_blank" rel="noopener noreferrer">
                  {artist.credit.author}
                </a>{' '}
                · {artist.credit.license}
              </>
            ) : artist.photo ? (
              'Photo: official artist profile (Spotify)'
            ) : (
              'Photo coming soon'
            )}
          </p>
        </div>
      </section>

      {/* ——— More artists ——— */}
      {more.length > 0 && (
        <section className="aprof__section" aria-labelledby="more-title">
          <div className="container">
            <div className="aprof__more-head">
              <div>
                <p className="eyebrow" data-reveal="fade">
                  More {artist.genres[0]}
                </p>
                <h2 id="more-title" className="aprof__h2 display" data-split="chars">
                  You may also <span className="accent">like</span>
                </h2>
              </div>
              <Link to="/artists" className="more-link">
                <span>All artists</span>
                <ArrowRight className="btn__arrow" />
              </Link>
            </div>
            <div className="aprof__more">
              {more.map((a) => (
                <ArtistCard key={a.slug} artist={a} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ——— Prev / next ——— */}
      <nav className="aprof__pager container" aria-label="Browse artists">
        <Link to={`/artists/${prev.slug}`} className="aprof__pager-link">
          <span>← Previous</span>
          <strong>{prev.name}</strong>
        </Link>
        <Link to={`/artists/${next.slug}`} className="aprof__pager-link aprof__pager-link--next">
          <span>Next →</span>
          <strong>{next.name}</strong>
        </Link>
      </nav>
    </div>
    </>
  )
}
