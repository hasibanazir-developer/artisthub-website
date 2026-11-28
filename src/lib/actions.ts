import { site } from '../config/site'

/** Digits-only WhatsApp number, or '' when not configured / invalid. */
export function whatsappNumber(): string {
  const n = site.whatsapp.number.replace(/\D/g, '')
  return n.length >= 10 ? n : ''
}

/** The booking template, optionally naming the visitor's favourite artist. */
export function bookingMessage(artist?: string): string {
  const base = site.whatsapp.message
  if (!artist) return base
  const [first, ...rest] = base.split('\n')
  return [first, '', `Favourite Artist: ${artist}`, ...rest].join('\n')
}

/**
 * wa.me link with the pre-filled booking message (URL-encoded).
 * wa.me opens the WhatsApp app on phones and WhatsApp Web / Desktop on computers.
 * Returns null while no business number is configured.
 */
export function whatsappBookingUrl(message: string = site.whatsapp.message): string | null {
  const n = whatsappNumber()
  return n ? `https://wa.me/${n}?text=${encodeURIComponent(message)}` : null
}

export type BookingFields = {
  name?: string
  phone?: string
  type?: string
  category?: string
  people?: string
}

/** The confirmed booking template with the visitor's answers filled in (blank lines stay blank). */
export function filledBookingMessage(f: BookingFields): string {
  const values: Record<string, string | undefined> = {
    'Name:': f.name,
    'Contact Number:': f.phone,
    'Booking Type:': f.type,
    'Ticket Category:': f.category,
    'Number of People:': f.people,
  }
  return site.whatsapp.message
    .split('\n')
    .map((line) => {
      const key = Object.keys(values).find((k) => line.startsWith(k))
      const v = key ? values[key]?.trim() : undefined
      return key && v ? `${key} ${v}` : line
    })
    .join('\n')
}

/** wa.me link for any free-form message to the booking number. */
export function whatsappUrl(message: string): string | null {
  const n = whatsappNumber()
  return n ? `https://wa.me/${n}?text=${encodeURIComponent(message)}` : null
}
