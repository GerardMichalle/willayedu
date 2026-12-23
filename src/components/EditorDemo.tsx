import { useEffect, useRef, useState } from 'react'
import { FileDown, LayoutGrid, PenLine, Type } from 'lucide-react'
import inicio from '../assets/screenshots/editor-inicio.webp'
import inicioMovil from '../assets/screenshots/editor-inicio-movil.webp'
import texto from '../assets/screenshots/editor-texto.webp'
import textoMovil from '../assets/screenshots/editor-texto-movil.webp'
import firma from '../assets/screenshots/editor-firma.webp'
import firmaMovil from '../assets/screenshots/editor-firma-movil.webp'
import comprimir from '../assets/screenshots/editor-comprimir.webp'
import comprimirMovil from '../assets/screenshots/editor-comprimir-movil.webp'

// Capturas reales de Willay Editor con un documento inventado, una para computadora y otra para celular
const pasos = [
  {
    titulo: 'Todo a la mano',
    detalle: 'Tu panel con borradores y accesos',
    icon: LayoutGrid,
    src: inicio,
    movil: inicioMovil,
    alt: 'Panel de inicio de Willay Editor con un borrador guardado',
  },
  {
    titulo: 'Corrige texto',
    detalle: 'Haz clic sobre el PDF y escribe',
    icon: Type,
    src: texto,
    movil: textoMovil,
    alt: 'Willay Editor corrigiendo el título de una constancia',
  },
  {
    titulo: 'Firma y sella',
    detalle: 'Dibuja tu firma y colócala',
    icon: PenLine,
    src: firma,
    movil: firmaMovil,
    alt: 'Ventana de firma de Willay Editor con una firma dibujada',
  },
  {
    titulo: 'Comprime',
    detalle: 'Elige cuánto debe pesar',
    icon: FileDown,
    src: comprimir,
    movil: comprimirMovil,
    alt: 'Ventana para comprimir un PDF en Willay Editor',
  },
]

const PASO_MS = 4500

export default function EditorDemo() {
  const [paso, setPaso] = useState(0)
  // Pasa sola hasta que la persona elige una función
  const [automatico, setAutomatico] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [aLaVista, setALaVista] = useState(false)
  const caja = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const node = caja.current
    if (!node) return
    const observer = new IntersectionObserver(([entry]) => setALaVista(entry.isIntersecting), { threshold: 0.2 })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={caja}>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4" role="group" aria-label="Funciones del editor">
        {pasos.map(({ titulo, detalle, icon: Icon }, i) => (
          <button
            key={titulo}
            type="button"
            aria-pressed={paso === i}
            onClick={() => {
              setPaso(i)
              setAutomatico(false)
            }}
            className={`relative flex flex-col items-start gap-3 overflow-hidden rounded-2xl border p-4 text-left transition-all sm:flex-row sm:items-center ${
              paso === i
                ? 'border-brand/30 bg-white shadow-[0_14px_32px_-20px_rgba(224,45,45,0.55)]'
                : 'border-line bg-white/60 hover:border-brand/25 hover:bg-white'
            }`}
          >
            <span
              className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl transition-colors ${
                paso === i ? 'bg-brand text-white' : 'bg-brand-soft text-brand'
              }`}
            >
              <Icon className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
            </span>
            <span className="min-w-0">
              <span className="block text-[15px] font-semibold text-ink">{titulo}</span>
              <span className="mt-0.5 block text-[13px] leading-snug text-ink-soft">{detalle}</span>
            </span>
            {paso === i && (
              <span
                aria-hidden="true"
                className={`absolute inset-x-0 bottom-0 h-[3px] origin-left bg-brand ${automatico ? 'animate-tab-progress' : ''}`}
                style={
                  automatico
                    ? { animationDuration: PASO_MS + 'ms', animationPlayState: aLaVista ? 'running' : 'paused' }
                    : undefined
                }
                onAnimationEnd={() => setPaso((n) => (n + 1) % pasos.length)}
              />
            )}
          </button>
        ))}
      </div>

      {/* La captura se muestra completa, dentro de una ventana */}
      <div className="mx-auto mt-6 w-full max-w-[300px] overflow-hidden rounded-2xl border border-line bg-white shadow-[0_30px_70px_-32px_rgba(31,27,24,0.45)] sm:max-w-4xl">
        <div className="flex items-center gap-1.5 border-b border-line bg-white px-4 py-3" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-brand" />
          <span className="h-2.5 w-2.5 rounded-full bg-brand-accent" />
          <span className="h-2.5 w-2.5 rounded-full bg-line" />
          <span className="ml-3 text-xs font-medium text-ink-soft">Willay Editor</span>
        </div>
        <div className="relative aspect-[39/64] w-full sm:aspect-[55/38]">
          {pasos.map(({ titulo, src, movil, alt }, i) => (
            <picture key={titulo} aria-hidden={paso !== i}>
              <source media="(min-width: 640px)" srcSet={src} />
              <img
                src={movil}
                alt={alt}
                loading="lazy"
                decoding="async"
                // La anterior sale antes de que entre la siguiente, para que no se vean encimadas
                className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-200 motion-reduce:transition-none ${
                  paso === i ? 'opacity-100 delay-200' : 'opacity-0'
                }`}
              />
            </picture>
          ))}
        </div>
      </div>
    </div>
  )
}
