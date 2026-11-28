import { useEffect, useRef } from 'react'
import { Link } from 'react-router'
import { eventDates, eventLocation, site } from '../config/site'
import { PoweredBy } from '../components/PoweredBy'
import { TicketButton } from '../components/TicketButton'
import { HeroArtists } from '../components/HeroArtists'
import { Ridge } from '../components/Ridge'
import { ArrowRight } from '../components/Icons'
import { gsap, prefersReducedMotion } from '../lib/motion'
import { afterIntro, SplitText } from '../lib/animations'
import './Hero.css'

export function Hero() {
  const root = useRef<HTMLElement>(null)
  const { facts } = site

  // Intro (after the preloader) + scroll parallax.
  useEffect(() => {
    if (!root.current || prefersReducedMotion()) return
    let split: SplitText | null = null
    const ctx = gsap.context(() => {
      gsap.set('.hero__content, .hero__facts', { autoAlpha: 0 })
      gsap.set('.hero__media', { scale: 1.2 })
    }, root)

    const cancel = afterIntro(() => {
      ctx.add(() => {
        split = SplitText.create('.hero__line-inner', { type: 'words,chars', mask: 'chars' })
        gsap.set('.hero__content, .hero__facts', { autoAlpha: 1 })
        gsap
          .timeline({ defaults: { ease: 'expo.out' } })
          .to('.hero__media', { scale: 1, duration: 2.8, ease: 'power3.out' }, 0)
          .from(split.chars, { yPercent: 120, duration: 1.2, stagger: 0.016 }, 0.15)
          .from('.hero__eyebrow', { y: 18, opacity: 0, duration: 1 }, 0.5)
          .from('.hero__foot > *', { y: 30, opacity: 0, duration: 1.1, stagger: 0.1 }, 0.75)
          .from('.hero__fact', { y: 26, opacity: 0, duration: 1, stagger: 0.12 }, 0.9)
          .from('.hero__side', { x: 60, opacity: 0, duration: 1.4 }, 0.6)

        gsap.to('.hero__media', {
          yPercent: 12,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
        })
        gsap.to('.hero__content', {
          yPercent: -14,
          opacity: 0.1,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
        })
      })
    })
    return () => {
      cancel()
      ctx.revert()
      split?.revert()
    }
  }, [])

  return (
    <section id="home" className="hero" ref={root} aria-labelledby="hero-title">
      <div className="hero__media" aria-hidden="true">
        <picture>
          <source media="(max-width: 760px)" srcSet="/media/img/hero-bg-sm.webp" type="image/webp" />
          <source srcSet="/media/img/hero-bg.webp" type="image/webp" />
          <img className="hero__img" src="/media/img/hero-bg.jpg" alt="" fetchPriority="high" />
        </picture>
      </div>
      <div className="hero__shade" aria-hidden="true" />
      <div className="hero__grain" aria-hidden="true" />

      <div className="hero__content">
        <div className="hero__main">
        <p className="eyebrow hero__eyebrow">
          {site.event.name} &nbsp;·&nbsp; {eventLocation()}
        </p>

        <h1 id="hero-title" className="hero__title display">
          <span className="hero__line">
            <span className="hero__line-inner">Book your</span>
          </span>
          <span className="hero__line hero__line--2">
            <span className="hero__line-inner">
              <span className="accent">favourite</span> artist
            </span>
          </span>
          <span className="hero__line hero__line--3">
            <span className="hero__line-inner">
              on one <span className="hero__click">click</span>
            </span>
          </span>
        </h1>

        <div className="hero__foot">
          <div className="hero__when">
            <PoweredBy className="hero__powered" />
          </div>
          <div className="hero__actions">
            <Link to="/artists" className="btn btn--ghost" data-magnetic="0.25">
              Explore Artists <ArrowRight className="btn__arrow" />
            </Link>
            <TicketButton icon magnetic="0.25" />
          </div>
        </div>
        </div>
        <aside className="hero__side" aria-label="Featured artists">
          <HeroArtists />
        </aside>
      </div>

      <div className="hero__ridge">
        <Ridge variant="hero" immediate delay={0.9} className="hero__ridge-line" />
        <ul className="hero__facts" aria-label="Event highlights">
          <li className="hero__fact">
            <strong>{facts.artists}</strong>
            <span>Artists</span>
          </li>
          <li className="hero__fact">
            <strong>{site.event.datesShort}</strong>
            <span>{eventDates()}</span>
          </li>
          <li className="hero__fact">
            <strong>{site.event.destination}</strong>
            <span>
              {facts.region}, {facts.province}
            </span>
          </li>
        </ul>
      </div>
    </section>
  )
}
