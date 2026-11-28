import { Link } from 'react-router'
import type { Artist } from '../data/artists'
import { initials } from '../lib/initials'
import { PlayIcon, SpotifyIcon } from './Icons'

type Props = {
  artist: Artist
  variant?: 'feature' | 'grid'
}

/** Artist card: portrait with name overlay, details row, View Profile + Spotify. Links to /artists/:slug. */
export function ArtistCard({ artist, variant = 'grid' }: Props) {
  const feature = variant === 'feature'
  const href = `/artists/${artist.slug}`
  return (
    <article className={`acard acard--${variant}`}>
      <Link to={href} className="acard__media" aria-label={`View ${artist.name}'s profile`}>
        {artist.photo ? (
          <img
            src={`${artist.photo}${feature ? '' : '-sm'}.webp`}
            alt=""
            loading="lazy"
            decoding="async"
            width={feature ? 640 : 320}
            height={feature ? 640 : 320}
          />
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
      </Link>

      <div className="acard__body">
        <div className="acard__info">
          {artist.video ? (
            <span>
              <PlayIcon width={11} height={11} /> Performance video
            </span>
          ) : (
            <span>{artist.genres.slice(0, 2).join(' · ')}</span>
          )}
          <span className="acard__spotify">{artist.genres.length > 1 ? artist.genres[1] : ''}</span>
        </div>
        <div className="acard__actions">
          <Link to={href} className="acard__btn acard__btn--ghost">
            View Profile
          </Link>
          <a
            className="acard__btn acard__btn--red"
            href={`https://open.spotify.com/artist/${artist.spotifyId}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${artist.name} on Spotify (opens in a new tab)`}
          >
            <SpotifyIcon width={14} height={14} /> Spotify
          </a>
        </div>
      </div>
    </article>
  )
}
