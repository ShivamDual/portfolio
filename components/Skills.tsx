import { SKILLS_A, SKILLS_B, type Skill } from '@/constants/data'

const Row = ({ items, rev }: { items: Skill[]; rev?: boolean }) => (
  <div className={`track${rev ? ' rev' : ''}`}>
    {[...items, ...items].map((s, i) => (
      <div className="chip" key={i}><em style={{ ['--c' as string]: s.c }}>{s.t}</em>{s.n}</div>
    ))}
  </div>
)
export default function Skills() {
  return <div className="skills" aria-label="Skills"><Row items={SKILLS_A} /><Row items={SKILLS_B} rev /></div>
}
