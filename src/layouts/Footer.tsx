import { type MouseEvent } from 'react'
import { Mail } from 'lucide-react'
import Logo from '../components/Logo'
import Container from '../components/Container'
import Reveal from '../components/Reveal'
import StoreBadges from '../components/StoreBadges'
import { EMAIL, EMAIL_URL, INSTAGRAM_URL, NAV_LINKS, TIKTOK_URL, YOUTUBE_URL } from '../lib/constants'
import { PAGINAS } from '../lib/paginas'

const TikTokIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M16.6 5.82c-.9-.88-1.42-2.07-1.46-3.32h-3.14v13.6a2.7 2.7 0 1 1-1.9-2.58V10.4a5.86 5.86 0 0 0-1.06-.1A5.9 5.9 0 1 0 15 16.1a5.85 5.85 0 0 0 .1-1.08V9.28a8.9 8.9 0 0 0 4.9 1.47V7.62a5.9 5.9 0 0 1-3.4-1.8z" />
  </svg>
)

// En el inicio baja suave hasta la sección. En otra página la sección no está y el enlace ("/#seccion") lleva al inicio
const scrollToSection = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
  const destino = document.querySelector(href)
  if (!destino) return
  event.preventDefault()
  destino.scrollIntoView({ behavior: 'smooth', block: 'start' })
  window.history.replaceState(null, '', window.location.pathname + window.location.search)
}

// Las páginas de un tema, con enlaces de verdad para que Google las encuentre desde cualquier página
const SOLUCIONES = PAGINAS.map((p) => ({ href: p.ruta, label: p.producto === 'editor' ? 'Editor PDF en línea' : p.etiqueta }))

const InstagramIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className={className} aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4.2" />
    <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
  </svg>
)

const YouTubeIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className={className} aria-hidden="true">
    <rect x="2.2" y="4.8" width="19.6" height="14.4" rx="4.4" />
    <path d="M10 8.9v6.2l5.3-3.1z" fill="currentColor" strokeWidth={1} strokeLinejoin="round" />
  </svg>
)

export default function Footer() {
  return (
    <footer className="border-t border-line bg-white">
      <Container className="py-14 max-sm:pb-36">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <Reveal className="flex flex-col gap-4">
            <Logo className="h-8 w-8" withWordmark />
            <p className="max-w-xs text-sm leading-relaxed text-ink-soft">
              Asistencia, comunicados y reportes para tu institución educativa, en un solo
              lugar
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Willay en Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink-soft transition-colors hover:border-brand-dark/30 hover:text-brand"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a
                href={TIKTOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Willay en TikTok"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink-soft transition-colors hover:border-brand-dark/30 hover:text-brand"
              >
                <TikTokIcon className="h-4 w-4" />
              </a>
              <a
                href={YOUTUBE_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Willay Academy en YouTube"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink-soft transition-colors hover:border-brand-dark/30 hover:text-brand"
              >
                <YouTubeIcon className="h-4 w-4" />
              </a>
            </div>

          </Reveal>

          <Reveal delay={100} className="flex flex-col gap-3">
            <span className="text-sm font-semibold text-ink">Producto</span>
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={`/${link.href}`}
                onClick={(event) => scrollToSection(event, link.href)}
                className="text-sm text-ink-soft transition-colors hover:text-ink"
              >
                {link.label}
              </a>
            ))}
          </Reveal>

          <Reveal delay={150} className="flex flex-col gap-3">
            <span className="text-sm font-semibold text-ink">Soluciones</span>
            {SOLUCIONES.map((link) => (
              <a key={link.href} href={link.href} className="text-sm text-ink-soft transition-colors hover:text-ink">
                {link.label}
              </a>
            ))}
          </Reveal>

          <Reveal delay={200} className="flex flex-col gap-3">
            <span className="text-sm font-semibold text-ink">Contacto</span>
            <a
              href={EMAIL_URL}
              className="flex select-text items-center gap-2 text-sm text-ink-soft transition-colors hover:text-ink"
            >
              <Mail className="h-4 w-4" strokeWidth={1.8} />
              {EMAIL}
            </a>

            <div className="mt-2">
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-ink-faint">
                Descarga la app
              </p>
              <StoreBadges heightClass="h-[27px]" className="mt-3" />
            </div>
          </Reveal>
        </div>

        <Reveal delay={150} className="mt-12 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs leading-relaxed text-ink-apagado">
            © {new Date().getFullYear()} Willay. Todos los derechos reservados
            <br />
            Cumplimos la Ley N.° 29733 de Protección de Datos Personales del Perú
          </p>
          <div className="flex gap-6">
            <a href="/politica-de-privacidad" className="text-xs text-ink-faint transition-colors hover:text-ink-soft">Política de privacidad</a>
            <a href="/terminos-y-condiciones" className="text-xs text-ink-faint transition-colors hover:text-ink-soft">Términos y condiciones</a>
          </div>
        </Reveal>
      </Container>
    </footer>
  )
}