import { useCallback, useEffect, useRef } from 'react'
import Logo from './Logo'

const CADA_MS = 6500

/** El logo del menú: se abre al cargar, gira al pasar el mouse y, si `giraSolo`, da un cuarto de vuelta de vez en cuando */
export default function LogoVivo({ giraSolo }: { giraSolo: boolean }) {
  const caja = useRef<HTMLSpanElement>(null)

  // Un cuarto de vuelta lo deja igual que estaba, así nunca se nota dónde termina
  const girar = useCallback(() => {
    const logo = caja.current?.querySelector('svg')
    if (!logo || document.hidden || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (logo.getAnimations().some((a) => a.playState === 'running')) return
    logo.animate(
      [
        { transform: 'rotate(0deg) scale(1)', easing: 'cubic-bezier(0.45, 0, 0.6, 1)' },
        { transform: 'rotate(38deg) scale(0.8)', offset: 0.42, easing: 'cubic-bezier(0.2, 0.7, 0.2, 1)' },
        { transform: 'rotate(90deg) scale(1)' },
      ],
      { duration: 1150 },
    )
  }, [])

  useEffect(() => {
    if (!giraSolo) return
    const reloj = setInterval(girar, CADA_MS)
    return () => clearInterval(reloj)
  }, [giraSolo, girar])

  return (
    <span ref={caja} onPointerEnter={girar} className="logo-vivo inline-flex">
      <Logo className="h-9 w-9 lg:h-10 lg:w-10" withWordmark />
    </span>
  )
}
