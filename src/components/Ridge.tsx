import { useEffect, useRef } from 'react'
import { gsap, prefersReducedMotion } from '../lib/motion'

/**
 * ArtistHub's signature device: a single red mountain-ridge line that draws
 * itself in. Coordinates are in a 1440×160 viewBox.
 */
const RIDGES = {
  hero: 'M0 132 L120 118 L196 126 L290 84 L352 100 L430 62 L478 78 L560 30 L622 70 L700 92 L782 74 L850 96 L930 58 L990 40 L1046 72 L1120 88 L1190 64 L1262 22 L1318 60 L1380 84 L1440 78',
  soft: 'M0 120 L160 104 L260 112 L380 76 L470 96 L600 58 L720 90 L860 70 L980 98 L1100 52 L1210 84 L1330 66 L1440 92',
} as const

type Props = {
  variant?: keyof typeof RIDGES
  className?: string
  /** Draw on mount (true) or when scrolled into view (false). */
  immediate?: boolean
  delay?: number
}

export function Ridge({ variant = 'hero', className, immediate = false, delay = 0 }: Props) {
  const pathRef = useRef<SVGPathElement>(null)

  useEffect(() => {
    const path = pathRef.current
    if (!path || prefersReducedMotion()) return
    const len = path.getTotalLength()
    gsap.set(path, { strokeDasharray: len, strokeDashoffset: len })
    const tween = gsap.to(path, {
      strokeDashoffset: 0,
      duration: 2.4,
      delay,
      ease: 'power2.inOut',
      scrollTrigger: immediate ? undefined : { trigger: path, start: 'top 90%' },
    })
    return () => {
      tween.scrollTrigger?.kill()
      tween.kill()
    }
  }, [immediate, delay])

  return (
    <svg
      className={className}
      viewBox="0 0 1440 160"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        ref={pathRef}
        d={RIDGES[variant]}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        vectorEffect="non-scaling-stroke"
        strokeLinejoin="round"
      />
    </svg>
  )
}
