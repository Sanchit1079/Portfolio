import Navbar from './components/Navbar'
import NeuronJourney from './components/NeuronJourney'
import ErrorBoundary from './components/ErrorBoundary'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Education from './components/Education'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="relative min-h-screen">
      {/* Fixed 3D neuron dive — scroll flies the camera through the network */}
      <ErrorBoundary fallback={null}>
        <NeuronJourney />
      </ErrorBoundary>

      {/* Readability scrim: darkens the center (behind text), keeps edges bright
          so the dive still shows around the content. */}
      <div className="pointer-events-none fixed inset-0 z-[1] bg-[radial-gradient(ellipse_75%_60%_at_50%_45%,rgba(5,6,10,0.82)_0%,rgba(5,6,10,0.45)_55%,transparent_100%)]" />

      {/* Content floats above the 3D */}
      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Education />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  )
}
