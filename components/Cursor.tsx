'use client'
import { useEffect, useRef } from 'react'

/** Desktop-only cursor: a dot plus a ring that grows and shows a label over [data-cursor] elements. */
export default function Cursor() {
  const ref = useRef<HTMLDivElement>(null)
  const lab = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const el = ref.current!
    document.documentElement.classList.add('has-cur')
    let x = -100, y = -100, cx = x, cy = y, raf = 0
    const move = (e: PointerEvent) => {
      x = e.clientX; y = e.clientY
      const t = e.target as Element | null
      const c = t?.closest?.('[data-cursor]') as HTMLElement | null
      el.classList.toggle('big', !!c); el.classList.toggle('link', !c && !!t?.closest?.('a,button,input'))
      if (lab.current) lab.current.textContent = c?.dataset.cursor ?? ''
    }
    const loop = () => { cx += (x - cx) * 0.2; cy += (y - cy) * 0.2; el.style.transform = `translate3d(${cx}px,${cy}px,0)`; raf = requestAnimationFrame(loop) }
    addEventListener('pointermove', move); raf = requestAnimationFrame(loop)
    return () => { removeEventListener('pointermove', move); cancelAnimationFrame(raf); document.documentElement.classList.remove('has-cur') }
  }, [])
  return <div className="cur" ref={ref} aria-hidden="true"><i /><span ref={lab} /></div>
}
