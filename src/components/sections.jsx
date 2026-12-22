import { useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Lock, Plus } from 'lucide-react'
import { characters, continents, lore, statement } from '../config.js'
import { Crest, Slot } from './art.jsx'

const num = (i) => String(i + 1).padStart(2, '0')

export const Kicker = ({ n, children, className = '' }) => (
  <p className={`label flex items-center gap-3 ${className}`}>
    <span className="font-bold">{n}</span>
    <span className="h-px w-10 bg-current opacity-50" />
    {children}
  </p>
)

/** Section 02's heading. It lives inside the Section 01 wipe, so the wipe reveals it. */
export function StatementHeading() {
  return (
    <>
      <Kicker n="02" className="text-crimson">What sets it apart</Kicker>
      <h2 className="display mt-6 text-[clamp(3rem,min(14.5vw,18svh),12rem)] md:mt-10">
        {statement.lines.map((line, i) => {
          const last = i === statement.lines.length - 1
          const [head, ...rest] = line.split(' ')
          return (
            <span key={line} className="block">
              {last ? <>{head} <span className="block text-crimson">{rest.join(' ')}</span></> : line}
            </span>
          )
        })}
      </h2>
    </>
  )
}

export function Statement() {
  return (
    <section id="pitch" className="relative overflow-x-clip bg-bone px-5 pt-8 pb-36 text-obsidian md:px-12">
      <p className="max-w-2xl text-lg leading-relaxed md:ml-auto md:text-xl">{statement.pitch}</p>
      <ul className="mt-16 grid gap-px bg-obsidian/20 sm:grid-cols-2 lg:grid-cols-4">
        {statement.points.map((pt, i) => (
          <li key={pt.title} className="bg-bone py-6 pr-6 sm:pl-4">
            <span className="label text-crimson">{num(i)}</span>
            <h3 className="display mt-3 text-2xl">{pt.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-obsidian/70">{pt.text}</p>
          </li>
        ))}
      </ul>
      <div className="absolute inset-x-0 bottom-0 h-16 bg-ember [clip-path:polygon(0_100%,100%_0,100%_100%)]" />
    </section>
  )
}

export function Lore() {
  const [open, setOpen] = useState(0)
  const pointer = useRef('')
  return (
    <section id="lore" className="bg-ember py-24">
      <Kicker n="03" className="px-5 text-gold md:px-12">Lore and features</Kicker>
      <div className="mt-10 border-b border-bone/15">
        {lore.map((row, i) => {
          const on = open === i
          return (
            <div key={row.title} className={`border-t border-bone/15 transition-colors duration-500 ${on ? 'bg-crimson' : ''}`}
              onPointerEnter={(e) => e.pointerType === 'mouse' && setOpen(i)}>
              <h3>
                <button type="button" aria-expanded={on} aria-controls={`lore-${i}`} className={`flex w-full items-center gap-4 px-5 pt-6 text-left transition-[padding] duration-500 md:gap-10 md:px-12 md:pt-8 ${on ? 'pb-2' : 'pb-6 md:pb-8'}`}
                  onPointerDown={(e) => { pointer.current = e.pointerType }}
                  onClick={() => {
                    // mouse users already opened it by hovering; don't let the click close it again
                    setOpen(on && pointer.current !== 'mouse' ? -1 : i)
                    pointer.current = ''
                  }}>
                  <span className={`label font-bold ${on ? 'text-bone' : 'text-gold'}`}>{num(i)}</span>
                  <span className="display flex-1 text-[clamp(1.8rem,5.5vw,4.5rem)]">{row.title}</span>
                  <Plus className={`shrink-0 transition-transform duration-300 ${on ? 'rotate-45' : ''}`} />
                </button>
              </h3>
              <div id={`lore-${i}`} inert={!on} className={`grid transition-[grid-template-rows] duration-500 ease-out ${on ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                <div className="overflow-hidden">
                  <div className="flex flex-col gap-6 px-5 pb-8 md:flex-row md:items-start md:justify-between md:px-12 md:pl-[6.7rem]">
                    <p className="max-w-md text-lg leading-relaxed">{row.text}</p>
                    <Slot src={row.image} alt={row.title} label={`Artwork ${num(i)} — 16:9`} className="aspect-video w-full md:w-96" />
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export function Characters() {
  const [index, setIndex] = useState(0)
  const reduced = useReducedMotion()
  const tabs = useRef([])
  const c = characters[index]

  const onKey = (e) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]
    if (!step) return
    e.preventDefault()
    const next = (index + step + characters.length) % characters.length
    setIndex(next)
    tabs.current[next].focus()
  }

  return (
    <section id="characters" className="relative bg-obsidian px-5 py-24 md:px-12">
      <Kicker n="04" className="text-gold">Character dossier</Kicker>
      <div role="tablist" aria-label="Characters" onKeyDown={onKey} className="mt-10 flex gap-px overflow-x-auto border-b border-bone/15">
        {characters.map((ch, i) => (
          <button key={ch.id} ref={(el) => (tabs.current[i] = el)} type="button" role="tab" id={`tab-${ch.id}`} aria-selected={i === index} aria-controls="dossier" tabIndex={i === index ? 0 : -1} onClick={() => setIndex(i)}
            className={`flex shrink-0 items-baseline gap-2 border-b-2 px-4 py-3 transition-colors ${i === index ? 'border-gold text-bone' : 'border-transparent text-bone/45 hover:text-bone'}`}>
            <span className="label text-gold">{num(i)}</span>
            <span className="display text-xl">{ch.tab}</span>
            {ch.locked && <Lock size={13} aria-label="locked" />}
          </button>
        ))}
      </div>

      <div id="dossier" role="tabpanel" aria-labelledby={`tab-${c.id}`} className="mt-10 md:min-h-[34rem]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={c.id} className="grid items-center gap-8 md:grid-cols-[minmax(0,24rem)_1fr] md:gap-16"
            initial={{ opacity: 0, x: reduced ? 0 : 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: reduced ? 0 : -40 }} transition={{ duration: 0.25 }}>
            <div className="relative mx-auto w-full max-w-sm overflow-hidden [clip-path:polygon(0_0,100%_0,100%_92%,88%_100%,0_100%)]">
              <Slot src={c.image} alt={c.locked ? 'Unrevealed character' : c.name} label={c.locked ? 'Sealed — 3:4' : `${c.tab} portrait — 3:4`} className={`aspect-[3/4] w-full ${c.locked ? 'blur-[2px]' : ''}`} />
              {c.locked && (
                <>
                  <svg viewBox="0 0 300 400" className="absolute inset-0 h-full w-full blur-md" aria-hidden="true">
                    <path fill="#050406" d="M150 70c-34 0-52 26-52 62 0 24 9 42 22 54l-6 18c-50 14-72 50-80 196h232c-8-146-30-182-80-196l-6-18c13-12 22-30 22-54 0-36-18-62-52-62zM104 100 60 34l20 62zM196 100l44-66-20 62z" />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="label cut bg-crimson px-4 py-3 text-center font-bold">Meet in Volume 1</span>
                  </div>
                </>
              )}
            </div>
            <div>
              <p className="label text-gold">{c.role}</p>
              <h3 className="display mt-4 text-[clamp(3rem,8vw,7rem)]">{c.name}</h3>
              <Crest className="my-6 w-24 text-crimson" />
              <p className="max-w-lg text-lg leading-relaxed text-bone/80">{c.text}</p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}

export function WorldMap() {
  const [id, setId] = useState('orbinus')
  const sel = continents.find((c) => c.id === id)
  const center = continents[0]
  const points = continents.slice(1)
  // pentagram: join every second point
  const star = [0, 2, 4, 1, 3].map((i) => `${points[i].x},${points[i].y}`).join(' ')

  return (
    <section id="world" className="bg-ember px-5 py-24 md:px-12">
      <Kicker n="05" className="text-gold">The world</Kicker>
      <h2 className="display mt-8 text-[clamp(2.6rem,7vw,6rem)]">Beyond the<br />horizon.</h2>
      <div className="mt-10 grid items-center gap-10 lg:grid-cols-[minmax(0,40rem)_1fr]">
        <svg viewBox="0 0 600 600" className="mx-auto w-full max-w-xl" role="group" aria-label="World map">
          <circle cx="300" cy="300" r="230" fill="none" stroke="#f2efe9" strokeOpacity="0.12" strokeDasharray="2 8" />
          <polygon points={star} fill="none" stroke="#e5a93b" strokeOpacity="0.35" />
          {points.map((pt) => <line key={pt.id} x1={center.x} y1={center.y} x2={pt.x} y2={pt.y} stroke="#f2efe9" strokeOpacity="0.12" />)}
          {continents.map((c) => {
            const on = c.id === id
            const r = c.id === center.id ? 46 : 32
            const name = c.charted ? c.name : 'Uncharted'
            return (
              <g key={c.id} transform={`translate(${c.x} ${c.y})`} role="button" tabIndex={0} aria-pressed={on} aria-label={name} className="node cursor-pointer"
                onClick={() => setId(c.id)} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), setId(c.id))}>
                <circle r={r + 16} fill="transparent" />
                <path d={`M0 ${-r}L${r * 0.87} ${-r / 2}V${r / 2}L0 ${r}L${-r * 0.87} ${r / 2}V${-r / 2}Z`}
                  fill={on ? '#b8252a' : '#121014'} stroke={c.charted ? '#e5a93b' : '#f2efe9'} strokeOpacity={c.charted ? 1 : 0.35} strokeWidth={on ? 3 : 1.5} strokeDasharray={c.charted ? undefined : '5 5'} />
                <text y="5" textAnchor="middle" fill="#f2efe9" fontSize="18" className="font-mono">{c.charted ? (c.id === center.id ? '◆' : '▲') : '?'}</text>
                <text y={r + 22} textAnchor="middle" fill="#f2efe9" fillOpacity={c.charted ? 1 : 0.45} fontSize="18" letterSpacing="2" className="font-mono uppercase">
                  {/* one word per line, so long names stay inside the map */}
                  {name.split(' ').map((word, i) => <tspan key={word} x="0" dy={i ? 20 : 0}>{word}</tspan>)}
                </text>
              </g>
            )
          })}
        </svg>

        <div aria-live="polite" className="cut border border-bone/15 bg-obsidian p-7 lg:max-w-md">
          <p className="label text-gold">{sel.charted ? 'Charted' : 'No record'}</p>
          <h3 className="display mt-3 text-4xl">{sel.charted ? sel.name : 'Uncharted'}</h3>
          <p className="mt-4 text-bone/80">{sel.note ?? 'This continent has not been revealed yet.'}</p>
          <dl className="mt-6 grid gap-4 border-t border-bone/15 pt-5">
            <div><dt className="label text-bone/50">Mana environment</dt><dd className="mt-1">{sel.mana ?? '—'}</dd></div>
            <div><dt className="label text-bone/50">Guardian beast</dt><dd className="mt-1">{sel.beast ?? '—'}</dd></div>
          </dl>
        </div>
      </div>
    </section>
  )
}
