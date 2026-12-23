import { type MouseEvent } from 'react'
import { ArrowRight, FileSpreadsheet, PenLine, ScanLine, Smartphone } from 'lucide-react'
import Container from '../components/Container'
import Button from '../components/Button'
import HeroVisual from '../components/HeroVisual'
import Reveal from '../components/Reveal'
import { PLAY_STORE_URL } from '../lib/constants'

const scrollToPlatform = (event: MouseEvent<HTMLAnchorElement>) => {
  event.preventDefault()
  document.querySelector('#plataforma')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  window.history.replaceState(null, '', window.location.pathname + window.location.search)
}

export default function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden pt-16 pb-24 max-sm:pt-6 lg:pt-24 lg:pb-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-[-10%] h-[420px] w-[420px] rounded-full bg-brand-soft-2 blur-3xl"
      />

      <Container className="relative grid items-center gap-16 max-sm:gap-4 lg:grid-cols-2 lg:gap-12">
        <div>
          <Reveal>
            <a
              href="#editor"
              className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-white py-1.5 pl-1.5 pr-4 text-sm text-ink-soft shadow-sm transition-colors hover:border-brand/40"
            >
              <span className="rounded-full bg-brand px-2.5 py-0.5 text-xs font-semibold text-white">Nuevo</span>
              Willay Editor para tus PDF
              <ArrowRight className="h-4 w-4 text-brand" strokeWidth={2} aria-hidden="true" />
            </a>
          </Reveal>

          <Reveal>
            <h1 className="mt-6 text-4xl font-medium leading-[1.08] text-ink sm:text-5xl lg:text-[3.4rem]">
              Todo el control de tu institución en un solo lugar
            </h1>
          </Reveal>

          <Reveal delay={80}>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-ink-soft">
              Willay registra la asistencia con tarjeta o código QR, avisa al instante y reúne
              comunicados y reportes en una sola plataforma, con app Android y soporte en línea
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

          <Reveal delay={200}>
            <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2.5 text-sm text-ink-soft">
              <li className="flex items-center">
                <a
                  href={PLAY_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-ink"
                >
                  <Smartphone className="h-4 w-4 text-brand" strokeWidth={1.8} aria-hidden="true" />
                  App Android en Google Play
                </a>
              </li>
              <li className="flex items-center gap-2">
                <ScanLine className="h-4 w-4 text-brand" strokeWidth={1.8} aria-hidden="true" />
                Asistencia con tarjeta o código QR
              </li>
              <li className="flex items-center gap-2">
                <FileSpreadsheet className="h-4 w-4 text-brand" strokeWidth={1.8} aria-hidden="true" />
                Importa tu lista desde Excel
              </li>
            </ul>
          </Reveal>

          <Reveal delay={240}>
            <p className="mt-8 max-w-md text-sm leading-relaxed text-ink-faint">
              <span className="font-medium text-ink-soft">Willay</span> viene del quechua:{' '}
              <em className="not-italic text-ink-soft">avisar, contar, hacer saber</em>. Gestiona la asistencia de tu institución y mantén informados a todos, al instante
            </p>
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