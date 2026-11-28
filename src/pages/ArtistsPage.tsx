import { site } from '../config/site'
import { useMeta } from '../lib/useMeta'
import { Artists } from '../sections/Artists'

export default function ArtistsPage() {
  useMeta({
    title: 'Artists',
    description: `The ArtistHub lineup — ${site.facts.roster} artists across pop, rock, folk, Sufi and qawwali. Watch performances, listen, and book your favourite.`,
  })
  return (
    <>
      <div className="page-top page-anim">
        <Artists asPage />
      </div>
    </>
  )
}
