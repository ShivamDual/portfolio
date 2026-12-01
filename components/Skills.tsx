'use client'
import Icon from './Icon'
import Reveal from './Reveal'
import { LANGS, TOOLS, type Skill } from '@/constants/data'

const Grid = ({ items }: { items: Skill[] }) => (
  <div className="sk">
    {items.map((s) => (
      <div className="cell" key={s.n}
        onPointerMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty('--mx', e.clientX - r.left + 'px'); e.currentTarget.style.setProperty('--my', e.clientY - r.top + 'px') }}>
        <Icon s={s} size={34} /><span>{s.n}</span>
      </div>
    ))}
  </div>
)
export default function Skills() {
  return (
    <section className="sec" id="toolbox"><div className="wrap">
      <Reveal><span className="tag">02 / Toolbox</span></Reveal>
      <Reveal><h2>What I build <em>with</em></h2></Reveal>
      <Reveal><h3 className="sub">Languages</h3></Reveal><Reveal><Grid items={LANGS} /></Reveal>
      <Reveal><h3 className="sub">Tools and platforms</h3></Reveal><Reveal><Grid items={TOOLS} /></Reveal>
    </div></section>
  )
}
