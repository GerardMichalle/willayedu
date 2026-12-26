import { useEffect, useRef, useState, type CSSProperties } from 'react'
import Container from '../components/Container'
import Puntos from '../components/Puntos'

// Los cinco puntos del logo: su sitio (en "em") y desde dónde llegan, contando que el logo empieza girado
const LOGO: { lugar: string; desde: [string, string]; color: string }[] = [
  { lugar: 'left-[1.16em] top-[0.26em] h-[0.88em] w-[0.88em]', desde: ['8.2em', '-3.6em'], color: 'bg-brand' },
  { lugar: 'left-[1.16em] top-[2.06em] h-[0.88em] w-[0.88em]', desde: ['-8.1em', '5em'], color: 'bg-brand' },
  { lugar: 'left-[0.26em] top-[1.16em] h-[0.88em] w-[0.88em]', desde: ['-2.2em', '-8.3em'], color: 'bg-brand' },
  { lugar: 'left-[2.06em] top-[1.16em] h-[0.88em] w-[0.88em]', desde: ['0.6em', '7em'], color: 'bg-brand' },
  { lugar: 'left-[1.26em] top-[1.26em] h-[0.68em] w-[0.68em]', desde: ['-7.5em', '-5em'], color: 'bg-brand-accent' },
]

/** De dónde sale el nombre. Cuando se llega, los puntos sueltos se juntan, forman el logo y avisan */
export default function Significado() {
  const logo = useRef<HTMLSpanElement>(null)
  const [llego, setLlego] = useState(false)

  // Espera a que el logo suba hasta donde se mira: si solo asoma por abajo, la animación pasaría sin verse
  useEffect(() => {
    const nodo = logo.current
    if (!nodo) return
    const observer = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        setLlego(true)
        observer.disconnect()
      },
      { rootMargin: '100000px 0px -30% 0px' },
    )
    observer.observe(nodo)
    return () => observer.disconnect()
  }, [])

  return (
    <section aria-labelledby="significado" className="relative overflow-hidden py-24 lg:py-32">
      <Puntos />
      <Container className="relative">
        <div data-llego={llego || undefined} className="significado mx-auto flex max-w-2xl flex-col items-center text-center">
          <span ref={logo} aria-hidden="true" className="significado-logo relative block h-[3.2em] w-[3.2em] text-lg lg:text-xl">
            <i className="significado-onda" />
            <i className="significado-onda" />
            {LOGO.map(({ lugar, desde: [x, y], color }, i) => (
              <i
                key={i}
                className={`significado-punto absolute rounded-full ${lugar} ${color}`}
                style={{ '--x': x, '--y': y, transitionDelay: `${i * 70}ms` } as CSSProperties}
              />
            ))}
          </span>
          <h2 id="significado" className="significado-texto mt-8 text-balance text-4xl font-medium leading-[1.1] text-ink sm:text-5xl lg:text-6xl">
            Willay significa avisar
          </h2>
          <p className="significado-texto mt-6 text-balance text-lg leading-relaxed text-ink-apagado sm:text-xl sm:leading-relaxed">
            En quechua es contar, dar noticia, hacer saber.{' '}
            <span className="font-medium text-ink">Por eso cada ingreso, comunicado y reporte llega a quien debe enterarse</span>
          </p>
        </div>
      </Container>
    </section>
  )
}
