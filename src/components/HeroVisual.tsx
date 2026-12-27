import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { BatteryFull, Camera, Flashlight, SignalHigh, Wifi } from 'lucide-react'
import Grabacion from './Grabacion'
import Logo from './Logo'
import { FilaPalabras } from './Palabras'
import { PORTADA, captura, precargar } from '../lib/tomas'
import controlVivoAntes from '../assets/screenshots/control-vivo-antes.webp'
import controlVivoLlega from '../assets/screenshots/control-vivo-llega.webp'

// Ilustración de la portada: capturas REALES en una laptop y un celular, en dos escenas que se turnan.
// Sistema: el panel "Control en vivo" y ese mismo panel después de que Camila pasa su tarjeta
// (el contador sube de 58 a 59, ella queda arriba y la vista se acerca a verla); al celular le llega el aviso.
// Editor: la grabación PORTADA de lib/tomas.ts, donde alguien corrige el título de la constancia de Camila, la firma y la exporta;
// el celular muestra Willay Editor y, al final, esa constancia.
// Si cambia el diseño de esas pantallas, hay que volver a capturarlas (src/assets/screenshots/control-vivo-*.webp).
// Todo se mide en "em" y el escenario ocupa siempre 60 em de ancho (ver .hero-visual en index.css),
// así que la composición completa se encoge o crece junta, igual que una imagen.

/** Cuánto dura cada paso (ms): el primero deja que la portada termine de armarse. Después del último vuelve al 1 */
const SISTEMA = [900, 1700, 3800, 1300]
const DURA = [...SISTEMA, ...PORTADA.map((t) => t.ms)]
const EDITOR = SISTEMA.length
/** Camila pasa su tarjeta: aparece en el panel y sale el aviso */
const LLEGA = 2
const ESCENAS = [
  { id: 'sistema', titulo: 'Asistencia', desde: 1, hasta: EDITOR - 1 },
  { id: 'editor', titulo: 'Editor', desde: EDITOR, hasta: DURA.length - 1 },
]

/** Qué parte de su escena lleva hecha al empezar el paso (0 a 1): llena la raya bajo su nombre */
const avance = (paso: number, { desde, hasta }: (typeof ESCENAS)[number]) => {
  const suma = (a: number, b: number) => DURA.slice(a, b).reduce((s, ms) => s + ms, 0)
  return suma(desde, paso) / suma(desde, hasta + 1)
}

/** Retraso de la animación de entrada de una pieza (y cuánto sube al aparecer, si no es lo normal) */
const retraso = (ms: number, sube?: string) => ({ '--d': `${ms}ms`, ...(sube ? { '--y': sube } : {}) }) as CSSProperties

const ESCENA = 'absolute inset-0 transition-[opacity,visibility] duration-500 ease-out motion-reduce:transition-none'

export default function HeroVisual() {
  // Con "reducir movimiento" no avanza sola: aparece armada y se cambia con los botones
  const [reducido] = useState(() => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [paso, setPaso] = useState(reducido ? LLEGA : 0)
  const [cargar, setCargar] = useState(false)
  const [listo, setListo] = useState(false)
  const [aLaVista, setALaVista] = useState(true)
  const caja = useRef<HTMLDivElement>(null)

  // Las capturas del editor se piden cuando la portada ya se ve, para no demorarla
  useEffect(() => {
    if (reducido) return
    const espera = window.setTimeout(() => setCargar(true), 1500)
    return () => window.clearTimeout(espera)
  }, [reducido])
  useEffect(() => {
    if (!cargar) return
    let vigente = true
    const moviles = ['movil-inicio', 'movil-constancia'].map((nombre) => ({ src: captura(nombre), ms: 0 }))
    void precargar([...PORTADA, ...moviles]).then((todas) => vigente && setListo(todas))
    return () => {
      vigente = false
    }
  }, [cargar])

  // Fuera de la vista o en otra pestaña se detiene: no gasta batería
  useEffect(() => {
    const node = caja.current
    if (!node) return
    let dentro = true
    const revisar = () => setALaVista(dentro && !document.hidden)
    const observer = new IntersectionObserver(
      ([entry]) => {
        dentro = entry.isIntersecting
        revisar()
      },
      { threshold: 0.2 },
    )
    observer.observe(node)
    document.addEventListener('visibilitychange', revisar)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', revisar)
    }
  }, [])

  const enEditor = paso >= EDITOR && listo
  const escena = ESCENAS[paso >= EDITOR ? 1 : 0]
  useEffect(() => {
    if (reducido || !aLaVista || (paso >= EDITOR && !listo)) return
    const espera = window.setTimeout(() => {
      if (paso !== escena.hasta) return setPaso(paso + 1)
      const otra = ESCENAS.find((e) => e !== escena)
      setPaso(otra && (otra.id !== 'editor' || listo) ? otra.desde : escena.desde)
    }, DURA[paso])
    return () => window.clearTimeout(espera)
  }, [paso, aLaVista, listo, escena, reducido])

  const elegir = (e: (typeof ESCENAS)[number]) => {
    setCargar(true)
    setPaso(reducido ? e.hasta : e.desde)
  }

  return (
    <div ref={caja} className="hero-visual relative w-full">
      <div
        className="hero-visual-stage relative aspect-[60/45] w-full select-none"
        role="img"
        aria-label={
          enEditor
            ? 'Willay Editor en una laptop y en un celular: se corrige el título de una constancia, se firma y se exporta en PDF'
            : 'El panel de asistencia en vivo en una laptop y, en un celular, el aviso al responsable: Camila ingresó, llegó a la institución'
        }
      >
        {/* Laptop con capturas reales */}
        <div
          className="hv-sube absolute left-0 top-[7em] w-[45em]"
          style={{ filter: 'drop-shadow(0 2.4em 2.2em rgba(31,27,24,0.16))', ...retraso(100) }}
        >
          <div className="mx-auto w-[42em] rounded-[1.3em] bg-ink p-[0.6em]">
            <div className="relative aspect-[16/10] overflow-hidden rounded-[0.8em] bg-white">
              {/* Al llegar Camila la vista se acerca al contador y a su fila */}
              <div
                className="absolute inset-0 transition-transform duration-[900ms] ease-[cubic-bezier(0.45,0,0.15,1)]"
                style={{ transformOrigin: '49.3% 47.7%', transform: paso === LLEGA && !reducido ? 'scale(1.6)' : 'none' }}
              >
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
                  className={`absolute inset-0 h-full w-full transition-opacity duration-500 ease-out motion-reduce:transition-none ${paso >= LLEGA ? 'opacity-100' : 'opacity-0'}`}
                />
              </div>
              {listo && (
                <div className={`${ESCENA} hero-cursor ${enEditor ? 'opacity-100' : 'invisible opacity-0'}`}>
                  {/* Mientras se desvanece se queda en su última captura */}
                  <Grabacion tomas={PORTADA} paso={paso >= EDITOR ? paso - EDITOR : PORTADA.length - 1} quieta={reducido} />
                </div>
              )}
            </div>
          </div>
          {/* Base de la laptop */}
          <div className="relative mx-auto h-[1.3em] w-full rounded-b-[1.4em] bg-gradient-to-b from-[#dedfe2] to-[#c4c5c9]">
            <span className="absolute left-1/2 top-0 h-[0.45em] w-[8em] -translate-x-1/2 rounded-b-[0.5em] bg-[#b3b4b9]" />
          </div>
        </div>

        {/* Celular: el aviso al apoderado o Willay Editor */}
        <div
          className="hv-celular absolute right-0 top-[1.2em] h-[40em] w-[18.5em] rounded-[3em] bg-ink p-[0.55em]"
          style={{ filter: 'drop-shadow(0 2.4em 2.4em rgba(31,27,24,0.28))', ...retraso(600) }}
        >
          <div className="relative h-full overflow-hidden rounded-[2.5em] bg-gradient-to-b from-brand-soft-2 via-brand-soft to-white">
            <span className="absolute left-1/2 top-[1em] h-[1.3em] w-[5.2em] -translate-x-1/2 rounded-full bg-ink" />

            {/* Barra de estado */}
            <div className="absolute right-[1.8em] top-[1.1em] flex items-center gap-[0.4em] text-ink-soft">
              <Wifi className="h-[1.1em] w-[1.1em]" strokeWidth={2.2} />
              <SignalHigh className="h-[1.1em] w-[1.1em]" strokeWidth={2.2} />
              <BatteryFull className="h-[1.2em] w-[1.2em]" strokeWidth={2} />
            </div>

            <div className="absolute inset-x-0 top-[3em] text-center">
              <p className="text-[1.15em] font-medium text-ink-soft">lunes</p>
              <p className="mt-[0.3em] text-[4.2em] font-medium leading-none tracking-tight text-ink">07:38</p>
            </div>

            {/* El aviso de antes espera arriba y baja cuando llega el de Camila */}
            <div className="hv-sube absolute inset-x-[1em] top-[11.1em]" style={retraso(1100, '0.8em')}>
              <div
                className={`rounded-[1.4em] p-[1em] shadow-[0_0.5em_1.4em_-0.6em_rgba(31,27,24,0.22)] transition-[transform,background-color] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  paso >= LLEGA ? 'translate-y-[12.9em] scale-[0.94] bg-white/70' : 'bg-white'
                }`}
              >
                <div className="flex items-center gap-[0.6em]">
                  <span className="flex h-[1.9em] w-[1.9em] items-center justify-center rounded-[0.5em] border border-line bg-white">
                    <Logo className="h-[1.3em] w-[1.3em]" />
                  </span>
                  <span className="text-[0.95em] font-semibold uppercase tracking-wider text-ink-soft">Willay</span>
                  <span className="ml-auto text-[0.95em] text-ink-faint">hace 2 h</span>
                </div>
                <p className="mt-[0.6em] text-[1.25em] font-semibold leading-tight text-ink">Comunicado nuevo</p>
                <p className="mt-[0.2em] text-[1.12em] leading-snug text-ink-soft">Mañana el ingreso es a las 8:00</p>
              </div>
            </div>
            {paso >= LLEGA && (
              <div
                className="hv-aviso absolute inset-x-[1em] top-[11.1em] rounded-[1.5em] bg-white p-[1.1em] shadow-[0_0.6em_1.6em_-0.6em_rgba(31,27,24,0.25)]"
                style={retraso(250)}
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
            )}

            {/* Accesos de la pantalla de bloqueo */}
            <span className="absolute bottom-[1.9em] left-[1.8em] flex h-[2.8em] w-[2.8em] items-center justify-center rounded-full bg-ink/80 text-white">
              <Flashlight className="h-[1.4em] w-[1.4em]" strokeWidth={1.9} />
            </span>
            <span className="absolute bottom-[1.9em] right-[1.8em] flex h-[2.8em] w-[2.8em] items-center justify-center rounded-full bg-ink/80 text-white">
              <Camera className="h-[1.4em] w-[1.4em]" strokeWidth={1.9} />
            </span>

            <span className="absolute bottom-[1em] left-1/2 h-[0.4em] w-[6.4em] -translate-x-1/2 rounded-full bg-ink/70" />

            {listo && (
              <div className={`${ESCENA} bg-white ${enEditor ? 'opacity-100' : 'invisible opacity-0'}`}>
                <img src={captura('movil-inicio')} alt="" width={520} height={1069} draggable={false} className="absolute inset-x-0 bottom-0 w-full" />
                <img
                  src={captura('movil-constancia')}
                  alt=""
                  width={520}
                  height={1069}
                  draggable={false}
                  className={`absolute inset-x-0 bottom-0 w-full transition-opacity duration-500 ease-out motion-reduce:transition-none ${enEditor && paso < DURA.length - 1 ? 'opacity-0' : 'opacity-100'}`}
                />
                <span className="absolute left-1/2 top-[1em] h-[1.3em] w-[5.2em] -translate-x-1/2 rounded-full bg-ink" />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Qué se está viendo. Pasa sola de una escena a la otra; al elegir una, empieza esa y luego sigue */}
      <FilaPalabras
        palabras={ESCENAS}
        elegida={ESCENAS.indexOf(escena)}
        onElegir={(n) => elegir(ESCENAS[n])}
        avance={
          reducido || paso < escena.desde
            ? undefined
            : { clave: `${paso}`, de: avance(paso, escena), a: avance(paso + 1, escena), ms: DURA[paso], corre: aLaVista && (paso < EDITOR || listo) }
        }
        etiqueta="Qué mostrar en la pantalla"
        className="absolute left-[35%] top-0 -translate-x-1/2 gap-7 text-sm max-sm:-top-1.5"
      />
    </div>
  )
}
