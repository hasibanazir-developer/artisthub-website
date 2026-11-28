import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import { eventDates, eventLocation, site } from '../config/site'
import { filledBookingMessage, whatsappUrl } from '../lib/actions'
import { useMeta } from '../lib/useMeta'
import { initReveals } from '../lib/animations'
import { PageHero } from '../components/PageHero'
import { PoweredBy } from '../components/PoweredBy'
import { WhatsAppIcon } from '../components/Icons'
import './TicketsPage.css'

const TYPES = [
  { id: 'Individual', note: 'Just you', people: 1 },
  { id: 'Couple', note: 'Two people', people: 2 },
  { id: 'Group', note: 'Friends & family', people: 3 },
] as const

const STEPS = [
  { title: 'Fill the form', text: 'Your name, number, booking type and how many people are coming.' },
  { title: 'Send on WhatsApp', text: 'We open WhatsApp with your message already written — just press send.' },
  { title: 'We reply', text: 'Our team shares ticket categories, prices and payment details on WhatsApp.' },
]

export default function TicketsPage() {
  const root = useRef<HTMLDivElement>(null)
  useEffect(() => (root.current ? initReveals(root.current) : undefined), [])
  useMeta({
    title: 'Tickets',
    description: `Book tickets for ${site.event.name} in ${eventLocation()}, ${eventDates()} — Individual, Couple or Group, on WhatsApp.`,
    image: '/media/img/festival-crowd.jpg',
  })

  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [type, setType] = useState<(typeof TYPES)[number]['id']>('Individual')
  const [category, setCategory] = useState('')
  const [people, setPeople] = useState('1')
  const [touched, setTouched] = useState(false)

  const categories = site.ticketCategories
  const errors = {
    name: name.trim().length < 2 ? 'Please enter your name.' : '',
    phone: phone.replace(/\D/g, '').length < 10 ? 'Please enter a valid contact number.' : '',
    people: Number(people) >= 1 ? '' : 'At least 1 person.',
  }
  const valid = !errors.name && !errors.phone && !errors.people

  const message = useMemo(
    () =>
      filledBookingMessage({
        name,
        phone,
        type,
        category: category || (categories.length ? '' : 'Please share the available categories'),
        people,
      }),
    [name, phone, type, category, people, categories.length],
  )

  const chooseType = (t: (typeof TYPES)[number]) => {
    setType(t.id)
    setPeople(String(t.people))
  }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    setTouched(true)
    if (!valid) return
    const url = whatsappUrl(message)
    if (url) window.open(url, '_blank', 'noopener,noreferrer')
  }

  return (
    <div ref={root}>
      <PageHero
        crumb="Tickets"
        eyebrow="Tickets & Booking"
        title={
          <>
            Get your <span className="accent">tickets</span>
          </>
        }
        intro={`${site.event.name} · ${eventLocation()} · ${eventDates()} · ${site.facts.days} Days & ${site.facts.nights} Nights.`}
        image="/media/img/festival-crowd.webp"
      />

      <section className="tix">
        <div className="container tix__grid">
          {/* ——— Form ——— */}
          <form className="tix__form" onSubmit={submit} noValidate data-reveal="up">
            <h2 className="tix__h2 display">Book on WhatsApp</h2>
            <p className="tix__lead">Fill in your details and we'll open WhatsApp with your booking message ready to send.</p>

            <div className="tix__field">
              <label htmlFor="tix-name">Name</label>
              <input
                id="tix-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoComplete="name"
                placeholder="Your full name"
                aria-invalid={touched && !!errors.name}
                aria-describedby="tix-name-err"
              />
              {touched && errors.name && (
                <span id="tix-name-err" className="tix__err">
                  {errors.name}
                </span>
              )}
            </div>

            <div className="tix__field">
              <label htmlFor="tix-phone">Contact number</label>
              <input
                id="tix-phone"
                type="tel"
                inputMode="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                autoComplete="tel"
                placeholder="03XX XXXXXXX"
                aria-invalid={touched && !!errors.phone}
                aria-describedby="tix-phone-err"
              />
              {touched && errors.phone && (
                <span id="tix-phone-err" className="tix__err">
                  {errors.phone}
                </span>
              )}
            </div>

            <fieldset className="tix__field">
              <legend>Booking type</legend>
              <div className="tix__types">
                {TYPES.map((t) => (
                  <label key={t.id} className={`tix__type${type === t.id ? ' is-on' : ''}`}>
                    <input type="radio" name="type" value={t.id} checked={type === t.id} onChange={() => chooseType(t)} />
                    <strong>{t.id}</strong>
                    <span>{t.note}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="tix__row">
              <div className="tix__field">
                <label htmlFor="tix-cat">Ticket category</label>
                {categories.length ? (
                  <select id="tix-cat" value={category} onChange={(e) => setCategory(e.target.value)}>
                    <option value="">Select a category</option>
                    {categories.map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                ) : (
                  <select id="tix-cat" value="" disabled>
                    <option value="">Announced soon — we'll share options</option>
                  </select>
                )}
              </div>
              <div className="tix__field">
                <label htmlFor="tix-people">Number of people</label>
                <input
                  id="tix-people"
                  type="number"
                  min={1}
                  max={50}
                  value={people}
                  onChange={(e) => setPeople(e.target.value)}
                  aria-invalid={touched && !!errors.people}
                />
              </div>
            </div>

            <button type="submit" className="btn btn--red tix__submit" data-magnetic="0.15">
              <WhatsAppIcon width={20} height={20} /> Send on WhatsApp
            </button>
            <p className="tix__note">
              Sending this message does not confirm a booking. Our team will reply on WhatsApp with ticket details and payment
              information. WhatsApp: {site.contact.phone}
            </p>
          </form>

          {/* ——— Summary + preview ——— */}
          <aside className="tix__side" data-reveal="up" data-delay="0.1">
            <div className="tix__event">
              <p className="tix__event-name display">{site.event.name}</p>
              <dl>
                <div>
                  <dt>Where</dt>
                  <dd>{eventLocation()}</dd>
                </div>
                <div>
                  <dt>When</dt>
                  <dd>{eventDates()}</dd>
                </div>
                <div>
                  <dt>Duration</dt>
                  <dd>
                    {site.facts.days} Days &amp; {site.facts.nights} Nights
                  </dd>
                </div>
              </dl>
              <PoweredBy />
            </div>

            <div className="tix__preview">
              <p className="tix__preview-label">
                <WhatsAppIcon width={14} height={14} /> Your message
              </p>
              <pre aria-live="polite">{message}</pre>
            </div>
          </aside>
        </div>
      </section>

      <section className="tix tix--steps" aria-labelledby="tix-steps-title">
        <div className="container">
          <p className="eyebrow" data-reveal="fade">
            How it works
          </p>
          <h2 id="tix-steps-title" className="tix__h2 display" data-split="chars">
            Three steps to the <span className="accent">north</span>
          </h2>
          <ol className="tix__steps" data-reveal="up" data-stagger>
            {STEPS.map((s, i) => (
              <li key={s.title}>
                <span className="tix__step-num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  )
}
