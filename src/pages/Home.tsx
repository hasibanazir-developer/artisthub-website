import { eventDates, eventLocation, site } from '../config/site'
import { useMeta } from '../lib/useMeta'
import { Hero } from '../sections/Hero'
import { Marquee } from '../components/Marquee'
import { Highlights } from '../sections/Highlights'
import { WhatWeDo } from '../sections/WhatWeDo'
import {
  ExperiencePreview,
  FeaturedArtistsPreview,
  LocationPreview,
  TicketsCTA,
} from '../sections/HomePreviews'
import { AboutPreview, ContactPreview } from '../sections/HomeMorePreviews'

export default function Home() {
  const { facts } = site
  useMeta({
    title: 'ArtistHub',
    description: `${site.event.name} — ${facts.artists} artists live in ${eventLocation()}, ${eventDates()}. Book your favourite artist on one click. Powered by ${site.poweredBy.name}.`,
  })
  return (
    <>
      <div className="home">
        <Hero />
        <Marquee />
        <Highlights />
        {/* Same order as the menu: About → Artists → Experience → What We Do → Location → Contact */}
        <AboutPreview />
        <FeaturedArtistsPreview />
        <ExperiencePreview />
        <WhatWeDo />
        <LocationPreview />
        <ContactPreview />
        <TicketsCTA image="/media/img/red-light-tunnel-still.webp" />
      </div>
    </>
  )
}
