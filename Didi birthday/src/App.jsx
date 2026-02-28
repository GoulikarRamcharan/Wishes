import { useState, useEffect } from 'react'
import ParticleCanvas from './components/ParticleCanvas'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Stats from './components/Stats'
import ReasonsSection from './components/ReasonsSection'
import TypewriterConfession from './components/TypewriterConfession'
import Gallery from './components/Gallery'
import ThisOrThat from './components/ThisOrThat'
import Wishes from './components/Wishes'
import CakeSection from './components/CakeSection'
import Footer from './components/Footer'
import ConfettiOverlay from './components/ConfettiOverlay'

function App() {
  const [showConfetti, setShowConfetti] = useState(false)

  useEffect(() => {
    // Trigger confetti on mount after a brief delay
    const timer = setTimeout(() => setShowConfetti(true), 1500)
    const hide = setTimeout(() => setShowConfetti(false), 8000)
    return () => { clearTimeout(timer); clearTimeout(hide) }
  }, [])

  const triggerConfetti = () => {
    setShowConfetti(true)
    setTimeout(() => setShowConfetti(false), 5000)
  }

  return (
    <div className="relative min-h-screen">
      <ParticleCanvas />
      {showConfetti && <ConfettiOverlay />}
      <Navbar />
      <Hero />
      <Stats />
      <ReasonsSection />
      <TypewriterConfession />
      <Gallery />
      <ThisOrThat />
      <Wishes />
      <CakeSection onBlow={triggerConfetti} />
      <Footer />
    </div>
  )
}

export default App
