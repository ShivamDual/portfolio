import Icon from './Icon'
import Reveal from './Reveal'
import { LANGS, TOOLS, type Skill } from '@/constants/data'

const Wall = ({ items }: { items: Skill[] }) => (
  <div className="wall">
    {items.map((s, i) => (
      <Reveal key={s.n} delay={i * 0.035}><div className="tile"><Icon s={s} /><span>{s.n}</span></div></Reveal>
    ))}
  </div>
)
export default function Skills() {
  return (
    <section className="sec" id="skills"><div className="wrap">
      <Reveal><span className="kick">Toolbox</span></Reveal>
      <Reveal><h2>Languages and tools I build with</h2></Reveal>
      <h3 className="sub">Languages</h3><Wall items={LANGS} />
      <h3 className="sub">Frameworks and tools</h3><Wall items={TOOLS} />
    </div></section>
  )
}
