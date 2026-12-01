'use client'
import { useEffect, useRef, useState } from 'react'

const FLAGS = ['#2f6fb5', '#eef3f4', '#d6284f', '#3d9a5b', '#e9a93a']
export const Flags = () => <>{FLAGS.map((c) => <i key={c} style={{ background: c }} />)}</>
const LINKS = [['About', '#about'], ['Toolbox', '#toolbox'], ['Work', '#work'], ['Recognition', '#recognition'], ['Journey', '#journey']]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const prog = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const f = () => { const m = document.documentElement.scrollHeight - innerHeight; if (prog.current) prog.current.style.transform = `scaleX(${m > 0 ? scrollY / m : 0})` }
    addEventListener('scroll', f, { passive: true }); f()
    return () => removeEventListener('scroll', f)
  }, [])
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; return () => { document.body.style.overflow = '' } }, [open])
  return (
    <>
      <header className="bar">
        <a className="mark" href="#top" onClick={() => setOpen(false)}><span className="flags" aria-hidden="true"><Flags /></span>Shivam Raut</a>
        <nav className="navl" aria-label="Sections">{LINKS.map(([n, h]) => <a key={n} href={h}>{n}</a>)}</nav>
        <a className="btn pri sm" href="#contact">Contact</a>
        <button className={`burger${open ? ' on' : ''}`} aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}><i /><i /></button>
        <div className="prog" ref={prog} />
      </header>
      <div className={`menu${open ? ' on' : ''}`} aria-hidden={!open}>
        {[...LINKS, ['Contact', '#contact']].map(([n, h], i) => <a key={n} href={h} onClick={() => setOpen(false)} style={{ ['--i' as string]: i }}><small>0{i + 1}</small>{n}</a>)}
      </div>
    </>
  )
}
