import { useEffect, useRef } from 'react'
import { site } from '../config/site'
import { gsap, prefersReducedMotion } from '../lib/motion'
import { Ridge } from '../components/Ridge'
import { Countdown } from '../components/Countdown'
import { ArtistFaces } from './HighlightsExtras'
import './Highlights.css'

const pad = (n: number) => String(n).padStart(2, '0')
const EXTRAS = [<ArtistFaces key="a" />]

export function Highlights() {
  const root = useRef<HTMLElement>(null)
  const { facts } = site

  const rows = [
    { big: facts.artists, count: parseInt(facts.artists, 10), suffix: '+', label: 'Artists', note: 'Live performances across the weekend' },
  ] as { big: string; count?: number; pad?: boolean; suffix?: string; label: string; note: string }[]

  useEffect(() => {
    if (!root.current || prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.hl__row').forEach((row, i) => {
        const fromX = i % 2 === 0 ? -80 : 80
        const tl = gsap.timeline({
          scrollTrigger: { trigger: row, start: 'top 85%' },
          defaults: { ease: 'expo.out' },
        })
        tl.from(row.querySelector('.hl__big'), { xPercent: fromX / 4, opacity: 0, duration: 1.6 })
          .from(row.querySelectorAll('.hl__label, .hl__note'), { y: 20, opacity: 0, duration: 1, stagger: 0.08 }, 0.25)
          .from(row.querySelectorAll('.hl__extra'), { x: i % 2 === 0 ? 80 : -80, opacity: 0, duration: 1.4 }, 0.3)
          .from(row, { '--rule': 0, duration: 1.6, ease: 'power3.inOut' }, 0)

        const counter = row.querySelector<HTMLElement>('[data-count]')
        if (counter) {
          const target = Number(counter.dataset.count)
          const shouldPad = counter.dataset.pad === 'true'
          const suffix = counter.dataset.suffix ?? ''
          const obj = { v: 0 }
          tl.to(
            obj,
            {
              v: target,
              duration: 1.4,
              ease: 'power2.out',
              onUpdate: () => {
                const n = Math.round(obj.v)
                counter.textContent = (shouldPad ? pad(n) : String(n)) + suffix
              },
            },
            0.1,
          )
        }
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section className="hl" ref={root} aria-labelledby="hl-title">
      <div className="container">
        <header className="hl__head">
          <div className="hl__head-copy">
            <p className="eyebrow">Event Highlights</p>
            <h2 id="hl-title" className="hl__title display" data-skew>
              Three days.
              <br />
              <span className="hl__title-2">
                Two nights. <span className="accent">One stage.</span>
              </span>
            </h2>
          </div>
          <div className="hl__timer">
            <Countdown />
          </div>
        </header>

        <Ridge variant="soft" className="hl__ridge" />

        <ol className="hl__list">
          {rows.map((r, i) => (
            <li key={r.label} className={`hl__row ${i % 2 ? 'hl__row--alt' : ''}`}>
              <span
                className="hl__big display"
                data-count={r.count ?? undefined}
                data-pad={r.pad ? 'true' : undefined}
                data-suffix={r.suffix}
              >
                {r.big}
              </span>
              <span className="hl__meta">
                <span className="hl__label">{r.label}</span>
                <span className="hl__note">{r.note}</span>
              </span>
              {EXTRAS[i] && <span className="hl__extra">{EXTRAS[i]}</span>}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
