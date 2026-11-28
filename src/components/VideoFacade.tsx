import { useState } from 'react'
import { PlayIcon } from './Icons'
import './VideoFacade.css'

/**
 * Click-to-load YouTube embed on the privacy-enhanced domain.
 * Nothing loads from YouTube's player until the visitor presses play.
 */
export function VideoFacade({ id, title, className = '' }: { id: string; title: string; className?: string }) {
  const [play, setPlay] = useState(false)
  if (play) {
    return (
      <iframe
        className={`vfacade ${className}`}
        src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    )
  }
  return (
    <button type="button" className={`vfacade vfacade--idle ${className}`} onClick={() => setPlay(true)}>
      <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" />
      <span className="vfacade__play" aria-hidden="true">
        <PlayIcon width={28} height={28} />
      </span>
      <span className="sr-only">Play video: {title}</span>
    </button>
  )
}
