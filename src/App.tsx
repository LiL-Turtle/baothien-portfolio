import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { Metrics } from './components/Metrics'
import { Work } from './components/Work'
import { Skills } from './components/Skills'
import { About } from './components/About'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'

export default function App() {
  return (
    <>
      <Nav />
      <span id="top" />
      <Hero />
      <Metrics />
      <Work />
      <Skills />
      <About />
      <Contact />
      <Footer />
    </>
  )
}
