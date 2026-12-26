import { ArrowRight } from 'lucide-react'
import Button from '../components/Button'
import Container from '../components/Container'
import MaxEstudia from '../components/MaxEstudia'
import { Raya } from '../components/Palabras'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { ACADEMY_COURSE_URL, ACADEMY_REGISTER_URL } from '../lib/constants'
import { useTurnos } from '../lib/turnos'

// Cursos disponibles hoy, con sus cifras reales
const courses = [
  {
    title: 'Ruta Excel Analista',
    summary: 'Desde cero hasta Power Query y VBA',
    stats: '70 lecciones',
    ejercicio: 'Suma los totales',
    respuesta: '=SUMA(C2:C4)',
  },
  {
    title: 'Python para Backend',
    summary: 'Desde cero hasta construir una API',
    stats: '36 lecciones',
    ejercicio: 'Muestra el total',
    respuesta: 'print(total)',
  },
]

export default function Academy() {
  const { caja, n, ir, enVista, avance, pasar, pausa } = useTurnos<HTMLDivElement>(courses.length, 6500)
  const curso = courses[n]

  return (
    <section id="academy" className="scroll-mt-6 py-24">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Willay Academy"
            title="Aprende con Max, tu guía de Willay"
            subtitle="Cursos interactivos con ejercicios, juegos y dibujos para todas las edades"
          />
        </Reveal>

        <div ref={caja} className="mt-14 grid items-center gap-18 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <Reveal>
            <ul {...pausa} className="rounded-3xl border border-line bg-white px-5 shadow-[0_18px_35px_-30px_rgba(31,27,24,0.35)] sm:px-7" aria-label="Cursos de Willay Academy">
              {courses.map((course, i) => (
                <li key={course.title}>
                  <button type="button" aria-pressed={i === n} onClick={() => ir(i)} className="group block w-full py-6 text-left">
                    <span className="flex items-baseline justify-between gap-4">
                      <span className={`font-display text-[1.1rem] font-medium leading-tight transition-colors duration-500 sm:text-2xl ${i === n ? 'text-ink' : 'text-ink-apagado group-hover:text-ink'}`}>
                        {course.title}
                      </span>
                      <span className={`shrink-0 text-sm transition-colors duration-500 ${i === n ? 'text-brand-dark' : 'text-ink-apagado'}`}>{course.stats}</span>
                    </span>
                    <span className={`mt-1.5 block transition-colors duration-500 ${i === n ? 'text-ink-soft' : 'text-ink-apagado'}`}>{course.summary}</span>
                  </button>
                  <Raya avance={i === n ? avance : undefined} onTermina={pasar} className={i === courses.length - 1 ? '-mt-px bg-transparent!' : ''} />
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Button href={ACADEMY_REGISTER_URL} target="_blank" rel="noopener noreferrer" variant="primary" icon={ArrowRight} className="px-7 py-3.5">
                Crear cuenta
              </Button>
              <Button href={ACADEMY_COURSE_URL} target="_blank" rel="noopener noreferrer" variant="secondary" className="px-7 py-3.5">
                Ya tengo cuenta
              </Button>
            </div>
            <p className="mt-5 text-sm text-ink-apagado max-sm:text-center">Sin instalar nada, en celular, tablet o computadora</p>
          </Reveal>

          {/* En celular la ilustración va primero (gancho visual) y los botones cierran la sección */}
          <Reveal delay={120} className="order-first lg:order-none">
            <MaxEstudia ejercicio={curso.ejercicio} respuesta={curso.respuesta} turno={avance?.clave ?? String(n)} viva={enVista} />
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
