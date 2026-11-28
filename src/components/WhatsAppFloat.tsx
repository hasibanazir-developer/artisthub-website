import { useEffect, useState } from 'react'
import { useLocation } from 'react-router'
import { TicketButton } from './TicketButton'

/** Persistent WhatsApp booking button; appears once the visitor scrolls past the hero. */
export function WhatsAppFloat() {
  const [show, setShow] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => {
    // On Home it appears after the hero; on every other page right away.
    const onScroll = () => {
      const pastHero = pathname !== '/' || window.scrollY > window.innerHeight * 0.6
      // hide at the very bottom so it never covers the footer
      const atFooter = window.scrollY + window.innerHeight > document.documentElement.scrollHeight - 260
      setShow(pastHero && !atFooter)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [pathname])
  return (
    <TicketButton className={`wa-float ${show ? '' : 'wa-float--hidden'}`} icon arrow={false} magnetic="0.2">
      <span className="wa-float__label">Book on WhatsApp</span>
    </TicketButton>
  )
}
