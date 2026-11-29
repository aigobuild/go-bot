import { useLayoutEffect, useState } from 'react'
import { LINKS } from './data'

export default function Wires({ positions, version }) {
  const [paths, setPaths] = useState([])

  useLayoutEffect(() => {
    const next = LINKS.map(([a, b]) => {
      const A = positions[a], B = positions[b]
      if (!A || !B) return null
      const x1 = A.right, y1 = A.y + A.height / 2
      const x2 = B.left, y2 = B.y + B.height / 2
      const dx = Math.max(50, (x2 - x1) * 0.55)
      return `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`
    }).filter(Boolean)
    setPaths(next)
  }, [positions, version])

  return (
    <svg className="wires" aria-hidden="true">
      <defs>
        <linearGradient id="lineGlow" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="rgba(255,255,255,.05)" />
          <stop offset="50%" stopColor="rgba(255,255,255,.22)" />
          <stop offset="100%" stopColor="rgba(255,255,255,.05)" />
        </linearGradient>
      </defs>
      {paths.map((d, i) => (
        <g key={i}>
          <path d={d} stroke="url(#lineGlow)" strokeWidth="2" fill="none" />
          <path className="wire-dash" d={d} stroke="rgba(255,255,255,.18)" strokeWidth="1" fill="none" strokeDasharray="10" />
        </g>
      ))}
    </svg>
  )
}
