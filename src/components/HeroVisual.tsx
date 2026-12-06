import { useEffect, useState, type CSSProperties } from 'react'
import { ListChecks, ListOrdered, LogIn, LogOut, Megaphone, Radio } from 'lucide-react'
import Logo from './Logo'

// Ilustración de la portada: el panel "Control en vivo" en una laptop y el aviso que le llega al apoderado.
// El panel copia el sistema real (mismos colores, tarjetas, etiquetas y filas) pero con lo mínimo, para que se lea de un vistazo.
// Todo se mide en "em" y el escenario ocupa siempre 60 em de ancho (ver .hero-visual en index.css),
// así que la composición completa se encoge o crece junta, igual que una imagen.

/** Momento (ms desde que carga la página) en que Camila pasa su tarjeta: sube el contador y después llega el aviso al celular */
const LLEGADA = 1900

/** Retraso de la animación de entrada de una pieza (y cuánto sube al aparecer, si no es lo normal) */
const retraso = (ms: number, sube?: string) => ({ '--d': `${ms}ms`, ...(sube ? { '--y': sube } : {}) }) as CSSProperties

const accesos = [
  { initials: 'CT', name: 'Camila Torres', detail: '4°B · Puerta principal', time: '07:38', tint: 'bg-[#FDEBEB] text-[#C51F1F]', nuevo: true, ms: LLEGADA },
  { initials: 'BS', name: 'Bruno Salazar', detail: '3°B · Puerta principal', time: '07:36', tint: 'bg-[#EEE9FB] text-[#6D4FC2]', ms: 1200 },
  { initials: 'AG', name: 'Alessia Gamboa', detail: '4°A · Puerta principal', time: '07:33', tint: 'bg-[#EAF1FE] text-[#2563EB]', ms: 1330 },
]

/** Etiqueta pequeña en mayúsculas, igual que .label-mono del sistema */
const etiqueta = 'font-mono font-medium uppercase tracking-[0.14em] text-[#9A9CA3]'

export default function HeroVisual() {
  // Antes de LLEGADA el panel muestra 93 entradas, cuando llega Camila pasa a 94. Con "reducir movimiento" ya aparece armado.
  const [llego, setLlego] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  useEffect(() => {
    if (llego) return
    const t = window.setTimeout(() => setLlego(true), LLEGADA)
    return () => window.clearTimeout(t)
  }, [llego])

  const stats = [
    { icon: LogIn, label: 'Entradas hoy', value: llego ? '94' : '93', cambia: true },
    { icon: LogOut, label: 'Salidas hoy', value: '0' },
    { icon: Radio, label: 'Tardanzas', value: '0' },
  ]

  return (
    <div
      className="hero-visual w-full"
      role="img"
      aria-label="Panel de asistencia en vivo en una laptop y, en un celular, el aviso al apoderado: Camila ingresó, llegó a la institución a las 07:38"
    >
      <div className="hero-visual-stage relative aspect-[60/44] w-full select-none" aria-hidden="true">
        {/* Laptop */}
        <div
          className="hv-sube absolute left-0 top-[7em] w-[48em]"
          style={{ filter: 'drop-shadow(0 2.4em 2.2em rgba(31,27,24,0.16))', ...retraso(100) }}
        >
          <div className="mx-auto w-[43.2em] rounded-[1.3em] bg-ink p-[0.6em]">
            <div className="flex aspect-[16/10] overflow-hidden rounded-[0.8em] bg-[#FAFAFB] text-[#17181A]">
              {/* Menú lateral */}
              <div className="w-[11.6em] shrink-0 border-r border-[#E9EAEC] bg-white px-[0.9em] py-[1em]">
                <div className="mb-[1.3em] flex items-center gap-[0.5em]">
                  <Logo className="h-[1.7em] w-[1.7em]" />
                  <span className="text-[1.3em] font-bold tracking-tight">Willay</span>
                </div>

                <p className={`mb-[0.6em] text-[0.58em] ${etiqueta}`}>Asistencia</p>
                <ul className="flex flex-col gap-[0.2em] text-[0.85em]">
                  <li className="flex items-center gap-[0.6em] rounded-[0.6em] bg-[#FDEBEB] px-[0.7em] py-[0.6em] font-semibold text-[#E02D2D]">
                    <Radio className="h-[1.25em] w-[1.25em] shrink-0" strokeWidth={1.8} />
                    <span className="whitespace-nowrap">Control en vivo</span>
                    <span className="hv-vivo ml-auto h-[0.5em] w-[0.5em] shrink-0 rounded-full bg-[#E02D2D]" />
                  </li>
                  <li className="flex items-center gap-[0.6em] px-[0.7em] py-[0.6em] text-[#55575C]">
                    <ListOrdered className="h-[1.25em] w-[1.25em] shrink-0" strokeWidth={1.8} />
                    Historial
                  </li>
                  <li className="flex items-center gap-[0.6em] px-[0.7em] py-[0.6em] text-[#55575C]">
                    <ListChecks className="h-[1.25em] w-[1.25em] shrink-0" strokeWidth={1.8} />
                    Marcaciones
                  </li>
                </ul>

                <p className={`mb-[0.6em] mt-[1.4em] text-[0.58em] ${etiqueta}`}>Comunicación</p>
                <ul className="text-[0.85em]">
                  <li className="flex items-center gap-[0.6em] px-[0.7em] py-[0.6em] text-[#55575C]">
                    <Megaphone className="h-[1.25em] w-[1.25em] shrink-0" strokeWidth={1.8} />
                    Comunicados
                  </li>
                </ul>
              </div>

              {/* Contenido */}
              <div className="min-w-0 flex-1 overflow-hidden pb-[1em] pl-[1.4em] pr-[5em] pt-[1.3em]">
                <p className="text-[1.8em] font-bold leading-none tracking-tight">Control en vivo</p>
                <p className="mt-[0.6em] text-[0.8em] text-[#9A9CA3]">Lecturas registradas por los lectores de las puertas</p>

                <div className="mt-[1.2em] grid grid-cols-3 gap-[0.8em]">
                  {stats.map(({ icon: Icon, label, value, cambia }, i) => (
                    <div
                      key={label}
                      className="hv-sube rounded-[0.9em] border border-[#E9EAEC] bg-white px-[1em] py-[0.9em]"
                      style={retraso(800 + i * 120, '0.7em')}
                    >
                      <Icon className="h-[1.3em] w-[1.3em] text-[#55575C]" strokeWidth={1.7} />
                      <p className={`mt-[0.9em] whitespace-nowrap text-[0.56em] ${etiqueta}`}>{label}</p>
                      <p
                        key={value}
                        className={`mt-[0.4em] origin-left text-[2.2em] font-bold leading-none tracking-tight ${cambia && llego ? 'hv-pop' : ''}`}
                      >
                        {value}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-[1em] rounded-[0.9em] border border-[#E9EAEC] bg-white px-[1.2em] pb-[0.6em] pt-[1em]">
                  <p className="text-[1.1em] font-bold tracking-tight">Flujo de accesos</p>
                  <p className="mb-[0.7em] mt-[0.25em] text-[0.74em] text-[#9A9CA3]">{llego ? 94 : 93} lecturas registradas hoy</p>
                  <ul>
                    {accesos.map(({ initials, name, detail, time, tint, nuevo, ms }) => (
                      <li
                        key={name}
                        style={retraso(ms)}
                        className={`hv-entra -mx-[0.5em] flex items-center gap-[0.9em] rounded-[0.7em] px-[0.5em] py-[0.6em] ${nuevo ? 'bg-[#FEF6F6]' : ''}`}
                      >
                        <span className={`flex h-[3.2em] w-[3.2em] shrink-0 items-center justify-center rounded-full text-[0.7em] font-bold ${tint}`}>
                          {initials}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-[0.98em] font-semibold leading-tight">{name}</span>
                          <span className="mt-[0.25em] block whitespace-nowrap font-mono text-[0.62em] text-[#9A9CA3]">{detail}</span>
                        </span>
                        <span className="inline-flex items-center gap-[0.4em] text-[0.8em] font-semibold text-[#1F9D55]">
                          <LogIn className="h-[1.05em] w-[1.05em]" strokeWidth={2} />
                          Entrada
                        </span>
                        <span className="w-[3.4em] text-right font-mono text-[0.9em] font-semibold">{time}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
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
