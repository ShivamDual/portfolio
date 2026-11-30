import Counter from './Counter'
import Orbit from './Orbit'
import { SITE, RESUME } from '@/constants/data'

export default function Hero() {
  return (
    <section className="hero" id="top"><Orbit /><div className="wrap">
      <div className="pill"><i />Global Nominee, NASA Space Apps 2026</div>
      <h1 className="d"><span className="ln"><span>Shivam</span></span><span className="ln"><span>Prasad Raut</span></span></h1>
      <p className="lead">Student developer in Kathmandu. I build software for problems close to home: glacial lake floods, school learning, food waste and online scams.</p>
      <div className="cta"><a className="btn pri" href="#work">See my work</a><a className="btn" href={RESUME} download>Resume</a><a className="btn" href={`mailto:${SITE.email}`}>Email me</a></div>
      <div className="stats">
        <div className="stat"><Counter to={51} suffix="+" /><span>students mentored</span></div>
        <div className="stat"><Counter to={6} /><span>glacial lakes tracked</span></div>
        <div className="stat"><Counter to={7} /><span>public repositories</span></div>
      </div>
    </div></section>
  )
}
