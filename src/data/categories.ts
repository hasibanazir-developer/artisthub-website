import type { Artist } from './artists'

/**
 * Artist Booking categories (client list). Membership is by artist slug and only uses
 * artists already in the lineup — never add people who are not in src/data/artists.ts.
 */
export type Category = { id: string; label: string; match: (a: Artist) => boolean }

const BANDS = ['aur-band', 'jal-band', 'josh-the-band', 'strings', 'young-stunners', 'bayaan', 'sahara-uk', 'zain-zohaib']
const RAPPERS = ['bohemia', 'young-stunners', 'eva-b', 'yo-yo-honey-singh', 'jj47', 'taha-g']
const ACTORS = ['ali-zafar', 'atif-aslam', 'farhan-saeed', 'hira-mani', 'meesha-shafi', 'hadiqa-kiani']
const GROUPS = ['faiz-brothers-qawwal']

const inList = (list: string[]) => (a: Artist) => list.includes(a.slug)

export const CATEGORIES: Category[] = [
  { id: 'all', label: 'All', match: () => true },
  {
    id: 'singers',
    label: 'Singers',
    match: (a) => ![...BANDS, ...RAPPERS, ...GROUPS].includes(a.slug),
  },
  { id: 'qawwal', label: 'Qawwal & Sufi', match: (a) => a.genres.includes('Sufi & Qawwali') },
  { id: 'rappers', label: 'Rappers', match: inList(RAPPERS) },
  { id: 'bands', label: 'Bands', match: inList(BANDS) },
  { id: 'actors', label: 'Actors', match: inList(ACTORS) },
]

export const GENRES = ['All genres', 'Pop & Rock', 'Folk', 'Sufi & Qawwali', 'International'] as const
export type Genre = (typeof GENRES)[number]
