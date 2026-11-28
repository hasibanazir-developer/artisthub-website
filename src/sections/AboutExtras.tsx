import { useEffect, useRef } from 'react'
import { Link } from 'react-router'
import { eventDates, site } from '../config/site'
import { initReveals } from '../lib/animations'
import { ArrowRight } from '../components/Icons'
import './AboutExtras.css'

function useReveals<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  useEffect(() => (ref.current ? initReveals(ref.current) : undefined), [])
  return ref
}

const VISION = [
  {
    title: 'The concept',
    text: 'ArtistHub puts the artists people love on one stage — and makes getting there simple. Pick your favourite, book in one click, and we handle the rest.',
  },
  {
    title: 'The vision',
    text: 'To be the home of live music in Pakistan — one place to discover artists, watch them perform and book them in seconds.',
  },
  {
    title: 'The promise',
    text: 'Real artists, honest information and a booking team that answers on WhatsApp. No hidden steps between you and the music.',
  },
]

/** Concept & vision — editorial statement + three points. */
export function Vision() {
  const ref = useReveals<HTMLElement>()
  return (
    <section className="vision" ref={ref} aria-labelledby="vision-title">
      <div className="container vision__grid">
        <div>
          <p className="eyebrow" data-reveal="fade">
            Concept &amp; Vision
          </p>
          <h2 id="vision-title" className="vision__title display" data-split="words">
            Book your <span className="accent">favourite</span> artist on one click.
          </h2>
        </div>
        <ol className="vision__list" data-reveal="up" data-stagger>
          {VISION.map((v, i) => (
            <li key={v.title}>
              <span className="vision__num">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/** 3 Days & 2 Nights — story of the weekend (no invented schedule). */
export function Timeline() {
  const ref = useReveals<HTMLElement>()
  const { facts } = site
  const steps = [
    { tag: 'Day 01', title: 'Arrive', text: 'Check in, meet your crew and get ready for the weekend.' },
    { tag: 'Night 01', title: 'First lights', text: 'The stage comes alive for the first night of live music.', night: true },
    { tag: 'Day 02', title: 'Meet & unwind', text: 'Good food, good company and time to recharge before night two.' },
    { tag: 'Night 02', title: 'The big night', text: 'A second night under the lights — the one everyone remembers.', night: true },
    { tag: 'Day 03', title: 'Farewell', text: 'Last goodbyes, new friends and a playlist for the drive home.' },
  ]
  return (
    <section className="tl" ref={ref} aria-labelledby="tl-title">
      <div className="container">
        <p className="eyebrow" data-reveal="fade">
          The Weekend
        </p>
        <h2 id="tl-title" className="tl__title display" data-split="chars">
          {facts.days} days &amp; {facts.nights} <span className="accent">nights</span>
        </h2>
        <ol className="tl__track" data-reveal="up" data-stagger>
          {steps.map((s) => (
            <li key={s.tag} className={`tl__step${s.night ? ' tl__step--night' : ''}`}>
              <span className="tl__dot" aria-hidden="true" />
              <span className="tl__tag">{s.tag}</span>
              <h3 className="tl__step-title">{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
        <p className="tl__note">Full programme and set times will be announced with the lineup.</p>
      </div>
    </section>
  )
}

/** Artist Hub Presents event band → /tickets */
export function RegionBand() {
  const ref = useReveals<HTMLElement>()
  const { facts } = site
  return (
    <section className="region" ref={ref} aria-labelledby="region-title">
      <div className="container region__grid">
        <figure className="region__media" data-reveal="clip">
          <img src="/media/img/festival-crowd.webp" alt="A festival crowd singing along" loading="lazy" />
          <figcaption>{site.event.name}</figcaption>
        </figure>
        <div className="region__copy">
          <p className="eyebrow" data-reveal="fade">
            The event
          </p>
          <h2 id="region-title" className="region__title display" data-split="chars">
            {site.event.name.replace(' Presents', '')} <span className="accent">Presents</span>
          </h2>
          <p className="region__text" data-reveal="up">
            Our live event: {facts.artists} artists, {facts.days} days and {facts.nights} nights of music in {site.event.destination},{' '}
            {facts.region}, {facts.province} — on {eventDates()}. Book Individual, Couple or Group tickets on WhatsApp.
          </p>
          <Link to="/tickets" className="more-link" data-reveal="up">
            <span>Get tickets</span>
            <ArrowRight className="btn__arrow" />
          </Link>
        </div>
      </div>
    </section>
  )
}
