'use client'
import { useEffect, useState } from 'react'
import Tilt from './Tilt'
import Reveal from './Reveal'
import { CERTS, AWARDS } from '@/constants/data'

export default function Recognition() {
  const [open, setOpen] = useState<string | null>(null)
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(null)
    addEventListener('keydown', k); return () => removeEventListener('keydown', k)
  }, [])
  return (
    <section className="sec" id="recognition"><div className="wrap">
      <Reveal><span className="tag">05 / Recognition</span></Reveal>
      <Reveal><h2>Competitions <em>and awards</em></h2></Reveal>
      <div className="certs">
        {CERTS.map((c, i) => (
          <Reveal key={c.src} delay={i * 0.06}>
            <Tilt as="button" className="cert" cursor="View" onClick={() => setOpen(c.src)}>
              <span className="cimg"><img src={c.src} alt={c.alt} /></span>
              <span className="ccap"><b>{c.title}</b><small>{c.sub}</small></span>
            </Tilt>
          </Reveal>
        ))}
      </div>
      <ol className="awards">
        {AWARDS.map((a, i) => (
          <Reveal as="li" key={a.t} delay={(i % 3) * 0.04}><div className="aw"><span className="at"><b>{a.t}</b><span>{a.d}</span></span><time>{a.when}</time></div></Reveal>
        ))}
      </ol>
      <div className={`lb${open ? ' on' : ''}`} role="dialog" aria-label="Certificate" onClick={() => setOpen(null)}>{open && <img src={open} alt="Certificate enlarged" />}</div>
    </div></section>
  )
}
