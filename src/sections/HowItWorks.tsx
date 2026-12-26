import type { CSSProperties } from 'react'
import { Check } from 'lucide-react'
import CaraTarjeta, { Titular } from '../components/CaraTarjeta'
import Container from '../components/Container'
import { Raya } from '../components/Palabras'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { useTurnos } from '../lib/turnos'

const steps = [
  { title: 'Registra', description: 'Carga a las personas y sus grupos, o impórtalos desde Excel' },
  { title: 'Gestiona', description: 'Cada persona marca su entrada, y Willay avisa a quien debe enterarse' },
  { title: 'Supervisa', description: 'Mira la asistencia en vivo y descarga reportes cuando los necesites' },
]

const SEMANA = [62, 78, 56, 88, 100]
const suave = 'ease-[cubic-bezier(0.22,1,0.36,1)]'

/** La tarjeta de la portada, según el paso: recibe a su titular, la lee el lector y se vuelve el reporte de la semana */
function Tarjeta({ paso }: { paso: number }) {
  return (
    <div aria-hidden="true" className="paso-tarjeta relative z-10 h-[8.8em] w-[14em] text-white" style={{ '--paso': paso } as CSSProperties}>
      <div className="absolute inset-0 overflow-hidden rounded-[1.2em] bg-ink shadow-[0_1.4em_2em_-1em_rgba(31,27,24,0.55)]">
        <CaraTarjeta>
          <span className={`paso-titular ${paso === 0 ? 'paso-escribe' : ''} transition-opacity duration-500 ${paso === 2 ? 'opacity-0' : ''}`}>
            <Titular />
          </span>
          <span className="absolute bottom-[1em] left-[1em] flex h-[3.4em] items-end gap-[0.45em]">
            {SEMANA.map((alto, i) => (
              <i
                key={i}
                className={`w-[0.9em] origin-bottom rounded-t-[0.2em] transition-transform duration-700 ${suave} ${i === 4 ? 'bg-white' : 'bg-white/45'} ${paso === 2 ? '' : 'scale-y-0'}`}
                style={{ height: `${alto}%`, transitionDelay: paso === 2 ? `${500 + i * 90}ms` : '0ms' }}
              />
            ))}
          </span>
        </CaraTarjeta>
      </div>
      <span
        className={`absolute -right-[0.7em] -top-[0.7em] flex h-[2.4em] w-[2.4em] items-center justify-center rounded-full bg-emerald-600 ring-[0.3em] ring-warm transition-transform duration-500 ${suave} ${paso === 1 ? 'delay-1000' : 'scale-0'}`}
      >
        <Check className="h-[1.3em] w-[1.3em]" strokeWidth={3} />
      </span>
    </div>
  )
}

export default function HowItWorks() {
  const { caja, n, ir, avance, pasar, pausa } = useTurnos<HTMLDivElement>(steps.length, 4200)

  return (
    <section id="como-funciona" className="py-24">
      <Container>
        <Reveal>
          <SectionHeading title="Tres pasos sin curva de aprendizaje" />
        </Reveal>

        <Reveal delay={100}>
          <div ref={caja} {...pausa} className="mt-14">
            {/* La línea se adelanta hasta el paso siguiente y la tarjeta la alcanza */}
            <div className="paso-via relative">
              <Raya
                avance={avance && { ...avance, de: n / 2, a: Math.min(1, (n + 1) / 2) }}
                onTermina={pasar}
                className="paso-linea absolute top-1/2"
              />
              <Tarjeta paso={n} />
            </div>

            <ol className="mt-8 grid gap-x-10 gap-y-2 lg:grid-cols-3">
              {steps.map((step, i) => (
                <li key={step.title}>
                  <button type="button" aria-pressed={i === n} onClick={() => ir(i)} className="group block w-full py-3 text-center">
                    <span className={`font-display text-2xl font-medium transition-colors duration-700 ${i === n ? 'text-ink' : 'text-ink-apagado group-hover:text-ink'}`}>
                      {step.title}
                    </span>
                    <span className={`mx-auto mt-2 block max-w-xs text-balance leading-relaxed transition-colors duration-700 ${i === n ? 'text-ink-soft' : 'text-ink-apagado'}`}>
                      {step.description}
                    </span>
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
