import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Link } from 'react-router'
import { eventDates, eventLocation, site } from '../config/site'
import { whatsappBookingUrl, whatsappUrl } from '../lib/actions'
import { useMeta } from '../lib/useMeta'
import { initReveals } from '../lib/animations'
import { PageHero } from '../components/PageHero'
import { PoweredBy } from '../components/PoweredBy'
import { ArrowRight, InstagramIcon, WhatsAppIcon } from '../components/Icons'
import './ContactPage.css'

export default function ContactPage() {
  const root = useRef<HTMLDivElement>(null)
  useEffect(() => (root.current ? initReveals(root.current) : undefined), [])
  useMeta({
    title: 'Contact',
    description: `Contact ${site.event.name} — WhatsApp ${site.contact.phone}. ${eventLocation()}, ${eventDates()}.`,
  })

  const [name, setName] = useState('')
  const [question, setQuestion] = useState('')
  const [touched, setTouched] = useState(false)
  const valid = name.trim().length >= 2 && question.trim().length >= 5

  const send = (e: FormEvent) => {
    e.preventDefault()
    setTouched(true)
    if (!valid) return
    const msg = `Hi ArtistHub! I have a question about ${site.event.name}.\n\nName: ${name.trim()}\nQuestion: ${question.trim()}\n\nThank you!`
    const url = whatsappUrl(msg)
    if (url) window.open(url, '_blank', 'noopener,noreferrer')
  }

  const tel = `tel:${site.contact.phone.replace(/\s/g, '')}`
  const booking = whatsappBookingUrl()

  return (
    <div ref={root}>
      <PageHero
        dark
        crumb="Contact"
        eyebrow="Contact"
        title={
          <>
            Get in <span className="accent">touch</span>
          </>
        }
        intro="Questions about tickets, travel or the lineup? Message us on WhatsApp — we read everything."
        image="/media/img/crowd-arms-still.webp"
      />

      <section className="ct">
        <div className="container ct__grid">
          <div className="ct__cards" data-reveal="up" data-stagger>
            <a className="ct__card ct__card--main" href={booking ?? tel} target="_blank" rel="noopener noreferrer">
              <span className="ct__icon">
                <WhatsAppIcon width={22} height={22} />
              </span>
              <span className="ct__label">WhatsApp · Tickets & booking</span>
              <strong>{site.contact.phone}</strong>
              <span className="ct__go">
                Chat on WhatsApp <ArrowRight className="btn__arrow" />
              </span>
            </a>
            <a className="ct__card" href={tel}>
              <span className="ct__label">Call</span>
              <strong>{site.contact.phone}</strong>
              <span className="ct__go">
                Call now <ArrowRight className="btn__arrow" />
              </span>
            </a>
            <a className="ct__card" href={site.poweredBy.instagram} target="_blank" rel="noopener noreferrer">
              <span className="ct__icon">
                <InstagramIcon width={20} height={20} />
              </span>
              <span className="ct__label">Instagram · {site.poweredBy.name}</span>
              <strong>{site.poweredBy.instagramHandle}</strong>
              <span className="ct__go">
                Follow <ArrowRight className="btn__arrow" />
              </span>
            </a>
            <div className="ct__card ct__card--info">
              <span className="ct__label">Event</span>
              <strong>{site.event.name}</strong>
              <span className="ct__meta">
                {eventLocation()}
                <br />
                {eventDates()} · {site.facts.days} Days &amp; {site.facts.nights} Nights
              </span>
              <PoweredBy />
            </div>
          </div>

          <form className="ct__form" onSubmit={send} noValidate data-reveal="up" data-delay="0.1">
            <h2 className="ct__h2 display">Ask a question</h2>
            <p className="ct__lead">Type your question and we'll open WhatsApp with it ready to send.</p>
            <div className="ct__field">
              <label htmlFor="ct-name">Name</label>
              <input id="ct-name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" placeholder="Your name" aria-invalid={touched && name.trim().length < 2} />
            </div>
            <div className="ct__field">
              <label htmlFor="ct-q">Your question</label>
              <textarea
                id="ct-q"
                rows={5}
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="e.g. How do we get to Shogran?"
                aria-invalid={touched && question.trim().length < 5}
              />
            </div>
            {touched && !valid && <p className="ct__err">Please add your name and a short question.</p>}
            <button type="submit" className="btn btn--red ct__submit">
              <WhatsAppIcon width={20} height={20} /> Send on WhatsApp
            </button>
            <p className="ct__note">
              Want tickets? Use the <Link to="/tickets">booking form</Link> instead.
            </p>
          </form>
        </div>
      </section>
    </div>
  )
}
