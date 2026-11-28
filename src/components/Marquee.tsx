import { eventDates, site } from '../config/site'
import './Marquee.css'

/** Continuous scrolling strip of event keywords (sits right under the hero). */
export function Marquee() {
  const { facts, event, poweredBy } = site
  const items = [
    event.name,
    event.destination,
    eventDates(),
    `${facts.days} Days & ${facts.nights} Nights`,
    `${facts.artists} Artists`,
    'Live Music',
    `${facts.region}, ${facts.province}`,
    `Powered by ${poweredBy.name}`,
  ]
  const row = (hidden: boolean) => (
    <ul className="marquee__row" aria-hidden={hidden || undefined}>
      {items.map((t) => (
        <li key={t}>
          <span className="marquee__text">{t}</span>
          <span className="marquee__dot" aria-hidden="true" />
        </li>
      ))}
    </ul>
  )
  return (
    <div className="marquee" role="region" aria-label="Event highlights">
      <div className="marquee__track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  )
}
