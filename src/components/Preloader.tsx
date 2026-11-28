import { useEffect, useRef, useState } from 'react'
import logo from '../assets/brand/artisthub-logo.png'
import { gsap, prefersReducedMotion, stopScroll } from '../lib/motion'
import { markIntroDone } from '../lib/animations'
import { PoweredBy } from './PoweredBy'
import './Preloader.css'

/** Intro: logo, counter 000→100, then a split curtain opens onto the hero. */
export function Preloader() {
  const root = useRef<HTMLDivElement>(null)
  const [gone, setGone] = useState(() => prefersReducedMotion())

  useEffect(() => {
    if (prefersReducedMotion()) {
      markIntroDone()
      return
    }
    stopScroll(true)
    window.scrollTo(0, 0)
    const counter = { v: 0 }
    const countEl = root.current?.querySelector('.pre__count')
    const ctx = gsap.context(() => {
      gsap
        .timeline({ onComplete: () => setGone(true) })
        .from('.pre__logo', { yPercent: 120, duration: 1, ease: 'expo.out' })
        .from('.pre__meta', { opacity: 0, y: 10, duration: 0.6 }, 0.3)
        .from('.pre__powered', { opacity: 0, x: 24, duration: 0.8, ease: 'expo.out' }, 0.6)
        .to(
          counter,
          {
            v: 100,
            duration: 1.5,
            ease: 'power2.inOut',
            onUpdate: () => {
              if (countEl) countEl.textContent = String(Math.round(counter.v)).padStart(3, '0')
            },
          },
          0.1,
        )
        .to('.pre__bar-fill', { scaleX: 1, duration: 1.5, ease: 'power2.inOut' }, 0.1)
        .to('.pre__logo', { yPercent: -120, duration: 0.7, ease: 'expo.in' }, 1.75)
        .to('.pre__meta, .pre__powered', { opacity: 0, duration: 0.4 }, 1.75)
        .to('.pre__seam', { scaleX: 1, duration: 0.5, ease: 'expo.out' }, 2.0)
        .add(() => {
          stopScroll(false)
          markIntroDone()
        }, 2.35)
        .to('.pre__panel--top', { yPercent: -100, duration: 1.15, ease: 'expo.inOut' }, 2.35)
        .to('.pre__panel--bottom', { yPercent: 100, duration: 1.15, ease: 'expo.inOut' }, 2.35)
        .to('.pre__seam', { opacity: 0, duration: 0.3 }, 2.4)
    }, root)
    return () => {
      ctx.revert()
      stopScroll(false)
    }
  }, [])

  if (gone) return null

  return (
    <div className="pre" ref={root} aria-hidden="true">
      <div className="pre__panel pre__panel--top" />
      <div className="pre__panel pre__panel--bottom" />
      <div className="pre__seam" />
      <div className="pre__center">
        <div className="pre__brand">
          <div className="pre__logo-mask">
            <img className="pre__logo" src={logo} alt="" width={1258} height={587} />
          </div>
          <PoweredBy className="pre__powered" />
        </div>
        <div className="pre__meta">
          <span className="pre__count">000</span>
          <span className="pre__bar">
            <span className="pre__bar-fill" />
          </span>
          <span>North Pakistan · KPK</span>
        </div>
      </div>
    </div>
  )
}
