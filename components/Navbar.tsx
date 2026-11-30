const FLAGS = ['#2f6fb5', '#eef3f4', '#d6284f', '#3d9a5b', '#e9a93a']
export const Flags = () => <>{FLAGS.map((c) => <i key={c} style={{ background: c }} />)}</>

export default function Navbar() {
  return (
    <header className="bar">
      <a className="mark" href="#top"><span className="flags" aria-hidden="true"><Flags /></span>Shivam Raut</a>
      <nav><a href="#about">About</a><a href="#work">Work</a><a href="#recognition">Recognition</a><a href="#journey">Journey</a></nav>
      <a className="btn pri" href="#contact">Contact</a>
    </header>
  )
}
