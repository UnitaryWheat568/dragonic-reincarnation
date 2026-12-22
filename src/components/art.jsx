import { useEffect, useId, useRef } from 'react'
import { motion, useMotionValue, useReducedMotion, useTransform } from 'motion/react'
import { wingGeometry } from '../wing.js'

const WingPath = ({ geo, pick, ...props }) => <motion.path d={useTransform(geo, pick)} {...props} />

/** Layered draconic wings. `spread` is a MotionValue 0..1, `drift` pushes the pair apart (viewBox units). */
export function Wings({ spread, drift, className = '' }) {
  const fill = useId()
  const geo = useTransform(spread, wingGeometry)
  const zero = useMotionValue(0)
  const right = drift ?? zero
  const left = useTransform(right, (v) => -v)

  const wing = (
    <>
      {[0, 1, 2, 3].map((i) => (
        <WingPath key={i} geo={geo} pick={(g) => g.membranes[i]} fill={`url(#${fill})`} stroke="#3a2630" strokeWidth="1.5" opacity={i % 2 ? 0.82 : 0.95} />
      ))}
      {/* no outlines: overlapping bones merge into one smooth shape */}
      <WingPath geo={geo} pick={(g) => g.bones} fill="#2a2029" />
      <WingPath geo={geo} pick={(g) => g.knuckles} fill="#2a2029" />
      {/* a wide faint copy under the core = cheap glow, no SVG filters */}
      <WingPath geo={geo} pick={(g) => g.glow} style={{ fill: 'var(--element)' }} opacity="0.13" />
      <WingPath geo={geo} pick={(g) => g.veins} style={{ fill: 'var(--element)' }} opacity="0.85" />
    </>
  )

  return (
    <svg viewBox="-800 -520 1600 900" className={className} aria-hidden="true">
      <defs>
        <radialGradient id={fill} gradientUnits="userSpaceOnUse" cx="0" cy="-60" r="760">
          <stop offset="0" style={{ stopColor: 'var(--element)' }} stopOpacity="0.42" />
          <stop offset="0.38" stopColor="#4a141c" />
          <stop offset="1" stopColor="#141015" />
        </radialGradient>
      </defs>
      <motion.g style={{ x: right }}>{wing}</motion.g>
      <motion.g style={{ x: left }}>
        <g transform="scale(-1 1)">{wing}</g>
      </motion.g>
    </svg>
  )
}

/** Small wing emblem used on cards, dividers and the footer. */
export function Crest({ className = 'w-16' }) {
  // inner edge (9,2)→(5.25,14) runs parallel to the diamond's lower side, 4 units away
  const half = 'M9 2 27 -16 63 -22 49 -12 67 -6 47 -2 55 10 35 6 33 18 21 8 5.25 14Z'
  return (
    <svg viewBox="-70 -26 140 48" className={className} fill="currentColor" aria-hidden="true">
      <path d={half} />
      <path d={half} transform="scale(-1 1)" />
      <path d="M0 -12 5 2 0 18 -5 2Z" />
    </svg>
  )
}

/** Dragon eye whose iris follows the cursor. */
export function DragonEye({ className = '' }) {
  const svg = useRef(null)
  const iris = useRef(null)
  const reduced = useReducedMotion()
  const id = useId()

  useEffect(() => {
    if (reduced) return
    const move = (e) => {
      const r = svg.current.getBoundingClientRect()
      const dx = e.clientX - (r.left + r.width / 2)
      const dy = e.clientY - (r.top + r.height / 2)
      const d = Math.hypot(dx, dy) || 1
      const k = Math.min(1, d / 320)
      iris.current.style.transform = `translate(${(dx / d) * 22 * k}px, ${(dy / d) * 9 * k}px)`
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [reduced])

  const lids = 'M-110 0C-70 -54 40 -66 110 -6C50 52 -60 56 -110 0Z'
  return (
    <svg ref={svg} viewBox="-120 -70 240 140" className={className} role="img" aria-label="A dragon eye">
      <defs>
        <clipPath id={`${id}c`}><path d={lids} /></clipPath>
        <radialGradient id={`${id}i`}>
          <stop offset="0" stopColor="#fff3c9" />
          <stop offset="0.35" style={{ stopColor: 'var(--element)' }} />
          <stop offset="0.85" style={{ stopColor: 'var(--element)' }} stopOpacity="0.75" />
          <stop offset="1" stopColor="#2a0d0d" />
        </radialGradient>
      </defs>
      <path d={lids} fill="#140b0c" />
      <g clipPath={`url(#${id}c)`}>
        <g ref={iris} style={{ transition: 'transform 0.25s ease-out' }}>
          <circle r="50" fill={`url(#${id}i)`} />
          <path d="M0 -44C9 -18 9 18 0 44C-9 18 -9 -18 0 -44Z" fill="#0a0506" />
          <circle cx="-14" cy="-16" r="5" fill="#fff" opacity="0.8" />
        </g>
      </g>
      <path d={lids} className="vein" strokeWidth="2.5" />
      <path d="M-116 -6C-70 -68 50 -76 116 -20" className="vein" strokeWidth="1" opacity="0.5" />
    </svg>
  )
}

/** Mana motes drawn out of the air toward the centre. */
export function Particles({ color }) {
  const ref = useRef(null)
  const colorRef = useRef(color)
  const redraw = useRef(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    colorRef.current = color
    redraw.current?.()
  }, [color])

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    let w, h, motes, raf, visible = true

    const spawn = (scatter) => {
      const angle = Math.random() * Math.PI * 2
      const max = Math.hypot(w, h) / 2
      return { angle, r: max * (scatter ? Math.random() : 0.75 + Math.random() * 0.35), speed: 0.15 + Math.random() * 0.45, size: 0.6 + Math.random() * 1.8, phase: Math.random() * 6 }
    }
    const draw = (time = 0) => {
      ctx.clearRect(0, 0, w, h)
      ctx.fillStyle = colorRef.current
      for (let i = 0; i < motes.length; i++) {
        const m = motes[i]
        if (!reduced) {
          m.r -= m.speed
          m.angle += 0.0012 + 0.25 / (m.r + 200) / 3
          if (m.r < 60) motes[i] = spawn(false)
        }
        const x = w / 2 + Math.cos(m.angle) * m.r
        const y = h / 2 + Math.sin(m.angle) * m.r * 0.75
        const a = Math.min(1, (m.r - 60) / 160) * (0.45 + 0.35 * Math.sin(time / 700 + m.phase))
        if (a <= 0) continue
        ctx.globalAlpha = a * 0.22
        ctx.beginPath(); ctx.arc(x, y, m.size * 3.5, 0, 7); ctx.fill()
        ctx.globalAlpha = a
        ctx.beginPath(); ctx.arc(x, y, m.size, 0, 7); ctx.fill()
      }
    }
    const loop = (time) => { draw(time); raf = requestAnimationFrame(loop) }
    const run = () => {
      cancelAnimationFrame(raf)
      if (reduced) draw()
      else if (visible) raf = requestAnimationFrame(loop)
    }
    const resize = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2)
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      motes = Array.from({ length: w < 700 ? 60 : 130 }, () => spawn(true))
      run()
    }

    redraw.current = reduced ? () => draw() : null
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; run() })
    io.observe(canvas)
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect() }
  }, [reduced])

  return <canvas ref={ref} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true" />
}

/** Image slot: real art when `src` is set, a labelled placeholder frame until then. */
export function Slot({ src, alt, label, className = '', contain = false }) {
  if (src) return <img src={src} alt={alt} loading="lazy" className={`${contain ? 'object-contain' : 'object-cover'} ${className}`} />
  return (
    <div className={`slot relative flex flex-col items-center justify-end overflow-hidden border border-bone/15 p-4 text-center ${className}`}>
      <Crest className="absolute top-1/2 left-1/2 w-2/3 -translate-x-1/2 -translate-y-1/2 text-bone/[0.07]" />
      {['top-2 left-2 border-t border-l', 'top-2 right-2 border-t border-r', 'bottom-2 left-2 border-b border-l', 'bottom-2 right-2 border-b border-r'].map((c) => (
        <span key={c} className={`absolute h-3 w-3 border-gold/60 ${c}`} />
      ))}
      <span className="label relative leading-relaxed text-bone/60">[ {label} ]</span>
    </div>
  )
}
