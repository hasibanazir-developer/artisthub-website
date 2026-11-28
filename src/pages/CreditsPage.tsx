import { artists } from '../data/artists'
import { photoCredits, videoCredits } from '../data/credits'
import { useMeta } from '../lib/useMeta'
import { PageHero } from '../components/PageHero'
import './CreditsPage.css'

/** Attribution for every photo and video used on the site (required by CC BY / CC BY-SA licences). */
export default function CreditsPage() {
  useMeta({ title: 'Photo credits', description: 'Credits and licences for photos and videos used on the ArtistHub website.' })
  const photos = Object.entries(photoCredits).sort((a, b) => a[1].title.localeCompare(b[1].title))
  const videos = Object.entries(videoCredits)
  const artistCommons = artists.filter((a) => a.credit)
  const artistSpotify = artists.filter((a) => a.photo && !a.credit).length

  return (
    <>
      <PageHero crumb="Photo credits" eyebrow="Credits" title={<>Photo <span className="accent">credits</span></>} intro="Thank you to the photographers and creators whose work appears on this site." />
      <section className="cr">
        <div className="container">
          <h2 className="cr__h2">Photos</h2>
          <ul className="cr__list">
            {photos.map(([key, c]) => (
              <li key={key}>
                <a href={c.source} target="_blank" rel="noopener noreferrer">
                  {c.title}
                </a>
                <span>
                  {c.author} · {c.license}
                  {c.note ? ` · ${c.note}` : ''}
                </span>
              </li>
            ))}
          </ul>

          <h2 className="cr__h2">Artist photos</h2>
          <ul className="cr__list">
            {artistCommons.map((a) => (
              <li key={a.slug}>
                <a href={a.credit!.url} target="_blank" rel="noopener noreferrer">
                  {a.name}
                </a>
                <span>
                  {a.credit!.author} · {a.credit!.license}
                </span>
              </li>
            ))}
            <li>
              <strong>{artistSpotify} artists</strong>
              <span>Official artist profile images (Spotify)</span>
            </li>
          </ul>

          <h2 className="cr__h2">Videos</h2>
          <ul className="cr__list">
            {videos.map(([key, c]) => (
              <li key={key}>
                <a href={c.source} target="_blank" rel="noopener noreferrer">
                  {c.title}
                </a>
                <span>
                  {c.author} · {c.license}
                </span>
              </li>
            ))}
          </ul>
          <p className="cr__note">Artist performance videos are embedded from YouTube and remain the property of their owners.</p>
        </div>
      </section>
    </>
  )
}
