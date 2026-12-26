import { useState } from 'react'
import Container from '../components/Container'
import MockupFrame from '../components/MockupFrame'
import { Detalle, FilaPalabras, ListaPalabras, type Palabra } from '../components/Palabras'
import Reveal from '../components/Reveal'
import { useTurnos } from '../lib/turnos'
import controlVivoScreenshot from '../assets/screenshots/control-vivo-llega.webp'
import modoProfesorScreenshot from '../assets/screenshots/modo_profesor.webp'
import modoLibretasScreenshot from '../assets/screenshots/modo_profesor3.webp'
import modoEstudianteScreenshot from '../assets/screenshots/modoestudiante2.webp'

// Asoman por fuera de la captura, en dos esquinas: acompañan sin tapar lo que se ve
const badgeSpots = [
  { className: '-left-2 -top-5 lg:-left-6 lg:top-3 xl:-left-8', delay: '0s' },
  { className: '-right-2 -bottom-4 lg:-right-4 lg:-bottom-5 xl:-right-8', delay: '-3.5s' },
]

// Cada palabra abre su pantalla
const slides: (Palabra & { src: string; label: string; alt: string; badges: [string, string] })[] = [
  {
    src: controlVivoScreenshot,
    id: 'asistencia',
    titulo: 'Asistencia',
    detalle: 'Las entradas del día, al momento',
    label: 'Vista de control en vivo',
    alt: 'Control en vivo de Willay: las entradas del día y quién acaba de llegar',
    badges: ['Entrada registrada · 07:38', 'Aviso enviado'],
  },
  {
    src: modoProfesorScreenshot,
    id: 'personal',
    titulo: 'Personal',
    detalle: 'Cada uno ve a su grupo en una pantalla',
    label: 'Vista del personal',
    alt: 'Panel del personal en Willay con asistencia en vivo y acciones rápidas del grupo',
    badges: ['Tu grupo en tiempo real', 'Comunicado al grupo'],
  },
  {
    src: modoLibretasScreenshot,
    id: 'documentos',
    titulo: 'Documentos',
    detalle: 'Se suben y el responsable se entera',
    label: 'Documentos (módulo opcional)',
    alt: 'Carga de documentos digitales por el personal en Willay, un módulo opcional',
    badges: ['Documento subido', 'Responsable avisado'],
  },
  {
    src: modoEstudianteScreenshot,
    id: 'usuario',
    titulo: 'Usuario',
    detalle: 'Cada quien con su tarjeta y su asistencia',
    label: 'Vista del usuario',
    alt: 'Perfil del usuario en Willay con tarjeta digital, código QR y asistencia',
    badges: ['Tarjeta digital con QR', 'Asistencia del mes'],
  },
]

const capturas = (index: number, alAmpliar: (abierta: boolean) => void) =>
  slides.map((slide, n) => {
    const visible = n === index
    return (
      <div
        key={slide.id}
        inert={!visible}
        className={`relative col-start-1 row-start-1 transition-opacity duration-700 ease-out ${visible ? 'z-10' : 'pointer-events-none opacity-0'}`}
      >
        <MockupFrame src={slide.src} label={slide.label} alt={slide.alt} aspect="aspect-[1901/904]" zoomable onZoomChange={visible ? alAmpliar : undefined} />

        {slide.badges.map((text, i) => (
          <div
            key={text}
            aria-hidden="true"
            className={`pointer-events-none absolute z-20 transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${visible ? '' : i ? 'translate-x-4' : '-translate-x-4'} ${badgeSpots[i].className}`}
          >
            <div
              className="animate-float rounded-xl border border-line bg-white px-3 py-2 text-[11px] font-medium text-ink shadow-[0_14px_30px_-18px_rgba(31,27,24,0.45)] lg:px-4 lg:py-2.5 lg:text-xs"
              style={{ animationDelay: badgeSpots[i].delay }}
            >
              {text}
            </div>
          </div>
        ))}
      </div>
    )
  })

export default function InteractiveShowcase() {
  // Con la imagen ampliada abierta se queda quieta, aunque el mouse o el foco ya no estén encima
  const [ampliada, setAmpliada] = useState(false)
  const { caja, n, ir, avance, pasar, pausa } = useTurnos<HTMLDivElement>(slides.length, 5500, ampliada)
  const palabras = {
    palabras: slides,
    elegida: n,
    onElegir: ir,
    avance,
    onTermina: pasar,
    etiqueta: 'Qué ver de la plataforma',
  }

  return (
    <section id="plataforma" className="scroll-mt-6 bg-gradient-to-b from-transparent via-brand-soft/80 to-transparent py-24">
      <Container>
        <div ref={caja} {...pausa} className="grid items-center gap-y-8 lg:grid-cols-[19rem_1fr] lg:gap-x-20">
          <Reveal className="max-lg:text-center">
            <h2 className="text-balance text-3xl font-medium text-ink sm:text-4xl">Una plataforma diseñada para simplificar tu día</h2>
            <ListaPalabras {...palabras} className="mt-7 max-lg:hidden" />
            <div className="mt-8 lg:hidden">
              <FilaPalabras {...palabras} className="justify-between text-[15px] sm:justify-center sm:gap-8 sm:text-base" />
              <Detalle palabra={slides[n]} className="mt-3" />
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="relative isolate mx-auto grid w-full max-w-xl lg:max-w-none">{capturas(n, setAmpliada)}</div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
