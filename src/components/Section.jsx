import { motion } from 'framer-motion'

// Reusable animated section with a scroll-reveal heading.
export default function Section({ id, title, kicker, children, className = '' }) {
  return (
    <section id={id} className={`section-pad ${className}`}>
      {(title || kicker) && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mb-14"
        >
          {kicker && (
            <p className="mb-2 font-mono text-sm uppercase tracking-[0.3em] text-neon-cyan">
              {kicker}
            </p>
          )}
          {title && (
            <h2 className="text-3xl font-bold text-white drop-shadow-[0_2px_16px_rgba(0,0,0,0.85)] md:text-4xl">
              {title}
            </h2>
          )}
          <div className="mt-4 h-px w-24 bg-gradient-to-r from-neon-cyan to-transparent" />
        </motion.div>
      )}
      {children}
    </section>
  )
}
