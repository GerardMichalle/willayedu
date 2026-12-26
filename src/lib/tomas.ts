// Grabaciones de Willay Editor: capturas reales (con documentos inventados) y lo que hace el cursor sobre ellas.
// Las reproduce components/Grabacion.tsx. Todo se mide en % de la captura, que es de 960 x 600: si cambia el diseño del
// editor hay que volver a capturar (src/assets/editor) y revisar estas posiciones.

/** Izquierda, arriba, derecha y abajo */
export type Caja = [number, number, number, number]
export type Punto = [number, number]
/** Cuántas veces se acerca y a qué punto. Con 1 se ve entera */
export type Encuadre = [number, number, number]

export interface Toma {
  src: string
  ms: number
  /** Hacia dónde va el cursor; sin dato se queda donde estaba */
  cursor?: Punto
  /** Empieza con un clic donde quedó el cursor */
  clic?: boolean
  camara?: Encuadre
  /** El encuadre en celulares, donde la ventana es más alta que ancha */
  movil?: Encuadre
  /** Entra con un fundido, para los cambios de pantalla */
  funde?: boolean
  /** Renglones que van apareciendo como si alguien los escribiera */
  escribe?: Caja[]
  /** Un texto corto que se descubre sobre fondo claro */
  teclea?: { caja: Caja; fondo: string }
  /** Se dibuja con el cursor y al final queda la captura */
  traza?: { puntos: Punto[]; color: string; grosor: number }
  /** Algo que el cursor lleva de un sitio a otro: dónde termina y cuánto le falta para llegar en esta toma */
  suelta?: { src: string; caja: Caja; falta: Punto }
}

const archivos = import.meta.glob<string>('../assets/editor/*.webp', { eager: true, query: '?url', import: 'default' })
/** Dirección de una captura de src/assets/editor */
export const captura = (nombre: string) => archivos[`../assets/editor/${nombre}.webp`]

const FIRMA: Punto[] = [[32.54, 45.35], [34.56, 39.67], [37.08, 34.83], [39.32, 32.85], [40.56, 34.78], [39.66, 40.69], [37.7, 47.23], [36.48, 51.43], [37.5, 50.89], [40.14, 44.66], [42.61, 40.95], [44.29, 40.46], [44.81, 42.33], [43.57, 45.41], [44.07, 46.56], [45.96, 44.69], [48.11, 40.32], [49.36, 40.71], [49.13, 43.43], [49.14, 45.71], [50.94, 44.85], [53.13, 39.1], [54.79, 34.47], [55.52, 33.95], [55.19, 38.81], [54.1, 44.59], [54.85, 46.3], [56.74, 44.46], [58.49, 41.33], [59.3, 42.26], [59.26, 44.28], [60.06, 45.34], [63.21, 43.84], [69.35, 38.81]]

const escribe: Toma[] = [
  { src: captura('escribe-elige'), ms: 1500, cursor: [11, 71], movil: [2, 25, 55] },
  { src: captura('escribe-apa'), ms: 650, camara: [1.35, 20, 62], movil: [2.3, 22, 62] },
  { src: captura('escribe-portada'), ms: 700, clic: true, cursor: [68, 45], camara: [1.4, 50, 56], movil: [2.2, 50, 56] },
  {
    src: captura('escribe-portada-lista'),
    ms: 2900,
    camara: [1.4, 50, 56],
    movil: [2.2, 50, 56],
    escribe: [[35.2, 35.7, 64.8, 38.6], [46.3, 47.9, 53.7, 50.9], [38.5, 54, 61.5, 57], [41.8, 60.2, 58.2, 63.1], [44.3, 66.3, 55.7, 69.2], [43, 72.4, 57, 75.4]],
  },
  { src: captura('escribe-pagina'), ms: 700, funde: true, cursor: [84, 62], camara: [1.4, 50, 60], movil: [2, 44, 60] },
  {
    src: captura('escribe-texto'),
    ms: 3300,
    camara: [1.4, 50, 60],
    movil: [2, 44, 60],
    escribe: [[35.2, 45.3, 64.8, 48.3], [23.6, 51.4, 81.2, 54.4], [18.6, 57.6, 64.8, 60.5], [42.1, 63.7, 57.9, 66.6], [23.6, 69.8, 78.7, 72.8], [18.6, 76, 38.8, 78.9]],
  },
  { src: captura('escribe-guia'), ms: 2700, funde: true, cursor: [90, 88], camara: [1.55, 80, 45], movil: [2.4, 85, 45] },
]

const cita: Toma[] = [
  { src: captura('escribe-texto'), ms: 1100, cursor: [83.4, 14.6], camara: [1.3, 70, 30], movil: [2.1, 74, 40] },
  { src: captura('cita-abre'), ms: 900, clic: true, cursor: [58, 31], camara: [1.3, 50, 46], movil: [2, 50, 46] },
  {
    src: captura('cita-busca'),
    ms: 1700,
    clic: true,
    cursor: [46.6, 55.6],
    camara: [1.5, 50, 48],
    movil: [2.1, 46, 48],
    teclea: { caja: [27.2, 43.6, 52.5, 49], fondo: '#fff' },
  },
  { src: captura('cita-resultados'), ms: 1100, clic: true, cursor: [45.4, 59.5], camara: [1.4, 50, 50], movil: [2.1, 46, 50] },
  { src: captura('cita-elige'), ms: 450, camara: [1.4, 50, 50], movil: [2.1, 46, 50] },
  { src: captura('cita-ficha'), ms: 1900, clic: true, cursor: [68.7, 89.6], camara: [1.4, 50, 68], movil: [2, 54, 68] },
  { src: captura('cita-puesta'), ms: 1900, clic: true, camara: [1.45, 50, 56], movil: [2, 60, 56] },
  { src: captura('cita-referencias'), ms: 2200, funde: true, camara: [1.4, 50, 46], movil: [2, 45, 46] },
  { src: captura('cita-ieee'), ms: 2600, funde: true, cursor: [88, 64], camara: [1.12, 100, 42], movil: [2.2, 78, 46] },
]

const corrige: Toma[] = [
  { src: captura('corrige-abre'), ms: 1200, cursor: [44, 39.8], movil: [2, 40, 45] },
  { src: captura('corrige-elige'), ms: 750, clic: true, camara: [1.75, 40, 44], movil: [2.4, 38, 44] },
  { src: captura('corrige-borra'), ms: 450, cursor: [53, 46], camara: [1.75, 40, 44], movil: [2.4, 38, 44] },
  { src: captura('corrige-escribe'), ms: 1500, camara: [1.75, 40, 44], movil: [2.4, 38, 44], escribe: [[39.1, 36, 48.5, 42]] },
  { src: captura('corrige-listo'), ms: 1900, cursor: [66, 78], movil: [2, 42, 48] },
]

const SUELTA = { src: captura('firma-suelta'), caja: [51.12, 55.78, 66.42, 73.6] as Caja }
const firma: Toma[] = [
  { src: captura('corrige-listo'), ms: 1000, cursor: [38.2, 14.6], movil: [2, 40, 40] },
  { src: captura('firma-abre'), ms: 850, clic: true, cursor: FIRMA[0], camara: [1.5, 50, 46], movil: [2, 50, 46] },
  { src: captura('firma-dibuja'), ms: 2100, camara: [1.5, 50, 46], movil: [2, 50, 46], traza: { puntos: FIRMA, color: '#24338f', grosor: 0.26 } },
  { src: captura('firma-dibuja'), ms: 850, cursor: [66.2, 85.8], camara: [1.4, 53, 62], movil: [2, 54, 62] },
  { src: captura('firma-hoja'), ms: 900, clic: true, cursor: [44.8, 56], camara: [1.6, 48, 60], movil: [2.1, 48, 60], suelta: { ...SUELTA, falta: [-13.92, -12.92] } },
  { src: captura('firma-hoja'), ms: 950, cursor: [58.72, 68.92], camara: [1.6, 48, 60], movil: [2.1, 48, 60], suelta: { ...SUELTA, falta: [0, 0] } },
  { src: captura('firma-puesta'), ms: 450, camara: [1.6, 48, 60], movil: [2.1, 48, 60] },
  { src: captura('firma-lista'), ms: 1000, cursor: [87.6, 5.4], movil: [2, 60, 50] },
  { src: captura('firma-exporta'), ms: 2100, clic: true, camara: [1.35, 45, 72], movil: [2, 50, 66] },
]

const compara: Toma[] = [
  { src: captura('compara-abre'), ms: 1000, cursor: [68.6, 14.6], movil: [2, 46, 40] },
  { src: captura('compara-menu'), ms: 1100, clic: true, cursor: [24, 93], movil: [2, 30, 70] },
  { src: captura('compara-pide'), ms: 900, clic: true, cursor: [40, 52.4], camara: [1.35, 50, 48], movil: [2, 48, 48] },
  { src: captura('compara-elige'), ms: 850, clic: true, cursor: [65.4, 71.6], camara: [1.35, 50, 48], movil: [2, 52, 50] },
  { src: captura('compara-montos'), ms: 2800, clic: true, cursor: [67.2, 32.2], camara: [1.12, 50, 50], movil: [2, 38, 50] },
  { src: captura('compara-texto'), ms: 2700, clic: true, cursor: [80, 88], camara: [1.12, 50, 50], movil: [2, 38, 55] },
]

export const GRABACIONES = { escribe, cita, corrige, firma, compara }

/** Para la portada: se corrige el título de una constancia, se firma y se exporta */
export const PORTADA: Toma[] = [...corrige.slice(0, 4), { ...firma[0], ms: 1100 }, ...firma.slice(1)]

/** Va adelantando las capturas de una grabación, para que ninguna aparezca a medias */
const pedidas = new Map<string, Promise<boolean>>()
export const precargar = (tomas: Toma[]) =>
  Promise.all(
    [...new Set(tomas.flatMap((t) => (t.suelta ? [t.src, t.suelta.src] : [t.src])))].map((src) => {
      if (!pedidas.has(src)) {
        const img = new Image()
        img.src = src
        pedidas.set(
          src,
          img.decode().then(
            () => true,
            () => !pedidas.delete(src),
          ),
        )
      }
      return pedidas.get(src)!
    }),
  ).then((todas) => todas.every(Boolean))
