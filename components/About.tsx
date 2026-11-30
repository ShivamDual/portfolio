import Reveal from './Reveal'
import { PHOTO, RESUME } from '@/constants/data'

export default function About() {
  return (
    <section className="sec" id="about"><div className={`wrap about${PHOTO ? ' has-photo' : ''}`}>
      {PHOTO && <Reveal><img className="portrait" src={PHOTO} alt="Shivam Prasad Raut" /></Reveal>}
      <div>
        <Reveal><span className="kick">About</span></Reveal>
        <Reveal><h2>Building for problems close to home</h2></Reveal>
        <Reveal><p className="big">I’m Shivam, a Grade 12 student at Kathmandu Model College, originally from Mirchaiya in Siraha. I build software for what I see around me: glacial lakes that grow through the monsoon, rural classrooms without internet, food that goes to waste, and scams that catch ordinary people. I also mentor other students in programming. I’m applying for undergraduate computer science, and I want to work in MLOps and then do a PhD.</p></Reveal>
        <Reveal><ul className="facts">
          <li>Grade 12 Science (PCM + Computer Science), Kathmandu Model College, graduating August 2027</li>
          <li>Mentor to 51+ students in programming and problem-solving</li>
          <li>English, Nepali (native) and Hindi</li>
        </ul></Reveal>
        <Reveal><div className="cta" style={{ opacity: 1, animation: 'none' }}><a className="btn pri" href={RESUME} download>Download resume</a><a className="btn" href="#work">See my work</a></div></Reveal>
      </div>
    </div></section>
  )
}
