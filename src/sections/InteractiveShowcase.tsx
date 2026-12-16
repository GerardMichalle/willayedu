import { Bell, ChevronLeft, ChevronRight, FileSpreadsheet, Megaphone, ScanLine } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import Container from '../components/Container'
import MockupFrame from '../components/MockupFrame'
import Reveal from '../components/Reveal'
import panelPrincipalScreenshot from '../assets/screenshots/panelprincipal.png'
import modoProfesorScreenshot from '../assets/screenshots/modo_profesor.png'
import modoLibretasScreenshot from '../assets/screenshots/modo_profesor3.png'
import modoEstudianteScreenshot from '../assets/screenshots/modoestudiante2.png'

const points = [
  { icon: ScanLine, text: 'Asistencia registrada en el momento en que el usuario ingresa' },
  { icon: Bell, text: 'Avisos automáticos en la plataforma y en el celular' },
  { icon: Megaphone, text: 'Comunicados en un par de clics, con seguimiento de lectura' },
  { icon: FileSpreadsheet, text: 'Reportes listos para exportar cuando los necesites' },
]

// Dónde va cada burbuja sobre la captura (las mismas 4 posiciones en todas): no tapan "Ver en detalle" ni las flechas
const badgeSpots = [
  { className: 'left-2 top-3 lg:left-[-3%] lg:top-[14%]', delay: '0s' },
  { className: 'right-2 top-[27%] lg:right-[-4%] lg:top-[33%]', delay: '1.2s' },
  { className: 'left-2 bottom-3 lg:left-[-1%] lg:bottom-[5%]', delay: '2.4s' },
  { className: 'right-2 bottom-14 lg:right-[-2%] lg:bottom-[24%]', delay: '0.6s' },
]

const slides = [
  {
    src: panelPrincipalScreenshot,
    label: 'Vista de control en vivo',
    alt: 'Vista de control en vivo de Willay mostrando asistencia, comunicados y documentos del día',
    badges: ['Entrada registrada · 07:38', 'Aviso enviado', 'Comunicado enviado', '98% de asistencia hoy'],
  },
  {
    src: modoProfesorScreenshot,
    label: 'Vista del personal',
    alt: 'Panel del personal en Willay con asistencia en vivo y acciones rápidas del grupo',
    badges: ['Tu grupo en tiempo real', 'Conducta registrada', 'Comunicado al grupo', 'Notas subidas'],
  },
  {
    src: modoLibretasScreenshot,
    label: 'Documentos (módulo opcional)',
    alt: 'Carga de documentos digitales por el personal en Willay, un módulo opcional',
    badges: ['Documento subido', 'Responsable avisado', 'PDF o imagen', 'Ordenado por bimestre'],
  },
  {
    src: modoEstudianteScreenshot,
    label: 'Vista del usuario',
    alt: 'Perfil del usuario en Willay con tarjeta digital, código QR y asistencia',
    badges: ['Tarjeta digital con QR', 'Código que se renueva', 'Descarga tu QR', 'Asistencia del mes'],
  },
]

function ShowcaseCarousel() {
  const [index, setIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [isInView, setIsInView] = useState(false)
  // Con la imagen ampliada abierta el carrusel se queda quieto, aunque el mouse o el foco ya no estén encima
  const [isZoomOpen, setIsZoomOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const node = containerRef.current
    if (!node) return

    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.4 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (isPaused || isZoomOpen || !isInView) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const id = setInterval(() => {
      setIndex((current) => (current + 1) % slides.length)
    }, 4500)
    return () => clearInterval(id)
  }, [isPaused, isZoomOpen, isInView])

  const goTo = (nextIndex: number) => {
    setIndex((nextIndex + slides.length) % slides.length)
  }

  const slide = slides[index]

  return (
    <div
      ref={containerRef}
      className="relative isolate"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
    >
      <div key={slide.label} className="animate-gallery-fade lg:pt-8">
        <div className="relative">
          <MockupFrame
            src={slide.src}
            label={slide.label}
            alt={slide.alt}
            aspect="aspect-[1901/904]"
            zoomable
            onZoomChange={setIsZoomOpen}
          />

          {slide.badges.map((text, i) => (
            <div
              key={text}
              aria-hidden="true"
              className={`animate-float pointer-events-none absolute z-40 rounded-xl border border-line bg-white px-3 py-2 text-[11px] font-medium text-ink shadow-lg shadow-ink/5 lg:px-4 lg:py-2.5 lg:text-xs ${badgeSpots[i].className}`}
              style={{ animationDelay: badgeSpots[i].delay }}
            >
              {text}
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-10 mt-5 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => goTo(index - 1)}
          aria-label="Captura anterior"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line bg-white text-ink shadow-sm transition-colors hover:bg-brand-soft"
        >
          <ChevronLeft className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
        </button>

        <div className="flex items-center gap-2">
          {slides.map((s, i) => (
            <button
              key={s.label}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Ir a ${s.label}`}
              aria-current={i === index}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === index ? 'w-6 bg-brand' : 'w-2 bg-ink-faint/40 hover:bg-ink-faint/70'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => goTo(index + 1)}
          aria-label="Siguiente captura"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line bg-white text-ink shadow-sm transition-colors hover:bg-brand-soft"
        >
          <ChevronRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}

export default function InteractiveShowcase() {
  return (
    <section id="plataforma" className="scroll-mt-6 bg-brand-soft/40 py-24">
      <Container className="grid items-center gap-16 lg:grid-cols-2 lg:gap-12">
        <Reveal>
          <h2 className="text-3xl font-medium text-ink sm:text-4xl">
            Una plataforma diseñada para simplificar tu día
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-ink-soft">
            Desde el ingreso hasta el reporte que llega a dirección, Willay conecta
            cada paso de la gestión diaria en una sola vista
          </p>

          <ul className="mt-8 flex flex-col gap-5">
            {points.map(({ icon: Icon, text }, index) => (
              <Reveal as="li" key={text} delay={index * 90} className="flex items-start gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-brand shadow-sm">
                  <Icon className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                </span>
                <span className="pt-1.5 text-ink-soft">{text}</span>
              </Reveal>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={120}>
          <div className="mx-auto w-full max-w-md lg:max-w-[720px]">
            <div className="lg:mx-auto lg:w-[80%]">
              <ShowcaseCarousel />
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
