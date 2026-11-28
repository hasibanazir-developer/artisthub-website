import { useEffect } from 'react'

const SITE = 'ArtistHub'
const DEFAULT_IMAGE = '/media/img/hero-bg.jpg'

function setMeta(attr: 'name' | 'property', key: string, value: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.content = value
}

/** Per-page <title>, description and Open Graph tags. */
export function useMeta({ title, description, image = DEFAULT_IMAGE }: { title: string; description: string; image?: string }) {
  useEffect(() => {
    const full = title === SITE ? `${SITE} | Book your favourite artist on one click` : `${title} | ${SITE}`
    document.title = full
    setMeta('name', 'description', description)
    setMeta('property', 'og:title', full)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:image', image)
    setMeta('property', 'og:url', window.location.href)
    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = window.location.origin + window.location.pathname
  }, [title, description, image])
}
