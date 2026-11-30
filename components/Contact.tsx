import Reveal from './Reveal'
import { SITE, RESUME } from '@/constants/data'
import { Flags } from './Navbar'

export function Contact() {
  return (
    <section className="sec" id="contact"><div className="wrap">
      <Reveal className="end">
        <p>Working on flood warning, school software or digital safety in Nepal? Let’s talk.</p>
        <div className="cta"><a className="btn pri" href={`mailto:${SITE.email}`}>{SITE.email}</a><a className="btn" href={RESUME} download>Resume</a><a className="btn" href={SITE.github}>GitHub</a><a className="btn" href={SITE.linkedin}>LinkedIn</a></div>
      </Reveal>
    </div></section>
  )
}
export function Footer() {
  return <footer><div className="strip" aria-hidden="true"><Flags /></div>© 2026 {SITE.name}. Kathmandu, Nepal.</footer>
}
