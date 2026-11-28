import { useEffect, useRef } from 'react'
import { Link } from 'react-router'
import { artists } from '../data/artists'
import { eventDates, site } from '../config/site'
import { gsap, prefersReducedMotion } from '../lib/motion'
import { initReveals, SplitText } from '../lib/animations'
import './About.css'

const PILLARS = [
  { title: `${site.facts.roster} Artists`, text: 'Pop, rock, folk, Sufi and qawwali — the voices Pakistan sings along to, all in one lineup.' },
  { title: 'Watch & Listen', text: 'Every artist has a profile with a performance video and their official Spotify tracks.' },
  { title: 'One-Click Booking', text: 'Tap Book and WhatsApp opens with your message ready. No forms, no waiting.' },
  { title: 'Live Events', text: `${site.event.name} — our live event with ${site.facts.artists} artists, ${site.facts.days} days and ${site.facts.nights} nights.` },
]

const COLLAGE = ['Atif Aslam', 'Abida Parveen', 'Ali Zafar', 'Momina Mustehsan']
  .map((n) => artists.find((a) => a.name === n))
  .filter((a): a is (typeof artists)[number] => !!a && !!a.photo)

export function About() {
  const root = useRef<HTMLElement>(null)
  const { facts } = site

  useEffect(() => {
    if (!root.current) return
    const cleanReveals = initReveals(root.current)
    if (prefersReducedMotion()) return cleanReveals

    let split: SplitText | null = null
    const ctx = gsap.context(() => {
      // Words light up as you read (scrubbed to scroll).
      split = SplitText.create('.about__body', { type: 'words' })
      gsap.fromTo(
        split.words,
        { opacity: 0.16 },
        {
          opacity: 1,
          stagger: 0.08,
          ease: 'none',
          scrollTrigger: { trigger: '.about__body', start: 'top 80%', end: 'bottom 45%', scrub: true },
        },
      )
      gsap.from('.about__pillar', {
        '--rule': 0,
        y: 40,
        opacity: 0,
        duration: 1.2,
        ease: 'expo.out',
        stagger: 0.12,
        scrollTrigger: { trigger: '.about__pillars', start: 'top 85%' },
      })
      gsap.from('.about__tile', {
        y: 60,
        opacity: 0,
        rotate: (i: number) => (i % 2 ? 4 : -4),
        duration: 1.2,
        ease: 'expo.out',
        stagger: 0.1,
        scrollTrigger: { trigger: '.about__collage', start: 'top 85%' },
      })
    }, root)
    return () => {
      cleanReveals()
      ctx.revert()
      split?.revert()
    }
  }, [])

  return (
    <section id="about" className="about" ref={root} aria-labelledby="about-title">
      <div className="container about__grid">
        <div className="about__copy">
          <p className="eyebrow" data-reveal="fade">
            About ArtistHub
          </p>
          <h2 id="about-title" className="about__title display" data-skew>
            <span className="about__t1" data-split="chars">
              Your favourite
            </span>
            <span className="about__t2" data-split="chars" data-delay="0.15">
              artists, <span className="accent">one click</span>
            </span>
          </h2>
          <p className="about__body">
            ArtistHub is where you find the artists you love and book them in one click. Browse {site.facts.roster} singers and
            bands, watch their performances, listen on Spotify, and send your booking straight to WhatsApp. Our live event,{' '}
            {site.event.name}, brings {facts.artists} artists to {site.event.destination}, {facts.province} on {eventDates()}.
          </p>
        </div>

        <div className="about__collage" aria-label="Artists on ArtistHub">
          {COLLAGE.map((a) => (
            <Link key={a.slug} to={`/artists/${a.slug}`} className="about__tile">
              <img src={`${a.photo}.webp`} alt={a.name} loading="lazy" decoding="async" />
              <span className="about__tile-name">{a.name}</span>
            </Link>
          ))}
        </div>
      </div>

      <div className="container">
        <ul className="about__pillars">
          {PILLARS.map((p) => (
            <li key={p.title} className="about__pillar">
              <h3 className="about__pillar-title">{p.title}</h3>
              <p>{p.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
