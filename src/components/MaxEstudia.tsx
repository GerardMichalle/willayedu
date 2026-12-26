import { Check } from 'lucide-react'
import maxStudying from '../assets/academy/max-estudia.svg'

// Mismo encuadre con el que se recorta la ilustración: así los ojos caen justo en su sitio
const ENCUADRE = '0 43.2 1200 960'
const CARA = 'translate(350 210) scale(5) rotate(5 50 95)'
const trazo = { fill: 'none', stroke: '#2b2d42', strokeWidth: 2.6, strokeLinecap: 'round' } as const

function Ojos({ d, className }: { d: [string, string]; className: string }) {
  return (
    <svg viewBox={ENCUADRE} aria-hidden="true" className={`pointer-events-none absolute inset-0 h-full w-full opacity-0 ${className}`}>
      <g transform={CARA}>
        <circle cx="36" cy="52" r="7.4" fill="#f0803c" />
        <circle cx="64" cy="52" r="7.4" fill="#f0803c" />
        <path d={d[0]} {...trazo} />
        <path d={d[1]} {...trazo} />
      </g>
    </svg>
  )
}

interface Props {
  ejercicio: string
  respuesta: string
  /** Cambia cada vez que el ejercicio vuelve a empezar */
  turno: string
  viva: boolean
}

/** Max en su escritorio: parpadea, resuelve el ejercicio del curso elegido y sonríe con los ojos cuando sale correcto */
export default function MaxEstudia({ ejercicio, respuesta, turno, viva }: Props) {
  return (
    <div className={`max-estudia relative mx-auto w-full max-w-xl ${viva ? '' : 'max-quieto'}`}>
      <div className="relative overflow-hidden rounded-3xl border border-line bg-[#fcfbf8] shadow-[0_18px_50px_-24px_rgba(23,24,26,0.35)]">
        <img
          src={maxStudying}
          alt="Max, tu guía de Willay, estudia en su escritorio junto a una repisa con libros de distintas materias"
          width={1200}
          height={1200}
          loading="lazy"
          decoding="async"
          className="aspect-[5/4] w-full object-cover object-[50%_18%]"
        />
        <Ojos className="max-parpadea" d={['M30.5 53Q36 56 41.5 53', 'M58.5 53Q64 56 69.5 53']} />
        <Ojos key={turno} className="max-feliz" d={['M30.5 54.5Q36 46.5 41.5 54.5', 'M58.5 54.5Q64 46.5 69.5 54.5']} />
      </div>

      <div
        key={`e-${turno}`}
        aria-hidden="true"
        className="grabacion-funde absolute -bottom-11 left-1/2 flex w-72 -translate-x-1/2 items-center justify-between gap-4 rounded-2xl border border-line bg-white py-3.5 pl-5 pr-4 shadow-[0_14px_30px_-18px_rgba(31,27,24,0.4)]"
      >
        <div>
          <p className="text-[13px] text-ink-apagado">{ejercicio}</p>
          <p className="max-escribe mt-0.5 font-mono text-[15px] text-ink">{respuesta}</p>
        </div>
        <span className="max-correcto flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white">
          <Check className="h-4 w-4" strokeWidth={3} />
        </span>
      </div>
    </div>
  )
}
