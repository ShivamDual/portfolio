'use client'
import { useEffect, useRef } from 'react'
import * as THREE from 'three'

const hash = (x: number, y: number) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s) }
const vn = (x: number, y: number) => {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf)
  return hash(xi, yi) * (1 - u) * (1 - v) + hash(xi + 1, yi) * u * (1 - v) + hash(xi, yi + 1) * (1 - u) * v + hash(xi + 1, yi + 1) * u * v
}
const fbm = (x: number, y: number) => { let a = 0.5, f = 1, s = 0; for (let i = 0; i < 5; i++) { s += a * vn(x * f, y * f); f *= 2; a *= 0.5 } return s }
/** A wandering valley between high ridges. */
const H = (x: number, z: number) => {
  const d = Math.abs(x - Math.sin(z * 0.035) * 9)
  let m = Math.min(1, Math.max(0, (d - 5) / 38)); m = m * m * (3 - 2 * m)
  const r = 1 - Math.abs(fbm(x * 0.02 + 3, z * 0.02) * 2 - 1)
  return (fbm(x * 0.03, z * 0.03) * 0.5 + r * r * 0.95) * m * 46 + vn(x * 0.2, z * 0.2) * 0.4
}

export default function Terrain() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const fillRef = useRef<HTMLDivElement>(null)
  const valRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current!
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    const small = Math.min(innerWidth, innerHeight) < 700
    let renderer: THREE.WebGLRenderer
    try { renderer = new THREE.WebGLRenderer({ canvas, antialias: !small }) }
    catch { document.documentElement.classList.add('nogl'); return }
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, small ? 1.5 : 2))
    const BG = 0x060d1c
    renderer.setClearColor(BG)
    const scene = new THREE.Scene()
    scene.fog = new THREE.FogExp2(BG, small ? 0.0095 : 0.0078)
    const cam = new THREE.PerspectiveCamera(55, 1, 0.5, 900)

    const C = small ? 100 : 170, R = small ? 56 : 96
    const pos = new Float32Array(C * R * 3), col = new Float32Array(C * R * 3)
    const lo = new THREE.Color(0x3fb7c4), hi = new THREE.Color(0xeaf0f1), tmp = new THREE.Color()
    for (let j = 0; j < R; j++) for (let i = 0; i < C; i++) {
      const x = -130 + 260 * i / (C - 1), z = -170 + 210 * j / (R - 1), h = H(x, z), k = (j * C + i) * 3
      pos[k] = x; pos[k + 1] = h; pos[k + 2] = z
      tmp.copy(lo).lerp(hi, Math.pow(Math.min(1, h / 46), 1.15))
      col[k] = tmp.r; col[k + 1] = tmp.g; col[k + 2] = tmp.b
    }
    const tri: number[] = [], seg: number[] = []
    for (let j = 0; j < R - 1; j++) for (let i = 0; i < C - 1; i++) {
      const a = j * C + i, b = a + 1, c = a + C, d = c + 1
      tri.push(a, c, b, b, c, d); seg.push(a, b)
    }
    const position = new THREE.BufferAttribute(pos, 3)
    const gTri = new THREE.BufferGeometry(); gTri.setAttribute('position', position); gTri.setIndex(tri)
    const gLine = new THREE.BufferGeometry(); gLine.setAttribute('position', position)
    gLine.setAttribute('color', new THREE.BufferAttribute(col, 3)); gLine.setIndex(seg)
    const solid = new THREE.Mesh(gTri, new THREE.MeshBasicMaterial({ color: BG, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 }))
    const lines = new THREE.LineSegments(gLine, new THREE.LineBasicMaterial({ vertexColors: true }))
    const terrain = new THREE.Group(); terrain.add(solid, lines); scene.add(terrain)

    const water = new THREE.Mesh(new THREE.PlaneGeometry(500, 500).rotateX(-Math.PI / 2),
      new THREE.MeshBasicMaterial({ color: 0x4fe3d0, transparent: true, opacity: 0.5, depthWrite: false, side: THREE.DoubleSide }))
    water.renderOrder = 2; scene.add(water)

    const N = small ? 700 : 1700, sp = new Float32Array(N * 3)
    for (let i = 0; i < N; i++) {
      const u = Math.random() * Math.PI * 2, v = Math.acos(Math.random() * 0.95 + 0.02), r = 520
      sp[i * 3] = r * Math.sin(v) * Math.cos(u); sp[i * 3 + 1] = r * Math.cos(v) * 0.9 + 20; sp[i * 3 + 2] = r * Math.sin(v) * Math.sin(u)
    }
    const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(sp, 3))
    const stars = new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xcfe3e8, size: small ? 1.3 : 1.6, sizeAttenuation: false, fog: false, transparent: true, opacity: 0.85 }))
    scene.add(stars)


    const tex = (stops: [number, string][]) => {
      const c = document.createElement('canvas'); c.width = c.height = 256
      const g = c.getContext('2d')!, gr = g.createRadialGradient(128, 128, 0, 128, 128, 128)
      stops.forEach(([o, col]) => gr.addColorStop(o, col)); g.fillStyle = gr; g.fillRect(0, 0, 256, 256)
      return new THREE.CanvasTexture(c)
    }
    const sprite = (t: THREE.Texture, s: number, x: number, y: number, z: number, o: number) => {
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, opacity: o, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }))
      sp.scale.set(s, s, 1); sp.position.set(x, y, z); scene.add(sp); return sp
    }
    sprite(tex([[0, 'rgba(79,227,208,.9)'], [0.4, 'rgba(40,120,160,.35)'], [1, 'rgba(6,13,28,0)']]), 520, 0, 40, -185, 0.55)
    sprite(tex([[0, 'rgba(255,185,77,.55)'], [1, 'rgba(255,185,77,0)']]), 150, 70, 62, -190, 0.9)
    sprite(tex([[0, '#fff'], [0.55, 'rgba(255,248,230,.95)'], [0.6, 'rgba(255,248,230,0)']]), 30, 70, 62, -189, 1)
    const lakeA = new THREE.Color(0x4fe3d0), lakeB = new THREE.Color(0xff5a78), lakeC = new THREE.Color()
    let mx = 0, my = 0, cx = 0, cy = 0, target = 0, prog = 0, raf = 0
    const t0 = performance.now()
    const resize = () => { renderer.setSize(innerWidth, innerHeight, false); cam.aspect = innerWidth / innerHeight; cam.fov = cam.aspect < 1 ? 72 : 55; cam.updateProjectionMatrix() }
    const onMove = (e: PointerEvent) => { mx = e.clientX / innerWidth * 2 - 1; my = e.clientY / innerHeight * 2 - 1 }
    const onScroll = () => { const m = document.documentElement.scrollHeight - innerHeight; target = m > 0 ? Math.min(1, Math.max(0, scrollY / m)) : 0 }
    addEventListener('resize', resize); addEventListener('pointermove', onMove); addEventListener('scroll', onScroll, { passive: true })
    resize(); onScroll()

    const frame = (now: number) => {
      const t = (now - t0) / 1000
      const intro = reduce ? 1 : 1 - Math.pow(1 - Math.min(1, t / 2.8), 3)
      prog += (target - prog) * (reduce ? 1 : 0.07)
      cx += (mx - cx) * 0.05; cy += (my - cy) * 0.05
      terrain.scale.y = 0.001 + 0.999 * intro
      const z = 34 - prog * 128, valley = Math.sin(z * 0.035) * 9
      cam.position.set(valley * 0.7 + cx * 4, 15 - prog * 6 - cy * 2 + (1 - intro) * 10, z)
      cam.lookAt(Math.sin((z - 60) * 0.035) * 9 * 0.7 + cx * 6, 7, z - 60)
      water.position.y = (3 + prog * 17) * intro
      lakeC.copy(lakeA).lerp(lakeB, Math.pow(prog, 1.6)); (water.material as THREE.MeshBasicMaterial).color.copy(lakeC)
      if (fillRef.current) { fillRef.current.style.height = (prog * 100).toFixed(1) + '%'; fillRef.current.style.background = '#' + lakeC.getHexString() }
      if (valRef.current) valRef.current.textContent = '+' + (prog * 14).toFixed(1) + ' m'
      stars.rotation.y = reduce ? 0 : t * 0.004 + prog * 0.15
      renderer.render(scene, cam)
      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)

    return () => {
      cancelAnimationFrame(raf)
      removeEventListener('resize', resize); removeEventListener('pointermove', onMove); removeEventListener('scroll', onScroll)
      gTri.dispose(); gLine.dispose(); sg.dispose(); renderer.dispose()
    }
  }, [])

  return (
    <>
      <canvas id="gl" ref={canvasRef} aria-hidden="true" />
      <aside id="gauge" aria-hidden="true"><span>Lake level</span><div className="tube"><div className="fill" ref={fillRef} /></div><b ref={valRef}>+0.0 m</b></aside>
    </>
  )
}
