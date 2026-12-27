// Archivo solo para armar la web, la recarga rápida del modo desarrollo no lo usa
/* oxlint-disable react/only-export-components */
import { renderToString } from 'react-dom/server'
import App from './App'

export { RUTAS_PUBLICAS, cabezaHtml } from './lib/seo'

// Lo usa scripts/prerender.mjs al armar la web: devuelve el HTML de una página, el mismo que después dibuja el navegador
export function render(ruta: string) {
  return renderToString(<App ruta={ruta} />)
}
