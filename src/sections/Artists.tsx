import { useEffect, useMemo, useRef, useState } from 'react'
import { artists } from '../data/artists'
import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/motion'
import { initReveals } from '../lib/animations'
import { ArtistCard } from '../components/ArtistCard'
import { SearchIcon } from '../components/Icons'
import { site } from '../config/site'
import { CATEGORIES, GENRES, type Genre } from '../data/categories'
import { Dropdown } from '../components/Dropdown'
import './Artists.css'

const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')
const USED_LETTERS = new Set(artists.map((a) => a.name[0].toUpperCase()))
const ORDER_OPTIONS = [
  { value: 'az', label: 'All · A – Z' },
  { value: 'za', label: 'All · Z – A' },
]
const LETTER_OPTIONS = LETTERS.map((l) => ({ value: l, label: l, disabled: !USED_LETTERS.has(l) }))

/** `asPage`: render the title as the page's <h1> (on /artists). */
export function Artists({ asPage = false }: { asPage?: boolean }) {
  const Title = asPage ? 'h1' : 'h2'
  const root = useRef<HTMLElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const [cat, setCat] = useState('all')
  // A–Z dropdown: 'az' / 'za' = everyone in that order; a single letter = names starting with it.
  const [alpha, setAlpha] = useState('az')
  const [genre, setGenre] = useState<Genre>('All genres')
  const [query, setQuery] = useState('')
  const category = CATEGORIES.find((c) => c.id === cat) ?? CATEGORIES[0]
  const letter = alpha.length === 1 ? alpha : null
  const filtering = cat !== 'all' || genre !== 'All genres' || !!letter || query.trim() !== ''

  const featured = useMemo(() => artists.filter((a) => a.featured), [])
  const list = useMemo(() => {
    const q = query.trim().toLowerCase()
    return [...artists]
      .sort((a, b) => (alpha === 'za' ? -1 : 1) * a.name.localeCompare(b.name))
      .filter(category.match)
      .filter((a) => (genre === 'All genres' ? true : a.genres.includes(genre)))
      .filter((a) => (letter ? a.name[0].toUpperCase() === letter : true))
      .filter((a) => (q ? a.name.toLowerCase().includes(q) : true))
  }, [category, genre, alpha, letter, query])


  // Section-level reveals + featured stagger
  useEffect(() => {
    if (!root.current) return
    const clean = initReveals(root.current)
    if (prefersReducedMotion()) return clean
    const ctx = gsap.context(() => {
      gsap.from('.acard--feature', {
        y: 60,
        opacity: 0,
        duration: 1.3,
        ease: 'expo.out',
        stagger: { each: 0.07, grid: 'auto', from: 'start' },
        scrollTrigger: { trigger: '.artists__featured', start: 'top 85%' },
      })
    }, root)
    return () => {
      clean()
      ctx.revert()
    }
  }, [])

  // Grid cards: batch reveal; re-run whenever the filtered list changes
  useEffect(() => {
    if (!gridRef.current || prefersReducedMotion()) return
    const cards = gridRef.current.querySelectorAll<HTMLElement>('.acard--grid')
    gsap.set(cards, { opacity: 0, y: 50, scale: 0.96 })
    const triggers = ScrollTrigger.batch(cards, {
      start: 'top 92%',
      once: true,
      onEnter: (batch) =>
        gsap.to(batch, { opacity: 1, y: 0, scale: 1, duration: 0.9, ease: 'expo.out', stagger: 0.05, overwrite: true }),
    })
    ScrollTrigger.refresh()
    return () => {
      triggers.forEach((t) => t.kill())
      gsap.set(cards, { clearProps: 'opacity,transform' })
    }
  }, [list])

  return (
    <section id="artists" className="artists" ref={root} aria-labelledby="artists-title">
      <div className="artists__aura" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>

      <div className="container">
        <header className="artists__head">
          <div>
            <p className="eyebrow" data-reveal="fade">
              The Artists
            </p>
            <Title id="artists-title" className="artists__title display" data-skew>
              <span data-split="chars">Pick your</span>
              <span className="artists__title-2" data-split="chars" data-delay="0.1">
                <span className="accent">favourite</span>
              </span>
            </Title>
          </div>
          <p className="artists__intro" data-reveal="up">
            {site.facts.roster} artists. Open any profile to watch a performance and listen — then book in one click.
          </p>
        </header>

        <div className="artists__filters glass" role="search">
          <div className="artists__dds">
            <Dropdown
              label="A–Z"
              value={alpha}
              options={ORDER_OPTIONS}
              grid={LETTER_OPTIONS}
              gridTitle="Starts with"
              onChange={setAlpha}
            />
            <Dropdown
              label="Category"
              value={cat}
              options={CATEGORIES.map((c) => ({ value: c.id, label: c.label }))}
              onChange={setCat}
            />
            <Dropdown
              label="Genre"
              value={genre}
              options={GENRES.map((g) => ({ value: g, label: g === 'All genres' ? 'All' : g }))}
              onChange={(v) => setGenre(v as Genre)}
            />
          </div>
          <label className="artists__search">
            <SearchIcon width={18} height={18} />
            <span className="sr-only">Search artists by name</span>
            <input
              type="search"
              placeholder="Search artists"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
        </div>

        {/* Headliners show only while no filter is used — with a filter, results sit right under the bar */}
        {!filtering && (
          <>
            <h3 className="artists__sub" data-reveal="left">
              <span>Headliners</span>
            </h3>
            <div className="artists__featured">
              {featured.map((a) => (
                <ArtistCard key={a.slug} artist={a} variant="feature" />
              ))}
            </div>
          </>
        )}

        <div className="artists__count" aria-live="polite">
          {cat === 'all' ? `${site.facts.roster} artists` : category.label}
          {genre !== 'All genres' && ` · ${genre}`}
          {letter ? ` · starting with ${letter}` : ` · ${alpha === 'za' ? 'Z–A' : 'A–Z'}`}
          {filtering && (
            <button
              type="button"
              className="artists__reset"
              onClick={() => {
                setCat('all')
                setGenre('All genres')
                setAlpha('az')
                setQuery('')
              }}
            >
              Clear filters
            </button>
          )}
        </div>

        <div className="artists__grid" ref={gridRef}>
          {list.map((a) => (
            <ArtistCard key={a.slug} artist={a} />
          ))}
          {list.length === 0 && <p className="artists__empty">No artist matches these filters.</p>}
        </div>
      </div>

    </section>
  )
}
