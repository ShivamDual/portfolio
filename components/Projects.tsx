'use client'
import { useEffect, useRef, useState } from 'react'
import Reveal from './Reveal'
import { PROJECTS, META, type Project } from '@/constants/data'

function Art({ p }: { p: Project }) {
  switch (p.art) {
    case 'sar': return <div className="art"><img className="bn" src="/img/sar-banner.svg" alt="SAR Cosmos: the Himalaya seen from orbit" /><img className="logo" src="/img/sar-logo.png" alt="SAR Cosmos mission patch" /></div>
    case 'shots': return <div className="art"><div className="shots">{['home', 'term', 'dash'].map((n) => <img key={n} src={`/img/shiksha-${n}.jpg`} alt={`Shiksha ${n} screen`} />)}</div></div>
    case 'photo': return <div className="art"><img src="/img/splasob.jpg" alt="Splasob game background" /></div>
    case 'food': return (
      <div className="art"><div className="fc">
        <div className="bx" style={{ left: '8%', top: '22%', width: '34%', height: '54%', color: '#4fe3d0', borderColor: '#4fe3d0' }}><b style={{ background: '#4fe3d0' }}>fresh</b><s /></div>
        <div className="bx" style={{ left: '48%', top: '30%', width: '26%', height: '44%', color: '#ffb94d', borderColor: '#ffb94d' }}><b style={{ background: '#ffb94d' }}>use soon</b><s /></div>
        <div className="bx" style={{ left: '78%', top: '18%', width: '16%', height: '30%', color: '#ff5a78', borderColor: '#ff5a78' }}><b style={{ background: '#ff5a78' }}>spoiled</b><s /></div>
        <div className="scan" /></div></div>
    )
    case 'cyber': return (
      <div className="art"><div className="cs">
        <svg viewBox="0 0 64 72" fill="none" stroke="#4fe3d0" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round"><path d="M32 4 6 14v20c0 17 11 30 26 34 15-4 26-17 26-34V14z" /><path d="m21 36 8 8 15-17" /></svg>
        <div className="tg"><i />Consent: on</div></div></div>
    )
  }
}

export default function Projects() {
  const [open, setOpen] = useState<string | null>('sar')
  const [hover, setHover] = useState<string | null>(null)
  const pv = useRef<HTMLDivElement>(null)
  const pos = useRef({ x: 0, y: 0, cx: 0, cy: 0 })

  useEffect(() => {
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return
    let raf = 0
    const move = (e: PointerEvent) => { pos.current.x = e.clientX; pos.current.y = e.clientY }
    const loop = () => {
      const p = pos.current; p.cx += (p.x - p.cx) * 0.14; p.cy += (p.y - p.cy) * 0.14
      if (pv.current) pv.current.style.transform = `translate3d(${p.cx + 36}px,${p.cy - 120}px,0) rotate(${(p.x - p.cx) * 0.04}deg)`
      raf = requestAnimationFrame(loop)
    }
    addEventListener('pointermove', move); raf = requestAnimationFrame(loop)
    return () => { removeEventListener('pointermove', move); cancelAnimationFrame(raf) }
  }, [])

  return (
    <section className="sec" id="work"><div className="wrap">
      <Reveal><span className="tag">04 / Work</span></Reveal>
      <Reveal><h2>Things I’ve <em>built</em></h2></Reveal>
      <div className="idx">
        {PROJECTS.map((p, i) => (
          <Reveal key={p.id}>
            <article className={`row${open === p.id ? ' open' : ''}`}>
              <button className="rowbtn" aria-expanded={open === p.id} data-cursor={open === p.id ? 'Close' : 'Open'}
                onClick={() => setOpen(open === p.id ? null : p.id)}
                onPointerEnter={(e) => { if (e.pointerType === 'mouse') setHover(p.id) }} onPointerLeave={() => setHover(null)}>
                <span className="n">0{i + 1}</span><h3>{p.title}</h3><span className="meta">{META[p.id]}</span><span className="plus" />
              </button>
              <div className="panel"><div><div className="pbody">
                <div className="pa"><Art p={p} /></div>
                <div>
                  <p>{p.body}</p>
                  <div className="tags">{p.tags.map((t) => <span key={t}>{t}</span>)}</div>
                  {p.note && <p className="note">{p.note}</p>}
                  <div className="links">{p.links.map((l) => <a key={l.label} href={l.href}>{l.label}</a>)}</div>
                </div>
              </div></div></div>
            </article>
          </Reveal>
        ))}
      </div>
      <div className={`pv${hover && open !== hover ? ' on' : ''}`} ref={pv} aria-hidden="true">
        {PROJECTS.map((p) => <div key={p.id} className={`layer${hover === p.id ? ' on' : ''}`}><Art p={p} /></div>)}
      </div>
    </div></section>
  )
}
