import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { Analytics } from '@vercel/analytics/react'

// Cada página llega ya escrita en el HTML, para que Google la lea. React la vuelve a dibujar encima, igual, y desde ahí todo es interactivo
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App ruta={window.location.pathname} />
    {/* Visitas en Vercel Analytics, anónimas. El panel de la encuesta no se cuenta */}
    <Analytics beforeSend={(evento) => (new URL(evento.url).pathname.startsWith('/admin/') ? null : evento)} />
  </StrictMode>,
)
