import Reveal from './Reveal'
import Magnetic from './Magnetic'
import { PHOTO, RESUME } from '@/constants/data'

const FACTS = [
  ['School', 'Kathmandu Model College. Grade 12 Science (PCM + Computer Science), graduating August 2027.'],
  ['From', 'Mirchaiya, Siraha. Now in Kathmandu.'],
  ['Mentoring', '51+ students in programming and problem-solving.'],
  ['Languages', 'English, Nepali (native), Hindi.'],
  ['Next', 'Undergraduate computer science, then MLOps and a PhD.'],
]
export default function About() {
  return (
    <section className="sec" id="about"><div className="wrap">
      <Reveal><span className="tag">01 / About</span></Reveal>
      <div className="about">
        <Reveal><p className="quote">I build for what I can see from my own window: lakes that grow, classrooms without internet, food that spoils.</p></Reveal>
        <div>
          {PHOTO && <Reveal><img className="portrait" src={PHOTO} alt="Shivam Prasad Raut" /></Reveal>}
          <Reveal><p className="big">I’m Shivam, a Grade 12 student from Mirchaiya in Siraha. My projects start with a problem I can name, then I find the data and build the tool. I also mentor other students in programming, and I want to work in the part of machine learning that decides whether a model survives real users.</p></Reveal>
          <dl className="facts">
            {FACTS.map(([k, v], i) => <Reveal key={k} delay={i * 0.04}><div><dt>{k}</dt><dd>{v}</dd></div></Reveal>)}
          </dl>
          <Reveal><div className="cta"><Magnetic><a className="btn pri" href={RESUME} download data-cursor="PDF">Download resume</a></Magnetic><Magnetic><a className="btn" href="#work">See my work</a></Magnetic></div></Reveal>
        </div>
      </div>
    </div></section>
  )
}
