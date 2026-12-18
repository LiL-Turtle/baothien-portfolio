import { Layout } from '@/components/layout'
import { Hero, Metrics, Work, Skills, About, Contact } from '@/components/sections'

export default function App() {
  return (
    <Layout>
      <Hero />
      <Metrics />
      <Work />
      <Skills />
      <About />
      <Contact />
    </Layout>
  )
}
