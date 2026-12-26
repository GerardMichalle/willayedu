import type { CSSProperties } from 'react'
import Container from '../components/Container'
import Puntos from '../components/Puntos'
import Reveal from '../components/Reveal'

// Los cinco puntos del logo: su sitio (en "em") y desde dónde llegan volando
const LOGO: { lugar: string; desde: [string, string]; color: string }[] = [
  { lugar: 'left-[1.16em] top-[0.26em] h-[0.88em] w-[0.88em]', desde: ['-9em', '-3em'], color: 'bg-brand' },
  { lugar: 'left-[1.16em] top-[2.06em] h-[0.88em] w-[0.88em]', desde: ['7em', '5em'], color: 'bg-brand' },
  { lugar: 'left-[0.26em] top-[1.16em] h-[0.88em] w-[0.88em]', desde: ['-12em', '4em'], color: 'bg-brand' },
  { lugar: 'left-[2.06em] top-[1.16em] h-[0.88em] w-[0.88em]', desde: ['11em', '-2em'], color: 'bg-brand' },
  { lugar: 'left-[1.26em] top-[1.26em] h-[0.68em] w-[0.68em]', desde: ['0em', '-5em'], color: 'bg-brand-accent' },
]

/** De dónde sale el nombre. Al llegar, los puntos sueltos se juntan y forman el logo */
export default function Significado() {
  return (
    <section aria-labelledby="significado" className="relative overflow-hidden py-24 lg:py-32">
      <Puntos />
      <Container className="relative">
        <Reveal className="significado mx-auto flex max-w-2xl flex-col items-center text-center">
          <span aria-hidden="true" className="relative block h-[3.2em] w-[3.2em] text-lg">
            {LOGO.map(({ lugar, desde: [x, y], color }, i) => (
              <i
                key={i}
                className={`significado-punto absolute rounded-full ${lugar} ${color}`}
                style={{ '--x': x, '--y': y, transitionDelay: `${i * 70}ms` } as CSSProperties}
              />
            ))}
          </span>
          <h2 id="significado" className="mt-8 text-balance text-4xl font-medium leading-[1.1] text-ink sm:text-5xl lg:text-6xl">
            Willay significa avisar
          </h2>
          <p className="mt-6 text-balance text-lg leading-relaxed text-ink-apagado sm:text-xl sm:leading-relaxed">
            En quechua es contar, dar noticia, hacer saber.{' '}
            <span className="font-medium text-ink">Por eso cada ingreso, comunicado y reporte llega a quien debe enterarse</span>
          </p>
        </Reveal>
      </Container>
    </section>
  )
}
