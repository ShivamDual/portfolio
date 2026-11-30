'use client'
import { createElement, useRef, type ReactNode } from 'react'

type Props = { className?: string; children: ReactNode; as?: 'article' | 'button'; onClick?: () => void; flat?: boolean }

/** Glass card with a pointer-following glow and a light 3D tilt (desktop only). */
export default function Card({ className = '', children, as = 'article', onClick, flat }: Props) {
  const ref = useRef<HTMLElement>(null)
  const move = (e: React.PointerEvent) => {
    const el = ref.current
    if (!el || e.pointerType !== 'mouse') return
    const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height
    el.style.setProperty('--mx', x * 100 + '%'); el.style.setProperty('--my', y * 100 + '%')
    if (!flat) el.style.transform = `perspective(900px) rotateX(${(0.5 - y) * 5}deg) rotateY(${(x - 0.5) * 6}deg) translateY(-4px)`
  }
  const leave = () => { if (ref.current) ref.current.style.transform = '' }
  return createElement(as, { ref, className: `card ${className}`, onPointerMove: move, onPointerLeave: leave, onClick }, children)
}
