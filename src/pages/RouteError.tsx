import { isRouteErrorResponse, Link, useRouteError } from 'react-router'
import { Nav } from '../components/Nav'
import NotFound from './NotFound'
import '../layouts/RootLayout.css'

/** Shown when a page fails to load or throws while rendering. */
export default function RouteError() {
  const error = useRouteError()
  if (isRouteErrorResponse(error) && error.status === 404) {
    return (
      <>
        <Nav />
        <NotFound />
      </>
    )
  }
  return (
    <>
      <Nav />
      <section className="state">
        <div>
          <h1 className="state__title display">Something went off-key</h1>
          <p className="state__text">
            This page couldn't load. Check your connection and try again — the rest of ArtistHub is still here.
          </p>
          <div className="state__actions">
            <button type="button" className="btn btn--red" onClick={() => window.location.reload()}>
              Try again
            </button>
            <Link to="/" className="btn btn--ghost">
              Back home
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
