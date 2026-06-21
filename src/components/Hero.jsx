import { motion } from 'framer-motion'
import { Suspense, lazy } from 'react'
import { profile, socials } from '../data/portfolio'
import { Icon } from './Icons'

// Lazy-load the 3D scene so the page paints text instantly.
const NeuralScene = lazy(() => import('./NeuralScene'))

const fade = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.12, ease: 'easeOut' },
  }),
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden"
    >
      <Suspense fallback={null}>
        <NeuralScene />
      </Suspense>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 md:px-8">
        <motion.p
          variants={fade}
          initial="hidden"
          animate="show"
          custom={0}
          className="mb-4 font-mono text-sm uppercase tracking-[0.3em] text-neon-cyan"
        >
          {profile.role}
        </motion.p>

        <motion.h1
          variants={fade}
          initial="hidden"
          animate="show"
          custom={1}
          className="max-w-4xl text-4xl font-extrabold leading-tight text-white sm:text-6xl md:text-7xl"
        >
          Hi, I&apos;m <span className="gradient-text animate-gradient-x">{profile.name}</span>.
        </motion.h1>

        <motion.p
          variants={fade}
          initial="hidden"
          animate="show"
          custom={2}
          className="mt-6 max-w-2xl text-lg text-slate-300 md:text-xl"
        >
          {profile.tagline}
        </motion.p>

        <motion.div
          variants={fade}
          initial="hidden"
          animate="show"
          custom={3}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <a href="#projects" className="btn-primary">
            View Projects
          </a>
          <a href="#contact" className="btn-ghost">
            Get in Touch
          </a>
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-ghost"
          >
            <Icon name="download" className="h-4 w-4" /> Resume
          </a>
        </motion.div>

        <motion.div
          variants={fade}
          initial="hidden"
          animate="show"
          custom={4}
          className="mt-8 flex items-center gap-4"
        >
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
        </motion.div>
      </div>

      {/* Scroll cue */}
      <a
        href="#about"
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-slate-500 transition-colors hover:text-neon-cyan"
        aria-label="Scroll down"
      >
        <span className="block animate-float">
          <Icon name="arrow-down" className="h-6 w-6" />
        </span>
      </a>
    </section>
  )
}
