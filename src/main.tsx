import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

// Cada página llega ya escrita en el HTML, para que Google la lea. React la vuelve a dibujar encima, igual, y desde ahí todo es interactivo
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App ruta={window.location.pathname} />
  </StrictMode>,
)
