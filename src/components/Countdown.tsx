import { useEffect, useState } from 'react'
import { eventDates, eventStartISO, site } from '../config/site'
import './Countdown.css'

type Parts = { d: number; h: number; m: number; s: number }

function partsUntil(target: number): Parts | null {
  const diff = target - Date.now()
  if (diff <= 0) return null
  const s = Math.floor(diff / 1000)
  return { d: Math.floor(s / 86400), h: Math.floor((s % 86400) / 3600), m: Math.floor((s % 3600) / 60), s: s % 60 }
}

/** One digit that rolls in from below whenever it changes. */
function Digit({ value }: { value: string }) {
  return (
    <span className="cd__digit">
      <span key={value} className="cd__digit-in">
        {value}
      </span>
    </span>
  )
}

function Unit({ value, label, min = 2 }: { value: number; label: string; min?: number }) {
  const str = String(value).padStart(min, '0')
  return (
    <div className="cd__unit">
      <span className="cd__num" aria-hidden="true">
        {str.split('').map((ch, i) => (
          <Digit key={i} value={ch} />
        ))}
      </span>
      <span className="cd__label">{label}</span>
    </div>
  )
}

/**
 * Countdown to the event start (from site.event: dates + year).
 * While the year is unconfirmed it shows the confirmed dates instead.
 */
export function Countdown({ className = '' }: { className?: string }) {
  const iso = eventStartISO()
  const target = iso ? new Date(iso).getTime() : NaN
  const [parts, setParts] = useState<Parts | null>(() => (Number.isFinite(target) ? partsUntil(target) : null))

  useEffect(() => {
    if (!Number.isFinite(target)) return
    const id = window.setInterval(() => setParts(partsUntil(target)), 1000)
    return () => window.clearInterval(id)
  }, [target])

  if (!Number.isFinite(target)) {
    return (
      <div className={`cd cd--pending ${className}`}>
        <span className="cd__kicker">
          <i className="cd__live" /> {site.event.name} · {site.event.destination}
        </span>
        <p className="cd__pending display">
          <span className="accent">{eventDates()}</span>
        </p>
      </div>
    )
  }

  if (!parts) {
    return (
      <div className={`cd cd--pending ${className}`}>
        <span className="cd__kicker">
          <i className="cd__live" /> Live now
        </span>
        <p className="cd__pending display">{site.event.name} is live</p>
      </div>
    )
  }

  return (
    <div className={`cd ${className}`} role="timer" aria-label={`${parts.d} days ${parts.h} hours ${parts.m} minutes until ${site.event.name}`}>
      <span className="cd__kicker">
        <i className="cd__live" /> Countdown to {site.event.name}
      </span>
      <div className="cd__row">
        <Unit value={parts.d} label="Days" />
        <span className="cd__sep" aria-hidden="true">:</span>
        <Unit value={parts.h} label="Hours" />
        <span className="cd__sep" aria-hidden="true">:</span>
        <Unit value={parts.m} label="Minutes" />
        <span className="cd__sep" aria-hidden="true">:</span>
        <Unit value={parts.s} label="Seconds" />
      </div>
      <span className="cd__when">
        {eventDates()} · {site.event.destination}
      </span>
    </div>
  )
}
