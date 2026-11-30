'use client'
import { useEffect, useState } from 'react'
import Card from './Card'
import Reveal from './Reveal'
import { CERTS, MORE } from '@/constants/data'

export default function Recognition() {
  const [open, setOpen] = useState<string | null>(null)
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(null)
    addEventListener('keydown', k); return () => removeEventListener('keydown', k)
  }, [])
  return (
    <section className="sec" id="recognition"><div className="wrap">
      <Reveal><span className="kick">Recognition</span></Reveal>
      <Reveal><h2>Competitions and awards</h2></Reveal>
      <div className="certs">
        {CERTS.map((c, i) => (
          <Reveal key={c.src} delay={i * 0.06}>
            <Card as="button" className="cert" onClick={() => setOpen(c.src)}>
              <div className="art"><img src={c.src} alt={c.alt} /></div>
              <div className="body"><h3>{c.title}</h3><small>{c.sub}</small></div>
            </Card>
          </Reveal>
        ))}
      </div>
      <div className="mini">
        {MORE.map((m, i) => <Reveal key={m.t} delay={(i % 2) * 0.05}><div><b>{m.t}</b><span>{m.d}</span></div></Reveal>)}
      </div>
      <div className={`lb${open ? ' on' : ''}`} role="dialog" aria-label="Certificate" onClick={() => setOpen(null)}>
        {open && <img src={open} alt="Certificate enlarged" />}
      </div>
    </div></section>
  )
}
