import { useEffect, useRef } from 'react'
import { Link } from 'react-router'
import { artists } from '../data/artists'
import { site } from '../config/site'
import { initReveals } from '../lib/animations'
import { whatsappBookingUrl } from '../lib/actions'
import { ArrowRight, InstagramIcon, WhatsAppIcon } from '../components/Icons'
import './HomePreviews.css'

/* Short "taste" sections on Home — the full detail lives on each page. */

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

const ABOUT_FACES = ['Rahat Fateh Ali Khan', 'Aima Baig', 'Asim Azhar']
  .map((n) => artists.find((a) => a.name === n))
  .filter((a): a is (typeof artists)[number] => !!a && !!a.photo)

const ABOUT_POINTS = [
  { title: `${site.facts.roster} artists`, text: 'Pop, rock, folk, Sufi and qawwali in one place.' },
  { title: 'Watch & listen', text: 'A performance video and Spotify on every profile.' },
  { title: 'One-click booking', text: 'WhatsApp opens with your message ready.' },
]

/** About preview → /about */
export function AboutPreview() {
  const ref = useReveals()
  return (
    <section id="home-about" className="hp hp--about" ref={ref} aria-labelledby="hp-about">
      <div className="container hp__about">
        <div className="hp__about-copy">
          <p className="eyebrow" data-reveal="fade">
            About ArtistHub
          </p>
          <h2 id="hp-about" className="hp__title display" data-split="chars">
            Where fans meet <span className="accent">their artists</span>
          </h2>
          <p className="hp__intro" data-reveal="up">
            Find the artists you love, watch them perform and book them in one click — and see them live at{' '}
            {site.event.name}.
          </p>
          <ul className="hp__about-points" data-reveal="up" data-stagger>
            {ABOUT_POINTS.map((p) => (
              <li key={p.title}>
                <strong>{p.title}</strong>
                <span>{p.text}</span>
              </li>
            ))}
          </ul>
          <MoreLink to="/about">More about us</MoreLink>
        </div>
        <Link to="/about" className="hp__about-faces" aria-label="More about ArtistHub" data-reveal="up">
          {ABOUT_FACES.map((a, i) => (
            <span key={a.slug} className={`hp__about-face hp__about-face--${i + 1}`}>
              <img src={`${a.photo}.webp`} alt={a.name} loading="lazy" />
            </span>
          ))}
        </Link>
      </div>
    </section>
  )
}

/** Contact preview → /contact */
export function ContactPreview() {
  const ref = useReveals()
  const tel = `tel:${site.contact.phone.replace(/\s/g, '')}`
  const wa = whatsappBookingUrl() ?? undefined
  return (
    <section id="home-contact" className="hp hp--contact" ref={ref} aria-labelledby="hp-contact">
      <div className="container">
        <div className="hp__head">
          <div>
            <p className="eyebrow" data-reveal="fade">
              Contact
            </p>
            <h2 id="hp-contact" className="hp__title display" data-split="chars">
              Let&apos;s <span className="accent">talk</span>
            </h2>
            <p className="hp__intro" data-reveal="up">
              Questions about tickets, artists or the event? Message us on WhatsApp.
            </p>
          </div>
          <MoreLink to="/contact">All contact details</MoreLink>
        </div>
        <div className="hp__contact" data-reveal="up" data-stagger>
          <a className="hp__contact-card" href={wa} target="_blank" rel="noopener noreferrer">
            <span className="hp__contact-icon">
              <WhatsAppIcon width={20} height={20} />
            </span>
            <span className="hp__contact-label">WhatsApp · Tickets &amp; booking</span>
            <span className="hp__contact-value display">{site.contact.phone}</span>
          </a>
          <a className="hp__contact-card" href={tel}>
            <span className="hp__contact-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
              </svg>
            </span>
            <span className="hp__contact-label">Call</span>
            <span className="hp__contact-value display">{site.contact.phone}</span>
          </a>
          <a className="hp__contact-card" href={site.poweredBy.instagram} target="_blank" rel="noopener noreferrer">
            <span className="hp__contact-icon">
              <InstagramIcon width={20} height={20} />
            </span>
            <span className="hp__contact-label">Instagram · {site.poweredBy.name}</span>
            <span className="hp__contact-value display">{site.poweredBy.instagramHandle}</span>
          </a>
        </div>
      </div>
    </section>
  )
}
