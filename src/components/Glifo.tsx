import type { ReactNode } from 'react'

export type NombreGlifo = 'asistencia' | 'qr' | 'avisos' | 'comunicados' | 'reportes' | 'documentos' | 'editor' | 'modulos' | 'accesos'

const lleno = { fill: 'currentColor', stroke: 'none' } as const

// Línea fina y un solo detalle en negro. Salen de cosas propias: la tarjeta de Willay, los puntos del logo en el QR, el aviso que asoma del celular
const DIBUJOS: Record<NombreGlifo, ReactNode> = {
  asistencia: (
    <>
      <rect x="3" y="6.5" width="26" height="19" rx="4.5" />
      <path d="M16.8 6.5h7.7A4.5 4.5 0 0 1 29 11v5.6A11 11 0 0 1 16.8 6.5Z" {...lleno} />
      <path d="M8.5 20.2h6" />
    </>
  ),
  qr: (
    <>
      <rect x="4" y="4" width="9.5" height="9.5" rx="2.8" />
      <rect x="18.5" y="4" width="9.5" height="9.5" rx="2.8" />
      <rect x="4" y="18.5" width="9.5" height="9.5" rx="2.8" />
      <g {...lleno}>
        <circle cx="23.25" cy="19" r="2.3" />
        <circle cx="23.25" cy="27.5" r="2.3" />
        <circle cx="19" cy="23.25" r="2.3" />
        <circle cx="27.5" cy="23.25" r="2.3" />
      </g>
    </>
  ),
  avisos: (
    <>
      <path d="M11 7.5V7a4 4 0 0 1 4-4h9a4 4 0 0 1 4 4v18a4 4 0 0 1-4 4h-9a4 4 0 0 1-4-4v-5" />
      <rect x="3" y="9.5" width="19.5" height="8.5" rx="3.2" {...lleno} />
      <path d="M17.5 25h4" />
    </>
  ),
  comunicados: (
    <>
      <path d="M11.5 12.2 22 6.4v19.2l-10.5-5.8" />
      <path d="M7 11.2h4.5v9.6H7A3.5 3.5 0 0 1 3.5 17.3v-2.6A3.5 3.5 0 0 1 7 11.2Z" {...lleno} />
      <path d="M8.2 21.5v3.3a2.2 2.2 0 0 0 4.4 0v-2.6M26 12.5a5.5 5.5 0 0 1 0 7" />
    </>
  ),
  reportes: (
    <>
      <rect x="3.5" y="17.5" width="6" height="11" rx="2" />
      <rect x="13" y="11" width="6" height="17.5" rx="2" />
      <rect x="21.5" y="2.5" width="8" height="27" rx="2.8" {...lleno} />
    </>
  ),
  documentos: (
    <>
      <path d="M18.5 3H10a4 4 0 0 0-4 4v18a4 4 0 0 0 4 4h12a4 4 0 0 0 4-4V10.5Z" />
      <path d="M18.2 2.2 26.8 10.8H21.2a3 3 0 0 1-3-3Z" {...lleno} />
      <path d="M11 17.5h10M11 22.8h6" />
    </>
  ),
  editor: (
    <>
      <path d="M8.2 17.6 20.8 5a3.2 3.2 0 0 1 4.5 0l1.7 1.7a3.2 3.2 0 0 1 0 4.5L14.4 23.8" />
      <path d="M8.4 16.7 15.3 23.6 6.3 26.6a.7.7 0 0 1-.9-.9Z" {...lleno} />
      <path d="M18.5 27.5h9" />
    </>
  ),
  modulos: (
    <>
      <rect x="3.5" y="3.5" width="10.5" height="10.5" rx="3" />
      <rect x="3.5" y="18" width="10.5" height="10.5" rx="3" />
      <rect x="18" y="18" width="10.5" height="10.5" rx="3" />
      <circle cx="23.25" cy="8.75" r="6.2" {...lleno} />
    </>
  ),
  accesos: (
    <>
      <path d="M14.7 3.3a3.5 3.5 0 0 1 2.6 0l7.4 2.9A2.8 2.8 0 0 1 26.5 8.8v6.7c0 6.2-3.7 11-9.1 13.3a3.5 3.5 0 0 1-2.8 0C9.2 26.5 5.5 21.7 5.5 15.5V8.8a2.8 2.8 0 0 1 1.8-2.6Z" />
      <path d="M16 10.5a3.6 3.6 0 0 1 1.7 6.8v3.5a1.7 1.7 0 0 1-3.4 0v-3.5a3.6 3.6 0 0 1 1.7-6.8Z" {...lleno} />
    </>
  ),
}

export default function Glifo({ nombre, className = '' }: { nombre: NombreGlifo; className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      {DIBUJOS[nombre]}
    </svg>
  )
}
