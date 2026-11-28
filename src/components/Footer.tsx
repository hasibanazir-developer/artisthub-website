import { Link } from 'react-router'
import logo from '../assets/brand/artisthub-logo.png'
import { eventDates, eventLocation, nav, site } from '../config/site'
import { PoweredBy } from './PoweredBy'
import { whatsappBookingUrl } from '../lib/actions'
import { InstagramIcon, WhatsAppIcon } from './Icons'
import './Footer.css'

const YEAR = new Date().getFullYear()

export function Footer() {
  const wa = whatsappBookingUrl()
  const { contact } = site
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <Link to="/" aria-label="ArtistHub — home">
              <img src={logo} alt="ArtistHub" width={1258} height={587} className="footer__logo" />
            </Link>
            <p className="footer__event">{site.event.name}</p>
            <p>
              {eventLocation()} · {eventDates()}
            </p>
          </div>

          <nav className="footer__col" aria-label="Footer">
            <h2>Explore</h2>
            <ul className="footer__explore">
              {nav.map((n) => (
                <li key={n.to}>
                  <Link to={n.to}>{n.label}</Link>
                </li>
              ))}
              <li>
                <Link to="/tickets">Tickets</Link>
              </li>
            </ul>
          </nav>

          <div className="footer__col">
            <h2>Contact</h2>
            <ul>
              {contact.phone && (
                <li>
                  <a href={`tel:${contact.phone.replace(/\s/g, '')}`}>{contact.phone}</a>
                </li>
              )}
              {wa && (
                <li>
                  <a href={wa} target="_blank" rel="noopener noreferrer">
                    WhatsApp booking
                  </a>
                </li>
              )}
              {contact.email && (
                <li>
                  <a href={`mailto:${contact.email}`}>{contact.email}</a>
                </li>
              )}
              <li>
                <Link to="/contact">All contact details</Link>
              </li>
            </ul>
          </div>

          <div className="footer__col">
            <h2>Follow</h2>
            <ul className="footer__follow">
              <li>
                <a href={site.poweredBy.instagram} target="_blank" rel="noopener noreferrer">
                  <span className="footer__icon">
                    <InstagramIcon width={18} height={18} />
                  </span>
                  <span>
                    {site.poweredBy.instagramHandle}
                    <small>{site.poweredBy.name}</small>
                  </span>
                </a>
              </li>
              {wa && (
                <li>
                  <a href={wa} target="_blank" rel="noopener noreferrer">
                    <span className="footer__icon">
                      <WhatsAppIcon width={18} height={18} />
                    </span>
                    <span>
                      WhatsApp
                      <small>Ticket booking</small>
                    </span>
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <span className="footer__bottom-left">
            <span className="footer__bottom-rule" aria-hidden="true" />
            <PoweredBy />
          </span>
          <span className="footer__bottom-center">© {YEAR} ArtistHub. All rights reserved.</span>
          <span className="footer__bottom-right">
            {site.event.name} · {eventLocation()}
          </span>
        </div>
      </div>
    </footer>
  )
}
