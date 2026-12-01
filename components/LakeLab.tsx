'use client'
import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { fbm } from '@/lib/noise'

const sm = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t) }
/** An invented glacial-lake basin with a moraine dam on the east side and a channel below it. Illustrative only. */
const H = (x: number, z: number) => {
  const r = Math.hypot(x, z) / 28
  let h = Math.min(26 * Math.pow(r, 2.2) - 6, 26) + (fbm(x * 0.09 + 5, z * 0.09) - 0.5) * 11 * Math.min(1, r * 1.4)
  h += 4 * Math.exp(-((x - 21) ** 2) / 10) * Math.exp(-(z * z) / 160)
  const ch = Math.exp(-(z * z) / 36) * sm(23, 30, x)
  return h * (1 - ch) + (2.5 - (x - 23) * 0.3) * ch
}
let CREST = -99
for (let x = 19; x <= 23; x += 0.5) for (let z = -3; z <= 3; z += 0.5) CREST = Math.max(CREST, H(x, z))
let FLOOR = 99
for (let x = -6; x <= 6; x += 1) for (let z = -6; z <= 6; z += 1) FLOOR = Math.min(FLOOR, H(x, z))
const LOW = FLOOR + 0.6, HIGH = CREST + 2.5

export default function LakeLab() {
  const wrap = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const api = useRef<{ set: (f: number) => void } | null>(null)
  const [f, setF] = useState(0.4)
  const fRef = useRef(f); fRef.current = f
  const raf = useRef(0)

  useEffect(() => {
    const el = canvas.current!, box = wrap.current!
    let renderer: THREE.WebGLRenderer
    try { renderer = new THREE.WebGLRenderer({ canvas: el, antialias: true, alpha: true }) } catch { return }
    const small = innerWidth < 760
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2))
    const scene = new THREE.Scene()
    const cam = new THREE.PerspectiveCamera(38, 1, 1, 400)
    cam.position.set(-70, 78, 72)
    const SEG = small ? 80 : 120
    const geo = new THREE.PlaneGeometry(70, 70, SEG, SEG).rotateX(-Math.PI / 2)
    const pos = geo.attributes.position, n = pos.count
    const base = new Float32Array(n * 3), w = new Float32Array(n), col = new Float32Array(n * 3)
    const lo = new THREE.Color(0x143a46), hi = new THREE.Color(0xa9c6d0), edge = new THREE.Color(0x0a1530), c = new THREE.Color()
    for (let i = 0; i < n; i++) {
      const x = pos.getX(i), z = pos.getZ(i), d = Math.hypot(x, z), cut = sm(31, 34, d), h = H(x, z) * (1 - cut) - 10 * cut
      pos.setY(i, h)
      c.copy(lo).lerp(hi, Math.pow(Math.min(1, Math.max(0, (h + 6) / 32)), 1.1)).lerp(edge, cut)
      base[i * 3] = c.r; base[i * 3 + 1] = c.g; base[i * 3 + 2] = c.b
      w[i] = Math.exp(-(z * z) / 40) * sm(21, 27, x)
    }
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3)); geo.computeVertexNormals()
    const terrain = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ vertexColors: true }))
    const wire = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: 0x4fe3d0, wireframe: true, transparent: true, opacity: 0.2 }))
    scene.add(terrain, wire, new THREE.AmbientLight(0xbfd8e6, 0.5))
    const sun = new THREE.DirectionalLight(0xfff0d6, 1.35); sun.position.set(-40, 45, -10); scene.add(sun)
    const water = new THREE.Mesh(new THREE.CircleGeometry(26, 72).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x4fe3d0, transparent: true, opacity: 0.62, side: THREE.DoubleSide, depthWrite: false }))
    scene.add(water)
    const rose = new THREE.Color(0xff5a78), cyan = new THREE.Color(0x4fe3d0), tmp = new THREE.Color()
    const set = (fr: number) => {
      const level = LOW + fr * (HIGH - LOW), over = Math.min(1, Math.max(0, (level - CREST) / 2.5))
      water.position.y = level
      ;(water.material as THREE.MeshBasicMaterial).color.copy(tmp.copy(cyan).lerp(rose, over * 0.5))
      for (let i = 0; i < n; i++) {
        const k = w[i] * over
        col[i * 3] = base[i * 3] + (rose.r - base[i * 3]) * k; col[i * 3 + 1] = base[i * 3 + 1] + (rose.g - base[i * 3 + 1]) * k; col[i * 3 + 2] = base[i * 3 + 2] + (rose.b - base[i * 3 + 2]) * k
      }
      geo.attributes.color.needsUpdate = true
    }
    api.current = { set }; set(fRef.current)

    const controls = new OrbitControls(cam, el)
    el.style.touchAction = 'pan-y'
    controls.enableZoom = false; controls.enablePan = false; controls.enableDamping = true
    controls.autoRotate = !matchMedia('(prefers-reduced-motion: reduce)').matches; controls.autoRotateSpeed = 0.7
    controls.minPolarAngle = 0.35; controls.maxPolarAngle = 1.2; controls.target.set(4, 0, 0)

    const resize = () => { const r = box.getBoundingClientRect(); renderer.setSize(r.width, r.height, false); cam.aspect = r.width / r.height; cam.updateProjectionMatrix() }
    const ro = new ResizeObserver(resize); ro.observe(box); resize()
    let visible = true
    const io = new IntersectionObserver((e) => { visible = e[0].isIntersecting }); io.observe(box)
    const loop = () => { if (visible) { controls.update(); renderer.render(scene, cam) } raf.current = requestAnimationFrame(loop) }
    raf.current = requestAnimationFrame(loop)
    return () => { cancelAnimationFrame(raf.current); ro.disconnect(); io.disconnect(); controls.dispose(); geo.dispose(); renderer.dispose(); api.current = null }
  }, [])

  useEffect(() => { api.current?.set(f) }, [f])
  const level = LOW + f * (HIGH - LOW), pct = Math.round(((level - FLOOR) / (CREST - FLOOR)) * 100)
  const state = pct > 100 ? ['over', 'Overtopping. The flood path below the dam is lit.'] : pct > 92 ? ['near', 'At the crest. One more push and it spills.'] : pct > 60 ? ['mid', 'Water is climbing the dam wall.'] : ['low', 'The lake sits well below the dam crest.']
  const run = () => {
    const t0 = performance.now(), from = Math.min(f, 0.25)
    const step = (now: number) => { const p = Math.min(1, (now - t0) / 6500); setF(from + (1 - from) * (1 - Math.pow(1 - p, 2))); if (p < 1) requestAnimationFrame(step) }
    requestAnimationFrame(step)
  }
  return (
    <div className="lab">
      <div className="labview" ref={wrap} data-cursor="Drag"><canvas ref={canvas} aria-label="Interactive 3D model of a glacial lake and its moraine dam. Drag to rotate." /></div>
      <div className="labui">
        <div className="labrow"><label htmlFor="lvl">Lake level</label><b className={state[0]}>{pct}% of dam height</b></div>
        <input id="lvl" type="range" min="0" max="1" step="0.005" value={f} onChange={(e) => setF(parseFloat(e.target.value))} />
        <p className={`labmsg ${state[0]}`}>{state[1]}</p>
        <div className="labrow"><button className="btn sm" onClick={run}>Run the rise</button><span className="cap">Illustrative model, not a forecast. Drag to rotate.</span></div>
      </div>
    </div>
  )
}
