import { Bell, FileSpreadsheet, LayoutGrid, Megaphone, ScanLine, ShieldCheck } from 'lucide-react'
import Container from '../components/Container'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import { whatsappLink } from '../lib/constants'

const features = [
  {
    icon: ScanLine,
    title: 'Asistencia con tarjeta RFID o código QR',
    description:
      'Cada usuario marca su entrada con tarjeta RFID o código QR. Willay registra la hora y marca puntualidad o tardanza',
  },
  {
    icon: Bell,
    title: 'Avisos en tiempo real',
    description:
      'Los apoderados reciben un aviso en cada ingreso y salida, en la plataforma y en el celular',
  },
  {
    icon: LayoutGrid,
    title: 'Módulos según tu institución',
    description:
      'Notas y libretas, conducta y convivencia son opcionales: activamos solo lo que tu institución necesita',
  },
  {
    icon: Megaphone,
    title: 'Comunicados con seguimiento',
    description:
      'Envía un comunicado a toda la institución o a un aula, y mira quién ya lo leyó y quién no',
  },
  {
    icon: FileSpreadsheet,
    title: 'Reportes y exportación a Excel',
    description:
      'Exporta la asistencia y el padrón en Excel en segundos, listos para dirección',
  },
  {
    icon: ShieldCheck,
    title: 'Control de accesos',
    description:
      'Cada perfil ve solo lo que le corresponde, y el administrador revisa quién hizo cada cambio',
  },
]

export default function Features() {
  return (
    <section id="caracteristicas" className="py-24">
      <Container>
        <Reveal>
          <SectionHeading title="Todo lo que necesitas para gestionar tu institución" />
        </Reveal>

        <div className="mt-16 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, description }, index) => (
            <Reveal key={title} delay={(index % 3) * 80}>
              <div className="flex h-full flex-col gap-3 border-t-2 border-line pt-6">
                <Icon className="h-5 w-5 text-brand" strokeWidth={1.8} aria-hidden="true" />
                <h3 className="text-base font-semibold text-ink">{title}</h3>
                <p className="text-sm leading-relaxed text-ink-soft">{description}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={160}>
          <p className="mt-14 text-center text-sm text-ink-faint">
            <span className="font-medium text-ink-soft">Próximamente:</span> asistencia de docentes, personal y empresas pequeñas
            <span aria-hidden="true"> · </span>
            <a
              href={whatsappLink('Hola, quiero que me avisen cuando esté lista la asistencia de docentes, personal y empresas')}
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