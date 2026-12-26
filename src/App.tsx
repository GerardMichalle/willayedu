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
import ExperienceSurvey from './components/ExperienceSurvey'
import ScrollToTop from './components/ScrollToTop'
import ChatWidget from './components/ChatWidget'

export default function App() {
  if (window.location.pathname === '/admin/encuesta') {
    return <SurveyDashboard />
  }

  if (window.location.pathname === '/terminos-y-condiciones') {
    return <Terms />
  }

  if (window.location.pathname === '/politica-de-privacidad') {
    return <Privacy />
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
