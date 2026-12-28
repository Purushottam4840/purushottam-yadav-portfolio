import { motion } from 'framer-motion'
export const Section = ({ id, title, className = '', children }) => (
  <section id={id} className={`px-5 py-20 md:py-28 ${className}`}>
    <div className="mx-auto max-w-6xl">
      <motion.h2 initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        className="mb-10 font-display text-5xl md:text-7xl">{title}</motion.h2>
      {children}
    </div>
  </section>
)
export const btn = 'inline-flex items-center justify-center gap-2 rounded-sm px-6 py-3 font-bold transition hover:-translate-y-0.5'
export const primary = `${btn} bg-amber text-black hover:bg-gold`
export const ghost = `${btn} border border-white/25 hover:border-amber`
