import { useEffect, useRef, useState } from 'react'

/** Video sin sonido que se descarga al acercarse y solo corre mientras se ve */
export default function Video({ src, poster, alt, className = '' }: { src: string; poster: string; alt: string; className?: string }) {
  const video = useRef<HTMLVideoElement>(null)
  const [cerca, setCerca] = useState(false)

  useEffect(() => {
    const node = video.current
    if (!node || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const llega = new IntersectionObserver(([entry]) => entry.isIntersecting && setCerca(true), { rootMargin: '400px 0px' })
    // Si el equipo no deja reproducirlo solo (ahorro de batería), queda su primera imagen
    const mira = new IntersectionObserver(([entry]) => (entry.isIntersecting ? void node.play().catch(() => {}) : node.pause()), { threshold: 0.15 })
    llega.observe(node)
    mira.observe(node)
    return () => {
      llega.disconnect()
      mira.disconnect()
    }
  }, [cerca])

  return <video ref={video} src={cerca ? src : undefined} poster={poster} muted loop playsInline preload="none" aria-label={alt} className={className} />
}
