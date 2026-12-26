import { useLayoutEffect, useRef } from 'react'
import type { Caja, Punto, Toma } from '../lib/tomas'

interface Props {
  tomas: Toma[]
  /** Por cuál toma va; quien la usa lleva el tiempo */
  paso: number
  /** Ventana más alta que ancha, en celulares: 4 de ancho por 5 de alto */
  vertical?: boolean
  /** Con "reducir movimiento": una sola captura, sin cursor */
  quieta?: boolean
}

const INICIO: Punto = [78, 88]
const lugar = ([x, y]: Punto) => `translate(${x}cqw, ${y * 0.625}cqw)`

function encuadre({ camara = [1, 50, 50], movil = [2, 50, 50] }: Toma, vertical: boolean) {
  const alto = vertical ? 125 : 62.5
  const [veces, x, y] = vertical ? movil : camara
  // Sin pasarse de los bordes de la captura
  const mover = (centro: number, sitio: number, largo: number) => Math.min(0, Math.max(sitio - largo * veces, sitio / 2 - (centro / 100) * largo * veces))
  return `translate(${mover(x, 100, 100)}cqw, ${mover(y, alto, 62.5)}cqw) scale(${veces})`
}

/** La captura se descubre renglón por renglón; lo que está más arriba ya se ve entero */
function porRenglones(renglones: Caja[]): Keyframe[] {
  const total = renglones.reduce((s, [x0, , x1]) => s + x1 - x0, 0)
  let hecho = 0
  return renglones.flatMap(([x0, y0, x1, y1]) => {
    const corte = (x: number) => `polygon(0 0, 100% 0, 100% ${y0}%, ${x}% ${y0}%, ${x}% ${y1}%, 0 ${y1}%)`
    const desde = hecho / total
    hecho += x1 - x0
    return [
      { clipPath: corte(x0), offset: desde, easing: `steps(${Math.max(4, Math.round((x1 - x0) / 1.1))})` },
      { clipPath: corte(x1), offset: Math.min(1, hecho / total) },
    ]
  })
}

/** Curva suave que pasa por todos los puntos, y a qué altura del recorrido queda cada uno */
function curva(puntos: Punto[]) {
  const p = puntos.map(([x, y]) => [x, y * 0.625])
  let d = `M${p[0].join(' ')}`
  const largos = [0]
  for (let i = 0; i < p.length - 1; i++) {
    const [a, b, c, e] = [p[i - 1] ?? p[i], p[i], p[i + 1], p[i + 2] ?? p[i + 1]]
    const n = (v: number) => v.toFixed(2)
    d += `C${n(b[0] + (c[0] - a[0]) / 6)} ${n(b[1] + (c[1] - a[1]) / 6)} ${n(c[0] - (e[0] - b[0]) / 6)} ${n(c[1] - (e[1] - b[1]) / 6)} ${n(c[0])} ${n(c[1])}`
    largos.push(largos[i] + Math.hypot(c[0] - b[0], c[1] - b[1]))
  }
  return { d, partes: largos.map((l) => l / largos[largos.length - 1]) }
}

/** Willay Editor en uso: capturas reales, una sobre otra, con un cursor que hace clic, escribe, dibuja y arrastra */
export default function Grabacion({ tomas, paso, vertical = false, quieta = false }: Props) {
  const hoja = useRef<HTMLDivElement>(null)
  const cursor = useRef<HTMLSpanElement>(null)
  const toma = tomas[paso]
  const trazo = toma.traza && curva(toma.traza.puntos)
  const sitio = toma.traza?.puntos.at(-1) ?? tomas.slice(0, paso + 1).findLast((t) => t.cursor)?.cursor ?? INICIO

  // Lo que se escribe o se dibuja se anima antes de que la captura llegue a verse completa
  useLayoutEffect(() => {
    if (quieta) return
    const parte = (nombre: string) => hoja.current!.querySelector(`[data-parte="${nombre}"]`)
    const seguido = { duration: toma.ms * 0.88, fill: 'backwards' } as const
    const animaciones: (Animation | undefined)[] = []
    if (toma.escribe) animaciones.push(parte(`${paso}`)?.animate(porRenglones(toma.escribe), seguido))
    if (toma.teclea)
      animaciones.push(
        parte('tapa')?.animate([{ transform: 'none' }, { transform: 'scaleX(0)' }], { duration: toma.ms * 0.62, easing: 'steps(16)', fill: 'both' }),
      )
    if (toma.traza) {
      const { partes } = curva(toma.traza.puntos)
      animaciones.push(
        parte('trazo')?.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { ...seguido, fill: 'both' }),
        cursor.current?.animate(
          toma.traza.puntos.map((p, i) => ({ transform: lugar(p), offset: partes[i] })),
          seguido,
        ),
      )
    }
    return () => animaciones.forEach((a) => a?.cancel())
  }, [toma, paso, quieta])

  return (
    <div className="grabacion absolute inset-0 overflow-hidden bg-[#eceef1]">
      <div ref={hoja} className="grabacion-hoja absolute left-0 top-0 w-full" style={{ transform: encuadre(toma, vertical) }}>
        {tomas.map((t, i) => {
          // Quedan puestas la de ahora y la anterior, que asoma mientras esta entra
          const visible = quieta ? i === paso : i === paso || i === paso - 1
          return (
            <img
              key={i}
              src={t.src}
              alt=""
              width={1440}
              height={900}
              decoding="sync"
              draggable={false}
              data-parte={i}
              className={`absolute inset-0 h-full w-full ${visible ? '' : 'invisible'} ${i === paso && t.funde && !quieta ? 'grabacion-funde' : ''}`}
            />
          )
        })}

        {!quieta && toma.traza && trazo && (
          <>
            {/* La captura de antes de dibujar se queda debajo del trazo */}
            <img src={tomas[paso - 1].src} alt="" width={1440} height={900} draggable={false} className="absolute inset-0 h-full w-full" />
            <svg viewBox="0 0 100 62.5" className="absolute inset-0 h-full w-full">
              <path
                data-parte="trazo"
                d={trazo.d}
                pathLength={1}
                strokeDasharray={1}
                fill="none"
                stroke={toma.traza.color}
                strokeWidth={toma.traza.grosor}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </>
        )}

        {!quieta && toma.teclea && (
          <i
            data-parte="tapa"
            className="absolute origin-right"
            style={{
              left: `${toma.teclea.caja[0]}%`,
              top: `${toma.teclea.caja[1]}%`,
              width: `${toma.teclea.caja[2] - toma.teclea.caja[0]}%`,
              height: `${toma.teclea.caja[3] - toma.teclea.caja[1]}%`,
              background: toma.teclea.fondo,
            }}
          />
        )}

        {!quieta && toma.suelta && (
          <img
            src={toma.suelta.src}
            alt=""
            draggable={false}
            className="grabacion-viaja absolute"
            style={{
              left: `${toma.suelta.caja[0]}%`,
              top: `${toma.suelta.caja[1]}%`,
              width: `${toma.suelta.caja[2] - toma.suelta.caja[0]}%`,
              height: `${toma.suelta.caja[3] - toma.suelta.caja[1]}%`,
              transform: lugar(toma.suelta.falta),
            }}
          />
        )}

        {!quieta && (
          <span ref={cursor} className={`absolute left-0 top-0 ${toma.traza ? '' : 'grabacion-viaja'}`} style={{ transform: lugar(sitio) }}>
            {toma.clic && <i key={paso} className="grabacion-clic" />}
            <svg viewBox="0 0 16 22" className="grabacion-cursor">
              <path d="M1 1v16.2l4.1-3.7 2.6 6.3 2.9-1.2-2.6-6.2h5.6z" fill="#1f1b18" stroke="#fff" strokeWidth="1.3" strokeLinejoin="round" />
            </svg>
          </span>
        )}
      </div>
    </div>
  )
}
