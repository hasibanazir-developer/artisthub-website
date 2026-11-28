/**
 * ArtistHub — central site configuration.
 *
 * Anything not yet confirmed is left empty ('' / null). Components hide or
 * fall back gracefully when a value is empty, so filling a value in here is
 * all that's needed once details are confirmed.
 */
export const site = {
  name: 'ArtistHub',
  /** Public website address, e.g. 'https://artisthub.pk' — set once the domain is confirmed
   *  (used for share previews, canonical links and the sitemap). Can also be set with SITE_URL at build time. */
  url: null as string | null,
  headline: 'Book your favourite artist on one click',

  facts: {
    artists: '15+',
    /** How the full roster size is written on the site (never the exact count). */
    roster: '100+',
    days: 3,
    nights: 2,
    region: 'North Pakistan',
    province: 'KPK',
  },

  /** Confirmed event details. */
  event: {
    name: 'Artist Hub Presents',
    destination: 'Shogran',
    /** Display label for the dates (year is appended automatically when set). */
    dates: '25th – 26th December',
    datesShort: '25–26 Dec',
    /** Month/day of the first day — used for the countdown once `year` is set. */
    start: { month: 12, day: 25 },
    /** Event year (confirmed: December 2026) — drives the countdown. */
    year: 2026 as number | null,
    /** Optional start time "HH:MM" (Pakistan time) for the countdown. Defaults to 00:00. */
    startTime: null as string | null,
    /** Exact venue not confirmed — keep null. */
    venue: null as string | null,
  },

  /** Supporting brand. Set `logo` to the image path (e.g. '/media/brand/junglehouse.png') once provided. */
  poweredBy: {
    name: 'Junglehouse',
    logo: '/media/brand/junglehouse-logo.webp' as string | null,
    /** The "Powered by" mark links here. */
    url: 'https://www.instagram.com/junglehouse_pk' as string | null,
    instagram: 'https://www.instagram.com/junglehouse_pk',
    instagramHandle: '@junglehouse_pk',
  },

  /**
   * WhatsApp ticket booking (confirmed number).
   * `number`: international format, digits only — no "+" or spaces.
   */
  whatsapp: {
    number: '923221415595',
    message: `Hi ArtistHub! I'd like to book tickets for Artist Hub Presents.

Name:
Contact Number:
Booking Type: Individual / Couple / Group
Ticket Category:
Number of People:

Event: Artist Hub Presents
Location: Shogran, North Pakistan, KPK
Dates: 25th – 26th December

Please share the ticket booking details and payment information.

Thank you!`,
  },

  /**
   * Ticket categories shown in the booking form. Not announced yet — add names
   * (no prices) when confirmed, e.g. ['General', 'VIP'].
   */
  ticketCategories: [] as string[],

  /** Confirmed contact details. Empty items are hidden. */
  contact: {
    phone: '+92 322 1415595',
    email: '',
  },
}

/** "25th – 26th December" (+ year when configured). */
export const eventDates = () => (site.event.year ? `${site.event.dates} ${site.event.year}` : site.event.dates)

/** "Shogran, North Pakistan, KPK" */
export const eventLocation = () => `${site.event.destination}, ${site.facts.region}, ${site.facts.province}`

/** Countdown target as an ISO string in Pakistan time, or null while the year is unconfirmed. */
export const eventStartISO = () => {
  const { year, start, startTime } = site.event
  if (!year) return null
  const mm = String(start.month).padStart(2, '0')
  const dd = String(start.day).padStart(2, '0')
  return `${year}-${mm}-${dd}T${startTime ?? '00:00'}:00+05:00`
}

/** Primary navigation — each item is its own page/route. */
export const nav = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/artists', label: 'Artists' },
  { to: '/experience', label: 'Experience' },
  { to: '/#what-we-do', label: 'What We Do' },
  { to: '/location', label: 'Location' },
  { to: '/contact', label: 'Contact' },
] as const
