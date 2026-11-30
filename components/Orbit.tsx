import Icon from './Icon'
import type { Skill } from '@/constants/data'

const INNER: Skill[] = [{ n: 'Python', icon: 'python' }, { n: 'JavaScript', icon: 'javascript' }, { n: 'React', icon: 'react' }, { n: 'Three.js', icon: 'threedotjs' }, { n: 'Django', icon: 'django' }, { n: 'Git', icon: 'git' }]
const OUTER: Skill[] = [{ n: 'Next.js', icon: 'nextdotjs' }, { n: 'C++', icon: 'cplusplus' }, { n: 'Unity', icon: 'unity' }, { n: 'Go', icon: 'go' }, { n: 'OpenCV', icon: 'opencv' }, { n: 'Blender', icon: 'blender' }, { n: 'Linux', icon: 'linux' }, { n: 'Node.js', icon: 'nodedotjs' }]

const Ring = ({ items, r, cls }: { items: Skill[]; r: number; cls: string }) => (
  <div className={`ring ${cls}`} style={{ ['--r' as string]: `${r}%` }}>
    {items.map((s, i) => (
      <div className="oi" key={s.n} style={{ ['--a' as string]: `${(360 / items.length) * i}deg` }}><div className="ob"><Icon s={s} size={26} /></div></div>
    ))}
  </div>
)
export default function Orbit() {
  return (
    <div className="orbit" aria-hidden="true">
      <div className="orb-line l1" /><div className="orb-line l2" />
      <Ring items={OUTER} r={50} cls="out" /><Ring items={INNER} r={31} cls="in" />
      <div className="core"><svg viewBox="0 0 64 40" width="46"><path d="M2 38 22 8l10 14 8-10 22 26z" fill="none" stroke="#4fe3d0" strokeWidth="2.5" strokeLinejoin="round" /><path d="M2 38h60" stroke="#ff5a78" strokeWidth="2.5" /></svg></div>
    </div>
  )
}
