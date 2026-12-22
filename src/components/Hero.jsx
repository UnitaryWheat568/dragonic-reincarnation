import { useRef, useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { ChevronDown, Droplet, Flame, Menu, Mountain, Wind, X, Zap } from 'lucide-react'
import { awakening, elements, hero, nav, site } from '../config.js'
import { DragonEye, Particles, Wings } from './art.jsx'
import { StatementHeading } from './sections.jsx'

export function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-bone/10 bg-obsidian/85 backdrop-blur-sm">
      <div className="flex h-14 items-center justify-between gap-3 px-4 md:px-8">
        <a href="#top" className="label whitespace-nowrap font-bold">
          Ryuu Tensei <span className="text-crimson">//</span> <span className="font-jp">{site.kanji}</span>
        </a>
        <nav className="flex items-center gap-3 lg:gap-7" aria-label="Main">
          <div id="menu" className={`${open ? 'flex' : 'hidden'} absolute inset-x-0 top-14 flex-col gap-5 border-b border-bone/10 bg-obsidian p-6 lg:static lg:flex lg:flex-row lg:gap-7 lg:border-0 lg:bg-transparent lg:p-0`}>
            {nav.map((n) => (
              <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="label text-bone/70 hover:text-gold">{n.label}</a>
            ))}
          </div>
          <a href="#editions" className="label cut bg-gold px-3 py-2.5 font-bold whitespace-nowrap text-obsidian hover:bg-bone md:px-5">
            Buy<span className="hidden sm:inline"> / Pre-order</span>
          </a>
          <button type="button" className="p-1 lg:hidden" aria-expanded={open} aria-controls="menu" aria-label="Menu" onClick={() => setOpen(!open)}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>
      </div>
    </header>
  )
}

const ICONS = { fire: Flame, water: Droplet, wind: Wind, earth: Mountain, lightning: Zap }

export function ElementToggle({ value, onChange }) {
  return (
    <div role="group" aria-label="Element" className="fixed right-3 bottom-3 z-30 flex gap-1 border border-bone/15 bg-obsidian/90 p-1 md:right-5 md:bottom-5">
      {elements.map((el) => {
        const Icon = ICONS[el.id] ?? Flame
        const on = value === el.id
        return (
          <button key={el.id} type="button" title={el.label} aria-label={el.label} aria-pressed={on} onClick={() => onChange(el.id)}
            className="flex h-8 w-8 items-center justify-center border transition-colors"
            style={{ color: on ? '#0a0a0d' : el.color, background: on ? el.color : 'transparent', borderColor: on ? el.color : 'transparent' }}>
            <Icon size={15} />
          </button>
        )
      })}
    </div>
  )
}

export function Hero({ color }) {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const still = useMotionValue(1)
  const p = reduced ? still : scrollYProgress

  const spread = useTransform(p, [0, 0.6], [reduced ? 1 : 0.34, 1])
  const drift = useTransform(p, [0.15, 0.8], [0, reduced ? 0 : 70])
  const wingY = useTransform(p, [0, 1], ['0%', reduced ? '0%' : '-4%'])
  const introOpacity = useTransform(p, [0.08, 0.32], [1, 0])
  const topY = useTransform(p, [0, 0.35], ['0%', '-60%'])
  const bottomY = useTransform(p, [0, 0.35], ['0%', '60%'])
  const eyeScale = useTransform(p, [0.2, 0.6], [0.8, 1.3])
  const eyeY = useTransform(p, [0.2, 0.6], ['0%', '-19%'])
  const titleOpacity = useTransform(p, [0.42, 0.66], [0, 1])
  const titleY = useTransform(p, [0.42, 0.66], [40, 0])

  const headline = 'display text-center text-[clamp(3.6rem,13vw,11rem)] drop-shadow-[0_4px_24px_rgb(0_0_0/0.9)]'

  // wings and eye share this box, so the eye keeps its place between them on every screen
  const stage = 'w-full shrink-0 md:w-[min(98vw,170svh)]'

  const title = (
    <>
      <h2 className="display text-[clamp(2.4rem,7vw,6rem)]">{site.title}</h2>
      <p className="mt-2 font-jp text-lg tracking-[0.6em] text-element">{site.kanji}</p>
      <p className="mx-auto mt-3 max-w-md text-sm text-bone/70 italic md:text-base">“{site.tagline}”</p>
    </>
  )

  return (
    <section id="top" ref={ref} className={reduced ? 'relative' : 'relative h-[240svh]'}>
      <div className="sticky top-0 h-svh min-h-[560px] overflow-hidden bg-[radial-gradient(ellipse_at_center,#1c1218,var(--color-obsidian)_70%)]">
        <Particles color={color} />
        <motion.div style={{ y: wingY }} className="absolute inset-0 flex items-center justify-center">
          <Wings spread={spread} drift={drift} className={stage} />
        </motion.div>

        {/* character art, once hero.image is set in config.js */}
        {hero.image && (
          <motion.div style={{ opacity: reduced ? 0.35 : introOpacity }} className="absolute top-1/2 left-1/2 aspect-[3/4] w-[min(52vw,34.5svh)] -translate-x-1/2 -translate-y-[46%]">
            <img src={hero.image} alt="Raynar with wings spread" className="h-full w-full object-contain" />
          </motion.div>
        )}

        {/* central motif */}
        <motion.div style={{ y: wingY }} className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className={`relative aspect-[16/9] ${stage}`}>
            <motion.div style={{ scale: eyeScale, y: eyeY }} className="absolute top-[34.6%] left-[40%] w-[20%]">
              {/* until there is art: a soft dark halo behind the eye */}
              {!hero.image && <div aria-hidden="true" className="absolute top-1/2 left-1/2 aspect-[4/5] w-[125%] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(closest-side,rgb(5_4_7/0.85)_40%,color-mix(in_srgb,var(--element)_13%,transparent)_70%,transparent)]" />}
              <DragonEye className="relative w-full drop-shadow-[0_0_28px_var(--element)]" />
            </motion.div>
          </div>
        </motion.div>

        <h1 className="sr-only">{site.title} ({site.romaji}, {site.kanji}) by {site.author}: {hero.headline.join(' ')}</h1>
        <motion.div aria-hidden="true" style={reduced ? undefined : { opacity: introOpacity, y: topY }} className="absolute inset-x-0 top-[4.5rem]">
          <p className={headline}>{hero.headline[0]}</p>
          <p className="mt-1 text-center font-jp text-sm tracking-[0.8em] text-element">{site.kanji}</p>
        </motion.div>
        <motion.div aria-hidden="true" style={reduced ? undefined : { opacity: introOpacity, y: bottomY }} className="absolute inset-x-0 bottom-[4.5rem]">
          <p className={headline}>{hero.headline[1]}</p>
        </motion.div>

        {!reduced && (
          <motion.div style={{ opacity: introOpacity }} className="absolute bottom-16 left-4 hidden flex-col items-center gap-2 md:bottom-6 md:left-8 md:flex">
            <span className="label text-bone/60">Scroll</span>
            <ChevronDown size={18} className="cue" />
          </motion.div>
        )}

        {!reduced && (
          <motion.div style={{ opacity: titleOpacity, y: titleY }} className="absolute inset-x-0 bottom-[9svh] px-6 text-center drop-shadow-[0_4px_20px_rgb(0_0_0/0.95)]">
            {title}
          </motion.div>
        )}
      </div>
      {reduced && <div className="px-6 py-16 text-center">{title}</div>}
    </section>
  )
}

export function Awakening() {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })

  const seconds = useTransform(scrollYProgress, [0, 0.48], [0, awakening.seconds])
  const counter = useTransform(seconds, (v) => `${Math.round(v).toLocaleString('en-US')}s`)
  const crack = useTransform(scrollYProgress, [0.46, 0.62], [0, 1])
  const crackOpacity = useTransform(scrollYProgress, [0.44, 0.49], [0, 1])
  const clip = useTransform(scrollYProgress, [0.58, 0.84], [
    'polygon(64% 0%, 64% 0%, 36% 100%, 36% 100%)',
    'polygon(-45% 0%, 175% 0%, 145% 100%, -75% 100%)',
  ])

  const copy = (
    <div className="relative px-6 text-center">
      <p className="label text-gold">01 — The egg and the dark</p>
      <motion.p className="mt-6 font-mono text-[clamp(2.4rem,11vw,8rem)] leading-none font-bold tabular-nums" aria-label={`${awakening.seconds.toLocaleString('en-US')} seconds`}>
        {reduced ? `${awakening.seconds.toLocaleString('en-US')}s` : counter}
      </motion.p>
      <p className="mx-auto mt-8 max-w-2xl font-read text-xl text-bone/80 italic md:text-3xl">{awakening.line}</p>
    </div>
  )

  if (reduced) {
    return (
      <section id="story" className="bg-ember pt-24">
        {copy}
        <div className="mt-20 h-24 bg-bone [clip-path:polygon(0_100%,100%_0,100%_100%)]" />
        <div className="bg-bone px-5 pt-10 pb-10 text-obsidian md:px-12">
          <StatementHeading />
        </div>
      </section>
    )
  }

  return (
    <section id="story" ref={ref} className="relative h-[320svh] bg-obsidian">
      <div className="sticky top-0 flex h-svh items-center justify-center overflow-hidden bg-[radial-gradient(circle,#141016,#050506_75%)]">
        {copy}
        <motion.svg viewBox="0 0 100 100" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full" style={{ opacity: crackOpacity }} aria-hidden="true">
          {[{ w: 9, o: 0.25 }, { w: 2, o: 1 }].map((s) => (
            <motion.path key={s.w} d="M64 0 59 14 62 21 55 33 57 40 49 50 52 58 45 69 47 77 40 87 36 100M55 33 66 41 71 39M49 50 38 46 34 49M45 69 55 75 57 83"
              fill="none" stroke="#fff4d6" strokeOpacity={s.o} strokeWidth={s.w} vectorEffect="non-scaling-stroke" style={{ pathLength: crack }} />
          ))}
        </motion.svg>
        <motion.div style={{ clipPath: clip }} className="absolute inset-0 flex flex-col justify-center overflow-hidden bg-bone px-5 pt-14 text-obsidian md:px-12">
          <StatementHeading />
        </motion.div>
      </div>
    </section>
  )
}
