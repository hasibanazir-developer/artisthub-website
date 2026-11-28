import { gsap, ScrollTrigger, prefersReducedMotion } from './motion'
import { SplitText } from 'gsap/SplitText'

gsap.registerPlugin(SplitText)

/** Fired by the preloader when the intro curtain has lifted. */
export const INTRO_EVENT = 'ah:intro-done'
let introDone = false
export function markIntroDone() {
  introDone = true
  window.dispatchEvent(new Event(INTRO_EVENT))
}
/** Run `fn` once the intro has finished (immediately if it already has). */
export function afterIntro(fn: () => void): () => void {
  if (introDone || prefersReducedMotion()) {
    fn()
    return () => {}
  }
  const h = () => fn()
  window.addEventListener(INTRO_EVENT, h, { once: true })
  return () => window.removeEventListener(INTRO_EVENT, h)
}

export { SplitText }

/**
 * Declarative scroll animations. Add attributes in markup:
 *   data-reveal="up" | "fade" | "clip" | "scale" | "left" | "right"
 *   data-split="chars" | "words" | "lines"   — split-text reveal
 *   data-speed="0.15"                        — parallax (fraction of own height)
 *   data-stagger                              — stagger direct children
 *   data-delay="0.2"
 * Call once per mounted subtree; returns a cleanup function.
 */
export function initReveals(scope: HTMLElement): () => void {
  if (prefersReducedMotion()) return () => {}
  const splits: SplitText[] = []

  const ctx = gsap.context(() => {
    const q = (sel: string) => Array.from(scope.querySelectorAll<HTMLElement>(sel))

    // Headings: mixed text animations — rise, slide from left, typewriter, slide from right.
    // Experience page keeps its original (approved) animation.
    const keepOriginal = window.location.pathname.startsWith('/experience')
    const STYLES = ['rise', 'left', 'type', 'right'] as const
    q('[data-split]').forEach((el, i) => {
      const type = (el.dataset.split || 'words') as 'chars' | 'words' | 'lines'
      const st = { trigger: el, start: 'top 88%' }
      const delay = Number(el.dataset.delay || 0)
      const style = keepOriginal ? 'rise' : (el.dataset.anim as (typeof STYLES)[number]) || STYLES[i % STYLES.length]

      if (style === 'type') {
        const split = SplitText.create(el, { type: 'words,chars' })
        splits.push(split)
        const caret = document.createElement('span')
        caret.className = 'type-caret'
        caret.setAttribute('aria-hidden', 'true')
        gsap.set(split.chars, { opacity: 0 })
        const tl = gsap.timeline({ delay, scrollTrigger: st })
        split.chars.forEach((c, n) => {
          tl.set(c, { opacity: 1 }, n * 0.045).call(() => c.after(caret), undefined, n * 0.045)
        })
        tl.to(caret, { opacity: 0, duration: 0.3, delay: 1.2, onComplete: () => caret.remove() })
        return
      }
      if (style === 'left' || style === 'right') {
        const split = SplitText.create(el, { type: 'words' })
        splits.push(split)
        const dir = style === 'left' ? -1 : 1
        gsap.from(split.words, {
          x: dir * 120,
          opacity: 0,
          filter: 'blur(8px)',
          duration: 1.1,
          ease: 'expo.out',
          stagger: { each: 0.07, from: style === 'left' ? 'start' : 'end' },
          delay,
          scrollTrigger: st,
        })
        return
      }
      const split = SplitText.create(el, {
        type: type === 'chars' ? 'words,chars' : type,
        mask: type === 'chars' ? 'words' : type,
      })
      splits.push(split)
      const targets = type === 'chars' ? split.chars : type === 'lines' ? split.lines : split.words
      gsap.from(targets, {
        yPercent: 115,
        rotate: type === 'chars' ? 8 : 0,
        duration: type === 'chars' ? 1.1 : 1.2,
        ease: 'expo.out',
        stagger: type === 'chars' ? 0.022 : type === 'words' ? 0.045 : 0.1,
        delay,
        scrollTrigger: st,
      })
    })

    // Small eyebrow labels type themselves out letter by letter.
    const eyebrows = keepOriginal ? [] : q('.eyebrow').filter((el) => !el.closest('[data-split]'))
    eyebrows.forEach((el) => {
      const split = SplitText.create(el, { type: 'words,chars' }) // words keep the spaces
      splits.push(split)
      gsap.from(split.chars, {
        opacity: 0,
        duration: 0.01,
        stagger: 0.035,
        scrollTrigger: { trigger: el, start: 'top 90%' },
      })
    })

    const fromVars: Record<string, gsap.TweenVars> = {
      up: { y: 60, opacity: 0 },
      fade: { opacity: 0 },
      left: { x: -80, opacity: 0 },
      right: { x: 80, opacity: 0 },
      scale: { scale: 0.86, opacity: 0 },
    }
    q('[data-reveal]').forEach((el) => {
      if (eyebrows.includes(el)) return // typed instead
      const kind = el.dataset.reveal || 'up'
      const targets = el.hasAttribute('data-stagger') ? Array.from(el.children) : el
      const st = { trigger: el, start: 'top 88%' }
      const delay = Number(el.dataset.delay || 0)
      if (kind === 'clip') {
        gsap.fromTo(
          targets,
          { clipPath: 'inset(100% 0% 0% 0%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.5, ease: 'expo.inOut', stagger: 0.12, delay, scrollTrigger: st },
        )
        const media = el.querySelectorAll('img, video')
        if (media.length) gsap.from(media, { scale: 1.35, duration: 2, ease: 'expo.out', delay, scrollTrigger: st })
      } else {
        gsap.from(targets, { ...fromVars[kind], duration: 1.2, ease: 'expo.out', stagger: 0.1, delay, scrollTrigger: st })
      }
    })

    q('[data-speed]').forEach((el) => {
      const speed = Number(el.dataset.speed)
      gsap.fromTo(
        el,
        { yPercent: -speed * 100 },
        {
          yPercent: speed * 100,
          ease: 'none',
          scrollTrigger: { trigger: el.parentElement || el, start: 'top bottom', end: 'bottom top', scrub: true },
        },
      )
    })
  }, scope)

  return () => {
    ctx.revert()
    splits.forEach((s) => s.revert())
  }
}

/** Skew elements marked [data-skew] according to scroll velocity. */
export function initVelocitySkew(): () => void {
  if (prefersReducedMotion()) return () => {}
  const proxy = { skew: 0 }
  const clamp = gsap.utils.clamp(-6, 6)
  const apply = () =>
    document.querySelectorAll<HTMLElement>('[data-skew]').forEach((el) => {
      el.style.transform = `skewY(${proxy.skew.toFixed(2)}deg)`
    })
  const st = ScrollTrigger.create({
    onUpdate: (self) => {
      const skew = clamp(self.getVelocity() / -400)
      if (Math.abs(skew) > Math.abs(proxy.skew)) {
        proxy.skew = skew
        gsap.to(proxy, { skew: 0, duration: 0.8, ease: 'power3', overwrite: true, onUpdate: apply })
      }
    },
  })
  return () => st.kill()
}

/** Elements with [data-magnetic] drift toward the pointer. */
export function initMagnetic(): () => void {
  if (prefersReducedMotion() || !window.matchMedia('(pointer: fine)').matches) return () => {}
  let current: HTMLElement | null = null
  const onMove = (e: PointerEvent) => {
    const el = (e.target as Element).closest<HTMLElement>('[data-magnetic]')
    if (current && current !== el) {
      gsap.to(current, { x: 0, y: 0, duration: 0.9, ease: 'elastic.out(1, 0.35)' })
    }
    current = el
    if (!el) return
    const r = el.getBoundingClientRect()
    const strength = Number(el.dataset.magnetic || 0.3)
    gsap.to(el, {
      x: (e.clientX - (r.left + r.width / 2)) * strength,
      y: (e.clientY - (r.top + r.height / 2)) * strength,
      duration: 0.6,
      ease: 'power3.out',
    })
  }
  document.addEventListener('pointermove', onMove)
  return () => document.removeEventListener('pointermove', onMove)
}

/** Every card on the site tilts toward the mouse (3D) and springs back on leave. */
const TILT_SELECTOR = [
  '.acard',
  '.hart__stack',
  '.about__media',
  '.region__media',
  '.moment__media',
  '.hp__xp-card',
  '.loc__tile',
  '.wwd__card',
  '.ct__card',
  '.tix__event',
].join(',')

export function initCardTilt(): () => void {
  if (prefersReducedMotion() || !window.matchMedia('(pointer: fine)').matches) return () => {}
  let current: HTMLElement | null = null

  const reset = (el: HTMLElement) =>
    gsap.to(el, { rotateX: 0, rotateY: 0, y: 0, duration: 0.9, ease: 'elastic.out(1, 0.5)', overwrite: 'auto' })

  const onMove = (e: PointerEvent) => {
    const el = (e.target as Element).closest<HTMLElement>(TILT_SELECTOR)
    if (current && current !== el) reset(current)
    current = el
    if (!el) return
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width - 0.5
    const py = (e.clientY - r.top) / r.height - 0.5
    const strength = r.width > 600 ? 5 : 10 // big cards tilt less
    gsap.to(el, {
      rotateY: px * strength,
      rotateX: -py * strength,
      y: -4,
      transformPerspective: 900,
      transformOrigin: 'center',
      duration: 0.5,
      ease: 'power3.out',
      overwrite: 'auto',
    })
  }
  const onLeaveWindow = () => {
    if (current) reset(current)
    current = null
  }
  document.addEventListener('pointermove', onMove, { passive: true })
  document.addEventListener('pointerleave', onLeaveWindow)
  return () => {
    document.removeEventListener('pointermove', onMove)
    document.removeEventListener('pointerleave', onLeaveWindow)
  }
}


/** Sets --mx / --my on the hovered card so a soft spotlight follows the cursor. */
const SPOT_SELECTOR = '.wwd__card, .acard, .ct__card, .tix__event'
export function initCardSpotlight(): () => void {
  if (!window.matchMedia('(pointer: fine)').matches) return () => {}
  const onMove = (e: PointerEvent) => {
    const el = (e.target as Element).closest<HTMLElement>(SPOT_SELECTOR)
    if (!el) return
    const r = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${e.clientX - r.left}px`)
    el.style.setProperty('--my', `${e.clientY - r.top}px`)
  }
  document.addEventListener('pointermove', onMove, { passive: true })
  return () => document.removeEventListener('pointermove', onMove)
}
