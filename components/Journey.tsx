import Reveal from './Reveal'
import { JOURNEY } from '@/constants/data'

export default function Journey() {
  return (
    <section className="sec" id="journey"><div className="wrap">
      <Reveal><span className="tag">06 / Journey</span></Reveal>
      <Reveal><h2>Teaching <em>and mentoring</em></h2></Reveal>
      <ol className="tl2">
        {JOURNEY.map((j) => <Reveal as="li" key={j.t}><div className="tj"><time>{j.when}</time><div><h3>{j.t}</h3><p>{j.d}</p></div></div></Reveal>)}
      </ol>
      <Reveal><p className="aim">Next: undergraduate computer science, then MLOps, the part of machine learning that decides whether a model survives real users, and then a PhD.</p></Reveal>
    </div></section>
  )
}
