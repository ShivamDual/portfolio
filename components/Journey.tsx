import Reveal from './Reveal'
import { JOURNEY } from '@/constants/data'

export default function Journey() {
  return (
    <section className="sec" id="journey"><div className="wrap">
      <Reveal><span className="kick">Journey</span></Reveal>
      <Reveal><h2>Teaching and mentoring</h2></Reveal>
      <div className="tl">
        {JOURNEY.map((j) => <Reveal key={j.t}><div><small>{j.when}</small><h3>{j.t}</h3><p>{j.d}</p></div></Reveal>)}
      </div>
      <Reveal className="edu">
        <h3 className="d" style={{ margin: 0, fontSize: 22 }}>Where this is going</h3>
        <p>Grade 12, Science (PCM and Computer Science) at Kathmandu Model College, graduating August 2027. I want to work in MLOps, the part of machine learning that decides whether a model survives real users, and then do a PhD.</p>
      </Reveal>
    </div></section>
  )
}
