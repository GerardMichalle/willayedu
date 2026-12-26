import { Check, Minus } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import Container from '../components/Container'
import Reveal from '../components/Reveal'
import Video from '../components/Video'
import comparisonVideo from '../assets/videos/dos.mp4'
import comparisonPoster from '../assets/videos/dos.webp'

// Cada punto y en qué se convierte: el cambio pasa renglón por renglón, en el mismo lugar
const cambios = [
  ['Asistencia en papel', 'Asistencia con tarjeta o QR'],
  ['Información dispersa', 'Todo en un solo lugar'],
  ['Seguimiento difícil', 'Seguimiento en tiempo real'],
  ['Avisos que llegan tarde', 'Avisos al instante en el celular'],
  ['Reportes que toman horas', 'Reportes en segundos'],
  ['Cambios sin responsable', 'Cada cambio, con su autor'],
]

type Tab = 'tradicional' | 'willay'

const AUTO_ROTATE_MS = 6000

export default function ProblemSolution() {
  const [tab, setTab] = useState<Tab>('tradicional')
  const [isPaused, setIsPaused] = useState(false)
  const [isInView, setIsInView] = useState(false)
  const cardRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const node = cardRef.current
    if (!node) return

    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.4 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (isPaused || !isInView) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const id = setInterval(() => {
      setTab((current) => (current === 'tradicional' ? 'willay' : 'tradicional'))
    }, AUTO_ROTATE_MS)
    return () => clearInterval(id)
  }, [isPaused, isInView, tab])

  return (
    <section className="py-24">
      <Container>
        <Reveal>
          <h2 className="mx-auto max-w-xl text-balance text-center text-3xl font-medium text-ink sm:text-4xl">
            De los registros físicos a la gestión digital en tiempo real
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-2 lg:gap-12">
          <Reveal>
            <div className="relative min-h-80 lg:h-full">
              <div
                aria-hidden="true"
                className="absolute -inset-6 -z-10 rounded-[2rem] bg-gradient-to-br from-brand-soft to-transparent"
              />
              <Video
                src={comparisonVideo}
                poster={comparisonPoster}
                alt="Un estudiante registra su ingreso con su tarjeta"
                className="absolute inset-0 h-full w-full rounded-2xl bg-brand-soft object-cover shadow-[0_30px_60px_-30px_rgba(31,27,24,0.3)]"
              />
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div
              ref={cardRef}
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              onFocus={() => setIsPaused(true)}
              onBlur={() => setIsPaused(false)}
              className={`flex h-full flex-col rounded-2xl border p-6 transition-[background-color,border-color,box-shadow] duration-700 sm:p-8 ${
                tab === 'willay'
                  ? 'border-line-pink bg-brand-soft shadow-[0_20px_45px_-30px_rgba(224,45,45,0.35)]'
                  : 'border-line bg-white'
              }`}
            >
              <div className="relative grid w-fit grid-cols-2 rounded-full border border-line bg-[#F7F5F3] p-1">
                <span
                  aria-hidden="true"
                  className={`absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-full shadow-sm transition-[transform,background-color] duration-700 ease-[cubic-bezier(0.3,0.9,0.3,1)] ${
                    tab === 'willay' ? 'translate-x-full bg-brand' : 'bg-white'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setTab('tradicional')}
                  aria-pressed={tab === 'tradicional'}
                  className={`relative whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-500 ${
                    tab === 'tradicional' ? 'text-ink' : 'text-ink-faint hover:text-ink-soft'
                  }`}
                >
                  <span className="max-sm:hidden">Gestión tradicional</span>
                  <span className="sm:hidden">Tradicional</span>
                </button>
                <button
                  type="button"
                  onClick={() => setTab('willay')}
                  aria-pressed={tab === 'willay'}
                  className={`relative whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-500 ${
                    tab === 'willay' ? 'text-white' : 'text-ink-faint hover:text-ink-soft'
                  }`}
                >
                  Con Willay
                </button>
              </div>

              <div className="mt-4 h-0.5 w-40 max-w-full overflow-hidden rounded-full bg-line" aria-hidden="true">
                <div
                  key={`${tab}-${isPaused}`}
                  className={`h-full origin-left rounded-full animate-tab-progress ${tab === 'willay' ? 'bg-brand' : 'bg-ink-faint'}`}
                  style={{ animationPlayState: isPaused || !isInView ? 'paused' : 'running' }}
                />
              </div>

              <ul className="mt-6 flex flex-1 flex-col justify-center gap-4">
                {cambios.map(([antes, ahora], i) => (
                  <li key={antes} className="grid items-start">
                    {[antes, ahora].map((texto, lado) => {
                      const visible = (tab === 'willay') === (lado === 1)
                      return (
                        <span
                          key={texto}
                          aria-hidden={!visible}
                          className={`col-start-1 row-start-1 flex items-start gap-3 transition-[opacity,transform] duration-500 ease-out ${
                            visible ? '' : lado ? 'translate-y-2 opacity-0' : '-translate-y-2 opacity-0'
                          } ${lado ? 'font-medium text-ink' : 'text-ink-soft'}`}
                          style={{ transitionDelay: `${i * 70 + (visible ? 120 : 0)}ms` }}
                        >
                          {lado ? (
                            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand">
                              <Check className="h-3 w-3 text-white" strokeWidth={3} aria-hidden="true" />
                            </span>
                          ) : (
                            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center">
                              <Minus className="h-4 w-4 text-ink-faint" strokeWidth={2} aria-hidden="true" />
                            </span>
                          )}
                          {texto}
                        </span>
                      )
                    })}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
