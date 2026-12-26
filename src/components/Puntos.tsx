import { useEffect, useRef, type CSSProperties } from 'react'

// Lugar (%), tamaño (px), color y cuánto tarda en ir y volver. Cada capa sigue al mouse a distinta distancia
type Punto = [x: number, y: number, tamano: number, color: string, segundos: number]

const ROJO = 'bg-brand'
const ROSA = 'bg-brand-accent'
const CAPAS: { lejos: number; puntos: Punto[] }[] = [
  { lejos: 10, puntos: [[7, 30, 6, ROSA, 17], [24, 82, 5, ROSA, 21], [62, 10, 6, ROSA, 19], [80, 66, 5, ROSA, 23], [94, 22, 6, ROSA, 18]] },
  { lejos: 22, puntos: [[13, 62, 11, ROSA, 15], [31, 16, 9, ROSA, 18], [88, 44, 12, ROSA, 16], [70, 88, 9, ROSA, 20]] },
  { lejos: 38, puntos: [[4, 78, 15, ROJO, 14], [19, 34, 10, ROJO, 17], [79, 18, 14, ROJO, 15], [96, 80, 11, ROJO, 18]] },
]

// En pantallas angostas el texto ocupa todo el ancho: ahí solo quedan los puntos de arriba, de abajo y de los bordes
const tapaTexto = (x: number, y: number) => x > 5 && x < 95 && y > 28 && y < 80

/** Los puntos del logo, sueltos y flotando. Solo transform, y fuera de la vista se detienen */
export default function Puntos() {
  const caja = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const nodo = caja.current
    const seccion = nodo?.parentElement
    if (!nodo || !seccion) return
    const observer = new IntersectionObserver(([e]) => nodo.toggleAttribute('data-quieto', !e.isIntersecting))
    observer.observe(nodo)

    let cuadro = 0
    let x = 0
    let y = 0
    const mover = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      x = e.clientX / window.innerWidth - 0.5
      y = e.clientY / window.innerHeight - 0.5
      cuadro ||= requestAnimationFrame(() => {
        cuadro = 0
        CAPAS.forEach(({ lejos }, i) => {
          const capa = nodo.children[i] as HTMLElement
          capa.style.transform = `translate3d(${(-x * lejos).toFixed(1)}px, ${(-y * lejos).toFixed(1)}px, 0)`
        })
      })
    }
    seccion.addEventListener('pointermove', mover, { passive: true })
    return () => {
      observer.disconnect()
      cancelAnimationFrame(cuadro)
      seccion.removeEventListener('pointermove', mover)
    }
  }, [])

  return (
    <div ref={caja} aria-hidden="true" data-quieto="" className="puntos pointer-events-none absolute inset-0">
      {CAPAS.map(({ lejos, puntos }) => (
        <div key={lejos} className="puntos-capa absolute inset-0">
          {puntos.map(([x, y, tamano, color, segundos]) => (
            <i
              key={`${x}-${y}`}
              className={`absolute rounded-full ${color} ${tapaTexto(x, y) ? 'max-lg:hidden' : ''}`}
              style={{ left: `${x}%`, top: `${y}%`, width: tamano, height: tamano, animationDuration: `${segundos}s`, animationDelay: `${-x / 5}s` } as CSSProperties}
            />
          ))}
        </div>
      ))}
    </div>
  )
}
