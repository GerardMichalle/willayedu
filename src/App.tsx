import Navbar from './layouts/Navbar'
import Footer from './layouts/Footer'
import Hero from './sections/Hero'
import TrustBar from './sections/TrustBar'
import Significado from './sections/Significado'
import EditorPDF from './sections/EditorPDF'
import ProblemSolution from './sections/ProblemSolution'
import Features from './sections/Features'
import InteractiveShowcase from './sections/InteractiveShowcase'
import HowItWorks from './sections/HowItWorks'
import Academy from './sections/Academy'
import MobileApp from './sections/MobileApp'
import FAQ from './sections/FAQ'
import Terms from './pages/Terms'
import Privacy from './pages/Privacy'
import SurveyDashboard from './pages/SurveyDashboard'
import PaginaTema from './pages/PaginaTema'
import ExperienceSurvey from './components/ExperienceSurvey'
import ScrollToTop from './components/ScrollToTop'
import ChatWidget from './components/ChatWidget'
import { PAGINAS_POR_RUTA } from './lib/paginas'

// La ruta llega de afuera: en el navegador es la dirección de la página y, al armar la web, la que se está generando
export default function App({ ruta }: { ruta: string }) {
  const actual = ruta.replace(/\/+$/, '') || '/'

  if (actual === '/admin/encuesta') {
    return <SurveyDashboard />
  }

  if (actual === '/terminos-y-condiciones') {
    return <Terms />
  }

  if (actual === '/politica-de-privacidad') {
    return <Privacy />
  }

  const pagina = PAGINAS_POR_RUTA[actual]
  if (pagina) {
    return <PaginaTema pagina={pagina} />
  }

  return (
    <div className="flex min-h-screen flex-col select-none bg-warm">
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <Significado />
        <EditorPDF />
        <ProblemSolution />
        <Features />
        <InteractiveShowcase />
        <HowItWorks />
        <Academy />
        <MobileApp />
        <FAQ />
      </main>
      <Footer />
      <ExperienceSurvey />
      <ScrollToTop />
      <ChatWidget />
    </div>
  )
}
