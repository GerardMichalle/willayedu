import { ArrowUpRight, Gift, MonitorSmartphone, ShieldCheck } from 'lucide-react'
import Button from '../components/Button'
import Container from '../components/Container'
import EditorDemo from '../components/EditorDemo'
import Reveal from '../components/Reveal'
import { EDITOR_URL } from '../lib/constants'

const ventajas = [
  { icon: MonitorSmartphone, text: 'Sin instalar, en computadora o celular' },
  { icon: ShieldCheck, text: 'Tus archivos no salen de tu equipo' },
  { icon: Gift, text: '5 documentos gratis al mes sin marca de agua' },
]

export default function EditorPDF() {
  return (
    <section id="editor" className="relative scroll-mt-6 bg-gradient-to-b from-brand-soft/60 to-transparent py-24">
      <Container>
        <Reveal>
          <div className="mx-auto flex max-w-2xl flex-col items-center gap-4 text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-brand-dark">
              Nuevo
            </span>
            <h2 className="text-3xl font-medium text-ink sm:text-5xl">Edita tus PDF con Willay</h2>
            <p className="text-balance text-lg leading-relaxed text-ink-soft">
              Constancias, comunicados y los documentos del día a día, desde el navegador
            </p>
          </div>
        </Reveal>

        <div className="mt-12">
          <EditorDemo />
        </div>

        <div className="mt-10 flex flex-col items-center gap-6">
          <Button href={EDITOR_URL} target="_blank" rel="noopener noreferrer" icon={ArrowUpRight} className="px-8 py-4">
            Abrir Willay Editor
          </Button>
          <ul className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-8">
            {ventajas.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3 text-sm text-ink-soft">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-line bg-white text-brand">
                  <Icon className="h-[18px] w-[18px]" strokeWidth={1.8} aria-hidden="true" />
                </span>
                {text}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  )
}
