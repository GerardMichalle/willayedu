import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import {
  Award,
  BatteryFull,
  Bell,
  Camera,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Download,
  Flame,
  ImagePlus,
  LogOut,
  Megaphone,
  QrCode,
  RefreshCw,
  ScanLine,
  ShieldCheck,
  Signal,
  User,
  Wifi,
  WifiOff,
} from 'lucide-react'
import Container from '../components/Container'
import Logo from '../components/Logo'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import StoreBadges from '../components/StoreBadges'

// `screen` enlaza cada punto con la pantalla del teléfono que lo ilustra
const points: { icon: typeof Bell; text: string; screen?: number }[] = [
  { icon: User, text: 'Cada estudiante tiene su perfil con su tarjeta digital, su código QR y su asistencia del mes', screen: 0 },
  { icon: ScanLine, text: 'El personal registra asistencia escaneando el código QR de la credencial con la cámara', screen: 1 },
  { icon: WifiOff, text: 'Si se cae el internet, las lecturas se guardan y se envían al volver la conexión', screen: 2 },
  { icon: Bell, text: 'Avisos de ingreso, salida y comunicados directo en el celular', screen: 3 },
  { icon: ShieldCheck, text: 'Sin publicidad y con permisos mínimos: cámara solo para el QR, notificaciones opcionales' },
]

const screens = [
  { label: 'Mi perfil del estudiante' },
  { label: 'Escáner de QR para el personal' },
  { label: 'Lecturas guardadas sin conexión' },
  { label: 'Avisos en el celular' },
]

// Los avisos cuelgan fuera del teléfono, así que solo se muestran donde hay lugar a los lados (desde `md`).
// En celular se ocultan: se cortaban en el borde de la pantalla y tapaban el contenido del teléfono
const floatingBadges = [
  { text: 'Entrada registrada · 07:38', className: 'hidden md:block md:left-[-58%] md:top-[16%]', delay: '0s' },
  { text: 'Comunicado enviado', className: 'hidden md:block md:right-[-58%] md:top-[34%]', delay: '1.2s' },
  { text: 'Salida registrada · 13:05', className: 'hidden md:block md:left-[-58%] md:bottom-[24%]', delay: '2.4s' },
  { text: 'Lectura sincronizada', className: 'hidden md:block md:right-[-58%] md:bottom-[12%]', delay: '0.6s' },
]

const notifications = [
  { day: 'Hoy', icon: LogOut, title: 'Salida registrada', detail: 'Camila salió de la institución', time: '13:05' },
  { day: 'Hoy', icon: Megaphone, title: 'Nuevo comunicado', detail: 'Reunión general el viernes', time: '11:20' },
  { day: 'Hoy', icon: Bell, title: 'Ingreso registrado', detail: 'Camila ingresó a la institución', time: '07:38' },
  { day: 'Ayer', icon: LogOut, title: 'Salida registrada', detail: 'Camila salió de la institución', time: '13:02' },
  { day: 'Ayer', icon: Bell, title: 'Ingreso registrado', detail: 'Camila ingresó a la institución', time: '07:35' },
]
const notificationDays = ['Hoy', 'Ayer']

// Pestañas de la barra inferior del teléfono; `screen` dice con qué pantalla del carrusel queda activa
const tabs = [
  { icon: Bell, label: 'Avisos', screens: [3] },
  { icon: ScanLine, label: 'Escanear', screens: [1, 2] },
  { icon: User, label: 'Perfil', screens: [0] },
]

const pendingReadings = ['07:36', '07:38', '07:41']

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

function NotificationsScreen() {
  return (
    <div className="flex flex-col gap-4">
      {notificationDays.map((day) => (
        <div key={day}>
          <p className="px-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-faint">{day}</p>
          <ul className="mt-2 flex flex-col gap-2">
            {notifications
              .filter((item) => item.day === day)
              .map(({ icon: Icon, title, detail, time }) => (
                <li key={`${day}-${title}-${time}`} className="flex items-start gap-3 rounded-2xl border border-line bg-white px-3 py-2.5 shadow-sm">
                  <Icon className="mt-0.5 h-5 w-5 shrink-0 text-brand" strokeWidth={1.6} aria-hidden="true" />
                  <span className="min-w-0 flex-1">
                    <span className="flex items-baseline justify-between gap-2">
                      <span className="text-[13px] font-semibold text-ink">{title}</span>
                      <span className="shrink-0 text-[11px] text-ink-faint">{time}</span>
                    </span>
                    <span className="mt-0.5 block text-xs leading-snug text-ink-soft">{detail}</span>
                  </span>
                </li>
              ))}
          </ul>
        </div>
      ))}
    </div>
  )
}

function ScannerScreen() {
  return (
    <div>
      <p className="px-1 text-sm font-semibold text-ink">Registrar asistencia</p>
      <div className="relative mx-auto mt-3 aspect-square w-full max-w-[12.5rem] overflow-hidden rounded-2xl bg-ink p-7">
        <div className="h-full w-full overflow-hidden rounded-md">
          <QrExample />
        </div>
        <span className="absolute left-3 top-3 h-6 w-6 rounded-tl-lg border-l-2 border-t-2 border-brand" />
        <span className="absolute right-3 top-3 h-6 w-6 rounded-tr-lg border-r-2 border-t-2 border-brand" />
        <span className="absolute bottom-3 left-3 h-6 w-6 rounded-bl-lg border-b-2 border-l-2 border-brand" />
        <span className="absolute bottom-3 right-3 h-6 w-6 rounded-br-lg border-b-2 border-r-2 border-brand" />
        <span className="animate-scan absolute inset-x-4 h-0.5 rounded-full bg-brand shadow-[0_0_12px_2px_rgba(224,45,45,0.55)] motion-reduce:hidden" />
      </div>
      <div className="mt-4 flex items-center gap-3 rounded-2xl border border-line bg-white p-3 shadow-sm">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand text-white">
          <Check className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-sm font-semibold text-ink">Entrada registrada</span>
          <span className="mt-0.5 block text-xs text-ink-soft">Credencial leída · 07:38</span>
        </span>
      </div>
    </div>
  )
}

function OfflineScreen() {
  return (
    <div>
      <p className="px-1 text-sm font-semibold text-ink">Lecturas guardadas</p>
      <div className="mt-3 flex items-start gap-2.5 rounded-2xl border border-line-pink bg-brand-soft p-3">
        <WifiOff className="mt-0.5 h-4 w-4 shrink-0 text-brand" strokeWidth={1.8} aria-hidden="true" />
        <span className="text-xs leading-relaxed text-ink-soft">
          <span className="font-semibold text-ink">Sin conexión.</span> Las lecturas se guardan en este teléfono.
        </span>
      </div>
      <ul className="mt-3 flex flex-col gap-2">
        {pendingReadings.map((time) => (
          <li key={time} className="flex items-center gap-3 rounded-xl border border-line bg-white px-3 py-2.5 shadow-sm">
            <ScanLine className="h-4 w-4 shrink-0 text-ink-soft" strokeWidth={1.8} aria-hidden="true" />
            <span className="flex-1 whitespace-nowrap text-xs font-medium text-ink">Credencial · {time}</span>
            <span className="rounded-full bg-brand-soft px-2 py-0.5 text-[10px] font-semibold text-brand-dark">Pendiente</span>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex items-center justify-center gap-2 text-xs text-ink-soft">
        <RefreshCw className="h-3.5 w-3.5 text-brand" strokeWidth={2} aria-hidden="true" />
        Se enviarán solas al volver el internet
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
                  <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/50">Estudiante</div>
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

const screenViews = [PerfilScreen, ScannerScreen, OfflineScreen, NotificationsScreen]

function PhoneCarousel({ index, setIndex }: { index: number; setIndex: (next: number) => void }) {
  const [isPaused, setIsPaused] = useState(false)
  const [isInView, setIsInView] = useState(false)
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

    const id = setInterval(() => {
      setIndex((index + 1) % screens.length)
    }, 4500)
    return () => clearInterval(id)
  }, [isPaused, isInView, index, setIndex])

  const goTo = (next: number) => setIndex((next + screens.length) % screens.length)
  const Screen = screenViews[index]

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
          className="relative flex aspect-[9/19] flex-col overflow-hidden rounded-[2.9rem] border-[9px] border-ink bg-warm"
        >
          {/* Isla de la cámara y barra de estado: el ícono de wifi se apaga en la pantalla "sin conexión" */}
          <div aria-hidden="true" className="absolute left-1/2 top-2 z-10 h-[1.35rem] w-[5.2rem] -translate-x-1/2 rounded-full bg-ink" />
          <div aria-hidden="true" className="flex items-center justify-between px-6 pt-3 text-[11px] font-semibold text-ink">
            <span>07:38</span>
            <span className="flex items-center gap-1">
              <Signal className="h-3 w-3" strokeWidth={2.2} />
              {index === 2 ? <WifiOff className="h-3 w-3 text-brand" strokeWidth={2.2} /> : <Wifi className="h-3 w-3" strokeWidth={2.2} />}
              <BatteryFull className="h-3.5 w-3.5" strokeWidth={2} />
            </span>
          </div>

          <div className="mt-3 flex items-center justify-between px-5">
            <Logo className="h-6 w-6" withWordmark />
            <span className="relative">
              <Bell className="h-[1.15rem] w-[1.15rem] text-ink-soft" strokeWidth={1.8} aria-hidden="true" />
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
        </div>

        {index === 3 &&
          floatingBadges.map((badge) => (
            <div
              key={badge.text}
              aria-hidden="true"
              className={`animate-float absolute z-40 whitespace-nowrap rounded-xl border border-line bg-white px-3 py-2 text-[11px] font-medium text-ink shadow-lg shadow-ink/5 lg:px-4 lg:py-2.5 lg:text-xs ${badge.className}`}
              style={{ animationDelay: badge.delay }}
            >
              {badge.text}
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
            subtitle="Los apoderados se enteran al momento y el personal puede registrar asistencia desde su teléfono"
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
