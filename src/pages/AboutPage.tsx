import { eventDates, eventLocation, site } from '../config/site'
import { useMeta } from '../lib/useMeta'
import { PageHero } from '../components/PageHero'
import { About } from '../sections/About'
import { Highlights } from '../sections/Highlights'
import { TicketsCTA } from '../sections/HomePreviews'
import { RegionBand, Timeline, Vision } from '../sections/AboutExtras'

export default function AboutPage() {
  const { facts } = site
  useMeta({
    title: 'About',
    description: `About ArtistHub — discover ${facts.artists} artists, watch performances and book in one click. ${site.event.name}, ${eventLocation()}, ${eventDates()}.`,
    image: '/media/img/concert-crowd-colour.jpg',
  })
  return (
    <>
      <PageHero
        crumb="About"
        eyebrow={`About ${site.event.name}`}
        title={<>Music, artists &amp; <span className="accent">memories</span></>}
        intro={`ArtistHub — find the artists you love, watch them perform and book them in one click. Plus ${site.event.name}: ${facts.artists} artists live, ${eventDates()}.`}
        image="/media/img/concert-crowd-colour.webp"
      />
      <About />
      <Vision />
      <Timeline />
      <RegionBand />
      <Highlights />
      <TicketsCTA />
    </>
  )
}
