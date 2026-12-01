import Counter from './Counter'
import Magnetic from './Magnetic'
import { SITE, RESUME } from '@/constants/data'

const Word = ({ t }: { t: string }) => <>{[...t].map((c, i) => <span key={i} className="ch" style={{ ['--i' as string]: i }}>{c === ' ' ? '\u00a0' : c}</span>)}</>

export default function Hero() {
  return (
    <section className="hero" id="top"><div className="wrap">
      <p className="coord"><span>Kathmandu, Nepal</span><span>27.72°N 85.32°E</span></p>
      <div className="pill"><i />Global Nominee, NASA Space Apps 2026</div>
      <h1><span className="ln"><span className="a"><Word t="Shivam" /></span></span><span className="ln"><span className="b"><Word t="Prasad Raut" /></span></span></h1>
      <p className="lead">Student developer. I build software for problems close to home: glacial lake floods, school learning, food waste and online scams.</p>
      <div className="cta">
        <Magnetic><a className="btn pri" href="#work" data-cursor="Go">See my work</a></Magnetic>
        <Magnetic><a className="btn" href={RESUME} download>Resume</a></Magnetic>
        <Magnetic><a className="btn" href={`mailto:${SITE.email}`}>Email me</a></Magnetic>
      </div>
      <dl className="figs">
        <div><dt><Counter to={51} suffix="+" /></dt><dd>students mentored</dd></div>
        <div><dt><Counter to={6} /></dt><dd>glacial lakes tracked</dd></div>
        <div><dt><Counter to={7} /></dt><dd>public repositories</dd></div>
      </dl>
      <p className="hint"><i />Scroll. The lake behind me rises.</p>
    </div></section>
  )
}
