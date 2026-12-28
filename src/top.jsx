import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X, Play } from 'lucide-react'
import { Section, primary, ghost } from './ui'
import { categories, media, projects, services } from './data'

const links = [['About', 'about'], ['Services', 'services'], ['Work', 'work'], ['Skills', 'skills'], ['Process', 'process'], ['Contact', 'contact']]
const grades = ['from-orange-900 via-stone-900 to-teal-950', 'from-slate-800 via-zinc-950 to-amber-900', 'from-teal-900 via-neutral-950 to-orange-950']

export function Nav() {
  const [open, setOpen] = useState(false)
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-ink/85 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#home" className="font-display text-2xl sm:text-3xl">PURUSHOTTAM <span className="text-amber">YADAV</span></a>
        <button className="grid h-11 w-11 shrink-0 place-items-center md:hidden" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        <ul className={`${open ? 'flex' : 'hidden'} absolute inset-x-0 top-16 max-h-[calc(100dvh-4rem)] flex-col gap-5 overflow-y-auto bg-ink p-5 md:static md:flex md:flex-row md:bg-transparent md:p-0`}>
          {links.map(([label, id]) => <li key={id}><a href={`#${id}`} onClick={() => setOpen(false)} className="text-white/70 hover:text-amber">{label}</a></li>)}
        </ul>
      </nav>
    </header>
  )
}

export function Hero() {
  const clips = [[55, 'bg-amber'], [30, 'bg-gold/70'], [70, 'bg-teal-700'], [40, 'bg-amber/60'], [60, 'bg-stone-600']]
  return (
    <section id="home" className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden pt-24">
      {media.heroVideo && <video src={media.heroVideo} autoPlay muted loop playsInline className="absolute inset-0 h-full w-full object-cover opacity-40" />}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_25%,rgba(255,138,31,.28),transparent_55%),radial-gradient(ellipse_at_10%_80%,rgba(20,110,120,.25),transparent_50%)]" />
      <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }} className="relative mx-auto w-full max-w-6xl px-5 pb-12">
        <p className="text-lg font-bold text-gold">PURUSHOTTAM YADAV</p>
        <h1 className="mt-3 max-w-5xl font-display text-[clamp(2.8rem,12vw,3.75rem)] leading-[.92] sm:text-8xl lg:text-9xl">I TURN RAW FOOTAGE INTO CINEMATIC STORIES.</h1>
        <p className="mt-5 text-white/70">Video Editor | Visual Storyteller | Content Creator</p>
        <div className="mt-8 flex flex-wrap gap-3"><a href="#work" className={primary}><Play size={16} />View My Work</a><a href="#contact" className={ghost}>Let's Work Together</a></div>
      </motion.div>
      {/* editing timeline */}
      <div aria-hidden="true" className="relative space-y-1 border-t border-white/10 bg-black/60 py-3">
        {[0, 1].map((row) => <div key={row} className="flex gap-1">{[...clips, ...clips].map(([w, c], i) => <div key={i} style={{ flexGrow: row ? 100 - w : w }} className={`h-5 basis-0 ${c} ${row ? 'opacity-40' : 'opacity-80'}`} />)}</div>)}
        <motion.div className="absolute inset-y-0 w-0.5 bg-white" animate={{ left: ['0%', '100%'] }} transition={{ duration: 14, repeat: Infinity, ease: 'linear' }} />
      </div>
    </section>
  )
}

export function About() {
  return (
    <Section id="about" title="ABOUT ME">
      <div className="grid gap-10 md:grid-cols-[2fr_3fr]">
        <div className="aspect-[4/5] overflow-hidden rounded bg-gradient-to-br from-coal to-orange-950">
          {media.profile ? <img src={media.profile} alt="Purushottam Yadav, video editor" loading="lazy" className="h-full w-full object-cover" /> : <div className="grid h-full place-items-center text-white/50">Your profile photo</div>}
        </div>
        <div className="self-center space-y-5 text-lg leading-relaxed text-white/75">
          <p className="text-2xl text-white">I'm Purushottam Yadav, a passionate video editor based in Raipur, Chhattisgarh.</p>
          <p>I love storytelling: finding the moment that matters in hours of footage and building the edit around it.</p>
          <p>Cinematic visuals and creative editing drive my work, from the rhythm of a cut to the color of a frame and the sound underneath it. I edit in DaVinci Resolve.</p>
        </div>
      </div>
    </Section>
  )
}

export function Services() {
  return (
    <Section id="services" title="MY SERVICES" className="bg-coal">
      <div className="grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
        {services.map(([name, text]) => (
          <article key={name} className="group relative bg-coal p-8 transition-colors hover:bg-ink">
            <span className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-amber transition-transform duration-500 group-hover:scale-x-100" />
            <h3 className="font-display text-3xl group-hover:text-gold">{name}</h3><p className="mt-3 text-white/65">{text}</p>
          </article>
        ))}
      </div>
    </Section>
  )
}

export function Portfolio() {
  const [filter, setFilter] = useState('All')
  const [active, setActive] = useState(null)
  useEffect(() => {
    const esc = (e) => e.key === 'Escape' && setActive(null)
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [])
  useEffect(() => {
    if (!active) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = previous }
  }, [active])
  const list = projects.filter((p) => filter === 'All' || p.category === filter)
  return (
    <Section id="work" title="MY PORTFOLIO">
      <div className="mb-8 flex flex-wrap gap-2">
        {['All', ...categories].map((c) => <button key={c} aria-pressed={filter === c} onClick={() => setFilter(c)} className={`rounded-full border px-4 py-2 text-sm ${filter === c ? 'border-amber bg-amber text-black' : 'border-white/20 hover:border-amber'}`}>{c}</button>)}
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {list.map((p, i) => (
          <motion.button layout key={p.title} onClick={() => setActive(p)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className={`group relative aspect-video overflow-hidden rounded text-left ${i === 0 ? 'md:col-span-2' : ''}`}>
            {p.thumb ? <img src={p.thumb} alt={p.title} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" /> : <div className={`h-full w-full bg-gradient-to-br transition duration-700 group-hover:scale-105 ${grades[i % 3]}`} />}
            <span className="absolute inset-0 grid place-items-center"><span className="grid h-16 w-16 place-items-center rounded-full bg-white/15 backdrop-blur transition group-hover:scale-110 group-hover:bg-amber group-hover:text-black"><Play fill="currentColor" /></span></span>
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black p-5"><b className="block">{p.title}</b><span className="text-sm text-gold">{p.category}</span></span>
          </motion.button>
        ))}
      </div>
      <AnimatePresence>
        {active && (
          <motion.div role="dialog" aria-modal="true" aria-label={active.title} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setActive(null)} className="fixed inset-0 z-50 grid place-items-center bg-black/95 p-5">
            <div className="w-full max-w-4xl" style={{ width: `min(100%, calc((100dvh - 6rem) * ${active.aspectRatio || (active.category === 'Reels' ? 4 / 7 : 16 / 9)}))` }} onClick={(e) => e.stopPropagation()}>
              <button autoFocus onClick={() => setActive(null)} className="mb-3 ml-auto flex gap-2"><X />Close</button>
              <div className="grid place-items-center bg-coal" style={{ aspectRatio: active.aspectRatio || (active.category === 'Reels' ? 4 / 7 : 16 / 9) }}>
                {!active.video ? <p className="p-4 text-center text-white/60">Add this project's video in src/data.js</p>
                  : active.video.includes('youtube') ? <iframe src={active.video} title={active.title} allowFullScreen className="h-full w-full" />
                  : <video src={active.video} controls autoPlay playsInline className="h-full w-full object-contain" />}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  )
}
