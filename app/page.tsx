import Terrain from '@/components/Terrain'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Skills from '@/components/Skills'
import Radar from '@/components/Radar'
import Projects from '@/components/Projects'
import Recognition from '@/components/Recognition'
import Journey from '@/components/Journey'
import { Contact, Footer } from '@/components/Contact'

export default function Page() {
  return (
    <>
      <Terrain />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Radar />
        <Projects />
        <Recognition />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
