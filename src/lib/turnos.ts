import { type FocusEvent, type PointerEvent, useEffect, useRef, useState } from 'react'
import type { Avance } from '../components/Palabras'

/** Elementos que se encienden por turnos; `ms` puede ser distinto para cada uno. El turno lo mide la raya fina: si se pausa, se pausa todo, y fuera de la vista no corre nada */
export function useTurnos<T extends HTMLElement>(total: number, ms: number | ((n: number) => number), detenido = false) {
  const caja = useRef<T>(null)
  const [n, setN] = useState(0)
  const [vuelta, setVuelta] = useState(0)
  const [enVista, setEnVista] = useState(false)
  const [quieto, setQuieto] = useState(false)
  const [calma] = useState(() => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    const nodo = caja.current
    if (!nodo) return
    const observer = new IntersectionObserver(([e]) => setEnVista(e.isIntersecting), { threshold: 0.35 })
    observer.observe(nodo)
    return () => observer.disconnect()
  }, [])

  const ir = (i: number) => {
    setN((i + total) % total)
    setVuelta((v) => v + 1)
  }
  const avance: Avance | undefined = calma ? undefined : { clave: `${n}-${vuelta}`, de: 0, a: 1, ms: typeof ms === 'number' ? ms : ms(n), corre: enVista && !quieto && !detenido }

  return {
    caja,
    n,
    ir,
    enVista,
    calma,
    avance,
    pasar: () => ir(n + 1),
    // Con el mouse encima o recorriendo con el teclado se queda quieto; un toque en el celular no lo detiene
    pausa: {
      onPointerEnter: (e: PointerEvent) => e.pointerType === 'mouse' && setQuieto(true),
      onPointerLeave: () => setQuieto(false),
      onFocus: (e: FocusEvent) => e.target.matches(':focus-visible') && setQuieto(true),
      onBlur: () => setQuieto(false),
    },
  }
}
