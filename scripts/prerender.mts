/**
 * Post-build: writes dist/<route>/index.html for every page (incl. each artist profile) with the
 * right <title>, description, Open Graph/Twitter tags and canonical link — so search engines and
 * WhatsApp / Facebook / Instagram link previews see real page info before any JavaScript runs.
 * Also writes robots.txt, sitemap.xml (when the site URL is known) and 404.html.
 * Run automatically by `npm run build`.  Optional: SITE_URL=https://example.com npm run build
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { artists } from '../src/data/artists.ts'
import { eventDates, eventLocation, site } from '../src/config/site.ts'

const DIST = join(import.meta.dirname, '..', 'dist')
const BASE = (process.env.SITE_URL || site.url || '').replace(/\/$/, '')
const abs = (p: string) => (BASE ? BASE + p : p)
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const SITE = site.name
const DEFAULT_IMAGE = '/media/img/hero-bg.jpg'
const { facts, event } = site

type Page = { path: string; title: string; description: string; image?: string }
const titled = (t: string) => (t === SITE ? `${SITE} | ${site.headline}` : `${t} | ${SITE}`)

const pages: Page[] = [
  {
    path: '/',
    title: SITE,
    description: `${event.name} — ${facts.artists} artists live in ${eventLocation()}, ${eventDates()}. ${site.headline}. Powered by ${site.poweredBy.name}.`,
  },
  {
    path: '/about',
    title: 'About',
    description: `About ArtistHub — discover ${facts.artists} artists, watch performances and book in one click. ${event.name}, ${eventLocation()}, ${eventDates()}.`,
  },
  {
    path: '/artists',
    title: 'Artists',
    description: `The ArtistHub lineup — ${facts.roster} artists across pop, rock, folk, Sufi and qawwali. Watch performances, listen, and book your favourite.`,
  },
  {
    path: '/experience',
    title: 'Experience',
    description: `Live stages, big crowds and nights under the lights — the ${event.name} experience, ${eventDates()}.`,
  },
  {
    path: '/location',
    title: 'Location',
    description: `${event.name} takes place in ${eventLocation()} on ${eventDates()}. Travel notes and venue updates.`,
  },
  {
    path: '/tickets',
    title: 'Tickets',
    description: `Book tickets for ${event.name} in ${eventLocation()}, ${eventDates()} — Individual, Couple or Group, on WhatsApp.`,
  },
  {
    path: '/contact',
    title: 'Contact',
    description: `Contact ${event.name} — WhatsApp ${site.contact.phone}. ${eventLocation()}, ${eventDates()}.`,
  },
  ...artists.map((a) => ({
    path: `/artists/${a.slug}`,
    title: a.name,
    description:
      `${a.name} — ${a.genres.join(', ')}. ${a.bio ? a.bio.text.split('. ')[0] + '.' : ''} Book tickets for ${event.name}, ${event.destination}, ${eventDates()}.`.replace(
        /\s+/g,
        ' ',
      ),
    image: a.photo ? `${a.photo}.webp` : undefined,
  })),
]

const template = readFileSync(join(DIST, 'index.html'), 'utf8')

/** schema.org event data for the home page — confirmed facts only (no prices, no venue address). */
function eventJsonLd(): string {
  if (!event.year) return ''
  const d = (day: number) => `${event.year}-${String(event.start.month).padStart(2, '0')}-${String(day).padStart(2, '0')}`
  const data = {
    '@context': 'https://schema.org',
    '@type': 'MusicEvent',
    name: event.name,
    description: `${facts.artists} artists live — ${facts.days} Days & ${facts.nights} Nights in ${eventLocation()}.`,
    startDate: d(event.start.day),
    endDate: d(event.start.day + 1),
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    location: {
      '@type': 'Place',
      name: event.destination,
      address: { '@type': 'PostalAddress', addressLocality: event.destination, addressRegion: 'Khyber Pakhtunkhwa', addressCountry: 'PK' },
    },
    image: [abs(DEFAULT_IMAGE)],
    organizer: { '@type': 'Organization', name: SITE, ...(BASE ? { url: BASE } : {}) },
    sponsor: { '@type': 'Organization', name: site.poweredBy.name, url: site.poweredBy.url },
  }
  return `<script type="application/ld+json">${JSON.stringify(data)}</script>`
}

function render(p: Page): string {
  const title = titled(p.title)
  const image = abs(p.image ?? DEFAULT_IMAGE)
  const tags = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(p.description)}" />`,
    `<meta property="og:site_name" content="${SITE}" />`,
    `<meta property="og:type" content="${p.path.startsWith('/artists/') ? 'profile' : 'website'}" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(p.description)}" />`,
    `<meta property="og:image" content="${esc(image)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(title)}" />`,
    `<meta name="twitter:description" content="${esc(p.description)}" />`,
    `<meta name="twitter:image" content="${esc(image)}" />`,
    BASE && `<meta property="og:url" content="${abs(p.path)}" />`,
    BASE && `<link rel="canonical" href="${abs(p.path)}" />`,
    p.path === '/' && eventJsonLd(),
  ]
    .filter(Boolean)
    .join('\n    ')
  // Replace the template's own title / description / og tags with this page's.
  return template
    .replace(/<title>[\s\S]*?<\/title>\s*/, '')
    .replace(/<meta\s+name="description"[\s\S]*?\/>\s*/, '')
    .replace(/<meta\s+property="og:[^"]+"[\s\S]*?\/>\s*/g, '')
    .replace(/<meta\s+name="twitter:[^"]+"[\s\S]*?\/>\s*/g, '')
    .replace('<meta charset="UTF-8" />', `<meta charset="UTF-8" />\n    ${tags}`)
}

// Each page as both /about.html and /about/index.html, so any static host serves it for "/about".
for (const p of pages) {
  const html = render(p)
  const files = p.path === '/' ? [join(DIST, 'index.html')] : [join(DIST, p.path, 'index.html'), join(DIST, `${p.path}.html`)]
  for (const file of files) {
    mkdirSync(dirname(file), { recursive: true })
    writeFileSync(file, html)
  }
}
writeFileSync(
  join(DIST, '404.html'),
  render({ path: '/404', title: 'Page not found', description: 'This page does not exist on ArtistHub.' }).replace(
    '<meta charset="UTF-8" />',
    '<meta charset="UTF-8" />\n    <meta name="robots" content="noindex" />',
  ),
)

writeFileSync(join(DIST, 'robots.txt'), `User-agent: *\nAllow: /\n${BASE ? `\nSitemap: ${BASE}/sitemap.xml\n` : ''}`)
if (BASE) {
  const urls = pages.map((p) => `  <url><loc>${abs(p.path)}</loc></url>`).join('\n')
  writeFileSync(
    join(DIST, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
  )
}
console.log(`prerender: ${pages.length} pages${BASE ? ` + sitemap for ${BASE}` : ' (no site URL yet → no sitemap/canonical)'}`)
