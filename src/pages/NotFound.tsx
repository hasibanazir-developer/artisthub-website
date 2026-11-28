import { Link } from 'react-router'
import { useMeta } from '../lib/useMeta'
import { ArrowRight } from '../components/Icons'

export default function NotFound() {
  useMeta({ title: 'Page not found', description: 'This page does not exist on ArtistHub.' })
  return (
    <section className="state">
      <div>
        <p className="state__code display" aria-hidden="true">
          404
        </p>
        <h1 className="state__title display">Lost in the crowd</h1>
        <p className="state__text">The page you're looking for doesn't exist or has moved. Let's get you back to the music.</p>
        <div className="state__actions">
          <Link to="/" className="btn btn--red">
            Back home <ArrowRight className="btn__arrow" />
          </Link>
          <Link to="/artists" className="btn btn--ghost">
            Browse artists
          </Link>
        </div>
      </div>
    </section>
  )
}
