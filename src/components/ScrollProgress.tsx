import { useEffect, useRef } from 'react'
import { gsap, prefersReducedMotion } from '../lib/motion'

/** Thin red progress line pinned to the top of the viewport. */
export function ScrollProgress() {
  const bar = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!bar.current || prefersReducedMotion()) return
    const tween = gsap.to(bar.current, {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: { start: 0, end: 'max', scrub: 0.3 },
    })
    return () => {
      tween.scrollTrigger?.kill()
      tween.kill()
    }
  }, [])
  return (
    <div
      ref={bar}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: '0 0 auto',
        height: 2,
        zIndex: 150,
        background: 'var(--red-hot)',
        transform: 'scaleX(0)',
        transformOrigin: 'left',
        pointerEvents: 'none',
      }}
    />
  )
}
