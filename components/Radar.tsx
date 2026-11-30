import Reveal from './Reveal'
import { LAKES } from '@/constants/data'

const POS = [[62, 30], [28, 38], [44, 66], [74, 58], [34, 20], [58, 78]]
export default function Radar() {
  return (
    <section className="sec" id="radar"><div className="wrap radar-grid">
      <div>
        <Reveal><span className="kick">Signature project</span></Reveal>
        <Reveal><h2>Watching Nepal’s glacial lakes from orbit</h2></Reveal>
        <Reveal><p className="big">SAR Cosmos pairs NISAR radar, which sees through monsoon cloud, with decades of Landsat history. It tracks how six Himalayan lakes change. It measures growth. It does not forecast floods.</p></Reveal>
        <Reveal><ul className="lakes">{LAKES.map((l) => <li key={l}>{l}</li>)}</ul></Reveal>
        <Reveal><div className="cta" style={{ opacity: 1, animation: 'none' }}><a className="btn pri" href="https://shivamdual.github.io/sar-cosmos/">Open the live site</a><a className="btn" href="https://github.com/ShivamDual/sar-cosmos">Code</a></div></Reveal>
      </div>
      <Reveal>
        <div className="radar" role="img" aria-label="Animated radar sweep over six glacial lakes. Schematic, not to scale.">
          <div className="rr r1" /><div className="rr r2" /><div className="rr r3" /><div className="cross" /><div className="sweep" />
          {POS.map(([x, y], i) => <div key={i} className="blip" style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${i * 0.7}s` }}><i /><span>{LAKES[i]}</span></div>)}
        </div>
        <p className="cap">Schematic, not to scale.</p>
      </Reveal>
    </div></section>
  )
}
