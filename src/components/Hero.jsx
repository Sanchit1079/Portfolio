import { motion } from 'framer-motion'
import { profile, socials } from '../data/portfolio'
import { Icon } from './Icons'
import Typewriter from './Typewriter'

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
      <div className="relative z-10 mx-auto w-full max-w-3xl px-6 text-center md:px-8">
        <motion.div
          variants={fade}
          initial="hidden"
          animate="show"
          custom={0}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-neon-cyan/30 bg-base-900/50 px-4 py-1.5 font-mono text-xs text-neon-cyan backdrop-blur"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-neon-cyan opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-neon-cyan" />
          </span>
          Available for AI Engineering roles
        </motion.div>

        <motion.h1
          variants={fade}
          initial="hidden"
          animate="show"
          custom={1}
          className="text-5xl font-extrabold leading-tight text-white drop-shadow-[0_2px_20px_rgba(0,0,0,0.6)] sm:text-6xl lg:text-7xl"
        >
          {profile.name}
        </motion.h1>

        <motion.div
          variants={fade}
          initial="hidden"
          animate="show"
          custom={2}
          className="mx-auto mt-3 h-10 text-2xl font-bold sm:text-3xl"
        >
          <Typewriter words={profile.roles} className="gradient-text" />
        </motion.div>

        <motion.p
          variants={fade}
          initial="hidden"
          animate="show"
          custom={3}
          className="mx-auto mt-5 max-w-2xl text-base text-slate-300 drop-shadow-[0_1px_8px_rgba(0,0,0,0.8)] md:text-lg"
        >
          {profile.tagline}
        </motion.p>

        {/* Terminal-style identity card */}
        <motion.div
          variants={fade}
          initial="hidden"
          animate="show"
          custom={4}
          className="mx-auto mt-8 max-w-md overflow-hidden rounded-xl border border-white/10 bg-base-800/80 text-left font-mono text-sm shadow-2xl backdrop-blur"
        >
          <div className="flex items-center gap-2 border-b border-white/10 px-4 py-2">
            <span className="h-3 w-3 rounded-full bg-red-400/80" />
            <span className="h-3 w-3 rounded-full bg-yellow-400/80" />
            <span className="h-3 w-3 rounded-full bg-green-400/80" />
            <span className="ml-2 text-xs text-slate-500">~/sanchit — zsh</span>
          </div>
          <div className="space-y-1 px-4 py-3">
            <p>
              <span className="text-neon-violet">$</span>{' '}
              <span className="text-slate-400">whoami</span>
            </p>
            <p className="text-neon-cyan">→ ai engineer @ wattmonk</p>
            <p>
              <span className="text-neon-violet">$</span>{' '}
              <span className="text-slate-400">stack --core</span>
            </p>
            <p className="text-slate-300">
              → python · fastapi · llms · rag · agents · mcp
            </p>
          </div>
        </motion.div>

        <motion.div
          variants={fade}
          initial="hidden"
          animate="show"
          custom={5}
          className="mt-8 flex flex-wrap items-center justify-center gap-4"
        >
          <a href="#projects" className="btn-primary">
            View Projects
          </a>
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-ghost"
          >
            <Icon name="download" className="h-4 w-4" /> Resume
          </a>
          <div className="flex items-center gap-3 pl-1">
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
        </motion.div>
      </div>

      {/* Scroll cue */}
      <a
        href="#about"
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-center text-slate-400 transition-colors hover:text-neon-cyan"
        aria-label="Scroll down"
      >
        <span className="mb-1 block font-mono text-[11px] tracking-widest">
          SCROLL TO DIVE IN
        </span>
        <span className="block animate-float">
          <Icon name="arrow-down" className="mx-auto h-5 w-5" />
        </span>
      </a>
    </section>
  )
}
