import type { CSSProperties } from 'react'

export interface Palabra {
  id: string
  titulo: string
  detalle?: string
  nota?: string
}

/** Qué parte de su turno lleva la palabra encendida (0 a 1) y cuánto tarda en llegar a la siguiente */
export interface Avance {
  clave: string
  de: number
  a: number
  ms: number
  corre: boolean
}

interface Props {
  palabras: readonly Palabra[]
  elegida: number
  onElegir: (n: number) => void
  onAcercar?: (n: number) => void
  avance?: Avance
  /** Cuando la raya llega al final */
  onTermina?: () => void
  etiqueta: string
  className?: string
}

export function Raya({ avance, className = '', onTermina }: { avance?: Avance; className?: string; onTermina?: () => void }) {
  return (
    <span aria-hidden="true" className={`block h-px overflow-hidden bg-line ${className}`}>
      <i
        key={avance?.clave}
        onAnimationEnd={onTermina}
        className={`block h-full bg-brand ${avance ? 'hv-llena' : 'hidden'}`}
        style={
          avance &&
          ({
            '--de': avance.de,
            '--a': avance.a,
            animationDuration: `${avance.ms}ms`,
            animationPlayState: avance.corre ? 'running' : 'paused',
          } as CSSProperties)
        }
      />
    </span>
  )
}

const cambia = 'transition-[transform,opacity,color] duration-500 ease-[cubic-bezier(0.3,0.8,0.3,1)]'

/** Una palabra por renglón. La elegida se enciende y abre su detalle; las de abajo solo se corren, sin volver a medir la página */
export function ListaPalabras({ palabras, elegida, onElegir, onAcercar, avance, onTermina, etiqueta, className = '' }: Props) {
  return (
    <ul className={`pb-12 ${className}`} aria-label={etiqueta}>
      {palabras.map((p, i) => {
        const esta = i === elegida
        return (
          <li key={p.id} className={`relative ${cambia} ${i > elegida ? 'translate-y-12' : ''}`}>
            <button
              type="button"
              aria-pressed={esta}
              onClick={() => onElegir(i)}
              onPointerEnter={() => onAcercar?.(i)}
              className={`flex h-12 w-full items-center text-left font-display text-[1.65rem] leading-none ${cambia} ${
                esta ? 'text-ink' : 'text-ink-apagado/80 hover:text-ink'
              }`}
            >
              {p.titulo}
            </button>
            <div aria-hidden={!esta} className={`pointer-events-none absolute inset-x-0 top-12 h-12 ${cambia} ${esta ? '' : '-translate-y-2 opacity-0'}`}>
              <p className="text-[15px] leading-tight text-ink-soft">{p.detalle}</p>
              {esta && <Raya avance={avance} onTermina={onTermina} className="mt-3" />}
            </div>
          </li>
        )
      })}
    </ul>
  )
}

/** Lo que dice la palabra elegida, debajo de la fila */
export function Detalle({ palabra, className = '' }: { palabra: Palabra; className?: string }) {
  return (
    <p key={palabra.id} className={`grabacion-funde text-center text-[15px] text-ink-soft ${className}`}>
      {palabra.detalle}
      {palabra.nota && <span className="text-ink-apagado">, {palabra.nota.toLowerCase()}</span>}
    </p>
  )
}

/** Una fila de palabras, con una raya fina que avanza bajo la elegida */
export function FilaPalabras({ palabras, elegida, onElegir, onAcercar, avance, onTermina, etiqueta, className = '' }: Props) {
  return (
    <div role="group" aria-label={etiqueta} className={`flex ${className}`}>
      {palabras.map((p, i) => (
        <button
          key={p.id}
          type="button"
          aria-pressed={i === elegida}
          onClick={() => onElegir(i)}
          onPointerEnter={() => onAcercar?.(i)}
          className={`relative h-11 whitespace-nowrap font-medium transition-colors duration-500 ${i === elegida ? 'text-ink' : 'text-ink-apagado hover:text-ink'}`}
        >
          {p.titulo}
          {i === elegida && <Raya avance={avance} onTermina={onTermina} className="grabacion-funde absolute inset-x-0 bottom-1.5" />}
        </button>
      ))}
    </div>
  )
}
