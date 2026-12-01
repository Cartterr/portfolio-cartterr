import { type CSSProperties, useEffect, useRef, useState } from 'react'
import type { PortfolioVideoMedia } from '../../data/types'
import { canAnimate } from '../lib/env'

type LoopVideoProps = {
  media: PortfolioVideoMedia
  className?: string
  style?: CSSProperties
}

/**
 * A short muted loop. Nothing is downloaded until the video nears the viewport, it pauses
 * when scrolled away, and visitors who ask for reduced motion get the poster frame only.
 */
export function LoopVideo({ media, className, style }: LoopVideoProps) {
  const ref = useRef<HTMLVideoElement>(null)
  const [motion] = useState(canAnimate)
  const [near, setNear] = useState(false)

  useEffect(() => {
    const video = ref.current
    if (!motion || !video || typeof IntersectionObserver === 'undefined') return undefined
    // React does not reflect `muted` to the DOM, and autoplay needs it set before play().
    video.muted = true
    video.defaultMuted = true
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setNear(true)
          video.play()?.catch(() => undefined)
        } else {
          video.pause()
        }
      },
      { rootMargin: '200px 0px' },
    )
    observer.observe(video)
    return () => observer.disconnect()
  }, [motion, media.id])

  useEffect(() => {
    const video = ref.current
    if (!near || !video) return
    // The sources were just added, so the element has to pick them up again.
    video.load()
    video.play()?.catch(() => undefined)
  }, [near])

  if (!motion) {
    return (
      <img
        alt={media.alt}
        className={className}
        decoding="async"
        height={media.height}
        loading="lazy"
        src={media.thumbnail}
        style={style}
        width={media.width}
      />
    )
  }

  return (
    <video
      aria-label={media.alt}
      autoPlay
      className={className}
      disablePictureInPicture
      height={media.height}
      loop
      muted
      playsInline
      poster={media.thumbnail}
      preload="none"
      ref={ref}
      style={style}
      width={media.width}
    >
      {near && media.webmSrc ? <source src={media.webmSrc} type="video/webm" /> : null}
      {near ? <source src={media.src} type={media.mimeType} /> : null}
    </video>
  )
}
