import { useEffect, useRef } from 'react'
import { site } from '../config/site'
import { initReveals } from '../lib/animations'
import { LazyVideo } from '../components/LazyVideo'
import { TicketButton } from '../components/TicketButton'
import './ExperienceExtras.css'

function useReveals<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  useEffect(() => (ref.current ? initReveals(ref.current) : undefined), [])
  return ref
}

type Moment = {
  kicker: string
  title: string
  text: string
  img?: { name: string; alt: string }
  video?: string
}

const MOMENTS: Moment[] = [
  {
    kicker: 'The artists',
    title: 'Your favourites, live',
    text: 'Pop icons, Sufi legends and the new voices everyone is talking about — all on one stage.',
    img: { name: 'crowd-lights-still', alt: 'Hands in the air under yellow stage lights' },
  },
  {
    kicker: 'Live performances',
    title: 'The artists, up close',
    text: 'Full live sets from the artists you came for — no screens between you and the voice.',
    video: 'festival-audience',
  },
  {
    kicker: 'Concert atmosphere',
    title: 'Every voice sings back',
    text: 'Hands in the air, the whole crowd on the chorus. The kind of night you feel in your chest.',
    video: 'hands-lights',
  },
  {
    kicker: 'Stage lighting',
    title: 'Built to glow',
    text: 'Beams, haze and colour that turn the valley into a light show once the sun goes down.',
    img: { name: 'concert-crowd-colour', alt: 'Stage lights and screens glowing over a huge crowd' },
  },
  {
    kicker: 'Good company',
    title: 'Your crew, your weekend',
    text: 'Come solo, as a couple or with a group — and leave with new friends and a full playlist.',
    img: { name: 'festival-crowd', alt: 'A festival crowd singing along' },
  },
  {
    kicker: 'Night-time',
    title: 'Lights, all night',
    text: 'Red light, big sound and a crowd that does not want the night to end.',
    img: { name: 'crowd-arms-still', alt: 'Arms raised under blue and red stage lights' },
  },
]

/** Six alternating image/video moments. */
export function Moments() {
  const ref = useReveals<HTMLElement>()
  return (
    <section className="moments" ref={ref} aria-labelledby="moments-title">
      <div className="container">
        <p className="eyebrow" data-reveal="fade">
          Moments
        </p>
        <h2 id="moments-title" className="moments__title display" data-split="chars">
          What it <span className="accent">feels</span> like
        </h2>
        <div className="moments__list">
          {MOMENTS.map((m, i) => (
            <article key={m.kicker} className={`moment${i % 2 ? ' moment--flip' : ''}`}>
              <div className="moment__media" data-reveal="clip">
                {m.video ? (
                  <LazyVideo className="moment__fill" src={`/media/video/${m.video}.mp4`} poster={`/media/img/${m.video}-poster.jpg`} />
                ) : (
                  m.img && (
                    <picture>
                      <source media="(max-width: 760px)" srcSet={`/media/img/${m.img.name}-sm.webp`} type="image/webp" />
                      <source srcSet={`/media/img/${m.img.name}.webp`} type="image/webp" />
                      <img className="moment__fill" src={`/media/img/${m.img.name}.jpg`} alt={m.img.alt} loading="lazy" />
                    </picture>
                  )
                )}
              </div>
              <div className="moment__copy" data-reveal="up">
                <span className="moment__kicker">
                  <span className="moment__num">{String(i + 1).padStart(2, '0')}</span> {m.kicker}
                </span>
                <h3 className="moment__title display">{m.title}</h3>
                <p>{m.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

/** Full-bleed night video band with booking CTA. */
export function NightBand() {
  const ref = useReveals<HTMLElement>()
  const { facts } = site
  return (
    <section className="night" ref={ref} aria-labelledby="night-title">
      <div className="night__media" aria-hidden="true">
        <LazyVideo className="moment__fill" src="/media/video/fireworks-night.mp4" poster="/media/img/fireworks-night-poster.jpg" />
      </div>
      <div className="night__shade" aria-hidden="true" />
      <div className="container night__inner">
        <p className="eyebrow" data-reveal="fade">
          When the sun goes down
        </p>
        <h2 id="night-title" className="night__title display" data-split="chars">
          {facts.nights} nights. One <span className="accent">stage.</span>
        </h2>
        <div data-reveal="up">
          <TicketButton icon magnetic="0.25" />
        </div>
      </div>
    </section>
  )
}
