import Container from '../components/Container'
import EditorDemo from '../components/EditorDemo'
import Reveal from '../components/Reveal'

export default function EditorPDF() {
  return (
    <section id="editor" className="scroll-mt-16 bg-gradient-to-b from-transparent via-brand-soft/80 to-transparent py-20 lg:scroll-mt-6 lg:py-24">
      <Container>
        <Reveal>
          <h2 className="text-balance text-center text-3xl font-medium text-ink sm:text-4xl">Un editor para todos tus documentos</h2>
        </Reveal>
        <Reveal delay={80} className="mt-8">
          <EditorDemo />
        </Reveal>
      </Container>
    </section>
  )
}
