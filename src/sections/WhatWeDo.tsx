import { useEffect, useRef, type ReactNode } from 'react'
import { Link } from 'react-router'
import { site } from '../config/site'
import { initReveals } from '../lib/animations'
import { ArrowRight } from '../components/Icons'
import './WhatWeDo.css'

type Service = { title: string; text: string; icon: ReactNode; to: string; cta: string }

const icon = (d: string) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
)

const SERVICES: Service[] = [
  {
    title: 'Artist Booking',
    text: `Choose from ${site.facts.roster} artists — pop, rock, folk, Sufi and qawwali — and book your favourite in one click on WhatsApp.`,
    icon: icon('M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3Zm7 8a7 7 0 0 1-14 0M12 18v3m-4 0h8'),
    to: '/artists',
    cta: 'Browse artists',
  },
  {
    title: 'Live Events',
    text: `${site.event.name} in ${site.event.destination}: ${site.facts.artists} artists, ${site.facts.days} days and ${site.facts.nights} nights of live music, lights and good company on one stage.`,
    icon: icon('M9 18V5l12-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm12-2a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z'),
    to: '/experience',
    cta: 'See the experience',
  },
  {
    title: 'Watch & Listen',
    text: 'Every artist has a profile with a performance video and their official Spotify tracks — hear them before you book.',
    icon: icon('M5 3l14 9-14 9V3Z'),
    to: '/artists',
    cta: 'Open a profile',
  },
  {
    title: 'Tickets & Bookings',
    text: 'Individual, couple or group — send your details on WhatsApp and our team shares ticket and payment details.',
    icon: icon('M3 8a2 2 0 0 0 2-2h14a2 2 0 0 0 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 0-2 2H5a2 2 0 0 0-2-2v-2a2 2 0 0 0 0-4V8Zm7-2v12'),
    to: '/tickets',
    cta: 'Get tickets',
  },
]

/** "What We Do" — four service cards on the Home page. */
export function WhatWeDo() {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => (ref.current ? initReveals(ref.current) : undefined), [])
  return (
    <section id="what-we-do" className="wwd" ref={ref} aria-labelledby="wwd-title">
      <div className="container">
        <div className="wwd__head">
          <div>
            <p className="eyebrow" data-reveal="fade">
              What We Do
            </p>
            <h2 id="wwd-title" className="wwd__title display" data-split="chars">
              Music, made <span className="accent">easy</span>
            </h2>
          </div>
          <p className="wwd__intro" data-reveal="up">
            ArtistHub connects you with the artists you love — discover them, watch them perform, and book them or your tickets
            in one click.
          </p>
        </div>
        <div className="wwd__grid" data-reveal="up" data-stagger>
          {SERVICES.map((s, i) => (
            <Link key={s.title} to={s.to} className="wwd__card">
              <span className="wwd__top">
                <span className="wwd__num">{String(i + 1).padStart(2, '0')}</span>
                <span className="wwd__icon">{s.icon}</span>
              </span>
              <h3 className="wwd__card-title">{s.title}</h3>
              <p>{s.text}</p>
              <span className="wwd__cta">
                {s.cta} <ArrowRight className="btn__arrow" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
