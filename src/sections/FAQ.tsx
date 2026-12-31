import { useEffect, useRef } from 'react'
import Container from '../components/Container'
import SectionHeading from '../components/SectionHeading'
import Accordion from '../components/Accordion'
import Reveal from '../components/Reveal'
import createAccountVideo from '../assets/videos/crear-cuenta-academy.mp4'
import createAccountPoster from '../assets/videos/crear-cuenta-academy.jpg'

// El video no se descarga hasta que la persona le da reproducir (preload="none" con portada) y se detiene al cerrar la pregunta
function CreateAccountVideo({ isOpen }: { isOpen: boolean }) {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    if (!isOpen) videoRef.current?.pause()
  }, [isOpen])

  return (
    <div inert={!isOpen} className="mt-4 max-w-xl overflow-hidden rounded-xl border border-line bg-ink shadow-sm">
      <video
        ref={videoRef}
        src={createAccountVideo}
        poster={createAccountPoster}
        controls
        playsInline
        preload="none"
        aria-label="Video: cómo crear tu cuenta en Willay Academy, paso a paso"
        className="aspect-video w-full"
      />
    </div>
  )
}

const faqs = [
  {
    question: '¿Qué tipo de instituciones pueden usar el sistema?',
    answer:
      'Para instituciones educativas peruanas de cualquier tamaño, como jardines, institutos y centros educativos, que activan solo los módulos que necesitan, como documentos, conducta o convivencia',
  },
  {
    question: '¿Funciona también para el personal o para empresas?',
    answer:
      'Hoy Willay registra la asistencia de los estudiantes, y la del personal y de empresas pequeñas está en desarrollo: escríbenos y te avisamos cuando esté lista',
  },
  {
    question: '¿Cómo funcionan los documentos?',
    answer:
      'Es un módulo opcional: la persona a cargo sube el documento oficial (escaneado o en PDF) cada periodo y los responsables lo consultan y descargan cuando quieran',
  },
  {
    question: '¿La información está protegida?',
    answer:
      'Sí, todo viaja cifrado (HTTPS), las contraseñas están cifradas, los datos de cada institución están aislados de los demás, el administrador puede revisar quién hizo cada cambio y Willay cumple la Ley N.° 29733 de Protección de Datos Personales del Perú',
  },
  {
    question: '¿Se necesita comprar equipos especiales?',
    answer:
      'Solo si usas lectores RFID: los lectores y las tarjetas se coordinan en la implementación, y con un celular y la app Android también puedes escanear el código QR de cada usuario',
  },
  {
    question: '¿Willay Editor es gratis?',
    answer:
      'Sí, funciona en el navegador sin instalar nada y descargas 5 documentos al mes sin marca de agua. Tus archivos no salen de tu equipo',
  },
  {
    question: '¿Cómo creo mi cuenta en Willay Academy?',
    answer: (isOpen: boolean) => (
      <>
        Entra a la sección Academia de esta página, toca Crear cuenta, completa tus datos y escribe el código de
        verificación que te llega a tu correo, y aquí abajo tienes el paso a paso en un video de 44 segundos
        <CreateAccountVideo isOpen={isOpen} />
      </>
    ),
  },
]

export default function FAQ() {
  return (
    <section id="faq" className="py-24">
      <Container>
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <SectionHeading eyebrow="Preguntas frecuentes" title="Todo lo que quieres saber antes de empezar" />
          </Reveal>

          <Reveal delay={100} className="mt-12">
            <Accordion items={faqs} />
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
