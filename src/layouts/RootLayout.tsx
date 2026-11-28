import { Suspense, useEffect, useLayoutEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router'
import { Nav } from '../components/Nav'
import { Footer } from '../components/Footer'
import { Preloader } from '../components/Preloader'
import { ScrollProgress } from '../components/ScrollProgress'
import { WhatsAppFloat } from '../components/WhatsAppFloat'
import { PageLoader } from '../components/PageLoader'
import { CursorGlow } from '../components/CursorGlow'
import { HomeBackground as AnimatedBackground } from '../components/HomeBackground'
import { gsap, initSmoothScroll, prefersReducedMotion, resetScroll, scrollToElement, ScrollTrigger } from '../lib/motion'
import { afterIntro, initCardSpotlight, initCardTilt, initMagnetic, initVelocitySkew } from '../lib/animations'
import './RootLayout.css'

/** Short red wipe that uncovers each newly opened page. */
function PageWipe() {
  const ref = useRef<HTMLDivElement>(null)
  const { pathname } = useLocation()
  const first = useRef(true)
  useLayoutEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    if (!ref.current || prefersReducedMotion()) return
    const tl = gsap
      .timeline()
      .set(ref.current, { scaleY: 1, transformOrigin: 'top', autoAlpha: 1 })
      .to(ref.current, { scaleY: 0, duration: 0.7, ease: 'expo.inOut' })
      .set(ref.current, { autoAlpha: 0 })
    return () => {
      tl.kill()
    }
  }, [pathname])
  return (
    <div className="wipe" ref={ref} aria-hidden="true">
      <span />
    </div>
  )
}

export function RootLayout() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    const cleanups = [initSmoothScroll(), initMagnetic(), initVelocitySkew(), initCardTilt(), initCardSpotlight()]
    document.fonts?.ready.then(() => ScrollTrigger.refresh())
    return () => cleanups.forEach((c) => c())
  }, [])

  // New page → start at the top (or at #hash), then re-measure scroll animations.
  useLayoutEffect(() => {
    if (!hash) resetScroll()
    let cancelIntro = () => {}
    const id = window.setTimeout(() => {
      ScrollTrigger.refresh()
      // #hash targets (e.g. /#what-we-do): scroll once layout has settled and the
      // first-visit intro (which locks scrolling) has finished.
      const el = hash ? document.getElementById(hash.slice(1)) : null
      if (el) cancelIntro = afterIntro(() => window.setTimeout(() => scrollToElement(el), 400))
    }, 150)
    return () => {
      window.clearTimeout(id)
      cancelIntro()
    }
  }, [pathname, hash])

  return (
    <>
      <Preloader />
      <ScrollProgress />
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Nav />
      <PageWipe />
      <AnimatedBackground />
      <CursorGlow />
      <main id="main">
        <Suspense fallback={<PageLoader />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  )
}
