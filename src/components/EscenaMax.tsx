import { useEffect, useRef } from 'react'
import { captura } from '../lib/tomas'
import video from '../assets/videos/max-ai.mp4'

/** Lo que dura el video: da la vuelta sin que se note el corte */
export const MAX_MS = 9500

/**
 * Max AI toma el control de un documento con su propio cursor, grabado del editor real.
 * En celulares, donde la ventana es más alta que ancha, se ve el documento y no el panel
 */
export default function EscenaMax({ corre, quieta }: { corre: boolean; quieta: boolean }) {
  const nodo = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    // Si el equipo no deja reproducirlo solo (ahorro de batería), queda su primera imagen
    if (corre) nodo.current?.play().catch(() => {})
    else nodo.current?.pause()
  }, [corre])

  return (
    <video
      ref={nodo}
      src={corre ? video : undefined}
      poster={captura(quieta ? 'max-ai-entra' : 'max-ai')}
      muted
      loop
      playsInline
      preload="none"
      className="absolute inset-0 h-full w-full object-cover object-[28%_50%]"
    />
  )
}
