import { motion } from 'framer-motion'
import Section from './Section'
import { profile, socials } from '../data/portfolio'
import { Icon } from './Icons'

export default function Contact() {
  return (
    <Section id="contact" kicker="06 / Contact" title="Let's Build Something">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="glass relative overflow-hidden rounded-3xl p-10 text-center md:p-16"
      >
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-neon-cyan/10 via-transparent to-neon-violet/10" />
        <div className="relative">
          <h3 className="mx-auto max-w-2xl text-2xl font-bold text-white md:text-3xl">
            Open to AI Engineering roles & collaborations.
          </h3>
          <p className="mx-auto mt-4 max-w-xl text-slate-300">
            Have a problem worth solving with AI? Let&apos;s talk — I&apos;m
            always up for an interesting challenge.
          </p>

          <a
            href={`mailto:${profile.email}`}
            className="btn-primary mt-8"
          >
            <Icon name="mail" className="h-5 w-5" /> {profile.email}
          </a>

          <div className="mt-8 flex items-center justify-center gap-5">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.url}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                className="text-slate-400 transition-colors hover:text-neon-cyan"
              >
                <Icon name={s.icon} className="h-6 w-6" />
              </a>
            ))}
          </div>
        </div>
      </motion.div>
    </Section>
  )
}
