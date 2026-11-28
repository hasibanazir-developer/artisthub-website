import { useEffect, useRef } from 'react'
import { prefersReducedMotion } from '../lib/motion'
import './HomeBackground.css'

type Ember = { x: number; y: number; r: number; vy: number; vx: number; a: number; phase: number; red: boolean }

/**
 * Fixed, page-wide animated backdrop for Home: drifting red glows (CSS)
 * plus slowly rising embers (canvas). Pauses when the tab is hidden.
 */
export function HomeBackground() {
  const canvas = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const c = canvas.current
    if (!c || prefersReducedMotion()) return
    const ctx = c.getContext('2d')
    if (!ctx) return

    let w = 0
    let h = 0
    let embers: Ember[] = []
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    const spawn = (anywhere: boolean): Ember => ({
      x: Math.random() * w,
      y: anywhere ? Math.random() * h : h + 10,
      r: 0.6 + Math.random() * 1.8,
      vy: 0.12 + Math.random() * 0.35,
      vx: (Math.random() - 0.5) * 0.15,
      a: 0.25 + Math.random() * 0.55,
      phase: Math.random() * Math.PI * 2,
      red: Math.random() < 0.55,
    })

    const resize = () => {
      w = window.innerWidth
      h = window.innerHeight
      c.width = w * dpr
      c.height = h * dpr
      c.style.width = `${w}px`
      c.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.round(Math.min(260, (w * h) / 6500))
      embers = Array.from({ length: count }, () => spawn(true))
    }
    resize()
    window.addEventListener('resize', resize)

    let raf = 0
    let t = 0
    const draw = () => {
      t += 0.016
      ctx.clearRect(0, 0, w, h)
      for (const e of embers) {
        e.y -= e.vy
        e.x += e.vx + Math.sin(t + e.phase) * 0.12
        if (e.y < -10) Object.assign(e, spawn(false))
        const flicker = 0.65 + Math.sin(t * 2 + e.phase) * 0.35
        const alpha = e.a * flicker
        ctx.beginPath()
        ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2)
        ctx.fillStyle = e.red ? `rgba(214, 40, 40, ${alpha})` : `rgba(255, 236, 228, ${alpha * 0.7})`
        ctx.shadowBlur = e.r * 6
        ctx.shadowColor = e.red ? 'rgba(214, 40, 40, 0.8)' : 'rgba(255, 236, 228, 0.6)'
        ctx.fill()
      }
      raf = requestAnimationFrame(draw)
    }
    const onVisibility = () => {
      cancelAnimationFrame(raf)
      if (!document.hidden) raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)
    document.addEventListener('visibilitychange', onVisibility)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  return (
    <div className="home-bg" aria-hidden="true">
      <span className="home-bg__orb home-bg__orb--1" />
      <span className="home-bg__orb home-bg__orb--2" />
      <span className="home-bg__orb home-bg__orb--3" />
      <canvas ref={canvas} className="home-bg__embers" />
    </div>
  )
}
