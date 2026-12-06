import { useEffect, useState, type CSSProperties } from 'react'
import Logo from './Logo'
import controlVivoAntes from '../assets/screenshots/control-vivo-antes.webp'
import controlVivoLlega from '../assets/screenshots/control-vivo-llega.webp'

// Ilustración de la portada: capturas REALES del panel "Control en vivo" del sistema en una laptop y el aviso que le llega al apoderado.
// Son dos capturas del mismo panel: antes y después de que Camila pasa su tarjeta (el contador sube de 58 a 59 y ella queda arriba).
// Si cambia el diseño de esa pantalla del sistema, hay que volver a capturarlas (src/assets/screenshots/control-vivo-*.webp).
// Todo se mide en "em" y el escenario ocupa siempre 60 em de ancho (ver .hero-visual en index.css),
// así que la composición completa se encoge o crece junta, igual que una imagen.

/** Momento (ms desde que carga la página) en que Camila pasa su tarjeta: sube el contador y después llega el aviso al celular */
const LLEGADA = 1900

/** Retraso de la animación de entrada de una pieza (y cuánto sube al aparecer, si no es lo normal) */
const retraso = (ms: number, sube?: string) => ({ '--d': `${ms}ms`, ...(sube ? { '--y': sube } : {}) }) as CSSProperties

export default function HeroVisual() {
  // Antes de LLEGADA se ve la captura sin Camila, cuando llega se funde con la captura donde ya está. Con "reducir movimiento" ya aparece armado.
  const [llego, setLlego] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  useEffect(() => {
    if (llego) return
    const t = window.setTimeout(() => setLlego(true), LLEGADA)
    return () => window.clearTimeout(t)
  }, [llego])

  return (
    <div
      className="hero-visual w-full"
      role="img"
      aria-label="Panel de asistencia en vivo en una laptop y, en un celular, el aviso al apoderado: Camila ingresó, llegó a la institución a las 07:38"
    >
      <div className="hero-visual-stage relative aspect-[60/44] w-full select-none" aria-hidden="true">
        {/* Laptop con capturas reales del sistema */}
        <div
          className="hv-sube absolute left-0 top-[7em] w-[45em]"
          style={{ filter: 'drop-shadow(0 2.4em 2.2em rgba(31,27,24,0.16))', ...retraso(100) }}
        >
          <div className="mx-auto w-[42em] rounded-[1.3em] bg-ink p-[0.6em]">
            <div className="relative aspect-[16/10] overflow-hidden rounded-[0.8em] bg-white">
              <img
                src={controlVivoAntes}
                alt=""
                width={1280}
                height={800}
                fetchPriority="high"
                draggable={false}
                className="absolute inset-0 h-full w-full"
              />
              <img
                src={controlVivoLlega}
                alt=""
                width={1280}
                height={800}
                draggable={false}
                className={`absolute inset-0 h-full w-full transition-opacity duration-500 ease-out motion-reduce:transition-none ${llego ? 'opacity-100' : 'opacity-0'}`}
              />
            </div>
          </div>
          {/* Base de la laptop */}
          <div className="relative mx-auto h-[1.3em] w-full rounded-b-[1.4em] bg-gradient-to-b from-[#dedfe2] to-[#c4c5c9]">
            <span className="absolute left-1/2 top-0 h-[0.45em] w-[8em] -translate-x-1/2 rounded-b-[0.5em] bg-[#b3b4b9]" />
          </div>
        </div>

        {/* Celular con el aviso al apoderado */}
        <div
          className="hv-celular absolute right-0 top-[1.2em] h-[40em] w-[18.5em] rounded-[3em] bg-ink p-[0.55em]"
          style={{ filter: 'drop-shadow(0 2.4em 2.4em rgba(31,27,24,0.28))', ...retraso(600) }}
        >
          <div className="relative h-full overflow-hidden rounded-[2.5em] bg-gradient-to-b from-brand-soft-2 via-brand-soft to-white">
            <span className="absolute left-1/2 top-[1em] h-[1.3em] w-[5.2em] -translate-x-1/2 rounded-full bg-ink" />

            <div className="absolute inset-x-0 top-[3.6em] text-center">
              <p className="text-[1.15em] font-medium text-ink-soft">lunes</p>
              <p className="mt-[0.3em] text-[4.4em] font-medium leading-none tracking-tight text-ink">07:38</p>
            </div>

            {/* Aviso nuevo */}
            <div
              className="hv-aviso absolute inset-x-[1em] top-[13.2em] rounded-[1.5em] bg-white p-[1.1em] shadow-[0_0.6em_1.6em_-0.6em_rgba(31,27,24,0.25)]"
              style={retraso(LLEGADA + 250)}
            >
              <div className="flex items-center gap-[0.7em]">
                <span className="flex h-[2.3em] w-[2.3em] items-center justify-center rounded-[0.6em] border border-line bg-white">
                  <Logo className="h-[1.6em] w-[1.6em]" />
                </span>
                <span className="text-[1.05em] font-semibold uppercase tracking-wider text-ink-soft">Willay</span>
                <span className="ml-auto text-[1.05em] text-ink-faint">ahora</span>
              </div>
              <p className="mt-[0.8em] text-[1.5em] font-semibold leading-tight text-ink">Camila ingresó</p>
              <p className="mt-[0.25em] text-[1.3em] leading-snug text-ink-soft">Llegó a la institución a las 07:38</p>
            </div>

            {/* Aviso anterior, más tenue */}
            <div
              className="hv-sube absolute inset-x-[1.6em] top-[27.6em] rounded-[1.3em] bg-white/70 p-[0.95em] shadow-[0_0.4em_1.2em_-0.6em_rgba(31,27,24,0.2)]"
              style={retraso(LLEGADA + 900, '0.8em')}
            >
              <div className="flex items-center gap-[0.6em]">
                <span className="flex h-[1.8em] w-[1.8em] items-center justify-center rounded-[0.5em] border border-line bg-white">
                  <Logo className="h-[1.2em] w-[1.2em]" />
                </span>
                <span className="text-[0.95em] font-semibold uppercase tracking-wider text-ink-soft">Willay</span>
                <span className="ml-auto text-[0.95em] text-ink-faint">hace 2 h</span>
              </div>
              <p className="mt-[0.6em] text-[1.2em] font-semibold leading-tight text-ink">Comunicado nuevo</p>
            </div>

            <span className="absolute bottom-[1em] left-1/2 h-[0.4em] w-[6.4em] -translate-x-1/2 rounded-full bg-ink/70" />
          </div>
        </div>
      </div>
    </div>
  )
}
