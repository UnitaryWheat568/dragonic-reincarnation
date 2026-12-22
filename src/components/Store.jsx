import { useRef, useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react'
import { BookOpen, Minus, Plus, X } from 'lucide-react'
import { footer, prologue, site, volume } from '../config.js'
import { Crest, Slot } from './art.jsx'
import { Kicker } from './sections.jsx'

function Cover() {
  const reduced = useReducedMotion()
  const rx = useSpring(useMotionValue(0), { stiffness: 180, damping: 18 })
  const ry = useSpring(useMotionValue(0), { stiffness: 180, damping: 18 })
  const move = (e) => {
    if (reduced || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 18)
    rx.set(((e.clientY - r.top) / r.height - 0.5) * -18)
  }
  return (
    <div className="w-full max-w-xs [perspective:1000px]" onPointerMove={move} onPointerLeave={() => { rx.set(0); ry.set(0) }}>
      <motion.div style={{ rotateX: rx, rotateY: ry }} className="relative shadow-2xl shadow-black">
        <Slot src={volume.cover} alt={`${site.title}, ${volume.label} cover`} label="Cover art — 2:3" className="aspect-[2/3] w-full" />
        <div className="absolute -top-4 -right-4 flex h-20 w-20 flex-col items-center justify-center rounded-full border border-gold bg-obsidian text-gold">
          <Crest className="w-14" />
          <span className="label mt-1">Vol.1</span>
        </div>
      </motion.div>
    </div>
  )
}

function Edition({ e }) {
  const cta = `label cut mt-5 block w-full px-4 py-4 text-center font-bold transition-colors duration-300 ${e.featured ? 'bg-gold text-obsidian hover:bg-bone' : 'bg-bone text-obsidian hover:bg-gold'}`
  return (
    <li className={`relative flex h-full flex-col border p-7 ${e.featured ? 'border-gold bg-ember' : 'border-bone/15'}`}>
      <Crest className={`w-14 ${e.featured ? 'text-gold' : 'text-bone/30'}`} />
      <p className="label mt-5 text-bone/50">{e.format}</p>
      <h3 className="display mt-2 text-3xl">{e.name}</h3>
      <ul className="mt-5 space-y-2 text-sm text-bone/75">
        {e.perks.map((perk) => <li key={perk} className="flex gap-2"><span className="text-gold">◆</span>{perk}</li>)}
      </ul>
      {/* pinned to the card bottom so prices and buttons line up across cards */}
      <div className="mt-auto pt-8">
        <p className="font-mono text-3xl font-bold">{e.price}</p>
        {e.price.includes('X') && <p className="label mt-1 text-crimson">Placeholder price</p>}
        {e.link ? (
          <a className={cta} href={e.link} target="_blank" rel="noopener noreferrer">{e.cta}</a>
        ) : (
          <button type="button" disabled aria-label={`${e.name}: coming soon`} className="label cut mt-5 w-full cursor-not-allowed bg-bone/10 px-4 py-4 whitespace-nowrap text-bone/60">
            Coming soon
          </button>
        )}
      </div>
    </li>
  )
}

function Reader({ dialog }) {
  const [size, setSize] = useState(19)
  const btn = 'flex h-9 w-9 items-center justify-center border border-bone/20 hover:border-gold disabled:opacity-30'
  return (
    <dialog ref={dialog} aria-label={`${prologue.title} excerpt`} className="m-auto h-svh max-h-none w-full max-w-none bg-obsidian p-0 text-bone md:h-[92svh] md:w-[min(46rem,94vw)] md:border md:border-bone/15">
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between gap-3 border-b border-bone/10 px-4 py-3">
          <p className="label text-bone/60">{prologue.title} — excerpt</p>
          <div className="flex items-center gap-2">
            <button type="button" className={btn} aria-label="Smaller text" disabled={size <= 15} onClick={() => setSize(size - 2)}><Minus size={15} /></button>
            <span className="w-10 text-center font-mono text-xs" aria-live="polite">{size}px</span>
            <button type="button" className={btn} aria-label="Larger text" disabled={size >= 27} onClick={() => setSize(size + 2)}><Plus size={15} /></button>
            <button type="button" className={`${btn} ml-2`} aria-label="Close reader" onClick={() => dialog.current.close()}><X size={17} /></button>
          </div>
        </div>
        <article className="flex-1 overflow-y-auto overscroll-contain px-6 py-10">
          <div className="mx-auto max-w-[34em] font-read leading-[1.85] text-[#dcd8d0]" style={{ fontSize: size }}>
            <p className="label mb-8 border border-crimson px-3 py-2 text-crimson">{prologue.notice}</p>
            <h2 className="display mb-8 text-[2.4em] text-bone">{prologue.title}</h2>
            {prologue.paragraphs.map((text, i) => {
              if (text === '***') return <p key={i} className="my-10 text-center tracking-[1em] text-gold">◆◆◆</p>
              if (text.startsWith('> ')) return <p key={i} className="mb-5 italic">{text.slice(2)}</p>
              return <p key={i} className="mb-5">{text}</p>
            })}
          </div>
        </article>
      </div>
    </dialog>
  )
}

export function Store() {
  const dialog = useRef(null)
  return (
    <section id="volume-1" className="bg-obsidian">
      <div className="grid md:grid-cols-2">
        <div className="flex items-center justify-center bg-[radial-gradient(circle,#2a1318,var(--color-ember)_70%)] px-10 py-20">
          <Cover />
        </div>
        <div className="flex flex-col justify-center bg-bone px-6 py-20 text-obsidian md:px-14">
          <Kicker n="06" className="text-crimson">{volume.label}</Kicker>
          <h2 className="display mt-6 text-[clamp(3rem,6.5vw,6rem)]">{site.title}</h2>
          <p className="mt-3 font-jp text-lg tracking-[0.4em]">{site.kanji}</p>
          <p className="mt-6 max-w-md text-lg leading-relaxed">{volume.blurb}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button type="button" onClick={() => dialog.current.showModal()} className="label cut flex items-center gap-2 bg-obsidian px-6 py-4 font-bold text-bone hover:bg-crimson">
              <BookOpen size={16} /> Read prologue excerpt
            </button>
            <a href="#editions" className="label border border-obsidian px-6 py-4 font-bold hover:bg-obsidian hover:text-bone">See editions</a>
          </div>
        </div>
      </div>
      <ul id="editions" className="mx-auto grid max-w-6xl gap-5 px-5 py-20 md:grid-cols-3">
        {volume.editions.map((e) => <Edition key={e.name} e={e} />)}
      </ul>
      <Reader dialog={dialog} />
    </section>
  )
}

export function Footer() {
  const [status, setStatus] = useState('')
  const [busy, setBusy] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    const form = e.currentTarget
    if (!footer.signupEndpoint) return setStatus('The reader list isn’t open yet. Your email was not saved.')
    setBusy(true)
    try {
      const res = await fetch(footer.signupEndpoint, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
      if (!res.ok) throw new Error(res.status)
      form.reset()
      setStatus('You’re on the list.')
    } catch {
      setStatus('That didn’t go through. Please try again.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <footer className="relative border-t border-bone/10 bg-ember px-5 pt-20 pb-24 text-center">
      <p className="label text-gold">07 — Reader list</p>
      <h2 className="display mx-auto mt-6 max-w-3xl text-[clamp(2rem,5vw,4rem)]">{footer.pitch}</h2>
      <form onSubmit={submit} className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row">
        <label htmlFor="email" className="sr-only">Email address</label>
        <input id="email" name="email" type="email" required autoComplete="email" placeholder="you@example.com" className="min-w-0 flex-1 border border-bone/25 bg-obsidian px-4 py-3 font-mono text-sm placeholder:text-bone/35" />
        <button type="submit" disabled={busy} className="label cut bg-crimson px-6 py-4 font-bold transition-colors duration-300 ease-out hover:bg-bone hover:text-obsidian focus-visible:bg-bone focus-visible:text-obsidian disabled:opacity-50">Notify me</button>
      </form>
      <p role="status" className="mt-3 min-h-5 text-sm text-bone/70">{status}</p>

      <Crest className="mx-auto mt-14 w-40 text-gold/70" />
      <p className="display mt-4 text-3xl">{site.author}</p>
      {/* a pill turns into a real link as soon as its URL is filled in config.js */}
      <ul className="label mt-6 flex flex-wrap justify-center gap-3">
        {footer.socials.map((s) => (
          <li key={s.label}>
            {s.link ? (
              <a href={s.link} target="_blank" rel="noopener noreferrer" className="block rounded-full border border-bone/40 px-4 py-2.5 transition-colors hover:border-gold hover:text-gold">{s.label}</a>
            ) : (
              <span aria-disabled="true" className="block cursor-not-allowed rounded-full border border-dashed border-bone/30 px-4 py-2.5 text-bone/70">
                {s.label} <span className="text-gold/80">· Coming soon</span>
              </span>
            )}
          </li>
        ))}
      </ul>
      <p className="label mt-10 text-bone/40">© {new Date().getFullYear()} {site.author} · {site.title}</p>
    </footer>
  )
}
