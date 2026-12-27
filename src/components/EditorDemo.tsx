import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import Button from './Button'
import EscenaMax, { MAX_MS } from './EscenaMax'
import Grabacion from './Grabacion'
import { Detalle, FilaPalabras, type Palabra } from './Palabras'
import { EDITOR_URL } from '../lib/constants'
import { GRABACIONES, captura, precargar, type Toma } from '../lib/tomas'

interface Funcion extends Palabra {
  /** Sin tomas es Max AI, que se muestra en video */
  tomas?: Toma[]
  /** La toma que mejor lo cuenta, para quien prefiere menos movimiento */
  fija?: number
  alt: string
}

const FUNCIONES: Funcion[] = [
  {
    id: 'escribe',
    titulo: 'Escribe',
    detalle: 'Trabajos en APA 7, tesis e informes',
    tomas: GRABACIONES.escribe,
    fija: 6,
    alt: 'Desde el panel se elige la plantilla APA 7, se escribe la portada y el texto, y una guía revisa los márgenes, la letra y las citas',
  },
  {
    id: 'cita',
    titulo: 'Cita',
    detalle: 'Las referencias se arman solas',
    tomas: GRABACIONES.cita,
    fija: 6,
    alt: 'Se busca un artículo, se coloca su cita en el texto y la lista de referencias se escribe sola en APA 7 o IEEE',
  },
  {
    id: 'corrige',
    titulo: 'Corrige',
    detalle: 'Haz clic sobre tu PDF y escribe',
    tomas: GRABACIONES.corrige,
    fija: 4,
    alt: 'Se corrige el título de una constancia escribiendo directamente sobre el PDF',
  },
  {
    id: 'firma',
    titulo: 'Firma',
    detalle: 'Dibuja tu firma y ponla en su sitio',
    tomas: GRABACIONES.firma,
    fija: 7,
    alt: 'Se dibuja una firma, se lleva hasta su línea en la constancia y se descarga el PDF',
  },
  {
    id: 'compara',
    titulo: 'Compara',
    detalle: 'Mira qué cambió entre dos versiones',
    tomas: GRABACIONES.compara,
    fija: 4,
    alt: 'Se comparan dos versiones de un contrato y aparecen los montos, las fechas y los textos que cambiaron',
  },
  {
    id: 'max',
    titulo: 'Max AI',
    detalle: 'Entra y edita por ti',
    nota: 'Muy pronto',
    alt: 'Max AI, muy pronto: se le pide cambiar el plazo de un contrato, entra con su propio cursor, escribe la fecha nueva y la resalta',
  },
]

const cargar = ({ tomas }: Funcion) => precargar(tomas ?? [])
const ANGOSTO = '(max-width: 639px)'

export default function EditorDemo() {
  const [reducido] = useState(() => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [vertical, setVertical] = useState(() => typeof window !== 'undefined' && window.matchMedia(ANGOSTO).matches)
  /** Función, toma por la que va y número de vez: cada vez es una grabación nueva que entra sobre la anterior */
  const [va, setVa] = useState({ n: 0, paso: 0, vez: 0 })
  const [previa, setPrevia] = useState<typeof va | null>(null)
  const [lista, setLista] = useState(-1)
  // Pasa sola hasta que la persona elige una función; desde ahí repite la elegida
  const [automatico, setAutomatico] = useState(!reducido)
  const [cerca, setCerca] = useState(false)
  const [aLaVista, setALaVista] = useState(false)
  const caja = useRef<HTMLDivElement>(null)

  const funcion = FUNCIONES[va.n]
  const enMax = !funcion.tomas

  useEffect(() => {
    const angosto = window.matchMedia(ANGOSTO)
    const alCambiar = () => setVertical(angosto.matches)
    angosto.addEventListener('change', alCambiar)
    return () => angosto.removeEventListener('change', alCambiar)
  }, [])

  // Las capturas se piden al acercarse; fuera de la vista o en otra pestaña todo se detiene
  useEffect(() => {
    const node = caja.current
    if (!node) return
    let dentro = false
    const revisar = () => setALaVista(dentro && !document.hidden)
    const llega = new IntersectionObserver(([entry]) => entry.isIntersecting && setCerca(true), { rootMargin: '500px 0px' })
    const mira = new IntersectionObserver(
      ([entry]) => {
        dentro = entry.isIntersecting
        revisar()
      },
      { threshold: 0.25 },
    )
    llega.observe(node)
    mira.observe(node)
    document.addEventListener('visibilitychange', revisar)
    return () => {
      llega.disconnect()
      mira.disconnect()
      document.removeEventListener('visibilitychange', revisar)
    }
  }, [])

  const ir = useCallback(
    (n: number) => {
      // Si la anterior no llegó a verse, no hay nada que dejar debajo
      if (lista === va.vez) setPrevia(va)
      setVa({ n, paso: 0, vez: va.vez + 1 })
    },
    [va, lista],
  )
  const elegir = (n: number) => {
    setCerca(true)
    setAutomatico(false)
    ir(n)
  }

  useEffect(() => {
    if (!cerca) return
    let vigente = true
    cargar(FUNCIONES[va.n]).then(() => {
      if (!vigente) return
      setLista(va.vez)
      if (automatico) void cargar(FUNCIONES[(va.n + 1) % FUNCIONES.length])
    })
    return () => {
      vigente = false
    }
  }, [cerca, va.n, va.vez, automatico])

  const corre = aLaVista && lista === va.vez && !reducido
  useEffect(() => {
    if (!corre || (enMax && !automatico)) return
    const espera = window.setTimeout(
      () => {
        if (funcion.tomas && va.paso < funcion.tomas.length - 1) setVa({ ...va, paso: va.paso + 1 })
        else ir(automatico ? (va.n + 1) % FUNCIONES.length : va.n)
      },
      funcion.tomas ? funcion.tomas[va.paso].ms : MAX_MS,
    )
    return () => window.clearTimeout(espera)
  }, [corre, va, automatico, enMax, funcion, ir])

  const duran = funcion.tomas?.map((t) => t.ms) ?? [MAX_MS]
  const hecho = (paso: number) => duran.slice(0, paso).reduce((s, ms) => s + ms, 0) / duran.reduce((s, ms) => s + ms, 0)

  const avance = {
    clave: `${va.vez}-${va.paso}`,
    de: hecho(va.paso),
    a: hecho(va.paso + 1),
    ms: duran[va.paso],
    corre: corre && (automatico || !enMax),
  }
  const palabras = {
    palabras: FUNCIONES,
    elegida: va.n,
    onElegir: elegir,
    onAcercar: (n: number) => cerca && void cargar(FUNCIONES[n]),
    avance: reducido ? undefined : avance,
    etiqueta: 'Qué puedes hacer con Willay Editor',
  }

  return (
    <div ref={caja}>
      <FilaPalabras
        {...palabras}
        className="justify-between text-[13px] tracking-tight min-[380px]:text-sm min-[380px]:tracking-normal sm:justify-center sm:gap-8 sm:text-base lg:gap-12 lg:font-display lg:text-[1.4rem]"
      />
      <Detalle palabra={funcion} className="mb-6 mt-3 lg:mb-7 lg:mt-2 lg:text-base" />

      <div className="editor-ventana mx-auto w-full overflow-hidden rounded-2xl border border-line bg-white shadow-[0_30px_70px_-40px_rgba(31,27,24,0.45)]">
        <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#eceef1] sm:aspect-[16/10]" role="img" aria-label={funcion.alt}>
          {cerca &&
            [previa, va].map((e) => {
              if (!e) return null
              const { tomas, fija } = FUNCIONES[e.n]
              const esta = e.vez === va.vez
              return (
                <div
                  key={e.vez}
                  className={`absolute inset-0 ${esta ? (lista === va.vez ? 'grabacion-llega' : 'invisible') : ''}`}
                  onAnimationEnd={(a) => a.target === a.currentTarget && setPrevia(null)}
                >
                  {tomas ? (
                    <Grabacion tomas={tomas} paso={reducido ? (fija ?? 0) : e.paso} vertical={vertical} quieta={reducido} />
                  ) : (
                    <EscenaMax corre={corre && esta} quieta={reducido} />
                  )}
                </div>
              )
            })}
          {!cerca && <img src={captura('panel')} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />}
        </div>
      </div>

      <div className="mt-8 flex justify-center">
        <Button href={EDITOR_URL} target="_blank" rel="noopener noreferrer" icon={ArrowUpRight} className="px-7 py-3.5">
          Abrir el editor
        </Button>
      </div>
    </div>
  )
}
