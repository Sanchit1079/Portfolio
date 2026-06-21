import { motion } from 'framer-motion'
import { Suspense, lazy } from 'react'
import { profile, socials } from '../data/portfolio'
import { Icon } from './Icons'
import Typewriter from './Typewriter'
import ErrorBoundary from './ErrorBoundary'

// Lazy-load the 3D scene so text paints instantly.
const AICore = lazy(() => import('./AICore'))

const fade = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.12, ease: 'easeOut' },
  }),
}

function CanvasFallback() {
  // CSS-only glowing orb if WebGL is unavailable.
  return (
    <div className="grid h-full w-full place-items-center">
      <div className="h-56 w-56 animate-glow rounded-full bg-gradient-to-br from-neon-cyan via-neon-blue to-neon-violet blur-2xl" />
    </div>
  )
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 md:pt-0"
    >
      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-8 px-6 md:grid-cols-2 md:px-8">
        {/* ---------- Left: copy ---------- */}
        <div>
          <motion.div
            variants={fade}
            initial="hidden"
            animate="show"
            custom={0}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-neon-cyan/30 bg-neon-cyan/5 px-4 py-1.5 font-mono text-xs text-neon-cyan"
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
            className="text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl"
          >
            {profile.name}
          </motion.h1>

          <motion.div
            variants={fade}
            initial="hidden"
            animate="show"
            custom={2}
            className="mt-3 h-9 text-2xl font-bold sm:text-3xl"
          >
            <Typewriter words={profile.roles} className="gradient-text" />
          </motion.div>

          <motion.p
            variants={fade}
            initial="hidden"
            animate="show"
            custom={3}
            className="mt-5 max-w-xl text-base text-slate-300 md:text-lg"
          >
            {profile.tagline}
          </motion.p>

          {/* Terminal-style identity card */}
          <motion.div
            variants={fade}
            initial="hidden"
            animate="show"
            custom={4}
            className="mt-7 max-w-md overflow-hidden rounded-xl border border-white/10 bg-base-800/80 font-mono text-sm shadow-2xl backdrop-blur"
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
            className="mt-8 flex flex-wrap items-center gap-4"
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

        {/* ---------- Right: 3D AI core ---------- */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
          className="relative order-first h-[340px] w-full md:order-last md:h-[520px]"
        >
          {/* Glow behind the core */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-neon-blue/20 blur-[100px]" />
          <ErrorBoundary fallback={<CanvasFallback />}>
            <Suspense fallback={<CanvasFallback />}>
              <AICore />
            </Suspense>
          </ErrorBoundary>
          <p className="pointer-events-none absolute bottom-1 left-1/2 -translate-x-1/2 font-mono text-[11px] text-slate-500">
            drag to rotate · neural core
          </p>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <a
        href="#about"
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 text-slate-500 transition-colors hover:text-neon-cyan md:block"
        aria-label="Scroll down"
      >
        <span className="block animate-float">
          <Icon name="arrow-down" className="h-6 w-6" />
        </span>
      </a>
    </section>
  )
}
