import Container from '../components/Container'
import Glifo, { type NombreGlifo } from '../components/Glifo'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import { contactLink } from '../lib/constants'

const features: { glifo: NombreGlifo; title: string; description: string }[] = [
  {
    glifo: 'asistencia',
    title: 'Asistencia con tarjeta o código QR',
    description:
      'Cada usuario marca su entrada y Willay registra la hora y la puntualidad',
  },
  {
    glifo: 'avisos',
    title: 'Avisos en tiempo real',
    description:
      'Los responsables se enteran de cada ingreso y salida',
  },
  {
    glifo: 'modulos',
    title: 'Módulos según tu institución',
    description:
      'Activamos solo lo que necesitas: documentos, conducta o convivencia',
  },
  {
    glifo: 'comunicados',
    title: 'Comunicados con seguimiento',
    description:
      'Envía a todos o a un grupo, y mira quién ya lo leyó',
  },
  {
    glifo: 'reportes',
    title: 'Reportes y exportación a Excel',
    description:
      'La asistencia y el padrón en segundos, listos para dirección',
  },
  {
    glifo: 'accesos',
    title: 'Control de accesos',
    description:
      'Cada perfil ve solo lo que le corresponde',
  },
]

export default function Features() {
  return (
    <section id="caracteristicas" className="py-24">
      <Container>
        <Reveal>
          <SectionHeading title="Todo lo que necesitas para gestionar tu institución" />
        </Reveal>

        <div className="mt-14 grid gap-x-12 gap-y-12 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-y-16">
          {features.map(({ glifo, title, description }, index) => (
            <Reveal key={title} delay={(index % 3) * 80}>
              <div className="group flex flex-col items-center text-center">
                <Glifo
                  nombre={glifo}
                  className="h-9 w-9 text-ink transition-[transform,color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1 group-hover:text-brand"
                />
                <h3 className="mt-5 text-balance text-lg font-medium text-ink">{title}</h3>
                <p className="mt-2 max-w-72 text-balance text-[15px] leading-relaxed text-ink-soft">{description}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={160}>
          <p className="mt-16 text-center text-sm text-ink-apagado">
            <span className="font-medium text-ink-soft">Próximamente:</span> asistencia del personal y de empresas pequeñas
            <span aria-hidden="true"> · </span>
            <a
              href={contactLink('Hola, quiero que me avisen cuando esté lista la asistencia del personal y de empresas')}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-brand underline-offset-4 hover:underline"
            >
              Avísame
            </a>
          </p>
        </Reveal>
      </Container>
    </section>
  )
}