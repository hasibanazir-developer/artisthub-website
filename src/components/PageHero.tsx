import { useEffect, useRef, type ReactNode } from 'react'
import { Link } from 'react-router'
import { initReveals } from '../lib/animations'
import { Ridge } from './Ridge'
import './PageHero.css'

type Props = {
  eyebrow: string
  title: ReactNode
  intro?: ReactNode
  image?: string
  imageAlt?: string
  /** Extra-dark overlay for very bright photos. */
  dark?: boolean
  crumb: string
}

/** Shared header for inner pages: cinematic image, big title, breadcrumb, ridge line. */
export function PageHero({ eyebrow, title, intro, image, imageAlt = '', crumb, dark = false }: Props) {
  const root = useRef<HTMLElement>(null)
  useEffect(() => (root.current ? initReveals(root.current) : undefined), [])

  return (
    <header className={`phero${image ? '' : ' phero--plain'}${dark ? ' phero--dark' : ''}`} ref={root}>
      {image && (
        <div className="phero__media" aria-hidden={!imageAlt}>
          <img src={image} alt={imageAlt} data-speed="0.12" fetchPriority="high" />
        </div>
      )}
      <div className="phero__shade" aria-hidden="true" />
      <div className="container phero__inner">
        <nav className="phero__crumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{crumb}</span>
        </nav>
        <p className="eyebrow" data-reveal="fade">
          {eyebrow}
        </p>
        <h1 className="phero__title display" data-split="chars">
          {title}
        </h1>
        {intro && (
          <p className="phero__intro" data-reveal="up" data-delay="0.2">
            {intro}
          </p>
        )}
      </div>
      <Ridge variant="soft" className="phero__ridge" />
    </header>
  )
}
