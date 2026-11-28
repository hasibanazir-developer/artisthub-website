import { eventDates, site } from '../config/site'
import { useMeta } from '../lib/useMeta'
import { PageHero } from '../components/PageHero'
import { Experience } from '../sections/Experience'
import { TicketsCTA } from '../sections/HomePreviews'
import { Moments, NightBand } from '../sections/ExperienceExtras'

export default function ExperiencePage() {
  const { facts } = site
  useMeta({
    title: 'Experience',
    description: `Live stages, big crowds and nights under the lights — the ${site.event.name} experience, ${eventDates()}.`,
    image: '/media/img/festival-crowd.jpg',
  })
  return (
    <>
      <PageHero
        crumb="Experience"
        eyebrow="The Experience"
        title={<>Into the <span className="accent">night</span></>}
        intro={`${site.event.name}: ${facts.artists} artists, ${facts.days} days and ${facts.nights} nights of live music, lights and good company.`}
        image="/media/img/crowd-lights-still.webp"
      />
      <Experience />
      <Moments />
      <NightBand />
      <TicketsCTA />
    </>
  )
}
