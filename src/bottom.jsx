import { useState } from 'react'
import { motion } from 'framer-motion'
import { Instagram, Linkedin, Mail, MessageCircle, Youtube } from 'lucide-react'
import { Section, primary, ghost } from './ui'
import { contact, skills, workflow } from './data'

const wa = `https://wa.me/${contact.whatsapp}`
const socials = [[Instagram, 'Instagram', contact.instagram], [Youtube, 'YouTube', contact.youtube], [Linkedin, 'LinkedIn', contact.linkedin], [MessageCircle, 'WhatsApp', wa], [Mail, 'Email', `mailto:${contact.email}`]]

export function Skills() {
  return (
    <Section id="skills" title="MY EDITING SKILLS" className="bg-coal">
      <div className="grid gap-x-12 gap-y-8 md:grid-cols-2">
        {skills.map((s, k) => (
          <div key={s} className="group border-b border-white/10 pb-4">
            <h3 className="mb-3 font-bold">{s}</h3>
            <div aria-hidden="true" className="flex h-10 items-center gap-1">
              {Array.from({ length: 36 }, (_, i) => <motion.span key={i} initial={{ scaleY: 0.1 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.015 }}
                style={{ height: `${20 + Math.abs(Math.sin(i * (k + 2) * 0.37)) * 80}%` }} className="flex-1 bg-amber/50 group-hover:bg-amber" />)}
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}

export function Workflow() {
  return (
    <Section id="process" title="MY WORKFLOW">
      <ol className="border-l border-amber/40">
        {workflow.map(([name, text], i) => (
          <motion.li key={name} initial={{ opacity: 0.2 }} whileInView={{ opacity: 1 }} viewport={{ amount: 0.8 }} className="grid gap-1 py-6 pl-6 md:grid-cols-[5rem_1fr_1fr] md:items-baseline">
            <span className="font-display text-3xl text-amber">{i + 1}</span><h3 className="font-display text-3xl">{name}</h3><p className="text-white/65">{text}</p>
          </motion.li>
        ))}
      </ol>
    </Section>
  )
}

export function Contact() {
  const [status, setStatus] = useState('')
  const submit = (e) => {
    e.preventDefault()
    const f = Object.fromEntries(new FormData(e.currentTarget))
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent('Project enquiry from ' + f.name)}&body=${encodeURIComponent(`${f.message}\n\nReply to: ${f.email}`)}`
    setStatus('Your email app should open with the message ready. Press send there.')
  }
  const field = 'w-full rounded-sm border border-white/15 bg-ink p-4 focus:border-amber'
  return (
    <Section id="contact" title="HAVE A PROJECT IN MIND?" className="bg-gradient-to-b from-coal to-orange-950/60">
      <div className="grid gap-10 md:grid-cols-[3fr_2fr]">
        <form onSubmit={submit} className="space-y-4">
          <input required name="name" aria-label="Your name" placeholder="Your name" className={field} />
          <input required type="email" name="email" aria-label="Your email" placeholder="Your email" className={field} />
          <textarea required name="message" rows="5" aria-label="Project details" placeholder="Tell me about your project" className={field} />
          <button className={primary}>Send message</button>
          <p role="status" className="text-gold">{status}</p>
        </form>
        <div className="space-y-4">
          {socials.filter(([, l]) => l !== 'WhatsApp').map(([Icon, label, href]) => <a key={label} href={href} target="_blank" rel="noreferrer" className={`${ghost} w-full`}><Icon size={18} />{label === 'Email' ? contact.email : label}</a>)}
        </div>
      </div>
    </Section>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-white/10 px-5 py-12 text-center">
      <p className="font-display text-4xl">PURUSHOTTAM YADAV</p>
      <p className="text-white/60">Video Editor & Content Creator</p>
      <div className="my-6 flex justify-center gap-6">{socials.map(([Icon, label, href]) => <a key={label} href={href} aria-label={label} target="_blank" rel="noreferrer" className="hover:text-amber"><Icon /></a>)}</div>
      <p className="text-sm text-white/40">© {new Date().getFullYear()} Purushottam Yadav. All rights reserved.</p>
    </footer>
  )
}
