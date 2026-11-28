import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

let lenis: Lenis | null = null

/** Start Lenis smooth scrolling, synced to GSAP's ticker. Returns a cleanup fn. */
export function initSmoothScroll(): () => void {
  if (prefersReducedMotion()) return () => {}

  lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1 })
  lenis.on('scroll', ScrollTrigger.update)
  const tick = (time: number) => lenis?.raf(time * 1000)
  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(0)

  return () => {
    gsap.ticker.remove(tick)
    lenis?.destroy()
    lenis = null
  }
}

export function stopScroll(stop: boolean) {
  if (!lenis) {
    document.documentElement.style.overflow = stop ? 'hidden' : ''
    return
  }
  if (stop) lenis.stop()
  else lenis.start()
}

export { gsap, ScrollTrigger }

/** Jump to the top instantly (used on route changes). */
export function resetScroll() {
  if (lenis) {
    lenis.start()
    lenis.scrollTo(0, { immediate: true, force: true })
  }
  window.scrollTo(0, 0)
}

/** Scroll to an element (smooth via Lenis when available). */
export function scrollToElement(el: Element, immediate = false) {
  const top = el.getBoundingClientRect().top + window.scrollY
  if (lenis) {
    lenis.start()
    lenis.scrollTo(top, { immediate, duration: 1.4, force: true })
  } else {
    window.scrollTo({ top, behavior: immediate || prefersReducedMotion() ? 'auto' : 'smooth' })
  }
}
