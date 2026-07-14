import { useCallback, useState } from 'react'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { Process } from './components/Process'
import { WhyLuxeShine } from './components/WhyLuxeShine'
import { PricingEstimator } from './components/PricingEstimator'
import { Footer } from './components/Footer'
import { PageReveal } from './components/PageReveal'
import { CursorGlow } from './components/CursorGlow'

export default function App() {
  const [ready, setReady] = useState(false)
  const onRevealComplete = useCallback(() => setReady(true), [])

  return (
    <>
      <PageReveal onComplete={onRevealComplete} />
      <CursorGlow />
      <Navbar />
      <main>
        <Hero ready={ready} />
        <Process />
        <WhyLuxeShine />
        <PricingEstimator />
      </main>
      <Footer />
    </>
  )
}
