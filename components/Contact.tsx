import Reveal from './Reveal'
import Magnetic from './Magnetic'
import { SITE, RESUME } from '@/constants/data'
import { Flags } from './Navbar'

export function Contact() {
  return (
    <section className="sec" id="contact"><div className="wrap">
      <Reveal><span className="tag">07 / Contact</span></Reveal>
      <Reveal><p className="say">Working on flood warning, school software or digital safety in Nepal? <em>Let’s talk.</em></p></Reveal>
      <Reveal><a className="mail" href={`mailto:${SITE.email}`} data-cursor="Write">{[...SITE.email].map((c, i) => <span key={i} style={{ ['--i' as string]: i }}>{c}</span>)}</a></Reveal>
      <Reveal><div className="cta"><Magnetic><a className="btn" href={SITE.github}>GitHub</a></Magnetic><Magnetic><a className="btn" href={SITE.linkedin}>LinkedIn</a></Magnetic><Magnetic><a className="btn" href={RESUME} download>Resume</a></Magnetic></div></Reveal>
    </div></section>
  )
}
export function Footer() {
  return <footer><div className="strip" aria-hidden="true"><Flags /></div>© 2026 {SITE.name}. Kathmandu, Nepal.</footer>
}
