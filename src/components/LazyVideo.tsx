import { useEffect, useRef } from 'react'
import { prefersReducedMotion } from '../lib/motion'

type Props = { src: string; poster: string; className?: string }

/** Muted looping background video that only loads/plays while on screen. */
export function LazyVideo({ src, poster, className }: Props) {
  const ref = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    const v = ref.current
    if (!v || prefersReducedMotion()) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          if (!v.src) v.src = src
          v.play().catch(() => {})
        } else v.pause()
      },
      { rootMargin: '200px' },
    )
    io.observe(v)
    return () => io.disconnect()
  }, [src])
  return <video ref={ref} className={className} poster={poster} muted loop playsInline preload="none" aria-hidden="true" />
}
