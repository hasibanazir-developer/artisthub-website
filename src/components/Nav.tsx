import { useEffect, useState, type CSSProperties, type MouseEvent } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import logo from '../assets/brand/artisthub-logo.png'
import { nav } from '../config/site'
import { TicketButton } from './TicketButton'
import { scrollToElement, stopScroll } from '../lib/motion'
import { PoweredBy } from './PoweredBy'
import './Nav.css'

/** Menu item → its preview section on the Home page. */
const HOME_SECTIONS: Record<string, string> = {
  '/about': 'home-about',
  '/artists': 'home-artists',
  '/experience': 'home-experience',
  '/#what-we-do': 'what-we-do',
  '/location': 'home-location',
  '/contact': 'home-contact',
}

export function Nav() {
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)
  const { pathname } = useLocation()

  // Solid background after scrolling a little. The bar always stays visible (client request).
  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [pathname])

  // Scroll-spy on Home: the page flows in menu order (About → Artists → … → Contact), so the
  // underline follows the preview section in view. Stores the matching menu item's `to`.
  const [spy, setSpy] = useState<string | null>(null)
  useEffect(() => {
    if (pathname !== '/') return
    const entries = Object.entries(HOME_SECTIONS)
    const onScroll = () => {
      const mid = window.innerHeight * 0.45
      const hit = entries.find(([, id]) => {
        const r = document.getElementById(id)?.getBoundingClientRect()
        return r ? r.top <= mid && r.bottom >= mid : false
      })
      setSpy(hit ? hit[0] : null)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [pathname])
  const onHome = pathname === '/'
  const hashActive = (to: string) => onHome && spy === to

  // Close the mobile menu whenever the route changes.
  const [prevPath, setPrevPath] = useState(pathname)
  if (prevPath !== pathname) {
    setPrevPath(pathname)
    setOpen(false)
  }

  // Lock scroll + Escape to close the mobile menu.
  useEffect(() => {
    stopScroll(open)
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const close = () => setOpen(false)
  // "/#what-we-do" while already on "/": the URL won't change, so scroll ourselves.
  const onHashClick = (e: MouseEvent, to: string) => {
    const [path, id] = to.split('#')
    if ((path || '/') !== pathname) return
    const el = document.getElementById(id)
    if (!el) return
    e.preventDefault()
    window.history.replaceState(null, '', to)
    scrollToElement(el)
  }
  const linkClass =
    (to: string) =>
    ({ isActive }: { isActive: boolean }) =>
      `nav__link${(onHome ? (to === '/' ? !spy : spy === to) : isActive) ? ' is-active' : ''}`

  return (
    <header
      className={['nav', solid && 'nav--solid', open && 'nav--open']
        .filter(Boolean)
        .join(' ')}
    >
      <div className="nav__bar">
        <Link to="/" className="nav__logo" aria-label="ArtistHub — home" onClick={close}>
          <img src={logo} alt="ArtistHub" width={1258} height={587} />
        </Link>

        <nav className="nav__links" aria-label="Primary">
          <ul>
            {nav.map((item) => (
              <li key={item.to}>
                {item.to.includes('#') ? (
                  <Link
                    to={item.to}
                    className={`nav__link${hashActive(item.to) ? ' is-active' : ''}`}
                    aria-current={hashActive(item.to) ? 'location' : undefined}
                    onClick={(e) => onHashClick(e, item.to)}
                  >
                    {item.label}
                  </Link>
                ) : (
                  <NavLink to={item.to} end={item.to === '/'} className={linkClass(item.to)}>
                    {item.label}
                  </NavLink>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="nav__actions">
          <TicketButton className="btn btn--red nav__cta" arrow={false} onOpen={close} />
          <button
            className="nav__burger"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => !o)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      <div id="mobile-menu" className="nav__overlay" aria-hidden={!open} inert={!open}>
        <ul className="nav__overlay-list">
          {[...nav, { to: '/tickets', label: 'Tickets' }].map((item, i) => (
            <li key={item.to} style={{ '--i': i } as CSSProperties}>
              {item.to.includes('#') ? (
                <Link
                  to={item.to}
                  className="nav__overlay-link"
                  onClick={(e) => {
                    close()
                    onHashClick(e, item.to)
                  }}
                >
                  {item.label}
                </Link>
              ) : (
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) => `nav__overlay-link${isActive ? ' is-active' : ''}`}
                  onClick={close}
                >
                  {item.label}
                </NavLink>
              )}
            </li>
          ))}
        </ul>
        <div className="nav__overlay-foot">
          <TicketButton icon onOpen={close} />
          <PoweredBy />
        </div>
      </div>
    </header>
  )
}
