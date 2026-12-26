import { useEffect, useRef } from 'react'
import { captura } from '../lib/tomas'
import ancho from '../assets/videos/max-ai-ancho.mp4'
import alto from '../assets/videos/max-ai-alto.mp4'

/** Lo que dura el video: da la vuelta sin que se note el corte */
export const MAX_MS = 6400

/** Max AI trabajando en un documento, grabado del panel real del editor */
export default function EscenaMax({ vertical, corre }: { vertical: boolean; corre: boolean }) {
  const video = useRef<HTMLVideoElement>(null)
  const forma = vertical ? 'alto' : 'ancho'

  useEffect(() => {
    // Si el equipo no deja reproducirlo solo (ahorro de batería), queda su primera imagen
    if (corre) video.current?.play().catch(() => {})
    else video.current?.pause()
  }, [corre, forma])

  return (
    <video
      key={forma}
      ref={video}
      src={corre ? (vertical ? alto : ancho) : undefined}
      poster={captura(`max-ai-${forma}`)}
      muted
      loop
      playsInline
      preload="none"
      className="absolute inset-0 h-full w-full bg-[#2a1d2e] object-cover"
    />
  )
}
