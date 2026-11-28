import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { bookingMessage, whatsappBookingUrl } from '../lib/actions'
import { stopScroll } from '../lib/motion'
import { ArrowRight, WhatsAppIcon } from './Icons'
import './TicketButton.css'

type Props = {
  className?: string
  children?: ReactNode
  /** Show the WhatsApp glyph inside the button. */
  icon?: boolean
  arrow?: boolean
  magnetic?: string
  onOpen?: () => void
  /** Favourite artist to name in the WhatsApp message. */
  artist?: string
  label?: string
}

/**
 * Every ticket CTA on the site. Opens WhatsApp with the pre-filled booking
 * message when a business number is configured; otherwise opens a
 * "booking opens soon" panel (never a placeholder chat).
 */
export function TicketButton({
  className = 'btn btn--red',
  children = 'Get Tickets',
  icon,
  arrow = true,
  magnetic,
  onOpen,
  artist,
  label,
}: Props) {
  const message = bookingMessage(artist)
  const url = whatsappBookingUrl(message)
  const [open, setOpen] = useState(false)

  const inner = (
    <>
      {icon && <WhatsAppIcon className="tb__wa" />}
      {children}
      {arrow && <ArrowRight className="btn__arrow" />}
    </>
  )

  if (url) {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
        data-magnetic={magnetic}
        aria-label={`${label ?? (typeof children === 'string' ? children : 'Get Tickets')} on WhatsApp (opens in a new tab)`}
        onClick={onOpen}
      >
        {inner}
      </a>
    )
  }

  return (
    <>
      <button
        type="button"
        className={className}
        data-magnetic={magnetic}
        aria-haspopup="dialog"
        onClick={() => {
          onOpen?.()
          setOpen(true)
        }}
      >
        {inner}
      </button>
      {open && createPortal(<BookingSoon message={message} onClose={() => setOpen(false)} />, document.body)}
    </>
  )
}

function BookingSoon({ message, onClose }: { message: string; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    stopScroll(true)
    const prev = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      stopScroll(false)
      window.removeEventListener('keydown', onKey)
      prev?.focus()
    }
  }, [onClose])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="tb-modal" role="dialog" aria-modal="true" aria-labelledby="tb-title" onClick={onClose}>
      <div className="tb-modal__card" onClick={(e) => e.stopPropagation()}>
        <button ref={closeRef} className="tb-modal__close" onClick={onClose} aria-label="Close">
          <span />
          <span />
        </button>
        <span className="tb-modal__kicker">
          <WhatsAppIcon className="tb__wa" /> WhatsApp booking
        </span>
        <h2 id="tb-title" className="tb-modal__title display">
          Booking opens <span className="accent">soon</span>
        </h2>
        <p className="tb-modal__text">
          Ticket booking runs through our official WhatsApp. The number goes live here shortly — this is the
          message you'll send:
        </p>
        <pre className="tb-modal__msg">{message}</pre>
        <div className="tb-modal__actions">
          <button type="button" className="btn btn--ghost" onClick={copy}>
            {copied ? 'Copied' : 'Copy message'}
          </button>
        </div>
      </div>
    </div>
  )
}
