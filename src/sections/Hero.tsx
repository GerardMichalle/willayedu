import { type MouseEvent } from 'react'
import { PenLine } from 'lucide-react'
import Container from '../components/Container'
import Button from '../components/Button'
import HeroVisual from '../components/HeroVisual'
import Reveal from '../components/Reveal'

const scrollToPlatform = (event: MouseEvent<HTMLAnchorElement>) => {
  event.preventDefault()
  document.querySelector('#plataforma')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  window.history.replaceState(null, '', window.location.pathname + window.location.search)
}

// Sube por debajo del menú, que arriba del todo es transparente: así el fondo no se corta en una línea.
// En pantallas grandes llena, junto con la franja, la primera pantalla: lo que sigue recién se ve al bajar
export default function Hero() {
  return (
    <section id="inicio" className="hero-fondo relative -mt-20 overflow-hidden pt-26 pb-16 sm:pt-36 lg:-mt-24 lg:flex lg:min-h-[min(100svh-8.5rem,58rem)] lg:items-center lg:pt-40 lg:pb-16">
      <Container className="relative grid items-center gap-16 max-sm:gap-6 lg:grid-cols-2 lg:gap-12">
        <div>
          <Reveal>
            <h1 className="text-balance text-4xl font-medium leading-[1.08] text-ink sm:text-5xl lg:text-[3.4rem]">
              Control de asistencia y gestión para tu institución
            </h1>
          </Reveal>

          <Reveal delay={80}>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-ink-soft">
              Willay registra la asistencia con tarjeta o código QR, avisa al instante y reúne comunicados y reportes
            </p>
          </Reveal>

          <Reveal delay={160}>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="#plataforma" onClick={scrollToPlatform} variant="secondary" className="px-7 py-3.5">
                Conocer el sistema
              </Button>
              <Button href="#editor" icon={PenLine} className="px-7 py-3.5">
                Probar el editor
              </Button>
            </div>
          </Reveal>
        </div>

        <Reveal delay={120} className="max-sm:order-first">
          <div className="xl:origin-left xl:scale-[1.08]">
            <HeroVisual />
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
