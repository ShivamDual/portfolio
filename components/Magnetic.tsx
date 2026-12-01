'use client'
import { useRef, type ReactNode } from 'react'

/** Pulls its child gently toward the mouse. No effect on touch. */
export default function Magnetic({ children, strength = 0.28 }: { children: ReactNode; strength?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse' || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    ref.current.style.transform = `translate(${(e.clientX - (r.left + r.width / 2)) * strength}px,${(e.clientY - (r.top + r.height / 2)) * strength}px)`
  }
  return <span ref={ref} className="mag" onPointerMove={move} onPointerLeave={() => { if (ref.current) ref.current.style.transform = '' }}>{children}</span>
}
