import { useEffect, useRef } from 'react'
import { eventDates, eventLocation, site } from '../config/site'
import { useMeta } from '../lib/useMeta'
import { initReveals } from '../lib/animations'
import { PageHero } from '../components/PageHero'
import { TicketButton } from '../components/TicketButton'
import { TicketsCTA } from '../sections/HomePreviews'
import './LocationPage.css'

/** Verified travel facts (Wikipedia: Shogran). */
const FACTS = [
  { k: 'Destination', v: 'Shogran' },
  { k: 'District', v: 'Mansehra, KPK' },
  { k: 'Region', v: 'North Pakistan' },
  { k: 'From Balakot', v: '34 km' },
  { k: 'From Islamabad', v: '≈ 212 km', sub: 'by road' },
  { k: 'Duration', v: `${site.facts.days} Days & ${site.facts.nights} Nights` },
]

const TIPS = [
  {
    title: 'Pack warm',
    text: 'Late-December nights are cold. Bring warm layers, a jacket and comfortable shoes for the weekend.',
  },
  {
    title: 'Plan the drive',
    text: 'The route runs from Islamabad via Balakot. Leave early and keep extra time for the road.',
  },
  {
    title: 'More details soon',
    text: 'Exact venue, meeting points and travel information will be shared on WhatsApp with your booking.',
  },
]

export default function LocationPage() {
  const root = useRef<HTMLDivElement>(null)
  useEffect(() => (root.current ? initReveals(root.current) : undefined), [])
  useMeta({
    title: 'Location',
    description: `${site.event.name} takes place in ${eventLocation()} on ${eventDates()}. Travel notes and venue updates.`,
  })

  return (
    <div ref={root}>
      <PageHero
        crumb="Location"
        eyebrow="Location"
        title={
          <>
            <span className="accent">{site.event.destination}</span>, {site.facts.province}
          </>
        }
        intro={`${site.event.name} · ${eventLocation()} · ${eventDates()}.`}
        image="/media/img/festival-audience-still.webp"
      />

      <section className="loc loc--facts" aria-labelledby="loc-facts-title">
        <div className="container loc__facts-grid">
          <div>
            <p className="eyebrow" data-reveal="fade">
              At a glance
            </p>
            <h2 id="loc-facts-title" className="loc__h2 display" data-split="chars">
              Where the <span className="accent">music</span> happens
            </h2>
            <p className="loc__text" data-reveal="up">
              {site.event.name} takes place in {site.event.destination}, Mansehra District, Khyber Pakhtunkhwa — about 34 km from
              Balakot and around 212 km by road from Islamabad. {site.facts.artists} artists, {site.facts.days} days and{' '}
              {site.facts.nights} nights of live music on {eventDates()}.
            </p>
          </div>
          <dl className="loc__facts" data-reveal="up" data-stagger>
            {FACTS.map((f) => (
              <div key={f.k} className="loc__fact">
                <dt>{f.k}</dt>
                <dd>
                  {f.v}
                  {f.sub && <small>{f.sub}</small>}
                </dd>
              </div>
            ))}
            <div className="loc__fact loc__fact--accent">
              <dt>Event dates</dt>
              <dd>{eventDates()}</dd>
            </div>
            <div className="loc__fact">
              <dt>Venue</dt>
              <dd>
                Announced soon
                <small>Exact venue to be confirmed</small>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="loc loc--tips" aria-labelledby="loc-tips-title">
        <div className="container">
          <p className="eyebrow" data-reveal="fade">
            Getting there
          </p>
          <h2 id="loc-tips-title" className="loc__h2 display" data-split="chars">
            Travel <span className="accent">notes</span>
          </h2>
          <ol className="loc__tips" data-reveal="up" data-stagger>
            {TIPS.map((t, i) => (
              <li key={t.title}>
                <span className="loc__tip-num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{t.title}</h3>
                <p>{t.text}</p>
              </li>
            ))}
          </ol>

          <div className="loc__map" data-reveal="up">
            <div>
              <p className="loc__map-title display">Map &amp; exact venue</p>
              <p>The map will appear here once the venue is confirmed. Book now and we'll share the details on WhatsApp.</p>
            </div>
            <TicketButton icon />
          </div>
        </div>
      </section>

      <TicketsCTA />
    </div>
  )
}
