import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import Section from './Section'
import { profile } from '../data/portfolio'
import { Icon } from './Icons'

function Counter({ value, suffix }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const [n, setN] = useState(0)

  useEffect(() => {
    if (!inView) return
    let raf
    const duration = 1400
    let start
    const step = (t) => {
      if (start === undefined) start = t
      const p = Math.min((t - start) / duration, 1)
      const eased = 1 - Math.pow(1 - p, 3)
      setN(Math.round(eased * value))
      if (p < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [inView, value])

  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  )
}

export default function About() {
  return (
    <Section id="about" kicker="01 / About" title="Who I Am">
      <div className="grid gap-12 md:grid-cols-5">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass rounded-2xl p-6 md:col-span-3 md:p-8"
        >
          <p className="whitespace-pre-line text-lg leading-relaxed text-slate-300">
            {profile.bio}
          </p>

          <div className="mt-8 flex flex-wrap gap-3 text-sm text-slate-400">
            <span className="inline-flex items-center gap-2">
              <Icon name="location" className="h-4 w-4 text-neon-cyan" />
              {profile.location}
            </span>
            <span className="inline-flex items-center gap-2">
              <Icon name="mail" className="h-4 w-4 text-neon-cyan" />
              <a href={`mailto:${profile.email}`} className="hover:text-white">
                {profile.email}
              </a>
            </span>
            {profile.phone && (
              <span className="inline-flex items-center gap-2">
                <Icon name="phone" className="h-4 w-4 text-neon-cyan" />
                {profile.phone}
              </span>
            )}
          </div>
        </motion.div>

        <div className="grid grid-cols-3 gap-4 md:col-span-2 md:grid-cols-1">
          {profile.stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass glass-hover rounded-2xl p-6 text-center md:text-left"
            >
              <div className="gradient-text text-3xl font-bold md:text-4xl">
                <Counter value={stat.value} suffix={stat.suffix} />
              </div>
              <div className="mt-1 text-sm text-slate-400">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  )
}
