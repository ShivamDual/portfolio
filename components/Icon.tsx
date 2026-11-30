import icons from '@/constants/icons.json'
import type { Skill } from '@/constants/data'

type Ico = { p: string; h: string }
const lum = (hex: string) => { const n = parseInt(hex.slice(1), 16); return (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255 }

/** Real brand glyph (simple-icons, CC0) tinted in its brand colour; dark brands fall back to white. */
export default function Icon({ s, size = 34 }: { s: Skill; size?: number }) {
  const i = s.icon ? (icons as Record<string, Ico>)[s.icon] : undefined
  if (!i) return <span className="mono" style={{ fontSize: size * 0.34 }}>{s.mono ?? s.n.slice(0, 2)}</span>
  return <svg viewBox="0 0 24 24" width={size} height={size} fill={lum(i.h) < 0.22 ? '#eef1f6' : i.h} role="img" aria-label={s.n}><path d={i.p} /></svg>
}
