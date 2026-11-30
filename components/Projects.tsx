import Card from './Card'
import Reveal from './Reveal'
import { PROJECTS, type Project } from '@/constants/data'

function Art({ p }: { p: Project }) {
  switch (p.art) {
    case 'sar': return <div className="art"><img className="bn" src="/img/sar-banner.svg" alt="SAR Cosmos: a galaxy, a nebula and the Himalaya seen from orbit" /><img className="logo" src="/img/sar-logo.png" alt="SAR Cosmos mission patch" /></div>
    case 'shots': return <div className="art"><div className="shots">{['home', 'term', 'dash'].map((n) => <img key={n} src={`/img/shiksha-${n}.jpg`} alt={`Shiksha ${n} screen`} />)}</div></div>
    case 'photo': return <div className="art"><img src="/img/splasob.jpg" alt="Splasob game background" /></div>
    case 'food': return (
      <div className="art"><div className="fc">
        <div className="bx" style={{ left: '8%', top: '22%', width: '34%', height: '54%', color: '#4fe3d0', borderColor: '#4fe3d0' }}><b style={{ background: '#4fe3d0' }}>fresh</b><s /></div>
        <div className="bx" style={{ left: '48%', top: '30%', width: '26%', height: '44%', color: '#ffb94d', borderColor: '#ffb94d' }}><b style={{ background: '#ffb94d' }}>use soon</b><s /></div>
        <div className="bx" style={{ left: '78%', top: '18%', width: '16%', height: '30%', color: '#ff5a78', borderColor: '#ff5a78' }}><b style={{ background: '#ff5a78' }}>spoiled</b><s /></div>
        <div className="scan" /></div></div>
    )
    case 'cyber': return (
      <div className="art"><div className="cs">
        <svg viewBox="0 0 64 72" fill="none" stroke="#4fe3d0" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round"><path d="M32 4 6 14v20c0 17 11 30 26 34 15-4 26-17 26-34V14z" /><path d="m21 36 8 8 15-17" /></svg>
        <div className="tg"><i />Consent: on</div></div></div>
    )
  }
}

export default function Projects() {
  return (
    <section className="sec" id="work"><div className="wrap">
      <Reveal><span className="kick">Projects</span></Reveal>
      <Reveal><h2>Things I’ve built</h2></Reveal>
      <div className="grid">
        {PROJECTS.map((p, i) => (
          <Reveal key={p.id} delay={(i % 2) * 0.06} className={p.span}>
            <Card className={`${p.span === 'c12' ? 'feat' : ''}`} flat={p.span === 'c12'}>
              <Art p={p} />
              <div className="body">
                <h3>{p.title}</h3>
                <p>{p.body}</p>
                <div className="tags">{p.tags.map((t) => <span key={t}>{t}</span>)}</div>
                {p.note && <p style={{ color: 'var(--muted)', fontSize: 15 }}>{p.note}</p>}
                <div className="links">{p.links.map((l) => <a key={l.label} href={l.href}>{l.label}</a>)}</div>
              </div>
            </Card>
          </Reveal>
        ))}
      </div>
      <p style={{ color: 'var(--muted)', fontSize: 15, maxWidth: '54ch', margin: '36px 0 0' }}>The lake behind this page rises as you scroll. That is what a glacial lake outburst does, and what SAR Cosmos exists to watch.</p>
    </div></section>
  )
}
