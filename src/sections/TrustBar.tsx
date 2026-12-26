import { useEffect, useRef } from 'react'
import Glifo, { type NombreGlifo } from '../components/Glifo'
import Reveal from '../components/Reveal'

const PALABRAS: { nombre: string; glifo: NombreGlifo }[] = [
  { nombre: 'Asistencia', glifo: 'asistencia' },
  { nombre: 'Código QR', glifo: 'qr' },
  { nombre: 'Avisos', glifo: 'avisos' },
  { nombre: 'Comunicados', glifo: 'comunicados' },
  { nombre: 'Reportes', glifo: 'reportes' },
  { nombre: 'Documentos', glifo: 'documentos' },
  { nombre: 'Editor PDF', glifo: 'editor' },
]

// Cuatro copias de la lista: se corre una entera y las otras tres llenan cualquier pantalla, así nunca se ve el empalme
const COPIAS = [0, 1, 2, 3]

/** Todo lo que reúne Willay, pasando sin fin. La palabra que cruza el centro se enciende entera */
export default function TrustBar() {
  const caja = useRef<HTMLDivElement>(null)
  const lista = useRef<HTMLUListElement>(null)

  useEffect(() => {
    const nodo = caja.current
    const animacion = lista.current?.getAnimations()[0]
    if (!nodo || !lista.current) return

    const centro = new IntersectionObserver(
      (entradas) => entradas.forEach((e) => e.target.toggleAttribute('data-centro', e.isIntersecting)),
      { root: nodo, rootMargin: '0px -49% 0px -49%' },
    )
    for (const palabra of lista.current.children) centro.observe(palabra)

    // Fuera de la vista no corre
    const vista = new IntersectionObserver(([e]) => (e.isIntersecting ? animacion?.play() : animacion?.pause()))
    vista.observe(nodo)
    return () => {
      centro.disconnect()
      vista.disconnect()
    }
  }, [])

  return (
    <section aria-label="Lo que reúne Willay" className="py-4 lg:py-6">
      <Reveal>
        <div ref={caja} className="franja overflow-hidden">
          <ul ref={lista} className="franja-corre flex w-max font-display text-2xl font-medium tracking-[-0.01em] text-ink lg:text-[1.75rem]">
            {COPIAS.flatMap((copia) =>
              PALABRAS.map(({ nombre, glifo }) => (
                <li key={`${copia}-${nombre}`} aria-hidden={copia > 0} className="flex shrink-0 items-center gap-3 px-6 leading-[1.6] sm:gap-3.5 whitespace-nowrap sm:px-9">
                  <Glifo nombre={glifo} className="h-[1.15em] w-[1.15em]" />
                  {nombre}
                </li>
              )),
            )}
          </ul>
        </div>
      </Reveal>
    </section>
  )
}
