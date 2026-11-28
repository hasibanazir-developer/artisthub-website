import { useEffect, useRef } from 'react'
import { site } from '../config/site'
import { gsap, prefersReducedMotion } from '../lib/motion'
import { initReveals } from '../lib/animations'
import { LazyVideo } from '../components/LazyVideo'
import { TicketButton } from '../components/TicketButton'
import './Experience.css'

type Frame = {
  kicker: string
  title: string
  text: string
  img?: { src: string; sm: string; jpg: string; alt: string }
  video?: { src: string; poster: string }
  place?: string
}

const img = (name: string, alt: string) => ({
  src: `/media/img/${name}.webp`,
  sm: `/media/img/${name}-sm.webp`,
  jpg: `/media/img/${name}.jpg`,
  alt,
})

const FRAMES: Frame[] = [
  {
    kicker: 'Arrive',
    title: 'Doors open',
    text: 'The crowd builds, the lights come up and the first songs start — the weekend begins.',
    img: img('concert-crowd-colour', 'A huge crowd under stage lights and screens'),
  },
  {
    kicker: 'Sound check',
    title: 'Getting ready',
    text: 'Lights tested, speakers warm, the stage set — everything ready for the artists you came for.',
    img: img('stage-lights', 'Red stage lights set up on an empty stage'),
  },
  {
    kicker: 'Night stage',
    title: 'Lights up',
    text: 'Two nights. One stage. The artists you came for, under the lights.',
    video: { src: '/media/video/crowd-lights.mp4', poster: '/media/img/crowd-lights-poster.jpg' },
  },
  {
    kicker: 'The crowd',
    title: 'Every voice sings back',
    text: 'Hands up, voices loud — the kind of chorus that only happens when everyone is in it together.',
    video: { src: '/media/video/crowd-arms.mp4', poster: '/media/img/crowd-arms-poster.jpg' },
  },
  {
    kicker: 'After hours',
    title: 'One more song',
    text: 'Fireworks, encores and music still in the air long after the last song.',
    img: img('fireworks-sky-still', 'Fireworks bursting over the night sky'),
  },
]

export function Experience() {
  const root = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const { facts } = site

  useEffect(() => {
    if (!root.current) return
    const cleanReveals = initReveals(root.current)
    if (prefersReducedMotion()) return cleanReveals

    const mm = gsap.matchMedia()
    // Desktop: pinned horizontal storyboard
    mm.add('(min-width: 1025px)', () => {
      const el = track.current!
      const distance = () => el.scrollWidth - window.innerWidth
      const tween = gsap.to(el, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: '.xp__pin',
          start: 'top top',
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            gsap.set('.xp__progress-fill', { scaleX: self.progress })
          },
        },
      })
      // inner parallax + text rise per frame, driven by the horizontal tween
      gsap.utils.toArray<HTMLElement>('.xp__frame').forEach((frame) => {
        const media = frame.querySelector('.xp__media')
        if (media)
          gsap.fromTo(
            media,
            { xPercent: -12 },
            {
              xPercent: 12,
              ease: 'none',
              scrollTrigger: { trigger: frame, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true },
            },
          )
        gsap.from(frame.querySelectorAll('.xp__kicker, .xp__title, .xp__text, .xp__place'), {
          y: 60,
          opacity: 0,
          stagger: 0.08,
          duration: 1,
          ease: 'expo.out',
          scrollTrigger: { trigger: frame, containerAnimation: tween, start: 'left 70%' },
        })
      })
    })
    // Mobile/tablet: vertical frames with clip reveal
    mm.add('(max-width: 1024px)', () => {
      gsap.utils.toArray<HTMLElement>('.xp__frame').forEach((frame) => {
        gsap.fromTo(
          frame,
          { clipPath: 'inset(12% 6% 12% 6%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            ease: 'none',
            scrollTrigger: { trigger: frame, start: 'top bottom', end: 'top 30%', scrub: true },
          },
        )
        gsap.from(frame.querySelectorAll('.xp__kicker, .xp__title, .xp__text'), {
          y: 40,
          opacity: 0,
          stagger: 0.08,
          duration: 1,
          ease: 'expo.out',
          scrollTrigger: { trigger: frame, start: 'top 60%' },
        })
      })
    })
    return () => {
      cleanReveals()
      mm.revert()
    }
  }, [])

  return (
    <section id="experience" className="xp" ref={root} aria-labelledby="xp-title">
      <div className="container xp__head">
        <p className="eyebrow" data-reveal="fade">
          The Experience
        </p>
        <h2 id="xp-title" className="xp__heading display" data-skew>
          <span data-split="chars">
            {facts.days} days. {facts.nights} nights.
          </span>
          <span className="xp__heading-2" data-split="chars" data-delay="0.1">
            One <span className="accent">journey</span>
          </span>
        </h2>
      </div>

      <div className="xp__pin">
        <div className="xp__progress" aria-hidden="true">
          <span className="xp__progress-fill" />
        </div>
        <div className="xp__track" ref={track}>
          {FRAMES.map((f, i) => (
            <article key={f.kicker} className="xp__frame" data-cursor={f.video ? 'Live' : undefined}>
              <div className="xp__media-wrap">
                <div className="xp__media">
                  {f.video ? (
                    <LazyVideo className="xp__fill" src={f.video.src} poster={f.video.poster} />
                  ) : (
                    f.img && (
                      <picture>
                        <source media="(max-width: 760px)" srcSet={f.img.sm} type="image/webp" />
                        <source srcSet={f.img.src} type="image/webp" />
                        <img className="xp__fill" src={f.img.jpg} alt={f.img.alt} loading="lazy" decoding="async" />
                      </picture>
                    )
                  )}
                </div>
              </div>
              <div className="xp__shade" aria-hidden="true" />
              <div className="xp__copy">
                <span className="xp__kicker">
                  <span className="xp__index">{String(i + 1).padStart(2, '0')}</span> {f.kicker}
                </span>
                <h3 className="xp__title display">{f.title}</h3>
                <p className="xp__text">{f.text}</p>
              </div>
              {f.place && <span className="xp__place">{f.place}</span>}
            </article>
          ))}

          <article className="xp__frame xp__frame--end">
            <div className="xp__copy xp__copy--end">
              <span className="xp__kicker">Your weekend in the north</span>
              <p className="xp__end-title display">
                Be <span className="accent">there</span>
              </p>
              <p className="xp__text">
                {facts.artists} artists · {facts.days} days &amp; {facts.nights} nights · {facts.region}, {facts.province}
              </p>
              <TicketButton icon magnetic="0.25" />
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
