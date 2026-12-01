import Reveal from './Reveal'
import Magnetic from './Magnetic'
import LakeLab from './LakeLab'
import { LAKES } from '@/constants/data'

export default function Signature() {
  return (
    <section className="sec" id="signature"><div className="wrap sig">
      <div>
        <Reveal><span className="tag">03 / Signature project</span></Reveal>
        <Reveal><h2>Watching Nepal’s glacial lakes <em>from orbit</em></h2></Reveal>
        <Reveal><p className="big">SAR Cosmos pairs NISAR radar, which sees through monsoon cloud, with decades of Landsat history to track how six Himalayan lakes change. It measures growth. It does not forecast floods.</p></Reveal>
        <Reveal><p className="lakelist">{LAKES.join(', ')}.</p></Reveal>
        <Reveal><div className="cta"><Magnetic><a className="btn pri" href="https://shivamdual.github.io/sar-cosmos/" data-cursor="Open">Open the live site</a></Magnetic><Magnetic><a className="btn" href="https://github.com/ShivamDual/sar-cosmos">Code</a></Magnetic></div></Reveal>
      </div>
      <Reveal><LakeLab /></Reveal>
    </div></section>
  )
}
