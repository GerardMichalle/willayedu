import type { ReactNode } from 'react'
import { Nfc } from 'lucide-react'
import Logo from './Logo'

/** La tarjeta de Willay por delante, medida en "em" (14 × 8.8). Es la que recorre los tres pasos */
export default function CaraTarjeta({ children }: { children?: ReactNode }) {
  return (
    <>
      <span className="absolute -right-[3em] -top-[4em] h-[11em] w-[11em] rounded-full bg-brand" />
      <span className="absolute left-[1em] top-[1em] flex items-center gap-[0.5em]">
        <Logo className="h-[1.7em] w-[1.7em]" />
        <span className="font-display text-[1.15em] font-semibold leading-none">Willay</span>
      </span>
      <Nfc className="absolute right-[0.9em] top-[0.9em] h-[2em] w-[2em]" strokeWidth={1.6} />
      {children}
    </>
  )
}

export function Titular({ className = '' }: { className?: string }) {
  return (
    <span className={`absolute bottom-[0.95em] left-[1em] block ${className}`}>
      <span className="block text-[1.25em] font-semibold leading-tight">Camila Torres</span>
      <span className="block leading-tight text-white/65">RF-88215</span>
    </span>
  )
}
