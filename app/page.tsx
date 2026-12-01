import Terrain from '@/components/Terrain'
import Cursor from '@/components/Cursor'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Skills from '@/components/Skills'
import Signature from '@/components/Signature'
import Projects from '@/components/Projects'
import Recognition from '@/components/Recognition'
import Journey from '@/components/Journey'
import { Contact, Footer } from '@/components/Contact'

export default function Page() {
  return (
    <>
      <Terrain />
      <Cursor />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Signature />
        <Projects />
        <Recognition />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
