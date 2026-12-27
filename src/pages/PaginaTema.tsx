import { ArrowRight, ArrowUpRight } from 'lucide-react'
import Navbar from '../layouts/Navbar'
import Footer from '../layouts/Footer'
import Container from '../components/Container'
import Button from '../components/Button'
import Reveal from '../components/Reveal'
import Accordion from '../components/Accordion'
import SectionHeading from '../components/SectionHeading'
import ScrollToTop from '../components/ScrollToTop'
import ChatWidget from '../components/ChatWidget'
import { PAGINAS_POR_RUTA, type Enlace, type PaginaTema as Pagina } from '../lib/paginas'

const externo = (e: Enlace) => (e.externo ? { target: '_blank', rel: 'noopener noreferrer' } : {})

// Una página de un solo tema (control de asistencia, QR, RFID, avisos, editor PDF). El H1 y la introducción se ven
// de inmediato, sin animación, porque son lo primero que lee Google y lo que la persona buscó
export default function PaginaTema({ pagina }: { pagina: Pagina }) {
  const relacionadas = pagina.relacionadas.map((ruta) => PAGINAS_POR_RUTA[ruta]).filter(Boolean)

  return (
    <div className="flex min-h-screen flex-col select-none bg-warm">
      <Navbar />
      <main>
        <section className="hero-fondo relative -mt-20 overflow-hidden pt-32 pb-16 sm:pt-40 lg:-mt-24 lg:pt-44 lg:pb-20">
          <Container className="relative max-w-4xl">
            <nav aria-label="Estás en" className="text-sm text-ink-apagado">
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <a href="/" className="transition-colors hover:text-ink">Inicio</a>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-ink-soft">{pagina.etiqueta}</li>
              </ol>
            </nav>
            <h1 className="mt-6 text-balance text-4xl font-medium leading-[1.08] text-ink sm:text-5xl lg:text-[3.4rem]">
              {pagina.h1}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">{pagina.intro}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href={pagina.accion.href} {...externo(pagina.accion)} icon={pagina.accion.externo ? ArrowUpRight : ArrowRight} className="px-7 py-3.5">
                {pagina.accion.texto}
              </Button>
              <Button href={pagina.secundaria.href} {...externo(pagina.secundaria)} variant="secondary" className="px-7 py-3.5">
                {pagina.secundaria.texto}
              </Button>
            </div>
          </Container>
        </section>

        <section className="py-12 sm:py-16">
          <Container className="max-w-4xl">
            <div className="flex flex-col divide-y divide-line border-y border-line">
              {pagina.secciones.map((s) => (
                <Reveal key={s.h2} className="grid gap-4 py-10 sm:py-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.3fr)] lg:gap-12">
                  <h2 className="text-balance text-2xl font-medium leading-snug text-ink sm:text-3xl">{s.h2}</h2>
                  <div className="flex flex-col gap-4">
                    {s.parrafos.map((texto) => (
                      <p key={texto} className="text-lg leading-relaxed text-ink-soft">{texto}</p>
                    ))}
                  </div>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>

        <section className="py-12 sm:py-16">
          <Container className="max-w-3xl">
            <Reveal>
              <SectionHeading title="Preguntas frecuentes" />
            </Reveal>
            <Reveal delay={80} className="mt-10">
              <Accordion items={pagina.preguntas.map((p) => ({ question: p.pregunta, answer: p.respuesta }))} />
            </Reveal>
          </Container>
        </section>

        {relacionadas.length > 0 && (
          <section className="py-12 sm:py-16">
            <Container className="max-w-4xl">
              <Reveal>
                <h2 className="text-balance text-2xl font-medium text-ink sm:text-3xl">También te puede interesar</h2>
              </Reveal>
              <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {relacionadas.map((r, i) => (
                  <Reveal key={r.ruta} delay={i * 80}>
                    <a
                      href={r.ruta}
                      className="group flex h-full flex-col gap-2 rounded-2xl border border-line bg-white p-6 transition-colors hover:border-brand-dark/30"
                    >
                      <span className="flex items-center justify-between gap-3 text-base font-medium text-ink">
                        {r.etiqueta}
                        <ArrowRight className="h-4 w-4 shrink-0 text-brand transition-transform group-hover:translate-x-0.5" strokeWidth={2} aria-hidden="true" />
                      </span>
                      <span className="text-sm leading-relaxed text-ink-soft">{r.resumen}</span>
                    </a>
                  </Reveal>
                ))}
              </div>
            </Container>
          </section>
        )}

        <section className="pt-8 pb-24">
          <Container className="max-w-4xl">
            <Reveal>
              <div className="flex flex-col items-start gap-6 rounded-3xl border border-line bg-white px-8 py-10 sm:px-12 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-xl">
                  <h2 className="text-balance text-2xl font-medium text-ink sm:text-3xl">{pagina.cierre.titulo}</h2>
                  <p className="mt-3 text-lg leading-relaxed text-ink-soft">{pagina.cierre.texto}</p>
                </div>
                <Button href={pagina.cierre.accion.href} {...externo(pagina.cierre.accion)} icon={pagina.cierre.accion.externo ? ArrowUpRight : ArrowRight} className="shrink-0 px-7 py-3.5">
                  {pagina.cierre.accion.texto}
                </Button>
              </div>
            </Reveal>
          </Container>
        </section>
      </main>
      <Footer />
      <ScrollToTop />
      <ChatWidget />
    </div>
  )
}
