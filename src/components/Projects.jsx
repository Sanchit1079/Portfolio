import { motion } from 'framer-motion'
import Section from './Section'
import { projects } from '../data/portfolio'
import { Icon } from './Icons'

export default function Projects() {
  return (
    <Section id="projects" kicker="04 / Projects" title="Featured Work">
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => (
          <motion.article
            key={`${p.title}-${i}`}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className={`group glass glass-hover relative flex flex-col overflow-hidden rounded-2xl p-6 ${
              p.highlight ? 'md:col-span-2' : ''
            }`}
          >
            {/* Decorative gradient glow */}
            <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-neon-violet/20 blur-3xl transition-opacity duration-500 group-hover:opacity-80" />

            <div className="relative">
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-xl font-semibold text-white">{p.title}</h3>
                {p.links?.length > 0 && (
                  <div className="flex gap-3">
                    {p.links.map((l) => (
                      <a
                        key={l.label}
                        href={l.url}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={l.label}
                        className="text-slate-400 transition-colors hover:text-neon-cyan"
                      >
                        <Icon name="external" className="h-5 w-5" />
                      </a>
                    ))}
                  </div>
                )}
              </div>

              {p.period && (
                <p className="mt-1 font-mono text-xs text-slate-500">
                  {p.period}
                </p>
              )}
              <p className="mt-2 text-sm text-neon-cyan/80">{p.blurb}</p>
              <p className="mt-3 leading-relaxed text-slate-300">
                {p.description}
              </p>

              {p.tech?.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <span key={t} className="chip text-xs">
                      {t}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  )
}
