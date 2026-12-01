'use client'
import { createElement, useRef, type ReactNode } from 'react'

type Props = { className?: string; children: ReactNode; as?: 'div' | 'button'; onClick?: () => void; cursor?: string }

/** Pointer-driven 3D tilt with a light that follows the cursor. */
export default function Tilt({ className = '', children, as = 'div', onClick, cursor }: Props) {
  const ref = useRef<HTMLElement>(null)
  const move = (e: React.PointerEvent) => {
    const el = ref.current
    if (!el || e.pointerType !== 'mouse') return
    const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height
    el.style.setProperty('--mx', x * 100 + '%'); el.style.setProperty('--my', y * 100 + '%')
    el.style.transform = `perspective(900px) rotateX(${(0.5 - y) * 9}deg) rotateY(${(x - 0.5) * 11}deg) translateZ(0)`
  }
  return createElement(as, { ref, className: `tilt ${className}`, onPointerMove: move, onPointerLeave: () => { if (ref.current) ref.current.style.transform = '' }, onClick, 'data-cursor': cursor }, children)
}
