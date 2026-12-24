import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { BatteryFull, Camera, Flashlight, PenLine, ScanLine, SignalHigh, Wifi } from 'lucide-react'
import Logo from './Logo'
import loginSistema from '../assets/screenshots/login-sistema.webp'
import controlVivoAntes from '../assets/screenshots/control-vivo-antes.webp'
import controlVivoLlega from '../assets/screenshots/control-vivo-llega.webp'
import abierto from '../assets/screenshots/portada-editor-abierto.webp'
import elegido from '../assets/screenshots/portada-editor-elegido.webp'
import borrado from '../assets/screenshots/portada-editor-borrado.webp'
import escrito from '../assets/screenshots/portada-editor-escrito.webp'
import dialogoFirma from '../assets/screenshots/portada-editor-firma.webp'
import firmado from '../assets/screenshots/portada-editor-firmado.webp'
import colocada from '../assets/screenshots/portada-editor-colocada.webp'
import exportado from '../assets/screenshots/portada-editor-exportado.webp'
import movilInicio from '../assets/screenshots/portada-editor-movil-inicio.webp'
import movilLista from '../assets/screenshots/portada-editor-movil-lista.webp'

// Ilustración de la portada: capturas REALES en una laptop y un celular, en dos escenas que se turnan.
// Sistema: el login (solo la primera vez), el panel "Control en vivo" y ese mismo panel después de que Camila pasa su tarjeta
// (el contador sube de 58 a 59 y ella queda arriba); al celular le llega el aviso.
// Editor: alguien corrige el título de la constancia de Camila, la firma y la exporta; el celular muestra Willay Editor.
// Las capturas se apilan y cada una tapa a la anterior.
// Si cambia el diseño de esas pantallas, hay que volver a capturarlas (src/assets/screenshots/login-sistema.webp, control-vivo-*.webp y
// portada-editor-*.webp; las del editor, a 1100 x 688 y en el celular a 390 x 802, y ahí también cambian las posiciones de CURSOR).
// Todo se mide en "em" y el escenario ocupa siempre 60 em de ancho (ver .hero-visual en index.css),
// así que la composición completa se encoge o crece junta, igual que una imagen.

/** Cuánto dura cada paso (ms). 0-2: sistema. 3-11: editor. Después del último vuelve al 1, sin repetir el login */
const DURA = [1700, 1800, 3800, 1700, 800, 1500, 1300, 1000, 2000, 1000, 1700, 3200]
const EDITOR = 3
const ESCENAS = [
  { id: 'sistema', titulo: 'Asistencia', icon: ScanLine, desde: 1, hasta: EDITOR - 1 },
  { id: 'editor', titulo: 'Editor PDF', icon: PenLine, desde: EDITOR, hasta: DURA.length - 1 },
]

/** Capturas del editor y el paso en que aparece cada una. La clase descubre poco a poco lo que se escribe o se dibuja */
const CAPTURAS: { src: string; paso: number; anima?: string }[] = [
  { src: abierto, paso: 3 },
  { src: elegido, paso: 4 },
  { src: borrado, paso: 5 },
  { src: escrito, paso: 5, anima: 'hv-escribe' },
  { src: dialogoFirma, paso: 7 },
  { src: firmado, paso: 8, anima: 'hv-firma' },
  { src: colocada, paso: 10 },
  { src: exportado, paso: 11 },
]

/** Hacia dónde va el cursor en cada paso, en % de la pantalla: el título, el botón de firma, el lienzo, "Colocar firma" y "Exportar PDF" */
const CURSOR: Record<number, [number, number]> = {
  3: [54.5, 41.5],
  4: [54.5, 41.5],
  5: [54.5, 48],
  6: [40.7, 13.6],
  7: [36, 46.83],
  8: [64.83, 41.56],
  9: [64.2, 80.8],
  10: [88.4, 4.6],
  11: [88.4, 4.6],
}
/** Acercamiento a lo que está pasando en la pantalla: cuántas veces y a qué punto (%). Sin dato se ve entera */
const CAMARA: Record<number, [number, number, number]> = {
  4: [1.8, 46, 37],
  5: [1.8, 46, 37],
  6: [1.5, 45, 28],
  7: [1.5, 50, 46],
  8: [1.7, 50, 44],
  9: [1.4, 53, 62],
  11: [1.45, 48, 78],
}
const encuadre = (paso: number) => {
  const [veces, cx, cy] = CAMARA[paso] ?? [1, 50, 50]
  // Sin pasarse de los bordes de la pantalla
  const mover = (c: number) => Math.min(0, Math.max(100 - 100 * veces, 50 - c * veces))
  return `translate(${mover(cx)}%, ${mover(cy)}%) scale(${veces})`
}

/** Qué parte de su escena lleva hecha al empezar el paso (0 a 1): llena la raya del botón */
const avance = (paso: number, { desde, hasta }: (typeof ESCENAS)[number]) => {
  const suma = (a: number, b: number) => DURA.slice(a, b).reduce((s, ms) => s + ms, 0)
  return suma(desde, paso) / suma(desde, hasta + 1)
}

/** Pasos que empiezan con un clic */
const CLICS = [4, 7, 10, 11]

/** Retraso de la animación de entrada de una pieza (y cuánto sube al aparecer, si no es lo normal) */
const retraso = (ms: number, sube?: string) => ({ '--d': `${ms}ms`, ...(sube ? { '--y': sube } : {}) }) as CSSProperties

const ESCENA = 'absolute inset-0 transition-[opacity,visibility] duration-500 ease-out motion-reduce:transition-none'

export default function HeroVisual() {
  // Con "reducir movimiento" no avanza sola: aparece armada y se cambia con los botones
  const [reducido] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [paso, setPaso] = useState(reducido ? 2 : 0)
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
    const pedidas = [...CAPTURAS.map((c) => c.src), movilInicio, movilLista].map((src) => {
      const img = new Image()
      img.src = src
      return img.decode()
    })
    // Si alguna no llega, la portada sigue contando la escena del sistema
    Promise.all(pedidas).then(
      () => vigente && setListo(true),
      () => {},
    )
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
  const [x, y] = CURSOR[paso] ?? [78, 88]

  return (
    <div ref={caja} className="hero-visual relative w-full">
      <div
        className="hero-visual-stage relative aspect-[60/44] w-full select-none"
        role="img"
        aria-label={
          enEditor
            ? 'Willay Editor en una laptop y en un celular: se corrige el título de una constancia, se firma y se exporta en PDF'
            : 'El ingreso al sistema y su panel de asistencia en vivo en una laptop y, en un celular, el aviso al responsable: Camila ingresó, llegó a la institución a las 07:38'
        }
      >
        {/* Laptop con capturas reales */}
        <div
          className="hv-sube absolute left-0 top-[7em] w-[45em]"
          style={{ filter: 'drop-shadow(0 2.4em 2.2em rgba(31,27,24,0.16))', ...retraso(100) }}
        >
          <div className="mx-auto w-[42em] rounded-[1.3em] bg-ink p-[0.6em]">
            <div className="relative aspect-[16/10] overflow-hidden rounded-[0.8em] bg-white">
              <img
                src={loginSistema}
                alt=""
                width={1280}
                height={800}
                fetchPriority="high"
                draggable={false}
                className="absolute inset-0 h-full w-full"
              />
              <img
                src={controlVivoAntes}
                alt=""
                width={1280}
                height={800}
                draggable={false}
                className={`absolute inset-0 h-full w-full transition-opacity duration-500 ease-out motion-reduce:transition-none ${paso >= 1 ? 'opacity-100' : 'opacity-0'}`}
              />
              <img
                src={controlVivoLlega}
                alt=""
                width={1280}
                height={800}
                draggable={false}
                className={`absolute inset-0 h-full w-full transition-opacity duration-500 ease-out motion-reduce:transition-none ${paso >= 2 ? 'opacity-100' : 'opacity-0'}`}
              />
              {listo && (
                <div className={`${ESCENA} ${enEditor ? 'opacity-100' : 'invisible opacity-0'}`}>
                  <div
                    className="absolute inset-0 origin-top-left transition-transform duration-[900ms] ease-[cubic-bezier(0.45,0,0.15,1)]"
                    style={{ transform: encuadre(reducido || !enEditor ? 0 : paso) }}
                  >
                    {CAPTURAS.map(({ src, paso: desde, anima }) => (
                      <img
                        key={src}
                        src={src}
                        alt=""
                        width={1100}
                        height={688}
                        draggable={false}
                        // Al terminar se quedan puestas mientras la escena se desvanece
                        className={`absolute inset-0 h-full w-full ${enEditor && paso < desde ? 'invisible' : ''} ${paso === desde && anima ? anima : ''}`}
                      />
                    ))}
                    {!reducido && (
                      <span
                        className={`absolute left-0 top-0 ${paso === 8 ? 'hv-traza' : 'transition-transform duration-700 ease-in-out'}`}
                        style={{ transform: `translate(${(x * 40.8) / 100}em, ${(y * 25.5) / 100}em)`, ...(paso === EDITOR ? { transitionDelay: '500ms' } : {}) }}
                      >
                        {CLICS.includes(paso) && (
                          <span key={paso} className="hv-clic absolute -left-[1.3em] -top-[1.3em] h-[2.6em] w-[2.6em] rounded-full bg-brand" />
                        )}
                        <svg viewBox="0 0 16 22" className="relative h-[2em] w-[1.45em]">
                          <path d="M1 1v16.2l4.1-3.7 2.6 6.3 2.9-1.2-2.6-6.2h5.6z" fill="#1f1b18" stroke="#fff" strokeWidth="1.3" strokeLinejoin="round" />
                        </svg>
                      </span>
                    )}
                  </div>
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

            {/* Avisos: llegan cuando Camila pasa su tarjeta */}
            {paso >= 2 && (
              <>
                {/* Aviso nuevo */}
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

                {/* Aviso anterior, más tenue */}
                <div
                  className="hv-sube absolute inset-x-[1.6em] top-[23.9em] rounded-[1.3em] bg-white/70 p-[0.95em] shadow-[0_0.4em_1.2em_-0.6em_rgba(31,27,24,0.2)]"
                  style={retraso(900, '0.8em')}
                >
                  <div className="flex items-center gap-[0.6em]">
                    <span className="flex h-[1.8em] w-[1.8em] items-center justify-center rounded-[0.5em] border border-line bg-white">
                      <Logo className="h-[1.2em] w-[1.2em]" />
                    </span>
                    <span className="text-[0.95em] font-semibold uppercase tracking-wider text-ink-soft">Willay</span>
                    <span className="ml-auto text-[0.95em] text-ink-faint">hace 2 h</span>
                  </div>
                  <p className="mt-[0.6em] text-[1.2em] font-semibold leading-tight text-ink">Comunicado nuevo</p>
                  <p className="mt-[0.2em] text-[1.1em] leading-snug text-ink-soft">Mañana el ingreso es a las 8:00</p>
                </div>
              </>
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
                <img src={movilInicio} alt="" width={520} height={1069} draggable={false} className="absolute inset-x-0 bottom-0 w-full" />
                <img
                  src={movilLista}
                  alt=""
                  width={520}
                  height={1069}
                  draggable={false}
                  className={`absolute inset-x-0 bottom-0 w-full transition-opacity duration-500 ease-out motion-reduce:transition-none ${enEditor && paso < 11 ? 'opacity-0' : 'opacity-100'}`}
                />
                <span className="absolute left-1/2 top-[1em] h-[1.3em] w-[5.2em] -translate-x-1/2 rounded-full bg-ink" />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Qué se está viendo. Pasa sola de una escena a la otra; al elegir una, empieza esa y luego sigue */}
      <div className="absolute bottom-0 left-0 flex gap-2 sm:bottom-[7%]" role="group" aria-label="Qué mostrar en la pantalla">
        {ESCENAS.map((e) => (
          <button
            key={e.id}
            type="button"
            aria-pressed={escena === e}
            onClick={() => elegir(e)}
            className={`relative inline-flex h-9 items-center gap-1.5 rounded-full border px-3 text-[13px] font-medium transition-colors ${
              escena === e ? 'border-brand/30 bg-white text-brand shadow-sm' : 'border-transparent text-ink-soft hover:text-ink'
            }`}
          >
            <e.icon className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
            {e.titulo}
            {!reducido && escena === e && paso >= e.desde && (
              <i
                key={paso}
                className="hv-llena absolute inset-x-4 bottom-[3px] h-[2px] rounded-full bg-brand/70"
                style={{ '--de': avance(paso, e), '--a': avance(paso + 1, e), animationDuration: `${DURA[paso]}ms` } as CSSProperties}
              />
            )}
          </button>
        ))}
      </div>
    </div>
  )
}
