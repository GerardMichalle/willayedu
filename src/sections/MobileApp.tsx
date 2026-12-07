import { type ComponentType, type ReactNode, useEffect, useLayoutEffect, useRef, useState } from 'react'
import {
  Atom,
  Award,
  BatteryFull,
  Bell,
  Camera,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Copy,
  Crop,
  Download,
  FlaskConical,
  Flame,
  FlashlightOff,
  Globe,
  GraduationCap,
  ImagePlus,
  Images,
  Info,
  LayoutGrid,
  Loader2,
  Megaphone,
  Microscope,
  Plus,
  QrCode,
  RotateCw,
  ScanLine,
  ScanText,
  ShieldCheck,
  Signal,
  Signature,
  SlidersHorizontal,
  Trash2,
  User,
  Wifi,
  X,
  ZoomIn,
} from 'lucide-react'
import Container from '../components/Container'
import Logo from '../components/Logo'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import StoreBadges from '../components/StoreBadges'
import fondoAcademia from '../assets/academy/fondo-academia-movil.webp'
import cursoExcel from '../assets/academy/curso-excel.svg'
import cursoPython from '../assets/academy/curso-python.svg'

// Las pantallas del carrusel, en este orden: Mi perfil, escáner de documentos, escáner de QR, comunicados y Willay Academy.
// `screen` enlaza cada punto con la pantalla del teléfono que lo ilustra
const points: { icon: typeof Bell; text: string; screen?: number }[] = [
  { icon: User, text: 'Cada usuario tiene su perfil con su tarjeta digital, su código QR y su asistencia del mes', screen: 0 },
  { icon: ScanText, text: 'Escanea tu DNI y tus documentos con la cámara, guárdalos en PDF y copia su texto', screen: 1 },
  { icon: ScanLine, text: 'El personal registra la asistencia escaneando el QR de la credencial, incluso sin conexión a internet', screen: 2 },
  { icon: Megaphone, text: 'Los comunicados llegan a tu celular en tiempo real con una notificación, de forma rápida y sencilla', screen: 3 },
  { icon: GraduationCap, text: 'Willay Academy: plataforma de cursos para niños, adolescentes y adultos, con un catálogo que sigue creciendo', screen: 4 },
  { icon: ShieldCheck, text: 'Sin publicidad y con permisos mínimos: cámara solo para escanear, notificaciones opcionales' },
]

const screens = [
  { label: 'Mi perfil de usuario' },
  { label: 'Escáner de documentos y DNI' },
  { label: 'Escáner de QR para el personal' },
  { label: 'Comunicados de la institución' },
  { label: 'Willay Academy' },
]

// Los avisos cuelgan fuera del teléfono, así que solo se muestran donde hay lugar a los lados (desde `md`).
// En celular se ocultan: se cortaban en el borde de la pantalla y tapaban el contenido del teléfono.
// Van por pantalla del carrusel (la clave es su número). Las más cortas van a la derecha (lugares 2 y 4): ahí una larga
// entra más en el teléfono y tapa lo importante de la pantalla
const badgePlaces = [
  'hidden md:block md:left-[-58%] md:top-[16%]',
  'hidden md:block md:right-[-58%] md:top-[34%]',
  'hidden md:block md:left-[-58%] md:bottom-[24%]',
  'hidden md:block md:right-[-58%] md:bottom-[12%]',
]
const badgeDelays = ['0s', '1.2s', '2.4s', '0.6s']
const floatingBadges: Record<number, string[]> = {
  0: ['Tarjeta digital con QR', 'El QR se renueva solo', 'Asistencia del mes de un vistazo', 'Méritos y conducta'],
  1: ['DNI por ambos lados en una hoja', 'PDF, JPG o PNG', 'Copia el texto del documento', 'Escáner rápido'],
  2: ['Un QR tras otro, sin cerrar', 'Pitido y vibración', 'Guarda lecturas sin internet', 'Credencial o tarjeta digital'],
  3: ['Los no leídos se marcan', 'Llega como notificación', 'Para toda la institución o un aula', 'Pueden llevar imagen'],
  4: ['A tu ritmo', 'Tu avance se guarda en tu cuenta', 'Ejercicios que se corrigen solos', 'Excel y Python'],
}

// Pantallas que en la app ocupan todo (sin la cabecera ni la barra de pestañas): los escáneres y la Academia, que tiene su
// propia barra
const fullScreens = [1, 2, 4]
// Cuánto se queda cada pantalla: el escáner de documentos lo que dura su recorrido (cámara, revisar y texto), el de QR lo
// justo para ver pasar a varias personas, comunicados hasta que llega el nuevo y la Academia hasta bajar a los cursos
const screenMs = (screen: number) =>
  screen === 1 ? DOC_CICLO_MS : screen === 2 ? 7000 : screen === 3 ? COM_MS : screen === 4 ? ACAD_MS : 4500

// Pestañas de la barra inferior del teléfono; `screens` dice con qué pantallas del carrusel queda activa
const tabs = [
  { icon: Megaphone, label: 'Comunicados', screens: [3] },
  { icon: ScanLine, label: 'Escanear', screens: [1, 2] },
  { icon: User, label: 'Perfil', screens: [0] },
]

// Código QR de ejemplo: tres esquinas fijas más módulos de relleno determinísticos
const QR_SIZE = 21
const finderOrigins = [
  [0, 0],
  [QR_SIZE - 7, 0],
  [0, QR_SIZE - 7],
]
const isFinderZone = (x: number, y: number) =>
  (x < 8 && y < 8) || (x > QR_SIZE - 9 && y < 8) || (x < 8 && y > QR_SIZE - 9)
const qrModules: string[] = []
for (let y = 0; y < QR_SIZE; y++) {
  for (let x = 0; x < QR_SIZE; x++) {
    if (!isFinderZone(x, y) && (x * 3 + y * 5 + x * y) % 7 < 3) qrModules.push(`M${x} ${y}h1v1h-1z`)
  }
}

function QrExample() {
  return (
    <svg viewBox={`0 0 ${QR_SIZE} ${QR_SIZE}`} className="h-full w-full" aria-hidden="true" shapeRendering="crispEdges">
      <rect width={QR_SIZE} height={QR_SIZE} fill="#fff" />
      <path d={qrModules.join('')} fill="#1f1b18" />
      {finderOrigins.map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <rect x={x} y={y} width="7" height="7" fill="#1f1b18" />
          <rect x={x + 1} y={y + 1} width="5" height="5" fill="#fff" />
          <rect x={x + 2} y={y + 2} width="3" height="3" fill="#1f1b18" />
        </g>
      ))}
    </svg>
  )
}

// Escáner de QR tal cual la app (components/EscanerContinuo.tsx del sistema): barra con Cerrar, "Escaneando" y la
// linterna, la cámara oscurecida alrededor del visor y abajo las lecturas de la sesión, con los mismos colores y medidas.
// Ocupa la pantalla entera (en la app tapa la barra de pestañas). Se dibuja a 360 px de ancho y se reduce para que entre en
// el teléfono de la ilustración, igual que "Mi perfil". Las personas pasan una tras otra: la credencial colgada o el celular
// con «Mi tarjeta digital» entra al visor, se lee (destello verde) y su lectura aparece arriba de la lista.
const ESC_ANCHO = 360
/** Lado del visor en un celular de 360 px (en la app: min(66vw, 290px, 34vh)). */
const ESC_LADO = 238
/** Cada persona: entra, se lee y sale (el movimiento de la tarjeta está en .esc-tarjeta, index.css). */
const ESC_CICLO_MS = 2400
const ESC_LEE_MS = 750
const ESC_RESPUESTA_MS = 400
/** Colores de las iniciales, los mismos de Avatar en el sistema. */
const escColores = ['bg-[#FDEBEB] text-[#C51F1F]', 'bg-[#EAF1FE] text-[#2255C4]', 'bg-[#E8F6EE] text-[#187A44]', 'bg-[#FBF1E2] text-[#A3650C]', 'bg-[#F1EAFE] text-[#6D3FC4]']
const escIniciales = (nombre: string) => nombre.split(' ').slice(0, 2).map((p) => p[0]).join('').toUpperCase()
const escColor = (nombre: string) => escColores[(nombre.charCodeAt(0) + nombre.length) % escColores.length]

type EscMedio = 'tarjeta' | 'credencial'
type EscLectura = { id: number; nombre: string; grado: string; hora: string; medio: EscMedio; leyendo?: boolean }

// Quienes pasan por el lector (en orden, y vuelve a empezar). La hora es la del reloj del teléfono
const escFila: { nombre: string; grado: string; medio: EscMedio }[] = [
  { nombre: 'Camila Torres', grado: '4°B', medio: 'tarjeta' },
  { nombre: 'Mateo Quispe', grado: '3°A', medio: 'credencial' },
  { nombre: 'Lucía Mendoza', grado: '5°C', medio: 'tarjeta' },
  { nombre: 'Joaquín Flores', grado: '2°B', medio: 'credencial' },
]
// La sesión ya viene leyendo: así la lista está llena desde el inicio y nada se mueve de lugar
const escAntes: EscLectura[] = [
  { id: -1, nombre: 'Sofía Rojas', grado: '2°A', hora: '07:37', medio: 'credencial' },
  { id: -2, nombre: 'Diego Ramos', grado: '5°A', hora: '07:37', medio: 'tarjeta' },
  { id: -3, nombre: 'Valeria Huamán', grado: '1°B', hora: '07:36', medio: 'credencial' },
  { id: -4, nombre: 'Andrés Paredes', grado: '4°A', hora: '07:36', medio: 'credencial' },
]

/** Lo que la persona pone frente a la cámara: su credencial colgada del cuello o su celular con el QR grande de «Mi tarjeta digital». */
function EscFrente({ medio, nombre, grado }: { medio: EscMedio; nombre: string; grado: string }) {
  if (medio === 'tarjeta') {
    return (
      <div className="mt-[10px] w-[136px] -rotate-[5deg] rounded-[22px] bg-[#101113] p-[6px] shadow-[0_18px_30px_rgba(0,0,0,0.45)]">
        <div className="flex flex-col items-center gap-1.5 rounded-[17px] bg-white px-2.5 pb-3 pt-3">
          <span className="text-[9.5px] font-bold text-[#17181A]">Mi código QR</span>
          <div className="flex flex-col items-center gap-1.5 rounded-[12px] bg-[#17181A] p-2.5">
            <div className="h-[86px] w-[86px] overflow-hidden rounded-[4px] bg-white p-1">
              <QrExample />
            </div>
            <span className="font-mono text-[8.5px] tabular-nums text-white/70">07:38:12</span>
          </div>
          <span className="text-[9.5px] font-semibold text-[#17181A]">{nombre}</span>
          <span className="-mt-1 font-mono text-[8px] text-[#9A9CA3]">{grado}</span>
        </div>
      </div>
    )
  }
  return (
    <div className="relative mt-[24px] w-[124px] rotate-[4deg]">
      {/* Cinta del cuello que sube fuera de la vista */}
      <span className="absolute bottom-full left-1/2 h-[420px] w-[16px] -translate-x-1/2 bg-[#B8231F]" />
      <span className="absolute -top-[7px] left-1/2 h-[12px] w-[26px] -translate-x-1/2 rounded-[3px] bg-[#C9CBD0]" />
      <div className="overflow-hidden rounded-[10px] bg-white shadow-[0_18px_30px_rgba(0,0,0,0.45)]">
        <div className="flex items-center gap-1.5 bg-[#E02D2D] px-2.5 py-2 text-white">
          <Logo className="h-3.5 w-3.5 [&_circle]:fill-white" />
          <span className="text-[10px] font-bold">Willay</span>
        </div>
        <div className="flex flex-col items-center px-2.5 pb-3 pt-2">
          <span className="text-[10px] font-bold text-[#17181A]">{nombre}</span>
          <span className="font-mono text-[8px] text-[#55575C]">{grado}</span>
          <div className="mt-1.5 h-[82px] w-[82px]">
            <QrExample />
          </div>
          <span className="mt-1 font-mono text-[7.5px] tracking-wider text-[#9A9CA3]">INSTITUCIÓN PILOTO</span>
        </div>
      </div>
    </div>
  )
}

function EscFila({ l, nuevo }: { l: EscLectura; nuevo: boolean }) {
  const base = `flex items-center gap-3 rounded-[12px] border px-3 py-2 ${nuevo ? 'shadow-sm' : ''}`
  if (l.leyendo) {
    return (
      <li className={`${base} border-[#E9EAEC] bg-[#FAFAFB]`}>
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white text-[#9A9CA3]">
          <Loader2 size={17} className="animate-spin" />
        </span>
        <span className="text-[13px] text-[#55575C]">{l.medio === 'tarjeta' ? 'Leyendo la tarjeta digital' : 'Leyendo la credencial'}</span>
      </li>
    )
  }
  return (
    <li className={`${base} border-[#1F9D55]/30 bg-[#E8F6EE]/60`}>
      <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full text-[11.5px] font-semibold ${escColor(l.nombre)}`}>{escIniciales(l.nombre)}</span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[14px] font-bold">{l.nombre}</span>
        <span className="block truncate text-[11.5px] text-[#55575C]">{l.grado} · Entrada {l.hora}</span>
      </span>
      <span className="shrink-0 rounded-full bg-[#E8F6EE] px-2.5 py-1 text-[11px] font-bold text-[#1F9D55]">Entrada</span>
    </li>
  )
}

function ScannerScreen() {
  const cajaRef = useRef<HTMLDivElement>(null)
  const [medida, setMedida] = useState({ escala: 262 / ESC_ANCHO, alto: 740 })
  // Con "reducir movimiento" la escena queda quieta: una credencial en el visor y la lista llena
  const [quieto] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [turno, setTurno] = useState(quieto ? 0 : -1)
  const [destello, setDestello] = useState(false)
  const [lecturas, setLecturas] = useState(escAntes)
  const [leidos, setLeidos] = useState(14)

  useLayoutEffect(() => {
    const caja = cajaRef.current
    if (!caja) return
    const medir = () => {
      const escala = caja.clientWidth / ESC_ANCHO
      if (escala > 0) setMedida({ escala, alto: caja.clientHeight / escala })
    }
    medir()
    const observer = new ResizeObserver(medir)
    observer.observe(caja)
    return () => observer.disconnect()
  }, [])

  // Una persona tras otra: entra al visor, se lee (destello, "Leyendo..." y luego su entrada) y sale
  useEffect(() => {
    if (quieto) return
    const activos = new Set<number>()
    const despues = (ms: number, f: () => void) => {
      const id = window.setTimeout(() => {
        activos.delete(id)
        f()
      }, ms)
      activos.add(id)
    }
    let n = 0
    const ciclo = () => {
      const k = n++
      const persona = escFila[k % escFila.length]
      setTurno(k)
      despues(ESC_LEE_MS, () => {
        setDestello(true)
        despues(260, () => setDestello(false))
        setLeidos((c) => c + 1)
        setLecturas((ls) => [{ id: k, ...persona, hora: '07:38', leyendo: true }, ...ls].slice(0, 4))
        despues(ESC_RESPUESTA_MS, () => setLecturas((ls) => ls.map((l) => (l.id === k ? { ...l, leyendo: false } : l))))
      })
      despues(ESC_CICLO_MS, ciclo)
    }
    despues(450, ciclo)
    return () => activos.forEach((id) => window.clearTimeout(id))
  }, [quieto])

  const frente = turno >= 0 ? escFila[turno % escFila.length] : null

  return (
    <div ref={cajaRef} className="h-full w-full overflow-hidden">
      <div
        className="flex origin-top-left select-none flex-col text-[13.5px] leading-normal text-[#17181A]"
        style={{ width: ESC_ANCHO, height: medida.alto, transform: `scale(${medida.escala})` }}
      >
        {/* Barra de arriba */}
        <div className="border-b border-[#E9EAEC] bg-white">
          <div className="flex h-14 items-center gap-2 px-3">
            <span className="inline-flex h-10 items-center gap-1.5 rounded-[10px] border border-[#E9EAEC] bg-white pl-2.5 pr-3.5 text-[13px] font-semibold">
              <X size={17} /> Cerrar
            </span>
            <p className="flex flex-1 items-center justify-center gap-2 text-[13.5px] font-semibold">
              <span className="esc-vivo h-1.5 w-1.5 rounded-full bg-[#E02D2D]" />
              Escaneando
            </p>
            <span className="flex w-[78px] justify-end">
              <span className="grid h-10 w-10 place-items-center rounded-[10px] border border-[#E9EAEC] bg-white text-[#55575C]">
                <FlashlightOff size={18} />
              </span>
            </span>
          </div>
        </div>

        {/* Centro: la cámara, oscurecida fuera del visor */}
        <div className="relative grid min-h-0 flex-1 place-items-center overflow-hidden px-6">
          <div
            className="absolute inset-0 blur-[1.5px]"
            style={{
              background:
                'radial-gradient(ellipse 38% 26% at 78% 18%, #EFE7DA 0%, transparent 70%), linear-gradient(90deg, transparent 0 18%, #5E5449 18% 44%, transparent 44%), linear-gradient(180deg, #B9AC9A 0%, #A89A87 64%, #7A6F62 64%, #6A6056 100%)',
            }}
          />
          <div className="flex flex-col items-center gap-3">
            <div className="relative" style={{ width: ESC_LADO, height: ESC_LADO }}>
              {frente && (
                <div key={turno} className={`absolute inset-0 flex justify-center ${quieto ? '' : 'esc-tarjeta'}`}>
                  <EscFrente {...frente} />
                </div>
              )}
              {/* El visor: cuadro limpio al centro, todo lo de afuera se oscurece con una sombra enorme */}
              <div className={`esc-visor absolute inset-0 ${destello ? 'esc-visor-ok' : ''}`}>
                <i className="left-[-2px] top-[-2px] rounded-tl-[26px] border-b-0 border-r-0" />
                <i className="right-[-2px] top-[-2px] rounded-tr-[26px] border-b-0 border-l-0" />
                <i className="bottom-[-2px] left-[-2px] rounded-bl-[26px] border-r-0 border-t-0" />
                <i className="bottom-[-2px] right-[-2px] rounded-br-[26px] border-l-0 border-t-0" />
                <span className="esc-linea" />
              </div>
            </div>
            <p className="relative rounded-[10px] bg-white px-3.5 py-2 text-center text-[12.5px] text-[#55575C] shadow-sm">
              Apunta al QR de la credencial o de «Mi tarjeta digital»
              <br />
              Sigue con el siguiente sin cerrar
            </p>
          </div>
        </div>

        {/* Lecturas de abajo */}
        <div className="border-t border-[#E9EAEC] bg-white">
          <div className="flex items-center justify-between px-4 pb-1.5 pt-3 text-[12px] font-semibold text-[#55575C]">
            <span>
              Leídos en esta sesión: <b className="tabular-nums text-[#17181A]">{leidos}</b>
            </span>
          </div>
          <ul className="space-y-1.5 px-3 pb-3">
            {lecturas.map((l, i) => (
              <EscFila key={l.id} l={l} nuevo={i === 0} />
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

// "Mi perfil" tal cual lo muestra el sistema (pages/portal/MiPerfil.tsx en vista de celular): mismas medidas, colores, etiquetas y orden.
// Se dibuja con el ancho de un celular de 360 px (cards de 328 px) y se reduce para que entre en el teléfono de la ilustración.
const PERFIL_ANCHO = 328
const perfilEtiqueta = 'font-mono text-[10.5px] font-medium uppercase tracking-[0.14em] text-[#9A9CA3]'
const perfilTarjeta = 'rounded-[14px] border border-[#E9EAEC] bg-white'

// Una barra por día hábil del mes: 14 puntuales, 2 tardanzas, 1 falta y los días que aún no llegan
const perfilDias = ['ok', 'ok', 'ok', 'tarde', 'ok', 'ok', 'ok', 'ok', 'falta', 'ok', 'ok', 'tarde', 'ok', 'ok', 'ok', 'ok', 'ok', '', '', '', '']
const perfilColorDia: Record<string, string> = { ok: 'bg-[#1F9D55]/70', tarde: 'bg-[#C97A10]', falta: 'bg-[#D33030]', '': 'bg-[#E9EAEC]' }

function PerfilScreen() {
  const cajaRef = useRef<HTMLDivElement>(null)
  const [escala, setEscala] = useState(230 / PERFIL_ANCHO)
  const [segundos, setSegundos] = useState(21)
  const [enVista, setEnVista] = useState(false)

  // Baja sola recién cuando la persona ya está viendo el teléfono (si no, terminaría antes de que llegue a esta sección)
  useEffect(() => {
    const caja = cajaRef.current
    if (!caja) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setEnVista(true)
        observer.disconnect()
      }
    }, { threshold: 0.6 })
    observer.observe(caja)
    return () => observer.disconnect()
  }, [])

  useLayoutEffect(() => {
    const caja = cajaRef.current
    if (!caja) return
    const medir = () => setEscala(caja.clientWidth / PERFIL_ANCHO)
    medir()
    const observer = new ResizeObserver(medir)
    observer.observe(caja)
    return () => observer.disconnect()
  }, [])

  // El QR de la tarjeta se renueva solo, como en el sistema
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => setSegundos((s) => (s <= 1 ? 30 : s - 1)), 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <div ref={cajaRef} className="h-full w-full overflow-hidden">
      <div
        className="origin-top-left text-[13.5px] leading-normal text-[#17181A]"
        style={{ width: PERFIL_ANCHO, transform: `scale(${escala})` }}
      >
        <div className={`${enVista ? 'perfil-baja' : ''} flex flex-col gap-4`}>
          {/* Cabecera con identidad */}
          <div className={`${perfilTarjeta} overflow-hidden`}>
            <div className="relative h-[92px] bg-gradient-to-r from-[#E02D2D] to-[#F2683C]">
              <div
                className="absolute inset-0 opacity-[.15]"
                style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, #fff 1.5px, transparent 1.5px)', backgroundSize: '22px 22px' }}
              />
              <span className="absolute right-2.5 top-2.5 grid h-7 w-7 place-items-center rounded-full bg-black/30 text-white">
                <ImagePlus size={13} />
              </span>
            </div>
            <div className="flex flex-col items-center gap-4 px-7 pb-6 text-center">
              <div className="relative -mt-12">
                <span className="grid h-[104px] w-[104px] place-items-center rounded-full border-4 border-white bg-[#FDEBEB] text-[32px] font-bold text-[#E02D2D] shadow-sm">
                  CT
                </span>
                <span className="absolute -bottom-1 -right-1 grid h-8 w-8 place-items-center rounded-full bg-[#17181A] text-white">
                  <Camera size={14} />
                </span>
              </div>
              <div className="min-w-[200px]">
                <p className="text-[23px] font-bold tracking-tight">Camila Torres</p>
                <div className="mt-1.5 flex flex-wrap items-center justify-center gap-2">
                  <span className="inline-flex items-center rounded-full bg-[#FDEBEB] px-2.5 py-1 text-[11px] font-semibold text-[#E02D2D]">4° "B"</span>
                  <span className="font-mono text-[11.5px] text-[#55575C]">COD. A-1004</span>
                  <span className="font-mono text-[11.5px] text-[#55575C]">Apod. Rosa Torres</span>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 text-[#C97A10]"><Flame size={15} /><span className="text-[22px] font-bold">12</span></div>
                  <div className={`${perfilEtiqueta} mt-0.5 !text-[9.5px]`}>Días seguidos</div>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 text-[#1F9D55]"><CheckCircle2 size={15} /><span className="text-[22px] font-bold">16.8</span></div>
                  <div className={`${perfilEtiqueta} mt-0.5 !text-[9.5px]`}>Promedio</div>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 text-[#2563EB]"><Award size={15} /><span className="text-[22px] font-bold">3</span></div>
                  <div className={`${perfilEtiqueta} mt-0.5 !text-[9.5px]`}>Méritos</div>
                </div>
              </div>
            </div>
          </div>

          {/* Tarjeta digital */}
          <div className={`${perfilTarjeta} p-6`}>
            <div className="mb-4">
              <p className="text-[15px] font-bold tracking-tight">Mi tarjeta digital</p>
              <p className="mt-0.5 text-[12px] text-[#9A9CA3]">Preséntala en el lector si olvidaste tu tarjeta física</p>
            </div>
            <div className="relative overflow-hidden rounded-[16px] bg-[#17181A] p-5 text-white">
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#E02D2D]/20" />
              <div className="absolute -bottom-14 -right-2 h-32 w-32 rounded-full bg-[#E02D2D]/10" />
              <div className="relative flex items-start justify-between">
                <div className="flex items-center gap-2">
                  <Logo className="h-5 w-5" />
                  <span className="text-[14px] font-bold">Willay</span>
                </div>
                <Wifi size={17} className="rotate-90 opacity-80" />
              </div>
              <div className="relative mt-5 flex items-end justify-between gap-4">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/50">Usuario</div>
                  <div className="mt-0.5 text-[15px] font-semibold">Camila Torres</div>
                  <div className="mt-2 font-mono text-[11px] text-white/70">4° "B" · A-1004</div>
                  <div className="mt-3 font-mono text-[13px] font-semibold tracking-wider">9A41C07E</div>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <div className="h-[108px] w-[108px] overflow-hidden rounded-[8px] border border-[#E9EAEC] bg-white p-1.5">
                    <QrExample />
                  </div>
                  <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-white/50">Se renueva en {segundos}s</span>
                </div>
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between">
              <p className="text-[11.5px] text-[#9A9CA3]">Institución Piloto · válida 2026</p>
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-1.5 whitespace-nowrap text-[12px] font-semibold text-[#E02D2D]"><QrCode size={13} /> Mostrar</span>
                <span className="flex items-center gap-1.5 whitespace-nowrap text-[12px] font-semibold text-[#E02D2D]"><Download size={13} /> Descargar QR</span>
              </div>
            </div>
          </div>

          {/* Mi asistencia */}
          <div className={`${perfilTarjeta} p-6`}>
            <p className="mb-4 text-[15px] font-bold tracking-tight">Mi asistencia · Mayo</p>
            <div className="flex gap-8">
              <div><div className={perfilEtiqueta}>Asistí</div><div className="text-[24px] font-bold text-[#1F9D55]">16</div></div>
              <div><div className={perfilEtiqueta}>Tardanzas</div><div className="text-[24px] font-bold text-[#C97A10]">2</div></div>
              <div><div className={perfilEtiqueta}>Faltas</div><div className="text-[24px] font-bold">1</div></div>
            </div>
            <div className="mt-4 flex gap-1">
              {perfilDias.map((estado, i) => (
                <span key={i} className={`h-2 flex-1 rounded-full ${perfilColorDia[estado]}`} />
              ))}
            </div>
            <p className="mt-2 text-[11.5px] text-[#9A9CA3]">Cada barra es un día de clases del mes (lunes a viernes)</p>
          </div>

          {/* Mi conducta */}
          <div className={`${perfilTarjeta} p-6`}>
            <p className="mb-4 text-[15px] font-bold tracking-tight">Mi conducta</p>
            <div className="flex items-start gap-3">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#E8F6EE] text-[#1F9D55]"><Award size={14} /></span>
              <div>
                <p className="text-[13px] font-semibold">Mérito · Participación</p>
                <p className="mt-0.5 text-[12px] text-[#55575C]">Explicó el experimento de ciencias a sus compañeros</p>
                <span className="mt-1 block font-mono text-[10.5px] text-[#55575C]">2026-05-12 · Prof. Rojas</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// Escáner de documentos tal cual la app (pages/escaner del sistema: CamaraEscaner.tsx, Revisar.tsx y Texto.tsx), con las
// mismas medidas, colores y textos. Alguien escanea una carta: la cámara encuentra la hoja (borde rojo y luego verde mientras
// se llena el anillo del botón), toma la foto sola, en Revisar la hoja ya sale derecha y en Texto se lee lo escrito para
// copiarlo. Se dibuja a 360 px de ancho y se reduce para que entre en el teléfono, igual que las otras pantallas. La carta y
// sus datos son inventados.
const DOC_ANCHO = 360
/** Alto de la imagen de la cámara: un video 3:4 que entra entero (con franjas negras arriba y abajo, como en la app). */
const DOC_VIDEO_ALTO = 480
/** La carta de ejemplo se dibuja como una A4 al doble de sus milímetros (así las letras chicas no se desarman al reducirla) y se agranda o achica donde haga falta. */
const HOJA_W = 420
const HOJA_H = 594
/** Pasos de la escena (índices de docPasos). */
const P = { encontrada: 1, fijada: 2, capturando: 3, tomada: 4, tocaListo: 5, revisar: 6, tocaTexto: 7, texto: 8, leida: 9, seleccion: 10, tocaCopiar: 11, copiado: 12 }
/** Cuándo empieza cada paso (ms). Al terminar el ciclo vuelve a empezar */
const docPasos = [0, 650, 950, 1950, 2250, 3000, 3300, 4300, 4600, 5600, 6500, 7400, 7550]
const DOC_CICLO_MS = 8800

/** Esquinas de la hoja en la imagen de la cámara (arriba a la izquierda y en el sentido del reloj): se ve en perspectiva. */
const docEsquinas: [number, number][] = [
  [58, 72],
  [294, 60],
  [326, 410],
  [30, 420],
]

/** matrix3d que lleva un rectángulo de w x h a cuatro esquinas cualesquiera (la hoja vista de costado por la cámara). */
function docPerspectiva(w: number, h: number, [[x0, y0], [x1, y1], [x2, y2], [x3, y3]]: [number, number][]) {
  const dx1 = x1 - x2, dx2 = x3 - x2, dx3 = x0 - x1 + x2 - x3
  const dy1 = y1 - y2, dy2 = y3 - y2, dy3 = y0 - y1 + y2 - y3
  const den = dx1 * dy2 - dx2 * dy1
  const g = (dx3 * dy2 - dx2 * dy3) / den
  const k = (dx1 * dy3 - dx3 * dy1) / den
  const a = x1 - x0 + g * x1, b = x3 - x0 + k * x3
  const d = y1 - y0 + g * y1, e = y3 - y0 + k * y3
  return `matrix3d(${[a / w, d / w, 0, g / w, b / h, e / h, 0, k / h, 0, 0, 1, 0, x0, y0, 0, 1].join(',')})`
}
const docMatriz = docPerspectiva(HOJA_W, HOJA_H, docEsquinas)

/** La mesa de madera donde está la hoja (fuera de foco, como en una foto de celular). */
const docMesa =
  'radial-gradient(ellipse 70% 50% at 35% 20%, rgba(255,236,210,0.28), transparent 70%), repeating-linear-gradient(96deg, rgba(0,0,0,0.07) 0 2px, transparent 2px 9px, rgba(255,255,255,0.04) 9px 12px, transparent 12px 19px), linear-gradient(165deg, #8E6B4D 0%, #6E5038 60%, #553C2A 100%)'

/** La carta, renglón por renglón tal como la lee el lector de texto de la app (cada renglón se marca un instante al leerse). */
const docRenglones: { t: string; c?: string }[] = [
  { t: 'Lima, 12 de mayo de 2026', c: 'ml-auto' },
  { t: 'JUSTIFICACIÓN DE INASISTENCIA', c: 'mx-auto mt-[26px] text-[16.4px] font-bold' },
  { t: 'Señora directora', c: 'mt-[26px]' },
  { t: 'Institución Piloto' },
  { t: 'Presente', c: 'mt-[16px]' },
  { t: 'Por medio de la presente justifico la inasistencia', c: 'mt-[20px]' },
  { t: 'de mi hija Camila Torres, de 4° B, el día lunes' },
  { t: '11 de mayo, por una cita médica programada' },
  { t: 'con anticipación' },
  { t: 'Adjunto la constancia de atención y quedo atenta', c: 'mt-[14px]' },
  { t: 'a cualquier consulta' },
  { t: 'Atentamente', c: 'mt-[24px]' },
  { t: 'Rosa Torres', c: 'border-t-2 border-[#55575C] pr-[44px] pt-[4px]' },
  { t: 'Madre de familia' },
]
/** Renglones que se ven seleccionados (cuando la persona mantiene presionado el texto). */
const docSeleccion = [6, 7]
/** Antes de este renglón va la firma. */
const DOC_FIRMA = 12

function DocHoja({ marcar = false, seleccion = false }: { marcar?: boolean; seleccion?: boolean }) {
  return (
    <div
      className="relative flex flex-col bg-white px-[38px] pt-[48px] text-[12.4px] leading-[1.6] text-[#26272B]"
      style={{ width: HOJA_W, height: HOJA_H, fontFamily: 'Arial, Helvetica, sans-serif' }}
    >
      {docRenglones.map(({ t, c = '' }, i) => (
        <div key={t} className="contents">
          {i === DOC_FIRMA && (
            <svg viewBox="0 0 80 26" className="mt-[8px] h-[52px] w-[160px]" aria-hidden="true">
              <path
                d="M4 19 C 9 5, 15 3, 14 13 S 21 23, 27 11 S 35 2, 38 12 S 45 21, 51 9 C 55 2, 59 15, 65 12 L 76 8"
                fill="none"
                stroke="#1D3A8A"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
            </svg>
          )}
          <div
            className={`w-fit whitespace-nowrap rounded-[2px] ${c} ${marcar ? 'doc-renglon' : ''} ${seleccion && docSeleccion.includes(i) ? 'bg-[rgba(29,78,216,0.32)]' : ''}`}
            style={marcar ? { animationDelay: `${i * 18}ms` } : undefined}
          >
            {t}
          </div>
        </div>
      ))}
    </div>
  )
}

/** La página chiquita que llena una miniatura (como object-cover: se ve el centro de la hoja). */
function HojaMini({ ancho, alto, filtro }: { ancho: number; alto: number; filtro?: string }) {
  const s = Math.max(ancho / HOJA_W, alto / HOJA_H)
  return (
    <span className="absolute inset-0 overflow-hidden" style={filtro ? { filter: filtro } : undefined}>
      <span className="absolute left-1/2 top-1/2 block origin-top-left" style={{ transform: `scale(${s}) translate(-50%, -50%)` }}>
        <DocHoja />
      </span>
    </span>
  )
}

/** La página entera, centrada en su espacio y con el margen que deja la app alrededor. */
function DocPagina({ area, margenX, margenY, children }: { area: { w: number; h: number }; margenX: number; margenY: number; children: (s: number) => ReactNode }) {
  const s = Math.min((area.w - 2 * margenX) / HOJA_W, (area.h - 2 * margenY) / HOJA_H)
  if (!(s > 0)) return null
  const w = HOJA_W * s, h = HOJA_H * s
  return (
    <div
      className="absolute overflow-hidden rounded-[3px] bg-white shadow-[0_2px_6px_rgba(0,0,0,.08),0_14px_36px_rgba(0,0,0,.16)]"
      style={{ left: (area.w - w) / 2, top: (area.h - h) / 2, width: w, height: h }}
    >
      {children(s)}
    </div>
  )
}

/** Tamaño de un elemento (sin la escala del teléfono, que es un transform), al día si cambia. */
function useTamano<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [tamano, setTamano] = useState({ w: 0, h: 0 })
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const medir = () => setTamano({ w: el.clientWidth, h: el.clientHeight })
    medir()
    const observer = new ResizeObserver(medir)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
  return [ref, tamano] as const
}

/** El dedo que toca la pantalla (como "Mostrar toques" de Android), para que se entienda qué se tocó. */
function DocToque({ claro = false }: { claro?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`doc-toque pointer-events-none absolute left-1/2 top-1/2 -ml-[22px] -mt-[22px] h-11 w-11 rounded-full ring-2 ${claro ? 'bg-white/45 ring-white/70' : 'bg-[#17181A]/15 ring-[#17181A]/10'}`}
    />
  )
}

function DocCamara({ paso, alto, quieto }: { paso: number; alto: number; quieto: boolean }) {
  const borde = paso >= P.encontrada
  const fijado = quieto || (paso >= P.fijada && paso < P.tomada)
  const progreso = quieto ? 0.7 : fijado ? 1 : 0
  const capturando = paso === P.capturando
  const paginas = paso >= P.tomada ? 1 : 0
  const pista = capturando ? 'Capturando, no te muevas' : paginas ? `Página ${paginas} lista` : borde ? 'No te muevas' : 'Buscando el documento'
  const color = fijado ? '#1F9D55' : '#E02D2D'
  const R = 41
  const C = 2 * Math.PI * R

  return (
    <div className="absolute inset-0 overflow-hidden bg-black text-white">
      {/* Lo que ve la cámara: la mesa y la hoja en perspectiva, con el borde encontrado encima */}
      <div className="absolute inset-x-0 overflow-hidden" style={{ top: Math.round((alto - DOC_VIDEO_ALTO) / 2), height: DOC_VIDEO_ALTO }}>
        <div className="absolute inset-0 blur-[1px]" style={{ background: docMesa }} />
        <div className={`absolute inset-0 ${quieto ? '' : 'doc-acomoda'}`}>
          <div className="absolute left-0 top-0 origin-top-left shadow-[0_20px_48px_rgba(0,0,0,0.4)]" style={{ transform: docMatriz }}>
            <DocHoja />
            <span className="absolute inset-0" style={{ background: 'linear-gradient(165deg, transparent 35%, rgba(60,40,20,0.18))' }} />
          </div>
          <svg
            viewBox={`0 0 ${DOC_ANCHO} ${DOC_VIDEO_ALTO}`}
            className="absolute inset-0 h-full w-full transition-opacity duration-200"
            style={{ opacity: borde ? 1 : 0 }}
            aria-hidden="true"
          >
            <polygon
              points={docEsquinas.map((p) => p.join(',')).join(' ')}
              strokeWidth={3}
              strokeLinejoin="round"
              style={{ fill: fijado ? 'rgba(31,157,85,0.2)' : 'rgba(224,45,45,0.15)', stroke: color, transition: 'fill 200ms, stroke 200ms' }}
            />
            {docEsquinas.map(([x, y]) => (
              <circle key={`${x}-${y}`} cx={x} cy={y} r={7} stroke="#fff" strokeWidth={2.5} style={{ fill: color, transition: 'fill 200ms' }} />
            ))}
          </svg>
        </div>
      </div>

      {/* Destello al tomar la foto */}
      {paso === P.tomada && <span aria-hidden="true" className="doc-destello absolute inset-0 bg-white" />}

      {/* Barra de arriba: cerrar, foto automática, linterna y el aviso */}
      <div className="absolute inset-x-0 top-0 bg-gradient-to-b from-black/60 to-transparent">
        <div className="flex h-16 items-center gap-2 px-3">
          <span className="grid h-11 w-11 place-items-center rounded-full bg-black/35 backdrop-blur-sm">
            <X size={22} />
          </span>
          <span className="flex-1" />
          <span className="inline-flex h-11 items-center gap-2 rounded-full bg-black/35 pl-3 pr-3.5 text-[13px] font-semibold backdrop-blur-sm">
            <span className="relative h-[18px] w-8 rounded-full bg-[#E02D2D]">
              <span className="absolute left-[16px] top-[2px] h-[14px] w-[14px] rounded-full bg-white" />
            </span>
            Automático
          </span>
          <span className="grid h-11 w-11 place-items-center rounded-full bg-black/35 backdrop-blur-sm">
            <FlashlightOff size={20} />
          </span>
        </div>
        <div className="flex justify-center px-6">
          <p className="rounded-full bg-black/55 px-4 py-2 text-center text-[13.5px] font-semibold backdrop-blur-sm">
            <span key={pista} className="doc-aparece inline-block">
              {pista}
            </span>
          </p>
        </div>
      </div>

      {/* Barra de abajo: galería, botón de la foto (el anillo verde se llena mientras la hoja está quieta) y listo */}
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent pb-5 pt-12">
        <div className="grid grid-cols-3 items-center px-6">
          <div className="flex justify-start">
            <span className="flex flex-col items-center gap-1.5 text-[11.5px] font-semibold">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-black/40 backdrop-blur-sm">
                <Images size={22} />
              </span>
              Galería
            </span>
          </div>
          <div className="flex justify-center">
            <span className="relative grid h-[92px] w-[92px] place-items-center rounded-full">
              <svg viewBox="0 0 92 92" className="absolute inset-0 -rotate-90" aria-hidden="true">
                <circle cx="46" cy="46" r={R} fill="none" stroke="white" strokeOpacity={0.9} strokeWidth={4} />
                <circle
                  cx="46"
                  cy="46"
                  r={R}
                  fill="none"
                  stroke="#1F9D55"
                  strokeWidth={5}
                  strokeLinecap="round"
                  strokeDasharray={C}
                  strokeDashoffset={C * (1 - progreso)}
                  style={{ transition: progreso === 0 ? 'none' : 'stroke-dashoffset 1000ms linear' }}
                />
              </svg>
              <span className="grid h-[70px] w-[70px] place-items-center rounded-full bg-white">
                {capturando && <Loader2 size={26} className="animate-spin text-[#17181A]" />}
              </span>
            </span>
          </div>
          <div className="flex justify-end">
            {paginas > 0 && (
              <span className="flex flex-col items-center gap-1.5 text-[11.5px] font-semibold">
                <span className="relative h-12 w-12">
                  <span className="doc-pop absolute inset-0 overflow-hidden rounded-[10px] border-2 border-white bg-white/20">
                    <HojaMini ancho={44} alto={44} />
                  </span>
                  <span className="absolute -right-2 -top-2 grid h-[22px] min-w-[22px] place-items-center rounded-full bg-[#E02D2D] px-1 text-[11.5px] font-bold tabular-nums text-white">
                    {paginas}
                  </span>
                  {paso === P.tocaListo && <DocToque claro />}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Check size={13} strokeWidth={3} /> Listo
                </span>
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

const docFiltros = [
  { id: 'original', nombre: 'Original', filtro: 'sepia(0.35) brightness(0.88) contrast(0.92)' },
  { id: 'mejorado', nombre: 'Mejorado' },
  { id: 'byn', nombre: 'Blanco y negro', filtro: 'grayscale(1) contrast(1.6)' },
]
const docHerramientas = [
  { icono: Crop, nombre: 'Recortar' },
  { icono: RotateCw, nombre: 'Girar' },
  { icono: SlidersHorizontal, nombre: 'Ajustar' },
  { icono: Signature, nombre: 'Firmar' },
  { icono: ScanText, nombre: 'Texto' },
  { icono: LayoutGrid, nombre: 'Ordenar' },
]

function DocRevisar({ paso }: { paso: number }) {
  const [areaRef, area] = useTamano<HTMLDivElement>()
  const tocaTexto = paso === P.tocaTexto

  return (
    <div className="doc-aparece absolute inset-0 flex flex-col bg-[#FAFAFB]">
      {/* Barra de arriba */}
      <div className="border-b border-[#E9EAEC] bg-white">
        <div className="flex h-14 items-center gap-2 px-3">
          <span className="grid h-10 w-10 place-items-center rounded-[10px] text-[#55575C]">
            <ChevronLeft size={22} />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[15px] font-bold leading-tight">Revisar</p>
            <p className="text-[12px] tabular-nums text-[#9A9CA3]">Página 1 de 1</p>
          </div>
          <span className="grid h-10 w-10 place-items-center rounded-full text-[#55575C]">
            <Trash2 size={20} strokeWidth={1.8} />
          </span>
          <span className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#E02D2D] pl-3.5 pr-4 text-[13.5px] font-semibold text-white shadow-[0_4px_14px_rgba(224,45,45,.3)]">
            <Check size={17} strokeWidth={2.6} /> Guardar
          </span>
        </div>
      </div>

      {/* La página, ya derecha */}
      <div ref={areaRef} className="relative min-h-0 flex-1 bg-gradient-to-b from-[#FAFAFB] to-[#E9EAEC]">
        <DocPagina area={area} margenX={24} margenY={20}>
          {(s) => (
            <div className="origin-top-left" style={{ transform: `scale(${s})` }}>
              <DocHoja />
            </div>
          )}
        </DocPagina>
      </div>

      {/* Filtros: la página chiquita con cada uno */}
      <div className="relative -mt-3 rounded-t-[20px] border-t border-[#E9EAEC] bg-white px-3 pt-3 shadow-[0_-6px_20px_rgba(0,0,0,.06)]">
        <div className="flex justify-center gap-4">
          {docFiltros.map((f) => {
            const activo = f.id === 'mejorado'
            return (
              <span key={f.id} className="flex min-w-[76px] flex-col items-center gap-1.5">
                <span
                  className={`relative block h-16 w-16 overflow-hidden rounded-[14px] border bg-[#FAFAFB] ${activo ? 'border-[#E02D2D] shadow-[0_0_0_2px_#E02D2D]' : 'border-[#E9EAEC]'}`}
                >
                  <HojaMini ancho={62} alto={62} filtro={f.filtro} />
                  {activo && (
                    <span className="absolute right-1 top-1 grid h-[18px] w-[18px] place-items-center rounded-full bg-[#E02D2D] text-white shadow">
                      <Check size={11} strokeWidth={3.2} />
                    </span>
                  )}
                </span>
                <span className={`whitespace-nowrap text-center text-[12px] font-semibold leading-tight ${activo ? 'text-[#E02D2D]' : 'text-[#55575C]'}`}>
                  {f.nombre}
                </span>
              </span>
            )
          })}
        </div>
        <div className="h-8" />
      </div>

      {/* Miniaturas y agregar más páginas */}
      <div className="bg-white px-3 pb-2">
        <div className="flex gap-2 py-1">
          <span className="relative h-14 w-11 shrink-0 overflow-hidden rounded-[8px] border-2 border-[#E02D2D] bg-[#FAFAFB]">
            <HojaMini ancho={40} alto={52} />
            <span className="absolute inset-x-0 bottom-0 bg-black/45 text-center text-[10px] font-bold tabular-nums text-white">1</span>
          </span>
          <span className="grid h-14 w-11 shrink-0 place-items-center rounded-[8px] border-2 border-dashed border-[#D9DADD] text-[#55575C]">
            <Plus size={20} strokeWidth={2} />
          </span>
        </div>
      </div>

      {/* Herramientas de la página (Ordenar se apaga con una sola página) */}
      <div className="border-t border-[#E9EAEC] bg-white">
        <div className="flex justify-around px-1">
          {docHerramientas.map(({ icono: Icono, nombre }) => {
            const tocada = tocaTexto && nombre === 'Texto'
            return (
              <span
                key={nombre}
                className={`flex h-[68px] min-w-[58px] flex-col items-center justify-center gap-1 text-[11.5px] font-semibold text-[#55575C] ${nombre === 'Ordenar' ? 'opacity-40' : ''}`}
              >
                <span className={`relative grid h-9 w-11 place-items-center rounded-full transition-colors duration-150 ${tocada ? 'bg-[#FAFAFB] text-[#E02D2D]' : ''}`}>
                  <Icono size={22} strokeWidth={1.8} />
                  {tocada && <DocToque />}
                </span>
                {nombre}
              </span>
            )
          })}
        </div>
      </div>
    </div>
  )
}

function DocTexto({ paso }: { paso: number }) {
  const [areaRef, area] = useTamano<HTMLDivElement>()
  const leyendo = paso === P.texto
  const leida = paso >= P.leida

  return (
    <div className="doc-aparece absolute inset-0 flex flex-col bg-[#FAFAFB]">
      {/* Barra de arriba con Copiar todo y, ya leído el texto, cómo verlo */}
      <div className="border-b border-[#E9EAEC] bg-white">
        <div className="flex h-14 items-center gap-2 px-3">
          <span className="grid h-10 w-10 place-items-center rounded-[10px] text-[#55575C]">
            <ChevronLeft size={22} />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[15px] font-bold leading-tight">Texto</p>
            <p className="text-[12px] text-[#9A9CA3]">De tu escaneo</p>
          </div>
          <span
            className={`relative inline-flex h-10 items-center gap-1.5 rounded-full bg-[#E02D2D] pl-3.5 pr-4 text-[13.5px] font-semibold text-white ${leida ? 'shadow-[0_4px_14px_rgba(224,45,45,.3)]' : 'opacity-45'}`}
          >
            <Copy size={16} strokeWidth={2.2} /> Copiar todo
            {paso >= P.tocaCopiar && <DocToque />}
          </span>
        </div>
        {leida && (
          <div className="doc-aparece px-4 pb-3">
            <div className="grid grid-cols-2 rounded-full bg-[#FAFAFB] p-1">
              <span className="grid h-9 place-items-center rounded-full bg-white text-[13px] font-semibold shadow-[0_1px_4px_rgba(0,0,0,.12)]">En la página</span>
              <span className="grid h-9 place-items-center rounded-full text-[13px] font-semibold text-[#55575C]">Solo el texto</span>
            </div>
          </div>
        )}
      </div>

      {/* La página: mientras se lee pasa una franja; luego cada renglón se marca un instante y queda listo para copiar */}
      <div ref={areaRef} className="relative min-h-0 flex-1">
        <DocPagina area={area} margenX={16} margenY={16}>
          {(s) => (
            <>
              <div className={`origin-top-left transition-opacity duration-300 ${leyendo ? 'opacity-60' : ''}`} style={{ transform: `scale(${s})` }}>
                <DocHoja marcar={leida} seleccion={paso === P.seleccion} />
              </div>
              {leyendo && (
                <span aria-hidden="true" className="absolute inset-0 overflow-hidden">
                  <span className="doc-lee absolute inset-0" />
                </span>
              )}
            </>
          )}
        </DocPagina>
      </div>

      <div className="flex h-14 items-center gap-3 border-t border-[#E9EAEC] bg-white px-4">
        {leyendo ? (
          <p className="inline-flex flex-1 items-center gap-2 text-[13px] font-semibold text-[#55575C]">
            <Loader2 size={16} className="animate-spin text-[#E02D2D]" /> Leyendo el texto
          </p>
        ) : (
          <p className="flex-1 text-[12.5px] leading-snug text-[#55575C]">
            Mantén presionado el texto para copiarlo
            <span className="block text-[#9A9CA3]">Acerca con dos dedos</span>
          </p>
        )}
        <span className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#E9EAEC] px-3 text-[12.5px] font-semibold text-[#55575C]">
          <ZoomIn size={16} /> Acercar
        </span>
      </div>

      {/* Aviso de la app (abajo a la derecha, encima de la barra, como en el sistema) */}
      {paso >= P.copiado && (
        <div className="doc-aviso absolute bottom-5 right-5 flex w-[320px] items-start gap-2.5 rounded-[12px] border border-[#2563EB]/30 bg-white px-4 py-3 shadow-lg">
          <Info size={16} className="mt-0.5 shrink-0 text-[#2563EB]" />
          <p className="flex-1 text-[12.5px] leading-snug text-[#55575C]">Texto copiado</p>
          <span className="grid h-5 w-5 shrink-0 place-items-center rounded-md text-[#9A9CA3]">
            <X size={13} />
          </span>
        </div>
      )}
    </div>
  )
}

type ScreenProps = { alOscuro?: (oscuro: boolean) => void }

function DocScreen({ alOscuro }: ScreenProps) {
  const cajaRef = useRef<HTMLDivElement>(null)
  const [medida, setMedida] = useState({ escala: 262 / DOC_ANCHO, alto: 740 })
  // Con "reducir movimiento" queda quieta en la cámara, con la hoja encontrada
  const [quieto] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [paso, setPaso] = useState(quieto ? P.fijada : 0)

  useLayoutEffect(() => {
    const caja = cajaRef.current
    if (!caja) return
    const medir = () => {
      const escala = caja.clientWidth / DOC_ANCHO
      if (escala > 0) setMedida({ escala, alto: caja.clientHeight / escala })
    }
    medir()
    const observer = new ResizeObserver(medir)
    observer.observe(caja)
    return () => observer.disconnect()
  }, [])

  // Cámara, revisar y texto, uno tras otro, y vuelve a empezar
  useEffect(() => {
    if (quieto) return
    const activos: number[] = []
    const vuelta = () => {
      docPasos.forEach((ms, i) => activos.push(window.setTimeout(() => setPaso(i), ms)))
      activos.push(window.setTimeout(vuelta, DOC_CICLO_MS))
    }
    vuelta()
    return () => activos.forEach((id) => window.clearTimeout(id))
  }, [quieto])

  // La cámara es negra de borde a borde: la barra de estado del teléfono también
  const camara = paso < P.revisar
  useEffect(() => {
    alOscuro?.(camara)
  }, [camara, alOscuro])
  useEffect(() => () => alOscuro?.(false), [alOscuro])

  return (
    <div ref={cajaRef} className="h-full w-full overflow-hidden">
      <div
        className="relative origin-top-left select-none text-[13.5px] leading-normal text-[#17181A]"
        style={{ width: DOC_ANCHO, height: medida.alto, transform: `scale(${medida.escala})` }}
      >
        {camara ? (
          <DocCamara paso={paso} alto={medida.alto} quieto={quieto} />
        ) : paso < P.texto ? (
          <DocRevisar paso={paso} />
        ) : (
          <DocTexto paso={paso} />
        )}
      </div>
    </div>
  )
}

// Comunicados tal cual la app (pages/comunicacion/Comunicados.tsx, como los ve quien los recibe): título con cuántos hay
// publicados, filtros Todos y Sin leer, y cada comunicado con su fecha grande, a quién va y quién lo publicó. Se dibuja a
// 328 px como "Mi perfil". Llega uno nuevo: primero la notificación del celular (con el título y el texto del comunicado,
// como la manda el servidor) y luego aparece arriba de la lista, marcado como no leído. Todo es de ejemplo.
const COM_ANCHO = 328
const COM_MS = 6000
/** Cuándo llega la notificación y cuándo aparece el comunicado en la lista (ms); la notificación dura lo que .com-push. */
const COM_PUSH_MS = 700
const COM_PUSH_DURA_MS = 2400
const COM_LLEGA_MS = 2600

type Comunicado = { titulo: string; cuerpo: string; dia: string; publico: { icono: typeof Globe; texto: string }; autor: string }
const comNuevo: Comunicado = {
  titulo: 'Feria de ciencias este viernes',
  cuerpo: 'Cada aula presentará su proyecto en el patio desde las 9 de la mañana, las familias están invitadas',
  dia: '13',
  publico: { icono: Globe, texto: 'Toda la comunidad' },
  autor: 'Ana Salazar',
}
const comAntes: Comunicado[] = [
  {
    titulo: 'Horario especial por el Día de la Madre',
    cuerpo: 'El viernes 8 la salida será a las 12:30 para preparar la actuación del sábado',
    dia: '07',
    publico: { icono: Globe, texto: 'Toda la comunidad' },
    autor: 'Ana Salazar',
  },
  {
    titulo: 'Materiales para el taller de arte',
    cuerpo: 'Para el lunes traer témperas, pinceles y un cuaderno de dibujo',
    dia: '06',
    publico: { icono: GraduationCap, texto: 'Estudiantes · 4° B' },
    autor: 'Luis Rojas',
  },
]

/** La imagen del comunicado nuevo: un afiche que subió la institución (de ejemplo). */
function ComAfiche() {
  return (
    <div
      className="relative aspect-[16/9] w-full overflow-hidden rounded-[12px] border border-[#E9EAEC]"
      style={{ background: 'linear-gradient(135deg, #0F766E 0%, #155E75 55%, #1E3A8A 100%)' }}
    >
      <span className="absolute -right-8 -top-10 h-36 w-36 rounded-full bg-white/10" />
      <span className="absolute -bottom-12 left-20 h-28 w-28 rounded-full bg-white/[0.07]" />
      <FlaskConical className="absolute right-7 top-5 h-12 w-12 rotate-12 text-[#FDE68A]" strokeWidth={1.6} />
      <Microscope className="absolute bottom-5 right-6 h-11 w-11 text-white/85" strokeWidth={1.5} />
      <Atom className="absolute bottom-8 right-[88px] h-9 w-9 text-white/55" strokeWidth={1.4} />
      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-white">
        <p className="text-[9.5px] font-bold uppercase tracking-[0.2em] text-[#FDE68A]">Institución Piloto</p>
        <p className="mt-1 text-[25px] font-extrabold leading-[1.02] tracking-tight">
          FERIA DE
          <br />
          CIENCIAS
        </p>
        <p className="mt-2 inline-block rounded-full bg-white/15 px-2.5 py-1 text-[10.5px] font-semibold">Viernes 15 · 9:00 · Patio</p>
      </div>
    </div>
  )
}

function ComTarjeta({ c, nuevo = false, imagen = false }: { c: Comunicado; nuevo?: boolean; imagen?: boolean }) {
  const Publico = c.publico.icono
  return (
    <article className={`rounded-[14px] border border-[#E9EAEC] bg-white p-5 ${imagen ? 'flex flex-col gap-4' : ''}`}>
      {imagen && <ComAfiche />}
      <div className="flex min-w-0 flex-1 items-start gap-4">
        {/* La fecha como texto negro: día grande y mes chico */}
        <span className="flex h-11 w-10 shrink-0 flex-col items-center justify-center leading-none text-[#17181A]">
          <span className="text-[24px] font-bold tracking-tight">{c.dia}</span>
          <span className="mt-1 text-[9.5px] font-semibold uppercase tracking-[.12em] text-[#9A9CA3]">may</span>
        </span>
        <div className="min-w-0 flex-1">
          <span className="flex items-center gap-2">
            {nuevo && <span className="h-2 w-2 shrink-0 rounded-full bg-[#E02D2D]" />}
            <span className={`text-[14px] tracking-tight ${nuevo ? 'font-bold' : 'font-semibold'}`}>{c.titulo}</span>
          </span>
          <span className="mt-1.5 line-clamp-2 text-[12.5px] text-[#55575C]">{c.cuerpo}</span>
          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[11.5px] text-[#9A9CA3]">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E9EAEC] bg-[#FAFAFB] px-2.5 py-1 text-[11px] font-semibold text-[#55575C]">
              <Publico size={12} />
              {c.publico.texto}
            </span>
            <span>
              {c.autor} · {c.dia} may 2026
            </span>
          </div>
        </div>
      </div>
    </article>
  )
}

function ComunicadosScreen() {
  const cajaRef = useRef<HTMLDivElement>(null)
  const [escala, setEscala] = useState(230 / COM_ANCHO)
  // Con "reducir movimiento" se ve la lista ya con el comunicado nuevo, sin la notificación
  const [quieto] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [push, setPush] = useState(false)
  const [llego, setLlego] = useState(quieto)

  useLayoutEffect(() => {
    const caja = cajaRef.current
    if (!caja) return
    const medir = () => setEscala(caja.clientWidth / COM_ANCHO)
    medir()
    const observer = new ResizeObserver(medir)
    observer.observe(caja)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (quieto) return
    const ids = [
      window.setTimeout(() => setPush(true), COM_PUSH_MS),
      window.setTimeout(() => setLlego(true), COM_LLEGA_MS),
      window.setTimeout(() => setPush(false), COM_PUSH_MS + COM_PUSH_DURA_MS),
    ]
    return () => ids.forEach((id) => window.clearTimeout(id))
  }, [quieto])

  return (
    <div ref={cajaRef} className="h-full w-full overflow-hidden">
      <div
        className="relative origin-top-left text-[13.5px] leading-normal text-[#17181A]"
        style={{ width: COM_ANCHO, transform: `scale(${escala})` }}
      >
        {/* La notificación del celular, con el título y el texto del comunicado */}
        {push && (
          <div className="com-push absolute inset-x-0 top-0 z-20 rounded-[20px] bg-white/95 p-3.5 shadow-[0_12px_30px_rgba(0,0,0,0.18)] ring-1 ring-black/5">
            <div className="flex items-center gap-2 text-[11.5px] text-[#55575C]">
              <span className="grid h-5 w-5 place-items-center rounded-full bg-[#E02D2D]">
                <Logo className="h-3 w-3 [&_circle]:fill-white" />
              </span>
              Willay · ahora
            </div>
            <p className="mt-1.5 text-[13.5px] font-bold">{comNuevo.titulo}</p>
            <p className="mt-0.5 line-clamp-2 text-[12.5px] leading-snug text-[#55575C]">{comNuevo.cuerpo}</p>
          </div>
        )}

        <div className="pb-4">
          <p className="text-[22px] font-bold tracking-tight">Comunicados</p>
          <p className="mt-0.5 text-[12.5px] text-[#9A9CA3]">{llego ? 3 : 2} publicados</p>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="rounded-full bg-[#17181A] px-3.5 py-1.5 text-[12px] font-medium text-white">Todos</span>
          <span className="rounded-full border border-[#E9EAEC] bg-white px-3.5 py-1.5 text-[12px] font-medium text-[#55575C]">Sin leer</span>
        </div>
        <div className="mt-4">
          {/* El nuevo se abre lugar arriba de la lista (las demás bajan suave) */}
          <div className="grid transition-[grid-template-rows] duration-500 ease-out" style={{ gridTemplateRows: llego ? '1fr' : '0fr' }}>
            <div className="min-h-0 overflow-hidden">
              <div className={`pb-3 transition-opacity duration-500 ${llego ? 'opacity-100' : 'opacity-0'}`}>
                <ComTarjeta c={comNuevo} nuevo imagen />
              </div>
            </div>
          </div>
          <div className="space-y-3">
            {comAntes.map((c) => (
              <ComTarjeta key={c.titulo} c={c} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

// Willay Academy tal cual la app (pages/academia/Academia.tsx en el celular): barra propia con Explorar y Mis cursos, la
// portada con la foto y "Aprende hoy, crea tu futuro", el buscador, las categorías y las tarjetas de los cursos (en la app
// no se muestra el precio: regla de Google Play). Se dibuja a 360 px y se reduce. La página baja sola hasta los cursos,
// con la barra fija arriba como en la app, y la barra de avance del curso empezado se llena.
const ACAD_ANCHO = 360
const ACAD_MS = 6500
/** Cuándo empieza a bajar la página (ms). */
const ACAD_BAJA_MS = 1300

/** Íconos de Material Symbols Rounded (Google, Apache 2.0), los mismos que usa la Academia (pages/academia/iconos.tsx). */
const acadTrazos = {
  search: 'M380-320q-109 0-184.5-75.5T120-580q0-109 75.5-184.5T380-840q109 0 184.5 75.5T640-580q0 44-14 83t-38 69l224 224q11 11 11 28t-11 28q-11 11-28 11t-28-11L532-372q-30 24-69 38t-83 14Zm0-80q75 0 127.5-52.5T560-580q0-75-52.5-127.5T380-760q-75 0-127.5 52.5T200-580q0 75 52.5 127.5T380-400Z',
  arrow_forward: 'M647-440H200q-17 0-28.5-11.5T160-480q0-17 11.5-28.5T200-520h447L451-716q-12-12-11.5-28t12.5-28q12-11 28-11.5t28 11.5l264 264q6 6 8.5 13t2.5 15q0 8-2.5 15t-8.5 13L508-188q-11 11-27.5 11T452-188q-12-12-12-28.5t12-28.5l195-195Z',
  bar_chart: 'M680-160q-17 0-28.5-11.5T640-200v-200q0-17 11.5-28.5T680-440h80q17 0 28.5 11.5T800-400v200q0 17-11.5 28.5T760-160h-80Zm-240 0q-17 0-28.5-11.5T400-200v-560q0-17 11.5-28.5T440-800h80q17 0 28.5 11.5T560-760v560q0 17-11.5 28.5T520-160h-80Zm-240 0q-17 0-28.5-11.5T160-200v-360q0-17 11.5-28.5T200-600h80q17 0 28.5 11.5T320-560v360q0 17-11.5 28.5T280-160h-80Z',
  menu_book: 'M260-320q47 0 91.5 10.5T440-278v-394q-41-24-87-36t-93-12q-36 0-71.5 7T120-692v396q35-12 69.5-18t70.5-6Zm260 42q44-21 88.5-31.5T700-320q36 0 70.5 6t69.5 18v-396q-33-14-68.5-21t-71.5-7q-47 0-93 12t-87 36v394Zm-66.5 93.5Q441-188 430-194q-39-23-82-34.5T260-240q-42 0-82.5 11T100-198q-21 11-40.5-1T40-234v-482q0-11 5.5-21T62-752q46-24 96-36t102-12q58 0 113.5 15T480-740q51-30 106.5-45T700-800q52 0 102 12t96 36q11 5 16.5 15t5.5 21v482q0 23-19.5 35t-40.5 1q-37-20-77.5-31T700-240q-45 0-88 11.5T530-194q-11 6-23.5 9.5T480-181q-14 0-26.5-3.5ZM280-494Zm280-115q0-9 6.5-18.5T581-640q29-10 58-15t61-5q20 0 39.5 2.5T778-651q9 2 15.5 10t6.5 18q0 17-11 25t-28 4q-14-3-29.5-4.5T700-600q-26 0-51 5t-48 13q-18 7-29.5-1T560-609Zm0 220q0-9 6.5-18.5T581-420q29-10 58-15t61-5q20 0 39.5 2.5T778-431q9 2 15.5 10t6.5 18q0 17-11 25t-28 4q-14-3-29.5-4.5T700-380q-26 0-51 4.5T601-363q-18 7-29.5-.5T560-389Zm0-110q0-9 6.5-18.5T581-530q29-10 58-15t61-5q20 0 39.5 2.5T778-541q9 2 15.5 10t6.5 18q0 17-11 25t-28 4q-14-3-29.5-4.5T700-490q-26 0-51 5t-48 13q-18 7-29.5-1T560-499Z',
  checklist: 'm221-313 142-142q12-12 28-11.5t28 12.5q11 12 11 28t-11 28L250-228q-12 12-28 12t-28-12l-86-86q-11-11-11-28t11-28q11-11 28-11t28 11l57 57Zm0-320 142-142q12-12 28-11.5t28 12.5q11 12 11 28t-11 28L250-548q-12 12-28 12t-28-12l-86-86q-11-11-11-28t11-28q11-11 28-11t28 11l57 57Zm339 353q-17 0-28.5-11.5T520-320q0-17 11.5-28.5T560-360h280q17 0 28.5 11.5T880-320q0 17-11.5 28.5T840-280H560Zm0-320q-17 0-28.5-11.5T520-640q0-17 11.5-28.5T560-680h280q17 0 28.5 11.5T880-640q0 17-11.5 28.5T840-600H560Z',
  expand_more: 'M465-364.5q-7-2.5-13-8.5L268-557q-11-11-11-28t11-28q11-11 28-11t28 11l156 156 156-156q11-11 28-11t28 11q11 11 11 28t-11 28L508-373q-6 6-13 8.5t-15 2.5q-8 0-15-2.5Z',
  grid_view: 'M200-520q-33 0-56.5-23.5T120-600v-160q0-33 23.5-56.5T200-840h160q33 0 56.5 23.5T440-760v160q0 33-23.5 56.5T360-520H200Zm0 400q-33 0-56.5-23.5T120-200v-160q0-33 23.5-56.5T200-440h160q33 0 56.5 23.5T440-360v160q0 33-23.5 56.5T360-120H200Zm400-400q-33 0-56.5-23.5T520-600v-160q0-33 23.5-56.5T600-840h160q33 0 56.5 23.5T840-760v160q0 33-23.5 56.5T760-520H600Zm0 400q-33 0-56.5-23.5T520-200v-160q0-33 23.5-56.5T600-440h160q33 0 56.5 23.5T840-360v160q0 33-23.5 56.5T760-120H600ZM200-600h160v-160H200v160Zm400 0h160v-160H600v160Zm0 400h160v-160H600v160Zm-400 0h160v-160H200v160Zm400-400Zm0 240Zm-240 0Zm0-240Z',
  dark_mode: 'M480-120q-151 0-255.5-104.5T120-480q0-138 90-239.5T440-838q13-2 23 3.5t16 14.5q6 9 6.5 21t-7.5 23q-17 26-25.5 55t-8.5 61q0 90 63 153t153 63q31 0 61.5-9t54.5-25q11-7 22.5-6.5T819-479q10 5 15.5 15t3.5 24q-14 138-117.5 229T480-120Zm0-80q88 0 158-48.5T740-375q-20 5-40 8t-40 3q-123 0-209.5-86.5T364-660q0-20 3-40t8-40q-78 32-126.5 102T200-480q0 116 82 198t198 82Zm-10-270Z',
}

function IconoAcad({ nombre, size = 20, className }: { nombre: keyof typeof acadTrazos; size?: number; className?: string }) {
  return (
    <svg viewBox="0 -960 960 960" width={size} height={size} fill="currentColor" className={className} aria-hidden="true">
      <path d={acadTrazos[nombre]} />
    </svg>
  )
}

/** Los cursos del catálogo (pages/academia/catalogo.ts): mismos títulos, textos y totales. El de Excel ya empezado. */
const acadCursos = [
  {
    titulo: 'Ruta Excel Analista',
    descripcion: 'Aprende Excel desde cero hasta analista de datos: fórmulas, tablas dinámicas, Power Query y VBA, practicando con los datos reales de una tienda',
    nivel: 'De básico a experto',
    lecciones: 70,
    ejercicios: 310,
    dibujo: cursoExcel,
    fondo: '#14804a',
    avance: 35,
  },
  {
    titulo: 'Python para Backend',
    descripcion: 'Aprende a programar con Python desde cero hasta construir una API: escribes programas de verdad, se ejecutan en tu dispositivo y se corrigen solos',
    nivel: 'Desde cero',
    lecciones: 36,
    ejercicios: 221,
    dibujo: cursoPython,
    fondo: '#1f3a5f',
    muestra: 'Bloque 1 gratis',
  },
]

function AcadTarjeta({ curso, lleno }: { curso: (typeof acadCursos)[number]; lleno: boolean }) {
  return (
    <div className="flex flex-col overflow-hidden rounded-[14px] border border-[#E9EAEC] bg-white">
      <div className="relative h-[164px] overflow-hidden" style={{ backgroundColor: curso.fondo }}>
        <img src={curso.dibujo} alt="" width={380} height={164} draggable={false} decoding="async" className="h-full w-full object-cover" />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-[16.5px] font-bold tracking-tight">{curso.titulo}</p>
        <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-[#55575C]">{curso.descripcion}</p>
        <div className="mt-3.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[12px] text-[#55575C]">
          <span className="inline-flex items-center gap-1.5">
            <IconoAcad nombre="bar_chart" size={17} className="text-[#9A9CA3]" />
            {curso.nivel}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <IconoAcad nombre="menu_book" size={17} className="text-[#9A9CA3]" />
            {curso.lecciones} lecciones
          </span>
          <span className="inline-flex items-center gap-1.5">
            <IconoAcad nombre="checklist" size={17} className="text-[#9A9CA3]" />
            {curso.ejercicios} ejercicios
          </span>
        </div>
        {curso.muestra && (
          <span className="mt-2.5 self-start rounded-full bg-[#1F9D55]/10 px-2.5 py-1 text-[11px] font-semibold text-[#1F9D55]">{curso.muestra}</span>
        )}
        <div className="mt-auto pt-5">
          {curso.avance && (
            <div className="mb-3.5">
              <div className="mb-1.5 text-[11.5px] font-semibold text-[#55575C]">{curso.avance} % completado</div>
              <div className="h-1.5 overflow-hidden rounded-full bg-[#E9EAEC]">
                <div className="h-full rounded-full bg-[#E02D2D] transition-[width] duration-700" style={{ width: `${lleno ? curso.avance : 3}%` }} />
              </div>
            </div>
          )}
          <span className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#E02D2D]">
            {curso.avance ? 'Continuar curso' : 'Probar gratis'} <IconoAcad nombre="arrow_forward" size={17} />
          </span>
        </div>
      </div>
    </div>
  )
}

function AcademyScreen() {
  const cajaRef = useRef<HTMLDivElement>(null)
  const vistaRef = useRef<HTMLDivElement>(null)
  const paginaRef = useRef<HTMLDivElement>(null)
  const cursosRef = useRef<HTMLElement>(null)
  const [medida, setMedida] = useState({ escala: 262 / ACAD_ANCHO, alto: 740 })
  // Con "reducir movimiento" queda quieta en la portada, con la barra de avance ya llena
  const [quieto] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [bajar, setBajar] = useState(false)
  const [distancia, setDistancia] = useState(0)

  useLayoutEffect(() => {
    const caja = cajaRef.current
    if (!caja) return
    const medir = () => {
      const escala = caja.clientWidth / ACAD_ANCHO
      if (escala > 0) setMedida({ escala, alto: caja.clientHeight / escala })
    }
    medir()
    const observer = new ResizeObserver(medir)
    observer.observe(caja)
    return () => observer.disconnect()
  }, [])

  // Cuánto baja: hasta "Cursos disponibles", sin pasarse del final de la página
  useLayoutEffect(() => {
    const vista = vistaRef.current
    const pagina = paginaRef.current
    const cursos = cursosRef.current
    if (!vista || !pagina || !cursos) return
    setDistancia(Math.max(0, Math.min(cursos.offsetTop - 4, pagina.scrollHeight - vista.clientHeight)))
  }, [medida])

  useEffect(() => {
    if (quieto) return
    const id = window.setTimeout(() => setBajar(true), ACAD_BAJA_MS)
    return () => window.clearTimeout(id)
  }, [quieto])

  return (
    <div ref={cajaRef} className="h-full w-full overflow-hidden">
      <div
        className="flex origin-top-left select-none flex-col bg-[#FAFAFB] text-[13.5px] leading-normal text-[#17181A]"
        style={{ width: ACAD_ANCHO, height: medida.alto, transform: `scale(${medida.escala})` }}
      >
        {/* Barra de la Academia: logo, tema y cuenta; abajo, las pestañas (en el celular van en una segunda fila) */}
        <header className="relative z-10 border-b border-[#E9EAEC] bg-white/85 backdrop-blur-md">
          <div className="flex h-16 items-stretch gap-6 px-4">
            <span className="flex shrink-0 items-center gap-2.5">
              <Logo className="h-[26px] w-[26px]" />
              <span className="text-[17px] font-bold tracking-tight">
                Willay <span className="text-[#E02D2D]">Academy</span>
              </span>
            </span>
            <div className="ml-auto flex items-center gap-2">
              <span className="grid h-10 w-10 place-items-center rounded-[10px] border border-[#E9EAEC] bg-white text-[#55575C]">
                <IconoAcad nombre="dark_mode" size={19} />
              </span>
              <span className="flex items-center gap-2 rounded-full py-1 pl-1 pr-2">
                <span className={`grid h-9 w-9 place-items-center rounded-full text-[11.5px] font-semibold ${escColor('Camila Torres')}`}>
                  {escIniciales('Camila Torres')}
                </span>
                <IconoAcad nombre="expand_more" size={18} className="text-[#9A9CA3]" />
              </span>
            </div>
          </div>
          <nav className="flex h-11 items-stretch gap-1 border-t border-[#E9EAEC] px-2">
            {['Explorar', 'Mis cursos'].map((p, i) => (
              <span key={p} className={`relative flex items-center px-3 text-[13.5px] font-semibold ${i === 0 ? 'text-[#E02D2D]' : 'text-[#55575C]'}`}>
                {p}
                {i === 0 && <span className="absolute -bottom-px left-3 right-3 h-[2.5px] rounded-full bg-[#E02D2D]" />}
              </span>
            ))}
          </nav>
        </header>

        <div ref={vistaRef} className="relative min-h-0 flex-1 overflow-hidden">
          <div
            ref={paginaRef}
            className="relative"
            style={{ transform: bajar ? `translateY(-${distancia}px)` : 'none', transition: 'transform 2600ms cubic-bezier(0.45, 0, 0.2, 1)' }}
          >
            {/* Portada: la foto oscurecida para que se lea el texto */}
            <section className="relative isolate overflow-hidden bg-[#1c1913]">
              <img src={fondoAcademia} alt="" decoding="async" draggable={false} className="absolute inset-0 -z-10 h-full w-full object-cover object-[50%_70%]" />
              <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/80 via-black/60 to-black/40" />
              <div className="absolute inset-x-0 bottom-0 -z-10 h-16 bg-gradient-to-t from-[#FAFAFB] to-transparent" />
              <div className="px-4 pb-20 pt-14">
                <p className="text-[40px] font-extrabold leading-[1.02] tracking-[-0.04em] text-white [text-shadow:0_2px_30px_rgba(0,0,0,.35)]">
                  Aprende hoy
                  <br />
                  <span className="acad-serif text-[1.14em] font-normal italic leading-[.95] tracking-[-0.01em] text-[#ff5b52]">crea tu futuro</span>
                </p>
                <p className="mt-5 max-w-[44ch] text-[15.5px] font-medium leading-relaxed text-white/90">
                  Cursos prácticos con ejercicios que se corrigen solos, a tu ritmo y desde cualquier dispositivo
                </p>
                <div className="mt-7 flex items-center gap-2 rounded-[14px] border border-white/10 bg-white p-1.5 pl-4 shadow-[0_18px_50px_rgba(0,0,0,.35)]">
                  <IconoAcad nombre="search" size={20} className="shrink-0 text-[#9A9CA3]" />
                  <span className="min-w-0 flex-1 truncate py-2 text-[16px] text-[#9A9CA3]">¿Qué te gustaría aprender?</span>
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[10px] bg-[#E02D2D] text-white">
                    <IconoAcad nombre="arrow_forward" size={20} />
                  </span>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {['Todos', 'Datos', 'Programación'].map((c, i) => (
                    <span
                      key={c}
                      className={`inline-flex items-center gap-1.5 rounded-[10px] border px-3.5 py-2 text-[12.5px] font-semibold ${i === 0 ? 'border-[#E02D2D] bg-[#E02D2D] text-white' : 'border-[#E9EAEC] bg-white text-[#55575C]'}`}
                    >
                      {i === 0 && <IconoAcad nombre="grid_view" size={16} />}
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </section>

            {/* Cursos */}
            <section ref={cursosRef} className="px-4 py-10">
              <div className="mb-5 flex items-end justify-between gap-3">
                <p className="text-[22px] font-bold tracking-tight">Cursos disponibles</p>
                <span className={perfilEtiqueta}>2 cursos</span>
              </div>
              <div className="grid gap-5">
                {acadCursos.map((c) => (
                  <AcadTarjeta key={c.titulo} curso={c} lleno={bajar || quieto} />
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}

const screenViews: ComponentType<ScreenProps>[] = [PerfilScreen, DocScreen, ScannerScreen, ComunicadosScreen, AcademyScreen]

function PhoneCarousel({ index, setIndex }: { index: number; setIndex: (next: number) => void }) {
  const [isPaused, setIsPaused] = useState(false)
  const [isInView, setIsInView] = useState(false)
  // La pantalla pide la barra de estado negra (la cámara del escáner de documentos)
  const [oscuro, setOscuro] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const touchStartX = useRef<number | null>(null)

  useEffect(() => {
    const node = containerRef.current
    if (!node) return

    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.4 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (isPaused || !isInView) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const id = setTimeout(() => {
      setIndex((index + 1) % screens.length)
    }, screenMs(index))
    return () => clearTimeout(id)
  }, [isPaused, isInView, index, setIndex])

  const goTo = (next: number) => setIndex((next + screens.length) % screens.length)
  const Screen = screenViews[index]
  const full = fullScreens.includes(index)
  const negro = full && oscuro

  return (
    <div
      ref={containerRef}
      className="relative isolate"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      onTouchStart={(event) => {
        touchStartX.current = event.touches[0].clientX
      }}
      onTouchEnd={(event) => {
        const start = touchStartX.current
        touchStartX.current = null
        if (start === null) return
        const dx = event.changedTouches[0].clientX - start
        if (Math.abs(dx) > 40) goTo(index + (dx < 0 ? 1 : -1))
      }}
    >
      <div className="relative mx-auto w-[17.5rem] max-w-full">
        {/* Sombra neutra y suave detrás del teléfono */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 rounded-[2.9rem] shadow-[0_45px_80px_-35px_rgba(31,27,24,0.40),0_20px_40px_-25px_rgba(31,27,24,0.20)]"
        />
        {/* Botones laterales del teléfono (volumen a la izquierda, encendido a la derecha) */}
        <span aria-hidden="true" className="absolute -left-[3px] top-28 h-8 w-[3px] rounded-l-full bg-ink" />
        <span aria-hidden="true" className="absolute -left-[3px] top-40 h-12 w-[3px] rounded-l-full bg-ink" />
        <span aria-hidden="true" className="absolute -right-[3px] top-36 h-16 w-[3px] rounded-r-full bg-ink" />

        <div
          role="img"
          aria-label={`Ejemplo de la app de Willay en un celular: ${screens[index].label}`}
          className={`relative flex aspect-[9/19] flex-col overflow-hidden rounded-[2.9rem] border-[9px] border-ink transition-colors duration-300 ${negro ? 'bg-black' : 'bg-warm'}`}
        >
          {/* Isla de la cámara y barra de estado: todo se vuelve blanco sobre negro mientras se ve la cámara del escáner de
              documentos */}
          <div aria-hidden="true" className="absolute left-1/2 top-2 z-10 h-[1.35rem] w-[5.2rem] -translate-x-1/2 rounded-full bg-ink" />
          <div
            aria-hidden="true"
            className={`flex items-center justify-between px-6 pt-3 text-[11px] font-semibold transition-colors duration-300 ${negro ? 'text-white' : 'text-ink'}`}
          >
            <span>07:38</span>
            <span className="flex items-center gap-1">
              <Signal className="h-3 w-3" strokeWidth={2.2} />
              <Wifi className="h-3 w-3" strokeWidth={2.2} />
              <BatteryFull className="h-3.5 w-3.5" strokeWidth={2} />
            </span>
          </div>

          {full ? (
            // Pantalla completa (los escáneres y la Academia): sin la cabecera ni las pestañas de abajo, como en la app
            <>
              <div key={index} className="animate-gallery-fade mt-1.5 min-h-0 flex-1 overflow-hidden">
                <Screen alOscuro={setOscuro} />
              </div>
              <div aria-hidden="true" className={`pb-2 pt-1 transition-colors duration-300 ${negro ? 'bg-black' : 'bg-white'}`}>
                <div className={`mx-auto h-1 w-24 rounded-full ${negro ? 'bg-white/80' : 'bg-ink/80'}`} />
              </div>
            </>
          ) : (
            <>
              <div className="mt-3 flex items-center justify-between px-5">
                <Logo className="h-6 w-6" withWordmark />
                <span className="relative">
                  <Bell className="h-[1.15rem] w-[1.15rem] text-ink-soft" strokeWidth={1.8} aria-hidden="true" />
                  {/* Comunicado nuevo sin leer */}
                  {index === 3 && <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-brand ring-2 ring-warm" />}
                </span>
              </div>

              <div key={index} className="animate-gallery-fade mt-4 min-h-0 flex-1 overflow-hidden px-4">
                <Screen />
              </div>

              {/* Barra inferior de la app y el indicador de inicio */}
              <div aria-hidden="true" className="border-t border-line bg-white/80 px-5 pb-2 pt-2">
                <div className="flex items-center justify-around">
                  {tabs.map(({ icon: Icon, label, screens: active }) => {
                    const on = active.includes(index)
                    return (
                      <span key={label} className={`flex flex-col items-center gap-0.5 text-[10px] font-medium ${on ? 'text-brand' : 'text-ink-faint'}`}>
                        <Icon className="h-[1.1rem] w-[1.1rem]" strokeWidth={on ? 2 : 1.6} />
                        {label}
                      </span>
                    )
                  })}
                </div>
                <div className="mx-auto mt-2 h-1 w-24 rounded-full bg-ink/80" />
              </div>
            </>
          )}
        </div>

        {(floatingBadges[index] ?? []).map((text, i) => (
          <div
            key={`${index}-${text}`}
            aria-hidden="true"
            className={`animate-float absolute z-40 whitespace-nowrap rounded-xl border border-line bg-white px-3 py-2 text-[11px] font-medium text-ink shadow-lg shadow-ink/5 lg:px-4 lg:py-2.5 lg:text-xs ${badgePlaces[i]}`}
            style={{ animationDelay: badgeDelays[i] }}
          >
            {text}
          </div>
        ))}
      </div>

      <div className="relative z-10 mt-8 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => goTo(index - 1)}
          aria-label="Pantalla anterior"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line bg-white text-ink shadow-sm transition-colors hover:bg-brand-soft"
        >
          <ChevronLeft className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
        </button>

        <div className="flex items-center gap-2">
          {screens.map((screen, i) => (
            <button
              key={screen.label}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Ir a ${screen.label}`}
              aria-current={i === index}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === index ? 'w-6 bg-brand' : 'w-2 bg-ink-faint/40 hover:bg-ink-faint/70'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => goTo(index + 1)}
          aria-label="Pantalla siguiente"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line bg-white text-ink shadow-sm transition-colors hover:bg-brand-soft"
        >
          <ChevronRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}

export default function MobileApp() {
  const [index, setIndex] = useState(0)

  return (
    <section id="app" className="overflow-x-clip bg-brand-soft/40 py-24">
      <Container className="grid items-center gap-16 lg:grid-cols-2 lg:gap-12">
        <Reveal>
          <SectionHeading
            align="left"
            eyebrow="App para Android"
            title="Willay también en tu celular"
            subtitle="Los responsables se enteran al momento y el personal puede registrar asistencia desde su teléfono"
          />

          <ul className="mt-8 flex flex-col gap-5">
            {points.map(({ icon: Icon, text, screen }, pointIndex) => {
              const active = screen === index
              return (
                <Reveal as="li" key={text} delay={pointIndex * 90} className="flex items-start gap-3">
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border shadow-sm transition-colors duration-300 ${
                      active ? 'border-brand bg-brand text-white' : 'border-line bg-white text-brand'
                    }`}
                  >
                    <Icon className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <span className={`pt-1.5 transition-colors duration-300 ${active ? 'text-ink' : 'text-ink-soft'}`}>{text}</span>
                </Reveal>
              )
            })}
          </ul>

          <StoreBadges heightClass="h-[27px]" className="mt-9" />
        </Reveal>

        <Reveal delay={120} className="lg:order-first">
          <PhoneCarousel index={index} setIndex={setIndex} />
        </Reveal>
      </Container>
    </section>
  )
}
